export const blocks61a: Block[] = [
  {
    kind: 'para',
    text: 'Chapters 1 through 5 priced algorithms on **flat structures**: arrays, trees, hash tables — one item at a time, each with a key. The graph block changes the object of study. A **graph** records *relationships* between items: which pages link to which, which routers connect to which, which tasks must finish before which others begin. The items themselves are nearly interchangeable; the interest has all moved into the edges. That shift changes what an algorithm even is. There is no "first element" of a graph, no natural scan order, no index arithmetic to hide behind — a graph algorithm is, at heart, a disciplined way of *discovering* the structure the edges already encode.',
  },
  {
    kind: 'para',
    text: 'Formally: a **directed graph** is a pair $G = (V, E)$ where $V$ is the vertex set and $E$ is a set of ordered pairs $(u, v)$ — edge *u goes to v*. An **undirected graph** stores unordered pairs, so an edge between $u$ and $v$ can be walked in both directions. Two representations carry these sets, and the Data Structures shelf owns their engineering: adjacency lists (one chain of neighbours per vertex) and the adjacency matrix (a $V \\times V$ grid of booleans). The sibling book\'s own witness walks its maintenance map in $V + E$ touches where the matrix would pay V² cell scans — that pricing lives there. Here we take the storage as given and price what runs **on top of it**: the two discovery walks and what they certify.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Graph, degree, walk',
    text: 'A graph G = (V, E) is a vertex set with an edge set. In an undirected graph the **degree** of v is the number of edges touching it, and the handshake identity holds: summing every degree counts every edge exactly twice, so the sum is 2|E|. A **walk** is a sequence of vertices joined by edges; a graph is **connected** when every vertex reaches every other by some walk.',
  },
  {
    kind: 'para',
    text: 'The chapter\'s first witness is deliberately small enough to hold in the head. **U, the service mesh**: eight vertices — web, api, auth, cache, cdn, db, mail, worker — and nine undirected edges: web-api, web-cdn, api-auth, api-db, api-cache, cache-db, worker-db, worker-mail, auth-mail. The degree census reads, in alphabetical vertex order (api, auth, cache, cdn, db, mail, web, worker): 4, 2, 2, 1, 3, 2, 2, 2. The handshake identity checks it: $4 + 2 + 2 + 1 + 3 + 2 + 2 + 2 = 18 = 2|E|$, so nine edges, exactly as drawn. Every number this chapter prints was computed by our pins engine before a word of prose was written — $|V| = 8$, $|E| = 9$, and the storage census: the adjacency lists hold $2E = 18$ entries, a full list-traversal touches $V + 2E = 26$ items, and the matrix would hold V² = 64 cells.',
  },
  {
    kind: 'figure',
    caption: 'The discovery discipline overview: BFS marches a queue outward through level rings; DFS dives a stack and stamps every vertex with a discovery and a finish time. One instrument — the frontier — separates the two walks.',
    svg: alg61DisciplineMapSvg(),
  },
  {
    kind: 'heading',
    text: 'Breadth-first search: the level ledger',
  },
  {
    kind: 'para',
    text: '**Breadth-first search (BFS)** answers one question completely: *what is the distance from a chosen source s to every vertex, counting edges?* Its discipline is a queue. The source is discovered at distance 0 and enters the queue. Then, repeatedly: the queue\'s front vertex is served, and each of its undiscovered neighbours is discovered, stamped with distance (front\'s distance plus 1), recorded with the served vertex as parent, and appended. The queue is a strictly first-in-first-out instrument, and that forces the march: every distance-1 vertex is discovered before any distance-2 vertex, every distance-2 before any distance-3, and so on. When the queue empties, every vertex reachable from $s$ has been discovered, and its stamp is its true shortest edge-distance.',
  },
  {
    kind: 'para',
    text: 'Run it on **U from web**. web is discovered at distance 0. Serving web discovers api and cdn — level 1. Serving api (which came first, alphabetically: its neighbours are auth, cache, db, web) discovers auth, cache and db — level 2. Serving cdn discovers nothing new. Serving auth discovers mail; serving cache discovers nothing new (db is already stamped); serving db discovers worker — level 3. Serving mail and worker discovers nothing new, and the queue empties. The **level ledger** reads 1 / 2 / 3 / 2 — one vertex at distance 0, two at distance 1, three at distance 2, two at distance 3. The distances, in alphabetical vertex order, are: api 1, auth 2, cache 2, cdn 1, db 2, mail 3, web 0, worker 3.',
  },
  {
    kind: 'figure',
    caption: 'The service-mesh witness U with BFS\'s level bands from web. Seven solid tree edges span the mesh; the two dashed edges (cache-db, mail-worker) are same-level cross edges; the red triangle api-cache-db certifies that two-colouring fails.',
    svg: alg61ServiceMeshBfsSvg(),
  },
  {
    kind: 'para',
    text: 'The discovery events draw a **BFS tree**: the seven edges through which a vertex was *first* discovered (web-api, web-cdn, api-auth, api-cache, api-db, auth-mail, db-worker). Seven edges for eight vertices — exactly $|V| - 1$, which is no accident: any spanning structure of a connected 8-vertex graph carries 7 edges. The remaining 2 edges of U — cache-db and mail-worker — were met late, pointing at vertices **already discovered**. In an undirected graph BFS finds only these two kinds: tree edges (to a white, undiscovered vertex) and **cross edges** (to a grey or black one), and here both cross edges run *within* a level: cache-db joins two level-2 vertices, mail-worker two level-3 vertices.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'BFS distances are shortest distances',
    text: 'When BFS from s stamps a vertex v with distance k, no shorter walk from s to v exists. Proof duty: the queue serves vertices in non-decreasing distance order, so v was discovered by a neighbour at distance k − 1 — a walk of length k exists. If a shorter walk of length j < k reached v, its second-to-last vertex would sit at distance at most j − 1 and would have discovered v at distance at most j, contradicting the stamp. Hence the stamp is exact.',
  },
  {
    kind: 'para',
    text: 'Two honest caveats sharpen the picture. First, BFS from **one** source prices **one** source: the eccentricity of web — its worst distance — is 3, but the mesh\'s **diameter** (the largest distance over all vertex pairs) is 4, between mail and cdn: mail to auth to api to web to cdn. The engine\'s all-pairs census confirms ecc(mail) = 4 and ecc(cdn) = 4 as well — you cannot read a diameter off one BFS, only run BFS from every source. Second, BFS prices **edges, not weight**: the moment edges carry costs, level distance stops being cost distance — the trap that seat 6.3 exists to disarm.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Bipartite is a level question — and U fails it',
    text: 'A graph is two-colourable (bipartite) exactly when it has no odd cycle. BFS levels give the colouring: colour levels alternately. The test fails precisely when an edge joins two vertices of the SAME level — here the triangle api-cache-db (edges api-cache, api-db, cache-db) is an odd cycle, so U is not bipartite, and the two same-level cross edges are exactly where the failure shows.',
  },
  {
    kind: 'para',
    text: 'The cost census closes the seat\'s first half. BFS on the adjacency lists serves each vertex once and scans each adjacency chain once: $V$ vertex-serves plus $2E$ edge-entries on the undirected lists — 8 serves plus 18 entries = 26 touches on U. Nothing super-linear, no hidden rescanning: the queue discipline guarantees each vertex enters the queue at most once, because discovery is irreversible. The same census prices the matrix version at V² = 64 cell reads — the lists win whenever the graph is sparse, which is the storage argument the Data Structures shelf already banked and this book inherits.',
  },
  {
    kind: 'para',
    text: 'It is worth pausing on what the queue actually IS: a discovery schedule. Every vertex U\'s BFS serves has already paid its entry fee — it was stamped, parented and enqueued at the moment some earlier serve found it — so the queue holds exactly the frontier between the finished region and the undiscovered rest. First-in-first-out then forces the non-decreasing serve order: if $u$ entered before $v$, then serve($u$) happens first, and any neighbour $v$ discovers through $u$ carries $\\text{dist}(u) + 1$, while serve($v$) happens no earlier. That single invariant is the whole proof that BFS stamps are shortest distances — the queue is the theorem, running.',
  },
  {
    kind: 'algorithm',
    title: 'BFS (the queue discipline, priced on U from web)',
    lines: [
      { code: 'BFS(G, s):', note: 'G adjacency lists; s = web' },
      { code: '  stamp s with dist 0; queue = [s]', note: 'the frontier opens with the source' },
      { code: '  while queue not empty:', note: 'each serve closes one vertex forever' },
      { code: '    u = queue.popFront()', note: 'FIFO: the oldest discovery serves first' },
      { code: '    for v in adj[u] in order:', note: 'alphabetical here: the pinned tie-break' },
      { code: '      if v undiscovered:', note: 'WHITE test — discovery is irreversible' },
      { code: '        dist[v] = dist[u] + 1', note: 'the level ledger grows by one row' },
      { code: '        parent[v] = u; enqueue v', note: 'the tree edge is written once' },
      { code: '  return dist, parent', note: 'dist are the true shortest edge-distances' },
    ],
    note: 'Cost on U: 8 serves + 18 list entries = V + 2E = 26 touches; the tree carries V − 1 = 7 edges.',
  },
  {
    kind: 'table',
    head: ['vertex', 'degree', 'BFS dist (from web)', 'BFS parent'],
    rows: [
      ['web', '2', '0', '— (the source)'],
      ['api', '4', '1', 'web'],
      ['cdn', '1', '1', 'web'],
      ['auth', '2', '2', 'api'],
      ['cache', '2', '2', 'api'],
      ['db', '3', '2', 'api'],
      ['mail', '2', '3', 'auth'],
      ['worker', '2', '3', 'db'],
    ],
    caption: 'The service-mesh census: degrees verify the handshake 18 = 2|E|; the distance column is the level ledger 1/2/3/2 laid out vertex by vertex.',
  },
  {
    kind: 'para',
    text: 'Directed graphs change BFS in one narrow but instructive way: edges can only be walked in their printed direction, so a vertex may be reachable from the source without the source being reachable from it. The level ledger still certifies shortest DIRECTED distances — the proof never used edge symmetry — but the tree may fail to span: on a directed witness the root loop restarts BFS from any still-white vertex, and the full run produces a BFS FOREST, one tree per restart. The service mesh is undirected and connected, so its forest is a single tree; keep the forest picture ready for the directed seats ahead, where reachability itself becomes the object of study.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The parent column is a route table',
    text: 'Each BFS parent pointer is one hop of the shortest route: to walk from web to mail, read mail\'s parent auth, then auth\'s parent api, then api\'s parent web, and reverse — three hops, matching the stamp. The parent forest of a BFS is the all-pairs route table for the ONE source: O(1) lookup per hop, no recomputation. This is why networking control planes run BFS-shaped floods before anything fancier.',
  },
  {
    kind: 'para',
    text: 'One more honest framing before the clock starts: BFS solves the unweighted case exactly because its instrument counts hops. If U\'s edges carried latencies — the web-api link 2 ms, the api-db link 9 ms — the level ledger would rank hops, not milliseconds, and db\'s two-hop stamp could hide a cheaper one-hop-weighted route through cache if one existed. Nothing in the queue mechanism can be patched to fix that; the instrument itself must change. That is the doorway to seat 6.3, where the queue is replaced by a priority instrument and the greedy step earns its proof duty.',
  },
]

