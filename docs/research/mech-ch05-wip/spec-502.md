# spec-502 — seat 5.2 'Theorems of Pappus-Guldinus' (ENG RUN 8)

Deliverable: ONE TypeScript part file at `docs/research/mech-ch05-wip/part-mech502.ts` (exact path, no other file).

## Pattern files (READ BOTH FIRST)
- `docs/research/mech-ch04-wip/part-mech402.ts` — the structure exemplar (note its helper names carry the 42-stem; yours carry the 52-stem).
- `scripts/pin_check_mech5.py` — the pin engine; EVERY number rides its 167 GREEN pins; copy the printed 6-dp strings verbatim.

## Lesson identity
- id: `mech-pappus-guldinus-theorems`; number '5.2'; title 'Theorems of Pappus-Guldinus' (EXACT string).
- concepts (5-8): surface of revolution, body of revolution, theorem of Pappus (volume), theorem of Pappus (surface), centroid distance, torus, generation axis.
- prerequisites: ['mech-centroids-by-composite-parts'].
- sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'].

## The pinned witness register (5.2 — engine truth)
1. The TWO theorems stated clean: **T1 (surface): A = 2π·ȳ·L** — a plane curve L revolved about a non-cutting axis sweeps a surface; **T2 (volume): V = 2π·ȳ·A** — a plane area A revolved sweeps a volume; ȳ is the generating centroid's distance from the AXIS OF REVOLUTION. The axis-must-not-cut-the-curve law stated honestly (and what happens to the theorem when it does — the theorem fails, not the geometry).
2. W1 the torus (circle r = 50 revolved about an axis R = 120 from its centre): A_gen = πr² = 7853.981634; **V = 2π²Rr² = 5,921,762.639635 mm³**; **A = 4π²Rr = 236,870.505585 mm²** — both cross-checked against the classic closed forms.
3. W2 the cone (right triangle, axis-leg 120, radius-leg 90): V = 2π·(90/3)·(120·90/2) = **1,017,876.019763 mm³** — agrees with (1/3)πr²h EXACTLY (the classic formula as the Pappus special case; the centroid of the triangle rides at h/3 = 30 from the axis).
4. W3 the sphere (semicircle AREA r = 75 about its diameter): V = 2π·(4r/3π)·(πr²/2) = **1,767,145.867644 mm³** = (4/3)πr³; and the semicircular ARC: A = 2π·(2r/π)·(πr) = **70,685.834706 mm²** = 4πr² — the sphere as Pappus's showcase: the theorems RE-DERIVE the two classic formulas from centroids alone.
5. W4 the bowl (quarter-circle area r = 40, corner on the vertical axis): V = **134,041.286553 mm³** = 2πr³/3.
6. W5 the machine part (cylinder r = 30, h = 80 + cone nozzle r = 30, h = 45): V_cyl = **226,194.671058**, V_noz = **42,411.500823**, total **268,606.171881 mm³** (the composite-body register: Pappus per part, summed).
7. W6 hemisphere shell (arc r = 120): A = **90,477.868423 mm²** = 2πr².
8. Exercises ride: E1 torus R = 90, r = 25: V = **1,110,330.495123 mm³**. Invent the rest from the same register (a cone-nozzle tank, a hemisphere cap volume, a surface-of-revolution tank end-cap, a revolved-triangle flywheel rim) with engine-consistent arithmetic.

## Structure contract
- `import type { Lesson } from '../../../src/data/library/types'`.
- DLD slate palette const c52 (SAME 13 hexes as spec-501's c51 — copy them; no other hex anywhere; no warm hexes).
- Helper family with the 52-stem (mech5BSvg/mech5BTxt/…).
- Sections: openingBlocks, sec1..sec6Blocks, termsBlocks, formulaBlocks, quizBlocks, exerciseBlocks.
- 8 SVG figures (6 body + 2 solution): the generation diagram (curve + axis + shaded sweep), the torus generation, the triangle→cone generation, the semicircle→sphere, the machine part split, the hemisphere arc. True-to-scale, aria-labels caret-free, Unicode superscripts (mm³, mm², πr²). P17 law (badges ≥ 10.5 dark-on-light, ring carries colour; pills ≥ 9.5 computed width; no self-halo).
- quizBlocks: 5 items, key **[3, 1, 0, 2, 2]**, explains ≥ 60 chars.
- exerciseBlocks: 14 exercises, levels L1-L6 (3/3/3/2/2/1), full 'Sol.' chain solutions, 2 with solution figures.
- termsBlocks: 8-10 pairs (surface of revolution, body of revolution, generating curve, axis of revolution, Pappus theorem surface/volume, the no-cutting law, torus). formulaBlocks: 4-6 cards (A = 2πȳL, V = 2πȳA, the torus pair, the sphere pair).
- STAGED SAVES: (1) helpers + figures + openingBlocks; (2) sec1-sec6 prose (2-4 paragraphs per section, the honest voice); (3) terms + formula + quiz + exercises + export. Save after each stage.
- Counted-words floor ≥ 6,000. Superscript law: Unicode only in plain text, carets only in $...$. House voice of chs 1-4.
- Return: file path + 12-line summary.

Working window: ~25 minutes. Write early, write often.
