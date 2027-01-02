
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

