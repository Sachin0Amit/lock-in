
// ---------------------------------------------------------------------------
// seat 53 part part-alg53-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.3 'Augmenting Structures:     */
/*  Order Statistics and Intervals' — part A: the augmentation         */
/*  principle named and priced (the subtree-local field, insertion     */
/*  bumps, the O(1) rotation law previewed), then the order-statistic  */
/*  tree built on the pinned witness 20, 8, 26, 3, 12, 23, 31 with     */
/*  the full size map {20: 7, 8: 3, 26: 3, leaves 1}. DLD slate        */
/*  palette, absolute coordinates, raw '<' escaped as &lt; in SVG.     */
/* ------------------------------------------------------------------ */

/* Body figure 1 — the augmentation principle as a before/after strip:
   a plain BST node (key + two pointers) beside an augmented node (key
   + size field + two pointers), with the one-line maintenance tag. */
function alg53AugmentIdeaSvg(): string {
  let art = ''
  // the plain node — three cells: left pointer, key, right pointer
  art += `<rect x="150" y="96" width="56" height="64" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>`
  art += `<rect x="206" y="96" width="76" height="64" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>`
  art += `<rect x="282" y="96" width="56" height="64" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>`
  art += `<text x="178" y="133" text-anchor="middle" font-size="13" font-weight="600" fill="#64748b">left</text>`
  art += `<text x="244" y="134" text-anchor="middle" font-size="17" font-weight="700" fill="#1e293b">20</text>`
  art += `<text x="310" y="133" text-anchor="middle" font-size="13" font-weight="600" fill="#64748b">right</text>`
  art += `<text x="244" y="184" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">a plain node: key + two child pointers</text>`
  art += `<text x="244" y="202" text-anchor="middle" font-size="11.5" fill="#64748b">it answers one question: is the key here?</text>`
  // the arrow between the two nodes
  art += `<line x1="368" y1="128" x2="556" y2="128" stroke="#7c3aed" stroke-width="1.8"/>`
  art += `<path d="M 551 122 L 562 128 L 551 134 Z" fill="#7c3aed"/>`
  art += `<text x="462" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">add one subtree summary</text>`
  // the augmented node — four cells: left, key, SIZE (blue), right
  art += `<rect x="580" y="96" width="56" height="64" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>`
  art += `<rect x="636" y="96" width="76" height="64" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>`
  art += `<rect x="712" y="96" width="92" height="64" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  art += `<rect x="804" y="96" width="56" height="64" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>`
  art += `<text x="608" y="133" text-anchor="middle" font-size="13" font-weight="600" fill="#64748b">left</text>`
  art += `<text x="674" y="134" text-anchor="middle" font-size="17" font-weight="700" fill="#1e293b">20</text>`
  art += `<text x="758" y="130" text-anchor="middle" font-size="14" font-weight="700" fill="#2563eb">size 7</text>`
  art += `<text x="758" y="148" text-anchor="middle" font-size="10.5" fill="#64748b">subtree count</text>`
  art += `<text x="832" y="133" text-anchor="middle" font-size="13" font-weight="600" fill="#64748b">right</text>`
  art += `<text x="718" y="184" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">the augmented node: the size rides beside the key</text>`
  art += `<text x="718" y="202" text-anchor="middle" font-size="11.5" fill="#64748b">it also knows how many nodes live at or below it</text>`
  // the recurrence and the maintenance tag
  art += `<text x="520" y="248" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">size(x) = size(left) + size(right) + 1,  with size(empty) = 0</text>`
  art += `<text x="520" y="286" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">one extra integer, maintained in O(1) under rotation — only the two moved nodes re-derive</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 320" role="img" aria-label="The augmentation principle as a before and after strip. On the left a plain search-tree node holds key 20 with two child pointers and answers only membership. An arrow labelled add one subtree summary leads to the augmented node on the right, which keeps key 20 and gains a blue size field reading 7, the count of nodes in its subtree. The recurrence size of x equals the size of the left subtree plus the size of the right subtree plus 1 appears below, and the violet tag states the maintenance law: one extra integer, maintained in constant time under rotation, with only the two moved nodes re-deriving." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE AUGMENTATION PRINCIPLE — one extra integer per node, re-derived where it moved</text>
  ${art}
</svg>`
}

/* Body figure 2 — the OS witness tree in its exact pinned shape with
   every node's size chip drawn: 20:7 at the root, 8:3 and 26:3 at the
   depth-1 subtrees, and 3, 12, 23, 31 each carrying 1. */
function alg53SizeTreeSvg(): string {
  const nodes: { k: number; x: number; y: number; s: number }[] = [
    { k: 20, x: 520, y: 96, s: 7 },
    { k: 8, x: 340, y: 222, s: 3 },
    { k: 26, x: 700, y: 222, s: 3 },
    { k: 3, x: 250, y: 348, s: 1 },
    { k: 12, x: 430, y: 348, s: 1 },
    { k: 23, x: 610, y: 348, s: 1 },
    { k: 31, x: 790, y: 348, s: 1 },
  ]
  const edges: [number, number][] = [[20, 8], [20, 26], [8, 3], [8, 12], [26, 23], [26, 31]]
  let art = ''
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.6"/>`
  }
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="27" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>`
    art += `<text x="${n.x}" y="${n.y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x - 32}" y="${n.y + 34}" width="64" height="24" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>`
    art += `<text x="${n.x}" y="${n.y + 50}" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">s = ${n.s}</text>`
  }
  art += `<text x="520" y="56" text-anchor="middle" font-size="11.5" fill="#334155">root size = 1 + 3 (left subtree) + 3 (right subtree) = 7 — the whole tree, counted at the root</text>`
  art += `<text x="520" y="424" text-anchor="middle" font-size="11.5" fill="#334155">every leaf carries 1 — a subtree of itself alone; 8 and 26 each root three nodes (themselves plus two leaves)</text>`
  art += `<text x="520" y="456" text-anchor="middle" font-size="11.5" fill="#64748b">shape: root 20; 8 with children 3 and 12; 26 with children 23 and 31 — the plain BST on insert order 20, 8, 26, 3, 12, 23, 31</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 470" role="img" aria-label="The order-statistic witness tree in its pinned shape. The root is 20 with a size chip of 7, its left child is 8 with size 3 and its right child is 26 with size 3, and the four leaves 3, 12, 23 and 31 each carry a size chip of 1. The annotation above the root reads the root size as 1 plus 3 plus 3 equals 7, and the legend fixes the shape as the plain binary search tree on the insert order 20, 8, 26, 3, 12, 23, 31." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE OS WITNESS — SEVEN KEYS, EVERY NODE CARRYING ITS SUBTREE SIZE</text>
  ${art}
</svg>`
}

