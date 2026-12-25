import type { Block } from '../../../src/data/library/types'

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
