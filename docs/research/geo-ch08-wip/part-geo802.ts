import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — deep plum family,   */
/* hue-shifted to the constructions chapter)                           */
/* ------------------------------------------------------------------ */
const c82 = {
  ink: '#701a75', // primary text — deep plum ink
  mid: '#a21caf', // mid plum — lines, arcs, axes
  teal: '#0f766e', // captions, secondary structure, bisector strokes
  amber: '#d97706', // construction arcs, motion arrows, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // centres / midpoints / right angles
  green: '#16a34a', // verdicts, bisectors, structure strokes
  panel: '#fae8ff', // plum tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#f5d0fe', // light separators (bar fills)
  faint: '#d8b4fe', // faint dots, grids
  white: '#ffffff',
  paper: '#fdf4ff',
}
const f82 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo82 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo82Txt = (
  x: number, y: number, s: string,
  size = 13, color = c82.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f82}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo82Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c82.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo82Dot = (x: number, y: number, color = c82.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo82Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo82RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c82.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo82Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo82Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo82Circ = (cx: number, cy: number, r: number, color = c82.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** filled sector: math angles m0..m1 in degrees, anticlockwise positive */
const geo82Sector = (
  cx: number, cy: number, r: number, m0: number, m1: number,
  fill: string, fillOp: number,
): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fill}" fill-opacity="${fillOp}"/>`
}

/** equal-length tick marks across a segment at (x, y), segment direction ang (deg) */
const geo82Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 4.5, gap = 5.5): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const vx = -uy, vy = ux
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo82Line(x + ux * o - vx * half, y + uy * o - vy * half, x + ux * o + vx * half, y + uy * o + vy * half, color, 2.2)
  }
  return s
}

