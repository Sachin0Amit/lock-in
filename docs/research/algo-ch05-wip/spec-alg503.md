# SPEC alg503 — seat 5.3 'Augmenting Structures: Order Statistics and Intervals' (algorithms ch.5)

You are ONE authoring agent for the LockIn Library. Write EXACTLY three files
(staged, one Write each, as each completes):
- `docs/research/algo-ch05-wip/part-alg53-a.ts` — `export const blocks53a: Block[]` (the augmentation idea + order-statistic trees)
- `docs/research/algo-ch05-wip/part-alg53-b.ts` — `export const blocks53b: Block[]` (the select/rank walks + rotation-preservation + interval trees)
- `docs/research/algo-ch05-wip/part-alg53-c.ts` — `export const blocks53c: Block[]` (the exercise ladder + quiz)
Each part file starts with the single import line
`import type { Block } from '../../../../src/data/library/types'`.
Word floor: 7,000 counted words ACROSS THE THREE PARTS (full paragraphs,
3-6 sentences each).

## Lesson identity
- id `alg-augmenting-os-intervals`, lesson number '5.3', title 'Augmenting Structures: Order Statistics and Intervals'.
- Frame: seats 5.1-5.2 built the search machinery and its guarantee. Seat 5.3
  teaches the machinery to CARRY DATA: the augmentation principle (an extra
  field maintained under rotation in O(1)), worked twice — order-statistic
  trees (size augmentation: select/rank at O(lg n)) and interval trees
  (max-augmentation: overlap queries at O(lg n)). The red-black guarantee from
  5.2 is WHY the walks cost a logarithm.

## Pinned register (engine-verified 77/77 — copy EXACTLY)
- OS WITNESS REGISTER (insert order): 20, 8, 26, 3, 12, 23, 31 (seven keys).
  Tree shape: root 20; left subtree 8 (children 3 left, 12 right); right
  subtree 26 (children 23 left, 31 right).
- Subtree sizes: 20 -> 7 (root), 8 -> 3, 26 -> 3, and every leaf 3, 12, 23, 31
  -> 1. The full size map: {20: 7, 8: 3, 26: 3, 3: 1, 12: 1, 23: 1, 31: 1}.
- SELECT WALKS (1-indexed): select(4) = 20 — the root, because its left
  subtree carries size 3, so the 4th smallest is the root itself;
  select(2) = 8 (i=2 <= left size 3 -> into the left subtree; at 8:
  left size 1, i=2 > 1 -> right with i' = 2 - 1 - 1 = 0+1... the walk lands
  on 8); select(6) = 26. Give the walks step by step with the size carries:
  select(4): at 20, left size 3, i=4 = 3+1 -> ROOT. select(6): at 20, i=6 >
  3+1 -> right, i'=6-4=2; at 26, left size 1, i=2 > 1+... at 26: left size 1,
  i=2 > 1 -> not left; i == 1+1 = 2 == leftsize+1? left size 1 -> i=2 =
  1+1 -> ROOT of subtree = 26. select(2): at 20, i=2 <= 3 -> left; at 8,
  left size 1 (node 3), i=2 > 1 -> right with i'=2-1-1=0 -> i'=0?? CORRECT
  WALK: at 8, i=2, left size 1: i=2 > 1, so right with i' = 2 - (1) - 1 = 0
  is WRONG — the formula: i' = i - (leftsize + 1) = 2 - 2 = 0?? NO —
  select(2) = 8 ITSELF: at 8, i=2, left size 1 -> i == leftsize+1 = 2 ->
  ROOT of subtree = 8. State it that way: at 8 the left subtree carries 1
  (node 3), so i = 2 = 1 + 1 lands on 8 itself.
- RANK WALKS: rank(23) = 5 (walk: 23 < 20? no — 23 > 20: add left subtree of
  20 (3) + 1 (20) = 4, go right; 23 < 26: go left; at 23: add its left
  subtree (0) + 1 = 5). rank(12) = 3 (12 < 20: left; 12 > 8: add left of 8
  (1) + 1 (8) = 2, right; at 12: + left(0) + 1 = 3). rank(31) = 7.
- THE AUGMENTATION UNDER ROTATION: a left/right rotation re-derives ONLY the
  two touched nodes' sizes (the rotated child and the old parent) — O(1);
  everything above is untouched. Witness: rotating the witness root 20 right
  makes 8 the root; sizes re-derive: 8 -> 7, 20 -> 4 (its right subtree 26 = 3
  plus itself), 3 -> 1, 12 -> 1... state: after the rotation 8's size = 7 and
  20's size = 4, everyone else unchanged.
