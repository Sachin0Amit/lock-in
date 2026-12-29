import type { Lesson } from '../../src/data/library/types'
/* Seat 6.1 — “The Heap Property and Array Encoding”. Part A: the two body
   builders ds61WaitlistSvg() (the ten-passenger arrival census drawn twice —
   the complete tree with level 3 filled three-of-eight from the left, and
   the array cell by cell with cell 0 unused; Indrayani 96, the medical
   emergency, amber at cell 9, the root family’s failure crossed in red) and
   ds61EncodingSvg() (the index-arithmetic plate: the parent and children
   arrows drawn on the array itself, the leaf band shaded, the unborn cell 11
   marked) plus the FIRST third of the lesson: ch.4’s O(n) serve debt
   recited, the monsoon waitlist census (A01), and the heap property stated
   in its max form with the min mirror named (A03). */

/* ------------------------------------------------------------------ */
/* THE MONSOON WAITLIST — the arrival census drawn twice. Left: the     */
/* complete binary tree of the ten passengers, levels 0 through 2      */
/* full (1 + 2 + 4 = 7 nodes), level 3’s first three berths filled     */
/* left to right (Harsh 31, Indrayani 96, Jayant 26), five dashed      */
/* ghost berths for the unborn cells 11 through 15. Right: the same    */
/* ten as the array, cell 1 through cell 10 in arrival order. Amber    */
/* flags Indrayani 96, the medical emergency, buried at cell 9 — a    */
/* leaf; red crosses the root family’s failure (the child 87          */
/* outranks the parent 42), green ticks Bhaskar’s passing family.     */
/* Every value pinned (A01, A04, A06).                                */
/* ------------------------------------------------------------------ */
function ds61WaitlistSvg(): string {
  const W = 1200
  const H = 560
  const names = ['Anaya', 'Bhaskar', 'Chinmay', 'Divya', 'Esha', 'Farid', 'Gauri', 'Harsh', 'Indrayani', 'Jayant']
  const prio = [42, 87, 19, 65, 8, 53, 74, 31, 96, 26]
  const nw = 88
  const nh = 32
  const yOf = [100, 180, 260, 340]
  const xOf: number[][] = [
    [455],
    [283, 627],
    [197, 369, 541, 713],
    [154, 240, 326, 412, 498, 584, 670, 756],
  ]
  const levelOf = [0, 1, 1, 2, 2, 2, 2, 3, 3, 3]
  const idxOf = [0, 0, 1, 0, 1, 2, 3, 0, 1, 2]
  const cx = (k: number) => xOf[levelOf[k - 1]][idxOf[k - 1]]
  const cy = (k: number) => yOf[levelOf[k - 1]]
  const isLeaf = (k: number) => k >= 6

  let edges = ''
  for (let c = 2; c <= 10; c++) {
    const p = Math.floor(c / 2)
    edges +=
      '<line x1="' + cx(p) + '" y1="' + (cy(p) + nh / 2 + 1) +
      '" x2="' + cx(c) + '" y2="' + (cy(c) - nh / 2 - 1) +
      '" stroke="#94a3b8" stroke-width="1.5"/>'
  }

  let nodes = ''
  for (let k = 1; k <= 10; k++) {
    const fill = k === 9 ? '#d97706' : isLeaf(k) ? '#059669' : '#2563eb'
    nodes +=
      '<rect x="' + (cx(k) - nw / 2) + '" y="' + (cy(k) - nh / 2) + '" width="' + nw + '" height="' + nh + '" rx="8" fill="' + fill + '"/>' +
      '<text x="' + cx(k) + '" y="' + (cy(k) - 20) + '" text-anchor="middle" font-size="12" fill="#64748b">' + k + '</text>' +
      '<text x="' + cx(k) + '" y="' + (cy(k) + 4.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + names[k - 1] + ' ' + prio[k - 1] + '</text>'
  }

  let ghosts = ''
  for (let g = 0; g < 5; g++) {
    const gx = xOf[3][3 + g]
    ghosts +=
      '<rect x="' + (gx - nw / 2) + '" y="' + (yOf[3] - nh / 2) + '" width="' + nw + '" height="' + nh + '" rx="8" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="5 4"/>' +
      '<text x="' + gx + '" y="' + (yOf[3] + 4.5) + '" text-anchor="middle" font-size="12" fill="#94a3b8">' + (11 + g) + '</text>'
  }

  const caps = ['1 node', '2 nodes', '4 nodes', '3 of 8 berths']
  let gutter = ''
  for (let i = 0; i < 4; i++) {
    gutter +=
      '<text x="16" y="' + (yOf[i] - 6) + '" font-size="12.5" font-weight="700" fill="#1e293b">level ' + i + '</text>' +
      '<text x="16" y="' + (yOf[i] + 12) + '" font-size="12" fill="#64748b">' + caps[i] + '</text>'
  }

  const marks =
    '<text x="390" y="143" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">✗</text>' +
    '<text x="640" y="120" font-size="12" font-weight="700" fill="#dc2626">not a heap:</text>' +
    '<text x="640" y="136" font-size="12" fill="#dc2626">the child 87 outranks</text>' +
    '<text x="640" y="152" font-size="12" fill="#dc2626">the parent 42</text>' +
    '<text x="240" y="236" text-anchor="middle" font-size="14" font-weight="700" fill="#059669">✓</text>' +
    '<text x="326" y="236" text-anchor="middle" font-size="14" font-weight="700" fill="#059669">✓</text>'

  const ax = 848
  const aw = 320
  const ah = 34
  const pitch = 42
  let cells = ''
  for (let k = 1; k <= 10; k++) {
    const top = 90 + (k - 1) * pitch
    const mid = top + ah / 2
    const amber = k === 9
    cells +=
      '<rect x="' + ax + '" y="' + top + '" width="' + aw + '" height="' + ah + '" rx="6" fill="' + (amber ? '#d97706' : '#e2e8f0') + '" stroke="' + (amber ? '#d97706' : '#94a3b8') + '" stroke-width="1"/>' +
      '<rect x="' + (ax + 8) + '" y="' + (mid - 11) + '" width="22" height="22" rx="5" fill="#2563eb"/>' +
      '<text x="' + (ax + 19) + '" y="' + (mid + 4.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + k + '</text>' +
      '<text x="' + (ax + 44) + '" y="' + (mid + 4.5) + '" font-size="12.5" font-weight="600" fill="' + (amber ? '#ffffff' : '#1e293b') + '">' + names[k - 1] + ' · ' + prio[k - 1] + '</text>'
  }

  const arrHead =
    '<text x="' + ax + '" y="60" font-size="13" font-weight="700" fill="#1e293b">the same ten as the array</text>' +
    '<text x="' + ax + '" y="78" font-size="12" fill="#64748b">the arrival order, cell by cell — cell 0 unused</text>' +
    '<text x="' + ax + '" y="522" font-size="12" fill="#64748b">cell 0 unused — the arithmetic prefers a root at 1</text>'

  const strip =
    '<rect x="16" y="400" width="790" height="132" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="424" font-size="13" font-weight="700" fill="#1e293b">THE ARRIVAL CENSUS — 10 waitlisted passengers in arrival order · higher = more urgent</text>' +
    '<text x="32" y="448" font-size="12" fill="#1e293b">the shape is ch.5’s complete tree — levels 0 through 2 full, level 3’s 3 berths filled left to right</text>' +
    '<text x="32" y="470" font-size="12" fill="#1e293b">the priorities are arrival order, not rank order — Indrayani 96, the medical emergency, waits at cell 9, a leaf</text>' +
    '<text x="32" y="492" font-size="12" fill="#334155">finding the most urgent costs the full scan of all 10 — the O(n) walk ch.4 named as this chapter’s debt</text>' +
    '<text x="32" y="514" font-size="12" fill="#334155">the missing law — a parent outranks its children — is the next section’s single subject</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The monsoon waitlist drawn twice. On the left, the ten passengers seated in the complete binary tree: Anaya 42 at the root on level 0, Bhaskar 87 and Chinmay 19 on level 1, Divya 65, Esha 8, Farid 53 and Gauri 74 on level 2, and Harsh 31, Indrayani 96 and Jayant 26 filling level 3’s first three berths left to right, with five dashed ghost berths for the unborn cells 11 through 15. On the right, the same ten as the array, cell 1 through cell 10 in arrival order with cell 0 unused. Indrayani 96, the medical emergency, is amber at cell 9 — a leaf; a red cross marks the root family’s failure where the child 87 outranks the parent 42, and green ticks mark Bhaskar’s passing family; the census strip names the O of n scan debt." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The monsoon waitlist — the arrival census as its complete tree</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Ten waitlisted passengers with priority scores (higher = more urgent), seated level by level, left to right — and the same ten as the array: node k of the tree is cell k.</text>' +
    gutter +
    edges +
    ghosts +
    nodes +
    marks +
    arrHead +
    cells +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE INDEX-ARITHMETIC PLATE — the ten cells with the kinship laws    */
/* drawn on the array itself. Blue carries node 4’s children at        */
/* cells 8 and 9 (the doubling 2i and 2i + 1); violet carries node 9’s  */
/* parent at cell 4 (⌊9/2⌋) and node 5’s parent at cell 2 (⌊5/2⌋);    */
/* the dashed amber arrow marks node 5’s absent right child at the     */
/* unborn cell 11, beyond n = 10. The leaf band is shaded: cells 6     */
/* through 10 hold the five leaves, cells 1 through 5 the internal    */
/* nodes. The strip recites the address laws and the height law.      */
/* Every value pinned (A02, A04, A05).                                */
/* ------------------------------------------------------------------ */
function ds61EncodingSvg(): string {
  const W = 1180
  const H = 416
  const names = ['Anaya', 'Bhaskar', 'Chinmay', 'Divya', 'Esha', 'Farid', 'Gauri', 'Harsh', 'Indrayani', 'Jayant']
  const prio = [42, 87, 19, 65, 8, 53, 74, 31, 96, 26]
  const cw = 92
  const chh = 48
  const top = 120
  const xi = (i: number) => 80 + (i - 1) * cw
  const cxc = (i: number) => xi(i) + cw / 2

  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, dashed: boolean): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const bx = x2 - ux * 8
    const by = y2 - uy * 8
    const px = -uy
    const py = ux
    return (
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + color + '" stroke-width="1.5"' + (dashed ? ' stroke-dasharray="6 4"' : '') + '/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + (bx + px * 4.5).toFixed(1) + ',' + (by + py * 4.5).toFixed(1) + ' ' + (bx - px * 4.5).toFixed(1) + ',' + (by - py * 4.5).toFixed(1) + '" fill="' + color + '"/>'
    )
  }

  let cells = ''
  for (let i = 1; i <= 10; i++) {
    cells +=
      '<rect x="' + xi(i) + '" y="' + top + '" width="' + cw + '" height="' + chh + '" rx="7" fill="' + (i <= 5 ? '#2563eb' : '#059669') + '"/>' +
      '<text x="' + cxc(i) + '" y="' + (top + 29) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + names[i - 1] + ' ' + prio[i - 1] + '</text>' +
      '<text x="' + cxc(i) + '" y="' + (top + chh + 20) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + i + '</text>'
  }

  const gx = 1016
  const ghost =
    '<rect x="' + gx + '" y="' + top + '" width="' + cw + '" height="' + chh + '" rx="7" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="5 4"/>' +
    '<text x="' + (gx + cw / 2) + '" y="' + (top + 22) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#94a3b8">cell 11</text>' +
    '<text x="' + (gx + cw / 2) + '" y="' + (top + 40) + '" text-anchor="middle" font-size="12" fill="#94a3b8">unborn</text>'

  const blue = '#2563eb'
  const violet = '#7c3aed'
  const amber = '#d97706'
  const arrows =
    /* the children lane — node 4 to its children at 8 and 9 */
    '<line x1="382" y1="119" x2="382" y2="98" stroke="' + blue + '" stroke-width="1.5"/>' +
    '<line x1="382" y1="98" x2="862" y2="98" stroke="' + blue + '" stroke-width="1.5"/>' +
    arrow(770, 98, 770, 118, blue, false) +
    arrow(862, 98, 862, 118, blue, false) +
    '<text x="60" y="90" font-size="12" font-weight="700" fill="' + blue + '">node 4’s children: 2i = 8 · 2i + 1 = 9</text>' +
    /* the parent lanes — node 9 up to cell 4, node 5 up to cell 2 */
    '<line x1="880" y1="119" x2="880" y2="50" stroke="' + violet + '" stroke-width="1.5"/>' +
    '<line x1="880" y1="50" x2="422" y2="50" stroke="' + violet + '" stroke-width="1.5"/>' +
    arrow(422, 50, 422, 118, violet, false) +
    '<text x="888" y="46" font-size="12" font-weight="700" fill="' + violet + '">node 9’s parent: ⌊9/2⌋ = 4</text>' +
    '<line x1="494" y1="119" x2="494" y2="74" stroke="' + violet + '" stroke-width="1.5"/>' +
    '<line x1="494" y1="74" x2="218" y2="74" stroke="' + violet + '" stroke-width="1.5"/>' +
    arrow(218, 74, 218, 118, violet, false) +
    '<text x="502" y="68" font-size="12" font-weight="700" fill="' + violet + '">node 5’s parent: ⌊5/2⌋ = 2</text>' +
    /* the absent right child — node 5 to the unborn cell 11 */
    '<line x1="474" y1="169" x2="474" y2="204" stroke="' + amber + '" stroke-width="1.5" stroke-dasharray="6 4"/>' +
    '<line x1="474" y1="204" x2="1062" y2="204" stroke="' + amber + '" stroke-width="1.5" stroke-dasharray="6 4"/>' +
    arrow(1062, 204, 1062, 174, amber, true) +
    '<text x="500" y="228" font-size="12" font-weight="700" fill="' + amber + '">node 5’s absent right child: 2 · 5 + 1 = 11 > n = 10</text>'

  const bracket = (x1: number, x2: number, color: string): string =>
    '<line x1="' + x1 + '" y1="282" x2="' + x2 + '" y2="282" stroke="' + color + '" stroke-width="1.5"/>' +
    '<line x1="' + x1 + '" y1="276" x2="' + x1 + '" y2="282" stroke="' + color + '" stroke-width="1.5"/>' +
    '<line x1="' + x2 + '" y1="276" x2="' + x2 + '" y2="282" stroke="' + color + '" stroke-width="1.5"/>'

  const bands =
    bracket(80, 540, '#2563eb') +
    '<text x="310" y="302" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">the internal nodes — cells 1 … 5</text>' +
    bracket(548, 1000, '#059669') +
    '<text x="774" y="302" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">the leaf band — ⌊n/2⌋ + 1 … n = 6 … 10</text>'

  const strip =
    '<rect x="16" y="322" width="1148" height="72" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="346" font-size="13" font-weight="700" fill="#1e293b">THE ADDRESS LAWS — parent(i) = ⌊i/2⌋ · left(i) = 2i · right(i) = 2i + 1 · cell 0 unused</text>' +
    '<text x="32" y="368" font-size="12" fill="#1e293b">node 4’s children at cells 8 and 9 · node 9’s parent at cell 4 · node 5’s parent at cell 2 — one doubling or one halving, and the family is found</text>' +
    '<text x="32" y="386" font-size="12" fill="#334155">the leaf band: cells ⌊10/2⌋ + 1 … 10 = 6 … 10 hold the five leaves — Farid, Gauri, Harsh, Indrayani, Jayant — cells 1 … 5 the internal nodes · the height: ⌊log₂ 10⌋ = 3</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The index-arithmetic plate: the ten waitlist cells drawn left to right, cells 1 through 5 blue as the internal nodes and cells 6 through 10 emerald as the leaf band, with a dashed unborn cell 11 beyond n = 10. Violet arrows carry the parent law — node 9’s parent at the floor of 9 over 2, which is cell 4, and node 5’s parent at cell 2; a blue arrow carries node 4’s children at cells 8 and 9 by the doubling 2i and 2i plus 1; a dashed amber arrow marks node 5’s absent right child at the unborn cell 11. The strip below recites the address laws, the leaf band from ⌊10/2⌋ + 1 through 10, and the height law, the floor of log base 2 of 10, which is 3." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The array encoding — kinship as arithmetic</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The address laws on the ten cells: parent and children arrows, the leaf band shaded — cells 6 … 10 are the leaves.</text>' +
    arrows +
    cells +
    ghost +
    bands +
    strip +
    '</svg>'
  )
}