const geo82Svg = (w: number, h: number, label: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><title>${label}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g82num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the perpendicular bisector rhombus (AB = 8, r = 5) */
/* ------------------------------------------------------------------ */
const geo82PerpRhombus = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 34, ox = 120, oy = 240
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const A: [number, number] = [px(0), py(0)], B: [number, number] = [px(8), py(0)]
  const C: [number, number] = [px(4), py(3)], D: [number, number] = [px(4), py(-3)]
  const M: [number, number] = [px(4), py(0)]
  parts.push(geo82Txt(320, 24, 'THE PERPENDICULAR BISECTOR AS A RHOMBUS: AB = 8, ARCS r = 5', 13, c82.ink, 'middle', '700'))
  // the two construction arcs (faint), centred A and B, radius 5
  parts.push(geo82Arc(A[0], A[1], 5 * u, (-62 * Math.PI) / 180, (62 * Math.PI) / 180, c82.amber, 2, '5 4'))
  parts.push(geo82Arc(B[0], B[1], 5 * u, ((180 - 62) * Math.PI) / 180, ((180 + 62) * Math.PI) / 180, c82.amber, 2, '5 4'))
  // the rhombus ACBD (order A, C, B, D)
  parts.push(geo82Poly([A, C, B, D], c82.panel, 0.65, c82.sep, 1.6))
  // diagonals
  parts.push(geo82Line(A[0], A[1], B[0], B[1], c82.ink, 3))
  parts.push(geo82Line(C[0], C[1], D[0], D[1], c82.green, 3))
  // the 3-4-5 triangle A-M-C shaded
  parts.push(geo82Poly([A, M, C], c82.panel2, 0.75, c82.sep, 1.4))
  parts.push(geo82RA(M[0], M[1], -1, 0, 0, 1, 12, c82.red))
  // ticks: halves of AB (double orange), halves of CD (double green), side ticks
  parts.push(geo82Tick(px(2), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(6), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(4), py(1.5), 90, c82.green, 2))
  parts.push(geo82Tick(px(4), py(-1.5), 90, c82.green, 2))
  parts.push(geo82Tick(px(2), py(1.5), 36.87, c82.mid, 1))
  parts.push(geo82Tick(px(6), py(1.5), 143.13, c82.mid, 1))
  // dots
  parts.push(geo82Dot(A[0], A[1], c82.ink, 4.5))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 4.5))
  parts.push(geo82Dot(D[0], D[1], c82.ink, 4.5))
  parts.push(geo82Dot(M[0], M[1], c82.red, 4))
  // labels
  parts.push(geo82Txt(A[0] - 12, A[1] + 16, 'A (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(B[0] + 12, B[1] + 16, 'B (8, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(C[0], C[1] - 12, 'C (4, 3)', 12.5, c82.ink))
  parts.push(geo82Txt(D[0], D[1] + 18, 'D (4, −3)', 12.5, c82.ink))
  parts.push(geo82Txt(M[0] + 10, M[1] + 16, 'M (4, 0)', 12, c82.red, 'start'))
  // side annotations
  parts.push(geo82Txt(492, 120, 'all four sides: 5', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(492, 142, 'AC = CB = BD = DA', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(492, 170, 'AB = 8, CD = 6', 11.5, c82.ink, 'start'))
  parts.push(geo82Txt(492, 192, 'diagonals bisect:', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(492, 210, 'AM = MB = 4', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(492, 228, 'CM = MD = 3', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(455, 208, '3–4–5', 11.5, c82.orange, 'middle'))
  parts.push(geo82Txt(320, 414, 'the equal-radii trick: two arcs of ONE radius build the bisecting diagonal', 12, c82.teal))
  return geo82Svg(640, 432, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the angle-bisector rhombus (60° at O, r = 3)       */
/* ------------------------------------------------------------------ */
const geo82AngRhombus = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 46, ox = 130, oy = 400
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const O: [number, number] = [px(0), py(0)]
  const P: [number, number] = [px(3), py(0)]
  const Q: [number, number] = [px(1.5), py(2.5980762)]
  const W: [number, number] = [px(4.5), py(2.5980762)]
  parts.push(geo82Txt(320, 24, 'THE ANGLE BISECTOR AS A RHOMBUS: 60° AT O, MARKS AT r = 3', 13, c82.ink, 'middle', '700'))
  // shaded 60 sector at O
  parts.push(geo82Sector(px(0), py(0), 2.2 * u, 0, 60, c82.panel, 0.6))
  // marking arc (centred O through P and Q) and the two W arcs (faint)
  parts.push(geo82Arc(px(0), py(0), 3 * u, (-18 * Math.PI) / 180, (78 * Math.PI) / 180, c82.amber, 2, '5 4'))
  parts.push(geo82Arc(P[0], P[1], 3 * u, (110 * Math.PI) / 180, (185 * Math.PI) / 180, c82.faint, 2, '4 4'))
  parts.push(geo82Arc(Q[0], Q[1], 3 * u, (-95 * Math.PI) / 180, (-20 * Math.PI) / 180, c82.faint, 2, '4 4'))
  // the rhombus OPWQ
  parts.push(geo82Poly([O, P, W, Q], c82.panel, 0.5, c82.sep, 1.6))
  // rays beyond the marks, PQ, OW
  parts.push(geo82Line(O[0], O[1], px(5.4), py(0), c82.ink, 2.6))
  parts.push(geo82Line(O[0], O[1], px(5.4 * 0.5), py(5.4 * 0.8660254), c82.ink, 2.6))
  parts.push(geo82Line(P[0], P[1], Q[0], Q[1], c82.teal, 2.6))
  parts.push(geo82Line(O[0], O[1], px(5.6 * 0.8660254), py(5.6 * 0.5), c82.green, 2.8, '7 5'))
  // right angle where OW crosses PQ: crossing = midpoint of PQ = (2.25, 1.2990381)
  parts.push(geo82RA(px(2.25), py(1.2990381), 0.8660254, -0.5, -0.5, -0.8660254, 10, c82.red))
  // angle marks at O: 30 + 30
  parts.push(geo82Arc(px(0), py(0), 58, (0 * Math.PI) / 180, (30 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(px(0), py(0), 44, (0 * Math.PI) / 180, (30 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(px(0), py(0), 58, (30 * Math.PI) / 180, (60 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(px(0), py(0), 44, (30 * Math.PI) / 180, (60 * Math.PI) / 180, c82.red, 2))
  // side ticks
  parts.push(geo82Tick(px(1.5), py(0), 0, c82.mid, 1))
  parts.push(geo82Tick(px(0.75), py(1.2990381), 60, c82.mid, 1))
  parts.push(geo82Tick(px(3.75), py(0), 0, c82.mid, 1))
  parts.push(geo82Tick(px(3), py(1.2990381), 120, c82.mid, 1))
  // dots
  parts.push(geo82Dot(O[0], O[1], c82.red, 4.5))
  parts.push(geo82Dot(P[0], P[1], c82.ink, 4.5))
  parts.push(geo82Dot(Q[0], Q[1], c82.ink, 4.5))
  parts.push(geo82Dot(W[0], W[1], c82.green, 4.5))
  // labels
  parts.push(geo82Txt(O[0] - 14, O[1] + 4, 'O', 12.5, c82.red, 'end'))
  parts.push(geo82Txt(P[0] + 4, P[1] + 18, 'P (3, 0)', 12.5, c82.ink))
  parts.push(geo82Txt(Q[0] - 6, Q[1] - 10, 'Q (1.5, 2.598)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(W[0] + 10, W[1] - 8, 'W (4.5, 2.598)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(px(3.6), py(-0.22), 'OP = OQ = PW = WQ = 3', 11.5, c82.mid))
  parts.push(geo82Txt(px(2.62), py(1.62), 'PQ = 3', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(px(1.32), py(0.5), '30°', 11.5, c82.red))
  parts.push(geo82Txt(px(1.5), py(0.95), '30°', 11.5, c82.red))
  parts.push(geo82Txt(320, 428, 'W completes the rhombus: diagonal OW bisects and crosses PQ at right angles', 12, c82.teal))
  return geo82Svg(640, 448, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the locus: equidistant from A and B                */
/* ------------------------------------------------------------------ */
const geo82LocusEnds = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 30, ox = 110, oy = 230
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const A: [number, number] = [px(0), py(0)], B: [number, number] = [px(8), py(0)]
  const M: [number, number] = [px(4), py(0)]
  const X1: [number, number] = [px(4), py(2.5)], X2: [number, number] = [px(4), py(0)], X3: [number, number] = [px(4), py(-2.2)]
  const Xoff: [number, number] = [px(6.5), py(1.8)]
  parts.push(geo82Txt(320, 24, 'THE LOCUS READING: THE BISECTOR IS THE WHOLE EQUIDISTANT LINE', 13, c82.ink, 'middle', '700'))
  // the line through M (the bisector)
  parts.push(geo82Line(M[0], M[1] - 150, M[0], M[1] + 150, c82.green, 2.6, '7 5'))
  // equal dashed pairs from the three on-line samples
  for (const X of [X1, X2, X3]) {
    parts.push(geo82Line(A[0], A[1], X[0], X[1], c82.mid, 1.8, '4 4'))
    parts.push(geo82Line(B[0], B[1], X[0], X[1], c82.mid, 1.8, '4 4'))
  }
  // unequal pair from the off-line point
  parts.push(geo82Line(A[0], A[1], Xoff[0], Xoff[1], c82.orange, 1.8, '4 4'))
  parts.push(geo82Line(B[0], B[1], Xoff[0], Xoff[1], c82.orange, 1.8, '4 4'))
  // base segment
  parts.push(geo82Line(A[0], A[1], B[0], B[1], c82.ink, 3))
  parts.push(geo82Tick(px(2), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(6), py(0), 0, c82.orange, 2))
  parts.push(geo82RA(M[0], M[1], -1, 0, 0, 1, 11, c82.red))
  // dots
  parts.push(geo82Dot(A[0], A[1], c82.ink, 4.5))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(M[0], M[1], c82.red, 4))
  for (const X of [X1, X2, X3]) parts.push(geo82Dot(X[0], X[1], c82.green, 4))
  parts.push(geo82Dot(Xoff[0], Xoff[1], c82.orange, 4))
  // labels
  parts.push(geo82Txt(A[0] - 10, A[1] + 16, 'A (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(B[0] + 10, B[1] + 16, 'B (8, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(M[0] + 8, M[1] + 16, 'M', 12, c82.red, 'start'))
  parts.push(geo82Txt(X1[0] - 10, X1[1] - 6, 'X₁', 12, c82.green, 'end'))
  parts.push(geo82Txt(X3[0] - 10, X3[1] + 14, 'X₃', 12, c82.green, 'end'))
  parts.push(geo82Txt(Xoff[0] + 10, Xoff[1] - 4, 'X off the line', 12, c82.orange, 'start'))
  // legend
  parts.push(geo82Txt(400, 96, 'each X on the line:', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(400, 116, 'XA = XB (equal dashes)', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(400, 140, 'X off the line:', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(400, 160, 'XA = 6.7446, XB = 2.3431', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(400, 190, 'the line x = 4 carries', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(400, 210, 'ALL of them, forever:', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(400, 230, 'd² = 16 + y² both ways', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(320, 400, 'forward: on the line ⇒ equal; converse: equal ⇒ on the line', 12, c82.teal))
  return geo82Svg(640, 418, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — I.11: erecting a perpendicular, the 60+60 walk     */
/* ------------------------------------------------------------------ */
const geo82Erect = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 80, cx = 320, cy = 385
  const E: [number, number] = [cx - u, cy], F: [number, number] = [cx + u, cy]
  const G: [number, number] = [cx - u / 2, cy - (u * Math.sqrt(3)) / 2]
  const H: [number, number] = [cx + u / 2, cy - (u * Math.sqrt(3)) / 2]
  const K: [number, number] = [cx, cy - u * 1.9568966]
  parts.push(geo82Txt(320, 24, 'I.11 — ERECTING A PERPENDICULAR: THE 60° + 60° WALK', 13, c82.ink, 'middle', '700'))
  // the line and the marking arc centred C
  parts.push(geo82Line(cx - 140, cy, cx + 140, cy, c82.ink, 2.8))
  parts.push(geo82Arc(cx, cy, u, (20 * Math.PI) / 180, (-200 * Math.PI) / 180, c82.amber, 2.2, '6 4'))
  // equal-radius arcs from E and F (through G, C and H, C)
  parts.push(geo82Arc(E[0], E[1], u, (-115 * Math.PI) / 180, (0 * Math.PI) / 180, c82.mid, 1.8, '4 4'))
  parts.push(geo82Arc(F[0], F[1], u, (180 * Math.PI) / 180, (295 * Math.PI) / 180, c82.mid, 1.8, '4 4'))
  // equal-radius arcs from G and H meeting at K
  parts.push(geo82Arc(G[0], G[1], 1.2 * u, (-100 * Math.PI) / 180, (-25 * Math.PI) / 180, c82.faint, 1.8, '4 4'))
  parts.push(geo82Arc(H[0], H[1], 1.2 * u, (-155 * Math.PI) / 180, (-80 * Math.PI) / 180, c82.faint, 1.8, '4 4'))
  // walk segments CG, CH and the dashed GK, HK
  parts.push(geo82Line(cx, cy, G[0], G[1], c82.amber, 2.2))
  parts.push(geo82Line(cx, cy, H[0], H[1], c82.amber, 2.2))
  parts.push(geo82Line(G[0], G[1], K[0], K[1], c82.mid, 1.8, '4 4'))
  parts.push(geo82Line(H[0], H[1], K[0], K[1], c82.mid, 1.8, '4 4'))
  // the perpendicular CK
  parts.push(geo82Line(cx, cy, K[0], K[1], c82.green, 3))
  // angle marks at C: 60 between E and G, 30 between G and K, 30 between K and H, 60 between H and F
  parts.push(geo82Arc(cx, cy, 30, (180 * Math.PI) / 180, (120 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(cx, cy, 20, (120 * Math.PI) / 180, (90 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(cx, cy, 20, (90 * Math.PI) / 180, (60 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(cx, cy, 30, (60 * Math.PI) / 180, (0 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82RA(cx, cy, 0, -1, 1, 0, 13, c82.red))
  // dots
  parts.push(geo82Dot(cx, cy, c82.red, 4.5))
  parts.push(geo82Dot(E[0], E[1], c82.ink, 4.5))
  parts.push(geo82Dot(F[0], F[1], c82.ink, 4.5))
  parts.push(geo82Dot(G[0], G[1], c82.ink, 4))
  parts.push(geo82Dot(H[0], H[1], c82.ink, 4))
  parts.push(geo82Dot(K[0], K[1], c82.green, 4.5))
  // labels
  parts.push(geo82Txt(cx - 10, cy + 18, 'C (0, 0)', 12.5, c82.red, 'end'))
  parts.push(geo82Txt(E[0] - 6, E[1] + 18, 'E (−1, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(F[0] + 6, F[1] + 18, 'F (1, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(G[0] - 10, G[1] - 6, 'G', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(H[0] + 10, H[1] - 6, 'H', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(K[0], K[1] - 12, 'K (0, 1.957)', 12.5, c82.green))
  // annotation column (start-anchored, x = 470)
  parts.push(geo82Txt(470, 130, '60° + 60° marks', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(470, 152, 'two equilateral pairs', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(470, 180, 'SSS halves 60°:', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(470, 202, '30° + 30° at C', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(470, 230, '60° + 30° = 90°', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(470, 258, 'CK ⊥ line at C', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(320, 452, 'C is the free midpoint of EF; CK is the perpendicular — protractor never used', 12, c82.teal))
  return geo82Svg(640, 470, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — I.12: dropping a perpendicular, equal arcs r = 5   */
/* ------------------------------------------------------------------ */
const geo82Drop = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 34, ox = 100, oy = 370
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const X1: [number, number] = [px(0), py(0)], X2: [number, number] = [px(6), py(0)]
  const M: [number, number] = [px(3), py(0)], P: [number, number] = [px(3), py(4)]
  parts.push(geo82Txt(320, 24, 'I.12 — DROPPING A PERPENDICULAR: THE EQUAL-ARCS METHOD', 13, c82.ink, 'middle', '700'))
  // the two radius-5 arcs through P
  parts.push(geo82Arc(X1[0], X1[1], 5 * u, (-55 * Math.PI) / 180, (0 * Math.PI) / 180, c82.amber, 2.2, '6 4'))
  parts.push(geo82Arc(X2[0], X2[1], 5 * u, (180 * Math.PI) / 180, (235 * Math.PI) / 180, c82.amber, 2.2, '6 4'))
  // the line and the segments
  parts.push(geo82Line(px(-1.8), py(0), px(7.8), py(0), c82.ink, 2.8))
  parts.push(geo82Line(X1[0], X1[1], P[0], P[1], c82.mid, 2.2, '5 4'))
  parts.push(geo82Line(X2[0], X2[1], P[0], P[1], c82.mid, 2.2, '5 4'))
  parts.push(geo82Line(M[0], M[1], P[0], P[1], c82.green, 3))
  parts.push(geo82RA(M[0], M[1], -1, 0, 0, -1, 12, c82.red))
  // ticks: single on the two equal arcs' chords, double on the bisected halves
  parts.push(geo82Tick(px(1.5), py(2), 53.13, c82.mid, 1))
  parts.push(geo82Tick(px(4.5), py(2), 126.87, c82.mid, 1))
  parts.push(geo82Tick(px(1.5), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(4.5), py(0), 0, c82.orange, 2))
  // dots
  parts.push(geo82Dot(X1[0], X1[1], c82.ink, 4.5))
  parts.push(geo82Dot(X2[0], X2[1], c82.ink, 4.5))
  parts.push(geo82Dot(M[0], M[1], c82.red, 4))
  parts.push(geo82Dot(P[0], P[1], c82.ink, 4.5))
  // labels
  parts.push(geo82Txt(X1[0] - 6, X1[1] + 18, 'X₁ (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(X2[0] + 6, X2[1] + 18, 'X₂ (6, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(M[0] + 8, M[1] + 18, 'M (3, 0)', 12.5, c82.red, 'start'))
  parts.push(geo82Txt(P[0], P[1] - 12, 'P (3, 4)', 12.5, c82.ink))
  parts.push(geo82Txt(M[0] - 10, M[1] - 40, 'PM = 4', 11.5, c82.green, 'end'))
  parts.push(geo82Txt(px(1.5), py(0) + 32, 'XM = 3', 11.5, c82.orange))
  // annotation column (start-anchored, x = 400)
  parts.push(geo82Txt(400, 150, 'PX₁ = PX₂ = 5:', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(400, 172, 'equal arcs through P', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(400, 200, 'M is the free midpoint', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(400, 222, 'of X₁X₂ — the foot', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(400, 250, 'PM ⊥ line at M', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(400, 272, 'the 3–4–5 again', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(320, 428, 'the rhombus X₁ P X₂ P′ hides behind the arcs: its diagonal PM is the drop', 12, c82.teal))
  return geo82Svg(640, 448, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the bisector locus: equidistant from the SIDES     */
/* ------------------------------------------------------------------ */
const geo82LocusSides = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 60, ox = 100, oy = 340
  const px = (t: number, a: number): [number, number] => [ox + t * u * Math.cos((a * Math.PI) / 180), oy - t * u * Math.sin((a * Math.PI) / 180)]
  const O: [number, number] = [ox, oy]
  const X1: [number, number] = px(2.2, 30), X2: [number, number] = px(4.2, 30)
  const F1a: [number, number] = px(2.2 * Math.cos((30 * Math.PI) / 180), 0)
  const F1b: [number, number] = px(2.2 * Math.cos((30 * Math.PI) / 180), 60)
  const F2a: [number, number] = px(4.2 * Math.cos((30 * Math.PI) / 180), 0)
  const F2b: [number, number] = px(4.2 * Math.cos((30 * Math.PI) / 180), 60)
  parts.push(geo82Txt(320, 24, 'THE BISECTOR LOCUS: POINTS ON OW ARE EQUIDISTANT FROM THE SIDES', 13, c82.ink, 'middle', '700'))
  // the two sides and the bisector
  parts.push(geo82Line(px(0, 0)[0], px(0, 0)[1], px(5.2, 0)[0], px(5.2, 0)[1], c82.ink, 2.8))
  parts.push(geo82Line(px(0, 60)[0], px(0, 60)[1], px(5.2, 60)[0], px(5.2, 60)[1], c82.ink, 2.8))
  parts.push(geo82Line(px(0, 30)[0], px(0, 30)[1], px(5.6, 30)[0], px(5.6, 30)[1], c82.green, 2.8, '7 5'))
  // shaded sector
  parts.push(geo82Sector(ox, oy, 1.6 * u, 0, 60, c82.panel, 0.55))
  // drops from X1 and X2 to both sides (dashed), with right-angle marks
  for (const [X, Fa, Fb] of [[X1, F1a, F1b], [X2, F2a, F2b]] as Array<[[number, number], [number, number], [number, number]]>) {
    parts.push(geo82Line(X[0], X[1], Fa[0], Fa[1], c82.mid, 1.8, '4 4'))
    parts.push(geo82Line(X[0], X[1], Fb[0], Fb[1], c82.mid, 1.8, '4 4'))
    parts.push(geo82RA(Fa[0], Fa[1], 0, -1, 1, 0, 10, c82.red))
    parts.push(geo82RA(Fb[0], Fb[1], 0.5, 0.8660254, -0.8660254, 0.5, 10, c82.red))
    parts.push(geo82Tick((X[0] + Fa[0]) / 2, (X[1] + Fa[1]) / 2, 90, c82.green, 1))
    parts.push(geo82Tick((X[0] + Fb[0]) / 2, (X[1] + Fb[1]) / 2, -30, c82.green, 1))
  }
  // angle marks at O: 30 + 30
  parts.push(geo82Arc(ox, oy, 52, (0 * Math.PI) / 180, (30 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(ox, oy, 52, (30 * Math.PI) / 180, (60 * Math.PI) / 180, c82.red, 2))
  // dots
  parts.push(geo82Dot(O[0], O[1], c82.red, 4.5))
  parts.push(geo82Dot(X1[0], X1[1], c82.green, 4.5))
  parts.push(geo82Dot(X2[0], X2[1], c82.green, 4.5))
  parts.push(geo82Dot(F1a[0], F1a[1], c82.mid, 3.5))
  parts.push(geo82Dot(F1b[0], F1b[1], c82.mid, 3.5))
  parts.push(geo82Dot(F2a[0], F2a[1], c82.mid, 3.5))
  parts.push(geo82Dot(F2b[0], F2b[1], c82.mid, 3.5))
  // labels
  parts.push(geo82Txt(O[0] - 12, O[1] + 4, 'O', 12.5, c82.red, 'end'))
  parts.push(geo82Txt(X1[0] + 10, X1[1] + 4, 'X₁', 12, c82.green, 'start'))
  parts.push(geo82Txt(X2[0] + 10, X2[1] + 4, 'X₂', 12, c82.green, 'start'))
  parts.push(geo82Txt(455, 330, 'side 1', 12, c82.ink, 'start'))
  parts.push(geo82Txt(285, 62, 'side 2', 12, c82.ink, 'start'))
  parts.push(geo82Txt(398, 170, 'the bisector', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(ox + 40, oy + 26, 'd₁ = d₂ (both drops)', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(320, 404, 'XD = XE for every X of the bisector — AAS forward, HL back', 12, c82.teal))
  return geo82Svg(640, 422, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — SSS: two arcs, the apex and its mirror twin        */
/* ------------------------------------------------------------------ */
const geo82SSSArcs = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 44, ox = 80, oy = 240
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const B: [number, number] = [px(0), py(0)], C: [number, number] = [px(6), py(0)]
  const A1: [number, number] = [px(3.75), py(3.3071890)], A2: [number, number] = [px(3.75), py(-3.3071890)]
  parts.push(geo82Txt(320, 24, 'SSS FROM THREE SIDES: TWO ARCS, ONE APEX (AND ITS MIRROR)', 13, c82.ink, 'middle', '700'))
  // the two arcs (upper, solid; lower, dashed faint)
  parts.push(geo82Arc(B[0], B[1], 5 * u, (-20 * Math.PI) / 180, (-65 * Math.PI) / 180, c82.amber, 2.4))
  parts.push(geo82Arc(C[0], C[1], 4 * u, (-100 * Math.PI) / 180, (-145 * Math.PI) / 180, c82.mid, 2.4))
  parts.push(geo82Arc(B[0], B[1], 5 * u, (20 * Math.PI) / 180, (65 * Math.PI) / 180, c82.faint, 1.8, '4 4'))
  parts.push(geo82Arc(C[0], C[1], 4 * u, (100 * Math.PI) / 180, (145 * Math.PI) / 180, c82.faint, 1.8, '4 4'))
  // the triangle and its mirror hint
  parts.push(geo82Poly([B, A1, C], c82.panel, 0.65, c82.sep, 1.6))
  parts.push(geo82Poly([B, A2, C], c82.panel2, 0.45, c82.sep, 1.6, '5 4'))
  // base and height
  parts.push(geo82Line(B[0], B[1], C[0], C[1], c82.ink, 3))
  parts.push(geo82Line(A1[0], A1[1], px(3.75), py(0), c82.red, 2.2, '5 4'))
  parts.push(geo82Tick(px(1.5), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(4.5), py(0), 0, c82.orange, 2))
  // dots
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 4.5))
  parts.push(geo82Dot(A1[0], A1[1], c82.green, 4.5))
  parts.push(geo82Dot(A2[0], A2[1], c82.mid, 4))
  parts.push(geo82Dot(px(3.75), py(0), c82.red, 3.5))
  // labels
  parts.push(geo82Txt(B[0] - 8, B[1] + 18, 'B (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(C[0] + 8, C[1] + 18, 'C (6, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(A1[0] + 10, A1[1] - 6, 'A (3.75, 3.3072)', 12.5, c82.green, 'start'))
  parts.push(geo82Txt(A2[0] + 10, A2[1] + 14, 'A′ (3.75, −3.3072)', 12.5, c82.mid, 'start'))
  parts.push(geo82Txt(px(3.75) + 8, py(0) + 16, 'h down from x = 3.75', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(px(1.2), py(2.9), 'r_B = 5', 11.5, c82.amber))
  parts.push(geo82Txt(px(5.4), py(2.6), 'r_C = 4', 11.5, c82.mid))
  // annotation column (start-anchored, x = 470)
  parts.push(geo82Txt(470, 130, 'gate: |5 − 4| < 6 < 9', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(470, 158, 'x = 3.75 from the', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(470, 180, 'coordinate machine', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(470, 208, 'h = √10.9375 =', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(470, 230, '3.3071890', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(470, 258, 'mirror twin below:', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(470, 280, 'same triangle, flipped', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(320, 452, 'the arcs meet at A and at its mirror A′ — one triangle up to reflection', 12, c82.teal))
  return geo82Svg(640, 470, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the register plate: SAS, ASA, RHS                  */
/* ------------------------------------------------------------------ */
const geo82RegisterPlate = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 24, oy = 240
  // --- panel 1: SAS ---
  const B1: [number, number] = [40, oy], C1: [number, number] = [40 + 6 * u, oy]
  const A1: [number, number] = [40 + 3.2139380 * u, oy - 3.8302222 * u]
  parts.push(geo82Txt(112, 56, 'SAS', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Txt(112, 76, 'sides 5, 6 · angle 50°', 11.5, c82.teal))
  parts.push(geo82Poly([B1, A1, C1], c82.panel, 0.6, c82.sep, 1.6))
  parts.push(geo82Line(B1[0], B1[1], C1[0], C1[1], c82.ink, 2.6))
  parts.push(geo82Line(B1[0], B1[1], A1[0], A1[1], c82.mid, 2.4))
  parts.push(geo82Line(A1[0], A1[1], C1[0], C1[1], c82.mid, 2.4))
  parts.push(geo82Arc(B1[0], B1[1], 26, (0 * Math.PI) / 180, (-50 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(B1[0], B1[1], 18, (0 * Math.PI) / 180, (-50 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Dot(B1[0], B1[1], c82.ink, 4))
  parts.push(geo82Dot(C1[0], C1[1], c82.ink, 4))
  parts.push(geo82Dot(A1[0], A1[1], c82.green, 4))
  parts.push(geo82Txt(86, 214, '50°', 11.5, c82.red))
  parts.push(geo82Txt(66, 186, '5', 11.5, c82.mid))
  parts.push(geo82Txt(112, 258, '6', 11.5, c82.ink))
  parts.push(geo82Txt(112, 286, 'apex (3.2139, 3.8302)', 11.5, c82.teal))
  // --- panel 2: ASA ---
  const B2: [number, number] = [260, oy], C2: [number, number] = [260 + 6 * u, oy]
  const A2: [number, number] = [260 + 3.5543776 * u, oy - 4.2359423 * u]
  parts.push(geo82Txt(332, 56, 'ASA', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Txt(332, 76, 'angles 50°, 60°', 11.5, c82.teal))
  parts.push(geo82Poly([B2, A2, C2], c82.panel, 0.6, c82.sep, 1.6))
  parts.push(geo82Line(B2[0], B2[1], C2[0], C2[1], c82.ink, 2.6))
  parts.push(geo82Line(B2[0], B2[1], 260 + 6.6 * u * Math.cos((50 * Math.PI) / 180), oy - 6.6 * u * Math.sin((50 * Math.PI) / 180), c82.mid, 2, '5 4'))
  parts.push(geo82Line(C2[0], C2[1], 260 + 6 * u - 6.6 * u * Math.cos((60 * Math.PI) / 180), oy - 6.6 * u * Math.sin((60 * Math.PI) / 180), c82.mid, 2, '5 4'))
  parts.push(geo82Line(B2[0], B2[1], A2[0], A2[1], c82.ink, 2.4))
  parts.push(geo82Line(A2[0], A2[1], C2[0], C2[1], c82.ink, 2.4))
  parts.push(geo82Arc(B2[0], B2[1], 22, (0 * Math.PI) / 180, (-50 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(C2[0], C2[1], 22, (180 * Math.PI) / 180, (240 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Dot(B2[0], B2[1], c82.ink, 4))
  parts.push(geo82Dot(C2[0], C2[1], c82.ink, 4))
  parts.push(geo82Dot(A2[0], A2[1], c82.green, 4))
  parts.push(geo82Txt(300, 220, '50°', 11.5, c82.red))
  parts.push(geo82Txt(376, 220, '60°', 11.5, c82.red))
  parts.push(geo82Txt(332, 258, 'AB = 5.5296299', 11.5, c82.ink))
  parts.push(geo82Txt(332, 286, 'apex (3.5544, 4.2359)', 11.5, c82.teal))
  // --- panel 3: RHS ---
  const B3: [number, number] = [480, oy], C3: [number, number] = [480 + 3 * u, oy]
  const A3: [number, number] = [480, oy - 4 * u]
  parts.push(geo82Txt(536, 56, 'RHS', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Txt(536, 76, 'hyp 5, side 3', 11.5, c82.teal))
  parts.push(geo82Poly([B3, A3, C3], c82.panel2, 0.6, c82.sep, 1.6))
  parts.push(geo82Line(B3[0], B3[1], C3[0], C3[1], c82.ink, 2.6))
  parts.push(geo82Line(B3[0], B3[1], A3[0], A3[1], c82.ink, 2.4))
  parts.push(geo82Line(A3[0], A3[1], C3[0], C3[1], c82.amber, 2.6))
  parts.push(geo82Arc(C3[0], C3[1], 5 * u, (-90 * Math.PI) / 180, (-127 * Math.PI) / 180, c82.amber, 2, '4 4'))
  parts.push(geo82RA(B3[0], B3[1], 0, -1, 1, 0, 12, c82.red))
  parts.push(geo82Dot(B3[0], B3[1], c82.ink, 4))
  parts.push(geo82Dot(C3[0], C3[1], c82.ink, 4))
  parts.push(geo82Dot(A3[0], A3[1], c82.green, 4))
  parts.push(geo82Txt(498, 186, '4', 11.5, c82.ink))
  parts.push(geo82Txt(518, 258, '3', 11.5, c82.ink))
  parts.push(geo82Txt(560, 196, '5', 11.5, c82.amber))
  parts.push(geo82Txt(536, 286, 'leg √(25 − 9) = 4', 11.5, c82.teal))
  parts.push(geo82Txt(320, 24, 'THE THREE NAMED REGISTERS: SAS, ASA, RHS ON ONE PLATE', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Txt(320, 302, 'first move, then the naming arc — then re-measure every given', 12, c82.teal))
  return geo82Svg(640, 318, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the double-triangle trick (perimeter 12)           */
/* ------------------------------------------------------------------ */
const geo82DoubleTriangle = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 34, ox = 116, oy = 380
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const P: [number, number] = [px(0), py(0)], Q: [number, number] = [px(12), py(0)]
  const R: [number, number] = [px(7.1087552), py(4.1042417)]
  const B: [number, number] = [px(4.7391701), py(0)], C: [number, number] = [px(7.8324437), py(0)]
  parts.push(geo82Txt(320, 24, 'THE DOUBLE-TRIANGLE TRICK: PERIMETER 12, TARGET ANGLES 60/40/80', 13, c82.ink, 'middle', '700'))
  // the two rays from P and Q (30° and 40° half-angles)
  parts.push(geo82Line(P[0], P[1], px(9.9), py(9.9 * Math.tan((30 * Math.PI) / 180)), c82.mid, 2.2, '6 5'))
  parts.push(geo82Line(Q[0], Q[1], px(12 - 6.6 * Math.cos((40 * Math.PI) / 180)), py(6.6 * Math.sin((40 * Math.PI) / 180)), c82.mid, 2.2, '6 5'))
  // base
  parts.push(geo82Line(P[0], P[1], Q[0], Q[1], c82.ink, 3))
  // the double triangle PRQ (light) and the target RBC (filled)
  parts.push(geo82Poly([P, R, Q], c82.panel, 0.4, c82.sep, 1.6))
  parts.push(geo82Poly([R, B, C], c82.panel2, 0.8, c82.sep, 1.8))
  // the two perpendicular bisectors cutting back to B and C
  parts.push(geo82Line(214.4, 271.3, 284.4, 392.7, c82.green, 2.2, '5 4'))
  parts.push(geo82Line(408.8, 272, 455.2, 387, c82.green, 2.2, '5 4'))
  // angle marks
  parts.push(geo82Arc(P[0], P[1], 30, (0 * Math.PI) / 180, (-30 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(Q[0], Q[1], 30, (180 * Math.PI) / 180, (220 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(R[0], R[1], 26, (150 * Math.PI) / 180, (120 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(R[0], R[1], 26, (120 * Math.PI) / 180, (80 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(R[0], R[1], 26, (80 * Math.PI) / 180, (40 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(B[0], B[1], 26, (0 * Math.PI) / 180, (-60 * Math.PI) / 180, c82.orange, 2))
  parts.push(geo82Arc(C[0], C[1], 26, (180 * Math.PI) / 180, (260 * Math.PI) / 180, c82.orange, 2))
  // dots
  parts.push(geo82Dot(P[0], P[1], c82.ink, 4.5))
  parts.push(geo82Dot(Q[0], Q[1], c82.ink, 4.5))
  parts.push(geo82Dot(R[0], R[1], c82.ink, 4.5))
  parts.push(geo82Dot(B[0], B[1], c82.red, 4))
  parts.push(geo82Dot(C[0], C[1], c82.red, 4))
  // labels
  parts.push(geo82Txt(P[0] - 6, P[1] + 18, 'P', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(Q[0] + 6, Q[1] + 18, 'Q', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(R[0] + 6, R[1] - 10, 'R', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(B[0] - 4, B[1] + 18, 'B', 12.5, c82.red, 'end'))
  parts.push(geo82Txt(C[0] + 4, C[1] + 18, 'C', 12.5, c82.red, 'start'))
  parts.push(geo82Txt(96, 330, '30°', 11.5, c82.red, 'end'))
  parts.push(geo82Txt(520, 330, '40°', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(300, 296, '110°', 11.5, c82.red, 'end'))
  parts.push(geo82Txt(292, 362, '60°', 11.5, c82.orange, 'end'))
  parts.push(geo82Txt(400, 362, '80°', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(320, 408, 'PQ = 12 (the whole perimeter)', 11.5, c82.ink))
  // annotation column
  parts.push(geo82Txt(470, 130, 'PR = 8.2084834', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(470, 152, 'QR = 6.3850666', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(470, 180, 'PB = RB gives B', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(470, 202, 'CQ = RC gives C', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(470, 230, '60 + 80 = 140 at', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(470, 252, 'the base; apex 40', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(320, 452, 'bisect PR and QR onto the base: PB = RB, CQ = RC finish the target', 12, c82.teal))
  return geo82Svg(640, 470, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION mini-plates for the Illustrations                          */
/* ------------------------------------------------------------------ */
const geo82MiniSSS = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 32, ox = 60, oy = 190
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const B: [number, number] = [px(0), py(0)], C: [number, number] = [px(6), py(0)]
  const A: [number, number] = [px(3.75), py(3.3071890)]
  parts.push(geo82Arc(B[0], B[1], 5 * u, (-20 * Math.PI) / 180, (-65 * Math.PI) / 180, c82.amber, 2))
  parts.push(geo82Arc(C[0], C[1], 4 * u, (-100 * Math.PI) / 180, (-145 * Math.PI) / 180, c82.mid, 2))
  parts.push(geo82Poly([B, A, C], c82.panel, 0.6, c82.sep, 1.4))
  parts.push(geo82Line(B[0], B[1], C[0], C[1], c82.ink, 2.4))
  parts.push(geo82Line(A[0], A[1], px(3.75), py(0), c82.red, 1.8, '4 4'))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 3.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 3.5))
  parts.push(geo82Dot(A[0], A[1], c82.green, 3.5))
  parts.push(geo82Txt(B[0] - 6, B[1] + 14, 'B', 12, c82.ink, 'end'))
  parts.push(geo82Txt(C[0] + 6, C[1] + 14, 'C', 12, c82.ink, 'start'))
  parts.push(geo82Txt(A[0], A[1] - 10, 'A (3.75, 3.3072)', 11.5, c82.green))
  parts.push(geo82Txt(px(1.2), py(2.6), 'r = 5', 11.5, c82.amber))
  parts.push(geo82Txt(px(5.2), py(2.4), 'r = 4', 11.5, c82.mid))
  parts.push(geo82Txt(px(3.75), py(0) + 26, 'h = 3.3071890', 11.5, c82.red))
  return geo82Svg(300, 240, aria, desc ?? aria, parts)
}

const geo82MiniASA = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 30, ox = 60, oy = 200
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const B: [number, number] = [px(0), py(0)], C: [number, number] = [px(6), py(0)]
  const A: [number, number] = [px(3.5543776), py(4.2359423)]
  parts.push(geo82Line(B[0], B[1], px(6.6), py(0), c82.ink, 2.4))
  parts.push(geo82Line(B[0], B[1], px(6.6 * Math.cos((50 * Math.PI) / 180)), py(6.6 * Math.sin((50 * Math.PI) / 180)), c82.mid, 2, '5 4'))
  parts.push(geo82Line(C[0], C[1], px(6 - 6.6 * Math.cos((60 * Math.PI) / 180)), py(6.6 * Math.sin((60 * Math.PI) / 180)), c82.mid, 2, '5 4'))
  parts.push(geo82Poly([B, A, C], c82.panel, 0.6, c82.sep, 1.4))
  parts.push(geo82Line(B[0], B[1], A[0], A[1], c82.ink, 2.2))
  parts.push(geo82Line(A[0], A[1], C[0], C[1], c82.ink, 2.2))
  parts.push(geo82Arc(B[0], B[1], 22, (0 * Math.PI) / 180, (-50 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(C[0], C[1], 22, (180 * Math.PI) / 180, (240 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 3.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 3.5))
  parts.push(geo82Dot(A[0], A[1], c82.green, 3.5))
  parts.push(geo82Txt(B[0] - 6, B[1] + 14, 'B', 12, c82.ink, 'end'))
  parts.push(geo82Txt(C[0] + 6, C[1] + 14, 'C', 12, c82.ink, 'start'))
  parts.push(geo82Txt(A[0], A[1] - 10, 'A (3.5544, 4.2359)', 11.5, c82.green))
  parts.push(geo82Txt(90, 196, '50°', 11.5, c82.red))
  parts.push(geo82Txt(204, 196, '60°', 11.5, c82.red))
  parts.push(geo82Txt(150, 232, 'AB = 6·sin60°/sin70° = 5.5296299', 11.5, c82.teal))
  return geo82Svg(300, 240, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the rhombus computation over AB = 8            */
/* ------------------------------------------------------------------ */
const geo82SolRhombus = (aria: string, desc?: string): string => {
  const parts: string[] = []
  const u = 30, ox = 140, oy = 230
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const A: [number, number] = [px(0), py(0)], B: [number, number] = [px(8), py(0)]
  const C: [number, number] = [px(4), py(3)], D: [number, number] = [px(4), py(-3)]
  const M: [number, number] = [px(4), py(0)]
  parts.push(geo82Txt(320, 24, 'EXERCISE SOLVED: THE RHOMBUS ACBD OVER AB = 8, ARCS r = 5', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Arc(A[0], A[1], 5 * u, (-58 * Math.PI) / 180, (58 * Math.PI) / 180, c82.amber, 2, '5 4'))
  parts.push(geo82Arc(B[0], B[1], 5 * u, ((180 - 58) * Math.PI) / 180, ((180 + 58) * Math.PI) / 180, c82.amber, 2, '5 4'))
  parts.push(geo82Poly([A, C, B, D], c82.panel, 0.6, c82.sep, 1.6))
  parts.push(geo82Poly([A, M, C], c82.panel2, 0.75, c82.sep, 1.4))
  parts.push(geo82Line(A[0], A[1], B[0], B[1], c82.ink, 3))
  parts.push(geo82Line(C[0], C[1], D[0], D[1], c82.green, 3))
  parts.push(geo82RA(M[0], M[1], -1, 0, 0, 1, 12, c82.red))
  parts.push(geo82Tick(px(2), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(6), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(4), py(1.5), 90, c82.green, 2))
  parts.push(geo82Tick(px(4), py(-1.5), 90, c82.green, 2))
  parts.push(geo82Dot(A[0], A[1], c82.ink, 4.5))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 4.5))
  parts.push(geo82Dot(D[0], D[1], c82.ink, 4.5))
  parts.push(geo82Dot(M[0], M[1], c82.red, 4))
  parts.push(geo82Txt(A[0] - 10, A[1] + 16, 'A (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(B[0] + 10, B[1] + 16, 'B (8, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(C[0], C[1] - 12, 'C (4, 3)', 12.5, c82.ink))
  parts.push(geo82Txt(D[0], D[1] + 18, 'D (4, −3)', 12.5, c82.ink))
  parts.push(geo82Txt(M[0] + 10, M[1] + 16, 'M (4, 0)', 12, c82.red, 'start'))
  parts.push(geo82Txt(455, 150, 'sides 5, 5, 5, 5', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(455, 172, 'diagonals 8 and 6', 11.5, c82.ink, 'start'))
  parts.push(geo82Txt(455, 194, 'AMC: legs 4, 3', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(455, 216, 'hyp 5 (3–4–5)', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(455, 244, 'CD = 6 is the', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(455, 266, 'perp bisector', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(320, 396, 'CD = 6 is the perpendicular bisector; AMC is the 3–4–5 witness', 12, c82.teal))
  return geo82Svg(640, 414, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the 5-5-8 triangle                             */
/* ------------------------------------------------------------------ */
const geo82SolIso = (aria: string, desc?: string): string => {
  const parts: string[] = []
  const u = 40, ox = 90, oy = 250
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const B: [number, number] = [px(0), py(0)], C: [number, number] = [px(8), py(0)]
  const A1: [number, number] = [px(4), py(3)], A2: [number, number] = [px(4), py(-3)]
  parts.push(geo82Txt(320, 24, 'EXERCISE SOLVED: THE 5–5–8 TRIANGLE — APEX (4, 3)', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Arc(B[0], B[1], 5 * u, (-18 * Math.PI) / 180, (-62 * Math.PI) / 180, c82.amber, 2.2))
  parts.push(geo82Arc(C[0], C[1], 5 * u, ((180 - 62) * Math.PI) / 180, ((180 + 18) * Math.PI) / 180, c82.mid, 2.2))
  parts.push(geo82Poly([B, A1, C], c82.panel, 0.65, c82.sep, 1.6))
  parts.push(geo82Poly([B, A2, C], c82.panel2, 0.4, c82.sep, 1.6, '5 4'))
  parts.push(geo82Line(B[0], B[1], C[0], C[1], c82.ink, 3))
  parts.push(geo82Line(A1[0], A1[1], px(4), py(0), c82.red, 2.2, '5 4'))
  parts.push(geo82Tick(px(2), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(6), py(0), 0, c82.orange, 2))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 4.5))
  parts.push(geo82Dot(A1[0], A1[1], c82.green, 4.5))
  parts.push(geo82Dot(A2[0], A2[1], c82.mid, 4))
  parts.push(geo82Dot(px(4), py(0), c82.red, 3.5))
  parts.push(geo82Txt(B[0] - 8, B[1] + 18, 'B (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(C[0] + 8, C[1] + 18, 'C (8, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(A1[0], A1[1] - 12, 'A (4, 3)', 12.5, c82.green))
  parts.push(geo82Txt(A2[0], A2[1] + 18, 'A′ (4, −3)', 12.5, c82.mid))
  parts.push(geo82Txt(px(4) + 8, py(0) + 16, 'foot (4, 0)', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(455, 160, 'gate: 0 < 8 < 10', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(455, 188, 'x = 64/16 = 4', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(455, 216, 'h = √(25 − 16) = 3', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(455, 244, '|AB| = |AC| = 5', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(320, 414, 'gate 0 < 8 < 10; height √(25 − 16) = 3; mirror twin below', 12, c82.teal))
  return geo82Svg(640, 432, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the double triangle at perimeter 9             */
/* ------------------------------------------------------------------ */
const geo82SolDouble9 = (aria: string, desc?: string): string => {
  const parts: string[] = []
  const u = 26, ox = 150, oy = 380
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const P: [number, number] = [px(0), py(0)], Q: [number, number] = [px(9), py(0)]
  const R: [number, number] = [px(5.3315664), py(3.0781813)]
  const B: [number, number] = [px(3.5543776), py(0)], C: [number, number] = [px(5.8743328), py(0)]
  parts.push(geo82Txt(320, 24, 'EXERCISE SOLVED: THE DOUBLE TRIANGLE AT PERIMETER 9', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Line(P[0], P[1], px(8), py(8 * Math.tan((30 * Math.PI) / 180)), c82.mid, 2, '6 5'))
  parts.push(geo82Line(Q[0], Q[1], px(9 - 7 * Math.cos((40 * Math.PI) / 180)), py(7 * Math.sin((40 * Math.PI) / 180)), c82.mid, 2, '6 5'))
  parts.push(geo82Line(P[0], P[1], Q[0], Q[1], c82.ink, 3))
  parts.push(geo82Poly([P, R, Q], c82.panel, 0.4, c82.sep, 1.5))
  parts.push(geo82Poly([R, B, C], c82.panel2, 0.85, c82.sep, 1.8))
  parts.push(geo82Line(201.8, 309.7, 275, 382.7, c82.green, 2, '5 4'))
  parts.push(geo82Line(313.8, 313.2, 300.9, 382.1, c82.green, 2, '5 4'))
  parts.push(geo82Arc(P[0], P[1], 26, (0 * Math.PI) / 180, (-30 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(Q[0], Q[1], 26, (180 * Math.PI) / 180, (220 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(B[0], B[1], 22, (0 * Math.PI) / 180, (-60 * Math.PI) / 180, c82.orange, 2))
  parts.push(geo82Arc(C[0], C[1], 22, (180 * Math.PI) / 180, (260 * Math.PI) / 180, c82.orange, 2))
  parts.push(geo82Dot(P[0], P[1], c82.ink, 4.5))
  parts.push(geo82Dot(Q[0], Q[1], c82.ink, 4.5))
  parts.push(geo82Dot(R[0], R[1], c82.ink, 4.5))
  parts.push(geo82Dot(B[0], B[1], c82.red, 4))
  parts.push(geo82Dot(C[0], C[1], c82.red, 4))
  parts.push(geo82Txt(P[0] - 6, P[1] + 18, 'P', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(Q[0] + 6, Q[1] + 18, 'Q', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(R[0] + 8, R[1] - 6, 'R', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(B[0] - 4, B[1] + 18, 'B', 12.5, c82.red, 'end'))
  parts.push(geo82Txt(C[0] + 4, C[1] + 18, 'C', 12.5, c82.red, 'start'))
  parts.push(geo82Txt(122, 348, '30°', 11.5, c82.red, 'end'))
  parts.push(geo82Txt(414, 348, '40°', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(226, 366, '60°', 11.5, c82.orange, 'end'))
  parts.push(geo82Txt(318, 366, '80°', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(320, 408, 'PQ = 9, the whole perimeter; R = (5.3316, 3.0782)', 11.5, c82.ink))
  parts.push(geo82Txt(320, 434, 'PB = RB and CQ = RC recover 60°, 80°, 40° with perimeter 9', 12, c82.teal))
  return geo82Svg(640, 452, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the RHS build                                  */
/* ------------------------------------------------------------------ */
const geo82SolRHS = (aria: string, desc?: string): string => {
  const parts: string[] = []
  const u = 40, ox = 320, oy = 380
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const B: [number, number] = [px(0), py(0)], C: [number, number] = [px(3), py(0)]
  const A: [number, number] = [px(0), py(4)]
  parts.push(geo82Txt(320, 24, 'EXERCISE SOLVED: THE RHS BUILD — HYP 5, SIDE 3, LEG 4', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Arc(C[0], C[1], 5 * u, (-90 * Math.PI) / 180, (-150 * Math.PI) / 180, c82.amber, 2.2, '6 4'))
  parts.push(geo82Poly([B, A, C], c82.panel2, 0.7, c82.sep, 1.6))
  parts.push(geo82Line(px(-2.4), py(0), px(5.6), py(0), c82.ink, 2.8))
  parts.push(geo82Line(B[0], B[1], px(0), py(5.4), c82.ink, 2.4, '6 5'))
  parts.push(geo82Line(B[0], B[1], A[0], A[1], c82.ink, 2.6))
  parts.push(geo82Line(A[0], A[1], C[0], C[1], c82.amber, 2.6))
  parts.push(geo82RA(B[0], B[1], 0, -1, 1, 0, 13, c82.red))
  parts.push(geo82Tick(px(1.5), py(0), 0, c82.orange, 1))
  parts.push(geo82Tick(px(0), py(2), 90, c82.ink, 1))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 4.5))
  parts.push(geo82Dot(A[0], A[1], c82.green, 4.5))
  parts.push(geo82Txt(B[0] - 10, B[1] + 16, 'B (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(C[0] + 10, C[1] + 16, 'C (3, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(A[0] - 10, A[1] - 8, 'A (0, 4)', 12.5, c82.green, 'end'))
  parts.push(geo82Txt(px(1.5), py(0) + 30, '3', 11.5, c82.orange))
  parts.push(geo82Txt(px(0) - 14, py(2), '4', 11.5, c82.ink, 'end'))
  parts.push(geo82Txt(px(1.7), py(2.4), '5', 11.5, c82.amber))
  parts.push(geo82Txt(150, 200, 'right angle at B built', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(150, 222, 'by the I.11 walk', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(150, 250, 'arc r = 5 centred C', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(150, 272, 'cuts the ray at A', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(150, 300, 'AB = √(25 − 9) = 4', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(320, 414, 'the arc meets the perpendicular ray exactly once iff hyp > side', 12, c82.teal))
  return geo82Svg(640, 432, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo802: Lesson = {
  id: 'geo-bisectors-perpendiculars-and-standard-triangles',
  number: '8.2',
  title: 'Bisectors, Perpendiculars and Standard Triangles',
  concepts: ['perpendicular bisector', 'angle bisector', 'rhombus witness', 'SSS construction', 'SAS/ASA/RHS', 'CPCT justification'],
  objectives: [
    'Run the two bisection constructions — angle (I.9) and segment (I.10) — as equal-radii rhombus constructions, and justify them by SSS and CPCT',
    'State and prove the two equidistance theorems — bisector to sides, perpendicular bisector to endpoints — in both directions, and read them as loci',
    'Erect a perpendicular at a point of a line (I.11) and drop one from a point to a line (I.12), recovering the midpoint as a free by-product',
    'Construct the standard triangles: SSS from three sides through the two-arc apex machine, SAS and ASA from their registers, and the right-angle family (RHS) — then re-measure every given',
    'Solve the perimeter-and-angles classic by the double-triangle trick and justify why it recovers the target angles',
    'Apply the triangle-inequality gate $|r_B - r_C| < BC < r_B + r_C$ to decide where arcs meet — and where they cannot',
  ],
  prerequisites: ['geo-the-compass-and-straightedge-discipline', 'geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-isosceles-triangles-the-classic-consequences', 'geo-pythagoras-proved-the-theorem-earned'],
  sources: ['geo-ch08-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. bisection two ways                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Bisection two ways: the rhombus trick' },
    {
      kind: 'para',
      text: 'Lesson 8.1 handed you the discipline: compass and straightedge only, no measuring, no marking, and every move justified. This lesson spends that discipline on the constructions every examination paper asks for. Two of them come first because everything else is built from them: bisect an ANGLE, and bisect a SEGMENT. Euclid proved both in Book I — the angle bisection is Proposition I.9, the segment bisection I.10 — and both proofs hide the same machine, which is the reason we teach them together. That machine is a rhombus: a quadrilateral with all four sides equal, built by swinging two arcs of ONE radius from the two things being bisected.',
    },
    {
      kind: 'para',
      text: 'Take the segment bisection first, on a witness concrete enough to check on graph paper. Let the segment be $AB = 8$, laid from $A = (0, 0)$ to $B = (8, 0)$. Open the compass to radius $r = 5$ — any radius greater than the half-segment $4$ works, and $5$ prices every triangle in sight. Swing an arc of radius 5 centred at $A$, and an arc of radius 5 centred at $B$. They cross twice: once above the segment, once below. The crossings are $C = (4, 3)$ and $D = (4, -3)$ — check them: $|AC| = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5$ and $|BC| = \\sqrt{(8-4)^2 + 3^2} = 5$ likewise, and the same arithmetic holds for $D$ below, since $D$ is the mirror of $C$ in the line $AB$. Now join $A$ to $C$, $C$ to $B$, $B$ to $D$, $D$ to $A$: the quadrilateral $ACBD$ has all four sides equal to 5. It is a rhombus by definition, and it is the whole construction.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the perpendicular bisector as a rhombus. Two arcs of radius 5, centred at A(0, 0) and B(8, 0), meet at C(4, 3) and D(4, −3), so ACBD has all four sides 5 — a rhombus. Its diagonals AB = 8 and CD = 6 cross at M(4, 0), at right angles; the shaded triangle AMC is the 3-4-5 witness (legs 4 and 3, hypotenuse 5). The diagonal CD is the perpendicular bisector of AB.',
      svg: geo82PerpRhombus(
        'Two arcs of radius 5 centred at A and B meet above and below the segment AB of length 8, forming the rhombus ACBD with all sides 5; the vertical diagonal CD of length 6 crosses the horizontal diagonal AB at its midpoint M, with a shaded right triangle AMC of legs 4 and 3 and hypotenuse 5.',
        'A horizontal segment from A at the origin to B at 8 units carries two dashed compass arcs of radius 5 that intersect at C above and D below; the rhombus ACBD is shaded, its vertical diagonal CD is drawn in green through the midpoint M with a right-angle mark, and the amber shaded triangle AMC shows legs 4 and 3 with hypotenuse 5.',
      ),
    },
    {
      kind: 'para',
      text: 'Why does the diagonal $CD$ bisect $AB$ — and perpendicularly? Because of a small theorem every rhombus obeys, worth proving once and renting forever: in a rhombus, the diagonals bisect each other at right angles, and each diagonal bisects the angles at its own two vertices. The proof is two rounds of congruence, and both rounds use the criterion you already own from the congruence lesson: SSS first, then SAS. Round one matches the triangles $\\triangle ACD$ and $\\triangle BCD$: $AC = BC$ (both are 5, both construction radii), $AD = BD$ (both are 5 again), and $CD$ is shared — three sides matched, so the triangles are congruent by SSS, and CPCT hands over the angle equality $\\angle ACD = \\angle DCB$: the diagonal $CD$ bisects the rhombus angle at $C$. Round two matches $\\triangle ACM$ and $\\triangle BCM$, where $M$ is where the diagonals cross: $AC = BC$ again, $\\angle ACM = \\angle BCM$ from round one, and $CM$ shared — congruent by SAS. CPCT now gives $AM = BM$ (so $M$ is the midpoint of $AB$) and $\\angle AMC = \\angle BMC$, two angles on the straight line $AB$ — equal and supplementary at once, so each is $90^\\circ$ and $CD \\perp AB$. Both conclusions at once: the midpoint and the right angle.',
    },
    {
      kind: 'derivation',
      title: 'The rhombus diagonal theorem: one quadrilateral, four conclusions',
      statement: 'Claim: in a rhombus $ACBD$ (all four sides equal), the diagonals $AB$ and $CD$ bisect each other at right angles, and each diagonal bisects the angles at its own two vertices. The argument is SSS for the angle, then SAS for the midpoint and the perpendicular.',
      steps: [
        {
          label: 'Match the big triangles by SSS',
          formula: '\\triangle ACD \\cong \\triangle BCD',
          explanation: 'The sides: $AC = BC$ and $AD = BD$ are the construction radii — equal by the very arcs that built the rhombus — and $CD$ is shared. Three sides in order, so the triangles are congruent by SSS, and CPCT gives $\\angle ACD = \\angle DCB$: the diagonal $CD$ bisects the angle at $C$ (and the same argument at $D$).',
        },
        {
          label: 'Match the half-triangles by SAS',
          formula: '\\triangle ACM \\cong \\triangle BCM',
          explanation: 'Let $M$ be the crossing of the diagonals. We now have $AC = BC$ (radii), $\\angle ACM = \\angle BCM$ (round one), and $CM$ shared — two sides and the INCLUDED angle, so SAS congruence applies.',
        },
        {
          label: 'Read off the midpoint',
          formula: 'AM = MB',
          explanation: 'CPCT on the congruent half-triangles: the third sides $AM$ and $MB$ are equal, so the diagonals meet at the midpoint of $AB$ — the bisection of the segment, delivered as a by-product of the rhombus.',
        },
        {
          label: 'Read off the right angle',
          formula: '\\angle AMC = \\angle BMC = 90°',
          explanation: 'CPCT again: $\\angle AMC = \\angle BMC$, and the two angles sit on the straight line $AB$, so they sum to $180^\\circ$. Equal and supplementary forces each to be $90^\\circ$: the diagonals cross at right angles.',
        },
        {
          label: 'Collect the construction',
          explanation: 'Applied to the witness: $M = (4, 0)$ is the midpoint of $AB = 8$, the line $CD$ is perpendicular to $AB$ there, and $CD = 6$ with the 3-4-5 triangle $AMC$ (legs 4 and 3, hypotenuse 5) hiding in the half-diagonal. The bisection of a segment is now a three-arc construction with a proof that never touches a protractor.',
        },
      ],
      result: 'In a rhombus the diagonals bisect each other at right angles and bisect the vertex angles — so the equal-radii arc trick bisects a segment (I.10) as a special case of the diagonal theorem, with CPCT doing all the justifying.',
    },
    {
      kind: 'para',
      text: 'Now the angle bisection — and watch the same machine run with different scenery. Let the angle be $60^\\circ$ at $O$, its sides two rays at $0^\\circ$ and $60^\\circ$. Swing the marking arc of radius $r = 3$ centred at $O$; it cuts the sides at $P = (3, 0)$ and $Q = (1.5, 2.5980762)$, both at distance 3 from $O$. The triangle $OPQ$ is isosceles with apex angle $60^\\circ$ — which makes it EQUILATERAL, since the base angles must share the remaining $120^\\circ$ in equal halves: $PQ = 2 \\cdot 3 \\cdot \\sin 30^\\circ = 3$. Now swing two more arcs of the SAME radius 3, centred at $P$ and at $Q$; they meet at $W = (4.5, 2.5980762)$ on the far side. The quadrilateral $OPWQ$ has $OP = OQ = 3$ (the marking arc) and $QW = WP = 3$ (the new arcs): all four sides 3 — a rhombus again. Its diagonal $OW$ bisects the angle at $O$ into $30^\\circ + 30^\\circ$ (the diagonal theorem, round one), crosses $PQ$ at right angles (round two), and measures $OW = 3\\sqrt{3} \\approx 5.1961524$. The angle bisection I.9 is the segment bisection I.10 wearing an angle as scenery: mark two points at one radius, find the fourth rhombus vertex, keep the diagonal that starts at the vertex.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the angle bisector as a rhombus. The marking arc of radius 3 cuts the sides of the 60° angle at P(3, 0) and Q(1.5, 2.598), making OPQ equilateral with PQ = 3. Arcs of the same radius from P and Q meet at W(4.5, 2.598), completing the rhombus OPWQ (all sides 3). Its diagonal OW bisects the angle into 30° + 30° and crosses PQ at right angles — with OW = 3√3 ≈ 5.1961524.',
      svg: geo82AngRhombus(
        'A 60 degree angle at O with sides along 0 and 60 degrees; the marking arc of radius 3 cuts the sides at P and Q making an equilateral triangle, and arcs of the same radius from P and Q meet at W, forming the rhombus OPWQ whose diagonal OW bisects the angle into 30 plus 30 degrees and meets PQ at a right-angle mark.',
        'The sector of the 60 degree angle is shaded at O; the dashed marking arc through P and Q and the two faint arcs from P and Q are the compass work; the rhombus OPWQ is lightly shaded, the teal segment PQ carries the right-angle mark where the dashed green bisector OW crosses it, and double arcs mark the halved 30 degree angles at O.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The two bisections, formally',
      text: 'The perpendicular bisector of a segment $AB$ is the line through the midpoint of $AB$ perpendicular to $AB$ — constructed by two equal arcs from $A$ and $B$ meeting at $C$ and $D$, then joining $CD$ (Euclid I.10). The bisector of an angle $\\angle AOB$ is the ray from $O$ splitting it into two equal angles — constructed by a marking arc cutting the sides at $P$ and $Q$ at one radius, then two equal arcs from $P$ and $Q$ meeting at $W$, then the ray $OW$ (Euclid I.9). Both constructions are the rhombus trick: equal radii build a rhombus, and a diagonal of the rhombus does the bisecting. In both cases the compass work also delivers the mirror point for free — $D$ below the segment, or the second crossing of the two $W$-arcs below the angle.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the rhombus witness computed: AB = 8, arcs r = 5',
      steps: [
        'Sol. Set up the segment: $AB = 8$, from $A = (0, 0)$ to $B = (8, 0)$. Open the compass to $r = 5$ — larger than the half-segment 4, as the construction demands.',
        'Now, the two arcs: centred at $A$ and centred at $B$, both of radius 5. They meet at $C = (4, 3)$ above and $D = (4, -3)$ below: $|AC| = \\sqrt{4^2 + 3^2} = 5$, $|BC| = \\sqrt{4^2 + 3^2} = 5$, and the same pair of equalities holds for $D$.',
        'So, the quadrilateral $ACBD$ has all four sides equal to 5 — a rhombus. Its diagonals are $AB = 8$ and $CD = 6$, and the diagonal theorem bisects each at $M = (4, 0)$, at right angles.',
        'Check the 3-4-5 inside: triangle $AMC$ has legs $AM = 4$, $MC = 3$ and hypotenuse $AC = 5$ — the same witness triangle that prices the arcs.',
        'Hence the perpendicular bisector of $AB$ is the line through $M(4, 0)$ perpendicular to $AB$ — the vertical line $x = 4$ — drawn for free as the diagonal of the rhombus.',
      ],
      answer: 'the perpendicular bisector of AB is the line x = 4 through M(4, 0) — rhombus ACBD with sides 5, diagonals 8 and 6.',
    },
    {
      kind: 'para',
      text: 'Notice what the rhombus trick did NOT need: no protractor, no measuring of the midpoint, no folding. The midpoint $M(4, 0)$ arrived as the crossing of diagonals, unbidden — the first of several free by-products this lesson will collect. And notice what the construction has quietly promised but not yet paid: we called $CD$ the perpendicular bisector because one point of it (the midpoint) and the right angle were proved — but the LINE has infinitely many points, and the construction only justified two. What is true of every point of that line? That is the business of the next section: the equidistance theorems, which upgrade the construction from a picture to a locus — a whole line, every point of it earning the same property, in both directions.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the two equidistance theorems                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The two equidistance theorems, both directions' },
    {
      kind: 'para',
      text: 'The constructions of Section 1 drew two special lines; this section proves what every point of those lines does. The first theorem belongs to the perpendicular bisector: any point on the perpendicular bisector of a segment is equidistant from the segment\u2019s two ENDPOINTS. Run it on the witness. The bisector of $AB = 8$ is the line $x = 4$; pick any point of it, say $X = (4, 2.2)$. Then $|XA| = \\sqrt{4^2 + 2.2^2} = \\sqrt{20.84} = 4.5650849$ and $|XB| = \\sqrt{(8-4)^2 + 2.2^2} = \\sqrt{20.84} = 4.5650849$ — the same number, to every digit, because both computations are the same expression $\\sqrt{16 + y^2}$. The proof in general is SAS: let $M$ be the midpoint with $XM \\perp AB$; triangles $\\triangle XMA$ and $\\triangle XMB$ have $AM = MB$ (midpoint), $\\angle XMA = \\angle XMB = 90^\\circ$ (the perpendicular), and $XM$ shared — two sides and the included angle, so SAS congruent, and CPCT reads $XA = XB$.',
    },
    {
      kind: 'para',
      text: 'The converse is the locus\u2019s other jaw: any point equidistant from the two endpoints lies ON the perpendicular bisector. Given $XA = XB$, join $X$ to the midpoint $M$ and compare $\\triangle XMA$ with $\\triangle XMB$: $XA = XB$ (given), $AM = BM$ (midpoint), $XM$ shared — SSS this time, so $\\angle XMA = \\angle XMB$, and the two angles sit on the straight line $AB$: equal and supplementary, hence each $90^\\circ$, hence $XM \\perp AB$, hence $X$ lies on the perpendicular through $M$ — the bisector. Forward by SAS, backward by SSS: the two directions together say the perpendicular bisector is EXACTLY the set of points equidistant from the endpoints — not more, not less. A set of points sharing a property is called a locus, and the bisection lesson of Section 1 can now be restated with total honesty: to construct the perpendicular bisector is to construct the equidistant locus itself.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the locus reading. The green line x = 4 is the perpendicular bisector of A(0, 0)B(8, 0): each marked point X₁, M, X₃ of the line carries equal dashed distances to A and B. The off-line point X(6.5, 1.8) fails the property — XA = 6.7446 against XB = 2.3431. One line, one property, in both directions.',
      svg: geo82LocusEnds(
        'The vertical perpendicular bisector of a horizontal segment from A at the origin to B at 8; three marked points of the line each carry a pair of equal dashed segments to A and B, while an off-line point carries an unequal orange pair, showing the line as the exact equidistant locus.',
        'A horizontal segment AB with midpoint M and right-angle mark; the dashed green bisector stands vertical through M; three sample points on it show equal dashed distances to both endpoints, and one orange point off the line shows unequal distances 6.74 and 2.34.',
      ),
    },
    {
      kind: 'para',
      text: 'The distance engine makes the locus verdict quantitative, and the table below is that engine swept along the whole line — five sample points, five pairs of equal distances, every one recomputed by the verification harness before printing. Read the pattern: as $y$ grows in size from 0 to 9, the common distance $\\sqrt{16 + y^2}$ grows from 4 to 9.8488578; the minimum sits at $y = 0$, exactly at the midpoint $M$ — the nearest point of the bisector to either endpoint is the midpoint itself, which is the everyday fact that the shortest way to two places meets in the middle.',
    },
    {
      kind: 'table',
      caption: 'The locus engine on the line x = 4: every point equidistant from A(0, 0) and B(8, 0)',
      head: ['point (4, y) on the line', 'distance to A(0, 0)', 'distance to B(8, 0)'],
      rows: [
        ['(4, −7)', '√65 = 8.0622577', '√65 = 8.0622577'],
        ['(4, −1.3)', '√17.69 = 4.2059482', '√17.69 = 4.2059482'],
        ['(4, 0) = M', '4', '4'],
        ['(4, 2.2)', '√20.84 = 4.5650849', '√20.84 = 4.5650849'],
        ['(4, 9)', '√97 = 9.8488578', '√97 = 9.8488578'],
      ],
    },
    {
      kind: 'para',
      text: 'The second theorem belongs to the angle bisector, and its statement swaps the targets: any point on the bisector of an angle is equidistant from the angle\u2019s two SIDES — and conversely, any point equidistant from the two sides lies on the bisector. Distance from a point to a side means the perpendicular distance, so the theorem talks about dropped perpendiculars — the very construction of Section 3 will build them. The forward proof is AAS: let $X$ lie on the bisector of $\\angle AOB$, and drop the perpendiculars $XD$ to side $OA$ and $XE$ to side $OB$. Triangles $\\triangle OXD$ and $\\triangle OXE$ share the hypotenuse-ish side $OX$, carry the bisected angle $\\angle XOD = \\angle XOE$, and carry the right angles $\\angle ODX = \\angle OEX = 90^\\circ$ — two angles and a matching side, so AAS congruent, and CPCT reads $XD = XE$. The converse is HL: given $XD = XE$ with both right angles and the shared $OX$, the right triangles are congruent by Hypotenuse–Leg, so $\\angle XOD = \\angle XOE$ and $X$ sits on the bisector. The isosceles lesson\u2019s HL rule pays its rent here.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the bisector locus. Two points X₁ and X₂ of the bisector ray (green, dashed) of the 60° angle at O; from each, the perpendicular drops to both sides (dashed, with right-angle marks), and the two drops from each point are equal — the green ticks pair them. Anywhere on the ray is the same story: the bisector is the exact equidistant-from-the-sides locus.',
      svg: geo82LocusSides(
        'A 60 degree angle at O with two sample points on its dashed bisector ray; from each sample point a perpendicular drops to each side with right-angle marks, and equal-length ticks show the two drops from each point are equal.',
        'The angle sector is shaded at O with the halved 30 degree marks; the two ink rays are the sides; two green points ride the dashed bisector, each carrying two dashed perpendiculars with right-angle marks and paired green ticks proving the drops equal.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The two equidistance theorems, with their exact hypotheses',
      text: 'First: a point lies on the perpendicular bisector of segment $AB$ $\\iff$ it is equidistant from the endpoints $A$ and $B$ (forward by SAS, converse by SSS). Second: a point lies in the interior of $\\angle AOB$ on its bisector $\\iff$ its perpendicular distances to the two SIDES $OA$ and $OB$ are equal (forward by AAS, converse by HL). Read the fine print: the first theorem measures distances to POINTS (the endpoints), the second to LINES (the sides, perpendicular distance only). Mixing the two — measuring point distances in an angle, or line distances from a segment — is the classic slip; the hypotheses are different because the bisected objects are different.',
    },
    {
      kind: 'para',
      text: 'The off-line probe shows the boundary of both theorems at once. Take $X = (6.5, 1.8)$, comfortably off the line $x = 4$: then $|XA| = \\sqrt{6.5^2 + 1.8^2} = 6.7446$ while $|XB| = \\sqrt{1.5^2 + 1.8^2} = 2.3431$ — unequal, as the locus promises, because $X$ misses the bisector. Slide $X$ toward the line and the two numbers slide toward equality, meeting exactly on it. That continuous closing is the geometric face of the \u201ciff\u201d: the bisector is not merely A line where the property holds, it is THE line — every off-line point fails, every on-line point passes, and the examination question \u201cprove that X lies on the perpendicular bisector\u201d is exactly the converse direction, waiting for the SSS argument above. Exercise 14 writes that proof out in full, examination style.',
    },

    /* -------------------------------------------------------------- */
    /* 3. erecting and dropping perpendiculars                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Erecting and dropping perpendiculars (I.11 and I.12)' },
    {
      kind: 'para',
      text: 'Half of all construction geometry is perpendiculars, and Euclid\u2019s Book I carries two propositions for the two possible situations: I.11 erects a perpendicular AT a given point of a line; I.12 drops one FROM a given point onto the line. Both are rhombus constructions in disguise, and both leave a free by-product on the table: the midpoint. Watch the erecting version run on a witness you can check in your head — the line is the x-axis, the point is $C = (0, 0)$, the working radius is 1. The script has five moves:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'With centre $C$ and radius $r = 1$, swing an arc cutting the line at $E = (-1, 0)$ and $F = (1, 0)$ — the marking arc, and already $C$ is the midpoint of $EF$ for free.',
        'With centre $E$ and the SAME radius, cut the marking arc again at $G$ (above the line); with centre $F$ and the same radius, cut it at $H$. Now $CE = CG = EG = 1$ and $CF = CH = FH = 1$: the triangles $CEG$ and $CFH$ are both equilateral, so $\\angle ECG = 60^\\circ$ and $\\angle FCH = 60^\\circ$ — the 60° + 60° walk.',
        'With centres $G$ and $H$ and one fresh equal radius (anything over half the gap $GH$), swing two arcs meeting at $K$ above; then $GK = HK$ by construction and $CG = CH$ because both are radii of the marking arc.',
        'Join $C$ to $K$. In triangles $\\triangle CGK$ and $\\triangle CHK$: $CG = CH$, $GK = HK$, $CK$ shared — SSS congruent, so CPCT gives $\\angle GCK = \\angle KCH$: the 60° gap between $G$ and $H$ is halved into $30^\\circ + 30^\\circ$.',
        'Read the verdict at $C$: $\\angle ECK = \\angle ECG + \\angle GCK = 60^\\circ + 30^\\circ = 90^\\circ$. The line $CK$ is the perpendicular — erected, not measured.',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — erecting a perpendicular (the I.11 walk). The marking arc of radius 1 cuts the line at E(−1, 0) and F(1, 0); equal-radius arcs from E and F land the equilateral marks G and H (two equilateral pairs, 60° each at C); equal arcs from G and H meet at K(0, 1.957); SSS halves the middle 60° into 30° + 30°, and ∠ECK = 60° + 30° = 90°.',
      svg: geo82Erect(
        'A horizontal line with point C at its centre; the marking arc cuts the line at E and F, equal-radius arcs from E and F land at G and H making two equilateral triangles, further equal arcs from G and H meet at K above, and the green segment CK stands perpendicular to the line with the 60, 30 and 30 degree marks at C.',
        'The amber marking arc centred C passes over the line; the plum arcs from E and F mark G and H; faint arcs from G and H cross at K; the green perpendicular rises from C to K with a right-angle mark, and red arcs label the 60 plus 30 plus 30 degree walk.',
      ),
    },
    {
      kind: 'para',
      text: 'Three remarks on the walk, because examiners ask exactly these. First, the halving step is legitimate only because $CG = CH$ (both on the marking arc) and $GK = HK$ (equal-radius arcs) — SSS needs THREE matched sides, and the shared $CK$ is the third; a student who bisects \u201cby eye\u201d forfeits the justification mark. Second, the radius in move (iii) must exceed half of $GH$ or the two arcs will not meet — the same meeting-condition discipline the triangle-inequality gate of Section 4 will formalize. Third, the by-product: $C$ is the midpoint of $EF$ the moment move (i) is done, because equal radii cut equal distances — so erecting a perpendicular at a point also bisects the marking-arc chord through it, and this is the cheapest midpoint construction on the syllabus when the midpoint happens to be wanted at a marked point.',
    },
    {
      kind: 'para',
      text: 'Dropping a perpendicular runs the same rhombus machine in reverse: the given point rides ABOVE the line, and the arcs pass through it. Witness: the point $P = (3, 4)$, the line the x-axis. Choose the marking radius $r = 5$ — anything from just over the perpendicular distance onward will do — and note the two arc-centres it selects on the line: $X_1 = (0, 0)$ and $X_2 = (6, 0)$, both exactly at distance 5 from $P$ ($|PX_1| = \\sqrt{9 + 16} = 5$, $|PX_2| = \\sqrt{9 + 16} = 5$). The two radius-5 arcs centred at $X_1$ and $X_2$ meet twice — once at $P$, once at the mirror point $P\\,\\prime = (3, -4)$ below the line. Now name the hidden quadrilateral $X_1 P X_2 P\\,\\prime$: all four sides are 5, so it is a rhombus, and the diagonal theorem of Section 1 applies verbatim — its diagonals $X_1X_2$ and $PP\\,\\prime$ bisect each other at right angles. The crossing is $M = (3, 0)$: the foot of the dropped perpendicular, with $PM \\perp$ the line, $PM = 4$, and $M$ the midpoint of $X_1X_2$ thrown in for free. The 3-4-5 triangle appears a third time today: legs $X_1M = 3$ and $PM = 4$, hypotenuse 5.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — dropping a perpendicular (the I.12 drop). Equal arcs of radius 5 centred at X₁(0, 0) and X₂(6, 0) pass through P(3, 4); the hidden rhombus X₁PX₂P′ (mirror point below the line) has diagonals crossing at M(3, 0) — so PM = 4 stands perpendicular to the line, and M is the midpoint of X₁X₂, free.',
      svg: geo82Drop(
        'The x-axis with two arc centres X one and X two; dashed equal chords of length 5 rise from each centre to the point P at height 4; the green perpendicular drops from P to the midpoint M of the two centres with a right-angle mark, and the two compass arcs through P are drawn dashed.',
        'Two amber dashed arcs of radius 5 centred on the line pass through P above; the plum dashed chords X one P and X two P carry single ticks; the green segment PM is vertical with a right-angle mark at M, and orange double ticks mark the equal halves of the centres\u2019 join.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One machine, four propositions',
      text: 'Stand back and count: the SAME rhombus machine — equal radii from two centres, keep the diagonal — delivered the segment bisection (I.10), the angle bisection (I.9), the erected perpendicular (I.11, via the 60° walk) and the dropped perpendicular (I.12, via the equal arcs through $P$). In each case the justification is the same two-round congruence: SSS for the shared-angle round, SAS or supplementary-halves for the midpoint-and-right-angle round. This is what it means for a chapter to have a spine: four examination constructions, one proof pattern, zero new machinery. When revision time comes, practise the machine, not the four scripts separately.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the standard triangles                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The standard triangles: SSS, SAS, ASA and the right-angle family' },
    {
      kind: 'para',
      text: 'With the bisectors, the perpendiculars and the loci banked, the lesson can deliver its main payload: the standard triangles, the four ways a triangle is pinned down by given parts, each with its own construction script and its own justification. The language of registers is deliberate — each register is a fixed input-output pair: GIVEN parts in, apex out. In every case the apex arrives from two compass strokes that cross: two arcs (SSS), an arc cutting a ray (SAS, RHS), or two rays crossing (ASA). Before any construction, a gate question: do the given parts even DETERMINE a triangle? The congruence criteria lesson answered yes for the four register patterns; the inequality gate below prices the one case where the answer is quantitative. The whole lesson\u2019s machinery sits on one table:',
    },
    {
      kind: 'table',
      caption: 'The four standard-triangle registers: given parts, first moves, and where the apex comes from',
      head: ['register', 'given parts', 'first moves', 'where the apex comes from'],
      rows: [
        ['SSS', 'the three sides (here 6, 5, 4)', 'draw the base BC = 6; open to 5 and 4', 'the two arcs r_B = 5, r_C = 4 cross at the apex (and its mirror)'],
        ['SAS', 'two sides and the included angle (6, 5, 50° at B)', 'draw BC = 6; raise the 50° ray at B', 'the arc of radius 5 from B cuts the ray at the apex'],
        ['ASA', 'one side and both end angles (6; 50°, 60°)', 'draw BC = 6; raise the 50° ray at B and the 120° ray at C', 'the two rays cross at the apex'],
        ['RHS', 'right angle, hypotenuse, side (90°; 5; 3)', 'draw BC = 3; erect the perpendicular at B (I.11)', 'the arc of radius 5 centred at C cuts the perpendicular at the apex'],
      ],
    },
    {
      kind: 'para',
      text: 'Take SSS slowly, because it carries the deepest numbers. The base is $BC = 6$, from $B = (0, 0)$ to $C = (6, 0)$; the given sides are $AB = 5$ and $AC = 4$. Gate first, before the compass opens: the triangle inequality says a triangle with sides 6, 5, 4 exists exactly when each side is less than the sum of the other two — equivalently, when the base sits between $|r_B - r_C| = |5 - 4| = 1$ and $r_B + r_C = 9$. Our base 6 passes: $1 < 6 < 9$. Now the two arcs: centred at $B$ with radius 5, centred at $C$ with radius 4. They cross twice — once above the base, once below — and each crossing is a genuine apex: both arcs pass through it, so it sits at distance 5 from $B$ AND distance 4 from $C$, which is the entire meaning of SSS. The apex machine pins the crossing exactly, and the pinning is worth a derivation of its own.',
    },
    {
      kind: 'derivation',
      title: 'The SSS apex coordinate machine',
      statement: 'Claim: with the base $BC = 6$ on the x-axis from $B = (0, 0)$ to $C = (6, 0)$ and arc radii $r_B = 5$, $r_C = 4$, the apex $A = (x, h)$ satisfies $x = \\tfrac{BC^2 + r_B^2 - r_C^2}{2 \\cdot BC}$ and $h = \\sqrt{r_B^2 - x^2}$ — the coordinate machine that prices every SSS construction.',
      steps: [
        {
          label: 'Write both arc equations',
          formula: 'x^2 + h^2 = r_B^2 = 25 \\quad \\text{and} \\quad (x - 6)^2 + h^2 = r_C^2 = 16',
          explanation: 'The apex lies on BOTH arcs: distance 5 from $B$ and distance 4 from $C$. Two equations, two unknowns $x$ and $h$ — the arcs\u2019 crossing, translated into algebra.',
        },
        {
          label: 'Subtract to kill h',
          formula: '(x-6)^2 - x^2 = 16 - 25 \\Rightarrow -12x + 36 = -9',
          explanation: 'Subtracting the first equation from the second removes $h^2$ entirely — the vertical coordinate never enters, and what remains is one linear equation in $x$. Geometrically: the apex sits on the line of points whose distance DIFFERENCE is fixed.',
        },
        {
          label: 'Solve for the foot',
          formula: 'x = \\frac{45}{12} = 3.75',
          explanation: 'Linear and final: $x = 45/12 = 3.75$. The foot of the apex on the base divides $BC$ in the ratio the two given sides demand — closer to $C$ (the shorter radius) than to $B$.',
        },
        {
          label: 'Recover the height',
          formula: 'h = \\sqrt{25 - 3.75^2} = \\sqrt{10.9375} = 3.3071890',
          explanation: 'Substitute back into $x^2 + h^2 = 25$: $h^2 = 25 - 14.0625 = 10.9375$, so $h = 3.3071890$ — pinned to seven decimal places by the verification engine. The right triangle under the apex (legs 3.75 and 3.3071890, hypotenuse 5) is the SSS construction\u2019s private witness.',
        },
        {
          label: 'Count the apexes',
          explanation: 'The machine has two solutions $h = \\pm 3.3071890$: the apex above the base and its MIRROR below. Both satisfy the arcs; the two triangles are reflections of each other, congruent by SSS trivially. So SSS determines the triangle UNIQUELY up to mirror — the precise sense in which \u201cthree sides determine a triangle\u201d is true.',
        },
      ],
      result: 'The SSS apex is $(3.75, 3.3071890)$ (or its mirror) — the two-arc construction made exact, with the gate $|r_B - r_C| < BC < r_B + r_C$ guarding the square root against going negative.',
    },
    {
      kind: 'equation',
      latex: 'x = \\frac{BC^2 + AB^2 - AC^2}{2 \\cdot BC} = \\frac{36 + 25 - 16}{12} = 3.75 \\tag{8.2.1}',
      note: 'the foot of the SSS apex: subtract the two arc equations and the height cancels — witness: base 6, radii 5 and 4 give $x = 3.75$',
    },
    {
      kind: 'equation',
      latex: 'h = \\sqrt{AB^2 - x^2} = \\sqrt{25 - 14.0625} = \\sqrt{10.9375} = 3.3071890 \\tag{8.2.2}',
      note: 'the height of the SSS apex: one Pythagoras on the private right triangle — the mirror twin carries the same height with a minus sign',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the SSS two-arc construction. Base BC = 6 from B(0, 0) to C(6, 0); the arc r_B = 5 from B and the arc r_C = 4 from C cross at the apex A(3.75, 3.3071890) above the base and at its mirror A′(3.75, −3.3071890) below. The gate |5 − 4| < 6 < 9 admits the construction; the mirror pair is one triangle up to reflection.',
      svg: geo82SSSArcs(
        'A horizontal base from B at the origin to C at 6; the amber arc of radius 5 centred at B and the plum arc of radius 4 centred at C cross at the apex A above the base with the dashed height to x = 3.75, and dashed faint mirror arcs cross at A prime below the base in a shaded reflection.',
        'The upper triangle BAC is shaded plum with the apex labelled by its coordinates; the lower mirror triangle is shaded amber with dashed edges; double ticks mark the equal halves of the base, and the annotation column prints the gate, the foot 3.75 and the height 3.3071890.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the SSS script run end to end: base 6, sides 5 and 4',
      steps: [
        'Sol. Given: $BC = 6$, $AB = 5$, $AC = 4$. Gate: $|5 - 4| = 1 < 6 < 9 = 5 + 4$ — the arcs will meet, so the construction is legal.',
        'Draw the base $BC = 6$; open the compass to 5 and swing the arc centred at $B$; open to 4 and swing the arc centred at $C$.',
        'The arcs cross at $A = (3.75, 3.3071890)$ above the base — check: $|AB| = \\sqrt{3.75^2 + 3.3071890^2} = \\sqrt{10.9375 + 14.0625} = 5$ and $|AC| = \\sqrt{2.25^2 + 3.3071890^2} = \\sqrt{5.0625 + 10.9375} = 4$.',
        'So, the triangle is fixed: join $A$ to $B$ and $C$. The mirror crossing below gives the reflected twin — the SAME triangle, flipped.',
        'Hence the SSS construction yields apex $(3.75, 3.3071890)$, height $\\sqrt{10.9375}$, unique up to mirror — every printed digit engine-checked.',
      ],
      answer: 'apex (3.75, 3.3071890); height √10.9375 = 3.3071890; one triangle up to mirror.',
      figures: [
        {
          caption: 'Illustration 2 on the figure: the two arcs r = 5 and r = 4 over base 6 meeting at A(3.75, 3.3071890), with the dashed height and the private 3.75-3.3072-5 right triangle.',
          svg: geo82MiniSSS(
            'A small plate of the SSS construction: base from B to C of length 6, the arc of radius 5 from B and the arc of radius 4 from C crossing at the apex A with a dashed height of 3.3071890 down to the foot.',
            'The shaded triangle BAC sits over the base with both construction arcs drawn dashed beyond the apex, and the height drops to the foot at 3.75.',
          ),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The inequality gate: where the arcs cannot meet',
      text: 'The square root in the apex machine refuses to run when $r_B^2 - x^2 < 0$, and the geometry behind that refusal is the triangle inequality: the arcs of radii $r_B$ and $r_C$ meet iff $|r_B - r_C| < BC < r_B + r_C$. Push the base to $BC = 10$ with the same radii 5 and 4: then $10 > 9 = 5 + 4$, the arcs pass each other by on parallel tracks and NEVER cross — there is no triangle, and the machine\u2019s $h$ comes out not-a-number, the algebra\u2019s way of agreeing with the compass. Pull the base to exactly $BC = 9$: the arcs touch at ONE point ON the line — the \u201ctriangle\u201d has zero height, a degenerate segment. And squeeze the base below $|r_B - r_C| = 1$ and one arc hides entirely inside the other. The gate is not pedantry: it is the exact boundary between constructible and impossible, and Exercise 12 walks it in full.',
    },
    {
      kind: 'para',
      text: 'The SAS register runs ray-first, arc-second. Given the base $BC = 6$, the side $AB = 5$ and the included angle $\\angle B = 50^\\circ$: draw the base, then raise the ray from $B$ at $50^\\circ$ (in honest compass work a $50^\\circ$ angle arrives on the paper protractor-drawn or pre-given — the compass-constructible angles are the dyadic relatives of $60^\\circ$; the register does not care how the angle got there). Then open the compass to 5 and cut the ray: the cut is the apex. In coordinates the cut is forced: apex $= B + 5 \\cdot (\\cos 50^\\circ, \\sin 50^\\circ) = (3.2139380, 3.8302222)$ — pinned to seven decimals. The re-measure check closes the loop: the third side, computed from the distance formula or the law of cosines ($AC^2 = 5^2 + 6^2 - 2 \\cdot 5 \\cdot 6 \\cdot \\cos 50^\\circ = 61 - 38.5672566 = 22.4327434$), comes to $AC = 4.7363217$ — and feeding $(3.2139380, 3.8302222)$ back into $|A - C|$ returns the same number, which is what \u201cthe apex is where the arc cuts the ray\u201d means numerically.',
    },
    {
      kind: 'para',
      text: 'The ASA register runs ray-and-ray, and the sine engine prices it. Given the base $BC = 6$ with $\\angle B = 50^\\circ$ and $\\angle C = 60^\\circ$: draw the base, raise the $50^\\circ$ ray at $B$, and raise the ray at $C$ making $60^\\circ$ with the base — which points at $180^\\circ - 60^\\circ = 120^\\circ$. The rays cross at the apex, and the third angle needs no construction at all: $\\angle A = 180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$. The sine rule then prices both unknown sides in one breath: $AB = 6 \\cdot \\tfrac{\\sin 60^\\circ}{\\sin 70^\\circ} = 5.5296299$ and $AC = 6 \\cdot \\tfrac{\\sin 50^\\circ}{\\sin 70^\\circ} = 4.8912448$, with the apex at $A = AB \\cdot (\\cos 50^\\circ, \\sin 50^\\circ) = (3.5543776, 4.2359423)$ — every figure re-derived by the engine from the raw ray crossing, so the sine engine and the compass agree digit for digit.',
    },
    {
      kind: 'equation',
      latex: 'AB = BC \\cdot \\frac{\\sin \\angle C}{\\sin \\angle A} = 6 \\cdot \\frac{\\sin 60^\\circ}{\\sin 70^\\circ} = 5.5296299 \\tag{8.2.3}',
      note: 'the ASA sine engine: the base over the sine of the opposite angle sets the exchange rate — the same engine returns $AC = 4.8912448$',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the ASA script and its sine-engine check',
      steps: [
        'Sol. Given: $BC = 6$, $\\angle B = 50^\\circ$, $\\angle C = 60^\\circ$. The third angle is forced: $\\angle A = 180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$.',
        'Now, the rays: from $B$ at $50^\\circ$ above the base; from $C$ at $120^\\circ$ (the $60^\\circ$ base angle seen from inside). They cross at the apex $A$.',
        'So, price the sides by the sine engine: $AB = 6 \\cdot \\tfrac{\\sin 60^\\circ}{\\sin 70^\\circ} = 5.5296299$, and $AC = 6 \\cdot \\tfrac{\\sin 50^\\circ}{\\sin 70^\\circ} = 4.8912448$.',
        'Check by re-measuring: the apex sits at $A = (3.5543776, 4.2359423)$, and $|A - B| = \\sqrt{3.5543776^2 + 4.2359423^2} = 5.5296299$ — the engine confirms the sine rule to the last printed digit.',
        'Hence $AB = 5.5296299$, $AC = 4.8912448$, apex $(3.5543776, 4.2359423)$ — the ASA register, constructed and priced.',
      ],
      answer: 'AB = 5.5296299; AC = 4.8912448; apex (3.5543776, 4.2359423).',
      figures: [
        {
          caption: 'Illustration 3 on the figure: the two rays at 50° and 120° over base 6 crossing at A(3.5544, 4.2359), with the sine-engine length AB = 5.5296299 printed beneath.',
          svg: geo82MiniASA(
            'A small plate of the ASA construction: base from B to C of length 6, the dashed ray at 50 degrees from B and the dashed ray at 120 degrees from C crossing at the apex A above the base.',
            'The shaded triangle carries red angle marks at both base ends, and the caption line prints the sine-engine price of side AB.',
          ),
        },
      ],
    },
    {
      kind: 'para',
      text: 'The RHS register is the right-angle family\u2019s whole story: given the right angle, the HYPOTENUSE and one side, the triangle is forced — and the right angle itself comes free of any protractor, because Section 3\u2019s I.11 builds it with three arcs. Script: draw the given side $BC = 3$ on the base; erect the perpendicular at $B$ by the 60° + 60° walk; open the compass to the hypotenuse 5 and swing the arc centred at $C$ — it cuts the perpendicular ray at the apex $A$, and the triangle $ABC$ is right-angled at $B$ with $AB = \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4$: the 3-4-5 triangle, constructed rather than remembered. The arc\u2019s honesty condition deserves its own sentence: the perpendicular ray from $B$ has its closest point to $C$ at exactly $BC = 3$ (that is what perpendicular MEANS — shortest distance), and distances along the ray grow from 3 upward, so the radius-5 arc meets the ray in exactly one point IFF the hypotenuse exceeds the side, $5 > 3$. Give hypotenuse 3 and side 5 and the arc never reaches the ray — the register refuses the job, exactly as the congruence lesson promised.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the register plate. Three panels, one discipline. SAS: base 6, ray at 50°, arc of radius 5 — apex (3.2139, 3.8302). ASA: base 6, rays at 50° and 120° — apex (3.5544, 4.2359), AB = 5.5296299. RHS: side 3, the I.11 perpendicular at B, the hypotenuse arc of radius 5 from C — apex at leg 4.',
      svg: geo82RegisterPlate(
        'Three small construction panels side by side: SAS with the 50 degree ray and cutting arc, ASA with two crossing dashed rays, and RHS with a perpendicular at B and the hypotenuse arc from C, each panel shading its triangle and labelling the apex.',
        'The SAS panel shows the double red arc at B and the resulting triangle; the ASA panel shows two dashed rays crossing at the apex with red angle marks at both base ends; the RHS panel shows the amber hypotenuse arc cutting the vertical perpendicular, with the right angle marked at B.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 5. the perimeter-and-angles classic                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The perimeter-and-angles classic: the double triangle' },
    {
      kind: 'para',
      text: 'Here is the examination classic that defeats every naive script: construct a triangle whose PERIMETER is 12 and whose angles are $60^\\circ$, $40^\\circ$ and $80^\\circ$. The difficulty is structural — no side is given, so there is no base to draw and no arc to swing; the three given angles live at three different vertices that do not exist yet. The classic solves it with one beautiful inversion: build a BIGGER triangle that carries the perimeter as its base, then bisect the big triangle\u2019s sloping sides back down onto that base. The big triangle is called the double triangle, and its base-end angles are the HALVES of the target\u2019s base angles — the whole trick lives in that halving, and the justification (Exercise 15) is two isosceles triangles deep. The script:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Draw the base segment $PQ = 12$ — the whole perimeter laid out straight, endpoints $P = (0, 0)$ and $Q = (12, 0)$.',
        'At $P$ raise the ray at $30^\\circ$ — HALF the target\u2019s $60^\\circ$ base angle; at $Q$ raise the ray at $40^\\circ$ — HALF the target\u2019s $80^\\circ$. Let the rays meet at $R$: the double triangle $PRQ$ has base angles $30^\\circ$ and $40^\\circ$, apex $\\angle PRQ = 180^\\circ - 30^\\circ - 40^\\circ = 110^\\circ$, and sides $PR = 8.2084834$, $QR = 6.3850666$ (the sine engine against $\\angle R = 110^\\circ$).',
        'Bisect the segment $PR$ with the perpendicular bisector of Section 1, and let it meet $PQ$ at $B$; bisect $RQ$ the same way, meeting $PQ$ at $C$. The bisector hands over $PB = RB$ and $CQ = RC$ — equal by construction, which is the entire engine.',
        'Join $R$ to $B$ and $C$: the triangle $RBC$ is the answer, with $B = (4.7391701, 0)$ and $C = (7.8324437, 0)$.',
        'Re-measure everything: $\\angle RBC = 60^\\circ$ and $\\angle RCB = 80^\\circ$ (the base angles recovered), $\\angle BRC = 40^\\circ$ (the apex), and $PB + BC + CQ = 12$ exactly — the perimeter, kept honest.',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the double-triangle trick. On the perimeter laid flat as PQ = 12, the half-angle rays at 30° (from P) and 40° (from Q) meet at R, giving the double triangle with apex 110° = 30° + 40° + 40°. The perpendicular bisectors of PR and QR cut the base at B(4.7391701, 0) and C(7.8324437, 0), and the shaded triangle RBC carries the target angles 60°, 80°, 40° with the perimeter PB + BC + CQ = 12.',
      svg: geo82DoubleTriangle(
        'A long base segment P to Q of length 12; a ray at 30 degrees from P and a ray at 40 degrees from Q meet at the apex R of a tall light triangle; the two green dashed perpendicular bisectors of the sloping sides drop to the base at B and C, and the small filled triangle RBC inside carries the target angles.',
        'The double triangle PRQ is lightly shaded with its 110 degree apex split by red arcs into 30, 40 and 40; the inner target triangle RBC is shaded amber with orange angle marks 60 at B and 80 at C; the annotation column prints the sine-engine side lengths and the bisector equalities.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the classic worked: perimeter 12, angles 60°, 40°, 80°',
      steps: [
        'Sol. The perimeter is $12$ and the target angles are $60^\\circ$, $40^\\circ$, $80^\\circ$. No side is given, so lay the perimeter flat: $PQ = 12$.',
        'Now, the half-angle rays: at $P$ raise $30^\\circ$ (half of 60°), at $Q$ raise $40^\\circ$ (half of 80°). They meet at $R = (7.1087552, 4.1042417)$, with $PR = 8.2084834$, $QR = 6.3850666$ and apex $\\angle PRQ = 110^\\circ$.',
        'So, bisect back: the perpendicular bisector of $PR$ meets $PQ$ at $B = (4.7391701, 0)$ with $PB = RB$; the perpendicular bisector of $RQ$ meets $PQ$ at $C = (7.8324437, 0)$ with $CQ = RC$.',
        'Check the recovery: $\\triangle PBR$ is isosceles ($PB = RB$), so the exterior angle at $B$ is $30^\\circ + 30^\\circ = 60^\\circ$; likewise the exterior at $C$ is $40^\\circ + 40^\\circ = 80^\\circ$; and $\\angle BRC = 180^\\circ - 60^\\circ - 80^\\circ = 40^\\circ$.',
        'Hence triangle $RBC$ has angles $60^\\circ$, $80^\\circ$, $40^\\circ$ and perimeter $PB + BC + CQ = 12$ exactly — the classic delivered, with the recovered base angles summing to $60 + 80 = 140$.',
      ],
      answer: 'triangle RBC: angles 60°, 80°, 40°; perimeter exactly 12; B = (4.7391701, 0), C = (7.8324437, 0).',
    },
    {
      kind: 'para',
      text: 'Why the halving is the whole trick: the bisector\u2019s gift $PB = RB$ makes $\\triangle PBR$ ISOSCELES, so its base angles match — $\\angle BPR = \\angle BRP = 30^\\circ$ — and the exterior angle of that pair at $B$ (outside the small triangle, inside the target) is their sum, $60^\\circ$. The half-angle at $P$ has doubled itself back into the full target angle, purely because the bisector made two sides equal. The same doubling runs at $Q$ for the $80^\\circ$, and the leftover angle at $R$ inside the target triangle is $180^\\circ - 60^\\circ - 80^\\circ = 40^\\circ$ — the third target angle, unconstructed, arrived by subtraction. Notice also where the apex\u2019s $110^\\circ$ went: $30^\\circ + 40^\\circ$ of it is spent on the two aisle halves flanking the target triangle, and $40^\\circ$ remains as the target\u2019s own apex. Exercise 15 writes the full justification out; the examination version asks for exactly the two isosceles sentences plus the perimeter sum, each worth its own mark.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the verification habit and the exam corner                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The verification habit and the examination corner' },
    {
      kind: 'para',
      text: 'Every triangle this lesson built is checkable, and that is not a slogan — it is the marking scheme. A construction that cannot be re-measured against its givens is a drawing, not a solution; one that can is a SOLUTION, and the difference is worth real marks. The habit costs thirty seconds: after the compass stops, verify every given against the finished figure. The tour below is the whole lesson compressed into six checks — run them in order and no register can lie to you:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Perpendicular bisector: fold the mental page — or measure — A to the line equals B to the line at TWO points of the drawn bisector, and the right angle at the midpoint. Witness: on x = 4, every point carries $\\sqrt{16 + y^2}$ both ways.',
        'Angle bisector: drop the perpendiculars from any interior point of the drawn ray to the two sides; the two drops must read equal (the AAS/HL theorem of Section 2).',
        'I.11: the erected line must meet the marking arc\u2019s two line-points at $60^\\circ + 30^\\circ = 90^\\circ$ — measure the 90 at C, and the two equilateral 60s while the arcs are still visible.',
        'SSS: re-measure all three sides against the givens — on the witness, the apex must sit at $(3.75, 3.3071890)$ over base 6, giving $|AB| = 5$ and $|AC| = 4$ to the last printed digit.',
        'SAS and ASA: re-measure the given side(s), the given angle(s), and the COMPUTED side: $AB = 5.5296299$ must come off the ruler for the ASA witness, apex $(3.5543776, 4.2359423)$.',
        'RHS and the double triangle: the right angle reads 90 at B; the recovered triangle reads $60^\\circ$, $80^\\circ$, $40^\\circ$ and its three pieces tile $PQ = 12$ exactly.',
      ],
    },
    {
      kind: 'para',
      text: 'The examination corner, for the CBSE-style constructions paper, runs on a fixed economy: the construction itself carries one mark, the NAMING of every constructed point and line carries one, and the JUSTIFICATION — the why for each move, in SSS/SAS/AAS/HL/rhombus-diagonal language — carries the rest. That split tells you exactly how to write: full arcs (not ticks pretending to be arcs), every crossing lettered as you go, and one sentence per move tying it to a named theorem. The three killers of marks are all avoidable: arcs sketched so faintly the examiner cannot see the compass did the work; conclusions asserted (\u201cthen CD bisects AB\u201d) without the SSS or CPCT sentence that earns them; and angles built by protractor where the question demanded compass — the 60° family comes from equilateral triangles, the 30° and 45° and 90° from bisections and the I.11 walk, and everything else must be honestly labelled as given.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style marking scheme, restated as a checklist',
      text: 'For each construction item (SSS, SAS, ASA, RHS, bisection, perpendicular, the perimeter classic): (1) draw the full construction arcs and letter every crossing — construction mark; (2) name the answer object explicitly (\u201cthe required triangle is $RBC$\u201d) — naming mark; (3) write the justification chain, one theorem per move: the rhombus diagonal theorem for bisections, SAS/SSS for the equidistance loci, the equilateral 60s and the SSS halving for I.11, the diagonal theorem again for I.12, the gate and the apex machine for SSS, the sine engine for ASA, the closest-point argument for RHS, and the two isosceles sentences plus the perimeter sum for the double triangle — justification marks. A construction without its justification is half an answer; the engine\u2019s re-measurement habit is how you know the other half is true.',
    },
    {
      kind: 'para',
      text: 'Where does this sit in the chapter? Lesson 8.1 gave the discipline; this lesson gave the standard repertoire — every construction an examiner can ask, each reduced to one machine and one proof pattern. The next lesson (8.3) leans on today\u2019s perpendiculars and bisectors to construct tangents and similar figures by compass, and the chapter\u2019s later lessons will call for the standard triangles constantly, as the private engines inside bigger figures. Keep the register table and the apex machine warm: they are the vocabulary with which the rest of the constructions chapter is spoken.',
    },

    /* -------------------------------------------------------------- */
    /* 7. collected law: formula cards                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Collected law: the formula cards' },
    {
      kind: 'para',
      text: 'Five cards collect the lesson for the revision sheet. The first is the SSS apex machine — the two-arc crossing turned into coordinates. The second and third are the register engines for ASA and SAS. The fourth is the gate that decides, before the compass opens, whether the arcs can meet at all. The fifth is the pair of locus equivalences that every bisection theorem in the lesson hangs from.',
    },
    {
      kind: 'formula',
      name: 'The SSS apex machine',
      latex: 'x = \\frac{BC^2 + AB^2 - AC^2}{2\\,BC} \\;\\; \\text{and} \\;\\; h = \\sqrt{AB^2 - x^2}',
      note: 'the two-arc crossing pinned in coordinates — witnesses: base 6 with radii 5, 4 gives x = 3.75, h = √10.9375 = 3.3071890; the 5-5-8 triangle gives x = 4, h = 3; the mirror apex carries −h',
    },
    {
      kind: 'formula',
      name: 'The ASA sine engine',
      latex: 'AB = BC \\cdot \\frac{\\sin \\angle C}{\\sin \\angle A}',
      note: 'the base over the sine of its opposite angle sets the exchange rate — witness: base 6, angles 50° and 60° give AB = 6·sin60°/sin70° = 5.5296299 and AC = 6·sin50°/sin70° = 4.8912448, apex (3.5543776, 4.2359423)',
    },
    {
      kind: 'formula',
      name: 'The SAS ray-arc apex',
      latex: 'A = B + AB \\cdot (\\cos \\angle B, \\; \\sin \\angle B)',
      note: 'the arc cuts the raised ray where the cosine and sine put it — witness: base 6, angle 50°, side 5 give apex (3.2139380, 3.8302222), and the law of cosines agrees: AC = 4.7363217',
    },
    {
      kind: 'formula',
      name: 'The triangle-inequality gate',
      latex: '|r_B - r_C| < BC < r_B + r_C',
      note: 'the SSS arcs meet iff the base sits strictly between the radius gap and the radius sum — radii 5 and 4: base 6 legal, base 9 degenerate (h = 0 on the line), base 10 impossible (nowhere to meet)',
    },
    {
      kind: 'formula',
      name: 'The two loci, both directions',
      latex: '|PA| = |PB| \\iff P \\in \\text{perp bis of } AB; \\quad d(P, OA) = d(P, OB) \\iff P \\text{ on bis of } \\angle AOB',
      note: 'endpoints versus SIDES: SAS/AAS forward, SSS/HL back — the witness sweep on x = 4 runs √65 = 8.0622577, √17.69 = 4.2059482, 4, √20.84 = 4.5650849, √97 = 9.8488578, each distance paid twice',
    },

    /* -------------------------------------------------------------- */
    /* 8. the working vocabulary                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The working vocabulary' },
    {
      kind: 'terms',
      items: [
        { term: 'perpendicular bisector', def: 'The line through the midpoint of a segment, perpendicular to it — constructed by two equal arcs from the endpoints. It is EXACTLY the locus of points equidistant from the endpoints: forward by SAS, converse by SSS.' },
        { term: 'angle bisector', def: 'The ray splitting an angle into two equal halves — constructed by the marking arc plus two equal arcs (I.9). It is exactly the locus of points equidistant from the two SIDES: forward by AAS, converse by HL.' },
        { term: 'rhombus witness', def: 'The quadrilateral with all four sides equal that the equal-radii arc trick builds as a by-product — the witness rhombus ACBD over AB = 8 with arcs r = 5 has sides 5, 5, 5, 5 and diagonals 8 and 6.' },
        { term: 'diagonal theorem', def: 'In a rhombus the diagonals bisect each other at right angles, and each bisects the angles at its own vertices — proved by SSS then SAS with CPCT; it is the justification engine for I.9, I.10 and I.12.' },
        { term: 'CPCT justification', def: 'Corresponding Parts of Congruent Triangles are Corresponding parts of the other triangle — the sentence that converts a congruence into the needed equality. Examiners award the justification mark for naming the criterion (SSS/SAS/AAS/HL) AND writing the CPCT conclusion.' },
        { term: 'SSS construction', def: 'Triangle from three sides: base drawn, two arcs of the given radii, apex at the crossing. Apex machine: $x = \\tfrac{BC^2 + AB^2 - AC^2}{2\\,BC}$, $h = \\sqrt{AB^2 - x^2}$ — witness (base 6; 5, 4): $(3.75, 3.3071890)$.' },
        { term: 'SAS', def: 'Triangle from two sides and the INCLUDED angle: ray raised at the given angle, arc of the given side length cutting it. Apex witness: $B + 5(\\cos 50^\\circ, \\sin 50^\\circ) = (3.2139380, 3.8302222)$ with $AC = 4.7363217$.' },
        { term: 'ASA', def: 'Triangle from one side and both end angles: two rays raised at the given angles, apex at the crossing. The sine engine prices the sides: base 6 with 50°, 60° gives $AB = 5.5296299$, $AC = 4.8912448$.' },
        { term: 'RHS', def: 'Right angle, Hypotenuse, Side: the right angle built by I.11, the hypotenuse arc swung from the far end of the given side. The arc meets the perpendicular ray exactly once iff hyp > side — witness: hyp 5, side 3, leg 4 (the 3-4-5 triangle).' },
        { term: 'mirror twin', def: 'The second crossing of the SSS arcs, below the base: a reflected copy of the same triangle. SSS determines the triangle UNIQUELY up to this mirror — apexes $(3.75, \\pm 3.3071890)$ over base 6 with radii 5 and 4.' },
        { term: 'the inequality gate', def: '$|r_B - r_C| < BC < r_B + r_C$: the exact condition for the two arcs to meet. Radii 5 and 4 admit base 6, collapse at base 9 (apex on the line, height 0) and fail at base 10 (nowhere to meet).' },
        { term: 'the double triangle', def: 'The bigger triangle built on the perimeter as base, with the HALVES of the target base angles at its ends: bisect its sloping sides back onto the base and the target falls out — perimeter 12 with 60°, 40°, 80° gives $B = (4.7391701, 0)$, $C = (7.8324437, 0)$, angles 60/80/40, perimeter exactly 12.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. quiz (key [4,1,2,3,0] — PINNED)                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A point X satisfies XA = XB, where A and B are the endpoints of a given segment. Which of the following is GUARANTEED?',
          options: [
            'X lies on the segment AB itself, somewhere between A and B',
            'X lies on the perpendicular bisector of AB only if it also lies on AB',
            'X is the midpoint of AB',
            'X lies on the bisector of angle AXB, at distance 5 from both ends',
            'X lies on the perpendicular bisector of AB — the equidistant locus, in the converse direction',
          ],
          answer: 4,
          explain: 'The converse locus theorem of Section 2: a point equidistant from the two endpoints lies ON the perpendicular bisector — proved by joining X to the midpoint M and running SSS on triangles XMA and XMB (XA = XB given, AM = BM, XM shared), then reading the equal supplementary halves as the right angle at M. Option (a) is false in general: equidistant points are plentiful off the segment — every point of the bisector line, above and below. Option (b) invents a membership condition the theorem never states; on the segment, the only equidistant point is the midpoint, which is option (c) — a possible special case, not a guarantee for an arbitrary X. Option (d) confuses the two loci: the bisector of angle AXB is a different line entirely, and the number 5 is imported from nowhere.',
        },
        {
          q: 'In the rhombus ACBD built by arcs of radius 5 over the segment AB = 8 (C above, D below), the diagonal CD —',
          options: [
            'equals AB = 8, since both are diagonals of the same rhombus',
            'measures 6, crosses AB at the midpoint M(4, 0), and is perpendicular to AB — the bisector itself',
            'is parallel to AB and twice as long as the rhombus side',
            'passes through A and B, because all four sides are equal',
            'has length 5, matching the four equal sides',
          ],
          answer: 1,
          explain: 'The rhombus ACBD has sides AC = CB = BD = DA = 5; its diagonals are AB = 8 (horizontal, from (0, 0) to (8, 0)) and CD = 3 − (−3) = 6 (vertical, from (4, 3) to (4, −3)), crossing at M(4, 0) — and the diagonal theorem (SSS then SAS with CPCT) says they bisect each other at right angles. So CD is the perpendicular bisector of AB. Option (a) is the classic slip: the diagonals of a rhombus bisect each other but are equal only in a SQUARE — here 8 ≠ 6. Option (c) is geometrically impossible: the diagonals CROSS, and no line through both C and D can be parallel to AB. Option (d) confuses sides with diagonals — a diagonal connecting A and B would make ACBD degenerate. Option (e) grabs the side length for the diagonal: the sides are 5; the vertical diagonal is the doubled height √(25 − 16)·2 = 6.',
        },
        {
          q: 'With base BC = 6 and arcs of radii r_B = 5 (centred at B) and r_C = 4 (centred at C), the two arcs meet —',
          options: [
            'in infinitely many points, so the triangle is not determined',
            'nowhere, because 5 + 4 = 9 is less than the base 6',
            'at exactly two points, (3.75, 3.3071890) and its mirror (3.75, −3.3071890) — one triangle up to reflection',
            'at exactly one point, since two distinct arcs can never cross twice',
            'only when the two radii are equal',
          ],
          answer: 2,
          explain: 'The apex machine pins the crossing: x = (36 + 25 − 16)/12 = 45/12 = 3.75 and h = √(25 − 3.75²) = √10.9375 = 3.3071890 — and the mirror twin (3.75, −3.3071890) satisfies the same two arc equations, so the arcs cross exactly twice, once on each side of the base. Two crossings, but ONE triangle up to reflection (SSS uniqueness). Option (a) mistakes the situation: two circles (or arcs) meet in at most two points, and the triangle is fully determined. Option (b) inverts the gate arithmetic — 9 > 6, so the base sits INSIDE the legal band |5 − 4| < 6 < 9, and the arcs do meet. Option (c) is wrong as stated: two circles meet in 0, 1 or 2 points; two crossings is the generic case here. Option (e) adds a condition the gate never demands — equal radii give isosceles triangles, but unequal radii 5 and 4 are perfectly legal.',
        },
        {
          q: 'A triangle is built on base BC = 6 with angle B = 50° and angle C = 60°. The side AB comes out as —',
          options: [
            '6·sin50°/sin60° ≈ 5.3060, by pairing each angle with its neighbouring side',
            'exactly 5, since the base is 6 and the largest side cannot exceed it',
            '3.2139, the horizontal coordinate of the apex from the SAS register',
            '6·sin60°/sin70° = 5.5296299 — the sine engine against angle A = 70°',
            '4.8912448, which is AC rather than AB',
          ],
          answer: 3,
          explain: 'The third angle is forced first: ∠A = 180° − 50° − 60° = 70°. Then the sine rule prices AB — the side OPPOSITE ∠C = 60°: AB = 6·sin60°/sin70° = 5.5296299, and the ray crossing confirms it: the apex sits at (3.5543776, 4.2359423), exactly 5.5296299 from B. Option (a) is the neighbour-swap: sin50° pairs with side AC (opposite B), not AB — the wrong pairing gives 5.3060. Option (b) invents a non-rule: no principle bounds a side by the largest given side (here AB = 5.5296 < 6 anyway, but the reason is the sine engine, not a ceiling). Option (c) imports the SAS witness\u2019s apex x-coordinate — a different register, different givens. Option (d) computes the correct side AC = 6·sin50°/sin70° = 4.8912448 and mislabels it AB.',
        },
        {
          q: 'To construct a triangle of perimeter 12 with angles 60°, 40° and 80°, the double triangle on PQ = 12 is raised with base-end angles —',
          options: [
            '30° and 40°, the halves of 60° and 80°; the bisectors of PR and QR then cut off PB = RB and CQ = RC, recovering 60 + 80 = 140 at the base',
            '60° and 80°, the target angles placed directly at the base ends of PQ',
            '40° and 40°, the apex angle halved symmetrically at both ends',
            '90° at each end, perpendicular rays being the easiest to raise',
            '20° and 20°, one third of each base angle, to leave room for the apex',
          ],
          answer: 0,
          explain: 'The trick halves the base angles: rays at 30° from P and 40° from Q meet at R (double apex 110°), the perpendicular bisectors of PR and QR land at B(4.7391701, 0) and C(7.8324437, 0), and the two isosceles triangles PBR and QCR DOUBLE the halves back into the target angles 60° and 80° at the base — which sum to 140, leaving apex ∠BRC = 40°, with PB + BC + CQ = 12 exactly. Option (b) builds the full angles at the base ends: the rays then meet far too steeply, and the isosceles recoveries never fire because no bisection is in play. Option (c) halves the wrong angle — the apex angle belongs at the TOP of the double triangle, and here it is not even given (it arrives as 180 − 30 − 40 = 110). Option (d) constructs perpendiculars, which fixes both base angles at 90° and can never reach 60/80. Option (e) thirds instead of halves: the recovery doubles whatever is at the base ends, so 20° would come back as 40°, not 60°.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. exercises                                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Bisectors, Perpendiculars and the Standard Triangles',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State, straight from the definitions: (i) the locus of points equidistant from two given points; (ii) the locus of points equidistant from the two SIDES of an angle; (iii) the quadrilateral the equal-radii arc trick builds, whose diagonal does the bisecting.',
            solution: [
              'Read each phrase back against Sections 1 and 2 — no construction is needed, only the vocabulary.',
              '(i) The locus of points equidistant from two given points is the perpendicular bisector of the segment joining them — forward by SAS, converse by SSS, both proved in Section 2.',
              '(ii) The locus of points equidistant from the two SIDES of an angle is the bisector of the angle — forward by AAS, converse by HL, distance meaning perpendicular distance.',
              '(iii) The equal-radii trick builds a rhombus — all four sides equal — and the diagonal theorem makes one of its diagonals do the bisecting.',
              'Hence: perpendicular bisector; angle bisector; rhombus.',
            ],
            answer: 'perpendicular bisector; angle bisector; rhombus.',
          },
          {
            q: 'A segment AB = 8 is drawn, and arcs of radius 5 centred at A and at B meet at C on one side. (i) Why is AC = BC = 5 automatic, with no measuring? (ii) Which single further stroke completes the perpendicular bisector, and why is one crossing not enough?',
            solution: [
              '(i) The arc centred at A of radius 5 is exactly the set of points at distance 5 from A, so C, lying on it, has AC = 5 — the compass setting IS the guarantee. Likewise BC = 5 because C lies on the arc centred at B.',
              'The two equalities together say C is equidistant from A and B — one point of the bisector.',
              '(ii) Swing the SAME two arcs on the other side of AB: they meet again at D, equidistant from A and B by the same compass argument.',
              'Then Section 2\u2019s locus theorem finishes it: the equidistant set is ONE line — the perpendicular bisector — and it contains both C and D; so the single stroke CD is the perpendicular bisector.',
              'Why one crossing is not enough: a single point C names only a point of the line, and the line through C perpendicular to AB is not yet located without D (or without re-deriving the perpendicularity). Two points determine the line honestly.',
              'Hence the arcs give the equal distances, and the mirrored pair of crossings CD completes the bisector.',
            ],
            answer: 'AC = BC = 5 by the compass settings; the mirrored arcs give D, and CD is the perpendicular bisector.',
          },
          {
            q: 'In bisecting the 60° angle at O with marking radius 3, the marks land at P(3, 0) and Q(1.5, 2.5980762). Show that PQ = 3, name the triangle OPQ, and state what the two equal-radius arcs from P and Q deliver.',
            solution: [
              'Both marks sit ON the marking arc of radius 3, so OP = OQ = 3 and triangle OPQ is isosceles.',
              'The apex angle is the given 60°, so the base angles share the remaining 120° in equal halves: 60° each. An isosceles triangle with apex 60° is equilateral.',
              'Directly: PQ = 2 · 3 · sin 30° = 6 · 0.5 = 3 — the chord of a 60° arc equals the radius.',
              'So OPQ is equilateral with all three sides 3.',
              'The two arcs of radius 3 from P and Q meet at W with WP = WQ = 3 — the fourth vertex of the rhombus OPWQ, whose diagonal OW bisects the angle into 30° + 30° and crosses PQ at right angles (OW = 3√3 ≈ 5.1961524).',
              'Hence PQ = 3, OPQ equilateral, and the arcs deliver the rhombus vertex W that completes the construction.',
            ],
            answer: 'PQ = 3; OPQ is equilateral; the arcs deliver W, the fourth vertex of rhombus OPWQ.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Construct-and-justify (exam-style): the segment AB = 8 is given, and the arcs of radius 5 meet at C(4, 3) above and D(4, −3) below. Compute all four sides of ACBD, both diagonals, their crossing M, and the right triangle inside; then name the diagonal that bisects AB and justify it in one sentence.',
            solution: [
              'The four sides: AC = √((4−0)² + (3−0)²) = √(16 + 9) = 5; BC = √((4−8)² + 3²) = √(16 + 9) = 5; AD = 5 and BD = 5 by the same arithmetic below the segment. All four sides equal: ACBD is a rhombus.',
              'The diagonals: AB = 8 (horizontal, from (0, 0) to (8, 0)) and CD = 3 − (−3) = 6 (vertical, from (4, 3) to (4, −3)).',
              'The crossing M: the vertical diagonal sits at x = 4 and the horizontal at y = 0, so M = (4, 0).',
              'The right triangle inside: A(0, 0), M(4, 0), C(4, 3) has legs AM = 4 and MC = 3 with hypotenuse AC = 5 — the 3-4-5 witness.',
              'The bisecting diagonal is CD: it joins the two points C and D that are equidistant from A and B, and the locus theorem says the equidistant set is exactly the perpendicular bisector — one sentence, justified.',
              'Hence sides 5, 5, 5, 5; diagonals 8 and 6; M(4, 0); triangle AMC is 3-4-5; CD is the perpendicular bisector.',
            ],
            answer: 'sides 5, 5, 5, 5; diagonals 8 and 6; M(4, 0); AMC is 3-4-5; CD is the perpendicular bisector.',
            figures: [
              {
                caption: 'Exercise 4, solved on the figure: the rhombus ACBD over AB = 8 with arcs r = 5 — sides 5, diagonals 8 and 6 crossing at M(4, 0), the 3-4-5 triangle AMC shaded.',
                svg: geo82SolRhombus('The rhombus construction solved: two dashed arcs of radius 5 over the segment AB of length 8 meet at C above and D below, forming the rhombus with both diagonals drawn, the crossing M marked with a right angle, and the shaded 3-4-5 triangle AMC.'),
              },
            ],
          },
          {
            q: 'P = (3, 4) is given above the x-axis, and the two arcs of radius 5 centred at (0, 0) and (6, 0) both pass through P. Find the foot M of the dropped perpendicular, the length PM, and name the theorem the construction proves.',
            solution: [
              'Check the arcs honestly: |PX₁| = √(3² + 4²) = √(9 + 16) = 5 and |PX₂| = √((3−6)² + 4²) = 5 — P lies on both, as claimed.',
              'The hidden quadrilateral X₁ P X₂ P′ (with P′ = (3, −4), the arcs\u2019 second crossing) has all four sides equal to 5: a rhombus.',
              'By the diagonal theorem its diagonals X₁X₂ and PP′ bisect each other at right angles — so PP′ crosses the x-axis at the midpoint of X₁X₂: M = (3, 0).',
              'The length: PM = 4 (from P(3, 4) straight down to (3, 0)), and PM ⊥ the x-axis — the right angle the diagonal theorem guaranteed.',
              'The theorem proved: the perpendicular from a point to a line is constructible with compass alone, and the foot arrives as a free midpoint. The 3-4-5 triangle under P prices it: legs 3 and 4, hypotenuse 5.',
              'Hence M = (3, 0), PM = 4, PM perpendicular to the line.',
            ],
            answer: 'M(3, 0); PM = 4; PM ⊥ the x-axis — the drop is the rhombus diagonal.',
          },
          {
            q: 'The 60° angle at O is bisected with marking radius 3, giving P(3, 0), Q(1.5, 2.5980762) and W(4.5, 2.5980762). Verify PQ = 3, compute the diagonal OW, and confirm with a dot product that OW ⊥ PQ.',
            solution: [
              'PQ: the distance from (3, 0) to (1.5, 2.5980762) is √(1.5² + 2.5980762²) = √(2.25 + 6.75) = √9 = 3 — the equilateral chord, as promised.',
              'OW: the distance from O(0, 0) to W(4.5, 2.5980762) is √(4.5² + 2.5980762²) = √(20.25 + 6.75) = √27 = 3√3 ≈ 5.1961524.',
              'The directions: PQ runs along (1.5 − 3, 2.5980762 − 0) = (−1.5, 2.5980762); OW runs along (4.5, 2.5980762).',
              'Dot product: (−1.5)(4.5) + (2.5980762)(2.5980762) = −6.75 + 6.75 = 0 — exactly zero, so OW ⊥ PQ.',
              'Hence PQ = 3, OW = 3√3 ≈ 5.1961524, and the bisector crosses the chord at right angles — the rhombus diagonal theorem, verified numerically.',
            ],
            answer: 'PQ = 3; OW = 3√3 ≈ 5.1961524; dot product 0, so OW ⊥ PQ.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Construct-and-justify (exam-style): construct the triangle with sides 5, 5 and 8, and justify the construction. Include the gate check and the apex coordinates.',
            solution: [
              'Gate: with base 8 and equal radii 5, the arcs meet iff |5 − 5| < 8 < 5 + 5, that is 0 < 8 < 10 — legal, and the symmetry of equal radii promises a centred apex.',
              'Draw the base BC = 8; swing the arc of radius 5 centred at B and the arc of radius 5 centred at C; they cross at the apex A above the base (and at the mirror below).',
              'The apex machine with r_B = r_C = 5: x = (8² + 5² − 5²)/(2·8) = 64/16 = 4 — dead centre, as symmetry demands.',
              'The height: h = √(25 − 4²) = √(25 − 16) = 3 — the 3-4-5 witness, now inside the SSS register.',
              'Justification: A = (4, 3) satisfies |AB| = √(16 + 9) = 5 and |AC| = √(16 + 9) = 5, so both given sides are honest, and the third side is the drawn base 8. The only other point on both arcs is the mirror (4, −3) — the same triangle reflected.',
              'Hence the 5-5-8 triangle with apex (4, 3), height 3, unique up to mirror — constructed and justified.',
            ],
            answer: 'apex (4, 3) or (4, −3); height 3; the 5-5-8 triangle, unique up to mirror.',
            figures: [
              {
                caption: 'Exercise 7, solved on the figure: base 8 with equal arcs of radius 5 meeting at the apex (4, 3), height 3 dashed to the foot, mirror twin shaded below.',
                svg: geo82SolIso('The 5-5-8 construction solved: the base from B to C of length 8 with two dashed arcs of radius 5 crossing at the apex A at (4, 3) above and the mirror A prime below, the dashed height of 3 dropping to the centred foot.'),
              },
            ],
          },
          {
            q: 'The SAS register on base BC = 6 with angle B = 50° and AB = 5. Compute the apex coordinates, then verify the third side AC both by the law of cosines and by the distance formula.',
            solution: [
              'The ray from B at 50° carries the apex at distance 5: A = B + 5·(cos 50°, sin 50°).',
              'Numerically: 5·cos 50° = 3.2139380 and 5·sin 50° = 3.8302222, so A = (3.2139380, 3.8302222).',
              'Law of cosines: AC² = AB² + BC² − 2·AB·BC·cos 50° = 25 + 36 − 60·cos 50° = 61 − 38.5672566 = 22.4327434.',
              'So AC = √22.4327434 = 4.7363217.',
              'Distance formula on the apex: |A − C| = √((6 − 3.2139380)² + 3.8302222²) = √(7.7621414 + 14.6706019) = √22.4327434 = 4.7363217 — the same number to the last digit.',
              'Hence apex (3.2139380, 3.8302222) and AC = 4.7363217, verified twice.',
            ],
            answer: 'apex (3.2139380, 3.8302222); AC = 4.7363217 (law of cosines = distance formula).',
          },
          {
            q: 'The ASA register on base BC = 6 with angle B = 50° and angle C = 60°. Run the sine engine for AB and AC, and check the engine against the ray-crossing apex.',
            solution: [
              'The third angle is forced: ∠A = 180° − 50° − 60° = 70°.',
              'Sine engine: AB = 6·sin 60°/sin 70° = 6·0.8660254/0.9396926 = 5.5296299.',
              'Sine engine again: AC = 6·sin 50°/sin 70° = 6·0.7660444/0.9396926 = 4.8912448.',
              'The apex from the crossing: A = AB·(cos 50°, sin 50°) = 5.5296299·(0.6427876, 0.7660444) = (3.5543776, 4.2359423).',
              'Check: |A − C| = √((6 − 3.5543776)² + 4.2359423²) = √(5.9828177 + 17.9432215) = √23.9260392 = 4.8912448 — engine and coordinates agree digit for digit.',
              'Hence AB = 5.5296299, AC = 4.8912448, apex (3.5543776, 4.2359423) — the ASA register, priced and checked.',
            ],
            answer: 'AB = 5.5296299; AC = 4.8912448; apex (3.5543776, 4.2359423).',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Construct-and-justify (exam-style): the RHS build with right angle at B, hypotenuse 5 and side BC = 3. Write the script, find the third side, and prove the hypotenuse arc meets the perpendicular ray exactly once.',
            solution: [
              'Draw the base BC = 3; erect the perpendicular at B by the I.11 walk — marking arc, two equilateral pairs at 60°, the SSS halving into 30° + 30°, and 60° + 30° = 90°.',
              'Open the compass to the hypotenuse 5 and swing the arc centred at C: it cuts the perpendicular ray at the apex A.',
              'The third side: AB = √(AC² − BC²) = √(25 − 9) = √16 = 4 — the 3-4-5 right triangle, constructed rather than remembered.',
              'The meeting proof: the closest point of the perpendicular ray to C is B itself, at distance BC = 3 (perpendicular means shortest distance), and distances along the ray grow continuously from 3 upward.',
              'So the radius-5 arc meets the ray exactly once iff 5 > 3 — and it does, at the unique point A with |CA| = 5. With hypotenuse 3 against side 5 the arc would never reach: the register refuses the job.',
              'Hence AB = 4, the right angle at B honest, the arc meeting unique — the RHS build, justified.',
            ],
            answer: 'AB = 4 (3-4-5); the arc meets the ray exactly once iff hyp 5 > side 3 — the meeting condition.',
            figures: [
              {
                caption: 'Exercise 10, solved on the figure: the RHS build — side 3 on the base, the I.11 perpendicular at B, and the hypotenuse arc of radius 5 from C cutting the ray at A(0, 4).',
                svg: geo82SolRHS('The RHS construction solved: the base carries side BC of length 3, the perpendicular rises at B with a right-angle mark, and the dashed hypotenuse arc of radius 5 centred at C cuts the ray at the apex A at height 4, completing the 3-4-5 triangle.'),
              },
            ],
          },
          {
            q: 'Erect a perpendicular to a line ℓ at a point C on it, using the 60° + 60° walk. Write the construction as numbered moves and justify every step — the examination scheme awards construction 1, naming 1, justification 2.',
            solution: [
              'Move 1 (construction): with centre C and radius r, swing an arc cutting ℓ at E and F — C is the midpoint of EF for free, equal radii cutting equal distances.',
              'Move 2 (construction + naming): with centres E and F and the SAME radius, cut the first arc at G and H above the line. CEG and CFH are equilateral — CE = CG = EG = r and CF = CH = FH = r — so ∠ECG = ∠FCH = 60°.',
              'Move 3 (construction + naming): with centres G and H and one fresh equal radius (over half of GH), swing arcs meeting at K. GK = HK by the equal settings; CG = CH as radii of the first arc.',
              'Justification 1 (SSS + CPCT): triangles CGK and CHK share CK, carry CG = CH and GK = HK — SSS congruent, so CPCT gives ∠GCK = ∠KCH: the 60° between G and H is halved into 30° + 30°.',
              'Justification 2 (angle chase): ∠ECK = ∠ECG + ∠GCK = 60° + 30° = 90° — CK is the perpendicular at C, no protractor anywhere.',
              'Hence CK ⊥ ℓ at C, with the equilateral pairs giving the 60s and SSS giving the halving.',
            ],
            answer: 'CK ⊥ ℓ at C — equilateral pairs give 60°, SSS halves it into 30° + 30°, and 60° + 30° = 90°.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Base BC = 10 is drawn, and arcs of radii r_B = 5 (centred at B) and r_C = 4 (centred at C) are swung, hoping for an SSS apex. (i) Show the arcs cannot meet. (ii) Find the largest base for which the triangle with sides 5, 4 and that base exists. (iii) What happens at base exactly 9?',
            solution: [
              '(i) The gate: the arcs meet iff |r_B − r_C| < BC < r_B + r_C. Here |5 − 4| = 1 is satisfied, but the upper bound fails: BC = 10 > 9 = 5 + 4. The arcs pass each other by — nowhere to meet, no triangle.',
              'The apex machine agrees: x = (100 + 25 − 16)/20 = 109/20 = 5.45, and h = √(25 − 5.45²) = √(25 − 29.7025) = √(−4.7025) — not a number. The algebra and the compass agree.',
              '(ii) The upper bound is the binding one: the triangle with sides 5, 4 and base b exists iff b < 9 (and b > 1). Strictly below 9 — there is no largest legal base, only the boundary value 9 approached but not attained.',
              '(iii) At base exactly 9: the machine gives x = (81 + 25 − 16)/18 = 90/18 = 5 and h = √(25 − 25) = 0. The arcs touch at ONE point ON the base line — the height is zero, the triangle collapses to the segment. Degenerate, and exactly why the gate\u2019s inequalities are strict.',
              'Hence (i) no meeting at base 10; (ii) exists iff 1 < b < 9; (iii) at 9 the apex lands on the line with height 0 — degenerate.',
            ],
            answer: 'no triangle (10 > 9); exists iff 1 < b < 9; at base 9 the height is 0 — degenerate.',
          },
          {
            q: 'Construct (and justify briefly) the triangle with perimeter 9 and angles 60°, 40°, 80°.',
            solution: [
              'Lay the perimeter flat: PQ = 9. Raise the ray at 30° from P (half of 60°) and the ray at 40° from Q (half of 80°); they meet at R.',
              'The engine numbers at this scale: R = (5.3315664, 3.0781813), with PR = 6.1563626 and double apex ∠PRQ = 180° − 30° − 40° = 110°.',
              'Bisect back: the perpendicular bisector of PR meets PQ at B = (3.5543776, 0) — so PB = RB; the perpendicular bisector of RQ meets PQ at C = (5.8743328, 0) — so CQ = RC.',
              'The isosceles recoveries: triangle PBR (PB = RB) doubles the 30° into the exterior angle 60° at B; triangle QCR (CQ = RC) doubles the 40° into 80° at C; and ∠BRC = 180° − 60° − 80° = 40°.',
              'Perimeter check: B and C sit ON PQ, so PB + BC + CQ = 9 exactly — the whole segment, tiled.',
              'Hence triangle RBC has angles 60°, 80°, 40° and perimeter exactly 9 — the classic at scale 9/12, justified by the two isosceles sentences.',
            ],
            answer: 'RBC: angles 60°, 80°, 40°; perimeter exactly 9; B = (3.5543776, 0), C = (5.8743328, 0).',
            figures: [
              {
                caption: 'Exercise 13, solved on the figure: the double triangle at perimeter 9 — rays 30° and 40° meeting at R(5.3316, 3.0782), bisectors landing at B and C, target triangle shaded.',
                svg: geo82SolDouble9('The perimeter-9 classic solved: the base PQ of length 9 with the 30 degree and 40 degree rays meeting at R, the two dashed perpendicular bisectors dropping to B and C on the base, and the small shaded target triangle RBC with its recovered angles.'),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the converse locus theorem in full: if a point X satisfies XA = XB, then X lies on the perpendicular bisector of AB. (Structure: join X to the midpoint M; SSS; supplementary halves; conclude perpendicular — and say why the line XM is THE perpendicular bisector.)',
            solution: [
              'Let M be the midpoint of AB, so AM = BM. Join X to M, and compare triangles XMA and XMB.',
              'Side 1: XA = XB — the given hypothesis, equidistance. Side 2: AM = BM — M is the midpoint by construction. Side 3: XM = XM — shared identity.',
              'Three sides matched in order: triangles XMA and XMB are congruent by SSS.',
              'CPCT: ∠XMA = ∠XMB. The two angles sit adjacent on the straight line AB, so they sum to 180°; equal and supplementary at once, each is 180°/2 = 90°.',
              'So XM ⊥ AB at the midpoint M — and the line through M perpendicular to AB is precisely the perpendicular bisector. Hence X lies on it.',
              'Why THE: the forward direction (SAS, Section 2) fills the whole line with equidistant points and the converse (this proof) admits no others — the equidistant set is exactly that one line, so X, being equidistant, cannot lie anywhere else.',
              'Hence the claim: XA = XB forces X onto the perpendicular bisector.',
            ],
            answer: 'X lies on the perpendicular bisector — SSS then equal supplements give XM ⊥ AB at the midpoint.',
          },
          {
            q: 'Prove that the double-triangle construction recovers the target triangle: with PQ the given perimeter, ∠QPR = ½∠B and ∠PQR = ½∠C of the target, and B, C the feet of the perpendicular bisectors of PR and QR on PQ, show ∠RBC = ∠B, ∠RCB = ∠C, ∠BRC = ∠A, and PB + BC + CQ = PQ.',
            solution: [
              'Setup: B lies on the perpendicular bisector of PR, so PB = RB (Section 2\u2019s theorem — every point of the bisector is equidistant from the two endpoints). Likewise CQ = RC.',
              'Isosceles one: triangle PBR has PB = RB, so its base angles match: ∠BPR = ∠BRP = ½∠B — the base angle at P IS the constructed half-angle. Now ∠RBC is exterior to triangle PBR at B along the line PQ, so it equals the sum of the two remote interior angles: ∠RBC = ∠BPR + ∠BRP = ½∠B + ½∠B = ∠B.',
              'Isosceles two: identically, triangle QCR has CQ = RC with base angles ½∠C, and the exterior angle at C gives ∠RCB = ∠C.',
              'The apex: in triangle RBC the angles sum to 180°, so ∠BRC = 180° − ∠B − ∠C = ∠A, because the target\u2019s angles satisfy ∠A + ∠B + ∠C = 180°.',
              'The perimeter: B and C lie ON the segment PQ, so PB + BC + CQ = PQ = the given perimeter, piece by piece; and the target triangle\u2019s perimeter is RB + BC + RC = PB + CQ + BC — the same sum by the bisector equalities.',
              'Hence ∠RBC = ∠B, ∠RCB = ∠C, ∠BRC = ∠A, and PB + BC + CQ = PQ — the double triangle reconstructs the target for ANY angle list summing to 180°.',
            ],
            answer: '∠RBC = ∠B and ∠RCB = ∠C by the exterior-angle sums over the two isosceles triangles; ∠BRC = ∠A; and PB + BC + CQ = PQ.',
          },
        ] },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
