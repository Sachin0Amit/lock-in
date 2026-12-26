# SPEC seat A — qchem-spherical-separation (Quantum Chemistry ch.4, lesson 4.1)

EXAM-GAP LANE RUN 53 (slot 10 chemistry). Read docs/research/qchem-ch04-wip/COMMON_SPEC.md FIRST — it is binding law (output paths, engine contract, block format, palette, TS-string hygiene, voice, exam corners). Seat letter A; export `lessonQchemA`; engine final line `qchemA TOTAL: N pass, M fail`.

## Lesson identity
- id: 'qchem-spherical-separation'; number: '4.1'; title: 'The Spherical Separation'
- prerequisites: ['qchem-the-box-solved', 'qchem-oscillator-and-rotor']
- quiz key: [0,1,2,4,2]
- concepts: spherical polar coordinates, separated wavefunction, reduced mass, radial equation, angular equation, spherical harmonic, orbital angular momentum, magnetic quantum number
- objectives (exactly 5): by the end you will be able to (1) write the hydrogen TISE in spherical polar coordinates and justify the product ansatz; (2) separate it into the Phi, Theta and R equations with the two separation constants; (3) state and use the quantized eigenvalues of L-squared and L-z; (4) correct the Bohr energy for the reduced mass and recompute hydrogenic ladders for exotic two-body atoms; (5) draw the angular-momentum vector geometry with the magic angles.

## Pinned register (recompute EVERY one in your engine inline; quote only these roundings)
- Reduced mass mu = m_e m_p/(m_e+m_p); mu/m_e = 0.999456; R_H = R_inf * 0.999456 = 10967758.34 m^-1 (R_inf = 10973731.568160 m^-1)
- E_inf = hc R_inf = 13.605693 eV (bare); E_H = hc R_H = 13.598287 eV (the reduced hydrogen ground state = the ionization energy); E_2(H) = 3.399572 eV
- a0 = 5.2917721e-11 m = 0.5291772 A; reduced-mass-corrected a = 0.5294654 A
- positronium (mu = m_e/2): E1 = 13.605693/2 = 6.802847 eV
- H vs D Balmer-alpha: lambda_Ha = 656.4696 nm, lambda_Da = 656.2910 nm, the isotope shift 1.786 A
- muonic hydrogen (m_mu = 1.883531627e-28 kg): mu/m_e = 185.840835; E1 = 2528.5 eV; a = 0.285 pm
- Y_00 = 1/sqrt(4 pi) = 0.28209479; phi eigenfunction norm 1/sqrt(2 pi) = 0.39894228
- |L| = sqrt(l(l+1)) hbar: l=1 -> 1.414214 hbar; l=2 -> 2.449490; l=3 -> 3.464102
- L_z/|L| for l=1, m=1 = 0.707107 -> the vector's polar angle 45.00 deg
- |Y_10| prefactor sqrt(3/(4 pi)) = 0.48860251
- Coulomb k = 8.9875517923e9 N m^2 C^-2; hbar = 1.054571817e-34 J s; e = 1.602176634e-19 C; m_e = 9.1093837015e-31 kg; m_p = 1.67262192369e-27 kg

