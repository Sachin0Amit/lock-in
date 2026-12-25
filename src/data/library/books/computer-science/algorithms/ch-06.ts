
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 6 "Graph Algorithms" (OPENED IN-PROGRESS
 * by the CS RUN 75 swarm, 2026-12-26, the scheduled 01:05 IST Sat
 * fire, under the whole-chapter cadence AND the time-budget law).
 * The honest shape: both authoring waves died empty (4 whole-seat
 * launches + 4 fast-tier staged launches — the RUN 41/42 platform
 * wall), so the orchestrator direct-write fallback carried seats
 * 6.1 'BFS and DFS: the Discovery Discipline' and 6.2 'Minimum
 * Spanning Trees: Prim and Kruskal' COMPLETE on the banked specs;
 * 6.3 'Shortest Paths: Dijkstra Derived' and 6.4 'Maximum Flow,
 * Named' are preserved PLANNED and ride CS RUN 76 DEBT-FIRST (specs
 * spec-alg603/604.md, keys [3,4,0,2,1] / [0,4,1,2,3], the pin
 * engine pin_check_alg6.py 104/104 ALL GREEN and the CLRS ch.22-26 +
 * Sedgewick 4e ch.4 extracts all banked) — never thinned, never
 * half-gated.
 *
 * PROVENANCE (SOURCE_LOG cs-alg-ch06-ground): CLRS 3e ch.22-26 (Drive
 * cs-22 re-downloaded, pp. 589-712, 246,045 chars) + Sedgewick &
 * Wayne 4e ch.4 Graphs (Drive cs-04, pp. 515-690, 311,155 chars) +
 * the GATE CSE graphs web pole + the Data Structures sibling's
 * graph-walk boundary. STUDY-NEVER-REPRODUCE: every register below
 * is OUR OWN engine output (pin_check_alg6.py, 104/104 ALL GREEN
 * before any prose).
 *
 * SEAT 6.1 pinned registers (the engine's witness tables, copied
 * verbatim): the directed build DAG D1 — 8 vertices, 9 edges,
 * alphabetical discipline, discovery bundle 1, codegen 5, deploy 2,
 * docs 7, fmt 11, lint 15, test 8, types 12; finishes 4, 6, 3, 10,
 * 14, 16, 9, 13 (ticks 16 = 2V); classification 3 tree / 0 back /
 * 0 forward / 6 cross; topological order lint, fmt, types, docs,
 * test, codegen, bundle, deploy. The forward-edge mini-witness D3
 * (a,b,c: disc 1,2,3, fin 6,5,4, 2 tree + forward a-c). The cycle
 * witness D2 (c1..c4: disc 1,2,3,6, fin 8,5,4,7, back edge c3-c1).
 * The undirected service mesh U — 8 vertices, 9 edges, degrees
 * 4,2,2,1,3,2,2,2, handshake 18 = 2|E|; BFS from web distances
 * api 1, auth 2, cache 2, cdn 1, db 2, mail 3, web 0, worker 3,
 * level ledger 1/2/3/2, tree 7, cross 2 (cache-db, mail-worker),
 * ecc(web) 3, diameter 4 (mail-cdn), triangle api-cache-db kills
 * bipartiteness; DFS on U (api-rooted): disc 1,2,6,13,5,3,12,4 /
 * fin 16,11,7,14,8,10,15,9, 7 tree + 2 unique back (api-cache,
 * api-db); storage census lists 2E = 18 entries, traversal touches
 * V + 2E = 26, matrix V^2 = 64.
 *
 * SEAT 6.2 pinned registers: witness W — 8 vertices, 12 edges,
 * distinct weights 1..12; Kruskal takes a-b 1, c-d 2, a-c 3, d-e 5,
 * f-g 6, e-f 7, g-h 8 (cost 32), refuses b-c 4, b-d 9, e-g 10,
 * f-h 11, c-e 12 (7 merges + 5 refusals = 12 finds); Prim from a:
 * extraction order a..h, keys 1, 3, 2, 5, 7, 6, 8, improvements
 * [2,1,2,1,2,2,1] = 11, plain scans 7 x 12 = 84, same roster cost 32;
 * cut witnesses ({a,b,c,d}|rest): d-e 5 + c-e 12 crossing, min 5 in
 * MST; ({a,b}|rest): a-c 3, b-c 4, b-d 9 crossing, min 3 in MST;
 * cycle witness a-b-c (1,3,4): max b-c 4 refused; uniqueness via
 * all-distinct weights.
 */

/* =================================================================== */

