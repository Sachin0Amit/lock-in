# SPEC seat B — qchem-orbital-census (Quantum Chemistry ch.4, lesson 4.2)

EXAM-GAP LANE RUN 53 (slot 10 chemistry). Read docs/research/qchem-ch04-wip/COMMON_SPEC.md FIRST — it is binding law. Seat letter B; export `lessonQchemB`; engine final line `qchemB TOTAL: N pass, M fail`.

## Lesson identity
- id: 'qchem-orbital-census'; number: '4.2'; title: 'The Orbital Census'
- prerequisites: ['qchem-spherical-separation', 'qchem-bohrs-chemical-seed']
- quiz key: [0,1,3,3,4]
- concepts: principal quantum number, azimuthal quantum number, magnetic quantum number, degeneracy, subshell, selection rule, hydrogenic ion, Bohr ladder
- objectives (exactly 5): (1) read the three quantum numbers off the separated solution and state their allowed ranges; (2) name orbitals 1s..4f and count the n-squared and 2n-squared censuses; (3) compute the hydrogen energy ladder and its photon lines from the reduced Rydberg constant; (4) price the same ladder for hydrogen-like ions Z-squared; (5) verify the delta-l selection rule from the cos-theta matrix elements.

## Pinned register (recompute EVERY one inline; quote only these roundings)
- n^2 census: 1, 4, 9, 16; with spin 2n^2: 2, 8, 18, 32; per-l degeneracy 2l+1: 1, 3, 5, 7
- reduced ladder: E1 = 13.598287 eV, E2 = 3.399572, E3 = 1.510921, E4 = 0.849893 eV (binding magnitudes)
- bare ladder: E1 = 13.605693 eV, E2 = 3.401423
- photon lines (reduced): Lyman-alpha 2->1 at 121.5684 nm; Balmer-alpha H-alpha 3->2 at 656.4696 nm
- series limits: Lyman 91.176 nm, Balmer 364.705 nm, Paschen 820.6 nm, Brackett 1458.8 nm
- He+ (Z=2): E1 = 54.422772 eV; the 2->1 line at 30.376 nm (the HeII 303.8 A line); Li2+ (Z=3): E1 = 122.4512 eV
- kT(298.15 K) = 0.025693 eV; Boltzmann n=2/n=1 population = 4.037e-173 (log10 = -172.39)
- selection arithmetic: <Y00|cos theta|Y10> = 1/sqrt(3) = 0.57735027 (the 0->1 channel lives); <Y00|cos theta|Y20> = 0 (the 0->2 channel dies)
- orbital name census: n=1 -> 1s; n=2 -> 2s,2p; n=3 -> 3s,3p,3d; n=4 -> 4s,4p,4d,4f; counts 1/4/9/16

## Content plan (>= 6000 words)
1. Heading 'Three Numbers Name Everything' — n from the R-equation, l from the Theta-equation, m from the Phi-equation; the allowed ranges n = 1,2,..., l = 0..n-1, m = -l..+l stated formally; definition callouts for each; terms (principal quantum number, azimuthal, magnetic, subshell, orbital).
2. Heading 'The Orbital Census' — the census table (n, subshells, orbital count n^2, with-spin 2n^2): 1 -> 1/2; 2 -> 4/8; 3 -> 9/18; 4 -> 16/32; the letters s p d f and where they came from (sharp/principal/diffuse/fundamental — historical note); figure F1 the census tree.
3. Heading 'The Energy Ladder' — derivation block: E_n = -mu e^4/(2 (4 pi eps0)^2 hbar^2 n^2) read through a and R_H; the reduced ladder 13.598287/3.399572/1.510921/0.849893 eV; the n^2 degeneracy named honestly (hydrogen only — the multi-electron lift is ch.5's door); the ladder figure F2 with the four rungs.
4. Heading 'The Photon Lines' — the Rydberg formula 1/lambda = R_H(1/n1^2 - 1/n2^2); Lyman-alpha 121.5684 nm and H-alpha 656.4696 nm; the four series limits 91.176/364.705/820.6/1458.8 nm (each named for its astronomer); figure F3 the series-limit map; Illustration: recompute Lyman-alpha from the ladder.
5. Heading 'Hydrogen-Like Ions' — the Z^2 scaling law derived; He+ 54.422772 eV and the 30.376 nm line (the astronomer's HeII recombination honesty); Li2+ 122.4512 eV; the isoelectronic honesty (one electron, any nucleus); table: Z, E1, the 2->1 line.
6. Heading 'The Selection Rule, Priced' — the delta-l = ±1 rule from the dipole matrix element; the computed witnesses <Y00|cos|Y10> = 0.57735027 vs <Y00|cos|Y20> = 0; why the s->d line dies (one matrix element, honestly computed); callout exam: GATE CY 'atomic orbitals; radial distribution function' and CSIR-NET 'shapes of atomic orbitals'.
7. Heading 'The Thermal Honesty' — Boltzmann 4.037e-173 at 298.15 K (kT = 0.025693 eV): the atom's ladder is astronomically steep at room temperature; the stellar honesty (10^4 K baths pump Lyman).
8. Quiz (5 items, key [0,1,3,3,4]).
9. Exercises: 15, census 2/3/3/3/2/2, steps arrays + answers; >= 3 with solution figures. Pinned exercise keys to quote: e42_pop21 4.037e-173; e42_pop_log10 -172.39; e42_Lya_nm 121.5684; e42_Ha_nm 656.4696; e42_lylimit 91.176; e42_balmer_limit 364.705; e42_paschen_limit 820.6; e42_brackett_limit 1458.8; e42_He_lam 30.376; e42_He_E1 54.422772; e42_Li_E1 122.4512; e42_kT 0.025693; e42_sel_00_10 0.57735027; e42_E2_H 3.399572; e42_E3_H 1.510921.

## Figure plan (>= 4 body + >= 3 solution)
F1 the orbital census tree (n rows, subshell chips, the 1/4/9/16 counts); F2 the energy ladder with E1..E4 rungs (13.598287/3.399572/1.510921/0.849893 eV) and the Lyman-alpha + H-alpha arrows; F3 the series-limit map (Lyman/Balmer/Paschen/Brackett limits on a log-wavelength ruler: 91.176, 364.705, 820.6, 1458.8 nm); F4 the Z^2 scaling (He+/Li2+ ladders beside H). Solution figures: the 2->1 arrow on the ladder; the series-limit zoom; the isoelectronic comparison.

## Laws
KaTeX double-backslash; SVG plain Unicode (−, ², ₀, Å, nm); no caret in plain text; vivid palette only; derivations for every non-trivial formula; each figure referenced in prose. Quiz key EXACTLY [0,1,3,3,4]; explain >= 40 chars each.

Return: the two file paths + a 6-line content summary.
