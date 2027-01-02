}

let blocks06a: Block[]
{ // seat 06 part a (CS RUN 79 swarm)

/* ================================================================== */
/* 9.6 APPROXIMATION: COPING WITH NP — CS RUN 79, seat alg06.            */
/* Born-ELI5 per protocol amendment 17 (COMMON_SPEC.md). Every number    */
/* below was computed by pin_check_alg9.py (section 9.6) BEFORE any      */
/* prose: C5 matching 2, cover 4, optimum 3, ratio 4/3 < 2; triangle      */
/* matching 1, cover 2 = optimum 2; square (0,0),(4,0),(4,4),(0,4): MST  */
/* 12, doubled walk 24, shortcut tour 16 = optimal, ratio 1.5 < 2; set   */
/* cover on {1..6} with {1,2,3,4},{3,4,5,6},{5,6},{1,2} picks            */
/* [{1,2,3,4},{3,4,5,6}] = 2 sets; ln 6 = 1.791759; H_6 = 49/20 = 2.45;  */
/* knapsack capacity 10, boxes (5,10),(4,8),(6,12),(3,3): densities      */
/* [2.0,2.0,2.0,1.0], greedy 18, 0/1 optimum 20. CLRS 3e ch.35 + Skiena   */
/* ch.9 / TSP catalog are the structural ground (study, never reproduce). */
/* SVG law: sanctioned palette only, every svg aria-labelled, no caret,  */
/* no raw angle bracket inside SVG text, pill width computed from label.  */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill06a(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Five points of a regular pentagon, first point at the top. */
function ringPoints(cx: number, cy: number, r: number): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = []
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) })
  }
  return pts
}

/* Body figure 1 — the five-ring C5: the two grabbed ropes (the matching)  */
/* in blue, the four kept pins in green, pin 4 left out.                     */
function c5CoverSvg(): string {
  const W = 600, H = 250
  const P = ringPoints(150, 134, 74)
  const edges: [number, number, boolean][] = [[0, 1, true], [1, 2, false], [2, 3, true], [3, 4, false], [4, 0, false]]
  const inCover = [true, true, true, true, false]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The five-ring: grab two ropes, keep their four pins</text>`
  for (const [u, v, picked] of edges) {
    out += `<line x1="${P[u].x.toFixed(1)}" y1="${P[u].y.toFixed(1)}" x2="${P[v].x.toFixed(1)}" y2="${P[v].y.toFixed(1)}" stroke="${picked ? '#2563eb' : '#94a3b8'}" stroke-width="${picked ? 5 : 2}" stroke-linecap="round"/>`
  }
  P.forEach((p, i) => {
    out += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="15" fill="${inCover[i] ? '#059669' : '#ffffff'}" stroke="${inCover[i] ? '#047857' : '#334155'}" stroke-width="2"/>`
    out += `<text x="${p.x.toFixed(1)}" y="${(p.y + 5).toFixed(1)}" font-size="13" font-weight="700" text-anchor="middle" fill="${inCover[i] ? '#ffffff' : '#334155'}">${i}</text>`
  })
  out += `<text x="${(P[4].x - 22).toFixed(1)}" y="${(P[4].y - 2).toFixed(1)}" font-size="10.5" text-anchor="end" fill="#64748b">pin 4</text>`
  out += `<text x="${(P[4].x - 22).toFixed(1)}" y="${(P[4].y + 11).toFixed(1)}" font-size="10.5" text-anchor="end" fill="#64748b">not needed</text>`
  // legend
  out += `<line x1="300" y1="62" x2="340" y2="62" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/><text x="348" y="66" font-size="11" fill="#334155">grabbed rope = a matching edge</text>`
  out += `<circle cx="310" cy="90" r="8" fill="#059669"/><text x="348" y="94" font-size="11" fill="#334155">pin kept = in the cover</text>`
  out += `<circle cx="310" cy="118" r="8" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="348" y="122" font-size="11" fill="#334155">pin left out</text>`
  // pills
  out += pill06a(300, 140, 'matching 2', '#dbeafe', '#1e293b')
  out += pill06a(410, 140, 'cover 4', '#dcfce7', '#047857')
  out += pill06a(300, 170, 'optimum 3', '#e2e8f0', '#1e293b')
  out += pill06a(410, 170, 'ratio 4/3', '#fef9c3', '#1e293b')
  out += `<text x="300" y="215" font-size="11" font-weight="700" fill="#1e293b">ratio 4/3 is under the promise of 2</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A five-ring graph with vertices 0 to 4. The ropes between pins 0 and 1 and between pins 2 and 3 are thick blue: they are the two matching edges. Pins 0, 1, 2 and 3 are green because they form the cover of size 4. Pin 4 is white and left out. The true optimum uses 3 pins, so the ratio is 4 over 3, under the promise of 2.">${out}</svg>`
}

/* Body figure 2 — the triangle best case: one grabbed rope, two pins, and  */
/* every rope already droops. The perfect cover also has 2 pins.           */
function triangleCoverSvg(): string {
  const W = 600, H = 220
  const T = [{ x: 150, y: 56 }, { x: 214, y: 168 }, { x: 86, y: 168 }]
  const edges: [number, number, boolean][] = [[0, 1, true], [1, 2, false], [2, 0, false]]
  const inCover = [true, true, false]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The triangle: one grabbed rope, two pins, every rope droops</text>`
  for (const [u, v, picked] of edges) {
    out += `<line x1="${T[u].x}" y1="${T[u].y}" x2="${T[v].x}" y2="${T[v].y}" stroke="${picked ? '#2563eb' : '#94a3b8'}" stroke-width="${picked ? 5 : 2}" stroke-linecap="round"/>`
  }
  T.forEach((p, i) => {
    out += `<circle cx="${p.x}" cy="${p.y}" r="15" fill="${inCover[i] ? '#059669' : '#ffffff'}" stroke="${inCover[i] ? '#047857' : '#334155'}" stroke-width="2"/>`
    out += `<text x="${p.x}" y="${p.y + 5}" font-size="13" font-weight="700" text-anchor="middle" fill="${inCover[i] ? '#ffffff' : '#334155'}">${i}</text>`
  })
  out += `<text x="${(T[1].x + T[2].x) / 2}" y="${T[1].y + 28}" font-size="10.5" text-anchor="middle" fill="#64748b">pins 0 and 1 touch all three ropes</text>`
  out += `<text x="300" y="66" font-size="11" fill="#334155">grabbed rope (0,1): pins 0 and 1 join the cover</text>`
  out += pill06a(300, 84, 'matching 1', '#dbeafe', '#1e293b')
  out += pill06a(410, 84, 'cover 2', '#dcfce7', '#047857')
  out += pill06a(300, 114, 'optimum 2', '#e2e8f0', '#1e293b')
  out += pill06a(410, 114, 'ratio 1', '#dcfce7', '#047857')
  out += `<text x="300" y="160" font-size="11" font-weight="700" fill="#1e293b">Two pins already touch all three ropes,</text>`
  out += `<text x="300" y="176" font-size="11" font-weight="700" fill="#1e293b">so the recipe is exactly optimal here.</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A triangle graph with pins 0, 1 and 2. The rope between pins 0 and 1 is thick blue as the single matching edge. Pins 0 and 1 are green because they are the cover of size 2. Pin 2 is white. The matching has 1 edge, the cover has 2 pins, the optimum is also 2 pins, so the ratio is 1.">${out}</svg>`
}

