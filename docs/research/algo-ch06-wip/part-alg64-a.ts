import type { Block } from '../../../src/data/library/types'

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
