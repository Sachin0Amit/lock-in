import type { Block } from '../../../src/data/library/types'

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