export const blocks53a: Block[] = [
  {
    kind: 'heading',
    text: 'The contract holds: now teach the machinery to carry data',
  },
  {
    kind: 'para',
    text: 'Seats 5.1 and 5.2 built the search machinery and bought its guarantee, and this seat starts by spending what they earned. Seat 5.1 proved the binary-search-tree claims on a real register — hunt, insert, floor, ceiling — and named two questions it deferred: rank, how many keys come before a given key, and select, which key occupies a given position in the sorted order. Seat 5.2 diagnosed the disease that made those questions expensive (the sorted-insert chain, height $n - 1$) and delivered the cure proved: the red-black color contract holds every tree\'s height at most $2\\lg(n+1)$, with the witness running the proof at six recolors and zero rotations. The logarithm is CONTRACTED — every root-to-leaf walk is priced at a small constant times the perfect floor, on every update, forever. A tree that only answers "is this key present?" is a machine that can walk but cannot report; this seat teaches the same machinery to CARRY DATA.',
  },
  {
    kind: 'para',
    text: 'The idea is called augmentation, and it is one sentence with a strict reading: attach to every node one extra field that summarizes the subtree rooted at that node, and keep the field true under every structural change the tree undergoes. The strictness lives in two places. The field must summarize only the node\'s own subtree — nothing from the rest of the tree, nothing from the path above it — because that locality is what makes the field cheap to repair when the tree moves. And the field must be chosen to match a question you actually want answered, because a summary nobody queries is pure overhead. The next sections work the principle twice: a size field that turns the tree into an order-statistic machine, and a max-high field that turns it into an interval-overlap machine. Same principle, same maintenance law, two different powers.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The augmentation principle',
    text: 'A node field is an augmentation when its value at $x$ is a fixed function of $x$\'s own key and the same fields at $x$\'s two children — subtree size, max-high, subtree sums, subtree minima all qualify. A field that looks outside the subtree (a node\'s depth, which depends on everything above it; a global count stored at every node) does not, and no amount of cleverness makes it cheap under rotation. The pricing follows from the locality: an insertion or deletion changes the field only along one root-to-leaf path — $O(\\lg n)$ bumps under seat 5.2\'s height contract — and a rotation changes the field only at the two nodes whose subtrees actually moved — $O(1)$, always, by a three-pointer argument this seat walks in full. Choose the field to match the question; the maintenance law is the same for every subtree-local choice.',
  },
  {
    kind: 'para',
    text: 'It is worth seeing why locality fails for the near-miss field, because the failure mode teaches the design law better than the successes do. Store each node\'s depth and watch a rotation: promoting one child over one parent shifts the depth of every node in the rotated subtree, so a single rotation at the root costs $O(n)$ depth corrections and the whole augmentation idea dies. Store each node\'s subtree size and watch the same rotation: the node sets below everyone except the two moved nodes are unchanged, so two repairs suffice. The difference is the direction of dependence — depth depends on the ancestors, size depends on the descendants, and rotations disturb ancestry broadly while disturbing descent narrowly. Every field this seat installs depends downward, and that is not an accident but the whole trick.',
  },
  {
    kind: 'equation',
    latex: '\\text{size}(x) \\;=\\; \\text{size}(\\text{left}(x)) \\,+\\, \\text{size}(\\text{right}(x)) \\,+\\, 1 \\qquad \\text{with} \\qquad \\text{size}(\\text{empty}) \\;=\\; 0',
    note: 'The size recurrence: a node\'s size is one more than the sum of its children\'s sizes, and the empty subtree contributes 0. The field at x depends only on the fields at x\'s children — the subtree-locality the maintenance law stands on.',
  },
  {
    kind: 'figure',
    caption: 'The augmentation principle as a before/after strip: the plain node (key + two pointers) gains one blue size field holding the node count of its subtree. The recurrence size(x) = size(left) + size(right) + 1 shows the locality; the violet tag carries the maintenance law — one extra integer, O(1) under rotation, only the two moved nodes re-derive.',
    svg: alg53AugmentIdeaSvg(),
  },
  {
    kind: 'para',
    text: 'Maintenance under insertion comes first because it is the easier half. A new key enters by walking from the root to a leaf, and every node on that search path gains exactly one descendant: the new node. So the honest implementation bumps the size field of every node it passes on the way down — our witness walk does precisely that, adding one at 20, one at 8, one at 12 as the key 3 or the key 23 threads in — or, in a recursive version, re-derives each path node\'s size from its children on the way back up. Either way the bill is one unit of field work per path node: $O(h)$ per insertion, which seat 5.2\'s height contract turns into $O(\\lg n)$. The field never needs a separate pass, never needs a rebuild — it is paid for inside the walk the insert was making anyway.',
  },
  {
    kind: 'para',
    text: 'Maintenance under rotation is the half that makes or breaks the idea, because seat 5.2\'s guarantee is delivered BY rotations and an augmentation that broke under them would be useless in exactly the trees the contract protects. The claim, proved in full in the second half of this lesson: a rotation changes three child pointers, promotes one node over one another, and therefore changes subtree membership for exactly two nodes — the promoted child and the demoted parent. Two re-derivations, each a constant amount of arithmetic from the new children\'s fields, and every other size in the tree stays true untouched. The rotation that keeps the tree shallow also keeps the field honest, at a price of $O(1)$; insertion with the field installed therefore keeps its whole $O(\\lg n)$ bill, bumps plus rotations together.',
  },
  {
    kind: 'heading',
    text: 'The order-statistic tree: a red-black tree that knows its own sizes',
  },
  {
    kind: 'para',
    text: 'Install size as the field and the tree earns its name. An order-statistic tree is a balanced search tree — seat 5.2\'s red-black machinery underneath, unchanged — with a subtree size at every node, and it answers two questions a plain tree cannot. OS-SELECT($i$) returns the $i$-th smallest key in the tree, 1-indexed; OS-RANK($k$) returns the number of keys less than or equal to $k$, which for a stored key is exactly its 1-indexed position in the sorted order. On a plain BST both questions cost an in-order traversal — $\\Theta(n)$, every node touched, the sorted list walked until the position appears. With sizes installed, both questions become a single root-to-leaf path with a small constant of arithmetic at each step: the sizes are precisely the evidence the walk needs to decide, at every node, which side the answer lives on and how many keys to charge for the side it abandons.',
  },
  {
    kind: 'para',
    text: 'The witness register for the whole seat is seven keys inserted in the order 20, 8, 26, 3, 12, 23, 31. The plain BST on that order lands a remarkably clean shape: 20 takes the root, 8 falls left and 26 falls right, then 3 and 12 fill 8\'s two child slots and 23 and 31 fill 26\'s. The tree has height 2 — every leaf at the same depth — and the order is lucky enough that no rebalancing is needed to show it. That luck is honest and worth naming: real registers will not land this flat, which is exactly why seat 5.2\'s contract exists, and nothing in this seat\'s walks depends on the tree being perfect. What the walks depend on is the size field being true, and the field is maintained under rebalancing by the rotation law — so the witness shows the walks at their clearest while the guarantee covers the general case.',
  },
  {
    kind: 'figure',
    caption: 'The OS witness in its pinned shape with every size chip drawn: root 20 carries 7 (1 + 3 + 3), the two depth-1 nodes 8 and 26 carry 3 each, and the four leaves 3, 12, 23, 31 carry 1 each. The full size map is {20: 7, 8: 3, 26: 3, 3: 1, 12: 1, 23: 1, 31: 1}.',
    svg: alg53SizeTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the map node by node and verify it from the recurrence, because every later walk trusts these seven integers. The root 20 counts itself plus its left subtree (3 nodes) plus its right subtree (3 nodes): $1 + 3 + 3 = 7$. Node 8 counts itself plus its two leaf children: $1 + 1 + 1 = 3$; node 26 does the same arithmetic over 23 and 31 and also carries 3. Each leaf — 3, 12, 23, 31 — counts only itself and carries 1. One reading of the map deserves underlining before the walks begin: a node\'s size tells you how much of the order lives at or below it, and the split between size(left) and size(right) tells you which side of the node each rank falls on. That split is the entire engine of select, and it is sitting in the fields already.',
  },
  {
    kind: 'table',
    caption: 'The witness size map, verified from the recurrence: every size re-derives from the two children\'s chips plus one for the node itself. The leaves anchor the arithmetic at 1, the depth-1 nodes sum to 3, and the root sums to 7 — the whole register.',
    head: ['node', 'left child (size)', 'right child (size)', 'the arithmetic', 'the size'],
    rows: [
      ['20 (root)', '8 (3)', '26 (3)', '1 + 3 + 3', '7'],
      ['8', '3 (1)', '12 (1)', '1 + 1 + 1', '3'],
      ['26', '23 (1)', '31 (1)', '1 + 1 + 1', '3'],
      ['3 (leaf)', '— (0)', '— (0)', '1 + 0 + 0', '1'],
      ['12 (leaf)', '— (0)', '— (0)', '1 + 0 + 0', '1'],
      ['23 (leaf)', '— (0)', '— (0)', '1 + 0 + 0', '1'],
      ['31 (leaf)', '— (0)', '— (0)', '1 + 0 + 0', '1'],
    ],
  },
  {
    kind: 'derivation',
    title: 'Why size(left) + 1 is a node\'s own position in its subtree',
    statement: 'In a binary search tree, the in-order walk of the subtree rooted at x emits x\'s left subtree first, then x itself, then x\'s right subtree — so the position of x inside its own subtree should be readable straight off the size field.',
    steps: [
      { label: 'Left first', explanation: 'Every node in x\'s left subtree carries a key smaller than x\'s key, so the in-order walk emits all of them before it can touch x — that is exactly size(left) keys emitted first.' },
      { label: 'Then x', explanation: 'The walk emits x next, and x\'s position inside its own subtree is therefore the count of what came before it plus one: size(left) + 1, counted 1-indexed.' },
      { label: 'Then the right', explanation: 'Every node in x\'s right subtree carries a key larger than x\'s, so they all follow x and none of them disturbs its position — the right subtree\'s size changes nothing about x\'s own rank.' },
      { label: 'Lift to the whole tree', explanation: 'For the root, the subtree IS the whole tree, so size(left) + 1 read at the root is the root\'s global rank; deeper nodes inherit the same local reading plus whatever the walk accumulates above them.' },
    ],
    result: 'A node\'s 1-indexed in-order position inside its own subtree is exactly size(left) + 1 — the single comparison OS-SELECT makes at every node it visits.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Installing the size field on the witness, insert by insert',
    steps: [
      'Insert 20 into the empty tree: the node is born with size 1, and the map reads 20 → 1.',
      'Insert 8: the search path is just the root, so 20 bumps to 2 and 8 is born with 1 — the map reads 20 → 2, 8 → 1.',
      'Insert 26: again the path is the root alone; 20 bumps to 3 and 26 is born with 1 — 20 → 3, 8 → 1, 26 → 1.',
      'Insert 3: the path is 20 then 8, so 20 bumps to 4, 8 bumps to 2, and 3 is born with 1 — the left spine now knows it holds two nodes below the root.',
      'Insert 12: the path is 20 then 8 again; 20 bumps to 5, 8 bumps to 3, 12 is born with 1 — node 8 now carries its final size 3 over children 3 and 12.',
      'Insert 23: the path is 20 then 26; 20 bumps to 6, 26 bumps to 2, 23 is born with 1 — the right subtree starts to fill.',
      'Insert 31: the path is 20 then 26; 20 bumps to 7, 26 bumps to 3, 31 is born with 1 — and the map reaches its final reading 20 → 7, 8 → 3, 26 → 3, 3 → 1, 12 → 1, 23 → 1, 31 → 1.',
      'Check the work: every insert bumped exactly the nodes on its search path — never anything else — so the field cost is one bump per path node, the $O(h)$ bill the cost law promises.',
    ],
    answer: 'The finished map reads 20 → 7, 8 → 3, 26 → 3, and 3, 12, 23, 31 → 1 — every node holds the exact node count of the subtree rooted at it.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Sizes are not heights and not depths',
    text: 'The three vertical readings of a tree are different animals, and confusing them breaks every rank argument downstream. On the witness, the leaf 3 carries size 1 (one node at or below it), height 0 (no edges below it), and depth 2 (two edges above it, from the root). The root 20 carries the LARGEST size in the tree (7 — everything is at or below it) and the SMALLEST depth (0). Size counts the subtree downward, height measures edges downward, depth counts edges upward, and only the downward-counting size is an augmentation in this seat\'s sense — depth depends on the ancestors and dies under rotation, as the near-miss paragraph showed. When the exercises ask for "size reads", the chip under the node is the whole answer: no path walk, no recursion — a field read.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'augmentation', def: 'A node field whose value at x is a fixed function of x\'s own key and the same fields at x\'s two children — subtree size and max-high are this seat\'s two instances. Locality is the point: subtree-local fields re-derive in O(1) under rotation and along one O(lg n) path per update, so they ride seat 5.2\'s rebalancing for free.' },
      { term: 'order-statistic tree', def: 'A balanced search tree (red-black underneath, unchanged) with a subtree size at every node. It answers OS-SELECT(i) — the i-th smallest key — and OS-RANK(k) — how many keys are at most k — each by a single root-to-leaf path, in O(lg n) under the height contract, where a plain tree pays Θ(n) for an in-order walk.' },
      { term: 'subtree size', def: 'The number of nodes at or below a node, maintained by size(x) = size(left) + size(right) + 1 with the empty subtree contributing 0. A leaf carries 1, the root carries n; size is neither height nor depth, and its downward dependence is what makes it rotation-proof.' },
    ],
  },
  {
    kind: 'para',
    text: 'The field is installed and the map is pinned: 20 carries 7, 8 and 26 carry 3, and the four leaves carry 1. What remains is to spend it. The next part walks OS-SELECT and OS-RANK step by step on this witness — the three-case comparison at every node, the size carries subtracted on right turns, the accumulator that rank drags along its path — then audits the rotation law on the witness itself, and finally installs the second augmentation, max-high, to turn the same machinery on intervals and their overlap queries. Every walk that follows is one path long, and the guarantee that prices those paths was contracted in seat 5.2.',
  },
]

// ---------------------------------------------------------------------------
// seat 53 part part-alg53-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.3 'Augmenting Structures:     */
/*  Order Statistics and Intervals' — part B: the select and rank      */
/*  walks on the OS witness (size carries as pinned), the rotation     */
/*  audit (two sizes re-derive, five untouched), and the interval      */
/*  tree (max-high augmentation, the four brute-forced overlap         */
/*  queries). DLD slate palette; raw '<' escaped as &lt; in SVG text.  */
/* ------------------------------------------------------------------ */

/* Body figure 3 — the select walks: the tree with the select(4) stop
   lit green at the root and the select(2) path dashed violet down to
   8, beside a chip panel carrying the two size-compare verdicts. */
function alg53SelectWalkSvg(): string {
  const nodes: { k: number; x: number; y: number; s: number }[] = [
    { k: 20, x: 270, y: 120, s: 7 },
    { k: 8, x: 150, y: 240, s: 3 },
    { k: 26, x: 400, y: 240, s: 3 },
    { k: 3, x: 80, y: 356, s: 1 },
    { k: 12, x: 225, y: 356, s: 1 },
    { k: 23, x: 330, y: 356, s: 1 },
    { k: 31, x: 470, y: 356, s: 1 },
  ]
  const edges: [number, number][] = [[20, 8], [20, 26], [8, 3], [8, 12], [26, 23], [26, 31]]
  let art = ''
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  // the select(2) path: root down-left to 8, dashed violet
  art += `<line x1="270" y1="120" x2="150" y2="240" stroke="#7c3aed" stroke-width="2.6" stroke-dasharray="6 4"/>`
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x - 26}" y="${n.y + 30}" width="52" height="22" rx="11" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="${n.x}" y="${n.y + 45}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">s = ${n.s}</text>`
  }
  // select(4) stop: green double ring on the root
  art += `<circle cx="270" cy="120" r="30" fill="none" stroke="#059669" stroke-width="2.6"/>`
  // select(2) stop: violet ring on 8
  art += `<circle cx="150" cy="240" r="30" fill="none" stroke="#7c3aed" stroke-width="2.2"/>`
  // the verdict chip panel on the right
  art += `<rect x="560" y="66" width="440" height="128" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="580" y="94" font-size="13" font-weight="700" fill="#059669">select(4) — the walk stops at the root</text>`
  art += `<text x="580" y="120" font-size="12" fill="#334155">at 20: the left subtree carries size 3, so ranks 1-3 live left</text>`
  art += `<text x="580" y="142" font-size="12" fill="#334155">and rank 4 is the node itself: i = 4 = 3 + 1 → stop at 20</text>`
  art += `<text x="580" y="172" font-size="12.5" font-weight="700" fill="#1e293b">one node visited, one comparison made — select(4) = 20</text>`
  art += `<rect x="560" y="216" width="440" height="150" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>`
  art += `<text x="580" y="244" font-size="13" font-weight="700" fill="#7c3aed">select(2) — the verdict chip</text>`
  art += `<text x="580" y="270" font-size="12" fill="#334155">at 20: i = 2 is at most the left size 3 → descend left</text>`
  art += `<text x="580" y="292" font-size="12" fill="#334155">at 8: the left subtree carries 1 (node 3), and i = 2 = 1 + 1</text>`
  art += `<text x="580" y="314" font-size="12" fill="#334155">lands exactly on the stop case → the answer is 8 itself</text>`
  art += `<text x="580" y="346" font-size="12.5" font-weight="700" fill="#1e293b">two nodes visited, no subtraction needed — select(2) = 8</text>`
  art += `<text x="520" y="418" text-anchor="middle" font-size="11.5" fill="#64748b">green ring: the select(4) stop at the root · violet dashed: the select(2) path ending at 8 · blue chips: the size carries read at each stop</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 450" role="img" aria-label="The select walks on the OS witness tree. The select(4) walk stops immediately at the root 20, ringed in green, because the left subtree carries size 3 and the rank 4 equals 3 plus 1. The select(2) walk is drawn as a violet dashed path from the root to node 8, ringed in violet: at the root the rank 2 fits inside the left size 3, and at 8 the left subtree carries 1 so the rank 2 equals 1 plus 1, the stop case. The chip panels state both verdicts: select(4) equals 20 with one node visited, select(2) equals 8 with two nodes visited." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SELECT WALKS — THE SIZE COMPARE DECIDES AT EVERY NODE</text>
  ${art}
</svg>`
}

