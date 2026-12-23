# SPEC alg502 — seat 5.2 'Red-Black Trees: the Guarantees Proved' (algorithms ch.5)

You are ONE authoring agent for the LockIn Library. Write EXACTLY three files
(staged, one Write each, as each completes):
- `docs/research/algo-ch05-wip/part-alg52-a.ts` — `export const blocks52a: Block[]` (the problem + the color contract)
- `docs/research/algo-ch05-wip/part-alg52-b.ts` — `export const blocks52b: Block[]` (insertion fixup + the two rotation witnesses + the guarantee proof)
- `docs/research/algo-ch05-wip/part-alg52-c.ts` — `export const blocks52c: Block[]` (the exercise ladder + quiz)
Each part file starts with the single import line
`import type { Block } from '../../../../src/data/library/types'`.
Word floor: 7,000 counted words ACROSS THE THREE PARTS (full paragraphs,
3-6 sentences each).

## Lesson identity
- id `alg-red-black-guarantees`, lesson number '5.2', title 'Red-Black Trees: the Guarantees Proved'.
- Frame: seat 5.1 proved the BST claims and named the disease (the sorted-insert
  chain, height n − 1). Seat 5.2 is the CURE PROVED: red-black invariants as a
  height contract, insertion fixup priced on OUR registers, and the guarantee
  lemma (height <= 2 lg(n+1)) proved via black-height. The Data Structures
  sibling book explicitly DEFERS red-black to this book (its header: "red-black
  trees live there" = here); AVL is theirs — mention AVL once as the
  stricter-balance cousin and move on.

## Pinned register (engine-verified 77/77 — copy EXACTLY)
- MAIN WITNESS REGISTER (insert order): 23, 41, 8, 36, 55, 3, 47, 61, 14
  (nine keys, all distinct).
- Per-insert census (recolors, rotations) and tree state after each insert:
  23 -> (1, 0), h 1 bh 2 [root turns black]
  41 -> (0, 0), h 2 bh 2 [red child of black root]
  8  -> (0, 0), h 2 bh 2 [red child of black root]
  36 -> (3, 0), h 3 bh 3 [uncle 8 red -> recolor cascade x2, root re-blacked]
  55 -> (0, 0), h 3 bh 3
  3  -> (0, 0), h 3 bh 3
  47 -> (2, 0), h 4 bh 3 [uncle 36 black... the (2,0) is: uncle red path -> 2 recolors]
  61 -> (0, 0), h 4 bh 3
  14 -> (0, 0), h 4 bh 3
- TOTALS: 6 recolors, 0 rotations — the witness runs PURE RECOLOR (say so
  honestly; rotations then come from the mini-witnesses).
- FINAL TREE (in-order, key+color): 3R, 8B, 14R, 23B, 36B, 41R, 47R, 55B, 61R.
  Red nodes 5, black nodes 4. bh = 3, height 4 LEVELS (3 edges).
  Structure by parents: root 23B; left subtree 8B with children 3R (left) and
  14R (right); right subtree 41R with children 36B (left) and 55B (right);
  55B's children 47R (left) and 61R (right). Draw exactly this.
- ROTATION MINI-WITNESS (single rotation): insert [10, 5, 1] into an empty
  tree -> per-insert ops (1,0), (0,0), (1,1): the third insert meets a RED
  parent 5R with a BLACK uncle (NIL), the straight-line case -> recolor 5 to
  black, 10 to red, then ONE right rotation at 10. Final in-order: 1R, 5B, 10R
  (root 5B). bh 2, 2 levels.
- DOUBLE-ROTATION MINI-WITNESS: insert [10, 1, 5] -> ops (1,0), (0,0), (1,2):
  the third insert meets red parent 1R with black NIL uncle, the zigzag case
  -> ONE left rotation at 1, then ONE right rotation at 10 (plus the same two
  recolors). Final in-order: 1R, 5B, 10R (root 5B). bh 2, 2 levels.
- THE GUARANTEE TABLE: 2 lg(n+1) — n=7 -> 6 (perfect-BST floor ceil lg 8 = 3);
  n=15 -> 8 (floor 4); n=1023 -> 20 (floor 10). The guarantee NEVER exceeds
  double the perfect floor. bh >= h/2 on the witness: 3 >= 2.
- At n = 1,000,000: 2 lg(n+1) = 2 x 19.93 = 39.86 -> 39 edges max; the
  perfect floor ceil lg(1000001) = 20. (Use these exact numbers: lg 1000001 =
  19.931568, 2 x = 39.863137.)

## Figure plan (BODY, 6 builders + 2 SOLUTION SVGs; name functions alg52XxxSvg)
1. `alg52ColorContractSvg` — the five invariants as a panel: every node red or
   black; root black; every leaf (NIL) black; red nodes have black children;
   every root-to-NIL path carries the SAME black count — each invariant one
   chip row with a tiny inline glyph.
2. `alg52WitnessGrowthSvg` — the witness tree's growth in three frames:
   after 23+41+8 (root black, two red children), after 36 (the recolor
   cascade: show before/after colors), and the FINAL tree (the exact pinned
   shape with every node's color).
3. `alg52RecolorCascadeSvg` — the insert-36 cascade alone: the three-node
   family (41R parent, 36R child, 8R uncle, 23B grandparent) before and
   after the flip, arrows labeled 'flip x2, re-black the root'.
4. `alg52SingleRotationSvg` — the [10,5,1] straight-line case: before/after
   frames with the rotation arc drawn and the two recolors stamped.
5. `alg52DoubleRotationSvg` — the [10,1,5] zigzag case: the two rotation arcs
   in order (left at 1, right at 10), the same final in-order 1R 5B 10R.
6. `alg52GuaranteeChartSvg` — the 2 lg(n+1) ceiling vs the perfect floor
   ceil lg(n+1) at n = 7, 15, 1023, 1000000: paired bars (6/3, 8/4, 20/10,
   39.86/20) — the ceiling never doubles past the perfect shape.
- SOLUTION SVGs: one for the black-height exercise (count the blacks on three
  paths of the final witness tree), one for the case-classification exercise
  (a small decision strip: uncle red? -> recolor; straight line? -> single;
  zigzag? -> double).
- HARD SVG LAW: escape every raw '<' in SVG <text> as &lt;. No '^' carets —
  Unicode superscripts only. DLD slate palette only (#1e293b #334155 #64748b
  #94a3b8 #e2e8f0 #ffffff + #2563eb #059669 #7c3aed #dc2626-as-failure);
  red for RED nodes should be #dc2626-tinted fills with white ink, black
  nodes #1e293b fill with white ink — readable, dark-mode safe.
  Every figure: role="img" + full-sentence aria-label. viewBox 860-1060 wide.
  Number badges >= 10.5 units.

## Block kinds (the library's Block union)
para (inline math $...$ in text), heading, callout (tone 'key'|'warning'|'note'|
'honesty'), terms (4-6 terms: red-black property, black-height, rotation,
recolor cascade, uncle), equation (BARE LaTeX in latex, NO $ wrappers), 
derivation (title, steps[]), example (title, steps[], answer), figure
(caption + svg), table (head, rows), list, formula (name, latex, note), quiz,
exercises.

## THE GUARANTEE PROOF (derivation block; the seat's spine)
Derive black-height >= h/2 -> n >= 2^bh - 1 -> bh <= lg(n+1) -> h <= 2 lg(n+1),
in four derivation steps, each step a full sentence; then the witness check
(bh 3 -> n >= 7... the witness carries 9 nodes >= 2^3 - 1 = 7 — honest).

## Census
- Exercises: 12 = 4 L1 + 4 L2 + 4 L3 (L1: color-legality reads, bh counts;
  L2: insertion traces on the mini-witnesses, rotation counts; L3: the
  guarantee proof re-walk, the AVL-vs-RB trade-off essay, the all-black
  census). Every solution 3-5 full-sentence steps; every number pinned.
- Quiz: 5 items, key **[4,0,2,3,1]** — arrange options so the correct answers
  sit at exactly these indices; re-walk each explain letter.
- Continuity: open on 5.1's chain disease; close with the forward pointer to
  5.3 (the tree now carries a GUARANTEE; augmentation teaches it to carry DATA).

## Hard laws
- STUDY-NEVER-REPRODUCE absolute; our registers are our own.
- Staged writes: part-a first, then b, then c.
- No $ wrappers in equation/formula latex. Raw '<' escaped in SVG text.
- Return the three file paths + one-line part summaries.
