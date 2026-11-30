---
layout: default
title: "8-bit CPU"
subtitle: "An accumulator machine in 52 logic chips, with a hardwired control unit of three decoders and no microcode"
description: "An 8-bit CPU from discrete 74-series logic: a three-field opcode that makes bus contention impossible, 20 instructions, a compiler for a C-shaped language, and verification at every clock half-step before any wire went in."
active_nav: "projects"
pageScript: "/js/projectScript.js"
pageStyle: "/css/projectstyle.css"
math: true
# date: the report's own date. Without it Hugo takes the date from lastmod,
# and a lastmod of today can read as the future in UTC and skip the page.
date: 2026-11-14
# Pinned: the last change to the text (ported from the report).
lastmod: 2026-11-30
---

<div class="abstract">
  <div class="title">Abstract</div>
  <p>An 8-bit accumulator CPU built entirely from discrete 74-series logic: 52 integrated circuits on twelve breadboards, with a hardwired control unit of three decoders and nine gate sections, no microcode, and no programmable device anywhere in the datapath.</p>
  <ul>
    <li><strong>Encoding.</strong> The opcode byte is split into three independent fields (source, destination and branch condition), each driving its own decoder, so nearly every control signal is a decoder output pin rather than a gate network. Freedom from bus contention is then a property of all 256 opcode values, not just of the twenty that are named, and several useful instructions come at no hardware cost.</li>
    <li><strong>Instruction set.</strong> There is no subtractor, multiplier, divider or left shifter. Subtraction and multiplication are done in software over a five-operation ALU, and the resulting 20-instruction set is the target of a purpose-written compiler for a C-shaped language.</li>
    <li><strong>Program store.</strong> A 512-byte parallel EEPROM, organised as two 256-byte planes selected by a state bit, written by an Arduino-based programmer built around two 74HC595 shift registers.</li>
    <li><strong>Verification.</strong> Before construction, a generated structural simulation had to agree with two independent behavioural models at every clock half-step. This found five real defects, including a gated-clock fault that made one store instruction write $A + 2B$, and two faults in machine states that had been argued to be unreachable.</li>
  </ul>
  <p>The machine runs conditional loops, addition, two's-complement subtraction and shift-and-add multiplication. Its remaining weaknesses, chiefly two timing margins that depend on coupling between separate boards, are set out at the end.</p>
</div>

## Introduction {#introduction}

The machine contains no microprocessor, no microcontroller in the datapath and no programmable logic:
every register, every arithmetic unit and the whole of the control path is made of 74-series gates,
counters and latches on breadboards. The only programmable devices sit at its edges: a parallel
EEPROM holding the program, and an Arduino used off-line to write that EEPROM.

The goal was deliberately modest and was fixed before any construction began: a machine that runs
loops, addition, subtraction and multiplication, with the latter two done in software rather than in
silicon, and that is small enough to be understood completely and debugged on a bench. It is a
demonstration machine, not a competitive one. Every decision below should be read against that goal,
and several of them would be wrong for any other.

Three properties set it apart from a typical teaching CPU:

1. **The instruction encoding is orthogonal.** The opcode byte is split into three independent
   fields, each driving its own decoder. Almost every control signal *is* a decoder output pin, so
   bus contention is structurally impossible across all 256 opcode values, not merely absent from
   the opcodes that happen to be named.
2. **The control unit is hardwired and has no microcode.** Nine gate sections and three decoders are
   the entire control path. There is no microprogram ROM and no sequencer beyond a four-state ring
   counter.