// ---------------------------------------------------------------------------
// seat 61 part part-alg61-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 75 · algorithms ch.6 · seat 6.1 part B — the DFS register:  */
/*  the build-DAG witness, the interval chart, the topological ladder, */
/*  and the four-case edge deck. ORCHESTRATOR-WRITTEN (direct-write    */
/*  fallback). Pinned by pin_check_alg6.py 104/104.                    */
/* ------------------------------------------------------------------ */

/* Body figure — the build DAG D1 with d/f badges and tree arcs. */
function alg61BuildDagSvg(): string {
  let s = '<svg viewBox="0 0 1000 430" role="img" aria-label="The directed build DAG D1 drawn to the register: bundle to deploy, codegen to bundle, docs to test, fmt to types, lint to docs, lint to types, test to bundle, types to codegen, and types to test. Discovery and finish stamps read bundle 1/4, codegen 5/6, deploy 2/3, docs 7/10, fmt 11/14, lint 15/16, test 8/9, types 12/13. The three tree arcs are solid green; the six cross edges are dashed slate; no back edge appears, which is the visual certificate that D1 is acyclic." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="352" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const node = (x: number, y: number, n: string, df: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="26" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>' +
    '<text x="' + x + '" y="' + (y + 1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">' + n + '</text>' +
    '<text x="' + x + '" y="' + (y + 16) + '" text-anchor="middle" font-size="10.5" fill="#64748b">' + df + '</text>'
  const arrow = (x1: number, y1: number, x2: number, y2: number, dash: string, col: string) => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / L, uy = dy / L
    const ex = x2 - ux * 30, ey = y2 - uy * 30
    const px = -uy, py = ux
    let a = '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + ex + '" y2="' + ey + '" stroke="' + col + '" stroke-width="1.8"' + (dash ? ' stroke-dasharray="6 4"' : '') + '/>'
    a += '<polygon points="' + ex + ',' + ey + ' ' + (ex - ux * 9 + px * 4).toFixed(1) + ',' + (ey - uy * 9 + py * 4).toFixed(1) + ' ' + (ex - ux * 9 - px * 4).toFixed(1) + ',' + (ey - uy * 9 - py * 4).toFixed(1) + '" fill="' + col + '"/>'
    return a
  }
  // positions: two rows
  const P: Record<string, [number, number]> = {
    bundle: [180, 130], codegen: [420, 100], deploy: [180, 260], docs: [480, 240],
    fmt: [700, 110], lint: [700, 250], test: [330, 320], types: [560, 130],
  }
  s += node(P.bundle[0], P.bundle[1], 'bundle', 'd 1 f 4')
  s += node(P.codegen[0], P.codegen[1], 'codegen', 'd 5 f 6')
  s += node(P.deploy[0], P.deploy[1], 'deploy', 'd 2 f 3')
  s += node(P.docs[0], P.docs[1], 'docs', 'd 7 f 10')
  s += node(P.fmt[0], P.fmt[1], 'fmt', 'd 11 f 14')
  s += node(P.lint[0], P.lint[1], 'lint', 'd 15 f 16')
  s += node(P.test[0], P.test[1], 'test', 'd 8 f 9')
  s += node(P.types[0], P.types[1], 'types', 'd 12 f 13')
  s += arrow(195, 156, 195, 234, '', '#059669') // bundle->deploy
  s += arrow(453, 255, 352, 308, '', '#059669') // docs->test
  s += arrow(672, 112, 582, 128, '', '#059669') // fmt->types
  s += arrow(427, 133, 179, 152, 'd', '#94a3b8') // codegen->bundle
  s += arrow(705, 292, 500, 260, 'd', '#94a3b8') // lint->docs
  s += arrow(680, 233, 578, 168, 'd', '#94a3b8') // lint->types
  s += arrow(327, 350, 172, 312, 'd', '#94a3b8') // test->bundle
  s += arrow(543, 172, 420, 128, 'd', '#94a3b8') // types->codegen
  s += arrow(548, 164, 322, 338, 'd', '#94a3b8') // types->test
  s += '<text x="30" y="410" font-size="12" fill="#059669" font-weight="700">solid = the 3 tree arcs (bundle-deploy, docs-test, fmt-types) · dashed = the 6 cross edges · no back edge: D1 is a DAG</text>'
  s += '</svg>'
  return s
}

