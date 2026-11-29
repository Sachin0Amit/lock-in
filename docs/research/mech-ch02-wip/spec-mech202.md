# SPEC mech202 — lesson 2.2 "Distributed Loads and Their Resultants" (ENG RUN 3, engineering-mechanics ch.2)

You are authoring agent mech202 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/mech-ch02-wip/v-mech202.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/mech-ch02-wip/part-mech202.ts` — the lesson object, >= 6,000 words (target 9,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution).

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-mech202.ts` ALL GREEN before any prose). Then `part-mech202.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch02-wip/v-mech202.ts`

## READ FIRST (in this order)
- `/home/z/my-project/lock-in/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/lock-in/docs/research/MECH_CH02_MASTER_PLAN.md` (arc + THE PIN REGISTER — every number below is engine-verified there, 96/96 GREEN)
- `/home/z/my-project/lock-in/docs/research/mech-ch02-wip/pin_check_mech201.py`
- `/home/z/my-project/lock-in/src/data/library/types.ts`
- `/home/z/my-project/lock-in/docs/research/mech-ch01-wip/part-mech103.ts` + `v-mech103.ts` (exemplars — house voice, harness contract, palette/helper conventions)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Beer & Johnston 9e ch.5 sections 5.2-5.6 + 5.8 (section register re-verified live at catdir.loc.gov): centre of gravity of a 2D body; centroids of areas and lines; first moments; composite plates and wires; determination of centroids by integration; DISTRIBUTED LOADS ON BEAMS (5.8 — the section this lesson grows from). OUR OWN words throughout.
- Hibbeler 14e ch.4's closing sections (banked + live web): distributed loads reduced to a single resultant and its position — the integration ∫w dx and ∫x w dx machinery.
- NPTEL IIT Madras NOC (K. Ramesh), week 3 'Beams I-IV': the load-intensity register and beam reactions.
- Sibling cross-references: engineering-mechanics 2.1 IS BEING WRITTEN IN PARALLEL (its moments + equilibrium machinery is the prerequisite — cite `mech-moments-couples-and-their-algebra` in prerequisites); the geometry book's area/centroid lessons; the honest forward pointer to strength-of-materials (shear/bending needs the load per unit length kept as a function — say why the resultant trick stops working there).

## LESSON OBJECT (pinned — verbatim)
- `id: 'mech-distributed-loads-and-their-resultants'`, `number: '2.2'`, `title: 'Distributed Loads and Their Resultants'`
- `concepts` (5-8): distributed load, load intensity, resultant, centroid of the load diagram, triangular load, trapezoidal load, line of action, equivalent system
- `prerequisites: ['mech-moments-couples-and-their-algebra']`
- `sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']`
- quiz key PINNED: [1,0,2,3,1].

