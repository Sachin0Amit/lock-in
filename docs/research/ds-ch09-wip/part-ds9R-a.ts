import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The unit recited — the book’s closing chapter' },

  {
    kind: 'para',
    text: 'Unit 8’s completion review ended at a signed door, and the sign read: chapter 9 will fold the whole book. This unit is the other side of that door, and there is no door after it: three content seats plus this review make four lessons — 9.1 laid the structure map with costs, 9.2 ran the craft census, 9.3 stood at the doorstep to Algorithms, and 9.R — this review — makes you recite the book until the witnesses answer before you think. Where chapters 1 through 8 each built or priced structures, chapter 9 builds nothing at all: it is the synthesis chapter, and its law is absolute — every number it prints is a number an earlier chapter already pinned. The book’s status flips to complete at the end of this lesson, and the flip is not ceremonial: it means every structure has been priced, every craft censused, and every rider named at the door. The review you are reading is therefore the book’s last lesson, and its four sections are the whole book compressed: the concept map, the book census re-run, the craft census at book scale, and the close.',
  },

  {
    kind: 'para',
    text: 'The world is the book’s own, whole and final — the Amba Valley Railway in full cast, recited once more because every witness below rides it. The 8:05’s manifest: fifteen bookings sorted by PNR — Harsh 45264 at position 8, Indrayani 45905 at position 9, Jayant 46546 at position 10, Kiran 47187 at position 11 — with the absent 46000 landing in the gap between Indrayani and Jayant. The seventy-two-berth coach, where berth 37 lives at base + 144 and one insert once rippled 67 shifts. The rake of coupled coaches, C1 through C5 behind the engine, that the reversal M4-M3-M2-M1 turned in four turns. The fares desk, where (40 + 12) × 2 charges 104 and 40 + 12 × 2 charges 64. The priority yard of ten riders, Indrayani 96 at the root. The fifteen-key roster hashed into m = 7 lanes. The maintenance map — eight stations, eleven tracks — with the monsoon flood waiting to sever four cross-zone tracks. Thirty-six shipped lessons built this cast; this review re-runs it, and no number below is borrowed from anywhere.',
  },

  {
    kind: 'para',
    text: 'Recite the unit’s three receipts precisely, because a review that cannot name what it owes is a summary. 9.1’s receipt is the cost plate: nine structures — the array, the list, the stack, the queue, the BST, the AVL, the heap, the hash, the graph — each with its hot verbs priced and its own shipped witness beside the price; then the two prices named honestly (the array buys its $O(1)$ berth with the 67-shift ripple, the list buys its $O(1)$ insert with the 4-hop walk), the choice table (given the workload, name the structure), and the growth census (the constant first, the logarithm second, the linear when the walk is demanded). 9.2’s receipt is the craft census: twelve trace families re-censed with their chapters of origin — from ch.1’s binary search walk to ch.8’s union ledger — the fresh drills law, the four-week revision ladder, and the two registers, the GATE traces as the multiple-choice face and the implementation sets as the laboratory face. 9.3’s receipt is the doorstep: the riders named — heapsort on the heap, Dijkstra’s frontier on the priority queue, Kruskal’s tree on the union-find, the red-black tree as the AVL’s cousin — the cross-shelf hand-offs, and the engineering census: structure choice is the engineer’s first decision. Three receipts, three seats, one fold.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'the synthesis law', def: 'the closing chapter’s absolute rule — every number the chapter prints is a number an earlier chapter already pinned; the synthesis adds nothing, it lays the witnesses side by side' },
      { term: 'the census fold', def: 'the review’s closing arithmetic — 9 chapters, 40 lessons (36 shipped plus this chapter’s four), roughly 460,000 words — the book’s whole ledger folded to one line' },
      { term: 'the cost plate', def: 'the synthesis plate — every structure the book built, re-priced verb by verb with the witnesses the chapters already shipped' },
      { term: 'the choice table', def: 'the census of choices — given the workload, name the structure; one row per priced structure, each call justified by a shipped witness' },
      { term: 'the growth census', def: 'the count of prices — the constant $O(1)$ the book purchased most, the logarithm second, the linear when the walk is demanded, and the one deliberate quadratic at $V^2 = 64$ cells' },
      { term: 'the two prices', def: 'the honest sentence of the linear trade — the array buys its $O(1)$ berth with the 67-shift ripple; the list buys its $O(1)$ insert with the 4-hop walk; no structure escapes its trade' },
      { term: 'the trace family', def: 'a named shape of hand-work — the binary search walk, the address arithmetic, the pointer walks, the ring arithmetic, the conversions, the traversals, the BST walks, the rotations, the heapify traces, the hash censuses, the orders, the union ledger: twelve in all, eight chapters of origin' },
      { term: 'the fresh drills law', def: 'the review’s craft rule — the census names the family and its flagship witness; the re-walk stays with the home chapter’s own exercises' },
      { term: 'the week plan', def: 'the four-week revision ladder — week 1 the linear structures (ch.2-4), week 2 the trees (ch.5-6), week 3 the hash and the graph (ch.7-8), week 4 the synthesis plate and the full trace census' },
      { term: 'the two registers', def: 'the one craft examined twice — the GATE traces as the multiple-choice face, the university implementation sets as the laboratory face, both riding the same census' },
      { term: 'the doorstep', def: 'the book’s far door — the Algorithms book, whose families ride these structures: heapsort, Dijkstra’s priority queue, Kruskal’s union-find, the red-black tree' },
      { term: 'the no-duplication contract', def: 'the shelf’s standing law — cross-references end at named doors (Discrete Mathematics, DBMS, Operating Systems, CS:APP); nothing is taught twice on one shelf' },
      { term: 'the engineering census', def: 'the close’s recital — structure choice is the engineer’s first decision, and the nine-chapter arc names that choice in one sentence' },
      { term: 'the flagship witness', def: 'the one number a chapter is famous for — Kiran’s 4 probes, base + 144, M4-M3-M2-M1, (7 + 1) mod 8 = 0, the RR rotation, the 7-swap build, the 49,752-slot waste, the 6 merges + 1 refused' },
      { term: 'the concept map', def: 'the dependency audit — nine stations from brute force to the graph, eight named edges, one exit to the doorstep; learn the edges and you can rebuild the book’s plot from an empty page' },
      { term: 'the census re-run', def: 'the review’s method — every flagship witness named once more on the synthesis plate, re-derived in one step, never invented' },
      { term: 'the doubling ladder', def: 'the logarithm’s shape — 60 → 6, 120 → 7, 240 → 8, 480 → 9, 960 → 10, 1,920 → 11: each doubling of the input adds exactly one probe' },
      { term: 'the price census', def: 'the fold of the cost plate — the constant first, the logarithm second, the linear third; the class names what happens to the account when the valley doubles' },
    ],
  },

  {
    kind: 'table',
    caption: 'The unit census — three content seats and the review, each with its flagship witnesses and its one-line law. Every number reappears in this review’s census section, re-walked in one step.',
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
    text: 'Read the table the way an auditor would, column by column. The seat names are the unit’s table of contents verbatim, and the third column is concrete: not “various structures” but a berth at base + 144, a rake turned in four turns, a spine of 14 against a median-first 3, a serve in 2 swaps against a 10-candidate scan, a 49,752-slot waste refused, a handshake summing to 22 — every count computed, not asserted, by the seat that owns it. The law column is the unit’s spine in four sentences: the plate prices, the census names, the doorstep hands on, and the review makes it answer before you think. And notice what the fourth row does not claim: it claims no new witnesses at all. The review’s witnesses are the three seats’ witnesses, which are the eight chapters’ witnesses — a chain of custody the synthesis law demands and this lesson keeps.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit is the book’s last',
    text: 'A textbook’s closing chapter can be written two ways: as an appendix that adds one more topic, or as a fold that owns everything already shipped. This book chose the fold, and the choice is a claim about how structures are learned — not as nine chapters of trivia but as one map of prices, one census of craft, and one doorstep of riders. The fold is why nothing here is new: a new number in the final lesson would prove the map incomplete, and the map is complete — 9 chapters, 40 lessons, every structure priced with its own witness. The shelf’s other books wait exactly here: the Algorithms book rides these structures into its sorting and shortest-path families; Discrete Mathematics owns the graph theory and the logarithm algebra; DBMS owns the B+ on disk; Operating Systems owns the scheduler riding the priority queue; CS:APP owns the machine’s memory view. Every cross-reference ends at a named door, and the last door this book owns is the one this review closes.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, read aloud',
    steps: [
      'Take 9.1 first: the cost plate — nine structures priced verb by verb — and its three companions: the two prices (the array’s berth against its ripple, the list’s insert against its walk), the choice table (the workload names the structure), and the growth census (the constant first, the logarithm second, the doubling ladder 60 → 6 … 1,920 → 11).',
      'So, 9.2: the craft census — twelve trace families with their chapters of origin, from ch.1’s binary search walk (Kiran at 4 probes, the absent 46000’s gap) to ch.8’s union ledger (6 merges + 1 refused) — plus the fresh drills law, the four-week ladder, and the two registers: the GATE traces read the map, the implementation sets build it.',
      'Now, 9.3: the doorstep — heapsort is the heap laid sideways, Dijkstra’s frontier is the priority queue’s min form, Kruskal’s tree is the union-find refusing the ring’s closing track, the red-black tree is the AVL’s cousin — cross-referenced, never duplicated, per the shelf’s no-duplication contract.',
      'Check the arithmetic of the unit itself: 3 content seats + this review = 4 lessons; add the 36 shipped lessons of chapters 1 through 8 and the book’s census reads 40 lessons in 9 chapters — the fold this review closes.',
      'Hence the review’s job in one line: re-run the book’s witnesses — the map, the census, the craft, the close — until they answer before you think, and leave the book standing complete at the doorstep.',
    ],
    answer: 'The unit’s receipts: 9.1’s cost plate, two prices, choice table and growth census; 9.2’s twelve trace families, fresh drills law, week plan and two registers; 9.3’s riders, cross-shelf doors and engineering census; and this review’s fold — 3 + 1 = 4 lessons, 9 chapters, 40 lessons in all.',
  },

  { kind: 'heading', text: 'The concept map of the whole book — nine stations, eight named edges' },

  {
    kind: 'para',
    text: 'A review’s honest map is a dependency audit, not a decoration, so fix the grammar before the drawing. A station is a concept, and it exists in the map exactly because the station before it left a door open — a question the earlier idea could receive but could not answer. An edge is the door itself: the precise, nameable reason the next concept had to exist. The book owns nine stations — brute force, organisation, the contract, the array/list trade, the disciplines, the trees, the heap, the hash, the graph — joined by eight named edges, with the doorstep standing at the exit where the ninth hand-off names each structure’s rider. The count is exact and worth reciting: nine stations, eight named edges, one exit. And the map’s first station is deliberately humble — brute force, measured, not mocked — because the book’s whole arc is a comparison between a price that multiplies with the crowd and a price that barely moves.',
  },

  {
    kind: 'para',
    text: 'Name the eight edges now, before any drawing, because each name is a sentence of book history. **The sort, paid once** runs from brute force to organisation: the by-name walk spent 9 probes on Indrayani because the roster is PNR-sorted, not name-sorted, while Kiran’s PNR was found at 4 — the line exchanged for the logarithm, at the price of the sixty-cell sort’s 360 probe-units. **The verbs named** runs from organisation to the contract: a halved walk is not yet a structure until the five verbs — access, search, insert, delete, length — say what any structure must answer. **The verbs embodied** runs from the contract to the array/list trade: the verbs need bodies, and the two bodies pay opposite prices for the same verbs — the array’s one computed fetch against its 67-shift ripple, the list’s one redirect against its 4-hop walk. **The ends fenced** runs from the trade to the disciplines: when the verbs are fenced to one end or two, the $O(1)$ is bought by law, not luck — the stack’s top = 4, the ring’s (7 + 1) mod 8 = 0, the fares 104 and 64. **The order branched** runs from the disciplines to the trees: the fair line cannot serve by priority and the sorted question wants its halves kept standing between searches — the spine 14 against the median-first 3. **The extreme served** runs from the trees to the heap: keep only the maximum, and the serve is one read plus 2 swaps against the waitlist’s 10-read scan. **The address compressed** runs from the heap to the hash: equality in one probe, the key range refused — one probe against the 49,752-slot direct-address waste. **The relation carried** runs from the hash to the graph: keys without relation could not answer who is joined to whom — the handshake 22 = 2E, the walks at V + E, the flood’s 6 merges + 1 refused. Eight edges, eight sentences, and the book’s plot rebuilds from them alone.',
  },

  {
    kind: 'figure',
    caption: 'The concept map of the whole book, drawn as the valley’s own line: nine stations read downward — brute force measured (the 9-probe walk, Omkar’s 15, the Mela’s 1,200), organisation (Kiran at 4 probes, ⌈log₂ 15⌉ = 4, the ladder), the contract (the five verbs), the array/list trade (base + 144 against the 67-shift ripple, the reversal M4-M3-M2-M1), the disciplines (the ring’s (7 + 1) mod 8 = 0, the fares 104 and 64), the trees (the spine 14 against the median-first 3, the AVL height 4, the RR rotation, the 16 nulls), the heap (the 7-swap build, the serve in one read), the hash (one probe against the 49,752-slot waste, the ledgers 2.0 / 1.53) and the graph (the handshake 22 = 2E, the levels 1 / 3 / 4, the flood’s 6 merges + 1 refused) — joined by the eight named edges: the sort paid once, the verbs named, the verbs embodied, the ends fenced, the order branched, the extreme served, the address compressed, the relation carried. One exit arrow leaves the graph’s station for the doorstep — heapsort, Dijkstra’s queue, Kruskal’s union-find, the red-black tree.',
    svg: ds9RBookMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one, and notice how each edge is a question the previous station could not answer. The sort, paid once is visible in the first two stations’ witnesses: the same fifteen-row roster pays 9 by name and 4 by PNR, and the difference is entirely the sortedness of the column asked. The verbs named is visible in the third station’s inventory — access, search, insert, delete, length — five verbs chapter 1 drew out of its own walks and every later structure signed. The verbs embodied is visible in the fourth station’s two readings: base + 144 against the 67-shift ripple on the slab, one redirect against the 4-hop walk on the rake — the same verbs, two price lists. The ends fenced is visible in the fifth station’s arithmetic: (7 + 1) mod 8 = 0 and the fares 104 and 64, disciplines that are their own speeds. The order branched is visible in the sixth station’s contrast: the spine 14 against the median-first 3, the AVL revoking the arrival’s power at height 4. The extreme served, the address compressed and the relation carried are visible in the last three stations’ witnesses: one read plus 2 swaps against the 10-read scan; one probe against the 49,752-slot waste; the handshake 22 = 2E and the flood’s 6 merges + 1 refused. And the exit is visible in the question the graph leaves open: what rides these structures? — the Algorithms book’s families, named at the doorstep and never duplicated here.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the book as nine unrelated chapters',
    text: 'The standing misreading of a finished book is to file its chapters as nine separable topics — “the complexity chapter, the array chapter, the list chapter” — and then to reach for the right file by memory. The map refuses the filing cabinet: this is one arc, and each station is meaningless without the one before it. A binary search you cannot trace to the sort is a trick — the 4 probes exist only because the column was paid for at 360 probe-units. An array you cannot trace to the contract is a slab of cells — the ripple is the price of the same contiguity that makes base + 144 computable. A heap you cannot trace to the disciplines is a partially sorted array — its 2-swap serve is the priority the waitlist’s 10-read scan was scanning for. And a union-find you cannot trace to the graph’s cycle is a party trick — the refused ring track is the flood’s own arithmetic. The register’s synthesis questions are built the other way round: given the workload, produce the structure, the price and the witness — each answer traces back along these eight edges. Drop a rung and the ladder above it is decoration.',
  },

  {
    kind: 'table',
    caption: 'The edges of the book’s concept map — the eight named edges and the exit — each with the exact hand-off it carries and the number that rides it. Every number is a shipped chapter’s own.',
    head: ['The edge', 'Runs', 'The exact hand-off', 'The number that rides it'],
    rows: [
      ['the sort, paid once', 'brute force → organisation', 'the unsorted column walks; the sorted column halves — organisation is bought with one sort and kept by one promise', '9 probes against 4 · the sixty-cell sort at 360 probe-units'],
      ['the verbs named', 'organisation → the contract', 'the halving becomes a specification: five verbs every structure must answer, whoever builds it', 'access · search · insert · delete · length'],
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
      'Take the first crossing, the sort paid once: the by-name walk reads positions 1 through 9 for Indrayani — the roster is PNR-sorted, and names did not inherit the order — while the PNR walk reads 8, 12, 10, 11 for Kiran, $\\lceil \\log_2 15 \\rceil = 4$ because $2^3 = 8 < 15 \\le 16 = 2^4$, and the absent 46000 pays the same four before landing in the gap between 45905 and 46546.',
      'So, cross the verbs embodied: the contract’s five verbs take their two bodies — the array answers access in one computed fetch, base + 4 × 36 = base + 144, and charges insert 67 shifts at berth 5 (72 − 5, and 71 at the head); the list answers insert in one redirect and two writes, and charges access the 4-hop walk to C5, one hop per coupling.',
      'Now, cross the order branched and the extreme served together: the fifteen keys grafted sorted degenerate to the spine of 14 — Kiran found at probe 11 — while the median-first build stands at height 3 and finds him at probe 4; and when only the maximum matters, the heap keeps it at the root, Indrayani 96 served in one read and the re-seat done in 2 swaps, against the waitlist’s 10 reads a serve.',
      'Check the last two crossings: the address compressed — one probe when the lane is free, against the direct-address counterfactual of 49,752 cells for 15 passengers — and the relation carried — the maintenance map’s degree census summing 22 = 2 × 11, the walks touching 8 heads and 22 entries once each, V + E = 19.',
      'Hence the exit in one line: nine stations crossed, every hand-off carrying a number the book already pinned — and at the doorstep each structure meets its rider: the heap to heapsort, the priority queue to Dijkstra, the union-find to Kruskal, the balanced tree’s cousin to the exam register.',
    ],
    answer: 'The ride in one line: 9 against 4 (the sort) → the five verbs (the contract) → base + 144 against 67 shifts, one redirect against 4 hops (the trade) → (7 + 1) mod 8 = 0 and the fares 104 / 64 (the disciplines) → the spine 14 against the median-first 3, height 4 under ≈ 5.75 (the trees) → one read + 2 swaps against 10 reads (the heap) → one probe against 49,752 slots (the hash) → 22 = 2E and 6 merges + 1 refused (the graph) → the doorstep, the riders named.',
  },
]
