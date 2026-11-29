---
layout: default
title: "Brookhaven"
subtitle: "Inclusive and diffractive jet photoproduction, from HERA to the Electron-Ion Collider, with Pythia 8 and Sherpa 3"
description: "Pythia 8 and Sherpa 3 are validated against ZEUS inclusive-jet and H1 diffractive-dijet photoproduction at HERA, then used to predict jets at eight Electron-Ion Collider beam settings."
active_nav: "projects"
aliases:
  - /projects/brookhaven/
pageScript: "/js/projectScript.js"
pageStyle: "/css/projectstyle.css"
math: true
# date: the report's own date. Without it Hugo takes the date from lastmod,
# and a lastmod of today can read as the future in UTC and skip the page.
date: 2026-11-24
# Pinned: the last change to the text (ported from the report).
lastmod: 2026-11-30
---

<div class="abstract">
  <div class="title">Abstract</div>
  <p>Jets produced by quasi-real photons at the Electron-Ion Collider (EIC) will probe the partons of both the proton and the photon. Since no electron-proton data exist yet at EIC energies, simulations for the EIC must first be tested at HERA.</p>
  <ul>
    <li><strong>Validation.</strong> We compare the general-purpose event generators Pythia 8 and Sherpa 3 with the ZEUS measurement of inclusive-jet photoproduction at $\sqrt{s}=318\,\mathrm{GeV}$.</li>
    <li><strong>Pythia.</strong> Scanning the proton PDF, the MPI regulator, the generation cut and the lepton's PDF and QED shower, we find that only the generation cut and the lepton PDF change the description substantially. With an LO proton PDF, Pythia describes the data to about 10 %.</li>
    <li><strong>Sherpa.</strong> At MC@NLO accuracy, with a 6 GeV generation cut and the NNPDF2.3 LO or MSHT20 LO proton PDF, it describes the ZEUS normalisation (mean yields 1.00 and 0.94). A symmetric two-jet generation cut makes its positive and negative weights nearly cancel, which we diagnose quantitatively; requiring a single jet cures this.</li>
    <li><strong>EIC predictions.</strong> We carry the validated Pythia setup to eight EIC beam settings and three proton PDFs. Below $E_T\approx10\,\mathrm{GeV}$ the jet cross section depends on the generation cut. Backward jets are governed by the electron energy and forward jets by the proton energy, so that settings with equal $\sqrt{s}$ give the same total cross section but $\eta$ distributions differing by two orders of magnitude. The proton PDFs agree to about 5 %, except for the most forward jets at a proton energy of $130\,\mathrm{GeV}$, where they differ by up to 50 %. Sherpa (resolved photons only) gives cross sections from 1.6 to 0.4 times Pythia's, falling with $\sqrt{s}$.</li>
    <li><strong>Diffractive dijets.</strong> Against the H1 measurement of diffractive dijet photoproduction, Pythia's hard-diffraction model with resolved photons only describes the data (MC/H1 0.9 to 1.0). With direct photons included it lies 1.5 times above, since the gap-survival model cannot suppress direct photons. At the EIC, with direct photons included, H1's selection and a wider $x_{I\!P}$ range, the diffractive dijet cross section falls from 0.3 nb at $18\times275\,\mathrm{GeV}$ to 6 pb at $9\times130\,\mathrm{GeV}$.</li>
  </ul>
</div>

## Introduction {#introduction}

### 1.1 The Electron-Ion Collider

