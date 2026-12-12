import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The unit recited — six lessons and one capstone' },

  {
    kind: 'para',
    text: 'Unit 4’s completion review closed at a signed door, and the sign read: everything shipped so far is a line. Chapter 2’s coach was a line of berths; chapter 3’s rake was a line of coupled records; chapter 4’s stack was a line with one door and its queue a line with two. The door promised that the next unit would finally let the structure branch, and chapter 5 kept the promise in the biggest way this book knows: ‘Trees’ is the longest chapter of the nine — six content lessons plus this completion review, seven seats in all — and every one of the six grows on the same branching root. The tree idea of lesson 5.1 was not a sixth structure beside the five before it; it was the shape the whole second half of the book stands on, and the five lessons that followed were one structure refining itself five times. If you have read the six in order, you already own everything this review recites. The review’s job is different: to make you recite it too, out loud, numbers first, until the witnesses answer before you think.',
  },

  {
    kind: 'para',
    text: 'The world rode the whole unit, and one paragraph can name its four carriers. The zone tree of lesson 5.1 gave the hierarchy its names — HQ at the root, the zones West, East and North one rung down, the eight stations two rungs down: twelve nodes, eleven edges, height 2. The reservation desk of lesson 5.3 gave the searching its cargo — the fifteen-PNR roster, Abhay’s 41207 through the roster’s last number, with Kiran’s 47187 the booking every walk kept pricing. The AVL register of lesson 5.4 gave the balance problem its repair — one left rotation on the three-key witness, three pointer writes, the height falling from 2 to 1. And the reservation archive behind the desk gave the unit its last lesson its scale — a million bookings on disk, any one of them reached in three probes. This is the book’s own railway throughout, the Amba Valley line, and no witness below is borrowed from any textbook; every number in this review was first walked in the valley.',
  },

  {
    kind: 'para',
    text: 'Take the census before the recital, because the census is the review’s table of contents: six seats, six flagship witnesses, six one-line laws. The witnesses are the unit’s engine receipts — every number was computed, not asserted, in the seat that owns it — and this review’s third section re-walks each receipt as a drill. Read the law column as a ladder: each rung stands on the one below, and dropping any rung collapses everything above it. That is not decoration; it is the unit’s actual dependency structure, and the concept map that follows draws it.',
  },

  {
    kind: 'table',
    caption: 'The unit census — six seats, each with its flagship witness and its one-line law. Every number reappears in this review’s witness section, re-walked.',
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
    text: 'Read the table column by column once, the way an auditor would. The seat names are the chapter’s table of contents verbatim. The witnesses are concrete: not “a tree with n nodes” but twelve nodes and eleven edges; not “a balanced build” but the same fifteen keys standing at heights 14 and 3; not “a local repair” but one specific rotation promoting one specific key, 43952. And the law column is the unit’s spine in six sentences: the tree law, the level census, the order law, the balance band, the null census, the t-census. Six laws, one structure — which is the review’s first real claim, and the concept map’s whole point.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this chapter is the book’s biggest',
    text: 'The chapter count is not an accident of scheduling; it is the subject’s shape. Trees carry this book’s search structures: the BST and the AVL are trees with laws poured in, the threaded tree is a tree with its waste recycled, and the B-family is a tree rebuilt for the disk. Chapter 6 grows the heap on the complete tree’s shoulders — the same array address lesson 5.2 pinned — and chapter 8 finally lets the loops in, because a graph is exactly a tree plus permission to cycle. Even the shelf’s neighbours lean on the unit: the Algorithms book’s red-black trees and the Database Management Systems book’s B+ trees are this unit’s two named hand-offs, cross-referenced at their doors, never duplicated here. Six seats is what the branching idea honestly costs.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, read aloud',
    steps: [
      'Take 5.1 first: the zone tree owns 1 root, 3 zones and 8 stations — 12 nodes, and by the tree law exactly 12 − 1 = 11 edges, with height 2 because the longest walk HQ → zone → station crosses two edges; its three walks — preorder, postorder, level order — each visit all twelve nodes exactly once.',
      'So, 5.2 narrows the world to two named seats per node, and the censuses turn arithmetic: level i holds at most 2ⁱ nodes — 1, 2, 4, 8 — and the perfect tree of height 3 seats the fifteen-passenger roster exactly, 1 + 2 + 4 + 8 = 15 = 2⁴ − 1.',
      'Now, 5.3 pours the order law in — every left subtree below the key, every right subtree above — and the same fifteen keys build twice: the sorted arrival’s right spine of height 14 with Kiran 47187 found at the eleventh probe, and the median-first perfect tree of height 3 with the same search at four probes.',
      'Check 5.4: the balance law keeps every node’s balance factor inside −1, 0, +1; the three-key witness 41207 → 43952 → 46546 tips the root to −2, and one left rotation promotes 43952 — height 1, every BF 0, three pointer writes, no data moved — while the engine’s own AVL build holds the sorted fifteen at height 4.',
      'Now, 5.5 counts the waste: the fifteen-node tree owns 2 × 15 = 30 child links, spends n − 1 = 14 on edges, and leaves 16 = 15 + 1 null links — the threads convert them into predecessor and successor hops, and the inorder walk runs with no stack and no recursion.',
      'Hence 5.6 moves to disk: each B-tree node holds t − 1 to 2t − 1 keys over t to 2t children, and the archive’s 100-way fan-out makes the height arithmetic 100³ = 1,000,000 — a million bookings, three node reads, against a binary tree’s twenty-ish.',
    ],
    answer: 'The six laws in one breath: n − 1 edges; at most 2ⁱ per level and ⌈log₂(n + 1)⌉ − 1 forced height; order as shape with O(h) verbs; the balance band with O(1) repairs; n + 1 nulls made into threads; the t-census with the fan-out flattening the tree — 100³ = 1,000,000 in 3 probes.',
  },

  { kind: 'heading', text: 'The concept map — six stations, five named edges' },

  {
    kind: 'para',
    text: 'A review’s honest map is a dependency audit, not a decoration, so fix the grammar before the drawing. A station is a lesson, and it exists in the map exactly because the station before it left a door open. An edge is the door itself: the precise, nameable reason the next lesson had to exist — the question the previous structure could receive but could not answer. Six stations, five edges: a path, not a web, because the unit is one structure refining itself six times, and each refinement is forced by a specific failure of the shape before it. Learn the five edges by name and you can reconstruct the whole chapter’s plot from an empty page.',
  },

  {
    kind: 'para',
    text: 'Name the five edges now, before any drawing, because each name is a sentence of chapter history. The **narrowing** runs 5.1 → 5.2: the general tree’s many-children freedom is traded for at most two children in two named seats, left and right — and the fourth walk, the inorder, which 5.1 had to refuse, becomes definable. The **order law** runs 5.2 → 5.3: pour “smaller keys left, larger keys right, recursively” into the binary shape, and the tree becomes a searching machine — chapter 1’s binary search standing upright as a structure. The **height problem** runs 5.3 → 5.4: the order law promises order and nothing about shape, the arrival order rules the height — the spine of 14 against the perfect 3 — so the tree must be given a law that repairs its own balance, locally, at O(1) a repair. The **wasted sixteen** runs 5.4 → 5.5: even balanced, the fifteen-node tree still pays for n + 1 = 16 null links that point at nothing, and the threaded variant puts exactly that waste to work. The **memory wall** runs 5.5 → 5.6: a RAM pointer cannot ride a disk block — a block read is the unit of cost on disk, so the tree must fan out wide to keep the node reads few.',
  },

  {
    kind: 'figure',
    caption: 'The unit’s concept map: six stations inside the dashed unit boundary — 5.1 the tree idea (the zone tree, 12 nodes · 11 edges · height 2), 5.2 the binary census (the perfect fifteen, 1 + 2 + 4 + 8 = 2⁴ − 1), 5.3 the BST (the two builds, heights 14 and 3, Kiran 11 and 4), 5.4 the AVL balance (the RR rotation, 43952 promoted, every BF 0), 5.5 the threads (the null census 16 = 15 + 1), 5.6 the disk family (the archive, 100³ = 1,000,000 in 3 probes) — joined by the five named edges: the narrowing, the order law, the height problem, the wasted sixteen, the memory wall; one exit arrow leaves the boundary for chapter 6’s heaps, where the waitlist is finally served in O(log n).',
    svg: ds5RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. The narrowing is visible in the witnesses: the zone tree’s HQ owns three children, which is lawful for a general tree and impossible for the binary world — the perfect fifteen’s every node owns at most two, named left and right. The order law is visible in the two builds: the same fifteen keys, lawful at every node in both trees, and yet the sorted build’s spine stands at 14 while the median-first stands at 3 — the law says nothing about which. The height problem is visible in the probe census: Kiran’s 47187 costs eleven hops on the spine and four on the balanced tree, and nothing in the BST contract preferred either. The wasted sixteen is visible in the link count: 30 links bought, 14 spent on edges, 16 aimed at nothing — until the threads aim them. And the memory wall is visible in the archive’s arithmetic: twenty node reads for a binary tree of a million keys, three for the 100-way fan-out, because a disk pays per block, not per byte.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the six seats as six structures',
    text: 'The standing misreading of a chapter this size is to file the seats as six unrelated structures — “general trees, binary trees, BSTs, AVLs, threaded trees, B-trees” — and then to reach for the right file by memory. The map refuses the filing cabinet: there is one structure here, the rooted branching tree, and six laws added to it one at a time. The BST is a binary tree plus the order law; the AVL is a BST plus the balance band; the threaded tree is any of these plus the thread convention on the nulls; the B-tree is the whole idea rebuilt around the block instead of the pointer. Drop a middle rung and the later stations lose their meaning — an AVL question you cannot answer without the order law is a rotation you cannot check, because the inorder, not the shape, is what the rotation must preserve.',
  },

  {
    kind: 'table',
    caption: 'The five edges of the concept map, each with the exact hand-off it carries and the witness number that rides it.',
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
    title: 'Illustration 2. Ride the map — the five hand-offs in numbers',
    steps: [
      'Take the first station: the zone tree stands 12 nodes tall of census — 1 root, 3 zones, 8 stations — with 11 edges by the tree law and height 2 by the two-rung walk HQ → zone → station.',
      'So, cross the narrowing: with two named seats per node, the level caps double storey by storey — 1, 2, 4, 8 — and the fifteen-passenger roster seats exactly in the perfect tree of height 3, 1 + 2 + 4 + 8 = 15 = 2⁴ − 1.',
      'Now, cross the order law: the same fifteen PNRs, poured into the binary shape, build the spine of height 14 when they arrive sorted and the perfect tree of height 3 when they arrive median-first — Kiran’s search pays 11 probes on the first, 4 on the second.',
      'Check the height problem’s answer: the AVL law repairs every tipping node at O(1) — the witness 41207 → 43952 → 46546 falls from a BF of −2 to every BF 0 in three pointer writes — and the engine’s own build holds the sorted fifteen at height 4, with no search above h + 1 = 5 nodes.',
      'Now, cross the wasted sixteen: the fifteen-node tree owns 16 null links — 15 + 1, the census — and the threads aim them at inorder predecessors and successors, so the sorted roster walks with no stack and no recursion.',
      'Hence the last crossing, the memory wall: the archive fans out 100 ways per node, and three levels of that fan-out reach 100³ = 1,000,000 bookings — 3 node reads against the binary tree’s twenty-ish, the unit’s last receipt.',
    ],
    answer: 'The ride in one line: 12 nodes and 11 edges → caps 1, 2, 4, 8 summing to 2⁴ − 1 → heights 14 against 3 with Kiran at 11 against 4 → the AVL’s height 4 at three writes a repair → the threaded 16 = 15 + 1 → 100³ = 1,000,000 in 3 probes.',
  },
]
