import type { Block } from '../../../src/data/library/types'

/* Seat 6.1 — “The Heap Property and Array Encoding”. Part B: the MIDDLE
   third — the hereditary maximum (theorem + derivation: the root must
   hold the strict maximum), the family audit of the arrival census against
   both dialects (Illustration 2 + the five-family table), the heap-is-not-
   sorted honesty, the min form and its riders (A03), the two-meanings
   warning, and the array encoding recited as the heap’s own arithmetic
   (A02: parent ⌊i/2⌋, children 2i and 2i + 1), the leaf band (A05), the
   height law ⌊log₂ 10⌋ = 3 (A04) and the level census 1/2/4/3 (A06). */

export const blocks61b: Block[] = [
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE HEREDITARY MAXIMUM — every subtree’s root is its subtree’s maximum',
    text: 'Take any node x of a max-heap and any descendant y below it. The path from x down to y is a chain of parent-child edges, and the law reads parent ≥ child on every one, so priority(x) ≥ … ≥ priority(y): the values cannot increase as you descend. Hence priority(x) ≥ priority(y) for every y in x’s subtree — the subtree’s root holds that subtree’s maximum, and every subtree of a max-heap is itself a max-heap. The whole-structure case is the one the waitlist lives by: the root holds the maximum of all ten.',
  },
  {
    kind: 'derivation',
    title: 'Why the root must hold the maximum',
    statement: 'In a max-heap with all priorities distinct — the ten-passenger census qualifies — the most urgent passenger cannot wait below the root: the law forces her to the top cell.',
    steps: [
      {
        label: 'Take any candidate below the root',
        formula: 'y \\ne root',
        explanation: 'Suppose, for contradiction, that the strict maximum sits at some node y other than the root, and let x be y’s parent — every node except the root has one.',
      },
      {
        label: 'Apply the law at the edge',
        formula: 'priority(x) \\ge priority(y)',
        explanation: 'The heap property reads parent ≥ child on the edge from x down to y, so y’s parent carries a score at least as large as y’s own.',
      },
      {
        label: 'Climb the ancestor chain',
        formula: 'priority(root) \\ge \\cdots \\ge priority(x) \\ge priority(y)',
        explanation: 'The same law holds on every edge up the chain from y to the root, and ≥ is transitive: every ancestor of y — the root included — is at least as urgent as y.',
      },
      {
        label: 'Conclude',
        formula: 'priority(root) \\ge priority(y)',
        explanation: 'So the root’s score is at least y’s — but y was supposed to be the strict maximum, with nothing at or above it. The contradiction leaves only one cell the strict maximum can occupy: the root itself.',
      },
    ],
    result: 'The root of a max-heap holds the maximum: Indrayani 96, the emergency, must sit at cell 1 in any heap-shaped seating of the ten — and once she is there, one read finds her.',
  },
  {
    kind: 'para',
    text: 'The law earns trust fastest by failing visibly, so audit the arrival census against it — family by family, parent against children, exactly the way an examination paper will ask you to audit a drawn array. The tree has five families, one per internal node: the passengers in cells 1 through 5, each with the children the arithmetic will shortly justify (cell i’s children at 2i and 2i + 1). The root family fails at once: Anaya 42 against Bhaskar 87 and Chinmay 19 — she covers Chinmay but not Bhaskar, and the law demands both. Bhaskar’s family passes cleanly: 87 against Divya 65 and Esha 8, both covered. Chinmay’s family fails the max form outright: 19 against Farid 53 and Gauri 74, both children outrank him. Divya’s family fails on the emergency: 65 covers Harsh 31 but not Indrayani 96. And Esha’s one-child family fails too: 8 against Jayant 26, the child outranks the parent. One family in five passes — and a heap needs all five.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Audit the arrival tree against the heap property',
    steps: [
      'Take the five internal cells in order — cell 1 Anaya 42, cell 2 Bhaskar 87, cell 3 Chinmay 19, cell 4 Divya 65, cell 5 Esha 8 — each checked against the children at cells 2i and 2i + 1.',
      'So, cell 1: Anaya 42 against Bhaskar 87 and Chinmay 19 — 42 ≥ 19 holds, but 42 ≥ 87 fails: the root family is broken on its left edge, the figure’s red cross.',
      'Now, cells 2 and 3: Bhaskar 87 against Divya 65 and Esha 8 — 87 ≥ 65 and 87 ≥ 8, both hold, the audit’s only clean pass; Chinmay 19 against Farid 53 and Gauri 74 — both fail, the family inverted.',
      'Check cells 4 and 5: Divya 65 against Harsh 31 and Indrayani 96 — 65 ≥ 31 holds, 65 ≥ 96 fails, the emergency outranks her parent-to-be; Esha 8 against her lone child Jayant 26 — 8 ≥ 26 fails.',
      'Hence the verdict: only Bhaskar’s family passes the max form, three of five families broken, and the arrival array is not a max-heap. It is no min-heap either — the min law holds under Chinmay (19 ≤ 53, 19 ≤ 74) and under Esha (8 ≤ 26) but fails at the root (42 ≤ 19 is false), under Bhaskar (87 ≤ 65 is false) and under Divya (65 ≤ 31 is false).',
    ],
    answer: 'Max form: 1 of 5 families passes (Bhaskar’s — 87 ≥ 65 and 87 ≥ 8); the arrival array fails the max-heap property at cells 1, 3, 4 and 5. Min form: 2 of 5 pass (Chinmay’s and Esha’s); it fails at cells 1, 2 and 4 — the array is neither heap.',
  },
  {
    kind: 'table',
    caption: 'The five families of the arrival tree audited against both dialects of the heap property — parent at cell i, children at 2i and 2i + 1, one row per internal node. The max column checks parent ≥ children; the min column checks parent ≤ children. Only Bhaskar’s family passes the max form; Chinmay’s and Esha’s pass the min form; neither form passes everywhere, so the arrival array is neither heap — the order law is exactly what the rest of the chapter installs.',
    head: ['Family (parent at i)', 'Parent', 'Children at 2i, 2i + 1', 'Max check (≥ children)', 'Min check (≤ children)'],
    rows: [
      ['i = 1', 'Anaya 42', 'Bhaskar 87 · Chinmay 19', '42 ≥ 19 ✓ · 42 ≥ 87 ✗ — fails', '42 ≤ 87 ✓ · 42 ≤ 19 ✗ — fails'],
      ['i = 2', 'Bhaskar 87', 'Divya 65 · Esha 8', '87 ≥ 65 ✓ · 87 ≥ 8 ✓ — passes', '87 ≤ 65 ✗ — fails'],
      ['i = 3', 'Chinmay 19', 'Farid 53 · Gauri 74', '19 ≥ 53 ✗ — fails', '19 ≤ 53 ✓ · 19 ≤ 74 ✓ — passes'],
      ['i = 4', 'Divya 65', 'Harsh 31 · Indrayani 96', '65 ≥ 31 ✓ · 65 ≥ 96 ✗ — fails', '65 ≤ 31 ✗ — fails'],
      ['i = 5', 'Esha 8', 'Jayant 26 (right child 11 unborn)', '8 ≥ 26 ✗ — fails', '8 ≤ 26 ✓ — passes'],
    ],
  },
  {
    kind: 'para',
    text: 'The audit teaches what the heap property is by showing what it is not. It is not sortedness. The heap constrains vertical pairs only — parent against child — and leaves every horizontal pair free: siblings, cousins, and any two nodes neither of which is the other’s ancestor may sit in either order. When lesson 6.2’s build rearranges this very census into a heap, the landing array will read [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — and cell 5 (Jayant 26) sits below cell 6 (Farid 53): an unsorted stretch in the middle of a perfectly good heap, and the heap does not care. Nor is a heap rare: read the same ten scores in descending order — 96, 87, 74, 65, 53, 42, 31, 26, 19, 8 — and every parent covers every child trivially, because every earlier cell outranks every later one; the descending array is a max-heap, just not the one the build lands on. Many seatings of the same ten are heaps. The build only needs to find one of them, and 6.2 will find it in seven swaps.',
  },
  {
    kind: 'para',
    text: 'The mirror deserves its own paragraph, because half the computing world lives in it. The **min form** flips one inequality: every node’s priority is at most its children’s, and the root holds the minimum. Nothing else changes — the shape is the same complete tree, the address is the same array arithmetic, the leaf band and the height law are identical; only the comparison turns over. Where the max form asks “who is most urgent?”, the min form asks “what is earliest?” or “what is nearest?” — and those are exactly the two questions the classic riders ask. An operating system scheduler that must run the earliest-deadline process first keeps its ready queue as a min-heap of deadlines; a shortest-path search that must always extend the nearest station of its frontier keeps that frontier as a min-heap of distances. Both riders belong to other books on this shelf — the Operating Systems book owns the ready queue, the Algorithms book owns the Dijkstra walk — and this book crosses the references without duplicating their subject. The machinery is the machinery of this chapter; only the sign of the comparison belongs to the rider.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'The max form — the monsoon waitlist: the desk serves the highest score first, so the root holds the most urgent passenger; this book’s standing dialect, and the one every figure in this lesson carries.',
      'The min form, deadlines — the Operating Systems book’s ready queue: the scheduler runs the earliest-deadline process first, so the root holds the earliest deadline.',
      'The min form, distances — the Algorithms book’s Dijkstra frontier: the search extends the nearest station first, so the root holds the smallest distance travelled so far.',
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Two meanings of the word “heap”',
    text: 'The word carries a warning the standard texts flag themselves. In data structures, a heap is this chapter’s complete tree with the parent-outranks-child law; but in memory management, “the heap” is the pool of dynamically allocated storage — the Java and Lisp usage — which has nothing to do with our structure beyond the syllable. The term was coined for the sorting structure and drifted; the collision survives in every systems course. When this book says heap, it means the tree: an order law on a complete array, never a region of memory.',
  },
  {
    kind: 'para',
    text: 'With the order law stated, the lesson returns to the address — because the heap’s speed lives there, not in the tree drawing. A heap drawn as a tree is easy to think with and slow to live in: every edge is a pointer to chase, and every kinship question is a walk. The array encoding of lesson 5.2 replaces the walk with arithmetic, and no structure profits from that replacement more than the heap does, because everything a heap ever does is climb or descend parent-child edges — the exact edges the encoding prices at one multiplication or one halving. This section recites the doorstep as the heap’s own law, then walks the census facts every examination asks for: the leaf band, the height, and the level packing of the ten.',
  },
  { kind: 'heading', text: 'The array encoding — kinship as arithmetic' },
  {
    kind: 'para',
    text: 'Recite the address. The complete tree’s nodes are the array’s cells: the root at cell 1, then level by level, left to right, so that a tree of $n$ nodes occupies exactly cells 1 through $n$ with no gap — and cell 0 stands unused, because the arithmetic prefers a root at 1. Kinship is then three formulas. The **parent** of the node at cell $i$ sits at cell $\\lfloor i/2 \\rfloor$. Its **children** sit at cells $2i$ and $2i + 1$ — the left child at the doubling, the right at the doubling plus one, so siblings land in adjacent cells by construction. A node is a leaf exactly when the doubling leaves the array: when $2i$ exceeds $n$, there is no child to point at, and the node is childless whatever its altitude. These three facts are not new — lesson 5.2 minted them as the complete tree’s address — but from this lesson on they are the heap’s navigation system, so the chapter wears them openly.',
  },
  {
    kind: 'formula',
    name: 'The heap’s address laws',
    latex: 'parent(i) = \\lfloor i/2 \\rfloor, \\quad left(i) = 2i, \\quad right(i) = 2i + 1',
    note: 'Node i’s parent sits at ⌊i/2⌋ and its children at 2i and 2i + 1 — on the ten-passenger array: node 4’s children at cells 8 and 9, node 9’s parent at cell 4, node 5’s parent at cell 2.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Walk the index arithmetic on the ten cells',
    steps: [
      'Take the ten cells and the two laws — parent at ⌊i/2⌋, children at 2i and 2i + 1 — and test them on the four cells the examination register loves: 4, 5, 9 and 10.',
      'So, node 4’s children: 2 · 4 = 8 and 2 · 4 + 1 = 9 — Harsh 31 and Indrayani 96 in adjacent cells, as the doubling always places siblings; and node 9’s parent: ⌊9/2⌋ = ⌊4.5⌋ = 4 — the halving confirms the doubling, since 9 = 2 · 4 + 1.',
      'Now, node 5: its parent is ⌊5/2⌋ = 2 (Bhaskar), its left child is 2 · 5 = 10 (Jayant, present) and its right child would be 2 · 5 + 1 = 11 — beyond n = 10, unborn; the left-to-right fill made visible as a missing cell.',
      'Check node 10: parent ⌊10/2⌋ = 5 — Jayant is Esha’s left child, the very child that made cell 10 the last leaf; and check the root: ⌊1/2⌋ = 0, the unused cell — the root has no parent, which is why cell 0 stands empty.',
      'Hence every kinship question on the ten — parent, child, sibling, leaf — is one multiplication, one halving, or one comparison against n: no pointers, no walk, the address IS the relationship.',
    ],
    answer: 'Node 4 → children at cells 8 and 9; node 9 → parent at cell 4; node 5 → parent at cell 2, left child at cell 10, right child unborn (11 > 10); node 10 → parent at cell 5; the root → no parent (⌊1/2⌋ = 0, the unused cell).',
  },
  {
    kind: 'figure',
    caption: 'The index-arithmetic plate: the ten cells with the kinship laws drawn on the array itself — blue carries node 4’s children at cells 8 and 9 (the doubling 2i and 2i + 1); violet carries node 9’s parent at cell 4 (⌊9/2⌋) and node 5’s parent at cell 2 (⌊5/2⌋); the dashed amber arrow marks node 5’s absent right child at the unborn cell 11, beyond n = 10. The leaf band is shaded — cells 6 through 10 hold the five leaves (Farid, Gauri, Harsh, Indrayani, Jayant), cells 1 through 5 the internal nodes — and the strip recites the address laws with the height ⌊log₂ 10⌋ = 3.',
    svg: ds61EncodingSvg(),
  },
  {
    kind: 'algorithm',
    title: 'The three address procedures — arithmetic, not pointers',
    lines: [
      { code: 'PARENT(i)', note: 'the parent’s cell — one halving, floored' },
      { code: '  return ⌊i/2⌋', note: 'on a binary machine, a one-place right shift' },
      { code: 'LEFT(i)', note: 'the left child’s cell — one doubling' },
      { code: '  return 2 · i', note: 'a one-place left shift in binary' },
      { code: 'RIGHT(i)', note: 'the right child’s cell — doubling, plus one' },
      { code: '  return 2 · i + 1', note: 'left shift, then set the low bit' },
    ],
    note: 'Three one-line procedures with no memory traffic: the heap’s entire navigation system. Every walk this chapter takes — up on insert, down on serve, bottom-up on build — is a sequence of these three calls, and each call is one machine instruction on a binary word.',
  },
  {
    kind: 'para',
    text: 'The first census the arithmetic pays for is the leaf band — the examination register’s favourite. Which cells hold leaves? Cell $i$ has a left child exactly when $2i \\le n$, so the cells with children are 1 through $\\lfloor n/2 \\rfloor$, and the childless cells — the leaves — are $\\lfloor n/2 \\rfloor + 1$ through $n$. On the ten-passenger array: $\\lfloor 10/2 \\rfloor = 5$, so cells 6 through 10 hold the five leaves (Farid, Gauri, Harsh, Indrayani, Jayant) and cells 1 through 5 hold the internal nodes (Anaya, Bhaskar, Chinmay, Divya, Esha). Read that honestly: the leaf band is not “the bottom level”. Farid and Gauri sit on level 2 of the drawing, but their children would land at cells 12 through 15, beyond $n$ — they are leaves by arithmetic, not by altitude. The band is about children, and children are about the doubling.',
  },
  {
    kind: 'formula',
    name: 'The leaf band',
    latex: '\\lfloor n/2 \\rfloor + 1, \\; \\ldots, \\; n',
    note: 'The leaves of an n-node heap occupy cells ⌊n/2⌋ + 1 through n: on the 10-list, cells 6 … 10 — Farid, Gauri, Harsh, Indrayani, Jayant — while cells 1 … 5 hold the five internal nodes, the five families the heap property is checked against.',
  },
  {
    kind: 'para',
    text: 'The second census is the height. A heap of $n$ nodes is a complete tree, so its storeys fill in order: level 0 holds 1 node, level 1 holds 2, level 2 holds 4, and level $k$ holds at most $2^k$. Ten passengers therefore fill levels 0, 1 and 2 completely — $1 + 2 + 4 = 7$ nodes — and the remaining 3 fill level 3’s berths from the left: 3 of 8 seats taken, Harsh, Indrayani and Jayant in that order, with the ghost berths 11 through 15 unborn. The height follows from the same arithmetic: $2^3 = 8 \\le 10 < 16 = 2^4$, so the deepest occupied storey is level 3 and the heap’s height is $\\lfloor \\log_2 10 \\rfloor = 3$ — the height law chapter 5 pinned for the complete tree, now the heap’s own. Three edges is the longest root-to-leaf walk on this data, and that small number, as the next lesson will show, is the ceiling on every repair the heap ever makes.',
  },
  {
    kind: 'equation',
    latex: '1 + 2 + 4 + 3 = 10, \\qquad \\lfloor \\log_2 10 \\rfloor = 3',
    note: 'The level census of the ten-passenger heap: levels 0 through 2 completely full (1 + 2 + 4 = 7 nodes), level 3 holding the remaining 3 of its 8 berths, filled left to right — and the height law that follows: 2³ = 8 ≤ 10 < 16 = 2⁴, so the bottom storey is level 3.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Take the leaf and level census of the ten-node tree',
    steps: [
      'Take the leaf-band law — leaves at ⌊n/2⌋ + 1 … n — and apply it to the 10-list: ⌊10/2⌋ + 1 = 6, so the leaves are cells 6 through 10: Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26.',
      'So, the internal nodes are the rest — cells 1 through 5: Anaya, Bhaskar, Chinmay, Divya, Esha — exactly the five families the heap-property audit walked, one family per internal cell.',
      'Now, the levels: level 0 holds 1 (Anaya), level 1 holds 2 (Bhaskar, Chinmay), level 2 holds 4 (Divya, Esha, Farid, Gauri) — 1 + 2 + 4 = 7, three storeys completely full.',
      'Check the bottom: level 3 offers 8 berths, and the remaining 3 passengers — Harsh, Indrayani, Jayant — fill the leftmost three (cells 8, 9, 10), left to right; the other five berths, cells 11 through 15, stand unborn.',
      'Hence the census closes: 7 + 3 = 10 nodes, height ⌊log₂ 10⌋ = 3 — the complete shape the array demands, and the shape every heap on this data must keep no matter how the passengers rearrange inside it.',
    ],
    answer: 'Leaves at cells 6-10 (Farid, Gauri, Harsh, Indrayani, Jayant); internal nodes at cells 1-5 (Anaya, Bhaskar, Chinmay, Divya, Esha); levels 0-2 full with 1 + 2 + 4 = 7 nodes; level 3 holding 3 of 8 berths left to right; height ⌊log₂ 10⌋ = 3.',
  },
  {
    kind: 'table',
    caption: 'The level census of the ten-passenger tree — each storey’s berth count, its fill from the arrival census, and the running total. Three storeys full, the fourth three-of-eight from the left: the complete shape, and the height ⌊log₂ 10⌋ = 3 that follows from it.',
    head: ['Level', 'Berths (at most)', 'Seated from the arrival census', 'Running total'],
    rows: [
      ['0', '1', '1 — Anaya 42', '1'],
      ['1', '2', '2 — Bhaskar 87, Chinmay 19', '1 + 2 = 3'],
      ['2', '4', '4 — Divya 65, Esha 8, Farid 53, Gauri 74', '3 + 4 = 7'],
      ['3', '8', '3 of 8 — Harsh 31, Indrayani 96, Jayant 26, left to right', '7 + 3 = 10'],
    ],
  },
  {
    kind: 'para',
    text: 'One more honesty before the pay-off. The array encoding is not the heap’s decoration; it is the heap’s economics. Every climb from child to parent is one halving $\\lfloor i/2 \\rfloor$; every descent to a child is one doubling; and the height law caps any root-to-leaf walk at $\\lfloor \\log_2 n \\rfloor$ edges — three, on this data. So when the heap repairs itself after a serve, it will walk at most three edges; when it seats a new passenger, at most three again. The tree drawing is where the law is easy to see; the array is where the law is cheap to run — and the next section runs it, by asking the one question this whole chapter was promised to answer: after the build, where does the emergency sit, and what does finding her cost?',
  },
]
