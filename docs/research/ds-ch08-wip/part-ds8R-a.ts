import type { Block } from '../../../src/data/library/types'

/* Seat 8.R — “Unit 8 Completion Review”. Part A: the FOUR builders this
   review owns — ds8RConceptMapSvg() (the four stations and the three named
   edges, drawn as the valley’s own four-station line: the idea → the
   representation → the walk → the connectivity question, with chapter 5’s
   search tree standing at the door as the inherited law that the graph
   drops, and one exit arrow to chapter 9’s synthesis), ds8RCostTableSvg()
   (the eleven-structure cost table — every structure the book has priced,
   from chapter 2’s array to this unit’s graph, called by part C),
   ds8RWalkDrillSvg() and ds8RUnionDrillSvg() (the two fresh drill plates,
   called by part C’s exercises; the word-check and the book assembly
   concatenate the three parts into one lesson, so the hoisted builders are
   in scope there) — plus the FIRST third of the lesson: the unit recited
   (4 + 1 = 5 — the connectivity unit; the world: the maintenance map and
   the flood; the census table; the glossary) and THE CONCEPT MAP (the
   figure, the three edges read one by one, the ride across them). */

/* ------------------------------------------------------------------ */
/* THE CONCEPT MAP — chapter 5’s search tree stands at the door as the   */
/* inherited law (the entry edge: the tree law n − 1 — 11 edges on 12   */
/* nodes — dropped, cycles allowed, 11 edges on 8 stations). Inside the  */
/* dashed unit boundary, FOUR stations read down the line like a valley  */
/* railway: the idea (8.1’s network — the map IS the drawing, the       */
/* handshake 22 = 2 × 11, the ring of five), the representation (8.2’s  */
/* matrix against list — 64 cells, 22 non-zero, 42 zero, the list’s 22  */
/* entries), the walk (8.3’s BFS queue against DFS stack — the          */
/* frontier levels 1 / 3 / 4, both O(V + E)) and the connectivity       */
/* question (8.4’s union-find — 6 merging unions, 1 refused, 2           */
/* components, the craft α(n)). Three named edges join them: the map    */
/* stored, the map walked, the component answered. One exit arrow       */
/* leaves for chapter 9 — the synthesis.                                */
/* ------------------------------------------------------------------ */
function ds8RConceptMapSvg(): string {
  const W = 860
  const H = 848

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
    '<rect x="140" y="' + top + '" width="320" height="78" rx="9" fill="#e2e8f0" stroke="' + col + '" stroke-width="1.6"/>' +
    '<text x="300" y="' + (top + 19) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + col + '">' + line1 + '</text>' +
    '<text x="300" y="' + (top + 38) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + line2 + '</text>' +
    '<text x="300" y="' + (top + 56) + '" text-anchor="middle" font-size="12" fill="#334155">' + line3 + '</text>' +
    '<text x="300" y="' + (top + 72) + '" text-anchor="middle" font-size="12" fill="#64748b">' + line4 + '</text>'

  const stations =
    station(170, '#2563eb', '8.1 — the idea', 'the network: the map IS the drawing', '8 stations · 11 tracks · 22 = 2 × 11', 'the ring of five — the cycle the tree forbids') +
    station(330, '#7c3aed', '8.2 — the representation', 'the matrix against the list', '64 cells · 22 non-zero · 42 zero', 'the list’s 22 entries riding the tracks') +
    station(490, '#d97706', '8.3 — the walk', 'BFS’s queue against DFS’s stack', 'the frontier levels 1 / 3 / 4', 'both O(V + E) — every station, every track, once') +
    station(650, '#059669', '8.4 — the connectivity question', 'the union-find: FIND and UNION', 'the flood: 6 merging unions · 1 refused', 'the after-state: 2 components · the craft α(n)')

  const edges =
    arrow(300, 252, 300, 326, '#7c3aed', 1.6) +
    arrow(300, 412, 300, 486, '#d97706', 1.6) +
    arrow(300, 572, 300, 646, '#059669', 1.6)

  const labels =
    '<text x="316" y="272" font-size="12" font-weight="700" fill="#7c3aed">the map stored</text>' +
    '<text x="316" y="290" font-size="12" fill="#64748b">the drawing becomes data — 64 cells against 22 entries</text>' +
    '<text x="316" y="432" font-size="12" font-weight="700" fill="#d97706">the map walked</text>' +
    '<text x="316" y="450" font-size="12" fill="#64748b">the queue’s levels against the stack’s depth — O(V + E)</text>' +
    '<text x="316" y="592" font-size="12" font-weight="700" fill="#059669">the component answered</text>' +
    '<text x="316" y="610" font-size="12" fill="#64748b">the flood answered without a walk — 6 merges, 1 refusal</text>'

  const entry =
    '<rect x="220" y="56" width="420" height="68" rx="9" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>' +
    '<text x="430" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">chapter 5 — the search tree (the inherited law)</text>' +
    '<text x="430" y="97" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the tree law n − 1: 11 edges on 12 nodes, one parent each</text>' +
    '<text x="430" y="115" text-anchor="middle" font-size="12" fill="#334155">the first branching structure — order without cycles</text>'

  const entryArrow = arrow(430, 126, 350, 166, '#334155', 1.6)

  const entryLabel =
    '<text x="470" y="140" font-size="12" font-weight="700" fill="#334155">the law dropped</text>' +
    '<text x="470" y="158" font-size="12" fill="#64748b">cycles allowed — 11 edges on 8 stations</text>'

  const boundary =
    '<rect x="90" y="146" width="680" height="596" rx="12" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="7 5"/>' +
    '<text x="100" y="730" font-size="12" font-weight="700" fill="#64748b">UNIT 8 — GRAPHS AND SETS</text>'

  const exit =
    arrow(300, 730, 300, 756, '#1e293b', 1.5) +
    '<text x="316" y="752" font-size="12" fill="#64748b">the next doorstep — the synthesis folds the whole book</text>' +
    '<rect x="100" y="760" width="460" height="62" rx="9" fill="#1e293b" stroke="#1e293b" stroke-width="1.6"/>' +
    '<text x="330" y="782" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">chapter 9 — the synthesis</text>' +
    '<text x="330" y="800" text-anchor="middle" font-size="12" fill="#ffffff">every structure on one plate · the craft census at book scale</text>' +
    '<text x="330" y="816" text-anchor="middle" font-size="12" fill="#ffffff">the doorstep to Algorithms — the families that ride these structures</text>'

  const title =
    '<text x="16" y="22" font-size="14" font-weight="700" fill="#1e293b">The unit’s concept map — four stations, three named edges</text>' +
    '<text x="16" y="42" font-size="12" fill="#64748b">One network in four moves — an idea, a storage, a walk, an answer: the line the unit rides.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The unit 8 concept map drawn as a four-station railway line: chapter 5’s search tree stands at the door as the inherited law — the tree law n minus 1, 11 edges on 12 nodes, every node one parent — feeding the first station through the entry edge labelled the law dropped, cycles allowed, 11 edges on 8 stations. Inside the dashed unit boundary four stations read down the line: the idea, the network with the map as the drawing, 8 stations, 11 tracks, the handshake 22 which is 2 times 11, and the ring of five, the cycle the tree forbids; the representation, the matrix against the list, 64 cells, 22 non-zero, 42 zero, the list’s 22 entries riding the tracks; the walk, BFS’s queue against DFS’s stack, the frontier levels 1, 3 and 4, both walks O of V plus E, every station and every track touched once; and the connectivity question, the union-find with FIND and UNION, the flood’s 6 merging unions and 1 refused, the after-state 2 components, the craft α of n. Three named edges join the stations: the map stored, the drawing becomes data, 64 cells against 22 entries; the map walked, the queue’s levels against the stack’s depth at O of V plus E; and the component answered, the flood answered without a walk, 6 merges and 1 refusal. One exit arrow leaves the line for chapter 9, the synthesis, where every structure sits on one plate, the craft census runs at book scale, and the doorstep to Algorithms waits." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    title +
    entry +
    entryArrow +
    entryLabel +
    boundary +
    edges +
    labels +
    stations +
    exit +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COST TABLE — the structure map with costs: ELEVEN rows, every    */
/* structure the book has priced, from chapter 2’s array to this       */
/* unit’s graph. Columns: the structure (with its home), its            */
/* find-or-peek price, its insert-or-build price, and the one-line      */
/* law behind the prices. A coloured tab marks the family: blue for    */
/* the linear chapters, emerald for the stack-and-queue family and     */
/* the heap that pays its debt, violet for the tree seats of unit 5,   */
/* amber for the disk family. The graph row is stroked in emerald —    */
/* the unit’s own row, the network priced on adjacency.                */
/* ------------------------------------------------------------------ */
function ds8RCostTableSvg(): string {
  const W = 1000
  const H = 780

  const rows: { name: string; tag: string; col: string; find1: string; find2: string; ins: string; law1: string; law2: string }[] = [
    { name: 'the array', tag: 'chapter 2’s coach', col: '#2563eb', find1: 'search O(log n) sorted —', find2: '4 probes at 15', ins: 'O(n) — the mid-coach ripple', law1: 'the computed address: contiguity', law2: 'is the gift and the price' },
    { name: 'the linked list', tag: 'chapter 3’s rake', col: '#2563eb', find1: 'search O(n) — walk', find2: 'the couplings', ins: 'O(1) at a known node — 2 writes', law1: 'the insert the array cannot', law2: 'afford; the walk it cannot dodge' },
    { name: 'the stack', tag: 'chapter 4 · one open end', col: '#059669', find1: 'peek O(1) at the one end —', find2: 'not a searching structure', ins: 'push O(1)', law1: 'one open end: the discipline is', law2: 'the speed — and DFS rides it' },
    { name: 'the queue ring', tag: 'chapter 4 · two doors', col: '#059669', find1: 'dequeue O(1) — and 4.2’s waitlist', find2: 'served by the O(n) scan — paid', ins: 'enqueue O(1)', law1: 'two doors and a ring of reused', law2: 'cells — BFS’s frontier rides it' },
    { name: 'the BST', tag: 'lesson 5.3’s desk', col: '#7c3aed', find1: 'search O(h) — 4 balanced,', find2: '11 on the spine', ins: 'O(h) — a failed search, 1 write', law1: 'the order law; the arrival order', law2: 'sets the height' },
    { name: 'the AVL', tag: 'lesson 5.4’s register', col: '#7c3aed', find1: 'search O(log n) — at most', find2: '5 hops at 15', ins: 'O(log n), plus O(1) repairs', law1: 'the balance band keeps the', law2: 'logarithm guaranteed' },
    { name: 'the threaded tree', tag: 'lesson 5.5’s threads', col: '#7c3aed', find1: 'the successor in one hop;', find2: 'inorder O(n), no stack', ins: 'the BST’s, threads re-aimed', law1: 'the 16 nulls become threads —', law2: 'the waste recycled into hops' },
    { name: 'the B-family', tag: 'lesson 5.6’s archive', col: '#d97706', find1: 'search: 3 node reads', find2: 'at 1,000,000 bookings', ins: 'one node read per level', law1: 'the fan-out flattens the tree —', law2: '100³ = 1,000,000 bookings' },
    { name: 'the heap', tag: 'unit 6 — the debt paid', col: '#059669', find1: 'peek O(1) — the root in one read;', find2: 'extract-max O(log n) — 2 swaps', ins: 'O(log n); build O(n) — 7 against 8', law1: 'the debt paid — the scan of 10', law2: 'against the heap’s 2 swaps' },
    { name: 'the hash', tag: 'unit 7 — the roster in one probe', col: '#2563eb', find1: 'find O(1) — one probe at α = 0.48,', find2: 'the bound 1/(1−α) ≈ 1.94 above it', ins: 'O(1) amortized — 15 re-seats, once', law1: 'no order, no extremes —', law2: 'membership is the whole promise' },
    { name: 'the graph — this unit', tag: 'the network: 8 stations · 11 tracks', col: '#059669', find1: 'edge test O(1) on the matrix —', find2: 'O(deg) on the list: 3 for Ambavane', ins: 'traversal O(V + E) on the list', law1: 'adjacency, not order — components', law2: 'answered by FIND in α(n)' },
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
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost table: eleven structure rows priced on find or peek, insert or build, and the law behind each price. The array: search O of log n on the sorted roster, 4 probes at 15, insert O of n, the mid-coach ripple. The linked list: search O of n walking the couplings, insert O of 1 at a known node, 2 writes. The stack: peek O of 1 at the one open end — and DFS’s depth rides it. The queue ring: dequeue O of 1, and 4.2’s waitlist served by the O of n scan, its debt paid — and BFS’s frontier rides it. The BST: search O of h, 4 balanced and 11 on the spine. The AVL: search O of log n, at most 5 hops at 15. The threaded tree: the successor in one hop, inorder O of n with no stack. The B-family: 3 node reads at 1,000,000 bookings, the fan-out flattening the tree. The heap: peek O of 1, the root in one read; extract-max O of log n, 2 swaps; insert O of log n; build O of n, 7 swaps against the naive 8. The hash: find O of 1, one probe at α 0.48 with the bound 1.94 above it; insert O of 1 amortized, 15 re-seats once; no order and no extremes — membership is the whole promise. And the graph, this unit’s row, stroked in emerald: the edge test O of 1 on the matrix against O of degree on the list, 3 entries for Ambavane; traversal O of V plus E on the list; adjacency, not order — components answered by FIND in α of n." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The cost table — every structure the book has priced</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Eleven rows, one honest ledger — and at the foot, in emerald, the unit’s own row: the network, adjacency-priced.</text>' +
    headers +
    body +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH WALK DRILL PLATE (solution figure) — the maintenance       */
/* map’s two traversal orders ledgered for recital. Above: the BFS      */
/* walk, the queue’s discipline from Ambavane — eight cells in visit    */
/* order (Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera,        */
/* Hadshi, Ghodegoan), each with its blue visit badge and its amber     */
/* level chip: level 0 for Ambavane, level 1 for Bhorgiri, Cheladi      */
/* and Fagane, level 2 for the other four. Below: the DFS walk, the     */
/* stack’s discipline — Ambavane, Bhorgiri, Dhamane, Ekveera,           */
/* Cheladi, Hadshi, Ghodegoan, Fagane, each with its violet badge      */
/* and its recursion-depth chip (depth 1 through depth 8: one dive,     */
/* then seven back-outs). The level census strip recites the           */
/* frontier 1 / 3 / 4; the drill strip states the register’s form.     */
/* ------------------------------------------------------------------ */
function ds8RWalkDrillSvg(): string {
  const W = 1000
  const H = 480

  const bfs: string[] = ['Ambavane', 'Bhorgiri', 'Cheladi', 'Fagane', 'Dhamane', 'Ekveera', 'Hadshi', 'Ghodegoan']
  const lvls: string[] = ['level 0', 'level 1', 'level 1', 'level 1', 'level 2', 'level 2', 'level 2', 'level 2']
  const dfs: string[] = ['Ambavane', 'Bhorgiri', 'Dhamane', 'Ekveera', 'Cheladi', 'Hadshi', 'Ghodegoan', 'Fagane']
  const depth: string[] = ['depth 1', 'depth 2', 'depth 3', 'depth 4', 'depth 5', 'depth 6', 'depth 7', 'depth 8']

  const badge = (cx: number, cy: number, n: number, col: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="' + col + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + n + '</text>'

  const cell = (x: number, y: number, name: string): string =>
    '<rect x="' + x + '" y="' + y + '" width="108" height="44" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="' + (x + 54) + '" y="' + (y + 27) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + name + '</text>'

  const chip = (x: number, y: number, label: string, col: string): string => {
    const w = 16 + label.length * 6.2
    return (
      '<rect x="' + (x + 54 - w / 2).toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="18" rx="9" fill="' + col + '"/>' +
      '<text x="' + (x + 54) + '" y="' + (y + 13) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  let bfsRow = ''
  for (let i = 0; i < 8; i++) {
    const x = 26 + i * 120
    bfsRow += badge(x + 54, 108, i + 1, '#2563eb') + cell(x, 122, bfs[i]) + chip(x, 172, lvls[i], '#d97706')
  }

  let dfsRow = ''
  for (let i = 0; i < 8; i++) {
    const x = 26 + i * 120
    dfsRow += badge(x + 54, 248, i + 1, '#7c3aed') + cell(x, 262, dfs[i]) + chip(x, 312, depth[i], '#7c3aed')
  }

  const levelStrip =
    '<rect x="20" y="344" width="960" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="366" font-size="12.5" font-weight="700" fill="#1e293b">THE LEVEL CENSUS — level 0: Ambavane · level 1: Bhorgiri, Cheladi, Fagane · level 2: Dhamane, Ekveera, Ghodegoan, Hadshi</text>' +
    '<text x="36" y="386" font-size="12" fill="#334155">the frontier census 1 / 3 / 4 — the whole network within two hops of Ambavane; the queue’s order IS the level census</text>'

  const drillStrip =
    '<rect x="20" y="412" width="960" height="52" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="36" y="434" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S FORM — cover a row, recite the order from Ambavane, then check</text>' +
    '<text x="36" y="452" font-size="12" fill="#334155">both walks visit all 8 stations — the same reachability, two disciplines, both O(V + E)</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh walk drill plate: the maintenance map’s two traversal orders ledgered for recital. Above, the BFS walk, the queue’s discipline from Ambavane: eight cells in visit order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi and Ghodegoan, each with its visit badge one to eight and its level chip — level zero for Ambavane, level one for Bhorgiri, Cheladi and Fagane, level two for Dhamane, Ekveera, Hadshi and Ghodegoan. Below, the DFS walk, the stack’s discipline from Ambavane: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan and Fagane, each with its visit badge and its recursion-depth chip from depth one to depth eight — one dive through all eight stations, then seven back-outs. The level census strip: level zero Ambavane, level one Bhorgiri, Cheladi and Fagane, level two Dhamane, Ekveera, Ghodegoan and Hadshi — the frontier census one, three and four, the whole network within two hops. The drill strip: cover a row, recite the order from Ambavane, then check — both walks visit all eight stations, both O of V plus E." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh walk drill — both orders badged, the strips covered</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Cover either row, recite the order and the census from the start station, then check — the register’s standing form.</text>' +
    '<text x="26" y="86" font-size="12.5" font-weight="700" fill="#1e293b">THE BFS WALK — the queue’s discipline, from Ambavane</text>' +
    bfsRow +
    '<text x="26" y="226" font-size="12.5" font-weight="700" fill="#1e293b">THE DFS WALK — the stack’s discipline, from Ambavane</text>' +
    dfsRow +
    levelStrip +
    drillStrip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH UNION DRILL PLATE (solution figure) — the flood’s seven   */
/* surviving tracks walked as a union-find ledger, ring-first. Seven    */
/* rows: the track, the FIND reading (two roots or one), the verdict    */
/* chip — MERGE with the component count falling, in emerald, or       */
/* REFUSED in red — and the set each merge builds. The ring’s four      */
/* tracks merge first (8 → 4, the ring’s five one set);                 */
/* Ambavane–Bhorgiri merges the west spur (4 → 3); Dhamane–Ekveera      */
/* merges the East pair (3 → 2); and Fagane–Ambavane, the ring’s       */
/* closing track, is REFUSED — one root, both ends already connected.   */
/* The after-state strip names the two components; the drill strip     */
/* states the register’s form.                                         */
/* ------------------------------------------------------------------ */
function ds8RUnionDrillSvg(): string {
  const W = 1000
  const H = 640

  const steps: { track: string; note: string; find: string; result: string; verdict: string; refused: boolean }[] = [
    { track: 'Ambavane – Cheladi', note: 'the ring’s first track', find: 'FIND(Ambavane) ≠ FIND(Cheladi)', result: '→ {Ambavane, Cheladi}', verdict: 'MERGE · 8 → 7', refused: false },
    { track: 'Cheladi – Hadshi', note: 'the ring’s second track', find: 'FIND(Cheladi) ≠ FIND(Hadshi)', result: '→ {Ambavane, Cheladi, Hadshi}', verdict: 'MERGE · 7 → 6', refused: false },
    { track: 'Hadshi – Ghodegoan', note: 'the ring’s third track', find: 'FIND(Hadshi) ≠ FIND(Ghodegoan)', result: '→ {Ambavane, Cheladi, Hadshi, Ghodegoan}', verdict: 'MERGE · 6 → 5', refused: false },
    { track: 'Ghodegoan – Fagane', note: 'the ring’s fourth track', find: 'FIND(Ghodegoan) ≠ FIND(Fagane)', result: '→ the ring’s five as one set', verdict: 'MERGE · 5 → 4', refused: false },
    { track: 'Ambavane – Bhorgiri', note: 'the west spur joins', find: 'FIND(Ambavane) ≠ FIND(Bhorgiri)', result: '→ the six-station West+North', verdict: 'MERGE · 4 → 3', refused: false },
    { track: 'Dhamane – Ekveera', note: 'the East pair joins', find: 'FIND(Dhamane) ≠ FIND(Ekveera)', result: '→ the East pair {Dhamane, Ekveera}', verdict: 'MERGE · 3 → 2', refused: false },
    { track: 'Fagane – Ambavane', note: 'the ring’s closing track', find: 'FIND(Fagane) = FIND(Ambavane)', result: '→ one root — the cycle’s redundancy', verdict: 'REFUSED · holds at 2', refused: true },
  ]

  const badge = (cx: number, cy: number, n: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + n + '</text>'

  let body = ''
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i]
    const y = 90 + i * 54
    const fill = i % 2 === 0 ? 'none' : '#e2e8f0'
    const vcol = s.refused ? '#dc2626' : '#059669'
    const vw = Math.round(14 + s.verdict.length * 6.6)
    body +=
      '<rect x="20" y="' + y + '" width="960" height="46" rx="8" fill="' + fill + '" stroke="' + (s.refused ? '#dc2626' : '#94a3b8') + '" stroke-width="' + (s.refused ? 1.6 : 1) + '"/>' +
      badge(58, y + 23, i + 1) +
      '<text x="88" y="' + (y + 20) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + s.track + '</text>' +
      '<text x="88" y="' + (y + 38) + '" font-size="12" fill="#64748b">' + s.note + '</text>' +
      '<text x="400" y="' + (y + 20) + '" font-size="12" fill="#334155">' + s.find + '</text>' +
      '<text x="400" y="' + (y + 38) + '" font-size="12" fill="#64748b">' + s.result + '</text>' +
      '<rect x="650" y="' + (y + 11) + '" width="' + vw + '" height="24" rx="12" fill="' + vcol + '"/>' +
      '<text x="' + (650 + Math.round(vw / 2)) + '" y="' + (y + 27) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + s.verdict + '</text>'
  }

  const headers =
    '<text x="88" y="78" font-size="12.5" font-weight="700" fill="#334155">THE SURVIVING TRACK</text>' +
    '<text x="400" y="78" font-size="12.5" font-weight="700" fill="#334155">THE FIND READING</text>' +
    '<text x="650" y="78" font-size="12.5" font-weight="700" fill="#334155">THE VERDICT</text>'

  const afterStrip =
    '<rect x="20" y="478" width="960" height="76" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="500" font-size="12.5" font-weight="700" fill="#1e293b">THE AFTER-STATE — two components</text>' +
    '<text x="36" y="520" font-size="12" fill="#334155">the East pair [Dhamane, Ekveera] isolated — every cross-zone track severed; only Dhamane–Ekveera survives inside the zone</text>' +
    '<text x="36" y="540" font-size="12" fill="#334155">the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] still one — the parcels reach Ambavane</text>'

  const drillStrip =
    '<rect x="20" y="566" width="960" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="36" y="588" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S FORM — cover the verdict column, walk the ledger union by union, then check the count</text>' +
    '<text x="36" y="608" font-size="12" fill="#334155">the refused union is the refused cycle: the ring’s closing track finds both ends already connected</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh union drill plate: the flood’s seven surviving tracks walked as a union-find ledger, ring-first. Step one, Ambavane to Cheladi, the ring’s first track: FIND reads two roots, MERGE, the component count falls from 8 to 7, the set Ambavane and Cheladi. Step two, Cheladi to Hadshi: MERGE, 7 to 6. Step three, Hadshi to Ghodegoan: MERGE, 6 to 5. Step four, Ghodegoan to Fagane: MERGE, 5 to 4 — the ring’s five stations now one set. Step five, Ambavane to Bhorgiri, the west spur: MERGE, 4 to 3 — the six-station West plus North. Step six, Dhamane to Ekveera: MERGE, 3 to 2 — the East pair. Step seven, Fagane to Ambavane, the ring’s closing track: FIND reads one root, both ends already connected — REFUSED, the count holds at 2, the cycle’s redundancy. The after-state strip: two components — the East pair Dhamane and Ekveera isolated, the six-station West plus North still one, the parcels reach Ambavane. The drill strip: cover the verdict column, walk the ledger union by union, then check the count." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh union drill — the flood’s seven survivors, ledgered</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Cover the verdict column, walk the union-find union by union, then check — the refused ring track is the register’s trap.</text>' +
    headers +
    body +
    afterStrip +
    drillStrip +
    '</svg>'
  )
}

export const blocks8Ra: Block[] = [
  { kind: 'heading', text: 'The unit recited — the connectivity unit' },

  {
    kind: 'para',
    text: 'Unit 7’s completion review stood at a signed door, and the sign read: chapter 8 will drop the tree’s law and keep the branches. This unit is the other side of that door, and it opens the book’s third act: four content seats plus this review make five lessons — 8.1 gave the graph its idea and its vocabulary, 8.2 gave the map its two storages, 8.3 gave the network its two walks, 8.4 gave the flood its near-constant answer, and 8.R — this review — makes you recite all four until the witnesses answer before you think. Where chapter 5 refined one structure six times and chapter 7 compressed the array’s address into one probe, chapter 8 builds the book’s first structure that is not a container at all: a set of stations joined by tracks, with neither a key to hash nor an order to keep. It is the connectivity unit because connection is the only question this structure owns — and each seat exists because the seat before it left a connection question the drawing could not answer.',
  },

  {
    kind: 'para',
    text: 'The world is the Amba Valley Railway’s monsoon maintenance map, and one paragraph can name its two events. The map: eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi — joined by eleven tracks, among them the ring of five that closes Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane, the cycle the tree forbids. The flood: the monsoon severs four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — leaving seven survivors and a question the drawing cannot answer at a glance: can the parcels still reach Ambavane? Every witness this review re-runs rides one of those two events, and no number below is borrowed from any textbook: the valley computed them first.',
  },

  {
    kind: 'para',
    text: 'Recite the unit’s four receipts precisely, because a review that cannot name what it owes is a summary. 8.1’s receipt is the census and the handshake: the degree census — Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — sums to 22 = 2 × 11, every track counted at both its ends. 8.2’s receipt is the storage arithmetic: the matrix’s 64 cells carrying 22 non-zero and 42 zero, the diagonal empty, against the list’s 22 entries riding the tracks. 8.3’s receipt is the two orders: breadth-first from Ambavane visits Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan with the frontier census 1 / 3 / 4 — the whole network within two hops; depth-first visits Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the same eight stations under the other discipline, both walks O(V + E). 8.4’s receipt is the flood’s verdict: over the seven surviving tracks the union-find runs six merging unions and refuses one — Ambavane–Fagane, the ring’s closing track — leaving two components: the East pair [Dhamane, Ekveera] and the six-station West+North. Four receipts, four seats, one network.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'graph', def: 'a set V of vertices joined by a set E of edges — the maintenance map itself: 8 stations, 11 tracks, neither a key nor an order inside; adjacency is the whole content' },
      { term: 'vertex', def: 'a station of the network — one of the map’s eight, from Ambavane to Hadshi' },
      { term: 'edge', def: 'a track joining two stations — undirected on this railway, so each of the eleven is counted at both its ends' },
      { term: 'degree', def: 'the number of track-ends at a station — the census 3, 2, 3, 3, 3, 3, 3, 2 over the eight stations, summing to 22' },
      { term: 'adjacency', def: 'the direct neighbourhood — which stations share a track with which: the relation the whole chapter stores, walks and merges' },
      { term: 'path', def: 'a sequence of tracks leading from one station to another — the parcels’ route is a path' },
      { term: 'cycle', def: 'a path that closes without repeating a track — the ring Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane, the walk the tree forbids' },
      { term: 'connected', def: 'every station reaches every other over the tracks — the map before the flood is one connected whole' },
      { term: 'component', def: 'a maximal set of stations that can still reach each other — after the flood there are exactly two: the East pair and the six-station West+North' },
      { term: 'adjacency matrix', def: 'the V × V storage grid — 64 cells on the map, 22 non-zero (the 2 × 11 symmetric pairs), 42 zero, the diagonal empty because no self-tracks exist; the edge test is one cell read' },
      { term: 'adjacency list', def: 'the per-station neighbourhood chain — 22 entries in all (2E), Ambavane’s [Bhorgiri, Cheladi, Fagane] first; the degree is the list’s length' },
      { term: 'breadth-first search', def: 'the queue’s walk — the frontier rippling outward level by level; from Ambavane the frontier census is 1 / 3 / 4, the whole network within two hops' },
      { term: 'depth-first search', def: 'the stack’s walk — the deepest unvisited offer taken first, the back-out only when the track ends; ch.5’s recursion at work on the graph' },
      { term: 'disjoint set (union-find)', def: 'the structure that answers “same component?” without walking: FIND names the component, UNION merges two — the flood’s verdict in six merges and one refusal' },
      { term: 'path compression', def: 'FIND’s craft — the walked path re-pointed at the root, so the next FIND along the same lane rides one hop' },
      { term: 'union by rank', def: 'UNION’s craft — the shorter tree hung under the taller’s root, so the forest stays shallow' },
      { term: 'inverse Ackermann α(n)', def: 'the amortized bound on FIND and UNION with both crafts — a function so slow-growing it stays under 5 for any addressable n: effectively constant, the proof not needed here' },
      { term: 'handshake law', def: 'the degree census’s engine: Σ deg(v) = 2E — every track contributes two stubs, so the degrees must sum to twice the edge count; 22 = 2 × 11 on the map' },
    ],
  },

  {
    kind: 'table',
    caption: 'The unit census — four content seats and the review, each with its flagship witnesses and its one-line law. Every number reappears in this review’s witness section, re-walked hop by hop.',
    head: ['Seat', 'The seat’s name', 'Its flagship witnesses', 'Its one-line law'],
    rows: [
      ['8.1', 'The Graph Idea and Its Vocabulary', 'the 8-station/11-track census; the degree census summing 22 = 2 × 11; the ring of five; the tree law n − 1 against the graph’s 11 edges on 8 stations; the one-component verdict — 7 merging unions, 4 refused', 'the map IS the drawing, and the handshake Σ deg = 2E counts every track at both its ends'],
      ['8.2', 'Representations: Matrix versus List', 'the matrix census — 64 cells, 22 non-zero, 42 zero, the diagonal empty; the list’s 22 entries, Ambavane’s [Bhorgiri, Cheladi, Fagane] first; the space price 22 against 64; the two queries priced', 'the matrix buys the O(1) edge test with V² fixed cells; the list pays 2E and wins the sparse census'],
      ['8.3', 'Traversals as Structure Discipline', 'the BFS order with the frontier census 1 / 3 / 4; the DFS order — one dive, seven back-outs; the order honesty: both visit all 8, both O(V + E)', 'the queue’s frontier IS the level census; the stack’s walk IS the recursion — discipline, not bookkeeping'],
      ['8.4', 'Disjoint Sets: Union-Find', 'the flood’s 4 severed cross-zone tracks, 7 survivors; 6 merging unions and 1 refused — Ambavane–Fagane, the ring’s closing track; the 2-component after-state; the craft — path compression, union by rank, α(n)', 'FIND and UNION answer the connectivity question without a walk — near-constant, amortized'],
      ['8.R', 'Unit 8 Completion Review', 'every witness above, re-run as drills — plus the eleven-structure cost table and the chapter 9 doorstep', 'recite the numbers until they answer before you think; then stand on the synthesis doorstep'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table the way an auditor would, column by column. The seat names are the unit’s table of contents verbatim. The witnesses are concrete — not “a graph of n vertices” but eight named stations, eleven named tracks, a degree census that sums to 22, a matrix whose 42 zeros are the honest price of 64 fixed cells, a walk ledger that names every dequeue, a flood that names every severed track — and every count was computed, not asserted, by the seat that owns it. And the law column is the unit’s spine in five sentences: the map is the drawing and the handshake counts every track twice; the matrix buys the one-read edge test with V² cells while the list pays only for tracks that exist; the queue’s frontier is the level census and the stack’s walk is the recursion; the union-find answers the component question without a walk; and this review exists to make the whole recitation answer before you think.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit opens the book’s third act',
    text: 'The book’s first act — chapters 1 through 4 — built the foundations: the complexity contract, the array, the linked list, the two disciplined ends. The second act — chapters 5 through 7 — gave the array’s successors three laws: chapter 5 gave the search trees order, chapter 6 gave the heap priority, chapter 7 gave the hash address — the named key found in one probe. The third act opens here, with structures that are not containers: the graph keeps no key, no order and no cell array — it keeps a relation, adjacency, and every question it owns is a connection question. The Mathematics shelf’s Discrete Mathematics owns the graph theory — isomorphism, the theorems — cross-referenced, never duplicated; this book owns the engineering: the representations, the walks, the union-find’s craft. The Algorithms book owns the families that ride these structures — Kruskal’s spanning tree rides the union-find, Dijkstra’s shortest path rides the priority queue — named at the doorstep, never duplicated here. And the GATE CSE Section 4 register carries this unit’s four craft families as standing questions: the handshake arithmetic, the representation census, the order and level censuses, the after-state unions.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, read aloud',
    steps: [
      'Take 8.1 first: the network census — 8 stations, 11 tracks, the map IS the drawing — and the handshake: the degree census Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 sums to $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 \\times 11$, every track counted at both its ends; the ring of five — Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — is the cycle the tree law n − 1 forbids, and the engine’s union-find over all 11 tracks confirms one component: 7 merging unions, 4 refused as redundant.',
      'So, 8.2 stores the map twice: the matrix — 64 cells, 22 non-zero (2 × 11 symmetric pairs), 42 zero, the diagonal empty, no self-tracks — and the list — 22 entries in 8 chains, Ambavane’s [Bhorgiri, Cheladi, Fagane] first, riding ch.3’s pointer craft; the space census: the list’s 22 entries against the matrix’s 64 cells on this sparse map.',
      'Now, 8.3 walks the stored map both ways: the queue’s discipline from Ambavane — Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan, the frontier census 1 / 3 / 4, the whole network within two hops; the stack’s discipline — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane, one dive and seven back-outs; both walks visit all 8, both O(V + E).',
      'Check 8.4’s flood: the monsoon severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — 7 survivors — and the union-find answers over them: 6 merging unions, the component count 8 → 2, and 1 REFUSED — Ambavane–Fagane, the ring’s closing track, both ends already connected.',
      'Hence the after-state and the answer in one breath: two components — the East pair [Dhamane, Ekveera] isolated, the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] still one — and the parcels reach Ambavane from every western station but from neither eastern one, the verdict priced at the near-constant α(n).',
    ],
    answer: 'The unit’s receipts: the census 8 / 11 with the handshake 22 = 2 × 11 and the ring of five; the matrix 64 / 22 / 42 against the list’s 22 entries; the BFS order with levels 1 / 3 / 4 and the DFS order, both O(V + E); the flood’s 7 survivors, 6 merging unions and 1 refused ring track; the 2-component after-state — the East pair isolated, the West+North one.',
  },

  { kind: 'heading', text: 'The concept map — four stations, three named edges' },

  {
    kind: 'para',
    text: 'A review’s honest map is a dependency audit, not a decoration, so fix the grammar before the drawing. A station is a concept, and it exists in the map exactly because the station before it left a door open. An edge is the door itself: the precise, nameable reason the next concept had to exist — the question the previous structure could receive but could not answer. This unit owns four stations — the idea (the network), the representation (the matrix against the list), the walk (BFS against DFS), the connectivity question (the union-find) — joined by three named edges. And because no unit starts from nothing, the map has an inherited door at its entry: chapter 5’s search tree, the tree law n − 1, feeds the first station through the door the graph opens by dropping that law. One exit arrow leaves the far end, for chapter 9’s synthesis. Learn the three named edges and you can rebuild the whole chapter’s plot from an empty page.',
  },

  {
    kind: 'para',
    text: 'Name the three edges now, before any drawing, because each name is a sentence of chapter history. **The map stored** runs from the idea to the representation: the map exists as a drawing, but a program cannot walk ink — the network must become data, and the census that follows is the matrix’s 64 cells against the list’s 22 entries. **The map walked** runs from the representation to the traversal: stored data still answers no reachability question by sitting there — the parcels inspector needs an order to visit, and the queue’s breadth and the stack’s depth are the two disciplines, both priced O(V + E) on the list. **The component answered** runs from the traversal to the union-find: both walks prove reachability by walking, which is honest but pays the whole walk every time the monsoon changes the map — the flood’s question “still connected?” wants an answer that does not re-walk, and the union-find gives it: six merging unions, one refused, the verdict in near-constant craft. Three edges, three sentences, and the unit in one line: a network, stored, walked, answered.',
  },

  {
    kind: 'figure',
    caption: 'The unit’s concept map, drawn as the valley’s own four-station line: chapter 5’s search tree stands at the door as the inherited law — the tree law n − 1, 11 edges on 12 nodes, one parent each — feeding the idea station through the entry edge labelled the law dropped, cycles allowed, 11 edges on 8 stations. Inside the dashed unit boundary four stations read down the line: the idea (the network — the map IS the drawing, 8 stations, 11 tracks, 22 = 2 × 11, the ring of five), the representation (the matrix against the list — 64 cells, 22 non-zero, 42 zero, the list’s 22 entries riding the tracks), the walk (BFS’s queue against DFS’s stack — the frontier levels 1 / 3 / 4, both O(V + E), every station every track once), and the connectivity question (the union-find — the flood’s 6 merging unions and 1 refused, the after-state 2 components, the craft α(n)) — joined by the three named edges: the map stored (64 cells against 22 entries), the map walked (the queue’s levels against the stack’s depth, O(V + E)), and the component answered (the flood answered without a walk — 6 merges, 1 refusal). One exit arrow leaves for chapter 9, the synthesis: every structure on one plate, the craft census at book scale, the doorstep to Algorithms.',
    svg: ds8RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. The entry door is visible in the first station’s wording: the tree law n − 1 — 11 edges on 12 nodes, every node one parent — is the law the graph drops, and what the drop buys is visible in the same station: 11 edges on 8 stations, cycles allowed, the ring of five standing as the witness. The map stored is visible in the second station’s two readings: 64 cells with 22 non-zero and 42 zero, or 22 entries riding the tracks — the sparse census the list wins. The map walked is visible in the third station’s two disciplines: the frontier census 1 / 3 / 4 with the whole network within two hops, and the stack’s dive — both touching every station and every track once. The component answered is visible in the fourth station’s ledger: 6 merging unions, 1 refused — the ring’s closing track — and the after-state of 2 components, each query priced at α(n). And the exit is visible in the question the union-find leaves open: which structure answers which question, at what price, across the whole book — chapter 9’s synthesis, and its far door, the Algorithms families.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the unit as four unrelated tricks',
    text: 'The standing misreading of a four-seat unit is to file its seats as four separable tricks — “the vocabulary, the two adjacency storages, the two searches, the merge structure” — and then to reach for the right file by memory. The map refuses the filing cabinet: this is one network under four questions, and each station is meaningless without the one before it. A matrix you cannot trace to the map’s census is just a grid of cells — the 22 non-zero exist only because eleven tracks each write a symmetric pair. A walk order you cannot trace to the stored lists is just a list of names — the BFS order comes from processing the lists in queue order, the DFS order from following them recursively, in exactly the stored order. And a union-find you cannot trace to the flood is just a party trick — the six merges and the one refusal are the seven surviving tracks’ connectivity, nothing else. The register’s questions are built the other way round: given the drawing, produce the census, the order, the after-state — each answer traces back to the map. Drop a rung and the ladder above it is decoration.',
  },

  {
    kind: 'table',
    caption: 'The edges of the concept map — the inherited entry, the unit’s own three named edges, and the exit — each with the exact hand-off it carries and the number that rides it.',
    head: ['The edge', 'Runs', 'The exact hand-off', 'The number that rides it'],
    rows: [
      ['the law dropped — entry', 'ch.5 → the idea', 'the tree law n − 1 set aside: one parent replaced by any adjacency, cycles allowed', '11 edges on 8 stations against 7 allowed — the ring of five the standing witness'],
      ['the map stored', 'the idea → the representation', 'the drawing must become data: a cell for every possible track, or an entry for every existing one', 'the matrix 64 cells / 22 non-zero / 42 zero against the list’s 22 entries'],
      ['the map walked', 'the representation → the walk', 'which stations can the parcels reach, and in what order: the queue’s frontier against the stack’s dive', 'the frontier census 1 / 3 / 4 · both walks O(V + E)'],
      ['the component answered', 'the walk → the connectivity question', 'reachability proved by walking is re-paid every flood; the union-find answers “same component?” without one', '6 merging unions · 1 refused (Ambavane–Fagane, the ring’s closing track) · α(n)'],
      ['the exit — forward', 'the connectivity question → ch.9', 'every structure on one plate with its prices; the families that ride them named at the Algorithms door', 'the graph’s V + E against the earlier structures’ n — the fold the synthesis opens'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Ride the map — the hand-offs in numbers',
    steps: [
      'Take the entry first: the tree law n − 1 — a tree on 8 nodes carries exactly 7 edges, and 11 edges on 12 nodes in the seat’s own contrasting picture — is the law the graph drops; the drop buys 11 edges on 8 stations, cycles allowed, and the ring of five is the bought freedom standing visible.',
      'So, cross the map stored: the drawing must become data, and the census prices both storages — the matrix reserves V² = 64 cells and fills 22 (the 2 × 11 symmetric pairs, 42 zero, the diagonal empty); the list pays 2E = 22 entries in 8 chains and wins the sparse census — with the queries split: the edge test one cell read on the matrix, the degree one list-length on the list.',
      'Now, cross the map walked: the stored lists are the walks’ fuel — the queue processes them FIFO and the frontier census 1 / 3 / 4 falls out (level 0 Ambavane; level 1 Bhorgiri, Cheladi, Fagane; level 2 the other four); the stack follows them deepest-first and the dive Ambavane → Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane falls out — both O(V + E), every station and every track once.',
      'Check the component answered: the flood severs the four cross-zone tracks, and over the 7 survivors the union-find runs 6 merging unions with 1 refusal — Ambavane–Fagane, the ring’s closing track, refused because both ends already sit in the West+North set — the answer priced at α(n), no walk required.',
      'Hence the exit: the union-find’s refusal is the cycle met again — the freedom 8.1 bought, priced by 8.4 — and the question left at the door is the fold: which structure answers which question, at what price, across the whole book. Chapter 9’s synthesis, with the Algorithms families waiting past it.',
    ],
    answer: 'The ride in one line: the law dropped (11 edges on 8 stations, the ring) → the map stored (64 / 22 / 42 against 22 entries, the queries split) → the map walked (levels 1 / 3 / 4; the dive; O(V + E)) → the component answered (6 merges, 1 refused, 2 components, α(n)) → the exit (chapter 9’s synthesis, the Algorithms doorstep).',
  },
]
