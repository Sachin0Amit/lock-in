import type { Lesson } from '../../src/data/library/types'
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
  { kind: 'heading', text: 'The failure retold — the spine is a linked list' },

  {
    kind: 'para',
    text: 'Lesson 5.3 closed on a confession — and this lesson exists because of it. The binary search tree had made a big promise. It promised chapter 1’s binary search standing upright as a structure: every comparison a hop down the tree, every search a root-to-leaf walk. But the promise carried a hidden condition, and the structure itself never checked it. The shape depends on the order in which the keys arrive. The Amba Valley roster proved it twice. Watch. Inserted in sorted order, the fifteen PNRs built a right spine of fifteen nodes — height 14, every node one right child — and Kiran 47187’s search paid 11 hops for a booking a balanced tree reaches in 4. Rebuilt median-first, the same fifteen keys stood at height 3, and the same search cost 4 hops. Same keys. Same insertion discipline. Same BST law. Yet two trees wildly different in height. Why? Because the arrival order decided, and the structure had no opinion of its own.',
  },

  {
    kind: 'para',
    text: 'Name the problem precisely, because the whole lesson is its answer. Try one sentence first. Every binary search tree operation — search, insert, delete — walks a single root-to-node path. So every operation’s worst case is the tree’s height h: the costs are $O(h)$, and the height is the whole story. Now the two ends. At the bad end sits a chain of n nodes, each node one child, with height n − 1 — lesson 5.2’s skew witness, the linked list wearing a tree’s clothes. The other end is pinned just as firmly: a binary tree with n nodes has height at least $\\lceil \\log_2(n + 1) \\rceil - 1$, which reads 3 at n = 15, because the perfect tree of height 3 holds exactly 15 nodes. So the gap between 3 and 14 is eleven levels of pure waste — and that gap is the balance problem. The arrival order decides which tree you get, and the structure cannot complain.',
  },

  {
    kind: 'para',
    text: 'So what is the fix? Not another build ritual. This lesson installs a law the structure keeps on itself. The median-first rebuild was honest engineering, but it needs the whole sorted roster in hand before the first graft — and a reservation register never has that. Bookings arrive one at a time, in whatever order the valley’s passengers choose to book. What the register needs is a tree that repairs its own shape using only local information — the heights of the two subtrees at each node. The oldest such design is the **AVL tree**. It is the first **self-balancing tree**: a search tree that keeps its own shape law as operations arrive, with no rebuild pass. After every operation, every node must satisfy one small inequality on its two subtree heights. And a violation is repaired immediately — by a **rotation**, a local restructuring, like two passengers politely swapping seats, paid for in a handful of pointer writes. The law is small enough to check node by node, and strong enough to pin the whole tree’s height near the logarithm. The examination register lists it by name beside its younger cousin, the red-black tree, which this lesson crosses but does not duplicate.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'balance factor (BF)', def: 'At a node: height(left subtree) − height(right subtree), with an empty subtree’s height read as −1. In five-year-old words: look down the left branch, look down the right branch, subtract. The AVL legal band is −1, 0, +1. The BF is a difference of heights, never of node counts.' },
      { term: 'AVL tree', def: 'A binary search tree that keeps the balance law at every node — |BF| ≤ 1 — after every operation, repairing violations with rotations as they arise. It is named for G. M. Adelson-Velskii and E. M. Landis, who reported it in 1962.' },
      { term: 'height of a subtree', def: 'The number of edges on the longest downward path out of a node. A single node has height 0 and the empty tree −1 — lesson 5.2’s vocabulary, recited here because the BF is made of heights.' },
      { term: 'rotation', def: 'A local, order-preserving restructuring among three nodes — one promoted, one demoted — that re-aims parent-child links without moving any record. It costs a constant census of pointer writes, $O(1)$.' },
      { term: 'tipping node', def: 'After a graft, the node closest to the graft whose BF reaches ±2 — the first place the law breaks. The two steps down its taller side (node → child → grandchild) name the repair case.' },
      { term: 'self-balancing tree', def: 'A search tree that enforces its own shape law as operations arrive — no rebuild pass, no foreknowledge of the arrival order. The AVL is the first and the strictest in the register.' },
      { term: 'the AVL violation', def: 'Any node whose BF reaches +2 or −2. The tree is not an AVL tree until a rotation restores the band — two levels of height difference, and nothing milder, is a violation.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The AVL law — the balance factor band',
    text: 'At every node of an AVL tree, BF = height(left) − height(right) must read −1, 0 or +1 — equivalently, the two subtrees’ heights never differ by more than one. In five-year-old words: stand on any node and look down its two branches. Count the steps each branch reaches down — that count is the **height of a subtree**. The two counts may be equal. One branch may reach one step deeper. Never two. That is the whole law. The empty subtree reads −1 and a leaf reads 0, so a two-node chain is already legal: the root’s BF is −1 when the child sits at the right, +1 when it sits at the left. The band breaks the moment one side of some node stands two levels above the other. And the law is deliberately local — a node checks it from three integers: the left’s height, the right’s height, its own. Its power is global: keeping the band everywhere forces the whole tree to stay close to logarithmic height — the bound this lesson names at its end.',
  },

  {
    kind: 'para',
    text: 'Read the sign convention once, carefully — every number in this lesson leans on it. The **balance factor (BF)** is left minus right. So a right-heavy node reads negative, and a left-heavy node reads positive. With the sign in hand, the census of small shapes is mechanical. A single leaf — say 46546 — has an empty left (height −1) and an empty right (−1). Its BF is (−1) − (−1) = 0. Now graft one right child under 41207. The root reads (−1) − 0 = −1: right-heavy by one level, still inside the band. The band is crossed only at three nodes in a chain. Put 41207 above 43952 above 46546, all on right links. The root’s left is empty (−1), while its right subtree has height 1 — so the root’s BF is (−1) − 1 = −2. Two levels of difference — that, and nothing milder, is the **AVL violation** (D01).',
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
    text: 'Two traps, and the examination room loves them both. First, the sign. BF is height(left) − height(right), so a spine growing to the right reads −2, not +2. Flip the subtraction, and every case name in the register comes out inverted. Second, the units. The BF is a difference of heights, never of node counts. Picture a node whose left subtree is a perfect seven-node tree of height 2, and whose right is a three-node chain of height 2. Its BF is 0 — balanced, by the law — even though its two sides carry four different numbers of nodes. The law does not care how many nodes each side holds. It cares only how deep they stand. Both misreads are standing examination traps, and both are cheap to dodge: write the two heights, subtract left minus right, read the band.',
  },

  {
    kind: 'para',
    text: 'Now watch the law trip — and watch the repair fire. The stage is the smallest tree that can show both. Three bookings reach the register in sorted order: PNR 41207, then PNR 43952, then PNR 46546. It is the same poison that built lesson 5.3’s fifteen-node spine, in a three-key dose. The build is walked graft by graft below, with the BF read at every node after every step. And when the violation arrives, the repair is read as a census of pointer writes — chapter 3’s linked-list craft, promoted one level up to heal a tree (D02, D06).',
  },

  { kind: 'heading', text: 'The rotation witness — one left turn' },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the three-key witness, then its RR repair',
    steps: [
      'Take the first graft. 41207 lands on the empty register as the root — a single node of height 0, BF 0, the law holding with room to spare.',
      'So, the second booking. 43952 rides the search discipline of lesson 5.3 — 43952 is larger than 41207, so the walk turns right, finds the null right link, and grafts there. Now read the root: its left is empty (−1) and its right is a leaf (0). BF(41207) = −1, legal, and the tree’s height is 1.',
      'Now, the third. 46546 walks 41207 (too small — turn right), then 43952 (too small — turn right again), and grafts at the null right link of 43952. Reading the balance factors bottom-up: BF(46546) = 0; BF(43952) = (−1) − 0 = −1; BF(41207) = (−1) − 1 = −2. The law is broken at the root — the **tipping node**, the first place the law breaks — and the tree is a right spine of height 2.',
      'Check the case from the two steps of imbalance. From the tipping node 41207, the taller side turns RIGHT to the child 43952. From 43952, the taller side turns RIGHT again to the grandchild 46546. Right, then Right: Right-Right, the RR case (D03).',
      'Hence the repair: one left rotation at 41207. 43952 rises to the root, 41207 drops to its left, and 46546 stays on the right. The after-tree stands at height 1 with every BF reading 0 — and the inorder walk 41207 · 43952 · 46546 is exactly what it was. The rotation re-shaped the tree and re-ordered nothing (lesson 5.3’s inorder law).',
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
    text: 'Read the drawing in the order the machine lives it. On the left is the before-state: the three bookings have built the right spine, every node one right child, and the root’s badge reads BF −2 in warning red — the law’s refusal, the AVL violation. The middle arrow is the entire repair: a left rotation at 41207, the RR case’s answer. On the right is the after-state: 43952 stands at the root, with 41207 at its left and 46546 at its right — height 1, every badge reading BF 0, the law holding everywhere. And the strip below the drawing? That is the census the next paragraph prices: what the machine actually wrote to make the right-hand tree out of the left-hand one.',
  },

  {
    kind: 'para',
    text: 'Why is the rotation allowed to do this? Because it is a re-shape, never a re-sort. Recall the BST law of lesson 5.3: left subtree below the node, right subtree above, recursively. That law is a claim about key order — and key order is exactly what the rotation preserves. In the after-tree, 43952’s left subtree holds exactly the keys below 43952, and its right subtree exactly the keys above it. The inorder walk proves it in one line: 41207 · 43952 · 46546 before, 41207 · 43952 · 46546 after — the identical sorted sequence (C03’s law). So a rotation may promote a node, demote another, and re-aim links. It may never move a key across another. That is what makes it safe to fire without asking the rest of the tree.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The rotation is chapter 3’s craft at a node',
    text: 'Count what the machine wrote, because the count is the whole cost. Write one: the register’s head link re-aims from 41207 to 43952 — one head change. Write two: the child 43952’s left link, which was null, now points at 41207 — one re-direction. Write three: the old root 41207’s right link, which pointed at 43952, now releases it to the null — the second re-direction. Three pointer writes in total, zero data moves. No booking record was copied, shifted or re-inserted — where chapter 2’s contiguous slab had to ripple a coach-full of records to seat one late booking mid-coach. This is the linked list’s two-write insert, grown one level up. The AVL tree is the linked structure healing itself locally, and that locality is why a rotation is $O(1)$ no matter how large the register has grown (D02, D06).',
  },

  {
    kind: 'para',
    text: 'Now state the primitive in general, because the register will need it at nodes that are not the root. A left rotation at a node x with right child y promotes y, demotes x to y’s left, and re-homes y’s old left subtree — call it the middle keys, the block that sits between x and y in key order — as x’s new right child. Why must the middle keys travel with the demotion? Because they lie between the two nodes: below y but above x, they stay legal at x’s right. In the witness the middle block was empty — 43952 had no left child — which is why the census read so clean: the second re-direction released 41207’s right link to the null. And the right rotation is the exact mirror: y rises from the left, x drops to y’s right, and y’s old right subtree re-homes as x’s left.',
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
    text: 'One case is down, and it cost three pointer writes and nothing else. But the register’s bookings do not arrive sorted — or rather, they arrive in every order the valley can produce. Sorted arrival is only one of the roads to imbalance: the straight right-hand road. A moment’s reflection shows there must be four. The taller path below the tipping node can turn left or right on its first step, and again on its second. The next section pins the four cases. It reads each from its two steps, and repairs each with the one primitive just built — one turn for the straight roads, two for the zigzags.',
  },
]

