import type { Block } from '../../../src/data/library/types'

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
    text: 'Lesson 5.1 ended with a promise left on the platform. The zone hierarchy — headquarters at the root, three zones beneath it, the eight stations at the leaves — had been read three ways: the preorder that speaks the root first, the postorder that speaks it last, and the level order that queues storey by storey. But a fourth walk, the inorder, was confessed missing: the walk that visits the left branch, then the node, then the right branch. On a general tree the confession was honest — a node with five children has no obvious middle to visit between them, and no named left or right to frame the question. The inorder needed a world in which every node owned exactly two named subtrees. This lesson builds that world.',
  },
  {
    kind: 'para',
    text: 'The discipline is a single constraint, and the whole lesson narrows to it. A **binary tree** is a tree in which every node owns at most two children, and those two possibilities are not a crowd but a named pair of seats: the left child and the right child. The naming is structure, not decoration. A node whose left child is one passenger and whose right child is another is a different binary tree from the same node with the two passengers swapped — same nodes, same edges, different tree. Order is part of the contract. The binary tree is the first shape in this book whose children carry addresses of their own, and those two addresses — left and right — are about to do all of the work.',
  },
  {
    kind: 'para',
    text: 'Why narrow the world to two? Because two is the smallest branching factor that still branches, and the smallest that can carry order. With one child per node there is no structure at all — that is a list, and chapter 3 already owns it. With two, a node can divide the world into “this side” and “that side”, and a tree full of such divisions can index and search: the binary search tree of lesson 5.3 is exactly a tree whose left side means “smaller” and whose right side means “larger”. Every census in this lesson falls out of the constraint by doubling, and the railway world rides along as always — the fifteen-passenger roster and the eight stations are the counts this lesson seats. By the end, the roster will sit in a tree that appears to have been measured for it.',
  },
  { kind: 'heading', text: 'The binary constraint — two children, named and ordered' },
  {
    kind: 'para',
    text: 'Define the structure precisely. A **binary tree** is either the empty tree — no nodes at all, which counts as a binary tree, and the recursion that follows will lean on that honesty — or it is a node together with an ordered pair of binary trees: a left subtree and a right subtree, each of which may itself be empty. The node is the parent of its left child when that seat is filled, and of its right child when it is; either seat may stand empty while the other is filled. That asymmetry is real structure: a node with a left child and no right child, and the same node with a right child and no left child, are two different binary trees — though a general tree, seeing only “one child”, would call them the same shape.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'binary tree', def: 'Either the empty tree, or a node with an ordered pair of binary subtrees — a left subtree and a right subtree, each possibly empty. At most two children per node, and the two seats are named.' },
      { term: 'left child', def: 'The node occupying the first of a parent’s two named seats — drawn on the left in every figure in this book, and held in the node’s left link.' },
      { term: 'right child', def: 'The node occupying the second seat, drawn on the right; a single right child with an empty left seat is a different tree from a single left child.' },
      { term: 'left subtree', def: 'The entire binary tree hanging from the left child’s position — that child and all its descendants; the recursion’s first branch.' },
      { term: 'right subtree', def: 'The binary tree hanging from the right seat; the recursion’s second branch, walked second in every walk of this lesson.' },
      { term: 'empty tree', def: 'The binary tree with no nodes — the base case of every binary-tree recursion, and the reason the “at most two” laws hold without exceptions.' },
      { term: 'ordered structure', def: 'A shape in which positions carry meaning: the binary tree’s two children form an ordered pair, so exchanging a filled left seat with a filled right seat produces a different tree.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The contract of the binary tree — at most two, named and ordered',
    text: 'Every node owns at most two children, and the two seats are named: a left child and a right child. Each seat may be filled or empty independently, so a node takes one of four shapes — no children, left only, right only, or both — and the seats are ordered: swapping two filled seats produces a different tree. The general tree of lesson 5.1 asked “how many children?”; the binary tree asks the sharper question “which child, in which seat?”. That sharpening is what makes the inorder walk of this lesson meaningful, and it is what will let lesson 5.3’s search tree say “smaller keys left, larger keys right”.',
  },
  {
    kind: 'para',
    text: 'The representation follows chapter 3’s craft directly. A binary-tree node is the record the linked list already used — a payload plus links — except it carries two links instead of one: a left link and a right link, each either null or aimed at a child. In the railway’s world, a passenger record with two links is a binary-tree node, and the tree is the shape the links draw; an empty seat is a null link, and the empty tree is the null pointer itself. Count the links honestly and there are more of them than the tree seems to need — every leaf wastes two, and a tree full of leaves wastes plenty. Lesson 5.5 will put those wasted links to work, and this lesson will not spoil how.',
  },
  {
    kind: 'para',
    text: 'Now the first census, the one every other law in this lesson stands on. Lesson 5.1 pinned the vocabulary of levels: level 0 is the root’s storey, level 1 the root’s children, level 2 their children, and so on down — the stations of the zone tree sat at level 2. Ask of the binary tree the census question: how many nodes can each level hold? Level 0 is capped at one, because a tree has one root. Level 1 is capped at two, because the root owns exactly two seats. Level 2 is capped at four, because each of the level-1 nodes owns two seats of its own. Level 3 caps at eight by the same compounding, and the pattern is already visible: every storey can at most double the one above it, because every node contributes at most two children downward.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE LEVEL CENSUS — level i holds at most 2ⁱ nodes',
    text: 'Level 0 at most 1, level 1 at most 2, level 2 at most 4, level 3 at most 8 — and so on forever: level i of a binary tree holds at most 2ⁱ nodes. The proof is one induction: if level i − 1 holds at most 2ⁱ⁻¹ nodes, and each of those nodes owns at most two seats, then level i holds at most 2 · 2ⁱ⁻¹ = 2ⁱ. The doubling is the branching factor made visible — each storey can be at most twice the storey above it.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the level census storey by storey',
    steps: [
      'Take a binary tree being filled with intent, and start at the top: level 0 holds exactly 1 node, never more, because a tree has exactly one root.',
      'So, level 1: the root owns two named seats, so at most 2 nodes can sit there — one per seat, left and right.',
      'Now, level 2: each of those at-most-2 nodes owns two seats of its own, so the storey holds at most 2 × 2 = 4 nodes.',
      'Check level 3 the same way: at most 2 × 4 = 8 nodes — the ceiling of the fourth storey from the top.',
      'Hence the census doubles by storey — 1, 2, 4, 8 across the first four — and level i holds at most 2ⁱ nodes: the branching factor two, compounded downward.',
    ],
    answer: 'Levels 0, 1, 2 and 3 hold at most 1, 2, 4 and 8 nodes — each storey at most double the one above it, because every node owns at most two seats.',
  },
  {
    kind: 'para',
    text: 'Stare at the census until the number doing the work shows itself: two. The caps 1, 2, 4, 8 are the branching factor compounded storey by storey — one node begets at most two, two beget at most four, four beget at most eight. Chapter 1 met this same two from the other direction: binary search halved a sorted manifest’s window step by step, and the number of halvings it could afford was a logarithm. Doubling downward and halving upward are one ladder climbed from opposite ends, so it should surprise nobody that the logarithm returns later in this lesson as the law of how short a tree can stand. The level census is the doubling; the height law will be its shadow.',
  },
  { kind: 'heading', text: 'The perfect tree — the roster seated exactly' },
  {
    kind: 'para',
    text: 'Cap every storey at once and a shape falls out. A **perfect binary tree** is a binary tree in which every level is completely full — no empty seat anywhere above the deepest storey, and the deepest storey full from end to end. The perfect tree of height 3 therefore holds 1 + 2 + 4 + 8 nodes across levels 0 through 3, and that sum is 15. The chapter’s railway world carries a roster of exactly fifteen passengers — call them P1 through P15, the tags this lesson’s figures will use. The perfect tree of height 3 was measured for the roster: every passenger seated, no seat left over, and no storey deeper than the census allows.',
  },
  {
    kind: 'equation',
    latex: '1 + 2 + 4 + 8 = 2^4 - 1 = 15',
    note: 'The perfect tree of height 3: the level caps summed. The geometric sum lands one short of the next power of two, and one short of 16 is exactly the roster’s fifteen.',
  },
  {
    kind: 'para',
    text: 'The identity deserves a slow walk, because it is the census in one line. Sum the powers of two from 2⁰ to 2³ and the answer is 2⁴ − 1: each full level doubles the running total and adds one, and the running total never quite catches the next power. The arithmetic holds at every height — a perfect tree of height h holds 2ʰ⁺¹ − 1 nodes. Check it against the small heights until it feels inevitable: height 0 holds the lone root, 2¹ − 1 = 1; height 1 holds 3 = 2² − 1; height 2 holds 7 = 2³ − 1; height 3 holds the roster’s fifteen, 2⁴ − 1. The perfect tree is the level census with every cap achieved at once — the fullest shape a binary tree of that height can be, with no room for one node more.',
  },
  {
    kind: 'formula',
    name: 'The perfect census',
    latex: '2^{h+1} - 1',
    note: 'A perfect binary tree of height h holds 2ʰ⁺¹ − 1 nodes — height 3: 2⁴ − 1 = 15, exactly the fifteen-passenger roster. The perfect tree is the maximum node count at every level at once.',
  },
  {
    kind: 'figure',
    caption: 'The fifteen-passenger perfect tree of height 3: P1 at the root on level 0, P2 and P3 at level 1, P4 through P7 at level 2, and the eight leaves P8 through P15 all at level 3 — every level completely full, 1 + 2 + 4 + 8 = 15 = 2⁴ − 1 nodes. The left gutter pins each storey’s census cap; the strip below sums the census and names the leaf law the next section walks.',
    svg: ds52PerfectTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure storey by storey, the way the census demands. P1 rides the root alone on level 0. P2 and P3 fill level 1’s two seats — P2 on the left, P3 on the right, and the order already matters, since swapping them makes a different tree. P4 through P7 fill level 2’s four seats; P8 through P15 fill level 3’s eight. And notice what the bottom storey is: eight leaves, every one of them at the same depth, no leaf anywhere else in the drawing. The perfect tree is the only shape in which all the leaves sit on one full storey — a later section pins that eight as the ceiling on leaves that any height-3 tree can reach, and this tree reaches it.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Seat the roster in the perfect tree',
    steps: [
      'Take the fifteen-passenger roster and the empty perfect frame of height 3 — fifteen seats, no more and no less.',
      'So, seat the head of the roster first: P1 takes level 0’s single seat, the root of the whole shape.',
      'Now, level 1: P2 takes the left seat and P3 the right — the two named positions filled in roster order, left first.',
      'Check level 2: P4 through P7 take the four seats, left to right — the left-to-right fill that this lesson’s array representation will later turn into an address.',
      'Hence level 3: P8 through P15 take the eight seats, left to right — and the seating is exact: 1 + 2 + 4 + 8 = 15, no seat free, no passenger standing.',
    ],
    answer: 'The seating is exact — every level full, all fifteen passengers placed, and the eight leaves P8 through P15 all sharing the bottom storey.',
  },
  {
    kind: 'table',
    caption: 'The level census and the roster’s seating — each storey’s ceiling, the perfect tree’s fill, and the running total. The cumulative column is the census summed: 1, 3, 7, 15 — each one short of the next power of two.',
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
    text: 'The cumulative column is the quiet hero of the table. After level 0 the tree holds at most 1 node; after level 1, at most 3; after level 2, at most 7; after level 3, at most 15 — each total one short of the next power of two, because each storey doubles the total and then adds one. Those cumulative ceilings are the entire arsenal for this lesson’s next question: given a count of nodes, how many levels must the tree have? The seven-berth ceiling on levels 0 through 2 is about to become the reason no arrangement can seat the fifteen-passenger roster in a height-2 tree — count first, shape second.',
  },
  {
    kind: 'para',
    text: 'And that is the question the perfect tree begs. The roster seated exactly — but could it have seated shallower? Could fifteen nodes stand in a tree of height 2, or does the count itself force level 3 to open? The perfect tree is the fullest shape, and fullness is height’s enemy: piling nodes sideways fills levels before it digs new ones. The next section makes the intuition a law — the height law — with the arithmetic that examination papers quote, and then a witness that shows the law biting even one passenger short of the roster.',
  },
]
