# SPEC seat D — qchem-the-dual-register (Quantum Chemistry ch.1, lesson 1.4)

EXAM-GAP LANE RUN 9, rotation slot 10. Pin register (GREEN 128/128): docs/research/qchem-ch01-wip/pin_check_qchem1.py
LAW: ENGINE WINS OVER PROSE. No number outside the register.

## Output files
1. PART: /home/z/my-project/docs/research/qchem-ch01-wip/part-qchemD.ts — exports `lessonQchemD: Lesson`
2. ENGINE: /home/z/my-project/docs/research/qchem-ch01-wip/v-qchemD.ts — ENGINE + PINS; final line
   exactly `qchemD TOTAL: N pass, M fail`; exit 1 on fail. Run: bun docs/research/qchem-ch01-wip/v-qchemD.ts

## STAGED SAVES mandatory.

## Lesson identity
- id: 'qchem-the-dual-register'; number: '1.4'; title: 'The Dual Register'
- prerequisites: ['qchem-the-wave-honesty']
- concepts: wave-particle duality, complementarity, photon momentum, double-slit interference, Born rule,
  probability density, uncertainty principle, electron density
- objectives exactly 5; sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata']
- NO 'words' field.

## THE VOICE
Cengage rules. The chemist's payoff lesson: the photon and the electron both carry the two ledgers (E = h nu and
p = h/lambda); the double-slit makes the electron's wave honesty visual; complementarity states the reading rule;
Born's |psi|^2 turns the wave into the chemist's electron-density map; the uncertainty floor explains why the atom
stands. The orbital idea is PREVIEWED (the full craft is ch.2+ per the book plan — point forward honestly).

## Numbers you MUST use (no others)
- Photon ledger: E = hc/lambda; 500 nm -> 2.4797 eV; p = h/lambda -> 1.3252e-27 kg m/s at 500 nm; E = pc verified.
- The electron's rest energy 511.0 keV (510.99895) — the E = mc^2 ground for why rest energy never appears in the
  non-relativistic chemistry register.
- Double-slit arithmetic (OUR OWN geometry, stated): lambda = 1.2264 A (100-V electrons), screen L = 1 m,
  slit separation d = 1 um -> fringe spacing 0.1226 mm. The Tonomura single-electron buildup named qualitatively
  (no invented counts); Jonsson 1961 named.
- Uncertainty seed: Delta x Delta p >= hbar/2 with hbar = 1.054571817e-34 J s. Confining an electron to
  Delta x = a0 = 0.5292 A: Delta p >= 9.9643e-25 kg m/s; the KE floor = p^2/2m = 3.4014 eV; the floor is EXACTLY
  KE_1/4 (the m v a0 = hbar link: 4 x 3.4014 = 13.6057 eV = R_inf hc) — the honest 'why the atom does not collapse'
  estimate, stated as an estimate.
- The 54-V electron wavelength spans 3.154 Bohr diameters (the scale honesty from seat C's register).
- Historical: Einstein 1909 (the radiation's two ledgers named), Compton 1923 (the photon's momentum proven —
  cross-ref the physics shelf's planned X-ray book, named only), de Broglie 1924, Davisson-Germer 1927,
  Born 1926 (the |psi|^2 rule), Bohr 1927 Como lecture (complementarity), Heisenberg 1927 (the uncertainty paper),
  Jonsson 1961, Tonomura 1989. No invented quotes.

## Figures (>= 4 body, builders qchemDFig1..N; slate census; helper prefix qchemD*)
  Fig1 The two-ledger table — photon and electron rows, E and p columns, the pinned values in the cells (as SVG text
    blocks, not a data table).
  Fig2 The double-slit buildup — fringe pattern with the pinned 0.1226 mm spacing (schematic, the geometry labelled).
  Fig3 The confinement floor — KE floor vs confinement radius (curve from the register's arithmetic), a0 and the
    3.4014 eV point marked, the Bohr orbit radius ticked.
  Fig4 The orbital preview — a cut-through of the psi^2 cloud (concentric probability shells, schematic), caption
    pointing forward to ch.4's orbital census.
Solution figures >= 3 rebuilt from each solution's own numbers.

## Quiz (kind:'quiz' BLOCK; pinned key [4,2,0,3,1])
Q themes: the photon momentum form; the fringe-spacing scaling (halve d -> double spacing); the Born rule reading;
the uncertainty floor's role in the atom's stability; complementarity's honest meaning. Explains > 40 chars; no carets.

## Exercises (census 2/3/3/3/2/2; steps arrays; terminal answers)
Pinned answers include: the 500-nm photon's momentum 1.3252e-27 kg m/s; the fringe spacing 0.1226 mm; the KE floor
3.4014 eV; the floor = KE_1/4 identification; the Delta p at a0 confinement 9.9643e-25 kg m/s. >= 3 solution figures.

## Formula cards (>= 4, double-backslashed)
E = h nu; p = h/lambda = E/c; Delta x Delta p >= hbar/2; P(x) = |psi|^2 (the Born rule, stated with the wavefunction
in plain prose terms).

## Word floor >= 6000 (target 6,100-6,800).
