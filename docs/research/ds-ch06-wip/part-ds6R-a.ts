import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The unit recited — the debt-paying unit' },

  {
    kind: 'para',
    text: 'Unit 5’s completion review closed at a signed door, and the sign read: the waitlist will be served in O(log n), on the heap’s array address. Unit 6 is the other side of that door — the shortest content arc the book has shipped, and the only one that exists to pay a debt. Three content seats plus this review make four lessons: 6.1 gave the heap its address and its law, 6.2 gave the law its repair, 6.3 gave the repair its contract, and 6.R — this review — makes you recite all three until the witnesses answer before you think. Where chapter 5 was one structure refining itself six times, this unit is one structure delivered in three moves, each move forced by the question the previous move left open. That brevity is not thinness; it is what a debt-payment looks like. The address was already on loan from chapter 5, and only the law, the repair and the contract were left to build.',
  },

  {
    kind: 'para',
    text: 'The world is the Amba Valley Railway’s monsoon waitlist, and one paragraph can name its three carriers. The morning list: ten waitlisted passengers in arrival order, each with a priority score — higher means more urgent — Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26; Indrayani’s 96 is the medical emergency the whole unit keeps serving. The emergency insert: Kiran, scored 91 by the medical desk, booking the 11:40 — the newcomer who joins a heap that is already built. The promotion: Harsh, seated at 31, whose condition worsens until the desk re-scores him 92 — a passenger already inside the heap whose value changes underneath him. Every witness this review re-runs rides one of those three carriers, and no number below is borrowed from any textbook: the valley computed them first.',
  },

  {
    kind: 'para',
    text: 'Recite the debts precisely, because a review that cannot name what it owes is a summary. Chapter 4’s lesson 4.2 shipped the priority waitlist as an honest confession: inserting is cheap — O(1), a name appended — but serving the most urgent passenger means scanning all n candidates, every time the window opens; on the ten-name morning list that is ten reads a serve, and the lesson named chapter 6 as the promise that the scan would end. Chapter 2’s account is older and quieter: the array was taught under a fixed-capacity confession — contiguous cells, computed addresses, and the ripple — and the chapters between bought pointers to escape it. The heap declines the purchase. It lives in the array’s own cells, kinship by arithmetic — parent ⌊i/2⌋, children 2i and 2i + 1 — which is exactly the representation chapter 5 pinned as the complete tree’s address and then left on the doorstep, labelled B07, for this unit to collect. One unit, two accounts: the array re-hired entire, the serve debt paid in full.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'heap', def: 'a complete binary tree with a law inside every node: in the max form, each parent’s priority is at least its children’s — so the most urgent passenger sits permanently in cell 1; the min form mirrors the comparison' },
      { term: 'array encoding', def: 'the heap’s representation: node i lives in cell i, its parent at ⌊i/2⌋ and its children at 2i and 2i + 1 — no pointers, kinship as arithmetic (chapter 5’s B07, kept)' },
      { term: 'heap property', def: 'the law itself — every parent ≥ its children in the max form, ≤ in the min form; local, partial, and enough: it pins the extreme to the root without sorting anything' },
      { term: 'sift up', def: 'the insert’s repair: the newcomer climbs while it outranks its parent at ⌊i/2⌋, one swap per level, at most the height — Kiran 91’s ride was exactly 2 swaps' },
      { term: 'sift down', def: 'the extract’s repair: the moved leaf descends against its stronger child, one swap per level — Jayant 26’s ride from the root was exactly 2 swaps' },
      { term: 'build-heap', def: 'the bottom-up heapify: for i = ⌊n/2⌋ down to 1, sift node i down; on the scrambled ten-list it costs exactly 7 swaps, and the honest bound is O(n)' },
      { term: 'leaf band', def: 'the cells ⌊n/2⌋ + 1 … n — on the ten-list, cells 6…10 hold the five leaves; the build starts one cell below the band, because leaves are already one-node heaps' },
      { term: 'priority queue ADT', def: 'the contract riding the heap: insert, extract-max, peek, isEmpty — plus the change-priority verb — operations named, representation hidden, chapter 1’s law kept' },
      { term: 'after-state', def: 'what the array reads after one operation — the standing exam register: name the verb, walk the swaps, read the cells' },
      { term: 'the two dialects', def: 'the max form (this book’s waitlist, extract-max) and the min form (deadlines and distances, extract-min) — the same machinery, the comparison flipped' },
    ],
  },

  {
    kind: 'table',
    caption: 'The unit census — four seats, each with its flagship witnesses and its one-line law. Every number reappears in this review’s witness section, re-walked.',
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
    text: 'Read the table the way an auditor would, column by column. The seat names are the unit’s table of contents verbatim. The witnesses are concrete — not “a heap of n nodes” but ten named passengers, a 7-swap build, a 2-swap insert, a 2-swap extract, a 2-swap promotion, an 8-swap naive path — and every count was computed, not asserted, by the seat that owns it. And the law column is the unit’s spine in four sentences, each standing on the one below it: the address comes first, the law is poured into it, the repair keeps the law, the contract rides the repair. Drop any rung and everything above it collapses — which is the concept map’s whole point, one heading below.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit is the book’s debt-payer',
    text: 'The chapter count is the first clue: this is the book’s shortest content arc, three seats plus a review, because most of the heap was already on the shelf. The complete tree’s shape is chapter 5’s; the array representation is chapter 5’s B07, kept; the logarithm algebra belongs to the Mathematics shelf; even the sorting family that grows on this root — heapsort — lives in the Algorithms book, cross-referenced at the extract’s close and never duplicated here. What was left to build was exactly three things: the law inside the node, the repair that keeps it, and the contract that rides it. Two standing accounts are settled by that small build — chapter 2’s array, re-hired entire, its cells never the problem but only the missing law inside them; and chapter 4’s waitlist, whose O(n) serve scan becomes one read plus a repair. The Operating Systems book’s ready queue rides the same structure at its own door, and the Algorithms book’s Dijkstra walks the min form; both are neighbours’ doors, cross-referenced, never duplicated.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, read aloud',
    steps: [
      'Take 6.1 first: the morning list seats ten passengers into the complete tree — levels 0 through 2 fill with 1 + 2 + 4 = 7 nodes, level 3 holds the remaining 3 left to right — so the height is ⌊log₂ 10⌋ = 3, the leaves sit in cells ⌊10/2⌋ + 1 … 10 = 6…10, and the address arithmetic is its own drill: node 4’s children at 8 and 9, node 9’s parent at 4, node 5’s parent at 2.',
      'So, 6.2 walks the repairs: the scrambled list heapified bottom-up — i = ⌊10/2⌋ = 5 down to 1 — costs exactly 7 swaps and lands [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]; Kiran 91 joins at cell 11 and rides 2 swaps up; serving Indrayani 96 moves Jayant 26 to the root and rides 2 swaps down; and the naive insert-each path would spend 8 against the bottom-up 7.',
      'Now, 6.3 closes the contract: the verbs are named — insert, extract-max, peek, isEmpty, change-priority — the representation is hidden, Harsh’s re-score to 92 rides 2 swaps up, and the debt is receipted in one line: 4.2’s scan read all 10 candidates a serve; the heap serves the root in one read and repairs in 2 swaps, at most ⌊log₂ 10⌋ = 3 levels.',
      'Check the review’s own job: every number above is re-walked in this lesson’s witness section, as a drill — cover, recite, check — and the exercises re-run them cold, fourteen drills across the three seats and the doorstep.',
      'Hence the census in one breath: ten passengers, a 7-swap build, a 2-swap insert, a 2-swap extract, a 2-swap promotion, an 8-swap naive path — and one debt, paid.',
    ],
    answer: 'The unit’s receipts: the census 10, the height 3, the leaf band 6…10; the build 7 swaps landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]; Kiran 2 up; Indrayani’s serve 2 down; Harsh 2 up to 92; the naive 8 against the 7 — and 4.2’s scan of 10 against the heap’s 2 swaps.',
  },

  { kind: 'heading', text: 'The concept map — four stations, three named edges' },

  {
    kind: 'para',
    text: 'A review’s honest map is a dependency audit, not a decoration, so fix the grammar before the drawing. A station is a concept, and it exists in the map exactly because the station before it left a door open. An edge is the door itself: the precise, nameable reason the next concept had to exist — the question the previous structure could receive but could not answer. This unit owns four stations — the array encoding, the heap property, the sift discipline, the priority queue — joined by three named edges. And because no unit starts from nothing, the map has an inherited door at its entry: chapter 5’s complete tree, the shape itself, feeds the first station through the doorstep already pinned as B07 — the entry edge is kept rather than named. One exit arrow leaves the far end, for chapter 7’s hash tables. Learn the three named edges and you can rebuild the whole chapter’s plot from an empty page.',
  },

  {
    kind: 'para',
    text: 'Name the three edges now, before any drawing, because each name is a sentence of chapter history. **The law poured in** runs from the array encoding to the heap property: the addressed shape is only a shape until every node carries a rule — a parent’s payload outranks its children’s — and the moment that law lands, the root becomes the most urgent passenger’s permanent address, found in one read, O(1). **The repair** runs from the heap property to the sift discipline: a law that every verb breaks — an insert lands a stranger at the bottom, a serve drags the last leaf to the top — needs a discipline that restores it locally, along one root path, at most the height in swaps. **The contract riding it** runs from the sift discipline to the priority queue: once the verbs are priced — insert and extract-max at O(log n), peek at O(1) — the operations can be named and the representation hidden, which is chapter 1’s ADT law finally riding a heap. Three edges, three sentences, and the unit in one line: an address, a law inside it, a repair that keeps the law, a contract riding the whole.',
  },

  {
    kind: 'figure',
    caption: 'The unit’s concept map: chapter 5’s complete tree stands at the door as the inherited shape — 7 nodes fill levels 0–2, 3 ride level 3 — feeding the array encoding station through the doorstep kept (B07); inside the dashed unit boundary, four stations — the array encoding (parent ⌊i/2⌋, children 2i and 2i + 1, node 4 → 8 and 9, leaves 6…10), the heap property (every parent ≥ its children, the root Indrayani 96 in one read), the sift discipline (insert sifts up, extract sifts down, the 7-swap build, Kiran’s 2, Jayant’s 2), and the priority queue riding it (insert · extract-max · peek · isEmpty, the scan 10 against the 2 swaps — paid) — joined by the three named edges: the law poured in, the repair, the contract riding it; one exit arrow leaves for chapter 7’s hash tables, where the roster is found in one probe.',
    svg: ds6RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. The doorstep kept is visible in the arithmetic: node 4’s children sit at cells 8 and 9, node 9’s parent at cell 4 — the same laws chapter 5 pinned, now doing heap work without a single pointer bought. The law poured in is visible in the root: Indrayani 96 sits at cell 1 of the built heap, and reading her costs one access — the scan 4.2 needed ten. The repair is visible in the swap counts: the build spends 7, Kiran’s insert 2, the serve 2, Harsh’s promotion 2 — never more than the height’s 3 levels could hold. The contract riding it is visible in the census of verbs: insert, extract-max, peek, isEmpty, change-priority — five names a caller can call without ever learning that a heap exists underneath. And the exit is visible in the question the heap cannot answer: is Anaya on the list? — a membership question, and the heap’s answer is a full walk; chapter 7’s hash table promises that answer in one probe.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the unit as three unrelated tricks',
    text: 'The standing misreading of a short unit is to file its seats as three separable tricks — “the arithmetic, the swaps, the ADT” — and then to reach for the right file by memory. The map refuses the filing cabinet: this is one structure, lawed, repaired and ridden, and each station is meaningless without the one before it. An after-state question you cannot answer without the address arithmetic is a swap walk you cannot even begin — you must know whose parent sits where before you can say who swaps with whom. A sift trace you cannot check against the heap property is just motion — the property is what tells you when the walk may stop. And an ADT price you cannot justify without the sift is a memorised line — the O(log n) IS the height of one root path. Drop a rung and the ladder above it is decoration.',
  },

  {
    kind: 'table',
    caption: 'The edges of the concept map — the inherited entry, the unit’s own three named edges — each with the exact hand-off it carries and the number that rides it.',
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
      'Take the first station: the encoding receives the shape — ten passengers seat into cells 1…10 with no pointers, and the arithmetic is already complete: parent ⌊i/2⌋, children 2i and 2i + 1, the leaves marked by arithmetic alone in cells 6…10, the height ⌊log₂ 10⌋ = 3.',
      'So, cross the law poured in: the property lands — every parent ≥ its children — and the arrival order fails it at once (Anaya 42 at the root, Bhaskar 87 beneath her), so the build pours: 7 swaps, i = 5 down to 1, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] with Indrayani at cell 1 — the extreme found in one read.',
      'Now, cross the repair: Kiran 91 joins at cell 11 and the law is broken at one place — the newcomer outweighs Jayant 26 above him — so the sift walks him up 2 swaps and the law holds again; Indrayani is served, Jayant 26 takes the root, and the sift walks him down 2 swaps; Harsh’s 92 rides 2 swaps up from cell 8.',
      'Check the contract riding it: the caller says insert, extract-max, peek, isEmpty, change-priority — and never learns that cells and swaps exist; the prices are the height’s prices, O(log n) a verb with peek at O(1), and 4.2’s debt is receipted: the scan of 10 against the heap’s 2 swaps on Indrayani’s serve.',
      'Hence the exit: the heap answers “who is most urgent?” in one read but “is this name on the list?” only in a full walk — the membership question chapter 7’s hash table promises to answer in one probe, at a door this review opens in its last section.',
    ],
    answer: 'The ride in one line: the shape (7 + 3, height 3) → the address (⌊i/2⌋, 2i, 2i + 1) → the law (96 at the root, one read) → the repair (7 to build, 2 to insert, 2 to serve, 2 to promote) → the contract (five verbs, the representation hidden, the debt paid) → the exit (membership in one probe — chapter 7).',
  },
]