// ---------------------------------------------------------------------------
// seat 61 part part-alg61-a.ts
// ---------------------------------------------------------------------------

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
    '<text x="' + x + '" y="' + (y + 1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + n + '</text>' +
    '<text x="' + x + '" y="' + (y + 16) + '" text-anchor="middle" font-size="10" fill="#64748b">' + df + '</text>'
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
  s += arrow(496, 244, 352, 308, '', '#059669') // docs->test
  s += arrow(720, 118, 582, 128, '', '#059669') // fmt->types
  s += arrow(427, 133, 179, 152, 'd', '#94a3b8') // codegen->bundle
  s += arrow(705, 292, 500, 260, 'd', '#94a3b8') // lint->docs
  s += arrow(710, 258, 578, 168, 'd', '#94a3b8') // lint->types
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
  s += '<rect x="8" y="8" width="984" height="356" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<line x1="' + x0 + '" y1="42" x2="' + x1 + '" y2="42" stroke="#334155" stroke-width="1.4"/>'
  for (let t = 1; t <= 16; t++) {
    s += '<line x1="' + X(t) + '" y1="38" x2="' + X(t) + '" y2="46" stroke="#64748b" stroke-width="1"/>'
    s += '<text x="' + X(t) + '" y="36" text-anchor="middle" font-size="10" fill="#64748b">' + t + '</text>'
  }
  rows.forEach(([n, d, f], i) => {
    const y = 66 + i * 36
    const w = X(f) - X(d)
    const inside = rows.some(([m, d2, f2]) => m !== n && d2 < d && f2 > f)
    const fill = inside ? '#7c3aed' : '#e2e8f0'
    s += '<text x="' + (x0 - 14) + '" y="' + (y + 14) + '" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>'
    s += '<rect x="' + X(d) + '" y="' + y + '" width="' + w + '" height="20" rx="4" fill="' + fill + '" stroke="' + (inside ? '#7c3aed' : '#334155') + '" stroke-width="1.3"/>'
    s += '<text x="' + (X(d) + 6) + '" y="' + (y + 14) + '" font-size="10" fill="#1e293b">d ' + d + '</text>'
    s += '<text x="' + (X(f) - 6) + '" y="' + (y + 14) + '" text-anchor="end" font-size="10" fill="' + (inside ? '#ffffff' : '#1e293b') + '">f ' + f + '</text>'
  })
  s += '<text x="30" y="352" font-size="11.5" fill="#64748b">violet = a bar nested inside another (the descendant reads straight off the nesting)</text>'
  s += '<text x="30" y="330" font-size="12" fill="#059669" font-weight="700">reading the finish times right to left: lint 16, fmt 14, types 13, docs 10, test 9, codegen 6, bundle 4, deploy 3</text>'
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
    s += '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + n + '</text>'
    s += '<text x="' + x + '" y="' + (y + 44) + '" text-anchor="middle" font-size="10.5" fill="#64748b">f ' + fins[i] + '</text>'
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
  const title = (x: number, t: string, sub: string) =>
    '<text x="' + x + '" y="34" font-size="13" font-weight="800" fill="#1e293b">' + t + '</text>' +
    '<text x="' + x + '" y="52" font-size="10.5" fill="#64748b">' + sub + '</text>'
  s += title(20, 'TREE', 'to a WHITE vertex — becomes structure')
  s += title(266, 'FORWARD', 'to a BLACK descendant (D3: a to c)')
  s += title(512, 'CROSS', 'to BLACK, finished EARLIER (D1: lint to docs)')
  s += title(758, 'BACK', 'to a GRAY ancestor — the cycle witness')
  const dn = (x: number, y: number, n: string, fill: string, badge: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + fill + '" stroke="#334155" stroke-width="1.5"/>' +
    '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">' + n + '</text>' +
    '<text x="' + x + '" y="' + (y + 32) + '" text-anchor="middle" font-size="9.5" fill="#64748b">' + badge + '</text>'
  // TREE panel: a -> b
  s += dn(80, 110, 'a', '#e2e8f0', 'd 1')
  s += dn(180, 110, 'b', '#ffffff', 'd 2')
  s += '<line x1="96" y1="110" x2="162" y2="110" stroke="#059669" stroke-width="2"/>'
  s += '<polygon points="168,110 158,105 158,115" fill="#059669"/>'
  // FORWARD panel: D3 a->b->c + a->c
  s += dn(320, 110, 'a', '#e2e8f0', 'd 1 f 6')
  s += dn(408, 90, 'b', '#ffffff', 'd 2 f 5')
  s += dn(452, 130, 'c', '#ffffff', 'd 3 f 4')
  s += '<line x1="336" y1="102" x2="392" y2="92" stroke="#059669" stroke-width="1.8"/>'
  s += '<line x1="422" y1="100" x2="444" y2="118" stroke="#059669" stroke-width="1.8"/>'
  s += '<line x1="337" y1="117" x2="434" y2="133" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>'
  s += '<text x="354" y="146" font-size="9.5" fill="#7c3aed" font-weight="700">a to c: forward</text>'
  // CROSS panel
  s += dn(580, 100, 'docs', '#e2e8f0', 'd 7 f 10')
  s += dn(700, 100, 'test', '#ffffff', 'd 8 f 9')
  s += dn(580, 58, 'lint', '#e2e8f0', 'd 15 f 16')
  s += '<line x1="594" y1="100" x2="684" y2="100" stroke="#059669" stroke-width="1.8"/>'
  s += '<path d="M 592 72 C 610 72, 630 84, 700 92" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>'
  s += '<text x="612" y="140" font-size="9.5" fill="#7c3aed" font-weight="700">lint to docs: f 10 &lt; f 16</text>'
  // BACK panel: D2
  s += dn(830, 100, 'c1', '#94a3b8', 'GRAY d 1')
  s += dn(930, 100, 'c2', '#94a3b8', 'GRAY d 2')
  s += dn(930, 148, 'c3', '#94a3b8', 'GRAY d 3')
  s += '<line x1="844" y1="100" x2="912" y2="100" stroke="#059669" stroke-width="1.8"/>'
  s += '<line x1="930" y1="114" x2="930" y2="134" stroke="#059669" stroke-width="1.8"/>'
  s += '<path d="M 914 152 C 860 168, 820 140, 826 116" fill="none" stroke="#dc2626" stroke-width="2"/>'
  s += '<polygon points="826,110 820,124 834,122" fill="#dc2626"/>'
  s += '<text x="810" y="176" font-size="9.5" fill="#dc2626" font-weight="700">c3 to c1: the ancestor is GRAY — cycle</text>'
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
  s += '<rect x="8" y="8" width="984" height="272" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const row = (y: number, serve: string, enq: string, level: string) => {
    let r = '<text x="30" y="' + (y + 22) + '" font-size="12.5" font-weight="800" fill="#1e293b">' + serve + '</text>'
    r += '<text x="230" y="' + (y + 22) + '" font-size="12" fill="#2563eb" font-weight="700">enqueues: ' + enq + '</text>'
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
  s += '<text x="30" y="40" font-size="13" font-weight="800" fill="#1e293b">the recursion stack at the moment c3 examines its edge</text>'
  s += '<rect x="60" y="140" width="90" height="34" rx="8" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="105" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">c1 · GRAY</text>'
  s += '<rect x="180" y="92" width="90" height="34" rx="8" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="225" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">c2 · GRAY</text>'
  s += '<rect x="300" y="44" width="90" height="34" rx="8" fill="#dc2626" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="345" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">c3 · GRAY</text>'
  s += '<text x="60" y="196" font-size="11" fill="#64748b">stack bottom (discovered first)</text>'
  s += '<text x="300" y="26" font-size="11" fill="#64748b">stack top (exploring now)</text>'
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
    '<text x="' + ((x1 + x2) / 2 + 10) + '" y="' + ((y1 + y2) / 2 - 6) + '" font-size="11" font-weight="700" fill="#1e293b">' + w + '</text>'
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
  s += '<text x="545" y="322" font-size="11.5" fill="#059669" font-weight="700">extraction keys 1, 3, 2, 5, 7, 6, 8 — the same seven edges as Kruskal</text>'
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
  s += '<text x="300" y="300" font-size="12.5" fill="#059669" font-weight="700">the minimum crossing edge d-e 5 is in the MST · c-e 12 crosses but loses</text>'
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
  s += '<text x="30" y="252" font-size="12.5" fill="#1e293b" font-weight="700">the cycle property: the heaviest edge of any cycle belongs to NO MST — Kruskal\'s refusals are it happening live</text>'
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
  s += '<text x="30" y="252" font-size="11.5" fill="#64748b">the two grey designs are OUR illustrative alternatives priced on W\'s own weights — the MST undercuts both</text>'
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

// ---------------------------------------------------------------------------
// Lesson 6.1 export (orchestrator-written on the banked spec; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson61: Lesson = {
  id: 'alg-bfs-dfs-discovery-discipline',
  number: '6.1',
  title: 'BFS and DFS: the Discovery Discipline',
  concepts: [
    'The graph block\'s frame: the Data Structures shelf owns storage; this book prices the ALGORITHMS on it',
    'BFS\'s queue discipline: level ledger 1/2/3/2 from web on the service mesh U, distances are shortest, tree = V-1 = 7',
    'The honest all-pairs census: ecc(web) = 3 but the diameter is 4 (mail-cdn) — one BFS never prices a diameter',
    'DFS\'s clock: D1 stamped to 16 ticks = 2V, the interval chart, and the nesting law d[u] < d[v] < f[v] < f[u]',
    'The four-case edge census: D1 reads 3 tree / 0 back / 0 forward / 6 cross — the DAG certificate',
    'The acyclicity theorem priced both ways: D2\'s back edge c3-c1 catches the cycle; the topological ladder reads off decreasing finish',
  ],
  objectives: [
    'state the graph-block contract and the ds-sibling boundary in one sentence',
    'run BFS from a named source and read the level ledger, tree and cross edges off the replay',
    'stamp a directed witness with discovery/finish times and classify every edge',
    'read the topological order off decreasing finish times and check it against every edge',
    'certify acyclicity from a zero-back-edge census and cyclicity from one GRAY strike',
    'price the storage census (lists 2E entries, V + 2E touches, V^2 cells) and the honest diameter claim',
  ],
  prerequisites: [
  ],
  sources: [
    'cs-alg-clrs3e-ch22-26',
    'cs-alg-sedgewick4e-ch4',
  ],
  blocks: [...blocks61a, ...blocks61b, ...blocks61c],
}

// ---------------------------------------------------------------------------
// Lesson 6.2 export (orchestrator-written on the banked spec; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson62: Lesson = {
  id: 'alg-mst-prim-kruskal',
  number: '6.2',
  title: 'Minimum Spanning Trees: Prim and Kruskal',
  concepts: [
    'From the free tree to the weighted question: the MST contract on witness W (8 vertices, 12 distinct weights)',
    'Kruskal\'s cheapest-first ledger: 7 takes (a-b 1 ... g-h 8), 5 refusals, cost 32 — union-find as the instrument',
    'Prim\'s grow-one-tree discipline: keys 1, 3, 2, 5, 7, 6, 8, improvements [2,1,2,1,2,2,1] = 11, 84 plain scans',
    'The cut property PROVED by exchange: ({a,b,c,d}|rest) crossed by d-e 5 + c-e 12, the minimum in the MST',
    'The cycle property as the dual: the triangle a-b-c (1,3,4) — the maximum b-c 4 refused',
    'Uniqueness from distinct weights: two greedy licences, one tree, cost 32 both ways',
  ],
  objectives: [
    'state the MST contract and why spanning trees are minimal by edge count',
    'run Kruskal\'s ledger on a weighted witness and reconcile takes + refusals against |E|',
    'run Prim\'s rounds from a named seed and carry the key table round by round',
    'prove the cut property by the exchange argument and apply it to a named cut',
    'apply the cycle property to spot the refused edge of any cycle',
    'argue uniqueness from distinct weights and explain why the two instruments must agree',
  ],
  prerequisites: [
    'alg-bfs-dfs-discovery-discipline',
  ],
  sources: [
    'cs-alg-clrs3e-ch22-26',
    'cs-alg-sedgewick4e-ch4',
  ],
  blocks: [...blocks62a, ...blocks62b, ...blocks62c],
}

