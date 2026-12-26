# SPEC seat C — qchem-node-arithmetic (Quantum Chemistry ch.4, lesson 4.3)

EXAM-GAP LANE RUN 53 (slot 10 chemistry). Read docs/research/qchem-ch04-wip/COMMON_SPEC.md FIRST — binding law. Seat letter C; export `lessonQchemC`; engine final line `qchemC TOTAL: N pass, M fail`.

## Lesson identity
- id: 'qchem-node-arithmetic'; number: '4.3'; title: 'The Node Arithmetic'
- prerequisites: ['qchem-spherical-separation', 'qchem-orbital-census']
- quiz key: [0,1,4,0,3]
- concepts: radial node, angular node, radial distribution function, expectation value, virial theorem, most probable radius, penetration
- objectives (exactly 5): (1) count radial nodes n-l-1, angular nodes l, total n-1 and fill the whole census table; (2) locate the 2s and 3s node radii exactly; (3) compute the mean-radius ladder from (a/2)(3n^2 - l(l+1)) and contrast it with the most-probable radii; (4) verify the virial split <V> = 2E, <T> = -E on the ground state; (5) compute spherical-cap probabilities for 1s including the famous 32.33% inside one Bohr radius.

## Pinned register (recompute EVERY one inline; quote only these roundings)
- node census (radial, angular, total): 1s (0,0,0); 2s (1,0,1); 2p (0,1,1); 3s (2,0,2); 3p (1,1,2); 3d (0,2,2); 4s (3,0,3); 4p (2,1,3); 4d (1,2,3); 4f (0,3,3)
- R_20 node at r = 2a; R_30 nodes at r = (9 -/+ 3 sqrt3)/2 a = 1.901924 a and 7.098076 a
- <r> ladder (a/2)(3n^2 - l(l+1)): 1s 1.5a; 2s 6a; 2p 5a; 3s 13.5a; 3p 12.5a; 3d 10.5a; 4s 24a; 4p 23a; 4d 21a; 4f 18a
- <1/r> = 1/(n^2 a); virial on n=1: <V> = -27.211386 eV, <T> = +13.605693 eV, the hartree = 27.211386 eV
- <r^2> ladder (a^2 n^2/2)(5n^2 + 1 - 3l(l+1)): 1s 3a^2; 2s 42a^2; 2p 30a^2; 3s 207a^2; 3p 180a^2; 3d 126a^2; 4s 648a^2; 4p 600a^2; 4d 504a^2; 4f 360a^2
- rms radii: 1s sqrt3 a = 1.732051a; 2p sqrt30 a = 5.477226a
- 1s spherical probabilities: P(r < a) = 1 - 5e^-2 = 0.32332358; P(r > 2a) = 13e^-4 = 0.23810331; P(a < r < 2a) = 0.43857311; P(r < a/2) = 1 - 2.5e^-1 = 0.08030140
- 2p probability inside its most-probable sphere r = 4a: 0.371163 (numeric integral)
- a = a0 = 5.2917721e-11 m = 0.5291772 A (Z = 1)

## Content plan (>= 6000 words)
1. Heading 'Nodes: Where the Wave Dies' — definition callout (a node is a surface of exactly zero probability density); the two families named; the total-node law n-1 derived from the census; terms (radial node, angular node, radial distribution function, annulus probability).
2. Heading 'The Census Table' — the ten-row table from the pinned register; the reading drill (how the numbers climb with n and fall with l); figure F1 the census grid.
3. Heading 'Locating the Radial Nodes' — derivation block for R_20 = (1/(2 sqrt2))(2 - rho)e^-rho/2 -> the node at 2a; derivation for R_30's quadratic 27 - 18rho + 2rho^2 -> the roots (9 -/+ 3sqrt3)/2 = 1.901924a and 7.098076a; figure F2 the 2s and 3s radial curves with their nodes marked; the p/d honesty (R_nl has the rho^l factor -> no radial node for l = n-1).
4. Heading 'Where the Electron Lives: Mean versus Most Probable' — derivation of <r> = (a/2)(3n^2 - l(l+1)) (state the integral, compute the ladder); the circular-state peak-at-n^2-a honesty (2p at 4a, 3d at 9a, 4f at 16a — the bridge to lesson 4.5's peaks); the mean-vs-peak contrast for 1s (mean 1.5a, peak a); figure F3 the <r> ladder bars.
5. Heading 'The Virial Split' — derivation: <V> = 2E_n and <T> = -E_n for the Coulomb field; the ground-state ledger -27.211386/+13.605693 eV and the hartree named; callout theorem: the virial theorem holds for every stationary Coulomb state.
6. Heading 'Spherical Cap Probabilities' — derivation of P(r < rho a) = 1 - e^-2rho(1 + 2rho + 2rho^2); the witnesses 0.32332358 inside a, 0.23810331 beyond 2a, the annulus 0.43857311, the inner core 0.08030140 inside a/2; the 2p sphere integral 0.371163 inside 4a; figure F4 the 1s cumulative-probability curve with the witnesses marked; Illustration: the annulus arithmetic.
7. Heading 'The rms Radii and the Spread' — <r^2> ladder + the rms 1.732051a / 5.477226a; the rms > mean honesty (the tail skews); callout exam: GATE CY 'radial distribution function' priced HERE verbatim; NEET/JEE quantum-number-and-node drills.
8. Quiz (5 items, key [0,1,4,0,3]).
9. Exercises: 15, census 2/3/3/3/2/2, steps arrays + answers, >= 3 solution figures. Pinned exercise keys: e43_node3s_a 1.901924; e43_node3s_b 7.098076; e43_P1s_a 0.32332358; e43_P1s_2a 0.23810331; e43_P1s_annulus 0.43857311; e43_P1s_half 0.0803014; e43_mean2p 5; e43_mean3s 13.5; e43_mean3d 10.5; e43_mean4f 18; e43_rms1s 1.732051; e43_rms2p 5.477226; e43_V1 -27.211386; e43_T1 13.605693; e43_P2p4a 0.371163.

## Figure plan (>= 4 body + >= 3 solution)
F1 the node census grid (ten rows: radial/angular/total counts as stacked bars); F2 the 2s and 3s radial wavefunctions to scale with nodes at 2a and 1.901924a/7.098076a marked; F3 the <r> ladder (10 bars, 1.5a..24a); F4 the 1s cumulative probability P(r < rho a) with the 0.3233/0.4386/0.7619 witnesses. Solution figures: the 3s quadratic factored with its roots; the virial ledger bar; the 2p annulus picture at 4a.

## Laws
KaTeX double-backslash; SVG plain Unicode (−, ², ², √, ħ, Å); no caret in plain text; vivid palette only; derivations for R_20/R_30 nodes, <r>, virial, P(r < rho a). Quiz key EXACTLY [0,1,4,0,3].

Return: the two file paths + a 6-line content summary.
