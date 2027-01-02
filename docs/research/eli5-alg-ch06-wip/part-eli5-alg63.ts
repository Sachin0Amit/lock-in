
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