/* Body figure 4 — the rank(23) walk: the accumulator chips drawn
   along the path (0 + 3 + 1 at the root going right; + 0 + 1 at 23). */
function alg53RankWalkSvg(): string {
  const nodes: { k: number; x: number; y: number; s: number }[] = [
    { k: 20, x: 270, y: 120, s: 7 },
    { k: 8, x: 150, y: 240, s: 3 },
    { k: 26, x: 400, y: 240, s: 3 },
    { k: 3, x: 80, y: 356, s: 1 },
    { k: 12, x: 225, y: 356, s: 1 },
    { k: 23, x: 330, y: 356, s: 1 },
    { k: 31, x: 470, y: 356, s: 1 },
  ]
  const edges: [number, number][] = [[20, 8], [20, 26], [8, 3], [8, 12], [26, 23], [26, 31]]
  let art = ''
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  // the rank(23) path: 20 -> 26 (right), 26 -> 23 (left)
  art += `<line x1="270" y1="120" x2="400" y2="240" stroke="#7c3aed" stroke-width="2.6"/>`
  art += `<line x1="400" y1="240" x2="330" y2="356" stroke="#7c3aed" stroke-width="2.6"/>`
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x - 26}" y="${n.y + 30}" width="52" height="22" rx="11" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="${n.x}" y="${n.y + 45}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">s = ${n.s}</text>`
  }
  // accumulator chip at the root (step right)
  art += `<rect x="310" y="76" width="212" height="44" rx="9" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>`
  art += `<text x="416" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">at 20: 23 exceeds 20 → go right</text>`
  art += `<text x="416" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">acc = 0 + 3 + 1 = 4</text>`
  // chip at 26 (step left, add nothing)
  art += `<rect x="446" y="196" width="204" height="44" rx="9" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>`
  art += `<text x="548" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">at 26: 23 sits left of 26</text>`
  art += `<text x="548" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">add nothing → acc stays 4</text>`
  // chip at 23 (the stop)
  art += `<circle cx="330" cy="356" r="30" fill="none" stroke="#059669" stroke-width="2.6"/>`
  art += `<rect x="376" y="316" width="212" height="44" rx="9" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="482" y="334" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">at 23: the keys match → stop</text>`
  art += `<text x="482" y="352" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">acc = 4 + 0 + 1 = 5</text>`
  // verdict panel
  art += `<rect x="700" y="66" width="320" height="112" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="720" y="94" font-size="13" font-weight="700" fill="#059669">rank(23) = 5</text>`
  art += `<text x="720" y="118" font-size="12" fill="#334155">five keys are at most 23: 3, 8, 12, 20, 23 —</text>`
  art += `<text x="720" y="138" font-size="12" fill="#334155">the four the walk charged (3 + 1 at the root,</text>`
  art += `<text x="720" y="158" font-size="12" fill="#334155">then 1 at 23) plus nothing for the left turn at 26</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 450" role="img" aria-label="The rank(23) walk on the OS witness tree with the accumulator drawn as chips along the violet path. At the root 20 the key 23 exceeds 20, so the walk adds the left subtree size 3 plus 1 for the root itself and the accumulator reads 4 while going right. At 26 the key 23 sits left, so nothing is added and the accumulator stays 4 while the path turns left. At 23 the keys match, the walk adds the empty left subtree plus 1, and the accumulator lands on 5, ringed green: rank(23) equals 5, the five keys 3, 8, 12, 20 and 23." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE RANK WALK — THE ACCUMULATOR CHARGES ONLY RIGHT TURNS</text>
  ${art}
</svg>`
}

/* Body figure 5 — the interval tree on low keys with the max-high
   augmentation stamped at every node, and the six witness intervals
   drawn as horizontal bars in a true-to-scale lane above. */
function alg53IntervalTreeSvg(): string {
  const ivs: { lo: number; hi: number; y: number; label: string }[] = [
    { lo: 1, hi: 6, y: 60, label: '[1, 6]' },
    { lo: 4, hi: 9, y: 88, label: '[4, 9]' },
    { lo: 8, hi: 12, y: 116, label: '[8, 12]' },
    { lo: 11, hi: 15, y: 144, label: '[11, 15]' },
    { lo: 16, hi: 21, y: 172, label: '[16, 21]' },
    { lo: 19, hi: 24, y: 200, label: '[19, 24]' },
  ]
  const X = (v: number) => 150 + v * 30
  const nodes: { k: number; x: number; y: number; m: number }[] = [
    { k: 8, x: 470, y: 330, m: 24 },
    { k: 4, x: 300, y: 442, m: 9 },
    { k: 1, x: 205, y: 534, m: 6 },
    { k: 16, x: 660, y: 442, m: 24 },
    { k: 11, x: 570, y: 534, m: 15 },
    { k: 19, x: 750, y: 534, m: 24 },
  ]
  const edges: [number, number][] = [[8, 4], [8, 16], [4, 1], [16, 11], [16, 19]]
  let art = ''
  // the bar lane, true to scale (lows 1..19, highs 6..24, axis 0..26)
  for (const iv of ivs) {
    const x = X(iv.lo), w = 30 * (iv.hi - iv.lo)
    art += `<rect x="${x}" y="${iv.y}" width="${w}" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    art += `<text x="${x + w + 10}" y="${iv.y + 15}" font-size="11.5" font-weight="700" fill="#334155">${iv.label}</text>`
    art += `<text x="${X(iv.lo) - 8}" y="${iv.y + 15}" text-anchor="end" font-size="10.5" fill="#64748b">lo ${iv.lo}</text>`
  }
  for (const t of [0, 5, 10, 15, 20, 25]) {
    art += `<line x1="${X(t)}" y1="228" x2="${X(t)}" y2="236" stroke="#94a3b8" stroke-width="1.3"/>`
    art += `<text x="${X(t)}" y="252" text-anchor="middle" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<line x1="${X(0)}" y1="228" x2="${X(26)}" y2="228" stroke="#94a3b8" stroke-width="1.3"/>`
  art += `<text x="${X(0)}" y="40" font-size="11.5" fill="#334155">the six witness intervals, drawn true to scale — lows 1 to 19, highs 6 to 24, max high over all = 24</text>`
  // the tree on lows with max-high chips
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x + 28}" y="${n.y - 12}" width="86" height="24" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>`
    art += `<text x="${n.x + 71}" y="${n.y + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">max ${n.m}</text>`
  }
  art += `<text x="470" y="290" text-anchor="middle" font-size="11.5" fill="#334155">the tree is keyed on the low endpoint; the blue chip stamps the max-high of the whole subtree</text>`
  art += `<text x="470" y="586" text-anchor="middle" font-size="11.5" fill="#64748b">low-key in-order: 1, 4, 8, 11, 16, 19 · the root's stamp 24 is the global max-high, and 16 re-derives max(21, 15, 24) = 24 over children 11 and 19</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 610" role="img" aria-label="The interval witness in two aligned views. Above, the six intervals 1 to 6, 4 to 9, 8 to 12, 11 to 15, 16 to 21 and 19 to 24 are drawn as horizontal bars true to scale on an axis from 0 to 26, with lows from 1 to 19 and highs from 6 to 24 and the maximum high over all equal to 24. Below, the interval tree is keyed on the low endpoints in a balanced arrangement rooted at 8 with children 4 and 16, node 4 holding left child 1, and node 16 holding children 11 and 19. Every node carries a blue max-high chip: node 1 stamps 6, node 4 stamps 9, node 11 stamps 15, node 19 stamps 24, node 16 re-derives max of 21, 15 and 24 to stamp 24, and the root 8 stamps 24, the global maximum." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE INTERVAL WITNESS — KEYED ON LOWS, STAMPED WITH SUBTREE MAX-HIGH</text>
  ${art}
</svg>`
}

/* Body figure 6 — the [13, 18] overlap query as a shaded band over the
   six true-to-scale bars, with the two hits [11, 15] and [16, 21]
   highlighted and the misses greyed. */
