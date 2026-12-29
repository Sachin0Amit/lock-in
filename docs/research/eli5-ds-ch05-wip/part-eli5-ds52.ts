import type { Lesson } from '../../src/data/library/types'
/* Seat 5.2 — “Binary Trees and Their Properties”. Part A: the perfect-tree
   builder ds52PerfectTreeSvg() (the fifteen-passenger roster seated in the
   perfect binary tree of height 3 — P1 at the root, P2 and P3 at level 1,
   P4 through P7 at level 2, the eight leaves P8 through P15 all at level 3,
   with the census strip summing 1 + 2 + 4 + 8 = 15 = 2⁴ − 1) plus the FIRST
   third of the lesson: the binary constraint named (at most two children,
   named left and right, ordered), the level census walked storey by storey
   (levels 0/1/2/3 hold at most 1/2/4/8 — B01), and the perfect tree seated
   exactly (2⁴ − 1 = 15, the roster’s own size — B02). */

/* ------------------------------------------------------------------ */
/* THE PERFECT TREE — the fifteen-passenger roster seated in the       */
/* perfect binary tree of height 3: P1 alone at level 0, P2 and P3 at  */
/* level 1, P4–P7 at level 2, and the eight leaves P8–P15 all at       */
/* level 3. The left gutter pins each level’s census cap (1, 2, 4, 8); */
/* the right note pins the leaf law (all 8 leaves on the bottom        */
/* storey); the bottom strip sums the census 1 + 2 + 4 + 8 = 15 =      */
/* 2⁴ − 1. Every value pinned (B01, B02, B05).                         */
/* ------------------------------------------------------------------ */
function ds52PerfectTreeSvg(): string {
  const W = 1180
  const H = 500
  const r = 17
  const yOf = [96, 176, 256, 336]
  const xOf: number[][] = [
    [610],
    [370, 850],
    [250, 490, 730, 970],
    [190, 310, 430, 550, 670, 790, 910, 1030],
  ]
  const levelOf = [0, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3]
  const idxOf = [0, 0, 1, 0, 1, 2, 3, 0, 1, 2, 3, 4, 5, 6, 7]
  const cx = (k: number) => xOf[levelOf[k - 1]][idxOf[k - 1]]
  const cy = (k: number) => yOf[levelOf[k - 1]]

  const edge = (pk: number, ck: number): string => {
    const x1 = cx(pk)
    const y1 = cy(pk)
    const x2 = cx(ck)
    const y2 = cy(ck)
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const off = r + 1.5
    return (
      '<line x1="' + (x1 + ux * off).toFixed(1) + '" y1="' + (y1 + uy * off).toFixed(1) +
      '" x2="' + (x2 - ux * off).toFixed(1) + '" y2="' + (y2 - uy * off).toFixed(1) +
      '" stroke="#94a3b8" stroke-width="1.5"/>'
    )
  }

  let edges = ''
  for (let k = 2; k <= 15; k++) edges += edge(Math.floor(k / 2), k)

  let nodes = ''
  for (let k = 1; k <= 15; k++) {
    const leaf = levelOf[k - 1] === 3
    nodes +=
      '<circle cx="' + cx(k) + '" cy="' + cy(k) + '" r="' + r + '" fill="' + (leaf ? '#059669' : '#2563eb') + '"/>' +
      '<text x="' + cx(k) + '" y="' + (cy(k) + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">P' + k + '</text>'
  }

  let gutter = ''
  const caps = ['at most 1', 'at most 2', 'at most 4', 'at most 8']
  for (let i = 0; i < 4; i++) {
    gutter +=
      '<text x="16" y="' + (yOf[i] - 4) + '" font-size="12.5" font-weight="700" fill="#1e293b">level ' + i + '</text>' +
      '<text x="16" y="' + (yOf[i] + 14) + '" font-size="12" fill="#64748b">' + caps[i] + '</text>'
  }

  const leafNote =
    '<text x="1056" y="332" font-size="12" font-weight="700" fill="#059669">the 8 leaves</text>' +
    '<text x="1056" y="348" font-size="12" fill="#334155">all at level 3</text>'

  const strip =
    '<rect x="140" y="388" width="1020" height="92" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="156" y="412" font-size="13" font-weight="700" fill="#1e293b">THE CENSUS — 1 + 2 + 4 + 8 = 15 = 2⁴ − 1</text>' +
    '<text x="156" y="434" font-size="12" fill="#1e293b">level 0 holds 1 · level 1 holds 2 · level 2 holds 4 · level 3 holds 8 — every level completely full</text>' +
    '<text x="156" y="452" font-size="12" fill="#334155">the roster’s fifteen passengers seated exactly — the perfect tree of height 3, the fullest shape there is</text>' +
    '<text x="156" y="470" font-size="12" fill="#334155">all 8 leaves sit at level 3, one per seat of the full bottom storey — the leaf census at its ceiling</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The perfect binary tree of height 3 seating the fifteen-passenger roster: P1 at the root on level 0, P2 and P3 on level 1, P4 through P7 on level 2, and the eight leaves P8 through P15 all on level 3, every level completely full; the left gutter pins each level’s cap of 1, 2, 4 and 8 nodes, and the census strip sums 1 + 2 + 4 + 8 = 15 = 2⁴ − 1 with all eight leaves at level 3." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The perfect tree of height 3 — the fifteen-passenger roster seated exactly</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Every level completely full: 1 + 2 + 4 + 8 = 15 = 2⁴ − 1 nodes — the level census at its ceiling on every storey.</text>' +
    gutter +
    edges +
    nodes +
    leafNote +
    strip +
    '</svg>'
  )
}