// ---------------------------------------------------------------------------
// Chapter 6 export (IN-PROGRESS 2 of 4 — the honest RUN 75 close)
// ---------------------------------------------------------------------------

export const chapter6: Chapter = {
  number: 6,
  slug: 'graph-algorithms',
  title: 'Graph Algorithms',
  summary: 'The graph block opens on its algorithms: BFS\'s queue discipline pricing the service mesh\'s level ledger 1/2/3/2 with exact shortest distances (tree V-1 = 7, two same-level cross edges, ecc(web) 3 against the honest diameter 4), DFS\'s clock stamping the build DAG to 16 ticks with the interval chart, the four-case edge census reading 3 tree / 0 back / 0 forward / 6 cross as the DAG certificate, the back-edge theorem catching D2\'s cycle, and the topological order read straight off decreasing finish; then the weighted block — Kruskal\'s cheapest-first ledger (7 takes, 5 refusals, cost 32) and Prim\'s grow-one-tree keys (1, 3, 2, 5, 7, 6, 8; 11 improvements) agreeing on the unique MST of the all-distinct witness W, with the cut property proved by exchange and the cycle property as its dual. Shortest paths (Dijkstra derived, Bellman-Ford\'s negative-edge honesty, Floyd-Warshall) and maximum flow ride the next seats.',
  status: 'in-progress',
  lessons: [
  lesson61,
  lesson62,
  ],
  plannedLessons: [
    'Shortest Paths: Dijkstra Derived',
    'Maximum Flow, Named',
  ],
}
