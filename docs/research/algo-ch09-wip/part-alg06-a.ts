import type { Block } from '../../../src/data/library/types'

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

export const blocks06a: Block[] = [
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
