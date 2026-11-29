# SPEC mech302 — lesson 3.2 "Trusses: the Method of Sections" (ENG RUN 4, engineering-mechanics ch.3)

You are authoring agent mech302 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/mech-ch03-wip/v-mech302.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/mech-ch03-wip/part-mech302.ts` — the lesson object, >= 6,000 words (target 9,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-mech302.ts` ALL GREEN before any prose). Then `part-mech302.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch03-wip/v-mech302.ts`

## READ FIRST (in this order)
- `/home/z/my-project/lock-in/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/lock-in/docs/research/MECH_CH03_MASTER_PLAN.md` (arc + THE PIN REGISTER — every number is engine-verified there, 62/62 GREEN)
- `/home/z/my-project/lock-in/docs/research/mech-ch03-wip/pin_check_mech301.py`
- `/home/z/my-project/lock-in/src/data/library/types.ts`
- `/home/z/my-project/lock-in/docs/research/mech-ch02-wip/part-mech201.ts` + `v-mech201.ts` (exemplars — house voice, harness contract, palette/helper conventions; NOTE the parts use double-backslashed TeX in TS strings)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Beer & Johnston 9e ch.6 sections 6.7-6.8 (section register verified live at catdir.loc.gov): analysis of trusses by the method of sections (the cut, the FBD of one part, three equations for three unknown cut members; the moment-centre trick — take moments where two cut members intersect); trusses made of several simple trusses (compound trusses). OUR OWN words throughout.
- Hibbeler 14e ch.5 register (banked): the method of sections, the "cut through no more than three members" rule, compound trusses.
- NPTEL IIT Madras NOC (K. Ramesh) Week 3 'Trusses II / Trusses III' — the course arc: sections after joints.
- Sibling cross-reference: engineering-mechanics 3.1 (being written in parallel — cite `mech-trusses-the-method-of-joints` in prerequisites) and ch.2's moments machinery.

## LESSON OBJECT (pinned — verbatim)
- `id: 'mech-trusses-the-method-of-sections'`, `number: '3.2'`, `title: 'Trusses: the Method of Sections'`
- `concepts` (5-8): method of sections, section cut, moment centre, three-member rule, compound truss, influence coefficient, hold-down reaction, chord force
- `prerequisites: ['mech-trusses-the-method-of-joints']`
- `sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']`
- quiz key PINNED: [0,1,3,2,0].