function alg53OverlapQuerySvg(): string {
  const ivs: { lo: number; hi: number; y: number; label: string; hit: boolean }[] = [
    { lo: 1, hi: 6, y: 78, label: '[1, 6]', hit: false },
    { lo: 4, hi: 9, y: 106, label: '[4, 9]', hit: false },
    { lo: 8, hi: 12, y: 134, label: '[8, 12]', hit: false },
    { lo: 11, hi: 15, y: 162, label: '[11, 15]', hit: true },
    { lo: 16, hi: 21, y: 190, label: '[16, 21]', hit: true },
    { lo: 19, hi: 24, y: 218, label: '[19, 24]', hit: false },
  ]
  const X = (v: number) => 150 + v * 30
  let art = ''
  // the query band [13, 18]
  art += `<rect x="${X(13)}" y="58" width="${X(18) - X(13)}" height="196" fill="#7c3aed" fill-opacity="0.14"/>`
  art += `<line x1="${X(13)}" y1="52" x2="${X(13)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<line x1="${X(18)}" y1="52" x2="${X(18)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<text x="${(X(13) + X(18)) / 2}" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">query [13, 18]</text>`
  // the bars, hits lit green, misses greyed
  for (const iv of ivs) {
    const x = X(iv.lo), w = 30 * (iv.hi - iv.lo)
    const stroke = iv.hit ? '#059669' : '#94a3b8'
    const label = iv.hit ? '#059669' : '#64748b'
    art += `<rect x="${x}" y="${iv.y}" width="${w}" height="20" rx="4" fill="${iv.hit ? '#ffffff' : '#e2e8f0'}" stroke="${stroke}" stroke-width="${iv.hit ? 2.4 : 1.3}"/>`
    art += `<text x="${x + w + 10}" y="${iv.y + 15}" font-size="11.5" font-weight="700" fill="${label}">${iv.label}${iv.hit ? '  — hit' : ''}</text>`
  }
  // the axis
  art += `<line x1="${X(0)}" y1="246" x2="${X(26)}" y2="246" stroke="#94a3b8" stroke-width="1.3"/>`
  for (const t of [0, 5, 10, 13, 18, 20, 25]) {
    art += `<line x1="${X(t)}" y1="246" x2="${X(t)}" y2="254" stroke="#94a3b8" stroke-width="1.3"/>`
    art += `<text x="${X(t)}" y="270" text-anchor="middle" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<text x="520" y="304" text-anchor="middle" font-size="11.5" fill="#334155">[11, 15] and [16, 21] pierce the window — the walk reports both · [4, 9] and [8, 12] stop short of 13 · [19, 24] starts at 19 · [1, 6] ends at 6</text>`
  art += `<text x="520" y="332" text-anchor="middle" font-size="11.5" fill="#64748b">the walk touched 8, 16, 11 and 19 — the subtree rooted at 4 was pruned whole by its max-high stamp 9, which never reaches the query low 13</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 360" role="img" aria-label="The overlap query [13, 18] drawn as a shaded violet band with dashed edges at 13 and 18 over the six witness bars, true to scale. The bars 11 to 15 and 16 to 21 pierce the window and are outlined green and marked as hits. The bars 4 to 9 and 8 to 12 stop short of 13, the bar 19 to 24 starts after the window closes at 18, and the bar 1 to 6 ends at 6, so all four are greyed as misses. The walk touched nodes 8, 16, 11 and 19 and pruned the subtree rooted at 4 whole, because its max-high stamp 9 never reaches the query low 13." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE [13, 18] QUERY AS A BAND — TWO HITS, FOUR MISSES</text>
  ${art}
</svg>`
}

export const blocks53b: Block[] = [
  {
    kind: 'heading',
    text: 'select: the i-th smallest, read off the sizes',
  },
  {
    kind: 'para',
    text: 'OS-SELECT($i$) asks for the $i$-th smallest key in the tree, counted from 1, and the size field answers it without ever building the sorted order. Stand at a node $x$ and read its left subtree\'s size $s$: the subtree under $x$ splits cleanly into $s$ keys smaller than $x$, the key $x$ itself, and everything larger. So the rank $i$ has exactly three possible relationships to what $x$ can see. If $i = s + 1$, the walk is finished — $x$ is itself the $i$-th smallest of its own subtree, and at the root that is the global answer. If $i \\le s$, the answer hides somewhere in the left subtree, and the walk descends left with $i$ unchanged, because ranks inside the left subtree are counted from its own left edge. Only if $i$ exceeds $s + 1$ does the walk go right, and going right means shedding evidence: the $s$ keys of the left subtree and the node $x$ itself are all smaller than everything on the right, so the walk subtracts $s + 1$ from $i$ and asks the right subtree for rank $i - (s + 1)$ of itself.',
  },
  {
    kind: 'derivation',
    title: 'OS-SELECT: the three cases at every visited node',
    statement: 'At a node x whose left subtree carries size s, an OS-SELECT walk carrying rank i compares i with s + 1 and takes exactly one of three actions.',
    steps: [
      { label: 'Case i = s + 1 — stop', explanation: 'The left subtree holds exactly the s keys smaller than x, so x is the (s + 1)-th smallest of its subtree; at the root of the walk this is the global i-th smallest, and the walk returns x.' },
      { label: 'Case i at most s — descend left', explanation: 'The target rank lies among the s smaller keys, so the walk recurses into the left subtree with i unchanged — the left subtree counts its ranks from its own smallest key, so no subtraction is due.' },
      { label: 'Case i beyond s + 1 — descend right, subtract', explanation: 'The first s + 1 ranks of x\'s subtree are spent on the left subtree and x itself, so the walk enters the right subtree carrying i − (s + 1): the target rank counted from the right subtree\'s own left edge.' },
    ],
    result: 'Every step consumes O(1) work, and the walk touches one root-to-leaf path — so OS-SELECT costs O(h), which seat 5.2\'s height contract turns into O(lg n).',
  },
  {
    kind: 'para',
    text: 'Run the walk on the witness for select(4) and watch how little it does. At the root 20 the left subtree carries size 3, so ranks 1 through 3 are committed to the left of the tree and the walk compares $i = 4$ with $s + 1 = 4$: equal — the stop case fires on the first node visited, and select(4) = 20, the root itself. No descent, no subtraction, no second comparison: the root\'s chip alone decided that the 4th smallest of seven keys is the key sitting on top of them. That is the pinned verdict of the witness, and it shows the field\'s payoff in its purest form — one size read answered a question that a plain tree would have charged a full $\\Theta(n)$ in-order walk to settle.',
  },
  {
    kind: 'figure',
    caption: 'The select walks on the witness: select(4) stops at the root in one comparison (left size 3, i = 4 = 3 + 1 — the green ring), and select(2) follows the violet dashed path to 8, where left size 1 makes i = 2 = 1 + 1 the stop case. The chip panels carry both pinned verdicts.',
    svg: alg53SelectWalkSvg(),
  },
  {
    kind: 'para',
    text: 'select(2) exercises the other two cases in one breath, and it carries a trap worth naming out loud. At the root the left subtree carries size 3 and $i = 2$ fits inside it, so the walk descends left with $i$ unchanged — no subtraction, because the left subtree counts ranks from its own edge. At 8 the left subtree carries size 1 (the leaf 3), and now $i = 2 = 1 + 1$: the stop case fires again, and the answer is 8 itself — the 2nd smallest of the subtree 8 roots is the node 8, because exactly one key (the leaf 3) sits smaller beneath it. The trap is the reflex to subtract on every step: the carry $i - (s + 1)$ is charged ONLY on right turns, where the walk discards whole keys it will never see again; a left turn discards nothing, because the abandoned right subtree held only keys too large to matter. A walk that subtracts on left turns drifts off the ranks and lands on garbage — the stop case $i = s + 1$ and the left case $i \\le s$ are the two guards that keep the arithmetic honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Two select walks with the size carries, step by step',
    steps: [
      'select(4), step 1: enter at the root 20, whose left subtree carries size 3; compare $i = 4$ with $3 + 1 = 4$ — equal, so the stop case returns the root, and select(4) = 20 with a single node visited.',
      'select(2), step 1: enter at the root with $i = 2$; the left size is 3 and $2 \\le 3$, so the walk descends left with $i$ unchanged — nothing is subtracted on a left turn.',
      'select(2), step 2: at node 8 the left subtree carries size 1 (the leaf 3); $i = 2 = 1 + 1$ hits the stop case exactly, so the walk returns 8 — select(2) = 8, two nodes visited.',
      'Cross-check both against the in-order list 3, 8, 12, 20, 23, 26, 31: the 4th entry is 20 and the 2nd is 8 — the size carries agree with the brute reading.',
      'Count the work: one and two nodes visited respectively, each with one size comparison — against the $\\Theta(n)$ in-order walk a plain tree charges, and the gap only widens as $n$ grows.',
    ],
    answer: 'select(4) = 20 — the root, decided by one comparison; select(2) = 8 — one left turn and the i = size(left) + 1 stop at 8.',
  },
  {
    kind: 'para',
    text: 'The cost reading deserves its own sentence. Both walks touched a single path — the root for select(4), the root and 8 for select(2) — and every path node did a constant amount of work: one chip read, one comparison, at most one subtraction. The deepest possible path in a red-black tree is bounded by seat 5.2\'s contract, $2\\lg(n+1)$ levels, so the worst case is priced at a small constant times $\\lg n$. Without the field, the honest alternative is the in-order traversal: emit the sorted order until position $i$ appears — $\\Theta(n)$ always, even when $i = 1$, because the plain tree simply does not know how many keys lurk in a subtree until it visits them all. The augmentation\'s entire value is that one integer per node converts a walk that must see everything into a walk that sees one path.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The order-statistic cost law',
    text: 'OS-SELECT($i$) and OS-RANK($k$) each touch one root-to-leaf path and do O(1) work per node, so both cost O(h) — and by seat 5.2\'s red-black contract, $h \\le 2\\lg(n+1)$, so both are $O(\\lg n)$ on the trees the guarantee protects. The contrast is the point: on a plain BST the same questions cost Θ(n) via an in-order walk. This is also the sentence that closes the loop the seat opened with: the augmentation is worth installing precisely BECAUSE the logarithm was contracted first — a size field on an unbalanced chain would still answer, but the walks would cost O(n), and the field would have bought nothing.',
  },
  {
    kind: 'heading',
    text: 'rank: count the keys that come before',
  },
  {
    kind: 'para',
    text: 'OS-RANK($k$) is select\'s inverse question: how many keys are less than or equal to $k$ — which, for a key the tree stores, is exactly its 1-indexed position in the sorted order. The walk again descends one path, but now it drags an accumulator, and the accumulator\'s law mirrors select\'s three cases. At a node $x$: if $k$ is larger than $x$\'s key, the whole left subtree and the node itself rank before $k$, so the walk adds $\\text{size}(\\text{left}) + 1$ to the accumulator and descends right — a right turn is charged. If $k$ is smaller, the walk descends left and adds nothing, because everything abandoned on the left turn is larger than $k$ and belongs after it. If $k$ equals $x$\'s key, the walk adds $\\text{size}(\\text{left}) + 1$ — the node\'s own local rank inside its subtree — and stops: the accumulator now counts every key at most $k$, exactly the rank.',
  },
  {
    kind: 'figure',
    caption: 'The rank(23) walk with the accumulator drawn as chips along the violet path: at the root a right turn charges 3 + 1 (acc = 4), at 26 a left turn charges nothing, at 23 the match adds 0 + 1 and the walk stops — rank(23) = 5, the keys 3, 8, 12, 20, 23.',
    svg: alg53RankWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Walk rank(23) on the witness and watch the accumulator breathe. Enter at the root with the accumulator at 0: 23 exceeds 20, so the walk charges the root\'s left subtree plus the root itself — $3 + 1 = 4$ — and descends right. At 26, 23 is smaller, so the walk turns left and adds nothing — the keys abandoned on that left turn (31 and everything right of 26) are all larger than 23 and must not be counted. At 23 the keys match, so the walk adds 23\'s own left contribution, $0 + 1$, and stops. The accumulator reads $0 + 4 + 1 = 5$: rank(23) = 5, and the honest check is the set — exactly the five keys 3, 8, 12, 20, 23 are at most 23. The walk touched three nodes and made two charges; rank(12), which the exercise ladder traces in full, turns left at the root for free, charges $2$ at 8 and $1$ at 12, and lands on 3.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Two rank walks with the accumulator, step by step',
    steps: [
      'rank(23), step 1: at the root 20 with acc = 0, the key 23 exceeds 20 — add size(8) + 1 = 3 + 1 = 4 and descend right; the four keys 3, 8, 12, 20 are now correctly charged.',
      'rank(23), step 2: at 26 the key 23 is smaller — descend left and add nothing, because everything in 26\'s right subtree exceeds 23.',
      'rank(23), step 3: at 23 the keys match — add size(left) + 1 = 0 + 1 and stop; the accumulator reads 5, and rank(23) = 5.',
      'rank(31), step 1: at the root, 31 exceeds 20 — add 3 + 1 = 4 and go right; at 26, 31 exceeds 26 — add size(23) + 1 = 1 + 1 = 2 (acc = 6) and go right.',
      'rank(31), step 2: at 31 the keys match — add 0 + 1 and stop; the accumulator reads 7, and rank(31) = 7, the largest rank in the tree, as the rightmost key must carry.',
      'Check both against the in-order list 3, 8, 12, 20, 23, 26, 31: positions 5 and 7 are exactly 23 and 31 — the accumulators never double-count a left turn.',
    ],
    answer: 'rank(23) = 5 (charges 4 at the root, 1 at 23) and rank(31) = 7 (charges 4 at the root, 2 at 26, 1 at 31) — one path each, right turns charged, left turns free.',
  },
  {
    kind: 'para',
    text: 'Select and rank are inverses, and the witness says so numerically: select(5) = 23 and rank(23) = 5; select(7) = 31 and rank(31) = 7. Feed rank\'s answer to select and you return to the key you started with — $\\text{select}(\\text{rank}(k)) = k$ for every stored key — because both walks read the same size chips and measure the same in-order order from two directions. This is also where seat 5.1\'s deferred claims are finally delivered: seat 5.1 named rank and select as things a symbol table ought to answer and priced them honestly on a sorted array, but the BST of that seat could not answer them without an in-order walk. The size field is the missing piece — the same machinery, one integer deeper, and both claims land at $O(\\lg n)$ under the contract.',
  },
  {
    kind: 'heading',
    text: 'The rotation audit: two sizes re-derive, five are untouched',
  },
  {
    kind: 'para',
    text: 'Every walk so far trusted the chips absolutely, and the audit asks the question a skeptical reader must ask: what keeps them true while seat 5.2\'s insertion fixup is rotating the tree underneath them? A stale size is not a cosmetic error — it is a lie the walks will believe, and the exercise ladder constructs the failure explicitly: skip the bumps on ONE insert and select returns a wrong key with no crash, no warning, nothing but a quietly false rank. So the field\'s maintenance law is not bookkeeping hygiene; it is the correctness argument for everything the walks do. The law has two halves — the path bumps already walked in part A\'s illustration, and the rotation re-derivation, which is the half worth proving because rotations are exactly where intuition expects the field to break.',
  },
  {
    kind: 'para',
    text: 'Take a right rotation at $x$, the move that lifts $x$\'s left child $y$ over it, and count what actually moves. Three child pointers change: $x$\'s left slot takes $y$\'s old right subtree, $y$\'s right slot takes $x$, and $x$\'s parent\'s link switches from $x$ to $y$. Everything else — every node outside the pair, every subtree that was not $y$\'s old right child — keeps exactly the same node set it had before. So the size consequences are exactly two. The promoted $y$ now roots the subtree $x$ used to root: its size re-derives as the OLD $\\text{size}(x)$, a single field copy. The demoted $x$ re-derives from its new children: its left is $y$\'s old right subtree, its right is unchanged, so $\\text{size}(x) = \\text{size}(\\text{new left}) + \\text{size}(\\text{right}) + 1$. A left rotation is the mirror image with the same bill. Two re-derivations, each O(1), and no other size in the tree is even touched.',
  },
  {
    kind: 'derivation',
    title: 'The O(1) rotation re-derivation',
    statement: 'A rotation promotes one child over one parent and changes exactly three child pointers; no node outside the pair changes subtree membership — so only two size fields can become false, and both re-derive locally.',
    steps: [
      { label: 'Count the pointer changes', explanation: 'A right rotation at x lifts y = x.left: x\'s left slot takes y\'s old right subtree, y\'s right slot takes x, and x\'s parent\'s link switches to y — three writes, all within the pair\'s immediate links.' },
      { label: 'The promoted child inherits wholesale', explanation: 'y\'s new subtree is precisely x\'s old subtree — the same node set with a new root — so y\'s size re-derives as the old size(x); no arithmetic beyond the copy.' },
      { label: 'The demoted parent re-derives from children', explanation: 'x\'s new subtree is itself, plus the borrowed y-right subtree on its left, plus its old right subtree: size(x) = size(new left) + size(right) + 1 — one recurrence application, O(1).' },
      { label: 'Everyone else is untouched', explanation: 'Any node outside {x, y} keeps exactly its old children\'s subtrees, so its stored size was true before and is true after — the audit never needs to look at it.' },
    ],
    result: 'Every rotation re-derives exactly two size fields — the promoted child and the demoted parent — in O(1); insertion fixup with the field installed keeps its full O(lg n) bill, bumps and rotations together.',
  },
  {
    kind: 'para',
    text: 'Instantiate the audit on the witness and the O(1) claim becomes visible arithmetic. Rotate the root 20 right: 8 is promoted and takes the root, 20 becomes 8\'s right child, and 8\'s old right subtree — the leaf 12 — slides under 20 as its new left child. Two chips re-derive. Node 8 inherits the entire tree: its size becomes 7, the old root\'s chip, copied. Node 20 re-derives from its new children: itself, plus 12 (size 1), plus its untouched right subtree 26 (size 3) — $1 + 1 + 3 = 5$. And five chips stay exactly as they were: 3 carries 1, 12 carries 1, 23 carries 1, 26 carries 3, 31 carries 1. Seven sizes in the tree, two re-derived, five untouched — that ratio is the O(1) law stated as a witness, and the in-order sequence 3, 8, 12, 20, 23, 26, 31 is identical before and after, which is the rotation\'s own contract from seat 5.2.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The design law, stated twice',
    text: 'A field survives rebalancing for free exactly when it re-derives from the two children — the audit\'s two-node bill is the general price for ANY field with that locality, not a special favor to sizes. Subtree sums ride rotations at the same O(1); minima and maxima ride at the same O(1); the seat\'s second augmentation, max-high, is the same law wearing different clothes. The negative space matters as much: a field that depends on ancestors (depth) or on global structure (the tree\'s total count stored per node as a path-independent copy) fails the audit, and no cleverness rescues it. When you design an augmentation, write the recurrence FIRST and check that it reads only x\'s own key and the two children\'s fields — everything else about maintenance then follows from this audit.',
  },
  {
    kind: 'heading',
    text: 'The second augmentation: interval trees',
  },
  {
    kind: 'para',
    text: 'Now change what the tree stores. Let each key be an interval $[a, b]$ — a span with a low endpoint $a$ and a high endpoint $b$ — and change the question with it: given a query interval $[q_l, q_h]$, which stored intervals overlap it, meaning which share at least one point with it? Calendars, booking systems, genome spans, version ranges — wherever data comes as spans rather than points, this is the question, and none of the machinery so far can even pose it: a BST orders POINTS, and an interval is not a point. The interval tree\'s answer is a two-part trick that reuses everything this seat owns. Key the tree on the LOW endpoint, so the BST ordering is restored — the lows 1, 4, 8, 11, 16, 19 order the witness. Then augment with the field the overlap question actually needs: the max-high of each subtree, the largest $b$ anywhere at or below the node.',
  },
  {
    kind: 'formula',
    name: 'the overlap predicate',
    latex: '[a,\\, b] \\text{ and } [c,\\, d] \\text{ overlap} \\;\\Longleftrightarrow\\; a \\le d \\;\\text{ and }\\; c \\le b',
    note: 'Two intervals overlap exactly when neither begins after the other ends. Applied to a query [ql, qh], a stored interval [a, b] overlaps it when a ≤ qh and ql ≤ b — the two comparisons every visited node makes.',
  },
  {
    kind: 'para',
    text: 'The max-high field has the same locality that made sizes honest: at node $x$ it is the maximum of $x$\'s own high and the two children\'s max-highs, with the empty subtree contributing nothing. That is a recurrence over children, so the rotation audit applies unchanged — two re-derivations per rotation, five untouched on the witness-style trees, O(1). Insertion maintenance is the same one-path bump pattern re-derived bottom-up along the search path. Nothing about the red-black machinery from seat 5.2 changes; the augmentation principle\'s whole promise is that the SAME structural maintenance carries ANY subtree-local field, and max-high is the demonstration that the promise was not special to sizes.',
  },
  {
    kind: 'equation',
    latex: '\\text{maxhigh}(x) \\;=\\; \\max\\big(\\text{high}(x),\\; \\text{maxhigh}(\\text{left}(x)),\\; \\text{maxhigh}(\\text{right}(x))\\big) \\qquad \\text{with} \\qquad \\text{maxhigh}(\\text{empty}) \\;=\\; 0',
    note: 'The max-high recurrence: a subtree\'s stamp is the largest high anywhere inside it. Re-derivable from the two children\'s stamps plus the node\'s own high — the locality the rotation audit prices at two O(1) re-derivations.',
  },
  {
    kind: 'para',
    text: 'The interval witness is six intervals of our own: $[4, 9]$, $[1, 6]$, $[16, 21]$, $[8, 12]$, $[19, 24]$, $[11, 15]$. Ordered by low key they read 1, 4, 8, 11, 16, 19, and the tree is drawn balanced over those lows: root 8, left child 4 (holding left child 1), right child 16 (holding children 11 and 19) — height 2, the shape seat 5.2\'s contract aims every tree at, and any balanced arrangement over the same lows carries the same stamps\' logic and answers every query the same way. The stamps re-derive upward from the leaves: node 1 carries 6 (its own high alone), node 4 carries $\\max(9, 6) = 9$, leaf 11 carries 15, leaf 19 carries 24, node 16 re-derives $\\max(21, 15, 24) = 24$ — its own high 21 loses to the 24 stamped by its right child — and the root 8 re-derives $\\max(12, 9, 24) = 24$. The root\'s stamp equals 24, which is also the largest high in the whole set, as it must be: the root\'s subtree is everything.',
  },
  {
    kind: 'figure',
    caption: 'The interval witness in two aligned views: the six bars true to scale on an axis 0..26 (lows 1..19, highs 6..24, max high 24), and the tree keyed on lows — root 8 with children 4 and 16, 4 holding 1, 16 holding 11 and 19 — with every node\'s max-high chip stamped: 1 → 6, 4 → 9, 11 → 15, 19 → 24, 16 → 24, 8 → 24.',
    svg: alg53IntervalTreeSvg(),
  },
  {
    kind: 'para',
    text: 'The walk law is the augmentation\'s payoff, and it is one sentence with a proof inside it: at a node, if the left subtree\'s max-high is at least the query low, descend left FIRST — an overlap may hide there; otherwise the left subtree is provably clean and the walk goes right. The proof is the stamp\'s meaning: max-high is the largest $b$ in the subtree, so if even the largest high fails to reach the query\'s low, every interval inside begins before it could touch the window and none can overlap — the whole subtree is dismissed without entering. Descending left first is the safe order precisely because a left subtree\'s lows are all smaller: its intervals START earlier, so they are the ones that could straddle the query\'s left edge. After the left returns, the node itself is tested with the overlap predicate and reported on a hit, and the walk enters the right subtree — which the same stamp argument can also dismiss outright when its max-high falls below the query low.',
  },
  {
    kind: 'para',
    text: 'Walk the pinned query $[13, 18]$ on the witness and count what the stamps save. At the root 8: the node\'s interval $[8, 12]$ does not overlap (12 falls short of 13), and the left subtree stamps 9 — below the query low 13 — so the walk skips the whole subtree rooted at 4 without entering it: both $[4, 9]$ and $[1, 6]$ are dismissed by one integer. Right to 16: $[16, 21]$ overlaps ($16 \\le 18$ and $13 \\le 21$) — report it; the left child stamps 15, which reaches 13, so the walk descends left first as the law demands. At 11: $[11, 15]$ overlaps ($15 \\ge 13$ and $11 \\le 18$) — report it; no children, climb back. Last, right to 19: $[19, 24]$ begins after the window closes ($19$ exceeds $18$) — no overlap, no children, walk ends. Reported: $\\{[11, 15], [16, 21]\\}$ — the brute-forced answer exactly — from a walk that touched 8, 16, 11, 19 and never looked inside the pruned pair.',
  },
  {
    kind: 'figure',
    caption: 'The [13, 18] query as a band over the six true-to-scale bars: [11, 15] and [16, 21] pierce the window (green hits); [4, 9] and [8, 12] stop short of 13, [19, 24] starts at 19, [1, 6] ends at 6 — four misses. The walk pruned the subtree rooted at 4 by its stamp 9 without entering it.',
    svg: alg53OverlapQuerySvg(),
  },
  {
    kind: 'para',
    text: 'Reading the same query off the bar lane makes the algebra visible: the band spans 13 to 18, and a bar overlaps it exactly when the bar starts at or before 18 AND ends at or after 13 — the overlap predicate drawn as geometry. The two green bars pierce the band\'s interior; the four grey ones fail one side or the other. The remaining three pinned queries read off the same lane: $[7, 10]$ catches $[4, 9]$ and $[8, 12]$ (two bars crossing the early window, with $[1, 6]$ ending a unit short and the late bars starting past 10); the point query $[5, 5]$ catches $[1, 6]$ and $[4, 9]$; and $[22, 26]$ catches $[19, 24]$ alone. Every answer below was brute-forced against the six bars — the walk\'s job is to find them without reading all six.',
  },
  {
    kind: 'table',
    caption: 'The four pinned overlap queries on the six-interval witness, with the walk\'s visit census: how many nodes the pruned walk touched and which subtree the max-high stamps dismissed whole. The reported sets match the brute-force reads exactly.',
    head: ['query', 'reported overlaps', 'nodes visited', 'pruned without entering'],
    rows: [
      ['[7, 10]', '{[4, 9], [8, 12]}', '5 of 6 (8, 4, 16, 11, 19)', 'node 1 (stamp 6 falls short of 7)'],
      ['[13, 18]', '{[11, 15], [16, 21]}', '4 of 6 (8, 16, 11, 19)', 'subtree {4, 1} (stamp 9 falls short of 13)'],
      ['[5, 5] — a point', '{[1, 6], [4, 9]}', '6 of 6 — nothing prunable', '— every stamp reaches 5'],
      ['[22, 26]', '{[19, 24]}', '3 of 6 (8, 16, 19)', 'subtree {4, 1} (stamp 9) and node 11 (stamp 15)'],
    ],
  },
  {
    kind: 'para',
    text: 'The point query $[5, 5]$ deserves its own paragraph because degenerate intervals are where implementations quietly break. A point is an interval of width zero, and the overlap predicate handles it without special-casing: $[a, b]$ contains the point 5 exactly when $a \\le 5$ and $5 \\le b$, which is the general predicate with $q_l = q_h$. On the witness, $[1, 6]$ and $[4, 9]$ both contain 5 — the pinned answer — while $[8, 12]$ fails because 8 exceeds 5, and everything later fails harder. Notice the walk census for this query: all six nodes visited, nothing pruned, because every subtree\'s max-high reaches 5 (the root\'s stamp alone is 24). Pruning is not free magic — it pays exactly when the stamps are small relative to the query, and a low point-query threaded through high intervals is the honest worst case for the walk.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What max-high buys, and what it does not',
    text: 'The stamp buys DISMISSALS: any subtree whose max-high falls below the query low is skipped whole, which is how the [13, 18] walk dismissed {4, 1} and the [22, 26] walk dismissed both {4, 1} and node 11. Finding ONE overlap is the clean bill — a single pruned path, O(lg n) under the height contract. Enumerating ALL k overlaps visits more — the witness walks touch between three and six of six nodes — because reporting k hits genuinely costs k nodes, and the honest statement is that the augmentation saves the subtrees, not the reports. And the ground truth discipline stands: every answer on this six-interval witness was brute-forced by reading all six bars, which is exactly the scale at which a witness should be checkable by eye — the walk\'s results were verified against the brute read before the prose was written.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'interval tree', def: 'A balanced BST keyed on the low endpoints of stored intervals, augmented at every node with the max-high of its subtree. It answers "which stored intervals overlap the query [ql, qh]?" by a stamp-pruned walk that dismisses whole subtrees whose max-high never reaches the query low.' },
      { term: 'max-high augmentation', def: 'The field maxhigh(x) = max(high(x), maxhigh(left), maxhigh(right)) with the empty subtree contributing 0 — the largest high anywhere at or below x. Subtree-local like the size field, so the rotation audit prices it at two O(1) re-derivations, and the root\'s stamp is always the global maximum.' },
      { term: 'overlap', def: 'Intervals [a, b] and [c, d] overlap when a ≤ d and c ≤ b — neither begins after the other ends. For a query [ql, qh] the predicate reads a ≤ qh and ql ≤ b; a point query [p, p] collapses it to containment, a ≤ p and p ≤ b.' },
    ],
  },
  {
    kind: 'para',
    text: 'Two augmentations, one principle, one audit. The size field made the tree an order-statistic machine; the max-high field made it an interval machine; both re-derive from children, both ride seat 5.2\'s rotations at two O(1) repairs, and both turn questions that cost a full traversal into walks of one pruned path. The exercise ladder now runs the ladder itself: reads first — chips and stamps recited without walking — then full walk traces with the carries and charges shown, then the design arguments, including the one that breaks: a field allowed to go stale, and the wrong answer it returns in silence.',
  },
]

