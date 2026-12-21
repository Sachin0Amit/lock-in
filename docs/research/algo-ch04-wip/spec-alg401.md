# SPEC alg401 — seat 4.1 'The Sorting Census and Its Bound' (algorithms ch.4)

Self-contained spec: everything below is the full brief. Write to
`docs/research/algo-ch04-wip/part-alg41-a.ts` (blocks 41a: opening through the
invariant section), `-b.ts` (blocks 41b: the decision-tree bound + worked
examples), `-c.ts` (blocks 41c: exercises + solutions). Parts are modules —
each carries its own verbatim copies of any helper builders it uses (the
module-scope law). Word floor 7,000 counted (countLessonWords, the engine the
verifier runs). **Every number below is engine-verified by
`pin_check_alg4.py` (88/88 GREEN, 2026-12-22) — copy them EXACTLY; never
invent or round differently.**

## Lesson identity
- id `alg-sorting-census-bound` (UNIQUE across the library — probe before bank)
- Chapter context: ch.1 priced the linear hunt, ch.2 the growth census, ch.3
  divide-and-conquer. ch.4 opens the SORTING census: the comparison model
  named (a census counts COMPARISONS between keys, not moves or seconds), the
  analysis warm-up (insertion sort, the sort every learner already owns), the
  inversion bridge (comparisons ≥ inversions, exactly), and the decision-tree
  lower bound that bounds EVERY comparison sort: lg(n!).
- The register for ALL walks: OUR OWN `[3, 1, 4, 1, 5, 9]` (the pi-prefix
  register — 6 keys, one duplicate, honest: the bound section states the
  lower bound is for DISTINCT keys and the census names where duplicates
  relax it). The distinct-key bound register: `{a, b, c, d}` (4 keys).

## Pinned register (copy exactly)
- Insertion on sorted [1..6]: 5 comparisons (n−1). Reversed: 15 = n(n−1)/2.
- Insertion on [3,1,4,1,5,9]: **7 comparisons**, result [1,1,3,4,5,9].
- Inversions of [3,1,4,1,5,9]: **3** (the pairs (3,1), (3,1), (4,1)).
- Census over ALL 720 permutations of 6 distinct keys: NO permutation has
  insertion comparisons < inversions (the invariant, brute-checked).
- lg(3!) = lg 6 ≈ 2.5850 → ⌈⌉ = 3; lg(4!) = lg 24 = **4.5850** → 5;
  lg(5!) = lg 120 = **6.9069** → 7; lg(12!) = **28.8355** → 29.
- Stirling: lg n! ≈ n lg n − n lg e + ½ lg(2πn); error < 1 bit at
  n = 10, 100, 1000 (engine-checked); lg(10!) = 21.7911;
  lg(1000!) = **8529.4 bits**.
- The honesty census: lg(10⁶!) ≈ **18,488,885** comparisons minimum vs
  10⁶ key touches for a counting sort — the model shift priced.
- The 3-key optimal sort: 3 comparisons (the tournament-walk witness:
  compare a:b, loser vs c, then the two survivors — draw it in prose).

## Figure plan (BODY, 4 builders + at least 2 solution SVGs)
1. `alg41ComparisonCensusSvg` — the comparison census: three lanes
   (sorted / pi-prefix / reversed) as cell rows with the comparison counts
   5 / 7 / 15 under them (the same lane-row style family as ch.2's
   sorted-vs-reversed lanes, viewBox ≈ 940-1060 wide).
2. `alg41InversionBridgeSvg` — the inversion bridge: the pi-prefix cells
   with the three inverted pairs ARC-ed (dashed arcs over/under the row),
   each arc labeled with the pair (3,1), (3,1), (4,1).
3. `alg41DecisionTree4Svg` — the 4-key decision tree of the OPTIMAL 5-comparison
   sort: root a:b, the branches, 24 leaves named in the caption (the full leaf
   row compressed to a census strip: '24 outcomes → depth ≥ lg 24 = 4.585 → 5').
   Draw the tree to depth 3 with the leaf-count census panel beside it —
   do NOT draw 24 literal leaves.
4. `alg41StirlingGapSvg` — lg(n!) exact vs the Stirling approximation:
   bar pairs or a two-line chart at n = 4, 5, 10, 100, 1000 (log-x bands),
   the exact/approx gap labeled '< 1 bit' — values from the pins.
- SOLUTION figures (in the exercises' solutions): one tree-panel for the
  3-key optimal sort exercise; one lane-strip for the inversions exercise.
- DLD palette only (#1e293b/#334155/#64748b/#94a3b8/#e2e8f0/#ffffff +
  the four semantic accents #2563eb/#059669/#7c3aed/#dc2626-as-failure-witness);
  NO other hexes. NO `^` carets in SVG text — Unicode superscripts only
  (amendment 15). Every figure: aria-label + referenced by prose. Numbering
  law: badges ≥ 10.5 units, dark ink on light discs (amendment 16).

## Census (blocks)
L1/L2/L3 exercise ladder: 4 + 4 + 4 = 12 exercises (L1 recall/compute,
L2 trace-and-count, L3 bound-craft). Quiz 5 items, key **[0,4,4,1,3]**
(probed FREE vs the live 14-tuple alg bank + the 1058-tuple library bank —
re-probe at assembly). Options arranged so the correct answers sit at the
pinned indices (the V-law: rearrange items at authoring time, re-walk the
explain letters).

## Hard laws (unchanged)
Teal/blue DLD only, no retired hexes; no `$` in rendered plain text (KaTeX
via $...$ inside RichText fields, double-backslash in TS strings); ids
stable; study-never-reproduce (CLRS ch.2/8 + Skiena + CMU notes inform
structure — every roster, register, exercise OUR OWN); write parts to disk
AS EACH COMPLETES (staged-seats law).
