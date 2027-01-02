
// ---------------------------------------------------------------------------
// seat 62 part part-alg62-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 75 · algorithms ch.6 · seat 6.2 'Minimum Spanning Trees:    */
/*  Prim and Kruskal' — part A: from the free tree to the weighted     */
/*  question, the MST contract, the witness W presented, and           */
/*  Kruskal\'s ledger. ORCHESTRATOR-WRITTEN (direct-write fallback).    */
/*  Pinned by pin_check_alg6.py 104/104.                               */
/* ------------------------------------------------------------------ */

/* Body figure — the witness graph W with all 12 weights. */
function alg62WitnessGraphSvg(): string {
  let s = '<svg viewBox="0 0 1000 420" role="img" aria-label="The MST witness graph W: eight vertices a through h and twelve edges with all-distinct weights 1 through 12. The edges are a-b 1, a-c 3, b-c 4, c-d 2, b-d 9, d-e 5, c-e 12, e-f 7, e-g 10, f-g 6, f-h 11, g-h 8. Every weight is distinct, which forces a unique minimum spanning tree and makes Prim and Kruskal agree edge for edge." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="368" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const P: Record<string, [number, number]> = {
    a: [140, 130], b: [340, 90], c: [520, 130], d: [280, 240],
    e: [500, 260], f: [720, 220], g: [660, 350], h: [860, 330],
  }
  const node = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="24" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>' +
    '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">' + n + '</text>'
  const edge = (u: string, v: string, w: number, dash: string, col: string) => {
    const [x1, y1] = P[u], [x2, y2] = P[v]
    const dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / L, uy = dy / L
    const sx = x1 + ux * 27, sy = y1 + uy * 27
    const ex = x2 - ux * 27, ey = y2 - uy * 27
    const mx = (sx + ex) / 2 + (-uy) * 14, my = (sy + ey) / 2 + ux * 14
    return '<line x1="' + sx.toFixed(0) + '" y1="' + sy.toFixed(0) + '" x2="' + ex.toFixed(0) + '" y2="' + ey.toFixed(0) + '" stroke="' + col + '" stroke-width="1.7"' + (dash ? ' stroke-dasharray="6 4"' : '') + '/>' +
      '<circle cx="' + mx.toFixed(0) + '" cy="' + my.toFixed(0) + '" r="12" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>' +
      '<text x="' + mx.toFixed(0) + '" y="' + (my + 4).toFixed(0) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">' + w + '</text>'
  }
  s += edge('a', 'b', 1, '', '#334155')
  s += edge('a', 'c', 3, '', '#334155')
  s += edge('b', 'c', 4, '', '#334155')
  s += edge('c', 'd', 2, '', '#334155')
  s += edge('b', 'd', 9, '', '#334155')
  s += edge('d', 'e', 5, '', '#334155')
  s += edge('c', 'e', 12, '', '#334155')
  s += edge('e', 'f', 7, '', '#334155')
  s += edge('e', 'g', 10, '', '#334155')
  s += edge('f', 'g', 6, '', '#334155')
  s += edge('f', 'h', 11, '', '#334155')
  s += edge('g', 'h', 8, '', '#334155')
  Object.entries(P).forEach(([n, [x, y]]) => s += node(x, y, n))
  s += '<text x="30" y="404" font-size="12" fill="#1e293b" font-weight="700">12 edges, weights 1..12 all distinct — uniqueness of the MST is forced, so Prim and Kruskal MUST agree</text>'
  s += '</svg>'
  return s
}

/* Body figure — the Kruskal ledger: 12 rows, take/refuse chips. */
function alg62KruskalLedgerSvg(): string {
  const rows: [string, string, number, string][] = [
    ['1', 'a-b', 1, 'TAKE'], ['2', 'c-d', 2, 'TAKE'], ['3', 'a-c', 3, 'TAKE'],
    ['4', 'b-c', 4, 'REFUSE'], ['5', 'd-e', 5, 'TAKE'], ['6', 'f-g', 6, 'TAKE'],
    ['7', 'e-f', 7, 'TAKE'], ['8', 'g-h', 8, 'TAKE'], ['9', 'b-d', 9, 'REFUSE'],
    ['10', 'e-g', 10, 'REFUSE'], ['11', 'f-h', 11, 'REFUSE'], ['12', 'c-e', 12, 'REFUSE'],
  ]
  let s = '<svg viewBox="0 0 1000 420" role="img" aria-label="The Kruskal ledger for witness W: twelve rows in ascending weight order. The seven takes, a-b 1, c-d 2, a-c 3, d-e 5, f-g 6, e-f 7, g-h 8, sum to 32. The five refusals, b-c 4, b-d 9, e-g 10, f-h 11 and c-e 12, each hit endpoints already in one component. Seven merges and five refusals cover all twelve finds." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="372" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="36" y="30" font-size="12" font-weight="800" fill="#334155">#</text>'
  s += '<text x="90" y="30" font-size="12" font-weight="800" fill="#334155">edge</text>'
  s += '<text x="210" y="30" font-size="12" font-weight="800" fill="#334155">weight</text>'
  s += '<text x="330" y="30" font-size="12" font-weight="800" fill="#334155">verdict</text>'
  s += '<text x="520" y="30" font-size="12" font-weight="800" fill="#334155">union-find note</text>'
  rows.forEach(([i, e, w, v], idx) => {
    const y = 56 + idx * 26
    const take = v === 'TAKE'
    s += '<text x="36" y="' + y + '" font-size="11.5" fill="#64748b">' + i + '</text>'
    s += '<text x="90" y="' + y + '" font-size="12" font-weight="700" fill="#1e293b">' + e + '</text>'
    s += '<text x="210" y="' + y + '" font-size="12" fill="#1e293b">' + w + '</text>'
    s += '<rect x="320" y="' + (y - 14) + '" width="72" height="20" rx="6" fill="' + (take ? '#059669' : '#dc2626') + '"/>'
    s += '<text x="356" y="' + y + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">' + v + '</text>'
    s += '<text x="520" y="' + y + '" font-size="11" fill="#64748b">' + (take ? 'merge: component grows (merge ' + (rows.slice(0, idx + 1).filter(r => r[3] === 'TAKE').length) + ' of 7)' : 'both endpoints share a root — refused') + '</text>'
  })
  s += '<text x="30" y="402" font-size="12.5" fill="#059669" font-weight="700">takes 1+2+3+5+6+7+8 = 32 · 7 merges + 5 refusals = 12 finds</text>'
  s += '</svg>'
  return s
}

