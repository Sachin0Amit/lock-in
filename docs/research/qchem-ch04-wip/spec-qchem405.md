# SPEC seat E — qchem-radial-variations (Quantum Chemistry ch.4, lesson 4.5)

EXAM-GAP LANE RUN 53 (slot 10 chemistry). Read docs/research/qchem-ch04-wip/COMMON_SPEC.md FIRST — binding law. Seat letter E; export `lessonQchemE`; engine final line `qchemE TOTAL: N pass, M fail`.

## Lesson identity
- id: 'qchem-radial-variations'; number: '4.5'; title: 'Variations of Radial Wave Function R'
- prerequisites: ['qchem-node-arithmetic']
- quiz key: [0,2,1,4,0]
- concepts: radial wavefunction, normalization, amplitude at the nucleus, radial distribution peak, exponential decay scale, penetration, shielding preview
- objectives (exactly 5): (1) write the explicit R_10..R_32 functions and verify each normalizes to 1 numerically; (2) compute the nucleus amplitudes and their ratios (only s orbitals reach r = 0); (3) locate the radial-distribution peaks exactly where the prose can quote them; (4) read the exponential decay scale e^-rho/n off the functions; (5) state the 2s-vs-2p penetration contrast and the ch.5 doorway it opens.

## Pinned register (recompute EVERY one inline; quote only these roundings)
- the explicit forms (x = r/a): R_10 = 2e^-x; R_20 = (1/(2sqrt2))(2 - x)e^-x/2; R_21 = (1/(2sqrt6)) x e^-x/2; R_30 = (2/(81sqrt3))(27 - 18x + 2x^2)e^-x/3; R_31 = (8/(27sqrt6))(1 - x/6)x e^-x/3; R_32 = (4/(81sqrt30)) x^2 e^-x/3
- numeric normalizations: integral of R^2 r^2 dr = 1 for ALL six (Simpson to 1e-6; quote as a passed census, one number)
- nucleus amplitudes: R_10(0) = 2 a^-3/2; R_20(0) = 0.70710678 a^-3/2 = 1/(2sqrt2); ratio R_20(0)/R_10(0) = 0.35355339; R_30(0) = 0.38490018 a^-3/2 = 2/(3sqrt3); ratio 0.19245009; R_21(0) = R_31(0) = R_32(0) = 0 (the rho^l zero)
- radial-distribution peaks (in a units): 2s at 0.763932 and 5.236068 (the 3 -/+ sqrt5 pair); 2p at 4; 3d at 9; 4f at 16 (the circular-state peak-at-n^2-a law); 3s at 0.74, 4.1859, 13.074 (numeric)
- decay scale: psi_1s(a)/psi_1s(0) = e^-1 = 0.36787944; psi_1s(2a)/psi_1s(0) = e^-2 = 0.13533528; the n-dependence e^-rho/n named
- penetration honesty: <r>2s/<r>2p = 6/5 = 1.2; the s-density-at-nucleus fact (s reaches the nucleus, p/d do not) = the ch.5 shielding doorway
- rms radii: 2s sqrt42 a = 6.480741a; 2p sqrt30 a = 5.477226a
- a = a0 = 0.5291772 A (Z = 1)

## Content plan (>= 6000 words)
1. Heading 'Six Functions Carry the Story' — why the radial functions are the atom's load-bearing wall; the six explicit forms stated as equations (each with its name and its x = r/a register); terms (radial wavefunction, normalization, amplitude, radial distribution).
2. Heading 'The Normalization Census' — the orthonormality contract integral R^2 r^2 dr = 1; the numeric census passed for all six (Simpson 1e-6); Illustration: the R_10 normalization arithmetic done by hand (4/a^3 x integral r^2 e^-2r/a = a^3/4 -> 1); callout insight: normalization is a checkable promise, not a decoration.
3. Heading 'At the Nucleus' — the rho^l law (only s functions reach r = 0); the amplitudes 2, 0.70710678, 0.38490018 a^-3/2 and the ratios 0.35355339/0.19245009; why the nucleus probe (Mössbauer-type hyperfine honesty) feels s electrons only — the chemistry consequence named; figure F1 the nucleus-amplitude ladder.
4. Heading 'The Radial Distribution Function' — P(r) = r^2 R^2 defined (the shell census, not the density); the peak derivations: 2s from rho^2(2 - rho)^2 e^-rho -> x^2 - 6x + 4 = 0 -> 3 -/+ sqrt5 = 0.763932/5.236068; 2p from 4/rho - 1 = 0 -> 4; the circular law (3d at 9, 4f at 16); the 3s numeric triple 0.74/4.1859/13.074; figure F2 the 2s/2p/3d RDF curves to scale; the most-probable-vs-mean contrast (2s peak 5.236068a vs mean 6a) named honestly.
5. Heading 'The Exponential Tail' — the e^-rho/n scale law read off the six functions; the amplitude witnesses 0.36787944 at a and 0.13533528 at 2a for 1s; why bigger n means longer reach (the e^-rho/n honesty); figure F3 the tail family on one log plot.
6. Heading 'Penetration and the Doorway to Many Electrons' — the 2s-vs-2p contrast: <r> = 6a vs 5a BUT the s tail inside the core; the H degeneracy E_2s = E_2p stated (hydrogen's accident) vs the multi-electron lift E_2s < E_2p (the shielding argument, priced as ch.5's door); the rms radii 6.480741a/5.477226a; callout exam: GATE CY 'radial distribution function' + CSIR-NET 'shapes of atomic orbitals' both ride this lesson's ground; NEET/JEE node-and-peak drills.
7. Quiz (5 items, key [0,2,1,4,0]).
8. Exercises: 15, census 2/3/3/3/2/2, steps arrays + answers, >= 3 solution figures. Pinned exercise keys: e45_R20_ratio 0.35355339; e45_R30_ratio 0.19245009; e45_peak2s_in 0.763932; e45_peak2s_out 5.236068; e45_peak2p 4; e45_peak3d 9; e45_peak4f 16; e45_peaks3s [0.74, 4.1859, 13.074]; e45_decay 0.36787944; e45_psi2a 0.13533528; e45_pen_ratio 1.2; e45_rms2s 6.480741; e45_rms2p 5.477226; e45_R10_0 2; e45_R20_0 0.70710678.

## Figure plan (>= 4 body + >= 3 solution)
F1 the nucleus-amplitude ladder (2, 0.7071, 0.3849 with the p/d zero line); F2 the RDF curves to scale (2s twin peaks 0.7639/5.2361, 2p at 4, 3d at 9); F3 the decay family (R_10/R_20/R_30 on one normalized plot, the e^-1 and e^-2 witnesses); F4 the 2s-vs-2p penetration picture (the s tail reaching the core, the p staying out, the 6a/5a means marked). Solution figures: the 2s peak quadratic solved; the circular-law ladder 4/9/16; the normalization integral strip.

## Laws
KaTeX double-backslash; SVG plain Unicode (−, ², ³, √, e⁻¹); no caret in plain text; vivid palette only; derivations for the 2s peak and the circular law. Quiz key EXACTLY [0,2,1,4,0].

Return: the two file paths + a 6-line content summary.
