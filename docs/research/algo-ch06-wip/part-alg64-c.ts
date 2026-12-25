import type { Block } from '../../../src/data/library/types'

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
  s += '<text x="30" y="380" font-size="12.5" font-weight="800" fill="#1e293b">the census is exhaustive: 2&#179; = 8 subsets of { a, b, c } &#8212; the minimum 17 is UNIQUE, and its crossing edges are exactly the saturated ones</text>'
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