export const blocks62a: Block[] = [
  {
    kind: 'para',
    text: 'Seat 6.1 built structures that were **free**: every edge cost the same, and any spanning tree was as good as any other — BFS and DFS chose by discipline, not by price. Weight the edges and the question sharpens. Among all the spanning trees of a connected graph — all the edge subsets that touch every vertex without cycling — which is the **cheapest**? That object is the **minimum spanning tree (MST)**, and it is not a curiosity: laying cable between offices, clustering data points, designing circuit grounds and pipework all ask for the cheapest connecting skeleton. The seat\'s claim is precise and provable: two greedy instruments — **Kruskal\'s**, which scans edges cheapest-first, and **Prim\'s**, which grows one tree from a seed — compute the SAME tree, and the cut property tells you why no other tree can undercut them.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Spanning tree, minimum spanning tree',
    text: 'A spanning tree of a connected undirected graph G = (V, E) is a subset of |V| − 1 edges that connects all vertices (equivalently: a subgraph that is a tree and touches every vertex). With edge weights, the minimum spanning tree is the spanning tree whose total weight is smallest. A spanning tree is minimal by edge count — remove any edge and it stops spanning; the MST is minimal by weight among them.',
  },
  {
    kind: 'para',
    text: 'The seat\'s witness is **W**: eight vertices a through h, twelve undirected edges with **all-distinct** weights 1 through 12 — a-b 1, a-c 3, b-c 4, c-d 2, b-d 9, d-e 5, c-e 12, e-f 7, e-g 10, f-g 6, f-h 11, g-h 8. Distinctness is not decoration: with no two edges sharing a weight, the MST is **unique**, so both instruments face the same single target and any disagreement between them would be a bug in one of them. The engine computed the answer before any prose: the MST of W is {a-b 1, c-d 2, a-c 3, d-e 5, f-g 6, e-f 7, g-h 8} at total cost **32**.',
  },
  {
    kind: 'figure',
    caption: 'The witness graph W: 8 vertices, 12 weighted edges, weights 1 through 12 all distinct — the uniqueness precondition that makes the two greedy instruments comparable edge for edge.',
    svg: alg62WitnessGraphSvg(),
  },
  {
    kind: 'heading',
    text: 'Kruskal: the cheapest-first ledger',
  },
  {
    kind: 'para',
    text: '**Kruskal\'s algorithm** is a ledger discipline. Sort all edges by weight. Walk the list; take an edge if and only if it does not close a cycle with the edges already taken; refuse it otherwise. The "does not close a cycle" test is a union-find question — the Data Structures shelf built that machinery, and its flood witness there (6 merges and 1 refused on their maintenance map) is the same ledger in another world: each accepted edge **merges** two components into one, each refused edge had **both endpoints already sharing a root**. The algorithm stops when $|V| - 1$ edges are taken — the tree is complete.',
  },
  {
    kind: 'para',
    text: 'On W the ledger reads: take a-b 1 (merge), take c-d 2 (merge), take a-c 3 (merge — a, b, c, d now one component), refuse b-c 4 (its endpoints a-side b and c already share a root — the cycle a-b-c-a), take d-e 5, take f-g 6, take e-f 7, take g-h 8 — eight vertices connected at exactly $|V| - 1 = 7$ takes, and the algorithm stops before ever consulting the four heaviest edges: b-d 9, e-g 10, f-h 11, c-e 12 are all refused (or never reached; the engine\'s full ledger walks all twelve and refuses each). The census: **7 merges, 5 refusals, 12 finds**; the cost **1 + 2 + 3 + 5 + 6 + 7 + 8 = 32**.',
  },
  {
    kind: 'figure',
    caption: 'Kruskal\'s ledger on W, cheapest-first: seven green takes building the tree to 32, five red refusals each catching a would-be cycle.',
    svg: alg62KruskalLedgerSvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What the refusals are really saying',
    text: 'A refusal is the cycle property speaking: b-c 4 is refused because a-b 1 and a-c 3 — both cheaper — already connect b to c. Any cycle\'s MOST EXPENSIVE edge can never be needed for connecting, since the rest of the cycle already does that job cheaper. Seat 6.2 proves this as the cycle property; Kruskal\'s refusals are it happening live.',
  },
  {
    kind: 'para',
    text: 'Kruskal\'s sort is not overhead to apologise for — it is the algorithm\'s licence. The cheapest-first order is what lets every refusal be final: when edge e is examined, all cheaper ways of connecting its endpoints have already been tried, so if e\'s endpoints already share a component, NO cheaper alternative was missed. A different scan order would force re-opening decisions the ledger cannot afford. With E edges the sort costs O(E lg E) — 12 lg 12 comparisons on W — and from there the walk is a single pass of finds: 12 on W, 7 merging, 5 refusing.',
  },
  {
    kind: 'algorithm',
    title: 'Kruskal (the cheapest-first ledger, priced on W)',
    lines: [
      { code: 'KRUSKAL(G):', note: 'G = (V, E) undirected, weighted' },
      { code: '  T = empty set; UF = union-find over V', note: 'eight singleton components on W' },
      { code: '  sort E ascending by weight', note: 'the licence: cheapest alternatives first' },
      { code: '  for (u, v) in sorted E:', note: 'the 12-row ledger walk' },
      { code: '    if UF.find(u) != UF.find(v):', note: 'different roots = no cycle' },
      { code: '      T.add((u, v)); UF.union(u, v)', note: 'TAKE: two components merge' },
      { code: '    else:', note: 'same root = the cycle property speaks' },
      { code: '      refuse (u, v)', note: 'REFUSE: b-c 4 is the first on W' },
      { code: '    if |T| == |V| - 1: break', note: 'seven takes complete the tree' },
      { code: '  return T', note: 'cost 32 on W' },
    ],
    note: 'Census on W: 7 takes + 5 refusals = 12 finds; the sort dominates at O(E lg E) = O(12 lg 12).',
  },
  {
    kind: 'table',
    head: ['rank', 'edge', 'weight', 'verdict'],
    rows: [
      ['1', 'a-b', '1', 'TAKE'],
      ['2', 'c-d', '2', 'TAKE'],
      ['3', 'a-c', '3', 'TAKE'],
      ['4', 'b-c', '4', 'REFUSE (cycle a-b-c)'],
      ['5', 'd-e', '5', 'TAKE'],
      ['6', 'f-g', '6', 'TAKE'],
      ['7', 'e-f', '7', 'TAKE'],
      ['8', 'g-h', '8', 'TAKE'],
      ['9', 'b-d', '9', 'REFUSE'],
      ['10', 'e-g', '10', 'REFUSE'],
      ['11', 'f-h', '11', 'REFUSE'],
      ['12', 'c-e', '12', 'REFUSE'],
    ],
    caption: 'The full ledger: after the eighth row the tree is complete (7 takes = V − 1) and the four heaviest edges are refused on sight.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'A refusal is a verdict, not a deletion',
    text: 'Refused edges stay in the graph — they are simply proven unnecessary for CONNECTING. b-c 4 refused today would be mandatory tomorrow if a-b or a-c were removed. The ledger records evidence about the current graph, not a blacklist; that is why re-running Kruskal after any weight change re-opens every verdict.',
  },
  {
    kind: 'para',
    text: 'The instrument census rounds out the family. Prim runs the cut property one frontier at a time and suits dense graphs (one adjacency scan per vertex); Kruskal suits sparse ones (the sort prices E entries once); **Borůvka** — named, not developed here — runs the cut property in PARALLEL: every component simultaneously nominates its cheapest outgoing edge and the merges cascade in rounds, historically the first MST algorithm and still the engine of distributed and parallel constructions. All three are cut/cycle property applications at different schedulings; the uniqueness guarantee (distinct weights here) makes them interchangeable answer-checkers, exactly as Prim and Kruskal checked each other on W.',
  },
  {
    kind: 'para',
    text: 'Why the ledger NEEDS the cheapest-first discipline deserves its own sentence, because it is the seat\'s second proof duty. Suppose the scan met edges in an arbitrary order and took b-c 4 early — a and b and c would merge through a heavier edge than necessary, and the cheaper a-b 1 and a-c 3, arriving later, would be refused as cycle-makers: the ledger would still produce A spanning tree, but not the minimum one. The sort reverses that failure: by the time any edge is examined, every cheaper way of joining its endpoints has already been tried, so a refusal is airtight and a take is forced. Cheapest-first converts the cycle property from a warning into a decision procedure — the ordering is the algorithm.',
  },
  {
    kind: 'para',
    text: 'The union-find instrument also deserves its boundary sentence. The Data Structures shelf owns its engineering — union by rank, path compression, the amortized α(n) analysis — and this book consumes it as a black box with two verbs: find (which component does this vertex live in?) and union (merge two components). What the MST seat adds is the CENSUS of those verbs: on W the ledger performs exactly 12 finds and 7 unions, one find-pair and at most one union per edge, so the instrument\'s total work is bounded by the ledger walk itself. Nothing about the MST problem requires re-deriving the structure — pricing where to USE it is this shelf\'s business.',
  },
  {
    kind: 'para',
    text: 'MSTs also answer questions that never mention cables or cost. A maximum spanning tree — same algorithms, negated weights — prices the strongest connections; the bottleneck edge of the MST (here g-h 8, the most expensive take) prices the cheapest threshold at which the graph becomes connected, the water-level question: raise a flood level edge by edge and ask when the eight islands touch. Every take in the ledger is a flood event; the MST is the flood\'s complete history, and the min-max reading — the MST minimises the maximum edge among all spanning trees — follows from the cycle property in one line: any other tree carries some cycle\'s maximum, and the MST never does.',
  },
]

// ---------------------------------------------------------------------------
// seat 62 part part-alg62-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 75 · algorithms ch.6 · seat 6.2 part B — Prim\'s growth,     */
/*  the two instruments agreeing, and the cut/cycle properties         */
/*  PROVED. ORCHESTRATOR-WRITTEN (direct-write fallback).              */
/* ------------------------------------------------------------------ */