// ---------------------------------------------------------------------------
// seat 53 part part-alg53-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.3 'Augmenting Structures:     */
/*  Order Statistics and Intervals' — part C: the twelve-question      */
/*  exercise ladder (4 L1 reads, 4 L2 walk traces, 4 L3 design         */
/*  arguments, every solution 3-5 full-sentence steps, two solution    */
/*  SVGs) and the five-item quiz keyed [0, 2, 3, 1, 4], closing on the */
/*  forward pointer to seat 5.4. DLD slate palette only.               */
/* ------------------------------------------------------------------ */

/* Solution figure for the L2 select(6) trace — the size-carry walk
   with compare chips: right at the root shedding 4, stop case at 26. */
function alg53SelectSolSvg(): string {
  const nodes: { k: number; x: number; y: number; s: number }[] = [
    { k: 20, x: 270, y: 120, s: 7 },
    { k: 8, x: 150, y: 240, s: 3 },
    { k: 26, x: 400, y: 240, s: 3 },
    { k: 3, x: 80, y: 356, s: 1 },
    { k: 12, x: 225, y: 356, s: 1 },
    { k: 23, x: 330, y: 356, s: 1 },
    { k: 31, x: 470, y: 356, s: 1 },
  ]
  const edges: [number, number][] = [[20, 8], [20, 26], [8, 3], [8, 12], [26, 23], [26, 31]]
  let art = ''
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  art += `<line x1="270" y1="120" x2="400" y2="240" stroke="#7c3aed" stroke-width="2.6"/>`
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x - 26}" y="${n.y + 30}" width="52" height="22" rx="11" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="${n.x}" y="${n.y + 45}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">s = ${n.s}</text>`
  }
  art += `<circle cx="400" cy="240" r="30" fill="none" stroke="#059669" stroke-width="2.6"/>`
  art += `<rect x="520" y="66" width="480" height="140" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>`
  art += `<text x="540" y="94" font-size="13" font-weight="700" fill="#7c3aed">step 1 — at 20: the compare sheds four keys</text>`
  art += `<text x="540" y="120" font-size="12" fill="#334155">the left subtree carries size 3, and i = 6 exceeds 3 + 1,</text>`
  art += `<text x="540" y="142" font-size="12" fill="#334155">so the walk goes right and subtracts the carry:</text>`
  art += `<text x="540" y="170" font-size="13" font-weight="700" fill="#1e293b">i = 6 − (3 + 1) = 2 — ranks 1 through 4 abandoned</text>`
  art += `<rect x="520" y="228" width="480" height="140" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="540" y="256" font-size="13" font-weight="700" fill="#059669">step 2 — at 26: the compare hits the stop case</text>`
  art += `<text x="540" y="282" font-size="12" fill="#334155">the left subtree carries size 1 (node 23), and the</text>`
  art += `<text x="540" y="304" font-size="12" fill="#334155">carried rank equals the node's local rank: i = 2 = 1 + 1</text>`
  art += `<text x="540" y="332" font-size="13" font-weight="700" fill="#1e293b">stop — select(6) = 26, two nodes visited</text>`
  art += `<text x="520" y="424" text-anchor="middle" font-size="11.5" fill="#64748b">violet: the walk's single right turn · green ring: the stop node · blue chips: the size carries consulted</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 430" role="img" aria-label="The select(6) walk as a solution diagram. At the root 20 the left subtree carries size 3 and the rank 6 exceeds 3 plus 1, so the violet path takes the single right turn and the carry subtracts four: the rank becomes 2. At 26 the left subtree carries size 1 and the carried rank 2 equals 1 plus 1, the stop case, so the walk stops with node 26 ringed green. The verdict reads select(6) equals 26 with two nodes visited, matching the sixth entry of the in-order list 3, 8, 12, 20, 23, 26, 31." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — select(6): ONE RIGHT TURN, ONE STOP CASE</text>
  ${art}
</svg>`
}

