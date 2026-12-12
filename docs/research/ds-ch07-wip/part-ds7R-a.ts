import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The unit recited — the O(1)-honest unit' },

  {
    kind: 'para',
    text: 'Unit 6’s completion review closed at a signed door, and the sign read: chapter 7 will find the roster in one probe, honestly priced. This unit is the other side of that door, and it closes the book’s second act: three content seats plus this review make four lessons — 7.1 gave the hash its function, 7.2 gave the collision its discipline, 7.3 gave the cost its dial and its growth, and 7.R — this review — makes you recite all three until the witnesses answer before you think. Where chapter 5 refined one structure six times and chapter 6 paid a standing debt in three moves, chapter 7 builds the book’s boldest promise out of three honest confessions: the direct address wastes memory, the compressed table collides, and the collision’s price is written in one Greek letter. The unit is short the way a proof is short — every seat exists because the seat before it left a question the promise could not survive unanswered.',
  },

  {
    kind: 'para',
    text: 'The world is the Amba Valley Railway’s reservation desk, and one paragraph can name its three carriers. The roster: fifteen passengers, each booked under a PNR number — Anaya 41207 the lowest, Omkar 49751 the highest — and the desk’s standing question is membership: is this PNR on the list? The seven-slot table: the division method $h(k) = k \\bmod 7$ seats the fifteen PNRs into seven slots, and the census is not gentle — three chains of three, two pairs, two lone keys, five of seven slots colliding. The thirty-one-slot ledger: the grown table, $m = 31$, where the same roster walked under two probing disciplines and one honest rehash. Every witness this review re-runs rides one of those three carriers, and no number below is borrowed from any textbook: the valley computed them first.',
  },

  {
    kind: 'para',
    text: 'Recite the unit’s debts precisely, because a review that cannot name what it owes is a summary. The direct-address promise is chapter 2’s array with the key as the index — one read, worst case, no asterisk — and its honest bill is 49,752 slots to seat 15 passengers, the waste the first seat priced. The compressed promise keeps the one-probe hope but pays for it twice: once in collisions — the birthday census says 23 keys among 365 slots already share at 50.7% — and once in the discipline that answers them, chaining on the seven-slot table, probing on the thirty-one. The load factor $\\alpha = n/m$ is the dial the whole price schedule hangs on: $\\alpha = 15/7 \\approx 2.14$ over-full on seven slots, $\\alpha = 15/31 \\approx 0.48$ honest on thirty-one, with the unsuccessful-search bound $1/(1-\\alpha) \\approx 1.94$ riding above the witnesses. And the growth is the amortized close: the rehash 7 → 31 re-seats all fifteen keys once, O(n), charged across the inserts that caused it — the insert stays O(1) on average. Four receipts, three seats, one promise: the roster found in one probe.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'hash table', def: 'the array re-hired for membership: a hash function maps each key to one of m slots, and the named key’s question — present, absent, which slot — is answered in O(1) probes on average, the cost honestly written in α' },
      { term: 'direct addressing', def: 'the promise before compression: one cell reserved for every possible key, the key itself the index — one read in the worst case, at the price of the whole key universe in memory' },
      { term: 'hash function', def: 'the compressor h mapping the key universe into the m slots — the division method $h(k) = k \\bmod m$ and the multiplication method with its constant A ≈ 0.618 are the chapter’s two' },
      { term: 'division method', def: '$h(k) = k \\bmod m$ — the remainder of the key on the modulus; honest when m is a prime not close to a power of two, the chapter’s witnesses m = 7 and m = 31' },
      { term: 'multiplication method', def: 'hash by the fractional multiply — take the fractional part of kA with A ≈ 0.618, the golden ratio’s neighbour, multiply by m, floor: the partner practice, named honestly' },
      { term: 'collision', def: 'two keys claiming one slot — the birthday arithmetic made flesh: 23 keys among 365 slots already share at 50.7%, so the collision is a promise, not an accident' },
      { term: 'separate chaining', def: 'the first discipline: every slot owns a linked chain, and collided keys queue on it — tolerates α > 1, the seven-slot census ran at α = 15/7 ≈ 2.14' },
      { term: 'open addressing', def: 'the second discipline: all keys live in the table itself, a collided insert walks the probe sequence — demands α < 1, and 15 keys into 7 slots is the refusal witnessed' },
      { term: 'linear probing', def: 'the probe sequence h(k), h(k) + 1, h(k) + 2 … — simple, cache-kind, and cluster-prone: the m = 31 census averaged 2.0 probes with a primary cluster of 6' },
      { term: 'primary cluster', def: 'the linear probe’s disease — a run of consecutive occupied cells that grows by attraction, since every walk that touches it lengthens it; the ledger’s longest run was 6, and Omkar’s 5-probe bill was its price' },
      { term: 'double hashing', def: 'the probe sequence stepped by a second hash of the key — the walk leaves the crowded lane; the same census averaged 1.53 probes with Omkar found at 1' },
      { term: 'load factor', def: '$\\alpha = n/m$ — keys over slots, the price dial: the unsuccessful probe bound $1/(1-\\alpha)$, the chaining price $1 + \\alpha$, and the refusal line α < 1 all read off it' },
      { term: 'rehashing', def: 'the growth move — build a larger table, m from 7 to 31, and re-seat every key by the same division hash: 15 re-seats, once, O(n)' },
      { term: 'amortized honesty', def: 'the growth law — the O(n) rehash charged across the O(n) inserts that caused it leaves every insert O(1) on average; the doubling ladder’s arithmetic stays light' },
    ],
  },

  {
    kind: 'table',
    caption: 'The unit census — four seats, each with its flagship witnesses and its one-line law. Every number reappears in this review’s witness section, re-walked hop by hop.',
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
    text: 'Read the table the way an auditor would, column by column. The seat names are the unit’s table of contents verbatim. The witnesses are concrete — not “a table of n keys” but fifteen named PNRs, a 49,752-slot bill, a census where 5 of 7 slots collide, a birthday coin already past half, a probe ledger that averages 2.0 against 1.53, a rehash that re-seats fifteen keys once — and every count was computed, not asserted, by the seat that owns it. And the law column is the unit’s spine in four sentences, each standing on the one below it: the promise is priced, the compression collides, the collision is disciplined, the discipline’s price is dialed and grown. Drop any rung and everything above it collapses — which is the concept map’s whole point, one heading below.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit closes the book’s second act',
    text: 'The book’s first act — chapters 1 through 4 — built the foundations: the complexity contract, the array, the linked list, the two disciplined ends. The second act — chapters 5 through 7 — gave that array three laws: chapter 5 gave it order (the search trees, log n walks), chapter 6 gave it priority (the heap, the extreme in one read), and chapter 7 gives it address — the named key found in one probe. The hash closes the act because it is the promise with nothing underneath: no order law, no shape law, no heap property inside the cells — just the computed address and the honesty about what the address costs. The Algorithms book owns the hash-based families’ analysis beyond this register; the Database Management Systems book owns the disk-scale indexes (the B+ hand-off from lesson 5.6 named); the GATE CSE Section 4 register carries this unit’s three craft families as standing questions. Chapter 8 opens the third act with graphs and sets — structures with neither a key nor a cell, connected instead by edges — and this review’s last section stands on that doorstep.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, read aloud',
    steps: [
      'Take 7.1 first: the direct-address witness — fifteen PNRs running 41207 to 49751 — demands 49,752 slots with the key as the index, 49,737 of them empty; the division method $h(k) = k \\bmod 7$ compresses the roster into seven slots, and the census finds chains of three at slots 0, 2 and 6 (Bhaskar-Chinmay-Kiran; Esha-Harsh-Omkar; Farid-Gauri-Indrayani), pairs at 3 and 5 (Divya-Jayant; Anaya-Niraja), lone keys at 1 and 4 (Mandar; Lalita) — 5 of 7 slots collide, and Kiran 47187 rides slot 0, third in the chain: the worst-case walk.',
      'So, 7.1 closes with the collision’s arithmetic: among 23 people on 365 birthdays, two share at 50.7% — the engine’s product $1 - \\prod(1 - i/365) = 0.5073$ — and hashing is that same arithmetic on keys and slots; the good-modulus honesty (a prime not close to a power of two — a power-of-two modulus keeps only the low bits, and the PNRs’ leading digits would vanish) and the multiplication constant A ≈ 0.618 are named beside it.',
      'Now, 7.2 walks the disciplines: chaining seats the same census with every slot owning a chain — the worst search walks the chain of 3, the average $1 + \\alpha$ with $\\alpha = 15/7 \\approx 2.14$; open addressing refuses the same roster outright — the table fills at the seventh insert and the eighth key probes forever, because 15 > 7 and the discipline demands α < 1.',
      'Check the grown ledger: on m = 31 the linear census — Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, Omkar 5 — averages exactly 2.0 with a primary cluster of 6; the double census on the same keys averages 1.53 with Omkar found at 1; and the load factor $\\alpha = 15/31 \\approx 0.48$ prices the unsuccessful search at the bound $1/(1-\\alpha) \\approx 1.94$.',
      'Hence 7.3’s close and the census in one breath: the rehash 7 → 31 re-seats all fifteen keys once — O(n), charged across the inserts — the load factor falls 2.14 → 0.48, and the honest census still finds 10 of 31 slots used and a chain of three standing at slot 25: the birthday honesty again, on average, not per slot.',
    ],
    answer: 'The unit’s receipts: 49,752 slots for 15 passengers; the m = 7 census with 5 of 7 colliding and Kiran third at slot 0; the birthday 50.7%; the refusal at the eighth key; the linear 2.0 with the 6-cluster; the double 1.53; α = 0.48 with the bound 1.94; the rehash 7 → 31 with slot 25’s chain of three — and the roster found in one probe.',
  },

  { kind: 'heading', text: 'The concept map — five stations, four named edges' },

  {
    kind: 'para',
    text: 'A review’s honest map is a dependency audit, not a decoration, so fix the grammar before the drawing. A station is a concept, and it exists in the map exactly because the station before it left a door open. An edge is the door itself: the precise, nameable reason the next concept had to exist — the question the previous structure could receive but could not answer. This unit owns five stations — the direct-address promise, the hash function, the collision discipline, the load-factor law, the growth — joined by four named edges. And because no unit starts from nothing, the map has an inherited door at its entry: chapter 2’s array, the substrate itself, feeds the first station through the promise the array already carries — the key as the index. One exit arrow leaves the far end, for chapter 8’s graphs and sets. Learn the four named edges and you can rebuild the whole chapter’s plot from an empty page.',
  },

  {
    kind: 'para',
    text: 'Name the four edges now, before any drawing, because each name is a sentence of chapter history. **The promise compressed** runs from the direct-address promise to the hash function: the 49,752-slot bill is the promise’s honest price, and the hash function exists to shrink it — but the moment the universe is folded into m slots, two keys must be able to claim one, and the birthday census (23 among 365 already at 50.7%) says the collision is a certainty of arithmetic, not a run of bad luck. **The collision answered** runs from the hash function to the collision discipline: once collisions are promised, the table needs a policy for where the second key goes — chaining’s queues, probing’s walks — and the policy is the structure. **The cost priced** runs from the collision discipline to the load-factor law: the discipline’s price is not a mystery but a dial, α = n/m, and every witnessed average — 2.0 linear, 1.53 double, the bound 1.94, the chaining 3.14 and 1.48 — is a reading on that one dial. **The law kept honest** runs from the load-factor law to the growth: when α climbs past the comfort line, the table is rehashed larger — 7 → 31 — and the amortized arithmetic keeps the insert at O(1) on average, which is the promise’s last defence. Four edges, four sentences, and the unit in one line: a promise, compressed, answered, priced, grown.',
  },

  {
    kind: 'figure',
    caption: 'The unit’s concept map, drawn as the valley’s own five-station line: chapter 2’s array stands at the door as the inherited substrate — the key as the index, one read worst case, the 49,752-slot waste named — feeding the direct-address promise station; inside the dashed unit boundary, five stations read down the line — the direct-address promise (49,752 slots for 15 PNRs), the hash function (h(k) = k mod m, A ≈ 0.618), the collision discipline (chaining tolerates α > 1, probing α < 1; linear 2.0, double 1.53, the refusal), the load-factor law (the bound 1/(1−α) ≈ 1.94 at α = 0.48; 1 + α: 3.14 and 1.48), and the growth (the rehash 7 → 31, 15 re-seats once, amortized O(1)) — joined by the four named edges: the promise compressed, the collision answered, the cost priced, the law kept honest; one exit arrow leaves for chapter 8’s graphs and sets, where the traversal law O(V+E) and the near-constant union-find wait.',
    svg: ds7RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. The substrate inherited is visible in the first station’s wording: direct addressing IS chapter 2’s array, the key as the index, one read in the worst case — the promise the array always carried and the 49,752-slot bill it always hid. The promise compressed is visible in the arithmetic: 49,752 slots become 7 on the small table and 31 on the grown one, and the birthday’s 50.7% rides the fold — the compression is the collision, which is why the second station cannot stand alone. The collision answered is visible in the third station’s three readings: chaining at 1 + α ≈ 3.14 on the over-full seven-slot census, linear probing at 2.0 with the 6-cluster, double hashing at 1.53 — and the refusal standing behind them, α < 1 or the eighth key probes forever. The cost priced is visible in the fourth station’s dial: α = 15/7 ≈ 2.14 or α = 15/31 ≈ 0.48, and the prices follow — the bound 1.94 above the witnesses, the chaining 3.14 and 1.48. The law kept honest is visible in the fifth station’s receipt: 7 → 31, fifteen re-seats once, the insert still O(1) on average. And the exit is visible in the question the hash cannot answer: what connects Anaya to Omkar? — a graph’s question, and chapter 8’s door.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the unit as three unrelated tricks',
    text: 'The standing misreading of a promise-shaped unit is to file its seats as three separable tricks — “the mod, the probing, the rehash” — and then to reach for the right file by memory. The map refuses the filing cabinet: this is one promise under three honest confessions, and each station is meaningless without the one before it. A load factor you cannot trace to the collision discipline is just a ratio — α is interesting only because a discipline’s probe count hangs on it. A probe census you cannot trace to the hash function is just a list of numbers — the walks exist only because two keys claimed one slot. And a rehash you cannot price in α is just a bigger table — the growth exists only because the dial’s readings went past honest. The register’s questions are built the other way round: given n and m, the expected probes — the dial first, then the discipline. Drop a rung and the ladder above it is decoration.',
  },

  {
    kind: 'table',
    caption: 'The edges of the concept map — the inherited entry, the unit’s own four named edges, and the exit — each with the exact hand-off it carries and the number that rides it.',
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
      'Take the first station: the direct-address promise — chapter 2’s array with the key as the index — seats Anaya 41207 through Omkar 49751 at their own cells, and any named PNR’s question is one read, worst case O(1); the bill is 49,752 slots for 15 passengers, and the promise is honest but unaffordable.',
      'So, cross the promise compressed: the division method $h(k) = k \\bmod 7$ folds the universe into seven slots — the bill falls from 49,752 to 7 — and the fold’s price is the collision: 5 of 7 slots now share, three of them with chains of three, exactly the birthday arithmetic (23 among 365 share at 50.7%) that 7.1 computed.',
      'Now, cross the collision answered: chaining queues the collided keys — the census runs at α = 15/7 ≈ 2.14, average $1 + \\alpha \\approx 3.14$, worst chain 3; probing walks them — the m = 31 linear census averages 2.0 with the 6-cluster and Omkar’s 5-probe bill, the double census 1.53 with Omkar found at 1; and the refusal stands behind both: 15 keys into 7 slots, the eighth probes forever.',
      'Check the cost priced: the dial reads α = 15/31 ≈ 0.48 on the grown ledger, and the prices follow off it — the unsuccessful-search bound $1/(1-\\alpha) = 31/16 \\approx 1.94$ riding above the linear 2.0 and the double 1.53, the chaining price $1 + \\alpha \\approx 1.48$ — one Greek letter, four witnessed numbers.',
      'Hence the law kept honest and the exit: the rehash 7 → 31 re-seats the fifteen keys once, α falls 2.14 → 0.48, the amortized ledger keeps the insert O(1) on average — and the hash’s one-probe membership stands at chapter 8’s door, where the graph’s O(V+E) traversals and the near-constant union-find wait for the connection questions the hash cannot hear.',
    ],
    answer: 'The ride in one line: the substrate (the key as the index, 49,752 slots) → the compression (k mod 7, 5 of 7 colliding, birthday 50.7%) → the answer (chaining 3.14 · linear 2.0 · double 1.53 · the refusal) → the price (α = 0.48, the bound 1.94, chaining 1.48) → the growth (7 → 31, 15 re-seats once, amortized) → the exit (membership O(1) against the graph’s O(V+E) — chapter 8).',
  },
]
