import type { Block } from '../../../../src/data/library/types'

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
  art += `<text x="520" y="412" text-anchor="middle" font-size="11.5" fill="#334155">every leaf carries 1 — a subtree of itself alone; 8 and 26 each root three nodes (themselves plus two leaves)</text>`
  art += `<text x="520" y="440" text-anchor="middle" font-size="11.5" fill="#64748b">shape: root 20; 8 with children 3 and 12; 26 with children 23 and 31 — the plain BST on insert order 20, 8, 26, 3, 12, 23, 31</text>`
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
