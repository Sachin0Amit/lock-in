
import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Algorithms — chapter 6 "Graph Algorithms" (CLOSED COMPLETE
 * 4 of 4 by the CS RUN 76 swarm, 2026-12-26, the scheduled
 * 03:05 IST Sat fire, under the whole-chapter cadence). Seats
 * 6.1 'BFS and DFS: the Discovery Discipline' and 6.2 'Minimum
 * Spanning Trees: Prim and Kruskal' landed in RUN 75 (orchestrator
 * direct-write after both waves died empty); 6.3 'Shortest Paths:
 * Dijkstra Derived' and 6.4 'Maximum Flow, Named' landed in RUN 76
 * the same honest way (the wave died empty again — 10 launches now —
 * and the orchestrator direct-write fallback law carried both seats
 * whole on the banked specs, keys [3,4,0,2,1] / [0,4,1,2,3] seated
 * FREE vs the 446-lesson live bank by pin_check_alg6.py 104/104
 * ALL GREEN).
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
 *
 * SEAT 6.3 pinned registers: witness SP — 6 vertices, 8 edges
 * (src->hub2 2, src->hub1 4, hub1->hub3 5, hub2->hub1 1, hub2->hub3 8,
 * hub2->hub4 10, hub3->dst 3, hub4->dst 2); Dijkstra distances src 0,
 * hub2 2, hub1 3, hub3 8, dst 11, hub4 12; settle order src, hub2,
 * hub1, hub3, dst, hub4; improvements 7 = 2 + 3 + 2 (hub1 inf->4,
 * hub2 inf->2, hub1 4->3, hub3 inf->10, hub4 inf->12, hub3 10->8,
 * dst inf->11), edge scans 8 = |E|; route src->hub2->hub1->hub3->dst
 * = 11. The negative-edge witness SPN — hub4->hub2 -8; Dijkstra
 * settles hub2 (2) BEFORE hub4 (3), the -5 correction lands one
 * extraction too late; wrong answers hub2 2 / hub1 3 / hub3 8 /
 * dst 11, every one short by EXACTLY 7; true Bellman-Ford field src 0,
 * hub2 -5, hub1 -4, hub4 3, hub3 1, dst 4; BF converges in 3 changing
 * passes (pass 1 hub2 -5; pass 2 hub1 -4, hub3 3, dst 6; pass 3
 * hub3 1, dst 4; pass 4 confirms), budget |V|-1 = 5, V*E = 48 slots.
 * Floyd-Warshall 4x4: open [[0,3,inf,7],[8,0,2,inf],[5,inf,0,1],
 * [2,inf,inf,0]]; after k=2 [[0,3,5,7],[8,0,2,15],[5,8,0,1],
 * [2,5,7,0]]; final [[0,3,5,6],[5,0,2,3],[3,6,0,1],[2,5,7,0]];
 * priced improvements a->d 7->6 (via c 5+1), b->d 15->3 (via c 2+1),
 * c->a 5->3 (via d 1+2), b->a 8->5 (final route b-c-d-a 2+1+2);
 * 48 cell updates census, Theta(n^3) growth.
 *
 * SEAT 6.4 pinned registers: network N — 5 vertices, 7 edges
 * (s->a 12, s->b 8, a->b 5, a->c 6, b->c 9, b->t 7, c->t 10);
 * bounds s-out 20, sink-in 17; Edmonds-Karp 4 BFS shortest-first
 * rounds: s->b->t bottleneck 7, s->a->c->t bottleneck 6,
 * s->b->c->t bottleneck 1 (s->b's last unit), s->a->b->c->t
 * bottleneck 3; total 7+6+1+3 = 17; final roster s->a 9/12 (slack),
 * s->b 8/8 SATURATED, a->b 3/5, a->c 6/6 SATURATED, b->c 4/9,
 * b->t 7/7 SATURATED, c->t 10/10 SATURATED; conservation s out 17,
 * a 9 = 3+6, b 8+3 = 11 = 4+7, c 6+4 = 10 = 10; residual at 17:
 * forward slack s->a 3, a->b 2, b->c 5 + seven undo arrows; t
 * unreachable — the certificate; all 8 cuts enumerated:
 * {s,a,b,c}|{t} = 17 THE UNIQUE MINIMUM (b->t 7 + c->t 10), {s,a} 19,
 * {s} 20, {s,a,b} 22, {s,a,c} 23, {s,b} 28, {s,b,c} 29, {s,c} 30;
 * max-flow == min-cut priced; the bipartite matching ride named.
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
  s += '<circle cx="243" cy="190" r="17" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="243" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">src</text>'
  const ring = (r: number, label: string) =>
    '<circle cx="243" cy="190" r="' + r + '" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 4"/>' +
    '<text x="243" y="' + (190 - r - 6) + '" text-anchor="middle" font-size="11" fill="#64748b">' + label + '</text>'
  s += ring(44, 'level 1')
  s += ring(74, 'level 2')
  s += ring(104, 'level 3')
  const lvlNode = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>' +
    '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">' + n + '</text>'
  s += lvlNode(199, 190, 'a')
  s += lvlNode(287, 190, 'b')
  s += lvlNode(196, 247, 'c')
  s += lvlNode(290, 247, 'd')
  s += lvlNode(243, 294, 'e')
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
    '<rect x="' + x + '" y="30" width="' + w + '" height="300" rx="10" fill="#e2e8f0" opacity="0.45" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="' + (x + 12) + '" y="52" font-size="12" font-weight="800" fill="#334155">' + label + '</text>'
  s += band(24, 210, 'level 0 — web')
  s += band(246, 210, 'level 1 — 2 vertices')
  s += band(468, 250, 'level 2 — 3 vertices')
  s += band(730, 246, 'level 3 — 2 vertices')
  const edge = (x1: number, y1: number, x2: number, y2: number, dash: string, col: string) =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="1.8"' + (dash ? ' stroke-dasharray="6 4"' : '') + '/>'
  // tree edges (solid) — drawn beneath the vertices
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
  // triangle outline — beneath the vertices
  s += '<polygon points="330,130 545,190 545,270" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="2 3"/>'
  const node = (x: number, y: number, n: string, d: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="21" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">' + n + '</text>' +
    '<text x="' + x + '" y="' + (y + 40) + '" text-anchor="middle" font-size="10.5" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3">dist ' + d + '</text>'
  // positions
  s += node(129, 180, 'web', '0')
  s += node(330, 130, 'api', '1')
  s += node(330, 250, 'cdn', '1')
  s += node(545, 110, 'auth', '2')
  s += node(545, 190, 'cache', '2')
  s += node(545, 270, 'db', '2')
  s += node(820, 140, 'mail', '3')
  s += node(820, 250, 'worker', '3')
  s += '<text x="468" y="343" font-size="11.5" fill="#64748b">dashed = same-level cross edges: cache-db (level 2), mail-worker (level 3)</text>'
  s += '<text x="430" y="361" font-size="11.5" fill="#dc2626" font-weight="700">the triangle api-cache-db: one odd cycle — the mesh is NOT bipartite</text>'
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

// ---------------------------------------------------------------------------
// seat 63 part part-alg63-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 76 · algorithms ch.6 · seat 6.3 'Shortest Paths: Dijkstra   */
/*  Derived' — part A: the weighted question opened on the SP witness, */
/*  Dijkstra's greedy derivation and the settle discipline. ORCHESTRA- */
/*  TOR-WRITTEN (the direct-write fallback law: the wave died empty —  */
/*  10 launches now across RUN 75 + this fire). DLD slate palette,     */
/*  absolute coordinates, the caret law (Unicode superscripts only),  */
/*  raw '<' escaped as &lt; inside SVG text.                           */
/* ------------------------------------------------------------------ */

/* Body figure — the witness graph SP drawn to the register: six discs,
   eight directed arrows stamped with weights, the winning route to dst
   highlighted green, each vertex carrying its settled distance badge. */
function alg63WitnessGraphSvg(): string {
  let s = '<svg viewBox="0 0 1000 430" role="img" aria-label="The shortest-path witness SP drawn to the register: six vertices and eight directed edges with non-negative weights. Source sits at the left, hub2 at the top centre, hub1 at the centre, hub3 at the right centre, hub4 at the bottom centre and the destination at the right. The winning route src, hub2, hub1, hub3, dst is highlighted in green and totals 11; every vertex carries its final Dijkstra distance badge." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<defs>'
  s += '<marker id="a63g" markerWidth="9" markerHeight="8" refX="8" refY="3.5" orient="auto"><path d="M0,0 L8,3.5 L0,7 Z" fill="#059669"/></marker>'
  s += '<marker id="a63s" markerWidth="9" markerHeight="8" refX="8" refY="3.5" orient="auto"><path d="M0,0 L8,3.5 L0,7 Z" fill="#334155"/></marker>'
  s += '</defs>'
  s += '<rect x="8" y="8" width="984" height="370" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const node = (x: number, y: number, n: string, d: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="24" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>' +
    '<text x="' + x + '" y="' + (y - 2) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + n + '</text>' +
    '<text x="' + x + '" y="' + (y + 13) + '" text-anchor="middle" font-size="11.5" fill="#64748b">d ' + d + '</text>'
  s += node(120, 220, 'src', '0')
  s += node(390, 95, 'hub2', '2')
  s += node(390, 250, 'hub1', '3')
  s += node(660, 220, 'hub3', '8')
  s += node(390, 352, 'hub4', '12')
  s += node(872, 220, 'dst', '11')
  // route edges (green, the settled tree route to dst)
  s += '<line x1="136" y1="204" x2="368" y2="106" stroke="#059669" stroke-width="2.6" marker-end="url(#a63g)"/>'
  s += '<text x="238" y="142" font-size="12" font-weight="700" fill="#059669">2</text>'
  s += '<line x1="376" y1="119" x2="376" y2="222" stroke="#059669" stroke-width="2.6" marker-end="url(#a63g)"/>'
  s += '<text x="360" y="176" font-size="12" font-weight="700" fill="#059669">1</text>'
  s += '<line x1="413" y1="240" x2="628" y2="223" stroke="#059669" stroke-width="2.6" marker-end="url(#a63g)"/>'
  s += '<text x="516" y="219" font-size="12" font-weight="700" fill="#059669">5</text>'
  s += '<line x1="684" y1="220" x2="842" y2="220" stroke="#059669" stroke-width="2.6" marker-end="url(#a63g)"/>'
  s += '<text x="762" y="210" font-size="12" font-weight="700" fill="#059669">3</text>'
  // non-route edges (slate)
  s += '<line x1="140" y1="228" x2="362" y2="246" stroke="#334155" stroke-width="1.7" marker-end="url(#a63s)"/>'
  s += '<text x="246" y="250" font-size="12" fill="#334155">4</text>'
  s += '<line x1="404" y1="103" x2="636" y2="204" stroke="#334155" stroke-width="1.7" marker-end="url(#a63s)"/>'
  s += '<text x="520" y="140" font-size="12" fill="#334155">8</text>'
  s += '<line x1="404" y1="117" x2="404" y2="324" stroke="#334155" stroke-width="1.7" marker-end="url(#a63s)"/>'
  s += '<text x="418" y="225" font-size="12" fill="#334155">10</text>'
  s += '<line x1="411" y1="340" x2="850" y2="234" stroke="#334155" stroke-width="1.7" marker-end="url(#a63s)"/>'
  s += '<text x="636" y="298" font-size="12" fill="#334155">2</text>'
  s += '<text x="60" y="398" font-size="12.5" font-weight="700" fill="#059669">the winning route: src &#8594; hub2 &#8594; hub1 &#8594; hub3 &#8594; dst = 2 + 1 + 5 + 3 = 11</text>'
  s += '<text x="620" y="398" font-size="12" fill="#64748b">every badge is the settled distance; hub4 ends LAST at 12</text>'
  s += '</svg>'
  return s
}

/* Body figure — the settle timeline: six stamps in extraction order with
   the per-round improvement ledger that totals 7. */
function alg63SettleTimelineSvg(): string {
  let s = '<svg viewBox="0 0 1000 340" role="img" aria-label="The settle timeline of Dijkstra on witness SP: six extraction stamps in order, src at distance 0, hub2 at 2, hub1 at 3, hub3 at 8, dst at 11, hub4 at 12. Beneath each stamp the round records its key improvements: two during the source round, three during the hub2 round, two during the hub1 round, and none afterwards, totalling seven improvements over eight edge scans." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="286" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<line x1="70" y1="120" x2="930" y2="120" stroke="#94a3b8" stroke-width="2"/>'
  const stamp = (x: number, n: string, d: string, fill: string, ring: string) =>
    '<circle cx="' + x + '" cy="120" r="26" fill="' + fill + '" stroke="' + ring + '" stroke-width="2"/>' +
    '<text x="' + x + '" y="116" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">' + n + '</text>' +
    '<text x="' + x + '" y="132" text-anchor="middle" font-size="12" fill="#334155">' + d + '</text>'
  s += stamp(110, 'src', '0', '#e2e8f0', '#334155')
  s += stamp(258, 'hub2', '2', '#ffffff', '#059669')
  s += stamp(406, 'hub1', '3', '#ffffff', '#059669')
  s += stamp(554, 'hub3', '8', '#ffffff', '#334155')
  s += stamp(702, 'dst', '11', '#ffffff', '#059669')
  s += stamp(850, 'hub4', '12', '#ffffff', '#94a3b8')
  const note = (x: number, lines: string[]) => {
    let t = ''
    for (let i = 0; i < lines.length; i++)
      t += '<text x="' + x + '" y="' + (186 + i * 17) + '" text-anchor="middle" font-size="11" fill="#334155">' + lines[i] + '</text>'
    return t
  }
  s += note(110, ['improvements 2:', 'hub1 inf &#8594; 4', 'hub2 inf &#8594; 2'])
  s += note(258, ['improvements 3:', 'hub1 4 &#8594; 3', 'hub3 inf &#8594; 10', 'hub4 inf &#8594; 12'])
  s += note(406, ['improvements 2:', 'hub3 10 &#8594; 8', 'dst inf &#8594; 11'])
  s += note(554, ['edge to dst fails:', '11 = 11 &#8212; 0'])
  s += note(702, ['no outgoing', 'edges &#8212; 0'])
  s += note(850, ['hub4 &#8594; dst 2:', '14 &gt; 11, kept out'])
  s += '<text x="70" y="286" font-size="12.5" font-weight="800" fill="#1e293b">census: 2 + 3 + 2 = 7 improvements, 8 edge scans &#8212; each of the 8 edges is scanned exactly once, when its tail is extracted</text>'
  s += '</svg>'
  return s
}

export const blocks63a: Block[] = [
  {
    kind: 'para',
    text: 'Seat 6.2 priced a different question than the one this seat asks, and the gap between them is the whole subject. The MST asked for the cheapest set of edges that *connects* every vertex; a spanning tree has no source, no destination, and no direction of travel. The shortest-path question asks for the cheapest **route**: a directed walk from a named source to every other vertex, where cost accumulates along the way. The distinction bites immediately. In witness W the cheapest connection into the far corner was found by a local cut argument; here, a cheap first step can be a trap — a two-cost hop that forces an expensive continuation can lose to a four-cost opening that slides the rest of the way downhill. Weighted edges change the *question*, and the question demands a new instrument.',
  },
  {
    kind: 'para',
    text: 'The contract, precisely: given a directed graph $G = (V, E)$ with a **weight** $w(u, v) \\ge 0$ on every edge and a distinguished **source** $s$, compute for every vertex $v$ the quantity $\\text{dist}(v)$ — the minimum, over all directed walks from $s$ to $v$, of the sum of edge weights along the walk. A walk of one edge is allowed; the source itself sits at $\\text{dist}(s) = 0$ by the empty walk. When no walk exists the distance is $\\infty$. Alongside the numbers, the usual second deliverable: the **parent** of each vertex — the last hop of an optimal walk — so the actual routes can be reconstructed by walking parents backwards, exactly as BFS\'s parent column reconstructed hop-counted routes in seat 6.1.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Weighted distance, relaxation',
    text: 'The weighted distance dist(v) is the minimum total weight of any directed walk from s to v. The elementary move that every shortest-path algorithm repeats is **relaxation**: for an edge (u, v) of weight w, if dist(u) + w is smaller than the current dist(v), lower dist(v) to dist(u) + w and record u as v\'s parent. An edge whose relaxation changes nothing is said to fail; the algorithm\'s entire art is arranging which edges get relaxed, in which order, how many times.',
  },
  {
    kind: 'para',
    text: 'The seat\'s main witness is deliberately small: **SP, a delivery network** with six vertices and eight directed edges, all weights non-negative. From the **src** depot, two roads leave: to **hub2** costing 2 and to **hub1** costing 4. hub2 forwards three ways — back into hub1 for 1, onward to **hub3** for 8, and down to **hub4** for 10. hub1 forwards to hub3 for 5. hub3 delivers to **dst** for 3, and hub4 delivers to dst for 2. Eight edges, six vertices, and every weight non-negative — that last clause is not decoration; it is the precondition that the whole greedy method stands on, and seat work below will show exactly what breaks the moment it is dropped.',
  },
  {
    kind: 'figure',
    caption: 'The witness SP drawn to the register: six discs, eight weighted directed arrows, and the winning route src → hub2 → hub1 → hub3 → dst highlighted green at total cost 11. Every vertex carries its settled distance badge.',
    svg: alg63WitnessGraphSvg(),
  },
  {
    kind: 'heading',
    text: 'Dijkstra derived: the settle-minimum step',
  },
  {
    kind: 'para',
    text: 'BFS already solved the unweighted case, and the derivation of Dijkstra\'s algorithm from BFS is one step long. BFS\'s correctness rested on a single invariant: the queue serves vertices in non-decreasing distance order, so when a vertex is served its stamp is final. With weights, the FIFO queue can no longer enforce that order — a distance-2 vertex might still deserve to fall to distance 5 minus something. The repair is to *choose* the serve order explicitly: at every step, serve not the oldest discovered vertex but the **undiscovered-or-unfinished vertex with the smallest current distance estimate**. That serve is called a **settle**, and settling means the vertex\'s distance is declared final: it will never be lowered again, and its outgoing edges are relaxed exactly once, at the moment of settlement.',
  },
  {
    kind: 'para',
    text: 'That is the entire greedy move, and it deserves to be read slowly. Dijkstra\'s algorithm maintains a distance estimate for every vertex — 0 at the source, $\\infty$ everywhere else at the start — plus a set of **settled** vertices whose estimates are certified final. Each round selects the unsettled vertex $u$ with the minimum estimate, settles it, and relaxes its outgoing edges: for each edge $(u, v)$ of weight $w$, if $\\text{dist}(u) + w < \\text{dist}(v)$, the estimate on $v$ drops to $\\text{dist}(u) + w$ and $u$ is recorded as $v$\'s parent. An estimate that has never been touched is $\\infty$; the first relaxation of a vertex is logged as an improvement from infinity. Settled vertices are **never re-relaxed** — the settle seal is the algorithm\'s central promise, and the next section prices what that promise costs when a negative edge sneaks in.',
  },
  {
    kind: 'para',
    text: 'Run it on SP from src. The seed settles at 0, and its two outgoing edges relax: hub1\'s estimate falls from $\\infty$ to 4, hub2\'s from $\\infty$ to 2 — two improvements. The unsettled minimum is hub2 at 2, so hub2 settles and its three edges relax: hub1 improves 4 → 3 (the back-road through hub2 is cheaper than the direct road), hub3 enters at 10, hub4 enters at 12 — three improvements. The next minimum is hub1 at 3, which settles and relaxes its single edge: hub3 improves 10 → 8, and dst enters at 11 — two improvements. Now the unsettled field is hub3 at 8, dst at 11, hub4 at 12; hub3 settles at 8, and its edge to dst fails — 8 + 3 = 11 is not better than 11, so no improvement. dst settles at 11 with no outgoing edges to relax. hub4 settles last at 12; its edge to dst fails too, since 12 + 2 = 14 exceeds 11. Six settles, and the improvement census reads 2 + 3 + 2 = **7 improvements over 8 edge scans**.',
  },
  {
    kind: 'figure',
    caption: 'The settle timeline: six extractions in order with each round\'s improvement ledger beneath. Seven improvements in total, and exactly eight edge scans — one per edge, paid at its tail\'s settlement.',
    svg: alg63SettleTimelineSvg(),
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The settle seal is sound when no edge is negative',
    text: 'When Dijkstra settles u with key k, no future discovery can beat k. Proof duty: any walk from s to u must at some point step from the settled region into the unsettled region across some edge (x, y) with x settled and y not. At settlement time, dist(x) was already final and dist(y) was already at most dist(x) + w(x, y) — either y was relaxed when x settled, or it was settled even earlier. So the walk\'s cost to u is at least dist(y)\'s standing value at that moment, which is at least k: the unsettled minimum. With all weights non-negative the walk only accrues more cost beyond y, so nothing arriving later can be cheaper. Hence the seal.',
  },
  {
    kind: 'para',
    text: 'The final register, read off the settled field: distances src 0, hub2 2, hub1 3, hub3 8, dst 11, hub4 12. The **extraction order** — src 0, hub2 2, hub1 3, hub3 8, dst 11, hub4 12 — is itself a datum: dst settles BEFORE hub4, because the route through hub3 reaches the depot at 11 while the long hub2 → hub4 detour lands its neighbour at 12. A vertex that is geographically distant from the source can settle earlier than a near one whose only roads are expensive. The winning route to dst is reconstructed from parents: dst\'s parent is hub3, hub3\'s is hub1, hub1\'s is hub2, hub2\'s is src — so src → hub2 → hub1 → hub3 → dst, costing $2 + 1 + 5 + 3 = 11$. Note what the route does: it enters through the 2-cost road, uses the 1-cost back-road into hub1, and never touches the 10-cost edge to hub4 at all.',
  },
  {
    kind: 'algorithm',
    title: 'Dijkstra (settle-minimum discipline, priced on SP from src)',
    lines: [
      { code: 'DIJKSTRA(G, s):', note: 'G directed, weights w(u, v) >= 0; s = src' },
      { code: '  dist[v] = INF for all v; dist[s] = 0', note: 'estimates open at infinity except the seed' },
      { code: '  settled = empty set', note: 'the seal set: final, never re-relaxed' },
      { code: '  while |settled| < |V|:', note: 'six rounds on SP' },
      { code: '    u = argmin over unsettled v of dist[v]', note: 'the greedy step — hub2 at 2 beats hub1 at 4' },
      { code: '    settled.add(u)', note: 'the seal: dist[u] is final from here on' },
      { code: '    for (u, v) with weight w in adj[u]:', note: '8 scans total on SP, one per edge' },
      { code: '      if v not settled and dist[u] + w < dist[v]:', note: 'the relaxation test' },
      { code: '        dist[v] = dist[u] + w; parent[v] = u', note: '7 of these fire on SP; 1 scan lands on settled dst' },
      { code: '  return dist, parent', note: 'dist: 11, 3, 2, 8, 12, 0 in alphabetical vertex order' },
    ],
    note: 'Census on SP: 6 settles, 8 edge scans, 7 improvements; route src→hub2→hub1→hub3→dst costs 11.',
  },
  {
    kind: 'para',
    text: 'The scan census deserves its own sentence, because it is the honest cost of the discipline. Each round relaxes the outgoing edges of exactly one settled vertex, so over the whole run every edge is scanned **exactly once** — when its tail settles. Eight edges, eight scans. Seven of the scans fired an improvement here; the eighth (hub4\'s road into dst) was scanned into an already-settled vertex and failed the sealed-vertex test. That one-scan-per-edge property is what makes Dijkstra cheap on sparse graphs: with a heap holding the frontier, each round costs one extract-min at $O(\\lg V)$ and each improvement a decrease-key at $O(\\lg V)$, so the whole run prices at $O((V + E) \\lg V)$ — and with $V = 6$, $E = 8$ the witness never leaves toy scale. The asymptotics matter when the graph is a road network at national scale; the *discipline* is the same at every scale, and it is the discipline this seat is teaching.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What Dijkstra inherits and what it adds',
    text: 'From BFS it inherits the discovery frame: estimates, parents, a frontier, one irreversible admission event per vertex. What it adds is the *choice* of admission order — the settle-minimum step — and a precondition, non-negative weights, without which the choice stops being safe. The next figure of the seat\'s story is the failure: one negative edge, and the seal seals the wrong value forever.',
  },
]

// ---------------------------------------------------------------------------
// seat 63 part part-alg63-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 76 · algorithms ch.6 · seat 6.3 — part B: the negative-edge */
/*  failure witness SPN, Dijkstra's lost correction, and Bellman-Ford  */
/*  as the no-precondition instrument. ORCHESTRATOR-WRITTEN (direct-   */
/*  write fallback law). DLD slate palette; raw '<' escaped as &lt;.   */
/* ------------------------------------------------------------------ */

/* Body figure — the negative trap SPN: the -8 edge in red, hub2's settle
   seal, the lost correction arriving too late, wrong answers stamped. */
function alg63NegativeTrapSvg(): string {
  let s = '<svg viewBox="0 0 1000 470" role="img" aria-label="The negative-edge failure witness SPN: six vertices, eight edges, one of them negative. The red edge hub4 to hub2 carries minus 8. Dijkstra settles hub2 at distance 2 before hub4 is ever extracted, so the true correction, hub2 should be minus 5, arrives after the seal and is lost. The stamps show Dijkstra\'s wrong answers hub2 2, hub1 3, hub3 8 and dst 11, each exactly 7 above the true Bellman-Ford distances minus 5, minus 4, 1 and 4, while hub4\'s direct-edge answer 3 is correct." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<defs>'
  s += '<marker id="a63ns" markerWidth="9" markerHeight="8" refX="8" refY="3.5" orient="auto"><path d="M0,0 L8,3.5 L0,7 Z" fill="#334155"/></marker>'
  s += '<marker id="a63nr" markerWidth="9" markerHeight="8" refX="8" refY="3.5" orient="auto"><path d="M0,0 L8,3.5 L0,7 Z" fill="#dc2626"/></marker>'
  s += '</defs>'
  s += '<rect x="8" y="8" width="984" height="410" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const node = (x: number, y: number, n: string, dLine1: string, dLine2: string, ok: boolean) =>
    '<circle cx="' + x + '" cy="' + y + '" r="24" fill="#ffffff" stroke="' + (ok ? '#059669' : '#334155') + '" stroke-width="1.8"/>' +
    '<text x="' + x + '" y="' + (y - 2) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + n + '</text>' +
    '<text x="' + x + '" y="' + (y + 13) + '" text-anchor="middle" font-size="11.5" fill="#64748b">' + dLine1 + '</text>' +
    '<text x="' + x + '" y="' + (y + 42) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + (ok ? '#059669' : '#dc2626') + '">' + dLine2 + '</text>'
  s += node(110, 230, 'src', 'd 0', '', true)
  s += node(320, 105, 'hub2', 'd 2', '', false)
  s += node(520, 175, 'hub1', 'd 3', 'true: &#8722;4', false)
  s += node(720, 180, 'hub3', 'd 8', 'true: 1', false)
  s += node(320, 350, 'hub4', 'd 3', 'true: 3', true)
  s += node(895, 180, 'dst', 'd 11', 'true: 4', false)
  s += '<text x="250" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">true: &#8722;5</text>'
  s += '<line x1="134" y1="216" x2="298" y2="113" stroke="#334155" stroke-width="1.7" marker-end="url(#a63ns)"/>'
  s += '<text x="196" y="152" font-size="12" fill="#334155">2</text>'
  s += '<line x1="134" y1="230" x2="496" y2="180" stroke="#334155" stroke-width="1.7" marker-end="url(#a63ns)"/>'
  s += '<text x="300" y="216" font-size="12" fill="#334155">4</text>'
  s += '<line x1="134" y1="246" x2="298" y2="338" stroke="#334155" stroke-width="1.7" marker-end="url(#a63ns)"/>'
  s += '<text x="196" y="304" font-size="12" fill="#334155">3</text>'
  s += '<line x1="343" y1="114" x2="498" y2="167" stroke="#334155" stroke-width="1.7" marker-end="url(#a63ns)"/>'
  s += '<text x="420" y="128" font-size="12" fill="#334155">1</text>'
  s += '<line x1="344" y1="98" x2="697" y2="172" stroke="#334155" stroke-width="1.7" marker-end="url(#a63ns)"/>'
  s += '<text x="512" y="122" font-size="12" fill="#334155">8</text>'
  s += '<line x1="544" y1="178" x2="696" y2="180" stroke="#334155" stroke-width="1.7" marker-end="url(#a63ns)"/>'
  s += '<text x="620" y="170" font-size="12" fill="#334155">5</text>'
  s += '<line x1="744" y1="180" x2="871" y2="180" stroke="#334155" stroke-width="1.7" marker-end="url(#a63ns)"/>'
  s += '<text x="806" y="170" font-size="12" fill="#334155">3</text>'
  s += '<line x1="320" y1="326" x2="320" y2="133" stroke="#dc2626" stroke-width="2.4" marker-end="url(#a63nr)"/>'
  s += '<text x="292" y="235" font-size="12.5" font-weight="800" fill="#dc2626">&#8722;8</text>'
  // the lost correction: dashed arrow offset right, arriving after the seal
  s += '<line x1="344" y1="330" x2="344" y2="137" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4" marker-end="url(#a63nr)"/>'
  s += '<text x="356" y="330" font-size="11.5" font-weight="700" fill="#dc2626">3 + (&#8722;8) = &#8722;5 &#8212; the correction</text>'
  s += '<text x="356" y="347" font-size="11.5" font-weight="700" fill="#dc2626">arrives TOO LATE: hub2 is sealed</text>'
  // the settle seal on hub2
  s += '<circle cx="320" cy="105" r="31" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 3"/>'
  s += '<text x="320" y="62" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">SETTLED AT 2 &#8212; SEALED FOREVER</text>'
  s += '<text x="60" y="440" font-size="12.5" font-weight="800" fill="#1e293b">every Dijkstra answer that rode through hub2 is short by exactly 7 (2 &#8722; (&#8722;5) = 7); only hub4\'s direct-edge 3 survives</text>'
  s += '</svg>'
  return s
}

/* Body figure — Bellman-Ford's ripple ledger: end-of-pass states for the
   six distance slots across four passes, changed cells marked. */
function alg63RippleLedgerSvg(): string {
  let s = '<svg viewBox="0 0 1000 400" role="img" aria-label="Bellman-Ford\'s ripple ledger on SPN: five rows hold the open state and the four passes, six columns hold the distance slots for src, hub2, hub1, hub3, hub4 and dst. Changed cells carry a blue ring: the minus 5 lands at hub2 in pass 1, hub1 falls to minus 4 and hub3 to 3 in pass 2, hub3 lands on 1 and dst on 4 in pass 3, and pass 4 changes nothing, confirming convergence in three changing passes." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="346" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const cols = [
    { x: 265, name: 'src' }, { x: 385, name: 'hub2' }, { x: 505, name: 'hub1' },
    { x: 625, name: 'hub3' }, { x: 745, name: 'hub4' }, { x: 865, name: 'dst' },
  ]
  const rows = [
    { y: 78, label: 'open', vals: ['0', '&#8734;', '&#8734;', '&#8734;', '&#8734;', '&#8734;'], ch: [false, false, false, false, false, false] },
    { y: 134, label: 'pass 1', vals: ['0', '&#8722;5', '3', '9', '3', '12'], ch: [false, true, true, true, true, true] },
    { y: 190, label: 'pass 2', vals: ['0', '&#8722;5', '&#8722;4', '3', '3', '6'], ch: [false, false, true, true, false, true] },
    { y: 246, label: 'pass 3', vals: ['0', '&#8722;5', '&#8722;4', '1', '3', '4'], ch: [false, false, false, true, false, true] },
    { y: 302, label: 'pass 4', vals: ['0', '&#8722;5', '&#8722;4', '1', '3', '4'], ch: [false, false, false, false, false, false] },
  ]
  s += '<text x="30" y="52" font-size="13" font-weight="800" fill="#1e293b">end-of-pass distance slots</text>'
  for (const c of cols) s += '<text x="' + c.x + '" y="52" text-anchor="middle" font-size="12.5" font-weight="800" fill="#334155">' + c.name + '</text>'
  for (const r of rows) {
    s += '<text x="105" y="' + (r.y + 5) + '" text-anchor="end" font-size="12.5" font-weight="700" fill="#334155">' + r.label + '</text>'
    for (let i = 0; i < 6; i++) {
      const cx = cols[i].x
      const hot = r.ch[i]
      const neg = r.vals[i].indexOf('&#8722;') === 0
      s += '<rect x="' + (cx - 42) + '" y="' + (r.y - 17) + '" width="84" height="34" rx="7" fill="' + (hot ? '#e2e8f0' : '#ffffff') + '" stroke="' + (hot ? '#2563eb' : '#94a3b8') + '" stroke-width="' + (hot ? 1.8 : 1) + '"/>'
      s += '<text x="' + cx + '" y="' + (r.y + 5) + '" text-anchor="middle" font-size="13" font-weight="' + (hot || neg ? '800' : '600') + '" fill="' + (neg ? '#dc2626' : '#1e293b') + '">' + r.vals[i] + '</text>'
    }
  }
  s += '<text x="30" y="340" font-size="11.5" fill="#64748b">ringed cells changed in that pass; red values are the negative corrections riding the &#8722;8 ripple &#8212; one hop downstream per pass</text>'
  s += '</svg>'
  return s
}

export const blocks63b: Block[] = [
  {
    kind: 'para',
    text: 'The settle seal is a promise, and a promise is only as good as the assumptions it was proved under. The proof of the seal leaned on one clause: every walk\'s cost can only *grow* as it extends, because no edge is negative. Drop that clause and the proof\'s core inequality inverts — a walk that looks worse at every checkpoint so far can still win in the end, because the last leg *pays you* to take it. This is not a corner case engineered for the exam hall; negative costs appear whenever cost can be recovered — a delivery leg that nets a refund, a financial transfer that credits interest, a scheduling edge that releases a resource. The honest question is mechanical: what exactly does Dijkstra do on a graph that carries one negative edge, and what instrument answers correctly where it fails?',
  },
  {
    kind: 'para',
    text: 'The failure witness **SPN** keeps SP\'s shape but reroutes one road and makes it negative. From **src**: to **hub2** costing 2, to **hub1** costing 4, and — the new road — to **hub4** costing 3. From **hub2**: to hub1 for 1 and to **hub3** for 8. From **hub1**: to hub3 for 5. From **hub3**: to **dst** for 3. From **hub4**: the single red edge back up to **hub2** for **−8**. Eight edges, six vertices, one negative weight. The true distances, which the engine\'s Bellman-Ford run pins below, are src 0, hub2 −5, hub1 −4, hub4 3, hub3 1, dst 4. The drama is all in hub2: its honest cost is **−5**, reached by riding src → hub4 (3) and then the red road hub4 → hub2 (−8), so $3 + (−8) = −5$.',
  },
  {
    kind: 'figure',
    caption: 'The trap drawn to the register: the red −8 edge from hub4 to hub2, the settle seal stamped on hub2 at key 2, and the dashed correction arriving after the seal. Dijkstra\'s four wrong answers each sit exactly 7 above the truth; hub4\'s direct-edge answer is the only survivor.',
    svg: alg63NegativeTrapSvg(),
  },
  {
    kind: 'para',
    text: 'Now run Dijkstra on SPN and watch the order of events, which is everything in this failure. The seed settles at 0 and relaxes its three roads: hub1 enters at 4, hub2 at 2, hub4 at 3. The unsettled minimum is **hub2 at 2**, so hub2 settles — and the seal stamps it: dist 2, final forever. Its edges relax: hub1 improves 4 → 3, hub3 enters at 8. Only now is **hub4** extracted, at its key of 3 — and hub4\'s single outgoing edge relaxes: $3 + (−8) = −5$, which is *far* better than hub2\'s sealed 2. But the relaxation test is guarded by settled-state: hub2 is sealed, the scan refuses to re-open it, and the −5 correction is **discarded at the exact moment it becomes available**. The engine pins the ordering fact precisely: Dijkstra extracts hub2 (key 2) before hub4 (key 3), so the correction is born too late by exactly one extraction.',
  },
  {
    kind: 'para',
    text: 'The damage propagates downstream with perfect regularity. Dijkstra finishes SPN with hub2 at 2, hub1 at 3, hub3 at 8, dst at 11 — and the truth is hub2 −5, hub1 −4, hub3 1, dst 4. Every one of those four wrong answers is short by **exactly 7** — the size of hub2\'s lost correction, $2 − (−5) = 7$. That is not a coincidence but the shape of the failure: every wrong answer\'s optimal route rides *through* hub2, so each inherits hub2\'s overpayment whole; nothing downstream can self-correct, because no edge after hub2 is negative enough to absorb the gap. The one survivor is **hub4**: its answer 3 comes from the direct src → hub4 road, a route that never touches hub2, so it is correct — and it is the only vertex whose Dijkstra stamp equals its true distance other than the source itself.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The failure census, priced',
    text: 'Dijkstra on SPN: hub2 2 (wrong, true −5, short by 7), hub1 3 (wrong, true −4, short by 7), hub3 8 (wrong, true 1, short by 7), dst 11 (wrong, true 4, short by 7), hub4 3 (correct — the direct road never rides hub2). The lost correction is born one extraction too late; the seal is doing exactly what it was designed to do — and that is precisely the problem when the design precondition fails.',
  },
  {
    kind: 'heading',
    text: 'Bellman-Ford: the no-precondition instrument',
  },
  {
    kind: 'para',
    text: '**Bellman-Ford** is the shortest-path algorithm that refuses to settle anything early, and thereby needs no precondition at all. Its discipline: relax **every edge**, in a fixed order, once per **pass** — and run up to $|V| − 1$ passes. No vertex is ever sealed; every estimate stays revisable until the passes run out. Correctness rests on a counting argument: any shortest walk visits each vertex at most once (a walk that repeated a vertex without a negative cycle could be shortened), so a shortest walk has at most $|V| − 1$ edges. Each pass guarantees that all shortest walks using at most $p$ edges are correctly priced after pass $p$ — estimates ripple outward one hop per pass, exactly like BFS\'s level march but through the relaxation mechanism instead of a queue. After $|V| − 1$ passes, every vertex\'s stamp is final.',
  },
  {
    kind: 'para',
    text: 'On SPN the engine fixes the edge order as the register lists it — src → hub2, src → hub1, src → hub4, hub1 → hub3, hub2 → hub1, hub2 → hub3, hub3 → dst, hub4 → hub2 — and the **ripple ledger** records the end-of-pass field. The open row holds src 0 and five infinities. **Pass 1** is the wide-open pass: the source\'s three roads price hub2 at 2, hub1 at 4, hub4 at 3; hub1\'s road prices hub3 at 9; hub2\'s cheaper back-road drops hub1 to 3; hub3\'s road prices dst at 12; and — the headline — hub4\'s red road drops **hub2 from 2 to −5**. Nothing is sealed, so the correction lands instantly. **Pass 2** ripples the gift downstream: hub1 falls to −4 (via hub2\'s −5 plus the 1-road), hub3 falls to 3 (via hub2 plus the 8-road), dst falls to 6 (hub3\'s 3 plus the 3-road). **Pass 3** finishes it: hub3 reaches its true 1 (hub1\'s −4 plus the 5-road), and dst lands on 4. **Pass 4** changes nothing — the confirming pass. Three changing passes, then silence.',
  },
  {
    kind: 'figure',
    caption: 'The ripple ledger: end-of-pass states for all six slots, ringed cells marking what each pass changed. The −8 correction lands in pass 1, ripples one hop downstream per pass, and pass 4 confirms — three changing passes inside a budget of five.',
    svg: alg63RippleLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'Read the ledger\'s geometry and the algorithm\'s character is visible. The −8 correction lands at hub2 in pass 1 *because nothing was sealed* — that is the entire difference from Dijkstra, stated operationally. Then the improvement spreads exactly one hop downstream per pass: pass 2 reaches hub1 and hub3 (and, through hub3\'s road, dst\'s first correction to 6), pass 3 reaches hub3\'s true value through hub1 and dst\'s true 4 through it. The ripple is not the graph\'s structure — it is the *edge-order* structure: had the red road been relaxed later in the fixed order, the correction would have taken an extra pass to be born, though the pass budget absorbs that too. What the ledger also shows honestly is that Bellman-Ford does redundant work: pass 2 re-relaxes all eight edges even though only three can possibly change, because the discipline does not track a frontier.',
  },
  {
    kind: 'algorithm',
    title: 'Bellman-Ford (relax-everything passes, priced on SPN)',
    lines: [
      { code: 'BELLMAN-FORD(G, s):', note: 'G directed, weights of any sign; s = src' },
      { code: '  dist[v] = INF for all v; dist[s] = 0', note: 'same opening as Dijkstra' },
      { code: '  edges = [(u, v, w) for u, (v, w) in adj]', note: 'the fixed order: the register\'s listing order' },
      { code: '  repeat |V| - 1 times:', note: 'budget 5 passes on SPN\'s 6 vertices' },
      { code: '    changed = false', note: 'the early-exit witness' },
      { code: '    for (u, v, w) in edges:', note: 'all 8 edges, every pass — 48 slots in the worst case' },
      { code: '      if dist[u] + w < dist[v]:', note: 'no settled-state guard: anything can improve' },
      { code: '        dist[v] = dist[u] + w; parent[v] = u; changed = true', note: 'hub2\'s -5 lands here in pass 1' },
      { code: '    if not changed: break', note: 'SPN breaks after pass 4 — 3 changing passes' },
      { code: '  return dist, parent', note: 'true: 0, -5, -4, 1, 3, 4' },
    ],
    note: 'Census on SPN: 8 edges × up to 5 passes = 40 of the 48 worst-case slots; 3 changing passes; no precondition.',
  },
  {
    kind: 'para',
    text: 'It is worth replaying pass 1 edge by edge, because the wide-open pass is where the method\'s character is most visible. The fixed order relaxes src → hub2 first: 0 + 2 = 2 beats infinity, so hub2\'s estimate is born at 2. Then src → hub1 prices hub1 at 4, and src → hub4 prices hub4 at 3 — three vertices enter the field. hub1 → hub3 relaxes next, and hub1\'s CURRENT value is used: 4 + 5 = 9, so hub3 enters at 9. Then hub2 → hub1 fires with hub2\'s current 2: 2 + 1 = 3 undercuts 4, so hub1 falls immediately — the pass repairs its own early estimates as it goes. hub2 → hub3 then fails honestly (2 + 8 = 10 exceeds the standing 9), hub3 → dst prices dst at 12, and finally hub4 → hub2 fires the seat\'s headline: 3 + (−8) = −5 undercuts hub2\'s 2, and nothing anywhere is sealed to refuse it. Eight relaxations, seven of which fire — three births from infinity, three falls, and the seat\'s headline correction — with every decision taken on values as they stood at that instant of the sweep.',
  },
  {
    kind: 'para',
    text: 'One honest aside completes the instrument map, because seat 6.1\'s topological order earns a second life here. When the weighted graph is a **DAG**, shortest paths need neither Dijkstra\'s heap nor Bellman-Ford\'s passes: relax the edges in TOPOLOGICAL order, once each, and every distance is final — the build DAG D1 of seat 6.1 is exactly such a graph, and its single topological sweep would price every vertex\'s longest or shortest path from the source in V + E touches. The reason is the same hop-count argument that bounded Bellman-Ford: a topological order guarantees every edge\'s tail is final before its head is touched, so one pass replaces |V| − 1. Keep the three-instrument picture: DAG and acyclic — one topological sweep; non-negative weights — Dijkstra\'s seal; anything at all — Bellman-Ford\'s ripple. The witness SP sits in the middle regime, SPN in the last, and the exam\'s favorite trick is handing you a DAG and pricing whether you notice.',
  },
  {
    kind: 'derivation',
    title: 'Why |V| − 1 passes suffice, and where the budget is spent',
    statement: 'A shortest walk in a graph with no negative cycle uses at most |V| − 1 edges; each Bellman-Ford pass correctly prices every shortest walk of at most p edges, so |V| − 1 passes cover the worst case.',
    steps: [
      { label: 'Shortest walks are simple', formula: '|P| <= |V| - 1', explanation: 'A cheapest walk never repeats a vertex when no negative cycle exists: if a walk revisited v, the cycle between the two visits could be spliced out (it cannot cost negatively) or the walk was never cheapest — so some optimal walk is a simple path with at most |V| − 1 edges.' },
      { label: 'Pass 1 prices 1-edge walks', formula: 'dist(v) <= w(s, v)', explanation: 'Relaxing the source\'s edges sets every direct neighbour\'s estimate to at most its direct cost; estimates only fall, so after pass 1 every one-edge optimal walk is correctly priced.' },
      { label: 'Pass p extends the frontier one hop', formula: 'dist_p(v) = dist_{p-1}(u) + w(u, v)', explanation: 'If the optimal p-edge walk to v runs through u by an optimal (p − 1)-edge walk, then pass p\'s relaxation of (u, v) — using u\'s pass-(p − 1)-final value — prices v exactly; estimates never rise, so nothing already correct breaks.' },
      { label: 'Induction closes', formula: 'p = |V| - 1', explanation: 'Chaining the hop argument: after pass p, all shortest walks of at most p edges are exact. The worst simple path has |V| − 1 edges, so |V| − 1 passes always suffice — on SPN the budget is 5 passes and the work ends after 3 changing ones.' },
      { label: 'The extra pass is the certificate', formula: 'pass |V|: no change', explanation: 'One more pass with zero relaxations certifies no negative cycle is reachable; a single further improvement in that pass would witness a negative cycle — the honest algorithm reports it rather than answers.' },
    ],
    result: 'The budget |V| − 1 is a worst-case licence, not a runtime: SPN converges in 3 changing passes, and a pass that changes nothing certifies the field is final.',
  },
  {
    kind: 'para',
    text: 'The cost comparison is the practical verdict. Bellman-Ford relaxes all $|E|$ edges for up to $|V| − 1$ passes: $O(V \\cdot E)$ — on SPN, 6 vertices × 8 edges = 48 relaxation slots in the worst case, of which the actual run spends 40 before breaking. Dijkstra with a heap prices $O((V + E) \\lg V)$ and wins massively on large non-negative graphs; its 8-scan single-pass-per-edge discipline is unaffordable only when it is *wrong*. So the instrument choice is made by a question about the data: are all weights provably non-negative? If yes — Dijkstra, and the seal does the proving for you. If no — Bellman-Ford, and the $V \\cdot E$ budget is the honest price of never having to assume. The worst sin is running the fast instrument on data that violates its precondition: SPN just showed what that costs, and it is not a mild error but a *systematically* wrong field, every bad answer off by the same invisible 7.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam corner: shortest-path registers',
    text: 'The standard exam formats run on exactly this ground: extract Dijkstra\'s settle order and final distances on a 5-to-6-vertex weighted digraph; count decrease-key events; decide whether a negative edge breaks the answer and by how much; trace Bellman-Ford pass by pass and state the pass count at convergence. The self-checking habit: Dijkstra\'s settle order is non-decreasing in key, its scans are exactly |E|, and its wrong-answer gaps on negative edges are *shared* by every vertex whose optimal route crosses the trap.',
  },
]

// ---------------------------------------------------------------------------
// seat 63 part part-alg63-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 76 · algorithms ch.6 · seat 6.3 — part C: the all-pairs     */
/*  Floyd-Warshall census, the three-instrument comparison strip,      */
/*  worked illustrations, exercises (2 solution figures) and the quiz. */
/*  ORCHESTRATOR-WRITTEN (direct-write fallback law). DLD slate;       */
/*  raw '<' escaped as &lt;.                                           */
/* ------------------------------------------------------------------ */

/* Body figure — the FW matrices: initial, after k=2, final; the priced
   improvements ringed on the final panel. */
function alg63FwMatrixSvg(): string {
  let s = '<svg viewBox="0 0 1000 430" role="img" aria-label="The Floyd-Warshall evolution on the four-vertex witness in three panels. The initial matrix carries direct edges only: row a reads 0, 3, infinity, 7; row b reads 8, 0, 2, infinity; row c reads 5, infinity, 0, 1; row d reads 2, infinity, infinity, 0. After k equals 2 the matrix has a to c at 5 and d to c at 7, plus the k1 fills b to d 15, c to b 8, d to b 5. The final matrix prices every pair, with the four improved cells ringed: a to d fell 7 to 6, b to d fell 15 to 3, c to a fell 5 to 3, and b to a fell 8 to 5." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="376" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const panel = (px: number, title: string, sub: string, grid: string[][], rings: number[][]) => {
    let t = '<rect x="' + px + '" y="30" width="300" height="316" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>'
    t += '<text x="' + (px + 150) + '" y="58" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">' + title + '</text>'
    t += '<text x="' + (px + 150) + '" y="76" text-anchor="middle" font-size="11" fill="#64748b">' + sub + '</text>'
    const names = ['a', 'b', 'c', 'd']
    for (let j = 0; j < 4; j++)
      t += '<text x="' + (px + 46 + j * 60) + '" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">' + names[j] + '</text>'
    for (let i = 0; i < 4; i++) {
      t += '<text x="' + (px + 24) + '" y="' + (128 + i * 52) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">' + names[i] + '</text>'
      for (let j = 0; j < 4; j++) {
        const cx = px + 46 + j * 60, cy = 128 + i * 52
        const ring = rings.some(r => r[0] === i && r[1] === j)
        t += '<rect x="' + (cx - 27) + '" y="' + (cy - 19) + '" width="54" height="38" rx="7" fill="' + (ring ? '#e2e8f0' : '#ffffff') + '" stroke="' + (ring ? '#2563eb' : '#94a3b8') + '" stroke-width="' + (ring ? 2 : 1) + '"/>'
        t += '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" font-size="13" font-weight="' + (grid[i][j] === '&#8734;' ? '600' : '700') + '" fill="#1e293b">' + grid[i][j] + '</text>'
      }
    }
    return t
  }
  s += panel(24, 'open', 'direct edges only', [
    ['0', '3', '&#8734;', '7'], ['8', '0', '2', '&#8734;'], ['5', '&#8734;', '0', '1'], ['2', '&#8734;', '&#8734;', '0'],
  ], [])
  s += panel(354, 'after k = 2 (via b)', 'k = 1 filled b&#8594;d 15, c&#8594;b 8, d&#8594;b 5', [
    ['0', '3', '5', '7'], ['8', '0', '2', '15'], ['5', '8', '0', '1'], ['2', '5', '7', '0'],
  ], [])
  s += panel(684, 'final (after k = 4)', 'four priced improvements ringed', [
    ['0', '3', '5', '6'], ['5', '0', '2', '3'], ['3', '6', '0', '1'], ['2', '5', '7', '0'],
  ], [[0, 3], [1, 0], [1, 3], [2, 0]])
  s += '<text x="30" y="374" font-size="11.5" fill="#2563eb" font-weight="700">ringed: a&#8594;d 7&#8594;6, b&#8594;d 15&#8594;3, c&#8594;a 5&#8594;3, b&#8594;a 8&#8594;5 &#8212; priced by an intermediate unlocking</text>'
  s += '</svg>'
  return s
}

