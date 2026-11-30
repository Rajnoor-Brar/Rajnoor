---
layout: default
title: "8-bit CPU"
subtitle: "An accumulator machine in 51 logic chips on twelve breadboards, with a hardwired control unit and no microcode"
description: "An 8-bit CPU from discrete 74-series logic: a three-field opcode that makes bus contention impossible, a compiler for a C-like language, gate-level verification before wiring, and the power problems that stopped it on the bench."
active_nav: "projects"
pageScript: "/js/projectScript.js"
pageStyle: "/css/projectstyle.css"
math: true
# date: the report's own date. Without it Hugo takes the date from lastmod,
# and a lastmod of today can read as the future in UTC and skip the page.
date: 2026-11-21
# Pinned: the last change to the text (ported from the report).
lastmod: 2026-11-30
---

<div class="abstract">
  <div class="title">Abstract</div>
  <p>An 8-bit accumulator CPU built from discrete 74-series and 4000-series logic on twelve breadboard modules, with 51 integrated circuits, a hardwired control unit and no microcode.</p>
  <ul>
    <li><strong>Encoding.</strong> The opcode byte is divided into three independent fields (source, destination and branch condition), each with its own decoder, so almost every control signal is a decoder output and bus contention is impossible for all 256 opcode values.</li>
    <li><strong>Datapath.</strong> The ALU computes addition, AND, OR, XOR and a right shift in parallel into five latches. Subtraction and multiplication are produced in software by a purpose-written assembler and compiler. The program sits in a parallel EEPROM organised as two 256-byte planes, written by an Arduino-based programmer.</li>
    <li><strong>Verification.</strong> The complete design was simulated at gate level and checked against two independent behavioural models at every clock half period, which found and removed several design faults before wiring.</li>
    <li><strong>On the bench.</strong> The clock board worked as designed. As more modules were powered, the supply on the boards fell to between 3.4 and 2.6 V, and the system did not run reliably. The likely causes are analysed in <a href="#build">section 6</a>: a supply driven into its current limit by LS-family parts, daisy-chained breadboard power wiring, undefined logic levels where LS outputs drive HC inputs, undiscovered wiring faults, and no decoupling capacitors outside the clock board. So are the measures needed to resolve them.</li>
  </ul>
</div>

## Introduction {#introduction}

Nothing in this machine's datapath or control path is programmable: every register, every arithmetic
unit and the whole control unit is made of gates, flip-flops, counters, decoders and buffers. The only
programmable parts sit at the edges of the system: a parallel EEPROM that holds the program, and an
Arduino Uno used off-line to write that EEPROM.

The goal was fixed before construction began and was deliberately modest: a machine that runs loops and
addition in hardware, with subtraction and multiplication produced in software, and that is small enough
to be understood completely and debugged on a bench. It is a demonstration machine in the tradition of
breadboard teaching computers such as Ben Eater's [[1](#ref-1)], and its design decisions should be read
against that goal.

<p class="table-caption"><strong>Table 1.</strong> The machine at a glance.</p>

<div class="table-wrap">

| | |
|---|---|
| Word size | 8 bits, two's complement |
| Architecture | accumulator machine, one 8-bit data bus |
| Registers | A (accumulator), B (ALU operand), flags (Z, P, N) |
| Instruction format | 2 bytes: opcode + operand |
| Instruction set | 20 named instructions out of 256 legal opcodes |
| Instruction cycle | 4 clock states: fetch opcode, fetch operand, execute, idle |
| Program store | AT28C64B EEPROM, 512 bytes used (256 instructions) |
| Data store | 8 KiB SRAM, 256 bytes addressable |
| ALU operations | `ADD`, `AND`, `OR`, `XOR`, `SHR` |
| Control | hardwired, no microcode |
| Clock | NE555 astable (variable) or single-step button |
| Output | 8-bit register shown as three octal digits |
| Construction | 12 breadboard modules, 51 ICs in the CPU |

</div>

## Background {#background}

The parts of digital-logic theory the machine leans on, and that the later sections refer to.

### 2.1 Two's complement

An 8-bit word $b_7 b_6 \ldots b_0$ is the unsigned integer $u = \sum_{i=0}^{7} b_i 2^i$, from 0 to 255.
Read as a signed number in two's complement, the top bit carries weight $-2^7$, giving $-128$ to $127$.
Addition is then the same circuit for signed and unsigned numbers, and negation is "invert every bit and
add one":

$$
-y = \overline{y} + 1 \pmod{256}, \qquad x - y = x + \overline{y} + 1 . \tag{1}
$$

This is why the machine needs no subtractor: an adder and an XOR unit (to form
$\overline{y} = y \oplus \mathtt{FF}$) are enough. Likewise $x \ll 1 = x + x$, so no left shifter is
needed, and multiplication is repeated shifting and adding.

### 2.2 Logic families and voltage levels

Digital ICs represent 0 and 1 as voltage ranges, and different families use different ranges. An output
guarantees worst-case levels $V_{OH}$ and $V_{OL}$; an input is guaranteed to read anything above
$V_{IH}$ as high and anything below $V_{IL}$ as low. A connection is reliable only if

$$
V_{OH(\min)} > V_{IH(\min)} \quad\text{and}\quad V_{OL(\max)} < V_{IL(\max)}, \tag{2}
$$