## CONTENT OUTLINE (pinned — EVERY number engine-verified in pin_check_mech201.py)
1. **Opening motivation**: no real load is a point — snow on a roof, sand on a floor slab, wind on a wall. The engineer's first move: replace the spread by ONE resultant force through the right line of action, then reuse ch.1 + 2.1's whole equilibrium machine unchanged.
2. **Load intensity and the resultant** (formal): w(x) in N/m; the resultant R = ∫w dx (the AREA of the load diagram); the line of action through the diagram's centroid: x̄ = ∫x w dx / ∫w dx. Derivation: moments about the left end — each strip w(x)dx contributes x·w(x)dx; the resultant must contribute x̄·R the same total (Varignon from 2.1 doing the work). The rigidity caveat stated honestly: the replacement is exact for EXTERNAL reactions of a rigid body, false for internal effects (Strength of Materials keeps w(x); forward cross-reference). Figure F1 (the load-intensity concept: strip, area, centroid arrow).
3. **The standard shapes table + receipts** (each derived by exact integration, each with the Fraction receipt): rectangular w₀ over L → R = w₀L at L/2 (witness 800 N/m over 6 m → **4800 N at 3 m**, ↔ 489.463782 kg at g = 9.80665); triangular peak w₀ → R = w₀L/2, centroid L/3 from the PEAK (2L/3 from zero): witness 900 over 6 → **2700 N**, 4 m from the peak, 2 m from the zero end (exact ∫ receipts w₀L/2 and L/3); parabolic w = w₀(1 − x²/L²) → R = 2w₀L/3, x̄ = 3L/8 from the peak: witness 2400 over 4 → **6400 N at 1.5 m**; the spandrel law y = kxⁿ → A = bh/(n+1), x̄ = (n+1)b/(n+2) from the zero end (derivation by the same two integrals). Figure F2 (the standard-shapes panel).
4. **The signature beam** (the lesson's centerpiece, exact integers): 8 m span, pin A at 0, roller B at 8; uniform 600 N/m on [0, 4] (R₁ = 2400 N at 2 m) + triangular rising 0 → 1200 N/m on [4, 8] (R₂ = 2400 N at 4 + 4/3 = 16/3 m). ΣM_A: R_B·8 = 2400·2 + 2400·16/3 = 4800 + 12800 = 17600 → **R_B = 2200 N**; ΣFy: **R_A = 2600 N**; the ΣM_B cross-check 2600·8 = 2400·6 + 2400·8/3 = 20800. Figure F3 (the signature beam with both blocks, their resultants and the reactions).
5. **The cantilever family**: triangular 0 at the wall → 1200 N/m at the tip over 3 m: R = 1800 N at 2 m from the wall (1 m from the tip); fixed-end moment M_A = 1800·2 = **3600 N·m**. Uniform + applied couple: 500 N/m over 4 m with a 600 N·m CCW couple at midspan: R = 2000 N at 2 m; M_A = 2000·2 + 600 = **4600 N·m** (the couple rides through unchanged — couples are free vectors, 2.1's law cashing in). Figure F4 (the cantilever triangle).
6. **Trapezoids and the double split**: 750 → 300 N/m over 5 m. Split 1: rectangle 300×5 = 1500 N at 2.5 m + triangle 450 over 5 = 1125 N at 5/3 from the steep end → total **2625 N**, x̄ = (1500·2.5 + 1125·5/3)/2625 = 5625/2625 = **15/7 m from the steep end** (and 20/7 from the shallow end). Split 2 (two triangles): peak-750 triangle 1875 N at 5/3 + peak-300 triangle 750 N at 10/3 → 2625 N, (1875·5/3 + 750·10/3)/2625 = 15/7 — the two splits AGREE. The trapezoid centroid formula x̄ = L(w_a + 2w_b)/(3(w_a + w_b)) from the w_a end, derived and checked against both splits. Figure F5 (the double split).
7. **Simply supported beams under distributed loads** (the exam register): triangle over the full span 0 → 1200 over 6 m, peak at the pin: R = 3600 N at 2 m from the peak → R_B = 3600·2/6 = **1200 N**, R_A = **2400 N** (ΣM_B receipt 2400·6 = 3600·4 = 14400); the classic asymmetric split R_A = wL/3, R_B = wL/6 named as the memorable result. Trapezoid beam 750 → 300 over 5 m steep end on the pin: R = 2625 N at 15/7 → R_B = 2625·(15/7)/5 = **1125 N**, R_A = **1500 N**. Partial-span uniform: 450 N/m from x = 1 to 4 on a 6 m beam: R = 1350 N at 2.5 m → R_B = 1350·2.5/6 = **562.5 N**, R_A = **787.5 N**.
8. **Composite loads and superposition**: uniform 300 over [0, 4] + triangle 0@4 → 600@6 on a 6 m beam: R₁ = 1200 N at 2, R₂ = 600 N at 16/3 → R = 1800 N; R_B = (1200·2 + 600·16/3)/6 = 5600/6 = **933.333333 N**, R_A = **866.666667 N**. Superposition law: uniform 300 + triangle 0 → 300 over 6 m = trapezoid 300 → 600: uniform gives 900/900, triangle gives 600/300 → totals R_A = **1500 N**, R_B = **1200 N**; the trapezoid read confirms (x̄ = 8/3 from the steep end; both splits agree at 8/3).
9. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the signature beam end to end with the cross-check; (b) the parabolic cantilever: w₀ = 2400 at the wall over 4 m → R = 6400 N at 1.5 m, M_A = 6400·1.5 = **9600 N·m**; (c) the inverse design: what triangular load on a 4 m cantilever (peak at the wall) gives M_A = 3600 N·m? w₀ = 6M/L² = 6·3600/16 = **1350 N/m** (R = 2700 N at 4/3 m; receipt 2700·4/3 = 3600); (d) the double-split trapezoid both ways.
10. **Exam callout** (tone 'exam'): memorize ONLY rectangle + triangle (everything else splits into them); the peak-end vs zero-end centroid trap (L/3 from the PEAK — the single most common error); check by ΣM about the OTHER support; the rigidity caveat (the resultant trick is for REACTIONS, not internal shear).
11. **Quiz** (5 MCQs, key [1,0,2,3,1]) + **Exercises** (15, L1-L6, full Cengage step solutions; >= 3 solutions carry SVG figures — the mixed-beam replacement FBD, the parabolic spandrel, the trapezoid split, the cantilever+couple).

**The exercise register (pinned answers; engine-verify each):** Ex1: uniform 800 over 6 → 4800 N at 3 m. Ex2: triangular 900 over 6 → 2700 N, 2 m from the zero end. Ex3: parabolic 2400 over 4 → 6400 N at 1.5 m from the peak. Ex4: trapezoid 750→300 over 5 → 2625 N at 15/7 m from the steep end (both splits). Ex5: uniform 500 over 4 → 2000 N at 2 m. Ex6: the signature beam → R_A = 2600 N, R_B = 2200 N. Ex7: cantilever triangle → R = 1800 N at 2 m, M_A = 3600 N·m. Ex8: cantilever uniform + couple → M_A = 4600 N·m. Ex9: triangle-full-span → R_B = 1200 N, R_A = 2400 N. Ex10: trapezoid beam → R_B = 1125 N, R_A = 1500 N. Ex11: partial uniform → R_B = 562.5 N, R_A = 787.5 N. Ex12: parabolic cantilever → M_A = 9600 N·m. Ex13: composite → R_B = 933.333333 N, R_A = 866.666667 N. Ex14: inverse design → w₀ = 1350 N/m (R = 2700 N at 4/3 m). Ex15: superposition → R_A = 1500 N, R_B = 1200 N (trapezoid check at 8/3).

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 load-intensity concept, F2 standard-shapes panel, F3 the signature beam, F4 the cantilever triangle, F5 the trapezoid double split) + >= 3 solution figures (the mixed-beam replacement FBD, the parabolic spandrel with the integration strip, the trapezoid split, the cantilever + couple). ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212, never a hyphen-minus before a digit); aria-labels; captions teach; true-to-scale geometry recomputed in code. NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (5-8); `formula` cards (R = ∫w dx; x̄ = ∫x w dx/∫w dx; the rectangle/triangle/parabola trio; the trapezoid centroid formula); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks; >= 6,000 words; palette `const c21 = {...}` (the SAME values as the exemplar's c11 — rich green ink #166534, lime #65a30d, teal #0d9488/#0f766e, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2 #ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5 — the assembler drops this byte-identical block from part-mech202, keeping the one from part-mech201), font `const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, helpers prefixed `mech2B`; export `export const lessonMech202: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`. CAUTION: part-mech202 must NOT reference any `mech2A*` helpers or `lessonMech201` — the part compiles standalone (palette + own helpers only).

## ENGINE LAW (verify-first)
`v-mech202.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy v-mech103.ts), then the ENGINE section (NO part import): recompute EVERY pin above with exact rational arithmetic where possible — the rectangle (4800 at 3; the kg receipt 489.463782); the triangle (2700; 4 m from peak / 2 m from zero; the exact ∫ receipts w₀L/2 and L/3 — use integer/rational arithmetic, e.g. numerator/denominator accumulators or scale to integers); the parabola (6400 at 1.5 = 3L/8; the spandrel law for n = 0, 1, 2); the signature beam (R₁ = 2400 at 2; R₂ = 2400 at 16/3; R_B = 2200; R_A = 2600; the ΣM_B cross-check 20800); the cantilever family (1800 at 2, M_A = 3600; 2000 at 2 + 600 → 4600); the trapezoid double split (both 2625 at 15/7; the centroid formula check; 20/7 from shallow); the simply supported register (1200/2400; 1125/1500; 562.5/787.5); the composite (933.333333/866.666667 — verify as exact fractions 2800/3 and 2600/3); the superposition (1500/1200 at 8/3); every exercise witness Ex1..Ex15 (including the inverse design w₀ = 1350 with the receipt 2700·4/3 = 3600); quiz-key self-check. Then `async function runPins()` (with `mod = await import('./part-mech202')`) auditing: identity fields exact; word floor >= 6,000; quiz key [1,0,2,3,1]; 15 exercises L1-L6 with full steps solutions; >= 4 body + >= 3 solution figures; terms + formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, no raw TeX outside math, headings plain, no `words` field, SVG text has no `$`, no hyphen-minus before a digit inside SVG text). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-mech103.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
