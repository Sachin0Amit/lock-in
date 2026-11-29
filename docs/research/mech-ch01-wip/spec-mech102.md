# SPEC mech102 — lesson 1.2 "Force Vectors and Their Resultants" (ENG RUN 1, engineering-mechanics ch.1)

You are authoring agent mech102 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/mech-ch01-wip/v-mech102.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/mech-ch01-wip/part-mech102.ts` — the lesson object, >= 6,000 words (target 9,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution).

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-mech102.ts` ALL GREEN before any prose). Then `part-mech102.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch01-wip/v-mech102.ts`

## READ FIRST (in this order)
- `/home/z/my-project/lock-in/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/lock-in/docs/research/MECH_CH01_MASTER_PLAN.md` (arc + THE PIN REGISTER — every number below is engine-verified there, 68/68 GREEN)
- `/home/z/my-project/lock-in/src/data/library/types.ts`
- `/home/z/my-project/lock-in/docs/research/geo-ch02-wip/part-geo203.ts` + `v-geo203.ts` (exemplars — house voice, harness contract, palette/helper conventions)
- `/home/z/my-project/lock-in/docs/research/mech-ch01-wip/pin_check_mech101.py`

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Beer & Johnston 9e ch.2 'Statics of Particles' sections 2.2-2.8 + 2.12-2.14 (banked TOC): resultant of two forces; vectors; addition; resolution into components; rectangular components and unit vectors; addition by summing components; forces in space (rectangular components, direction cosines via two points). OUR OWN words throughout.
- Beer ch.3 sections 3.4-3.5 + 3.9-3.10 (the vector/scalar product register) — THE IDENTITIES FOLD lives here in OUR ch.1 (the pointer's artifact trim).
- Hibbeler 14e ch.2 register (banked + live web): force vectors, Cartesian vectors, position vectors, the dot/cross as working tools.
- Sibling cross-references: geometry (coordinate vectors), linear-algebra (PLANNED — forward reference only).

## LESSON OBJECT (pinned — verbatim)
- `id: 'mech-force-vectors-and-their-resultants'`, `number: '1.2'`, `title: 'Force Vectors and Their Resultants'`
- `concepts` (5-8): vector, resultant, parallelogram law, rectangular components, unit vector, direction cosines, dot product, cross product
- `prerequisites: ['mech-the-free-body-diagram-the-engineers-first-instrument']`
- `sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics']`
- quiz key PINNED: [2,0,3,1,2].

## CONTENT OUTLINE (pinned — EVERY number engine-verified in pin_check_mech101.py)
1. **Opening motivation**: one cable pulls north-east, another east — what single force replaces them? The resultant idea: many concurrent forces acting on a particle ⟷ ONE force with the same effect (Beer 2.5).
2. **Scalars and vectors**: force is a vector — magnitude + direction + point of application; notation ($\vec F$, magnitude $F$); the graphical addition rule (triangle/parallelogram construction).
3. **The parallelogram law and the resultant of two forces** (PINNED): P = 40 N, Q = 60 N, angle between = 60°: $R^2 = P^2 + Q^2 + 2PQ\cos\theta$ → R² = 7600 → R = √7600 = 20√19 = **87.177979 N**; the direction from P by the law of sines: α = asin(Q·sin60°/R) = **36.586776°**; the law-of-sines agreement check shown as the derivation. Derivation: the law-of-cosines resultant from the component sum.
4. **Resolution into components** (PINNED): the Pythagorean family census — (3,4,5), (5,12,13), (8,15,17), (7,24,25), (20,21,29), (9,40,41) — each verified; 300 N at the 3-4-5 angle → (240, 180) N EXACTLY; 400 N → (320, 240); 500 N → (400, 300); **the honest angle** 36.869898° (NOT 37° — the "3-4-5 ≈ 37" trap named as a trap); the 5-12-13: 260 N → (100, 240) N exactly, angle 67.380135°.
5. **Rectangular components and unit vectors** (Beer 2.7): $\vec F = F_x\vec i + F_y\vec j$; $F_x = F\cos\theta$, $F_y = F\sin\theta$; magnitude from components; direction from $\tan\theta$; the quadrant care (atan2 honesty).
6. **Addition by summing components** (PINNED — the lesson's signature worked chain): F1 = 500 N at the 3-4-5 angle (first quadrant) = (400, 300); F2 = 260 N at the mirrored 5-12-13 angle (x < 0) = (−100, 240); R = (300, 540); |R| = √381600 = 20√954 = **617.737835 N**; θ = **60.945396°**. Figure F2 (the two-force component diagram); the worked Illustration walks the whole chain.
7. **Forces in 3D** (Beer 2.12-2.14): rectangular components in space; the unit vector along a line AB: $\vec\lambda_{AB} = (B - A)/|B - A|$; force as magnitude × unit vector; direction cosines cos α, cos β, cos γ. PINNED witness: v = (2, 6, 9), |v| = 11, cos = (2/11, 6/11, 9/11), the identity cos²α + cos²β + cos²γ = (4+36+81)/121 = 1 EXACT; axis angles **79.524318° / 56.944269° / 35.096801°**. Figure F3 (the 3D axis cage). Derivation: the cos² identity from the magnitude formula.
8. **THE IDENTITIES FOLD** (the artifact-trim's cargo — a full section titled 'The Dot and Cross Products: the Working Identities'):
   - Dot product: $\vec a\cdot\vec b = |\vec a||\vec b|\cos\theta = a_xb_x + a_yb_y + a_zb_z$; properties (commutative, distributive, $\vec a\cdot\vec a = |\vec a|^2$, perpendicular ⟺ dot = 0). PINNED: a = (2,3,6) |a| = 7, b = (1,4,8) |b| = 9: a·b = 62; cos θ = 62/63; θ = **10.222179°**; perpendicular witness (4,1,−3)·(1,2,2) = 0. The engineering USE: the projection of a force along a direction (how much of the 700 N pull actually drives the sled).
   - Cross product: magnitude $|\vec a\times\vec b| = |\vec a||\vec b|\sin\theta$, right-hand rule, anticommutative ($\vec b\times\vec a = -\vec a\times\vec b$), $\vec a\times\vec a = 0$, parallel ⟺ cross = 0. PINNED: a×b = (0,−10,5); |a×b| = 5√5 = **11.180340** = |a||b|sinθ (the two identities AGREE — verify both ways in the worked chain); unit normal = (0,−2,1)/√5; the parallelogram AREA = |a×b|; parallel witness (3,6,9)×(1,2,3) = 0. Figure F4 (the right-hand/normal diagram).
9. **Exam callout** (tone 'exam'): components before angles; the exact-Pythagorean family as the fast path; direction cosines as the 3D receipt (the identity as the self-check); dot for projection, cross for moment-arm (forward door to ch.2's moments).
10. **Quiz** (5 MCQs, key [2,0,3,1,2]) + **Exercises** (15, L1-L6, full Cengage step solutions; >= 3 solutions carry SVG figures — the component diagram, the 3D cage, the right-hand read).

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 parallelogram construction, F2 component diagram, F3 3D axis cage, F4 cross-product normal) + >= 3 solution figures. ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212); aria-labels; captions teach. NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (5-8); `formula` cards (law of cosines resultant; Fx = F cosθ; unit vector λ = AB/|AB|; cos² identity; dot = |a||b|cosθ; cross magnitude/area); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks; >= 6,000 words; palette `const c11 = {...}`, font `const f11`, helpers prefixed `mech1B`; export `export const lessonMech102: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`.

## ENGINE LAW (verify-first)
`v-mech102.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy v-geo203.ts), then the ENGINE section (NO part import): recompute EVERY pin — the 40/60/60° resultant (R² = 7600, R = 87.177979, α = 36.586776); the component family (exact pairs); the 36.869898/67.380135 angles; the (400,300)+(−100,240) → (300,540) resultant (|R| = 617.737835, θ = 60.945396); the (2,6,9) direction-cosine census (identity exact, angles 79.524318/56.944269/35.096801); the dot census (62, 62/63, 10.222179, a·a = 49, the perpendicular witness); the cross census (a×b = (0,−10,5), 5√5 = 11.180340, the two-identity agreement, anticommutativity, a×a = 0, the parallel witness, the unit normal); the Pythagorean census (all six). Then `async function runPins()` (with `mod = await import('./part-mech102')`) auditing: identity fields exact; word floor >= 6,000; quiz key [2,0,3,1,2]; 15 exercises L1-L6 with full steps solutions; >= 4 body + >= 3 solution figures; terms + formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, no raw TeX outside math, headings plain, no `words` field, SVG text has no `$`). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-geo203.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
