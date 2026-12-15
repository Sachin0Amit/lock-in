import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm606 weighted-world hues per the master plan;   */
/* consts named dm606c / f606 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm606c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f606 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm606 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm606Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm606c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f606}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm606Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm606c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f606}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm606c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm606Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm606c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm606Dot = (x: number, y: number, color = dm606c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm606Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm606Badge = (
  x: number, y: number, s: string,
  fill = dm606c.panel, stroke = dm606c.teal, color = dm606c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm606Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm606Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm606Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm606c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm606Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm606Smooth = (
  pts: Array<[number, number]>, color = dm606c.green, w = 2.6, dash = '',
): string => {
  if (pts.length < 2) return ''
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** weight badge: a small white pill carrying one edge price */
const dm606Wt = (x: number, y: number, s: string, color = dm606c.tealInk): string => {
  const w = Math.max(20, s.length * 7.4 + 9)
  return dm606Rect(x - w / 2, y - 11, w, 22, 6, dm606c.white, 1, dm606c.tealInk, 1.4) +
    dm606Txt(x, y + 4, s, 10.5, color, 'middle', '700')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm606Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** the shared road-network layout — S, A, B, C, D, T with the nine pinned prices */
const dm606Net = (): Record<string, [number, number]> => ({
  S: [95, 245], A: [255, 120], B: [445, 190], C: [215, 370], D: [610, 370], T: [610, 140],
})

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the pinned road network drawn: six towns S..T,     */
/* nine weighted roads, every price badged — the register the whole    */
/* lesson audits                                                      */
/* ------------------------------------------------------------------ */
const dm606F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE PINNED ROAD NETWORK — SIX TOWNS, NINE WEIGHTED ROADS', 12.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(26, 38, 708, 356, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(380, 58, 'THE REGISTER — EVERY EDGE CARRIES ITS PRICE', 10, dm606c.tealInk, 'middle', '700'))
  const pos = dm606Net()
  const roads: Array<[string, string]> = [
    ['S', 'A'], ['S', 'B'], ['S', 'C'], ['A', 'B'], ['C', 'B'],
    ['C', 'D'], ['B', 'T'], ['D', 'T'], ['A', 'T'],
  ]
  for (const [u, v] of roads) {
    parts.push(dm606Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm606c.green, 3))
  }
  const wtAt: Array<[number, number, string]> = [
    [188, 214, '7'], [268, 235, '14'], [133, 310, '2'], [350, 143, '3'],
    [320, 276, '100'], [412, 355, '20'], [527, 152, '5'], [648, 255, '4'], [430, 118, '100'],
  ]
  for (const [x, y, s] of wtAt) parts.push(dm606Wt(x, y, s))
  for (const name of ['A', 'B', 'C', 'D']) {
    const [x, y] = pos[name]
    parts.push(dm606Rect(x - 17, y - 16, 34, 32, 9, dm606c.white, 1, dm606c.tealInk, 2.2))
    parts.push(dm606Txt(x, y + 6, name, 15, dm606c.ink, 'middle', '700'))
  }
  const [sx, sy] = pos['S'], [tx, ty] = pos['T']
  parts.push(dm606Rect(sx - 18, sy - 16, 36, 32, 9, dm606c.panel2, 1, dm606c.orange, 2.4))
  parts.push(dm606Txt(sx, sy + 6, 'S', 15, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(sx, sy + 36, 'THE SOURCE', 9, dm606c.orange, 'middle', '700'))
  parts.push(dm606Rect(tx - 18, ty - 16, 36, 32, 9, dm606c.panel2, 1, dm606c.orange, 2.4))
  parts.push(dm606Txt(tx, ty + 6, 'T', 15, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(tx, ty + 36, 'THE TARGET', 9, dm606c.orange, 'middle', '700'))
  parts.push(dm606Badge(548, 78, 'THE QUESTION: S TO T, CHEAPEST', dm606c.white, dm606c.amber, dm606c.ink, 8.5))
  parts.push(dm606Txt(380, 386, 'the direct roads out of S cost 7, 14 and 2 — and the cheapest way into T turns out to use none of them directly', 9, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, 404, 708, 44, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 422, 'THE NINE ROADS: S–A 7 · S–B 14 · S–C 2 · A–B 3 · C–B 100 · C–D 20 · B–T 5 · D–T 4 · A–T 100', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 440, 'the question: from S to T, the walk of least total cost — connectivity said a route exists (6.4\u2019s walking); this lesson certifies the cheapest', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the model census: three worlds that price their    */
/* edges — roads in kilometres, cables in milliseconds, exchanges in   */
/* rates — and the arbitrage honesty of the third world                */
/* ------------------------------------------------------------------ */
const dm606F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE MODEL CENSUS — THREE WORLDS THAT PRICE THEIR EDGES', 12.5, dm606c.ink, 'middle', '700'))
  // panel 1 — roads
  parts.push(dm606Rect(26, 40, 224, 272, 10, dm606c.panel, 0.45, dm606c.sep, 1.6))
  parts.push(dm606Txt(138, 62, 'ROADS — KILOMETRES', 11, dm606c.tealInk, 'middle', '700'))
  const r1: Array<[number, number]> = [[74, 196], [138, 112], [202, 196]]
  parts.push(dm606Line(r1[0][0], r1[0][1], r1[1][0], r1[1][1], dm606c.green, 2.6))
  parts.push(dm606Line(r1[1][0], r1[1][1], r1[2][0], r1[2][1], dm606c.green, 2.6))
  parts.push(dm606Line(r1[0][0], r1[0][1], r1[2][0], r1[2][1], dm606c.green, 2.6))
  parts.push(dm606Wt(92, 140, '3'))
  parts.push(dm606Wt(184, 140, '5'))
  parts.push(dm606Wt(138, 210, '9'))
  for (let i = 0; i < 3; i++) {
    parts.push(dm606Dot(r1[i][0], r1[i][1], dm606c.tealInk, 4.2))
  }
  parts.push(dm606Txt(138, 240, 'through-town: 3 + 5 = 8', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(138, 258, 'beats the ring road 9', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(138, 288, 'the classic: cheapest drive', 8.5, dm606c.mid, 'middle'))
  // panel 2 — communication
  parts.push(dm606Rect(268, 40, 224, 272, 10, dm606c.panel, 0.45, dm606c.sep, 1.6))
  parts.push(dm606Txt(380, 62, 'CABLES — MILLISECONDS', 11, dm606c.tealInk, 'middle', '700'))
  const r2: Array<[number, number]> = [[316, 196], [380, 112], [444, 196]]
  parts.push(dm606Line(r2[0][0], r2[0][1], r2[1][0], r2[1][1], dm606c.green, 2.6))
  parts.push(dm606Line(r2[1][0], r2[1][1], r2[2][0], r2[2][1], dm606c.green, 2.6))
  parts.push(dm606Line(r2[0][0], r2[0][1], r2[2][0], r2[2][1], dm606c.green, 2.6))
  parts.push(dm606Wt(334, 140, '2'))
  parts.push(dm606Wt(426, 140, '6'))
  parts.push(dm606Wt(380, 210, '9'))
  for (let i = 0; i < 3; i++) {
    parts.push(dm606Rect(r2[i][0] - 10, r2[i][1] - 10, 20, 20, 6, dm606c.white, 1, dm606c.tealInk, 1.8))
  }
  parts.push(dm606Txt(380, 240, 'through the hub: 2 + 6 = 8', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 258, 'beats the long cable 9', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(380, 288, 'a packet\u2019s cheapest route', 8.5, dm606c.mid, 'middle'))
  // panel 3 — currency
  parts.push(dm606Rect(510, 40, 224, 272, 10, dm606c.panel2, 0.55, dm606c.orange, 1.8))
  parts.push(dm606Txt(622, 62, 'EXCHANGES — RATES', 11, dm606c.tealInk, 'middle', '700'))
  const r3: Array<[number, number]> = [[558, 196], [622, 112], [686, 196]]
  parts.push(dm606Arrow(r3[0][0], r3[0][1], r3[1][0], r3[1][1], dm606c.green, 2.2))
  parts.push(dm606Arrow(r3[1][0], r3[1][1], r3[2][0], r3[2][1], dm606c.green, 2.2))
  parts.push(dm606Arrow(r3[2][0], r3[2][1], r3[0][0], r3[0][1], dm606c.red, 2.2))
  parts.push(dm606Halo(576, 138, '× 0.90', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Halo(668, 138, '× 1.15', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Halo(622, 212, '× 1.05', 9.5, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(622, 240, '0.90 × 1.15 × 1.05 = 1.087', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(622, 258, 'money for nothing — arbitrage', 9, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(622, 288, 'in log costume: NEGATIVE weights', 8.5, dm606c.red, 'middle', '700'))
  // census strip
  parts.push(dm606Rect(26, 324, 708, 44, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 342, 'one mathematics, three worlds: the weight is kilometres, or milliseconds, or an exchange rate — and the cheapest-route question is the same question in all three', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 360, 'the honesty of the third world: a profitable cycle of exchanges is a NEGATIVE cycle in disguise — Dijkstra dies there, and Operations Research owns the repair', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the greedy principle panel: the settled zone,      */
/* the frontier of provisional labels, the least-label choice, and    */
/* the relax operation run on the trace\u2019s live moment              */
/* ------------------------------------------------------------------ */
const dm606F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE GREEDY PRINCIPLE — SETTLE THE CLOSEST, RELAX ITS EDGES, NEVER REVISIT', 12.5, dm606c.ink, 'middle', '700'))
  // left panel — the frontier mid-trace
  parts.push(dm606Rect(26, 38, 430, 344, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 58, 'THE FRONTIER, MID-TRACE — S AND C ALREADY SETTLED', 10, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Rect(46, 74, 150, 132, 10, dm606c.white, 1, dm606c.green, 2))
  parts.push(dm606Txt(121, 92, 'SETTLED — FINAL', 8.5, dm606c.green, 'middle', '700'))
  parts.push(dm606Rect(92, 108, 58, 30, 8, dm606c.white, 1, dm606c.green, 2))
  parts.push(dm606Txt(121, 128, 'S · 0', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(92, 154, 58, 30, 8, dm606c.white, 1, dm606c.green, 2))
  parts.push(dm606Txt(121, 174, 'C · 2', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(216, 74, 220, 154, 10, dm606c.panel, 0.6, dm606c.amber, 2))
  parts.push(dm606Txt(326, 92, 'THE FRONTIER — PROVISIONAL', 8.5, dm606c.amber, 'middle', '700'))
  parts.push(dm606Rect(253, 108, 58, 30, 8, dm606c.white, 1, dm606c.orange, 2.6))
  parts.push(dm606Txt(282, 128, 'A · 7', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(341, 108, 58, 30, 8, dm606c.white, 1, dm606c.amber, 1.8))
  parts.push(dm606Txt(370, 128, 'B · 14', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(253, 168, 58, 30, 8, dm606c.white, 1, dm606c.amber, 1.8))
  parts.push(dm606Txt(282, 188, 'D · 22', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(341, 168, 58, 30, 8, dm606c.white, 1, dm606c.amber, 1.8))
  parts.push(dm606Txt(370, 188, 'T · ∞', 11, dm606c.ink, 'middle', '700'))
  parts.push(dm606Arrow(326, 246, 292, 148, dm606c.orange, 2.2, '5,4'))
  parts.push(dm606Txt(352, 254, 'the LEAST frontier label settles next', 9, dm606c.orange, 'middle', '700'))
  parts.push(dm606Rect(46, 246, 390, 124, 8, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 268, 'SETTLE A(7) — THEN RELAX ITS EDGES:', 10, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(241, 290, 'B: min(14, 7 + 3) = 10 — the label DROPS', 10, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(241, 312, 'T: ∞ → 7 + 100 = 107 — the label LANDS', 10, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(241, 334, 'the S edge is skipped — S is settled, never revisited', 9, dm606c.mid, 'middle'))
  // right panel — the three rules + the certificate
  parts.push(dm606Rect(478, 38, 256, 344, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(606, 58, 'THE THREE RULES', 10.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(606, 82, '1 · SETTLE', 10, dm606c.orange, 'middle', '700'))
  parts.push(dm606Txt(606, 100, 'the least unsettled label', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 114, 'becomes a final verdict', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 142, '2 · RELAX', 10, dm606c.orange, 'middle', '700'))
  parts.push(dm606Txt(606, 160, 'the settled vertex offers', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 174, 'its edges: cheaper routes', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 188, 'drop the labels', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 216, '3 · NEVER REVISIT', 10, dm606c.orange, 'middle', '700'))
  parts.push(dm606Txt(606, 234, 'a settled verdict is sealed —', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(606, 248, 'the settled set only grows', 9, dm606c.ink, 'middle'))
  parts.push(dm606Line(498, 268, 714, 268, dm606c.sep, 1.4))
  parts.push(dm606Txt(606, 288, 'THE CERTIFICATE: any rival route', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(606, 304, 'exits the settled set through', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(606, 318, 'a frontier vertex — already', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(606, 332, 'at least as far', 9.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Badge(606, 360, 'GREEDY, WITH A PROOF', dm606c.panel, dm606c.green, dm606c.green, 9))
  // census strip
  parts.push(dm606Rect(26, 392, 708, 44, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 410, 'the principle in one sentence: settle the closest unsettled vertex, relax its edges, never revisit — every settle is certified by the induction of this section\u2019s theorem', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 428, 'and the certificate is priced honestly: it needs every weight ≥ 0 — the no-negative-weights law that the counterexample of Figure F4 breaks on purpose', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the negative-weights counterexample: the register   */
/* S–A 2, S–B 1, A–B −9 — Dijkstra settles B at 1 while the honest      */
/* walk S–A–B costs −7: the settled verdict is genuinely wrong          */
/* ------------------------------------------------------------------ */
const dm606F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE NEGATIVE-WEIGHTS COUNTEREXAMPLE — A −9 EDGE BREAKS A SETTLED VERDICT', 12.5, dm606c.ink, 'middle', '700'))
  // left panel — the register
  parts.push(dm606Rect(26, 38, 430, 330, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 58, 'THE REGISTER — ONE NEGATIVE EDGE', 10, dm606c.tealInk, 'middle', '700'))
  const pS: [number, number] = [100, 290], pA: [number, number] = [270, 115], pB: [number, number] = [420, 290]
  parts.push(dm606Line(pS[0], pS[1], pA[0], pA[1], dm606c.green, 3))
  parts.push(dm606Line(pS[0], pS[1], pB[0], pB[1], dm606c.green, 3))
  parts.push(dm606Line(pA[0], pA[1], pB[0], pB[1], dm606c.red, 4))
  parts.push(dm606Wt(196, 214, '2'))
  parts.push(dm606Wt(260, 308, '1'))
  parts.push(dm606Wt(352, 190, '−9', dm606c.red))
  parts.push(dm606Rect(pS[0] - 17, pS[1] - 16, 34, 32, 9, dm606c.white, 1, dm606c.tealInk, 2.2))
  parts.push(dm606Txt(pS[0], pS[1] + 6, 'S', 15, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(pS[0], pS[1] + 36, 'the source', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Rect(pA[0] - 17, pA[1] - 16, 34, 32, 9, dm606c.white, 1, dm606c.tealInk, 2.2))
  parts.push(dm606Txt(pA[0], pA[1] + 6, 'A', 15, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(pA[0], pA[1] - 30, 'settles SECOND at 2', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Rect(pB[0] - 17, pB[1] - 16, 34, 32, 9, dm606c.panel2, 1, dm606c.red, 2.4))
  parts.push(dm606Txt(pB[0], pB[1] + 6, 'B', 15, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(pB[0], pB[1] + 36, 'settled too early', 8.5, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(241, 348, 'the honest walk S–A–B costs 2 + (−9) = −7 — cheaper than the direct road', 9, dm606c.mid, 'middle'))
  // right panel — the run and the death
  parts.push(dm606Rect(478, 38, 256, 330, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(606, 58, 'THE RUN — AND THE DEATH', 10.5, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(606, 84, 'settle S(0): relax A ← 0 + 2 = 2,', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 100, 'B ← 0 + 1 = 1', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 126, 'the frontier: A 2, B 1 — B is closer', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 152, 'settle B(1): the verdict is SEALED', 10, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(606, 178, 'settle A(2): relax B —', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 196, '2 + (−9) = −7 &lt; 1', 10, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(606, 222, 'REFUSED: B is settled, never revisited', 10, dm606c.red, 'middle', '700'))
  parts.push(dm606Badge(606, 258, 'DIJKSTRA REPORTS 1 — THE TRUTH IS −7', dm606c.panel2, dm606c.red, dm606c.red, 8))
  parts.push(dm606Txt(606, 292, 'the settled verdict is genuinely', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(606, 306, 'wrong — not merely improvable', 9, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, 378, 708, 52, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 398, 'THE LAW, WITNESSED: Dijkstra requires every weight ≥ 0. The settled verdict is a promise that no later route can beat it — and a negative edge breaks exactly that promise.', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 416, 'Worse: an undirected −9 edge is a negative 2-cycle — A–B–A costs −18, and longer walks dive toward −∞: the cheapest-walk question itself dies before the algorithm does.', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 438, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the settling table: the trace\u2019s honest record,   */
/* seven rows — start plus six settles — the label vector evolving,    */
/* verdicts landing green, drops flashing amber, the caught pin red     */
/* ------------------------------------------------------------------ */
const dm606F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE SETTLING TABLE — THE LABEL VECTOR, ROW BY ROW, VERDICT BY VERDICT', 12.5, dm606c.ink, 'middle', '700'))
  const x0 = 26, cSet = 118, cV = 50, cRel = 708 - 6 * 50 - 118
  const cols = ['SETTLE', 'S', 'A', 'B', 'C', 'D', 'T', 'THE RELAXES PERFORMED']
  const colX = [x0 + cSet / 2]
  for (let i = 0; i < 6; i++) colX.push(x0 + cSet + i * cV + cV / 2)
  colX.push(x0 + cSet + 6 * cV + cRel / 2)
  const yTop = 40, hHead = 30, hRow = 44
  // header row
  parts.push(dm606Rect(x0, yTop, 708, hHead, 0, dm606c.panel, 1, dm606c.sep, 1.4))
  cols.forEach((c, i) => {
    parts.push(dm606Txt(colX[i], yTop + 20, c, 8.5 + (i === 0 || i === 7 ? 0.5 : 1.5), dm606c.tealInk, 'middle', '700'))
  })
  // rows: [label, S, A, B, C, D, T, relax, flashSet (indices of amber cells), greenSet (indices of green verdict cells)]
  const rows: Array<[string, string, string, string, string, string, string, string, number[], number[]]> = [
    ['START', '0', '∞', '∞', '∞', '∞', '∞', 'the source free; every other label infinitely bad', [], [0]],
    ['settle S (0)', '0', '7', '14', '2', '∞', '∞', 'A ← 0+7, B ← 0+14, C ← 0+2 — three labels land', [1, 2, 3], [1]],
    ['settle C (2)', '0', '7', '14', '2', '22', '∞', 'B: min(14, 2+100) = 14 — STAYS; D ← 2+20 = 22', [4], [2]],
    ['settle A (7)', '0', '7', '10', '2', '22', '107', 'B: min(14, 7+3) = 10 — DROPS; T ← 7+100 = 107', [2, 5], [3]],
    ['settle B (10)', '0', '7', '10', '2', '22', '15', 'T: min(107, 10+5) = 15 — the target\u2019s label drops', [5], [4]],
    ['settle T (15)', '0', '7', '10', '2', '19', '15', 'D: min(22, 15+4) = 19 — THE CAUGHT PIN: 22 → 19', [4], [5]],
    ['settle D (19)', '0', '7', '10', '2', '19', '15', 'frontier empty — the register settled, all verdicts final', [], [6]],
  ]
  rows.forEach((r, ri) => {
    const y = yTop + hHead + ri * hRow
    const alt = ri % 2 === 0
    parts.push(dm606Rect(x0, y, 708, hRow, 0, alt ? dm606c.white : dm606c.panel, alt ? 1 : 0.35, dm606c.sep, 1))
    parts.push(dm606Txt(colX[0], y + hRow / 2 + 4, r[0], 9.5, dm606c.ink, 'middle', '700'))
    for (let ci = 0; ci < 6; ci++) {
      const val = r[ci + 1] as string
      const flash = r[8].includes(ci), green = r[9].includes(ci)
      if (flash) {
        parts.push(dm606Rect(colX[ci + 1] - 22, y + 6, 44, hRow - 12, 6, dm606c.panel2, 0.95, dm606c.orange, 1.8))
      } else if (green) {
        parts.push(dm606Rect(colX[ci + 1] - 22, y + 6, 44, hRow - 12, 6, dm606c.panel, 0.85, dm606c.green, 1.6))
      }
      const color = green ? dm606c.green : flash ? dm606c.orange : val === '∞' ? dm606c.mid : dm606c.ink
      parts.push(dm606Txt(colX[ci + 1], y + hRow / 2 + 4.5, val, 10.5, color, 'middle', '700'))
    }
    parts.push(dm606Txt(colX[7], y + hRow / 2 + 4, r[7], 8, dm606c.tealInk, 'middle', '600'))
  })
  const yEnd = yTop + hHead + 7 * hRow
  parts.push(dm606Txt(380, yEnd + 16, 'verdicts green, drops amber, ∞ unread — D\u2019s label was 22 from row 3 until T\u2019s settle dropped it to 19: a label is not a verdict until its vertex settles', 9, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, yEnd + 30, 708, 40, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, yEnd + 48, 'THE VERDICTS: d(S) = 0, d(C) = 2, d(A) = 7, d(B) = 10, d(T) = 15, d(D) = 19 — each one certified by the theorem of section two the moment it lands', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, yEnd + 64, 'THE SETTLING ORDER: S(0), C(2), A(7), B(10), T(15), D(19) — the verdicts sorted cheapest-first, the algorithm\u2019s heartbeat', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, yEnd + 80, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the settling order timeline: S 0 → C 2 → A 7 →    */
/* B 10 → T 15 → D 19 on one honest axis, with D\u2019s story told       */
/* ------------------------------------------------------------------ */
const dm606F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE SETTLING ORDER — SIX VERDICTS ON ONE AXIS, CHEAPEST FIRST', 12.5, dm606c.ink, 'middle', '700'))
  // growth arrow
  parts.push(dm606Arrow(70, 92, 690, 92, dm606c.green, 2.4))
  parts.push(dm606Txt(380, 78, 'THE SETTLED SET ONLY GROWS — VERDICTS NEVER REVISED', 9.5, dm606c.green, 'middle', '700'))
  // axis
  const yBase = 205, xA = 60, xB = 700, span = xB - xA
  parts.push(dm606Line(xA - 20, yBase, xB + 20, yBase, dm606c.ink, 3))
  const marks: Array<[string, number, string, string]> = [
    ['S · 0', 0, 'the source, free', dm606c.green],
    ['C · 2', 2, 'cheap first hop', dm606c.green],
    ['A · 7', 7, 'the middle road', dm606c.green],
    ['B · 10', 10, 'S–A–B at 10', dm606c.green],
    ['T · 15', 15, 'S–A–B–T at 15', dm606c.orange],
    ['D · 19', 19, '22 → 19, caught', dm606c.red],
  ]
  marks.forEach((m, i) => {
    const x = xA + (m[1] / 19) * span
    const up = i % 2 === 0
    parts.push(dm606Line(x, yBase, x, yBase - 34, dm606c.mid, 1.6, '3,3'))
    parts.push(dm606Rect(x - 31, yBase - 66, 62, 30, 8, i === 5 ? dm606c.panel2 : dm606c.white, 1, m[3], 2.2))
    parts.push(dm606Txt(x, yBase - 46, m[0], 10.5, dm606c.ink, 'middle', '700'))
    parts.push(dm606Dot(x, yBase, m[3], 4.6))
    parts.push(dm606Txt(x, yBase + (up ? 26 : 44), m[2], 8.5, m[3], 'middle', '700'))
  })
  parts.push(dm606Txt(380, yBase + 66, 'the axis carries the verdicts themselves: 0, 2, 7, 10, 15, 19 — each settle takes the least unsettled label', 9, dm606c.mid, 'middle'))
  // D story panel
  parts.push(dm606Rect(26, yBase + 80, 708, 76, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(380, yBase + 102, 'D\u2019S STORY, TOLD HONESTLY — the label that waited', 10, dm606c.tealInk, 'middle', '700'))
  parts.push(dm606Txt(380, yBase + 124, 'D is labelled 22 the moment C settles (row 3 of the table) — the obvious two-edge route S–C–D at 2 + 20. The label stands through three more settles.', 9, dm606c.ink, 'middle'))
  parts.push(dm606Txt(380, yBase + 142, 'Then T settles at 15 and relaxes the D–T road: min(22, 15 + 4) = 19 — the label DROPS, and only then, LAST of all six, does D settle. A label is not a verdict.', 9, dm606c.tealInk, 'middle'))
  // census strip
  parts.push(dm606Rect(26, yBase + 166, 708, 40, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, yBase + 184, 'THE SETTLING ORDER: S(0), C(2), A(7), B(10), T(15), D(19) — read off any column of the settling table: the verdicts, sorted cheapest-first', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, yBase + 200, 'why D settles LAST though its label was SECOND to land: labels are provisional, verdicts are final — the algorithm waits for the truth to stop dropping', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, yBase + 216, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the cheapest route drawn bold: S–A–B–T at          */
/* 7 + 3 + 5 = 15, with the prev-tree (S–C, T–D) completing a          */
/* spanning tree — five edges, six vertices, no cycle                  */
/* ------------------------------------------------------------------ */
const dm606F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE CHEAPEST ROUTE, DRAWN BOLD — 7 + 3 + 5 = 15 THROUGH THE MIDDLE', 12.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Rect(26, 38, 708, 340, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(380, 58, 'THE PREV-CHAIN OF T — S → A → B → T, PLUS THE TREE EDGES TO C AND D', 10, dm606c.tealInk, 'middle', '700'))
  const pos = dm606Net()
  const faint: Array<[string, string]> = [['S', 'B'], ['C', 'B'], ['A', 'T']]
  for (const [u, v] of faint) {
    parts.push(dm606Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm606c.faint, 2, '6,5'))
  }
  // tree edges: S–C dashed teal (C branch), T–D orange (D branch)
  parts.push(dm606Line(pos['S'][0], pos['S'][1], pos['C'][0], pos['C'][1], dm606c.teal, 3, '7,5'))
  parts.push(dm606Line(pos['T'][0], pos['T'][1], pos['D'][0], pos['D'][1], dm606c.orange, 4))
  // the bold route S–A–B–T
  parts.push(dm606Line(pos['S'][0], pos['S'][1], pos['A'][0], pos['A'][1], dm606c.amber, 6))
  parts.push(dm606Line(pos['A'][0], pos['A'][1], pos['B'][0], pos['B'][1], dm606c.amber, 6))
  parts.push(dm606Line(pos['B'][0], pos['B'][1], pos['T'][0], pos['T'][1], dm606c.amber, 6))
  parts.push(dm606Wt(188, 214, '7', dm606c.amber))
  parts.push(dm606Wt(350, 143, '3', dm606c.amber))
  parts.push(dm606Wt(527, 152, '5', dm606c.amber))
  parts.push(dm606Wt(648, 255, '4', dm606c.orange))
  parts.push(dm606Wt(133, 310, '2', dm606c.teal))
  const chip = (name: string, on: boolean): void => {
    const [x, y] = pos[name]
    parts.push(dm606Rect(x - 17, y - 16, 34, 32, 9, on ? dm606c.panel2 : dm606c.white, 1, on ? dm606c.orange : dm606c.tealInk, on ? 2.6 : 2))
    parts.push(dm606Txt(x, y + 6, name, 15, dm606c.ink, 'middle', '700'))
  }
  chip('S', true)
  chip('A', true)
  chip('B', true)
  chip('T', true)
  chip('C', false)
  chip('D', false)
  parts.push(dm606Badge(240, 82, 'S–A–B–T: 7 + 3 + 5 = 15', dm606c.white, dm606c.amber, dm606c.ink, 9))
  parts.push(dm606Badge(560, 320, 'TO D: 7 + 3 + 5 + 4 = 19', dm606c.panel, dm606c.orange, dm606c.ink, 8.5))
  parts.push(dm606Txt(380, 366, 'the five prev-pointers S→A, A→B, B→T, T→D and S→C form a SPANNING TREE — five edges, six vertices, no cycle', 9, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, 384, 708, 44, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 402, 'walk prev backwards from T: prev(T) = B, prev(B) = A, prev(A) = S — reverse the list and the route reads S → A → B → T, cost 7 + 3 + 5 = 15', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 420, 'the same walk from D runs D → T → B → A → S, reversing to S–A–B–T–D at 19 — every vertex\u2019s prev-chain is its cheapest route, and the whole pointer structure is a tree', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 436, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the caught pin, told: two routes to D — the         */
/* author\u2019s first pin S–C–D at 22 against the engine\u2019s verdict  */
/* S–A–B–T–D at 19 — the verify-first law, witnessed                    */
/* ------------------------------------------------------------------ */
const dm606F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE CAUGHT PIN — TWO ROUTES TO D: THE OBVIOUS 22, THE TRUE 19', 12.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Badge(380, 56, 'THE ENGINE REFUSED THE AUTHOR\u2019S FIRST PIN AT THE SOURCE', dm606c.panel2, dm606c.red, dm606c.red, 9))
  // left panel — route 1
  parts.push(dm606Rect(26, 82, 354, 252, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(203, 104, 'ROUTE 1 — THE AUTHOR\u2019S FIRST PIN', 10, dm606c.tealInk, 'middle', '700'))
  const n1: Array<[number, number]> = [[96, 190], [203, 190], [310, 190]]
  const l1 = ['S', 'C', 'D']
  parts.push(dm606Arrow(n1[0][0] + 20, 190, n1[1][0] - 20, 190, dm606c.red, 3))
  parts.push(dm606Arrow(n1[1][0] + 20, 190, n1[2][0] - 20, 190, dm606c.red, 3))
  parts.push(dm606Wt(150, 162, '2', dm606c.red))
  parts.push(dm606Wt(256, 162, '20', dm606c.red))
  n1.forEach((p, i) => {
    parts.push(dm606Rect(p[0] - 17, p[1] - 16, 34, 32, 9, dm606c.white, 1, dm606c.tealInk, 2.2))
    parts.push(dm606Txt(p[0], p[1] + 6, l1[i], 15, dm606c.ink, 'middle', '700'))
  })
  parts.push(dm606Txt(203, 240, '2 + 20 = 22', 14, dm606c.red, 'middle', '700'))
  parts.push(dm606Txt(203, 262, 'the two-edge route — labelled the', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(203, 278, 'moment C settled, and it LOOKED final', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(203, 308, 'D\u2019s label from row 3 of the table', 8.5, dm606c.mid, 'middle'))
  // right panel — route 2
  parts.push(dm606Rect(416, 82, 318, 252, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(575, 104, 'ROUTE 2 — THE ENGINE\u2019S VERDICT', 10, dm606c.tealInk, 'middle', '700'))
  const n2: Array<[number, number]> = [[452, 190], [514, 190], [576, 190], [638, 190], [700, 190]]
  const l2 = ['S', 'A', 'B', 'T', 'D']
  for (let i = 0; i < 4; i++) {
    parts.push(dm606Arrow(n2[i][0] + 16, 190, n2[i + 1][0] - 16, 190, dm606c.green, 3))
  }
  const w2 = ['7', '3', '5', '4']
  w2.forEach((s, i) => {
    parts.push(dm606Txt(n2[i][0] + 31, 172, s, 10, dm606c.green, 'middle', '700'))
  })
  n2.forEach((p, i) => {
    parts.push(dm606Rect(p[0] - 15, p[1] - 15, 30, 30, 8, dm606c.white, 1, dm606c.green, 2.2))
    parts.push(dm606Txt(p[0], p[1] + 5.5, l2[i], 13.5, dm606c.ink, 'middle', '700'))
  })
  parts.push(dm606Txt(575, 240, '7 + 3 + 5 + 4 = 19', 13.5, dm606c.green, 'middle', '700'))
  parts.push(dm606Txt(575, 262, 'the four-edge route through T — found', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(575, 278, 'when T settled at 15 and relaxed the', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(575, 294, 'D–T road: min(22, 15 + 4) = 19', 9, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, 346, 708, 64, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 366, 'THE VERIFY-FIRST LAW, TOLD ONCE: the author first pinned d(D) = 22 — the obvious route — and the engine refused it at the source, because 19 &lt; 22.', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 384, 'A LABEL IS NOT A VERDICT: D\u2019s label stood at 22 from C\u2019s settle until T\u2019s, then dropped to 19 — the engine pinned the DROP as well as the value,', 9.5, dm606c.tealInk, 'middle'))
  parts.push(dm606Txt(380, 402, 'and the prose you are reading was written after the check, not before it. Every number in this lesson is engine-checked — that is the discipline.', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 416, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the traversal family census: BFS levels versus     */
/* DFS dive on the SAME register (the road network, weights erased)   */
/* ------------------------------------------------------------------ */
const dm606F9 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 18, 'THE TRAVERSAL FAMILY — BFS LEVELS VERSUS DFS DIVE, ONE REGISTER, WEIGHTS ERASED', 12, dm606c.ink, 'middle', '700'))
  const net = dm606Net()
  const edges: Array<[string, string]> = [
    ['S', 'A'], ['S', 'B'], ['S', 'C'], ['A', 'B'], ['C', 'B'], ['C', 'D'], ['B', 'T'], ['D', 'T'], ['A', 'T'],
  ]
  const tp = (name: string, ox: number, oy: number, k: number): [number, number] => {
    const [x, y] = net[name]
    return [ox + k * x, oy + k * y]
  }
  // left panel — BFS levels
  parts.push(dm606Rect(26, 38, 354, 336, 10, dm606c.panel, 0.4, dm606c.sep, 1.6))
  parts.push(dm606Txt(203, 58, 'BFS — LEVEL BY LEVEL, A FIFO QUEUE', 10, dm606c.tealInk, 'middle', '700'))
  const bTree: Array<[string, string]> = [['S', 'A'], ['S', 'B'], ['S', 'C'], ['A', 'T'], ['C', 'D']]
  const bLevel: Record<string, number> = { S: 0, A: 1, B: 1, C: 1, D: 2, T: 2 }
  const bCol = (lv: number): string => (lv === 0 ? dm606c.green : lv === 1 ? dm606c.orange : dm606c.teal)
  for (const [u, v] of edges) {
    const on = bTree.some(([a, b]) => (a === u && b === v) || (a === v && b === u))
    const [x1, y1] = tp(u, 36, 66, 0.46), [x2, y2] = tp(v, 36, 66, 0.46)
    parts.push(dm606Line(x1, y1, x2, y2, on ? bCol(bLevel[v]) : dm606c.faint, on ? 2.8 : 1.6, on ? '' : '5,4'))
  }
  for (const name of ['S', 'A', 'B', 'C', 'D', 'T']) {
    const [x, y] = tp(name, 36, 66, 0.46)
    parts.push(dm606Rect(x - 12, y - 12, 24, 24, 7, dm606c.white, 1, bCol(bLevel[name]), 2))
    parts.push(dm606Txt(x, y + 4.5, name, 11, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Txt(203, 296, 'LEVEL 0 { S } · LEVEL 1 { A, B, C } · LEVEL 2 { D, T }', 8.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(203, 314, 'the tree edges S–A, S–B, S–C, A–T, C–D — bold,', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Txt(203, 330, 'the levels ARE the unweighted distances from S', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Txt(203, 356, 'BFS = Dijkstra with every weight 1', 9.5, dm606c.green, 'middle', '700'))
  // right panel — DFS dive
  parts.push(dm606Rect(416, 38, 318, 336, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(575, 58, 'DFS — THE DIVE, A LIFO STACK', 10, dm606c.tealInk, 'middle', '700'))
  const dTree: Array<[string, string]> = [['S', 'A'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'T']]
  const dNum: Record<string, number> = { S: 1, A: 2, B: 3, C: 4, D: 5, T: 6 }
  for (const [u, v] of edges) {
    const on = dTree.some(([a, b]) => (a === u && b === v) || (a === v && b === u))
    const [x1, y1] = tp(u, 426, 66, 0.44), [x2, y2] = tp(v, 426, 66, 0.44)
    parts.push(dm606Line(x1, y1, x2, y2, on ? dm606c.green : dm606c.faint, on ? 2.8 : 1.6, on ? '' : '5,4'))
  }
  for (const name of ['S', 'A', 'B', 'C', 'D', 'T']) {
    const [x, y] = tp(name, 426, 66, 0.44)
    parts.push(dm606Rect(x - 12, y - 12, 24, 24, 7, dm606c.white, 1, dm606c.green, 2))
    parts.push(dm606Txt(x, y + 4.5, name, 11, dm606c.ink, 'middle', '700'))
    const [nx, ny] = [x + (x > 620 ? -20 : 20), y - 16]
    parts.push(dm606Dot(nx, ny, dm606c.orange, 7))
    parts.push(dm606Txt(nx, ny + 3.5, String(dNum[name]), 9, dm606c.white, 'middle', '700'))
  }
  parts.push(dm606Txt(575, 296, 'THE DIVE: S → A → B → C → D → T', 8.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(575, 314, 'one edge as deep as it goes, backtrack when stuck —', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Txt(575, 330, 'the tree edges trace one long path through all six', 8.5, dm606c.mid, 'middle'))
  parts.push(dm606Txt(575, 356, 'DFS = the dive register of the tour questions', 9.5, dm606c.green, 'middle', '700'))
  // census strip
  parts.push(dm606Rect(26, 386, 708, 56, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 406, 'both traversals build a SPANNING TREE — five edges, six vertices, no cycle — and chapter 7 owns the theory of that shape; both run in O(V + E), no log factor', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(380, 424, 'the degeneracy, named: set every weight to 1 and Dijkstra\u2019s priority queue becomes BFS\u2019s plain queue — the levels are the settling order, and the algorithm is BFS in costume', 9.5, dm606c.tealInk, 'middle'))
  return dm606Svg(760, 452, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a Dijkstra trace on a NEW 4-vertex register:   */
/* P–Q 4, P–R 1, R–Q 2, Q–Z 6, R–Z 15 — the settling order             */
/* P(0), R(1), Q(3), Z(9) with d(Z) = 9 and the late drop 16 → 9       */
/* ------------------------------------------------------------------ */
const dm606S1 = (): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 16, 'S1 — A FRESH REGISTER SETTLED: P(0), R(1), Q(3), Z(9), WITH d(Z) = 9', 12, dm606c.ink, 'middle', '700'))
  // left panel — the register
  parts.push(dm606Rect(26, 32, 430, 300, 10, dm606c.panel, 0.45, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 52, 'THE REGISTER — FOUR VERTICES, FIVE PRICES', 10, dm606c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    P: [100, 250], R: [255, 120], Q: [330, 300], Z: [400, 180],
  }
  const roads: Array<[string, string, string]> = [
    ['P', 'R', '1'], ['P', 'Q', '4'], ['R', 'Q', '2'], ['R', 'Z', '15'], ['Q', 'Z', '6'],
  ]
  const wtAt: Record<string, [number, number]> = {
    'P-R': [172, 172], 'P-Q': [212, 292], 'R-Q': [312, 206], 'R-Z': [330, 138], 'Q-Z': [365, 226],
  }
  for (const [u, v] of roads) {
    parts.push(dm606Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm606c.green, 2.8))
  }
  for (const [u, v, s] of roads) {
    const [x, y] = wtAt[u + '-' + v]
    parts.push(dm606Wt(x, y, s))
  }
  for (const name of ['P', 'Q', 'R', 'Z']) {
    const [x, y] = pos[name]
    const src = name === 'P'
    parts.push(dm606Rect(x - 16, y - 15, 32, 30, 9, src ? dm606c.panel2 : dm606c.white, 1, src ? dm606c.orange : dm606c.tealInk, src ? 2.4 : 2.2))
    parts.push(dm606Txt(x, y + 5.5, name, 13.5, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Txt(241, 322, 'P is the source; the 15-priced road R–Z is this register\u2019s decoy', 9, dm606c.mid, 'middle'))
  // right panel — the trace
  parts.push(dm606Rect(478, 32, 256, 300, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(606, 52, 'THE TRACE, ROW BY ROW', 10, dm606c.tealInk, 'middle', '700'))
  const rows: Array<[number, string]> = [
    [78, 'labels: P 0, Q ∞, R ∞, Z ∞'],
    [104, 'settle P(0): Q ← 0+4 = 4, R ← 0+1 = 1'],
    [130, 'settle R(1): Q min(4, 1+2) = 3 ↓'],
    [152, '          Z ← 1+15 = 16'],
    [180, 'settle Q(3): Z min(16, 3+6) = 9 ↓'],
    [206, 'settle Z(9) — the frontier is empty'],
  ]
  for (const [y, s] of rows) {
    parts.push(dm606Txt(606, y, s, 9.5, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Badge(606, 244, 'P(0), R(1), Q(3), Z(9)', dm606c.panel, dm606c.green, dm606c.green, 9))
  parts.push(dm606Txt(606, 276, 'd(Z) = 9 — the walk P–R–Q–Z: 1 + 2 + 6', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 298, 'prev-chain of Z: P → R → Q → Z', 9, dm606c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm606Rect(26, 344, 708, 38, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 362, 'the caught-drop lesson repeats on fresh ground: Z\u2019s first label 16 (from R\u2019s relax) waits two settles, then Q\u2019s settle offers 3 + 6 = 9 and drops it — a label is not a verdict', 9.5, dm606c.ink, 'middle', '700'))
  return dm606Svg(760, 394, 'A Dijkstra trace on a new four-vertex register P, Q, R, Z with the settling order P at 0, R at 1, Q at 3, Z at 9 and the late drop from 16 to 9', 'Left panel: four vertices P, Q, R, Z with priced roads P-R 1, P-Q 4, R-Q 2, R-Z 15 and Q-Z 6; P is the source. Right panel: the trace — labels P 0, Q infinity, R infinity, Z infinity; settle P at 0 landing Q 4 and R 1; settle R at 1 dropping Q to 3 and landing Z 16; settle Q at 3 dropping Z to 9; settle Z at 9. The settling order P 0, R 1, Q 3, Z 9, with d of Z equal to 9 on the walk P-R-Q-Z at 1 plus 2 plus 6, and the prev-chain P to R to Q to Z. A strip: the caught-drop lesson repeats — Z\u2019s label 16 waited two settles before dropping to 9.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the settling order READ on a second register:  */
/* W–X 2, W–Y 5, X–Y 1, Y–Z 3, X–Z 10 — order W(0), X(2), Y(3), Z(6)   */
/* ------------------------------------------------------------------ */
const dm606S2 = (): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 16, 'S2 — THE SETTLING ORDER, READ OFF THE LABEL COLUMNS: W(0), X(2), Y(3), Z(6)', 12, dm606c.ink, 'middle', '700'))
  // left panel — the register
  parts.push(dm606Rect(26, 32, 430, 300, 10, dm606c.panel, 0.45, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 52, 'THE SECOND FRESH REGISTER', 10, dm606c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    W: [105, 240], X: [270, 130], Y: [270, 310], Z: [400, 220],
  }
  const roads: Array<[string, string, string]> = [
    ['W', 'X', '2'], ['W', 'Y', '5'], ['X', 'Y', '1'], ['X', 'Z', '10'], ['Y', 'Z', '3'],
  ]
  const wtAt: Record<string, [number, number]> = {
    'W-X': [185, 172], 'W-Y': [185, 292], 'X-Y': [246, 220], 'X-Z': [338, 160], 'Y-Z': [338, 278],
  }
  for (const [u, v] of roads) {
    parts.push(dm606Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm606c.green, 2.8))
  }
  for (const [u, v, s] of roads) {
    const [x, y] = wtAt[u + '-' + v]
    parts.push(dm606Wt(x, y, s))
  }
  for (const name of ['W', 'X', 'Y', 'Z']) {
    const [x, y] = pos[name]
    const src = name === 'W'
    parts.push(dm606Rect(x - 16, y - 15, 32, 30, 9, src ? dm606c.panel2 : dm606c.white, 1, src ? dm606c.orange : dm606c.tealInk, src ? 2.4 : 2.2))
    parts.push(dm606Txt(x, y + 5.5, name, 13.5, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Txt(241, 322, 'W is the source; the 10-priced road X–Z is the decoy that loses', 9, dm606c.mid, 'middle'))
  // right panel — the labels evolving
  parts.push(dm606Rect(478, 32, 256, 300, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(606, 52, 'THE LABELS, SETTLE BY SETTLE', 10, dm606c.tealInk, 'middle', '700'))
  const rows: Array<[number, string]> = [
    [78, 'labels: W 0, X ∞, Y ∞, Z ∞'],
    [104, 'settle W(0): X ← 2, Y ← 5'],
    [130, 'settle X(2): Y min(5, 2+1) = 3 ↓'],
    [152, '          Z ← 2+10 = 12'],
    [180, 'settle Y(3): Z min(12, 3+3) = 6 ↓'],
    [206, 'settle Z(6) — done'],
  ]
  for (const [y, s] of rows) {
    parts.push(dm606Txt(606, y, s, 9.5, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Badge(606, 244, 'W(0), X(2), Y(3), Z(6)', dm606c.panel, dm606c.green, dm606c.green, 9))
  parts.push(dm606Txt(606, 276, 'd(Z) = 6 — the walk W–X–Y–Z: 2 + 1 + 3', 9.5, dm606c.ink, 'middle', '700'))
  parts.push(dm606Txt(606, 298, 'read the order off the least unsettled labels', 9, dm606c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm606Rect(26, 344, 708, 38, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 362, 'the order is READ, never memorised: scan each row for the least unsettled label — 0, 2, 3, 6 — and the settling order W(0), X(2), Y(3), Z(6) falls out, with Y dropping 5 → 3 and Z dropping 12 → 6 on the way', 9.5, dm606c.ink, 'middle', '700'))
  return dm606Svg(760, 394, 'The settling order read on a second register W, X, Y, Z with roads priced 2, 5, 1, 10 and 3, giving the order W at 0, X at 2, Y at 3, Z at 6', 'Left panel: four vertices W, X, Y, Z with priced roads W-X 2, W-Y 5, X-Y 1, X-Z 10 and Y-Z 3; W is the source. Right panel: the labels evolving — settle W at 0 landing X 2 and Y 5; settle X at 2 dropping Y to 3 and landing Z 12; settle Y at 3 dropping Z to 6; settle Z at 6. The settling order W 0, X 2, Y 3, Z 6 with d of Z equal to 6 on the walk W-X-Y-Z at 2 plus 1 plus 3. A strip: the order is read off the least unsettled labels — 0, 2, 3, 6 — never memorised.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the prev-chain WALKED on the pinned network:   */
/* ask prev(T) = B, prev(B) = A, prev(A) = S — reverse: S → A → B → T   */
/* at 7 + 3 + 5 = 15; the same walk from D recovers 19                  */
/* ------------------------------------------------------------------ */
const dm606S3 = (): string => {
  const parts: string[] = []
  parts.push(dm606Txt(380, 16, 'S3 — THE PREV-CHAIN WALKED BACKWARDS: T → B → A → S, REVERSED TO THE ROUTE', 12, dm606c.ink, 'middle', '700'))
  // left panel — the network with prev arrows
  parts.push(dm606Rect(26, 32, 430, 300, 10, dm606c.panel, 0.45, dm606c.sep, 1.6))
  parts.push(dm606Txt(241, 52, 'THE PREV-POINTERS AS ARROWS — A TREE ROOTED AT S', 9.5, dm606c.tealInk, 'middle', '700'))
  const net = dm606Net()
  const tp = (name: string): [number, number] => {
    const [x, y] = net[name]
    return [46 + 0.56 * x, 62 + 0.56 * y]
  }
  const faint: Array<[string, string]> = [['S', 'B'], ['C', 'B'], ['A', 'T']]
  for (const [u, v] of faint) {
    const [x1, y1] = tp(u), [x2, y2] = tp(v)
    parts.push(dm606Line(x1, y1, x2, y2, dm606c.faint, 1.8, '5,4'))
  }
  const arrows: Array<[string, string, string]> = [
    ['S', 'C', 'teal'], ['S', 'A', 'amber'], ['A', 'B', 'amber'], ['B', 'T', 'amber'], ['T', 'D', 'orange'],
  ]
  for (const [u, v, col] of arrows) {
    const [x1, y1] = tp(u), [x2, y2] = tp(v)
    const c = col === 'teal' ? dm606c.teal : col === 'orange' ? dm606c.orange : dm606c.amber
    parts.push(dm606Arrow(x1, y1, x2, y2, c, 3))
  }
  for (const name of ['S', 'A', 'B', 'C', 'D', 'T']) {
    const [x, y] = tp(name)
    parts.push(dm606Rect(x - 12, y - 12, 24, 24, 7, dm606c.white, 1, dm606c.tealInk, 2))
    parts.push(dm606Txt(x, y + 4.5, name, 11, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Txt(241, 310, 'five arrows, six vertices, no cycle — the shortest-path tree', 9, dm606c.mid, 'middle'))
  // right panel — the walk
  parts.push(dm606Rect(478, 32, 256, 300, 10, dm606c.white, 0.9, dm606c.sep, 1.6))
  parts.push(dm606Txt(606, 52, 'THE WALK, BACKWARDS FROM T', 10, dm606c.tealInk, 'middle', '700'))
  const rows: Array<[number, string]> = [
    [80, 'ask prev(T): B — one step back'],
    [104, 'ask prev(B): A — two steps back'],
    [128, 'ask prev(A): S — the source: STOP'],
    [158, 'reverse: S → A → B → T'],
    [186, 'price the roads: 7 + 3 + 5 = 15'],
  ]
  for (const [y, s] of rows) {
    parts.push(dm606Txt(606, y, s, 9.5, dm606c.ink, 'middle', '700'))
  }
  parts.push(dm606Badge(606, 224, 'THE ROUTE: S → A → B → T at 15', dm606c.panel, dm606c.green, dm606c.green, 8.5))
  parts.push(dm606Txt(606, 258, 'from D the walk reads D → T → B → A → S,', 9, dm606c.mid, 'middle'))
  parts.push(dm606Txt(606, 274, 'reversing to S–A–B–T–D at 19', 9, dm606c.mid, 'middle'))
  // census strip
  parts.push(dm606Rect(26, 344, 708, 38, 8, dm606c.panel2, 0.9, dm606c.amber, 1.8))
  parts.push(dm606Txt(380, 362, 'the prev-chain is the algorithm\u2019s memory: each prev(v) is the last edge of v\u2019s best route; the walk must reach the source (the pointers form a tree, so no cycles), and reversing the walked list recovers the route', 9.5, dm606c.ink, 'middle', '700'))
  return dm606Svg(760, 394, 'The prev-chain walked backwards on the pinned network: T to B to A to S, reversed to the route S to A to B to T at 15', 'Left panel: the pinned road network with prev-pointer arrows S to A, A to B, B to T in amber, T to D in orange and S to C in teal — a tree rooted at S; the losing roads faint. Right panel: the walk — ask prev of T: B; ask prev of B: A; ask prev of A: S, the source, stop; reverse to S to A to B to T and price the roads 7 plus 3 plus 5 equals 15; from D the walk reverses to S-A-B-T-D at 19. A strip: the prev-chain is the algorithm\u2019s memory, and the walk must reach the source because the pointers form a tree.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 6.6 — shortest paths, Dijkstra met       */
/* ------------------------------------------------------------------ */
export const lessonDm606: Lesson = {
  id: 'dm-shortest-paths-dijkstra-met',
  number: '6.6',
  title: "Shortest Paths: Dijkstra Met",
  concepts: [
    "weighted graph",
    "Dijkstra's algorithm",
    "the settling order",
    "the no-negative-weights law",
    "BFS and DFS named",
    "the greedy certificate",
  ],
  objectives: [
    'Define a weighted graph as a graph carrying a weight function on its edges, census the road, communication and currency worlds it prices, and state the cheapest-walk question the pinned six-vertex road network asks.',
    "State Dijkstra\u2019s greedy principle — settle the closest unsettled vertex, relax its edges, never revisit — and carry the correctness induction honestly: any rival route through unsettled territory is already farther.",
    'Trace the algorithm on the pinned register table row by row, reading the settling order S(0), C(2), A(7), B(10), T(15), D(19), the verdicts d(T) = 15 and d(D) = 19, and the prev-chain S → A → B → T that earns them.',
    'Witness the no-negative-weights law: build the small counterexample register whose −9 edge beats a settled verdict, and explain why greedy settling dies exactly when weights turn negative.',
    'Price the cost census — the naive O(V²) trace against the heap\u2019s O((V + E) log V), with BFS exposed as Dijkstra wearing unit weights — and recall the 2.3 probe census ⌊log₂ n⌋ + 1 by number.',
    'Name the formal homes honestly — Operations Research\u2019s network chapter for the algorithm depth, the CS shelf\u2019s Data Structures and Algorithms for the priority queue and the heap — and census the chapter this lesson closes.',
  ],
  prerequisites: [
    "dm-graphs-and-their-vocabulary",
    "dm-representation-and-isomorphism",
    "dm-topological-sorting",
    "dm-the-complexity-census",
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The sixth chapter closes where computer science lives: on a network with prices. Lesson 6.1 taught the vocabulary — vertices, edges, degrees — and the handshake law they all obey; 6.2 stored the object as matrices and lists; 6.3 split the world into two camps and matched them; 6.4 walked the edges asking Euler and Hamilton questions; 6.5 drew the graph on the plane and coloured it. Every one of those lessons treated a connection as a bare fact: two vertices are joined, or they are not. This lesson prices the connections. A road has a length, a cable a latency, an exchange a rate — and the question stops being “is there a route from here to there?” (6.4 answered that: connectivity) and becomes “which route is cheapest?”. That question sits at the doorstep of an entire discipline — the shortest-path problem — and this book\u2019s standing honesty applies from the first paragraph: the algorithm is MET here, on a six-vertex road network settled by hand, while Operations Research\u2019s network chapter owns the formal depth and the CS shelf owns the implementations. The meeting is this lesson; the marriage belongs to the neighbours.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine — scripts/pins_dm6.py, all 81 checks green — before a word of this prose was written. First, the weighted graph itself: a weight function on the edges, the census of the worlds it prices, and the running register — six vertices S, A, B, C, D, T joined by nine weighted roads: S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100. Second, the greedy idea: Dijkstra\u2019s principle — settle the closest unsettled vertex, relax its edges, never revisit — with the correctness induction told honestly, and the no-negative-weights law witnessed by a −9 edge that breaks a settled verdict. Third, the register settled by hand, table row by row, to the verdicts d(S) = 0, d(C) = 2, d(A) = 7, d(B) = 10, d(T) = 15 and d(D) = 19 — that last one caught in the act: this lesson\u2019s author first pinned d(D) = 22, the engine refused it at the source, because the route through T costs 7 + 3 + 5 + 4 = 19; the verify-first law, told once, honestly, in section three. Fourth, the cost census: the naive O(V²) trace against the heap\u2019s O((V + E) log V). Fifth, the family beyond: BFS and DFS named, Prim and Kruskal named, the shelves cross-referenced. Sixth, the chapter closed and the book ahead.',
    },
    /* -------------------------------------------------------------- */
    /* 1. WHEN EDGES CARRY PRICES                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'When Edges Carry Prices' },
    {
      kind: 'para',
      text: 'Begin with what changed. The graph $G = (V, E)$ of 6.1 says nothing about how expensive a connection is: the edge S–A and the edge S–C are the same kind of object, one line each, and the handshake lemma counted them identically. The world is rarely so even. A two-kilometre lane and a hundred-kilometre ring road are both “roads”, but a driver prices them differently; a crowded cable and a dark fibre are both “links”, but a packet pays different time in each. The mathematical move is minimal and honest: keep the graph exactly as 6.1 defined it, and bolt a price onto every edge. No new vertices, no new edges, no new membership structure — one number per edge, and a whole new question. This is the last time the chapter extends its central object; the weighted graph is the register everything from here to the chapter\u2019s end — and a great deal of computer science beyond it — runs on.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Weighted graph, cost of a walk, the cheapest-walk question',
      text: 'A WEIGHTED GRAPH is a graph $G = (V, E)$ together with a WEIGHT FUNCTION $w : E \\to \\mathbb{R}$ assigning a number $w(e)$ — the WEIGHT, or COST, or LENGTH — to every edge; the full register is the triple $G = (V, E, w)$. Thus the weights sit on the EDGES, never on the vertices, and the COST of a walk $v_0, v_1, \\ldots, v_k$ is the sum of its edge prices, $w(v_0v_1) + w(v_1v_2) + \\cdots + w(v_{k-1}v_k)$. The SHORTEST-PATH QUESTION — the cheapest-route question, whatever the units measure — asks: given a source $s$ and a target $t$, which walk from $s$ to $t$ has the least total cost? For Dijkstra\u2019s algorithm the prices must be nonnegative, $w(e) \\geq 0$ for every edge — the no-negative-weights law this lesson states, uses, and sees broken by a counterexample before it is done.',
    },
    {
      kind: 'para',
      text: 'The model census comes before the running register, because it fixes what the numbers MEAN. Three worlds price their edges, and the mathematics does not care which one is talking. Road networks: vertices are junctions, edges are roads, weights are distances in kilometres — the classic. Communication networks: vertices are routers, edges are links, weights are latencies in milliseconds — the packet\u2019s cheapest route is the same question at wire speed. Currency exchanges: vertices are currencies, edges are trades, weights are exchange rates — and here the census turns honest, because rates MULTIPLY rather than add. The repair is the logarithm costume: since $\\lg(ab) = \\lg a + \\lg b$, multiplicative rates become additive weights $-\\lg(\\text{rate})$, and a profitable cycle of exchanges — one dollar coming home as 1.087 dollars — becomes a NEGATIVE cycle. In that costume the third world has genuinely negative edges, exactly the register where Dijkstra\u2019s certificate dies (the law of section two) and where Operations Research\u2019s network chapter, met by name below, owns the heavier machinery. Figure F2 draws all three worlds; the third panel\u2019s red arrow is the honesty this lesson will not hide.',
    },
    {
      kind: 'figure',
      caption: 'The model census — three worlds that price their edges. Left: roads, weights in kilometres, the through-town route 3 + 5 = 8 beating the ring road 9. Middle: cables, weights in milliseconds, the hub route 2 + 6 = 8 beating the long haul 9. Right: exchanges, weights in multiplicative rates — the cycle × 0.90, × 1.15, × 1.05 multiplies to 1.087, money for nothing: arbitrage, a negative cycle in the log costume, the register where Dijkstra dies.',
      svg: dm606F2(
        'The model census: roads in kilometres, cables in milliseconds, and currency exchanges with the arbitrage cycle',
        'Three panels. Left: three green dots joined as a triangle with weight badges 3, 5 and 9 — through-town beats the ring road. Middle: three router squares joined with badges 2, 6 and 9 — the hub route wins. Right: three currency nodes in a directed cycle with rate labels times zero point nine zero, times one point one five and times one point zero five in red; the cycle multiplies to one point zero eight seven — arbitrage; the panel notes that in log costume these are negative weights. A strip beneath: one mathematics, three worlds; the third world\u2019s profitable cycles are negative cycles in disguise, where Dijkstra dies and Operations Research owns the repair.',
      ),
    },
    {
      kind: 'para',
      text: 'Now pin the running register, the way this chapter pins every register before it trusts one. Six towns: the source $S$, the target $T$, and four intermediates $A$, $B$, $C$, $D$. Nine roads, each carrying its price: S–A at 7, S–B at 14, S–C at 2, A–B at 3, C–B at 100, C–D at 20, B–T at 5, D–T at 4, and A–T at 100. Read the shape of it honestly, because the algorithm will exploit every feature. Out of the source there are three roads: a cheap one to C (2), a middling one to A (7), and a dear one to B (14). Into the target there are three roads: from B at 5, from D at 4, and a very dear one from A at 100. And two roads are priced to LOSE: the C–B road at 100 and the A–T road at 100 are the register\u2019s decoys — expensive edges that exist so that the cheap route must be found THROUGH the middle, not along it. Figure F1 draws the network with all nine prices badged; the engine pinned these weights and every verdict they produce before this prose existed.',
    },
    {
      kind: 'figure',
      caption: 'The pinned road network — six towns S, A, B, C, D, T and nine weighted roads, every price badged: S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100. S is the source, T the target; the 100-priced roads C–B and A–T are the register\u2019s decoys — the cheap way to T will run through the middle, not along a direct road.',
      svg: dm606F1(
        'The pinned road network: six vertices and nine weighted edges with every price labelled',
        'A drawing panel with six lettered vertex chips: S bottom-left ringed orange as the source, T top-right ringed orange as the target, A top-left, B centre-right, C bottom-centre, D bottom-right. Nine green lines join them, each carrying a white weight badge: S to A 7, S to B 14, S to C 2, A to B 3, C to B 100, C to D 20, B to T 5, D to T 4, A to T 100. A badge reads the question: S to T, cheapest. A strip lists the nine roads with their prices and states the cheapest-walk question.',
      ),
    },
    {
      kind: 'para',
      text: 'Before any algorithm, price the question the slow way: enumerate walks and add. From S, the direct roads cost 7 to A, 14 to B, 2 to C — so the eye\u2019s first guess is “go to C first, it is nearly free”. But C\u2019s only cheap exit is the D road at 20, and D reaches T at 4: the C–D–T tail costs 2 + 20 + 4 = 26. The B road direct from S costs 14, and B reaches T at 5: 14 + 5 = 19. Through A: 7 to A, then the little A–B road at 3, then B–T at 5: 7 + 3 + 5 = 15 — and 15 beats 19, beats 26, and beats the dear A–T straightaway 7 + 100 = 107. So the cheapest S-to-T walk found by honest enumeration is S–A–B–T at 15, a THREE-edge walk through the middle. Notice what the enumeration taught: the cheapest first hop (C at 2) is NOT on the cheapest walk, and the dearest-looking middle road (the 100s) is exactly what the cheapest walk avoids. Enumeration works here because the register is small; it fails as a method because the number of walks is not small — with cycles available, the walk count is not even finite. The cheapest-route question needs an algorithm whose certificate can be proved: Dijkstra\u2019s.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Cheapest is not fewest — the three traps of the weighted register',
      text: 'Three traps, all priced on the examination register. (1) THE PRICE IS ON THE EDGE: a weighted graph carries $w : E \\to \\mathbb{R}$ on its edges — vertices do not have “costs”, and a question that seems to price vertices has been misread. (2) FEWEST EDGES IS NOT CHEAPEST: the two-edge walk S–C–D costs 2 + 20 = 22 and LOSES to the four-edge walk S–A–B–T–D at 7 + 3 + 5 + 4 = 19 — the lesson this chapter\u2019s own author had to relearn when the engine refused his first pin. (3) THE DIRECT ROAD IS NOT THE SHORT ROAD: S–B direct costs 14, but S–A–B costs 7 + 3 = 10 — in a weighted graph, detours win. The unweighted instinct from 6.1 through 6.5 — count edges, count degrees — must be retrained edge by edge here.',
    },
    {
      kind: 'para',
      text: 'One piece of hygiene, registered now and used forever after: why “cheapest WALK” may be read as “cheapest PATH”. A walk may repeat vertices; a path may not. Suppose a cheapest walk from $s$ to $t$ revisits a vertex — then it contains a closed sub-walk, a cycle, starting and ending at that vertex. Every edge of that cycle costs at least 0 (the nonnegative law again, earning its keep before the algorithm even runs), so the whole cycle costs at least 0 — and DELETING the cycle from the walk leaves a shorter-or-equal walk from $s$ to $t$ with one fewer repetition. Repeat the deletion and every cheapest walk becomes a cheapest simple path. This is exactly where negative weights would wreck the question itself: a cycle of negative total cost could be ridden forever — the arbitrage cycle of Figure F2\u2019s third panel, money for nothing, the walk cost diving to minus infinity — and “the cheapest walk” would not exist at all. The nonnegative law is thus not a technical convenience; it is what makes the question well-posed. With the question well-posed and the register pinned, the algorithm can be stated — and it is shockingly short.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE GREEDY IDEA                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Greedy Idea' },
    {
      kind: 'para',
      text: 'The principle is greedy, and the word deserves respect before it is trusted. GREEDY means: at every step take the locally best move, and never take it back. Computer science has learned to distrust greed on principle — the change-making register can defeat it, and the topological-sorting lesson met a greedy procedure that needed a full correctness argument before it could be believed. Dijkstra\u2019s idea is greedy in exactly that dangerous way, and it survives because it carries a CERTIFICATE — an argument, given below, that each locally best move is also globally right. The algorithm keeps two registers. One is the SETTLED SET: vertices whose cheapest cost from the source is already known for certain, each carrying a FINAL VERDICT. The other is the LABEL $d(v)$ of every unsettled vertex: the cost of the best route discovered SO FAR, a provisional number that can drop but never rise. Between the two lives the FRONTIER — the unsettled vertices whose labels are finite, the candidates. The whole algorithm is three moves, repeated until the frontier is empty.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Settle, relax, the settling order, the prev-chain',
      text: 'SETTLE: move the unsettled vertex $u$ of least label $d(u)$ into the settled set; its label becomes its FINAL VERDICT — the true cheapest cost from the source — and the algorithm never revisits it. RELAX: for each edge $\\{u, v\\}$ from the newly settled $u$ to an unsettled $v$, compare the offer $d(u) + w(u, v)$ with the current label $d(v)$; if the offer is cheaper, set $d(v) \\leftarrow d(u) + w(u, v)$ and record the PREV-POINTER $\\mathrm{prev}(v) \\leftarrow u$, the memory of the last step of $v$\u2019s best route. Thus labels only DROP, settled verdicts never change, and the PREV-CHAIN of a vertex $v$ — walking $v$, $\\mathrm{prev}(v)$, $\\mathrm{prev}(\\mathrm{prev}(v))$, … back to the source — spells out its cheapest route. The SETTLING ORDER is the order in which the verdicts land: the algorithm\u2019s heartbeat, read off in full on the pinned register in section three.',
    },
    {
      kind: 'para',
      text: 'Watch the registers come alive on the road network, just enough to see the principle breathe — the full trace is section three\u2019s business. Initialisation: $d(S) = 0$ (the source is free to itself) and every other label starts at $\\infty$ — no route discovered yet, so the best-known cost is infinitely bad. The settled set is empty and the frontier is empty too, because no label is finite except the source\u2019s. First settle: the least unsettled label is $d(S) = 0$, so $S$ settles at verdict 0 — the one verdict the algorithm hands itself for free. Then the relax: $S$\u2019s edges offer their routes. To $A$: $0 + 7 = 7$, better than $\\infty$ — the label lands at 7, and $\\mathrm{prev}(A) = S$. To $B$: $0 + 14 = 14$ — the label lands at 14. To $C$: $0 + 2 = 2$ — the label lands at 2. Now the frontier holds $A(7)$, $B(14)$, $C(2)$: three provisional numbers, three remembered first steps, and the next settle will take the least of them — $C$, at 2. That is the entire machine. Figure F3 draws the same moment one settle later, with the frontier\u2019s chips and the least-label choice marked.',
    },
    {
      kind: 'figure',
      caption: 'The greedy principle. Left — the settled zone (S at 0, C at 2, verdicts final, never revised) beside the frontier of provisional labels: A 7, B 14, D 22, T ∞; the least frontier label settles next. The relax operation run on the live moment: settling A(7) offers B the route 7 + 3 = 10 — the label drops from 14 — and lands T\u2019s first label 7 + 100 = 107, while the edge back to settled S is skipped. Right — the three rules: settle, relax, never revisit, and the certificate that makes the greed safe.',
      svg: dm606F3(
        'The greedy principle panel: the settled zone, the frontier of provisional labels, the least-label choice, and the relax operation',
        'Left panel: a green-stroked settled zone holding the chips S dot 0 and C dot 2, labelled settled — final; beside it an amber frontier zone holding chips A dot 7, B dot 14, D dot 22 and T dot infinity; an orange arrow marks the least frontier label as the next to settle; below, the relax run: B gets min of 14 and 7 plus 3 equals 10, the label drops; T gets 7 plus 100 equals 107, the label lands; the S edge is skipped as settled. Right panel: the three rules — settle, relax, never revisit — and the certificate: any rival route exits the settled set through a frontier vertex already at least as far. A strip states the principle in one sentence.',
      ),
    },
    {
      kind: 'para',
      text: 'Here is the whole algorithm, in pseudocode, and it deserves a slow read: every line of it is one of the two registers or one of the three moves. The labels start infinitely bad, the source starts free, and the loop settles one vertex per pass — so it runs at most $|V|$ passes and always terminates. Nothing in the pseudocode mentions the frontier by name: the frontier is simply the unsettled vertices with finite labels, and the least-label choice scans for it. The heap implementations of section four are all about making that scan cheap; the correctness theorem below is about making it RIGHT.',
    },
    {
      kind: 'algorithm',
      title: "Dijkstra's algorithm (single source, nonnegative weights)",
      lines: [
        { code: 'DIJKSTRA(G = (V, E, w), source s):', note: 'inputs: a weighted graph with every weight ≥ 0, and the source s' },
        { code: '  for each v in V: d[v] ← ∞ ; prev[v] ← none', note: 'every verdict starts infinitely bad; no route remembered yet' },
        { code: '  d[s] ← 0 ; settled ← ∅', note: 'the source is free to itself; nobody is settled yet' },
        { code: '  while some vertex is unsettled:', note: 'each pass settles exactly one vertex — at most V passes' },
        { code: '    u ← the unsettled vertex with the least d[u]', note: 'THE GREEDY CHOICE — the step the correctness theorem must defend' },
        { code: '    add u to settled', note: 'd[u] is now a FINAL VERDICT — never revised again' },
        { code: '    for each edge {u, v} with v unsettled:', note: 'RELAX the edges that leave the newly settled vertex' },
        { code: '      if d[u] + w(u, v) < d[v]:', note: 'is the route through u cheaper than the best known route to v?' },
        { code: '        d[v] ← d[u] + w(u, v) ; prev[v] ← u', note: 'then v adopts it — the label drops, and prev remembers the last step' },
        { code: '  return d, prev', note: 'the verdicts, and the prev-chains that spell out every cheapest route' },
      ],
      note: 'Terminates in at most V passes (one settle each), and returns d — the cheapest cost from s to every vertex — together with prev, the pointer forest from which each cheapest path is recovered by walking prev backwards. The algorithm is correct for every nonnegative weighting; the correctness is the theorem below, and the nonnegativity is not decoration — it is the law.',
    },
    {
      kind: 'para',
      text: 'Why should the greedy choice be believed? This is the honest question, and the answer is an induction — the second time this book has met the craft (the first was the topological-sorting certificate), and the argument deserves its two paragraphs. THE CLAIM, proved by induction on the number of settles: after every settle, (a) each settled vertex\u2019s label equals its TRUE cheapest cost from the source, and (b) each unsettled vertex\u2019s label equals the cheapest cost of any route from the source that uses only SETTLED vertices as its intermediates. Part (b) is the bookkeeping half: a label only changes when a relax offers a route through a settled vertex, so by construction the label is exactly the best settled-intermediates cost. Part (a) is the dangerous half, and it is where the greedy lives or dies.',
    },
    {
      kind: 'para',
      text: 'THE INDUCTION STEP, then, told slowly. Suppose the claim held for the settled set as it was, and let $u$ be the vertex about to settle, with label $d(u)$ — by part (b), the cheapest cost of any route to $u$ whose intermediates are all settled. Could some OTHER route to $u$, sneaking through unsettled territory, be cheaper? Walk any such rival route from the source: at some point it must leave the settled set — say it crosses from a settled vertex into the unsettled vertex $x$ — and from there it wanders unsettled ground before arriving at $u$. Now compare: the rival\u2019s cost when it reaches $x$ is at least $d(x)$ (the best settled-intermediates route to $x$ is at least as cheap as any route through settled ground); the algorithm chose $u$ over $x$, so $d(x) \\geq d(u)$; and every remaining stretch of the rival — from $x$ through unsettled ground to $u$ — costs at least ZERO, because every weight is nonnegative. So the rival costs at least $d(x) \\geq d(u)$: no route beats the label, the label is the truth, and settling $u$ at $d(u)$ is correct. That last inequality is the entire certificate — and it is exactly what a negative weight would smash.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: "Dijkstra's correctness (the greedy certificate)",
      text: 'On a weighted graph in which every weight satisfies $w(e) \\geq 0$, Dijkstra\u2019s algorithm settles every vertex $u$ at exactly its true cheapest cost from the source: at the moment of settling, no route to $u$ can be cheaper, because any rival route must leave the settled set through an unsettled vertex $x$ with $d(x) \\geq d(u)$, and its remaining stretch costs at least $0$. Thus the algorithm terminates with $d(v)$ equal to the cheapest cost from $s$ to $v$ for EVERY vertex $v$, the prev-pointers spell out a cheapest route to each, and the settling order is simply the verdicts sorted cheapest-first. The proof is the induction of the last two paragraphs — and every use of it passes through the nonnegativity of the weights: remove that hypothesis and the theorem is FALSE, as the counterexample of Figure F4 witnesses.',
    },
    {
      kind: 'para',
      text: 'So state the law with the seriousness it has earned. The certificate\u2019s final move — “the rival\u2019s remaining stretch costs at least zero” — is FALSE the moment one weight is negative. And the failure is not a slow leak: it corrupts the settled verdicts themselves, the one thing the algorithm promised never to revise. The law: DIJKSTRA\u2019S ALGORITHM IS CORRECT ONLY WHEN EVERY WEIGHT IS NONNEGATIVE. The pinned road network obeys the law (all nine prices are positive), so its trace is certified; but the law deserves a witnessed failure, because an examination option list will offer it. Take the smallest register that breaks: three vertices S, A, B; edges S–A at 2, S–B at 1, and A–B at −9. Dijkstra settles B at 1 — the label 1 is the least — and seals the verdict. Then A settles at 2 and relaxes the A–B edge: the offer is $2 + (-9) = -7$, which beats the sealed 1 by eight full units. Too late: B is settled, never revisited, and the algorithm returns $d(B) = 1$ while the honest walk S–A–B costs −7. The settled verdict is not merely improvable — it is WRONG, genuinely wrong, in the output.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The no-negative-weights law, priced',
      text: 'Dijkstra\u2019s algorithm must have $w(e) \\geq 0$ on every edge. The failure mode is precise: the settled verdict is a PROMISE that no later route can beat it, and a negative edge breaks exactly that promise — the counterexample register S–A 2, S–B 1, A–B −9 settles B at 1 while the walk S–A–B costs −7. Three honest notes. (1) Negative weights are not exotic: the currency register of Figure F2 prices them natively — profitable arbitrage cycles are negative cycles in the log costume, and there Dijkstra dies. (2) An undirected negative edge is automatically a negative 2-cycle (cross A–B–A for −18, again and again), so on undirected registers the cheapest-WALK question itself dies before the algorithm does. (3) The repair — algorithms that price negative weights honestly — lives on the CS shelf\u2019s Algorithms course under the name Bellman–Ford, and in Operations Research\u2019s network chapter: named, cross-referenced, never re-taught. When an examination question says “Dijkstra”, it has already promised you nonnegative weights — check that promise first.',
    },
    {
      kind: 'figure',
      caption: 'The negative-weights counterexample — the −9 edge that breaks a settled verdict. The register: S–A 2, S–B 1, A–B −9 (the red edge). Right, the run: settle S(0), labels A 2 and B 1; the frontier offers B first, so Dijkstra settles B(1) and seals the verdict; then A(2) settles and relaxes the red edge — the offer 2 + (−9) = −7 beats the sealed 1 — and is REFUSED, because B is settled, never revisited. The output says 1; the honest walk costs −7. Worse, the undirected −9 edge is a negative 2-cycle: the question itself dies.',
      svg: dm606F4(
        'The negative-weights counterexample: a minus nine edge that breaks a settled verdict',
        'Left panel: a triangle S, A, B with green edges S to A at weight 2 and S to B at weight 1, and a thick red edge A to B at minus nine; A is noted as settling second at 2, B as settled too early. Right panel: the run — settle S at 0 relaxes A to 2 and B to 1; the frontier reads A 2, B 1 so B is closer; settle B at 1 with the verdict sealed; settle A at 2 and relax B: two plus minus nine equals minus seven, less than one; REFUSED because B is settled never revisited; a red badge reads Dijkstra reports 1 — the truth is minus 7. A strip states the law: Dijkstra requires every weight at least zero; an undirected minus nine edge is a negative two-cycle, and the cheapest-walk question dies first.',
      ),
    },
    {
      kind: 'para',
      text: 'Close the section by pricing the honesty of the whole design. Dijkstra\u2019s algorithm is a greedy procedure with two moving parts that fit together exactly: the SETTLE is safe because the certificate (nonnegative weights plus the frontier argument) proves each verdict final as it lands, and the RELAX is safe because labels only ever drop toward their truths, never away from them. Where the certificate\u2019s hypothesis fails — negative weights — the algorithm is not merely slower or unlucky; it is WRONG, and the repair machinery belongs to the neighbours: Bellman–Ford on the CS shelf\u2019s Algorithms course, the network chapter of Operations Research. This book\u2019s contract is kept one more time: the discrete-mathematics lesson meets the algorithm, traces it, proves it, and prices its limits — and the professional depth is cross-referenced by name, never re-taught. With the principle stated, the pseudocode read, and the law witnessed, the road network of Figure F1 is ready to be settled by hand — table row by row, verdict by verdict, including the one this lesson\u2019s author got wrong first.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE REGISTER, SETTLED BY HAND                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Register, Settled by Hand' },
    {
      kind: 'para',
      text: 'Now settle the road network of Figure F1 by hand — six vertices, six settles, every arithmetic step shown, nothing waved at. The discipline of the trace is the whole point: an examination question prices exactly this skill, and a professional prices exactly this audit. Keep the anatomy of the settling table in mind as you read. The first column names the vertex being settled, with its verdict in brackets. The next six columns are the LABEL VECTOR — the current labels of S, A, B, C, D, T, in that order, exactly as the algorithm holds them: amber for a label that just landed or dropped, green for a verdict now sealed, $\\infty$ for a vertex not yet reached. The last column records the relaxes that moved the labels. Initialisation, once more, is free: $d(S) = 0$ because the source is free to itself, and every other label starts at $\\infty$.',
    },
    {
      kind: 'para',
      text: 'SETTLE 1 — the source. The least unsettled label is 0: $S$ settles at verdict $d(S) = 0$. The relax offers $S$\u2019s three roads. To $A$: $0 + 7 = 7$, and since $7 < \\infty$, the label lands at 7 with $\\mathrm{prev}(A) = S$. To $B$: $0 + 14 = 14$ — the label lands at 14 with $\\mathrm{prev}(B) = S$ (a first step that will not survive). To $C$: $0 + 2 = 2$ — the label lands at 2 with $\\mathrm{prev}(C) = S$. The frontier is now $A(7)$, $B(14)$, $C(2)$. SETTLE 2 — the cheap hop. The least label is 2: $C$ settles at verdict $d(C) = 2$. Its relax offers two roads to unsettled vertices. To $B$: the offer is $2 + 100 = 102$, and $\\min(14, 102) = 14$ — the decoy road LOSES, $B$\u2019s label stays 14, and the prev-pointer does not move: this is the trap the 100-priced road was built to set, and the trace walks past it. To $D$: the offer is $2 + 20 = 22$, better than $\\infty$ — the label lands at 22 with $\\mathrm{prev}(D) = C$. Hold that 22: it is about to become the most instructive number in the lesson.',
    },
    {
      kind: 'para',
      text: 'SETTLE 3 — the middle road. The least label is 7: $A$ settles at verdict $d(A) = 7$. Its relax offers two roads to unsettled vertices. To $B$: the offer is $7 + 3 = 10$, and $\\min(14, 10) = 10$ — the label DROPS from 14 to 10, and $\\mathrm{prev}(B)$ re-points from $S$ to $A$: the three-edge route $S$–$A$–$B$ has beaten the direct road $S$–$B$ at 14, exactly the warn-box trap of section one. To $T$: the offer is $7 + 100 = 107$, better than $\\infty$ — the label lands at 107 with $\\mathrm{prev}(T) = A$ (also doomed). SETTLE 4 — the target\u2019s label drops. The least unsettled label is 10: $B$ settles at verdict $d(B) = 10$. The relax offers one road to an unsettled vertex: to $T$, the offer is $10 + 5 = 15$, and $\\min(107, 15) = 15$ — the label DROPS from 107 to 15, and $\\mathrm{prev}(T)$ re-points from $A$ to $B$. The frontier now holds $D(22)$ and $T(15)$, and the next choice is between them.',
    },
    {
      kind: 'para',
      text: 'SETTLE 5 — the one this lesson got wrong first. The least label is 15: $T$ settles at verdict $d(T) = 15$, and its cheapest route already reads off the prev-chain: $\\mathrm{prev}(T) = B$, $\\mathrm{prev}(B) = A$, $\\mathrm{prev}(A) = S$, so the route is $S \\to A \\to B \\to T$ at $7 + 3 + 5 = 15$ — the target\u2019s question is answered. But the settle is not done: $T$\u2019s relax offers its road to the last unsettled vertex. To $D$: the offer is $15 + 4 = 19$, and $\\min(22, 19) = 19$ — $D$\u2019s label DROPS from 22 to 19, and $\\mathrm{prev}(D)$ re-points from $C$ to $T$. Here is the confession, told once and honestly: this lesson\u2019s author first pinned $d(D) = 22$ — the obvious two-edge route $S$–$C$–$D$ at $2 + 20$ — and the chapter\u2019s engine REFUSED the pin at the source, because the four-edge route $S$–$A$–$B$–$T$–$D$ costs $7 + 3 + 5 + 4 = 19$. The engine pinned the drop as well as the value: 22 first labelled, 19 finally certified. That is the verify-first law — every number engine-checked before the prose trusts it — and the trace you just read is the corrected one. SETTLE 6 — the last. The frontier holds only $D(19)$: $D$ settles at verdict $d(D) = 19$, nothing is left to relax, and the register is settled.',
    },
    {
      kind: 'figure',
      caption: 'The settling table — the trace\u2019s honest record. Seven rows: the start (labels 0, ∞, ∞, ∞, ∞, ∞) and the six settles. Amber cells are labels that just landed or dropped; green cells are sealed verdicts; ∞ marks the unread. Watch D\u2019s column: the label 22 lands when C settles, stands through three settles, and drops to 19 only when T settles — the caught pin, the row the engine refused to let the author keep at 22.',
      svg: dm606F5(
        'The settling table: seven rows showing the label vector evolving settle by settle, with the caught pin in D\u2019s column',
        'A drawn table with columns SETTLE, S, A, B, C, D, T and THE RELAXES PERFORMED. Rows: START with labels 0 and infinity elsewhere; settle S at 0 setting A 7, B 14, C 2; settle C at 2 where B stays at 14 because the 102 route loses and D lands 22; settle A at 7 where B drops to 10 and T lands 107; settle B at 10 where T drops to 15; settle T at 15 where D drops from 22 to 19 — the caught pin; settle D at 19 with the frontier empty. Verdicts appear green, drops amber. A strip gives the verdicts d of S 0, C 2, A 7, B 10, T 15, D 19 and the settling order S 0, C 2, A 7, B 10, T 15, D 19.',
      ),
    },
    {
      kind: 'table',
      caption: 'The settling table — the trace\u2019s honest record, one row per settle',
      head: ['After the settle', 'd(S)', 'd(A)', 'd(B)', 'd(C)', 'd(D)', 'd(T)', 'The relaxes performed'],
      rows: [
        ['— start', '0', '∞', '∞', '∞', '∞', '∞', 'the source free; every other label infinitely bad'],
        ['S settles (0)', '0', '7', '14', '2', '∞', '∞', 'A ← 0+7, B ← 0+14, C ← 0+2 — three labels land'],
        ['C settles (2)', '0', '7', '14', '2', '22', '∞', 'B: min(14, 2+100) = 14 — STAYS; D ← 2+20 = 22'],
        ['A settles (7)', '0', '7', '10', '2', '22', '107', 'B: min(14, 7+3) = 10 — DROPS, prev(B) = A; T ← 7+100 = 107'],
        ['B settles (10)', '0', '7', '10', '2', '22', '15', 'T: min(107, 10+5) = 15 — DROPS, prev(T) = B'],
        ['T settles (15)', '0', '7', '10', '2', '19', '15', 'D: min(22, 15+4) = 19 — THE CAUGHT PIN, prev(D) = T'],
        ['D settles (19)', '0', '7', '10', '2', '19', '15', 'frontier empty — the register settled, all verdicts final'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The settling order on one axis — S(0), C(2), A(7), B(10), T(15), D(19), the verdicts sorted cheapest-first. Beneath, D\u2019s story told honestly: labelled 22 the moment C settled, the label stands through three settles; then T settles at 15, relaxes the D–T road, and min(22, 15 + 4) = 19 drops the label — only then, last of all six, does D settle. A label is not a verdict.',
      svg: dm606F6(
        'The settling order timeline: six verdicts on one axis from S at 0 to D at 19, with D\u2019s caught label told honestly',
        'A horizontal axis from 0 to 19 with six marked verdicts: S dot 0 at position 0, C dot 2, A dot 7, B dot 10, T dot 15 in orange, D dot 19 in red. Above, a green arrow states the settled set only grows. Below each mark a note: the source free; cheap first hop; the middle road; S-A-B at 10; S-A-B-T at 15; 22 to 19, caught. A panel tells D\u2019s story: labelled 22 when C settled, standing through three settles, dropped to 19 when T settled at 15, settling last. A strip reads the settling order S 0, C 2, A 7, B 10, T 15, D 19 — the verdicts sorted cheapest-first.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the census off the finished trace. The settling order — the verdicts, cheapest first — is $S(0)$, $C(2)$, $A(7)$, $B(10)$, $T(15)$, $D(19)$: six settles, one per vertex, each taking the least unsettled label of its moment. Notice how honest the order is about the register\u2019s structure. The source settles first, free. The cheap first hop $C$ settles second — but never appears on any cheapest route except its own, because both its exits are priced to lose (100 to $B$, 20 to $D$). The middle road $A$–$B$ settles third and fourth. And $D$ settles LAST — not because it is far in edges (its route has four of them) but because its label had to wait: 22 from row two, standing until $T$\u2019s settle offered the 19. A settling order is not a hop count, not a degree census, not a guess — it is the verdicts sorted, and every examination question that asks for one is asking you to run this trace honestly.',
    },
    {
      kind: 'para',
      text: 'Finally, walk the prev-chain — the pointer walk that turns the algorithm\u2019s memory back into a route. For $T$: $\\mathrm{prev}(T) = B$, $\\mathrm{prev}(B) = A$, $\\mathrm{prev}(A) = S$, and $S$ is the source, so the walk stops — read backwards, the route is $S \\to A \\to B \\to T$, priced $7 + 3 + 5 = 15$: the target\u2019s answer, certified. For $D$: $\\mathrm{prev}(D) = T$, then $B$, then $A$, then $S$ — the route $S \\to A \\to B \\to T \\to D$ at $7 + 3 + 5 + 4 = 19$: the caught pin, recovered from memory. And notice what the whole pointer structure IS: five prev-edges — $S \\to A$, $A \\to B$, $B \\to T$, $T \\to D$ and $S \\to C$ — on six vertices, reaching every vertex exactly once, with no cycle: a SPANNING TREE of the network, the shape chapter 7 will make its whole subject. Dijkstra does not merely answer the one question “how far is T?” — it answers the question for every vertex at once, and files the answers as a tree. Figure F7 draws the bold route; Figure F8 prices the caught pin one last time.',
    },
    {
      kind: 'figure',
      caption: 'The cheapest route drawn bold. S–A–B–T in thick amber: 7 + 3 + 5 = 15, the target\u2019s certified verdict. The tree edges complete the picture: S–C at 2 (dashed teal, C\u2019s own cheap route) and T–D at 4 (orange, the tail that earns D\u2019s 19) — together five prev-pointers, six vertices, no cycle: the shortest-path tree, a spanning tree of the network, chapter 7\u2019s shape met one lesson early.',
      svg: dm606F7(
        'The cheapest route drawn bold: S to A to B to T at 7 plus 3 plus 5 equals 15, with the prev-tree edges to C and D completing a spanning tree',
        'The road network redrawn: the route S-A, A-B, B-T drawn in thick amber lines with weight badges 7, 3 and 5; the edge T-D in orange with badge 4; the edge S-C dashed teal with badge 2; the losing roads S-B, C-B and A-T drawn faint and dashed. Vertex chips for S, A, B and T ringed orange; C and D plain. A badge reads S-A-B-T: 7 plus 3 plus 5 equals 15; another reads to D: 7 plus 3 plus 5 plus 4 equals 19. A strip walks prev backwards from T — prev of T is B, prev of B is A, prev of A is S — reversing to the route at cost 15, and notes the five pointers form a spanning tree.',
      ),
    },
    {
      kind: 'figure',
      caption: 'The caught pin, told in one figure. Left — the author\u2019s first pin: the obvious two-edge route S–C–D at 2 + 20 = 22, D\u2019s label from row three of the table, which looked final. Right — the engine\u2019s verdict: the four-edge route S–A–B–T–D at 7 + 3 + 5 + 4 = 19, found when T settled at 15 and relaxed the D–T road: min(22, 15 + 4) = 19. The engine refused the 22 at the source; the prose was corrected, not argued with. The verify-first law, witnessed.',
      svg: dm606F8(
        'The caught pin: the author\u2019s first pin S-C-D at 22 against the engine\u2019s verdict S-A-B-T-D at 19',
        'Two panels under a red badge reading the engine refused the author\u2019s first pin at the source. Left: the chain S to C to D with red arrows carrying weights 2 and 20, summed as 2 plus 20 equals 22 — the two-edge route labelled when C settled. Right: the chain S, A, B, T, D with green arrows carrying weights 7, 3, 5 and 4, summed as 19 — the four-edge route through T. A strip tells the verify-first law: a label is not a verdict; the engine pinned the drop 22 to 19 as well as the value, and every number in the lesson is engine-checked.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — the whole trace, read cold',
      steps: [
        'Take the register: $V = \\{S, A, B, C, D, T\\}$ with the nine priced roads of Figure F1; source $S$; all labels $\\infty$ except $d(S) = 0$.',
        'Settle $S(0)$: relax $A \\leftarrow 0 + 7 = 7$, $B \\leftarrow 0 + 14 = 14$, $C \\leftarrow 0 + 2 = 2$ — the frontier is $A(7)$, $B(14)$, $C(2)$.',
        'Check the least label: 2 — settle $C(2)$. Its roads offer $B$: $\\min(14, 2 + 100) = 14$, the decoy loses and B STAYS; $D$: $\\infty \\to 2 + 20 = 22$, D\u2019s first label.',
        'Now, the least is 7 — settle $A(7)$. $B$: $\\min(14, 7 + 3) = 10$, the label DROPS with prev(B) = A; $T$: $\\infty \\to 7 + 100 = 107$.',
        'So, the least is 10 — settle $B(10)$. $T$: $\\min(107, 10 + 5) = 15$, the label DROPS with prev(T) = B.',
        'Now, the least is 15 — settle $T(15)$. $D$: $\\min(22, 15 + 4) = 19$ — THE CAUGHT PIN: D\u2019s label drops 22 → 19 with prev(D) = T.',
        'Hence the last settle: $D(19)$, frontier empty. The verdicts $d(S) = 0$, $d(C) = 2$, $d(A) = 7$, $d(B) = 10$, $d(T) = 15$, $d(D) = 19$; the settling order $S(0), C(2), A(7), B(10), T(15), D(19)$; the prev-chain of T: $S \\to A \\to B \\to T$ at $7 + 3 + 5 = 15$.',
      ],
      answer: 'Verdicts d(S) = 0, d(C) = 2, d(A) = 7, d(B) = 10, d(T) = 15, d(D) = 19; settling order S(0), C(2), A(7), B(10), T(15), D(19); the cheapest S-to-T route S → A → B → T, cost 7 + 3 + 5 = 15, read off the prev-chain prev(T) = B, prev(B) = A, prev(A) = S.',
    },
    /* -------------------------------------------------------------- */
    /* 4. THE COST CENSUS                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Cost Census' },
    {
      kind: 'para',
      text: 'The trace is done; now price it. The expensive move of Dijkstra\u2019s algorithm is the greedy choice: “the unsettled vertex with the least $d[u]$”. Done naively, each settle SCANS every vertex to find that least label — $V$ scans per settle, $V$ settles, at most $V \\times V$ label-inspections in all: the naive census O(V²) — on paper that is the two-by-two register, and on the six-town network it is at most 36 scans, trivial. On a routing register with a million vertices it is a trillion inspections, and the census stops being trivia: the naive algorithm loses its license. The repair is the data structure the CS shelf built for exactly this shape — the PRIORITY QUEUE, stored as a binary heap, which serves “the least item first” without ever scanning the whole register. Each settle becomes one extract-min plus one bubble per relaxed edge, each bubble costing at most $\\lfloor \\log_2 V \\rfloor + 1$ comparisons — and the total census reads $O((V + E) \\log V)$: $V$ extracts, $E$ relax-bubbles, a logarithm each.',
    },
    {
      kind: 'para',
      text: 'That logarithm has a history inside this book, and the recall is exact: the complexity census of lesson 2.3 priced the binary-search probe count as $\\lfloor \\log_2 n \\rfloor + 1$ — halve the register, one probe per halving, and a thousand-item register costs $\\lfloor \\log_2 1000 \\rfloor + 1 = 10$ probes, a million-item register 20. The binary heap is that halving discipline wearing a queue costume: a heap on $V$ items is a complete binary tree of depth $\\lfloor \\log_2 V \\rfloor$, and bubbling an item up (a label DROPPED — the item must rise) or sifting it down (the least item EXTRACTED — its replacement sinks) walks at most one path from root to leaf. So every settle costs at most about ten heap-steps on the thousand-router register, where the naive scan cost a thousand: the census gap between O(V²) and $O((V + E) \\log V)$ is the gap between a trillion and about sixty thousand — the reason every real implementation is a heap, and the reason the CS shelf\u2019s Algorithms course owns the implementations while this lesson owns the idea.',
    },
    {
      kind: 'table',
      caption: 'The cost census — three prices for the same greedy, by register',
      head: ['The register', 'What one settle costs', 'The total price', 'When it wins'],
      rows: [
        ['Naive array scan', 'scan all V labels for the least', 'O(V²)', 'small registers, dense graphs, no heap at hand'],
        ['Binary heap (the priority queue)', 'extract-min plus one bubble per relax, each at most ⌊log₂ V⌋ + 1 comparisons', 'O((V + E) log V)', 'the standing winner on sparse networks — roads, cables, maps'],
        ['BFS with unit weights', 'each vertex enters a FIFO queue once and leaves once', 'O(V + E)', 'the unweighted special case — the log factor dies entirely'],
      ],
    },
    {
      kind: 'para',
      text: 'That last row deserves its own paragraph, because it closes a circle. Take the road network and set EVERY weight to 1 — the unweighted register of lessons 6.1 through 6.5 — and run Dijkstra. Every relax offer now reads $d(u) + 1$, labels are whole numbers, and a vertex\u2019s label is exactly its LEVEL — its distance in edges from the source. The greedy rule “settle the least label first” becomes “settle the earliest level first”: level 0, then all of level 1, then level 2 — a FIFO queue delivers exactly that, because the oldest discovery is always on the least unfinished level. So the priority queue DEGENERATES into a plain queue, the log factor dies, the census collapses to $O(V + E)$, and the algorithm you are running is BFS — breadth-first search, the level-by-level traversal the next section names in full. BFS is Dijkstra wearing unit weights; Dijkstra is BFS with prices. One family, one census, three price tags — and the examination register prices all three.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1956, a café in Amsterdam — published 1959',
      text: 'Edsger W. Dijkstra told the story himself, with his own dates: in 1956, a twenty-six-year-old researcher at the Mathematisch Centrum in Amsterdam wanted to demonstrate the power of the ARMAC computer his group was building, chose the problem of the cheapest route between two Dutch cities, and — because no computer was yet available — designed the algorithm with pencil and paper, in a café, in about twenty minutes. The machine arrived; the algorithm worked; and the note was published only in 1959, as “A note on two problems in connexion with graphs” in Numerische Mathematik — the second of its two problems being the shortest-path algorithm this lesson has traced, proved and priced. The honest name: Dijkstra did not INVENT shortest paths — engineers and couriers had sought cheapest routes for as long as roads existed. He made them a DISCIPLINE: one algorithm, one certificate, one cost census, reproducible by any student with a table of labels — which is precisely what you have now done by hand.',
    },
    {
      kind: 'para',
      text: 'So place the ownership honestly, one last time, in the closing movement of the cost census. The IDEA — the greedy principle, the certificate, the trace — is mathematics, and it belongs to any register that prices its edges; this chapter has taught it in full, on six vertices, by hand. The IMPLEMENTATIONS — the binary heap, the decrease-key debate, the engineering of a million-router shortest path — belong to the CS shelf: Data Structures owns the priority queue that does the settle, Algorithms owns the running-time analysis and the negative-weights cousins such as Bellman–Ford. The FORMAL DEPTH — shortest paths inside networks with capacities, flows and costs — belongs to Operations Research, whose network chapter owns the algorithm the way this chapter owns the handshake lemma. This lesson is the meeting point: everything needed to understand, trace, prove and price Dijkstra has been taught here, and everything beyond it is named, shelved, and waiting.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE FAMILY BEYOND                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Family Beyond' },
    {
      kind: 'para',
      text: 'Dijkstra does not stand alone: it is one member of a small family of graph-walking procedures, and the family census belongs to the closing of this lesson. The two classic TRAVERSALS — procedures that visit every vertex of a graph systematically — are BREADTH-FIRST SEARCH (BFS) and DEPTH-FIRST SEARCH (DFS). BFS explores level by level: start at a source, visit all its neighbours (level 1), then all THEIR unvisited neighbours (level 2), and so on, with a FIFO QUEUE holding the discoveries — the oldest discovery is always served first, which is exactly why the levels come out in rings. DFS dives: from the current vertex follow one unexplored edge as deep as it leads, and only when the dive bottoms out — every edge from the current vertex already walked — BACKTRACK to the most recent junction with an unexplored edge; the register that remembers the way back is a LIFO STACK, the newest discovery served first. Figure F9 runs both on the road network with its weights erased — the same six towns, two different disciplines.',
    },
    {
      kind: 'figure',
      caption: 'The traversal family census — one register, weights erased, two disciplines. Left, BFS from S: level 0 {S}, level 1 {A, B, C}, level 2 {D, T}; the tree edges S–A, S–B, S–C, A–T, C–D drawn bold, colour-coded by level — the levels ARE the unweighted distances from S. Right, DFS from S: the dive S → A → B → C → D → T, numbered 1 to 6, the tree edges tracing one long path through all six vertices. Both traversals build a spanning tree — five edges, six vertices, no cycle — chapter 7\u2019s shape.',
      svg: dm606F9(
        'The traversal family census: BFS levels versus DFS dive on the same six-vertex register with weights erased',
        'Two panels. Left, BFS: the six-vertex network with tree edges S-A, S-B, S-C, A-T and C-D bold, colour-coded by level — S green at level 0; A, B, C orange at level 1; D, T teal at level 2; non-tree edges faint and dashed. A line reads level 0 S, level 1 A B C, level 2 D T, and the note that BFS is Dijkstra with every weight 1. Right, DFS: the same network with numbered dive order S 1, A 2, B 3, C 4, D 5, T 6, tree edges S-A, A-B, B-C, C-D, D-T bold as one long path. A strip: both build spanning trees of five edges on six vertices, both run in O of V plus E, and the degeneracy — set every weight to 1 and the priority queue becomes the plain queue.',
      ),
    },
    {
      kind: 'para',
      text: 'Three honest observations close the traversal census. First, BOTH TRAVERSALS BUILD A SPANNING TREE: the edges they actually walk — five of the nine, on six vertices, reaching every town exactly once with no cycle — form a tree, and the tree is the shape chapter 7 makes its entire subject: the BFS tree preserves levels (unweighted distances), the DFS tree preserves dive order. Second, BFS IS THE UNWEIGHTED DIJKSTRA — the degeneracy of the cost census\u2019s third row, worth naming again because the examination register asks it as a fact: with all weights 1, the settling order IS the level order, and the FIFO queue is the priority queue degenerated. Third, DFS is the TOUR register: the dive-and-backtrack discipline is the skeleton beneath Euler-walk questions (6.4\u2019s craft) and beneath the topological-sorting procedure of the prerequisite lesson — when an ordering must respect dependencies, DFS discovers it one dive at a time. The family is small; its members cite each other constantly.',
    },
    {
      kind: 'para',
      text: 'And the greedy family is larger still — two cousins deserve names, both met again in chapter 7. PRIM\u2019S algorithm grows a minimum spanning tree from a start vertex, each step taking the cheapest edge that reaches a NEW vertex: greedy, with a certificate, and its inner loop is Dijkstra\u2019s relax wearing a different question. KRUSKAL\u2019S algorithm sorts all edges by price and admits each cheapest edge that does not close a cycle: greedy, with a certificate (the cycle argument), on the same nonnegative-price register. Both compute the MINIMUM SPANNING TREE — the cheapest tree touching every vertex — which is a different question from the cheapest ROUTE (a tree serves everyone at once, a route serves one journey), and chapter 7 owns both procedures and their proofs. The family trait is worth registering as a closing thought: greedy procedures survive in this discipline exactly when they carry certificates — Dijkstra settles with the frontier argument, Prim grows with the cut argument, Kruskal admits with the cycle argument — and the certificate, not the greed, is what the mathematics trusts.',
    },
    {
      kind: 'para',
      text: 'Last, the shelf census — the honest hand-offs, by name. OPERATIONS RESEARCH: the network chapter of that discipline owns the formal depth — NETWORK FLOWS (the max-flow question and its min-cut twin), THE ASSIGNMENT PROBLEM (which 6.3 met as bipartite matching: same mathematics, OR\u2019s costume) — and it owns Dijkstra as a working tool the way this chapter owns the handshake lemma. THE CS SHELF: Data Structures owns the priority queue that does the settle (the binary heap of the cost census); Algorithms owns the implementation census, the negative-weights repairs (Bellman–Ford, named in section two), and the dynamic-programming cousins; Operating Systems meets the family again whenever scheduling prices its tasks. This book\u2019s no-duplication contract is kept to the end: each neighbour is named, its ownership stated, nothing re-taught. The meeting was this lesson; the marriage is theirs.',
    },
    {
      kind: 'table',
      caption: 'The traversal census — BFS and DFS, side by side',
      head: ['The register', 'BFS — breadth-first', 'DFS — depth-first'],
      rows: [
        ['the discipline', 'explore level by level — one ring at a time', 'dive one edge as deep as it leads, then backtrack'],
        ['the data structure', 'a FIFO queue — oldest discovery first', 'a LIFO stack — newest discovery first'],
        ['what it computes', 'unweighted distances — the levels are the answer', 'orderings — topological sort runs on the dive'],
        ['the structure built', 'a spanning tree, level-shaped', 'a spanning tree, dive-shaped'],
        ['the family tie', 'Dijkstra with every weight 1 — the queue is the heap degenerated', 'the tour register — Euler\u2019s craft from 6.4 beneath it'],
        ['the price', 'O(V + E) — no log factor', 'O(V + E) — no log factor'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 6. THE CHAPTER CLOSES                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter Closes' },
    {
      kind: 'para',
      text: 'Stand back and read the chapter as one construction, because six lessons were one plan. 6.1 gave the vocabulary — vertices, edges, degrees, the handshake law every graph obeys. 6.2 stored the object — adjacency matrices, incidence matrices, adjacency lists — and asked which two drawings are the same graph. 6.3 split the world into two camps and paired it — bipartite registers, matchings, Hall\u2019s theorem, the assignment honesty. 6.4 walked the edges — connectivity, Euler\u2019s bridges and circuits, Hamilton\u2019s tours, the cut vertices that hold a network together. 6.5 drew the graph on the plane — Euler\u2019s formula V − E + F = 2, the two obstructions K₅ and K₃,₃, Kuratowski\u2019s verdict, the four-colour story. And 6.6 — this lesson — priced the edges and asked the question every one of those registers was quietly heading toward: not “is there a route?” but “which route is cheapest?”. The weighted world is where the chapter\u2019s five registers become one engine: a graph, its storage, its pairing, its walking, its drawing — and now, its prices.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register — what the examination prices here',
      text: 'Graph theory is a heavyweight family on the GATE CS paper, and the Dijkstra register is its priced centrepiece. The examination asks four shapes, all priced on the ladder below. (1) THE TRACE: run Dijkstra on a small register — a settling table, verdicts for every vertex, the settling order; expect decoy edges priced to lose, expect at least one label that drops late (this lesson\u2019s own D dropped 22 → 19 — the trap the author fell into first). (2) THE ORDER: which vertex settles fourth, why D settles last though its label landed second — the label-versus-verdict distinction. (3) THE PREV-CHAIN: recover the cheapest route from prev-pointers, and price it — S → A → B → T at 7 + 3 + 5 = 15. (4) THE LAW: what negative weights break and why — the settled-verdict promise; and the BFS degeneracy — all weights 1 makes Dijkstra into BFS. Every number in those four shapes is engine-pinned in this lesson; the ladder\u2019s L4 and L5 rows rehearse them in examination costume.',
    },
    {
      kind: 'para',
      text: 'And the book ahead. Chapter 7 takes the shape this lesson kept meeting by accident and makes it the whole subject: the TREE — the connected acyclic graph, the structure every traversal built (the shortest-path tree of five prev-pointers, the BFS tree, the DFS dive), the shape of Cayley\u2019s famous counting law, the home of Prim\u2019s and Kruskal\u2019s minimum spanning trees. After the trees: Boolean algebra and the machines it drives — logic\u2019s own register, where this book\u2019s discrete world hands you to computation itself. The honest closing word belongs to the discipline\u2019s habit of mind, witnessed twice in this lesson alone. A greedy algorithm is trusted only when it carries a certificate; an author\u2019s pin is trusted only when the engine has checked it — the 22 that became a 19 is on the page forever, told once, honestly. That is the verify-first law, and it is not a rule of book production: it is the rule of the mathematics itself. Every claim checked, every certificate stated, every limit priced. Chapter 6 is closed; the connections are priced; the trees are next.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — five items, key 0, 1, 0, 2, 3                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the weighted register, censused',
      items: [
        {
          q: 'On the pinned road network (nine roads, all prices as drawn in Figure F1), the shortest distance d(T) from S to T — with the walk that earns it — is:',
          options: [
            '15 — the walk S–A–B–T: 7 + 3 + 5, through the middle',
            '14 — the direct road S–B, the second-cheapest road out of S',
            '107 — the walk S–A–T: 7 + 100, straight along the dear road',
            '26 — the walk S–C–D–T: 2 + 20 + 4, the C-and-D detour',
            '10 — the label of B, the nearest verdict to T\u2019s',
          ],
          answer: 0,
          explain: 'The engine pinned d(T) = 15 cold: the three-edge walk S–A–B–T costs 7 + 3 + 5 = 15, and it beats every rival — option (a). Option (b) confuses one road with a route: 14 is only the FIRST road of the walk S–B–T, which costs 14 + 5 = 19. Option (c) is the decoy road A–T at 100 ridden from A: 7 + 100 = 107. Option (d) takes the cheap first hop C at 2 and then pays for it: 2 + 20 + 4 = 26. Option (e) imports d(B) = 10 — B\u2019s verdict, not T\u2019s: the walk must still cross B–T at 5.',
        },
        {
          q: 'The settling order Dijkstra produces on the pinned road network — six verdicts, cheapest first — is:',
          options: [
            'S(0), A(7), B(10), C(2), T(15), D(19) — roughly alphabetical once the source lands',
            'S(0), C(2), A(7), B(10), T(15), D(19)',
            'S(0), C(2), A(7), B(10), D(19), T(15) — D settles before T because its label 22 landed early',
            'S(0), B(14), C(2), A(7), T(15), D(19) — B settles second on its direct road from S',
            'S(0), C(2), B(10), A(7), T(15), D(19) — B settles before A on the cheaper label',
          ],
          answer: 1,
          explain: 'Engine-pinned: the order is S(0), C(2), A(7), B(10), T(15), D(19) — option (b). Option (a) forgets that C\u2019s label 2 undercuts A\u2019s 7, so C settles SECOND, not fourth. Option (c) is the label-versus-verdict trap: D\u2019s label 22 did land early (at C\u2019s settle), but 22 stands while T\u2019s 15 settles first — and T\u2019s settle drops D to 19, so D is last, after T. Option (d) is refuted by the arithmetic: B\u2019s direct label is 14, and both C(2) and A(7) undercut it — B settles fourth, not second. Option (e) forgets that B\u2019s label is 14, not 10, until A settles at 7 and relaxes A–B: the drop to 10 happens only at settle three.',
        },
        {
          q: 'The shortest distance d(D) — the verdict this lesson\u2019s author first pinned wrong at 22 and the engine caught at the source — is:',
          options: [
            'd(D) = 19 — the walk S–A–B–T–D: 7 + 3 + 5 + 4, the route through T',
            'd(D) = 22 — the walk S–C–D: 2 + 20, the author\u2019s first pin, restored by appeal',
            'd(D) = 23 — the walk S–B–T–D: 14 + 5 + 4, the direct-road route',
            'd(D) = 26 — the walk S–C–D–T: 2 + 20 + 4, the detour that overshoots',
            'd(D) = 15 — T\u2019s verdict imported, since D hangs off T',
          ],
          answer: 0,
          explain: 'The caught pin: d(D) = 19, earned by the four-edge route S–A–B–T–D at 7 + 3 + 5 + 4 — option (a); the engine refused the author\u2019s first pin and the verify-first law stands. Option (b) is the honest first LABEL — 22 = 2 + 20 lands at C\u2019s settle — but a label is not a verdict: T\u2019s settle at 15 relaxes D–T and drops it to 19. Option (c) rides the direct road S–B at 14: 14 + 5 + 4 = 23, beaten by 19. Option (d) overshoots through T and comes back: 2 + 20 + 4 = 26 is a route to T wearing D\u2019s name — and even honest enumeration gives D cheaper. Option (e) imports T\u2019s verdict 15 and forgets the last road: D is one edge BEYOND T, and that edge costs 4.',
        },
        {
          q: 'The no-negative-weights law: why exactly does Dijkstra\u2019s algorithm die when one weight is negative?',
          options: [
            'It does not die — the algorithm still returns correct verdicts, only the running time doubles',
            'Negative weights break the handshake lemma, so the degrees stop summing to twice the edges',
            'A settled verdict is a promise that no later route can beat it — and a negative edge can break that promise after the settle, while the algorithm never revisits',
            'Negative weights only matter on directed graphs — undirected registers are always safe',
            'The binary heap cannot compare negative numbers, so the priority queue crashes',
          ],
          answer: 2,
          explain: 'Option (c) is the law\u2019s exact mechanism, witnessed by the counterexample of Figure F4: the register S–A 2, S–B 1, A–B −9 settles B at 1, and then A\u2019s relax offers 2 + (−9) = −7 — beaten by eight units but REFUSED, because B is settled, never revisited: the output is genuinely wrong. Option (a) is false — correctness is lost, not time. Option (b) imports 6.1\u2019s parity law, which never mentions weights: the handshake lemma counts edges, whatever they cost. Option (d) is backwards: an undirected negative edge is automatically a negative 2-cycle (cross A–B–A for −18), so undirected registers are the LESS safe ones. Option (e) blames the data structure — the heap compares any numbers fine; the certificate, not the comparator, is what dies.',
        },
        {
          q: 'BFS and Dijkstra — the honest relation between the two, on an unweighted register:',
          options: [
            'BFS is Dijkstra\u2019s faster cousin on weighted registers, swapping the heap for a stack',
            'They are unrelated procedures: BFS builds cycles while Dijkstra builds matchings',
            'Dijkstra is BFS with the weights ignored and the edges sorted by label first',
            'BFS is Dijkstra with every weight 1 — the FIFO queue delivers the least label level by level, at O(V + E)',
            'BFS settles vertices in degree order while Dijkstra settles them in weight order',
          ],
          answer: 3,
          explain: 'Option (d) is the degeneracy: with all weights 1, every relax offers d(u) + 1, labels are levels, and the FIFO queue serves the least unfinished level first — the settling order IS the level order, the census collapses from O((V + E) log V) to O(V + E), and the algorithm is BFS in costume. Option (a) describes DFS\u2019s stack, not BFS\u2019s queue — and BFS makes no sense on priced registers without unit weights. Option (b) is doubly false: neither procedure builds cycles, and Dijkstra builds a shortest-path TREE. Option (c) inverts the relationship: nothing is ignored and nothing is sorted — the queue simply degenerates into the greedy\u2019s servant. Option (e) invents a degree census neither procedure consults: BFS\u2019s order is level order, Dijkstra\u2019s is label order.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Weighted Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the definition of a weighted graph, then write out the pinned road network in full: its vertex set, its nine weighted edges with prices, and the question it is pinned to answer.',
            solution: [
              'Recall the definition: a weighted graph is a graph $G = (V, E)$ together with a weight function $w : E \\to \\mathbb{R}$ on its edges — the full register is the triple $G = (V, E, w)$, and Dijkstra additionally needs every price $w(e) \\geq 0$.',
              'Take the vertices: $V = \\{S, A, B, C, D, T\\}$ — the source S, the target T, and four intermediates: six towns.',
              'Check the nine roads with their prices: S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100.',
              'Hence the pinned question: from the source S to the target T, the walk of least total cost — every number engine-checked before the prose trusted it.',
            ],
            answer: 'A weighted graph is $G = (V, E, w)$ with a price $w(e)$ on every edge; the pinned register has $V = \\{S, A, B, C, D, T\\}$ and the nine priced roads S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100 — and the question is the cheapest walk from S to T.',
          },
          {
            q: 'Price the slow way — by enumeration. Compute the total cost of each of these five S-to-T walks, and name the cheapest: S–A–B–T, S–B–T, S–A–T, S–C–D–T, S–C–B–T.',
            solution: [
              'Take the first: S–A–B–T costs $7 + 3 + 5 = 15$.',
              'Check the rest: S–B–T costs $14 + 5 = 19$; S–A–T costs $7 + 100 = 107$; S–C–D–T costs $2 + 20 + 4 = 26$; S–C–B–T costs $2 + 100 + 5 = 107$.',
              'Compare: $15 < 19 < 26 < 107 = 107$ — so the cheapest of the five is S–A–B–T at 15, a three-edge walk through the middle.',
              'So, enumeration confirms the engine\u2019s pin here — but note honestly why it is not a method: with cycles available, the number of walks is not even finite, and the cheapest-route question needs the algorithm, not the census.',
            ],
            answer: 'S–A–B–T costs 15, S–B–T costs 19, S–A–T costs 107, S–C–D–T costs 26, S–C–B–T costs 107 — the cheapest is S–A–B–T at $7 + 3 + 5 = 15$.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Define settle and relax, then run the C-settle honestly: which offers does C(2) make when it settles on the pinned register, which are accepted, and why does B\u2019s label stay at 14?',
            solution: [
              'Recall the moves: SETTLE moves the least unsettled label into the settled set as a final verdict; RELAX compares each offer $d(u) + w(u, v)$ against the current label $d(v)$ of every unsettled neighbour $v$, adopting the offer only when it is cheaper — and recording prev(v).',
              'Take the moment: after S(0) settles, the labels are A 7, B 14, C 2 — so C settles at verdict 2.',
              'Check C\u2019s offers: to B, the offer is $2 + 100 = 102$, and $\\min(14, 102) = 14$ — REFUSED, the label stays 14, because the 100-priced decoy road loses; to D, the offer is $2 + 20 = 22$, better than ∞ — ACCEPTED, D\u2019s label lands at 22 with prev(D) = C.',
              'So the lesson: a relax is an OFFER, not an update — the label moves only when the offer wins, and the decoy roads exist precisely to be refused.',
            ],
            answer: 'Settling C(2) offers B the route at $2 + 100 = 102$ — refused, B stays at 14 — and offers D the route at $2 + 20 = 22$ — accepted, with prev(D) = C; a relax adopts an offer only when it beats the current label.',
          },
          {
            q: 'The direct-versus-through question, twice. (a) Why does the direct road S–B at 14 lose to the route S–A–B? (b) Why does the two-edge route S–C–D at 22 lose to the four-edge route S–A–B–T–D? State the moral both cases teach.',
            solution: [
              'Split (a): the direct road S–B costs 14; the route through A costs $7 + 3 = 10$ — and 10 < 14, so B\u2019s label drops from 14 to 10 the moment A settles at 7.',
              'Split (b): the two-edge route S–C–D costs $2 + 20 = 22$ — D\u2019s first label; the four-edge route through T costs $7 + 3 + 5 + 4 = 19$ — and 19 < 22, so D\u2019s label drops when T settles at 15.',
              'Check the pattern: in both cases the LONGER route (more edges) is the CHEAPER route, because its edges are individually cheap while the direct ones are dear.',
              'Hence the moral: cheapest is not fewest — in a weighted register, detours win, and the unweighted instinct of counting edges must be retrained edge by edge.',
            ],
            answer: '(a) S–A–B costs $7 + 3 = 10$, beating the direct S–B at 14; (b) S–A–B–T–D costs $7 + 3 + 5 + 4 = 19$, beating the two-edge S–C–D at 22 — the moral: the cheapest route is not the one with the fewest edges; cheap detours beat dear directs.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A new register the lesson never drew: four vertices P, Q, R, Z with the five priced roads P–Q 4, P–R 1, R–Q 2, Q–Z 6, R–Z 15, source P. Run Dijkstra in full: the verdicts, the settling order, and d(Z) with the walk that earns it.',
            solution: [
              'Take the initialisation: $d(P) = 0$, every other label ∞; settle P(0) first — its roads land Q ← 0 + 4 = 4 and R ← 0 + 1 = 1.',
              'Check the least label: 1 — settle R(1). Its offers: to Q, $1 + 2 = 3$ beats 4, so Q drops to 3 with prev(Q) = R; to Z, $1 + 15 = 16$ beats ∞, so Z lands at 16 with prev(Z) = R.',
              'Now, the least is 3 — settle Q(3). Its offer: to Z, $3 + 6 = 9$ beats 16, so Z drops to 9 with prev(Z) = Q.',
              'So the last settle: Z(9), frontier empty — the settling order is P(0), R(1), Q(3), Z(9).',
              'Hence d(Z) = 9 via the prev-chain prev(Z) = Q, prev(Q) = R, prev(R) = P — reversed: P → R → Q → Z at $1 + 2 + 6 = 9$; Z\u2019s label 16 waited two settles before the drop to 9, the caught-pin lesson repeated on fresh ground.',
            ],
            answer: 'Verdicts d(P) = 0, d(R) = 1, d(Q) = 3, d(Z) = 9; settling order P(0), R(1), Q(3), Z(9); d(Z) = 9 on the walk P → R → Q → Z at $1 + 2 + 6$, recovered from prev(Z) = Q, prev(Q) = R, prev(R) = P.',
            figures: [
              {
                caption: 'Solved on the figure: the new four-vertex register P, Q, R, Z with its five prices, the settling table P(0) → R(1) → Q(3) → Z(9), and the caught-drop story told — Z\u2019s first label 16 waits until Q settles at 3, then drops to 9.',
                svg: dm606S1(),
              },
            ],
          },
          {
            q: 'Walk the prev-chain of T on the pinned register to recover its cheapest route and price it; then do the same for D; and explain why the walk must always reach the source.',
            solution: [
              'Take the pointers: prev(T) = B (set when B\u2019s settle dropped T to 15), prev(B) = A (set when A\u2019s settle dropped B to 10), prev(A) = S (set at the very first settle).',
              'Walk backwards from T: T → B → A → S — S is the source, so the walk stops; reversed, the route is S → A → B → T.',
              'Price it: $7 + 3 + 5 = 15$ — the target\u2019s certified verdict.',
              'Now, the same for D: prev(D) = T (set when T\u2019s settle dropped D to 19), then B, then A, then S — reversed: S → A → B → T → D at $7 + 3 + 5 + 4 = 19$.',
              'Hence why the walk always reaches the source: each prev(v) was set by a settled vertex, the source is settled first, and the pointers cannot cycle — the prev-structure is a tree rooted at the source, so every backwards walk lands there and stops.',
            ],
            answer: 'For T: prev(T) = B, prev(B) = A, prev(A) = S — the route S → A → B → T at $7 + 3 + 5 = 15$; for D: prev(D) = T adds the last road — S → A → B → T → D at $7 + 3 + 5 + 4 = 19$; the walk must reach the source because the prev-pointers form a tree rooted there.',
            figures: [
              {
                caption: 'Solved on the figure: the prev-chain walked — the five prev-pointers S→A, A→B, B→T, T→D and S→C as arrows on the network, the backwards walk T → B → A → S reversed to the route at 15, and the same recovery from D at 19.',
                svg: dm606S3(),
              },
            ],
          },
          {
            q: 'Run Dijkstra on the pinned road network once more, but this time report only the four examination registers: the verdicts, the settling order, the prev-chain of T, and the moment D\u2019s label drops — with the arithmetic of the drop.',
            solution: [
              'Run the trace: settle S(0) → relax A 7, B 14, C 2; settle C(2) → B stays 14 (the 102 offer loses), D ← 22; settle A(7) → B drops to 10, T ← 107; settle B(10) → T drops to 15; settle T(15) → D drops 22 → 19; settle D(19).',
              'Report the verdicts: $d(S) = 0$, $d(C) = 2$, $d(A) = 7$, $d(B) = 10$, $d(T) = 15$, $d(D) = 19$.',
              'Report the settling order: S(0), C(2), A(7), B(10), T(15), D(19) — the verdicts sorted cheapest-first.',
              'Report the prev-chain of T: prev(T) = B, prev(B) = A, prev(A) = S — the route S → A → B → T at 15.',
              'Hence the drop: when T settles at 15, its relax offers D the route $15 + 4 = 19$ against the standing label 22, and 19 < 22 — the label drops, prev(D) re-points from C to T, and D settles last at 19.',
            ],
            answer: 'Verdicts 0, 2, 7, 10, 15, 19 for S, C, A, B, T, D; settling order S(0), C(2), A(7), B(10), T(15), D(19); prev-chain of T: S → A → B → T; D\u2019s label drops 22 → 19 at T\u2019s settle, because $15 + 4 = 19 < 22$.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). On the pinned road network, immediately after C settles at 2, the label vector (S, A, B, C, D, T) reads: (a) 0, 7, 14, 2, 22, ∞ (b) 0, 7, 14, 2, ∞, ∞ (c) 0, 7, 10, 2, 22, ∞ (d) 0, 7, 102, 2, 22, ∞ (e) 0, 7, 14, 2, 20, ∞. Choose, and refute the four you reject.',
            solution: [
              'Take the two settles: S(0) lands A ← 7, B ← 14, C ← 2; C(2) then offers B the route $2 + 100 = 102$ against the standing 14 — refused — and D the route $2 + 20 = 22$ against ∞ — accepted.',
              'Check the vector: S 0, A 7, B 14, C 2, D 22, T ∞ — option (a).',
              'Refute (b): it forgets D\u2019s relax — the C–D road at 20 does land D\u2019s first label, at $2 + 20 = 22$, not ∞.',
              'Refute (c): B reads 10, but that drop happens only when A settles at 7 — one settle later; at this moment B still holds its direct label 14.',
              'Hence the rest: (d) has B adopt the refused 102 route — a relax is an offer, refused when it loses to 14; (e) hands D the bare road price 20 instead of the route cost $2 + 20 = 22$ — the labels carry ROUTE costs, never single-edge prices.',
            ],
            answer: '(a) 0, 7, 14, 2, 22, ∞ — S(0) landed A 7, B 14, C 2, and C(2) refused B\u2019s 102 offer while landing D at 22; (b) forgets D\u2019s relax, (c) drops B one settle early, (d) accepts the refused offer, (e) records a road price where a route cost belongs.',
          },
          {
            q: 'Exam-style (GATE CS register). A fresh register: W, X, Y, Z with roads W–X 2, W–Y 5, X–Y 1, Y–Z 3, X–Z 10, source W. The settling order is: (a) W(0), X(2), Y(3), Z(6) (b) W(0), X(2), Y(5), Z(6) (c) W(0), X(2), Z(6), Y(3) (d) W(0), X(2), Y(3), Z(12) (e) W(0), Y(5), X(2), Z(6). Choose, and refute the four you reject.',
            solution: [
              'Run the first settles: W(0) lands X ← 2 and Y ← 5; the least label is 2, so X settles second — X(2) offers Y the route $2 + 1 = 3$ against 5 (accepted — Y drops to 3) and Z the route $2 + 10 = 12$ (accepted — Z lands at 12).',
              'Check the next least: 3 — Y settles third, and its offer to Z, $3 + 3 = 6$, beats 12: Z drops to 6.',
              'So the order reads W(0), X(2), Y(3), Z(6) — option (a), with d(Z) = 6 via W–X–Y–Z at $2 + 1 + 3$.',
              'Refute (b): Y settles at its DROPPED label 3, not its first label 5 — X\u2019s settle dropped it before Y could settle.',
              'Hence the rest: (c) puts Z(6) before Y(3), but 3 < 6 settles first — Y must precede Z; (d) settles Z at its first label 12, forgetting that Y\u2019s settle drops it to 6; (e) settles Y at 5 before X at 2, but the least label settles first and 2 < 5.',
            ],
            answer: '(a) W(0), X(2), Y(3), Z(6) — X\u2019s settle drops Y from 5 to 3 and lands Z at 12; Y then settles at 3 and drops Z to 6, so d(Z) = 6 via W–X–Y–Z at $2 + 1 + 3$; (b) uses Y\u2019s stale label, (c) and (e) misorder the least labels, (d) keeps Z\u2019s stale 12.',
            figures: [
              {
                caption: 'Solved on the figure: the second fresh register W, X, Y, Z with its five prices, the label vector evolving settle by settle — Y drops 5 → 3 at X\u2019s settle, Z drops 12 → 6 at Y\u2019s — and the settling order W(0), X(2), Y(3), Z(6) read off the columns.',
                svg: dm606S2(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). On a network with V = 1000 vertices and E = 5000 edges, the honest price comparison between the naive trace and the binary-heap trace — with the probe census recalled by number — is: (a) naive 1,000,000 scans; heap about 60,000 heap-steps, each at most ⌊log₂ 1000⌋ + 1 = 10 comparisons (b) naive 1000 scans; heap 5000 (c) both about 60,000 — the heap saves nothing asymptotically (d) naive 5,000,000; heap 1000 (e) naive 1,000,000; heap 1,000,000, since every vertex must be scanned once anyway. Choose, and refute the four you reject.',
            solution: [
              'Take the naive census: each of the V = 1000 settles scans up to 1000 labels for the least — O(V²) = 1000 × 1000 = 1,000,000 inspections.',
              'Check the heap census: V extracts plus E relax-bubbles, each at most ⌊log₂ V⌋ + 1 comparisons — ⌊log₂ 1000⌋ + 1 = 10, the 2.3 probe census recalled by number — so about (1000 + 5000) × 10 = 60,000 comparisons: option (a).',
              'Refute (b): both numbers forget the structure — 1000 is one settle\u2019s scan, 5000 is the edge count, and neither is a total price.',
              'Refute (c): the gap is real and asymptotic — O(V²) grows quadratically, O((V + E) log V) near-linearly; at V = 1000 it is already a factor of about 17.',
              'Hence the rest: (d) prices the naive census as V × E — the wrong product, mixing settles with edges; (e) claims the heap must scan all labels once anyway — it need not: the least is served at the root, never searched for.',
            ],
            answer: '(a) — naive O(V²) = 1,000,000 label scans against the heap\u2019s about (1000 + 5000) × 10 = 60,000 comparisons, with the ⌊log₂ 1000⌋ + 1 = 10 probe census recalled; (b) and (d) misassemble the products, (c) denies the asymptotic gap, (e) invents a full scan the heap never performs.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'The caught pin, examined honestly (exam-style, the reasoning register). Explain why D\u2019s label dropping from 22 to 19 does NOT violate the never-revisit rule — and what exactly the rule protects. Then state the verify-first moral in your own words.',
            solution: [
              'Split the two registers: the never-revisit rule protects SETTLED verdicts — a settled label is never revised; D\u2019s label at 22 was the label of an UNSETTLED vertex, and dropping the labels of unsettled vertices is exactly what a relax is allowed to do.',
              'Take the timeline: D\u2019s label 22 lands at C\u2019s settle; it stands through A\u2019s and B\u2019s settles; T\u2019s settle at 15 relaxes the D–T road and drops it to 19; only THEN does D settle, at the dropped value — the rule is respected at every step.',
              'Check what WOULD have violated it: had D settled while its label was still 22, the 19 route would have been refused afterwards — the Figure F4 failure shape, arriving by ordering rather than by a negative edge.',
              'Hence the verify-first moral: a label is not a verdict — provisional numbers wait for their settles, and an author who pins a label as a verdict (22, say) is owed an engine check before the prose ships.',
            ],
            answer: 'The never-revisit rule protects settled verdicts only; D\u2019s 22 was an unsettled label, and dropping unsettled labels is the relax\u2019s job — T\u2019s settle dropped it to 19 before D settled, so no rule is broken. The moral: a label is not a verdict; engine-check every pin before it ships.',
          },
          {
            q: 'Exam-style (GATE CS register). Erase the prices: run BFS and DFS on the pinned road network from S, adjacency served alphabetically. Give the BFS levels, the DFS dive order, and the spanning tree each builds; then verify the degeneracy claim — with all weights 1, the settling order equals the level order.',
            solution: [
              'Split the network: the nine roads unweighted — S joins A, B, C; A joins B, T; C joins B, D; B joins T; D joins T.',
              'Run BFS from S: level 0 {S}; level 1 {A, B, C} — every neighbour of S; level 2 {D, T} — the new neighbours of level 1; the BFS tree edges are S–A, S–B, S–C, A–T, C–D, first discovery winning.',
              'Run DFS from S, alphabetical: S → A, A → B, B → C, C → D, D → T — all six visited; the dive order is S, A, B, C, D, T and the tree edges S–A, A–B, B–C, C–D, D–T form one long path.',
              'Check the degeneracy: with all weights 1, the labels are the levels — d(S) = 0; d(A) = d(B) = d(C) = 1; d(D) = d(T) = 2 — and settling least-first serves level 0, then level 1, then level 2: the settling order IS the level order.',
              'Hence the census: both traversals build spanning trees — five edges on six vertices, no cycle — BFS\u2019s level-shaped, DFS\u2019s dive-shaped; both priced at O(V + E).',
            ],
            answer: 'BFS levels {S}, {A, B, C}, {D, T} with tree S–A, S–B, S–C, A–T, C–D; DFS order S, A, B, C, D, T with tree S–A, A–B, B–C, C–D, D–T; with unit weights the settling order equals the level order — labels 0, 1, 1, 1, 2, 2 — the degeneracy that makes Dijkstra into BFS at O(V + E).',
          },
          {
            q: 'Exam-style, the professional register. Three currencies USD, EUR, GBP with the cycle rates × 0.90 (USD→EUR), × 1.15 (EUR→GBP), × 1.05 (GBP→USD). Show that the cycle is profitable, explain the log costume that turns it into negative weights, and state precisely what dies — the algorithm, the question, or both — and who owns the repair.',
            solution: [
              'Take the product: $0.90 \\times 1.15 \\times 1.05 = 1.08675$ — one dollar returns as about 1.087 dollars: the cycle earns about 8.7% per lap, money for nothing — arbitrage.',
              'Check the log costume: set each weight $w = -\\lg(\\text{rate})$; then a route\u2019s weights ADD, because $\\lg(ab) = \\lg a + \\lg b$, and the profitable cycle\u2019s total weight is $-\\lg(1.087) < 0$ — a genuine negative cycle.',
              'So both die, in order: the QUESTION dies first — with a negative cycle available, the cheapest walk has no minimum (ride the cycle forever and the cost dives); and the ALGORITHM dies with it — Dijkstra\u2019s settled verdicts are promises a negative edge can beat, the Figure F4 mechanism.',
              'Hence the ownership: the repair algorithms — Bellman–Ford on the CS shelf\u2019s Algorithms course, the network chapter of Operations Research — price negative weights honestly and detect negative cycles: named, cross-referenced, never re-taught.',
            ],
            answer: '$0.90 \\times 1.15 \\times 1.05 \\approx 1.087$ — profitable; with weights $w = -\\lg(\\text{rate})$ the cycle totals $-\\lg(1.087) < 0$, a negative cycle: the cheapest-walk question itself dies (no minimum exists), Dijkstra dies with it, and the repair (Bellman–Ford; OR\u2019s network chapter) is cross-referenced, not re-taught.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove Dijkstra\u2019s correctness in full, as an induction on the settling steps: state the two-part invariant, prove the induction step with the exchange argument, and mark exactly where nonnegativity is used.',
            solution: [
              'State the invariant: after each settle, (a) every settled vertex $u$ has $d(u)$ equal to its true cheapest cost from the source, and (b) every unsettled vertex $v$ has $d(v)$ equal to the cheapest cost of any route from the source whose intermediate vertices are all settled.',
              'Prove (b) as bookkeeping: a label changes only when a relax adopts a route through a settled vertex, so by construction the label is exactly the best settled-intermediates cost — and the base case (only the source settled, at label 0) is immediate.',
              'Take the induction step for (a): let $u$ be about to settle; by (b), $d(u)$ is the best cost of any route to $u$ through settled ground. Suppose a rival route beat it — walk that rival from the source: at some first edge it must leave the settled set, crossing from a settled vertex into an unsettled vertex $x$.',
              'Check the two inequalities: the rival\u2019s cost up to $x$ is at least $d(x)$ (its prefix is a route to $x$ using settled ground, and $d(x)$ is the best such); and the algorithm chose $u$ over $x$, so $d(x) \\geq d(u)$.',
              'Hence the closing inequality — THE NONNEGATIVITY: the rival\u2019s remaining stretch, from $x$ through unsettled ground to $u$, costs at least 0, because every weight is $\\geq 0$; so the rival costs at least $d(x) \\geq d(u)$, no route beats the label, settling $u$ at $d(u)$ is correct, and the invariant survives the step — induction complete.',
              'Mark the law: the final inequality — “the remaining stretch costs at least 0” — is the ONLY use of nonnegativity; delete it and the proof collapses, exactly as the counterexample register S–A 2, S–B 1, A–B −9 witnesses: there the stretch through the −9 edge costs less than 0, and the settled verdict 1 is beaten by the walk at −7.',
            ],
            answer: 'Invariant: settled labels are true distances; unsettled labels are best settled-intermediates costs. The step: a rival route to $u$ must exit the settled set through an unsettled $x$ with $d(x) \\geq d(u)$, and — by nonnegativity — its remaining stretch costs at least 0, so the rival costs at least $d(u)$: no route beats the label. The one use of $w \\geq 0$ is that final inequality; the −9 counterexample breaks exactly it.',
          },
          {
            q: 'Build the negative-weights counterexample in full: a register where a settled vertex\u2019s verdict is genuinely wrong in the OUTPUT. Give the register, the complete Dijkstra trace, the honest cheapest walk, the undirected honesty about negative 2-cycles, and the directed repair with its named owners.',
            solution: [
              'Build the register: three vertices S, A, B; roads S–A at 2, S–B at 1, A–B at −9 — one negative edge, all else ordinary.',
              'Run the trace: settle S(0) — relax A ← 0 + 2 = 2 and B ← 0 + 1 = 1; the frontier is A(2), B(1), so the least label settles first: B settles at verdict 1, SEALED. Then A settles at 2 and relaxes the A–B road: the offer $2 + (-9) = -7$ beats the sealed 1 — and is REFUSED, because B is settled, never revisited. The algorithm returns d(B) = 1.',
              'Check the truth: the walk S–A–B costs $2 + (-9) = -7 < 1$ — the output verdict 1 is genuinely WRONG, not merely improvable; the settled-verdict promise is broken by the negative edge.',
              'Take the undirected honesty: an undirected −9 road is a negative 2-cycle — the walk S–A–B–A–B… costs $2 - 9 - 9 - 9 \\ldots$, diving without bound — so on undirected registers the cheapest-WALK question dies before the algorithm does: no minimum exists at all.',
              'Hence the directed repair, named: give the roads directions (S→A, S→B, A→B) and the negative 2-cycle disappears — the register still breaks Dijkstra (the simple walk S→A→B at −7 beats 1), but the question is well-posed again, and the algorithms that price it honestly — Bellman–Ford on the CS shelf\u2019s Algorithms course, the network chapter of Operations Research — own the repair.',
            ],
            answer: 'Register S–A 2, S–B 1, A–B −9: Dijkstra settles B(1) first, then A(2) offers −7 and is refused — the output d(B) = 1 is beaten by the walk S–A–B at −7: genuinely wrong. Undirected, the −9 road is a negative 2-cycle, so the cheapest-walk question dies outright; directed, the question survives and Bellman–Ford (CS shelf, Algorithms) owns the honest pricing.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The weighted graph',
      latex: 'G = (V, E, w), \\qquad w : E \\to [0, \\infty)',
      note: 'A graph plus a price on every edge: the triple $G = (V, E, w)$. The weights sit on the EDGES, never the vertices; the cost of a walk is the sum of its edge prices; and Dijkstra\u2019s certificate needs every price nonnegative — $w(e) \\geq 0$ — the no-negative-weights law. The pinned register: S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100 on the six towns S, A, B, C, D, T.',
    },
    {
      kind: 'formula',
      name: 'The cheapest-walk question',
      latex: 'd(s) = 0, \\qquad d(v) = \\min_{\\text{walks } s \\to v} \\; \\sum_{e \\in \\text{walk}} w(e)',
      note: 'The shortest-path question: the minimum total cost over all walks from the source to $v$. With nonnegative weights a cheapest walk may be taken simple (delete cycles, which cost at least 0), so the question is well-posed; a negative cycle makes the minimum not exist — the arbitrage register. Verdicts on the pinned network: d(S) = 0, d(C) = 2, d(A) = 7, d(B) = 10, d(T) = 15, d(D) = 19.',
    },
    {
      kind: 'formula',
      name: 'The relax (the offer)',
      latex: '\\text{relax}(u, v): \\quad d(v) \\leftarrow \\min\\big(d(v),\\; d(u) + w(u, v)\\big), \\quad \\mathrm{prev}(v) \\leftarrow u \\text{ when } d(v) \\text{ drops}',
      note: 'One settle\u2019s work: the newly settled $u$ offers each unsettled neighbour $v$ the route through itself; the label adopts the offer only when it wins. Labels only DROP, never rise — B drops 14 → 10 at A\u2019s settle, T drops 107 → 15 at B\u2019s, D drops 22 → 19 at T\u2019s: the caught pin.',
    },
    {
      kind: 'formula',
      name: 'The greedy settle',
      latex: 'u = \\arg\\min \\{\\, d[v] : v \\text{ unsettled} \\,\\}',
      note: 'The heartbeat: settle the least unsettled label, seal it as a final verdict, never revisit. The settling order on the pinned network — S(0), C(2), A(7), B(10), T(15), D(19) — is the verdicts sorted cheapest-first. With all weights 1 the labels are levels and the greedy becomes BFS: the degeneracy.',
    },
    {
      kind: 'formula',
      name: 'The cost census',
      latex: 'T_{\\text{heap}} = O\\big((V + E)\\,\\log V\\big), \\qquad T_{\\text{BFS}} = O(V + E)',
      note: 'The naive trace scans V labels per settle — O(V²), a trillion inspections at V = 1,000,000. The binary heap prices each settle at one extract-min plus one bubble per relax, each at most ⌊log₂ V⌋ + 1 comparisons — the 2.3 probe census recalled by number (⌊log₂ 1000⌋ + 1 = 10) — totalling O((V + E) log V): about 60,000 comparisons at V = 1000, E = 5000. With unit weights the log factor dies: O(V + E), the BFS price.',
    },
    {
      kind: 'formula',
      name: 'The prev-chain walk',
      latex: 'T \\to \\mathrm{prev}(T) \\to \\mathrm{prev}(\\mathrm{prev}(T)) \\to \\cdots \\to s',
      note: 'The recovery: walk prev backwards from any vertex — the pointers form a tree rooted at the source, so the walk must land at $s$ — then reverse the list and sum the edges. From T: prev(T) = B, prev(B) = A, prev(A) = S — reversed, S → A → B → T at 7 + 3 + 5 = 15. From D: one more step — S–A–B–T–D at 7 + 3 + 5 + 4 = 19.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'weighted graph', def: 'A graph $G = (V, E)$ with a weight function $w : E \\to \\mathbb{R}$ pricing every edge — the full register is the triple $G = (V, E, w)$. The weight is on the EDGE: kilometres, milliseconds, exchange rates. The pinned road network: six towns and nine priced roads, S–A 7, S–B 14, S–C 2, A–B 3, C–B 100, C–D 20, B–T 5, D–T 4, A–T 100.' },
        { term: 'Dijkstra\u2019s algorithm', def: 'The greedy shortest-path procedure: repeatedly settle the closest unsettled vertex (its label becomes a final verdict), relax its edges (offer each unsettled neighbour the route through the settled vertex, adopt it only when cheaper, recording prev), and never revisit a settled vertex. Correct when every weight is nonnegative; met here, owned formally by Operations Research\u2019s network chapter, implemented on the CS shelf.' },
        { term: 'settle', def: 'To move the unsettled vertex of least label into the settled set, sealing its label as its FINAL VERDICT — the true cheapest cost from the source. The settling on the pinned register: S(0), C(2), A(7), B(10), T(15), D(19) — six settles, one per vertex, each certified by the correctness theorem at the moment it lands.' },
        { term: 'relax', def: 'The offer made when a vertex settles: for each edge from the newly settled $u$ to an unsettled $v$, compare $d(u) + w(u, v)$ with $d(v)$; if the offer is cheaper, drop the label and set prev(v) = u. An offer, not an update — B stays at 14 when C offers 102, and drops to 10 when A offers 10.' },
        { term: 'the settling order', def: 'The order in which the verdicts land — the algorithm\u2019s heartbeat, and simply the verdicts sorted cheapest-first. On the pinned register: S(0), C(2), A(7), B(10), T(15), D(19). D settles LAST though its label 22 landed second, because labels wait: a label is not a verdict until its vertex settles.' },
        { term: 'prev-chain', def: 'The pointer walk that recovers a cheapest route: prev(v) remembers the last edge of v\u2019s best route; walking prev backwards from any vertex lands at the source (the pointers form a tree — no cycles), and reversing the walked list spells the route. From T: prev(T) = B, prev(B) = A, prev(A) = S — the route S → A → B → T at 7 + 3 + 5 = 15.' },
        { term: 'the no-negative-weights law', def: 'Dijkstra\u2019s certificate requires every weight $w(e) \\geq 0$: the settled verdict is a promise that no later route can beat it, and a negative edge breaks exactly that promise. Witness: S–A 2, S–B 1, A–B −9 settles B at 1 while the walk S–A–B costs −7. Undirected negative edges are negative 2-cycles — the question itself dies. The repair (Bellman–Ford) lives on the CS shelf and in OR\u2019s network chapter.' },
        { term: 'BFS (breadth-first search)', def: 'The level-by-level traversal: from a source, visit all neighbours (level 1), then their unvisited neighbours (level 2), with a FIFO queue serving the oldest discovery first. On the unweighted pinned network: level 0 {S}, level 1 {A, B, C}, level 2 {D, T}. BFS IS Dijkstra with every weight 1 — the queue is the priority queue degenerated, the census O(V + E) with no log factor.' },
        { term: 'DFS (depth-first search)', def: 'The dive: follow one unexplored edge as deep as it leads, backtrack when the dive bottoms out, with a LIFO stack remembering the junctions. On the unweighted pinned register the dive visits S, A, B, C, D, T in one long path. The skeleton beneath Euler-walk questions (6.4) and topological sorting; builds a spanning tree like BFS does.' },
        { term: 'spanning tree', def: 'A subgraph that is a tree (connected, acyclic) touching every vertex — on six vertices, five edges. Every traversal builds one (BFS level-shaped, DFS dive-shaped), and Dijkstra\u2019s prev-pointers build the shortest-path tree: S→A, A→B, B→T, T→D, S→C. Chapter 7 owns the theory; Prim and Kruskal compute the MINIMUM spanning tree there.' },
        { term: 'the greedy certificate', def: 'The argument that licenses a greedy move as globally correct. Dijkstra\u2019s: a rival route to the settling vertex must exit the settled set through an unsettled vertex already at least as far, and its remaining stretch costs at least 0 — so the label is the truth. The certificate lives or dies with nonnegativity; the family trait (Prim\u2019s cut argument, Kruskal\u2019s cycle argument) is certificate-first, greed-second.' },
        { term: 'label versus verdict', def: 'The distinction the caught pin teaches: a LABEL is a provisional cost — the best route discovered so far, allowed to drop when relaxes win; a VERDICT is the sealed label of a settled vertex, never revised. D\u2019s label stood at 22 from C\u2019s settle to T\u2019s, then dropped to 19 — the engine refused the author\u2019s first pin at the source, the verify-first law.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one priced the edges: a weighted graph is a graph plus a weight function $w : E \\to \\mathbb{R}$ on its edges, the cost of a walk is the sum of its prices, and the model census ran three worlds — roads in kilometres, cables in milliseconds, exchanges in rates, the third world\u2019s arbitrage cycles being negative cycles in the log costume. Section two stated the greedy: settle the closest unsettled vertex, relax its edges, never revisit — the pseudocode in ten lines, the correctness told as an induction with the frontier certificate, and the no-negative-weights law witnessed by the −9 register that settles B at 1 while the truth is −7. Section three settled the pinned register by hand: the settling table row by row, the verdicts d(S) = 0, d(C) = 2, d(A) = 7, d(B) = 10, d(T) = 15, d(D) = 19 — the last one caught, the author\u2019s first pin 22 refused at the source because S–A–B–T–D costs 7 + 3 + 5 + 4 = 19 — the settling order S(0), C(2), A(7), B(10), T(15), D(19), and the prev-chain of T walked to the route S → A → B → T at 7 + 3 + 5 = 15, the five prev-pointers forming a spanning tree. Section four priced the machine: the naive O(V²), the heap\u2019s O((V + E) log V) with the 2.3 probe census ⌊log₂ n⌋ + 1 recalled, BFS exposed as Dijkstra in unit weights, and the 1956 café story — twenty minutes, no computer, published 1959 — with the honest name: Dijkstra made shortest paths a discipline. Section five censused the family: BFS and DFS on the same register, Prim and Kruskal named forward, and the shelves cross-referenced by name — Operations Research\u2019s network chapter, the CS shelf\u2019s Data Structures and Algorithms. Section six closed the chapter and pointed at the trees. The quiz and the ladder rehearse all of it; the verify-first law — a label is not a verdict, and no number ships unengineered — is the habit the whole chapter leaves you with. Chapter 6 is closed; chapter 7 grows the trees.',
    },
  ],
}
