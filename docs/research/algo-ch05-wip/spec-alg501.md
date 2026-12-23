# SPEC alg501 — seat 5.1 'Symbol Tables and the BST Claims' (algorithms ch.5)

You are ONE authoring agent for the LockIn Library. Write EXACTLY three files
(staged, one Write each, as each completes):
- `docs/research/algo-ch05-wip/part-alg51-a.ts` — `export const blocks51a: Block[]` (opening through the search-walk section)
- `docs/research/algo-ch05-wip/part-alg51-b.ts` — `export const blocks51b: Block[]` (the ordered-ops census + the lower-bound section + worked examples)
- `docs/research/algo-ch05-wip/part-alg51-c.ts` — `export const blocks51c: Block[]` (the exercise ladder + quiz)
Each part file starts with the single import line
`import type { Block } from '../../../../src/data/library/types'`.
Word floor: 7,000 counted words ACROSS THE THREE PARTS (write full paragraphs,
3-6 sentences each; never one-line filler).

## Lesson identity
- id `alg-symbol-tables-bst-claims`, lesson number '5.1', title 'Symbol Tables and the BST Claims'.
- Chapter frame: ch.5 'Searching: Structures as Machinery' of the ALGORITHMS
  book. The NO-DUPLICATION CONTRACT: the Data Structures sibling book owns the
  structures' engineering (deletion craft, AVL rotations, hash-table load-factor
  arithmetic); THIS book proves the algorithmic CLAIMS. Cross-reference it by
  name once ("the Data Structures shelf owns the deletion craft; here the
  claims are proved"). ch.1-4 of this book: the algorithm idea, the growth
  census, divide-and-conquer (binary search rode ch.3 as the minimal D&C case
  — seat 5.1 re-frames the HUNT as a symbol-table operation, never re-teaching
  the recurrence), the sorting census.

## Pinned register (engine-verified 77/77 — copy EXACTLY, never round differently)
- The witness key set (alphabetical): bash, cron, fork, grep, kill, nice, tar
  (seven CS-command keys). INSERT ORDER: fork, bash, kill, cron, nice, grep, tar.
- Tree built by that order — depth by key: fork 0; bash 1, kill 1; cron 2,
  nice 2, grep 2; tar 3. Parents: bash<-fork, kill<-fork, cron<-bash,
  nice<-kill, grep<-kill, tar<-nice. HEIGHT 3. Average successful depth 11/7
  (0 + 1 + 1 + 2 + 2 + 2 + 3 = 11; 11/7 = 1.571429).
- Unsuccessful hunt costs (comparisons until null): 'aaa' 2, 'dog' 3, 'heap' 3,
  'quark' 4, 'sed' 4, 'zoo' 4. MAX = 4 = height + 1. The decision-tree floor
  lg(n+1) = lg 8 = 3 — the tree meets the FLOOR on height and pays one extra
  comparison on the deepest unsuccessful walks.
- rank('grep') = 3 (keys smaller: bash, cron, fork); rank('kill') = 4.
  select(4) = 'grep' (1-indexed), select(7) = 'tar'. floor('heap') = 'grep',
  ceiling('heap') = 'kill'.
- Sorted-insert chain height = 6 = n − 1 (the worst-case witness).
- Comparison lower-bound table: n=7 -> ceil lg 8 = 3; n=15 -> ceil lg 16 = 4;
  n=63 -> ceil lg 64 = 6; n=1000 -> ceil lg 1001 = 10 (lg 1001 = 9.967226).
- Random-BST average depth frame: 2 ln n = 1.3863 lg n; at n = 1000 that is
  13.815511 (average successful depth 13.82 vs the worst-case floor 10 — the
  honest census: the average sits ABOVE the floor).
- Linear hunt for 'tar' on the sorted array costs 7 comparisons; the BST
  witness hunts it at depth 3 (tar: fork -> kill -> nice -> tar).

## Figure plan (BODY, 6 builders + 2 SOLUTION SVGs; name each function alg51XxxSvg)
1. `alg51ApiCensusSvg` — the symbol-table ADT census: a two-column panel listing
   get/put/contains + min/max/floor/ceiling/rank/select as chips, the unordered
   array side (O(n) hunts) vs the sorted-array side (O(lg n) hunts, O(n) puts)
   vs the BST side (the claims this lesson prices).
2. `alg51InsertionTreeSvg` — the witness tree built in the pinned order: nodes
   as discs (root 'fork' top), edges labeled with the comparison made; depth
   badges 0/1/2/3 on a side rail. Show ALL 7 nodes + the null leaves as small
   open squares (6 null leaves: bash.l, cron.l/r? NO — draw only the tree; mark
   the six null pointers as small hollow squares at the true null positions).
3. `alg51HuntLadderSvg` — two hunt lanes: successful hunt for 'tar'
   (fork -> kill -> nice -> tar, 3 discs lit) vs unsuccessful hunt for 'heap'
   (fork -> kill -> grep -> null square, 3 comparisons + the null).
4. `alg51RankWalkSvg` — the rank walk for 'grep': the tree with the left-subtree
   size counters carried during the walk (fork carries +0 because going left;
   kill carries +1 (its left subtree bash = 1 key) because going left... engine
   says rank(grep) = 3: the walk must show the accumulation 0 + (subtree under
   fork's left when going right = bash 1) + (kill's left = grep's left is empty,
   kill's own key 1) = 3. Draw the accumulator increments as chips.
5. `alg51ChainWorstSvg` — the sorted-insert chain: seven discs in one vertical
   run (bash -> cron -> fork -> grep -> kill -> nice -> tar), height 6 stamped,
   beside the witness tree silhouette (height 3) for the contrast.
6. `alg51LowerBoundChartSvg` — the ceil lg(n+1) floor at n = 7, 15, 63, 1000
   (bars: 3, 4, 6, 10) with the 2 ln n average-depth line overlaid at n = 1000
   (13.82), honest axis labels.
- SOLUTION SVGs (inside exercises): one for the floor/ceiling exercise (the
  gap walk for 'heap' showing floor 'grep' and ceiling 'kill' brackets), one
  for the select-walk exercise (the size-carry walk).
- EVERY figure: `<svg role="img" aria-label="...">` with a FULL-SENTENCE
  aria-label describing the reading; DLD slate palette ONLY (#1e293b #334155
  #64748b #94a3b8 #e2e8f0 #ffffff + accents #2563eb blue, #059669 green,
  #7c3aed violet, #dc2626 red-as-failure). NO other hexes. viewBox width
  860-1060, height 300-460. Fonts ui-sans-serif. Number badges >= 10.5 units
  on light discs with dark ink.
- HARD SVG LAW: escape every raw '<' inside SVG <text> as &lt; (labels like
  'bash < fork' MUST be written 'bash &lt; fork' — a raw '<' swallows the rest
  of the SVG). NO '^' carets in SVG text — Unicode superscripts only.
  HTML-escape nothing else.

## Block kinds you may use (the library's Block union)
para (text; inline math in $...$ pairs, e.g. $\\lg(n+1)$ — escape backslashes
in TS strings), heading, callout (tone: 'key' | 'warning' | 'note' — use the
exact tones the shelf uses: 'key', 'warning', 'note', 'honesty'), terms (term
+ def items, 4-6 terms), equation (latex + note — BARE LaTeX, NO $ wrappers,
prose inside \\text{}), derivation (title, steps[]), example (title, steps[],
answer), figure (caption + svg from a builder call), table (head, rows),
list, formula (name, latex, note), quiz (items: q, options[5], answer index,
explain >= 60 chars explaining WHY the right option wins and what each wrong
option confuses), exercises (sets: three sets L1/L2/L3, each exercise
{ q, solution: string[], answer }).

## Census
- Exercises: 12 = 4 L1 (recall/compute: rank/select reads, depth reads) +
  4 L2 (trace-and-count: hunt costs, insertion walk) + 4 L3 (bound-craft:
  the decision-tree argument, the average-vs-floor essay, the chain trade-off).
  Every solution 3-5 solution steps, each step a full sentence; every numeric
  claim from the pinned register.
- Quiz: 5 items, key **[0,1,2,4,3]** — arrange each item's five options so the
  CORRECT answer sits at exactly these indices (item 1 -> 0, item 2 -> 1,
  item 3 -> 2, item 4 -> 4, item 5 -> 3). Re-walk each explain letter
  (A/B/C/D/E) to match the final arrangement.
- Chapter continuity: open with the ch.3 callback (binary search priced the
  HUNT; the symbol table prices the whole CONTRACT), close with the forward
  pointer to 5.2 (the BST's worst case is the chain; the red-black tree buys
  the guarantee).

## Hard laws
- STUDY-NEVER-REPRODUCE absolute: the pinned registers and witness trees are
  OUR OWN engine output; never quote book prose.
- No streak/gamification language. No 'In this lesson we...' throat-clearing.
- Write part-a FIRST to disk, then part-b, then part-c (staged-seats law).
- No $ wrappers in equation/formula latex fields. Raw '<' escaped in SVG text.
- Return (as your final message) the three file paths + one-line summaries of
  the sections each part carries.
