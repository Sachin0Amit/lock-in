import type { Lesson } from '../../src/data/library/types'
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
    text: 'Unit 7’s completion review stood at a signed door. The sign read: chapter 8 will drop the tree’s law and keep the branches. This unit is the other side of that door. And it opens the book’s third act. Count the lessons with me. Four content seats plus this review make five. Lesson 8.1 gave the graph its idea and its vocabulary. Lesson 8.2 gave the map its two storages. Lesson 8.3 gave the network its two walks. Lesson 8.4 gave the flood its near-constant answer. And lesson 8.R — this review — makes you recite all four, until the witnesses answer before you think. Chapter 5 refined one structure six times. Chapter 7 compressed the array’s address into one probe. Chapter 8 is different. It builds the book’s first structure that is not a container at all: a set of stations joined by tracks. No key to hash. No order to keep. It is the connectivity unit — the connection unit — because connection is the only question this structure owns. And each seat exists for one reason: the seat before it left a connection question the drawing could not answer. Say the four seat numbers out loud — 8.1, 8.2, 8.3, 8.4 — before you read on.',
  },

  {
    kind: 'para',
    text: 'The world is the Amba Valley Railway’s monsoon maintenance map. One short paragraph can name its two events. Event one is the map. Eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi — joined by eleven tracks. Among them rides the ring of five, closing Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane. That ring is a cycle — the walk the tree forbids. Event two is the flood. The monsoon severs four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan. Seven tracks survive. And one question is left, a question the drawing cannot answer at a glance: can the parcels still reach Ambavane? Every witness this review re-runs rides one of those two events. And no number below is borrowed from any textbook. The valley computed them first. Keep the map and the flood in your pocket; every drill below rides one of them.',
  },

  {
    kind: 'para',
    text: 'Now recite the unit’s four receipts, and recite them exactly. A review that cannot name what it owes is only a summary. 8.1’s receipt is the census and the handshake. The degree census — Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — sums to 22 = 2 × 11. Every track counted at both its ends. 8.2’s receipt is the storage arithmetic. The matrix’s 64 cells carry 22 non-zero and 42 zero, with the diagonal empty — against the list’s 22 entries riding the tracks. 8.3’s receipt is the two orders. Breadth-first from Ambavane visits Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan, with the frontier census 1 / 3 / 4 — the whole network within two hops. Depth-first visits Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the same eight stations under the other discipline. Both walks O(V + E). 8.4’s receipt is the flood’s verdict. Over the seven surviving tracks, the union-find runs six merging unions and refuses one — Ambavane–Fagane, the ring’s closing track. Two components are left: the East pair [Dhamane, Ekveera] and the six-station West+North. Four receipts, four seats, one network.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'graph', def: 'a set V of vertices joined by a set E of edges — stations joined by tracks. The maintenance map itself: 8 stations, 11 tracks, neither a key nor an order inside. Adjacency — who shares a track with whom — is the whole content' },
      { term: 'vertex', def: 'one station of the network — one of the map’s eight, from Ambavane to Hadshi' },
      { term: 'edge', def: 'a track joining two stations — undirected on this railway: the track is the same in both directions, so each of the eleven is counted at both its ends' },
      { term: 'degree', def: 'how many track-ends sit at one station — the census 3, 2, 3, 3, 3, 3, 3, 2 over the eight stations, summing to 22' },
      { term: 'adjacency', def: 'the direct neighbourhood — which stations share a track with which. It is the relation the whole chapter stores, walks and merges' },
      { term: 'path', def: 'a chain of tracks leading from one station to another — the parcels’ route is a path' },
      { term: 'cycle', def: 'a path that closes on itself, repeating no track — the ring Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane, the walk the tree forbids' },
      { term: 'connected', def: 'every station can reach every other over the tracks — the map before the flood is one connected whole' },
      { term: 'component', def: 'a biggest-possible set of stations that can still reach each other — after the flood there are exactly two: the East pair and the six-station West+North' },
      { term: 'adjacency matrix', def: 'the V × V storage grid — one cell for every possible track. 64 cells on the map, 22 non-zero (the 2 × 11 symmetric pairs), 42 zero, the diagonal empty because no self-tracks exist. The edge test is one cell read' },
      { term: 'adjacency list', def: 'the per-station neighbourhood chain — one little chain of neighbours per station. 22 entries in all (2E), Ambavane’s [Bhorgiri, Cheladi, Fagane] first; the degree is the list’s length' },
      { term: 'breadth-first search', def: 'the queue’s walk — visit the near neighbours first, then the next ring outward, level by level. From Ambavane the frontier census is 1 / 3 / 4, the whole network within two hops' },
      { term: 'depth-first search', def: 'the stack’s walk — take the deepest unvisited offer first, and back out only when the track ends. Ch.5’s recursion at work on the graph' },
      { term: 'disjoint set (union-find)', def: 'the structure that answers “same component?” without walking. FIND names the component; UNION merges two. The flood’s verdict in six merges and one refusal' },
      { term: 'path compression', def: 'FIND’s craft — after the walk, every station on the path is re-pointed at the root, so the next FIND along the same lane rides one hop' },
      { term: 'union by rank', def: 'UNION’s craft — the shorter tree is hung under the taller’s root, so the forest stays shallow' },
      { term: 'inverse Ackermann α(n)', def: 'the amortized bound on FIND and UNION with both crafts — a function that grows so slowly it stays under 5 for any addressable n. Effectively constant; the proof is not needed here' },
      { term: 'handshake law', def: 'the degree census’s engine: Σ deg(v) = 2E — every track contributes two stubs, so the degrees must sum to twice the edge count. 22 = 2 × 11 on the map' },
    ],
  },

  {
    kind: 'table',
    caption: 'The unit census — four content seats and the review, each with its flagship witnesses and its one-line law. Every number comes back in this review’s witness section, re-walked hop by hop.',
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
    text: 'Read the table the way an auditor would. Go column by column. The seat names are the unit’s table of contents, word for word. The witnesses are concrete. Not “a graph of n vertices” — eight named stations, eleven named tracks, a degree census that sums to 22, a matrix whose 42 zeros are the honest price of 64 fixed cells, a walk ledger that names every dequeue, a flood that names every severed track. And every count was computed, not asserted, by the seat that owns it. Now read the law column as the unit’s spine, in five sentences. The map is the drawing, and the handshake counts every track twice. The matrix buys the one-read edge test with V² cells, while the list pays only for tracks that exist. The queue’s frontier is the level census, and the stack’s walk is the recursion. The union-find answers the component question without a walk. And this review exists for one job: to make the whole recitation answer before you think. Which row is yours to recite tonight? The one you got wrong.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit opens the book’s third act',
    text: 'Count the acts first — the count is a clue. The book’s first act — chapters 1 through 4 — built the foundations: the complexity contract, the array, the linked list, the two disciplined ends. The second act — chapters 5 through 7 — gave the array’s successors three laws. Chapter 5 gave the search trees order. Chapter 6 gave the heap priority. Chapter 7 gave the hash address — the named key found in one probe. The third act opens here. Its structures are not containers at all. The graph keeps no key, no order and no cell array. It keeps a relation — adjacency, who-touches-whom — and every question it owns is a connection question. And who owns what? The Mathematics shelf’s Discrete Mathematics owns the graph theory — isomorphism, the theorems — cross-referenced, never duplicated. This book owns the engineering: the representations, the walks, the union-find’s craft. The Algorithms book owns the families that ride these structures — Kruskal’s spanning tree rides the union-find, Dijkstra’s shortest path rides the priority queue — named at the doorstep, never duplicated here. And the GATE CSE Section 4 register carries this unit’s four craft families as standing questions: the handshake arithmetic, the representation census, the order and level censuses, the after-state unions.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, read aloud',
    steps: [
      'Take 8.1 first: the network census — 8 stations, 11 tracks, the map IS the drawing. Then the handshake: the degree census Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 sums to $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 \\times 11$ — every track counted at both its ends. The ring of five — Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — is the cycle the tree law n − 1 forbids. And the engine’s union-find over all 11 tracks confirms one component: 7 merging unions, 4 refused as redundant.',
      'So, 8.2 stores the map twice. The matrix: 64 cells, 22 non-zero (2 × 11 symmetric pairs), 42 zero, the diagonal empty — no self-tracks. The list: 22 entries in 8 chains, Ambavane’s [Bhorgiri, Cheladi, Fagane] first, riding ch.3’s pointer craft. And the space census: the list’s 22 entries against the matrix’s 64 cells on this sparse map.',
      'Now, 8.3 walks the stored map both ways. The queue’s discipline from Ambavane: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — the frontier census 1 / 3 / 4, the whole network within two hops. The stack’s discipline: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — one dive and seven back-outs. Both walks visit all 8. Both O(V + E).',
      'Check 8.4’s flood. The monsoon severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — 7 survivors. The union-find answers over them: 6 merging unions, the component count 8 → 2, and 1 REFUSED — Ambavane–Fagane, the ring’s closing track, both ends already connected.',
      'Hence the after-state and the answer in one breath. Two components: the East pair [Dhamane, Ekveera] isolated; the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] still one. The parcels reach Ambavane from every western station, but from neither eastern one. And the verdict is priced at the near-constant α(n).',
    ],
    answer: 'The unit’s receipts: the census 8 / 11 with the handshake 22 = 2 × 11 and the ring of five; the matrix 64 / 22 / 42 against the list’s 22 entries; the BFS order with levels 1 / 3 / 4 and the DFS order, both O(V + E); the flood’s 7 survivors, 6 merging unions and 1 refused ring track; the 2-component after-state — the East pair isolated, the West+North one.',
  },

  { kind: 'heading', text: 'The concept map — four stations, three named edges' },

  {
    kind: 'para',
    text: 'An honest review map is not a decoration. It is a check of which idea needs which. So fix the grammar before the drawing. A station is a concept. It is in the map for one reason: the station before it left a door open. An edge is that door. It is the precise, nameable reason the next concept had to exist — the question the previous structure could receive, but could not answer. This unit owns four stations — the idea (the network), the representation (the matrix against the list), the walk (BFS against DFS), the connectivity question (the union-find) — joined by three named edges. And no unit starts from nothing. So the map has an inherited door at its entry: chapter 5’s search tree, the tree law n − 1, feeds the first station through the door the graph opens by dropping that law. One exit arrow leaves the far end, for chapter 9’s synthesis. Learn the three named edges, and you can rebuild the whole chapter’s plot from an empty page. Now count with me: four stations inside, one door in, one arrow out.',
  },

  {
    kind: 'para',
    text: 'Name the three edges now, before any drawing. Each name is a sentence of chapter history. **The map stored** runs from the idea to the representation. The map exists as a drawing, but a program cannot walk ink. The network must become data. And the census that follows is the matrix’s 64 cells against the list’s 22 entries. **The map walked** runs from the representation to the traversal. Stored data answers no reachability question by just sitting there. The parcels inspector needs an order to visit. And the queue’s breadth and the stack’s depth are the two disciplines, both priced O(V + E) on the list. **The component answered** runs from the traversal to the union-find. Both walks prove reachability by walking. That is honest, but it pays the whole walk every time the monsoon changes the map. The flood’s question — “still connected?” — wants an answer that does not re-walk. And the union-find gives it: six merging unions, one refused, the verdict in near-constant craft. Three edges, three sentences, and the unit in one line: a network, stored, walked, answered. Say the three names once more: the map stored, the map walked, the component answered.',
  },

  {
    kind: 'figure',
    caption: 'The unit’s concept map, drawn as the valley’s own four-station line. Chapter 5’s search tree stands at the door as the inherited law — the tree law n − 1, 11 edges on 12 nodes, one parent each — feeding the idea station through the entry edge labelled the law dropped: cycles allowed, 11 edges on 8 stations. Inside the dashed unit boundary, four stations read down the line. The idea: the network — the map IS the drawing, 8 stations, 11 tracks, 22 = 2 × 11, the ring of five. The representation: the matrix against the list — 64 cells, 22 non-zero, 42 zero, the list’s 22 entries riding the tracks. The walk: BFS’s queue against DFS’s stack — the frontier levels 1 / 3 / 4, both O(V + E), every station every track once. And the connectivity question: the union-find — the flood’s 6 merging unions and 1 refused, the after-state 2 components, the craft α(n). Three named edges join the stations: the map stored (64 cells against 22 entries), the map walked (the queue’s levels against the stack’s depth, O(V + E)), and the component answered (the flood answered without a walk — 6 merges, 1 refusal). One exit arrow leaves for chapter 9, the synthesis: every structure on one plate, the craft census at book scale, the doorstep to Algorithms.',
    svg: ds8RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. The entry door is visible in the first station’s wording. The tree law n − 1 — 11 edges on 12 nodes, every node one parent — is the law the graph drops. And what the drop buys is visible in the same station: 11 edges on 8 stations, cycles allowed, the ring of five standing as the witness. The map stored is visible in the second station’s two readings: 64 cells with 22 non-zero and 42 zero, or 22 entries riding the tracks — the sparse census the list wins. The map walked is visible in the third station’s two disciplines: the frontier census 1 / 3 / 4 with the whole network within two hops, and the stack’s dive — both touching every station and every track once. The component answered is visible in the fourth station’s ledger: 6 merging unions, 1 refused — the ring’s closing track — and the after-state of 2 components, each query priced at α(n). And the exit is visible in the question the union-find leaves open: which structure answers which question, at what price, across the whole book? That is chapter 9’s synthesis, and its far door, the Algorithms families. One drawing, three edges — and every number on it true.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the unit as four unrelated tricks',
    text: 'The standing misreading of a four-seat unit is to file its seats as four separable tricks — “the vocabulary, the two adjacency storages, the two searches, the merge structure” — and then to reach for the right file by memory. The map refuses the filing cabinet. This is one network under four questions, and each station is meaningless without the one before it. A matrix you cannot trace to the map’s census is just a grid of cells. The 22 non-zero exist only because eleven tracks each write a symmetric pair. A walk order you cannot trace to the stored lists is just a list of names. The BFS order comes from processing the lists in queue order. The DFS order comes from following them recursively, in exactly the stored order. And a union-find you cannot trace to the flood is just a party trick. The six merges and the one refusal are the seven surviving tracks’ connectivity, nothing else. The register’s questions are built the other way round: given the drawing, produce the census, the order, the after-state — each answer traces back to the map. Drop a rung, and the ladder above it is decoration. One network, four questions: say it until it sounds true.',
  },

  {
    kind: 'table',
    caption: 'The edges of the concept map — the inherited entry, the unit’s own three named edges, and the exit. Each row carries the exact hand-off, and the number that rides it.',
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
      'Take the entry first. The tree law n − 1 — a tree on 8 nodes carries exactly 7 edges, and 11 edges on 12 nodes in the seat’s own contrasting picture — is the law the graph drops. The drop buys 11 edges on 8 stations, cycles allowed. And the ring of five is the bought freedom, standing visible.',
      'So, cross the map stored. The drawing must become data, and the census prices both storages. The matrix reserves V² = 64 cells and fills 22 — the 2 × 11 symmetric pairs, 42 zero, the diagonal empty. The list pays 2E = 22 entries in 8 chains and wins the sparse census. And the queries split: the edge test is one cell read on the matrix; the degree is one list-length on the list.',
      'Now, cross the map walked. The stored lists are the walks’ fuel. The queue processes them FIFO, and the frontier census 1 / 3 / 4 falls out — level 0 Ambavane; level 1 Bhorgiri, Cheladi, Fagane; level 2 the other four. The stack follows them deepest-first, and the dive Ambavane → Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane falls out. Both O(V + E): every station and every track once.',
      'Check the component answered. The flood severs the four cross-zone tracks. Over the 7 survivors the union-find runs 6 merging unions with 1 refusal — Ambavane–Fagane, the ring’s closing track, refused because both ends already sit in the West+North set. The answer is priced at α(n). No walk required.',
      'Hence the exit. The union-find’s refusal is the cycle met again — the freedom 8.1 bought, priced by 8.4. The question left at the door is the fold: which structure answers which question, at what price, across the whole book? Chapter 9’s synthesis, with the Algorithms families waiting past it.',
    ],
    answer: 'The ride in one line: the law dropped (11 edges on 8 stations, the ring) → the map stored (64 / 22 / 42 against 22 entries, the queries split) → the map walked (levels 1 / 3 / 4; the dive; O(V + E)) → the component answered (6 merges, 1 refused, 2 components, α(n)) → the exit (chapter 9’s synthesis, the Algorithms doorstep).',
  },
]

