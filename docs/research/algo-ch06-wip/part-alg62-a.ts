import type { Block } from '../../../src/data/library/types'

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
  s += '<text x="36" y="38" font-size="12" font-weight="800" fill="#334155">#</text>'
  s += '<text x="90" y="38" font-size="12" font-weight="800" fill="#334155">edge</text>'
  s += '<text x="210" y="38" font-size="12" font-weight="800" fill="#334155">weight</text>'
  s += '<text x="330" y="38" font-size="12" font-weight="800" fill="#334155">verdict</text>'
  s += '<text x="520" y="38" font-size="12" font-weight="800" fill="#334155">union-find note</text>'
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