export const blocks61a: Block[] = [
  {
    kind: 'para',
    text: 'Chapter 4 closed with a debt, and it wrote the debt down honestly in its own ledger. Here is the debt. In lesson 4.2, the monsoon season’s answer to a sold-out train was a priority waitlist. Joining was cheap: one write, and any rider could join. Serving was not cheap. Every time a berth opened, the desk had to find the most urgent rider. And the only way to find that rider was to scan the whole list. $n$ candidates visited. The full $O(n)$ walk. Every single time. The chapter did not hide that price. It named the price out loud. And it made a promise: a structure would come, and that structure would pay the debt down. Chapter 5 spent five lessons getting the promise ready. It built the binary tree, then the complete tree, then the array encoding that gives the complete tree an address. Its closing review pointed straight here. This is the chapter the debt was named for. The heap has arrived.',
  },
  {
    kind: 'para',
    text: 'The promise deserves its exact shape before we pay it. Recall the container from chapter 4. A priority queue is the container whose serve verb always retires the highest-priority rider. Chapter 4 defined it that way. It priced the container honestly on a plain unsorted array. And it left the cheap implementation as this chapter’s work. Now ask a small question. Why was the scan unavoidable? The answer is ignorance, not effort. An unsorted array stores no order at all. So any unvisited cell might hold the maximum. The only honest way to know is to visit every cell. So the fix, when it comes, is not to scan faster. The fix is a shape. Keep the list in a shape whose own law parks the maximum where one read finds it. And chapter 5 built exactly that shape — without knowing what it was for. The complete binary tree, packed level by level, left to right, seated in an array. In that array, every kinship question is one multiplication or one halving. Hold that thought. The heap is exactly this shape, plus one more law — and the law arrives in the next paragraphs.',
  },
  {
    kind: 'para',
    text: 'This lesson installs the missing law. A **heap** is a complete binary tree, stored in the array encoding of lesson 5.2, with one extra order law inside the nodes: every parent outranks its children. That single law is called the heap property. It is the whole invention. Everything else in the chapter is its consequence. The lesson walks the road in order. First, the world and its census: the monsoon waitlist’s ten passengers, priorities in arrival order, higher meaning more urgent. Then the heap property itself — first in its max form, then in its mirrored min form. Then the array encoding recited as the heap’s own arithmetic: parent, children, the leaf band, the height law, the level census. And finally the pay-off. The most urgent passenger sits at the root. One read finds her — $O(1)$ — and the debt’s first instalment is paid on the spot. The remaining instalments are serving and repairing in at most $O(\\log n)$. That is lesson 6.2’s sift discipline. And the full pricing of the queue is 6.3’s.',
  },
  { kind: 'heading', text: 'The monsoon waitlist — a census of ten urgent passengers' },
  {
    kind: 'para',
    text: 'The world is our own Amba Valley Railway, in the hardest week of the monsoon. The morning train to the valley head is sold out. So the stationmaster keeps a waitlist at the booking desk. Every waitlisted passenger carries a priority score. And the desk has one standing rule: the higher the score, the more urgent the passenger. Most scores are ordinary. A rebooked ticket. An elderly traveller. A quota berth. But the monsoon adds its own urgencies. A washed-out road. A missed connection. A medical emergency that outranks every quota on the line. The list this lesson carries through the whole chapter is the morning census — ten passengers in arrival order. And those ten deserve to be met one by one, passenger by passenger, before any structure touches them. Meet them well. Every number in this chapter hangs on these ten names.',
  },
  {
    kind: 'para',
    text: 'Read the arrival census in the order the desk wrote it down. Anaya arrives first, priority 42. Bhaskar follows at 87 — a quota booking with a strong claim. Chinmay signs at 19. Divya at 65. Esha at 8. Farid takes 53. Gauri 74. Harsh 31. Then the desk’s telephone rings. It is Indrayani, priority 96 — the morning’s medical emergency. She is the passenger the entire chapter exists to serve first, whenever the desk looks at the list. Jayant closes the census at 26. So: ten passengers, ten scores, one standing rule. When a berth opens, the highest score boards. It does not matter who arrived first. The array that holds this census is [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26]. That array is the data every figure and every walk in this lesson will carry.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'the monsoon waitlist', def: 'The booking-desk list of the Amba Valley Railway in monsoon week: ten waitlisted passengers, each with a priority score, and when a berth opens, the higher score boards first — this chapter’s standing world.' },
      { term: 'priority score', def: 'The number each waitlisted passenger carries — Anaya 42 through Indrayani 96 in the arrival census. Higher means more urgent, so the desk’s serve rule reads “highest score boards”.' },
      { term: 'arrival order', def: 'The order in which the desk wrote the names down: Anaya, Bhaskar, Chinmay, Divya, Esha, Farid, Gauri, Harsh, Indrayani, Jayant — cells 1 through 10 of the array. It is the order of arrival, not the order of urgency.' },
      { term: 'the medical emergency', def: 'Indrayani, priority 96 — the morning’s most urgent passenger, and the chapter’s standing witness for why serving the highest must never cost a full scan.' },
      { term: 'priority queue (recalled)', def: 'Chapter 4’s container: insert with a priority, serve the highest. On the unsorted array it was priced O(1) to join and O(n) to serve — and the cheap serve was named there as this chapter’s debt.' },
    ],
  },
  {
    kind: 'para',
    text: 'Chapter 5’s last gift seats this census. The lesson’s first figure lays the seating out twice — two views of one data. The tree is the shape chapter 5 measured. The root sits alone on level 0. Two nodes sit on level 1. Four sit on level 2. And level 3’s berths are filled strictly from the left — three of its eight seats taken. The array is the same tree read cell by cell. Anaya in cell 1. Bhaskar in cell 2. And so on, down to Jayant in cell 10. Cell 0 stands unused, because the arithmetic prefers a root at 1. Nothing in the seating is new — lesson 5.2 built it. And yet everything the chapter needs is already visible in it. You just need to know where to look.',
  },
  {
    kind: 'figure',
    caption: 'The monsoon waitlist in both views. Left: the ten passengers seated in the complete tree — levels 0 through 2 full, level 3 filled three-of-eight from the left (Harsh 31, Indrayani 96, Jayant 26), with dashed ghost berths for the unborn cells 11 through 15. Right: the same ten as the arrival array, cell 1 through cell 10, cell 0 unused. Amber flags Indrayani 96, the medical emergency, buried at cell 9 — a leaf. The red cross marks the root family’s failure — the child Bhaskar 87 outranks the parent Anaya 42 — while the green ticks mark Bhaskar’s own family passing the check. And the rule underneath both drawings: node k of the tree is cell k of the array. One data, two drawings.',
    svg: ds61WaitlistSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the two views as one data',
    steps: [
      'Take the arrival census in array order: [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26] — cell 1 through cell 10, in the very order the desk wrote the names down.',
      'So, seat that array in the complete tree, using the array’s own packing law. Anaya takes the root. Bhaskar and Chinmay take level 1’s two seats. Divya, Esha, Farid and Gauri take level 2’s four. And Harsh, Indrayani and Jayant take level 3’s first three berths, left to right.',
      'Now, trace the fit between the two drawings. Tree node k IS array cell k. Node 4 (Divya 65) is cell 4. Node 9 (Indrayani 96) is cell 9. And every edge of the tree is a pair of cells the arithmetic will shortly name: parent and child.',
      'Check the shape. Levels 0 through 2 hold 1 + 2 + 4 = 7 seats, all full. Level 3 holds 3 of its 8 berths, filled left to right. That is the complete shape the array encoding demands — no gap anywhere in cells 1 through 10.',
      'Hence one data, two drawings. The tree is for the eye — urgency flows along its edges. The array is for the machine — one cell per passenger, kinship reduced to arithmetic. The heap will live in both at once. Hold both pictures in your head as you read on. The lesson switches between them freely.',
    ],
    answer: 'The ten passengers occupy cells 1 through 10 in arrival order; drawn as a tree, that seating is the complete binary tree with levels 0 through 2 full and level 3 three-of-eight filled from the left — and node k of the tree is cell k of the array.',
  },
  {
    kind: 'para',
    text: 'Ask the desk’s question of this array, and the debt becomes something you can touch. A berth opens at 11:40. Who boards? The rule says the highest score. But the array holds arrival order, not rank order. So the desk’s finger must walk the whole list. Anaya 42. Then 87 — a new leader. Then 19. Then 65. Then 8. Then 53. Then 74. Then 31. Then 96 — a new leader, the emergency. Then 26. Ten cells visited, one answer found. And the same ten-cell walk happens again at the noon berth. And again at the 14:05. That is lesson 4.2’s $O(n)$ serve, still priced honestly on this data. The scan cannot skip a cell, because any unvisited cell might hold the emergency. The heap’s entire purpose is to make that walk unnecessary. The emergency will live at the root, where one read finds her.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE SHAPE IS READY — THE ORDER IS NOT',
    text: 'Chapter 5’s complete tree holds any ten payloads. It is a shape law, not an order law. The arrival census takes those seats exactly as it arrived. So the result is a tree that looks like a heap and is not one. The root family fails on its left edge: Bhaskar 87 outranks his parent Anaya 42. And the medical emergency, Indrayani 96, waits three levels down at cell 9, on a leaf. The complete shape is half of a heap. The order law is the other half — and the order law is the next section’s single subject. A tree can be perfectly shaped and still perfectly wrong for the job. That is the honest state of the arrival census.',
  },
  {
    kind: 'para',
    text: 'Stare at the figure until the failure is easy to name. The chapter turns on it. The seating is perfect — every level packed exactly as the array encoding demands. And the priorities are perfectly scrambled. They sit in arrival order, and arrival order has nothing to do with urgency. Bhaskar, the second name on the list, outranks Anaya, the first. Indrayani, the ninth, outranks everyone — and waits at a leaf. Nothing in the complete tree’s law cares. The shape guarantees where a node’s relatives sit. It says nothing about which node deserves the root. That missing law — urgency flowing upward along every edge — is the heap property. The lesson states it now.',
  },
  { kind: 'heading', text: 'The heap property — every parent outranks its children' },
  {
    kind: 'para',
    text: 'The law is one sentence. The chapter builds on it for three lessons. The **heap property**, in the max form this book’s waitlists use: every node’s priority is at least as large as its children’s. Read it edge by edge, not level by level. For every parent-child pair in the tree, the parent’s score is ≥ the child’s. That is all it says. The consequence is immediate and enormous. Walk from the root down any path, and the priorities never increase. Each step is ≤ the one above it. So the largest value in the whole structure cannot sit below the root. Why? Any node below the root has a chain of ancestors above it, each at least as urgent as the next. And the chain ends at the root. The root is the maximum. Always.',
  },
  {
    kind: 'para',
    text: 'The structure that obeys the law deserves its exact definition. A **heap** is a complete binary tree, stored in the array encoding, whose nodes obey the heap property. This book’s waitlists use the **max form** — every node ≥ its children — so the most urgent passenger always sits at the root. The **min form** mirrors it with the comparison flipped, and the mirror arrives later in this lesson, carrying its own passengers. Two clarifications keep the definition honest. First, the heap property constrains only vertical pairs — a parent against its children — and never horizontal ones. Two siblings may sit in either order. That is exactly why a heap is not a sorted array. Second, the property is hereditary. Every subtree of a heap is itself a heap, because the parent ≥ child law holds at every edge of every subtree, all the way down.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE HEAP PROPERTY (the max form)',
    text: 'For every node i other than the root, the priority at i is at most the priority at i’s parent: parent ≥ child along every edge of the complete tree. Equivalently: every node’s priority is at least as large as each of its children’s. In five-year-old words: in a heap family, the grown-up on top is at least as urgent as the child below — on every single stair of the tree, with no exceptions. The root therefore holds the maximum of the whole structure — the most urgent passenger — and every subtree’s root holds that subtree’s maximum. The min form flips the single inequality: every node ≤ its children, and the root holds the minimum. Nothing else changes. Same complete shape. Same array. Same arithmetic.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'heap', def: 'A complete binary tree stored in the array encoding (parent ⌊i/2⌋, children 2i and 2i + 1), with nodes that obey the heap property — this chapter’s structure, the one that pays chapter 4’s O(n) serve debt.' },
      { term: 'max-heap', def: 'A heap in the max form: every node’s priority ≥ its children’s. It is the waitlist’s dialect — the root holds the most urgent passenger.' },
      { term: 'min-heap', def: 'The mirror heap: every node’s priority ≤ its children’s, and the root holds the minimum. It is the schedulers’ and the shortest-path dialect.' },
      { term: 'heap property', def: 'The order law inside the nodes: along every parent-child edge, the parent outranks the child (max form) or is outranked by it (min form). The law is vertical only — it never orders two siblings.' },
      { term: 'subtree maximum law', def: 'The hereditary consequence: the root of any subtree holds that subtree’s maximum, so every subtree of a max-heap is itself a max-heap.' },
    ],
  },
]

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
    text: 'Take any node x of a max-heap, and any descendant y below it. The path from x down to y is a chain of parent-child edges. The law reads parent ≥ child on every edge of that chain. So priority(x) ≥ … ≥ priority(y) — the values cannot increase as you descend. Hence priority(x) ≥ priority(y) for every y in x’s subtree. The subtree’s root holds that subtree’s maximum. And so every subtree of a max-heap is itself a max-heap. The whole-structure case is the one the waitlist lives by: the root holds the maximum of all ten.',
  },
  {
    kind: 'derivation',
    title: 'Why the root must hold the maximum',
    statement: 'In a max-heap with all priorities distinct — the ten-passenger census qualifies — the most urgent passenger cannot wait below the root: the law forces her to the top cell.',
    steps: [
      {
        label: 'Take any candidate below the root',
        formula: 'y \\ne root',
        explanation: 'Suppose, for contradiction, that the strict maximum sits at some node y other than the root. Let x be y’s parent. Every node except the root has one.',
      },
      {
        label: 'Apply the law at the edge',
        formula: 'priority(x) \\ge priority(y)',
        explanation: 'The heap property reads parent ≥ child on the edge from x down to y. So y’s parent carries a score at least as large as y’s own.',
      },
      {
        label: 'Climb the ancestor chain',
        formula: 'priority(root) \\ge \\cdots \\ge priority(x) \\ge priority(y)',
        explanation: 'The same law holds on every edge up the chain from y to the root. And ≥ is transitive. So every ancestor of y — the root included — is at least as urgent as y.',
      },
      {
        label: 'Conclude',
        formula: 'priority(root) \\ge priority(y)',
        explanation: 'So the root’s score is at least y’s. But y was supposed to be the strict maximum, with nothing at or above it. The contradiction leaves only one cell the strict maximum can occupy: the root itself.',
      },
    ],
    result: 'The root of a max-heap holds the maximum: Indrayani 96, the emergency, must sit at cell 1 in any heap-shaped seating of the ten — and once she is there, one read finds her.',
  },
  {
    kind: 'para',
    text: 'The law earns trust fastest by failing visibly. So audit the arrival census against it — family by family, parent against children, exactly the way an examination paper will ask you to audit a drawn array. The tree has five families, one per internal node: the passengers in cells 1 through 5, each with the children the arithmetic will shortly justify (cell i’s children at 2i and 2i + 1). The root family fails at once. Anaya 42 against Bhaskar 87 and Chinmay 19 — she covers Chinmay but not Bhaskar, and the law demands both. Bhaskar’s family passes cleanly: 87 against Divya 65 and Esha 8, both covered. Chinmay’s family fails the max form outright: 19 against Farid 53 and Gauri 74 — both children outrank him. Divya’s family fails on the emergency: 65 covers Harsh 31 but not Indrayani 96. And Esha’s one-child family fails too: 8 against Jayant 26, the child outranks the parent. One family in five passes — and a heap needs all five. Do not worry: lesson 6.2’s build will not leave the seating that way.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Audit the arrival tree against the heap property',
    steps: [
      'Take the five internal cells in order: cell 1 Anaya 42, cell 2 Bhaskar 87, cell 3 Chinmay 19, cell 4 Divya 65, cell 5 Esha 8. Each is checked against the children at cells 2i and 2i + 1.',
      'So, cell 1: Anaya 42 against Bhaskar 87 and Chinmay 19. 42 ≥ 19 holds, but 42 ≥ 87 fails. The root family is broken on its left edge — the figure’s red cross.',
      'Now, cells 2 and 3. Bhaskar 87 against Divya 65 and Esha 8: 87 ≥ 65 and 87 ≥ 8, both hold — the audit’s only clean pass. Chinmay 19 against Farid 53 and Gauri 74: both fail, the family inverted.',
      'Check cells 4 and 5. Divya 65 against Harsh 31 and Indrayani 96: 65 ≥ 31 holds, 65 ≥ 96 fails — the emergency outranks her parent-to-be. Esha 8 against her lone child Jayant 26: 8 ≥ 26 fails.',
      'Hence the verdict. Only Bhaskar’s family passes the max form. Three of five families are broken, and the arrival array is not a max-heap. It is no min-heap either. The min law holds under Chinmay (19 ≤ 53, 19 ≤ 74) and under Esha (8 ≤ 26). But it fails at the root (42 ≤ 19 is false), under Bhaskar (87 ≤ 65 is false) and under Divya (65 ≤ 31 is false).',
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
    text: 'The audit teaches what the heap property is by showing what it is not. It is not sortedness. The heap constrains vertical pairs only — parent against child — and leaves every horizontal pair free. Siblings, cousins, and any two nodes neither of which is the other’s ancestor may sit in either order. When lesson 6.2’s build rearranges this very census into a heap, the landing array will read [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Look at the middle of it. Cell 5 (Jayant 26) sits below cell 6 (Farid 53) — an unsorted stretch in the middle of a perfectly good heap. And the heap does not care. Nor is a heap rare. Read the same ten scores in descending order — 96, 87, 74, 65, 53, 42, 31, 26, 19, 8 — and every parent covers every child trivially, because every earlier cell outranks every later one. The descending array is a max-heap, just not the one the build lands on. Many seatings of the same ten are heaps. The build only needs to find one of them — and 6.2 will find it in seven swaps.',
  },
  {
    kind: 'para',
    text: 'The mirror deserves its own paragraph, because half the computing world lives in it. The **min form** flips one inequality: every node’s priority is at most its children’s, and the root holds the minimum. Nothing else changes. The shape is the same complete tree. The address is the same array arithmetic. The leaf band and the height law are identical. Only the comparison turns over. Where the max form asks “who is most urgent?”, the min form asks “what is earliest?” or “what is nearest?” And those are exactly the two questions the classic riders ask. An operating system scheduler must run the earliest-deadline process first, so it keeps its ready queue as a min-heap of deadlines. A shortest-path search must always extend the nearest station of its frontier, so it keeps that frontier as a min-heap of distances. Both riders belong to other books on this shelf. The Operating Systems book owns the ready queue. The Algorithms book owns the Dijkstra walk. This book crosses the references without duplicating their subject. The machinery is the machinery of this chapter. Only the sign of the comparison belongs to the rider.',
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
    text: 'The word carries a warning. The standard texts flag it themselves. In data structures, a heap is this chapter’s complete tree with the parent-outranks-child law. But in memory management, “the heap” means something else: the pool of dynamically allocated storage — the Java and Lisp usage. That pool has nothing to do with our structure beyond the syllable. The term was coined for the sorting structure, and it drifted. The collision survives in every systems course. So when this book says heap, it means the tree: an order law on a complete array, never a region of memory.',
  },
  {
    kind: 'para',
    text: 'With the order law stated, the lesson returns to the address. The heap’s speed lives there — not in the tree drawing. A heap drawn as a tree is easy to think with and slow to live in. Every edge is a pointer to chase. Every kinship question is a walk. The array encoding of lesson 5.2 replaces the walk with arithmetic. And no structure profits from that replacement more than the heap does. Why? Because everything a heap ever does is climb or descend parent-child edges — the exact edges the encoding prices at one multiplication or one halving. This section recites the doorstep as the heap’s own law. Then it walks the census facts every examination asks for: the leaf band, the height, and the level packing of the ten.',
  },
  { kind: 'heading', text: 'The array encoding — kinship as arithmetic' },
  {
    kind: 'para',
    text: 'Recite the address. The complete tree’s nodes are the array’s cells. The root sits at cell 1. Then the rest follow level by level, left to right. A tree of $n$ nodes therefore occupies exactly cells 1 through $n$, with no gap. Cell 0 stands unused, because the arithmetic prefers a root at 1. Kinship is then three formulas. The **parent** of the node at cell $i$ sits at cell $\\lfloor i/2 \\rfloor$. Its **children** sit at cells $2i$ and $2i + 1$. The left child sits at the doubling. The right sits at the doubling plus one. So siblings land in adjacent cells by construction. A node is a leaf exactly when the doubling leaves the array: when $2i$ exceeds $n$, there is no child to point at. The node is childless, whatever its altitude. These three facts are not new — lesson 5.2 minted them as the complete tree’s address. But from this lesson on they are the heap’s navigation system, so the chapter wears them openly.',
  },
  {
    kind: 'formula',
    name: 'The heap’s address laws',
    latex: 'parent(i) = \\lfloor i/2 \\rfloor, \\quad left(i) = 2i, \\quad right(i) = 2i + 1',
    note: 'Node i’s parent sits at ⌊i/2⌋, and its children at 2i and 2i + 1. On the ten-passenger array: node 4’s children at cells 8 and 9, node 9’s parent at cell 4, node 5’s parent at cell 2.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Walk the index arithmetic on the ten cells',
    steps: [
      'Take the ten cells and the two laws — parent at ⌊i/2⌋, children at 2i and 2i + 1. Test them on the four cells the examination register loves: 4, 5, 9 and 10.',
      'So, node 4’s children: 2 · 4 = 8 and 2 · 4 + 1 = 9 — Harsh 31 and Indrayani 96, in adjacent cells, as the doubling always places siblings. And node 9’s parent: ⌊9/2⌋ = ⌊4.5⌋ = 4. The halving confirms the doubling, since 9 = 2 · 4 + 1.',
      'Now, node 5. Its parent is ⌊5/2⌋ = 2 (Bhaskar). Its left child is 2 · 5 = 10 (Jayant, present). And its right child would be 2 · 5 + 1 = 11 — beyond n = 10, unborn. That is the left-to-right fill made visible as a missing cell.',
      'Check node 10: parent ⌊10/2⌋ = 5. Jayant is Esha’s left child — the very child that made cell 10 the last leaf. And check the root: ⌊1/2⌋ = 0, the unused cell. The root has no parent. That is why cell 0 stands empty.',
      'Hence every kinship question on the ten — parent, child, sibling, leaf — is one multiplication, one halving, or one comparison against n. No pointers. No walk. The address IS the relationship.',
    ],
    answer: 'Node 4 → children at cells 8 and 9; node 9 → parent at cell 4; node 5 → parent at cell 2, left child at cell 10, right child unborn (11 > 10); node 10 → parent at cell 5; the root → no parent (⌊1/2⌋ = 0, the unused cell).',
  },
  {
    kind: 'figure',
    caption: 'The index-arithmetic plate — the ten cells with the kinship laws drawn on the array itself. Blue carries node 4’s children at cells 8 and 9 (the doubling 2i and 2i + 1). Violet carries node 9’s parent at cell 4 (⌊9/2⌋) and node 5’s parent at cell 2 (⌊5/2⌋). The dashed amber arrow marks node 5’s absent right child at the unborn cell 11, beyond n = 10. The leaf band is shaded: cells 6 through 10 hold the five leaves (Farid, Gauri, Harsh, Indrayani, Jayant), and cells 1 through 5 the internal nodes. The strip recites the address laws with the height ⌊log₂ 10⌋ = 3.',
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
    text: 'The first census the arithmetic pays for is the leaf band — the examination register’s favourite. Which cells hold leaves? Cell $i$ has a left child exactly when $2i \\le n$. So the cells with children are 1 through $\\lfloor n/2 \\rfloor$. And the childless cells — the leaves — are $\\lfloor n/2 \\rfloor + 1$ through $n$. On the ten-passenger array: $\\lfloor 10/2 \\rfloor = 5$. So cells 6 through 10 hold the five leaves (Farid, Gauri, Harsh, Indrayani, Jayant), and cells 1 through 5 hold the internal nodes (Anaya, Bhaskar, Chinmay, Divya, Esha). Now read that honestly. The leaf band is not “the bottom level”. Farid and Gauri sit on level 2 of the drawing. But their children would land at cells 12 through 15, beyond $n$. They are leaves by arithmetic, not by altitude. The band is about children. And children are about the doubling.',
  },
  {
    kind: 'formula',
    name: 'The leaf band',
    latex: '\\lfloor n/2 \\rfloor + 1, \\; \\ldots, \\; n',
    note: 'The leaves of an n-node heap occupy cells ⌊n/2⌋ + 1 through n. On the 10-list, that is cells 6 … 10 — Farid, Gauri, Harsh, Indrayani, Jayant — while cells 1 … 5 hold the five internal nodes: the five families the heap property is checked against.',
  },
  {
    kind: 'para',
    text: 'The second census is the height. A heap of $n$ nodes is a complete tree, so its storeys fill in order. Level 0 holds 1 node. Level 1 holds 2. Level 2 holds 4. And level $k$ holds at most $2^k$. Ten passengers therefore fill levels 0, 1 and 2 completely — $1 + 2 + 4 = 7$ nodes. The remaining 3 fill level 3’s berths from the left: 3 of 8 seats taken, Harsh, Indrayani and Jayant in that order, with the ghost berths 11 through 15 unborn. The height follows from the same arithmetic. $2^3 = 8 \\le 10 < 16 = 2^4$. So the deepest occupied storey is level 3, and the heap’s height is $\\lfloor \\log_2 10 \\rfloor = 3$ — the height law chapter 5 pinned for the complete tree, now the heap’s own. Three edges is the longest root-to-leaf walk on this data. And that small number, as the next lesson will show, is the ceiling on every repair the heap ever makes.',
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
      'Take the leaf-band law — leaves at ⌊n/2⌋ + 1 … n — and apply it to the 10-list. ⌊10/2⌋ + 1 = 6, so the leaves are cells 6 through 10: Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26.',
      'So, the internal nodes are the rest: cells 1 through 5 — Anaya, Bhaskar, Chinmay, Divya, Esha. Those are exactly the five families the heap-property audit walked, one family per internal cell.',
      'Now, the levels. Level 0 holds 1 (Anaya). Level 1 holds 2 (Bhaskar, Chinmay). Level 2 holds 4 (Divya, Esha, Farid, Gauri). That is 1 + 2 + 4 = 7 — three storeys completely full.',
      'Check the bottom. Level 3 offers 8 berths. The remaining 3 passengers — Harsh, Indrayani, Jayant — fill the leftmost three (cells 8, 9, 10), left to right. The other five berths, cells 11 through 15, stand unborn.',
      'Hence the census closes. 7 + 3 = 10 nodes, height ⌊log₂ 10⌋ = 3. That is the complete shape the array demands — and the shape every heap on this data must keep, no matter how the passengers rearrange inside it. That is the whole census. You can now take it on any array the register draws.',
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
    text: 'One more honesty before the pay-off. The array encoding is not the heap’s decoration. It is the heap’s economics. Every climb from child to parent is one halving $\\lfloor i/2 \\rfloor$. Every descent to a child is one doubling. And the height law caps any root-to-leaf walk at $\\lfloor \\log_2 n \\rfloor$ edges — three, on this data. So when the heap repairs itself after a serve, it will walk at most three edges. When it seats a new passenger, at most three again. The tree drawing is where the law is easy to see. The array is where the law is cheap to run. And the next section runs it, by asking the one question this whole chapter was promised to answer: after the build, where does the emergency sit, and what does finding her cost?',
  },
]

