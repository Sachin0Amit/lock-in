# SEAT BRIEF — fchem 3.4 'Isotopes Counted' (export lessonFchem304, file part-fchem304.ts)

Output: `docs/research/fchem-ch03-wip/part-fchem304.ts`, export `lessonFchem304`.

## Identity (exact)
- id `fchem-isotopes-counted`, number `3.4`, title `Isotopes Counted`
- concepts: `['Atomic number and mass number', 'Isotopes', 'Isobars and isotones', 'Weighted-average atomic masses', 'The carbon-12 mole tie', 'Why the price list shows decimals']`
- objectives: run the Z/A/N census on real elements; explain why atomic masses carry decimals via honest weighted averages; tie isotope arithmetic back to the ch.2 mole ledger.
- prerequisites: `['fchem-model-ladder', 'fchem-mole-ledger']`
- sources: `['ncert-class9-atoms-molecules', 'ncert-class11-chem-u2']`

## Pinned numbers (EVERY one engine-checked; do not introduce others)
- Hydrogen's isotopes: protium 1p + 0n (A=1); deuterium 1p + 1n (A=2); tritium 1p + 2n (A=3).
- Chlorine school ladder: 35 × 0.75 + 37 × 0.25 = 35.5 exactly.
- Chlorine precise ladder: 34.96885 × 0.7576 + 36.96590 × 0.2424 = 35.45 (the printed 35.45; the school 35.5 and the precise 35.45 are both honest in their registers).
- Carbon: C-12 98.93% + C-13 1.07% ⇒ 12 × 0.9893 + 13.00335 × 0.0107 = 12.0107 ≈ 12.011 (the printed value).
- Oxygen: 15.9949 × 0.99757 + 16.9991 × 0.00038 + 17.9992 × 0.00205 = 15.9994 ≈ 16.00.
- Uranium-238: Z = 92, N = 146; C-14: 6p + 8n.
- Isobars: Ca-40 (Z=20, N=20) and Ar-40 (Z=18, N=22) — both A = 40.
- The mole tie: 1 mol of C-12 weighs exactly 12 g by definition; $6.022 \\times 10^{23}$ atoms (the ch.2 pin, now explained rather than used).

## Arc (write ~6,900 words)
1. Opening: the periodic table's price list shows decimals — this lesson makes the decimals honest.
2. Z, A, N: the census grammar; the gold pin from 3.1 reused (Z=79, A=197, N=118).
3. Isotopes: same Z, different N; hydrogen's three as the named family; C-12/C-13/C-14.
4. The weighted average: the chloride walk at school depth (75/25 → 35.5), then the precise ladder (exact isotope masses + true abundances → 35.45); both registers honest side by side.
5. More ladders: carbon to 12.011, oxygen to 16.00 — each walked, each closing.
6. Isobars and isotones: the sibling vocabulary with the Ca-40/Ar-40 pin; how the census distinguishes them.
7. The mole tie closed: C-12 as the definition's anchor; the ch.2 price list re-read as isotope data — the honesty sentence that chapters 2 and 3 now explain together.

## Figures (body SVG ≥ 3 + 1 raster; solution SVGs where they aid)
- RASTER (embed after the isotope-family paragraph): src `/figures/foundation-chemistry/fchem-3-4-isotopes.webp` — alt: three identical silver spheres in cut-away showing different inner bead rings; caption asserts structure only (never the counts).
- SVG (i) the isotope census panel: three rows for H-1/H-2/H-3 (p/n dot diagrams with counts).
- SVG (ii) the weighted-average map: the 75/25 chloride see-saw landing on 35.5, with the precise 35.45 beside it.
- SVG (iii) isobars panel: Ca-40 vs Ar-40 boxes showing Z/N/A arithmetic.
- Solution SVG candidates: the carbon 12.011 walk; the N=A−Z census ladder.
- Quiz key EXACT: `[2, 1, 0, 3, 2]`.
- Exercises L1/L3/L5 × 2, fully worked; answers from the pins.