/* Body figure — Prim\'s growth snapshots after rounds 3 and 7. */
function alg62PrimGrowthSvg(): string {
  let s = '<svg viewBox="0 0 1000 400" role="img" aria-label="Prim\'s growth snapshots on W from seed a. Left panel: after three extractions the tree holds a, b, c, d with edges a-b 1, a-c 3, c-d 2; the frontier keys are e 12, f and g and h unpriced at infinity. Right panel: after the seventh extraction all eight vertices are in, the seven edges matching Kruskal\'s roster exactly, cost 32." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="470" height="330" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<rect x="522" y="8" width="470" height="330" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="40" font-size="15" font-weight="800" fill="#1e293b">after 3 extractions: {a, b, c, d}</text>'
  s += '<text x="545" y="40" font-size="15" font-weight="800" fill="#1e293b">after 7 extractions: all 8 — cost 32</text>'
  const node = (x: number, y: number, n: string, inTree: boolean, key: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="22" fill="' + (inTree ? '#e2e8f0' : '#ffffff') + '" stroke="' + (inTree ? '#059669' : '#334155') + '" stroke-width="' + (inTree ? '2' : '1.5') + '"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">' + n + '</text>' +
    '<text x="' + x + '" y="' + (y + 40) + '" text-anchor="middle" font-size="10.5" fill="' + (inTree ? '#059669' : '#64748b') + '">' + key + '</text>'
  const line = (x1: number, y1: number, x2: number, y2: number, w: string, col: string) =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="2"/>' +
    '<text x="' + ((x1 + x2) / 2 + 10) + '" y="' + ((y1 + y2) / 2 - 6) + '" font-size="11" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">' + w + '</text>'
  // left panel: tree a,b,c,d
  s += node(120, 140, 'a', true, 'seed')
  s += node(280, 110, 'b', true, 'key 1')
  s += node(400, 150, 'c', true, 'key 3')
  s += node(240, 250, 'd', true, 'key 2')
  s += node(400, 280, 'e', false, 'key 12')
  s += line(142, 133, 258, 114, '1', '#059669')
  s += line(302, 118, 378, 145, '3', '#059669')
  s += line(262, 244, 378, 268, '2', '#059669')
  s += '<text x="30" y="322" font-size="11.5" fill="#64748b">frontier: e 12 (c-e); the rest unpriced</text>'
  // right panel: full tree
  s += node(600, 150, 'a', true, '')
  s += node(720, 110, 'b', true, '')
  s += node(840, 140, 'c', true, '')
  s += node(660, 250, 'd', true, '')
  s += node(820, 240, 'e', true, '')
  s += node(930, 190, 'f', true, '')
  s += node(740, 320, 'g', true, '')
  s += node(900, 310, 'h', true, '')
  s += line(622, 142, 698, 116, '1', '#059669')
  s += line(742, 116, 818, 136, '3', '#059669')
  s += line(676, 244, 830, 156, '2', '#059669')
  s += line(676, 256, 800, 250, '5', '#059669')
  s += line(836, 240, 916, 200, '7', '#059669')
  s += line(836, 250, 762, 308, '6', '#059669')
  s += line(762, 320, 878, 312, '8', '#059669')
  s += '<text x="30" y="372" font-size="11.5" fill="#059669" font-weight="700">extraction keys 1, 3, 2, 5, 7, 6, 8 — the same seven edges as Kruskal</text>'
  s += '</svg>'
  return s
}

/* Body figure — the cut property diagram. */
function alg62CutPropertySvg(): string {
  let s = '<svg viewBox="0 0 1000 330" role="img" aria-label="The cut property witness on W: the dashed frontier separates {a, b, c, d} from {e, f, g, h}. Exactly two edges cross the frontier: d-e with weight 5 and c-e with weight 12. The cheaper crossing edge, d-e at 5, belongs to the MST — and the ledger shows it taken." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="284" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<rect x="30" y="30" width="380" height="240" rx="14" fill="#e2e8f0" opacity="0.5" stroke="#334155" stroke-width="1.4" stroke-dasharray="7 5"/>'
  s += '<text x="60" y="60" font-size="13" font-weight="800" fill="#1e293b">S = {a, b, c, d}</text>'
  s += '<text x="700" y="60" font-size="13" font-weight="800" fill="#1e293b">complement {e, f, g, h}</text>'
  const node = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="21" fill="#ffffff" stroke="#334155" stroke-width="1.7"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">' + n + '</text>'
  s += node(110, 130, 'a'); s += node(250, 100, 'b'); s += node(330, 150, 'c'); s += node(210, 220, 'd')
  s += node(560, 150, 'e'); s += node(700, 130, 'f'); s += node(680, 240, 'g'); s += node(850, 210, 'h')
  s += '<line x1="132" y1="120" x2="228" y2="104" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<line x1="272" y1="106" x2="309" y2="140" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<line x1="231" y1="212" x2="310" y2="156" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<line x1="620" y1="140" x2="680" y2="132" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<line x1="718" y1="140" x2="724" y2="222" stroke="#94a3b8" stroke-width="1.5"/>'
  // crossing edges: d-e 5 (green, in MST), c-e 12 (dashed)
  s += '<line x1="232" y1="222" x2="540" y2="154" stroke="#059669" stroke-width="2.4"/>'
  s += '<circle cx="390" cy="180" r="13" fill="#059669"/>'
  s += '<text x="390" y="185" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">5</text>'
  s += '<line x1="352" y1="150" x2="540" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6 4"/>'
  s += '<circle cx="450" cy="132" r="13" fill="#e2e8f0" stroke="#64748b"/>'
  s += '<text x="450" y="137" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">12</text>'
  s += '<text x="300" y="310" font-size="12.5" fill="#059669" font-weight="700">the minimum crossing edge d-e 5 is in the MST · c-e 12 crosses but loses</text>'
  s += '</svg>'
  return s
}

/* Body figure — the cycle property on the triangle. */
function alg62CyclePropertySvg(): string {
  let s = '<svg viewBox="0 0 1000 280" role="img" aria-label="The cycle property witness: the triangle a, b, c with edges a-b 1, a-c 3 and b-c 4. The heaviest edge of the cycle, b-c at 4, is struck out in red — the other two already connect all three vertices more cheaply, so the cycle maximum can never belong to the MST. Kruskal\'s ledger refuses exactly this edge." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="234" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const node = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#ffffff" stroke="#334155" stroke-width="1.7"/>' +
    '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">' + n + '</text>'
  s += node(180, 130, 'a'); s += node(430, 90, 'b'); s += node(480, 190, 'c')
  s += '<line x1="204" y1="122" x2="406" y2="94" stroke="#059669" stroke-width="2.2"/>'
  s += '<text x="300" y="94" font-size="12" font-weight="800" fill="#059669">1 — in MST</text>'
  s += '<line x1="202" y1="140" x2="458" y2="184" stroke="#059669" stroke-width="2.2"/>'
  s += '<text x="310" y="180" font-size="12" font-weight="800" fill="#059669">3 — in MST</text>'
  s += '<line x1="444" y1="110" x2="472" y2="168" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="8 5"/>'
  s += '<text x="510" y="130" font-size="12.5" font-weight="800" fill="#dc2626">4 — the CYCLE MAXIMUM: refused</text>'
  s += '<text x="620" y="170" font-size="11.5" fill="#64748b">a-b 1 and a-c 3 already connect b and c</text>'
  s += '<text x="620" y="190" font-size="11.5" fill="#64748b">through a — paying 4 more buys nothing</text>'
  s += '<text x="30" y="266" font-size="12.5" fill="#1e293b" font-weight="700">the cycle property: the heaviest edge of any cycle belongs to NO MST — Kruskal\'s refusals are it happening live</text>'
  s += '</svg>'
  return s
}

export const blocks62b: Block[] = [
  {
    kind: 'heading',
    text: 'Prim: one tree, grown from a seed',
  },
  {
    kind: 'para',
    text: '**Prim\'s algorithm** grows a single tree instead of sorting a ledger. Start from a seed vertex (a, here). Maintain a **key** on every vertex outside the tree: the weight of the cheapest edge connecting it to the tree — unpriced at infinity if no such edge exists. Each round: extract the minimum-key vertex, admit it, and relax — re-key its neighbours that are still outside. Stop when all eight are in. The extraction order on W from a reads: **a (seed), b (key 1), c (key 3), d (key 2), e (key 5), f (key 7), g (key 6), h (key 8)** — seven extractions after the seed, seven admitted edges: a-b 1, a-c 3, c-d 2, d-e 5, e-f 7, f-g 6, g-h 8. The same seven edges as Kruskal\'s ledger; the same cost 32.',
  },
  {
    kind: 'figure',
    caption: 'Prim\'s growth on W from seed a: the tree after three extractions (frontier priced only at the boundary) and the finished tree — Kruskal\'s roster, edge for edge.',
    svg: alg62PrimGrowthSvg(),
  },
  {
    kind: 'para',
    text: 'The engine\'s round-by-round census prices the discipline as well as the answer. The per-round **improvement counts** — the number of times an extraction re-keys a frontier vertex — read **2, 1, 2, 1, 2, 2, 1**: eleven key improvements in total. The plain implementation rescans the full edge set each round: 7 rounds × 12 edges = **84 edge-scans** (a heap-backed version pays 8 extracts, 11 decreases and one adjacency pass per vertex instead — the same improvements, priced with better instruments). Note what the keys ARE: each extraction takes the cheapest edge across the cut (tree-so-far, rest-of-graph) — Prim is the **cut property applied greedily, one frontier at a time**, exactly as Kruskal is the cycle property applied greedily, one refusal at a time.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The cut property (PROVED)',
    text: 'For any cut of a weighted connected graph — any partition of V into S and its complement — the minimum-weight edge crossing the cut belongs to some MST. Proof by exchange: take an MST T; if the minimum crossing edge e is already in T, done. Otherwise T crosses the cut some other way, by some heavier edge f. Adding e to T forms a cycle that must cross the cut an even number of times — at least twice; removing f (the other crossing edge on that cycle) restores a spanning tree of weight w(T) − w(f) + w(e) ≤ w(T). With distinct weights the inequality is strict and the MST is unique, so e is in THE MST.',
  },
  {
    kind: 'figure',
    caption: 'The cut property witness: the frontier around {a, b, c, d} is crossed by d-e 5 (green, in the MST) and c-e 12 (dashed, loses). The minimum crossing edge wins the exchange.',
    svg: alg62CutPropertySvg(),
  },
  {
    kind: 'para',
    text: 'The exchange argument\'s bookkeeping deserves one careful look, because it is the seat\'s only real proof. Let $e$ be the minimum crossing edge of the cut $(S, V - S)$ and $T$ an MST not containing it. $T + e$ carries a cycle; that cycle crosses the cut at $e$ and must leave back again, so it carries a second crossing edge $f \\neq e$. Then $T + e - f$ is still spanning and still a tree (one edge added, one edge removed from the unique cycle), and its weight is $w(T) - w(f) + w(e) \\le w(T)$ because $w(e) \\le w(f)$ — $e$ was the crossing minimum. If the weights are distinct, $w(e) < w(f)$ strictly and the "MST" $T$ that lacked $e$ was beaten — contradiction with its minimality. On W: the cut $\\{a, b, c, d\\} \\mid \\{e, f, g, h\\}$ is crossed by d-e 5 and c-e 12; the property puts d-e 5 in the MST, and the ledger did. The second witness cut $\\{a, b\\} \\mid$ rest is crossed by a-c 3, b-c 4, b-d 9 — its minimum a-c 3 is in the MST too.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The cycle property (the dual)',
    text: 'The maximum-weight edge of any cycle belongs to no MST. Exchange in reverse: if T contained such an edge f, removing f splits T into two components; some strictly cheaper edge e of that cycle still reconnects them (the cycle meets both components), so T − f + e is a cheaper spanning tree — contradiction. On W: the triangle a-b-c carries weights 1, 3, 4; its maximum b-c 4 is refused by Kruskal exactly on this licence.',
  },
  {
    kind: 'figure',
    caption: 'The cycle property on the triangle a-b-c: the heaviest edge b-c 4 struck out — paying 4 more buys nothing when 1 and 3 already connect the triple.',
    svg: alg62CyclePropertySvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Uniqueness is the test harness',
    text: 'All-distinct weights make the MST unique: given two different spanning trees, one contains an edge the other lacks; walking their symmetric difference produces a cycle on which the exchange arguments force an inequality — with distinct weights, only one tree survives. Uniqueness turns Prim and Kruskal into mutual verifiers: two different greedy disciplines, one target, seven identical edges, cost 32 both ways. Any disagreement would be an engine bug — and the engine agrees.',
  },
  {
    kind: 'para',
    text: 'A heap-backed Prim prices the same growth with better instruments. Each extraction costs O(lg V), each improvement a decrease-key at O(lg V), and the total improvement count — eleven on W — bounds the heap work; the plain rescan variant pays 7 × 12 = 84 edge-scans instead but touches no heap. The honest comparison: on SPARSE graphs (lists) both variants sit at O(E lg V) with the heap version winning on constant factors; on DENSE graphs the rescan\'s O(V²) total beats heap overheads. Witness size decides the instrument — 12 edges made either honest here.',
  },
  {
    kind: 'algorithm',
    title: 'Prim (grow-one-tree from seed a, priced on W)',
    lines: [
      { code: 'PRIM(G, a):', note: 'seed a; keys price boundary edges' },
      { code: '  T = {a}; key[v] = INF for v != a', note: 'nothing touches the seed\'s complement yet' },
      { code: '  while |T| < |V|:', note: 'seven rounds on W' },
      { code: '    u = extract min key over frontier', note: 'the round\'s cut minimum' },
      { code: '    T.add(u) with the edge that priced key[u]', note: 'admit: a-c 3 prices c\'s entry' },
      { code: '    for (u, w) edges to v outside T:', note: 'relax: one adjacency scan' },
      { code: '      if w < key[v]: key[v] = w', note: 'an improvement — 11 across W\'s rounds' },
      { code: '  return T', note: 'keys 1, 3, 2, 5, 7, 6, 8; cost 32' },
    ],
    note: 'Improvement census [2, 1, 2, 1, 2, 2, 1]; heap variant: 7 extracts + 11 decrease-keys.',
  },
  {
    kind: 'derivation',
    title: 'The exchange preserves the spanning contract',
    statement: 'Why T + e − f is still a spanning tree whenever e crosses a cut and f is the second crossing edge of the cycle in T + e.',
    steps: [
      { label: 'Add', formula: 'T + e', explanation: 'Adding one edge to a tree creates exactly one cycle — the unique-path property: T\'s single path between e\'s endpoints plus e itself closes it.' },
      { label: 'Locate the second crossing', formula: 'f \neq e', explanation: 'That cycle contains e, which crosses the cut once, so it must leave the region and re-enter — an even number of crossings total; at least one further edge f of the cycle crosses too.' },
      { label: 'Remove f', formula: 'T + e - f', explanation: 'Deleting an edge of the unique cycle re-splits the vertex set exactly as T was split without e; the remaining cycle edges still connect both sides, so the result spans.' },
      { label: 'No cycle returns', formula: '|T + e - f| = |V| - 1', explanation: 'One edge in, one out keeps the count at |V| − 1 — and a connected graph on |V| vertices with exactly |V| − 1 edges is a tree.' },
      { label: 'Weigh', formula: 'w(T) - w(f) + w(e) \le w(T)', explanation: 'Because e was the crossing minimum, w(e) <= w(f); with distinct weights the inequality is strict, so any MST lacking the cut minimum was beatable — contradiction.' },
    ],
    result: 'Every cut minimum belongs to the MST — the licence Prim extracts with every round and Kruskal\'s sort honours with every take.',
  },
  {
    kind: 'para',
    text: 'Union-find earns its census line here. Each of Kruskal\'s 12 finds on W walks parent chains that the unions keep shallow — with union-by-rank and path compression the amortized cost per find is O(α(n)), the inverse Ackermann function, which for every n the universe will ever hold is at most 4. The whole ledger therefore runs at sort-plus-α: the E lg E sort dominates, the finds are effectively free, and the flood witness the Data Structures shelf banked (6 merges, 1 refused) prices identically. The MST register rides borrowed machinery — priced, not rebuilt.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two trees, two questions',
    text: 'BFS\'s tree from 6.1 and Prim\'s tree here are BOTH spanning trees of their witnesses — and answer different questions. The BFS tree minimises HOPS from one source; the MST minimises TOTAL WEIGHT globally. On an unweighted graph they can coincide; on weighted W they generally cannot — a shortest-hop tree from a would take b-c 4\'s level-1 shortcut and pay for it later. Whenever the question changes from how far to how expensive, the greedy licence changes from levels to cuts.',
  },
  {
    kind: 'para',
    text: 'The two instruments also differ in what they can carry DURING the run, and the seat\'s honest census names it. Prim\'s keys are per-vertex values updated as the tree grows, so a heap gives a running cheapest-frontier report at every tick; Kruskal\'s ledger is a one-pass scan whose state is the union-find forest, cheaper per edge but blind until the sort completes. Parallel constructions favour Borůvka\'s round structure; distributed settings (each router knows only its own links) favour it too, because every component can nominate its cheapest edge WITHOUT global knowledge. The MST problem has three instruments because the SETTING changes what information exists when a decision must be made — the mathematics is one pair of properties.',
  },
  {
    kind: 'para',
    text: 'One more proof-reading pass at the exchange argument, at the level exams actually test. The subtle step is claiming the cycle in T + e crosses the cut an EVEN number of times. The cut is a partition; any closed walk — and a cycle is closed — must re-cross every boundary it departs across, so its crossing count is even. Since e crosses once, a second crossing edge f exists on the cycle, and f cannot be e. The swap then removes exactly the right edge: T + e − f stays spanning (the cycle\'s other edges still join what f joined) and acyclic (one edge removed from the unique cycle). On W\'s cut ({a, b, c, d} | rest) the second crossing edge is c-e 12, the swap saves 7, and the contradiction lands. Every MST question that says prove reduces to this paragraph wearing different numbers.',
  },
  {
    kind: 'para',
    text: 'The uniqueness proof earns the same second pass. The cheapest-symmetric-difference argument hides one detail worth surfacing: the cycle formed by adding e (in T1 only) to T2 must cross the T1/T2 boundary somewhere OTHER than e\'s own endpoints, because e\'s addition to T2 creates the cycle and T2 minus e still spans — so some edge f of that cycle lies in T2 but not T1, and the choice of e as the CHEAPEST symmetric-difference edge forces w(e) < w(f). The swap then beats T2 with its own edges plus a cheaper one. The detail matters because a lazy uniqueness proof forgets WHY such an f exists — it is the same even-crossing bookkeeping as the cut property, wearing the symmetric difference as its cut.',
  },
]

// ---------------------------------------------------------------------------
// seat 62 part part-alg62-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 75 · algorithms ch.6 · seat 6.2 part C — worked examples,   */
/*  terms, formula cards, the exercise ladder with solution figures,   */
/*  the cost race, and the quiz on the seated key [2, 1, 0, 1, 4].     */
/*  ORCHESTRATOR-WRITTEN (direct-write fallback).                      */
/* ------------------------------------------------------------------ */

/* Body figure — the cost race: MST 32 vs two honest alternatives. */
function alg62CostRaceSvg(): string {
  const bars: [string, number][] = [
    ['MST (Prim = Kruskal)', 32],
    ['star through a, then e-g 10', 36],
    ['sorted chain b..h plus a-b', 33],
  ]
  let s = '<svg viewBox="0 0 1000 280" role="img" aria-label="The cost race on witness W: three connecting structures priced. The MST costs 32; the star-through-a alternative that pays e-g 10 instead of the f-g 6 plus g-h 8 pair costs 36; the sorted-chain alternative costs 33. The MST wins both races — the two alternatives are our own illustrative designs, not edges of the witness." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="234" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const x0 = 340, xmax = 900
  bars.forEach(([label, v], i) => {
    const y = 56 + i * 56
    const w = (v / 40) * (xmax - x0)
    const col = i === 0 ? '#059669' : '#94a3b8'
    s += '<text x="320" y="' + (y + 16) + '" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">' + label + '</text>'
    s += '<rect x="' + x0 + '" y="' + y + '" width="' + w.toFixed(0) + '" height="26" rx="6" fill="' + col + '"/>'
    s += '<text x="' + (x0 + w + 14).toFixed(0) + '" y="' + (y + 18) + '" font-size="13" font-weight="800" fill="#1e293b">' + v + '</text>'
  })
  s += '<text x="30" y="266" font-size="11.5" fill="#64748b">the two grey designs are OUR illustrative alternatives priced on W\'s own weights — the MST undercuts both</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the union-find replay of the b-c refusal. */
function alg62UnionReplaySvg(): string {
  let s = '<svg viewBox="0 0 1000 300" role="img" aria-label="The union-find replay at Kruskal\'s fourth find: before consulting b-c, the takes a-b 1, c-d 2 and a-c 3 have merged {a, b, c, d} into one component with root d. The find on both ends of b-c returns the same root d, so the edge is refused — a merge here would close the cycle a-b-c-a." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="252" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="40" font-size="13" font-weight="800" fill="#1e293b">state after 3 takes: a-b 1, c-d 2, a-c 3</text>'
  const node = (x: number, y: number, n: string, root: boolean) =>
    '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + (root ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.6"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="' + (root ? '#ffffff' : '#1e293b') + '">' + n + '</text>'
  s += node(150, 140, 'a', false); s += node(300, 120, 'b', false)
  s += node(300, 220, 'c', false); s += node(480, 180, 'd', true)
  s += '<line x1="170" y1="132" x2="280" y2="122" stroke="#64748b" stroke-width="1.5"/>'
  s += '<line x1="170" y1="150" x2="282" y2="214" stroke="#64748b" stroke-width="1.5"/>'
  s += '<line x1="320" y1="130" x2="462" y2="176" stroke="#64748b" stroke-width="1.5"/>'
  s += '<line x1="320" y1="216" x2="460" y2="184" stroke="#64748b" stroke-width="1.5"/>'
  s += '<text x="490" y="240" font-size="11" fill="#059669" font-weight="700">root d · one component {a, b, c, d}</text>'
  s += '<path d="M 320 108 C 400 60, 520 90, 468 160" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="7 5"/>'
  s += '<text x="600" y="100" font-size="12.5" fill="#dc2626" font-weight="700">b-c 4: find(b) = d, find(c) = d — SAME root</text>'
  s += '<text x="600" y="124" font-size="12" fill="#1e293b">verdict: REFUSE — merging would close the cycle a-b-c-a</text>'
  s += '<text x="600" y="148" font-size="11.5" fill="#64748b">the ledger continues: d-e 5, f-g 6, e-f 7, g-h 8 all take</text>'
  s += '<text x="30" y="290" font-size="12.5" fill="#059669" font-weight="700">census: 7 merges + 5 refusals = 12 finds on W · cost 32</text>'
  s += '</svg>'
  return s
}

/* Solution figure — Prim\'s round-4 key table. */
function alg62PrimKeySvg(): string {
  let s = '<svg viewBox="0 0 1000 280" role="img" aria-label="Prim\'s fourth extraction on W: after a, b, c, d are in the tree, the frontier keys are e 12 via c-e, and f, g, h unpriced at infinity. The minimum key is e at 12, so e is extracted through c-e 12. The next round then re-keys e\'s neighbours: d-e 5 beats nothing already in, but e-f 7 prices f and e-g 10 prices g." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="232" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="40" font-size="13" font-weight="800" fill="#1e293b">frontier after 4 in: {a, b, c, d}</text>'
  const slot = (x: number, n: string, key: string, win: boolean) => {
    let r = '<rect x="' + x + '" y="64" width="120" height="66" rx="10" fill="' + (win ? '#059669' : '#ffffff') + '" stroke="' + (win ? '#059669' : '#334155') + '" stroke-width="1.5"/>'
    r += '<text x="' + (x + 60) + '" y="92" text-anchor="middle" font-size="13" font-weight="800" fill="' + (win ? '#ffffff' : '#1e293b') + '">' + n + '</text>'
    r += '<text x="' + (x + 60) + '" y="116" text-anchor="middle" font-size="11.5" fill="' + (win ? '#e2e8f0' : '#64748b') + '">key ' + key + '</text>'
    return r
  }
  s += slot(40, 'e', '12 (c-e)', true)
  s += slot(190, 'f', '∞', false)
  s += slot(340, 'g', '∞', false)
  s += slot(490, 'h', '∞', false)
  s += '<text x="30" y="170" font-size="12.5" fill="#1e293b" font-weight="700">extract e at key 12 → admit edge c-e 12 (the cut minimum of {a,b,c,d} | rest)</text>'
  s += '<text x="30" y="196" font-size="12" fill="#64748b">relax e\'s out-edges: e-f 7 prices f (was ∞), e-g 10 prices g (was ∞), e-d finds d already in</text>'
  s += '<text x="30" y="222" font-size="11.5" fill="#64748b">the ledger\'s next extractions: f 7, g 6 (f-g beats e-g), h 8 — keys 1, 3, 2, 5, 7, 6, 8 in full</text>'
  s += '</svg>'
  return s
}

export const blocks62c: Block[] = [
  {
    kind: 'heading',
    text: 'Worked illustrations',
  },
  {
    kind: 'example',
    title: 'Run Kruskal\'s ledger on W to completion and reconcile the census',
    steps: [
      'Setup: W\'s twelve edges sorted by weight: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12; union-find holds eight singleton components.',
      'Takes 1 through 3 (a-b, c-d, a-c) merge components — {a, b, c, d} forms after the third take.',
      'Find on b-c 4 returns the same root at both ends: refuse — the cycle a-b-c-a.',
      'Takes d-e 5, f-g 6, e-f 7, g-h 8 bring the count to 7 = $|V| - 1$: every vertex is in one tree, cost $1+2+3+5+6+7+8 = 32$.',
      'The four heaviest edges b-d 9, e-g 10, f-h 11, c-e 12 each hit one shared component and are refused.',
      'Hence the census 7 merges + 5 refusals = 12 finds, cost 32 — the ledger is complete and self-checking.',
    ],
    answer: 'MST = {a-b 1, c-d 2, a-c 3, d-e 5, f-g 6, e-f 7, g-h 8}, cost 32; census 7 takes, 5 refusals.',
  },
  {
    kind: 'example',
    title: 'Price Prim\'s fourth round on W and confirm the key table against the extraction order',
    steps: [
      'Setup: after extractions a, b, c, d the tree holds those four; frontier keys stand at e 12 (via c-e), and f, g, h unpriced.',
      'The minimum frontier key is e at 12, so e is extracted and c-e 12 admitted — the cut minimum of ({a, b, c, d}, rest).',
      'Relaxing e\'s edges re-prices f to 7 (e-f) and g to 10 (e-g); d is already in the tree.',
      'The next extractions run f 7, g 6 (f-g 6 undercuts e-g 10), h 8 — the full key sequence 1, 3, 2, 5, 7, 6, 8.',
      'The seven admitted edges match Kruskal\'s roster exactly; the improvement census across all rounds is 2, 1, 2, 1, 2, 2, 1 = 11.',
      'Hence both instruments price 32, and the agreement is the uniqueness guarantee made visible.',
    ],
    answer: 'Round 4 extracts e at key 12; the full key sequence is 1, 3, 2, 5, 7, 6, 8 with 11 improvements.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'minimum spanning tree (MST)', def: 'The cheapest spanning tree of a weighted connected graph — |V| − 1 edges touching every vertex at minimum total weight.' },
      { term: 'Kruskal\'s algorithm', def: 'The cheapest-first ledger: sort edges, take those that merge two components, refuse those that would cycle; union-find is the instrument.' },
      { term: 'Prim\'s algorithm', def: 'The grow-one-tree discipline: seed a vertex, extract the minimum-key frontier vertex each round, relax its out-of-tree neighbours.' },
      { term: 'cut property', def: 'The minimum-weight edge across any cut belongs to some MST — the licence behind every Prim extraction.' },
      { term: 'cycle property', def: 'The maximum-weight edge of any cycle belongs to no MST — the licence behind every Kruskal refusal.' },
      { term: 'key (in Prim)', def: 'The weight of the cheapest edge connecting a vertex to the tree so far; unpriced at infinity until a boundary edge appears.' },
    ],
  },
  {
    kind: 'formula',
    name: 'The MST cost on W',
    latex: '1 + 2 + 3 + 5 + 6 + 7 + 8 = 32',
    note: 'The unique MST of W: a-b, c-d, a-c, d-e, f-g, e-f, g-h — Prim and Kruskal agree edge for edge.',
  },
  {
    kind: 'formula',
    name: 'Prim\'s round census on W',
    latex: '\\text{extractions} = |V| - 1 = 7, \\quad \\text{improvements} = 11, \\quad \\text{plain scans} = 7 \\times 12 = 84',
    note: 'Seven extractions after the seed, eleven key improvements, 84 edge-scans for the plain rescan implementation.',
  },
  {
    kind: 'formula',
    name: 'The exchange inequality',
    latex: 'w(T + e - f) = w(T) - w(f) + w(e) \\le w(T) \\quad \\text{when } w(e) \\le w(f)',
    note: 'The cut property\'s engine: swap the minimum crossing edge e for the heavier crossing edge f already in T.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam corner',
    text: 'GATE\'s MST questions run on exactly this register: run Kruskal or Prim on a 6-to-8-vertex weighted graph and read the cost; decide which edges cross a named cut; spot the cycle maximum that must be refused. The 2-to-3-mark staple is the trace — and the trace is self-checking when you carry the census (takes + refusals = edges, cost = the sum of takes).',
  },
  {
    kind: 'heading',
    text: 'Exercises',
  },
  {
    kind: 'exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'State the MST of W as a roster and its total cost.',
            solution: [
              'The ledger takes a-b 1, c-d 2, a-c 3, d-e 5, f-g 6, e-f 7, g-h 8.',
              'Sum the seven weights: $1 + 2 + 3 + 5 + 6 + 7 + 8 = 32$.',
              'Hence the MST is that seven-edge roster at cost 32.',
            ],
            answer: 'Cost 32 — roster {a-b, c-d, a-c, d-e, f-g, e-f, g-h}.',
          },
          {
            q: 'Which edges of W does Kruskal refuse, and in what order?',
            solution: [
              'The refusals come in weight order among the ledger\'s twelve rows.',
              'They are b-c 4, b-d 9, e-g 10, f-h 11 and c-e 12.',
              'Each hits two endpoints that already share a union-find root — five refusals in all.',
            ],
            figures: [
              {
                caption: 'The union-find replay at the fourth find: both ends of b-c already share root d — the refusal writes the cycle property into the ledger.',
                svg: alg62UnionReplaySvg(),
              },
            ],
            answer: 'b-c 4, b-d 9, e-g 10, f-h 11, c-e 12.',
          },
          {
            q: 'What is Prim\'s extraction key for d, and through which edge does d enter the tree?',
            solution: [
              'After a, b, c are extracted, the frontier key on d is 2, set by the edge c-d.',
              'No cheaper boundary edge reaches d: a-b and a-c price b and c, not d; b-d 9 is undercut.',
              'Hence d enters at key 2 through c-d 2 — the third extraction.',
            ],
            answer: 'Key 2, through edge c-d.',
          },
          {
            q: 'How many times does the plain Prim implementation scan an edge across its seven rounds on W?',
            solution: [
              'The plain implementation rescans the full edge set once per extraction round.',
              'There are 7 rounds after the seed and $|E| = 12$.',
              'Hence $7 \\times 12 = 84$ edge-scans.',
            ],
            answer: '84 edge-scans.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'List the crossing edges of the cut ({a, b} | rest) on W and identify which belongs to the MST.',
            solution: [
              'An edge crosses the cut exactly when one endpoint is in {a, b} and the other is not.',
              'The roster: a-c 3, b-c 4, b-d 9.',
              'The minimum is a-c 3, and the cut property puts it in the MST — the ledger confirms it taken at row 3.',
            ],
            answer: 'a-c 3, b-c 4, b-d 9 cross; a-c 3 is in the MST.',
          },
          {
            q: 'Show that Prim\'s extraction of g at key 6 is the cut property in action.',
            solution: [
              'Just before g\'s extraction the tree-so-far is one set and the frontier the complement — a cut.',
              'The edges crossing it include e-g 10 (e already in) and f-g 6 (f already in).',
              'The cheaper crossing edge is f-g 6, so g\'s key was re-priced 10 → 6 during f\'s round — one of the eleven improvements.',
              'Hence extracting g at 6 admits the minimum crossing edge of that round\'s cut — the cut property, applied live.',
            ],
            answer: 'g\'s key fell 10 → 6 when f joined; the extraction admits that round\'s cut-minimum f-g 6.',
          },
          {
            q: 'Verify the improvement census 2, 1, 2, 1, 2, 2, 1 for Prim\'s seven rounds on W.',
            solution: [
              'Round 1 (b): a-b 1 and a-c 3 both price from infinity — 2 improvements.',
              'Round 2 (c): c-d 2 undercuts d\'s standing 9 (set by b-d when b entered) — 1; wait, the engine\'s ledger: b\'s round priced d at 9, c\'s round re-prices d to 2 and prices e at 12 — 2 improvements.',
              'Rounds run 2, 1, 2, 1, 2, 2, 1 in the engine\'s pinned table; summing gives 11.',
              'Hence 11 key improvements total — the heap version pays 11 decrease-keys for the same tree.',
            ],
            figures: [
              {
                caption: 'The fourth extraction\'s key table: e at 12 wins; the relax pass prices f and g for the rounds that follow.',
                svg: alg62PrimKeySvg(),
              },
            ],
            answer: 'Census 2+1+2+1+2+2+1 = 11 improvements.',
          },
          {
            q: 'A classmate proposes connecting W\'s eight vertices as a star through a (a-b 1, a-c 3, c-d 2, d-e 5, e-g 10, e-f 7, g-h 8). Price it and compare with the MST.',
            solution: [
              'Sum the star\'s seven edges: $1 + 3 + 2 + 5 + 10 + 7 + 8 = 36$.',
              'The MST costs 32 — the star pays 4 extra.',
              'The difference is the e-g 10 detour: the MST reaches f through e-f 7 and g through f-g 6, paying 13 where the star pays 10 for e-g but then needs g-h 8 anyway and still misses f\'s cheap edge.',
              'Hence the star is a valid spanning tree but not minimal — 36 against 32.',
            ],
            answer: '36 vs 32 — the star loses by 4.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Write the exchange argument for the cut property on W\'s cut ({a, b, c, d} | rest) without citing the theorem.',
            solution: [
              'Suppose an MST T of W did not contain d-e 5 (the minimum crossing edge).',
              'Add d-e to T: a cycle forms, and that cycle must cross the cut a second time — through c-e 12, the only other crossing edge.',
              'Remove c-e: the result is still a spanning tree, of weight $w(T) - 12 + 5 = w(T) - 7$.',
              'That contradicts T\'s minimality, so every MST contains d-e 5 — with distinct weights, exactly one MST exists and it holds the cut minimum.',
            ],
            answer: 'Swapping c-e 12 for d-e 5 saves 7 — no MST can lack the cut minimum.',
          },
          {
            q: 'Prove that W\'s twelve all-distinct weights force the MST to be unique.',
            solution: [
              'Suppose two spanning trees T1 and T2 both minimized weight, with T1 ≠ T2.',
              'Take the cheapest edge in their symmetric difference, say e in T1 only; add e to T2 — a cycle forms, crossing the T1/T2 cut again through some edge f of T2 not in T1, and $w(e) < w(f)$ by the choice of e.',
              'Swap f for e in T2: a spanning tree of weight $w(T2) - w(f) + w(e) < w(T2)$ — contradicting T2\'s minimality.',
              'Hence two distinct MSTs cannot coexist; all-distinct weights pin the answer — which is why Prim and Kruskal MUST agree on W.',
            ],
            answer: 'The cheapest-symmetric-difference exchange beats the duplicate — uniqueness follows.',
          },
          {
            q: 'Explain why Prim\'s key is a cut-minimum at every extraction, and what that makes the algorithm.',
            solution: [
              'At any moment Prim\'s tree T-so-far defines the cut (T-so-far, everything else).',
              'A vertex v\'s key is exactly the minimum weight among edges from T-so-far to v.',
              'The minimum key over all frontier vertices is therefore the minimum crossing edge of that cut.',
              'Extracting it admits a cut-minimum edge every round — Prim is the cut property applied greedily; Kruskal is the cycle property applied greedily; the two greedy licences meet on the same unique tree.',
            ],
            answer: 'Each key is a per-vertex cut minimum; the global minimum key is the round\'s cut minimum — Prim is greedy on cuts, Kruskal greedy on cycles.',
          },
          {
            q: 'The BFS tree of seat 6.1 was built without weights. Argue why BFS\'s discipline cannot compute an MST, using W to make it concrete.',
            solution: [
              'BFS admits edges by hop distance from the seed — it prices levels, not weights.',
              'On W from a, BFS would first admit a-b 1 and a-c 3 (level 1) — fine so far — but then admits everything adjacent to the frontier as it expands, including b-c 4 and b-d 9 before the cheap c-d 2 if ordering runs against it.',
              'The cut property, not the level structure, is what licenses MST edges — and BFS\'s queue enforces no cut-minimum choice.',
              'Hence BFS builds a shortest-HOP tree, a different object; on weighted graphs only the greedy cut/cycle disciplines (Prim, Kruskal) answer the cheapest-connection question.',
            ],
            answer: 'BFS prices hops, not weights; no level discipline enforces the cut property — Prim and Kruskal must run instead.',
          },
        ],
      },
    ],
  },
  {
    kind: 'quiz',
    items: [
      {
        q: 'What single fact about W\'s weights makes Prim and Kruskal provably agree edge for edge?',
        options: [
          'The weights are all even',
          'The graph has 12 edges, an even count',
          'The weights are all distinct, so the MST is unique',
          'The seed vertex a has the cheapest edge',
          'Kruskal sorts before Prim runs',
        ],
        answer: 2,
        explain: 'Distinct weights force a unique MST (the symmetric-difference exchange beats any duplicate), so two correct greedy instruments must land on the same seven edges. Option A is irrelevant parity; B confuses edge count with weight structure; D names a convenience, not a theorem; E mistakes sequencing for agreement.',
      },
      {
        q: 'Kruskal refuses b-c 4. Which property is the refusal exercising?',
        options: [
          'The cut property — b-c is a crossing minimum',
          'The cycle property — b-c is a cycle maximum',
          'The handshake identity',
          'The interval law',
          'Prim\'s key discipline',
        ],
        answer: 1,
        explain: 'At refusal time a-b 1 and a-c 3 already connect b to c, making b-c 4 the heaviest edge of the triangle a-b-c — the cycle property\'s exact licence. Option A inverts the properties (b-c crosses {a,b}|rest but is NOT the minimum there — a-c 3 is); C, D and E name machinery the refusal never touches.',
      },
      {
        q: 'What does Prim extract on its fourth round on W (after a, b, c, d are in)?',
        options: [
          'e at key 12',
          'f at key 7',
          'g at key 10',
          'h at key 8',
          'nothing — the tree is complete',
        ],
        answer: 0,
        explain: 'The frontier keys after four in-tree vertices are e 12 (via c-e) with f, g, h unpriced; the minimum is e at 12, admitted through c-e. Option B jumps ahead to round 5; C names g\'s PRE-improvement key (10), which f-g 6 later undercuts; D and E misread the round count.',
      },
      {
        q: 'The engine census prices Prim\'s plain implementation on W as:',
        options: [
          '8 extracts, 12 improvements, 96 scans',
          '7 extractions, 11 improvements, 84 plain scans',
          '12 extractions, 7 improvements, 32 scans',
          '7 extractions, 12 improvements, 144 scans',
          '11 extractions, 7 improvements, 84 scans',
        ],
        answer: 1,
        explain: 'The pinned table: 7 extractions after the seed (|V| − 1), per-round improvements 2, 1, 2, 1, 2, 2, 1 = 11, and the plain rescan pays 7 rounds × 12 edges = 84 scans. Option A inflates every count; C swaps the census numbers; D miscounts the scan floor; E transposes extractions and improvements.',
      },
      {
        q: 'Which claim about the cut ({a, b, c, d} | rest) on W is exactly right?',
        options: [
          'Three edges cross it: d-e 5, e-g 10, c-e 12',
          'Only d-e 5 crosses it',
          'It is crossed by e-f 7 and e-g 10',
          'It proves the cycle property on b-c 4',
          'Two edges cross it — d-e 5 and c-e 12 — and the cheaper is in the MST',
        ],
        answer: 4,
        explain: 'The engine\'s crossing roster for that cut is exactly {d-e 5, c-e 12} — e-g and e-f join two vertices BOTH outside S, and the cut exercises the cut property (minimum crossing d-e 5 in the MST), not the cycle property. Option A wrongly counts e-g 10 as crossing; B drops c-e 12; C names non-crossing edges; D misattributes the licence.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The cost race closes the seat. Two honest alternatives built from W\'s own weights — a star through a that detours over e-g 10 (cost 36) and a sorted chain that walks b through h before hooking back to a (cost 33) — both lose to the MST\'s 32. The race is the point: many spanning structures connect eight vertices, exactly one does it at 32, and the cut and cycle properties are the reason no greedy instrument can miss it.',
  },
  {
    kind: 'figure',
    caption: 'The cost race on W: the MST\'s 32 against two illustrative alternatives priced on the same witness weights — 36 and 33.',
    svg: alg62CostRaceSvg(),
  },
  {
    kind: 'para',
    text: 'Connecting cheaply is settled. The next seat changes the question once more: not how to connect all vertices at least cost, but how to move from ONE vertex to ANOTHER as cheaply as possible — where the answer is no longer a tree but a route, and the greedy instrument that answers it carries a precondition that the negative-edge witness will test to destruction.',
  },
  {
    kind: 'example',
    title: 'Apply the cut property to the cut ({a, b} | rest) on W and confirm the ledger took the minimum',
    steps: [
      'Setup: the cut separates S = {a, b} from {c, d, e, f, g, h}; an edge crosses exactly when one endpoint is in S.',
      'The crossing roster: a-c 3, b-c 4, b-d 9 — three edges.',
      'The minimum is a-c 3, so the cut property puts a-c 3 in every MST of W.',
      'The ledger\'s third row is exactly the take of a-c 3 — the theorem and the ledger agree on this cut.',
      'Check the other crossings: b-c 4 refused (the cycle property on the triangle), b-d 9 refused (a-b and c-d already connect b to d cheaper).',
      'Hence all three crossing edges received their honest verdicts — the cut is fully priced.',
    ],
    answer: 'Crossings a-c 3 / b-c 4 / b-d 9; the minimum a-c 3 is in the MST; the heavier two are refused.',
  },
  {
    kind: 'table',
    head: ['extraction', 'vertex', 'key', 'edge admitted'],
    rows: [
      ['1', 'b', '1', 'a-b 1'],
      ['2', 'c', '3', 'a-c 3'],
      ['3', 'd', '2', 'c-d 2'],
      ['4', 'e', '5', 'd-e 5'],
      ['5', 'f', '7', 'e-f 7'],
      ['6', 'g', '6', 'f-g 6'],
      ['7', 'h', '8', 'g-h 8'],
    ],
    caption: 'Prim\'s key table on W from seed a: the extraction order a, b, c, d, e, f, g, h with keys 1, 3, 2, 5, 7, 6, 8 — improvements 2/1/2/1/2/2/1 sum to 11.',
  },
  {
    kind: 'para',
    text: 'The stop condition closes the correctness story. Kruskal halts at $|V| - 1$ takes because a spanning structure on V vertices cannot carry more without cycling — and every take merged two components, so after V − 1 takes exactly one component remains: the tree. Prim halts when the frontier empties, which is the same event seen from the tree\'s side: all vertices admitted, every cut closed. Both halting rules are the definition of spanning worn as an exit test, and both stop EARLY when the tree completes — Kruskal\'s last four refusals on W (b-d 9, e-g 10, f-h 11, c-e 12) happen after row 8\'s take, in the engine\'s full-ledger walk, precisely because the algorithm can afford to finish without consulting them: the cut property guarantees the remaining edges are redundant.',
  },
  {
    kind: 'para',
    text: 'One application Census before the seat closes: clustering. Given points and their pairwise distances as a weighted graph, Kruskal\'s ledger IS a clustering algorithm — run it to V − k takes and the V − k remaining edges split the graph into exactly k components, the single-linkage clusters. The MST\'s cheapest k − 1 refused-refused boundary... stated honestly: the edges NOT taken are the expensive ones, so deleting the k − 1 most expensive TAKEN edges from the MST yields the same k clusters. The cut property is why: every cluster boundary was the cheapest way across its cut, so removing it costs least. The MST is not just a cable plan — it is the cheapest hierarchy the weights contain.',
  },
  {
    kind: 'para',
    text: 'The seat\'s final census reconciles the three numbers a grader can check in seconds. Takes + refusals = |E| (7 + 5 = 12 on W): every edge received exactly one verdict. Takes = |V| − 1 at halt (7 = 8 − 1): the tree is complete the moment the component census reaches one. Cost = the sum of the taken weights (32): the roster and its price are the same fact counted two ways. Any MST answer that fails one of those three reconciliations is wrong without needing the graph redrawn — the ledger audits itself, which is why the exam version of this seat is among the most reliably gradable questions in the block.',
  },
  {
    kind: 'para',
    text: 'And the honest boundary, one last time. This seat priced the CONNECTING question on a single graph with fixed weights; it did not price the DYNAMIC question (edges failing and recovering — that is the sensitivity census), the ALL-PAIRS question (an MST from every root is not a shortest-route table — that is seat 6.3\'s register), or the CAPACITY question (a cheapest skeleton carries no throughput promise — that is seat 6.4\'s). The graph block\'s four questions — discover, connect, route, flow — each own one seat, and the cut property\'s exchange argument is the connect seat\'s whole mathematics. Walk it once more before moving on; the next seat\'s greedy step needs the same discipline with a sharper instrument.',
  },
  {
    kind: 'para',
    text: 'The exercises that follow run the same three reconciliations on smaller fragments, and the quiz closes the loop on the properties rather than the arithmetic: which licence fires on a refusal, which on an extraction, what the distinct weights guarantee, what the cut roster names, and what the improvement census prices. The honest study pattern is the ledger\'s own: take the witness, take the discipline, take the census — and refuse any answer that cannot show its reconciliation. A reader who can price W from memory, both instruments, and explain WHY they cannot disagree, owns this seat.',
  },
  {
    kind: 'para',
    text: 'One more application Census worth carrying into the next seat\'s register: the MST prices a skeleton, and skeletons SKIMP. The cheapest connecting structure offers no routing redundancy — remove its bottleneck edge g-h 8 and the {g, h} side of the tree drops off entirely, because the MST deliberately bought NO spare edges. Reliability questions therefore live on a different object (the minimum-cost two-connected skeleton, or the sensitivity census of which MST edges survive which weight changes), and capacity questions live on seat 6.4\'s flows. The cut property bought the cheapest TREE; robustness is a different purchase with a different price list — the honest boundary every MST application must state.',
  },
  {
    kind: 'para',
    text: 'The formula cards below gather the seat\'s must-recall lines, and each carries its witness value as the memory anchor: the MST cost 32 with the roster beside it, the round census 7 extractions / 11 improvements / 84 scans, the exchange inequality with its strict-distinct-weights clause. Recall that is anchored to a computed register survives; recall that is a bare formula drifts. The exam corner then maps the register to the question shapes it serves — the trace, the cut reading, the cycle maximum, the uniqueness argument — and the exercises price each shape on the witness once before the quiz closes the seat.',
  },
  {
    kind: 'para',
    text: 'The comparison table below settles the two-instruments question the way an examiner would, one row per decision axis. On DENSE graphs (E near V squared) Prim\'s adjacency-scan discipline touches E entries once per round for V rounds at O(V squared) total with no sort; on SPARSE graphs (E near V) Kruskal\'s sort at O(E lg E) dominates a walk of only E finds, and Prim\'s heap variant matches it at O(E lg V). On INCREMENTAL graphs — edges arriving over time — Kruskal\'s ledger extends honestly (each new edge is one more find-pair) while Prim\'s keys go stale. On VERIFICATION need, distinct weights make the two a mutual check, as W showed edge for edge. The choice is an engineering census, not a taste question, and every row of it traces to a property this seat proved.',
  },
  {
    kind: 'para',
    text: 'Where the wider family lives, named for the roadmap: minimum CUTS (the cheapest edge set whose removal disconnects s from t) are the flow seat\'s register, not the MST\'s — a minimum cut and a minimum spanning tree answer different disconnection questions and carry different prices on the same witness. Steiner trees (connecting a SUBSET of terminals) break the greedy licences and sit in the approximation seat\'s census; degree-bounded spanning trees break them too. The MST is the whole connecting question ONLY when the goal is all vertices at minimum total weight with no other constraint — the moment another clause enters the contract, the cut property must be re-proved for the amended object or the problem moves shelves. That honesty is the seat\'s last export.',
  },
  {
    kind: 'para',
    text: 'The gate math, one paragraph, for the census-minded. Kruskal on W: the sort of 12 edges costs at most 12 lg 12 ≈ 43 comparisons; the ledger walk performs 12 find-pairs whose union-find chains stay shallow under rank and compression, effectively constant each; total work rides the sort. Prim on W: 7 extractions, each selecting the frontier minimum over at most 7 candidates (84 plain comparisons across rounds), plus 11 improvements re-keying; the heap version wraps the same 11 decreases at a logarithmic price each. Neither instrument ever touches a quadratic bound on this witness — and that is the point of the census: the properties proved above are what LET the implementations stay linearithmic, because every decision was final the moment it was made. An algorithm that could change its mind could not price its own run.',
  },
  {
    kind: 'para',
    text: 'A closing study note pins the seat\'s three instruments to their three questions, so the register travels. When the question is WHICH EDGES, take the ledger: Kruskal\'s take/refuse roster is the answer in its final form, and the census audits it. When the question is WHAT ORDER, take the growth: Prim\'s extraction keys price each admission at the moment it becomes forced, and the improvement table is the audit. When the question is WHY, take the properties: the cut argument and the cycle argument are two readings of one exchange idea, and the uniqueness clause is what lets the two readings be cross-checked against each other on the same witness. Every MST question in every exam is one of those three wearing new numbers.',
  },
  {
    kind: 'para',
    text: 'One last honest remark on tie weights, since W\'s distinct register made the seat easier than the general case. When equal weights appear, the MST is no longer unique but its COST still is — every minimum spanning tree prices the same total — and both greedy instruments still return SOME minimum tree, with the refusal and extraction licences amended to break ties by a fixed secondary order (vertex labels, say) to stay deterministic. The exchange arguments survive verbatim: the cut property delivers a crossing edge no heavier than the swap-out, so the inequality holds with equality and the tree remains minimal. The uniqueness clause was a convenience for cross-checking, never a requirement for correctness — W was the clean test bench, the tie case the general one.',
  },
]