/* Seat 8.R — “Unit 8 Completion Review”. Part B: the MIDDLE third —
   THE WITNESSES RE-RUN, every content pin re-walked as a review drill:
   the 8-station/11-track census with the degree census and the handshake
   22 = 2E (the degree table, the formula, Illustration 3); the cycle
   ring of five against the tree law n − 1 (Illustration 4); the matrix
   64/22/42 with the empty diagonal (Illustration 5); the list’s 22
   entries, all eight chains recited (the list table, Illustration 6); the
   space price and the two queries priced (the choice table, the dense
   honesty callout); the BFS order from Ambavane with the frontier levels
   1/3/4 (the queue ledger, the BFS algorithm, Illustration 7); the DFS
   order — one dive, seven back-outs (the DFS algorithm, Illustration 8,
   the order honesty); the flood’s four severed cross-zone tracks and
   seven survivors (the flood census table); the union ledger — 6 merging
   unions and 1 REFUSED ring track (Illustration 9); and the 2-component
   after-state with the craft recited (Illustration 10, the Kruskal
   doorstep callout). */

export const blocks8Rb: Block[] = [
  { kind: 'heading', text: 'The witnesses re-run — every receipt walked again' },

  {
    kind: 'para',
    text: 'A review that merely lists its numbers would be a table of contents wearing a hat. So this section re-runs the unit’s witnesses the way the seats first ran them: hop by hop, union by union, census by census. Treat each witness as a drill. Cover the paragraph beneath its name with your hand. Recite what you believe the numbers were. Then check. The recital you get wrong is the seat to reopen tonight. The recital you get right costs thirty seconds. Every number below was first computed in a content seat of this chapter. Nothing new is derived here except by one honest step. And nothing is asserted that the seats did not walk. Ready? Cover the first witness with your hand.',
  },

  {
    kind: 'para',
    text: 'The witnesses are the unit’s receipts, in the accountant’s sense: proof that the connectivity answers were not merely stated, but executed against the railway’s own data. The census and the handshake prove the counting laws. The ring proves the freedom the graph bought over the tree. The matrix and the list prove the storage arithmetic, and the two queries prove its consequences. The two walk ledgers prove the disciplines. And the flood’s ledger proves the union-find’s verdict — six merges, one refusal, two components. Nine receipts, and the review walks them in dependency order. The census comes first, because every witness below counts what the census counted. Nine receipts — count them as they pass.',
  },

  {
    kind: 'para',
    text: '**Witness one — the census and the handshake.** The founding witness is the map itself, treated as data: eight vertices, eleven edges. The maintenance map IS the drawing — and the first seat’s move was to stop apologising for that. Count the track-ends at each station, and the degree census falls out: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2. Six stations of degree 3. Two of degree 2. And the two degree-2 stations make a neat contrast. Hadshi rides the ring yet keeps degree 2, because the ring merely passes through her. Bhorgiri hangs off the network’s west, a spur with exactly two tracks. The census is not decoration. It is the input to the handshake law — the chapter’s first formula and the register’s first family. Now cover the census and say it before you read the table.',
  },

  {
    kind: 'table',
    caption: 'The degree census, re-run — every station’s tracks named, every track-end counted once. The bottom line is the handshake: 22 = 2 × 11. Say each row before you check it.',
    head: ['Station', 'The tracks at its door', 'Degree'],
    rows: [
      ['Ambavane', 'to Bhorgiri, to Cheladi, to Fagane', '3'],
      ['Bhorgiri', 'to Ambavane, to Dhamane', '2'],
      ['Cheladi', 'to Ambavane, to Ekveera, to Hadshi', '3'],
      ['Dhamane', 'to Bhorgiri, to Ekveera, to Ghodegoan', '3'],
      ['Ekveera', 'to Cheladi, to Dhamane, to Fagane', '3'],
      ['Fagane', 'to Ambavane, to Ekveera, to Ghodegoan', '3'],
      ['Ghodegoan', 'to Dhamane, to Fagane, to Hadshi', '3'],
      ['Hadshi', 'to Cheladi, to Ghodegoan', '2'],
      ['the census', '3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11', '22'],
    ],
  },

  {
    kind: 'formula',
    name: 'The handshake law',
    latex: '\\sum_{v \\in V} \\deg(v) = 2|E|',
    note: 'Every track has two ends, and the degree census counts each end once. So the degrees must sum to twice the edge count. On the map: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11. And the corollary the register loves: the number of odd-degree stations is always even — here six, at degree 3.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The handshake, walked to the stub',
    steps: [
      'Take the census in order: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — six stations of degree 3, two of degree 2.',
      'So, sum it: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22$ — no station skipped, no track-end dropped.',
      'Now, read the law’s right side: $2E = 2 \\times 11 = 22$ — and the two sides agree. Why? Every track contributes exactly two stubs, one at each end, and the census counts stubs.',
      'Check the corollary: the degree sum is even, and the number of odd-degree stations is even — here six at degree 3. So any census an examiner hands you with an odd sum is refusing itself.',
      'Hence the register’s fastest self-check: count the edges, double, compare — 11 tracks, 22 stubs, 22 degrees — and the handshake has audited the whole map in one line.',
    ],
    answer: '3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11 — the handshake, every track counted at both its ends; six odd-degree stations, an even count as the law demands.',
  },

  {
    kind: 'para',
    text: '**Witness two — the ring of five, and the dropped law.** The second witness is the cycle. Walk the ring with me: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → back to Ambavane. Five tracks closing a loop, every station on the loop entered once and left once. Chapter 5’s tree could not contain this walk. The tree law n − 1 says a tree on 8 nodes carries exactly 7 edges. The moment an eighth edge arrives, a cycle closes. The map carries 11 edges — four beyond the law. And the graph’s whole freedom over the tree is those four cycles made visible. The ring of five is the one the chapter names. The same freedom returns at the unit’s far end as a refusal. A cycle means two paths between the same stations, and the union-find will refuse the second path as redundant. And the theory this witness touches — isomorphism, the cycle theorems — belongs to the Mathematics shelf’s Discrete Mathematics, cross-referenced there, never duplicated here. Five tracks, one loop — say the walk out loud once.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. The ring walked hop by hop',
    steps: [
      'Take the ring’s stations in walked order: Ambavane, Cheladi, Hadshi, Ghodegoan, Fagane — five stations, and the walk promises to return.',
      'So, walk the hops: Ambavane–Cheladi (hop 1), Cheladi–Hadshi (hop 2), Hadshi–Ghodegoan (hop 3), Ghodegoan–Fagane (hop 4), Fagane–Ambavane (hop 5 — the closing hop).',
      'Now, read what the walk proves: five distinct tracks, five distinct stations, every station entered exactly once and left exactly once — a closed walk with no repetition, which is the definition of a cycle.',
      'Check it against the tree law: a tree on 8 nodes carries n − 1 = 7 edges and forbids exactly this. The map carries 11, four beyond the law. Each edge beyond the tree’s 7 closes some cycle — and the ring of five is the one the chapter names.',
      'Hence the vocabulary the ring forces — path (the five hops), cycle (the closed five) — and the graph’s freedom over ch.5: one parent replaced by any adjacency; the same ring will be refused as redundant by 8.4’s union-find, the freedom meeting its price.',
    ],
    answer: 'The ring: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — five tracks closing the loop, every station entered and left once. Against the tree law n − 1 = 7, the map’s 11 edges are four beyond — the ring the standing witness of the freedom.',
  },

  {
    kind: 'para',
    text: '**Witness three — the matrix census.** The third witness stores the map in its first storage: the 8 × 8 adjacency matrix. One cell for every ordered pair of stations — 64 cells in all. The census: 22 non-zero and 42 zero. The 22 is the handshake in storage. Each of the 11 tracks writes two cells, (u, v) and (v, u) — the symmetric pair — because the track belongs to both orderings. The 42 is the remainder: 64 − 22. And the 8 diagonal cells are empty by law, not by accident. No track joins a station to itself. No self-tracks on this railway. The fixed 64 is the price the matrix pays whatever the map holds — the space census the second seat ran, and the register’s standing arithmetic. Cover the census and recite: 64 cells, 22 non-zero, 42 zero.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The 22 non-zero cells, written twice each',
    steps: [
      'Take the grid: 8 stations index the rows and the columns — $8 \\times 8 = 64$ cells, each cell (u, v) asking “is there a track from u to v?”',
      'So, write one track: the Ambavane–Cheladi track sets cell (Ambavane, Cheladi) and cell (Cheladi, Ambavane) — one track, two cells, the symmetric pair; the undirected map writes every track twice.',
      'Now, count the census: 11 tracks × 2 symmetric cells = 22 non-zero, and $64 - 22 = 42$ zero — the trackless cells the sparse map cannot avoid.',
      'Check the diagonal: the 8 cells (Ambavane, Ambavane) through (Hadshi, Hadshi) sit empty — no self-tracks on this railway — so the diagonal is zero by law, not by weather.',
      'Hence the fixed bill: the matrix pays V² = 64 cells whatever the tracks hold — 42 of them trackless zeros here — which is the space price the list refuses to pay, and the register’s standing census: 64 cells, 22 non-zero, 42 zero.',
    ],
    answer: '64 cells; 22 non-zero — the 2 × 11 symmetric pairs; 42 zero; the diagonal empty. The matrix’s bill is fixed at V² = 64 whatever the tracks — the space price the sparse census names.',
  },

  {
    kind: 'para',
    text: '**Witness four — the list census.** The fourth witness is the second storage: the adjacency list. One chain of neighbours per station, riding chapter 3’s pointer craft — every entry a node, every head a station. The census is eight lists totalling 22 entries. And the total is the handshake a third time: every track appears in exactly two lists, once at each end. Read the lists in census order — Ambavane’s [Bhorgiri, Cheladi, Fagane], Bhorgiri’s [Ambavane, Dhamane], Cheladi’s [Ambavane, Ekveera, Hadshi], and the rest below. And notice what each list IS. The degree is the length. The neighbours are the entries. And the walk disciplines of 8.3 will process exactly these lists, in exactly this stored order. The storage is not neutral bookkeeping. The order inside each list decides the order inside each walk. Say the first three lists from memory before the table checks you.',
  },

  {
    kind: 'table',
    caption: 'The adjacency lists, re-run — the eight chains in census order. The bottom line is the handshake in storage: 22 entries = 2E. Read them down, then cover the column.',
    head: ['Station', 'Its adjacency list', 'Entries'],
    rows: [
      ['Ambavane', '[Bhorgiri, Cheladi, Fagane]', '3'],
      ['Bhorgiri', '[Ambavane, Dhamane]', '2'],
      ['Cheladi', '[Ambavane, Ekveera, Hadshi]', '3'],
      ['Dhamane', '[Bhorgiri, Ekveera, Ghodegoan]', '3'],
      ['Ekveera', '[Cheladi, Dhamane, Fagane]', '3'],
      ['Fagane', '[Ambavane, Ekveera, Ghodegoan]', '3'],
      ['Ghodegoan', '[Dhamane, Fagane, Hadshi]', '3'],
      ['Hadshi', '[Cheladi, Ghodegoan]', '2'],
      ['the total', '22 entries = 2E — every track in exactly two lists', '22'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 6. The list census, recited chain by chain',
    steps: [
      'Take the lists in census order: Ambavane’s [Bhorgiri, Cheladi, Fagane] — three entries; Bhorgiri’s [Ambavane, Dhamane] — two; Cheladi’s [Ambavane, Ekveera, Hadshi] — three.',
      'So, continue through the east and the south: Dhamane’s [Bhorgiri, Ekveera, Ghodegoan], Ekveera’s [Cheladi, Dhamane, Fagane], Fagane’s [Ambavane, Ekveera, Ghodegoan] — three each; Ghodegoan’s [Dhamane, Fagane, Hadshi] — three; Hadshi’s [Cheladi, Ghodegoan] — two.',
      'Now, total the entries: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2E$ — the handshake a third time, now in storage: every track appears in exactly two lists, once at each end.',
      'Check what each list IS: the length is the degree — Ambavane’s 3 entries, degree 3, the O(1) degree query — and the entries are the neighbours the walks will process in exactly this stored order.',
      'Hence the storage’s honesty: the list pays only for tracks that exist — 22 entries plus 8 heads, V + 2E — and on this sparse map that beats the matrix’s fixed 64; the walk orders of 8.3 were already sleeping inside these lists.',
    ],
    answer: 'Eight lists totalling 22 entries = 2E — every track in exactly two lists. The length is the degree, the entries are the walks’ fuel; the space is V + 2E, the sparse winner.',
  },

  {
    kind: 'para',
    text: '**Witness five — the price and the two queries.** The fifth witness is the arithmetic the two storages force. First the space price. The matrix pays V² = 64 cells whatever the tracks — on this sparse map, 42 of them trackless zeros. The list pays V + 2E = 8 heads + 22 entries = 30 units, riding only the tracks that exist. So the list wins the sparse census: 22 entries against 64 cells. Now the two queries. The edge query — “is there a track Ambavane–Fagane?” — is one cell read on the matrix, O(1), but a walk down Ambavane’s three entries on the list, O(deg). The degree query is the mirror. The matrix must walk Ambavane’s whole row — 8 cells scanned for 3 hits, O(V) — while the list answers with its length the moment the head is in hand, O(1). The choice table is the honest summary: neither storage wins outright. The workload’s own questions pick the winner. Which query does your own work ask more often? That one picks your storage.',
  },

  {
    kind: 'table',
    caption: 'The choice table, re-run — the two storages priced on space, on the edge test, on the degree query. The workload’s questions pick the winner. Say the winner of each row before you check.',
    head: ['The question', 'The matrix', 'The list'],
    rows: [
      ['the space', 'V² = 64 cells — fixed, whatever the tracks', 'V + 2E = 8 heads + 22 entries = 30 units'],
      ['the edge test — is there a track Ambavane–Fagane?', 'one cell read — O(1)', 'walks the 3 entries — O(deg)'],
      ['the degree query — Ambavane’s degree?', 'a row walk: 8 cells scanned, 3 hits — O(V)', 'the length IS the degree — O(1)'],
      ['the sparse census', '42 trackless zeros of 64 — the waste', '22 entries riding the tracks — the list wins'],
      ['the dense counter-case', 'every pair tracked: 56 of 64 cells honest', '2E = 56 entries — the lead gone'],
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The dense honesty — the list’s win is a fact about this map, not a law about graphs',
    text: 'Play a what-if with me. Suppose every pair of the eight stations were tracked — 28 tracks, the dense network. Then the matrix’s 64 cells would carry 56 non-zero, with only the 8 diagonal cells idle. That is honest structure, not waste, because the reserved cell is the stored edge. The list on the same dense network would carry 2E = 56 entries plus its 8 heads, and it would lose the lead it owns here. So the rule the register quotes: sparse networks ride the list; dense networks can afford the matrix. And the maintenance map — 11 tracks on 28 possible pairs — is sparse. The list is its storage, and the traversals’ O(V + E) economy rides it. The two queries keep their split either way. The edge test stays one cell read on the matrix. The degree stays the list’s length. The choice table’s columns are about the workload, and only its space row is about the density.',
  },

  {
    kind: 'para',
    text: '**Witness six — the BFS ledger.** The sixth witness is the first walk: breadth-first search from Ambavane, the queue’s discipline — chapter 4’s ring at work on the graph. The visit order: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan. Now the frontier census. Level 0 holds Ambavane alone. Level 1 holds Bhorgiri, Cheladi and Fagane — the three entries of Ambavane’s list. Level 2 holds Dhamane, Ekveera, Ghodegoan and Hadshi. The whole network within two hops of Ambavane — the census 1 / 3 / 4. The ledger below re-walks the queue step by step. And the law it demonstrates is the deepest one in the seat: the FIFO queue does not merely record the walk. The frontier IS the level census — each level discovered exactly one hop beyond the last. Recite the census before the ledger walks it: 1, then 3, then 4.',
  },

  {
    kind: 'table',
    caption: 'The BFS queue ledger, re-run — every dequeue named, every discovery credited to the list that offered it. The visit order is the dequeue order. Cover the discoveries and re-walk the queue.',
    head: ['Step', 'The dequeue', 'The discoveries (from the list)', 'The level'],
    rows: [
      ['start', '—', 'Ambavane enqueued', 'level 0'],
      ['1', 'Ambavane', 'Bhorgiri, Cheladi, Fagane', 'level 1'],
      ['2', 'Bhorgiri', 'Dhamane', 'level 2'],
      ['3', 'Cheladi', 'Ekveera, Hadshi', 'level 2'],
      ['4', 'Fagane', 'Ghodegoan', 'level 2'],
      ['5', 'Dhamane', 'none left to find', '—'],
      ['6', 'Ekveera', 'none left to find', '—'],
      ['7', 'Hadshi', 'none left to find', '—'],
      ['8', 'Ghodegoan', 'none left to find', '—'],
    ],
  },

  {
    kind: 'algorithm',
    title: 'BFS — the queue’s discipline, from Ambavane',
    lines: [
      { code: 'BFS(G, s)                      — s = Ambavane, level 0', note: 'the frontier seed' },
      { code: '  mark s discovered; level[s] ← 0', note: 'the only level-0 station' },
      { code: '  ENQUEUE(Q, s)', note: 'ch.4’s ring begins its work' },
      { code: '  while Q is not empty:', note: 'the frontier drains, level by level' },
      { code: '    u ← DEQUEUE(Q)', note: 'the earliest discovered leaves first — FIFO' },
      { code: '    for each v in Adj[u]:', note: 'the adjacency list at work, in stored order' },
      { code: '      if v not discovered:', note: 'the census guards the double-visit' },
      { code: '        mark v discovered; level[v] ← level[u] + 1', note: 'the frontier IS the level census' },
      { code: '        ENQUEUE(Q, v)', note: 'the next level queues behind this one' },
    ],
    note: 'On the maintenance map from Ambavane, the ledger visits Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — the frontier census 1 / 3 / 4, the whole network within two hops — at O(V + E): every station dequeued once, every track touched once.',
  },

  {
    kind: 'example',
    title: 'Illustration 7. The BFS walk, hop by hop',
    steps: [
      'Take the start: Ambavane is discovered and enqueued at level 0 — the queue holds [Ambavane], and the frontier census begins 1.',
      'So, dequeue Ambavane: her list [Bhorgiri, Cheladi, Fagane] offers three undiscovered stations — all three enqueue at level 1, the census reads 1 / 3, and the queue holds [Bhorgiri, Cheladi, Fagane].',
      'Now, dequeue the level-1 stations in order: Bhorgiri’s [Ambavane, Dhamane] finds Dhamane new — level 2. Cheladi’s [Ambavane, Ekveera, Hadshi] finds Ekveera and Hadshi new — level 2. Fagane’s [Ambavane, Ekveera, Ghodegoan] finds Ghodegoan new — level 2. And the census closes at 1 / 3 / 4.',
      'Check the draining dequeues: Dhamane, Ekveera, Hadshi and Ghodegoan each dequeue in FIFO order and find nothing new — every neighbour already discovered. So the visit order is Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan.',
      'Hence the reading the register wants: the order is the queue’s discipline — ch.4’s ring at work — and the frontier IS the level census: level 0 Ambavane; level 1 Bhorgiri, Cheladi, Fagane; level 2 Dhamane, Ekveera, Ghodegoan, Hadshi — the whole network within two hops, at O(V + E).',
    ],
    answer: 'BFS from Ambavane: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — levels 0 / 1 / 2 with the frontier census 1 / 3 / 4, the whole network within two hops, at O(V + E).',
  },

  {
    kind: 'para',
    text: '**Witness seven — the DFS walk.** The seventh witness is the second walk: depth-first search from Ambavane, the stack’s discipline — ch.5’s recursion at work on the graph. The deepest unvisited offer is taken first. The back-out comes only when the track ends. The visit order: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. Read the order as one dive and seven back-outs. The dive follows the first unvisited offer at every station. Ambavane’s list offers Bhorgiri. Bhorgiri’s offers Dhamane. Dhamane’s offers Ekveera. Ekveera’s offers Cheladi. Cheladi’s offers Hadshi. Hadshi’s offers Ghodegoan. Ghodegoan’s offers Fagane. Eight stations deep before the first return. And the back-outs then run Fagane → Ghodegoan → Hadshi → Cheladi → Ekveera → Dhamane → Bhorgiri → Ambavane, with every remaining offer already visited. One network, one start, two disciplines: the queue rippled level by level; the stack dived. One dive, seven back-outs — count them with me.',
  },

  {
    kind: 'algorithm',
    title: 'DFS — the stack’s discipline, from Ambavane',
    lines: [
      { code: 'DFS(G, u)                      — from u = Ambavane', note: 'the recursive go' },
      { code: '  mark u visited', note: 'the census guards the loop' },
      { code: '  for each v in Adj[u]:', note: 'the stored order of the list rules' },
      { code: '    if v not visited:', note: 'the deepest unvisited offer first' },
      { code: '      DFS(G, v)', note: 'dive — return only when v’s whole reach is visited' },
      { code: '  return                        — the back-out', note: 'the stack unwinds one frame' },
    ],
    note: 'On the map from Ambavane: one dive through all eight stations — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — then seven back-outs. O(V + E): every station visited once, every track touched once.',
  },

  {
    kind: 'example',
    title: 'Illustration 8. The DFS walk, vertex by vertex',
    steps: [
      'Take the start: Ambavane visited; her list [Bhorgiri, Cheladi, Fagane] offers Bhorgiri first — the walk dives without a glance at the other two.',
      'So, follow the dive: Bhorgiri visited; his [Ambavane, Dhamane] offers Dhamane — dive. Dhamane’s [Bhorgiri, Ekveera, Ghodegoan] offers Ekveera — dive. Ekveera’s [Cheladi, Dhamane, Fagane] offers Cheladi — dive. Cheladi’s [Ambavane, Ekveera, Hadshi] offers Hadshi — dive. Hadshi’s [Cheladi, Ghodegoan] offers Ghodegoan — dive. Ghodegoan’s [Dhamane, Fagane, Hadshi] offers Fagane — dive. Fagane visited.',
      'Now, count the dive: eight stations in one straight chain — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the recursion reaching depth 8 before its first return.',
      'Check the back-outs: Fagane’s remaining offers are visited, so return. Ghodegoan’s are visited, return. And so on back through Hadshi, Cheladi, Ekveera, Dhamane and Bhorgiri — seven returns, each frame finding nothing new, until Ambavane’s own remaining offers (Cheladi, Fagane) are visited too and the walk closes.',
      'Hence the discipline named: the stack’s — ch.5’s recursive go at work on the graph, the deepest unvisited offer first, the back-out only when the track ends — the same eight stations the queue found, found again in the other order, at the same O(V + E).',
    ],
    answer: 'DFS from Ambavane: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — one dive to depth 8, then seven back-outs; the stack’s discipline, O(V + E).',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The order honesty — two disciplines, one reachability',
    text: 'Set the two orders side by side. The honesty is structural, not coincidental. Both walks visit exactly the eight stations of Ambavane’s component — the same reachability — because both walks follow the same tracks and guard against the same double-visits. The difference is discipline, not coverage. BFS’s frontier IS the level census — the queue holds one level while it discovers the next. DFS’s walk IS the recursion — one deep chain with back-outs, and no level census at all. And the cost agrees: every station is visited once and every track is touched once on the list representation. So both walks are O(V + E) — 8 + 11 on this map. The register’s standing question exploits exactly this: given a drawn graph and a start, produce either order. And the producer must be the discipline, never memory.',
  },

  {
    kind: 'para',
    text: '**Witness eight — the flood and the unions.** The eighth witness is the event. The monsoon severs four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan. Seven tracks survive: the ring’s five (Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane), the west spur Ambavane–Bhorgiri, and the East’s own Dhamane–Ekveera. Over the seven survivors, the union-find answers the flood’s question. The ledger: six merging unions — the component count falls 8 → 7 → 6 → 5 → 4 → 3 → 2 — and one REFUSED: Ambavane–Fagane, the ring’s closing track. Its FIND reads the same root at both ends: both stations are already connected by the ring’s other four tracks. The refusal is the cycle refusing itself — the redundancy the graph’s freedom bought in 8.1, met by the structure that answers connectivity without walking. Six yeses and one no — that is the whole ledger.',
  },

  {
    kind: 'table',
    caption: 'The flood census, re-run — all eleven tracks named with their fate. Seven survive, four are severed, and every severed track is cross-zone. Say each fate before you check it.',
    head: ['The track', 'After the monsoon', 'The zone it served'],
    rows: [
      ['Ambavane–Bhorgiri', 'survives', 'inside the West+North'],
      ['Ambavane–Cheladi', 'survives — the ring', 'inside the West+North'],
      ['Ambavane–Fagane', 'survives — the ring’s closing track', 'inside the West+North'],
      ['Bhorgiri–Dhamane', 'SEVERED', 'cross-zone — the west spur east'],
      ['Cheladi–Ekveera', 'SEVERED', 'cross-zone'],
      ['Cheladi–Hadshi', 'survives — the ring', 'inside the West+North'],
      ['Dhamane–Ekveera', 'survives', 'inside the East'],
      ['Dhamane–Ghodegoan', 'SEVERED', 'cross-zone'],
      ['Ekveera–Fagane', 'SEVERED', 'cross-zone'],
      ['Ghodegoan–Fagane', 'survives — the ring', 'inside the West+North'],
      ['Ghodegoan–Hadshi', 'survives — the ring', 'inside the West+North'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 9. The union ledger, walked union by union',
    steps: [
      'Take the survivors in the ledger’s order: the ring’s four tracks first, then the west spur, then the East’s own track, then the ring’s closing track.',
      'So, walk the ring’s four: Ambavane–Cheladi merges (8 → 7, the set {Ambavane, Cheladi}); Cheladi–Hadshi merges (7 → 6); Hadshi–Ghodegoan merges (6 → 5); Ghodegoan–Fagane merges (5 → 4) — and after four merges the ring’s five stations sit in one set built from four tracks.',
      'Now, the two zone-merges: Ambavane–Bhorgiri merges the west spur into the ring set (4 → 3) — the six-station West+North; Dhamane–Ekveera merges the East pair (3 → 2) — the count’s last fall.',
      'Check the refused offer: Fagane–Ambavane, the ring’s closing track. FIND(Fagane) and FIND(Ambavane) return the same root — both ends already connected by the ring’s other four tracks. So the union is REFUSED and the count holds at 2: the cycle from 8.1 refusing itself as redundant.',
      'Hence the ledger’s summary: 7 offers, 6 merging unions, 1 refused, the component count 8 → 2. And every FIND rode the compressed paths and every UNION hung the shorter tree under the taller — the craft that prices the whole ledger at α(n).',
    ],
    answer: 'The ledger: 8 → 7 → 6 → 5 → 4 over the ring’s four tracks; 4 → 3 at Ambavane–Bhorgiri; 3 → 2 at Dhamane–Ekveera; Fagane–Ambavane REFUSED — one root, the ring’s closing track. Six merges, one refusal, two components.',
  },

  {
    kind: 'para',
    text: '**Witness nine — the after-state.** The last witness is the answer. After the six merging unions, the map holds exactly two components. One is the six-station West+North — Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi. The other is the East pair: Dhamane with Ekveera. The West+North’s wholeness is arithmetic. Six stations held together by six surviving tracks — the ring’s five plus the spur. That is one more than a spanning tree’s 5. And the one more is the ring: the redundancy the union-find refused. The East’s isolation is arithmetic too. Every track that left the East zone is on the severed list. The zone’s only survivor, Dhamane–Ekveera, stays inside. So the parcels’ question — can they still reach Ambavane? — has a two-part answer, the one the drawing could not give at a glance. From every West+North station: yes. From Dhamane or Ekveera: no. And the answer cost no walk at all — six unions and one refusal, each priced in the near-constant craft. Two islands — say which one carries the parcels.',
  },

  {
    kind: 'example',
    title: 'Illustration 10. The after-state census, verified both ways',
    steps: [
      'Take the two sets the six merges built: the six-station West+North — Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi — and the East pair — Dhamane, Ekveera.',
      'So, verify the West+North from inside: six surviving tracks hold the six stations — the ring’s five plus Ambavane–Bhorgiri. And 6 tracks on 6 stations is one beyond the spanning tree’s 5: exactly one cycle, the ring; exactly one redundant track, the refused Fagane–Ambavane.',
      'Now, verify the East’s isolation from outside: all four tracks leaving the East zone are on the severed list — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — and the zone’s only survivor, Dhamane–Ekveera, stays inside. The East pair is an island.',
      'Check the parcels’ question against the two sets: from any West+North station the parcels still reach Ambavane — over the ring, over the spur. From Dhamane or Ekveera they do not. That is the answer the drawing could not give at a glance, given by FIND in α(n).',
      'Hence the census: 8 stations, 2 components, 6 + 2 — and the component count is the union ledger’s last line, 8 → 2, the flood’s whole story in one number.',
    ],
    answer: 'Two components: the six-station West+North (six tracks survive inside — the ring’s five plus the spur) and the East pair [Dhamane, Ekveera] (one track inside, all four exits severed). The parcels reach Ambavane from the West+North only.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The craft, recited — and the Kruskal doorstep',
    text: 'The near-constant claim has a name and two moves. First the moves. FIND with path compression: every walked path is re-pointed at the root, so the next FIND along the same lane rides one hop. UNION by rank: the shorter tree is hung under the taller’s root, so the forest stays shallow. Now the name. The amortized bound is the inverse Ackermann α(n), a function that grows so slowly it stays under 5 for any addressable n. “Effectively constant” means exactly that. The proof is not needed here; the bound is named and used. And the doorstep this craft opens: the Algorithms book’s minimum-spanning-tree ride — Kruskal’s algorithm — is this engine at scale. It sorts the edges and refuses exactly the tracks whose ends are already connected — the refused ring track its standing picture. That family belongs to the Algorithms book — cross-referenced here, never duplicated.',
  },
]

/* Seat 8.R — “Unit 8 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS (the GATE S4 register’s four standing families; the
   eleven-structure cost table figure ds8RCostTableSvg(); the fold — the
   graph’s V + E against the earlier structures’ n; the week plan),
   THE CH.9 DOORSTEP (the synthesis — the structure map with costs read
   as one plate, the craft census at book scale, and the doorstep to
   Algorithms: the sorting families, Dijkstra, Kruskal, the red-black
   tree; Illustration 11), the quiz (pinned key [4, 3, 0, 1, 0]) and the
   exercise census (13 questions across L1/L2/L3 spanning all four
   content seats — at least three drills per seat, every solution a
   worked chain of 4+ connective-led steps) — the solution builders
   ds8RWalkDrillSvg() and ds8RUnionDrillSvg() are defined in part A and
   called here. */

export const blocks8Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the register and the eleven-structure cost table' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register does not examine this unit as history. It examines it as craft. And the graph’s craft arrives in four standing families. Every one of them is answered by a witness this review has just re-run. That is the point of re-running them: the register’s questions are the witnesses with the names changed. So learn the family. Recognise the question. Reach for the matching drill. The four families, with the drill that owns each, are the census below. Which family owns Illustration 3? The handshake — go back and check.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Degree and edge-count arithmetic — the handshake. Given a degree census, the edge count; given the edges, the sum. One line of arithmetic, Σ deg = 2E — the 22 = 2 × 11 drill this review walked as Illustration 3, with the even-sum corollary as the trap-checker.',
      'Representation arithmetic — cells, entries, zeros. The 64 / 22 / 42 census, the 22-entry list, the space price V² against V + 2E. And which representation wins which query: the edge test one cell read against the three-entry walk; the degree the list’s length against the row walk.',
      'BFS/DFS order and level censuses — on a drawn graph, the visit order and the frontier levels from a named start. The order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan with the census 1 / 3 / 4, and the other discipline’s dive — produced from the disciplines, never from memory.',
      'After-state censuses and the refused union — the components after named unions. The flood’s six merges falling 8 → 2, and the identification of the refusal — Ambavane–Fagane, the track whose ends are already connected, the cycle made visible in the union-find’s own arithmetic.',
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, named',
    text: 'Four forms dominate the graph questions the register asks. And all four are censuses. The handshake appears as “the sum of the degrees of a graph with 11 edges” — answered by 2E = 22, without listing a single vertex. The representation census appears as “the adjacency matrix of an 8-vertex graph with 11 edges holds how many non-zero cells” — answered by the symmetric pair, 2 × 11 = 22, with the 42 zeros and the empty diagonal as the follow-up. The levels appear as “the BFS level of a named vertex” — answered by the frontier census: Dhamane sits at level 2, one hop past Bhorgiri, because the queue discovers him when Bhorgiri dequeues. And the after-state appears as “how many components after these unions — and which offered edge changes nothing” — answered by the count line and the refused cycle: two components, and the ring’s closing track, refused. Practise the censuses. The laws will keep themselves.',
  },

  {
    kind: 'para',
    text: 'The second half of the craft census is the book’s one-page ledger of prices, updated for this unit. Eleven structures now — everything the book has shipped — each priced on find-or-peek, on insert-or-build, and named with the law behind the price. Read it the way an engineer reads a catalogue. Not as a ranking: as a menu whose columns are questions. The structure you want is the one whose cheap column is the verb you actually perform. And the graph’s row is printed at the foot for exactly one reason. It is the row that prices connection — the question every structure above it could receive, but none could answer.',
  },

  {
    kind: 'figure',
    caption: 'The cost table — every structure the book has priced, row by row. The array: search O(log n) sorted, 4 probes at 15; insert O(n), the ripple. The linked list: search O(n) walking the couplings; the two-write insert. The stack: peek O(1) at the one open end — and DFS’s depth rides it. The queue ring: dequeue O(1) — and BFS’s frontier rides it. The BST: O(h) — 4 balanced, 11 on the spine. The AVL: O(log n) guaranteed — at most 5 hops at 15. The threaded tree: the successor in one hop; inorder O(n), no stack. The B-family: 3 node reads at 1,000,000 — the fan-out flattened. The heap: peek O(1); extract-max O(log n) — 2 swaps; build O(n) — 7 against 8. The hash: find O(1) — one probe at α = 0.48, the bound 1.94 above it; insert O(1) amortized — 15 re-seats once. And the graph, this unit’s row in emerald: the edge test O(1) on the matrix against O(deg) on the list — 3 entries for Ambavane; traversal O(V + E) on the list — adjacency, not order, components answered by FIND in α(n).',
    svg: ds8RCostTableSvg(),
  },

  {
    kind: 'para',
    text: 'Read the table row by row. Each row is a chapter’s honest confession, and the two oldest rows carry the graph’s own ancestry. The array confesses that computed addresses and the ripple are one contract. The linked list confesses the mirror — and the adjacency list is that confession re-hired: 22 entries of pointer craft riding the tracks. The stack and the ring confess nothing. Their disciplines are their speeds. And 8.3 re-hired both: DFS’s depth rides the stack; BFS’s frontier rides the ring. The BST confesses that order without shape is arrival-order roulette. The AVL confesses the price of the guarantee. The threaded tree confesses the waste it recycled. The B-family confesses the medium it serves. The heap confesses that its find is not a search at all. The hash confesses the narrowest promise of all — membership, one probe, no order, no extremes. And the graph’s row — the newest — confesses the widest content and the loosest prices: adjacency, not order; the edge test one cell read on the matrix or a degree-walk on the list; the traversals O(V + E); and the union-find standing beside it, answering components in α(n). No other row keeps a relation. That is the row’s whole point. Which row is newest? The graph’s — read it twice.',
  },

  {
    kind: 'para',
    text: 'One fold before the doorstep, because the graph changes the book’s arithmetic in a way the cost table’s rows only hint at. Every earlier structure priced its work in one dial, n. The array’s log n. The list’s n. The trees’ log n. The heap’s log n. The hash’s 1. The graph carries two dials: V and E. And it prices its walks at O(V + E) — 8 + 11 on the maintenance map — because its work is two-knit: every station visited once, every track touched once. The two dials are not independent. On a sparse network, E rides near V, and the graph behaves like the linear structures. On a dense network, E rides near V², and even the traversal inherits the matrix’s fixed bill. That is why the representation choice stands at the door of every graph algorithm. The list’s economy is the O(V + E) family’s ticket to ride. And the sparse maintenance map — 11 tracks on 28 possible pairs — is exactly the network that ticket was printed for.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Today, warm: take the five-item quiz below. Then re-run the degree census and the two walk orders from memory — cover the ledger tables, recite all three, and only then check a single line.',
      'In three days, cold: work the exercise census below as a self-test. Write every order, every count and every verdict down before reading any solution. Tag each miss with the seat that owns it — a seat missed twice is a seat to reopen.',
      'In a week, re-drill only the procedures: a fresh BFS ledger from Ambavane and a fresh union walk over the flood’s survivors. The register takes exactly these two first, and the drill plates hang beneath R11 and R8 below.',
    ],
  },

  { kind: 'heading', text: 'The doorstep to chapter 9 — the synthesis' },

  {
    kind: 'para',
    text: 'Stand on the doorstep, and look back at the whole book. Chapter 9 is the fold, and the fold needs every plank. The foundations: the complexity contract of chapter 1, the array’s contiguity, the linked list’s pointers, the two disciplined ends of chapter 4. The refined structures: the search trees’ order — from the BST’s arrival-order roulette to the AVL’s guaranteed logarithm, the threaded tree’s recycled nulls and the B-family’s disk-shaped fan-out. The two specialisms: the heap’s priority — the extreme in one read — and the hash’s address — the named key in one probe, honestly priced in α. And now the connectivity pair: the graph’s adjacency and the union-find’s components. Eight planks, one book. And each plank exists because the plank before it could not answer a question. That is the same dependency audit the concept map ran on this unit alone — now run on the whole shelf. Say the planks in order once: foundations, refinements, specialisms, connection.',
  },

  {
    kind: 'para',
    text: 'The synthesis chapter’s first plate is this review’s cost table, read as one map. And the reading is a set of questions, not a ranking. Where is the named key found in one step? The hash, at α = 0.48 — or the direct address the hash inherited. Where is the extreme found in one read? The heap’s root. Where is the successor found in one hop? The threaded tree. Where is the ordered walk found? The trees, at log n a hop. Where is the connection found? The graph’s two representations and its two walks, O(V + E), with the union-find answering the component question in α(n). And where is the answer to “which structure should I reach for?” Nowhere in the table — because the table prices and the workload chooses: the verb you perform is the row you hire. That reading — every structure on one plate, every price named, every question owned — is the synthesis the next chapter opens with. Say the questions once: key, extreme, successor, order, connection.',
  },

  {
    kind: 'para',
    text: 'The synthesis chapter’s second plate is the craft census at book scale. It is this unit’s register, run over nine chapters of witnesses. The order censuses: the array’s probe counts, the trees’ inorder walks, now the graph’s BFS and DFS orders. The representation arithmetic: the array’s cell counts, the trees’ node counts, now the matrix’s 64 / 22 / 42 against the list’s 22. The after-state censuses: the heap’s array after the sifts, the hash’s table after the rehash, now the union-find’s components after the flood. The families repeat across the structures because the register’s questions repeat: count the cells, walk the order, name the after-state, price the query. And a reader who can run this unit’s four families can run the book’s. The traces are the same craft with the names changed — and the gate-exam register knows it, even when the syllabus labels hide it. Count the families on your fingers: order, representation, after-state, price.',
  },

  {
    kind: 'para',
    text: 'And the far door — the one past chapter 9 — is the Algorithms book. The families waiting there are the structures’ passengers, named forward and never duplicated here. The sorting families ride the array and the heap — the heapsort is the heap’s own sift re-hired as a sort. Dijkstra’s shortest path rides the priority queue — the lesson the heap taught at 6.3, now pointed at a graph’s weights. Kruskal’s minimum spanning tree rides this unit’s union-find — the refused ring track its standing picture, every refused union a cycle the spanning tree declines to buy. The red-black tree stands past the AVL as the balanced family’s industrial name. And the graph traversals this unit walked — BFS and DFS at O(V + E) — are the engine under the reachability questions those families begin with. The structures are the track. The algorithms are the trains. The synthesis chapter is the platform where the timetable is printed. Keep that picture; chapter 9 will use it.',
  },

  {
    kind: 'example',
    title: 'Illustration 11. The doorstep — the synthesis in numbers',
    steps: [
      'Take the graph’s own census one last time: 8 stations, 11 tracks, the handshake 22 = 2 × 11, the ring of five, one component before the flood.',
      'So, set the two dials against the book’s one: the earlier structures priced their work in n — log n walks, one-probe finds — while the graph prices its walks at V + E = 8 + 11 = 19. Two dials, because the work is two-knit: every station once, every track once.',
      'Now, read the plate: eleven structures priced — the array, the list, the stack, the queue ring, the BST, the AVL, the threaded tree, the B-family, the heap, the hash, the graph — with the union-find’s α(n) standing beside the graph’s row as the connectivity craft.',
      'Check the craft census at book scale: order censuses (the walks), representation arithmetic (the cells), after-state censuses (the components after the unions). The same families the register has drilled since chapter 2, now run on the network.',
      'Hence the doorstep in one line: every structure on one plate, every price named, every family forward — the sorting families, Dijkstra on the priority queue, Kruskal on the union-find, the red-black tree past the AVL. And chapter 9 folds the book the way this review folded the unit.',
    ],
    answer: 'The synthesis in one line: eleven structures priced, the graph’s V + E (19 on the map) against the earlier structures’ n — two dials against one — and the families forward: sorting on the array, Dijkstra on the priority queue, Kruskal on the union-find, the red-black tree past the AVL.',
  },

  {
    kind: 'para',
    text: 'That is the unit, complete. A network that dropped the tree’s law. Stored twice, and priced honestly. Walked by a queue and a stack at O(V + E). And answered in its flood’s hour by six merges and one refusal — the cycle refusing itself at the moment the monsoon needed the truth. The Mathematics shelf owns the theory. The Algorithms book owns the families. The register owns the censuses. And you own the recitals — the degree census, the two orders, the union ledger, the after-state — until they answer before you think. Take one of them cold right now, before the quiz. The review’s last act is below: five questions to check yourself against, and thirteen drills — the census — to take cold. The valley’s network is connected. Go prove it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The engine audits the maintenance map before the monsoon. Recite the degree census, station by station, and the handshake sum it must reach.',
        options: [
          'Ambavane 3, Bhorgiri 3, Cheladi 2, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 2, Hadshi 3 — the sum 23, an odd total the handshake itself forbids.',
          'Six stations of degree 3 and two of degree 2, and the sum is 20 = 2 × 10, so the map carries ten tracks.',
          'Every station has degree 3 except Hadshi alone — the sum 25 = 2 × 12 plus one open end left over.',
          'Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — the sum 24 = 2 × 12: twelve tracks on eight stations.',
          'Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — the sum 22 = 2 × 11, every track counted at both its ends.',
        ],
        answer: 4,
        explain:
          'The census is pinned: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — and 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11, the handshake, every track contributing one stub at each of its two ends — option 4. Now walk the wrong options, one by one. Option 0 swaps the two degree-2 stations (Bhorgiri and Hadshi are the 2s) and then reports an odd sum. The handshake law Σ deg = 2E makes every degree sum even, so 23 is impossible on any graph. Option 1 starts honestly (six 3s and two 2s) but then sums wrong: 6 × 3 + 2 × 2 = 22, not 20 — and the map carries 11 tracks, not 10. Option 2 misplaces the exceptions. Two stations have degree 2 — Bhorgiri and Hadshi, not one. And “25 = 2 × 12 plus one open end” is not arithmetic the handshake permits: no open ends exist in a degree census, because every track-end is someone’s degree. Option 3 recites the census correctly and then sums it wrong: the eight degrees total 22 = 2 × 11, so eleven tracks, never twelve.',
      },
      {
        q: 'The map goes into an 8 × 8 adjacency matrix. Recite the cell census — cells, non-zero, zero, diagonal — and name the one query the matrix wins.',
        options: [
          '64 cells, 22 non-zero, 42 zero — and the diagonal carries the eight self-tracks, one per station.',
          '64 cells, 11 non-zero, 53 zero — one cell per track, the honest one-track-one-cell storage.',
          '56 cells in all — 22 non-zero and 34 zero — the diagonal trimmed away to save space.',
          '64 cells, 22 non-zero (2 × 11, the symmetric pairs), 42 zero, the diagonal empty — no self-tracks; and the edge test is one cell read, O(1).',
          '64 cells, 22 non-zero, 42 zero — and the matrix wins the degree query too, answering Ambavane’s degree in one read.',
        ],
        answer: 3,
        explain:
          'The census first: 8 × 8 = 64 cells. Each of the 11 tracks writes two cells — (u, v) and (v, u), the symmetric pair, because an undirected track belongs to both orderings. So 22 non-zero. And 64 − 22 = 42 zero. The 8 diagonal cells sit empty, because no track joins a station to itself. The query the matrix wins is the edge test: “is there a track Ambavane–Fagane?” is answered by reading the one cell (Ambavane, Fagane), O(1) — option 3. Now the wrong options. Option 0 keeps the counts and then contradicts them: the diagonal is empty by law, no self-tracks exist, and 22 non-zero cells leave no room for eight diagonal self-tracks anyway. Option 1 forgets the symmetry — one track writes both cells of its pair, so the non-zero count is 2 × 11 = 22, never 11. Option 2 invents a trimmed matrix: the storage is the full V² = 64 cells, and that fixed bill is exactly the space price the seat priced. Option 4 hands the matrix the degree query it loses: the degree is a row walk — 8 cells scanned for 3 hits, O(V) — while the list answers with its length in O(1). The matrix wins membership, not the census.',
      },
      {
        q: 'The parcels inspector walks breadth-first from Ambavane. Recite the visit order, and the frontier levels with it.',
        options: [
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — level 0: Ambavane; level 1: Bhorgiri, Cheladi, Fagane; level 2: Dhamane, Ekveera, Ghodegoan, Hadshi — the whole network within two hops.',
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the deepest first, with level 1 holding four stations.',
          'Ambavane, Cheladi, Fagane, Bhorgiri, Dhamane, Ekveera, Hadshi, Ghodegoan — the neighbours taken alphabetically inside each level.',
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — but level 1 holds four stations and level 2 holds three.',
          'Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — the stations in map order, one new level per station.',
        ],
        answer: 0,
        explain:
          'The queue’s discipline, step by step. Ambavane starts at level 0. Her adjacency list [Bhorgiri, Cheladi, Fagane] fills level 1 in stored order. The level-2 discoveries are Dhamane (from Bhorgiri), Ekveera and Hadshi (from Cheladi), Ghodegoan (from Fagane). So the visit order is Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan, with the frontier census 1 / 3 / 4 — the whole network within two hops — option 0. Now the wrong options. Option 1 recites the DFS order — the stack’s dive, the deepest first — and then miscounts its own levels: level 1 holds exactly three stations, and a four-station level 1 would make the census 1 / 4 / 3, which the queue never produced here. Option 2 keeps the level memberships but scrambles the order inside them: the queue visits in the adjacency lists’ stored order — Bhorgiri, Cheladi, Fagane from Ambavane’s list — not alphabetically. Option 3 gets the order right and then breaks the census arithmetic: 1 + 4 + 3 = 8, but the frontier census is 1 / 3 / 4 — level 1 holds exactly Bhorgiri, Cheladi and Fagane, and Dhamane waits at level 2. Option 4 invents a map-order walk with eight levels. BFS visits by the queue’s discipline, never by the drawing’s layout — and eight levels would mean a path, not a network carrying a ring.',
      },
      {
        q: 'The inspector then walks depth-first from Ambavane. Recite the visit order, and name the discipline behind it.',
        options: [
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — the queue’s frontier discipline, the levels rippling outward.',
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the stack’s discipline: the deepest unvisited offer first, one dive then seven back-outs, ch.5’s recursion at work on the graph.',
          'Ambavane, Bhorgiri, Dhamane, Ghodegoan, Hadshi, Cheladi, Ekveera, Fagane — the stack’s discipline, with the back-out taken before the dive continues.',
          'Ambavane, Cheladi, Ekveera, Fagane, Ghodegoan, Hadshi, Bhorgiri, Dhamane — the deepest first, walking the ring around to the spurs.',
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — but the discipline is the queue’s, the frontier rippling level by level.',
        ],
        answer: 1,
        explain:
          'The depth-first walk follows the first unvisited offer at every station. Ambavane’s list offers Bhorgiri. Bhorgiri’s offers Dhamane. Dhamane’s offers Ekveera. Ekveera’s offers Cheladi. Cheladi’s offers Hadshi. Hadshi’s offers Ghodegoan. Ghodegoan’s offers Fagane. One straight dive — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — then seven back-outs. The stack’s discipline, ch.5’s recursive go at work on the graph — option 1. Now the wrong options. Option 0 hands back the BFS order under the DFS name. The two disciplines produce different orders on this network, which is the whole point of the comparison. Option 2 dives correctly through Dhamane and then re-orders his neighbourhood: Dhamane’s stored list offers Ekveera before Ghodegoan, so the dive goes A → B → D → E, and depth-first does not leave a station’s neighbourhood until everything reachable through it is visited — the back-outs come after the dive, not between its hops. Option 3 starts along the ring, but Ambavane’s list offers Bhorgiri first, not Cheladi — and a walk that names its own discipline “around the ring” is reciting the cycle witness, not the traversal. Option 4 recites the correct order and then names the wrong discipline: the queue’s ripple produces the level census 1 / 3 / 4 and the other order. This order’s one deep chain with back-outs is the stack’s signature.',
      },
      {
        q: 'The monsoon severs four cross-zone tracks. Name the survivors’ census, the union-find’s verdict over them, and the after-state it leaves.',
        options: [
          'Seven tracks survive; the union-find runs six merging unions and refuses one — Ambavane–Fagane, the ring’s closing track, both ends already connected; the after-state is two components: the East pair [Dhamane, Ekveera] and the six-station West+North.',
          'Seven tracks survive; the union-find runs seven merging unions — no refusals — and the network stays one component.',
          'Seven tracks survive; the union-find refuses two — Ambavane–Fagane and Cheladi–Hadshi, both ring tracks — leaving three components.',
          'Six tracks survive; six merging unions leave two components — the East pair and a five-station West.',
          'Seven tracks survive; the refused union is Dhamane–Ekveera — the East pair’s own track — so the after-state is one component.',
        ],
        answer: 0,
        explain:
          'The flood severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan, leaving seven survivors. Over them the union-find merges six times — the component count falls 8 → 2 — and refuses the seventh offer, Fagane–Ambavane. Why? After the ring’s four other tracks and the west spur have merged, both of its ends already sit in the six-station West+North set. The after-state is two components — the East pair [Dhamane, Ekveera] isolated, the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] still one — option 0. Now the wrong options. Option 1 forgets the refusal: Ambavane–Fagane is offered to a union-find whose two ends are already connected — the cycle’s redundancy — and seven merging unions would land the count at 1, contradicting the East pair’s isolation. Option 2 refuses a load-bearing track: Cheladi–Hadshi is one of the ring’s four merging tracks, and refusing it would split the West+North further — a three-component census the ledger never showed. Only the closing track is refused, because only its ends are already connected. Option 3 miscounts the survivors — seven, not six: the ring’s five plus Ambavane–Bhorgiri and Dhamane–Ekveera — and then understates the West, which holds six stations, not five. Option 4 refuses the very track that builds the East pair: Dhamane–Ekveera is a merging union — the only survivor inside the East zone — and refusing it would leave two East singletons and a three-component after-state, not one.',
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
            q: 'R1 (8.1). The census, cold. Cover the map. Recite the degree census of the maintenance map, compute its sum, and state the law the sum obeys. Then name the two stations whose degree is 2, and the tracks that give them it.',
            solution: [
              'Take the map’s eight stations in census order: Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi.',
              'So, recite the degrees: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — six stations of degree 3, two of degree 2.',
              'Now, sum them: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22$, and the handshake says the sum is $2E = 2 \\times 11 = 22$ — every track counted at both its ends.',
              'Check the two degree-2 stations. Bhorgiri hangs off the west with Ambavane–Bhorgiri and Bhorgiri–Dhamane. Hadshi rides the ring with Cheladi–Hadshi and Hadshi–Ghodegoan — the ring passes through her without adding a third track.',
              'Hence the corollary: the number of odd-degree stations is even — six, at degree 3 — and any degree census an examiner hands you must sum to an even number: the fastest self-check in the register.',
            ],
            answer: 'Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — sum 22 = 2 × 11. The degree-2 stations: Bhorgiri (to Ambavane and Dhamane) and Hadshi (to Cheladi and Ghodegoan). Six odd-degree stations — an even count, as the handshake demands.',
          },
          {
            q: 'R2 (8.2). The matrix, cold. The maintenance map is stored in an 8 × 8 adjacency matrix. Recite the cell census — cells, non-zero, zero — state the law of the diagonal, and explain why the non-zero count is 22 and not 11.',
            solution: [
              'Take the shape: 8 stations index the rows and the columns, so the grid is $8 \\times 8 = 64$ cells.',
              'So, write one track: Ambavane–Cheladi fills cell (Ambavane, Cheladi) and cell (Cheladi, Ambavane) — the undirected track writes its symmetric pair.',
              'Now, count: 11 tracks × 2 symmetric cells = 22 non-zero, and $64 - 22 = 42$ zero.',
              'Check the diagonal: the 8 cells (Ambavane, Ambavane) through (Hadshi, Hadshi) are empty — no self-tracks on this railway — so the diagonal is zero by law, not by weather.',
              'Hence the census: 64 cells, 22 non-zero, 42 zero, the diagonal empty. And the bill is fixed at V² = 64 whatever the tracks — the space price the list refuses to pay.',
            ],
            answer: '64 cells; 22 non-zero (2 × 11 symmetric pairs); 42 zero; the diagonal empty — no self-tracks. The non-zero count doubles the tracks because an undirected edge writes both (u, v) and (v, u).',
          },
          {
            q: 'R3 (8.3). The BFS walk, cold. From Ambavane, recite the breadth-first visit order and the frontier levels. Then state each station’s level, and the census of the frontier.',
            solution: [
              'Take the start: Ambavane, level 0, the queue’s only resident.',
              'So, fill level 1 from Ambavane’s adjacency list [Bhorgiri, Cheladi, Fagane] — the queue now holds the three of them in stored order.',
              'Now, fill level 2 as the level-1 stations dequeue: Bhorgiri’s list finds Dhamane; Cheladi’s finds Ekveera and Hadshi; Fagane’s finds Ghodegoan — four stations, all within two hops.',
              'Check the visit order: the discovery order is Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — and the FIFO queue preserves it as the visit order, every station dequeued once.',
              'Hence the frontier census: level 0 holds 1, level 1 holds 3, level 2 holds 4 — the census 1 / 3 / 4. And 1 + 3 + 4 = 8: every station reached, the whole network within two hops of Ambavane.',
            ],
            answer: 'BFS from Ambavane: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan. Levels: 0 — Ambavane; 1 — Bhorgiri, Cheladi, Fagane; 2 — Dhamane, Ekveera, Ghodegoan, Hadshi. The frontier census 1 / 3 / 4; the whole network within two hops.',
          },
          {
            q: 'R4 (8.4). The flood, cold. Name the four cross-zone tracks the monsoon severs, count the survivors, and list the seven surviving tracks. Then state the question the flood forces.',
            solution: [
              'Take the map’s eleven tracks and read the flood’s list: the four severed cross-zone tracks are Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — every one of them joining the East zone to the West+North.',
              'So, count the survivors: $11 - 4 = 7$ — and name them: the ring’s five (Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane) plus Ambavane–Bhorgiri and Dhamane–Ekveera.',
              'Now, sort the survivors by zone: six live inside the West+North (the ring’s five plus the spur Ambavane–Bhorgiri); exactly one — Dhamane–Ekveera — lives inside the East.',
              'Check the arithmetic of the cut: every track leaving the East is gone. So the East pair hangs on its one inside track — and the West+North keeps the ring plus its spur.',
              'Hence the forced question: can the parcels still reach Ambavane? That is a connectivity question the drawing cannot answer at a glance — and it is the union-find’s to answer: are Dhamane and Ambavane in the same component?',
            ],
            answer: 'Severed: Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — all four cross-zone. Survivors: 7 — the ring’s five tracks plus Ambavane–Bhorgiri (West+North) and Dhamane–Ekveera (East). The forced question: is Dhamane still connected to Ambavane?',
          },
          {
            q: 'R5 (8.1). The cycle witness, cold. Walk the ring of five hop by hop. Then set the graph’s 11 edges on 8 stations against the tree law n − 1 — and say what the four extra edges buy.',
            solution: [
              'Take the ring in its walked order: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → back to Ambavane.',
              'So, walk the hops: Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane — five tracks, every station entered once and left once, the loop closed.',
              'Now, the tree law: a tree on 8 nodes carries exactly $n - 1 = 7$ edges — the graph carries 11, four beyond the law.',
              'Check what the extras buy. With 7 edges on 8 stations the map would be a spanning tree — every station reachable, exactly one path between any two. The four extra edges close cycles, and the ring of five is the standing witness: the second path from Ambavane to Cheladi, the long way around.',
              'Hence the honesty: ch.5’s tree was the first branching structure under the law n − 1. The graph drops the law — one parent replaced by any adjacency. And the dropped law is exactly why the union-find will later refuse a track as redundant.',
            ],
            answer: 'The ring: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — five tracks closing the loop. The tree law would allow n − 1 = 7 edges on 8 stations; the map carries 11 — four extra, closing cycles: the ring of five is the standing witness of the freedom.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R6 (8.2). The list, cold. Recite the eight adjacency lists, total their entries, and set the space price against the matrix. Then state the dense counter-case honestly.',
            solution: [
              'Take the lists in census order: Ambavane [Bhorgiri, Cheladi, Fagane]; Bhorgiri [Ambavane, Dhamane]; Cheladi [Ambavane, Ekveera, Hadshi]; Dhamane [Bhorgiri, Ekveera, Ghodegoan]; Ekveera [Cheladi, Dhamane, Fagane]; Fagane [Ambavane, Ekveera, Ghodegoan]; Ghodegoan [Dhamane, Fagane, Hadshi]; Hadshi [Cheladi, Ghodegoan].',
              'So, total the entries: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2E$ — the handshake again, in storage: every track appears in exactly two lists, once at each end.',
              'Now, price the space: the list pays V + 2E = 8 heads + 22 entries = 30 units against the matrix’s fixed V² = 64 cells — the sparse census 22 entries against 64, and the list wins it.',
              'Check the dense counter-case: if every pair were tracked — 28 tracks on 8 stations — the matrix’s 64 cells would carry 56 non-zero with only the 8 diagonal idle. Honest structure rather than waste. The list would carry 2E = 56 entries plus its heads, and it would lose the lead.',
              'Hence the rule the register quotes: sparse networks ride the list; dense networks can afford the matrix. And the maintenance map — 11 tracks on 28 possible pairs — is sparse. The list is its storage.',
            ],
            answer: 'The lists total 22 entries = 2E. Space: the list V + 2E = 8 + 22 = 30 against the matrix’s 64 — the list wins the sparse census. Dense case: 28 tracks would fill 56 of 64 cells honestly and the list’s 56 entries would close the gap. The map is sparse: the list.',
          },
          {
            q: 'R7 (8.3). The DFS walk, cold. From Ambavane, recite the depth-first visit order vertex by vertex — name the one long dive and the back-outs. Then state the discipline and the cost.',
            solution: [
              'Take the start: Ambavane’s list [Bhorgiri, Cheladi, Fagane] offers Bhorgiri first — the walk dives without a glance at the other two.',
              'So, follow the dive: Bhorgiri’s [Ambavane, Dhamane] offers Dhamane; Dhamane’s [Bhorgiri, Ekveera, Ghodegoan] offers Ekveera; Ekveera’s [Cheladi, Dhamane, Fagane] offers Cheladi; Cheladi’s [Ambavane, Ekveera, Hadshi] offers Hadshi; Hadshi’s [Cheladi, Ghodegoan] offers Ghodegoan; Ghodegoan’s [Dhamane, Fagane, Hadshi] offers Fagane — the dive closes at Fagane.',
              'Now, the back-outs. Fagane’s list is exhausted, so return. Ghodegoan’s remaining offers are visited, return. And so on back through Hadshi, Cheladi, Ekveera, Dhamane and Bhorgiri — seven returns, each frame finding nothing new, until Ambavane’s own remaining offers are visited and the walk closes.',
              'Check the order: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — all 8 stations, one dive through all of them to recursion depth 8, then seven back-outs.',
              'Hence the discipline and the cost. The stack’s — ch.5’s recursion at work on the graph, the deepest unvisited offer first. And the cost O(V + E): every station visited once, every track touched once on the list.',
            ],
            answer: 'DFS from Ambavane: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — one dive through all eight stations to depth 8, then seven back-outs. The stack’s discipline, ch.5’s recursion; the cost O(V + E).',
          },
          {
            q: 'R8 (8.4). The union ledger, cold. Over the flood’s seven surviving tracks, walk the union-find union by union — the ring’s four first, then Ambavane–Bhorgiri, then Dhamane–Ekveera, then the ring’s closing track — and give the component count after each verdict.',
            solution: [
              'Take the survivors in the offered order: Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane (the ring’s four), then Ambavane–Bhorgiri, then Dhamane–Ekveera, then Fagane–Ambavane (the ring’s closing track).',
              'So, walk the ring’s four: each FIND reads two different roots and each UNION merges — the component count falls 8 → 7 → 6 → 5 → 4, and after the fourth merge the ring’s five stations sit in one set built from four tracks.',
              'Now, the two zone-merges: Ambavane–Bhorgiri merges the west spur into the ring set — 4 → 3, the six-station West+North — and Dhamane–Ekveera merges the East pair — 3 → 2.',
              'Check the refused union: Fagane–Ambavane — FIND(Fagane) and FIND(Ambavane) return the same root, both ends already connected by the ring’s other four tracks — so the union is REFUSED and the count holds at 2: the cycle from 8.1 refusing itself as the union-find meets it.',
              'Hence the ledger’s last line: six merging unions, one refused, two components — and the craft that keeps every FIND near-constant: path compression with union by rank, the amortized bound α(n).',
            ],
            answer: '8 → 7 → 6 → 5 → 4 over the ring’s four tracks; 4 → 3 at Ambavane–Bhorgiri; 3 → 2 at Dhamane–Ekveera; Fagane–Ambavane REFUSED — same root, the ring’s closing track redundant. Six merges, one refusal, two components.',
            figures: [
              {
                caption: 'The fresh union drill plate for this solution: the flood’s seven surviving tracks walked as a union-find ledger. The ring’s four tracks merge first — the component count falls 8 → 7 → 6 → 5 → 4, the ring’s five stations one set after four merges; Ambavane–Bhorgiri merges the west spur — 4 → 3; Dhamane–Ekveera merges the East pair — 3 → 2; and Fagane–Ambavane, the ring’s closing track, is REFUSED — FIND reads one root, both ends already connected, the count holds at 2. The after-state strip names the two components: the East pair [Dhamane, Ekveera] isolated, the six-station West+North still one.',
                svg: ds8RUnionDrillSvg(),
              },
            ],
          },
          {
            q: 'R9 (8.2). The queries, cold. Price the edge query “is there a track Ambavane–Fagane?” and the degree query “what is Ambavane’s degree?” on both representations. Then state which representation wins which.',
            solution: [
              'Take the edge query on the matrix: read the one cell (Ambavane, Fagane) — it is occupied. One cell read, O(1).',
              'So, the same query on the list: walk Ambavane’s list [Bhorgiri, Cheladi, Fagane] — three entries read before the answer. O(deg), and deg is 3 for Ambavane.',
              'Now, the degree query on the matrix: there is no shortcut — the matrix must walk Ambavane’s whole row, 8 cells scanned for 3 hits, O(V).',
              'Check the degree query on the list: the length IS the degree — once the head is in hand, the count is 3 in O(1).',
              'Hence the split verdict the choice table records. The matrix wins the edge test (one cell read against the three-entry walk). The list wins the degree query (the length against the row walk). And the register’s standing question is which query your workload actually performs.',
            ],
            answer: 'Edge test: matrix O(1) — one cell read; list O(deg) — 3 entries for Ambavane. Degree: matrix O(V) — the 8-cell row walk with 3 hits; list O(1) — the length. The matrix wins membership; the list wins the census.',
          },
          {
            q: 'R10 (8.1). The one-component census, cold. Before the flood, run the union-find over all eleven tracks: how many unions merge, how many are refused, and why does the count land at exactly one component?',
            solution: [
              'Take the arithmetic first: 8 stations begin as 8 singleton components. Every merging union reduces the count by exactly 1, and the count lands at 1 — so the merging unions number exactly 7.',
              'So, account for the tracks: 11 tracks offered, 7 merged — the count 8 → 1 — which leaves $11 - 7 = 4$ refused.',
              'Now, name the refused kind: each refusal is a track whose two ends are already connected — a cycle closing. And the map’s four edges beyond the tree law’s 7 built exactly those cycles.',
              'Check against the tree law: 7 merging unions join 8 stations — a spanning tree in the making — and the other 4 tracks are the cycles’ redundancy, refused as already-connected.',
              'Hence the census: one component, 7 merging unions, 4 refused. The whole network is connected — and the four refusals are the graph’s freedom over n − 1 = 7, made visible in the union-find’s own arithmetic.',
            ],
            answer: '7 merging unions (8 → 1) and 4 refused — every refusal a cycle closing. The count lands at one component: the whole network is connected, and the 4 refusals are the graph’s freedom over the tree law n − 1 = 7.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R11 (8.3). The two orders side by side, cold. Cover the plate, recite both orders from Ambavane. Then explain — from the disciplines, not from memory — why BFS visits Ekveera sixth while DFS visits her fourth, and why both walks reach all eight stations.',
            solution: [
              'Take the plate covered and recite: BFS — Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan; DFS — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane.',
              'So, place Ekveera in BFS: she is discovered when Cheladi — a level-1 station — dequeues. And the queue already holds Dhamane ahead of her, discovered when Bhorgiri dequeued. So she is visited sixth, after Dhamane, exactly as the FIFO discipline orders the discoveries.',
              'Now, place Ekveera in DFS: she is visited fourth. The dive goes Ambavane → Bhorgiri → Dhamane → Ekveera, because depth-first follows the first unvisited offer immediately: Bhorgiri’s list offers Dhamane, Dhamane’s offers Ekveera — three hops deep before any backtrack.',
              'Check the reachability honesty: both orders list exactly the eight stations of Ambavane’s component — the two walks are two disciplines over one reachability — and on this map the whole network is that one component, so both visits close at 8.',
              'Hence the costs agree too: every station dequeued or dived once, every track touched once — both walks O(V + E). And the register’s standing form is exactly this: given the drawing, produce the two orders and the levels, from the disciplines.',
            ],
            answer: 'BFS: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan (Ekveera sixth — she enqueues when Cheladi dequeues, behind Dhamane). DFS: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane (Ekveera fourth — the dive follows the first offer: Bhorgiri, then Dhamane, then Ekveera). Both reach all 8 — one component, two disciplines, both O(V + E).',
            figures: [
              {
                caption: 'The fresh walk drill plate for this solution: the two traversal orders ledgered. Above, the BFS walk — eight cells in visit order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan, each with its visit badge and its level chip: level 0 for Ambavane, level 1 for Bhorgiri, Cheladi and Fagane, level 2 for the other four — the frontier census 1 / 3 / 4. Below, the DFS walk — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane, each with its visit badge and its recursion-depth chip, depth 1 through depth 8: one dive through all eight stations, then seven back-outs.',
                svg: ds8RWalkDrillSvg(),
              },
            ],
          },
          {
            q: 'R12 (8.4). The after-state and the craft, cold. After the flood’s six merging unions: name the two components and their members, answer the parcels’ question, and state the craft that prices every FIND and UNION — including the bound and what “effectively constant” honestly means.',
            solution: [
              'Take the two sets the six merges built: the six-station West+North — Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi — and the East pair — Dhamane, Ekveera.',
              'So, verify the East’s isolation: all four tracks leaving the East zone are on the severed list — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — and the zone’s only survivor, Dhamane–Ekveera, stays inside. The East pair is an island.',
              'Now, answer the parcels’ question: from any West+North station the parcels still reach Ambavane; from Dhamane or Ekveera they do not — and the answer came from FIND, not from a walk.',
              'Check the craft: FIND with path compression — the walked path re-pointed at the root, so the next FIND along the same lane rides one hop — and UNION by rank — the shorter tree hung under the taller’s root — price every operation at the amortized bound α(n), the inverse Ackermann.',
              'Hence the honesty: α(n) is not a constant. It is a function that grows so slowly it stays under 5 for any addressable n, and “effectively constant” means exactly that. The proof is not needed here, and the register accepts the bound as named.',
            ],
            answer: 'Two components: the West+North six [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] and the East pair [Dhamane, Ekveera]. Parcels reach Ambavane from the West+North, not from the East. The craft: path compression with union by rank, the amortized bound α(n) — effectively constant for any addressable n.',
          },
          {
            q: 'R13 (the doorstep). The synthesis, named forward. Set the graph’s V + E against the earlier structures’ n, place all eleven structures on one plate with their prices, and name the families that ride them into the Algorithms book.',
            solution: [
              'Take the graph’s arithmetic: its work is priced in V + E — 8 + 11 = 19 units of traversal on the maintenance map — because the work is two-knit: every station visited once, every track touched once.',
              'So, set it against the book’s earlier prices: the array’s log n, the list’s n, the trees’ log n, the heap’s log n, the hash’s 1 — all functions of one size dial. The graph carries two. On a sparse map E rides near V; on a dense map E rides near V² — the representation choice follows.',
              'Now, read the plate: the array (O(log n) sorted search, O(n) insert), the list (the O(n) walk, the two-write insert), the stack and the queue (O(1) at their ends), the BST (O(h)), the AVL (log n guaranteed), the threaded tree (the successor one hop), the B-family (3 reads at a million), the heap (peek O(1), extract O(log n)), the hash (one probe at α = 0.48), the graph (edge test O(1) on the matrix, traversal O(V + E) on the list) — with the union-find standing beside the graph’s row at α(n).',
              'Check the families waiting over the doorstep: the sorting families ride the array and the heap; Dijkstra rides the priority queue the heap gave — the lesson met at 6.3; Kruskal’s minimum spanning tree rides this unit’s union-find, the refused ring track its standing picture; the red-black tree stands past the AVL as the balanced family’s next name.',
              'Hence the fold: every structure on one plate, every price named, every family forward. And chapter 9’s synthesis is exactly this plate, read as one map.',
            ],
            answer: 'The graph: V + E (19 on the map) against the earlier structures’ n — two dials against one. Eleven structures priced: array, list, stack, queue, BST, AVL, threaded, B-family, heap, hash, graph — with the union-find at α(n). Forward: the sorting families, Dijkstra on the priority queue, Kruskal on the union-find, the red-black tree past the AVL.',
          },
        ],
      },
    ],
  },
]


export const lesson8R: Lesson = {
  id: 'ds-unit-8-completion-review',
  number: '8.R',
  title: 'Unit 8 Completion Review',
  concepts: [
          'The unit recited: 4 content seats + the review — the connectivity unit',
          'The concept map: the idea → the representation → the walk → the connectivity question',
          'The witnesses re-run: every engine-pinned number walked again',
          'The craft census: order censuses, representation arithmetic, after-state unions',
          'The cost table updated: eleven structures priced, array through graph',
  ],
  objectives: [
          'You can re-run the handshake census and the cycle rank',
          'You can re-run the matrix and list censuses with the queries priced',
          'You can re-run both walks: the BFS levels and the DFS order',
          'You can re-run the flood: the union ledger and the after-state',
          'You can name the ch.9 doorstep: the synthesis — the structure map with costs, the Algorithms families',
  ],
  prerequisites: ['ds-graph-idea-vocabulary', 'ds-representations-matrix-list', 'ds-traversals-structure-discipline', 'ds-disjoint-sets-union-find'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks8Ra,
    ...blocks8Rb,
    ...blocks8Rc,
  ],
}