and the differences are the noise margins (Table 2) [[2](#ref-2), [3](#ref-3)].

<p class="table-caption"><strong>Table 2.</strong> Typical datasheet levels at $V_{CC}=5$ V. HC thresholds scale with the supply ($V_{IH}\approx 0.7\,V_{CC}$, $V_{IL}\approx 0.3\,V_{CC}$).</p>

<div class="table-wrap">

| Family | $V_{OH(\min)}$ | $V_{OL(\max)}$ | $V_{IH(\min)}$ | $V_{IL(\max)}$ | Input current | Supply per package |
|---|--:|--:|--:|--:|---|---|
| 74LS (bipolar TTL) | 2.7 V | 0.5 V | 2.0 V | 0.8 V | −0.4 mA (low) | 2–50 mA |
| 74HC (CMOS) | 4.4 V | 0.1 V | 3.5 V | 1.5 V | ±1 µA | < 0.1 mA static |
| 74HCT (CMOS, TTL inputs) | 4.4 V | 0.1 V | 2.0 V | 0.8 V | ±1 µA | < 0.1 mA static |
| CD4000B (CMOS) | 4.95 V | 0.05 V | 3.5 V | 1.5 V | ±0.1 µA | µA, weak drive |

</div>

Three consequences matter later:

1. **HC driving LS is safe.** An HC output easily meets the LS input thresholds and can sink the 0.4 mA
   an LS input sources when low.
2. **LS driving HC is not guaranteed.** An LS output is only promised to reach 2.7 V, while an HC input
   needs 3.5 V to be sure of a 1. Between 1.5 and 3.5 V an HC input is *undefined*: the gate may read it
   either way, and while it sits there both transistors of its input stage conduct, so it draws a
   through-current that a proper CMOS level never causes. The 74HCT family exists to solve exactly this,
   by giving CMOS parts TTL input thresholds.
3. **LS parts draw real current all the time.** A bipolar LS package draws milliamps whether or not it
   switches; an HC package draws microamps when idle. A machine of fifty mostly-LS parts therefore draws
   on the order of an ampere, and that current has to travel along breadboard rails and jumper wires that
   have resistance.

Every IC also needs a local decoupling capacitor, typically 100 nF ceramic at the package. When outputs
switch, the IC draws a short current spike that the supply wiring, being inductive, cannot deliver
instantly; without a nearby capacitor the local $V_{CC}$ dips and the local ground rises, and this
"ground bounce" reaches every other gate on that rail as noise on its inputs [[3](#ref-3)].

### 2.3 Combinational building blocks

**Gates.** The machine uses AND (7408), triple 3-input AND (7411), OR (7432), NOR (7402), inverters
(7404), Schmitt-trigger inverters (7414) and XOR (7486). Two identities recur. By De Morgan's laws an AND
of active-low signals is an OR of the active-high ones; and since the inverted clock is
$\mathrm{RCLK} = \overline{\mathrm{CLK}}$,

$$
\mathrm{NOR}(\mathrm{CLK}, X_L) = \overline{\mathrm{CLK}}\cdot\overline{X_L} = \mathrm{RCLK}\cdot X , \tag{3}
$$

so a single NOR gate turns an active-low enable into a gated clock pulse.

**Decoders.** A 1-of-$2^n$ decoder drives exactly one of its outputs active for each input code. The
74155 is a dual 2-to-4 decoder that becomes a 3-to-8 decoder when its halves share the two low select
lines and the third address bit chooses the half. Its outputs are active-low, and enable inputs force
every output inactive. The property this machine relies on is *exactly one output at a time*.

**Multiplexers.** A 4-to-1 multiplexer (half a 74153) passes one of four inputs to its output under two
select lines,
$Y = \overline{S_1}\,\overline{S_0}\,D_0 + \overline{S_1}\,S_0\,D_1 + S_1\,\overline{S_0}\,D_2 + S_1 S_0 D_3$,
with an active-low strobe that forces $Y = 0$. With some inputs tied to constants it implements any
function of its select lines; the clock board uses this to choose the clock source and stop the clock
with one part.

**Tri-state outputs and the bus.** A tri-state output has a third, high-impedance state in which it
drives neither high nor low, so many outputs can share one set of wires, a *bus*, provided at most one is
enabled at a time. Two enabled drivers holding opposite levels form a near short circuit from $V_{CC}$ to
ground through two output transistors ("bus contention"): wrong data, heat and a large supply current.
The 74541 buffer and the 74574 register both have tri-state outputs.

**Binary addition.** A full adder adds two bits and a carry,

$$
S_i = A_i \oplus B_i \oplus C_i, \qquad C_{i+1} = A_i B_i + C_i\,(A_i \oplus B_i), \tag{4}
$$

at two XOR, two AND and one OR gate per bit. Eight chained carry-to-carry make a ripple-carry adder whose
worst case is eight carry stages (for example $\mathtt{FF}+\mathtt{01}$).

{{< fig src="/resources/CPU_8_bit/schematics/full-adder-reference.png" alt="Full-adder bit slice: two XOR, two AND and one OR gate" size="medium" caption="One full-adder bit slice, eq. (4): two XOR, two AND and one OR gate." >}}

**Zero detection.** A byte is zero if and only if no bit is set: $Z = \overline{D_0 + D_1 + \cdots + D_7}$,
an 8-input NOR, which the CD4078 provides in one package [[4](#ref-4)].

### 2.4 Sequential building blocks

**Registers and latches.** An edge-triggered D flip-flop (7474) copies $D$ to $Q$ at its clock's rising
edge and holds it otherwise; $D$ must be stable for a setup time before the edge and a hold time after
it. An 8-bit register is eight of them on one clock: the 74273 has no output enable, the 74574 adds
tri-state outputs, and the 74173 is a 4-bit register with a synchronous load enable, so it can be
clocked continuously and loads only when enabled. A *transparent* latch (74573) instead passes $D$ to $Q$
the whole time its enable is high. The difference matters when a register's output feeds back to its own
input, as the accumulator's does through the bus: an edge-triggered part samples once and is safe, while
a transparent latch closes a loop and can oscillate.

**Counters.** The 74163 is a synchronous 4-bit counter [[5](#ref-5)]. On each rising clock edge it does
exactly one thing, in priority order: clear if $\overline{SR}$ is low; load its parallel inputs if
$\overline{PE}$ is low; otherwise count, if both count enables are high. Its terminal count enables the
next counter, so two 74163s form an 8-bit counter in which every bit changes on the same edge, with no
ripple between the nibbles.

**The Johnson counter.** Two D flip-flops with

$$
S_0^{+} = \overline{S_1}, \qquad S_1^{+} = S_0 \tag{5}
$$

step through $00 \rightarrow 01 \rightarrow 11 \rightarrow 10 \rightarrow 00$, changing exactly one bit
per transition. A binary counter going from $01$ to $10$ changes two bits and can pass through $00$ or
$11$ for a few nanoseconds, glitching any signal decoded from the state. A Johnson counter cannot.

### 2.5 Timing

Every gate has a propagation delay, typically 10–20 ns for LS and HC parts, and two rules govern a
synchronous machine:

1. **Setup and hold.** Data must reach a register at least the setup time before its clock edge and stay
   for the hold time after it, so the clock period must exceed the longest path from one register,
   through the logic, to the next.
2. **Glitch-free clocks.** A register clocks on any rising edge it sees, including a glitch a few
   nanoseconds wide. A gated clock $\mathrm{CK} = \mathrm{CLK}\cdot\mathrm{EN}$ is safe only if
   $\mathrm{EN}$ never changes while the clock term is high.

This machine meets the second rule with a *two-phase* discipline. The rising edge of CLK changes the state
and lets the control signals settle; registers load on the rising edge of RCLK, half a period later, when
the bus has settled. Every load enable comes from logic that changes just after a CLK edge, while RCLK is
low. The governing invariant is

> **No load enable may change while RCLK is high,**

and every gated clock in the machine is checked against it.

### 2.6 The 555 timer and switch debouncing

The NE555 [[6](#ref-6)] compares the voltage on a timing capacitor with $\tfrac13 V_{CC}$ and
$\tfrac23 V_{CC}$ and drives an internal flip-flop from the result. In **astable** (free-running) mode,
with resistors $R_A$, $R_B$ and capacitor $C$, the capacitor charges through $R_A + R_B$ and discharges
through $R_B$:

$$
t_{\mathrm{high}} = 0.693\,(R_A + R_B)\,C, \qquad t_{\mathrm{low}} = 0.693\,R_B C, \qquad
f = \frac{1.44}{(R_A + 2R_B)\,C} . \tag{6}
$$

Making $R_B$ a potentiometer gives a clock that can be turned down far enough to follow by eye. In
**monostable** mode a falling edge on the trigger starts one output pulse of width

$$
T = 1.1\,RC , \tag{7}
$$

ignoring further triggers during the pulse. That is how a button is debounced: a mechanical contact makes
and breaks repeatedly for a few milliseconds after it closes, and fed straight to a clock input one press
would be several pulses; a one-shot longer than the bounce turns it into exactly one. A
**Schmitt-trigger** input (7414) has separate rising and falling thresholds, so a slow or noisy input
gives one clean transition instead of a burst. That is what makes a resistor–capacitor reset network
usable as a logic signal.

## Architecture of the machine {#architecture}

### 3.1 Orthogonal instruction encoding

The usual way to build a small CPU's control unit is to assign opcodes arbitrarily and build a gate
network for each control signal. That costs gates for every instruction and, more seriously, nothing then
prevents an unused opcode from enabling two bus drivers at once. This machine instead splits the opcode
byte into three fields,

$$
\mathrm{opcode} =
\underbrace{[\,7{:}5\,]}_{\mathrm{SRC}}\;
\underbrace{[\,4{:}2\,]}_{\mathrm{DST}}\;
\underbrace{[\,1{:}0\,]}_{\mathrm{COND}}, \tag{8}
$$

each decoded on its own. SRC names the one device that drives the data bus during execution, DST the one
device that captures it, and COND the flag that decides whether a jump is taken (Table 3). SRC and DST each
drive a 1-of-8 decoder (a 74155), and COND drives a 4-to-1 multiplexer.

<p class="table-caption"><strong>Table 3.</strong> The three opcode fields.</p>

<div class="table-wrap">

| Value | SRC (bus driver) | DST (bus consumer) | COND |
|:-:|---|---|---|
| 0 | A | (none) | always |
| 1 | operand register | A and the flags | Z (zero) |
| 2 | RAM | B | P (positive) |
| 3 | A $\gg$ 1 | RAM (write) | N (negative) |
| 4 | A + B | output register | — |
| 5 | A AND B | PC (jump) | — |
| 6 | A OR B | halt | — |
| 7 | A XOR B | (spare) | — |

</div>

A decoder asserts exactly one output, so every one of the 256 possible opcode bytes, including those no
mnemonic names, satisfies: **at most one device drives the bus, and at most one device captures it.** Bus
contention is impossible by construction. A second benefit is that any SRC–DST pair is a legal instruction
at no hardware cost, which is how `STADD` (store $A+B$ to RAM), `OUTM` (RAM to output) and `MOVBA`
($B \leftarrow A$) come free.

<figure class="diagram" aria-labelledby="cpu-diagram-cap">
  <svg viewBox="0 0 760 280" role="img" aria-label="The opcode byte split into source, destination and condition fields. The source decoder enables one of eight bus drivers, the destination decoder one of six consumers, and the condition multiplexer decides whether a jump loads the program counter. Highlighted: ADD, which drives A plus B onto the bus and captures it into A." style="font-family: var(--my-font-code);">
    <defs>
      <marker id="cpu-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" style="fill: var(--my-black);"/>
      </marker>
      <marker id="cpu-arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" style="fill: var(--my-theme-accent);"/>
      </marker>
    </defs>
    <g style="stroke: var(--my-black); fill: none; stroke-width: 1.6;">
      <rect x="220" y="30" width="320" height="36"/>
      <path d="M260 30 V66 M300 30 V66 M380 30 V66 M420 30 V66 M500 30 V66" style="stroke: var(--my-gray-1); stroke-width: 1;"/>
      <path d="M340 30 V66 M460 30 V66" style="stroke-width: 2.4;"/>
      <rect x="60"  y="100" width="160" height="36" rx="8"/>
      <rect x="430" y="100" width="160" height="36" rx="8"/>
      <rect x="620" y="100" width="130" height="36" rx="8"/>
      <path d="M280 66 L140 100 M400 66 L510 100 M500 66 L685 100" marker-end="url(#cpu-arrow)"/>
      <path d="M140 136 V152 M42 152 H392 M42 152 V166 M92 152 V166 M142 152 V166 M192 152 V166 M242 152 V166 M292 152 V166 M342 152 V166 M392 152 V166" style="stroke: var(--my-gray-1);"/>
      <rect x="20"  y="166" width="44" height="30" rx="4"/>
      <rect x="70"  y="166" width="44" height="30" rx="4"/>
      <rect x="120" y="166" width="44" height="30" rx="4"/>
      <rect x="170" y="166" width="44" height="30" rx="4"/>
      <rect x="220" y="166" width="44" height="30" rx="4" style="stroke: var(--my-theme-accent); stroke-width: 2.4;"/>
      <rect x="270" y="166" width="44" height="30" rx="4"/>
      <rect x="320" y="166" width="44" height="30" rx="4"/>
      <rect x="370" y="166" width="44" height="30" rx="4"/>
      <path d="M510 136 V152 M451 152 H711 M451 152 V166 M503 152 V166 M555 152 V166 M607 152 V166 M659 152 V166 M711 152 V166" style="stroke: var(--my-gray-1);"/>
      <rect x="428" y="166" width="46" height="30" rx="4" style="stroke: var(--my-theme-accent); stroke-width: 2.4;"/>
      <rect x="480" y="166" width="46" height="30" rx="4"/>
      <rect x="532" y="166" width="46" height="30" rx="4"/>
      <rect x="584" y="166" width="46" height="30" rx="4"/>
      <rect x="636" y="166" width="46" height="30" rx="4"/>
      <rect x="688" y="166" width="46" height="30" rx="4"/>
      <path d="M745 136 V181 H739" style="stroke-dasharray: 4 4;" marker-end="url(#cpu-arrow)"/>
      <path d="M20 240 H740" style="stroke-width: 5;"/>
      <path d="M242 196 V232" style="stroke: var(--my-theme-accent); stroke-width: 2.4;" marker-end="url(#cpu-arrow-accent)"/>
      <path d="M451 237 V204" style="stroke: var(--my-theme-accent); stroke-width: 2.4;" marker-end="url(#cpu-arrow-accent)"/>
    </g>
    <g style="fill: var(--my-black); font-size: 13px;" text-anchor="middle">
      <text x="280" y="22">src 7:5</text>
      <text x="400" y="22">dst 4:2</text>
      <text x="500" y="22">cond 1:0</text>
      <text x="240" y="53">1</text><text x="280" y="53">0</text><text x="320" y="53">0</text>
      <text x="360" y="53">0</text><text x="400" y="53">0</text><text x="440" y="53">1</text>
      <text x="480" y="53">0</text><text x="520" y="53">0</text>
      <text x="140" y="123">src · 1 of 8</text>
      <text x="510" y="123">dst · 1 of 8</text>
      <text x="685" y="123">cond · 1 of 4</text>
    </g>
    <g style="fill: var(--my-black); font-size: 12px;" text-anchor="middle">
      <text x="42"  y="186">A</text>
      <text x="92"  y="186">imm</text>
      <text x="142" y="186">RAM</text>
      <text x="192" y="186">A≫1</text>
      <text x="242" y="186" style="fill: var(--my-theme-accent);">A+B</text>
      <text x="292" y="186">A∧B</text>
      <text x="342" y="186">A∨B</text>
      <text x="392" y="186">A⊕B</text>
      <text x="451" y="186" style="fill: var(--my-theme-accent);">A</text>
      <text x="503" y="186">B</text>
      <text x="555" y="186">RAM</text>
      <text x="607" y="186">OUT</text>
      <text x="659" y="186">HLT</text>
      <text x="711" y="186">PC</text>
    </g>
    <g style="fill: var(--my-gray-1); font-size: 11.5px;" text-anchor="middle">
      <text x="217" y="264">drivers: exactly one</text>
      <text x="581" y="264">consumers: exactly one</text>
    </g>
  </svg>
  <figcaption id="cpu-diagram-cap">The control unit, almost entirely. Shown: <code>ADD</code> (opcode <code>0x84</code>), source A+B, destination A, which also updates the flags. A jump is destination PC; the condition multiplexer picks always, Z, P or N to decide whether it is taken.</figcaption>
</figure>

### 3.2 The instruction set

Every instruction is two bytes, an opcode and an operand. The operand is fetched even when it is not used,
which wastes half the program store but means every instruction takes exactly the same four states, so no
logic is needed to decide how long an instruction lasts.

<p class="table-caption"><strong>Table 4.</strong> The 20 named instructions. ✓ marks those that use the operand byte; the encoding is SRC, DST (and COND for jumps).</p>

<div class="table-wrap">

| Mnemonic | Hex | Effect | Operand | Encoding |
|---|---|---|:-:|---|
| `NOP` | `00` | — | | 0, 0 |
| `LDI` | `24` | $A \leftarrow \mathrm{imm}$ | ✓ | 1, 1 |
| `LDA` | `44` | $A \leftarrow \mathrm{RAM}[\mathrm{imm}]$ | ✓ | 2, 1 |
| `STA` | `0C` | $\mathrm{RAM}[\mathrm{imm}] \leftarrow A$ | ✓ | 0, 3 |
| `LDBI` | `28` | $B \leftarrow \mathrm{imm}$ | ✓ | 1, 2 |
| `LDB` | `48` | $B \leftarrow \mathrm{RAM}[\mathrm{imm}]$ | ✓ | 2, 2 |
| `MOVBA` | `08` | $B \leftarrow A$ | | 0, 2 |
| `ADD` | `84` | $A \leftarrow A + B$ | | 4, 1 |
| `AND` | `A4` | $A \leftarrow A \wedge B$ | | 5, 1 |
| `OR` | `C4` | $A \leftarrow A \vee B$ | | 6, 1 |
| `XOR` | `E4` | $A \leftarrow A \oplus B$ | | 7, 1 |
| `SHR` | `64` | $A \leftarrow A \gg 1$ (logical) | | 3, 1 |
| `STADD` | `8C` | $\mathrm{RAM}[\mathrm{imm}] \leftarrow A + B$ | ✓ | 4, 3 |
| `OUT` | `10` | $\mathrm{OUT} \leftarrow A$ | | 0, 4 |
| `OUTM` | `50` | $\mathrm{OUT} \leftarrow \mathrm{RAM}[\mathrm{imm}]$ | ✓ | 2, 4 |
| `JMP` | `14` | $\mathrm{PC} \leftarrow \mathrm{imm}$ | ✓ | 0, 5, 0 |
| `JZ` | `15` | jump if Z | ✓ | 0, 5, 1 |
| `JP` | `16` | jump if P | ✓ | 0, 5, 2 |
| `JN` | `17` | jump if N | ✓ | 0, 5, 3 |
| `HLT` | `18` | stop the clock | | 0, 6 |

</div>

**What is left out, and why.** There is no subtract, left shift, multiply or divide instruction. By
eq. (1), $x - k$ for a constant $k$ is one immediate load and an add (`LDBI` $256-k$; `ADD`); $x \ll 1$ is
`MOVBA; ADD`; multiplication is a shift-and-add loop. A jump loads the PC from the operand byte only, so
every jump target is a constant: there is no indirect jump and therefore no subroutine return, and helper
code must be written in line. These were accepted to keep the hardware small.

### 3.3 The instruction cycle

Each instruction takes four clock periods, generated by the Johnson counter of eq. (5).

<p class="table-caption"><strong>Table 5.</strong> The four states of every instruction.</p>

<div class="table-wrap">

| $S_1S_0$ | State | What happens |
|:-:|---|---|
| 00 | fetch opcode | EEPROM byte at $\{0,\mathrm{PC}\}$ loaded into the opcode register |
| 01 | fetch operand | EEPROM byte at $\{1,\mathrm{PC}\}$ loaded into the operand register; A drives the bus so the ALU latches capture $f(A,B)$ |
| 11 | execute | decoders enabled: one source drives the bus, one destination loads; the PC counts (or loads, for a taken jump) on the way out |
| 10 | idle | nothing enabled; reset parks the machine here |

</div>

The state changes on CLK rising edges and registers load on RCLK rising edges, half a period later. The
opcode register's clock fires in state 00, the operand register's in state 01, the ALU latches' in both
fetch states, and the destination register's in execute; the PC changes on the CLK edge that ends
execute.

The program EEPROM is addressed by $\{S_0, \mathrm{PC}[7{:}0]\}$: the program counter drives address lines
$A_0$–$A_7$ and the state bit $S_0$ drives $A_8$. So the store is two 256-byte planes, opcodes at
`0x000`–`0x0FF` and operands at `0x100`–`0x1FF`, and instruction $n$ lives at addresses $n$ and $256+n$.
The PC counts instructions, not bytes, and there is no address arithmetic anywhere in the hardware.

### 3.4 Datapath

All data moves over one 8-bit bus (Fig. 3). Its eight possible drivers are A, the operand register
(through a 74541 buffer), the RAM and the five ALU result latches. Its consumers are A, B, the RAM, the
output register and the flag register. The ALU has no function-select input: all five operations are
computed all the time, each into its own latch, and the SRC field picks which latch drives the bus.
Choosing the operation and routing its result are the same act.

The operand register is special. Its outputs are permanently connected to the RAM address lines and to the
PC's parallel-load inputs, so it serves as the memory address register and as the jump target without any
extra parts.

{{< fig src="/resources/CPU_8_bit/schematics/block-diagram.svg" alt="Block diagram of the CPU around one 8-bit bus" size="full" caption="Block diagram of the CPU. One 8-bit bus; the opcode's SRC field selects the single driver and DST the single consumer." >}}

### 3.5 Physical partitioning

The machine is built on twelve breadboard modules, arranged as in Fig. 4; Table 6 lists what each
carries.

{{< fig src="/resources/CPU_8_bit/board-layout.png" alt="Arrangement of the breadboard modules" size="medium" caption="Arrangement of the breadboard modules. The bus strip runs between the register board and the ALU 2 boards; the shift-right latch sits on a short strip below it." >}}

<p class="table-caption"><strong>Table 6.</strong> Integrated circuits on each module as built.</p>

<div class="table-wrap">

| Module | Parts | ICs |
|---|---|--:|
| Clock board | 2×NE555 (clock, step debounce), 7414, 74153, 7474 (reset) | 5 |
| State board 1 | AT28C64B EEPROM, 7474 (state ring), 7411 (fetch clocks), 74574 (operand) | 4 |
| State board 2 | 74273 (opcode), 2×74163 (program counter), SRAM | 4 |
| Control board | 2×74155, 74153, 7432, 7408, 7404 | 6 |
| Register board | 74574 (A), 74273 (B), CD4078 (zero), 7402 (P, N), 74173 (flags) | 5 |
| ALU 1 (two boards) | adder: 4×7486, 4×7408, 2×7432, 74574 | 11 |
| ALU 2 (two boards) | AND/OR/XOR: 2×7408, 2×7432, 2×7486, 3×74574 | 9 |
| Shift right | 74574 (wiring does the shift) | 1 |
| Output board | 7402 (register clocks), 74541 (operand to bus), 74574 (output), 3×7448 | 6 |
| Display board | 3 common-cathode seven-segment digits | — |
| Flash board | 2×74HC595 and the Arduino Uno (programmer only) | (2) |
| Control panel | power, auto/manual and halt switches; step and reset buttons | — |
| **Total in the CPU** (excluding the programmer) | | **51** |

</div>

## The machine, board by board {#boards}

Each module below is described by its function, its parts, the equations it implements and a
representative schematic. The schematics show the logic, not the breadboard placement: pins are labelled
by signal, power and decoupling are omitted, and unused gate inputs (which must be tied to $V_{CC}$ or
ground on the real board) are not drawn. Signal names follow one convention: `_L` means active-low,
`_INP` a load into a destination and `_OUT` a drive onto the bus.

### 4.1 Control panel

The operator's controls are mounted on the front edge of the base board (Fig. 15, right): screw-down $V_{CC}$ and
ground inputs from the bench supply, a power switch, an auto/manual clock toggle, a halt switch, a
single-step button and a reset button. Every one of these is an input to the clock board.

### 4.2 Clock board

**Function.** Generates the system clock CLK and its complement RCLK, selects between free-running and
single-step operation, stops the clock on halt, and produces the reset signal `RESET_L`. **Parts:** two
NE555 timers, a 7414 hex Schmitt inverter, a 74153 dual 4-to-1 multiplexer and a 7474 dual D flip-flop.

**Free-running clock.** The first 555 runs astable with a fixed $R_A$ and a 0–50 kΩ potentiometer as
$R_B$, and $C = 110\,\mu\mathrm{F}$, so by eq. (6) its frequency can be turned from a few cycles per
second, slow enough to follow on LEDs, upwards. It was observed to run from about 0.5 Hz to about 200 Hz.
Solving eq. (6) for the top of the range, where $R_B \to 0$,

$$
R_A = \frac{1.44}{f_{\max}\,C} = \frac{1.44}{200 \times 110\times10^{-6}} \approx 65\,\Omega . \tag{9}
$$

Two cautions follow from the same equation. With the full 50 kΩ it predicts $f_{\min} \approx 0.13$ Hz,
not 0.5 Hz, so either the potentiometer is not reaching its full value or the electrolytic capacitor is
well below its marked value (±20 % is normal for such parts); 0.5–200 Hz is the observed range. And an
$R_A$ this small lets about $5\,\mathrm{V}/65\,\Omega \approx 75\,\mathrm{mA}$ flow into the 555's
discharge pin whenever it is on, more than the part is meant to sink; a few kΩ with a smaller capacitor
gives the same range more safely. Near $R_B = 0$ the low phase $0.693\,R_B C$ also vanishes, so the duty
cycle tends to 100 %. This 555's output is `AUTO`.

**Single step.** The second 555 is a monostable triggered by the step button. Each press, however much the
contacts bounce, gives one pulse of width $1.1\,RC$ (eq. 7): `MANUAL`.

**Source select and halt in one part.** One half of the 74153 has select inputs $S_1 = $ `SWITCHOVER` (the
auto/manual toggle) and $S_0 = \mathrm{HLT}$, and data inputs $(\mathtt{AUTO}, 0, \mathtt{MANUAL}, 0)$:

$$
\mathrm{CLK} = \overline{\mathrm{HLT}}\cdot
\bigl(\overline{\mathrm{SWITCHOVER}}\cdot\mathrm{AUTO} + \mathrm{SWITCHOVER}\cdot\mathrm{MANUAL}\bigr). \tag{10}
$$

So the clock is the 555 or the step button, and in either mode it is forced low the moment HLT is
asserted. It leaves the multiplexer already gated; there is no separate run/stop gate on the clock path.

**RCLK** $= \overline{\mathrm{CLK}}$, one 7414 section. When the machine halts, CLK is held low and RCLK
rests *high*. That is safe because HLT is asserted only during execute, and the loads of the next state
are all disabled.

**Reset.** The reset button pulls a resistor–capacitor node to ground; the capacitor also holds the node
low for a moment at power-up, giving a power-on reset. Two 7414 sections in series (a non-inverting
Schmitt buffer) square it up and clear the 7474, whose $D$ is tied high and whose clock is RCLK. So
`RESET_L` goes low at once when the button is pressed and is released only on a clock edge after the
button is let go. `RESET_L` parks the state counter in state 10 (section 4.3) and clears the program
counter.

{{< fig src="/resources/CPU_8_bit/schematics/clock-board.svg" alt="Clock board schematic" size="full" caption="Clock board: 555 astable with variable $R_B$, 555 one-shot for the step button, 74153 as source select and halt gate, 7414 for RCLK and the reset node, 7474 for reset." >}}

### 4.3 State board 1: program EEPROM, state counter, operand register

**Parts:** AT28C64B EEPROM [[7](#ref-7)], 7474 (state counter), 7411 triple 3-input AND (fetch clocks), 74574 (operand
register).

**Program EEPROM.** Address $A_0$–$A_7$ is the PC, $A_8 = S_0$, and $A_9$–$A_{12}$ are grounded.
$\overline{CE}$ and $\overline{OE}$ are tied low, so the EEPROM is always reading, and its eight data
outputs go straight to the opcode and operand registers, not onto the bus. Since nothing but those two
registers reads the program, this costs no bus time and needs no turnaround. $\overline{WE}$ is held high
by a pull-up, so the CPU can never write its own program.

**State counter.** The two flip-flops of the 7474 form the Johnson counter of eq. (5), clocked by CLK.
Each flip-flop's own $\overline{Q}$ provides the complement, so the counter is one chip and no gates.
`RESET_L` drives $S_0$'s clear and $S_1$'s preset, so reset forces state $10$, the only state in which no
register clock is enabled. Parking in $00$ instead would leave the opcode clock live, and a reset pressed
while halted (RCLK high) could latch a random opcode.

**Fetch clocks.** Two sections of the 7411 gate RCLK with the state:

$$
\mathrm{OPCODE\_CK} = \mathrm{RCLK}\cdot\overline{S_1}\cdot\overline{S_0}\ \ (\text{state } 00), \qquad
\mathrm{OPD\_CK} = \mathrm{RCLK}\cdot\overline{S_1}\cdot S_0\ \ (\text{state } 01). \tag{11}
$$

The state bits change only on a CLK rising edge, when RCLK is low, so these pulses cannot glitch. They rise
in the *middle* of their state, half a period after the EEPROM address last changed, so the EEPROM data
has a full half period to settle.

**Operand register.** A 74574 loaded by `OPD_CK` with its output enable grounded: its outputs always
drive the RAM address lines and the PC's load inputs, and reach the bus only through the 74541 on the
output board.

{{< fig src="/resources/CPU_8_bit/schematics/state-board-1.svg" alt="State board 1 schematic" size="full" caption="State board 1: EEPROM addressed by $\{S_0,\mathrm{PC}\}$, 7474 Johnson counter with reset to state 10, 7411 fetch clocks, 74574 operand register." >}}

### 4.4 State board 2: opcode register, program counter, data RAM

**Parts:** 74273 (opcode register), two 74163 (program counter), 8K × 8 SRAM.

**Opcode register.** A 74273 loaded from the EEPROM by `OPCODE_CK`; its eight outputs feed the control
board. It needs no output enable, because it drives only the decoders.

**Program counter.** Two 74163s form an 8-bit counter:

$$
\begin{gathered}
\mathrm{CP} = \mathrm{CLK}, \quad \overline{SR} = \mathrm{RESET\_L}, \quad \overline{PE} = \mathrm{PC\_INP\_L}, \\
\mathrm{CEP} = \mathrm{CET_{lo}} = \mathrm{EXEC}, \quad \mathrm{CET_{hi}} = \mathrm{TC_{lo}}, \quad D = \text{operand register}.
\end{gathered} \tag{12}
$$

Both count enables are $\mathrm{EXEC} = S_1 S_0$, so the counter advances on the one CLK edge that ends
execute ($11 \rightarrow 10$). A taken jump holds $\overline{PE}$ low across that same edge, and because
load has priority over count, the counter loads the jump target instead of incrementing. Everything is
synchronous to one edge, so a jump can never land on target + 1. The 74163's clear is synchronous too, so
reset zeroes the PC on the next clock edge rather than at once; that is harmless, because the state
counter is parked and nothing executes meanwhile.

**Data RAM.** Address $A_0$–$A_7$ comes from the operand register and $A_8$–$A_{12}$ are grounded (256
bytes reachable); the data pins are on the bus, and

$$
\overline{OE} = \mathrm{RAM\_OUT\_L}, \qquad \overline{WE} = \mathrm{RAM\_INP\_L}, \qquad
\mathrm{CE2} = S_1, \qquad \overline{CE1} = 0 . \tag{13}
$$

Tying the active-high chip select to $S_1$ deselects the RAM during both fetch states for free.

{{< fig src="/resources/CPU_8_bit/schematics/state-board-2.svg" alt="State board 2 schematic" size="full" caption="State board 2: 74273 opcode register, two 74163s as an 8-bit program counter (count on EXEC, load on a taken jump, clear on reset), and the data SRAM on the bus." >}}

### 4.5 Control board

**Parts:** two 74155 (decoders), one 74153 (jump condition), 7432, 7408, 7404.

**Decoders.** Each 74155 is wired as a 3-to-8 decoder. The source decoder takes opcode bits 7–5 and
produces `SRC0_L`, `OPD_OUT_L`, `RAM_OUT_L`, `SHR_OUT_L`, `ADD_OUT_L`, `AND_OUT_L`, `OR_OUT_L` and
`XOR_OUT_L`; the destination decoder takes bits 4–2 and produces `D_NONE_L`, `A_INP_L`, `D_B_L`,
`D_RAM_L`, `D_OUT_L`, `D_PC_L`, `HLT_SET_L` and `D_SPARE_L`. These outputs are active-low, which is exactly
what the bus drivers' $\overline{OE}$ pins and the NOR clock gates of eq. (3) want, so most go to their
consumers with no further logic.

Both decoders are enabled only during execute, and never during reset:

$$
\mathrm{DEC\_EN} = \mathrm{EXEC}\cdot\mathrm{RESET\_L}, \qquad \mathrm{EXEC} = S_1 S_0 . \tag{14}
$$

In the other three states the opcode register holds a stale or changing value; without this enable, that
value would drive the bus during the operand fetch, load registers, write RAM or halt the machine. The
74155's strobes are active-low, so they receive $\overline{\mathrm{DEC\_EN}}$.

**The few gated signals.** Four control signals are not plain decoder pins:

$$
\mathrm{A\_OUT\_L} = \mathrm{SRC0\_L}\cdot\mathrm{STATE01\_L}, \qquad
\mathrm{STATE01\_L} = S_1 + \overline{S_0}, \tag{15}
$$

$$
\mathrm{RAM\_INP\_L} = \mathrm{D\_RAM\_L} + \overline{\mathrm{CLK}}, \tag{16}
$$

$$
\mathrm{PC\_INP\_L} = \mathrm{PC\_COND\_L}\cdot\mathrm{RESET\_L}, \tag{17}
$$

$$
\mathrm{ALU\_CK} = \mathrm{RCLK}\cdot\overline{S_1}. \tag{18}
$$

Eq. (15) lets A drive the bus during state 01 as well as when an instruction names it, so that the ALU
latches can capture $f(A,B)$. Eq. (16) opens the RAM write window during the CLK-high half of execute,
while the address and data are stable. Eq. (17) holds a jump's load for the whole of execute, so that it
is present at the counting edge, and blocks it during reset. Eq. (18) is explained with the ALU
(section 4.7). HLT is $\overline{\mathrm{HLT\_SET\_L}}$, one 7404 section, and goes to the clock board.

**Jump condition.** One half of the 74153 selects among $(1, Z, P, N)$ with the COND bits, and its strobe
is `D_PC_L`, so it is active only for a jump. The 74153's output is active-high and is forced *low* when
the strobe is off, so one 7404 section inverts it:

$$
\mathrm{PC\_COND\_L} = \overline{\overline{\mathrm{D\_PC\_L}}\cdot\mathrm{mux}_{\mathrm{COND}}(1, Z, P, N)} . \tag{19}
$$

Without the inverter the polarity is reversed: every non-jump instruction would load the PC from its
operand byte, and every taken jump would fall through. An unconditional `JMP` is simply COND = 0 selecting
a constant one.

{{< fig src="/resources/CPU_8_bit/schematics/control-board.svg" alt="Control board schematic" size="full" caption="Control board: source and destination 74155 decoders enabled by <code>DEC_EN</code>, the 74153 jump-condition multiplexer, and the gates of eqs. (14) to (18)." >}}

### 4.6 Register board: A, B and the flags

**Parts:** 74574 (A), 74273 (B), CD4078 8-input NOR (zero detect), 7402 (P and N), 74173 (flag
register).

**Accumulator A.** A 74574 whose inputs and tri-state outputs are both on the bus. Its clock is
$\mathrm{A\_CK} = \mathrm{NOR}(\mathrm{CLK}, \mathrm{A\_INP\_L})$, made on the output board, and its
output enable is `A_OUT_L`. This loop through the bus is safe only because the 74574 is edge-triggered; a
transparent latch here would oscillate.

**Register B.** A 74273 clocked by $\mathrm{B\_CK} = \mathrm{NOR}(\mathrm{CLK}, \mathrm{D\_B\_L})$. Its
outputs go only to the ALU, so it needs no output enable.

**Flags.** The flags are computed from the bus value being written into A, not from A afterwards, so that
`LDA x; JZ` tests the value just loaded. The CD4078 forms the zero flag from all eight bits, and two 7402
sections form the other two:

$$
Z = \overline{D_0 + D_1 + \cdots + D_7}, \qquad
P = \overline{D_7 + Z}\ \ (\text{not negative, not zero}), \qquad
N = \overline{P + Z}\ \ (\text{neither}). \tag{20}
$$

Exactly one of Z, P and N is 1 for every byte. Bit 7 must be one of the CD4078's inputs: with only bits
0–6 there, `0x80` ($-128$) would read as zero. The three flags are stored in a 74173 clocked by RCLK, whose
synchronous load enable $\overline{E_1}$ is `FLAG_INP_L`, the same signal as `A_INP_L`: the flags change
exactly when A is written. There is no carry or overflow flag, so N is a correct signed comparison only
when the subtraction that produced it does not overflow.

{{< fig src="/resources/CPU_8_bit/schematics/register-board.svg" alt="Register board schematic" size="full" caption="Register board: A (74574) and B (74273) on the bus; Z from the CD4078, P and N from two 7402 sections; the 74173 stores Z, P and N whenever A is loaded." >}}

### 4.7 ALU boards

**Organisation.** The ALU has no function-select input. Five independent networks compute $A+B$,
$A\wedge B$, $A\vee B$, $A\oplus B$ and $A\gg 1$ all the time, from the bus (which carries A during state
01) and from B. Each result goes into its own 74574 latch, whose output enable is the matching
source-decoder pin. Choosing an operation and putting its result on the bus are the same act.

**ALU 1: the adder (two boards).** Eight full adders, eq. (4), from 4×7486, 4×7408 and 2×7432, split by
nibble across two boards with the carry crossing between them. Carry-in is 0 and carry-out is unused. One
74574 latches all eight sum bits.

**ALU 2: the bitwise units (two boards).** AND from 2×7408, OR from 2×7432 and XOR from 2×7486, eight
gates each, with three 74574 latches.

**Shift right.** $\mathrm{SHR}_i = D_{i+1}$ for $i < 7$ and $\mathrm{SHR}_7 = 0$. The shift is just wiring
into a 74574 latch; the latch is the whole chip count. It is a logical shift, so it halves only
non-negative numbers.

**The latch clock.** All five latches share $\mathrm{ALU\_CK} = \mathrm{RCLK}\cdot\overline{S_1}$
(eq. 18), and both terms are needed:

- *RCLK, not CLK:* the latches must sample while A is on the bus in state 01, after the bus has settled.
- *$\overline{S_1}$:* it freezes the latches in states 11 and 10. Without it, during an instruction such
  as `STADD` the adder latch would re-sample halfway through execute while it was itself driving the bus,
  and store $f(f(A,B), B)$: in simulation, `STADD` stored $A + 2B$. The freeze also makes the RAM write
  window safe: the window of eq. (16) overruns the end of execute by a few gate delays, which is harmless
  only because the bus source has not changed.

{{< fig src="/resources/CPU_8_bit/schematics/alu-adder.svg" alt="ALU 1 adder schematic" size="full" caption="ALU 1: eight full adders in ripple carry across two boards, latched by one 74574 onto the bus." >}}

{{< fig src="/resources/CPU_8_bit/schematics/alu-logic.svg" alt="ALU 2 and shift unit schematic" size="full" caption="ALU 2 and the shift unit: AND, OR and XOR gate rows and the shift-by-wiring, each into its own 74574 latch." >}}

### 4.8 Output board and display

**Parts:** 7402 (register clocks), 74541 (operand-to-bus buffer), 74574 (output register) and three 7448
decoders; three common-cathode seven-segment digits on the display board. The 7448 is a
BCD-to-seven-segment decoder with active-high outputs, meant for common-cathode displays [[8](#ref-8)].

**Register clocks.** The 7402 makes the gated clocks of eq. (3) directly from the active-low decoder pins:

$$
\mathrm{A\_CK} = \mathrm{NOR}(\mathrm{CLK}, \mathrm{A\_INP\_L}), \quad
\mathrm{B\_CK} = \mathrm{NOR}(\mathrm{CLK}, \mathrm{D\_B\_L}), \quad
\mathrm{OUT\_CK} = \mathrm{NOR}(\mathrm{CLK}, \mathrm{D\_OUT\_L}). \tag{21}
$$

Each is a pulse during the RCLK-high half of execute, when the bus has settled, and the enables change only
while RCLK is low.

**Operand buffer.** The 74541 connects the operand register to the bus when `OPD_OUT_L` is low (`LDI`,
`LDBI`). It is needed because the operand register must drive the RAM address at the same time as A drives
the bus (`STA`): one output enable cannot serve two destinations with opposite needs.

**Output register and display.** A 74574 with its output enable grounded holds the last value written by
`OUT` or `OUTM`, so the display does not flicker through every value that crosses the bus. Its eight
outputs are split into three octal digits, bits 2–0, 5–3 and 7–6, each into a 7448 with its fourth input
grounded, so the decoders only ever show 0–7 and the byte reads 000–377 in octal. For example, 210 reads
`322`.

{{< fig src="/resources/CPU_8_bit/schematics/output-board.svg" alt="Output board schematic" size="full" caption="Output board: 7402 register clocks, 74541 operand buffer, 74574 output register, and three 7448 decoders driving three common-cathode digits in octal." >}}

### 4.9 Flash board: the EEPROM programmer

The EEPROM is programmed off-line by an Arduino Uno and two 74HC595 shift registers [[9](#ref-9),
[10](#ref-10)] (Table 7). The Uno shifts sixteen bits out over its SPI pins: the first byte travels through
595 #1 into 595 #2 and becomes the low address $A_0$–$A_7$, and the second stays in 595 #1 as the data
byte. One pulse on the shared latch clock then changes all sixteen outputs together, so the address never
glitches while a new value is being shifted in. The Uno drives $A_8$, the EEPROM's $\overline{OE}$ and
$\overline{WE}$, and the data 595's output enable directly.

<p class="table-caption"><strong>Table 7.</strong> Arduino Uno connections of the programmer.</p>

<div class="table-wrap">

| Uno pin | Signal | Goes to |
|---|---|---|
| D11 | SER (MOSI) | 595 #1 pin 14 |
| D13 | SRCLK (SCK) | pin 11 of both 595s |
| A0 | RCLK | pin 12 of both 595s |
| A3 | data $\overline{OE}$ | 595 #1 pin 13 |
| A2 | $A_8$ | EEPROM pin 25 |
| A1 | $\overline{OE}$ | EEPROM pin 22 |
| D10 | $\overline{WE}$ | EEPROM pin 27, 10 kΩ pull-up |
| A4 | HLT (input) | CPU halt line, or $V_{CC}$ on the bench |
| — | 595 #1 $Q_A$–$Q_H$ | EEPROM I/O$_0$–I/O$_7$ via 330 Ω |
| — | 595 #1 $Q_H'$ | 595 #2 SER |
| — | 595 #2 $Q_A$–$Q_H$ | EEPROM $A_0$–$A_7$ |

</div>

The firmware holds the program image in its own memory. On reset it prints its state on the serial
monitor, refuses to write unless the halt input is high, writes the 512 bytes as eight 64-byte pages
(about 0.1 s), prints every byte it sent and its final state, and stops. Without a read-back path it
cannot check what the EEPROM actually stored; eight extra jumpers from the EEPROM's data pins to Uno pins
D2–D9 would allow it. Because the CPU drives the EEPROM's address lines and ties its $\overline{CE}$ and
$\overline{OE}$ low, the chip is taken out of the CPU to be programmed.

{{< fig src="/resources/CPU_8_bit/schematics/flash-board.svg" alt="Flash board schematic" size="full" caption="Flash board: Arduino Uno and two chained 74HC595s programming the AT28C64B." >}}

## Software and verification {#software}

### 5.1 Assembler and program image

A two-pass assembler resolves labels and emits two bytes per instruction. A separate step lays the result
out in EEPROM order, opcodes in the first plane and operands in the second, because the hardware addresses
the EEPROM as $\{S_0, \mathrm{PC}\}$. Getting this wrong, storing the bytes interleaved, gives a program
that runs as noise, so exactly one function knows the layout.

### 5.2 A compiler for a C-like language

A small compiler accepts a C-like language whose only type is the signed 8-bit integer: assignment,
arithmetic and bitwise expressions, `if`/`else`, `while`, `for`, output and `return` (which becomes `HLT`).
Subtracting a constant folds into one immediate load and an add, multiplying by a constant becomes a
shift-and-add chain, and multiplying two variables becomes an inline loop. Division is rejected with an
error rather than approximated. There are no functions, because the machine has no subroutine return.

### 5.3 The demonstration program

The program used to bring up the hardware adds the numbers 1 to 20, starting at address 0, and shows each
running total on the display:

```
        LDI  0
        STA  0x40          ; sum = 0
        LDI  20
        STA  0x41          ; i = 20
loop:   LDA  0x40
        LDB  0x41
        ADD                ; sum += i
        STA  0x40
        OUT                ; show the running sum
        LDA  0x41
        LDBI 0xFF
        ADD                ; i = i - 1   (Z set when i reaches 0)
        STA  0x41
        JZ   done
        JMP  loop
done:   OUTM 0x40          ; 210, shown as 322 in octal
        HLT
```

It is 17 instructions long and executes 225 before halting with 210 (`0xD2`) in the output register. Its
image occupies `0x000`–`0x010` (opcodes `24 0C 24 0C 44 48 84 0C 10 44 28 84 0C 15 14 50 18`) and
`0x100`–`0x110` (operands `00 40 14 41 40 41 00 40 00 41 FF 00 41 0F 04 40 00`). The decrement is an
addition of `0xFF` $= -1$, and the loop test needs no compare instruction, because loading A sets the
flags.

### 5.4 Verification by simulation before wiring

Before anything was wired, the whole machine was modelled gate by gate in Logisim-evolution
[[11](#ref-11)]. The model is generated from Python, so it matches the written design exactly, and it is
checked against two independent behavioural models: one that executes whole instructions and one that
steps every half clock period. A program passes only if all three agree at every half step (Table 8).

<p class="table-caption"><strong>Table 8.</strong> Whole-machine simulation. "Half steps" is the number of clock half periods compared between the gate-level and behavioural models; all agreed.</p>

<div class="table-wrap">

| Program | Exercises | Instructions | Half steps |
|---|---|--:|--:|
| `add` | load, add, output | 9 | 96 |
| `loop` | conditional branch | 60 | 504 |
| `sub` | two's-complement subtraction | 13 | 128 |
| `mul` | shift-and-add multiply ($13\times5$) | 58 | 488 |
| `cover` | every instruction at least once | 34 | 296 |
| `sum1to20` | the demonstration program | 225 | 1824 |
| reset mid-run | reset during execution | — | 540 |
| restart after halt | reset from the halted state | — | 200 |

</div>

Simulation found several real design faults before they were built, among them `STADD` storing $A + 2B$
(fixed by the $\overline{S_1}$ term in `ALU_CK`), a reset pressed while halted latching a random opcode
(fixed by parking the state counter in 10 rather than 00), and a glitch on RCLK when a halt was released
(fixed by removing a redundant gate from the clock path). The simulation, however, assumes ideal wires and
an ideal power supply, and the problems that stopped the hardware were of exactly the kind it cannot see.

## Construction and testing {#build}

### 6.1 Construction

The machine was built on breadboards mounted on a single base (Fig. 15), module by module in the
arrangement of Fig. 4. The bus runs as ribbon cable between modules; power enters at the control panel and
is carried to each board's rails by jumper wires.

### 6.2 What worked

The clock board was built and tested first, and worked as designed: the 555 clock ran with its speed set by
the potentiometer, the single-step button gave one clean pulse per press, the auto/manual switch selected
between them, and the halt input stopped the clock.

The other modules could not be tested the same way. The machine is one interconnected system: the state
counter needs the clock, the registers need the control unit's enables, the control unit needs the opcode
register, the opcode register needs the program counter and the EEPROM, and every module shares the bus.
No module beyond the clock does anything meaningful on its own, so the rest could only be tested together,
as the whole machine, and that is where the power problems appeared.

### 6.3 Power problems

As more modules were connected and powered, the supply voltage on the boards fell from 5 V to between
3.4 V and 2.6 V, and the machine stopped behaving reliably. At those levels no part of the machine is inside
its specification: LS logic needs at least 4.75 V, an LS output cannot produce its 2.7 V high level from a
2.6 V rail at all, and HC logic, although it still runs at 2–3 V, becomes several times slower and moves its
input thresholds with the supply.

**How large a drop this is.** A fall of 1.6–2.4 V is too large to be explained by wiring resistance alone.
Even the worst-case current of Table 9, about 0.9 A, needs a total path resistance of 2–3 Ω to lose that
much, while a breadboard power path is typically a few tenths of an ohm (cause 1 below). A drop this large
means that either

- the *supply itself* was at its current limit: a bench supply in constant-current mode, or an adapter or
  USB port rated below the load, lets its output voltage collapse to whatever the load allows; or
- something was drawing far more than the logic should: a short, two outputs fighting, or a chip inserted
  backwards (cause 3).

In practice these combine: the steady LS current takes the supply close to its limit, and any fault pushes
it over. Four contributing causes stand out.

**Cause 1: the current of LS parts, and where it flows.** An LS package draws milliamps continuously, so
the supply current grows with every board added. Table 9 is an order-of-magnitude budget at the datasheet
maxima of LS parts; with HC parts the same machine would draw a small fraction of this, mostly in the
memories, the 555s and the displays.

<p class="table-caption"><strong>Table 9.</strong> Approximate worst-case supply current if the logic is LS (datasheet maxima, rounded). These are estimates; the current was not measured.</p>

<div class="table-wrap">

| Part | Count | Per package | Total |
|---|--:|--:|--:|
| 74LS574 / 74LS273 / 74LS541 (octal) | 10 | 30–50 mA | ≈ 400 mA |
| 74LS163, 74LS173, 74LS48 | 6 | 30 mA | ≈ 180 mA |
| 74LS gates, 74LS155/153/74 | 27 | 5–10 mA | ≈ 200 mA |
| EEPROM, SRAM | 2 | 30–50 mA | ≈ 80 mA |
| 2×NE555, displays | — | — | ≈ 50 mA |
| **Total** | | | **≈ 0.9 A** |

</div>

That current reaches the far boards through a chain of breadboard rails, rail-to-rail jumpers and contact
springs, each of tens of milliohms. A path of only 0.5 Ω in total at 0.9 A drops

$$
\Delta V = I R = 0.9\,\mathrm{A} \times 0.5\,\Omega \approx 0.45\,\mathrm{V}, \tag{22}
$$

leaving about 4.5 V at the far end, already below the LS minimum of 4.75 V; and the ground return rises by
a similar amount, so the two ends of the machine no longer agree about what 0 V is. That is not enough to
reach 2.6 V by itself, but it grows with every board added, and it is the background on which the other
causes act.

**Cause 2: LS outputs driving HC inputs.** Where an LS output drives an HC input, the high level is
guaranteed only to 2.7 V, while the HC input needs $0.7\,V_{CC}$: 3.5 V at 5 V, about 3.2 V at 4.5 V. Such
an input sits in its undefined region. The receiving gate may read a 1 as a 0 intermittently, and its input
stage conducts from $V_{CC}$ to ground while it sits there, adding current and noise to an already sagging
rail. A falling supply makes this worse, because the LS output high level falls with it. The CD4078 zero
detector is a related weak point: a 4000-series output can sink only a fraction of a milliamp at 5 V, which
is marginal for driving LS inputs.

**Cause 3: wiring faults.** With roughly a thousand hand-placed jumpers, a fault that was not found is
likely. The faults that load a supply are two outputs tied together (two bus drivers enabled at once, or
an output wired to $V_{CC}$ or ground), a chip inserted backwards or offset by one row, and an unused CMOS
input left floating, which can oscillate. Each draws tens of milliamps and usually makes the offending chip
noticeably warm.

**Cause 4: no decoupling.** The only capacitors in the machine are the timing capacitors on the clock
board: no IC has a local decoupling capacitor and no board has a bulk capacitor. Every switching edge draws
its current spike through the long supply wiring, and the resulting dips and ground bounce reach
neighbouring inputs as noise, most harmfully on CLK and RCLK, where a single false edge advances the state
counter or loads a register. Decoupling does not reduce the average current, so it would not by itself have
prevented the low voltage, but without it the machine could not have run reliably even at 5 V.

### 6.4 How the power problems should be resolved

In order of effort:

1. **Feed every board separately.** Run a pair of thick wires (18–20 AWG) from the supply terminals to
   *each* board's rails in a star, rather than daisy-chaining rails, and feed both ends of long rails.
2. **Decouple.** 100 nF ceramic at every IC and 10–100 µF electrolytic on every board.
3. **Isolate power, even where logic cannot be isolated.** The modules cannot be tested alone logically,
   but each can be powered alone: remove the supply jumpers to all boards but one, set a current limit,
   and compare the current against Table 9. A board that draws far more than its budget, or has a warm
   chip, has a fault on it. Adding boards back one at a time shows which one makes the voltage collapse.
4. **Use a supply that can deliver the current.** A regulated 5 V supply rated at 2 A or more, with its
   voltage checked at the farthest board while the machine runs.
5. **Stop mixing families.** Use HCT parts wherever an LS output drives a CMOS input, or build the whole
   machine from one family. All-HC or all-HCT would cut the current by an order of magnitude.
6. **Measure, do not assume.** Check $V_{CC}$ at the pins of the farthest IC, with the machine running,
   against the 4.75 V LS minimum.

## The complete circuit {#complete}

Fig. 14 brings every module of section 4 into one picture, and Fig. 15 shows the machine as built.

{{< fig src="/resources/CPU_8_bit/schematics/full-circuit.svg" alt="The complete CPU schematic" size="full" caption=`The complete CPU: all modules on one sheet, connected by the bus and the named control signals. <a href="/resources/CPU_8_bit/schematics/full-circuit.svg" target="_blank" rel="noopener">Open full size</a>.` >}}

{{< fig src="/resources/CPU_8_bit/photos/machine-top.jpg,/resources/CPU_8_bit/photos/machine-front.jpg" alt="The machine from above,The front of the machine with the control panel" size="medium" caption="Left: the machine as built, from above. The bus is the ribbon cable; the display board is at the top right. Right: the front of the machine, with the control panel: supply terminals, power switch, auto/manual clock toggle, halt switch, single-step button and reset button." >}}

## Conclusion {#conclusion}

An 8-bit accumulator CPU was designed around an orthogonal opcode encoding in which the source, destination
and condition fields each drive their own decoder, so that bus contention is impossible for every one of
the 256 opcode values and the control unit is three decoders and a handful of gates. The design was
simulated at gate level and checked against two behavioural models at every clock half period, which found
and removed several design faults before construction. A complete toolchain (assembler, compiler and EEPROM
programmer) was written, and the programmer was run on real hardware.

On the bench the clock board worked as designed, running from about 0.5 Hz to 200 Hz. The other modules
depend on one another and could only be tested together, and when they were, the supply on the boards fell
to between 3.4 V and 2.6 V and the system did not run reliably. The most likely causes are a supply driven
into its current limit by the continuous current of the LS parts, the resistance of daisy-chained
breadboard power wiring, the undefined logic levels where LS outputs drive HC inputs, wiring faults that
were not found, and the absence of decoupling capacitors anywhere outside the clock board.

The lesson is that at this scale power distribution and logic-family consistency are design problems in
their own right, as important as the logic itself: the simulation verified the logic thoroughly, but it
assumed a perfect supply, and the real machine did not have one. The next steps are a supply rated for the
load, star-connected power wiring, decoupling at every chip, a single logic family (preferably HC or HCT),
and powering the boards one at a time to find any fault; only then can the logic, which the simulation has
already verified, be tested on the bench.

## References {#references}
<ol class="references">
  <li id="ref-1">B. Eater, <em>Build an 8-bit computer from scratch</em>, video series and schematics. <a href="https://eater.net/8bit">eater.net/8bit</a></li>
  <li id="ref-2">Texas Instruments, <em>Designing With Logic</em>, application report SDYA009C. Logic-family levels, supply current and decoupling.</li>
  <li id="ref-3">P. Horowitz and W. Hill, <em>The Art of Electronics</em>, 3rd ed. Cambridge University Press, 2015.</li>
  <li id="ref-4">Texas Instruments, <em>CD4078B CMOS 8-Input NOR/OR Gate</em>, datasheet.</li>
  <li id="ref-5">Texas Instruments, <em>SN54HC163, SN74HC163 4-Bit Synchronous Binary Counters</em>, datasheet.</li>
  <li id="ref-6">Texas Instruments, <em>NE555, SA555, SE555 Precision Timers</em>, datasheet. <a href="https://www.ti.com/lit/ds/symlink/ne555.pdf">ti.com/lit/ds/symlink/ne555.pdf</a></li>
  <li id="ref-7">Microchip Technology, <em>AT28C64B 64K (8K × 8) Parallel EEPROM with Page Write and Software Data Protection</em>, datasheet. <a href="https://www.microchip.com/en-us/product/AT28C64B">microchip.com/en-us/product/AT28C64B</a></li>
  <li id="ref-8">Texas Instruments, <em>SN74LS48 BCD-to-Seven-Segment Decoder</em>, datasheet.</li>
  <li id="ref-9">Texas Instruments, <em>SN74HC595 8-Bit Shift Registers With 3-State Output Registers</em>, datasheet. <a href="https://www.ti.com/lit/ds/symlink/sn74hc595.pdf">ti.com/lit/ds/symlink/sn74hc595.pdf</a></li>
  <li id="ref-10">Arduino, <em>Arduino Uno Rev3</em>, product reference A000066. <a href="https://docs.arduino.cc/hardware/uno-rev3">docs.arduino.cc/hardware/uno-rev3</a></li>
  <li id="ref-11">Logisim-evolution, digital logic design and simulation software. <a href="https://github.com/logisim-evolution/logisim-evolution">github.com/logisim-evolution/logisim-evolution</a></li>
</ol>