export const blocks52a: Block[] = [
  {
    kind: 'para',
    text: 'Lesson 5.1 ended with a promise left on the platform. Do you remember the zone hierarchy? Headquarters sat at the root. Three zones sat beneath it. The eight stations sat at the leaves. You learned to read that tree three ways. The preorder speaks the root first. The postorder speaks the root last. The level order queues storey by storey. But a fourth walk was confessed missing: the **inorder**, the walk that visits the left branch, then the node, then the right branch. On a general tree that confession was honest. A node with five children has no obvious middle to visit between them. It has no named left or right to frame the question. The inorder needed a world in which every node owned exactly two named subtrees. This lesson builds that world. Take it one small step at a time. Ready? Let us go.',
  },
  {
    kind: 'para',
    text: 'The whole lesson narrows to one rule. A **binary tree** is a tree in which every node owns at most two children. Two is the limit. And the two possibilities are not a crowd but a named pair of seats: the **left child** and the **right child**. The naming is structure, not decoration. Try a tiny scene. A node whose left child is one passenger and whose right child is another is one binary tree. Swap the two passengers and you have drawn a different one — same nodes, same edges, different tree. Order is part of the contract. The binary tree is the first shape in this book whose children carry addresses of their own. Those two addresses — left and right — are about to do all of the work. Keep the two seats in mind. Every law in this lesson comes back to them.',
  },
  {
    kind: 'para',
    text: 'Why narrow the world to two? Because two is the smallest branching factor that still branches. It is also the smallest that can carry order. With one child per node there is no structure at all. That is a list, and chapter 3 already owns it. You already know that shape well. With two, a node can divide the world into “this side” and “that side”. A tree full of such divisions can index and search. The binary search tree of lesson 5.3 is exactly that: a tree whose left side means “smaller” and whose right side means “larger”. Every census in this lesson falls out of the two-child rule by doubling. The railway world rides along as always — the fifteen-passenger roster and the eight stations are the counts this lesson seats. By the end, the roster will sit in a tree that looks measured for it. Watch it happen.',
  },
  { kind: 'heading', text: 'The binary rule — two children, named and ordered' },
  {
    kind: 'para',
    text: 'Now define the shape precisely. A **binary tree** is either the **empty tree** — no nodes at all — or it is a node together with an ordered pair of binary trees: a **left subtree** and a **right subtree**, each of which may itself be empty. Yes, the empty tree counts as a binary tree. The recursion that follows will lean on that honesty. The node is the parent of its left child when that seat is filled, and of its right child when it is. Either seat may stand empty while the other is filled. That lopsidedness is real structure. Picture a node with a left child and no right child. Now picture the same node with a right child and no left child. Those are two different binary trees. A general tree, seeing only “one child”, would call them the same shape. The binary tree is more careful than that. That care is what the walks of this lesson will need.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'binary tree', def: 'Either the empty tree, or a node with an ordered pair of binary subtrees — a left subtree and a right subtree, each possibly empty. Every node owns at most two children, and the two seats have names.' },
      { term: 'left child', def: 'The node sitting in the first of a parent’s two named seats — drawn on the left in every figure of this book, and held in the node’s left link.' },
      { term: 'right child', def: 'The node sitting in the second seat, drawn on the right. One lone right child with an empty left seat is a different tree from one lone left child.' },
      { term: 'left subtree', def: 'The entire binary tree hanging under the left child’s seat — that child and all its descendants. It is the recursion’s first branch.' },
      { term: 'right subtree', def: 'The entire binary tree hanging under the right seat. It is the recursion’s second branch — walked second in every walk of this lesson.' },
      { term: 'empty tree', def: 'The binary tree with no nodes at all. It is the base case of every binary-tree recursion, and the reason the “at most two” laws hold without exceptions.' },
      { term: 'ordered structure', def: 'A shape in which positions carry meaning. The binary tree’s two children form an ordered pair, so trading a filled left seat for a filled right seat produces a different tree.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the binary tree — at most two, named and ordered',
    text: 'A tree is said to be a binary tree if every node owns at most two children and the two seats are named: a left child and a right child. Each seat may be filled or empty on its own. So a node takes one of four shapes — no children, left only, right only, or both. And the seats are ordered: swapping two filled seats produces a different tree. In five-year-old words: every node is a parent with just two named chairs, left and right. Either chair may sit empty. But swap who sits in them and you have drawn a different tree. Lesson 5.1’s general tree asked “how many children?”. The binary tree asks the sharper question: “which child, in which seat?”. That sharper question is what makes this lesson’s inorder walk meaningful. And it is what will let lesson 5.3’s search tree say “smaller keys left, larger keys right”.',
  },
  {
    kind: 'para',
    text: 'The drawing of a node follows chapter 3’s craft directly. A linked-list record was a payload plus links. A binary-tree node is that same record, except it carries two links instead of one: a left link and a right link. Each link is either null or aimed at a child. Two links instead of one — that is the only change. In the railway’s world, a passenger record with two links is a binary-tree node. The tree is the shape the links draw. An empty seat is a null link. The empty tree is the null pointer itself. Now count the links honestly. There are more of them than the tree seems to need. Every leaf wastes two. A tree full of leaves wastes plenty. Lesson 5.5 will put those wasted links to work. This lesson will not spoil how.',
  },
  {
    kind: 'para',
    text: 'Now for the first census. Every other law in this lesson stands on it. Lesson 5.1 pinned the vocabulary of levels. Level 0 is the root’s storey. Level 1 is the root’s children. Level 2 is their children, and so on down. The stations of the zone tree sat at level 2. Now count the storeys one by one. Ask the binary tree the census question: how many nodes can each level hold? Level 0 is capped at one, because a tree has one root. Level 1 is capped at two, because the root owns exactly two seats. Level 2 is capped at four, because each of the level-1 nodes owns two seats of its own. Level 3 caps at eight by the same compounding. Do you see the pattern already? Every storey can at most double the one above it. That is because every node sends down at most two children.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE LEVEL CENSUS — level i holds at most 2ⁱ nodes',
    text: 'Level 0 holds at most 1. Level 1 holds at most 2. Level 2 holds at most 4. Level 3 holds at most 8. And so on forever: level i of a binary tree holds at most 2ⁱ nodes. The proof is one induction. If level i − 1 holds at most 2ⁱ⁻¹ nodes, and each of those nodes owns at most two seats, then level i holds at most 2 · 2ⁱ⁻¹ = 2ⁱ. The doubling is the branching factor made visible. Each storey can be at most twice the storey above it.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the level census storey by storey',
    steps: [
      'Take a binary tree filling up seat by seat, and start at the top: level 0 holds exactly 1 node, never more, because a tree has exactly one root.',
      'So, level 1: the root owns two named seats, so at most 2 nodes can sit there — one per seat, left and right.',
      'Now, level 2: each of those at-most-2 nodes owns two seats of its own, so the storey holds at most 2 × 2 = 4 nodes.',
      'Check level 3 the same way: at most 2 × 4 = 8 nodes — the ceiling of the fourth storey from the top.',
      'Hence the census doubles by storey — 1, 2, 4, 8 across the first four — and level i holds at most 2ⁱ nodes: the branching factor two, compounded downward.',
    ],
    answer: 'Levels 0, 1, 2 and 3 hold at most 1, 2, 4 and 8 nodes — each storey at most double the one above it, because every node owns at most two seats.',
  },
  {
    kind: 'para',
    text: 'Stare at the census until the number doing the work shows itself. That number is two. The caps 1, 2, 4, 8 are the branching factor compounded storey by storey. One node begets at most two. Two beget at most four. Four beget at most eight. Chapter 1 met this same two from the other direction. Binary search halved a sorted manifest’s window step by step, and the number of halvings it could afford was a logarithm. Doubling downward and halving upward are one ladder climbed from opposite ends. So it should surprise nobody that the logarithm returns later in this lesson, as the law of how short a tree can stand. The level census is the doubling. The height law will be its shadow.',
  },
  { kind: 'heading', text: 'The perfect tree — the roster seated exactly' },
  {
    kind: 'para',
    text: 'Fill every storey to its cap at once, and a shape falls out. A **perfect binary tree** is a binary tree in which every level is completely full. No empty seat anywhere above the deepest storey. The deepest storey itself is full from end to end. So the perfect tree of height 3 holds 1 + 2 + 4 + 8 nodes across levels 0 through 3. That sum is 15. Say it slowly with me: 1 + 2 + 4 + 8. Fifteen. The chapter’s railway world carries a roster of exactly fifteen passengers. Call them P1 through P15 — the tags this lesson’s figures will use. Here is the lovely part. The perfect tree of height 3 was measured for the roster. Every passenger seated. No seat left over. No storey deeper than the census allows.',
  },
  {
    kind: 'equation',
    latex: '1 + 2 + 4 + 8 = 2^4 - 1 = 15',
    note: 'The perfect tree of height 3: the level caps summed. The geometric sum lands one short of the next power of two, and one short of 16 is exactly the roster’s fifteen.',
  },
  {
    kind: 'para',
    text: 'The identity deserves a slow walk, because it is the census in one line. Sum the powers of two from 2⁰ to 2³ and the answer is 2⁴ − 1. Each full level doubles the running total and adds one. The running total never quite catches the next power. The arithmetic holds at every height: a perfect tree of height h holds 2ʰ⁺¹ − 1 nodes. Check it against the small heights until it feels inevitable. Height 0 holds the lone root, 2¹ − 1 = 1. Height 1 holds 3 = 2² − 1. Height 2 holds 7 = 2³ − 1. Height 3 holds the roster’s fifteen, 2⁴ − 1. The perfect tree is the level census with every cap achieved at once. It is the fullest shape a binary tree of that height can be — no room for one node more.',
  },
  {
    kind: 'formula',
    name: 'The perfect census',
    latex: '2^{h+1} - 1',
    note: 'A perfect binary tree of height h holds 2ʰ⁺¹ − 1 nodes. Height 3: 2⁴ − 1 = 15, exactly the fifteen-passenger roster. The perfect tree is the maximum node count at every level, all at once.',
  },
  {
    kind: 'figure',
    caption: 'The fifteen-passenger perfect tree of height 3. P1 sits at the root on level 0. P2 and P3 sit at level 1. P4 through P7 sit at level 2. The eight leaves P8 through P15 all sit at level 3. Every level is completely full: 1 + 2 + 4 + 8 = 15 = 2⁴ − 1 nodes. The left gutter pins each storey’s census cap. The strip below sums the census and names the leaf law the next section walks.',
    svg: ds52PerfectTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure storey by storey, the way the census demands. P1 rides the root alone on level 0. P2 and P3 fill level 1’s two seats — P2 on the left, P3 on the right. The order already matters here, since swapping them makes a different tree. P4 through P7 fill level 2’s four seats. P8 through P15 fill level 3’s eight. Now notice what the bottom storey is. Eight leaves. Every one of them at the same depth. No leaf anywhere else in the drawing. The perfect tree is the only shape in which all the leaves sit on one full storey. A later section pins that eight as the ceiling on leaves that any height-3 tree can reach. This tree reaches it.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Seat the roster in the perfect tree',
    steps: [
      'Take the fifteen-passenger roster, and take the empty perfect frame of height 3. Fifteen seats, no more and no less.',
      'So, seat the head of the roster first. P1 takes level 0’s single seat. That is the root of the whole shape.',
      'Now, level 1. P2 takes the left seat. P3 takes the right. The two named positions are filled in roster order, left first.',
      'Check level 2. P4 through P7 take the four seats, left to right. Remember that left-to-right fill: this lesson’s array representation will later turn it into an address.',
      'Hence level 3. P8 through P15 take the eight seats, left to right. And the seating is exact: 1 + 2 + 4 + 8 = 15. No seat free. No passenger standing.',
    ],
    answer: 'The seating is exact — every level full, all fifteen passengers placed, and the eight leaves P8 through P15 all sharing the bottom storey.',
  },
  {
    kind: 'table',
    caption: 'The level census and the roster’s seating — each storey’s ceiling, the perfect tree’s fill, and the running total. The cumulative column is the census summed: 1, 3, 7, 15. Each total sits one short of the next power of two.',
    head: ['Level', 'At most $2^i$ nodes', 'The perfect tree seats', 'Cumulative capacity'],
    rows: [
      ['0', '1', '1 — P1 at the root', '1'],
      ['1', '2', '2 — P2 left, P3 right', '1 + 2 = 3'],
      ['2', '4', '4 — P4 through P7', '3 + 4 = 7'],
      ['3', '8', '8 — P8 through P15', '7 + 8 = 15 = 2⁴ − 1'],
    ],
  },
  {
    kind: 'para',
    text: 'The cumulative column is the quiet hero of the table. After level 0 the tree holds at most 1 node. After level 1, at most 3. After level 2, at most 7. After level 3, at most 15. Each total sits one short of the next power of two, because each storey doubles the total and then adds one. Those cumulative ceilings are the entire arsenal for this lesson’s next question. Given a count of nodes, how many levels must the tree have? The seven-berth ceiling on levels 0 through 2 is about to become the reason no arrangement can seat the fifteen-passenger roster in a height-2 tree. Count first. Shape second.',
  },
  {
    kind: 'para',
    text: 'And that is the question the perfect tree begs. The roster seated exactly — but could it have seated shallower? Could fifteen nodes stand in a tree of height 2? Or does the count itself force level 3 to open? The perfect tree is the fullest shape, and fullness is height’s enemy. Piling nodes sideways fills levels before it digs new ones. The next section turns that intuition into a law — the height law. It uses the arithmetic that examination papers quote. Then it shows a witness of the law biting even one passenger short of the roster.',
  },
]

/* Seat 5.2 — “Binary Trees and Their Properties”. Part B: the array-map
   builder ds52ArrayMapSvg() (the complete tree of ten nodes beside its
   array of ten cells — node 4’s children at cells 8 and 9, node 9’s parent
   at cell 4, the last leaf at cell 10 with ghost berths 11–15 unborn; the
   address laws parent ⌊i/2⌋, children 2i and 2i + 1; the heap’s doorstep
   named) plus the MIDDLE third of the lesson: the height law derived and
   applied twice (⌈log₂ 16⌉ − 1 = 3; the 8 stations force ⌈log₂ 9⌉ − 1 = 3 —
   B03), the minimum-height witness 7 < 14 ≤ 15 = 7 + 8 (B04), the leaf
   census ≤ 2ʰ (B05), the full/complete census (B06) and the array
   representation (B07). */

/* ------------------------------------------------------------------ */
/* THE ARRAY MAP — the complete tree of ten nodes (levels 0–2 full,   */
/* level 3 filled left to right: nodes 8, 9, 10 present, ghost berths  */
/* 11–15 dashed and unborn) beside its array of ten gap-free cells.    */
/* Blue rings pair node 4 with its children at cells 8 and 9; a       */
/* violet ring pairs node 9 with its parent at cell 4; an amber ring   */
/* pairs node 5 with the last leaf at cell 10 (2·5 + 1 = 11 lies       */
/* beyond n = 10). The panel below states the address laws — the      */
/* heap’s address, chapter 6’s doorstep (B07).                        */
/* ------------------------------------------------------------------ */
function ds52ArrayMapSvg(): string {
  const W = 1000
  const H = 580
  const r = 17
  const nx: number[] = [0, 387, 217, 557, 132, 302, 472, 642, 90, 175, 260]
  const ny: number[] = [0, 80, 150, 150, 220, 220, 220, 220, 290, 290, 290]
  const ghostX = [345, 430, 515, 600, 685]
  const ghostNum = [11, 12, 13, 14, 15]
  const ghostParent = [5, 6, 6, 7, 7]
  const gy = 290

  const edgeBetween = (x1: number, y1: number, x2: number, y2: number, dashed: boolean): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const off = r + 1.5
    return (
      '<line x1="' + (x1 + ux * off).toFixed(1) + '" y1="' + (y1 + uy * off).toFixed(1) +
      '" x2="' + (x2 - ux * off).toFixed(1) + '" y2="' + (y2 - uy * off).toFixed(1) +
      '" stroke="#94a3b8" stroke-width="' + (dashed ? '1' : '1.5') + '"' + (dashed ? ' stroke-dasharray="4 3"' : '') + '/>'
    )
  }

  let edges = ''
  for (let k = 2; k <= 10; k++) edges += edgeBetween(nx[Math.floor(k / 2)], ny[Math.floor(k / 2)], nx[k], ny[k], false)
  for (let g = 0; g < 5; g++) edges += edgeBetween(nx[ghostParent[g]], ny[ghostParent[g]], ghostX[g], gy, true)

  let nodes = ''
  for (let k = 1; k <= 10; k++) {
    nodes +=
      '<circle cx="' + nx[k] + '" cy="' + ny[k] + '" r="' + r + '" fill="#2563eb"/>' +
      '<text x="' + nx[k] + '" y="' + (ny[k] + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + k + '</text>'
  }
  let ghosts = ''
  for (let g = 0; g < 5; g++) {
    ghosts +=
      '<circle cx="' + ghostX[g] + '" cy="' + gy + '" r="' + r + '" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<text x="' + ghostX[g] + '" y="' + (gy + 4.5) + '" text-anchor="middle" font-size="12.5" fill="#94a3b8">' + ghostNum[g] + '</text>'
  }

  const ring = (k: number, color: string): string =>
    '<circle cx="' + nx[k] + '" cy="' + ny[k] + '" r="22" fill="none" stroke="' + color + '" stroke-width="2"/>'
  const rings = ring(4, '#2563eb') + ring(9, '#7c3aed') + ring(5, '#d97706')

  let gutter = ''
  const levelY = [80, 150, 220, 290]
  for (let i = 0; i < 4; i++) {
    gutter += '<text x="16" y="' + (levelY[i] + 4) + '" font-size="12.5" font-weight="700" fill="#1e293b">level ' + i + '</text>'
  }

  let cells = ''
  for (let k = 1; k <= 10; k++) {
    const x = 94 + (k - 1) * 82
    const fill = k === 4 ? '#7c3aed' : k === 8 || k === 9 ? '#2563eb' : k === 10 ? '#d97706' : '#e2e8f0'
    const ink = fill === '#e2e8f0' ? '#1e293b' : '#ffffff'
    cells +=
      '<rect x="' + x + '" y="366" width="74" height="40" rx="6" fill="' + fill + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (x + 37) + '" y="391" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + ink + '">P' + k + '</text>' +
      '<text x="' + (x + 37) + '" y="424" text-anchor="middle" font-size="12" fill="#64748b">' + k + '</text>'
  }

  const panel =
    '<rect x="94" y="452" width="812" height="108" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="110" y="474" font-size="13" font-weight="700" fill="#1e293b">THE ADDRESS ARITHMETIC — parent(i) = ⌊i/2⌋ · left child = 2i · right child = 2i + 1</text>' +
    '<text x="110" y="494" font-size="12" fill="#1e293b">blue — the children law: node 4 → cells 8 and 9 · violet — the parent law: node 9 → cell 4</text>' +
    '<text x="110" y="514" font-size="12" fill="#334155">amber — the last leaf: node 5 → cell 10 · the would-be right child 2·5 + 1 = 11 lies beyond n = 10</text>' +
    '<text x="110" y="534" font-size="12" fill="#334155">the left-to-right fill keeps the cells gap-free — the arithmetic would break on a gap</text>' +
    '<text x="110" y="552" font-size="12" fill="#64748b">this address is the heap’s address — chapter 6’s doorstep named</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="A complete binary tree of ten nodes beside its array of ten cells: the tree fills level by level left to right, with dashed ghost circles marking the five unborn berths of the last level; the array holds cells one through ten gap-free; a blue ring marks node four whose children sit at cells eight and nine; a violet ring marks node nine whose parent sits at cell four; an amber ring marks node five whose left child sits at cell ten while cell eleven lies beyond the count; the panel states the address laws parent i equals floor of i over two, and children at 2 i and 2 i plus one." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The complete tree and its array — one address, no pointers</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">A complete tree of ten nodes fills level by level, left to right — so the nodes pack into cells 1 through 10 with no gaps, and kinship becomes arithmetic.</text>' +
    gutter +
    edges +
    ghosts +
    nodes +
    rings +
    '<text x="712" y="286" font-size="12" fill="#64748b">ghost berths — the fill stops at n = 10</text>' +
    '<text x="712" y="304" font-size="12" fill="#64748b">the last level fills left to right</text>' +
    '<text x="94" y="352" font-size="13" font-weight="700" fill="#1e293b">THE ARRAY — cells 1 through 10, packed gap-free</text>' +
    cells +
    panel +
    '</svg>'
  )
}

