import type { Block } from '../../../src/data/library/types'

/* Seat 5.4 — “The Balance Problem: AVL”. Part A: the rotation-witness builder
   ds54RotationWitnessSvg() (the sorted arrival 41207 → 43952 → 46546 building
   the right spine — height 2, the root’s balance factor −2, the AVL violation —
   and the left rotation’s before/after: 43952 promoted to the root, 41207 left,
   46546 right, height 1, every BF 0; the census strip: three nodes, two links
   re-directed, one head change) + the FIRST third of the lesson — the balance
   problem recited (lesson 5.3’s degenerate spine = the linked list), the
   balance-factor census (D01, D04) and the rotation witness with its O(1)
   pointer census (D02, D06). */

/* ------------------------------------------------------------------ */
/* THE ROTATION WITNESS — the before tree: the sorted three-key build   */
/* as a right spine (41207 above 43952 above 46546, every node one      */
/* right child, height 2, the root’s BF −2 flagged in warning red —     */
/* the AVL violation, the law wants |BF| ≤ 1); the middle arrow: the    */
/* left rotation at 41207, the RR repair, O(1) pointer turns; the      */
/* after tree: 43952 promoted to the root, 41207 left, 46546 right —   */
/* height 1, every BF 0, the inorder unchanged; the census strip:      */
/* three nodes, two links re-directed, one head change, no data moved.  */
/* ------------------------------------------------------------------ */
function ds54RotationWitnessSvg(): string {
  const W = 1000
  const H = 502
  const R = 33
  const node = (cx: number, cy: number, key: string, stroke: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + key + '</text>'
  const pill = (x: number, y: number, label: string, fill: string): string => {
    const w = 17 + label.length * 7.2
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w.toFixed(1) + '" height="21" rx="10.5" fill="' + fill + '"/>' +
      '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 15) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The rotation witness: on the left, the bookings 41207, 43952 and 46546 inserted in sorted order build a right spine of height 2 with the root reading balance factor −2 — the AVL violation; the middle arrow marks the left rotation at 41207, the RR repair; on the right, the tree after the rotation — 43952 promoted to the root with 41207 at its left and 46546 at its right, height 1, every balance factor 0; the census strip records three nodes, two links re-directed, one head change and no data moved." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The rotation witness — the right spine and the one left turn</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Three bookings in sorted order — 41207, then 43952, then 46546 — build the spine; one left rotation repairs it.</text>' +
    '<text x="16" y="82" font-size="13" font-weight="700" fill="#1e293b">BEFORE — the sorted arrival builds the right spine</text>' +
    '<text x="16" y="100" font-size="12" fill="#64748b">every key larger than the last, every graft to the right</text>' +
    '<line x1="200" y1="160" x2="268" y2="252" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="268" y1="252" x2="336" y2="344" stroke="#64748b" stroke-width="2"/>' +
    node(200, 160, '41207', '#dc2626') +
    node(268, 252, '43952', '#334155') +
    node(336, 344, '46546', '#334155') +
    pill(246, 144, 'BF −2', '#dc2626') +
    pill(314, 236, 'BF −1', '#d97706') +
    pill(382, 328, 'BF 0', '#64748b') +
    '<text x="16" y="398" font-size="12.5" font-weight="700" fill="#dc2626">height 2 — the root reads BF −2: the AVL violation (|BF| ≤ 1 wanted)</text>' +
    '<text x="16" y="418" font-size="12" fill="#64748b">the right spine — the linked list of lesson 5.3 in a three-key dose</text>' +
    '<text x="505" y="230" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">LEFT ROTATION</text>' +
    '<text x="505" y="248" text-anchor="middle" font-size="12" fill="#2563eb">at 41207 — the RR repair</text>' +
    '<line x1="452" y1="262" x2="546" y2="262" stroke="#2563eb" stroke-width="2"/>' +
    '<polygon points="558,262 544,255 544,269" fill="#2563eb"/>' +
    '<text x="505" y="288" text-anchor="middle" font-size="12" fill="#64748b">O(1) — pointer turns</text>' +
    '<text x="505" y="306" text-anchor="middle" font-size="12" fill="#64748b">no data moves</text>' +
    '<text x="584" y="82" font-size="13" font-weight="700" fill="#1e293b">AFTER — the left rotation promotes 43952</text>' +
    '<text x="584" y="100" font-size="12" fill="#64748b">the middle key rises: 41207 left · 46546 right</text>' +
    '<line x1="740" y1="168" x2="655" y2="282" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="740" y1="168" x2="825" y2="282" stroke="#64748b" stroke-width="2"/>' +
    node(740, 168, '43952', '#059669') +
    node(655, 282, '41207', '#334155') +
    node(825, 282, '46546', '#334155') +
    pill(786, 152, 'BF 0', '#059669') +
    pill(701, 290, 'BF 0', '#059669') +
    pill(871, 290, 'BF 0', '#059669') +
    '<text x="584" y="398" font-size="12.5" font-weight="700" fill="#059669">height 1 — the AVL law holds: every BF 0</text>' +
    '<text x="584" y="418" font-size="12" fill="#64748b">the inorder is unchanged: 41207 · 43952 · 46546</text>' +
    '<rect x="16" y="432" width="968" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="454" font-size="13" font-weight="700" fill="#1e293b">THE ROTATION CENSUS — three nodes · two links re-directed · one head change · no data moved</text>' +
    '<text x="32" y="476" font-size="12" fill="#334155">the head re-aims 41207 → 43952 · link 1: 43952.left ← 41207 · link 2: 41207.right ← the null</text>' +
    '</svg>'
  )
}

export const blocks54a: Block[] = [
  { kind: 'heading', text: 'The failure recited — the spine is a linked list' },

  {
    kind: 'para',
    text: 'Lesson 5.3 closed on a confession, and this lesson exists because of it. The binary search tree promised chapter 1’s binary search standing upright as a structure — every comparison a hop down the tree, every search a root-to-leaf walk — but the promise carried a condition the structure itself never checked: the shape depends on the order in which the keys arrive. The Amba Valley roster proved it twice. Inserted in sorted order, the fifteen PNRs built a right spine of fifteen nodes — height 14, every node one right child — and Kiran 47187’s search paid 11 hops for a booking a balanced tree reaches in 4. Rebuilt median-first, the same fifteen keys stood at height 3 and the same search cost 4 hops. Same keys, same insertion discipline, same BST law — and two trees wildly different in height, because the arrival order decided, and the structure had no opinion of its own.',
  },

  {
    kind: 'para',
    text: 'Name the problem precisely, because the whole lesson is its answer. Every binary search tree operation — search, insert, delete — walks a single root-to-node path, so every operation’s worst case is the tree’s height h: the costs are $O(h)$, and the height is the whole story. A chain of n nodes, each node one child, has height n − 1 — lesson 5.2’s skew witness, the linked list wearing a tree’s clothes. The other end is pinned just as firmly: a binary tree with n nodes has height at least $\\lceil \\log_2(n + 1) \\rceil - 1$, which reads 3 at n = 15, because the perfect tree of height 3 holds exactly 15 nodes. The gap between 3 and 14 — eleven levels of pure waste — is the balance problem: the arrival order decides which tree you get, and the structure cannot complain.',
  },

  {
    kind: 'para',
    text: 'The fix this lesson installs is not another build ritual but a law the structure keeps on itself. The median-first rebuild was honest engineering, but it needs the whole sorted roster in hand before the first graft, and a reservation register never has that: bookings arrive one at a time, in whatever order the valley’s passengers choose to book. What the register needs is a tree that repairs its own shape using only local information — the heights of the two subtrees at each node — and the oldest such design is the AVL tree, the first self-balancing search tree: after every operation, every node must satisfy one small inequality on its two subtree heights, and a violation is repaired immediately by a rotation, a local restructuring paid for in a handful of pointer writes. The law is small enough to check node by node and strong enough to pin the whole tree’s height near the logarithm — and the examination register lists it by name beside its younger cousin, the red-black tree, which this lesson crosses but does not duplicate.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'balance factor (BF)', def: 'At a node: height(left subtree) − height(right subtree), with an empty subtree’s height read as −1. The AVL legal band is −1, 0, +1; the BF is a difference of heights, never of node counts.' },
      { term: 'AVL tree', def: 'A binary search tree that keeps the balance law at every node — |BF| ≤ 1 — after every operation, repairing violations with rotations as they arise; named for G. M. Adelson-Velskii and E. M. Landis, who reported it in 1962.' },
      { term: 'height of a subtree', def: 'The number of edges on the longest downward path out of a node; a single node has height 0 and the empty tree −1 — lesson 5.2’s vocabulary, recited because the BF is made of heights.' },
      { term: 'rotation', def: 'A local, order-preserving restructuring among three nodes — one promoted, one demoted — that re-aims parent-child links without moving any record; a constant census of pointer writes, $O(1)$.' },
      { term: 'tipping node', def: 'After a graft, the node closest to the graft whose BF reaches ±2 — the first place the law breaks; the two steps down its taller side (node → child → grandchild) name the repair case.' },
      { term: 'self-balancing tree', def: 'A search tree that enforces its own shape law as operations arrive — no rebuild pass, no foreknowledge of the arrival order; the AVL is the first and the strictest in the register.' },
      { term: 'the AVL violation', def: 'Any node whose BF reaches +2 or −2; the tree is not an AVL tree until a rotation restores the band — two levels of height difference, and nothing milder, is a violation.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The AVL law — the balance factor band',
    text: 'At every node of an AVL tree, BF = height(left) − height(right) must read −1, 0 or +1 — equivalently, the two subtrees’ heights never differ by more than one. The empty subtree reads −1 and a leaf reads 0, so a two-node chain is already legal: the root’s BF is −1 when the child sits at the right, +1 when it sits at the left. The band breaks the moment one side of some node stands two levels above the other. The law is deliberately local — a node checks it from three integers: the left’s height, the right’s height, its own. Its power is global: keeping the band everywhere forces the whole tree to stay close to logarithmic height, the bound this lesson names at its end.',
  },

  {
    kind: 'para',
    text: 'Read the sign convention once, carefully, because every number in this lesson leans on it: the BF is left minus right, so a right-heavy node reads negative and a left-heavy node reads positive. The census of small shapes is then mechanical. A single leaf — say 46546 — has an empty left (height −1) and an empty right (−1), so its BF is (−1) − (−1) = 0. Graft one right child under 41207 and the root reads (−1) − 0 = −1: right-heavy by one level, still inside the band. The band is crossed only at three nodes in a chain: with 41207 above 43952 above 46546, all on right links, the root’s left is empty (−1) while its right subtree has height 1, so the root’s BF is (−1) − 1 = −2. Two levels of difference — that, and nothing milder, is the AVL violation (D01).',
  },

  {
    kind: 'table',
    caption: 'The balance-factor census on the small shapes — how a BF is read, and where the band breaks.',
    head: ['Shape', 'Left height', 'Right height', 'BF at the top node', 'Verdict'],
    rows: [
      ['46546 alone — a leaf', '−1 (empty)', '−1 (empty)', '0', 'legal — the band’s centre'],
      ['41207 with right child 43952 — the two-node chain', '−1 (empty)', '0 (a leaf)', '−1', 'legal — one level of difference'],
      ['41207 → 43952 → 46546 — the right spine', '−1 (empty)', '1 (a chain of two)', '−2', 'VIOLATION — two levels: the AVL violation'],
    ],
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two classic balance-factor misreads',
    text: 'First, the sign: BF is height(left) − height(right), so a spine growing to the right reads −2, not +2 — flip the subtraction and every case name in the register comes out inverted. Second, the units: the BF is a difference of heights, never of node counts. A node whose left subtree is a perfect seven-node tree of height 2 and whose right is a three-node chain of height 2 has BF 0 — balanced, by the law — even though its two sides carry four different numbers of nodes. The law does not care how many nodes each side holds; it cares only how deep they stand. Both misreads are standing examination traps, and both are cheap to dodge: write the two heights, subtract left minus right, read the band.',
  },

  {
    kind: 'para',
    text: 'Now watch the law trip and the repair fire, on the smallest tree that can show both. Three bookings reach the register in sorted order — PNR 41207, then PNR 43952, then PNR 46546 — the same poison that built lesson 5.3’s fifteen-node spine, in a three-key dose. The build is walked graft by graft below, the BF read at every node after every step; when the violation arrives, the repair is read as a census of pointer writes — chapter 3’s linked-list craft, promoted one level up to heal a tree (D02, D06).',
  },

  { kind: 'heading', text: 'The rotation witness — one left turn' },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the three-key witness and its RR repair',
    steps: [
      'Take the first graft: 41207 lands on the empty register as the root — a single node of height 0, BF 0, the law holding with room to spare.',
      'So, the second booking: 43952 rides the search discipline of lesson 5.3 — 43952 is larger than 41207, so the walk turns right, finds the null right link, and grafts there. The root’s left is empty (−1) and its right is a leaf (0): BF(41207) = −1, legal, and the tree’s height is 1.',
      'Now, the third: 46546 walks 41207 (too small — turn right), then 43952 (too small — turn right again), and grafts at the null right link of 43952. Reading the balance factors bottom-up: BF(46546) = 0; BF(43952) = (−1) − 0 = −1; BF(41207) = (−1) − 1 = −2 — the law is broken at the root, the tipping node, and the tree is a right spine of height 2.',
      'Check the case from the two steps of imbalance: from the tipping node 41207, the taller side turns RIGHT to the child 43952, and from 43952 the taller side turns RIGHT again to the grandchild 46546 — Right-Right, the RR case (D03).',
      'Hence the repair: one left rotation at 41207 — 43952 rises to the root, 41207 drops to its left, 46546 stays on the right. The after-tree stands at height 1 with every BF reading 0, and the inorder walk 41207 · 43952 · 46546 is exactly what it was: the rotation re-shaped the tree and re-ordered nothing (lesson 5.3’s inorder law).',
    ],
    answer: 'The three sorted keys build the right spine — height 2, the root’s BF −2, the RR case; one left rotation at 41207 promotes 43952 to the root, and the tree ends at height 1 with every BF 0.',
  },

  {
    kind: 'figure',
    caption: 'The rotation witness: the sorted arrival 41207 → 43952 → 46546 builds the right spine — height 2, the root’s balance factor −2, the AVL violation — and one left rotation at 41207 promotes 43952 to the root: 41207 left, 46546 right, height 1, every balance factor 0. The census strip counts the repair: three nodes, two links re-directed, one head change, no data moved.',
    svg: ds54RotationWitnessSvg(),
  },

  {
    kind: 'para',
    text: 'Read the drawing in the order the machine lives it. On the left, the before-state: the three bookings have built the right spine, every node one right child, and the root’s badge reads BF −2 in warning red — the law’s refusal, the AVL violation. The middle arrow is the entire repair: a left rotation at 41207, the RR case’s answer. On the right, the after-state: 43952 stands at the root with 41207 at its left and 46546 at its right — height 1, every badge reading BF 0, the law holding everywhere. And the strip below the drawing is the census the next paragraph prices: what the machine actually wrote to make the right-hand tree out of the left-hand one.',
  },

  {
    kind: 'para',
    text: 'Why is the rotation allowed to do this? Because it is a re-shape, never a re-sort. The BST law of lesson 5.3 — left subtree below the node, right subtree above, recursively — is a claim about key order, and key order is exactly what the rotation preserves: in the after-tree, 43952’s left subtree holds exactly the keys below 43952 and its right subtree exactly the keys above it. The inorder walk proves it in one line — 41207 · 43952 · 46546 before, 41207 · 43952 · 46546 after, the identical sorted sequence (C03’s law). A rotation may promote a node, demote another and re-aim links; it may never move a key across another. That is what makes it safe to fire without asking the rest of the tree.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The rotation is chapter 3’s craft at a node',
    text: 'Count what the machine wrote, because the count is the whole cost. The register’s head link re-aimed from 41207 to 43952 — one head change. The child 43952’s left link, which was null, now points at 41207 — one re-direction. The old root 41207’s right link, which pointed at 43952, now releases it to the null — the second re-direction. Three pointer writes in total, zero data moves: no booking record was copied, shifted or re-inserted, where chapter 2’s contiguous slab had to ripple a coach-full of records to seat one late booking mid-coach. This is the linked list’s two-write insert, grown one level up — the AVL tree is the linked structure healing itself locally, and that locality is why a rotation is $O(1)$ no matter how large the register has grown (D02, D06).',
  },

  {
    kind: 'para',
    text: 'State the primitive in general, because the register will need it at nodes that are not the root. A left rotation at a node x with right child y promotes y, demotes x to y’s left, and re-homes y’s old left subtree — call it the middle keys, the block that sits between x and y in key order — as x’s new right child. The middle keys must travel with the demotion precisely because they lie between the two nodes: below y but above x, they stay legal at x’s right. In the witness the middle block was empty — 43952 had no left child — which is why the census read so clean: the second re-direction released 41207’s right link to the null. The right rotation is the exact mirror: y rises from the left, x drops to y’s right, and y’s old right subtree re-homes as x’s left.',
  },

  {
    kind: 'algorithm',
    title: 'LEFT-ROTATE — the RR repair at the tipping node',
    lines: [
      { code: 'LEFT-ROTATE(x)', note: 'x is the node whose BF read −2; y is its right child' },
      { code: '  y ← x.right', note: 'the child that rises — the taller side’s head' },
      { code: '  x.right ← y.left', note: 'link 1 re-directed: the middle keys adopt x as their parent' },
      { code: '  y.left ← x', note: 'link 2 re-directed: x drops to y’s left' },
      { code: '  head ← y', note: 'the head change — the parent’s link re-aims; at the root, the register’s head itself' },
      { code: '  re-read the heights and BFs of x and y', note: 'two small integers recomputed in place — the law re-checked locally' },
    ],
    note: 'Three pointer writes, no data moves: the census is O(1) whatever the register holds — D06’s law, witnessed.',
  },

  {
    kind: 'table',
    caption: 'The three-key build as a state trace — the walk, the tree, the root’s balance factor and the verdict after every step.',
    head: ['Step', 'Booking', 'The walk (lesson 5.3’s discipline)', 'The tree after', 'BF at 41207', 'Verdict'],
    rows: [
      ['1', '41207', 'the empty register — graft as the root', '41207 alone, height 0', '0', 'legal'],
      ['2', '43952', '43952 larger than 41207 → the null right link', 'the two-node right chain, height 1', '−1', 'legal — the band holds'],
      ['3', '46546', 'larger than 41207 → larger than 43952 → the null right link', 'the right spine, height 2', '−2', 'VIOLATION — the RR case fires'],
      ['3′', 'the repair', 'one left rotation at 41207', '43952 root · 41207 left · 46546 right, height 1', '0', 'legal — every BF 0'],
    ],
  },

  {
    kind: 'para',
    text: 'One case is down, and it cost three pointer writes and nothing else. But the register’s bookings do not arrive sorted, or rather they arrive in every order the valley can produce, and sorted arrival is only one of the roads to imbalance — the straight right-hand road. A moment’s reflection shows there must be four: the taller path below the tipping node can turn left or right on its first step, and again on its second. The next section pins the four cases, reads each from its two steps, and repairs each with the one primitive just built — one turn for the straight roads, two for the zigzags.',
  },
]
