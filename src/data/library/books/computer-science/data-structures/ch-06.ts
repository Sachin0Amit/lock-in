import type { Block, Chapter, Lesson } from '../../../types'

/** Data Structures - chapter 6 "Heaps and Priority Queues" (the debt-paying
 * chapter: ch.4's O(n) waitlist promise kept; whole-chapter 4-of-4: CS RUN
 * 61, 2026-12-12, under the owner directive 'pause dbms and start authoring
 * data structure book and finish it completely'). The bank-first swarm:
 * pins-ds6.txt 40 witnesses ALL GREEN before any prose — OUR OWN heap
 * simulator on the monsoon waitlist; four seats authored against
 * COMMON_SPEC + seat specs on the SAME railway world. Seat 6.1 walks the
 * heap property and the array encoding (the 10-passenger arrival census;
 * the parent/children arithmetic kept from ch.5's B07; the leaf band; the
 * height law); 6.2 the sift discipline (THE SIFT-UP: Kiran 91's 2 swaps;
 * THE EXTRACT-MAX: Indrayani 96 served, Jayant 26 to the root, Kiran
 * landing at the root; THE BUILD-HEAP: 7 swaps bottom-up against the naive
 * 8 — the honest O(n) bound; the heapsort hand-off to Algorithms); 6.3
 * the priority queue in practice (the ADT census with change-priority;
 * the scan-10-against-2-swaps improvement census; Harsh 31-to-92's 2-swap
 * promotion; the OS ready-queue and Dijkstra cross-references; the
 * after-state register); 6.R the unit review. Quiz keys pairwise distinct,
 * banked-disjoint near-permutations against the 218-tuple ledger — the
 * first chapter to need one-repeat keys (no free full permutations
 * remain in the banked set). The palette is the DLD slate scheme — the
 * library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.6 'Heapsort' 6.1-6.5, the banked
 * extract) + cs-ds-gate-s4 — absorbed, never reproduced. OUR OWN Amba
 * Valley Railway world (the monsoon waitlist) replaces the books'
 * examples throughout.
 */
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


