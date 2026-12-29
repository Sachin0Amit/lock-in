import type { Lesson } from '../../src/data/library/types'
/* Seat 7.R — “Unit 7 Completion Review”. Part A: the FOUR builders this
   review owns — ds7RConceptMapSvg() (the five stations and the four named
   edges, drawn as the valley’s own five-station railway line: the
   direct-address promise → the hash function → the collision discipline →
   the load-factor law → the growth, with chapter 2’s array standing at the
   door as the inherited substrate, and one exit arrow to chapter 8’s
   graphs and sets), ds7RCostTableSvg() (the ten-structure cost table —
   every structure the book has priced so far, from chapter 2’s array to
   this unit’s hash, called by part C), ds7RProbeDrillSvg() and
   ds7RSlotDrillSvg() (the two drill plates, called by part C’s exercises;
   the word-check and the book assembly concatenate the three parts into
   one lesson, so the hoisted builders are in scope there) — plus the
   FIRST third of the lesson: the unit recited (3 + 1 = 4 — the O(1)-
   honest unit closing the book’s second act; the census table; the
   glossary) and THE CONCEPT MAP (the figure, the four edges read one by
   one, the ride across them). */

/* ------------------------------------------------------------------ */
/* THE CONCEPT MAP — chapter 2’s array stands at the door as the        */
/* inherited substrate (the entry edge: the promise rides the array’s   */
/* own addressing — the key as the index). Inside the dashed unit       */
/* boundary, FIVE stations read down the line like a valley railway:   */
/* the direct-address promise (7.1’s one-read worst case and its        */
/* 49,752-slot bill), the hash function (7.1’s division and            */
/* multiplication methods), the collision discipline (7.2’s chaining,  */
/* probing and the refusal), the load-factor law (7.3’s price dial)    */
/* and the growth (7.3’s amortized rehash) — joined by FOUR named      */
/* edges: the promise compressed, the collision answered, the cost     */
/* priced, the law kept honest. One exit arrow leaves the boundary:    */
/* the doorstep to chapter 8’s graphs and sets.                        */
/* ------------------------------------------------------------------ */
function ds7RConceptMapSvg(): string {
  const W = 1000
  const H = 858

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

  const station = (top: number, col: string, line1: string, line2: string, line3: string, line4: string): string =>
    '<rect x="150" y="' + top + '" width="300" height="74" rx="9" fill="#e2e8f0" stroke="' + col + '" stroke-width="1.6"/>' +
    '<text x="300" y="' + (top + 18) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + col + '">' + line1 + '</text>' +
    '<text x="300" y="' + (top + 36) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + line2 + '</text>' +
    '<text x="300" y="' + (top + 53) + '" text-anchor="middle" font-size="12" fill="#334155">' + line3 + '</text>' +
    '<text x="300" y="' + (top + 69) + '" text-anchor="middle" font-size="12" fill="#64748b">' + line4 + '</text>'

  const stations =
    station(150, '#2563eb', '7.1 — the direct-address promise', 'the array, the key as the index', 'one read, O(1) — worst case honest', 'the bill: 49,752 slots for 15 PNRs') +
    station(274, '#2563eb', '7.1 — the hash function', 'h(k) = k mod m — the division method', 'm = 7 · m = 31 · A ≈ 0.618 named', 'far more keys than slots') +
    station(398, '#7c3aed', '7.2 — the collision discipline', 'where the second key goes', 'chaining tolerates α &gt; 1 · probing α &lt; 1', 'linear 2.0 · double 1.53 · the refusal') +
    station(522, '#d97706', '7.3 — the load-factor law', 'α = n/m — the price dial', 'the bound 1/(1−α) ≈ 1.94 at α = 0.48', 'chaining 1 + α: 3.14 · 1.48 grown') +
    station(646, '#059669', '7.3 — the growth', 'the rehash, priced and amortized', '7 → 31 · 15 re-seats, once', 'every insert still O(1) on average')

  const edges =
    arrow(300, 226, 300, 270, '#2563eb', 1.6) +
    arrow(300, 350, 300, 394, '#7c3aed', 1.6) +
    arrow(300, 474, 300, 518, '#d97706', 1.6) +
    arrow(300, 598, 300, 642, '#059669', 1.6)

  const labels =
    '<text x="316" y="240" font-size="12" font-weight="700" fill="#2563eb">the promise compressed</text>' +
    '<text x="316" y="258" font-size="12" fill="#64748b">49,752 slots → m slots · the collision born — birthday 50.7%</text>' +
    '<text x="316" y="364" font-size="12" font-weight="700" fill="#7c3aed">the collision answered</text>' +
    '<text x="316" y="382" font-size="12" fill="#64748b">chaining · linear · double — where the second key goes</text>' +
    '<text x="316" y="488" font-size="12" font-weight="700" fill="#d97706">the cost priced</text>' +
    '<text x="316" y="506" font-size="12" fill="#64748b">α = n/m · the bound 1/(1−α) ≈ 1.94 · 1 + α: 3.14 and 1.48</text>' +
    '<text x="316" y="612" font-size="12" font-weight="700" fill="#059669">the law kept honest</text>' +
    '<text x="316" y="630" font-size="12" fill="#64748b">rehash 7 → 31 · 15 re-seats once · amortized O(1)</text>'

  const ground =
    '<rect x="290" y="56" width="420" height="66" rx="9" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>' +
    '<text x="500" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">chapter 2 — the array (the substrate)</text>' +
    '<text x="500" y="97" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the key as the index: one read, worst case</text>' +
    '<text x="500" y="115" text-anchor="middle" font-size="12" fill="#334155">direct addressing IS the array — the 49,752-slot waste named</text>'

  const entry =
    arrow(400, 124, 355, 146, '#d97706', 1.6) +
    '<text x="470" y="146" font-size="12" font-weight="700" fill="#d97706">the substrate inherited</text>' +
    '<text x="470" y="164" font-size="12" fill="#64748b">the promise rides the array’s own addressing</text>'

  const boundary =
    '<rect x="90" y="132" width="670" height="608" rx="12" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="7 5"/>' +
    '<text x="100" y="736" font-size="12" font-weight="700" fill="#64748b">UNIT 7 — HASH TABLES</text>'

  const exit =
    arrow(300, 724, 300, 758, '#1e293b', 1.5) +
    '<text x="316" y="754" font-size="12" fill="#64748b">the next doorstep — the hash’s O(1) against the graph’s O(V+E)</text>' +
    '<rect x="100" y="762" width="400" height="66" rx="9" fill="#d97706" stroke="#d97706" stroke-width="1.6"/>' +
    '<text x="300" y="786" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">chapter 8 — graphs and sets</text>' +
    '<text x="300" y="806" text-anchor="middle" font-size="12" fill="#ffffff">the traversal law O(V+E) · the near-constant union-find</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The unit 7 concept map drawn as a five-station railway line: chapter 2’s array stands at the door as the inherited substrate — the key as the index, one read in the worst case, the 49,752-slot waste named — feeding the first station through the entry edge labelled the substrate inherited. Inside the dashed unit boundary five stations read down the line: the direct-address promise, the array with the key as the index, one read worst case honest, the bill 49,752 slots for 15 PNRs; the hash function, h of k equals k mod m, the division method with m 7 and m 31 and the multiplication constant about 0.618, far more keys than slots; the collision discipline, where the second key goes, chaining tolerating α above 1 while probing demands α below 1, linear 2.0, double 1.53 and the refusal; the load-factor law, α equals n over m, the price dial with the bound 1 over 1 minus α about 1.94 at α 0.48 and the chaining prices 3.14 and 1.48; and the growth, the rehash priced and amortized, 7 to 31 with 15 re-seats once, every insert still O of 1 on average. Four named edges join the stations: the promise compressed, 49,752 slots to m slots with the collision born at the birthday 50.7%; the collision answered, chaining, linear and double; the cost priced, α equals n over m with the bound 1.94; and the law kept honest, the rehash from 7 to 31 amortized. One exit arrow leaves the line for chapter 8, graphs and sets, where the traversal law O of V plus E and the near-constant union-find wait." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="22" font-size="14" font-weight="700" fill="#1e293b">The unit’s concept map — five stations, four named edges</text>' +
    '<text x="16" y="42" font-size="12" fill="#64748b">One promise in five moves: an address promised, compressed, answered, priced, grown — the railway line the unit rides.</text>' +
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
/* THE COST TABLE — the structure map with costs: TEN rows, every      */
/* structure the book has priced so far, from chapter 2’s array to    */
/* this unit’s hash. Columns: the structure (with its home), its       */
/* find-or-peek price, its insert-or-build price, and the one-line     */
/* law behind the prices. A coloured tab marks the family: blue for   */
/* the linear chapters, emerald for the stack-and-queue family and   */
/* the heap that pays its debt, violet for the tree seats of unit 5,  */
/* amber for the disk family. The hash row is stroked in emerald —    */
/* the unit’s own row, the roster found in one probe.                  */
/* ------------------------------------------------------------------ */
function ds7RCostTableSvg(): string {
  const W = 1000
  const H = 720

  const rows: { name: string; tag: string; col: string; find1: string; find2: string; ins: string; law1: string; law2: string }[] = [
    { name: 'the array', tag: 'chapter 2’s coach', col: '#2563eb', find1: 'search O(log n) sorted —', find2: '4 probes at 15', ins: 'O(n) — the mid-coach ripple', law1: 'the computed address: contiguity', law2: 'is the gift and the price' },
    { name: 'the linked list', tag: 'chapter 3’s rake', col: '#2563eb', find1: 'search O(n) — walk', find2: 'the couplings', ins: 'O(1) at a known node — 2 writes', law1: 'the insert the array cannot', law2: 'afford; the walk it cannot dodge' },
    { name: 'the stack', tag: 'chapter 4 · one open end', col: '#059669', find1: 'peek O(1) at the one end —', find2: 'not a searching structure', ins: 'push O(1)', law1: 'one open end: the discipline', law2: 'is the speed' },
    { name: 'the queue ring', tag: 'chapter 4 · two doors', col: '#059669', find1: 'dequeue O(1) — and 4.2’s waitlist', find2: 'served by the O(n) scan — paid', ins: 'enqueue O(1)', law1: 'two doors and a ring of reused', law2: 'cells; the debt named at the door' },
    { name: 'the BST', tag: 'lesson 5.3’s desk', col: '#7c3aed', find1: 'search O(h) — 4 balanced,', find2: '11 on the spine', ins: 'O(h) — a failed search, 1 write', law1: 'the order law; the arrival order', law2: 'sets the height' },
    { name: 'the AVL', tag: 'lesson 5.4’s register', col: '#7c3aed', find1: 'search O(log n) — at most', find2: '5 hops at 15', ins: 'O(log n), plus O(1) repairs', law1: 'the balance band keeps the', law2: 'logarithm guaranteed' },
    { name: 'the threaded tree', tag: 'lesson 5.5’s threads', col: '#7c3aed', find1: 'the successor in one hop;', find2: 'inorder O(n), no stack', ins: 'the BST’s, threads re-aimed', law1: 'the 16 nulls become threads —', law2: 'the waste recycled into hops' },
    { name: 'the B-family', tag: 'lesson 5.6’s archive', col: '#d97706', find1: 'search: 3 node reads', find2: 'at 1,000,000 bookings', ins: 'one node read per level', law1: 'the fan-out flattens the tree —', law2: '100³ = 1,000,000 bookings' },
    { name: 'the heap', tag: 'unit 6 — the debt paid', col: '#059669', find1: 'peek O(1) — the root in one read;', find2: 'extract-max O(log n) — 2 swaps', ins: 'O(log n); build O(n) — 7 against 8', law1: 'the debt paid — the scan of 10', law2: 'against the heap’s 2 swaps' },
    { name: 'the hash — this unit', tag: 'the roster found in one probe', col: '#2563eb', find1: 'find O(1) — one probe at α = 0.48,', find2: 'the bound 1/(1−α) ≈ 1.94 above it', ins: 'O(1) amortized — 15 re-seats, once', law1: 'no order, no extremes —', law2: 'membership is the whole promise' },
  ]

  let body = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const y = 102 + i * 60
    const fill = i % 2 === 0 ? 'none' : '#e2e8f0'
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
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost table: ten structure rows priced on find or peek, insert or build, and the law behind each price. The array: search O of log n on the sorted roster, 4 probes at 15, insert O of n, the mid-coach ripple. The linked list: search O of n walking the couplings, insert O of 1 at a known node, 2 writes. The stack: peek O of 1 at the one open end. The queue ring: dequeue O of 1 — and 4.2’s waitlist, served by the O of n scan, its debt now paid. The BST: search O of h, 4 balanced and 11 on the spine. The AVL: search O of log n, at most 5 hops at 15. The threaded tree: the successor in one hop, inorder O of n with no stack. The B-family: 3 node reads at 1,000,000 bookings. The heap: peek O of 1, the root in one read; extract-max O of log n, 2 swaps witnessed; insert O of log n; build O of n, 7 swaps against the naive 8 — the debt paid. And the hash, this unit’s row, stroked in emerald: find O of 1, one probe at α 0.48 with the bound 1.94 above it; insert O of 1 amortized, the rehash’s 15 re-seats charged across the inserts; no order and no extremes — membership is the whole promise, priced by α." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The cost table — every structure the book has priced so far</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Ten rows, one honest ledger — and at the foot, in emerald, the unit’s own row: the roster found in one probe, the birthday honesty priced.</text>' +
    headers +
    body +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH PROBE DRILL PLATE (solution figure) — Omkar 49751, the    */
/* roster’s last arrival, walks the thirty-one-slot ledger twice.      */
/* Above: the linear walk — the home slot and three neighbours        */
/* occupied, the landing at the fifth probe, badges 1 to 5, the walk   */
/* crossing the primary cluster (the longest run of consecutive       */
/* occupied cells is 6). Below: the double walk — the second hash’s    */
/* step moves him off the crowded lane, found at the first probe.     */
/* The census panel prices both disciplines; the drill strip at the   */
/* foot states the register’s standing form.                           */
/* ------------------------------------------------------------------ */
function ds7RProbeDrillSvg(): string {
  const W = 1000
  const H = 560

  const badge = (cx: number, cy: number, n: number, col: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="' + col + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + n + '</text>'

  const hop = (x1: number, x2: number, y: number): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#64748b" stroke-width="1.4"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 6) + ',' + (y - 4) + ' ' + (x2 - 6) + ',' + (y + 4) + '" fill="#64748b"/>'

  const cell = (x: number, main: string, sub: string, land: boolean): string => {
    const stroke = land ? '#059669' : '#334155'
    const wd = land ? 1.8 : 1
    return (
      '<rect x="' + x + '" y="122" width="130" height="46" rx="6" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="' + wd + '"/>' +
      '<text x="' + (x + 65) + '" y="141" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + (land ? '#059669' : '#1e293b') + '">' + main + '</text>' +
      '<text x="' + (x + 65) + '" y="159" text-anchor="middle" font-size="12" fill="' + (land ? '#059669' : '#64748b') + '">' + sub + '</text>'
    )
  }

  const linearCells =
    cell(36, 'home slot', 'occupied', false) +
    cell(186, 'home + 1', 'occupied', false) +
    cell(336, 'home + 2', 'occupied', false) +
    cell(486, 'home + 3', 'occupied', false) +
    cell(636, 'home + 4', 'free — lands', true)

  const linearBadges = badge(101, 106, 1, '#334155') + badge(251, 106, 2, '#334155') + badge(401, 106, 3, '#334155') + badge(551, 106, 4, '#334155') + badge(701, 106, 5, '#059669')

  const linearHops = hop(168, 184, 145) + hop(318, 334, 145) + hop(468, 484, 145) + hop(618, 634, 145)

  const linearNotes =
    '<text x="36" y="192" font-size="12" fill="#334155">the home slot and three neighbours are occupied — the walk crosses the primary cluster</text>' +
    '<text x="36" y="210" font-size="12" fill="#334155">the longest run of consecutive occupied cells is 6 — the fifth probe is the cluster’s bill</text>'

  const doubleCell =
    '<rect x="36" y="286" width="130" height="46" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.8"/>' +
    '<text x="101" y="305" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">home slot</text>' +
    '<text x="101" y="323" text-anchor="middle" font-size="12" fill="#059669">free — lands</text>'

  const doubleBadge = badge(101, 270, 1, '#059669')

  const doubleNotes =
    '<text x="186" y="300" font-size="12.5" font-weight="700" fill="#1e293b">the second hash’s step moved him off the crowded lane</text>' +
    '<text x="186" y="318" font-size="12" fill="#64748b">found at the first probe — the walk never joins the cluster</text>'

  const census =
    '<rect x="20" y="356" width="960" height="92" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="380" font-size="12.5" font-weight="700" fill="#1e293b">THE LINEAR CENSUS</text>' +
    '<text x="36" y="400" font-size="12" fill="#334155">average 2.0 probes · Omkar 5 — the top bill</text>' +
    '<text x="36" y="418" font-size="12" fill="#334155">the primary cluster: 6 consecutive occupied cells</text>' +
    '<text x="520" y="380" font-size="12.5" font-weight="700" fill="#1e293b">THE DOUBLE CENSUS</text>' +
    '<text x="520" y="400" font-size="12" fill="#334155">average 1.53 probes · Omkar 1</text>' +
    '<text x="520" y="418" font-size="12" fill="#334155">one roster, two disciplines — the costs named</text>'

  const strip =
    '<rect x="20" y="466" width="960" height="62" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="36" y="488" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S QUESTION — cover a walk, name the discipline and its average, then check</text>' +
    '<text x="36" y="506" font-size="12" fill="#334155">the standing form: given the walk, the discipline; given the discipline, the average — 2.0 against 1.53</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh probe drill plate: Omkar 49751, the roster’s last arrival, walks the thirty-one-slot ledger twice. Above, the linear walk, the 5-probe bill: five cells read home slot, home plus 1, home plus 2, home plus 3 and home plus 4 — the first four occupied, the fifth free and marked in emerald as the landing, badges 1 to 5 above the cells — with the note that the home slot and three neighbours are occupied, the walk crossing the primary cluster whose longest run of consecutive occupied cells is 6, the fifth probe the cluster’s bill. Below, the double walk, the 1-probe landing: the home slot free at the first probe, the second hash’s step having moved him off the crowded lane. The census panel prices both: the linear census averaging 2.0 probes with Omkar’s 5 the top bill and the primary cluster of 6; the double census averaging 1.53 with Omkar 1 — one roster, two disciplines, the costs named. The drill strip at the foot: cover a walk, name the discipline and its average, then check." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh probe drill — Omkar 49751’s two walks on the thirty-one-slot ledger</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Cover either walk, name the discipline and its expected bill, then check against the census — the register’s standing form.</text>' +
    '<text x="36" y="88" font-size="12.5" font-weight="700" fill="#1e293b">THE LINEAR WALK — the 5-probe bill</text>' +
    linearBadges +
    linearCells +
    linearHops +
    linearNotes +
    '<text x="120" y="262" font-size="12.5" font-weight="700" fill="#1e293b">THE DOUBLE WALK — the 1-probe landing</text>' +
    doubleBadge +
    doubleCell +
    doubleNotes +
    census +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH SLOT-CENSUS DRILL PLATE (solution figure) — the seven-    */
/* slot table with every chain drawn as a linked list: slot 0 holds    */
/* Bhaskar → Chinmay → Kiran 47187 (Kiran third in amber — the         */
/* worst-case walk); slot 1 Mandar alone; slot 2 Esha → Harsh →        */
/* Omkar; slot 3 Divya → Jayant; slot 4 Lalita alone; slot 5 Anaya →  */
/* Niraja; slot 6 Farid → Gauri → Indrayani. The census strip at the  */
/* foot recites the numbers the drawing must answer: 15 keys, 3       */
/* chains of three, 2 pairs, 2 lone keys, 5 of 7 slots colliding,     */
/* α = 15/7 ≈ 2.14, the chaining price 1 + α ≈ 3.14.                  */
/* ------------------------------------------------------------------ */
function ds7RSlotDrillSvg(): string {
  const W = 1000
  const H = 580

  const link = (x1: number, x2: number, y: number): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#64748b" stroke-width="1.4"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 6) + ',' + (y - 4) + ' ' + (x2 - 6) + ',' + (y + 4) + '" fill="#64748b"/>'

  const node = (x: number, y: number, name: string, mark: boolean): string => {
    const stroke = mark ? '#d97706' : '#94a3b8'
    const wd = mark ? 1.8 : 1.2
    const col = mark ? '#d97706' : '#1e293b'
    return (
      '<rect x="' + x + '" y="' + y + '" width="128" height="34" rx="7" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="' + wd + '"/>' +
      '<text x="' + (x + 64) + '" y="' + (y + 22) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + col + '">' + name + '</text>'
    )
  }

  const row = (k: number, names: string[], note: string, extra: string): string => {
    const y0 = 78 + k * 54
    let s =
      '<rect x="36" y="' + y0 + '" width="84" height="38" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>' +
      '<text x="78" y="' + (y0 + 24) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">slot ' + k + '</text>'
    for (let j = 0; j < names.length; j++) {
      const x = 140 + 148 * j
      s += node(x, y0 + 2, names[j], names[j].indexOf('Kiran') === 0)
      if (j > 0) s += link(x - 20, x - 2, y0 + 19)
    }
    s += '<text x="620" y="' + (y0 + 16) + '" font-size="12" font-weight="700" fill="#334155">' + note + '</text>'
    if (extra !== '') s += '<text x="620" y="' + (y0 + 34) + '" font-size="12" fill="#d97706">' + extra + '</text>'
    return s
  }

  const rows =
    row(0, ['Bhaskar', 'Chinmay', 'Kiran 47187'], 'chain of three', 'Kiran third — the worst-case walk') +
    row(1, ['Mandar'], 'lone key', '') +
    row(2, ['Esha', 'Harsh', 'Omkar'], 'chain of three', '') +
    row(3, ['Divya', 'Jayant'], 'pair', '') +
    row(4, ['Lalita'], 'lone key', '') +
    row(5, ['Anaya', 'Niraja'], 'pair', '') +
    row(6, ['Farid', 'Gauri', 'Indrayani'], 'chain of three', '')

  const census =
    '<rect x="20" y="460" width="960" height="96" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="484" font-size="12.5" font-weight="700" fill="#1e293b">THE CENSUS — cover it, recite it, check it</text>' +
    '<text x="36" y="504" font-size="12" fill="#334155">15 keys · 3 chains of three · 2 pairs · 2 lone keys · 5 of 7 slots collide</text>' +
    '<text x="36" y="522" font-size="12" fill="#334155">α = 15/7 ≈ 2.14 · the chaining price 1 + α ≈ 3.14 · the worst walk 3 (Kiran, slot 0)</text>' +
    '<text x="36" y="540" font-size="12" fill="#334155">the register’s standing form: h(k) = k mod 7 — name the slot, then the chain</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh slot-census drill plate: the seven-slot table with every chain drawn as a linked list. Slot 0 holds Bhaskar, then Chinmay, then Kiran 47187 in amber — Kiran third in the chain, the worst-case walk. Slot 1 holds Mandar alone, a lone key. Slot 2 holds Esha, Harsh and Omkar, a chain of three. Slot 3 holds Divya and Jayant, a pair. Slot 4 holds Lalita alone. Slot 5 holds Anaya and Niraja, a pair. Slot 6 holds Farid, Gauri and Indrayani, a chain of three. The census strip at the foot: 15 keys, 3 chains of three, 2 pairs, 2 lone keys, 5 of 7 slots colliding; α equals 15 over 7, about 2.14; the chaining price 1 plus α about 3.14; the worst walk 3 at Kiran’s slot 0; and the register’s standing form, h of k equals k mod 7 — name the slot, then the chain." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh slot-census drill — the seven-slot table, covered</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Cover any chain, recite its members and the census, then check — the division method’s own register.</text>' +
    rows +
    census +
    '</svg>'
  )
}

export const blocks7Ra: Block[] = [
  { kind: 'heading', text: 'The unit recited — the unit that keeps its O(1) honest' },

  {
    kind: 'para',
    text: 'Unit 6’s completion review closed at a signed door. The sign read: chapter 7 will find the roster in one probe, honestly priced. This unit is the other side of that door. And it closes the book’s second act. Count the lessons with me. Three content seats plus this review make four. Lesson 7.1 gave the hash its function. Lesson 7.2 gave the collision its discipline. Lesson 7.3 gave the cost its dial and its growth. And lesson 7.R — this review — makes you recite all three, until the witnesses answer before you think. Chapter 5 refined one structure six times. Chapter 6 paid a standing debt in three moves. Chapter 7 is different again. It builds the book’s boldest promise out of three honest confessions: the direct address wastes memory, the compressed table collides, and the collision’s price is written in one Greek letter. Is the unit thin because it is short? No. The unit is short the way a proof is short. Every seat exists because the seat before it left a question the promise could not survive unanswered. Read this review slowly, and aloud where you can. A recital sticks best in the ear. Four lessons, one promise — that is the count to keep in your pocket.',
  },

  {
    kind: 'para',
    text: 'The world is the Amba Valley Railway’s reservation desk. One short paragraph can name its three carriers. Carrier one is the roster. Fifteen passengers, each booked under a PNR number — Anaya 41207 the lowest, Omkar 49751 the highest. And the desk’s standing question is membership: is this PNR on the list? Carrier two is the seven-slot table. The division method $h(k) = k \\bmod 7$ seats the fifteen PNRs into seven slots. And the census is not gentle — three chains of three, two pairs, two lone keys, five of seven slots colliding. Carrier three is the thirty-one-slot ledger. That is the grown table, $m = 31$, where the same roster walked under two probing disciplines and one honest rehash. Every witness this review re-runs rides one of those three carriers. And no number below is borrowed from any textbook. The valley computed them first. Three carriers, one desk. Every drill below rides one of them. Keep the three carriers in mind; they carry every number below.',
  },

  {
    kind: 'para',
    text: 'Now recite the unit’s debts out loud, and recite them exactly. A review that cannot name what it owes is only a summary. Debt one is the direct-address promise. It is chapter 2’s array with the key as the index — one read, worst case, no asterisk. And its honest bill is 49,752 slots to seat 15 passengers, the waste the first seat priced. Debt two is the compressed promise. It keeps the one-probe hope, but it pays for it twice. Once in collisions — the birthday census says 23 keys among 365 slots already share at 50.7%. And once in the discipline that answers them: chaining on the seven-slot table, probing on the thirty-one. Debt three is the load factor $\\alpha = n/m$, the dial the whole price schedule hangs on. $\\alpha = 15/7 \\approx 2.14$ over-full on seven slots. $\\alpha = 15/31 \\approx 0.48$ honest on thirty-one. And the unsuccessful-search bound $1/(1-\\alpha) \\approx 1.94$ rides above the witnesses. Debt four is the growth, the amortized close. The rehash 7 → 31 re-seats all fifteen keys once, O(n), charged across the inserts that caused it — so the insert stays O(1) on average. Four receipts, three seats, one promise: the roster found in one probe. Say each debt out loud once more before you read on.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'hash table', def: 'the array re-hired for membership. A hash function maps each key to one of m slots. And the named key’s question — present, absent, which slot — is answered in O(1) probes on average, the cost honestly written in α' },
      { term: 'direct addressing', def: 'the promise before compression. One cell is reserved for every possible key, and the key itself is the index. One read in the worst case — at the price of the whole key universe in memory' },
      { term: 'hash function', def: 'the compressor h mapping the key universe into the m slots. The division method $h(k) = k \\bmod m$ and the multiplication method with its constant A ≈ 0.618 are the chapter’s two' },
      { term: 'division method', def: '$h(k) = k \\bmod m$ — the remainder of the key on the modulus. Honest when m is a prime not close to a power of two. The chapter’s witnesses are m = 7 and m = 31' },
      { term: 'multiplication method', def: 'hash by the fractional multiply. Take the fractional part of kA with A ≈ 0.618, the golden ratio’s neighbour. Multiply by m, then take the floor. The partner practice, named honestly' },
      { term: 'collision', def: 'two keys claiming one slot — the birthday arithmetic made flesh. 23 keys among 365 slots already share at 50.7%. So the collision is a promise, not an accident' },
      { term: 'separate chaining', def: 'the first discipline. Every slot owns a linked chain, and collided keys queue on it. It tolerates α > 1 — the seven-slot census ran at α = 15/7 ≈ 2.14' },
      { term: 'open addressing', def: 'the second discipline. All keys live in the table itself, and a collided insert walks the probe sequence. It demands α < 1 — and 15 keys into 7 slots is the refusal witnessed' },
      { term: 'linear probing', def: 'the probe sequence h(k), h(k) + 1, h(k) + 2 … — simple, cache-kind, and cluster-prone. The m = 31 census averaged 2.0 probes, with a primary cluster of 6' },
      { term: 'primary cluster', def: 'the linear probe’s disease — a run of consecutive occupied cells that grows by attraction, because every walk that touches it lengthens it. The ledger’s longest run was 6. And Omkar’s 5-probe bill was its price' },
      { term: 'double hashing', def: 'the probe sequence stepped by a second hash of the key — the walk leaves the crowded lane. The same census averaged 1.53 probes, with Omkar found at 1' },
      { term: 'load factor', def: '$\\alpha = n/m$ — keys over slots, the price dial. The unsuccessful probe bound $1/(1-\\alpha)$, the chaining price $1 + \\alpha$, and the refusal line α < 1 all read off it' },
      { term: 'rehashing', def: 'the growth move. Build a larger table, m from 7 to 31, and re-seat every key by the same division hash: 15 re-seats, once, O(n)' },
      { term: 'amortized honesty', def: 'the growth law. The O(n) rehash is charged across the O(n) inserts that caused it, so every insert stays O(1) on average. The doubling ladder’s arithmetic stays light' },
    ],
  },

  {
    kind: 'table',
    caption: 'The unit census — four seats. Each seat brings its flagship witnesses and its one-line law. Every number comes back in this review’s witness section, re-walked hop by hop.',
    head: ['Seat', 'The seat’s name', 'Its flagship witnesses', 'Its one-line law'],
    rows: [
      ['7.1', 'Hash Functions: the Direct-Address Growth', 'the 49,752-slot direct-address waste; the m = 7 census — chains of three at slots 0, 2 and 6, pairs at 3 and 5, lone keys at 1 and 4, 5 of 7 colliding; Kiran 47187 third at slot 0; the birthday 50.7%; A ≈ 0.618', 'the direct address is the array with the key as the index — the promise and its 49,752-slot bill; the hash function compresses the universe, and the compression is the collision'],
      ['7.2', 'Collision Resolution: Chaining versus Probing', 'the chaining census at 1 + α ≈ 3.14 with the worst chain 3; the refusal — the eighth key probes forever; the linear census 2.0 with the 6-cluster and Omkar’s 5; the double census 1.53', 'two disciplines, one law each — chaining tolerates α > 1, open addressing demands α < 1 — and the probe sequence is the price the discipline pays'],
      ['7.3', 'The Load-Factor Arithmetic and Rehashing', 'α = 15/31 ≈ 0.48; the bound 31/16 ≈ 1.94; 1 + α = 3.14 and 1.48; the rehash 7 → 31 with 15 re-seats; the honest census — 10 of 31 slots used, slot 25’s chain of three still standing', 'the cost is written in α alone — 1 + α for chaining, 1/(1−α) for probing — and the growth law keeps α where the cost is honest, amortized'],
      ['7.R', 'Unit 7 Completion Review', 'every witness above, re-run as drills — plus the ten-structure cost table and the chapter 8 doorstep', 'recite the numbers until they answer before you think; then stand on chapter 8’s doorstep'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table the way an auditor would. Go column by column. The seat names are the unit’s table of contents, word for word. The witnesses are concrete. Not “a table of n keys” — fifteen named PNRs, a 49,752-slot bill, a census where 5 of 7 slots collide, a birthday coin already past half, a probe ledger that averages 2.0 against 1.53, a rehash that re-seats fifteen keys once. And every count was computed, not asserted, by the seat that owns it. Now read the law column as the unit’s spine, in four sentences. Each sentence stands on the one below it. The promise is priced. The compression collides. The collision is disciplined. The discipline’s price is dialed and grown. Drop any rung, and everything above it collapses. That is the concept map’s whole point, one heading below. You will meet each edge twice here: once in words, once in the drawing. Five stations, four doors — count them on the drawing below.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit closes the book’s second act',
    text: 'Count the acts first — the count is a clue. The book’s first act — chapters 1 through 4 — built the foundations: the complexity contract, the array, the linked list, the two disciplined ends. The second act — chapters 5 through 7 — gave that array three laws. Chapter 5 gave it order, with the search trees and their log n walks. Chapter 6 gave it priority, with the heap and the extreme in one read. And chapter 7 gives it address — the named key found in one probe. The hash closes the act for one reason: it is the promise with nothing underneath. No order law. No shape law. No heap property inside the cells. Just the computed address, and the honesty about what the address costs. The neighbours stand at their own doors. The Algorithms book owns the hash-based families’ analysis beyond this register. The Database Management Systems book owns the disk-scale indexes — the B+ hand-off from lesson 5.6, named. And the GATE CSE Section 4 register carries this unit’s three craft families as standing questions. Chapter 8 opens the third act with graphs and sets — structures with neither a key nor a cell, connected instead by edges. This review’s last section stands on that doorstep.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, read aloud',
    steps: [
      'Take 7.1 first: the direct-address witness. Fifteen PNRs running 41207 to 49751 demand 49,752 slots with the key as the index, and 49,737 of them are empty. Then the division method $h(k) = k \\bmod 7$ compresses the roster into seven slots. And the census finds chains of three at slots 0, 2 and 6 (Bhaskar-Chinmay-Kiran; Esha-Harsh-Omkar; Farid-Gauri-Indrayani), pairs at 3 and 5 (Divya-Jayant; Anaya-Niraja), lone keys at 1 and 4 (Mandar; Lalita). 5 of 7 slots collide. And Kiran 47187 rides slot 0, third in the chain: the worst-case walk.',
      'So, 7.1 closes with the collision’s arithmetic. Among 23 people on 365 birthdays, two share at 50.7% — the engine’s product $1 - \\prod(1 - i/365) = 0.5073$. And hashing is that same arithmetic on keys and slots. The good-modulus honesty is named beside it — a prime not close to a power of two, because a power-of-two modulus keeps only the low bits, and the PNRs’ leading digits would vanish. And the multiplication constant A ≈ 0.618 is named beside it too.',
      'Now, 7.2 walks the disciplines. Chaining seats the same census, with every slot owning a chain. The worst search walks the chain of 3. The average is $1 + \\alpha$ with $\\alpha = 15/7 \\approx 2.14$. Open addressing refuses the same roster outright. The table fills at the seventh insert, and the eighth key probes forever — because 15 > 7, and the discipline demands α < 1.',
      'Check the grown ledger. On m = 31 the linear census — Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, Omkar 5 — averages exactly 2.0, with a primary cluster of 6. The double census on the same keys averages 1.53, with Omkar found at 1. And the load factor $\\alpha = 15/31 \\approx 0.48$ prices the unsuccessful search at the bound $1/(1-\\alpha) \\approx 1.94$.',
      'Hence 7.3’s close and the census in one breath. The rehash 7 → 31 re-seats all fifteen keys once — O(n), charged across the inserts. The load factor falls 2.14 → 0.48. And the honest census still finds 10 of 31 slots used, with a chain of three standing at slot 25: the birthday honesty again, on average, not per slot.',
    ],
    answer: 'The unit’s receipts: 49,752 slots for 15 passengers; the m = 7 census with 5 of 7 colliding and Kiran third at slot 0; the birthday 50.7%; the refusal at the eighth key; the linear 2.0 with the 6-cluster; the double 1.53; α = 0.48 with the bound 1.94; the rehash 7 → 31 with slot 25’s chain of three — and the roster found in one probe.',
  },

  { kind: 'heading', text: 'The concept map — five stations, four named edges' },

  {
    kind: 'para',
    text: 'An honest review map is not a decoration. It is a check of which idea needs which. So fix the grammar before the drawing. A station is a concept. It is in the map for one reason: the station before it left a door open. An edge is that door. It is the precise, nameable reason the next concept had to exist — the question the previous structure could receive, but could not answer. This unit owns five stations — the direct-address promise, the hash function, the collision discipline, the load-factor law, the growth — joined by four named edges. And no unit starts from nothing. So the map has an inherited door at its entry: chapter 2’s array, the substrate itself, feeds the first station through the promise the array already carries — the key as the index. One exit arrow leaves the far end, for chapter 8’s graphs and sets. Learn the four named edges, and you can rebuild the whole chapter’s plot from an empty page.',
  },

  {
    kind: 'para',
    text: 'Name the four edges now, before any drawing. Each name is a sentence of chapter history. **The promise compressed** runs from the direct-address promise to the hash function. The 49,752-slot bill is the promise’s honest price, and the hash function exists to shrink it. But the moment the universe is folded into m slots, two keys must be able to claim one. And the birthday census (23 among 365 already at 50.7%) says the collision is a certainty of arithmetic, not a run of bad luck. **The collision answered** runs from the hash function to the collision discipline. Once collisions are promised, the table needs a policy for where the second key goes — chaining’s queues, probing’s walks. And the policy is the structure. **The cost priced** runs from the collision discipline to the load-factor law. The discipline’s price is not a mystery. It is a dial, α = n/m, and every witnessed average — 2.0 linear, 1.53 double, the bound 1.94, the chaining 3.14 and 1.48 — is a reading on that one dial. **The law kept honest** runs from the load-factor law to the growth. When α climbs past the comfort line, the table is rehashed larger — 7 → 31. And the amortized arithmetic keeps the insert at O(1) on average, which is the promise’s last defence. Four edges, four sentences, and the unit in one line: a promise, compressed, answered, priced, grown. Learn the names, and the chapter writes itself.',
  },

  {
    kind: 'figure',
    caption: 'The unit’s concept map, drawn as the valley’s own five-station line. Chapter 2’s array stands at the door as the inherited substrate — the key as the index, one read worst case, the 49,752-slot waste named — feeding the direct-address promise station. Inside the dashed unit boundary, five stations read down the line: the direct-address promise (49,752 slots for 15 PNRs); the hash function (h(k) = k mod m, A ≈ 0.618); the collision discipline (chaining tolerates α > 1, probing α < 1; linear 2.0, double 1.53, the refusal); the load-factor law (the bound 1/(1−α) ≈ 1.94 at α = 0.48; 1 + α: 3.14 and 1.48); and the growth (the rehash 7 → 31, 15 re-seats once, amortized O(1)). They are joined by the four named edges: the promise compressed, the collision answered, the cost priced, the law kept honest. And one exit arrow leaves for chapter 8’s graphs and sets, where the traversal law O(V+E) and the near-constant union-find wait.',
    svg: ds7RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. The substrate inherited is visible in the first station’s wording. Direct addressing IS chapter 2’s array, the key as the index, one read in the worst case — the promise the array always carried, and the 49,752-slot bill it always hid. The promise compressed is visible in the arithmetic. 49,752 slots become 7 on the small table, and 31 on the grown one. And the birthday’s 50.7% rides the fold — the compression is the collision, which is why the second station cannot stand alone. The collision answered is visible in the third station’s three readings. Chaining at 1 + α ≈ 3.14 on the over-full seven-slot census. Linear probing at 2.0 with the 6-cluster. Double hashing at 1.53. And the refusal standing behind them: α < 1, or the eighth key probes forever. The cost priced is visible in the fourth station’s dial. α = 15/7 ≈ 2.14, or α = 15/31 ≈ 0.48 — and the prices follow: the bound 1.94 above the witnesses, the chaining 3.14 and 1.48. The law kept honest is visible in the fifth station’s receipt: 7 → 31, fifteen re-seats once, the insert still O(1) on average. And the exit is visible in the question the hash cannot answer: what connects Anaya to Omkar? That is a graph’s question, and chapter 8’s door. One drawing, four edges, and every number on it true.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the unit as three unrelated tricks',
    text: 'The standing misreading of a promise-shaped unit is to file its seats as three separable tricks — “the mod, the probing, the rehash” — and then to reach for the right file by memory. The map refuses the filing cabinet. This is one promise under three honest confessions, and each station is meaningless without the one before it. A load factor you cannot trace to the collision discipline is just a ratio. α is interesting only because a discipline’s probe count hangs on it. A probe census you cannot trace to the hash function is just a list of numbers. The walks exist only because two keys claimed one slot. And a rehash you cannot price in α is just a bigger table. The growth exists only because the dial’s readings went past honest. The register’s questions are built the other way round: given n and m, the expected probes — the dial first, then the discipline. Drop a rung, and the ladder above it is decoration.',
  },

  {
    kind: 'table',
    caption: 'The edges of the concept map — the inherited entry, the unit’s own four named edges, and the exit. Each row carries the exact hand-off, and the number that rides it.',
    head: ['The edge', 'Runs', 'The exact hand-off', 'The number that rides it'],
    rows: [
      ['the substrate inherited — entry', 'ch.2 → the direct-address promise', 'the array with the key as the index: one read, worst case — the promise the substrate always carried', '15 PNRs, 41207 to 49751 — the 49,752-slot bill named'],
      ['the promise compressed', 'the promise → the hash function', 'the key universe folded into m slots — and the fold promises the collision', '49,752 slots → 7; the birthday census 23 → 50.7%'],
      ['the collision answered', 'the hash function → the collision discipline', 'where the second key goes: chaining’s queues, probing’s walks, double hashing’s stepped lanes', 'chaining 1 + α ≈ 3.14 · linear 2.0 · double 1.53 · the refusal'],
      ['the cost priced', 'the collision discipline → the load-factor law', 'the discipline’s price is written in α alone — the dial every average reads off', 'α = 15/7 ≈ 2.14 · α = 15/31 ≈ 0.48 · the bound 1.94'],
      ['the law kept honest', 'the load-factor law → the growth', 'α past the comfort line triggers the rehash; the amortized ledger keeps the insert O(1)', '7 → 31 · 15 re-seats, once · α falls 2.14 → 0.48'],
      ['the exit — forward', 'the growth → ch.8', 'the hash answers membership in one probe; connection questions need the graph’s traversals', 'the hash’s O(1) against the graph’s O(V+E) — named forward'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Ride the map — the four hand-offs in numbers',
    steps: [
      'Take the first station: the direct-address promise — chapter 2’s array with the key as the index. It seats Anaya 41207 through Omkar 49751 at their own cells. And any named PNR’s question is one read, worst case O(1). The bill is 49,752 slots for 15 passengers. The promise is honest — but unaffordable.',
      'So, cross the promise compressed. The division method $h(k) = k \\bmod 7$ folds the universe into seven slots, and the bill falls from 49,752 to 7. But the fold’s price is the collision: 5 of 7 slots now share, three of them with chains of three. That is exactly the birthday arithmetic (23 among 365 share at 50.7%) that 7.1 computed.',
      'Now, cross the collision answered. Chaining queues the collided keys — the census runs at α = 15/7 ≈ 2.14, average $1 + \\alpha \\approx 3.14$, worst chain 3. Probing walks them — the m = 31 linear census averages 2.0 with the 6-cluster and Omkar’s 5-probe bill, and the double census 1.53 with Omkar found at 1. And the refusal stands behind both: 15 keys into 7 slots, the eighth probes forever.',
      'Check the cost priced. The dial reads α = 15/31 ≈ 0.48 on the grown ledger, and the prices follow off it. The unsuccessful-search bound $1/(1-\\alpha) = 31/16 \\approx 1.94$ rides above the linear 2.0 and the double 1.53. The chaining price is $1 + \\alpha \\approx 1.48$. One Greek letter, four witnessed numbers.',
      'Hence the law kept honest, and the exit. The rehash 7 → 31 re-seats the fifteen keys once, and α falls 2.14 → 0.48. The amortized ledger keeps the insert O(1) on average. And the hash’s one-probe membership stands at chapter 8’s door — where the graph’s O(V+E) traversals and the near-constant union-find wait, for the connection questions the hash cannot hear.',
    ],
    answer: 'The ride in one line: the substrate (the key as the index, 49,752 slots) → the compression (k mod 7, 5 of 7 colliding, birthday 50.7%) → the answer (chaining 3.14 · linear 2.0 · double 1.53 · the refusal) → the price (α = 0.48, the bound 1.94, chaining 1.48) → the growth (7 → 31, 15 re-seats once, amortized) → the exit (membership O(1) against the graph’s O(V+E) — chapter 8).',
  },
]

/* Seat 7.R — “Unit 7 Completion Review”. Part B: the MIDDLE third —
   THE WITNESSES RE-RUN, every content pin re-walked as a review drill:
   the 49,752-slot direct-address waste (Illustration 3); the m = 7
   division census with the chains of three and Kiran 47187 third at
   slot 0 (the slot-census table, Illustration 4, the two-methods and
   good-modulus callout); the birthday census 23 → 50.7% (Illustration
   5); the open-addressing refusal — the eighth key probing forever
   (the refusal algorithm, Illustration 6); the linear probe census
   averaging 2.0 with Omkar’s 5-probe bill and the primary cluster of 6
   (the probe ledger table, Illustration 7, quadratic probing named);
   the double-hash census averaging 1.53 (the comparison table); the
   load factor 15/31 ≈ 0.48 with the probe-cost bound 31/16 ≈ 1.94 (the
   formulas, the derivation, Illustration 8, the chaining prices 3.14
   and 1.48); and the rehash 7 → 31 with the honest slot-25 census (the
   growth algorithm, the dial table, Illustration 9, the amortized
   honesty). */

export const blocks7Rb: Block[] = [
  { kind: 'heading', text: 'The witnesses re-run — every receipt walked again' },

  {
    kind: 'para',
    text: 'A review that merely lists its numbers would be a table of contents wearing a hat. So this section re-runs the unit’s witnesses the way the seats first ran them: slot by slot, probe by probe, census by census. Treat each witness as a drill. Cover the paragraph beneath its name with your hand. Recite what you believe the numbers were. Then check. The recital you get wrong is the seat to reopen tonight. The recital you get right costs thirty seconds. Every number below was first computed in a content seat of this chapter. Nothing new is derived here except by one honest step. And nothing is asserted that the seats did not walk. Cover, recite, check — that is the drill’s whole rhythm.',
  },

  {
    kind: 'para',
    text: 'The witnesses are the unit’s receipts, in the accountant’s sense: proof that the one-probe promise was not merely stated, but executed against the railway’s own data. The waste proves the direct-address bill. The census proves the compression’s price. The birthday proves the collision is arithmetic. The refusal proves the probing law. The two ledgers prove the disciplines’ prices. The dial proves why they differ. And the rehash proves the growth keeps the promise honest. Eight receipts. The review walks them in dependency order — the bill first, because every walk below exists to shrink it. One promise, eight receipts, and every receipt below has a number you can check.',
  },

  {
    kind: 'para',
    text: '**Witness one — the direct-address waste.** The founding witness is the promise itself, priced. Chapter 2’s array addressed a cell by computing its index. Direct addressing takes that law literally: the key IS the index, and one cell is reserved for every key the roster could ever hold. The Amba Valley roster runs fifteen PNRs, Anaya 41207 the lowest to Omkar 49751 the highest. And the key-as-index demand is brutal. The array must span every possible index from 0 to 49751, whether or not anyone ever books. That is 49,752 cells to seat 15 passengers — 49,737 of them empty. A stadium built for a birthday party. The promise is honest — one read, worst case, no average-case asterisk. And the waste is equally honest: the one-probe promise, bought at the direct address, is bought in memory. Two numbers to keep: 49,752 cells, 15 passengers.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The 49,752-slot bill, computed cold',
    steps: [
      'Take the roster’s span. Fifteen booked PNRs, the lowest Anaya’s 41207 and the highest Omkar’s 49751 — the desk’s whole key universe in residence.',
      'So, read the demand literally. With the key as the index, a search for PNR k reads cell k. So the array must have a cell for every index the desk might ever be handed — from 0 up to the top of the PNR range, 49751.',
      'Now, count. Cells 0 through 49751 is 49751 + 1 = 49,752 slots — the direct-address demand, computed in one step from the roster’s own top key.',
      'Check the waste against the use. 15 passengers seated. 49,752 − 15 = 49,737 cells standing empty forever — the honest cost of the one-read worst case.',
      'Hence the compression’s whole motive. The hash function exists to fold the 49,752-cell universe into m slots — 7 on the small table, 31 on the grown one. And the price of that fold is the collision, which is every witness below.',
    ],
    answer: 'Direct addressing demands 49,752 slots (cells 0 through 49751) to seat 15 passengers — 49,737 cells empty. One read, worst case — and the memory bill that drives the whole chapter toward compression.',
  },

  {
    kind: 'para',
    text: '**Witness two — the m = 7 division census.** The compression witness seats the whole roster by the division method, $h(k) = k \\bmod 7$. And the engine’s census is the chapter’s most-quoted table. Three slots hold chains of three. Slot 0 queues Bhaskar, Chinmay and Kiran. Slot 2 queues Esha, Harsh and Omkar. Slot 6 queues Farid, Gauri and Indrayani. Two slots hold pairs: Divya with Jayant at slot 3, Anaya with Niraja at slot 5. Two slots hold lone keys: Mandar at slot 1, Lalita at slot 4. Now count the collisions the way the register does — a slot collides when it holds more than one key. The census says 5 of 7 slots collide. And the worst-case walk has a name and a number: Kiran 47187, whose $47187 = 7 \\times 6741$ exactly, rides slot 0, third in a chain of three behind Bhaskar and Chinmay. Recite the census by slot — chain, lone, chain, pair, lone, pair, chain — until it answers before you think.',
  },

  {
    kind: 'formula',
    name: 'The division method',
    latex: 'h(k) = k \\bmod m',
    note: 'The chapter’s primary hash: the remainder of the key on the modulus m. On the roster: m = 7 for the small table, and m = 31 for the grown one. Kiran 47187 = 7 × 6741 exactly, so h(47187) = 0 — third in slot 0’s chain of three.',
  },

  {
    kind: 'table',
    caption: 'The seven-slot census, re-run — h(k) = k mod 7 on the fifteen PNRs. Fifteen keys, 5 of 7 slots colliding, the longest chain 3.',
    head: ['Slot', 'Its chain, in seating order', 'The census reading'],
    rows: [
      ['0', 'Bhaskar → Chinmay → Kiran 47187', 'a chain of three — Kiran third: the worst-case walk'],
      ['1', 'Mandar', 'lone key'],
      ['2', 'Esha → Harsh → Omkar', 'a chain of three'],
      ['3', 'Divya → Jayant', 'a pair'],
      ['4', 'Lalita', 'lone key'],
      ['5', 'Anaya → Niraja', 'a pair'],
      ['6', 'Farid → Gauri → Indrayani', 'a chain of three'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 4. The census recited, hop by hop',
    steps: [
      'Take the chains of three first, in slot order. Slot 0 queues Bhaskar, then Chinmay, then Kiran — $47187 = 7 \\times 6741$, so Kiran’s home is slot 0, and he is third in the queue. Slot 2 queues Esha, Harsh, Omkar. Slot 6 queues Farid, Gauri, Indrayani.',
      'So, the pairs. Slot 3 holds Divya with Jayant. Slot 5 holds Anaya with Niraja. Those are the two slots where exactly two PNRs claim one home.',
      'Now, the lone keys. Mandar rides slot 1 alone, and Lalita rides slot 4 alone — the census’s two peaceful slots.',
      'Check the arithmetic of the census. 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15 keys seated. And the colliding slots are 0, 2, 3, 5 and 6 — five of seven, the collision count the register asks for.',
      'Hence the two readings the census forces. The load factor $\\alpha = 15/7 \\approx 2.14$ — the table is over-full before any policy is chosen. And the worst-case walk is the longest chain, 3, with Kiran third in slot 0’s queue: one probe to the slot, then three chain steps.',
    ],
    answer: 'Chains of three at 0 (Bhaskar, Chinmay, Kiran 47187), 2 (Esha, Harsh, Omkar) and 6 (Farid, Gauri, Indrayani); pairs at 3 (Divya, Jayant) and 5 (Anaya, Niraja); lone keys at 1 (Mandar) and 4 (Lalita). 15 keys, 5 of 7 slots colliding, longest chain 3, α = 15/7 ≈ 2.14.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two hash functions, and the good modulus',
    text: 'The chapter taught two compressors, and the review recites both. The division method, $h(k) = k \\bmod m$, is the workhorse — and its honesty lives in the modulus: a prime not close to a power of two, because a power-of-two modulus keeps only the low bits of the key, and with the PNRs the leading digits would vanish. The chapter’s witnesses are the primes 7 and 31. The multiplication method is the partner practice: hash by the fractional multiply — take the fractional part of kA with the constant A ≈ 0.618, the golden ratio’s neighbour, multiply by m, take the floor. And the leading digits do their share of the work. Two functions, one census each: the register’s identification questions are answered by reading which function produced which slot. In five-year-old words: the division method cuts the key’s remainder off the end, like counting what is left after sharing sweets into m equal bags. The multiplication method stirs the key first — a golden-ratio sprinkle — so every digit of the key helps choose the slot. And a good modulus is a prime far from a round power-of-two size, so no part of the key gets ignored.',
  },

  {
    kind: 'para',
    text: '**Witness three — the birthday census.** Why is the collision a promise rather than bad luck? Because the arithmetic of shared birthdays says crowds collide early. Among 23 people spread over 365 possible birthdays, the probability that two share one is 50.7%. The engine’s product is exact. Each newcomer fails to collide with the i people already seated with probability $1 - i/365$. The failures multiply. And the complement crosses half at 23. Hashing is the same arithmetic, with keys for people and slots for days. And the moral is the compression’s own: the table does not need to be full for collisions to be likely — 23 is barely 6% of 365. So the collision discipline is not an afterthought bolted onto the hash function. It is the hash function’s shadow, present from the first insert. Crowds collide early — say it twice.',
  },

  {
    kind: 'formula',
    name: 'The birthday census',
    latex: 'P = 1 - \\prod_{i=1}^{22}\\left(1 - \\frac{i}{365}\\right) \\approx 0.5073',
    note: 'Twenty-three people, 365 days. Each of the 22 newcomers avoids all earlier birthdays with probability 1 − i/365. The product of avoidances is 0.4927, and the complement — at least one shared birthday — is 50.7%. The hash table runs the identical arithmetic, with keys and slots.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The birthday arithmetic, walked',
    steps: [
      'Take the crowd in order. The first person takes any of the 365 days — no collision is possible yet. The second avoids the first with probability $1 - 1/365$. The third avoids both with probability $1 - 2/365$.',
      'So, the pattern holds for the i-th newcomer: they avoid all i earlier people with probability $1 - i/365$. The avoidance gets harder exactly as the crowd grows.',
      'Now, multiply the avoidances for 23 people — the 22 factors from $1 - 1/365$ to $1 - 22/365$. The product, the chance that nobody shares anything with anybody, is about 0.4927. The crowd’s peace is already a coin flip past half.',
      'Check the complement: $1 - 0.4927 = 0.5073$. That is a 50.7% chance of at least one shared birthday — at only 23 people among 365 days, barely 6% of the calendar.',
      'Hence the hashing translation. Keys are people, and slots are days. The roster of 15 into 31 slots is the same arithmetic: collisions arrive long before the table is crowded. That is why the grown ledger’s honest census still finds a chain of three standing at slot 25.',
    ],
    answer: 'P(shared birthday among 23) = 1 − 0.4927 = 0.5073 — 50.7%, at 23 people on 365 days. The hash table promises its collisions just as early: the discipline is load-bearing from the first insert.',
  },

  {
    kind: 'para',
    text: '**Witness four — the open-addressing refusal.** The chaining census above runs at α = 15/7 ≈ 2.14, over-full — and chaining does not care. Chains grow past their slots, and the discipline has no capacity ceiling. That tolerance is chaining’s signature. Open addressing has the opposite signature. All keys live in the table’s own cells, so a free cell must exist for every arrival. That demands α < 1, before the first insert is even attempted. Seat the roster’s first seven keys into seven slots under any probing discipline, and the table is full at the seventh insert — every cell occupied. Now the eighth key arrives. It computes its home slot, probes, and finds it occupied. It steps to the next — occupied. The next — occupied. And with all seven cells taken, the probe sequence cycles the table forever. The insert cannot land. This is the refusal witnessed, the discipline’s law in one walk: 15 keys into 7 slots is not slow. It is impossible. No free cell, no landing — that is the whole law.',
  },

  {
    kind: 'algorithm',
    title: 'THE EIGHTH KEY — the refusal walk',
    lines: [
      { code: 'INSERT-OPEN-ADDRESS(T, k, m)   — the eighth key, m = 7', note: 'the table holds 7 keys in 7 slots: α = 1 already' },
      { code: '  slot ← h(k)                    — the home slot', note: 'the one probe the promise hoped for' },
      { code: '  while T[slot] is occupied:', note: 'the walk begins — and it does not end' },
      { code: '    slot ← (slot + 1) mod m      — the linear step', note: 'slot 0, 1, 2 … 6, then 0 again — the cycle' },
      { code: '  T[slot] ← k                    — never reached', note: 'all 7 cells occupied: the loop never terminates' },
    ],
    note: 'The refusal, witnessed: open addressing demands α < 1, and 15 > 7 refuses it outright. Chaining seated the same census at α = 15/7 ≈ 2.14 with the average price 1 + α ≈ 3.14 — over-full, honest, tolerated; open addressing cannot seat the eighth key at any price.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The refusal, walked to its end',
    steps: [
      'Take the table’s state. Seven slots, seven keys already seated by the probing discipline. The census is full, α = 1, and no cell anywhere is free.',
      'So, the eighth key arrives. Compute the home slot $h(k)$ — probe 1 — occupied. Step to $h(k) + 1$ — probe 2 — occupied. The walk has begun, and every step finds what the last one found.',
      'Now, count the cycle. The walk visits $h(k), h(k)+1, \\ldots, h(k)+6$, then wraps by the modulus to $h(k)$ again. All seven probes exhausted, no free cell found, the sequence repeating.',
      'Check the law the walk names. Open addressing demands α < 1 — a free cell for every arrival. And the roster’s 15 keys into 7 slots violates it by more than double. The insert is not slow. It is impossible.',
      'Hence the two disciplines’ signatures in one line. Chaining tolerated the same census at α = 15/7 ≈ 2.14, with the price 1 + α ≈ 3.14. Open addressing refuses it at the door. And that tolerance is the first fork of every collision-policy question.',
    ],
    answer: 'The eighth key probes h(k), h(k)+1 … h(k)+6, wraps, and cycles forever — the table filled at the seventh insert. Open addressing demands α < 1; 15 > 7 is the refusal. Chaining’s tolerance (α = 2.14, price 3.14) is the contrasting signature.',
  },

  {
    kind: 'para',
    text: '**Witness five — the linear probe census.** On the grown ledger, m = 31, the same fifteen keys arrive in roster order and probe linearly. Home slot first, then home + 1, home + 2 — each occupied cell is one more probe. The engine’s census is the unit’s price list: Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, and Omkar 5. The total is 30 probes across 15 keys — the average exactly 2.0. Two readings matter more than the list. First, the early keys ride free: seven of the fifteen pay a single probe, because an empty table gives every home slot away. Second, the last key pays the most. Omkar, arriving fifteenth into a table that has been filling for fourteen inserts, walks five probes — his home slot and three neighbours occupied, the landing at the fifth. And his bill is not personal. It is structural. Read the list aloud once; the average is the number the register wants.',
  },

  {
    kind: 'algorithm',
    title: 'LINEAR-PROBE-INSERT — the walk that prices the census',
    lines: [
      { code: 'LINEAR-PROBE-INSERT(T, k, m)', note: 'the discipline behind the m = 31 census' },
      { code: '  slot ← h(k)                    — probe 1: the home slot', note: 'the promise’s one probe, when the lane is free' },
      { code: '  while T[slot] is occupied:', note: 'each occupied cell on the lane is one further probe' },
      { code: '    slot ← (slot + 1) mod m     — the linear step', note: 'the walk grafts itself onto the cluster it meets' },
      { code: '  T[slot] ← k                    — the first free cell on the lane', note: 'and the landing lengthens the cluster by one' },
    ],
    note: 'The census it produced on the roster: 30 probes over 15 keys, average exactly 2.0 — with Omkar’s 5 the top bill and the primary cluster of 6 the disease the average hides.',
  },

  {
    kind: 'table',
    caption: 'The linear probe ledger, re-run — the fifteen keys in arrival order on m = 31. Total 30 probes, average exactly 2.0.',
    head: ['The key (arrival order)', 'Linear probes', 'The reading'],
    rows: [
      ['Anaya', '1', 'home free — the empty table gives the lane away'],
      ['Bhaskar', '1', 'home free'],
      ['Chinmay', '2', 'home occupied, one step aside'],
      ['Divya', '1', 'home free'],
      ['Esha', '1', 'home free'],
      ['Farid', '1', 'home free'],
      ['Gauri', '2', 'home occupied, one step aside'],
      ['Harsh', '2', 'home occupied, one step aside'],
      ['Indrayani', '3', 'home and two neighbours occupied'],
      ['Jayant', '2', 'home occupied, one step aside'],
      ['Kiran', '2', 'home occupied, one step aside'],
      ['Lalita', '3', 'home and two neighbours occupied'],
      ['Mandar', '2', 'home occupied, one step aside'],
      ['Niraja', '2', 'home occupied, one step aside'],
      ['Omkar 49751', '5', 'home and three neighbours occupied — the cluster’s bill'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 7. Omkar’s bill and the cluster’s disease',
    steps: [
      'Take the census total. 30 probes across 15 keys — the average $30/15 = 2.0$ exactly, the linear discipline’s price on this roster.',
      'So, find the outlier: Omkar’s 5 — the top bill, triple the average. Read it as a walk. Probe 1, the home slot: occupied. Probes 2, 3 and 4, the three neighbours: occupied. Probe 5, the next cell: free — the landing.',
      'Now, name the structure his walk crossed: the primary cluster. That is the longest run of consecutive occupied cells after the fifteen inserts, and the engine measured it at exactly 6.',
      'Check the disease’s mechanism. Linear probing steps every collided key to the very next cell. So keys sharing a home share the whole walk, and every landing lengthens the run. The cluster grows by attraction. And Omkar, arriving last, paid the grown cluster’s price.',
      'Hence the honest average. 2.0 looks comfortable, but the census hides a structural disease — the cluster’s 6. And the cure is witness six’s second hash, not a bigger table.',
    ],
    answer: 'Omkar 49751: probes 1–4 on the home slot and three neighbours, landing at probe 5 — the primary cluster’s bill (the longest run of consecutive occupied cells is 6). Census: 30 probes, average exactly 2.0 — the cluster hidden inside the comfortable average.',
  },

  {
    kind: 'para',
    text: 'Quadratic probing is named honestly here, because the register will offer it as the middle road. Its step is not +1 but $c \\cdot i + d \\cdot i^{2}$ — the first jump aside, the second jump further, the third further still. And the widening steps do scatter the immediate neighbourhood that linear probing clogs. But the trade is real, and its name is the second clustering: keys that share a home slot still share the whole walk, because the step sequence depends only on the probe number, never on the key. The primary cluster dissolves. Its ghost — a run of keys marching the same widening lane — remains. The chapter’s honest cure is the discipline of the next witness, which makes the step itself a function of the key. A cure with a ghost in it — named honestly, never hidden.',
  },

  {
    kind: 'para',
    text: '**Witness six — the double-hash census.** Double hashing gives the walk a second hash. The first computes the home slot. The second — a hash of the same key — computes the step. So two keys with one home leave in different directions. The engine re-ran the identical census: the same fifteen keys, in the same arrival order, on the same m = 31. Here is the bill: Anaya 1, Bhaskar 1, Chinmay 3, Divya 1, Esha 1, Farid 1, Gauri 3, Harsh 3, Indrayani 2, Jayant 2, Kiran 1, Lalita 1, Mandar 1, Niraja 1, Omkar 1. The total is 23 probes — the average 1.53. And the shape of the improvement matters as much as its size. The top bill vanished: Omkar, linear probing’s 5-probe casualty, is found at the first probe. But the discipline buys the average, not every bill. Chinmay pays 3 under double hashing, against 2 under linear — a key-hashed step can land a walk on a busier lane than +1 would have. On one roster, three disciplines, three prices: chaining at 1 + α ≈ 3.14 on the over-full table, linear at 2.0 with the 6-cluster, double at 1.53. Omkar’s cure is the story to remember.',
  },

  {
    kind: 'table',
    caption: 'The comparison census on one plate — the same roster under three disciplines. Chaining ran on the seven-slot table; linear and double ran on the same thirty-one-slot ledger, the same keys, the same order.',
    head: ['The discipline', 'Its rule', 'The census reading', 'The average'],
    rows: [
      ['separate chaining, m = 7', 'every slot owns a linked chain; collided keys queue', '3 chains of three, 2 pairs, 2 lone keys — 5 of 7 collide; the worst walk 3 (Kiran, slot 0); α = 15/7 ≈ 2.14, tolerated', '1 + α ≈ 3.14'],
      ['linear probing, m = 31', 'the walk steps +1: home, home + 1, home + 2 …', '30 probes; Omkar’s 5 the top bill; the primary cluster of 6 — keys sharing a home share the whole walk', '2.0'],
      ['double hashing, m = 31', 'a second hash of the key sets the step', '23 probes; Omkar found at 1 — but Chinmay pays 3 against linear’s 2: the average is bought, not every bill', '1.53'],
    ],
  },

  {
    kind: 'para',
    text: '**Witness seven — the load-factor law.** Both probing censuses ran on the same ledger — same keys, same m. So why did the average fall from 2.0 to 1.53? Nothing in the table changed. Everything is written in $\\alpha = n/m$. On the grown ledger, $\\alpha = 15/31 \\approx 0.48$ — the honest half-full register. And the law of the unsuccessful search says the expected probes are at most $1/(1-\\alpha)$: the reciprocal of the empty share. The derivation is two moves, and it lands on an exact fraction. And the witnesses straddle it. The linear census, 2.0, rides the bound from above — clustering’s honest excess. The double census, 1.53, stays under it. Chaining reads the same dial through its own formula, $1 + \\alpha$: on the seven-slot table $1 + 2.14 \\approx 3.14$ (the over-full bill), and on the grown table $1 + 0.48 \\approx 1.48$. One Greek letter, four witnessed numbers — the dial the whole unit turns. Compute α first; that is the register’s own first move.',
  },

  {
    kind: 'formula',
    name: 'The load factor',
    latex: '\\alpha = \\frac{n}{m}',
    note: 'Keys over slots — the price dial. The seven-slot census ran at 15/7 ≈ 2.14, over-full; the grown ledger runs at 15/31 ≈ 0.48, half-full. Every expected cost in the unit is a reading on this one ratio.',
  },

  {
    kind: 'formula',
    name: 'The probe-cost bound',
    latex: '\\text{unsuccessful search} \\le \\frac{1}{1-\\alpha}',
    note: 'Open addressing’s law: the expected probes of an unsuccessful search are at most the reciprocal of the empty share. At α = 15/31 the bound is 31/16 ≈ 1.94 — the linear census 2.0 rides it, the double census 1.53 stays under it.',
  },

  {
    kind: 'derivation',
    title: 'The bound on the grown ledger — 31/16 in two moves',
    statement: 'The grown ledger holds 15 keys in 31 slots under open addressing. Derive the unsuccessful-search bound at this load factor, and place the two witnessed averages against it.',
    steps: [
      { label: 'Read the dial', formula: '\\alpha = \\frac{15}{31} \\approx 0.48', explanation: 'Fifteen keys, thirty-one slots — the honest half-full register. The table is just under half used, and that is where the probing prices live.' },
      { label: 'Take the empty share', formula: '1 - \\alpha = 1 - \\frac{15}{31} = \\frac{16}{31}', explanation: 'Sixteen of the thirty-one cells stand empty. The empty share is 16/31, and the bound is its reciprocal.' },
      { label: 'Invert', formula: '\\frac{1}{1-\\alpha} = \\frac{31}{16} = 1.9375', explanation: 'The expected probes of an unsuccessful search are at most 31/16 ≈ 1.94. A successful search is typically cheaper still. And the witnesses land on both sides.' },
      { label: 'Check against the witnesses', explanation: 'The linear census averaged exactly 2.0 — riding the bound from above, the primary cluster’s honest excess over the uniform-hashing law. The double census averaged 1.53 — under the bound, the second hash’s step spending the walk more honestly. And chaining on the same ledger reads 1 + α ≈ 1.48.' },
    ],
    result: 'The unsuccessful-search bound at α = 15/31 is 31/16 = 1.9375 ≈ 1.94 — the linear census 2.0 rides it, the double census 1.53 stays under it, and the chaining price on the same ledger is 1 + 0.48 ≈ 1.48.',
  },

  {
    kind: 'example',
    title: 'Illustration 8. The dial read twice, cold',
    steps: [
      'Take the first reading — the seven-slot census. $\\alpha = n/m = 15/7 \\approx 2.14$: the table is over-full before any policy is chosen.',
      'So, price it. Chaining reads $1 + \\alpha \\approx 3.14$ — the over-full bill, honestly paid, because chains grow past their slots. But the open-addressing bound $1/(1-\\alpha)$ refuses to exist at all: $1 - \\alpha$ is negative. And the refusal witness — the eighth key’s infinite walk — is exactly that reading made flesh.',
      'Now, take the second reading — the grown ledger. $\\alpha = 15/31 \\approx 0.48$: the honest half-full register, with sixteen of thirty-one cells empty.',
      'Check the prices it writes. The unsuccessful-search bound $1/(1-\\alpha) = 31/16 \\approx 1.94$, straddled by the linear census 2.0 and the double census 1.53. The chaining price $1 + 0.48 \\approx 1.48$. And the refusal line crossed nowhere — 15 < 31, so the discipline can seat every arrival.',
      'Hence the register’s method in one line. Compute α first, then the discipline’s price — $1 + \\alpha$ for chaining, $1/(1-\\alpha)$ for probing. And the refusal line α < 1 sorts which prices exist at all.',
    ],
    answer: 'Seven slots: α ≈ 2.14 — chaining 3.14, the probing bound refused (the eighth key’s infinite walk). Thirty-one slots: α ≈ 0.48 — the bound 31/16 ≈ 1.94 (linear 2.0 above it, double 1.53 below it), chaining 1.48. The dial first, the price second, the refusal line α < 1 always.',
  },

  {
    kind: 'para',
    text: '**Witness eight — the rehash walk.** When the dial’s readings stop being honest, the table grows. The rehash takes the seven-slot census and re-seats every key by the same division hash on the new modulus: m = 31. The walk is exactly fifteen re-seats — each key hashed once into the new table, chains rebuilt from scratch. And the cost is O(n), once. Not per insert. Not per search. Once. The dial falls from 2.14 to 0.48, and the chaining price from 3.14 to 1.48. But the honest census keeps the birthday’s warning in view. Of the thirty-one slots, 10 are used and 21 stand empty. The used slots hold 6 lone keys and 4 colliding slots. And the longest direct-hash chain is still 3, standing at slot 25. The growth did not abolish the collision — no growth ever does. It moved the average to where the average is honest. And the guarantees remain on average, not per slot. Once means once — say it before the register asks.',
  },

  {
    kind: 'algorithm',
    title: 'REHASH — the growth walk, 7 → 31',
    lines: [
      { code: 'REHASH(T, m_old = 7, m_new = 31)', note: 'the dial’s readings demanded it: α was 15/7 ≈ 2.14' },
      { code: '  T_new ← 31 empty slots', note: 'the next honest prime — 31, the chapter’s grown witness' },
      { code: '  for each key k seated in T:', note: 'the seven-slot census, key by key — 15 keys' },
      { code: '    seat k in T_new at h_new(k) = k mod 31', note: 'the same division hash, the new modulus' },
      { code: '  T ← T_new;  discard T', note: '15 re-seats, once — O(n), the whole cost of growth' },
    ],
    note: 'The dial after the walk: α = 15/31 ≈ 0.48, the chaining price 1.48 — and the honest census: 10 of 31 slots used, 6 lone keys, 4 colliding slots, the longest chain still 3 at slot 25.',
  },

  {
    kind: 'table',
    caption: 'The rehash dial — before and after the growth walk, the same fifteen keys. The cost: fifteen re-seats, once — O(n).',
    head: ['The reading', 'Before — m = 7', 'After — m = 31'],
    rows: [
      ['the load factor α', '15/7 ≈ 2.14 — over-full', '15/31 ≈ 0.48 — half-full'],
      ['the chaining price 1 + α', '≈ 3.14 — the over-full bill', '≈ 1.48'],
      ['slots used', '7 of 7 — every slot holds a chain', '10 of 31 — 21 stand empty'],
      ['the census', '3 chains of three, 2 pairs, 2 lone keys', '6 lone keys, 4 colliding slots'],
      ['the longest chain', '3 (slot 0’s queue among them)', 'still 3 — standing at slot 25'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 9. The re-seating walked, and priced',
    steps: [
      'Take the trigger. The seven-slot census runs at α = 15/7 ≈ 2.14, with the average chaining price 3.14. The dial’s readings have stopped being honest. So the desk grows the table to the next honest prime, m = 31.',
      'So, walk the re-seating. Every one of the fifteen keys is hashed afresh by the division method on the new modulus — $h_{\\text{new}}(k) = k \\bmod 31$ — and seated in the new table. The chains are rebuilt from scratch, not carried over.',
      'Now, count the walk. Fifteen re-seats, each one hash computation and one seating. The rehash costs O(n), once — and nothing in the table’s later life pays it again.',
      'Check the honest census on the far side. 10 of 31 slots used — 6 lone keys and 4 colliding slots — with 21 cells standing empty. And the longest direct-hash chain is still 3, standing at slot 25 — the birthday honesty again, on average, not per slot.',
      'Hence the amortized close. The O(n) rehash is charged across the O(n) inserts that caused it, and the doubling ladder’s arithmetic stays light. The total re-seat work over n inserts sums like a geometric series, so each insert pays O(1) on average, the growth included.',
    ],
    answer: 'Fifteen re-seats by k mod 31, once — O(n). The dial falls 2.14 → 0.48; the chaining price 3.14 → 1.48; the census: 10 of 31 used, 6 lone, 4 colliding, 21 empty — and the longest chain still 3 at slot 25. Amortized: each insert stays O(1) on average.',
  },

  {
    kind: 'para',
    text: 'The amortized honesty deserves its own recital. It is the promise’s last defence, and the register’s least-understood line. The rehash is expensive — fifteen re-seats, O(n). A naive accounting would say the insert that triggered it paid fifteen prices for one booking. The amortized ledger refuses that accounting. The growth happened because many inserts filled the table, so the walk is charged across them all. Better still, the growth multiplies the room — 7 → 31 — so the next rehash is far away, and far cheaper per key. The total re-seat work over n inserts behaves like a geometric series, which sums to O(n) — a constant per insert. That is the doubling ladder’s arithmetic, kept deliberately light here: the Algorithms book owns the full analysis. The bookkeeping honesty is the point. O(1) on average per insert, with the growth included, is a promise about a ledger — not about any single walk. Spread the bill, keep the average — that is the whole trick.',
  },
]

/* Seat 7.R — “Unit 7 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS (the GATE S4 register’s five families; the
   ten-structure cost table figure ds7RCostTableSvg(); the week plan),
   THE CH.8 DOORSTEP (graphs and sets — the adjacency matrix against
   the list, the DFS/BFS traversals as structure discipline, the
   disjoint-set/union-find with its near-constant craft; the hash’s
   O(1) against the graph’s O(V+E) named forward; Illustration 10),
   the quiz (pinned key [3, 1, 4, 0, 0]) and the exercise census (13
   questions across L1/L2/L3 spanning all three content seats — at
   least three drills per seat, every solution a worked chain of 4+
   connective-led steps) — the solution builders ds7RProbeDrillSvg()
   and ds7RSlotDrillSvg() are defined in part A and called here. */

export const blocks7Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the register and the ten-structure cost table' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register does not examine this unit as history. It examines it as craft. And the hash table’s craft arrives in five standing families. Every one of them is answered by a witness this review has just re-run. That is the point of re-running them: the register’s questions are the witnesses, with the names changed. So learn the family, recognise the question, and reach for the matching drill. The five families, with the drill that owns each, are the census below. History asks who and when. Craft asks how and why. This unit is craft. Five families, five drills — count them.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Hash-function identification — given h and a named key, the slot: answered by one division with remainder (Kiran 47187 = 7 × 6741, so slot 0, third in the chain), and by telling the two methods apart — the division $k \\bmod m$ against the multiplication constant A ≈ 0.618.',
      'The modulus-choice trap — why a power-of-two modulus betrays the PNRs (only the low bits survive; the leading digits vanish) and why the primes 7 and 31 are the chapter’s honest witnesses.',
      'Probe-sequence traces — where a named key lands under each discipline: the linear walk home, home + 1, home + 2 …; the double walk’s key-hashed step; Omkar’s bill of 5 against his landing at 1.',
      'The refusal and the α < 1 law — fifteen keys into seven slots, the eighth key’s infinite walk, and the tolerance contrast: chaining seated the same census at α = 15/7 ≈ 2.14.',
      'The α arithmetic — given n and m, the expected probes: α itself, the chaining price 1 + α, the open-addressing bound 1/(1−α), and where each witnessed average sits — the register’s most-quoted family.',
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, named',
    text: 'Four forms dominate the hash questions the register asks. And all four are censuses. Identification appears as “key k hashes to which slot?” — answered in one line of remainder arithmetic, with Kiran 47187 → slot 0 the standing example, and the modulus trap as the follow-up. Probe traces appear as “where does the key land under linear probing?” — answered by the walk, home and step named, never by a memorised landing. The refusal appears as “why can this insert not terminate?” — answered by α < 1 and a full table. And the α arithmetic appears as “given n = 15 and m = 31, the expected probes of an unsuccessful search” — answered by the dial: 1/(1−α) = 31/16 ≈ 1.94, with 1 + α ≈ 1.48 the chaining companion. So practise the censuses. The laws will keep themselves.',
  },

  {
    kind: 'para',
    text: 'The second half of the craft census is the book’s one-page ledger of prices, updated for the last time this unit. Ten structures — everything the book has shipped — each priced on find-or-peek, on insert-or-build, and named with the law behind the price. Read it the way an engineer reads a catalogue. Not as a ranking — as a menu whose columns are questions. The structure you want is the one whose cheap column is the verb you actually perform. And the hash’s row is printed at the foot for exactly one reason: it is the row that answers the desk’s standing question, membership, in one probe. Ten prices, one page — the whole shelf in one look.',
  },

  {
    kind: 'figure',
    caption: 'The cost table — every structure priced so far. The array: O(log n) sorted search, 4 probes at 15; O(n) insert — the ripple. The linked list: O(n) search walking the couplings; the two-write insert. The stack: peek O(1) at the one open end. The queue ring: dequeue O(1) — and 4.2’s waitlist, served by the O(n) scan, its debt paid. The BST: O(h) — 4 balanced, 11 on the spine. The AVL: O(log n) guaranteed, at most 5 hops at 15. The threaded tree: the successor in one hop; inorder O(n), no stack. The B-family: 3 node reads at 1,000,000 — the fan-out flattening the tree. The heap: peek O(1); extract-max O(log n) — 2 swaps; build O(n) — 7 against 8. And the hash, this unit’s row in emerald: find O(1) — one probe at α = 0.48 with the bound 1.94 above it; insert O(1) amortized — 15 re-seats charged across the inserts; no order kept — membership the whole promise, the birthday honesty priced.',
    svg: ds7RCostTableSvg(),
  },

  {
    kind: 'para',
    text: 'Read the table row by row. Each row is a chapter’s honest confession. The array confesses that computed addresses and the ripple are one contract — and the hash is the array’s own promise, rescued from that contract’s memory bill. The linked list confesses the mirror, and its chain is the hash’s first collision discipline. The stack and the ring confess nothing — their disciplines are their speeds. The BST confesses that order without shape is arrival-order roulette. The AVL confesses the price of the guarantee. The threaded tree confesses the waste it recycled. The B-family confesses the medium it serves. The heap confesses that its find is not a search at all. And the hash’s row — the newest — confesses the most interesting limit of all. It keeps no order, so it cannot answer the tree’s question (rank, successor), and it cannot answer the heap’s question (the extreme). What it buys is the named key, in one probe, honestly priced in α. A specialist’s row — and membership is exactly a specialist’s question. Ten rows, and each one honest.',
  },

  {
    kind: 'para',
    text: 'A review owes you one honest forecast besides. Nothing in this unit decays at the same rate, so the re-practice plan should not treat it as one subject. The census-shaped laws — the division method, the two formulas, the refusal line — are single-glance sentences with receipts. They keep themselves. What decays fastest is the procedures: the probe traces and the census recitals, which must run under pressure, with no intermediate receipt, until the last cell lands. So schedule the procedures, not the laws. Little and often beats one long cram — that is how procedures are kept.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Today, warm: take the five-item quiz below, then re-run the two censuses of Illustrations 4 and 7 from memory — cover the census tables and recite the seven chains and the fifteen probe bills before you check a single cell.',
      'In three days, cold: work the exercise census below as a self-test — write every dial reading and every landing down before reading any solution, and tag each miss with the seat that owns it; a seat missed twice is a seat to reopen.',
      'In a week, re-drill only the two procedures: a fresh probe trace on the grown ledger, and a fresh census recital on the seven-slot table — the register takes exactly these two first, and the drills are the last section’s plates.',
    ],
  },

  { kind: 'heading', text: 'The doorstep to chapter 8 — graphs and sets' },

  {
    kind: 'para',
    text: 'Stand on the doorstep, and look back at the act one last time. The second act gave the array three laws. Chapter 5 gave it order, and the search trees walked logarithms. Chapter 6 gave it priority, and the heap pinned the extreme to cell 1. Chapter 7 gave it address, and the desk finds any named PNR in one probe, the cost honestly written in α. That was the act’s project — to make the array answer questions it could not answer as a plain ledger of cells. And the hash closes it, because the hash is the array with nothing added. No order law inside the nodes. No heap property. No shape at all. Just the computed address, the collision policy, and the Greek letter that prices them. The promise the whole unit built is exactly the promise the direct address made in the first paragraph — one read — kept honest, at a memory bill the desk can actually pay. One read, one price — that is the act’s close.',
  },

  {
    kind: 'para',
    text: 'The third act opens with structures the array cannot host: graphs and sets. A graph is vertices joined by edges — stations joined by track, passengers joined by bookings in common. And its questions are connection questions. Is Omkar reachable from Anaya’s booking? What is the shortest route? Is the network connected? The hash cannot hear these questions. Nothing in a hashed cell knows which other cells it connects to, so the connection answer costs a full scan at best. The graph’s two representations trade cells for speed, the way the whole book has traded. The adjacency matrix reserves a cell for every possible edge — V² cells — and answers “is there an edge between these two?” in one read. That is the direct-address instinct, one last time. The adjacency list reserves a cell only for each edge that exists — V + E cells — and gives up the one-read edge test to the traversal’s economy.',
  },

  {
    kind: 'formula',
    name: 'The adjacency trade',
    latex: '\\text{matrix } \\Theta(V^{2}) \\text{ cells} \\quad \\text{against} \\quad \\text{list } \\Theta(V+E) \\text{ cells}',
    note: 'The matrix buys the one-read edge test with the whole edge universe in memory — the direct-address instinct applied to edges. The list pays only for edges that exist and owns the traversal’s law in exchange: O(V+E), the price both DFS and BFS obey on it.',
  },

  {
    kind: 'para',
    text: 'The traversals are the graph’s structure discipline — the counterpart of the heap’s sift and the hash’s probe walk. Depth-first search dives along edges, and backs out when the track ends. Breadth-first search ripples outward, in rings of increasing distance. Both touch each vertex once and each edge once on the list representation. That is the traversal law — O(V+E) — the price every graph question rides. And the third structure at the door is the disjoint set — the union-find. It answers “are these two in the same component?” and merges components with a near-constant amortized craft: the same amortized honesty the rehash taught, at the graph’s own door. Named forward, the standing comparison the shelf will build: the hash’s O(1) membership against the graph’s O(V+E) traversal — two different promises about two different question shapes, and the systems that need both keep both. Two walks, one law — each vertex once, each edge once.',
  },

  {
    kind: 'example',
    title: 'Illustration 10. The doorstep — the two costs, named forward',
    steps: [
      'Take the hash’s one probe. The desk asks “is this PNR on the roster?” — one probe at α = 0.48, the bound 1.94 riding above, the double census’s 1.53 under it. Membership: the promise this whole unit priced.',
      'So, ask the hash the graph’s question: “which bookings connect Anaya to Omkar?” The hash has no edges. Nothing in a hashed cell knows about connection. And the answer degrades to scanning everything the desk ever hashed.',
      'Now, take the graph’s ledger. The adjacency matrix owns V² cells, and answers the edge question in one read — the direct-address instinct one last time. The adjacency list owns V + E cells, and answers the connection questions in O(V+E), the law both traversals obey.',
      'Check the discipline named. DFS and BFS, the graph’s traversals — each vertex once, each edge once, the structure discipline the third act rides. And the disjoint-set’s near-constant merges stand beside them, the amortized honesty the rehash taught.',
      'Hence the forward comparison in one line. The hash’s O(1) answers membership. The graph’s O(V+E) answers connection. The union-find answers component questions in near-constant amortized time. Three promises, three structures — and chapter 8 opens by building the second and third.',
    ],
    answer: 'The hash: membership in one probe, no edges, no extremes. The graph: connection in O(V+E) — the matrix’s V² one-read edge test against the list’s V + E traversal economy. The union-find: near-constant components, amortized. Three promises named forward; chapter 8 builds the connection structures.',
  },

  {
    kind: 'para',
    text: 'That is the unit, complete. A promise inherited from the array, compressed by the hash function, answered by two collision disciplines, priced on one dial, and kept honest by amortized growth. Four lessons, eight receipts, and a register of witnesses you can now recite cold. The neighbours stand at their own doors. The Algorithms book owns the hash-based families’ analysis beyond this register. The Database Management Systems book owns the disk-scale indexes the B+ hand-off named. And the Operating Systems book keeps its own hashed tables at the scheduler’s door. The review’s last act is below: five questions to check yourself against, and thirteen drills — the census — to take cold. The valley’s roster is found in one probe. Go prove it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The engine seats the fifteen PNRs by the division method, h(k) = k mod 7. Recite the census. Which slots hold chains of three? Which hold pairs? Which hold lone keys? And how many slots collide?',
        options: [
          'Slots 0, 2 and 6 hold pairs; slots 3 and 5 hold the chains of three, Bhaskar-Chinmay-Kiran among them; slots 1 and 4 hold lone keys — 4 of 7 slots collide.',
          'Slots 1, 3 and 5 hold the chains of three; slots 0, 2, 4 and 6 hold pairs; no slot holds a lone key — 6 of 7 slots collide.',
          'Every slot holds at most two keys — three pairs and four lone keys across the seven slots, the longest chain 2, and only 3 of 7 slots collide.',
          'Slots 0, 2 and 6 hold chains of three — Bhaskar-Chinmay-Kiran, Esha-Harsh-Omkar, Farid-Gauri-Indrayani; slots 3 and 5 hold pairs — Divya-Jayant, Anaya-Niraja; slots 1 and 4 hold lone keys — Mandar, Lalita: 5 of 7 slots collide.',
          'Slots 0, 2 and 6 hold chains of three; slots 3 and 5 hold pairs; slots 1 and 4 hold lone keys — but only 2 of 7 slots collide, the chains and pairs sharing their slots peacefully.',
        ],
        answer: 3,
        explain:
          'The engine’s census, verbatim. The three-of-a-kind slots are 0, 2 and 6 (Bhaskar-Chinmay-Kiran; Esha-Harsh-Omkar; Farid-Gauri-Indrayani). The pairs sit at 3 (Divya-Jayant) and 5 (Anaya-Niraja). The lone keys sit at 1 (Mandar) and 4 (Lalita). And a slot collides whenever it holds more than one key. So the colliding slots are 0, 2, 3, 5 and 6: five of seven — option 3, complete. Option 0 swaps the chains and the pairs — the census’s queues of three stand at 0, 2 and 6 — and then miscounts its own collisions: the pairs’ slots collide too, making 5, not 4. Option 1 moves the chains to the odd slots and abolishes the lone keys — Mandar rides slot 1 and Lalita slot 4, two of the census’s seven facts gone. Option 2 flattens the census to at-most-two. But three slots hold queues of three, so the longest chain is 3, not 2 — and its count of 3 misses both pairs and two of the three chains. Option 4 recites the census correctly, and then refuses its own arithmetic: five slots hold more than one key, so the colliding count is 5, never 2.',
      },
      {
        q: 'The grown ledger holds all fifteen keys in thirty-one slots, under open addressing. State the load factor and the unsuccessful-search bound. Then place the witnessed averages against it.',
        options: [
          'α = 31/15 ≈ 2.07 — the ledger is over-full, and the bound 1/(1−α) is negative, so the probing prices are void.',
          'α = 15/31 ≈ 0.48 — the honest half-full register; the bound 1/(1−α) = 31/16 ≈ 1.94, with the linear census 2.0 riding it and the double census 1.53 under it.',
          'α = 15/31 ≈ 0.48 — and the unsuccessful-search bound is 1 + α ≈ 1.48.',
          'α = 15/7 ≈ 2.14 — the census is over-full even on the grown ledger, so the bound is refused.',
          'α = 15/31 ≈ 0.48 — and the bound is exactly 2.0, which is why the linear census equals it by law.',
        ],
        answer: 1,
        explain:
          'Read the dial first: α = n/m = 15/31 ≈ 0.48, with sixteen of thirty-one cells standing empty. The unsuccessful-search bound is the reciprocal of that empty share, 1/(1−α) = 31/16 = 1.9375 ≈ 1.94. And the witnesses straddle it. The linear census averaged 2.0, riding the bound from above with clustering’s honest excess. The double census 1.53 stays under it — option 1. Option 0 inverts the ratio (α is keys over slots, not slots over keys), and then reports its own absurdity: a negative bound is the refusal’s signature on an over-full table, not a reading of this half-full ledger. Option 2 quotes the chaining price 1 + α ≈ 1.48 — the successful-search line for the chaining discipline — as if it were open addressing’s bound. The two formulas live on different disciplines. Option 3 hands back the seven-slot table’s α — the reading before the growth, 15/7, not the grown ledger’s. Option 4 confuses witness with law: the linear census’s 2.0 is an engine measurement that happens to sit just above 1.94. The bound is a law under uniform hashing, not a promise that every census equals it.',
      },
      {
        q: 'The comparison census: the same fifteen keys, the same m = 31 ledger — linear probing against double hashing. Recite the averages, the cluster, and Omkar’s two bills.',
        options: [
          'Both disciplines average 2.0 probes — the second hash evens out the individual walks but cannot move the average.',
          'Linear averages 1.53 and double averages 2.0 — the second hash concentrates the walks onto busy lanes.',
          'Linear averages 2.0 and owns no cluster; double averages 1.53 and owns the primary cluster of 6.',
          'Linear averages 2.0 with a primary cluster of 6; double averages 1.53 — but Omkar still pays 5 under both disciplines.',
          'Linear averages 2.0 — Omkar’s 5-probe bill the cluster’s price, the longest run of consecutive occupied cells 6; double averages 1.53, and Omkar is found at the first probe, the second hash’s step moving his walk off the crowded lane.',
        ],
        answer: 4,
        explain:
          'The engine ran both disciplines on identical keys, order and modulus. Linear probing spent 30 probes — average exactly 2.0 — with the primary cluster of 6 consecutive occupied cells, and Omkar’s 5 the top bill. Double hashing spent 23 — average 1.53 — and found Omkar at the first probe, the key-hashed step moving his walk off the lane the cluster clogged — option 4. Option 0 denies the measured difference: 30 probes against 23, on the same roster, is the whole point of the comparison. Option 1 swaps the averages — the improvement belongs to the second hash, whose step depends on the key rather than on the probe number. Option 2 reassigns the cluster: the primary cluster is linear probing’s disease, born of the +1 step that grafts every collided walk onto the same lane. The second hash’s varying step is precisely the cure that breaks the graft. Option 3 keeps half the census, and then denies the other half: Omkar’s cure is the engine’s own reading — under double hashing he pays 1, not 5.',
      },
      {
        q: 'The refusal witness: fifteen keys, seven slots, open addressing. What happens, and what law does the walk name?',
        options: [
          'The table fills at the seventh insert; the eighth key probes its home, then every neighbour, and cycles forever — open addressing demands α < 1, and 15 > 7 refuses it; chaining had seated the same census at α = 15/7 ≈ 2.14.',
          'The eighth key wraps the table by the modulus and lands back at slot 0, where the discipline finally seats it.',
          'The refusal is that the average search price reaches 3.14 probes, the highest the register asks.',
          'Open addressing demands α ≤ 2 — two keys per cell are tolerated before the walk slows.',
          'The table refuses the roster because 7 shares a common factor with the PNRs, so the hash values repeat.',
        ],
        answer: 0,
        explain:
          'Seven slots seat seven keys — the table is full at the seventh insert. And the eighth key’s walk never ends. Home slot occupied. Every neighbour occupied. The modulus wraps the probe sequence back to the start, cycling forever. The insert cannot land — and the walk names the law: open addressing demands α < 1, a free cell for every arrival, and 15 > 7 refuses it by more than double. Chaining seated the same census at α = 15/7 ≈ 2.14, with the price 1 + α ≈ 3.14 — option 0. Option 1 invents a landing the arithmetic forbids: wrapping returns to cells already occupied, and the modulus only cycles the walk — it never frees a cell. Option 2 names a cost, not a refusal. 3.14 is the chaining price of an over-full table, honestly paid, because chains grow past their slots. Option 3 invents a tolerance law open addressing does not have: every cell holds at most one key, so the line is α < 1, not α ≤ 2. Option 4 blames the modulus — 7 is prime and shares no factor with the census. The refusal is about capacity, 15 keys against 7 cells, not about the hash values repeating.',
      },
      {
        q: 'The rehash witness: the seven-slot table grows to thirty-one. What does the walk cost, what does the dial do, and what does the honest census find?',
        options: [
          'Fifteen re-seats by the same division hash on the new modulus, once — O(n); α falls 2.14 → 0.48; the census: 10 of 31 slots used, 6 lone keys, 4 colliding slots, and the longest chain still 3, standing at slot 25.',
          'Fifteen re-seats, and every one of the thirty-one slots ends up used — the growth abolishes the collisions, so no chain is longer than 2.',
          'The rehash is free — the keys keep their seats and only the array grows, so α rises from 0.48 to 2.14 as the desk adds slots.',
          'The walk costs O(1) amortized at the moment of the rehash itself — the fifteen re-seats are charged to the single insert that triggered them.',
          'The rehash re-seats the keys by a fresh multiplication hash, A ≈ 0.618, because the division hash cannot serve a larger modulus.',
        ],
        answer: 0,
        explain:
          'The growth walk re-seats every key by the same division method on the new modulus — h(k) = k mod 31 — fifteen re-seats, once, O(n). The dial falls 2.14 → 0.48, and the chaining price 3.14 → 1.48. And the honest census on the far side: 10 of 31 slots used, 6 lone keys, 4 colliding slots, 21 cells empty, and the longest direct-hash chain still 3, standing at slot 25 — the birthday honesty again, on average, not per slot — option 0. Option 1 promises the growth cannot keep: 21 slots stand empty (only 10 used), and slot 25 still queues three keys. Growth moves the average, never the birthday. Option 2 is backwards twice. The keys cannot keep their seats, because k mod 7 and k mod 31 disagree on nearly every key. And α falls as m grows — it does not rise. Option 3 mischarges the ledger: the amortized honesty divides the O(n) walk across all the inserts that filled the table, not onto the one insert that triggered it. That spreading is exactly what keeps every insert O(1) on average. Option 4 swaps the hash: the rehash keeps the division method. The multiplication constant A ≈ 0.618 names the other function the chapter taught, not a rehash replacement.',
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
            q: 'R1 (7.1). Hash-function identification, cold. The engine hashes by h(k) = k mod 7. Recite the full slot census — which slots hold chains of three, which hold pairs, which hold lone keys. Then place Kiran 47187 exactly, and say why his position is the worst-case walk.',
            solution: [
              'Take the roster. Fifteen PNRs — Anaya 41207 the lowest and Omkar 49751 the highest — all hashed by the division method $h(k) = k \\bmod 7$ into seven slots.',
              'So, recite the chains of three: slot 0 queues Bhaskar, Chinmay, Kiran; slot 2 queues Esha, Harsh, Omkar; slot 6 queues Farid, Gauri, Indrayani.',
              'Now, the pairs and the lone keys. Slot 3 holds Divya with Jayant. Slot 5 holds Anaya with Niraja. Slot 1 holds Mandar alone. Slot 4 holds Lalita alone. And 3 + 3 + 3 + 2 + 2 + 1 + 1 = 15 keys seated.',
              'Check Kiran. $47187 = 7 \\times 6741$ exactly, so $h(47187) = 0$ — Kiran rides slot 0, third in the queue of three, behind Bhaskar and Chinmay.',
              'Hence the worst-case walk. A chaining search for Kiran probes the slot once, then walks the chain — Bhaskar, Chinmay, Kiran — three chain steps. That is the census’s longest chain, and the unit’s standing worst case.',
            ],
            answer:
              'Chains of three at 0 (Bhaskar, Chinmay, Kiran), 2 (Esha, Harsh, Omkar) and 6 (Farid, Gauri, Indrayani); pairs at 3 (Divya, Jayant) and 5 (Anaya, Niraja); lone keys at 1 (Mandar) and 4 (Lalita) — 5 of 7 slots collide. Kiran 47187 = 7 × 6741, slot 0, third in the chain: the worst-case walk of three.',
          },
          {
            q: 'R2 (7.2). The chaining arithmetic, cold. On the seven-slot census, state the load factor, the average chaining price, and the worst-case walk. Then say why chaining tolerates an over-full table, where open addressing cannot.',
            solution: [
              'Take the counts. n = 15 keys, m = 7 slots — the table is over-full before any policy is even chosen.',
              'So, read the dial: $\\alpha = n/m = 15/7 \\approx 2.14$ — more keys than slots, α above 1.',
              'Now, price the discipline: the chaining search costs $1 + \\alpha \\approx 3.14$ — one probe to the slot, then the chain’s share of the walking.',
              'Check the worst case: the longest chain in the census is 3 — Kiran’s queue at slot 0 — so the worst walk costs one probe plus three chain steps.',
              'Hence the tolerance. A chain is a linked list, and it grows past its slot without limit — so α > 1 merely lengthens the queues. Open addressing seats every key in a table cell, so a free cell must exist for every arrival — α < 1. And 15 > 7 is the refusal witnessed.',
            ],
            answer:
              'α = 15/7 ≈ 2.14; the chaining price 1 + α ≈ 3.14; the worst walk 3 (Kiran, slot 0). Chaining tolerates α > 1 because chains grow past their slots; open addressing demands α < 1 — a free cell per arrival — and refuses 15 keys into 7.',
          },
          {
            q: 'R3 (7.3). The load-factor arithmetic, cold. The grown ledger holds 15 keys in 31 slots. Compute α and the unsuccessful-search bound. Set the two witnessed averages against the bound. Then price the chaining search on the same ledger.',
            solution: [
              'Take the counts: n = 15 keys, m = 31 slots — the honest half-full register.',
              'So, read the dial: $\\alpha = 15/31 \\approx 0.48$ — sixteen of thirty-one cells standing empty.',
              'Now, take the bound: $1/(1-\\alpha) = 1/(1-15/31) = 1/(16/31) = 31/16 = 1.9375 \\approx 1.94$ — the unsuccessful search’s at-most price.',
              'Check the witnesses against it. The linear census averaged exactly 2.0 — riding the bound from above, the primary cluster’s honest excess. The double census averaged 1.53 — under the bound, the second hash spending the walk more honestly.',
              'Hence the chaining companion on the same ledger: $1 + \\alpha = 1 + 0.48 \\approx 1.48$ — four numbers off one dial: 1.48, 1.53, 1.94, 2.0.',
            ],
            answer:
              'α = 15/31 ≈ 0.48; the bound 31/16 = 1.9375 ≈ 1.94. Linear 2.0 rides the bound; double 1.53 stays under it; chaining on the same ledger reads 1 + 0.48 ≈ 1.48.',
          },
          {
            q: 'R4 (7.2). The linear census, cold. Recite the fifteen probe bills on the m = 31 linear table. Compute the average. Name the three most expensive walks. And explain Omkar’s bill as the cluster’s price.',
            solution: [
              'Take the census in arrival order: Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, Omkar 5.',
              'So, total and average. The bills sum to 30 probes across 15 keys — $30/15 = 2.0$ exactly, the linear discipline’s price on this roster.',
              'Now, the expensive walks. Omkar’s 5, then Indrayani’s 3 and Lalita’s 3 — the three bills above the average, all paid late in the arrival order as the table filled.',
              'Check the structure behind the top bill. The primary cluster — the longest run of consecutive occupied cells after the fifteen inserts — measures exactly 6. And Omkar’s walk crossed it: home slot occupied, three neighbours occupied, the landing at the fifth probe.',
              'Hence the mechanism. The +1 step grafts every collided walk onto the same lane, so keys sharing a home share the whole walk — and each landing lengthens the run. Omkar, arriving last, paid the cluster the fourteen earlier arrivals built.',
            ],
            answer:
              'Bills: Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, Omkar 5 — total 30, average 2.0. Dearest: Omkar 5, Indrayani 3, Lalita 3. The primary cluster of 6 priced Omkar’s walk: home and three neighbours taken, landing at probe 5.',
          },
          {
            q: 'R5 (7.1). The direct-address bill, cold. State what direct addressing promises for the fifteen-PNR roster. Compute the array it demands. Name the honest waste. Then say what the hash function does to the bill.',
            solution: [
              'Take the promise. Chapter 2’s array, with the key as the index — a cell reserved for every possible key, and any named key’s question answered in one read, worst case O(1), no average-case asterisk.',
              'So, compute the demand. The roster’s PNRs run 41207 (Anaya) to 49751 (Omkar). Key-as-index addressing must span cells 0 through 49751 — that is $49751 + 1 = 49{,}752$ slots.',
              'Now, name the waste. 15 passengers seated against 49,752 cells — $49{,}752 - 15 = 49{,}737$ standing empty forever.',
              'Check the compression. The division hash $h(k) = k \\bmod 7$ folds the same roster into 7 slots, and the bill falls from 49,752 cells to 7. But the fold’s price is the collision: 5 of 7 slots now share, three of them with chains of three.',
              'Hence the trade the whole unit prices. The one-read promise is bought either with memory (the direct address, 49,752 slots) or with a collision policy (the hash table, 7 slots and the birthday honesty). The hash table is the second purchase.',
            ],
            answer:
              'Direct addressing: one read, worst case — at 49,752 slots for 15 passengers, 49,737 of them empty. The hash function compresses to 7 slots at the price of the collision: 5 of 7 slots colliding, chains of three — the promise kept, the bill restructured.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R6 (7.1). The birthday census, cold. Compute the probability that, among 23 people, two share a birthday across 365 days. Name the engine’s product. And state the hashing moral in one clause.',
            solution: [
              'Take the complement: no two of the 23 share a day. The first person takes any of 365 days. And the i-th newcomer then avoids all earlier people with probability $1 - i/365$.',
              'So, multiply the avoidances — the 22 factors from $1 - 1/365$ up to $1 - 22/365$. The product, the chance that nobody shares anything with anybody, is about 0.4927.',
              'Now, take the complement of that: $1 - 0.4927 = 0.5073$. A 50.7% chance of at least one shared birthday, at only 23 people.',
              'Check the scale. 23 people is barely 6% of the 365 days — the crowd is nowhere near filling the calendar, yet the collision coin has already flipped past half.',
              'Hence the hashing moral. Keys are people, and slots are days. The same arithmetic runs on every insert — collisions arrive long before the table fills. So the collision policy is load-bearing from the first key.',
            ],
            answer:
              'P(shared birthday among 23) = 1 − ∏(1 − i/365) = 1 − 0.4927 = 0.5073 — 50.7%, at 23 people on 365 days. The moral: the hash table collides early by arithmetic, not by bad luck — the policy must exist from the first insert.',
          },
          {
            q: 'R7 (7.2). The refusal witnessed, cold. Fifteen keys, seven slots, open addressing. Walk the eighth key’s insert. State the law the walk names. And price the same census under chaining instead.',
            solution: [
              'Take the state: seven slots, seven keys already seated — the table is full at the seventh insert, α = 1, no free cell anywhere.',
              'So, walk the eighth key. Probe 1, the home slot — occupied. The linear step to the next — occupied. And so on through all seven cells, each probe finding what the last one found.',
              'Now, watch the wrap. After the seventh cell, the modulus returns the walk to the home slot. The probe sequence cycles, and the insert can never land: the loop does not terminate.',
              'Check the law. Open addressing demands α < 1 — a free cell must exist for every arrival. And the roster’s 15 > 7 refuses it by more than double.',
              'Hence the chaining price of the same census. Chains grow past their slots, so α = 15/7 ≈ 2.14 is tolerated at $1 + \\alpha \\approx 3.14$ average, the worst walk 3 — over-full, honest, no refusal.',
            ],
            answer:
              'Fills at the seventh insert; the eighth key probes h(k), h(k)+1 … h(k)+6, wraps, and cycles forever — the law is α < 1, refused by 15 > 7. Chaining prices the same census: α = 15/7 ≈ 2.14, average 1 + α ≈ 3.14, worst chain 3.',
          },
          {
            q: 'R8 (7.2). The two probe censuses side by side, cold. On the same m = 31 ledger, recite the double-hashing census and compute its average. Set it against the linear census. Then explain why one key pays more under the better discipline.',
            solution: [
              'Take the double census in arrival order: Anaya 1, Bhaskar 1, Chinmay 3, Divya 1, Esha 1, Farid 1, Gauri 3, Harsh 3, Indrayani 2, Jayant 2, Kiran 1, Lalita 1, Mandar 1, Niraja 1, Omkar 1.',
              'So, total and average. The bills sum to 23 probes across 15 keys — $23/15 \\approx 1.53$, against the linear census’s 30 probes and 2.0.',
              'Now, the per-key honesty. Chinmay pays 3 under double hashing, against 2 under linear probing — a key-hashed step can land a walk on a busier lane than +1 would have. The discipline buys the average, not every bill.',
              'Check the cured extreme. Omkar’s bill falls from 5 to 1 — the second hash’s step moved his walk off the crowded lane. And the primary cluster’s graft (keys sharing a home sharing the whole walk) is exactly what the varying step breaks.',
              'Hence the comparison census on one plate. Chaining at $1 + \\alpha \\approx 3.14$ on the over-full seven-slot table; linear at 2.0 with the 6-cluster; double at 1.53 — one roster, three disciplines, the costs named.',
            ],
            answer:
              'Double census: 23 probes, average ≈ 1.53 (linear: 30, 2.0). Chinmay pays 3 against linear’s 2 — the average is bought, not every bill; Omkar falls 5 → 1, the key-hashed step moving his walk off the crowded lane. Chaining 3.14 · linear 2.0 · double 1.53 — the comparison census.',
            figures: [
              {
                caption:
                  'The fresh probe drill plate for this solution: Omkar 49751’s two walks on the thirty-one-slot ledger. Above, the linear walk — home slot and three neighbours occupied, badges 1 to 5, the landing at the fifth probe, the walk crossing the primary cluster whose longest run of consecutive occupied cells is 6. Below, the double walk — the home slot free at the first probe, with the second hash’s step having moved him off the crowded lane. The census panel prices both disciplines: linear average 2.0, with Omkar’s 5 the top bill; double average 1.53, with Omkar at 1.',
                svg: ds7RProbeDrillSvg(),
              },
            ],
          },
          {
            q: 'R9 (7.1). The slot census, drawn and covered. Cover the plate and recite: the chain at slot 0, the two other chains of three, the pairs, the lone keys. Then read the collision count, the load factor, and the worst-case walk off the drawing.',
            solution: [
              'Take the plate: the seven-slot table, every chain drawn as a linked list — slot 0’s queue first.',
              'So, recite slot 0: Bhaskar → Chinmay → Kiran 47187 — a chain of three, Kiran third. The other chains of three stand at slot 2 (Esha → Harsh → Omkar) and slot 6 (Farid → Gauri → Indrayani).',
              'Now, the pairs and the lone keys: slot 3 holds Divya → Jayant; slot 5 holds Anaya → Niraja; slot 1 holds Mandar alone; slot 4 holds Lalita alone.',
              'Check the census arithmetic. 15 keys seated — 3 + 3 + 3 + 2 + 2 + 1 + 1 — with slots 0, 2, 3, 5 and 6 holding more than one key: 5 of 7 collide, and $\\alpha = 15/7 \\approx 2.14$.',
              'Hence the worst-case walk off the drawing. The longest chain is 3 at slot 0, with Kiran third — one probe to the slot, three chain steps. And the average chaining price is $1 + \\alpha \\approx 3.14$.',
            ],
            answer:
              'Slot 0: Bhaskar, Chinmay, Kiran 47187 (Kiran third). Chains of three also at 2 (Esha, Harsh, Omkar) and 6 (Farid, Gauri, Indrayani); pairs at 3 (Divya, Jayant) and 5 (Anaya, Niraja); lone keys at 1 (Mandar) and 4 (Lalita). 5 of 7 collide; α = 15/7 ≈ 2.14; worst walk 3; 1 + α ≈ 3.14.',
            figures: [
              {
                caption:
                  'The fresh slot-census drill plate for this solution: the seven-slot table with every chain drawn — slot 0 (Bhaskar, Chinmay, Kiran 47187 in amber, Kiran third), slot 1 (Mandar, lone), slot 2 (Esha, Harsh, Omkar), slot 3 (Divya, Jayant), slot 4 (Lalita, lone), slot 5 (Anaya, Niraja) and slot 6 (Farid, Gauri, Indrayani) — with the census strip: 15 keys, 3 chains of three, 2 pairs, 2 lone keys, 5 of 7 slots colliding, α = 15/7 ≈ 2.14, the chaining price 1 + α ≈ 3.14.',
                svg: ds7RSlotDrillSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R10 (7.3). The rehash, cold and priced. Walk the growth 7 → 31. What is re-seated, and by what hash? What does the walk cost? What does the honest census find? And why does the O(n) bill leave the insert at O(1) on average?',
            solution: [
              'Take the trigger. The seven-slot census runs at α = 15/7 ≈ 2.14 — over-full, chains of three, the average 3.14. So the desk grows the table to the next honest modulus, m = 31.',
              'So, walk the re-seating. Every one of the fifteen keys is hashed afresh by the same division method on the new modulus, $h_{\\text{new}}(k) = k \\bmod 31$, and seated in the new table. The chains are rebuilt from scratch, not carried over.',
              'Now, count and read the far side. Fifteen re-seats, each one hash and one seating — O(n), once. And the honest census finds 10 of 31 slots used (6 lone keys, 4 colliding slots, 21 empty), with the longest direct-hash chain still 3, standing at slot 25.',
              'Check the dial. α falls 2.14 → 0.48, and the chaining price falls 3.14 → 1.48 — the growth bought exactly that reading.',
              'Hence the amortized honesty. The O(n) walk is charged across the O(n) inserts that caused it. And because the ladder grows m geometrically, the total re-seat work over n inserts sums like a geometric series to O(n) — a constant per insert, the growth included.',
            ],
            answer:
              'Fifteen re-seats by k mod 31, once — O(n). Census: 10 of 31 used, 6 lone keys, 4 colliding slots, longest chain still 3 at slot 25; α falls 2.14 → 0.48, the chaining price 3.14 → 1.48. Amortized across the inserts that filled the table, every insert stays O(1) on average.',
          },
          {
            q: 'R11 (7.3). The α arithmetic, the register’s standing form. Given (a) n = 15, m = 7 with chaining, and (b) n = 15, m = 31 with open addressing — compute α, the chaining price 1 + α, and the unsuccessful-search bound 1/(1−α) where it exists. State where the bound refuses to exist, and why.',
            solution: [
              'Take (a). $\\alpha = 15/7 \\approx 2.14$ — the chaining price $1 + \\alpha \\approx 3.14$. And the bound $1/(1-\\alpha)$ does not exist here, because $1 - \\alpha$ is negative: the open-addressing prices are void on an over-full table.',
              'So, read that refusal arithmetically. The bound is the reciprocal of the empty share. On a table with more keys than slots, the empty share is negative — and the eighth key’s infinite walk is this sign made flesh.',
              'Now, take (b): $\\alpha = 15/31 \\approx 0.48$ — the empty share is $16/31$, so the bound is $1/(1-\\alpha) = 31/16 = 1.9375 \\approx 1.94$.',
              'Check the witnesses on the dial. The linear census 2.0 rides the bound from above (the primary cluster’s excess over the uniform-hashing law). The double census 1.53 stays under it. And the chaining companion on the same ledger is $1 + 0.48 \\approx 1.48$.',
              'Hence the method in one line. Compute α first, then the discipline’s price — $1 + \\alpha$ for chaining, $1/(1-\\alpha)$ for probing. And the refusal line α < 1 sorts which prices exist at all.',
            ],
            answer:
              '(a) α ≈ 2.14: chaining 3.14; the bound refused — 1 − α is negative, the over-full table’s signature. (b) α ≈ 0.48: the bound 31/16 ≈ 1.94, chaining 1.48. The bound exists exactly while α < 1; the refusal line sorts the disciplines before any price is quoted.',
          },
          {
            q: 'R12 (7.1). Identification and the modulus trap. (a) Place Kiran 47187 under h(k) = k mod 7, showing the arithmetic. (b) Name the chapter’s two hash methods and their constants. (c) State the good-modulus law, and say what a power-of-two modulus would do to the PNRs.',
            solution: [
              'Take (a). $47187 = 7 \\times 6741$ exactly — the division is clean, so $h(47187) = 0$: Kiran rides slot 0, third in the queue behind Bhaskar and Chinmay, the census’s worst-case walk.',
              'So, take (b). The division method, $h(k) = k \\bmod m$ — the chapter’s witnesses m = 7 and m = 31. And the multiplication method, the fractional multiply with the constant A ≈ 0.618, the golden ratio’s neighbour.',
              'Now, take (c). The good modulus is a prime not close to a power of two — and the chapter’s 7 and 31 are the honest witnesses.',
              'Check the trap. A power-of-two modulus keeps only the low bits of the key. With the PNRs, the leading digits would vanish from the hash — and the census would become an accident of whatever the low bits happened to hold.',
              'Hence the register’s two standing forms answered. “Given h and k, the slot” — one division with remainder. And “which modulus, and why” — prime, not close to a power of two, so every part of the key does its share of the work.',
            ],
            answer:
              '(a) 47187 = 7 × 6741, so slot 0 — Kiran third in the chain. (b) Division, k mod m (witnesses 7 and 31); multiplication, the fractional multiply with A ≈ 0.618. (c) A prime not close to a power of two — a power-of-two modulus keeps only the low bits, and the PNRs’ leading digits would vanish.',
          },
          {
            q: 'R13 (the doorstep). Chapter 8, named forward. State what the hash answers in one probe that the graph cannot. Set the adjacency matrix against the adjacency list, with their cell counts. Name the two traversals and their law. And state the disjoint-set’s craft.',
            solution: [
              'Take the hash’s specialty: membership — the named PNR found in one probe at α = 0.48, the promise this whole unit priced. A graph answers no named-key question in one step, because its questions are connections, priced by traversal.',
              'So, set the representations. The adjacency matrix reserves a cell for every possible edge — V² cells, the edge test one read, the direct-address instinct one last time. The adjacency list reserves a cell only for each existing edge — V + E cells — and gives up the one-read test to the traversal’s economy.',
              'Now, name the traversals. Depth-first search, diving and backing out. Breadth-first search, rippling outward in rings. Both touch each vertex once and each edge once on the list — which is the law O(V+E).',
              'Check the third structure. The disjoint-set — union-find — answers “same component?” and merges components in near-constant amortized time: the same amortized honesty the rehash taught, at the graph’s own door.',
              'Hence the forward comparison named. The hash’s O(1) membership, against the graph’s O(V+E) traversal — two promises about two different question shapes. And the systems that need both keep both.',
            ],
            answer:
              'Hash: membership in one probe; no edges, no connection answers. Matrix: V² cells, the edge test one read; list: V + E cells, the traversal O(V+E) — DFS and BFS both. Union-find: near-constant amortized components. The hash’s O(1) against the graph’s O(V+E): the shelf’s next standing comparison.',
          },
        ],
      },
    ],
  },
]


export const lesson7R: Lesson = {
  id: 'ds-unit-7-completion-review',
  number: '7.R',
  title: 'Unit 7 Completion Review',
  concepts: [
          'The unit recited: 3 content seats + the review — the O(1)-honest unit',
          'The concept map: the promise → the hash function → the collision discipline → the load-factor law → the growth',
          'The witnesses re-run: every engine-pinned number walked again',
          'The craft census: hash-function identification, probe traces, the α arithmetic',
          'The cost table updated: ten structures priced, array through hash',
  ],
  objectives: [
          'You can re-run the direct-address waste and the m = 7 census',
          'You can re-run the birthday census and the open-addressing refusal',
          'You can re-run both probe ledgers: the 2.0 cluster against the 1.53 spread',
          'You can re-run the α arithmetic and the rehash walk',
          'You can name the ch.8 doorstep: graphs — the matrix against the list, DFS/BFS, union-find',
  ],
  prerequisites: ['ds-hash-functions-direct-address', 'ds-collision-resolution-chaining-probing', 'ds-load-factor-arithmetic-rehashing'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks7Ra,
    ...blocks7Rb,
    ...blocks7Rc,
  ],
}
