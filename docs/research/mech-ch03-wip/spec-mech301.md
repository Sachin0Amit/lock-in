# SPEC mech301 — lesson 3.1 "Trusses: the Method of Joints" (ENG RUN 4, engineering-mechanics ch.3)

You are authoring agent mech301 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/mech-ch03-wip/v-mech301.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/mech-ch03-wip/part-mech301.ts` — the lesson object, >= 6,000 words (target 9,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-mech301.ts` ALL GREEN before any prose). Then `part-mech301.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch03-wip/v-mech301.ts`

## READ FIRST (in this order)
- `/home/z/my-project/lock-in/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/lock-in/docs/research/MECH_CH03_MASTER_PLAN.md` (arc + THE PIN REGISTER — every number is engine-verified there, 62/62 GREEN)
- `/home/z/my-project/lock-in/docs/research/mech-ch03-wip/pin_check_mech301.py`
- `/home/z/my-project/lock-in/src/data/library/types.ts`
- `/home/z/my-project/lock-in/docs/research/mech-ch02-wip/part-mech201.ts` + `v-mech201.ts` (exemplars — house voice, harness contract, palette/helper conventions; NOTE the parts use double-backslashed TeX in TS strings)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Beer & Johnston 9e ch.6 sections 6.2-6.6 (section register verified live at catdir.loc.gov): definition of a truss (the assumptions: straight two-force members, frictionless pins, loads at joints), simple trusses (built from the rigid triangle, 2 new members per joint), analysis by the method of joints (two equilibrium equations per joint, the ≤ 2 unknowns rule), joints under special loading conditions (the zero-force-member rules), space trusses (named, one paragraph). OUR OWN words throughout.
- Hibbeler 14e ch.5 'Structural Analysis' register (banked): simple trusses, the method of joints, zero-force members.
- NPTEL IIT Madras NOC (K. Ramesh) Week 2 'Trusses I' — the course arc: the FBD of a joint, the tension-positive convention.
- Sibling cross-reference: engineering-mechanics ch.2 (written) — the equilibrium equations and moments this lesson consumes; cite `mech-moments-couples-and-their-algebra` and `mech-distributed-loads-and-their-resultants` in prerequisites.

## LESSON OBJECT (pinned — verbatim)
- `id: 'mech-trusses-the-method-of-joints'`, `number: '3.1'`, `title: 'Trusses: the Method of Joints'`
- `concepts` (5-8): truss, two-force member, pin joint, tension, compression, method of joints, zero-force member, static determinacy
- `prerequisites: ['mech-moments-couples-and-their-algebra', 'mech-distributed-loads-and-their-resultants']`
- `sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']`
- quiz key PINNED: [2,3,1,0,2].