- INTERVAL WITNESS SET (six intervals, our own):
  [4,9], [1,6], [16,21], [8,12], [19,24], [11,15]. Low-key order: 1, 4, 8,
  11, 16, 19. Max high over all = 24.
- OVERLAP QUERIES (brute-forced exact):
  [7,10] -> {[4,9], [8,12]}
  [13,18] -> {[11,15], [16,21]}
  [5,5]   -> {[1,6], [4,9]}      (a point query: [1,6] and [4,9] contain 5)
  [22,26] -> {[19,24]}
- The interval-tree walk law: at a node, if the left subtree's max-high >=
  query low, descend left FIRST (an overlap may hide there); else go right.

## Figure plan (BODY, 6 builders + 2 SOLUTION SVGs; functions alg53XxxSvg)
1. `alg53AugmentIdeaSvg` — the augmentation principle as a before/after strip:
   a plain BST node (key + pointers) vs an augmented node (key + size field),
   the tag 'one extra integer, maintained O(1) under rotation'.
2. `alg53SizeTreeSvg` — the OS witness tree with every node's size field
   drawn (20:7, 8:3, 26:3, leaves :1) — the exact pinned shape.
3. `alg53SelectWalkSvg` — the select(4) walk: the tree with the walk path lit
   and the size-compare chips at each step (at 20: left size 3, i=4 = 3+1 ->
   stop). Also stamp the select(2) verdict chip.
4. `alg53RankWalkSvg` — the rank(23) walk: the accumulator increments drawn
   as chips along the path (0 + 3 + 1 at the root going right; +0 +1 at 23)
   = 5.
5. `alg53IntervalTreeSvg` — the interval tree on low keys with the
   max-high augmentation stamped at every node (root's subtree max 24) and
   the six intervals as horizontal bars in a small lane above (true to scale:
   lows 1..19, highs 6..24).
6. `alg53OverlapQuerySvg` — the [13,18] query: the tree walk (root low 8:
   left max-high 9 >= 13? no -> right; at 16: left max 15 >= 13 yes -> find
   [11,15]; then [16,21]) — OR draw the bar-lane version: the query window
   as a shaded vertical band over the six bars, hits [11,15] and [16,21]
   highlighted. Prefer the BAND version (simpler to read); keep the walk in
   prose.
- SOLUTION SVGs: one for the select-exercise (the size-carry walk with
  compare chips), one for the interval-exercise (the [7,10] band over the
  bars).
- HARD SVG LAW: raw '<' escaped as &lt; in SVG text; no '^' carets (Unicode
  superscripts only); DLD slate palette only (#1e293b #334155 #64748b #94a3b8
  #e2e8f0 #ffffff + #2563eb #059669 #7c3aed #dc2626-as-failure); every figure
  role="img" + full-sentence aria-label; viewBox 860-1060 wide; number badges
  >= 10.5 units.

## Block kinds (the library's Block union)
para (inline math $...$), heading, callout (tone 'key'|'warning'|'note'|
'honesty'), terms (augmentation, order-statistic tree, subtree size,
interval tree, max-high augmentation, overlap), equation (BARE latex, NO $
wrappers), derivation (title, steps[]), example (title, steps[], answer),
figure (caption + svg), table (head, rows), list, formula (name, latex,
note), quiz, exercises.

## Census
- Exercises: 12 = 4 L1 (size reads, select reads, max-high reads) + 4 L2
  (walk traces: select(6), rank(12), the [7,10] overlap walk) + 4 L3
  (the rotation-preservation argument, the augmentation-design essay — what
  field would you add to answer "how many keys in a range?", the
  interval-vs-BST cost census). Every solution 3-5 full-sentence steps.
- Quiz: 5 items, key **[0,2,3,1,4]** — correct answers at exactly these
  indices; re-walk each explain letter.
- Continuity: open on 5.2's guarantee (the logarithm is CONTRACTED); close
  with the forward pointer to 5.4 (trees buy O(lg n) comparisons; hashing
  attacks the comparison itself).

## Hard laws
- STUDY-NEVER-REPRODUCE absolute; our registers are our own.
- Staged writes: part-a, then b, then c.
- No $ wrappers in equation/formula latex. Raw '<' escaped in SVG text.
- Return the three file paths + one-line part summaries.
