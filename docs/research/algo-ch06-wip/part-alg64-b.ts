import type { Block } from '../../../src/data/library/types'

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