3. **The machine was verified by simulation before it was wired.** A structural model in
   Logisim-evolution is generated from Python, and checked against two independent behavioural
   models, one at instruction granularity and one at every clock half-step, for every test program.
   The defects this found are listed in [section 8](#verification).

<p class="table-caption"><strong>Table 1.</strong> The machine at a glance.</p>

<div class="table-wrap">

| | |
|---|---|
| Word size | 8 bits, two's complement |
| Architecture | accumulator machine, single data bus |
| Registers | A (accumulator), B (ALU operand), flags (Z, N) |
| Instruction format | 2 bytes: opcode + operand |
| Instruction set | 20 named instructions from a 256-value space |
| Program store | 512 bytes EEPROM, 256 instructions |
| Data store | 8 KiB SRAM, 256 bytes addressable |
| Control | hardwired; 4-state ring counter |
| Integrated circuits | 52, on 12 breadboards |
| ALU operations | `ADD`, `AND`, `OR`, `XOR`, `SHR` |

</div>

### 1.1 Physical organisation

This page is organised by function, but the machine is organised by breadboard, and the two do not
coincide. Twelve boards carry the 52 ICs (Table 2), and the functional groups of sections 3 to 6 are
cut across them wherever a shorter wire was worth more than a tidier diagram. Three splits are worth
naming in advance:

- The state ring sits beside the EEPROM whose $A_8$ it supplies, while the program counter sits
  beside the RAM and the operand register that address it, so the fetch path is two boards.
- The adder is split by nibble, which costs one carry wire and the four low sum bits that go with it.
- The second ALU is split by role rather than by function: the gates on one board, the three output
  latches on the other. That costs sixteen crossing wires, paid in ribbon rather than in timing, since
  they are combinational lines into D inputs sampled half a clock period later.

The Logisim model mirrors this: `Circuits.v3.circ` has one subcircuit per breadboard, so a board on
the screen is a board on the bench. The earlier `Circuits.v2.circ`, partitioned by function, is kept
alongside it, because the per-function verification of section 8 was done against that partitioning,
and the two agree at every clock half-step.

<p class="table-caption"><strong>Table 2.</strong> The twelve breadboards, generated by <code>tools/bom.py</code> from <code>Circuits.v3.circ</code>. The control panel holds switches only.</p>

<div class="table-wrap">

| Board | Parts | ICs |
|---|---|--:|
| Control_Panel | switches, pushbuttons, USB socket | 0 |
| Clock_Board | 2×NE555, 74153, 7414 | 4 |
| State1_Board | AT28C64B, 7474, 7427, 74574, 74541 | 5 |
| State2_Board | 74273, 2×74163, HM6264 | 4 |
| Control_Board | 2×74155, 74153, 7404, 7408, 7432 | 6 |
| ALU1_Hi_Board | 2×7486, 2×7408, 7432, 74574 | 6 |
| ALU1_Lo_Board | 2×7486, 2×7408, 7432, LED array | 5 |
| ALU2_Gate_Board | 2×7408, 2×7486 | 4 |
| ALU2_Lat_Board | 2×7432, 3×74574 | 5 |
| ALU3_Board | 74574 | 1 |
| Register_Board | 74574, 74273, 4078, 7402, 74173 | 5 |
| Output_Board | 74273, 7402, 3×(7447 + display) | 5 |
| Flash_Board | 2×74595 | 2 |
| **Total** | | **52** |

</div>

### 1.2 Power

The boards run from a dedicated bench supply rather than from the programmer's USB rail, which removes
the constraint that shaped several earlier decisions. In particular, the seven-segment series resistors
are sized for brightness rather than for a current budget: at $1\,\mathrm{k\Omega}$ each, three digits
with all seven segments lit draw about $40\,\mathrm{mA}$, which a USB rail already carrying two Arduinos
would have had to be argued about, and a bench supply does not. The CPU rail is switched by an SPST
switch on the control panel, so the programmer can stay powered and connected while the CPU is off.

## Instruction set architecture {#isa}

### 2.1 Orthogonal field decoding

A conventional small CPU assigns opcodes arbitrarily and derives its control signals from a gate
network: in effect a sum-of-products expression per signal, over the opcode bits. That has two costs
at this scale. The gate count grows with the number of instructions, and, more seriously, correctness
becomes something that must be *checked* rather than something that is *structural*: nothing prevents
an unused opcode from asserting two bus drivers at once.

This machine instead splits the opcode byte into three fields,

$$
\mathrm{opcode} =
\underbrace{[\,7{:}5\,]}_{\mathrm{SRC}}\;
\underbrace{[\,4{:}2\,]}_{\mathrm{DST}}\;
\underbrace{[\,1{:}0\,]}_{\mathrm{COND}}, \tag{1}
$$

and gives each its own decoder. SRC names the single device that drives the data bus during
execution; DST names the single device that captures it; COND selects the flag that gates a jump
(Table 3).

<p class="table-caption"><strong>Table 3.</strong> The three opcode fields and what they decode to.</p>

<div class="table-wrap">

| Value | SRC (bus driver) | DST (bus consumer) | COND |
|:-:|---|---|---|
| 0 | A | (none) | always |
| 1 | operand register | A, and the flags | Z |
| 2 | RAM | B | P |
| 3 | A $\gg$ 1 | RAM (write) | N |
| 4 | A + B | output register | — |
| 5 | A AND B | PC (jump) | — |
| 6 | A OR B | halt | — |
| 7 | A XOR B | (spare) | — |

</div>

A 1-of-8 decoder asserts exactly one output, and SRC selects a bus *driver* while DST selects a bus
*consumer*. So for every one of the 256 possible opcode bytes, including those no mnemonic names,
**at most one device drives the data bus, and at most one device captures it.**

This is the central claim of the design. It is not a property of the twenty instructions that were
chosen; it is a property of the decoders, and it would survive any reassignment of mnemonics. Bus
contention, the characteristic failure of hand-wired CPUs and one that destroys output drivers rather
than merely producing wrong answers, cannot occur.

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
  <figcaption id="cpu-diagram-cap">The control unit, almost entirely. Shown: <code>ADD</code>, source A+B, destination A (which also updates the flags). A jump is destination PC; the condition multiplexer picks always, Z, P or N to decide whether it is taken.</figcaption>
</figure>

A second consequence is economic. Since any SRC × DST pair is a legal instruction needing no extra
logic, several useful instructions come free. `STADD` (store $A+B$ to memory without disturbing A)
costs nothing beyond the mnemonic, because it is simply SRC = 4, DST = 3. The same is true of `OUTM`
(memory to output register), `LDBI` (immediate to B) and `MOVBA`. Of the 256 encodings, 20 are named;
the rest are legal, harmless, and mostly useless.

### 2.2 The instruction set

Every instruction is exactly two bytes, one opcode and one operand, and the operand byte is fetched
whether or not the instruction uses it. This wastes half the program store on instructions such as
`ADD`, and it is the right trade: with a fixed length the state sequence is the same for every
instruction, which removes the entire category of control logic that decides how long an instruction
takes.

<p class="table-caption"><strong>Table 4.</strong> The 20 named instructions. ✓ marks those that use their operand byte; the encoding is SRC, DST (and COND for jumps).</p>

<div class="table-wrap">

| Mnemonic | Effect | Operand | Encoding |
|---|---|:-:|---|
| `NOP` | — | | 0, 0 |
| `LDI` | $A \leftarrow \mathrm{imm}$ | ✓ | 1, 1 |
| `LDA` | $A \leftarrow \mathrm{RAM}[\mathrm{imm}]$ | ✓ | 2, 1 |
| `STA` | $\mathrm{RAM}[\mathrm{imm}] \leftarrow A$ | ✓ | 0, 3 |
| `LDBI` | $B \leftarrow \mathrm{imm}$ | ✓ | 1, 2 |
| `LDB` | $B \leftarrow \mathrm{RAM}[\mathrm{imm}]$ | ✓ | 2, 2 |
| `MOVBA` | $B \leftarrow A$ | | 0, 2 |
| `ADD` | $A \leftarrow A + B$ | | 4, 1 |
| `AND` | $A \leftarrow A \wedge B$ | | 5, 1 |
| `OR` | $A \leftarrow A \vee B$ | | 6, 1 |
| `XOR` | $A \leftarrow A \oplus B$ | | 7, 1 |
| `SHR` | $A \leftarrow A \gg 1$ (logical) | | 3, 1 |
| `STADD` | $\mathrm{RAM}[\mathrm{imm}] \leftarrow A + B$ | ✓ | 4, 3 |
| `OUT` | $\mathrm{OUT} \leftarrow A$ | | 0, 4 |
| `OUTM` | $\mathrm{OUT} \leftarrow \mathrm{RAM}[\mathrm{imm}]$ | ✓ | 2, 4 |
| `JMP` | $\mathrm{PC} \leftarrow \mathrm{imm}$ | ✓ | 0, 5, 0 |
| `JZ` | jump if Z | ✓ | 0, 5, 1 |
| `JP` | jump if P | ✓ | 0, 5, 2 |
| `JN` | jump if N | ✓ | 0, 5, 3 |
| `HLT` | stop the clock | | 0, 6 |

</div>

### 2.3 What the instruction set leaves out, and what it costs

The hardware has no subtractor, no left shifter, no multiplier and no divider. These are not
oversights; each omission was priced and accepted.

**Subtraction.** There is no `SUB`. Two's complement gives

$$
x - y = x + \overline{y} + 1, \tag{2}
$$

and against a *constant* $k$ this collapses to a single immediate load, since
$\overline{k} + 1 \equiv 256 - k \pmod{256}$. So `x - 7` is `LDBI 249; ADD`: two instructions, no worse
than a real subtractor would be. Only variable-minus-variable subtraction pays a penalty, needing an
explicit complement sequence. Comparisons against literals dominate in practice, so a dedicated
subtractor would have bought almost nothing for several ICs.

**Left shift.** There is no `SHL`, because $x \ll 1 = x + x$ and the adder is already there:
`MOVBA; ADD`.

**Multiplication** is shift-and-add, in software. For a constant multiplier the compiler unrolls the
chain; for two variables it inlines a 17-instruction loop.

**Division.** There is none at any level, and the compiler *rejects* `/` and `%` rather than silently
approximating them. A divide would have to be inlined at every use, at roughly 30 instructions each,
in a 256-instruction store, because, as the next section explains, this machine cannot call a
subroutine at all, so there is nothing to amortise the cost against.

### 2.4 No subroutines

A jump is DST = 5, which loads the program counter from the *operand register*, that is, from the
immediate byte in the instruction. The PC's parallel-load inputs are wired to the operand register's
outputs and to nothing else; they are not on the data bus.

The consequence is severe: **every jump target is a compile-time constant.** There is no computed
jump, no indirect jump, and therefore no return. A subroutine call has nowhere to keep a return address
that the PC could later be loaded from, so every helper routine in every program must be inlined at
each use.

This is the single largest limitation of the machine. It was accepted knowingly, and it is why the
compiler of [section 7](#toolchain) supports no functions. Lifting it would mean routing the data bus to
the PC's load inputs and adding a register for the return address: perhaps three more ICs, and a real
candidate for future work.

## Coordination: clock, counters and control unit {#control}

### 3.1 A two-phase clock and a four-state ring

Every instruction takes four clock states, generated by a Johnson ring counter over two flip-flops,

$$
00 \;\rightarrow\; 01 \;\rightarrow\; 11 \;\rightarrow\; 10 \;\rightarrow\; 00,
\qquad S_0^{+} = \overline{S_1}, \quad S_1^{+} = S_0 . \tag{3}
$$

The states are: $00$ fetch opcode, $01$ fetch operand, $11$ execute, $10$ idle. A Johnson ring was
chosen over a binary counter because **exactly one bit changes per transition**, so no decoded state
signal can glitch through an intermediate code. With a binary counter the transition $01 \rightarrow 10$
passes through $00$ or $11$ for a gate delay, and $11$ is the execute state: a transient execute pulse in
the middle of a fetch. Here glitch immunity is structural, not timed, and it costs nothing, since two
flip-flops are the minimum for four states anyway.

Timing uses both clock phases:

$$
\mathrm{RCLK} = \overline{\mathrm{CLK}}, \qquad
\mathrm{EXEC} = S_1 \cdot S_0, \qquad
\mathrm{ALU\_CK} = \mathrm{RCLK} \cdot \overline{S_1}. \tag{4}
$$

The rising edge of CLK advances the state ring, counts the program counter and opens the RAM write
window. The rising edge of RCLK, half a cycle later when the bus has settled, loads every register.
This separation is what allows register clocks to be gated with combinational enables at all, and it
gives the design its governing timing rule:

> **No load enable may change while RCLK is high.**

Every gated clock in the machine is justified against this rule, and the one place it was broken was a
real defect ([section 8.4](#verification)).

### 3.2 The control unit proper

The control unit is three decoders and nine gate sections. Both 1-of-8 decoders are enabled by

$$
\mathrm{DEC\_EN} = \mathrm{EXEC} \cdot \mathrm{RESET\_L}, \tag{5}
$$

so every decoded control signal is inert outside the execute state, and reset forces them inert
whatever the state, which is also what releases a halt.

Four control signals are *not* simply decoder pins, and each exception is forced by the topology rather
than chosen:

$$
\mathrm{A\_OUT\_L} = \mathrm{SRC0\_L} \cdot \mathrm{STATE01\_L}, \qquad
\mathrm{STATE01\_L} = S_1 + \overline{S_0}, \tag{6}
$$

$$
\mathrm{RAM\_INP\_L} = \mathrm{D\_RAM\_L} + \overline{\mathrm{CLK}}, \tag{7}
$$

$$
\mathrm{PC\_INP\_L} = \mathrm{PC\_COND\_L} \cdot \mathrm{RESET\_L}, \tag{8}
$$

$$
P = \overline{Z + N}. \tag{9}
$$

- Eq. (6) exists because the accumulator must also drive the bus during state $01$, so that the ALU
  result latches can capture $f(A, B)$ on the $01 \rightarrow 11$ edge.
- Eq. (7) makes the RAM write window the CLK-high half of execute, while the source still drives and
  the address is stable.
- Eq. (8) holds a taken jump's load for the whole execute state. It is deliberately *not* narrowed by a
  clock term: the 74163's load is sampled on the clock edge that ends execute (section 3.4), so it must
  still be asserted there.
- Eq. (9) derives the "positive" flag from the two stored flags, so that it cannot disagree with them:
  exactly one of Z, N and P holds at any time, by construction.

The jump condition is a 1-of-4 multiplexer with inputs $(V_{CC}, Z, P, N)$, selected by the COND field,
whose output enable is the decoded "destination is PC" signal:

$$
\mathrm{PC\_COND\_L} = \overline{\mathrm{D\_PC\_L}} \cdot \mathrm{mux}(\mathrm{COND}). \tag{10}
$$

An unconditional `JMP` is therefore not a special case: it is COND = 0 selecting a hard-wired logic one.

### 3.3 Why reset parks the ring in state 10

Reset is asynchronous, so it changes every state-derived clock enable at an arbitrary moment: exactly
what the timing rule forbids. The answer is to choose the park state carefully. **State $10$ is the only
state in which nothing at all is enabled**: both fetch-register clocks need $\overline{S_1}$, so does
$\mathrm{ALU\_CK}$, and every decoder-derived clock is inert because $\mathrm{EXEC} = 0$. Accordingly
$\mathrm{RESET\_L}$ is wired to $S_0$'s $\overline{\mathrm{CLR}}$ and to $S_1$'s $\overline{\mathrm{PRE}}$.

Parking in $00$ instead, the obvious choice, leaves the opcode-register clock and $\mathrm{ALU\_CK}$
live, so a reset pressed while the machine is halted (when RCLK parks high) latches an indeterminate
byte as the next opcode. This was seen in simulation before it was wired.

### 3.4 Construction and parts

Coordination takes four breadboards and nineteen ICs (Table 5). The split is physical rather than
functional: the state ring sits next to the EEPROM whose $A_8$ it supplies, and the program counter next
to the RAM and the operand register that address it, because that is where the wires are shortest.

<p class="table-caption"><strong>Table 5.</strong> Parts for the coordination boards. Reset is a resistor, a capacitor and a pushbutton, with no IC.</p>

<div class="table-wrap">

| Board | Parts | ICs |
|---|---|--:|
| Clock_Board | 74153, 7414, 2×NE555 | 4 |
| State1_Board | AT28C64B, 7474, 7427, 74574, 74541 | 5 |
| State2_Board | 74273, 2×74163, HM6264 | 4 |
| Control_Board | 2×74155, 74153, 7404, 7408, 7432 | 6 |

</div>

**Clock source and halt gating.** A single 74153 4-to-1 multiplexer does source selection and the halt
gate at once, with select inputs $S_1 = \mathrm{SWITCHOVER}$, $S_0 = \mathrm{HLT}$ and data inputs
$(\mathrm{AUTO}, \mathrm{GND}, \mathrm{MANUAL}, \mathrm{GND})$. The selected input is the NE555 output
when running free, the debounced pushbutton when single-stepping, and ground in either mode once HLT is
asserted. The clock comes out of the multiplexer already gated, so there is no separate "run" AND gate
on the CLK path at all, and RCLK is one inverter section.

**Reset.** $\mathrm{RESET\_L}$ is a node, not a gate output: a resistor to $V_{CC}$, a capacitor to
ground, and a pushbutton that shorts it to ground. On power-up the capacitor holds the node low until it
charges; pressing the button pulls it low again. An earlier version was
$\mathrm{RESET\_L} = \overline{\mathrm{RESET\_BTN}} \cdot \mathrm{POR}$, with POR a 7474 clocked by
$\overline{\mathrm{CLK}}$, and the AND gate was the defect: a mechanical button bounces for several
milliseconds, so every press chopped $\mathrm{RESET\_L}$ into a burst of pulses, and the state ring's
clear is level-sensitive. Passing the button through the RC makes the bounce invisible and saves a
chip. A Schmitt-trigger inverter (7414) rather than a 7404 cleans up the result, because its input is an
RC ramp, which an ordinary inverter would oscillate on.

The price of the program counter's synchronous clear is that reset zeroes the PC only on the next rising
clock edge. The state ring parks the instant the button goes down, so nothing executes in the interval,
and nothing but the EEPROM address even reads the PC; when running free, the clear lands within one
clock period. When single-stepping there is no edge until the step button is pressed, so the panel also
wires the reset button into the step monostable's trigger: a pulse that is inert in state $10$, where
every gated clock is held low and $\mathrm{DEC\_EN}$ is false.

**Program counter.** Two 74163 synchronous 4-bit counters share CLK and are cascaded through the low
nibble's terminal count into the high nibble's count enable, so the carry is an enable chain rather than
a clock ripple. Every control pin of a 74163 is synchronous to the clock edge, and the design relies on
that: both count enables are driven by EXEC, so the counting edge is the one that *ends* execute, and a
taken jump asserts the load across that same edge. One edge and one multiplexer pin decide between
counting and loading, and the load suppresses the increment by construction, so there is no window in
which an asynchronous load and a carry can disagree.

The enables are sampled at an edge the state ring also takes, which is safe in the ordinary synchronous
sense: EXEC cannot fall until the ring's 74HC74 has propagated through two further gates, tens of
nanoseconds after the counter has latched, against a hold-time requirement of a few.

**Decoders.** Logisim-evolution's TTL library has no 74155, so the two 1-of-8 decoders and the 1-of-4
condition multiplexer are modelled as stand-in subcircuits (`DEC3TO8`, `MUX4L`), checked separately
against the datasheet truth tables; the bill of materials reports the real parts. The same technique
covers the other missing parts (section 8.2).

## Live state: registers, bus, RAM and flags {#state}

### 4.1 A single bus and two registers

All data movement passes over one 8-bit bus. The SRC field selects its driver, the DST field its
consumer, and registers load on RCLK once the bus has settled. The clock for each destination is

$$
\mathrm{CK}_d = \mathrm{RCLK} \cdot \mathrm{EN}_d, \tag{11}
$$

where $\mathrm{EN}_d$ is the inverted decoder pin for that destination. Gating clocks is normally poor
practice; it is safe here precisely because of the timing rule of section 3.1: every enable is a decoder
output that settles while CLK is high and RCLK is still low.

**Why only two registers.** A is the accumulator; B is the ALU's second operand and nothing else. So any
nested expression must spill to memory, because there is no third place to hold an intermediate. The
compiler allocates variables upward from `0x00` and temporaries downward from `0xff`, so a collision is
detectable rather than silent.

**The accumulator is a transparent-latch trap.** A's data inputs and its tri-state outputs are both on
the data bus. This is safe *only* because the part is edge-triggered: a transparent latch wired the same
way would form a combinational loop through the bus and oscillate. A 74573 cannot stand in for the
74574 here, which is worth recording because the substitution looks harmless on a parts list.

**B needs no output enable.** B is the only register wired permanently to the ALU rather than to the bus.
Since nothing but the ALU ever reads it, it needs no tri-state output and is a plain 8-bit register: a
small instance of a principle used throughout, that a signal with exactly one consumer does not need to
be bussed.

### 4.2 The flags

Only two flags are stored, Z and N:

$$
Z = \overline{\textstyle\bigvee_{i=0}^{7} D_i}, \qquad N = D_7, \tag{12}
$$

with $P = \overline{Z + N}$ derived on the control board (eq. 9). The zero detector is one 4078, an
8-input NOR straight off the bus, which is eq. (12) in a single part. The first version factored it into
four 2-input NORs (one 7402) followed by a 4-input AND built from two sections of a 7411, on the
assumption that an 8-input NOR could not be had; checking rather than assuming saved a chip and two
intermediate nets. If the 4078 cannot be had after all, the 7402/7411 factoring is the fallback, and it
will not fit the register board as drawn.

**The flags are read off the bus, not off A.** Z and N are computed from the bus value at the instant it
is written, not from the accumulator's output afterwards. This is what makes `LDA x; JZ` behave as a
programmer expects: the flags describe the value just loaded, with no extra instruction to test it.

**The flag enable is an alias, not a copy.** The flag register's enable is *the same net* as A's load
enable: flags update exactly when A is written, and never otherwise. That is deliberate, and it is also
the machine's most awkward constraint, because there is no way to set flags without also writing A, so
no `CMP` instruction is possible without new hardware. The flag register is a 74173, whose enable is
synchronous, so this net reaches it ungated; it is the only register in the machine with an ungated
clock.

**No overflow flag.** There is no V flag. So N after a subtraction is a correct signed comparison *only
if* the subtraction does not overflow the 8-bit signed range, which is guaranteed whenever both operands
lie in $[-64, 63]$. This is a correctness boundary, not a performance one, and the compiler documents it.

### 4.3 Memory interface

The data SRAM is addressed directly by the operand register, whose outputs are permanently enabled onto
the address lines. Control is

$$
\overline{\mathrm{OE}} = \mathrm{RAM\_OUT\_L}\ \ (\text{decoded SRC} = 2), \qquad
\overline{\mathrm{WE}} = \mathrm{D\_RAM\_L} + \overline{\mathrm{CLK}}\ \ (\text{decoded DST} = 3,\ \text{windowed}), \tag{13}
$$

with the second chip select driven from $S_1$, so the device is deselected during both fetch states at no
gate cost. Address lines $A_8$ to $A_{12}$ are grounded: of the 8 KiB available, 256 bytes are reachable,
because the operand is eight bits wide.

### 4.4 Construction and parts

<p class="table-caption"><strong>Table 6.</strong> Parts for the state-holding boards. The RAM, an HM6264LP-10, sits on State2_Board (Table 5).</p>

<div class="table-wrap">

| Board | Parts | ICs |
|---|---|--:|
| Register_Board | 74574 (A), 74273 (B), 4078, 7402, 74173 | 5 |
| Output_Board | 74273, 7402, 3×7447 | 5 |

</div>

Layout follows one rule throughout, adopted after the first board proved unreadable: **no more than six
ICs per row**, with two to four grid points clear between terminal I/O pins. Signal names carry `_INP` /
`_OUT` suffixes for direction and `_L` for active-low, so a net's role can be read from its label alone,
on a board with no room for notes.

## Arithmetic: the ALU {#alu}

### 5.1 Five units and no operation select

The ALU is not a single part and has no operation-select input. It is five independent combinational
networks, all computing at once from the same two operands, each with its own result latch and its own
tri-state bus gate:

$$
\begin{aligned}
\mathrm{ADD} &= A + B && \text{(8-bit ripple carry, carry-out unused)}\\
\mathrm{AND} &= A \wedge B,\quad \mathrm{OR} = A \vee B,\quad \mathrm{XOR} = A \oplus B && \text{(bitwise)}\\
\mathrm{SHR} &= A \gg 1 && \text{(logical; bit 7 filled with zero)}
\end{aligned} \tag{14}
$$

The first operand comes from the bus, the second from B. Because the SRC field selects which latch
drives the bus, choosing the operation and routing the result are the same act: there is no ALU function
decoder and no multiplexer on the result. `SHR` is a *logical* shift and does not sign-extend, so it is
division by two only for non-negative values; the compiler carries this restriction through rather than
hiding it.

**The ALU latch clock is the subtlest signal in the machine.** The five result latches are clocked by
$\mathrm{ALU\_CK} = \mathrm{RCLK}\cdot\overline{S_1}$, and *both* terms are needed. Each was first got
wrong.

*Why RCLK and not CLK.* The latch must sample the bus while A drives it, which is the whole of state
$01$; either edge within that state would do for the capture. But raw CLK also rises at
$01 \rightarrow 11$ and at $11 \rightarrow 10$, and on the way out of execute the latch would re-sample a
bus it is itself driving, latching its own output plus B.

*Why $\overline{S_1}$ and not RCLK alone.* Freezing the latches during execute is what makes the RAM
write window safe. By eq. (7), $\overline{\mathrm{WE}}$ does not close cleanly at the $11 \rightarrow 10$
edge: $\overline{\mathrm{CLK}}$ falls one gate delay after CLK rises, while $\mathrm{D\_RAM\_L}$ needs four
gate delays to rise, so $\overline{\mathrm{WE}}$ pulses low for about three gate delays into state $10$,
with the address and the bus source still selected. That stale pulse is harmless *if and only if* the
bus value is the same as during the intended window. With RCLK alone, the latch re-captures
$f(\text{bus}, B)$ halfway through execute, while it is itself the bus source, so `STADD` stored $A + 2B$
instead of $A + B$. With $\overline{S_1}$ gating it, the latch has not moved since state $01$, and the
stale pulse merely rewrites the byte that is already there.

This dependency, a timing hazard on one board neutralised by a gating term on another, is the least
robust part of the design, and is taken up again in [section 9](#discussion).

### 5.2 Construction and parts

The ALU dominates the parts count: 21 of the machine's 52 ICs, 40 % of the total, over five breadboards
(Table 7). The adder alone is 11 ICs, since an 8-bit ripple-carry adder built from 7486 XOR, 7408 AND and
7432 OR sections needs five gates per bit. It is split by nibble across two boards, which costs one carry
wire and the four low sum bits that travel with it.

<p class="table-caption"><strong>Table 7.</strong> Parts for the ALU boards.</p>

<div class="table-wrap">

| Board | Parts | ICs |
|---|---|--:|
| ALU1_Lo_Board | 2×7486, 2×7408, 7432 | 5 |
| ALU1_Hi_Board | 2×7486, 2×7408, 7432, 74574 | 6 |
| ALU2_Gate_Board | 2×7408 (AND), 2×7486 (XOR) | 4 |
| ALU2_Lat_Board | 2×7432 (OR), 3×74574 | 5 |
| ALU3_Board | 74574 (the shift right is wiring) | 1 |

</div>

The shift-right unit is nothing but wiring plus its latch, so removing `SHR` removes exactly two parts and
no logic. It stays because shift-and-add multiplication uses it, but it is the first thing to drop if
board space runs short.

## The program store {#store}

### 6.1 Two planes, not an interleaved stream

The program store is a parallel EEPROM addressed as

$$
\mathrm{address} = \{\,S_0,\ \mathrm{PC}[7{:}0]\,\}: \tag{15}
$$

$A_0$ to $A_7$ carry the program counter, and $A_8$ the state bit that tells the two fetch states apart.
The resulting organisation is easy to get wrong: the store is **two 256-byte planes**, not a
byte-interleaved stream. Opcodes occupy `0x000`–`0x0ff` and operands `0x100`–`0x1ff`, each indexed by the
program counter directly. Instruction $n$ lives at addresses $n$ and $256 + n$, *not* at $2n$ and $2n+1$,
and the program counter counts instructions rather than bytes.

The benefit is that there is no address arithmetic anywhere in the hardware: the PC feeds the low address
lines unmodified and the state bit feeds the high one. The cost is that exactly one piece of software
must know the layout. Here that is a single function, `asm.image()`, and the fact is recorded in a
comment there, because it has already caused confusion once.

### 6.2 The EEPROM is off the main bus

Nothing but the two fetch registers ever reads the program store, and those registers never load from
anywhere else. So eight wires run from the EEPROM's data pins directly to both registers' data inputs,
bypassing the data bus entirely. Three things follow:

1. The EEPROM's $\overline{\mathrm{CE}}$ and $\overline{\mathrm{OE}}$ can be tied low permanently: there
   is no bus turnaround to time, in hardware or in software.
2. The data bus is free during both fetch states, which is what lets A drive it in state $01$ for the ALU
   latches (eq. 6).
3. $\overline{\mathrm{WE}}$ is tied high, so the CPU cannot write its own program store under any fault.

The two fetch registers have no load enable, so their clocks are gated directly:

$$
\mathrm{OPCODE\_CK} = \mathrm{RCLK}\cdot\overline{S_1}\cdot\overline{S_0}\ \ (\text{state } 00), \qquad
\mathrm{OPD\_CK} = \mathrm{RCLK}\cdot\overline{S_1}\cdot S_0\ \ (\text{state } 01). \tag{16}
$$

Both complement terms come from the state flip-flops' own $\overline{Q}$ pins, so these cost no
inverters: a small illustration of why the state ring exports its complements rather than letting each
consumer re-invert. They are built not as ANDs of RCLK but as NORs of CLK, using

$$
\overline{\mathrm{CLK} + X} = \overline{\mathrm{CLK}}\cdot\overline{X} = \mathrm{RCLK}\cdot\overline{X}, \tag{17}
$$

so one 7427 triple 3-input NOR replaces a 7411 triple AND *and* takes the active-low terms directly. The
same identity is used for every register clock in the machine: $\mathrm{A\_CK} =
\overline{\mathrm{CLK} + \mathrm{A\_INP\_L}}$ on a 7402 section next to A, which lets the destination
decoder's active-low pin drive the gate with nothing in between, and saves three inverter sections on the
control board. The one way to get this wrong is to feed such a gate RCLK instead of CLK, which gives
$\mathrm{CLK}\cdot\overline{X}$: the right enable on the wrong clock phase, and silent.

The operand register's output enable is grounded, because its outputs must always drive the RAM address
lines and the PC's parallel-load inputs. It reaches the data bus, when `LDI` needs it, through a separate
74541 bus gate controlled by the decoded SRC = 1 pin.

### 6.3 Construction and parts

<p class="table-caption"><strong>Table 8.</strong> Parts for the fetch path and the program store.</p>

<div class="table-wrap">

| Board | Parts | ICs |
|---|---|--:|
| State1_Board | AT28C64B-15PU EEPROM, 7474 (ring), 7427 (fetch clocks), 74574 (operand), 74541 (bus gate) | 5 |
| State2_Board | 74273 (opcode), beside the PC and the RAM | 1 |

</div>

The EEPROM is an AT28C64B-15PU: 8 KiB in a 28-pin DIP, of which 512 bytes are used. Address lines $A_9$ to
$A_{12}$ are grounded in the CPU, so only the first 512-byte bank is reachable as wired. Routing those
four lines to a DIP switch instead would give sixteen selectable programs for one switch and no logic, an
obvious and cheap extension left unmade only because it was not needed.

## Software toolchain {#toolchain}

Three pieces of software were written for the machine: an assembler, a compiler and an EEPROM programmer.

### 7.1 Assembler

A two-pass assembler resolves labels, then emits two bytes per instruction, and a separate function lays
the result out in EEPROM address order, per eq. (15). The separation matters: `assemble()` returns the
logical instruction stream `[op, opd, op, opd, …]`, because that is what an instruction *is*, while
`image()` is the only place that knows how the address lines are wired. Confusing the two loads a program
interleaved into the opcode plane, which runs as noise.

### 7.2 A compiler for a C-shaped language

The compiler accepts a small C-like language in which every value is a signed 8-bit integer, because that
is the only type the hardware has. A variable is declared by assigning to it. It supports assignment,
arithmetic and bitwise expressions, relational `if`/`else`, `while`, `for`, writes to the output
register, `#` comments and `return` (which compiles to `HLT`). There are no functions, for the reason in
section 2.4. This is its acceptance test, which compiles to 24 instructions with 2 variables and 2
temporaries:

```c
var1 = 4;                  # all vars are signed int8
vartwo = var1 * 3;
if (vartwo < 11) {} else {};
while () {}                # while () {} is while (1) {}
return;                    # no functions or anything
```

Code generation follows from what the hardware leaves out (section 2.3). Subtracting a constant folds to
one immediate load. A constant multiplier is unrolled into a shift-and-add chain, and the *negated*
multiplier is tried as well, keeping the shorter chain, since $x \cdot k \equiv x \cdot (k - 256)$ in
eight bits. Two-variable multiplication falls back to a 17-instruction inlined loop. Division is rejected
with a diagnostic rather than approximated.

Register allocation is trivial by necessity: A holds every intermediate and B is the ALU's second operand,
so any nested expression spills to RAM, variables upward from `0x00` and temporaries downward from `0xff`.

One known inefficiency: the generic shift-and-add chain is used even for very small constant multipliers.
`x * 3` emits twelve instructions where `MOVBA; ADD; LDB x; ADD` would do in four. This is purely an
optimisation and is left for later.

### 7.3 EEPROM programmer

The programmer is an Arduino Uno driving the AT28C64B through two 74HC595 shift registers. The first 595
drives $A_0$–$A_7$, the second I/O$_0$–I/O$_7$. The Uno drives $A_8$, $\overline{\mathrm{WE}}$ and
$\overline{\mathrm{OE}}$ directly, and $A_9$–$A_{12}$ are grounded, which matches the CPU's 512-byte
address space.

**Why shift registers rather than a latch.** The obvious alternative is a transparent latch fed from the
same eight lines that carry the data, as an earlier version of this jig did. The 74HC595 has *separate*
shift and output registers, so all sixteen outputs stay still while new bits clock in, and change once,
together, on the latch clock. A latch sharing the data lines forces two bus turnarounds per byte and
glitches the address lines through whatever the data byte happened to be; on a device whose
$\overline{\mathrm{CE}}$ is grounded, an address glitch while $\overline{\mathrm{WE}}$ is low is a write
to the wrong cell.

**Shift order.** Bits sent first travel furthest down the chain, so the high address byte is sent first.
With MSB-first transfer, bit 0 lands on $Q_A$ and bit 7 on $Q_H$, giving a straight
$Q_A \ldots Q_H \rightarrow A_0 \ldots A_7$ mapping with nothing crossed.

**Three parts that are not optional.**

- A 10 kΩ pull-up on $\overline{\mathrm{WE}}$, because the Uno's pins are inputs until `setup()` runs,
  and a floating $\overline{\mathrm{WE}}$ on a device whose $\overline{\mathrm{CE}}$ is grounded corrupts
  the program at every power-up.
- A 330 Ω resistor in series with each data line, because the bus turnaround is timed in software, and a
  bug or a reset mid-write puts the Uno in a drive fight with the EEPROM.
- A 100 nF decoupling capacitor at each of the three ICs.

**Write completion** is detected by polling I/O7, which reads back inverted until the internal write
finishes. That takes about 1 ms per byte, against the 10 ms a blind delay would have to allow, so the
full 512 bytes load in about 0.5 s. Each byte is read back and checked immediately, and a separate
full-bank pass catches a byte disturbed by a *later* write, which the per-byte check cannot.

**Page mode is deliberately unused.** The device supports page writes, which would save about 0.4 s. But
the page load cycle time is 150 µs, while a hexadecimal byte on a 115 200-baud serial link takes three
characters, about 260 µs. Page mode therefore cannot be driven directly off the serial stream, and the
saving on a program loaded once does not justify buffering around it.

## Verification {#verification}

### 8.1 Method

The machine was verified before it was wired, by requiring three models to agree. A structural model is
generated into Logisim-evolution format from Python; two independent behavioural models are written
directly in Python, one stepping by instruction and one by clock half-step. A test program passes only
when all three agree at every step. The half-step model is the one that catches timing defects, since an
instruction-level model cannot see a signal that is wrong for three gate delays.

An automated suite runs six stages, in order of increasing scope: stand-in block equivalence, the SRAM
wrapper, each board on its own, the clock board, the compiler, and finally the whole machine at every
half-step. The compiler stage alone compiles and runs 2,162 generated programs.

### 8.2 Modelling missing parts

Logisim-evolution's TTL library lacks six parts the design uses. Each is modelled as a stand-in
subcircuit, checked separately against its datasheet truth table, and mapped to the real part only in the
bill of materials (Table 9). That keeps the simulation honest about the parts count without pretending the
library contains what it does not.

<p class="table-caption"><strong>Table 9.</strong> Stand-in subcircuits and the real parts they stand for.</p>

<div class="table-wrap">

| Stand-in | Real part | Function |
|---|---|---|
| `REG8` | 74273 | 8-bit register |
| `REG8_TS` | 74574 | 8-bit register, tri-state output |
| `REG4_LE` | 74173 | 4-bit register, synchronous enable |
| `BUSGATE8` | 74541 | octal bus buffer |
| `DEC3TO8` | 74155 | 1-of-8 decoder |
| `MUX4L` | 74153 | 1-of-4 multiplexer |

</div>

### 8.3 Results

The full suite passes. Table 10 gives the whole-machine stage: each program runs in both the structural
and the behavioural model, and the two are compared at every clock half-step.

<p class="table-caption"><strong>Table 10.</strong> Whole-machine verification. "Half-steps" is the number of clock half-steps compared between the structural and behavioural models; all agreed.</p>

<div class="table-wrap">

| Program | What it exercises | Instructions | Half-steps |
|---|---|--:|--:|
| `add` | immediate load, add, output | 9 | 96 |
| `loop` | conditional branch, loop | 60 | 504 |
| `sub` | two's-complement subtraction | 13 | 128 |
| `mul` | shift-and-add multiplication | 58 | 488 |
| `cover` | every instruction at least once | 34 | 296 |
| reset mid-run | asynchronous reset during execution | — | 540 |
| restart after halt | reset released from a halted state | — | 200 |

</div>

The `mul` program computes $13 \times 5 = 65$ (`0x41`) by shift-and-add in 58 instructions: the clearest
single demonstration that a machine with no multiplier can multiply.

### 8.4 Defects found

The process found five real defects. They are listed because the process is the point, and a verification
method that finds nothing has shown nothing.

1. **`STADD` stored $A + 2B$.** The ALU result latches were clocked on RCLK alone, so they re-sampled a bus
   they were themselves driving. Fixed by $\mathrm{ALU\_CK} = \mathrm{RCLK}\cdot\overline{S_1}$
   (section 5.1).
2. **Jumps to any address ending in `0xf` landed on `0x00`.** With the 74193 program counter of an earlier
   revision, the ripple carry is combinational in silicon, but the simulation model arms it only on a
   count-mode falling edge, so a jump holding the asynchronous parallel load across the counting edge
   misbehaved in the model. It was first worked around by moving the PC clock from EXEC to $S_1$, and
   removed outright by the move to the 74163, whose load is synchronous: the disagreement has no window
   left to live in.
3. **Reset while halted latched a junk opcode.** Reset parked the state ring in $00$, where the
   opcode-register clock is live. Fixed by parking in $10$, the only state in which nothing is enabled
   (section 3.3).
4. **Releasing a halt pulsed RCLK.** The expression $\mathrm{RCLK} = \overline{\mathrm{CLK}} \cdot
   \mathrm{RUN}$ glitches, because the RUN inverter beats the clock multiplexer by one gate delay, briefly
   leaving both inputs high. Fixed by removing the AND entirely: the multiplexer has already gated CLK, so
   the term was redundant as well as harmful.
5. **A board test was testing a stale netlist.** One test read a previously generated circuit file rather
   than building its own, so it would have passed against an outdated design for ever. Fixed by having the
   test run the generator.

Two of these, the first and the third, were at first dismissed as describing "a regime the machine never
enters". That was wrong both times, and it is the most useful lesson of the project: in a machine with
asynchronous reset and gated clocks, the states you believe are unreachable are exactly where the defects
collect, because nothing tests them.

## Discussion and conclusion {#discussion}

### 9.1 What was achieved

An 8-bit CPU was designed, modelled, verified and built from 52 integrated circuits on twelve boards,
with a 20-instruction set, a hardwired control unit of three decoders and nine gate sections, and a
complete toolchain: an assembler, a compiler for a C-shaped language, and an EEPROM programmer. Addition,
subtraction, multiplication and conditional loops all run on hardware that has no subtractor, no
multiplier and no microcode.

The design's strongest property is the orthogonal opcode encoding. Making nearly every control signal a
decoder pin turns freedom from bus contention from something to be verified into something structural,
across all 256 opcode values, and it yields several useful instructions at no hardware cost. For a machine
of this size it looks simply better than conventional opcode assignment, and it is the result most worth
carrying to another design.

### 9.2 Weaknesses

**The ALU is 40 % of the machine.** Twenty-one of the 52 ICs do arithmetic, eleven of them the
ripple-carry adder alone, where two 74283 4-bit adders would do. Building it from gates was chosen so that
it could be seen; that is the right choice for a demonstration machine and the wrong one for any other.

**Two timing margins rest on coupling between boards.** The RAM write enable,
$\overline{\mathrm{WE}} = \mathrm{D\_RAM\_L} + \overline{\mathrm{CLK}}$, is a known-dirty signal that
pulses low for about three gate delays past the end of execute. It is harmless only because
$\mathrm{ALU\_CK}$'s $\overline{S_1}$ term has frozen the bus source: a dependency between two signals on
different boards, enforced by nothing but a comment. If a future bus source is not frozen during execute,
the stale pulse writes garbage, and the failure will look like intermittently bad RAM. The same reasoning
covers the SRAM's $S_1$-driven chip select. These are the least robust parts of the design, and a cleaner
answer, a dedicated write-window term rather than a borrowed one, would cost one gate section.

**The flag enable is a load-bearing alias.** That the flag register's enable is the same net as A's load
enable is drawn as a tunnel pair, not a gate, so there is no component to point at when it causes trouble.
It also means no `CMP` instruction is possible: setting flags without writing A has no signal to drive it,
and the only spare decoder pin is the machine's last expansion slot.

**The toolchain is verified; the hardware jig is not.** The programmer firmware compiles cleanly, and the
compiler is verified over 2,162 programs, but the programmer has not yet been run against the real chip,
and the device's software data-protection sequences were written from memory rather than from the
datasheet. Both facts are recorded in the source and in the hardware notes.

### 9.3 Future work

In order of value per IC added:

1. **Subroutine calls.** Route the data bus to the PC's load inputs and add a return-address register:
   roughly three ICs, and it removes the constraint that forces every helper to be inlined and makes
   division prohibitive.
2. **Replace the gate-level adder** with a pair of 74283s, freeing eight ICs and folding ALU1's two
   breadboards into part of one: by far the largest single saving available, not taken only because the
   7486/7408/7432 sections were already on hand.
3. **A dedicated RAM write window**, rather than one borrowed from the clock phase, removing the
   cross-board timing coupling above.
4. **Sixteen selectable programs**: route EEPROM $A_9$–$A_{12}$ to a DIP switch instead of ground. One
   switch, no logic.
5. **A small-multiplier special case in the compiler**, replacing the twelve-instruction generic chain with
   four instructions for `x * 3` and similar.

### 9.4 Closing remark

The governing constraint was that the machine be good enough for demonstration: loops and addition in
hardware, subtraction and multiplication in software. Against that it succeeds, and the margin is in the
verification rather than in the hardware. Checking three models against each other at every clock
half-step found five real defects, two of them in states that had been confidently argued to be
unreachable. In a hand-wired machine, where a timing defect shows up as an intermittent wrong answer
rather than a compiler error, that method was worth far more than the time it took.

## References {#references}
<ol class="references">
  <li id="ref-1">Microchip Technology, <em>AT28C64B: 64-Kbit (8K × 8) Parallel EEPROM with Page Write and Software Data Protection</em>, DS20006432A, 2020. <a href="https://www.microchip.com/en-us/product/AT28C64B">microchip.com/en-us/product/AT28C64B</a></li>
  <li id="ref-2">Texas Instruments, <em>SN74LS541 Octal Buffers and Line Drivers With 3-State Outputs</em>, datasheet. <a href="https://www.ti.com/lit/ds/symlink/sn74ls541.pdf">ti.com/lit/ds/symlink/sn74ls541.pdf</a></li>
  <li id="ref-3">Arduino, <em>Arduino Uno Rev3 Datasheet</em>. <a href="https://docs.arduino.cc/resources/datasheets/A000066-datasheet.pdf">docs.arduino.cc/resources/datasheets/A000066-datasheet.pdf</a></li>
  <li id="ref-4">Logisim-evolution project, documentation and source repository. <a href="https://github.com/logisim-evolution/logisim-evolution">github.com/logisim-evolution/logisim-evolution</a></li>
</ol>