The Electron-Ion Collider (EIC), under construction at Brookhaven National Laboratory, will collide polarised
electrons with polarised protons and with ions over a centre-of-mass energy range of
$\sqrt{s}\approx 20$ to $100\,\mathrm{GeV}$, upgradable to about $140\,\mathrm{GeV}$, at luminosities of
$10^{33}$ to $10^{34}\,\mathrm{cm^{-2}s^{-1}}$ and with about $70\,\%$ beam polarisation [[1](#ref-1)].
Its programme covers the partonic structure of the nucleon and of nuclei, the origin of the nucleon spin, and
the onset of gluon saturation. Jets produced by quasi-real photons are part of that programme: they probe the
partons of the proton and, through the hadronic component of the photon, the structure of the photon
itself [[1](#ref-1), [2](#ref-2)].

### 1.2 HERA and what it left us

HERA collided $27.5\,\mathrm{GeV}$ electrons or positrons with $920\,\mathrm{GeV}$ protons
($\sqrt{s}=318\,\mathrm{GeV}$) until 2007, and remains the only electron-proton collider to have operated.
Its experiments measured jet photoproduction in detail [[3](#ref-3), [4](#ref-4), [5](#ref-5)]. In particular, ZEUS measured inclusive-jet cross
sections with $300\,\mathrm{pb^{-1}}$ for photon virtualities $Q^2<1\,\mathrm{GeV}^2$, in the $\gamma p$
centre-of-mass range $142<W_{\gamma p}<293\,\mathrm{GeV}$, for jets with $E_T^{\rm jet}>17\,\mathrm{GeV}$ and
$-1<\eta^{\rm jet}<2.5$, and extracted $\alpha_s(M_Z)$ from them [[5](#ref-5)]. Next-to-leading-order (NLO)
QCD described these data well, except for jets at low $E_T^{\rm jet}$ and high $\eta^{\rm jet}$ [[5](#ref-5)].
H1 measured diffractive dijet photoproduction, in which the proton stays intact and is tagged far
forward [[6](#ref-6)]. Because no electron-proton data exist at EIC energies yet, any simulation
meant for the EIC must first be tested against HERA.

### 1.3 Photoproduction in brief

Inclusive-jet photoproduction is the reaction

$$
e(k) + p(P) \;\to\; e(k') + \gamma(q) + p(P) \;\to\; e(k') + \mathrm{jet} + X,
\qquad Q^2=-q^2,\quad y=\frac{P\cdot q}{P\cdot k}, \tag{1}
$$

where $Q^2$ is the photon's virtuality and $y$ the fraction of the electron's energy it carries (in the
proton rest frame). When the exchanged photon is almost real ($Q^2\to 0$), the electron acts as a source of
photons whose spectrum is given by the equivalent-photon (Weizsäcker–Williams)
approximation [[7](#ref-7), [8](#ref-8)]. The jet cross section then factorises into the photon flux
$f_{\gamma/e}$, the parton densities of the photon and of the proton, and a partonic cross section:

$$
\sigma_{ep\to e\,\mathrm{jet}\,X} = \sum_{a,b}\int\!\mathrm{d}y\, f_{\gamma/e}(y)
\int\!\mathrm{d}x_\gamma\, f_{a/\gamma}(x_\gamma,\mu^2)
\int\!\mathrm{d}x_p\, f_{b/p}(x_p,\mu^2)\;
\hat\sigma_{ab\to\mathrm{jets}}(x_\gamma y\,x_p\,s,\mu^2), \tag{2}
$$

where $x_\gamma$ and $x_p$ are the momentum fractions of the partons $a$ and $b$ taken from the photon and
the proton. The photon takes part in the hard scattering in one of two ways [[9](#ref-9), [10](#ref-10)]:

- **direct**: the photon couples to a parton of the proton as a point-like particle and
    transfers all its energy to the hard process, $f_{a/\gamma}=\delta(1-x_\gamma)$. At LO the processes are
    QCD Compton scattering and photon–gluon fusion (figure 1),

    $$
    \gamma q\to qg, \qquad \gamma g\to q\bar q; \tag{3}
    $$

- **resolved**: the photon first fluctuates into a hadron-like state, and one of its partons,
    carrying a fraction $x_\gamma$ of the photon's momentum, takes part in the hard scattering, which is then
    an ordinary QCD $2\to2$ process (figure 2),

    $$
    qq'\to qq',\quad q\bar q\to gg,\quad qg\to qg,\quad gg\to gg,\ \dots \tag{4}
    $$

    The rest of the photon is left behind as a photon remnant. The partons are described by photon parton
    distribution functions (PDFs), which contain a perturbative ($\gamma\to q\bar q$) and a
    non-perturbative (vector-meson-like) part [[11](#ref-11), [12](#ref-12)].

{{< fig src="/resources/Brookhaven/diagrams/inclusive_direct_compton.png,/resources/Brookhaven/diagrams/inclusive_direct_fusion.png" alt="Figure 1 (a),Figure 1 (b)" size="medium" caption=`Direct photoproduction at leading order: QCD Compton scattering, $\gamma q\to qg$ (left), and photon–gluon fusion, $\gamma g\to q\bar q$ (right). The photon enters the hard scattering whole and leaves no remnant. The processes are described in Refs. [<a href="#ref-9">9</a>, <a href="#ref-10">10</a>, <a href="#ref-13">13</a>]; the drawings follow Fig. 1 of Refs. [<a href="#ref-3">3</a>, <a href="#ref-14">14</a>], and photon–gluon fusion also Fig. 1 of Ref. [<a href="#ref-15">15</a>].` >}}

{{< fig src="/resources/Brookhaven/diagrams/inclusive_resolved.png" alt="Figure 2" size="medium" caption=`Resolved photoproduction at leading order, here $qg\to qg$: a parton carrying a fraction $x_\gamma$ of the photon's momentum enters the hard scattering, and a photon remnant is left behind. The process is described in Refs. [<a href="#ref-9">9</a>, <a href="#ref-10">10</a>, <a href="#ref-13">13</a>]; the drawing follows Fig. 1(b) of Ref. [<a href="#ref-3">3</a>] and Fig. 1(a) of Ref. [<a href="#ref-14">14</a>].` >}}

Direct processes dominate when the photon carries most of the hard system's momentum fraction $x_\gamma$;
resolved processes dominate at small $x_\gamma$. A resolved photon behaves partly like a hadron: it leaves a
remnant and can undergo several partonic interactions in one collision (multiparton interactions,
MPI) [[16](#ref-16), [10](#ref-10), [17](#ref-17)].
These soft effects matter most for jets at low $E_T$ and in the forward (proton) direction, exactly where the
ZEUS data are hardest to describe [[5](#ref-5), [18](#ref-18)].

### 1.4 Goals of this work

This work uses two general-purpose Monte Carlo event generators, Pythia 8 and Sherpa 3, to

1. validate both against the ZEUS inclusive-jet measurement [[5](#ref-5)], and learn which settings
    matter and why;
1. fix a validated setup for each generator;
1. predict inclusive-jet photoproduction at the EIC for eight beam-energy settings and several proton
    PDFs;
1. find where these predictions are robust and where they depend on the model;
1. test Pythia's hard-diffraction model [[19](#ref-19), [20](#ref-20)]
    against H1's diffractive dijets and carry it to the
    EIC beam settings.

It extends an earlier Pythia-only study of the same measurement and three EIC energies by
Rathi and Palni [[21](#ref-21)]: we add a second generator with NLO capability [[22](#ref-22), [13](#ref-13)], much wider parameter
scans, and a systematic look at how the beam energies shape the jet distributions.

Section 2 describes the generators, the analysis chain and every quantity we varied.
Section 3 validates Pythia and Sherpa against ZEUS, and section 4 compares
Pythia's diffraction model with H1. Section 5 presents the EIC predictions, inclusive and
diffractive, and section 6 discusses and summarises the results.

## Methodology and tools {#methods}

### 2.1 Why Monte Carlo event generators

A fixed-order calculation predicts cross sections for partons, but a detector records hadrons. A
general-purpose event generator goes the whole way. It factorises an event into a perturbative hard
scattering, parton showers that dress it with initial- and final-state radiation, multiparton interactions
and beam remnants, and a non-perturbative hadronisation model. The result is a list of final-state
particles that can be analysed exactly like data [[9](#ref-9), [22](#ref-22)]. We use two generators because
they make different modelling choices at almost every one of these stages. Where they agree, a prediction
is robust; where they disagree, the spread measures the model uncertainty [[2](#ref-2)].

### 2.2 Pythia 8

Pythia 8.3 [[9](#ref-9)] is organised in three levels:

- the *process level* generates the hard scattering;
- the *parton level* adds initial- and final-state showers, MPI and beam remnants;
- the *hadron level* fragments the partons into hadrons with the Lund string model and decays the
    unstable ones.

Each level has a single, in-house implementation by default, and the shower and MPI are interleaved in one
common evolution in transverse momentum. From the user's side Pythia is a C++
library [[9](#ref-9)]: the user's own program creates a `Pythia` object, configures it with a few
text switches, and asks it for one event at a time. In our setup the events go directly, in the same
compiled program, to HepMC, FastJet and Rivet. Everything photoproduction needs is built in, and only the
proton PDF comes from LHAPDF [[23](#ref-23)]:

- the photon flux of the electron;
- the photon PDF (CJKL [[11](#ref-11)]);
- the leading-order (LO) $2\to2$ matrix elements;
- the shower, MPI and string model.

This makes Pythia self-contained and fast: no integration step precedes event generation, and
$10^6$ events take about 25 to 45 minutes on one core in our setups (table 2).

**Photoproduction in Pythia.** With `PDF:lepton2gamma = on`, the electron beam is
replaced by its equivalent-photon flux,

$$
f_{\gamma/e}(y,Q^2)\,\mathrm{d} Q^2 = \frac{\alpha_{\rm em}}{2\pi}\,\frac{1+(1-y)^2}{y}\,
\frac{\mathrm{d} Q^2}{Q^2}, \tag{5}
$$

with $y$ the photon's energy fraction (eq. (1)), integrated up to `Photon:Q2max`
$=1\,\mathrm{GeV}^2$. Direct and resolved processes are generated
together (`Photon:ProcessType = 0`) in the proportion the cross sections dictate [[9](#ref-9)].

- Direct photons have no initial-state shower and no MPI.
- For resolved photons, the backward shower can end in a $\gamma\to q\bar q$ splitting, collapsing the
    photon back into a point-like state. No further MPI are then allowed below that scale.

The MPI rate is controlled by the regulator of the $2\to2$ cross section, $\mathrm{d}\hat\sigma/\mathrm{d} p_T^2\propto 1/(p_T^2+p_{T0}^2)^2$, with

$$
p_{T0}(\sqrt{s}) = p_{T0}^{\rm ref}\left(\frac{\sqrt{s}}{7\,\mathrm{TeV}}\right)^{0.215}, \tag{6}
$$

where for photon–proton collisions $\sqrt{s}$ is the $\gamma p$ invariant mass $W$ [[9](#ref-9), [10](#ref-10)].
A larger $p_{T0}^{\rm ref}$ means fewer MPI. The proton default is $2.28\,\mathrm{GeV}$ (the Monash tune);
for photons, $3.0\,\mathrm{GeV}$ fits H1 charged-hadron spectra in $\gamma p$ and $3.30\,\mathrm{GeV}$ fits
OPAL $\gamma\gamma$ data [[10](#ref-10), [2](#ref-2)].

### 2.3 Sherpa 3

Sherpa 3 [[22](#ref-22), [24](#ref-24)] is a framework of separate modules, each responsible for one
phase of the event, coordinated by a steering module. The modules include:

- the matrix-element generators Amegic and Comix;
- phase-space integration (Phasic);
- the Catani–Seymour dipole shower (CSShower) [[25](#ref-25)];
- MPI in the Sjöstrand–van Zijl model (Amisic) [[16](#ref-16)];
- cluster hadronisation (Ahadic);
- the beam spectra, including the equivalent-photon approximation (EPA).

One-loop matrix elements come from external libraries, in our setup BlackHat. Its strength is
precision: Sherpa can match NLO matrix elements to its shower with the MC@NLO
method [[26](#ref-26)], and has done so for resolved photoproduction [[13](#ref-13)]. The price is a
multi-stage workflow:

1. Amegic writes process code that must be compiled;
1. every process is integrated, and its phase-space grids optimised, before the first event;
1. for each new setting (a PDF or a cut), this integration is repeated.

The result then depends on how well these parts are configured to work together.

**Our Sherpa setup.** The card takes the photon from the electron with the EPA
($Q^2_{\rm max}=1\,\mathrm{GeV}^2$), uses the SaS 2M photon PDF [[12](#ref-12)] (`SASGSherpa`) for its
partons, and takes the proton PDF from LHAPDF. The process is `93 93 -> 93 93` at MC@NLO accuracy. It
uses Amegic for the Born term, Comix for the real emission and BlackHat for the
virtual correction: three matrix-element sources for a single process. A FastJet jet selector acts on the
matrix-element partons, as a generation cut.
Because the initial state is parton–parton (`93` is any light parton), the photon enters only through
its PDF: **this card generates resolved photoproduction only**, and no direct term. Pythia,
by contrast, generates both. This difference has to be kept in mind in every comparison below.

<p class="table-caption"><strong>Table 1.</strong> The stages of an event in the two generators, as configured here.</p>

<div class="table-wrap">

| Stage | Pythia 8 | Sherpa 3 |
|---|---|---|
| photon flux | built in (EPA) | Beam module (EPA) |
| photon PDF | CJKL, built in | SaS 2M (`SASGSherpa`) |
| proton PDF | LHAPDF | LHAPDF |
| hard process | built-in LO $2\to2$, direct + resolved | Amegic/Comix, resolved only |
| one-loop | — | BlackHat (external) |
| matching | — | MC@NLO |
| shower | $p_T$-ordered, interleaved with MPI | Catani–Seymour dipoles |
| MPI | built in, $p_{T0}^{\rm ref}$ | Amisic |
| hadronisation | Lund string | Ahadic cluster |
| generation cut | $\hat p_T^{\rm min}$ on the $2\to2$ | FastJet selector on ME partons |
| before generation | nothing | compile, integrate (1–2 h) |

</div>

<p class="table-caption"><strong>Table 2.</strong> Measured cost of the HERA runs (one thread per point, 10 to 15 points sharing 24 cores), from the run records.</p>

<div class="table-wrap">

| Run | integration | per $10^6$ events | range |
|---|---|---|---|
| Pythia ($10^7$/point) | — | $\approx 23$ min | 19–24 min |
| Pythia ($10^6$/point, heavier load) | — | $\approx 44$ min | 17–63 min |
| Sherpa MC@NLO ($10^7$/point) | 56 min (up to 2 h) | $\approx 3.4$ h | 1.2–5.2 h |

</div>

Table 2 quantifies the difference. Sherpa's integration alone takes longer than
Pythia's entire $10^6$ events. Its generation is 5 to 10 times slower, and varies by a factor
of four between points of the same run. In practice this decided the division of labour: Pythia
for the wide scans (hundreds of points at $10^6$ to $10^7$ events), Sherpa for a few chosen points.

### 2.4 From events to histograms

Events are written in the HepMC format and analysed with Rivet 4 [[27](#ref-27)]. Jets are built with
FastJet [[28](#ref-28)] in the laboratory frame.

- **HERA**: the ZEUS analysis `ZEUS_2012_I1116258` [[5](#ref-5)]. It requires
    $Q^2<1\,\mathrm{GeV}^2$ and $0.2<y<0.85$, and uses $k_T$ (and anti-$k_T$ [[29](#ref-29)], SISCone) jets with
    $R=1$, $E_T^{\rm jet}>17\,\mathrm{GeV}$ and $-1<\eta^{\rm jet}<2.5$. It gives 12 distributions: $\mathrm{d}\sigma/\mathrm{d} E_T$ and $\mathrm{d}\sigma/\mathrm{d}\eta$ for each algorithm, and $\mathrm{d}\sigma/\mathrm{d} E_T$ in five $\eta$ slices.
- **EIC**: our own analysis `photo_eic`, built on the ZEUS one. It applies the same $Q^2$
    and $y$ cuts, $k_T$ jets with $R=1$ and $E_T$ recombination, $E_T^{\rm jet}>5\,\mathrm{GeV}$ and
    $\vert \eta^{\rm jet}\vert <3.5$. It gives $\mathrm{d}\sigma/\mathrm{d} E_T$ in seven $\eta$ slices, $\mathrm{d}\sigma/\mathrm{d}\eta$ for
    $E_T>5$ and $>10\,\mathrm{GeV}$, and charged-particle spectra ($p_T>0.1\,\mathrm{GeV}$, $\vert \eta\vert <3.5$).
    Positive $\eta$ is always the proton direction.

The scans were organised with Heimdall [[30](#ref-30)], a workflow tool written for this project. It
chains the generator, Rivet and the conversion steps as separate processes, configured by one TOML file per
study, and keeps each physics setting in the tool's own card. A *quantity* (say,
the proton PDF) has a set of values. A *point* is one combination of values, generated once and stored
in a library so that later scans reuse it. A run is a list of quantities, whose points are generated in
parallel, analysed, compared with data and plotted as chosen sets of curves. A point already made with the
same settings is reused rather than regenerated, and Sherpa's integration is cached per card.

**Figures of merit.** For each point and each distribution we compute:

- $\chi^2/\mathrm{ndf}$ against the data, including both statistical uncertainties;
- the *yield*, the ratio of the integrated MC and data cross sections;
- the *tilt*, the fitted change of $\log(\mathrm{MC}/\mathrm{data})$ from the first bin to the
    last, which measures a shape distortion independently of the normalisation.

We use $\chi^2/\mathrm{ndf}$ as a screen rather than a final verdict: the ZEUS distributions are strongly
correlated and their systematic uncertainties are not included.

**Effective sample size.** Weighted events are worth fewer than their number. We quote
$N_{\rm eff}=(\sum w)^2/\sum w^2$, which equals the number of events $N$ for unweighted samples. Every
Pythia sample here is unweighted, so $N_{\rm eff}=N$.

### 2.5 The varied and the fixed quantities

Table 3 lists every quantity we varied, the generator setting it controls, and how it enters
the physics of photoproduction.

<p class="table-caption"><strong>Table 3.</strong> The quantities scanned in this work and their role.</p>

<div class="table-wrap">

| Quantity | Setting | Values | Role in photoproduction |
|---|---|---|---|
| beam energies | `Beams:eA/eB` | HERA $27.5\times920$; EIC $\{5,9,10,18\}\times\{130,275\}$ | $\sqrt{s}$ sets the reach in $x$ and $E_T$; the ratio $E_e/E_p$ sets the boost of the jets |
| proton PDF | `PDF:pSet`, `PDF_SET` | MSHT20, MSTW08, NNPDF2.3/4.0, PDF4LHC21 (LO and NLO) | the proton side of the factorisation; forward jets probe high $x_p$ |
| photon PDF | `PDF_SET[[0](#ref-0)]` (Sherpa) | SaS 2M, CJK | the partons of a resolved photon |
| $p_{T0}^{\rm ref}$ | `MultipartonInteractions:pT0Ref` | 3.2 to 10 GeV | the MPI regulator, eq. (6) |
| $\hat p_T^{\rm min}$ | `PhaseSpace:pTHatMin`; selector `PTMin` | 2 to 20 GeV | the generation cut on the hard process |
| lepton PDF | `PDF:lepton` | on/off | the electron's own QED structure before it emits the photon |
| QED shower from the lepton | `TimeShower:QEDshowerByL` | on/off | photon radiation off the outgoing lepton |
| MPI | `MI_HANDLER` (Sherpa) | Amisic/none | extra scatterings of a resolved photon |
| selector | `FastjetFinder` | $\Delta R$ 0.2–1.6, $k_T$/anti-$k_T$ | which ME configurations Sherpa samples |

</div>

Three of them need a word on their physics.

- **Generation cut.** $\hat p_T^{\rm min}$ (in Pythia) and the selector's
    `PTMin` (in Sherpa) act on the hard process, before showers and hadronisation. Final-state
    radiation and hadronisation lower a jet's $E_T$ below the parton's; initial-state radiation, the photon
    remnant and MPI raise it. The hard process must therefore be generated in a wider region than the one
    measured [[9](#ref-9)]. A cut too close to the analysis threshold removes events whose jets would have
    passed. A cut too far below it wastes events, and below $p_{T0}$ it samples the region where the
    regularised MPI cross section dominates.
- **Lepton PDF.** With `PDF:lepton` on, the incoming electron is described by its
    resummed QED structure function, peaked at $x\to1$ [[9](#ref-9)]. The electron then loses some energy to
    collinear photons before it emits the hard photon. This is the physical description, and it changes the
    photon spectrum and hence the event's inelasticity.
- **Proton PDF.** Pythia's matrix elements are LO, and its default PDF is an LO set with
    $\alpha_s(M_Z)=0.130$, whose value the hard process and MPI also use [[31](#ref-31)]. The large $\alpha_s$
    partly stands in for missing higher orders, acting as a dynamical $K$ factor [[2](#ref-2)]. LO
    PDFs are also used on purpose: NLO PDFs can become unphysical at the small $x$ and $Q^2$ probed by MPI and
    showers [[9](#ref-9)]. A tuned $p_{T0}^{\rm ref}$ is valid only for the PDF set it was tuned
    with [[9](#ref-9)].

**Method.** Our approach is a brute-force scan in the sense of Ref. [[32](#ref-32)]: grids over a
few parameters, compared with data point by point. It is workable here because only two to four parameters
matter, they hardly interact, and Pythia is cheap. The insensitive ones are then fixed on physical
grounds, and only the sensitive one is chosen from the data. We did not tune the generators: we pick among
their documented settings.

## Validation against ZEUS {#zeus}

All comparisons in this section are with the ZEUS inclusive-jet measurement [[5](#ref-5)]: $e^+p$
collisions at $27.5\times920\,\mathrm{GeV}$ ($\sqrt{s}=318\,\mathrm{GeV}$), with the cuts of
section 2. The labels d01 to d12 refer to the Rivet distributions listed in table 4.

<p class="table-caption"><strong>Table 4.</strong> The ZEUS distributions [<a href="#ref-5">5</a>] ($E_T$ in GeV).</p>

<div class="table-wrap">

| Label | Distribution | Label | Distribution |
|---|---|---|---|
| d01 | $\mathrm{d}\sigma/\mathrm{d} E_T$, $-1<\eta<2.5$, $k_T$ | d06 | $\mathrm{d}\sigma/\mathrm{d} E_T$, $1<\eta<1.5$ |
| d02 | $\mathrm{d}\sigma/\mathrm{d}\eta$, $E_T>17$, $k_T$ | d07 | $\mathrm{d}\sigma/\mathrm{d} E_T$, $1.5<\eta<2$ |
| d03 | $\mathrm{d}\sigma/\mathrm{d}\eta$, $E_T>21$, $k_T$ | d08 | $\mathrm{d}\sigma/\mathrm{d} E_T$, $2<\eta<2.5$ |
| d04 | $\mathrm{d}\sigma/\mathrm{d} E_T$, $-1<\eta<0$ | d09, d10 | as d01, anti-$k_T$, SISCone |
| d05 | $\mathrm{d}\sigma/\mathrm{d} E_T$, $0<\eta<1$ | d11, d12 | as d02, anti-$k_T$, SISCone |

</div>

### 3.1 Pythia 8

We scanned eight proton PDFs, $p_{T0}^{\rm ref}$ from 3.2 to 10 GeV, $\hat p_T^{\rm min}$ from 4.5 to
20 GeV, and the two lepton switches, in several hundred points of $10^6$ to $10^7$ events each. Showing all
of them would bury the physics under curves, so each figure below shows one slice. Unless stated otherwise,
the proton PDF is MSTW08 LO [[33](#ref-33)] and $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$. The
$\chi^2/\mathrm{ndf}$, yield and tilt values quoted are averages over the 12 ZEUS distributions.

#### 3.1.1 The lepton PDF and the QED shower from the lepton

Figure 3 shows the four combinations of the lepton PDF and the QED shower from the lepton at
$\hat p_T^{\rm min}=6\,\mathrm{GeV}$, and table 5 lists their figures of merit.

<p class="table-caption"><strong>Table 5.</strong> Lepton PDF and QED shower from the lepton, MSTW08 LO, $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$.</p>

<div class="table-wrap">

|  | $\chi^2/\mathrm{ndf}$ | yield | tilt |
|---|---|---|---|
| **$\hat p_T^{\rm min}=6\,\mathrm{GeV}$** |  |  |  |
| lepton PDF off, QED shower from lepton off | 11.28 | 0.84 | 1.37 |
| lepton PDF off, QED shower from lepton on | 12.57 | 0.83 | 1.46 |
| lepton PDF on, QED shower from lepton off | 7.48 | 1.18 | 0.61 |
| lepton PDF on, QED shower from lepton on | 7.20 | 1.16 | 0.64 |
| **$\hat p_T^{\rm min}=13\,\mathrm{GeV}$, QED shower from lepton off** |  |  |  |
| lepton PDF off | 36.13 | 0.62 | 0.41 |
| lepton PDF on | 7.01 | 0.93 | 0.41 |

</div>

{{< fig src="/resources/Brookhaven/zeus/p1_lepton_d01.png,/resources/Brookhaven/zeus/p1_lepton_d02.png,/resources/Brookhaven/zeus/p1_lepton_d04.png,/resources/Brookhaven/zeus/p1_lepton_d07.png" alt="Figure 3 (a),Figure 3 (b),Figure 3 (c),Figure 3 (d)" size="medium" caption=`Pythia with the lepton PDF and the QED shower from the lepton on and off, against ZEUS: $\mathrm{d}\sigma/\mathrm{d} E_T$ (d01), $\mathrm{d}\sigma/\mathrm{d}\eta$ (d02), and $\mathrm{d}\sigma/\mathrm{d} E_T$ for $-1&lt;\eta&lt;0$ (d04) and $1.5&lt;\eta&lt;2$ (d07). MSTW08 LO, $p_{T0}^{\rm ref}=3.2$, $\hat p_T^{\rm min}=6\,\mathrm{GeV}$.` >}}

**QED shower from the lepton.** Photon radiation off the outgoing lepton hardly affects the jets.
Switching it on or off changes the yield by about 1 % and $\chi^2/\mathrm{ndf}$ by less than 1.3, in
different directions for the two lepton-PDF settings. We keep it off.

**Lepton PDF.** Here the effect is large.

- With the lepton PDF off, the prediction is strongly tilted (mean tilt 1.37 against 0.61). It
    undershoots at low $E_T$ and overshoots at high $E_T$, most clearly for backward jets (d04) and at
    $1.5<\eta<2$ (d07).
- At the appropriate $\hat p_T^{\rm min}=13\,\mathrm{GeV}$ (section 3.1.2) the lepton PDF off
    loses more than a third of the cross section (yield 0.62, $\chi^2/\mathrm{ndf}=36$). The lepton PDF on
    describes both shape and normalisation (yield 0.93, $\chi^2/\mathrm{ndf}=7.0$).
- At $\hat p_T^{\rm min}=6\,\mathrm{GeV}$ the comparison can mislead. A low $\hat p_T^{\rm min}$ adds
    cross section (section 3.1.2), which can compensate for the cross section lost without the lepton
    PDF. With MSHT20 LO, for example, the lepton PDF off then has the lower $\chi^2/\mathrm{ndf}$ (7.5 against
    12.4) despite a tilt of 1.34. Its normalisation is right only by coincidence, and the shape shows it.

The lepton PDF on is also the physical choice: the electron's collinear QED radiation is part of its structure
and reshapes the photon spectrum [[9](#ref-9)]. We keep the lepton PDF **on** and the QED shower from
the lepton **off**.

#### 3.1.2 The generation cut pThatMin

Figure 4 shows the effect of $\hat p_T^{\rm min}$ between 6 and 17 GeV, with the lepton PDF on.

- The yield falls steadily with the cut: 1.17 at 6 GeV, 1.00 at 12, 0.93 at 13, 0.68 at 16, 0.59 at
    17 and 0.34 at 20 GeV.
- Above about 13 GeV the cut eats into the measured phase space. Showers and hadronisation move the
    jet $E_T$ away from the parton $\hat p_T$, so a cut near the analysis threshold of 17 GeV removes events
    whose jets would land above it.
- The comparison of d02 ($E_T>17\,\mathrm{GeV}$) with d03 ($E_T>21\,\mathrm{GeV}$) locates the
    effect: the cut changes the $E_T>17$ distribution far more than the $E_T>21$ one. The bias sits at the
    threshold.
- Below about 12 GeV the cross section still grows, although such events should rarely make a
    $17\,\mathrm{GeV}$ jet. These are hard scatterings with $\hat p_T<E_T^{\rm jet}$ whose jets gain energy
    from initial-state radiation, the photon remnant or MPI, which in a cone of $R=1$ is substantial.

The best description lies at 12 to 13 GeV ($\chi^2/\mathrm{ndf}=6.6$ and 7.3, yields 1.00 and 0.93, with
$10^7$ events). We use 13 GeV, a ratio of about $0.75$ to the analysis threshold. This is the same
generation cut chosen independently for Sherpa's ZEUS predictions in Ref. [[13](#ref-13)], “to comply
with the experimental cut of $E_T>17\,\mathrm{GeV}$”.

{{< fig src="/resources/Brookhaven/zeus/p2_pthatmin_d01.png,/resources/Brookhaven/zeus/p2_pthatmin_d02.png,/resources/Brookhaven/zeus/p2_pthatmin_d03.png" alt="Figure 4 (a),Figure 4 (b),Figure 4 (c)" size="small" caption=`Pythia at $\hat p_T^{\rm min}$ from 6 to 17 GeV against ZEUS: $\mathrm{d}\sigma/\mathrm{d} E_T$ (d01) and $\mathrm{d}\sigma/\mathrm{d}\eta$ for $E_T&gt;17$ (d02) and $E_T&gt;21\,\mathrm{GeV}$ (d03). MSTW08 LO, $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$, lepton PDF on.` >}}

**Looking ahead to the EIC.** The EIC analysis starts at $E_T^{\rm jet}=5\,\mathrm{GeV}$. The same
reasoning puts $\hat p_T^{\rm min}$ well below that, at about 2 to 4 GeV, a region HERA cannot test because
its jets start at 17 GeV. We return to this in section 5.2.

#### 3.1.3 The MPI regulator pT0Ref

Figure 5 and table 6 show $p_{T0}^{\rm ref}$ from 3.2 to 10 GeV at three values of
$\hat p_T^{\rm min}$.

<p class="table-caption"><strong>Table 6.</strong> $\chi^2/\mathrm{ndf}$ (yield) for $p_{T0}^{\rm ref}\times\hat p_T^{\rm min}$, MSTW08 LO, lepton PDF on.</p>

<div class="table-wrap">

|  | $\hat p_T^{\rm min}=6$ | 13 | 17 GeV |
|---|---|---|---|
| $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$ | 7.48 (1.18) | 7.01 (0.93) | 34.38 (0.59) |
| $p_{T0}^{\rm ref}=6.0\,\mathrm{GeV}$ | 6.21 (1.14) | 6.35 (0.92) | 34.08 (0.59) |
| $p_{T0}^{\rm ref}=10\,\mathrm{GeV}$ | 6.21 (1.11) | 6.49 (0.92) | 34.19 (0.59) |

</div>

{{< fig src="/resources/Brookhaven/zeus/p3_ptref_pth60_d08.png,/resources/Brookhaven/zeus/p3_ptref_pth130_d08.png,/resources/Brookhaven/zeus/p3_ptref_pth170_d08.png,/resources/Brookhaven/zeus/p3_ptref_pth60_d02.png,/resources/Brookhaven/zeus/p3_ptref_pth130_d02.png,/resources/Brookhaven/zeus/p3_ptref_pth170_d02.png" alt="Figure 5 (a),Figure 5 (b),Figure 5 (c),Figure 5 (d),Figure 5 (e),Figure 5 (f)" size="small" caption=`Pythia at $p_{T0}^{\rm ref}$ from 3.2 to 10 GeV against ZEUS, for the most forward jets, $2&lt;\eta&lt;2.5$ (d08, top row), and for the $\eta$ distribution above 17 GeV (d02, bottom row), at $\hat p_T^{\rm min}=6$, 13 and 17 GeV (left to right). MSTW08 LO, lepton PDF on.` >}}

At 13 and 17 GeV $p_{T0}^{\rm ref}$ makes almost no difference: $\chi^2/\mathrm{ndf}$ changes by less than
0.7 and the yield by 1 %. Only at 6 GeV does it matter, by about 6 % in yield, and there a smaller value
(more MPI) means more energy in the jets. The most forward slice, d08, is the most sensitive distribution,
as expected: MPI from the photon remnant deposit their energy at large $\eta$. Overall, ZEUS's jets above
17 GeV hardly constrain MPI.

We therefore keep $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$ on physical rather than statistical grounds. It lies
between the photon values fitted to H1 ($\gamma p$, 3.0 GeV) and OPAL ($\gamma\gamma$, 3.3 GeV)
data [[10](#ref-10)], close to Pythia's $\gamma p$ default of 3.0 GeV [[2](#ref-2)]. At
6 GeV, 3.2 GeV is in fact the least good of the three. A small value is a choice for the EIC: there $W$ is
lower, and by eq. (6) a large $p_{T0}^{\rm ref}$ would leave little room for MPI.

#### 3.1.4 The proton PDF

Table 7 lists all eight proton PDFs at $\hat p_T^{\rm min}=6$ and 13 GeV, and figure 6 shows the
LO and NLO members of two NNPDF families [[34](#ref-34), [35](#ref-35)].

<p class="table-caption"><strong>Table 7.</strong> $\chi^2/\mathrm{ndf}$ (yield) for eight proton PDFs, $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$, lepton PDF on, QED shower from lepton off ($10^7$ events per point).</p>

<div class="table-wrap">

| Proton PDF | $\hat p_T^{\rm min}=6\,\mathrm{GeV}$ | $13\,\mathrm{GeV}$ |
|---|---|---|
| **MSTW08 LO** [[33](#ref-33)] | 9.96 (1.168) | 7.25 (0.930) |
| MSHT20 LO, $\alpha_s=0.130$ [[36](#ref-36)] | 16.78 (1.240) | 8.17 (0.973) |
| NNPDF2.3 QCD+QED LO [[34](#ref-34)] | 16.65 (1.223) | 11.56 (0.965) |
| NNPDF2.3 QCD+QED NLO [[34](#ref-34)] | 23.15 (1.294) | 10.05 (1.016) |
| NNPDF4.0 LO [[35](#ref-35)] | 12.81 (1.211) | 6.58 (0.927) |
| NNPDF4.0 MC QCD+QED LO [[35](#ref-35)] | 15.32 (1.210) | 9.69 (0.953) |
| NNPDF4.0 MC QCD+QED NLO [[35](#ref-35)] | 13.23 (1.207) | 7.44 (0.961) |
| PDF4LHC21 [[37](#ref-37)] | 20.19 (1.262) | 9.40 (0.992) |

</div>

{{< fig src="/resources/Brookhaven/zeus/p4_pdf_d01.png,/resources/Brookhaven/zeus/p4_pdf_d02.png" alt="Figure 6 (a),Figure 6 (b)" size="medium" caption=`Pythia with LO and NLO proton PDFs against ZEUS: $\mathrm{d}\sigma/\mathrm{d} E_T$ (d01) and $\mathrm{d}\sigma/\mathrm{d}\eta$ (d02). $p_{T0}^{\rm ref}=3.2$, $\hat p_T^{\rm min}=13\,\mathrm{GeV}$, lepton PDF on.` >}}

The proton PDFs are all similar. At 13 GeV the yields lie within 0.93 to 1.02, the curves are parallel on
every distribution, and $\chi^2/\mathrm{ndf}$ ranges from 6.6 to 11.6. The PDF acts essentially as a
normalisation, because ZEUS's jets probe $x_p$ values where modern PDFs agree. NLO sets bring no gain in
Pythia, and sometimes a loss: NNPDF2.3 NLO and PDF4LHC21 are the two worst at 6 GeV, although NNPDF
NLO sets beat their LO siblings in two of the four comparisons. This is expected in an LO generator.

- Pythia's hard process and MPI use a large $\alpha_s$ ($0.130$ by default), chosen to match
    an LO PDF [[31](#ref-31)]. An NLO set, fitted with $\alpha_s\approx0.118$, breaks that consistency.
- An NLO set's gluon is defined for NLO matrix elements that Pythia does not have. A PDF does
    not make a simulation NLO.
- The MPI regulator was tuned with an LO PDF and is valid for that set only [[9](#ref-9)].

**The Pythia setup.** Lepton PDF on, QED shower from the lepton off,
$p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$, an LO proton PDF, and $\hat p_T^{\rm min}=13\,\mathrm{GeV}$ for
HERA's $E_T>17\,\mathrm{GeV}$. For the proton PDF we use MSTW08 LO, which is among the best at both cuts
and is available in all our scans. NNPDF2.3 LO, the family of Pythia's default tune [[31](#ref-31)],
is an equivalent choice. The resulting $\chi^2/\mathrm{ndf}\approx7$ should be read in context: the ZEUS
distributions are hard to model at low $E_T$ and forward $\eta$, and even a dedicated NLO photon-PDF fit
with tuned MPI reduces their $\chi^2/N_{\rm bins}$ only from 8.4 to 1.9 [[18](#ref-18)].

### 3.2 Sherpa 3

For Sherpa we preselected three proton PDFs (MSTW08 LO, MSHT20 LO and NNPDF2.3 LO) instead of
scanning them. We kept the jet selector of Sherpa's MC@NLO example for dijet and inclusive-jet
production [[38](#ref-38)] (anti-$k_T$, $\Delta R=0.4$), on which our card is based, and varied
only the parameters that parallel Pythia's phase space: the proton PDF, the photon PDF (SaS 2M or
CJK), MPI, and the selector's `PTMin`, the counterpart of $\hat p_T^{\rm min}$.

We use Sherpa at NLO only. At LO the same card undershoots the ZEUS cross section by about a factor
of two, and adding the direct component raises it only to about 0.55 of the data, inside an LO
scale-variation band of 0.43 to 0.70: an LO normalisation below the data, as also seen in
Refs. [[2](#ref-2), [13](#ref-13)].

Figure 7 shows the LO cross section for jet-selector radii $\Delta R$ from 0.2 to 1.6.

{{< fig src="/resources/Brookhaven/zeus/s0_lo_d01.png,/resources/Brookhaven/zeus/s0_lo_d02.png,/resources/Brookhaven/zeus/s0_lo_d04.png,/resources/Brookhaven/zeus/s0_lo_d08.png" alt="Figure 7 (a),Figure 7 (b),Figure 7 (c),Figure 7 (d)" size="medium" caption=`Sherpa at LO (resolved photons) against ZEUS for jet-selector radii $\Delta R=0.2$, 0.4, 0.8 and 1.6: $\mathrm{d}\sigma/\mathrm{d} E_T$ (d01), $\mathrm{d}\sigma/\mathrm{d}\eta$ for $E_T&gt;17\,\mathrm{GeV}$ (d02), and $\mathrm{d}\sigma/\mathrm{d} E_T$ for $-1&lt;\eta&lt;0$ (d04) and $2&lt;\eta&lt;2.5$ (d08). The prediction lies at about half the data in every distribution, whatever $\Delta R$.` >}}

Figure 9 shows Sherpa at MC@NLO accuracy with NNPDF2.3 LO, SaS 2M and MPI, for
`PTMin` of 4, 5 and 6 GeV, with $10^6$ weighted events per point. All three describe the
normalisation, with a mean yield over the twelve distributions of 0.77, 0.99 and 1.00. The curves at
6 GeV are the smoothest, and that sample is worth the most: a median of 142 effective events per
distribution, against 15 and 31 at 4 and 5 GeV. We therefore use `PTMin`$=6\,\mathrm{GeV}$.
Higher cuts behave as Pythia's $\hat p_T^{\rm min}$: in a smaller scan the yield fell to 0.2 to
0.4 at 16 GeV and was compatible with zero at 17 GeV, where the selector cuts into the measured phase space.

Figure 10 compares the three proton PDFs at `PTMin`$=6\,\mathrm{GeV}$. NNPDF2.3 LO and MSHT20
LO both describe the data, with mean yields of 1.00 and 0.94. MSTW08 LO lies about 45 % above them, at
1.43. The photon PDF and MPI matter mainly together. In an LO scan with
$10^5$ unweighted events at `PTMin`$=6\,\mathrm{GeV}$, MPI raised the yield by 18 % with SaS 2M but
45 % with CJK, and CJK raised it by 8 % without MPI but 38 % with it; the NLO scans show the same
pattern within their statistics. At `PTMin`$\geq10\,\mathrm{GeV}$ all four combinations agree to
about 5 %.

Figure 8 shows these four combinations in an earlier, low-statistics NLO sample.

{{< fig src="/resources/Brookhaven/zeus/s1_nlo_d01.png,/resources/Brookhaven/zeus/s1_nlo_d02.png,/resources/Brookhaven/zeus/s1_nlo_d03.png" alt="Figure 8 (a),Figure 8 (b),Figure 8 (c)" size="small" caption=`Sherpa MC@NLO with the SaS 2M and CJK LO photon PDFs, each with and without MPI, against ZEUS: $\mathrm{d}\sigma/\mathrm{d} E_T$ (d01) and $\mathrm{d}\sigma/\mathrm{d}\eta$ for $E_T&gt;17$ (d02) and $E_T&gt;21\,\mathrm{GeV}$ (d03). This is an earlier sample of $10^5$ events with a generation cut of 13 GeV, superseded by figures 9 and 10; its statistical uncertainties are large.` >}}

{{< fig src="/resources/Brookhaven/zeus/s1_ptmin_d01.png,/resources/Brookhaven/zeus/s1_ptmin_d02.png" alt="Figure 9 (a),Figure 9 (b)" size="medium" caption=`Sherpa MC@NLO (resolved photons, $N=2$ selector, $\Delta R=0.4$) for <code>PTMin</code>$=4$, 5 and 6 GeV against ZEUS: $d\sigma/dE_T$ (left) and $d\sigma/d\eta$ (right). NNPDF2.3 LO, SaS 2M, MPI; $10^6$ weighted events per point.` >}}

{{< fig src="/resources/Brookhaven/zeus/s2_pdf_d01.png,/resources/Brookhaven/zeus/s2_pdf_d02.png,/resources/Brookhaven/zeus/s2_pdf_d03.png" alt="Figure 10 (a),Figure 10 (b),Figure 10 (c)" size="small" caption=`Sherpa MC@NLO at <code>PTMin</code>$=6\,\mathrm{GeV}$ with MSTW08 LO, MSHT20 LO and NNPDF2.3 LO against ZEUS: d01, d02, d03. SaS 2M, MPI, $\Delta R=0.4$, $N=2$; $10^6$ weighted events per point.` >}}

These results are statistically fragile. MC@NLO events carry positive and negative
weights [[26](#ref-26), [39](#ref-39)], and with the selector of figure 9 they nearly cancel. At
$\Delta R=0.4$ the integrated real-emission (H) contribution is $-66\,\%$ of the Born-plus-virtual (S)
contribution, and the cross section quoted during generation fluctuates by $\pm61\,\%$. The effective sample
size of a $10^6$-event run is then a few to a few hundred events (table 8). Generating unweighted
events does not cure it: with an expected unweighting efficiency of 0.01 to 0.03 %, Sherpa
produced about one event per second, and $10^5$ events were still worth only $N_{\rm eff}\approx 60$ to 100.

<p class="table-caption"><strong>Table 8.</strong> Sherpa MC@NLO weight statistics at HERA (MSHT20 LO, SaS 2M), from Sherpa's integration output and the Rivet event counts. $N$ is the number of selector jets required above <code>PTMin</code>$=6\,\mathrm{GeV}$.</p>

<div class="table-wrap">

| Selector | H/S (RS/BVI) | unweighting eff. | $\sigma$ in generation | $N_{\rm eff}$ per $10^6$ |
|---|---|---|---|---|
| $N=2$, $\Delta R=0.4$ | $-66\,\%$ | 0.015 % | $\pm61\,\%$ | 2.7 |
| $N=2$, $\Delta R=0.8$ | $-61\,\%$ | 0.034 % | $\pm16\,\%$ | 38 |
| $N=2$, $\Delta R=1.6$ | $-21\,\%$ | 0.023 % | $\pm9\,\%$ | 119 |
| $N=1$, $\Delta R=0.4$ (with MPI) | $+29\,\%$ | 0.023 % | $\pm14\,\%$ | 53 |

</div>

The cause is the generation cut. Sherpa's example [[38](#ref-38)] uses two jet
selectors: at least two jets above 10 GeV, one of which must be above 20 GeV. These asymmetric cuts are
there for the real-emission part of the MC@NLO calculation. Our card kept only a symmetric requirement: two
jets, both above the same `PTMin`. Such cuts are known to be unstable for NLO dijet
calculations [[40](#ref-40)]. Near the cut, a real emission can take transverse momentum from one jet
and fail the cut while its subtraction term passes, so the two no longer cancel locally. A small $\Delta R$
makes this more likely, and table 8 shows the cancellation weakening as $\Delta R$ grows.
Ref. [[13](#ref-13)] likewise uses $R=1$ with asymmetric cuts at HERA.

Requiring a single jet above `PTMin` ($N=1$), which is also the natural cut for an inclusive-jet
measurement, removes the problem (last row of table 8). The real-emission part turns positive
($+29\,\%$ of the Born-plus-virtual), the cross section is stable to $\pm14\,\%$, and the sample is worth 20
times more. With it, Sherpa describes ZEUS with a mean yield of 1.04 and
$\chi^2/\mathrm{ndf}=11.0$ over the twelve distributions, comparable to Pythia. The histograms gain
less, 21 to 233 effective events per distribution: with `PTMin`$=6\,\mathrm{GeV}$ most events have
jets far below $E_T=17\,\mathrm{GeV}$. Raising `PTMin` towards 13 GeV should put most of them in the
measured region.

### 3.3 The two generators against ZEUS

Pythia, with the setup above, describes the ZEUS distributions to within about 10 % over most of
the phase space. Its deviations concentrate at low $E_T$ and in the forward slices, as for NLO
QCD [[5](#ref-5)] and for other generators [[18](#ref-18)]. Sherpa at NLO matches the
normalisation at `PTMin`$=6\,\mathrm{GeV}$ with NNPDF2.3 LO or MSHT20 LO, and a single-jet selector
removes the weight cancellation of the two-jet one. Its samples are, however, much more expensive than
Pythia's, so the scans of section 5 use Pythia, with Sherpa at one setup
(section 5.7).

## Diffractive dijets against H1 {#h1}

In diffractive photoproduction the proton leaves the collision intact, $ep\to e\,+\,2\,\text{jets}\,+X+p'$,
separated from the rest of the event by a large rapidity gap. The process probes the same photon structure as
inclusive jets, but adds a colour-singlet exchange, the Pomeron ($I\!P$), and the question of whether the gap
survives the soft interactions between the photon and proton remnants. We compare Pythia 8 with the
H1 measurement of diffractive dijets with a leading proton [[6](#ref-6)]: $e^+p$ at
$\sqrt{s}=318\,\mathrm{GeV}$, the proton tagged in the Very Forward Proton Spectrometer.

- Photoproduction: $Q^2<2\,\mathrm{GeV}^2$, $0.2<y<0.7$, $0.010<x_{I\!P}<0.024$, $\vert t\vert <0.6\,\mathrm{GeV}^2$.
- Two $k_T$ jets in the $\gamma p$ frame with $E_T^{\rm jet1}>5.5$ and $E_T^{\rm jet2}>4\,\mathrm{GeV}$,
    $-1<\eta^{\rm lab}<2.5$, and $z_{I\!P}<0.8$.
- We use the eight photoproduction distributions, d12 to d19: $z_{I\!P}$, $x_{I\!P}$, $y$, $x_\gamma$,
    $E_T^{\rm jet1}$, $M_X$, $\vert \Delta\eta\vert $ and $\langle\eta\rangle$. MC/H1 values quoted are averages over them.

Figure 11 shows the resolved contribution at leading order, and figure 14 in
section 4.4 the direct one. The proton emits a Pomeron carrying a fraction $x_{I\!P}$ of its
momentum, at squared momentum transfer $t$, and leaves intact as $p'$. A parton with a fraction $z_{I\!P}$ of
the Pomeron's momentum enters the hard scattering, together with a parton carrying a fraction $x_\gamma$ of
the photon's momentum. The jets and the remnants form the system $X$ of mass $M_X$, separated from $p'$ by the
rapidity gap.

{{< fig src="/resources/Brookhaven/diagrams/diffractive_resolved.png" alt="Figure 11" size="medium" caption=`Resolved diffractive dijet photoproduction at leading order: a Pomeron ($I\!P$) is exchanged between the proton and the hard system, and both the photon and the Pomeron leave a remnant. The process is described in Refs. [<a href="#ref-6">6</a>, <a href="#ref-19">19</a>, <a href="#ref-20">20</a>]; the drawing follows Fig. 1(b) of Ref. [<a href="#ref-6">6</a>].` >}}

H1 found that NLO QCD with the H1 2006 diffractive PDFs [[41](#ref-41)], which describes diffractive DIS,
overshoots photoproduction by about a factor of two (a double ratio of $0.51\pm0.09$), with no clear
$x_\gamma$ dependence: diffractive factorisation is broken in photoproduction [[6](#ref-6)].

### 4.1 Hard diffraction in Pythia and Sherpa

Pythia factorises a diffractive event into a Pomeron flux from the proton and a Pomeron PDF, and
scatters a parton of the Pomeron off the photon [[19](#ref-19), [20](#ref-20)]. Gap
survival is then dynamical:

- an event is first selected as diffractive by the Pomeron PDF alone (`Diffraction:sampleType = 3`);
- with `sampleType = 4` it is kept only if the MPI between the photon and proton remnants do not
    fill the gap.

The ratio of the two is Pythia's survival factor. A direct photon has no remnant and so no MPI: its
gap always survives. This is the feature that matters below. We use H1 2006 Fit B LO for the Pomeron flux
and PDF [[41](#ref-41)], with `Diffraction:hardDiffSide` set so that the Pomeron comes from the
proton.

Sherpa's hard-diffraction model [[42](#ref-42)] is not in the released 3.0.5: its
Pomeron and Reggeon beam spectra and the H1 diffractive PDFs exist only in the development version, so this
section uses Pythia alone.

### 4.2 Resolved photons only

Pythia's lepton PDF supplies the photon for the direct processes. With it off, the direct photons
are gone: across 120 points the cross section with both photon roles requested equals that of resolved
photons alone ($0.98\pm0.10$). We scanned the proton PDF, $\hat p_T^{\rm min}$ from 2 to 8 GeV and
$p_{T0}^{\rm ref}$ from 2.8 to 3.6 GeV with the lepton PDF on and off. Of these, the lepton PDF off with
$\hat p_T^{\rm min}=2\,\mathrm{GeV}$ and $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$ (QED shower off) describes the
data best (figure 12 and table 9).

- MC/H1 is $0.98$ with NNPDF2.3 LO [[34](#ref-34)], $0.92$ with NNPDF2.3 NLO, $0.91$ with
    PDF4LHC21 [[37](#ref-37)], $0.98$ with NNPDF4.0 MC NLO and $0.81$ with NNPDF4.0 LO [[35](#ref-35)], at
    $\chi^2/\mathrm{ndf}=0.4$ to $0.8$.
- The shape of $x_\gamma$ is described too: high between 0.3 and 0.6, low above 0.8.
- With $\hat p_T^{\rm min}=4\,\mathrm{GeV}$ every bin falls by about 30 %, and with 6 GeV to about
    0.2: the cut removes the lowest-$E_T$ jets H1 measures.

This agreement leaves out the direct photons, which are part of the measured cross section; the next two
subsections include them.

<p class="table-caption"><strong>Table 9.</strong> MC/H1 per bin for resolved photons only (lepton PDF off), NNPDF2.3 LO, $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$, $10^6$ events.</p>

<div class="table-wrap">

|  | $\hat p_T^{\rm min}=2\,\mathrm{GeV}$ | $\hat p_T^{\rm min}=4\,\mathrm{GeV}$ |
|---|---|---|
| $x_{I\!P}$ | 0.75, 1.11, 1.02 | 0.53, 0.77, 0.77 |
| $x_\gamma$ | 0.99, 1.40, 0.97, 0.79 | 0.51, 0.96, 0.70, 0.65 |
| $E_T^{\rm jet1}$ | 1.08, 0.81, 1.13, 1.48 | 0.71, 0.71, 0.90, 0.96 |
| $\vert \Delta\eta\vert $ | 0.99, 0.90, 1.06, 1.18 | 0.70, 0.71, 0.72, 0.77 |

</div>

{{< fig src="/resources/Brookhaven/h1/h0_res_pdf_d13.png,/resources/Brookhaven/h1/h0_res_pdf_d15.png,/resources/Brookhaven/h1/h0_res_pdf_d16.png,/resources/Brookhaven/h1/h0_res_pdf_d18.png" alt="Figure 12 (a),Figure 12 (b),Figure 12 (c),Figure 12 (d)" size="small" caption=`Pythia against H1 [<a href="#ref-6">6</a>]: $x_{I\!P}$, $x_\gamma$, $E_T^{\rm jet1}$ and $\vert \Delta\eta\vert $ for five proton PDFs, with the lepton PDF off (resolved photons only), $\hat p_T^{\rm min}=2\,\mathrm{GeV}$ and $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$.` >}}

### 4.3 Gap survival and the Pomeron PDF

With the lepton PDF on, both photon roles are generated. Table 10 and figure 13 show the two gap
treatments and the four H1 Pomeron PDFs available in Pythia (NNPDF4.0 LO [[35](#ref-35)],
$\hat p_T^{\rm min}=3\,\mathrm{GeV}$, $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$).

- Every combination overshoots, from 1.49 to 2.74. The shapes in $z_{I\!P}$, $x_{I\!P}$, $y$, $E_T$
    and $M_X$ are described; $x_\gamma$ is not.
- Dynamical gap survival lowers the cross section by about a quarter (sampleType 4 over 3: 0.73 to
    0.79).
- Fit B LO, the LO fit consistent with Pythia's LO matrix elements, is the lowest; Fit A NLO
    is 35 % higher.

<p class="table-caption"><strong>Table 10.</strong> MC/H1 averaged over d12 to d19, by Pomeron PDF and gap treatment. NNPDF4.0 LO, $\hat p_T^{\rm min}=3\,\mathrm{GeV}$, $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$, lepton PDF on, $10^6$ events.</p>

<div class="table-wrap">

| Pomeron PDF | sampleType 3 (no survival) | sampleType 4 (MPI-checked) |
|---|---|---|
| H1 2006 Fit B LO | 1.92 | 1.49 |
| H1 2007 Jets NLO | 2.02 | 1.59 |
| H1 2006 Fit B NLO | 2.32 | 1.77 |
| H1 2006 Fit A NLO | 2.74 | 2.01 |

</div>

{{< fig src="/resources/Brookhaven/h1/h1_gap_d15.png,/resources/Brookhaven/h1/h1_gap_d16.png,/resources/Brookhaven/h1/h1_pomset_d15.png,/resources/Brookhaven/h1/h1_pomset_d16.png" alt="Figure 13 (a),Figure 13 (b),Figure 13 (c),Figure 13 (d)" size="small" caption=`Left: no gap survival (sampleType 3) against MPI-checked survival (sampleType 4), H1 Fit B LO. Right: the four Pomeron PDFs with sampleType 4. $x_\gamma$ and $E_T^{\rm jet1}$.` >}}

### 4.4 Resolved and direct photons

In the direct process (figure 14) the whole photon enters the hard scattering. It leaves no
photon remnant, and so nothing that could interact with the proton remnant and fill the gap.

{{< fig src="/resources/Brookhaven/diagrams/diffractive_direct.png" alt="Figure 14" size="medium" caption=`Direct diffractive dijet photoproduction at leading order: the photon couples point-like to a parton of the Pomeron, and only the Pomeron leaves a remnant. The process is described in Refs. [<a href="#ref-6">6</a>, <a href="#ref-19">19</a>, <a href="#ref-20">20</a>]; the drawing follows Fig. 1(a) of Ref. [<a href="#ref-6">6</a>].` >}}

Generating each photon role alone (`Photon:ProcessType`) locates the excess (figure 15).

- Resolved photons alone give MC/H1 $=0.75$, direct photons alone $0.74$, and together $1.49$.
- Direct photons fill only $x_\gamma>0.6$. In the highest $x_\gamma$ bin they alone give 1.56 times the
    data, and both roles together 2.30.
- Fitting a separate scale to each role on $x_\gamma$ gives $s_{\rm res}=1.03$ and $s_{\rm dir}=0.21$,
    at $\chi^2/\mathrm{ndf}=0.34$; one common scale gives 0.52 at $\chi^2/\mathrm{ndf}=1.71$. Over all eight
    distributions the scales are 1.15 and 0.17.

Pythia's gap survival therefore treats resolved photons about right and leaves direct photons
unsuppressed, as expected from a mechanism built on MPI. A suppression of direct photons by about 0.2 would be
needed. With MC@NLO in Sherpa, Krauss and Meinzinger fit $R_{\rm dir}\approx0.3$ to 0.5 and
$R_{\rm res}\approx0.4$ to 1.3 [[42](#ref-42), [43](#ref-43)]; at LO and NLO the
separation of the two roles differs, so the numbers are not directly comparable, but both point to a
suppressed direct component.

{{< fig src="/resources/Brookhaven/h1/h2_role_d12.png,/resources/Brookhaven/h1/h2_role_d15.png,/resources/Brookhaven/h1/h2_role_d16.png" alt="Figure 15 (a),Figure 15 (b),Figure 15 (c)" size="small" caption=`Resolved and direct photons, and both together, against H1: $z_{I\!P}$, $x_\gamma$ and $E_T^{\rm jet1}$. NNPDF4.0 LO, H1 Fit B LO, sampleType 4, $\hat p_T^{\rm min}=3\,\mathrm{GeV}$, $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$.` >}}

### 4.5 The remaining parameters

With both photon roles (lepton PDF on), NNPDF4.0 LO, $\hat p_T^{\rm min}=2\,\mathrm{GeV}$ and
$p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$, MC/H1 is $1.53$ at $\chi^2/\mathrm{ndf}=6.2$ (figure 16).

- **Proton PDF.** NNPDF4.0 LO gives 1.53, NNPDF2.3 LO 1.55, NNPDF2.3 NLO 1.60, PDF4LHC21 1.69 and
    NNPDF4.0 MC NLO 1.79. The hard process takes its parton from the Pomeron, so the proton PDF enters
    through the MPI, and so the gap survival; it changes the normalisation, not the shape.
- **$p_{T0}^{\rm ref}$.** From 2.8 to 3.6 GeV MC/H1 rises from 1.46 to 1.75: less MPI, more
    surviving gaps. With the lepton PDF off the rise is larger ($\times1.4$ against $\times1.2$), since every
    event then has a photon remnant.
- **$\hat p_T^{\rm min}$.** 2 and 3 GeV agree; 4, 6 and 8 GeV give 1.33, 0.52 and 0.11, cutting
    into the measured $E_T$ range.
- **The QED shower off the lepton** changes nothing (0.99 to 1.04).

None of these removes the excess at high $x_\gamma$, and lowering $p_{T0}^{\rm ref}$ or raising
$\hat p_T^{\rm min}$ to match the normalisation would hide a direct-photon problem behind parameters it does
not belong to.

{{< fig src="/resources/Brookhaven/h1/h3_best_pdf_d15.png,/resources/Brookhaven/h1/h3_best_ptref_d15.png,/resources/Brookhaven/h1/h3_best_ptmin_d16.png" alt="Figure 16 (a),Figure 16 (b),Figure 16 (c)" size="small" caption=`Both photon roles, H1 Fit B LO, sampleType 4: the proton PDF ($x_\gamma$), $p_{T0}^{\rm ref}$ ($x_\gamma$) and $\hat p_T^{\rm min}$ ($E_T^{\rm jet1}$). Unless varied: NNPDF4.0 LO, $\hat p_T^{\rm min}=2\,\mathrm{GeV}$, $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$.` >}}

### 4.6 Summary

- Pythia with resolved photons only (lepton PDF off) describes the H1 diffractive dijets,
    MC/H1 0.9 to 1.0 at $\chi^2/\mathrm{ndf}\approx0.5$, the best description among the settings scanned.
- With direct photons included, the prediction is 1.5 times the data, the excess at
    $x_\gamma\to1$. Direct photons have no remnant, so MPI-based gap survival cannot suppress them; the data
    ask for a direct suppression of about 0.2.
- The Pomeron PDF (up to 35 %), $p_{T0}^{\rm ref}$ (up to 20 %) and the proton PDF (up to
    17 %) change the normalisation, not the $x_\gamma$ shape.

## Predictions for the EIC {#eic}

### 5.1 Setup

We generated $e^-p$ photoproduction with the Pythia setup validated in section 3.1:

- lepton PDF on, QED shower from the lepton off;
- $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$;
- $Q^2<1\,\mathrm{GeV}^2$, direct and resolved photons.

We used eight beam settings, every combination of $E_e\in\{5,9,10,18\}\,\mathrm{GeV}$ and
$E_p\in\{130,275\}\,\mathrm{GeV}$ (table 11), three LO proton PDFs (MSTW08 LO, MSHT20 LO and
NNPDF4.0 MC QCD+QED LO) and $\hat p_T^{\rm min}\in\{2,4,5,6,13\}\,\mathrm{GeV}$. That makes 120 points of
$10^6$ unweighted events each. The analysis is `photo_eic` (section 2); its distributions
are listed in table 12. Positive $\eta$ is the proton direction. The figures and tables use MSTW08 LO and
$\hat p_T^{\rm min}=4\,\mathrm{GeV}$ unless stated otherwise.

<p class="table-caption"><strong>Table 11.</strong> The beam settings.</p>

<div class="table-wrap">

| $E_e\times E_p$ (GeV) | $\sqrt{s}$ (GeV) |
|---|---|
| $5\times130$ | 51.0 |
| $9\times130$ | 68.4 |
| $10\times130$ | 72.1 |
| $5\times275$ | 74.2 |
| $18\times130$ | 96.7 |
| $9\times275$ | 99.5 |
| $10\times275$ | 104.9 |
| $18\times275$ | 140.7 |

</div>

<p class="table-caption"><strong>Table 12.</strong> The <code>photo_eic</code> distributions ($k_T$, $R=1$).</p>

<div class="table-wrap">

| Label | Distribution |
|---|---|
| d01 | $\mathrm{d}\sigma/\mathrm{d} E_T$, $\vert \eta\vert <3.5$ |
| d02, d03 | $\mathrm{d}\sigma/\mathrm{d}\eta$, $E_T>5$, $>10\,\mathrm{GeV}$ |
| d04 | $\mathrm{d}\sigma/\mathrm{d} E_T$, $\eta<0$ |
| d05, d06, d07 | $\mathrm{d}\sigma/\mathrm{d} E_T$, $\eta$ in 0–1, 1–1.5, 1.5–2 |
| d13, d14, d08 | $\mathrm{d}\sigma/\mathrm{d} E_T$, $\eta$ in 2–2.5, 2.5–3, 3–3.5 |
| d15, d16 | charged particles: $p_T$, $N_{\rm ch}$ |

</div>

### 5.2 The generation cut at EIC energies

Section 3.1.2 argued that $\hat p_T^{\rm min}$ must sit well below the lowest jet $E_T$. At the EIC that
threshold is $5\,\mathrm{GeV}$. Table 13 and figure 17 show what the cut does
there.

<p class="table-caption"><strong>Table 13.</strong> Ratio of the inclusive-jet cross section (d01) between neighbouring values of $\hat p_T^{\rm min}$ (in GeV), per $E_T$ bin. MSTW08 LO.</p>

<div class="table-wrap">

|  | **$18\times275$** |  |  | **$5\times130$** |  |  |
|---|---|---|---|---|---|---|
| $E_T$ (GeV) | 2/4 | 4/5 | 5/6 | 2/4 | 4/5 | 5/6 |
| 5–7 | 2.29 | 1.95 | 2.37 | 1.94 | 1.90 | 2.56 |
| 7–9 | 1.27 | 1.29 | 1.47 | 1.12 | 1.20 | 1.36 |
| 9–11 | 1.06 | 1.07 | 1.18 | 1.01 | 1.02 | 1.11 |
| 11–13 | 1.01 | 1.04 | 1.05 | 1.15 | 1.02 | 1.02 |
| 13–15 | 0.97 | 1.01 | 0.99 | 0.86 | 0.96 | 1.03 |

</div>

{{< fig src="/resources/Brookhaven/eic/e_pthatmin_18x275_d01.png,/resources/Brookhaven/eic/e_pthatmin_5x130_d01.png" alt="Figure 17 (a),Figure 17 (b)" size="medium" caption=`Inclusive-jet $\mathrm{d}\sigma/\mathrm{d} E_T$ (d01) at the EIC for $\hat p_T^{\rm min}$ from 2 to 13 GeV, at $18\times275$ (left) and $5\times130\,\mathrm{GeV}$ (right). MSTW08 LO.` >}}

Above $E_T\approx11\,\mathrm{GeV}$ the cross section is stable for any $\hat p_T^{\rm min}\le5\,\mathrm{GeV}$.
Below about $9\,\mathrm{GeV}$ it is not stable even between 2 and 4 GeV: it changes by a factor 2 to 2.3 in the
5–7 GeV bin.

- Jets of 5 to 9 GeV with $R=1$ are fed largely by the soft, MPI-dominated region, so what counts as a
    jet depends on the cut.
- At $\hat p_T^{\rm min}=2\,\mathrm{GeV}$, below $p_{T0}$, the hard process itself sits in the MPI
    regulator's region.
- At $2\,\mathrm{GeV}$ the high-$E_T$ bins also become noisier, because fewer generated events reach
    them.

Compared with HERA, where 13 GeV was safe for 17 GeV jets, 4 GeV is safe from about 10 GeV here.
We therefore use $\hat p_T^{\rm min}=4\,\mathrm{GeV}$, and regard the first two $E_T$ bins (5–9 GeV) as
model-dependent. Where a choice exists, we prefer the $E_T>10\,\mathrm{GeV}$ distributions. The same
question was left open in a recent Pythia study of EIC photoproduction [[44](#ref-44)], which
used 3 to 7 GeV and called for $\hat p_T^{\rm min}$ to be tuned for the EIC.

### 5.3 Jet spectra across the beam settings

Figure 18 shows the inclusive $E_T$ and $\eta$ distributions for all eight settings. As
expected, higher $\sqrt{s}$ gives harder spectra, populated beyond $E_T=30\,\mathrm{GeV}$ at
$18\times275\,\mathrm{GeV}$ but only to about $15$ to $17\,\mathrm{GeV}$ at $5\times130\,\mathrm{GeV}$
($10^6$ events). The curves
are not, however, ordered by $\sqrt{s}$ in every distribution, and the $\eta$ distributions of settings with
similar $\sqrt{s}$ peak in different places. The beam energies matter separately, not only through $\sqrt{s}$.

{{< fig src="/resources/Brookhaven/eic/e_energies_d01.png,/resources/Brookhaven/eic/e_energies_d03.png" alt="Figure 18 (a),Figure 18 (b)" size="medium" caption=`Inclusive-jet $\mathrm{d}\sigma/\mathrm{d} E_T$ (d01) and $\mathrm{d}\sigma/\mathrm{d}\eta$ for $E_T&gt;10\,\mathrm{GeV}$ (d03) for the eight EIC beam settings. MSTW08 LO, $\hat p_T^{\rm min}=4\,\mathrm{GeV}$.` >}}

### 5.4 Which beam sets the jets

In the $E_T$ spectra for backward jets the eight curves group by electron energy, and for forward jets they
group by proton energy (figure 19). To quantify this we computed, for every pair of settings,
$d=\mathrm{RMS}_{\rm bins}\log(\sigma_a/\sigma_b)$. We then divided the mean $d$ over pairs sharing a beam
energy by the mean $d$ over all pairs. A score below 1 means the curves sharing that energy sit together; a
score of 1 means that energy does not matter (table 14).

<p class="table-caption"><strong>Table 14.</strong> Grouping score of the $E_T$ spectra by $\eta$ slice (lower: curves sharing that beam energy sit closer). MSTW08 LO, $\hat p_T^{\rm min}=4\,\mathrm{GeV}$.</p>

<div class="table-wrap">

| $\eta$ slice | $<0$ | 0–1 | 1–1.5 | 1.5–2 | 2–2.5 | 2.5–3 | 3–3.5 |
|---|---|---|---|---|---|---|---|
|  | d04 | d05 | d06 | d07 | d13 | d14 | d08 |
| same $E_e$ | **0.38** | 0.59 | 1.05 | 1.25 | 1.38 | 1.48 | 1.59 |
| same $E_p$ | 1.15 | 1.05 | 0.88 | 0.74 | 0.49 | 0.37 | **0.21** |

</div>

{{< fig src="/resources/Brookhaven/eic/e_energies_d04.png,/resources/Brookhaven/eic/e_energies_d08.png" alt="Figure 19 (a),Figure 19 (b)" size="medium" caption=`Jet $\mathrm{d}\sigma/\mathrm{d} E_T$ for backward jets, $\eta&lt;0$ (d04, left), and the most forward jets, $3&lt;\eta&lt;3.5$ (d08, right), for the eight beam settings. Backward spectra group by $E_e$, forward ones by $E_p$.` >}}

- Backward jets ($\eta<0$) are set by the electron energy; the proton energy does not matter.
- Forward jets ($\eta>2$) are set by the proton energy, increasingly so towards $\eta=3.5$.
- The crossover lies at $\eta\approx1$ to 1.5, where neither dominates.
- The inclusive spectrum (d01) groups by neither, because it sums both hemispheres.

The explanation is LO kinematics. In a $2\to2$ scattering the photon brings $x_\gamma yE_e$ and the proton
parton $x_pE_p$. The partonic system is boosted by

$$
\eta_{\rm boost}=\tfrac12\ln\frac{x_pE_p}{x_\gamma yE_e}, \tag{7}
$$

so a jet's energy comes mostly from the beam on its own side. The edge of the phase space in each hemisphere
is set by that hemisphere's beam: by $E_e$ for backward jets and by $E_p$ for forward ones.

**Equal $\sqrt{s}$, different boosts.** Two pairs of settings have nearly the same $\sqrt{s}$:
$10\times130$ and $5\times275$ (72.1 and 74.2 GeV), and $18\times130$ and $9\times275$ (96.7 and
99.5 GeV). Figure 20 compares them slice by slice.

- The total jet cross sections agree to 2 % (ratios 1.00 and 0.98).
- Where the jets go differs by a factor of about 200 between the backward and forward ends.
- The setting with the larger $E_e$ puts its jets backward.
- The forward ratio is the same, 0.13, in both pairs, both being 130 against 275 GeV protons: there the
    proton energy alone decides.

At the EIC, the choice of beam energies, and not only $\sqrt{s}$, decides which detector region the
photoproduced jets populate.

{{< fig src="/resources/Brookhaven/eic/e_ratio_equal_sqrts.png" alt="Figure 20" size="large" caption=`Ratio of the jet cross section ($E_T&gt;5\,\mathrm{GeV}$) per $\eta$ slice for two pairs of beam settings with nearly equal $\sqrt{s}$. The totals agree to 2 %. MSTW08 LO, $\hat p_T^{\rm min}=4\,\mathrm{GeV}$.` >}}

### 5.5 Proton-PDF sensitivity

The three LO proton PDFs give cross sections within about 5 % of each other almost everywhere
(table 15). The exception is the forward region at low proton energy: at $E_p=130\,\mathrm{GeV}$
the spread reaches 17 to 18 % for $2.5<\eta<3$ and 49 % for $3<\eta<3.5$ (figure 21). This
follows from section 5.4. Forward jets take their energy from the proton parton, and at low $E_p$ a
jet above 5 GeV needs a large $x_p$, where the PDFs are least constrained. The most forward jets at
$E_p=130\,\mathrm{GeV}$ are therefore where EIC photoproduction data would discriminate between proton PDFs.

<p class="table-caption"><strong>Table 15.</strong> Spread (max/min) of the cross section over the three proton PDFs, per $\eta$ slice. $\hat p_T^{\rm min}=4\,\mathrm{GeV}$.</p>

<div class="table-wrap">

|  | $<0$ | 0–1 | 1–1.5 | 1.5–2 | 2–2.5 | 2.5–3 | 3–3.5 |
|---|---|---|---|---|---|---|---|
| $18\times275$ | 1.07 | 1.07 | 1.07 | 1.08 | 1.05 | 1.03 | 1.05 |
| $5\times275$ | 1.06 | 1.07 | 1.06 | 1.04 | 1.02 | 1.04 | 1.11 |
| $10\times130$ | 1.08 | 1.05 | 1.04 | 1.02 | 1.07 | 1.18 | **1.49** |
| $5\times130$ | 1.13 | 1.05 | 1.04 | 1.03 | 1.06 | 1.17 | **1.49** |

</div>

{{< fig src="/resources/Brookhaven/eic/e_pdf_10x130_d05.png,/resources/Brookhaven/eic/e_pdf_10x130_d14.png,/resources/Brookhaven/eic/e_pdf_10x130_d08.png" alt="Figure 21 (a),Figure 21 (b),Figure 21 (c)" size="small" caption=`Jet $\mathrm{d}\sigma/\mathrm{d} E_T$ for three proton PDFs at $10\times130\,\mathrm{GeV}$, for central ($0&lt;\eta&lt;1$, d05), forward ($2.5&lt;\eta&lt;3$, d14) and most forward ($3&lt;\eta&lt;3.5$, d08) jets.` >}}

### 5.6 Charged particles

Figure 22 shows the charged-particle $p_T$ spectrum and multiplicity, as in
Ref. [[21](#ref-21)]. The multiplicity groups by electron energy (score 0.68, against 1.03 for the proton
energy): most low-$p_T$ particles come from the photon side. These distributions depend strongly on the
hadronisation and MPI models, and generators disagree on them substantially at the EIC [[2](#ref-2)]. We
show them as Pythia-model predictions only.

{{< fig src="/resources/Brookhaven/eic/e_energies_d15.png,/resources/Brookhaven/eic/e_energies_d16.png" alt="Figure 22 (a),Figure 22 (b)" size="medium" caption=`Charged-particle $p_T$ (d15) and multiplicity (d16), normalised, for the eight beam settings ($p_T&gt;0.1\,\mathrm{GeV}$, $\vert \eta\vert &lt;3.5$).` >}}

### 5.7 Sherpa at the EIC

We also ran Sherpa at MC@NLO accuracy for resolved photons at all eight beam settings, with
MSHT20 LO, the CJK LO photon PDF and no MPI. The generation cut is a $k_T$ selector with $\Delta R=0.4$
requiring one jet above `PTMin`$=6\,\mathrm{GeV}$, and each setting has $10^6$ weighted events.
Unlike the two-jet selector of section 3.2, the single-jet selector keeps the weights well
behaved: the samples are worth 1500 to 7000 effective events per distribution. At HERA, CJK without MPI and
SaS 2M with MPI give yields within about 10 % of each other at this cut.

Figure 23 shows the $E_T$ and $\eta$ distributions, to be compared with Pythia's in
figure 18. The inclusive-jet cross section falls from 35 nb at
$18\times275\,\mathrm{GeV}$ to 0.65 nb at $5\times130\,\mathrm{GeV}$. Compared with Pythia at the
same proton PDF and $\hat p_T^{\rm min}=6\,\mathrm{GeV}$, the ratio falls with $\sqrt{s}$:

- 1.58 at $18\times275\,\mathrm{GeV}$;
- 1.12 to 1.30 at $9\times275$, $10\times275$ and $18\times130\,\mathrm{GeV}$;
- 0.64 to 0.88 at $5\times275$, $9\times130$ and $10\times130\,\mathrm{GeV}$;
- 0.42 at $5\times130\,\mathrm{GeV}$.

Two differences in the setups contribute. First, Sherpa here has no direct photons, while
Pythia includes them. Second, Sherpa's generation cut, 6 GeV on $\Delta R=0.4$ jets, lies
above the analysis threshold of 5 GeV on $R=1$ jets. It therefore removes part of the lowest $E_T$ bins,
which dominate at low $\sqrt{s}$.

{{< fig src="/resources/Brookhaven/eic/s_energies_d01.png,/resources/Brookhaven/eic/s_energies_d03.png" alt="Figure 23 (a),Figure 23 (b)" size="medium" caption=`Sherpa MC@NLO (resolved photons): inclusive-jet $\mathrm{d}\sigma/\mathrm{d} E_T$ (d01) and $\mathrm{d}\sigma/\mathrm{d}\eta$ for $E_T&gt;10\,\mathrm{GeV}$ (d03) for the eight EIC beam settings. MSHT20 LO, CJK LO, no MPI, <code>PTMin</code>$=6\,\mathrm{GeV}$; $10^6$ weighted events per setting.` >}}

### 5.8 Diffractive dijets

We extend the diffractive dijet study of section 4 to the EIC with the setup of section 4.5:
Pythia with resolved and direct photons, H1 Fit B LO, dynamical gap survival (sampleType 4),
$\hat p_T^{\rm min}=2\,\mathrm{GeV}$, $p_{T,0}^{\rm ref}=3.2\,\mathrm{GeV}$ and three proton PDFs (NNPDF4.0 LO,
NNPDF2.3 LO, PDF4LHC21). The selection is H1's (section 4), except for the upper edge of the $x_{I\!P}$
window, which we raise from 0.024 to 0.1. The diffractive mass obeys $M_X^2\approx x_{I\!P}W^2$, and a dijet
with H1's $E_T$ cuts needs $M_X\gtrsim10\,\mathrm{GeV}$. With H1's window almost no events pass below
$\sqrt{s}\approx80\,\mathrm{GeV}$: at $18\times275\,\mathrm{GeV}$ one event in $2\times10^4$ was selected,
against 64 with the wider window. The $x_{I\!P}$ distribution therefore has eight equal bins over
$0.01<x_{I\!P}<0.1$; the other distributions keep H1's bins. Each setting has $10^6$ events.

The cross section falls steeply with the beam energies (table 16): from about 0.3 nb at
$18\times275\,\mathrm{GeV}$ to 6 pb at $9\times130\,\mathrm{GeV}$, and at $5\times130\,\mathrm{GeV}$
too few events pass for a prediction. Within the statistical precision, 2 to 7 % down to $9\times130$, the
three proton PDFs agree to within 4 to 12 %. At HERA this setup lay about 1.5 times above the H1 data
(section 4.5), and the EIC predictions should be read with that normalisation in mind.

Figure 24 shows how the selected events change with the beam energies. At $18\times275\,\mathrm{GeV}$
the $x_{I\!P}$ distribution is nearly flat above 0.04; at lower $\sqrt{s}$ it rises towards the upper edge of
the window, as the $M_X$ threshold demands, so these predictions depend directly on the chosen $x_{I\!P}$
range. At the same time the dijets move to $x_\gamma$ near 1, where the direct photons contribute, and to
the lowest $E_T$ bins.

<p class="table-caption"><strong>Table 16.</strong> Diffractive dijet cross section (pb) with the selection above and $x_{I\!P}&lt;0.1$, for the three proton PDFs, and their spread (max/min). The statistical uncertainty is given for NNPDF4.0 LO.</p>

<div class="table-wrap">

| Setting | NNPDF4.0 LO | NNPDF2.3 LO | PDF4LHC21 | stat. | spread |
|---|---|---|---|---|---|
| $18\times275$ | 311 | 322 | 316 | 1.8 % | 1.04 |
| $10\times275$ | 100 | 109 | 102 | 2.4 % | 1.08 |
| $9\times275$ | 76.1 | 78.2 | 79.6 | 2.6 % | 1.05 |
| $18\times130$ | 63.1 | 66.5 | 63.1 | 2.8 % | 1.05 |
| $5\times275$ | 11.9 | 11.8 | 12.3 | 5.0 % | 1.04 |
| $10\times130$ | 10.0 | 10.1 | 9.76 | 5.2 % | 1.04 |
| $9\times130$ | 5.60 | 5.33 | 5.96 | 6.7 % | 1.12 |
| $5\times130$ | 0.04 | 0.04 | 0.08 | 58 % | – |

</div>

{{< fig src="/resources/Brookhaven/eic/d_energies_d13.png,/resources/Brookhaven/eic/d_energies_d15.png,/resources/Brookhaven/eic/d_energies_d16.png" alt="Figure 24 (a),Figure 24 (b),Figure 24 (c)" size="small" caption=`Diffractive dijets at the EIC beam settings: $x_{I\!P}$ (d13), $x_\gamma$ (d15) and leading-jet $E_T$ (d16). NNPDF4.0 LO, H1 Fit B LO, sampleType 4, resolved and direct photons; $x_{I\!P}&lt;0.1$.` >}}

## Discussion and conclusion {#discussion}

### 6.1 Discussion

**What the validation taught us.** Of the many settings we scanned in Pythia, only two change
the ZEUS comparison substantially.

- **The generation cut** sets the normalisation, and through the threshold region also the shape.
- **The lepton PDF** sets the shape, and so the photon spectrum.

The MPI regulator and the proton PDF act at the level of a few per cent for jets above 17 GeV.

- The ZEUS data therefore constrain the soft and non-perturbative part of the model only weakly.
- The remaining disagreement, at low $E_T$ and forward $\eta$, is the region where NLO
    QCD [[5](#ref-5)], Sherpa [[13](#ref-13)] and recent photon-PDF fits [[18](#ref-18)] also
    struggle.
- It points to the photon's structure and to MPI rather than to the proton PDF.

A comparison with a choice of observables is a check of the setup, not a tune, and we have not claimed to
tune: a Professor-style parametrisation [[32](#ref-32)] over $p_{T0}^{\rm ref}$, $\hat p_T^{\rm min}$ and
the photon PDF would be the natural next step.

**The two generators.** The comparison also showed the two generators' design choices in practice.

- Pythia, a self-contained library with everything built in, produced hundreds of
    statistically clean points in hours.
- Sherpa, a framework that coordinates matrix-element generators, loop libraries, MC@NLO
    matching, shower and MPI, offers NLO accuracy. Its results, however, depended strongly on how those parts
    were configured.
- A generation cut that would be harmless at LO (two jets above the same `PTMin`) made the
    MC@NLO weights nearly cancel and left $10^6$ events worth a few. This is a known property of symmetric
    cuts at NLO [[40](#ref-40)], and avoided in Sherpa's own examples [[24](#ref-24)].
    It nonetheless shows the cost of flexibility.
- Requiring a single jet instead ($N=1$) turned the real-emission weights positive and gave a mean
    yield of 1.04 against ZEUS, from a single test point.
- Even with the two-jet cut, $10^6$ events at `PTMin`$=6\,\mathrm{GeV}$ were enough to
    describe the ZEUS normalisation with NNPDF2.3 LO and MSHT20 LO (mean yields 1.00 and 0.94).
- The photon PDF and MPI matter in Sherpa mainly together: at a low generation cut, CJK with
    MPI raised the yield by 40 to 50 %, while either alone changed it by at most about 20 %.

**Diffraction.** The H1 diffractive dijets test a part of the model that inclusive jets do not: gap
survival.

- Pythia's dynamical gap survival, decided by MPI, describes the data when only resolved
    photons are generated.
- Direct photons have no remnant and so no MPI, and their gaps always survive. Including them puts
    the prediction 1.5 times above the data, the excess at $x_\gamma\to1$; the data ask for a suppression of
    the direct part of about 0.2.
- The Pomeron PDF, $p_{T0}^{\rm ref}$ and the proton PDF move the normalisation by up to 35, 20 and
    17 %, but not the $x_\gamma$ shape.

**The EIC predictions.** Three results stand out.

- The generation cut matters much more at the EIC than at HERA: below $E_T\approx9$ to
    $10\,\mathrm{GeV}$ the predictions depend on it, so the lowest jet $E_T$ bins at the EIC are, for now,
    model-dependent.
- The beam energies separately decide where jets go. Backward jets follow the electron energy,
    forward jets the proton energy, and settings with the same $\sqrt{s}$ distribute their jets in $\eta$
    differently by two orders of magnitude while giving the same total.
- The proton PDFs agree to about 5 % except for the most forward jets at $E_p=130\,\mathrm{GeV}$,
    where they differ by up to 50 %. That region is where photoproduction at the EIC is most sensitive to
    the proton's structure.
- Sherpa, resolved photons only, lies 1.6 times above Pythia at
    $18\times275\,\mathrm{GeV}$ and 0.4 times at $5\times130\,\mathrm{GeV}$. The missing direct part and a
    generation cut above the analysis threshold both weigh more at low $\sqrt{s}$.
- Diffractive dijets with H1's selection need a wider $x_{I\!P}$ range at the EIC: with
    $x_{I\!P}<0.1$ the cross section falls from 0.3 nb at $18\times275\,\mathrm{GeV}$ to 6 pb at
    $9\times130\,\mathrm{GeV}$, and the events crowd towards the upper edge of the range at low $\sqrt{s}$.

**Limitations.**

- No detector simulation is included, and all cuts are at generator level.
- Only free protons are studied, with no nuclear PDFs.
- The Sherpa NLO results are statistically limited and resolved-only, and the ZEUS and EIC
    runs differ in photon PDF, MPI and jet selector.
- The diffractive EIC predictions include direct photons, which lay 1.5 times above H1, and depend on
    the $x_{I\!P}$ range, which is set here by the event kinematics rather than by a detector.
- The photon PDFs are fixed to the generators' defaults (CJKL, SaS 2M), although they differ
    substantially at small $x_\gamma$ [[2](#ref-2)].
- A generator spread of about 50 % has been reported at the EIC [[2](#ref-2)], much larger than
    our PDF spread. A model band from both generators is needed before the predictions are quantitative.

### 6.2 Conclusion

We validated Pythia 8 and Sherpa 3 against ZEUS inclusive-jet photoproduction and carried
the validated Pythia setup to eight EIC beam settings.

- Pythia with the lepton PDF on, $p_{T0}^{\rm ref}=3.2\,\mathrm{GeV}$, an LO proton PDF and
    $\hat p_T^{\rm min}\approx0.75\,E_T^{\rm min}$ describes the ZEUS data to about 10 %, with the known
    difficulties at low $E_T$ and forward $\eta$.
- Sherpa at MC@NLO describes the ZEUS normalisation at `PTMin`$=6\,\mathrm{GeV}$
    with NNPDF2.3 LO and MSHT20 LO. With a symmetric two-jet generation cut its weights nearly cancel; a
    single-jet cut cures this.
- Pythia's hard diffraction describes H1's diffractive dijets with resolved photons only;
    direct photons escape its gap-survival model.
- At the EIC, we find a strong dependence of the lowest-$E_T$ jets on the generation cut, a clean
    separation of backward and forward jets by electron and proton energy, and a forward,
    low-$E_p$ region sensitive to the proton PDF. Diffractive dijets remain measurable down to
    $9\times130\,\mathrm{GeV}$ if the $x_{I\!P}$ range reaches about 0.1.

### 6.3 Outlook

- Rerun Sherpa at the EIC with the ZEUS setup's photon PDF and MPI, a generation cut below
    the analysis threshold, and the direct component, to give a two-generator band.
- Model the gap survival of direct photons in diffraction, check it with a direct-only sample, and
    compare with Sherpa's diffraction once it is released.
- Match the $x_{I\!P}$ range of the EIC diffractive predictions to the far-forward proton
    acceptance.
- Tune $p_{T0}^{\rm ref}$ and $\hat p_T^{\rm min}$ with a parametrisation method rather than a grid.
- Use updated photon PDFs [[18](#ref-18)].
- Extend to dijets and $x_\gamma^{\rm obs}$, to nuclear targets, and to polarised beams.

<div class="callout">
  <div class="callout__title">Links</div>
  <p>
    <a href="https://github.com/Rajnoor-Brar/Brookhaven" target="_blank" rel="noopener noreferrer"><i class="bi bi-github" aria-hidden="true"></i> Rajnoor-Brar/Brookhaven</a> — configurations, cards and the <code>photo_eic</code> analysis ·
    <a href="/portfolio/heimdall/">Heimdall</a> — the framework it runs on ·
    ZEUS data: <a href="https://doi.org/10.17182/hepdata.62400.v1" target="_blank" rel="noopener noreferrer">HEPData record</a>
  </p>
</div>

## References {#references}
<ol class="references">
  <li id="ref-1">R. Abdul Khalek et al., “Science Requirements and Detector Concepts for the Electron-Ion Collider: EIC Yellow Report”, Nucl. Phys. A <strong>1026</strong>, 122447 (2022). <a href="https://doi.org/10.1016/j.nuclphysa.2022.122447">doi:10.1016/j.nuclphysa.2022.122447</a>, <a href="https://arxiv.org/abs/2103.05419">arXiv:2103.05419</a></li>
  <li id="ref-2">I. Helenius, P. Meinzinger, S. Plätzer and P. Richardson, “Photoproduction in general-purpose event generators”, SciPost Phys. Comm. Rep. <strong>23</strong> (2026). <a href="https://doi.org/10.21468/SciPostPhysCommRep.23">doi:10.21468/SciPostPhysCommRep.23</a></li>
  <li id="ref-3">H1 Collaboration, “Measurement of inclusive jet cross sections in photoproduction at HERA”, Eur. Phys. J. C <strong>29</strong>, 497–513 (2003). <a href="https://doi.org/10.1140/epjc/s2003-01262-9">doi:10.1140/epjc/s2003-01262-9</a>, <a href="https://arxiv.org/abs/hep-ex/0302034">arXiv:hep-ex/0302034</a></li>
  <li id="ref-4">ZEUS Collaboration, “Scaling violations and determination of $\alpha_s$ from jet production in $\gamma p$ interactions at HERA”, Phys. Lett. B <strong>560</strong>, 7–23 (2003). <a href="https://doi.org/10.1016/S0370-2693(03">doi:10.1016/S0370-2693(03)00380-0</a>00380-0), <a href="https://arxiv.org/abs/hep-ex/0212064">arXiv:hep-ex/0212064</a></li>
  <li id="ref-5">H. Abramowicz et al. (ZEUS Collaboration), “Inclusive-jet photoproduction at HERA and determination of $\alpha_s$”, Nucl. Phys. B <strong>864</strong>, 1–37 (2012). <a href="https://doi.org/10.1016/j.nuclphysb.2012.06.006">doi:10.1016/j.nuclphysb.2012.06.006</a>, <a href="https://arxiv.org/abs/1205.6153">arXiv:1205.6153</a></li>
  <li id="ref-6">H1 Collaboration et al., “Diffractive Dijet Production with a Leading Proton in $ep$ Collisions at HERA”, JHEP <strong>05</strong>, 056 (2015). <a href="https://doi.org/10.1007/JHEP05(2015">doi:10.1007/JHEP05(2015)056</a>056), <a href="https://arxiv.org/abs/1502.01683">arXiv:1502.01683</a></li>
  <li id="ref-7">V. M. Budnev, I. F. Ginzburg, G. V. Meledin and V. G. Serbo, “The two-photon particle production mechanism”, Phys. Rept. <strong>15</strong>, 181–282 (1975). <a href="https://doi.org/10.1016/0370-1573(75">doi:10.1016/0370-1573(75)90009-5</a>90009-5)</li>
  <li id="ref-8">S. Frixione, M. L. Mangano, P. Nason and G. Ridolfi, “Improving the Weizsäcker-Williams approximation in lepton-nucleon collisions”, Phys. Lett. B <strong>319</strong>, 339–345 (1993). <a href="https://doi.org/10.1016/0370-2693(93">doi:10.1016/0370-2693(93)90823-Z</a>90823-Z), <a href="https://arxiv.org/abs/hep-ph/9310350">arXiv:hep-ph/9310350</a></li>
  <li id="ref-9">C. Bierlich et al., “A comprehensive guide to the physics and usage of PYTHIA 8.3”, SciPost Phys. Codebases <strong>8</strong> (2022). <a href="https://doi.org/10.21468/SciPostPhysCodeb.8">doi:10.21468/SciPostPhysCodeb.8</a>, <a href="https://arxiv.org/abs/2203.11601">arXiv:2203.11601</a></li>
  <li id="ref-10">I. Helenius, “Photon-photon and photon-hadron processes in PYTHIA 8”, CERN Proc. <strong>1</strong>, 119 (2018). <a href="https://arxiv.org/abs/1708.09759">arXiv:1708.09759</a></li>
  <li id="ref-11">F. Cornet, P. Jankowski, M. Krawczyk and A. Lorca, “A new five flavour LO analysis and parametrization of parton distributions in the real photon”, Phys. Rev. D <strong>68</strong>, 014010 (2003). <a href="https://doi.org/10.1103/PhysRevD.68.014010">doi:10.1103/PhysRevD.68.014010</a>, <a href="https://arxiv.org/abs/hep-ph/0212160">arXiv:hep-ph/0212160</a></li>
  <li id="ref-12">G. A. Schuler and T. Sjöstrand, “Low- and high-mass components of the photon distribution functions”, Z. Phys. C <strong>68</strong>, 607–624 (1995). <a href="https://doi.org/10.1007/BF01565260">doi:10.1007/BF01565260</a>, <a href="https://arxiv.org/abs/hep-ph/9503384">arXiv:hep-ph/9503384</a></li>
  <li id="ref-13">S. Höche, F. Krauss and P. Meinzinger, “Resolved photons in Sherpa”, Eur. Phys. J. C <strong>84</strong>, 178 (2024). <a href="https://doi.org/10.1140/epjc/s10052-024-12551-w">doi:10.1140/epjc/s10052-024-12551-w</a>, <a href="https://arxiv.org/abs/2310.18674">arXiv:2310.18674</a></li>
  <li id="ref-14">Thomas Gehrmann and Peter Meinzinger, “Photon-induced jet production at future lepton colliders”, Eur. Phys. J. C <strong>86</strong>, 171 (2026). <a href="https://doi.org/10.1140/epjc/s10052-026-15405-9">doi:10.1140/epjc/s10052-026-15405-9</a></li>
  <li id="ref-15">V. P. Gonçalves, G. Sampaio dos Santos and C. R. Sena, “Single inclusive jet photoproduction at very forward rapidities in $pp$ and $pPb$ collisions at the LHC”, Eur. Phys. J. C <strong>80</strong>, 521 (2020). <a href="https://doi.org/10.1140/epjc/s10052-020-8095-3">doi:10.1140/epjc/s10052-020-8095-3</a>, <a href="https://arxiv.org/abs/1911.00345">arXiv:1911.00345</a></li>
  <li id="ref-16">T. Sjöstrand and M. van Zijl, “A multiple-interaction model for the event structure in hadron collisions”, Phys. Rev. D <strong>36</strong>, 2019–2041 (1987). <a href="https://doi.org/10.1103/PhysRevD.36.2019">doi:10.1103/PhysRevD.36.2019</a></li>
  <li id="ref-17">Ilkka Helenius and Marius Utheim, <em>Hadron-ion collisions in Pythia and the vector-meson dominance model for photoproduction</em>, 2024. <a href="https://doi.org/10.48550/arXiv.2406.10403">doi:10.48550/arXiv.2406.10403</a>, <a href="https://arxiv.org/abs/2406.10403">arXiv:2406.10403</a></li>
  <li id="ref-18">A. Buckley, F. Krauss, P. Meinzinger and V. A. Narendran, <em>Particle-level parton densities and uncertainties for the resolved photon at NLO</em>, 2026. <a href="https://arxiv.org/abs/2610.31224">arXiv:2610.31224</a></li>
  <li id="ref-19">Christine O. Rasmussen and Torbjörn Sjöstrand, “Hard diffraction with dynamic gap survival”, JHEP <strong>02</strong>, 142 (2016). <a href="https://doi.org/10.1007/JHEP02(2016">doi:10.1007/JHEP02(2016)142</a>142), <a href="https://arxiv.org/abs/1512.05525">arXiv:1512.05525</a></li>
  <li id="ref-20">Ilkka Helenius and Christine O. Rasmussen, “Hard diffraction in photoproduction with Pythia 8”, Eur. Phys. J. C <strong>79</strong>, 413 (2019). <a href="https://doi.org/10.1140/epjc/s10052-019-6914-1">doi:10.1140/epjc/s10052-019-6914-1</a>, <a href="https://arxiv.org/abs/1901.05261">arXiv:1901.05261</a></li>
  <li id="ref-21">Abhas Rathi and Prabhakar Palni, <em>Inclusive-Jet Photoproduction Using PYTHIA for Electron-Ion Collider</em>, in Proceedings of the XXVI DAE-BRNS High Energy Physics Symposium 2024 (Varanasi), Springer Nature Singapore, pp. 1577–1581 (2025). <a href="https://doi.org/10.1007/978-981-95-1513-4_361">doi:10.1007/978-981-95-1513-4_361</a></li>
  <li id="ref-22">E. Bothmann et al. (Sherpa Collaboration), “Event generation with Sherpa 3”, JHEP <strong>12</strong>, 156 (2024). <a href="https://doi.org/10.1007/JHEP12(2024">doi:10.1007/JHEP12(2024)156</a>156), <a href="https://arxiv.org/abs/2410.22148">arXiv:2410.22148</a></li>
  <li id="ref-23">A. Buckley et al., “LHAPDF6: parton density access in the LHC precision era”, Eur. Phys. J. C <strong>75</strong>, 132 (2015). <a href="https://doi.org/10.1140/epjc/s10052-015-3318-8">doi:10.1140/epjc/s10052-015-3318-8</a>, <a href="https://arxiv.org/abs/1412.7420">arXiv:1412.7420</a></li>
  <li id="ref-24">Sherpa Team, <em>Sherpa 3.0.5 manual</em>, <a href="https://sherpa-team.gitlab.io/sherpa/v3.0.5/">https://sherpa-team.gitlab.io/sherpa/v3.0.5/</a>, Accessed 22 November 2026</li>
  <li id="ref-25">S. Schumann and F. Krauss, “A parton shower algorithm based on Catani-Seymour dipole factorisation”, JHEP <strong>03</strong>, 038 (2008). <a href="https://doi.org/10.1088/1126-6708/2008/03/038">doi:10.1088/1126-6708/2008/03/038</a>, <a href="https://arxiv.org/abs/0709.1027">arXiv:0709.1027</a></li>
  <li id="ref-26">S. Frixione and B. R. Webber, “Matching NLO QCD computations and parton shower simulations”, JHEP <strong>06</strong>, 029 (2002). <a href="https://doi.org/10.1088/1126-6708/2002/06/029">doi:10.1088/1126-6708/2002/06/029</a>, <a href="https://arxiv.org/abs/hep-ph/0204244">arXiv:hep-ph/0204244</a></li>
  <li id="ref-27">C. Bierlich et al., “Robust independent validation of experiment and theory: Rivet version 4 release note”, SciPost Phys. Codebases <strong>36</strong> (2024). <a href="https://doi.org/10.21468/SciPostPhysCodeb.36">doi:10.21468/SciPostPhysCodeb.36</a>, <a href="https://arxiv.org/abs/2404.15984">arXiv:2404.15984</a></li>
  <li id="ref-28">M. Cacciari, G. P. Salam and G. Soyez, “FastJet User Manual”, Eur. Phys. J. C <strong>72</strong>, 1896 (2012). <a href="https://doi.org/10.1140/epjc/s10052-012-1896-2">doi:10.1140/epjc/s10052-012-1896-2</a>, <a href="https://arxiv.org/abs/1111.6097">arXiv:1111.6097</a></li>
  <li id="ref-29">M. Cacciari, G. P. Salam and G. Soyez, “The anti-$k_t$ jet clustering algorithm”, JHEP <strong>04</strong>, 063 (2008). <a href="https://doi.org/10.1088/1126-6708/2008/04/063">doi:10.1088/1126-6708/2008/04/063</a>, <a href="https://arxiv.org/abs/0802.1189">arXiv:0802.1189</a></li>
  <li id="ref-30">Rajnoor Singh Brar, <em>Heimdall: a workflow framework for Monte Carlo studies in high-energy physics</em>, <a href="https://github.com/Rajnoor-Brar/Heimdall">https://github.com/Rajnoor-Brar/Heimdall</a>, GPL-3.0, 2026</li>
  <li id="ref-31">P. Skands, S. Carrazza and J. Rojo, “Tuning PYTHIA 8.1: the Monash 2013 Tune”, Eur. Phys. J. C <strong>74</strong>, 3024 (2014). <a href="https://doi.org/10.1140/epjc/s10052-014-3024-y">doi:10.1140/epjc/s10052-014-3024-y</a>, <a href="https://arxiv.org/abs/1404.5630">arXiv:1404.5630</a></li>
  <li id="ref-32">A. Buckley, H. Hoeth, H. Lacker, H. Schulz and J. E. von Seggern, “Systematic event generator tuning for the LHC”, Eur. Phys. J. C <strong>65</strong>, 331–357 (2010). <a href="https://doi.org/10.1140/epjc/s10052-009-1196-7">doi:10.1140/epjc/s10052-009-1196-7</a>, <a href="https://arxiv.org/abs/0907.2973">arXiv:0907.2973</a></li>
  <li id="ref-33">A. D. Martin, W. J. Stirling, R. S. Thorne and G. Watt, “Parton distributions for the LHC”, Eur. Phys. J. C <strong>63</strong>, 189–285 (2009). <a href="https://doi.org/10.1140/epjc/s10052-009-1072-5">doi:10.1140/epjc/s10052-009-1072-5</a>, <a href="https://arxiv.org/abs/0901.0002">arXiv:0901.0002</a></li>
  <li id="ref-34">R. D. Ball et al. (NNPDF Collaboration), “Parton distributions with LHC data”, Nucl. Phys. B <strong>867</strong>, 244–289 (2013). <a href="https://doi.org/10.1016/j.nuclphysb.2012.10.003">doi:10.1016/j.nuclphysb.2012.10.003</a>, <a href="https://arxiv.org/abs/1207.1303">arXiv:1207.1303</a></li>
  <li id="ref-35">R. D. Ball et al. (NNPDF Collaboration), “The path to proton structure at 1% accuracy”, Eur. Phys. J. C <strong>82</strong>, 428 (2022). <a href="https://doi.org/10.1140/epjc/s10052-022-10328-7">doi:10.1140/epjc/s10052-022-10328-7</a>, <a href="https://arxiv.org/abs/2109.02653">arXiv:2109.02653</a></li>
  <li id="ref-36">S. Bailey, T. Cridge, L. A. Harland-Lang, A. D. Martin and R. S. Thorne, “Parton distributions from LHC, HERA, Tevatron and fixed target data: MSHT20 PDFs”, Eur. Phys. J. C <strong>81</strong>, 341 (2021). <a href="https://doi.org/10.1140/epjc/s10052-021-09057-0">doi:10.1140/epjc/s10052-021-09057-0</a>, <a href="https://arxiv.org/abs/2012.04684">arXiv:2012.04684</a></li>
  <li id="ref-37">R. D. Ball et al. (PDF4LHC Working Group Collaboration), “The PDF4LHC21 combination of global PDF fits for the LHC Run III”, J. Phys. G <strong>49</strong>, 080501 (2022). <a href="https://doi.org/10.1088/1361-6471/ac7216">doi:10.1088/1361-6471/ac7216</a>, <a href="https://arxiv.org/abs/2203.05506">arXiv:2203.05506</a></li>
  <li id="ref-38">Sherpa Team, <em>MC@NLO setup for dijet and inclusive jet production, Sherpa 3.0.5 manual, Sec. 8.2.1.1</em>, <a href="https://sherpa-team.gitlab.io/sherpa/v3.0.5/manual/examples.html#id94">https://sherpa-team.gitlab.io/sherpa/v3.0.5/manual/examples.html#id94</a>, Accessed 22 November 2026</li>
  <li id="ref-39">R. Frederix, S. Frixione, S. Prestel and P. Torrielli, “On the reduction of negative weights in MC@NLO-type matching procedures”, JHEP <strong>07</strong>, 238 (2020). <a href="https://doi.org/10.1007/JHEP07(2020">doi:10.1007/JHEP07(2020)238</a>238), <a href="https://arxiv.org/abs/2002.12716">arXiv:2002.12716</a></li>
  <li id="ref-40">S. Frixione and G. Ridolfi, “Jet photoproduction at HERA”, Nucl. Phys. B <strong>507</strong>, 315–333 (1997). <a href="https://doi.org/10.1016/S0550-3213(97">doi:10.1016/S0550-3213(97)00575-0</a>00575-0), <a href="https://arxiv.org/abs/hep-ph/9707345">arXiv:hep-ph/9707345</a></li>
  <li id="ref-41">H1 Collaboration et al., “Measurement and QCD analysis of the diffractive deep-inelastic scattering cross section at HERA”, Eur. Phys. J. C <strong>48</strong>, 715–748 (2006). <a href="https://doi.org/10.1140/epjc/s10052-006-0035-3">doi:10.1140/epjc/s10052-006-0035-3</a>, <a href="https://arxiv.org/abs/hep-ex/0606004">arXiv:hep-ex/0606004</a></li>
  <li id="ref-42">Frank Krauss and Peter Meinzinger, “Hard diffraction in SHERPA”, Eur. Phys. J. C <strong>84</strong>, 894 (2024). <a href="https://doi.org/10.1140/epjc/s10052-024-13295-3">doi:10.1140/epjc/s10052-024-13295-3</a></li>
  <li id="ref-43">Peter Meinzinger, <em>Diffractive dijets in general-purpose MCs</em>, Talk at MC4EIC 2026, Universität Zürich, 27 August 2026. <a href="https://indico.cern.ch/event/1667909/contributions/7168183/">https://indico.cern.ch/event/1667909/contributions/7168183/</a></li>
  <li id="ref-44">S. N. Singh, R. Aggarwal and M. Kaur, “Study of quark and gluon jet identification in photoproduction at the EIC”, Phys. Rev. D <strong>114</strong>, 036009 (2026). <a href="https://doi.org/10.1103/v28z-qw9b">doi:10.1103/v28z-qw9b</a></li>
</ol>