## CONTENT OUTLINE (pinned — EVERY number engine-verified in pin_check_mech301.py)
1. **Opening motivation**: a bridge/roof is a forest of bars — which bar carries what? The method of joints answers with one FBD at a time. The truss assumptions stated honestly (straight members, frictionless pins, loads at joints only → every member a TWO-FORCE member, ch.2's theorem cashing in).
2. **The method stated**: at each joint ΣFx = 0, ΣFy = 0; assume every member in TENSION (force drawn away from the joint) — a negative answer is compression; the ≤ 2 unknowns rule decides the joint order (derive why: two equations per joint). Figure F1 (the starter triangle with the T/C colours).
3. **The starter triangle** (the whole method in one drawing): A(0,0) B(4,0) C(2,3); 600 N at C; pin A, roller B: R_Ay = R_By = 300. Joint A: ΣFy: F_AC·(3/√13) + 300 = 0 → **F_AC = −100√13 = −360.555128 N (C)**; ΣFx: F_AB = −F_AC·(2/√13) = **+200 N (T)** — the √13 cancels exactly; Joint B: **F_BC = −360.555128 (C)**; Joint C closes (200, 300) + (−200, 300) + (0, −600) = 0. Direction cosines 2/√13 = 0.554700, 3/√13 = 0.832050.
4. **The king post** (the 3-4-5 workhorse): A(0,0) B(3,0) C(6,0) D(3,4), pin A / roller C, 1200 N at D: R = 600/600; joint A: F_AD·(4/5) + 600 = 0 → **−750 C**; F_AB = **+450 T**; joint D: the post **BD = 0** — the zero-force member read honestly (AB and BC collinear at the unloaded B; rule 2). Figure F2 (apex-only with BD = 0 highlighted).
5. **Load the mid-span**: add 600 N at B → R = 900/900; AD = CD = **−1125**, AB = BC = **+675**, the post **BD = +600 T** — the same member now working; the lesson's point: member forces depend on the LOAD, the zero-force read is a property of this loading only. Figure F3.
6. **The zero-force rules** (both stated with their one-line proofs): (1) two non-collinear members at an unloaded joint → both zero; (2) three members, two collinear, no load → the third is zero. Where they DO and DO NOT apply (the Pratt's joints E and F under lesson 3.2's load qualify for neither — say so). Figure F5 (the rules panel).
7. **The determinacy census**: m + 3 = 2j (derivation from the count: 2j equations, m member forces + 3 support unknowns); < → mechanism/unstable, > → indeterminate. The triangle 3 + 3 = 6; the king post 5 + 3 = 8 = 2·4; the Pratt 9 + 3 = 12 = 2·6. Figure F4 (the joint-order decision diagram).
8. **Space trusses** (one honest paragraph): 3j equations, 6 support unknowns, m + 6 = 3j; the simple tripod: three symmetric legs at 60° from vertical carrying 900 N → each leg **600 N compression** (300/cos 60°).
9. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the starter triangle end to end; (b) the king post apex-only with the zero-force read; (c) the king post with both loads; (d) the tripod.
10. **Exam callout** (tone 'exam'): assume tension everywhere and let the sign speak; count unknowns before choosing a joint; never solve a joint with three unknowns; check the determinacy census first; the zero-force rules as time-savers (and when they don't apply).
11. **Quiz** (5 MCQs, key [2,3,1,0,2]) + **Exercises** (15, L1-L6, full Cengage step solutions; >= 3 solutions carry SVG figures — a joint FBD, the zero-force rule at B, the triangle closure).

**The exercise register (pinned answers; engine-verify each):** Ex1: the triangle with 900 N at C → R 450/450, F_AC = F_BC = −150√13 = −540.832691 C, F_AB = 300 T. Ex2: a joint with members along +x and +y and a 500 N load along (−3, −4)/5 → F_x-member = 300 T, F_y-member = 400 T. Ex3: the king post apex 1200 → the K01-K04 census. Ex4: the king post with 900 N at B only → R 450/450, AD = CD = −562.5 C, AB = BC = 337.5 T, BD = 900 T. Ex5: the king post apex 1500 → R 750/750, AD = CD = −937.5, AB = BC = 562.5 T, BD = 0. Ex6: the Pratt bridge full census (the S02 register: AB 600 T, BC 750 T, CD 750 T, EF 600 C, AE 1000 C, EB 800 T, BF 250 C, FC 1200 T, FD 1250 C with 600 at B, 1200 at C). Ex7: show that under Ex6's loads neither joint E (AE, EB, EF — none collinear) nor F (four members) qualifies for the zero-force rules. Ex8: the triangle with a 300 N (+x) load at C → R_A = (−300, −225), R_B = 225, F_AB = 150 T, F_AC = 75√13 = 270.416346 T, F_BC = −75√13 = −270.416346 C. Ex9: the right isoceles A(0,0) B(4,0) C(2,2), 800 N at C → R 400/400, F_AC = F_BC = −400√2 = −565.685425 C, F_AB = 400 T. Ex10: the overhang truss by joints (the O02 register: AB 675 C, BC 1350 C, CD 1350 C, EF 675 T, AE 1125 T, EB 900 C, BF 1125 T, FC 2700 C, FD 2250 T with 1800 at D). Ex11: the determinacy census — (9, 6) determinate, (13, 8) determinate, (11, 7) determinate, (10, 7) a mechanism (unstable), (12, 7) indeterminate degree 1. Ex12: the king post with 1200 at D, 600 at B AND 300 N (+x) at D → R_A = (−300, 700), R_C = 1100, AD = 875 C, DC = 1375 C, AB = BC = 825 T, BD = 600 T. Ex13: the tripod → 600 N C each. Ex14: the king post with 1200 at D and a 300 N (+x) load at the roller C → R_A = (−300, 600), R_C = 600, AD = DC = 750 C, AB = BC = 750 T, BD = 0. Ex15: the design read — the post never sees the apex load; with AD rated 1200 C the max apex load is 1200·1.6 = **1920 N**.

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 starter triangle, F2 king post apex-only with BD = 0, F3 king post with both loads, F4 joint-order diagram, F5 zero-force rules panel) + >= 3 solution figures. ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212, never a hyphen-minus before a digit); aria-labels; true-to-scale geometry computed from the joint coordinates; member arrows drawn in T/C colours with magnitudes; LABEL CLEARANCE: compute each label's text box from its coordinates and keep it off every stroke (the RUN 3 VLM round caught 9 label collisions — give labels between arrows real clearance). NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (5-8); `formula` cards (ΣFx = ΣFy = 0 at a joint; m + 3 = 2j; the zero-force rules); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks; >= 6,000 words; palette `const c31 = {...}` (the c11 values — ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2 #ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5), font `const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, helpers prefixed `mech3A`; export `export const lessonMech301: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`. The part defines c31 + f31 at its top (the assembler keeps it once).
**THE KATEX ESCAPE LAW (RUN 3's catch, BINDING):** in TS string literals EVERY TeX command is written double-backslashed — `\\Sigma F_x = 0`, `\\sqrt{13}`, `\\times` — a lone `\S`, `\v`, `\t` is a JS escape (vertical tab, tab) and produces live KaTeX errors. Before you finish, scan your part for lone backslash-letter sequences (regex `(?<!\\)\\[a-zA-Z]` excluding genuine `\uXXXX` escapes) and fix every hit.

## ENGINE LAW (verify-first)
`v-mech301.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy v-mech201.ts), then the ENGINE section (NO part import): write an EXACT plane-truss joint solver in TypeScript with rational arithmetic (numerator/denominator integer pairs — every member of the king post, Pratt and overhang has INTEGER length: the 3-4-5 family and the axis-aligned chords) and recompute EVERY pin: the starter triangle (by hand with √13: F_AC = −360.555128, F_AB = 200, the joint closures); the king post apex-only (R 600/600, AD = CD = −750, AB = BC = 450, BD = 0) and with +600 at B (900/900, −1125, 675, BD = 600); the determinacy census (m + 3 = 2j for the triangle, king post, Pratt); the zero-force rules' structural checks; the tripod (600 C); every exercise witness Ex1..Ex15 (the triangle rescales, the 900-at-B and 1500 cases, the Pratt census S02, the horizontal-load triangle, the isoceles, the overhang O02, the three-load king post, the 300-at-C king post, the 1920 design read); quiz-key self-check. Then `async function runPins()` (with `mod = await import('./part-mech301')`) auditing: identity fields exact; word floor >= 6,000; quiz key [2,3,1,0,2]; 15 exercises L1-L6 with full steps solutions; >= 4 body + >= 3 solution figures; terms + formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, no raw TeX outside math, headings plain, no `words` field, SVG text has no `$`, no hyphen-minus before a digit inside SVG text, NO lone backslash-letter TeX command in TS string literals outside `\uXXXX`). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-mech201.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