/* Seat 6.1 — “The Heap Property and Array Encoding”. Part C: the LAST
   third — the root is the maximum (A07: the most urgent passenger at
   index 1, found in one read, O(1); the built array of B01 named), the
   improvement promise’s first instalment, the GATE S4 lens (A08), the
   doorstep to 6.2’s sift discipline, the quiz (pinned key [0, 0, 1, 2, 4])
   and the exercises (6 questions across L1/L2/L3) — plus the two SOLUTION
   builders: ds61LevelCensusSvg() (the level census 1/2/4/3 as slot rows)
   and ds61MinFormSvg() (the min form mirrored beside the max form). */

/* ------------------------------------------------------------------ */
/* THE LEVEL CENSUS PLATE (solution figure) — the four storeys of the   */
/* ten-node tree as slot rows: 1, 2, 4 and 8 berths, left-packed like  */
/* the array fills. Levels 0 through 2 are completely full (blue);     */
/* level 3 holds 3 of its 8 berths (emerald), the remaining five       */
/* dashed and unborn — cells 11 through 15. The right column names     */
/* each storey’s fill and who sits there; the bottom lines sum the     */
/* census 1 + 2 + 4 + 3 = 10 and state the height law (A04, A06).      */
/* ------------------------------------------------------------------ */
function ds61LevelCensusSvg(): string {
  const W = 1000
  const H = 380
  const caps = [1, 2, 4, 8]
  const filled = [1, 2, 4, 3]
  const who = [
    'Anaya 42 alone — the root',
    'Bhaskar 87 · Chinmay 19',
    'Divya 65 · Esha 8 · Farid 53 · Gauri 74',
    'Harsh 31 · Indrayani 96 · Jayant 26',
  ]
  const notes = [
    '1 of 1 berth — full',
    '2 of 2 berths — full',
    '4 of 4 berths — full',
    '3 of 8 berths — cells 8, 9, 10, filled left to right',
  ]

  let rows = ''
  for (let i = 0; i < 4; i++) {
    const top = 64 + i * 72
    let slots = ''
    for (let s = 0; s < caps[i]; s++) {
      if (s < filled[i]) {
        slots += '<rect x="' + (150 + s * 34) + '" y="' + top + '" width="26" height="26" rx="6" fill="' + (i < 3 ? '#2563eb' : '#059669') + '"/>'
      } else {
        slots += '<rect x="' + (150 + s * 34) + '" y="' + top + '" width="26" height="26" rx="6" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>'
      }
    }
    rows +=
      '<text x="16" y="' + (top + 17) + '" font-size="12.5" font-weight="700" fill="#1e293b">level ' + i + '</text>' +
      slots +
      '<text x="470" y="' + (top + 12) + '" font-size="12" font-weight="700" fill="#1e293b">' + notes[i] + '</text>' +
      '<text x="470" y="' + (top + 30) + '" font-size="12" fill="#64748b">' + who[i] + '</text>'
    if (i < 3) {
      rows += '<line x1="94" y1="' + (top + 44) + '" x2="940" y2="' + (top + 44) + '" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="5 4"/>'
    }
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The level census plate: the four storeys of the ten-node tree as slot rows — level 0 with 1 of 1 berth filled, level 1 with 2 of 2, level 2 with 4 of 4, all blue and completely full, and level 3 with 3 of its 8 berths filled in emerald from the left, the remaining five dashed and unborn. The right column names each storey’s fill and its passengers, and the bottom lines sum the census 1 + 2 + 4 + 3 = 10 and state the height law: two cubed is 8, ten is at least 8 and below 16 which is two to the fourth, so the floor of log base 2 of 10 is 3." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The level census of the ten-node tree — 1, 2, 4, then 3</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">The four storeys as slot rows, left-packed the way the array fills: levels 0 through 2 full, level 3 three-of-eight — the complete shape the array demands.</text>' +
    rows +
    '<text x="94" y="348" font-size="12" fill="#334155">The census: 1 + 2 + 4 + 3 = 10 nodes — levels 0 through 2 completely full (1 + 2 + 4 = 7), level 3 holding the remaining 3 of its 8 berths, left to right.</text>' +
    '<text x="94" y="368" font-size="12" fill="#64748b">The height law: 2³ = 8 ≤ 10 < 16 = 2⁴, so ⌊log₂ 10⌋ = 3 — the bottom storey is level 3, and no root-to-leaf walk exceeds three edges.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE MIN FORM MIRRORED (solution figure) — the two dialects side by  */
/* side. Left: the max form on the built heap’s root family (B01) —    */
/* Indrayani 96 over Bhaskar 87 and Gauri 74, both checks passing.     */
/* Right: the min form on the arrival tree’s family under Chinmay      */
/* (A01) — Chinmay 19 under Farid 53 and Gauri 74, both checks         */
/* passing at that family. Same shape, same arithmetic, the            */
/* comparison flipped (A03, C06).                                     */
/* ------------------------------------------------------------------ */
function ds61MinFormSvg(): string {
  const W = 1060
  const H = 392

  const panel = (
    x0: number,
    title: string,
    root: string,
    rootFill: string,
    kid1: string,
    kid2: string,
    check1: string,
    check2: string,
    note: string
  ): string => {
    const cx = x0 + 242
    return (
      '<rect x="' + x0 + '" y="64" width="484" height="240" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (x0 + 18) + '" y="88" font-size="13" font-weight="700" fill="#1e293b">' + title + '</text>' +
      '<rect x="' + (cx - 65) + '" y="116" width="130" height="34" rx="8" fill="' + rootFill + '"/>' +
      '<text x="' + cx + '" y="138" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + root + '</text>' +
      '<line x1="' + (cx - 18) + '" y1="151" x2="' + (cx - 84) + '" y2="195" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<line x1="' + (cx + 18) + '" y1="151" x2="' + (cx + 84) + '" y2="195" stroke="#94a3b8" stroke-width="1.5"/>' +
      '<rect x="' + (cx - 84 - 55) + '" y="196" width="110" height="32" rx="8" fill="#2563eb"/>' +
      '<text x="' + (cx - 84) + '" y="216" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + kid1 + '</text>' +
      '<rect x="' + (cx + 84 - 55) + '" y="196" width="110" height="32" rx="8" fill="#2563eb"/>' +
      '<text x="' + (cx + 84) + '" y="216" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + kid2 + '</text>' +
      '<text x="' + (cx - 84) + '" y="248" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">' + check1 + '</text>' +
      '<text x="' + (cx + 84) + '" y="248" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">' + check2 + '</text>' +
      '<text x="' + cx + '" y="286" text-anchor="middle" font-size="12" fill="#334155">' + note + '</text>'
    )
  }

  const left = panel(
    16,
    'THE MAX FORM — every node ≥ its children',
    'Indrayani 96',
    '#d97706',
    'Bhaskar 87',
    'Gauri 74',
    '96 ≥ 87 ✓',
    '96 ≥ 74 ✓',
    'the root holds the maximum — the most urgent passenger, one read'
  )
  const right = panel(
    544,
    'THE MIN FORM — every node ≤ its children',
    'Chinmay 19',
    '#059669',
    'Farid 53',
    'Gauri 74',
    '19 ≤ 53 ✓',
    '19 ≤ 74 ✓',
    'the root would hold the minimum — the earliest deadline, the nearest station'
  )

  const strip =
    '<rect x="16" y="328" width="1012" height="48" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="350" font-size="12" fill="#1e293b">The same machinery, the comparison flipped: the complete shape, the array address (parent ⌊i/2⌋, children 2i and 2i + 1), the leaf band, the height — all identical.</text>' +
    '<text x="32" y="368" font-size="12" fill="#334155">Only the inequality turns over: the max form serves the most urgent (this book’s monsoon waitlist); the min form serves the smallest key (schedulers’ deadlines, Dijkstra’s distances).</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The two dialects of the heap property side by side. Left, the max form on the built heap’s root family: Indrayani 96 at the parent node over children Bhaskar 87 and Gauri 74, with both checks passing — 96 at least 87, and 96 at least 74 — so the root holds the maximum. Right, the min form on the arrival tree’s family under Chinmay: Chinmay 19 at the parent node over children Farid 53 and Gauri 74, with both checks passing — 19 at most 53, and 19 at most 74 — so a root like this holds the minimum. The strip below names the shared machinery with only the inequality flipped." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="24" font-size="14" font-weight="700" fill="#1e293b">The two dialects — the max form and its mirror</text>' +
    '<text x="16" y="44" font-size="12" fill="#64748b">Left: the built heap’s root family (Indrayani 96 over 87 and 74 — the max law). Right: the arrival tree’s family under Chinmay (19 under 53 and 74 — the min law, holding at that family).</text>' +
    left +
    right +
    strip +
    '</svg>'
  )
}

export const blocks61c: Block[] = [
  { kind: 'heading', text: 'The root is the maximum — one read, O(1)' },
  {
    kind: 'para',
    text: 'Now the pay-off — and after all that build-up, it is almost embarrassing. The heap property’s whole gift is this: the answer to the desk’s question sits in one fixed cell. In a max-heap, the most urgent passenger holds the root — cell 1. That is the hereditary law this lesson proved. Every other cell has an ancestor chain above it. Every link in that chain reads ≥. And with the ten scores distinct, nobody below the root can strictly outrank her. So finding the emergency is one array read — the first cell. No scan. No comparison. No walk. That cost is $O(1)$, the notation for a cost that never grows with the list. The array that lesson 6.2’s build will land from the morning census reads [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. And the emergency’s whereabouts is not a fact to memorise. It is a law: cell 1, always, whichever passenger is most urgent. That is the whole trick. Really.',
  },
  {
    kind: 'para',
    text: 'The contrast with the arrival array is the debt, paid in one line. On the arrival order, the desk’s finger walked all ten cells to find Indrayani — 42, 87, 19, 65, 8, 53, 74, 31, then 96, then 26. Why the whole walk? Because an unsorted array promises nothing about where the maximum hides, and the scan may not skip a cell. On the built heap, the same answer costs one read of cell 1. Nothing about the passengers changed. Same ten. Same scores. Same shape of tree. Only the seating order changed — and with it, the law. And the law holds every morning, not just this one. Whichever passenger is most urgent, whatever her score, she sits at cell 1. The heap’s promise is positional, not personal. That is what makes it a data structure rather than a lucky day.',
  },
  {
    kind: 'para',
    text: 'Audit the built array once, family by family. An examination will ask you to do exactly this on a drawn array. And the audit shows the law holding at every scale. Cell 1: Indrayani 96 against Bhaskar 87 and Gauri 74 — both covered; the root is the maximum. Cell 2: Bhaskar 87 against Divya 65 and Jayant 26 — covered. Cell 3: Gauri 74 against Farid 53 and Chinmay 19 — covered. Cell 4: Divya 65 against Harsh 31 and Anaya 42 — covered, both. Cell 5: Jayant 26 against his lone child Esha 8 — covered, with the right child’s cell 11 standing unborn beyond $n = 10$. Five families, five passes. This array is a max-heap, and its root names itself in one read. Notice, too, what the audit does not force. The leaf band holds no special rank: Farid 53 waits at leaf cell 6 while Jayant 26 sits internal at cell 5. The law pins the root alone, and leaves the rest of the seating to the build.',
  },
  {
    kind: 'example',
    title: 'Illustration 5. Serve the root by one read — and price the repair to come',
    steps: [
      'Take the built array — [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] in cell order, with Indrayani at cell 1. It is the seating lesson 6.2’s build lands from the arrival census in seven swaps.',
      'So, the desk’s question — who boards the 11:40 berth? — is one read. Cell 1: Indrayani 96, the medical emergency. No scan, no comparison, O(1).',
      'Now, the audit that makes the read lawful. Cell 1: 96 ≥ 87 and 96 ≥ 74. Cell 2: 87 ≥ 65 and 87 ≥ 26. Cell 3: 74 ≥ 53 and 74 ≥ 19. Cell 4: 65 ≥ 31 and 65 ≥ 42. Cell 5: 26 ≥ 8. Every family passes — five of five.',
      'Check the honest limit of the gift. The read names the most urgent. But the second-most urgent sits only half-pinned: it must be one of the root’s two children, cell 2 or cell 3 — and the law does not say which. The build chose cell 2 for Bhaskar 87. The law pins cell 1 alone.',
      'Hence the heap’s shape of speed. One read to know who boards. And once she leaves, at most ⌊log₂ 10⌋ = 3 levels of repair to restore the law — the sift discipline of lesson 6.2, and the O(log n) serve the debt was named for.',
    ],
    answer: 'Cell 1 reads Indrayani 96 in one read — O(1); the audit passes at all five families (96 ≥ 87, 74; 87 ≥ 65, 26; 74 ≥ 53, 19; 65 ≥ 31, 42; 26 ≥ 8); the second-most urgent must sit at cell 2 or cell 3 — the root’s children — and the repair after she leaves walks at most 3 levels.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE IMPROVEMENT PROMISE — first instalment paid',
    text: 'Lesson 4.2 priced the waitlist’s serve at O(n) — the scan of all ten, every berth — and named this chapter as the debt’s collector. The heap property pays the first instalment today. The most urgent passenger is at cell 1. She is found in one read, O(1) — every time, on any heap of any size. The remaining instalment — serving her and repairing the shape without breaking the law — costs at most the height, ⌊log₂ n⌋ levels of walk. That walk, the sift, is lesson 6.2’s whole subject. The full queue — insert, serve, peek, re-score — is priced in 6.3. And the O(n) scan never comes back.',
  },
  { kind: 'heading', text: 'The doorstep — the sift discipline ahead' },
  {
    kind: 'para',
    text: 'The lesson opened with a debt, and it closes on a doorstep. The shape was chapter 5’s gift: the complete tree, the array address, the height law. The order law is this lesson’s: parent outranks child, the root holds the maximum, one read finds her. What is still missing? Motion. The arrival census is not a heap. And the built array did not build itself. Between the two sits the discipline this chapter exists to teach — the **sift**. The sift is the swap-by-swap walk that seats a new passenger by climbing toward the root, re-seats a served list by descending from it, and turns any scrambled array into a heap without ever leaving the complete shape. Lesson 6.2 walks every swap of that discipline on this very census. The emergency insert rides two swaps up. The served root is repaired in two swaps down. The whole list is heapified in seven swaps. And behind them stands the honest O(n) build bound. The heap property was the law. The sift is the police. And you now hold every piece the police will need: the shape, the address, and the order law that decides.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the standing MCQ families',
    text: 'The examination register draws on this lesson by arithmetic, not by accident — and two families repeat every year. First, the array-representation arithmetic. Given node k in an n-cell heap, name its parent (⌊k/2⌋), its children (2k and 2k + 1), or decide a child absent (2k + 1 > n). On the ten-cell array: node 4’s children at 8 and 9, node 9’s parent at 4, node 5’s parent at 2. Second, the heap-property check on a drawn array: verify parent ≥ children family by family, or find the violating pair. That is the audit this lesson ran on the arrival census (fails at cells 1, 3, 4 and 5) and on the built heap (passes everywhere). The neighbouring families arrive with the next seats — 6.2’s heapify traces and build-heap counts, 6.3’s after-state census. But the arithmetic and the check are this lesson’s, and they never leave the paper.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In the array encoding of the monsoon waitlist, where do node 4’s children sit, and where does node 9’s parent sit?',
        options: [
          'Node 4’s children sit at cells 2 · 4 = 8 and 2 · 4 + 1 = 9, and node 9’s parent sits at ⌊9/2⌋ = 4.',
          'Node 4’s children sit at cells 5 and 6, and node 9’s parent at cell 18 — children at i + 1 and i + 2, the parent at 2i.',
          'Node 4’s children sit at cells 2 and 3, and node 9’s parent at cell 1 — children climb toward the root, parents descend.',
          'Node 4’s children sit at cells 8 and 10, skipping the odd cell 9, and node 9’s parent sits at cell 5.',
          'Node 4’s children sit at cells 7 and 9, and node 9’s parent sits at cell 3 — the neighbours on either side of the doubling.',
        ],
        answer: 0,
        explain:
          'Option 0 is the law itself. The children of cell i sit at 2i and 2i + 1. So node 4’s children are at 2 · 4 = 8 and 2 · 4 + 1 = 9 — siblings in adjacent cells, as the doubling always places them. And the parent of cell i sits at ⌊i/2⌋. So node 9’s parent is ⌊9/2⌋ = ⌊4.5⌋ = 4 — the halving confirming the doubling, since 9 = 2 · 4 + 1. Option 1 adds one and two instead of doubling. Cells 5 and 6 are node 2’s children, not node 4’s — and it doubles for the parent instead of halving. 2 · 9 = 18 is where node 9’s children would sit, far beyond the ten cells. Option 2 reverses the directions. Cells 2 and 3 are the root’s children, and cell 1 is the root itself — children always sit at larger indices than their parent, never smaller. Option 3 invents a skip. The odd cell 9 exists; it is node 4’s right child (2i + 1 = 9), and ⌊9/2⌋ floors to 4, not 5. Option 4 names neighbours. Cells 7 and 9 are not siblings (7 is node 3’s child, 9 is node 4’s), and cell 3 is a child of the root, not a parent of node 9. Keep the two moves handy: double to descend, halve to climb. Every address question on the register is one of those two moves.',
      },
      {
        q: 'Which cells of the ten-passenger array hold the leaves, and which hold the internal nodes?',
        options: [
          'Cells ⌊10/2⌋ + 1 … 10 = 6 … 10 hold the five leaves — Farid, Gauri, Harsh, Indrayani and Jayant — and cells 1 … 5 the internal nodes.',
          'Cells 1 … 5 hold the leaves and cells 6 … 10 the internal nodes — the root is a leaf, because nothing sits above it.',
          'Cells 8 … 10 hold the leaves — the three nodes of the bottom level — and every cell above them is internal.',
          'Cells 6 … 9 hold the leaves — the band stops one cell short of n — and cell 10 is internal.',
          'Cells 5 … 10 hold the six leaves, since ⌊10/2⌋ = 5 is itself childless.',
        ],
        answer: 0,
        explain:
          'Option 0 is the leaf-band law. Cell i is a leaf exactly when its doubling leaves the array (2i > n). So the leaves occupy ⌊n/2⌋ + 1 … n. On the 10-list, ⌊10/2⌋ + 1 = 6: cells 6 through 10 hold Farid, Gauri, Harsh, Indrayani and Jayant, with cells 1 through 5 the internal nodes. Option 1 inverts the band. The root is the most internal node there is — every other node descends from it — and the childless cells are the high indices, by the doubling. Option 2 counts only the bottom level. Harsh, Indrayani and Jayant are leaves — but so are Farid at cell 6 and Gauri at cell 7, whose children would sit at cells 12 through 15, beyond n. They are leaves by arithmetic, whatever their altitude. Option 3 stops the band one cell early. The band runs to n = 10, and cell 10 — Jayant, node 5’s left child — is a leaf, not an internal node. Option 4 includes cell 5. Esha at cell 5 has a left child at 2 · 5 = 10, so she is internal, and her family is one of the five the heap property is checked against. The band begins at 6.',
      },
      {
        q: 'Which statement is the max-heap property?',
        options: [
          'Every node’s priority is at least its parent’s — so the deepest leaf holds the maximum.',
          'Every node’s priority is at least its children’s — so the root holds the maximum.',
          'Every level of the tree is completely full — no empty berth anywhere in the shape.',
          'The array reads in descending order — every cell at least as large as the cell after it.',
          'Every node’s priority is at least its siblings’ — the leftmost node of each level holds that level’s maximum.',
        ],
        answer: 1,
        explain:
          'Option 1 is the max-heap property. Along every parent-child edge, the parent’s priority is at least the child’s — every node ≥ its children. Chained upward, the law forces the maximum to the root, where one read finds it. Option 0 points the inequality the wrong way. Every node ≥ its parent would make urgency grow downward, and the root would hold the minimum — the min form’s concern, and even that needs the ≤ reading. Option 2 is the shape law, not the order law. Complete filling is what the array encoding demands of the tree, and a complete tree can hold any scrambled priorities — the arrival census is complete and is no heap at all. Option 3 demands sortedness, which is strictly stronger than the property. The built heap is a perfectly good max-heap with Jayant 26 at cell 5 sitting below Farid 53 at cell 6. Option 4 orders siblings, which the property never does. The law is vertical — parent against child — and two siblings may sit in either order.',
      },
      {
        q: 'What is the height of the ten-passenger heap, and why?',
        options: [
          'Height ⌈log₂ 10⌉ = 4 — the ceiling sends the tree one level deeper than it needs.',
          'Height n − 1 = 9 — a chain of ten nodes is the tallest shape the array can seat.',
          'Height ⌊log₂ 10⌋ = 3 — levels 0 through 2 hold 1 + 2 + 4 = 7 nodes, all full, and the remaining 3 fill level 3’s berths from the left.',
          'Height ⌊10/2⌋ = 5 — the leaf band’s edge counts the storeys.',
          'Height 10 — one level per passenger, the array’s own length.',
        ],
        answer: 2,
        explain:
          'Option 2 is the height law for the complete tree. Levels 0 through 2 hold 1 + 2 + 4 = 7 berths, all full, and the remaining 3 passengers fill level 3’s leftmost berths. So the deepest occupied storey is level 3, and the height is ⌊log₂ 10⌋ = 3. Option 0 reaches for the ceiling. ⌈log₂ 10⌉ = 4, but the law floors: 2³ = 8 ≤ 10 < 16 = 2⁴ means ten nodes overflow three storeys (7 berths) yet fit comfortably inside four (levels 0 through 3 hold up to 15). So the bottom level is 3 and the height is 3. Option 1 quotes the chain. Height n − 1 = 9 belongs to the one-child chain, the least compact shape there is — the heap’s shape is complete by law and stands at the count’s floor. Option 3 confuses two floors. ⌊10/2⌋ = 5 is the last internal cell, the leaf band’s edge, not a height. Option 4 counts passengers as levels. The storeys hold 1, 2, 4 and 8 berths, and ten passengers fit in four levels — 0 through 3 — never ten. Remember the sandwich: it turns any node count into a level count, and the floor does the rest.',
      },
      {
        q: 'After the build rearranges the ten priorities into a heap, where does the most urgent passenger sit, and what does finding her cost?',
        options: [
          'At cell 10, the last leaf — the build sorts the array ascending, so the maximum lands at the end.',
          'At cell ⌊n/2⌋ + 1 = 6, the first leaf — the heap parks its maximum at the leaf band’s edge.',
          'Wherever she arrived — the build does not move the maximum, it only repairs around her.',
          'At cell 2, the root’s left child — one comparison from the top, found in two reads.',
          'At cell 1, the root — the built array reads [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] with Indrayani 96 at the root, found in one read, O(1).',
        ],
        answer: 4,
        explain:
          'Option 4 is the heap’s whole gift. The hereditary law chains every node’s ancestors above it with ≥ at every edge. So with the ten scores distinct, the strict maximum — Indrayani 96 — can sit nowhere but cell 1. The built array reads [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] with her at the root, and one read finds her — O(1). Option 0 expects a sorted array. The build does not sort: Jayant 26 sits at cell 5 below Farid 53 at cell 6. And an ascending sort would park the maximum at cell 10, the farthest possible seat from the root the law demands. Option 1 sends the maximum to the leaf band’s edge. Cell 6 holds Farid 53 in the built heap — and no leaf can hold the strict maximum: every leaf has a parent, and the parent is ≥. Option 2 says the build leaves values where they arrived. But Indrayani arrived at cell 9 and lands at cell 1 — the build’s swaps are exactly lesson 6.2’s subject. Option 3 names cell 2: Bhaskar 87, the root’s left child and in fact the second-most urgent — one comparison from the top. But the maximum is one read from the top, not two.',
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
            q: 'The address drill. The ten-passenger arrival census sits in the array encoding — root at cell 1, packed level by level, left to right. Locate node 4’s children, node 9’s parent, node 5’s parent, node 5’s children, and node 10’s parent. Then say exactly why one of node 5’s children is absent.',
            solution: [
              'Take the two address laws — a node’s parent at ⌊i/2⌋, its children at 2i and 2i + 1 — plus the count n = 10, which decides whether a computed cell exists at all.',
              'So, node 4’s children: 2 · 4 = 8 and 2 · 4 + 1 = 9. That is Harsh 31 at cell 8 and Indrayani 96 at cell 9 — siblings in adjacent cells, as the doubling always places them.',
              'Now, the parents. Node 9’s parent is ⌊9/2⌋ = 4 — Divya, whose children Harsh and Indrayani sit at cells 8 and 9. And node 5’s parent is ⌊5/2⌋ = 2 — Bhaskar, with Divya and Esha as his children at cells 4 and 5.',
              'Check node 5’s children. The left child sits at 2 · 5 = 10 — Jayant 26, present. The right child would sit at 2 · 5 + 1 = 11, beyond n = 10: unborn. And node 10’s parent is ⌊10/2⌋ = 5 — Jayant is Esha’s left child, the child that made cell 10 the last leaf.',
              'Hence the absence is the left-to-right fill made visible. The tenth node took cell 10, and the packing stopped there — so cell 11 was never born. Node 5 keeps one child, and the tree stays complete, with no gap anywhere in cells 1 through 10.',
            ],
            answer:
              'Node 4 → children at cells 8 (Harsh) and 9 (Indrayani); node 9 → parent at cell 4 (Divya); node 5 → parent at cell 2 (Bhaskar), left child at cell 10 (Jayant), right child absent (2 · 5 + 1 = 11 > 10); node 10 → parent at cell 5 (Esha).',
          },
          {
            q: 'The leaf-band drill. On the ten-passenger array, which cells hold the leaves, and which hold the internal nodes? Name the five leaves and the five internal nodes. Then explain why Farid — cell 6, on level 2 of the drawing — is a leaf at all.',
            solution: [
              'Take the leaf-band law: the leaves occupy cells ⌊n/2⌋ + 1 … n. Why? Because cell i has a child exactly when 2i ≤ n — the doubling, not the drawing, decides parenthood.',
              'So, on the 10-list: ⌊10/2⌋ = 5, and the leaves are cells 6 through 10 — Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26. Those are the five childless cells.',
              'Now, the internal nodes are the rest: cells 1 through 5 — Anaya, Bhaskar, Chinmay, Divya, Esha. Those are exactly the five families the heap property must be checked against.',
              'Check Farid at cell 6. His children would sit at 2 · 6 = 12 and 13, both beyond n = 10. Childless by arithmetic, he is a leaf — even though he stands on level 2 of the drawing, one storey above the bottom.',
              'Hence the band is about children, not altitude. Of the five leaves, three sit on the bottom level (Harsh, Indrayani, Jayant at cells 8, 9, 10) and two sit one level up (Farid and Gauri), with their berths 12 through 15 unborn.',
            ],
            answer:
              'Leaves at cells 6-10 — Farid, Gauri, Harsh, Indrayani, Jayant; internal nodes at cells 1-5 — Anaya, Bhaskar, Chinmay, Divya, Esha; Farid is a leaf because 2 · 6 = 12 > 10: his children are unborn, whatever his level.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The level census, verified. Walk the ten-passenger tree storey by storey. How many nodes does each level hold? Which levels are full? What is the tree’s height? Verify the height with the power-of-two sandwich, and name the three passengers on the bottom storey.',
            solution: [
              'Take the census storey by storey. Level 0 holds 1 node (Anaya). Level 1 holds 2 (Bhaskar, Chinmay). Level 2 holds 4 (Divya, Esha, Farid, Gauri). That is 1 + 2 + 4 = 7 — three storeys completely full.',
              'So, the remaining 10 − 7 = 3 passengers — Harsh, Indrayani, Jayant — fill level 3’s berths from the left: 3 of 8 seats taken, cells 8, 9 and 10, with cells 11 through 15 unborn.',
              'Now, the height. The deepest occupied storey is level 3, so the tree stands 3 edges tall — the height law ⌊log₂ 10⌋ = 3, the same law chapter 5 pinned for the complete tree.',
              'Check the sandwich: 2³ = 8 ≤ 10 < 16 = 2⁴. Ten nodes overflow three full storeys (7 berths) but fit inside four (levels 0 through 3 hold up to 15 berths). So the bottom storey is level 3.',
              'Hence the census: 1, 2, 4, 3 across levels 0 through 3. Levels 0-2 are completely full; level 3 is three-of-eight filled left to right; and the height 3 caps every root-to-leaf walk.',
            ],
            answer:
              'Levels 0/1/2/3 hold 1, 2, 4 and 3 nodes — levels 0 through 2 full (1 + 2 + 4 = 7), level 3 holding Harsh, Indrayani and Jayant in its leftmost three berths; height ⌊log₂ 10⌋ = 3, since 2³ = 8 ≤ 10 < 16 = 2⁴.',
            figures: [
              {
                caption:
                  'The level census plate for this solution — the four storeys as slot rows: 1, 2, 4 and 8 berths. Levels 0 through 2 are completely full; level 3 holds 3 of its 8 berths from the left (cells 8, 9, 10; the rest dashed and unborn). The bottom lines sum 1 + 2 + 4 + 3 = 10 and state the height law 2³ = 8 ≤ 10 < 16 = 2⁴, so ⌊log₂ 10⌋ = 3.',
                svg: ds61LevelCensusSvg(),
              },
            ],
          },
          {
            q: 'The audit, both dialects. Check the arrival array [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26] against the max-heap property, family by family. Then check it against the min form. Which families pass each check? Is the array either kind of heap?',
            solution: [
              'Take the five families, one per internal cell: cell 1 Anaya 42 (children 87, 19); cell 2 Bhaskar 87 (children 65, 8); cell 3 Chinmay 19 (children 53, 74); cell 4 Divya 65 (children 31, 96); cell 5 Esha 8 (child 26).',
              'So, the max check, parent ≥ children: cell 1 fails (42 < 87); cell 2 passes (87 ≥ 65 and 87 ≥ 8); cell 3 fails (19 < 53); cell 4 fails (65 < 96); cell 5 fails (8 < 26). One pass in five.',
              'Now, the min check, parent ≤ children: cell 1 fails (42 > 19); cell 2 fails (87 > 65); cell 3 passes (19 ≤ 53 and 19 ≤ 74); cell 4 fails (65 > 31); cell 5 passes (8 ≤ 26). Two passes in five.',
              'Check the verdict against the definition. A heap needs the law at EVERY family — and both dialects fail somewhere: the max at four cells, the min at three.',
              'Hence the arrival array is neither a max-heap nor a min-heap. The complete shape is present; the order law is not — exactly the gap lesson 6.2’s build-heap closes, seat by seat, without leaving the shape.',
            ],
            answer:
              'Max form: only Bhaskar’s family (cell 2) passes — fails at cells 1, 3, 4 and 5. Min form: Chinmay’s (cell 3) and Esha’s (cell 5) pass — fails at cells 1, 2 and 4. The array is neither heap.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The two dialects, mirrored. State both forms of the heap property. Then verify the max form on the built heap’s root family, and the min form on the arrival tree’s family under Chinmay. Finally, name each dialect’s classic riders, with the shelf’s cross-references.',
            solution: [
              'Take the two statements. The max form: every node’s priority ≥ its children’s, with the root holding the maximum. The min form: every node ≤ its children, with the root holding the minimum.',
              'So, the max witness: the built array’s root family — Indrayani 96 at cell 1, children Bhaskar 87 at cell 2 and Gauri 74 at cell 3. And 96 ≥ 87, 96 ≥ 74. The root is the maximum, the most urgent passenger found in one read.',
              'Now, the min witness: the arrival tree’s family under Chinmay — Chinmay 19 at cell 3, children Farid 53 at cell 6 and Gauri 74 at cell 7. And 19 ≤ 53, 19 ≤ 74. The parent sits below both children — the min law holding at that family.',
              'Check that the machinery is shared: same complete shape; same address laws (parent ⌊i/2⌋, children 2i and 2i + 1); same leaf band; same height ⌊log₂ 10⌋ = 3. Only the inequality turns over.',
              'Hence the riders. The max form carries this book’s monsoon waitlist — serve the most urgent first. The min form carries the Operating Systems book’s ready queue — the earliest deadline first — and the Algorithms book’s Dijkstra frontier — the nearest station first. Cross-referenced across the shelf: one machinery, two signs.',
            ],
            answer:
              'Max form: 96 ≥ 87 and 96 ≥ 74 at the built heap’s root — Indrayani, the maximum, one read away; min form: 19 ≤ 53 and 19 ≤ 74 under Chinmay in the arrival tree. The machinery is identical, the comparison flipped — the max form for the waitlist, the min form for schedulers’ deadlines and Dijkstra’s distances.',
            figures: [
              {
                caption:
                  'The two dialects for this solution, side by side. On the left, the max form on the built heap’s root family: Indrayani 96 over Bhaskar 87 and Gauri 74 — both checks passing, the root holding the maximum. On the right, the min form on the arrival tree’s family under Chinmay: Chinmay 19 under Farid 53 and Gauri 74 — both checks passing at that family. The strip names the shared machinery, with only the inequality flipped.',
                svg: ds61MinFormSvg(),
              },
            ],
          },
          {
            q: 'The root read, priced. Where does the most urgent passenger sit in the arrival array, and what does finding her cost there? Where does she sit after the build, and what does the read cost? Why can no other cell hold the strict maximum in a heap? And what does the follow-up serve cost, at most?',
            solution: [
              'Take the arrival array. Indrayani 96, the emergency, waits at cell 9 — a leaf on level 3. And an unsorted array pins nothing, so the desk’s scan must visit all 10 cells to find her: the O(n) walk lesson 4.2 priced.',
              'So, after the build: the array reads [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. The emergency sits at cell 1 — the root.',
              'Now, the read: one cell, cell 1, no comparison — O(1). And the law behind it: any cell below the root has an ancestor chain above it, every link reading ≥. So with the ten scores distinct, the strict maximum can sit nowhere but the root.',
              'Check the follow-up. Serving Indrayani empties cell 1, and the repair — the sift down of lesson 6.2 — walks at most the height ⌊log₂ 10⌋ = 3 levels to restore the law at every family.',
              'Hence the pricing the debt was named for: the scan of all 10 against the one read and the at-most-3-level repair. The heap’s serve lands at O(log n) in the limit — the promise lesson 6.2 walks swap by swap.',
            ],
            answer:
              'Arrival: cell 9, found by the scan of all 10 — O(n). Built: cell 1, one read — O(1), because the strict maximum must sit at the root of a max-heap with distinct scores. The serve’s repair walks at most ⌊log₂ 10⌋ = 3 levels — the O(log n) discipline of lesson 6.2.',
          },
        ],
      },
    ],
  },
]


