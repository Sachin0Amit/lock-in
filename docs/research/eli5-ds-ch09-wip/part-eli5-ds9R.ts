import type { Lesson } from '../../src/data/library/types'
/* Seat 9.R — “Unit 9 Completion Review”. Part A: the FOUR builders this
   final review owns — ds9RBookMapSvg() (THE CONCEPT MAP OF THE WHOLE
   BOOK: nine stations from brute force to the graph, joined by eight
   named edges — the sort paid once, the verbs named, the verbs
   embodied, the ends fenced, the order branched, the extreme served,
   the address compressed, the relation carried — with the doorstep
   standing at the exit), ds9RFinalPlateSvg() (THE SYNTHESIS PLATE —
   every structure the book built, priced verb by verb with its own
   shipped witness, eleven rows from the array to the graph),
   ds9RArcDrillSvg() (solution — the arc drill: nine chapter rows, one
   law each, the flagship witnesses named cold) and ds9RCostDrillSvg()
   (solution — the cost drill: the three price bands with their
   witnesses and the doubling ladder) — plus the FIRST third of the
   lesson: the unit recited (3 + 1 = 4 — the book’s closing chapter;
   the whole cast of the valley; the census table; the glossary) and
   THE CONCEPT MAP (the figure, the eight edges read one by one, the
   ride across them). */