export const blocks52b: Block[] = [
  { kind: 'heading', text: 'The height law — fifteen nodes force height 3' },
  {
    kind: 'para',
    text: 'The perfect tree raises the question every count asks: how short can a tree stand? Height, pinned in lesson 5.1, is the length of the longest root-to-leaf path, measured in edges. The zone tree stood at height 2. Why? Its longest walk from headquarters to a station crossed two edges. A tree of height 2 spans levels 0, 1 and 2. The level census caps those three storeys at 1, 2 and 4 nodes. That is seven berths in all. Fifteen passengers cannot sit in seven berths. Seven berths, fifteen passengers — the arithmetic itself refuses. It does not matter how cleverly the reservation clerk arranges the seating. The count itself forbids it. Turning that refusal into a general law is this section’s work. The law’s tool is the derivation.',
  },
  {
    kind: 'derivation',
    title: 'The height law — from the level census to the logarithm',
    statement: 'A binary tree with n nodes has height at least ⌈log₂(n + 1)⌉ − 1. The proof caps what a short tree can hold, then turns the cap around.',
    steps: [
      {
        label: 'Cap a short tree',
        formula: 'n \\le 2^0 + 2^1 + \\cdots + 2^h = 2^{h+1} - 1',
        explanation: 'A tree of height h spans levels 0 through h. The level census caps level i at 2ⁱ nodes. Sum the caps — the same geometric sum that seated the roster. A height-h tree holds at most 2ʰ⁺¹ − 1 nodes.',
      },
      {
        label: 'Add one to both sides',
        formula: 'n + 1 \\le 2^{h+1}',
        explanation: 'The “minus one” is the geometric sum’s signature. Add one to each side and it cancels. What is left on the right is a clean power of two.',
      },
      {
        label: 'Take logarithms',
        formula: '\\log_2(n + 1) \\le h + 1',
        explanation: 'The logarithm base two is an increasing function, so the inequality survives the change. And the logarithm of a power of two is exactly its exponent.',
      },
      {
        label: 'Round up, then subtract one',
        formula: 'h \\ge \\lceil \\log_2(n + 1) \\rceil - 1',
        explanation: 'Height is a whole number, so it must clear the ceiling of the bound. The smallest lawful height for n nodes is ⌈log₂(n + 1)⌉ − 1. No arrangement of the nodes beats it.',
      },
    ],
    result: 'A binary tree with n nodes has height at least ⌈log₂(n + 1)⌉ − 1. For the fifteen-passenger roster: ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. For the eight stations: ⌈log₂ 9⌉ − 1 = 3.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE HEIGHT LAW — n nodes force height ⌈log₂(n + 1)⌉ − 1',
    text: 'Height counts edges on the longest root-to-leaf path. So a tree of height h spans levels 0 through h — at most 2⁰ + 2¹ + … + 2ʰ = 2ʰ⁺¹ − 1 nodes by the level census. Now turn the cap around: n nodes force height at least ⌈log₂(n + 1)⌉ − 1. For the fifteen-passenger roster, ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. The perfect tree achieves it, so 3 is not just a floor but the exact minimum. For the eight stations, ⌈log₂ 9⌉ − 1 = 3 as well. Even the stations alone need height 3.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Apply the height law twice',
    steps: [
      'Take the roster’s fifteen nodes first. The law demands height at least ⌈log₂(15 + 1)⌉ − 1 = ⌈log₂ 16⌉ − 1.',
      'So, evaluate the ceiling. 16 is exactly 2⁴, so log₂ 16 = 4 exactly. And the demand is 4 − 1 = 3.',
      'Now, take the eight stations instead. The law demands ⌈log₂(8 + 1)⌉ − 1 = ⌈log₂ 9⌉ − 1.',
      'Check that ceiling. 8 < 9 ≤ 16 means 3 < log₂ 9 ≤ 4, so ⌈log₂ 9⌉ = 4. And the demand is again 4 − 1 = 3.',
      'Hence both counts sit in the same band. Eight through fifteen nodes all need level 3 to open. Why? Seven berths fit in levels 0 through 2, and fifteen fill levels 0 through 3 exactly. The stations and the full roster share the minimum.',
    ],
    answer: 'Fifteen nodes force height ⌈log₂ 16⌉ − 1 = 3; the eight stations force ⌈log₂ 9⌉ − 1 = 3 — the same minimum, three edges of height.',
  },
  {
    kind: 'formula',
    name: 'The height law',
    latex: 'h \\ge \\lceil \\log_2(n + 1) \\rceil - 1',
    note: 'A binary tree with n nodes has height at least ⌈log₂(n + 1)⌉ − 1. Fifteen nodes force 3. The eight stations force 3 too. The perfect tree of height 3 achieves the floor exactly.',
  },
  {
    kind: 'para',
    text: 'The band deserves its own witness, because examination papers love its boundary. So ask about fourteen nodes — one passenger short of the roster. Could a height-2 tree ever hold them? Levels 0 through 2 cap at 1 + 2 + 4 = 7 berths, and 7 < 14. No arrangement seats fourteen at height 2. Levels 0 through 3 cap at 15 = 7 + 8, and 14 ≤ 15. So height 3 suffices, with a berth to spare. The chain 1 + 2 + 4 = 7 < 14 ≤ 15 = 7 + 8 is the minimum-height witness in one line. Level 3 is needed even one passenger short of the roster. One passenger fewer changes nothing here. The same arithmetic shows where the band starts. Seven nodes fit exactly at height 2 — the perfect tree 1 + 2 + 4. But the eighth node has nowhere lawful to sit except level 3. That is why the eight stations and the fifteen-passenger roster were forced to the same minimum in the illustration above.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The logarithm returns',
    text: 'Chapter 1 halved a sorted coach to find a berth. The height law is the same ladder read from the bottom. A tree of height h can hold at most 2ʰ⁺¹ − 1 nodes, so n nodes need about log₂ n of height. The ⌈log₂(n + 1)⌉ − 1 form is that “about” made honest for whole-numbered heights. The logarithm that priced binary search’s probes now prices a tree’s levels. And when lesson 5.3 grows the roster into a binary search tree, the height law will price its searches too. A search walks one edge per comparison, so the height is the search cost. Tall trees search slowly. That is why the chapter will care so much about balance.',
  },
  {
    kind: 'table',
    caption: 'The height law’s band around the roster — each count’s forced minimum height. Seven nodes fit at height 2. Eight through fifteen all need height 3. The perfect tree of height 3 seats fifteen exactly.',
    head: ['Nodes n', 'The law ⌈log₂(n + 1)⌉ − 1', 'Minimum height'],
    rows: [
      ['7', '⌈log₂ 8⌉ − 1 = 3 − 1 = 2', '2 — the perfect tree 1 + 2 + 4'],
      ['8', '⌈log₂ 9⌉ − 1 = 4 − 1 = 3', '3 — the eighth node needs level 3'],
      ['14', '⌈log₂ 15⌉ − 1 = 4 − 1 = 3', '3 — the witness 7 < 14 ≤ 15'],
      ['15', '⌈log₂ 16⌉ − 1 = 4 − 1 = 3', '3 — the perfect tree achieves it'],
    ],
  },
  { kind: 'heading', text: 'Leaves, full trees and complete trees' },
  {
    kind: 'para',
    text: 'The first census counted nodes. This second census counts the ends of the lines. A **leaf** is a node with no children at all — both links null in the linked representation. In the roster’s perfect tree, the leaves are the eight passengers P8 through P15 on the bottom storey. Now ask: how many leaves can a binary tree of height h carry? The deepest storey, level h, is capped at 2ʰ seats. The perfect tree puts a leaf in every one of them, so 2ʰ is certainly reachable. Can anything beat it? No — that is the leaf census. Its proof is the same recursion the whole lesson has been building.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE LEAF CENSUS — at most 2ʰ leaves at height h',
    text: 'A binary tree of height h carries at most 2ʰ leaves. The induction runs on the root. Its left and right subtrees each have height at most h − 1. So each carries at most 2ʰ⁻¹ leaves. Together they carry at most 2 · 2ʰ⁻¹ = 2ʰ. Height 3 caps the leaf count at 8. The perfect fifteen-node tree reaches the cap exactly. Its eight leaves all sit at level 3, one per seat of the full bottom storey.',
  },
  {
    kind: 'formula',
    name: 'The leaf census',
    latex: '\\text{leaves} \\le 2^h',
    note: 'A binary tree of height h carries at most 2ʰ leaves. Height 3 caps the count at 8, and the perfect tree’s eight leaves all sit at level 3.',
  },
  {
    kind: 'para',
    text: 'The perfect tree also lets you audit the census. The audit is worth doing once, because examinations ask it in exactly this form. The fifteen nodes split into 8 leaves and 7 internal nodes. Every node is one or the other, so 15 − 8 = 7. Every internal node of the perfect tree carries exactly two children. So the child links number 2 × 7 = 14. And 14 is exactly the edge count the tree law of lesson 5.1 demanded: n nodes carry n − 1 edges, and 15 − 1 = 14. The level census, the leaf census and the tree law all agree on the same drawing. Three laws, one shape, no remainder. Lovely, is it not?',
  },
  {
    kind: 'terms',
    items: [
      { term: 'leaf', def: 'A node with no children at all — both links null in the linked representation. The end of a line. A binary tree of height h carries at most 2ʰ leaves.' },
      { term: 'internal node', def: 'A node with at least one child — any node that is not a leaf. In the perfect tree of height 3, the 7 nodes of levels 0 through 2.' },
      { term: 'full binary tree', def: 'A binary tree in which every node carries either zero children or two. No node owns exactly one child. Every internal node of the roster’s perfect tree obeys it.' },
      { term: 'complete binary tree', def: 'A binary tree in which every level is completely filled except possibly the last. The last fills strictly left to right. This is the shape the array representation packs gap-free.' },
      { term: 'perfect binary tree', def: 'A binary tree in which every level is completely filled — both full and complete at once. Height 3 holds 2⁴ − 1 = 15 nodes, all leaves at level 3.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The census words — full, complete, perfect',
    text: 'A binary tree is said to be full if every node carries 0 or 2 children, never one. A binary tree is said to be complete if every level is filled except possibly the last, and the last fills strictly left to right — the packing shape. A binary tree is said to be perfect if every level is completely filled — both laws at once. In five-year-old words: full is a law about nodes, complete is a law about levels, and perfect is both together. The roster’s fifteen-node tree is perfect, therefore full and complete. But the three words are independent. A complete tree need not be full. A full tree need not be complete. And the examination’s favourite question is exactly the one that swaps them.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The full/complete swap — the standing trap',
    text: 'A complete tree of ten nodes carries a node with exactly one child. The tenth node is the left child of node 5. Node 5’s right seat stays empty. So the tree is complete, but not full. Now turn it around. Picture a root whose left child owns two children, while the right child is a leaf. Every node has 0 or 2, so it is full. But its last level is not filled left to right, so it is not complete. Only the perfect tree is guaranteed both. So when an examination option says “complete, therefore full”, check the last level’s right edge before you believe it.',
  },
  {
    kind: 'para',
    text: 'Of the three words, complete is the one about to earn a salary. The left-to-right fill means a complete tree has no gaps. Every level is solid, except possibly the last. The last is packed from its left edge. That gap-free solidity is exactly what an array needs. Chapter 2 taught that an array’s power is its computed addresses. Computed addresses need a packing rule with no holes. A complete binary tree of n nodes, seated level by level and left to right into cells 1 through n, gives the whole tree an address arithmetic. The next section writes it down.',
  },
  { kind: 'heading', text: 'The array representation — the complete tree’s address' },
  {
    kind: 'para',
    text: 'Seat a complete tree in an array. The root takes cell 1. Its children take cells 2 and 3. Level 2 takes cells 4 through 7. Level 3 takes cells 8 onward, as far as the count reaches. Always level by level. And within each level, strictly left to right. The complete shape guarantees the packing never gaps. A tree of n nodes occupies exactly cells 1 through n. Cell 0 sits unused, because the arithmetic prefers a root at 1. Once the seating is fixed, kinship stops being pointers and becomes arithmetic. Kinship means family: parent, child, sibling. The children of the node in cell i sit at cells 2i and 2i + 1. Its parent sits at cell ⌊i/2⌋. One doubling or one halving, and the family is found.',
  },
  {
    kind: 'formula',
    name: 'The array address of a complete tree',
    latex: 'parent(i) = \\lfloor i/2 \\rfloor, \\quad left(i) = 2i, \\quad right(i) = 2i + 1',
    note: 'Node i’s parent sits at ⌊i/2⌋. Its children sit at 2i and 2i + 1. Check it: node 4’s children sit at 8 and 9, and node 9’s parent sits at 4. This is the heap’s address — chapter 6’s doorstep.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Walk the array arithmetic',
    steps: [
      'Take the complete tree of the first ten passengers, P1 through P10, seated level by level, left to right, into cells 1 through 10. The left-to-right fill leaves no gap.',
      'So, find node 4’s children by the law. Left child at 2 · 4 = 8. Right child at 2 · 4 + 1 = 9. The siblings sit in adjacent cells, as siblings always do.',
      'Now, find node 9’s parent: ⌊9/2⌋ = 4. And the arithmetic is its own check. Since 9 = 2 · 4 + 1, node 9 is the right child of node 4.',
      'Check the tree’s right edge. Node 5’s left child is 2 · 5 = 10, which exists. But the right child 2 · 5 + 1 = 11 would land beyond n = 10. That is the left-to-right fill made visible as arithmetic.',
      'Hence every kinship question is one multiplication or one halving. Parent, children, siblings — no links walked, no pointers stored. The address is the relationship.',
    ],
    answer: 'Node 4 → children at cells 8 and 9; node 9 → parent at cell 4; node 5 → left child at cell 10, right child absent (2 · 5 + 1 = 11 lies beyond n = 10) — the complete tree’s whole kinship in three arithmetic facts.',
  },
  {
    kind: 'figure',
    caption: 'The complete tree of ten nodes beside its array of ten cells. The last level fills left to right — nodes 8, 9 and 10 present, the ghost berths 11 through 15 unborn — so the cells pack gap-free. Blue pairs node 4 with its children at cells 8 and 9. Violet pairs node 9 with its parent at cell 4. Amber marks the last leaf, node 5’s left child at cell 10, with 2 · 5 + 1 = 11 beyond the count. The panel states the address laws: parent ⌊i/2⌋, children 2i and 2i + 1 — the heap’s doorstep.',
    svg: ds52ArrayMapSvg(),
  },
  {
    kind: 'para',
    text: 'The arithmetic is honest only because the tree is complete. Watch the law break before you trust it. Suppose a gap sat in the middle of the seating — say cell 9 empty, its node stored further along. The children of node 4 would still compute to cells 8 and 9. But cell 9 would hold nothing. A computed address would point at a hole. The doubling law works because the packing is dense. The k-th node of any level always lands at the same computed cell, so the address never lies. A general binary tree is ragged and gapped. It cannot be seated this way without wasting cells or breaking the arithmetic. That is why the linked representation remains the honest home for the general shape. The two doors of chapters 2 and 3 divide the binary-tree world between them. Complete trees live in arrays. Everything else lives in links.',
  },
  {
    kind: 'para',
    text: 'This address has a name waiting one chapter ahead. A **heap** — chapter 6’s structure — is a complete binary tree stored in exactly this array, with one extra law inside each node: a parent’s payload outranks its children’s. The parent, children and sibling addresses this section computed are the heap’s entire navigation system. No pointers to follow. Just arithmetic. Chapter 6 will build the railway’s priority queue on this doorstep. That is the waitlist that always serves the most urgent passenger first. And its speed will ride this lesson’s laws. A complete tree of fifteen nodes stands at height 3, so every root-to-leaf walk is three edges long. The structure lesson 4.2’s queue had to scan end to end now meets the shape that beats the scan. Urgent first, always — that is the heap’s promise.',
  },
  {
    kind: 'para',
    text: 'So the complete tree is the array’s shape, and the perfect tree is its fullest case. Both are short. The height law said fifteen nodes need only reach level 3, and the complete packing achieves exactly that. But nothing in the binary tree’s definition enforces shortness. The same fifteen nodes can be hung as one long chain. Every node a single right child. Fifteen levels deep. And the height law will not complain, because it was only ever a floor. The next section draws that tallest shape. It names the structure the chain has been in disguise all along. And it closes the lesson with the three walks that read any binary tree aloud.',
  },
]

/* Seat 5.2 — “Binary Trees and Their Properties”. Part C: the LAST third —
   the skew witness (a chain of n nodes has height n − 1; the 15-node chain
   stands at 14 against the floor of 3 — B08), the three binary walks
   pre/in/post, one recursion with the visit moved (B09), the GATE S4 lens
   (B10), the close (the doorstep to 5.3’s BST), the quiz (pinned key
   [0, 3, 1, 4, 1]) and the exercises (6 questions across L1/L2/L3) — plus
   the two SOLUTION builders: ds52LevelCensusSvg() (the level census plate
   1/2/4/8 with the cumulative capacities 1/3/7/15) and ds52SkewWitnessSvg()
   (the chain of fifteen nodes, height n − 1 = 14). */

/* ------------------------------------------------------------------ */
/* THE LEVEL CENSUS PLATE (solution figure) — the four storeys’ caps   */
/* as filled slot rows: 1, 2, 4 and 8 seats, left-packed like the     */
/* complete tree’s fill; the right column carries the caps and the    */
/* cumulative capacities 1, 3, 7 and 15 = 2⁴ − 1; the bottom lines     */
/* name the doubling and the twelve-node witness 7 < 12 ≤ 15 = 7 + 8  */
/* (B01, B02, B03, B04).                                              */
/* ------------------------------------------------------------------ */
function ds52LevelCensusSvg(): string {
  const W = 1000
  const H = 380
  const caps = [1, 2, 4, 8]
  const notes = [
    'at most 2⁰ = 1 · cumulative 1',
    'at most 2¹ = 2 · cumulative 1 + 2 = 3',
    'at most 2² = 4 · cumulative 3 + 4 = 7',
    'at most 2³ = 8 · cumulative 7 + 8 = 15 = 2⁴ − 1',
  ]

  let rows = ''
  for (let i = 0; i < 4; i++) {
    const top = 64 + i * 72
    let slots = ''
    for (let s = 0; s < caps[i]; s++) {
      slots += '<rect x="' + (150 + s * 34) + '" y="' + top + '" width="26" height="26" rx="6" fill="#2563eb"/>'
    }
    rows +=
      '<text x="16" y="' + (top + 17) + '" font-size="12.5" font-weight="700" fill="#1e293b">level ' + i + '</text>' +
      slots +
      '<text x="560" y="' + (top + 17) + '" font-size="12" fill="#1e293b">' + notes[i] + '</text>'
    if (i < 3) {
      rows += '<line x1="94" y1="' + (top + 44) + '" x2="940" y2="' + (top + 44) + '" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="5 4"/>'
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The level census plate: four storeys of slot rows holding at most 1, 2, 4 and 8 nodes, each row left-packed; the right column carries the caps 2⁰, 2¹, 2² and 2³ and the cumulative capacities 1, 3, 7 and 15 = 2⁴ − 1; the bottom lines name the doubling and the twelve-node witness 1 + 2 + 4 = 7 < 12 ≤ 15 = 7 + 8, so level 3 is needed." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The level census — at most 2ⁱ nodes at level i</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The four storeys’ caps as slot rows: 1, 2, 4 and 8 seats — each storey at most double the one above.</text>' +
    rows +
    '<text x="94" y="348" font-size="12" fill="#334155">The doubling: each storey doubles the last — 1, 2, 4, 8 — and the running total stays one short of the next power of two.</text>' +
    '<text x="94" y="368" font-size="12" fill="#64748b">Twelve nodes: 1 + 2 + 4 = 7 < 12 ≤ 15 = 7 + 8 — levels 0 through 2 hold only 7 berths, so the hierarchy needs level 3.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE SKEW WITNESS (solution figure) — the fifteen passengers hung    */
/* as one right-hand chain: the head at level 0, the tail at level     */
/* 14, every left link null. The census panel names the height         */
/* n − 1 = 14, the height law’s floor ⌈log₂ 16⌉ − 1 = 3, the gap of   */
/* 11 levels, and the linked list in disguise — the balance problem’s  */
/* seed (B03, B08).                                                    */
/* ------------------------------------------------------------------ */
function ds52SkewWitnessSvg(): string {
  const W = 1000
  const H = 420
  const r = 15
  const px = (i: number) => 90 + (i - 1) * 58
  const py = (i: number) => 100 + (i - 1) * 19

  let chain = ''
  for (let i = 1; i < 15; i++) {
    const x1 = px(i)
    const y1 = py(i)
    const x2 = px(i + 1)
    const y2 = py(i + 1)
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const off = r + 1.5
    chain +=
      '<line x1="' + (x1 + ux * off).toFixed(1) + '" y1="' + (y1 + uy * off).toFixed(1) +
      '" x2="' + (x2 - ux * off).toFixed(1) + '" y2="' + (y2 - uy * off).toFixed(1) +
      '" stroke="#94a3b8" stroke-width="1.5"/>'
  }
  for (let i = 1; i <= 15; i++) {
    chain +=
      '<circle cx="' + px(i) + '" cy="' + py(i) + '" r="' + r + '" fill="' + (i === 15 ? '#059669' : '#2563eb') + '"/>' +
      '<text x="' + px(i) + '" y="' + (py(i) + 4.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + i + '</text>'
  }

  const panel =
    '<rect x="76" y="284" width="470" height="104" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="92" y="306" font-size="13" font-weight="700" fill="#1e293b">THE SKEW WITNESS — 15 nodes, one chain, every node one right child</text>' +
    '<text x="92" y="328" font-size="12" fill="#1e293b">height = n − 1 = 14 — the head at level 0, the tail at level 14</text>' +
    '<text x="92" y="350" font-size="12" fill="#334155">the floor: ⌈log₂ 16⌉ − 1 = 3 — the chain stands 11 levels above it</text>' +
    '<text x="92" y="372" font-size="12" fill="#334155">read top to bottom — the linked list, the balance problem’s seed</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The skew witness: fifteen circular nodes in a right-hand chain, each node the single right child of the one above, the head at level 0 and the tail at level 14; the census panel states height n minus 1 equals 14, the height law’s floor of 3 for fifteen nodes, the gap of 11 levels, and that the chain is the linked list in disguise." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The skew witness — the chain of fifteen nodes, height n − 1</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">One right child per node, no left children: the binary tree’s worst case is the linked list in disguise — every level holds one node.</text>' +
    '<text x="90" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">the head — level 0</text>' +
    '<text x="16" y="136" font-size="12" fill="#64748b">left links: null</text>' +
    chain +
    panel +
    '<text x="902" y="396" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">the tail — level 14</text>' +
    '</svg>'
  )
}

export const blocks52c: Block[] = [
  { kind: 'heading', text: 'The skew witness and the three binary walks' },
  {
    kind: 'para',
    text: 'The height law is a floor, and floors are easy to stand on. The opposite pole — the ceiling — is one drawing. Take the fifteen passengers and hang them as a single chain. P1 at the root. P2 as P1’s right child. P3 as P2’s right child. And so on down to P15. Every node carries exactly one child. Every left seat stands empty. The longest root-to-leaf path walks all fourteen edges from P1 down to P15. So the tree’s height is 14. In general that is n − 1: a tree of n nodes in one chain has height n − 1. Nothing in the binary tree’s contract forbids the chain. The count law demanded at least 3. The chain stands at 14. The law is silent, because a floor never said how tall a tree may grow. A tall tree is still a legal tree. That is exactly the trouble.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE SKEW WITNESS — the linked list in disguise',
    text: 'A tree of n nodes in one chain, every node one child, has height n − 1. For the fifteen-passenger roster, that is height 14 against the height law’s floor of 3. Now read the chain from the root down. Chapter 3 reappears: one head, one next link per record, one long walk to find anything. The binary tree’s worst case IS the linked list. The disguise is the balance problem’s seed. A binary tree’s height is only guaranteed short if something keeps it short. That something is lesson 5.4’s subject.',
  },
  {
    kind: 'para',
    text: 'The disguise deserves its own paragraph, because it prices the chapter ahead. Chapter 3 measured the linked list exactly. An insert at the head was two pointer writes. But a search walked the chain record by record. A walk to the far end touched every node. The skewed binary tree inherits the whole bill. The same fifteen reservation records. The same one-link-per-node layout. Finding the passenger at the chain’s end means walking all fourteen links. Same fifteen passengers — very different walks. Now picture the two ends. The perfect tree: height 3, every walk short. The chain: height 14, one walk the length of the roster. Between those two ends lies every binary tree the railway will ever grow. Lesson 5.3 grows the roster into a search structure whose fate depends on which end of that gap it lands in. Lesson 5.4 installs the rotations that keep it near the perfect end. This lesson only draws the gap. Then it keeps the promise 5.1 made about the fourth walk.',
  },
  {
    kind: 'para',
    text: 'So, to the walks. Lesson 5.1 read a general tree three ways. The preorder: a node before its subtrees. The postorder: a node after them. The level order: the queue’s census. And it confessed that a fourth walk made no sense there. That fourth walk is the **inorder**, which visits between the subtrees. “Between” needs exactly two subtrees in a known order — left first, right second. And that is precisely what the binary rule bought. Every binary-tree node has a left subtree and a right subtree. Either may be empty. The visit can sit in any of three positions: before both walks, between them, or after both. Three walks, one recursion, the visit moved. Three positions, three walks. That is all the memorizing there is.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Preorder — (node, left, right): visit the node first. Then walk the left subtree. Then the right. Every parent is read before its children, and the root of any subtree comes first.',
      'Inorder — (left, node, right): walk the left subtree first. Visit the node between. Then walk the right. This is the walk 5.1 promised the binary world, and the one 5.3’s search tree will live by.',
      'Postorder — (left, right, node): walk both subtrees first. Visit the node last. Every child is read before its parent, and the root of the whole tree comes last.',
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The three binary walks — one recursion, the visit moved',
    text: 'A walk of a binary tree is said to be a preorder if it visits (node, left, right); an inorder if it visits (left, node, right); and a postorder if it visits (left, right, node). In five-year-old words: the three walks are one algorithm with the visit line lifted to a different spot. The same two recursive calls, in the same order — only the visit moved. Each walk visits every node exactly once. So all three run in O(n) on a tree of n nodes. What differs is the order in which the nodes come out.',
  },
  {
    kind: 'algorithm',
    title: 'The three binary walks — one recursion, the visit moved',
    lines: [
      { code: 'WALK(node, order)', note: 'one procedure, three orders' },
      { code: '  if node = null then return', note: 'the empty tree is a binary tree — the recursion’s base' },
      { code: '  if order = preorder then visit(node)', note: 'the visit before both walks — (node, left, right)' },
      { code: '  WALK(node.left, order)', note: 'the left subtree first, always' },
      { code: '  if order = inorder then visit(node)', note: 'the visit between the walks — (left, node, right)' },
      { code: '  WALK(node.right, order)', note: 'then the right subtree, always' },
      { code: '  if order = postorder then visit(node)', note: 'the visit after both walks — (left, right, node)' },
    ],
    note: 'All three orders share every line but the visit’s position; each node is visited exactly once, so each walk costs O(n).',
  },
  {
    kind: 'para',
    text: 'Read the algorithm once, and the three walks stop being three things to memorize. The procedure descends the same way every time. Left call, then right call. The only question is when the visit fires. Before the left call? That is preorder. Between the calls? That is inorder. After the right call? That is postorder. The empty tree returns at once. That is why absent children simply add nothing to the sequence. And the recursion visits each node exactly once — one visit per call. So the cost is O(n) for all three orders alike. The sequences differ. The bill does not.',
  },
  {
    kind: 'example',
    title: 'Illustration 5. Walk the upper tree three ways',
    steps: [
      'Take the roster seating’s upper tree — the perfect tree of height 2 holding P1 at the root, P2 and P3 at level 1, and P4 through P7 at level 2, seven nodes in all.',
      'So, preorder (node, left, right). P1 comes first. Then the left subtree preorder — P2, P4, P5. Then the right — P3, P6, P7. The sequence reads P1 · P2 · P4 · P5 · P3 · P6 · P7, every parent before its children.',
      'Now, inorder (left, node, right). The left subtree inorder comes first — P4, P2, P5. Then P1. Then the right subtree — P6, P3, P7. The sequence reads P4 · P2 · P5 · P1 · P6 · P3 · P7, every node between its subtrees.',
      'Check postorder (left, right, node). The left subtree postorder comes first — P4, P5, P2. Then the right — P6, P7, P3. Then P1 comes last. The sequence reads P4 · P5 · P2 · P6 · P7 · P3 · P1, every child before its parent.',
      'Hence the same seven labels come out in three orders. The visit moved, and nothing else. The three sequences are permutations of one another, as they must be: same tree, same nodes, same recursion.',
    ],
    answer: 'Preorder P1 · P2 · P4 · P5 · P3 · P6 · P7; inorder P4 · P2 · P5 · P1 · P6 · P3 · P7; postorder P4 · P5 · P2 · P6 · P7 · P3 · P1.',
  },
  {
    kind: 'table',
    caption: 'The three walks of the fifteen-passenger perfect tree, node by node — the same fifteen tags in three orders. Preorder reads every parent before its subtree. Inorder reads every node between its subtrees. Postorder reads every child before its parent. All three are O(n): fifteen visits, once each, in every column.',
    head: ['Walk', 'The order', 'The roster read, node by node'],
    rows: [
      ['Preorder', '(node, left, right)', 'P1 · P2 · P4 · P8 · P9 · P5 · P10 · P11 · P3 · P6 · P12 · P13 · P7 · P14 · P15'],
      ['Inorder', '(left, node, right)', 'P8 · P4 · P9 · P2 · P10 · P5 · P11 · P1 · P12 · P6 · P13 · P3 · P14 · P7 · P15'],
      ['Postorder', '(left, right, node)', 'P8 · P9 · P4 · P10 · P11 · P5 · P2 · P12 · P13 · P6 · P14 · P15 · P7 · P3 · P1'],
    ],
  },
  {
    kind: 'para',
    text: 'Stare at the three rows and the fingerprints appear. The preorder begins P1. The root comes first, always, because the visit precedes both walks. The postorder ends P1. The root comes last, always, because the visit follows both. The inorder parks P1 in the middle — eighth of fifteen. The seven tags of the left subtree come before it. The seven of the right come after it. The inorder splits any tree at its root. That split is the walk lesson 5.1 owed the binary world. In this roster tree the tags sit in roster order, so the inorder sequence is not sorted. But keep the walk. When lesson 5.3 grows the roster into a binary search tree, the very same inorder walk will return the passengers in sorted order. That law will define the structure. The root tells you the walk. That is a handy check on any examination question.',
  },
  {
    kind: 'para',
    text: 'One more walk closes the loop with the previous section. Lesson 5.1’s level order reads a tree storey by storey, left to right. On a general tree it needs the queue of chapter 4 to hold the discovered children. On a complete tree in the array representation, the level order is already lying in the cells. The seating packed level by level, left to right. So the level-order walk is simply the array read from cell 1 to cell n. Of the four walks, three are one recursion with the visit moved. The fourth is the array’s own order. The complete tree keeps all four in the family. The cells are already in order. No recursion needed.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the standing MCQ families',
    text: 'The examination register draws on this lesson by the property, not the accident. What is the maximum node count at level i? The census 2ⁱ. The node count of a perfect tree of height h? 2ʰ⁺¹ − 1 — fifteen at height 3. The minimum height for n nodes? ⌈log₂(n + 1)⌉ − 1 — three edges for eight nodes and for fifteen alike. The leaf ceiling? 2ʰ — eight at height 3. Then come the full, complete and perfect verdicts on a drawn tree. Then the array arithmetic: node 4’s children at cells 8 and 9, node 9’s parent at cell 4. And the pre, in and post traces of a drawn binary tree. Each is a one-step census from this lesson’s laws. The numbers are few, and the families repeat.',
  },
  {
    kind: 'para',
    text: 'And so the binary tree stands measured. Two children, named and ordered. Levels capped at powers of two. Fifteen passengers seated exactly at height 3. Eight leaves on the bottom storey. The complete shape packed into an array whose arithmetic makes kinship a multiplication. The chain standing fourteen tall as the warning. And three walks — one recursion, the visit moved — that read any of it aloud. The next lesson asks the question this census was building toward. What if the tree’s order were not just left and right, but left-small and right-large? Grow the fifteen-passenger roster into a binary search tree, and chapter 1’s binary search stands upright as a structure. The height law becomes the search cost. The chain becomes the warning it already is. And the balance problem begins.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The fifteen-passenger roster sits in a perfect binary tree of height 3. How many nodes does the tree hold? And how does the count read level by level?',
        options: [
          '15 nodes — level 0 holds 1, level 1 holds 2, level 2 holds 4 and level 3 holds 8, and 1 + 2 + 4 + 8 = 2⁴ − 1',
          '16 nodes — a tree of height 3 tops out at 2⁴, one node for every power-of-two storey',
          '8 nodes — the census only counts the deepest level, and level 3 holds 2³ = 8',
          '14 nodes — the tree law says n − 1, so a fifteen-passenger tree holds fourteen nodes',
          '7 nodes — the first three storeys hold 1 + 2 + 4, and the bottom level is left for the leaves’ census',
        ],
        answer: 0,
        explain:
          'The perfect tree fills every level. The level census caps a height-3 tree’s storeys at 1, 2, 4 and 8. The sum is 15 = 2⁴ − 1, one short of the next power. Option 0 it is — the roster seated exactly. Option 1 confuses the sum with the next power: 2⁴ = 16 is one more than the geometric sum, and no height-3 binary tree can hold sixteen nodes. Option 2 counts one storey and calls it the tree. The three storeys above hold 1, 2 and 4 nodes between them. Option 3 misapplies the tree law: n − 1 = 14 counts the edges of a fifteen-node tree, not its nodes. The law assumes the node count and prices the links. Option 4 stops after level 2. 1 + 2 + 4 = 7 is the perfect tree of height 2, and the roster still has eight passengers standing.',
      },
      {
        q: 'The railway wants a binary tree holding the eight stations, one node each. What is the smallest height that tree can stand? And why?',
        options: [
          'Height 2 — levels 0 through 2 hold 1 + 2 + 4 = 7 berths, and 7 is close enough to eight for the seating to squeeze',
          'Height 7 — a chain of eight nodes has height 8 − 1, and the chain is the most compact shape there is',
          'Height 4 — the law reads ⌈log₂ 8⌉ + 1, and ⌈log₂ 8⌉ = 3',
          'Height 3 — the law reads ⌈log₂(n + 1)⌉ − 1, so ⌈log₂ 9⌉ − 1 = 4 − 1 = 3: levels 0 through 2 hold only 7 berths, and the eighth station needs level 3',
          'No minimum exists — the height depends on the order the stations were grafted, not on the count',
        ],
        answer: 3,
        explain:
          'The height law is the level census turned around. n nodes need height at least ⌈log₂(n + 1)⌉ − 1. For n = 8 that is ⌈log₂ 9⌉ − 1 = 4 − 1 = 3. The witness chain reads 1 + 2 + 4 = 7 < 8 ≤ 15 = 7 + 8, so level 3 must open. A well-packed tree of height 3 holds up to fifteen — option 3. Option 0 is refuted by its own arithmetic: seven berths cannot seat eight stations, and no squeeze exists in a census. Option 1 quotes the chain — the maximum height, the least compact shape — while the question asks for the minimum. Option 2 misquotes the law twice. The n + 1 belongs inside the logarithm, and the law subtracts one rather than adding. The honest reading gives 3, not 4. Option 4 confuses the floor with the outcome. The grafting order changes the height achieved, but no arrangement beats the count’s floor. Eight nodes cannot stand shorter than three.',
      },
      {
        q: 'A complete binary tree sits in an array with the root at cell 1 and no gaps. Where do node 4’s children sit? And where does node 9’s parent sit?',
        options: [
          'Node 4’s children sit at cells 4 + 1 = 5 and 4 + 2 = 6, and node 9’s parent sits at cell 9 − 1 = 8',
          'Node 4’s children sit at cells 2 · 4 = 8 and 2 · 4 + 1 = 9, and node 9’s parent sits at cell ⌊9/2⌋ = 4',
          'Node 4’s children sit at cells 3 and 5 — one off the parent either side — and node 9’s parent sits at cell ⌊9/2⌋ = 4',
          'Node 4’s children sit at cells 2 · 4 − 1 = 7 and 2 · 4 = 8, and node 9’s parent sits at cell ⌈9/2⌉ = 5',
          'Node 4’s children sit at cells 8 and 9, and node 9’s parent sits at cell 9 − 4 = 5',
        ],
        answer: 1,
        explain:
          'The array address is arithmetic, and the two facts check each other. Node 4’s children sit at cells 2 · 4 = 8 and 2 · 4 + 1 = 9. Node 9’s parent sits at ⌊9/2⌋ = 4. Option 1 — and 9 = 2 · 4 + 1 confirms node 9 as the right child. Option 0 treats the array as a list. Cell neighbours are not kin, and kinship is multiplicative, not additive. Adding one or two to an index finds no family. Option 2 half-remembers the law. The parent halving is right, but children are found by doubling and adding one, never by stepping one off either side. Option 3 swaps in a zero-based habit. With the root at cell 1 the pair is 2i and 2i + 1, and the parent is the floor of the halving. The ceiling would send the odd child 9 to the wrong house at 5. Option 4 gets the children right by memory but computes the parent by subtraction. A parent is found by halving an index, not by differencing it.',
      },
      {
        q: 'Three census words describe binary-tree shapes: full, complete and perfect. Which sentence is the honest one?',
        options: [
          'Every complete binary tree is full, because the left-to-right fill leaves no node with a single child',
          'Every full binary tree is complete, because zero-or-two children fill every level evenly',
          'A perfect binary tree is one in which every node has exactly two children',
          'Full means every level is filled except possibly the last, which fills left to right',
          'The perfect tree is both full and complete — every node carries 0 or 2 children and every level sits full, so the roster’s fifteen-node tree of height 3 is all three at once',
        ],
        answer: 4,
        explain:
          'Perfect means every level completely filled, and that forces both other laws. A node above a full level must own both children (full). And there is no partial level left to fill (complete). The fifteen-node roster tree is the witness — option 4. Option 0 fails on the last level’s right edge. A complete tree of ten nodes has node 5 owning only its left child. Complete, but not full. Option 1 fails on raggedness. A root whose left child owns two children while the right child is a leaf is full, but its last level is not filled left to right. Full, but not complete. Option 2 describes an impossibility. A finite tree must end in leaves with zero children, so “every node exactly two” never terminates. The perfect law is about levels, and the height-3 tree’s eight leaves carry none. Option 3 recites the definition of complete under the name of full — exactly the swap the examination sets as its trap.',
      },
      {
        q: 'A binary tree is built as one chain of fifteen nodes — every node one right child, no left child anywhere. What is the tree’s height? And what structure is it in disguise?',
        options: [
          'Height 15 — fifteen nodes stack into fifteen storeys, one node per storey',
          'Height 14 — a chain of n nodes has height n − 1, and the chain is the linked list in disguise: one head, one next link per record',
          'Height 3 — the height law forces ⌈log₂ 16⌉ − 1 = 3 on every fifteen-node tree',
          'Height 14, and the tree is the perfect roster tree in disguise — the same fifteen nodes, merely re-hung in a line',
          'Height 14 only because the children are right children — the same chain built on left links would stand at height 7',
        ],
        answer: 1,
        explain:
          'The skew witness: one chain, every node one child, height n − 1 = 14. Read it from the root down and it is chapter 3’s linked list — one head and one next link per record, the balance problem’s seed. Option 1. Option 0 is off by one. The root’s level is level 0, so fifteen stacked nodes occupy levels 0 through 14, and the height, counting edges, is 14. Option 2 turns a floor into a verdict. The height law says fifteen nodes need at least 3, and the chain happily stands at 14. A minimum is never a maximum. Option 3 keeps the count and loses the shape. The perfect tree fills its levels and stands at height 3. Height follows shape, not count, and no re-hanging makes a chain perfect. Option 4 invents an order-sensitivity. A left chain and a right chain are indeed different binary trees, because the seats are named. But both walk fourteen edges. The height is blind to which seat is used. Keep the count and the shape apart, and this family of questions stays easy.',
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
            q: 'The level-census drill. State the most nodes a binary tree can hold at each of levels 0 through 3. Give the cumulative capacity after each level. Then find the smallest height that can seat all twelve nodes of the Amba Valley zone hierarchy (headquarters, three zones, eight stations).',
            solution: [
              'Take the census level by level. Level 0 holds at most 1 node — the root alone. Level 1 at most 2. Level 2 at most 4. Level 3 at most 8. Each storey is at most double the one above.',
              'So, the cumulative capacities: after level 0, 1; after level 1, 1 + 2 = 3; after level 2, 3 + 4 = 7; after level 3, 7 + 8 = 15 = 2⁴ − 1.',
              'Now, seat the hierarchy’s twelve nodes. A height-2 tree spans levels 0 through 2 — at most 1 + 2 + 4 = 7 berths, and 7 < 12.',
              'Check the height-3 tree. Levels 0 through 3 offer 15 = 7 + 8 berths, and 12 ≤ 15. So level 3 is needed and sufficient.',
              'Hence the smallest height that seats twelve nodes is 3 — the witness chain 1 + 2 + 4 = 7 < 12 ≤ 15 = 7 + 8. It is the same band arithmetic that seats eight through fifteen nodes at height 3.',
            ],
            answer:
              'Level caps 1, 2, 4, 8; cumulative capacities 1, 3, 7, 15 = 2⁴ − 1; the twelve-node hierarchy needs height 3, since levels 0 through 2 hold only 7 < 12 nodes.',
            figures: [
              {
                caption:
                  'The level census plate for this solution. The four storeys’ caps appear as filled slot rows — 1, 2, 4 and 8 seats. The right side carries the cumulative capacities 1, 3, 7 and 15 = 2⁴ − 1. And the twelve-node witness chain 1 + 2 + 4 = 7 < 12 ≤ 15 = 7 + 8 names level 3 as the one the hierarchy needs.',
                svg: ds52LevelCensusSvg(),
              },
            ],
          },
          {
            q: 'The perfect census, audited. The fifteen-passenger roster sits in the perfect tree of height 3. Count the leaves. Count the internal nodes. Verify the full census (every internal node exactly two children). And check the tree law’s edge count from lesson 5.1.',
            solution: [
              'Take the perfect tree of height 3: every level full, so level 3 holds all the leaves — 8 of them, one per seat of the bottom storey.',
              'So, the internal nodes are the rest: 15 − 8 = 7. These are the nodes of levels 0 through 2, and every one of them is a parent.',
              'Now, audit the full census. Every internal node of a perfect tree owns exactly two children. So the child links number 2 × 7 = 14.',
              'Check the tree law. A tree with n nodes has exactly n − 1 edges, and 15 − 1 = 14. The link audit and the tree law agree on the same fourteen edges.',
              'Hence the census closes with no remainder. 8 leaves + 7 internal = 15 nodes. 14 child links = 14 edges. And every internal node is full. The perfect tree is the full census at its ceiling.',
            ],
            answer:
              '8 leaves (all at level 3), 7 internal nodes, 2 × 7 = 14 child links — exactly the tree law’s n − 1 = 14 edges; the audit closes with no remainder.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The array arithmetic walk. The first ten passengers P1 through P10 sit in the complete tree’s array, root at cell 1, packed level by level, left to right. Locate node 4’s children. Locate node 9’s parent, node 5’s children, the root’s children, and node 10’s parent. And say exactly why node 5’s right child is absent.',
            solution: [
              'Take the address laws. The children of node i sit at cells 2i and 2i + 1. Its parent sits at cell ⌊i/2⌋.',
              'So, node 4’s children: 2 · 4 = 8 and 2 · 4 + 1 = 9. The siblings sit in adjacent cells, as doubling and doubling-plus-one always place them.',
              'Now, node 9’s parent: ⌊9/2⌋ = 4. And node 5’s children: 2 · 5 = 10, which exists, and 2 · 5 + 1 = 11, which would land beyond n = 10.',
              'Check the root and the tail. Node 1’s children sit at 2 · 1 = 2 and 2 · 1 + 1 = 3. And node 10’s parent is ⌊10/2⌋ = 5 — so node 10 is node 5’s left child.',
              'Hence node 5’s right child is absent because the tree stops at n = 10. The left-to-right fill seats the tenth node in cell 10 and leaves cell 11 unborn. The last level has three of its eight berths filled, all on the left.',
            ],
            answer:
              'Node 4 → children 8 and 9; node 9 → parent 4; node 5 → left child 10, right child absent (2 · 5 + 1 = 11 > 10); the root → children 2 and 3; node 10 → parent 5 — and the fill stops at n = 10, cell 11 unborn.',
          },
          {
            q: 'The height-law band. Apply the minimum-height law h ≥ ⌈log₂(n + 1)⌉ − 1 to n = 7, n = 8, n = 14 and n = 15. Then write the witness chain that shows why fourteen nodes still need level 3.',
            solution: [
              'Take n = 7: ⌈log₂ 8⌉ − 1 = 3 − 1 = 2. Seven nodes fit exactly in levels 0 through 2 — the perfect tree 1 + 2 + 4.',
              'So, n = 8: ⌈log₂ 9⌉ − 1 = 4 − 1 = 3. That is because 8 < 9 ≤ 16 sends the ceiling to 4. The eighth node needs level 3.',
              'Now, n = 14 and n = 15: ⌈log₂ 15⌉ − 1 = 4 − 1 = 3 and ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. Both sit in the same band of three.',
              'Check the witness chain for fourteen. Levels 0 through 2 cap at 1 + 2 + 4 = 7, and 7 < 14. Levels 0 through 3 cap at 15 = 7 + 8, and 14 ≤ 15. So level 3 is needed even one passenger short of the roster.',
              'Hence the band. Seven nodes stand at minimum height 2. Eight through fifteen all need height 3. The count alone fixes the floor, and the perfect fifteen achieves it exactly.',
            ],
            answer:
              'n = 7 → 2; n = 8 → 3; n = 14 → 3; n = 15 → 3 — the witness 1 + 2 + 4 = 7 < 14 ≤ 15 = 7 + 8 shows that levels 0 through 2 hold only seven berths, so fourteen needs level 3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The skew witness, priced. The fifteen passengers arrive one by one. Each new passenger is grafted as the current tail’s right child — a single right-hand chain. Give the resulting height. Give the height law’s floor for fifteen nodes. Give the size of the gap between them. Name the structure the chain is in disguise. And name the lesson of this chapter that repairs the gap.',
            solution: [
              'Take the chain. Fifteen nodes, every node one right child. The longest root-to-leaf path walks from P1 down to P15, crossing 14 edges.',
              'So, the height is n − 1 = 15 − 1 = 14. That is the skew witness: every level holds exactly one node.',
              'Now, the floor. The height law demands at least ⌈log₂ 16⌉ − 1 = 4 − 1 = 3 for fifteen nodes. And the perfect tree achieves it.',
              'Check the gap: 14 − 3 = 11 levels above the floor. And the chain is chapter 3’s linked list in disguise — one head, one next link per record, every search a walk.',
              'Hence the repair is lesson 5.4’s rotations. The AVL tree keeps every node’s balance factor legal and holds the height near the floor. The balance problem this chain seeds is the very thing 5.4 exists to solve.',
            ],
            answer:
              'Height 14 = n − 1 against the floor of ⌈log₂ 16⌉ − 1 = 3 — a gap of 11 levels; the chain is the linked list in disguise, and lesson 5.4’s AVL rotations close the gap.',
            figures: [
              {
                caption:
                  'The skew witness plate for this solution. The fifteen passengers hang as one right-hand chain — the head at level 0, the tail at level 14, every left link null. The census panel names height n − 1 = 14, the floor ⌈log₂ 16⌉ − 1 = 3, the gap of 11 levels, and the linked list in disguise.',
                svg: ds52SkewWitnessSvg(),
              },
            ],
          },
          {
            q: 'The walk, identified. A seven-node binary tree is walked, and the visit sequence reads P4 · P2 · P5 · P1 · P6 · P3 · P7. The tree is the roster seating’s upper tree: P1 at the root, P2 and P3 its children, P4 and P5 under P2, P6 and P7 under P3. Name the walk. Then give the other two walks’ sequences.',
            solution: [
              'Take the sequence’s split. P1 sits exactly in the middle — three tags before it (P4, P2, P5) and three after it (P6, P3, P7). That is the inorder’s fingerprint: the root between its subtrees.',
              'So, confirm on the tree. The left subtree’s inorder is P4, P2, P5 — P4 under P2 on the left, P5 on the right. Then P1. Then the right subtree’s P6, P3, P7. That is the given sequence, node by node.',
              'Now, the preorder (node, left, right). P1 first, then P2, P4, P5, then P3, P6, P7 — every parent read before its children.',
              'Check the postorder (left, right, node). P4, P5, P2 first, then P6, P7, P3, and P1 last — every child read before its parent.',
              'Hence the identification. The given sequence is the inorder walk. And the three sequences are permutations of the same seven tags — one recursion with the visit moved.',
            ],
            answer:
              'The sequence is the inorder (left, node, right) — P1 sits between its two subtrees; the preorder reads P1 · P2 · P4 · P5 · P3 · P6 · P7, and the postorder reads P4 · P5 · P2 · P6 · P7 · P3 · P1.',
          },
        ],
      },
    ],
  },
]


export const lesson52: Lesson = {
  id: 'ds-binary-trees-properties',
  number: '5.2',
  title: 'Binary Trees and Their Properties',
  concepts: [
          'The binary constraint: at most two named children, left and right',
          'The level census: level i holds at most 2ⁱ nodes (1/2/4/8)',
          'The perfect tree: height 3 holds 2⁴ − 1 = 15 nodes (1+2+4+8)',
          'The height law: n nodes force height at least ⌈log₂(n+1)⌉ − 1',
          'The full/complete census: the complete tree’s shape is the array representation’s',
          'The skew witness: a chain of n nodes has height n − 1 — the linked list in disguise',
  ],
  objectives: [
          'You can count the levels: 1/2/4/8 at levels 0-3',
          'You can seat the roster: the perfect 15-node tree = 1+2+4+8',
          'You can apply the height law: 15 nodes force height 3; the 8 stations force 3',
          'You can map the array representation: parent ⌊i/2⌋, children 2i and 2i+1 (node 4 to 8 and 9)',
          'You can walk pre/in/post on a binary tree: the same recursion, the visit moved',
  ],
  prerequisites: ['ds-tree-idea-traversal-census'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks52a,
    ...blocks52b,
    ...blocks52c,
  ],
}