export const lesson61: Lesson = {
  id: 'ds-heap-property-array-encoding',
  number: '6.1',
  title: 'The Heap Property and Array Encoding',
  concepts: [
          'The debt recited: ch.4’s priority waitlist scanned O(n) per serve — this chapter’s promise',
          'The monsoon waitlist census: 10 passengers with priorities, arrival order pinned',
          'THE HEAP PROPERTY (max form): every node ≥ its children — the root holds the most urgent; the min form mirrors',
          'THE ARRAY ENCODING (ch.5’s B07 kept): parent ⌊i/2⌋, children 2i and 2i + 1',
          'The leaf band ⌊n/2⌋ + 1 … n and the height law ⌊log₂ n⌋',
          'The root found in one read — O(1)',
  ],
  objectives: [
          'Recite the waitlist census: 10 passengers, priorities 42/87/19/65/8/53/74/31/96/26 in arrival order',
          'Check the heap property on a drawn array, both dialects (max and min)',
          'Walk the index arithmetic: node 4’s children at 8 and 9, node 9’s parent at 4, node 5’s parent at 2',
          'Name the leaf band on the 10-list: indices 6..10 hold the five leaves',
          'Count the levels: 1 + 2 + 4 full, level 3 holds the remaining 3, left to right',
  ],
  prerequisites: ['ds-unit-5-completion-review'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks61a,
    ...blocks61b,
    ...blocks61c,
  ],
}
