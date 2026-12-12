import type { Block } from '../../../src/data/library/types'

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
    text: 'The height law is a floor, and floors are easy to stand on. The opposite pole — the ceiling — is one drawing. Take the fifteen passengers and hang them as a single chain: P1 at the root, P2 as P1’s right child, P3 as P2’s right child, and so on down to P15, every node carrying exactly one child and every left seat standing empty. The longest root-to-leaf path walks all fourteen edges from P1 down to P15, so the tree’s height is 14 — which is n − 1 in general: a tree of n nodes in one chain has height n − 1. Nothing in the binary tree’s contract forbids the chain. The count law demanded at least 3; the chain stands at 14, and the law is silent, because a floor never said how tall a tree may grow.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE SKEW WITNESS — the linked list in disguise',
    text: 'A tree of n nodes in one chain, every node one child, has height n − 1 — for the fifteen-passenger roster, height 14 against the height law’s floor of 3. Read the chain from the root down and chapter 3 reappears: one head, one next link per record, one long walk to find anything — the binary tree’s worst case IS the linked list. The disguise is the balance problem’s seed: a binary tree’s height is only guaranteed short if something keeps it short, and that something is lesson 5.4’s subject.',
  },
  {
    kind: 'para',
    text: 'The disguise deserves its own paragraph, because it prices the chapter ahead. Chapter 3 measured the linked list exactly: an insert at the head was two pointer writes, but a search walked the chain record by record, and a walk to the far end touched every node. The skewed binary tree inherits the whole bill — the same fifteen reservation records, the same one-link-per-node layout, and finding the passenger at the chain’s end means walking all fourteen links. Between the perfect tree, height 3 with every walk short, and the chain, height 14 with one walk the length of the roster, lies every binary tree the railway will ever grow. Lesson 5.3 grows the roster into a search structure whose fate depends on which end of that gap it lands in; lesson 5.4 installs the rotations that keep it near the perfect end. This lesson only draws the gap — and then keeps the promise 5.1 made about the fourth walk.',
  },
  {
    kind: 'para',
    text: 'So to the walks. Lesson 5.1 read a general tree three ways — preorder, a node before its subtrees; postorder, after them; level order, the queue’s census — and confessed that a fourth walk made no sense there: the **inorder**, which visits between the subtrees. “Between” needs exactly two subtrees in a known order — left first, right second — and that is precisely what the binary constraint bought. Every binary-tree node has a left subtree and a right subtree, either possibly empty, and the visit can be placed in any of three positions: before both walks, between them, or after both. Three walks, one recursion, the visit moved.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Preorder — (node, left, right): visit the node first, then walk the left subtree, then the right; every parent is read before its children, and the root of any subtree comes first.',
      'Inorder — (left, node, right): walk the left subtree first, visit the node between, then walk the right; the walk 5.1 promised the binary world, and the one 5.3’s search tree will live by.',
      'Postorder — (left, right, node): walk both subtrees first, visit the node last; every child is read before its parent, and the root of the whole tree comes last.',
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The three binary walks — one recursion, the visit moved',
    text: 'Preorder visits (node, left, right); inorder visits (left, node, right); postorder visits (left, right, node). The three are one algorithm with the visit line lifted to a different position — the same two recursive calls in the same order, only the visit moved. Each walk visits every node exactly once, so all three run in O(n) on a tree of n nodes; what differs is the sequence in which the nodes come out.',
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
    text: 'Read the algorithm once and the three walks stop being three things to memorize. The procedure descends the same way every time — left call, then right call — and the only question is when the visit fires: before the left call for preorder, between the calls for inorder, after the right call for postorder. The empty tree returns at once, which is why absent children simply contribute nothing to the sequence. And because the recursion visits each node exactly once — one visit per call — the cost is O(n) for all three orders alike: the sequences differ, the bill does not.',
  },
  {
    kind: 'example',
    title: 'Illustration 5. Walk the upper tree three ways',
    steps: [
      'Take the roster seating’s upper tree — the perfect tree of height 2 holding P1 at the root, P2 and P3 at level 1, and P4 through P7 at level 2, seven nodes in all.',
      'So, preorder (node, left, right): P1 first, then the left subtree preorder — P2, P4, P5 — then the right — P3, P6, P7; the sequence reads P1 · P2 · P4 · P5 · P3 · P6 · P7, every parent before its children.',
      'Now, inorder (left, node, right): the left subtree inorder — P4, P2, P5 — then P1, then the right subtree — P6, P3, P7; the sequence reads P4 · P2 · P5 · P1 · P6 · P3 · P7, every node between its subtrees.',
      'Check postorder (left, right, node): the left subtree postorder — P4, P5, P2 — then the right — P6, P7, P3 — then P1 last; the sequence reads P4 · P5 · P2 · P6 · P7 · P3 · P1, every child before its parent.',
      'Hence the same seven labels come out in three orders — the visit moved and nothing else — and the three sequences are permutations of one another, as they must be: same tree, same nodes, same recursion.',
    ],
    answer: 'Preorder P1 · P2 · P4 · P5 · P3 · P6 · P7; inorder P4 · P2 · P5 · P1 · P6 · P3 · P7; postorder P4 · P5 · P2 · P6 · P7 · P3 · P1.',
  },
  {
    kind: 'table',
    caption: 'The three walks of the fifteen-passenger perfect tree, node by node — the same fifteen tags in three orders: preorder reads every parent before its subtree, inorder every node between its subtrees, postorder every child before its parent. All three are O(n): fifteen visits, once each, in every column.',
    head: ['Walk', 'The order', 'The roster read, node by node'],
    rows: [
      ['Preorder', '(node, left, right)', 'P1 · P2 · P4 · P8 · P9 · P5 · P10 · P11 · P3 · P6 · P12 · P13 · P7 · P14 · P15'],
      ['Inorder', '(left, node, right)', 'P8 · P4 · P9 · P2 · P10 · P5 · P11 · P1 · P12 · P6 · P13 · P3 · P14 · P7 · P15'],
      ['Postorder', '(left, right, node)', 'P8 · P9 · P4 · P10 · P11 · P5 · P2 · P12 · P13 · P6 · P14 · P15 · P7 · P3 · P1'],
    ],
  },
  {
    kind: 'para',
    text: 'Stare at the three rows and the fingerprints appear. The preorder begins P1 — the root first, always, because the visit precedes both walks. The postorder ends P1 — the root last, always, because the visit follows both. The inorder parks P1 in the middle, eighth of fifteen, with the seven tags of the left subtree before it and the seven of the right after it: the inorder splits any tree at its root, and that split is the walk lesson 5.1 owed the binary world. In this roster tree the tags sit in roster order, so the inorder sequence is not sorted — but keep the walk; when lesson 5.3 grows the roster into a binary search tree, the very same inorder walk will return the passengers in sorted order, and that law will define the structure.',
  },
  {
    kind: 'para',
    text: 'One more walk closes the loop with the previous section. Lesson 5.1’s level order reads a tree storey by storey, left to right — on a general tree it needs the queue of chapter 4 to hold the discovered children. On a complete tree in the array representation, the level order is already lying in the cells: the seating packed level by level, left to right, so the level-order walk is simply the array read from cell 1 to cell n. Of the four walks, three are one recursion with the visit moved; the fourth is the array’s own order — the complete tree keeps all four in the family.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the standing MCQ families',
    text: 'The examination register draws on this lesson by the property, not the accident: the maximum node count at level i (the census 2ⁱ); the node count of a perfect tree of height h (2ʰ⁺¹ − 1 — fifteen at height 3); the minimum height for n nodes (⌈log₂(n + 1)⌉ − 1 — three edges for eight nodes and for fifteen alike); the leaf ceiling (2ʰ — eight at height 3); the full, complete and perfect verdicts on a drawn tree; the array arithmetic (node 4’s children at cells 8 and 9, node 9’s parent at cell 4); and the pre, in and post traces of a drawn binary tree. Each is a one-step census from this lesson’s laws — the numbers are few, and the families repeat.',
  },
  {
    kind: 'para',
    text: 'And so the binary tree stands measured. Two children, named and ordered; levels capped at powers of two; fifteen passengers seated exactly at height 3; eight leaves on the bottom storey; the complete shape packed into an array whose arithmetic makes kinship a multiplication; the chain standing fourteen tall as the warning; and three walks — one recursion, the visit moved — that read any of it aloud. The next lesson asks the question this census was building toward: what if the tree’s order were not just left and right, but left-small and right-large? Grow the fifteen-passenger roster into a binary search tree and chapter 1’s binary search stands upright as a structure — the height law becomes the search cost, the chain becomes the warning it already is, and the balance problem begins.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The fifteen-passenger roster is seated in a perfect binary tree of height 3. How many nodes does the tree hold, and how is the count read level by level?',
        options: [
          '15 nodes — level 0 holds 1, level 1 holds 2, level 2 holds 4 and level 3 holds 8, and 1 + 2 + 4 + 8 = 2⁴ − 1',
          '16 nodes — a tree of height 3 tops out at 2⁴, one node for every power-of-two storey',
          '8 nodes — the census only counts the deepest level, and level 3 holds 2³ = 8',
          '14 nodes — the tree law says n − 1, so a fifteen-passenger tree holds fourteen nodes',
          '7 nodes — the first three storeys hold 1 + 2 + 4, and the bottom level is left for the leaves’ census',
        ],
        answer: 0,
        explain:
          'The perfect tree fills every level, and the level census caps a height-3 tree’s storeys at 1, 2, 4 and 8: the sum is 15 = 2⁴ − 1, one short of the next power — option 0, the roster seated exactly. Option 1 confuses the sum with the next power: 2⁴ = 16 is one more than the geometric sum, and no height-3 binary tree can hold sixteen nodes. Option 2 counts one storey and calls it the tree — the three storeys above hold 1, 2 and 4 nodes between them. Option 3 misapplies the tree law: n − 1 = 14 counts the edges of a fifteen-node tree, not its nodes — the law assumes the node count and prices the links. Option 4 stops after level 2 — 1 + 2 + 4 = 7 is the perfect tree of height 2, and the roster still has eight passengers standing.',
      },
      {
        q: 'The railway wants a binary tree holding the eight stations, one node each. What is the minimum possible height of that tree, and why?',
        options: [
          'Height 2 — levels 0 through 2 hold 1 + 2 + 4 = 7 berths, and 7 is close enough to eight for the seating to squeeze',
          'Height 7 — a chain of eight nodes has height 8 − 1, and the chain is the most compact shape there is',
          'Height 4 — the law reads ⌈log₂ 8⌉ + 1, and ⌈log₂ 8⌉ = 3',
          'Height 3 — the law reads ⌈log₂(n + 1)⌉ − 1, so ⌈log₂ 9⌉ − 1 = 4 − 1 = 3: levels 0 through 2 hold only 7 berths, and the eighth station needs level 3',
          'No minimum exists — the height depends on the order the stations were grafted, not on the count',
        ],
        answer: 3,
        explain:
          'The height law is the level census turned around: n nodes need height at least ⌈log₂(n + 1)⌉ − 1, and for n = 8 that is ⌈log₂ 9⌉ − 1 = 4 − 1 = 3 — the witness chain reads 1 + 2 + 4 = 7 < 8 ≤ 15 = 7 + 8, so level 3 must open and a well-packed tree of height 3 holds up to fifteen — option 3. Option 0 is refuted by its own arithmetic: seven berths cannot seat eight stations, and no squeeze exists in a census. Option 1 quotes the chain — the maximum height, the least compact shape — while the question asks for the minimum. Option 2 misquotes the law twice: the n + 1 belongs inside the logarithm, and the law subtracts one rather than adding — the honest reading gives 3, not 4. Option 4 confuses the floor with the outcome: the grafting order changes the height achieved, but no arrangement beats the count’s floor — eight nodes cannot stand shorter than three.',
      },
      {
        q: 'A complete binary tree is stored in an array with the root at cell 1 and no gaps. Where do node 4’s children sit, and where does node 9’s parent sit?',
        options: [
          'Node 4’s children sit at cells 4 + 1 = 5 and 4 + 2 = 6, and node 9’s parent sits at cell 9 − 1 = 8',
          'Node 4’s children sit at cells 2 · 4 = 8 and 2 · 4 + 1 = 9, and node 9’s parent sits at cell ⌊9/2⌋ = 4',
          'Node 4’s children sit at cells 3 and 5 — one off the parent either side — and node 9’s parent sits at cell ⌊9/2⌋ = 4',
          'Node 4’s children sit at cells 2 · 4 − 1 = 7 and 2 · 4 = 8, and node 9’s parent sits at cell ⌈9/2⌉ = 5',
          'Node 4’s children sit at cells 8 and 9, and node 9’s parent sits at cell 9 − 4 = 5',
        ],
        answer: 1,
        explain:
          'The array address is arithmetic, and the two facts check each other: node 4’s children sit at cells 2 · 4 = 8 and 2 · 4 + 1 = 9, and node 9’s parent sits at ⌊9/2⌋ = 4 — option 1, with 9 = 2 · 4 + 1 confirming node 9 as the right child. Option 0 treats the array as a list: cell neighbours are not kin, and kinship is multiplicative, not additive — adding one or two to an index finds no family. Option 2 half-remembers the law — the parent halving is right, but children are found by doubling and adding one, never by stepping one off either side. Option 3 swaps in a zero-based habit: with the root at cell 1 the pair is 2i and 2i + 1, and the parent is the floor of the halving — the ceiling would send the odd child 9 to the wrong house at 5. Option 4 gets the children right by memory but computes the parent by subtraction — a parent is found by halving an index, not by differencing it.',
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
          'Perfect means every level completely filled, and that forces both other laws: a node above a full level must own both children (full), and there is no partial level left to fill (complete) — the fifteen-node roster tree is the witness, option 4. Option 0 fails on the last level’s right edge: a complete tree of ten nodes has node 5 owning only its left child — complete, but not full. Option 1 fails on raggedness: a root whose left child owns two children while the right child is a leaf is full, but its last level is not filled left to right — full, but not complete. Option 2 describes an impossibility: a finite tree must end in leaves with zero children, so “every node exactly two” never terminates — the perfect law is about levels, and the height-3 tree’s eight leaves carry none. Option 3 recites the definition of complete under the name of full — exactly the swap the examination sets as its trap.',
      },
      {
        q: 'A binary tree is built as a single chain of fifteen nodes — every node one right child, no left child anywhere. What is the tree’s height, and what structure is it in disguise?',
        options: [
          'Height 15 — fifteen nodes stack into fifteen storeys, one node per storey',
          'Height 14 — a chain of n nodes has height n − 1, and the chain is the linked list in disguise: one head, one next link per record',
          'Height 3 — the height law forces ⌈log₂ 16⌉ − 1 = 3 on every fifteen-node tree',
          'Height 14, and the tree is the perfect roster tree in disguise — the same fifteen nodes, merely re-hung in a line',
          'Height 14 only because the children are right children — the same chain built on left links would stand at height 7',
        ],
        answer: 1,
        explain:
          'The skew witness: one chain, every node one child, height n − 1 = 14 — and read from the root down it is chapter 3’s linked list, one head and one next link per record, the balance problem’s seed — option 1. Option 0 is off by one: the root’s level is level 0, so fifteen stacked nodes occupy levels 0 through 14, and the height, counting edges, is 14. Option 2 turns a floor into a verdict: the height law says fifteen nodes need at least 3, and the chain happily stands at 14 — a minimum is never a maximum. Option 3 keeps the count and loses the shape: the perfect tree fills its levels and stands at height 3 — height follows shape, not count, and no re-hanging makes a chain perfect. Option 4 invents an order-sensitivity: a left chain and a right chain are indeed different binary trees, because the seats are named, but both walk fourteen edges — the height is blind to which seat is used.',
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
            q: 'The level-census drill. State the maximum number of nodes a binary tree can hold at each of levels 0 through 3, give the cumulative capacity after each level, and then find the smallest height that can seat all twelve nodes of the Amba Valley zone hierarchy (headquarters, three zones, eight stations).',
            solution: [
              'Take the census level by level: level 0 holds at most 1 node — the root alone; level 1 at most 2; level 2 at most 4; level 3 at most 8 — each storey at most double the one above.',
              'So, the cumulative capacities: after level 0, 1; after level 1, 1 + 2 = 3; after level 2, 3 + 4 = 7; after level 3, 7 + 8 = 15 = 2⁴ − 1.',
              'Now, seat the hierarchy’s twelve nodes: a height-2 tree spans levels 0 through 2 — at most 1 + 2 + 4 = 7 berths, and 7 < 12.',
              'Check the height-3 tree: levels 0 through 3 offer 15 = 7 + 8 berths, and 12 ≤ 15 — level 3 is needed and sufficient.',
              'Hence the smallest height that seats twelve nodes is 3 — the witness chain 1 + 2 + 4 = 7 < 12 ≤ 15 = 7 + 8, the same band arithmetic that seats eight through fifteen nodes at height 3.',
            ],
            answer:
              'Level caps 1, 2, 4, 8; cumulative capacities 1, 3, 7, 15 = 2⁴ − 1; the twelve-node hierarchy needs height 3, since levels 0 through 2 hold only 7 < 12 nodes.',
            figures: [
              {
                caption:
                  'The level census plate for this solution: the four storeys’ caps as filled slot rows — 1, 2, 4 and 8 seats — with the cumulative capacities 1, 3, 7 and 15 = 2⁴ − 1 at the right, and the twelve-node witness chain 1 + 2 + 4 = 7 < 12 ≤ 15 = 7 + 8 naming level 3 as the one the hierarchy needs.',
                svg: ds52LevelCensusSvg(),
              },
            ],
          },
          {
            q: 'The perfect census, audited. The fifteen-passenger roster sits in the perfect tree of height 3. Count the leaves, count the internal nodes, verify the full census (every internal node exactly two children), and check the tree law’s edge count from lesson 5.1.',
            solution: [
              'Take the perfect tree of height 3: every level full, so level 3 holds all the leaves — 8 of them, one per seat of the bottom storey.',
              'So, the internal nodes are the rest: 15 − 8 = 7 — the nodes of levels 0 through 2, every one of them a parent.',
              'Now, audit the full census: every internal node of a perfect tree owns exactly two children, so the child links number 2 × 7 = 14.',
              'Check the tree law: a tree with n nodes has exactly n − 1 edges, and 15 − 1 = 14 — the link audit and the tree law agree on the same fourteen edges.',
              'Hence the census closes with no remainder: 8 leaves + 7 internal = 15 nodes, 14 child links = 14 edges, and every internal node full — the perfect tree is the full census at its ceiling.',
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
            q: 'The array arithmetic walk. The first ten passengers P1 through P10 sit in the complete tree’s array, root at cell 1, packed level by level, left to right. Locate node 4’s children, node 9’s parent, node 5’s children, the root’s children, and node 10’s parent — and say exactly why node 5’s right child is absent.',
            solution: [
              'Take the address laws: the children of node i sit at cells 2i and 2i + 1, and its parent at cell ⌊i/2⌋.',
              'So, node 4’s children: 2 · 4 = 8 and 2 · 4 + 1 = 9 — the siblings in adjacent cells, as doubling and doubling-plus-one always place them.',
              'Now, node 9’s parent: ⌊9/2⌋ = 4 — and node 5’s children: 2 · 5 = 10, which exists, and 2 · 5 + 1 = 11, which would land beyond n = 10.',
              'Check the root and the tail: node 1’s children sit at 2 · 1 = 2 and 2 · 1 + 1 = 3, and node 10’s parent is ⌊10/2⌋ = 5 — node 10 is node 5’s left child.',
              'Hence node 5’s right child is absent because the tree stops at n = 10: the left-to-right fill seats the tenth node in cell 10 and leaves cell 11 unborn — the last level, three of its eight berths filled, all on the left.',
            ],
            answer:
              'Node 4 → children 8 and 9; node 9 → parent 4; node 5 → left child 10, right child absent (2 · 5 + 1 = 11 > 10); the root → children 2 and 3; node 10 → parent 5 — and the fill stops at n = 10, cell 11 unborn.',
          },
          {
            q: 'The height-law band. Apply the minimum-height law h ≥ ⌈log₂(n + 1)⌉ − 1 to n = 7, n = 8, n = 14 and n = 15, and write the witness chain that shows why fourteen nodes still need level 3.',
            solution: [
              'Take n = 7: ⌈log₂ 8⌉ − 1 = 3 − 1 = 2 — seven nodes fit exactly in levels 0 through 2, the perfect tree 1 + 2 + 4.',
              'So, n = 8: ⌈log₂ 9⌉ − 1 = 4 − 1 = 3, because 8 < 9 ≤ 16 sends the ceiling to 4 — the eighth node needs level 3.',
              'Now, n = 14 and n = 15: ⌈log₂ 15⌉ − 1 = 4 − 1 = 3 and ⌈log₂ 16⌉ − 1 = 4 − 1 = 3 — both sit in the same band of three.',
              'Check the witness chain for fourteen: levels 0 through 2 cap at 1 + 2 + 4 = 7, and 7 < 14; levels 0 through 3 cap at 15 = 7 + 8, and 14 ≤ 15 — so level 3 is needed even one passenger short of the roster.',
              'Hence the band: seven nodes stand at minimum height 2; eight through fifteen all need height 3 — the count alone fixes the floor, and the perfect fifteen achieves it exactly.',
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
            q: 'The skew witness, priced. The fifteen passengers arrive one by one, each new passenger grafted as the current tail’s right child — a single right-hand chain. Give the resulting height, the height law’s floor for fifteen nodes, the size of the gap between them, the structure the chain is in disguise, and the lesson of this chapter that repairs the gap.',
            solution: [
              'Take the chain: fifteen nodes, every node one right child — the longest root-to-leaf path walks from P1 down to P15, crossing 14 edges.',
              'So, the height is n − 1 = 15 − 1 = 14 — the skew witness, every level holding exactly one node.',
              'Now, the floor: the height law demands at least ⌈log₂ 16⌉ − 1 = 4 − 1 = 3 for fifteen nodes — and the perfect tree achieves it.',
              'Check the gap: 14 − 3 = 11 levels above the floor — and the chain is chapter 3’s linked list in disguise, one head, one next link per record, every search a walk.',
              'Hence the repair is lesson 5.4’s rotations: the AVL tree keeps every node’s balance factor legal and holds the height near the floor — the balance problem this chain seeds is the very thing 5.4 exists to solve.',
            ],
            answer:
              'Height 14 = n − 1 against the floor of ⌈log₂ 16⌉ − 1 = 3 — a gap of 11 levels; the chain is the linked list in disguise, and lesson 5.4’s AVL rotations close the gap.',
            figures: [
              {
                caption:
                  'The skew witness plate for this solution: the fifteen passengers as one right-hand chain — the head at level 0, the tail at level 14, every left link null — with the census panel naming height n − 1 = 14, the floor ⌈log₂ 16⌉ − 1 = 3, the gap of 11 levels, and the linked list in disguise.',
                svg: ds52SkewWitnessSvg(),
              },
            ],
          },
          {
            q: 'The walk, identified. A seven-node binary tree is walked and the visit sequence reads P4 · P2 · P5 · P1 · P6 · P3 · P7. The tree is the roster seating’s upper tree: P1 at the root, P2 and P3 its children, P4 and P5 under P2, P6 and P7 under P3. Name the walk, and give the other two walks’ sequences.',
            solution: [
              'Take the sequence’s split: P1 sits exactly in the middle — three tags before it (P4, P2, P5) and three after it (P6, P3, P7) — which is the inorder’s fingerprint: the root between its subtrees.',
              'So, confirm on the tree: the left subtree’s inorder is P4, P2, P5 — P4 under P2 on the left, P5 on the right — then P1, then the right subtree’s P6, P3, P7: the given sequence, node by node.',
              'Now, the preorder (node, left, right): P1 first, then P2, P4, P5, then P3, P6, P7 — every parent read before its children.',
              'Check the postorder (left, right, node): P4, P5, P2 first, then P6, P7, P3, and P1 last — every child read before its parent.',
              'Hence the identification: the given sequence is the inorder walk — and the three sequences are permutations of the same seven tags, one recursion with the visit moved.',
            ],
            answer:
              'The sequence is the inorder (left, node, right) — P1 sits between its two subtrees; the preorder reads P1 · P2 · P4 · P5 · P3 · P6 · P7, and the postorder reads P4 · P5 · P2 · P6 · P7 · P3 · P1.',
          },
        ],
      },
    ],
  },
]
