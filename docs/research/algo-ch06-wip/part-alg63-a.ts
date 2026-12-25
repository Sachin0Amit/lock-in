import type { Block } from '../../../src/data/library/types'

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
