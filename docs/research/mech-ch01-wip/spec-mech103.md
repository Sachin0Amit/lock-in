# SPEC mech103 — lesson 1.3 "Equilibrium of a Particle: 2D and 3D" (ENG RUN 1, engineering-mechanics ch.1)

You are authoring agent mech103 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/mech-ch01-wip/v-mech103.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/mech-ch01-wip/part-mech103.ts` — the lesson object, >= 6,000 words (target 9,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution).

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-mech103.ts` ALL GREEN before any prose). Then `part-mech103.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch01-wip/v-mech103.ts`

## READ FIRST (in this order)
- `/home/z/my-project/lock-in/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/lock-in/docs/research/MECH_CH01_MASTER_PLAN.md` (arc + THE PIN REGISTER — every number below is engine-verified there, 68/68 GREEN)
- `/home/z/my-project/lock-in/docs/research/mech-ch01-wip/pin_check_mech101.py`
- `/home/z/my-project/lock-in/src/data/library/types.ts`
- `/home/z/my-project/lock-in/docs/research/geo-ch02-wip/part-geo203.ts` + `v-geo203.ts` (exemplars — house voice, harness contract, palette/helper conventions)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Beer & Johnston 9e ch.2 sections 2.9-2.11 + 2.15 (banked TOC): equilibrium of a particle; Newton's first law; free-body diagrams for particle problems; equilibrium in space. OUR OWN words throughout.
- Hibbeler 14e ch.3 register (banked + live web): the two-cable particle solves, the spring/cable/pulley support census.
- NPTEL IIT Madras arc: FBDs first, then the equilibrium equations.
- Sibling cross-reference: geometry's coordinate lessons (the vector components of 1.2 are the working tools here).

## LESSON OBJECT (pinned — verbatim)
- `id: 'mech-equilibrium-of-a-particle-2d-and-3d'`, `number: '1.3'`, `title: 'Equilibrium of a Particle: 2D and 3D'`
- `concepts` (5-8): equilibrium, free-body diagram, two-force member, force triangle, concurrent forces, spatial equilibrium, pulley, tension
- `prerequisites: ['mech-force-vectors-and-their-resultants']`
- `sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']`
- quiz key PINNED: [0,3,1,2,0].

## CONTENT OUTLINE (pinned — EVERY number engine-verified in pin_check_mech101.py)
1. **Opening motivation**: the 600 N chandelier hangs from two cables — what does each cable carry? Equilibrium is the engineer's home ground: most of the built world is at rest, and REST IS AN EQUATION.
2. **Equilibrium defined** (formal): a particle is in equilibrium if the resultant of ALL forces acting on it is zero — $\Sigma\vec F = 0$; Newton's 1st law as the physical reading (rest, or constant straight-line velocity); the 2D component equations $\Sigma F_x = 0$, $\Sigma F_y = 0$; 3D adds $\Sigma F_z = 0$. Derivation: the component equations from the vector sum.
3. **The FBD discipline applied** (1.1's checklist now pays): every support/contact replaced by its force species; unknown tensions named before any algebra; the two-force particle fact — a particle under EXACTLY two forces carries them EQUAL, OPPOSITE, and along the same line (structural derivation included).
4. **The exact 2D witness** (PINNED — the lesson's signature chain, exact arithmetic): a 600 N load hangs from cable A (direction (−3, 4), up-left) and cable B (direction (4, 3), up-right): T_A = 96·(−3, 4) = (−288, 384) → **|T_A| = 480 N**; T_B = 72·(4, 3) = (288, 216) → **|T_B| = 360 N**; check ΣFx = −288 + 288 = 0 and ΣFy = 384 + 216 − 600 = 0 EXACTLY (Fractions, no rounding anywhere). Figure F1 (the FBD with both cable directions); Figure F2 (the force triangle closing head-to-tail).
5. **The frictionless pulley law**: an ideal (frictionless, massless) pulley changes the rope's direction but NOT its tension — uniform along the rope; the honest caveat (real pulleys carry bearing friction — the idealization named).
6. **Equilibrium in three dimensions** (Beer 2.15): the three-equation system; the unit-vector machinery from 1.2 turns geometry into force components.
   - **The radical witness** (PINNED): W = 600 N down −z; T1 = a(1, 0, 2)/√5, T2 = a(0, 1, 2)/√5, T3 = c(−1, −1, 2)/√6: solving gives a = 100√5 = **223.606798 N** (T1 = T2), c = 100√6 = **244.948975 N**; the numeric equilibrium check (Σx = 0, Σz = 600 to machine precision). Figure F3 (the 3D cable cage).
   - **The integer witness** (PINNED — the honest-decimal read): T1 = p(2, 3, 6)/7, T2 = q(2, −3, 6)/7, T3 = r(−4, 3, 12)/13 balancing a 700 N load: p = **102.051282 N**, q = **306.153846 N**, r = 2275/6 = **375.416667 N** (sympy-exact fractions; all tensions positive; the lesson prints the honest 6-dp decimals and the exact fraction for r).
7. **The direction-cosine self-check**: cos²α + cos²β + cos²γ = 1 verified for EVERY witness direction — the receipt that the geometry was set up right (the identity as the exam-time sanity check).
8. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the exact 600 N two-cable solve end to end; (b) the radical 3D solve with the symmetric-axes insight (why T1 = T2 falls out); (c) the honest-decimal 3D solve with the full three-equation elimination.
9. **Exam callout** (tone 'exam'): write the component equations BEFORE substituting; exact rational components when the geometry allows (the (−3,4)/(4,3) family); the identity check as the self-audit; never round mid-chain (round once at the end — 480 and 360 are exact, the 3D decimales are honest to 6 dp).
10. **Quiz** (5 MCQs, key [0,3,1,2,0]) + **Exercises** (15, L1-L6, full Cengage step solutions; >= 3 solutions carry SVG figures — the FBD, the force triangle, the 3D cage).

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 2D FBD, F2 force triangle, F3 3D cage, F4 the closed-polygon read) + >= 3 solution figures. ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212); aria-labels; captions teach. NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (5-8); `formula` cards (ΣFx = ΣFy = ΣFz = 0; the two-force fact; λ = AB/|AB|; the cos² identity); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks; >= 6,000 words; palette `const c11 = {...}`, font `const f11`, helpers prefixed `mech1C`; export `export const lessonMech103: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`.

## ENGINE LAW (verify-first)
`v-mech103.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy v-geo203.ts), then the ENGINE section (NO part import): recompute EVERY pin — the exact 2D witness (T_A = (−288, 384), 480 N; T_B = (288, 216), 360 N; both sums exactly zero — verify with exact integer arithmetic, no floats); the force-triangle closure; the radical 3D witness (solve the 3-equation system; a = 100√5, c = 100√6; numeric equilibrium to 1e-9); the integer 3D witness (solve; p = 102.051282, q = 306.153846, r = 2275/6 = 375.416667; all positive; numeric equilibrium to 1e-9); the direction-cosine identity for every witness vector. Then `async function runPins()` (with `mod = await import('./part-mech103')`) auditing: identity fields exact; word floor >= 6,000; quiz key [0,3,1,2,0]; 15 exercises L1-L6 with full steps solutions; >= 4 body + >= 3 solution figures; terms + formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, no raw TeX outside math, headings plain, no `words` field, SVG text has no `$`). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-geo203.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
