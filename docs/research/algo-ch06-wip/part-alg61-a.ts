import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 75 · algorithms ch.6 · seat 6.1 'BFS and DFS: the           */
/*  Discovery Discipline' — part A: the graph block\'s frame, the       */
/*  service-mesh witness presented, and BFS priced. ORCHESTRATOR-      */
/*  WRITTEN (the direct-write fallback law: both swarm waves died      */
/*  empty, 8 launches). DLD slate palette, absolute coordinates, the   */
/*  caret law (Unicode superscripts only), raw '<' escaped as &lt;     */
/*  inside SVG text.                                                   */
/* ------------------------------------------------------------------ */

/* Body figure — the discovery discipline overview: BFS\'s queue rings
   beside DFS\'s stack dive, the two frontier instruments side by side. */
function alg61DisciplineMapSvg(): string {
  let s = '<svg viewBox="0 0 1000 380" role="img" aria-label="The discovery discipline overview: on the left, breadth-first search marches a queue outward in concentric level rings 0, 1, 2, 3 around a source; on the right, depth-first search dives a recursion stack as deep as one edge allows, retreats when it hits already-visited ground, and stamps each vertex with a discovery and a finish time. The two frontiers are the queue and the stack — the whole behavioural difference between the walks lives in that one instrument." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="470" height="330" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<rect x="522" y="8" width="470" height="330" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="40" font-size="15" font-weight="800" fill="#1e293b">BFS — the queue front</text>'
  s += '<text x="545" y="40" font-size="15" font-weight="800" fill="#1e293b">DFS — the stack front</text>'
  s += '<text x="30" y="62" font-size="12" fill="#64748b">marches outward: level k before level k + 1</text>'
  s += '<text x="545" y="62" font-size="12" fill="#64748b">dives deep: retreat only when the front is closed</text>'
  // BFS side: source + three level bands
  s += '<circle cx="243" cy="150" r="17" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="243" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">src</text>'
  const ring = (r: number, label: string) =>
    '<circle cx="243" cy="150" r="' + r + '" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>' +
    '<text x="243" y="' + (150 - r - 6) + '" text-anchor="middle" font-size="11" fill="#64748b">' + label + '</text>'
  s += ring(62, 'level 1')
  s += ring(112, 'level 2')
  s += ring(158, 'level 3')
  const lvlNode = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>' +
    '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">' + n + '</text>'
  s += lvlNode(181, 150, 'a')
  s += lvlNode(305, 150, 'b')
  s += lvlNode(196, 208, 'c')
  s += lvlNode(290, 208, 'd')
  s += lvlNode(243, 262, 'e')
  s += '<text x="30" y="322" font-size="11.5" fill="#059669" font-weight="700">queue: discover a, b, then c, d, then e — 1 / 2 / 2 / 1 per level</text>'
  // DFS side: a dive path with stack snapshots
  const dnode = (x: number, y: number, n: string, badge: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>' +
    '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">' + n + '</text>' +
    '<text x="' + (x + 20) + '" y="' + (y + 4) + '" font-size="10" fill="#64748b">' + badge + '</text>'
  s += dnode(600, 120, 'r', 'd 1')
  s += dnode(680, 170, 'u', 'd 2 f 9')
  s += dnode(760, 220, 'v', 'd 3 f 8')
  s += dnode(840, 270, 'w', 'd 4 f 5')
  s += '<line x1="613" y1="128" x2="667" y2="160" stroke="#334155" stroke-width="1.6"/>'
  s += '<line x1="693" y1="178" x2="747" y2="210" stroke="#334155" stroke-width="1.6"/>'
  s += '<line x1="773" y1="228" x2="827" y2="260" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="545" y="322" font-size="11.5" fill="#64748b">the stack: r, u, v, w — then w f 5, v f 8, u f 9, r f 10</text>'
  s += '<text x="545" y="300" font-size="11.5" fill="#7c3aed" font-weight="700">clock: every vertex earns a discovery d and a finish f</text>'
  s += '</svg>'
  return s
}

/* Body figure — the service-mesh witness U with BFS level bands, tree
   edges solid, same-level cross edges dashed, the triangle marked. */
function alg61ServiceMeshBfsSvg(): string {
  let s = '<svg viewBox="0 0 1000 430" role="img" aria-label="The service-mesh witness U drawn to the register: eight vertices, nine edges. Breadth-first search from web paints four level bands: level 0 holds web alone, level 1 holds api and cdn, level 2 holds auth, cache and db, level 3 holds mail and worker. The seven tree edges are drawn solid and the two same-level cross edges, cache-db and mail-worker, are drawn dashed. The triangle api-cache-db is outlined in red: one odd cycle, so the mesh cannot be two-coloured." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="360" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  // level bands
  const band = (x: number, w: number, label: string) =>
    '<rect x="' + x + '" y="30" width="' + w + '" height="316" rx="10" fill="#e2e8f0" opacity="0.45" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="' + (x + 12) + '" y="52" font-size="12" font-weight="800" fill="#334155">' + label + '</text>'
  s += band(24, 210, 'level 0 — web')
  s += band(246, 210, 'level 1 — 2 vertices')
  s += band(468, 250, 'level 2 — 3 vertices')
  s += band(730, 246, 'level 3 — 2 vertices')
  const node = (x: number, y: number, n: string, d: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="21" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + n + '</text>' +
    '<text x="' + x + '" y="' + (y + 40) + '" text-anchor="middle" font-size="10.5" fill="#64748b">dist ' + d + '</text>'
  // positions
  s += node(129, 180, 'web', '0')
  s += node(330, 130, 'api', '1')
  s += node(330, 250, 'cdn', '1')
  s += node(545, 110, 'auth', '2')
  s += node(545, 190, 'cache', '2')
  s += node(545, 270, 'db', '2')
  s += node(820, 140, 'mail', '3')
  s += node(820, 250, 'worker', '3')
  const edge = (x1: number, y1: number, x2: number, y2: number, dash: string, col: string) =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="1.8"' + (dash ? ' stroke-dasharray="6 4"' : '') + '/>'
  // tree edges (solid)
  s += edge(150, 172, 309, 134, '', '#334155')
  s += edge(150, 192, 309, 244, '', '#334155')
  s += edge(351, 122, 524, 112, '', '#334155')
  s += edge(351, 136, 524, 184, '', '#334155')
  s += edge(351, 140, 524, 262, '', '#334155')
  s += edge(545, 130, 545, 168, '', '#334155') // auth-mail placeholder replaced below
  s += edge(566, 262, 799, 254, '', '#334155') // db-worker
  s += edge(566, 118, 799, 136, '', '#334155') // auth-mail
  // cross edges (dashed, same level)
  s += edge(566, 192, 566, 264, 'd', '#94a3b8') // cache-db
  s += edge(820, 161, 820, 229, 'd', '#94a3b8') // mail-worker
  s += '<text x="468" y="336" font-size="11.5" fill="#64748b">dashed = same-level cross edges: cache-db (level 2), mail-worker (level 3)</text>'
  // triangle outline
  s += '<polygon points="330,130 545,190 545,270" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="2 3"/>'
  s += '<text x="430" y="356" font-size="11.5" fill="#dc2626" font-weight="700">the triangle api-cache-db: one odd cycle — the mesh is NOT bipartite</text>'
  s += '</svg>'
  return s
}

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
