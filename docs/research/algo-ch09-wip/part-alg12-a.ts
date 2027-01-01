import type { Block } from '../../../src/data/library/types'

/* ================================================================== */
/* 10.2 THE CATALOG CRAFT: RECOGNISING THE FAMILY — CS RUN 80, seat    */
/* alg12, part A. Born-ELI5 per protocol amendment 17 (COMMON_SPEC).   */
/* Every number below was verified by the pre-flight engine BEFORE any */
/* prose was written, from the book's own pinned registers: the 5-act  */
/* roster A[0,10), B[1,2), C[3,4), D[5,6), E[7,8) with earliest-finish */
/* greedy 4 = optimum (brute force over the 2⁵ = 32 pick-sets); the    */
/* bag capacity 10 with A w5 v30, B w3 v21, C w8 v24 — fractional      */
/* greedy 57 vs 0/1 optimum 51, the family split; subsets 32 for five  */
/* keepsakes; shortest paths polytime, longest simple paths NP-hard.   */
/* SVG law: sanctioned palette only, every svg carries aria-label,     */
/* Unicode superscripts only inside SVG text (no caret anywhere in     */
/* plain text), no unescaped '<' in svg text, pill width computed from */
/* the label, white text only on dark shapes, badge digits >= 10.5.    */
/* ================================================================== */

/* A small chip whose width grows with its label (never a fixed box). */
function chip12a(x: number, y: number, label: string, fill: string, ink: string, stroke: string): string {
  const w = Math.round(label.length * 6.1 + 16)
  return `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><text x="${x + w / 2}" y="${y + 16.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 1 — the recognition flowchart: shape -> family ->       */
/* technique -> cost, with two example chip-trails under it.           */
function flowchart12a(): string {
  const W = 640
  const H = 356
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a12a-g" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#334155"/></marker></defs>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the recognition flowchart: four questions, left to right</text>`
  const stages = [
    { x: 24, t: 'the SHAPE', q: 'what does the puzzle hand you?', c: '#2563eb' },
    { x: 186, t: 'the FAMILY', q: 'which shelf does it live on?', c: '#7c3aed' },
    { x: 348, t: 'the TECHNIQUE', q: 'which tool does the shelf keep?', c: '#059669' },
    { x: 510, t: 'the COST', q: 'what bill will the tool pay?', c: '#dc2626' },
  ]
  stages.forEach((s) => {
    out += `<rect x="${s.x}" y="46" width="118" height="78" rx="10" fill="#ffffff" stroke="${s.c}" stroke-width="2.2"/>`
    out += `<text x="${s.x + 59}" y="76" font-size="11.5" font-weight="700" text-anchor="middle" fill="${s.c}">${s.t}</text>`
    out += `<text x="${s.x + 59}" y="96" font-size="9.5" text-anchor="middle" fill="#64748b">${s.q}</text>`
    out += `<text x="${s.x + 59}" y="112" font-size="9.5" text-anchor="middle" fill="#94a3b8">ask this first</text>`
  })
  for (const ax of [142, 304, 466]) {
    out += `<line x1="${ax}" y1="85" x2="${ax + 40}" y2="85" stroke="#334155" stroke-width="2" marker-end="url(#a12a-g)"/>`
  }
  /* example trail one: the roster */
  out += `<text x="24" y="160" font-size="10.5" font-weight="700" fill="#334155">trail one</text>`
  out += chip12a(24, 170, 'a roster of acts', '#dbeafe', '#1e293b', '#2563eb')
  out += `<line x1="146" y1="182" x2="176" y2="182" stroke="#334155" stroke-width="1.6" marker-end="url(#a12a-g)"/>`
  out += chip12a(180, 170, 'greedy', '#fef9c3', '#1e293b', '#dc2626')
  out += `<line x1="266" y1="182" x2="296" y2="182" stroke="#334155" stroke-width="1.6" marker-end="url(#a12a-g)"/>`
  out += chip12a(300, 170, 'earliest finish', '#dcfce7', '#1e293b', '#059669')
  out += `<line x1="422" y1="182" x2="452" y2="182" stroke="#334155" stroke-width="1.6" marker-end="url(#a12a-g)"/>`
  out += chip12a(456, 170, 'n log n + a proof', '#fee2e2', '#334155', '#dc2626')
  /* example trail two: the bag */
  out += `<text x="24" y="228" font-size="10.5" font-weight="700" fill="#334155">trail two</text>`
  out += chip12a(24, 238, 'whole items, weight cap', '#dbeafe', '#1e293b', '#2563eb')
  out += `<line x1="204" y1="250" x2="234" y2="250" stroke="#334155" stroke-width="1.6" marker-end="url(#a12a-g)"/>`
  out += chip12a(238, 238, 'dynamic programming', '#fef9c3', '#1e293b', '#dc2626')
  out += `<line x1="412" y1="250" x2="442" y2="250" stroke="#334155" stroke-width="1.6" marker-end="url(#a12a-g)"/>`
  out += chip12a(446, 238, 'a table over weights', '#dcfce7', '#1e293b', '#059669')
  out += `<text x="${W / 2}" y="296" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">name the family before you open the toolbox — the toolbox choice is downstream</text>`
  out += `<text x="${W / 2}" y="316" font-size="10.5" text-anchor="middle" fill="#64748b">if no family fits, the shape question was asked too softly: sharpen it and walk again</text>`
  out += `<text x="${W / 2}" y="336" font-size="10.5" text-anchor="middle" fill="#94a3b8">recognition first; cleverness second</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The recognition flowchart. Four stage boxes left to right: the shape, what does the puzzle hand you; the family, which shelf does it live on; the technique, which tool does the shelf keep; the cost, what bill will the tool pay. Arrows connect the stages. Below, two example chip trails: a roster of acts leads to greedy, then earliest finish, then n log n plus a proof; whole items with a weight cap leads to dynamic programming, then a table over weights. The footer says name the family before you open the toolbox, and if no family fits, sharpen the shape question and walk again.">${out}</svg>`
}