## Content plan (>= 6000 counted words, Cengage voice)
1. Heading 'Why Spherical Coordinates Win Here' — the central-field honesty (V = -e^2/(4 pi eps0 r) loves angles), the spherical Laplacian stated as an equation block, the product ansatz psi = R(r)Theta(theta)Phi(phi) (OpenStax UP3 8.1 form), why separation is a GUESS that the potential's symmetry licenses.
2. Heading 'The Three Equations, Separated' — derivation block: substitute and divide by psi R Theta Phi; the Phi equation Phi'' + m^2 Phi = 0 with single-valuedness forcing m integer (the 2 pi periodicity argument); the separation constants named l(l+1) and m; terms (separation constant, single-valuedness, magnetic quantum number, orbital angular momentum).
3. Heading 'What the Constants Mean' — L^2 psi = l(l+1) hbar^2 psi and L_z psi = m hbar psi stated as equations; the |L| ladder 1.414214/2.449490/3.464102 hbar; the vector geometry: L_z/|L| = m/sqrt(l(l+1)) = 0.707107 for l=1,m=1 -> 45 deg; callout theorem: m never reaches |L| (the no-polar-vertical honesty); the 45/54.7356 magic-angle family named (the 54.7356 member belongs to lesson 4.6's cones — preview only).
4. Heading 'The Reduced Mass' — derivation block: the two-body honest center-of-mass reduction; mu = m_e m_p/(m_e+m_p); the ladder E_H = 13.598287 eV vs the bare 13.605693; the positronium exercise (6.802847 eV); the muonic atom (2528.5 eV, a = 0.285 pm — the muon's small orbit named as the muon-catalyzed fusion seed, exam corner).
5. Heading 'The Hydrogen Ladder Corrected' — Illustration (example block): recompute R_H = 10967758.34 m^-1 from the CODATA spine; the H-D isotope shift on Balmer-alpha (656.4696 vs 656.2910 nm, 1.786 A — the astronomer's deuterium fingerprint); figure F2 carries the two spectral lines.
6. Heading 'The Angular Momentum Census So Far' — table: l, |L| in hbar, m range, the L_z ladder for l=1; callout exam: GATE CY prices 'angular momentum operators' and CSIR-NET prices 'orbital angular momenta' verbatim.
7. Quiz (5 items, key [0,1,2,4,2], explains >= 40 chars).
8. Exercises: 15 questions, L1=2 L2=3 L3=3 L4=3 L5=2 L6=2, every solution a steps array ending in `answer`; >= 3 questions carry solution figures. Draw ONLY on the pinned register (e.g. red_ratio 0.999456; R_H 10967758.34; E_H 13.598287; ps_E1 6.802847; HD_shift 1.786 A; muon_E1 2528.5 eV; muon_a 0.285 pm; Y00 0.28209479; L1/L2/L3 1.414214/2.449490/3.464102; magic 45 deg; a0 0.5291772 A; a_red 0.5294654 A; lz_ratio 0.707107).

## Figure plan (>= 4 body SVGs + >= 3 solution figures; vivid palette; plain-text labels with Unicode)
F1 the spherical frame on the atom: nucleus origin, r/theta/phi axes, the volume element shell (labels r, theta, phi, dr, r dtheta, r sintheta dphi in plain Unicode: 'r dθ', 'r sinθ dφ'); F2 the H vs D Balmer-alpha doublet (two wavelength rulers at 656.4696 and 656.2910, the 1.786 Å gap arrowed); F3 the angular-momentum vector geometry for l=1 (the cone, |L| = 1.414214 ħ, L_z = ħ, m = 1,0,−1 rungs, the 45° tilt); F4 the two-body reduced-mass cartoon (two masses m_e, m_p orbiting the barycenter, mu named). Solution figures: the L_z ladder for l=1; the H-D shift zoom; the muonic orbit scale against a0.

## KaTeX/palette laws
Every TeX command double-backslashed in TS strings ('\\frac{-\\hbar^2}{2\\mu}...'); SVG text PLAIN Unicode (−, ħ, θ, ², ₀) — never a caret, never a TeX command, no lone backslash-letter; result fields carry math inside $...$ clause-wise; derivation titles plain words. Vivid palette hexes ONLY (structure #16a34a, primary #166534, mid #65a30d, teal #0d9488, teal ink #0f766e, amber #d97706, orange #ea580c, red #dc2626, panels #fef3c7/#ffedd5, sep #fcd34d, grid #5eead4, white #ffffff); NEVER blue/indigo nor retired hexes.

Return: the two file paths + a 6-line content summary (words, quiz key echo, exercise census echo).
