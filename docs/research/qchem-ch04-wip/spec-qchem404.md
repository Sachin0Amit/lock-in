# SPEC seat D — qchem-spin-added (Quantum Chemistry ch.4, lesson 4.4)

EXAM-GAP LANE RUN 53 (slot 10 chemistry). Read docs/research/qchem-ch04-wip/COMMON_SPEC.md FIRST — binding law. Seat letter D; export `lessonQchemD`; engine final line `qchemD TOTAL: N pass, M fail`.

## Lesson identity
- id: 'qchem-spin-added'; number: '4.4'; title: 'The Spin Added'
- prerequisites: ['qchem-orbital-census', 'qchem-commutator-pair']
- quiz key: [0,2,0,1,4]
- concepts: electron spin, spin quantum number, magnetic moment, Stern-Gerlach experiment, Zeeman effect, fine structure, Pauli preview, spin doubling
- objectives (exactly 5): (1) state the spin postulate (s = 1/2, m_s = ±1/2) and compute |S| = (sqrt3/2) hbar; (2) explain why the Stern-Gerlach beam splits into exactly two spots; (3) compute the Zeeman splitting of the n=2 level and the Larmor frequency at 1 tesla; (4) price the fine-structure doublet of the 2p level; (5) state the spin-doubling census 2n^2 and the Pauli preview that opens ch.5.

## Pinned register (recompute EVERY one inline; quote only these roundings)
- |S| = sqrt(s(s+1)) hbar = sqrt3/2 hbar = 0.86602540 hbar; S_z = ±0.5 hbar; the vector's polar angle 54.7356 deg (cos = 0.5/0.86602540 = 0.57735 — the SAME magic angle as the d_z2 cones; say so)
- mu_B = 9.2740100783e-24 J/T = 5.788382e-5 eV/T
- spin energy in field B (g_e = 2.00231930436256): dE(1 T) = g_e mu_B B = 1.159019e-4 eV (hmm — quote 1.159e-4)
- Larmor frequency at 1 T: f = g_e mu_B B/h = 28.024951 GHz (the EPR engineer's constant)
- thermal honesty at 298.15 K, 1 T: the m_s = -1/2 vs +1/2 population ratio 0.995499
- normal Zeeman spacing at 1 T: mu_B B = 5.788382e-5 eV per m_l step; the n=2 level splits into 3 components (m = +1, 0, -1)
- fine structure of 2p (the alpha^2 census, bare ladder E2 = 3.401423 eV, alpha = 7.2973525693e-3): shift(j=1/2) = -56.603 µeV, shift(j=3/2) = -11.321 µeV, the doublet splitting 45.283 µeV = 10.949 GHz (say honestly: the measured doublet 10.97 GHz)
- the spin census: two m_s states per orbital; 2n^2 = 2, 8, 18, 32; the n=3 shell holds 18 electrons
- the Stern-Gerlach verdict: an Ag beam splits into TWO spots (the single unpaired 5s electron carries the moment; a pure orbital l=0 story would give none)
- h = 6.62607015e-34 J s; k_B = 1.380649e-23 J/K

## Content plan (>= 6000 words)
1. Heading 'The Quantum Number That Nothing Orbital Predicts' — the anomaly (an l=0 state with a magnetic moment); the Uhlenbeck-Goudsmit 1925 hypothesis as a historical callout; the spin postulate stated formally (a fourth quantum number s = 1/2 with m_s = ±1/2); terms (spin quantum number, spin projection, magnetic moment, magneton).
2. Heading 'The Spin Algebra' — the s(s+1) ladder: |S| = 0.86602540 hbar with S_z = ±0.5 hbar; the vector geometry 54.7356 deg (the magic angle echo — cross-ref 4.6's cones); the two-state census per orbital; figure F1 the spin cone.
3. Heading 'Stern-Gerlach: The Verdict' — the experiment told (neutral Ag beam, the inhomogeneous field, two spots); the counting honesty (orbital l=0 would give ONE spot; two spots = the moment is NOT orbital); the silver atom's single 5s electron; figure F2 the beam split; callout historical: the 1922 experiment and the 1925 spin reading.
4. Heading 'The Magnetic Energy Ledger' — derivation: E = g_e mu_B m_s B; the 1 T ledger dE = 1.159e-4 eV; the Larmor frequency 28.024951 GHz (why EPR spectrometers are microwave instruments); the Boltzmann honesty 0.995499 at room temperature (the near-equal population that EPR fights with high fields and cryogenic temperatures); Illustration: the Larmor arithmetic.
5. Heading 'The Zeeman Effect on the n=2 Level' — the orbital splitting: m_l steps of mu_B B = 5.788382e-5 eV at 1 T; the triplet named (the NORMAL Zeeman triplet); figure F3 the n=2 level splitting diagram (orbital triplet + the spin doublet on each member — the honest composite picture); the selection-rule aside (dEl = ±1, dEm = 0,±1 prices the three lines).
6. Heading 'The Fine Structure' — the alpha^2 census derivation sketch (the relativistic + spin-orbit terms of the Dirac ladder); the 2p shifts -56.603/-11.321 µeV and the 45.283 µeV = 10.949 GHz doublet against the measured 10.97 GHz; callout insight: the fine structure is the spin's FIRST spectroscopic fingerprint inside the hydrogen ladder.
7. Heading 'The Census Doubled and the Pauli Preview' — 2n^2 = 2/8/18/32; the n=3 shell 18; the Pauli preview stated (no two electrons share all four numbers — ch.5 builds the aufbau on it); callout exam: GATE CY 'electron spin; Pauli exclusion principle' priced HERE verbatim; CSIR-NET 'orbital and spin angular momenta'.
8. Quiz (5 items, key [0,2,0,1,4]).
9. Exercises: 15, census 2/3/3/3/2/2, steps arrays + answers, >= 3 solution figures. Pinned exercise keys: e44_Smag 0.8660254; e44_angle 54.7356; e44_muB 5.788382e-05; e44_dE1T 1.159019e-04 (quote 1.159e-4 eV); e44_fLarmor 28.024951; e44_pop1T 0.995499; e44_fs_split 45.283; e44_fs_GHz 10.949; e44_zeeman 5.788382e-05; e44_n3_states 18.

## Figure plan (>= 4 body + >= 3 solution)
F1 the spin cone (|S| 0.86602540 hbar, S_z ±0.5 hbar, the 54.7356 deg tilt, the two projections); F2 the Stern-Gerlach beam split (furnace, magnets, the two spots labelled m_s = +1/2 and −1/2); F3 the n=2 Zeeman composite (the orbital triplet at ±5.788382e-5 eV spacing, each member spin-split); F4 the 2p fine-structure doublet (the two shifts −56.603/−11.321 µeV and the 45.283 µeV gap = 10.949 GHz). Solution figures: the Larmor arithmetic strip; the Boltzmann near-equality bars (0.995499 vs 1); the 2n^2 census ladder.

## Laws
KaTeX double-backslash; SVG plain Unicode (−, µ, ħ, ½, °, GHz); no caret in plain text; vivid palette only; the spin-magic-angle echo named honestly (54.7356 both here and in 4.6's cones). Quiz key EXACTLY [0,2,0,1,4].

Return: the two file paths + a 6-line content summary.