/* Body figure 2 — the 5-act roster timeline with the greedy picks.    */
function roster12a(): string {
  const W = 640
  const H = 312
  const x0 = 96
  const unit = (600 - x0) / 10
  const X = (t: number) => x0 + t * unit
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the 5-act roster: four cartoons and one long film</text>`
  /* time axis */
  out += `<line x1="${x0}" y1="252" x2="600" y2="252" stroke="#94a3b8" stroke-width="1.5"/>`
  for (let t = 0; t <= 10; t += 2) {
    out += `<line x1="${X(t)}" y1="248" x2="${X(t)}" y2="256" stroke="#94a3b8" stroke-width="1.5"/>`
    out += `<text x="${X(t)}" y="270" font-size="10" text-anchor="middle" fill="#64748b">${t}</text>`
  }
  out += `<text x="614" y="270" font-size="10" text-anchor="middle" fill="#94a3b8">min</text>`
  const rows = [
    { n: 'A', s: 0, f: 10, fill: '#fee2e2', st: '#dc2626', tag: 'the long film — skipped' },
    { n: 'B', s: 1, f: 2, fill: '#dcfce7', st: '#059669', tag: 'picked 1st' },
    { n: 'C', s: 3, f: 4, fill: '#dcfce7', st: '#059669', tag: 'picked 2nd' },
    { n: 'D', s: 5, f: 6, fill: '#dcfce7', st: '#059669', tag: 'picked 3rd' },
    { n: 'E', s: 7, f: 8, fill: '#dcfce7', st: '#059669', tag: 'picked 4th' },
  ]
  rows.forEach((r, i) => {
    const y = 56 + i * 36
    out += `<text x="${x0 - 12}" y="${y + 16}" font-size="11.5" font-weight="700" text-anchor="end" fill="#334155">${r.n}</text>`
    out += `<rect x="${X(r.s)}" y="${y}" width="${((r.f - r.s) * unit).toFixed(1)}" height="24" rx="6" fill="${r.fill}" stroke="${r.st}" stroke-width="1.8"/>`
    out += `<text x="${(X(r.s) + X(r.f)) / 2}" y="${y + 16}" font-size="10" font-weight="700" text-anchor="middle" fill="${r.st === '#dc2626' ? '#dc2626' : '#047857'}">${r.s} to ${r.f}</text>`
    out += `<text x="${X(r.f) + 12}" y="${y + 16}" font-size="10" fill="${r.st === '#dc2626' ? '#dc2626' : '#047857'}" font-weight="${r.st === '#dc2626' ? '700' : '400'}">${r.tag}</text>`
  })
  out += `<rect x="418" y="252" width="182" height="26" rx="13" fill="#dcfce7" stroke="#047857" stroke-width="2"/>`
  out += `<text x="509" y="270" font-size="12" font-weight="700" text-anchor="middle" fill="#047857">greedy books 4 = optimum</text>`
  out += `<text x="${W / 2}" y="298" font-size="10.5" text-anchor="middle" fill="#64748b">brute force over all 2⁵ = 32 pick-sets agrees: the unique best set is {B, C, D, E}</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A timeline from minute 0 to 10 with five act bars. Act A, the long film from 0 to 10, is drawn red and skipped. Acts B from 1 to 2, C from 3 to 4, D from 5 to 6 and E from 7 to 8 are drawn green and tagged picked first through picked fourth. A green stamp reads greedy books 4 equals optimum, and the footer notes that brute force over all 32 pick-sets agrees the unique best set is B, C, D and E.">${out}</svg>`
}

