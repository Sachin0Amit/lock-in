import type { Block } from '../../../src/data/library/types'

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
    text: 'The perfect tree raises the question every count asks: how short can a tree stand? Height, pinned in lesson 5.1, is the length of the longest root-to-leaf path measured in edges — the zone tree stood at height 2, because the longest walk from headquarters to a station crossed two edges. A tree of height 2 spans levels 0, 1 and 2, and the level census caps those three storeys at 1, 2 and 4 nodes — seven berths in all. Fifteen passengers cannot sit in seven berths. It does not matter how cleverly the reservation clerk arranges the seating; the count itself forbids it. Turning that refusal into a general law is this section’s work, and the law’s tool is the derivation.',
  },
  {
    kind: 'derivation',
    title: 'The height law — from the level census to the logarithm',
    statement: 'A binary tree with n nodes has height at least ⌈log₂(n + 1)⌉ − 1. The proof caps what a short tree can hold, then turns the cap around.',
    steps: [
      {
        label: 'Cap a short tree',
        formula: 'n \\le 2^0 + 2^1 + \\cdots + 2^h = 2^{h+1} - 1',
        explanation: 'A tree of height h spans levels 0 through h, and the level census caps level i at 2ⁱ nodes. Sum the caps — the same geometric sum that seated the roster — and a height-h tree holds at most 2ʰ⁺¹ − 1 nodes.',
      },
      {
        label: 'Add one to both sides',
        formula: 'n + 1 \\le 2^{h+1}',
        explanation: 'The “minus one” is the geometric sum’s signature; adding one to each side cancels it and leaves a clean power of two on the right.',
      },
      {
        label: 'Take logarithms',
        formula: '\\log_2(n + 1) \\le h + 1',
        explanation: 'The logarithm base two is an increasing function, so the inequality survives the transformation — and the logarithm of a power of two is exactly its exponent.',
      },
      {
        label: 'Round up, then subtract one',
        formula: 'h \\ge \\lceil \\log_2(n + 1) \\rceil - 1',
        explanation: 'Height is a whole number, so it must clear the ceiling of the real-valued bound — the smallest lawful height for n nodes is ⌈log₂(n + 1)⌉ − 1, and no arrangement of the nodes beats it.',
      },
    ],
    result: 'A binary tree with n nodes has height at least ⌈log₂(n + 1)⌉ − 1. For the fifteen-passenger roster: ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. For the eight stations: ⌈log₂ 9⌉ − 1 = 3.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE HEIGHT LAW — n nodes force height ⌈log₂(n + 1)⌉ − 1',
    text: 'Height counts edges on the longest root-to-leaf path, so a tree of height h spans levels 0 through h — at most 2⁰ + 2¹ + … + 2ʰ = 2ʰ⁺¹ − 1 nodes by the level census. Turning the cap around: n nodes force height at least ⌈log₂(n + 1)⌉ − 1. For the fifteen-passenger roster, ⌈log₂ 16⌉ − 1 = 4 − 1 = 3 — and the perfect tree achieves it, so 3 is not just a floor but the exact minimum. For the eight stations, ⌈log₂ 9⌉ − 1 = 3 as well: even the stations alone need height 3.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Apply the height law twice',
    steps: [
      'Take the roster’s fifteen nodes: the law demands height at least ⌈log₂(15 + 1)⌉ − 1 = ⌈log₂ 16⌉ − 1.',
      'So, evaluate the ceiling: 16 is exactly 2⁴, so log₂ 16 = 4 exactly — and the demand is 4 − 1 = 3.',
      'Now, take the eight stations instead: the law demands ⌈log₂(8 + 1)⌉ − 1 = ⌈log₂ 9⌉ − 1.',
      'Check that ceiling: 8 < 9 ≤ 16 means 3 < log₂ 9 ≤ 4, so ⌈log₂ 9⌉ = 4 — and the demand is again 4 − 1 = 3.',
      'Hence both counts sit in the same band: eight through fifteen nodes all need level 3 to open, because seven berths fit in levels 0 through 2 and fifteen fill levels 0 through 3 exactly — the stations and the full roster share the minimum.',
    ],
    answer: 'Fifteen nodes force height ⌈log₂ 16⌉ − 1 = 3; the eight stations force ⌈log₂ 9⌉ − 1 = 3 — the same minimum, three edges of height.',
  },
  {
    kind: 'formula',
    name: 'The height law',
    latex: 'h \\ge \\lceil \\log_2(n + 1) \\rceil - 1',
    note: 'A binary tree with n nodes has height at least ⌈log₂(n + 1)⌉ − 1 — fifteen nodes force 3, and the eight stations force 3; the perfect tree of height 3 achieves the floor exactly.',
  },
  {
    kind: 'para',
    text: 'The band deserves its own witness, because examination papers love its boundary. Ask of fourteen nodes — one passenger short of the roster — whether a height-2 tree could ever hold them. Levels 0 through 2 cap at 1 + 2 + 4 = 7 berths, and 7 < 14: no arrangement seats fourteen at height 2. Levels 0 through 3 cap at 15 = 7 + 8, and 14 ≤ 15: height 3 suffices, with a berth to spare. The chain 1 + 2 + 4 = 7 < 14 ≤ 15 = 7 + 8 is the minimum-height witness in one line — level 3 is needed even one passenger short of the roster. The same arithmetic shows where the band starts: seven nodes fit exactly at height 2, the perfect tree 1 + 2 + 4, but the eighth has nowhere lawful to sit but level 3 — which is why the eight stations and the fifteen-passenger roster were forced to the same minimum in the illustration above.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The logarithm returns',
    text: 'Chapter 1 halved a sorted coach to find a berth; the height law is the same ladder read from the bottom. A tree of height h can hold at most 2ʰ⁺¹ − 1 nodes, so n nodes need about log₂ n of height — and the ⌈log₂(n + 1)⌉ − 1 form is that “about” made honest for whole-numbered heights. The logarithm that priced binary search’s probes now prices a tree’s levels, and when lesson 5.3 grows the roster into a binary search tree, the height law will price its searches too: a search walks one edge per comparison, so the height is the search cost. Tall trees search slowly — which is why the chapter will care so much about balance.',
  },
  {
    kind: 'table',
    caption: 'The height law’s band around the roster — each count’s forced minimum. Seven nodes fit at height 2; eight through fifteen all need height 3; the perfect tree of height 3 seats fifteen exactly.',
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
    text: 'The second census counts the ends of the lines. A **leaf** is a node with no children — in the linked representation, both links null; in the roster’s perfect tree, the eight passengers P8 through P15 on the bottom storey. How many leaves can a binary tree of height h carry? The deepest storey, level h, is capped at 2ʰ seats, and the perfect tree puts a leaf in every one of them — so 2ʰ is certainly reachable. That it cannot be beaten is the leaf census, and its proof is the same recursion the whole lesson has been building.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE LEAF CENSUS — at most 2ʰ leaves at height h',
    text: 'A binary tree of height h carries at most 2ʰ leaves. The induction runs on the root: its left and right subtrees each have height at most h − 1, so each carries at most 2ʰ⁻¹ leaves, and the two together carry at most 2 · 2ʰ⁻¹ = 2ʰ. Height 3 caps the leaf count at 8, and the perfect fifteen-node tree reaches the cap exactly — its eight leaves all sit at level 3, one per seat of the full bottom storey.',
  },
  {
    kind: 'formula',
    name: 'The leaf census',
    latex: '\\text{leaves} \\le 2^h',
    note: 'A binary tree of height h carries at most 2ʰ leaves — height 3 caps at 8, and the perfect tree’s eight leaves all sit at level 3.',
  },
  {
    kind: 'para',
    text: 'The perfect tree also lets you audit the census, and the audit is worth doing once because examinations ask it in exactly this form. The fifteen nodes split into 8 leaves and 7 internal nodes — every node is one or the other, so 15 − 8 = 7. Every internal node of the perfect tree carries exactly two children, so the child links number 2 × 7 = 14 — and 14 is exactly the edge count the tree law of lesson 5.1 demanded: n nodes carry n − 1 edges, and 15 − 1 = 14. The level census, the leaf census and the tree law all agree on the same drawing — three laws, one shape, no remainder.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'leaf', def: 'A node with no children — both links null in the linked representation; the end of a line. A binary tree of height h carries at most 2ʰ leaves.' },
      { term: 'internal node', def: 'A node with at least one child — any node that is not a leaf; in the perfect tree of height 3, the 7 nodes of levels 0 through 2.' },
      { term: 'full binary tree', def: 'A binary tree in which every node carries either zero children or two — no node owns exactly one child; every internal node of the roster’s perfect tree obeys it.' },
      { term: 'complete binary tree', def: 'A binary tree in which every level is completely filled except possibly the last, and the last fills strictly left to right — the shape the array representation packs gap-free.' },
      { term: 'perfect binary tree', def: 'A binary tree in which every level is completely filled — both full and complete at once; height 3 holds 2⁴ − 1 = 15 nodes, all leaves at level 3.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The census words — full, complete, perfect',
    text: 'Full is a law about nodes: every node carries 0 or 2 children, never one. Complete is a law about levels: every level filled except possibly the last, which fills strictly left to right — the packing shape. Perfect is both at once: every level completely filled. The roster’s fifteen-node tree is perfect, therefore full and complete; but the three words are independent — a complete tree need not be full, a full tree need not be complete, and the examination’s favourite question is exactly the one that swaps them.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The full/complete swap — the standing trap',
    text: 'A complete tree of ten nodes carries a node with exactly one child: the tenth node is the left child of node 5, and node 5’s right seat stays empty — complete, but not full. Turn it around: a root whose left child owns two children while the right child is a leaf is full — every node has 0 or 2 — but its last level is not left-to-right filled, so it is not complete. Only the perfect tree is guaranteed both. When an examination option says “complete, therefore full”, check the last level’s right edge before believing it.',
  },
  {
    kind: 'para',
    text: 'Of the three words, complete is the one about to earn a salary. The left-to-right fill means a complete tree has no gaps — every level is solid, except possibly the last, and the last is packed from its left edge. That gap-free solidity is exactly what an array needs: chapter 2 taught that an array’s power is its computed addresses, and computed addresses need a packing rule with no holes. A complete binary tree of n nodes, seated level by level and left to right into cells 1 through n, gives the whole tree an address arithmetic — and the next section writes it down.',
  },
  { kind: 'heading', text: 'The array representation — the complete tree’s address' },
  {
    kind: 'para',
    text: 'Seat a complete tree in an array. The root takes cell 1; its children take cells 2 and 3; level 2 takes cells 4 through 7; level 3 takes cells 8 onward, as far as the count reaches — always level by level, and within each level strictly left to right. The complete shape guarantees the packing never gaps: a tree of n nodes occupies exactly cells 1 through n, with cell 0 left unused because the arithmetic prefers a root at 1. And once the seating is fixed, kinship stops being pointers and becomes arithmetic. The children of the node in cell i sit at cells 2i and 2i + 1; its parent sits at cell ⌊i/2⌋. One doubling or one halving, and the family is found.',
  },
  {
    kind: 'formula',
    name: 'The array address of a complete tree',
    latex: 'parent(i) = \\lfloor i/2 \\rfloor, \\quad left(i) = 2i, \\quad right(i) = 2i + 1',
    note: 'Node i’s parent sits at ⌊i/2⌋ and its children at 2i and 2i + 1: node 4’s children at 8 and 9, node 9’s parent at 4 — the heap’s address, chapter 6’s doorstep.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Walk the array arithmetic',
    steps: [
      'Take the complete tree of the first ten passengers, P1 through P10, seated level by level, left to right, into cells 1 through 10 — the left-to-right fill leaves no gap.',
      'So, find node 4’s children by the law: left at 2 · 4 = 8 and right at 2 · 4 + 1 = 9 — the siblings sit in adjacent cells, as siblings always do.',
      'Now, find node 9’s parent: ⌊9/2⌋ = 4 — and the arithmetic is its own check, since 9 = 2 · 4 + 1 makes node 9 the right child of node 4.',
      'Check the tree’s right edge: node 5’s left child is 2 · 5 = 10, which exists; the right child 2 · 5 + 1 = 11 would land beyond n = 10 — the left-to-right fill made visible as arithmetic.',
      'Hence every kinship question is one multiplication or one halving: parent, children, siblings — no links walked, no pointers stored, the address is the relationship.',
    ],
    answer: 'Node 4 → children at cells 8 and 9; node 9 → parent at cell 4; node 5 → left child at cell 10, right child absent (2 · 5 + 1 = 11 lies beyond n = 10) — the complete tree’s whole kinship in three arithmetic facts.',
  },
  {
    kind: 'figure',
    caption: 'The complete tree of ten nodes beside its array of ten cells: the last level fills left to right — nodes 8, 9 and 10 present, the ghost berths 11 through 15 unborn — so the cells pack gap-free. Blue pairs node 4 with its children at cells 8 and 9; violet pairs node 9 with its parent at cell 4; amber marks the last leaf, node 5’s left child at cell 10, with 2 · 5 + 1 = 11 beyond the count. The panel states the address laws: parent ⌊i/2⌋, children 2i and 2i + 1 — the heap’s doorstep.',
    svg: ds52ArrayMapSvg(),
  },
  {
    kind: 'para',
    text: 'The arithmetic is honest only because the tree is complete, and it is worth watching the law break before trusting it. Suppose a gap sat in the middle of the seating — say cell 9 empty, its node stored further along. The children of node 4 would still compute to cells 8 and 9, but cell 9 would hold nothing: a computed address pointing at a hole. The doubling law works because the packing is dense — the k-th node of any level always lands at the same computed cell, so the address never lies. A general binary tree, ragged and gapped, cannot be seated this way without wasting cells or breaking the arithmetic, and that is why the linked representation remains the honest home for the general shape. The two doors of chapters 2 and 3 divide the binary-tree world between them: complete trees live in arrays, everything else lives in links.',
  },
  {
    kind: 'para',
    text: 'This address has a name waiting one chapter ahead. A **heap** — chapter 6’s structure — is a complete binary tree stored in exactly this array, with one additional law inside each node: a parent’s payload outranks its children’s. The parent, children and sibling addresses this section computed are the heap’s entire navigation system — no pointers to follow, just arithmetic. Chapter 6 will build the railway’s priority queue on this doorstep, the waitlist that always serves the most urgent passenger first, and its speed will ride this lesson’s laws: a complete tree of fifteen nodes stands at height 3, so every root-to-leaf walk is three edges long, and the structure lesson 4.2’s queue had to scan end to end finally meets the shape that beats the scan.',
  },
  {
    kind: 'para',
    text: 'So the complete tree is the array’s shape, the perfect tree its fullest case, and both are short — the height law said fifteen nodes need only reach level 3, and the complete packing achieves exactly that. But nothing in the binary tree’s definition enforces shortness. The same fifteen nodes can be hung as one long chain — every node a single right child, fifteen levels deep — and the height law will not complain, because it was only ever a floor. The next section draws that tallest shape, names the structure it has been in disguise all along, and closes the lesson with the three walks that read any binary tree aloud.',
  },
]