const lesson61: Lesson = {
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
/* Seat 6.2 — “Sift Up, Sift Down, Build-Heap”. Part A: the four builders —
   ds62SiftUpSvg() (Kiran 91’s two hops drawn on the tree, the swapped pairs
   named, the after-array below), ds62BuildLedgerSvg() (the i = 5…1 bottom-up
   plate with the swap count per pass and the 7-swap census),
   ds62ExtractSvg() (the extract walk — Jayant 26 promoted to the root, the
   two sift-down swaps with the chosen children named) and
   ds62NaiveVsBottomSvg() (the naive one-by-one 8 against the bottom-up 7,
   with the height census) — plus the FIRST third of the lesson: the sift
   discipline defined and the sift-up witness walked (pins B03/B03a: Kiran 91
   over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2), stopping under
   Indrayani 96; the insert ledger; the SIFT-UP pseudocode). */

/* ------------------------------------------------------------------ */
/* THE SIFT-UP WITNESS — the eleven-node tree: the built heap of ten    */
/* plus Kiran 91 fresh at index 11. The amber path overdraws her ride   */
/* 11 → 5 → 2 with hop badges, the root note marks the refused         */
/* comparison (91 < 96), the right panel is the walk ledger with the   */
/* parent arithmetic, and the strip below reads the heap after.        */
/* ------------------------------------------------------------------ */
function ds62SiftUpSvg(): string {
  const W = 1000
  const H = 560
  const nodeW = 84
  const nodeH = 26

  const px = [315, 205, 425, 150, 260, 370, 480, 95, 205, 315, 425]
  const py = [128, 206, 206, 284, 284, 284, 284, 362, 362, 362, 362]
  const names = [
    'Indrayani 96', 'Bhaskar 87', 'Gauri 74', 'Divya 65', 'Jayant 26',
    'Farid 53', 'Chinmay 19', 'Harsh 31', 'Anaya 42', 'Esha 8', 'Kiran 91',
  ]

  const edge = (a: number, b: number, color: string, wdt: number, dash: string): string =>
    '<line x1="' + px[a] + '" y1="' + py[a] + '" x2="' + px[b] + '" y2="' + py[b] +
    '" stroke="' + color + '" stroke-width="' + wdt + '"' +
    (dash === '' ? '' : ' stroke-dasharray="' + dash + '"') + '/>'

  const node = (i: number, fill: string, stroke: string, txt: string, bold: boolean, swdt: number): string =>
    '<rect x="' + (px[i] - nodeW / 2) + '" y="' + (py[i] - nodeH / 2) + '" width="' + nodeW + '" height="' + nodeH +
    '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + swdt + '"/>' +
    '<text x="' + px[i] + '" y="' + (py[i] + 4) + '" text-anchor="middle" font-size="12" font-weight="' +
    (bold ? '700' : '400') + '" fill="' + txt + '">' + names[i] + '</text>'

  const idx = (i: number): string =>
    '<circle cx="' + (px[i] - 54) + '" cy="' + py[i] + '" r="10.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="' + (px[i] - 54) + '" y="' + (py[i] + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>'

  const badge = (cx: number, cy: number, num: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + num + '</text>'

  const pairs = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8], [4, 9], [4, 10],
  ]
  let edges = ''
  for (const p of pairs) edges += edge(p[0], p[1], '#64748b', 1.2, '')
  const walk = edge(4, 10, '#d97706', 2, '') + edge(1, 4, '#d97706', 2, '')

  let nodes = ''
  for (let i = 0; i < 11; i++) {
    if (i === 10) nodes += node(i, '#059669', '#059669', '#ffffff', true, 1.6)
    else if (i === 4) nodes += node(i, '#e2e8f0', '#d97706', '#1e293b', true, 2)
    else if (i === 1) nodes += node(i, '#e2e8f0', '#7c3aed', '#1e293b', true, 2)
    else if (i === 0) nodes += node(i, '#e2e8f0', '#2563eb', '#1e293b', true, 1.6)
    else nodes += node(i, '#e2e8f0', '#64748b', '#334155', false, 1.2)
  }
  let idxs = ''
  for (let i = 0; i < 11; i++) idxs += idx(i)

  /* the heap after the sift, in index order 1…11 */
  const afterNames = [
    'Indrayani 96', 'Kiran 91', 'Gauri 74', 'Divya 65', 'Bhaskar 87',
    'Farid 53', 'Chinmay 19', 'Harsh 31', 'Anaya 42', 'Esha 8', 'Jayant 26',
  ]
  const afterRoles = [
    'plain', 'kiran', 'plain', 'plain', 'bhaskar', 'plain', 'plain', 'plain', 'plain', 'plain', 'jayant',
  ]
  let strip = ''
  for (let k = 0; k < 11; k++) {
    const x = 28 + k * 84
    const role = afterRoles[k]
    const fill = role === 'kiran' ? '#059669' : '#e2e8f0'
    const stroke = role === 'kiran' ? '#059669' : role === 'bhaskar' ? '#7c3aed' : role === 'jayant' ? '#d97706' : '#94a3b8'
    const txt = role === 'kiran' ? '#ffffff' : '#1e293b'
    const bold = role !== 'plain'
    strip +=
      '<rect x="' + x + '" y="492" width="84" height="30" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (bold ? 2 : 1) + '"/>' +
      '<text x="' + (x + 42) + '" y="511.5" text-anchor="middle" font-size="12" font-weight="' + (bold ? '700' : '400') + '" fill="' + txt + '">' + afterNames[k] + '</text>' +
      '<text x="' + (x + 42) + '" y="546" text-anchor="middle" font-size="12" fill="#64748b">' + (k + 1) + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The sift-up witness: the eleven-passenger heap drawn as a tree with Kiran 91 freshly appended at index 11 under Jayant 26 at index 5; the amber path shows Kiran riding two hops — first swapping with Jayant 26 from index 11 to 5, then with Bhaskar 87 from index 5 to 2 — before the root comparison 91 under 96 stops her under Indrayani, with the walk ledger and the after-array of eleven cells beside the tree." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The sift-up witness — Kiran 91 books the 11:40 and rides two hops</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The morning heap of ten gains its eleventh passenger at index 11; the emergency rides 11 → 5 → 2 and stops under the root Indrayani 96.</text>' +
    '<text x="16" y="78" font-size="13" font-weight="700" fill="#1e293b">THE TREE AT THE ARRIVAL — n = 11 · height ⌊log₂ 11⌋ = 3</text>' +
    edges +
    walk +
    nodes +
    idxs +
    badge(362, 310, 1) +
    badge(204, 245, 2) +
    '<text x="368" y="124" font-size="12" font-weight="700" fill="#2563eb">the stop — 91 &lt; 96</text>' +
    '<text x="16" y="404" font-size="12.5" font-weight="700" fill="#d97706">hop 1 — Kiran 91 ↔ Jayant 26 · the fresh leaf beats her parent at ⌊11/2⌋ = 5</text>' +
    '<text x="16" y="424" font-size="12.5" font-weight="700" fill="#d97706">hop 2 — Kiran 91 ↔ Bhaskar 87 · the parent at ⌊5/2⌋ = 2 gives way</text>' +
    '<text x="16" y="444" font-size="12.5" font-weight="700" fill="#2563eb">the stop — Indrayani 96 at ⌊2/2⌋ = 1 holds · Kiran settles at index 2</text>' +
    '<rect x="580" y="66" width="404" height="286" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="596" y="92" font-size="13" font-weight="700" fill="#1e293b">THE WALK — 2 SWAPS, 1 STOP</text>' +
    '<circle cx="612" cy="126" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="612" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1</text>' +
    '<text x="632" y="130" font-size="12.5" font-weight="700" fill="#1e293b">Kiran 91 ↔ Jayant 26</text>' +
    '<text x="632" y="148" font-size="12" fill="#334155">⌊11/2⌋ = 5 · 91 &gt; 26 → swap · Jayant falls to 11</text>' +
    '<circle cx="612" cy="174" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="612" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">2</text>' +
    '<text x="632" y="178" font-size="12.5" font-weight="700" fill="#1e293b">Kiran 91 ↔ Bhaskar 87</text>' +
    '<text x="632" y="196" font-size="12" fill="#334155">⌊5/2⌋ = 2 · 91 &gt; 87 → swap · Bhaskar falls to 5</text>' +
    '<circle cx="612" cy="222" r="10.5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<text x="612" y="226.5" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">✓</text>' +
    '<text x="632" y="226" font-size="12.5" font-weight="700" fill="#1e293b">the stop — Indrayani 96 holds the root</text>' +
    '<text x="632" y="244" font-size="12" fill="#334155">⌊2/2⌋ = 1 · 91 &lt; 96 → no swap · Kiran stays at 2</text>' +
    '<line x1="596" y1="262" x2="968" y2="262" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="596" y="284" font-size="12.5" font-weight="700" fill="#1e293b">The insert’s bill: 2 swaps — of at most ⌊log₂ 11⌋ = 3 hops.</text>' +
    '<text x="596" y="304" font-size="12" fill="#334155">One parent comparison per level; no sibling is ever read.</text>' +
    '<text x="596" y="324" font-size="12" fill="#334155">Jayant 26 settles at index 11 · Bhaskar 87 at index 5.</text>' +
    '<text x="16" y="480" font-size="13" font-weight="700" fill="#1e293b">THE ARRAY AFTER THE SIFT — the heap of eleven, engine-verified:</text>' +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE BUILD-HEAP LEDGER PLATE — the scrambled arrival strip, the      */
/* five passes i = 5 … 1 with the children met, the larger child       */
/* chosen, the falling passenger’s path and the array after each       */
/* pass; amber chips count 1, 1, 1, 1 and 3 swaps, and the census       */
/* panel sums the 7-swap landing with the root read.                   */
/* ------------------------------------------------------------------ */
function ds62BuildLedgerSvg(): string {
  const W = 1000
  const H = 730

  const pill = (x: number, y: number, label: string, fill: string, txt: string, stroke: string): string => {
    const w = label.length * 6.4 + 18
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="20" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 14) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + txt + '">' + label + '</text>'
  }

  const start = [
    'Anaya 42', 'Bhaskar 87', 'Chinmay 19', 'Divya 65', 'Esha 8',
    'Farid 53', 'Gauri 74', 'Harsh 31', 'Indrayani 96', 'Jayant 26',
  ]
  let startStrip = ''
  for (let k = 0; k < 10; k++) {
    const x = 28 + k * 92
    startStrip +=
      '<rect x="' + x + '" y="88" width="92" height="30" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (x + 46) + '" y="107.5" text-anchor="middle" font-size="12" fill="#1e293b">' + start[k] + '</text>' +
      '<text x="' + (x + 46) + '" y="134" text-anchor="middle" font-size="12" fill="#64748b">' + (k + 1) + '</text>'
  }

  const rows = [
    {
      i: 'i = 5', who: 'Esha 8',
      line: 'the only child, Jayant 26 at index 10, outranks the seat — swap · Esha falls 5 → 10 and rests, a leaf',
      after: 'after · 42 · 87 · 19 · 65 · 26 · 53 · 74 · 31 · 96 · 8', chip: '1 swap',
    },
    {
      i: 'i = 4', who: 'Divya 65',
      line: 'children Harsh 31 at 8 and Indrayani 96 at 9 — the larger child wins · Divya falls 4 → 9, a leaf',
      after: 'after · 42 · 87 · 19 · 96 · 26 · 53 · 74 · 31 · 65 · 8', chip: '1 swap',
    },
    {
      i: 'i = 3', who: 'Chinmay 19',
      line: 'children Farid 53 at 6 and Gauri 74 at 7 — the larger child wins · Chinmay falls 3 → 7, a leaf',
      after: 'after · 42 · 87 · 74 · 96 · 26 · 53 · 19 · 31 · 65 · 8', chip: '1 swap',
    },
    {
      i: 'i = 2', who: 'Bhaskar 87',
      line: 'children Indrayani 96 at 4 and Jayant 26 at 5 — the larger wins · at 4 the children 31 and 65 sit under 87 · stop',
      after: 'after · 42 · 96 · 74 · 87 · 26 · 53 · 19 · 31 · 65 · 8', chip: '1 swap',
    },
    {
      i: 'i = 1', who: 'Anaya 42',
      line: 'children 96 at 2 and 74 at 3 → swap · 87 at 4 over 26 at 5 → swap · 65 at 9 over 31 at 8 → swap · Anaya falls 1 → 2 → 4 → 9',
      after: 'after · 96 · 87 · 74 · 65 · 26 · 53 · 19 · 31 · 42 · 8', chip: '3 swaps',
    },
  ]

  let ledger = ''
  for (let k = 0; k < 5; k++) {
    const y0 = 162 + k * 84
    const r = rows[k]
    const chipW = r.chip.length * 6.4 + 18
    const iw = r.i.length * 6.4 + 18
    ledger += pill(28, y0, r.i, '#2563eb', '#ffffff', '#2563eb')
    ledger += pill(28 + iw + 10, y0, r.who, '#e2e8f0', '#1e293b', '#64748b')
    ledger += '<text x="28" y="' + (y0 + 46) + '" font-size="12.5" fill="#1e293b">' + r.line + '</text>'
    ledger += '<text x="28" y="' + (y0 + 66) + '" font-size="12" fill="#64748b">' + r.after + '</text>'
    ledger +=
      '<rect x="' + (964 - chipW) + '" y="' + (y0 + 30) + '" width="' + chipW + '" height="20" rx="10" fill="#d97706"/>' +
      '<text x="' + (964 - chipW / 2) + '" y="' + (y0 + 44) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + r.chip + '</text>'
    if (k < 4) ledger += '<line x1="16" y1="' + (y0 + 76) + '" x2="984" y2="' + (y0 + 76) + '" stroke="#94a3b8" stroke-width="1"/>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The build-heap ledger: the scrambled ten-passenger arrival order repaired bottom-up, the loop walking the internal nodes from i = 5 down to i = 1 — Esha, Divya, Chinmay and Bhaskar each costing one swap and Anaya costing three — for a census of exactly seven swaps, with the landing heap named in the census panel." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The build-heap ledger — the scrambled morning repaired bottom-up</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The loop walks the internal nodes i = ⌊10/2⌋ = 5 down to 1; the leaf band 6…10 is skipped — every leaf is already a one-passenger heap.</text>' +
    '<text x="16" y="76" font-size="13" font-weight="700" fill="#1e293b">THE SCRAMBLED ARRIVAL — the morning list as the waitlist printed it</text>' +
    startStrip +
    ledger +
    '<rect x="16" y="596" width="968" height="112" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="622" font-size="13" font-weight="700" fill="#1e293b">THE CENSUS — 1 + 1 + 1 + 1 + 3 = 7 SWAPS · ⌊10/2⌋ = 5 PASSES · THE LEAF BAND 6…10 SKIPPED</text>' +
    '<text x="32" y="646" font-size="12" fill="#334155">each leaf is already a one-passenger heap — five passes the loop never pays</text>' +
    '<text x="32" y="668" font-size="12" fill="#334155">the landing heap — Indrayani 96 · Bhaskar 87 · Gauri 74 · Divya 65 · Jayant 26 · Farid 53 · Chinmay 19 · Harsh 31 · Anaya 42 · Esha 8</text>' +
    '<text x="32" y="690" font-size="12" font-weight="700" fill="#059669">the root reads in one probe — the morning’s most urgent passenger at index 1</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE EXTRACT WALK (solution figure) — the tree after the serve:      */
/* Jayant 26 promoted to the root, the amber sift-down path            */
/* 1 → 2 → 5 with hop badges, the stop above Esha 8, the vacated       */
/* berth 11 drawn dashed, the walk ledger with the chosen children     */
/* named, and the landing array below.                                  */
/* ------------------------------------------------------------------ */
function ds62ExtractSvg(): string {
  const W = 1000
  const H = 500
  const nodeW = 84
  const nodeH = 26

  const px = [315, 205, 425, 150, 260, 370, 480, 95, 205, 315]
  const py = [128, 206, 206, 284, 284, 284, 284, 362, 362, 362]
  const names = [
    'Jayant 26', 'Kiran 91', 'Gauri 74', 'Divya 65', 'Bhaskar 87',
    'Farid 53', 'Chinmay 19', 'Harsh 31', 'Anaya 42', 'Esha 8',
  ]

  const edge = (a: number, b: number, color: string, wdt: number, dash: string): string =>
    '<line x1="' + px[a] + '" y1="' + py[a] + '" x2="' + px[b] + '" y2="' + py[b] +
    '" stroke="' + color + '" stroke-width="' + wdt + '"' +
    (dash === '' ? '' : ' stroke-dasharray="' + dash + '"') + '/>'

  const node = (i: number, fill: string, stroke: string, txt: string, bold: boolean, swdt: number): string =>
    '<rect x="' + (px[i] - nodeW / 2) + '" y="' + (py[i] - nodeH / 2) + '" width="' + nodeW + '" height="' + nodeH +
    '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + swdt + '"/>' +
    '<text x="' + px[i] + '" y="' + (py[i] + 4) + '" text-anchor="middle" font-size="12" font-weight="' +
    (bold ? '700' : '400') + '" fill="' + txt + '">' + names[i] + '</text>'

  const idx = (i: number): string =>
    '<circle cx="' + (px[i] - 54) + '" cy="' + py[i] + '" r="10.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="' + (px[i] - 54) + '" y="' + (py[i] + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>'

  const badge = (cx: number, cy: number, num: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + num + '</text>'

  const pill = (x: number, y: number, label: string, fill: string): string => {
    const w = label.length * 6.4 + 18
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="20" rx="10" fill="' + fill + '"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 14) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
  }

  const pairs = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8], [4, 9],
  ]
  let edges = ''
  for (const p of pairs) edges += edge(p[0], p[1], '#64748b', 1.2, '')
  const walk = edge(0, 1, '#d97706', 2, '') + edge(1, 4, '#d97706', 2, '')

  let nodes = ''
  for (let i = 0; i < 10; i++) {
    if (i === 0) nodes += node(i, '#d97706', '#d97706', '#ffffff', true, 1.6)
    else if (i === 1) nodes += node(i, '#059669', '#059669', '#ffffff', true, 1.6)
    else if (i === 4) nodes += node(i, '#e2e8f0', '#7c3aed', '#1e293b', true, 2)
    else if (i === 9) nodes += node(i, '#e2e8f0', '#2563eb', '#1e293b', true, 1.6)
    else nodes += node(i, '#e2e8f0', '#64748b', '#334155', false, 1.2)
  }
  let idxs = ''
  for (let i = 0; i < 10; i++) idxs += idx(i)

  const afterNames = [
    'Kiran 91', 'Bhaskar 87', 'Gauri 74', 'Divya 65', 'Jayant 26',
    'Farid 53', 'Chinmay 19', 'Harsh 31', 'Anaya 42', 'Esha 8',
  ]
  let strip = ''
  for (let k = 0; k < 10; k++) {
    const x = 28 + k * 92
    const role = k === 0 ? 'kiran' : k === 4 ? 'jayant' : k === 1 ? 'bhaskar' : 'plain'
    const fill = role === 'kiran' ? '#059669' : '#e2e8f0'
    const stroke = role === 'kiran' ? '#059669' : role === 'jayant' ? '#d97706' : role === 'bhaskar' ? '#7c3aed' : '#94a3b8'
    const txt = role === 'kiran' ? '#ffffff' : '#1e293b'
    const bold = role !== 'plain'
    strip +=
      '<rect x="' + x + '" y="426" width="92" height="30" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (bold ? 2 : 1) + '"/>' +
      '<text x="' + (x + 46) + '" y="445.5" text-anchor="middle" font-size="12" font-weight="' + (bold ? '700' : '400') + '" fill="' + txt + '">' + afterNames[k] + '</text>' +
      '<text x="' + (x + 46) + '" y="480" text-anchor="middle" font-size="12" fill="#64748b">' + (k + 1) + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The extract-max walk: Indrayani 96 is served from the root, the last leaf Jayant 26 is promoted from index 11 into the root seat, and the sift-down takes two hops — Jayant swaps with the larger child Kiran 91 from index 1 to 2, then with the larger child Bhaskar 87 from index 2 to 5 — before stopping above his only child Esha 8, landing the heap with Kiran 91 at the root where Indrayani stood." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The extract walk — the root served, the last leaf promoted</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Serving Indrayani 96 empties the root; Jayant 26 rides 11 → 1 and sifts down exactly two hops before resting at index 5.</text>' +
    '<text x="16" y="78" font-size="13" font-weight="700" fill="#1e293b">THE TREE AFTER THE PROMOTION — n = 10 · Jayant 26 at the root, pending his sift</text>' +
    edges +
    walk +
    nodes +
    idxs +
    badge(234, 158, 1) +
    badge(204, 245, 2) +
    '<rect x="383" y="349" width="84" height="26" rx="5" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 3"/>' +
    '<text x="425" y="366.5" text-anchor="middle" font-size="12" fill="#94a3b8">11 — empty</text>' +
    '<text x="315" y="396" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">the stop — only child Esha 8 · 26 &gt; 8</text>' +
    '<rect x="580" y="66" width="404" height="304" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="596" y="92" font-size="13" font-weight="700" fill="#1e293b">THE WALK — THE SERVE, TWO HOPS, THE STOP</text>' +
    pill(596, 106, 'serve', '#2563eb') +
    '<text x="656" y="120" font-size="12.5" font-weight="700" fill="#1e293b">Indrayani 96 leaves the root — one read</text>' +
    '<text x="656" y="138" font-size="12" fill="#334155">the desk’s whole point: the most urgent first</text>' +
    pill(596, 152, 'promote', '#7c3aed') +
    '<text x="669" y="166" font-size="12.5" font-weight="700" fill="#1e293b">Jayant 26 rides 11 → 1</text>' +
    '<text x="669" y="184" font-size="12" fill="#334155">one write — the complete shape stays gap-free</text>' +
    '<circle cx="612" cy="208" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="612" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1</text>' +
    '<text x="632" y="212" font-size="12.5" font-weight="700" fill="#1e293b">hop 1 — Jayant 26 ↔ Kiran 91</text>' +
    '<text x="632" y="230" font-size="12" fill="#334155">children 91 and 74 — the larger wins · 1 → 2</text>' +
    '<circle cx="612" cy="252" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="612" y="256" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">2</text>' +
    '<text x="632" y="256" font-size="12.5" font-weight="700" fill="#1e293b">hop 2 — Jayant 26 ↔ Bhaskar 87</text>' +
    '<text x="632" y="274" font-size="12" fill="#334155">children 65 and 87 — the larger wins · 2 → 5</text>' +
    '<circle cx="612" cy="296" r="10.5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<text x="612" y="300.5" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">✓</text>' +
    '<text x="632" y="300" font-size="12.5" font-weight="700" fill="#1e293b">the stop — only child Esha 8 at 10</text>' +
    '<text x="632" y="318" font-size="12" fill="#334155">26 &gt; 8 → Jayant rests at index 5</text>' +
    '<line x1="596" y1="332" x2="968" y2="332" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="596" y="354" font-size="12.5" font-weight="700" fill="#1e293b">The bill: one read, 2 swaps — of at most ⌊log₂ 10⌋ = 3.</text>' +
    '<text x="16" y="414" font-size="13" font-weight="700" fill="#1e293b">THE HEAP AFTER THE EXTRACT — the pre-insert shape, Kiran at the root where Indrayani stood:</text>' +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE NAIVE-VS-BOTTOM PLATE (solution figure) — the same ten          */
/* arrivals two ways: LEFT the naive one-by-one insert path with       */
/* each arrival’s sift-up cost (0, 1, 0, 1, 0, 1, 1, 0, 3, 1 = 8);    */
/* RIGHT the bottom-up build’s five passes (1, 1, 1, 1, 3 = 7) with    */
/* the height census and the honest linear bound; the verdict strip    */
/* states the classes.                                                 */
/* ------------------------------------------------------------------ */
function ds62NaiveVsBottomSvg(): string {
  const W = 1000
  const H = 640

  const chip = (right: number, baseline: number, label: string): string => {
    const w = label.length * 6.4 + 14
    const hot = label !== '0'
    return '<rect x="' + (right - w) + '" y="' + (baseline - 13) + '" width="' + w + '" height="18" rx="9" fill="' +
      (hot ? '#d97706' : '#e2e8f0') + '" stroke="' + (hot ? '#d97706' : '#94a3b8') + '" stroke-width="1"/>' +
      '<text x="' + (right - w / 2) + '" y="' + (baseline + 1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' +
      (hot ? '#ffffff' : '#334155') + '">' + label + '</text>'
  }

  const naive = [
    ['1 · Anaya 42 — roots the empty heap', '0'],
    ['2 · Bhaskar 87 — over Anaya 42 · 2 → 1', '1'],
    ['3 · Chinmay 19 — under Bhaskar 87 at once', '0'],
    ['4 · Divya 65 — over Anaya 42 · 4 → 2', '1'],
    ['5 · Esha 8 — under Divya 65 at once', '0'],
    ['6 · Farid 53 — over Chinmay 19 · 6 → 3', '1'],
    ['7 · Gauri 74 — over Farid 53 · 7 → 3', '1'],
    ['8 · Harsh 31 — under Divya 65 at once', '0'],
    ['9 · Indrayani 96 — over Anaya, Divya, Bhaskar · 9 → 4 → 2 → 1', '3'],
    ['10 · Jayant 26 — over Esha 8 · 10 → 5', '1'],
  ]
  let left = ''
  for (let k = 0; k < 10; k++) {
    const y = 134 + k * 32
    left += '<text x="32" y="' + y + '" font-size="12" fill="#1e293b">' + naive[k][0] + '</text>' + chip(452, y, naive[k][1])
  }

  const passes = [
    ['i = 5 · Esha 8 falls 5 → 10', '1'],
    ['i = 4 · Divya 65 falls 4 → 9', '1'],
    ['i = 3 · Chinmay 19 falls 3 → 7', '1'],
    ['i = 2 · Bhaskar 87 falls 2 → 4', '1'],
    ['i = 1 · Anaya 42 falls 1 → 2 → 4 → 9', '3'],
  ]
  let right = ''
  for (let k = 0; k < 5; k++) {
    const y = 134 + k * 40
    right += '<text x="532" y="' + y + '" font-size="12" fill="#1e293b">' + passes[k][0] + '</text>' + chip(952, y, passes[k][1])
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Two builds of the same ten-passenger list: on the left the naive one-by-one insert path with each arrival’s sift-up cost — zero, one, zero, one, zero, one, one, zero, three and one, eight swaps in all; on the right the bottom-up build’s five passes — one, one, one, one and three swaps, seven in all — with the height census showing why the build stays linear: half the tree is leaves and never enters the loop." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">Two builds of one morning — the naive insert path against the bottom-up repair</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The same ten arrivals, two disciplines: the one-by-one path spends 8 swaps; the bottom-up loop spends 7 — and the classes part wider than the counts.</text>' +
    '<rect x="16" y="66" width="468" height="444" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="32" y="92" font-size="13" font-weight="700" fill="#1e293b">THE NAIVE PATH — INSERT ONE BY ONE</text>' +
    '<text x="32" y="110" font-size="12" fill="#64748b">each arrival sifts up through the heap-so-far · 8 swaps in all</text>' +
    left +
    '<text x="32" y="466" font-size="12.5" font-weight="700" fill="#1e293b">the census — 0 + 1 + 0 + 1 + 0 + 1 + 1 + 0 + 3 + 1 = 8 swaps</text>' +
    '<text x="32" y="486" font-size="12" fill="#64748b">every arrival pays the height it meets — O(n log n) worst case</text>' +
    '<rect x="516" y="66" width="468" height="444" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="532" y="92" font-size="13" font-weight="700" fill="#1e293b">THE BOTTOM-UP REPAIR — i = 5 … 1</text>' +
    '<text x="532" y="110" font-size="12" fill="#64748b">the leaf band 6…10 never enters the loop · 7 swaps in all</text>' +
    right +
    '<rect x="532" y="320" width="436" height="152" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="548" y="344" font-size="12.5" font-weight="700" fill="#1e293b">THE HEIGHT CENSUS — why the loop is cheap</text>' +
    '<text x="548" y="366" font-size="12" fill="#334155">height 0: the five leaves, indices 6…10 — never processed</text>' +
    '<text x="548" y="388" font-size="12" fill="#334155">height 1: indices 3, 4, 5 · height 2: index 2 · height 3: the root</text>' +
    '<text x="548" y="410" font-size="12" fill="#334155">the budget: 3 · 1 + 1 · 2 + 1 · 3 = 8 — the walk spent 7</text>' +
    '<text x="548" y="432" font-size="12" fill="#334155">at most ⌈n/2ᵏ⁺¹⌉ nodes stand at height k — half the tree is leaves</text>' +
    '<text x="548" y="458" font-size="12" font-weight="700" fill="#2563eb">Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n) — the honest linear bound</text>' +
    '<rect x="16" y="530" width="968" height="84" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="554" font-size="13" font-weight="700" fill="#1e293b">THE VERDICT — ON TEN PASSENGERS: 8 AGAINST 7 · AND THE GAP GROWS WITH n</text>' +
    '<text x="32" y="578" font-size="12" fill="#334155">the naive path bills every arrival the height it meets; the build bills each node only its own height</text>' +
    '<text x="32" y="600" font-size="12" fill="#334155">most nodes stand low, so most sifts are short — O(n) against O(n log n), the gap the census widens</text>' +
    '</svg>'
  )
}

export const blocks62a: Block[] = [
  { kind: 'heading', text: 'The repair pair — one seat breaks, one small walk heals it' },

  {
    kind: 'para',
    text: 'Lesson 6.1 left us with a structure and a suspicion. First, the structure. The Amba Valley Railway’s monsoon waitlist sits in an array. The array looks like a complete binary tree. Every parent holds a priority score at least as high as both children. That rule is the **max-heap property**. So the most urgent passenger of the morning sits at index 1. One read finds her. That is the whole prize of the heap shape. Now the suspicion. A waiting list is a living thing, not a museum exhibit. Passengers arrive without warning. The desk must serve the front of the queue over and over. And every arrival, and every serve, is a small act of vandalism against the heap property. This lesson is the repair manual. It names the two walks that restore the property after each operation. One walk goes up. One walk goes down. Then it asks the deeper question the desk really faces each morning: how do you build a heap from a scrambled arrival list in the first place?',
  },

  {
    kind: 'para',
    text: 'The two repairs are mirror images of each other. Each one is a walk along a single path. Picture a fresh passenger joining the end of the array. She takes cell n + 1, the next free berth. Now the property can break in exactly one place. The new leaf may outrank her parent at ⌊i/2⌋. The **sift up** is the repair for that. Here is the whole trick. Compare the fresh leaf with her parent. While the child outranks the parent, swap the pair. Then step up one level. Compare, swap, step up. That is the whole dance. The walk ends at the first parent that holds. Or it ends at the root.',
  },

  {
    kind: 'para',
    text: 'The mirror repair works the other way: downward. A serve empties the root. The last leaf is promoted into the vacant seat. Now the property can break in exactly one place again. The promoted passenger may be outranked by a child. The **sift down** is the repair for that. Compare the walker with the larger of its two children at 2i and 2i + 1. While a child outranks the walker, swap the pair and step down one level. Both walks touch one root-to-leaf path, and nothing else. Both are capped by the height law of lesson 5.2. A walk is at most ⌊log₂ n⌋ levels long. On the ten-passenger list, that is 3. Three levels, so at most three swaps. The tree is short, so every repair is short.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'sift up', def: 'The insert’s repair. A fresh leaf at index i is compared with its parent at ⌊i/2⌋. While it outranks that parent, it is swapped upward. One comparison per level, and at most one swap per level.' },
      { term: 'sift down', def: 'The extract’s repair. A walker at index i is compared with the larger of its children at 2i and 2i + 1. While that child outranks it, the walker is swapped downward. The walk ends at a seat no child disputes.' },
      { term: 'the chosen child', def: 'The larger of the walker’s two children. Only this child’s promotion keeps the sibling edge lawful, as well as the parent edge. In this lesson’s walk, that is Kiran first, then Bhaskar.' },
      { term: 'the promotion', def: 'The extract’s first move. The array’s last passenger moves into the vacated root seat. One write — and the complete shape stays gap-free.' },
      { term: 'extract-max', def: 'The serve. Read the root, remove it, promote the last leaf into the root, then sift down. The most urgent passenger comes back at logarithmic cost.' },
      { term: 'build-heap', def: 'The morning repair. Heapify a scrambled array by sifting each internal node down. The loop walks i from ⌊n/2⌋ to 1. Linear time — this lesson’s last section proves it.' },
      { term: 'heapify', def: 'The register’s name for a sift-down pass over one node — “heapify the subtree at i”. It is also used loosely for the whole build.' },
      { term: 'swap ledger', def: 'This lesson’s bookkeeping. One table row per hop, naming the two passengers swapped, the index arithmetic and the verdict. The walk, made auditable.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The sift discipline — repair along one path',
    text: 'An operation on a heap may break the heap property at exactly one seat: the insert at the fresh leaf, the extract at the promoted root. The repair is therefore local — a sequence of swaps along the single path from the broken seat toward the root (sift up) or toward the leaves (sift down). Nothing outside that path is read, and nothing outside it changes. In five-year-old words: the heap broke in one spot, so you fix it along one path. You never read anything else. You never move anything else. The heap breaks small, so the repair stays small. This locality is the heap’s whole economy. A structure that can break at one seat is repaired along one path of length at most ⌊log₂ n⌋. That is why every verb the desk performs on a heap prices at O(log n).',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Sift up — direction: toward the root. Comparison: the fresh leaf against its parent at ⌊i/2⌋. Swap condition: the child outranks the parent. Stop: the first parent that holds, or the root itself.',
      'Sift down — direction: toward the leaves. Comparison: the walker against the larger of its children at 2i and 2i + 1. Swap condition: the chosen child outranks the walker. Stop: a seat no child outranks, or a seat with no children at all.',
      'The shared cap — both walks stay on one root-to-leaf path, and a complete tree of n nodes is only ⌊log₂ n⌋ levels tall: 3 on the ten-passenger list, so no sift of this lesson can run longer than three swaps.',
      'The shared price — one comparison per level met (two for the sift down, which must first rank the children against each other), at most one swap per level: O(log n) either way.',
    ],
  },

  {
    kind: 'para',
    text: 'The world gives the walks their passengers. The monsoon morning list holds ten waitlisted passengers. Each one carries a priority score. The higher the score, the more urgent the passenger. The scores are small numbers, but they decide everything at this desk. The desk’s heap stands as the bottom-up build of section four left it, engine-verified as a max-heap: [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. How was that heap built from the scrambled arrival list? Why does the build cost what it costs? That is this lesson’s third act. For now, it is simply the desk’s morning state. Into that state walks an emergency. Kiran, score 91, is a medical case. The valley doctor has flagged her for the 11:40 service. Her booking’s urgency outranks almost the whole list at once. The desk appends her. The heap must absorb her. The sift-up witness is the story of that absorption.',
  },

  { kind: 'heading', text: 'The sift-up witness — Kiran books the 11:40' },

  {
    kind: 'para',
    text: 'The append is deliberately dull. Its dullness is the point. The heap holds ten passengers in cells 1 through 10. So the next free berth is cell 11. The array grows by one write at its tail. That is the one place an array accepts a new element without moving anything else. The complete shape survives by construction. Cell 11 is the right child of cell 5. It is the last berth of the bottom level, filled strictly left to right — exactly as the complete-tree law of chapter 5 demands. The leaf band widens with it. Lesson 6.1’s law put the leaves at ⌊n/2⌋ + 1 … n. With n = 11, that is 6…11. Kiran enters as a leaf — the freshest of six. Her parent computes in one step: ⌊11/2⌋ = 5. That seat holds Jayant 26. A 91 sitting under a 26. You can already feel the swap coming. The heap property is now broken in exactly one place — if it is broken at all. And the walk to repair it begins before the clerk’s hand leaves the keyboard.',
  },

  {
    kind: 'para',
    text: 'The walk is two comparisons long. Each one is a parent against a child. First: Kiran 91 against Jayant 26 at index 5. The child outranks the parent — 91 > 26 — so the pair swaps. Kiran rises to index 5. Jayant falls to index 11, taking the fresh leaf’s own berth. Second: her new parent computes as ⌊5/2⌋ = 2. That seat holds Bhaskar 87. Again the child outranks the parent — 91 > 87 — so the pair swaps. Kiran rises to index 2, beside Gauri 74 at index 3. Bhaskar falls to index 5. Third: the parent of 2 is ⌊2/2⌋ = 1 — the root, where Indrayani 96 sits. And 91 < 96. The comparison fails. The walk stops. Kiran settles one seat under the root. Two swaps, three comparisons — and the heap of eleven reads [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26]. Every seat now passes the parent test.',
  },

  {
    kind: 'table',
    caption: 'The insert ledger — Kiran 91’s sift up, hop by hop. Every row names the parent seat, the comparison that decided it, and the swap that followed; the walk ends at the first parent the emergency could not outrank.',
    head: ['Hop', 'The parent at ⌊i/2⌋', 'The comparison', 'The swap', 'Kiran after'],
    rows: [
      ['the append', 'index 11 — the fresh berth', '91 seated under Jayant 26 at 5', 'none yet — the append itself', 'a leaf at index 11'],
      ['1', 'Jayant 26 at ⌊11/2⌋ = 5', '91 > 26 — the child outranks', 'Kiran 91 ↔ Jayant 26', 'index 5 · Jayant falls to 11'],
      ['2', 'Bhaskar 87 at ⌊5/2⌋ = 2', '91 > 87 — still outranks', 'Kiran 91 ↔ Bhaskar 87', 'index 2 · Bhaskar falls to 5'],
      ['the stop', 'Indrayani 96 at ⌊2/2⌋ = 1', '91 < 96 — the parent holds', 'none — the walk ends', 'index 2, beside Gauri 74 at 3, under the root'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 1. Kiran’s emergency rides two hops',
    steps: [
      'Take the built heap as the morning left it — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Now take the medical call too: Kiran, score 91, booked for the 11:40.',
      'So, the append. The heap holds ten. Kiran takes cell 11, the next free berth. n becomes 11. The leaf band widens to 6…11. And her parent computes as ⌊11/2⌋ = 5 — the seat Jayant 26 holds. A big score under a small one — the walk will fix that.',
      'Now, the first comparison. 91 > 26, so the pair swaps. Kiran rises to index 5. Jayant falls to index 11 — the fresh leaf’s own berth.',
      'Check the second. The parent of 5 is ⌊5/2⌋ = 2 — the seat Bhaskar 87 holds. And 91 > 87, so swap again. Kiran rises to index 2. Bhaskar falls to index 5. Then the parent of 2 is ⌊2/2⌋ = 1, the root Indrayani 96. And 91 < 96: the walk stops.',
      'Hence the landing: [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26] — two swaps of a possible ⌊log₂ 11⌋ = 3. And the property holds at every seat touched. Kiran 91 sits above Divya 65 and Bhaskar 87. Bhaskar 87 sits above Esha 8 and Jayant 26. Indrayani 96 sits above Kiran 91 and Gauri 74.',
    ],
    answer: 'Two swaps — over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2) — and the stop under Indrayani 96 at the root: the heap of eleven reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26].',
  },

  {
    kind: 'figure',
    caption: 'Kiran 91’s insert witnessed on the tree: the emergency appends at index 11 under Jayant 26, and the amber path walks her two hops — hop 1 swapping Kiran 91 with Jayant 26 from index 11 to 5, hop 2 swapping Kiran 91 with Bhaskar 87 from index 5 to 2 — before the refused third comparison, 91 < 96, settles her at index 2 under the root Indrayani 96. The ledger names each swapped pair with its parent arithmetic, and the strip below reads the heap of eleven after the sift.',
    svg: ds62SiftUpSvg(),
  },

  {
    kind: 'para',
    text: 'Read the two panels against each other. They hold one event in two notations. Every node of the tree carries its array index on a small disc. Kiran enters at 11. Nothing else in the tree moves. The amber path is the index arithmetic made visible. 11 to 5 is “parent of 11”. 5 to 2 is “parent of 5”. And the blue note at the root marks the comparison the root won. The strip below reads the same heap in array notation. Kiran 91 at index 2. Bhaskar 87 displaced to index 5. Jayant 26 fallen to index 11. The tree and the array are one structure wearing two coats. A swap in one is a swap in the other. Every register trace will demand this discipline. The examiner may hand you either coat, and ask you to read the other.',
  },

  {
    kind: 'algorithm',
    title: 'SIFT-UP — the fresh leaf against its parent',
    lines: [
      { code: 'SIFT-UP(A, i)', note: 'the fresh passenger sits at index i — usually n, the cell just appended' },
      { code: '  while i > 1 and A[i].score > A[⌊i/2⌋].score', note: 'a parent exists, and the child outranks it' },
      { code: '    swap A[i] ↔ A[⌊i/2⌋]', note: 'the emergency rises one level — one swap' },
      { code: '    i ← ⌊i/2⌋', note: 'the walker follows the passenger upward' },
    ],
    note: 'Kiran 91’s insert: 91 > 26 swaps her over Jayant (11 → 5), 91 > 87 over Bhaskar (5 → 2), and 91 < 96 at the root ends the walk — 2 swaps, of at most ⌊log₂ 11⌋ = 3.',
  },

  {
    kind: 'para',
    text: 'The cost accounting is short, because the path is short. Kiran’s walk made two swaps and three comparisons. That is one comparison per level met, including the one that refused. And the height law caps the whole bill. A complete tree of eleven passengers stands ⌊log₂ 11⌋ = 3 levels tall. So no sift-up on this heap can exceed three swaps. Kiran paid two of the three. The worst case is the fresh maximum. Suppose the morning’s emergency had scored above Indrayani’s 96. The same walk would have continued past the root comparison. The newcomer would sit at index 1 after three swaps. In general, the insert costs at most ⌊log₂ n⌋ swaps — O(log n). And that is the whole reason the heap can absorb a booking without re-sorting anything. The repair is priced by the height. And the height is priced by the logarithm.',
  },

  {
    kind: 'formula',
    name: 'The insert’s price',
    latex: '\\text{sift-up swaps} \\le \\lfloor \\log_2 n \\rfloor = O(\\log n)',
    note: 'One parent comparison per level. At most one swap per level. Kiran’s insert paid 2 swaps of a possible ⌊log₂ 11⌋ = 3. And a fresh maximum would have paid all 3, riding to the root.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'No sibling is ever compared',
    text: 'Kiran’s walk never once looked at Gauri 74. Yet the two end the morning side by side, at indices 2 and 3. This is not an omission. It is the law. The heap property is vertical — parent against child. Two siblings impose no obligation on each other whatsoever. A trace that “fixes” a sibling pair has misunderstood the structure. And a candidate who compares Kiran with Gauri, before comparing her with Bhaskar, has invented a horizontal heap property. That property does not exist. The register’s heapify traces test exactly this. Every comparison in a lawful sift is between a seat and its parent. Or it is between two children, for the purpose of choosing the larger. Never a sibling pair compared to repair each other.',
  },

  {
    kind: 'para',
    text: 'So the insert is priced, witnessed and closed. One append. Two swaps. Three comparisons. And the property holds everywhere. Read the touched chain, and it says 96 over 91, 91 over 87 and 65, 87 over 8 and 26. But the desk’s day runs in both directions. The more surprising walk is the other one. Ready? Let us serve the root. Serving the root removes the most urgent passenger. That is the heap’s entire purpose. And the repair that follows promotes the least prepared passenger in the structure into its most demanding seat. The next section watches that promotion. And it watches the two swaps that tame it.',
  },
]

/* Seat 6.2 — “Sift Up, Sift Down, Build-Heap”. Part B: the MIDDLE third —
   the extract-max witness (pin B04/B04a: Indrayani 96 served, Jayant 26
   promoted 11 → 1, sifted down with Kiran 91 (1 → 2) then Bhaskar 87
   (2 → 5), landing the pre-insert shape with Kiran at the root) and the
   build-heap witness (pin B01/B02: the scrambled arrival order heapified
   i = ⌊10/2⌋ = 5 down to 1, exactly 7 swaps, per-pass costs 1, 1, 1, 1
   and 3, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]) — the extract
   ledger and build ledger as tables, the SIFT-DOWN and BUILD-HEAP
   pseudocode, and the build-ledger body figure. */

export const blocks62b: Block[] = [
  { kind: 'heading', text: 'The extract-max witness — the root is served, the last leaf is promoted' },

  {
    kind: 'para',
    text: 'The serve is the point of the whole structure. Think back to chapter 4. That reservation desk kept a priority waitlist. To serve it, the clerk scanned all ten candidates for the highest score. That is an O(n) walk per serve. This chapter explicitly promised to retire it. The next lesson collects that debt in full. The heap replaces the scan with a single read. The most urgent passenger is always at index 1. Why? The heap property forces the maximum to the root. The root always holds the winner. That is the desk’s dream come true. But a serve is not only a read. It empties the root seat. And an empty cell in the middle of the array is a wound. Every kinship computation — parent ⌊i/2⌋, children 2i and 2i + 1 — presumes the tree occupies cells 1 through n with no gaps. That is the doorstep law lesson 5.2 laid down, and lesson 6.1 kept. So the extract-max repairs in two moves. First, read the root, Indrayani 96, and hand her the 11:40. Then close the wound with one write.',
  },

  {
    kind: 'para',
    text: 'The passenger moved by that write is Jayant 26 — the last leaf, at index 11. The choice is forced by the shape, not by his score. Promote anyone else, and the array gaps somewhere in its middle. That breaks the address arithmetic. Promote the last leaf, and the array simply shrinks by one. Cells 1 through 10 stay occupied — complete and gap-free, with n = 10 and the height still ⌊log₂ 10⌋ = 3. But the write is a demotion in disguise. Jayant held the newest leaf of the eleven-passenger heap. That was the quietest seat in the structure — a child of index 5, with nothing below him. Now he wakes up in the root seat. That is the most demanding chair the railway owns. The whole list sits beneath him. And he has a score of 26 to defend it. The heap property is now broken in exactly one place. Everyone can see where: at the root. The quietest passenger now sits in the loudest chair. What follows is the walk that repairs it.',
  },

  {
    kind: 'para',
    text: 'The sift down chooses its swaps by a stricter rule than the sift up. The rule has a name: the **chosen child**. At each seat, the walker meets his children at 2i and 2i + 1. The question is not merely “does a child outrank me?” The question is “which child outranks me most?” Only the larger of the two children may be swapped in. The reason is the sibling edge. Promoting the larger child settles the parent edge and the sibling edge in one move. The promoted child outranks its sibling, as well as the walker. Promoting the smaller child can leave the sibling above the new parent. That would be a violation planted by the repair itself.',
  },

  {
    kind: 'para',
    text: 'So Jayant walks. At index 1, the children are Kiran 91 at 2 and Gauri 74 at 3. The chosen child is Kiran 91. She outranks 26, and the pair swaps. Kiran takes the root. Jayant falls to index 2. At index 2, the children are Divya 65 at 4 and Bhaskar 87 at 5. The chosen child is Bhaskar 87. He outranks 26, and the pair swaps. Bhaskar rises to index 2. Jayant falls to index 5. At index 5, the only child is Esha 8 at index 10. The right-hand berth 11 no longer exists, because n = 10. And 26 > 8. No child outranks the walker. The walk stops. His fall is over. Two swaps — and Jayant rests at index 5, a parent at last.',
  },

  {
    kind: 'table',
    caption: 'The extract ledger — Jayant 26’s walk, hop by hop. Each row names the children the walker met, the chosen child that outranked him, and the swap that followed; the walk ends at the first seat no child disputes.',
    head: ['Hop', 'Jayant at', 'The children present', 'The chosen child', 'The swap', 'Jayant after'],
    rows: [
      ['the serve', 'the root — index 1', '—', '—', 'Indrayani 96 leaves, one read', 'the seat empties'],
      ['the promotion', 'index 11 — the last leaf', '—', '—', 'Jayant 26 moves 11 → 1, one write', 'the root, pending his sift'],
      ['1', 'index 1', 'Kiran 91 at 2 · Gauri 74 at 3', 'Kiran 91 — the larger child', 'Jayant 26 ↔ Kiran 91', 'index 2 · Kiran takes the root'],
      ['2', 'index 2', 'Divya 65 at 4 · Bhaskar 87 at 5', 'Bhaskar 87 — the larger child', 'Jayant 26 ↔ Bhaskar 87', 'index 5 · Bhaskar rises to 2'],
      ['the stop', 'index 5', 'Esha 8 at 10 — the only child', 'none needed — 26 > 8', 'no swap — the walk ends', 'index 5, beside Farid 53 at 6'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Jayant’s promotion and two falls',
    steps: [
      'Take the heap of eleven as the insert left it — [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26]. Now serve the root. Indrayani 96 leaves in one read. The seat at index 1 stands empty.',
      'So, the promotion. The last leaf, Jayant 26 at index 11, moves into the root seat — one write. The array reads [26, 91, 74, 65, 87, 53, 19, 31, 42, 8] with n = 10. Complete. Gap-free. And unlawful at exactly one seat — the root.',
      'Now, hop 1. The children at 2 · 1 = 2 and 2 · 1 + 1 = 3 are Kiran 91 and Gauri 74. The chosen child is Kiran 91, since 91 outranks both 26 and 74. The swap seats Kiran at the root. With Indrayani gone, 91 is now the top score present. Jayant falls to index 2.',
      'Check hop 2. The children at 2 · 2 = 4 and 2 · 2 + 1 = 5 are Divya 65 and Bhaskar 87. The chosen child is Bhaskar 87. The swap seats Bhaskar at index 2. Jayant falls to index 5.',
      'Hence the stop and the landing. At index 5 the only child is Esha 8 at 2 · 5 = 10. The seat 11 is gone with n = 10. And 26 > 8 ends the walk. The heap reads [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8].',
    ],
    answer: 'One read, one promotion, two swaps — with Kiran 91 (1 → 2), then with Bhaskar 87 (2 → 5) — and Jayant rests at index 5: the pre-insert shape with Kiran at the root where Indrayani stood.',
  },

  {
    kind: 'algorithm',
    title: 'SIFT-DOWN — the promoted passenger against the larger child',
    lines: [
      { code: 'SIFT-DOWN(A, i, n)', note: 'the walker sits at index i of an n-passenger heap' },
      { code: '  loop', note: 'each round repairs one seat' },
      { code: '    L ← 2i · R ← 2i + 1 · largest ← i', note: 'the children’s cells — parent ⌊i/2⌋, children 2i and 2i + 1' },
      { code: '    if L ≤ n and A[L].score > A[largest].score then largest ← L', note: 'the left child, if present, outbids the seat' },
      { code: '    if R ≤ n and A[R].score > A[largest].score then largest ← R', note: 'the right child outbids the winner so far — the chosen child is the larger' },
      { code: '    if largest = i then return', note: 'both children sit under the walker — the heap is repaired' },
      { code: '    swap A[i] ↔ A[largest]', note: 'the chosen child rises one level' },
      { code: '    i ← largest', note: 'the walker follows the falling passenger down' },
    ],
    note: 'Jayant 26’s walk: at index 1 the children Kiran 91 and Gauri 74 choose Kiran — swap; at index 2 the children Divya 65 and Bhaskar 87 choose Bhaskar — swap; at index 5 the only child Esha 8 sits under 26, and the loop returns after 2 swaps of a possible ⌊log₂ 10⌋ = 3.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Why the larger child — the trap the rule exists to close',
    text: 'Suppose hop 1 had promoted the smaller child instead. Gauri 74 rises to the root. Kiran 91 stays at index 2. Now the parent edge the swap meant to repair — root against index 2 — reads 74 against 91. A parent smaller than its child. The repair itself planted the violation it was called out to fix. Promoting the larger child is not a preference. It is a necessity. Half a fix is not a fix here. The chosen child must dominate both the walker and its sibling. Otherwise the sibling edge breaks the moment the swap lands. The register’s standing trap is exactly this. One option swaps with “either child”. Another swaps with the left child by habit. Only the larger child’s promotion keeps every touched edge lawful.',
  },

  {
    kind: 'para',
    text: 'Now read the landing array slowly. It is quietly perfect: [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Set it beside the heap as the morning build left it — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. The two agree, seat for seat, except at the root. Kiran 91 stands exactly where Indrayani 96 stood. The extract has returned the pre-insert shape. That is a lovely surprise, and it is not an accident. The round trip makes sense as bookkeeping. The serve removed Indrayani. And the two sift-down swaps re-seated precisely the passengers the two sift-up swaps had moved. Kiran, from index 2 to the root. Bhaskar, from 5 back to 2. Jayant, from 11 back to 5. An insert followed by a serve is a net change of one passenger. It is paid for in four swaps — two up, two down. And the structure ends where it began: minus the passenger served, plus the passenger booked.',
  },

  {
    kind: 'formula',
    name: 'The extract’s price',
    latex: '\\text{sift-down swaps} \\le \\lfloor \\log_2 n \\rfloor = O(\\log n)',
    note: 'Two comparisons per level — child against child, then winner against the walker. At most one swap per level. Jayant’s walk paid 2 swaps of a possible ⌊log₂ 10⌋ = 3, stopping one level early above Esha 8.',
  },

  { kind: 'heading', text: 'The build-heap witness — the scrambled morning repaired bottom-up' },

  {
    kind: 'para',
    text: 'The morning did not start with a heap. The waitlist printed the ten passengers in arrival order — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26]. That sequence has no heap discipline in it at all. Seat the list in the array, and the implied tree already breaks the property at its very first comparison. Anaya’s 42 sits at the root, with Bhaskar’s 87 below her. Two builds suggest themselves. The naive one inserts the passengers one by one. Each one sifts up as it lands. That is the discipline of this lesson’s first section, applied ten times. On this list it costs 8 sift-up swaps. The bottom-up one — the one this section walks — starts from a different observation. The array already is a complete tree. And most of it is already lawful. Most of the morning’s work is already done for free.',
  },

  {
    kind: 'para',
    text: 'The observation is lesson 6.1’s leaf band. The leaves sit at indices ⌊n/2⌋ + 1 through n. On the ten-list, that is 6…10. And a leaf cannot violate the heap property. Why? It has no children to wrong. Every leaf is already a perfect one-passenger heap. One passenger alone cannot break any promise. So the repair only needs to visit the internal nodes. Those are indices 1 through ⌊n/2⌋ = 5. And the order that makes the repair work is bottom-up: i runs from 5 down to 1.',
  },

  {
    kind: 'para',
    text: 'The reason for that order is the loop’s invariant. An invariant is a promise that stays true while the loop runs. Here is this one. When the walk reaches node i, both of its subtrees have already been heapified. The nodes below were repaired on earlier passes. So the sift-down at i meets exactly the situation it was built for: two lawful heaps under one possibly-unlawful root. Now run the loop the other way, from the top down. The invariant dies. A sift at the root descends into still-scrambled subtrees. It repairs nothing the later passes will not break again. The build walks i = 5, 4, 3, 2, 1. And the whole repair costs seven swaps.',
  },

  {
    kind: 'table',
    caption: 'The build ledger — the five passes of BUILD-HEAP on the scrambled morning list, each with the children met, the larger child chosen and the array after the pass. Four passes cost one swap; the root’s pass cost three; the census is 7.',
    head: ['The pass', 'The node sifted', 'The walk down', 'Swaps', 'The array after'],
    rows: [
      ['i = 5', 'Esha 8', 'only child Jayant 26 at 10 outranks the seat → swap · at 10, a leaf', '1', '42 · 87 · 19 · 65 · 26 · 53 · 74 · 31 · 96 · 8'],
      ['i = 4', 'Divya 65', 'children Harsh 31 at 8, Indrayani 96 at 9 — the larger wins → swap · at 9, a leaf', '1', '42 · 87 · 19 · 96 · 26 · 53 · 74 · 31 · 65 · 8'],
      ['i = 3', 'Chinmay 19', 'children Farid 53 at 6, Gauri 74 at 7 — the larger wins → swap · at 7, a leaf', '1', '42 · 87 · 74 · 96 · 26 · 53 · 19 · 31 · 65 · 8'],
      ['i = 2', 'Bhaskar 87', 'children Indrayani 96 at 4, Jayant 26 at 5 — the larger wins → swap · at 4, the children 31 and 65 sit under 87 → stop', '1', '42 · 96 · 74 · 87 · 26 · 53 · 19 · 31 · 65 · 8'],
      ['i = 1', 'Anaya 42', '96 at 2 → swap · 87 at 4 over 26 at 5 → swap · 65 at 9 over 31 at 8 → swap · at 9, a leaf', '3', '96 · 87 · 74 · 65 · 26 · 53 · 19 · 31 · 42 · 8'],
      ['the census', '—', '—', '7', 'the heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 3. The scrambled morning, repaired in five passes',
    steps: [
      'Take the arrival array as printed — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26]. Start the loop at the last internal node, i = ⌊10/2⌋ = 5. That is Esha 8’s seat. Its only child is Jayant 26 at index 10.',
      'So, i = 5 — Esha 8. The child Jayant 26 outranks the seat. One swap. Esha falls 5 → 10 to rest as a leaf. The array reads 42 · 87 · 19 · 65 · 26 · 53 · 74 · 31 · 96 · 8.',
      'Now, i = 4 — Divya 65. The children are Harsh 31 at 8 and Indrayani 96 at 9. The chosen child is Indrayani 96. One swap. Divya falls 4 → 9. Then i = 3 — Chinmay 19. The children are Farid 53 at 6 and Gauri 74 at 7. The chosen child is Gauri 74. One swap. Chinmay falls 3 → 7.',
      'Check i = 2 — Bhaskar 87. The children are Indrayani 96 at 4 and Jayant 26 at 5. The chosen child is 96. One swap. Bhaskar falls 2 → 4. There the children Harsh 31 and Divya 65 both sit under him, so his walk stops one level short.',
      'Hence the last pass, i = 1 — Anaya 42. The chosen child 96 at index 2 swaps her down to 2. The chosen child 87 at index 4 swaps her down to 4. The chosen child 65 at index 9 swaps her down to 9, a leaf. That is three swaps — the longest walk of the morning. And the build closes at exactly 7, landing [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8].',
    ],
    answer: 'Five passes — 1, 1, 1, 1 and 3 swaps, seven in all: Esha, Divya, Chinmay and Bhaskar fall one level each, Anaya falls three, and the scrambled morning lands the heap with Indrayani 96 at the root.',
  },

  {
    kind: 'figure',
    caption: 'The build-heap ledger: the scrambled arrival list at the top, then the five bottom-up passes i = 5 through i = 1 — each naming the children met, the larger child chosen, the falling passenger’s path and the array after the pass. The amber chips count 1, 1, 1, 1 and 3 swaps, and the census panel sums them to exactly 7, landing the heap with Indrayani 96 at the root.',
    svg: ds62BuildLedgerSvg(),
  },

  {
    kind: 'para',
    text: 'The ledger rewards a second reading. Its shape is the whole point of the section after this one. Four of the five passes cost one swap and stopped. Bhaskar’s pass at i = 2 even stopped a level early. Both of his new children sat under him once Indrayani rose. Only the root’s pass paid in full. Anaya fell all three levels of the height law, 1 → 2 → 4 → 9 — the longest walk the tree can offer. The cheap passes outnumber the expensive one four to one. And that is not luck on this list. It is the shape of every heap. Most nodes stand low, where walks are short. The build is kind to the many and strict with the few. And the build visits each node exactly once. Hold that fact against the naive insert path, which paid 8 swaps for the same morning. The next section’s question is already on the table. Why does the bottom-up build stay linear, while the insert path cannot?',
  },

  {
    kind: 'algorithm',
    title: 'BUILD-HEAP — the scrambled array repaired bottom-up',
    lines: [
      { code: 'BUILD-HEAP(A, n)', note: 'A holds the scrambled arrival list in cells 1…n' },
      { code: '  for i ← ⌊n/2⌋ down to 1', note: 'the internal nodes, last to first — the leaf band ⌊n/2⌋ + 1 … n is skipped' },
      { code: '    SIFT-DOWN(A, i, n)', note: 'both subtrees below i are already heaps — the loop’s invariant' },
    ],
    note: 'On the ten-list the loop runs i = 5, 4, 3, 2, 1 — Esha, Divya, Chinmay and Bhaskar at one swap each, Anaya at three — seven swaps in all, and the array lands [96, 87, 74, 65, 26, 53, 19, 31, 42, 8], engine-verified as a max-heap.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The invariant — lawful subtrees below, one doubtful seat above',
    text: 'The build loop’s correctness is an induction in plain clothes. An induction is a ladder of promises: the first step is true, and each step makes the next one true. Base: the leaf band is a row of one-passenger heaps. The loop starts with its work already half done. Step: when the loop reaches seat i, every seat below it has been repaired — the passes ran from ⌊n/2⌋ downward. So the sift-down at i merges two lawful heaps under one possibly-unlawful root. That is precisely the situation SIFT-DOWN was built for. When the loop ends at i = 1, the root’s own pass has run. The whole array is a heap — engine-verified on the ten-list, every parent at least as urgent as both children. Break the order — sift the root before its subtrees are heaps — and the induction’s premise fails. The walk still terminates. But it does not build.',
  },
]

/* Seat 6.2 — “Sift Up, Sift Down, Build-Heap”. Part C: the LAST third —
   the honest O(n) (pin B05/B05a: Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n), the height
   census 5 · 3 · 1 · 1 with the budget 8, the naive path’s 8 swaps against
   the bottom-up 7, the gap that grows with n), the heapsort hand-off
   (pin B06 — the sorting families are the Algorithms book’s, cross-
   referenced, never duplicated), the GATE S4 lens (pin B07: heapify
   traces as standing families) — plus the quiz (pinned key
   [1, 0, 0, 2, 3]) and the exercises (7 questions across L1/L2/L3) with
   the two SOLUTION builders from part A: ds62ExtractSvg() (the extract
   walk) and ds62NaiveVsBottomSvg() (the naive 8 against the bottom-up 7). */

export const blocks62c: Block[] = [
  { kind: 'heading', text: 'The honest O(n) — the bottom-up build against the naive insert' },

  {
    kind: 'para',
    text: 'Price the naive build first. The comparison is this section’s engine. Insert the ten passengers in arrival order. Each one sifts up as it lands. Ten tiny repairs, one per arrival. Anaya 42 roots the empty heap for free. Bhaskar 87 beats Anaya and rises 2 → 1. Chinmay 19 sits under Bhaskar at once. Divya 65 beats only Anaya, rising 4 → 2. Esha 8 sits under Divya at once. Farid 53 beats Chinmay, 6 → 3. Gauri 74 beats Farid, 7 → 3. Harsh 31 sits under Divya at once. Indrayani 96 beats Anaya, then Divya, then Bhaskar — 9 → 4 → 2 → 1. Three swaps in a single insert. And Jayant 26 beats Esha, 10 → 5. Now the census: 0 + 1 + 0 + 1 + 0 + 1 + 1 + 0 + 3 + 1 = 8 sift-up swaps. That stands against the bottom-up build’s 7 on the same list. One swap of difference on ten passengers. Honest — and almost misleadingly small.',
  },

  {
    kind: 'table',
    caption: 'The naive ledger — the ten arrivals inserted one by one, each sift-up walked. Four arrivals needed no swap at all; Indrayani’s insert alone paid three; the census is 8 sift-up swaps against the build’s 7.',
    head: ['Arrival', 'The sift-up walk', 'Swaps'],
    rows: [
      ['1 · Anaya 42', 'the heap is empty — she roots it', '0'],
      ['2 · Bhaskar 87', 'beats Anaya 42 · 2 → 1', '1'],
      ['3 · Chinmay 19', 'sits under Bhaskar 87 at once', '0'],
      ['4 · Divya 65', 'beats Anaya 42 · 4 → 2', '1'],
      ['5 · Esha 8', 'sits under Divya 65 at once', '0'],
      ['6 · Farid 53', 'beats Chinmay 19 · 6 → 3', '1'],
      ['7 · Gauri 74', 'beats Farid 53 · 7 → 3', '1'],
      ['8 · Harsh 31', 'sits under Divya 65 at once', '0'],
      ['9 · Indrayani 96', 'beats Anaya, Divya, Bhaskar · 9 → 4 → 2 → 1', '3'],
      ['10 · Jayant 26', 'beats Esha 8 · 10 → 5', '1'],
    ],
  },

  {
    kind: 'para',
    text: 'The near-tie is the small end of a growing gap. The complexity classes say so. Every insert can be asked to pay the full height of the heap it meets. A fresh maximum rides from the newest leaf all the way to the root. That is ⌊log₂ n⌋ swaps. So n one-by-one inserts bill O(n log n) in the worst case. The bottom-up build pays differently. It visits each of the ⌊n/2⌋ internal nodes exactly once. And the node at seat i pays only its own height — the length of the walk from that seat down to its deepest leaf. Most seats are low. That single sentence is the whole proof in miniature. Half the array is leaves that never enter the loop at all. A quarter stands one level above them. And each doubling of height halves the population that can pay it. The bottom-up census is a budget of small numbers. And the sum of it all is linear — O(n). The derivation below states that honestly, rather than just asserting it.',
  },

  {
    kind: 'derivation',
    title: 'Why the bottom-up build is O(n) — the height census',
    statement: 'The build loop sifts only the internal nodes, and each sift’s cost is capped by the node’s height. Why does the total stay proportional to n, while n separate inserts cannot?',
    steps: [
      {
        label: 'The census by height',
        explanation: 'Count the ten-list by seat. Five nodes stand at height 0 — the leaf band 6…10. Three stand at height 1 — indices 3, 4 and 5. One stands at height 2 — index 2. And the root stands at height 3. That is 5 + 3 + 1 + 1 = 10, every node accounted for. Nothing is counted twice, and nothing is missed. The pattern is general. At most ⌈n/2ᵏ⁺¹⌉ nodes stand at height k. Why? Each level up halves the seats available.',
      },
      {
        label: 'The per-node cost',
        formula: '\\text{sift at height } k \\le k \\text{ swaps}',
        explanation: 'A sift-down can descend at most its own height. The ten-list’s walk agreed. Bhaskar’s pass at the height-2 seat stopped after 1 swap. Anaya’s pass at the height-3 root spent all 3.',
      },
      {
        label: 'The sum, honestly',
        formula: '\\sum_{k=0}^{\\lfloor \\log_2 n \\rfloor} \\left\\lceil \\frac{n}{2^{k+1}} \\right\\rceil \\cdot O(k) = O\\!\\left(n \\sum_{k \\ge 1} \\frac{k}{2^{k}}\\right) = O(n)',
        explanation: 'Pull the n out, and the remaining series is a constant. Each doubling of k halves the population that can pay k. And Σ k/2ᵏ settles to 2. The series algebra belongs to the Mathematics shelf. But the shape is visible even at n = 10. There the budget already reads 8, against a census of 10 seats.',
      },
      {
        label: 'The audit on the ten-list',
        explanation: 'Here is the budget. The three height-1 seats cost one swap each. The height-2 seat costs two. The root costs three. That is 3 · 1 + 1 · 2 + 1 · 3 = 8. The actual walk spent 7 — one under budget — because Bhaskar’s pass stopped early. The naive insert path spent all 8. The bound is honest on both sides of the spend.',
      },
    ],
    result: 'The bottom-up build’s cost is Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n) — most nodes stand low and sift short — against the naive insert path’s O(n log n), where every arrival can be billed the full height.',
  },

  {
    kind: 'equation',
    latex: '\\sum_{k=0}^{\\lfloor \\log_2 n \\rfloor} \\left\\lceil \\frac{n}{2^{k+1}} \\right\\rceil \\cdot O(k) = O(n)',
    note: 'The build’s honest price. At most ⌈n/2ᵏ⁺¹⌉ nodes stand at height k, each costing at most O(k) swaps. On the ten-list the budget is 8 and the walk spent 7 — against the naive path’s 8.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Audit the build’s budget on the ten-list',
    steps: [
      'Take the complete tree of ten seats by index, not by passenger. The leaves sit at 6…10 — five nodes at height 0. Indices 3, 4 and 5 each rule only leaves — three nodes at height 1. Index 2 rules the height-1 pair at 4 and 5 — one node at height 2. The root rules all — height 3.',
      'So, check each count against its ceiling. ⌈10/2⌉ = 5 at height 0 — exact. ⌈10/4⌉ = 3 at height 1 — exact. ⌈10/8⌉ = 2 at height 2 — one seat spare. ⌈10/16⌉ = 1 at height 3 — exact. And 5 + 3 + 1 + 1 = 10 accounts for every node.',
      'Now, the budget. The loop sifts only the internal seats. The three height-1 seats cost one swap each. The height-2 seat costs two. The root costs three. That is 3 · 1 + 1 · 2 + 1 · 3 = 8 swaps at the worst. Worst means worst. The morning itself was kinder.',
      'Check the spend. The build bought the heap for 7. Bhaskar’s pass at the height-2 seat stopped one swap short, both children sitting under him. And the naive insert path spent all 8 on the same passengers.',
      'Hence the two censuses on one list: 7 against 8, with the budget 8 named. And the classes — O(n) against O(n log n) — are the honest gap that keeps growing as the lists grow.',
    ],
    answer: 'Heights 5 · 3 · 1 · 1 against ceilings 5 · 3 · 2 · 1; the budget 3·1 + 1·2 + 1·3 = 8 swaps; the build spent 7, the naive path 8 — the general bill Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n).',
  },

  {
    kind: 'table',
    caption: 'The census, side by side — the same ten passengers, two builds. The counts nearly tie at n = 10; the classes do not.',
    head: ['The build', 'The passes', 'Swaps on the ten-list', 'The class'],
    rows: [
      ['the naive insert path', 'n inserts, each sifting up through the heap-so-far', '8', 'O(n log n) — every arrival can be billed the full height'],
      ['the bottom-up build', '⌊n/2⌋ passes — i = 5 … 1 — each sifting down', '7', 'O(n) — each seat pays only its own height'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Half the tree is free',
    text: 'The build’s linearity begins with an exclusion. The leaf band ⌊n/2⌋ + 1 … n never enters the loop. Why? A leaf cannot violate a property it has no children to wrong. On the ten-list that is five seats — half the structure — repaired by being ignored. The naive path cannot ignore them. Every arrival must be appended and walked, even when the walk stops at once. And every insert into the growing heap stands on a structure whose height keeps rising. By the end, Indrayani’s insert paid three swaps for a seat nine indices of travel away from where she landed. The build’s economy is structural. It repairs where violations can live. And violations can only live above the leaf band.',
  },

  { kind: 'heading', text: 'The heapsort hand-off and the register’s lens' },

  {
    kind: 'para',
    text: 'There is a fourth witness hiding inside the extract. Naming it is this book’s duty. Lay the heap sideways, step by step. Build it. Serve the root. Swap the last leaf into the root. Sift down. Serve again. Each serve works on a shrinking prefix of the array. The serves pop the passengers out in descending score order. The array sorts itself. That is **heapsort**. And the two walks of this lesson are its entire engine. BUILD-HEAP turns the scrambled list into a heap. Then repeated extract-max serves the root again and again, with each served passenger parked at the array’s tail. The sorting families live in the Algorithms book — the analysis, the comparisons against this shelf’s other sorts, the in-place discipline. The no-duplication contract of this shelf sends you there for them. This book’s business is the structure: the heap that makes the engine turn, and the two repairs that keep it lawful at every step of the turning.',
  },

  {
    kind: 'para',
    text: 'The register’s lens on this lesson is the heapify trace. That means the swap walk after one insert or one extract, asked as a standing family. The examiner hands you a drawn array. Say, the heap of eleven as Kiran’s insert left it. Then she asks for the array after one extract-max. Or she hands you the scrambled morning list, and asks for the build’s swap count. Or she names a seat, and asks which children it outranks. The traces this lesson has walked are exactly the wanted answers. The insert’s 2 swaps, over Jayant and Bhaskar. The extract’s 2 swaps, with the chosen children Kiran and Bhaskar named. The build’s 7 across the five passes, with the per-pass costs 1, 1, 1, 1 and 3. Learn the walks as ledgers. Every hop named. Every index computed. Then the family holds no surprises.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 register on this lesson',
    text: 'Four drills cover the standing families. One: the after-state census. What does the array read after one insert or one extract? This lesson’s landing arrays are the model answers. Two: the chosen-child rule. The larger child is the only lawful promotion. The wrong-child option is the planted trap. Three: the build’s loop bounds — i from ⌊n/2⌋ down to 1, with the leaf band skipped — and the swap census, 7 on the ten-list against the naive 8. Four: the price classes. Insert and extract sit at O(log n). The bottom-up build sits at O(n), against the naive path’s O(n log n). Each drill is a walk you have already taken in this lesson. The register only changes the passengers.',
  },

  {
    kind: 'para',
    text: 'The debt is now structurally paid. Its full collection belongs to the next lesson. Chapter 4’s desk scanned ten candidates per serve. The heap of this chapter reads the root in one probe. And it repairs in two swaps. The morning heap exists at all only because the bottom-up build can heapify a scrambled list in linear time. What remains is the practice. The priority queue as an abstract data type, with its full census of verbs. The change-priority walk. The two dialects — max and min. And the scheduler and shortest-path structures that ride them. Lesson 6.3 collects all of it, with Kiran’s insert and Indrayani’s serve as its opening witnesses. The sift discipline is in hand. You built it, you repaired it, you priced it. The structure can now be used.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Kiran 91 joins the desk’s heap — the built ten, with Indrayani 96 at the root — as the morning’s eleventh booking. What does the sift-up cost? And where does Kiran land?',
        options: [
          'One swap — over Jayant 26 only — and Kiran rests at index 5, still under Bhaskar 87.',
          'Two swaps — over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2) — landing at index 2, beside Gauri 74, under the root Indrayani 96.',
          'Three swaps — 91 rides all the way to the root, displacing Indrayani 96 from index 1.',
          'Zero swaps — 91 is not the list’s maximum, so the fresh leaf stays put at index 11.',
          'Two swaps — over Jayant 26 and over Gauri 74 — landing Kiran at index 3.',
        ],
        answer: 1,
        explain:
          'The walk compares the fresh leaf with its parent only. ⌊11/2⌋ = 5 holds Jayant 26, and 91 > 26 swaps Kiran to index 5, with Jayant falling to 11. ⌊5/2⌋ = 2 holds Bhaskar 87, and 91 > 87 swaps Kiran to index 2, with Bhaskar falling to 5. ⌊2/2⌋ = 1 holds Indrayani 96, and 91 < 96 stops the walk. Two swaps, index 2, under the root (option 1). Option 0 stops a level early. 91 also outranks Bhaskar 87, so the walk must continue past index 5. Option 2 overcharges. 91 < 96 means the root holds, and a sift-up stops at the first parent it cannot beat. Option 3 confuses the stop rule. The walk halts at a smaller key, not at the list’s maximum. Kiran beats Jayant and Bhaskar without being the top score. Option 4 invents a sibling comparison. Gauri 74 at index 3 is never read. The heap property is vertical, and no lawful sift ever looks sideways.',
      },
      {
        q: 'The desk serves the root — extract-max on the eleven-passenger heap. What is the machine’s first repair move? And why that one?',
        options: [
          'Promote the last leaf — Jayant 26 moves from index 11 into the vacated index 1 — then sift him down; the complete shape never gaps.',
          'Shift every passenger below the root up one berth — the array ripples, as the sorted array’s insert did in chapter 2.',
          'Promote the larger root child, Kiran 91, and leave the last berth empty for the next arrival to fill.',
          'Swap the root with the smallest leaf, Esha 8, before serving, so the sift-down that follows is short.',
          'Rebuild the whole heap from the arrival list — the serve costs the build’s seven swaps all over again.',
        ],
        answer: 0,
        explain:
          'The serve reads the root and empties index 1. The one-write repair moves the array’s last passenger — Jayant 26 at index 11 — into the root seat. So the tree stays complete: cells 1 through 10 occupied, no gaps, the doorstep arithmetic intact. Then the sift-down repairs the property along one path (option 0). Option 1 imports chapter 2’s ripple. The heap never shifts a block of passengers. And that Θ(n) slide is exactly the debt this structure exists to retire. Option 2 leaves the array gapped at its tail. The child arithmetic 2i and 2i + 1 would point past the count. And it moves two passengers where one move suffices. Option 3 wastes a swap serving nobody. The root is already the maximum. Sinking it first only adds work. Option 4 pays seven swaps for a two-swap job. The heap below the root is still lawful. Only the promoted leaf’s path needs repair.',
      },
      {
        q: 'During that same extract, Jayant 26 sifts down from the root. How is the child chosen at each hop? Watch the two hops closely.',
        options: [
          'The larger of the two children — at index 1 Kiran 91 is chosen over Gauri 74, and at index 2 Bhaskar 87 over Divya 65.',
          'The smaller of the two children — the walk stays gentle and the heap settles sooner.',
          'The left child always — cell 2i comes first in the array, so it wins the comparison.',
          'Whichever child stands nearer the leaf band — short walks keep the tree low.',
          'Either child — both choices keep the heap property, so the trace may pick freely.',
        ],
        answer: 0,
        explain:
          'The chosen child must outrank both the walker and its sibling. Otherwise the sibling edge breaks the moment the swap lands. At index 1 the children are Kiran 91 and Gauri 74. So Kiran rises, and she dominates Gauri by the same comparison. At index 2 the children are Divya 65 and Bhaskar 87. So Bhaskar rises (option 0). Option 1 plants the violation it is repairing. Swapping Jayant with Gauri 74 would leave the root at 74 under Kiran 91 — a parent smaller than its child. Option 2 is arithmetic without law. The left child wins only when it is the larger. And at index 2 the larger child, Bhaskar 87, sits on the right. Option 3 confuses the heap with a balancing tree. The walk follows urgency, never depth. Option 4 is the classic trap. Only the larger child’s promotion keeps every touched edge lawful.',
      },
      {
        q: 'BUILD-HEAP meets the scrambled morning list — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26]. Which loop repairs it? And at what swap cost?',
        options: [
          'Walk i = 1 up to ⌊10/2⌋ = 5 — the same seats in the opposite order — and the build still costs seven swaps.',
          'Walk i = 1 to 10, sifting every node down — the leaves need repair too — for ten swaps.',
          'Walk i = ⌊10/2⌋ = 5 down to 1, sifting each node down — exactly seven swaps, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8].',
          'Walk i = ⌊10/2⌋ = 5 down to 1 — exactly eight swaps, tying the naive insert path on this list.',
          'Insert the passengers one by one in arrival order — the eight-sift-up path is the cheaper build here.',
        ],
        answer: 2,
        explain:
          'The bottom-up loop starts at the last internal node — ⌊10/2⌋ = 5, Esha 8’s seat — and sifts down through i = 1. Why start there? The leaf band 6…10 is already a row of one-passenger heaps. The five passes cost 1, 1, 1, 1 and 3 swaps — seven in all — landing the pinned heap (option 2). Option 0 reverses the loop, and with it the invariant. A sift at the root descends into still-scrambled subtrees. So the passes repair nothing that lasts. The ascending order does not build a heap at all. Option 1 charges ten passes. A leaf cannot violate the property — it has no children — so the leaf passes are pure waste. Option 3 miscounts the census. The build spends seven, one fewer than the naive eight. Option 4 names the honest runner-up but the wrong winner. The insert path costs eight on this list. And its O(n log n) class only widens the gap as the list grows.',
      },
      {
        q: 'On the ten-passenger list, the bottom-up build spent 7 swaps. The one-by-one insert path spent 8. Why does the register call the bottom-up build O(n), while the insert path is O(n log n)?',
        options: [
          'Because the bottom-up build’s comparisons are cheaper — a parent read against a child costs less than a child read against a parent.',
          'Because ten is small — with the gap at a single swap, the two builds are equivalent in the limit.',
          'Because the leaves are processed first — their zero-cost passes pull the average down for every passenger after them.',
          'Because most nodes stand low: at most ⌈n/2ᵏ⁺¹⌉ nodes rise to height k, each costing O(k), and Σ ⌈n/2ᵏ⁺¹⌉ · O(k) sums to O(n) — while every insert pays up to the full height ⌊log₂ n⌋, so n inserts bill O(n log n).',
          'Both are O(n log n) — the 7-against-8 census is measurement noise at n = 10.',
        ],
        answer: 3,
        explain:
          'The census that matters is vertical. Half the nodes are leaves at height 0, and they never enter the loop. A quarter stand at height 1. And each doubling of height halves the population. At most ⌈n/2ᵏ⁺¹⌉ nodes stand at height k, each costing O(k) swaps. And the sum Σ ⌈n/2ᵏ⁺¹⌉ · O(k) collapses to O(n), because Σ k/2ᵏ converges (option 3). Option 0 invents a hardware story. A comparison is a comparison. The savings lie in how many are made. Option 1 reads the ten-list as the whole world. One swap of difference at n = 10 is precisely how an O(n)-against-O(n log n) gap begins. And the classes, not the counts, are the register’s answer. Option 2 has the order backwards. The leaves are never processed at all. Their zero cost is a skipped pass, not a subsidy to later ones. Option 4 denies the arithmetic. The near-tie is the small end of a growing gap. The insert path pays the height at every arrival. The build pays each seat only its own small height.',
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
            q: 'The insert ledger, read aloud. The desk’s heap stands as the build left it — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — and Kiran 91, the medical emergency booked for the 11:40, joins the list. Give the append’s index. Give each hop’s parent arithmetic. Name the two swapped pairs. And give the landing array.',
            solution: [
              'Take the append first. The heap holds ten passengers. So Kiran takes the next free cell, index 11. The complete shape is kept by construction. And n becomes 11.',
              'So, the first parent. ⌊11/2⌋ = 5, the seat Jayant 26 holds. The comparison 91 > 26 says swap. Kiran rises to index 5, while Jayant falls to index 11 — the fresh leaf’s own berth.',
              'Now, the second parent. ⌊5/2⌋ = 2, the seat Bhaskar 87 holds. And 91 > 87 says swap again. The pattern repeats, one level higher. Kiran rises to index 2, while Bhaskar falls to index 5.',
              'Check the stop. ⌊2/2⌋ = 1 holds the root Indrayani 96, and 91 < 96. The parent holds. The walk ends. And Kiran settles at index 2, beside Gauri 74 at index 3.',
              'Hence the landing array: [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26]. Two swaps. One comparison per level. And the property intact at every seat touched.',
            ],
            answer:
              'Kiran appends at index 11, swaps over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2), and stops under Indrayani 96 — the heap of eleven reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26].',
          },
          {
            q: 'The fall’s arithmetic. After Kiran’s insert, where do Jayant 26 and Bhaskar 87 sit? And why is the heap property still true at every seat the walk touched? Check the three seats, one by one.',
            solution: [
              'Take the landing array: [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26]. Kiran 91 sits at index 2. Bhaskar 87 sits at index 5. Jayant 26 sits at index 11.',
              'So, check Kiran’s seat. Index 2’s children sit at 2 · 2 = 4 and 2 · 2 + 1 = 5 — Divya 65 and Bhaskar 87. And 91 holds over both.',
              'Now, check Bhaskar’s new seat. Index 5’s children sit at 10 and 11 — Esha 8 and Jayant 26. And 87 holds over both. No sibling comparison is ever needed. The parent test does all the work.',
              'Check the vertical chain above. Kiran 91 sits under Indrayani 96 at the root — 96 ≥ 91. And the two edges the swaps rebuilt are lawful by construction. Each swap traded a larger child into a smaller parent’s seat.',
              'Hence the walk’s honesty. A sift-up touches only one root-to-leaf path — the seats 11, 5 and 2. And every seat it left behind passes the parent test.',
            ],
            answer:
              'Jayant 26 falls to index 11, Bhaskar 87 to index 5, Kiran 91 rests at index 2 — and the touched seats all pass: 96 over 91; 91 over 65 and 87; 87 over 8 and 26.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The serve, traced for the register. With Kiran’s booking in place, the desk serves the root. Give the promotion. Give each hop’s chosen child. Name the two swapped pairs and the stop. Give the landing heap. And say in one sentence why the landing is the pre-insert shape with Kiran at the root.',
            solution: [
              'Take the eleven-passenger heap [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]. The serve reads the root Indrayani 96 — the most urgent passenger, in one read. And the seat at index 1 empties.',
              'So, the promotion. The last leaf, Jayant 26 at index 11, moves into the root seat — one write. And n falls to 10, with the complete shape gap-free.',
              'Now, hop 1. The children at 2 · 1 = 2 and 2 · 1 + 1 = 3 are Kiran 91 and Gauri 74. The chosen child is Kiran 91 — she outranks 26. The pair swaps. Jayant falls to index 2. Kiran takes the root seat.',
              'Check hop 2. The children at 4 and 5 are Divya 65 and Bhaskar 87. The chosen child is Bhaskar 87 — he outranks 26. The pair swaps. Bhaskar rises to index 2. Jayant falls to index 5.',
              'Hence the stop and the landing. At index 5 the only child is Esha 8 at index 10 — the right-hand berth 11 no longer exists with n = 10. And 26 > 8 ends the walk. The heap reads [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. That is the pre-insert heap, with Kiran at the root exactly where Indrayani stood. Why? The serve removed Indrayani, and the two walks re-seated every passenger the insert had moved.',
            ],
            answer:
              'One read, one promotion (Jayant 11 → 1), two swaps — with Kiran 91 (1 → 2), then with Bhaskar 87 (2 → 5) — and Jayant rests at index 5: [91, 87, 74, 65, 26, 53, 19, 31, 42, 8], the pre-insert shape with Kiran at the root.',
            figures: [
              {
                caption:
                  'The extract walk for this solution: Indrayani 96 served from the root, Jayant 26 promoted from index 11 into the root seat, and the two sift-down hops drawn on the tree — Kiran 91 chosen over Gauri 74 at index 1, Bhaskar 87 over Divya 65 at index 2 — before the stop above Esha 8; the strip below reads the landing heap, the pre-insert shape with Kiran at the root.',
                svg: ds62ExtractSvg(),
              },
            ],
          },
          {
            q: 'The build, pass by pass. The morning list arrives scrambled — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26]. Give the loop’s bounds. Give the sift at each pass, with its swap count. Give the landing heap. Then say why the leaves are never visited.',
            solution: [
              'Take the bounds first. The internal nodes run 1…⌊10/2⌋ = 5. So the loop walks i = 5 down to 1. And the leaf band ⌊10/2⌋ + 1 … 10 = 6…10 is skipped. Why? A leaf has no children, so it cannot violate the property.',
              'So, i = 5 — Esha 8. The only child, Jayant 26 at index 10, outranks the seat. One swap. Esha falls 5 → 10. And the array reads 42 · 87 · 19 · 65 · 26 · 53 · 74 · 31 · 96 · 8.',
              'Now, i = 4 — Divya 65. The children are Harsh 31 at 8 and Indrayani 96 at 9. The larger child wins. One swap. Divya falls 4 → 9. Then i = 3 — Chinmay 19. The children are Farid 53 at 6 and Gauri 74 at 7. One swap. Chinmay falls 3 → 7.',
              'Check i = 2 — Bhaskar 87. The children are Indrayani 96 at 4 and Jayant 26 at 5. The larger wins. One swap. Bhaskar falls 2 → 4, and stops over Harsh 31 and Divya 65. Then i = 1 — Anaya 42. The chosen children 96, 87 and 65 swap her down 1 → 2 → 4 → 9. Three swaps.',
              'Hence the census — 1 + 1 + 1 + 1 + 3 = 7 swaps. And the landing heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8], engine-verified as a max-heap.',
            ],
            answer:
              'i = ⌊10/2⌋ = 5 down to 1: Esha, Divya, Chinmay and Bhaskar at one swap each, Anaya at three — seven in all — landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]; the leaves 6…10 are skipped: no children, no possible violation.',
          },
          {
            q: 'Two builds, one census. Build the same scrambled list the naive way — insert one by one, sifting up. Give each arrival’s sift-up cost. Give the total. Set it against the bottom-up seven. Then say why the gap grows with n.',
            solution: [
              'Take the arrivals in order. Anaya 42 roots the empty heap (0 swaps). Bhaskar 87 beats Anaya and rises 2 → 1 (1). Chinmay 19 sits under Bhaskar at once (0). Divya 65 beats only Anaya, 4 → 2 (1). Esha 8 sits under Divya at once (0).',
              'So, the second half. Farid 53 beats Chinmay, 6 → 3 (1). Gauri 74 beats Farid, 7 → 3 (1). Harsh 31 sits under Divya at once (0). Indrayani 96 beats Anaya, then Divya, then Bhaskar — 9 → 4 → 2 → 1 (3). Jayant 26 beats Esha, 10 → 5 (1).',
              'Now, the census: 0 + 1 + 0 + 1 + 0 + 1 + 1 + 0 + 3 + 1 = 8 sift-up swaps. That stands against the bottom-up build’s 7 on the same list.',
              'Check the shape of the two bills. Every insert pays up to the height of the heap it meets — ⌊log₂ n⌋ hops at the worst. So n inserts bill O(n log n). The build pays each seat only its own height. And most seats stand low.',
              'Hence the growing gap. On ten passengers it is one swap. The classes — O(n log n) against O(n) — say it widens without bound. Why? The insert path’s per-arrival cost keeps rising, while the build’s per-seat cost stays small.',
            ],
            answer:
              '0, 1, 0, 1, 0, 1, 1, 0, 3, 1 — eight sift-up swaps against the build’s seven; the naive path pays the height at every arrival (O(n log n)), the build pays each seat only its own height (O(n)).',
            figures: [
              {
                caption:
                  'The two builds of the same morning for this solution: on the left, the naive one-by-one insert path with each arrival’s sift-up cost — 0, 1, 0, 1, 0, 1, 1, 0, 3 and 1, eight swaps in all; on the right, the bottom-up build’s five passes — 1, 1, 1, 1 and 3, seven swaps — with the height census showing why the loop stays linear: half the tree is leaves and never enters it.',
                svg: ds62NaiveVsBottomSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The height-census audit. For the ten-node heap — counted by seat, not by passenger — give the nodes at each height. Check each count against its ceiling ⌈n/2ᵏ⁺¹⌉. Compute the build’s swap budget. And compare it with what the walk actually spent.',
            solution: [
              'Take the complete tree of ten seats by index. The leaves sit at 6…10 — five nodes at height 0. Indices 3, 4 and 5 each rule only leaves — three nodes at height 1. Index 2 rules the height-1 pair at 4 and 5 — one node at height 2. The root rules all — height 3.',
              'So, the ceilings. ⌈10/2⌉ = 5 at height 0 — exact. ⌈10/4⌉ = 3 at height 1 — exact. ⌈10/8⌉ = 2 at height 2 — one seat spare. ⌈10/16⌉ = 1 at height 3 — exact. And 5 + 3 + 1 + 1 = 10 accounts for every seat.',
              'Now, the budget. The loop sifts only the internal seats. The three height-1 seats cost one swap each. The height-2 seat costs two. The root costs three. That is 3 · 1 + 1 · 2 + 1 · 3 = 8 swaps at the worst.',
              'Check the spend. The build bought the heap for 7. Bhaskar’s pass at the height-2 seat stopped one swap short, with both of his children sitting under him. And the naive insert path spent all 8 on the same passengers.',
              'Hence the honest bound: Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n). The budget averages a constant per node, because each doubling of height halves the population that can pay it. The ten-list’s 8-against-7 is the small end of that arithmetic.',
            ],
            answer:
              'Heights 5 · 3 · 1 · 1 against ceilings 5 · 3 · 2 · 1; the budget 3·1 + 1·2 + 1·3 = 8 swaps; the build spent 7 and the naive path 8 — the general bill Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n).',
          },
          {
            q: 'The day’s round trip. Kiran 91 inserts — two swaps. Then the desk serves the root — one read, one promotion, two swaps. Give the total bill. Show the landing heap. And explain why it is the pre-insert shape, with Kiran at the root where Indrayani stood.',
            solution: [
              'Take the round trip’s first leg. The append at index 11. Then two swaps — over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2). The landing: [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26].',
              'So, the second leg. The serve reads Indrayani 96. It promotes Jayant 26 from index 11 to the root. Then it sifts him down — with the chosen child Kiran 91 (1 → 2), then with the chosen child Bhaskar 87 (2 → 5) — before the stop above Esha 8 at index 10.',
              'Now, read the landing: [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Index for index, that is the pre-insert heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — with Kiran 91 at the root where Indrayani 96 stood.',
              'Check why. The multiset is preserved — the serve removed Indrayani alone. And the extract’s two swaps re-seated exactly the passengers the insert’s two swaps had moved. Kiran, from 2 to the root. Bhaskar, from 5 back to 2. Jayant, from 11 back to 5.',
              'Hence the bill. One append write. 2 sift-up swaps. One read. One promotion write. 2 sift-down swaps. Four swaps in all — O(log n) per leg. And the structure ends where the morning began: minus the passenger served, plus the passenger booked.',
            ],
            answer:
              'Four swaps in all — two up, two down — plus one read and two single writes; the landing heap is the pre-insert shape with Kiran 91 at the root where Indrayani 96 stood: [91, 87, 74, 65, 26, 53, 19, 31, 42, 8].',
          },
        ],
      },
    ],
  },
]


const lesson62: Lesson = {
  id: 'ds-sift-up-down-build-heap',
  number: '6.2',
  title: 'Sift Up, Sift Down, Build-Heap',
  concepts: [
          'THE SIFT-UP WITNESS: Kiran 91 rides 2 swaps up — over Jayant 26, then over Bhaskar 87 — stopping under Indrayani 96',
          'THE EXTRACT-MAX WITNESS: serving Indrayani 96 moves Jayant 26 to the root and sifts 2 swaps — Kiran landing at the root',
          'THE BUILD-HEAP WITNESS: the scrambled arrival heapified bottom-up costs exactly 7 swaps',
          'The honest O(n) build bound against the naive insert’s 8',
          'The heapsort hand-off: the sorting families live in the Algorithms book',
  ],
  objectives: [
          'Trace Kiran 91’s insert: 2 swaps, over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2)',
          'Trace Indrayani 96’s serve: Jayant 26 to the root, sifts with Kiran 91 then Bhaskar 87',
          'Run the bottom-up build: i = ⌊10/2⌋ = 5 down to 1, exactly 7 swaps, landing the pinned array',
          'Price the honest build: Σ ⌈n/2^(k+1)⌉ · O(k) = O(n) against the naive 8',
          'Read a heapify trace after one operation — the GATE register',
  ],
  prerequisites: ['ds-heap-property-array-encoding'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks62a,
    ...blocks62b,
    ...blocks62c,
  ],
}
/* Seat 6.3 — “The Priority Queue in Practice”. Part A: the builder
   ds63AdtCensusSvg() (the five ADT verbs priced on the heap — the verb
   chips, the mechanism lines, the O(1)/O(log n) cost pills and the
   height’s 3-level ledger) + the FIRST third of the lesson: the opening
   (the debt recited from 4.2’s confession and 6.2’s close, the standing
   register of the built heap), the ADT census (the five verbs named on
   chapter 1’s operations-named, representation-hidden contract and priced
   on the heap, the two-substrate price table, the representation-hidden
   insight, the pseudocode, Illustration 1 and the census misreads). */

/* ------------------------------------------------------------------ */
/* THE ADT CENSUS — the priority queue’s five verbs priced on the      */
/* heap of the morning build. Each row: the verb chip (a blue pill     */
/* whose width is computed from its label), the verb’s action on the   */
/* monsoon waitlist, the mechanism line naming the sift it owes, and   */
/* the cost pill — emerald O(1) for the two reading verbs, amber      */
/* O(log n) for the three writing verbs that end in a sift. The       */
/* ledger line names the only bill worth counting: the height         */
/* ⌊log₂ 10⌋ = 3 levels at the morning census.                        */
/* ------------------------------------------------------------------ */
function ds63AdtCensusSvg(): string {
  const W = 980
  const H = 470

  /* the verb chip — a blue pill whose width is computed from its label */
  const chip = (x: number, y: number, label: string): string => {
    const w = label.length * 7.2 + 22
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="#2563eb"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  /* the cost pill — emerald when the verb is free, amber when it owes a sift */
  const pill = (x: number, y: number, label: string, fast: boolean): string => {
    const w = label.length * 7.4 + 22
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="13" fill="' + (fast ? '#059669' : '#d97706') + '"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  /* one census row: the verb, its action, its mechanism, its price */
  const row = (y: number, verb: string, action: string, mech: string, cost: string, fast: boolean): string => {
    const w = cost.length * 7.4 + 22
    return (
      '<rect x="24" y="' + y + '" width="932" height="58" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      chip(40, y + 16, verb) +
      '<text x="212" y="' + (y + 26) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + action + '</text>' +
      '<text x="212" y="' + (y + 45) + '" font-size="12" fill="#64748b">' + mech + '</text>' +
      pill(940 - w, y + 16, cost, fast)
    )
  }

  const rows =
    row(100, 'insert', 'book a new passenger onto the waitlist', 'write at seat n + 1, then sift up — at most ⌊log₂ n⌋ levels of repair', 'O(log n)', false) +
    row(168, 'extract-max', 'serve the most urgent passenger, and remove them', 'read the root, move the last leaf to seat 1, sift down — at most ⌊log₂ n⌋ levels', 'O(log n)', false) +
    row(236, 'peek', 'look at the most urgent passenger without serving', 'one read at seat 1 — the root lives at a fixed address', 'O(1)', true) +
    row(304, 'isEmpty', 'ask whether the waitlist holds anyone at all', 'one test of the count — nothing else is needed', 'O(1)', true) +
    row(372, 'change-priority', 're-score a passenger already on the list', 'rewrite the key at its seat, then one sift — up if raised, down if lowered', 'O(log n)', false)

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The ADT census plate: the priority queue’s five verbs named with their actions on the monsoon waitlist and their prices on the heap — insert, extract-max and change-priority in amber at O of log n, each ending in a sift bounded by the height, and peek and isEmpty in emerald at O of 1, one read at the root’s fixed seat and one test of the count; the ledger line names the height, the floor of log base 2 of 10, as 3 levels." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The ADT census — five verbs priced on the heap</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">chapter 1’s contract rides a heap for the first time — the verbs named, the representation hidden — and beside each verb the heap’s honest price</text>' +
    rows +
    '<text x="20" y="454" font-size="12" fill="#334155">the honest ledger: the height is the only bill worth counting — at the census n = 10 that is ⌊log₂ 10⌋ = 3 levels, and peek and isEmpty never pay it</text>' +
    '</svg>'
  )
}

export const blocks63a: Block[] = [
  {
    kind: 'para',
    text: 'Lesson 6.2 ended with the tools safely in the desk’s hands. The **sift up** repairs an arrival. The **sift down** repairs a serve. And the **bottom-up build** repaired a whole scrambled morning in one go — exactly 7 swaps for the ten-name list, every walk named hop by hop. But tools are not a purpose. Nobody heaps a list just to admire its shape. The complete tree and its ⌊i/2⌋ arithmetic always worked for one boss: a queue. And not just any queue — the queue this book has owed since chapter 4. Lesson 4.2 shipped the **priority queue** as the queue family’s honest confession: serve the most urgent first, whenever they arrived. It priced its own naive **substrate** — the structure a contract lives on — without flinching. An unsorted array inserts in O(1). But it can only serve by scanning every remaining candidate: n reads a serve at a census of n. That O(n) walk was named right there, in the confession itself, as chapter 6’s debt. Chapter 5 stood at the doorstep and pointed at the complete tree. This lesson is the receipt — the debt read back, line by line, and marked paid.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops, and each stop is a census of one kind. A **census** is just a careful count — everyone named, everything priced. First, the verbs. The priority queue arrives as a **contract** — a short public list of promises: insert, extract-max, peek and isEmpty, plus the fifth verb change-priority, which no real waitlist can live without. Each verb is priced on the heap, and each verb hides the machinery that carries it, exactly as chapter 1’s law demands. Second, the promise kept. Chapter 4’s serve is priced honestly on both substrates — the scan’s 10 reads set against the heap’s 2 swaps on the witnessed serve, with the height’s 3-level bound standing over both. Third, the witness — a live run you can watch, swap by swap, not just a promise on paper. Harsh, re-scored overnight from 31 to 92, rides the promotion the sift up was built for — the change-priority verb in its full coat, walked swap by swap, with both passengers named at each hop. Fourth, the dialects — two ways of speaking one machine. The max form is the one this book’s waitlist rides; the min form is the one the schedulers and the shortest-path walkers ride. Same machinery, the comparison flipped — cross-referenced to the books that own those subjects, never duplicated here. Fifth, the register: the **after-state census** — what the array reads after one operation — the standing examination question, closing on the door to chapter 7’s hash table.',
  },
  {
    kind: 'para',
    text: 'Set the standing state first, because every walk in this lesson starts from the same page. The morning list — ten waitlisted passengers in arrival order: Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96 and Jayant 26, higher scores meaning more urgent — was heapified once in lesson 6.2’s build witness. Bottom-up, i running from ⌊10/2⌋ = 5 down to 1, at a cost of exactly 7 swaps. The register has stood at [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] ever since. Ten names, ten scores, one standing shape — that is the page every walk below starts from. The medical emergency sits at the root. The quiet passenger sits at seat 8 — and his condition is about to change overnight. The height is ⌊log₂ 10⌋ = 3: three levels of repair available, and never more, whatever the day brings. So the desk’s question is no longer how to build the heap, or how to repair it. It is what the heap is for. Can you guess? The answer is a queue.',
  },

  { kind: 'heading', text: 'The priority queue as a contract — counting every verb' },

  {
    kind: 'para',
    text: 'Come back to chapter 1’s rule for a moment, because this is the first lesson where it carries real weight. An **abstract data type** is a contract with two clauses. Clause one: the operations are named — what can be done is public. Clause two: the representation is hidden — how it is done is the implementer’s private business. The stack was named that way. So was the queue, and every structure since. The caller speaks verbs; the structure answers. It is like the tea stall at the station: you call out your order, the stall answers with a cup, and you never need to see the kitchen. The priority queue’s contract is short to state. A set of elements, each carrying a **key** — here, a waitlist of passengers, each carrying a priority score, higher meaning more urgent. Four verbs are the core. **insert** adds an element with its key. **extract-max** removes and returns the element with the largest key. **peek** returns the largest key’s element without removing it. **isEmpty** asks whether the set holds anything at all. And a fifth verb earns its seat on any real waitlist: **change-priority** rewrites the key of an element already on the list. Why does it matter? Conditions change overnight. A queue that cannot re-score its passengers is a queue that serves stale urgency.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE PRIORITY QUEUE ADT — the verbs named, the representation hidden',
    text: 'insert(S, x) — add element x, with its key, to the set S. extract-max(S) — remove and return the element of S with the largest key. peek(S) — return that element without removing it. isEmpty(S) — ask whether S is empty. change-priority(S, x, k) — set the key of the element x to the new value k. In five-year-old words: the contract is a menu of five things the queue can do — join, serve the top, look at the top, ask if it is empty, change someone’s number — and the menu never says how the kitchen does it. Five verbs, and not one of them mentions an array, a tree or a swap. The contract is silent on machinery. Any substrate that honours it — chapter 4’s unsorted array, the heap of this chapter, structures this book will never build — is a priority queue. The min form mirrors the naming — extract-min, peek at the smallest key — and the two dialects are told apart honestly in the fourth section of this lesson.',
  },
  {
    kind: 'para',
    text: 'Now price each verb on the heap, because a contract without prices is a promise without a receipt. First, a small picture. A heap is a tidy register: the most urgent passenger is always parked at seat 1, and every level below knows its place. Looking costs nothing. Moving someone can break the tidiness — so every move owes a small repair walk. Now the prices, one verb at a time. peek is the cheapest verb the heap will ever answer. The max form stores its most urgent passenger permanently at index 1. That is the whole content of the **heap property** — lesson 6.1’s law that every node outranks its children. So peek reads seat 1 and is done: one read, O(1), no repair owed. isEmpty is cheaper still. One test of the count — does the register hold zero passengers, or more? The other three verbs all write. And every write on a heap risks the property. So every one of them ends in a sift. And the sift is bounded by the height: at most ⌊log₂ n⌋ levels of repair — which is 3 at the morning census of ten. insert writes the newcomer at seat n + 1 and sifts up. extract-max reads the root, moves the last leaf into the vacated seat 1, and sifts down. change-priority rewrites one seat’s key and then sifts exactly one way — up if the key was raised, down if it was lowered. Only one direction can have been broken.',
  },
  {
    kind: 'figure',
    caption: 'The ADT census plate: the priority queue’s five verbs — insert, extract-max, peek, isEmpty and change-priority — each named with what it does on the monsoon waitlist and what it costs on the heap. The two one-read verbs wear O(1) in emerald; the three sift-bounded verbs wear O(log n) in amber. The ledger line names the only bill worth counting, the height ⌊log₂ 10⌋ = 3.',
    svg: ds63AdtCensusSvg(),
  },
  {
    kind: 'para',
    text: 'Read the plate the way a builder reads it. Three verbs — insert, extract-max, change-priority — carry the amber pill. And the amber pill means the same thing every time. The verb writes. The write risks the heap property. The repair is a sift. And a sift walks parent-and-child seats along a single root path. On a complete tree of n nodes, that path is at most ⌊log₂ n⌋ levels long — which is 3 at the morning census. Two verbs — peek and isEmpty — carry the emerald pill. They pay nothing, because the heap’s shape already did the work in advance. The maximum lives at a fixed, known address. And the count is a number any honest register keeps. Can you see the pattern? Amber means a write. Emerald means a look. That asymmetry is the entire economic argument of the chapter. The heap pays a small repair bill on every change, so that the question “who is most urgent?” never costs a search. That is the whole trick. Really. Chapter 4’s array answered that question with the scan. The heap answers it before it is even asked.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'priority queue', def: 'The ADT that serves by key, not by arrival: insert, extract-max, peek and isEmpty, with change-priority as the fifth verb real waitlists need. Chapter 4 named it the member of the queue family that breaks the line on purpose.' },
      { term: 'insert', def: 'Add an element with its key. On the heap: write at seat n + 1, then sift up — at most ⌊log₂ n⌋ levels. Lesson 6.2’s witness booked Kiran 91 with exactly 2 swaps.' },
      { term: 'extract-max', def: 'Remove and return the element with the largest key. On the heap: read seat 1, move the last leaf to the root, then sift down. Lesson 6.2’s witness served Indrayani 96 with exactly 2 swaps.' },
      { term: 'peek', def: 'Return the most urgent element without removing it. On the heap: one read at index 1 — O(1) — because the heap property parks the maximum at a fixed seat. One look, and nothing is owed.' },
      { term: 'isEmpty', def: 'Ask whether the queue holds any element at all. One test of the count — O(1) on any honest representation. Nobody has to walk the list to answer it.' },
      { term: 'change-priority', def: 'Rewrite the key of an element already on the list, then repair: sift up if the key was raised, down if it was lowered — at most ⌊log₂ n⌋ levels. This lesson’s witness promotes Harsh in exactly 2 swaps.' },
      { term: 'the max form', def: 'The dialect this book’s waitlist rides: every node’s key ≥ its children’s, the maximum at the root, extract-max as the serve verb, and a raised key as the promoting change. The biggest sits on top.' },
      { term: 'the min form', def: 'The mirror dialect: every node’s key ≤ its children’s, the minimum at the root, extract-min as the serve verb. The schedulers’ earliest deadlines and Dijkstra’s nearest stations ride it.' },
    ],
  },
  {
    kind: 'para',
    text: 'The contract’s silence on machinery deserves one more look. That silence is what lets two substrates share one name — and the price table is where they differ. Chapter 4’s unsorted array is a legal priority queue: it can insert, extract-max, peek and isEmpty with the best of them. Its insert is even cheaper than the heap’s — one write at the end, O(1), no repair at all. Why? An array that keeps no order never has order repaired. change-priority is equally cheap on it, for the same reason: overwrite the key and walk away, no sift owed. But the serve verbs expose the whole difference. peek, on the unsorted array, is a scan — the maximum could sit anywhere, so finding it means visiting every seat. extract-max is the scan plus the removal: O(n), every serve, forever. The heap turns the ledger upside down. It pays O(log n) on every write, so that the reads it lives for cost one. That is not a violation of the contract. It is the contract’s whole point.',
  },
  {
    kind: 'table',
    caption: 'One contract, two substrates, two bills — the five verbs priced twice: on chapter 4’s unsorted array and on the heap',
    head: ['The verb', 'On 4.2’s unsorted array', 'On the heap', 'The law behind the difference'],
    rows: [
      ['insert', '$O(1)$ — one write at the end', '$O(\\log n)$ — write, then sift up', 'order kept is order repaired — the heap pays on arrival'],
      ['extract-max', '$O(n)$ — the scan of all candidates, every serve', '$O(\\log n)$ — one read, then sift down', 'the heap stores just enough order to serve with no searching at all'],
      ['peek', '$O(n)$ — the scan again: the maximum hides anywhere', '$O(1)$ — one read at seat 1', 'the heap property parks the maximum at a fixed address'],
      ['isEmpty', '$O(1)$ — one test of the count', '$O(1)$ — one test of the count', 'a count is a count, on any substrate at all'],
      ['change-priority', '$O(1)$ — overwrite the key, no order kept', '$O(\\log n)$ — rewrite, then sift one way', 'the heap must repair what the array never stored'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The representation-hidden clause — the heap is a private detail',
    text: 'Chapter 1’s law was never decoration. The desk’s caller — the clerk who shouts insert, extract-max, peek — never learns whether the waitlist lives in a plain array, a heap, or a chain of paper slips. The verbs are the public face. The prices are the fine print that decides which representation to rent. Chapter 4 rented the unsorted array and paid the scan on every serve. This chapter rents the heap and pays the height on every write. The ADT is the same object in both chapters — the same verbs, the same promises. And that is exactly why the improvement is honest: the contract did not change; the machinery did. When the Operating Systems book’s scheduler or the Algorithms book’s shortest-path walker calls extract on a priority structure, they too are speaking this lesson’s verbs. The coat differs. The contract is one.',
  },
  {
    kind: 'algorithm',
    title: 'The five verbs on the heap — the desk’s day in pseudocode',
    lines: [
      { code: 'PEEK(H): return H[1]', note: 'the maximum lives at seat 1 — the heap property is the address' },
      { code: 'ISEMPTY(H): return H.count = 0', note: 'one test of the count — no walk at all' },
      { code: 'INSERT(H, x): H.count ← H.count + 1 · H[H.count] ← x · SIFT-UP(H, H.count)', note: 'write at the next free seat, then repair upward' },
      { code: 'EXTRACT-MAX(H): best ← H[1] · H[1] ← H[H.count] · H.count ← H.count − 1 · SIFT-DOWN(H, 1) · return best', note: 'one read, the last leaf to the root, repair downward — 6.2’s witnessed serve' },
      { code: 'CHANGE-PRIORITY(H, i, k): H[i] ← k · if k raised the old key: SIFT-UP(H, i) · else: SIFT-DOWN(H, i)', note: 'rewrite one seat, then sift exactly one way — only one direction can be broken' },
    ],
    note: 'SIFT-UP and SIFT-DOWN are lesson 6.2’s discipline, invoked here as subroutines: the queue’s verbs are one line each beside the repairs they call. Every verb is one read or one write plus at most ⌊log₂ n⌋ levels of repair — the heap’s whole price list, and the height is 3 at the morning census.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. One morning at the desk — four verbs, one receipt',
    steps: [
      'Take the register exactly as the build left it: [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — ten passengers, a height of ⌊log₂ 10⌋ = 3, the count standing at 10.',
      'So, open the day with the two emerald verbs. isEmpty answers no — one test of the count, nothing else consulted. Then peek reads seat 1 and answers Indrayani 96 without touching the register. The medical emergency is the most urgent this morning. Finding her cost one read.',
      'Now, the arrival, recited from lesson 6.2’s witness as a price. Kiran 91 books the 11:40. The desk writes at seat 11, and the newcomer rides exactly 2 swaps up — over Jayant 26 (seat 11 → 5), then over Bhaskar 87 (seat 5 → 2) — stopping under Indrayani 96. The bill: 2 swaps against the height’s 3 levels.',
      'Check the serve, likewise witnessed. extract-max returns Indrayani 96 — one read — then repairs by moving the last leaf, Jayant 26, to the root and sifting down exactly 2 swaps: with Kiran 91 (Jayant rides seat 1 → 2), then with Bhaskar 87 (seat 2 → 5), landing [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — the pre-insert shape, with Kiran at the root where Indrayani stood.',
      'Hence the morning’s receipt: one test, one read, 2 swaps, 2 swaps — a whole working day priced at 4 swaps of repair. Chapter 4’s array would have run two scans, at 10 reads a serve on this census. The fifth verb, change-priority, waits for the next section’s witness.',
    ],
    answer: 'One morning’s honest receipt: isEmpty and peek cost one test and one read; the insert and the extract cost 2 swaps each — 4 swaps of repair for the whole day, against the scan’s 10 reads a serve.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three census misreads, named before they cost marks',
    text: 'A misread is a wrong price remembered with confidence. Here are the three, named before they cost marks. First, the heap does not make every verb O(1). The heap makes the reads it lives for cheap, and it charges the writes. insert, extract-max and change-priority all owe a sift — and the honest price of each is O(log n). A candidate who answers O(1) across the board has priced the root’s address — and forgotten the repair that keeps the address true. Second, extract-max is not a sort. One serve returns one passenger. Producing all ten in urgency order means ten serves, O(n log n) in full. The sorting family that fact funds is the Algorithms book’s subject — cross-referenced at 6.2’s close, never duplicated here. Third, change-priority is not a rebuild. The desk rewrites one seat and sifts along one path. Harsh’s promotion will cost 2 swaps, not the build’s 7 — because the rest of the heap never stopped being a heap.',
  },
  {
    kind: 'para',
    text: 'The census is closed, and the price list is public: two verbs free, three verbs priced at the height. What remains is the receipt the chapter was founded on — the promise chapter 4 wrote into its own confession, and chapter 5 repeated on the doorstep. The scan was priced at all n candidates per serve. The heap has just promised one read and ⌊log₂ n⌋ levels. The next section runs both structures on the same morning — and reads the debt paid in full.',
  },
]

/* Seat 6.3 — “The Priority Queue in Practice”. Part B: the builder
   ds63PromotionSvg() (the change-priority witness drawn: the built heap
   with Harsh 31 at seat 8 and his amber ancestor path; the two hops as
   zoomed subtrees — swap 1 with Divya 65 (seat 8 → 4), swap 2 with
   Bhaskar 87 (seat 4 → 2), the stop test under the root 96; and the
   after-state strip [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] with the
   three changed seats marked) + the MIDDLE third of the lesson: the
   improvement promise kept (4.2’s O(n) scan against the heap’s 2-swap
   witnessed serve, the serve derivation, the drain census) and the
   change-priority witness (the promotion walked swap by swap, the swap
   ledger, the pseudocode, the handle insight, Illustrations 2 and 3). */

/* ------------------------------------------------------------------ */
/* THE PROMOTION WITNESS — three panels and an after-state strip.      */
/* Panel 1: the built heap, ten passengers, with Harsh 31 at seat 8    */
/* highlighted amber and his ancestor path 8 → 4 → 2 → 1 dashed.      */
/* Panel 2: HOP 1 — the re-scored Harsh 92 under Divya 65 at seat 4,   */
/* the swap arrow with badge 1, the ghost of the next parent.         */
/* Panel 3: HOP 2 and the stop — Harsh 92 under Bhaskar 87 at seat 2, */
/* the swap arrow with badge 2, the root Indrayani 96 above. The       */
/* strip: the after-state with seats 2, 4 and 8 marked as changed.     */
/* ------------------------------------------------------------------ */
function ds63PromotionSvg(): string {
  const W = 1000
  const H = 522

  /* a passenger box: width computed from its label */
  const box = (cx: number, cy: number, label: string, fill: string, stroke: string, ink: string, dashed: boolean): string => {
    const w = label.length * 6.6 + 14
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + (cy - 13) + '" width="' + w + '" height="26" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"' + (dashed ? ' stroke-dasharray="5 3"' : '') + '/>' +
      '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + ink + '">' + label + '</text>'
    )
  }

  const seatTag = (cx: number, cy: number, n: string): string =>
    '<text x="' + cx + '" y="' + cy + '" text-anchor="middle" font-size="10.5" fill="#64748b">seat ' + n + '</text>'

  const edge = (x1: number, y1: number, x2: number, y2: number, color: string, dash: boolean): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (dash ? '2' : '1.3') + '"' + (dash ? ' stroke-dasharray="5 3"' : '') + '/>'

  /* a step badge: dark ink on a light disc, r = 11 */
  const badge = (cx: number, cy: number, n: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>'

  /* panel 1 — the built heap with the ancestor path */
  const p1 =
    '<rect x="24" y="70" width="332" height="328" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="94" font-size="12.5" font-weight="700" fill="#1e293b">BEFORE — the built heap</text>' +
    edge(190, 148, 124, 188, '#d97706', true) + edge(124, 212, 88, 252, '#d97706', true) + edge(88, 276, 56, 316, '#d97706', true) +
    edge(190, 148, 258, 188, '#64748b', false) + edge(124, 212, 156, 252, '#64748b', false) +
    edge(258, 212, 224, 252, '#64748b', false) + edge(258, 212, 292, 252, '#64748b', false) +
    edge(88, 276, 124, 316, '#64748b', false) + edge(156, 276, 190, 316, '#64748b', false) +
    seatTag(190, 112, '1') + seatTag(124, 176, '2') + seatTag(258, 176, '3') +
    seatTag(88, 240, '4') + seatTag(156, 240, '5') + seatTag(224, 240, '6') + seatTag(292, 240, '7') +
    seatTag(56, 304, '8') + seatTag(124, 304, '9') + seatTag(190, 304, '10') +
    box(190, 134, 'Indrayani 96', '#e2e8f0', '#2563eb', '#1e293b', false) +
    box(124, 198, 'Bhaskar 87', '#e2e8f0', '#d97706', '#1e293b', false) +
    box(258, 198, 'Gauri 74', '#e2e8f0', '#64748b', '#1e293b', false) +
    box(88, 262, 'Divya 65', '#e2e8f0', '#d97706', '#1e293b', false) +
    box(156, 262, 'Jayant 26', '#e2e8f0', '#64748b', '#1e293b', false) +
    box(224, 262, 'Farid 53', '#e2e8f0', '#64748b', '#1e293b', false) +
    box(292, 262, 'Chinmay 19', '#e2e8f0', '#64748b', '#1e293b', false) +
    box(56, 326, 'Harsh 31', '#d97706', '#d97706', '#ffffff', false) +
    box(124, 326, 'Anaya 42', '#e2e8f0', '#64748b', '#1e293b', false) +
    box(190, 326, 'Esha 8', '#e2e8f0', '#64748b', '#1e293b', false) +
    '<text x="36" y="370" font-size="12" fill="#334155">Harsh’s ancestor path — seat 8 up to the root —</text>' +
    '<text x="36" y="388" font-size="12" fill="#334155">drawn amber; the re-score lands on him overnight.</text>'

  /* panel 2 — hop 1: the test at seat 4 */
  const p2 =
    '<rect x="372" y="70" width="292" height="328" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="384" y="94" font-size="12.5" font-weight="700" fill="#1e293b">HOP 1 — the test at seat 4</text>' +
    seatTag(518, 112, '2 · next') +
    edge(518, 145, 518, 158, '#94a3b8', true) +
    box(518, 132, 'Bhaskar 87', '#e2e8f0', '#94a3b8', '#64748b', true) +
    edge(503, 210, 452, 262, '#64748b', false) + edge(533, 210, 584, 262, '#64748b', false) +
    seatTag(518, 176, 'seat 4') + seatTag(444, 266, 'seat 8') + seatTag(592, 266, 'seat 9') +
    '<line x1="428" y1="258" x2="490" y2="214" stroke="#d97706" stroke-width="1.8" marker-start="url(#ds63h)" marker-end="url(#ds63h)"/>' +
    badge(414, 248, '1') +
    box(518, 196, 'Divya 65', '#e2e8f0', '#d97706', '#1e293b', false) +
    box(444, 286, 'Harsh 92', '#d97706', '#d97706', '#ffffff', false) +
    box(592, 286, 'Anaya 42', '#e2e8f0', '#64748b', '#1e293b', false) +
    '<text x="384" y="326" font-size="12" fill="#1e293b">the write: seat 8 re-scored 31 → 92</text>' +
    '<text x="384" y="346" font-size="12" fill="#1e293b">the test: Harsh 92 vs Divya 65 — 92 wins</text>' +
    '<text x="384" y="366" font-size="12" fill="#334155">swap 1: Harsh rides 8 → 4 · Divya to 8</text>'

  /* panel 3 — hop 2 and the stop */
  const p3 =
    '<rect x="680" y="70" width="296" height="328" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="692" y="94" font-size="12.5" font-weight="700" fill="#1e293b">HOP 2 and the stop — seat 2</text>' +
    seatTag(828, 112, 'seat 1 · the root') +
    edge(828, 148, 828, 172, '#64748b', false) +
    edge(813, 210, 762, 262, '#64748b', false) + edge(843, 210, 896, 262, '#64748b', false) +
    seatTag(828, 176, 'seat 2') + seatTag(754, 266, 'seat 4') + seatTag(898, 266, 'seat 5') +
    '<line x1="738" y1="258" x2="800" y2="214" stroke="#d97706" stroke-width="1.8" marker-start="url(#ds63h)" marker-end="url(#ds63h)"/>' +
    badge(724, 248, '2') +
    box(828, 134, 'Indrayani 96', '#e2e8f0', '#2563eb', '#1e293b', false) +
    box(828, 198, 'Bhaskar 87', '#e2e8f0', '#d97706', '#1e293b', false) +
    box(754, 286, 'Harsh 92', '#d97706', '#d97706', '#ffffff', false) +
    box(898, 286, 'Jayant 26', '#e2e8f0', '#64748b', '#1e293b', false) +
    '<text x="692" y="326" font-size="12" fill="#1e293b">the test: Harsh 92 vs Bhaskar 87 — 92 wins</text>' +
    '<text x="692" y="346" font-size="12" fill="#1e293b">swap 2: Harsh rides 4 → 2 · Bhaskar to 4</text>' +
    '<text x="692" y="366" font-size="12" fill="#334155">the stop: 92 under the root 96 — 2 swaps</text>'

  /* the after-state strip — ten cells, three changed */
  const after: string[] = ['Indrayani 96', 'Harsh 92', 'Gauri 74', 'Bhaskar 87', 'Jayant 26', 'Farid 53', 'Chinmay 19', 'Divya 65', 'Anaya 42', 'Esha 8']
  const changed = [false, true, false, true, false, false, false, true, false, false]
  let strip =
    '<text x="20" y="430" font-size="12" font-weight="700" fill="#1e293b">the after-state — [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] · three seats changed (2, 4, 8) · the root untouched</text>'
  for (let i = 0; i < 10; i++) {
    const cx = 63 + i * 94 + 44
    const score = after[i].split(' ')[1]
    const name = after[i].split(' ')[0]
    strip +=
      '<text x="' + cx + '" y="' + 444 + '" text-anchor="middle" font-size="10.5" fill="#64748b">' + (i + 1) + '</text>' +
      '<rect x="' + (63 + i * 94) + '" y="' + 450 + '" width="88" height="56" rx="6" fill="' + (changed[i] ? '#e2e8f0' : 'none') + '" stroke="' + (changed[i] ? '#d97706' : '#94a3b8') + '" stroke-width="' + (changed[i] ? '2' : '1.2') + '"/>' +
      '<text x="' + cx + '" y="' + 474 + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + score + '</text>' +
      '<text x="' + cx + '" y="' + 494 + '" text-anchor="middle" font-size="10.5" fill="#64748b">' + name + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The change-priority witness in three panels and an after-state strip: first, the built heap with Harsh 31 highlighted at seat 8 and his amber ancestor path over Divya 65 at seat 4, Bhaskar 87 at seat 2 and the root Indrayani 96 at seat 1; second, hop one — the re-scored Harsh 92 tested against his parent Divya 65 at seat 4, the comparison won, the swap sending Harsh to seat 4 and Divya to seat 8; third, hop two and the stop — Harsh 92 tested against Bhaskar 87 at seat 2, the swap sending Harsh to seat 2, and the root 96 winning the final test, the walk ending at exactly 2 swaps; the strip reads the after-state 96, 92, 74, 87, 26, 53, 19, 65, 42, 8 with seats 2, 4 and 8 marked as the three changed seats." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<defs><marker id="ds63h" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker></defs>' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The change-priority witness — Harsh’s overnight promotion</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">re-scored 92 at seat 8, Harsh rides two sift-up swaps — over Divya 65, then over Bhaskar 87 — and stops under the root Indrayani 96</text>' +
    p1 + p2 + p3 +
    strip +
    '</svg>'
  )
}

export const blocks63b: Block[] = [
  { kind: 'heading', text: 'The promise kept — what one serve honestly costs' },

  {
    kind: 'para',
    text: 'Say the debt in full before paying it, because the promise was written in a specific place. Lesson 4.2 shipped the priority queue on its naive substrate — the unsorted array — and priced the serve without blinking. Serve-the-highest must find the highest. An unsorted array stores no order at all. So any unvisited passenger might be the one wanted, and the scan must visit every remaining seat. At the morning census of n = 10 that is 10 reads a serve. At eleven strong, it is 11. And the drain compounds it. The **drain** — serving the whole list dry, one serve after another — costs 10 + 9 + ⋯ + 1 visits, the quadratic bill chapter 4 pinned as 1 + 2 + ⋯ + n in general. Chapter 4 named the escape as a doorstep: chapter 6’s heap, serving in O(log n). Chapter 5 stood on that doorstep and pointed at the complete tree’s height. The debt has sat on the books for two chapters. It comes due now.',
  },
  {
    kind: 'derivation',
    title: 'The serve, priced twice — the scan against the sift',
    statement: 'One verb — extract-max, the serve — priced on the two substrates of the same morning list. The comparison is the chapter’s founding receipt, and every step of it is a law this book has already pinned.',
    steps: [
      { label: 'The scan’s price', formula: 'n \\text{ reads}', explanation: 'On the unsorted array no order is stored, so the maximum could sit at any of the n seats. The scan visits every candidate — 10 reads at the morning census, every serve — and the bill grows by one with every booking.' },
      { label: 'The heap’s read', formula: '1 \\text{ read}', explanation: 'On the heap the maximum is not found — it is parked. The heap property keeps the most urgent passenger at index 1, so the serve begins with one read at a fixed address.' },
      { label: 'The heap’s repair', formula: '\\lfloor \\log_2 n \\rfloor \\text{ levels}', explanation: 'The read empties seat 1. The last leaf moves up to fill it. The sift down walks one level at a time toward the leaves — at most the height, ⌊log₂ 10⌋ = 3 at the morning census.' },
      { label: 'The receipt', formula: 'n \\text{ reads} \\;\\text{against}\\; 1 + \\lfloor \\log_2 n \\rfloor', explanation: 'The scan’s bill is tied to the census; the heap’s bill is tied to the height. Ten reads against one read plus at most three levels — O(n) against O(log n) — the promise chapter 4 wrote, and this chapter keeps.' },
    ],
    result: 'extract-max costs n reads on the unsorted array and 1 read plus at most ⌊log₂ n⌋ levels of repair on the heap: at the morning census, 10 against at most 3 — and the witnessed serve spent 2 swaps, under the bound with one level to spare.',
  },
  {
    kind: 'para',
    text: 'The bound is not the news. The witness is. Lesson 6.2 ran the serve with the whole class watching: Kiran’s emergency booking aboard, the register eleven strong, Indrayani 96 at the root. The desk served her — one read at seat 1 — then moved the last leaf, Jayant 26, into the vacated root to sift down. Swapping with Kiran 91 (Jayant rides seat 1 → 2), then with Bhaskar 87 (seat 2 → 5), stopping at seat 5 with the property restored. The register read [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Two swaps — on a serve the scan would have priced at a walk of every candidate. The heap never hunts for the top. It knows the address, then it tidies up. Set the two bills side by side, and the promise is paid in one line: the scan 10 against the heap’s 2 swaps. The debt was priced at the morning census of ten. The repair was witnessed on the live serve. And even the bound’s 3 levels went unspent.',
  },
  {
    kind: 'table',
    caption: 'One serve, three bills — the same verb priced as debt, bound and witness',
    head: ['The bill', 'What it counts', 'At the morning census', 'The law behind it'],
    rows: [
      ['the 4.2 scan', 'reads to find the maximum on the unsorted array', '10 — every candidate, every serve', 'no order stored, so no seat can be skipped'],
      ['the heap’s bound', 'the read plus the repair’s worst walk', '1 read + at most ⌊log₂ 10⌋ = 3 levels', 'the sift walks one root path of the complete tree'],
      ['the witnessed serve', 'lesson 6.2’s extract-max, counted swap by swap', '1 read + exactly 2 swaps', 'Jayant’s 26 met Kiran 91, then Bhaskar 87, and stopped'],
    ],
  },
  {
    kind: 'formula',
    name: 'The serve price on the heap',
    latex: 'T_{\\text{serve}} \\;=\\; \\underbrace{1}_{\\text{the read}} \\;+\\; \\underbrace{\\lfloor \\log_2 n \\rfloor}_{\\text{the repair}} \\;=\\; O(\\log n)',
    note: 'One read at the root’s fixed address, plus a sift down a single root path of at most the height: 1 + ⌊log₂ 10⌋ = at most 4 counted moves at the morning census, against the scan’s 10 reads. And the drain compounds the difference: 10 serves cost the scan 10 + 9 + ⋯ + 1 = 55 reads, and cost the heap at most 3 levels a serve.',
  },
  {
    kind: 'para',
    text: 'The gap is not a constant. It is a growth law — and the growth law is what makes the promise structural rather than lucky. The scan’s bill is tied to the census: every booking adds a seat the next serve must visit. The heap’s bill is tied to the height: a booking adds a seat and usually nothing else. The height moves only when a whole level fills completely. So the census can double and double again, while the repair gains a single level each time it doubles. That is the shape of the two curves — linear against logarithmic. And it is why the drain differs even more than the serve. Chapter 4’s array pays 10 + 9 + ⋯ + 1 = 55 reads to serve the morning list dry. The heap pays one read a serve, plus at most 3 levels of repair on each of the ten serves — at most 30 level-walks in all, and the bound only shrinks as the list empties. One serve at a time, the difference is a factor. A whole drain at a time, it is a change of order: O(n²) against O(n log n), the promise compounding exactly as chapter 4 feared and chapter 6 promised.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE PROMISE KEPT — the serve grows with the height, not the census',
    text: 'Chapter 4’s confession was O(n) per serve on the unsorted array. The promise standing at its door was O(log n). The heap keeps it by construction: extract-max is one read at a fixed address, plus a sift down a single root path of a complete tree — and a complete tree of n nodes has height ⌊log₂ n⌋. That is 3 at the morning census of ten, and one more each time the census doubles. The witnessed serve spent 2 swaps. Nothing about the heap is lucky. The height law is chapter 5’s. The address arithmetic is chapter 5’s. The sift discipline is lesson 6.2’s. The improvement is the complete tree’s shape doing what it was always going to do. The debt named in chapter 4 is paid here, in full, with the receipt printed above.',
  },
  {
    kind: 'para',
    text: 'Honesty demands the other column of the ledger be printed too, because the heap did not win every price in the census. The unsorted array still inserts in O(1) — one write, no repair — where the heap pays a sift up on every booking. Lesson 6.2 pinned the same asymmetry inside a single structure: the bottom-up build’s 7 swaps against the naive insert-each path’s 8, on the same ten names. And the gap only grows with the census. So the heap is not cheaper than chapter 4’s array at everything. It is cheaper at the verbs the railway actually lives on. Picture a waitlist that books a passenger once and serves them once. On the array it pays insert O(1) plus extract O(n). On the heap it pays insert O(log n) plus extract O(log n). On paper that is a wash. The win arrives the moment the register is served again and again while new bookings keep arriving. The verb that repeats is the verb the heap makes cheap. And the railway’s day is built on repeats: book rarely, serve constantly. The economic argument was never “the heap is faster”. It is “the heap prices the verb you repeat”.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One serve, two bills — walking the scan against the sift',
    steps: [
      'Take the morning list in its arrival order — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — the register exactly as chapter 4’s unsorted array holds it. Then ask both substrates the same question: serve the most urgent.',
      'So, walk the 4.2 bill. The scan opens at seat 1 — Anaya 42, not the top — and cannot skip a seat, because an unsorted array promises nothing about the seats not yet read. Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31 — then Indrayani 96 at the ninth seat, the leader so far. And still the tenth visit is owed: Jayant 26. The scan closes at 10 reads — every serve, at this census, forever.',
      'Now, the heap’s bill, as lesson 6.2 witnessed it live. One read at seat 1 returns Indrayani 96 — the medical emergency, served. The repair that follows is a sift down a single root path: the last leaf to the vacated seat, then exactly 2 swaps on the witnessed register — with Kiran 91, then with Bhaskar 87 — inside the height’s 3-level bound, with one level to spare.',
      'Check the ledger: 10 reads against 1 read plus 2 swaps. And the shape of the growth differs even more than the numbers do. The scan’s next booking adds a seat to visit on every future serve. The heap’s next booking adds nothing to any repair — until a whole level fills.',
      'Hence the promise kept, stated as a receipt. Chapter 4 paid n reads to know who is most urgent. The heap pays one read to know it, and ⌊log₂ n⌋ levels to forget it cleanly. The debt was named at the doorstep — and collected in two swaps.',
    ],
    answer: 'The scan walks all 10 candidates — 10 reads, every serve; the heap reads the root once and repairs in 2 swaps on the witnessed serve, inside the ⌊log₂ 10⌋ = 3-level bound — 10 against 2, the promise kept.',
  },

  { kind: 'heading', text: 'The change-priority witness — a promotion overnight' },

  {
    kind: 'para',
    text: 'The census listed a fifth verb, and it is the verb no real waitlist can live without. Conditions change. The passenger who booked yesterday with a mild score is tonight in distress. The desk must re-score the booking — same passenger, same seat on the list, new key. change-priority is that verb: rewrite the key of an element already on the list, then repair. The repair has a direction, and the direction is decided by one comparison. A raised key can only have broken the property upward — the seat’s new key may now outrank its parent — so the repair sifts up. A lowered key can only have broken it downward — the seat may now be outranked by its children — so the repair sifts down. One verb, two directions. Either way, the walk is the same single root path, bounded by the height: at most ⌊log₂ n⌋ levels, which is 3 at the morning census. No other seat is touched. No rebuild is owed. And the rest of the heap never stopped being a heap. One comparison decides the direction. That is the whole rule.',
  },
  {
    kind: 'para',
    text: 'The witness is the chapter’s quietest passenger. Harsh booked with a score of 31. The built register seats him at index 8, in the bottom storey — under Divya 65 at index 4, under Bhaskar 87 at index 2, under the root Indrayani 96. Overnight his condition worsens, and the desk re-scores him at 92. The write itself is one assignment: seat 8 now reads 92. Then the property asks its one question of the seat’s parent: 92 against Divya’s 65. The parent loses. The promotion begins. Watch him climb, one parent at a time.',
  },
  {
    kind: 'figure',
    caption: 'The change-priority witness plate: the built heap with Harsh 31 at seat 8 and his amber ancestor path — over Divya 65 at seat 4, Bhaskar 87 at seat 2, the root Indrayani 96 at seat 1. Then the two hops drawn one at a time: swap 1 with Divya (Harsh rides seat 8 → 4), swap 2 with Bhaskar (seat 4 → 2), the stop test under the root — and the after-state strip [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] with the three changed seats marked.',
    svg: ds63PromotionSvg(),
  },
  {
    kind: 'table',
    caption: 'The promotion’s swap ledger — two hops, two passengers apiece, one stop test',
    head: ['The step', 'The comparison', 'The swap', 'The register after'],
    rows: [
      ['the write', 'seat 8 re-scored: Harsh 31 → 92', 'none yet — one assignment at seat 8', 'the parent Divya 65 at seat 4 is now outranked'],
      ['swap 1', 'Harsh 92 against parent Divya 65 at seat 4', 'Harsh ↔ Divya — Harsh seat 8 → 4, Divya down to 8', 'the next parent: Bhaskar 87 at seat 2'],
      ['swap 2', 'Harsh 92 against parent Bhaskar 87 at seat 2', 'Harsh ↔ Bhaskar — Harsh seat 4 → 2, Bhaskar down to 4', 'the next parent: the root Indrayani 96 at seat 1'],
      ['the stop', 'Harsh 92 against the root Indrayani 96', 'none — 92 falls short, the property holds', 'Harsh lands at seat 2, under the root — exactly 2 swaps'],
    ],
  },
  {
    kind: 'algorithm',
    title: 'CHANGE-PRIORITY, the raised form — the promotion in five lines',
    lines: [
      { code: 'CHANGE-PRIORITY-UP(H, i, k):', note: 'the raised form — i is the seat of the passenger, k the new, larger key' },
      { code: '  H[i] ← k', note: 'the write: one assignment at the known seat' },
      { code: '  while i > 1 and H[i] > H[⌊i/2⌋]:', note: 'the parent test — PARENT(i) = ⌊i/2⌋, chapter 5’s arithmetic' },
      { code: '    swap H[i] with H[⌊i/2⌋] · i ← ⌊i/2⌋', note: 'the hop: both passengers named, the seat climbs one level' },
      { code: '  return — the walk ends at the root or under a larger parent', note: 'Harsh’s walk: 92 over 65, over 87, stops under 96 — 2 swaps' },
    ],
    note: 'The lowered form is the mirror image — rewrite the key, then SIFT-DOWN, comparing the seat against its larger child, exactly lesson 6.2’s discipline. Either direction, the walk is one root path: at most ⌊log₂ n⌋ levels, 3 at the morning census, and Harsh’s promotion spent 2.',
  },
  {
    kind: 'para',
    text: 'Read the after-state the way the last section will teach you to read it — like an examiner. The register after the promotion is [Indrayani 96, Harsh 92, Gauri 74, Bhaskar 87, Jayant 26, Farid 53, Chinmay 19, Divya 65, Anaya 42, Esha 8]. Exactly three seats changed: seat 2 now holds Harsh 92, seat 4 now holds Bhaskar 87, seat 8 now holds Divya 65. Every other passenger stands where the build left them. The root did not move. The promotion never touched the root, because the stop test is honest: 92 falls short of 96. So the sift halts one level under the top, and Indrayani’s medical emergency keeps its place at the head of the list. Two swaps, three seats written, one root untouched — that is the full cost of re-scoring a passenger whose condition changed overnight.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The handle — the hidden clause in change-priority’s price',
    text: 'The pseudocode says “i is the seat” — and quietly hides a real-world problem the contract cannot ignore. How does the desk know Harsh sits at seat 8? The heap certainly will not say. It stores passengers by the heap’s order, not by name. Finding Harsh by name is a scan of all n seats — the very walk the heap exists to avoid. Real implementations keep a **handle**: a small map from passenger to seat, kept fresh on every swap. When Harsh and Divya exchange seats, the handle for each is rewritten alongside the payload. The handle is extra bookkeeping — a second small structure riding beside the heap. It is the honest fine print on the fifth verb: change-priority is O(log n) once the seat is known, and knowing the seat is the handle’s job, not the heap’s. Chapter 7’s hash table is the structure that will make the lookup itself cheap — a doorstep this lesson names without crossing.',
  },
  {
    kind: 'para',
    text: 'Before the section closes, give the mirror direction its own sentence, because examiners love the symmetry. Suppose Harsh’s condition had improved overnight — the score lowered rather than raised. Then the repair would sift down instead. The seat’s key is compared against its larger child, and swapped if the child wins — and again, along the same kind of single root path toward the leaves, at most ⌊log₂ n⌋ levels. The verb is one. The directions are two. And the direction is decided by the single comparison between the old key and the new. That is why the census could price change-priority once, at O(log n), and be honest about both directions. The Dijkstra cross-reference in the next section rides exactly this mirror: on the min form, it is the lowered key that promotes.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The promotion, hop by hop — both passengers named',
    steps: [
      'Take the built register — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — and the overnight re-score: seat 8, Harsh, 31 → 92. One write. And at once the property has a question for seat 4.',
      'So, the first comparison: the re-scored seat 8 against its parent — PARENT(8) = ⌊8/2⌋ = 4, Divya 65. Harsh’s 92 outranks her. And the max form cannot tolerate a child outranking a parent, so the first swap is forced: Harsh and Divya exchange seats, Harsh riding 8 → 4, Divya settling at 8.',
      'Now, the second comparison: the new seat 4 against its parent — PARENT(4) = ⌊4/2⌋ = 2, Bhaskar 87. Harsh’s 92 outranks 87 as well, so the second swap fires: Harsh rides 4 → 2, Bhaskar settling at 4.',
      'Check the stop: the new seat 2 against its parent — PARENT(2) = ⌊2/2⌋ = 1, the root Indrayani 96. Harsh’s 92 falls short. The while-condition fails, and the sift halts: Harsh lands at seat 2, one level under the root, the property restored everywhere.',
      'Hence the full walk: two comparisons won, two swaps spent, both passengers named at each hop — over Divya 65, then over Bhaskar 87. The after-state reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8]: three seats changed, the root untouched, and the whole re-score priced at 2 swaps against the height’s 3 levels.',
    ],
    answer: 'Harsh’s promotion costs exactly 2 swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2) — and stops under the root Indrayani 96; the register reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
  },
  {
    kind: 'para',
    text: 'So the fifth verb is witnessed, and the census closes with every price paid and every walk named. The heap has now shown you its whole working day — booking, serving, re-scoring. And every bill came back the same shape: one read or one write, plus at most the height in repair. What remains is to look up from the railway desk and admit what the structure already is: the same machine half the computing world runs on, wearing other coats. The schedulers ride it. The shortest-path walkers ride it. The next section names the dialects honestly — and points at the books that own them.',
  },
]

/* Seat 6.3 — “The Priority Queue in Practice”. Part C: the two
   SOLUTION builders — ds63CostCurveSvg() (the per-serve chart: the 4.2
   scan’s reads growing linearly with the census against the heap
   repair’s ⌊log₂ n⌋ step line, the witnessed 2-swap serve ringed at
   n = 11, and the drain ledger 55 reads against at most 30 level-walks)
   and ds63CrossRefSvg() (the cross-reference map: the monsoon waitlist
   heap in this book, the Operating Systems book’s ready queue, the
   Algorithms book’s Dijkstra frontier — max form, min form, the
   comparison flipped) + the LAST third: the two dialects and the
   cross-references, the after-state census (the standing exam register,
   Illustration 4, the chapter 7 hash-table doorstep), the quiz (pinned
   key [2, 0, 0, 1, 3]) and the exercises (6 questions across L1/L2/L3). */

/* ------------------------------------------------------------------ */
/* THE COST CURVE (solution figure) — left panel: one serve priced     */
/* as the census grows, the scan’s reads climbing linearly (red)      */
/* against the heap repair’s ⌊log₂ n⌋ levels stepping up (emerald),   */
/* with the witnessed 2-swap serve ringed in amber at n = 11. Right    */
/* panel: the drain ledger — the array’s 10 + 9 + ⋯ + 1 = 55 reads    */
/* against the heap’s at most 30 level-walks.                         */
/* ------------------------------------------------------------------ */
function ds63CostCurveSvg(): string {
  const W = 960
  const H = 480

  const x = (n: number): number => 76 + (n - 1) * 48
  const y = (c: number): number => 400 - c * 23

  const scanPts: string[] = []
  const heapPts: string[] = []
  for (let n = 1; n <= 11; n++) {
    scanPts.push(x(n) + ',' + y(n))
    const lvl = n === 1 ? 0 : n <= 3 ? 1 : n <= 7 ? 2 : 3
    heapPts.push(x(n) + ',' + y(lvl))
  }

  const scanDots: string[] = []
  const heapDots: string[] = []
  for (let n = 1; n <= 11; n++) {
    scanDots.push('<circle cx="' + x(n) + '" cy="' + y(n) + '" r="3.4" fill="#dc2626"/>')
    const lvl = n === 1 ? 0 : n <= 3 ? 1 : n <= 7 ? 2 : 3
    heapDots.push('<circle cx="' + x(n) + '" cy="' + y(lvl) + '" r="3.4" fill="#059669"/>')
  }

  let ticks = ''
  for (let n = 1; n <= 11; n++) {
    ticks += '<text x="' + x(n) + '" y="418" text-anchor="middle" font-size="10.5" fill="#64748b">' + n + '</text>'
  }
  let yticks = ''
  for (const c of [0, 2, 4, 6, 8, 10]) {
    yticks +=
      '<line x1="66" y1="' + y(c) + '" x2="70" y2="' + y(c) + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="60" y="' + (y(c) + 4) + '" text-anchor="end" font-size="10.5" fill="#64748b">' + c + '</text>'
  }

  const p1 =
    '<rect x="24" y="66" width="588" height="376" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="90" font-size="13" font-weight="700" fill="#1e293b">ONE SERVE, PRICED AS THE CENSUS GROWS</text>' +
    '<line x1="36" y1="108" x2="62" y2="108" stroke="#dc2626" stroke-width="2"/>' +
    '<text x="68" y="112" font-size="12" fill="#334155">the 4.2 scan — n reads a serve</text>' +
    '<line x1="36" y1="126" x2="62" y2="126" stroke="#059669" stroke-width="2"/>' +
    '<text x="68" y="130" font-size="12" fill="#334155">the heap repair — at most ⌊log₂ n⌋ levels</text>' +
    '<circle cx="49" cy="144" r="5.5" fill="none" stroke="#d97706" stroke-width="2"/>' +
    '<text x="68" y="148" font-size="12" fill="#334155">the witnessed serve — 2 swaps, at n = 11</text>' +
    '<line x1="70" y1="168" x2="70" y2="404" stroke="#64748b" stroke-width="1.4"/>' +
    '<line x1="66" y1="400" x2="574" y2="400" stroke="#64748b" stroke-width="1.4"/>' +
    yticks + ticks +
    '<text x="44" y="290" transform="rotate(-90 44 290)" text-anchor="middle" font-size="11" fill="#64748b">per-serve cost — reads or swap-levels</text>' +
    '<text x="316" y="436" text-anchor="middle" font-size="11" fill="#64748b">the waitlist census n — passengers on the list</text>' +
    '<polyline points="' + scanPts.join(' ') + '" fill="none" stroke="#dc2626" stroke-width="2"/>' +
    '<polyline points="' + heapPts.join(' ') + '" fill="none" stroke="#059669" stroke-width="2"/>' +
    scanDots.join('') + heapDots.join('') +
    '<circle cx="' + x(11) + '" cy="' + y(2) + '" r="6.5" fill="none" stroke="#d97706" stroke-width="2"/>' +
    '<text x="548" y="376" text-anchor="end" font-size="12" font-weight="700" fill="#d97706">the witnessed serve — 2 swaps</text>' +
    '<text x="418" y="242" font-size="12" font-weight="700" fill="#dc2626">the scan — n reads a serve</text>' +
    '<text x="392" y="320" font-size="12" font-weight="700" fill="#059669">the repair — ⌊log₂ n⌋ levels</text>'

  const p2 =
    '<rect x="628" y="66" width="308" height="376" rx="8" fill="none" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="640" y="90" font-size="13" font-weight="700" fill="#1e293b">DRAINING THE LIST — 10 serves</text>' +
    '<text x="640" y="124" font-size="12.5" font-weight="700" fill="#1e293b">the 4.2 array</text>' +
    '<text x="640" y="144" font-size="12" fill="#334155">10 + 9 + ⋯ + 1 = 55 reads to serve all ten</text>' +
    '<text x="640" y="162" font-size="12" fill="#64748b">quadratic across the drain — ch.4’s pinned sum</text>' +
    '<text x="640" y="198" font-size="12.5" font-weight="700" fill="#1e293b">the heap</text>' +
    '<text x="640" y="218" font-size="12" fill="#334155">one read a serve, at most 3 levels a repair</text>' +
    '<text x="640" y="236" font-size="12" fill="#64748b">at most 30 level-walks in all — O(n log n)</text>' +
    '<rect x="648" y="258" width="128" height="64" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>' +
    '<text x="712" y="288" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">55 reads</text>' +
    '<text x="712" y="308" text-anchor="middle" font-size="10.5" fill="#64748b">the array’s whole drain</text>' +
    '<rect x="788" y="258" width="128" height="64" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>' +
    '<text x="852" y="288" text-anchor="middle" font-size="14" font-weight="700" fill="#059669">at most 30</text>' +
    '<text x="852" y="308" text-anchor="middle" font-size="10.5" fill="#64748b">the heap’s whole drain</text>' +
    '<text x="640" y="354" font-size="12" fill="#334155">double the census: the scan’s bill doubles,</text>' +
    '<text x="640" y="372" font-size="12" fill="#334155">and the repair gains a single level.</text>' +
    '<text x="640" y="404" font-size="12.5" font-weight="700" fill="#1e293b">the gap widens by construction.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost curve for one serve and for the whole drain: on the left, the 4.2 scan’s reads climbing linearly with the census from 1 read at one passenger to 11 reads at eleven, against the heap repair’s floor of log base 2 of n levels stepping from zero to 3, with the witnessed serve of 2 swaps ringed in amber at eleven passengers; on the right, the drain ledger — the array’s ten plus nine down to one, 55 reads in all, against the heap’s one read a serve and at most 3 levels of repair, at most 30 level-walks — and the law that doubling the census doubles the scan while the repair gains a single level." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The promise, drawn — the linear scan against the logarithmic repair</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">one serve priced as the waitlist grows, and the morning list of ten served dry on both substrates</text>' +
    p1 + p2 +
    '<text x="24" y="466" font-size="12" fill="#334155">the promise kept: the serve grows with the height, not the census — O(log n) against O(n), and the drain O(n log n) against O(n²)</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE CROSS-REFERENCE MAP (solution figure) — three panels: this      */
/* book’s monsoon waitlist (the max form, Indrayani 96 at the root,   */
/* extract-max, a raised key promotes); the Operating Systems book’s   */
/* ready queue (the highest-priority process served first —           */
/* extract-max in another coat, deadline policies riding the min      */
/* form); the Algorithms book’s Dijkstra frontier (the nearest        */
/* station first — extract-min, decrease-key promotes). The strip:    */
/* one machinery, the comparison flipped.                             */
/* ------------------------------------------------------------------ */
function ds63CrossRefSvg(): string {
  const W = 980
  const H = 500

  const box = (cx: number, cy: number, label: string, fill: string, stroke: string, ink: string): string => {
    const w = label.length * 6.4 + 14
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + (cy - 13) + '" width="' + w + '" height="26" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>' +
      '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + ink + '">' + label + '</text>'
    )
  }

  const chip = (cx: number, cy: number, label: string): string => {
    const w = label.length * 7.2 + 22
    return (
      '<rect x="' + (cx - w / 2) + '" y="' + cy + '" width="' + w + '" height="26" rx="13" fill="#2563eb"/>' +
      '<text x="' + cx + '" y="' + (cy + 17.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const edge = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#64748b" stroke-width="1.2"/>'

  const panel = (px: number, book: string, bookInk: string, system: string, root: string, childL: string, childR: string, verb: string, d1: string, d2: string, c1: string, c2: string, tag: string, tagInk: string): string =>
    '<rect x="' + (px - 150) + '" y="70" width="300" height="360" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<rect x="' + (px - 150) + '" y="70" width="300" height="34" rx="8" fill="#e2e8f0"/>' +
    '<text x="' + px + '" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + bookInk + '">' + book + '</text>' +
    '<text x="' + px + '" y="130" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">' + system + '</text>' +
    edge(px, 194, px - 72, 244) + edge(px, 194, px + 72, 244) +
    box(px, 180, root, '#e2e8f0', '#2563eb', '#1e293b') +
    box(px - 72, 258, childL, '#e2e8f0', '#64748b', '#334155') +
    box(px + 72, 258, childR, '#e2e8f0', '#64748b', '#334155') +
    chip(px, 296, verb) +
    '<text x="' + px + '" y="348" text-anchor="middle" font-size="12" fill="#1e293b">' + d1 + '</text>' +
    '<text x="' + px + '" y="366" text-anchor="middle" font-size="12" fill="#1e293b">' + d2 + '</text>' +
    '<text x="' + px + '" y="390" text-anchor="middle" font-size="11" fill="#64748b">' + c1 + '</text>' +
    '<text x="' + px + '" y="406" text-anchor="middle" font-size="11" fill="#64748b">' + c2 + '</text>' +
    '<text x="' + px + '" y="424" text-anchor="middle" font-size="11" font-weight="700" fill="' + tagInk + '">' + tag + '</text>'

  const p1 = panel(174, 'THIS BOOK · data structures', '#1e293b', 'the monsoon waitlist', 'Indrayani 96', 'Bhaskar 87', 'Gauri 74', 'extract-max', 'the max form — every node ≥ its children', 'a raised key promotes — Harsh’s 92', 'the most urgent passenger rides the root,', 'served in one read, repaired in a sift', 'the structure lives here, once', '#059669')

  const p2 = panel(490, 'THE OPERATING SYSTEMS BOOK', '#334155', 'the ready queue', 'top-priority process', 'ready', 'ready', 'extract-max · another coat', 'the priority coat rides the max form', 'the deadline coat rides the min form', 'the scheduler serves the highest-priority', 'process first — the OS book owns the policies', 'cross-referenced, never duplicated', '#7c3aed')

  const p3 = panel(806, 'THE ALGORITHMS BOOK', '#334155', 'Dijkstra’s frontier', 'the nearest station', 'farther', 'farther', 'extract-min', 'the min form — every node ≤ its children', 'a lowered key promotes — decrease-key', 'the frontier serves the nearest station first —', 'the Algorithms book owns the walk itself', 'cross-referenced, never duplicated', '#7c3aed')

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cross-reference map in three panels: this book’s monsoon waitlist riding the max form — Indrayani 96 at the root over Bhaskar 87 and Gauri 74, the serve verb extract-max, a raised key promoting; the Operating Systems book’s ready queue — the highest-priority process served first, extract-max in another coat, with deadline policies riding the min form; and the Algorithms book’s Dijkstra frontier — the nearest station served first, extract-min, with decrease-key as the lowered promoting change — all three cross-referenced, never duplicated, over a strip naming one machinery with the comparison flipped." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The cross-reference map — one machinery, three coats</text>' +
    '<text x="20" y="48" font-size="12" fill="#64748b">the monsoon waitlist in this book, the ready queue in the Operating Systems book,</text>' +
    '<text x="20" y="64" font-size="12" fill="#64748b">Dijkstra’s frontier in the Algorithms book — marked at the door, never duplicated inside</text>' +
    p1 + p2 + p3 +
    '<rect x="24" y="446" width="932" height="44" rx="8" fill="#e2e8f0"/>' +
    '<text x="490" y="464" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">the same machinery, the comparison flipped — one complete tree, one ⌊i/2⌋ arithmetic, one sift discipline</text>' +
    '<text x="490" y="482" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">the sign decides the dialect, and the applications stay in their own books</text>' +
    '</svg>'
  )
}

export const blocks63c: Block[] = [
  { kind: 'heading', text: 'The two dialects — one machine, the comparison flipped' },

  {
    kind: 'para',
    text: 'Name the two forms honestly, because the naming decides everything downstream. First, a tiny picture: the root seat is the head of the table. In this book’s register, the most urgent passenger sits there. Flip one comparison sign, and the quietest passenger sits there instead — same tree, same seats, same walks. This book’s waitlist rides **the max form**, and by now its law is familiar. Every node’s key is at least its children’s. The most urgent passenger sits at the root. extract-max is the serve verb. A raised key is the promoting change. **The min form** is the mirror: every node’s key is at most its children’s, the smallest key at the root, extract-min as the serve verb, a lowered key as the promoting change. That is the entire difference — one comparison sign, flipped. The shape is the same complete tree. The address arithmetic is the same ⌊i/2⌋ parent and 2i, 2i + 1 children. The sift discipline is the same lesson-6.2 walk, just run with the comparison turned around. A max-heap and a min-heap of the same ten passengers are two different registers — Indrayani 96 at seat 1 in the one, Esha 8 at seat 1 in the other — produced by the same machinery with its sign flipped.',
  },
  {
    kind: 'table',
    caption: 'The two dialects — one machine, one flipped sign',
    head: ['The property', 'The max form — this book’s waitlist', 'The min form — the mirror'],
    rows: [
      ['every node', 'key ≥ its children’s keys', 'key ≤ its children’s keys'],
      ['the root holds', 'the maximum — Indrayani 96 at seat 1', 'the minimum — Esha 8 at seat 1'],
      ['the serve verb', 'extract-max — the most urgent first', 'extract-min — the smallest key first'],
      ['change-priority promotes when', 'the key is raised — Harsh’s 92', 'the key is lowered — the shorter route'],
      ['who rides it', 'the Amba Valley waitlist, this chapter', 'the schedulers’ deadlines, Dijkstra’s distances — cross-referenced'],
    ],
  },
  {
    kind: 'para',
    text: 'Now the cross-references — made once, and made honestly, per the shelf’s no-duplication contract. The Operating Systems book owns the **ready queue**: the structure a scheduler keeps of the processes that are ready to run, each carrying a priority. When the processor frees up, the scheduler serves the highest-priority process first. That serve is this lesson’s extract-max wearing another coat. Sound familiar? It should — you have already served this verb at the railway desk. And the operating systems examination asks about it in its own register, with its own concerns — starvation, aging, the policies that decide what priority means. Some of those policies ride the min form instead. A deadline-driven scheduler wants the earliest deadline first — which is extract-min, the smallest key at the root. The structure is the same heap either way. The Operating Systems book teaches what the policies mean. This book teaches the machinery under them. Cross-referenced, never duplicated: the door is marked on both sides.',
  },
  {
    kind: 'para',
    text: 'The Algorithms book’s cross-reference is the most famous passenger the min form ever carried. Dijkstra’s shortest-path walk — the monsoon-era question of which route through the valley’s stations is shortest — keeps a **frontier** of stations whose best-known distances are still improving. At every step it serves the nearest station first: extract-min, the smallest key at the root of a min-heap. The frontier is a waitlist of stations — the mirror of the desk’s waitlist of passengers. And when a shorter route to some station is found, that station’s key is lowered — which is change-priority, the mirror direction — and the station sifts up toward the root, exactly as Harsh sifted up when his score rose. The frontier’s serve verb, its re-score verb, its repair discipline: all of them are this chapter’s machinery with the comparison flipped. The Algorithms book owns the walk itself — why it is correct, what it costs, where it fails. This book owns the queue under it. One heap, two books, no duplication. Each chapter keeps its own subject, and the structure is shared vocabulary.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Cross-referenced, never duplicated — the shelf’s working contract',
    text: 'This is the second time the chapter has marked a door to another book, and the discipline is the same. Heapsort’s families live in the Algorithms book — chapter 6.2 closed on that hand-off — and now the scheduler’s ready queue and the shortest-path frontier are marked the same way. The rule is not politeness; it is economics. A structure taught twice is a structure half-learned. An application taught without its structure is trivia. The heap lives here, once, with its whole working day: the build, the sifts, the verbs, the prices. The applications live where their questions live — the Operating Systems book asks what a scheduling policy should value, the Algorithms book asks why the shortest-path walk is correct — and both books assume this chapter the way a timetable assumes the rails. When you meet extract-max again in another coat, you have already served it here.',
  },
  {
    kind: 'list',
    items: [
      'This book, chapter 6 — the monsoon waitlist: the max form, extract-max as the serve, a raised key promoting. Harsh’s 92 rides 2 swaps to the seat under the root.',
      'The Operating Systems book — the ready queue: the highest-priority process served first, extract-max in another coat. The deadline policies ride the min form, the earliest deadline served first.',
      'The Algorithms book — Dijkstra’s frontier: the min form, extract-min as the serve, the lowered key promoting. decrease-key is change-priority with its sign flipped.',
    ],
    marker: 'disc',
  },
  {
    kind: 'para',
    text: 'One more honest naming before the register closes: the dialects are not a hierarchy. The max form is not the “real” one, with the min form a mere variant. They are two coats on one machine. Which coat a system wears is decided entirely by which extreme it serves. A waitlist serves the most urgent — the max. A deadline scheduler serves the soonest — the min. A shortest-path walk serves the nearest — the min. A scheduler running plain priority levels serves the highest — the max. And the machinery never changes: the same complete tree, the same ⌊i/2⌋ arithmetic, the same sift up and sift down, the same O(log n) bills, the same build. Lesson 6.2’s discipline serves every one of these systems without any change beyond the comparison sign. That is the strongest sentence this chapter can say about its own structure: it was built once, and it generalizes by flipping one sign. One sign. That is all it takes.',
  },

  { kind: 'heading', text: 'The after-state census — the examiner’s standing question' },

  {
    kind: 'para',
    text: 'Turn now to the examination lens, because this chapter’s questions have a shape, and the shape is worth naming. The GATE CSE Section 4 register asks the heap family in three standing forms: the array-representation arithmetic of lesson 6.1, the heapify traces of lesson 6.2, and this lesson’s form — the after-state census. What does the array read after one operation? The question sounds like memory work. It is nothing of the kind. An after-state can only be produced by walking the operation. So the examiner is really asking: can you run the sift discipline on a small register without losing count? The three witnessed operations of this chapter are the drill set — an insert, an extract and a promotion, each costing exactly 2 swaps on the ten-name morning list — and each leaves a distinct, checkable register. Learn the three checks, and no after-state question can bluff you.',
  },
  {
    kind: 'table',
    caption: 'The after-state register — three witnessed operations, and the arrays they leave behind',
    head: ['The operation', 'The walk', 'The array after'],
    rows: [
      ['insert — Kiran 91 books the 11:40', 'writes at seat 11, then 2 swaps up: over Jayant 26 (11 → 5), over Bhaskar 87 (5 → 2)', '[96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]'],
      ['extract-max — Indrayani 96 served', 'the last leaf Jayant 26 to the root, then 2 swaps down: with Kiran 91 (1 → 2), with Bhaskar 87 (2 → 5)', '[91, 87, 74, 65, 26, 53, 19, 31, 42, 8]'],
      ['change-priority — Harsh re-scored 92', 'one write at seat 8, then 2 swaps up: over Divya 65 (8 → 4), over Bhaskar 87 (4 → 2)', '[96, 92, 74, 87, 26, 53, 19, 65, 42, 8]'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE AFTER-STATE CENSUS — how to check one in forty seconds',
    text: 'The examiner’s after-state comes with a method. First, the passenger census: the register must hold the same names the operation started with — none lost, none duplicated, none re-sorted wholesale. Second, the changed-seats count: one operation writes one seat, plus at most one seat per swap level. The promotion wrote seats 8, 4 and 2 — three seats, and no others. A proposed answer that shuffles untouched seats has done a rebuild, not an operation. Third, the heap-property spot check: verify the parent law on the changed seats only — seat 2 against seats 4 and 5, seat 4 against seats 8 and 9 — because untouched seats were legal before, and are legal still. A wrong option in this family almost always fails one of the three: too many changed seats, a parent smaller than its child, or a register that quietly re-sorted. The after-state is not a memory. It is a walk you can re-run. Practise the three checks once or twice, and forty seconds is generous.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. Check the promoted register like an examiner',
    steps: [
      'Take the promoted register — [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — and run the three checks in order. First, the passenger census: the same ten names the build seated, none served and none booked. The count is right before any arithmetic even begins.',
      'So, the changed-seats check. The promotion wrote seat 8 with the re-score, then swapped seats 8 and 4, then seats 4 and 2. So the seats that may read differently from the built register are exactly 2, 4 and 8: seat 2 holds Harsh 92, seat 4 holds Bhaskar 87, seat 8 holds Divya 65. Every other seat is untouched — 96 at 1, 74 at 3, 26 at 5, 53 at 6, 19 at 7, 42 at 9 and 8 at 10.',
      'Now, the property spot check on the changed seats. Seat 2 holds Harsh 92 against its children at seats 4 and 5 — 92 over 87 and 92 over 26 — the parent law holds. Seat 4 holds Bhaskar 87 against its children at seats 8 and 9 — 87 over 65 and 87 over 42 — holds. And seat 2’s own parent, the root: 96 over 92 — holds.',
      'Check the distractor the census catches. Had Harsh taken the root, seat 1 would read 92, with Indrayani’s 96 pushed down beneath him — a parent of 92 sitting under a child of 96. The property would break at the very first comparison. The after-state family’s wrong options almost always break exactly there.',
      'Hence the verification closes: three checks, all passed — ten passengers unchanged in count, exactly three seats changed, the parent law holding at every changed seat. The answer the examiner wants printed is [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
    ],
    answer: 'The promoted register passes all three checks — the passenger census unchanged, exactly three seats changed (2, 4 and 8), and the parent law holding at every changed seat — so [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] is the honest after-state.',
  },
  {
    kind: 'para',
    text: 'One door remains, and it opens on chapter 7. The heap’s whole answer to the railway desk has been the serve: who is most urgent, found in one read, repaired in a bounded walk. But the desk asks another question all day long — and the heap is the wrong structure for it. Is this name on the list? Where is Harsh seated? The heap answers only by walking: a scan of all n seats in the worst case, the very bill this chapter spent two lessons retiring. The **hash table** is the structure that answers the lookup in one probe. A key’s own arithmetic computes its seat, and the roster is found without any walk at all — O(1), honestly, in the average case, with the birthday collision problem as its own confession and its own repair. The heap’s log n against the hash’s one is not a competition. It is a division of labour. The heap serves the extreme. The hash finds the name. The next chapter builds the second door — and this one closes with both keys on the same ring.',
  },
  {
    kind: 'para',
    text: 'The unit’s review sits one door down, and it will run every witness again — the build’s 7 swaps, the naive path’s 8, the insert’s 2, the extract’s 2, the promotion’s 2 — across the three content lessons, from the heap property to the sift discipline to this lesson’s queue. Before that, the chapter asks its five questions and sets its exercises. The after-state register above is the page they are drawn from — and every number in it is a number the engine has already pinned.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The priority queue rides the heap of the morning build, ten passengers strong. Which pairing of the ADT’s verbs with their heap prices is the honest one?',
        options: [
          'insert O(1), extract-max O(log n), peek O(log n), isEmpty O(1) — the new leaf needs no repair, and the peek must descend to find the maximum',
          'insert O(log n), extract-max O(n), peek O(1), isEmpty O(1) — once the root leaves, the next most urgent passenger must be scanned for',
          'insert O(log n), extract-max O(log n), peek O(1), isEmpty O(1) — every writing verb ends in a sift along at most ⌊log₂ n⌋ = 3 levels at the morning census, and the two reading verbs pay nothing',
          'all four verbs O(log n) — the height is the heap’s one price, and every verb pays it',
          'insert O(n), extract-max O(n), peek O(n), isEmpty O(n) — every verb must verify the heap property across the whole register before answering',
        ],
        answer: 2,
        explain:
          'The heap prices its verbs by one question: do they write? peek is one read at seat 1 — the heap property parks the maximum at a fixed address — and isEmpty is one test of the count, so both are O(1). But insert, extract-max and change-priority each write, and each ends in a sift: a single root path bounded by the height, at most ⌊log₂ n⌋ = 3 levels at the morning census — option 2. Option 0 gives insert a price it does not have: the new leaf is written in one move but may have to sift up three levels, and peek is one read, not a descent. Option 1 prices extract-max with chapter 4’s scan — but the heap’s whole point is that the next most urgent is produced by the sift down, never hunted across the array. Option 3 overcharges the reading verbs: the height is the price of repair, not of looking — the root’s address is free. Option 4 prices every verb as if the property had to be re-established globally — but a write breaks the property along one path only, and that is the path the sift walks.',
      },
      {
        q: 'Lesson 4.2’s waitlist runs on the unsorted array. What does that array pay per serve — and what does the heap pay instead, at the same desk?',
        options: [
          'the scan walks all n = 10 candidates — 10 reads, every serve — while the heap reads the root at seat 1 in one read and repairs inside ⌊log₂ 10⌋ = 3 levels; the witnessed serve spent 2 swaps',
          'the scan walks 3 candidates — the height — while the heap walks all 10: the two structures simply trade walks',
          'both walk 10 — the heap reorders the work, but the bill is the same in the end',
          'the scan walks 10 and the heap repairs in 10 swaps — the same work in a different coat',
          'the scan walks 10 once — after the build, every serve is free, because the order is already stored',
        ],
        answer: 0,
        explain:
          'The debt was priced at the morning census. An unsorted array stores no order, so serve-the-highest must visit every remaining candidate — 10 reads at n = 10, every serve. The heap answers with one read at seat 1 — the maximum’s fixed address — and a repair bounded by the height, ⌊log₂ 10⌋ = 3 levels. And the witnessed serve of lesson 6.2 spent exactly 2 swaps inside that bound — option 0. Option 1 inverts the two bills: the scan is tied to the census, the repair to the height, and the two grow at different laws. Option 2 claims the heap merely reorders the same work — but the scan searches for what the heap stores: the maximum’s address is a fact of the shape, not a finding. Option 3 prices the repair at the census — the sift walks a single root path of at most 3 levels, never all ten seats. Option 4 imagines the debt is paid once — the build pays for the shape once, but every serve still owes its own small repair, and every serve still saves its own whole scan.',
      },
      {
        q: 'Harsh 31 sits at index 8 of the built register. Overnight his condition worsens, and the desk re-scores him at 92. What does the promotion cost — and where does he land?',
        options: [
          'exactly 2 swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2) — landing at seat 2, under the root Indrayani 96',
          'exactly 3 swaps — over Divya 65, then Bhaskar 87, then Indrayani 96 — Harsh takes the root',
          'exactly 1 swap — over Divya 65 only; Bhaskar 87 outranks him, so he stops at seat 4',
          'no swaps — the desk writes 92 at seat 8 and the register is already a legal heap',
          'a full rebuild — the bottom-up build runs again from i = 5 down to 1, at the build’s cost of 7 swaps',
        ],
        answer: 0,
        explain:
          'The promotion is a sift up along the parent path. Seat 8’s parent is ⌊8/2⌋ = 4, Divya 65, and 92 outranks her — swap 1: Harsh to seat 4, Divya to 8. Seat 4’s parent is seat 2, Bhaskar 87, and 92 outranks him too — swap 2: Harsh to seat 2, Bhaskar to 4. Seat 2’s parent is the root 96, and 92 falls short. The walk stops under the root: exactly 2 swaps — option 0. Option 1 promotes past the stop: 92 falls short of 96, so the root wins the last comparison and the third swap cannot fire. Option 2 stops the walk a hop early: 92 outranks 87, so Bhaskar does not hold seat 2. Option 3 forgets the repair: writing 92 at seat 8 leaves a child of 92 under a parent of 65 at seat 4 — the property is broken until the first swap. Option 4 rebuilds what never broke: the rest of the heap never stopped being a heap, so only one path needed walking — 2 swaps, not the build’s 7.',
      },
      {
        q: 'The Operating Systems book’s ready queue and the Algorithms book’s Dijkstra frontier both ride priority structures. Which pairing names the dialect that each one rides?',
        options: [
          'the ready queue rides the min form — it serves the earliest deadline first; Dijkstra rides the max form — he serves the farthest station first',
          'the ready queue’s highest-priority-first serve is extract-max in another coat, while Dijkstra’s frontier serves the nearest station first — extract-min on the min form: the same machinery, the comparison flipped',
          'both ride the max form — every scheduler and every shortest-path walker wants the maximum served first',
          'both ride the min form — the smallest key is always the one wanted, whatever the system',
          'neither rides a heap — the ready queue is a FIFO ring and the frontier a stack, and the priority queue stays a railway structure',
        ],
        answer: 1,
        explain:
          'The scheduler’s serve is the highest-priority process first — extract-max in another coat, the max dialect. The deadline-driven policies ride the min form, the earliest deadline first. Dijkstra’s frontier serves the nearest station first — extract-min, the min dialect, with decrease-key as the lowered promoting change. The two dialects are one machinery with the comparison flipped — option 1. Option 0 swaps the coats and invents a farthest-station-first walk that solves nothing. Options 2 and 3 flatten the register: these systems ride both dialects, each coat chosen by which extreme is served — highest priority is a maximum, earliest deadline and nearest station are minima. Option 4 removes the structure from both systems: a FIFO ring serves arrival order, and no stack can serve an extreme on demand. The whole point of both systems is that the served element is chosen by key — which is precisely what a priority queue provides.',
      },
      {
        q: 'The built register reads [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Overnight Harsh is re-scored 92. What does the array read after the promotion — the after-state the examiner asks for?',
        options: [
          '[96, 87, 74, 92, 26, 53, 19, 65, 42, 8] — Harsh takes Divya’s seat 4 and holds it: one swap, over Divya only',
          '[92, 96, 74, 87, 26, 53, 19, 65, 42, 8] — Harsh takes the root: the third swap fires over Indrayani',
          '[96, 87, 74, 65, 26, 53, 19, 92, 42, 8] — the write alone: seat 8 now reads 92, and no repair is owed',
          '[96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — Harsh at seat 2, Bhaskar down at 4, Divya down at 8: three seats changed, the root untouched',
          '[96, 92, 74, 87, 26, 53, 19, 31, 42, 65] — Divya leaves the list and Harsh keeps his old seat',
        ],
        answer: 3,
        explain:
          'The promotion writes three seats. Seat 2 takes Harsh 92 after the second swap. Seat 4 takes Bhaskar 87. Seat 8 takes Divya 65 after the first. The root and every other seat stay untouched: [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — option 3, with the changed-seats count exactly three and the property holding at each. Option 0 stops the walk one hop early — 92 outranks 87, so the second swap is forced, and Harsh cannot hold seat 4. Option 1 promotes past the stop — 92 falls short of 96, and a register with 96 seated under 92 would fail the property check at the very first comparison. Option 2 writes the score and abandons the repair — a child of 92 under a parent of 65 at seat 4, the property broken. Option 4 quietly removes a passenger: change-priority re-scores in place — nobody boards and nobody is served, and the register must still hold all ten names.',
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
            q: 'The census of verbs, priced twice. The monsoon waitlist rides the heap of the morning build. (a) Name the priority queue’s five verbs. (b) Price each one on the heap and on chapter 4’s unsorted array. (c) Which home wins which verb — and why does the railway still rent the heap?',
            solution: [
              'Take the five verbs from the contract: insert, extract-max, peek, isEmpty and change-priority — the operations named, the representation hidden, chapter 1’s law riding a heap for the first time.',
              'So, price the heap’s side first. peek is one read at seat 1 — O(1) — because the heap property parks the maximum at a fixed address. isEmpty is one test of the count — O(1). insert, extract-max and change-priority each write, and each ends in a sift along one root path — O(log n), at most ⌊log₂ 10⌋ = 3 levels at the morning census.',
              'Now, the array’s side. insert is one write at the end — O(1), no order kept, nothing to repair. change-priority is likewise O(1), the key overwritten in place. But extract-max and peek must both scan all candidates — O(n), 10 reads at the morning census, every serve.',
              'Check the ledger column by column. The array wins insert and change-priority, at O(1) against O(log n). The heap wins extract-max, at O(log n) against O(n), and peek, at O(1) against O(n). isEmpty ties at O(1) on any honest substrate.',
              'Hence the railway’s choice. The verb that repeats is the serve — a passenger books once, but the desk serves the register all day — and the heap prices the repeated verb low. The array is cheaper to join and ruinous to live on. The heap spends a bounded walk per write, so that no serve ever scans.',
            ],
            answer: 'insert: array O(1), heap O(log n); extract-max: array O(n), heap O(log n); peek: array O(n), heap O(1); isEmpty: both O(1); change-priority: array O(1), heap O(log n) — the heap wins the serve verbs, the array the arrival verbs, and the desk serves far more often than it books.',
          },
          {
            q: 'One serve, two bills. The morning list stands at the built register [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. (a) Walk the 4.2 scan on the same ten names, in arrival order. (b) Name the heap’s witnessed serve and its cost. (c) State the promise in one line.',
            solution: [
              'Take the arrival order — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — the register exactly as chapter 4’s unsorted array holds it, no order stored anywhere.',
              'So, walk the scan. It opens at seat 1 — Anaya 42, not the top — and cannot skip a seat, because the unread seats promise nothing: Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, then Indrayani 96 at the ninth seat — and still the tenth visit is owed: Jayant 26. The scan closes at 10 reads, every serve, at this census.',
              'Now, the heap’s witnessed serve, from lesson 6.2. One read at seat 1 returns Indrayani 96. The last leaf moves to the root, and the sift down spends exactly 2 swaps — with Kiran 91, then with Bhaskar 87 — inside the height’s 3-level bound, with one level to spare.',
              'Check the one-line receipt: the scan 10 against the heap’s 2 swaps. The serve grows with the census on the array, with the height on the heap — O(n) against O(log n) — the debt chapter 4 named at this desk, and chapter 6 collects.',
              'Hence the promise, stated once. Chapter 4 paid n reads to know who is most urgent. The heap pays one read to know it, and at most ⌊log₂ n⌋ levels to forget it cleanly.',
            ],
            answer: 'The scan walks all 10 candidates — 10 reads, every serve; the heap’s witnessed serve reads the root once and repairs in 2 swaps, inside the ⌊log₂ 10⌋ = 3-level bound — 10 against 2, the promise kept.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The promotion, walked and priced. Harsh 31 is seated at index 8 of the built register. Overnight he is re-scored to 92. (a) Walk the repair hop by hop, naming both passengers at each swap. (b) Give the after-state. (c) Why does the walk stop exactly where it stops?',
            solution: [
              'Take the built register [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] and the write: seat 8 changes from 31 to 92. One assignment — and at once the property has a question for the seat’s parent.',
              'So, the first comparison: PARENT(8) = ⌊8/2⌋ = 4 — Divya 65 — and 92 outranks 65, so the swap is forced: Harsh rides seat 8 → 4 and Divya settles at seat 8.',
              'Now, the second: PARENT(4) = ⌊4/2⌋ = 2 — Bhaskar 87 — and 92 outranks 87 as well: the second swap fires, Harsh riding seat 4 → 2 and Bhaskar settling at seat 4.',
              'Check the stop: PARENT(2) = 1 — the root Indrayani 96 — and 92 falls short. The comparison fails, the sift halts, and Harsh lands at seat 2, one level under the root, the property restored everywhere: exactly 2 swaps.',
              'Hence the after-state: [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — three seats changed (2, 4, 8), the root untouched. And the walk stops because the max form stops at the first parent it cannot beat: 96 is the one score in the register that outranks Harsh’s 92.',
            ],
            answer: 'Two swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2) — stopping under the root Indrayani 96; the register reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
          },
          {
            q: 'The examiner’s register — three after-states. Name the array after each of the chapter’s three witnessed operations on the morning list: (a) Kiran 91’s insert; (b) Indrayani 96’s extract; (c) Harsh’s re-score to 92 — and say in one clause what each walk cost.',
            solution: [
              'Take (a) first. Kiran’s emergency booking writes at seat 11 and sifts up exactly 2 swaps — over Jayant 26 (seat 11 → 5), then over Bhaskar 87 (seat 5 → 2) — stopping under Indrayani 96: the register reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26].',
              'So, (b). The serve reads the root once, moves the last leaf — Jayant 26 — into seat 1, and sifts down exactly 2 swaps — with Kiran 91 (Jayant rides seat 1 → 2), then with Bhaskar 87 (seat 2 → 5). The register reads [91, 87, 74, 65, 26, 53, 19, 31, 42, 8] — the pre-insert shape, with Kiran at the root where Indrayani stood.',
              'Now, (c). The re-score writes 92 at seat 8 and sifts up exactly 2 swaps — over Divya 65 (seat 8 → 4), then over Bhaskar 87 (seat 4 → 2). The register reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
              'Check the pattern the examiner is really testing. All three walks cost exactly 2 swaps on the ten-name morning list, each inside the height’s 3-level bound — and each leaves a register you can verify with the two checks: the changed seats only, and the parent law on those seats.',
              'Hence the census closes: insert 2 swaps, extract 2 swaps, promotion 2 swaps — the heap’s whole working day priced, walked and printed as three after-states.',
            ],
            answer: '(a) [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]; (b) [91, 87, 74, 65, 26, 53, 19, 31, 42, 8]; (c) [96, 92, 74, 87, 26, 53, 19, 65, 42, 8] — each operation exactly 2 swaps.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The drain, priced both ways. Serve the morning list dry — all ten passengers, most urgent first. (a) Price the drain on chapter 4’s unsorted array. (b) Price it on the heap. (c) Name the two growth laws and say why the gap widens.',
            solution: [
              'Take the drain as ten serves in a row, each asking the same question: who is most urgent now?',
              'So, the array’s bill. Each serve scans every remaining candidate — 10 reads on the first serve, 9 on the second, and so on down to 1. That is a total of 10 + 9 + ⋯ + 1 = 55 reads — the sum chapter 4 pinned as 1 + 2 + ⋯ + n in general, quadratic across the drain.',
              'Now, the heap’s bill. Each serve reads the root once and repairs inside the height — at most ⌊log₂ 10⌋ = 3 levels on the morning census, and the bound only shrinks as the list empties. At most 3 levels on each of the ten serves: at most 30 level-walks in all, O(n log n) across the drain.',
              'Check the shape of the two growth laws. The array’s per-serve bill is tied to the census — every booking adds a seat the next serve must visit. The heap’s is tied to the height, which moves only when a whole level fills: double the census, and the scan’s bill doubles, while the repair gains a single level.',
              'Hence the widening gap. Serve by serve, the difference is roughly a factor of three on this list — 10 reads against at most 3 levels. Drain by drain, it is a change of order: 55 against at most 30, O(n²) against O(n log n) — the promise compounding exactly as chapter 4 feared and chapter 6 promised.',
            ],
            answer: 'The array’s drain: 10 + 9 + ⋯ + 1 = 55 reads, quadratic in general. The heap’s drain: one read a serve plus at most 3 levels of repair — at most 30 level-walks, O(n log n) in general. The scan grows with the census, the sift with the height: the gap widens by construction.',
            figures: [
              {
                caption:
                  'The cost curve for this solution: the 4.2 scan’s reads climbing in a straight line with the census — 1 read at one passenger, 11 at eleven — against the heap repair’s bound ⌊log₂ n⌋ stepping from zero levels to 3, with the witnessed 2-swap serve ringed in amber at n = 11. The right panel totals the drain — the array’s 55 reads against the heap’s at most 30 level-walks — and states the two growth laws.',
                svg: ds63CostCurveSvg(),
              },
            ],
          },
          {
            q: 'The cross-reference map. Three systems ride priority structures: this book’s waitlist, the Operating Systems book’s ready queue, and the Algorithms book’s Dijkstra frontier. For each one, name the dialect, the serve verb, and the change-priority direction that promotes — then state the shelf’s contract in one sentence.',
            solution: [
              'Take this book’s waitlist first. The monsoon register rides the max form — every node’s key at least its children’s, Indrayani 96 at the root. Its serve verb is extract-max, and a raised key promotes: Harsh’s 92 rides 2 swaps up, over Divya and over Bhaskar, to the seat under the root.',
              'So, the ready queue. The scheduler serves the highest-priority process first — extract-max in another coat, the max dialect — while the deadline-driven policies ride the min form, the earliest deadline served first, extract-min. A raised priority promotes on the max coat; an earlier deadline — a lowered key — promotes on the min coat.',
              'Now, Dijkstra’s frontier. The shortest-path walk serves the nearest station first — extract-min, the min form, the smallest distance at the root. Its famous decrease-key is change-priority lowered: the shorter route re-scores a station downward, and the station sifts up toward the root of the min-heap — exactly the mirror of Harsh’s promotion.',
              'Check the machinery census: one complete tree, one ⌊i/2⌋ arithmetic, one sift discipline. The max form and the min form differ by a single comparison sign — and every system above runs one of the two without further modification.',
              'Hence the shelf’s contract in one sentence: the heap and its verbs live here, once, and the applications live in their own books — the Operating Systems book owns what a scheduling policy should value, the Algorithms book owns why the shortest-path walk is correct — cross-referenced at the door, never duplicated inside.',
            ],
            answer: 'The waitlist: max form, extract-max, raised keys promote. The ready queue: extract-max on the priority coat, extract-min on the deadline coat — lowered deadlines promote. Dijkstra: min form, extract-min, decrease-key promotes. One machinery, the comparison flipped — and the applications stay in their own books.',
            figures: [
              {
                caption:
                  'The cross-reference map for this solution: three panels. This book’s monsoon waitlist (the max form, Indrayani 96 at the root over Bhaskar 87 and Gauri 74, extract-max, a raised key promoting). The Operating Systems book’s ready queue (the highest-priority process served first — extract-max in another coat, with the deadline policies riding the min form). And the Algorithms book’s Dijkstra frontier (the nearest station first — extract-min, decrease-key promoting). Over the strip naming one machinery with the comparison flipped.',
                svg: ds63CrossRefSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


const lesson63: Lesson = {
  id: 'ds-priority-queue-practice',
  number: '6.3',
  title: 'The Priority Queue in Practice',
  concepts: [
          'The ADT census: insert, extract-max, peek, isEmpty — and the change-priority verb',
          'THE IMPROVEMENT PROMISE KEPT: the scan 10 against the heap’s 2 swaps on Indrayani’s serve',
          'THE CHANGE-PRIORITY WITNESS: Harsh 31 re-scored 92 rides 2 swaps to index 2',
          'The scheduler and Dijkstra cross-references (cross-referenced, never duplicated)',
          'The two dialects named honestly: max form and min form — the comparison flipped',
  ],
  objectives: [
          'Price the verbs: you can charge peek O(1) and insert/extract O(log n) at the height ⌊log₂ 10⌋ = 3',
          'Walk Harsh’s promotion: you can ride over Divya 65 (8 → 4), then over Bhaskar 87 (4 → 2)',
          'Read the after-state register: you can say what the array reads after one operation',
          'Name the riders: you can point at the OS ready queue and Dijkstra’s frontier',
          'Answer the O(n) vs O(log n) census: you can set the scan 10 against the serve’s 2 swaps',
  ],
  prerequisites: ['ds-sift-up-down-build-heap'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks63a,
    ...blocks63b,
    ...blocks63c,
  ],
}
/* Seat 6.R — “Unit 6 Completion Review”. Part A: the FOUR builders this
   review owns — ds6RConceptMapSvg() (the four stations and the three
   named edges: the array encoding → the heap property → the sift
   discipline → the priority queue riding it, with chapter 5’s complete
   tree standing at the door as the inherited foundation, and one exit
   arrow to chapter 7’s hash tables), ds6RCostTableSvg() (the nine-
   structure cost table — every structure the book has priced so far,
   called by part C), ds6RAfterStateSvg() and ds6RInsertDrillSvg()
   (the two drill plates, called by part C’s exercises; the word-check
   and the book assembly concatenate the three parts into one lesson, so
   the hoisted builders are in scope there) — plus the FIRST third of
   the lesson: the unit recited (3 + 1 = 4 — the debt-paying unit; the
   census table; the glossary) and THE CONCEPT MAP (the figure, the
   three edges read one by one, the ride across them). */

/* ------------------------------------------------------------------ */
/* THE CONCEPT MAP — chapter 5’s complete tree stands at the door as   */
/* the inherited foundation (the entry edge is the doorstep kept,      */
/* B07 — the shape becomes an address); inside the dashed unit         */
/* boundary, FOUR stations: the array encoding (6.1’s address), the   */
/* heap property (6.1’s law), the sift discipline (6.2’s repair) and  */
/* the priority queue riding it (6.3’s contract) — joined by THREE    */
/* named edges: the law poured in, the repair, and the contract       */
/* riding it. One exit arrow leaves the boundary: the doorstep to      */
/* chapter 7’s hash tables, where the roster is found in one probe.   */
/* ------------------------------------------------------------------ */
function ds6RConceptMapSvg(): string {
  const W = 1000
  const H = 648

  const head = (x2: number, y2: number, dx: number, dy: number, col: string): string => {
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const bx = x2 - ux * 10
    const by = y2 - uy * 10
    const w = 4
    return (
      '<polygon points="' + x2 + ',' + y2 + ' ' + (bx - uy * w).toFixed(1) + ',' + (by + ux * w).toFixed(1) + ' ' + (bx + uy * w).toFixed(1) + ',' + (by - ux * w).toFixed(1) + '" fill="' + col + '"/>'
    )
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, col: string, wd: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + wd + '"/>' + head(x2, y2, x2 - x1, y2 - y1, col)

  const station = (cx: number, top: number, col: string, line1: string, line2: string, line3: string, line4: string): string =>
    '<rect x="' + (cx - 115) + '" y="' + top + '" width="230" height="84" rx="9" fill="#e2e8f0" stroke="' + col + '" stroke-width="1.6"/>' +
    '<text x="' + cx + '" y="' + (top + 20) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + col + '">' + line1 + '</text>' +
    '<text x="' + cx + '" y="' + (top + 38) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + line2 + '</text>' +
    '<text x="' + cx + '" y="' + (top + 56) + '" text-anchor="middle" font-size="12" fill="#334155">' + line3 + '</text>' +
    '<text x="' + cx + '" y="' + (top + 74) + '" text-anchor="middle" font-size="12" fill="#64748b">' + line4 + '</text>'

  const stations =
    station(260, 200, '#2563eb', '6.1 — the array encoding', 'the address — no pointers', 'parent ⌊i/2⌋ · children 2i, 2i + 1', 'node 4 → 8 and 9 · leaves 6…10') +
    station(740, 200, '#2563eb', '6.1 — the heap property', 'the law inside every node', 'every parent ≥ its children', 'Indrayani 96 at cell 1 — one read') +
    station(740, 428, '#7c3aed', '6.2 — the sift discipline', 'the repair, hop by hop', 'insert sifts up · extract sifts down', 'build 7 · Kiran’s 2 · Jayant’s 2') +
    station(260, 428, '#059669', '6.3 — the priority queue', 'the contract riding the heap', 'insert · extract-max · peek · isEmpty', 'the scan 10 against the 2 swaps')

  const edges =
    arrow(381, 242, 619, 242, '#2563eb', 1.6) +
    arrow(740, 288, 740, 424, '#7c3aed', 1.6) +
    arrow(619, 470, 381, 470, '#059669', 1.6)

  const labels =
    '<text x="500" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">the law poured in</text>' +
    '<text x="500" y="264" text-anchor="middle" font-size="12" fill="#64748b">the root holds the most urgent — O(1)</text>' +
    '<text x="724" y="338" text-anchor="end" font-size="12" font-weight="700" fill="#7c3aed">the repair</text>' +
    '<text x="724" y="358" text-anchor="end" font-size="12" fill="#64748b">insert sifts up · extract sifts down</text>' +
    '<text x="724" y="376" text-anchor="end" font-size="12" fill="#64748b">at most ⌊log₂ 10⌋ = 3 levels</text>' +
    '<text x="500" y="450" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">the contract riding it</text>' +
    '<text x="500" y="492" text-anchor="middle" font-size="12" fill="#64748b">operations named · the heap hidden</text>'

  const ground =
    '<rect x="290" y="58" width="420" height="66" rx="9" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>' +
    '<text x="500" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">chapter 5 — the complete tree (the shape)</text>' +
    '<text x="500" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">every level full but the last, filled left to right</text>' +
    '<text x="500" y="117" text-anchor="middle" font-size="12" fill="#334155">the waitlist’s tree: 7 nodes fill levels 0–2, 3 ride level 3</text>'

  const entry =
    arrow(410, 126, 322, 194, '#d97706', 1.6) +
    '<text x="436" y="150" font-size="12" font-weight="700" fill="#d97706">the doorstep kept — B07</text>' +
    '<text x="436" y="168" font-size="12" fill="#64748b">the shape becomes an address: cells, not pointers</text>'

  const boundary =
    '<rect x="20" y="170" width="960" height="352" rx="12" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="7 5"/>' +
    '<text x="964" y="190" text-anchor="end" font-size="12" font-weight="700" fill="#64748b">UNIT 6 — HEAPS AND PRIORITY QUEUES</text>'

  const exit =
    arrow(260, 516, 260, 552, '#1e293b', 1.5) +
    '<text x="276" y="540" font-size="12" fill="#64748b">the next doorstep — the heap’s log n against the hash’s one probe</text>' +
    '<rect x="60" y="556" width="400" height="66" rx="9" fill="#d97706" stroke="#d97706" stroke-width="1.6"/>' +
    '<text x="260" y="582" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">chapter 7 — hash tables</text>' +
    '<text x="260" y="602" text-anchor="middle" font-size="12" fill="#ffffff">the roster found in one probe — O(1) honest</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The unit 6 concept map: chapter 5’s complete tree stands at the door as the inherited foundation — the shape with 7 nodes filling levels 0 through 2 and 3 riding level 3 — feeding the array encoding station through the entry edge labelled the doorstep kept, B07, the shape becomes an address. Inside the dashed unit boundary four stations: the array encoding, parent at the floor of i over 2 and children at 2i and 2i plus 1, node 4 pointing at 8 and 9, leaves at 6 to 10; the heap property, every parent at least its children, the root Indrayani 96 found in one read; the sift discipline, insert sifts up and extract sifts down, the 7-swap build with Kiran’s 2 and Jayant’s 2; and the priority queue riding it, insert, extract-max, peek and isEmpty, with the scan of 10 against the 2 swaps paying the debt. The stations are joined by three named edges: the law poured in, from the encoding to the property; the repair, from the property to the sift; and the contract riding it, from the sift to the priority queue. One exit arrow leaves the boundary for chapter 7, hash tables, where the roster is found in one probe." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The unit’s concept map — four stations, three named edges</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">One structure delivered in three moves: an address, a law inside it, a repair that keeps the law, a contract riding the whole.</text>' +
    ground +
    entry +
    boundary +
    edges +
    labels +
    stations +
    exit +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COST TABLE — the structure map with costs: nine rows, every    */
/* structure the book has priced so far, from chapter 2’s array to    */
/* this unit’s heap. Columns: the structure (with its home), its      */
/* find-or-peek price, its insert-or-build price, and the one-line     */
/* law behind the prices. A coloured tab marks the family: blue for   */
/* the linear chapters, emerald for the stack-and-queue family and    */
/* the heap that pays its debt, violet for the tree seats of unit 5,  */
/* amber for the disk family. The heap row is stroked in emerald —    */
/* the unit’s own row, the debt paid.                                  */
/* ------------------------------------------------------------------ */
function ds6RCostTableSvg(): string {
  const W = 1000
  const H = 656

  const rows: { name: string; tag: string; col: string; find1: string; find2: string; ins: string; law1: string; law2: string }[] = [
    { name: 'the array', tag: 'chapter 2’s coach', col: '#2563eb', find1: 'search O(log n) sorted —', find2: '4 probes at 15', ins: 'O(n) — the mid-coach ripple', law1: 'the computed address: contiguity', law2: 'is the gift and the price' },
    { name: 'the linked list', tag: 'chapter 3’s rake', col: '#2563eb', find1: 'search O(n) — walk', find2: 'the couplings', ins: 'O(1) at a known node — 2 writes', law1: 'the insert the array cannot', law2: 'afford; the walk it cannot dodge' },
    { name: 'the stack', tag: 'chapter 4 · one open end', col: '#059669', find1: 'peek O(1) at the one end —', find2: 'not a searching structure', ins: 'push O(1)', law1: 'one open end: the discipline', law2: 'is the speed' },
    { name: 'the queue ring', tag: 'chapter 4 · two doors', col: '#059669', find1: 'dequeue O(1) — and 4.2’s waitlist', find2: 'served by the O(n) scan — paid', ins: 'enqueue O(1)', law1: 'two doors and a ring of reused', law2: 'cells; the debt named at the door' },
    { name: 'the BST', tag: 'lesson 5.3’s desk', col: '#7c3aed', find1: 'search O(h) — 4 balanced,', find2: '11 on the spine', ins: 'O(h) — a failed search, 1 write', law1: 'the order law; the arrival order', law2: 'sets the height' },
    { name: 'the AVL', tag: 'lesson 5.4’s register', col: '#7c3aed', find1: 'search O(log n) — at most', find2: '5 hops at 15', ins: 'O(log n), plus O(1) repairs', law1: 'the balance band keeps the', law2: 'logarithm guaranteed' },
    { name: 'the threaded tree', tag: 'lesson 5.5’s threads', col: '#7c3aed', find1: 'the successor in one hop;', find2: 'inorder O(n), no stack', ins: 'the BST’s, threads re-aimed', law1: 'the 16 nulls become threads —', law2: 'the waste recycled into hops' },
    { name: 'the B-family', tag: 'lesson 5.6’s archive', col: '#d97706', find1: 'search: 3 node reads', find2: 'at 1,000,000 bookings', ins: 'one node read per level', law1: 'the fan-out flattens the tree —', law2: '100³ = 1,000,000 bookings' },
    { name: 'the heap — this unit', tag: 'the debt-paying structure', col: '#059669', find1: 'peek O(1) — the root in one read;', find2: 'extract-max O(log n) — 2 swaps', ins: 'O(log n); build O(n) — 7 against 8', law1: 'the debt paid — the scan of 10', law2: 'against the heap’s 2 swaps' },
  ]

  let body = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const y = 102 + i * 60
    const fill = i % 2 === 0 ? '#ffffff' : '#e2e8f0'
    const rowStroke = i === rows.length - 1 ? '#059669' : '#94a3b8'
    const rowWd = i === rows.length - 1 ? 1.6 : 1
    body +=
      '<rect x="20" y="' + y + '" width="960" height="52" rx="8" fill="' + fill + '" stroke="' + rowStroke + '" stroke-width="' + rowWd + '"/>' +
      '<rect x="20" y="' + y + '" width="7" height="52" rx="3" fill="' + r.col + '"/>' +
      '<text x="38" y="' + (y + 22) + '" font-size="13" font-weight="700" fill="#1e293b">' + r.name + '</text>' +
      '<text x="38" y="' + (y + 41) + '" font-size="12" fill="#64748b">' + r.tag + '</text>' +
      '<text x="262" y="' + (y + 22) + '" font-size="12" fill="#1e293b">' + r.find1 + '</text>' +
      '<text x="262" y="' + (y + 41) + '" font-size="12" fill="#1e293b">' + r.find2 + '</text>' +
      '<text x="520" y="' + (y + 31) + '" font-size="12" fill="#1e293b">' + r.ins + '</text>' +
      '<text x="744" y="' + (y + 22) + '" font-size="12" font-weight="700" fill="#334155">' + r.law1 + '</text>' +
      '<text x="744" y="' + (y + 41) + '" font-size="12" fill="#334155">' + r.law2 + '</text>'
  }

  const headers =
    '<text x="38" y="88" font-size="12.5" font-weight="700" fill="#334155">STRUCTURE</text>' +
    '<text x="262" y="88" font-size="12.5" font-weight="700" fill="#334155">FIND · PEEK</text>' +
    '<text x="520" y="88" font-size="12.5" font-weight="700" fill="#334155">INSERT · BUILD</text>' +
    '<text x="744" y="88" font-size="12.5" font-weight="700" fill="#334155">THE HONEST LAW</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost table: nine structure rows priced on find or peek, insert or build, and the law behind each price. The array: search O of log n on the sorted roster, 4 probes at 15, insert O of n, the mid-coach ripple. The linked list: search O of n walking the couplings, insert O of 1 at a known node, 2 writes. The stack: peek O of 1 at the one open end. The queue ring: dequeue O of 1 — and 4.2’s priority waitlist, which served by the O of n scan, its debt now paid. The BST: search O of h, 4 balanced and 11 on the spine. The AVL: search O of log n, at most 5 hops at 15. The threaded tree: the successor in one hop, inorder O of n with no stack. The B-family: 3 node reads at 1,000,000 bookings. The heap, this unit’s row, stroked in emerald: peek O of 1, the root in one read; extract-max O of log n, 2 swaps witnessed; insert O of log n; build O of n, 7 swaps against the naive 8 — the debt paid, the scan of 10 against the heap’s 2 swaps." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The cost table — every structure the book has priced so far</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Nine rows, one honest ledger — and at the foot, in emerald, the unit’s own row: the waitlist debt, paid in the heap’s cells.</text>' +
    headers +
    body +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE AFTER-STATE DRILL PLATE (solution figure) — the built heap as   */
/* the base row, then three operation rows: Kiran 91’s insert (2      */
/* swaps up), Indrayani 96’s serve from the eleven-passenger heap     */
/* (2 swaps down) and Harsh’s promotion to 92 (2 swaps up). The        */
/* cells that changed are stroked blue; the moved passenger’s         */
/* landing cell is stroked emerald. The drill strip at the foot:      */
/* cover an after-array, recite the walk that made it, then check.    */
/* ------------------------------------------------------------------ */
function ds6RAfterStateSvg(): string {
  const W = 1000
  const H = 560

  const cell = (x: number, y: number, num: string, mode: string): string => {
    const stroke = mode === 'land' ? '#059669' : mode === 'move' ? '#2563eb' : '#94a3b8'
    const fill = mode === 'base' ? '#e2e8f0' : '#ffffff'
    const wd = mode === 'base' ? 1 : 1.8
    return (
      '<rect x="' + x + '" y="' + y + '" width="56" height="34" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + wd + '"/>' +
      '<text x="' + (x + 28) + '" y="' + (y + 22) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + num + '</text>'
    )
  }
  const idx = (x: number, y: number, i: number): string =>
    '<text x="' + (x + 28) + '" y="' + y + '" text-anchor="middle" font-size="12" fill="#64748b">' + i + '</text>'

  const row = (y0: number, l1: string, l2: string, l3: string, nums: string[], modes: string[], note: string): string => {
    let s =
      '<text x="36" y="' + (y0 + 16) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + l1 + '</text>' +
      '<text x="36" y="' + (y0 + 36) + '" font-size="12.5" font-weight="700" fill="#059669">' + l2 + '</text>' +
      '<text x="36" y="' + (y0 + 56) + '" font-size="12" fill="#64748b">' + l3 + '</text>'
    for (let k = 0; k < nums.length; k++) {
      const x = 290 + 60 * k
      s += cell(x, y0 + 2, nums[k], modes[k]) + idx(x, y0 + 50, k + 1)
    }
    s += '<text x="290" y="' + (y0 + 74) + '" font-size="12" fill="#64748b">' + note + '</text>'
    return s
  }

  const baseNums = ['96', '87', '74', '65', '26', '53', '19', '31', '42', '8']
  let base =
    '<text x="36" y="86" font-size="12.5" font-weight="700" fill="#1e293b">THE BASE — the built heap</text>' +
    '<text x="36" y="106" font-size="12" fill="#64748b">cells 1…10, after the</text>' +
    '<text x="36" y="124" font-size="12" fill="#64748b">7-swap build</text>'
  for (let k = 0; k < baseNums.length; k++) {
    base += cell(290 + 60 * k, 78, baseNums[k], 'base') + idx(290 + 60 * k, 126, k + 1)
  }
  base += '<text x="290" y="150" font-size="12" fill="#64748b">Indrayani · Bhaskar · Gauri · Divya · Jayant · Farid · Chinmay · Harsh · Anaya · Esha</text>'

  const row1 = row(
    168,
    'the insert — Kiran 91',
    '2 swaps up',
    'from the built heap',
    ['96', '91', '74', '65', '87', '53', '19', '31', '42', '8', '26'],
    ['base', 'land', 'base', 'base', 'move', 'base', 'base', 'base', 'base', 'base', 'move'],
    'Kiran over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2) — landing at cell 2, under Indrayani 96'
  )
  const row2 = row(
    272,
    'the serve — Indrayani 96',
    '2 swaps down',
    'from the eleven-passenger heap',
    ['91', '87', '74', '65', '26', '53', '19', '31', '42', '8'],
    ['land', 'move', 'base', 'base', 'move', 'base', 'base', 'base', 'base', 'base'],
    'Jayant to the root; with Kiran 91 (1 → 2), then with Bhaskar 87 (2 → 5) — Kiran at the root where Indrayani stood'
  )
  const row3 = row(
    376,
    'the promotion — Harsh to 92',
    '2 swaps up',
    'from the built heap',
    ['96', '92', '74', '87', '26', '53', '19', '65', '42', '8'],
    ['base', 'land', 'base', 'move', 'base', 'base', 'base', 'move', 'base', 'base'],
    'Harsh over Divya 65 (8 → 4), then over Bhaskar 87 (4 → 2) — landing at cell 2, under the root Indrayani 96'
  )

  const strip =
    '<rect x="20" y="470" width="960" height="62" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="492" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S QUESTION — cover an after-array, recite the walk that made it, then check</text>' +
    '<text x="36" y="510" font-size="12" fill="#334155">each operation costs exactly two swaps on the witness heap, and lands three different arrays: the insert adds a cell,</text>' +
    '<text x="36" y="526" font-size="12" fill="#334155">the serve drops one, the promotion keeps all ten and re-scores one — the standing form: “what does the array read after one operation?”</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The after-state drill plate: the built heap as the base row, cells 1 to 10 reading 96, 87, 74, 65, 26, 53, 19, 31, 42 and 8, with the passengers named beneath — then three operation rows. Kiran 91’s insert: 2 swaps up, landing 96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26, with Kiran’s landing cell 2 in emerald and the changed cells 5 and 11 in blue. Indrayani 96’s serve from the eleven-passenger heap: 2 swaps down, landing 91, 87, 74, 65, 26, 53, 19, 31, 42 and 8, with Kiran at cell 1 in emerald and the changed cells 2 and 5 in blue. Harsh’s promotion to 92: 2 swaps up, landing 96, 92, 74, 87, 26, 53, 19, 65, 42 and 8, with Harsh’s landing cell 2 in emerald and the changed cells 4 and 8 in blue. The drill strip at the foot: cover an after-array, recite the walk that made it, then check — the standing form is what the array reads after one operation." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The after-state drill — one heap, three operations, three landings</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Cover any after-array, recite the swap walk that produced it, then check — the register’s standing question.</text>' +
    base +
    row1 +
    row2 +
    row3 +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH INSERT DRILL PLATE (solution figure) — the post-extract   */
/* heap drawn as a tree (Kiran 91 at the root where Indrayani stood),  */
/* with a follow-up booking scored 96 — the same urgency the desk     */
/* gave the served emergency — joining at cell 11 and riding THREE    */
/* swaps up: over Jayant 26 (11 → 5), over Bhaskar 87 (5 → 2), over   */
/* Kiran 91 (2 → 1), taking the root. The walk ledger at the right;   */
/* the after-array below reads [96, 91, 74, 65, 87, 53, 19, 31, 42,   */
/* 8, 26] — cell for cell the heap the insert witness left: the       */
/* round trip closes (serve 2 swaps down, re-book 3 up).              */
/* ------------------------------------------------------------------ */
function ds6RInsertDrillSvg(): string {
  const W = 1000
  const H = 544

  const head = (x2: number, y2: number, dx: number, dy: number, col: string): string => {
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const bx = x2 - ux * 10
    const by = y2 - uy * 10
    const w = 4
    return (
      '<polygon points="' + x2 + ',' + y2 + ' ' + (bx - uy * w).toFixed(1) + ',' + (by + ux * w).toFixed(1) + ' ' + (bx + uy * w).toFixed(1) + ',' + (by - ux * w).toFixed(1) + '" fill="' + col + '"/>'
    )
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, col: string): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="1.8"/>' + head(x2, y2, x2 - x1, y2 - y1, col)

  const link = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#64748b" stroke-width="1.4"/>'

  const node = (cx: number, cy: number, num: string, name: string, newcomer: boolean, root: boolean): string => {
    const stroke = newcomer ? '#d97706' : root ? '#059669' : '#94a3b8'
    const wd = newcomer || root ? 1.8 : 1.2
    return (
      '<rect x="' + (cx - 34) + '" y="' + (cy - 20) + '" width="68" height="40" rx="8" fill="' + (newcomer ? '#ffffff' : '#e2e8f0') + '" stroke="' + stroke + '" stroke-width="' + wd + '"/>' +
      '<text x="' + cx + '" y="' + (cy - 3) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + (newcomer ? '#d97706' : '#1e293b') + '">' + num + '</text>' +
      '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="12" fill="#334155">' + name + '</text>'
    )
  }
  const badge = (cx: number, cy: number, n: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + n + '</text>'

  const edges =
    link(440, 100, 280, 184) + link(440, 100, 600, 184) +
    link(280, 184, 180, 268) + link(280, 184, 380, 268) +
    link(600, 184, 520, 268) + link(600, 184, 720, 268) +
    link(180, 268, 130, 352) + link(180, 268, 230, 352) +
    link(380, 268, 330, 352) + link(380, 268, 430, 352)

  const nodes =
    node(440, 100, '91', 'Kiran', false, true) +
    node(280, 184, '87', 'Bhaskar', false, false) +
    node(600, 184, '74', 'Gauri', false, false) +
    node(180, 268, '65', 'Divya', false, false) +
    node(380, 268, '26', 'Jayant', false, false) +
    node(520, 268, '53', 'Farid', false, false) +
    node(720, 268, '19', 'Chinmay', false, false) +
    node(130, 352, '31', 'Harsh', false, false) +
    node(230, 352, '42', 'Anaya', false, false) +
    node(330, 352, '8', 'Esha', false, false) +
    node(430, 352, '96', 'follow-up', true, false)

  const path =
    arrow(424, 330, 390, 292, '#d97706') +
    arrow(372, 246, 290, 208, '#d97706') +
    arrow(290, 162, 426, 124, '#d97706') +
    badge(407, 311, 1) +
    badge(331, 227, 2) +
    badge(358, 143, 3) +
    '<text x="430" y="392" text-anchor="middle" font-size="12" fill="#64748b">the follow-up joins at cell 11</text>'

  const ledger =
    '<rect x="780" y="80" width="204" height="268" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="796" y="104" font-size="12.5" font-weight="700" fill="#1e293b">THE WALK</text>' +
    '<text x="796" y="132" font-size="12" font-weight="700" fill="#1e293b">swap 1 — over Jayant 26</text>' +
    '<text x="796" y="150" font-size="12" fill="#64748b">cell 11 → 5</text>' +
    '<text x="796" y="186" font-size="12" font-weight="700" fill="#1e293b">swap 2 — over Bhaskar 87</text>' +
    '<text x="796" y="204" font-size="12" fill="#64748b">cell 5 → 2</text>' +
    '<text x="796" y="240" font-size="12" font-weight="700" fill="#1e293b">swap 3 — over Kiran 91</text>' +
    '<text x="796" y="258" font-size="12" fill="#64748b">cell 2 → 1</text>' +
    '<text x="796" y="294" font-size="12" font-weight="700" fill="#059669">the root is his</text>' +
    '<text x="796" y="312" font-size="12" fill="#64748b">the walk ends at cell 1</text>'

  const acell = (x: number, num: string, name: string, mode: string): string => {
    const stroke = mode === 'land' ? '#059669' : mode === 'move' ? '#2563eb' : '#94a3b8'
    const wd = mode === 'base' ? 1 : 1.8
    return (
      '<rect x="' + x + '" y="442" width="80" height="44" rx="6" fill="' + (mode === 'base' ? '#e2e8f0' : '#ffffff') + '" stroke="' + stroke + '" stroke-width="' + wd + '"/>' +
      '<text x="' + (x + 40) + '" y="459" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + num + '</text>' +
      '<text x="' + (x + 40) + '" y="476" text-anchor="middle" font-size="12" fill="#334155">' + name + '</text>'
    )
  }

  const afterData: { n: string; nm: string; m: string }[] = [
    { n: '96', nm: 'follow-up', m: 'land' },
    { n: '91', nm: 'Kiran', m: 'move' },
    { n: '74', nm: 'Gauri', m: 'base' },
    { n: '65', nm: 'Divya', m: 'base' },
    { n: '87', nm: 'Bhaskar', m: 'move' },
    { n: '53', nm: 'Farid', m: 'base' },
    { n: '19', nm: 'Chinmay', m: 'base' },
    { n: '31', nm: 'Harsh', m: 'base' },
    { n: '42', nm: 'Anaya', m: 'base' },
    { n: '8', nm: 'Esha', m: 'base' },
    { n: '26', nm: 'Jayant', m: 'move' },
  ]
  let after = '<text x="36" y="430" font-size="12.5" font-weight="700" fill="#1e293b">THE AFTER-ARRAY — cells 1…11, the round trip closed</text>'
  for (let k = 0; k < afterData.length; k++) {
    after += acell(36 + 84 * k, afterData[k].n, afterData[k].nm, afterData[k].m)
  }

  const notes =
    '<text x="36" y="510" font-size="12" fill="#334155">the serve spent 2 swaps down, the re-booking 3 up — insert and extract are inverse repairs on one law,</text>' +
    '<text x="36" y="528" font-size="12" fill="#334155">and the heap returns cell for cell to the array the insert witness left: [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh insert drill: the post-extract heap drawn as a complete tree — Kiran 91 at the root in emerald, Bhaskar 87 and Gauri 74 on the second level, Divya 65, Jayant 26, Farid 53 and Chinmay 19 on the third, Harsh 31, Anaya 42 and Esha 8 as leaves — with a follow-up booking scored 96 joining at cell 11 in amber and riding three swaps up: over Jayant 26 from cell 11 to 5, over Bhaskar 87 from cell 5 to 2, and over Kiran 91 from cell 2 to 1, taking the root; the walk ledger at the right names the three hops, and the after-array below reads 96, 91, 74, 65, 87, 53, 19, 31, 42, 8 and 26 — cell for cell the heap the insert witness left, the round trip closed." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh insert drill — the follow-up booking scored 96</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The post-extract heap — Kiran 91 at the root where Indrayani stood — takes a newcomer at cell 11; trace the sift before you read the ledger.</text>' +
    edges +
    nodes +
    path +
    ledger +
    after +
    notes +
    '</svg>'
  )
}

export const blocks6Ra: Block[] = [
  { kind: 'heading', text: 'The unit recited — the unit that pays a debt' },

  {
    kind: 'para',
    text: 'Unit 5’s completion review closed at a signed door, and the sign read: the waitlist will be served in O(log n), on the heap’s array address. Unit 6 is the other side of that door. It is the shortest content arc the book has shipped. And it is the only one that exists to pay a debt. Count the lessons with me. Three content seats plus this review make four. Lesson 6.1 gave the heap its address and its law. Lesson 6.2 gave the law its repair. Lesson 6.3 gave the repair its contract. And lesson 6.R — this review — makes you recite all three, until the witnesses answer before you even think. Chapter 5 was one structure refining itself six times. This unit is different. It is one structure delivered in three moves, and each move was forced by a question the move before it left open. Is the unit thin because it is short? No. Short is just what a debt-payment looks like. The address was already on loan from chapter 5. Only three things were left to build: the law, the repair and the contract. Read this lesson slowly, and aloud where you can. A review is a recital, and a recital sticks best in the ear.',
  },

  {
    kind: 'para',
    text: 'The world is the Amba Valley Railway’s monsoon waitlist. One short paragraph can name its three carriers. Carrier one is the morning list. Ten waitlisted passengers, in arrival order, each with a priority score — a higher score means more urgent. Here they are: Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26. Indrayani’s 96 is the medical emergency the whole unit keeps serving. Carrier two is the emergency insert. Kiran is scored 91 by the medical desk, and he books the 11:40 — the newcomer who joins a heap that is already built. Carrier three is the promotion. Harsh is seated at 31. His condition worsens, until the desk re-scores him 92 — a passenger already inside the heap whose value changes underneath him. Every witness this review re-runs rides one of those three carriers. And no number below is borrowed from any textbook. The valley computed them first. Three carriers, one railway. Every drill below rides one of them.',
  },

  {
    kind: 'para',
    text: 'Now say the debts out loud, and say them exactly. A review that cannot name what it owes is only a summary. Debt one is old. Chapter 4’s lesson 4.2 shipped the priority waitlist as an honest confession. Inserting was cheap — O(1), just a name appended. But serving the most urgent passenger meant scanning all n candidates, every single time the window opened. On the ten-name morning list that is ten reads a serve. And that lesson named chapter 6 as the promise: the scan would end. Debt two is older and quieter. Chapter 2 taught the array under a fixed-capacity confession — contiguous cells, computed addresses, and the ripple. The chapters in between bought pointers to escape that confession. The heap declines the purchase. It lives in the array’s own cells, with kinship done by arithmetic — parent ⌊i/2⌋, children 2i and 2i + 1. That is exactly the representation chapter 5 pinned as the complete tree’s address. Chapter 5 then left it on the doorstep, labelled B07, for this unit to collect. So: one unit, two accounts. The array re-hired entire. The serve debt paid in full. Keep those two bills in your pocket. Every witness below is a receipt against one of them.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'heap', def: 'a complete binary tree with a law inside every node. In the max form, each parent’s priority is at least its children’s. So the most urgent passenger sits permanently in cell 1. The min form mirrors the comparison' },
      { term: 'array encoding', def: 'the heap’s representation: node i lives in cell i. Its parent sits at ⌊i/2⌋, its children at 2i and 2i + 1. No pointers — kinship as arithmetic. Chapter 5’s B07, kept' },
      { term: 'heap property', def: 'the law itself — every parent ≥ its children in the max form, ≤ in the min form. It is local, and partial, and that is enough: it pins the extreme to the root without sorting anything' },
      { term: 'sift up', def: 'the insert’s repair: the newcomer climbs while it outranks its parent at ⌊i/2⌋. One swap per level, at most the height. Kiran 91’s ride was exactly 2 swaps' },
      { term: 'sift down', def: 'the extract’s repair: the moved leaf descends against its stronger child, one swap per level. Jayant 26’s ride from the root was exactly 2 swaps' },
      { term: 'build-heap', def: 'the bottom-up heapify: for i = ⌊n/2⌋ down to 1, sift node i down. On the scrambled ten-list it costs exactly 7 swaps, and the honest bound is O(n)' },
      { term: 'leaf band', def: 'the cells ⌊n/2⌋ + 1 … n. On the ten-list, cells 6…10 hold the five leaves. The build starts one cell below the band, because leaves are already one-node heaps' },
      { term: 'priority queue ADT', def: 'the contract riding the heap: insert, extract-max, peek, isEmpty — plus the change-priority verb. Operations named, representation hidden, chapter 1’s law kept' },
      { term: 'after-state', def: 'what the array reads after one operation. The standing exam register: name the verb, walk the swaps, read the cells' },
      { term: 'the two dialects', def: 'the max form (this book’s waitlist, extract-max) and the min form (deadlines and distances, extract-min). The same machinery — only the comparison is flipped' },
    ],
  },

  {
    kind: 'table',
    caption: 'The unit census — four seats. Each seat brings its flagship witnesses and its one-line law. Every number comes back in this review’s witness section, walked again.',
    head: ['Seat', 'The seat’s name', 'Its flagship witnesses', 'Its one-line law'],
    rows: [
      ['6.1', 'The Heap Property and Array Encoding', 'the ten-passenger census; nodes 4, 5, 9; the leaf band 6…10; the height ⌊log₂ 10⌋ = 3', 'the complete tree’s address — parent ⌊i/2⌋, children 2i and 2i + 1 — plus one law inside every node: the root is the most urgent, in one read'],
      ['6.2', 'Sift Up, Sift Down, Build-Heap', 'the 7-swap build; Kiran’s 2-swap insert; Jayant’s 2-swap extract; the naive 8 against the bottom-up 7', 'every verb breaks the law at one place; the sift repairs it along one root path, at most the height — and the build, bottom-up, is honest O(n)'],
      ['6.3', 'The Priority Queue in Practice', 'the ADT census; Harsh’s 2-swap promotion to 92; the scan 10 against the heap’s 2 swaps', 'operations named, representation hidden — the ADT rides the heap, and 4.2’s serve debt is paid in one read plus a repair'],
      ['6.R', 'Unit 6 Completion Review', 'every witness above, re-run as drills — plus the after-state register and the nine-structure cost table', 'recite the numbers until they answer before you think; then stand on chapter 7’s doorstep'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table the way an auditor would. Go column by column. The seat names are the unit’s table of contents, word for word. The witnesses are concrete. Not “a heap of n nodes” — ten named passengers, a 7-swap build, a 2-swap insert, a 2-swap extract, a 2-swap promotion, an 8-swap naive path. And every count was computed, not asserted, by the seat that owns it. Now read the law column as the unit’s spine, in four sentences. Each sentence stands on the one below it. The address comes first. The law is poured into it. The repair keeps the law. The contract rides the repair. Drop any rung, and everything above it collapses. That is the concept map’s whole point, one heading below. You will meet each edge twice here: once in words, once in the drawing.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit is the book’s debt-payer',
    text: 'Count the chapters first — the count is a clue. This is the book’s shortest content arc: three seats plus a review. Why so short? Because most of the heap was already on the shelf. The complete tree’s shape is chapter 5’s. The array representation is chapter 5’s B07, kept. The logarithm algebra belongs to the Mathematics shelf. Even the sorting family that grows on this root — heapsort — lives in the Algorithms book. It is cross-referenced at the extract’s close, and never duplicated here. So what was left to build? Exactly three things: the law inside the node, the repair that keeps it, and the contract that rides it. That small build settles two standing accounts. Chapter 2’s array is re-hired entire — its cells were never the problem, only the missing law inside them. Chapter 4’s waitlist has its O(n) serve scan turned into one read plus a repair. And two neighbours knock at their own doors: the Operating Systems book’s ready queue rides the same structure, and the Algorithms book’s Dijkstra walks the min form. Both are cross-referenced, never duplicated. A small bill, paid in three parts. That is the whole unit.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, read aloud',
    steps: [
      'Take 6.1 first. The morning list seats ten passengers into the complete tree. Levels 0 through 2 fill with 1 + 2 + 4 = 7 nodes. Level 3 holds the remaining 3, left to right. So the height is ⌊log₂ 10⌋ = 3. The leaves sit in cells ⌊10/2⌋ + 1 … 10 = 6…10. And the address arithmetic is its own drill: node 4’s children at 8 and 9, node 9’s parent at 4, node 5’s parent at 2.',
      'So, 6.2 walks the repairs. The scrambled list is heapified bottom-up — i = ⌊10/2⌋ = 5 down to 1 — and it costs exactly 7 swaps. The landing is [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Then Kiran 91 joins at cell 11, and rides 2 swaps up. Then Indrayani 96 is served: Jayant 26 moves to the root, and rides 2 swaps down. And the naive insert-each path would spend 8 against the bottom-up 7.',
      'Now, 6.3 closes the contract. The verbs are named — insert, extract-max, peek, isEmpty, change-priority — and the representation is hidden. Harsh’s re-score to 92 rides 2 swaps up. And the debt gets its receipt in one line. Lesson 4.2’s scan read all 10 candidates a serve. The heap serves the root in one read, and repairs in 2 swaps, at most ⌊log₂ 10⌋ = 3 levels.',
      'Check the review’s own job. Every number above is re-walked in this lesson’s witness section, as a drill — cover, recite, check. And the exercises re-run them cold. Fourteen drills, across the three seats and the doorstep.',
      'Hence the census in one breath. Ten passengers. A 7-swap build. A 2-swap insert. A 2-swap extract. A 2-swap promotion. An 8-swap naive path. And one debt, paid.',
    ],
    answer: 'The unit’s receipts: the census 10, the height 3, the leaf band 6…10; the build 7 swaps landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]; Kiran 2 up; Indrayani’s serve 2 down; Harsh 2 up to 92; the naive 8 against the 7 — and 4.2’s scan of 10 against the heap’s 2 swaps.',
  },

  { kind: 'heading', text: 'The concept map — four stations joined by three named edges' },

  {
    kind: 'para',
    text: 'An honest review map is not a decoration. It is a check of which idea needs which. So fix the grammar before the drawing. A station is a concept. It is in the map for one reason: the station before it left a door open. An edge is that door. It is the precise, nameable reason the next concept had to exist — the question the previous structure could receive, but could not answer. This unit owns four stations — the array encoding, the heap property, the sift discipline, the priority queue — joined by three named edges. And no unit starts from nothing. So the map has an inherited door at its entry: chapter 5’s complete tree, the shape itself, feeds the first station through the doorstep already pinned as B07. The entry edge is kept, not named. One exit arrow leaves the far end, for chapter 7’s hash tables. Learn the three named edges, and you can rebuild the whole chapter’s plot from an empty page.',
  },

  {
    kind: 'para',
    text: 'Name the three edges now, before any drawing. Each name is a sentence of chapter history. **The law poured in** runs from the array encoding to the heap property. The addressed shape is only a shape until every node carries a rule: a parent’s payload outranks its children’s. The moment that law lands, the root becomes the most urgent passenger’s permanent address. Finding her costs one read, O(1). **The repair** runs from the heap property to the sift discipline. It is a law that every verb breaks. An insert lands a stranger at the bottom. A serve drags the last leaf to the top. So the law needs a discipline that restores it locally, along one root path, at most the height in swaps. **The contract riding it** runs from the sift discipline to the priority queue. Once the verbs are priced — insert and extract-max at O(log n), peek at O(1) — the operations can be named, and the representation hidden. That is chapter 1’s ADT law, finally riding a heap. Three edges, three sentences. And the unit in one line: an address, a law inside it, a repair that keeps the law, a contract riding the whole.',
  },

  {
    kind: 'figure',
    caption: 'The unit’s concept map. Chapter 5’s complete tree stands at the door as the inherited shape — 7 nodes fill levels 0–2, 3 ride level 3 — and it feeds the array encoding station through the doorstep kept (B07). Inside the dashed unit boundary sit four stations: the array encoding (parent ⌊i/2⌋, children 2i and 2i + 1, node 4 → 8 and 9, leaves 6…10); the heap property (every parent ≥ its children, the root Indrayani 96 in one read); the sift discipline (insert sifts up, extract sifts down, the 7-swap build, Kiran’s 2, Jayant’s 2); and the priority queue riding it (insert · extract-max · peek · isEmpty, the scan 10 against the 2 swaps — paid). The three named edges join them: the law poured in, the repair, the contract riding it. And one exit arrow leaves for chapter 7’s hash tables, where the roster is found in one probe.',
    svg: ds6RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. The doorstep kept is visible in the arithmetic. Node 4’s children sit at cells 8 and 9. Node 9’s parent sits at cell 4. Those are the same laws chapter 5 pinned — now doing heap work, without a single pointer bought. The law poured in is visible in the root. Indrayani 96 sits at cell 1 of the built heap, and reading her costs one access. The scan 4.2 needed ten. The repair is visible in the swap counts. The build spends 7. Kiran’s insert spends 2. The serve spends 2. Harsh’s promotion spends 2. Never more than the height’s 3 levels could hold. The contract riding it is visible in the census of verbs: insert, extract-max, peek, isEmpty, change-priority — five names a caller can call, without ever learning that a heap exists underneath. And the exit is visible in the question the heap cannot answer: is Anaya on the list? That is a membership question. The heap’s answer is a full walk. Chapter 7’s hash table promises that answer in one probe.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the unit as three unrelated tricks',
    text: 'Here is the standing misreading of a short unit. People file its seats as three separable tricks — “the arithmetic, the swaps, the ADT” — and then reach for the right file by memory. The map refuses the filing cabinet. This is one structure, lawed, repaired and ridden. Each station is meaningless without the one before it. Try an after-state question without the address arithmetic. You cannot even begin the swap walk — you must know whose parent sits where, before you can say who swaps with whom. Try a sift trace you cannot check against the heap property. That is just motion — the property is what tells you when the walk may stop. And an ADT price you cannot justify without the sift is a memorised line. The O(log n) IS the height of one root path. Drop a rung, and the ladder above it is decoration. Take the rungs in order, every time.',
  },

  {
    kind: 'table',
    caption: 'The edges of the concept map — the inherited entry, plus the unit’s own three named edges. Each row carries the exact hand-off, and the number that rides it.',
    head: ['The edge', 'Runs', 'The exact hand-off', 'The number that rides it'],
    rows: [
      ['the doorstep kept — inherited', 'ch.5 → the array encoding', 'the complete tree’s array representation, re-hired entire: node i in cell i, no pointers bought', 'node 4 → children 8 and 9; node 9 → parent 4; the height ⌊log₂ 10⌋ = 3'],
      ['the law poured in', 'the encoding → the property', 'a parent’s payload outranks its children’s — the root becomes the extreme’s permanent address', 'Indrayani 96 at cell 1 — one read, O(1)'],
      ['the repair', 'the property → the sift', 'every verb breaks the law at one place; the sift restores it along one root path, at most the height', 'build 7 · insert 2 · extract 2 · promotion 2 — at most ⌊log₂ 10⌋ = 3 levels'],
      ['the contract riding it', 'the sift → the priority queue', 'the verbs are named, the representation hidden — chapter 1’s ADT law rides a heap', 'insert · extract-max · peek · isEmpty · change-priority; the scan 10 against the 2 swaps'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Ride the map — the three hand-offs in numbers',
    steps: [
      'Take the first station. The encoding receives the shape. Ten passengers seat into cells 1…10 with no pointers, and the arithmetic is already complete: parent ⌊i/2⌋, children 2i and 2i + 1. The leaves are marked by arithmetic alone, in cells 6…10. And the height is ⌊log₂ 10⌋ = 3.',
      'So, cross the law poured in. The property lands: every parent ≥ its children. And the arrival order fails it at once — Anaya 42 at the root, Bhaskar 87 beneath her. So the build pours: 7 swaps, i = 5 down to 1, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] with Indrayani at cell 1. The extreme is found in one read.',
      'Now, cross the repair. Kiran 91 joins at cell 11, and the law is broken at one place: the newcomer outweighs Jayant 26 above him. The sift walks him up 2 swaps, and the law holds again. Then Indrayani is served: Jayant 26 takes the root, and the sift walks him down 2 swaps. And Harsh’s 92 rides 2 swaps up, from cell 8.',
      'Check the contract riding it. The caller says insert, extract-max, peek, isEmpty, change-priority — and never learns that cells and swaps exist. The prices are the height’s prices: O(log n) a verb, with peek at O(1). And 4.2’s debt gets its receipt: the scan of 10 against the heap’s 2 swaps on Indrayani’s serve.',
      'Hence the exit. The heap answers “who is most urgent?” in one read. But “is this name on the list?” costs it a full walk. That membership question is the one chapter 7’s hash table promises to answer in one probe — at a door this review opens in its last section.',
    ],
    answer: 'The ride in one line: the shape (7 + 3, height 3) → the address (⌊i/2⌋, 2i, 2i + 1) → the law (96 at the root, one read) → the repair (7 to build, 2 to insert, 2 to serve, 2 to promote) → the contract (five verbs, the representation hidden, the debt paid) → the exit (membership in one probe — chapter 7).',
  },
]

/* Seat 6.R — “Unit 6 Completion Review”. Part B: the MIDDLE third —
   THE WITNESSES RE-RUN, every content pin re-walked as a review drill:
   the census and the address arithmetic (Illustration 3 + the address
   register + the locality theorem); the build-heap 7-swap ledger
   (Illustration 4, the BUILD-MAX-HEAP and SIFT-DOWN algorithms, the
   linear-build derivation, the naive 8-swap ledger against the 7);
   Kiran 91’s 2-swap insert (Illustration 5 + the SIFT-UP algorithm);
   Indrayani 96’s 2-swap serve with the improvement receipt (Illustration
   6); Harsh’s 2-swap promotion to 92 (Illustration 7); and the closing
   walks’ ledger table. */

export const blocks6Rb: Block[] = [
  { kind: 'heading', text: 'The witnesses re-run — walking every receipt again' },

  {
    kind: 'para',
    text: 'A review that only lists its numbers would be a table of contents wearing a hat. So this section re-runs the unit’s witnesses, the way the seats first ran them: swap by swap, census by census, cell by cell. Treat each witness as a drill. Cover the paragraph beneath its name with your hand. Recite what you believe the numbers were. Then check. The recital you get wrong is the seat to reopen tonight. The recital you get right costs thirty seconds. Every number below was first computed in a content seat of this chapter. Nothing new is derived here, except by one honest step. And nothing is asserted that the seats did not walk. Be kind to yourself when you miss one. A miss is not a failure. It is a map of tonight’s revision.',
  },

  {
    kind: 'para',
    text: 'Think of the witnesses as the unit’s receipts, in the accountant’s sense. They are proof that the laws were not merely stated, but executed against the railway’s own data. The census proves the encoding on ten named passengers. The build proves that a scrambled list becomes a lawful heap in 7 counted swaps. The insert and the serve prove the two sifts, at exactly 2 swaps apiece. The promotion proves the change-priority verb on the same machinery. And the naive-versus-bottom-up census — 8 against 7 — proves the build’s honesty. Six receipts. And the review walks them in dependency order: the address first, because every walk below is a walk along its edges. The seats did the computing. This review only asks you to say the numbers back.',
  },

  {
    kind: 'para',
    text: '**Witness one — the census and the address.** The founding witness is the morning list itself, seated in the tree. Arrival order, with priorities: Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — cells 1 through 10, higher scores more urgent. The shape is chapter 5’s complete tree. Levels 0 through 2 hold the first seven passengers — 1 + 2 + 4 = 7. Level 3 holds the last three, left to right. So the height is ⌊log₂ 10⌋ = 3, because 2³ = 8 ≤ 10 < 16 = 2⁴. Then the address arithmetic does all the navigation the unit will ever need. And note, before the build: the arrival array is not yet a heap. Anaya 42 sits at the root, with Bhaskar 87 beneath her. The law is broken at cell 1 already. Can you see why? A parent must outrank a child, and 42 does not outrank 87.',
  },

  {
    kind: 'formula',
    name: 'The heap’s address — the array laws',
    latex: 'parent(i) = \\lfloor i/2 \\rfloor, \\quad left(i) = 2i, \\quad right(i) = 2i + 1',
    note: 'Node i’s parent at ⌊i/2⌋, children at 2i and 2i + 1. On the ten-list: node 4’s children at 8 and 9 — Harsh 31 and Indrayani 96 in the arrival seating. Node 9’s parent at 4. Node 5’s parent at 2. No pointers, no links — kinship as multiplication and halving. Halve to find the parent; double to find the children. That is the whole atlas.',
  },

  {
    kind: 'formula',
    name: 'The leaf band',
    latex: '\\lfloor n/2 \\rfloor + 1 \\le i \\le n',
    note: 'At n = 10: cells 6…10 hold the five leaves — Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 in the arrival seating. Cells 1…5 hold the internal nodes. A leaf is a one-node heap already — which is why the build starts one cell below the band. No drawing needed. The band is arithmetic too.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The census and the address, cold',
    steps: [
      'Take the census first. Ten passengers, cells 1…10 in arrival order — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — seated in the complete tree. Levels 0–2 are full with 7 nodes. Level 3 holds 3, left to right. And the height is ⌊log₂ 10⌋ = 3.',
      'So, read the arithmetic at the pinned nodes. Node 4’s children sit at 2 · 4 = 8 and 2 · 4 + 1 = 9 — Harsh 31 and Indrayani 96 in the arrival seating. Node 9’s parent sits at ⌊9/2⌋ = 4, and the check is built in: 9 = 2 · 4 + 1 names node 9 the right child of node 4. Node 5’s parent sits at ⌊5/2⌋ = 2, Bhaskar’s cell.',
      'Now, mark the leaf band by arithmetic alone. ⌊10/2⌋ + 1 = 6, so cells 6…10 are the leaves — Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26. And cells 1…5 are the internal nodes the build will visit, in reverse.',
      'Check the property against this seating. Anaya 42 at cell 1 is outweighed by Bhaskar 87 at cell 2. The max-heap law fails at the root itself. So the arrival array is a tree, but not yet a heap. Heapifying it is witness two’s work.',
      'Hence the census closes with the root’s promise in preview. Once the build lands Indrayani 96 at cell 1, reading the most urgent passenger costs one access — O(1). And every walk below rides the same three laws: parent ⌊i/2⌋, children 2i and 2i + 1, leaves at ⌊n/2⌋ + 1 … n.',
    ],
    answer: 'Cells 1…10: 42, 87, 19, 65, 8, 53, 74, 31, 96, 26. Node 4 → children 8 and 9; node 9 → parent 4; node 5 → parent 2. Leaf band 6…10 (Farid, Gauri, Harsh, Indrayani, Jayant), internal cells 1…5. Height ⌊log₂ 10⌋ = 3; the arrival seating is not yet a heap — 42 < 87 at the root.',
  },

  {
    kind: 'table',
    caption: 'The address register — the pinned nodes, read cold, with the passengers seated on the arrival tree. Every entry is arithmetic, never memory.',
    head: ['The node', 'Its parent', 'Its children', 'Who sits there (arrival seating)', 'Leaf or internal'],
    rows: [
      ['node 4', 'cell 2', 'cells 8 and 9', 'Divya 65, with Harsh 31 and Indrayani 96 below', 'internal'],
      ['node 5', 'cell 2', 'cell 10 only — 11 lies beyond n = 10', 'Esha 8, with Jayant 26 below', 'internal'],
      ['node 9', 'cell 4', 'none — cells 18 and 19 lie beyond n', 'Indrayani 96, the medical emergency', 'a leaf of level 3'],
      ['nodes 6…10', '— the band ⌊n/2⌋ + 1 … n', 'none — children lie beyond n', 'Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26', 'the five leaves'],
    ],
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The law is local, and that is the whole trick',
    text: 'The heap property is local — it speaks only of a node and its children. And it is partial — it says nothing about siblings or cousins. From that weak-looking law, the root’s maximality follows by the path argument. For any node x, walk parent-links from x up to the root. The property makes every ancestor at least x’s priority. So the root’s priority is at least x’s — for every x, in one argument. That is why Indrayani 96 sits at cell 1 of the built heap. That is why peek is O(1). And that is why nothing needed sorting: the extreme is pinned by a chain of local laws, not a global comparison. The same locality is why repairs are cheap. A verb breaks the law at one place. The sift walks one path — never the whole tree. Local laws, chained, pin a global winner. Small rules can do big work.',
  },

  {
    kind: 'para',
    text: '**Witness two — the build.** The build witness takes the scrambled arrival order — a lawful complete tree with the law broken — and repairs it bottom-up. The rule: for i = ⌊10/2⌋ = 5 down to 1, sift node i down. That order is the leaf band’s gift. Every leaf is already a one-node heap. So the work begins at the last internal node, cell 5, and walks toward the root. The engine’s count is exactly 7 swaps. The ledger below walks every one of them. Read it one row at a time. No rush. Each row is one small story.',
  },

  {
    kind: 'algorithm',
    title: 'BUILD-MAX-HEAP with SIFT-DOWN — the bottom-up heapify',
    lines: [
      { code: 'BUILD-MAX-HEAP(A, n)', note: 'the bottom-up heapify — from the last internal node up to the root' },
      { code: '  for i ← ⌊n/2⌋ down to 1', note: 'n = 10: i runs 5, 4, 3, 2, 1 — the leaf band is skipped entire' },
      { code: '    SIFT-DOWN(A, i, n)', note: 'each internal node is pushed down until it outweighs its children' },
      { code: 'SIFT-DOWN(A, i, n)', note: 'the repair of one node’s law, against the stronger child' },
      { code: '  while i has a child: 2i ≤ n', note: 'the leaf band ends the walk by arithmetic alone' },
      { code: '    c ← the child of i holding the larger priority', note: 'the stronger child is the one the law must respect first' },
      { code: '    if A[i] ≥ A[c] then stop', note: 'the law holds here — and below, by the build’s order' },
      { code: '    swap A[i] ↔ A[c];  i ← c', note: 'one swap, one level down — the walk’s unit of cost' },
    ],
    note: 'On the ten-list the engine counts exactly 7 swaps: four cells spend one apiece, and the root spends three. The landing is [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] — engine-verified a max-heap.',
  },

  {
    kind: 'table',
    caption: 'The build ledger — i = 5 down to 1 on the arrival order, with every swap named. Total: exactly 7 swaps.',
    head: ['The step i', 'The node seated', 'The walk', 'Swaps this step', 'The array after the step'],
    rows: [
      ['5', 'Esha 8', '8 under her child Jayant 26 — one swap, then the leaf band ends the walk', '1', '[42, 87, 19, 65, 26, 53, 74, 31, 96, 8]'],
      ['4', 'Divya 65', '65 under the stronger child Indrayani 96 — one swap, then a leaf', '1', '[42, 87, 19, 96, 26, 53, 74, 31, 65, 8]'],
      ['3', 'Chinmay 19', '19 under the stronger child Gauri 74 — one swap, then a leaf', '1', '[42, 87, 74, 96, 26, 53, 19, 31, 65, 8]'],
      ['2', 'Bhaskar 87', '87 under the stronger child Indrayani 96 — one swap; then 87 ≥ 65 and 26, stop', '1', '[42, 96, 74, 87, 26, 53, 19, 31, 65, 8]'],
      ['1', 'Anaya 42', '42 under 96 (1 → 2), then under 87 (2 → 4), then under 65 (4 → 9) — a leaf at last', '3', '[96, 87, 74, 65, 26, 53, 19, 31, 42, 8]'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the last row twice. It carries the build’s whole character. Anaya 42 — the root of the arrival seating, the first name on the list — is the passenger the heap demotes. Three swaps, in one straight descent: 1 → 2 → 4 → 9, landing as a leaf beside Esha 8. The root’s step is the expensive one. Why? It sifts through the tallest subtree. The four steps below it spend one apiece, because their subtrees are short. And that distribution is not an accident of this list. It is the linear bound’s whole engine — as the derivation below makes exact. Say the descent out loud with me: 1 → 2 → 4 → 9. Three swaps, one passenger, one straight fall.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. The build ledger, walked',
    steps: [
      'Take the opening. i = 5. Esha 8, the last internal node, sits over her only child, Jayant 26 in cell 10. And 8 < 26, so the pair swaps. Esha lands in the leaf band, and the step costs 1.',
      'So, the middle steps. i = 4: Divya 65 sits over Harsh 31 and Indrayani 96. The stronger child is Indrayani. Swap — Divya lands at cell 9, cost 1. Then i = 3: Chinmay 19 sits over Farid 53 and Gauri 74. The stronger child is Gauri. Swap — Chinmay lands at cell 7, cost 1.',
      'Now, i = 2. Bhaskar 87 sits over Indrayani 96 and Jayant 26. The stronger child is Indrayani again. Swap — Bhaskar lands at cell 4. And there he stops: his children, Harsh 31 and Divya 65, are both beneath him. Cost 1.',
      'Check i = 1. Anaya 42 sits over Indrayani 96 and Gauri 74. 96 is stronger — swap, and 42 goes to cell 2. Now she is over Bhaskar 87 and Jayant 26. 87 is stronger — swap, and 42 goes to cell 4. Now she is over Harsh 31 and Divya 65. 65 is stronger — swap, and 42 goes to cell 9, a leaf. The walk ends. Cost 3.',
      'Hence the count and the landing. 1 + 1 + 1 + 1 + 3 = 7 swaps. And the heap reads [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — engine-verified a max-heap: every parent ≥ its children.',
    ],
    answer: 'The build: i = 5, 4, 3, 2 cost 1 swap each; i = 1 cost 3 (Anaya 1 → 2 → 4 → 9). Total exactly 7 swaps, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] — a verified max-heap with Indrayani 96 at cell 1.',
  },

  {
    kind: 'derivation',
    title: 'The honest linear build — why 7 swaps is not luck',
    statement: 'The bottom-up build of the ten-passenger list cost exactly 7 swaps, and the naive insert-each path 8. Derive the general law the pair witnesses: the bottom-up build is O(n).',
    steps: [
      { label: 'Count the cheap majority', formula: '\\lceil n/2 \\rceil \\text{ sift at most 1 level}', explanation: 'Half the nodes — on the ten-list, the five leaves at cells 6…10 — are never visited at all. And their parents, ⌈n/2⌉ of them, can sift at most one level. The bottom storey is where the nodes are, and where the work is not.' },
      { label: 'Halve as you climb', formula: '\\lceil n/4 \\rceil \\le 2 \\text{ levels}, \\; \\lceil n/8 \\rceil \\le 3', explanation: 'A quarter of the nodes sit one storey up, and they sift at most two levels. An eighth sifts at most three. The crowd thins exactly as the subtrees deepen.' },
      { label: 'Sum the series', formula: '\\sum_{k \\ge 0} \\left\\lceil \\frac{n}{2^{k+1}} \\right\\rceil \\cdot O(k) = O(n)', explanation: 'The weighted sum collapses. The heights are paid where the nodes are many. And the halving series of node counts beats the slowly growing series of heights.' },
      { label: 'Check against the witnesses', explanation: 'On the ten-list the engine counted 7 bottom-up swaps — four cells at one apiece, the root at three — and 8 on the naive path, whose every arrival can be asked to climb the full height: O(n log n) in general. At ten passengers the gap is one swap. And it widens as the waitlist grows.' },
    ],
    result: 'The bottom-up build is linear — O(n) — because it pays its sifts where sifting is cheap: on the ten-list, 7 swaps against the naive 8, the pinned pair the general law witnesses.',
  },

  {
    kind: 'para',
    text: 'The naive path deserves its own ledger. The register loves the comparison, and the ledger is the comparison’s proof. So build the same ten arrivals the insert-each way — every newcomer appended, then sifted up — and count. The engine’s total is exactly 8 swaps. That is one more than the bottom-up build spent on the identical list. And the shape of the ledger is the story. Most arrivals spend nothing, or one swap. One arrival — the medical emergency — spends three. Cover the ledger’s swap column and recite the ten costs before you check. That is the drill.',
  },

  {
    kind: 'table',
    caption: 'The naive ledger — the same ten arrivals, built one insert at a time. Total: exactly 8 swaps, against the bottom-up 7.',
    head: ['The arrival', 'Joins at cell', 'The sift-up', 'Swaps', 'Running total'],
    rows: [
      ['Anaya 42', '1', 'the root — no parent to ask', '0', '0'],
      ['Bhaskar 87', '2', 'over Anaya 42 (2 → 1) — the root is his', '1', '1'],
      ['Chinmay 19', '3', 'under Bhaskar 87 at once', '0', '1'],
      ['Divya 65', '4', 'over Anaya 42 (4 → 2), stops under Bhaskar 87', '1', '2'],
      ['Esha 8', '5', 'under Divya 65 at once', '0', '2'],
      ['Farid 53', '6', 'over Chinmay 19 (6 → 3), stops under Bhaskar 87', '1', '3'],
      ['Gauri 74', '7', 'over Farid 53 (7 → 3), stops under Bhaskar 87', '1', '4'],
      ['Harsh 31', '8', 'under Anaya 42 at once', '0', '4'],
      ['Indrayani 96', '9', 'over Anaya 42 (9 → 4), over Divya 65 (4 → 2), over Bhaskar 87 (2 → 1)', '3', '7'],
      ['Jayant 26', '10', 'over Esha 8 (10 → 5), stops under Bhaskar 87', '1', '8'],
    ],
  },

  {
    kind: 'para',
    text: 'Set the two landings side by side, and the census closes honestly. The bottom-up build lands [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. The naive path lands [96, 87, 74, 65, 26, 19, 53, 31, 42, 8]. Two different lawful heaps — agreeing at eight of ten cells, and trading Farid 53 with Chinmay 19 at cells 6 and 7. Both are max-heaps. The engine verified both, parent by parent. The counts, 7 against 8, are the pinned receipt. And the honest bound is the bottom-up side’s promise: O(n) against the naive O(n log n). The gap widens as the waitlist grows. Why? The naive path must ask every arrival to climb, while the bottom-up path asks the cheap majority almost nothing. Two lawful heaps, one list. That is the heap’s honesty: many roads, one law.',
  },

  {
    kind: 'para',
    text: '**Witness three — the insert.** The insert witness is the emergency. Kiran, scored 91 by the medical desk, books the 11:40. He joins the built heap at cell 11. The array grows by one. The shape stays complete. And the law is broken at exactly one place: the newcomer outweighs his parent. The sift-up rule is one sentence: while the newcomer outranks the parent at ⌊i/2⌋, swap. Kiran’s ride is exactly 2 swaps. Two hops, and the law is whole again.',
  },

  {
    kind: 'algorithm',
    title: 'SIFT-UP — the insert’s repair',
    lines: [
      { code: 'SIFT-UP(A, j)', note: 'the newcomer climbs from cell j' },
      { code: '  while j > 1 and A[⌊j/2⌋] < A[j]', note: 'the law is broken exactly while the parent is outweighed' },
      { code: '    swap A[j] ↔ A[⌊j/2⌋]', note: 'one swap, one level up' },
      { code: '    j ← ⌊j/2⌋', note: 'the parent’s cell — arithmetic, never a pointer' },
    ],
    note: 'Kiran 91’s witnessed ride: 2 swaps, from cell 11 to cell 2, stopping under Indrayani 96 — at most ⌊log₂ 11⌋ = 3 levels were available, and he spent 2.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. Kiran’s two hops',
    steps: [
      'Take the join. Kiran 91 lands at cell 11 of [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. His parent sits at ⌊11/2⌋ = 5 — Jayant 26. And the law is broken there: 91 > 26.',
      'So, swap 1. Kiran and Jayant trade cells 11 and 5. Kiran sits at 5. Jayant is parked at 11, in the leaf band. Then the walk looks up: the parent at ⌊5/2⌋ = 2 is Bhaskar 87.',
      'Now, swap 2. 91 > 87, so Kiran and Bhaskar trade cells 5 and 2. Kiran sits at 2. Bhaskar is demoted to 5. And the walk looks up once more: the parent at ⌊2/2⌋ = 1 is Indrayani 96.',
      'Check the stop. 91 < 96, so the law already holds. The newcomer sits beside Gauri 74 at cell 3, under the root. And the walk ends at exactly 2 swaps — one level inside the height’s 3.',
      'Hence the after-state — the register’s favourite line. The heap reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]. Kiran at cell 2. Bhaskar demoted to 5. Jayant parked at 11. Indrayani still the root.',
    ],
    answer: 'Kiran 91: swap over Jayant 26 (11 → 5), swap over Bhaskar 87 (5 → 2), stop under Indrayani 96 — exactly 2 swaps; the heap reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26].',
  },

  {
    kind: 'para',
    text: '**Witness four — the serve.** The serve witness is the debt’s collection. Indrayani 96 takes the 11:40 window. Serving the root is one read — O(1), the promise. Then comes the repair. The last passenger, Jayant 26 at cell 11, moves to the root cell, and sifts down against the stronger child, until the law holds. The engine’s count is exactly 2 swaps. And the landing is the unit’s most-quoted after-state.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The serve — Jayant’s two swaps',
    steps: [
      'Take the read. Cell 1 holds Indrayani 96 — one access, the serve itself — and she leaves the array. The heap shrinks to ten. And the shape is repaired by moving Jayant 26, the last leaf, into cell 1.',
      'So, comparison 1. Jayant’s children sit at cells 2 and 3 — Kiran 91 and Gauri 74. The stronger child is Kiran. And 26 < 91, so swap 1 trades cells 1 and 2: Kiran rises to the root, Jayant falls to cell 2.',
      'Now, comparison 2. Jayant’s children sit at cells 4 and 5 — Divya 65 and Bhaskar 87. The stronger child is Bhaskar. And 26 < 87, so swap 2 trades cells 2 and 5: Bhaskar rises to cell 2, Jayant falls to cell 5.',
      'Check the stop. Jayant’s only child within n = 10 is Esha 8 at cell 10. And 26 > 8, so the law holds. The walk ends at exactly 2 swaps — two comparisons-and-swaps against the height’s 3 levels.',
      'Hence the after-state. The heap reads [91, 87, 74, 65, 26, 53, 19, 31, 42, 8] — the pre-insert shape, with Kiran at the root where Indrayani stood. And the debt is receipted: 4.2’s scan read all 10 candidates to serve. The heap read one cell, and spent 2 swaps.',
    ],
    answer: 'Indrayani 96 served in one read; Jayant 26 to the root, then 2 swaps — with Kiran 91 (Jayant 1 → 2), with Bhaskar 87 (Jayant 2 → 5); landing [91, 87, 74, 65, 26, 53, 19, 31, 42, 8] — the scan 10 against the heap’s 2 swaps.',
  },

  {
    kind: 'para',
    text: 'Stop on that last clause. It is the unit’s whole reason. Lesson 4.2’s waitlist served the most urgent passenger by scanning all n = 10 candidates. Ten reads, every serve. The heap serves the root in one read, and repairs in at most ⌊log₂ 10⌋ = 3 levels. The witnessed repair spent 2 swaps. So here is one serve, with the two bills side by side: the scan’s 10 reads, against the heap’s 1 read plus 2 swaps. That is the improvement promise kept — receipted on the railway’s own passenger. And the cost table in this review’s craft census prints it as the unit’s closing line. One read plus a repair, against ten reads, every serve. Say it like a receipt, because it is one.',
  },

  {
    kind: 'para',
    text: '**Witness five — the promotion.** The promotion witness is the change-priority verb. Harsh is seated at cell 8 with 31. His condition worsens, and the desk re-scores him 92. The score rises. So the law can break only against his ancestors — and the repair is a sift up, the insert’s own machinery, from an interior cell. The ride is exactly 2 swaps. The verb changes a value; the heap decides the direction.',
  },

  {
    kind: 'example',
    title: 'Illustration 7. Harsh’s promotion to 92',
    steps: [
      'Take the re-score. Harsh’s 31 becomes 92, in cell 8 of the built heap [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. And the law is broken above him at once: his parent at ⌊8/2⌋ = 4 is Divya 65, and 92 > 65.',
      'So, swap 1. Harsh and Divya trade cells 8 and 4. Harsh sits at 4. Divya is parked at 8. And the walk looks up: the parent at ⌊4/2⌋ = 2 is Bhaskar 87.',
      'Now, swap 2. 92 > 87, so Harsh and Bhaskar trade cells 4 and 2. Harsh sits at 2. Bhaskar is demoted to 4. And the walk looks up once more: the parent at cell 1 is Indrayani 96.',
      'Check the stop. 92 < 96, so the law holds. Harsh lands under the root, beside Gauri 74 at cell 3. And the walk ends at exactly 2 swaps — the third two-swap witness in a row.',
      'Hence the after-state. The heap reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8]. Harsh at cell 2. Bhaskar at 4. Divya parked at 8. And the root unchanged — a promotion that never threatened the maximum.',
    ],
    answer: 'Harsh 92: swap over Divya 65 (8 → 4), swap over Bhaskar 87 (4 → 2), stop under Indrayani 96 — exactly 2 swaps; the heap reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8].',
  },

  {
    kind: 'para',
    text: '**Witness six — the naive against the bottom-up** — was already walked above as a ledger. It closes the receipts with a census rather than a walk. The same ten arrivals, two builds: 8 swaps one way, 7 the other, two lawful heaps differing only at cells 6 and 7. Six receipts now stand. The census. The build. The insert. The serve. The promotion. The comparison. And the table below files them the way the register will ask for them: one line a verb, with the landing array beside the count.',
  },

  {
    kind: 'table',
    caption: 'The walks’ ledger — every witnessed verb, its swap count and its landing. Five walks, twenty-one counted swaps, and every one walked above.',
    head: ['The verb', 'Its witness', 'Swaps', 'The landing'],
    rows: [
      ['build — bottom-up', 'i = 5 down to 1 on the arrival order', '7', '[96, 87, 74, 65, 26, 53, 19, 31, 42, 8]'],
      ['insert — sift up', 'Kiran 91 joins at cell 11', '2', '[96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]'],
      ['extract-max — sift down', 'Indrayani 96 served; Jayant 26 to the root', '2', '[91, 87, 74, 65, 26, 53, 19, 31, 42, 8]'],
      ['change-priority — sift up', 'Harsh re-scored 31 → 92 at cell 8', '2', '[96, 92, 74, 87, 26, 53, 19, 65, 42, 8]'],
      ['build — naive, insert-each', 'the same ten arrivals, one at a time', '8', '[96, 87, 74, 65, 26, 19, 53, 31, 42, 8]'],
    ],
  },

  {
    kind: 'para',
    text: 'Five receipts. Twenty-one counted swaps — 7 + 2 + 2 + 2 + 8. Every one walked above. Every one landing a lawful heap. And every one an exercise below. The witnesses are now yours twice over: once from the seats, once from this recital. So what does the register do with them? The standing families of questions, the after-state register, and the cost table the whole book has been building toward. That is the craft census, next. Say the total out loud before you go: twenty-one swaps, five receipts, one law.',
  },
]

/* Seat 6.R — “Unit 6 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS (the GATE S4 register’s four families; the
   after-state register’s definition, table and drill plate; the cost
   table figure ds6RCostTableSvg(); the week plan), THE CH.7 DOORSTEP
   (hash tables — the roster found in one probe, O(1) honest: the
   direct-address promise and the birthday collision problem; the
   heap’s log n against the hash’s one; Illustration 8), the quiz
   (pinned key [4, 0, 0, 1, 2]) and the exercise census (14 questions
   across L1/L2/L3 spanning all three content seats — at least three
   drills per seat — every solution a worked chain of 4+ connective-led
   steps) — the solution builders ds6RAfterStateSvg() and
   ds6RInsertDrillSvg() are defined in part A and called here. */

export const blocks6Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the after-state register and the cost table' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register does not examine this unit as history. It examines it as craft. And the heap’s craft arrives in four standing families. Every one of them is answered by a witness this review has just re-run. That is the point of re-running them: the register’s questions are the witnesses, with the names changed. So learn the family, recognise the question, and reach for the matching drill. The four families, with the drill that owns each, are the census below. History asks who and when. Craft asks how and why. This unit is craft.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'The array arithmetic — parent and children of node k, read off any drawn array: answered by the address laws, parent ⌊k/2⌋ and children 2k and 2k + 1, with the leaf band ⌊n/2⌋ + 1 … n as the standing follow-up.',
      'The heap-property check — is this drawn array a max-heap? — answered node by node: every parent ≥ its children, and the first failure convicts; the arrival seating failed at cell 1 itself, Anaya 42 outweighed by Bhaskar 87.',
      'The heapify trace — the swap walk after one insert or one serve: answered by the sift ledgers, hop by hop with the cells named, never by a memorised landing.',
      'The after-state census — what the array reads after one operation: answered by the register below, the unit’s most-quoted family, and the one the drill plate at the exercises exists for.',
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The after-state register',
    text: 'The register’s standing question, defined: given a heap and one operation — an insert, a serve, a change-priority — the after-state is the array the heap reads when the operation’s repair has finished. In five-year-old words: do one thing to the heap, let the swaps settle, then read the boxes out loud — that reading is the after-state. The question is asked in exactly three parts: the start state (which heap?), the operation (which verb, on which passenger?), and the landing (which cells moved, and where did the moved passenger stop?). Every part is answerable from the address arithmetic and the sift rules alone. No drawing is required. And that is why the register loves the form: it tests the whole unit in one line.',
  },

  {
    kind: 'table',
    caption: 'The after-state register — one operation, one landing, the standing exam form. All three operations cost exactly 2 swaps on the witness heap. The height’s ceiling is 3.',
    head: ['The operation', 'From', 'Swaps', 'The after-array'],
    rows: [
      ['insert Kiran 91', 'the built heap, ten passengers', '2 up', '[96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]'],
      ['serve Indrayani 96', 'the eleven-passenger heap', '2 down', '[91, 87, 74, 65, 26, 53, 19, 31, 42, 8]'],
      ['promote Harsh to 92', 'the built heap, ten passengers', '2 up', '[96, 92, 74, 87, 26, 53, 19, 65, 42, 8]'],
    ],
  },

  {
    kind: 'para',
    text: 'Notice what the register’s three rows share — the noticing is itself a drill. All three operations cost exactly 2 swaps on this heap. The height’s ceiling is ⌊log₂ 10⌋ = 3. So the bound is a ceiling, not a bill. The witnesses land one level inside it. And a register answer that quotes 3 swaps for a witnessed 2-swap walk has confused the law with the ledger. The second half of the craft census is the book’s one-page ledger of prices, updated for the last time this unit. Nine structures — everything the book has shipped — each priced on find-or-peek, on insert-or-build, and named with the law behind the price. Read it the way an engineer reads a catalogue. Not as a ranking — as a menu whose columns are questions. The structure you want is the one whose cheap column is the verb you actually perform. And the heap’s row is printed at the foot for exactly one reason: it is the row that pays the queue chapter’s standing debt. A ceiling is not a bill. Say that twice before any register answer.',
  },

  {
    kind: 'figure',
    caption: 'The cost table — every structure the book has priced so far. The array: O(log n) sorted search, 4 probes at 15; O(n) insert — the ripple. The linked list: O(n) search walking the couplings; the two-write insert. The stack: peek O(1) at the one open end. The queue ring: dequeue O(1) — and 4.2’s waitlist, which served by the O(n) scan, its debt now paid. The BST: O(h) — 4 balanced, 11 on the spine. The AVL: O(log n) guaranteed, at most 5 hops at 15. The threaded tree: the successor in one hop; the inorder walk O(n), no stack. The B-family: 3 node reads at 1,000,000 — the fan-out flattening the tree, 100³ = 1,000,000. And the heap, this unit’s row in emerald: peek O(1) — the root in one read; extract-max O(log n) — 2 swaps witnessed; insert O(log n); build O(n) — 7 against the naive 8; the debt paid, the scan of 10 against the heap’s 2 swaps.',
    svg: ds6RCostTableSvg(),
  },

  {
    kind: 'para',
    text: 'Read the table row by row. Each row is a chapter’s honest confession. The array confesses that computed addresses and the ripple are one contract. The linked list confesses the mirror. The stack and the ring confess nothing — their disciplines are their speeds. The BST confesses that order without shape is arrival-order roulette. The AVL confesses the price of the guarantee. The threaded tree confesses the waste it recycled. The B-family confesses the medium it serves. And the heap’s row — the newest — confesses the most interesting thing of all: what it buys is not speed everywhere. Its find is not the AVL’s search. Its walk is not the threaded tree’s inorder. What it buys is the extreme, permanently at cell 1 — served in one read, repaired in a logarithm. A specialist’s row. And the waitlist is exactly a specialist’s problem. One row, one confession, one law. Nine rows, and each one honest.',
  },

  {
    kind: 'para',
    text: 'A review owes you one honest forecast besides. Nothing in this unit decays at the same rate. So the re-practice plan should not treat it as one subject. The census-shaped laws — the address arithmetic, the leaf band, the height — are single-glance sentences with receipts. They keep themselves. What decays fastest is the procedures: the sift traces and the after-states. Those must run under pressure, with no intermediate receipt, until the last cell lands. So schedule the procedures, not the laws. Little and often beats one long cram — that is how procedures are kept.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Today, warm: take the five-item quiz below, then re-run the build ledger of Illustration 4 from memory — cover the after-column of the ledger table and recite the five steps before you check a single cell.',
      'In three days, cold: work the exercise census below as a self-test — write every after-array down before reading any solution, and tag each miss with the seat that owns it; a seat missed twice is a seat to reopen.',
      'In a week, re-drill only the two procedures: a fresh insert trace on the post-extract heap, and a fresh after-state read after one serve — the register loves exactly these two, and they are the ones Friday takes first.',
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, named',
    text: 'Three forms dominate the heap questions the register asks. And all three are procedures. The arithmetic appears as “node k’s parent and children are…” — answered in one line, with the leaf band as the follow-up. The heapify trace appears as “after this insert, give the array” or “how many swaps does the serve spend?” — answered by the sift ledgers, hop by hop. The after-state census appears as “what does the heap read after the extract-max?” — answered from the register: one operation, one landing. One law-shaped favourite rides beside them: the build’s count and its honesty — 7 against 8 on the ten-list, O(n) against O(n log n) in the general. So practise the procedures. The laws will keep themselves.',
  },

  { kind: 'heading', text: 'The doorstep to chapter 7 — the roster found in one probe' },

  {
    kind: 'para',
    text: 'Stand on the doorstep. Look back at the paid debt, one last time. The heap serves the most urgent passenger in one read, and repairs in at most ⌊log₂ 10⌋ = 3 levels. The scan that once read all ten candidates is gone from the serve. But the doorway’s other side shows what the heap never promised. Ask it the roster clerk’s other question: is this name on the list? The heap has no cell to read. No passenger sits at a computable address keyed by name. So the answer costs a full walk — all ten cells, O(n). The extreme is the heap’s specialty. Membership is not. One question, one champion. Chapter 7’s hash table is the structure whose entire promise is membership.',
  },

  {
    kind: 'para',
    text: 'The direct-address idea is the honest version of the promise. Reserve one cell for every key the roster could ever hold. Seat each passenger at her own cell. Then every question about a named key — present? absent? which cell? — is one probe, one array read, O(1) with no average-case asterisk. The bill is memory. A cell per possible key, bought whether or not anyone ever books. That is fine for a small, dense key world. It is ruinous for a sparse one. And the moment the cells are economised, the birthday problem rides in. Two keys claim one cell — the way two passengers in a small enough crowd share a birthday. That collision demands a policy, before the one-probe promise can be kept honestly. The policy — where the collided key goes, and how many probes it then costs — is chapter 7’s own subject. This doorstep only names the door.',
  },

  {
    kind: 'para',
    text: 'Set the two structures side by side. The trade is clean. The hash finds the named key in one probe. But its maximum is a full scan — nothing in a hashed cell knows which passenger is most urgent. So the heap’s question costs the hash n reads. The heap’s extreme is one read. But its membership is a full walk. So the hash’s question costs the heap n cells. Each structure is the other’s blind spot. That is why real systems keep both: the roster desk hashes names to bookings, and heaps the bookings by urgency. The heap’s log n against the hash’s one is the shelf’s next standing comparison. And it opens a chapter, not an appendix. Two specialists, two questions. Keep both, and the roster desk does.',
  },

  {
    kind: 'formula',
    name: 'The direct-address promise',
    latex: '\\text{find}(k): \\text{one probe of cell } k',
    note: 'A cell per possible key: the named key’s question answered in one read — O(1) honest, no ordering kept, no extreme promised. The collision policy — the birthday problem’s answer — is chapter 7’s subject. Here it is named only as the door.',
  },

  {
    kind: 'example',
    title: 'Illustration 8. The doorstep — the two one-read promises',
    steps: [
      'Take the heap’s one read. Cell 1 of the built heap holds Indrayani 96 — the most urgent passenger, found without a single comparison. That is the extreme’s promise. And the serve’s repair (2 swaps witnessed) is its price.',
      'So, take the hash’s one probe. Seat each of the ten passengers at a cell keyed by her own number — Anaya at her cell, Bhaskar at his. Now the question “is Kiran on the list?” reads Kiran’s cell alone. Present, in one probe. No scan, no walk.',
      'Now, price the same question on the heap. No cell is keyed by name. So the membership walk visits cells until Kiran appears — in the worst case, all ten. The extreme’s structure answers membership in O(n). And the membership’s structure answers the extreme in O(n) too, the hash’s maximum being a full scan.',
      'Check the collision clause before the promise is oversold. Economise the cells, and two keys will claim one — the birthday problem. So chapter 7 must budget a policy, before the one probe is honest. The direct-address table, with a cell per possible key, is the policy-free case. And its memory bill is the price.',
      'Hence the two promises in one line. The heap reads the extreme in one cell, and repairs in log n. The hash reads the named key in one probe, and keeps no extreme at all. Two specialists — and the systems that need both keep both.',
    ],
    answer: 'The heap: the extreme in one read (cell 1), membership in a full walk. The hash: the named key in one probe (its own cell), the extreme in a full scan — with the birthday problem riding any economised table, demanding chapter 7’s collision policy.',
  },

  {
    kind: 'para',
    text: 'That is the unit, complete. An address inherited. A law poured in. A repair that keeps it. A contract riding it. One structure, four lessons, two debts paid — and a register of witnesses you can now recite cold. Chapter 7 refuses order entirely, for the direct address and its collisions. The heapsort families grow in the Algorithms book, on this unit’s root. And the Operating Systems book’s ready queue and the Algorithms book’s Dijkstra both ride priority structures at their own doors. The review’s last act is below: five questions to check yourself against, and fourteen drills — the census — to take cold. The valley’s waitlist is served. Go prove it. Take a breath first. You have carried a whole unit, and it is yours now.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The morning list arrives scrambled — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26. The supervisor heapifies it bottom-up: i = ⌊10/2⌋ = 5 down to 1. What does the build cost? And where does the heap land?',
        options: [
          'Exactly 10 swaps — one per passenger, because every arrival must be sifted once during the build',
          'Exactly 5 swaps — one per internal cell visited, because each sifting node can trade with only one child',
          'Exactly 7 swaps, landing [96, 91, 74, 65, 87, 53, 19, 31, 42, 8] — with Kiran 91 already aboard at cell 2',
          'Exactly 8 swaps — the honest linear bound’s floor on this list; the naive insert-each path is the one that spends 7',
          'Exactly 7 swaps, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] — Indrayani 96 at cell 1, Esha 8 at the last leaf, every parent ≥ its children',
        ],
        answer: 4,
        explain:
          'Walk the ledger. Cell 5 (Esha 8) swaps once with her child Jayant 26. Cell 4 (Divya 65) swaps once with her stronger child Indrayani 96. Cell 3 (Chinmay 19) swaps once with Gauri 74. Cell 2 (Bhaskar 87) swaps once with Indrayani 96. And cell 1 (Anaya 42) rides three — under 96 to cell 2, under 87 to cell 4, under 65 to cell 9. So 1 + 1 + 1 + 1 + 3 = 7 swaps, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8], engine-verified a max-heap — option 4. Option 0 invents a per-passenger rule: the five leaves are never visited at all, let alone once each. Option 1 counts visits instead of swaps — a visited node can trade many times, and Anaya’s cell-1 visit alone spends three. Option 2 has the count right but the array wrong: that landing holds eleven cells, with Kiran 91 inside — the post-insert heap of a witness that has not happened yet. Option 3 inverts the witnesses: the naive insert-each path is the 8, and the bottom-up build the 7 — the honest linear side is the cheaper one.',
      },
      {
        q: 'Read the arithmetic cold on the ten-passenger heap. Node 4’s children. Node 9’s parent. Node 5’s parent. And the cells that hold the leaves.',
        options: [
          'node 4’s children at 8 and 9; node 9’s parent at 4; node 5’s parent at 2 — and the leaves at cells 6…10',
          'node 4’s children at 9 and 10; node 9’s parent at 4; node 5’s parent at 2 — and the leaves at cells 6…10',
          'node 4’s children at 8 and 9; node 9’s parent at 5; node 5’s parent at 3 — and the leaves at cells 5…10',
          'node 4’s children at 8 and 10; node 9’s parent at 4; node 5’s parent at 2 — and the leaves at cells 7…10',
          'node 4’s children at 8 and 9; node 9’s parent at 4; node 5’s parent at 3 — and the leaves at cells 6…10',
        ],
        answer: 0,
        explain:
          'The laws are arithmetic, not memory. left(i) = 2i and right(i) = 2i + 1 put node 4’s children at cells 8 and 9. parent(j) = ⌊j/2⌋ gives ⌊9/2⌋ = 4 and ⌊5/2⌋ = 2. And the check is built in: 9 = 2 · 4 + 1 names node 9 the right child of node 4. The leaves sit at ⌊n/2⌋ + 1 … n = 6…10, because their children begin at cell 12, beyond the count — option 0, complete. Option 1 shifts the children to 9 and 10. That would make left(4) = 9 — the off-by-one the arithmetic forbids, because children always come as the consecutive pair 2i and 2i + 1. Option 2 doubles the error: ⌊9/2⌋ is 4, never 5 (9 is odd, and halving it rounds down), and ⌊5/2⌋ is 2, never 3. And its leaf band starting at 5 wrongly makes Esha’s cell 5 a leaf, even though Jayant 26 sits beneath her at cell 10. Option 3 breaks the pairing — 8 and 10 is not a consecutive child pair — and its band starting at 7 forgets that cell 6’s children, 12 and 13, lie beyond n = 10, so cell 6 is a leaf. Option 4 gets the children right but repeats the parent error: ⌊5/2⌋ = 2 — node 5 hangs under node 2, the root’s left child, not under node 3.',
      },
      {
        q: 'The window opens, and the root is served. Indrayani 96 leaves the eleven-passenger heap [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]. What does the repair do? And what does the array read after?',
        options: [
          'Jayant 26 — the last leaf — moves to cell 1 and sifts down two swaps: with Kiran 91 (Jayant 1 → 2), then with Bhaskar 87 (Jayant 2 → 5); the heap reads [91, 87, 74, 65, 26, 53, 19, 31, 42, 8] — Kiran at the root where Indrayani stood',
          'Jayant 26 sifts down three swaps — with Kiran, then Bhaskar, then Divya 65 — landing at cell 4, with Divya demoted into the leaf band',
          'Kiran 91 is promoted to the root directly, no sift spent: the runner-up simply steps up, and the heap reads [91, 91, 74, 65, 87, 53, 19, 31, 42, 8]',
          'the heap is rebuilt from the remaining ten passengers — another 7 swaps, the same bottom-up walk — landing the same array either way',
          'Jayant 26 stays at the root: the heap property binds only below the root, so any passenger may sit at cell 1 after a serve',
        ],
        answer: 0,
        explain:
          'The serve is one read — cell 1. The repair is the extract’s discipline. The last leaf keeps the shape complete, so Jayant 26 moves to cell 1 and sifts down against the stronger child at each level. Kiran 91 beats him — swap, and Jayant goes to cell 2. Bhaskar 87 beats him — swap, and Jayant goes to cell 5. And his only remaining child within n = 10, Esha 8, does not. So exactly 2 swaps, landing [91, 87, 74, 65, 26, 53, 19, 31, 42, 8] — the pre-insert shape, with Kiran at the root — option 0. Option 1 overcounts the descent: at cell 5, Jayant’s children are cell 10 (Esha 8) and cell 11, now beyond n. So the walk stops at two, and Divya at cell 4 is not his child. Option 2 invents a promotion the shape forbids: moving the runner-up would leave a hole at his cell, and the complete shape is law — the last leaf is the only passenger who may move. Option 3 spends a rebuild the repair does not need: the law is broken at one place only, and the sift is local — 2 swaps against 7. Option 4 misstates the law: the property binds the root like any node — the root is a parent too, with cells 2 and 3 beneath it. And Jayant’s 26 under Kiran’s 91 would convict immediately.',
      },
      {
        q: 'Lesson 4.2’s waitlist inserted in O(1). But it served the most urgent passenger by scanning all ten candidates. What does the heap change, on Indrayani’s serve and in general?',
        options: [
          'Nothing at serve time — the heap only speeds the insert; the serve still reads all ten cells to be certain of the maximum',
          'The serve reads the root in one probe — O(1) to find Indrayani — and repairs in at most ⌊log₂ 10⌋ = 3 levels, the witnessed repair spending exactly 2 swaps against the scan’s 10 reads',
          'The serve costs O(log n) to find the root and only O(1) to repair — the sift is a single swap once the maximum has been found',
          'The serve costs O(1) in full — the repair is free, because the last leaf is already lawful at the root and never needs to sift',
          'The debt was never the serve — 4.2’s promise was about the insert, which the heap improves from O(1) to O(log n)',
        ],
        answer: 1,
        explain:
          'The heap’s entire reason is the serve. The maximum lives permanently at cell 1 — the property pins it there. So finding Indrayani costs one read. And the repair that restores the property after she leaves walks at most the height: ⌊log₂ 10⌋ = 3 levels, 2 swaps witnessed on this very serve — option 1. The receipt is the unit’s most-quoted line: the scan’s 10 reads, against the heap’s 1 read plus 2 swaps. Option 0 misses the point of the property. No search is needed at all, because the law keeps the extreme at a fixed address. Option 2 inverts the bill: the read is the cheap half — one cell — and the sift is the logarithmic half, a walk of at most three levels, with one comparison per level. Option 3 waves the repair away: the last leaf at the root usually breaks the law (Jayant’s 26 under Kiran’s 91 did), and the sift is exactly what the O(log n) buys. Option 4 misreads the history: the insert was always cheap — O(1) — and the debt was the serve’s O(n) scan. The heap does spend more per insert, a sift up. And gladly — for the serve it saves.',
      },
      {
        q: 'The doorstep to chapter 7. What does the hash table promise the roster? And what honest caveat rides the promise?',
        options: [
          'The roster found in O(log n) — the hash’s cells arrange themselves into a search tree, halving like the heap’s sift',
          'The roster found in one probe, with no caveat at all — collisions were solved before hashing was ever used, and no policy is needed',
          'The named key found in one probe — the direct-address promise, O(1) honest — but the birthday problem rides it: two keys can claim one cell, so the promise needs a collision policy, and the hash keeps no extreme for the heap’s question',
          'The named key found in one probe only while the table stays half empty — a full half of the cells must sit unused, or the probe count degrades to the heap’s log n',
          'The hash replaces the heap entirely — its cells hold the roster in urgency order, so extract-max becomes one probe too',
        ],
        answer: 2,
        explain:
          'The hash’s promise is membership. The direct-address idea seats each passenger at a cell keyed by her own key. And the named key’s question — present? absent? which cell? — is one probe, O(1) honest. The caveat is the birthday problem. Economise the cells, and two keys will claim one — the way two names in a small enough crowd share a birthday. Until a collision policy says where the second key goes, the one-probe promise is not honest — option 2. Option 0 awards the hash a tree it does not have: hashing is arrangement-free, and that is exactly why it cannot halve. Option 1 forgets the caveat the shelf pins at the door: collisions are chapter 7’s subject, not a solved preface — no policy, no honest O(1). Option 3 invents a half-empty rule: nothing in the direct-address idea demands idle cells. The danger the birthday problem names is two keys colliding on one cell, not a table being well used. Option 4 credits the hash with an order it refuses to keep: nothing in a hashed cell knows which passenger is most urgent. The maximum is a full scan, and the heap’s question is exactly the hash’s blind spot.',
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
            q: 'R1 (6.1). The census and the address, cold. Say the morning list out loud, in arrival order, with the priorities. Then read the arithmetic: node 4’s children, node 9’s parent, node 5’s parent. And say which cells hold the leaves — and why.',
            solution: [
              'Take the census first. The morning list arrives Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — cells 1 through 10, higher more urgent. Indrayani 96 is the medical emergency.',
              'So, the arithmetic. Node 4’s children sit at 2 · 4 = 8 and 2 · 4 + 1 = 9 — Harsh 31 and Indrayani 96 in the arrival seating. Node 9’s parent sits at ⌊9/2⌋ = 4. And the arithmetic checks itself: 9 = 2 · 4 + 1 names node 9 the right child of node 4.',
              'Now, node 5’s parent sits at ⌊5/2⌋ = 2 — Bhaskar’s cell. And node 5’s own children would sit at cells 10 and 11. So on the ten-list, node 5 owns exactly one child: Jayant 26 at cell 10.',
              'Check the leaf band. ⌊n/2⌋ + 1 … n with n = 10 gives cells 6…10 — Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26. Five leaves, because their children (12 and beyond) all lie past the count.',
              'Hence the internal cells are 1…5 — Anaya, Bhaskar, Chinmay, Divya, Esha. And the build’s first move, at cell 5 — one cell below the band — is no accident. Leaves are already one-node heaps.',
            ],
            answer:
              'Arrival order: 42, 87, 19, 65, 8, 53, 74, 31, 96, 26. Node 4 → children 8 and 9; node 9 → parent 4; node 5 → parent 2 (and one child: cell 10). Leaves: cells 6…10; internal cells: 1…5.',
          },
          {
            q: 'R2 (6.1). The shape, twice. Give the level census and the height of the ten-passenger tree. Then extend it: a monsoon surge grows the waitlist to sixteen. Give the new height, the level census, and the new leaf band.',
            solution: [
              'Take the ten-passenger census. Levels 0 through 2 fill completely — 1 + 2 + 4 = 7 nodes, cells 1…7. And level 3 holds the remaining 3, left to right: cells 8, 9 and 10.',
              'So, the height. ⌊log₂ 10⌋ = 3, because 2³ = 8 ≤ 10 < 16 = 2⁴. Three edges on the longest walk — the same height law chapter 5’s complete tree obeys.',
              'Now, the surge to sixteen. Levels 0 through 3 fill — 1 + 2 + 4 + 8 = 15 nodes, cells 1…15. And the sixteenth passenger opens level 4, sitting alone at cell 16, leftmost, keeping the shape complete.',
              'Check the new numbers. The height is ⌊log₂ 16⌋ = 4 exactly — the first count that is a whole power of two’s logarithm. The leaf band moves to ⌊16/2⌋ + 1 … 16 = cells 9…16. Eight leaves, with cells 1…8 the internal ones. And node 8 keeps exactly one child, cell 16 — the band’s lower edge in action.',
              'Hence the census’s moral. The band ⌊n/2⌋ + 1 … n tracks the last level’s position. The height tracks only the powers of two. At ten passengers, the band starts at 6 and the height is 3. At sixteen, the band starts at 9 and the height is 4.',
            ],
            answer:
              'Ten passengers: levels 1 + 2 + 4 = 7 full, 3 on level 3, height ⌊log₂ 10⌋ = 3, leaves 6…10. Sixteen: 1 + 2 + 4 + 8 = 15 full, 1 alone on level 4, height ⌊log₂ 16⌋ = 4, leaves 9…16, internal 1…8 — node 8 owning exactly one child, cell 16.',
          },
          {
            q: 'R3 (6.2). The emergency insert, cold. Kiran, scored 91, books the 11:40 and joins the built heap. Walk the sift from cell 11. Name both swaps, with the cells traded. Give the after-array. Then say where Kiran sits, relative to the root.',
            solution: [
              'Take the join. Kiran 91 lands at cell 11 of [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. The array grows by one. The shape stays complete. And his parent sits at ⌊11/2⌋ = 5: Jayant 26.',
              'So, swap 1. 91 > 26, so cells 11 and 5 trade. Kiran goes to 5. Jayant is parked at 11. And the parent above sits at ⌊5/2⌋ = 2: Bhaskar 87.',
              'Now, swap 2. 91 > 87, so cells 5 and 2 trade. Kiran goes to 2. Bhaskar is demoted to 5. And the parent above sits at cell 1: Indrayani 96.',
              'Check the stop. 91 < 96 — the law already holds. So the walk ends at exactly 2 swaps. Kiran sits at cell 2, beside Gauri 74 at cell 3, under the root, never threatening the maximum.',
              'Hence the after-state: [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26] — the register’s first line. And the drill to re-run, until it answers before you think.',
            ],
            answer:
              'Kiran: swap with Jayant 26 (11 → 5), swap with Bhaskar 87 (5 → 2), stop under Indrayani 96 — exactly 2 swaps; after-array [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26], Kiran at cell 2, under the root beside Gauri 74.',
          },
          {
            q: 'R4 (6.2). The build, cold. Heapify the arrival order bottom-up. Give the visit order of the internal cells, the swaps spent at each, the total, and the landing array. Then name the passenger who spends the most — and why.',
            solution: [
              'Take the order. The leaves, cells 6…10, are already one-node heaps. So the build visits the internal cells in reverse — i = ⌊10/2⌋ = 5, then 4, 3, 2, 1 — sifting each down.',
              'So, the cheap four. Cell 5 (Esha 8) swaps once with her child Jayant 26. Cell 4 (Divya 65) swaps once with her stronger child Indrayani 96. Cell 3 (Chinmay 19) swaps once with Gauri 74. Cell 2 (Bhaskar 87) swaps once with Indrayani 96. Four cells, four swaps.',
              'Now, the expensive one. Cell 1: Anaya 42. Under Indrayani 96 — swap, to cell 2. Under Bhaskar 87 — swap, to cell 4. Under Divya 65 — swap, to cell 9. Three swaps in one straight descent, 1 → 2 → 4 → 9, landing a leaf.',
              'Check the total. 1 + 1 + 1 + 1 + 3 = 7 swaps. And the landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8], engine-verified a max-heap.',
              'Hence the moral. The root spends the most, because it sifts through the tallest subtree. The bottom-heavy census is exactly what the O(n) bound counts on: the many cheap nodes at the bottom outnumber the few expensive ones at the top.',
            ],
            answer:
              'i = 5, 4, 3, 2, 1 with swaps 1, 1, 1, 1, 3 — total exactly 7, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. Anaya 42 spends the three: the root sifts the tallest subtree.',
          },
          {
            q: 'R5 (6.3). The contract, cold. Name the priority queue’s verbs — including the change-priority verb. Price each on the ten-passenger heap. And state, in one clause, what the caller knows and never learns.',
            solution: [
              'Take the census: insert, extract-max, peek, isEmpty — plus change-priority, the verb the promotion witnessed. Five names. Operations named, representation hidden: chapter 1’s ADT law riding a heap.',
              'So, the cheap verbs. Peek reads cell 1 — the root Indrayani 96 — one access, O(1). isEmpty reads the count — O(1). Those are the two verbs that never touch a swap.',
              'Now, the sifting verbs. Insert appends and sifts up — Kiran’s witnessed ride: 2 swaps, at most ⌊log₂ 10⌋ = 3 levels, O(log n). Extract-max reads cell 1 and repairs — the witnessed serve: 2 swaps, O(log n).',
              'Check change-priority. Re-score, then sift — Harsh’s promotion to 92: 2 swaps up, at most 3 levels, O(log n). A demotion would sift down instead, under the same bound. And the array’s state — not the caller — picks the direction.',
              'Hence the clause. The caller knows the verbs and their prices — and never learns that cells, ⌊i/2⌋ arithmetic or swaps exist. The representation is hidden, exactly as chapter 1 promised. And the structure underneath pays 4.2’s serve debt.',
            ],
            answer:
              'insert O(log n) — 2 swaps witnessed; extract-max O(log n) — 2 swaps witnessed; peek O(1); isEmpty O(1); change-priority O(log n) — 2 swaps witnessed. The caller never learns a heap is underneath.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R6 (6.1). The property check, twice. (a) Is the arrival seating [42, 87, 19, 65, 8, 53, 74, 31, 96, 26] a max-heap? (b) Is the built array [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]? Walk both verdicts, node by node. Then give the general one-pass test.',
            solution: [
              'Take (a) at the root. Anaya 42 at cell 1 sits over Bhaskar 87 at cell 2. And 42 < 87 — the parent is outweighed. The verdict is already in: the arrival seating is not a max-heap. One conviction ends the audit. (Chinmay 19 over Farid 53 at cell 6 would be a second.)',
              'So, take (b) node by node — the built array. Cell 1: Indrayani 96 ≥ 87 and 74 ✓. Cell 2: Bhaskar 87 ≥ 65 and 26 ✓. Cell 3: Gauri 74 ≥ 53 and 19 ✓.',
              'Now, the lower storeys. Cell 4: Divya 65 ≥ 31 and 42, her children at cells 8 and 9 ✓. Cell 5: Jayant 26 ≥ 8, his only child within n = 10, Esha at cell 10 ✓. And cells 6…10 are leaves — the band ends the audit.',
              'Check the engine’s own verdict. The built array is a max-heap — every parent ≥ its children. The property holds locally, at all five internal nodes. And local is all the law demands.',
              'Hence the one-pass test. Read cells 1 through ⌊n/2⌋, comparing each parent with its children. At most two comparisons a node. One conviction ends the walk. And the leaf band never needs a visit: O(n) on any drawn array.',
            ],
            answer:
              '(a) Not a max-heap — convicted at cell 1: 42 < 87. (b) A max-heap — 96 ≥ 87, 74; 87 ≥ 65, 26; 74 ≥ 53, 19; 65 ≥ 31, 42; 26 ≥ 8. The test: one pass over cells 1…⌊n/2⌋, parent against children, first failure convicts.',
          },
          {
            q: 'R7 (6.2). The serve, cold. Indrayani 96 is served from the eleven-passenger heap [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]. Walk the repair, from Jayant’s move to the root. Give the after-array. Then say what the heap “remembers” about Kiran.',
            solution: [
              'Take the read. Cell 1 holds Indrayani 96 — one access, the serve itself — and she leaves. The array shrinks to ten. And Jayant 26, the last leaf at cell 11, moves to cell 1 to keep the shape complete.',
              'So, comparison 1. Jayant’s children are Kiran 91 at cell 2 and Gauri 74 at cell 3. The stronger child is Kiran. And 26 < 91, so swap: Kiran rises to cell 1, Jayant falls to cell 2.',
              'Now, comparison 2. Jayant’s children are Divya 65 at cell 4 and Bhaskar 87 at cell 5. The stronger child is Bhaskar. And 26 < 87, so swap: Bhaskar rises to cell 2, Jayant falls to cell 5.',
              'Check the stop. Jayant’s only child within n = 10 is Esha 8 at cell 10. And 26 > 8, so the law holds. The walk ends at exactly 2 swaps. The after-array is [91, 87, 74, 65, 26, 53, 19, 31, 42, 8].',
              'Hence what the heap remembers. Kiran 91 stands at the root, where Indrayani stood — the pre-insert shape, with Kiran promoted. And nothing else moved, except the three cells the sift touched. A local repair, never a re-sort.',
            ],
            answer:
              'Jayant to the root; with Kiran 91 (Jayant 1 → 2), with Bhaskar 87 (Jayant 2 → 5), stop over Esha 8 — 2 swaps; the heap reads [91, 87, 74, 65, 26, 53, 19, 31, 42, 8], with Kiran at the root where Indrayani stood.',
          },
          {
            q: 'R8 (6.2). The naive path, counted. Build the heap the insert-each way, on the same ten arrivals. Give each arrival’s sift-up cost, the running total, and the landing. Then set it against the bottom-up build, and name the bound each side obeys.',
            solution: [
              'Take the arrivals one at a time. Anaya 42 roots the heap — 0. Bhaskar 87 joins at 2 and swaps once, over Anaya — 1. Chinmay 19 joins at 3 and stops under Bhaskar — 0. Divya 65 joins at 4, swaps over Anaya (4 → 2), stops under Bhaskar — 1.',
              'So, the middle arrivals. Esha 8 joins at 5 and stops under Divya — 0. Farid 53 joins at 6, swaps over Chinmay (6 → 3), stops under Bhaskar — 1. Gauri 74 joins at 7, swaps over Farid (7 → 3), stops under Bhaskar — 1. Harsh 31 joins at 8 and stops under Anaya — 0.',
              'Now, the expensive arrival. Indrayani 96 joins at 9 and rides three — over Anaya (9 → 4), over Divya (4 → 2), over Bhaskar (2 → 1) — taking the root. And Jayant 26 joins at 10 and swaps once, over Esha (10 → 5).',
              'Check the count. 0 + 1 + 0 + 1 + 0 + 1 + 1 + 0 + 3 + 1 = 8 swaps, landing [96, 87, 74, 65, 26, 19, 53, 31, 42, 8]. A lawful max-heap — and eight of its ten cells agree with the bottom-up landing, trading Farid 53 and Chinmay 19 at cells 6 and 7.',
              'Hence the bounds. The naive path pays each arrival at most the height — O(n log n) over n arrivals. The bottom-up build pays 7 on the same list, and obeys the honest linear sum. At ten passengers the gap is one swap. And it widens as the list grows.',
            ],
            answer:
              'Naive per-arrival swaps: 0, 1, 0, 1, 0, 1, 1, 0, 3, 1 — total 8, landing [96, 87, 74, 65, 26, 19, 53, 31, 42, 8]. Bottom-up: 7 swaps, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. Bounds: O(n log n) naive against the honest O(n).',
          },
          {
            q: 'R9 (6.3). The after-state register, cold. From the built heap, give the array after (a) Kiran 91’s insert, (b) Indrayani 96’s serve from the eleven-passenger result, and (c) Harsh’s re-score to 92 — one line each. Then give the observation all three share.',
            solution: [
              'Take (a). Kiran joins at cell 11 and rides 2 — over Jayant 26 (11 → 5), over Bhaskar 87 (5 → 2) — landing [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]. That is the eleven-passenger heap.',
              'So, (b). Indrayani is served — Jayant to the root, 2 down (with Kiran 1 → 2, with Bhaskar 2 → 5) — landing [91, 87, 74, 65, 26, 53, 19, 31, 42, 8]. Kiran at the root.',
              'Now, (c). Harsh’s 31 at cell 8 becomes 92 and rides 2 — over Divya 65 (8 → 4), over Bhaskar 87 (4 → 2) — landing [96, 92, 74, 87, 26, 53, 19, 65, 42, 8], under the unchanged root.',
              'Check the register’s drill discipline. Each line is one operation from a named start state — (a) from the built heap, (b) from (a)’s result, (c) from the built heap again. And the start state is half the question.',
              'Hence the shared observation. All three cost exactly 2 swaps on this heap — the insert’s climb, the serve’s descent, the promotion’s climb. And the height’s ceiling is ⌊log₂ 10⌋ = 3. The bound is a ceiling, not a bill — and the witnesses land one level inside it.',
            ],
            answer:
              '(a) [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]; (b) [91, 87, 74, 65, 26, 53, 19, 31, 42, 8]; (c) [96, 92, 74, 87, 26, 53, 19, 65, 42, 8]. All three: exactly 2 swaps, one level inside the height’s 3.',
            figures: [
              {
                caption:
                  'The after-state drill plate for this solution. The built heap is the base row — cells 1…10 reading 96, 87, 74, 65, 26, 53, 19, 31, 42, 8. Then three operation rows: Kiran 91’s insert (2 swaps up, landing 96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26); Indrayani 96’s serve from the eleven-passenger heap (2 swaps down, landing 91, 87, 74, 65, 26, 53, 19, 31, 42, 8); and Harsh’s promotion to 92 (2 swaps up, landing 96, 92, 74, 87, 26, 53, 19, 65, 42, 8). The changed cells are marked, the landing cell in emerald. And the drill strip says: cover an after-array, recite the walk, then check.',
                svg: ds6RAfterStateSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R10 (6.3). The promotion, and its direction. Harsh’s condition worsens, and the desk re-scores him 92, from his cell-8 seat of 31 in the built heap. Walk the repair. Give the after-array. Then say why the walk goes up — and what a demotion would do instead.',
            solution: [
              'Take the re-score. Cell 8 holds Harsh’s 31. The score becomes 92. And only the parent direction can be broken now — 92 outweighs everything above him. So the repair is a sift up: the insert’s machinery, from an interior cell.',
              'So, swap 1. His parent at ⌊8/2⌋ = 4 is Divya 65. And 92 > 65, so swap: Harsh to cell 4, Divya parked at 8. The parent at ⌊4/2⌋ = 2 is Bhaskar 87.',
              'Now, swap 2. 92 > 87, so swap: Harsh to cell 2, Bhaskar demoted to cell 4. And the parent at cell 1 is Indrayani 96. 92 < 96 — the law holds, and the walk ends at exactly 2 swaps.',
              'Check the after-array: [96, 92, 74, 87, 26, 53, 19, 65, 42, 8]. Harsh at cell 2, beside Gauri 74. Bhaskar fallen to 4. Divya parked at 8. The root untouched — a promotion that never threatened the maximum.',
              'Hence the demotion clause. Had Harsh’s score fallen instead, the walk would sift down — against the stronger child, the extract’s machinery — under the same O(log n) ceiling. The direction is the one thing the verb’s caller never specifies. The array’s state decides it.',
            ],
            answer:
              'Harsh 92: swap over Divya 65 (8 → 4), swap over Bhaskar 87 (4 → 2), stop under Indrayani 96 — 2 swaps; the heap reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8]. The walk goes up because the score rose; a demotion sifts down instead, same bound.',
          },
          {
            q: 'R11 (6.2, the fresh drill). A fresh emergency, and the round trip. The served window books a follow-up scored 96 — the same urgency the desk gave Indrayani — and it joins the post-extract heap [91, 87, 74, 65, 26, 53, 19, 31, 42, 8] at cell 11. Walk the sift. Give the after-array. And say what the round trip proves.',
            solution: [
              'Take the join. The follow-up’s 96 lands at cell 11. The parent at ⌊11/2⌋ = 5 is Jayant 26. And 96 > 26, so the law is broken at one place — the sift up begins.',
              'So, swap 1. Cells 11 and 5 trade — the 96 to cell 5, Jayant parked at 11. And the parent at ⌊5/2⌋ = 2 is Bhaskar 87: 96 > 87, so swap 2 trades cells 5 and 2 — the 96 to cell 2, Bhaskar demoted to 5.',
              'Now, swap 3. The parent at cell 1 is Kiran 91. And 96 > 91, so the follow-up takes the root itself — cells 2 and 1 trading, Kiran falling to cell 2. With cell 1 reached, there is no parent left to ask. The walk ends at 3 swaps.',
              'Check the after-array: [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26] — cell for cell the array the insert witness left. A 96 at the root. Kiran at 2. Bhaskar at 5. Jayant parked at 11.',
              'Hence the round trip’s proof. The serve spent 2 swaps down. The re-booking spent 3 up. And the heap returned exactly to the eleven-passenger state. Insert and extract are inverse repairs on the same law — and no cell outside the touched path ever moves.',
            ],
            answer:
              'The follow-up 96: over Jayant 26 (11 → 5), over Bhaskar 87 (5 → 2), over Kiran 91 (2 → 1) — 3 swaps, the root taken; after-array [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26] — the insert witness’s heap, restored cell for cell.',
            figures: [
              {
                caption:
                  'The fresh insert drill plate for this solution. The post-extract heap is drawn as a tree: Kiran 91 at the root in emerald; Bhaskar 87 and Gauri 74 beneath him; Divya 65, Jayant 26, Farid 53 and Chinmay 19 on the third level; Harsh 31, Anaya 42 and Esha 8 as leaves. The follow-up booking scored 96 joins at cell 11 in amber, and rides three swaps: over Jayant 26 (11 → 5), over Bhaskar 87 (5 → 2), over Kiran 91 (2 → 1), taking the root. The walk ledger sits at the right. And the after-array below reads 96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26 — cell for cell the heap the insert witness left.',
                svg: ds6RInsertDrillSvg(),
              },
            ],
          },
          {
            q: 'R12 (6.3). The two dialects. Name the max and min forms. Say who sits at the root of each, on the ten-passenger list. And give the two cross-referenced riders — the scheduler’s ready queue and Dijkstra’s frontier — with the form each rides.',
            solution: [
              'Take the max form — this book’s waitlist. Every parent ≥ its children. The root is the most urgent passenger: Indrayani 96, in one read. The verbs read insert, extract-max, peek.',
              'So, the min form mirrors the comparison — every parent ≤ its children — and the root holds the least. On the same ten scores, the min form’s root is Esha 8, the least urgent passenger, in one read. The verbs become extract-min.',
              'Now, the riders. The Operating Systems book’s ready queue serves the highest-priority process first — extract-max in another coat, riding the max form. The Algorithms book’s Dijkstra walks the frontier’s nearest station first — extract-min riding the min form. Both are cross-referenced at their doors, never duplicated here.',
              'Check the machinery’s honesty. The two dialects share everything but the comparison — the same array laws, the same sift up and down, the same build. A min-heap is a max-heap with the inequality flipped. That is why the register’s traces transfer unchanged.',
              'Hence the dialect census. One structure, two readings: the waitlist’s max (Indrayani 96 at the root) and the deadline-and-distance world’s min (Esha 8 at the root of the same scores). And the caller picks the form by asking which extreme is the answer.',
            ],
            answer:
              'Max form: every parent ≥ children, Indrayani 96 at the root — the waitlist, the ready queue’s highest-first serve. Min form: every parent ≤ children, Esha 8 at the root — Dijkstra’s frontier, extract-min. Same machinery, comparison flipped.',
          },
          {
            q: 'R13 (all three seats). The debt census, from memory. State what 4.2’s waitlist charged per serve. Say what the heap charges per verb, and what the build charges once. Then price ten serves on each structure, and name the row the cost table closes with.',
            solution: [
              'Take the old bill. 4.2’s waitlist inserted in O(1) and served by scanning all n = 10 candidates. Ten reads a serve, every serve. The insert was never the problem.',
              'So, the new bill. The heap’s peek is O(1) — the root in one read. Extract-max is O(log n) — the witnessed serve spent one read plus 2 swaps, at most ⌊log₂ 10⌋ = 3 levels. Insert and change-priority the same O(log n). And the build is O(n) once — 7 swaps against the naive 8.',
              'Now, ten serves on each. The waitlist scans 10 × 10 = 100 reads. The heap reads ten roots and repairs ten times — 2 swaps witnessed on Indrayani’s serve, at most 3 levels each. The logarithm ceiling holds the line as the list grows.',
              'Check the receipt the unit pins. On Indrayani’s serve, the scan read 10 candidates against the heap’s one read plus 2 swaps. The improvement promise kept — in numbers a register can ask for.',
              'Hence the cost table’s closing row: the heap — peek O(1), insert and extract O(log n), build O(n). The debt 4.2 named, paid in the array’s own cells. The waitlist’s confession is answered. And the row retires.',
            ],
            answer:
              '4.2: insert O(1), serve the O(n) scan — 10 reads a serve, 100 reads over ten serves. The heap: peek O(1); insert, extract-max and change-priority O(log n) — 2 swaps witnessed, at most 3 levels; build O(n) once — 7 against the naive 8. The closing row: the heap, the debt paid.',
          },
          {
            q: 'R14 (the doorstep). The doorstep, cold. State the direct-address promise and its memory bill. Name the problem that rides any economised table. And set the hash’s one probe against the heap’s log n — saying which question each structure answers in one read, and which costs it a full walk.',
            solution: [
              'Take the promise. The direct-address table reserves one cell for every possible key. It seats each passenger at her own cell. And it answers any named-key question in one probe — present, absent, which cell — O(1) honest, no ordering kept.',
              'So, the bill. A cell per possible key, bought whether or not anyone books. Fine for a small, dense key world. Ruinous for a sparse one. And that is what drives tables to economise.',
              'Now, the rider. The moment cells are fewer than the keys can be distinct, two keys claim one cell — the birthday problem, collisions growing likely as the crowd grows. And the one-probe promise needs a collision policy, before it can be kept honestly. That policy is chapter 7’s own subject.',
              'Check the two one-reads. The heap reads cell 1 and answers “who is most urgent?” — Indrayani 96. But membership (“is Kiran on the list?”) costs it a full walk, O(n). The hash probes Kiran’s own cell, and answers membership in one read. But its maximum costs a full scan, O(n).',
              'Hence the trade in one line. The heap’s log n verbs buy the extreme. The hash’s one probe buys the named key. Each is the other’s blind spot — and the systems that need both keep both.',
            ],
            answer:
              'Direct address: one cell per possible key, the named key found in one probe — O(1) honest; the bill is memory, and the birthday problem rides any economised table, demanding chapter 7’s collision policy. The heap answers the extreme in one read and membership in a walk; the hash answers membership in one probe and the extreme in a scan.',
          },
        ],
      },
    ],
  },
]


const lesson6R: Lesson = {
  id: 'ds-unit-6-completion-review',
  number: '6.R',
  title: 'Unit 6 Completion Review',
  concepts: [
          'The unit recited: 3 content seats + the review — the debt-paying unit',
          'The concept map: the complete tree → the array encoding → the heap property → the sift discipline → the priority queue',
          'The witnesses re-run: every engine-pinned number walked again',
          'The craft census: the after-state register — the GATE S4 lens',
          'The cost table updated: every structure priced so far, the O(n) waitlist debt paid',
  ],
  objectives: [
          'You can re-run the arrival census and the index arithmetic at nodes 4, 5, 9',
          'You can re-run the build: 7 swaps bottom-up against the naive 8',
          'You can re-run Kiran’s insert and Indrayani’s serve — Kiran landing at the root',
          'You can re-run Harsh’s promotion to 92',
          'You can name the ch.7 doorstep: hash tables — the roster found in one probe, the birthday collision problem',
  ],
  prerequisites: ['ds-heap-property-array-encoding', 'ds-sift-up-down-build-heap', 'ds-priority-queue-practice'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks6Ra,
    ...blocks6Rb,
    ...blocks6Rc,
  ],
}

export const chapter6: Chapter = {
  number: 6,
  slug: 'heaps-and-priority-queues',
  title: 'Heaps and Priority Queues',
  summary: 'A heap is a tree that lives in an array. Parent and child sit at easy index spots. The biggest value always floats to the root. Insert lifts it up with swaps. Extract serves the root, then sifts down. Building the whole heap costs a straight line of work, not a curve. Heapsort itself waits in the Algorithms book. The chapter ends with the priority queue. Every scheduler and Dijkstra ride it.',
  status: 'complete',
  lessons: [
  lesson61,
  lesson62,
  lesson63,
  lesson6R
  ],
  plannedLessons: [],
}