/* Body figure 3 — the 51 vs 57 family split, two shelves.             */
function split12a(): string {
  const W = 640
  const H = 330
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">same three treasures, two families, two answers</text>`
  /* left panel: fractional family */
  out += `<rect x="24" y="44" width="286" height="196" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2.2"/>`
  out += `<text x="167" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#047857">the fractional family</text>`
  out += `<text x="167" y="84" font-size="9.5" text-anchor="middle" fill="#64748b">cutting allowed — greedy has a proof</text>`
  out += chip12a(44, 100, 'B: 3 kg, 21 joy', '#dcfce7', '#1e293b', '#059669')
  out += chip12a(44, 132, 'A: 5 kg, 30 joy', '#dcfce7', '#1e293b', '#059669')
  out += chip12a(44, 164, '2 kg of C: 6 joy', '#fef9c3', '#334155', '#dc2626')
  out += `<text x="300" y="148" font-size="9.5" text-anchor="end" fill="#64748b">cut 2 of C's 8 kg</text>`
  out += `<rect x="120" y="196" width="120" height="30" rx="15" fill="#059669"/>`
  out += `<text x="180" y="216" font-size="14" font-weight="700" text-anchor="middle" fill="#ffffff">57</text>`
  /* right panel: whole-item family */
  out += `<rect x="330" y="44" width="286" height="196" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>`
  out += `<text x="473" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563eb">the whole-item family</text>`
  out += `<text x="473" y="84" font-size="9.5" text-anchor="middle" fill="#64748b">no cutting — dynamic programming's shelf</text>`
  out += chip12a(350, 100, 'A: 5 kg, 30 joy', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12a(350, 132, 'B: 3 kg, 21 joy', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12a(350, 164, 'C alone: too greedy', '#fee2e2', '#334155', '#dc2626')
  out += `<text x="606" y="148" font-size="9.5" text-anchor="end" fill="#64748b">{A, C} weighs 13 — over</text>`
  out += `<rect x="426" y="196" width="120" height="30" rx="15" fill="#2563eb"/>`
  out += `<text x="486" y="216" font-size="14" font-weight="700" text-anchor="middle" fill="#ffffff">51</text>`
  /* the split */
  out += `<line x1="310" y1="142" x2="330" y2="142" stroke="#334155" stroke-width="2" stroke-dasharray="4 3"/>`
  out += `<text x="${W / 2}" y="272" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">the family split: 51 vs 57 — one cutting rule apart, 6 joy apart</text>`
  out += `<text x="${W / 2}" y="292" font-size="10.5" text-anchor="middle" fill="#64748b">densities: B 7.0, A 6.0, C 3.0 — the greedy order is B, then A, then C</text>`
  out += `<text x="${W / 2}" y="312" font-size="10.5" text-anchor="middle" fill="#94a3b8">recognising WHICH family you are in is the whole game</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two shelves side by side over the same three treasures A weighing 5 worth 30, B weighing 3 worth 21 and C weighing 8 worth 24, with a bag of capacity 10. The fractional family shelf takes B, then A, then cuts 2 kilograms of C for 6 joy, stamped 57 in green. The whole-item family shelf takes A and B for 51, stamped 51 in blue, and marks that the set A and C weighs 13 and does not fit. The footer names the family split 51 versus 57, six joy apart, with densities B 7.0, A 6.0 and C 3.0.">${out}</svg>`
}

/* Body figure 4 — one graph, two fates: shortest vs longest simple.   */
function fates12a(): string {
  const W = 640
  const H = 318
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">one little graph, two opposite fates</text>`
  /* nodes */
  const nodes = { s: [96, 168], m: [238, 168], a: [238, 76], b: [392, 76], t: [532, 168] }
  const edges: [keyof typeof nodes, keyof typeof nodes][] = [
    ['s', 'm'], ['m', 't'], ['s', 'a'], ['a', 'b'], ['b', 't'],
  ]
  edges.forEach(([u, v]) => {
    out += `<line x1="${nodes[u][0]}" y1="${nodes[u][1]}" x2="${nodes[v][0]}" y2="${nodes[v][1]}" stroke="#cbd5e1" stroke-width="3"/>`
  })
  /* green shortest path s-m-t */
  out += `<line x1="${nodes.s[0]}" y1="${nodes.s[1]}" x2="${nodes.m[0]}" y2="${nodes.m[1]}" stroke="#059669" stroke-width="5"/>`
  out += `<line x1="${nodes.m[0]}" y1="${nodes.m[1]}" x2="${nodes.t[0]}" y2="${nodes.t[1]}" stroke="#059669" stroke-width="5"/>`
  /* red longest path s-a-b-t */
  out += `<line x1="${nodes.s[0]}" y1="${nodes.s[1]}" x2="${nodes.a[0]}" y2="${nodes.a[1]}" stroke="#dc2626" stroke-width="5" stroke-dasharray="9 5"/>`
  out += `<line x1="${nodes.a[0]}" y1="${nodes.a[1]}" x2="${nodes.b[0]}" y2="${nodes.b[1]}" stroke="#dc2626" stroke-width="5" stroke-dasharray="9 5"/>`
  out += `<line x1="${nodes.b[0]}" y1="${nodes.b[1]}" x2="${nodes.t[0]}" y2="${nodes.t[1]}" stroke="#dc2626" stroke-width="5" stroke-dasharray="9 5"/>`
  Object.entries(nodes).forEach(([k, [x, y]]) => {
    out += `<circle cx="${x}" cy="${y}" r="16" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>`
    out += `<text x="${x}" y="${y + 5}" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">${k}</text>`
  })
  /* fate tags */
  out += `<rect x="120" y="216" width="196" height="26" rx="13" fill="#dcfce7" stroke="#047857" stroke-width="1.8"/>`
  out += `<text x="218" y="234" font-size="11" font-weight="700" text-anchor="middle" fill="#047857">shortest: 2 hops — polytime lane</text>`
  out += `<rect x="330" y="216" width="222" height="26" rx="13" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>`
  out += `<text x="441" y="234" font-size="11" font-weight="700" text-anchor="middle" fill="#dc2626">longest simple: 3 hops — NP-hard lane</text>`
  out += `<text x="${W / 2}" y="276" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">same graph, same corners — but the two questions live on different shelves</text>`
  out += `<text x="${W / 2}" y="296" font-size="10.5" text-anchor="middle" fill="#64748b">swap min for max on a DAG and longest path turns easy; on loops it never does</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A small graph with five nodes s, m, a, b and t. The green solid path s to m to t marks the shortest route of 2 hops, tagged as the polytime lane. The red dashed path s to a to b to t marks the longest simple route of 3 hops, tagged as the NP-hard lane. The footer says the same graph carries two opposite fates, and that on a DAG swapping min for max makes longest path easy, while on graphs with loops it never does.">${out}</svg>`
}

/* Body figure 5 — counting versus enumerating the 32 subsets.         */
function subsets12a(): string {
  const W = 640
  const H = 300
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">five keepsakes, 2⁵ = 32 subsets — one census, two jobs</text>`
  /* left: the counter (DP) */
  out += `<rect x="24" y="44" width="286" height="182" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>`
  out += `<text x="167" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563eb">the counter (dynamic programming)</text>`
  for (let i = 0; i < 5; i++) {
    out += `<circle cx="${64 + i * 42}" cy="100" r="13" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>`
    out += `<text x="${64 + i * 42}" y="105" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">${i + 1}</text>`
  }
  out += `<text x="167" y="140" font-size="13" font-weight="700" text-anchor="middle" fill="#1e293b">2⁵ = 32 subsets</text>`
  out += `<text x="167" y="162" font-size="9.8" text-anchor="middle" fill="#64748b">a table keeps only the best value per weight</text>`
  out += `<text x="167" y="180" font-size="9.8" text-anchor="middle" fill="#64748b">no subset is ever written out</text>`
  out += `<text x="167" y="206" font-size="10" font-weight="700" text-anchor="middle" fill="#2563eb">counting — the cheap job</text>`
  /* right: the enumerator (backtracking) */
  out += `<rect x="330" y="44" width="286" height="182" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>`
  out += `<text x="473" y="68" font-size="11.5" font-weight="700" text-anchor="middle" fill="#dc2626">the enumerator (backtracking)</text>`
  /* small take/skip tree */
  out += `<line x1="473" y1="88" x2="413" y2="118" stroke="#94a3b8" stroke-width="1.6"/>`
  out += `<line x1="473" y1="88" x2="533" y2="118" stroke="#94a3b8" stroke-width="1.6"/>`
  out += `<line x1="413" y1="124" x2="367" y2="154" stroke="#94a3b8" stroke-width="1.6"/>`
  out += `<line x1="413" y1="124" x2="459" y2="154" stroke="#94a3b8" stroke-width="1.6"/>`
  out += `<line x1="533" y1="124" x2="487" y2="154" stroke="#94a3b8" stroke-width="1.6"/>`
  out += `<line x1="533" y1="124" x2="579" y2="154" stroke="#94a3b8" stroke-width="1.6"/>`
  for (const [tx, ty, lb] of [[473, 92, 'keep 1?'], [413, 120, 'skip'], [533, 120, 'take'], [367, 158, '. . .'], [459, 158, '. . .'], [487, 158, '. . .'], [579, 158, '. . .']] as [number, number, string][]) {
    out += `<circle cx="${tx}" cy="${ty}" r="3.2" fill="#64748b"/>`
    out += `<text x="${tx}" y="${ty + 16}" font-size="9.5" text-anchor="middle" fill="#64748b">${lb}</text>`
  }
  out += `<text x="473" y="188" font-size="10" font-weight="700" text-anchor="middle" fill="#dc2626">all 32 leaves get listed, one by one</text>`
  out += `<text x="473" y="206" font-size="10" font-weight="700" text-anchor="middle" fill="#dc2626">enumerating — the honest, heavy job</text>`
  out += `<text x="${W / 2}" y="256" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">same census, two different families: DP counts, backtracking enumerates</text>`
  out += `<text x="${W / 2}" y="276" font-size="10.5" text-anchor="middle" fill="#64748b">the bag's 3 treasures own 2³ = 8 subsets; five keepsakes own 32 — both brute-forceable, neither scales</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two panels over the same census of five keepsakes. The left panel, the counter, shows five numbered keepsakes and the count 2 to the fifth equals 32, with a table that keeps only the best value per weight and never writes a subset out, tagged counting, the cheap job. The right panel, the enumerator, shows a small take-or-skip tree whose every one of 32 leaves gets listed one by one, tagged enumerating, the honest heavy job. The footer says the same census belongs to two different families: dynamic programming counts, backtracking enumerates.">${out}</svg>`
}

export const blocks12a: Block[] = [
  { kind: 'para', text: 'Picture a bird-watcher on a Saturday morning walk. A small brown bird hops onto the fence. The bird-watcher does not open the big book first. She looks, and she says: house sparrow. Only THEN does she check the page. The book confirms her. The bird was named before the book was opened.' },
  { kind: 'para', text: 'That is a craft, and it has a name: recognition. This lesson is about doing the same thing with algorithm problems. A puzzle hops onto your desk. You look at its shape. You name its family. Only then do you open the toolbox. Nine chapters of this book filled the toolbox. Today we practise the naming that points at the right drawer.' },
  { kind: 'para', text: 'Here is the plan, small and plain. First we learn the reading discipline that the catalog craft teaches. Then we walk the recognition flowchart. Then we meet the archetype witnesses, one per family, each carrying this book\'s own pinned numbers. By the end, twelve witness problems will live in one table, and you will name them the way the bird-watcher names birds.' },
  { kind: 'heading', text: 'The Bird-Watcher Opens the Book' },
  { kind: 'callout', tone: 'definition', title: 'Recognition', text: 'A problem is said to be recognised when its input shape is matched to a known family of problems, so that the family\'s technique and cost promise apply to it. In five-year-old words: recognition is naming the bird before opening the book. The shape tells you which shelf the puzzle lives on, and the shelf tells you which tool to reach for.' },
  { kind: 'para', text: 'Where does a young birder learn the birds? From a field guide. Where does a young algorithm designer learn the families? From a catalog. Steven Skiena\'s handbook carries a catalog of 75 algorithm problems, and its lesson is a lesson of SHAPE, not of any single entry: every entry shares one skeleton, so a reader can flip to the right page fast.' },
  { kind: 'callout', tone: 'historical', title: 'The catalog as a reading discipline', text: 'The Algorithm Design Manual by Steven S. Skiena put its problem catalog at the front of the book\'s second half, with the second edition in 2008 and the third edition in 2020. We study its STRUCTURE only — never its words: each entry states what comes in, what must go out, walks the family of known techniques, and ends with pointers to code and to cousin problems. That skeleton is the discipline: read shape first, then family, then technique, then pointers. Our own witness numbers below recompute this book\'s chapters 2 to 9.' },
  { kind: 'list', marker: 'roman', items: [
    'Input description — what the puzzle hands you, in its own clothes.',
    'Problem description — what must come out, one sentence.',
    'Discussion — the family walk: which techniques apply, which fail, and why.',
    'Implementations and notes — where working code lives, and the small print.',
    'Related problems — the cousins, so one hit leads to the next.',
  ] },
  { kind: 'callout', tone: 'definition', title: 'Family', text: 'A family is said to be the set of problems that share one input shape and yield to one dominant technique with one cost pattern. In five-year-old words: a family is a shelf in the toolbox. Rosters of start-and-finish pairs live on the greedy shelf. Bags with a weight cap live on the dynamic-programming shelf. Naming the shelf is recognition.' },
  { kind: 'heading', text: 'The Recognition Flowchart' },
  { kind: 'para', text: 'Recognition is a walk with four stops. Stop one: the shape — what does the puzzle hand you? Rosters? Bags? Graphs? Segments? Stop two: the family — which shelf fits that shape? Stop three: the technique — which tool does that shelf keep? Stop four: the cost — what bill will the tool pay, and does it carry a proof?' },
  { kind: 'figure', caption: 'The recognition flowchart: shape, then family, then technique, then cost. Two example trails show the walk working: a roster of acts lands on the greedy shelf with earliest finish; whole items under a weight cap land on dynamic programming with a table over weights. Naming the family comes BEFORE opening the toolbox.', svg: flowchart12a() },
  { kind: 'para', text: 'Notice what the flowchart does NOT promise. It does not promise the answer. It promises the right drawer. Every drawer in this book was earned in an earlier chapter — the proofs, the tables, the sweeps, the promises. Recognition just stops you from fishing in the wrong drawer, which is the most expensive mistake in the craft.' },
  { kind: 'terms', items: [
    { term: 'recognition', def: 'Matching a problem\'s shape to a family before choosing any tool — the bird-watcher\'s move, done on puzzles.' },
    { term: 'the catalog', def: 'The book\'s own shelf of witness problems — one per family, each carrying pinned numbers this engine computed first. The catalog carries 12 witness problems.' },
    { term: 'family', def: 'A shelf of problems sharing one shape and one dominant technique, with one cost pattern — greedy, dynamic programming, geometry, and so on.' },
    { term: 'witness problem', def: 'A small worked instance whose numbers are pinned, so the family\'s verdict can be checked by hand and by brute force.' },
    { term: 'technique', def: 'The tool a family keeps: earliest-finish greedy, DP tables, sweep lines, Bloom arrays, doubling tables.' },
    { term: 'cost promise', def: 'The bill the technique pays, with its proof if it has one: n log n plus an exchange argument, nW for a table, amortized 3 per arrival.' },
  ] },
  { kind: 'heading', text: 'Archetype One: the Roster of Acts' },
  { kind: 'para', text: 'First archetype. A school hall rents by the minute. Five shows want the room. Each show has a start and a finish. The question: book the MOST shows the room can honestly hold. Can you see the shape? Pairs of starts and finishes, lining up for the same single room.' },
  { kind: 'para', text: 'You own this roster already — it is the greedy chapter\'s W1. The long film **A** runs from 0 to 10. Four one-minute cartoons tuck inside it: **B** from 1 to 2, **C** from 3 to 4, **D** from 5 to 6, **E** from 7 to 8. The engine brute-forced all 2⁵ = 32 pick-sets. The optimum is 4, and {B, C, D, E} is the unique winner. The earliest-START rule books only A — a 1. The earliest-finish rule books 4.' },
  { kind: 'derivation', title: 'The earliest-finish walk on the 5-act roster', statement: 'Sort the roster by finish time and take every act that fits after the room frees. Watch the picks line up.', steps: [
    { label: 'Sort by finish time', formula: 'B\\ (2),\\ C\\ (4),\\ D\\ (6),\\ E\\ (8),\\ A\\ (10)', explanation: 'Now, the order by earliest finish is B, C, D, E, and the long film A comes last at minute 10.' },
    { label: 'Take the first finisher', formula: '\\text{pick } B,\\ \\text{room frees at } 2', explanation: 'B ends at minute 2, the smallest finish on the whole roster, so the greedy bites first there.' },
    { label: 'March down the row', formula: 'C\\ (3 \\ge 2),\\ D\\ (5 \\ge 4),\\ E\\ (7 \\ge 6)', explanation: 'So, C starts after 2, D starts after 4, E starts after 6 — each cartoon slides in as the room frees.' },
    { label: 'Face the long film', formula: 'A\\ \\text{starts at } 0 < 8', explanation: 'A started before the room was free, so the rule skips it — one skip, no agony.' },
  ], result: 'Earliest-finish greedy 4 = optimum on the 5-act roster — the brute-forced best is the same {B, C, D, E}.' },
  { kind: 'figure', caption: 'The 5-act roster on a timeline. The long film A spans 0 to 10 and is skipped; the four cartoons B, C, D, E are picked in finish order. The verdict stamp: greedy books 4 = optimum, and brute force over all 2⁵ = 32 pick-sets confirms {B, C, D, E} is the unique best set.', svg: roster12a() },
  { kind: 'callout', tone: 'insight', title: 'Why this is an archetype, not just a story', text: 'The archetype is the LINK, not the roster. Whenever a puzzle hands you one resource and a pile of start-finish pairs, the greedy shelf lights up, and the earliest-finish tool comes with a proof (the exchange argument from the greedy chapter). Recognising the shape took one glance; the proof came free with the family. That is the craft paying rent. In five-year-old words: once you know it is a sparrow, you already know it cracks seeds, not worms.' },
  { kind: 'heading', text: 'Archetype Two: the Bag under Weight' },
  { kind: 'para', text: 'Second archetype. You pack a bag that holds 10 kilograms. Three treasures: **A** weighs 5 and is worth 30, **B** weighs 3 and is worth 21, **C** weighs 8 and is worth 24. Same items all lesson long. The shape is a bag with a cap and valuables — and here recognition must sharpen one question before it can name a family: may you CUT a treasure?' },
  { kind: 'para', text: 'The two answers live on two different shelves. If cutting is allowed — the fractional family — the density greedy fills in density order and carries a proof. The densities read: B 7.0, A 6.0, C 3.0. So the fill takes all of B (21), all of A (30), then 2 of C\'s 8 kilograms for 6 more joy: 57 in total, and 57 is provably the fractional best.' },
  { kind: 'para', text: 'If whole items only — the 0/1 family — the greedy order still fills B then A, but the leftover 2 kilograms cannot hold any whole item, and the fill stops at 51. Is 51 the best whole pack? The engine checked every subset: {A} 30, {B} 21, {C} 24, {A, B} 51, {A, C} 54 but weighing 13 — over the cap, {B, C} 45 at 11, everything 75 at 16. The whole-item optimum is 51 from {A, B}.' },
  { kind: 'example', title: 'Price the family split', steps: [
    'Sol. Sort the treasures by density: B earns 7.0 per kilogram, A earns 6.0, C earns 3.0.',
    'Now, in the fractional family the fill is B, then A, then a 2-kilogram slice of C worth 6: the total is 21 + 30 + 6 = 57, and no fractional pack can beat it.',
    'So, in the whole-item family the same order fills B and A for 51, and the leftover 2 kilograms fit nothing whole.',
    'Now, the engine enumerated every whole subset: {A, C} would earn 54 but weighs 13, and {B, C} earns 45 at 11 — both over the cap of 10.',
    'Hence the 0/1 optimum is 51 from {A, B}, and the register reads 51 vs 57 — the family split, 6 joy priced by one cutting rule.',
  ], answer: 'fractional 57, whole-item 51 — the family split is 6' },
  { kind: 'figure', caption: 'The 51-vs-57 family split on the same three treasures. Left: the fractional family cuts 2 kilograms of C and stamps 57. Right: the whole-item family keeps A and B whole and stamps 51, while {A, C} at weight 13 is drawn as too heavy. The split, 6 joy, is the price of the one-word question: may I cut?', svg: split12a() },
  { kind: 'callout', tone: 'warn', title: 'Two wrong ways to read the split', text: 'Wrong reading one: "greedy failed." It did not — the density fill is PROVABLY optimal in the fractional family, where it earned the true best 57. Wrong reading two: "51 is the greedy answer." It is not — 51 is the 0/1 optimum, and it belongs to the dynamic-programming shelf, where the table earns it honestly. The split is not a ranking of rules. It is two families wearing the same items, and recognising WHICH family you were hired into is the actual work.' },
  { kind: 'heading', text: 'Archetype Three: One Graph, Two Fates' },
  { kind: 'para', text: 'Third archetype, and it is the craft\'s sharpest knife. You walk to school by the shortest route — every child does. On summer evenings you sometimes take the LONGEST loop home instead, just to wander. Two questions. Same streets. Do they cost the same to answer?' },
  { kind: 'para', text: 'They do not, and the gap is enormous. The shortest path between two corners of a graph sits on the graphs shelf with fast, proven tools — Dijkstra and friends, polynomial time, chapter-proven. The longest SIMPLE path — visiting no corner twice — sits behind the hard door: the problem is NP-hard, and even a graph with unweighted edges keeps it there. Same picture, opposite fates.' },
  { kind: 'figure', caption: 'The asymmetry witness. In one little graph, the shortest route from s to t is 2 hops (green, solid) — the polytime lane. The longest simple route is 3 hops (red, dashed) — the NP-hard lane. Recognition warning: on a DAG the longest path flips easy (swap min for max), but on graphs with loops it stays hard no matter how small the drawing looks.', svg: fates12a() },
  { kind: 'callout', tone: 'theorem', title: 'The asymmetry, stated once', text: 'Shortest paths are computable in polynomial time on graphs with non-negative weights; the longest simple path problem is NP-hard, and it stays NP-hard on unweighted graphs. In five-year-old words: asking for the cheapest trip and asking for the priciest WANDER are not twins. One grows nicely; the other hides a trap that grows like the subsets do. The only free lunch is on a DAG — a graph with no loops — where longest path becomes a min-flipped cousin of an easy walk.' },
  { kind: 'callout', tone: 'insight', title: 'What recognition buys here', text: 'A client asks for "the longest route that visits each depot once." The unrecognised answer is a week lost hunting a clever polynomial trick that provably cannot exist (unless the hard door opens). The recognised answer is one question: "does your map have loops?" If yes — the problem just changed shelves, and you reach for the approximation or search shelves instead, with honest promises. Recognition did not solve anything. It refused a doomed hunt. That is a solve.' },
  { kind: 'heading', text: 'Archetype Four: Counting versus Enumerating' },
  { kind: 'para', text: 'Fourth archetype, and the subtlest of the quartet. A drawer holds five keepsakes. You ask a small question: how many different lucky fistfuls can you carry? Each keepsake has two futures — taken or left — so the count is 2 × 2 × 2 × 2 × 2 = 2⁵. The engine writes the census plainly: subsets 32.' },
  { kind: 'para', text: 'Now sharpen the question, bird-watcher style. Do you want to COUNT the fistfuls, or LIST them? Counting has a cheap owner: dynamic programming, which keeps a table of best values and never writes a single subset down. Listing all 32 is backtracking\'s honest duty: a take-or-skip tree, every leaf visited, all 32 written out. Same census, two families, two very different bills.' },
  { kind: 'equation', latex: '2^{5} = 32', note: 'The keepsake census — five keepsakes, two futures each, 32 subsets in the drawer. The bag\'s 3 treasures own the smaller census 2³ = 8, which the greedy chapter brute-forced by hand.' },
  { kind: 'figure', caption: 'One census, two families. Left: the counter — dynamic programming answers "how good is the best subset?" from a table, listing nothing. Right: the enumerator — backtracking walks the take-or-skip tree and writes out every one of the 32 leaves. Recognition question: do you need the count, or the list?', svg: subsets12a() },
  { kind: 'callout', tone: 'insight', title: 'The census repeats on purpose', text: 'Meet 32 again and again this lesson: the roster\'s brute force walked 2⁵ = 32 pick-sets; the keepsake drawer owns 32 subsets; the quiz bank will price brute-force poison with factorial cousins of the same doubling. Counted subsets are dynamic programming\'s quiet engine — every DP table is a promise that we will weigh families of subsets without ever listing them. In five-year-old words: you may KNOW there are 32 fistfuls without ever carrying one.' },
  { kind: 'para', text: 'Four archetypes down: the roster, the bag, the two-fate graph, the keepsake census. Four more wait in the next part — matching that buys a cover, the giant product, the fuzzy guest list, the piggy bank shelf — and then the whole catalog lines up in one table, twelve witnesses strong.' },
]