/* ------------------------------------------------------------------ */
/* THE CONCEPT MAP OF THE WHOLE BOOK — nine stations read down one      */
/* valley line: brute force (ch.1’s measured walk), organisation       */
/* (ch.1’s halving), the contract (the five verbs), the array/list    */
/* trade (ch.2-3), the disciplines (ch.4), the trees (ch.5), the      */
/* heap (ch.6), the hash (ch.7), the graph (ch.8). Eight named       */
/* edges join them — the sort paid once, the verbs named, the verbs  */
/* embodied, the ends fenced, the order branched, the extreme        */
/* served, the address compressed, the relation carried — and one    */
/* exit arrow leaves the graph’s station for the doorstep, where    */
/* every structure is handed to its rider in the Algorithms book.    */
/* ------------------------------------------------------------------ */
function ds9RBookMapSvg(): string {
  const W = 880
  const H = 1172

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

  const stations: { line1: string; line2: string; line3: string; line4: string; col: string }[] = [
    { line1: 'CH. 1 · the first station', line2: 'brute force, measured', line3: 'the by-name walk: Indrayani at 9 probes', line4: 'Omkar’s 15 · the Mela’s 1,200 · the 30.5 average', col: '#2563eb' },
    { line1: 'CH. 1 · the second station', line2: 'organisation', line3: 'Kiran 47187 at 4 probes — 8 · 12 · 10 · 11', line4: '⌈log₂ 15⌉ = 4 · the ladder 60 → 6 … 1,920 → 11', col: '#7c3aed' },
    { line1: 'CH. 1 · the third station', line2: 'the contract', line3: 'the five verbs: access · search · insert · delete · length', line4: 'the ADT every later structure signs', col: '#059669' },
    { line1: 'CH. 2-3 · the fourth station', line2: 'the array/list trade', line3: 'base + 144 against the 67-shift ripple', line4: 'the reversal M4-M3-M2-M1 · the 4-hop walk', col: '#d97706' },
    { line1: 'CH. 4 · the fifth station', line2: 'the disciplines', line3: 'the ring: (7 + 1) mod 8 = 0 · top = 4', line4: 'the fares 104 and 64 · the false-full trap', col: '#2563eb' },
    { line1: 'CH. 5 · the sixth station', line2: 'the trees', line3: 'the spine 14 against the median-first 3', line4: 'the AVL height 4 · the RR rotation · the 16 nulls', col: '#7c3aed' },
    { line1: 'CH. 6 · the seventh station', line2: 'the heap', line3: 'the 7-swap build · the serve in one read', line4: 'the re-seat in 2 swaps · Kiran 91, two of sift-up', col: '#059669' },
    { line1: 'CH. 7 · the eighth station', line2: 'the hash', line3: 'one probe against the 49,752-slot waste', line4: 'the ledgers 2.0 / 1.53 · the rehash 7 → 31', col: '#d97706' },
    { line1: 'CH. 8 · the ninth station', line2: 'the graph', line3: 'the handshake 22 = 2E on 8 stations, 11 tracks', line4: 'the levels 1 / 3 / 4 · the flood: 6 merges + 1 refused', col: '#2563eb' },
  ]

  const edges: { name: string; sub: string }[] = [
    { name: 'the sort, paid once', sub: 'the line exchanged for the logarithm — 9 against 4' },
    { name: 'the verbs named', sub: 'the halving becomes a specification — five verbs' },
    { name: 'the verbs embodied', sub: 'two bodies, two prices for the same verbs' },
    { name: 'the ends fenced', sub: 'the verbs kept at the ends buy O(1) by law' },
    { name: 'the order branched', sub: 'the manifest’s halves kept standing between searches' },
    { name: 'the extreme served', sub: 'only the maximum kept — the serve line born' },
    { name: 'the address compressed', sub: 'equality in one probe — the key range refused' },
    { name: 'the relation carried', sub: 'adjacency, not order — the walk at V + E' },
  ]

  const topOf = (i: number): number => 70 + i * 112

  const station = (i: number): string => {
    const s = stations[i]
    const top = topOf(i)
    return (
      '<rect x="120" y="' + top + '" width="360" height="68" rx="9" fill="#e2e8f0" stroke="' + s.col + '" stroke-width="1.6"/>' +
      '<text x="300" y="' + (top + 17) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + s.col + '">' + s.line1 + '</text>' +
      '<text x="300" y="' + (top + 34) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + s.line2 + '</text>' +
      '<text x="300" y="' + (top + 50) + '" text-anchor="middle" font-size="12" fill="#334155">' + s.line3 + '</text>' +
      '<text x="300" y="' + (top + 64) + '" text-anchor="middle" font-size="12" fill="#64748b">' + s.line4 + '</text>'
    )
  }

  let st = ''
  for (let i = 0; i < stations.length; i++) st += station(i)

  let ed = ''
  let lb = ''
  for (let i = 0; i < edges.length; i++) {
    const top = topOf(i)
    const col = stations[i + 1].col
    ed += arrow(300, top + 71, 300, top + 105, col, 1.6)
    lb +=
      '<text x="316" y="' + (top + 88) + '" font-size="12" font-weight="700" fill="' + col + '">' + edges[i].name + '</text>' +
      '<text x="316" y="' + (top + 103) + '" font-size="12" fill="#64748b">' + edges[i].sub + '</text>'
  }

  const boundary =
    '<rect x="70" y="52" width="600" height="1004" rx="12" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="7 5"/>' +
    '<text x="84" y="1050" font-size="12" font-weight="700" fill="#64748b">THE DATA STRUCTURES BOOK — nine chapters, one line</text>'

  const exit =
    arrow(300, 1058, 300, 1080, '#1e293b', 1.5) +
    '<text x="316" y="1073" font-size="12" font-weight="700" fill="#334155">the exit — every structure handed to its rider, never duplicated</text>' +
    '<rect x="100" y="1084" width="540" height="62" rx="9" fill="#1e293b" stroke="#1e293b" stroke-width="1.6"/>' +
    '<text x="370" y="1106" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE DOORSTEP — the Algorithms book</text>' +
    '<text x="370" y="1124" text-anchor="middle" font-size="12" fill="#ffffff">heapsort rides the heap · Dijkstra’s frontier rides the priority queue</text>' +
    '<text x="370" y="1140" text-anchor="middle" font-size="12" fill="#ffffff">Kruskal’s tree rides the union-find · the red-black rides the AVL’s law</text>'

  const title =
    '<text x="16" y="22" font-size="14" font-weight="700" fill="#1e293b">The concept map of the whole book — nine stations, eight named edges</text>' +
    '<text x="16" y="42" font-size="12" fill="#64748b">The book as one valley line, from chapter 1’s measured brute force to chapter 8’s graph — the doorstep waits at the exit.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The concept map of the whole book, drawn as one nine-station valley line. The stations read down the line: brute force, measured, with the by-name walk finding Indrayani at 9 probes and Omkar’s 15; organisation, with Kiran 47187 at 4 probes and the ceiling of log base 2 of 15 equal to 4; the contract, the five verbs access, search, insert, delete and length; the array and list trade, berth 37 at base plus 144 against the 67-shift ripple, the reversal M4-M3-M2-M1 and the 4-hop walk; the disciplines, the ring’s 7 plus 1 mod 8 equals 0 and the fares 104 and 64; the trees, the spine 14 against the median-first 3, the AVL height 4, the RR rotation and the 16 nulls; the heap, the 7-swap build and the serve in one read; the hash, one probe against the 49,752-slot waste with the ledgers 2.0 and 1.53; and the graph, the handshake 22 equals 2E on 8 stations and 11 tracks, the frontier levels 1, 3 and 4, and the flood’s 6 merges plus 1 refused. Eight named edges join the stations: the sort paid once, the line exchanged for the logarithm, 9 against 4; the verbs named, the halving becomes a specification; the verbs embodied, two bodies and two prices for the same verbs; the ends fenced, the verbs kept at the ends buy the constant by law; the order branched, the manifest’s halves kept standing between searches; the extreme served, only the maximum kept; the address compressed, equality in one probe; and the relation carried, adjacency not order, the walk at V plus E. One exit arrow leaves the graph’s station for the doorstep of the Algorithms book, where heapsort rides the heap, Dijkstra’s frontier rides the priority queue, Kruskal’s tree rides the union-find, and the red-black rides the AVL’s law." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    title +
    boundary +
    ed +
    lb +
    st +
    exit +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE SYNTHESIS PLATE — the whole book’s structures priced on one    */
/* figure: ELEVEN rows, every structure from chapter 2’s array to     */
/* chapter 8’s graph, each carrying its find-or-peek price, its       */
/* insert-or-build price, and the flagship witness the home          */
/* chapter pinned. Two strips close the plate: the price census       */
/* (the constant first, the logarithm second, the linear when the     */
/* walk is demanded) and the honest sentence (no structure           */
/* escapes its trade).                                                */
/* ------------------------------------------------------------------ */
function ds9RFinalPlateSvg(): string {
  const W = 1000
  const H = 872

  const rows: { name: string; home: string; col: string; find1: string; find2: string; ins: string; ins2: string; w1: string; w2: string }[] = [
    { name: 'the array', home: 'chapter 2’s coach', col: '#2563eb', find1: 'read O(1) — one multiply, one add', find2: 'whichever berth the desk names', ins: 'insert O(n) — the shift ripple', ins2: 'O(1) only at the settled end', w1: 'berth 37 at base + 144 · the 67 shifts', w2: '71 at the head · the dialects 168 vs 194' },
    { name: 'the linked list', home: 'chapter 3’s rake', col: '#7c3aed', find1: 'access O(n) — the coupling walk', find2: 'no arithmetic to shorten it', ins: 'head insert O(1) — one redirect', ins2: 'two writes, no coach moves', w1: 'the reversal M4-M3-M2-M1 · two re-couplings', w2: 'the 4-hop walk to C5' },
    { name: 'the stack', home: 'chapter 4 · one open end', col: '#059669', find1: 'peek O(1) at the one end', find2: 'not a searching structure', ins: 'push O(1) · pop O(1)', ins2: 'every verb touches one end only', w1: 'top = 4, two pops to top = 2', w2: 'the fares 104 and 64 — the postfix witness' },
    { name: 'the queue ring', home: 'chapter 4 · two doors', col: '#d97706', find1: 'dequeue O(1) — the wrap', find2: 'the fair line, first in first out', ins: 'enqueue O(1)', ins2: 'the ring reuses every slot forever', w1: '(7 + 1) mod 8 = 0 · every slot reused', w2: 'the false-full trap: front 2, rear 1' },
    { name: 'the BST', home: 'chapter 5’s desk', col: '#2563eb', find1: 'search O(h) — the arrival decides', find2: '3 balanced, 14 on the spine', ins: 'insert O(h) — a failed search', ins2: 'plus one write at a null link', w1: 'the spine 14 against the median-first 3', w2: 'Kiran 47187: 11 hops against 4 probes' },
    { name: 'the AVL', home: 'chapter 5’s register', col: '#7c3aed', find1: 'search O(log n), guaranteed', find2: 'the arrival’s power revoked', ins: 'insert O(log n) + O(1) repairs', ins2: 'the rotation at the graft', w1: 'the sorted fifteen held at height 4', w2: 'under ≈ 5.75 · the RR rotation, 3 writes' },
    { name: 'the threaded tree', home: 'chapter 5’s threads', col: '#059669', find1: 'the successor in one hop', find2: 'the nulls recycled into threads', ins: 'the BST’s insert', ins2: 'the threads re-aimed, O(1) extra', w1: 'the 16 nulls recycled into hops', w2: 'the successor one hop · inorder, no stack' },
    { name: 'the B-family', home: 'chapter 5’s archive', col: '#d97706', find1: '3 node reads at a million bookings', find2: 'the fan-out flattens the tree', ins: 'one node read per level', ins2: 'the disk served in blocks', w1: 'the fan-out 100³ = 1,000,000 bookings', w2: 'DBMS’s door — the B+ on disk' },
    { name: 'the heap', home: 'chapter 6’s yard', col: '#2563eb', find1: 'peek O(1) — the root in one read', find2: 'Indrayani 96, served once', ins: 'serve and insert O(log n)', ins2: 'walks the height, not the crowd', w1: 'the 7-swap build · the serve in one read', w2: 'Jayant 26 in 2 swaps · Kiran 91 in two' },
    { name: 'the hash', home: 'chapter 7’s roster', col: '#7c3aed', find1: 'lookup O(1) on average', find2: 'the load factor decides the bill', ins: 'insert O(1) amortized', ins2: 'the rehash charged to the inserts', w1: 'one probe against the 49,752-slot waste', w2: 'the ledgers 2.0 / 1.53 · the rehash 7 → 31' },
    { name: 'the graph', home: 'chapter 8’s network', col: '#059669', find1: 'the edge test O(1) on the square', find2: 'V² = 64 cells of standing cost', ins: 'the walks O(V + E) on the lists', ins2: 'every station and track once', w1: 'the handshake 22 = 2E · 19 touches', w2: 'the flood: 6 merges + 1 refused · α(n)' },
  ]

  let body = ''
  rows.forEach((r, i) => {
    const y = 86 + i * 58
    const fill = i % 2 === 0 ? 'none' : '#e2e8f0'
    body +=
      '<rect x="20" y="' + y + '" width="960" height="52" rx="8" fill="' + fill + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="20" y="' + y + '" width="7" height="52" rx="3" fill="' + r.col + '"/>' +
      '<text x="38" y="' + (y + 21) + '" font-size="13" font-weight="700" fill="#1e293b">' + r.name + '</text>' +
      '<text x="38" y="' + (y + 40) + '" font-size="12" fill="#64748b">' + r.home + '</text>' +
      '<text x="240" y="' + (y + 21) + '" font-size="12" font-weight="700" fill="#1e293b">' + r.find1 + '</text>' +
      '<text x="240" y="' + (y + 40) + '" font-size="12" fill="#334155">' + r.find2 + '</text>' +
      '<text x="470" y="' + (y + 21) + '" font-size="12" font-weight="700" fill="#1e293b">' + r.ins + '</text>' +
      '<text x="470" y="' + (y + 40) + '" font-size="12" fill="#334155">' + r.ins2 + '</text>' +
      '<text x="700" y="' + (y + 21) + '" font-size="12" fill="#1e293b">' + r.w1 + '</text>' +
      '<text x="700" y="' + (y + 40) + '" font-size="12" fill="#1e293b">' + r.w2 + '</text>'
  })

  const headers =
    '<text x="38" y="74" font-size="12" font-weight="700" fill="#334155">STRUCTURE</text>' +
    '<text x="240" y="74" font-size="12" font-weight="700" fill="#334155">FIND · PEEK</text>' +
    '<text x="470" y="74" font-size="12" font-weight="700" fill="#334155">INSERT · BUILD</text>' +
    '<text x="700" y="74" font-size="12" font-weight="700" fill="#334155">THE FLAGSHIP WITNESS</text>'

  const strip1 =
    '<rect x="20" y="730" width="960" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="750" font-size="12.5" font-weight="700" fill="#1e293b">THE PRICE CENSUS — the constant first, the logarithm second, the linear when the walk is demanded</text>' +
    '<text x="36" y="769" font-size="12" fill="#334155">five structures own a constant verb · the halved search and the AVL own the logarithm · the ripple, the walk and the scan own the linear</text>' +
    '<text x="36" y="788" font-size="12" fill="#334155">and the one deliberate quadratic — the adjacency square’s V² = 64 cells, bought for the one-read edge test</text>'

  const strip2 =
    '<rect x="20" y="806" width="960" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="36" y="828" font-size="12.5" font-weight="700" fill="#1e293b">THE HONEST SENTENCE — no structure escapes its trade: the engineer’s first decision is which price to pay</text>' +
    '<text x="36" y="848" font-size="12" fill="#334155">the array buys its berth with the ripple · the list buys its insert with the walk · every row pays for its signature verb in another</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The synthesis plate: eleven structure rows, every structure the book built, each priced on find or peek, on insert or build, with its flagship witness. The array: read O of 1 at base plus 144, insert O of n, the 67 shifts, 71 at the head, the dialects 168 against 194. The linked list: access O of n on the coupling walk, head insert O of 1, the reversal M4-M3-M2-M1, two re-couplings, the 4-hop walk. The stack: peek, push and pop O of 1, top equals 4, the fares 104 and 64. The queue ring: the wrap 7 plus 1 mod 8 equals 0, the false-full trap with front 2 and rear 1. The BST: search O of h, the spine 14 against the median-first 3, Kiran at 11 hops against 4 probes. The AVL: search O of log n guaranteed, the sorted fifteen held at height 4 under about 5.75, the RR rotation in 3 writes. The threaded tree: the successor in one hop, the 16 nulls recycled, inorder with no stack. The B-family: 3 node reads at a million bookings, the fan-out 100 cubed. The heap: peek O of 1, serve and insert O of log n, the 7-swap build, Jayant 26 in 2 swaps. The hash: lookup O of 1 on average, one probe against the 49,752-slot waste, the ledgers 2.0 and 1.53, the rehash 7 to 31. And the graph: the edge test O of 1 on the square at V squared equals 64 cells, the walks O of V plus E on the lists, the handshake 22 equals 2E, the flood’s 6 merges plus 1 refused. Two strips close the plate: the price census, constant first, logarithm second, linear when the walk is demanded; and the honest sentence, no structure escapes its trade." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The synthesis plate — the whole book’s structures, priced</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Eleven rows from the array to the graph: every hot verb priced, every price witnessed — the synthesis adds nothing, it re-cites.</text>' +
    headers +
    body +
    strip1 +
    strip2 +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE ARC DRILL (solution figure) — the engineering census as a      */
/* recitation plate: nine chapter rows, each a chapter chip, its      */
/* one-line law and the flagship witnesses to name cold; the         */
/* register’s form strip and the one-sentence arc close the plate.   */
/* ------------------------------------------------------------------ */
function ds9RArcDrillSvg(): string {
  const W = 1000
  const H = 630

  const rows: { ch: string; col: string; law: string; cold: string }[] = [
    { ch: 'CH. 1', col: '#2563eb', law: 'organisation beats brute force · the contract names the verbs', cold: 'the 9-probe walk · Kiran’s 4 · the five verbs' },
    { ch: 'CH. 2', col: '#7c3aed', law: 'the array: the computed berth, the ripple the honest price', cold: 'base + 144 · the 67 shifts · 168 vs 194' },
    { ch: 'CH. 3', col: '#059669', law: 'the list: the coupling craft — no coach ever moves', cold: 'M4-M3-M2-M1 · two re-couplings · the 4-hop walk' },
    { ch: 'CH. 4', col: '#d97706', law: 'the disciplines fence the ends — O(1) by law', cold: '(7 + 1) mod 8 = 0 · top = 4 · the fares 104 and 64' },
    { ch: 'CH. 5', col: '#2563eb', law: 'the tree branches and balances — the arrival’s power revoked', cold: 'the spine 14 · the AVL height 4 · the RR rotation' },
    { ch: 'CH. 6', col: '#7c3aed', law: 'the heap serves the urgent — the extreme in one read', cold: 'the 7-swap build · 2 swaps against the 10-read scan' },
    { ch: 'CH. 7', col: '#059669', law: 'the hash finds in one probe — the load factor managed', cold: 'm = 7 · the ledgers 2.0 / 1.53 · the rehash 7 → 31' },
    { ch: 'CH. 8', col: '#d97706', law: 'the graph carries the relationships — adjacency, not order', cold: 'the handshake 22 = 2E · the levels 1 / 3 / 4 · 6 + 1' },
    { ch: 'CH. 9', col: '#1e293b', law: 'the synthesis and the doorstep — priced, censused, handed on', cold: 'the cost plate · the twelve families · the riders' },
  ]

  let body = ''
  rows.forEach((r, i) => {
    const y = 86 + i * 44
    const fill = i % 2 === 0 ? 'none' : '#e2e8f0'
    body +=
      '<rect x="16" y="' + y + '" width="968" height="38" rx="7" fill="' + fill + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="26" y="' + (y + 7) + '" width="58" height="24" rx="12" fill="' + r.col + '"/>' +
      '<text x="55" y="' + (y + 23.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + r.ch + '</text>' +
      '<text x="98" y="' + (y + 24) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + r.law + '</text>' +
      '<text x="510" y="' + (y + 24) + '" font-size="12" fill="#334155">' + r.cold + '</text>'
  })

  const headers =
    '<text x="98" y="76" font-size="12" font-weight="700" fill="#64748b">THE ONE-LINE LAW</text>' +
    '<text x="510" y="76" font-size="12" font-weight="700" fill="#64748b">NAME COLD — THE FLAGSHIP WITNESSES</text>'

  const strip1 =
    '<rect x="16" y="490" width="968" height="50" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="511" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S FORM — cover the law column, recite the arc from chapter 1, then check</text>' +
    '<text x="32" y="530" font-size="12" fill="#334155">nine chapters, one sentence each — recite, then check: the drill’s standing discipline since chapter 1</text>'

  const strip2 =
    '<rect x="16" y="548" width="968" height="66" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="32" y="570" font-size="12.5" font-weight="700" fill="#1e293b">THE ONE-SENTENCE ARC — the book in one breath</text>' +
    '<text x="32" y="590" font-size="12" fill="#334155">organisation beats brute force · the contract names the verbs · the array and the list trade · the disciplines fence the ends</text>' +
    '<text x="32" y="608" font-size="12" fill="#334155">the tree branches and balances · the heap serves the urgent · the hash finds · the graph carries — the doorstep hands each to its rider</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The arc drill plate: nine chapter rows for recitation, each with its one-line law and its flagship witnesses to name cold. Chapter one: organisation beats brute force and the contract names the verbs — the 9-probe walk, Kiran’s 4, the five verbs. Chapter two: the array’s computed berth with the ripple as the honest price — base plus 144, the 67 shifts, the dialects 168 against 194. Chapter three: the list’s coupling craft — M4-M3-M2-M1, two re-couplings, the 4-hop walk. Chapter four: the disciplines fence the ends at O of 1 by law — 7 plus 1 mod 8 equals 0, top equals 4, the fares 104 and 64. Chapter five: the tree branches and balances — the spine 14, the AVL height 4, the RR rotation. Chapter six: the heap serves the urgent — the 7-swap build, 2 swaps against the 10-read scan. Chapter seven: the hash finds in one probe — m equals 7, the ledgers 2.0 and 1.53, the rehash 7 to 31. Chapter eight: the graph carries the relationships — the handshake 22 equals 2E, the levels 1, 3 and 4, 6 merges plus 1 refused. Chapter nine: the synthesis and the doorstep — the cost plate, the twelve families, the riders. The register’s form: cover the law column, recite the arc from chapter 1, then check. The one-sentence arc closes the plate." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The arc drill — nine chapters, one sentence each, recited cold</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The engineering census as a drill plate: cover a column, recite the arc from chapter 1, then check — every witness a shipped number.</text>' +
    headers +
    body +
    strip1 +
    strip2 +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COST DRILL (solution figure) — the growth census as a         */
/* recitation plate: three price bands — the constants, the          */
/* logarithms, the linears — each with its witness chips, the         */
/* doubling ladder strip, and the register’s form strip.             */
/* ------------------------------------------------------------------ */
function ds9RCostDrillSvg(): string {
  const W = 1000
  const H = 616

  const chips = (labels: string[], x0: number, y0: number, maxW: number, color: string): string => {
    let s = ''
    let x = x0
    let y = y0
    labels.forEach((lb) => {
      const w = 16 + lb.length * 6.2
      if (x + w > x0 + maxW) {
        x = x0
        y += 30
      }
      s +=
        '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="22" rx="11" fill="#e2e8f0" stroke="' + color + '" stroke-width="1.4"/>' +
        '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 15) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + lb + '</text>'
      x += w + 10
    })
    return s
  }

  const band = (top: number, color: string, title: string, sub: string, labels: string[]): string =>
    '<rect x="16" y="' + top + '" width="968" height="122" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<rect x="16" y="' + top + '" width="7" height="122" rx="3" fill="' + color + '"/>' +
    '<text x="36" y="' + (top + 26) + '" font-size="13" font-weight="700" fill="#1e293b">' + title + '</text>' +
    '<text x="36" y="' + (top + 46) + '" font-size="12" fill="#64748b">' + sub + '</text>' +
    chips(labels, 36, top + 60, 900, color)

  const b1 = band(
    64, '#059669',
    'THE CONSTANTS — O(1), the book’s most-purchased price',
    'five structures own at least one constant verb — the price that does not move when the valley doubles',
    ['the berth read — base + 144', 'the stack’s verbs — top = 4', 'the ring’s wrap — (7 + 1) mod 8 = 0', 'the heap’s peek — Indrayani 96, one read', 'the hash’s probe — one, the lane free']
  )
  const b2 = band(
    200, '#7c3aed',
    'THE LOGARITHMS — O(log n), the second most-purchased price',
    'each doubling adds exactly one step — the price the balanced structures guarantee',
    ['the halved search — ⌈log₂ 15⌉ = 4', 'the AVL — height 4 under ≈ 5.75', 'the heap’s sift — 2 swaps', 'the rehash — 7 → 31, amortized', 'the balanced walk — at most 5 nodes']
  )
  const b3 = band(
    336, '#d97706',
    'THE LINEARS — O(n) and O(V + E), when the walk is demanded',
    'the price doubles when the input doubles — purchased when the workload demands the walk',
    ['the ripple — 67 shifts', 'the coupling walk — 4 hops', 'the waitlist scan — 10 reads', 'the graph walk — V + E = 19 touches', 'the one quadratic — the square’s V² = 64']
  )

  const ladder =
    '<rect x="16" y="472" width="968" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="494" font-size="12.5" font-weight="700" fill="#1e293b">THE DOUBLING LADDER — 60 → 6 · 120 → 7 · 240 → 8 · 480 → 9 · 960 → 10 · 1,920 → 11</text>' +
    '<text x="32" y="514" font-size="12" fill="#334155">each doubling adds exactly one probe — while the linear prices double: 67 shifts on the 72-berth coach becomes 143 on the 144-berth coach</text>' +
    '<text x="32" y="532" font-size="12" fill="#64748b">the constant does not move at all — the three classes’ doubling behaviour is the whole forecasting lesson</text>'

  const drill =
    '<rect x="16" y="548" width="968" height="52" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="32" y="570" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S FORM — cover a band, recite its witnesses cold, then check</text>' +
    '<text x="32" y="590" font-size="12" fill="#334155">the price is the class; the witness is the receipt — and the class names what happens when the valley doubles</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost drill plate: the growth census as three price bands with witness chips. The constants band: the berth read at base plus 144, the stack’s verbs at top equals 4, the ring’s wrap at 7 plus 1 mod 8 equals 0, the heap’s peek with Indrayani 96 in one read, and the hash’s one probe when the lane is free. The logarithms band: the halved search at the ceiling of log base 2 of 15 equals 4, the AVL held at height 4 under about 5.75, the heap’s 2-swap sift, the rehash 7 to 31 on the amortized line, and the balanced walk’s at most 5 nodes. The linears band: the 67-shift ripple, the 4-hop coupling walk, the 10-read waitlist scan, the graph walk at V plus E equals 19 touches, and the one deliberate quadratic, the square’s V squared equals 64 cells. The doubling ladder strip: 60 to 6, 120 to 7, 240 to 8, 480 to 9, 960 to 10 and 1,920 to 11 — each doubling adds exactly one probe while the linear prices double, 67 shifts becoming 143 on the 144-berth coach. The register’s form strip: cover a band, recite its witnesses cold, then check — the price is the class and the witness is the receipt." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The cost drill — the price census, recited cold</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Three bands, every witness a shipped number: cover a band, recite its witnesses, then check — the class names the doubling behaviour.</text>' +
    b1 +
    b2 +
    b3 +
    ladder +
    drill +
    '</svg>'
  )
}

export const blocks9Ra: Block[] = [
  { kind: 'heading', text: 'The unit, said aloud — the last chapter of the book' },

  {
    kind: 'para',
    text: 'Unit 8’s completion review ended at a signed door. The sign read: chapter 9 will fold the whole book. This unit is the other side of that door. And there is no door after it. Three content seats plus this review make four lessons. 9.1 laid the structure map with costs. 9.2 ran the craft census. 9.3 stood at the doorstep to Algorithms. And 9.R — this review — makes you recite the book until the witnesses answer before you think. Chapters 1 through 8 each built or priced structures. Chapter 9 builds nothing at all. It is the **synthesis** chapter — the one that only lays the older chapters side by side — and its law is absolute: every number it prints is a number an earlier chapter already pinned. The book’s status flips to complete at the end of this lesson. That flip is not a ceremony. It means every structure has been priced, every craft censused, and every rider named at the door. The review you are reading is therefore the book’s last lesson, and its four sections are the whole book pressed small: the concept map, the book census re-run, the craft census at book scale, and the close. Take a breath before the recital begins. You walked eight chapters to stand here, and you have earned this view.',
  },

  {
    kind: 'para',
    text: 'The world is the book’s own, whole and final: the Amba Valley Railway, in full cast, said once more because every witness below rides it. Here is the 8:05’s manifest, with fifteen bookings sorted by PNR. Harsh 45264 sits at position 8. Indrayani 45905 sits at position 9. Jayant 46546 sits at position 10. Kiran 47187 sits at position 11. The absent 46000 would land in the gap between Indrayani and Jayant. Here is the seventy-two-berth coach, where berth 37 lives at base + 144 and one insert once rippled 67 shifts. Here is the rake of coupled coaches, C1 through C5 behind the engine, that the reversal M4-M3-M2-M1 turned in four turns. Here is the fares desk, where (40 + 12) × 2 charges 104 and 40 + 12 × 2 charges 64. Here is the priority yard of ten riders, with Indrayani 96 at the root. Here is the fifteen-key roster, hashed into m = 7 lanes. And here is the maintenance map — eight stations, eleven tracks — with the monsoon flood waiting to sever four cross-zone tracks. Thirty-six shipped lessons built this cast. This review re-runs it. No number below is borrowed from anywhere. Say each number out loud once. That is how the cast settles in.',
  },

  {
    kind: 'para',
    text: 'Recite the unit’s three receipts exactly. A review that cannot name what it owes is just a summary. 9.1’s receipt is the cost plate. Nine structures sit on it — the array, the list, the stack, the queue, the BST, the AVL, the heap, the hash, the graph — each with its hot verbs priced and its own shipped witness beside the price. Then come the two prices, named honestly: the array buys its $O(1)$ berth with the 67-shift ripple, and the list buys its $O(1)$ insert with the 4-hop walk. Then the choice table — given the workload, name the structure. Then the growth census — the constant first, the logarithm second, the linear when the walk is demanded. 9.2’s receipt is the craft census: twelve trace families re-counted with their chapters of origin, from ch.1’s binary search walk to ch.8’s union ledger — plus the fresh drills law, the four-week revision ladder, and the two registers: the GATE traces as the multiple-choice face and the implementation sets as the laboratory face. 9.3’s receipt is the doorstep. The riders are named there — heapsort on the heap, Dijkstra’s frontier on the priority queue, Kruskal’s tree on the union-find, the red-black tree as the AVL’s cousin — along with the cross-shelf hand-offs and the engineering census: structure choice is the engineer’s first decision. Three receipts, three seats, one fold. Say the fold line once more. The whole unit fits in your hand.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'the synthesis law', def: 'the closing chapter’s one rule, with no exceptions — every number the chapter prints is a number an earlier chapter already pinned; the synthesis adds nothing new, it just lays the witnesses side by side' },
      { term: 'the census fold', def: 'the review’s closing arithmetic — 9 chapters, 40 lessons (36 shipped plus this chapter’s four), roughly 460,000 words — the book’s whole ledger folded into one line' },
      { term: 'the cost plate', def: 'the synthesis plate — every structure the book built, priced again verb by verb, each price backed by a witness the chapters already shipped. Read it like a menu of prices' },
      { term: 'the choice table', def: 'the table of choices — given the workload, name the structure; one row per priced structure, and every call is backed by a shipped witness' },
      { term: 'the growth census', def: 'the count of prices — the constant $O(1)$ the book bought most often, the logarithm second, the linear when the walk is demanded, and the one on-purpose quadratic at $V^2 = 64$ cells' },
      { term: 'the two prices', def: 'the honest sentence of the linear trade — the array buys its $O(1)$ berth with the 67-shift ripple; the list buys its $O(1)$ insert with the 4-hop walk; no structure escapes its trade' },
      { term: 'the trace family', def: 'a named shape of hand-work — the binary search walk, the address arithmetic, the pointer walks, the ring arithmetic, the conversions, the traversals, the BST walks, the rotations, the heapify traces, the hash censuses, the orders, the union ledger: twelve families in all, from eight chapters of origin' },
      { term: 'the fresh drills law', def: 'the review’s craft rule — the census names the family and its flagship witness; the re-walk belongs to the home chapter’s own exercises' },
      { term: 'the week plan', def: 'the four-week revision ladder — week 1 the linear structures (ch.2-4); week 2 the trees (ch.5-6); week 3 the hash and the graph (ch.7-8); week 4 the synthesis plate and the whole trace census' },
      { term: 'the two registers', def: 'the one craft, examined in two ways — the GATE traces as the multiple-choice face, the university implementation sets as the laboratory face, both riding the same census' },
      { term: 'the doorstep', def: 'the book’s far door — the Algorithms book, whose families ride these structures: heapsort, Dijkstra’s priority queue, Kruskal’s union-find, the red-black tree. Cross it, and the riding begins' },
      { term: 'the no-duplication contract', def: 'the shelf’s standing law — cross-references end at named doors (Discrete Mathematics, DBMS, Operating Systems, CS:APP); nothing is taught twice on the same shelf' },
      { term: 'the engineering census', def: 'the close’s recital — structure choice is the engineer’s first decision, and the nine-chapter arc says that choice in one sentence' },
      { term: 'the flagship witness', def: 'the one number a chapter is famous for — Kiran’s 4 probes, base + 144, M4-M3-M2-M1, (7 + 1) mod 8 = 0, the RR rotation, the 7-swap build, the 49,752-slot waste, the 6 merges + 1 refused. Every chapter owns one' },
      { term: 'the concept map', def: 'the dependency audit — nine stations from brute force to the graph, eight named edges, one exit to the doorstep; learn the edges and you can rebuild the book’s whole plot from an empty page' },
      { term: 'the census re-run', def: 'the review’s method — every flagship witness named once more on the synthesis plate, each re-derived in one step, never invented' },
      { term: 'the doubling ladder', def: 'the logarithm’s shape — 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11: each time the input doubles, exactly one more probe is added' },
      { term: 'the price census', def: 'the fold of the cost plate — the constant first, the logarithm second, the linear third; the class tells you what happens to the bill when the valley doubles' },
    ],
  },

  {
    kind: 'table',
    caption: 'The unit census — three content seats and the review, each with its flagship witnesses and its one-line law. Every number comes back in this review’s census section, re-walked in one step. Read it as a roll call.',
    head: ['Seat', 'The seat’s name', 'Its flagship witnesses', 'Its one-line law'],
    rows: [
      ['9.1', 'The Structure Map with Costs', 'the cost plate’s nine rows — berth 37 at base + 144 and the 67 shifts; the reversal M4-M3-M2-M1 against the 4-hop walk; the spine 14 against the median-first 3; the AVL height 4 under 1.44 · log₂ 16 ≈ 5.75; the 2-swap serve against the 10-read scan; one probe against the 49,752-slot waste; the handshake 22 = 2E — plus the choice table and the growth census', 'every verb priced with the chapter’s own witness — and no structure escapes its trade'],
      ['9.2', 'The Craft Census', 'the twelve trace families with their chapters of origin — the binary search walk, the address arithmetic, the pointer walks, the ring arithmetic, the expression conversions, the traversal censuses, the BST walks, the rotations, the heapify traces, the hash censuses, the BFS/DFS orders, the union ledger — plus the week plan and the two registers', 'the census names the family; the drills own the walk'],
      ['9.3', 'The Doorstep: Algorithms Rides the Structures', 'the riders named — heapsort, Dijkstra’s priority queue, Kruskal’s union-find, the red-black tree; the cross-shelf doors — Discrete Mathematics, DBMS, Operating Systems, CS:APP; the engineering census recited in one sentence', 'the structures are the track; the algorithms are the trains'],
      ['9.R', 'Unit 9 Completion Review', 'every witness above, re-run once more on the synthesis plate — plus the book’s concept map, the census fold, and the close', 'recite the book until it answers before you think — then step through the door'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table the way an auditor would: one column at a time. The seat names are the unit’s table of contents, word for word. The third column is concrete. It never says “various structures”. It says a berth at base + 144. It says a rake turned in four turns. It says a spine of 14 against a median-first 3, a serve in 2 swaps against a 10-candidate scan, a 49,752-slot waste refused, a handshake summing to 22. Every count was computed, not asserted, by the seat that owns it. The law column is the unit’s spine in four sentences. The plate prices. The census names. The doorstep hands on. The review makes it answer before you think. And look at what the fourth row does not claim. It claims no new witnesses at all. The review’s witnesses are the three seats’ witnesses. Those are the eight chapters’ witnesses. That is the chain of custody the synthesis law demands, and this lesson keeps it. That honesty is the whole review method.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit is the book’s last',
    text: 'A textbook’s closing chapter can be written two ways. One way adds one more topic at the end, like an appendix. The other way folds everything already shipped. This book chose the fold. That choice is a claim about how structures are learned. They are not nine chapters of trivia. They are one map of prices, one census of craft, and one doorstep of riders. The fold is why nothing here is new. A new number in the final lesson would prove the map incomplete. And the map is complete: 9 chapters, 40 lessons, every structure priced with its own witness. The shelf’s other books wait exactly here. The Algorithms book rides these structures into its sorting and shortest-path families. Discrete Mathematics owns the graph theory and the logarithm algebra. DBMS owns the B+ on disk. Operating Systems owns the scheduler riding the priority queue. CS:APP owns the machine’s memory view. Every cross-reference ends at a named door. The last door this book owns is the one this review closes. The fold is the book’s goodbye, said with numbers.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, said out loud',
    steps: [
      'Take 9.1 first: the cost plate, with nine structures priced verb by verb. It has three companions. The two prices: the array’s berth against its ripple, the list’s insert against its walk. The choice table: the workload names the structure. And the growth census: the constant first, the logarithm second, and the doubling ladder 60 → 6 … 1,920 → 11.',
      'So, 9.2: the craft census — twelve trace families with their chapters of origin. It runs from ch.1’s binary search walk (Kiran at 4 probes, the absent 46000’s gap) to ch.8’s union ledger (6 merges + 1 refused). It adds the fresh drills law, the four-week ladder, and the two registers. The GATE traces read the map; the implementation sets build it.',
      'Now, 9.3: the doorstep. Heapsort is the heap laid sideways. Dijkstra’s frontier is the priority queue’s min form. Kruskal’s tree is the union-find refusing the ring’s closing track. The red-black tree is the AVL’s cousin. All are cross-referenced, never duplicated, per the shelf’s no-duplication contract.',
      'Check the unit’s own arithmetic: 3 content seats + this review = 4 lessons. Add the 36 shipped lessons of chapters 1 through 8. The book’s census reads 40 lessons in 9 chapters — the fold this review closes.',
      'Hence the review’s job in one line. Re-run the book’s witnesses — the map, the census, the craft, the close — until they answer before you think. Then leave the book standing complete at the doorstep.',
    ],
    answer: 'The unit’s receipts: 9.1’s cost plate, two prices, choice table and growth census; 9.2’s twelve trace families, fresh drills law, week plan and two registers; 9.3’s riders, cross-shelf doors and engineering census; and this review’s fold — 3 + 1 = 4 lessons, 9 chapters, 40 lessons in all.',
  },

  { kind: 'heading', text: 'The concept map of the whole book — nine stations, eight named edges' },

  {
    kind: 'para',
    text: 'A review’s honest map is a **dependency audit** — a check of which idea needed which idea first — not a decoration. So fix the grammar before the drawing. A station is a concept. It is on the map for one reason only: the station before it left a door open. That door is a question the earlier idea could receive but could not answer. An edge is the door itself. It is the precise, nameable reason the next concept had to exist. The book owns nine stations — brute force, organisation, the contract, the array/list trade, the disciplines, the trees, the heap, the hash, the graph. Eight named edges join them, and the doorstep stands at the exit, where the ninth hand-off names each structure’s rider. The count is exact, and it is worth reciting: nine stations, eight named edges, one exit. And the map’s first station is humble on purpose. It is brute force, measured, not mocked — because the book’s whole arc is one comparison: a price that multiplies with the crowd against a price that barely moves. Why does one idea need another? Watch the doors.',
  },

  {
    kind: 'para',
    text: 'Name the eight edges now, before any drawing, because each name is a sentence of book history. **The sort, paid once** runs from brute force to organisation. The by-name walk spent 9 probes on Indrayani, because the roster is PNR-sorted, not name-sorted. Kiran’s PNR was found at 4. That is the line exchanged for the logarithm — at the price of the sixty-cell sort’s 360 probe-units. **The verbs named** runs from organisation to the contract. A halved walk is not yet a structure. It becomes one only when the five verbs — access, search, insert, delete, length — say what any structure must answer. **The verbs embodied** runs from the contract to the array/list trade. The verbs need bodies, and the two bodies pay opposite prices for the same verbs. The array gives one computed fetch but a 67-shift ripple. The list gives one redirect but a 4-hop walk. **The ends fenced** runs from the trade to the disciplines. When the verbs are fenced to one end or two, the $O(1)$ is bought by law, not luck — the stack’s top = 4, the ring’s (7 + 1) mod 8 = 0, the fares 104 and 64. **The order branched** runs from the disciplines to the trees. The fair line cannot serve by priority, and the sorted question wants its halves kept standing between searches — the spine 14 against the median-first 3. **The extreme served** runs from the trees to the heap. Keep only the maximum, and the serve is one read plus 2 swaps against the waitlist’s 10-read scan. **The address compressed** runs from the heap to the hash. Equality in one probe, the key range refused — one probe against the 49,752-slot direct-address waste. **The relation carried** runs from the hash to the graph. Keys without relation could not answer who is joined to whom — the handshake 22 = 2E, the walks at V + E, the flood’s 6 merges + 1 refused. Eight edges, eight sentences — and the book’s plot rebuilds from them alone. Cover the names and try it. The plot still rebuilds.',
  },

  {
    kind: 'figure',
    caption: 'Here is the whole book as one picture. The concept map of the whole book, drawn as the valley’s own line: nine stations read downward — brute force measured (the 9-probe walk, Omkar’s 15, the Mela’s 1,200), organisation (Kiran at 4 probes, ⌈log₂ 15⌉ = 4, the ladder), the contract (the five verbs), the array/list trade (base + 144 against the 67-shift ripple, the reversal M4-M3-M2-M1), the disciplines (the ring’s (7 + 1) mod 8 = 0, the fares 104 and 64), the trees (the spine 14 against the median-first 3, the AVL height 4, the RR rotation, the 16 nulls), the heap (the 7-swap build, the serve in one read), the hash (one probe against the 49,752-slot waste, the ledgers 2.0 / 1.53) and the graph (the handshake 22 = 2E, the levels 1 / 3 / 4, the flood’s 6 merges + 1 refused) — joined by the eight named edges: the sort paid once, the verbs named, the verbs embodied, the ends fenced, the order branched, the extreme served, the address compressed, the relation carried. One exit arrow leaves the graph’s station for the doorstep — heapsort, Dijkstra’s queue, Kruskal’s union-find, the red-black tree.',
    svg: ds9RBookMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. Notice how each edge is a question the previous station could not answer. The sort, paid once is visible in the first two stations’ witnesses. The same fifteen-row roster pays 9 by name and 4 by PNR. The whole difference is the sortedness of the column asked. The verbs named is visible in the third station’s inventory: access, search, insert, delete, length. Chapter 1 drew those five verbs out of its own walks, and every later structure signed them. The verbs embodied is visible in the fourth station’s two readings: base + 144 against the 67-shift ripple on the slab; one redirect against the 4-hop walk on the rake. Same verbs, two price lists. The ends fenced is visible in the fifth station’s arithmetic: (7 + 1) mod 8 = 0, and the fares 104 and 64 — disciplines that are their own speeds. The order branched is visible in the sixth station’s contrast: the spine 14 against the median-first 3, and the AVL revoking the arrival’s power at height 4. The extreme served, the address compressed and the relation carried are visible in the last three stations’ witnesses: one read plus 2 swaps against the 10-read scan; one probe against the 49,752-slot waste; the handshake 22 = 2E and the flood’s 6 merges + 1 refused. And the exit is visible in the question the graph leaves open: what rides these structures? The Algorithms book’s families — named at the doorstep, never duplicated here. Every arrow is a promise the next chapter kept.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the book as nine unrelated chapters',
    text: 'The standing misreading of a finished book is to file its chapters as nine separate topics — “the complexity chapter, the array chapter, the list chapter” — and then reach for the right file by memory. The map refuses the filing cabinet. This is one arc, and each station is meaningless without the one before it. A binary search you cannot trace back to the sort is a trick. The 4 probes exist only because the column was paid for at 360 probe-units. An array you cannot trace back to the contract is just a slab of cells. The ripple is the price of the very same contiguity that makes base + 144 computable. A heap you cannot trace back to the disciplines is a partly sorted array. Its 2-swap serve is the priority the waitlist’s 10-read scan was scanning for. And a union-find you cannot trace back to the graph’s cycle is a party trick. The refused ring track is the flood’s own arithmetic. The register’s synthesis questions are built the other way round: given the workload, produce the structure, the price and the witness. Each answer traces back along these eight edges. Drop a rung, and the ladder above it is decoration. Keep the ladder whole. The book reads better that way.',
  },

  {
    kind: 'table',
    caption: 'The edges of the book’s concept map — the eight named edges and the exit. Each row carries the exact hand-off and the number that rides it. Every number is a shipped chapter’s own. Trace each row with a finger. The book rebuilds.',
    head: ['The edge', 'Runs', 'The exact hand-off', 'The number that rides it'],
    rows: [
      ['the sort, paid once', 'brute force → organisation', 'the unsorted column walks; the sorted column halves — organisation is bought with one sort, and one promise keeps it', '9 probes against 4 · the sixty-cell sort at 360 probe-units'],
      ['the verbs named', 'organisation → the contract', 'the halving becomes a specification: five verbs every structure must answer, no matter who builds it', 'access · search · insert · delete · length'],
      ['the verbs embodied', 'the contract → the array/list trade', 'the verbs need bodies, and the two bodies pay opposite prices for the same verbs', 'base + 144 against the 67 shifts · one redirect against the 4-hop walk'],
      ['the ends fenced', 'the array/list trade → the disciplines', 'the trade’s lesson — choose the price — becomes law when the verbs are fenced to the ends', 'top = 4 · (7 + 1) mod 8 = 0 · the fares 104 and 64'],
      ['the order branched', 'the disciplines → the trees', 'the fair line cannot serve by priority; the sorted question wants its halves standing between searches', 'the spine 14 against the median-first 3 · the AVL height 4 · the RR rotation'],
      ['the extreme served', 'the trees → the heap', 'the tree keeps the whole order; the serve line needs only the maximum — the partial order at the root', 'one read + 2 swaps against 4.2’s 10-candidate scan · the 7-swap build'],
      ['the address compressed', 'the heap → the hash', 'the extreme found, the equality question remains — the key compressed into a lane, the key range refused', 'one probe against the 49,752-slot waste · the ledgers 2.0 / 1.53 · the rehash 7 → 31'],
      ['the relation carried', 'the hash → the graph', 'the hash keeps keys without relation; the relationship question needs adjacency — two storages, two walks, one answer craft', 'the handshake 22 = 2E · the walks at V + E = 19 touches · 6 merges + 1 refused'],
      ['the exit — the doorstep', 'the graph → the Algorithms book', 'every structure priced, every craft censused — each handed to its rider at a named door, never duplicated', 'heapsort · Dijkstra’s queue · Kruskal’s union-find · the red-black tree'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Ride the map — the whole book’s hand-offs in numbers',
    steps: [
      'Take the first crossing, the sort paid once. The by-name walk reads positions 1 through 9 for Indrayani — the roster is PNR-sorted, and names did not inherit the order. The PNR walk reads 8, 12, 10, 11 for Kiran — $\\lceil \\log_2 15 \\rceil = 4$, because $2^3 = 8 < 15 \\le 16 = 2^4$. And the absent 46000 pays the same four before landing in the gap between 45905 and 46546.',
      'So, cross the verbs embodied. The contract’s five verbs take their two bodies. The array answers access in one computed fetch — base + 4 × 36 = base + 144 — and charges insert 67 shifts at berth 5 (72 − 5, and 71 at the head). The list answers insert in one redirect and two writes, and charges access the 4-hop walk to C5, one hop per coupling.',
      'Now, cross the order branched and the extreme served together. The fifteen keys grafted sorted degenerate to the spine of 14 — Kiran found at probe 11. The median-first build stands at height 3 and finds him at probe 4. And when only the maximum matters, the heap keeps it at the root: Indrayani 96 served in one read, the re-seat done in 2 swaps, against the waitlist’s 10 reads a serve.',
      'Check the last two crossings. The address compressed: one probe when the lane is free, against the direct-address counterfactual of 49,752 cells for 15 passengers. And the relation carried: the maintenance map’s degree census summing 22 = 2 × 11, with the walks touching 8 heads and 22 entries once each — V + E = 19.',
      'Hence the exit in one line. Nine stations crossed, and every hand-off carries a number the book already pinned. At the doorstep each structure meets its rider: the heap to heapsort, the priority queue to Dijkstra, the union-find to Kruskal, the balanced tree’s cousin to the exam register.',
    ],
    answer: 'The ride in one line: 9 against 4 (the sort) → the five verbs (the contract) → base + 144 against 67 shifts, one redirect against 4 hops (the trade) → (7 + 1) mod 8 = 0 and the fares 104 / 64 (the disciplines) → the spine 14 against the median-first 3, height 4 under ≈ 5.75 (the trees) → one read + 2 swaps against 10 reads (the heap) → one probe against 49,752 slots (the hash) → 22 = 2E and 6 merges + 1 refused (the graph) → the doorstep, the riders named.',
  },
]

/* Seat 9.R — “Unit 9 Completion Review”. Part B: the MIDDLE third —
   THE BOOK CENSUS RE-UN (pin R02): every flagship witness from ch.1’s
   9-probe by-name walk to ch.8’s union ledger named once more on the
   synthesis plate — chapter by chapter, re-derived in one step each
   (the berth 144, the 67 shifts, the reversal M4-M3-M2-M1, the ring
   (7 + 1) mod 8 = 0, the fares 104 / 64, the spine 14 against the
   median-first 3, Kiran 11 against 4, the AVL height 4 under the
   1.44 bound, the RR rotation, the 7-swap build, the 49,752-slot
   waste, the ledgers 2.0 / 1.53, the handshake 22 = 2E, the flood’s
   6 merges + 1 refused) — then the synthesis plate figure
   ds9RFinalPlateSvg(), the price census read off it, the flagship
   witness census table, Illustrations 3 and 4, the two standing
   formulas, and the trade theorem. */

export const blocks9Rb: Block[] = [
  { kind: 'heading', text: 'The book census re-run — every flagship witness, once more' },

  {
    kind: 'para',
    text: 'A completion review owes the book one service no other lesson can perform: the **census re-run**. That means every flagship witness is named once more, in the book’s own order, each with a one-step re-derivation. The quick re-derivation proves the number was computed, not memorised. The method is the synthesis law stated as a procedure. Take the chapter. Take its witness. Re-derive the number in a single step. Move on. No re-walk. No new drills. No invented numbers. The walks belong to the home chapters, and the drills belong to their exercises. What follows is the whole book on one plate of prose: eight chapters of witnesses, then the synthesis chapter’s own three receipts, each witness carrying the number that made it famous. Read it as the auditor’s column. If any line fails to answer before you think, that line’s home lesson is the one to reopen. The review has no other purpose than to find those lines before the examination does. Slow is fine here. Cold is the goal.',
  },

  {
    kind: 'para',
    text: '**Chapter 1, re-run: the measurement and the promise.** The by-name walk first. Indrayani sits ninth on the PNR-sorted roster, so a name scan that cannot halve reads positions 1 through 9 — 9 probes. Omkar at position 15 costs the whole roster, and an absent name costs it too, because only the roster’s end can say no. The scale census: the Diwali Special’s sixty passengers pay 60 at worst and 30.5 on the average success, while the Mela’s 1,200 pay 1,200 — and the sorted answer to the same crowds pays 6 and 11, the doubling ladder’s rungs 60 → 6 … 1,920 → 11. The halved walk itself: Kiran 47187 found at positions 8, 12, 10, 11 — four probes, $\\lceil \\log_2 15 \\rceil = 4$, because $2^3 = 8 < 15 \\le 16 = 2^4$ — and the absent 46000 paying the same four before its verdict lands in the gap between Indrayani 45905 and Jayant 46546. The organisation was paid for once: the sixty-cell sort cost 360 probe-units, the borrowed $O(n \\log n)$ scale. And the chapter’s quiet second gift was the contract — the five verbs, access, search, insert, delete and length, drawn out of the walks chapter 1 itself had already performed. That was the first station. The measurement still stands.',
  },

  {
    kind: 'para',
    text: '**Chapters 2 and 3, re-run: the two bodies.** The array’s read is one computed fetch — berth 37 rides at base + 4 × 36 = base + 144, one multiply, one add, one fetch, whichever berth the desk names. The grid dialects priced the same arithmetic twice: berth (3, 25) lands at element offset 168 row-major against 194 column-major, a 26-element disagreement. The array’s insert is the ripple. Seating a booking at berth 5 re-seats berths 6 through 72 — that is 72 − 5 = 67 shifts — and the head’s bill is 72 − 1 = 71. The list answers with the signs reversed. Its head insert is one redirect of the engine’s pointer and one write into the new car: two writes, no coach moves. An insert at a known node costs two re-couplings, against the array’s 67 shifts. The list’s access is the walk: C5 from the engine crosses the couplings C1 → C2 → C3 → C4 → C5 — 4 hops, one per coupling — and the tenth coach would cost nine. And the list’s flagship performance was the reversal M4-M3-M2-M1: four turns of the couplings, no coach moving a metre, the pointer craft that chapter 8 would re-hire for the adjacency chains. Two bodies, one contract — the trade in one line.',
  },

  {
    kind: 'para',
    text: '**Chapters 4 and 5, re-run: the fences and the branches.** The stack’s ledger is short. Top = 4 after four pushes; two pops land top = 2. Every verb is $O(1)$, because every verb touches the one open end. And the fares witness made the discipline earn its keep twice: (40 + 12) × 2 charges 104 while 40 + 12 × 2 charges 64 — the precedence the postfix forms 40 12 + 2 × and 40 12 2 × + read honestly. The queue ring wraps: (7 + 1) mod 8 = 0, slot 7 handing on to slot 0, every cell reused forever. And the false-full trap (7 riders, one free slot, front = 2, rear = 1) is the honesty that a rider counter must fence. Then the trees. The 12-node zone tree with its 11 edges carried the traversal censuses — pre, post and level. The BST’s price is the arrival’s: the sorted fifteen degenerate to the spine of 14, while the median-first build (45264 at the root, then the middles of the quarters) stands at the perfect height 3, $15 = 2^4 - 1$. Kiran 47187 is found at probe 11 on the spine and probe 4 on the balanced tree, walking 45264 → 47828 → 46546 → 47187. The AVL revoked the arrival’s power: the same sorted fifteen held at height 4, under $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above $h + 1 = 5$ nodes — the repair witnessed by the RR rotation 41207-43952-46546, one left rotation at 41207 promoting 43952, three pointer writes. The delete’s successor swap seated Indrayani 45905. The threaded tree recycled the 16 nulls — $2n - (n - 1) = n + 1 = 16$ — into successor hops. And the B-family read 3 nodes at a million bookings, the fan-out $100^3 = 1{,}000{,}000$ flattening the tree for the disk it serves. The fences, then the branches: the book’s middle, recited.',
  },

  {
    kind: 'para',
    text: '**Chapters 6 and 7, re-run: the yard and the lanes.** The heap’s build witness is the 7-swap ledger. BUILD-HEAP on the ten keys lands [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. Its serve witness is the staged comparison. Indrayani 96 leaves in one read at the root. Jayant 26 is promoted and re-seated in exactly 2 swaps, walking 2 of the height’s 3 levels — while lesson 4.2’s waitlist had scanned all 10 candidates: 10 reads, every serve. The insert rides the same law upward: Kiran 91’s arrival cost 2 swaps of sift-up, riding 11 → 5 → 2. The hash’s census begins with the waste it refused. The roster’s top key is 49751, so key-as-index addressing would demand 49,752 cells to seat 15 passengers — 49,737 standing empty forever. The chapter hashed into m = 7 lanes instead, three chains of three at the deepest, tolerating the over-full load factor $\\alpha = 15/7 \\approx 2.14$ that chaining survives. The probe ledgers priced the disciplines. Linear probing paid 30 probes over 15 keys, the average exactly 2.0, riding the primary cluster of 6 consecutive occupied cells with Omkar’s 5 the top bill. Double hashing paid 23 probes, the average 1.53. And the growth answer was the rehash: 7 → 31 slots, the load factor falling to $15/31 \\approx 0.48$, under the bound $1/(1 - \\alpha) \\approx 1.94$, on the amortized line that keeps the insert constant overall. One read at the root, one probe in the lane: the two fastest serves in the book.',
  },

  {
    kind: 'para',
    text: '**Chapter 8, re-run: the map and the flood.** The maintenance map is 8 stations joined by 11 tracks. Its degree census — Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — sums to 22 = 2 × 11. Every track is counted at both its ends, and the ring of five stands as the cycle the tree law n − 1 forbids. The storages: the matrix’s 64 cells carry 22 non-zero (the symmetric pairs) and 42 zero, with the diagonal empty — against the list’s 22 entries riding the tracks, Ambavane’s [Bhorgiri, Cheladi, Fagane] first. The walks: breadth-first from Ambavane visits Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan, with the frontier census 1 / 3 / 4 — the whole network within two hops. Depth-first dives Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. Both are $O(V + E)$: 19 touches on the lists. And the flood: the monsoon severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — 7 survivors. Over the survivors the union-find runs 6 merging unions, the component count falling 8 → 2, and refuses the seventh offer, Ambavane–Fagane — the ring’s closing track, both ends already connected. The after-state: two components. The East pair [Dhamane, Ekveera] is isolated, and the six-station West+North is still one — each query priced at the near-constant $\\alpha(n)$. Two storages, two walks, one map — and the flood could not break the census.',
  },

  {
    kind: 'para',
    text: '**Chapter 9’s own receipts, re-run in one breath.** 9.1 priced the nine structures on the cost plate and named the two prices honestly — no structure escapes its trade. The choice table answered “given the workload, name the structure”. The growth census counted the purchases: constant first, logarithm second. 9.2 censused the twelve trace families with their chapters of origin and scheduled them on the four-week ladder — week 1 the linear structures, week 2 the trees, week 3 the hash and the graph, week 4 the whole map at once — with the two registers riding the same census: the GATE traces as recognition under a clock, the implementation sets as construction at a bench. 9.3 named the doorstep. Heapsort is the heap laid sideways. Dijkstra’s shortest path rides the priority queue’s min form. Kruskal’s minimum spanning tree rides the union-find — the refused ring track its standing picture. The red-black tree stands past the AVL as the balanced family’s industrial name. And the cross-shelf doors re-cited: Discrete Mathematics owns the graph theory and the logarithm algebra; DBMS owns the B+ on disk; Operating Systems owns the scheduler riding the priority queue; CS:APP owns the machine’s memory view. That is the whole book, recited — and the plate below is the same recitation, drawn. With that, the recitation is done.',
  },

  {
    kind: 'figure',
    caption: 'Here is the price list of the whole book. The synthesis plate — the whole book’s structures priced: eleven rows from the array (read O(1) at base + 144, insert the 67-shift ripple, 71 at the head, the dialects 168 vs 194) through the list (the reversal M4-M3-M2-M1, the two re-couplings, the 4-hop walk), the stack (top = 4, the fares 104 and 64), the queue ring ((7 + 1) mod 8 = 0, the false-full trap front 2 rear 1), the BST (the spine 14 against the median-first 3, Kiran 11 hops against 4 probes), the AVL (height 4 under ≈ 5.75, the RR rotation in 3 writes), the threaded tree (the 16 nulls recycled, the successor one hop, inorder with no stack), the B-family (3 node reads at a million bookings, the fan-out 100³), the heap (the 7-swap build, Jayant 26 in 2 swaps, Kiran 91 in two), the hash (one probe against the 49,752-slot waste, the ledgers 2.0 / 1.53, the rehash 7 → 31) to the graph (the edge test O(1) on the square at V² = 64, the walks O(V + E) on the lists, the handshake 22 = 2E, 6 merges + 1 refused) — closed by the price census strip and the honest sentence strip.',
    svg: ds9RFinalPlateSvg(),
  },

  {
    kind: 'para',
    text: 'Read the plate column by column, and the book’s growth story counts itself. The find-or-peek column is where the constants live. The berth read, the stack’s peek, the ring’s dequeue, the heap’s root read, the hash’s probe — five rows answer in one step, and the discipline rows own nothing else. The same column is where the logarithm lives twice: the AVL’s guaranteed $O(\\log n)$ and, one row up, the BST’s $O(h)$ that becomes logarithmic only when the arrival is kind. The insert column carries the honest prices: the array’s ripple, the list’s redirect, the trees’ grafts, the heap’s sift, the hash’s amortized seat. And the witness column is the book’s own signature — every price stamped with the number that proved it. Now count the purchases, and the census reads: the constant first, purchased five times or more; the logarithm second, purchased by the halved search, the balanced trees, the sift and the rehash; the linear third, purchased when the workload demands the walk — the ripple, the coupling walk, the candidate scan, the V + E traversal; and one deliberate quadratic, the adjacency square’s $V^2 = 64$ cells, bought for the one-read edge test and priced honestly as waste on a sparse map. Glance down the columns, and the book prices itself.',
  },

  {
    kind: 'para',
    text: 'The plate’s two oldest rows still carry the whole book’s central sentence, now at full scale. The array buys its $O(1)$ berth with the 67-shift ripple — contiguity is the gift and the price at once. The list buys its $O(1)$ insert with the 4-hop walk — the pointers that make the insert free are the pointers that forbid the stride. But the sentence did not stop at chapter 3. Every later row paid it again in its own currency. The stack and the ring escaped the trade only by shrinking it: they fenced their verbs to the ends, so the $O(1)$ is bought by law. The BST paid the arrival for its halving. The AVL paid three pointer writes per repair to revoke the arrival’s power. The heap paid the partial order — most of the order’s information deliberately discarded — for its one-read serve. The hash paid the load factor’s honesty and the rehash’s amortized walk for its one-probe average. The graph paid the two-dial arithmetic, V and E, for the relationship question no single-key structure could receive. The book’s final sentence on price is therefore not “choose the best structure” — no such row exists. It is “name the workload first, then read its row.” That is the engineer’s whole trick, learned over nine chapters.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. One roster, every price — the fifteen keys, final audit',
    steps: [
      'Take the fifteen-key register. The book has priced it in more chapters than any other witness. Now walk its prices end to end: the same keys, every growth class.',
      'So, the linear purchase. Grafted sorted into a plain BST, the fifteen become the spine of 14, and Kiran’s search reads 11 ranks — the arrival’s power priced in hops. The absent 46000 would pay 10 on the same spine, and the by-name walk on the underlying roster paid 9 for Indrayani.',
      'Now, the logarithmic purchases. The median-first build stands at height 3 — the perfect shape $15 = 2^4 - 1$ — and answers Kiran in 4 probes, walking 45264 → 47828 → 46546 → 47187. The AVL build holds the sorted arrival at height 4 under $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above 5 nodes. And the threaded build recycles the same tree’s 16 nulls into successor hops.',
      'Check the average-priced purchase. The same fifteen keys hashed into m = 7 lanes answer in one probe when the lane is free — the ledgers averaging 2.0 under linear probing against 1.53 under double hashing. That is the constant bought on average, and managed by the rehash, 7 → 31.',
      'Hence the audit’s verdict: one roster purchased the linear (9, 11), the logarithmic (4, at most 5), the amortized constant and the load-factor-managed probe — the book’s entire price list, paid by fifteen keys and witnessed line by line.',
    ],
    answer: 'One register, every price: the spine’s 11 hops and the by-name walk’s 9 (linear); the balanced tree’s 4 probes and the AVL’s at-most-5 nodes (logarithmic, the latter guaranteed under ≈ 5.75); the hash’s one probe on a free lane with the ledgers 2.0 / 1.53 (constant on average); and the 49,752-slot counterfactual pricing what the compression spared.',
  },

  {
    kind: 'table',
    caption: 'The flagship witness census — one flagship per chapter, with the number that made it famous and the lesson that pinned it. The census is the book’s table of contents, written in numbers. Say one flagship a night, and the book stays warm.',
    head: ['Chapter', 'The flagship witness', 'The number that made it famous'],
    rows: [
      ['ch.1 — the measurement and the promise', 'the by-name walk against the halved walk', '9 probes against 4 · ⌈log₂ 15⌉ = 4 · the absent 46000’s gap between 45905 and 46546 · the ladder 60 → 6 … 1,920 → 11'],
      ['ch.2 — the array', 'the computed berth against the ripple', 'berth 37 at base + 4 × 36 = base + 144 · the 67 shifts (72 − 5) · 71 at the head · the dialects 168 vs 194'],
      ['ch.3 — the linked list', 'the reversal and the walk', 'M4-M3-M2-M1 — four turns, no coach moves · two re-couplings at a known node · the 4-hop walk to C5'],
      ['ch.4 — the disciplines', 'the ring and the fares', '(7 + 1) mod 8 = 0 · the false-full trap: 7 riders, front = 2, rear = 1 · the fares 104 and 64'],
      ['ch.5 — the trees', 'the spine against the balanced build', 'the spine 14 against the median-first 3 · Kiran 11 against 4 · the AVL height 4 under 1.44 · log₂ 16 ≈ 5.75 · the RR rotation 41207-43952-46546 · the 16 nulls · 3 node reads at a million'],
      ['ch.6 — the heap', 'the 2-swap serve against the 10-read scan', 'the 7-swap build landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] · Indrayani 96 in one read · Jayant 26 in 2 swaps · Kiran 91 riding 11 → 5 → 2'],
      ['ch.7 — the hash table', 'the one probe against the waste', 'one probe · the 49,752-slot direct-address waste (49,737 empty) · the ledgers 2.0 / 1.53 · the rehash 7 → 31, α from 2.14 to 0.48'],
      ['ch.8 — the graph', 'the handshake and the flood', '22 = 2E on 8 stations and 11 tracks · the matrix 64 / 22 / 42 · the levels 1 / 3 / 4 · 6 merges + 1 refused · 2 components at α(n)'],
      ['ch.9 — the synthesis', 'the plate, the census, the doorstep', 'the nine-structure cost plate · the twelve trace families · the riders named: heapsort, Dijkstra’s queue, Kruskal’s union-find, the red-black tree'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 4. The two prices, re-run at book scale',
    steps: [
      'Take the parcel desk’s two days one last time, because the whole book grew out of them. The lookup day: the desk asks for berth 37, and the array answers in one computed fetch — base + 4 × 36 = base + 144. The same question on the rake is the 4-hop walk to C5, one hop per coupling, with no arithmetic to shorten it.',
      'So, the arrival day. A new booking lands at the front. The list answers with one redirect and one write — no coach moves. The same arrival on the slab is the ripple: 67 shifts at berth 5 and 71 at the head, each shift a record read and written one berth along.',
      'Now, extend the sentence down the plate. The stack and the ring escaped the trade by fencing it — their verbs touch only the ends, so the law itself pays. The trees converted the trade’s arrival risk into a bounded bill — three pointer writes per rotation. The heap narrowed the trade to one extreme — the partial order discards most of the order and keeps the serve. The hash managed the trade statistically — the load factor watched, the rehash charged to the amortized line. The graph split the trade across two dials — V and E, storage against walk.',
      'Check that no row dodged: every structure on the plate pays for its signature verb in another verb of the same row — the gift and the price are one property, seen from two ends.',
      'Hence the engineer’s standing procedure, the book’s last practical lesson. Name the workload first — its hot verb, its arrival pattern, its size dial or dials. Then read the row whose expensive verb the workload will never run.',
    ],
    answer: 'The two prices at book scale: 1 fetch against 4 hops on the lookup day, 1 redirect against 67 shifts on the arrival day — and every later row pays the same law in its own currency: the fence (the disciplines), the rotation (the AVL), the partial order (the heap), the load factor (the hash), the two dials (the graph).',
  },

  {
    kind: 'formula',
    name: 'The AVL height bound — the guarantee, re-cited',
    latex: 'h \\le 1.44 \\cdot \\log_2(n + 2)',
    note: 'The balanced tree’s guaranteed logarithmic price. At the sorted fifteen, the bound reads 1.44 · log₂ 16 ≈ 5.75, and the shipped build lands at height 4 — no search above h + 1 = 5 nodes. That is the arrival’s power revoked, for the price of three pointer writes per repair. Hold the bound in your head. No shipped build ever broke it.',
  },

  {
    kind: 'formula',
    name: 'The handshake law — the graph’s census engine, re-cited',
    latex: '\\sum_{v \\in V} \\deg(v) = 2E',
    note: 'Every track contributes two stubs, so the degrees must sum to twice the edge count: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11 on the maintenance map. It is the fastest self-check in the register — and the even-sum corollary is its standing trap-catcher. Say the sum aloud once. It always lands even.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'No structure escapes its trade — the book’s standing law',
    text: 'The law the cost plate printed row by row, stated once at book scale: every structure buys its signature verb by paying in another verb of the same structure. The array buys the $O(1)$ berth with the $O(n)$ ripple — 67 shifts witnessed. The list buys the $O(1)$ insert with the $O(n)$ walk — 4 hops witnessed. The disciplines buy their $O(1)$ by renouncing verbs — one end or two, no middle. The BST buys its halving with the arrival’s power — the spine of 14 witnessed. The AVL converts that price to constant repairs — three pointer writes witnessed. The heap buys its $O(1)$ peek with the $O(\\log n)$ sift — 2 swaps witnessed. The hash buys its one-probe average with the load factor’s honesty and the rehash’s amortized walk — 7 → 31 witnessed. The graph buys its $V + E$ walks with the chain’s degree — or its $O(1)$ edge test with $V^2 = 64$ cells. So the engineer’s first decision is never “which structure is best”. It is always “which price will this workload actually pay?” Ask the price question first. The structure answers second.',
  },
]

/* Seat 9.R — “Unit 9 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS AT BOOK SCALE (pin B01-B03: the twelve trace
   families re-cited with their origins; the fresh drills law; the two
   registers; the four-week ladder as a table; the CENSUS-FOLD
   algorithm), THE CLOSE (pin R04 + C03: the engineering census in
   one sentence; the riders and the cross-shelf doors re-cited; the
   census fold — 9 chapters, 40 lessons, ~460,000 words — and the
   book’s status flips to complete; Illustration 5), the quiz (pinned
   key [4, 0, 0, 1, 3]) and THE FINAL REVIEW CENSUS — thirteen
   questions across L1/L2/L3 spanning all three content seats and the
   whole book’s arc, every solution a worked chain of 4+ connective-
   led steps, with the solution builders ds9RArcDrillSvg() and
   ds9RCostDrillSvg() defined in part A and called here. */

export const blocks9Rc: Block[] = [
  { kind: 'heading', text: 'The craft census at book scale — the families and the week plan' },

  {
    kind: 'para',
    text: 'The book census re-priced the structures. The craft census re-names the hand-work that runs them. And at book scale the census is startlingly short. Twelve trace families. Eight chapters of origin. One railway. That is the entire craft the book drilled, from the first halving walk of chapter 1 to the union ledger of chapter 8. The review’s job, per the fresh drills law, is the census — not the re-walk. Name each family. Pin its chapter of origin. Recite its flagship witness cold. Then point at the home chapter’s exercises, which own the walk itself. A reader who can run the twelve families can run any question the register asks. The register’s questions are just the families with the names changed — a truth the GATE syllabus labels hide and the implementation sets honour. Twelve families. That is all the hand-work there is.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'the binary search walk (ch.1) — Kiran 47187 at 4 probes, windows 15 → 7 → 3 → 1; the absence proof: the absent 46000’s gap between Indrayani 45905 and Jayant 46546.',
      'the address arithmetic (ch.2) — berth 37 at base + 144; the grid dialects 168 vs 194, a 26-element disagreement; the ripple’s 67 shifts (72 − 5).',
      'the pointer walks (ch.3) — the reversal M4-M3-M2-M1, four turns and no coach moves; the insert’s two re-couplings at a known node against the array’s 67 shifts; the 4-hop access walk.',
      'the ring arithmetic (ch.4) — the wrap (7 + 1) mod 8 = 0; the false-full trap: 7 riders, one free slot, front = 2, rear = 1.',
      'the expression conversions (ch.4) — the fares 104 and 64; the postfix forms 40 12 + 2 × and 40 12 2 × +; the shunting yard that reads precedence with a stack.',
      'the traversal censuses (ch.5) — pre, post and level on the 12-node zone tree with its 11 edges; every node twice, every edge once.',
      'the BST walks (ch.5) — the insert, the search, the delete with the successor swap: Indrayani 45905 takes the seat.',
      'the rotations (ch.5) — the RR witness 41207 → 43952 → 46546, one left rotation and three pointer writes; the four cases of the rebalance.',
      'the heapify traces (ch.6) — the 7-swap build landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]; Kiran 91 riding 11 → 5 → 2 in two swaps of sift-up; the extract landing, Jayant 26 re-seated in 2 swaps.',
      'the hash censuses (ch.7) — the m = 7 lanes, three chains of three at the deepest; the waste: 49,752 slots; the rehash 7 → 31; the probe ledgers 2.0 against 1.53.',
      'the BFS / DFS orders (ch.8) — the frontier census 1 + 3 + 4 = 8; the deepest-first dive through the eight-station corridor.',
      'the union ledger (ch.8) — 6 merges + 1 refused, the component count 8 → 2; find before merge, and the refusal certifies the cycle.',
    ],
  },

  {
    kind: 'para',
    text: 'The fresh drills law holds at book scale exactly as it held at chapter scale. The census names the family. The re-walk stays with the home chapter’s exercises. What the review adds is the schedule — the four-week revision ladder, which owns the families in the book’s dependency order — and the two examinations that will ask them. The GATE traces are the multiple-choice face: recognition under a clock, five options, the family recognised by its signature move. The university implementation sets are the laboratory face: construction at a bench — the ring built and fenced, the rebalance coded, the flood run. Both ride the same census: twelve families, every number a shipped witness. Neither face invents a number the other has not pinned. And the register’s standing synthesis question sits above them both: given the workload, name the structure. That is the choice table of 9.1 printed as an examination family — the book’s whole map pressed into one question form. Two faces, one census. No number is invented on either side.',
  },

  {
    kind: 'table',
    caption: 'The week plan — the four-week revision ladder, re-cited at the book’s close. Each week is one pass, two drills, one re-pricing; week 4 runs the whole map at once. One week at a time.',
    head: ['Week', 'The ground', 'The families re-censused', 'Name cold'],
    rows: [
      ['week 1', 'the linear structures · ch.2-4, opened by ch.1’s search walk', 'the binary search walk · the address arithmetic · the pointer walks · the ring arithmetic · the expression conversions', 'berth 37 at base + 144 · M4-M3-M2-M1 · (7 + 1) mod 8 = 0 · the fares 104 and 64'],
      ['week 2', 'the trees · ch.5-6', 'the traversal censuses · the BST walks · the rotations · the heapify traces', 'the successor swap 45905 · the RR rotation 41207-43952-46546 · the 7-swap build · Kiran 91 riding 11 → 5 → 2'],
      ['week 3', 'the hash and the graph · ch.7-8', 'the hash censuses with the probe ledgers · the BFS/DFS orders · the union ledger', 'm = 7 · the ledgers 2.0 vs 1.53 · the levels 1 + 3 + 4 = 8 · 6 merges + 1 refused'],
      ['week 4', 'the synthesis · ch.9', 'the structure map with costs · the craft census · the doorstep', 'the choice table · the doubling ladder 60 → 6 … 1,920 → 11 · the two registers · the riders named'],
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, at book scale',
    text: 'Four forms dominate the synthesis questions, and all four are folds. The choice question — “given this workload, name the structure” — is answered from the choice table: the hot verb names the row. The price question — “what does this verb cost, and what is the receipt?” — is answered from the plate: 4 probes, 2 swaps, 67 shifts, one probe, each with its witness. The trace question — “what is the next move of this walk?” — is answered from the families: name the mid, wrap the index, take the successor, find before merge. And the door-step question — “which structure does algorithm X ride?” — is the register’s quietest and most reliable member. Heapsort rides the heap; Dijkstra the priority queue; Kruskal the union-find; the red-black the balanced family. Practise the censuses, and the families will keep themselves. Meet all four forms, and the register holds no surprises.',
  },

  {
    kind: 'algorithm',
    title: 'CENSUS-FOLD — the review’s register, run over the whole book',
    lines: [
      { code: 'for each station of the map, from brute force to the graph:', note: 'nine stations, in the book’s own order' },
      { code: '  name the structure and its home chapter', note: 'the array is ch.2’s, the heap ch.6’s, the graph ch.8’s' },
      { code: '  recite its flagship witness cold, with the number', note: 'base + 144 · M4-M3-M2-M1 · the 7-swap build · 22 = 2E' },
      { code: '  price its hot verbs against the synthesis plate', note: 'the constant, the logarithm, the linear — each with its receipt' },
      { code: '  name the trace family the drills trained', note: 'twelve families, eight chapters of origin' },
      { code: '  name the rider waiting at the doorstep', note: 'heapsort · Dijkstra’s queue · Kruskal’s union-find · the red-black' },
      { code: 'close the book: status ← complete', note: 'the census fold — 9 chapters, 40 lessons, every witness named once more' },
    ],
    note: 'The fold is the review itself, written as a drill: recite, price, name, check — and the last line is the only state change the synthesis chapter is allowed to make.',
  },

  { kind: 'heading', text: 'The close — the doorstep stands open' },

  {
    kind: 'para',
    text: 'The engineering census deserves the book’s next-to-last paragraph, because it is the sentence the nine chapters were building all along. Structure choice is the engineer’s first decision. Before any algorithm is written, before any line is coded, the question “what should hold this data?” has already set the price of every verb to follow. And the book’s arc is that decision’s family tree, recited in one breath: organisation beats brute force, the contract names the verbs, the array and the list trade their prices, the disciplines fence the ends, the tree branches and balances, the heap serves the urgent, the hash finds in one probe, the graph carries the relationships — and the doorstep hands each to its rider. Every clause is a chapter. Every chapter is a clause. And the sentence’s grammar never once needed a number the book had not already pinned. Say the sentence once more, slowly. The book is that sentence.',
  },

  {
    kind: 'para',
    text: 'The riders, named one last time at the door. Heapsort is the heap laid sideways — the sift re-hired as a sort, the array’s own cells wearing the yard’s law. Dijkstra’s shortest path rides the priority queue — the heap’s min form serving the frontier, the lesson the yard taught at one end, now pointed at a graph’s weights. Kruskal’s minimum spanning tree rides the union-find — every refused union is a cycle the spanning tree declines to buy, and this book’s refused ring track, Ambavane–Fagane, is its standing picture. The red-black tree stands past the AVL as the balanced family’s industrial name — the cousin in the exam register. And the cross-shelf doors, re-cited, because every cross-reference the book made ends at a named one: Discrete Mathematics owns the graph theory and the logarithm algebra; Database Management Systems owns the B+ on disk; Operating Systems owns the scheduler that rides the priority queue; CS:APP owns the machine’s memory view. Named forward, never duplicated — the shelf’s no-duplication contract, kept to the last line. The door is named. The riders are mounted.',
  },

  {
    kind: 'derivation',
    title: 'The census fold, computed once',
    statement: 'The book’s closing arithmetic: the census fold that flips the book’s status to complete — computed from the shipped chapters and this chapter alone.',
    steps: [
      { label: 'The chapters', formula: '8 + 1 = 9', explanation: 'Eight chapters shipped: the foundations, the linear structures, the disciplines, the trees, the heap, the hash, the graph. This chapter, the synthesis, is the ninth.' },
      { label: 'The lessons', formula: '36 + 4 = 40', explanation: 'The shipped chapters carry 36 lessons. The synthesis chapter adds its four: three content seats and this review. The book’s census reads 40 lessons.' },
      { label: 'The words', formula: '\\approx 460{,}000', explanation: 'The ledger the shelf kept across the nine chapters reads roughly 460,000 words. The long-form bar held to the end — roughly eleven and a half thousand words a lesson on average.' },
      { label: 'The witnesses', formula: '36 + 3', explanation: 'Every shipped lesson pinned its own witnesses, and this chapter added none — it re-ran them: the berth’s 144, the 67 shifts, the reversal, the wrap, the fares, the spine, the rotation, the build, the probe, the handshake, the flood.' },
    ],
    result: 'The census fold: 9 chapters, 40 lessons (36 shipped + this chapter’s four), roughly 460,000 words — and with every witness named once more, the book’s status flips to complete. The doorstep stands open.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The fold, walked once more',
    steps: [
      'Take the census fold’s four lines and walk them as a recital: nine chapters — the measurement and the promise, the two bodies, the fences, the branches, the yard, the lanes, the map, and the synthesis.',
      'So, the lessons: 36 shipped — from the 9-probe by-name walk of lesson 1.1 to the flood’s 6 merges + 1 refused of 8.4 — plus this chapter’s four: the cost plate, the craft census, the doorstep, and this review. Forty in all.',
      'Now, the witnesses, once more and finally: 9 against 4 · base + 144 · the 67 shifts · M4-M3-M2-M1 · (7 + 1) mod 8 = 0 · the fares 104 and 64 · the spine 14 against the median-first 3 · the AVL height 4 · the RR rotation · the 7-swap build · one probe against 49,752 slots · 2.0 against 1.53 · 22 = 2E · 6 merges + 1 refused.',
      'Check the exit: every structure priced, every craft censused, every rider named — heapsort, Dijkstra’s queue, Kruskal’s union-find, the red-black — and every cross-reference ending at a named door.',
      'Hence the last line of the fold: the book’s status flips to complete, and the doorstep stands open — Algorithms rides these structures into its families.',
    ],
    answer: 'The fold in one line: 9 chapters, 40 lessons (36 + 4), roughly 460,000 words, every witness named once more — the status flips to complete, and the doorstep stands open.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the book leaves behind',
    text: 'A finished book leaves its reader three things. They are the same three this review has been running. First, a map — nine stations, eight named edges — that turns nine chapters of detail into one dependency audit you can rebuild from an empty page. Second, a census — the plate and its witnesses — that prices every verb with a number the book computed rather than asserted, from base + 144 to the 6 merges and 1 refusal. Third, a door — the doorstep — where the structures meet their riders and the shelf’s other books take over: the Algorithms families, the graph theory, the disk, the scheduler, the machine’s memory. The numbers will fade. The map, the census habit and the door will not. And a reader who can name the workload, read the row and recite the witness is equipped for every register this shelf owns. That was the whole design, and the fold is its proof. Take the three with you. They do not need the book to work.',
  },

  {
    kind: 'para',
    text: 'That is the book, complete. A valley railway that measured brute force honestly. It bought organisation at 360 probe-units. It embodied a contract in two trading bodies. It fenced the ends until the speed was law. It branched and balanced the order. It served the urgent from one root. It compressed the address into one probe. It carried the relationships across eight stations. And then it folded the whole ledger onto one plate, so you could read it at a glance. The review’s last act is below. Five questions, to check yourself against. Thirteen drills — the final review census — to take cold. The doorstep stands open. Go prove you can name what rides through it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The book’s concept map, recited cold. Name the nine stations in their order. Name the eight named edges that join them. And say where the doorstep stands.',
        options: [
          'The contract → brute force → organisation → the array/list trade → the disciplines → the trees → the heap → the hash → the graph, joined by eight edges — the map begins from the verbs every structure must answer.',
          'Ten stations joined by nine named edges: brute force, organisation, the contract, the array/list trade, the disciplines, the trees, the heap, the hash, the graph and the doorstep — the doorstep being the tenth station, joined by the ninth edge.',
          'Seven stations: organisation, the contract, the array/list trade, the trees, the heap, the hash and the graph — brute force is not a station because it is not a structure, and the disciplines fold inside the trade.',
          'Brute force → organisation → the contract → the array/list trade → the disciplines → the trees → the heap → the hash → the graph — but the edges between them are unnamed on this map: the stations are recorded, and the hand-offs are left to the reader to invent.',
          'Brute force → organisation → the contract → the array/list trade → the disciplines → the trees → the heap → the hash → the graph, joined by the eight named edges — the sort paid once, the verbs named, the verbs embodied, the ends fenced, the order branched, the extreme served, the address compressed, the relation carried — with the doorstep standing at the exit, where the ninth hand-off names each structure’s rider.',
        ],
        answer: 4,
        explain:
          'Option 4 is the map this review drew. Nine stations, in the book’s dependency order. The eight named edges join them. And the doorstep stands at the exit — drawn as the arrow leaving the graph’s station, not a station itself. Option 0 scrambles the first three stations. The contract cannot open the map, because the five verbs exist only after the walks of chapters 1 performed them — brute force is the measured start. Option 1 miscounts by promoting the exit to a station. The doorstep is where the ninth hand-off points: the door out of the map, exactly as chapter 9’s synthesis was the exit of unit 8’s map rather than a member of it. Option 2 drops two stations. Brute force is a station precisely because the book’s arc is the comparison between the 9-probe walk and the 4-probe halving. And the disciplines earned their own station when the stack and the ring bought O(1) by law. Option 3 keeps the stations and erases the edges. The map’s whole point is that each edge is a named door — the question the previous station could not answer. A map of stations without edges is a table of contents, not a dependency audit.',
      },
      {
        q: 'The book census on one roster. The fifteen-key register has been priced in more chapters than any other witness. Recite the ledger.',
        options: [
          'The by-name walk paid 9 for Indrayani and 15 for Omkar; the sorted graft built the spine of 14 and Kiran paid 11 hops; the median-first build stood at height 3 and Kiran paid 4 probes, walking 45264 → 47828 → 46546 → 47187; the AVL held the sorted arrival at height 4, no search above 5 nodes; and the hash’s ledgers averaged 2.0 linear against 1.53 double — one roster, every growth class the book purchased.',
          'The by-name walk paid 4 for Indrayani because the roster is sorted; the median-first graft degenerated to the spine of 14; the AVL held the sorted arrival at height 3; and the hash’s ledgers averaged 1.53 linear against 2.0 double.',
          'The by-name walk paid 9, the sorted spine stands at height 3, Kiran pays 4 hops on it, the AVL holds the same arrival at height 14, and the hash averages one probe always — the ledgers never differed by discipline.',
          'The by-name walk paid 15 for Indrayani and 9 for Omkar; the spine and the balanced build both stand at height 14; Kiran pays 11 on both; and the hash’s ledgers average 2.0 under double hashing against 1.53 under linear probing.',
          'The by-name walk paid 9; the spine of 14 costs Kiran 15 hops; the median-first build stands at height 4; the AVL is bounded only on average at 2.14; and the hash’s rehash runs 31 → 7 when the table shrinks.',
        ],
        answer: 0,
        explain:
          'Option 0 is the ledger the book pinned, chapter by chapter. The name column did not inherit the PNR order, so Indrayani at position 9 costs 9 probes, and Omkar at 15 costs the roster. The sorted graft degenerates to the spine of height n − 1 = 14, with Kiran found at probe 11. The median-first build (45264 at the root) stands at the perfect height 3 and finds Kiran at probe 4, walking 45264 → 47828 → 46546 → 47187. The AVL holds the same sorted arrival at height 4 under 1.44 · log₂ 16 ≈ 5.75, no search above h + 1 = 5. And the probe ledgers read 2.0 linear against 1.53 double. Option 1 inverts nearly every witness. The roster is PNR-sorted, not name-sorted, so the by-name walk cannot halve. The median-first build is the balanced one. The AVL’s shipped height is 4. And linear probing owns the 2.0 average — double hashing the 1.53. Option 2 hands the spine the balanced height and the AVL the degenerate one — the exact reversal of chapter 5’s central lesson — and erases the ledgers’ difference, which was the whole point of pricing two disciplines. Option 3 swaps Indrayani’s and Omkar’s positions, makes the spine a halving structure, and hands double hashing the cluster-riding 2.0 — linear probing’s own bill. Option 4 miscounts spine searches as 15, lifts the median-first build to the AVL’s height, recites the chaining load factor 2.14 as an AVL bound, and runs the rehash backwards — the table grew 7 → 31 and never shrank.',
      },
      {
        q: 'The craft census, cold. How many trace families does the book own, and which chapters built them?',
        options: [
          'Twelve families across eight chapters of origin — the binary search walk (ch.1), the address arithmetic (ch.2), the pointer walks (ch.3), the ring arithmetic and the expression conversions (ch.4), the traversal censuses, the BST walks and the rotations (ch.5), the heapify traces (ch.6), the hash censuses with the probe ledgers (ch.7), and the BFS/DFS orders with the union ledger (ch.8).',
          'Ten families, one per shipped chapter except the synthesis — the census counts only chapters that built structures, so chapter 1’s search walk and chapter 9’s fold are left out.',
          'Twelve families, but re-assigned: the ring arithmetic is ch.5’s, the rotations are ch.4’s, the heapify traces are ch.7’s, and the union ledger is ch.6’s — the families follow the week plan’s order, not the chapters’.',
          'Eight families, one per chapter — the search walk, the address arithmetic, the pointer walks, the ring arithmetic, the traversals, the rotations, the hash censuses and the union ledger.',
          'Fourteen families across eight chapters — the twelve the census names plus the choice table and the growth census, which the synthesis chapter contributes as its own families.',
        ],
        answer: 0,
        explain:
          'Option 0 is the census 9.2 shipped and this review re-ran: twelve families, eight chapters of origin, every family carrying its flagship witness — from Kiran at 4 probes and the absent 46000’s gap to the 6 merges + 1 refused. Option 1 undercounts and mis-states the rule. Chapter 1 owns the founding family, the binary search walk — the whole ladder of revision opens with it. And the synthesis chapter contributes no new families, which is the point of the fold. Option 2 scrambles the origins. The ring arithmetic is chapter 4’s discipline; the rotations are chapter 5’s repair craft; the heapify traces are chapter 6’s yard; the union ledger is chapter 8’s flood. The origins are pinned by the home chapters, not by the week plan’s convenience. Option 3 undercounts by merging chapter 4’s two families into one and chapter 5’s three into one, and dropping chapter 7’s probe ledgers entirely. The census counts twelve because the conversions and the ring arithmetic are different crafts — as are the traversals, the walks and the rotations. A family is a shape of hand-work, not a chapter. Option 4 counts the synthesis chapter’s two plates as families. But the choice table and the growth census are folds of structures and prices, not shapes of hand-work — the fresh drills law keeps the re-walk home and the census honest.',
      },
      {
        q: 'The doorstep family — the register’s quietest and most reliable member. Name the structure each rider rides.',
        options: [
          'Heapsort rides the array’s ripple, Dijkstra’s frontier rides the queue ring, Kruskal’s tree rides the adjacency matrix, and the red-black tree is the B-family’s cousin in the exam register.',
          'Heapsort rides the heap — the sift re-hired as a sort; Dijkstra’s shortest path rides the priority queue — the heap’s min form serving the frontier; Kruskal’s minimum spanning tree rides the union-find — the refused ring track its standing picture; and the red-black tree is the AVL’s cousin in the exam register — the balanced family’s industrial name.',
          'Heapsort rides the BST — the successor swap re-hired as a sort; Dijkstra rides the threaded tree; Kruskal rides the hash table’s chaining; and the red-black tree is the AVL’s industrial rival on the disk.',
          'Heapsort rides the union-find; Dijkstra’s frontier rides the stack — depth-first’s discipline; Kruskal rides the priority queue’s max form; and the red-black tree stands before the AVL as the balanced family’s ancestor.',
          'Heapsort rides the linked list — the reversal M4-M3-M2-M1 re-hired as a sort; Dijkstra rides the array’s computed berth; Kruskal rides the queue ring’s wrap; and the red-black tree is the heap’s cousin.',
        ],
        answer: 1,
        explain:
          'Option 1 is the doorstep 9.3 named. Heapsort is the heap laid sideways — the partial order re-hired as a full sort. Dijkstra’s shortest path needs the frontier served most-promising-first, which is the priority queue, the heap’s min form. Kruskal’s minimum spanning tree grows a forest by weight and refuses any edge that would close a cycle — exactly the union-find’s FIND-before-UNION, with this book’s refused Ambavane–Fagane ring track as the standing picture. And the red-black tree stands past the AVL as the balanced family’s industrial, exam-register name. Option 0 hands every rider the wrong mount. The ripple is the array’s insert price, not a sort’s engine. The queue ring is fair order, not priority — Dijkstra needs most-promising-first. Kruskal’s is a question of connectivity, not adjacency storage, and the matrix prices an edge test rather than answering it. The red-black is the AVL’s cousin, not the B-family’s. Option 2 mis-hires a search-tree craft for a sorting job, hands Dijkstra a successor structure he never asked for, and lends Kruskal the hash’s chaining — which keeps neither order nor components. Option 3 swaps the graph riders wholesale. The union-find answers connectivity for Kruskal, not heapsort. Dijkstra’s frontier is served by priority, not by the stack’s depth discipline. And the red-black descends from the same balanced idea as the AVL — it is the cousin after, not the ancestor before. Option 4 recites the linear chapters’ witnesses as if they were sorting and pathfinding engines. None of the reversal, the berth or the wrap sorts anything or serves a frontier.',
      },
      {
        q: 'The close, recited cold. What does the census fold read, and what happens at it?',
        options: [
          'Eight chapters, thirty-six lessons, and the ninth chapter left unwritten — the fold is the promise of a synthesis, not its delivery.',
          'Nine chapters and forty lessons, but the arc ends at the graph: the doorstep is a later book’s business, and no rider is named on this side of it.',
          'The fold counts nine chapters, forty lessons and roughly 46,000 words — a slim volume whose lessons average under a thousand words apiece.',
          'Nine chapters, forty lessons — thirty-six shipped plus this chapter’s four — roughly 460,000 words; the book’s status flips to complete, and at the doorstep every structure is handed to its rider: organisation beat brute force, the contract named the verbs, the array and the list traded, the disciplines fenced the ends, the trees branched and balanced, the heap served the urgent, the hash found in one probe, the graph carried the relationships — and Algorithms rides them into its families.',
          'The fold is the last exercise set: thirteen drills, three levels, and the book’s status depends on the score — complete only if every drill answers before you think.',
        ],
        answer: 3,
        explain:
          'Option 3 is the fold this review computed: 9 chapters, 40 lessons (36 shipped + 4), roughly 460,000 words — about eleven and a half thousand a lesson. The status flip is the only state change the synthesis chapter is allowed, and the one-sentence arc is recited as the hand-off. Option 0 denies the chapter you have just read. The synthesis is written, its four lessons are this unit, and the fold is delivered here. Option 1 stops the arc at the graph and leaves the doorstep unnamed. But the doorstep is this chapter’s third seat, and the riders (heapsort, Dijkstra’s queue, Kruskal’s union-find, the red-black) are named precisely so the arc ends at a door rather than a wall. Option 2 misplaces a zero: 46,000 words would make this a pamphlet, and the shelf’s ledger reads roughly 460,000 — the long-form bar the whole book kept. Option 4 confuses the census with an examination. The fold is a count of chapters, lessons and words, not a score. The drills are practice for the register, and the book’s completeness was earned by its shipped chapters, not by any reader’s score.',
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
            q: 'R1 (the map). The concept map, cold. Recite the nine stations in their order. Name the eight edges that join them. Give the number that rides each edge.',
            solution: [
              'Take the book’s line in order: brute force → organisation → the contract → the array/list trade → the disciplines → the trees → the heap → the hash → the graph — nine stations, with the doorstep standing at the exit.',
              'So, the first three edges. The sort, paid once: the by-name walk’s 9 probes against Kiran’s 4 on the sorted column, bought at the sixty-cell sort’s 360 probe-units. The verbs named: the five verbs — access, search, insert, delete and length. The verbs embodied: the two bodies paying opposite prices for the same verbs.',
              'Now, the middle edges. The ends fenced: top = 4, the ring’s (7 + 1) mod 8 = 0, the fares 104 and 64. The order branched: the spine 14 against the median-first 3, the AVL holding height 4 under $1.44 \\cdot \\log_2 16 \\approx 5.75$. The extreme served: one read at the root plus 2 swaps, against 4.2’s 10-candidate scan.',
              'Check the last two edges. The address compressed: one probe against the 49,752-slot direct-address waste, the ledgers 2.0 and 1.53, the rehash 7 → 31. The relation carried: the handshake 22 = 2E on 8 stations and 11 tracks, the walks at V + E = 19 touches, the flood’s 6 merges + 1 refused.',
              'Hence the exit: the doorstep, where every structure is handed to its rider. Heapsort on the heap. Dijkstra’s frontier on the priority queue. Kruskal’s tree on the union-find. The red-black as the AVL’s cousin. Named forward, never duplicated.',
            ],
            answer: 'Nine stations — brute force, organisation, the contract, the array/list trade, the disciplines, the trees, the heap, the hash, the graph — joined by: the sort paid once (9 vs 4, 360 probe-units), the verbs named (the five verbs), the verbs embodied (base + 144 vs the 67 shifts; one redirect vs the 4-hop walk), the ends fenced ((7 + 1) mod 8 = 0; the fares 104 and 64), the order branched (14 vs 3; height 4), the extreme served (one read + 2 swaps vs 10 reads), the address compressed (one probe vs 49,752 slots), the relation carried (22 = 2E; V + E; 6 + 1).',
          },
          {
            q: 'R2 (ch.1). The oldest witnesses, cold. Price the three walks of chapter 1’s census: Indrayani by name, Kiran by PNR, and the absent 46000. Then scale them to the festival and the Mela.',
            solution: [
              'Take the roster: fifteen bookings sorted by PNR — Harsh 45264 at position 8, Indrayani 45905 at position 9, Jayant 46546 at position 10, Kiran 47187 at position 11 — and the name column, which did not inherit the order.',
              'So, the by-name walk. Indrayani sits ninth, and a scan that cannot halve reads positions 1 through 9 — 9 probes. Omkar at position 15 costs the whole roster, and an absent name also costs 15, because only the roster’s end can say no.',
              'Now, the PNR walks. Kiran 47187 is found at positions 8, 12, 10, 11 — four probes, $\\lceil \\log_2 15 \\rceil = 4$, because $2^3 = 8 < 15 \\le 16 = 2^4$. And the absent 46000 pays the same four before its verdict lands in the gap between Indrayani 45905 and Jayant 46546.',
              'Check the scale census. The Diwali Special’s sixty passengers pay 60 at worst and 30.5 on the average success, but 6 sorted. The Mela’s 1,200 pay 1,200 against 11. And the doubling ladder runs 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — each doubling adding exactly one probe.',
              'Hence the first station’s lesson: organisation converts a price that multiplies with the crowd into a price that barely moves — and the sort was paid once, at 360 probe-units on the sixty-cell roster.',
            ],
            answer: 'Indrayani 9 by name, Omkar 15, absent 15; Kiran 4 by PNR (8, 12, 10, 11), the absent 46000 4 in the gap 45905–46546; ⌈log₂ 15⌉ = 4. The scale: 60 / 30.5 / 6 on the Diwali, 1,200 / 11 on the Mela — the ladder 60 → 6 … 1,920 → 11, the sort at 360 probe-units.',
          },
          {
            q: 'R3 (ch.2-3). The two prices, cold. Price the array’s read and insert, then the list’s insert and access, with every shipped witness.',
            solution: [
              'Take the array’s read. Berth 37 on the seventy-two-berth coach rides at base + 4 × 36 = base + 144 — one multiply, one add, one fetch, whichever berth the desk names. The same arithmetic priced the grid dialects: berth (3, 25) at element offset 168 row-major against 194 column-major — a 26-element disagreement.',
              'So, the array’s insert. Seating a booking at berth 5 re-seats berths 6 through 72 — that is 72 − 5 = 67 shifts, each a record read and written one berth along. And the head’s bill is 72 − 1 = 71.',
              'Now, the list’s insert. A new car at the head costs one redirect of the engine’s pointer and one write into the new car — two writes, no coach moves. An insert at a known node costs two re-couplings, against the array’s 67 shifts.',
              'Check the list’s access. C5 from the engine crosses the couplings C1 → C2 → C3 → C4 → C5 — 4 hops, one per coupling, and the tenth coach would cost nine. And the list’s flagship turn was the reversal M4-M3-M2-M1: four turns of the couplings, with no coach moving a metre.',
              'Hence the honest sentence: the array buys its $O(1)$ berth with the 67-shift ripple; the list buys its $O(1)$ insert with the 4-hop walk — no structure escapes its trade.',
            ],
            answer: 'The array: read O(1) at base + 144 (dialects 168 vs 194); insert 67 shifts at berth 5, 71 at the head. The list: head insert one redirect, two writes; insert at a known node two re-couplings; access 4 hops to C5; the reversal M4-M3-M2-M1 in four turns.',
          },
          {
            q: 'R4 (ch.4). The disciplines, cold. Recite the stack’s ledger, the fares witness, and the ring’s two witnesses.',
            solution: [
              'Take the stack’s ledger. Top = 4 after four pushes, and two pops land top = 2. Every verb is $O(1)$, because every verb touches the one open end only.',
              'So, the fares. (40 + 12) × 2 charges 104, while 40 + 12 × 2 charges 64. That is the precedence the desk must read, written honestly in the postfix forms 40 12 + 2 × and 40 12 2 × +, and converted by the shunting yard with operators waiting on a stack.',
              'Now, the ring. (7 + 1) mod 8 = 0: slot 7 hands on to slot 0, the index wrapped by arithmetic, every cell reused forever — enqueue and dequeue both $O(1)$.',
              'Check the false-full trap: 7 riders, one free slot, front = 2, rear = 1. The count alone cannot tell full from empty, so the fence is a rider counter, not a cell census.',
              'Hence the disciplines’ law. The verbs restricted to the ends buy $O(1)$ by law, not luck — and the book re-hired both: DFS’s depth rides the stack, BFS’s frontier rides the ring.',
            ],
            answer: 'The stack: top = 4, two pops to top = 2. The fares: 104 against 64, the postfix forms 40 12 + 2 × and 40 12 2 × +. The ring: (7 + 1) mod 8 = 0; the false-full trap — 7 riders, one free slot, front 2, rear 1.',
          },
          {
            q: 'R5 (ch.8). The handshake and the flood, cold. Recite the degree census, the two storages, the flood’s ledger and the after-state.',
            solution: [
              'Take the census: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — summing to $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 \\times 11$, every track counted at both its ends.',
              'So, the storages. The matrix’s 64 cells carry 22 non-zero (the symmetric pairs, $2 \\times 11$) and 42 zero, with the diagonal empty — no self-tracks. Against that, the list’s 22 entries ride the tracks, Ambavane’s [Bhorgiri, Cheladi, Fagane] first.',
              'Now, the flood: the monsoon severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — all four cross-zone — leaving 7 survivors.',
              'Check the union ledger over the survivors. 6 merging unions, the component count falling 8 → 2, and 1 refused — Ambavane–Fagane, the ring’s closing track, FIND reading one root because both ends already belong to the West+North set.',
              'Hence the after-state: two components. The East pair [Dhamane, Ekveera] is isolated, and the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] is still one. The parcels reach Ambavane from the west and never from the east — each query priced at the near-constant $\\alpha(n)$.',
            ],
            answer: 'The census 3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 = 22 = 2E; the matrix 64 / 22 / 42 with an empty diagonal against the list’s 22 entries; the flood severs 4, leaving 7; the ledger: 6 merges (8 → 2) + 1 refused (Ambavane–Fagane); the after-state — the East pair isolated, the West+North six one component, at α(n).',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R6 (ch.5). The trees, cold. One roster of fifteen keys, three builds — then the rotation, the threads and the archive.',
            solution: [
              'Take the spine: the sorted fifteen grafted key by key, always descending the right link, degenerate to height $n - 1 = 14$ — a linked list wearing a tree’s clothes — with Kiran 47187 found at probe 11 and the absent 46000 refused at probe 10.',
              'So, the median-first build: 45264 at the root, then the middles of the quarters — height 3, the perfect shape $15 = 2^4 - 1 = 1 + 2 + 4 + 8$ — and Kiran found at probe 4, walking 45264 → 47828 → 46546 → 47187.',
              'Now, the AVL. The same sorted arrival is held at height 4, under the bound $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above $h + 1 = 5$ nodes. The repair is witnessed by the RR case 41207-43952-46546: one left rotation at 41207 promoting 43952, three pointer writes, height 1, every balance factor 0.',
              'Check the rest of the chapter. The delete’s successor swap seated Indrayani 45905. The threaded tree recycled the 16 nulls — $2n - (n - 1) = n + 1 = 16$ — into successor hops, inorder $O(n)$ with no stack. And the B-family read 3 nodes at 1,000,000 bookings, the fan-out $100^3 = 1{,}000{,}000$ flattening the tree for the disk.',
              'Hence the chapter’s sentence: the tree branches and balances — the shape rides the arrival (14 or 3 on the same keys) until the AVL revokes the arrival’s power at height 4.',
            ],
            answer: 'The spine 14 (Kiran 11, the absent 10) against the median-first 3 (Kiran 4: 45264 → 47828 → 46546 → 47187); the AVL height 4 under ≈ 5.75, the RR rotation 41207-43952-46546 in 3 writes; the successor swap 45905; the 16 nulls recycled; the B-family’s 3 reads at a million (100³).',
          },
          {
            q: 'R7 (ch.6). The heap ledger, cold. Recite the build, the serve and the insert — then the scan the heap was built to beat.',
            solution: [
              'Take the build: BUILD-HEAP on the ten-key yard ran 7 swaps in all, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8] — the shape built from the bottom up, every parent at least as urgent as its children.',
              'So, the serve: Indrayani 96 departs in one read at the root — the peek’s price, $O(1)$ — and Jayant 26, promoted from the last leaf, is re-seated in exactly 2 swaps, walking 2 of the height’s 3 levels.',
              'Now, the insert: Kiran 91’s arrival cost 2 swaps of sift-up, riding 11 → 5 → 2 — the same law in the other direction, the height walked, never the crowd.',
              'Check the comparison the chapter staged: lesson 4.2’s waitlist served its most urgent rider by scanning all 10 candidates — 10 reads, every serve — while the heap reads one cell and spends 2 swaps: $O(\\log n)$ against $O(n)$, witnessed as 2 against 10.',
              'Hence the heap’s sentence: the extreme served — the shape is the invariant, the sift polices it, and the serve is one read plus the height’s walk.',
            ],
            answer: 'The build: 7 swaps landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]. The serve: Indrayani 96 in one read, Jayant 26 re-seated in 2 swaps. The insert: Kiran 91 riding 11 → 5 → 2 in two swaps. The comparison: 2 swaps against the waitlist’s 10 reads a serve.',
          },
          {
            q: 'R8 (ch.7). The hash ledgers, cold. Recite the lanes, the waste refused, the two probe ledgers and the rehash.',
            solution: [
              'Take the lanes: the fifteen-key register hashed into m = 7 lanes — three chains of three at the deepest — an over-full load factor $\\alpha = 15/7 \\approx 2.14$ that chaining survives precisely because the chain never needs to probe.',
              'So, the waste refused: the roster’s top key is 49751, so key-as-index addressing would demand cells 0 through 49751 — 49,752 cells to seat 15 passengers, 49,737 standing empty forever; the hash compresses the key and pays 7 lanes instead.',
              'Now, the ledgers: linear probing paid 30 probes over 15 keys — the average exactly 2.0, riding the primary cluster of 6 consecutive occupied cells, with Omkar’s 5 the top bill — while double hashing paid 23 probes, the average 1.53, the second hash breaking the cluster.',
              'Check the rehash: 7 → 31 slots — the load factor falling from $\\approx 2.14$ to $15/31 \\approx 0.48$, under the bound $1/(1 - \\alpha) \\approx 1.94$ — an $O(n)$ walk charged across the inserts that demanded it, a constant per insert on the amortized line.',
              'Hence the hash’s sentence: equality in one probe on a free lane — the average a ledger, not a law; membership is the whole promise, and the load factor is the manager.',
            ],
            answer: 'm = 7 with chains of three at α ≈ 2.14; the 49,752-slot direct-address waste (49,737 empty) refused; the ledgers 2.0 (the 6-cluster, Omkar’s 5) against 1.53; the rehash 7 → 31, α to 15/31 ≈ 0.48 under 1/(1 − α) ≈ 1.94.',
          },
          {
            q: 'R9 (9.1). The choice table, cold. Five workloads arrive at the valley’s desks. Name the structure each hires, with the witness that justifies the call.',
            solution: [
              'Take the parcel desk that knows its peak and serves by position all day: the array — berth 37 answered at base + 144, one computed fetch, with the ripple 67 accepted as the honest price of a hot read column.',
              'So, the arrivals yard whose growth is unbounded and always lands at the head: the list — one coupling redirect and one write, no coach moves, with the 4-hop access accepted as the price of the pointer craft.',
              'Now, the desk that must serve the most urgent rider first: the heap — the root read once (Indrayani 96 served in a single read) and the re-seat in 2 swaps, against the waitlist’s 10-candidate scan. And when the arrival is adversarial, the AVL — the sorted fifteen held at height 4 under the 1.44 bound.',
              'Check the reservation desk asking by key at scale, equality only: the hash — one probe when the lane is free, the load factor watched, the rehash 7 → 31 on the amortized line, and no order promised at all.',
              'Hence the relationship question — who is joined to whom, and how many hops: the graph — the walks at V + E = 19 touches on the lists, the edge test one cell read on the square, and the components answered by the union-find in $\\alpha(n)$.',
            ],
            answer: 'The hot-read desk: the array (base + 144, the ripple 67). The head arrivals: the list (one redirect, the 4-hop price). The urgent serve: the heap (one read + 2 swaps against 10 reads); adversarial arrival: the AVL (height 4 under ≈ 5.75). The by-key lookup: the hash (one probe, the rehash 7 → 31). The relationship question: the graph (V + E = 19; the edge test O(1) on the square; components at α(n)).',
          },
          {
            q: 'R10 (9.2). The trace-family census, cold. Name the twelve families in the week plan’s order, each with its chapter of origin and its flagship witness.',
            solution: [
              'Take week 1’s families: the binary search walk (ch.1 — Kiran 47187 at 4 probes, the absent 46000’s gap between 45905 and 46546); the address arithmetic (ch.2 — berth 37 at base + 144, the dialects 168 vs 194); the pointer walks (ch.3 — the reversal M4-M3-M2-M1); the ring arithmetic (ch.4 — (7 + 1) mod 8 = 0); the expression conversions (ch.4 — the fares 104 and 64, the shunting yard).',
              'So, week 2’s families: the traversal censuses (ch.5 — pre, post and level on the 12-node zone tree with its 11 edges); the BST walks (ch.5 — the delete’s successor swap, Indrayani 45905 taking the seat); the rotations (ch.5 — the RR witness 41207-43952-46546, the four cases); the heapify traces (ch.6 — the 7-swap build, Kiran 91 riding 11 → 5 → 2).',
              'Now, week 3’s families: the hash censuses (ch.7 — m = 7, the ledgers 2.0 vs 1.53); the BFS/DFS orders (ch.8 — the frontier census 1 + 3 + 4 = 8, the deepest-first dive); the union ledger (ch.8 — 6 merges + 1 refused, the count 8 → 2).',
              'Check the fresh drills law: the census names the family and points at the drill; the re-walk stays with the home chapter’s exercises — twelve families, eight chapters of origin, one railway.',
              'Hence week 4’s fold: the whole map at once — the cost plate of 9.1, the craft census of 9.2, the doorstep of 9.3 — the ladder’s last rung, which this review has just run.',
            ],
            answer: 'The twelve: the binary search walk (1), the address arithmetic (2), the pointer walks (3), the ring arithmetic (4), the expression conversions (4), the traversal censuses (5), the BST walks (5), the rotations (5), the heapify traces (6), the hash censuses (7), the BFS/DFS orders (8), the union ledger (8) — flagship witnesses from Kiran’s 4 probes to the 6 merges + 1 refused.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R11 (9.1). The price census, cold. Count the book’s purchases by class: the constants, the logarithms, the linears. Give the witnesses that pin each, and read the doubling ladder.',
            solution: [
              'Take the constants: the berth read (base + 144, one multiply, one add, one fetch), the stack’s verbs (top = 4), the ring’s wrap ((7 + 1) mod 8 = 0), the heap’s peek (Indrayani 96 in one read), the hash’s probe (one, the lane free) — five structures owning at least one constant verb, the price that does not move when the valley doubles.',
              'So, the logarithms: the halved search’s $\\lceil \\log_2 15 \\rceil = 4$ — the absent 46000 paying the same four; the AVL’s height 4 under $1.44 \\cdot \\log_2 16 \\approx 5.75$, no search above 5 nodes; the heap’s 2-swap sift walking the height; the rehash’s 7 → 31 on the amortized line.',
              'Now, the linears: the ripple (67 shifts at berth 5, 71 at the head), the coupling walk (4 hops to C5), the waitlist scan (10 reads a serve), the graph walk (V + E = 19 touches) — and the one deliberate quadratic: the adjacency square’s $V^2 = 64$ cells, bought for the one-read edge test.',
              'Check the ladder: 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11 — each doubling adds exactly one probe, while the linear prices double with the input: 67 shifts on the 72-berth coach becomes 143 on the 144-berth coach, and the 4-hop walk becomes 8.',
              'Hence the census as a forecasting tool. The constant does not move. The logarithm buys one step. The linear doubles. The engineer’s real question is what happens to the account when the valley doubles — and the plate answers it at a glance.',
            ],
            answer: 'Constants: base + 144, top = 4, (7 + 1) mod 8 = 0, the one-read serve, the one probe. Logarithms: 4 probes (⌈log₂ 15⌉ = 4), height 4 under ≈ 5.75, the 2-swap sift, the rehash 7 → 31. Linears: 67 shifts, 4 hops, 10 reads, V + E = 19 — plus the one quadratic, V² = 64. The ladder: 60 → 6 … 1,920 → 11.',
            figures: [
              {
                caption: 'Here is the price census as a drill plate. The cost drill plate for this solution: the price census as three recitation bands — the constants (base + 144, top = 4, (7 + 1) mod 8 = 0, Indrayani 96 in one read, the one probe), the logarithms (⌈log₂ 15⌉ = 4, the AVL height 4 under ≈ 5.75, the 2-swap sift, the rehash 7 → 31, the balanced walk’s at-most-5 nodes) and the linears (the 67-shift ripple, the 4-hop walk, the 10-read scan, the V + E = 19 walk, the one quadratic V² = 64) — with the doubling ladder strip 60 → 6 … 1,920 → 11 and the register’s form: cover a band, recite, then check.',
                svg: ds9RCostDrillSvg(),
              },
            ],
          },
          {
            q: 'R12 (9.3). The doorstep and the doors, cold. Name each rider and the structure it rides. Then name the four cross-shelf doors. And state the family the register asks.',
            solution: [
              'Take the riders. Heapsort: the heap laid sideways, the sift re-hired as a sort. Dijkstra’s shortest path: the priority queue’s min form serving the frontier. Kruskal’s minimum spanning tree: the union-find refusing the ring’s closing track — this book’s Ambavane–Fagane refusal its standing picture. The red-black tree: the AVL’s cousin in the exam register, the balanced family’s industrial name.',
              'So, the array sorts live on the array’s trade: the ripple accepted where the reads are hot — the same contract chapter 2 printed, now pointed at sorting.',
              'Now, the cross-shelf doors: Discrete Mathematics owns the graph theory and the logarithm algebra; Database Management Systems owns the B+ on disk; Operating Systems owns the scheduler that rides the priority queue; CS:APP owns the machine’s memory view — every cross-reference the book made ends at a named door.',
              'Check the no-duplication contract: named forward, never duplicated — the shelf does not teach the same lesson twice, and this book’s job was the structures, not the families that ride them.',
              'Hence the quietest family: “which structure does algorithm X ride?” — the register’s most reliable member, because it cannot be crammed; it is owned only by the reader who knows the structures well enough to name what any family mounts.',
            ],
            answer: 'Heapsort on the heap; Dijkstra on the priority queue (the heap’s min form); Kruskal on the union-find (the refused ring track); the red-black as the AVL’s cousin; the array sorts on the array’s trade. The doors: Discrete Mathematics (graphs, logarithms), DBMS (the B+ on disk), Operating Systems (the scheduler), CS:APP (the machine’s memory). The family: “which structure does algorithm X ride?”',
          },
          {
            q: 'R13 (the fold). The engineering census and the census fold, cold. Recite the one-sentence arc. Then give the fold’s numbers and the state change it makes.',
            solution: [
              'Take the arc, clause by clause: organisation beats brute force (ch.1 — 9 probes against 4, the sort paid once at 360 probe-units); the contract names the verbs (access, search, insert, delete, length); the array and the list trade their prices (ch.2-3 — base + 144 against the 67 shifts, one redirect against the 4-hop walk); the disciplines fence the ends (ch.4 — (7 + 1) mod 8 = 0, the fares 104 and 64).',
              'So, the arc’s second half: the tree branches and balances (ch.5 — the spine 14 against the median-first 3, the AVL holding height 4); the heap serves the urgent (ch.6 — one read + 2 swaps against the 10-read scan); the hash finds in one probe (ch.7 — the ledgers 2.0 / 1.53, the rehash 7 → 31); the graph carries the relationships (ch.8 — 22 = 2E, 6 merges + 1 refused).',
              'Now, the fold’s numbers: 9 chapters — the eight shipped plus the synthesis; 40 lessons — the 36 shipped plus this chapter’s four; roughly 460,000 words, the long-form bar held to the last line.',
              'Check the arithmetic once: $36 + 4 = 40$ lessons, and $460{,}000 / 40 \\approx 11{,}500$ words a lesson on average — the shelf’s standing depth, kept chapter after chapter.',
              'Hence the state change, the only one the synthesis chapter is allowed: the book’s status flips to complete — every structure priced, every craft censused, every rider named — and the doorstep stands open for Algorithms to ride these structures into its families.',
            ],
            answer: 'The arc: organisation beats brute force · the contract names the verbs · the array and the list trade · the disciplines fence · the tree branches and balances · the heap serves · the hash finds · the graph carries — the doorstep hands each to its rider. The fold: 9 chapters, 40 lessons (36 + 4), ~460,000 words — the status flips to complete.',
            figures: [
              {
                caption: 'Here is the arc, ready to recite. The arc drill plate for this solution: nine chapter rows for recitation — each with its one-line law (organisation beats brute force; the computed berth; the coupling craft; the fenced ends; the branching and balancing; the urgent served; the one probe; the relationships carried; the synthesis and the doorstep) and its flagship witnesses named cold — closed by the register’s form strip and the one-sentence arc: the doorstep hands each structure to its rider.',
                svg: ds9RArcDrillSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


export const lesson9R: Lesson = {
  id: 'ds-unit-9-completion-review',
  number: '9.R',
  title: 'Unit 9 Completion Review',
  concepts: [
          'The unit recited: 3 + 1 = 4 — the book’s closing chapter',
          'THE CONCEPT MAP OF THE WHOLE BOOK: nine stations, eight named edges',
          'THE BOOK CENSUS re-run: every flagship witness from the 9-probe walk to the union ledger',
          'THE CRAFT CENSUS at book scale and THE CLOSE: the status flips to complete',
          'The final review census: twelve families, the whole arc, the doorstep handed over',
  ],
  objectives: [
          'By the end of this lesson, you can re-run the whole book’s flagship witnesses on the synthesis plate',
          'You can walk the whole-book concept map: nine stations, eight named edges',
          'You can census the twelve trace families by chapter',
          'You can name the riders and the cross-shelf doors one last time',
          'You can close the book: the doorstep stands open — Algorithms rides these structures',
  ],
  prerequisites: ['ds-structure-map-costs', 'ds-craft-census', 'ds-the-doorstep-algorithms'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks9Ra,
    ...blocks9Rb,
    ...blocks9Rc,
  ],
}
