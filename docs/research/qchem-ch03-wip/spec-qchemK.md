# SPEC seat K — qchem-conjugation-application (Quantum Chemistry ch.3, lesson 3.2)

EXAM-GAP LANE RUN 40, rotation slot 10. Pin register (GREEN 266/266): docs/research/qchem-ch03-wip/pin_check_qchem3.py
LAW: ENGINE WINS OVER PROSE. No number outside your engine.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/qchem-ch03-wip/part-qchem302.ts — `import type { Lesson } from '../../../src/data/library/types'` + `export const lessonQchemK: Lesson`
2. ENGINE: /home/z/my-project/docs/research/qchem-ch03-wip/v-qchem302.ts — bun-runnable; imports countLessonWords from '../../../src/data/library/types' + the lesson from './part-qchem302'; recomputes every pin below + the census (words >= 6000, quiz 5x5 key [0,2,3,4,4], exercises 15 = 2/3/3/3/2/2, steps arrays >= 2, >= 4 body figures, >= 3 solution-figure questions, identity exact); final line `qchemK TOTAL: N pass, M fail`; exit 1 on fail.
## STAGED SAVES MANDATORY — partial files to the exact paths early and often.

## Lesson identity
- id: 'qchem-conjugation-application'; number: '3.2'; title: 'The Conjugation Application'
- prerequisites: ['qchem-the-box-solved', 'qchem-operator-craft']
- concepts: free-electron model, conjugated polyene, effective box length, HOMO-LUMO gap, cyanine dye, bond alternation, Woodward-Fieser register
- objectives exactly 5; sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'libretexts-duke-dyes']
- NO 'words' field.

## Pinned register (recompute EVERY one)
- the dye law: N pi electrons fill levels 1..N/2; HOMO n = N/2, LUMO n = N/2+1; dE = (N+1) h^2/(8 m L^2); hc = 1239.841984 eV nm; E1(cell, 1 nm) = 0.376030 eV
- butadiene (N = 4, observed 217 nm): dE = 5.71356 eV = 5 E_cell -> L_eff = 5.736 Å; geometric chain 2x1.34 + 1x1.46 = 4.14 Å; end correction = 1.596 Å total
- hexatriene (N = 6, the Woodward-Fieser triene register 252 nm): dE = 4.92001 eV = 7 E_cell -> E_cell = 0.70286 eV -> L_eff = 7.284 Å (geometric 3x1.34+2x1.46 = 6.94 Å)
- octatetraene (N = 8, the WF tetraene register 279 nm): dE = 4.44388 eV = 9 E_cell -> L_eff = 8.736 Å
- beta-carotene (N = 22, observed ~451 nm in hexane): dE = 2.74915 eV = 23 E_cell -> L_eff = 17.74 Å vs geometric chain 11x1.34+10x1.46 = 29.34 Å
- the honesty: the naive geometric box (L = 29.34 Å) predicts lambda = 1234 nm — far off the observed 451 nm; real polyenes keep bond alternation (the Peierls honesty) so the gap never closes; cyanines' charge-flip delocalization is why the model works there
- the model's own cyanine census (uniform 1.40 Å chain, L = N x 1.40 Å): N=6 -> 332 nm; N=10 -> 587 nm; N=14 -> 845 nm; N=18 -> 1102 nm (model PREDICTIONS, not observations — label them as such)
- kT at 298.15 K = 0.025693 eV

## Content plan (>= 6000 words)
1. Heading 'From the Well to the Wire' — the polyene as a 1D box; figure: butadiene skeleton mapped into the box.
2. Heading 'The Dye Law' — derivation: HOMO-LUMO gap = (N+1)E_cell; terms (free-electron model, effective box length, HOMO, LUMO).
3. Heading 'The Census of the Polyenes' — table: butadiene/hexatriene/octatetraene/beta-carotene (N, observed lambda, dE, L_eff, geometric length); figure: the redder-with-length chart; the butadiene Illustration (L_eff arithmetic).
4. Heading 'The Dye-Spectra Honesty' — the naive-box failure for beta-carotene (1234 nm predicted); bond alternation keeps the gap open; where the model works (cyanines) and why; figure: naive vs observed bars.
5. Heading 'What the Model Is Worth' — the cyanine prediction census (332/587/845/1102 nm, honest model-prediction labeling); exam corner (GATE CY 'applications'; the JEE/NEET uv-visible register rides the same law).
6. Quiz (5 items, key [0,2,3,4,4]).
7. Exercises: 15, census 2/3/3/3/2/2; use ONLY pinned numbers (conj_butadiene_L 5.74, conj_hexatriene_L 7.28, conj_octatriene_L 8.74, conj_carotene_L 17.74, conj_carotene_dE 2.7491, conj_butadiene_dE 5.7136, conj_cy_N10 587.0, conj_cy_N14 845.0, conj_cy_N18 1102.0, conj_naive_car_lam 1234.0, conj_geo_car 29.34, conj_lam_hex 252.0); >= 3 solution figures.

## Figure plan
F1 butadiene-in-a-box; F2 the (N+1) HOMO-LUMO ladder with the lambda arrow; F3 the polyene census chart (lambda vs chain, monotone red-shift); F4 the honesty bars (naive 1234 vs observed 451). Solution figures: the butadiene L_eff arithmetic strip; the cyanine census bars; the hexatriene-vs-octatetraene gap bars.
- KaTeX double-backslashed; SVG text plain (U+2212, Unicode superscripts, no carets, no backslashes); vivid palette ONLY (#16a34a #166534 #65a30d #0d9488 #0f766e #d97706 #ea580c #dc2626 #fef3c7 #ffedd5 #fcd34d #5eead4 #ffffff); never blue/indigo; retired hexes banned (#3f6212 #365314 #6b7a72 #b45309 #9a6b2f #4d7c0f #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2 #b9c6bd #b9c4bd #7c5a2e).
STUDY-NEVER-REPRODUCE: everything OUR OWN; observed lambdas labeled with their register (217 nm the classic butadiene band; 451 nm beta-carotene in hexane).
Return: the two file paths + a 6-line content summary.