/* Seat 5.4 — “The Balance Problem: AVL”. Part B: the four-cases builder
   ds54FourCasesSvg() (the LL / RR / LR / RL panels — the tipping node z, the
   child y, the grandchild x, the two direction steps spelled per panel, the
   repair recipe, the witness arrival order, and the shared destination strip:
   43952 root, 41207 left, 46546 right) + the MIDDLE third of the lesson — the
   four cases read from the two steps of imbalance (D03), the LR walk worked
   (Illustration 2), the AVL-INSERT algorithm with the four-way dispatch, the
   fence-not-treadmill honesty (an insert that rotates nothing) and the AVL
   height bound with the derivation of one insert’s price (D04, D06). */

/* ------------------------------------------------------------------ */
/* THE FOUR CASES — four panels in a 2 × 2 grid: LL (right rotation),    */
/* RR (left rotation), LR (left at the child, then right at the node),  */
/* RL (right at the child, then left at the node). Each panel draws    */
/* the tipping node z with its child y and grandchild x on the two     */
/* steps of the taller path, spells the two turns, pins BF(z) = ±2,    */
/* gives the repair and the witness arrival order of the three keys    */
/* 41207 / 43952 / 46546. The bottom strip: all four roads end at      */
/* one tree — 43952 root, 41207 left, 46546 right, height 1, every     */
/* BF 0.                                                                */
/* ------------------------------------------------------------------ */
function ds54FourCasesSvg(): string {
  const W = 1000
  const H = 548
  const r = 19
  const circle = (cx: number, cy: number, label: string, stroke: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + label + '</text>'

  const panel = (
    px: number,
    py: number,
    header: string,
    sub: string,
    d1: string,
    d2: string,
    bfz: string,
    repair1: string,
    repair2: string,
    witness: string,
  ): string => {
    const zx = px + (d1 === 'L' ? 186 : 62)
    const yx = px + 124
    const xx = px + (d2 === 'L' ? 62 : 186)
    const zy = py + 84
    const yy = py + 140
    const xy = py + 196
    const e1mx = (zx + yx) / 2
    const e2mx = (yx + xx) / 2
    return (
      '<rect x="' + px + '" y="' + py + '" width="472" height="206" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (px + 16) + '" y="' + (py + 26) + '" font-size="13" font-weight="700" fill="#1e293b">' + header + '</text>' +
      '<text x="' + (px + 16) + '" y="' + (py + 44) + '" font-size="12" fill="#64748b">' + sub + '</text>' +
      '<line x1="' + zx + '" y1="' + zy + '" x2="' + yx + '" y2="' + yy + '" stroke="#94a3b8" stroke-width="2"/>' +
      '<line x1="' + yx + '" y1="' + yy + '" x2="' + xx + '" y2="' + xy + '" stroke="#94a3b8" stroke-width="2"/>' +
      circle(zx, zy, 'z', '#dc2626') +
      circle(yx, yy, 'y', '#334155') +
      circle(xx, xy, 'x', '#334155') +
      '<text x="' + (e1mx + 9) + '" y="' + (py + 106) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">' + d1 + '</text>' +
      '<text x="' + (e2mx + 9) + '" y="' + (py + 158) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">' + d2 + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 76) + '" font-size="12" fill="#334155">step 1: z → y turns ' + (d1 === 'L' ? 'LEFT' : 'RIGHT') + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 94) + '" font-size="12" fill="#334155">step 2: y → x turns ' + (d2 === 'L' ? 'LEFT' : 'RIGHT') + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 118) + '" font-size="12.5" font-weight="700" fill="#dc2626">' + bfz + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 140) + '" font-size="12.5" font-weight="700" fill="#059669">' + repair1 + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 158) + '" font-size="12.5" font-weight="700" fill="#059669">' + repair2 + '</text>' +
      '<text x="' + (px + 252) + '" y="' + (py + 180) + '" font-size="12" fill="#64748b">' + witness + '</text>'
    )
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The four AVL cases in four panels: LL, the taller path turning left then left, repaired by one right rotation at the node; RR, right then right, repaired by one left rotation at the node; LR, left then right, repaired by a left rotation at the child then a right rotation at the node; RL, right then left, repaired by a right rotation at the child then a left rotation at the node. Each panel shows the tipping node z, the child y and the grandchild x with the two direction letters on the edges, the balance factor of z at plus two or minus two, and the witness arrival order of the keys 41207, 43952 and 46546. The bottom strip records that all four repairs end at the same tree: 43952 root, 41207 left, 46546 right, height 1, every balance factor 0." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The four cases — the imbalance read in two steps</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">From the tipping node z, walk the taller side two steps — node → child, child → grandchild: the two turns spell the case.</text>' +
    panel(16, 60, 'LL — LEFT, then LEFT', 'the straight left case — one rotation', 'L', 'L', 'BF(z) = +2', 'repair: ONE RIGHT rotation', 'at z — one turn', 'witness: 46546 → 43952 → 41207') +
    panel(512, 60, 'RR — RIGHT, then RIGHT', 'the straight right case — one rotation', 'R', 'R', 'BF(z) = −2', 'repair: ONE LEFT rotation', 'at z — one turn', 'witness: 41207 → 43952 → 46546') +
    panel(16, 286, 'LR — LEFT, then RIGHT', 'the zigzag case — two rotations', 'L', 'R', 'BF(z) = +2', 'repair: LEFT at the child y,', 'THEN RIGHT at z — two turns', 'witness: 46546 → 41207 → 43952') +
    panel(512, 286, 'RL — RIGHT, then LEFT', 'the zigzag case — two rotations', 'R', 'L', 'BF(z) = −2', 'repair: RIGHT at the child y,', 'THEN LEFT at z — two turns', 'witness: 41207 → 46546 → 43952') +
    '<rect x="16" y="502" width="968" height="32" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="500" y="523" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">ALL FOUR ROADS, ONE DESTINATION — 43952 root · 41207 left · 46546 right — height 1, every BF 0</text>' +
    '</svg>'
  )
}

export const blocks54b: Block[] = [
  { kind: 'heading', text: 'The four cases — read the imbalance in two steps' },

  {
    kind: 'para',
    text: 'Imbalance does not always arrive sorted — and the AVL discipline answers with a case census that is read the same way every time. First find the tipping node: the node closest to the fresh graft whose BF has just reached ±2. Then walk down its taller side. The first step, node → child, gives the first letter. The second step, child → grandchild, gives the second. Left then Left spells LL. Right then Right spells RR. Left then Right spells LR. Right then Left spells RL. Four cases: two straight, two zigzag. And the whole identification is two steps of walking from one node — the register reads the road, not the keys (D03). The register’s examination family runs on exactly this census: the three keys 41207, 43952 and 46546, sent in the four tripping orders, are the witnesses drawn below.',
  },

  {
    kind: 'para',
    text: 'The straight cases take one rotation. LL is repaired by a single right rotation at the tipping node. RR — the case this lesson has already witnessed at 41207 — takes a single left rotation: the promotion of the middle key. The zigzag cases take two, and the order is pinned: the child turns first, the node second. LR (left, then right) is repaired by a left rotation at the child, which straightens the zigzag into the LL shape; then a right rotation at the node finishes. RL (right, then left) is repaired by a right rotation at the child, then a left rotation at the node. Both turns are the same primitive built in the last section — each one a three-write census of pointer re-directions. So even a double repair costs a constant handful: two turns, six pointer writes, $O(1)$ altogether (D06).',
  },

  {
    kind: 'figure',
    caption: 'The four cases, each read from the two steps of imbalance below the tipping node z: LL (left, left — one right rotation at z), RR (right, right — one left rotation at z), LR (left, right — left rotation at the child y, then right at z) and RL (right, left — right rotation at the child y, then left at z), with the witness arrival orders of the three keys and the shared destination: 43952 root, 41207 left, 46546 right, height 1, every BF 0.',
    svg: ds54FourCasesSvg(),
  },

  {
    kind: 'para',
    text: 'Read the four panels as one census, and the punchline is the strip beneath them: all four repairs end at the same tree. Send the keys sorted — 41207, then 43952, then 46546 — and the RR repair promotes 43952. Send them in the LL order, or either zigzag order, and the matching repair still lands 43952 at the root, with 41207 left and 46546 right — height 1, every BF 0. So the case name tells you which road the imbalance took. It never tells you where the repair ends. The middle key of the three rises in every case, because that is where the key order wants it. Four roads, one destination. And that is the quiet promise of the whole AVL discipline: the repairs are order-preserving, so the destination is decided by the keys — and only the road is decided by the arrival order.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. The LR zigzag, walked and repaired in two turns',
    steps: [
      'Take the arrival order 46546, then 41207, then 43952. The first graft makes 46546 the root. The second booking is smaller, so it walks left and grafts as the left child. Now read the root: its left is a leaf (height 0) and its right is empty (−1). So BF(46546) = +1 — legal — and the tree’s height is 1.',
      'So, the third booking. 43952 walks 46546 (too large — turn left), then 41207 (too small — turn right), and grafts at the null right link of 41207. Reading bottom-up: BF(43952) = 0; BF(41207) = (−1) − 0 = −1; BF(46546) = height(left = 1) − height(right = −1) = +2. The law is broken at the root.',
      'Now, spell the case from the two steps. From the tipping node 46546, the taller side turns LEFT to the child 41207. From 41207, it turns RIGHT to the grandchild 43952. Left, then Right: Left-Right, the LR case (D03).',
      'Check the repair, turn one. A left rotation at the child 41207 promotes 43952. The subtree becomes 43952 standing above 41207 — exactly the LL shape, locally. Turn two: the right rotation at the node 46546 promotes 43952 to the root.',
      'Hence the after-state: 43952 root, 41207 left, 46546 right — height 1, every BF 0. It is the same tree the sorted witness ended at, reached by a two-turn road. And the inorder 41207 · 43952 · 46546 never changed.',
    ],
    answer: 'The LR order 46546 → 41207 → 43952 tips the root to BF +2; the repair is a left rotation at the child 41207, then a right rotation at 46546 — and the tree ends 43952 root, 41207 left, 46546 right, every BF 0.',
  },

  {
    kind: 'para',
    text: 'Why must the child turn first? Because a single rotation at the node on a zigzag does not repair the imbalance — it relocates it. Try it. Rotate the LR tree right once at the root, skipping the child’s turn. 41207 lands at the root, 46546 becomes its right child, and the grandchild 43952 rides along as 46546’s left child. Now read the census: BF(46546) = 0 − (−1) = +1, but BF(41207) = (−1) − 1 = −2. The violation has simply moved house — from the old root to the new one — and the tree is exactly as illegal as before. The child’s first turn exists to straighten the zigzag into a straight case. The node’s second turn then lands the promotion in the middle, where the key order wants it. One turn on a straight road, two on a zigzag — and no other roads exist. The census is complete.',
  },

  {
    kind: 'table',
    caption: 'The four cases pinned — the two steps of imbalance, the witness arrival, the repair and the after-state.',
    head: ['Case', 'The two steps (tipping node → child → grandchild)', 'Witness arrival', 'The repair', 'The after-state'],
    rows: [
      ['LL — left, left', 'z → y turns LEFT · y → x turns LEFT · BF(z) = +2', '46546 → 43952 → 41207', 'ONE RIGHT rotation at z', '43952 root · 41207 left · 46546 right'],
      ['RR — right, right', 'z → y turns RIGHT · y → x turns RIGHT · BF(z) = −2', '41207 → 43952 → 46546', 'ONE LEFT rotation at z', '43952 root · 41207 left · 46546 right'],
      ['LR — left, right', 'z → y turns LEFT · y → x turns RIGHT · BF(z) = +2', '46546 → 41207 → 43952', 'LEFT rotation at y, THEN RIGHT at z', '43952 root · 41207 left · 46546 right'],
      ['RL — right, left', 'z → y turns RIGHT · y → x turns LEFT · BF(z) = −2', '41207 → 46546 → 43952', 'RIGHT rotation at y, THEN LEFT at z', '43952 root · 41207 left · 46546 right'],
    ],
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Reading the case — the two standing traps',
    text: 'Two traps catch readers every year. Trap one: reading the case from the arrival order instead of from the tree. The letters name the two turns of the taller path below the tipping node after the graft. The order 46546, then 41207, then 43952 is an LR case not because 43952 arrived third. It is LR because, from the tipping node 46546, the taller path turns left to 41207 and then right to 43952. Trap two: turning the node first on a zigzag. The double cases turn the child first, by design — the child’s turn straightens the zigzag. Turning the node first merely relocates the violation to the new root. The register’s own drill: find the tipping node, walk the two steps, spell the two letters, then turn inside-out — child, then node.',
  },

  {
    kind: 'algorithm',
    title: 'AVL-INSERT — the graft, the law re-read, the four-way dispatch',
    lines: [
      { code: 'AVL-INSERT(node, key)', note: 'the BST insert of lesson 5.3 plus the balance law' },
      { code: '  if node = null: grow a leaf carrying key', note: 'the graft — the same null-link landing as 5.3' },
      { code: '  else if key < node.key: AVL-INSERT(node.left, key)', note: 'the walk left' },
      { code: '  else if key > node.key: AVL-INSERT(node.right, key)', note: 'the walk right' },
      { code: '  node.height ← 1 + max(height(node.left), height(node.right))', note: 'the height re-read on the way back up — one integer per node on the path' },
      { code: '  bf ← height(node.left) − height(node.right)', note: 'the law re-checked locally' },
      { code: '  if bf = −2 and key > node.right.key: LEFT-ROTATE(node)', note: 'RR — the straight right case, one turn' },
      { code: '  if bf = −2 and key < node.right.key: RIGHT-ROTATE(node.right); LEFT-ROTATE(node)', note: 'RL — the child turns first' },
      { code: '  if bf = +2 and key < node.left.key: RIGHT-ROTATE(node)', note: 'LL — the straight left case' },
      { code: '  if bf = +2 and key > node.left.key: LEFT-ROTATE(node.left); RIGHT-ROTATE(node)', note: 'LR — the child turns first' },
    ],
    note: 'At most one case fires per insert, and each case is one or two constant rotations — the repair never leaves the path the graft already walked (D06).',
  },

  {
    kind: 'para',
    text: 'One honesty is owed before the law itself. The AVL discipline is a fence, not a treadmill — most grafts rotate nothing at all. Stand the witness tree as the rotation left it: 43952 at the root, 41207 left, 46546 right, height 1, every BF 0. Now the cancelled booking 46000 arrives. This is lesson 5.3’s own insert example, which landed as 45905’s right child in the median-first tree — but here it arrives at this tree instead. It walks 43952 (too small — turn right), then 46546 (too large — turn left), and grafts at the null left link of 46546. The balance factors re-read: BF(46546) = 0 − (−1) = +1, and BF(43952) = 0 − 1 = −1. Both sit inside the band, and no rotation fires. The tree’s height rises to 2, and the law never noticed. A rotation is spent only when a height difference of two actually appears — and on real arrival patterns, most grafts cost nothing but the walk.',
  },

  { kind: 'heading', text: 'The AVL law — the height bound' },

  {
    kind: 'para',
    text: 'Recite the law whole, because its parts have all been met separately. A binary search tree — lesson 5.3’s structure. The balance band at every node — this lesson’s census. The rotation repairs — the four cases. Now put them together: an AVL tree is a binary search tree in which |BF| ≤ 1 holds at every node after every operation. And what does that local band buy globally? The height stays within 1.44 · log₂(n + 2) — the AVL bound (D04). The constant is not arbitrary. The sparsest trees the band permits grow at the Fibonacci rate, and the logarithm of that rate lands at 1.44. But the proof is deliberately not this lesson’s work. The register needs the bound’s use, not its derivation.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The AVL height bound',
    text: 'An AVL tree holding n keys has height at most 1.44 · log₂(n + 2). In five-year-old words: keep the two sides of every node within one level of each other, and the whole tree stays short — within a small multiple of the logarithm of its size. The proof — a counting of the sparsest legal shapes, which grow at the Fibonacci rate — is not needed here; the use is. At the register’s fifteen keys the bound reads 1.44 · log₂ 16 ≈ 5.75. So no AVL build of the roster can exceed height 5 — against the spine’s 14. That is the promise: the arrival order has lost its power over the shape. Sorted, shuffled or adversarial, the keys cannot build an AVL tree whose height leaves the logarithmic band.',
  },

  {
    kind: 'equation',
    latex: 'h \\;\\le\\; 1.44 \\cdot \\log_2(n + 2)',
    note: 'The AVL bound: a tree that keeps |BF| ≤ 1 at every node keeps its height within 1.44 · log₂(n + 2) — at the roster’s fifteen keys the reading is 1.44 · log₂ 16 ≈ 5.75.',
  },

  {
    kind: 'formula',
    name: 'The balance factor',
    latex: '\\mathrm{BF}(v) \\;=\\; h(\\mathrm{left}(v)) - h(\\mathrm{right}(v)) \\;\\in\\; \\{-1,\\; 0,\\; +1\\}',
    note: 'The AVL’s local law, in plain words: at every node v, take the left subtree’s height, subtract the right’s, and the answer must stay in the band — the empty subtree reads −1, a leaf reads 0.',
  },

  {
    kind: 'formula',
    name: 'The AVL height bound',
    latex: 'h \\;\\le\\; 1.44 \\cdot \\log_2(n + 2)',
    note: 'The global guarantee the local band buys: an AVL tree on n keys keeps its height within 1.44 · log₂(n + 2), whatever the arrival order. In five-year-old words: mind the little rule at every node, and no arrival order can build a tall tree.',
  },

  {
    kind: 'derivation',
    title: 'The price of one AVL insert',
    statement: 'What does one booking cost the AVL register, worst case?',
    steps: [
      { label: 'The walk', formula: 'O(h)', explanation: 'the graft rides the BST search discipline of lesson 5.3 — one root-to-null path, a verdict at every hop.' },
      { label: 'The re-reads', formula: 'h + 1 nodes', explanation: 'climbing back up the path, each node re-reads its children’s heights and its own BF. That is a couple of integer writes per node — at most h + 1 of them, since a path at height h visits at most h + 1 nodes.' },
      { label: 'The repair', formula: 'O(1)', explanation: 'if some node’s band breaks, one case fires — one rotation or two, and each rotation is a three-pointer census: two links re-directed, one head change (D02, D06).' },
      { label: 'The ceiling', formula: 'h \\le 1.44 \\cdot \\log_2(n + 2)', explanation: 'the AVL bound caps the walk’s length: the height is logarithmic in the keys held, whatever the arrival order (D04).' },
    ],
    result: 'One AVL insert costs $O(\\log n)$ — the BST’s walk plus a constant-time repair, with the law’s ceiling guaranteeing the walk’s length. The spine’s $O(n)$ search can no longer happen: the law forbids the shape that permits it.',
  },

  {
    kind: 'para',
    text: 'So much for the arithmetic of one insert. The honest test is the one lesson 5.3 failed: the sorted fifteen, fed to the AVL register key by key, with no care taken and no roster known in advance. That build is the next section’s witness — the engine’s own AVL build, run on the exact arrival order that built the height-14 spine. And its delivered height is the number the whole lesson has been earning.',
  },
]

/* Seat 5.4 — “The Balance Problem: AVL”. Part C: the LAST third — the AVL
   witness (the degenerate 15-key spine of lesson 5.3, inserted into the
   engine’s AVL build, keeps the height at 4 — D05), the O(1) rotation census
   at build scale (D06), the red-black hand-off (D07 — the exam register’s
   other balanced tree lives in the Algorithms book, cross-referenced, never
   duplicated), the GATE S4 lens (D08 — rotation identification and
   after-state traces), the quiz (pinned key [2, 3, 0, 0, 1]) and the
   exercises (6 questions across L1/L2/L3) — plus the two SOLUTION builders:
   ds54BfPlateSvg() (the BF census plate: the spine and the rotated tree, the
   height and BF at every node, the reading discipline strip) and
   ds54AvlBoundSvg() (the AVL bound chart: the spine’s linear climb to 14
   against the 1.44 · log₂(n + 2) curve, the AVL build’s height 4 and the
   minimum 3 at n = 15, with the ledger). */

/* ------------------------------------------------------------------ */
/* THE BF CENSUS PLATE (solution figure) — left: the right spine        */
/* 41207 → 43952 → 46546 with each node’s height and BF (h 2 · BF −2 at  */
/* the root — the violation; h 1 · BF −1; h 0 · BF 0); right: the        */
/* rotated tree — 43952 root (h 1 · BF 0) over the leaves 41207 and     */
/* 46546 (h 0 · BF 0 each); the bottom strip: the reading discipline —   */
/* leaf, two-node chain, spine root, rotated root.                      */
/* ------------------------------------------------------------------ */
function ds54BfPlateSvg(): string {
  const W = 900
  const H = 430
  const R = 31
  const node = (cx: number, cy: number, key: string, stroke: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + key + '</text>'
  const badge = (x: number, y: number, label: string, fill: string): string =>
    '<text x="' + x + '" y="' + y + '" font-size="12.5" font-weight="700" fill="' + fill + '">' + label + '</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The balance-factor census plate: on the left the right spine of 41207, 43952 and 46546 with heights 2, 1 and 0 and balance factors −2, −1 and 0 — the root breaks the legal band; on the right the rotated tree with 43952 at the root of height 1 and balance factor 0 over two leaves of height 0 and balance factor 0; the bottom strip computes the leaf reading, the two-node chain reading, the spine root reading and the rotated root reading." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The balance-factor census — the spine against the rotated tree</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">BF = height(left) − height(right) · the empty subtree reads −1 · a leaf reads 0 · the legal band is −1, 0, +1.</text>' +
    '<text x="16" y="84" font-size="13" font-weight="700" fill="#dc2626">THE SPINE — height 2, the root breaks the band</text>' +
    '<text x="16" y="102" font-size="12" fill="#64748b">the sorted arrival — every graft to the right</text>' +
    '<line x1="140" y1="168" x2="212" y2="258" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="212" y1="258" x2="284" y2="340" stroke="#64748b" stroke-width="2"/>' +
    node(140, 168, '41207', '#dc2626') +
    node(212, 258, '43952', '#334155') +
    node(284, 340, '46546', '#334155') +
    badge(182, 172, 'h 2 · BF −2', '#dc2626') +
    badge(254, 262, 'h 1 · BF −1', '#d97706') +
    badge(326, 344, 'h 0 · BF 0', '#64748b') +
    '<text x="470" y="84" font-size="13" font-weight="700" fill="#059669">THE ROTATED TREE — height 1, every BF 0</text>' +
    '<text x="470" y="102" font-size="12" fill="#64748b">after the left rotation at 41207 — 43952 promoted</text>' +
    '<line x1="650" y1="168" x2="566" y2="272" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="650" y1="168" x2="734" y2="272" stroke="#64748b" stroke-width="2"/>' +
    node(650, 168, '43952', '#059669') +
    node(566, 272, '41207', '#334155') +
    node(734, 272, '46546', '#334155') +
    badge(698, 148, 'h 1 · BF 0', '#059669') +
    badge(610, 292, 'h 0 · BF 0', '#64748b') +
    badge(778, 292, 'h 0 · BF 0', '#64748b') +
    '<rect x="16" y="376" width="868" height="46" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="450" y="394" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">THE READING — the leaf: (−1) − (−1) = 0 · the two-node chain: (−1) − 0 = −1</text>' +
    '<text x="450" y="412" text-anchor="middle" font-size="12.5" fill="#1e293b">the spine’s root: (−1) − 1 = −2 · the rotated root: 0 − 0 = 0</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE AVL BOUND CHART (solution figure) — the horizontal axis counts    */
/* the keys n from 1 to 15 (the roster at 15), the vertical axis the     */
/* height. The sorted spine climbs as a straight warning line,         */
/* height n − 1, reaching 14 at n = 15; the AVL bound curve             */
/* h = 1.44 · log₂(n + 2) rises gently in accent; at n = 15 the AVL      */
/* build stands at height 4 (emerald dot) and the theoretical           */
/* minimum ⌈log₂ 16⌉ − 1 = 3 (structure dot); the right-hand ledger     */
/* pins every number: spine 14, Kiran’s 11 hops, AVL 4, at most 5       */
/* hops per search, the bound 1.44 · log₂ 16 ≈ 5.75, the minimum 3.     */
/* ------------------------------------------------------------------ */
function ds54AvlBoundSvg(): string {
  const W = 1000
  const H = 440
  const xOf = (n: number) => 130 + (n - 1) * 40
  const yOf = (h: number) => 372 - h * 22.4

  let curve = ''
  for (let n = 1; n <= 15; n++) {
    const h = 1.44 * Math.log2(n + 2)
    curve += (n === 1 ? 'M ' : 'L ') + xOf(n).toFixed(1) + ' ' + yOf(h).toFixed(1) + ' '
  }

  let ticks = ''
  for (const n of [1, 5, 10, 15]) {
    ticks += '<text x="' + xOf(n) + '" y="392" text-anchor="middle" font-size="12" fill="#64748b">' + n + '</text>'
  }
  for (const h of [0, 5, 10, 14]) {
    ticks += '<text x="100" y="' + (yOf(h) + 4) + '" text-anchor="end" font-size="12" fill="#64748b">' + h + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The AVL bound chart: the horizontal axis counts the keys from one to fifteen and the vertical axis the height. The sorted spine climbs as a straight red line, height n minus one, reaching 14 at fifteen keys; the AVL bound curve 1.44 times log base two of n plus two rises gently in accent; at fifteen keys the AVL build stands at height 4 as an emerald dot and the theoretical minimum height 3 as a blue dot. The right-hand ledger lists the spine’s 14 with Kiran’s 11 hops, the AVL build’s 4 with at most 5 hops per search, the bound 1.44 times log base two of 16 at about 5.75, and the minimum 3." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The AVL bound — the spine’s 14 against the AVL build’s 4</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Three builds of the fifteen: the spine climbs to 14, the AVL build stays at 4 — under the bound 1.44 · log₂ 16 ≈ 5.75.</text>' +
    '<line x1="110" y1="372" x2="706" y2="372" stroke="#334155" stroke-width="1.5"/>' +
    '<line x1="110" y1="54" x2="110" y2="372" stroke="#334155" stroke-width="1.5"/>' +
    '<line x1="130" y1="372" x2="690" y2="58.4" stroke="#dc2626" stroke-width="2"/>' +
    '<path d="' + curve + '" fill="none" stroke="#7c3aed" stroke-width="2"/>' +
    '<circle cx="690" cy="282.4" r="6" fill="#059669"/>' +
    '<circle cx="690" cy="304.8" r="6" fill="#2563eb"/>' +
    '<text x="438" y="150" font-size="12.5" font-weight="700" fill="#dc2626">the sorted spine — height n − 1</text>' +
    '<text x="146" y="268" font-size="12.5" font-weight="700" fill="#7c3aed">the AVL bound — 1.44 · log₂(n + 2)</text>' +
    '<text x="678" y="286" text-anchor="end" font-size="12.5" font-weight="700" fill="#059669">the AVL build: height 4</text>' +
    '<text x="678" y="312" text-anchor="end" font-size="12.5" font-weight="700" fill="#2563eb">the minimum: ⌈log₂ 16⌉ − 1 = 3</text>' +
    '<text x="408" y="414" text-anchor="middle" font-size="12" fill="#64748b">n — the roster’s keys, 1 to 15</text>' +
    '<text x="96" y="354" text-anchor="middle" font-size="12" fill="#64748b">h</text>' +
    ticks +
    '<rect x="736" y="54" width="248" height="330" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="752" y="78" font-size="13" font-weight="700" fill="#1e293b">THE LEDGER — n = 15</text>' +
    '<text x="752" y="104" font-size="12.5" font-weight="700" fill="#dc2626">the sorted spine: height 14</text>' +
    '<text x="752" y="122" font-size="12" fill="#dc2626">Kiran 47187’s search: 11 hops</text>' +
    '<text x="752" y="148" font-size="12.5" font-weight="700" fill="#059669">the AVL build: height 4</text>' +
    '<text x="752" y="166" font-size="12" fill="#059669">every search at most 5 hops</text>' +
    '<text x="752" y="184" font-size="12" fill="#64748b">(h + 1 = 5 at height 4)</text>' +
    '<text x="752" y="210" font-size="12" fill="#7c3aed">the bound at the fifteen:</text>' +
    '<text x="752" y="228" font-size="12.5" font-weight="700" fill="#7c3aed">1.44 · log₂ 16 ≈ 5.75</text>' +
    '<text x="752" y="246" font-size="12" fill="#7c3aed">the height never crosses it</text>' +
    '<text x="752" y="272" font-size="12" fill="#2563eb">the minimum: ⌈log₂ 16⌉ − 1 = 3</text>' +
    '<text x="752" y="290" font-size="12" fill="#64748b">(the perfect tree of 15 nodes)</text>' +
    '<text x="752" y="316" font-size="12" fill="#334155">one level above the perfect 3,</text>' +
    '<text x="752" y="334" font-size="12" fill="#334155">well under the 5.75 bound</text>' +
    '</svg>'
  )
}

export const blocks54c: Block[] = [
  { kind: 'heading', text: 'The AVL witness — the fifteen keys, re-built' },

  {
    kind: 'para',
    text: 'Run the experiment lesson 5.3 failed. The fifteen-PNR roster, inserted in sorted order — the arrival that built the right spine of height 14 and charged Kiran 47187’s search 11 hops — goes into the AVL register instead. Nothing about the booking discipline changes. Each key still rides the BST walk and grafts at a null link, exactly as lesson 5.3 told it. What changes is the law riding underneath. As each graft climbs back up its path, the heights re-read and the balance factors re-check. The moment any node’s band breaks, the matching case fires. On the sorted arrival, every fresh key is the largest so far and lands on the right fringe. So the repairs that fire are the right-turn family: the RR rotation this lesson has already watched, and its zigzag cousin RL when the fringe zigzags. The engine’s own AVL build runs the whole roster this way. And the delivered height is 4 (D05).',
  },

  {
    kind: 'para',
    text: 'Read the census against the two builds of the same fifteen. The naive sorted build: height 14 — the linked list — and Kiran’s search paid 11 hops. The median-first build of 5.3: height 3 — the perfect minimum, ⌈log₂ 16⌉ − 1 by the height law — but bought with the whole sorted roster known in advance. The AVL build: height 4. One level above the perfect tree, comfortably under the bound’s 5.75 — and bought with nothing but the law. No roster known in advance. No ritual. No care taken. The AVL register pays that one level for repairing as the keys arrive, rather than choosing medians by hand. In exchange, the arrival order stops mattering at all: any fifteen keys, in any order, cannot build an AVL tree whose height leaves the band.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The fifteen keys, re-built under the AVL law',
    steps: [
      'Take the two builds of lesson 5.3 first. The sorted arrival built the right spine of height 14, with Kiran 47187’s search paying 11 hops. The median-first rebuild stood at height 3, with the same search costing 4 hops.',
      'So, the AVL build. The same sorted fifteen ride the same walks, but every tipping node is repaired the moment it tips — a constant handful of pointer writes each time, never a data move (D06). The engine’s own build ends at height 4 (D05).',
      'Now, the ceiling. The register’s bound for the fifteen reads 1.44 · log₂ 16 ≈ 5.75. Height 4 sits under it — and since a height is an integer, no AVL build of this roster can exceed 5 at all.',
      'Check the floor. The height law reads ⌈log₂ 16⌉ − 1 = 3: the perfect tree of height 3 holds exactly 15 nodes, and no shallower tree can. The AVL build’s 4 sits one level above that perfect minimum — the price of repairing as the keys arrive.',
      'Hence the search census. At height 4, no search can visit more than h + 1 = 5 nodes — against Kiran’s 11 hops on the spine, the worst case itself more than halved. The register’s honest ledger reads 14 against 4, with 3 below and 5.75 above.',
    ],
    answer: 'The AVL build of the sorted fifteen delivers height 4 — one above the perfect minimum 3, well under the bound 1.44 · log₂ 16 ≈ 5.75, and ten levels under the spine’s 14; no search can exceed 5 hops.',
  },

  {
    kind: 'table',
    caption: 'The register’s ledger — three builds of the same fifteen keys, and what fixes each height.',
    head: ['The build', 'Height', 'Kiran 47187’s search', 'What fixes the height'],
    rows: [
      ['the sorted naive build — lesson 5.3’s spine', '14', '11 hops', 'nothing — the arrival order rules the shape'],
      ['the median-first build — lesson 5.3’s rebuild', '3', '4 hops', 'the builder’s care, spent once, before the first graft'],
      ['the AVL build — this lesson', '4', 'at most 5 hops — h + 1 at height 4', 'the structural law — every graft, every time, O(1) repairs'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'A ritual becomes an invariant',
    text: 'Here is the difference in one breath. The median-first rebuild was a build-time ritual: one careful pass, needing the whole roster sorted before the first graft, powerless over the sixteenth booking. The AVL law is a run-time invariant: a condition re-checked and re-repaired at every node of every path, every operation, forever. This is the first structure in the book whose power is not a layout (chapter 2’s contiguity), not a linkage trick (chapter 3’s couplings), and not a build recipe (lesson 5.3’s median). It is a law the structure enforces on itself. And the height bound is what the law pays out: 1.44 · log₂(n + 2), guaranteed, arrival order notwithstanding.',
  },

  {
    kind: 'para',
    text: 'Price the whole build the way chapter 3 taught: count writes, not folklore. Through the entire fifteen-key run, every repair was the same three-write census. Two links re-directed. One head changed. And the booking records never moved — not one PNR was copied, shifted or re-inserted from the first graft to the last (D06). The contrast with the two earlier fixes is the whole lesson in one line. The contiguous slab pays a ripple of shifts to seat one record mid-coach. The median-first ritual pays foreknowledge of the entire roster. The AVL register pays three pointer writes, exactly when needed, and takes the bookings as they come. The rotation is the linked-list craft of chapter 3 doing structural maintenance. Its cost is a constant — so the register can afford the law at every node, forever.',
  },

  { kind: 'heading', text: 'The register’s other balanced tree — the red-black hand-off' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register lists two balanced search trees by name: the AVL and the **red-black tree**. This book’s balance story is deliberately the AVL’s. Its law is local, its census is readable at a glance, and its repairs are the four cases this lesson has pinned. The red-black tree keeps a looser law: a colour band on every root-to-leaf path, with repairs that recolour as well as rotate. Fewer forced repairs on the write side; a slightly taller tree on the read side. Its full mechanics belong to the Algorithms book, under the shelf’s no-duplication contract: cross-referenced here, never duplicated (D07). What this lesson owes you is the hand-off itself. The AVL keeps the stricter balance and the tighter height. The red-black keeps the cheaper write-time behaviour. Which one a system should choose is the Algorithms book’s question, answered with its own witnesses.',
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: '1962 — the tree that balances itself',
    text: 'The law is older than most of the machinery in this book’s later chapters. G. M. Adelson-Velskii and E. M. Landis, two Soviet mathematicians, published the self-balancing tree in 1962. It was the first search tree reported to keep its own shape law under inserts and deletes — years before the red-black family arrived. The name AVL is simply their initials. And the idea is the seed of everything that followed: a structure could carry an invariant and repair itself locally. A law, not a builder, could guarantee the logarithm. That idea is the seed of every self-balancing structure this shelf meets later — including the B-family that grows onto disk at lesson 5.6.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — rotation identification and after-state traces',
    text: 'The standing families from this lesson (D08). Given an arrival order, or a drawn before-shape, identify the case: the two steps from the tipping node down its taller side spell LL, RR, LR or RL. Then name the repair — one turn at the node, or the child’s turn then the node’s. Then trace the after-state: the tree’s shape, its height, and the balance factor at every node. Both families are drills on one small census. Find the tipping node. Spell the two letters. Count the pointer writes. Read the band at every node. And the four-case table with its three-key witnesses is the register’s own worked example.',
  },

  {
    kind: 'para',
    text: 'The AVL tree ends this lesson still carrying a cost the register has learned to see: its null links. A binary tree with n nodes holds n + 1 of them. The AVL build of the fifteen carries 16 null links — every one a pointer paid for and pointed at nothing. Lesson 5.5 converts that waste into work: the threaded variant, in which the null right links point at inorder successors and the null lefts at predecessors, and the inorder walk runs with no stack and no recursion. Beyond the threads, the unit’s last door opens onto disk — the B-family that fans the tree out to keep the probe count low, where the Database Management Systems book takes the story over. And the balance problem’s answer stands. The law keeps the logarithm. The arrival order has lost its power. And the register can get back to the bookings.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The bookings 41207, then 43952, then 46546 arrive at an empty AVL register, in that order. Read the imbalance, and name the repair.',
        options: [
          'The root’s balance factor reads +2 — the taller side is the left — a Left-Left case, repaired by one right rotation at the root',
          'No imbalance fires: after the third graft the root’s balance factor reads −1, and the spine of three nodes is a legal AVL tree',
          'The root 41207’s balance factor reads −2 — Right-Right, the taller path turning right, then right — and one left rotation at 41207 promotes 43952: 41207 left, 46546 right, every balance factor 0',
          'The root’s balance factor reads −2 — a Right-Left case — so the repair turns the child 43952 right first, then rotates 41207 left',
          'No single restructuring can repair a spine; the register must rebuild the three bookings median-first, 43952 at the root',
        ],
        answer: 2,
        explain:
          'Walk it graft by graft. After the third graft the tree is the right spine: the root’s left is empty (height −1) and its right subtree has height 1. So BF(41207) = (−1) − 1 = −2. From the tipping node, the taller path turns right to 43952 and right again to 46546: RR. The repair is one left rotation at 41207, which promotes 43952 to the root, with 41207 left and 46546 right — every BF 0, height 1 — option 2. Option 0 flips the sign convention. BF is left minus right, so a right-heavy tree reads negative, not +2. Option 1 misreads the arithmetic: the root’s right subtree is a chain of height 1, not a leaf, so the BF is −2 — one level too deep to be legal. Option 3 spells the wrong case: the grandchild 46546 sits on the child’s right, so the second letter is R — RR, not the zigzag RL. Option 4 invents a rebuild. The rotation is O(1) pointer craft — two links re-directed, one head change — and it repairs the spine without reinserting anything (D02, D06).',
      },
      {
        q: 'The bookings arrive 46546, then 41207, then 43952. Name the case, the repair, and the after-state.',
        options: [
          'Left-Left — one right rotation at 46546 promotes 41207 to the root, with 43952 re-attached as 46546’s left child; the tree ends 41207 root, height 2, every balance factor 0',
          'Right-Right — one left rotation at 46546 promotes 41207 to the root, and 43952 rides along as its right child',
          'No rotation fires: after the third graft the root’s balance factor reads +1, and the tree is already legal',
          'Left-Right — the first turn is a left rotation at the child 41207 promoting 43952, the second a right rotation at 46546; the tree ends 43952 root, 41207 left, 46546 right — height 1, every balance factor 0',
          'Left-Right — but the turns go outside-in: a right rotation at the root 46546 first, then a left rotation at the child 41207',
        ],
        answer: 3,
        explain:
          'Walk the build. 46546 roots the tree, 41207 grafts at its left, and 43952 walks left, then right, grafting as 41207’s right child. The root’s BF reads height(left = 1) − height(right = −1) = +2, and the taller path turns LEFT then RIGHT: LR. The repair turns the child first — a left rotation at 41207 promotes 43952 above it — and then the right rotation at 46546 lands 43952 in the root: 41207 left, 46546 right, height 1, every BF 0 — option 3. Option 0 applies the straight repair to a zigzag. The single right rotation at 46546 would end 41207 root with BF −2 at the new root — the imbalance relocated, not repaired — so “every balance factor 0” is false. Option 1 names the wrong case outright: 41207 is the left child, and a left rotation at 46546 is not even lawful without a right child to promote. Option 2 miscounts: with the 41207-subtree at height 1 and the right side empty, the root reads +2, not +1 — the band is broken. Option 4 has the right case but the wrong order. The zigzag turns inside-out: the child’s turn straightens the road first, and turning the node first merely relocates the violation.',
      },
      {
        q: 'The fifteen-PNR roster of lesson 5.3 goes into the engine’s own AVL build, inserted in sorted order. What does the build deliver?',
        options: [
          'Height 4 — every tipping node is repaired the moment it tips, the spine of 14 never forms, and 4 sits under the register’s bound 1.44 · log₂ 16 ≈ 5.75 and one above the perfect minimum 3',
          'Height 3 — the AVL build lands exactly on the perfect minimum ⌈log₂ 16⌉ − 1, matching the median-first rebuild of lesson 5.3',
          'Height 14 — the AVL law cannot stop a sorted arrival; the spine forms anyway, and only a median-first rebuild prevents it',
          'Height 5 — the build climbs exactly to the bound 1.44 · log₂ 16 ≈ 5.75, rounded up to the nearest integer',
          'Height 7 — the build fires a rotation only on every second graft, so half of the spine’s excess survives into the final tree',
        ],
        answer: 0,
        explain:
          'The engine’s own AVL build on the sorted fifteen delivers height 4 (D05). Each graft that pushes some ancestor to ±2 fires its matching rotation at once. The spine never gets to form. And the final height sits one level above the perfect minimum 3, and well under the bound’s 5.75 — option 0. Option 1 confuses the guarantee with the gift. The AVL law promises the logarithmic ceiling, not the perfect minimum — repairing as the keys arrive costs the build one level over the hand-picked median-first tree. Option 2 denies the whole design. The sorted arrival cannot build the spine, because every tipping node is repaired the moment it tips, at O(1) per repair (D06). Option 3 misreads the bound as a target. 5.75 is a ceiling the height stays under — and the delivered 4 proves the build does not even need the room. Option 4 invents a rotation census found nowhere in the pins. No spine excess survives, because the law is checked at every node of every path.',
      },
      {
        q: 'What does one rotation cost, and what does it touch?',
        options: [
          'O(1) — a constant handful of pointer re-directions: on the three-key witness, two links re-directed and one head change; no booking record moves, no key is re-inserted',
          'O(log n) — the rotation must first walk from the root down to the tipping node before it can turn',
          'O(n) — every node’s balance factor must be recomputed after the turn, from the root to every leaf',
          'O(n) — the subtree’s records must be re-seated in key order, the tree’s version of the berth slab’s ripple',
          'O(1) for the straight cases only — the LR and RL repairs pay double, growing with the size of the subtree they re-shape',
        ],
        answer: 0,
        explain:
          'The rotation is pure pointer craft. The head change plus two link re-directions — three writes on the three-key witness, and nothing else. So its cost is O(1) whatever the register holds (D02, D06) — option 0. Option 1 charges the insert’s walk to the rotation. The walk down to the graft is the BST discipline’s cost; the rotation is the constant repair waiting at its end. Option 2 invents a whole-tree recomputation. The heights re-read only along the path already walked, and the rotation itself touches three nodes. Option 3 imports chapter 2’s ripple — the contiguous slab’s shifting cost, the very cost the pointer craft exists to abolish. No record ever moves (D06). Option 4 is half right and then wrong. The zigzag repairs are two rotations, but two constant turns are still constant — the census does not grow with the subtree.',
      },
      {
        q: 'The examination register lists two balanced search trees, the AVL and the red-black. Where does this book treat the red-black tree, and why?',
        options: [
          'Here in chapter 5 — the AVL and the red-black share one balance seat, each getting two of the four rotation cases',
          'In the Algorithms book — the shelf’s no-duplication contract keeps this book’s balance story to the AVL; the red-black is cross-referenced, never duplicated',
          'In Database Management Systems, alongside the B+ trees of lesson 5.6’s disk family',
          'Nowhere on the shelf — the red-black was retired from the register when the AVL was pinned for this lesson',
          'In the Mathematics shelf’s Discrete Mathematics book, beside the proof of the 1.44 bound that this lesson declined',
        ],
        answer: 1,
        explain:
          'The register lists both trees, but the shelf divides the labour. This book’s balance lesson is the AVL — the local band, the four cases, the bound. The red-black lives in the Algorithms book, cross-referenced at the hand-off and never duplicated (D07) — option 1. Option 0 would duplicate what the contract keeps separate. The two trees are different designs with different laws, not two halves of one seat. Option 2 misplaces the tree: the Database Management Systems book owns the disk-scale B-family of lesson 5.6, not the red-black. Option 3 invents a retirement. Both trees stand on the register; they simply live in different books. Option 4 misplaces both the tree and the proof. This lesson names the bound and deliberately declines its proof, and neither the proof nor the tree lives in the Mathematics shelf’s Discrete Mathematics book.',
      },
    ],
  },

  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'The balance-factor census, both shapes. The register holds the right spine 41207 → 43952 → 46546, every node one right child. Compute the balance factor at each node and name the violation. Then give the balance-factor census of the tree after the left rotation at 41207.',
            solution: [
              'Take the deepest node first. 46546 is a leaf: its left and right are both empty. So BF(46546) = (−1) − (−1) = 0, and its height is 0.',
              'So, the middle node. 43952 has an empty left and the leaf 46546 at its right. So BF(43952) = (−1) − 0 = −1, and its height is 1.',
              'Now, the root. 41207’s left is empty (−1) and its right subtree has height 1. So BF(41207) = (−1) − 1 = −2 — two levels of difference: the AVL violation, at the root, the tipping node.',
              'Check the rotated tree: 43952 at the root over the leaves 41207 and 46546. Each leaf reads BF 0 at height 0, and the root reads 0 − 0 = 0 at height 1.',
              'Hence the spine breaks the law in exactly one place: the root at −2. The rotated tree breaks it nowhere — every BF 0 — and the height drops from 2 to 1.',
            ],
            answer:
              'The spine reads BF −2 at 41207, −1 at 43952, 0 at 46546 — the violation at the root; after the left rotation every node reads 0 and the height falls from 2 to 1.',
            figures: [
              {
                caption:
                  'The BF census plate for this solution: the spine on the left with heights 2, 1, 0 and balance factors −2, −1, 0 — the root breaking the band — and the rotated tree on the right with every balance factor 0; the strip computes the leaf, the two-node chain, the spine root and the rotated root.',
                svg: ds54BfPlateSvg(),
              },
            ],
          },
          {
            q: 'Two case reads, one straight and one zigzag. (a) The bookings arrive 46546, then 43952, then 41207. (b) The bookings arrive 41207, then 46546, then 43952. For each build, name the tipping node, spell the case from the two steps, name the repair, and give the after-state.',
            solution: [
              'Take (a). 46546 grafts as the root, 43952 walks left and grafts as its left child, and 41207 walks left, then left again — the left spine. The root’s BF reads height(left = 1) − height(right = −1) = +2: 46546 is the tipping node.',
              'So, the two steps. 46546 → 43952 turns LEFT, and 43952 → 41207 turns LEFT again: LL, the straight left case. The repair is one right rotation at 46546, promoting 43952.',
              'Now, (b). 41207 grafts as the root, 46546 walks right and grafts as its right child, and 43952 walks right, then left — grafting as 46546’s left child. The root’s BF reads (−1) − 1 = −2: 41207 tips.',
              'Check the two steps. 41207 → 46546 turns RIGHT, then 46546 → 43952 turns LEFT: RL, the zigzag. The repair turns the child first — a right rotation at 46546 promoting 43952 — then a left rotation at 41207 finishes.',
              'Hence both after-states are the tree the RR witness ended at: 43952 root, 41207 left, 46546 right — height 1, every BF 0. Four cases, one destination.',
            ],
            answer:
              '(a) LL — one right rotation at 46546; (b) RL — right rotation at the child 46546, then left rotation at 41207; both end 43952 root, 41207 left, 46546 right, every BF 0.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The LR walk, and why one turn will not do. The bookings arrive 46546, then 41207, then 43952. Walk the build, read the case, and give both turns. Then show why a single right rotation at the root fails: compute the balance-factor census of the tree it produces.',
            solution: [
              'Take the build. 46546 grafts as the root; 41207 walks left and grafts as the left child, the root reading BF = 0 − (−1) = +1 — legal — at height 1.',
              'So, the third booking. 43952 walks 46546 (too large — turn left), then 41207 (too small — turn right), and grafts as 41207’s right child. Bottom-up: BF(41207) = (−1) − 0 = −1; BF(46546) = height(left = 1) − height(right = −1) = +2 — the root tips.',
              'Now, the case. From the tipping node 46546, the taller side turns LEFT to the child 41207, then RIGHT to the grandchild 43952: LR. The repair: a left rotation at the child 41207 promotes 43952 above it, then the right rotation at 46546 lands 43952 in the root.',
              'Check the single-turn failure. Rotate 46546 right once, skipping the child’s turn. The result is 41207 at the root, 46546 at its right, and 43952 riding along as 46546’s left child. The census: BF(46546) = 0 − (−1) = +1, but BF(41207) = (−1) − 1 = −2. The violation is not repaired — only relocated to the new root.',
              'Hence the child-first rule. The left turn at 41207 straightens the zigzag into the LL shape locally, so the right turn at 46546 can land the promotion in the middle — 43952 root, 41207 left, 46546 right, height 1, every BF 0.',
            ],
            answer:
              'LR — a left rotation at the child 41207, then a right rotation at 46546; the after-state is 43952 root, 41207 left, 46546 right, every BF 0. The single right rotation at 46546 instead leaves BF(41207) = −2 at the new root — the imbalance relocated, not repaired.',
          },
          {
            q: 'The fence, not the treadmill — three more bookings. The repaired witness tree stands: 43952 root, 41207 left, 46546 right, height 1, every BF 0. Three more bookings arrive in order: 46000 (the cancelled booking of lesson 5.3), then 47187, then 47828. For each graft, give the walk, the balance-factor census after, and whether a rotation fires. For the graft that trips the law, name the case and give the after-state.',
            solution: [
              'Take 46000. It walks 43952 (too small — turn right), then 46546 (too large — turn left), and grafts at 46546’s null left link. The census: BF(46546) = 0 − (−1) = +1, BF(43952) = 0 − 1 = −1 — both inside the band. No rotation fires, and the tree’s height is 2.',
              'So, 47187. It walks 43952 (too small — turn right), then 46546 (too small — turn right), and grafts as 46546’s right child. The census: BF(46546) = 0 − 0 = 0 with two leaf children, BF(43952) = 0 − 1 = −1 — legal again, no rotation. The height stays 2.',
              'Now, 47828. It walks 43952, then 46546, then 47187 (too small at each — turn right), and grafts as 47187’s right child. Reading up the path: BF(47187) = −1; BF(46546) = 0 − 1 = −1; BF(43952) = 0 − 2 = −2 — the root tips.',
              'Check the case. From 43952 the taller side turns RIGHT to the child 46546, and from 46546 it turns RIGHT again to the grandchild 47187: RR. One left rotation at 43952 promotes 46546. The register’s head re-aims, 43952 drops to the left with 41207 and 46000 below it, and 47187 stays right with 47828 below it.',
              'Hence the after-state census. 46546 root at height 2, BF 0. 43952 at height 1 with the leaves 41207 and 46000, BF 0. 47187 at height 1 with the leaf 47828, BF −1. The law holds everywhere — and two of the three grafts cost nothing but their walks.',
            ],
            answer:
              '46000 and 47187 are absorbed with no rotation (the BFs stay inside the band); 47828 tips the root to BF −2 — the RR case — and one left rotation at 43952 delivers 46546 as the root at height 2, every balance factor legal.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Six arrival orders, four cases, one destination. The three keys 41207, 43952 and 46546 arrive in each of the six possible orders. For each order, say whether the AVL law trips at the third graft — and if it does, name the case and the repair. Which orders never trip the law, and why?',
            solution: [
              'Take the two orders that open with 43952, the middle key: 43952, 41207, 46546 and 43952, 46546, 41207. The first graft roots 43952; the second key lands on one side, the third on the other. The root ends with two leaf children — BF 0 at every node. Neither order trips the law, and no rotation fires.',
              'So, the four remaining orders trip at the third graft, and each spells one case. 41207 → 43952 → 46546 builds the right spine — RR, one left rotation at 41207 — this lesson’s witness.',
              'Now, 46546 → 43952 → 41207 builds the left spine — LL, one right rotation at 46546. Then 46546 → 41207 → 43952 builds the left zigzag — LR: a left rotation at the child 41207, then a right rotation at 46546. And 41207 → 46546 → 43952 builds the right zigzag — RL: a right rotation at the child 46546, then a left rotation at 41207.',
              'Check the destination. All four repairs end at the same tree — 43952 root, 41207 left, 46546 right, height 1, every BF 0 — and the two no-turn orders end at that same tree directly. Six orders, one final shape.',
              'Hence the honest census. The AVL law is order-sensitive in its repairs but order-insensitive in its outcome: the middle key ends at the root of the three, whether it arrived first (no repair needed) or third (one repair fired). What the law guarantees is not one road but one band.',
            ],
            answer:
              'RR (41207 → 43952 → 46546), LL (46546 → 43952 → 41207), LR (46546 → 41207 → 43952) and RL (41207 → 46546 → 43952) trip the law; the two orders starting 43952 never trip it — the root ends with two leaf children, BF 0; every road ends 43952 root, 41207 left, 46546 right.',
          },
          {
            q: 'The bound, read honestly. The engine’s AVL build of the sorted fifteen delivers height 4. Against it stand the spine’s 14, the perfect minimum 3, and the bound 1.44 · log₂ 16 ≈ 5.75. Place each number. Say what the bound promises and what it does not. And price Kiran 47187’s search in each of the three builds.',
            solution: [
              'Take the floor first. By the height law of lesson 5.2, fifteen nodes force height at least ⌈log₂ 16⌉ − 1 = 3 — the perfect tree of height 3 holds exactly 15 nodes, and no shallower tree can. The median-first build of lesson 5.3 stands exactly there, at 3.',
              'So, the ceiling. The AVL bound reads 1.44 · log₂ 16 ≈ 5.75 for the fifteen: no AVL build of this roster can exceed height 5, since the height is an integer below 5.75. The promise is the band, not a point. The law does not guarantee the minimum — only that the height can never leave the logarithmic neighbourhood.',
              'Now, the engine’s build: height 4. One level above the perfect 3, well under the 5.75 ceiling. That one level is the price of repairing as the keys arrive: the AVL register never sees the sorted roster in advance, so it cannot choose medians by hand. It lands where the local law lands it.',
              'Check the searches. On the spine of height 14, Kiran 47187’s search cost 11 hops. On the AVL build of height 4, no search can visit more than h + 1 = 5 nodes. And the median-first build’s 4 hops remain the best this roster can offer.',
              'Hence the ledger: 14 (the naive spine, arrival-ruled), 4 (the AVL build, law-ruled), 5.75 (the bound, never crossed), 3 (the perfect minimum, foreknowledge-ruled). The AVL law’s honest trade is one level above perfect, in exchange for never caring about the arrival order again.',
            ],
            answer:
              'Heights: spine 14, AVL 4, minimum 3, bound 5.75 — so no AVL build of the fifteen can exceed height 5. Kiran’s search: 11 hops on the spine, at most 5 on the AVL build, 4 on the median-first tree. The bound promises the logarithmic band, never the perfect minimum.',
            figures: [
              {
                caption:
                  'The AVL bound chart for this solution: the sorted spine’s linear climb to height 14 against the AVL bound curve 1.44 · log₂(n + 2), with the AVL build’s height 4 and the theoretical minimum 3 marked at n = 15, and the ledger of every number — 14, 11 hops, 4, at most 5 hops, 5.75, 3.',
                svg: ds54AvlBoundSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


export const lesson54: Lesson = {
  id: 'ds-avl-balance-problem',
  number: '5.4',
  title: 'The Balance Problem: AVL',
  concepts: [
          'The balance problem: the degenerate spine is the linked list',
          'The balance factor census: height(left) − height(right), legal −1/0/+1',
          'The rotation witness: 41207 → 43952 → 46546 and the RR left rotation',
          'The four cases: LL, RR, LR, RL — read from the two steps of imbalance',
          'The AVL law: |BF| ≤ 1 at every node, height within 1.44·log₂(n+2)',
          'The red-black hand-off: the exam’s other balanced tree lives in Algorithms',
  ],
  objectives: [
          'After this lesson you can read the BF census at every node of a drawn tree',
          'After this lesson you can run the RR rotation: 43952 promoted, height 1, every BF 0',
          'After this lesson you can identify the four cases from the node → child → grandchild directions',
          'After this lesson you can price the AVL build: the sorted 15-key spine keeps height 4 (against the spine’s 14)',
          'After this lesson you can price every rotation O(1): pointer re-directions, no data moves',
  ],
  prerequisites: ['ds-bst-search-as-structure'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks54a,
    ...blocks54b,
    ...blocks54c,
  ],
}