/* Body figure 3 — the square TSP in three panels: the spanning tree of     */
/* weight 12, the doubled walk of 24, the shortcut tour of 16.              */
function squareTspSvg(): string {
  const W = 640, H = 250
  const panels = [
    { title: 'Minimum spanning tree: 12', sub: 'three sides, each of length 4', kind: 'mst' },
    { title: 'Doubled walk: 24', sub: 'blue out, violet back: each edge twice', kind: 'walk' },
    { title: 'Shortcut tour: 16 = optimal', sub: 'first-visit order A, B, C, D, then home', kind: 'tour' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs>`
  out += `<marker id="a06a-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb"/></marker>`
  out += `<marker id="a06a-violet" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker>`
  out += `<marker id="a06a-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker>`
  out += `</defs>`
  panels.forEach((p, i) => {
    const x0 = 10 + i * 210
    const L = x0 + 55, R = x0 + 155, T = 74, B = 174
    out += `<rect x="${x0}" y="46" width="200" height="196" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>`
    out += `<text x="${x0 + 100}" y="20" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${p.title}</text>`
    out += `<text x="${x0 + 100}" y="37" font-size="10.5" text-anchor="middle" fill="#64748b">${p.sub}</text>`
    // corner labels
    out += `<text x="${L}" y="${B + 18}" font-size="10.5" text-anchor="middle" fill="#334155">A (0,0)</text>`
    out += `<text x="${R}" y="${B + 18}" font-size="10.5" text-anchor="middle" fill="#334155">B (4,0)</text>`
    out += `<text x="${R}" y="${T - 8}" font-size="10.5" text-anchor="middle" fill="#334155">C (4,4)</text>`
    out += `<text x="${L}" y="${T - 8}" font-size="10.5" text-anchor="middle" fill="#334155">D (0,4)</text>`
    // the missing side D-A is dashed grey in the first two panels
    if (p.kind !== 'tour') {
      out += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>`
    }
    if (p.kind === 'mst') {
      out += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>`
      out += `<line x1="${R}" y1="${B}" x2="${R}" y2="${T}" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>`
      out += `<line x1="${R}" y1="${T}" x2="${L}" y2="${T}" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>`
      out += `<text x="${L + 8}" y="${(T + B) / 2 + 4}" font-size="10.5" fill="#64748b">side D-A</text>`
      out += `<text x="${L + 8}" y="${(T + B) / 2 + 17}" font-size="10.5" fill="#64748b">not in tree</text>`
    } else if (p.kind === 'walk') {
      // out: A -> B -> C -> D (offset outward), back: D -> C -> B -> A
      out += `<line x1="${L}" y1="${B - 2.5}" x2="${R}" y2="${B - 2.5}" stroke="#2563eb" stroke-width="2.2"/>`
      out += `<line x1="${R + 2.5}" y1="${B}" x2="${R + 2.5}" y2="${T}" stroke="#2563eb" stroke-width="2.2"/>`
      out += `<line x1="${R}" y1="${T - 2.5}" x2="${L + 8}" y2="${T - 2.5}" stroke="#2563eb" stroke-width="2.2" marker-end="url(#a06a-blue)"/>`
      out += `<line x1="${R}" y1="${T + 2.5}" x2="${L}" y2="${T + 2.5}" stroke="#7c3aed" stroke-width="2.2"/>`
      out += `<line x1="${R - 2.5}" y1="${T}" x2="${R - 2.5}" y2="${B}" stroke="#7c3aed" stroke-width="2.2"/>`
      out += `<line x1="${R}" y1="${B + 2.5}" x2="${L + 8}" y2="${B + 2.5}" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#a06a-violet)"/>`
      out += `<text x="${(L + R) / 2}" y="${(T + B) / 2 - 4}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">3 tree edges,</text>`
      out += `<text x="${(L + R) / 2}" y="${(T + B) / 2 + 9}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">each edge twice:</text>`
      out += `<text x="${(L + R) / 2}" y="${(T + B) / 2 + 24}" font-size="10.5" text-anchor="middle" fill="#64748b">2 × 12 = 24</text>`
    } else {
      out += `<line x1="${L}" y1="${B}" x2="${R - 10}" y2="${B}" stroke="#059669" stroke-width="4.5" stroke-linecap="round" marker-end="url(#a06a-green)"/>`
      out += `<line x1="${R}" y1="${B}" x2="${R}" y2="${T + 10}" stroke="#059669" stroke-width="4.5" stroke-linecap="round" marker-end="url(#a06a-green)"/>`
      out += `<line x1="${R}" y1="${T}" x2="${L + 10}" y2="${T}" stroke="#059669" stroke-width="4.5" stroke-linecap="round" marker-end="url(#a06a-green)"/>`
      out += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B - 10}" stroke="#059669" stroke-width="3.5" stroke-dasharray="7 4" marker-end="url(#a06a-green)"/>`
      out += `<text x="${L + 14}" y="${(T + B) / 2 - 10}" font-size="10.5" fill="#047857">shortcut:</text>`
      out += `<text x="${L + 14}" y="${(T + B) / 2 + 3}" font-size="10.5" fill="#047857">straight home,</text>`
      out += `<text x="${L + 14}" y="${(T + B) / 2 + 16}" font-size="10.5" fill="#047857">4 not 12</text>`
      out += `<text x="${(L + R) / 2}" y="${B - 18}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#047857">4 × 4 = 16</text>`
    }
    ;[L, R].forEach((x) => [T, B].forEach((y) => {
      out += `<circle cx="${x}" cy="${y}" r="5.5" fill="#1e293b"/>`
    }))
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three panels of a square with corners A, B, C and D and sides of length 4. Left: a minimum spanning tree of three blue sides weighs 12. Middle: every tree edge is walked twice, blue outward and violet back, a walk of 24. Right: the shortcut tour walks the four sides for 16, which is the optimal tour.">${out}</svg>`
}

/* Body figure 4 — the greedy set-cover pick sequence on the six chores.    */
function setCoverSvg(): string {
  const W = 600, H = 262
  const sets = [
    { name: 'Friend One', members: '{1,2,3,4}', els: [1, 2, 3, 4], tag: 'invited first' },
    { name: 'Friend Two', members: '{3,4,5,6}', els: [3, 4, 5, 6], tag: 'invited second' },
    { name: 'Friend Three', members: '{5,6}', els: [5, 6], tag: '' },
    { name: 'Friend Four', members: '{1,2}', els: [1, 2], tag: '' },
  ]
  const gains1 = [4, 4, 2, 2]
  const gains2 = [0, 2, 2, 0]
  const colX = (k: number) => 236 + (k - 1) * 38
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">Greedy set cover: invite the friend who adds the most uncovered chores</text>`
  out += `<text x="20" y="52" font-size="10.5" font-weight="700" fill="#64748b">friend and chores</text>`
  for (let k = 1; k <= 6; k++) out += `<text x="${colX(k)}" y="52" font-size="11" font-weight="700" text-anchor="middle" fill="#334155">${k}</text>`
  out += `<text x="452" y="52" font-size="10.5" font-weight="700" fill="#64748b">round 1</text>`
  out += `<text x="532" y="52" font-size="10.5" font-weight="700" fill="#64748b">round 2</text>`
  sets.forEach((s, i) => {
    const y = 64 + i * 44
    const picked = i < 2
    out += `<rect x="12" y="${y}" width="580" height="36" rx="6" fill="${picked ? '#dcfce7' : '#ffffff'}" stroke="#e2e8f0" stroke-width="1"/>`
    out += `<rect x="12" y="${y}" width="5" height="36" fill="${picked ? '#059669' : '#cbd5e1'}"/>`
    out += `<text x="24" y="${y + 15}" font-size="11" font-weight="700" fill="#1e293b">${s.name}</text>`
    out += `<text x="24" y="${y + 29}" font-size="10.5" fill="#64748b">${s.members}${s.tag ? ' · ' + s.tag : ''}</text>`
    for (let k = 1; k <= 6; k++) {
      const has = s.els.includes(k)
      out += `<circle cx="${colX(k)}" cy="${y + 18}" r="9.5" fill="${has ? '#2563eb' : '#e2e8f0'}"/>`
      out += `<text x="${colX(k)}" y="${y + 21.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${has ? '#ffffff' : '#94a3b8'}">${k}</text>`
    }
    const g1 = `adds ${gains1[i]}`
    const g2 = `adds ${gains2[i]}`
    out += pill06a(442, y + 8, g1, gains1[i] === 4 ? '#dbeafe' : '#e2e8f0', '#1e293b')
    out += pill06a(522, y + 8, g2, gains2[i] === 2 ? '#dbeafe' : '#e2e8f0', '#1e293b')
  })
  out += `<text x="20" y="${64 + 4 * 44 + 6}" font-size="11" font-weight="700" fill="#047857">after two invitations all six chores are covered: [{1,2,3,4},{3,4,5,6}] = 2 sets</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A grid of four friends against six chores. Friend One covers chores 1 to 4 and is invited first because it adds 4 chores. Friend Two covers chores 3 to 6 and is invited second because it adds the remaining chores 5 and 6. Friends Three and Four are never invited. The cover uses 2 sets.">${out}</svg>`
}

/* Body figure 5 — the knapsack witness: density bars for the four boxes,    */
/* then the greedy fill (joy 18) against the optimal fill (joy 20).          */
function knapsackDensitySvg(): string {
  const W = 600, H = 280
  const items = [
    { n: 'A', w: 5, v: 10, d: 2.0 },
    { n: 'B', w: 4, v: 8, d: 2.0 },
    { n: 'C', w: 6, v: 12, d: 2.0 },
    { n: 'D', w: 3, v: 3, d: 1.0 },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The school bag of capacity 10: density first, then two ways to fill it</text>`
  out += `<text x="16" y="46" font-size="11" font-weight="700" fill="#334155">joy per unit of weight</text>`
  items.forEach((it, i) => {
    const y = 62 + i * 36
    out += `<text x="16" y="${y + 14}" font-size="11" fill="#334155">${it.n}: weight ${it.w}, joy ${it.v}</text>`
    out += `<rect x="150" y="${y}" width="${(it.d * 70).toFixed(1)}" height="18" rx="4" fill="${it.d === 2 ? '#2563eb' : '#94a3b8'}"/>`
    out += `<text x="${150 + it.d * 70 + 8}" y="${y + 14}" font-size="11.5" font-weight="700" fill="#1e293b">${it.d.toFixed(1)}</text>`
  })
  out += `<text x="150" y="${62 + 4 * 36 + 2}" font-size="10.5" fill="#64748b">densities [2.0, 2.0, 2.0, 1.0]</text>`
  // fill strips
  const strip = (y: number, cells: { n: string; c: string }[], title: string, total: string) => {
    let s = `<text x="370" y="${y - 6}" font-size="11" font-weight="700" fill="#1e293b">${title}</text>`
    cells.forEach((c, k) => {
      const x = 370 + k * 21
      s += `<rect x="${x}" y="${y}" width="19" height="20" rx="3" fill="${c.c}" stroke="${c.n === 'empty' ? '#94a3b8' : 'none'}" stroke-width="1" stroke-dasharray="${c.n === 'empty' ? '3 2' : '0'}"/>`
      if (c.n !== 'empty') s += `<text x="${x + 9.5}" y="${y + 14}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">${c.n}</text>`
    })
    s += `<text x="370" y="${y + 36}" font-size="11" font-weight="700" fill="#059669">${total}</text>`
    return s
  }
  const greedy: { n: string; c: string }[] = []
  for (let k = 0; k < 5; k++) greedy.push({ n: 'A', c: '#2563eb' })
  for (let k = 0; k < 4; k++) greedy.push({ n: 'B', c: '#059669' })
  greedy.push({ n: 'empty', c: '#e2e8f0' })
  const best: { n: string; c: string }[] = []
  for (let k = 0; k < 4; k++) best.push({ n: 'B', c: '#059669' })
  for (let k = 0; k < 6; k++) best.push({ n: 'C', c: '#7c3aed' })
  out += strip(66, greedy, 'density greedy: A then B, one unit spare', 'weight 9, joy 18')
  out += `<text x="370" y="${66 + 52}" font-size="10.5" fill="#dc2626">C (needs 6) and D (needs 3) do not fit</text>`
  out += strip(150, best, '0/1 optimum: B together with C', 'weight 10, joy 20')
  out += `<text x="16" y="262" font-size="11" font-weight="700" fill="#1e293b">greedy 18 of the optimum 20: nine tenths on this bag, but no promise in general</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Left: four density bars. Boxes A, B and C all give 2.0 joy per unit of weight and box D gives 1.0. Right: the density greedy fills the bag with A and B, weight 9 and joy 18, leaving one unit that neither C nor D can use. The optimal pack uses B and C for weight 10 and joy 20.">${out}</svg>`
}

blocks06a = [
  { kind: 'para', text: 'Imagine packing your school bag for a trip. You want every pocket used to the very last centimetre. The books, the lunch box and the water bottle never quite fit that way. So you do what everybody does. You pack a bag that is **provably good enough**. Then you catch the bus.' },
  { kind: 'para', text: 'The last lesson showed you a wall. Its name is NP. Behind it sit problems with no known fast exact recipe. This lesson lives on the near side of that wall. When the perfect pack would take forever, we settle for a pack that carries a **promise**.' },
  { kind: 'para', text: 'A promise is a number. It says: my answer is never more than this many times worse than the perfect one. A recipe that makes such a promise is called an **approximation algorithm**. Gloss: *approximate* means "close, not exact". *Algorithm* is our word for a step-by-step recipe.' },
  { kind: 'heading', text: 'The Promise, Written as a Number' },
  { kind: 'callout', tone: 'definition', title: 'Approximation ratio', text: 'An algorithm $A$ for an optimisation problem is said to be a $\\rho(n)$-approximation algorithm if, for every input of size $n$, the cost $C$ of the solution it returns and the cost $C_{\\mathrm{opt}}$ of an optimal solution satisfy $\\max\\{C / C_{\\mathrm{opt}},\\; C_{\\mathrm{opt}} / C\\} \\le \\rho(n)$. The value $\\rho(n)$ is called the **approximation ratio** of $A$. In five-year-old words: you bake a cake and your big sister bakes the best cake possible. Your promise is "mine is never less than half as good, and never costs more than twice hers". The promise is a number you can check without ever tasting her cake.' },
  { kind: 'para', text: 'That one formula covers two kinds of problem. For a problem where **smaller is better** (cover with few pins), the ratio compares your cost to the best cost from above. For a problem where **bigger is better** (pack more joy), it compares from below. Take the larger of the two fractions and the same formula works for both.' },
  { kind: 'equation', latex: 'C \\le \\rho \\cdot C_{\\mathrm{opt}} \\;\\; \\text{(smaller is better)} \\qquad \\qquad C \\ge C_{\\mathrm{opt}} / \\rho \\;\\; \\text{(bigger is better)}', note: 'The ratio is never below 1, because no answer beats the optimum. A ratio of exactly 1 means the recipe is perfect. A ratio of 2 means "never more than twice as costly" or "never less than half as good".' },
  { kind: 'terms', items: [
    { term: 'approximation algorithm', def: 'A fast recipe whose every answer is provably within a stated factor of the optimum. The factor is the promise.' },
    { term: 'approximation ratio', def: 'The promise itself: the number $\\rho$ such that the answer is never more than $\\rho$ times worse than the optimum.' },
    { term: 'lower bound (sizing stick)', def: 'A quantity we can compute that is guaranteed to be no worse than the optimum. Every proof here compares the answer to a sizing stick, never to the unknown optimum.' },
    { term: 'matching', def: 'A set of graph edges that share no endpoint. A maximal matching cannot be grown by one more edge.' },
    { term: 'triangle inequality', def: 'Going straight from $u$ to $w$ costs no more than going via any third stop $v$: $c(u, w) \\le c(u, v) + c(v, w)$.' },
    { term: 'harmonic number', def: 'The sum $H_n = 1 + 1/2 + \\cdots + 1/n$. It grows like a logarithm and names the set-cover promise.' },
  ] },
  { kind: 'para', text: 'Here is the trick behind every proof in this lesson. We never learn the perfect answer. We cannot, or the problem would not be hard. But we can hold a **sizing stick** beside it. The stick is something we *can* compute, and it is guaranteed to sit on the right side of the optimum. Then we compare our answer to the stick, and the promise falls out.' },
  { kind: 'para', text: 'Four games follow. Each one is NP-hard. Each one gets a fast recipe and a proof of its promise, except the last, which is an honest warning. Every number below was computed by our engine before a single sentence was written.' },

  { kind: 'heading', text: 'Game One: Ropes and Pins (Vertex Cover)' },
  { kind: 'para', text: 'Picture a corkboard with five pins in a ring. A red rope joins each pin to its two neighbours. Your job: pull out some pins so that every rope droops. A rope droops when at least one of its two pins is gone. Pull out as few pins as you can.' },
  { kind: 'callout', tone: 'definition', title: 'Vertex cover', text: 'Given an undirected graph $G = (V, E)$, a set $C \\subseteq V$ is said to be a **vertex cover** if for every edge $(u, v)$ in $E$ at least one of $u$ and $v$ belongs to $C$. The **vertex-cover problem** asks for a vertex cover with the fewest vertices. In five-year-old words: every string on the board must have at least one of its two pins pulled out. You want to pull out as few pins as possible.' },
  { kind: 'para', text: 'Finding the fewest pins is NP-hard. Finding *some* pins that droop every rope is easy. So we will find some pins, quickly. Then we will prove they are at most twice the fewest. That is the promise: a ratio of 2.' },
  { kind: 'algorithm', title: 'Cover by Matching', lines: [
    { code: 'C ← empty set', note: 'C will hold the pins we keep.' },
    { code: 'E\' ← a copy of the rope list', note: 'E\' holds the ropes still standing.' },
    { code: 'while E\' still has a rope:', note: 'Some rope has not drooped yet.' },
    { code: '    grab any rope (u, v) from E\'', note: 'Any one will do. No clever choice is needed.' },
    { code: '    put both u and v into C', note: 'Keep both pins of the grabbed rope.' },
    { code: '    delete from E\' every rope touching u or v', note: 'Those ropes have drooped.' },
    { code: 'return C', note: 'Every rope has lost a pin, so C is a cover.' },
  ], note: 'Time is linear in the size of the graph. The grabbed ropes are exactly the matching we use as the sizing stick.' },
  { kind: 'para', text: 'Say it in playground words. Grab any rope. Keep both of its pins. Throw away every rope those two pins were holding. Repeat until no rope is left standing. Each grab is one tiny step. Nothing is measured twice.' },
  { kind: 'figure', caption: 'The five-ring C5: the two thick blue ropes are the matching (2 edges). Their four pins, drawn green, form the cover (4 pins). Pin 4 is left out. The perfect cover needs only 3 pins, so the ratio is 4/3, well under the promise of 2.', svg: c5CoverSvg() },
  { kind: 'para', text: 'Watch the five-ring run. The first grab is the rope between pins 0 and 1. Both pins go into the cover. Four ropes drop at once. The second grab is the rope between pins 2 and 3. Both go in. The last rope drops. We keep 4 pins. Pin 4 was never needed.' },
  { kind: 'para', text: 'Now notice something tidy. The two grabbed ropes share no pin. They never can. After the first grab, every rope touching its pins was thrown away. So the grabbed ropes sit apart, like a row of friends holding hands with nobody holding two hands. A family of ropes like that is called a **matching**.' },
  { kind: 'callout', tone: 'definition', title: 'Matching and maximal matching', text: 'A **matching** in a graph is a set of edges with no shared endpoint. A matching is said to be **maximal** if no further edge can be added to it without breaking that rule. In five-year-old words: pairs of friends hold hands, and nobody holds two hands. The pairing is maximal when every single friend left over is, sadly, holding hands with nobody who is free.' },
  { kind: 'derivation', title: 'Why the matching recipe keeps its promise of 2', statement: 'Let $M$ be the set of grabbed ropes and $C$ the returned cover. Then $|C| = 2\\,|M|$, and every vertex cover of the graph, including the perfect one, has at least $|M|$ vertices.', steps: [
    { label: 'Count the pins', explanation: 'Every grabbed rope puts exactly its two pins into $C$, and no pin is counted twice: once a pin is kept, every rope it touches is thrown away, so it can never be grabbed again. Hence $|C| = 2\\,|M|$.' },
    { label: 'Now, hold up the sizing stick', explanation: 'Take any vertex cover, even the perfect one. Each grabbed rope still needs one of its two pins in that cover. The grabbed ropes share no pins, so each one needs a *different* pin. Hence every vertex cover has at least $|M|$ vertices: $|C_{\\mathrm{opt}}| \\ge |M|$.' },
    { label: 'So, compare answer with stick', explanation: 'Put the two facts together: $|C| = 2\\,|M| \\le 2\\,|C_{\\mathrm{opt}}|$. The recipe\'s cover is never more than twice the perfect one.' },
    { label: 'Hence', explanation: 'The recipe runs in linear time and returns a cover of size at most twice the optimum, so it is a 2-approximation algorithm for vertex cover. Notice that the proof never needed the perfect cover\'s size, only the stick $|M|$.' },
  ], result: '$|C| = 2\\,|M| \\le 2\\,|C_{\\mathrm{opt}}|$: the matching recipe is a polynomial-time 2-approximation for vertex cover.' },
  { kind: 'callout', tone: 'theorem', title: 'Vertex cover has a 2-approximation', text: 'The cover-by-matching recipe returns, in time linear in $|V| + |E|$, a vertex cover whose size is at most twice the size of a minimum vertex cover. The proof needs no knowledge of the optimum: the maximal matching $M$ is the sizing stick.' },
  { kind: 'example', title: 'The five-ring: how close is the recipe to its promise?', steps: [
    'Sol. Run the recipe on the five-ring with ropes (0,1), (1,2), (2,3), (3,4), (4,0).',
    'Grab rope (0,1): pins 0 and 1 join the cover, and ropes (1,2) and (4,0) drop.',
    'Now, grab rope (2,3): pins 2 and 3 join, and rope (3,4) drops. No rope remains, so the matching $M$ has 2 edges and the cover has $2 \\times 2 = 4$ pins.',
    'So, find the perfect cover by hand: pins {0, 2, 4} touch all five ropes, while two pins can touch at most four ropes. The optimum is therefore 3.',
    'Hence the ratio is $4 / 3 \\approx 1.33$. That is the register: matching 2, cover 4, optimum 3, ratio 4/3 < 2. The recipe kept one pin more than needed, and stayed far under its promise.',
  ], answer: 'matching 2, cover 4, optimum 3, ratio 4/3 < 2' },
  { kind: 'figure', caption: 'The triangle is the best case. One rope is grabbed, its two pins are kept, and those two pins already touch all three ropes. The perfect cover also has 2 pins, so the ratio is exactly 1: matching 1, cover 2 = optimum.', svg: triangleCoverSvg() },
  { kind: 'example', title: 'The triangle: when the recipe is perfect', steps: [
    'Sol. Run the recipe on the triangle with ropes (0,1), (1,2), (2,0).',
    'Grab rope (0,1): pins 0 and 1 join the cover, and every rope drops, because each rope touches pin 0 or pin 1.',
    'Now, the matching $M$ has 1 edge, so the cover has $2 \\times 1 = 2$ pins.',
    'So, check the optimum: no single pin touches all three ropes, so the perfect cover needs at least 2 pins, and 2 is enough.',
    'Hence cover 2 = optimum 2 and the ratio is 1. The promise of 2 still holds, because 1 is under 2.',
  ], answer: 'triangle: matching 1, cover 2 = optimum 2, ratio 1' },
  { kind: 'callout', tone: 'insight', title: 'A promise is a ceiling, not a forecast', text: 'On the five-ring the ratio was 4/3. On the triangle it was 1. Neither came close to the ceiling of 2. An approximation ratio is the *worst* case over every possible input. Real inputs usually do much better. The proof is what lets you stop worrying about the inputs you have not met yet.' },

  { kind: 'heading', text: 'Game Two: The Delivery Loop (TSP with the Triangle Inequality)' },
  { kind: 'para', text: 'Now you deliver party invitations. Four houses stand at the corners of one square street. Start at home. Visit every house once. Come back home. Walk the shortest total distance you can.' },
  { kind: 'para', text: 'One fact makes this game fair: walking straight down a street is never slower than detouring through another house. Cut out a stop, and the trip never gets longer. That fact has a formal name, and it is the door we walk through.' },
  { kind: 'callout', tone: 'definition', title: 'The travelling-salesperson problem and the triangle inequality', text: 'Given a complete graph with a cost $c(u, v)$ on every edge, a cycle that visits every vertex exactly once is said to be a **tour**, and the **travelling-salesperson problem (TSP)** asks for a tour of minimum total cost. The cost function is said to be **metric**, or to satisfy the **triangle inequality**, if $c(u, w) \\le c(u, v) + c(v, w)$ for all vertices $u, v, w$. In five-year-old words: visit every house and come home, walking as little as possible. The fairness rule says that going straight to a house is never a longer walk than stopping off somewhere else on the way.' },
  { kind: 'para', text: 'TSP is NP-hard even with the triangle inequality. Without it, no fast recipe can promise any constant factor at all, unless P equals NP. The exercises will show you why. So we keep the fairness rule, and we build a tour from a tree.' },
  { kind: 'algorithm', title: 'The Double-Tree Tour', lines: [
    { code: 'compute a minimum spanning tree T of the graph', note: 'A cheap skeleton that touches every house.' },
    { code: 'double every edge of T', note: 'Each street of the tree gets a twin.' },
    { code: 'walk around the doubled tree until every vertex is visited', note: 'Every tree edge is walked exactly twice: once out, once back.' },
    { code: 'list the vertices in the order they were first reached', note: 'Skip the revisits. This is the shortcut.' },
    { code: 'return the tour that follows the list and comes home', note: 'By the triangle inequality, the tour is no longer than the walk.' },
  ], note: 'The walk costs exactly twice the tree. The shortcut can only shorten it. The tree is the sizing stick for the optimum.' },
  { kind: 'figure', caption: 'The square witness with houses at (0,0), (4,0), (4,4), (0,4). Left: a minimum spanning tree of three sides, weight 12. Middle: every tree edge is walked twice, giving the doubled tour 24. Right: the shortcut tour walks the four sides for 16, which is the optimal tour.', svg: squareTspSvg() },
  { kind: 'derivation', title: 'Why the double-tree tour keeps its promise of 2', statement: 'For any TSP instance whose costs satisfy the triangle inequality, the double-tree tour costs at most twice the optimal tour.', steps: [
    { label: 'The tree is a sizing stick', explanation: 'Remove one edge from the perfect tour. It opens into a spanning tree of the graph. The minimum spanning tree is the cheapest spanning tree of all, so its weight $c(T)$ satisfies $c(T) \\le \\mathrm{OPT}$.' },
    { label: 'Now, double the walk', explanation: 'Walking the doubled tree uses every tree edge exactly twice. So the walk costs $2 \\cdot c(T)$, which is at most $2 \\cdot \\mathrm{OPT}$.' },
    { label: 'So, shortcut only saves', explanation: 'Whenever the walk reaches an already-visited house, jump straight to the next new one. By the triangle inequality the straight jump costs no more than the detour it replaces. So the final tour costs at most the walk.' },
    { label: 'Hence', explanation: 'Chaining the three facts: tour $\\le$ walk $= 2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}$. The double-tree tour is a polynomial-time 2-approximation for TSP with the triangle inequality.' },
  ], result: 'tour $\\le 2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}$: the double-tree tour is a 2-approximation whenever costs obey the triangle inequality.' },
  { kind: 'example', title: 'The square: MST 12, doubled walk 24, shortcut tour 16', steps: [
    'Sol. Place the four houses at (0,0), (4,0), (4,4), (0,4). Every side has length 4 and a diagonal has length about 5.66.',
    'A minimum spanning tree uses three sides of the square. Its weight is $4 + 4 + 4 = 12$. Any three sides will do.',
    'Now, walk the doubled tree. Each of the three sides is walked twice, so the walk costs $2 \\times 12 = 24$.',
    'So, shortcut by listing houses in first-visit order, A, B, C, D, and walking home along the fourth side. The tour costs $4 + 4 + 4 + 4 = 16$. No tour can be shorter, because every tour has four edges and every edge is at least 4. So 16 = optimal.',
    'Hence the raw doubled walk is $24 / 16 = 1.5$ times the optimum: ratio 1.5 < 2, under the promised ceiling. The shortcut tour then lands exactly on the optimum, 16.',
  ], answer: 'MST 12, doubled 24, shortcut 16 = optimal, ratio 1.5 < 2' },
  { kind: 'para', text: 'Read those numbers slowly. The promise said "at most twice". The raw walk came in at one and a half. The shortcut tour came in at exactly one. A promise is a ceiling. The real answer usually sits far below it, and the proof tells you it can never rise above.' },
  { kind: 'callout', tone: 'theorem', title: 'Metric TSP has a 2-approximation', text: 'When costs satisfy the triangle inequality, the double-tree tour costs at most $2 \\cdot \\mathrm{OPT}$, and it is built in polynomial time. The minimum spanning tree is the sizing stick: $c(T) \\le \\mathrm{OPT}$. Without the triangle inequality, no polynomial-time recipe has any constant ratio unless P = NP.' },

  { kind: 'heading', text: 'Game Three: The Fewest Helpers (Set Cover)' },
  { kind: 'para', text: 'Six chores wait for Saturday, numbered 1 to 6. Four friends can each handle a fixed bunch. Friend One handles {1,2,3,4}. Friend Two handles {3,4,5,6}. Friend Three handles {5,6}. Friend Four handles {1,2}. Invite as few friends as possible. Every chore must be covered.' },
  { kind: 'callout', tone: 'definition', title: 'Set cover', text: 'Given a universe $X$ and a family $F$ of subsets of $X$, a subfamily $C \\subseteq F$ is said to be a **set cover** if the union of its members equals $X$. The **set-cover problem** asks for a set cover with the fewest sets. In five-year-old words: every toy on the floor must be inside some box you have opened. Open as few boxes as you can.' },
  { kind: 'para', text: 'Picking the fewest friends is NP-hard. The greedy rule is simple enough for a child. At each step, invite the friend who covers the most chores that are *still uncovered*. Repeat until every chore is covered.' },
  { kind: 'algorithm', title: 'Greedy Set Cover', lines: [
    { code: 'U ← the whole universe X', note: 'U holds the chores still uncovered.' },
    { code: 'C ← empty list', note: 'C holds the friends invited so far.' },
    { code: 'while U is not empty:', note: 'Some chore is still waiting.' },
    { code: '    choose the set S in F that covers the most of U', note: 'Count what each friend would add. Take the best.' },
    { code: '    remove the elements of S from U', note: 'Those chores are now covered.' },
    { code: '    append S to C', note: 'Invite that friend.' },
    { code: 'return C', note: 'Every chore is covered by some invited friend.' },
  ], note: 'Each loop body scans the family once. The loop runs at most as many times as there are chores or sets.' },
  { kind: 'figure', caption: 'The greedy set-cover run on the six chores. Round one: Friend One and Friend Two each add 4 chores; the engine takes the first in the list, Friend One. Round two: Friend Two adds the last 2 chores, 5 and 6. The cover is [{1,2,3,4},{3,4,5,6}] = 2 sets, which is also the optimum.', svg: setCoverSvg() },
  { kind: 'example', title: 'The six chores: greedy picks [{1,2,3,4},{3,4,5,6}] = 2 sets', steps: [
    'Sol. All six chores are uncovered. Count what each friend would add right now: Friend One 4, Friend Two 4, Friend Three 2, Friend Four 2.',
    'Invite Friend One, the first of the two who add 4. Chores 1, 2, 3 and 4 are covered. Chores 5 and 6 remain.',
    'Now, count again: Friend One 0, Friend Two 2 (chores 5 and 6), Friend Three 2, Friend Four 0. Invite Friend Two, again the first to reach the top.',
    'So, every chore is covered after two invitations. The greedy cover is [{1,2,3,4},{3,4,5,6}] = 2 sets.',
    'Hence check the optimum: no single friend covers all six chores, so one set can never suffice, and 2 is also the optimum. The ratio on this instance is 1.',
  ], answer: 'set cover picks [{1,2,3,4},{3,4,5,6}] = 2 sets, equal to the optimum' },
  { kind: 'para', text: 'So far, so perfect. But set cover hides a sting. On larger instances the greedy can be forced to invite more helpers than the optimum. Its promise is not a fixed number. The promise **grows** with the size of the largest set. Happily, it grows very slowly, like a logarithm.' },
  { kind: 'callout', tone: 'definition', title: 'Harmonic number', text: 'The sum $1 + \\frac{1}{2} + \\frac{1}{3} + \\cdots + \\frac{1}{n}$ is said to be the $n$-th **harmonic number**, written $H_n$. In five-year-old words: stack blocks of heights one whole, one half, one third, and so on down to one $n$-th. $H_n$ is the height of the whole stack. The stack keeps growing, but each new block is thinner than the last, so it climbs very slowly.' },
  { kind: 'equation', latex: 'H_6 = 1 + \\tfrac{1}{2} + \\tfrac{1}{3} + \\tfrac{1}{4} + \\tfrac{1}{5} + \\tfrac{1}{6} = \\tfrac{49}{20} = 2.45, \\qquad \\ln 6 = 1.791759', note: 'On a universe of 6 elements no set is larger than 6, so the set-cover promise tops out at $H_6 = 49/20 = 2.45$. Since $H_n \\approx \\ln n + 0.5772$, the promise climbs like a logarithm: ln 6 = 1.791759 already sits just under it.' },
  { kind: 'callout', tone: 'theorem', title: 'Greedy set cover is an H(d)-approximation', text: 'If $d$ is the size of the largest set in the family, greedy set cover returns a cover with at most $H(d)$ times as many sets as the optimum. Since $d$ cannot exceed the size of the universe, a universe of 6 elements carries a promise of at most $H_6 = 49/20 = 2.45$. The harmonic family grows like $\\ln n$, so even enormous universes keep a small promise.' },
  { kind: 'callout', tone: 'insight', title: 'A growing promise is still a promise', text: 'The vertex-cover and TSP promises were the constant 2. The set-cover promise grows with the input. That sounds frightening until you see the speed: between a universe of 6 and a universe of a million, the logarithm only climbs from 1.791759 to about 13.8. Slow growth is the difference between "useless in practice" and "fine every day".' },

  { kind: 'heading', text: 'Game Four: The School Bag (and a Greedy Without a Promise)' },
  { kind: 'para', text: 'Back to the bag from the opening. It holds 10 units of weight. Four lunch boxes are ready. Box A weighs 5 and brings 10 units of joy. Box B weighs 4 and brings 8. Box C weighs 6 and brings 12. Box D weighs 3 and brings 3. Pack whole boxes only. Earn as much joy as you can.' },
  { kind: 'para', text: 'A tempting rule arrives at once. Compute each box\'s **density**: joy per unit of weight. Pack the densest first. The densities are A: $10 / 5 = 2.0$, B: $8 / 4 = 2.0$, C: $12 / 6 = 2.0$, and D: $3 / 3 = 1.0$. Three boxes tie at the top.' },
  { kind: 'figure', caption: 'The knapsack witness. Left: density bars for the four boxes, [2.0, 2.0, 2.0, 1.0]. Right: the density greedy packs A then B for weight 9 and joy 18, leaving one unit that neither C nor D can use. The 0/1 optimum packs B with C for weight 10 and joy 20.', svg: knapsackDensitySvg() },
  { kind: 'example', title: 'The density greedy packs 18; the 0/1 optimum is 20', steps: [
    'Sol. Order the boxes by density: A, B and C all score 2.0 and stay in that listed order, then D with 1.0.',
    'Pack A: 5 of the 10 units are used and joy is 10. Pack B: 9 units are used and joy is 18.',
    'Now, try C: it needs 6 units and only 1 unit remains, so it stays out. Try D: it needs 3 units, so it stays out too. The greedy bag weighs 9 and carries joy 18.',
    'So, check other packs by hand. B together with C weighs $4 + 6 = 10$ and carries $8 + 12 = 20$. No legal pack beats 20, so the 0/1 optimum is 20.',
    'Hence the greedy earns 18 of the 20 possible, nine tenths of the optimum on this bag. The register reads: densities [2.0, 2.0, 2.0, 1.0], greedy 18, 0/1 optimum 20. As the next callout shows, this near-miss is luck, not a promise.',
  ], answer: 'densities [2.0,2.0,2.0,1.0]; density greedy 18; 0/1 optimum 20' },
  { kind: 'para', text: 'One more fact belongs here. Suppose you were allowed to cut a box. After A and B you have 1 unit spare, so you could cut 1 unit from C and earn 2 more joy. That gives 20. Cutting is allowed in the **fractional knapsack**, and there the density greedy is provably optimal. Whole boxes only, the 0/1 knapsack, are what break it.' },
  { kind: 'callout', tone: 'warn', title: 'The density greedy makes no promise for the 0/1 knapsack', text: 'Change the boxes and the rule collapses. Take a bag of capacity 10, a feather weighing 1 with joy 2, and a big box weighing 10 with joy 10. The feather is denser (2.0 against 1.0), so the greedy packs it first. The box no longer fits. The greedy earns 2 while the optimum is 10: five times worse. Make the box weight $W$ and the loss grows with $W$ without limit. A rule that can lose everything has no constant ratio, so it is not an approximation algorithm for this problem.' },
  { kind: 'para', text: 'Is that the end for the bag? Not at all. The 0/1 knapsack has a different kind of promise, one where *you* choose how close to get. That idea is the **approximation scheme**, and it opens the second half of the lesson, together with the full table of promises.' },
]
}

let blocks06b: Block[]
{ // seat 06 part b (CS RUN 79 swarm)

/* ================================================================== */
/* 9.6 APPROXIMATION: COPING WITH NP — CS RUN 79, seat alg06, part B.     */
/* Second half: the promise table, the ratio ladder (body figure 6), the   */
/* harmonic family, approximation schemes, the honest close, the exam     */
/* corner, the five-item quiz (pinned key [0, 3, 1, 0, 4]) and the        */
/* formula cards. Same pinned registers as part A; nothing new is         */
/* asserted beyond H_1..H_6 and ln 1..ln 6, computed before prose.        */
/* Historical dates are taken only from the on-disk Skiena TSP catalog    */
/* (DFJ54, Chr76, RSL77, Aro98, Mit99) and the Concorde census it quotes. */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill06b(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Body figure 6 — the ratio ladder: 4/3, 1.5, ln 6, the promise 2, and     */
/* H_6, each drawn to scale against "1 = perfect".                          */
function ratioLadderSvg(): string {
  const W = 620, H = 334
  const xOf = (v: number) => 120 + (v - 1) * 200
  const rungs = [
    { label: 'five-ring cover: 4 pins against the optimum 3', v: 4 / 3, text: '4/3 = 1.33', c: '#059669', tag: 'witnessed' },
    { label: 'square doubled walk: 24 against the optimal tour 16', v: 1.5, text: '1.5', c: '#059669', tag: 'witnessed' },
    { label: 'logarithm rung at n = 6 (the set-cover family)', v: 1.791759, text: 'ln 6 = 1.791759', c: '#2563eb', tag: 'logarithm' },
    { label: 'the constant promise for vertex cover and metric TSP', v: 2, text: '2', c: '#334155', tag: 'promise' },
    { label: 'set-cover promise at n = 6: H₆ = 49/20', v: 2.45, text: '2.45', c: '#7c3aed', tag: 'promise' },
  ]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<text x="${W / 2}" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="#1e293b">The ratio ladder: every witnessed ratio sits under its promise</text>`
  const base = 70 + rungs.length * 42
  out += `<line x1="120" y1="${base}" x2="430" y2="${base}" stroke="#94a3b8" stroke-width="1.5"/>`
  for (const t of [1, 1.5, 2, 2.5]) {
    out += `<line x1="${xOf(t)}" y1="${base}" x2="${xOf(t)}" y2="${base + 5}" stroke="#94a3b8" stroke-width="1.5"/>`
    out += `<text x="${xOf(t)}" y="${base + 16}" font-size="10.5" text-anchor="middle" fill="#64748b">${t}</text>`
  }
  out += `<text x="${xOf(1)}" y="${base + 32}" font-size="10.5" fill="#64748b">ratio to the optimum: 1 means perfect, 2 means twice as costly</text>`
  rungs.forEach((r, i) => {
    const y = 56 + i * 42
    out += `<text x="120" y="${y}" font-size="11" fill="#334155">${r.label}</text>`
    out += `<rect x="120" y="${y + 6}" width="${(xOf(r.v) - 120).toFixed(1)}" height="18" rx="4" fill="${r.c}"/>`
    out += `<text x="${(xOf(r.v) + 8).toFixed(1)}" y="${y + 19}" font-size="11" font-weight="700" fill="${r.c}">${r.text}</text>`
    const tagFill = r.tag === 'witnessed' ? '#dcfce7' : r.tag === 'logarithm' ? '#dbeafe' : '#fef9c3'
    const tagInk = r.tag === 'witnessed' ? '#047857' : '#1e293b'
    out += pill06b(462, y + 4, r.tag, tagFill, tagInk)
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A ladder of five horizontal bars measured from a ratio of 1, meaning perfect. The five-ring cover scores 1.33. The square doubled walk scores 1.5. The logarithm rung at n equal to 6 is 1.791759. The constant promise for vertex cover and metric TSP is 2. The set-cover promise at n equal to 6 is 2.45. The witnessed bars are shorter than their promise bars.">${out}</svg>`
}

blocks06b = [
  { kind: 'para', text: 'Four games are on the table. Before we go further, let us lay them side by side. Same lesson, same idea: a fast recipe, a sizing stick, and a promise that the answer sits under the ceiling.' },
  { kind: 'heading', text: 'The Four Games on One Card' },
  { kind: 'table', caption: 'Every number is our engine\'s, computed on the pinned witnesses before any prose was written.', head: ['game', 'fast recipe', 'our witness', 'recipe returned', 'true optimum', 'ratio on our witness', 'promise'], rows: [
    ['vertex cover, five-ring', 'cover by matching', 'C5: 5 ropes in a ring', 'matching 2, cover 4', 'optimum 3', 'ratio 4/3', '2'],
    ['vertex cover, triangle', 'cover by matching', '3 ropes', 'matching 1, cover 2 = optimum 2', '2 pins', '1 (perfect)', '2'],
    ['TSP, triangle inequality', 'double-tree tour', 'square with sides of 4', 'MST 12, doubled 24, shortcut 16 = optimal', 'tour 16', 'ratio 1.5 < 2 for the walk; 1 for the tour', '2'],
    ['set cover', 'greedy: most new elements', '6 chores, 4 friends', '[{1,2,3,4},{3,4,5,6}] = 2 sets', '2 sets', '1 (perfect)', 'at most H₆ = 49/20 = 2.45 on 6 chores'],
    ['0/1 knapsack', 'density greedy', 'bag of 10, four boxes', 'joy 18', '0/1 optimum 20', '20/18 = 10/9 against the greedy', 'none: no constant promise'],
  ] },
  { kind: 'para', text: 'Read the last column first. Two games carry the constant promise 2. One game carries a promise that grows like a logarithm. One recipe carries no promise at all. Now read the "ratio on our witness" column. On every single witness the recipe did better than its promise demanded.' },
  { kind: 'figure', caption: 'The ratio ladder, drawn to scale from 1 (perfect) upwards. The five-ring cover sits at 4/3, the square doubled walk at 1.5, the logarithm rung at n = 6 is ln 6 = 1.791759, the constant promise for vertex cover and metric TSP is 2, and the set-cover promise at n = 6 is H₆ = 49/20 = 2.45.', svg: ratioLadderSvg() },
  { kind: 'para', text: 'The ladder teaches two things at once. First, a witnessed ratio is a fact about one input. A promise is a fact about every input. Second, the heights differ. Vertex cover and metric TSP promise a flat 2 forever. Set cover promises a number that creeps up with the input, along the logarithm.' },

  { kind: 'heading', text: 'The Harmonic Family Climbs Like a Logarithm' },
  { kind: 'para', text: 'Why should anyone feel safe with a promise that grows? Because of the *speed* of the growth. The harmonic numbers add ever-thinner blocks: one whole, one half, one third, and so on. The table shows the first six, next to their logarithms.' },
  { kind: 'table', caption: 'Harmonic numbers against natural logarithms: the gap creeps down towards 0.5772 and never comes close to the heights the harmonic stack itself reaches.', head: ['n', 'Hₙ (harmonic stack)', 'ln n', 'Hₙ − ln n'], rows: [
    ['1', '1.0000', '0', '1.0000'],
    ['2', '1.5000', '0.693147', '0.806853'],
    ['3', '1.8333', '1.098612', '0.734721'],
    ['4', '2.0833', '1.386294', '0.6970'],
    ['5', '2.2833', '1.609438', '0.6739'],
    ['6', '2.4500 = 49/20', '1.791759', '0.6582'],
  ] },
  { kind: 'para', text: 'Look at the last row. The stack reaches $H_6 = 49/20 = 2.45$. The logarithm reaches $\\ln 6 = 1.791759$. The gap between them is about 0.66, and it keeps shrinking. So the promise grows almost exactly like $\\ln n$. A million chores would push the logarithm to about 13.8. Slow indeed.' },
  { kind: 'example', title: 'How many friends may the greedy invite on the six chores?', steps: [
    'Sol. The promise says the greedy invites at most $H_6$ times as many friends as the optimum. Here $H_6 = 49/20 = 2.45$ and the optimum is 2 friends.',
    'Now, multiply the promise by the optimum: $2.45 \\times 2 = 4.9$. A count of friends is a whole number, so the greedy may invite at most 4 friends.',
    'So, the promise is satisfied with room to spare: the greedy invited 2 friends, not 4.',
    'Hence the promise is a ceiling of 4.9 on this instance, while the real answer was 2. A ceiling is not a forecast.',
  ], answer: 'promise 2.45 × 2 = 4.9, so at most 4 friends; the greedy actually invited 2' },
  { kind: 'callout', tone: 'insight', title: 'Why the greedy set-cover proof works', text: 'The proof is a sharing game. Each invited friend costs 1. Spread that cost evenly over the chores the friend covered *for the first time*. Every chore pays a small price exactly once. Then one shows that the chores inside any single set pay, together, at most $H(d)$. Since the optimum\'s sets cover the whole universe, the total paid is at most $H(d)$ times the number of optimum sets. The total paid is also exactly the number of invited friends. That is the whole proof, and $d$ is just the size of the largest set.' },

  { kind: 'heading', text: 'When Promises Vanish' },
  { kind: 'para', text: 'Not every problem is as kind as vertex cover. Some doors are locked unless P equals NP. It is honest to say so out loud. Here are the four facts worth carrying away.' },
  { kind: 'list', marker: 'roman', items: [
    '**TSP without the triangle inequality.** No polynomial-time recipe can promise any constant ratio unless P = NP. The exercises build the proof: give every missing road an enormous price, and a recipe with a constant promise would be forced to avoid them all, which would solve a Hamiltonian-cycle puzzle fast.',
    '**The density greedy for the 0/1 knapsack.** The recipe keeps no constant ratio. A dense feather can block a big box and the loss grows with the bag. The *problem* is not hopeless, as the next heading shows. Only this recipe is.',
    '**Set cover.** The greedy keeps a logarithmic promise, $H(d)$, and no polynomial-time recipe can beat the logarithmic family by a constant factor unless P = NP. The logarithm is believed to be the true frontier here.',
    '**Vertex cover and metric TSP.** Both keep a constant promise of 2. For metric TSP a cleverer recipe, the Christofides tour, lowers the promise to 3/2 by adding a matching to the tree.',
  ] },
  { kind: 'para', text: 'Read the first item again. The triangle inequality is not decoration. It is the single fact that lets a shortcut "only save". Remove it, and shortcuts can cost anything at all. The promise falls apart with it.' },
  { kind: 'callout', tone: 'definition', title: 'Approximation scheme, PTAS and FPTAS', text: 'An **approximation scheme** is an algorithm that takes both an input instance and a value $\\varepsilon > 0$, and is a $(1 + \\varepsilon)$-approximation algorithm for every fixed $\\varepsilon$. The scheme is said to be a **polynomial-time approximation scheme (PTAS)** if, for every fixed $\\varepsilon$, it runs in time polynomial in the input size $n$. It is said to be a **fully polynomial-time approximation scheme (FPTAS)** if its running time is polynomial in both $n$ and $1/\\varepsilon$. In five-year-old words: you tell the baker how close to the perfect cake you want, and the baker promises to get that close. In a plain scheme the baker may take absurdly long for a very tiny crumb of difference. In a fully polynomial scheme, asking for a cake twice as close never costs more than a fixed multiple of extra time.' },
  { kind: 'para', text: 'Here is the good news for the school bag. The 0/1 knapsack admits an FPTAS. For every $\\varepsilon$ you pick, the scheme finds a pack of joy at least $(1 - \\varepsilon)$ times the optimum, in time polynomial in the number of boxes and in $1/\\varepsilon$.' },
  { kind: 'para', text: 'Try $\\varepsilon = 0.1$ on our bag. The promise is at least $0.9 \\times 20 = 18$ joy. The density greedy happened to reach 18 too. The difference is the word *happened*. The greedy reached 18 by luck on this bag. The scheme reaches 18 or better on every bag, and gets closer whenever you ask it to.' },
  { kind: 'list', items: [
    'A constant-ratio recipe is like a bus ticket: one price, one promised speed, every day of the week.',
    'A logarithmic promise is like a ticket that costs a little more in bigger cities, but only a little: twice the chores add under one to the promise.',
    'An approximation scheme is a dial: you choose how close to get, and pay in running time.',
    'A greedy with no promise is a lift from a stranger. It may be fine. You have no way to know.',
  ] },

  { kind: 'heading', text: 'The Honest Close: What a Promise Is and Is Not' },
  { kind: 'callout', tone: 'insight', title: 'Approximation ratios are promises about NEARNESS', text: 'An approximation ratio says one thing and one thing only: the answer is never further than $\\rho$ from the optimum. It does not say the answer will be far. It does not say how fast the recipe runs in practice, though every recipe here is polynomial. It does not say the recipe is the best known. It is a certificate of nearness, nothing more and nothing less. Hold it up, and the NP-hard wall stops looking like a wall.' },
  { kind: 'para', text: 'And now the biggest honesty of all. NP-hard problems get solved every single day. The travelling-salesperson problem is NP-hard, yet the exact solver Concorde has obtained optimal tours for at least 106 of the 110 benchmark instances of the standard library TSPLIB, the largest with 85,900 cities. Simple local-improvement rules such as 2-opt and 3-opt polish tours cheaply, and 3-optimal tours usually land within a few percent of the optimum.' },
  { kind: 'para', text: 'How can that be, when the last lesson said nobody knows a fast exact recipe? Because "nobody knows a fast recipe for every input" is not "every input is hard". Typical inputs are far kinder than worst cases. Engineers use heuristics on the typical inputs and sleep well. Approximation algorithms are the part of the picture that carries a *proof*. When the heuristics fail, the proofs still hold.' },
  { kind: 'callout', tone: 'historical', title: 'The double-tree idea and its family tree', text: 'The double-tree tour was analysed in 1977 by Rosenkrantz, Stearns and Lewis, who showed that walking a minimum spanning tree twice keeps the promise of 2 under the triangle inequality. A year earlier, in 1976, Nicos Christofides had improved the promise to 3/2 by pairing the tree\'s odd-degree vertices with a matching. In 1998 and 1999, Sanjeev Arora and Joseph Mitchell independently discovered approximation schemes for the Euclidean TSP, so houses on a flat map can be approached as closely as patience allows. Long before all of this, in 1954, Dantzig, Fulkerson and Johnson solved a 42-city instance with linear programming.' },
  { kind: 'callout', tone: 'exam', title: 'Exam corner: GATE-style questions on approximation', text: 'GATE-style papers like three questions from this lesson. What is the approximation ratio of the vertex-cover matching recipe? It is 2. What is the ratio of the double-tree TSP recipe under the triangle inequality? Also 2. What family bounds greedy set cover? The harmonic numbers, which grow like $\\ln n$. A numerical item may hand you a small graph and ask for the matching, the cover and the ratio, exactly as the five-ring example did, or ask which promise survives without the triangle inequality. These are GATE-style skills drawn from the syllabus; none of the items in this lesson is a real past-paper question.' },
  { kind: 'para', text: 'Before the quiz, say the lesson in one breath. When the perfect answer costs too much, build a sizing stick you can compute, compare your answer to the stick, and the promise follows. Then check your grip with five questions.' },
  { kind: 'quiz', title: 'Checkpoint quiz', items: [
    { q: 'On the five-ring C5 the cover-by-matching recipe grabs a matching of 2 edges. How many pins does it keep, and how does that compare with the optimum of 3?',
      options: [
        'It keeps 4 pins (two per grabbed rope), so the ratio is 4/3, under the promise of 2.',
        'It keeps 2 pins, one per grabbed rope, so the ratio is 2/3.',
        'It keeps 3 pins because the recipe always finds the optimum.',
        'It keeps 5 pins because every pin must join the cover.',
        'It keeps 6 pins because each rope needs two new pins.',
      ], answer: 0, explain: 'The recipe keeps both endpoints of every grabbed rope, so a matching of 2 edges gives 2 × 2 = 4 pins. The optimum is 3, so the ratio is 4/3, which is under the promise of 2. Option 1 forgets that both pins are kept and also gives a ratio below 1, which is impossible. Option 2 confuses the recipe with the optimum. Options 3 and 4 over-count the pins, since pin 4 is never needed and ropes share pins.' },
    { q: 'The square TSP witness has MST weight 12 and an optimal tour of 16. What is the length of the doubled walk, and how does it compare with the optimum?',
      options: [
        '16, equal to the optimal tour, because the walk never revisits a house',
        '12, equal to the tree, because the walk uses each edge once',
        '32, twice the optimal tour, so the recipe fails its promise',
        '24, which is 1.5 times the optimal tour and so under the promise of 2',
        '48, four times the tree, because each edge is walked four times',
      ], answer: 3, explain: 'Doubling every tree edge makes the walk cost exactly 2 × 12 = 24. Compared with the optimal tour of 16, that is 24 / 16 = 1.5, under the promised ceiling of 2. Option 0 describes the shortcut tour, not the raw walk. Option 1 counts each tree edge once instead of twice. Option 2 doubles the optimum instead of the tree and wrongly calls the recipe a failure. Option 4 invents four traversals per edge.' },
    { q: 'Greedy set cover runs on the universe {1,2,3,4,5,6} with the sets {1,2,3,4}, {3,4,5,6}, {5,6} and {1,2}. Which cover does it return?',
      options: [
        '[{1,2,3,4},{5,6},{1,2}] = 3 sets',
        '[{1,2,3,4},{3,4,5,6}] = 2 sets',
        '[{5,6},{1,2}] = 2 sets',
        '[{3,4,5,6},{5,6}] = 2 sets',
        'all four sets, because every friend must be invited',
      ], answer: 1, explain: 'In round one, {1,2,3,4} and {3,4,5,6} each add 4 uncovered chores, and the first in the list is taken. In round two, {3,4,5,6} and {5,6} each add the last 2 chores, 5 and 6, and again the first is taken. The result is [{1,2,3,4},{3,4,5,6}] = 2 sets. Option 0 invites a redundant third friend. Options 2 and 3 start with sets that add only 2 chores, so the greedy would never pick them first. Option 4 ignores that greedy stops as soon as every chore is covered.' },
    { q: 'Which statement about an approximation ratio ρ is correct?',
      options: [
        'A ratio of 1 means the recipe is exactly optimal on every input; a larger ρ is a weaker promise.',
        'A ratio of 2 means the answer is always exactly twice the optimum.',
        'For a minimisation problem the ratio can be smaller than 1.',
        'A recipe with a constant ratio promise cannot run in polynomial time.',
        'To certify the ratio, the recipe must first compute the optimum.',
      ], answer: 0, explain: 'The ratio is a worst-case ceiling. A ratio of 1 means the answer is never worse than optimal, which means it is always optimal, while a larger ρ permits a larger gap. Option 1 mistakes a ceiling for an equality: the answer may be far better than the ratio allows. Option 2 is impossible, because no answer beats the optimum, so the ratio is never below 1. Option 3 contradicts every recipe in this lesson, all of which run in polynomial time. Option 4 misses the whole point of the sizing-stick proofs, which never compute the optimum.' },
    { q: 'The density greedy on the bag of capacity 10 with boxes A (5,10), B (4,8), C (6,12) and D (3,3) returns joy 18. Which statement is true?',
      options: [
        'It is optimal, because no pack can exceed 18.',
        'It carries a 2-approximation guarantee for the 0/1 knapsack.',
        'It packed box C instead of box B.',
        'Its ratio 18/20 = 0.9 on this bag is a guarantee that holds for every bag.',
        'The 0/1 optimum is 20 (boxes B and C), and the density greedy has no constant-ratio promise.',
      ], answer: 4, explain: 'Boxes B and C fill the bag exactly, since 4 + 6 = 10, and earn 8 + 12 = 20, so the greedy total of 18 is nine tenths of the optimum on this bag. On other bags, such as a feather of density 2.0 blocking a full box of density 1.0, the same greedy loses almost everything, so it carries no constant promise. Option 0 misses the pack B with C. Option 1 invents a guarantee the recipe does not have. Option 2 contradicts the density order, which places B before C. Option 3 turns one lucky instance into a universal claim.' },
  ] },
  { kind: 'heading', text: 'Formula Cards' },
  { kind: 'para', text: 'Six cards to recall cold. Each one is a promise you can carry into an examination without its proof, as long as you remember which stick the proof used.' },
  { kind: 'formula', name: 'Approximation ratio (smaller is better)', latex: 'C \\le \\rho \\cdot C_{\\mathrm{opt}}', note: 'A ρ-approximation for a minimisation problem never costs more than ρ times the optimum. ρ = 1 means perfect.' },
  { kind: 'formula', name: 'Approximation ratio (bigger is better)', latex: 'C \\ge C_{\\mathrm{opt}} / \\rho', note: 'The same promise read from below: the answer earns at least the optimum divided by ρ. Our greedy earned 18 against an optimum of 20.' },
  { kind: 'formula', name: 'Vertex cover by matching', latex: '|C| = 2\\,|M| \\le 2\\,|C_{\\mathrm{opt}}|', note: 'The maximal matching M is the sizing stick. On the five-ring: 4 = 2 × 2 ≤ 2 × 3, so the ratio is 4/3 under the promise of 2.' },
  { kind: 'formula', name: 'Double-tree TSP (needs the triangle inequality)', latex: '\\mathrm{cost}(\\text{tour}) \\le 2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}', note: 'The minimum spanning tree T is the sizing stick. On the square: 16 ≤ 24 = 2 × 12 ≤ 2 × 16 = 32, and the raw walk scored 1.5.' },
  { kind: 'formula', name: 'Greedy set cover', latex: '|C_{\\text{greedy}}| \\le H(d) \\cdot |C_{\\mathrm{opt}}| \\le H(|X|) \\cdot |C_{\\mathrm{opt}}|', note: 'd is the size of the largest set, never more than the size of the universe. On 6 chores the promise is at most H₆ = 49/20 = 2.45.' },
  { kind: 'formula', name: 'Harmonic number', latex: 'H_n = 1 + \\tfrac{1}{2} + \\cdots + \\tfrac{1}{n} \\approx \\ln n + 0.5772', note: 'The harmonic stack grows like a logarithm. ln 6 = 1.791759 already sits close under H₆ = 2.45.' },
]
}

let blocks06c: Block[]
{ // seat 06 part c (CS RUN 79 swarm)

/* ================================================================== */
/* 9.6 APPROXIMATION: COPING WITH NP — CS RUN 79, seat alg06, part C.     */
/* The exercises block: L1 / L2 / L3 with 4 + 4 + 4 questions, every       */
/* solution a Sol. / Now, / So, / Hence staircase of full sentences with  */
/* a terminal Hence line and no step numbers. Every number re-derives     */
/* from the pinned registers (C5: matching 2, cover 4, optimum 3; square:  */
/* MST 12, walk 24, tour 16; set cover picks 2 sets; H_6 = 49/20 = 2.45;  */
/* ln 6 = 1.791759; knapsack densities [2.0,2.0,2.0,1.0], optimum 20) or   */
/* from the two exercise-only witnesses checked by hand: the feather bag   */
/* (greedy 2, optimum 10) and the big-M construction (M = ρn + 1).         */
/* Three solution figures: the matching-to-cover construction, the         */
/* double-tree walk, and the two knapsack fills.                           */
/* ================================================================== */

/* A small pill whose width grows with its label (never a fixed box). */
function pill06c(x: number, y: number, label: string, fill: string, ink: string): string {
  const w = Math.round(label.length * 6.3 + 18)
  return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="10.5" fill="${fill}"/><text x="${x + w / 2}" y="${y + 14.5}" font-size="11" font-weight="700" text-anchor="middle" fill="${ink}">${label}</text>`
}

/* Five points of a regular pentagon, first point at the top. */
function ringPoints(cx: number, cy: number, r: number): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = []
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) })
  }
  return pts
}

/* Solution figure — the matching-to-cover construction on the five-ring,    */
/* in three snapshots: grab (0,1), grab (2,3), done with the optimum marked. */
function matchingToCoverSvg(): string {
  const W = 640, H = 230
  const r = 38
  const cx = [105, 320, 535]
  const cy = 122
  const edges: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]
  const panels = [
    { title: 'grab rope (0,1): keep pins 0 and 1', dropped: new Set([1, 4]), cover: [true, true, false, false, false], optimum: false },
    { title: 'grab rope (2,3): keep pins 2 and 3', dropped: new Set([1, 2, 4]), cover: [true, true, true, true, false], optimum: false },
    { title: 'done: cover {0,1,2,3}; optimum {0,2,4}', dropped: new Set([1, 2, 4]), cover: [true, true, true, true, false], optimum: true },
  ]
  const optimum = [true, false, true, false, true]
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  panels.forEach((p, k) => {
    const P = ringPoints(cx[k], cy, r)
    out += `<text x="${cx[k]}" y="24" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${p.title}</text>`
    edges.forEach(([u, v], i) => {
      const grabbed = i === 0 || i === 2
      if (grabbed && (i === 0 || k >= 1)) {
        out += `<line x1="${P[u].x.toFixed(1)}" y1="${P[u].y.toFixed(1)}" x2="${P[v].x.toFixed(1)}" y2="${P[v].y.toFixed(1)}" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>`
      } else if (p.dropped.has(i)) {
        out += `<line x1="${P[u].x.toFixed(1)}" y1="${P[u].y.toFixed(1)}" x2="${P[v].x.toFixed(1)}" y2="${P[v].y.toFixed(1)}" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>`
      } else {
        out += `<line x1="${P[u].x.toFixed(1)}" y1="${P[u].y.toFixed(1)}" x2="${P[v].x.toFixed(1)}" y2="${P[v].y.toFixed(1)}" stroke="#94a3b8" stroke-width="2"/>`
      }
    })
    P.forEach((pt, i) => {
      const kept = p.cover[i]
      out += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="12" fill="${kept ? '#059669' : '#ffffff'}" stroke="${kept ? '#047857' : '#334155'}" stroke-width="2"/>`
      out += `<text x="${pt.x.toFixed(1)}" y="${(pt.y + 4.5).toFixed(1)}" font-size="12" font-weight="700" text-anchor="middle" fill="${kept ? '#ffffff' : '#334155'}">${i}</text>`
      if (p.optimum && optimum[i]) {
        out += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="18" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4 3"/>`
      }
    })
    if (k === 0) out += `<text x="${cx[k]}" y="${cy + r + 26}" font-size="10.5" text-anchor="middle" fill="#64748b">ropes (1,2) and (4,0) drop</text>`
    if (k === 1) out += `<text x="${cx[k]}" y="${cy + r + 26}" font-size="10.5" text-anchor="middle" fill="#64748b">rope (3,4) drops; nothing is left</text>`
    if (k === 2) out += `<text x="${cx[k]}" y="${cy + r + 26}" font-size="10.5" text-anchor="middle" fill="#64748b">violet rings: the optimum {0,2,4}</text>`
  })
  out += `<line x1="20" y1="206" x2="52" y2="206" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/><text x="60" y="210" font-size="10.5" fill="#334155">grabbed rope (matching)</text>`
  out += `<circle cx="212" cy="206" r="7" fill="#059669"/><text x="224" y="210" font-size="10.5" fill="#334155">pin kept by the recipe</text>`
  out += pill06c(390, 196, 'matching 2', '#dbeafe', '#1e293b')
  out += pill06c(486, 196, 'cover 4', '#dcfce7', '#047857')
  out += pill06c(566, 196, 'optimum 3', '#e2e8f0', '#1e293b')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three snapshots of the five-ring. First: the rope between pins 0 and 1 is grabbed and both pins turn green. Second: the rope between pins 2 and 3 is grabbed and pins 2 and 3 turn green, so the cover has four pins. Third: the same cover, with violet rings marking the pins 0, 2 and 4 of the optimal cover of size 3.">${out}</svg>`
}

/* Solution figure — the double-tree walk on the square: each tree edge is    */
/* walked out (blue) and back (violet), then the shortcut skips the revisits. */
function doubleTreeWalkSvg(): string {
  const W = 640, H = 240
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  out += `<defs>`
  out += `<marker id="a06c-blue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#2563eb"/></marker>`
  out += `<marker id="a06c-violet" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#7c3aed"/></marker>`
  out += `<marker id="a06c-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#059669"/></marker>`
  out += `</defs>`
  const panels = [
    { title: 'The doubled walk: A → B → C → D → C → B → A = 24', sub: 'each tree edge twice: blue out, violet back', kind: 'walk' },
    { title: 'The shortcut tour: A → B → C → D → A = 16', sub: 'skip the revisits; straight home costs 4, not 12', kind: 'tour' },
  ]
  panels.forEach((p, i) => {
    const x0 = 120 + i * 300
    const L = x0 + 40, R = x0 + 150, T = 74, B = 184
    out += `<text x="${x0 + 95}" y="22" font-size="11.5" font-weight="700" text-anchor="middle" fill="#1e293b">${p.title}</text>`
    out += `<text x="${x0 + 95}" y="40" font-size="10.5" text-anchor="middle" fill="#64748b">${p.sub}</text>`
    if (p.kind === 'walk') {
      out += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>`
      out += `<line x1="${L}" y1="${B - 3}" x2="${R}" y2="${B - 3}" stroke="#2563eb" stroke-width="2.5"/>`
      out += `<line x1="${R + 3}" y1="${B}" x2="${R + 3}" y2="${T}" stroke="#2563eb" stroke-width="2.5"/>`
      out += `<line x1="${R}" y1="${T - 3}" x2="${L + 10}" y2="${T - 3}" stroke="#2563eb" stroke-width="2.5" marker-end="url(#a06c-blue)"/>`
      out += `<line x1="${L}" y1="${T + 3}" x2="${R}" y2="${T + 3}" stroke="#7c3aed" stroke-width="2.5"/>`
      out += `<line x1="${R - 3}" y1="${T}" x2="${R - 3}" y2="${B}" stroke="#7c3aed" stroke-width="2.5"/>`
      out += `<line x1="${R}" y1="${B + 3}" x2="${L + 10}" y2="${B + 3}" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#a06c-violet)"/>`
      // revisit markers: hollow at C and B, solid at D and A
      out += `<circle cx="${R}" cy="${T}" r="6" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><text x="${R + 14}" y="${T - 4}" font-size="10.5" fill="#7c3aed">C again</text>`
      out += `<circle cx="${R}" cy="${B}" r="6" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><text x="${R + 14}" y="${B + 4}" font-size="10.5" fill="#7c3aed">B again</text>`
      out += `<circle cx="${L}" cy="${T}" r="6" fill="#1e293b"/><text x="${L - 12}" y="${T - 6}" font-size="10.5" text-anchor="end" fill="#334155">D, first visit</text>`
      out += `<circle cx="${L}" cy="${B}" r="6" fill="#1e293b"/><text x="${L - 12}" y="${B + 4}" font-size="10.5" text-anchor="end" fill="#334155">A, start and end</text>`
    } else {
      out += `<line x1="${L}" y1="${B}" x2="${R - 14}" y2="${B}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<line x1="${R}" y1="${B}" x2="${R}" y2="${T + 14}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<line x1="${R}" y1="${T}" x2="${L + 14}" y2="${T}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<line x1="${L}" y1="${T}" x2="${L}" y2="${B - 14}" stroke="#059669" stroke-width="4" stroke-linecap="round" marker-end="url(#a06c-green)"/>`
      out += `<text x="${L + 12}" y="${(T + B) / 2 + 4}" font-size="10.5" font-weight="700" fill="#047857">4</text>`
      const corners: [number, number, string][] = [[L, B, 'A'], [R, B, 'B'], [R, T, 'C'], [L, T, 'D']]
      corners.forEach(([x, y, n]) => {
        out += `<circle cx="${x}" cy="${y}" r="6" fill="#1e293b"/>`
        const lx = x === L ? x - 14 : x + 14
        const ly = y === B ? y + 20 : y - 10
        out += `<text x="${lx}" y="${ly}" font-size="10.5" font-weight="700" text-anchor="${x === L ? 'end' : 'start'}" fill="#334155">${n}</text>`
      })
    }
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two panels of the square. Left: the doubled walk goes blue from A to B to C to D and violet back through C and B to A, each tree edge twice, for a length of 24; hollow dots mark C and B revisited. Right: the shortcut tour visits A, B, C and D once and returns straight home along the fourth side for a length of 16.">${out}</svg>`
}

/* Solution figure — the two knapsack fills: the density greedy's 18 against  */
/* the optimal 20, each as a ten-unit strip of weight.                         */
function knapsackFillSvg(): string {
  const W = 560, H = 160
  let out = `<rect width="${W}" height="${H}" fill="#ffffff"/>`
  const strip = (y: number, cells: { n: string; c: string; empty?: boolean }[], title: string, total: string, ink: string) => {
    let s = `<text x="20" y="${y - 6}" font-size="11" font-weight="700" fill="#1e293b">${title}</text>`
    cells.forEach((c, k) => {
      const x = 20 + k * 24
      s += `<rect x="${x}" y="${y}" width="22" height="22" rx="3" fill="${c.c}" stroke="${c.empty ? '#94a3b8' : 'none'}" stroke-width="1" stroke-dasharray="${c.empty ? '3 2' : '0'}"/>`
      if (!c.empty) s += `<text x="${x + 11}" y="${y + 15}" font-size="11" font-weight="700" text-anchor="middle" fill="#ffffff">${c.n}</text>`
    })
    s += `<text x="290" y="${y + 15}" font-size="11" font-weight="700" fill="${ink}">${total}</text>`
    return s
  }
  const greedy: { n: string; c: string; empty?: boolean }[] = []
  for (let k = 0; k < 5; k++) greedy.push({ n: 'A', c: '#2563eb' })
  for (let k = 0; k < 4; k++) greedy.push({ n: 'B', c: '#059669' })
  greedy.push({ n: '', c: '#e2e8f0', empty: true })
  const best: { n: string; c: string; empty?: boolean }[] = []
  for (let k = 0; k < 4; k++) best.push({ n: 'B', c: '#059669' })
  for (let k = 0; k < 6; k++) best.push({ n: 'C', c: '#7c3aed' })
  out += strip(50, greedy, 'density greedy: A then B, one unit spare', 'weight 9, joy 18', '#2563eb')
  out += `<text x="290" y="${50 + 34}" font-size="10.5" fill="#dc2626">C (6) and D (3) do not fit</text>`
  out += strip(108, best, '0/1 optimum: B together with C', 'weight 10, joy 20', '#047857')
  out += `<text x="20" y="148" font-size="10.5" fill="#64748b">each square is one unit of bag capacity; the bag holds ten</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two strips of ten unit squares. The density greedy fills five squares with box A and four with box B, leaving one empty square: weight 9 and joy 18, because boxes C and D do not fit. The optimal pack fills four squares with box B and six with box C: weight 10 and joy 20.">${out}</svg>`
}

blocks06c = [
  { kind: 'exercises', title: 'Exercises: Approximation', sets: [
    { level: 'L1', questions: [
      { q: 'Run the cover-by-matching recipe on the five-ring C5 with ropes (0,1), (1,2), (2,3), (3,4), (4,0), grabbing the first rope still standing each time. Give the matching, the cover, the optimum and the ratio.',
        solution: [
          'Sol. Grab the first rope still standing, (0,1): pins 0 and 1 join the cover, and ropes (1,2) and (4,0) drop because they touch those pins.',
          'Now, the next rope still standing is (2,3): pins 2 and 3 join, and rope (3,4) drops. No rope remains, so the matching has 2 edges and the cover is {0,1,2,3} with 4 pins.',
          'So, find the optimum by hand: pins {0, 2, 4} touch all five ropes, while two pins can touch at most four ropes, so the optimum is 3.',
          'Hence the ratio is $4 / 3$, under the promise of 2: matching 2, cover 4, optimum 3, ratio 4/3 < 2.',
        ], answer: 'matching 2, cover 4, optimum 3, ratio 4/3 < 2', figures: [
          { caption: 'The matching-to-cover construction on the five-ring: each grabbed rope (blue) hands its two pins to the cover (green); the violet rings mark the optimal cover {0,2,4} of size 3.', svg: matchingToCoverSvg() },
        ] },
      { q: 'Run the cover-by-matching recipe on the triangle with ropes (0,1), (1,2), (2,0). Give the matching size, the cover and the optimum. Is the ratio within the promise?',
        solution: [
          'Sol. Grab rope (0,1): pins 0 and 1 join the cover, and both other ropes drop, because (1,2) touches pin 1 and (2,0) touches pin 0.',
          'Now, the matching has 1 edge and the cover {0,1} has 2 pins.',
          'So, check the optimum: no single pin touches all three ropes, so the perfect cover needs 2 pins, and 2 is enough.',
          'Hence cover 2 = optimum 2 and the ratio is 1, which is under the promise of 2: on the triangle the recipe is exactly optimal.',
        ], answer: 'matching 1, cover 2 = optimum 2, ratio 1, within the promise' },
      { q: 'The square witness has houses at (0,0), (4,0), (4,4), (0,4) and a minimum spanning tree of weight 12. Compute the doubled walk, the shortcut tour and the general ceiling $2 \\times \\mathrm{OPT}$. Which number does the recipe actually return?',
        solution: [
          'Sol. The doubled walk uses each of the three tree edges exactly twice, so it costs $2 \\times 12 = 24$.',
          'Now, list the houses in first-visit order, A, B, C, D, and walk home along the fourth side: the shortcut tour costs $4 + 4 + 4 + 4 = 16$.',
          'So, the optimal tour is 16, because every tour has four edges of length at least 4, and the promised ceiling is $2 \\times 16 = 32$.',
          'Hence the recipe returns the tour of 16, which equals the optimum; the raw walk of 24 already sat under the ceiling, at $24 / 16 = 1.5$ times the optimum.',
        ], answer: 'doubled walk 24, shortcut tour 16 (the returned tour), ceiling 32', figures: [
          { caption: 'The double-tree walk: blue out along A, B, C, D and violet back through C and B to A, so each tree edge is walked twice for 24. The shortcut tour skips the hollow revisits and returns straight home for 16.', svg: doubleTreeWalkSvg() },
        ] },
      { q: 'Run greedy set cover on the universe {1,2,3,4,5,6} with the sets {1,2,3,4}, {3,4,5,6}, {5,6} and {1,2}. Which set is chosen first, which second, and how many sets are in the final cover?',
        solution: [
          'Sol. In round one the four sets would add 4, 4, 2 and 2 uncovered chores, so the first set in the list, {1,2,3,4}, is chosen and chores 5 and 6 remain.',
          'Now, in round two the sets would add 0, 2, 2 and 0, so the first to reach 2, {3,4,5,6}, is chosen and every chore is covered.',
          'So, the cover is [{1,2,3,4},{3,4,5,6}] with 2 sets.',
          'Hence greedy stops after two choices, and since no single set covers all six chores, 2 is also the optimum.',
        ], answer: 'first {1,2,3,4}, second {3,4,5,6}; the cover has 2 sets, equal to the optimum' },
    ] },
    { level: 'L2', questions: [
      { q: 'A bag holds 10 units. Boxes: A weighs 5 and brings joy 10, B weighs 4 and brings 8, C weighs 6 and brings 12, D weighs 3 and brings 3. Compute the four densities, run the density greedy, and find the 0/1 optimum.',
        solution: [
          'Sol. The densities are joy divided by weight: A $10 / 5 = 2.0$, B $8 / 4 = 2.0$, C $12 / 6 = 2.0$ and D $3 / 3 = 1.0$.',
          'Now, pack in density order: A uses 5 units for joy 10, then B uses 4 more for joy 18 and weight 9. C needs 6 units and D needs 3, and only 1 unit remains, so neither fits.',
          'So, check packs by hand: B with C weighs $4 + 6 = 10$ and earns $8 + 12 = 20$, and no other legal pack reaches 20, so the 0/1 optimum is 20.',
          'Hence the density greedy earns 18 while the optimum is 20: nine tenths on this bag, with no promise in general.',
        ], answer: 'densities [2.0, 2.0, 2.0, 1.0]; density greedy 18; 0/1 optimum 20', figures: [
          { caption: 'The two fills of the ten-unit bag: the density greedy packs A then B for joy 18 and leaves one unit unused; the optimal pack fills the bag with B and C for joy 20.', svg: knapsackFillSvg() },
        ] },
      { q: 'A bag holds 10 units. A feather weighs 1 and brings joy 2; a big box weighs 10 and brings joy 10. What does the density greedy earn, what is the optimum, and what happens to the ratio if the bag and the box both grow to weight $W$?',
        solution: [
          'Sol. The feather has density $2 / 1 = 2.0$ and the box has density $10 / 10 = 1.0$, so the greedy packs the feather first and earns 2.',
          'Now, the box needs 10 units and only 9 remain, so it stays out. The optimum takes the box alone and earns 10.',
          'So, the ratio of optimum to greedy is $10 / 2 = 5$: the greedy earned one fifth of what was possible.',
          'Hence if the bag and the box both have weight $W$, the greedy still earns 2 while the optimum is $W$, so the ratio $W / 2$ grows without limit and no constant promise exists.',
        ], answer: 'greedy 2, optimum 10, ratio 5; in general the ratio is W/2, which is unbounded' },
      { q: 'The harmonic bound for greedy set cover on a universe of 6 elements is $H_6$. Compute $H_6$ as a fraction and as a decimal, compute $\\ln 6$, and state the largest number of sets the greedy may pick when the optimum uses 2 sets.',
        solution: [
          'Sol. Add the six blocks: $H_6 = 1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6 = 49/20 = 2.45$.',
          'Now, the natural logarithm is $\\ln 6 = 1.791759$, which sits under $H_6$, just as the approximation $H_6 \\approx \\ln 6 + 0.5772$ predicts.',
          'So, multiply the promise by the optimum: $2.45 \\times 2 = 4.9$, and a count of sets is a whole number.',
          'Hence the greedy may pick at most 4 sets on such an instance, while on our six chores it picked only 2.',
        ], answer: 'H₆ = 49/20 = 2.45, ln 6 = 1.791759; at most 4 sets when the optimum is 2' },
      { q: 'On some graph the cover-by-matching recipe grabs a maximal matching of 3 edges. How many vertices does its cover have? If the true optimum has 4 vertices, what is the ratio, and is it within the promise?',
        solution: [
          'Sol. Every grabbed edge contributes its two endpoints, so the cover has $2 \\times 3 = 6$ vertices.',
          'Now, the matching is the sizing stick: every vertex cover needs at least 3 vertices, and this graph\'s optimum has 4, which respects the stick.',
          'So, the ratio of the recipe to the optimum is $6 / 4 = 3 / 2$.',
          'Hence the ratio 1.5 is under the promise of 2, and the recipe kept 2 more vertices than necessary.',
        ], answer: 'cover 6 vertices; ratio 6/4 = 1.5, within the promise of 2' },
    ] },
    { level: 'L3', questions: [
      { q: 'Prove that the cover-by-matching recipe is a 2-approximation: show that the grabbed edges form a matching, that the returned cover has twice as many vertices as the matching has edges, and that every vertex cover has at least one vertex per grabbed edge.',
        solution: [
          'Sol. When an edge $(u, v)$ is grabbed, every edge touching $u$ or $v$ is deleted at once, so no later grab can use $u$ or $v$; hence the grabbed edges share no endpoint and form a matching $M$.',
          'Now, each grabbed edge adds exactly its two endpoints to $C$, and no vertex is added twice, so $|C| = 2\\,|M|$.',
          'So, take any vertex cover, in particular an optimal one: each grabbed edge must be covered, so the cover contains at least one endpoint of every edge of $M$, and because those edges are disjoint the chosen endpoints are all different.',
          'Hence the optimum has at least $|M|$ vertices, and $|C| = 2\\,|M| \\le 2 \\times \\mathrm{OPT}$, so the recipe is a 2-approximation.',
        ], answer: '|C| = 2|M| and the optimum has at least |M| vertices, hence |C| is at most twice the optimum: a 2-approximation' },
      { q: 'Prove that the double-tree tour is a 2-approximation for TSP whenever the costs satisfy the triangle inequality.',
        solution: [
          'Sol. Delete any one edge from an optimal tour; what remains is a spanning tree, so it costs at least as much as a minimum spanning tree, and $c(T) \\le \\mathrm{OPT}$.',
          'Now, the doubled walk traverses each tree edge exactly twice, so it costs $2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}$.',
          'So, the shortcut tour replaces each detour through an already-visited vertex by a direct edge, and the triangle inequality says the direct edge costs no more than the detour; hence the tour costs at most the walk.',
          'Hence tour $\\le$ walk $= 2 \\cdot c(T) \\le 2 \\cdot \\mathrm{OPT}$, and the recipe runs in polynomial time, so it is a 2-approximation.',
        ], answer: 'tour is at most 2 times the tree weight, which is at most 2 times the optimum: a 2-approximation' },
      { q: 'Show that if TSP without the triangle inequality had a polynomial-time $\\rho$-approximation for some constant $\\rho$, then P = NP. Use this construction: give every edge of a graph $G$ with $n$ vertices the cost 1, and every pair that is not an edge the cost $M = \\rho n + 1$.',
        solution: [
          'Sol. Suppose a fast recipe promised the constant ratio $\\rho$. Build the complete graph on the vertices of $G$ with cost 1 on every edge of $G$ and cost $M = \\rho n + 1$ on every pair that is not an edge.',
          'Now, if $G$ has a Hamiltonian cycle, that cycle is a tour of cost $n$, so the optimum is $n$ and the recipe returns a tour of cost at most $\\rho \\times n$.',
          'So, a tour that uses even one non-edge costs at least $M + (n - 1) = \\rho n + n$, which is more than $\\rho \\times n$; therefore the returned tour uses only edges of $G$ and is a Hamiltonian cycle of $G$.',
          'Hence the returned tour costs at most $\\rho n$ exactly when $G$ has a Hamiltonian cycle, so the recipe would decide that NP-complete question in polynomial time, and P = NP.',
        ], answer: 'a tour within the ratio can only use edges of G, so the recipe would decide Hamiltonian cycle fast; no constant ratio exists unless P = NP' },
      { q: 'On the bag of capacity 10 with boxes A (5,10), B (4,8), C (6,12), D (3,3), show that the fractional optimum, where boxes may be cut, is 20, the same as the 0/1 optimum, while the density greedy earns 18. Explain why this does not contradict the feather-and-box failure.',
        solution: [
          'Sol. In the fractional bag, take all of A and all of B for weight 9 and joy 18, then cut 1 unit from the densest remaining box C, whose density is 2.0, for 2 more joy: the fractional total is 20.',
          'Now, a fractional pack can never earn less than any whole-box pack, and the whole-box pack B with C already earns 20, so the fractional optimum is exactly 20.',
          'So, the density greedy, forced to keep boxes whole, stops at 18 and cannot take the 1-unit slice of C that would complete the fractional pack.',
          'Hence the 18 is nine tenths of the optimum on this bag by luck: in the feather-and-box bag the same rule earns 2 against an optimum of 10, so one good instance does not make a promise.',
        ], answer: 'fractional optimum 20 = 0/1 optimum 20; the whole-box greedy earns 18 here, which is luck rather than a guarantee' },
    ] },
  ] },
]