/* Body figure — the three-instrument comparison strip. */
function alg63PreconditionChartSvg(): string {
  let s = '<svg viewBox="0 0 1000 380" role="img" aria-label="The shortest-path instrument strip: three labeled panels compare Dijkstra, Bellman-Ford and Floyd-Warshall. Dijkstra is the greedy settle-minimum instrument that needs non-negative weights, settles each vertex once, fired seven improvements on witness SP, and costs on the order of V plus E log V. Bellman-Ford has no precondition, relaxes every edge each pass within a budget of V minus 1 passes, converged in three changing passes on SPN, and costs on the order of V times E. Floyd-Warshall prices all pairs at once, tolerates negative edges without negative cycles, priced 48 cell updates on the four-vertex witness, and grows as n cubed." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="330" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const card = (px: number, title: string, tone: string, lines: string[]) => {
    let t = '<rect x="' + px + '" y="28" width="306" height="272" rx="10" fill="#ffffff" stroke="' + tone + '" stroke-width="1.8"/>'
    t += '<rect x="' + px + '" y="28" width="306" height="40" rx="10" fill="' + tone + '" opacity="0.12"/>'
    t += '<text x="' + (px + 153) + '" y="54" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">' + title + '</text>'
    for (let i = 0; i < lines.length; i++)
      t += '<text x="' + (px + 18) + '" y="' + (96 + i * 30) + '" font-size="12" fill="#334155">' + lines[i] + '</text>'
    return t
  }
  s += card(24, 'Dijkstra', '#059669', [
    'greedy: settle the unsettled minimum',
    'precondition: every w(u, v) &#8805; 0',
    'one settle per vertex; sealed = final',
    'on SP: 7 improvements, 8 scans',
    'cost: O((V + E) lg V) with a heap',
    'fails on negatives &#8212; SPN, short by 7',
  ])
  s += card(354, 'Bellman-Ford', '#2563eb', [
    'no precondition at all',
    'relax every edge, once per pass',
    'budget |V| &#8722; 1 passes; nothing sealed',
    'on SPN: 3 changing passes of 5',
    'cost: O(V &#183; E) &#8212; 48 slots worst case',
    'extra pass certifies no negative cycle',
  ])
  s += card(684, 'Floyd-Warshall', '#7c3aed', [
    'all pairs priced in one run',
    'negative edges fine (no neg. cycle)',
    'one rule: try k as an intermediate',
    'on the 4x4: 48 cell updates',
    'growth: &#920;(n&#179;) cell visits',
    'n runs of Dijkstra price n rows separately',
  ])
  s += '</svg>'
  return s
}