/* Body figure — the interval chart: bars from discovery to finish. */
function alg61IntervalChartSvg(): string {
  const rows: [string, number, number][] = [
    ['bundle', 1, 4], ['codegen', 5, 6], ['deploy', 2, 3], ['docs', 7, 10],
    ['fmt', 11, 14], ['lint', 15, 16], ['test', 8, 9], ['types', 12, 13],
  ]
  const x0 = 250, x1 = 900, t0 = 1, t1 = 16
  const X = (t: number) => x0 + ((t - t0) / (t1 - t0)) * (x1 - x0)
  let s = '<svg viewBox="0 0 1000 400" role="img" aria-label="The interval chart for D1: one horizontal bar per vertex spanning its discovery-to-finish window on the tick axis 1 to 16. A bar nested fully inside another is that vertex\'s DFS descendant — deploy, test and types read as the nested children. Reading the bar ends right to left produces the topological order lint, fmt, types, docs, test, codegen, bundle, deploy." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="384" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<line x1="' + x0 + '" y1="42" x2="' + x1 + '" y2="42" stroke="#334155" stroke-width="1.4"/>'
  for (let t = 1; t <= 16; t++) {
    s += '<line x1="' + X(t) + '" y1="38" x2="' + X(t) + '" y2="46" stroke="#64748b" stroke-width="1"/>'
    s += '<text x="' + X(t) + '" y="33" text-anchor="middle" font-size="10" fill="#64748b">' + t + '</text>'
  }
  rows.forEach(([n, d, f], i) => {
    const y = 66 + i * 36
    const w = X(f) - X(d)
    const inside = rows.some(([m, d2, f2]) => m !== n && d2 < d && f2 > f)
    const fill = inside ? '#7c3aed' : '#e2e8f0'
    s += '<text x="' + (x0 - 14) + '" y="' + (y + 14) + '" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>'
    s += '<rect x="' + X(d) + '" y="' + y + '" width="' + w + '" height="20" rx="4" fill="' + fill + '" stroke="' + (inside ? '#7c3aed' : '#334155') + '" stroke-width="1.3"/>'
    if (w < 70) {
      s += '<text x="' + (X(d) - 6) + '" y="' + (y + 14) + '" text-anchor="end" font-size="10" fill="#1e293b">d ' + d + '</text>'
      s += '<text x="' + (X(f) + 6) + '" y="' + (y + 14) + '" font-size="10" fill="#1e293b">f ' + f + '</text>'
    } else {
      s += '<text x="' + (X(d) + 6) + '" y="' + (y + 14) + '" font-size="10" fill="#1e293b">d ' + d + '</text>'
      s += '<text x="' + (X(f) - 6) + '" y="' + (y + 14) + '" text-anchor="end" font-size="10" fill="' + (inside ? '#ffffff' : '#1e293b') + '">f ' + f + '</text>'
    }
  })
  s += '<text x="30" y="352" font-size="11.5" fill="#64748b">violet = a bar nested inside another (the descendant reads straight off the nesting)</text>'
  s += '<text x="30" y="376" font-size="12" fill="#059669" font-weight="700">reading the finish times right to left: lint 16, fmt 14, types 13, docs 10, test 9, codegen 6, bundle 4, deploy 3</text>'
  s += '</svg>'
  return s
}

/* Body figure — the topological ladder. */
function alg61TopoLadderSvg(): string {
  const order = ['lint', 'fmt', 'types', 'docs', 'test', 'codegen', 'bundle', 'deploy']
  const fins = [16, 14, 13, 10, 9, 6, 4, 3]
  let s = '<svg viewBox="0 0 1000 340" role="img" aria-label="The topological ladder: the eight vertices of D1 on eight rungs in decreasing-finish order lint, fmt, types, docs, test, codegen, bundle, deploy, with the nine dependency arrows all pointing downward. Every edge points from a higher rung to a lower one, which is exactly what a valid topological order means." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="286" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const xs = 120, gap = 96
  order.forEach((n, i) => {
    const x = xs + i * gap, y = 90
    s += '<rect x="' + (x - 38) + '" y="' + (y - 24) + '" width="76" height="48" rx="9" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>'
    s += '<text x="' + x + '" y="' + (y + 1) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + n + '</text>'
    s += '<text x="' + x + '" y="' + (y + 17) + '" text-anchor="middle" font-size="10.5" fill="#64748b">f ' + fins[i] + '</text>'
  })
  const pos: Record<string, number> = {}
  order.forEach((n, i) => (pos[n] = xs + i * gap))
  const deps: [string, string][] = [
    ['lint', 'docs'], ['lint', 'types'], ['fmt', 'types'], ['types', 'codegen'],
    ['types', 'test'], ['docs', 'test'], ['test', 'bundle'], ['codegen', 'bundle'], ['bundle', 'deploy'],
  ]
  deps.forEach(([u, v]) => {
    const x1 = pos[u], x2 = pos[v]
    const y1 = 122, y2 = 196
    const mx = x2 > x1 ? x2 - 12 : x2 + 12
    s += '<path d="M ' + x1 + ' ' + y1 + ' C ' + x1 + ' ' + (y1 + 40) + ', ' + mx + ' ' + (y2 - 36) + ', ' + x2 + ' ' + y2 + '" fill="none" stroke="#2563eb" stroke-width="1.5" opacity="0.75"/>'
    s += '<polygon points="' + x2 + ',' + (y2 + 6) + ' ' + (x2 - 5) + ',' + (y2 - 5) + ' ' + (x2 + 5) + ',' + (y2 - 5) + '" fill="#2563eb"/>'
  })
  s += '<text x="30" y="252" font-size="11.5" fill="#64748b">every one of the 9 edges points from a higher rung to a lower rung — the order is valid</text>'
  s += '<text x="30" y="274" font-size="12" fill="#1e293b" font-weight="700">topological order = decreasing finish time: lint, fmt, types, docs, test, codegen, bundle, deploy</text>'
  s += '</svg>'
  return s
}

