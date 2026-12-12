# spec-504 — seat 5.4 'Products of Inertia and Principal Axes' (ENG RUN 8)

Deliverable: ONE TypeScript part file at `docs/research/mech-ch05-wip/part-mech504.ts` (exact path, no other file).

## Pattern files (READ BOTH FIRST)
- `docs/research/mech-ch04-wip/part-mech404.ts` — the structure exemplar (the 44-stem helpers; yours carry the 54-stem).
- `scripts/pin_check_mech5.py` — the pin engine; every number rides its 167 GREEN pins; copy 6-dp strings verbatim.

## Lesson identity
- id: `mech-products-of-inertia-principal-axes`; number '5.4'; title 'Products of Inertia and Principal Axes' (EXACT string).
- concepts (5-8): product of inertia, symmetry law, principal axes, principal moments of inertia, Mohr's circle for inertia, rotation of axes, unequal-leg angle.
- prerequisites: ['mech-moments-of-inertia-parallel-axis', 'mech-centroids-by-composite-parts'].
- sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'].

## The pinned witness register (5.4 — engine truth)
1. P1 the product of inertia DEFINED: Ixy = ∫xy dA; the SYMMETRY LAW (an axis of symmetry forces Ixy = 0 — the centroidal axes of the rectangle); the product-PA identity **Ixy = Ixy_c + A·x̄·ȳ**. Rectangle 100×80 about corner axes: Ixy = b²h²/4 = **16,000,000 mm⁴** (derive by integration); closure 0 + 8000·50·40 = 16,000,000 exact.
2. W2 right triangle (legs 120 on x, 90 on y) about the corner axes: **Ixy = b²h²/24 = 4,860,000 mm⁴**; centroidal **−b²h²/72 = −1,620,000 mm⁴** (the SIGN flip told honestly); closure −1,620,000 + 5400·40·30 = 4,860,000 exact.
3. P3 quarter circle r = 90 about the corner axes: Ixy = r⁴/8 = **8,201,250 mm⁴**; centroidal = 8,201,250 − 29,160,000/π = **−1,080,666.281119 mm⁴**.
4. P6 the corner-axes rectangle (Ix_corner = **17,066,666.666667**, Iy_corner = **26,666,666.666667**, Ixy_corner = 16,000,000) rotated 30°: **Ix' = 5,610,260.206116, Iy' = 38,123,073.127218, Ixy' = 3,843,078.061835 mm⁴** — the rotation-of-axes formulas; the TWO INVARIANTS (sum fixed at 43,733,333.33; determinant fixed) as the check.
5. P7 principal axes about the corner: tan 2θ = −2Ixy/(Ix−Iy) = 32,000,000/9,600,000 = **10/3 exactly**; 2θ = **73.300757°**, **θ₁ = 36.650378°**; Imean = **21,866,666.666667**; R = √(4,800,000² + 16,000,000²) = **16,704,490.414257**; **Imax = 38,571,157.080923, Imin = 5,162,176.252410 mm⁴** — and the det invariant still holds at principal.
6. P8 Mohr's circle for inertia: centre Imean, radius R, the angle doubling (2θ on the circle); the 90°-doubling read: Ix'(45°) = Imean − Ixy = **5,866,666.666667 mm⁴**.
7. E1 unequal-leg composite (100×80 at the corner + 40×30 top-right, corner axes): Ixy = 16,000,000 + 1200·120·95 = **29,680,000 mm⁴ exact**; Ix = **27,986,666.666667**; Iy = **44,106,666.666667 mm⁴**. Invent the remaining exercises from the same register (a Z-section's symmetry read, the angle-section principal angle, a rotated 45° reading, the Mohr radius back-solve).

## Structure contract
- `import type { Lesson } from '../../../src/data/library/types'`.
- DLD slate palette const c54 (same 13 hexes; nothing else). Helper family with the 54-stem.
- Sections: openingBlocks, sec1..sec6Blocks, termsBlocks, formulaBlocks, quizBlocks, exerciseBlocks.
- 8 SVG figures (6 body + 2 solution): the Ixy definition sketch (shaded xy·dA quadrant), the symmetry law (mirror pairs cancelling), the triangle sign flip, the rotated axes diagram (θ, 2θ), the Mohr circle (true-to-scale: centre 21,866,666.67, R 16,704,490.41 — draw with the plotted points Ix/Iy/Ixy), the unequal-leg composite. Mohr's circle figure MUST be true to scale from the engine numbers. P17 law; aria-labels caret-free; mm⁴ Unicode.
- quizBlocks: 5 items, key **[0, 2, 3, 1, 3]**, explains ≥ 60 chars.
- exerciseBlocks: 13 exercises, levels L1-L6 (3/3/2/2/2/1), full 'Sol.' chain solutions, 2 with solution figures (the Mohr circle reading, the composite).
- termsBlocks: 8-10 pairs. formulaBlocks: 5-7 cards (Ixy definition, the rotation trio, tan 2θ, Imean ± R, the product-PA).
- STAGED SAVES: (1) helpers + figures + openingBlocks; (2) sec1-sec6 prose; (3) terms + formula + quiz + exercises + export. Save after each stage.
- Counted-words floor ≥ 6,000. Superscript law. House voice.
- Return: file path + 12-line summary.

Working window: ~25 minutes. Write early, write often.