## CONTENT OUTLINE (pinned — EVERY number engine-verified in pin_check_mech301.py)
1. **Opening motivation**: a nine-member bridge truss and one question — what does the middle top chord carry? Joint-by-joint means solving six joints first. A single cut answers it in three equations. The method of sections: cut, keep one part, three equations.
2. **The method stated**: a section cutting ≤ 3 members (otherwise indeterminate for that cut — say why honestly: 3 equations); draw the kept part's FBD with the cut members as tension-pulling forces; the moment-centre trick (ΣM about the intersection of two cut members kills them both → the third directly). Figure F2 (the cut through EF, BF, BC with the moment centres B and F marked).
3. **The Pratt bridge witness** (the lesson's centrepiece — every force an integer): A(0,0) B(3,0) C(6,0) D(9,0), E(3,4) F(6,4); members AB BC CD EF AE EB BF FC FD (m = 9, j = 6, 9 + 3 = 12); 600 N at B, 1200 at C; pin A, roller D: **R_D = 1000**, **R_Ay = 800**. The section cutting EF, BF, BC, LEFT body: ΣM_B → **F_EF = −600 N (C)** (the arm: EF acts 4 m above B); ΣM_F → **F_BC = +750 N (T)** (BC acts 4 m below F; R_A −4800, load +1800); ΣFy → **F_BF = −250 N (C)** (800 − 600 + 0.8F = 0); ΣFx receipt −600 + 750 − 150 = 0; the right-body receipts (600 + 150 − 750 = 0; 1000 − 1200 + 200 = 0). Figure F1 (the full census), F3 (the moment arms).
4. **The full census by joints as the cross-check**: AB 600 T, BC 750 T, CD 750 T, EF 600 C, AE 1000 C, EB 800 T, BF 250 C, FC 1200 T, FD 1250 C — the section's three values agree with the joints (the honest audit). Figure F1.
5. **The overhang truss** (the hold-down reaction — the lesson's honesty moment): the same shape with the roller at C(6,0) and 1800 N at the overhang D(9,0): **R_C = 2700**, **R_Ay = −900** (the pin must pull DOWN). Section EF, BF, BC: **EF = 675 T, BC = −1350 C, BF = 1125 T**; receipts ΣM_B 2700 − 4·675 = 0, ΣM_F 4·(−1350) + 5400 = 0, ΣFy −900 + 0.8·1125 = 0, ΣFx 675 − 1350 + 675 = 0. Census: AB 675 C, BC 1350 C, CD 1350 C, EF 675 T, AE 1125 T, EB 900 C, BF 1125 T, FC 2700 C, FD 2250 T. Figure F4.
6. **Compound trusses and the valid cut** (Beer 6.8): trusses made of several simple trusses — the cut through the connecting members; the rule stated honestly: a 4-member cut is indeterminate UNLESS concurrency or parallelism supplies the extra equation; the Pratt's 4-member cut EF/BF/FC/BC shown to be degenerate (the ΣM_B and ΣM_F equations are dependent — 2400 = 2400). Figure F5 (the valid-cut rules panel).
7. **The influence coefficient idea** (the bridge to design): for a unit load at B, EF = −0.5; at C, −0.25; at E, −0.375 (per unit load, by ΣM_B with the unit reactions) → for 600 at B + 1200 at C: −600 — matches the witness. One paragraph, honestly labelled as the design reading.
8. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the Pratt section end to end with both receipts; (b) the overhang section with the hold-down; (c) the influence-coefficient reconstruction; (d) the 4-member cut's degeneracy.
9. **Exam callout** (tone 'exam'): choose the moment centre where two cut members meet; cut ≤ 3 members or find a concurrency; the sign convention (tension away from the body); check the right body as a free audit; the hold-down reaction means the support must be designed for uplift.
10. **Quiz** (5 MCQs, key [0,1,3,2,0]) + **Exercises** (15, L1-L6, full Cengage step solutions; >= 3 solutions carry SVG figures — a left-body section FBD, the moment-centre diagram, the overhang section).

**The exercise register (pinned answers; engine-verify each):** Ex1: the Pratt with doubled loads (1200 at B, 2400 at C) → R_A = 1600, R_D = 2000, EF = −1200 C, BC = +1500 T, BF = −500 C. Ex2: the overhang with 1200 at D → R_C = 1800, R_Ay = −600, EF = 450 T, BC = −900 C, BF = 750 T. Ex3: the Pratt with 1800 at B and 900 at C → R_A = R_D = 1200, EF = −900 C, BC = +450 T, BF = +750 T. Ex4: the overhang's right-body two-member cut (FD, CD) → FD = 2250 T, CD = −1350 C. Ex5: the Pratt with an added 300 N (+x) load at B → R_Ax = −300, and the three cut forces UNCHANGED (EF −600, BC +750, BF −250 — the horizontal load's moments about B and F cancel). Ex6: the overhang with 2400 at D → R_C = 3600, R_Ay = −1200, EF = 900 T, BC = −1800 C, BF = 1500 T. Ex7: the Pratt full census (the S02 register). Ex8: the overhang full census (the O02 register). Ex9: the left-panel cut (AE, EB, AB) degenerates to joint A → F_AE = −1000 C, F_AB = +600 T (the honest "a section through a panel's end is a joint"). Ex10: the Pratt with 600 N at B, 1200 at C AND 600 N at E (top) → R_A = R_D = 1200, EF = −900 C, BC = +900 T, BF = 0 (a zero by the section). Ex11: the Pratt with 900 at B, 900 at C, 900 at E → R_A = 2200, R_D = 500, EF = −1650 C, BC = +1950 T, BF = −500 C. Ex12: the overhang with 1800 at D AND 900 at C → R_C = 3600, R_Ay = −900, and the cut forces UNCHANGED (675 T, −1350 C, 1125 T — loads right of the cut only change the right reactions). Ex13: show the 4-member cut EF/BF/FC/BC is degenerate (ΣM_F gives BC = 750; then the remaining equations are dependent: −4F_EF + 3F_FC = 2400 with ΣFx/ΣFy collapses to 2400 = 2400) — three independent equations for four unknowns. Ex14: the influence coefficients for EF (unit loads): −0.5 at B, −0.25 at C, −0.375 at E per unit → reconstruct −600 for the witness loads. Ex15: the design read — with EF rated 1200 N and equal loads P at B and C, F_EF = −0.75P → **P_max = 1600 N**.

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 the Pratt full census, F2 the section cut with moment centres, F3 the moment-arm diagram, F4 the overhang with the hold-down, F5 the valid-cut rules panel) + >= 3 solution figures. ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212, never a hyphen-minus before a digit); aria-labels; true-to-scale geometry from the joint coordinates (3 m panels, 4 m height); cut lines dashed; moment-centre markers; LABEL CLEARANCE computed from the coordinates (the RUN 3 VLM round caught 9 label collisions — give labels between arrows real clearance). NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (5-8); `formula` cards (the three section equations; the moment-centre rule; the ≤ 3 members rule; the influence coefficient); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks; >= 6,000 words; palette `const c31 = {...}` (the SAME values as the c11 exemplar — ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2 #ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5 — the assembler drops this block from part-mech302, keeping the one from part-mech301), font `const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, helpers prefixed `mech3B`; export `export const lessonMech302: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`. CAUTION: part-mech302 must NOT reference any `mech3A*`/`mech3C*` helpers or other lessons — it compiles standalone (palette + own helpers only).
**THE KATEX ESCAPE LAW (RUN 3's catch, BINDING):** in TS string literals EVERY TeX command is written double-backslashed — `\\Sigma M_B = 0`, `\\sqrt`, `\\times` — a lone `\S`, `\v`, `\t`, `\b` is a JS escape and produces live KaTeX errors. Scan your part for lone backslash-letter sequences before finishing and fix every hit.

## ENGINE LAW (verify-first)
`v-mech302.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy v-mech201.ts), then the ENGINE section (NO part import): an EXACT plane-truss joint solver in TypeScript with rational arithmetic (numerator/denominator integer pairs — all members of the Pratt and the overhang have integer length), plus a SECTION evaluator (left body: ΣM_B, ΣM_F, ΣFy for a cut through EF, BF, BC), and recompute EVERY pin: the Pratt reactions (1000/800), the full census S02 (nine integers), the section (EF −600, BC 750, BF −250) with the ΣFx and right-body receipts; the overhang (2700/−900; the O02 census; the section 675 T / −1350 C / 1125 T with receipts); the compound/4-member degeneracy (2400 = 2400); the influence coefficients (−0.5, −0.25, −0.375) and their reconstruction (−600); every exercise witness Ex1..Ex15; quiz-key self-check. Then `async function runPins()` (with `mod = await import('./part-mech302')`) auditing: identity fields exact; word floor >= 6,000; quiz key [0,1,3,2,0]; 15 exercises L1-L6 with full steps solutions; >= 4 body + >= 3 solution figures; terms + formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, no raw TeX outside math, headings plain, no `words` field, SVG text has no `$`, no hyphen-minus before a digit inside SVG text, NO lone backslash-letter TeX command in TS string literals outside `\uXXXX`). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-mech201.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.


## ENGINE CORRECTIONS (recorded post-run — the shipped lesson carries these, the register above was the first draft)
- Ex3 (1800 B / 900 C): R_A = 1500, R_D = 1200, EF = −1125 C, BC = +900 T, BF = +375 T — NOT the symmetric guess above.
- Ex11 (900 B / 900 C / 900 E): identical left-body values to Ex3 (E sits directly above B); NOT 2200/500/−1650/1950/−500.
- Ex14: the E influence coefficient is −1/2 (same as B), not −0.375; reconstruct −600 from −1/2, −1/4, −1/2.
- Ex13: the cut 'EF/BF/FC/BC' is not a section (FC is internal to the right body); the shipped exercise uses EF/BF/FC/CD with the identity 6000 = 6000.
