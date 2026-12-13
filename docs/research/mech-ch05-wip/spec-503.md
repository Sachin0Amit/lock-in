# spec-503 — seat 5.3 'Moments of Inertia and the Parallel-Axis Theorem' (ENG RUN 8)

Deliverable: ONE TypeScript part file at `docs/research/mech-ch05-wip/part-mech503.ts` (exact path, no other file).

## Pattern files (READ BOTH FIRST)
- `docs/research/mech-ch04-wip/part-mech401.ts` — the structure exemplar (helpers/sections/export shape).
- `scripts/pin_check_mech5.py` — the pin engine; every number rides its 167 GREEN pins; copy 6-dp strings verbatim.

## Lesson identity
- id: `mech-moments-of-inertia-parallel-axis`; number '5.3'; title 'Moments of Inertia and the Parallel-Axis Theorem' (EXACT string).
- concepts (5-8): second moment of area, moment of inertia, parallel-axis theorem, radius of gyration, polar moment of inertia, composite section, centroidal axis.
- prerequisites: ['mech-centroids-by-composite-parts', 'mech-moments-couples-and-their-algebra'].
- sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'].

## The pinned witness register (5.3 — engine truth)
1. R1 rectangle 120×180: Ix = bh³/12 = **58,320,000 mm⁴**; I_base = bh³/3 = **233,280,000 mm⁴**; the PA walk: I_base − I_c = A·d² = **174,960,000 mm⁴** with d = 90 (derive both by integration, then the parallel-axis identity as the bridge).
2. T1 the chapter T-section (5.1's shape: flange 200×30 on web 30×170, ȳ = 139.054054): flange I_base = b·tf³/12 + A_fl·185² = **205,800,000**; web I_base = 30·170³/3 = **49,130,000**; **Ix_base = 254,930,000 mm⁴ EXACT**. Centroidal part-sum: Ic_fl = 450,000; shift_fl = A_fl·(1700/37)² = **12,666,179.693207**; Ic_web = 12,282,500; shift_web = A_web·(2000/37)² = **14,901,387.874361**; **Ic_T = 40,300,067.568 mm⁴** — cross-route I_base − A·ȳ² agrees to 1e-9. THE CAUTION BOX: the shift term rides the CENTROID distance (185, not the flange's bottom edge 170) — the classic double-count, told as the engine's own catch.
3. Radii of gyration: k_base = √(Ix/A) = **151.547572 mm** (CORRECTED at RUN 9: the banked 151.547483 was a hand-round slip the engine’s relative tolerance let through; true 6dp); k_c = √(Ic/A) = **60.254765 mm** (the k² = I/A reading: the area's self-distance).
4. W2 circle r = 70: Ix = Iy = πr⁴/4 = **18,857,409.903173 mm⁴**; J = πr⁴/2 = **37,714,819.806345 mm⁴**; semicircle about the diameter = **9,428,704.951586 mm⁴**.
5. W3 quarter-circle r = 90 about the edge: πr⁴/16 = **12,882,493.375127**; A·x̄² = 4r⁴/9π = 29,160,000/π = **9,281,916.281119**; centroidal = **3,600,577.094007 mm⁴** (CORRECTED at RUN 9: true 6dp, the banked ...4008 was off 1e-6 in the last digit).
6. W4 the U-channel (5.1 E1's shape) Ix about the base = **47,520,000 mm⁴** exact. W5 the hollow box (160×120 outer, 120×80 inner): **17,920,000 mm⁴** exact (outer minus inner — the subtraction law).
7. E2 triangle 150×120: base **21,600,000**, centroidal **7,200,000**, PA closure A = 9000, d = 40 exact. E3 annulus R = 90, r = 50: **46,621,234.979273 mm⁴**. E4 the L-section (90×90, cut top-left 60×60): Ix_base = 810,000 + 7,020,000 = **7,830,000 mm⁴ exact** (grid-verified).
8. Invent the remaining exercises from the same register (a table's Ix by parts, the radius-of-gyration back-solve I = A k², an I-beam symmetric split, the polar moment of a shaft).

## Structure contract
- `import type { Lesson } from '../../../src/data/library/types'`.
- DLD slate palette const c53 (same 13 hexes; nothing else). Helper family with the 53-stem.
- Sections: openingBlocks, sec1..sec7Blocks, termsBlocks, formulaBlocks, quizBlocks, exerciseBlocks.
- 8 SVG figures (6 body + 2 solution): the rectangle integration strip, the PA bridge diagram (two axes, d marked), the T-section part-sum anatomy, the circle/polar, the quarter-circle shift, the hollow box subtraction. True-to-scale, aria-labels caret-free, mm⁴ as Unicode. P17 law.
- quizBlocks: 5 items, key **[1, 3, 2, 0, 3]**, explains ≥ 60 chars.
- exerciseBlocks: 13 exercises, levels L1-L6 (3/3/2/2/2/1), full 'Sol.' chain solutions, 2 with solution figures (the T-section anatomy and the box subtraction).
- termsBlocks: 8-10 pairs (second moment, radius of gyration, polar moment, parallel-axis theorem, centroidal axis, composite section). formulaBlocks: 6-8 cards (bh³/12, bh³/3, πr⁴/4, πr⁴/2, πr⁴/16, I = Ī + Ad², k² = I/A, the trapezoid/annulus).
- STAGED SAVES: (1) helpers + figures + openingBlocks; (2) sec1-sec7 prose; (3) terms + formula + quiz + exercises + export. Save after each stage.
- Counted-words floor ≥ 6,000. Superscript law (mm⁴ Unicode everywhere plain; carets only in $...$). House voice.
- Return: file path + 12-line summary.

Working window: ~25 minutes. Write early, write often.
