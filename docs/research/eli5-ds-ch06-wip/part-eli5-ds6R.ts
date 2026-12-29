import type { Lesson } from '../../src/data/library/types'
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


export const lesson6R: Lesson = {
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