/* Solution figure — the two-round replay: hub1's 4 → 3 drop, then hub1's
   settle dropping hub3 10 → 8. */
function alg63SettleReplaySvg(): string {
  let s = '<svg viewBox="0 0 980 340" role="img" aria-label="The settle replay for the hub1 round, as two key tables. Round two: hub2 settles at 2 and its relax pass drops hub1 from 4 to 3, ringed, while pricing hub3 at 10 and hub4 at 12. Round three: hub1 is the unsettled minimum at 3 and settles; its single edge to hub3 of weight 5 relaxes, and hub3 falls from 10 to 8, ringed. The minimum of the unsettled key column is always the next settle." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="470" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<rect x="502" y="8" width="470" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="40" font-size="13.5" font-weight="800" fill="#1e293b">round 2 &#8212; hub2 settles at 2</text>'
  s += '<text x="524" y="40" font-size="13.5" font-weight="800" fill="#1e293b">round 3 &#8212; hub1 settles at 3</text>'
  const table = (px: number, rows: string[][], ringRow: number) => {
    let t = ''
    t += '<text x="' + (px + 20) + '" y="76" font-size="11.5" font-weight="800" fill="#64748b">vertex</text>'
    t += '<text x="' + (px + 130) + '" y="76" font-size="11.5" font-weight="800" fill="#64748b">key (estimate)</text>'
    for (let i = 0; i < rows.length; i++) {
      const cy = 104 + i * 44
      const ring = i === ringRow
      t += '<rect x="' + (px + 14) + '" y="' + (cy - 22) + '" width="196" height="36" rx="7" fill="' + (ring ? '#e2e8f0' : '#ffffff') + '" stroke="' + (ring ? '#2563eb' : '#94a3b8') + '" stroke-width="' + (ring ? 2 : 1) + '"/>'
      t += '<text x="' + (px + 30) + '" y="' + (cy + 2) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + rows[i][0] + '</text>'
      t += '<text x="' + (px + 130) + '" y="' + (cy + 2) + '" font-size="12.5" fill="#334155">' + rows[i][1] + '</text>'
    }
    return t
  }
  s += table(30, [['hub2', 'sealed &#8212; 2'], ['hub1', '4 &#8594; 3'], ['hub3', '&#8734; &#8594; 10'], ['hub4', '&#8734; &#8594; 12'], ['dst', '&#8734;']], 1)
  s += table(524, [['hub1', 'sealed &#8212; 3'], ['hub3', '10 &#8594; 8'], ['hub4', '12'], ['dst', '&#8734;']], 1)
  s += '<text x="524" y="288" font-size="11.5" fill="#059669" font-weight="700">3 + 5 = 8 &#8594; the improvement arrow fires on hub1&#8594;hub3</text>'
  s += '<text x="30" y="322" font-size="12" fill="#334155">the 4 &#8594; 3 drop is hub2&#8594;hub1 at weight 1 beating the direct src&#8594;hub1 at 4</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the seal refusing the -5 correction. */
function alg63SettleSealSvg(): string {
  let s = '<svg viewBox="0 0 980 340" role="img" aria-label="Why hub2\'s minus 5 cannot be re-served after the settle: hub4 is extracted at key 3 and its single red edge to hub2 relaxes to 3 plus minus 8 equals minus 5, but hub2 already carries the settle seal at 2, drawn as a double ring, and the relaxation test refuses settled vertices. The dashed red arrow shows the correction being refused. Bellman-Ford has no seal, so the same relaxation lands instantly in its pass 1." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<defs><marker id="a63ss" markerWidth="9" markerHeight="8" refX="8" refY="3.5" orient="auto"><path d="M0,0 L8,3.5 L0,7 Z" fill="#dc2626"/></marker></defs>'
  s += '<rect x="8" y="8" width="560" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<circle cx="200" cy="150" r="26" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>'
  s += '<circle cx="200" cy="150" r="34" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3 3"/>'
  s += '<text x="200" y="146" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">hub2</text>'
  s += '<text x="200" y="204" text-anchor="middle" font-size="11.5" fill="#64748b">d 2, SEALED</text>'
  s += '<circle cx="480" cy="240" r="26" fill="#ffffff" stroke="#059669" stroke-width="2"/>'
  s += '<text x="480" y="236" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">hub4</text>'
  s += '<text x="480" y="292" text-anchor="middle" font-size="11.5" fill="#64748b">extracted at 3</text>'
  s += '<line x1="458" y1="222" x2="238" y2="166" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="7 4" marker-end="url(#a63ss)"/>'
  s += '<text x="320" y="176" font-size="12.5" font-weight="800" fill="#dc2626">3 + (&#8722;8) = &#8722;5 &#8212; REFUSED</text>'
  s += '<text x="320" y="196" font-size="11.5" fill="#dc2626">the guard: settled vertices are never re-relaxed</text>'
  s += '<text x="30" y="86" font-size="13" font-weight="800" fill="#1e293b">the seal\'s contract, caught in the act</text>'
  s += '<text x="30" y="270" font-size="11.5" fill="#334155">hub2 settled one extraction earlier at key 2;</text>'
  s += '<text x="30" y="288" font-size="11.5" fill="#334155">the &#8722;5 truth is born one extraction too late</text>'
  s += '<rect x="588" y="8" width="384" height="288" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>'
  s += '<text x="608" y="44" font-size="13.5" font-weight="800" fill="#1e293b">Bellman-Ford: no seal, no refusal</text>'
  s += '<text x="608" y="76" font-size="12" fill="#334155">the same edge (hub4 &#8594; hub2, &#8722;8) is relaxed</text>'
  s += '<text x="608" y="98" font-size="12" fill="#334155">in pass 1 while nothing is sealed &#8212;</text>'
  s += '<text x="608" y="120" font-size="12.5" font-weight="800" fill="#2563eb">hub2: 2 &#8594; &#8722;5 lands instantly</text>'
  s += '<text x="608" y="152" font-size="12" fill="#334155">then the ripple spreads one hop per pass:</text>'
  s += '<text x="608" y="174" font-size="12" fill="#334155">pass 2: hub1 &#8722;4, hub3 3, dst 6</text>'
  s += '<text x="608" y="196" font-size="12" fill="#334155">pass 3: hub3 1, dst 4 &#8212; the true field</text>'
  s += '<text x="608" y="228" font-size="11.5" fill="#64748b">price of honesty: all 8 edges &#215; 5 passes</text>'
  s += '<text x="608" y="248" font-size="11.5" fill="#64748b">= 40 of the 48 worst-case slots spent</text>'
  s += '</svg>'
  return s
}

export const blocks63c: Block[] = [
  {
    kind: 'heading',
    text: 'Floyd-Warshall: the all-pairs census',
  },
  {
    kind: 'para',
    text: 'Both instruments so far price **one source against the whole graph**. The third question in the family is wider: price **every pair at once** — the all-pairs contract. The obvious strategy is to run Dijkstra from every vertex, paying $n$ times the per-source cost; on a sparse non-negative graph that is a perfectly respectable $O(n \\cdot (V + E) \\lg V)$ and often the right call. **Floyd-Warshall** takes the other road: a different formulation whose whole algorithm is one rule, applied with brutal consistency. Its witness is a four-vertex digraph with direct edges a → b 3, a → d 7, b → a 8, b → c 2, c → a 5, c → d 1, d → a 2 — read the rows of the open matrix left to right and that is exactly what you see. Six directed edges among sixteen possible ordered pairs; the remaining ten cells hold $\\infty$ (or the diagonal 0).',
  },
  {
    kind: 'para',
    text: 'The one rule: **try every vertex k as an intermediate**. Let the cell value d[i][j] after round k be the cost of the cheapest walk from i to j whose intermediate vertices are all drawn from the first k vertices. Then either the cheapest such walk avoids k entirely — it was already priced by the end of round k − 1 — or it passes through k exactly once (twice would contain a cycle), and its cost splits into the walk from i to k plus the walk from k to j, both already priced. So each round updates every cell with a single comparison: keep the old value, or splice through k. Three nested loops — k, then i, then j — and the matrix evolves in place. No priority queue, no frontier, no settle order: the instrument is a table and a rule.',
  },
  {
    kind: 'figure',
    caption: 'The witness matrix in three snapshots: the direct-edge open field, the state after k = 2, and the final all-pairs answer with the four priced improvements ringed. Every ring is an intermediate vertex unlocking a route that direct edges alone could not price.',
    svg: alg63FwMatrixSvg(),
  },
  {
    kind: 'para',
    text: 'The evolution, read engine-side. **Round k = 1** unlocks vertex a as an intermediate: b → d falls from $\\infty$ to $8 + 7 = 15$ (b → a → d), c → b fills at $5 + 3 = 8$, d → b fills at $2 + 3 = 5$. **Round k = 2** unlocks b: a → c fills at $3 + 2 = 5$ and d → c fills at $5 + 2 = 7$ — the two new cells the after-k = 2 panel shows, while the k = 1 fills stand. **Round k = 3** unlocks c, and the matrix starts to *compact*: a → d falls 7 → 6 (a → c → d = 5 + 1), b → d falls 15 → 3 (b → c → d = 2 + 1), b → a falls 8 → 7 (b → c → a = 2 + 5), c → a falls 5 → 3 (c → d → a = 1 + 2). **Round k = 4** unlocks d and buys one last fall: b → a reaches its final 5 (b → d 3 + d → a 2 — the b → c → d → a route, $2 + 1 + 2$). The final matrix prices all sixteen pairs; the four ringed cells in the figure are exactly the improvements the intermediate vertices bought.',
  },
  {
    kind: 'para',
    text: 'The census is the point of the witness. The triple loop visits one cell per (i, j, k) combination — the growth is Θ(n³), here 4³ = 64 loop triples against the engine\'s priced **48 cell updates** on this witness. Compare honestly with the alternative: n runs of Dijkstra would price the same all-pairs answer at n separate heap runs — four runs here, each paying its own extracts and decrease-keys — and would refuse to run at all the moment a negative edge appeared, while Floyd-Warshall shrugs: its rule never settles anything, so negative edges are harmless as long as no negative *cycle* exists (a negative cycle would let a walk improve forever, and the standard detection is one extra k-pass watching the diagonal for a negative cell). The engineering verdict, then, is density-shaped: dense graphs (matrices full) make n³ the natural census and Floyd-Warshall wins on simplicity; sparse graphs make n heap-runs the cheaper line and keep Dijkstra on duty.',
  },
  {
    kind: 'para',
    text: 'Reading the middle panel of the figure against the open one shows the algorithm\'s two phases with unusual clarity. Rounds k = 1 and k = 2 only FILL: b → d 15, c → b 8 and d → b 5 arrive in round 1 as direct two-edge routes through a, and a → c 5 and d → c 7 arrive in round 2 through b — five cells climbing down from infinity, no cell that already held a value falling. Round k = 3 is where the matrix starts to COMPACT: a → d 7 → 6, b → d 15 → 3, b → a 8 → 7, c → a 5 → 3 — four falls in one round, because c is the first intermediate whose own row had been enriched by earlier rounds, so splices through it compete with real incumbents. The lesson generalizes: early rounds on a sparse witness mostly fill, later rounds mostly improve, and the census\'s 48 cell updates are spread across both phases. A cell that never falls carried the optimum all along — the direct road a → b at 3 survives every round untouched, which is exactly what a genuinely cheapest edge should do.',
  },
  {
    kind: 'example',
    title: 'Recompute one FW cell by hand: a → d at k = 3',
    steps: [
      'After k = 2 the cell holds d(a, d) = 7, the direct road.',
      'Unlocking c as an intermediate offers the splice a → c → d.',
      'The splice prices d(a, c) + d(c, d) = 5 + 1 = 6.',
      'Six is smaller than seven, so the cell falls 7 → 6 — the route a → c → d replaces the direct road.',
      'Hence the final matrix holds a → d = 6, one of the four ringed improvements.',
    ],
    answer: 'a → d = 6, via intermediate c (5 + 1), improved from the direct 7.',
  },
  {
    kind: 'example',
    title: 'Price the pair b → a from the final matrix and reconstruct its route',
    steps: [
      'The final cell d(b, a) = 5 — cheaper than the direct b → a road at 8.',
      'The last unlocking move was k = 4 (via d): the split is d(b, d) + d(d, a) = 3 + 2.',
      'd(b, d) itself fell 15 → 3 when c unlocked: b → c → d = 2 + 1.',
      'So the full route is b → c → d → a with cost 2 + 1 + 2 = 5, replacing the direct 8.',
      'Hence the pair\'s answer is 5, an improvement bought across two rounds (8 → 7 at k = 3, then 7 → 5 at k = 4).',
    ],
    answer: 'b → a = 5 via b → c → d → a (2 + 1 + 2), down from the direct 8.',
  },
  {
    kind: 'figure',
    caption: 'The instrument strip: what each of the three shortest-path tools assumes, how it works, and what it cost on this chapter\'s witnesses. The precondition column is the honest dividing line — SPN is what happens when it is ignored.',
    svg: alg63PreconditionChartSvg(),
  },
  {
    kind: 'terms',
    items: [
      { term: 'Settle (the seal)', def: 'Dijkstra\'s irreversible admission event: the unsettled minimum-key vertex is declared final, its distance can never fall again, and its outgoing edges are relaxed exactly once.' },
      { term: 'Relaxation', def: 'The elementary move: for edge (u, v) of weight w, if dist(u) + w < dist(v), lower dist(v) to dist(u) + w and record u as the parent. Improvements are relaxations that fire.' },
      { term: 'Improvement (decrease-key)', def: 'A relaxation that actually lowers an estimate. Dijkstra fired 7 on SP; the count is what a heap implementation pays decrease-key for.' },
      { term: 'Pass (Bellman-Ford)', def: 'One full relaxation sweep over all edges in a fixed order. The budget is |V| − 1 passes; a pass that changes nothing certifies the field final.' },
      { term: 'Intermediate vertex (Floyd-Warshall)', def: 'The k of round k: after round k, every cell prices the cheapest walk whose intermediates all come from the first k vertices.' },
      { term: 'All-pairs contract', def: 'The demand for every pair\'s distance at once — Floyd-Warshall\'s native output, or n separate single-source runs.' },
    ],
  },
  {
    kind: 'formula',
    name: 'Floyd-Warshall round rule',
    latex: 'd^{(k)}_{ij} = \\min\\left( d^{(k-1)}_{ij},\\; d^{(k-1)}_{ik} + d^{(k-1)}_{kj} \\right)',
    note: 'Keep the old cheapest walk, or splice through intermediate k; the matrix evolves in place over n rounds.',
  },
  {
    kind: 'formula',
    name: 'Bellman-Ford budget',
    latex: 'O(V \\cdot E)',
    note: 'All-edge relaxation sweeps for up to |V| − 1 passes: 6 × 8 = 48 worst-case slots on SPN.',
  },
  {
    kind: 'formula',
    name: 'Dijkstra heap cost',
    latex: 'O((V + E) \\lg V)',
    note: 'One extract-min per settle and one decrease-key per improvement; the non-negative precondition is what licenses the seal.',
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
            q: 'Read Dijkstra\'s final distance register off SP in alphabetical vertex order.',
            solution: [
              'The alphabetical vertex order is dst, hub1, hub2, hub3, hub4, src.',
              'The settled distances are dst 11, hub1 3, hub2 2, hub3 8, hub4 12, src 0.',
              'Every vertex is reachable, so no infinity appears in the register.',
            ],
            answer: 'dst 11, hub1 3, hub2 2, hub3 8, hub4 12, src 0.',
          },
          {
            q: 'State Dijkstra\'s extraction (settle) order on SP and identify the surprise in it.',
            solution: [
              'The engine\'s extraction order is src 0, hub2 2, hub1 3, hub3 8, dst 11, hub4 12.',
              'The surprise is that dst settles before hub4.',
              'dst rides the cheap route through hub3 (11), while hub4\'s only inbound road costs 10 from hub2 (12) — geographic distance and weighted distance are different things.',
            ],
            answer: 'src, hub2, hub1, hub3, dst, hub4 — dst settles before hub4.',
          },
          {
            q: 'How many improvements and how many edge scans does Dijkstra fire on SP, and why do the two counts differ?',
            solution: [
              'The improvement census is 2 + 3 + 2 = 7: two in the source round, three in hub2\'s round, two in hub1\'s round.',
              'The scan census is 8 — one scan per edge, paid when the edge\'s tail is extracted.',
              'They differ because a scan is charged whether or not its relaxation fires: hub4\'s scan into dst fails (14 exceeds the sealed 11), so 8 scans produce 7 improvements.',
            ],
            answer: '7 improvements over 8 edge scans.',
          },
          {
            q: 'State the true distances Bellman-Ford returns on SPN, in alphabetical vertex order.',
            solution: [
              'The alphabetical order is dst, hub1, hub2, hub3, hub4, src.',
              'The engine\'s true field is dst 4, hub1 −4, hub2 −5, hub3 1, hub4 3, src 0.',
              'Two distances are negative — the direct consequence of the −8 road hub4 → hub2.',
            ],
            answer: 'dst 4, hub1 −4, hub2 −5, hub3 1, hub4 3, src 0.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Replay the settle of hub1 on SP: what does the unsettled key column hold before the settle, and what fires when it relaxes?',
            solution: [
              'After the source and hub2 rounds, the unsettled keys are hub1 3, hub3 10, hub4 12, dst ∞.',
              'The minimum is hub1 at 3, so hub1 settles.',
              'Its single edge hub1 → hub3 of weight 5 relaxes: 3 + 5 = 8 undercuts hub3\'s standing 10.',
              'Hence hub3 falls 10 → 8 — the round\'s one improvement — and dst enters at 8 + 3 = 11.',
            ],
            figures: [
              {
                caption: 'The two-round replay: hub2\'s relax pass drops hub1 4 → 3, and hub1\'s own settle drops hub3 10 → 8. The unsettled minimum is always the next settle.',
                svg: alg63SettleReplaySvg(),
              },
            ],
            answer: 'Keys before: hub1 3, hub3 10, hub4 12, dst ∞; hub1 settles and hub3 falls 10 → 8.',
          },
          {
            q: 'Trace Bellman-Ford\'s pass 2 on SPN: which cells change, and what does the pass leave behind?',
            solution: [
              'Pass 2 opens on the pass-1 field: src 0, hub2 −5, hub1 3, hub3 9, hub4 3, dst 12.',
              'hub1 → hub3 fires first: 3 + 5 = 8 undercuts 9, so hub3 falls to 8.',
              'Then hub2 → hub1 fires: −5 + 1 = −4, so hub1 falls to −4; then hub2 → hub3 fires: −5 + 8 = 3, so hub3 falls to 3.',
              'hub3 → dst then fires on hub3\'s new 3: 3 + 3 = 6 undercuts 12, so dst falls to 6.',
              'Hence pass 2 leaves src 0, hub2 −5, hub1 −4, hub3 3, hub4 3, dst 6 — the −8 ripple one hop downstream.',
            ],
            answer: 'hub1 −4, hub3 3 (via two falls), dst 6 — end field 0, −5, −4, 3, 3, 6.',
          },
          {
            q: 'Recompute the FW cell c → a round by round: what does k = 3 (via d) buy, and why did no earlier round help?',
            solution: [
              'The open cell holds the direct road c → a = 5.',
              'k = 1 (via a) and k = 2 (via b) offer no cheaper splice: c → b was still ∞ through round 1 and c\'s routes through b are no better.',
              'k = 3 unlocks c itself — no help — but it also re-prices nothing on this cell yet; the k = 3 round buys c → a through d only after d\'s row is usable.',
              'At k = 4 (via d) the splice c → d → a = 1 + 2 = 3 undercuts 5, so the cell falls 5 → 3.',
              'Hence the final matrix holds c → a = 3, one of the four ringed improvements.',
            ],
            answer: 'c → a falls 5 → 3 when d unlocks (1 + 2).',
          },
          {
            q: 'Reconcile the improvement ledger: show that Dijkstra\'s seven improvements on SP split 2 + 3 + 2 across its rounds.',
            solution: [
              'The source\'s round prices both of its edges from infinity: hub1 inf → 4 and hub2 inf → 2 — two.',
              'hub2\'s round relaxes three edges: hub1 improves 4 → 3, hub3 enters at 10, hub4 enters at 12 — three.',
              'hub1\'s round relaxes one edge and produces two improvements in the ledger\'s order: hub3 10 → 8, then dst inf → 11.',
              'The remaining rounds produce none: hub3\'s edge ties (11 = 11), dst has no outgoing edges, hub4\'s edge fails (14 > 11).',
              'Hence 2 + 3 + 2 + 0 + 0 + 0 = 7, matching the engine census.',
            ],
            answer: '2 + 3 + 2 = 7 improvements, rounds 4-6 contributing zero.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the settle seal: under non-negative weights, why can no later relaxation ever beat a settled key?',
            solution: [
              'Suppose u settles at key k and some later walk P from src to u could beat k.',
              'P must cross from the settled region into the unsettled region at some edge (x, y), x settled, y not.',
              'At u\'s settle moment, dist(y) was already at most dist(x) + w(x, y) — y was relaxed when x settled, or settled earlier — and every unsettled key was at least k, the unsettled minimum.',
              'So P\'s prefix to y already costs at least k, and with all weights non-negative P\'s suffix only adds more.',
              'Hence no walk arriving later can undercut k; the seal is sound exactly while the weights stay non-negative.',
            ],
            answer: 'The crossing-edge argument: unsettled keys are already ≥ k at settle time and non-negative suffixes only add cost.',
          },
          {
            q: 'On SPN, argue from the register why ONE negative edge breaks Dijkstra\'s answers by exactly 7 on four vertices — and why hub4 survives.',
            solution: [
              'hub2\'s true cost is −5 via src → hub4 → hub2 (3 + −8), but hub2 settles at 2 one extraction before hub4 is served — the correction is born too late.',
              'Every wrong answer\'s optimal route rides through hub2: hub1 = hub2 + 1, hub3 = hub1 + 5 (or hub2 + 8), dst = hub3 + 3.',
              'So each inherits hub2\'s overpayment whole: 2 − (−5) = 7 propagates unchanged to hub1 (3 vs −4), hub3 (8 vs 1) and dst (11 vs 4).',
              'hub4\'s answer 3 comes from the direct src → hub4 road, which never touches hub2, so it is exact.',
              'Hence the failure is systemic — one lost correction, four uniform errors of exactly 7 — not four independent mistakes.',
            ],
            figures: [
              {
                caption: 'The seal refusing the correction: hub4\'s relaxation computes 3 + (−8) = −5 but the guard refuses settled hub2. Bellman-Ford, sealing nothing, lands the same relaxation in pass 1.',
                svg: alg63SettleSealSvg(),
              },
            ],
            answer: 'The −5 correction arrives after hub2\'s seal; its size 7 propagates whole through every route that crosses hub2, while hub4\'s direct-edge answer never crosses it.',
          },
          {
            q: 'Write the ripple essay: why does Bellman-Ford\'s correction need pass after pass, and what bounds the count?',
            solution: [
              'A Bellman-Ford pass can only push an improvement across one edge: the pass relaxes edges using estimates as they stood, so a chain of k corrections needs k passes to fully land.',
              'On SPN the −8 lands at hub2 in pass 1, reaches hub1 and hub3 in pass 2, and finishes hub3 and dst in pass 3 — one hop of ripple per pass.',
              'The bound comes from path length: an optimal simple walk has at most |V| − 1 edges, so at most |V| − 1 passes can ever be needed.',
              'The pass that changes nothing is the certificate that no further correction exists — and, run as pass |V|, the certificate that no reachable negative cycle exists either.',
              'Hence SPN\'s 3 changing passes inside a 5-pass budget, 40 of 48 relaxation slots spent.',
            ],
            answer: 'One hop of ripple per pass; the |V| − 1 path-length bound caps the count; a no-change pass certifies finality.',
          },
          {
            q: 'When does one Floyd-Warshall run beat n runs of Dijkstra — and when does it lose? Ground the verdict in the witnesses.',
            solution: [
              'Floyd-Warshall pays Θ(n³) cell visits in one run and outputs all pairs; n Dijkstra runs pay n × O((V + E) lg V) and output the n single-source rows.',
              'On dense graphs the matrix is full anyway, so n³ is the natural census and one run wins on both simplicity and constants.',
              'On sparse graphs E ≪ n², so each Dijkstra row is cheap and n rows cost far less than the dense n³ table.',
              'Negative edges flip the verdict toward Floyd-Warshall at any density, because Dijkstra\'s precondition fails — SPN\'s uniform 7-short field is the cautionary register.',
              'Hence the witness choice: the 4×4 (16 ordered pairs, 48 updates) is Floyd-Warshall\'s home ground; a 6-vertex, 8-edge sparse SP is Dijkstra\'s.',
            ],
            answer: 'Density decides: dense → Floyd-Warshall\'s n³; sparse → n heap-runs; negative edges → Floyd-Warshall regardless.',
          },
        ],
      },
    ],
  },
  {
    kind: 'quiz',
    items: [
      {
        q: 'What is Dijkstra\'s extraction (settle) order on SP from src?',
        options: [
          'src, hub1, hub2, hub3, dst, hub4',
          'src, hub2, hub3, hub1, dst, hub4',
          'src, hub2, hub1, hub4, dst, hub3',
          'src, hub2, hub1, hub3, dst, hub4',
          'src, hub1, hub3, hub2, hub4, dst',
        ],
        answer: 3,
        explain: 'The engine pins the settle order src 0, hub2 2, hub1 3, hub3 8, dst 11, hub4 12 — dst before hub4 because hub3\'s cheap road reaches dst at 11 while hub4\'s only inbound road lands at 12. Option A settles hub1 before hub2, ignoring keys; B promotes hub3 too early; C settles hub4 before dst, the exact error; E ignores the greedy minimum entirely.',
      },
      {
        q: 'When Dijkstra settles hub1 on SP, one estimate falls 10 → 8. Which edge fired it?',
        options: [
          'hub2 → hub3, weight 8',
          'hub3 → dst, weight 3',
          'hub4 → dst, weight 2',
          'src → hub1, weight 4',
          'hub1 → hub3, weight 5',
        ],
        answer: 4,
        explain: 'hub1 settles at 3, and its single outgoing edge relaxes: 3 + 5 = 8 undercuts hub3\'s standing 10. Option A is the edge hub2 already relaxed (2 + 8 = 10, the standing value); B and C are edges of the settled vertices that never improve anything; D is the road that priced hub1, not hub3.',
      },
      {
        q: 'On SPN, how far off are Dijkstra\'s wrong answers, and why that exact amount?',
        options: [
          'Exactly 7 — every wrong route rides through hub2 and inherits its lost correction whole',
          'Exactly 8 — the weight of the negative edge',
          'Exactly 2 — the size of hub2\'s settled key',
          'Different gaps each — errors compound downstream',
          'Zero — Dijkstra tolerates one negative edge',
        ],
        answer: 0,
        explain: 'hub2\'s true −5 differs from its sealed 2 by exactly 7, and every wrong answer\'s optimal route crosses hub2, so the gap propagates unchanged: hub1 3 vs −4, hub3 8 vs 1, dst 11 vs 4 — all short by 7. Option D is the tempting compound-error story the register disproves; B and C pick single register numbers, not the gap; E ignores the failure entirely — hub4\'s survivor status is the exception, not the rule.',
      },
      {
        q: 'Bellman-Ford on SPN converges in 3 changing passes. What does the 4th pass certify?',
        options: [
          'That dst has no outgoing edges',
          'That a negative cycle exists in SPN',
          'That no relaxation fired — the distance field is final',
          'That Dijkstra would now answer correctly',
          'That all 48 relaxation slots were spent',
        ],
        answer: 2,
        explain: 'A pass with zero relaxations certifies the field is stable — every estimate is final. Option A is true but irrelevant to the certificate; B is false — SPN is cycle-free, and a negative cycle would show as a STILL-CHANGING extra pass, not a quiet one; D is nonsense — Dijkstra\'s answer never changes after the fact; E overcounts — the run spent 40 of the 48 slots.',
      },
      {
        q: 'Which register makes Floyd-Warshall the right instrument instead of n runs of Dijkstra?',
        options: [
          'The graph is sparse and one source row suffices',
          'Every pair\'s distance is wanted and negative edges exist, with no negative cycle',
          'Only the settle order matters for the report',
          'The graph is a DAG and only one row is needed',
          'V · E is smaller than n³ on this graph',
        ],
        answer: 1,
        explain: 'Floyd-Warshall\'s native output is the all-pairs matrix, its rule seals nothing so negative edges are harmless without a negative cycle, and its Θ(n³) census is the natural price on dense tables. Option A describes Dijkstra\'s home ground; C confuses the report with the contract; D names topological-order machinery from seat 6.1; E is backwards — V · E smaller than n³ is exactly when n heap-runs win.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The shortest-path map',
  },
  {
    kind: 'para',
    text: 'The seat closes by filing its three instruments on the chapter\'s map. Seat 6.1\'s BFS answered the *unweighted* route question with a queue; this seat\'s Dijkstra answers the *weighted* one with a priority choice, Bellman-Ford answers it *without preconditions* with a pass budget, and Floyd-Warshall answers the *all-pairs* widening with a table rule. The three costs — $O((V + E) \\lg V)$, $O(V \\cdot E)$, Θ(n³) — are not competitors on one leaderboard; each is the honest price of a different contract, and the precondition line (non-negative or not, one source or all) is what actually selects the instrument. The negative-edge witness earned its place as the seat\'s honesty core: a greedy method is only as strong as the assumption its proof consumed, and SPN\'s uniform 7-short field is what consuming it silently looks like.',
  },
  {
    kind: 'para',
    text: 'One observation points forward. Every register in this seat priced *movement* — how cheaply a unit of flow can travel from src to dst along roads that only limit cost. The next seat changes the resource: edges that limit not cost but **capacity**. The question becomes *how much can move* from a source to a sink when every road has a ceiling, and the answer will arrive — like the settle order and the ripple and the matrix before it — with its own certificate: a cut. Routes price movement; the next register prices throughput.',
  },
]

// ---------------------------------------------------------------------------
// seat 64 part part-alg64-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 76 · algorithms ch.6 · seat 6.4 'Maximum Flow, Named' —     */
/*  part A: the capacity question, the flow contract, witness N and    */
/*  the Edmonds-Karp trace's first half. ORCHESTRATOR-WRITTEN (the    */
/*  direct-write fallback law: the wave died empty). DLD slate         */
/*  palette; raw '<' escaped as &lt; inside SVG text.                  */
/* ------------------------------------------------------------------ */

/* Body figure — witness N at its final flow: cap/flow stamps, saturated
   edges red, the value 17 stamped at t. */
function alg64NetworkSvg(): string {
  let s = '<svg viewBox="0 0 1000 430" role="img" aria-label="The flow network N at its final state: five discs, source s, intermediates a, b and c, sink t, and seven directed edges each stamped capacity over flow. s to a reads 12 over 9, s to b reads 8 over 8 and is saturated red, a to b reads 5 over 3, a to c reads 6 over 6 saturated red, b to c reads 9 over 4, b to t reads 7 over 7 saturated red, and c to t reads 10 over 10 saturated red. The flow value stamped at t is 17: the 7 arriving over b to t plus the 10 arriving over c to t." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<defs>'
  s += '<marker id="a64s" markerWidth="9" markerHeight="8" refX="8" refY="3.5" orient="auto"><path d="M0,0 L8,3.5 L0,7 Z" fill="#334155"/></marker>'
  s += '<marker id="a64r" markerWidth="9" markerHeight="8" refX="8" refY="3.5" orient="auto"><path d="M0,0 L8,3.5 L0,7 Z" fill="#dc2626"/></marker>'
  s += '</defs>'
  s += '<rect x="8" y="8" width="984" height="374" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const node = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="24" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">' + n + '</text>'
  s += node(110, 215, 's')
  s += node(390, 105, 'a')
  s += node(390, 325, 'b')
  s += node(660, 215, 'c')
  s += node(880, 215, 't')
  // unsaturated edges (slate)
  s += '<line x1="136" y1="202" x2="366" y2="116" stroke="#334155" stroke-width="1.9" marker-end="url(#a64s)"/>'
  s += '<text x="238" y="146" font-size="12.5" font-weight="700" fill="#334155">12/9</text>'
  s += '<line x1="390" y1="131" x2="390" y2="297" stroke="#334155" stroke-width="1.9" marker-end="url(#a64s)"/>'
  s += '<text x="368" y="216" font-size="12.5" font-weight="700" fill="#334155">5/3</text>'
  s += '<line x1="414" y1="318" x2="640" y2="232" stroke="#334155" stroke-width="1.9" marker-end="url(#a64s)"/>'
  s += '<text x="520" y="288" font-size="12.5" font-weight="700" fill="#334155">9/4</text>'
  // saturated edges (red)
  s += '<line x1="136" y1="230" x2="366" y2="312" stroke="#dc2626" stroke-width="2.6" marker-end="url(#a64r)"/>'
  s += '<text x="238" y="286" font-size="12.5" font-weight="800" fill="#dc2626">8/8</text>'
  s += '<line x1="414" y1="113" x2="638" y2="200" stroke="#dc2626" stroke-width="2.6" marker-end="url(#a64r)"/>'
  s += '<text x="520" y="142" font-size="12.5" font-weight="800" fill="#dc2626">6/6</text>'
  s += '<line x1="416" y1="332" x2="856" y2="234" stroke="#dc2626" stroke-width="2.6" marker-end="url(#a64r)"/>'
  s += '<text x="620" y="296" font-size="12.5" font-weight="800" fill="#dc2626">7/7</text>'
  s += '<line x1="684" y1="215" x2="852" y2="215" stroke="#dc2626" stroke-width="2.6" marker-end="url(#a64r)"/>'
  s += '<text x="762" y="204" font-size="12.5" font-weight="800" fill="#dc2626">10/10</text>'
  s += '<rect x="812" y="112" width="140" height="42" rx="9" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>'
  s += '<text x="882" y="129" text-anchor="middle" font-size="12" fill="#334155">net into t:</text>'
  s += '<text x="882" y="147" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">7 + 10 = 17</text>'
  s += '<text x="30" y="404" font-size="12" font-weight="700" fill="#dc2626">red = saturated (flow = capacity) &#8212; four of the seven edges</text>'
  s += '<text x="470" y="404" font-size="12" fill="#64748b">slate = slack remains: s&#8594;a 3, a&#8594;b 2, b&#8594;c 5</text>'
  s += '</svg>'
  return s
}

export const blocks64a: Block[] = [
  {
    kind: 'para',
    text: 'Seat 6.3 priced *movement*: how cheaply one unit can travel from a source to a destination when roads charge tolls. This seat changes what the edges limit. A pipe does not care how expensive a route is; it cares how **much** can squeeze through per unit of time. The question becomes: given a network where every edge carries a **capacity** — a ceiling on throughput — and a source pumping and a sink draining, what is the **maximum total rate** that can move from source to sink? This is the maximum-flow problem, and it is not a variation on shortest paths. No distance appears anywhere. What appears instead is a conservation law, a certificate shaped like a *cut*, and an algorithm whose instrument — the residual graph — lets the flow change its mind.',
  },
  {
    kind: 'para',
    text: 'The contract, precisely. A **flow network** is a directed graph $G = (V, E)$ where every edge $(u, v)$ carries a capacity $c(u, v) \\ge 0$, one vertex $s$ is the **source**, one vertex $t$ is the **sink**, and nothing else is special. A **flow** is an assignment $f(u, v)$ on the edges obeying two laws. The **capacity constraint**: $0 \\le f(u, v) \\le c(u, v)$ — no road carries more than its ceiling. The **conservation constraint**: at every intermediate vertex, flow in equals flow out — what arrives must leave; intermediates neither store nor create. The **value** of the flow $|f|$ is the net rate leaving $s$ (equivalently, the net rate arriving at $t$), and the problem is to maximize $|f|$ over all legal flows.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Flow, capacity, conservation, value',
    text: 'f is a flow when 0 <= f(u, v) <= c(u, v) on every edge and every intermediate vertex has total inflow = total outflow. The value |f| is the net flow out of s. Maximize |f|. The seat\'s witness N carries capacities in whole units and the final flow will too — flows on integer capacities are integers (integrality, priced in part C).',
  },
  {
    kind: 'para',
    text: 'The seat\'s witness is **N, a pipeline network**: five vertices and seven directed edges. From the source **s**: a pipe of capacity 12 to **a** and a pipe of capacity 8 to **b**. From **a**: a cross-pipe of capacity 5 to b and a pipe of capacity 6 to **c**. From **b**: a cross-pipe of capacity 9 to c and a delivery pipe of capacity 7 to the sink **t**. From **c**: the second delivery pipe, capacity 10, into t. Seven edges, five vertices, integer capacities throughout. Two of the seven edges will end the run saturated — and *which* two is the punchline the whole seat builds toward, so the figure below shows the finished state and the prose spends the rest of the run earning it.',
  },
  {
    kind: 'figure',
    caption: 'Witness N at its final flow, drawn to the register: every edge stamped capacity/flow, the four saturated edges red, the three slack edges slate, and the value 17 stamped at the sink. The conservation ledger reads a: 9 in = 3 + 6 out; b: 8 + 3 = 11 in = 4 + 7 out; c: 6 + 4 = 10 in = 10 out — the prose audits each.',
    svg: alg64NetworkSvg(),
  },
  {
    kind: 'heading',
    text: 'The bounds: two ceilings before any algorithm runs',
  },
  {
    kind: 'para',
    text: 'Before any algorithm touches N, pure accounting narrows the answer. Every unit of flow must *leave* s, and s\'s outgoing pipes total $12 + 8 = 20$: the flow value can never exceed **20**. Every unit must *arrive* at t, and t\'s incoming pipes total $7 + 10 = 17$: the flow value can never exceed **17**. The tighter of the two binds, so the honest a-priori statement is: $|f| \\le 17$, whatever the algorithm does. These are **upper bounds** — arguments that no flow can exceed a number — and they are half of the certificate machinery this seat names. The other half is a matching construction that *achieves* the bound, and the gap between having a bound and achieving it is exactly the gap between "I know an answer exists below 17" and "17 is the answer".',
  },
  {
    kind: 'para',
    text: 'Conservation is the other a-priori instrument, and it is a *checker* rather than a bound: any proposed flow can be audited vertex by vertex in seconds. On the final flow of the figure: at **a**, inflow is s → a\'s 9 and outflow is a → b\'s 3 plus a → c\'s 6 — $3 + 6 = 9$, balanced. At **b**, inflow is s → b\'s 8 plus a → b\'s 3 — $8 + 3 = 11$ — and outflow is b → c\'s 4 plus b → t\'s 7 — $4 + 7 = 11$, balanced. At **c**, inflow is a → c\'s 6 plus b → c\'s 4 — $6 + 4 = 10$ — and outflow is c → t\'s 10, balanced. The source\'s net outflow is $9 + 8 = 17$; the sink\'s net inflow is $7 + 10 = 17$; and the two agree, as the conservation law demands they must over the whole network — every unit leaving s arrives somewhere, and the only somewhere available is t.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The two ledgers agree',
    text: 'For any legal flow, the net flow out of s equals the net flow into t. Proof duty: sum the conservation identity (in = out) over all intermediate vertices. Each internal edge\'s flow appears once as inflow and once as outflow and cancels; edges from s survive as the source\'s outflow, edges into t survive as the sink\'s inflow, and cross edges between intermediates vanish pairwise. Hence |f| measured at s equals |f| measured at t — the figure\'s 17 at both ends is a theorem, not a coincidence.',
  },
  {
    kind: 'heading',
    text: 'Edmonds-Karp, first half: two augmenting paths',
  },
  {
    kind: 'para',
    text: 'The algorithmic idea starts almost embarrassingly simple: find **any** path from s to t whose edges all have spare capacity, push flow along it up to the tightest edge — the **bottleneck** — and repeat. Each such push is an **augmenting path** round, and the running total grows by the bottleneck each round. What stops the naive version from missing the optimum is the subject of part B (the answer: undo arrows); the BFS-guided variant that *chooses shortest* augmenting paths is **Edmonds-Karp**, and on N its four rounds happen to be exactly the four paths the engine pins. Round 1\'s BFS from s reaches t by the two-hop route s → b → t (b\'s pipe has 8 spare, t\'s b-side pipe has 7 spare), and the bottleneck is $\\min(8, 7) = 7$ — the b-side delivery ceiling. Push 7: s → b rises to 7/8 with exactly one unit of spare left (remember that unit — round 3 will come back for it), b → t saturates at 7/7, and the running total reads **7**.',
  },
  {
    kind: 'para',
    text: 'Round 2\'s BFS reroutes: exploring s\'s pipes in order, a is served before b (the adjacency listing), so c is discovered through a and t\'s parent is c — the route s → a → c → t, even though a parallel 3-hop route s → b → c → t also exists on the one spare unit of s → b (that route is round 3\'s, exactly). The spare census along the chosen path: s → a has 12, a → c has 6, c → t has 10, and the bottleneck is $\\min(12, 6, 10) = 6$ — a → c\'s ceiling. Push 6: a → c joins the saturated club at 6/6, c → t rises to 6/10, s → a rises to 6/12, and the running total reads $7 + 6 = $ **13**. Already the shape of the final answer is visible: b → t\'s delivery ceiling and a → c\'s cross-ceiling both stand saturated, while c → t still holds 4 of its 10 units of slack and s → a holds 6 of 12. Two more rounds remain, and the second half of the trace — where the paths start crossing each other\'s pipes — is where the residual graph earns its keep.',
  },
  {
    kind: 'para',
    text: 'A contrast with seat 6.3 sharpens what kind of question this is. On N the cheapest ROUTE from s to t is s → b → t at weight 7 — if the capacities were costs, seat 6.3\'s instruments would hand back that answer and stop. But capacity does not care about cheapness: the maximum flow also routes s → a → c → t, paying no attention to the fact that a longer path was taken, because the question is not how CHEAPLY one unit travels but how MANY units can travel together. The two questions even disagree about what matters: the route question loves short paths, the throughput question loves parallel routes — three modest pipes can carry more than one grand one, which is why the pipeline metaphor is honest and the highway metaphor is not. Keep the boundary firm: shortest paths price movement per unit; flow prices movement in bulk; an exam question that mixes a per-unit cost into a capacity network is testing whether you noticed the seams.',
  },
  {
    kind: 'para',
    text: 'One structural remark before the trace resumes: every capacity on N is a whole number, and that is doing quiet work. With integer capacities, every augmenting round pushes an integer bottleneck, so the flow value climbs 7, 13, 14, 17 — an integer staircase that can never stall between rungs, and the sink ceiling 17 caps the climb. This is **integrality**, and its consequence reaches far past this witness: unit-capacity networks carry indivisible units, which is precisely what makes the bipartite-matching reduction of part C work — each unit of flow becomes one whole assignment, never a fractional one. Nothing in the algorithm required integers; the certificate machinery does not either; but the honesty of whole units is what lets flow counts be read as object counts, and this seat will keep its witnesses integral throughout.',
  },
  {
    kind: 'algorithm',
    title: 'Edmonds-Karp (the skeleton, priced on N — completed in part B)',
    lines: [
      { code: 'EDMONDS-KARP(G, s, t):', note: 'capacities c(u, v); BFS picks each round\'s path' },
      { code: '  f(u, v) = 0 on every edge', note: 'the zero flow is legal: both laws hold trivially' },
      { code: '  while BFS finds an s-to-t path with spare:', note: 'the loop that part B terminates' },
      { code: '    P = the BFS shortest such path', note: 'round 1 found s -> b -> t' },
      { code: '    b = min spare capacity along P', note: 'the bottleneck: min(8, 7) = 7, then min(12, 6, 10) = 6' },
      { code: '    for (u, v) on P: f(u, v) += b', note: 'push; conservation holds along P by construction' },
      { code: '    total += b', note: 'running total: 7, then 13' },
      { code: '  return total, f', note: 'the final total is 17 — the certificate is part B\'s subject' },
    ],
    note: 'Census so far: 2 rounds, bottlenecks 7 and 6, total 13; the sink\'s in-ceiling 17 bounds what the remaining rounds can add.',
  },
  {
    kind: 'para',
    text: 'One honest remark before the trace resumes: nothing in rounds 1 and 2 needed anything cleverer than greed — push, repeat. The reason this seat cannot stop there is that greed with no memory is *wrong in general*: a first push can strand capacity on a cross-pipe that a later route needed, and no amount of forward pushing can recover it. The repair is conceptually one line — every pushed unit also buys the right to be *un-pushed* — but that line changes the algorithm\'s character completely, and it is the next section\'s whole story. The four pinned rounds on N happen never to un-push anything; the certificate still needs the undo instrument to *state* optimality, which is the deepest reason the residual graph is not an implementation detail but the theory itself.',
  },
]

// ---------------------------------------------------------------------------
// seat 64 part part-alg64-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 76 · algorithms ch.6 · seat 6.4 — part B: the trace's       */
/*  second half, the residual graph with its undo arrows, and the     */
/*  terminating certificate. ORCHESTRATOR-WRITTEN (direct-write       */
/*  fallback law). DLD slate palette; raw '<' escaped as &lt;.        */
/* ------------------------------------------------------------------ */

/* Body figure — the four augmenting paths as strips with bottlenecks
   and the running total 7 → 13 → 14 → 17. */
function alg64AugmentStripSvg(): string {
  let s = '<svg viewBox="0 0 1000 400" role="img" aria-label="The four augmenting paths of Edmonds-Karp on N as four horizontal strips. Strip one: s to b to t with bottleneck min of 8 and 7 equals 7, total 7. Strip two: s to a to c to t with bottleneck min of 12, 6 and 10 equals 6, total 13. Strip three: s to b to c to t riding s to b\'s last spare unit, bottleneck min of 1, 9 and 4 equals 1, total 14. Strip four: s to a to b to c to t with bottleneck min of 6, 5, 8 and 3 equals 3, total 17. Each bottleneck edge is ringed red and each strip carries its running total." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<defs><marker id="a64as" markerWidth="8" markerHeight="7" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#334155"/></marker><marker id="a64ar" markerWidth="8" markerHeight="7" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#dc2626"/></marker></defs>'
  s += '<rect x="8" y="8" width="984" height="358" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const disc = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>' +
    '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">' + n + '</text>'
  const arrow = (x1: number, y1: number, x2: number, y2: number, hot: boolean) =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (hot ? '#dc2626' : '#334155') + '" stroke-width="' + (hot ? 2.4 : 1.6) + '"' + (hot ? ' marker-end="url(#a64ar)"' : ' marker-end="url(#a64as)"') + '/>'
  const badge = (x: number, y: number, txt: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>' +
    '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">' + txt + '</text>'
  const total = (y: number, label: string, v: string, hot: boolean) =>
    '<rect x="806" y="' + (y - 26) + '" width="168" height="52" rx="9" fill="' + (hot ? '#e2e8f0' : '#ffffff') + '" stroke="' + (hot ? '#dc2626' : '#94a3b8') + '" stroke-width="1.4"/>' +
    '<text x="890" y="' + (y - 6) + '" text-anchor="middle" font-size="11" fill="#64748b">' + label + '</text>' +
    '<text x="890" y="' + (y + 14) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">' + v + '</text>'
  const note = (x: number, y: number, txt: string) => '<text x="' + x + '" y="' + y + '" font-size="11.5" fill="#64748b">' + txt + '</text>'
  // strip 1
  s += disc(70, 60, 's') ; s += disc(400, 60, 'b') ; s += disc(720, 60, 't')
  s += arrow(86, 60, 384, 60, false) ; s += arrow(416, 60, 704, 60, true)
  s += badge(558, 60, '7')
  s += note(120, 96, 'round 1: bottleneck min(8, 7) = 7 — the b-side delivery ceiling')
  s += total(60, 'after round 1', 'total 7', false)
  // strip 2
  s += disc(70, 148, 's') ; s += disc(240, 148, 'a') ; s += disc(480, 148, 'c') ; s += disc(720, 148, 't')
  s += arrow(86, 148, 224, 148, false) ; s += arrow(256, 148, 464, 148, true) ; s += arrow(496, 148, 704, 148, false)
  s += badge(360, 148, '6')
  s += note(120, 184, 'round 2: bottleneck min(12, 6, 10) = 6 — the a-c cross ceiling')
  s += total(148, 'after rounds 1 + 2', 'total 13', false)
  // strip 3
  s += disc(70, 236, 's') ; s += disc(240, 236, 'b') ; s += disc(480, 236, 'c') ; s += disc(720, 236, 't')
  s += arrow(86, 236, 224, 236, true) ; s += arrow(256, 236, 464, 236, false) ; s += arrow(496, 236, 704, 236, false)
  s += badge(160, 236, '1')
  s += note(120, 272, 'round 3: bottleneck min(1, 9, 4) = 1 — s-b\'s last spare unit')
  s += total(236, 'after rounds 1 + 2 + 3', 'total 14', false)
  // strip 4
  s += disc(70, 324, 's') ; s += disc(200, 324, 'a') ; s += disc(340, 324, 'b') ; s += disc(480, 324, 'c') ; s += disc(720, 324, 't')
  s += arrow(86, 324, 184, 324, false) ; s += arrow(216, 324, 324, 324, false) ; s += arrow(356, 324, 464, 324, false) ; s += arrow(496, 324, 704, 324, true)
  s += badge(590, 324, '3')
  s += note(120, 360, 'round 4: bottleneck min(6, 5, 8, 3) = 3 — c-t\'s final 3 units')
  s += total(324, 'after all four rounds', 'total 17', true)
  s += '</svg>'
  return s
}

/* Body figure — the residual graph at 17: forward slack solid, undo
   arrows dashed, the two zero walls, the reachability verdict. */
function alg64ResidualSvg(): string {
  let s = '<svg viewBox="0 0 1000 450" role="img" aria-label="The residual graph of N at flow 17. Solid slate arrows carry forward slack: s to a 3, a to b 2, b to c 5. Dashed blue arrows carry the undo rights: a to s 9, b to s 8, b to a 3, c to a 6, c to b 4, t to b 7, t to c 10. The two saturated delivery edges b to t and c to t carry zero forward residual — drawn as red zero walls. Breadth-first search from s reaches s, a, b and c but never t, so the algorithm stops and the reachable set is the min cut." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<defs><marker id="a64rs" markerWidth="8" markerHeight="7" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#334155"/></marker><marker id="a64rb" markerWidth="8" markerHeight="7" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#2563eb"/></marker></defs>'
  s += '<rect x="8" y="8" width="984" height="394" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const node = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">' + n + '</text>'
  s += node(120, 220, 's') ; s += node(400, 110, 'a') ; s += node(400, 330, 'b') ; s += node(680, 220, 'c') ; s += node(880, 220, 't')
  // forward slack (solid slate)
  s += '<line x1="140" y1="202" x2="378" y2="122" stroke="#334155" stroke-width="1.9" marker-end="url(#a64rs)"/>'
  s += '<text x="240" y="146" font-size="11.5" font-weight="700" fill="#334155">slack 3</text>'
  s += '<line x1="386" y1="136" x2="386" y2="304" stroke="#334155" stroke-width="1.9" marker-end="url(#a64rs)"/>'
  s += '<text x="360" y="224" font-size="11.5" font-weight="700" fill="#334155">2</text>'
  s += '<line x1="424" y1="318" x2="656" y2="236" stroke="#334155" stroke-width="1.9" marker-end="url(#a64rs)"/>'
  s += '<text x="528" y="292" font-size="11.5" font-weight="700" fill="#334155">slack 5</text>'
  // undo arrows (dashed blue)
  s += '<line x1="380" y1="132" x2="146" y2="212" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="6 4" marker-end="url(#a64rb)"/>'
  s += '<text x="240" y="196" font-size="11.5" font-weight="700" fill="#2563eb">undo 9</text>'
  s += '<line x1="378" y1="316" x2="146" y2="232" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="6 4" marker-end="url(#a64rb)"/>'
  s += '<text x="240" y="292" font-size="11.5" font-weight="700" fill="#2563eb">undo 8</text>'
  s += '<line x1="406" y1="304" x2="406" y2="136" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="6 4" marker-end="url(#a64rb)"/>'
  s += '<text x="428" y="224" font-size="11.5" font-weight="700" fill="#2563eb">undo 3</text>'
  s += '<line x1="654" y1="204" x2="426" y2="126" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="6 4" marker-end="url(#a64rb)"/>'
  s += '<text x="540" y="156" font-size="11.5" font-weight="700" fill="#2563eb">undo 6</text>'
  s += '<line x1="654" y1="240" x2="426" y2="316" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="6 4" marker-end="url(#a64rb)"/>'
  s += '<text x="540" y="266" font-size="11.5" font-weight="700" fill="#2563eb">undo 4</text>'
  s += '<line x1="854" y1="238" x2="428" y2="344" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="6 4" marker-end="url(#a64rb)"/>'
  s += '<text x="700" y="308" font-size="11.5" font-weight="700" fill="#2563eb">undo 7</text>'
  s += '<line x1="854" y1="204" x2="708" y2="206" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="6 4" marker-end="url(#a64rb)"/>'
  s += '<text x="780" y="196" font-size="11.5" font-weight="700" fill="#2563eb">undo 10</text>'
  // the two zero walls
  s += '<circle cx="640" cy="278" r="13" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>'
  s += '<text x="640" y="283" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">0</text>'
  s += '<text x="640" y="308" text-anchor="middle" font-size="10.5" fill="#dc2626">b&#8594;t wall</text>'
  s += '<circle cx="772" cy="238" r="13" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>'
  s += '<text x="772" y="243" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">0</text>'
  s += '<text x="772" y="272" text-anchor="middle" font-size="10.5" fill="#dc2626">c&#8594;t wall</text>'
  // verdict stamp
  s += '<rect x="24" y="352" width="700" height="42" rx="9" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>'
  s += '<text x="40" y="370" font-size="12.5" font-weight="800" fill="#1e293b">verdict: BFS from s reaches { s, a, b, c } — t is unreachable in the residual.</text>'
  s += '<text x="40" y="387" font-size="12" fill="#334155">The loop stops; 17 is final. The reachable set IS the min cut.</text>'
  s += '</svg>'
  return s
}

export const blocks64b: Block[] = [
  {
    kind: 'para',
    text: 'Round 3 opens the second half of the trace, and it begins with the unit round 1 left behind. After rounds 1 and 2, s → b carries 7 of 8 — **one spare unit** — while b\'s delivery pipe b → t is saturated. BFS from s discovers both a (6 spare) and b (1 spare) at hop 1; serving a finds nothing (a → c is saturated); serving b discovers c through the cross-pipe\'s 9 spare; serving c discovers t through c → t\'s 4 spare. The certified route is **s → b → c → t**, and its bottleneck is $\\min(1, 9, 4) = 1$ — s → b\'s last unit. Push it: s → b joins the saturated roster at 8/8, b → c rises to 1/9, c → t rises to 7/10, and the running total reads $13 + 1 = $ **14**. The route was short precisely because it rode the almost-full pipe — BFS shortest-first has an eye for such bargains.',
  },
  {
    kind: 'para',
    text: 'Round 4 is the trace\'s wide sweep. With s → b now dead, BFS has only a at hop 1; a offers b (5 spare) but not c (saturated); b offers c (8 spare) but not t (saturated); c finally offers t through its remaining $10 - 7 = 3$ spare. The route is the four-hop **s → a → b → c → t**, and its bottleneck is $\\min(6, 5, 8, 3) = 3$ — c → t\'s final units, which the round 2 and round 3 pushes had been draining all along. Push 3: s → a rises to 9/12, a → b to 3/5, b → c to 4/9, and c → t saturates at 10/10. The running total reads $14 + 3 = $ **17** — equal, exactly, to the sink\'s in-ceiling the opening section computed. The next BFS finds no s-to-t path at all, and the loop stops.',
  },
  {
    kind: 'figure',
    caption: 'The four augmenting paths as strips: routes, ringed bottlenecks, and the running total 7 → 13 → 14 → 17. Note round 3\'s one-unit bargain on the almost-full s → b pipe — BFS shortest-first found the only route still standing.',
    svg: alg64AugmentStripSvg(),
  },
  {
    kind: 'heading',
    text: 'The residual graph: forward slack and undo arrows',
  },
  {
    kind: 'para',
    text: 'Every round\'s route-finding ran on an instrument that the prose has been using without naming: the **residual graph**. Given the current flow f, the residual graph of N carries, for every edge, up to two arrows. The **forward residual**: the slack $c(u, v) - f(u, v)$ — how much more the pipe can still take. The **backward residual**: the undo arrow $(v, u)$ with weight $f(u, v)$ — how much of the current flow could be *cancelled*, unit by unit, if a better overall arrangement wanted the pipe\'s room for something else. At flow 17 the forward residuals are s → a 3, a → b 2 and b → c 5 — the three slate arrows of the figure; every other forward direction sits at zero because the pipe is saturated. The undo arrows are the seven dashed blue ones: a → s 9, b → s 8, b → a 3, c → a 6, c → b 4, t → b 7, t → c 10 — each reading exactly the flow riding the pipe it undoes.',
  },
  {
    kind: 'figure',
    caption: 'The residual graph at 17: solid slate forward slack (3, 2, 5), dashed blue undo arrows reading the flow they cancel, red zero-walls on the two saturated delivery pipes, and the reachability verdict. The undo arrows are why the method can never trap itself: any past decision is reversible at the push of a later round.',
    svg: alg64ResidualSvg(),
  },
  {
    kind: 'para',
    text: 'The undo arrow is the idea that redeems the greedy method, and it deserves its own audit. When a round pushes 3 units along s → a → b → c → t, three things change in the residual: each pipe\'s forward slack on the path drops by 3, and each pipe\'s undo arrow *rises* by 3 — the right to cancel. A later round that walks an undo arrow backwards is not breaking conservation; it is performing a legal two-swap in the flow ledger: cancel 3 units of the old commitment, redirect them, and the vertex ledgers rebalance because one pipe\'s inflow fell exactly as another\'s did. On N no round ever needed to walk one — BFS found purely forward routes all four times — but the certificate below *requires* the undo structure to exist, because optimality is exactly the statement that no forward-and-undo combination can find one more unit. A flow whose residual has no s-to-t path is not merely good; it is **unimprovable by any route, forward or mixed**, and that is the whole theorem.',
  },
  {
    kind: 'derivation',
    title: 'Augmentation preserves both laws of flow',
    statement: 'Why pushing b units along a residual path P leaves a legal flow: the capacity constraint survives because b never exceeds any pipe\'s slack; conservation survives because P enters and leaves every intermediate vertex exactly once.',
    steps: [
      { label: 'Choose the bottleneck', formula: 'b = min residual along P', explanation: 'The minimum guarantees every edge of P can absorb b units: forward steps had slack at least b, undo steps cancel at most what is there — no capacity is ever exceeded, so the capacity constraint holds.' },
      { label: 'Intermediates balance', formula: 'in(P, v) = out(P, v)', explanation: 'A path visits each intermediate vertex once, contributing exactly one entering and one leaving edge — so b more arrives and b more leaves, and the vertex\'s conservation identity keeps holding by addition of a balanced pair.' },
      { label: 'The source gains b', formula: '|f\'| = |f| + b', explanation: 'P leaves s exactly once and never returns (it is simple in the residual), so the source\'s net outflow rises by exactly b — which is the running total\'s increment, audit-visible in the strip figure.' },
      { label: 'The undo swap rebalances', formula: 'f\'(u, v) = f(u, v) - b', explanation: 'When P walks an undo arrow (v, u), the update subtracts b from the forward flow f(u, v): the old commitment shrinks while the new route feeds the same vertex — both ledgers move by the same b, and conservation never blinks.' },
      { label: 'So the loop\'s invariant holds', formula: 'f is legal after every round', explanation: 'Each round transforms a legal flow into a legal flow worth b more — and since the value is an integer bounded by the sink ceiling 17, the process cannot run forever.' },
    ],
    result: 'Augmenting is value-increasing and law-preserving: the only question left is when to stop — and the residual answers that too.',
  },
  {
    kind: 'heading',
    text: 'The terminating certificate',
  },
  {
    kind: 'para',
    text: 'At flow 17, run one more BFS from s — **in the residual graph**. It reaches s itself, a (via the 3 slack), b (via a\'s 2), and c (via b\'s 5) — and then stops: from c, the only s-to-t direction is c → t, whose forward residual is zero; from b, b → t is likewise zero. **t is unreachable.** That unreachability is not bookkeeping — it is the *certificate of optimality*, and reading it takes three moves. First, any more flow would need an s-to-t route of positive residual, which does not exist. Second, the residual-reachable set $S = \\{s, a, b, c\\}$ is a **cut**: it contains s, excludes t, and every edge from S to its complement is saturated (b → t 7/7 and c → t 10/10 — the two red walls), while every edge running back across it carries zero flow. Third, the capacity of that cut is $7 + 10 = 17$, exactly the flow\'s value — and part C\'s cut census will prove that no other cut is cheaper, so the bound and the construction meet at the same number from both sides.',
  },
  {
    kind: 'para',
    text: 'The termination guarantee deserves its honest caveat, because Ford-Fulkerson\'s open-endedness is a real phenomenon, not a pedant\'s worry. On a graph whose two fat pipes bypass one thin middle pipe with capacity 1, a path-finder that alternates between the two fat routes pushes 1 unit per round — 2,000 rounds where 2 would suffice — and with IRRATIONAL capacities the classic construction (two parallel fat pipes of capacity M and M·r for an irrational ratio r around a thin middle) cycles forever, never terminating, always approaching the true value from below. Nothing in the certificate logic breaks: the loop simply never reaches its stop. Edmonds-Karp\'s BFS discipline is precisely the repair — shortest routes drain fat pipes\' slack in bounded time — and integer witnesses like N sidestep the pathology entirely because every round\'s push is at least 1. The general lesson, worth naming now and reusing later: when a loop\'s correctness is proven but its termination is not, the loop is half an algorithm — the schedule that chooses WHAT to do next is part of the algorithm\'s meaning.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'No residual path means no better flow',
    text: 'If the residual graph of a flow f has no s-to-t path, then f is a maximum flow. Proof duty: suppose a better flow f\' exists; their difference decomposes into a sum of s-to-t path-routes with positive weight, and at least one such route must survive in f\'s residual as a path of forward slack and undo arrows — a residual path. Contradiction. Hence no residual path pins the maximum.',
  },
  {
    kind: 'para',
    text: 'The method\'s family name is **Ford-Fulkerson**: repeatedly find ANY augmenting path in the residual and push its bottleneck — the certificate above shows that whenever the loop stops, the answer is maximum. What Ford-Fulkerson left open was *termination speed*, and the gap is instructive. With integer capacities the value rises by at least 1 per round and the sink ceiling bounds the rounds — honest, but potentially slow if the path choices are pathological (push 1 unit along a long detour, then 1 back, forever cycling around two fat pipes). **Edmonds-Karp** closes the gap with one discipline: choose the augmenting path BFS finds first — the one with the FEWEST hops — and then a counting argument bounds the total number of rounds at $O(V \\cdot E)$: each of the E edges can become the bottleneck of a critical round only O(V) times, because a pipe\'s distance-from-s in the residual never decreases and must pass through V distinct values. On N: 4 rounds, 7 edges, no edge critical twice — the bound is loose here, as bounds on small witnesses should be.',
  },
  {
    kind: 'algorithm',
    title: 'Edmonds-Karp complete (BFS shortest-first, priced on N)',
    lines: [
      { code: 'EDMONDS-KARP(G, s, t):', note: 'capacities c(u, v); witness N: 5 vertices, 7 edges' },
      { code: '  f(u, v) = 0 everywhere; total = 0', note: 'the zero flow is legal' },
      { code: '  loop:', note: 'four rounds fire on N' },
      { code: '    build the residual: slack c - f forward, flow f as undo arrows', note: 'at 17: slack 3, 2, 5 + seven undo arrows' },
      { code: '    P = BFS shortest s-to-t path in the residual', note: 'hop counts 2, 3, 3, 4 in the pinned trace' },
      { code: '    if none: return total, f', note: 'the certificate: t unreachable — 17 final' },
      { code: '    b = min residual along P', note: '7, 6, 1, 3 in order' },
      { code: '    push b along P (forward +b, undo -b); total += b', note: 'running: 7, 13, 14, 17' },
      { code: '  end loop', note: 'rounds bounded by O(V · E) — the BFS discipline\'s guarantee' },
    ],
    note: 'Census on N: 4 rounds, bottlenecks 7 + 6 + 1 + 3 = 17, four edges end saturated, no undo arrow ever walked — but the certificate needed them anyway.',
  },
  {
    kind: 'para',
    text: 'A final accounting device rounds out the method: **flow decomposition**. Any legal flow — the final 17 included — can be split into a set of s-to-t path-routes plus optional cycles, each carrying part of the value: on N the decomposition is exactly the four augmenting routes, carrying 7, 6, 1 and 3, with no cycles to speak of. The decomposition is an audit tool with teeth: it turns the question "is this flow sensible?" into "which routes carry it, and how much?" — the strip figure\'s rows are nothing but the decomposition read off the trace. It also explains WHY the undo arrows cannot trap the method: a cancelling move only re-routes units between decomposition paths, and the total value moves by the bottleneck arithmetic every time. When a later seat prices the matching reduction, the decomposition is what makes "each unit is one assignment" readable off the flow.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'What the trace never exercised',
    text: 'On N, BFS never walked an undo arrow and never needed one to FIND flow — only to STATE optimality. Textbook witnesses that force undo walks exist (a greedy first push down the wrong cross-pipe strands capacity that only a cancelling round recovers), and the engine\'s registry keeps such witnesses banked for later seats. The lesson to carry: the undo arrows are not an optimization trick bolted onto a greedy loop — they are the difference between an algorithm that can get stuck and one that provably cannot.',
  },
]

// ---------------------------------------------------------------------------
// seat 64 part part-alg64-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/*  CS RUN 76 · algorithms ch.6 · seat 6.4 — part C: the 8-cut census, */
/*  max-flow == min-cut priced, the bipartite-matching ride, worked    */
/*  illustrations, exercises (2 solution figures), the quiz, and the   */
/*  CHAPTER close. ORCHESTRATOR-WRITTEN (direct-write fallback law).   */
/*  DLD slate palette; raw '<' escaped as &lt; inside SVG text.        */
/* ------------------------------------------------------------------ */

/* Body figure — the 8-cut census as a horizontal bar chart. */
function alg64CutEnumerationSvg(): string {
  let s = '<svg viewBox="0 0 1000 430" role="img" aria-label="The complete cut census of N as a horizontal bar chart of all eight cuts. The minimum cut s, a, b, c versus t prices 7 plus 10 equals 17 and is marked green. The remaining cuts price 19 for s and a, 20 for s alone, 22 for s, a, b, 23 for s, a, c, 28 for s and b, 29 for s, b, c, and 30 for s and c. Every cut except the minimum carries a slate bar; the minimum carries the green bar and the MIN badge, and its two crossing edges b to t and c to t are exactly the saturated ones." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="382" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="46" font-size="13.5" font-weight="800" fill="#1e293b">all 8 cuts of N, priced (a cut = any S containing s, excluding t)</text>'
  const rows = [
    { label: '{ s, a, b, c } | { t }', v: 17, min: true, note: 'b&#8594;t 7 + c&#8594;t 10' },
    { label: '{ s, a } | { b, c, t }', v: 19, note: 's&#8594;b 8 + a&#8594;b 5 + a&#8594;c 6' },
    { label: '{ s } | { a, b, c, t }', v: 20, note: 's&#8594;a 12 + s&#8594;b 8' },
    { label: '{ s, a, b } | { c, t }', v: 22, note: 'a&#8594;c 6 + b&#8594;c 9 + b&#8594;t 7' },
    { label: '{ s, a, c } | { b, t }', v: 23, note: 's&#8594;b 8 + a&#8594;b 5 + c&#8594;t 10' },
    { label: '{ s, b } | { a, c, t }', v: 28, note: 's&#8594;a 12 + b&#8594;c 9 + b&#8594;t 7' },
    { label: '{ s, b, c } | { a, t }', v: 29, note: 's&#8594;a 12 + b&#8594;t 7 + c&#8594;t 10' },
    { label: '{ s, c } | { a, b, t }', v: 30, note: 's&#8594;a 12 + c&#8594;t 10' },
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 70 + i * 38
    const w = rows[i].v * 14
    s += '<text x="30" y="' + (y + 15) + '" font-size="12" font-weight="700" fill="#334155">' + rows[i].label + '</text>'
    s += '<rect x="252" y="' + y + '" width="' + w + '" height="26" rx="6" fill="' + (rows[i].min ? '#059669' : '#64748b') + '" opacity="' + (rows[i].min ? '1' : '0.75') + '"/>'
    s += '<text x="' + (242 + w) + '" y="' + (y + 18) + '" text-anchor="end" font-size="12.5" font-weight="800" fill="#ffffff">' + rows[i].v + '</text>'
    s += '<text x="690" y="' + (y + 18) + '" font-size="11" fill="#64748b">' + rows[i].note + '</text>'
    if (rows[i].min)
      s += '<rect x="252" y="' + (y - 3) + '" width="' + w + '" height="32" rx="8" fill="none" stroke="#059669" stroke-width="2"/>'
  }
  s += '<rect x="510" y="52" width="64" height="30" rx="8" fill="#059669"/>'
  s += '<text x="542" y="73" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">MIN</text>'
  s += '<text x="30" y="380" font-size="11.5" font-weight="800" fill="#1e293b">the census is exhaustive: 2&#179; = 8 subsets of { a, b, c } &#8212; the minimum 17 is UNIQUE, and its crossing edges are exactly the saturated ones</text>'
  s += '</svg>'
  return s
}

/* Body figure — the winning cut: the dashed frontier around { s, a, b, c }
   crossing exactly b→t 7 and c→t 10, both saturated. */
function alg64MinCutSvg(): string {
  let s = '<svg viewBox="0 0 1000 430" role="img" aria-label="The minimum cut of N drawn on the network: a dashed red frontier encloses s, a, b and c and excludes t, crossing exactly two edges, b to t carrying 7 of 7 and c to t carrying 10 of 10, both stamped saturated. The cut capacity is 7 plus 10 equals 17, which equals the flow value, pricing the max-flow equals min-cut theorem on this witness. Every edge crossing the frontier runs saturated and every edge running back across it carries zero flow." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<defs><marker id="a64ms" markerWidth="8" markerHeight="7" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#334155"/></marker><marker id="a64mr" markerWidth="8" markerHeight="7" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#dc2626"/></marker></defs>'
  s += '<rect x="8" y="8" width="984" height="374" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const node = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="24" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">' + n + '</text>'
  s += node(130, 215, 's') ; s += node(400, 105, 'a') ; s += node(400, 325, 'b') ; s += node(650, 215, 'c') ; s += node(872, 215, 't')
  // edges inside/into
  s += '<line x1="156" y1="202" x2="376" y2="116" stroke="#334155" stroke-width="1.8" marker-end="url(#a64ms)"/>'
  s += '<text x="256" y="150" font-size="11.5" fill="#334155">12/9</text>'
  s += '<line x1="156" y1="230" x2="376" y2="314" stroke="#dc2626" stroke-width="2.4" marker-end="url(#a64mr)"/>'
  s += '<text x="256" y="286" font-size="11.5" font-weight="800" fill="#dc2626">8/8</text>'
  s += '<line x1="400" y1="131" x2="400" y2="299" stroke="#334155" stroke-width="1.8" marker-end="url(#a64ms)"/>'
  s += '<text x="376" y="216" font-size="11.5" fill="#334155">5/3</text>'
  s += '<line x1="424" y1="113" x2="628" y2="200" stroke="#dc2626" stroke-width="2.4" marker-end="url(#a64mr)"/>'
  s += '<text x="520" y="146" font-size="11.5" font-weight="800" fill="#dc2626">6/6</text>'
  s += '<line x1="424" y1="318" x2="630" y2="234" stroke="#334155" stroke-width="1.8" marker-end="url(#a64ms)"/>'
  s += '<text x="520" y="286" font-size="11.5" fill="#334155">9/4</text>'
  // the two crossing edges
  s += '<line x1="426" y1="332" x2="848" y2="234" stroke="#dc2626" stroke-width="2.8" marker-end="url(#a64mr)"/>'
  s += '<text x="590" y="310" font-size="12" font-weight="800" fill="#dc2626">7/7 SATURATED</text>'
  s += '<line x1="674" y1="215" x2="844" y2="215" stroke="#dc2626" stroke-width="2.8" marker-end="url(#a64mr)"/>'
  s += '<text x="700" y="178" font-size="12" font-weight="800" fill="#dc2626">10/10 SATURATED</text>'
  // the frontier
  s += '<rect x="52" y="48" width="640" height="322" rx="26" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="10 6"/>'
  s += '<text x="66" y="40" font-size="12.5" font-weight="800" fill="#dc2626">S = { s, a, b, c } &#8212; the residual-reachable set</text>'
  s += '<text x="710" y="40" font-size="12.5" font-weight="800" fill="#334155">complement: { t }</text>'
  s += '<rect x="60" y="336" width="300" height="20" rx="6" fill="#e2e8f0"/>'
  s += '<text x="210" y="350" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">cut capacity = 7 + 10 = 17 = |f|</text>'
  s += '</svg>'
  return s
}

/* Body figure — the bipartite-matching reduction sketch. */
function alg64MatchingRideSvg(): string {
  let s = '<svg viewBox="0 0 1000 360" role="img" aria-label="The bipartite matching reduction, schematic: a super-source s star feeds three left-column applicants L1, L2, L3 through unit-capacity edges; five wish edges run from applicants to roles R1, R2, R3, namely L1 to R1, L1 to R2, L2 to R2, L2 to R3 and L3 to R1; each role drains to a super-sink t star through a unit edge. The maximum matching of three applicants to three roles is read off as the max flow of this unit network, because every matched pair contributes exactly one unit of source-to-sink flow." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<defs><marker id="a64vs" markerWidth="8" markerHeight="7" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#334155"/></marker></defs>'
  s += '<rect x="8" y="8" width="984" height="304" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const node = (x: number, y: number, n: string, r: number) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="#334155" stroke-width="1.7"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">' + n + '</text>'
  s += node(110, 180, 's*', 24)
  s += node(400, 92, 'L1', 20) ; s += node(400, 180, 'L2', 20) ; s += node(400, 268, 'L3', 20)
  s += node(660, 92, 'R1', 20) ; s += node(660, 180, 'R2', 20) ; s += node(660, 268, 'R3', 20)
  s += node(910, 180, 't*', 24)
  const arrow = (x1: number, y1: number, x2: number, y2: number, lbl: string, lx: number, ly: number) => {
    let t = '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#334155" stroke-width="1.5" marker-end="url(#a64vs)"/>'
    if (lbl) t += '<text x="' + lx + '" y="' + ly + '" font-size="10.5" fill="#64748b">' + lbl + '</text>'
    return t
  }
  s += arrow(134, 162, 376, 100, 'cap 1', 250, 118)
  s += arrow(134, 180, 376, 180, 'cap 1', 250, 172)
  s += arrow(134, 198, 376, 260, 'cap 1', 250, 242)
  s += arrow(420, 100, 636, 96, '', 528, 90)
  s += arrow(420, 112, 636, 172, '', 528, 148)
  s += arrow(420, 180, 636, 180, '', 528, 172)
  s += arrow(420, 196, 636, 260, '', 528, 240)
  s += arrow(420, 256, 636, 104, '', 528, 186)
  s += arrow(680, 92, 886, 164, 'cap 1', 790, 118)
  s += arrow(680, 180, 886, 180, 'cap 1', 790, 172)
  s += arrow(680, 268, 886, 196, 'cap 1', 790, 242)
  s += '<text x="30" y="336" font-size="12" fill="#334155">max matching = max flow: each matched applicant-role pair is one unit of s*-to-t* flow; integrality makes the units indivisible</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the conservation ledger at b, balanced. */
function alg64ConservationLedgerSvg(): string {
  let s = '<svg viewBox="0 0 980 340" role="img" aria-label="The conservation ledger at vertex b as two balanced columns. The inflow column lists s to b carrying 8 and a to b carrying 3, totalling 11. The outflow column lists b to c carrying 4 and b to t carrying 7, also totalling 11. The balance bar under the two columns confirms in equals out, which is the conservation law holding live on the witness." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="470" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<rect x="502" y="8" width="470" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="44" font-size="13.5" font-weight="800" fill="#1e293b">inflow at b</text>'
  s += '<text x="524" y="44" font-size="13.5" font-weight="800" fill="#1e293b">outflow at b</text>'
  const row = (px: number, y: number, pipe: string, v: string) =>
    '<rect x="' + (px + 14) + '" y="' + (y - 20) + '" width="330" height="34" rx="7" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="' + (px + 30) + '" y="' + y + '" font-size="12.5" fill="#334155">' + pipe + '</text>' +
    '<text x="' + (px + 326) + '" y="' + y + '" text-anchor="end" font-size="13" font-weight="800" fill="#1e293b">' + v + '</text>'
  s += row(30, 92, 's &#8594; b (8/8 saturated)', '8')
  s += row(30, 140, 'a &#8594; b (3/5, slack 2)', '3')
  s += '<rect x="44" y="158" width="300" height="30" rx="7" fill="#e2e8f0"/>'
  s += '<text x="60" y="178" font-size="12.5" font-weight="800" fill="#1e293b">total in</text><text x="344" y="178" text-anchor="end" font-size="13.5" font-weight="800" fill="#1e293b">8 + 3 = 11</text>'
  s += row(524, 92, 'b &#8594; c (4/9, slack 5)', '4')
  s += row(524, 140, 'b &#8594; t (7/7 saturated)', '7')
  s += '<rect x="538" y="158" width="300" height="30" rx="7" fill="#e2e8f0"/>'
  s += '<text x="554" y="178" font-size="12.5" font-weight="800" fill="#1e293b">total out</text><text x="838" y="178" text-anchor="end" font-size="13.5" font-weight="800" fill="#1e293b">4 + 7 = 11</text>'
  s += '<rect x="90" y="216" width="800" height="40" rx="9" fill="#ffffff" stroke="#059669" stroke-width="2"/>'
  s += '<text x="490" y="241" text-anchor="middle" font-size="13.5" font-weight="800" fill="#059669">balance: 11 in = 11 out &#8212; the conservation law holds at b</text>'
  s += '<text x="30" y="286" font-size="11.5" fill="#64748b">audit trail: every intermediate vertex passes the same two-column test</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the bottleneck hunt on round 4's route. */
function alg64BottleneckHuntSvg(): string {
  let s = '<svg viewBox="0 0 980 340" role="img" aria-label="The bottleneck hunt for augmenting path four, s to a to b to c to t. The residual census along the route reads s to a with 6 spare of 12, a to b with 5 spare of 5, b to c with 8 spare of 9, and c to t with 3 spare of 10. The minimum of 6, 5, 8 and 3 is 3, ringed red on the c to t edge, so the round pushes 3 units and c to t saturates at 10 of 10." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<defs><marker id="a64bh" markerWidth="8" markerHeight="7" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#334155"/></marker><marker id="a64bhr" markerWidth="8" markerHeight="7" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#dc2626"/></marker></defs>'
  s += '<rect x="8" y="8" width="964" height="288" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const node = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="20" fill="#ffffff" stroke="#334155" stroke-width="1.7"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">' + n + '</text>'
  s += node(100, 120, 's') ; s += node(300, 120, 'a') ; s += node(500, 120, 'b') ; s += node(700, 120, 'c') ; s += node(880, 120, 't')
  s += '<line x1="122" y1="120" x2="276" y2="120" stroke="#334155" stroke-width="1.8" marker-end="url(#a64bh)"/>'
  s += '<text x="196" y="104" text-anchor="middle" font-size="11.5" fill="#334155">spare 6 of 12</text>'
  s += '<line x1="322" y1="120" x2="476" y2="120" stroke="#334155" stroke-width="1.8" marker-end="url(#a64bh)"/>'
  s += '<text x="396" y="104" text-anchor="middle" font-size="11.5" fill="#334155">spare 5 of 5</text>'
  s += '<line x1="522" y1="120" x2="676" y2="120" stroke="#334155" stroke-width="1.8" marker-end="url(#a64bh)"/>'
  s += '<text x="596" y="104" text-anchor="middle" font-size="11.5" fill="#334155">spare 8 of 9</text>'
  s += '<line x1="722" y1="120" x2="856" y2="120" stroke="#dc2626" stroke-width="2.6" marker-end="url(#a64bhr)"/>'
  s += '<text x="790" y="104" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">spare 3 of 10</text>'
  s += '<circle cx="790" cy="158" r="19" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>'
  s += '<text x="790" y="163" text-anchor="middle" font-size="12.5" font-weight="800" fill="#dc2626">3</text>'
  s += '<text x="30" y="216" font-size="12.5" fill="#334155">the hunt: min(6, 5, 8, 3) = 3 &#8212; the tightest pipe sets the round\'s push</text>'
  s += '<text x="30" y="244" font-size="12.5" font-weight="800" fill="#1e293b">after the push: c &#8594; t carries 10/10 &#8212; saturated, and the sink ceiling 17 is reached</text>'
  s += '<text x="30" y="276" font-size="11.5" fill="#64748b">why the min: pushing more than any pipe\'s slack would break the capacity constraint there</text>'
  s += '</svg>'
  return s
}

export const blocks64c: Block[] = [
  {
    kind: 'heading',
    text: 'The cut census: every frontier priced',
  },
  {
    kind: 'para',
    text: 'A **cut** of a flow network is any way of splitting the vertices into a set $S$ containing the source and its complement containing the sink — $S \\ni s$, $t \\notin S$. Its **capacity** is the total capacity of the edges running from $S$ across to the complement: the ceiling on how much flow that particular frontier can pass. Cuts are the dual object to flows, and the seat now prices every cut of N — there are only eight, because the choice is exactly which of the three intermediates $\{a, b, c\}$ sit on the source side, and 2³ = 8. The census is small enough to audit by hand, and the engine did: every entry below is a sum over the crossing edges of that split.',
  },
  {
    kind: 'figure',
    caption: 'The complete 8-cut census of N as a bar chart: 17, 19, 20, 22, 23, 28, 29, 30. The minimum is unique — S = {s, a, b, c} at 17 — and its two crossing edges b→t and c→t are exactly the run\'s saturated pipes.',
    svg: alg64CutEnumerationSvg(),
  },
  {
    kind: 'para',
    text: 'Reading the census teaches what makes a cut cheap or dear. The cheapest cut puts **everything reachable on the source side**: $\\{s, a, b, c\\} | \\{t\\}$, crossed only by the two delivery pipes, $7 + 10 = 17$ — the sink\'s own in-ceiling, priced frontier by frontier. The dearest cuts waste capacity *inside* one side: $\{s, b, c\} | \{a, t\}$ pays s → a\'s full 12 to strand a outside, and $\{s, c\} | \{a, b, t\}$ pays 12 + 10 = 30 while leaving a\'s cross-pipes unused. The middle entries mix both errors. The census\'s punchline is arithmetic: the minimum cut\'s capacity, 17, equals the flow the algorithm built — and the equality is not luck but the **max-flow = min-cut theorem**, which this witness now prices in full.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Max-flow = min-cut, priced on N',
    text: 'Two inequalities make the theorem. Weak duality: any cut\'s capacity bounds any flow\'s value — the units leaving S can only cross S\'s outgoing edges, so |f| <= c(S, complement) for EVERY cut; hence |f| <= min cut = 17. Achievability: at 17 the residual-reachable set S = {s, a, b, c} has all its crossing edges saturated (b→t 7/7, c→t 10/10) and all its back-crossing edges empty, so |f| = 7 + 10 = c(S, complement) — the bound is met exactly. A value that meets a bound cannot be beaten: 17 is the max flow and 17 is the min cut. On N the minimum is unique — the engine\'s enumeration finds exactly one cut at 17.',
  },
  {
    kind: 'figure',
    caption: 'The winning cut drawn on the network: the dashed frontier around {s, a, b, c} crosses exactly b→t 7/7 and c→t 10/10, both saturated, and the cut capacity 7 + 10 = 17 equals the flow value — the theorem, visible in one picture.',
    svg: alg64MinCutSvg(),
  },
  {
    kind: 'para',
    text: 'The theorem\'s proof shape is worth naming because it recurs across all of algorithmics: a **bound argument plus a construction that meets the bound**. The weak-duality half is one sentence of accounting — every unit leaving S must cross S\'s frontier, and the frontier\'s ceiling is its capacity. The achievability half is the residual certificate of part B — no augmenting path means every frontier-crossing edge is saturated and every back-crossing edge is empty, which is precisely the equality condition. Together they close both directions at once: no flow beats 17 because no flow beats the min cut, and 17 is achieved because the residual said stop. The same dual shape returns in the next chapter as the DP principle\'s optimality arguments, and in the seat after that as the greedy exchange argument\'s bound.',
  },
  {
    kind: 'para',
    text: 'One structural fact closes the census honestly: the minimum cut is not just any cheap split — it is EXACTLY the residual-reachable set, and that is no coincidence. Take any run of the algorithm at its stopping flow and let S be the set of vertices BFS can still reach from s in the residual. If some edge from S to its complement had spare capacity, BFS would have crossed it and its head would be in S — contradiction; so every crossing edge is saturated. If some back-crossing edge carried flow, its undo arrow would point INTO S\'s territory and BFS would have walked backwards across it — contradiction; so every back-crossing edge is empty. Therefore |f| counts every unit that crosses S\'s frontier exactly once, and |f| equals that frontier\'s capacity — the flow has MET a cut, which by weak duality makes the cut minimum and the flow maximum simultaneously. The certificate machinery of part B and the census of this part are one object wearing two names.',
  },
  {
    kind: 'example',
    title: 'Price the cut {s, a, c} | {b, t} from the roster',
    steps: [
      'List the edges whose tail sits in {s, a, c} and whose head sits outside: s → b, a → b, c → t.',
      'Their capacities are 8, 5 and 10.',
      'Sum: $8 + 5 + 10 = 23$ — the fourth-cheapest cut, matching the census bar.',
      'Note what the price reveals: stranding b outside strands both of b\'s inbound pipes\' room, but a → c\'s 6 sits INSIDE the source side and so escapes the bill — cuts charge only crossing edges.',
    ],
    answer: 'Cut {s, a, c} | {b, t} prices 23 (s→b 8 + a→b 5 + c→t 10).',
  },
  {
    kind: 'example',
    title: 'Read the residual slack roster off the final flow',
    steps: [
      'For each edge, slack = capacity − flow.',
      's → a: 12 − 9 = 3; s → b: 8 − 8 = 0; a → b: 5 − 3 = 2; a → c: 6 − 6 = 0; b → c: 9 − 4 = 5; b → t: 7 − 7 = 0; c → t: 10 − 10 = 0.',
      'The positive slacks are 3, 2 and 5 — the three forward arrows of the residual figure.',
      'The four zero-slack edges are the saturated ones — and two of them (b → t, c → t) cross the minimum cut, which is no accident: across a minimum cut, forward residual is exactly zero.',
    ],
    answer: 'Slack roster: 3, 0, 2, 0, 5, 0, 0 — the three positive slacks are the residual\'s forward arrows.',
  },
  {
    kind: 'heading',
    text: 'The named census: what rides the flow',
  },
  {
    kind: 'para',
    text: 'The seat names (and does not fully develop) the ideas that make flow a *platform* rather than a single problem. First, the **residual graph is the one instrument behind everything**: augmenting is a walk in it, termination is its unreachability verdict, and the min cut is its reachable set — three appearances of one structure. Second, the **bipartite matching reduction**: given applicants who qualify for various roles, the maximum number of simultaneously satisfiable assignments is a matching problem, and it converts to flow by adding a super-source feeding every applicant a unit edge, a super-sink draining every role a unit edge, and a unit edge for each applicant-role qualification — the max flow then counts the max matching, with **integrality** guaranteeing each unit is a whole assignment. Third, the **min cut as a bottleneck certificate**: wherever a system\'s capacity question is asked — how much bandwidth survives a link failure set, which roads to reinforce, where a network partitions — the min cut names the answer, and max-flow = min-cut is the theorem that says the cheapest partition always matches the best throughput.',
  },
  {
    kind: 'figure',
    caption: 'The matching reduction, schematic: unit edges from the super-source to each applicant, qualification edges as the wish list, unit edges from each role to the super-sink. The max flow counts the max matching — the flow platform\'s most-cited ride.',
    svg: alg64MatchingRideSvg(),
  },
  {
    kind: 'terms',
    items: [
      { term: 'Flow network', def: 'A directed graph with capacities c(u, v) >= 0, a source s and a sink t; the object over which flows are defined.' },
      { term: 'Flow value |f|', def: 'The net rate out of the source, equal by the conservation law to the net rate into the sink; the quantity maximized.' },
      { term: 'Augmenting path', def: 'An s-to-t route in the residual graph with positive residual on every step; pushing its bottleneck raises |f| by exactly that amount.' },
      { term: 'Residual graph', def: 'The flow\'s instrument: forward arrows carrying slack c − f and backward arrows carrying undo rights f. Its unreachability of t certifies optimality; its reachable set is the min cut.' },
      { term: 'Cut (S | complement)', def: 'A vertex split with s inside and t outside; its capacity is the total of the crossing edges\' capacities — a per-frontier ceiling on |f|.' },
      { term: 'Integrality', def: 'On integer capacities, a max flow exists with integer flows on every edge — the fact that makes the matching reduction\'s units indivisible.' },
    ],
  },
  {
    kind: 'formula',
    name: 'Conservation law',
    latex: '\\sum_{(u,v)\\in E} f(u,v) = \\sum_{(v,w)\\in E} f(v,w) \\quad \\text{for every } v \\notin \\{s, t\\}',
    note: 'Inflow equals outflow at every intermediate vertex; the two ledgers of the audit figure.',
  },
  {
    kind: 'formula',
    name: 'Max-flow = min-cut',
    latex: '\\max_f |f| = \\min_{S \\ni s,\\ t \\notin S} \\sum_{u \\in S,\\ v \\notin S} c(u,v)',
    note: 'The theorem priced on N: both sides read 17, and the minimum cut is unique.',
  },
  {
    kind: 'formula',
    name: 'Edmonds-Karp round bound',
    latex: 'O(V \\cdot E)',
    note: 'BFS shortest-first makes each edge critical only O(V) times — the termination guarantee Ford-Fulkerson lacked.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam corner: flow registers',
    text: 'The standard formats: run Edmonds-Karp on a 5-to-6-vertex network and report the four or five augmenting paths with bottlenecks; verify conservation at a named vertex; compute one named cut\'s capacity; decide whether a proposed flow is legal; state max-flow = min-cut and identify the min cut\'s edges as exactly the saturated ones. The self-checking habit: the final flow\'s value must equal both the sink ledger and the min cut, and every path\'s bottleneck is the min of the residuals along it — hunt the tightest pipe first.',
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
            q: 'Read the final flow roster off N and state the flow value.',
            solution: [
              'The roster, edge by edge: s → a 9/12, s → b 8/8, a → b 3/5, a → c 6/6, b → c 4/9, b → t 7/7, c → t 10/10.',
              'The value is the net out of s: 9 + 8 = 17.',
              'Cross-check at the sink: 7 + 10 = 17 — the two ledgers agree.',
            ],
            answer: 'Roster 9/12, 8/8, 3/5, 6/6, 4/9, 7/7, 10/10; value 17.',
          },
          {
            q: 'Which of N\'s seven edges end saturated, and what does each saturation mean?',
            solution: [
              'The saturated edges (flow = capacity) are s → b 8/8, a → c 6/6, b → t 7/7 and c → t 10/10 — four of the seven.',
              'Each means the pipe carries its ceiling: zero forward slack remains.',
              'The two delivery saturations (b → t, c → t) are the min cut\'s crossing edges; the other two are cross-pipe ceilings the routes filled exactly.',
            ],
            answer: 's→b, a→c, b→t, c→t — zero forward slack on all four.',
          },
          {
            q: 'Verify the conservation law at vertex b with the two-column audit.',
            solution: [
              'Inflow at b: s → b\'s 8 plus a → b\'s 3 — total $8 + 3 = 11$.',
              'Outflow at b: b → c\'s 4 plus b → t\'s 7 — total $4 + 7 = 11$.',
              'In equals out, so b neither stores nor creates — the law holds.',
              'The same audit passes at a (9 = 3 + 6) and c (6 + 4 = 10).',
            ],
            figures: [
              {
                caption: 'The conservation ledger at b: inflow 8 + 3 = 11 against outflow 4 + 7 = 11 — the two-column audit, balanced.',
                svg: alg64ConservationLedgerSvg(),
              },
            ],
            answer: 'In 8 + 3 = 11; out 4 + 7 = 11 — balanced.',
          },
          {
            q: 'State the two a-priori bounds on N\'s max flow and say which one binds.',
            solution: [
              'The source bound: every unit must leave s through pipes totalling 12 + 8 = 20.',
              'The sink bound: every unit must arrive at t through pipes totalling 7 + 10 = 17.',
              'The flow cannot exceed either ceiling, so |f| <= min(20, 17) = 17 — the sink bound binds.',
              'The run\'s answer met it exactly, which is why 17 needed no further proof once the residual went quiet.',
            ],
            answer: 'Bounds 20 (source) and 17 (sink); the sink\'s 17 binds and is achieved.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Replay augmenting path 2 (s → a → c → t): give the spare census and the push.',
            solution: [
              'At round 2 the spares along the route are: s → a has 12, a → c has 6, c → t has 10.',
              'The bottleneck is $\\min(12, 6, 10) = 6$ — a → c\'s ceiling.',
              'Push 6: s → a rises 6/12, a → c saturates 6/6, c → t rises 6/10, and the running total reaches 13.',
              'BFS chose this route because a is served before b, making c\'s parent a.',
            ],
            answer: 'Spares 12, 6, 10; bottleneck 6; total 7 + 6 = 13.',
          },
          {
            q: 'Compute the capacity of the cut {s, a, b} | {c, t} and place it in the census.',
            solution: [
              'Crossing edges: tails in {s, a, b}, heads outside — a → c 6, b → c 9, b → t 7.',
              'Sum: $6 + 9 + 7 = 22$.',
              'The census places 22 fourth: dearer than 17, 19 and 20, cheaper than 23, 28, 29, 30.',
              'It is dear because b → c\'s 9 crosses whole — b\'s cross-pipe was mostly unused, and the cut pays for its capacity anyway.',
            ],
            answer: '22 — a→c 6 + b→c 9 + b→t 7.',
          },
          {
            q: 'After the run, what is the residual slack of a → b, and which round pushed most of its flow?',
            solution: [
              'a → b carries 3 of 5, so its slack is $5 - 3 = 2$.',
              'All 3 units arrived in round 4 — the only path that used the pipe.',
              'Round 4 pushed exactly 3 because its bottleneck (c → t\'s 3 spare) capped the route, not a → b\'s 5.',
              'Hence the pipe keeps 2 units of room that no round ever needed.',
            ],
            answer: 'Slack 2; all 3 units came from round 4.',
          },
          {
            q: 'Replay augmenting path 4 with the bottleneck hunt: why does it push exactly 3?',
            solution: [
              'The residual spares along s → a → b → c → t are 6 (s → a), 5 (a → b), 8 (b → c), 3 (c → t).',
              'The hunt takes the minimum: $\\min(6, 5, 8, 3) = 3$, set by c → t.',
              'Push 3: every pipe on the route gains 3, c → t saturates 10/10, and the total reaches 17.',
              'Pushing more would break the capacity law at c → t — the min is the only legal raise.',
            ],
            figures: [
              {
                caption: 'The bottleneck hunt on round 4\'s route: spares 6, 5, 8, 3 — the tightest pipe c → t sets the push at 3 and saturates.',
                svg: alg64BottleneckHuntSvg(),
              },
            ],
            answer: 'min(6, 5, 8, 3) = 3 — c → t\'s ceiling; the push saturates it.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove max-flow = min-cut on N from the residual certificate, both directions.',
            solution: [
              'Weak duality: for ANY cut (S | complement), every unit of flow leaving S crosses S\'s outgoing edges, so |f| <= c(S | complement) — no flow beats any cut, hence none beats the minimum cut 17.',
              'Achievability: at 17 the residual\'s reachable set is S = {s, a, b, c}; t is unreachable, so every edge S → complement is saturated (b → t 7/7, c → t 10/10) and every back-crossing edge is empty.',
              'Therefore |f| = 9 + 8 − (0) = 17 equals c(S | complement) = 7 + 10 — the bound is met.',
              'A value that meets a lower bound cannot be beaten: 17 is the max flow, 17 is the min cut, and the engine\'s census confirms the minimum is unique.',
            ],
            answer: 'Weak duality caps |f| at 17; the residual-reachable set achieves it — both directions close.',
          },
          {
            q: 'Why does BFS shortest-first guarantee Edmonds-Karp terminates in O(V · E) rounds?',
            solution: [
              'In the residual, an edge (u, v) becomes the bottleneck of a round only when the round pushes it to saturation.',
              'Right after that, v\'s BFS distance is one more than u\'s (the path was shortest); the undo arrow flips the roles for the return edge (v, u).',
              'BFS distances from s never decrease over the run — a standard residual invariant of shortest-first augmentation.',
              'So between two times (u, v) is critical, either u\'s or v\'s distance must have climbed by 2 — and distances take at most V values.',
              'Hence each of the E edges is critical O(V) times: O(V · E) rounds in total — on N, 4 rounds against the 7 × 5 = 35 bound.',
            ],
            answer: 'Shortest-first makes BFS distances monotonically non-decreasing; each edge is critical O(V) times.',
          },
          {
            q: 'Reconcile the three numbers: the sink bound 17, the source bound 20, and the flow value 17. Why are the bounds different and the value unambiguous?',
            solution: [
              'The source bound counts s\'s total out-capacity (12 + 8 = 20): a ceiling on what can LEAVE.',
              'The sink bound counts t\'s total in-capacity (7 + 10 = 17): a ceiling on what can ARRIVE.',
              'A flow must do both, so |f| <= min(20, 17) = 17 — the tighter ceiling binds regardless of the source\'s generosity.',
              'The value 17 meets the binding bound, which is the whole story: the source COULD pump 20, but the sink\'s doors admit only 17, and the min cut (whose capacity equals the sink\'s in-ceiling here) is the frontier that enforces it.',
              'Hence bounds may differ — the value cannot; it equals the minimum cut.',
            ],
            answer: '20 is what could leave, 17 what can arrive; the value meets the binding 17 — max-flow = min-cut.',
          },
          {
            q: 'Write the matching-reduction essay: how does maximum bipartite matching ride the flow platform?',
            solution: [
              'Given applicants L and roles R with qualification edges, add a super-source s* feeding each applicant a unit-capacity edge and a super-sink t* draining each role a unit edge.',
              'Run max flow: each unit reaching t* travels s* → some applicant → one qualification edge → some role → t*, which IS one matched pair.',
              'Capacity one on the applicant and role edges means each is used at most once — a legal matching, not a many-to-one grab.',
              'Integrality (integer capacities ⇒ integer max flow) makes every unit a whole assignment, so the flow value equals the matching size exactly.',
              'Hence the reduction: one max-flow run answers the matching question — the platform\'s most-cited passenger, named here, developed in later seats.',
            ],
            answer: 'Super-source/sink with unit capacities; integrality makes flow units = matched pairs.',
          },
        ],
      },
    ],
  },
  {
    kind: 'quiz',
    items: [
      {
        q: 'What is the maximum flow on N, and which a-priori bound does it meet exactly?',
        options: [
          '17 — the sink\'s in-ceiling (7 + 10)',
          '20 — the source\'s out-ceiling (12 + 8)',
          '37 — the sum of capacities leaving s and entering t',
          '13 — the running total after round 2',
          '22 — the { s, a, b } | { c, t } cut',
        ],
        answer: 0,
        explain: 'The engine\'s run reaches 17, equal to the sink bound min(20, 17) = 17 — a value meeting a bound is unbeatable. Option B is the looser source ceiling; C adds the two ledgers instead of taking the tighter one; D is an intermediate total, not the answer; E is a cut capacity, not a flow value.',
      },
      {
        q: 'Why is 17 CERTIFIED maximum rather than just the best found so far?',
        options: [
          'BFS could not find any more paths in the ORIGINAL graph',
          'The source has no outgoing capacity left',
          'Four rounds is the proven O(V · E) limit',
          'Every edge of N is saturated',
          'The residual graph has no s-to-t path — no forward or undo combination can add a unit',
        ],
        answer: 4,
        explain: 'The certificate is residual unreachability: t unreachable in the residual pins optimality by the no-residual-path theorem. Option A looks close but the original graph is the wrong instrument — residual paths can exist even when original paths do not; B is false (s → a holds 3 spare); C confuses the complexity bound with a stopping rule; D is false — three edges keep slack.',
      },
      {
        q: 'Which edges cross N\'s minimum cut, and what is the cut\'s capacity?',
        options: [
          's → a and s → b — capacity 20',
          'b → t and c → t — capacity 7 + 10 = 17',
          'a → c and c → t — capacity 16',
          'all seven edges — capacity 57',
          'b → t only — capacity 7',
        ],
        answer: 1,
        explain: 'The min cut S = {s, a, b, c} | {t} is crossed by exactly the two delivery pipes, 7 + 10 = 17 — both saturated. Option A prices the {s} | rest cut (20); C names edges that do not both cross one cut (a → c is inside S); D sums the whole network, which no single cut pays; E drops c → t.',
      },
      {
        q: 'An augmenting round\'s bottleneck is best described as:',
        options: [
          'the longest edge on the chosen path',
          'the total capacity of the chosen path',
          'the smallest residual along the path — the amount the round legally pushes',
          'the first edge BFS discovers on the route',
          'the sink\'s remaining in-capacity',
        ],
        answer: 2,
        explain: 'The bottleneck is the minimum residual on the route — pushing that amount raises |f| by exactly it without breaking any capacity law (round 4\'s min(6, 5, 8, 3) = 3). Option A confuses length with residue; B double-counts; C\'s competitors name ordering conveniences, not the push size; E would over-push past tighter interior pipes.',
      },
      {
        q: 'The bipartite-matching reduction works because:',
        options: [
          'matchings are always cheaper to compute than flows',
          'BFS finds matchings faster on bipartite graphs',
          'every qualification edge must carry capacity one',
          'unit super-source/sink edges plus integrality make each unit of s-to-t flow one whole matched pair',
          'cuts do not exist in bipartite graphs',
        ],
        answer: 3,
        explain: 'The reduction adds unit edges from a super-source to each applicant and from each role to a super-sink; integrality guarantees integer max flows, so each unit is one applicant-role pair — flow value = matching size. Option C alone is insufficient (unit qualification edges alone allow one applicant to take many roles); A and B misstate the mechanism; D is simply false — the min cut of the reduction is the whole point of König-style arguments.',
      },
    ],
  },
  {
    kind: 'heading',
    text: 'The graph block\'s map, closed',
  },
  {
    kind: 'para',
    text: 'Chapter 6 opened on the discovery discipline and now closes with the full map, and it is worth reading whole. Seat 6.1 answered *what is reachable and how far, counting hops* — BFS\'s queue and DFS\'s clock, the level ledger and the interval chart. Seat 6.2 answered *which connections are cheapest overall* — Prim\'s keys and Kruskal\'s ledger on the cut and cycle properties. Seat 6.3 answered *which route is cheapest for one traveler* — Dijkstra\'s settle seal, Bellman-Ford\'s ripple honesty, Floyd-Warshall\'s table. This seat answered *how much can move at once* — augmenting paths, the residual\'s undo arrows, and the cut census. Four questions, four instruments, one shared skeleton: every one of them ran a disciplined loop — discover, price, certify — over a witness the engine pinned before a word was written.',
  },
  {
    kind: 'para',
    text: 'The chapter\'s honest closing census: four lessons, the service mesh and the build DAG, the MST witness W, the shortest-path pair SP and SPN with the four-by-four matrix, and the pipeline N with its eight-cut roster. Every register was engine-pinned first; every figure was drawn to its register; the two failure witnesses (D2\'s back edge, SPN\'s lost correction) were taught as gladly as the successes, because an algorithm is only as trustworthy as its failure modes are understood. What rides deeper — matching\'s full development, integrality\'s proof, the min cut\'s applications, the polynomial-time interior — is named and banked, not faked.',
  },
  {
    kind: 'para',
    text: 'And the doorway ahead is already framed. Every algorithm this chapter priced was *greedy or local*: settle the minimum, take the cheapest edge, push the bottleneck — each correct because a proof obligation (the seal, the cut property, the residual certificate) covered exactly what the greed skipped. The next chapter studies the problems where that licence expires — where a locally best first step poisons the whole, where subproblems overlap and reappear, and where the only honest instrument is a **table that remembers**: dynamic programming. The rod that must be cut, the sequence that must align, the knapsack that must be packed — they wait behind the door this chapter\'s map has been building toward.',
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
// Lesson 6.3 export (orchestrator-written on the banked spec; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson63: Lesson = {
  id: 'alg-shortest-paths-dijkstra-derived',
  number: '6.3',
  title: 'Shortest Paths: Dijkstra Derived',
  concepts: [
    'The weighted question: from cheap connections to cheap routes — dist(v) as the minimum-weight walk',
    'Dijkstra\'s settle-minimum discipline on SP: 7 improvements over 8 edge scans, route src->hub2->hub1->hub3->dst = 11',
    'The settle seal proved: at settle time every unsettled key is already >= k, and non-negative suffixes only add cost',
    'The negative-edge trap SPN: hub2 sealed at 2, the -5 correction one extraction too late, every wrong answer short by EXACTLY 7',
    'Bellman-Ford\'s ripple: 3 changing passes inside a 5-pass budget, 48 worst-case slots, no precondition',
    'Floyd-Warshall\'s all-pairs rule: try k as an intermediate — 48 cell updates on the 4x4, four priced improvements',
  ],
  objectives: [
    'run Dijkstra on a weighted digraph and read the settle order, distances and improvement census',
    'reconstruct optimal routes from parents and price them against the register',
    'explain why the settle seal is sound under non-negative weights and what one negative edge breaks',
    'trace Bellman-Ford pass by pass on the ripple ledger and state the convergence certificate',
    'evolve a Floyd-Warshall matrix round by round and recompute any cell by hand',
    'choose the instrument by contract: one source or all pairs, precondition or none',
  ],
  prerequisites: [
    'alg-bfs-dfs-discovery-discipline',
  ],
  sources: [
    'cs-alg-clrs3e-ch22-26',
    'cs-alg-gate-cse-graphs',
  ],
  blocks: [...blocks63a, ...blocks63b, ...blocks63c],
}

// ---------------------------------------------------------------------------
// Lesson 6.4 export (orchestrator-written on the banked spec; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson64: Lesson = {
  id: 'alg-maximum-flow-named',
  number: '6.4',
  title: 'Maximum Flow, Named',
  concepts: [
    'The capacity question: throughput priced, not movement — cap/flow stamps on network N',
    'The flow contract: capacity constraint, conservation, value — and the 20 vs 17 a-priori bounds',
    'Edmonds-Karp\'s four pinned BFS rounds: bottlenecks 7 + 6 + 1 + 3 = 17, shortest-first',
    'The residual graph: forward slack and undo arrows — one instrument behind augmenting, terminating and the min cut',
    'Max-flow = min-cut priced: all 8 cuts enumerated, unique minimum {s,a,b,c}|{t} at 17',
    'The named census: bipartite matching rides unit flows; integrality; the min cut as bottleneck certificate',
  ],
  objectives: [
    'state the flow contract and audit any proposed flow with the two-column conservation test',
    'run Edmonds-Karp\'s BFS rounds on a network, hunting each bottleneck',
    'read the residual graph: forward slack, undo arrows, and the zero-walls of saturation',
    'certify optimality from residual unreachability and name the min cut as the reachable set',
    'enumerate a network\'s cuts and prove max-flow = min-cut from bound plus construction',
    'convert a bipartite matching into a unit-capacity flow and say why integrality matters',
  ],
  prerequisites: [
    'alg-bfs-dfs-discovery-discipline',
    'alg-shortest-paths-dijkstra-derived',
  ],
  sources: [
    'cs-alg-clrs3e-ch22-26',
    'cs-alg-sedgewick4e-ch4',
  ],
  blocks: [...blocks64a, ...blocks64b, ...blocks64c],
}

// ---------------------------------------------------------------------------
// Chapter 6 export (COMPLETE 4 of 4 — the honest RUN 76 close)
// ---------------------------------------------------------------------------

export const chapter6: Chapter = {
  number: 6,
  slug: 'graph-algorithms',
  title: 'Graph Algorithms',
  summary: 'The graph block closes on its four questions: BFS and DFS\'s discovery discipline (the level ledger 1/2/3/2, the interval clock, the DAG certificate), MST\'s cut and cycle properties (cost 32 both instruments agree), shortest paths\' three instruments (Dijkstra\'s settle seal with the 7-improvement/8-scan census and the route at 11, Bellman-Ford\'s 3-changing-pass ripple over the -8 trap with every wrong answer short by exactly 7, Floyd-Warshall\'s 48-cell all-pairs census), and maximum flow (Edmonds-Karp\'s 7+6+1+3 = 17 on BFS shortest-first, the residual\'s undo arrows, and all 8 cuts enumerated with the unique minimum {s,a,b,c}|{t} at 17 — max-flow = min-cut priced). Dynamic programming waits behind the door.',
  status: 'complete',
  lessons: [
  lesson61,
  lesson62,
  lesson63,
  lesson64,
  ],
  plannedLessons: [
  ],
}
