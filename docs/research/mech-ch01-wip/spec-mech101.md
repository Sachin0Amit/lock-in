# SPEC mech101 — lesson 1.1 "The Free-Body Diagram: the Engineer's First Instrument" (ENG RUN 1, engineering-mechanics ch.1)

You are authoring agent mech101 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/mech-ch01-wip/v-mech101.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/mech-ch01-wip/part-mech101.ts` — the lesson object, >= 6,000 words (target 9,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution).

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-mech101.ts` ALL GREEN before any prose). Then `part-mech101.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch01-wip/v-mech101.ts`

## READ FIRST (in this order)
- `/home/z/my-project/lock-in/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/lock-in/src/data/library/types.ts`
- `/home/z/my-project/lock-in/docs/research/MECH_CH01_MASTER_PLAN.md` (arc + pin register + figure register)
- `/home/z/my-project/lock-in/docs/research/geo-ch02-wip/part-geo203.ts` + `v-geo203.ts` (exemplars — house voice, exact harness contract, palette/helper conventions)
- `/home/z/my-project/lock-in/docs/research/mech-ch01-wip/pin_check_mech101.py` (68/68 GREEN — re-derive the pins in TypeScript)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Beer & Johnston 9e ch.1 'Introduction' + 2.9-2.11 register (banked TOC in the master plan): what mechanics is; fundamental concepts; systems of units; the equilibrium idea and free-body diagrams. Re-state in OUR OWN words, never reproduce.
- Hibbeler 14e ch.1 register (banked): the idealizations (particle, rigid body), the units census, the problem-solving method.
- NPTEL IIT Madras arc: statics opens with FBDs — the drawing habit before the algebra.
- The library's sibling books: cross-reference forward (geometry's coordinate lessons; linear-algebra's vectors are PLANNED — say "the Mathematics shelf's linear algebra book carries the formal theory").

## LESSON OBJECT (pinned — verbatim)
- `id: 'mech-the-free-body-diagram-the-engineers-first-instrument'`, `number: '1.1'`, `title: 'The Free-Body Diagram: the Engineer's First Instrument'`
- `concepts` (5-8): free-body diagram, particle idealization, rigid body, newton, weight, tension, normal force, equilibrium
- `prerequisites: []` (the book's first lesson)
- `sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']`
- quiz key PINNED: [1,2,0,3,1] — every answer index points at the intended option; explanations say why the others fail.

## CONTENT OUTLINE (pinned)
1. **Opening motivation**: the engineer's first act is not computing but DRAWING — the crane, the bridge, the laptop charger cable all begin as a free-body sketch. What statics is (bodies at rest under forces) and why the drawing habit separates the engineer from the guesser.
2. **What mechanics is** (Beer 1.1 register, our words): mechanics = the science of forces and their effect on bodies; statics (rest/equilibrium) vs dynamics (motion); this book owns statics; the rigid-body assumption vs the particle idealization (a body whose size can be ignored for the problem at hand — the crane hook as a particle, the crane boom as a rigid body).
3. **The fundamental quantities and SI** (pinned): length, time, mass, force; the newton defined from Newton's 2nd law: $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$; the WEIGHT pins (engine-verified): g = 9.80665 m/s² standard; 1 kg → 9.80665 N; 10 kg → 98.0665 N; 75 kg → 735.49875 N; a 600 N load ↔ 61.182973 kg; 1 kgf = 9.80665 N (the engineering's old unit, named honestly).
4. **Newton's three laws** (the ground the FBD stands on): 1st — a particle stays at rest/constant velocity unless a resultant force acts (THE equilibrium condition); 2nd — $F = ma$; 3rd — action-reaction pairs are equal in magnitude, opposite in direction, and act on DIFFERENT bodies (the pair table: book presses table / table presses book).
5. **The four force species** (the FBD's vocabulary): weight (toward earth's centre, magnitude $mg$), tension (along a cable, pointing AWAY from the body), normal (perpendicular to a smooth contact surface), friction (along a rough surface, opposing the tendency to slide). Each with its arrow-rule.
6. **THE FREE-BODY DIAGRAM** (the lesson's signature craft): the five-step checklist — (i) isolate THE body; (ii) draw every APPLIED force as a labelled arrow; (iii) replace each support/contact by its force species; (iv) add axes and angles; (v) mark knowns and unknowns. The three classic mistakes: a missing force, an invented force, an arrow pointing the wrong way. Figures F1 (the particle census), F2 (the incline decomposition: normal + friction on the slope plane), F3 (the action-reaction pair on two bodies).
7. **Worked Illustrations** (>= 3, >= 4 steps each, Cengage chains): (a) the hanging lamp — weight 25 N, two slings, the full FBD census; (b) the 40 kg crate on a 30° smooth incline — the weight's incline components ($mg\sin 30° = 392.266$ N, $mg\cos 30° = 679.286$ N — compute exactly: 40·9.80665 = 392.266; ·cos30 = 392.266·0.866025 = 339.705? NO — the engine must recompute: W = 40·9.80665 = 392.266 N; W·sin30 = 196.133 N; W·cos30 = 339.705915 N — pin these EXACT values from the engine, never the prose's first guess); (c) the pulled sled — applied force, friction, normal, weight all in one FBD with the angle read.
8. **Exam callout** (tone 'exam'): draw the FBD BEFORE any algebra; count arrows against the checklist; name every unknown before solving; the 1 kgf ≈ 9.81 N conversion trap.
9. **Quiz** (5 MCQs, key [1,2,0,3,1]) + **Exercises** (15, L1-L6, full Cengage step solutions; >= 3 solutions carry SVG figures where they aid — the incline FBD, the sling diagram, the pair diagram).

## FIGURE PLAN (v9.2 amendments 10-11)
>= 3 body figures (F1/F2/F3 above) + >= 3 solution figures. ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212); aria-labels; every figure referenced by prose; captions teach. NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; definitions formal ("A body is said to be in equilibrium if ...") + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` block (5-8); `formula` cards (W = mg; N = kg·m/s²; the five-step checklist); >= 3 `example` blocks with >= 4 steps; >= 2 `derivation` blocks (W = mg from the 2nd law; ΣF = 0 as the equilibrium condition); >= 6,000 words; palette `const c11 = {...}` (copy the geo c31 shape, same vivid hexes), font `const f11`, helpers prefixed `mech1A`; export `export const lessonMech101: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`.

## ENGINE LAW (verify-first)
`v-mech101.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy v-geo203.ts), then the ENGINE section (NO part import): the weight pins (g exact; 1/10/75 kg → N; 600 N ↔ kg; kgf); the incline witness (W = 392.266, sin-component 196.133, cos-component 339.705915 — computed, not asserted); the lamp sling witness (25 N weight, two 45° slings → each 17.677670 N — engine-computed); a N3 pair table check; the unit census (N = kg·m/s²). Then `async function runPins()` (with `mod = await import('./part-mech101')`) auditing: identity fields exact; word floor >= 6,000; quiz key [1,2,0,3,1]; 15 exercises L1-L6 with full steps solutions; >= 3 body + >= 3 solution figures; terms + formula blocks; >= 3 examples with >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, no raw TeX outside math, headings plain, no `words` field, SVG text has no `$`). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-geo203.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