/* Solution figure for the L2 [7, 10] overlap trace — the query band
   over the six true-to-scale bars with the two hits lit green. */
function alg53IntervalSolSvg(): string {
  const ivs: { lo: number; hi: number; y: number; label: string; hit: boolean }[] = [
    { lo: 1, hi: 6, y: 78, label: '[1, 6]', hit: false },
    { lo: 4, hi: 9, y: 106, label: '[4, 9]', hit: true },
    { lo: 8, hi: 12, y: 134, label: '[8, 12]', hit: true },
    { lo: 11, hi: 15, y: 162, label: '[11, 15]', hit: false },
    { lo: 16, hi: 21, y: 190, label: '[16, 21]', hit: false },
    { lo: 19, hi: 24, y: 218, label: '[19, 24]', hit: false },
  ]
  const X = (v: number) => 150 + v * 30
  let art = ''
  art += `<rect x="${X(7)}" y="58" width="${X(10) - X(7)}" height="196" fill="#7c3aed" fill-opacity="0.14"/>`
  art += `<line x1="${X(7)}" y1="52" x2="${X(7)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<line x1="${X(10)}" y1="52" x2="${X(10)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<text x="${(X(7) + X(10)) / 2}" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">query [7, 10]</text>`
  for (const iv of ivs) {
    const x = X(iv.lo), w = 30 * (iv.hi - iv.lo)
    const stroke = iv.hit ? '#059669' : '#94a3b8'
    art += `<rect x="${x}" y="${iv.y}" width="${w}" height="20" rx="4" fill="${iv.hit ? '#ffffff' : '#e2e8f0'}" stroke="${stroke}" stroke-width="${iv.hit ? 2.4 : 1.3}"/>`
    art += `<text x="${x + w + 10}" y="${iv.y + 15}" font-size="11.5" font-weight="700" fill="${iv.hit ? '#059669' : '#64748b'}">${iv.label}${iv.hit ? '  — hit' : ''}</text>`
  }
  art += `<line x1="${X(0)}" y1="246" x2="${X(26)}" y2="246" stroke="#94a3b8" stroke-width="1.3"/>`
  for (const t of [0, 5, 7, 10, 15, 20, 25]) {
    art += `<line x1="${X(t)}" y1="246" x2="${X(t)}" y2="254" stroke="#94a3b8" stroke-width="1.3"/>`
    art += `<text x="${X(t)}" y="270" text-anchor="middle" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<text x="520" y="304" text-anchor="middle" font-size="11.5" fill="#334155">[4, 9] and [8, 12] pierce the band — the walk reports both · [1, 6] ends at 6, one unit short of the query low 7</text>`
  art += `<text x="520" y="332" text-anchor="middle" font-size="11.5" fill="#64748b">[11, 15], [16, 21] and [19, 24] all begin past 10 — the walk checked them and reported nothing there</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 360" role="img" aria-label="The overlap query [7, 10] drawn as a shaded violet band with dashed edges at 7 and 10 over the six witness bars, true to scale. The bars 4 to 9 and 8 to 12 pierce the band and are outlined green as hits. The bar 1 to 6 ends at 6, one unit short of the query low, and the bars 11 to 15, 16 to 21 and 19 to 24 all begin after the window closes at 10, so all four are greyed as misses. The brute-force read of the six bars confirms exactly the two green hits, matching the walk's reported set." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">SOLUTION — THE [7, 10] BAND: TWO HITS, FOUR MISSES</text>
  ${art}
</svg>`
}

export const blocks53c: Block[] = [
  {
    kind: 'heading',
    text: 'The exercise ladder: reads, traces, and design arguments',
  },
  {
    kind: 'para',
    text: 'The ladder climbs the way the lesson built: the four Level 1 questions are pure field reads — no walk, just the chips and stamps recited with their arithmetic checked; the four Level 2 questions are full walk traces on the witness, with every size carry and every accumulator charge shown line by line; the four Level 3 questions are the design arguments — the rotation audit made general, a new question answered by an old field, the cost census with and without the augmentation, and the failure mode that proves the maintenance law is the correctness argument. Every solution walks the pinned numbers: the size map 20 → 7, 8 → 3, 26 → 3, leaves → 1; the select and rank walks; the interval set [4, 9], [1, 6], [16, 21], [8, 12], [19, 24], [11, 15]; and the four brute-forced overlap answers. Work each question before opening its solution — the witness is small enough to check every claim by hand, which is exactly why it was chosen.',
  },
  {
    kind: 'exercises',
    title: 'Twelve questions in three rungs',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Read the size map straight off the witness tree: state size(20), size(8), size(26) and every leaf\'s size, and verify each from the children\'s chips alone — no walking.',
            solution: [
              'Start at the root: 20\'s left child 8 carries chip 3 and its right child 26 carries chip 3, so the recurrence gives size(20) = 1 + 3 + 3 = 7 — the whole register, counted at the root.',
              'Check the depth-1 nodes: 8 roots itself plus the two leaves 3 and 12, so size(8) = 1 + 1 + 1 = 3; the identical arithmetic over children 23 and 31 gives size(26) = 3.',
              'Every leaf counts only itself: 3, 12, 23 and 31 each carry size 1, because the empty subtrees below them contribute 0.',
              'Cross-check the map for internal consistency: the full map reads 20 → 7, 8 → 3, 26 → 3, 3 → 1, 12 → 1, 23 → 1, 31 → 1, and 3 + 3 + 1 = 7 confirms the root\'s split accounts for every node exactly once.',
            ],
            answer: 'size(20) = 7, size(8) = size(26) = 3, and 3, 12, 23, 31 all carry 1 — every chip re-derives as one plus its two children\'s chips.',
          },
          {
            q: 'Without any in-order walk, run the size carries for select(1) and select(7) on the witness, and cross-check both against the sorted list 3, 8, 12, 20, 23, 26, 31.',
            solution: [
              'select(1) enters at the root with i = 1: the left subtree carries size 3 and 1 ≤ 3, so the walk descends left with i unchanged — left turns subtract nothing.',
              'At 8 the left subtree carries size 1 and 1 ≤ 1, so the walk descends left again; at 3 the left subtree is empty and i = 1 = 0 + 1 fires the stop case — select(1) = 3, the leftmost key.',
              'select(7) enters at the root with i = 7: the left size is 3 and 7 exceeds 3 + 1, so the walk goes right shedding four keys, i = 7 − 4 = 3; at 26 the left size is 1 and 3 exceeds 1 + 1, so it goes right again with i = 3 − 2 = 1; at 31, i = 1 = 0 + 1 stops the walk — select(7) = 31, the rightmost key.',
              'Both answers match the sorted list\'s first and last entries, and both walks ran one root-to-leaf path each — the extremes of the order cost the same logarithmic price as any middle rank.',
            ],
            answer: 'select(1) = 3 and select(7) = 31, each landed by a single path — the carries subtracted 4 then 2 on the right-hand walk and nothing on the left-hand walk.',
          },
          {
            q: 'Read the max-high stamp at every node of the interval tree — root 8 with children 4 and 16, 4 holding 1, 16 holding 11 and 19 — and explain why the root and node 16 both stamp 24 while node 4 stamps only 9.',
            solution: [
              'Start from the leaves: node 1 holds only [1, 6] and stamps 6; node 11 holds only [11, 15] and stamps 15; node 19 holds only [19, 24] and stamps 24 — a leaf\'s stamp is its own high.',
              'Node 4 re-derives from itself and its left child: max(9, 6) = 9 — its own interval [4, 9] supplies the stamp because [1, 6] reaches only 6.',
              'Node 16 re-derives from itself and both children: max(21, 15, 24) = 24 — its own high 21 loses to the 24 stamped by its right child 19, which is exactly why the root and 16 agree on 24 while 4 does not.',
              'The root 8 re-derives max(12, 9, 24) = 24 over its left stamp 9 and right stamp 24 — and the root\'s stamp must always equal the global maximum, because the root\'s subtree is the whole set.',
            ],
            answer: 'stamps: 1 → 6, 4 → 9, 11 → 15, 19 → 24, 16 → 24, 8 → 24; 16 inherits its 24 from the [19, 24] leaf beneath it, and the root\'s 24 is the global max-high.',
          },
          {
            q: 'A node\'s local rank inside its own subtree is size(left) + 1. Read the local rank of node 8 and of node 23 off the witness, and connect each to that node\'s global rank.',
            solution: [
              'Node 8\'s left subtree is the single leaf 3 with size 1, so 8\'s local rank is 1 + 1 = 2: inside the subtree 8 roots, the in-order walk emits 3, then 8 — 8 is the 2nd smallest of the three nodes it governs.',
              'Globally, rank(8) counts every key at most 8 — exactly {3, 8} — so rank(8) = 2: the local rank survives unchanged because nothing outside 8\'s subtree sits smaller than 8.',
              'Node 23 is a leaf, so its local rank is 0 + 1 = 1 — it is the smallest node of its own subtree — yet globally rank(23) = 5, because the four keys 3, 8, 12 and 20 all precede it in the whole order.',
              'The pair teaches the scope split: size(left) + 1 is the node\'s position among its own descendants, and the global rank is that position plus whatever a rank walk charges on the right turns above it — select and rank read the same order at two different scopes.',
            ],
            answer: 'local ranks: node 8 → 2, node 23 → 1; global ranks: rank(8) = 2 and rank(23) = 5 — local position plus the charges accumulated above.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace select(6) on the witness with every size carry shown: which nodes does the walk visit, what does each compare read, and which key does it return?',
            solution: [
              'Enter at the root 20 with i = 6: the left subtree carries size 3, and 6 exceeds 3 + 1, so the walk goes right and pays the carry — i = 6 − (3 + 1) = 2, having discarded exactly the four keys 3, 8, 12 and 20.',
              'At 26 the left subtree carries size 1 (the leaf 23), and the carried rank i = 2 equals 1 + 1: the stop case fires, because within 26\'s own subtree the 2nd smallest is the node 26 itself.',
              'select(6) = 26 — the walk visited two nodes, made one subtraction, and never touched the left subtree of the root.',
              'Cross-check against the in-order list 3, 8, 12, 20, 23, 26, 31: the 6th entry is 26 — the carries agree with the brute reading, and the cost was one path against a plain tree\'s Θ(n) traversal.',
            ],
            answer: 'select(6) = 26 — right at the root with i = 6 − 4 = 2, then the stop case i = size(left) + 1 at 26.',
            figures: [
              {
                caption: 'The select(6) solution walk: at 20 the compare chip sheds four keys (i = 6 − 4 = 2 on the violet right turn); at 26 the compare chip reads i = 2 = 1 + 1 and stops (green ring) — two nodes visited, one carry subtracted.',
                svg: alg53SelectSolSvg(),
              },
            ],
          },
          {
            q: 'Trace rank(12) on the witness with the accumulator shown at every step: which turns are charged, which are free, and what does the walk return?',
            solution: [
              'Enter at the root 20 with the accumulator at 0: 12 is smaller than 20, so the walk descends left and charges nothing — every key in 20\'s right subtree exceeds 12 and belongs after it in the order.',
              'At 8: 12 exceeds 8, so the walk charges the whole left subtree of 8 plus 8 itself — size(3) + 1 = 1 + 1 = 2, accumulator 2 — and descends right.',
              'At 12 the keys match: the walk adds 12\'s own left contribution, size(empty) + 1 = 1, and stops — the accumulator reads 3.',
              'rank(12) = 3, and the honest check is the set {3, 8, 12}: exactly three keys sit at most 12, the walk charged only right turns (one at 8) plus the final match, and the free left turn at the root is what kept the count from double-charging.',
            ],
            answer: 'rank(12) = 3 — a free left turn at 20, a charge of 2 at 8, a charge of 1 at 12.',
          },
          {
            q: 'Trace the interval-tree walk for the query [7, 10] on the witness: which nodes does it visit, which subtree does a stamp dismiss, and which intervals does it report?',
            solution: [
              'Enter at the root 8: the node\'s own interval [8, 12] overlaps [7, 10] (8 ≤ 10 and 7 ≤ 12) — report it immediately; the left subtree stamps 9, which reaches the query low 7, so the walk must descend left first because an overlap may hide there.',
              'At 4: [4, 9] overlaps [7, 10] (4 ≤ 10 and 7 ≤ 9) — report it; node 4\'s left child stamps 6, which falls short of 7, so the subtree rooted at 1 is dismissed whole without entering.',
              'Back at the root, the walk enters the right subtree (stamp 24 reaches 7): at 16, [16, 21] begins past the window (16 exceeds 10) — no overlap; its left child 11 stamps 15 and holds [11, 15], which also begins past 10, and its right child 19 fails the same way.',
              'The reported set is {[4, 9], [8, 12]} — five nodes visited (8, 4, 16, 11, 19), one subtree pruned by a single stamp — and the brute-force read of the six bars confirms exactly those two hits.',
            ],
            answer: '[7, 10] overlaps [4, 9] and [8, 12]; the walk reports both, dismisses the subtree rooted at 1 by its stamp 6, and checks the three late bars without a hit.',
            figures: [
              {
                caption: 'The [7, 10] solution band over the six true-to-scale bars: [4, 9] and [8, 12] pierce the window (green hits); [1, 6] ends at 6, one unit short, and [11, 15], [16, 21], [19, 24] all begin past 10 (greyed misses).',
                svg: alg53IntervalSolSvg(),
              },
            ],
          },
          {
            q: 'Trace the interval-tree walk for the query [13, 18] and justify every decision with a stamp or a predicate comparison: which subtrees are skipped, and what set does the walk report?',
            solution: [
              'Enter at the root 8: [8, 12] does not overlap [13, 18] because 12 falls short of 13, and the left subtree stamps 9 — below the query low — so the entire subtree rooted at 4 is skipped without a single node entered; the walk goes right.',
              'At 16: [16, 21] overlaps (16 ≤ 18 and 13 ≤ 21) — report it; the left child stamps 15, which reaches 13, so the walk descends left first as the law demands.',
              'At 11: [11, 15] overlaps (15 ≥ 13 and 11 ≤ 18) — report it; node 11 has no children and the walk climbs back to 16.',
              'Right to 19: [19, 24] begins after the window closes (19 exceeds 18) — no overlap, no children, and the walk ends.',
              'The reported set is {[11, 15], [16, 21]} from four nodes visited — the two hits match the brute-forced answer exactly, and the pruning dismissed both [4, 9] and [1, 6] on the strength of one integer, the stamp 9.',
            ],
            answer: '[13, 18] overlaps [11, 15] and [16, 21]; the walk visits 8 → 16 → 11 → 19 and skips the {4, 1} subtree whole by its stamp 9.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the rotation-preservation argument in general — a rotation re-derives exactly two size fields in O(1) — and then instantiate it on the witness: rotate the root 20 right, list every node\'s size after the rotation, and say which two re-derived and which five were untouched.',
            solution: [
              'Count the structural damage first: a right rotation at x lifting y = x.left changes exactly three child pointers — x\'s left slot takes y\'s old right subtree, y\'s right slot takes x, and x\'s parent\'s link switches to y — so no node outside the pair {x, y} changes subtree membership.',
              'The promoted y now roots precisely x\'s old subtree — the same node set under a new root — so y\'s size re-derives as the old size(x), a single field copy with no arithmetic.',
              'The demoted x re-derives from its new children: size(x) = size(new left) + size(right) + 1, where the new left is y\'s borrowed old right subtree and the right is untouched — one recurrence application, O(1).',
              'Instantiate on the witness — rotate the root 20 right: 8 takes the root and re-derives to 7 (it inherited the entire tree, the old root\'s chip copied); 20 re-derives from its new children as 1 + 1 + 3 = 5 (itself, the leaf 12 that slid beneath it, and its untouched right subtree 26 of size 3).',
              'The other five chips are untouched and stay true: 3 → 1, 12 → 1, 23 → 1, 26 → 3, 31 → 1 — seven sizes, two re-derivations, five survivors, and the in-order sequence 3, 8, 12, 20, 23, 26, 31 identical before and after, which is the rotation\'s own contract.',
            ],
            answer: 'A rotation re-derives exactly the promoted child and the demoted parent in O(1); on the witness, 8 → 7 and 20 → 5, with 3, 12, 23, 26, 31 untouched — so insertion keeps its O(lg n) bill with the field installed.',
          },
          {
            q: 'Design essay: the tree already carries sizes — what single computation answers "how many keys lie in the range [a, b]?", what is its cost, and why would a dedicated per-range field be the wrong design? Verify your answer on the witness for [8, 23] and [12, 26].',
            solution: [
              'No new field is needed: rank(k) counts the keys at most k, so the keys inside [a, b] number rank(b) − rank(a) + 1 whenever a and b are themselves stored keys — the two endpoint ranks bracket the range, and the + 1 restores the lower endpoint that the subtraction discards.',
              'Each rank is one accumulator walk, one root-to-leaf path — so the range count costs two walks, O(lg n) under seat 5.2\'s height contract, with zero additional field work.',
              'Verify on the witness for [8, 23]: rank(23) = 5 (charges 4 at the root, 1 at 23) and rank(8) = 2 (the match at 8 adds 1 + 1), so the count is 5 − 2 + 1 = 4 — and the key set {8, 12, 20, 23} confirms exactly four.',
              'Verify for [12, 26]: rank(26) = 6 and rank(12) = 3 give 6 − 3 + 1 = 4, matching {12, 20, 23, 26} — two different ranges, both counted correctly by the same two-walk computation.',
              'The design verdict: a dedicated field storing per-range answers would have to anticipate every possible [a, b] — an exponential family of questions — while the sizes already installed answer the whole family with two logarithmic walks; the augmentation lesson is to store the SUMMARY, not the answers.',
            ],
            answer: 'Keys in [a, b] = rank(b) − rank(a) + 1 — two O(lg n) walks on the existing field; on the witness, [8, 23] → 4 and [12, 26] → 4, both verified against the key sets.',
          },
          {
            q: 'Cost census: compare the interval-tree walk against the same tree with the max-high field stripped out. What can a stamp-less walk still do, what does it lose, and what does the witness census measure for each of the four pinned queries with the field installed?',
            solution: [
              'Strip the stamps and the walk loses its only evidence about subtrees: a node knows its own interval but nothing about what its children hide, so the left-first rule has no way to dismiss anything and the search degenerates toward reading every node — O(n) in the worst case, the in-order census all over again.',
              'With the field installed, the pruning is measurable on the witness: the [22, 26] walk visits only 8, 16 and 19 — three of six nodes — because the root\'s left subtree stamps 9, short of 22, and node 16\'s left child stamps 15, also short of 22, so both are dismissed without entering.',
              'The full census with stamps: [13, 18] visits 4 of 6 (the {4, 1} subtree pruned), [22, 26] visits 3 of 6 (two dismissals), [7, 10] visits 5 of 6 (node 1 pruned by its stamp 6), and the point query [5, 5] visits all 6 — nothing prunable, because every stamp reaches 5.',
              'The honest asymmetry: finding ONE overlap is the clean bill — a single pruned path, O(lg n) under the height contract — while enumerating all k overlaps genuinely pays for the k reports on top of the pruned path; the stamps save subtrees, not reports.',
              'The census\'s discipline stands behind all of it: every reported set was brute-forced against the six bars before the walk claimed it — at witness scale the ground truth is checkable by eye, and that is what makes the pruning numbers trustworthy rather than anecdotal.',
            ],
            answer: 'Stamp-less, the walk cannot prune (O(n) worst case); with stamps, the witness queries visit 3, 4, 5 and 6 of 6 nodes — one-overlap search is O(lg n), enumeration pays for its k reports, and every set was brute-verified.',
          },
          {
            q: 'The stale-field failure: run the witness insert order 20, 8, 26, 3, 12, 23, 31 but skip the path bumps on the insert of 12 alone. State the stored (stale) map, trace select(4) on the lying tree, and explain why the O(1) rotation law and the path bumps are the correctness argument rather than bookkeeping hygiene.',
            solution: [
              'The skipped bumps hit exactly the search path of 12: the stored map now reads 20 → 6 and 8 → 2 — each one short of the truth — while 3 → 1, 12 → 1, 23 → 1, 26 → 3, 31 → 1 remain correct.',
              'Ask the lying tree for select(4): at the root it reads the STALE left size 2, so i = 4 exceeds 2 + 1 and the walk goes right, subtracting the false carry — i = 4 − 3 = 1; the walk has just been told that only two keys sit left of 20, which is a lie.',
              'At 26 the left child 23 carries a true size 1, and i = 1 ≤ 1 descends left; at 23, i = 1 = 0 + 1 fires the stop case — the lying tree answers select(4) = 23, while the true 4th smallest is 20.',
              'The failure is silent: no crash, no negative size, no signal at all — just a wrong key returned with total confidence, because a walk is only as honest as the fields it reads on the way down.',
              'That is the closing argument of the augmentation principle: the O(1) rotation re-derivation and the one-bump-per-path-node maintenance are what KEEP the field true, and keeping it true is what makes select and rank correct — the maintenance bill is tiny, and skipping any part of it voids every answer built on the field.',
            ],
            answer: 'Stale map 20 → 6, 8 → 2; select(4) walks to 23 instead of the true 20 — a silent wrong answer, which is why the cheap O(1) + O(lg n) maintenance is the correctness argument itself.',
          },
        ],
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Five checks on the augmentation principle',
    items: [
      {
        q: 'In an order-statistic tree, what exactly does the size field at a node count?',
        options: [
          'The number of nodes in the subtree rooted at that node, itself included',
          'The number of edges on the longest path from the node down to a leaf',
          'The number of keys stored strictly to the left of the node in the whole tree',
          'The number of red nodes in the subtree rooted at that node',
          'The number of rotations the node has survived since it was inserted',
        ],
        answer: 0,
        explain: 'A is the definition: size(x) = size(left) + size(right) + 1 counts every node at or below x — the witness root 20 carries 7, the whole tree, and every leaf carries 1. B describes height, a different reading entirely (the witness has height 2 at every leaf); C describes a prefix count, which is what rank computes by walking, not what the field stores; D confuses the size field with the red-black coloring, which knows nothing about counts; E is fiction — rotations repair two fields, they are never counted into one. The recurrence is the tell: only A makes size(left) + size(right) + 1 mean anything.',
      },
      {
        q: 'An OS-SELECT walk arrives at a node whose left subtree carries size s. When does it stop and return that node?',
        options: [
          'Whenever i is less than s — the answer must be somewhere in the left subtree',
          'Whenever i exceeds s — the answer must be somewhere in the right subtree',
          'Exactly when i = s + 1 — the node itself is the i-th smallest of its own subtree',
          'Whenever the node is a leaf — the walk has run out of tree to descend',
          'Exactly when i = s — the left subtree already holds i keys in total',
        ],
        answer: 2,
        explain: 'C is the stop case: the s keys smaller than x all sit in its left subtree, so x is the (s + 1)-th smallest where it stands — the witness\'s select(4) fires this at the root, left size 3 and i = 4 = 3 + 1. A mixes up the left case (i ≤ s descends left, it does not stop) and misstates the boundary; B describes the right case, which subtracts s + 1 and descends; D is a non-rule — select(4) stopped at a root with two subtrees, and a leaf stop only coincides with i = 1; E is off by one: i = s means the answer is the largest key of the LEFT subtree, not the node itself. The three cases partition on i versus s + 1, and only C is the stop.',
      },
      {
        q: 'On the witness tree — sizes 20 → 7, 8 → 3, 26 → 3, leaves 1 — what does select(4) return, and why?',
        options: [
          '12, because the three smallest keys 3, 8, 12 sit left of the root',
          '8, because i = 4 exceeds the left size 3 by exactly one and left turns subtract',
          '26, because i = 4 forces the walk into the right subtree carrying ranks 5 through 7',
          '20 — the root itself: the left subtree carries size 3, so i = 4 = 3 + 1 is the stop case on the first node',
          '23, because rank(23) = 5 and one less than a rank points at the key of that rank',
        ],
        answer: 3,
        explain: 'D is the pinned walk: at 20 the left size is 3, so ranks 1 through 3 live left and the 4th is the node itself — i = 4 = 3 + 1, stop, one node visited. A names the 3rd smallest, not the 4th, and confuses "the keys left of the root" with the rank arithmetic; B gets the case backwards — i = 4 does not exceed 3 + 1, it equals it, and left turns subtract nothing anyway; C misreads the right subtree\'s ranks, which begin at 5, not at 4; E welds two unrelated facts together — rank(23) = 5 is true, but select(5) = 23 and select(4) = 20, and "one less than a rank" is not a rule of the walk. The in-order list settles it: 3, 8, 12, 20 — position 4 is the root.',
      },
      {
        q: 'On the same witness, rank(23) = 5. Which walk produces that accumulator honestly?',
        options: [
          'Add one at every node on the path — 20, 26, 23 — for a total of 3, then add 2 for the subtree sizes',
          'At 20: 23 exceeds 20, add size(8) + 1 = 4 and go right; at 26 go left, adding nothing; at 23 add 0 + 1 — the accumulator reads 5',
          'Read size(23) directly — the field already stores the rank, so no walk is needed',
          'Count the keys in the root\'s left subtree (3), then add every key on the path (3) — a total of 6',
          'Descend left from the root counting smaller keys as you go, then add the key 23 itself at the end',
        ],
        answer: 1,
        explain: 'B is the pinned walk: the right turn at the root charges the whole left subtree plus the root (3 + 1 = 4), the left turn at 26 is free because everything abandoned there exceeds 23, and the match at 23 adds its own local rank (0 + 1) — 0 + 4 + 1 = 5, the keys {3, 8, 12, 20, 23}. A invents a rule ("one per node") that the walk does not have and then patches the total to fit; C confuses the size field with the rank — size(23) = 1, which is not 5, and no chip stores a global rank; D double-counts: the path keys 26 and 23 are not both smaller than 23, and 3 + 3 = 6 is not 5; E describes a plain-tree in-order crawl, not the augmented walk — descending left from 20 cannot reach 23 at all. Only B charges right turns and nothing else.',
      },
      {
        q: 'An interval-tree walk stands at a node. When must it descend left FIRST, before anything else?',
        options: [
          'Whenever the node itself overlaps the query — the left side may hold more hits',
          'Whenever the left child\'s low key is smaller than the query\'s low endpoint',
          'Whenever the left subtree contains more intervals than the right subtree',
          'Whenever the query\'s high endpoint exceeds the node\'s own high endpoint',
          'Whenever the left subtree\'s max-high reaches the query low — an overlap may hide there',
        ],
        answer: 4,
        explain: 'E is the pinned law: max-high is the largest high in the subtree, so if it reaches the query low, some interval inside may straddle the window\'s left edge and the walk owes the subtree a visit first — the [13, 18] walk descended left at 16 on exactly this test (stamp 15 reaches 13) and found [11, 15]. A has the trigger backwards — the node\'s own overlap is reported when tested, it is not the reason to go left; B is always true of a BST\'s left child and therefore filters nothing; C has no basis — population size carries no information about overlap; D compares the wrong endpoints — the query\'s high against the node\'s high says nothing about whether the LEFT subtree reaches the query\'s low, which is the risk the law guards against. The stamp is the only evidence that licenses or skips the left descent.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The seat closes where it opened, with the contract paying out. Seats 5.1 and 5.2 built the machinery and contracted its logarithm; this seat taught the machinery to carry data — one integer per node, subtree-local by design, maintained at two O(1) re-derivations under the very rotations the guarantee depends on — and the same principle bought two different powers: sizes turned the tree into an order-statistic machine, max-highs turned it into an interval machine, and both turned full-traversal questions into single pruned paths. What every walk here still shares with every walk before it is the comparison: each node visited is a key examined, each decision is an ordering question, and the O(lg n) bill is paid in comparisons. Seat 5.4 attacks the currency itself — trees buy logarithmic comparisons, and hashing asks whether the comparison can be skipped entirely, trading the ordering the trees maintain for arithmetic that lands a key directly in a slot. The augmentation principle carries forward as method — find the field that summarizes the subtree, keep it true, and the machinery reports what you ask — while the next seat changes what a single unit of search work buys.',
  },
]
