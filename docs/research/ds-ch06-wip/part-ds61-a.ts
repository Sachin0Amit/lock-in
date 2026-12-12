import type { Block } from '../../../src/data/library/types'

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
    text: 'Chapter 4 closed with a debt, written honestly into its own ledger. The priority waitlist of lesson 4.2 — the monsoon season’s answer to a sold-out train — let any rider join the list in one write, but every serve had to find the most urgent rider by scanning the whole list: $n$ candidates visited, the full $O(n)$ walk, every single time a berth opened. The chapter did not hide the price; it named it, and it promised the reader a structure that would pay the debt down. Chapter 5 then spent five lessons building the shape that the promise would need — the binary tree, the complete tree, the array encoding that gives the complete tree an address — and its closing review pointed straight here. This is the chapter the debt was named for. The heap has arrived.',
  },
  {
    kind: 'para',
    text: 'The promise deserves its precise shape before we pay it. A priority queue is the container whose serve verb always retires the highest-priority rider — chapter 4 defined it that way, priced it honestly on a plain unsorted array, and left the cheap implementation as this chapter’s work. What made the scan unavoidable was ignorance, not effort: an unsorted array stores no order at all, so any unvisited cell might hold the maximum, and the only honest way to know is to visit every cell. The fix, when it comes, is not to scan faster. It is to keep the list in a shape whose own law parks the maximum where one read finds it — and chapter 5 built exactly that shape without knowing what it was for: the complete binary tree, packed level by level, left to right, seated in an array where every kinship question is one multiplication or one halving.',
  },
  {
    kind: 'para',
    text: 'This lesson installs the missing law. A **heap** is a complete binary tree, stored in the array encoding of lesson 5.2, with one additional order law inside the nodes: every parent outranks its children. That single law — the heap property — is the whole invention, and everything else in the chapter is its consequence. The lesson walks the road in order. First the world and its census: the monsoon waitlist’s ten passengers, priorities in arrival order, higher meaning more urgent. Then the heap property itself, in its max form and in its mirrored min form. Then the array encoding recited as the heap’s own arithmetic — parent, children, the leaf band, the height law, the level census. And finally the pay-off: the most urgent passenger at the root, found in one read, $O(1)$ — the debt’s first instalment paid on the spot. The remaining instalments — serving and repairing in at most $O(\\log n)$ — are lesson 6.2’s sift discipline, and the full pricing of the queue is 6.3’s.',
  },
  { kind: 'heading', text: 'The monsoon waitlist — a census of ten urgent passengers' },
  {
    kind: 'para',
    text: 'The world is our own Amba Valley Railway, in the hardest week of the monsoon. The morning train to the valley head is sold out, and the stationmaster keeps a waitlist at the booking desk: every waitlisted passenger carries a priority score, and the desk’s standing rule is that the higher the score, the more urgent the passenger. Most scores are ordinary — a rebooked ticket, an elderly traveller, a quota berth. But the monsoon adds its own urgencies: a washed-out road, a missed connection, a medical emergency that outranks every quota on the line. The list this lesson carries through the whole chapter is the morning census, ten passengers in arrival order, and it deserves to be met passenger by passenger before any structure touches it.',
  },
  {
    kind: 'para',
    text: 'Read the arrival census in the order the desk wrote it. Anaya arrives first, priority 42. Bhaskar follows at 87 — a quota booking with a strong claim. Chinmay signs at 19, Divya at 65, Esha at 8. Farid takes 53, Gauri 74, Harsh 31. Then the desk’s telephone rings: Indrayani, priority 96, the morning’s medical emergency — the passenger the entire chapter exists to serve first, whenever the desk looks at the list. Jayant closes the census at 26. Ten passengers, ten scores, one standing rule: when a berth opens, the highest score boards, no matter who arrived first. The array that holds this census — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26] — is the data every figure and every walk in this lesson will carry.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'the monsoon waitlist', def: 'The Amba Valley Railway’s booking-desk list in monsoon week: ten waitlisted passengers, each with a priority score, the higher score boarding first when a berth opens — this chapter’s standing world.' },
      { term: 'priority score', def: 'The number each waitlisted passenger carries — Anaya 42 through Indrayani 96 in the arrival census; higher means more urgent, so the desk’s serve rule is “highest score boards”.' },
      { term: 'arrival order', def: 'The sequence in which the desk logged the names: Anaya, Bhaskar, Chinmay, Divya, Esha, Farid, Gauri, Harsh, Indrayani, Jayant — cells 1 through 10 of the array, and the order of the census, not the order of urgency.' },
      { term: 'the medical emergency', def: 'Indrayani, priority 96 — the morning’s most urgent passenger, and the chapter’s standing witness for why serve-the-highest must never cost a full scan.' },
      { term: 'priority queue (recalled)', def: 'Chapter 4’s container: insert with a priority, serve the highest — priced O(1) to join and O(n) to serve on the unsorted array, with the cheap serve named there as this chapter’s debt.' },
    ],
  },
  {
    kind: 'para',
    text: 'Chapter 5’s last gift seats this census, and the lesson’s first figure lays the seating out twice — two views of one data. The tree is the shape chapter 5 measured: the root alone on level 0, two nodes on level 1, four on level 2, and level 3’s berths filled strictly from the left, three of its eight seats taken. The array is the same tree read cell by cell: Anaya in cell 1, Bhaskar in cell 2, and so on down to Jayant in cell 10, with cell 0 standing unused because the arithmetic prefers a root at 1. Nothing in the seating is new — lesson 5.2 built it — and yet everything the chapter needs is already visible in it, if you know where to look.',
  },
  {
    kind: 'figure',
    caption: 'The monsoon waitlist in both views: the ten passengers seated in the complete tree (levels 0 through 2 full, level 3 filled three-of-eight from the left — Harsh 31, Indrayani 96, Jayant 26, with dashed ghost berths for the unborn cells 11 through 15), and the same ten as the arrival array, cell 1 through cell 10, cell 0 unused. Amber flags Indrayani 96, the medical emergency, buried at cell 9 — a leaf; the red cross marks the root family’s failure (the child Bhaskar 87 outranks the parent Anaya 42) while the green ticks mark Bhaskar’s own family passing the check. Node k of the tree is cell k of the array — one data, two drawings.',
    svg: ds61WaitlistSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the two views as one data',
    steps: [
      'Take the arrival census in array order: [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26] — cell 1 through cell 10, the order the desk wrote the names down.',
      'So, seat it in the complete tree by the array’s own packing law: Anaya takes the root, Bhaskar and Chinmay take level 1’s two seats, Divya, Esha, Farid and Gauri take level 2’s four, and Harsh, Indrayani and Jayant take level 3’s first three berths, left to right.',
      'Now, trace the correspondence: tree node k IS array cell k — node 4 (Divya 65) is cell 4, node 9 (Indrayani 96) is cell 9 — and every edge of the tree is a pair of cells the arithmetic will shortly name: parent and child.',
      'Check the shape: levels 0 through 2 hold 1 + 2 + 4 = 7 seats, all full; level 3 holds 3 of its 8 berths, filled left to right — the complete shape the array encoding demands, with no gap anywhere in cells 1 through 10.',
      'Hence one data, two drawings: the tree for the eye, where urgency flows along edges, and the array for the machine, one cell per passenger, kinship reduced to arithmetic — the heap will live in both at once.',
    ],
    answer: 'The ten passengers occupy cells 1 through 10 in arrival order; drawn as a tree, that seating is the complete binary tree with levels 0 through 2 full and level 3 three-of-eight filled from the left — and node k of the tree is cell k of the array.',
  },
  {
    kind: 'para',
    text: 'Ask the desk’s question of this array and the debt becomes concrete. A berth opens at 11:40 — who boards? The rule says the highest score, and the array holds arrival order, so the desk’s finger must walk the whole list: Anaya 42, then 87 — a new leader — then 19, 65, 8, 53, 74, 31, then 96 — a new leader, the emergency — then 26. Ten cells visited, one answer found, and the same ten-cell walk again at the noon berth, and again at the 14:05. That is lesson 4.2’s $O(n)$ serve, still priced honestly on this data: the scan cannot skip a cell, because any unvisited cell might hold the emergency. The heap’s entire purpose is to make that walk unnecessary — the emergency will live at the root, where one read finds her.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE SHAPE IS READY — THE ORDER IS NOT',
    text: 'Chapter 5’s complete tree holds any ten payloads — it is a shape law, not an order law — and the arrival census takes those seats exactly as it arrived. The result is a tree that looks like a heap and is not one: the root family fails on its left edge, where Bhaskar 87 outranks his parent Anaya 42, and the medical emergency Indrayani 96 waits three levels down at cell 9, on a leaf. The complete shape is half of a heap; the order law is the other half, and it is the next section’s single subject.',
  },
  {
    kind: 'para',
    text: 'Stare at the figure until the failure is comfortable to name, because the chapter turns on it. The seating is perfect — every level packed exactly as the array encoding demands — and the priorities are perfectly scrambled: they sit in arrival order, which has nothing to do with urgency. Bhaskar, the second name on the list, outranks Anaya, the first. Indrayani, the ninth, outranks everyone, and waits at a leaf. Nothing in the complete tree’s law cares: the shape guarantees where a node’s relatives sit, and says nothing about which node deserves the root. That missing law — urgency flowing upward along every edge — is the heap property, and the lesson now states it.',
  },
  { kind: 'heading', text: 'The heap property — every parent outranks its children' },
  {
    kind: 'para',
    text: 'The law is one sentence, and the chapter builds on it for three lessons. The **heap property**, in the max form this book’s waitlists use: every node’s priority is at least as large as its children’s. Read it edge by edge, not level by level — for every parent-child pair in the tree, the parent’s score is ≥ the child’s, and that is all. The consequence is immediate and enormous. Walk from the root down any path and the priorities never increase: each step is ≤ the one above it. So the largest value in the whole structure cannot sit below the root, because any node below the root has a chain of ancestors above it, each at least as urgent as the next, and the chain ends at the root. The root is the maximum, always.',
  },
  {
    kind: 'para',
    text: 'The structure that obeys the law deserves its exact definition. A **heap** is a complete binary tree, stored in the array encoding, whose nodes obey the heap property. This book’s waitlists use the **max form** — every node ≥ its children — so the most urgent passenger always sits at the root; the **min form** mirrors it with the comparison flipped, and the mirror arrives later in this lesson carrying its own passengers. Two clarifications keep the definition honest. First, the heap property constrains only vertical pairs — a parent against its children — and never horizontal ones: two siblings may sit in either order, which is precisely why a heap is not a sorted array. Second, the property is hereditary: every subtree of a heap is itself a heap, because the parent ≥ child law holds at every edge of every subtree, all the way down.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE HEAP PROPERTY (the max form)',
    text: 'For every node i other than the root, the priority at i is at most the priority at i’s parent: parent ≥ child along every edge of the complete tree. Equivalently: every node’s priority is at least as large as each of its children’s. The root therefore holds the maximum of the whole structure — the most urgent passenger — and every subtree’s root holds that subtree’s maximum. The min form flips the single inequality: every node ≤ its children, and the root holds the minimum. Nothing else changes — same complete shape, same array, same arithmetic.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'heap', def: 'A complete binary tree stored in the array encoding (parent ⌊i/2⌋, children 2i and 2i + 1) whose nodes obey the heap property — this chapter’s structure, the one that pays chapter 4’s O(n) serve debt.' },
      { term: 'max-heap', def: 'The heap in the max form: every node’s priority ≥ its children’s — the waitlist’s dialect, with the root holding the most urgent passenger.' },
      { term: 'min-heap', def: 'The mirror: every node’s priority ≤ its children’s, with the root holding the minimum — the schedulers’ and the shortest-path dialect.' },
      { term: 'heap property', def: 'The order law inside the nodes: along every parent-child edge, the parent outranks the child (max form) or is outranked (min form). It is vertical only — siblings are never ordered by it.' },
      { term: 'subtree maximum law', def: 'The hereditary consequence: the root of any subtree holds the maximum of that subtree, so every subtree of a max-heap is itself a max-heap.' },
    ],
  },
]
