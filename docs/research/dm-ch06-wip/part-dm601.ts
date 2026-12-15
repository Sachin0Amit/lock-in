import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm601 graph-world hues per the master plan;      */
/* consts named dm601c / f601 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm601c = {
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
const f601 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm601 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm601Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm601c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f601}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm601Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm601c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f601}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm601c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm601Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm601c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm601Dot = (x: number, y: number, color = dm601c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm601Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm601Badge = (
  x: number, y: number, s: string,
  fill = dm601c.panel, stroke = dm601c.teal, color = dm601c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm601Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm601Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm601Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm601c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm601Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm601Smooth = (
  pts: Array<[number, number]>, color = dm601c.green, w = 2.6, dash = '',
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

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm601Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the friendship graph drawn: five vertices A..E,    */
/* the seven pinned edges, degree labels at every vertex — the        */
/* register the whole lesson audits                                   */
/* ------------------------------------------------------------------ */
const dm601F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE FRIENDSHIP GRAPH G = (V, E) — FIVE FRIENDS, SEVEN FRIENDSHIPS', 12.5, dm601c.ink, 'middle', '700'))
  // left panel — the drawing
  parts.push(dm601Rect(26, 38, 430, 346, 10, dm601c.panel, 0.4, dm601c.sep, 1.6))
  parts.push(dm601Txt(241, 58, 'THE DRAWING — DOTS FOR FRIENDS, LINES FOR FRIENDSHIPS', 10, dm601c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    A: [120, 128], B: [120, 314], D: [392, 314], E: [392, 128], C: [256, 221],
  }
  const edges: Array<[string, string]> = [
    ['A', 'B'], ['B', 'D'], ['D', 'E'], ['A', 'E'],
    ['A', 'C'], ['B', 'C'], ['C', 'E'],
  ]
  for (const [u, v] of edges) {
    parts.push(dm601Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm601c.green, 3))
  }
  parts.push(dm601Halo(99, 221, 'AB', 9.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Halo(256, 336, 'BD', 9.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Halo(413, 221, 'DE', 9.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Halo(256, 112, 'AE', 9.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Halo(172, 166, 'AC', 9, dm601c.amber, 'middle', '700'))
  parts.push(dm601Halo(172, 280, 'BC', 9, dm601c.amber, 'middle', '700'))
  parts.push(dm601Halo(336, 166, 'CE', 9, dm601c.amber, 'middle', '700'))
  const degTxt: Record<string, string> = { A: 'deg 3', B: 'deg 3', C: 'deg 3', D: 'deg 2', E: 'deg 3' }
  const degAt: Record<string, [number, number]> = {
    A: [78, 128], B: [78, 314], D: [434, 314], E: [434, 128], C: [256, 264],
  }
  for (const s of ['A', 'B', 'C', 'D', 'E']) {
    const [x, y] = pos[s]
    parts.push(dm601Rect(x - 16, y - 16, 32, 32, 9, dm601c.white, 1, dm601c.tealInk, 2.2))
    parts.push(dm601Txt(x, y + 6, s, 15, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(degAt[s][0], degAt[s][1], degTxt[s], 9.5, s === 'D' ? dm601c.green : dm601c.amber, 'middle', '700'))
  }
  parts.push(dm601Txt(241, 360, 'the square A–B–D–E outside, C joined to A, B and E within', 9, dm601c.mid, 'middle'))
  // right panel — the object as sets
  parts.push(dm601Rect(478, 38, 256, 346, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(606, 58, 'THE OBJECT, WRITTEN AS SETS', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(606, 84, 'V = {A, B, C, D, E}', 12, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 104, '5 vertices — the friends', 9.5, dm601c.mid, 'middle'))
  parts.push(dm601Txt(606, 134, 'E = {AB, AC, BC, BD,', 11.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 152, 'CE, DE, AE}', 11.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 172, '7 edges — the friendships', 9.5, dm601c.mid, 'middle'))
  parts.push(dm601Line(498, 188, 714, 188, dm601c.sep, 1.4))
  parts.push(dm601Txt(606, 208, 'THE DEGREE CENSUS', 10, dm601c.tealInk, 'middle', '700'))
  const degs: Array<[string, number]> = [['A', 3], ['B', 3], ['C', 3], ['D', 2], ['E', 3]]
  degs.forEach(([s, d], i) => {
    const cx = 516 + i * 44
    parts.push(dm601Rect(cx - 18, 222, 36, 30, 7, s === 'D' ? dm601c.panel2 : dm601c.panel, 1, s === 'D' ? dm601c.orange : dm601c.green, 1.8))
    parts.push(dm601Txt(cx, 242, s + ' ' + d, 11, dm601c.ink, 'middle', '700'))
  })
  parts.push(dm601Txt(606, 280, 'sum 3 + 3 + 3 + 2 + 3 = 14 = 2 × 7', 11, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 302, 'degree sequence 2, 3, 3, 3, 3', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(606, 324, 'four odd: A, B, C, E — one even: D', 9.5, dm601c.mid, 'middle'))
  parts.push(dm601Badge(606, 358, 'DOTS + PAIRS — THE WHOLE OBJECT', dm601c.white, dm601c.green, dm601c.green, 8.5))
  // census strip
  parts.push(dm601Rect(26, 396, 708, 46, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 414, 'membership is all there is: the graph IS the vertex set {A, B, C, D, E} plus the edge set {AB, AC, BC, BD, CE, DE, AE} — the drawing only exhibits it', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 432, 'one friendship per pair, no pair twice, no self-friendship: the register is a SIMPLE graph, and its seven edges are seven two-element subsets of V', 9.5, dm601c.tealInk, 'middle'))
  parts.push(dm601Txt(380, 462, 'the degree of a vertex counts the edge-ends at it: A carries 3, B 3, C 3, D 2, E 3 — the census the handshake lemma will audit', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the handshake lemma proof panel: each of the seven */
/* edges paying one token to each endpoint, the degree ledger         */
/* accumulating 14, and the verdict 14 = 2 × 7                        */
/* ------------------------------------------------------------------ */
const dm601F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE HANDSHAKE LEMMA, PROVED EDGE BY EDGE — EVERY EDGE PAYS 1 TO EACH END', 12.5, dm601c.ink, 'middle', '700'))
  // left panel — the seven edges, each paying two tokens
  parts.push(dm601Rect(26, 38, 354, 372, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(203, 58, 'THE 7 EDGES — EACH PAYS 1 TO EACH END', 10.5, dm601c.tealInk, 'middle', '700'))
  const pay: Array<[string, string, string]> = [
    ['AB', 'A', 'B'], ['AC', 'A', 'C'], ['BC', 'B', 'C'], ['BD', 'B', 'D'],
    ['CE', 'C', 'E'], ['DE', 'D', 'E'], ['AE', 'A', 'E'],
  ]
  pay.forEach(([e, u, v], i) => {
    const y = 104 + i * 40
    parts.push(dm601Rect(58, y - 14, 52, 28, 7, dm601c.white, 1, dm601c.tealInk, 1.8))
    parts.push(dm601Txt(84, y + 4.5, e, 11.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Rect(122, y - 12, 108, 24, 6, dm601c.panel2, 0.9, dm601c.orange, 1.4))
    parts.push(dm601Txt(176, y + 4, 'pays 1 at ' + u, 9.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Rect(244, y - 12, 108, 24, 6, dm601c.panel2, 0.9, dm601c.orange, 1.4))
    parts.push(dm601Txt(298, y + 4, 'pays 1 at ' + v, 9.5, dm601c.ink, 'middle', '700'))
  })
  // right panel — the ledger
  parts.push(dm601Rect(404, 38, 330, 372, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(569, 58, 'THE DEGREE LEDGER — VERTEX BY VERTEX', 10.5, dm601c.tealInk, 'middle', '700'))
  const ledger: Array<[string, string, number]> = [
    ['A', 'AB + AC + AE', 3], ['B', 'AB + BC + BD', 3], ['C', 'AC + BC + CE', 3],
    ['D', 'BD + DE', 2], ['E', 'CE + DE + AE', 3],
  ]
  ledger.forEach(([s, list, d], i) => {
    const y = 96 + i * 42
    parts.push(dm601Txt(569, y, s + ': ' + list + ' = ' + d, 11.5, dm601c.ink, 'middle', '700'))
  })
  parts.push(dm601Line(424, 288, 714, 288, dm601c.sep, 1.6))
  parts.push(dm601Txt(569, 312, 'SUM: 3 + 3 + 3 + 2 + 3 = 14', 12, dm601c.ink, 'middle', '700'))
  parts.push(dm601Badge(569, 346, 'THE VERDICT: 14 = 2 × 7 ✓', dm601c.panel, dm601c.green, dm601c.green, 10))
  parts.push(dm601Txt(569, 380, 'each of the 7 edges paid exactly 2 — one at each end', 9.5, dm601c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm601Rect(26, 424, 708, 46, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 444, 'the proof, edge by edge: every undirected edge contributes exactly 1 to each of its two endpoints — so each edge adds exactly 2 to the degree sum, and 7 edges add 14', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 462, 'the two countings agree because they count the same pile of edge-ends: vertex by vertex 3 + 3 + 3 + 2 + 3 = 14; edge by edge 7 × 2 = 14 — one pile, two groupings', 9.5, dm601c.tealInk, 'middle'))
  parts.push(dm601Txt(380, 492, 'no graph can escape it: the degree sum is always TWICE the edge count — an even number, whatever the graph looks like', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 504, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the odd-vertex census: the four odd-degree         */
/* vertices A, B, C, E marked in red, D the lone even vertex in       */
/* green, the parity ledger, and the corollary verdict                */
/* ------------------------------------------------------------------ */
const dm601F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE ODD-VERTEX CENSUS — FOUR ODD DEGREES, AND FOUR IS EVEN', 12.5, dm601c.ink, 'middle', '700'))
  // left panel — the parity picture
  parts.push(dm601Rect(26, 38, 430, 340, 10, dm601c.panel, 0.4, dm601c.sep, 1.6))
  parts.push(dm601Txt(241, 58, 'THE PARITY PICTURE — ODD IN RED, EVEN IN GREEN', 10, dm601c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    A: [120, 128], B: [120, 314], D: [392, 314], E: [392, 128], C: [256, 221],
  }
  const edges: Array<[string, string]> = [
    ['A', 'B'], ['B', 'D'], ['D', 'E'], ['A', 'E'],
    ['A', 'C'], ['B', 'C'], ['C', 'E'],
  ]
  for (const [u, v] of edges) {
    parts.push(dm601Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm601c.green, 3))
  }
  const degTxt: Record<string, string> = { A: 'deg 3', B: 'deg 3', C: 'deg 3', D: 'deg 2', E: 'deg 3' }
  const degAt: Record<string, [number, number]> = {
    A: [78, 128], B: [78, 314], D: [434, 314], E: [434, 128], C: [256, 264],
  }
  for (const s of ['A', 'B', 'C', 'D', 'E']) {
    const [x, y] = pos[s]
    const odd = s !== 'D'
    parts.push(dm601Rect(x - 16, y - 16, 32, 32, 9, odd ? dm601c.panel2 : dm601c.white, 1, odd ? dm601c.red : dm601c.green, 2.4))
    parts.push(dm601Txt(x, y + 6, s, 15, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(degAt[s][0], degAt[s][1], degTxt[s], 9.5, odd ? dm601c.red : dm601c.green, 'middle', '700'))
  }
  parts.push(dm601Txt(241, 360, 'A, B, C and E are odd (degree 3); D alone is even (degree 2)', 9, dm601c.mid, 'middle'))
  // right panel — the census
  parts.push(dm601Rect(478, 38, 256, 340, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(606, 58, 'THE ODD-VERTEX CENSUS', 10.5, dm601c.tealInk, 'middle', '700'))
  const census: Array<[string, boolean]> = [
    ['A — degree 3 — ODD', true], ['B — degree 3 — ODD', true], ['C — degree 3 — ODD', true],
    ['D — degree 2 — even', false], ['E — degree 3 — ODD', true],
  ]
  census.forEach(([label, odd], i) => {
    const y = 88 + i * 34
    parts.push(dm601Rect(494, y - 13, 224, 26, 6, odd ? dm601c.panel2 : dm601c.panel, 1, odd ? dm601c.red : dm601c.green, odd ? 1.8 : 1.6))
    parts.push(dm601Txt(606, y + 4.5, label, 10, odd ? dm601c.red : dm601c.green, 'middle', '700'))
  })
  parts.push(dm601Txt(606, 262, 'odd count = 4 — AN EVEN NUMBER', 11, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 284, 'the odds pair off: 3 + 3 = 6 and 3 + 3 = 6 — even', 9.5, dm601c.mid, 'middle'))
  parts.push(dm601Txt(606, 304, 'even + even: 6 + 6 + 2 = 14 = 2 × 7 — even', 9.5, dm601c.mid, 'middle'))
  parts.push(dm601Badge(606, 336, 'THE ODD COUNT IS ALWAYS EVEN', dm601c.panel, dm601c.green, dm601c.green, 8.5))
  // census strip
  parts.push(dm601Rect(26, 390, 708, 46, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 410, 'the corollary witnessed: A, B, C and E carry the odd degrees 3, 3, 3, 3 — four of them, and four is even; D alone sits at degree 2', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 428, 'the ledger: even degrees contribute even sums, so the four odd degrees must cancel in pairs — 3 + 3 + 3 + 3 = 12 — the odd count can never be 1 or 3', 9.5, dm601c.tealInk, 'middle'))
  parts.push(dm601Txt(380, 458, 'no graph anywhere carries exactly three odd-degree vertices — the parity of the degree sum forbids it, and the exam register prices exactly that trap', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the family gallery: K4, K5, C6, W5 and Q3 drawn   */
/* small in a row, every edge count and degree census pinned          */
/* ------------------------------------------------------------------ */
const dm601F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE FAMILY GALLERY — FIVE NAMED SHAPES, FIVE EDGE LAWS, EVERY COUNT PINNED', 12.5, dm601c.ink, 'middle', '700'))
  const pairs = (n: number): Array<[number, number]> => {
    const out: Array<[number, number]> = []
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) out.push([i, j])
    return out
  }
  const ring = (cx: number, cy: number, r: number, angles: number[]): Array<[number, number]> =>
    angles.map((a) => {
      const rad = (a * Math.PI) / 180
      return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)] as [number, number]
    })
  const drawEdges = (pts: Array<[number, number]>, idx: Array<[number, number]>): string =>
    idx.map(([i, j]) => dm601Line(pts[i][0], pts[i][1], pts[j][0], pts[j][1], dm601c.green, 1.8)).join('')
  const dots = (pts: Array<[number, number]>): string =>
    pts.map(([x, y]) => dm601Dot(x, y, dm601c.tealInk, 3.4)).join('')
  const famPanel = (x: number, name: string, draw: string, l1: string, l2: string): string =>
    dm601Rect(x, 40, 134, 252, 10, dm601c.panel, 0.45, dm601c.sep, 1.6) +
    dm601Txt(x + 67, 62, name, 13, dm601c.tealInk, 'middle', '700') +
    draw +
    dm601Txt(x + 67, 264, l1, 9.5, dm601c.ink, 'middle', '700') +
    dm601Txt(x + 67, 280, l2, 9, dm601c.mid, 'middle')
  // K4 — all six pairs of four vertices
  const k4 = (cx: number): string => {
    const pts: Array<[number, number]> = [[cx, 106], [cx - 44, 192], [cx + 44, 192], [cx, 158]]
    return drawEdges(pts, pairs(4)) + dots(pts)
  }
  // K5 — all ten pairs of five vertices on a ring
  const k5 = (cx: number): string => {
    const pts = ring(cx, 162, 56, [90, 162, 234, 306, 18])
    return drawEdges(pts, pairs(5)) + dots(pts)
  }
  // C6 — the six cycle edges of a hexagon
  const c6 = (cx: number): string => {
    const pts = ring(cx, 160, 58, [90, 150, 210, 270, 330, 30])
    const idx: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]
    return drawEdges(pts, idx) + dots(pts)
  }
  // W5 — a 4-cycle plus the hub's four spokes
  const w5 = (cx: number): string => {
    const pts: Array<[number, number]> = [[cx - 36, 116], [cx + 36, 116], [cx + 36, 198], [cx - 36, 198], [cx, 157]]
    const idx: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3]]
    return drawEdges(pts, idx) + dots(pts)
  }
  // Q3 — two squares plus four connectors, the cube
  const q3 = (cx: number): string => {
    const pts: Array<[number, number]> = [
      [cx - 32, 112], [cx + 32, 112], [cx + 32, 196], [cx - 32, 196],
      [cx - 13, 142], [cx + 13, 142], [cx + 13, 180], [cx - 13, 180],
    ]
    const idx: Array<[number, number]> = [
      [0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ]
    return drawEdges(pts, idx) + dots(pts)
  }
  parts.push(famPanel(26, 'K₄ — COMPLETE', k4(93), '4 vertices · 6 edges', 'every degree 3'))
  parts.push(famPanel(169, 'K₅ — COMPLETE', k5(236), '5 vertices · 10 edges', 'every degree 4'))
  parts.push(famPanel(312, 'C₆ — CYCLE', c6(379), '6 vertices · 6 edges', 'every degree 2'))
  parts.push(famPanel(455, 'W₅ — WHEEL', w5(522), '5 vertices · 8 edges', 'hub 4 · rim 3'))
  parts.push(famPanel(598, 'Q₃ — CUBE', q3(665), '8 vertices · 12 edges', 'every degree 3'))
  // census strip
  parts.push(dm601Rect(26, 306, 708, 38, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 326, 'the laws: the complete graph Kₙ carries C(n, 2) = n(n − 1) ÷ 2 edges — K₄ 6, K₅ 10, K₆ 15 · the wheel W₅ = hub + C₄: 4 rim edges + 4 spokes = 8', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 356, 'the cycle C₆ is the register: 6 edges, every vertex degree 2 — the wheel wears a cycle on its rim, the cube wears four of them, and Q₃ counts 8 × 3 ÷ 2 = 12 edges by the lemma run backwards', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 368, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the hypercube Q3 alone: 8 bit-string vertices,    */
/* 12 edges joining strings that differ in exactly one bit, the       */
/* 3-regular census with degree sum 24 = 2 × 12                        */
/* ------------------------------------------------------------------ */
const dm601F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE HYPERCUBE Q₃ — VERTICES ARE 3-BIT STRINGS, EDGES FLIP ONE BIT', 12.5, dm601c.ink, 'middle', '700'))
  // left panel — the cube drawing
  parts.push(dm601Rect(26, 38, 430, 340, 10, dm601c.panel, 0.4, dm601c.sep, 1.6))
  parts.push(dm601Txt(241, 58, 'THE CUBE — OUTER FACE, INNER FACE, FOUR CONNECTORS', 10, dm601c.tealInk, 'middle', '700'))
  const outer: Array<[number, number]> = [[150, 108], [390, 108], [390, 300], [150, 300]]
  const inner: Array<[number, number]> = [[238, 158], [330, 158], [330, 262], [238, 262]]
  const cyc: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 0]]
  const conn: Array<[number, number]> = [[0, 0], [1, 1], [2, 2], [3, 3]]
  for (const [i, j] of cyc) parts.push(dm601Line(outer[i][0], outer[i][1], outer[j][0], outer[j][1], dm601c.green, 2.6))
  for (const [i, j] of cyc) parts.push(dm601Line(inner[i][0], inner[i][1], inner[j][0], inner[j][1], dm601c.green, 2.6))
  for (const [i, j] of conn) parts.push(dm601Line(inner[i][0], inner[i][1], outer[j][0], outer[j][1], dm601c.teal, 2.2))
  // labels: inner BL 000, inner TL 001, inner TR 011, inner BR 010
  // outer BL 100, outer TL 101, outer TR 111, outer BR 110
  const lab: Array<[number, number, string, string, number, number]> = [
    [238, 262, '000', 'end', 218, 278], [238, 158, '001', 'end', 218, 150],
    [330, 158, '011', 'start', 350, 150], [330, 262, '010', 'start', 350, 278],
    [150, 300, '100', 'end', 136, 316], [150, 108, '101', 'end', 136, 100],
    [390, 108, '111', 'start', 404, 100], [390, 300, '110', 'start', 404, 316],
  ]
  for (const [x, y, s, , lx, ly] of lab) {
    parts.push(dm601Dot(x, y, dm601c.tealInk, 4))
  }
  for (const [, , s, anchor, lx, ly] of lab) {
    parts.push(dm601Halo(lx, ly, s, 10.5, dm601c.tealInk, anchor, '700'))
  }
  parts.push(dm601Txt(241, 344, 'flip any ONE bit and you land on a neighbour: 000 joins 001, 010, 100', 9, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(241, 364, 'degree 3 at every vertex — 8 × 3 = 24 = 2 × 12 ✓', 9, dm601c.tealInk, 'middle', '700'))
  // right panel — the two-coordinate register
  parts.push(dm601Rect(478, 38, 256, 340, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(606, 58, 'THE TWO-COORDINATE REGISTER', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(606, 86, 'vertices: the 8 strings', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 106, 'of three bits — 000 to 111', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 136, 'edges: two strings joined', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 156, 'exactly when they differ', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 176, 'in EXACTLY one bit', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 206, 'each vertex flips any of its', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 226, '3 bits: 3 neighbours — 3-REGULAR', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 254, 'degree sum 8 × 3 = 24 = 2 × 12', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Badge(606, 288, '8 VERTICES · 12 EDGES · 3-REGULAR', dm601c.panel, dm601c.green, dm601c.green, 8.5))
  parts.push(dm601Txt(606, 320, 'the CS doorstep: Hamming-distance-1 wiring,', 9, dm601c.mid, 'middle'))
  parts.push(dm601Txt(606, 336, 'error-correcting codes, parallel processors', 9, dm601c.mid, 'middle'))
  // census strip
  parts.push(dm601Rect(26, 392, 708, 44, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 412, 'the count, run by the lemma backwards: 8 vertices × 3 edge-ends each = 24 ends, and every edge owns exactly 2 of them — 24 ÷ 2 = 12 edges', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 430, 'the register is honest at every vertex: 000 touches 001, 010 and 100 — flip the last bit, the middle bit, the first bit — and each of the 8 vertices says the same', 9.5, dm601c.tealInk, 'middle'))
  parts.push(dm601Txt(380, 458, 'the doorstep: a d-bit register builds Q_d the same way — d neighbours per vertex, one per bit — the shape the CS shelf wires its processors into', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the complete bipartite graph K(3, 3) drawn: two    */
/* parts of three, every cross pair an edge — 3 × 3 = 9 edges, the     */
/* preview 6.3 owns                                                    */
/* ------------------------------------------------------------------ */
const dm601F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'K(3, 3) — TWO PARTS, EVERY CROSS PAIR AN EDGE: 3 × 3 = 9', 12.5, dm601c.ink, 'middle', '700'))
  // left panel — the drawing
  parts.push(dm601Rect(26, 38, 430, 330, 10, dm601c.panel, 0.4, dm601c.sep, 1.6))
  parts.push(dm601Txt(241, 58, 'THE TWO-CAMP PICTURE — NO EDGE INSIDE A CAMP', 10, dm601c.tealInk, 'middle', '700'))
  const leftCol: Array<[string, number, number]> = [['a₁', 140, 122], ['a₂', 140, 203], ['a₃', 140, 284]]
  const rightCol: Array<[string, number, number]> = [['b₁', 420, 122], ['b₂', 420, 203], ['b₃', 420, 284]]
  for (const [, xa, ya] of leftCol) {
    for (const [, xb, yb] of rightCol) {
      parts.push(dm601Line(xa, ya, xb, yb, dm601c.green, 2))
    }
  }
  for (const [s, x, y] of leftCol) {
    parts.push(dm601Rect(x - 17, y - 15, 34, 30, 8, dm601c.white, 1, dm601c.tealInk, 2.2))
    parts.push(dm601Txt(x, y + 5.5, s, 13, dm601c.ink, 'middle', '700'))
  }
  for (const [s, x, y] of rightCol) {
    parts.push(dm601Rect(x - 17, y - 15, 34, 30, 8, dm601c.white, 1, dm601c.tealInk, 2.2))
    parts.push(dm601Txt(x, y + 5.5, s, 13, dm601c.ink, 'middle', '700'))
  }
  parts.push(dm601Txt(140, 92, 'PART X — 3 vertices', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(420, 92, 'PART Y — 3 vertices', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(241, 330, '3 × 3 = 9 edges — every a meets every b, no a meets a, no b meets b', 9, dm601c.mid, 'middle'))
  // right panel — the law
  parts.push(dm601Rect(478, 38, 256, 330, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(606, 58, 'THE COMPLETE BIPARTITE LAW', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(606, 86, 'K(m, n): parts of sizes m and n', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 112, 'every cross pair an edge:', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 132, 'm × n edges in all', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 160, 'K(3, 3): 3 × 3 = 9 edges', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 188, 'every vertex degree 3', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(606, 216, 'degree sum 18 = 2 × 9 ✓', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Badge(606, 250, 'K(3, 3) — 6 VERTICES · 9 EDGES', dm601c.panel, dm601c.green, dm601c.green, 8.5))
  parts.push(dm601Txt(606, 284, '6.3 owns the theory: matchings,', 9, dm601c.mid, 'middle'))
  parts.push(dm601Txt(606, 300, 'Hall\u2019s theorem, the job assignment', 9, dm601c.mid, 'middle'))
  parts.push(dm601Txt(606, 330, 'two camps, all cross, none inside', 9, dm601c.mid, 'middle'))
  // census strip
  parts.push(dm601Rect(26, 380, 708, 40, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 400, 'the two-camp rule: a BIPARTITE graph splits its vertices into two parts with every edge running between the parts and none within — K(3, 3) is the complete case', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 426, 'the preview is honest: 6.3 builds the whole theory of matchings — which cross edges may be chosen so that every camp member is paired — and this lesson only names the shape and counts its 9 edges', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 438, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the definitions census: the null graph (5          */
/* vertices, 0 edges), the trivial graph (1 vertex), and a            */
/* multigraph with parallel edges and a loop                           */
/* ------------------------------------------------------------------ */
const dm601F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE HONEST REGISTERS — NULL, TRIVIAL, AND THE MULTIGRAPH WITH A LOOP', 12.5, dm601c.ink, 'middle', '700'))
  // panel 1 — the null graph
  parts.push(dm601Rect(26, 40, 224, 264, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(138, 62, 'THE NULL GRAPH', 11.5, dm601c.tealInk, 'middle', '700'))
  const nulls: Array<[string, number, number]> = [['A', 88, 122], ['B', 188, 118], ['C', 138, 170], ['D', 92, 226], ['E', 186, 228]]
  for (const [s, x, y] of nulls) {
    parts.push(dm601Dot(x, y, dm601c.tealInk, 5))
    parts.push(dm601Halo(x + (s === 'A' || s === 'D' ? -14 : 14), y - 10, s, 10, dm601c.ink, 'middle', '700'))
  }
  parts.push(dm601Txt(138, 258, 'V = {A, B, C, D, E}, E = ∅', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(138, 278, '5 vertices · 0 edges · every degree 0', 9, dm601c.mid, 'middle'))
  // panel 2 — the trivial graph
  parts.push(dm601Rect(268, 40, 224, 264, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(380, 62, 'THE TRIVIAL GRAPH', 11.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Dot(380, 168, dm601c.tealInk, 6))
  parts.push(dm601Halo(380, 146, 'v', 11, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 258, 'V = {v}, E = ∅', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 278, '1 vertex · 0 edges — the smallest honest graph', 9, dm601c.mid, 'middle'))
  // panel 3 — the multigraph with parallel edges and a loop
  parts.push(dm601Rect(510, 40, 224, 264, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(622, 62, 'A MULTIGRAPH', 11.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(622, 80, 'PARALLEL EDGES + A LOOP', 9.5, dm601c.tealInk, 'middle', '700'))
  const u: [number, number] = [578, 158], v: [number, number] = [690, 246]
  parts.push(dm601Smooth([[u[0], u[1]], [646, 138], [v[0], v[1]]], dm601c.green, 2.6))
  parts.push(dm601Smooth([[u[0], u[1]], [608, 226], [v[0], v[1]]], dm601c.green, 2.6))
  parts.push(dm601Line(u[0], u[1] - 14, u[0], u[1] - 28, dm601c.orange, 2.4))
  parts.push(`<circle cx="${u[0]}" cy="${u[1] - 44}" r="16" fill="none" stroke="${dm601c.orange}" stroke-width="2.4"/>`)
  parts.push(dm601Rect(u[0] - 15, u[1] - 15, 30, 30, 8, dm601c.white, 1, dm601c.tealInk, 2.2))
  parts.push(dm601Txt(u[0], u[1] + 5.5, 'u', 13, dm601c.ink, 'middle', '700'))
  parts.push(dm601Rect(v[0] - 15, v[1] - 15, 30, 30, 8, dm601c.white, 1, dm601c.tealInk, 2.2))
  parts.push(dm601Txt(v[0], v[1] + 5.5, 'v', 13, dm601c.ink, 'middle', '700'))
  parts.push(dm601Halo(676, 128, 'parallel: two u–v edges', 9, dm601c.green, 'start', '700'))
  parts.push(dm601Halo(548, 96, 'the loop at u', 9, dm601c.orange, 'end', '700'))
  parts.push(dm601Txt(622, 258, 'deg(u) = 1 + 1 + 2 = 4, deg(v) = 2', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(622, 278, 'the loop pays 2 at u — sum 6 = 2 × 3 edges ✓', 9, dm601c.mid, 'middle'))
  // census strip
  parts.push(dm601Rect(26, 318, 708, 40, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 338, 'the honest registers: the null graph — 5 vertices, 0 edges, every degree 0; the trivial graph — 1 vertex, 0 edges; the multigraph — parallel edges counted separately, the loop paying 2 to its own vertex', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 368, 'Königsberg\u2019s seven bridges are a multigraph — two bridges land the same pair of banks, so the register needs parallel edges: 6.4 owns the story, and the simple graph stays this lesson\u2019s default', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the model census as a drawn table: five worlds,    */
/* each with its vertices, its edges and the question it asks          */
/* ------------------------------------------------------------------ */
const dm601F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 18, 'THE MODEL CENSUS — ONE VOCABULARY, FIVE WORLDS, FIVE QUESTIONS', 12.5, dm601c.ink, 'middle', '700'))
  const cell = (x: number, y: number, w: number, h: number, fill: string, op: number): string =>
    dm601Rect(x, y, w, h, 0, fill, op, dm601c.sep, 1.2)
  // header row
  parts.push(cell(26, 40, 130, 32, dm601c.panel, 1))
  parts.push(cell(156, 40, 150, 32, dm601c.panel, 1))
  parts.push(cell(306, 40, 150, 32, dm601c.panel, 1))
  parts.push(cell(456, 40, 278, 32, dm601c.panel, 1))
  parts.push(dm601Txt(91, 61, 'THE MODEL', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(231, 61, 'THE VERTICES', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(381, 61, 'THE EDGES', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(595, 61, 'THE QUESTION IT ASKS', 10, dm601c.tealInk, 'middle', '700'))
  const row = (
    y: number, c1a: string, c1b: string, c2a: string, c2b: string, c3a: string, c3b: string, c4a: string, c4b: string, alt: boolean,
  ): void => {
    const fill = alt ? dm601c.white : dm601c.panel
    const op = alt ? 1 : 0.45
    parts.push(cell(26, y, 130, 62, fill, op))
    parts.push(cell(156, y, 150, 62, fill, op))
    parts.push(cell(306, y, 150, 62, fill, op))
    parts.push(cell(456, y, 278, 62, fill, op))
    parts.push(dm601Txt(91, y + 26, c1a, 9.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(91, y + 46, c1b, 8.5, dm601c.mid, 'middle'))
    parts.push(dm601Txt(231, y + 26, c2a, 9.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(231, y + 46, c2b, 8.5, dm601c.mid, 'middle'))
    parts.push(dm601Txt(381, y + 26, c3a, 9.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(381, y + 46, c3b, 8.5, dm601c.mid, 'middle'))
    parts.push(dm601Txt(595, y + 26, c4a, 9.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(595, y + 46, c4b, 8.5, dm601c.mid, 'middle'))
  }
  row(76, 'social network', 'the friendship register', 'people', 'A, B, C, D, E', 'friendships', 'the 7 edges', 'who is in the room?', 'who bridges two circles?', false)
  row(142, 'road map', 'cities and junctions', 'junctions', 'crossroads, cities', 'roads, bridges', 'streets, highways', 'what is the shortest drive?', '— the 6.6 question', true)
  row(208, 'the web graph', 'pages joined by links', 'web pages', 'every page a vertex', 'hyperlinks', 'one-way follows', 'which page matters most?', 'the ranking question', false)
  row(274, 'dependency graph', 'the build world', 'modules, tasks', 'every job a vertex', 'depends-on edges', 'must-come-before', 'in what order may we build?', 'the scheduling question', true)
  row(340, 'molecule', 'the chemistry register', 'atoms', 'C, H, O, N …', 'chemical bonds', 'the valence edges', 'is it the same substance?', 'the isomer question', false)
  // census strip
  parts.push(dm601Rect(26, 414, 708, 40, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 434, 'one vocabulary, every world: the model chooses what a vertex IS and what an edge MEANS — and once the choice is made, the mathematics is already bought', 9.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(380, 462, 'the CS shelf is the standing customer — Data Structures stores the graph, Algorithms walks it, Operating Systems schedules on it — named, never re-taught', 10, dm601c.ink, 'middle'))
  return dm601Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the degree-sum check on a new 6-vertex         */
/* register: the 6-cycle P–Q–R–S–T–U with the single chord P–S,        */
/* degrees 3, 2, 2, 3, 2, 2, sum 14 = 2 × 7, two odd vertices          */
/* ------------------------------------------------------------------ */
const dm601S1 = (): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 16, 'S1 — THE DEGREE-SUM CHECK: THE 6-CYCLE P–Q–R–S–T–U PLUS THE CHORD P–S', 12, dm601c.ink, 'middle', '700'))
  // left panel — the drawing
  parts.push(dm601Rect(26, 34, 400, 268, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(226, 54, 'THE NEW REGISTER — 6 VERTICES, 7 EDGES', 10, dm601c.tealInk, 'middle', '700'))
  const ring = (a: number): [number, number] => {
    const rad = (a * Math.PI) / 180
    return [226 + 92 * Math.cos(rad), 168 - 82 * Math.sin(rad)]
  }
  const P = ring(90), Q = ring(30), R = ring(-30), S = ring(-90), T = ring(-150), U = ring(150)
  const pts: Record<string, [number, number]> = { P, Q, R, S, T, U }
  const cyc: Array<[string, string]> = [['P', 'Q'], ['Q', 'R'], ['R', 'S'], ['S', 'T'], ['T', 'U'], ['U', 'P']]
  for (const [a, b] of cyc) parts.push(dm601Line(pts[a][0], pts[a][1], pts[b][0], pts[b][1], dm601c.green, 2.6))
  parts.push(dm601Line(P[0], P[1], S[0], S[1], dm601c.orange, 2.6))
  const dTxt: Record<string, string> = { P: '3', Q: '2', R: '2', S: '3', T: '2', U: '2' }
  const dAt: Record<string, [number, number]> = { P: [226, 78], Q: [312, 116], R: [312, 226], S: [226, 268], T: [140, 226], U: [140, 116] }
  const chipAt: Record<string, [number, number]> = { P: [214, 92], Q: [292, 122], R: [292, 218], S: [214, 248], T: [160, 218], U: [160, 122] }
  for (const s of ['P', 'Q', 'R', 'S', 'T', 'U']) {
    const [x, y] = chipAt[s]
    parts.push(dm601Rect(x - 14, y - 14, 28, 28, 8, dm601c.white, 1, dTxt[s] === '3' ? dm601c.red : dm601c.green, 2.2))
    parts.push(dm601Txt(x, y + 5, s, 12, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(dAt[s][0], dAt[s][1], 'deg ' + dTxt[s], 9, dTxt[s] === '3' ? dm601c.red : dm601c.green, 'middle', '700'))
  }
  parts.push(dm601Halo(244, 168, 'the chord P–S', 9, dm601c.orange, 'start', '700'))
  // right panel — the ledger
  parts.push(dm601Rect(446, 34, 288, 268, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(590, 54, 'THE LEDGER', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(590, 80, 'edges: 6 cycle edges + 1 chord = 7', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 108, 'degrees: P 3, Q 2, R 2, S 3, T 2, U 2', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 136, 'sum 3 + 2 + 2 + 3 + 2 + 2 = 14 = 2 × 7 ✓', 10.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 164, 'odd vertices: P and S — TWO, an even count ✓', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 192, 'degree sequence 2, 2, 2, 2, 3, 3', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Badge(590, 226, 'HANDSHAKE LEMMA VERIFIED', dm601c.panel, dm601c.green, dm601c.green, 9))
  parts.push(dm601Txt(590, 258, 'each of the 7 edges paid 2 — the chord pays', 9, dm601c.mid, 'middle'))
  parts.push(dm601Txt(590, 274, '1 at P and 1 at S, lifting both to degree 3', 9, dm601c.mid, 'middle'))
  // census strip
  parts.push(dm601Rect(26, 312, 708, 30, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 332, 'a register the lesson never drew before: the lemma does not care what the graph looks like — 7 edges force the degree sum 14, and the odd count 2 lands even, as the corollary demands', 9.5, dm601c.ink, 'middle', '700'))
  return dm601Svg(760, 352, 'The degree-sum check on the new six-vertex register: a 6-cycle plus one chord, degrees three, two, two, three, two, two, sum fourteen equals two times seven', 'Left panel: a hexagon labelled P, Q, R, S, T, U in cycle order with an orange chord from P to S through the middle. Degree labels: P degree 3, Q degree 2, R degree 2, S degree 3, T degree 2, U degree 2. Right panel: the ledger listing seven edges, the degrees, the sum fourteen equals two times seven, the odd vertices P and S as an even count of two, and the degree sequence two, two, two, two, three, three. A strip confirms the handshake lemma verified.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the K6 edge count walked: six vertices, each   */
/* pairing with five others, 6 × 5 = 30 endpoint-pairs halved to       */
/* C(6, 2) = 15 edges — the extremal witness                           */
/* ------------------------------------------------------------------ */
const dm601S2 = (): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 16, 'S2 — THE K₆ EDGE COUNT, WALKED: 6 × 5 ÷ 2 = C(6, 2) = 15 EDGES', 12, dm601c.ink, 'middle', '700'))
  // left panel — K6 drawn
  parts.push(dm601Rect(26, 34, 380, 268, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(216, 54, 'THE COMPLETE GRAPH K₆ — ALL PAIRS JOINED', 10, dm601c.tealInk, 'middle', '700'))
  const ring = (a: number): [number, number] => {
    const rad = (a * Math.PI) / 180
    return [216 + 100 * Math.cos(rad), 172 - 88 * Math.sin(rad)]
  }
  const kp: Array<[number, number]> = [ring(90), ring(150), ring(210), ring(270), ring(330), ring(30)]
  for (let i = 0; i < 6; i++) {
    for (let j = i + 1; j < 6; j++) {
      parts.push(dm601Line(kp[i][0], kp[i][1], kp[j][0], kp[j][1], dm601c.green, 1.6))
    }
  }
  const klab: Array<[number, number, string]> = [
    [216, 66, '1'], [134, 118, '2'], [134, 218, '3'], [216, 268, '4'], [298, 218, '5'], [298, 118, '6'],
  ]
  kp.forEach(([x, y], i) => {
    parts.push(dm601Dot(x, y, dm601c.tealInk, 4.2))
    parts.push(dm601Halo(klab[i][0] + 0, klab[i][1], String(i + 1), 10, dm601c.ink, 'middle', '700'))
  })
  parts.push(dm601Txt(216, 288, '15 edges — every pair of the 6 vertices joined', 9, dm601c.mid, 'middle'))
  // right panel — the count walked
  parts.push(dm601Rect(426, 34, 308, 268, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(580, 54, 'THE COUNT, WALKED', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(580, 82, 'each vertex pairs with the other 5', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(580, 110, 'first pass: 6 vertices × 5 partners = 30', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(580, 138, 'each edge counted TWICE — once per end', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(580, 166, '30 ÷ 2 = 15 = C(6, 2) = 6 × 5 ÷ 2', 10.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(580, 194, 'degrees all 5; sum 6 × 5 = 30 = 2 × 15 ✓', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Badge(580, 228, 'K₆ — 15 EDGES, THE EXTREMAL WITNESS', dm601c.panel, dm601c.green, dm601c.green, 8.5))
  parts.push(dm601Txt(580, 258, 'an edge needs two DISTINCT endpoints, and', 9, dm601c.mid, 'middle'))
  parts.push(dm601Txt(580, 274, 'C(6, 2) = 15 pairs is all there is to spend', 9, dm601c.mid, 'middle'))
  // census strip
  parts.push(dm601Rect(26, 312, 708, 30, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 332, 'the extremal law: no simple graph on 6 vertices can exceed 15 edges — K₆ spends every available pair, and the handshake lemma audits it: degree sum 30 = 2 × 15', 9.5, dm601c.ink, 'middle', '700'))
  return dm601Svg(760, 352, 'The K6 edge count walked: six vertices on a ring with all fifteen edges drawn, and the halving argument six times five over two', 'Left panel: six vertices labelled one to six on a ring, every pair joined by a green line — fifteen edges. Right panel: the count walked — each vertex pairs with the other five, first pass six times five equals thirty, each edge counted twice once per end, thirty over two equals fifteen which is C of six choose two; degrees all five and the sum thirty equals two times fifteen. A strip states the extremal law: no simple graph on six vertices exceeds fifteen edges.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the party question walked: five people, the    */
/* seven handshakes, the counts 3, 3, 3, 2, 3 — four odd, an even      */
/* number, the corollary in party costume                               */
/* ------------------------------------------------------------------ */
const dm601S3 = (): string => {
  const parts: string[] = []
  parts.push(dm601Txt(380, 16, 'S3 — THE PARTY QUESTION: FIVE PEOPLE, SEVEN HANDSHAKES, FOUR ODD COUNTS', 12, dm601c.ink, 'middle', '700'))
  // left panel — the party as the friendship register
  parts.push(dm601Rect(26, 34, 400, 268, 10, dm601c.panel, 0.45, dm601c.sep, 1.6))
  parts.push(dm601Txt(226, 54, 'THE PARTY — PEOPLE AS VERTICES, HANDSHAKES AS EDGES', 9.5, dm601c.tealInk, 'middle', '700'))
  const pos: Record<string, [number, number]> = {
    A: [106, 112], B: [106, 288], D: [352, 288], E: [352, 112], C: [228, 200],
  }
  const edges: Array<[string, string]> = [
    ['A', 'B'], ['B', 'D'], ['D', 'E'], ['A', 'E'],
    ['A', 'C'], ['B', 'C'], ['C', 'E'],
  ]
  for (const [u, v] of edges) {
    parts.push(dm601Line(pos[u][0], pos[u][1], pos[v][0], pos[v][1], dm601c.green, 2.6))
  }
  const hTxt: Record<string, string> = { A: '3', B: '3', C: '3', D: '2', E: '3' }
  const hAt: Record<string, [number, number]> = {
    A: [66, 112], B: [66, 288], D: [392, 288], E: [392, 112], C: [228, 246],
  }
  for (const s of ['A', 'B', 'C', 'D', 'E']) {
    const [x, y] = pos[s]
    const odd = s !== 'D'
    parts.push(dm601Rect(x - 15, y - 15, 30, 30, 9, odd ? dm601c.panel2 : dm601c.white, 1, odd ? dm601c.red : dm601c.green, 2.2))
    parts.push(dm601Txt(x, y + 5.5, s, 13.5, dm601c.ink, 'middle', '700'))
    parts.push(dm601Txt(hAt[s][0], hAt[s][1], 'shook ' + hTxt[s], 9, odd ? dm601c.red : dm601c.green, 'middle', '700'))
  }
  // right panel — the party ledger
  parts.push(dm601Rect(446, 34, 288, 268, 10, dm601c.white, 0.9, dm601c.sep, 1.6))
  parts.push(dm601Txt(590, 54, 'THE PARTY LEDGER', 10.5, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(590, 80, 'people: A, B, C, D, E', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 102, 'handshakes: the 7 edges — 14 participants', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 130, 'handshake counts: A 3, B 3, C 3, D 2, E 3', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 158, 'odd counts: A, B, C, E — FOUR people', 10.5, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 186, 'an even number — the corollary at work', 10, dm601c.tealInk, 'middle', '700'))
  parts.push(dm601Txt(590, 214, 'sum 14 = 2 × 7: every handshake has', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Txt(590, 232, 'two participants — the lemma in costume', 10, dm601c.ink, 'middle', '700'))
  parts.push(dm601Badge(590, 264, 'THE ODD-SHAKERS ARE ALWAYS EVEN IN NUMBER', dm601c.panel, dm601c.green, dm601c.green, 7.5))
  // census strip
  parts.push(dm601Rect(26, 312, 708, 30, 8, dm601c.panel2, 0.9, dm601c.amber, 1.8))
  parts.push(dm601Txt(380, 332, 'the party question, answered: the number of people who shake hands an odd number of times is even — here four — because handshakes are edges and the odd-vertex corollary never takes a night off', 9.5, dm601c.ink, 'middle', '700'))
  return dm601Svg(760, 352, 'The party question walked: the friendship register as five people and seven handshakes, four people with odd handshake counts, an even number', 'Left panel: the five people A, B, C, D, E as vertices with the seven handshake edges drawn; badge labels read shook three, shook three, shook three, shook two, shook three — the four odd counters marked red, D in green. Right panel: the party ledger listing the people, the seven handshakes with fourteen participants, the handshake counts three, three, three, two, three, the four odd counters A, B, C, E as an even number, and the sum fourteen equals two times seven. A strip states the answer: the number of people shaking hands an odd number of times is always even.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 6.1 — the vocabulary of connections     */
/* ------------------------------------------------------------------ */
export const lessonDm601: Lesson = {
  id: 'dm-graphs-and-their-vocabulary',
  number: '6.1',
  title: 'Graphs and Their Vocabulary',
  concepts: [
    'graph, vertex, edge',
    'the handshake lemma',
    'degree and degree sequence',
    'the special families — complete, cycle, wheel, cube, bipartite',
    'simple versus multigraph',
    'subgraph and the census mindset',
  ],
  objectives: [
    'Define a graph as an ordered pair G = (V, E) — a vertex set with an edge set of two-element subsets — and read the pinned friendship register A, B, C, D, E with its seven edges as sets and as a drawing.',
    'State the handshake lemma, prove it edge by edge — every undirected edge contributes exactly 1 to each of its two endpoints — and verify it on the friendship register, whose degree sum 14 = 2 × 7 the engine pinned before the prose.',
    'Apply the odd-vertex corollary — every graph carries an even number of odd-degree vertices — to the friendship graph\u2019s four odd vertices A, B, C and E, and answer the classic party question from it.',
    'Count the edges of the special families from their laws — K4 6, K5 10, K6 15 by C(n, 2); C6 6; W5 8; Q3 12; K(3, 3) 9 — and audit each family against the handshake lemma, degree sums against edge counts.',
    'Distinguish simple graphs from multigraphs with loops, register the null graph and the trivial graph honestly, define the subgraph, and run the census mindset that counts 1024 labelled simple graphs on five vertices.',
    'Name the model worlds — social networks, road maps, the web graph, dependency graphs, molecules — with their vertices, edges and central questions, and place the CS shelf as the standing customer that consumes them.',
  ],
  prerequisites: ['dm-the-discrete-viewpoint', 'dm-sets-functions-and-sequences-at-work'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The sixth chapter opens the mathematics of connections — the largest chapter of this book, and the doorstep on which computer science lives. The discrete viewpoint of chapter 1 earned its name on finite, countable objects: sets whose elements can be listed, functions whose behaviour can be checked case by case, sequences that can be walked from end to end. Chapter 5 gave those objects their most elastic storage — the relation, a set of ordered pairs, kept as digraphs and zero-one matrices. This chapter gives them their most drawn storage: the graph, a set of points and a set of lines joining them, and it asks the two questions every mathematical structure must face. What holds for ALL such objects at once — laws like the handshake lemma, this lesson\u2019s centrepiece, which every graph obeys without exception? And what are the NAMED shapes — the complete graphs, the cycles, the wheels, the cubes — that recur in every register from examinations to processor wiring? The vocabulary taught here is the working language of five lessons to come and of three shelves beyond: Linear Algebra, whose adjacency matrices return at 6.2; Operations Research, which owns Dijkstra and his algorithm formally; and the CS shelf — Data Structures, Algorithms, Operating Systems — the standing customer this chapter is written for.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the object itself: a graph G = (V, E) — vertices and edges, edges as two-element subsets — with the friendship register pinned as the running example: five friends A, B, C, D, E and seven friendships, the edges AB, AC, BC, BD, CE, DE, AE. Second, the first law: the degree of a vertex, read off the register as A 3, B 3, C 3, D 2, E 3, and the handshake lemma that forces the degree sum 14 = 2 × 7 — proved, not merely stated — with the corollary that the number of odd-degree vertices is always even, witnessed here by exactly four: A, B, C, E. Third, the special families: the complete graphs with the C(n, 2) law (K4 has 6 edges, K5 has 10, K6 has 15), the cycle C6 with 6 edges and every degree 2, the wheel W5 with 5 vertices and 8 edges, the hypercube Q3 with 8 vertices, 12 edges and degree sum 24, and the bipartite preview K(3, 3) with its 9 edges. Fourth, the signature idea: degree sequences (the register\u2019s is 2, 3, 3, 3, 3), subgraphs, and the census mindset that counts 1024 labelled simple graphs on five vertices. Fifth, the models: five worlds — social, road, web, dependency, molecular — one vocabulary. Sixth, the exam shape: the GATE CS register and the chapter arc from representation to Dijkstra.',
    },
    /* -------------------------------------------------------------- */
    /* 1. A GRAPH IS A SET WITH A SET OF PAIRS                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'A Graph Is a Set with a Set of Pairs' },
    {
      kind: 'para',
      text: 'Begin at the definition, and take it slowly, because everything else in the chapter is this sentence wearing a costume. A graph is an ordered pair $G = (V, E)$: a set $V$ of VERTICES — the dots — and a set $E$ of EDGES, where each edge is a two-element subset of $V$. The edge between vertices $A$ and $B$ is the pair $\\{A, B\\}$, usually written simply $AB$: an unordered pair, because the friendship between $A$ and $B$ is one thing, not two. That unorderedness is the whole difference from chapter 5, and it is worth pricing at the door: a relation kept ORDERED pairs, so its arrows ran one way — 1 related to 2 while 2 did not relate back. A graph\u2019s edges have no direction at all. The line joining $A$ and $B$ simply IS; you may read it from either end, and it counts once. This is the set-of-pairs craft the prerequisite lesson Sets, Functions and Sequences at Work banked — membership is all there is — now with the order dropped from each pair.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Graph (the simple register)',
      text: 'A (simple) GRAPH is an ordered pair $G = (V, E)$ where $V$ is a finite nonempty set of VERTICES and $E$ is a set of EDGES, each edge a two-element subset $\\{u, v\\}$ of $V$ with $u \\neq v$. Thus a graph is two lists and nothing more: to know $G$ is to know which vertices exist and which pairs are joined, and every question this chapter asks — degrees, families, traversals, colourings, shortest paths — is a question about those two lists. The word SIMPLE registers the two restrictions in force: at most one edge per pair (no parallel edges), and no edge from a vertex to itself (no loops); both restrictions lift in the multigraph of the next paragraphs.',
    },
    {
      kind: 'para',
      text: 'Pin the running example now, because the whole lesson audits this one register and every number in the run was engine-checked before the prose. Five friends: $A$, $B$, $C$, $D$, $E$. The friendships, read as two-element subsets: $\\{A, B\\}$, $\\{A, C\\}$, $\\{B, C\\}$, $\\{B, D\\}$, $\\{C, E\\}$, $\\{D, E\\}$ and $\\{A, E\\}$ — seven edges, written the house way as AB, AC, BC, BD, CE, DE, AE. So the friendship graph is $G$ with $V = \\{A, B, C, D, E\\}$ and $E$ that seven-element set: five vertices, seven edges, and nothing else — no weights, no directions, no geometry. Note what the register refuses: C and D are not friends (no edge CD), B and E are not friends (no BE), A and D are not friends (no AD). Seven of the ten possible pairs are friendships; three pairs are not. Figure F1 draws the register, and the drawing is worth a slow look — the square A–B–D–E on the outside with C joined to A, B and E within — because that layout will serve again when subgraphs arrive in section four.',
    },
    {
      kind: 'figure',
      caption: 'The friendship graph drawn: five vertices A, B, C, D, E as dots, the seven pinned edges AB, AC, BC, BD, CE, DE, AE as lines — the square A–B–D–E outside, C joined to A, B and E within. Every vertex carries its degree: A 3, B 3, C 3, D 2, E 3. Right, the object written as it actually is — the vertex set V and the edge set E, the degree census, the sum 14 = 2 × 7 and the degree sequence 2, 3, 3, 3, 3 — membership the entire object.',
      svg: dm601F1(
        'The friendship graph drawn: five vertices and the seven pinned edges, with every degree labelled',
        'Left panel: a drawing with five lettered vertex chips — A top-left, B bottom-left, D bottom-right, E top-right, C in the middle. Seven green lines carry the edges AB, AC, BC, BD, CE, DE, AE, each labelled. Degree labels read deg 3 at A, deg 3 at B, deg 3 at C, deg 2 at D, deg 3 at E. Right panel: the object written as sets — V equals A, B, C, D, E; E the seven edges — then the degree census chips A 3, B 3, C 3, D 2, E 3, the sum fourteen equals two times seven, the degree sequence two, three, three, three, three, and the note that four vertices are odd and one, D, is even.',
      ),
    },
    {
      kind: 'para',
      text: 'A word about drawings, because the drawing is where almost every misconception enters. The picture of Figure F1 is not the graph — the graph is the two sets, and the picture is one exhibition of them. The same register can be drawn with the vertices in any positions, the edges as straight or curved lines, and some edges crossing each other: if the line AC is drawn to cross the line BD, no new vertex appears at the crossing, because crossings are artefacts of the picture, not of the edge set. Two vertices are joined exactly when the pair belongs to E, and that is decided by the lists, never by the geometry. This freedom cuts both ways, and the exam register uses both blades: sometimes you are handed a picture and must recover the lists — read off which pairs carry lines; sometimes you are handed the lists and must exhibit a picture — place the dots, join the pairs, and let crossings happen where they may.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The drawing is not the graph',
      text: 'Three traps, all priced on the GATE CS register. (1) A CROSSING IS NOT A VERTEX: two edges that cross in a picture do not create a vertex at the crossing point — vertices exist only where the vertex set says they do. (2) EDGE COUNT IS READ FROM THE LIST, NOT THE PICTURE: with many edges crossing, the eye loses count; the honest census reads the edge set. (3) TWO DRAWINGS CAN BE ONE GRAPH: the friendship register drawn as a pentagon with chords is the SAME graph as Figure F1\u2019s square-with-centre — same five vertices, same seven pairs, one object. The lesson for the exam: when a question says “the graph with vertex set … and edge set …”, believe the sets, not any picture your memory draws.',
    },
    {
      kind: 'para',
      text: 'Now lift the two restrictions honestly, because the world sometimes needs them lifted. A MULTIGRAPH allows PARALLEL EDGES — two or more edges joining the same pair of vertices — and LOOPS, edges of the form $\\{v, v\\}$ that join a vertex to itself. The register that forces the lift is the oldest one in the subject: the city of Königsberg, where two of the seven bridges land the same pair of banks, so the honest model needs two edges between the same two vertices — parallel edges, a multigraph. Lesson 6.4 owns that story and its solution; this lesson only registers that the lift exists, prices its arithmetic, and returns to simple graphs as the standing default. One law travels across the lift unchanged, and it is worth pinning now: in a multigraph, a loop contributes 2 to the degree of its vertex — both ends of the loop land at that vertex — and the handshake lemma of the next section survives exactly because of that convention.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Simple graph, multigraph, loop, parallel edges',
      text: 'A SIMPLE graph has no loops and no parallel edges: each pair of distinct vertices carries at most one edge. A MULTIGRAPH allows both: PARALLEL EDGES are two or more edges with the same endpoints, and a LOOP is an edge joining a vertex to itself. Thus in a multigraph the edge set is a list of endpoint-pairs rather than a set of them — the same pair may appear twice — and a loop $\\{v, v\\}$ pays 2 to the degree of $v$. The friendship register is simple; the Königsberg register is a multigraph; and unless a sentence says otherwise, every graph in this book is simple.',
    },
    {
      kind: 'figure',
      caption: 'The honest registers. Left — the null graph on five vertices: V = {A, B, C, D, E}, E = ∅, every degree 0: the edgeless case, registered, not hidden. Middle — the trivial graph: one vertex, zero edges, the smallest honest graph. Right — a multigraph: two parallel u–v edges and a loop at u; the parallel edges are counted separately, and the loop pays 2 at u, so deg(u) = 4, deg(v) = 2 and the degree sum 6 = 2 × 3 keeps the handshake arithmetic alive.',
      svg: dm601F7(
        'The definitions census: the null graph, the trivial graph, and a multigraph carrying parallel edges and a loop',
        'Three panels. Left: the null graph — five isolated lettered vertices A to E, no lines, labelled five vertices, zero edges, every degree zero. Middle: the trivial graph — one vertex labelled v, no edges. Right: a multigraph with two vertices u and v joined by two distinct curved parallel edges, and an orange loop drawn above u; text notes the loop pays two at u, degrees four and two, and the sum six equals two times three edges. A strip beneath names Königsberg\u2019s seven bridges as a multigraph register whose story lesson 6.4 owns.',
      ),
    },
    {
      kind: 'para',
      text: 'Register the two degenerate cases honestly, because the discrete viewpoint has a standing habit — the edge cases get named, not hidden. The NULL graph is the graph with edges and no edges at all: $V$ nonempty, $E = \\emptyset$ — on five vertices, five isolated dots, every degree 0. It is the empty-register extreme, and it exists so that statements like “every graph has an even number of odd-degree vertices” can be checked against it: zero odd vertices, and zero is even. The TRIVIAL graph is the graph on exactly one vertex: $V = \\{v\\}$, $E = \\emptyset$ — the smallest graph there is, with one vertex of degree 0. Neither register will win a beauty contest, and both will appear in an exam option list precisely because a reader who has never seen them cannot say whether they are graphs at all. They are. The definitions permit them, the theorems hold on them, and the honest answer to “what is the smallest graph?” is the trivial one, not the empty set — the vertex set of a graph is required to be nonempty.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The subject\u2019s two birthdays — Euler 1736, Sylvester 1878',
      text: 'The first theorem of graph theory is a parity argument about degrees: Leonhard Euler\u2019s 1736 memoir on the Königsberg bridges, the Solutio problematis ad geometriam situs pertinentis, settled a walking question by counting how often each land bank was touched by bridges — degrees, though the word did not exist — and found the counts refused the walk. That story, with its verdict, belongs to lesson 6.4; the seed is named here because the handshake lemma is its direct descendant. The WORD arrived far later: James Joseph Sylvester used “graph” in an 1878 note on chemistry and algebra, the vertices and edges already hard at work as atoms and bonds — which is why molecules still sit in the model census of section five. Between those dates the shapes were used, named and counted by everyone from Gauss to Cayley; the vocabulary this lesson teaches is thus about a century and a half old, and the law it leans on hardest is older than the United States.',
    },
    {
      kind: 'para',
      text: 'One more orientation before the first law: what the definition buys. The strength of the graph register is costume-independence — the two sets $V$ and $E$ wear no meaning of their own, so the SAME mathematics serves every world that can name its objects and its connections. People and friendships wear it; cities and roads wear it; web pages and hyperlinks, software modules and dependencies, atoms and bonds — all of it wears it, and section five will census all five worlds in one table. The price of the abstraction is that the vocabulary must be learned cold before the costumes change: vertex, edge, degree, neighbour, subgraph, family. The next section teaches the first and most important measurement a graph offers — how connected a single vertex is — and the law that measurement obeys in every graph ever drawn.',
    },
    /* -------------------------------------------------------------- */
    /* 2. DEGREE AND THE HANDSHAKE LEMMA                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Degree and the Handshake Lemma' },
    {
      kind: 'para',
      text: 'The first measurement a graph offers is local: pick one vertex and ask how connected it is. The answer is the DEGREE — the number of edges that touch the vertex, counted edge by edge. In the friendship register, vertex $A$ is touched by three edges — AB, AC and AE — so $\\deg(A) = 3$; vertex $D$ is touched by two — BD and DE — so $\\deg(D) = 2$. Two registers of the same count: the degree is also the number of NEIGHBOURS a vertex has in a simple graph, because each edge from the vertex lands at exactly one neighbour — $A$\u2019s neighbours are $B$, $C$ and $E$. In a multigraph the two registers come apart — a parallel pair joins a vertex to the same neighbour twice, and a loop joins a vertex to itself — and the degree keeps the honest count of edge-touches, which is the count the coming law needs.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Degree',
      text: 'The DEGREE of a vertex $v$ in a graph $G = (V, E)$, written $\\deg(v)$, is the number of edges that have $v$ as an endpoint — the number of edge-ends incident at $v$. In a simple graph $\\deg(v)$ equals the number of neighbours of $v$; in a multigraph, each parallel edge counts separately and a loop counts TWICE at its own vertex. Thus the degree is the graph\u2019s local census: it asks one vertex how many edge-ends land on it, and the answer is read off the edge list by counting the pairs that contain that vertex — the friendship register reads $\\deg(A) = 3$, $\\deg(B) = 3$, $\\deg(C) = 3$, $\\deg(D) = 2$, $\\deg(E) = 3$.',
    },
    {
      kind: 'para',
      text: 'Read the whole degree census off the friendship register now, vertex by vertex, witnesses named — the discipline that keeps a degree from becoming a guess. Vertex $A$: the edges AB, AC, AE touch it — degree 3. Vertex $B$: the edges AB, BC, BD — degree 3. Vertex $C$: the edges AC, BC, CE — degree 3. Vertex $D$: the edges BD, DE — degree 2, the only vertex not touched by three friendships. Vertex $E$: the edges CE, DE, AE — degree 3. So the five degrees are 3, 3, 3, 2, 3, and the natural next question is already visible in Figure F1\u2019s right panel: what do those numbers add to? The sum is $3 + 3 + 3 + 2 + 3 = 14$ — and the edge count is 7 — and the fact that 14 is exactly twice 7 is not a coincidence of this register. It is the first theorem of the subject, it holds for every graph ever drawn, and its proof is two lines of honest counting.',
    },
    {
      kind: 'example',
      title: 'Illustration — the degree census, read cold',
      steps: [
        'Take the friendship register: $V = \\{A, B, C, D, E\\}$, $E = \\{AB, AC, BC, BD, CE, DE, AE\\}$ — seven edges.',
        'Check each vertex against the edge list: A appears in AB, AC, AE — degree 3; B in AB, BC, BD — degree 3; C in AC, BC, CE — degree 3.',
        'Now the last two: D appears in BD, DE — degree 2; E appears in CE, DE, AE — degree 3.',
        'So, the census: degrees 3, 3, 3, 2, 3 — sum 14, and the degree sequence (sorted) is 2, 3, 3, 3, 3.',
        'Hence four vertices carry odd degrees — A, B, C, E — and one, D, carries the even degree 2: a split the corollary below will explain.',
      ],
      answer: 'Degrees A 3, B 3, C 3, D 2, E 3; sum $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$; degree sequence 2, 3, 3, 3, 3 with exactly four odd-degree vertices (A, B, C, E).',
    },
    {
      kind: 'para',
      text: 'Here is the theorem. Count the edge-ends in a graph two ways: grouped by vertex, that pile of ends IS the degree sum $\\sum_{v \\in V} \\deg(v)$; grouped by edge, each edge owns exactly two ends. The two groupings count the same pile, so they must agree — and the agreement is a law. On the friendship register the vertex grouping totals 14 and the edge grouping totals $2 \\times 7 = 14$: the engine pinned the arithmetic before the prose, and the derivation below proves it in full. The result carries the name every course uses — the HANDSHAKE LEMMA — because of its party costume: if the vertices are people and the edges are handshakes, the lemma says the total number of handshakes experienced, summed over all people, is twice the number of handshakes that happened. Every handshake has two participants; every edge has two ends; the counting is the same counting.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The handshake lemma (the degree-sum formula)',
      text: 'For every graph $G = (V, E)$ — simple or multigraph, any size, any shape — the sum of the vertex degrees is exactly twice the number of edges: $\\sum_{v \\in V} \\deg(v) = 2\\,|E|$. Thus the degree sum is ALWAYS EVEN, whatever the individual degrees do, and it can be computed from either list: add the degrees vertex by vertex, or double the edge count — the two answers never disagree. On the friendship register: $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$. The proof is the double count in the derivation below — every undirected edge contributes exactly 1 to each of its two endpoints, hence exactly 2 to the degree sum.',
    },
    {
      kind: 'derivation',
      title: 'The handshake lemma proved — every edge contributes 1 to each endpoint',
      statement: 'Claim: the degree sum of any graph equals twice its edge count. The argument runs on the friendship register — $3 + 3 + 3 + 2 + 3 = 14 = 2 \\times 7$ — but uses nothing about the register\u2019s shape: each undirected edge contributes exactly 1 to the degree of each of its two endpoints, and so adds exactly 2 to the total.',
      steps: [
        {
          label: 'Set up the double count',
          formula: '\\sum_{v \\in V} \\deg(v)',
          explanation: 'Each degree counts the edge-ends landing at its vertex, so the degree sum counts ENDS — every edge-end in the whole graph, grouped by the vertex it lands on. The pile of ends is fixed; only the grouping is chosen.',
        },
        {
          label: 'One edge, two ends',
          formula: '\\{A, B\\}: \\text{ one end at } A, \\text{ one end at } B',
          explanation: 'Take any edge of the register — AB, say. The pair {A, B} contributes 1 to deg(A), because A is an endpoint; 1 to deg(B), because B is; and to no other degree, because no other vertex is in the pair. Membership in the two-element subset is the entire contribution.',
        },
        {
          label: 'Each edge adds exactly 2',
          formula: '7 \\text{ edges} \\times 2 = 14',
          explanation: 'Seven edges act this way, each contributing 1 at each of its two endpoints — each edge adds exactly 2 to the degree sum. The vertex grouping totals 3 + 3 + 3 + 2 + 3 = 14; the edge grouping totals 7 × 2 = 14; the pile of ends is one pile, counted once grouped by vertex and once grouped by edge.',
        },
        {
          label: 'Nothing used the register',
          formula: '\\sum_{v \\in V} \\deg(v) = 2\\,|E|',
          explanation: 'Nowhere did the argument need five vertices, seven edges, or any shape at all — only that every edge has two endpoints, which is what an undirected edge IS. So the law is completely general: graphs, multigraphs (a loop is one edge with both ends at the same vertex, paying 2 there), any size.',
        },
      ],
      result: 'Hence the handshake lemma: $\\sum_{v \\in V} \\deg(v) = 2\\,|E|$ — on the pinned register, $14 = 2 \\times 7$, engine-verified before a word of this prose was written.',
    },
    {
      kind: 'figure',
      caption: 'The handshake lemma proved as a payment panel. Left — each of the seven edges pays one token at each endpoint: AB pays 1 at A and 1 at B, and so on through AE — fourteen token-payments in all, two per edge. Right — the degree ledger: A collects AB, AC, AE for 3; B collects AB, BC, BD for 3; C collects AC, BC, CE for 3; D collects BD, DE for 2; E collects CE, DE, AE for 3; the sum 3 + 3 + 3 + 2 + 3 = 14, and the verdict 14 = 2 × 7. One pile of edge-ends, two groupings — and they agree because they must.',
      svg: dm601F2(
        'The handshake lemma proof panel: seven edges each paying one token to each endpoint, the ledger totalling fourteen equals two times seven',
        'Left panel: seven rows, one per edge — AB, AC, BC, BD, CE, DE, AE — each row showing an edge chip and two orange payment chips reading pays one at the first endpoint and pays one at the second. Right panel: the degree ledger listing A with AB plus AC plus AE equals three, B with AB plus BC plus BD equals three, C with AC plus BC plus CE equals three, D with BD plus DE equals two, E with CE plus DE plus AE equals three, then the sum three plus three plus three plus two plus three equals fourteen and a verdict badge reading fourteen equals two times seven. A strip beneath states the proof: every undirected edge contributes exactly one to each of its two endpoints, so each edge adds exactly two to the degree sum.',
      ),
    },
    {
      kind: 'para',
      text: 'Pause on the shape of that proof, because the technique outlives the theorem. Counting one pile in two different groupings — here the edge-ends, grouped by vertex and by edge — is DOUBLE COUNTING, the craft the Combinatorics book of this library owns and drills; the handshake lemma is its purest instance, small enough to hold in one breath. The exam register loves the lemma exactly because it converts between two registers that distractors mix: given the edge count, the degree sum is forced ($9$ edges force sum $18$); given the degree sum, the edge count is forced ($24$ forces $12$ edges — the hypercube below will do precisely that); and given both, the lemma audits them. What the lemma forbids is equally valuable: no graph has degree sum 15 with 8 edges, because 15 is odd — and oddness, it turns out, forbids something much stronger about the individual degrees.',
    },
    {
      kind: 'para',
      text: 'That stronger statement is the corollary, and it is the most-quoted parity fact in the subject. Split the degree sum into two parts: the contribution of the even-degree vertices and the contribution of the odd-degree vertices. The even part is even — a sum of even numbers. The whole sum is even, twice the edge count, by the lemma. So the odd part must be even too — even minus even is even. But a sum of odd numbers is even only when the odd numbers come in pairs: one odd number alone is odd, three odd numbers sum to odd, four odd numbers sum to even. Therefore the NUMBER of odd-degree vertices is even — always, in every graph. On the friendship register: the odd degrees sit at A, B, C, E — exactly four of them, an even count — and D alone carries the even degree 2. Figure F3 draws the parity census.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The odd-vertex corollary',
      text: 'Every graph has an EVEN number of odd-degree vertices. Proof: $\\sum \\deg(v) = 2|E|$ is even; the even-degree vertices contribute an even total; so the odd-degree vertices contribute an even total as well, and a sum of odd numbers is even only if there is an even number of them. Thus no graph can carry exactly one odd-degree vertex, or exactly three, or any odd count — the possibilities are 0, 2, 4, 6, … . On the friendship register: exactly four odd-degree vertices, A, B, C and E. In party costume: at any gathering, the number of people who have shaken hands an odd number of times is even — the corollary is why the answer to “an odd number of people shook hands an odd number of times” is always NO.',
    },
    {
      kind: 'figure',
      caption: 'The odd-vertex census. Left — the friendship graph again with the parity coloured: A, B, C and E in red, each carrying an odd degree 3; D in green, carrying the lone even degree 2. Right — the census chips: A odd, B odd, C odd, D even, E odd — an odd count of 4, an even number; the four odd degrees pair off, 3 + 3 = 6 and 3 + 3 = 6, and 6 + 6 + 2 = 14 = 2 × 7 stays even. The corollary in the strip: the odd count can never be 1 or 3 — no graph anywhere carries exactly three odd-degree vertices.',
      svg: dm601F3(
        'The odd-vertex census: the four odd-degree vertices marked in red, D the lone even vertex, the count four — an even number',
        'Left panel: the friendship graph with the four odd vertices A, B, C and E drawn with red-stroked chips and degree labels in red, and D drawn with a green-stroked chip labelled deg 2 in green. Right panel: five census chips reading A degree three odd, B degree three odd, C degree three odd, D degree two even, E degree three odd, then the count odd equals four — an even number — the pairing three plus three and three plus three, and the sum six plus six plus two equals fourteen equals two times seven. A strip beneath states the corollary: no graph carries exactly three odd-degree vertices.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three odd vertices cannot happen — the parity trap',
      text: 'The most reliable wrong option on any graph-theory question list is a degree sequence with an odd number of odd entries. Check parity FIRST: the sequence 1, 1, 1 (three odd) belongs to no graph; neither does 3, 3, 3, 3, 5 (five odd) nor 2, 1, 1, 1 (three odd). The friendship register\u2019s 2, 3, 3, 3, 3 passes — four odd entries, an even count — as do 4, 4, 4, 4 (zero odd) and 1, 1, 2, 2 (two odd). Parity is necessary, not sufficient: a sequence with an even number of odd entries may still fail for other reasons, and lesson 6.2\u2019s isomorphism census will meet some. But the parity test costs three seconds, kills the most popular distractor stone dead, and is the corollary earning its keep at the exam.',
    },
    {
      kind: 'para',
      text: 'Close the section with the classic that every course asks and the corollary answers. THE PARTY QUESTION: at any party, must the number of people who shook hands an odd number of times be even? Model it: people are vertices, handshakes are edges — an undirected edge, because a handshake is mutual, which is exactly why the graph register fits and the directed one does not. The handshake counts are the degrees. The corollary says the number of odd-degree vertices is even, so the number of people with an odd handshake count is even — YES, always, no matter how the party went. Run it on the friendship register as the party: five people, seven handshakes, the counts 3, 3, 3, 2, 3 — four people (A, B, C, E) shook hands an odd number of times, and four is even, as promised. The exercise ladder walks this party in full with a solution figure, and the GATE register asks it in multiple-choice costume.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE SPECIAL FAMILIES                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Special Families' },
    {
      kind: 'para',
      text: 'A handful of graphs earn names, because they recur in every register the subject touches — examinations, processors, molecules, networks — and a named shape is a law you can quote. This section census five families, and every count in it was pinned by the engine before the prose. The COMPLETE graphs $K_n$, which join every pair of vertices and set the ceiling on edge counts. The CYCLES $C_n$, the one-street-around towns, with $C_6$ as the pinned register. The WHEELS $W_n$, a hub wired to a cycle — $W_5$ is hub plus $C_4$, five vertices and eight edges. The HYPERCUBE $Q_3$, the cube, whose eight bit-string vertices carry twelve edges — the computer scientist\u2019s own shape. And the COMPLETE BIPARTITE graphs $K_{m,n}$, the two-camp wiring with $K_{3,3}$ and its nine edges as the preview lesson 6.3 owns. Learn the counts two ways — by the family\u2019s LAW, and by the handshake lemma as auditor — and the exam register\u2019s favourite questions become one-line arithmetic.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The complete graph Kₙ — the C(n, 2) law',
      text: 'The COMPLETE GRAPH $K_n$ is the simple graph on $n$ vertices in which EVERY pair of vertices is joined: the fullest a simple graph can be. Its edge count is the binomial law $\\binom{n}{2} = \\frac{n(n-1)}{2}$ — one edge per pair of distinct vertices, and there are $\\binom{n}{2}$ such pairs. Thus $K_4$ carries $\\binom{4}{2} = 6$ edges, $K_5$ carries $\\binom{5}{2} = 10$, and $K_6$ carries $\\binom{6}{2} = 15$; every vertex of $K_n$ has degree $n - 1$, so the degree sum is $n(n - 1)$, exactly twice the edge count — the handshake lemma auditing the law.',
    },
    {
      kind: 'para',
      text: 'The complete graphs also carry the subject\u2019s first EXREMAL law: no simple graph on $n$ vertices can exceed $\\binom{n}{2}$ edges, because every edge needs two distinct endpoints and there are only $\\binom{n}{2}$ pairs to spend. $K_n$ is the extremal witness — the one graph that spends every pair — so on six vertices the ceiling is $K_6$\u2019s 15 edges: a graph there with 16 edges is not merely unusual, it is IMPOSSIBLE. The exam register prices this constantly: “a simple graph on 6 vertices has at most how many edges?” is a one-liner for $\\binom{6}{2} = \\frac{6 \\times 5}{2} = 15$, and the two standard wrong answers are imported from the wrong census — 30 is the DEGREE SUM of $K_6$ (each of six vertices touches the other five), and 36 is $6 \\times 6$, the size of a matrix, not a pair count. The friendship register sits well under the ceiling, of course: on five vertices the ceiling is $K_5$\u2019s 10 edges, and the register spends 7 of the 10 available pairs, refusing CD, BE and AD.',
    },
    {
      kind: 'figure',
      caption: 'The family gallery: five named shapes drawn small in a row, every count pinned. K₄ — 4 vertices, 6 edges, every degree 3. K₅ — 5 vertices, 10 edges, every degree 4. C₆ — 6 vertices, 6 edges, every degree 2. W₅ — the wheel, hub plus C₄: 5 vertices, 8 edges, hub degree 4 and rim degree 3. Q₃ — the cube: 8 vertices, 12 edges, every degree 3. The strip carries the laws: Kₙ by C(n, 2) = n(n − 1) ÷ 2 — K₄ 6, K₅ 10, K₆ 15; the wheel W₅ = hub + C₄ with 4 rim edges + 4 spokes = 8; Q₃ by 8 × 3 ÷ 2 = 12.',
      svg: dm601F4(
        'The family gallery: the complete graphs K4 and K5, the cycle C6, the wheel W5 and the cube Q3 drawn in a row with every edge count',
        'Five small panels in a row. Panel one: K4 drawn as a triangle with a central vertex, all six edges — labelled four vertices, six edges, every degree three. Panel two: K5 drawn as five vertices on a ring with all ten edges — labelled five vertices, ten edges, every degree four. Panel three: C6 drawn as a hexagon — labelled six vertices, six edges, every degree two. Panel four: W5 drawn as a square with a central hub joined to all four corners — labelled five vertices, eight edges, hub four, rim three. Panel five: Q3 drawn as two nested squares with four connectors — labelled eight vertices, twelve edges, every degree three. A strip beneath states the edge laws for each family.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The cycle Cₙ — the 2-regular register',
      text: 'For $n \\geq 3$, the CYCLE $C_n$ is the graph on vertices $v_1, \\ldots, v_n$ whose edges join consecutive vertices around a ring: $v_1v_2, v_2v_3, \\ldots, v_{n-1}v_n, v_nv_1$ — exactly $n$ edges. Thus every vertex of a cycle has degree exactly 2, and the handshake lemma audits the census at once: the degree sum is $2n$, twice the $n$ edges. The pinned register is $C_6$: six vertices, six edges, every vertex degree 2. The parity of the cycle matters later — an ODD cycle like $C_3$ or $C_5$ is exactly what a bipartite graph cannot contain, the fact lesson 6.3 builds on.',
    },
    {
      kind: 'para',
      text: 'Cycles are the minimal connected shapes with all degrees 2 — one street around a town, no shortcuts, no branches. They will carry three different jobs in this chapter: as the rim of a wheel (this section), as the obstruction theory\u2019s test cases for bipartiteness (6.3: a graph is bipartite exactly when it contains no odd cycle), and as the Euler-circuit candidate of 6.4 — the walk that returns home. For now register the census of the pinned $C_6$: six vertices, six edges, every degree 2, degree sum $6 \\times 2 = 12 = 2 \\times 6$ — the lemma\u2019s quickest verification in the whole lesson, because the degrees are all the same and the arithmetic is one multiplication. That sameness has a name: a graph in which EVERY vertex has the same degree $k$ is called $k$-REGULAR, so $C_6$ is 2-regular, $K_5$ is 4-regular, and the cube of the next paragraphs is 3-regular — the family that carries regularity farthest into computer science.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The wheel Wₙ — hub plus cycle',
      text: 'For $n \\geq 4$, the WHEEL $W_n$ joins one HUB vertex to every vertex of the cycle $C_{n-1}$: $n$ vertices in all, with the $n - 1$ rim edges of the cycle plus $n - 1$ spokes — so $W_n$ carries $2(n - 1)$ edges. Thus the pinned register $W_5$ is the hub plus $C_4$: 5 vertices, and $4 + 4 = 8$ edges — the hub has degree 4 (one spoke per rim vertex), each rim vertex has degree 3 (two rim neighbours plus its spoke), and the degree sum $4 + 3 + 3 + 3 + 3 = 16 = 2 \\times 8$ audits the census. Thus the wheel is one hub away from being 3-regular — and the hypercube is the shape that manages the full regularity.',
    },
    {
      kind: 'para',
      text: 'Now the family that carries the CS doorstep on its back. The HYPERCUBE $Q_3$ is the graph whose vertices are the eight bit-strings of length three — 000, 001, 010, 011, 100, 101, 110, 111 — with an edge joining two strings exactly when they differ in EXACTLY one bit. Look at the register through one vertex\u2019s eyes: the vertex 000 can flip its last bit to reach 001, its middle bit to reach 010, its first bit to reach 100 — three neighbours, one per bit, and that is the whole degree story. Every vertex has exactly 3 neighbours (flip any one of your three bits), so $Q_3$ is 3-REGULAR: 8 vertices, and by the handshake lemma run backwards, $8 \\times 3 = 24$ degree-sum, so $24 \\div 2 = 12$ edges. The engine pinned all three numbers — 8 vertices, 12 edges, 3-regular with degree sum 24 — and Figure F5 draws the cube with every bit-string in place.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The hypercube Q₃ (and Q_d in general)',
      text: 'The HYPERCUBE $Q_d$ has as vertices the bit-strings of length $d$ — the count doubling with every bit, eight of them when $d = 3$ — with an edge joining two strings exactly when they differ in exactly one bit. Thus every vertex has degree $d$ (one neighbour per flippable bit), so $Q_d$ is $d$-REGULAR. For $d = 3$: 8 vertices, each of degree 3, degree sum $8 \\times 3 = 24$, hence $12$ edges by the handshake lemma. Thus $Q_3$ is the cube — eight corners, twelve edges — and the register is the CS doorstep: binary strings, one-bit differences, and the wiring diagram of a parallel processor.',
    },
    {
      kind: 'figure',
      caption: 'The hypercube Q₃ alone: the eight 3-bit strings as vertices — 000, 001, 010, 011, 100, 101, 110, 111 — with twelve edges joining strings that differ in exactly one bit, drawn as the cube (an outer face, an inner face, four connectors). The register read through 000: flip the last bit to reach 001, the middle bit to reach 010, the first bit to reach 100 — degree 3 at every vertex. The census: 8 vertices, 12 edges, 3-regular, degree sum 8 × 3 = 24 = 2 × 12 — the handshake lemma run backwards to COUNT the edges.',
      svg: dm601F5(
        'The hypercube Q3 alone: eight bit-string vertices and twelve edges joining strings that differ in exactly one bit',
        'Left panel: a cube drawing — an outer square with corners labelled 101, 111, 110 and 100, an inner square with corners labelled 001, 011, 010 and 000, and four connector edges joining corresponding corners. Green lines carry the twelve edges. Text notes that flipping any one bit lands on a neighbour, degree three at every vertex, and eight times three equals twenty-four equals two times twelve. Right panel: the two-coordinate register — vertices are the eight strings of three bits, edges join strings differing in exactly one bit, each vertex has three neighbours so the cube is 3-regular, degree sum twenty-four, badge reading eight vertices, twelve edges, 3-regular, and a note naming the CS doorstep. A strip beneath walks the count backwards: twenty-four ends halved by two per edge gives twelve edges.',
      ),
    },
    {
      kind: 'para',
      text: 'Why does a mathematics lesson for computer scientists spend a full figure on one named graph? Because $Q_3$ is not a curiosity — it is a WIRING DIAGRAM. Connect a processor to each bit-string and a wire to each edge, and you have the classic hypercube interconnection network: each processor talks to its $d$ neighbours, the distance between any two processors equals the number of bits their strings differ in — the Hamming distance, as the CS shelf names it in its Digital Logic and coding-theory registers — and the regular degree means no processor is a bottleneck by design. The same shape carries error-correcting codes: strings at Hamming distance 1 are confusable, so code-words are chosen far apart in exactly this graph. The general law scales the register honestly: every added dimension of $Q_d$ doubles the vertex count, every vertex keeps degree $d$, and the edge census is that product halved — one more wire per processor is the whole price of a dimension. That is the census mindset applied to architecture, and it is why the engine pinned the 8-and-12 arithmetic cold.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The complete bipartite graph K(m, n) — the two-camp wiring (the 6.3 preview)',
      text: 'The COMPLETE BIPARTITE GRAPH $K_{m,n}$ splits its vertices into two parts — $m$ in one camp, $n$ in the other — and joins EVERY cross pair, with no edge inside either camp. Thus $K_{m,n}$ carries $m \\times n$ edges, and every vertex in the $m$-camp has degree $n$, every vertex in the $n$-camp degree $m$. The pinned preview is $K_{3,3}$: two camps of three, $3 \\times 3 = 9$ edges, every vertex of degree 3, degree sum $18 = 2 \\times 9$. Thus the two-camp register is the natural home of assignment questions — which is exactly the theory lesson 6.3 owns (matchings and Hall\u2019s theorem); this lesson names the shape, counts its edges, and stops.',
    },
    {
      kind: 'figure',
      caption: 'K(3, 3) drawn: two camps of three vertices — a₁, a₂, a₃ on the left, b₁, b₂, b₃ on the right — with every cross pair joined and no edge inside a camp: 3 × 3 = 9 edges, every vertex degree 3, degree sum 18 = 2 × 9. The law in the side panel: K(m, n) carries m × n edges; the bipartite rule is the two-camp rule — all cross, none inside. The preview is priced honestly: the matching theory — which cross edges may be chosen so everyone is paired — is 6.3\u2019s to build.',
      svg: dm601F6(
        'The complete bipartite graph K(3, 3): two parts of three vertices with all nine cross edges drawn',
        'Left panel: two columns of three lettered vertex chips — a one, a two, a three on the left; b one, b two, b three on the right — with nine green lines joining every left vertex to every right vertex, none within a column. Labels read part X and part Y. Right panel: the complete bipartite law — parts of sizes m and n, every cross pair an edge, m times n edges; K of three and three has nine edges, every vertex degree three, degree sum eighteen equals two times nine; a badge reads six vertices, nine edges; a note hands the matching theory to lesson 6.3. A strip beneath states the two-camp rule.',
      ),
    },
    {
      kind: 'para',
      text: 'Register the bipartite idea now, because two later lessons stand on it. A graph is BIPARTITE when its vertices split into two camps with every edge running between camps and none within — the friendships-of-two-departments shape, the tasks-and-workers shape, the utilities shape. $K_{3,3}$ is the complete case: all possible cross edges, none inside. Two facts preview the theory honestly, both priced as names only. First, the cycles decide bipartiteness: a graph is bipartite exactly when it contains no odd cycle — $C_6$ is bipartite (alternate the camps around the ring), $C_3$ and $C_5$ are not — and lesson 6.3 proves it. Second, the matching question — may the edges be chosen so that every vertex in the smaller camp is paired, no two sharing? — is answered by Hall\u2019s theorem, which 6.3 owns and builds on bipartite registers like the pinned committee graph. This lesson\u2019s duty is only the vocabulary and the count: $K_{m,n}$ has $mn$ edges, and $K_{3,3}$ has 9.',
    },
    {
      kind: 'table',
      caption: 'The special-family census — every register engine-pinned, every row audited by the handshake lemma. Read the table as the exam register will: given a family name, produce the vertex count, the edge count, the degree census and the degree sum — and check the sum is twice the edges before trusting any of it.',
      head: ['the family', 'the register', 'vertices', 'edges', 'degrees', 'degree sum'],
      rows: [
        ['complete $K_n$', '$K_4$', '4', '6 = C(4, 2)', 'all 3', '12 = 2 × 6'],
        ['complete $K_n$', '$K_5$', '5', '10 = C(5, 2)', 'all 4', '20 = 2 × 10'],
        ['complete $K_n$', '$K_6$', '6', '15 = C(6, 2)', 'all 5', '30 = 2 × 15'],
        ['cycle $C_n$', '$C_6$', '6', '6', 'all 2', '12 = 2 × 6'],
        ['wheel $W_n$', '$W_5$ = hub + $C_4$', '5', '8 = 4 + 4', 'hub 4 · rim 3', '16 = 2 × 8'],
        ['hypercube $Q_d$', '$Q_3$', '8', '12', 'all 3 (3-regular)', '24 = 2 × 12'],
        ['bipartite $K_{m,n}$', '$K_{3,3}$', '6', '9 = 3 × 3', 'all 3', '18 = 2 × 9'],
      ],
    },
    {
      kind: 'para',
      text: 'Audit the table once through the lemma, because a law learned on seven registers is a law learned cold. $K_4$: four vertices of degree 3 — sum 12, edges 6. $K_5$: five of degree 4 — sum 20, edges 10. $K_6$: six of degree 5 — sum 30, edges 15. $C_6$: six of degree 2 — sum 12, edges 6. $W_5$: the hub\u2019s 4 plus four rim 3s — sum 16, edges 8. $Q_3$: eight of degree 3 — sum 24, edges 12. $K_{3,3}$: six of degree 3 — sum 18, edges 9. Seven rows, seven agreements, one reason: every edge contributes exactly 1 to each endpoint, so the sum is twice the edges — always. When the exam hands you a family, write its two census lines (degrees and edges) and let the lemma check them against each other; the seconds spent are the cheapest marks the register sells.',
    },
    /* -------------------------------------------------------------- */
    /* 4. DEGREE SEQUENCES AND SUBGRAPHS                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Degree Sequences and Subgraphs' },
    {
      kind: 'para',
      text: 'The five degrees of the friendship register, sorted into a list, form its DEGREE SEQUENCE: $2, 3, 3, 3, 3$. The sequence is the graph\u2019s SIGNATURE — a single line that records how connected every vertex is, sorted so that graphs can be compared at a glance. Signatures are the first thing an examiner reads and the first thing a database computes, because they compress a drawing into a list; and the handshake lemma\u2019s corollary is the first law they obey: a signature must carry an even number of odd entries, which is why the register\u2019s four odd degrees (four threes, one two) pass the parity test while a forged 2, 3, 3, 4 — three odd entries — fails it before any other question is asked.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Degree sequence',
      text: 'The DEGREE SEQUENCE of a graph is the list of its vertex degrees, sorted — usually nondecreasing. Thus the friendship register\u2019s sequence is $2, 3, 3, 3, 3$ (degrees 3, 3, 3, 2, 3, sorted); $K_5$\u2019s is $4, 4, 4, 4, 4$; $C_6$\u2019s is $2, 2, 2, 2, 2, 2$; $W_5$\u2019s is $3, 3, 3, 3, 4$; $Q_3$\u2019s is $3, 3, 3, 3, 3, 3, 3, 3$. Thus the sequence is the sorted degree census — one line per graph — and its first law is parity: the number of odd entries must be even, because the number of odd-degree vertices is.',
    },
    {
      kind: 'para',
      text: 'Price the signature\u2019s power honestly, and its limit. What the sequence DETERMINES: the vertex count (its length), the edge count (half its sum, by the lemma — the register\u2019s sequence sums to 14, so 7 edges), the parity census, the maximum and minimum degrees. What it does NOT determine: the graph itself. Two genuinely different graphs can share one sequence — the classic pair is $C_6$ against two disjoint triangles, both carrying the sequence $2, 2, 2, 2, 2, 2$, yet one connected and one split in two — and the business of telling graphs apart by invariants (the degree sequence being the weakest of seven) is exactly what lesson 6.2\u2019s isomorphism census owns. The honest register for this lesson: the sequence is a signature, not a fingerprint; it rules candidates out faster than any other tool, and it never rules a graph in on its own.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Subgraph',
      text: 'A graph $H = (V\u2032, E\u2032)$ is a SUBGRAPH of $G = (V, E)$ when $V\u2032 \\subseteq V$ and $E\u2032 \\subseteq E$, with every edge of $E\u2032$ carrying both its endpoints inside $V\u2032$. Thus a subgraph is any part of the graph that closes under its own edges: choose some vertices, choose some of the edges among them, and you have drawn a piece of $G$ — the friendship register\u2019s triangle on {A, B, C} is the subgraph with $V\u2032 = \\{A, B, C\\}$ and $E\u2032 = \\{AB, AC, BC\\}$. The extreme cases are honest: $G$ is a subgraph of itself, and the one-vertex subgraph is the smallest.',
    },
    {
      kind: 'para',
      text: 'Run the subgraph census on the friendship register, because the register was built to hold interesting pieces. The TRIANGLE: $V\u2032 = \\{A, B, C\\}$ with edges AB, AC, BC — all three pairs present, a $K_3$ living inside the friendship graph. The SQUARE: $V\u2032 = \\{A, B, D, E\\}$ with edges AB, BD, DE, AE — the four edges of the outer square in Figure F1\u2019s layout, a $C_4$; note honestly that the square runs A–B–D–E and not around any other four of the five vertices, because C–D is not an edge of the register — subgraph edges must be edges OF the graph, not edges the drawing wishes it had. The PATH from C to D: C–E–D, two edges through E. The single edge BD, the single vertex A, the empty edge set on all five vertices — every one a subgraph, because the definition only asks that the pieces belong. And the whole graph is a subgraph of itself, the census\u2019s honest extreme.',
    },
    {
      kind: 'example',
      title: 'Illustration — the subgraph census, read off the register',
      steps: [
        'Take the friendship register and test the triangle on {A, B, C}: the pairs AB, AC, BC all sit in the edge set — so the triangle is a subgraph, a K₃ inside G.',
        'Check the square on {A, B, D, E}: the pairs AB, BD, DE, AE are all edges — a 4-cycle C₄ around the outside of Figure F1\u2019s layout.',
        'Now, test the tempting square on {B, C, D, E} honestly: it needs BC, CD, DE, EB — but CD is not an edge of the register and neither is EB, so that square is NOT a subgraph, whatever the picture suggests.',
        'Take the path C–E–D: CE and DE are both edges — a length-2 path subgraph; and the single edge BD alone is a subgraph too.',
        'Hence the census: at least one triangle, one square, several paths, single edges and vertices — and the whole graph itself; every piece closes under its own edges.',
      ],
      answer: 'Subgraphs found: the triangle {A, B, C} (AB, AC, BC), the square {A, B, D, E} (AB, BD, DE, AE), the path C–E–D, the edge BD, single vertices, and G itself — while the square {B, C, D, E} fails, because CD and EB are not edges of the register.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census mindset — 1024 graphs on five vertices',
      text: 'How many simple graphs are there on five LABELLED vertices — the five friends, every friendship pattern possible? Count by the product machine chapter 1 banked: the candidate pairs are $\\binom{5}{2} = 10$, and each pair is either an edge or not — two independent choices, ten of them, so the census is $2 \\times 2 \\times \\cdots \\times 2$ with TEN factors: 2¹⁰ = 1024 labelled simple graphs on five vertices. The friendship register is one of the 1024; its seven refusals-and-choices sit in the same census. On three labelled vertices the same law gives $\\binom{3}{2} = 3$ pairs and $2 \\times 2 \\times 2 = 8$ graphs — small enough to list by hand, and the level-six exercise ladder walks all eight. The Combinatorics book owns this census craft — the labelled count is its product rule wearing graph clothes, and Cayley\u2019s tree-counting law waits in chapter 7 — priced here as a name, per the no-duplication contract.',
    },
    {
      kind: 'para',
      text: 'Place the census mindset on the chapter arc, because it is the habit that keeps the rest honest. To study graphs, first know how many there are and how they sort: 8 on three labelled vertices, 1024 on five, the families as the named landmarks inside the census, the handshake lemma and its corollary as the laws every member obeys. Lesson 6.2 asks the next natural question — when are two members of the census the SAME graph in different clothes? — and answers it with invariants, the degree sequence being the first one met here. The mindset is the discrete viewpoint of chapter 1 in its final form: list the population, pin the laws, name the landmarks, and only then study the individual. Section five now turns to the worlds this population serves.',
    },
    /* -------------------------------------------------------------- */
    /* 5. MODELS EVERYWHERE                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Models Everywhere' },
    {
      kind: 'para',
      text: 'What earns the vocabulary a whole chapter is the costume trick: the SAME two sets — vertices and edges — model five unrelated worlds, and every theorem of this chapter is automatically a theorem of all five. The model-making move is always the same two decisions: decide what a vertex IS, and decide what an edge MEANS. Once the decisions are made, the mathematics is bought wholesale: the handshake lemma holds in every costume, the families appear as landmarks in every world, and the questions the worlds ask — who connects to whom, what is the shortest route, what may be built first — all become graph questions. The friendship register of this lesson is the social costume on five vertices; the table below censuses five costumes at once, and the paragraphs after it walk each row with its own question named.',
    },
    {
      kind: 'table',
      caption: 'The model census — five worlds, one vocabulary. Read each row as the two model-decisions followed by the question the world asks; every later lesson of this chapter answers one of the questions listed here, and every one is a question about vertices and edges.',
      head: ['the model', 'vertices are …', 'edges are …', 'the question it asks'],
      rows: [
        ['social network', 'people', 'friendships, follows', 'who is in the room? who bridges two circles?'],
        ['road map', 'junctions, cities', 'roads, bridges', 'what is the shortest drive? — the 6.6 question'],
        ['the web graph', 'web pages', 'hyperlinks', 'which page matters most? — the ranking question'],
        ['dependency graph', 'modules, tasks', 'depends-on pairs', 'in what order may we build? — the scheduling question'],
        ['molecule', 'atoms', 'chemical bonds', 'is it the same substance? — the isomer question'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The model census as one drawn table: five worlds, five pairs of model-decisions, five questions. The social network row carries this lesson\u2019s own register — people A, B, C, D, E, friendships the 7 edges; the road map row carries the shortest-drive question that 6.6\u2019s Dijkstra will answer; the web row carries the ranking question; the dependency row carries the build-order question Operating Systems asks; the molecule row carries the isomer question Sylvester\u2019s chemistry wore in 1878. One vocabulary, every world — and the CS shelf named as the standing customer.',
      svg: dm601F8(
        'The model census: five worlds — social network, road map, web graph, dependency graph, molecule — each with its vertices, edges and question',
        'A drawn table with four columns — the model, the vertices, the edges, the question it asks — and five rows. Social network: people joined by friendships, asking who is in the room and who bridges circles. Road map: junctions joined by roads, asking what is the shortest drive, noted as the 6.6 question. The web graph: pages joined by hyperlinks, asking which page matters most. Dependency graph: modules and tasks joined by depends-on edges, asking in what order we may build. Molecule: atoms joined by chemical bonds, asking whether it is the same substance. A strip beneath states that one vocabulary serves every world and names the CS shelf — Data Structures, Algorithms, Operating Systems — as the standing customer.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the rows, because each one is a chapter of some shelf\u2019s book in miniature. The SOCIAL row: the friendship register itself — five people, seven friendships — and the questions are the connector questions: who bridges two circles (C, who joins {A, B} to {E}, is the friendship register\u2019s bridge), how tight is a cluster, how many handshakes does a rumour need. The ROAD row: junctions as vertices, roads as edges — and once weights ride the edges (kilometres, minutes), the shortest-drive question appears, which is exactly what 6.6\u2019s Dijkstra answers; Operations Research owns the algorithm formally, and this book meets it honestly. The WEB row: pages as vertices, hyperlinks as edges — a graph with billions of vertices whose central question, which page matters most, is answered by counting walks on the graph, the census idea at industrial scale. The DEPENDENCY row: software modules as vertices, depends-on pairs as edges — and the build-order question (may the modules be compiled so that every dependency is built first?) is the topological-sort question, the order-world machine from chapter 5\u2019s final lesson arriving in graph costume. The MOLECULE row: atoms as vertices, bonds as edges — the isomer question, same atoms different edges, is the question that first put graphs to work in chemistry, Sylvester\u2019s register of 1878.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The CS shelf is the standing customer',
      text: 'Name the buyers honestly, per the no-duplication contract. DATA STRUCTURES owns the storage craft — the graph as an abstract data type, adjacency lists and adjacency matrices, the two registers lesson 6.2 teaches. ALGORITHMS owns the walks — BFS and DFS, the traversals of 6.4, and the shortest-path machines that end at Dijkstra in 6.6. OPERATING SYSTEMS owns the scheduling — dependency graphs decide build order, resource-allocation graphs expose deadlock, and the parity and census habits of this lesson are the tools the OS questions assume. This book teaches the mathematics those shelves consume; they teach the engineering. Cross-referenced by name, never duplicated — the standing law of the whole library.',
    },
    {
      kind: 'para',
      text: 'One placement paragraph, because the model census is also a map of this book\u2019s shelves. Linear Algebra\u2019s adjacency matrices are the storage the web row needs — a billion-page graph is undrawable but its matrix multiplies — and lesson 6.2 borrows that matrix product to count walks, the cross-reference the positioning contract asks this chapter to make. Operations Research\u2019s network chapter owns Dijkstra and his algorithm formally; 6.6 meets him once, here in his own chapter, honestly. Digital Logic Design\u2019s combinational circuits are a bipartite world — inputs camp and gates camp — that 6.3\u2019s matching theory serves. Combinatorics owns the census questions — the 1024 count, and Cayley\u2019s tree law waiting in chapter 7. The vocabulary is this book\u2019s; the depths are each owner\u2019s; and the exam register below asks exactly the mathematics this lesson has taught.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Graph theory is a heavyweight on the GATE CS register — few topics sell more marks per minute of preparation, because the questions reduce to laws this lesson has already pinned. The register\u2019s three favourite costumes, in order of frequency: handshake-lemma arithmetic (given edges, produce the degree sum, or the reverse); family edge counts (given a named family, produce the edge count from its law); and degree-sum parity (which census is possible, which sequence is forged). Every one of the three is answered by a law stated in a box in this lesson, and every distractor is imported from the wrong register — the degree sum offered where the edge count was asked, the vertex count offered where the edge count was asked, an impossible parity offered as a possible census. The callout below prices all three costumes with the engine\u2019s own numbers; the exercise ladder drills them at levels four and five.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) HANDSHAKE-LEMMA ARITHMETIC: a graph with 9 edges has degree sum $2 \\times 9 = 18$ — the distractors offer 9 (the edge count itself), 27 (edges + vertices, a forged census), 81 (the square of 9, imported from nowhere); the friendship register: 7 edges, sum 14 = 2 × 7; a 12-edge graph: sum 24 — which is also $Q_3$\u2019s degree sum, no coincidence, since $Q_3$ has 12 edges. (2) FAMILY EDGE COUNTS: $K_6$ has $\\binom{6}{2} = 6 \\times 5 \\div 2 = 15$ edges — the distractors offer 30 (the degree sum, six vertices times five), 36 (six times six, a matrix size), 12 ($Q_3$\u2019s census), 6 ($C_6$\u2019s census); $W_5$ = hub + $C_4$ has 5 vertices and 8 edges (4 rim + 4 spokes) — the distractor 10 imports $K_5$\u2019s census; $K_{3,3}$ has 9. (3) PARITY: the number of odd-degree vertices is even — so a degree sequence with three odd entries (1, 1, 1) is impossible on its face, while the friendship register\u2019s 2, 3, 3, 3, 3 (four odd: A, B, C, E) is honest. Check parity first, count pairs second, and both marks are banked.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the exam\u2019s last costume is always the placement question — which lesson owns which machine — and this lesson is the gate to all of them. Lesson 6.2 takes the vocabulary and asks the storage questions: adjacency matrices and adjacency lists, and isomorphism — when are two graphs the same object in different drawings — with the friendship register\u2019s own matrix as the pinned example and Linear Algebra\u2019s product cross-referenced for the walk-counting. Lesson 6.3 takes the bipartite preview of this lesson and builds the assignment theory: matchings, Hall\u2019s theorem, the committee-to-jobs wiring. Lesson 6.4 takes connectivity and the two great walk questions — Euler (every edge once) and Hamilton (every vertex once) — and owns the Königsberg story this lesson promised to 1736. Lesson 6.5 takes drawing itself seriously: planarity, Euler\u2019s formula $V − E + F = 2$, and the colouring questions. Lesson 6.6 meets Dijkstra and answers the road-map row\u2019s shortest-drive question. Five lessons, five machines — and every one of them speaks the vocabulary this lesson taught: vertex, edge, degree, family, subgraph, handshake.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 0, 4, 1, 2]                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the vocabulary, censused',
      items: [
        {
          q: 'The pinned friendship graph has vertex set V = {A, B, C, D, E}. How many edges does its edge set carry, and which are they?',
          options: [
            '7 — the edges AB, AC, BC, BD, CE, DE, AE',
            '5 — one edge per vertex',
            '10 — every pair of the five friends joined',
            '14 — the degree sum of the register',
            '6 — the same count as the cycle C₆',
          ],
          answer: 0,
          explain: 'The engine pinned the register cold: five friends, seven friendships — AB, AC, BC, BD, CE, DE, AE — so option (a) is the census. Option (b) confuses vertices with edges: vertex count 5, edge count 7, different registers. Option (c) is K₅\u2019s census — C(5, 2) = 10, the complete graph where every pair is friends; the register refuses CD, BE and AD. Option (d) imports the degree sum 14, which the handshake lemma forces to equal 2 × 7 — twice the edges, not the edges. Option (e) imports C₆\u2019s 6 edges from the family census; the register carries one more.',
        },
        {
          q: 'The degree of D in the friendship graph — with the witnesses that earn it — is:',
          options: [
            'deg(D) = 2 — the edges BD and DE touch D, and no other edge does',
            'deg(D) = 3 — D sits in friendships with A, B and E',
            'deg(D) = 4 — D touches every other vertex',
            'deg(D) = 1 — only the edge BD touches D',
            'deg(D) = 0 — D is isolated, the register\u2019s null corner',
          ],
          answer: 0,
          explain: 'Scan the edge list AB, AC, BC, BD, CE, DE, AE for the pairs containing D: exactly BD and DE — so deg(D) = 2, the register\u2019s only even degree: option (a). Option (b) hands D the degree that A, B, C and E each carry (3), the census D alone misses. Option (c) would make D a hub of degree 4 — that is W₅\u2019s hub, a different family. Option (d) forgets the edge DE. Option (e) is the null graph\u2019s register — five vertices, 0 edges — not this graph, where D has two friendships.',
        },
        {
          q: 'How many vertices of the friendship graph carry ODD degree — and which vertices are they?',
          options: [
            'none — every degree is even',
            'exactly two — the corollary demands the odds pair off, so two is the only honest count',
            'exactly three — A, B and C',
            'exactly five — every vertex of the register',
            'exactly four — A, B, C and E; D alone is even, at degree 2',
          ],
          answer: 4,
          explain: 'The degrees read A 3, B 3, C 3, D 2, E 3 — four odd (A, B, C, E) and one even (D): option (e). Option (a) describes a census of all-even degrees — K₅\u2019s 4, 4, 4, 4, 4 or the null graph\u2019s five 0s — not this register. Option (b) states the corollary\u2019s floor (the count is even) but hands the wrong number: here the count is 4. Option (c) is impossible on its face — an odd number of odd-degree vertices violates the corollary, the parity trap. Option (d) would need D odd too, but D carries only the two edges BD and DE — degree 2, even.',
        },
        {
          q: 'The complete graph K₅ — its vertex count, edge count and degree census — is:',
          options: [
            '5 vertices, 5 edges, every degree 2',
            '5 vertices, 10 edges, every degree 4',
            '5 vertices, 10 edges, every degree 5',
            '5 vertices, 15 edges, every degree 3',
            '10 vertices, 5 edges, every degree 1',
          ],
          answer: 1,
          explain: 'K₅ joins every pair of its five vertices: C(5, 2) = 5 × 4 ÷ 2 = 10 edges, and each vertex touches the other four — degree 4: option (b). Option (a) is C₅\u2019s census (5 edges around a ring, degree 2). Option (c) pairs the right edge count with a forged degree: no simple graph on 5 vertices has degree 5 — only four partners exist. Option (d) imports K₆\u2019s 15 edges (C(6, 2)) into the five-vertex register. Option (e) inverts the registers — 10 is the edge count here, not a vertex count; the handshake lemma audits (b) at once: 5 × 4 = 20 = 2 × 10.',
        },
        {
          q: 'The wheel W₅ and the hypercube Q₃ — which census is honest for the pair?',
          options: [
            'W₅: 5 vertices, 10 edges; Q₃: 8 vertices, 12 edges',
            'W₅: 6 vertices, 8 edges; Q₃: 8 vertices, 8 edges',
            'W₅: 5 vertices, 8 edges; Q₃: 8 vertices, 12 edges, 3-regular',
            'W₅: 4 vertices, 8 edges; Q₃: 12 vertices, 8 edges',
            'W₅: 5 vertices, 7 edges; Q₃: 8 vertices, 9 edges',
          ],
          answer: 2,
          explain: 'W₅ is a hub joined to every vertex of C₄: 5 vertices and 4 rim edges + 4 spokes = 8 edges; Q₃ has the eight 3-bit strings as vertices, each joined to the three strings one flip away — 12 edges, 3-regular, degree sum 24 = 2 × 12: option (c). Option (a) hands W₅ the 10 edges of K₅ — the complete graph, not the wheel. Option (b) counts 6 vertices for hub + C₄ (which has 5) and shrinks Q₃ to a bare octagon\u2019s 8 edges. Option (d) swaps the two registers\u2019 numbers into each other\u2019s slots. Option (e) lands on the friendship register\u2019s 7 edges and K₃,₃\u2019s 9 — both imported from the wrong families.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Vocabulary Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the definition of a simple graph G = (V, E), then write out V and E for the pinned friendship register and give the vertex and edge counts.',
            solution: [
              'Recall the definition: a simple graph is an ordered pair G = (V, E) — a finite nonempty vertex set V, and an edge set E of two-element subsets of V, at most one per pair, none from a vertex to itself.',
              'Take the register: V = {A, B, C, D, E} — the five friends — so the vertex count is 5.',
              'Check the friendships one pair at a time: AB, AC, BC, BD, CE, DE, AE are in; CD, BE, AD are not — so E = {AB, AC, BC, BD, CE, DE, AE}.',
              'Count: the edge set carries 7 edges of the C(5, 2) = 10 available pairs — three pairs refused.',
            ],
            answer: 'A simple graph is G = (V, E) with V a finite nonempty set and E a set of two-element subsets; the friendship register has V = {A, B, C, D, E} (5 vertices) and E = {AB, AC, BC, BD, CE, DE, AE} (7 edges).',
          },
          {
            q: 'Read the friendship drawing: list the edges touching each vertex, give every degree, and sort the degrees into the register\u2019s degree sequence.',
            solution: [
              'Split the edge list by vertex: A touches AB, AC, AE; B touches AB, BC, BD; C touches AC, BC, CE; D touches BD, DE; E touches CE, DE, AE.',
              'Count each list: deg(A) = 3, deg(B) = 3, deg(C) = 3, deg(D) = 2, deg(E) = 3.',
              'Check the handshake lemma as you go: 3 + 3 + 3 + 2 + 3 = 14 = 2 × 7 — the sum is twice the edge count.',
              'Now, sort nondecreasing: 2, 3, 3, 3, 3 — the register\u2019s degree sequence.',
            ],
            answer: 'Degrees A 3, B 3, C 3, D 2, E 3; the sorted degree sequence is 2, 3, 3, 3, 3; the degree sum 14 = 2 × 7 audits the census.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Verify the handshake lemma on the friendship graph twice: once vertex by vertex (sum the degrees), once edge by edge (each edge contributing 1 to each endpoint) — and confirm both routes reach 14 = 2 × 7.',
            solution: [
              'Take the vertex route: the degrees are 3, 3, 3, 2, 3, so the sum is 3 + 3 + 3 + 2 + 3 = 14.',
              'Take the edge route: each of the 7 edges contributes exactly 1 to each of its two endpoints — 2 per edge, 7 × 2 = 14.',
              'Check the agreement: 14 = 14, and both equal 2 × 7 — the two groupings count the same pile of 14 edge-ends.',
              'Conclude the lemma\u2019s statement: the degree sum is twice the edge count, in this register and in every graph — the proof used only that an undirected edge has two endpoints.',
            ],
            answer: 'Both routes reach 14: vertex by vertex 3 + 3 + 3 + 2 + 3 = 14, edge by edge 7 × 2 = 14 — the handshake lemma $\\sum \\deg(v) = 2|E|$ verified, 14 = 2 × 7.',
          },
          {
            q: 'Count the edges of K₄, K₅ and K₆ by the C(n, 2) law, and state the extremal claim the law proves about simple graphs on 6 vertices.',
            solution: [
              'Recall the law: the complete graph Kₙ joins every pair of its n vertices, so its edge count is C(n, 2) = n(n − 1) ÷ 2.',
              'Run it: C(4, 2) = 4 × 3 ÷ 2 = 6 edges for K₄; C(5, 2) = 5 × 4 ÷ 2 = 10 for K₅; C(6, 2) = 6 × 5 ÷ 2 = 15 for K₆.',
              'Check one by the lemma: K₆ has six vertices of degree 5, sum 30 = 2 × 15 ✓ — the census audits its own count.',
              'Now, state the extremal claim: every edge needs two distinct endpoints, and 6 vertices offer only C(6, 2) = 15 pairs — so no simple graph on 6 vertices can carry more than 15 edges, and K₆ is the unique graph that spends them all.',
            ],
            answer: 'K₄ has 6, K₅ has 10, K₆ has 15 edges — each by C(n, 2) = n(n − 1) ÷ 2 — and no simple graph on 6 vertices can exceed 15 edges, because an edge needs two distinct endpoints and only 15 pairs exist to spend; K₆ is the extremal witness.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Run the subgraph census on the friendship register: exhibit the triangle on {A, B, C}, exhibit the square, and explain honestly why the square runs A–B–D–E and not around {B, C, D, E}.',
            solution: [
              'Take the triangle: the pairs AB, AC, BC are all in E = {AB, AC, BC, BD, CE, DE, AE} — so {A, B, C} with those three edges is a subgraph, a K₃.',
              'Check the square A–B–D–E: the pairs AB, BD, DE, AE are all edges — a 4-cycle C₄ around Figure F1\u2019s outside.',
              'Now, test the tempting square on {B, C, D, E}: it needs BC, CD, DE, EB — but CD is not an edge of the register, and neither is EB.',
              'So, that square fails the definition: a subgraph\u2019s edges must be edges of G, chosen from the edge set, not drawn by wish.',
              'Hence the census: one triangle, one square (A–B–D–E), plus paths such as C–E–D, single edges, single vertices — and G itself.',
            ],
            answer: 'The triangle {A, B, C} (edges AB, AC, BC) and the square {A, B, D, E} (edges AB, BD, DE, AE) are subgraphs; the square {B, C, D, E} is NOT — CD and EB are not edges of the register, so the honest 4-cycle runs A–B–D–E.',
          },
          {
            q: 'A new register: the 6-cycle P–Q–R–S–T–U with the single chord P–S added. Compute all six degrees, verify the handshake lemma, give the degree sequence, and run the odd-vertex census.',
            solution: [
              'Split the edges: the cycle contributes PQ, QR, RS, ST, TU, UP (6 edges) and the chord contributes PS (1 edge) — 7 edges in all.',
              'Take the degrees: P touches Q, U and the chord S — degree 3; Q touches P, R — 2; R touches Q, S — 2; S touches R, T and the chord P — 3; T touches S, U — 2; U touches T, P — 2.',
              'Check the lemma: 3 + 2 + 2 + 3 + 2 + 2 = 14 = 2 × 7 ✓.',
              'Now, sort: the degree sequence is 2, 2, 2, 2, 3, 3.',
              'Hence the odd census: P and S are odd — exactly two, an even count, as the corollary demands; the chord lifted both of its endpoints from 2 to 3.',
            ],
            answer: 'Degrees P 3, Q 2, R 2, S 3, T 2, U 2; sum 14 = 2 × 7 — the lemma verified; degree sequence 2, 2, 2, 2, 3, 3; odd vertices P and S, an even count of two.',
            figures: [
              {
                caption: 'Solved on the figure: the new 6-vertex register — the cycle P–Q–R–S–T–U plus the chord P–S — with all six degrees labelled, the ledger 14 = 2 × 7, the two odd vertices P and S marked, and the sequence 2, 2, 2, 2, 3, 3.',
                svg: dm601S1(),
              },
            ],
          },
          {
            q: 'The wheel W₅ — a hub joined to every vertex of C₄. Compute the degree of the hub and of each rim vertex, verify the handshake lemma, and give the degree sequence.',
            solution: [
              'Split the register: the rim is the 4-cycle (4 edges) and the hub carries 4 spokes — 4 + 4 = 8 edges on 5 vertices.',
              'Take the hub: it is joined to every rim vertex — degree 4.',
              'Take a rim vertex: two rim neighbours plus its spoke — degree 3, and the same holds at all four rim positions.',
              'Check the lemma: 4 + 3 + 3 + 3 + 3 = 16 = 2 × 8 ✓.',
              'So, sorted nondecreasing: the degree sequence is 3, 3, 3, 3, 4 — two odd entries? No: four odd (the rim 3s) plus the even hub 4 — an even number of odd degrees, as the corollary demands.',
            ],
            answer: 'W₅: hub degree 4, each rim vertex degree 3; degree sum 16 = 2 × 8 — the lemma verified; degree sequence 3, 3, 3, 3, 4 (four odd degrees, an even count).',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). A simple graph has 12 edges. The sum of the degrees of all its vertices is: (a) 12 (b) 18 (c) 24 (d) 144 (e) 6. Choose, and refute the four you reject.',
            solution: [
              'Take the lemma: every edge contributes exactly 1 to each of its two endpoints, so the degree sum is twice the edge count.',
              'Run the arithmetic: 2 × 12 = 24 — option (c).',
              'Refute (a): 12 is the edge count itself, the register the question already gave.',
              'Refute (b): 18 is the 9-edge census (2 × 9) imported from a different edge count.',
              'Hence the rest: (d) squares the edge count — 144 is a matrix size, not a degree sum; (e) halves instead of doubles — the reverse conversion (12 would be the edge count of a graph with degree sum 24, which is exactly Q₃\u2019s census: 24 = 2 × 12).',
            ],
            answer: '(c) 24 — by the handshake lemma $\\sum \\deg(v) = 2|E| = 2 \\times 12$; (a) repeats the edge count, (b) imports the 9-edge census, (d) squares the count, (e) halves it — the reverse conversion.',
          },
          {
            q: 'Exam-style (GATE CS register). The number of edges in the complete graph K₆ is: (a) 6 (b) 12 (c) 15 (d) 30 (e) 36. Choose, and refute the four you reject.',
            solution: [
              'Take the law: K₆ joins every pair of its 6 vertices, one edge per pair — C(6, 2) = 6 × 5 ÷ 2.',
              'Run the halving: 30 ÷ 2 = 15 — option (c); the halving is the handshake lemma in disguise (each pair counted from both ends).',
              'Refute (a): 6 is C₆\u2019s edge count, imported from the cycle family.',
              'Refute (b): 12 is Q₃\u2019s census — the 3-regular cube on 8 vertices.',
              'Hence the rest: (d) 30 is the DEGREE SUM of K₆ (six vertices × degree 5) — the lemma\u2019s other register; (e) 36 is 6 × 6, the size of a 6-by-6 adjacency matrix, not a pair count.',
            ],
            answer: '(c) 15 — C(6, 2) = 6 × 5 ÷ 2 = 15 edges; (a) is C₆\u2019s count, (b) is Q₃\u2019s, (d) 30 is the degree sum 6 × 5, (e) 36 is the adjacency matrix\u2019s cell count — the wrong census imported three different ways.',
          },
          {
            q: 'Exam-style (GATE CS register). Which of these degree sequences CANNOT belong to any simple graph? (a) 2, 3, 3, 3, 3 (b) 1, 1, 2, 2 (c) 1, 1, 1, 1 (d) 1, 1, 1 (e) 3, 3, 3, 3. Choose, and refute the four you reject.',
            solution: [
              'Take the parity test first: a graph must carry an EVEN number of odd-degree vertices, by the corollary to the handshake lemma.',
              'Count odd entries: (a) has four (the four 3s), (b) has two (the two 1s), (c) has four, (d) has THREE, (e) has zero.',
              'So, (d) fails parity outright — three odd degrees is impossible in any graph — option (d).',
              'Refute by exhibiting graphs: (a) is the friendship register itself, 2, 3, 3, 3, 3; (b) is the path on four vertices; (c) is two disjoint edges.',
              'Hence (e): 3, 3, 3, 3 is K₄ — the tetrahedron register, four vertices all mutually joined, degree 3 each, sum 12 = 2 × 6 ✓.',
            ],
            answer: '(d) 1, 1, 1 — three odd entries violates the odd-vertex corollary; (a) is the friendship register, (b) the path P₄, (c) two disjoint edges, (e) K₄ — all honest, all with an even number of odd degrees.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). The hypercube Q₃ — its vertex count, edge count, regularity and degree sum, with the register that earns each number:',
            solution: [
              'Take the vertices: the 8 bit-strings of length 3 — 000 to 111 — so 8 vertices.',
              'Take the edges: two strings joined exactly when they differ in one bit — each vertex flips any of its 3 bits, so each has 3 neighbours: 3-regular.',
              'Run the lemma backwards: degree sum 8 × 3 = 24, and each edge owns exactly 2 ends — 24 ÷ 2 = 12 edges.',
              'Check the census against the drawing: the cube — 8 corners, 12 edges, 3 edges meeting at every corner ✓.',
              'Conclude the audit: 24 = 2 × 12 ✓ — the lemma certifies the census, and the CS doorstep (Hamming distance 1 wiring) is the costume.',
            ],
            answer: 'Q₃: 8 vertices (the 3-bit strings), 12 edges (pairs differing in exactly one bit), 3-regular (one neighbour per flippable bit), degree sum 8 × 3 = 24 = 2 × 12 — engine-pinned and lemma-audited.',
          },
          {
            q: 'The classic party question (GATE register): prove that the number of people who shake hands an odd number of times is always even, and run the proof on the friendship register as a party of five.',
            solution: [
              'Model the party: people are vertices, handshakes are edges — a handshake is mutual, so the undirected graph is the honest register.',
              'Take the lemma: every handshake has two participants, so the sum of all handshake counts is twice the number of handshakes — an even number.',
              'Split the sum: the even counters contribute an even total, so the odd counters must contribute an even total too.',
              'Now, count: a sum of odd numbers is even only when the odd numbers pair up — so the NUMBER of odd counters is even, in any party whatever.',
              'Run it on the register: five people, the 7 edges as handshakes, the counts 3, 3, 3, 2, 3 — four odd counters (A, B, C, E), and four is even, as the theorem demanded.',
            ],
            answer: 'The odd-shakers are always even in number: handshake counts are degrees, the degree sum is 2 × (number of handshakes) — even — so the odd degrees pair off; on the friendship party the counts 3, 3, 3, 2, 3 give exactly four odd counters, A, B, C and E.',
            figures: [
              {
                caption: 'Solved on the figure: the party question walked on the friendship register — five people, seven handshakes, the counts 3, 3, 3, 2, 3, the four odd counters A, B, C, E marked, and the ledger 14 = 2 × 7 behind the verdict.',
                svg: dm601S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). What is the largest number of edges a simple graph on 6 vertices can carry, which named graph attains it, and what does the handshake lemma say about a 6-vertex graph in which every vertex has degree 5?',
            solution: [
              'Take the ceiling: every edge needs two distinct endpoints, and 6 vertices offer C(6, 2) = 6 × 5 ÷ 2 = 15 pairs — so at most 15 edges.',
              'Exhibit the witness: K₆, the complete graph that joins every pair — 15 edges, the extremal graph.',
              'Run the degree census of K₆: every vertex touches the other five — degree 5 each, all six vertices.',
              'Check by the lemma: sum 6 × 5 = 30 = 2 × 15 ✓ — the degree sum certifies the edge count.',
              'Conclude the converse reading: a 6-vertex graph with every degree 5 has degree sum 30, hence 30 ÷ 2 = 15 edges — it must BE the extremal graph, K₆: the census pins the shape, not just the count.',
            ],
            answer: 'At most 15 edges (C(6, 2) = 6 × 5 ÷ 2); K₆ attains the bound; and a 6-vertex graph with every vertex of degree 5 has degree sum 30 = 2 × 15, so it carries all 15 possible edges — it is K₆ itself, the extremal witness.',
            figures: [
              {
                caption: 'Solved on the figure: the K₆ edge count walked — six vertices on a ring with all 15 pairs joined, the halving argument 6 × 5 = 30 endpoint-pairs ÷ 2 = 15 edges, and the lemma\u2019s audit 30 = 2 × 15.',
                svg: dm601S2(),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the odd-vertex corollary from the handshake lemma: in any graph, the number of odd-degree vertices is even. Structure the proof exactly as the corollary needs — split, check parity, conclude.',
            solution: [
              'Set up the split: let $O$ be the set of odd-degree vertices and $E\\!v$ the set of even-degree vertices; then $\\sum_{v} \\deg(v) = \\sum_{v \\in E\\!v} \\deg(v) + \\sum_{v \\in O} \\deg(v)$.',
              'Take the even part: a sum of even numbers is even — $\\sum_{v \\in E\\!v} \\deg(v)$ is even.',
              'Take the whole: by the handshake lemma $\\sum_{v} \\deg(v) = 2|E|$, which is even.',
              'Now, subtract: even minus even is even, so $\\sum_{v \\in O} \\deg(v)$ is even.',
              'Conclude by parity of odd summands: a sum of $k$ odd numbers has the parity of $k$ — odd when $k$ is odd, even when $k$ is even — so an even total forces $k$ even: $|O|$ is even, in every graph.',
            ],
            answer: 'Splitting the degree sum into even-degree and odd-degree parts: the even part is even, the whole is $2|E|$ (even) by the handshake lemma, so the odd part is even — and a sum of odd numbers is even only when they number an even count; hence every graph has an even number of odd-degree vertices.',
          },
          {
            q: 'Count the labelled simple graphs on n = 3 vertices honestly — all eight of them — and name the general law the count exhibits.',
            solution: [
              'Take the ground: V = {1, 2, 3}; the candidate pairs are C(3, 2) = 3 — namely 12, 13, 23.',
              'Split the count: each candidate pair is independently an edge or not — 2 choices for 12, 2 for 13, 2 for 23, so $2 \\times 2 \\times 2 = 8$ labelled graphs.',
              'List them by edge count: the null graph (0 edges); three single-edge graphs (12 alone; 13 alone; 23 alone); three two-edge paths (12 and 13; 12 and 23; 13 and 23); and the triangle 12, 13, 23 — 1 + 3 + 3 + 1 = 8.',
              'Check the census against the friendship register\u2019s world: on 5 vertices the same law gives C(5, 2) = 10 pairs and 2¹⁰ = 1024 labelled graphs — the friendship register is one of them.',
              'Hence the general law: on n labelled vertices there are 2 to the power C(n, 2) simple graphs — two independent choices per candidate pair, the product rule of Combinatorics wearing graph clothes.',
            ],
            answer: 'On 3 labelled vertices: C(3, 2) = 3 candidate pairs, each in or out, so 2 × 2 × 2 = 8 graphs — the null graph, three single-edge graphs, three two-edge paths, and the triangle; the general law is 2 to the power C(n, 2) labelled simple graphs (10 pairs → 2¹⁰ = 1024 on five vertices).',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The graph',
      latex: 'G = (V, E), \\qquad E \\subseteq \\big\\{ \\{u, v\\} : u, v \\in V,\\ u \\neq v \\big\\}',
      note: 'A graph is a vertex set plus an edge set of two-element subsets — membership the entire object. The pinned friendship register: V = {A, B, C, D, E}, E = {AB, AC, BC, BD, CE, DE, AE} — 5 vertices, 7 edges, drawn as dots and lines that merely exhibit the two lists.',
    },
    {
      kind: 'formula',
      name: 'The handshake lemma (the degree-sum formula)',
      latex: '\\sum_{v \\in V} \\deg(v) = 2\\,|E|',
      note: 'Every undirected edge contributes exactly 1 to each of its two endpoints, so the degree sum is twice the edge count — always even, whatever the graph. On the friendship register: 3 + 3 + 3 + 2 + 3 = 14 = 2 × 7. The proof is the double count: one pile of edge-ends, grouped by vertex and by edge.',
    },
    {
      kind: 'formula',
      name: 'The odd-vertex corollary',
      latex: '\\big| \\{ v \\in V : \\deg(v) \\text{ is odd} \\} \\equiv 0 \\pmod{2}',
      note: 'The number of odd-degree vertices is even — 0, 2, 4, 6, … — never 1 or 3, because the degree sum is even and the even-degree part contributes even. The friendship register witnesses four odd vertices: A, B, C, E (D alone even, at 2). The party costume: the number of people shaking hands an odd number of times is even.',
    },
    {
      kind: 'formula',
      name: 'The complete-graph law',
      latex: '|E(K_n)| = \\binom{n}{2} = \\frac{n(n-1)}{2}',
      note: 'One edge per pair of distinct vertices: K₄ has 6, K₅ has 10, K₆ has 15. The extremal reading: no simple graph on n vertices exceeds C(n, 2) edges — an edge needs two distinct endpoints, and Kₙ is the unique graph that spends every pair. The friendship register spends 7 of the 10 pairs available on five vertices.',
    },
    {
      kind: 'formula',
      name: 'The family edge census',
      latex: '|E(C_n)| = n, \\qquad |E(W_n)| = 2(n-1), \\qquad |E(K_{m,n})| = mn',
      note: 'The cycle C₆: 6 edges, every degree 2. The wheel W₅ = hub + C₄: 2 × 4 = 8 edges, hub degree 4, rim degree 3, sum 16 = 2 × 8. The complete bipartite K₃,₃: 3 × 3 = 9 edges, every degree 3, sum 18 = 2 × 9 — the 6.3 preview. And the hypercube Q₃: 8 vertices, 12 edges, 3-regular, degree sum 24 = 2 × 12, counted backwards by the lemma.',
    },
    {
      kind: 'formula',
      name: 'The labelled-graph census',
      latex: 'N(n) = \\underbrace{2 \\times 2 \\times \\cdots \\times 2}_{\\binom{n}{2} \\text{ factors}}',
      note: 'On n labelled vertices, each of the C(n, 2) candidate pairs is independently an edge or not: N(3) = 2 × 2 × 2 = 8 graphs, N(5) = 1024 labelled simple graphs — the friendship register one of the 1024. The Combinatorics book owns the census craft; Cayley\u2019s tree-counting law waits in chapter 7.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'graph', def: 'An ordered pair G = (V, E): a finite nonempty vertex set V and an edge set E of two-element subsets of V. The friendship register: V = {A, B, C, D, E}, E = {AB, AC, BC, BD, CE, DE, AE} — 5 vertices, 7 edges. Membership is the entire object; drawings merely exhibit it.' },
        { term: 'vertex', def: 'A point of the graph — an element of V. Vertices are the objects being connected: people, junctions, pages, modules, atoms, bit-strings. The degree of a vertex counts its edge-ends; a vertex of degree 0 is isolated, the null graph\u2019s whole population.' },
        { term: 'edge', def: 'A two-element subset {u, v} of V — an unordered pair, because the connection runs both ways. Seven of the ten pairs on the friendship register\u2019s five vertices are edges; three (CD, BE, AD) are refused. Every edge contributes exactly 1 to each endpoint\u2019s degree — the fact the handshake lemma is made of.' },
        { term: 'degree', def: 'The number of edge-ends at a vertex, written deg(v): the friendship register reads A 3, B 3, C 3, D 2, E 3. In a simple graph the degree equals the neighbour count; in a multigraph a loop pays 2 at its own vertex. The sum of all degrees is twice the edge count — the handshake lemma.' },
        { term: 'the handshake lemma', def: 'For every graph: sum of degrees = 2 × edges. Proof: each undirected edge contributes exactly 1 to each of its two endpoints, so each edge adds exactly 2 to the degree sum. On the friendship register: 14 = 2 × 7. The double-counting craft behind it belongs to Combinatorics; the party costume says every handshake has two participants.' },
        { term: 'degree sequence', def: 'The sorted list of a graph\u2019s degrees: the friendship register\u2019s is 2, 3, 3, 3, 3; K₅\u2019s is 4, 4, 4, 4, 4; C₆\u2019s is 2, 2, 2, 2, 2, 2; W₅\u2019s is 3, 3, 3, 3, 4; Q₃\u2019s is eight 3s. A signature, not a fingerprint: different graphs can share one sequence — 6.2\u2019s isomorphism story.' },
        { term: 'simple graph', def: 'A graph with no loops and no parallel edges: each pair of distinct vertices carries at most one edge. The standing default of this book — the friendship register is simple. The null graph (5 vertices, 0 edges, every degree 0) and the trivial graph (1 vertex) are its honest degenerate registers.' },
        { term: 'multigraph', def: 'A graph with parallel edges (two or more edges joining the same pair) and loops (an edge from a vertex to itself) allowed. A loop pays 2 to its vertex\u2019s degree, and the handshake lemma survives: sum = 2 × total edges still. Königsberg\u2019s seven bridges are the classic multigraph — 6.4 owns the story.' },
        { term: 'subgraph', def: 'H = (V′, E′) with V′ ⊆ V and E′ ⊆ E, every edge of E′ carrying both ends in V′ — any part of the graph that closes under its own edges. The friendship register\u2019s census: the triangle {A, B, C}, the square {A, B, D, E} (AB, BD, DE, AE), the path C–E–D, and G itself.' },
        { term: 'the special families', def: 'The named recurring shapes: complete Kₙ (every pair joined — K₄ 6, K₅ 10, K₆ 15 edges by C(n, 2)); cycle Cₙ (ring, every degree 2 — C₆ the register); wheel Wₙ (hub + Cₙ₋₁ — W₅: 5 vertices, 8 edges); hypercube Q₃ (8 bit-string vertices, 12 edges, 3-regular, degree sum 24); complete bipartite K₃,₃ (two camps of three, 9 edges — the 6.3 preview).' },
        { term: 'k-regular graph', def: 'A graph in which every vertex has the same degree k. C₆ is 2-regular, K₅ is 4-regular, Q₃ is 3-regular — the CS doorstep shape, one neighbour per bit. Regularity makes the handshake lemma a one-liner: degree sum = (vertex count) × k, so edges = (vertex count) × k ÷ 2 — Q₃: 8 × 3 ÷ 2 = 12.' },
        { term: 'the census mindset', def: 'Know the population before the individual: on n labelled vertices there are two-to-the-C(n, 2) simple graphs — 8 on three vertices, 1024 on five — each candidate pair independently in or out, the product rule of Combinatorics wearing graph clothes. The families are the named landmarks inside the census; the laws (handshake, parity) hold on every member.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one defined the object: a graph is a vertex set with an edge set of two-element subsets — the friendship register pinned as V = {A, B, C, D, E}, E = {AB, AC, BC, BD, CE, DE, AE} — with the simple-versus-multigraph register priced, the null and trivial cases named honestly, and Euler\u2019s 1736 seed and Sylvester\u2019s 1878 word placed in the history. Section two measured and proved: degrees A 3, B 3, C 3, D 2, E 3; the handshake lemma — every edge contributes exactly 1 to each endpoint, so the sum is 14 = 2 × 7 — proved by double count; and the odd-vertex corollary, witnessed by exactly four odd vertices, A, B, C, E, with the party question answered in its costume. Section three censused the families: K₄ 6, K₅ 10, K₆ 15 by the C(n, 2) law; C₆ with 6 edges all degree 2; W₅ the hub-plus-C₄ register with 5 vertices and 8 edges; Q₃ with 8 vertices, 12 edges, 3-regular and degree sum 24; K₃,₃ with 9 — every row lemma-audited. Section four took signatures and pieces: the degree sequence 2, 3, 3, 3, 3, the subgraph census with the triangle and the square A–B–D–E, and the census mindset\u2019s 1024 labelled graphs on five vertices. Section five changed costumes: five model worlds, one table, the CS shelf named as the customer. Section six read the exam: three costumes, every number engine-pinned, and the chapter arc named from 6.2\u2019s representations to 6.6\u2019s Dijkstra. The vocabulary is yours; the first law is proved; the families are counted. Lesson 6.2 stores the graph — matrices and lists — and asks which two drawings are the same object; everything it builds stands on the words this lesson taught you to use cold.',
    },
  ],
}
