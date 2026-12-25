import type { Block } from '../../../src/data/library/types'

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
  s += '<text x="200" y="192" text-anchor="middle" font-size="11.5" fill="#64748b">d 2, SEALED</text>'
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