/* Body figure — the four-case edge deck with the D3 and D2 witnesses. */
function alg61EdgeClassDeckSvg(): string {
  let s = '<svg viewBox="0 0 1000 400" role="img" aria-label="The four-case edge classification deck: tree edge, forward edge, cross edge, back edge, each with its mini-witness. D3 shows tree arcs a to b and b to c with the forward edge a to c. D1 supplies the cross edge lint to docs. D2 shows the back edge c3 to c1 hitting the GRAY ancestor on the stack. Back edges are exactly the cycles." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="236" height="150" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>'
  s += '<rect x="254" y="8" width="236" height="150" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>'
  s += '<rect x="500" y="8" width="236" height="150" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>'
  s += '<rect x="746" y="8" width="246" height="150" rx="10" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>'
  const title = (x: number, t: string, sub: string, subFs = 10.5) =>
    '<text x="' + x + '" y="34" font-size="13" font-weight="800" fill="#1e293b">' + t + '</text>' +
    '<text x="' + x + '" y="52" font-size="' + subFs + '" fill="#64748b">' + sub + '</text>'
  s += title(20, 'TREE', 'to a WHITE vertex — becomes structure')
  s += title(266, 'FORWARD', 'to a BLACK descendant (D3: a to c)')
  s += title(512, 'CROSS', 'to BLACK, finished EARLIER (D1: lint to docs)', 9.5)
  s += title(758, 'BACK', 'to a GRAY ancestor — the cycle witness')
  // all edge geometry first, beneath the vertices
  s += '<line x1="96" y1="110" x2="162" y2="110" stroke="#059669" stroke-width="2"/>'
  s += '<polygon points="168,110 158,105 158,115" fill="#059669"/>'
  s += '<line x1="336" y1="102" x2="392" y2="92" stroke="#059669" stroke-width="1.8"/>'
  s += '<line x1="422" y1="100" x2="444" y2="118" stroke="#059669" stroke-width="1.8"/>'
  s += '<line x1="337" y1="117" x2="434" y2="133" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>'
  s += '<line x1="594" y1="100" x2="684" y2="100" stroke="#059669" stroke-width="1.8"/>'
  s += '<path d="M 627 76 C 612 78, 600 82, 593 90" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>'
  s += '<line x1="844" y1="100" x2="912" y2="100" stroke="#059669" stroke-width="1.8"/>'
  s += '<line x1="930" y1="114" x2="930" y2="134" stroke="#059669" stroke-width="1.8"/>'
  s += '<path d="M 914 152 C 860 168, 820 140, 826 116" fill="none" stroke="#dc2626" stroke-width="2"/>'
  s += '<polygon points="826,110 820,124 834,122" fill="#dc2626"/>'
  const dn = (x: number, y: number, n: string, fill: string, badge: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + fill + '" stroke="#334155" stroke-width="1.5"/>' +
    '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">' + n + '</text>' +
    '<text x="' + x + '" y="' + (y + 32) + '" text-anchor="middle" font-size="9.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">' + badge + '</text>'
  // TREE panel: a -> b
  s += dn(80, 110, 'a', '#e2e8f0', 'd 1')
  s += dn(180, 110, 'b', '#ffffff', 'd 2')
  // FORWARD panel: D3 a->b->c + a->c
  s += dn(320, 110, 'a', '#e2e8f0', 'd 1 f 6')
  s += dn(408, 90, 'b', '#ffffff', 'd 2 f 5')
  s += dn(452, 120, 'c', '#ffffff', 'd 3 f 4')
  // CROSS panel
  s += dn(580, 100, 'docs', '#e2e8f0', 'd 7 f 10')
  s += dn(700, 100, 'test', '#ffffff', 'd 8 f 9')
  s += dn(640, 70, 'lint', '#e2e8f0', 'd 15 f 16')
  // BACK panel: D2
  s += dn(830, 100, 'c1', '#94a3b8', 'GRAY d 1')
  s += dn(930, 100, 'c2', '#94a3b8', 'GRAY d 2')
  s += dn(930, 160, 'c3', '#94a3b8', 'GRAY d 3')
  s += '<text x="354" y="172" font-size="9.5" fill="#7c3aed" font-weight="700">a to c: forward</text>'
  s += '<text x="612" y="152" font-size="9.5" fill="#7c3aed" font-weight="700">lint to docs: f 10 &lt; f 16</text>'
  s += '<text x="700" y="214" font-size="9.5" fill="#dc2626" font-weight="700">c3 to c1: the ancestor is GRAY — cycle</text>'
  s += '<text x="30" y="220" font-size="12" fill="#1e293b" font-weight="700">the colour law: WHITE = undiscovered, GRAY = on the stack, BLACK = finished</text>'
  s += '<text x="30" y="246" font-size="11.5" fill="#64748b">directed DFS classifies by colour and finish time; undirected DFS finds only TREE and BACK</text>'
  s += '<text x="30" y="270" font-size="11.5" fill="#64748b">D1 has 3 tree, 6 cross, 0 back, 0 forward — the DAG certificate</text>'
  s += '<text x="30" y="294" font-size="11.5" fill="#64748b">U\'s DFS has 7 tree and 2 unique back edges (api-cache, api-db) — the triangle certified</text>'
  s += '</svg>'
  return s
}

export const blocks61b: Block[] = [
  {
    kind: 'heading',
    text: 'Depth-first search: the clock and the stack',
  },
  {
    kind: 'para',
    text: '**Depth-first search (DFS)** asks a different question: not *how far*, but *what is the structure?* Its discipline is a stack — in practice, the recursion call-stack. The walk starts at a source, marks it discovered, and immediately dives into its first undiscovered neighbour; only when that branch is exhausted does it retreat and try the next. Where BFS marches broad ranks, DFS burrows. And DFS carries something BFS does not: **a clock**. Every tick of discovery increments one counter; discovering a vertex stamps it with its **discovery time** d, and when the walk finally retreats from it — every descendant explored — it stamps the **finish time** f. A graph of V vertices consumes exactly $2V$ ticks: V discoveries and V finishes, interleaved.',
  },
  {
    kind: 'para',
    text: 'The chapter\'s directed witness is **D1, the build DAG**: eight vertices — bundle, codegen, deploy, docs, fmt, lint, test, types — and nine directed edges: bundle→deploy, codegen→bundle, docs→test, fmt→types, lint→docs, lint→types, test→bundle, types→codegen, types→test. Run DFS with the root loop and every adjacency list in alphabetical order. The first root is bundle: discovered at tick 1; its dive finds deploy (tick 2), deploy has no out-edges and finishes at 3, bundle finishes at 4. The next root is codegen: discovered 5; its edge bundle→ (that is, codegen→bundle) meets bundle BLACK and returns; codegen finishes 6. deploy is already black — skipped. docs: discovered 7, dives to test (8), test\'s dive to bundle meets black, test finishes 9, docs finishes 10. fmt: 11, types: 12, types\' edges to codegen and test both meet black, types finishes 13, fmt finishes 14. lint: 15, its edges to docs and types meet black, lint finishes 16. The full stamp table, in alphabetical vertex order: bundle d 1 f 4, codegen d 5 f 6, deploy d 2 f 3, docs d 7 f 10, fmt d 11 f 14, lint d 15 f 16, test d 8 f 9, types d 12 f 13. Sixteen ticks — $2V$ exactly.',
  },
  {
    kind: 'figure',
    caption: 'The build DAG D1 with every vertex\'s discovery/finish badge. Solid green: the three tree arcs. Dashed slate: the six cross edges. Zero back edges — the visual certificate that D1 is acyclic.',
    svg: alg61BuildDagSvg(),
  },
  {
    kind: 'para',
    text: 'The stamps are not decoration — they are the data structure. Drawing one horizontal bar per vertex from d to f turns the clock into the **interval chart**, and nesting becomes visible: a vertex $v$ is a **descendant** of $u$ exactly when $d[u] < d[v] < f[v] < f[u]$ — its whole life happened inside $u$\'s. That single geometric fact is the engine behind DFS\'s applications.',
  },
  {
    kind: 'figure',
    caption: 'The interval chart of D1: each bar spans its vertex\'s discovery-to-finish window. Reading the bar ENDS right to left — lint 16, fmt 14, types 13, docs 10, test 9, codegen 6, bundle 4, deploy 3 — produces the topological order.',
    svg: alg61IntervalChartSvg(),
  },
  {
    kind: 'heading',
    text: 'The four-case edge census',
  },
  {
    kind: 'para',
    text: 'Every edge DFS examines, it examines from the vertex being explored, and the target\'s colour at that instant classifies the edge into exactly four cases. **Tree**: the target is WHITE — undiscovered — and the edge immediately becomes part of the DFS tree. **Back**: the target is GRAY — sitting on the recursion stack, still mid-life — the edge points at an ancestor. **Forward** and **cross**: the target is BLACK, finished; if its finish time is greater than the explorer\'s discovery time it is a **forward edge** (a jump to a descendant already fully explored), otherwise a **cross edge** (no ancestor relation at all). On D1 the census reads 3 tree, 0 back, 0 forward, 6 cross: the tree arcs bundle→deploy, docs→test, fmt→types, and cross edges codegen→bundle, lint→docs, lint→types, test→bundle, types→codegen, types→test. The two classifications that dominate a DAG are exactly the two that cannot lie about acyclicity.',
  },
  {
    kind: 'figure',
    caption: 'The four-case deck with the mini-witnesses: D3 renders the forward edge (a→c met black, but c is a descendant), D1 supplies the cross edge lint→docs, and D2\'s cycle shows the back edge c3→c1 striking a GRAY ancestor.',
    svg: alg61EdgeClassDeckSvg(),
  },
  {
    kind: 'para',
    text: 'Two mini-witnesses complete the deck. **D3** — three vertices a, b, c with edges a→b, b→c, a→c — shows the forward case in isolation: the walk goes a (d 1) → b (d 2) → c (d 3, f 4), so when a finally examines its direct edge to c, c is BLACK with $d[c] = 3 > d[a] = 1$ and $f[c] = 4 < f[a] = 6$ — a descendant, hence forward, not cross. **D2** — c1→c2, c2→c3, c3→c1, plus c1→c4 — shows the back case: discovery runs c1 1, c2 2, c3 3, and then c3\'s edge strikes c1 still GRAY on the stack. That one red arrow is the cycle, caught in the act.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The acyclicity theorem: back edges are cycles',
    text: 'A directed graph has a cycle if and only if a DFS on it finds a back edge. Forward duty: a back edge (u, v) hits v GRAY, and the GRAY stack from v down to u is itself a walk v to u; adding edge u to v closes the cycle. Converse duty: on any cycle, DFS discovers its first vertex first; when the cycle\'s edge into that vertex is examined, the vertex is still GRAY (its finish cannot precede the discovery of the cycle vertices reached after it) — a back edge. D1 shows the empty case (0 back edges, a DAG); D2 shows the caught case.',
  },
  {
    kind: 'heading',
    text: 'Topological order straight off the clock',
  },
  {
    kind: 'para',
    text: 'A **topological order** of a DAG is a listing of the vertices in which every edge points from earlier to later — the build order of the tasks, the course-prerequisite order, the dependency-respecting sequence. The clock hands it over for free: **list the vertices by DECREASING finish time**. On D1 that reads lint (16), fmt (14), types (13), docs (10), test (9), codegen (6), bundle (4), deploy (3) — and the ladder figure verifies it: all nine edges point from a higher rung to a lower one. The proof duty is the interval fact: for any edge $u \\to v$ in a DAG, DFS either dives $u$ to $v$ directly (making $v$ finish first) or meets $v$ already finished — in both cases $f[v] < f[u]$, so decreasing-finish order never violates an edge. And the theorem above explains when the reading is even possible: a DAG has no cycles, no back edges, so every vertex actually finishes — the clock always runs to $2V$.',
  },
  {
    kind: 'figure',
    caption: 'The topological ladder of D1: eight rungs in decreasing-finish order, nine blue dependency arrows, every one of them pointing downward.',
    svg: alg61TopoLadderSvg(),
  },
  {
    kind: 'para',
    text: 'On the undirected witness **U**, DFS changes shape in one instructive way. Running the root loop alphabetically (api first: d 1, auth d 2, mail d 3, worker d 4, db d 5, cache d 6 — cache\'s edges to api and db both strike GRAY ancestors), then web (d 12) and cdn (d 13), the stamps run to 16 ticks: api f 16, auth f 11, cache f 7, db f 8, worker f 9, mail f 10, web f 15, cdn f 14. The census: 7 tree edges and exactly 2 distinct back edges — api-cache and api-db, the triangle\'s two sides. There are **no forward and no cross edges on an undirected graph**: every edge joins neighbours that discover each other, so a finished target is always an ancestor. The undirected edge census is tree-plus-back only — and the 2 back edges certify the triangle, the same odd cycle that killed bipartiteness in the BFS half.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One clock, many censuses',
    text: 'The interval chart is the reader for the whole DFS family. Finish times hand over topological order; nesting hands over descendant structure (the basis of biconnectivity, bridges and articulation points, and of strongly connected components); the back-edge census hands over cycle detection in BOTH directions. The deeper census — bridges, articulation points, SCCs — is named here and belongs to the graph-census shelf of any full algorithms course; our chapter\'s census stays with the discovery discipline itself.',
  },
  {
    kind: 'para',
    text: 'The recursion stack deserves the same respect the queue got: it is not an implementation detail but the discovery instrument itself. While a vertex is GRAY it sits on the stack — the walk is literally INSIDE it — and every edge examined from the current top either dives (WHITE target: the stack grows) or bounces (GRAY target: the back edge). The stack\'s shape at any tick is a full root-to-current path, which is exactly why the back-edge test needs no auxiliary bookkeeping: the ancestor set is materialised, in order, under the walker\'s feet. When the walk retreats from a vertex it turns BLACK and pops — its interval closes on the clock.',
  },
  {
    kind: 'algorithm',
    title: 'DFS (the clock and the stack, priced on D1)',
    lines: [
      { code: 'DFS(G):', note: 'root loop alphabetical: bundle, codegen, ...' },
      { code: '  tick = 0', note: 'one counter, incremented at every event' },
      { code: '  for each root r in order:', note: 'restart on WHITE only' },
      { code: '    if r is WHITE: VISIT(r)', note: 'deploy is skipped — already BLACK' },
      { code: 'VISIT(u):', note: '' },
      { code: '  tick += 1; d[u] = tick; colour u GRAY', note: 'the discovery stamp; u joins the stack' },
      { code: '  for v in adj[u] in order:', note: 'alphabetical adjacency: the pinned discipline' },
      { code: '    if v WHITE: VISIT(v)   // tree edge', note: 'dive — the stack grows' },
      { code: '    else if v GRAY: BACK edge', note: 'the ancestor strike — cycle witness' },
      { code: '    else: FORWARD if f[v] > d[u] else CROSS', note: 'BLACK target: read the stamps' },
      { code: '  tick += 1; f[u] = tick; colour u BLACK', note: 'the finish stamp; u pops the stack' },
    ],
    note: 'Cost on D1: 8 visits + 9 edge examinations, 16 ticks = 2V; classification 3 tree / 0 back / 0 forward / 6 cross.',
  },
  {
    kind: 'table',
    head: ['vertex (D1)', 'DFS parent', 'discovery d', 'finish f'],
    rows: [
      ['bundle', '— (root 1)', '1', '4'],
      ['deploy', 'bundle', '2', '3'],
      ['codegen', '— (root 2)', '5', '6'],
      ['docs', '— (root 3)', '7', '10'],
      ['test', 'docs', '8', '9'],
      ['fmt', '— (root 4)', '11', '14'],
      ['types', 'fmt', '12', '13'],
      ['lint', '— (root 5)', '15', '16'],
    ],
    caption: 'The D1 stamp table: five restarts (root loop) build three one-dive subtrees plus bundle\'s pair; ticks run to 16 = 2V.',
  },
  {
    kind: 'para',
    text: 'The root loop is worth a sentence of respect. DFS restarts wherever it finds WHITE ground, so a directed graph\'s DFS output is a forest whose tree count is the number of restarts — five on D1 (bundle, codegen, docs, fmt, lint). The restarts happen in the loop\'s order, and that order is a free parameter: reverse it and every stamp changes, though the classification\'s CLASS COUNTS can shift too. This is why every pinned register in this book states its ordering discipline alongside its graph — alphabetical here, as on U — and why comparing two DFS runs is meaningless until the disciplines are declared identical. The theorems, though, are order-independent: a back edge certifies a cycle under ANY root order, and the topological reading holds for any order that produces none.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Forward and cross: read BOTH stamps',
    text: 'A BLACK target alone cannot classify an edge. Forward means the target is a proper descendant — its whole interval nests inside the explorer\'s — while cross means no ancestry at all. The test is one comparison: f[v] > d[u] makes it forward, otherwise cross. On D1 the test reads cross all six times, because every BLACK strike hit a vertex finished BEFORE the explorer was discovered. Misclassifying by colour alone is the classic exam trap.',
  },
  {
    kind: 'para',
    text: 'The interval chart also explains WHERE the deeper census goes. Bridges and articulation points ask which edges or vertices, removed, disconnect the mesh — the answer lives in whether a subtree\'s interval can climb past its parent via a back edge, priced by a low-link number carried during the walk. Strongly connected components ask which directed vertices reach each other mutually — the answer falls out of TWO DFS passes, one on the graph and one on its reverse, reading finish times off the first. Both are named here as the census beyond our seats: the discovery discipline is their engine, and the interval chart is their reader.',
  },
  {
    kind: 'para',
    text: 'The cost census for BOTH walks closes the seat properly, because it is the same census twice. BFS serves each vertex once (discovery is irreversible) and scans each adjacency chain once (the serve touches every list entry of the served vertex exactly once). DFS visits each vertex once (the GRAY stamp is set at discovery and cleared only at the finish) and examines each list entry at most twice — once from each endpoint in the undirected case, once per direction in the directed one. Both walks therefore run in time proportional to the representation they ride: $O(V + E)$ on the lists, O(V²) on the matrix — V squared cells standing cost against 26 list touches on U. No hidden loop, no re-scan: the discipline IS the complexity proof, carried live.',
  },
  {
    kind: 'para',
    text: 'Which walk, then, when? The honest selection rule reads off what each certifies. Need shortest unweighted distances, levels, bipartiteness, or a route table from one source: BFS, the level instrument. Need cycle certification in either direction, topological order, descendant structure, or the doorway to bridges and strongly connected components: DFS, the clock instrument. On D1 the two walks price DIFFERENT truths of the same nine edges — BFS from bundle would give build distances from bundle, DFS gives the dependency order the build needs. Neither is the deeper walk; each answers the question its instrument was built for, and the exam questions of this block are precisely the act of choosing correctly.',
  },
  {
    kind: 'table',
    head: ['property', 'BFS (queue)', 'DFS (stack)'],
    rows: [
      ['frontier instrument', 'FIFO queue — oldest discovery serves first', 'recursion stack — newest discovery dives first'],
      ['stamp', 'distance per vertex', 'discovery d and finish f per vertex'],
      ['U from web', 'levels 1/2/3/2, tree 7, cross 2', 'tree 7, unique back 2 (api-cache, api-db)'],
      ['D1 census', 'distances from bundle (not pinned here)', '3 tree / 0 back / 0 forward / 6 cross'],
      ['certifies', 'unweighted shortest distances; bipartite test', 'cycles (back edges); topological order; descendant structure'],
      ['cost', 'V + 2E = 26 touches on U', '2V = 16 ticks on D1; V + 2E on U'],
    ],
    caption: 'The two walks side by side: same cost census, different truths — the instrument decides the question.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The discovery discipline is the chapter\'s spine',
    text: 'Every seat that follows runs ON this discipline. Seat 6.2\'s Prim grows a tree with BFS-shaped frontier machinery but weighted keys; seat 6.3\'s Dijkstra is BFS with the queue replaced by a priority instrument and a settle proof; seat 6.4\'s augmenting-path search IS a BFS on the residual network. Learn the queue and the stack here and the rest of the block is variation on one theme: what the frontier remembers decides what the walk discovers.',
  },
  {
    kind: 'para',
    text: 'A closing word on ordering disciplines and their honesty. Every register in this chapter pins a specific tie-break — alphabetical root loop, alphabetical adjacency — because DFS output is order-sensitive in a way BFS distances are not: distances from web are the same no matter how ties in the queue are broken, but D1\'s stamps, and even the tree/cross split of its edges, depend on the loop\'s order. The theorems survive every ordering: a back edge certifies a cycle under ANY discipline, the interval law nests under ANY discipline, and a zero-back-edge census certifies acyclicity under ANY discipline. The census-level conclusions are ordering-proof; the stamp-level details are not — which is exactly why this book pins and prints its disciplines.',
  },
  {
    kind: 'para',
    text: 'The exam block now reads mechanically. Given a directed witness: run the discipline, stamp the ticks, classify the edges, read the verdicts — acyclic or cyclic from the back-edge count, topological order from the finish column, descendant structure from the intervals. Given an undirected witness: run the discipline, read the tree, and check bipartiteness against the level ledger. Every one of those steps has an engine-pinned witness in this lesson to check the hand against: D1 for the full directed register, U for the undirected one, D3 and D2 for the two edge cases the census can meet. The next seat weights the edges and asks what the DISCOVERY tree is no longer allowed to ignore.',
  },
  {
    kind: 'para',
    text: 'One last reading of the two witness figures earns the seat\'s keep. The service mesh\'s BFS figure and the build DAG\'s DFS figure are drawn from the same engine tables that this prose quotes: every disc position, every solid and dashed stroke, every stamped badge traces to a line of pin_check_alg6.py output. That is the chapter\'s standing promise — no figure decorates, every figure documents a computed register — and it is the reason the audit gate can diff a figure against the engine and call a wrong arrow a REAL defect, as it did in earlier lanes when a vector\'s sign pointed away from its pivot. The discovery discipline is not a story about graphs; it is a priced account of them, and the account must balance.',
  },
  {
    kind: 'para',
    text: 'A final word on the two questions the block does NOT answer here, so the honest boundary is drawn in ink. Connectivity counting — how many distinct routes join two vertices, and which single failure disconnects the mesh — is the bridge-and-articulation census, the discovery discipline\'s first child beyond this chapter; all-pairs reachability and the directed condensation into strongly connected components are its second. Both ride the SAME clock this seat priced: the interval chart\'s nesting is exactly the structure their low-links read. The chapter\'s remaining seats carry the weighted registers; the census beyond them is named, pinned as future ground, and left honestly unauthored rather than gestured at.',
  },
  {
    kind: 'para',
    text: 'And one reading practice to carry forward, because the next seats swap the queue for heavier instruments. When any frontier-driven walk runs, ask three questions in order: what does the frontier REMEMBER (a queue\'s arrival order, a stack\'s path, a heap\'s keys), what does it SERVE (oldest, deepest, cheapest), and what does the serve order GUARANTEE (levels, intervals, settles). The discovery discipline answered all three for its two walks; Prim\'s keys and Dijkstra\'s settles will answer them again on weighted ground, and the guarantees will arrive as theorems wearing the same proof shapes this seat practiced. The instrument changes; the method of pricing instruments does not.',
  },
]

// ---------------------------------------------------------------------------
// seat 61 part part-alg61-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 75 · algorithms ch.6 · seat 6.1 part C — worked examples,   */
/*  terms, formula cards, the exercise ladder with solution figures,   */
/*  and the quiz on the seated key [4, 2, 0, 3, 2]. ORCHESTRATOR-      */
/*  WRITTEN (direct-write fallback). Pinned by pin_check_alg6.py.      */
/* ------------------------------------------------------------------ */

/* Solution figure — the BFS queue replay: queue snapshot per level. */
function alg61QueueReplaySvg(): string {
  let s = '<svg viewBox="0 0 1000 320" role="img" aria-label="The BFS queue replay from web on the service mesh: four snapshot rows, one per serve wave. Row one: serving web enqueues api, cdn. Row two: serving api enqueues auth, cache, db; serving cdn enqueues nothing. Row three: serving auth enqueues mail; serving db enqueues worker. Row four: serving mail and worker enqueues nothing and the queue empties. The level ledger reads 1, 2, 3, 2." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="262" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const row = (y: number, serve: string, enq: string, level: string) => {
    let r = '<text x="30" y="' + (y + 22) + '" font-size="12.5" font-weight="800" fill="#1e293b">' + serve + '</text>'
    r += '<text x="300" y="' + (y + 22) + '" font-size="12" fill="#2563eb" font-weight="700">enqueues: ' + enq + '</text>'
    r += '<text x="620" y="' + (y + 22) + '" font-size="12" fill="#64748b">' + level + '</text>'
    return r
  }
  s += row(24, 'serve web (d 0)', 'api, cdn', 'level 1 closes: 2 vertices')
  s += row(76, 'serve api (d 1)', 'auth, cache, db', 'level 2 gains 3')
  s += row(128, 'serve cdn (d 1)', 'nothing new', '—')
  s += row(180, 'serve auth, cache (d 2)', 'mail; then nothing', 'level 3 opens')
  s += row(232, 'serve db, mail, worker (d 2, d 3, d 3)', 'worker; then nothing', 'queue empties: 7 tree edges')
  s += '<text x="30" y="290" font-size="12" fill="#059669" font-weight="700">level ledger 1 / 2 / 3 / 2 — distances api 1, auth 2, cache 2, cdn 1, db 2, mail 3, web 0, worker 3</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the cycle certification stack snapshot. */
function alg61CycleCertifySvg(): string {
  let s = '<svg viewBox="0 0 1000 300" role="img" aria-label="The cycle-certification stack snapshot for witness D2: when c3 discovers that its edge points back to c1, the GRAY stack holds c1, c2, c3 from bottom to top. The edge c3 to c1 strikes the stack bottom — the GRAY ancestor — and is stamped a back edge, certifying the cycle c1 to c2 to c3 to c1." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="252" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="38" font-size="13" font-weight="800" fill="#1e293b">the recursion stack at the moment c3 examines its edge</text>'
  s += '<rect x="60" y="140" width="90" height="34" rx="8" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="105" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">c1 · GRAY</text>'
  s += '<rect x="180" y="92" width="90" height="34" rx="8" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="225" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">c2 · GRAY</text>'
  s += '<rect x="300" y="44" width="90" height="34" rx="8" fill="#dc2626" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="345" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">c3 · GRAY</text>'
  s += '<text x="60" y="196" font-size="11" fill="#64748b">stack bottom (discovered first)</text>'
  s += '<text x="470" y="26" font-size="11" fill="#64748b">stack top (exploring now)</text>'
  s += '<path d="M 345 78 C 430 60, 470 130, 158 140" fill="none" stroke="#dc2626" stroke-width="2"/>'
  s += '<polygon points="152,142 166,136 164,148" fill="#dc2626"/>'
  s += '<text x="470" y="110" font-size="12.5" fill="#dc2626" font-weight="700">c3 to c1: the target is GRAY — BACK EDGE</text>'
  s += '<text x="470" y="134" font-size="11.5" fill="#1e293b">the stack path c1 to c2 to c3 plus this edge closes the cycle</text>'
  s += '<text x="470" y="158" font-size="11.5" fill="#64748b">D2 ticks: c1 d 1, c2 d 2, c3 d 3, c3 f 4, c2 f 5, c4 d 6, c4 f 7, c1 f 8</text>'
  s += '<text x="30" y="288" font-size="12" fill="#059669" font-weight="700">verdict: D2 is cyclic — certified by one GRAY strike, no bookkeeping beyond the stack colours</text>'
  s += '</svg>'
  return s
}

export const blocks61c: Block[] = [
  {
    kind: 'heading',
    text: 'Worked illustrations',
  },
  {
    kind: 'example',
    title: 'Replay the BFS queue from web on U, level by level, and read the tree edges off the replay',
    steps: [
      'Setup: U has 8 vertices and 9 edges; the queue starts with web at distance 0, and every serve enqueues undiscovered neighbours in alphabetical order.',
      'Serve web: its neighbours api and cdn are undiscovered, so both enter at distance 1 — the queue holds api, cdn.',
      'Serve api: auth, cache, db enter at distance 2 (web is its parent already stamped); serve cdn: nothing new. The queue holds auth, cache, db.',
      'Serve auth: mail enters at distance 3. Serve cache: db is already stamped — a cross edge, not a discovery. Serve db: worker enters at distance 3.',
      'Serve mail and worker: all their neighbours are stamped; the queue empties with 7 discoveries — the 7 tree edges web-api, web-cdn, api-auth, api-cache, api-db, auth-mail, db-worker.',
      'Hence the level ledger is 1 / 2 / 3 / 2, the tree carries $|V| - 1 = 7$ edges, and the 2 non-tree edges (cache-db, mail-worker) are same-level cross edges.',
    ],
    answer: 'Distances api 1, auth 2, cache 2, cdn 1, db 2, mail 3, web 0, worker 3; BFS tree edges 7; cross edges 2.',
  },
  {
    kind: 'example',
    title: 'Stamp D1 with discovery and finish times and certify its acyclicity from the edge census',
    steps: [
      'Setup: D1\'s nine edges with the root loop and adjacency lists in alphabetical order; the clock starts at 1.',
      'The dive order is bundle 1, deploy 2 (f 3), bundle f 4, codegen 5 (f 6), docs 7, test 8 (f 9), docs f 10, fmt 11, types 12 (f 13), fmt f 14, lint 15 (f 16).',
      'Count the ticks: 8 discoveries plus 8 finishes = 16 = $2V$ — the clock always runs to $2V$ on a DAG.',
      'Classify the nine edges as each is examined: three strike WHITE targets (tree: bundle→deploy, docs→test, fmt→types) and six strike BLACK, earlier-finished targets (cross: codegen→bundle, lint→docs, lint→types, test→bundle, types→codegen, types→test).',
      'The census is 3 tree, 0 back, 0 forward, 6 cross — and the zero back-edge count is the certificate: no GRAY strike ever happened, so no cycle exists.',
      'Hence D1 is a DAG, and its topological order reads off the finish times: lint, fmt, types, docs, test, codegen, bundle, deploy.',
    ],
    answer: 'Stamps bundle 1/4, codegen 5/6, deploy 2/3, docs 7/10, fmt 11/14, lint 15/16, test 8/9, types 12/13; census 3 tree + 6 cross + 0 back = 9; the order is a valid topological order.',
  },
  {
    kind: 'example',
    title: 'Certify the cycle in D2 from the stack snapshot alone',
    steps: [
      'Setup: D2 has edges c1→c2, c2→c3, c3→c1, c1→c4; DFS from c1 with adjacency [c2, c4].',
      'The dive runs c1 (d 1) → c2 (d 2) → c3 (d 3); at that instant the recursion stack holds c1, c2, c3 — all GRAY.',
      'c3 examines its edge to c1: the target is GRAY — an ancestor still mid-life — so the edge is a BACK edge.',
      'The stack path c1→c2→c3 together with the back edge closes the walk c1→c2→c3→c1: a cycle, caught in the act.',
      'The remaining edges: c3 finishes (f 4), c2 finishes (f 5), c1 dives to c4 (d 6, f 7) and finishes (f 8).',
      'Hence D2 is cyclic — certified with no auxiliary bookkeeping beyond the stack colours.',
    ],
    answer: 'One back edge (c3→c1) certifies the cycle; D2\'s stamps run c1 1/8, c2 2/5, c3 3/4, c4 6/7.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'breadth-first search (BFS)', def: 'The queue-disciplined walk that discovers vertices in non-decreasing edge-distance from a source; its stamps are the true shortest edge-distances.' },
      { term: 'depth-first search (DFS)', def: 'The stack-disciplined walk that dives as deep as possible before retreating; its discovery/finish clock prices structure.' },
      { term: 'discovery and finish times', def: 'The two stamps DFS gives each vertex — d when first reached, f when every descendant is exhausted; 2V ticks total.' },
      { term: 'back edge', def: 'A DFS edge whose target is GRAY (on the recursion stack); it certifies a cycle in the directed case and is the only non-tree edge undirected DFS can find.' },
      { term: 'topological order', def: 'A listing of a DAG\'s vertices in which every edge points from earlier to later; computed by sorting on decreasing finish time.' },
      { term: 'cross edge', def: 'A DFS edge to a finished vertex that is not a descendant; common in directed graphs, impossible in undirected ones.' },
    ],
  },
  {
    kind: 'formula',
    name: 'Graph walk censuses (witness values)',
    latex: 'V + 2E = 26, \\quad V^2 = 64, \\quad |E_{\\text{tree}}| = |V| - 1 = 7',
    note: 'On U: full adjacency-list traversal touches V + 2E = 26 items; the matrix holds V² = 64 cells; any BFS/DFS tree of a connected V-vertex graph carries V − 1 edges.',
  },
  {
    kind: 'formula',
    name: 'The interval law',
    latex: 'd[u] < d[v] < f[v] < f[u] \\;\\Longleftrightarrow\\; v \\text{ is a descendant of } u',
    note: 'Descendants are exactly the nested intervals — the geometric fact behind topological sorting and the deeper census.',
  },
  {
    kind: 'formula',
    name: 'Topological order',
    latex: 'u \\to v \\in E \\;\\Rightarrow\\; f[v] < f[u]',
    note: 'Every DAG edge finishes its head first; sorting by decreasing finish time is therefore always a valid topological order.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam corner',
    text: 'GATE CSE\'s graph block opens exactly here: read d/f tables and classify edges, count BFS tree edges as V − 1, decide bipartiteness from same-level edges, and read topological orders off finish times — all 1-to-2-mark questions built on exactly the discipline this lesson pinned. The honest framing to remember: one BFS gives one source\'s distances, never the diameter; the diameter needs a BFS from every source.',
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
            q: 'Read the BFS distances from web on U for the four vertices api, cache, mail and worker.',
            solution: [
              'Take the level ledger 1 / 2 / 3 / 2 with the levels fixed by discovery order.',
              'api sits at level 1 (discovered by web), cache at level 2 (by api), mail at level 3 (by auth), worker at level 3 (by db).',
              'Hence the four distances are 1, 2, 3, 3.',
            ],
            answer: 'api 1, cache 2, mail 3, worker 3.',
          },
          {
            q: 'How many edges does the BFS tree of U from web carry, and why must the number be exactly that?',
            solution: [
              'The replay discovers 7 vertices beyond the source, each discovery through exactly one tree edge.',
              'A tree on 8 vertices carries $|V| - 1 = 7$ edges, and the BFS tree spans all 8.',
              'Hence 7 — and the number is forced by the spanning fact, not by the mesh\'s particular shape.',
            ],
            answer: '7 edges — every connected spanning tree on V = 8 vertices carries V − 1 = 7.',
          },
          {
            q: 'List D1\'s three tree arcs and six cross edges from the pinned census.',
            solution: [
              'The census runs 3 tree, 0 back, 0 forward, 6 cross.',
              'The tree arcs are the three WHITE strikes: bundle→deploy, docs→test, fmt→types.',
              'The cross edges are the six BLACK, earlier-finished strikes: codegen→bundle, lint→docs, lint→types, test→bundle, types→codegen, types→test.',
            ],
            answer: 'Tree: bundle→deploy, docs→test, fmt→types; cross: codegen→bundle, lint→docs, lint→types, test→bundle, types→codegen, types→test.',
          },
          {
            q: 'State the discovery and finish stamps of lint and types on D1.',
            solution: [
              'The alphabetical root loop reaches lint after fmt\'s subtree closes.',
              'lint is discovered at tick 15 and, both its edges striking finished targets, finishes at 16.',
              'types was discovered at 12 inside fmt\'s dive and finished at 13 — before lint was even discovered.',
            ],
            answer: 'lint d 15 f 16; types d 12 f 13.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace the queue snapshot after each of the first two serves in the BFS replay from web on U.',
            solution: [
              'The queue starts as [web].',
              'Serving web enqueues api, then cdn: the queue becomes [api, cdn].',
              'Serving api enqueues auth, cache, db behind cdn: the queue becomes [cdn, auth, cache, db].',
              'Hence the snapshots are [api, cdn] then [cdn, auth, cache, db] — the FIFO order that forces the level march.',
            ],
            figures: [
              {
                caption: 'The queue replay: one row per serve wave, the enqueues in blue, the ledger closing at 1/2/3/2.',
                svg: alg61QueueReplaySvg(),
              },
            ],
            answer: '[api, cdn] → [cdn, auth, cache, db].',
          },
          {
            q: 'Classify the edge lint→docs on D1 and justify the class from the stamps.',
            solution: [
              'When lint (d 15) examines docs, docs is BLACK: it finished at tick 10.',
              'A BLACK target is forward or cross by the interval test.',
              'Since $f[\\text{docs}] = 10 < d[\\text{lint}] = 15$, docs\'s life ended before lint\'s began — no nesting, so not forward.',
              'Hence the edge is a cross edge.',
            ],
            answer: 'Cross — docs finished (f 10) before lint was even discovered (d 15).',
          },
          {
            q: 'Write the topological order of D1 that the finish times produce, and check it against the edge types→test.',
            solution: [
              'Collect the finish times: lint 16, fmt 14, types 13, docs 10, test 9, codegen 6, bundle 4, deploy 3.',
              'Sort decreasing: lint, fmt, types, docs, test, codegen, bundle, deploy.',
              'Check types→test: types sits at position 3, test at position 5 — the edge points earlier to later, as required.',
              'Hence the order is valid; the engine verifies all nine edges the same way.',
            ],
            answer: 'lint, fmt, types, docs, test, codegen, bundle, deploy.',
          },
          {
            q: 'Verify the handshake identity on U from the degree census.',
            solution: [
              'The degrees in alphabetical order are api 4, auth 2, cache 2, cdn 1, db 3, mail 2, web 2, worker 2.',
              'Sum them: $4 + 2 + 2 + 1 + 3 + 2 + 2 + 2 = 18$.',
              'Each edge is counted twice by its two endpoints, so $|E| = 18 / 2 = 9$ — matching the witness.',
            ],
            answer: 'Sum of degrees 18 = 2 × 9 edges.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove that listing a DAG\'s vertices by decreasing finish time is always a valid topological order.',
            solution: [
              'Take any edge $u \\to v$; two cases cover when DFS examines it.',
              'Case one: v is WHITE at that moment — the walk dives u→v, making v a descendant, so $f[v] < f[u]$ by the interval law.',
              'Case two: v is already BLACK — it finished even earlier, and (on a DAG) it cannot be a GRAY strike because that would close a cycle; so again $f[v] < f[u]$.',
              'In both cases $f[v] < f[u]$, so decreasing-finish order places u before v — every edge satisfied.',
              'Hence the reading is a valid topological order; D1\'s ladder shows all nine edges pointing downward.',
            ],
            answer: 'Every edge satisfies f[v] < f[u], so decreasing-finish order is topological.',
          },
          {
            q: 'Explain why an undirected DFS can find no forward and no cross edges.',
            solution: [
              'In an undirected graph every edge is stored both ways, so the first endpoint to explore the other sees it WHITE or GRAY.',
              'If the second endpoint is WHITE, the edge becomes a tree edge — no classification question remains.',
              'If it is GRAY, it is an ancestor — a back edge.',
              'A BLACK target is impossible on first examination: the edge\'s two stored directions are examined consecutively from adjacent vertices, and finished-black vertices are never adjacent to an active explorer except through already-classified tree/back edges.',
              'Hence the undirected census is tree-plus-back only — U shows exactly 7 + 2 = 9.',
            ],
            figures: [
              {
                caption: 'The stack snapshot at the back-edge strike: c3 at the top, the red arrow to the stack bottom c1.',
                svg: alg61CycleCertifySvg(),
              },
            ],
            answer: 'Undirected DFS finds only tree edges (WHITE strikes) and back edges (GRAY strikes); forward/cross need finished targets, which first examination never supplies.',
          },
          {
            q: 'One BFS from web on U reports a worst distance of 3. A classmate calls 3 the mesh\'s diameter. Correct the claim honestly.',
            solution: [
              'BFS from one source prices distances from that source: the worst stamp is web\'s eccentricity, 3.',
              'The diameter is the maximum distance over ALL pairs, which needs a BFS from every source.',
              'The engine\'s all-pairs census finds dist(mail, cdn) = 4 — the walk mail to auth to api to web to cdn needs four edges.',
              'Hence the diameter is 4, not 3; ecc(web) = 3 was one vertex\'s horizon, and mail\'s and cdn\'s horizons reach 4.',
            ],
            answer: 'The diameter is 4 (pair mail–cdn); 3 was ecc(web), one source\'s eccentricity.',
          },
          {
            q: 'Argue that BFS on the adjacency lists touches each vertex once and each list entry at most twice, and price both representations on U.',
            solution: [
              'Discovery is irreversible: a vertex enters the queue only when first stamped WHITE, so each vertex is served exactly once.',
              'Serving a vertex scans its adjacency chain once; on undirected lists each edge appears in two chains, so all chains together hold 2E entries.',
              'On U that prices $V + 2E = 8 + 18 = 26$ touches for a full BFS or DFS.',
              'The matrix alternative scans all V² = 64 cells regardless of sparsity.',
              'Hence the walks are Θ(V + E) on lists and Θ(V²) on the matrix — the sparse case is exactly where the lists win.',
            ],
            answer: 'V + 2E = 26 touches on U\'s lists against V² = 64 matrix cells.',
          },
        ],
      },
    ],
  },
  {
    kind: 'quiz',
    items: [
      {
        q: 'What single instrument separates BFS\'s behaviour from DFS\'s?',
        options: [
          'The recursion depth limit',
          'The adjacency representation chosen',
          'The number of vertices in the witness',
          'The clock stamping discipline',
          'The frontier: a FIFO queue versus a LIFO stack',
        ],
        answer: 4,
        explain: 'Both walks stamp, both price V + E; the whole behavioural difference is the frontier instrument — the queue marches level by level, the stack dives. Option A confuses DFS\'s implementation with its discipline; B prices storage, not behaviour; C is scale, not shape; D is DFS-only bookkeeping.',
      },
      {
        q: 'On D1, DFS stamps lint d 15 f 16. What does the census say about D1\'s back edges?',
        options: [
          'Exactly one, at lint→types',
          'Six, matching the cross edges',
          'Zero — their absence is the acyclicity certificate',
          'Nine, one per edge',
          'Cannot be told without running DFS again',
        ],
        answer: 2,
        explain: 'The pinned census is 3 tree, 0 back, 0 forward, 6 cross — a DAG strikes no GRAY ancestors. Option A misreads a cross edge as a back edge; B confuses classes; D counts edges, not classes; E denies the engine-pinned table.',
      },
      {
        q: 'Why does the topological order of D1 read lint, fmt, types, docs, test, codegen, bundle, deploy?',
        options: [
          'It is the finish order read right to left: 16, 14, 13, 10, 9, 6, 4, 3',
          'It is the alphabetical order with ties broken by degree',
          'It is the discovery order read forward',
          'It is the order of increasing edge count',
          'It is the BFS level order from lint',
        ],
        answer: 0,
        explain: 'Decreasing finish time is the theorem of the seat — and D1\'s finishes are exactly 16/14/13/10/9/6/4/3 in that vertex order. Option B is coincidence-dressing; C inverts the reading (discovery 1..15 is not topological); D and E name orders the clock does not produce.',
      },
      {
        q: 'U is NOT bipartite. What single structural fact certifies that?',
        options: [
          'Its diameter is 4, which exceeds two colour classes',
          'It has 9 edges, an odd number',
          'web has degree 2',
          'The triangle api-cache-db is an odd cycle',
          'Its BFS level ledger has four rows',
        ],
        answer: 3,
        explain: 'Two-colouring fails exactly on odd cycles; the engine\'s triangle census lists api-cache-db (api-cache, api-db, cache-db all present). Option A confuses distance with colouring; B confuses edge parity with cycle parity; C and E are incidental counts.',
      },
      {
        q: 'A BFS from web on U reports distances ending at 3. What does the engine\'s all-pairs census add?',
        options: [
          'Nothing — 3 is already the diameter',
          'The diameter is 9, one per edge',
          'The diameter is 4, held by the pair mail–cdn',
          'The diameter equals the level count 4 rows',
          'The diameter needs DFS instead of BFS',
        ],
        answer: 2,
        explain: 'One BFS prices one source; the all-pairs census (BFS from every vertex) finds dist(mail, cdn) = 4 via mail-auth-api-web-cdn, so the diameter is 4 and ecc(web) = 3 was only web\'s horizon. Option A is the exact overclaim the honest census corrects; B and D confuse counts with distances; E misattributes the instrument.',
      },
    ],
  },
]
