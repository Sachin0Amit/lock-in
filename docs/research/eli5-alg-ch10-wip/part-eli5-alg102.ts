}

let blocks12a: Block[]
{ // seat 12 part a (CS RUN 80 swarm)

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

blocks12a = [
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
}

let blocks12b: Block[]
{ // seat 12 part b (CS RUN 80 swarm)

/* ================================================================== */
/* 10.2 THE CATALOG CRAFT: RECOGNISING THE FAMILY — CS RUN 80, seat    */
/* alg12, part B. Born-ELI5 per protocol amendment 17. All numbers     */
/* pre-flight verified against the book's own pins: C5 with maximal    */
/* matching 2 edges, endpoint cover 4, brute-forced optimum cover 3    */
/* (ratio 4/3 under the promise 2); FFT census 10,240 butterflies vs   */
/* 1,048,576 multiplications at n=1024 (102.4x); Bloom m=100 k=3 n=10  */
/* exact FP 0.017637 (0.99³⁰ = 0.739700 dark; e-cousin 0.017411);      */
/* doubling table amortized 3 (true bill 31 for 16 inserts); 1024 keys */
/* -> 10 probes; 12! = 479,001,600; gcd(89,55) = 1 in 9 steps; the     */
/* sweep witness s0 (0,0)-(4,4), s1 (0,4)-(4,0), s2 (1,0)-(1,3): 2     */
/* proper crossings + 1 honest endpoint touch; set cover greedy picks  */
/* {1,2,3,4} then {3,4,5,6} = 2 of 4 on {1..6}; square TSP MST 12,     */
/* doubled 24, shortcut 16 = optimal, ratio 1.5. Quiz key [0,2,4,2,3]. */
/* ================================================================== */

/* chip with computed width (module-private) */
function chip12b(x: number, y: number, label: string, fill: string, ink: string, stroke: string): string {
  const w = Math.round(label.length * 6.1 + 16)
  return `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/><text x="${x + w / 2}" y="${y + 16.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 6 — the matching-to-cover archetype on C5.              */
function pentagon12b(): string {
  const W = 640
  const H = 360
  const v: Record<number, [number, number]> = {
    1: [320, 65], 2: [419.9, 137.6], 3: [381.7, 254.9], 4: [258.3, 254.9], 5: [220.1, 137.6],
  }
  const cyc: [number, number][] = [[1, 2], [2, 3], [3, 4], [4, 5], [5, 1]]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the guard roster on C5: a maximal matching buys a cover</text>`
  cyc.forEach(([a, b]) => {
    out += `<line x1="${v[a][0]}" y1="${v[a][1]}" x2="${v[b][0]}" y2="${v[b][1]}" stroke="#cbd5e1" stroke-width="3"/>`
  })
  /* the two matched edges, thick blue */
  for (const [a, b] of [[1, 2], [3, 4]] as [number, number][]) {
    out += `<line x1="${v[a][0]}" y1="${v[a][1]}" x2="${v[b][0]}" y2="${v[b][1]}" stroke="#2563eb" stroke-width="6"/>`
  }
  /* blue endpoint rings: the 4-vertex cover */
  for (const k of [1, 2, 3, 4]) {
    out += `<circle cx="${v[k][0]}" cy="${v[k][1]}" r="17" fill="none" stroke="#2563eb" stroke-width="2.6"/>`
  }
  /* violet dashed rings: the true best cover {1,3,5} */
  for (const k of [1, 3, 5]) {
    out += `<circle cx="${v[k][0]}" cy="${v[k][1]}" r="25" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 4"/>`
  }
  Object.entries(v).forEach(([k, [x, y]]) => {
    out += `<circle cx="${x}" cy="${y}" r="12" fill="#ffffff" stroke="#334155" stroke-width="2"/>`
    out += `<text x="${x}" y="${y + 4.5}" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${k}</text>`
  })
  out += chip12b(30, 66, 'matching: 2 edges', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12b(30, 102, 'endpoints = cover of 4', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12b(410, 66, 'best cover {1,3,5} = 3', '#fef9c3', '#334155', '#7c3aed')
  out += chip12b(410, 102, 'promise: cover at most 2 x 2', '#fee2e2', '#334155', '#dc2626')
  out += `<text x="${W / 2}" y="306" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">matching 2 -> cover 4 vs optimum 3 — ratio 4/3, safely under the promise 2</text>`
  out += `<text x="${W / 2}" y="326" font-size="10.5" text-anchor="middle" fill="#64748b">every maximal matching leaves no edge joining two unmatched vertices — that is why the endpoints always cover</text>`
  out += `<text x="${W / 2}" y="344" font-size="10.5" text-anchor="middle" fill="#94a3b8">C5 = five corners in a ring; the blue rings are the bought cover, the violet the true best three</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The five-cycle C5 drawn as a ring of five numbered corners. Two thick blue edges form the maximal matching, pairs 1-2 and 3-4. Blue rings circle the four endpoints 1, 2, 3 and 4, the cover the matching buys. Violet dashed rings circle 1, 3 and 5, the true best cover of size 3. Chips label the matching of 2 edges, the endpoint cover of 4, the best cover of 3, and the promise that the cover is at most twice the matching. The footer states matching 2 gives cover 4 against optimum 3, a ratio of 4 over 3 under the promise 2.">${out}</svg>`
}

/* Body figure 7 — the witness-verdict board: 12 catalog cards.        */
function board12b(): string {
  const W = 640
  const H = 372
  const cards = [
    { n: 'the 5-act roster', v: 'greedy 4 = optimum', f: 'greedy', c: '#059669' },
    { n: 'the bag under weight', v: '51 vs 57', f: 'dynamic programming', c: '#2563eb' },
    { n: 'the path pair', v: '2 hops fast, 3 hard', f: 'graphs', c: '#2563eb' },
    { n: 'the keepsake drawer', v: 'subsets 32', f: 'DP vs backtracking', c: '#2563eb' },
    { n: 'the guard roster (C5)', v: 'cover 4 vs optimum 3', f: 'approximation', c: '#7c3aed' },
    { n: 'the giant product', v: 'FFT 102.4x', f: 'transform', c: '#dc2626' },
    { n: 'the fuzzy guest list', v: 'FP 0.017637', f: 'randomized', c: '#dc2626' },
    { n: 'the piggy bank shelf', v: 'amortized 3', f: 'amortized', c: '#059669' },
    { n: 'the sorted shelf', v: '1024 -> 10 probes', f: 'divide and conquer', c: '#2563eb' },
    { n: 'the tour book', v: '12! = 479,001,600', f: 'exhaustive search', c: '#dc2626' },
    { n: 'the old remnant', v: 'gcd = 1 in 9 steps', f: 'number theory', c: '#7c3aed' },
    { n: 'the street map', v: '2 crossings + 1 touch', f: 'geometry', c: '#059669' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">the catalog's verdict board: twelve witnesses, one shelf each</text>`
  cards.forEach((card, i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 24 + col * 152
    const y = 46 + row * 88
    out += `<rect x="${x}" y="${y}" width="140" height="76" rx="9" fill="#ffffff" stroke="${card.c}" stroke-width="2"/>`
    out += `<rect x="${x}" y="${y}" width="140" height="10" rx="5" fill="${card.c}"/>`
    out += `<text x="${x + 70}" y="${y + 26}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">${card.n}</text>`
    out += `<text x="${x + 70}" y="${y + 44}" font-size="9.8" text-anchor="middle" fill="#334155">${card.v}</text>`
    out += `<text x="${x + 70}" y="${y + 62}" font-size="9.5" text-anchor="middle" fill="#64748b">${card.f}</text>`
  })
  out += chip12b(64, 322, 'repeat guest: set cover 2 of 4', '#fef9c3', '#334155', '#7c3aed')
  out += chip12b(296, 322, 'repeat guest: square TSP ratio 1.5', '#fef9c3', '#334155', '#7c3aed')
  out += `<text x="${W / 2}" y="358" font-size="10.5" text-anchor="middle" fill="#64748b">cover the verdict column with a thumb; name the family aloud; then check — that is the whole drill</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A board of twelve witness cards, three rows of four, each card with a coloured family stripe, the witness name, its pinned verdict and its family. Row one: the 5-act roster, greedy 4 equals optimum; the bag under weight, 51 versus 57; the path pair, 2 hops fast and 3 hops hard; the keepsake drawer, subsets 32. Row two: the guard roster on C5, cover 4 versus optimum 3; the giant product, FFT 102.4x; the fuzzy guest list, FP 0.017637; the piggy bank shelf, amortized 3. Row three: the sorted shelf, 1024 keys give 10 probes; the tour book, 12 factorial equals 479,001,600; the old remnant, gcd 1 in 9 steps; the street map, 2 crossings plus 1 touch. Below sit two yellow repeat-guest chips, set cover 2 of 4 and square TSP ratio 1.5. The footer tells you to cover the verdict column and name the family aloud.">${out}</svg>`
}

blocks12b = [
  { kind: 'heading', text: 'Archetype Five: Matching Buys a Cover' },
  { kind: 'para', text: 'Fifth archetype. A museum has five rooms in a ring, with doors between neighbours. You must post guards so every DOOR is watched by a guard at one of its two ends. Guards cost money. The question: watch all five doors with the fewest guards. Can you see the shape? A graph, and one guard per corner — a vertex cover.' },
  { kind: 'para', text: 'Finding the true fewest is hard on big graphs, so the approximation shelf keeps a recipe anyone can run: find a maximal matching first — pair up neighbouring rooms with no shared partner — then post one guard at BOTH ends of every matched pair. On the five-ring C5, a maximal matching has 2 edges, so the recipe posts 4 guards. The engine checked every corner set: the true best cover is {1, 3, 5} — 3 guards. That is the register: matching 2 -> cover 4 vs optimum 3.' },
  { kind: 'figure', caption: 'The matching-to-cover archetype on C5. The thick blue edges are a maximal matching of 2; their endpoints wear blue rings — a cover of 4. The violet dashed rings mark the true best cover {1, 3, 5} of 3. The ratio is 4/3, under the family\'s promise that the bought cover never exceeds twice the optimum.', svg: pentagon12b() },
  { kind: 'derivation', title: 'Why the matched endpoints always cover', statement: 'Take any maximal matching M and ring both endpoints of every matched edge. Claim: the ringed vertices cover every edge. Walk the two cases.', steps: [
    { label: 'Look at a matched edge', formula: 'e \\in M \\Rightarrow \\text{both endpoints ringed}', explanation: 'Now, an edge inside the matching has both its ends ringed by construction — covered at both ends, twice over.' },
    { label: 'Look at an edge outside M', formula: 'e \\notin M \\Rightarrow \\text{at least one end in some matched pair}', explanation: 'So, suppose some leftover edge had BOTH ends unringed — then it had both ends unmatched, and the matching could simply swallow it. But maximal matching means NO edge can be swallowed. Contradiction.' },
    { label: 'Count the guards', formula: '|\\text{cover}| = 2\\,|M| = 2 \\times 2 = 4', explanation: 'Each matched pair donates exactly 2 ringed corners, so 2 matched edges buy a cover of 4.' },
  ], result: 'Matching 2 -> cover 4 vs optimum 3 on C5 — the recipe pays 4 where the best is 3, and the promise (never worse than twice optimal) holds with room to spare.' },
  { kind: 'callout', tone: 'insight', title: 'Maximal, not maximum — and why that is the point', text: 'The recipe does not ask for the BEST matching; it asks for a maximal one, found greedily and fast. The bought cover can overshoot — here 4 guards where 3 would do — but it NEVER breaks the promise of twice the optimum, because the optimum needs at least one endpoint per matched edge. A guarantee that survives even unlucky luck: that is the approximation shelf\'s whole personality. In five-year-old words: the recipe promises never-terrible, not always-perfect, and it keeps that promise on its worst day.' },
  { kind: 'heading', text: 'Archetype Six: the Giant Product' },
  { kind: 'para', text: 'Sixth archetype. Two giant polynomials need multiplying — think of two very long number-toes being multiplied on paper. The naive way multiplies every pair of coefficients: n × n = n² jobs. The recognition question: does this shape live anywhere else in the book? It does. Polynomial multiplication IS convolution — coefficient i of the product collects sums a·b with i as the total index. And convolution is the FFT shelf\'s home game.' },
  { kind: 'para', text: 'The FFT family multiplies in n log₂ n: a transform, pointwise products, a transform back. At n = 1024 the census reads 10,240 butterflies against 1,048,576 naive multiplications — a factor of 102.4. That is the register: FFT 102.4x at n=1024. The shape that names the family is the word convolution: whenever outputs are sums over ALL pairs with a fixed index total, the transform shelf lights up.' },
  { kind: 'equation', latex: 'n^{2} = 1{,}048{,}576 \\;\\longrightarrow\\; n \\log_{2} n = 10{,}240', note: 'The FFT census at n = 1024: the naive bill and the transform bill, and the ratio 1,048,576 ÷ 10,240 = 102.4. The gap widens as n grows — n² runs away while n log n strolls.' },
  { kind: 'callout', tone: 'insight', title: 'Recognition, not calculation', text: 'Nobody expects you to rebuild the FFT from memory. The craft being taught is the LINK: seeing that a "multiply these two big things" job is secretly a convolution, so the transform family — with its n log n promise — applies. Miss the link and you pay n² forever; make it and you pay n log n. One recognised word, 102.4x at n = 1024.' },
  { kind: 'heading', text: 'Archetype Seven: Membership at Scale' },
  { kind: 'para', text: 'Seventh archetype. A guest list is too big to store, but you must still answer "have you been here before?" — fast, and mostly right. The probabilistic shelf keeps the tool: the Bloom filter, a row of m = 100 light switches and k = 3 hash functions. Every arriving guest flips their 3 switches. A newcomer\'s 3 switches all lit means "probably came"; any switch dark means "definitely never here." After n = 10 guests, how often does the filter lie?' },
  { kind: 'para', text: 'Count the rolls: 3 hashes × 10 guests = 30 flips at a given switch, each missing it with probability 0.99. The chance the switch survives all 30 dark is 0.99³⁰ = 0.739700. So a switch is lit with probability 0.260300, and the filter lies exactly when all 3 of the newcomer\'s switches are lit: 0.2603³ = 0.017637. That is the register: Bloom FP 0.017637 (m=100 k=3 n=10) — about one lie in fifty-seven lookups, and NEVER a false "absent" for a guest who truly came.' },
  { kind: 'callout', tone: 'theorem', title: 'The Bloom pricing kit', text: 'For n keys hashed into m bits by k independent hashes, the exact false-positive rate is $\\left(1 - (1 - 1/m)^{kn}\\right)^{k}$, which the classic approximation reads as $\\left(1 - e^{-kn/m}\\right)^{k}$; here the exact count is 0.017637 and the e-cousin is 0.017411 — within about 2% of each other. In five-year-old words: thirty coin-flips of missing a switch, then three lit-switches-in-a-row luck — multiply the misses, cube the lit chance, and you have priced the lie. Zero false negatives is structural, not lucky: inserting only flips switches ON.' },
  { kind: 'heading', text: 'Archetype Eight: the Doubling Table' },
  { kind: 'para', text: 'Eighth archetype, the piggy bank shelf. A toy shelf doubles whenever it fills. Most arrivals pay a tiny price — one coin to seat the toy. But on doubling days the whole shelf must be copied: a big bill, arriving rarely. The recognition question: is this a slow structure? The amortized family answers no — and pays for the answer with a piggy bank.' },
  { kind: 'para', text: 'Charge every arrival 3 coins: one to seat it, two into the jar. Over 16 arrivals the jar collects 48, while the true bill is only 31 — the 16 seatings plus 15 copied toys from the doublings at sizes 1, 2, 4 and 8. The jar never goes negative, so the charge is safe, and the register reads: amortized 3 per arrival. One expensive day, paid smoothly by many cheap ones.' },
  { kind: 'derivation', title: 'The piggy bank ledger for 16 arrivals', statement: 'Show that a 3-coin charge per arrival covers every doubling bill the shelf will ever hand over.', steps: [
    { label: 'Collect the charges', formula: '3 \\times 16 = 48 \\text{ coins collected}', explanation: 'Now, 16 arrivals each pay 3 coins: one spends itself at once, two drop into the jar.' },
    { label: 'Tally the true bill', formula: '16 + (1 + 2 + 4 + 8) = 31 \\text{ true coins}', explanation: 'So, seating costs 16, and the doublings copy 1 + 2 + 4 + 8 = 15 toys — 31 in all.' },
    { label: 'Check the jar', formula: '48 - 31 = 17 \\ge 0', explanation: 'The jar holds 17 coins at the end and never dipped below zero on the way — every doubling was pre-paid by earlier arrivals.' },
  ], result: 'Amortized 3 per arrival holds for all 16 inserts — the rare big bills ride on the many small charges.' },
  { kind: 'callout', tone: 'insight', title: 'The shape that rings the amortized bell', text: 'Whenever a structure is CHEAP almost always and OCCASIONALLY costly, and the costly events arrive on a schedule that the cheap events can pre-pay, the amortized shelf applies. Doubling tables, binary counters flipping bits, dynamic arrays: same bell. Recognising it stops you from banning a structure for its one expensive day. In five-year-old words: do not judge the piggy bank by its biggest single day; judge it by its average day, and the average here is 3.' },
  { kind: 'heading', text: 'The Catalog Itself' },
  { kind: 'para', text: 'Eight archetypes walked, four from part one and four from part two. Add the four quick witnesses that open the quiz bank below — the sorted shelf, the tour book, the old remnant, the street map — and count the seats: eight plus four is twelve, so the catalog carries 12 witness problems, one per family, each with this book\'s own pinned numbers. And the approximation shelf sends two REPEAT guests to the quiz bank — set cover and the square TSP, faces you met in 9.6 — to audit the craft. Guests quiz you; they do not add seats.' },
  { kind: 'table', caption: 'The archetype table: 12 witness problems, the shape that names each one, its family, and the pinned verdict. Cover the verdict column and quiz yourself — that drill IS the lesson.', head: ['Witness problem', 'The shape you see', 'The family', 'The pinned verdict'], rows: [
    ['the 5-act roster', 'start and finish pairs, one room', 'greedy with proofs', 'earliest-finish greedy 4 = optimum'],
    ['the bag under weight', 'whole items and a weight cap', 'dynamic programming', '51 vs 57 (the family split)'],
    ['the path pair', 'one graph, cheapest trip vs longest wander', 'graphs', 'same graph, opposite fates'],
    ['the keepsake drawer', 'count the fistfuls, or list them', 'DP vs backtracking', 'subsets 32'],
    ['the guard roster', 'a maximal matching on the ring C5', 'approximation', 'matching 2 -> cover 4 vs optimum 3'],
    ['the giant product', 'two polynomials, one convolution', 'transform (FFT)', 'FFT 102.4x at n=1024'],
    ['the fuzzy guest list', 'membership at scale, tiny memory', 'randomized', 'Bloom FP 0.017637 (m=100 k=3 n=10)'],
    ['the piggy bank shelf', 'cheap almost always, costly on doubling days', 'amortized', 'amortized 3 per arrival'],
    ['the sorted shelf', '1024 sorted keys, one hunt', 'divide and conquer', '1024 keys -> 10 probes'],
    ['the tour book', '12 cities, every possible order', 'exhaustive search', '12! = 479,001,600'],
    ['the old remnant', 'two numbers, one common root', 'number theory', 'gcd(89,55) = 1 in 9 steps'],
    ['the street map', '3 segments, do any truly cross?', 'geometry (sweep line)', '3 segments -> 2 crossings + 1 endpoint touch'],
  ] },
  { kind: 'figure', caption: 'The witness-verdict board: all 12 catalog cards at a glance, each with its family stripe and pinned verdict, plus the two yellow repeat guests auditing the approximation shelf. Read a card top-down: name, verdict, family — then cover two of the three lines and rebuild them from memory.', svg: board12b() },
  { kind: 'heading', text: 'The Recognition Quiz Bank' },
  { kind: 'para', text: 'Six quick drills, run like flashcards: the shape arrives, you name the family and the verdict, then check. Four are catalog witnesses; two are the repeat guests. Each drill\'s numbers are pinned, so every check is honest.' },
  { kind: 'derivation', title: 'Drill one: the sorted shelf', statement: '1024 keys sit sorted, and you hunt one of them by binary search. How many probes does the worst case cost?', steps: [
    { label: 'Open the ladder', formula: '1024 \\to 512 \\to 256 \\to 128 \\to 64 \\to 32', explanation: 'Now, each probe examines one middle key and halves the window — six halvings take 1024 down to 32.' },
    { label: 'Finish the ladder', formula: '32 \\to 16 \\to 8 \\to 4 \\to 2 \\to 1', explanation: 'So, four more halvings leave a single candidate: ten halvings from start to finish.' },
  ], result: '1024 keys -> 10 probes — the divide-and-conquer shelf, priced by halvings rather than by looks.' },
  { kind: 'example', title: 'Drill two: the tour book', steps: [
    'Sol. Twelve cities want a round trip, and the brute-force bookkeeper agrees to try every order.',
    'Now, the first city can be chosen 12 ways, the next 11, then 10, and so on: the count is 12! = 479,001,600 orderings.',
    'So, even at one order judged per nanosecond, the bookkeeper works for nearly eight minutes — and twenty cities would wait about 77 years.',
    'Hence 12! = 479,001,600 orderings is brute-force poison: the shape names the exhaustive-search shelf, and the honest verdict is to seek a smarter family.',
  ], answer: '12! = 479,001,600 — brute-force poison; name the family before you drown' },
  { kind: 'example', title: 'Drill three: the old remnant', steps: [
    'Sol. Two numbers, 89 and 55, walk into Euclid\'s division shop.',
    'Now, the remainders fall in a chain: 34, 21, 13, 8, 5, 3, 2, 1, then 0 — nine division steps in all.',
    'So, the last nonzero remainder is 1: gcd(89,55) = 1, and the two numbers are neighbours in the Fibonacci family, Euclid\'s slowest customers.',
    'Hence gcd(89,55) = 1 in 9 steps — the number-theory shelf, where even the worst case is priced gently.',
  ], answer: 'gcd(89,55) = 1 in 9 steps — the number-theory family' },
  { kind: 'example', title: 'Drill four: the street map', steps: [
    'Sol. Three segments stand on the map: s0 from (0,0) to (4,4), s1 from (0,4) to (4,0), and the upright s2 from (1,0) to (1,3).',
    'Now, the curtain stops at x = 0, 1, 2 and 4. At x = 0 the pair s0, s1 becomes neighbours and schedules its crossing at (2,2); at x = 1 the upright s2 meets s0, crossing properly at (1,1), and meets s1 only at the endpoint (1,3) — one orientation value is 0, so the strict test honestly refuses to count a touch.',
    'So, the census is two proper crossings and one honest touch, and the pair (1,2) is the touch.',
    'Hence 3 segments -> 2 crossings + 1 endpoint touch — the geometry shelf, where a shared endpoint is a touch and never a crossing.',
  ], answer: '2 proper crossings at (2,2) and (1,1); the touch at (1,3) is not counted' },
  { kind: 'example', title: 'Guest drill five: set cover', steps: [
    'Sol. The stamp album needs every stamp 1 to 6, and four pages offer: {1,2,3,4}, {3,4,5,6}, {5,6}, {1,2}.',
    'Now, the greedy rule grabs the biggest page first: {1,2,3,4}, covering four stamps.',
    'So, two stamps remain — 5 and 6 — and the best leftover page is {3,4,5,6}, grabbing both: the album closes.',
    'Hence greedy set cover picks 2 of 4 sets on {1..6}, and since no single page holds all six stamps, 2 is also the true optimum on this album.',
  ], answer: 'set cover 2 of 4 — picks {1,2,3,4} then {3,4,5,6}, and 2 is optimal here' },
  { kind: 'example', title: 'Guest drill six: the square TSP', steps: [
    'Sol. Four cities sit at the corners of a square with sides of 4: (0,0), (4,0), (4,4), (0,4).',
    'Now, the smallest tree joining them uses three sides: MST 12, and the double-tree walk copies every tree edge for 24.',
    'So, the true best tour goes around the perimeter for 16, and the raw doubled walk sits at 24/16 = 1.5 times it — while Christofides\' 1976 recipe promises at most 1.5 on square-distance maps.',
    'Hence the square TSP ratio 1.5 names the approximation family: promises about NEARNESS, kept even on unlucky days.',
  ], answer: 'square TSP ratio 1.5 — doubled walk 24 vs optimum 16, the promise kept' },
  { kind: 'quiz', title: 'Recognition check: five cards from the bank', items: [
    { q: 'A puzzle hands you one hall, five start-finish pairs, and asks for the most showings. Which family greets it?', options: ['greedy — interval scheduling by earliest finish', 'dynamic programming over a weight axis', 'the sweep line, hunting crossings', 'a Bloom filter, pricing membership', 'amortized doubling, spreading a big bill'], answer: 0, explain: 'Start-finish pairs over one shared resource is the interval-scheduling shape: earliest-finish greedy books 4 = optimum on the 5-act roster and brings the exchange-argument proof with it. A weight axis is the bag\'s shape, not a roster\'s; the sweep line hunts segment crossings; Bloom prices membership lies; amortized spreads occasional costs — none of those shapes matches pairs over one room.' },
    { q: 'Whole items only, capacity 10, treasures A w5 v30, B w3 v21, C w8 v24: what does the 0/1 family earn, and how?', options: ['57 — the density greedy fills best', '54 — {A, C} is the heavy runner-up', '51 — the DP optimum from {A, B}', '75 — take every treasure', '30 — A alone, the cautious pack'], answer: 2, explain: 'The 0/1 optimum is 51 from {A, B} at weight 8 — earned by the DP table or by the honest 8-subset enumeration. 57 is the FRACTIONAL family\'s prize and needs a 2-kilogram cut of C; 54 for {A, C} weighs 13 and bursts the bag; 75 weighs 16; 30 forgets that B fits beside A. The whole-items rule is what names the shelf.' },
    { q: '1024 sorted keys, one binary-search hunt: the worst-case bill is…', options: ['9 probes', '11 probes', '512 probes', '20 probes', '10 probes'], answer: 4, explain: 'Each probe halves the window: 1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1 — ten halvings, so the register reads 1024 keys -> 10 probes. Nine stops one halving short of the final candidate; 11 adds a phantom step; 512 is the size of the first leftover window, not a probe count; 20 confuses the hunt with a linear scan\'s chatter.' },
    { q: 'In the Bloom witness m=100, k=3, n=10, the exact false-positive rate is…', options: ['0.739700 — the whole filter lies', '0.260300 — the lie rate itself', '0.017637 — the exact FP', '0.017411 — the honest count', '0.405 — the dark triple'], answer: 2, explain: 'Thirty hash-rolls leave one bit dark with probability 0.99³⁰ = 0.739700; a bit is lit with probability 0.260300; the lie needs all 3 asked bits lit, and the exact coin-flip form gives 0.2603³ = 0.017637 — Bloom FP 0.017637 (m=100 k=3 n=10). 0.017411 is the e-approximation cousin, close but not exact; 0.405 is the chance all three asked bits are dark; the first two options are ingredients, not the rate.' },
    { q: 'The street map: s0 from (0,0) to (4,4), s1 from (0,4) to (4,0), s2 upright from (1,0) to (1,3). What does the sweep line honestly report?', options: ['3 proper crossings', '1 crossing and 2 touches', '2 crossings and 2 touches', '2 crossings + 1 endpoint touch', '0 crossings — the strict test refuses everything'], answer: 3, explain: 's0 and s1 cross properly at (2,2); s0 crosses the upright s2 properly at (1,1). s1 and s2 share only the endpoint (1,3) of s2 — one orientation value is 0 — so the strict test refuses it: 3 segments -> 2 crossings + 1 endpoint touch. Counting the touch as a crossing gives the wrong 3; the zero answer mistakes a touch for a refusal of the whole map; the touch counts were never two.' },
  ] },
  { kind: 'formula', name: 'The 0/1 knapsack table cell', latex: 'DP[i][w] = \\max\\big(DP[i-1][w],\\; v_i + DP[i-1][w - w_i]\\big)', note: 'The whole-item family\'s engine: skip the treasure, or take it and pay its weight. This cell earns the 51 without ever listing a subset.' },
  { kind: 'formula', name: 'The family split law', latex: '\\text{fractional optimum} \\;\\ge\\; \\text{0/1 optimum}', note: 'Cutting can only help: 57 ≥ 51 on the same three treasures. The gap of 6 is the price of wholeness — and the reason the two puzzles live on different shelves.' },
  { kind: 'formula', name: 'The matching-to-cover recipe', latex: '|\\text{cover}| = 2\\,|M|, \\qquad |\\text{cover}| \\le 2\\,|\\text{opt}|', note: 'Both endpoints of every maximal matching edge: matching 2 -> cover 4 vs optimum 3 on C5. The promise is twice the optimum; the ratio here is 4/3.' },
  { kind: 'formula', name: 'The FFT census', latex: 'n^{2} \\;\\longrightarrow\\; n \\log_{2} n', note: 'At n = 1024 the naive bill 1,048,576 becomes 10,240 butterflies — FFT 102.4x at n=1024. Recognition trigger: the word convolution.' },
  { kind: 'formula', name: 'Bloom false positives, exact', latex: 'p = \\Big(1 - (1 - \\tfrac{1}{m})^{kn}\\Big)^{k}', note: '0.99³⁰ = 0.739700 dark, so p = 0.2603³ = 0.017637 at m=100, k=3, n=10; the e-form gives 0.017411. Zero false negatives, always.' },
  { kind: 'formula', name: 'The amortized charge', latex: '3n \\;\\ge\\; \\text{true total}', note: 'One coin to seat the arrival, two to the jar: 3 × 16 = 48 covers the true bill of 31 for 16 inserts — amortized 3, jar never negative.' },
  { kind: 'formula', name: 'Binary-search probes', latex: '\\lceil \\log_{2} n \\rceil \\;\\text{probes}', note: 'Halvings, not looks: 1024 keys -> 10 probes, because the window halves ten times before a single candidate remains.' },
  { kind: 'formula', name: 'The subset census', latex: '2^{n}', note: 'n keepsakes own 2ⁿ subsets — subsets 32 at n = 5. DP counts them without listing; backtracking lists them all; past n = 30 even counting the bill passes a billion.' },
  { kind: 'callout', tone: 'warn', title: 'Three ways recognition fails', text: 'Failure one: forcing your favourite tool on the wrong family — the density greedy on a whole-items bag stops at 51 with no proof, or worse, wanders. Failure two: hearing a keyword and stopping — "path" does not mean easy; the path pair proved shortest and longest live opposite lives. Failure three: trusting a shape seen once — the craft is a HABIT of asking shape, family, technique, cost, in that order, every time. The flowchart is cheap; the wrong-drawer mistake is not.' },
  { kind: 'callout', tone: 'exam', title: 'Exam map (honest, exam-style)', text: 'Exams love this seat\'s skill in GATE-style forms — these are exam-STYLE drills, not claimed past papers. Expect: (1) MCQs matching a problem statement to its family, exactly the quiz you just took; (2) numericals tracing earliest-finish greedy on a fresh roster and counting picks; (3) a small DP table for a 3-item bag, answer 51-style; (4) computing a Bloom FP from given m, k, n — exact form versus the e-approximation; (5) counting sweep-line crossings when one pair only touches; (6) a C5-style item: matching size, endpoint cover size, optimum cover; (7) halving ladders — probes for a given sorted size; (8) stating which of shortest/longest path is polytime and why the other is not. Every answer here recomputes from pinned numbers, so a wrong option is always explainable — that honesty is what makes the drill transfer.' },
  { kind: 'para', text: 'One sentence closes the craft. Naming the family is half the proof: once the shelf is named, the shelf\'s old proof does most of the remaining work — the exchange argument for the roster, the table for the bag, the two-times promise for the cover, the jar for the piggy bank. Recognise first. Then let the family carry you home.' },
]
}

let blocks12c: Block[]
{ // seat 12 part c (CS RUN 80 swarm)

/* ================================================================== */
/* 10.2 THE CATALOG CRAFT: RECOGNISING THE FAMILY — CS RUN 80, seat    */
/* alg12, part C: the exercises block (4/4/4, Cengage Sol./Now,/So,/   */
/* Hence staircase, no step numbers, >= 2 solution figures). Every     */
/* number is pre-flight verified from the book's own pins: fresh roster */
/* F[0,3), G[2,4), H[4,6), I[5,7), J[6,8) -> greedy {F,H,J} = 3 =      */
/* brute-forced optimum; the bag split 51 vs 57; subsets 32; 1024 keys */
/* -> 10 probes; C5 matching 2 -> cover 4 vs optimum 3 (4/3 < 2);      */
/* Bloom FP 0.017637 (m=100 k=3 n=10); sweep: 2 crossings + 1 touch;   */
/* gcd(89,55) = 1 in 9 steps; tour book 12! = 479,001,600; amortized 3 */
/* (31 true for 16 inserts); set cover 2 of 4 on {1..6}; square TSP    */
/* MST 12, doubled 24, shortcut 16 = optimal, ratio 1.5.               */
/* ================================================================== */

/* Solution figure 1 — the recognition walk on problem one (fresh roster). */
function walkRoster12c(): string {
  const W = 640
  const H = 248
  const x0 = 120
  const unit = (590 - x0) / 8
  const X = (t: number) => x0 + t * unit
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">the recognition walk, problem one: the fresh roster</text>`
  /* flow strip */
  const chips = [
    { x: 24, t: 'shape: pairs over one room', f: '#dbeafe', s: '#2563eb' },
    { x: 186, t: 'family: greedy with proofs', f: '#fef9c3', s: '#7c3aed' },
    { x: 352, t: 'technique: earliest finish', f: '#dcfce7', s: '#059669' },
    { x: 512, t: 'verdict: 3 = optimum', f: '#dcfce7', s: '#047857' },
  ]
  chips.forEach((c) => {
    const w = Math.round(c.t.length * 5.6 + 14)
    out += `<rect x="${c.x}" y="40" width="${w}" height="24" rx="12" fill="${c.f}" stroke="${c.s}" stroke-width="1.6"/>`
    out += `<text x="${c.x + w / 2}" y="56.5" font-size="10" font-weight="700" text-anchor="middle" fill="#1e293b">${c.t}</text>`
  })
  out += `<line x1="168" y1="52" x2="182" y2="52" stroke="#334155" stroke-width="1.8"/><line x1="340" y1="52" x2="348" y2="52" stroke="#334155" stroke-width="1.8"/><line x1="502" y1="52" x2="508" y2="52" stroke="#334155" stroke-width="1.8"/>`
  /* mini timeline 0..8 */
  out += `<line x1="${x0}" y1="190" x2="590" y2="190" stroke="#94a3b8" stroke-width="1.4"/>`
  for (let t = 0; t <= 8; t += 2) {
    out += `<line x1="${X(t)}" y1="186" x2="${X(t)}" y2="194" stroke="#94a3b8" stroke-width="1.4"/>`
    out += `<text x="${X(t)}" y="208" font-size="9.8" text-anchor="middle" fill="#64748b">${t}</text>`
  }
  const acts = [
    { n: 'F', s: 0, f: 3, on: true }, { n: 'G', s: 2, f: 4, on: false },
    { n: 'H', s: 4, f: 6, on: true }, { n: 'I', s: 5, f: 7, on: false }, { n: 'J', s: 6, f: 8, on: true },
  ]
  acts.forEach((a, i) => {
    const y = 84 + i * 20
    out += `<text x="${x0 - 10}" y="${y + 12}" font-size="10.5" font-weight="700" text-anchor="end" fill="#334155">${a.n}</text>`
    out += `<rect x="${X(a.s)}" y="${y}" width="${((a.f - a.s) * unit).toFixed(1)}" height="15" rx="4" fill="${a.on ? '#dcfce7' : '#e2e8f0'}" stroke="${a.on ? '#059669' : '#94a3b8'}" stroke-width="1.4"/>`
    out += `<text x="${X(a.f) + 8}" y="${y + 12}" font-size="9.5" fill="${a.on ? '#047857' : '#64748b'}">${a.on ? 'picked' : 'skipped'}</text>`
  })
  out += `<text x="${W / 2}" y="232" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">the walk ends at {F, H, J} — and brute force over the 32 pick-sets says 3 is the optimum</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The recognition walk on the fresh roster. A chip strip leads from shape, pairs over one room, to family, greedy with proofs, to technique, earliest finish, to verdict, 3 equals optimum. Below, a mini timeline from 0 to 8 shows acts F from 0 to 3, H from 4 to 6 and J from 6 to 8 picked in green, and acts G from 2 to 4 and I from 5 to 7 skipped in grey. The footer says the walk ends at F, H and J, and brute force over the 32 pick-sets says 3 is the optimum.">${out}</svg>`
}

/* Solution figure 2 — the sweep census strip for the street map. */
function sweepStrip12c(): string {
  const W = 640
  const H = 252
  const X = (x: number) => 90 + x * 100
  const Y = (y: number) => 195 - y * 36
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">the sweep census: two proper crossings, one refused touch</text>`
  /* axes */
  out += `<line x1="70" y1="${Y(0)}" x2="560" y2="${Y(0)}" stroke="#94a3b8" stroke-width="1.4"/>`
  out += `<line x1="80" y1="${Y(-0.2)}" x2="80" y2="30" stroke="#94a3b8" stroke-width="1.4"/>`
  for (let i = 0; i <= 4; i++) {
    out += `<text x="${X(i)}" y="${Y(0) + 16}" font-size="9.8" text-anchor="middle" fill="#64748b">${i}</text>`
    out += `<text x="66" y="${Y(i) + 4}" font-size="9.8" text-anchor="end" fill="#64748b">${i}</text>`
  }
  /* segments */
  out += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(4)}" y2="${Y(4)}" stroke="#2563eb" stroke-width="4"/>`
  out += `<line x1="${X(0)}" y1="${Y(4)}" x2="${X(4)}" y2="${Y(0)}" stroke="#059669" stroke-width="4"/>`
  out += `<line x1="${X(1)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(3)}" stroke="#7c3aed" stroke-width="4"/>`
  out += `<text x="${X(0) - 4}" y="${Y(0) - 8}" font-size="10" font-weight="700" fill="#2563eb">s0</text>`
  out += `<text x="${X(0) - 4}" y="${Y(4) - 8}" font-size="10" font-weight="700" fill="#047857">s1</text>`
  out += `<text x="${X(1) + 8}" y="${Y(0) - 8}" font-size="10" font-weight="700" fill="#7c3aed">s2</text>`
  /* rings: two proper, one touch */
  out += `<circle cx="${X(2)}" cy="${Y(2)}" r="11" fill="none" stroke="#059669" stroke-width="2.6"/>`
  out += `<circle cx="${X(1)}" cy="${Y(1)}" r="11" fill="none" stroke="#059669" stroke-width="2.6"/>`
  out += `<circle cx="${X(1)}" cy="${Y(3)}" r="11" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 3"/>`
  out += `<text x="${X(2) + 15}" y="${Y(2) - 6}" font-size="9.8" font-weight="700" fill="#047857">(2,2) proper</text>`
  out += `<text x="${X(1) + 15}" y="${Y(1) - 6}" font-size="9.8" font-weight="700" fill="#047857">(1,1) proper</text>`
  out += `<text x="${X(1) + 15}" y="${Y(3) - 8}" font-size="9.8" font-weight="700" fill="#dc2626">(1,3) touch — not counted</text>`
  out += `<text x="${W / 2}" y="236" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">3 segments -> 2 crossings + 1 endpoint touch: the strict test refuses the touch, honestly</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A small coordinate plot from 0 to 4 with three segments. The blue segment s0 runs from the origin to (4,4), the green segment s1 runs from (0,4) to (4,0), and the violet upright s2 runs from (1,0) to (1,3). Green rings mark the proper crossings at (2,2) and (1,1), and a red dashed ring marks the endpoint touch at (1,3), labelled not counted. The footer states the census: three segments give two crossings plus one endpoint touch.">${out}</svg>`
}

/* Solution figure 3 — the flowchart traced on the tour-book problem. */
function traced12c(): string {
  const W = 640
  const H = 286
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs><marker id="a12c-g" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#334155"/></marker></defs>`
  out += `<text x="${W / 2}" y="22" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">the flowchart traced: the tour-book question, walked to its promise</text>`
  const boxes = [
    { x: 24, t: 'the SHAPE', c: '#2563eb' }, { x: 186, t: 'the FAMILY', c: '#7c3aed' },
    { x: 348, t: 'the TECHNIQUE', c: '#059669' }, { x: 510, t: 'the COST', c: '#dc2626' },
  ]
  boxes.forEach((b) => {
    const hot = b.t === 'the FAMILY'
    out += `<rect x="${b.x}" y="40" width="118" height="62" rx="10" fill="#ffffff" stroke="${b.c}" stroke-width="${hot ? 4 : 2.2}"/>`
    out += `<text x="${b.x + 59}" y="76" font-size="11.5" font-weight="700" text-anchor="middle" fill="${b.c}">${b.t}</text>`
  })
  for (const ax of [142, 304, 466]) {
    out += `<line x1="${ax}" y1="71" x2="${ax + 40}" y2="71" stroke="#334155" stroke-width="2" marker-end="url(#a12c-g)"/>`
  }
  out += chip12c(28, 124, 'a tour through 12 cities', '#dbeafe', '#1e293b', '#2563eb')
  out += chip12c(190, 124, 'two shelves beckon', '#fef9c3', '#334155', '#7c3aed')
  out += chip12c(352, 124, 'MST walk, then shortcut', '#dcfce7', '#1e293b', '#059669')
  out += chip12c(514, 124, 'promise: ratio 1.5', '#fee2e2', '#334155', '#dc2626')
  out += `<rect x="190" y="162" width="200" height="26" rx="13" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>`
  out += `<text x="290" y="180" font-size="10.5" font-weight="700" text-anchor="middle" fill="#dc2626">exhaustive shelf: 12! = 479,001,600 — poison</text>`
  out += `<rect x="190" y="196" width="200" height="26" rx="13" fill="#dcfce7" stroke="#047857" stroke-width="1.8"/>`
  out += `<text x="290" y="214" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">approximation shelf: square TSP ratio 1.5</text>`
  out += `<line x1="290" y1="150" x2="290" y2="158" stroke="#334155" stroke-width="1.8"/><line x1="290" y1="162" x2="290" y2="192" stroke="#334155" stroke-width="1.8" stroke-dasharray="4 3"/>`
  out += `<text x="${W / 2}" y="252" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">the trace refuses the poisoned shelf, names the approximation family, and exits with a promise</text>`
  out += `<text x="${W / 2}" y="270" font-size="9.8" text-anchor="middle" fill="#64748b">on the corner square: MST 12, doubled 24, shortcut 16 = optimal — the promise kept with room to spare</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The recognition flowchart traced on the tour-book question. Four stage boxes, with the family box highlighted by a thick violet ring. Chips read: a tour through 12 cities; two shelves beckon; MST walk then shortcut; promise ratio 1.5. Below, a red chip says the exhaustive shelf gives 12 factorial, 479,001,600, poison, and a green chip says the approximation shelf gives the square TSP ratio 1.5. The footer says the trace refuses the poisoned shelf, names the approximation family, and exits with a promise, noting the corner square gives MST 12, doubled 24 and shortcut 16 equals the optimum.">${out}</svg>`
}

function chip12c(x: number, y: number, label: string, fill: string, ink: string, stroke: string): string {
  const w = Math.round(label.length * 5.6 + 14)
  return `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/><text x="${x + w / 2}" y="${y + 16.5}" font-size="10" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

blocks12c = [
  { kind: 'exercises', title: 'Exercises: walk the craft yourself', sets: [
    { level: 'L1', questions: [
      { q: 'A fresh roster lands: F runs from 0 to 3, G from 2 to 4, H from 4 to 6, I from 5 to 7, J from 6 to 8. Trace the earliest-finish greedy, count its picks, and check the count against brute force.',
        solution: [
          'Sol. Sort the roster by finish time: F ends at 3, then G at 4, H at 6, I at 7, and J last at 8.',
          'Now, the greedy takes F first, and the room frees at minute 3.',
          'So, G starts at 2 and is skipped, while H starts at 4 and is taken, freeing the room at 6.',
          'Now, I starts at 5 and is skipped, and J starts at 6 and is taken — the picks are {F, H, J}, three shows.',
          'Hence the greedy books 3, and the engine\'s brute force over all 2⁵ = 32 pick-sets agrees: 3 is the optimum, with {G, H, J} the only other best set.',
        ], answer: '3 shows — {F, H, J}; 3 = optimum', figures: [
          { caption: 'The recognition walk on the fresh roster: shape to family to technique to verdict, with the picked bars F, H, J in green and the skipped bars G, I in grey.', svg: walkRoster12c() },
        ] },
      { q: 'On the bag of capacity 10 with treasures A (w5, v30), B (w3, v21), C (w8, v24), price BOTH families and name the split.',
        solution: [
          'Sol. Compute densities first: B earns 7.0 per kilogram, A earns 6.0, and C earns 3.0.',
          'Now, the fractional family fills B (21), then A (30), then cuts 2 of C\'s 8 kilograms for 6 joy: the provable fractional optimum is 57.',
          'So, the whole-item family fills B then A for 51 and stops, because the leftover 2 kilograms hold no whole treasure.',
          'Now, the subset check confirms it: {A, C} would earn 54 but weighs 13, and {B, C} earns 45 at 11 — both burst the bag.',
          'Hence the register reads 51 vs 57 — the family split: 6 joy priced by one cutting rule, and the 0/1 optimum belongs to the dynamic-programming shelf.',
        ], answer: 'fractional 57, whole-item 51 — the family split is 6' },
      { q: 'A drawer holds five keepsakes. State the subset census, and say which family counts it cheaply and which family lists it fully.',
        solution: [
          'Sol. Each keepsake has two futures, taken or left, so the census is 2 × 2 × 2 × 2 × 2.',
          'Now, the engine writes it plainly: subsets 32.',
          'So, the counting job belongs to dynamic programming, which keeps a table of best values and never writes one subset down.',
          'Now, the listing job belongs to backtracking, whose take-or-skip tree writes out every one of the 32 leaves.',
          'Hence the drawer\'s census is subsets 32 — counted cheaply by DP, enumerated honestly by backtracking, and the recognition question is always: do you need the count, or the list?',
        ], answer: 'subsets 32 — DP counts, backtracking enumerates' },
      { q: 'A sorted shelf holds 1024 keys and you hunt one by binary search. Price the worst case, and name the family that owns the trick.',
        solution: [
          'Sol. Binary search probes one middle key per step and halves the window each time.',
          'Now, the ladder runs 1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1 — ten halvings from start to single candidate.',
          'So, the worst case costs ten probes, and the register reads 1024 keys -> 10 probes.',
          'Hence the family is divide and conquer: the cost is priced in halvings, not in looks, and no linear scan can argue with that ladder.',
        ], answer: '1024 keys -> 10 probes — the divide-and-conquer shelf' },
    ] },
    { level: 'L2', questions: [
      { q: 'On the five-ring C5, take the maximal matching {(1,2), (3,4)}. Build the cover it buys, find the true optimum, and check the promise.',
        solution: [
          'Sol. The recipe rings both endpoints of every matched edge: the cover is {1, 2, 3, 4}, four guards.',
          'Now, it always covers: if some edge joined two unringed corners, that edge would join two unmatched vertices and the matching could swallow it — but a maximal matching cannot be swallowed.',
          'So, the bought cover is 4, and the engine\'s trial over corner sets finds the true best cover {1, 3, 5} of 3.',
          'Now, the ratio is 4/3, and the family\'s promise says the bought cover never exceeds twice the optimum: 4 ≤ 2 × 3 holds with room to spare.',
          'Hence the register stands — matching 2 -> cover 4 vs optimum 3 — and the approximation shelf keeps its promise on an unlucky day.',
        ], answer: 'matching 2 -> cover 4 vs optimum 3; ratio 4/3 under the promise 2' },
      { q: 'In the Bloom witness m=100, k=3, n=10, compute the false-positive rate exactly and say which lie the filter can never tell.',
        solution: [
          'Sol. Count the hash-rolls at one bit: 3 hashes × 10 guests = 30 flips, each missing the bit with probability 0.99.',
          'Now, the bit stays dark with probability 0.99³⁰ = 0.739700, so it is lit with probability 0.260300.',
          'So, the filter lies only when all 3 of a newcomer\'s bits are lit: 0.2603³ = 0.017637.',
          'Hence the register reads Bloom FP 0.017637 (m=100 k=3 n=10) — about one lie in fifty-seven lookups — and the impossible lie is the false "absent," because inserting only ever flips bits ON.',
        ], answer: 'Bloom FP 0.017637 (m=100 k=3 n=10); zero false negatives' },
      { q: 'The street map carries s0 from (0,0) to (4,4), s1 from (0,4) to (4,0), and the upright s2 from (1,0) to (1,3). Run the sweep line and give the honest census.',
        solution: [
          'Sol. The curtain stops where something happens: x = 0, 1, 2 and 4.',
          'Now, at x = 0 the pair s0, s1 becomes neighbours and schedules its crossing at (2,2); at x = 1 the upright s2 crosses s0 properly at (1,1).',
          'So, s2 meets s1 only at the endpoint (1,3) of s2 — one orientation value is 0 — and the strict test refuses to count a touch.',
          'Hence the census reads 3 segments -> 2 crossings + 1 endpoint touch: two proper rings at (2,2) and (1,1), and one honest touch left out.',
        ], answer: '2 proper crossings at (2,2) and (1,1); the touch at (1,3) is not counted', figures: [
          { caption: 'The sweep census strip: the three segments with green rings on the proper crossings at (2,2) and (1,1), and a red dashed ring on the refused touch at (1,3).', svg: sweepStrip12c() },
        ] },
      { q: 'Run Euclid on the pair (89, 55). Count the division steps, name the answer, and say which family the witness belongs to.',
        solution: [
          'Sol. Divide and keep the remainders: 89 leaves 34 over 55; 55 leaves 21 over 34; 34 leaves 13 over 21.',
          'Now, the chain continues: 21 leaves 8 over 13; 13 leaves 5 over 8; 8 leaves 3 over 5; 5 leaves 2 over 3; 3 leaves 1 over 2.',
          'So, the last division 2 = 2 × 1 + 0 stops the shop, and the remainders 34, 21, 13, 8, 5, 3, 2, 1, 0 took nine division steps.',
          'Hence gcd(89,55) = 1 in 9 steps — and 89 and 55 are neighbouring Fibonacci numbers, Euclid\'s slowest family, so the witness names the number-theory shelf.',
        ], answer: 'gcd(89,55) = 1 in 9 steps — the number-theory family' },
    ] },
    { level: 'L3', questions: [
      { q: 'A client asks for the best round trip through 12 cities. Trace the recognition flowchart: name the shape, weigh both shelves, and exit with an honest promise.',
        solution: [
          'Sol. The shape is a tour: every city visited once, returning home, total distance to be as small as possible.',
          'Now, the exhaustive shelf beckons first, and its price is the tour book: 12! = 479,001,600 orderings — brute-force poison, so the trace refuses it.',
          'So, the flowchart walks on to the approximation shelf, where square-distance maps carry a real promise: the square TSP ratio 1.5, from an MST walk of 24 against the corner-square optimum of 16.',
          'Now, the technique is named — build the MST, walk it doubled, shortcut repeated corners — and on the corner square the shortcut lands exactly on the optimum, 16 = optimal.',
          'Hence the trace ends honestly: family approximation, technique MST-based tour, cost promise ratio 1.5 on square maps — naming the family is half the proof, and the shelf\'s old proof does the rest.',
        ], answer: 'family: approximation; technique: MST walk + shortcut; promise: ratio 1.5 on square maps', figures: [
          { caption: 'The flowchart traced: the tour-book question refuses the poisoned exhaustive shelf (12! = 479,001,600) and exits through the approximation shelf with the ratio 1.5 promise.', svg: traced12c() },
        ] },
      { q: 'A doubling table receives 16 arrivals, doubling at sizes 1, 2, 4 and 8. Reconstruct the true bill, show the piggy bank covers it, and read the amortized cost.',
        solution: [
          'Sol. Seat every arrival for one coin: 16 coins of seating.',
          'Now, the doublings copy the whole shelf, copying 1, then 2, then 4, then 8 toys: 15 copied toys in all.',
          'So, the true bill is 16 + 15 = 31 coins for the 16 inserts.',
          'Now, charge each arrival 3 coins — one to seat, two to the jar: the jar collects 3 × 16 = 48 and never dips below zero, ending at 48 − 31 = 17.',
          'Hence the rare big bills ride on the many small charges, and the register reads amortized 3 per arrival — judge the structure by its average day, never by its worst single day.',
        ], answer: 'true bill 31; charge 3 × 16 = 48; jar ends at 17 — amortized 3' },
      { q: 'The stamp album needs stamps 1 to 6; four pages offer {1,2,3,4}, {3,4,5,6}, {5,6} and {1,2}. Trace greedy set cover, prove the pick count optimal HERE, and name the families that claim this problem.',
        solution: [
          'Sol. The greedy rule grabs the biggest page first: {1,2,3,4} covers four stamps.',
          'Now, stamps 5 and 6 remain, and the best leftover page is {3,4,5,6}, grabbing both at once.',
          'So, greedy set cover picks 2 of 4 sets, and no single page holds all six stamps — the largest page covers only 4 — so 2 is also the true optimum on this album.',
          'Hence the album closes in two pages: the greedy-with-proofs shelf owns the pick rule, the approximation shelf owns the promise family for unlucky albums, and this small album happens to keep both promises perfectly.',
        ], answer: 'set cover 2 of 4 — {1,2,3,4} then {3,4,5,6}; 2 is optimal here' },
      { q: 'A client asks for the LONGEST route that visits each depot exactly once, on a map that contains loops. Walk the two-fate archetype and give the craft\'s honest answer.',
        solution: [
          'Sol. Recognise the shape first: this is the longest simple path problem — one walk, no depot twice — the path pair\'s dark twin.',
          'Now, the graphs shelf\'s verdict is hard: longest simple path is NP-hard on graphs with loops, even with all weights equal, so no polynomial trick can be honestly promised.',
          'So, ask the sharpening question the archetype teaches: does the map have loops? Here yes — the DAG flip (swap min for max on a loop-free map) is off the table.',
          'Hence the craft refuses the doomed hunt, names the family aloud, and offers honest shelves instead: exhaustive search for tiny maps, or approximation-style nearness promises for big ones — naming the family is half the proof.',
        ], answer: 'with loops: NP-hard — refuse the polytime hunt; offer exhaustive or approximation honestly' },
    ] },
  ] },
]
