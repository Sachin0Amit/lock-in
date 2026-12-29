import type { Lesson } from '../../src/data/library/types'
/* Seat 5.R — “Unit 5 Completion Review”. Part A: the FOUR builders this
   review owns — ds5RConceptMapSvg() (the six stations and the five named
   edges: 5.1 the idea → 5.2 the binary census → 5.3 the BST → 5.4 the AVL
   → 5.5 the threads → 5.6 the disk family, with the chapter 6 doorstep),
   ds5RCostTableSvg() (the structure map with costs — every structure the
   book has priced so far, called by part C), ds5RTraversalDrillSvg() and
   ds5RRotationDrillSvg() (the two fresh drill plates, called by part C’s
   exercises; the word-check and the book assembly concatenate the three
   parts into one lesson, so the hoisted builders are in scope there) —
   plus the FIRST third of the lesson: the unit recited (6 + 1 = 7, the
   book’s biggest chapter; the census table) and THE CONCEPT MAP (the
   figure, the five edges read one by one, the ride across them). */

/* ------------------------------------------------------------------ */
/* THE CONCEPT MAP — six stations inside the unit boundary, joined by   */
/* five named edges: the narrowing (5.1 → 5.2, two named seats), the    */
/* order law (5.2 → 5.3, search as shape), the height problem          */
/* (5.3 → 5.4, arrival order rules), the wasted sixteen (5.4 → 5.5,     */
/* nulls become threads) and the memory wall (5.5 → 5.6, blocks, not   */
/* bytes). Each station carries its flagship witness in numbers. One   */
/* exit arrow leaves the boundary: the doorstep to chapter 6, where    */
/* the waitlist is served in O(log n) on the heap’s array address.     */
/* ------------------------------------------------------------------ */
function ds5RConceptMapSvg(): string {
  const W = 1000
  const H = 640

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

  const station = (cx: number, top: number, col: string, line1: string, line2: string, line3: string): string =>
    '<rect x="' + (cx - 110) + '" y="' + top + '" width="220" height="76" rx="9" fill="#e2e8f0" stroke="' + col + '" stroke-width="1.6"/>' +
    '<text x="' + cx + '" y="' + (top + 22) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + col + '">' + line1 + '</text>' +
    '<text x="' + cx + '" y="' + (top + 43) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + line2 + '</text>' +
    '<text x="' + cx + '" y="' + (top + 62) + '" text-anchor="middle" font-size="12" fill="#334155">' + line3 + '</text>'

  const edgeLabel = (cx: number, yAbove: number, name: string, detail: string, col: string): string =>
    '<text x="' + cx + '" y="' + yAbove + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + col + '">' + name + '</text>' +
    '<text x="' + cx + '" y="' + (yAbove + 26) + '" text-anchor="middle" font-size="12" fill="#64748b">' + detail + '</text>'

  const stations =
    station(150, 96, '#059669', '5.1 — the tree idea', 'the zone tree', '12 nodes · 11 edges · height 2') +
    station(500, 96, '#2563eb', '5.2 — the binary census', 'the perfect fifteen', '1 + 2 + 4 + 8 = 2⁴ − 1') +
    station(850, 96, '#2563eb', '5.3 — the BST', 'the two builds', 'heights 14 and 3 · Kiran 11 and 4') +
    station(850, 306, '#7c3aed', '5.4 — the AVL balance', 'the RR rotation', '43952 promoted · every BF 0') +
    station(500, 306, '#7c3aed', '5.5 — the threads', 'the null census', '16 = 15 + 1 null links') +
    station(150, 306, '#d97706', '5.6 — the disk family', 'the reservation archive', '100³ = 1,000,000 · 3 probes')

  const edges =
    arrow(266, 134, 384, 134, '#2563eb', 1.6) +
    arrow(616, 134, 740, 134, '#2563eb', 1.6) +
    arrow(850, 176, 850, 300, '#7c3aed', 1.6) +
    arrow(740, 344, 616, 344, '#7c3aed', 1.6) +
    arrow(390, 344, 266, 344, '#d97706', 1.6)

  const labels =
    edgeLabel(325, 128, 'the narrowing', 'two named seats', '#2563eb') +
    edgeLabel(678, 128, 'the order law', 'search as shape', '#2563eb') +
    '<text x="838" y="226" text-anchor="end" font-size="12" font-weight="700" fill="#7c3aed">the height problem</text>' +
    '<text x="838" y="244" text-anchor="end" font-size="12" fill="#64748b">arrival order rules</text>' +
    edgeLabel(678, 338, 'the wasted sixteen', 'nulls become threads', '#7c3aed') +
    edgeLabel(328, 338, 'the memory wall', 'blocks, not bytes', '#d97706')

  const boundary =
    '<rect x="20" y="62" width="960" height="430" rx="12" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="7 5"/>' +
    '<text x="964" y="84" text-anchor="end" font-size="12" font-weight="700" fill="#64748b">UNIT 5 — TREES</text>'

  const exit =
    arrow(500, 492, 500, 534, '#1e293b', 1.5) +
    '<text x="516" y="518" font-size="12" fill="#64748b">the doorstep — 5.2’s array address becomes the heap</text>' +
    '<rect x="300" y="540" width="400" height="68" rx="9" fill="#059669" stroke="#059669" stroke-width="1.6"/>' +
    '<text x="500" y="566" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">chapter 6 — heaps and priority queues</text>' +
    '<text x="500" y="586" text-anchor="middle" font-size="12" fill="#ffffff">the waitlist served in O(log n) — the heap’s address</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The unit 5 concept map: six stations inside a dashed boundary labelled unit 5 trees — 5.1 the tree idea with the zone tree of 12 nodes, 11 edges and height 2; 5.2 the binary census with the perfect fifteen 1 + 2 + 4 + 8 = 2⁴ − 1; 5.3 the BST with the two builds of heights 14 and 3 and Kiran’s search at 11 and 4 probes; 5.4 the AVL balance with the RR rotation promoting 43952 and every balance factor 0; 5.5 the threads with the null census 16 = 15 + 1; 5.6 the disk family with the reservation archive 100³ = 1,000,000 reached in 3 probes — joined by five named edges: the narrowing from 5.1 to 5.2, two named seats; the order law from 5.2 to 5.3, search as shape; the height problem from 5.3 to 5.4, arrival order rules; the wasted sixteen from 5.4 to 5.5, nulls become threads; and the memory wall from 5.5 to 5.6, blocks not bytes. An exit arrow leaves the boundary to chapter 6, heaps and priority queues, where the waitlist is served in O(log n)." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The unit’s concept map — six stations, five named edges</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">One structure refining itself six times: the idea narrows, takes an order, takes a law, recovers its waste, and moves to disk.</text>' +
    boundary +
    edges +
    labels +
    stations +
    exit +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COST TABLE — the structure map with costs: nine rows, every     */
/* structure the book has priced so far. Columns: the structure (with  */
/* its home chapter or lesson), its search price, its insert or serve */
/* price, and the one-line law behind the prices. A coloured tab      */
/* marks the family: blue for the linear chapters, emerald for the    */
/* stack-and-queue family, violet for the tree seats of this unit,    */
/* amber for the disk family. The waitlist row is the debt chapter 6  */
/* collects at last.                                                  */
/* ------------------------------------------------------------------ */
function ds5RCostTableSvg(): string {
  const W = 1000
  const H = 656

  const rows: { name: string; tag: string; col: string; search: string; insert: string; law1: string; law2: string }[] = [
    { name: 'the array', tag: 'chapter 2’s coach', col: '#2563eb', search: 'O(log n) sorted — 4 probes at 15', insert: 'O(n) — the mid-coach ripple', law1: 'the computed address — contiguity', law2: 'is the gift and the price' },
    { name: 'the linked list', tag: 'chapter 3’s rake', col: '#2563eb', search: 'O(n) — walk the couplings', insert: 'O(1) at a known node — 2 writes', law1: 'the insert the array cannot', law2: 'afford; the walk it cannot dodge' },
    { name: 'the stack', tag: 'chapter 4 · one open end', col: '#059669', search: '— not a searching structure', insert: 'push · pop · peek — all O(1)', law1: 'one open end: the discipline', law2: 'is the speed' },
    { name: 'the queue ring', tag: 'chapter 4 · two doors', col: '#059669', search: '— not a searching structure', insert: 'enqueue · dequeue — O(1)', law1: 'two doors and a ring', law2: 'of reused cells' },
    { name: 'the priority waitlist', tag: 'lesson 4.2’s scan', col: '#059669', search: 'serve by the O(n) scan', insert: 'O(1) — insert cheap', law1: 'the debt chapter 6’s heap', law2: 'collects at last' },
    { name: 'the BST', tag: 'lesson 5.3’s desk', col: '#7c3aed', search: 'O(h) — 4 balanced · 11 spine', insert: 'O(h) — a failed search, 1 write', law1: 'the order law; the arrival order', law2: 'sets the height' },
    { name: 'the AVL', tag: 'lesson 5.4’s register', col: '#7c3aed', search: 'O(log n) — at most 5 hops at 15', insert: 'O(log n), plus O(1) repairs', law1: 'the balance band keeps', law2: 'the logarithm guaranteed' },
    { name: 'the threaded tree', tag: 'lesson 5.5’s threads', col: '#7c3aed', search: 'the inorder walk — O(n), no stack', insert: 'the BST’s, threads re-aimed', law1: 'the 16 nulls become threads —', law2: 'the successor in one hop' },
    { name: 'the B-family', tag: 'lesson 5.6’s archive', col: '#d97706', search: '3 node reads at 1,000,000', insert: 'one node read per level', law1: 'the fan-out flattens the tree —', law2: '100³ = 1,000,000 bookings' },
  ]

  let body = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const y = 102 + i * 60
    const fill = i % 2 === 0 ? '#ffffff' : '#e2e8f0'
    body +=
      '<rect x="20" y="' + y + '" width="960" height="52" rx="8" fill="' + fill + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="20" y="' + y + '" width="7" height="52" rx="3" fill="' + r.col + '"/>' +
      '<text x="38" y="' + (y + 22) + '" font-size="13" font-weight="700" fill="#1e293b">' + r.name + '</text>' +
      '<text x="38" y="' + (y + 41) + '" font-size="12" fill="#64748b">' + r.tag + '</text>' +
      '<text x="274" y="' + (y + 31) + '" font-size="12" fill="#1e293b">' + r.search + '</text>' +
      '<text x="520" y="' + (y + 31) + '" font-size="12" fill="#1e293b">' + r.insert + '</text>' +
      '<text x="738" y="' + (y + 23) + '" font-size="12" font-weight="700" fill="#334155">' + r.law1 + '</text>' +
      '<text x="738" y="' + (y + 41) + '" font-size="12" fill="#334155">' + r.law2 + '</text>'
  }

  const headers =
    '<text x="38" y="88" font-size="12.5" font-weight="700" fill="#334155">STRUCTURE</text>' +
    '<text x="274" y="88" font-size="12.5" font-weight="700" fill="#334155">SEARCH</text>' +
    '<text x="520" y="88" font-size="12.5" font-weight="700" fill="#334155">INSERT · SERVE</text>' +
    '<text x="738" y="88" font-size="12.5" font-weight="700" fill="#334155">THE HONEST LAW</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost table: nine structure rows priced on search, insert or serve, and the law behind each price. The array: search O of log n on the sorted roster, four probes at fifteen, insert O of n, the mid-coach ripple. The linked list: search O of n walking the couplings, insert O of 1 at a known node, two writes. The stack: push, pop and peek all O of 1. The queue ring: enqueue and dequeue O of 1. The priority waitlist of lesson 4.2: serve by the O of n scan, insert O of 1 — the debt chapter 6 collects. The BST: search O of h, four probes balanced and eleven on the spine, insert a failed search plus one write. The AVL: search O of log n, at most five hops at fifteen, insert O of log n plus O of 1 repairs. The threaded tree: the inorder walk O of n with no stack, the successor in one hop. The B-family: three node reads at a million bookings, the fan-out flattening the tree, 100 cubed equals 1,000,000." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The cost table — every structure the book has priced so far</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Nine rows, one honest ledger: what each structure charges to find, to add, to serve — and the law behind the price.</text>' +
    headers +
    body +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE TRAVERSAL DRILL PLATE (solution figure) — the zone tree drawn    */
/* with each node carrying its preorder visit rank (the number above   */
/* the name, HQ 1 through Hadshi 12), beside the rank ledger: every    */
/* node’s preorder, postorder and level-order ranks in three          */
/* coloured columns. The drill strip at the foot: cover a column,       */
/* recite the walk, then check.                                        */
/* ------------------------------------------------------------------ */
function ds5RTraversalDrillSvg(): string {
  const W = 1000
  const H = 560

  const twoLine = (cx: number, cy: number, w: number, rank: string, name: string, stroke: string, fill: string, rankInk: string, nameInk: string): string =>
    '<rect x="' + (cx - w / 2) + '" y="' + (cy - 20) + '" width="' + w + '" height="40" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + rankInk + '">' + rank + '</text>' +
    '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + nameInk + '">' + name + '</text>'

  const link = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#64748b" stroke-width="1.4"/>'

  const edges =
    link(330, 120, 170, 180) + link(330, 120, 330, 180) + link(330, 120, 490, 180) +
    link(170, 220, 60, 290) + link(170, 220, 136, 290) + link(170, 220, 212, 290) +
    link(330, 220, 288, 290) + link(330, 220, 364, 290) +
    link(490, 220, 440, 290) + link(490, 220, 516, 290) + link(490, 220, 592, 290)

  const nodes =
    twoLine(330, 100, 88, '1', 'HQ', '#2563eb', '#2563eb', '#ffffff', '#ffffff') +
    twoLine(170, 200, 96, '2', 'West', '#059669', '#059669', '#ffffff', '#ffffff') +
    twoLine(330, 200, 96, '6', 'East', '#059669', '#059669', '#ffffff', '#ffffff') +
    twoLine(490, 200, 96, '9', 'North', '#059669', '#059669', '#ffffff', '#ffffff') +
    twoLine(60, 310, 72, '3', 'Ambavane', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(136, 310, 72, '4', 'Bhorgiri', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(212, 310, 72, '5', 'Cheladi', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(288, 310, 72, '7', 'Dhamane', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(364, 310, 72, '8', 'Ekveera', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(440, 310, 72, '10', 'Fagane', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(516, 310, 76, '11', 'Ghodegoan', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b') +
    twoLine(592, 310, 72, '12', 'Hadshi', '#94a3b8', '#e2e8f0', '#2563eb', '#1e293b')

  const ledger: { node: string; pre: string; post: string; lev: string }[] = [
    { node: 'HQ', pre: '1', post: '12', lev: '1' },
    { node: 'West', pre: '2', post: '4', lev: '2' },
    { node: 'Ambavane', pre: '3', post: '1', lev: '5' },
    { node: 'Bhorgiri', pre: '4', post: '2', lev: '6' },
    { node: 'Cheladi', pre: '5', post: '3', lev: '7' },
    { node: 'East', pre: '6', post: '7', lev: '3' },
    { node: 'Dhamane', pre: '7', post: '5', lev: '8' },
    { node: 'Ekveera', pre: '8', post: '6', lev: '9' },
    { node: 'North', pre: '9', post: '11', lev: '4' },
    { node: 'Fagane', pre: '10', post: '8', lev: '10' },
    { node: 'Ghodegoan', pre: '11', post: '9', lev: '11' },
    { node: 'Hadshi', pre: '12', post: '10', lev: '12' },
  ]
  let ledgerSvg =
    '<rect x="656" y="64" width="328" height="404" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="672" y="88" font-size="13" font-weight="700" fill="#1e293b">THE RANK LEDGER</text>' +
    '<text x="672" y="112" font-size="12" font-weight="700" fill="#334155">node</text>' +
    '<text x="792" y="112" font-size="12" font-weight="700" fill="#2563eb">pre</text>' +
    '<text x="856" y="112" font-size="12" font-weight="700" fill="#d97706">post</text>' +
    '<text x="924" y="112" font-size="12" font-weight="700" fill="#7c3aed">level</text>' +
    '<line x1="672" y1="120" x2="968" y2="120" stroke="#94a3b8" stroke-width="1"/>'
  for (let i = 0; i < ledger.length; i++) {
    const r = ledger[i]
    const y = 138 + i * 27
    ledgerSvg +=
      '<text x="672" y="' + y + '" font-size="12" font-weight="700" fill="#1e293b">' + r.node + '</text>' +
      '<text x="792" y="' + y + '" font-size="12" font-weight="700" fill="#2563eb">' + r.pre + '</text>' +
      '<text x="856" y="' + y + '" font-size="12" font-weight="700" fill="#d97706">' + r.post + '</text>' +
      '<text x="924" y="' + y + '" font-size="12" font-weight="700" fill="#7c3aed">' + r.lev + '</text>'
  }

  const strip =
    '<rect x="20" y="484" width="960" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="504" font-size="13" font-weight="700" fill="#1e293b">THE DRILL — cover a column, recite the walk, then check</text>' +
    '<text x="36" y="522" font-size="12" fill="#334155">preorder — the manifest read · postorder — the audit read · level order — the muster, rank by rank</text>' +
    '<text x="36" y="538" font-size="12" fill="#334155">every walk visits each of the 12 nodes exactly once — 12 visits, no repeats, no omissions</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The traversal drill plate: the zone tree with each node box carrying its preorder visit rank — HQ 1, West 2, Ambavane 3, Bhorgiri 4, Cheladi 5, East 6, Dhamane 7, Ekveera 8, North 9, Fagane 10, Ghodegoan 11, Hadshi 12 — beside a rank ledger listing every node’s preorder rank in blue, postorder rank in amber and level-order rank in violet, with a drill strip at the foot: cover a column, recite the walk, then check — every walk visits each of the twelve nodes exactly once." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The traversal drill — one tree, three rank columns</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Each box carries its preorder visit number; the ledger holds all three walks’ ranks — cover a column and recite.</text>' +
    '<text x="24" y="374" font-size="12" fill="#64748b">the visit numbers ARE the preorder census — the recursion read aloud, HQ 1 through Hadshi 12</text>' +
    edges +
    nodes +
    ledgerSvg +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE ROTATION DRILL PLATE (solution figure) — two fresh arrivals at  */
/* the AVL register. Panel (a): 46546, then 47187, then 47828 — the    */
/* right spine, the root reading BF −2, the two steps both RIGHT —    */
/* RR. Panel (b): 47828, then 46546, then 47187 — the zigzag, the     */
/* root reading BF +2, the steps LEFT then RIGHT — LR. Both roads     */
/* end at the shared after-tree: 47187 root, 46546 left, 47828       */
/* right — height 1, every BF 0, the inorder unchanged.               */
/* ------------------------------------------------------------------ */
function ds5RRotationDrillSvg(): string {
  const W = 1000
  const H = 644

  const circle = (cx: number, cy: number, key: string, stroke: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + key + '</text>'

  const link = (x1: number, y1: number, x2: number, y2: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#64748b" stroke-width="1.8"/>'

  const pill = (x: number, y: number, label: string, fill: string): string => {
    const w = 22 + label.length * 7
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="21" rx="10.5" fill="' + fill + '"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 15.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }
  const stepChip = (cx: number, cy: number, letter: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + letter + '</text>'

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
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="1.5"/>' + head(x2, y2, x2 - x1, y2 - y1, col)

  const panelA =
    '<text x="36" y="84" font-size="13" font-weight="700" fill="#1e293b">DRILL (a) — 46546, then 47187, then 47828</text>' +
    link(170, 150, 250, 248) + link(250, 248, 330, 346) +
    circle(170, 150, '46546', '#dc2626') +
    circle(250, 248, '47187', '#334155') +
    circle(330, 346, '47828', '#334155') +
    pill(40, 118, 'BF −2', '#dc2626') +
    stepChip(224, 192, 'R') + stepChip(304, 290, 'R') +
    '<text x="36" y="400" font-size="12" fill="#334155">the taller path turns RIGHT to 47187, then RIGHT to 47828 —</text>' +
    '<text x="36" y="418" font-size="12" font-weight="700" fill="#1e293b">the RR case: one left rotation at 46546</text>'

  const panelB =
    '<text x="516" y="84" font-size="13" font-weight="700" fill="#1e293b">DRILL (b) — 47828, then 46546, then 47187</text>' +
    link(750, 150, 640, 258) + link(640, 258, 742, 366) +
    circle(750, 150, '47828', '#dc2626') +
    circle(640, 258, '46546', '#334155') +
    circle(742, 366, '47187', '#334155') +
    pill(806, 118, 'BF +2', '#dc2626') +
    stepChip(684, 198, 'L') + stepChip(700, 306, 'R') +
    '<text x="516" y="400" font-size="12" fill="#334155">the taller path turns LEFT to 46546, then RIGHT to 47187 —</text>' +
    '<text x="516" y="418" font-size="12" font-weight="700" fill="#1e293b">the LR case: left at the child, then right at the node</text>'

  const arrows =
    arrow(250, 432, 426, 462, '#2563eb') +
    arrow(750, 432, 574, 462, '#7c3aed') +
    '<text x="36" y="466" font-size="12" font-weight="700" fill="#2563eb">one left rotation at 46546</text>' +
    '<text x="964" y="466" text-anchor="end" font-size="12" font-weight="700" fill="#7c3aed">left at 46546, then right at 47828</text>'

  const after =
    '<text x="500" y="448" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">THE SHARED AFTER-TREE</text>' +
    link(500, 496, 404, 576) + link(500, 496, 596, 576) +
    circle(500, 496, '47187', '#059669') +
    circle(404, 576, '46546', '#334155') +
    circle(596, 576, '47828', '#334155') +
    pill(552, 470, 'BF 0', '#059669') +
    pill(316, 588, 'BF 0', '#059669') +
    pill(676, 588, 'BF 0', '#059669') +
    '<text x="500" y="626" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">height 1 · every BF 0 · the inorder 46546 · 47187 · 47828 unchanged — two roads, one destination</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The rotation drill: panel (a) shows the bookings 46546, 47187 and 47828 arriving in that order to build a right spine, the root 46546 reading balance factor −2, the two steps both turning right — the RR case, repaired by one left rotation at 46546. Panel (b) shows 47828, 46546 and 47187 building a zigzag, the root 47828 reading balance factor +2, the steps turning left then right — the LR case, repaired by a left rotation at the child 46546 and then a right rotation at 47828. Both roads end at the shared after-tree: 47187 at the root with 46546 at its left and 47828 at its right, height 1, every balance factor 0, the inorder 46546 · 47187 · 47828 unchanged." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The rotation drill — two fresh arrivals, one destination</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Read the balance factor at the tipping node, spell the two steps down the taller side, name the repair — then check the shared after-tree.</text>' +
    panelA +
    panelB +
    arrows +
    after +
    '</svg>'
  )
}

export const blocks5Ra: Block[] = [
  { kind: 'heading', text: 'The whole unit, said out loud — six lessons and one review' },

  {
    kind: 'para',
    text: 'Unit 4’s review ended at a door with a sign. The sign read: everything shipped so far is a line. Chapter 2’s coach was a line of berths. Chapter 3’s rake was a line of coupled records. Chapter 4’s stack was a line with one door. Its queue was a line with two. The door promised one thing. The next unit would finally let a structure branch. Chapter 5 kept that promise in the biggest way this book knows. ‘Trees’ is the longest chapter of the nine. It holds six content lessons plus this completion review — seven seats in all. And every one of the six grows on the same branching root. The tree idea of lesson 5.1 was not a sixth structure beside the five before it. It was the shape the whole second half of the book stands on. And the five lessons that followed were one structure refining itself five times. Have you read the six in order? Then you already own everything this review says out loud. This review has a different job. It wants you to say it too — out loud, numbers first — until the witnesses answer before you even think. That is the whole game: say it until it says itself.',
  },

  {
    kind: 'para',
    text: 'The railway carried the whole unit. One short paragraph can name its four carriers. The zone tree of lesson 5.1 gave the hierarchy its names. HQ sits at the root. The zones West, East and North sit one rung down. The eight stations sit two rungs down. That is twelve nodes, eleven edges, height 2. The reservation desk of lesson 5.3 gave the searching its cargo. That is the fifteen-PNR roster, Abhay’s 41207 through the roster’s last number. Kiran’s 47187 is the booking every walk kept pricing. The AVL register of lesson 5.4 gave the balance problem its repair. One left rotation on the three-key witness. Three pointer writes. The height falling from 2 to 1. And the reservation archive behind the desk gave the unit’s last lesson its scale. A million bookings on disk. Any one of them reached in three probes. All of this lives on the book’s own railway — the Amba Valley line. No witness below is borrowed from any textbook. Every number in this review was first walked in the valley. You walked them once. Now you walk them again.',
  },

  {
    kind: 'para',
    text: 'Take the census before the recital. Why first? Because the census is this review’s table of contents: six seats, six flagship witnesses, six one-line laws. The witnesses are the unit’s engine receipts — every number was computed, not asserted, in the seat that owns it. And this review’s third section re-walks each receipt as a drill. Read the law column as a ladder. Climb it slowly, one rung at a time. Each rung stands on the rung below it. Drop one rung, and everything above it collapses. That is not decoration. It is the unit’s actual shape — which lesson needs which. And the concept map that follows draws it.',
  },

  {
    kind: 'table',
    caption: 'The unit census — six seats. Each seat brings its flagship witness and its one-line law. Every number comes back in this review’s witness section, re-walked.',
    head: ['Seat', 'The seat’s name', 'Its flagship witness', 'Its one-line law'],
    rows: [
      ['5.1', 'The Tree Idea and the Traversal Census', 'the zone tree — 12 nodes, 11 edges, height 2', 'one root, one parent per node, n − 1 edges — and three walks flatten the shape into a line'],
      ['5.2', 'Binary Trees and Their Properties', 'the perfect fifteen — 1 + 2 + 4 + 8 = 2⁴ − 1', 'level i holds at most 2ⁱ nodes, and n nodes force height ⌈log₂(n + 1)⌉ − 1'],
      ['5.3', 'BST: Search Organised as Structure', 'the two builds — heights 14 and 3, Kiran at 11 hops and 4', 'left subtree below the key, right subtree above — and the inorder walk prints the sorted roster'],
      ['5.4', 'The Balance Problem: AVL', 'the RR rotation — 43952 promoted, every BF 0', 'keep the balance factor inside −1, 0, +1 at every node; repair violations with O(1) rotations'],
      ['5.5', 'The Threaded Binary Tree, Named', 'the null census — 16 = 15 + 1', 'the n + 1 null links become threads, and the inorder walk runs with no stack and no recursion'],
      ['5.6', 'External Balance: B, B+ and B* Trees', 'the archive — 100³ = 1,000,000 bookings in 3 probes', 'each node holds t − 1 to 2t − 1 keys: the fan-out flattens the tree for the disk'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table once, column by column, the way an auditor would. The seat names are the chapter’s table of contents, word for word. The witnesses are concrete. You can point at every one of them. Not “a tree with n nodes” — twelve nodes and eleven edges. Not “a balanced build” — the same fifteen keys standing at heights 14 and 3. Not “a local repair” — one specific rotation promoting one specific key, 43952. And the law column is the unit’s spine in six sentences. The tree law. The level census. The order law. The balance band. The null census. The t-census. Six laws, one structure. That is the review’s first real claim, and the concept map’s whole point.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this chapter is the book’s biggest',
    text: 'The chapter count is not a scheduling accident. It is the subject’s shape. Trees carry this book’s search structures. The BST and the AVL are trees with laws poured in. The threaded tree is a tree with its waste recycled. And the B-family is a tree rebuilt for the disk. Chapter 6 grows the heap on the complete tree’s shoulders — on the same array address lesson 5.2 pinned. Chapter 8 finally lets the loops in. Why? Because a graph is exactly a tree plus permission to cycle. Even the shelf’s neighbours lean on this unit. The Algorithms book’s red-black trees and the Database Management Systems book’s B+ trees are this unit’s two named hand-offs. They are cross-referenced at their doors, never copied here. Six seats is what the branching idea honestly costs. That is a fair price for the book’s biggest idea.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, said out loud',
    steps: [
      'Take 5.1 first: the zone tree owns 1 root, 3 zones and 8 stations — 12 nodes in all. The tree law gives it exactly 12 − 1 = 11 edges. The height is 2, because the longest walk HQ → zone → station crosses two edges. And its three walks — preorder, postorder, level order — each visit all twelve nodes exactly once.',
      'So, 5.2 narrows the world to two named seats per node. Now the censuses turn into arithmetic. Level i holds at most 2ⁱ nodes — 1, 2, 4, 8. And the perfect tree of height 3 seats the fifteen-passenger roster exactly: 1 + 2 + 4 + 8 = 15 = 2⁴ − 1.',
      'Now, 5.3 pours the order law in. Every left subtree sits below the key. Every right subtree sits above. And the same fifteen keys build twice. The sorted arrival grows a right spine of height 14, and Kiran 47187 is found at the eleventh probe. The median-first perfect tree stands at height 3, and the same search takes four probes.',
      'Check 5.4: the balance law keeps every node’s balance factor inside −1, 0, +1. The three-key witness 41207 → 43952 → 46546 tips the root to −2. One left rotation promotes 43952. Height 1, every BF 0, three pointer writes, no data moved. And the engine’s own AVL build holds the sorted fifteen at height 4.',
      'Now, 5.5 counts the waste. The fifteen-node tree owns 2 × 15 = 30 child links. It spends n − 1 = 14 of them on edges. That leaves 16 = 15 + 1 null links. The threads convert them into predecessor and successor hops. And the inorder walk runs with no stack and no recursion.',
      'Hence 5.6 moves to disk. Each B-tree node holds t − 1 to 2t − 1 keys over t to 2t children. And the archive’s 100-way fan-out makes the height arithmetic 100³ = 1,000,000. That is a million bookings, three node reads — against a binary tree’s twenty-ish.',
    ],
    answer: 'The six laws in one breath: n − 1 edges; at most 2ⁱ per level and ⌈log₂(n + 1)⌉ − 1 forced height; order as shape with O(h) verbs; the balance band with O(1) repairs; n + 1 nulls made into threads; the t-census with the fan-out flattening the tree — 100³ = 1,000,000 in 3 probes.',
  },

  { kind: 'heading', text: 'The concept map — six stations joined by five named edges' },

  {
    kind: 'para',
    text: 'An honest review map is not a decoration. It is a check of which lesson needs which. So fix the grammar before the drawing. A station is a lesson. It sits on the map for one reason: the station before it left a door open. An edge is that door. It is the exact, nameable reason the next lesson had to exist — the question the old shape could receive but could not answer. Six stations, five edges. That is a path, not a web. Why? Because the unit is one structure refining itself six times. Each refinement is forced by a specific failure of the shape before it. Learn the five edges by name, and you can rebuild the whole chapter’s story from an empty page. Try it now: name the five edges, then read on and check.',
  },

  {
    kind: 'para',
    text: 'Name the five edges now, before any drawing. Each name is one sentence of chapter history. The **narrowing** runs 5.1 → 5.2. Here the general tree’s many-children freedom is traded away. In return, every node gets at most two children, in two named seats, left and right — and the fourth walk, the inorder, which 5.1 had to refuse, becomes a thing you can define. The **order law** runs 5.2 → 5.3. Pour in one rule: “smaller keys left, larger keys right, recursively.” The binary shape becomes a searching machine — chapter 1’s binary search standing upright as a structure. The **height problem** runs 5.3 → 5.4. The order law promises order and nothing about shape. The arrival order rules the height — the spine of 14 against the perfect 3. So the tree needs a law that repairs its own balance, right there, at O(1) a repair. The **wasted sixteen** runs 5.4 → 5.5. Even balanced, the fifteen-node tree still pays for n + 1 = 16 null links that point at nothing. The threaded variant puts exactly that waste to work. The **memory wall** runs 5.5 → 5.6. A RAM pointer cannot ride a disk block. On disk, a block read is the unit of cost. So the tree must fan out wide to keep the node reads few. Say each edge name out loud once. The map is yours after that.',
  },

  {
    kind: 'figure',
    caption: 'The unit’s concept map: six stations inside the dashed unit boundary — 5.1 the tree idea (the zone tree, 12 nodes · 11 edges · height 2), 5.2 the binary census (the perfect fifteen, 1 + 2 + 4 + 8 = 2⁴ − 1), 5.3 the BST (the two builds, heights 14 and 3, Kiran 11 and 4), 5.4 the AVL balance (the RR rotation, 43952 promoted, every BF 0), 5.5 the threads (the null census 16 = 15 + 1), 5.6 the disk family (the archive, 100³ = 1,000,000 in 3 probes) — joined by the five named edges: the narrowing, the order law, the height problem, the wasted sixteen, the memory wall; one exit arrow leaves the boundary for chapter 6’s heaps, where the waitlist is finally served in O(log n).',
    svg: ds5RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. The narrowing is visible in the witnesses. The zone tree’s HQ owns three children. That is lawful for a general tree — and impossible in the binary world. The perfect fifteen’s every node owns at most two, named left and right. The order law is visible in the two builds. The same fifteen keys are lawful at every node in both trees. And yet the sorted build’s spine stands at 14 while the median-first stands at 3. The law says nothing about which. The height problem is visible in the probe census. Kiran’s 47187 costs eleven hops on the spine and four on the balanced tree. Nothing in the BST contract preferred either. The wasted sixteen is visible in the link count: 30 links bought, 14 spent on edges, 16 aimed at nothing — until the threads aim them. And the memory wall is visible in the archive’s arithmetic. A binary tree of a million keys costs twenty node reads. The 100-way fan-out costs three. Why? A disk pays per block, not per byte. That is the whole map, read honestly: every number has a home.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the six seats as six structures',
    text: 'Here is the classic misreading of a chapter this size. You file the seats away as six unrelated structures — “general trees, binary trees, BSTs, AVLs, threaded trees, B-trees” — and then you reach for the right file by memory. The map refuses the filing cabinet. There is one structure here, the rooted branching tree. Six laws were added to it, one at a time. The BST is a binary tree plus the order law. The AVL is a BST plus the balance band. The threaded tree is any of these plus the thread convention on the nulls. The B-tree is the whole idea rebuilt around the block instead of the pointer. Drop a middle rung, and the later stations lose their meaning. An AVL question you cannot answer without the order law is a rotation you cannot check — because the inorder, not the shape, is what the rotation must preserve. One tree, six laws — hold that, and the chapter shrinks to size.',
  },

  {
    kind: 'table',
    caption: 'The five edges of the concept map. Each row shows the exact hand-off the edge carries, and the witness number that rides it.',
    head: ['The edge', 'Runs', 'The exact hand-off', 'The number that rides it'],
    rows: [
      ['the narrowing', '5.1 → 5.2', 'at most two children, in two named seats — left and right; the inorder walk becomes definable', 'level caps 1, 2, 4, 8'],
      ['the order law', '5.2 → 5.3', 'smaller keys left, larger keys right, recursively — the shape remembers every comparison’s discard', 'the two builds: heights 14 and 3'],
      ['the height problem', '5.3 → 5.4', 'the order law promises order and no shape; the arrival order decides, so the tree must enforce a balance law on itself', 'Kiran 11 hops against 4'],
      ['the wasted sixteen', '5.4 → 5.5', 'the balanced tree still pays for n + 1 null links — threads convert the waste into predecessor and successor hops', '16 = 15 + 1'],
      ['the memory wall', '5.5 → 5.6', 'a pointer cannot ride a disk block; the node fans out to keep the block reads few', '100³ = 1,000,000 at height 3'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Ride the map — the five hand-offs, in numbers',
    steps: [
      'Take the first station: the zone tree’s census stands at 12 nodes — 1 root, 3 zones, 8 stations. The tree law gives it 11 edges. And the two-rung walk HQ → zone → station gives it height 2.',
      'So, cross the narrowing: with two named seats per node, the level caps double storey by storey — 1, 2, 4, 8. And the fifteen-passenger roster seats exactly in the perfect tree of height 3: 1 + 2 + 4 + 8 = 15 = 2⁴ − 1.',
      'Now, cross the order law: the same fifteen PNRs, poured into the binary shape, build twice. Arrive sorted, and they grow the spine of height 14. Arrive median-first, and they grow the perfect tree of height 3. Kiran’s search pays 11 probes on the first build and 4 on the second.',
      'Check the height problem’s answer: the AVL law repairs every tipping node at O(1). The witness 41207 → 43952 → 46546 falls from a BF of −2 to every BF 0 in three pointer writes. And the engine’s own build holds the sorted fifteen at height 4, with no search above h + 1 = 5 nodes.',
      'Now, cross the wasted sixteen: the fifteen-node tree owns 16 null links — 15 + 1, the census. The threads aim them at inorder predecessors and successors. So the sorted roster walks with no stack and no recursion.',
      'Hence the last crossing, the memory wall: the archive fans out 100 ways per node. Three levels of that fan-out reach 100³ = 1,000,000 bookings. That is 3 node reads against the binary tree’s twenty-ish — the unit’s last receipt.',
    ],
    answer: 'The ride in one line: 12 nodes and 11 edges → caps 1, 2, 4, 8 summing to 2⁴ − 1 → heights 14 against 3 with Kiran at 11 against 4 → the AVL’s height 4 at three writes a repair → the threaded 16 = 15 + 1 → 100³ = 1,000,000 in 3 probes.',
  },
]

/* Seat 5.R — “Unit 5 Completion Review”. Part B: the MIDDLE third —
   THE WITNESSES RE-RUN, every content pin re-walked as a review drill:
   the 12-node zone tree’s three traversals (Illustration 3 + the census
   table + the ring’s algorithm re-hired); the perfect fifteen and the
   height laws (the band table, the two height laws’ callout); the two
   roster builds with Kiran’s 11-and-4 walks and the absent 46000
   (Illustration 4, the search ledger, the inorder law); the RR rotation
   read as a census with the three-build register’s ledger (Illustration
   5); the null census 16 = 15 + 1 (the derivation); the 3-probe archive
   with the t-census (Illustration 6, the two-homes insight). */

export const blocks5Rb: Block[] = [
  { kind: 'heading', text: 'The witnesses re-run — every receipt walked again' },

  {
    kind: 'para',
    text: 'A review that only lists its numbers would be a table of contents wearing a hat. So this section re-runs the unit’s witnesses the way the seats first ran them. Node by node. Probe by probe. Census by census. Treat each witness as a drill. Cover the paragraph beneath its name with your hand. Say out loud what you believe the numbers were. Then check. The one you get wrong is the seat to reopen tonight. The one you get right costs you thirty seconds. Every number below was first computed in a content seat of this chapter. Nothing new is derived here. Nothing is asserted that the seats did not walk. Ready? Cover the first one now.',
  },

  {
    kind: 'para',
    text: 'The witnesses are also the unit’s receipts — in the accountant’s sense. A receipt is proof: the laws were not merely stated. They were run against the railway’s own data. The zone tree proves the tree law on twelve named nodes. The perfect fifteen proves the level census at every cap at once. The two builds prove that the order law is silent on shape. And the AVL build proves that a law can speak where the order law would not. The null census proves the linked representation’s hidden inventory. The archive proves the fan-out’s arithmetic at a million-bookmark scale. Six receipts, one per station of the concept map. The review walks them in map order. A receipt cannot lie. That is why the register trusts numbers.',
  },

  {
    kind: 'para',
    text: '**Witness one — the zone tree and its three walks.** The unit’s founding witness is the Amba Valley control hierarchy. HQ sits at the root. The zones West, East and North sit at depth 1. The eight stations sit at depth 2: Ambavane, Bhorgiri and Cheladi under West; Dhamane and Ekveera under East; Fagane, Ghodegoan and Hadshi under North. Its census is three counts that agree: 12 nodes, 11 edges (one per non-root node, the tree law), height 2 (the two-rung walk HQ → zone → station). And because a report is a line, the seat’s second half was the traversal census. That is the three rules that flatten the shape honestly. Each rule visits every node exactly once. Re-run all three now, from the sibling order pinned in 5.1: West, East, North under HQ, and each zone’s stations in their listed order. Walk them slowly, and count out loud as you go.',
  },

  {
    kind: 'algorithm',
    title: 'The level-order walk — the ring, re-hired',
    lines: [
      { code: 'LEVEL-ORDER(T)', note: 'the muster’s machine, unchanged from lesson 5.1' },
      { code: '  Q ← an empty queue', note: 'chapter 4’s ring, back at work' },
      { code: '  ENQUEUE(Q, T.root)', note: 'the walk opens holding the root alone' },
      { code: '  while Q is not empty', note: 'every resident is served exactly once' },
      { code: '    x ← DEQUEUE(Q)', note: 'first in, first served — the breadth law' },
      { code: '    visit(x)', note: 'the census prints the node as it is served' },
      { code: '    for each child c of x, in sibling order', note: 'the order the tree pins' },
      { code: '      ENQUEUE(Q, c)', note: 'the next level gathers at the back' },
    ],
    note: 'The ring peaks at eight residents — all eight stations, reached the moment North is served — and then only drains, because leaves enqueue nothing; the serve column, read top to bottom, is the level-order census.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The three traversals, walked again',
    steps: [
      'Take the preorder first — visit the node, then each child’s subtree in sibling order. HQ prints. Then West’s family as one unbroken block: West, Ambavane, Bhorgiri, Cheladi. Then East’s: East, Dhamane, Ekveera. Then North’s: North, Fagane, Ghodegoan, Hadshi. The full census: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. Twelve names, one line, no repeats.',
      'So, the postorder — each family closes before its head. Ambavane, Bhorgiri, Cheladi print, and only then West. Dhamane, Ekveera, then East. Fagane, Ghodegoan, Hadshi, then North. And HQ — whose family is the whole tree — prints last of all. The census closes at the root.',
      'Now, the level order — the ring at work. The ring opens holding HQ alone. Serving HQ enqueues West, East and North. Serving West enqueues its three stations behind North. Serving East and North enqueues the remaining five stations behind those. The ring’s peak: eight residents, all stations. And the leaves drain it serve by serve.',
      'Check the endpoints. The preorder opens at the root and closes at Hadshi, the last child of the last family. The postorder opens at Ambavane, the first child-order leaf, and closes at the root. The level order opens at the root — the ring’s first resident — and closes at Hadshi, the deepest level’s last node.',
      'Hence the shared census: every walk visits each of the 12 nodes exactly once. Twelve visits, no repeats, no omissions, O(n) apiece. And the choice between the three is never about correctness. It is about which question the printed line must answer: the manifest, the audit, or the muster.',
    ],
    answer: 'Preorder: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. Postorder: Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ. Level order: HQ, West, East, North, then the eight stations in sibling order.',
  },

  {
    kind: 'table',
    caption: 'The three censuses of the zone tree, side by side. The same twelve names, in three honest orders — each walk opens and closes exactly where its rule forces.',
    head: ['The walk', 'The twelve names, in visit order', 'Opens at', 'Closes at', 'The question it answers'],
    rows: [
      ['preorder — visit, then each child in order', 'HQ · West · Ambavane · Bhorgiri · Cheladi · East · Dhamane · Ekveera · North · Fagane · Ghodegoan · Hadshi', 'the root HQ', 'Hadshi', '“who is this unit, and what does it own?” — the manifest'],
      ['postorder — each child first, then the node', 'Ambavane · Bhorgiri · Cheladi · West · Dhamane · Ekveera · East · Fagane · Ghodegoan · Hadshi · North · HQ', 'Ambavane — a leaf', 'the root HQ', '“what does each family amount to before we name its head?” — the audit'],
      ['level order — the ring, rank by rank', 'HQ · West · East · North · Ambavane · Bhorgiri · Cheladi · Dhamane · Ekveera · Fagane · Ghodegoan · Hadshi', 'the root HQ', 'Hadshi', '“who stands at each rank?” — the muster'],
    ],
  },

  {
    kind: 'para',
    text: 'One law from this witness deserves its own sentence, because the examination register loves it: subtrees are blocks. In the preorder, a zone’s name is followed at once by its family and nothing else. In the postorder, a zone’s name closes its family. The block law lets you run a census backwards. Find a name, and the block around it is that node’s entire subtree, unbroken. It is also the first tool for rebuilding a tree from two of its walks. Drill it on the North subtree tonight. Preorder: North, Fagane, Ghodegoan, Hadshi. Postorder: Fagane, Ghodegoan, Hadshi, North. The four names, one block, closed by their head at the census’s tail. Say it as a rule: find the name, own the block.',
  },

  {
    kind: 'para',
    text: '**Witness two — the perfect fifteen and the height laws.** The binary seat’s witness was a seating. The fifteen-passenger roster, P1 through P15, sits in the perfect binary tree of height 3. P1 sits alone on level 0. P2 and P3 sit on level 1. P4 through P7 sit on level 2. The eight leaves P8 through P15 fill every seat of level 3. The census behind the seating is the level law: level i holds at most 2ⁱ nodes — 1, 2, 4, 8 — because every node owns at most two named seats. Sum the caps, and the perfect tree’s size falls out as a geometric identity the seat proved twice. Each full level doubles the running total and adds one. The total always stays one short of the next power of two. One cap per storey — that is the whole seating chart.',
  },

  {
    kind: 'equation',
    latex: '1 + 2 + 4 + 8 = 2^4 - 1 = 15',
    note: 'The perfect tree of height 3: every level cap achieved at once. The identity holds at every height — a perfect tree of height h holds 2ʰ⁺¹ − 1 nodes — and one short of 16 is exactly the roster’s fifteen.',
  },

  {
    kind: 'formula',
    name: 'The height law',
    latex: 'h \\ge \\lceil \\log_2(n + 1) \\rceil - 1',
    note: 'A binary tree with n nodes cannot stand any shallower: just turn the level caps around. For the roster’s fifteen, ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. For the eight stations alone, ⌈log₂ 9⌉ − 1 = 3 — the same minimum. Why? Seven berths fit in levels 0 through 2, and the eighth has nowhere lawful to sit but level 3.',
  },

  {
    kind: 'table',
    caption: 'The height law’s band around the roster. Each row gives a node count, its forced minimum height, and the shape that achieves it — or defies it.',
    head: ['Nodes n', 'The law ⌈log₂(n + 1)⌉ − 1', 'Minimum height', 'The witness'],
    rows: [
      ['7', '⌈log₂ 8⌉ − 1 = 3 − 1 = 2', '2', 'the perfect tree 1 + 2 + 4 achieves it exactly'],
      ['8', '⌈log₂ 9⌉ − 1 = 4 − 1 = 3', '3', 'the eighth node opens level 3 — as the eight stations do'],
      ['14', '⌈log₂ 15⌉ − 1 = 4 − 1 = 3', '3', 'the band witness: 7 < 14 ≤ 15 = 7 + 8'],
      ['15', '⌈log₂ 16⌉ − 1 = 4 − 1 = 3', '3', 'the perfect fifteen achieve it — the median-first build’s tree'],
      ['15, badly', '— the law is a floor, not a ceiling', '14', 'the sorted build’s spine: n − 1 = 14, lawful at every node'],
    ],
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The two height laws — the floor and the AVL’s ceiling',
    text: 'The binary height law is a floor. n nodes force height at least ⌈log₂(n + 1)⌉ − 1. And nothing in the binary tree’s definition stops the height from running all the way to n − 1. The skew witness — a chain of fifteen nodes standing fourteen levels tall — is a perfectly legal binary tree. The AVL law installs the ceiling. Keep the balance factor — height(left) − height(right) — inside −1, 0, +1 at every node, and the height can never cross about 1.44 · log₂(n + 2). For the fifteen, that bound reads 1.44 · log₂ 16 ≈ 5.75. The engine’s own AVL build of the sorted fifteen delivered height 4. That is one level above the perfect minimum 3, and two under the bound. The whole balance story in one line: the floor is arithmetic, the ceiling is law. Floors come free. Ceilings are built.',
  },

  {
    kind: 'para',
    text: '**Witness three — the two builds, and the walks that price them.** The searching seat’s witness was a tale of two builds. Its law was one sentence: at every node, every key in the left subtree is smaller than the node’s key, and every key in the right subtree is larger — recursively, all the way down. Poured into the fifteen-PNR roster, that order law is silent about exactly one thing: shape. Insert the roster sorted — the way manifests print — and every arriving key is the largest so far. Every verdict says too small. Every graft lands at the tail. That is the right spine: fifteen nodes, height n − 1 = 14 — a linked list wearing a tree’s clothes. Insert the same keys median-first — 45264, then 42640, then 47828, then the middles of the quarters — and the build lands exactly on the height law’s floor: the perfect tree, height 3. Same keys, two shapes — that is the whole lesson in four words.',
  },

  {
    kind: 'para',
    text: 'The walks price the difference. The desk’s favourite booking is Kiran’s 47187. Down the spine, the search reads the roster in rank order — a linear scan standing upright. On the median-first tree, the search halves. Fifteen candidates, then the right subtree’s seven, then three, then one. The found booking arrives at the fourth probe. And the walks cost the same when they fail. The absent PNR 46000 shares Kiran’s first three hops. It parts left at 46546, where Kiran turns right. It ends at Indrayani’s 45905, with her null right link saying not found. Four probes — and the gap verdict for free: 46000 belongs between 45905 and 46546, exactly where an insert would graft. Count the probes yourself if you doubt it.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Kiran’s walk on both trees — and the gap',
    steps: [
      'Take the spine first: the search for Kiran 47187 begins at the root 41207 — too small, right — and walks the roster in rank order. Probe 2 lands at 41538, probe 3 at the roster’s third number, probe 4 at 42640, probe 5 at the fifth, probe 6 at 43952, probe 7 at the seventh, probe 8 at Harsh’s 45264, probe 9 at Indrayani’s 45905, probe 10 at 46546. Every verdict: too small. Every step: right.',
      'So, probe 11 lands on 47187 itself: found. Eleven probes. The roster’s first eleven keys, read in order. Nothing was ever discarded, because the spine offers only one side to discard from.',
      'Now, the median-first tree. Probe 1 at the root 45264: 47187 is larger — too small, go right — and the left subtree’s seven bookings are discarded. Probe 2 at 47828: too large, left. Probe 3 at 46546: too small, right. Probe 4 at 47187: found. The candidate count falls 15 → 7 → 3 → 1 — exactly the halving of chapter 1’s binary search.',
      'Check the absent walk of 46000 on the same tree. Probes 1, 2 and 3 are identical — 45264, 47828, 46546. But 46000 is smaller than 46546, so the walk turns left to 45905. Probe 4 finds 46000 larger than her: the right link is null. The verdict is not found, in the gap between 45905 and 46546.',
      'Hence the ledger: found at 4, refused at 4. The search pays for the levels it descends, not for its success. And on the spine, both walks would merely read the roster: found at the eleventh probe, and the same absent booking refused at the tenth, at 46546’s null left link.',
    ],
    answer: 'Kiran 47187: found at probe 11 on the spine (reading ranks 1 through 11), at probe 4 on the balanced tree (45264 → 47828 → 46546 → 47187). The absent 46000: refused at probe 4 at 45905’s null right link on the balanced tree, and at probe 10 at 46546’s null left link on the spine.',
  },

  {
    kind: 'table',
    caption: 'The search ledger — the same fifteen keys in three builds, and what fixes each price. The AVL row is the seat 5.4 engine, run on the same sorted arrival.',
    head: ['The tree', 'Height', 'Kiran 47187', 'The absent 46000', 'What fixes the price'],
    rows: [
      ['the degenerate spine — the sorted build', '14', 'found at probe 11', 'refused at probe 10 — 46546’s null left link', 'nothing: the arrival order rules'],
      ['the median-first tree — the rebuild', '3', 'found at probe 4', 'refused at probe 4 — 45905’s null right link', 'the builder’s care, spent once, before the first graft'],
      ['the AVL build — the law at every graft', '4', 'at most h + 1 = 5 nodes visited', 'the same law bounds the refusal', 'the structural law — every graft, every time'],
    ],
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The inorder law — the unit’s most-loved theorem',
    text: 'A binary tree is a BST if and only if its inorder walk lists the keys in ascending order. The forward direction is the order law unrolled. Everything printed before a node comes from its left subtree, and is smaller. Everything after comes from the right, and is larger. The reverse is the examiner’s working test. Walk the tree inorder, and the first descent in the printed sequence convicts the tree of breaking the order law somewhere. That is one O(n) traversal — complete, where edge-by-edge checking is not. Both builds of the witness obey it identically. The spine’s inorder walks straight down the chain — every left link in a spine is null. The balanced tree’s inorder threads its shape. And both print the same sorted fifteen. One walk, one read, and the tree confesses.',
  },

  {
    kind: 'para',
    text: '**Witness four — the rotation, read as a census.** The balance seat’s witness was three bookings and one turn. The PNRs 41207, then 43952, then 46546 arrive in sorted order — the spine’s poison in a three-key dose. Walk the build graft by graft. 41207 roots the register. 43952 grafts at its right link. 46546 grafts at 43952’s right link. Now read the balance factors bottom-up, and the law’s refusal appears at the top. BF(46546) = 0. BF(43952) = −1. And BF(41207) = (−1) − 1 = −2 — two levels of difference, the AVL violation, at the root, the tipping node. The two steps down the taller side spell RIGHT, then RIGHT: the RR case. The repair is one left rotation at 41207. Watch it happen twice more in the drills.',
  },

  {
    kind: 'para',
    text: 'Why is the rotation safe? Because it is a re-shape, never a re-sort. 43952 rises to the root. 41207 drops to its left. 46546 stays on the right. And the inorder walk prints 41207 · 43952 · 46546 before and after — the sorted sequence the order law demands. The census of writes is the repair’s whole cost. The head link is re-aimed from 41207 to 43952 — one head change. 43952’s left link, null before, is now aimed at 41207 — one re-direction. 41207’s right link is released to the null — the second re-direction. Three pointer writes. No data moved. Height 2 fallen to 1. Every balance factor 0. The AVL law is restored, at O(1), whatever the register holds. Nothing else was touched. That is what O(1) means here.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The rotation census — and the AVL’s own build',
    steps: [
      'Take the before-state: the three-key right spine, height 2, the root’s badge reading BF −2 in warning red. The taller path turns right, then right — the RR case, named from the two steps alone.',
      'So, fire the repair: one left rotation at 41207. 43952 rises. 41207 drops to the left. 46546 keeps the right. Now re-read the census: height 1, every node’s balance factor 0, the inorder unchanged at 41207 · 43952 · 46546.',
      'Now, count the cost as the register counts it: one head change, two link re-directions — three pointer writes, zero data moves. The linked list’s two-write craft, promoted one level up to heal a tree.',
      'Check the engine’s own run: the same fifteen PNRs, inserted in sorted order into the AVL build, keep the height at 4. Every tipping node is repaired the moment it tips. The spine of 14 never forms. And no search can visit more than h + 1 = 5 nodes — against Kiran’s eleven hops down the naive spine.',
      'Hence the ledger of three builds on one roster of keys: 14 against 3 against 4, with 11 against 4 against at-most-5. Only the AVL column is a promise about the sixteenth booking. And that is the column a register actually needs.',
    ],
    answer: 'The RR witness: BF −2 at the root, one left rotation at 41207 promoting 43952, three pointer writes, height 1, every BF 0. The AVL build of the sorted fifteen: height 4, under the bound 1.44 · log₂ 16 ≈ 5.75, one level above the perfect minimum 3.',
  },

  {
    kind: 'table',
    caption: 'The register’s ledger — three builds of the same fifteen keys, and what fixes each height. This table is the unit’s balance story in four columns.',
    head: ['The build', 'Height', 'Kiran 47187’s search', 'What fixes the height'],
    rows: [
      ['the sorted naive build — 5.3’s spine', '14', '11 hops', 'nothing — the arrival order rules the shape'],
      ['the median-first build — 5.3’s rebuild', '3', '4 hops', 'the builder’s care, spent once, before the first graft'],
      ['the AVL build — 5.4’s engine run', '4', 'at most 5 hops — h + 1 at height 4', 'the structural law — every graft, every time, O(1) repairs'],
    ],
  },

  {
    kind: 'para',
    text: '**Witness five — the null census, and the threads that inherit it.** The threaded seat’s witness was an inventory of waste. A binary tree node owns two child links. On the roster’s fifteen nodes, that is 2 × 15 = 30 links bought. But the tree law spends only n − 1 = 14 of them on edges. The remaining 30 − 14 = 16 point at nothing. That is the null census: n + 1 null links, one more than the node count. Lesson 5.5’s move was to refuse the waste. In the threaded variant, the null right links become threads aimed at inorder successors, and the null lefts at predecessors. And the inorder walk — the walk the BST seat proved is the sorted roster — runs with no stack and no recursion. It follows child links down, and threads across. Sixteen links aimed at nothing on a fifteen-node tree — count them twice.',
  },

  {
    kind: 'derivation',
    title: 'The null census — why a fifteen-node tree owns exactly 16 null links',
    statement: 'The threaded variant of lesson 5.5 is built on an exact count of the waste a binary tree carries. Derive that count for the roster’s fifteen nodes.',
    steps: [
      { label: 'Count the links', explanation: 'Each of the n = 15 nodes owns two child links — a left and a right. So the whole tree pays for 2 × 15 = 30 links, whatever the shape.' },
      { label: 'Count the edges', formula: 'n - 1 = 15 - 1 = 14', explanation: 'The tree law of lesson 5.1 prices any tree at exactly n − 1 edges. Every edge is one link doing parent-child work — the same count the zone tree witnessed at 12 − 1 = 11.' },
      { label: 'Subtract', formula: '2n - (n - 1) = n + 1 = 16', explanation: 'The links that point at nothing number 30 − 14 = 16. That is the null census, n + 1 — one more than the node count, whatever the shape.' },
      { label: 'Check the small cases', explanation: 'A single node owns 2 links and 0 edges, hence 2 nulls = 1 + 1. A two-node tree owns 4 links and 1 edge, hence 3 nulls = 2 + 1. The law holds at every size, and the perfect fifteen waste exactly 16.' },
    ],
    result: 'A binary tree with n nodes owns exactly n + 1 null links — 16 = 15 + 1 on the roster — the inventory the threads inherit and convert into predecessor and successor hops.',
  },

  {
    kind: 'para',
    text: 'Say exactly what the conversion buys, because the register asks it in one line. The inorder walk of a plain tree needs recursion — a call stack of frames, one per open ancestor. Or it needs an explicit stack of paused nodes. The threaded tree needs neither. Why? Every null the walk would fall into is now a thread aimed at the next name in the sorted sequence. Walk down child links until a leaf. Take the thread up to the successor. Repeat. The sorted roster prints with no stack at all, and the successor of any node is one hop away. The waste was 16 links. The gift is the walk they were wasted on. Hold that sentence: it is a favourite exam line.',
  },

  {
    kind: 'para',
    text: '**Witness six — the archive, and the t-census.** The disk seat’s witness was the reservation archive: 1,000,000 bookings, and the desk’s question — how many node reads does one search pay? The unit of cost changed. On disk you pay per block read, not per pointer followed. A binary tree of a million keys stands about twenty levels tall — 2²⁰ = 1,048,576 is the first power of two past a million — so the binary archive pays twenty-ish reads per search. The B-family’s answer is the fan-out. Widen the node until a block holds many keys and many children, and the height collapses. The archive’s nodes are 100-way — up to 100 children each. Three levels of that fan-out reach 100 × 100 × 100 = 1,000,000 bookings exactly. The height-3 archive: three probes per search. Three reads, any booking — that is the archive’s whole boast.',
  },

  {
    kind: 'formula',
    name: 'The t-census of a B-tree node',
    latex: 't - 1 \\le \\text{keys} \\le 2t - 1, \\quad t \\le \\text{children} \\le 2t',
    note: 'Every node holds between t − 1 and 2t − 1 keys, over between t and 2t children. At t = 2 the census reads 1 to 3 keys over 2 to 4 children — the 2-3-4 tree. The archive’s 100-way fan-out reads t = 50: 49 to 99 keys over 50 to 100 children.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. The archive’s three probes',
    steps: [
      'Take the opening read: the search begins at the root — one disk block, one read. The root’s keys steer the walk to exactly one of up to 100 children. Ninety-nine ways down are discarded at a stroke. The verdict does for the fan-out what it did for the BST’s two ways.',
      'So, the second read: the chosen child steers again — one read, one child chosen, ninety-nine ways discarded. The walk is now one level from the bookings.',
      'Now, the third read: the chosen node holds the bookings, and the census the fan-out bought stands revealed. Three levels of 100-way branching cover 100 × 100 × 100 = 1,000,000 of them — exactly the archive’s size.',
      'Check the minimum: two levels cover only 100 × 100 = 10,000 — short of a million by two orders. So height 3 is forced, exactly as the binary height law forced level 3 to open for the fifteenth booking. It is the same law, read in base 100.',
      'Hence the price: three node reads, one per level, against the binary tree’s twenty-ish. The fan-out is the only difference between the two archives. And the t-census is what keeps every node fat enough for the arithmetic to hold.',
    ],
    answer: 'Height 3 is exact — 100² = 10,000 falls short, 100³ = 1,000,000 does not — and the search reads one node per level: 3 probes, against the binary tree’s ≈ 20 reads (2²⁰ = 1,048,576 first passes a million).',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The height law’s two homes — RAM and disk',
    text: 'Stand back, and the unit’s two height laws are one law wearing two bases. In RAM, the binary fan-out is 2, and fifteen keys need ⌈log₂ 16⌉ − 1 = 3 levels. On disk, the block pays per read, so the fan-out is widened to 100, and a million bookings need ⌈log₁₀₀ 1,000,000⌉ = 3 levels. The same logarithm, a different base — and the same engineering move underneath both. Buy balance once, in the medium’s own currency. The AVL buys it in pointer writes. The B-tree buys it in node width. That is the unit’s final lesson, and the door to the Database Management Systems book. There the disk family is grown in full — B+, B*, and their kin — on exactly this arithmetic. Same law, two homes — that is the unit’s last surprise.',
  },
]

/* Seat 5.R — “Unit 5 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS (the register’s four trace families; the cost table
   figure ds5RCostTableSvg(); the week plan), THE CH.6 DOORSTEP (heaps
   and priority queues — 4.2’s O(n) waitlist scan improved to O(log n);
   the complete tree’s array representation as the heap’s address;
   Illustration 7), the quiz (pinned key [4, 4, 1, 0, 3]) and the
   exercise census (13 questions across L1/L2/L3 spanning all six seats,
   at least two drills per seat, every solution a worked chain of 4+
   connective-led steps) — the solution builders ds5RTraversalDrillSvg()
   and ds5RRotationDrillSvg() are defined in part A and called here. */

export const blocks5Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the register’s four families of questions, and the cost table' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register does not examine this unit as history. It examines it as craft. And the craft arrives in four families of trace questions. Every one of them is answered by a witness this review has already re-run. That is the whole point of re-running them. The register’s questions are the witnesses with the names changed. Learn the family. Recognise the question. Reach for the matching drill. The four families, with the drill that owns each, are the census below. Treat it as your menu of drills.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Traversal traces — given a drawn tree, produce or identify a walk: the zone tree’s three pinned censuses, the block law for reading a census backwards into its subtree, and the endpoints law — which walks must open at the root, and which must close there.',
      'BST walks — probe-by-probe verdict ledgers on the two builds: found walks like Kiran’s 11-and-4, absent walks ending at a named null link like 46000’s, and the inorder test that convicts or clears a drawn tree in one O(n) pass.',
      'Rotation identification — find the tipping node, read the balance factor with the sign convention (left minus right), spell the two steps down the taller side into LL, RR, LR or RL, name the repair, and trace the after-state with every balance factor.',
      'B-tree arithmetic — the t-census band, the height forced by the fan-out, and the node-read count: 100³ = 1,000,000 at height 3, against 2²⁰ = 1,048,576 for the binary tree of the same million bookings.',
    ],
  },

  {
    kind: 'para',
    text: 'The second half of the craft census is the unit’s one-page ledger of prices. Every structure this book has shipped so far is in it. The linear chapters’ three. The stack-and-queue family. The unit’s four tree seats. Each is priced on its search, its insert or serve, and named with the law behind the price. Read it the way an engineer reads a catalogue — not as a ranking, but as a menu whose columns are questions. The structure you want is the one whose cheap column is the verb you actually perform. And the waitlist row is printed in this table for exactly one reason: its serve price is the debt chapter 6 was waiting to collect. Read the columns as questions, and the table reads itself.',
  },

  {
    kind: 'figure',
    caption: 'The cost table — every structure priced so far: the array (O(log n) sorted search, O(n) insert, the ripple), the linked list (O(n) search, the two-write insert), the stack and the queue ring (all O(1) at their doors), the priority waitlist of 4.2 (O(1) insert, the O(n) serve scan), the BST (O(h) — 4 balanced, 11 on the spine), the AVL (O(log n) guaranteed, at most 5 hops at fifteen), the threaded tree (the inorder walk O(n) with no stack, the successor in one hop), and the B-family (3 node reads at 1,000,000 — the fan-out flattening the tree, 100³ = 1,000,000).',
    svg: ds5RCostTableSvg(),
  },

  {
    kind: 'para',
    text: 'Read the table row by row. Each row is a chapter’s honest confession. The array confesses that computed addresses and the mid-coach ripple are one contract, not two gifts. The linked list confesses the mirror: cheap writes, expensive walks. The stack and the ring confess nothing. Their disciplines are their speeds, and O(1) at one end or two is the whole story. The waitlist confesses the unit’s outstanding debt: insert O(1), serve O(n) — cheap to join, expensive to judge. And the four tree rows confess together that the unit was never about trees for their own sake. Each row is a search price. The price falls from O(h) to a guaranteed O(log n), to a no-stack O(n) walk, to 3 reads at a million — exactly as the laws were added one at a time. Every price on the page has a reason.',
  },

  {
    kind: 'para',
    text: 'A review owes you one honest forecast besides. Nothing in this unit decays at the same rate. So the re-practice plan should not treat it as one subject. The census-shaped laws — the tree law, the level caps, the height law, the t-census — are single-glance sentences with receipts. They keep themselves. The two skills that decay fastest are the procedures: tracing a traversal and identifying a rotation. Both must run under pressure, with no intermediate receipt, until the last line lands. Schedule the procedures, not the laws. Your calendar is a structure too.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Today, warm: take the five-item quiz below, then re-run the three traversals of Illustration 3 from memory — cover the drill plate’s columns and recite before you check a single rank.',
      'In three days, cold: work the exercise census below as a self-test — write every verdict down before reading any solution, and tag each miss with the seat that owns it; a seat missed twice is a seat to reopen.',
      'In a week, re-drill only the two procedures: a fresh traversal trace on the zone tree, and a fresh rotation identification on three arriving keys — the register loves exactly these two, and they are the ones Friday takes first.',
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, named',
    text: 'Two of the four families dominate the tree questions the register asks. Both are procedures. The traversal trace appears as “give the postorder of this tree” — or, harder, “which of these sequences can be a preorder.” It is answered by the endpoints law and the block law together. The rotation identification appears as “the keys arrive in this order; give the tree after the repair.” It is answered by the tipping node, the two steps, and the after-state census with every balance factor. The B-tree arithmetic appears as a number: the maximum keys a tree of given height and t holds, or the minimum height for a given count. That is pure t-census and fan-out work. Practise what decays. The laws will keep themselves. Name the family, and the drill picks itself.',
  },

  { kind: 'heading', text: 'The doorstep to chapter 6 — the heap’s home address' },

  {
    kind: 'para',
    text: 'Stand on the doorstep, and look back at the debt one last time. Lesson 4.2 shipped the priority queue as the queue family’s honest confession. It is a waitlist that inserts in O(1). But it serves the most urgent passenger only by scanning all n names. Insert cheap. Judge expensive. Nothing in chapters 2 through 4 could collect that debt. Why? Nothing shipped so far keeps its extreme at a fixed address. The heap — chapter 6’s first structure — collects it. And the unit you have just reviewed already owns its entire address system. That is why this section is a doorstep, not a cliff. A doorstep is still your own floor.',
  },

  {
    kind: 'para',
    text: 'The heap’s shape is lesson 5.2’s complete tree. Every level is filled except possibly the last. The last fills strictly left to right — gap-free packing that seats into array cells 1 through n, with no holes. The heap’s law is one sentence added inside each node: a parent’s payload outranks its children’s. Together they put the most urgent passenger permanently in cell 1 — the root. So serving the waitlist is no longer a search at all. Read cell 1, and the answer is standing there. What remains after a serve is the repair. Move the last leaf to the root, and sift it down along at most the height’s edges. On the fifteen-name waitlist that height is 3 — the perfect tree’s own height. That is O(log n), against the scan of all fifteen. And the address arithmetic is the doorstep’s gift. Node i’s parent sits at ⌊i/2⌋. Its children sit at 2i and 2i + 1. No pointers, no links — kinship as multiplication and halving. Multiply to go down, halve to climb up.',
  },

  {
    kind: 'formula',
    name: 'The heap’s address — the complete tree’s array arithmetic',
    latex: 'parent(i) = \\lfloor i/2 \\rfloor, \\quad left(i) = 2i, \\quad right(i) = 2i + 1',
    note: 'Lesson 5.2’s array representation, re-hired entire. Node 4’s children sit at cells 8 and 9; node 9’s parent at cell 4. The sift that restores the heap law walks these addresses, one level per step — O(log n) on a complete tree of n nodes.',
  },

  {
    kind: 'example',
    title: 'Illustration 7. The waitlist’s new shape',
    steps: [
      'Take the fifteen-name waitlist stored as the complete tree. The names seat level by level, left to right, into cells 1 through 15. The census is the perfect tree itself: 1 + 2 + 4 + 8 = 15, height 3.',
      'So, walk the address laws on it. Node 4’s children sit at cells 2 · 4 = 8 and 2 · 4 + 1 = 9. Node 9’s parent sits at ⌊9/2⌋ = 4. And the arithmetic checks itself: 9 = 2 · 4 + 1 names node 9 the right child of node 4.',
      'Now, walk to the right edge. Node 7’s children sit at cells 14 and 15 — both present, since n = 15. But node 8’s would sit at 16 and 17, beyond the count. Those are the leaves of the bottom storey, identified by arithmetic alone. No drawing consulted.',
      'Check the serve. The root — cell 1, the most urgent name — leaves. The last leaf, cell 15, moves to the root and sifts down. It compares at most one parent against its children per level — at most the height, three edges, of comparisons. Lesson 4.2’s list scanned all fifteen names every serve.',
      'Hence the debt collected: O(log n) serves, on the same array chapter 2 taught, with the tree that chapter 5 spent six lessons sharpening. The doorstep is not a new world. It is this one, re-addressed.',
    ],
    answer: 'The fifteen-name waitlist is the perfect tree of height 3 in cells 1 through 15: node 4 → children 8 and 9; node 9 → parent 4; node 7 → children 14 and 15; node 8 → none (16 and 17 lie beyond n). The serve reads cell 1 and sifts down at most 3 edges — O(log n) against 4.2’s O(n) scan.',
  },

  {
    kind: 'para',
    text: 'That is the unit, complete. One branching idea, refined six times — narrowed, ordered, balanced, threaded, and finally re-built for the disk. Every refinement was witnessed on the railway’s own numbers. Every one is priced on the cost table you can now draw from memory. Chapter 6 grows the heap and the priority queue on the address you have just walked, and hands heapsort onward to the Algorithms book. Chapter 7 refuses trees outright for the direct-address idea. Chapter 8 lets the loops in at last. The review’s own last act is below. Five questions to check yourself against. Thirteen drills — the census — to take cold. The valley’s trees are yours. Go prove it. Say the numbers once more tonight, and let them sleep.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The night supervisor wants the valley mustered rank by rank. First every node of depth 0, then every node of depth 1, then the whole of depth 2. And she wants it from the machine that runs on chapter 4’s ring. Which census does the desk print, and what is the law that produces it?',
        options: [
          'HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi — the walk that finishes each family block before the next one begins, opening at the root and closing at the last leaf',
          'Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ — the roll-up that closes each family before naming its head, opening at a leaf and closing at the root',
          'HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — because the recursion visits the root first, then runs through each child’s subtree in sibling order',
          'HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — because every zone’s subtree is walked as one unbroken block before the next zone’s begins',
          'HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — the ring serves the zones before any station, because the zones entered the ring first: first in, first served is the breadth law itself',
        ],
        answer: 4,
        explain:
          'The muster is the level-order census, and its machine is the queue. Serve the node at the front. Enqueue its children at the back, in sibling order. The prints happen as the serves happen. HQ is served first. The zones enter the ring before any station can. FIFO is the breadth law made structural. So the sequence is HQ, then West, East, North, then the eight stations in sibling order — option 4. Option 0 prints the preorder, the manifest read. It does open at the root. But it commits to West’s whole family before East is ever seen — Ambavane prints before East, which no rank-by-rank muster allows. Option 1 prints the postorder, the audit read. It opens at a leaf — children before parents — and closes at the root, the opposite of a muster’s shape. Options 2 and 3 print the right twelve names for the wrong reason. That is the classic half-mark trap. Option 2 credits the depth-first recursion, which cannot produce a level-by-level census, because it finishes each subtree as a block before the next begins. Option 3 cites the block law, which is precisely the preorder’s family-block property — the reason the preorder dives family-first, not the reason a census reads rank by rank. Only the ring’s law explains why no station overtakes a zone: the zones queued first, so they are served first. The machine and the law are the same story.',
      },
      {
        q: 'Kiran’s booking, PNR 47187, was priced on both of lesson 5.3’s builds of the same fifteen keys. What does her search cost on each build? And what fixes the price?',
        options: [
          '4 probes on both builds — the order law halves the world at every verdict, whatever the shape',
          '11 hops on both builds — a BST search always reads the roster in rank order',
          '4 hops on the spine and 11 on the balanced tree — the perfect tree’s depth wastes the probes the spine saves',
          '11 hops on the spine and 4 probes on the balanced tree — but the price is really fixed by the key count: fifteen keys cost fifteen-ish probes, and the balanced build only gets lucky',
          '11 hops down the spine of height 14, and 4 probes on the median-first tree of height 3 — the height, and never the key count, fixes the price: a search walks one edge per verdict, so it pays exactly the levels it descends',
        ],
        answer: 4,
        explain:
          'Walk both trees. Down the spine, the search reads the roster in rank order. It visits 41207, 41538 and onward. Every verdict: too small. Every step: right. It finds 47187, the roster’s eleventh key, at the eleventh probe. On the median-first tree, the walk is 45264 → 47828 → 46546 → 47187 — found at the fourth probe. The price-setter is the height. A search walks one edge per verdict, so it pays the levels it descends: 14 versus 3 — option 4. Option 0 awards the halving to the law instead of the shape. The order law permits discarding, but on the spine every verdict discards only a null left side. The candidate set never shrinks. Option 1 inverts the witness. Only the degenerate spine reads the roster in rank order. The balanced tree’s first probe discards seven bookings at a stroke. Option 2 swaps the two prices — and with them the whole moral. The height-14 spine is the expensive build, and the perfect tree the cheap one. Option 3 has both numbers but the wrong law. Fifteen keys do not cost fifteen-ish probes. The same fifteen cost 11 on one tree and 4 on the other. That is the proof that the height, set by the arrival order, is the entire price.',
      },
      {
        q: 'The bookings arrive 43952, then 41207, then 46546. The junior clerk reaches for the rotation table before reading the tree. What actually fires?',
        options: [
          'the RR case — the arrival grows a right spine, so one left rotation at 43952 promotes 41207 to the root',
          'nothing fires — 43952 roots the register with 41207 at its left and 46546 at its right: height 1, every balance factor 0, the tree already lawful',
          'the LL case — one right rotation at 43952 promotes 41207 to the root, with 46546 re-attached below it',
          'the LR case — the second graft zigzags, so the child turns first, then the node: two rotations in sequence',
          'the RL case — 46546 walks right to become the right child, and the zigzag demands a right rotation at the child, then a left rotation at 43952',
        ],
        answer: 1,
        explain:
          'Walk the build before the table. 43952 roots the empty register. 41207 is smaller: it walks one probe, turns left, and grafts as the left child. 46546 is larger: it walks one probe, turns right, and grafts as the right child. The finished tree is 43952 over two leaves — height 1. At the root, height(left) − height(right) = 0 − 0 = 0, and both leaves read 0 as well. No balance factor even leaves the band’s centre. So no violation exists, and no rotation fires — option 1. The AVL law is a fence, not a treadmill. It demands a repair when a factor reaches ±2, and nothing here comes close. Option 0 invents a spine. The arrival is not sorted — 41207 turns left before 46546 ever arrives. And then it errs mechanically: a left rotation at 43952 promotes the right child, so it would raise 46546, never 41207. Option 2 makes the mirror error. A right rotation at 43952 would indeed promote 41207, the left child. But there is nothing to repair — and rotating a balanced tree is vandalism, not maintenance. Options 3 and 4 name zigzags that need a grandchild on the child’s far side. LR wants the left child to own a right child. RL wants the right child a left one. This tree has no grandchild at all. Both are answers to a different arrival — the kind the drills below supply.',
      },
      {
        q: 'The reservation archive holds 1,000,000 bookings in a 100-way B-tree — every node fans out to as many as 100 children. What does one search cost there? And what would the same archive cost on a binary search tree?',
        options: [
          '3 node reads on the B-tree — the height-3 fan-out reaches any booking, because 100 × 100 × 100 = 1,000,000 exactly — against about 20 reads on a binary tree, since 2²⁰ = 1,048,576 is the first power of two past a million',
          '3 node reads on the B-tree, because the t-census forces every node to hold exactly 99 keys and exactly 100 children, full at every level',
          '20 node reads on the B-tree and 3 on the binary tree — the wide nodes cost more to read than a pointer hop, so the binary tree wins on disk',
          '1,000,000 node reads — even a fan-out cannot beat a scan; only hashing, in chapter 7, could',
          '100 node reads — one probe per way of the fan-out, since the search must try every child at each level',
        ],
        answer: 0,
        explain:
          'The archive’s arithmetic is the height law in base 100. Three levels of 100-way branching cover 100 × 100 × 100 = 1,000,000 bookings. A search reads one node per level — three probes. Two levels would cover only 100 × 100 = 10,000, so height 3 is the exact minimum. The binary tree of the same million keys stands about twenty levels tall, because 2²⁰ = 1,048,576 is the first power of two past a million — option 0. Option 1 misreads the t-census. The census is a band — t − 1 to 2t − 1 keys, and t to 2t children, 49 to 99 keys at t = 50 — not a demand for exactly full nodes. The root may hold a single key, and the height arithmetic still holds. Option 2 inverts the prices. The wide node is exactly what makes the read cheap, because one read buys a factor-100 discard. The binary tree pays per level precisely because each read discards only a factor of 2. Option 3 declares defeat against a scan the fan-out beats by chapter 1’s own halving logic — base 100 instead of base 2. And hashing is chapter 7’s door, named here only to be postponed. Option 4 charges one probe per way of the fan-out, as if the search tried every child. The keys inside the node steer the walk to one child and discard the other ninety-nine. That is the entire point of carrying 99 keys in one block. Wide nodes, few reads — that is the whole trade.',
      },
      {
        q: 'Lesson 4.2’s priority waitlist inserts in O(1) but serves the most urgent passenger with an O(n) scan. Which structure finally collects the debt, and what is its address?',
        options: [
          'the AVL tree — its balance law keeps the most urgent booking at the root, and the rotation serves it in O(1)',
          'the binary search tree — the inorder walk serves urgency order, one successor at a time',
          'the threaded tree — the threads hand over the successor in one hop, so the head of the waitlist is an O(1) find',
          'the heap — chapter 6’s complete tree stored in the array, node i’s parent at ⌊i/2⌋ and children at 2i and 2i + 1: the root is always the most urgent, and the sift that restores the law after a serve walks at most the height — O(log n)',
          'the B-tree — the 100-way fan-out reaches the most urgent booking in 3 node reads',
        ],
        answer: 3,
        explain:
          'The debt is the serve: finding the extreme. The heap collects it. A heap is a complete binary tree stored in the array, with one law inside each node: a parent’s payload outranks its children’s. So the most urgent passenger sits permanently in cell 1. Serving is reading the root, rather than searching. And the sift that repairs the law afterwards walks at most the height, on the address lesson 5.2 already pinned: parent ⌊i/2⌋, children 2i and 2i + 1 — option 3. Option 0 hands the job to the wrong law. The balance factor keeps two subtrees equal in height — it does not keep urgent payloads at the top. Nothing in a BF knows which passenger matters. Option 1 reaches for the inorder. But that is a full O(n) pass to reach the smallest key. Even a BST keyed by urgency makes you descend from the root to the minimum, paying the height to find what the heap simply stores at cell 1. Option 2 half-remembers 5.5. The threads hand over successors in key order from any node. But the waitlist’s head is the minimum, and no thread leads there. Reaching the minimum still costs the root-to-leftmost walk. Option 4 imports the disk family into memory. The B-tree’s arithmetic buys few block reads on disk. But the waitlist lives in RAM, and pays in comparisons — and a 100-way node would ask for a 99-key scan inside every read, the very scan the heap abolishes.',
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
            q: 'R1 (5.1). The three censuses, cold. Say the zone tree’s preorder, postorder and level-order walks out loud. Name each walk’s opening and closing node. Then state the census every walk shares.',
            solution: [
              'Take the preorder first — visit the node, then each child’s subtree in sibling order: HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi. It opens at the root and closes at Hadshi, the last child of the last family.',
              'So, the postorder — each family closed before its head: Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ. It opens at Ambavane, the first child-order leaf, and closes at the root, whose family is the whole tree.',
              'Now, the level order — the ring’s census: HQ, West, East, North, Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi. The zones are served before any station, because they entered the ring first. The eight stations follow in sibling order.',
              'Check the endpoints law. Two walks open at the root — the preorder and the level order, one diving, one spreading. Only the postorder closes there. The level order closes at Hadshi, because the deepest level’s last node is the last to enter the ring.',
              'Hence the shared census: every walk visits each of the 12 nodes exactly once — twelve visits, no repeats, no omissions, O(n) apiece. And the choice between the three is which question the printed line must answer: manifest, audit or muster. Twelve names, three honest orders.',
            ],
            answer:
              'Preorder HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi; postorder Ambavane, Bhorgiri, Cheladi, West, Dhamane, Ekveera, East, Fagane, Ghodegoan, Hadshi, North, HQ; level order HQ, West, East, North, then the eight stations. Endpoints: preorder HQ … Hadshi, postorder Ambavane … HQ, level order HQ … Hadshi. Every walk: 12 visits, exactly once each.',
            figures: [
              {
                caption:
                  'The traversal drill plate for this solution: the zone tree with each node carrying its preorder visit rank — HQ 1 through Hadshi 12 — beside the rank ledger’s preorder, postorder and level-order columns, with the drill strip: cover a column, recite the walk, then check.',
                svg: ds5RTraversalDrillSvg(),
              },
            ],
          },
          {
            q: 'R2 (5.2). The perfect fifteen, and the height law twice. Seat the roster P1 through P15 in the perfect binary tree. Give the level census and its sum. Then apply the height law to the fifteen, and to the eight stations alone.',
            solution: [
              'Take the seating level by level. Level 0 holds P1 alone. Level 1 holds P2 left and P3 right. Level 2 holds P4 through P7. Level 3 holds the eight leaves P8 through P15, left to right.',
              'So, the census: level i holds at most 2ⁱ nodes — 1, 2, 4, 8. The perfect fill achieves every cap at once, summing 1 + 2 + 4 + 8 = 15 = 2⁴ − 1, with all eight leaves on the bottom storey.',
              'Now, apply the height law to the fifteen: h ≥ ⌈log₂(15 + 1)⌉ − 1 = ⌈log₂ 16⌉ − 1 = 4 − 1 = 3. The perfect tree achieves the floor exactly. So 3 is not just a bound — it is the minimum.',
              'Check the eight stations alone: ⌈log₂(8 + 1)⌉ − 1 = ⌈log₂ 9⌉ − 1. And 8 < 9 ≤ 16 means 3 < log₂ 9 ≤ 4, so the ceiling is 4, and the demand is again 4 − 1 = 3. The eighth node opens level 3, exactly as the eighth station does.',
              'Hence both counts share the minimum height 3. Seven berths fit in levels 0 through 2, and the eighth has nowhere lawful to sit but level 3. Meanwhile the sorted build’s spine at 14 shows the law’s other face: it is a floor, never a ceiling. The law speaks loudest at the thresholds.',
            ],
            answer:
              'Levels: 1, 2, 4, 8 seats, filled exactly — 1 + 2 + 4 + 8 = 15 = 2⁴ − 1. The fifteen force height ⌈log₂ 16⌉ − 1 = 3; the eight stations force ⌈log₂ 9⌉ − 1 = 3 — the same minimum, because 8 opens level 3 and 15 fills it.',
          },
          {
            q: 'R3 (5.3). Kiran on both trees. Walk the search for Kiran’s 47187 on the degenerate spine and on the median-first tree, probe by probe. Give each price with its cause.',
            solution: [
              'Take the spine: the search begins at the root 41207 — too small, right — and reads the roster in rank order. Probe 2 at 41538. Probe 3 at the roster’s third number. Probe 4 at 42640. Probe 5 at the fifth. Probe 6 at 43952. Probe 7 at the seventh. Probe 8 at Harsh’s 45264. Probe 9 at Indrayani’s 45905. Probe 10 at 46546. Every verdict too small. Every step right.',
              'So, probe 11 lands on 47187 itself: found. The roster’s first eleven keys, read in order — a linear scan standing upright. Nothing was discarded, because the spine offers only a null left side at every probe.',
              'Now, the median-first tree. Probe 1 at the root 45264: 47187 is larger — too small, right — and the left subtree’s seven bookings are discarded. Probe 2 at 47828: too large, left. Probe 3 at 46546: too small, right. Probe 4 at 47187: found.',
              'Check the halving census: fifteen candidates, then the right subtree’s seven, then three, then one. Each verdict discards the larger share — exactly as chapter 1’s binary search did on the sorted coach.',
              'Hence the prices: 11 probes on the height-14 spine against 4 on the height-3 balanced tree. The height — and never the key count — fixes the walk, because a search pays one edge per verdict.',
            ],
            answer:
              'On the spine: found at the eleventh probe, having read ranks 1 through 11 in order. On the balanced tree: found at the fourth probe along 45264 → 47828 → 46546 → 47187, the candidates halving 15 → 7 → 3 → 1. The height sets the price: 14 against 3.',
          },
          {
            q: 'R4 (5.5). The null census. Count the null links on the fifteen-node roster tree. Derive the general law. Then say what the threaded variant does with every one of them.',
            solution: [
              'Take the link census first: each of the 15 nodes owns exactly two child links — a left and a right. So the tree pays for 2 × 15 = 30 links, whatever the shape.',
              'So, count the edges: the tree law of lesson 5.1 prices any tree at n − 1 edges. And 15 − 1 = 14 of the links are real parent-child bonds.',
              'Now, subtract: 30 − 14 = 16 links point at nothing. That is the null census, n + 1 = 15 + 1 = 16 — one more than the node count.',
              'Check the law on the small cases. A single node owns 2 links and 0 edges, hence 2 = 1 + 1 nulls. A two-node tree owns 4 links and 1 edge, hence 3 = 2 + 1. The law n + 1 holds at every size.',
              'Hence the threads’ inheritance: the null right links become threads aimed at inorder successors, and the null lefts at predecessors. And the inorder walk — the sorted roster itself — runs with no stack and no recursion, the successor always one hop away.',
            ],
            answer:
              '2 × 15 = 30 links bought, 14 spent on edges, 16 = 15 + 1 null links — the census n + 1. The threads convert them: right nulls to inorder successors, left nulls to predecessors, and the inorder walk needs no stack and no recursion.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R5 (5.1 + 5.3). The two rulers, on the search tree. Take the median-first roster tree. Give the depth of every pinned node, the tree’s height, and the height of 46546’s subtree. Then say which nodes’ depths equal the tree’s height — and why.',
            solution: [
              'Take the root: Harsh’s 45264 sits alone at depth 0 — the tree’s one parentless node.',
              'So, level 1 holds the two single-probe grafts — 42640 left and 47828 right — both at depth 1. Level 2 holds the middles of the quarters — 41538, 43952, 46546 and 49110 — all at depth 2.',
              'Now, level 3 holds the last eight. Among them are the pinned 41207 (41538’s left child) and 45905 and 47187 (46546’s left and right children) — depth 3, with the roster’s five unpinned numbers in their sorted slots beside them.',
              'Check the height: the deepest rung is the three-edge walk 45264 → 47828 → 46546 → 47187. So the tree’s height is 3. And 46546’s own subtree — 45905 and 47187 beneath him — owns height 1, while a lone leaf’s subtree owns 0.',
              'Hence the nodes whose depth equals the height are exactly the eight leaves of level 3. That equality is the perfect tree’s signature, not the rulers’ law. In the zone tree, the stations’ depth 2 equalled the height 2 only because every leaf sat on the bottom storey. The same shape-dependent coincidence holds here.',
            ],
            answer:
              '45264 depth 0; 42640 and 47828 depth 1; 41538, 43952, 46546 and 49110 depth 2; 41207, 45905 and 47187 depth 3. The tree’s height is 3; 46546’s subtree has height 1. The eight leaves of level 3 — and only they — have depth equal to the height.',
          },
          {
            q: 'R6 (5.3). The absent booking and the gap. PNR 46000 is asked of both builds. Walk both refusals. Then say exactly where an insert of 46000 would graft on the balanced tree.',
            solution: [
              'Take the balanced walk first. Probe 1 at 45264: 46000 is larger — too small, right. Probe 2 at 47828: too large, left. Probe 3 at 46546: too large, left. Probe 4 arrives at Indrayani’s 45905: 46000 is larger — too small, right — and the right link of 45905 is null. Not found, four probes.',
              'So, the spine walk: 46000 reads the rank order exactly as Kiran’s search did. Probes 1 through 9 land at 41207, 41538, the third number, 42640, the fifth, 43952, the seventh, 45264 and 45905. At probe 10 it reaches 46546, where 46000 is smaller. The verdict turns left, into 46546’s null left link — refused, at the tenth probe.',
              'Now, the gap verdict on the balanced tree. The walk ended between 45905 and 46546. So the failed search has computed the insertion point for free. The tree said no — and also said where.',
              'Check the insert: a booking numbered 46000 rides the same four probes and grafts at 45905’s null right link. One pointer write, nothing moves — the failed search plus a single write, the discipline lesson 5.3 named the insert.',
              'Hence the two refusals are priced by the same law as the finds: four probes on the height-3 tree, ten on the height-14 spine. The search pays the levels it descends — success or failure notwithstanding.',
            ],
            answer:
              'Balanced tree: not found in 4 probes, ending at 45905’s null right link — the gap between 45905 and 46546, exactly where an insert of 46000 grafts. Spine: refused at the tenth probe, at 46546’s null left link.',
          },
          {
            q: 'R7 (5.4). Two fresh arrivals at the AVL register. (a) 46546, then 47187, then 47828. (b) 47828, then 46546, then 47187. For each build: read the tipping node’s balance factor. Spell the case from the two steps. Name the repair. Give the after-state.',
            solution: [
              'Take (a): 46546 roots the register. 47187 is larger: it walks right and grafts. 47828 is larger again: it walks right then right — the right spine of three nodes. The root’s balance factor reads (−1) − 1 = −2. 46546 is the tipping node.',
              'So, spell the case: from 46546, the taller path turns RIGHT to 47187, then RIGHT to 47828 — RR. The repair is one left rotation at 46546, promoting 47187. 46546 drops to the left. 47828 stays on the right.',
              'Now, (b): 47828 roots the register. 46546 walks left and grafts. 47187 walks left, then right, grafting as 46546’s right child — the zigzag. The root’s balance factor reads 1 − (−1) = +2: 47828 tips.',
              'Check the case and repair: the two steps spell LEFT, then RIGHT — LR. So the child turns first: a left rotation at 46546 promotes 47187 above it. Then the right rotation at 47828 lands 47187 in the root.',
              'Hence both roads end at the same destination: 47187 at the root, 46546 at its left, 47828 at its right — height 1, every balance factor 0. And the inorder 46546 · 47187 · 47828 prints identically before and after both repairs. Rotations re-shape, never re-sort. Two roads, one destination — say it twice, it helps.',
            ],
            answer:
              '(a) BF −2 at 46546, the steps RIGHT then RIGHT — RR; one left rotation at 46546. (b) BF +2 at 47828, the steps LEFT then RIGHT — LR; left rotation at the child 46546, then right rotation at 47828. Both end: 47187 root, 46546 left, 47828 right, height 1, every BF 0.',
            figures: [
              {
                caption:
                  'The rotation drill plate for this solution: panel (a), the arrival 46546, 47187, 47828 building the right spine with the root reading BF −2 — the RR case, one left rotation at 46546; panel (b), the arrival 47828, 46546, 47187 building the zigzag with the root reading BF +2 — the LR case, left at the child then right at the node; both roads ending at the shared after-tree 47187 root, 46546 left, 47828 right, height 1, every BF 0.',
                svg: ds5RRotationDrillSvg(),
              },
            ],
          },
          {
            q: 'R8 (5.6). The archive’s arithmetic. Show that height 3 is the exact minimum for the 1,000,000-booking archive at 100-way. Price the same archive on a binary search tree. Then read the node census the t-census demands.',
            solution: [
              'Take the capacity ladder. One level of the 100-way fan-out opens 100 ways down. Two levels open 100 × 100 = 10,000. Three levels open 100 × 100 × 100 = 1,000,000.',
              'So, the demand: 10,000 falls short of the archive by two orders, and 1,000,000 is reached exactly at three levels. Height 3 is the exact minimum — the height law read in base 100.',
              'Now, the binary price: a binary tree of a million keys needs 2²⁰ = 1,048,576 leaves to cover the count — the first power of two past a million. So the binary archive stands about twenty levels tall. It pays twenty-ish node reads where the 100-way pays three.',
              'Check the node census: 100-way means up to 2t = 100 children, hence t = 50. Each node holds between t − 1 = 49 and 2t − 1 = 99 keys, over between t = 50 and 2t = 100 children.',
              'Hence the fan-out is the whole trick: the same logarithm that prices the binary tree, with base 100 instead of base 2. Three reads instead of twenty. And the t-census is what keeps every node fat enough for the arithmetic to hold.',
            ],
            answer:
              'Height 3 is exact: 100² = 10,000 < 1,000,000 = 100³. The binary archive pays ≈ 20 reads (2²⁰ = 1,048,576 first passes a million). The nodes hold 49 to 99 keys over 50 to 100 children — t = 50.',
          },
          {
            q: 'R9 (5.2). The band, and one more booking. Prove that fourteen nodes still force height 3. Then give the minimum height for the desk’s roster grown to thirty-one bookings — and say what changes at thirty-two.',
            solution: [
              'Take the cumulative caps: levels 0 through 2 hold at most 1 + 2 + 4 = 7 berths. And 7 < 14. So height 2 cannot seat fourteen, no matter the arrangement.',
              'So, levels 0 through 3 hold at most 7 + 8 = 15, and 14 ≤ 15 — height 3 suffices. That is the minimum-height witness 7 < 14 ≤ 15 = 7 + 8, in one line. Level 3 opens even one passenger short of the roster.',
              'Now, thirty-one bookings: the law demands ⌈log₂(31 + 1)⌉ − 1 = ⌈log₂ 32⌉ − 1 = 5 − 1 = 4. And 31 = 2⁵ − 1 is exactly the perfect tree of height 4. So the minimum is achieved, not merely approached.',
              'Check thirty-two: ⌈log₂ 33⌉ − 1, and 32 < 33 ≤ 64 gives 5 < log₂ 33 ≤ 6. So the demand rises to 6 − 1 = 5 — the thirty-second booking opens level 5.',
              'Hence the band’s pattern: every power of two is a threshold. 8 opened level 3. 16 opens level 4. 32 opens level 5. And the desk’s roster can double twice, from 15 to 31, before a new storey is forced.',
            ],
            answer:
              'Fourteen: 7 < 14 ≤ 15 forces height 3. Thirty-one: ⌈log₂ 32⌉ − 1 = 4 — the perfect tree 2⁵ − 1 = 31 achieves it. Thirty-two: ⌈log₂ 33⌉ − 1 = 5 — the thirty-second booking opens level 5, as the sixteenth opened level 4 and the eighth level 3.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R10 (5.3 + 5.4). The register’s ledger, rebuilt from cold. The same fifteen PNRs arrive in sorted order. Give the height and Kiran’s search price under (a) the naive BST build, (b) the median-first rebuild, (c) the AVL build. For each, name in one clause what fixes the height.',
            solution: [
              'Take (a): sorted arrival grows the right spine. Every arriving key is the largest so far. Every verdict too small. Every graft at the tail. So the build lands at height n − 1 = 14. And Kiran’s 47187, the roster’s eleventh key, is found at the eleventh probe. Nothing fixes this height — the arrival order rules it.',
              'So, (b): the median-first rebuild — 45264 first, then 42640 and 47828, then the middles of the quarters, then the last eight — lands on the height law’s floor: the perfect tree of height 3. The same search costs 4 probes. The builder’s care fixes it — spent once, on the whole sorted roster, before the first graft of the second phase.',
              'Now, (c): the AVL build takes the bookings exactly as they arrive. It repairs every tipping node the moment it tips — three pointer writes a repair, no data moved. The engine’s own run delivers height 4. The structural law fixes it — at every graft, forever.',
              'Check the search prices against the heights. 11 probes on the height-14 spine. 4 on the height-3 perfect tree. And at height 4, no search can visit more than h + 1 = 5 nodes. The worst case is more than halved against the spine, with no care spent at all.',
              'Hence the ledger reads 14 / 3 / 4 against 11 / 4 / at most 5. Only the AVL row is a promise about the sixteenth booking — a promise no arrival order can break. The median-first row was a gift. The spine row was a warning.',
            ],
            answer:
              '(a) Height 14, Kiran at 11 probes — the arrival order rules. (b) Height 3, Kiran at 4 probes — the builder’s one-time care. (c) Height 4, Kiran at at most 5 hops — the law at every graft, O(1) a repair.',
          },
          {
            q: 'R11 (5.5). Thread identification. On the median-first roster tree: say where the threads from 45905’s two null links aim. Say where 47187’s right thread aims. Say what the leftmost node’s left thread does. Then give the walk these threads make possible.',
            solution: [
              'Take the inorder law first — the walk prints the sorted roster: 41207 · 41538 · … · 42640 · … · 43952 · … · 45264 · … · 45905 · 46546 · 47187 · 47828 · … · 49110 · … — the sequence every thread must respect.',
              'So, 45905: her right null link aims at her inorder successor — the next name in the sequence, 46546. Her left null link aims at her predecessor — 45264, the root, whose right subtree she hangs in.',
              'Now, Kiran’s 47187: he is a leaf — both links null. So his right thread aims at his successor 47828, and his left thread at his predecessor 46546, the parent he hangs from.',
              'Check the leftmost node, 41207: he is the sequence’s first name, so no inorder predecessor exists. His left thread has nowhere to aim. And the walk that follows threads starts precisely there — at the roster’s smallest key.',
              'Hence the walk the threads buy. Start at the leftmost node. Print it. Then follow — child links down, threads across to successors. The whole sorted roster prints with no stack and no recursion, every successor exactly one hop away.',
            ],
            answer:
              '45905: right thread → 46546, left thread → 45264. 47187: right thread → 47828 (left thread → 46546). 41207, the leftmost node: his left thread aims nowhere — no predecessor exists; the walk starts there. The threaded inorder walk needs no stack and no recursion.',
          },
          {
            q: 'R12 (5.2 + chapter 6’s doorstep). The waitlist’s new address. The fifteen-name waitlist is stored as a complete binary tree in an array, cells 1 through 15. Give the parent of node 9. Give the children of node 7. Give the children of node 8. Give the tree’s height. Then price one serve-and-sift against 4.2’s scan.',
            solution: [
              'Take the address laws: parent(i) = ⌊i/2⌋, left(i) = 2i, right(i) = 2i + 1. That is the arithmetic lesson 5.2 pinned, and chapter 6 re-hires it as the heap’s entire navigation system.',
              'So, node 9’s parent: ⌊9/2⌋ = 4. And the arithmetic checks itself — 9 = 2 · 4 + 1 names node 9 the right child of node 4.',
              'Now, node 7’s children: 2 · 7 = 14 and 2 · 7 + 1 = 15 — both present, since n = 15. Node 7 owns the waitlist’s last two names.',
              'Check node 8: its children would sit at 16 and 17, both beyond n = 15. So node 8 is a leaf of the bottom storey, identified by arithmetic alone — no drawing consulted. And the height is 3, the census 1 + 2 + 4 + 8 = 15 filling levels 0 through 3 exactly.',
              'Hence the serve: read cell 1 — the most urgent name, no search at all. Then move the last leaf to the root and sift down — at most one comparison per level, against the height’s three edges. That is O(log n), against 4.2’s scan of all fifteen: the debt collected, on an address the unit already owned.',
            ],
            answer:
              'Node 9 → parent ⌊9/2⌋ = 4. Node 7 → children 14 and 15. Node 8 → none (16 and 17 lie beyond n = 15). Height 3 — the perfect tree 1 + 2 + 4 + 8 = 15. The serve reads cell 1 and sifts at most 3 edges — O(log n) against the O(n) scan.',
          },
          {
            q: 'R13 (5.6). The disk sibling of the height law. State the minimum height the 100-way archive needs for 1,000,000 bookings. Prove it is the minimum. Then extend: how many bookings would force a fourth level?',
            solution: [
              'Take the capacity ladder again, this time as a law: a 100-way tree of height h covers at most 100 multiplied by itself h times bookings. That is 100 at height 1, 10,000 at height 2, 1,000,000 at height 3.',
              'So, the demand: 1,000,000 bookings need height at least 3, because height 2 tops out at 100 × 100 = 10,000 — two orders short. And height 3 achieves the count exactly. The minimum is 3: the logarithm base 100 of a million.',
              'Now, the fourth level: it is forced the moment the bookings exceed 1,000,000. The million-and-first booking opens level 4, whose own ceiling is 100 × 100 × 100 × 100 = 100,000,000.',
              'Check the parallel with the binary world: the sixteenth booking opened level 4 there (⌈log₂ 17⌉ − 1 = 4), and the million-and-first opens it here. It is the same threshold law — one base 2, one base 100 — because both are the height law’s turning of the level caps around.',
              'Hence the disk sibling, stated honestly: n bookings need height ⌈log₁₀₀ n⌉ in the 100-way family, exactly as they need ⌈log₂(n + 1)⌉ − 1 in the binary family. The same logarithm, a wider base — bought by widening the node to the block. Same law, wider base, bigger world.',
            ],
            answer:
              'Minimum height 3: 100² = 10,000 < 1,000,000 = 100³, achieved exactly. The fourth level opens at the million-and-first booking — 1,000,001 — with a ceiling of 100⁴ = 100,000,000; the binary parallel opens level 4 at its own sixteenth node.',
          },
        ],
      },
    ],
  },
]


export const lesson5R: Lesson = {
  id: 'ds-unit-5-completion-review',
  number: '5.R',
  title: 'Unit 5 Completion Review',
  concepts: [
          'The unit recited: six content seats + the review, the book’s biggest chapter',
          'The concept map: idea → binary census → BST → AVL → threads → disk',
          'The witnesses re-run: every engine-pinned number walked again',
          'The craft census: traversal traces, BST walks, rotation identification, B-tree arithmetic',
          'The cost table: every structure priced so far',
  ],
  objectives: [
          'You can re-run the zone tree’s three traversals',
          'You can re-run the height laws: the perfect 15 and the 8 stations at 3',
          'You can re-run the two BST builds: Kiran at 11 hops against 4',
          'You can re-run the RR rotation and the null census 16 = 15 + 1',
          'You can re-run the 3-probe archive and the t-census',
          'You can name the ch.6 doorstep: heaps — the waitlist’s O(n) scan improved to O(log n)',
  ],
  prerequisites: ['ds-tree-idea-traversal-census', 'ds-binary-trees-properties', 'ds-bst-search-as-structure', 'ds-avl-balance-problem', 'ds-threaded-binary-tree', 'ds-external-balance-b-trees'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks5Ra,
    ...blocks5Rb,
    ...blocks5Rc,
  ],
}
