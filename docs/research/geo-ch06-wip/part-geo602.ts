import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the indigo family,  */
/* hue-shifted one step off c51's teal and c52's emerald)              */
/* ------------------------------------------------------------------ */
const c62 = {
  ink: '#312e81', // primary text — deep indigo ink
  mid: '#4338ca', // mid text — indigo
  teal: '#0e7490', // structure strokes — cyan-teal
  amber: '#d97706', // connectors, ticks, hop arrows
  orange: '#ea580c', // accent — key values, images, verdicts
  red: '#dc2626', // refusal / wrong-turn / collision
  green: '#16a34a', // mirrors, parallels, structure strokes
  panel: '#e0e7ff', // indigo tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#c7d2fe', // light separators
  faint: '#a5b4fc', // faint dots, grids
  white: '#ffffff',
  paper: '#eef2ff',
}
const f62 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

type Pt = [number, number]

/* ------------------------------------------------------------------ */
/* geo62 SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const geo62Txt = (
  x: number, y: number, s: string,
  size = 13, color = c62.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f62}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo62Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c62.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo62Dot = (x: number, y: number, color = c62.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo62Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo62Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}" rx="6"/>`

const geo62Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const geo62Arrow = (
  x1: number, y1: number, x2: number, y2: number, color = c62.amber, w = 2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return geo62Line(x1, y1, x2, y2, color, w, dash) + geo62Head(x2, y2, a, color, 8)
}

const geo62Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo62Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** math-to-screen mapper: y up, so screen y = oy − s·y */
const geo62Map = (ox: number, oy: number, s: number) => (p: Pt): [number, number] =>
  [ox + s * p[0], oy - s * p[1]]

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the witness triangle with MN and BC                 */
/* ------------------------------------------------------------------ */
const geo62Witness = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(110, 240, 30)
  const A = M([0, 0]), B = M([8, 0]), C = M([2, 6]), Mp = M([4, 0]), Np = M([1, 3])
  p.push(geo62Txt(320, 24, 'THE WITNESS TRIANGLE: MN JOINS THE MIDPOINTS', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C], c62.panel, 0.45, c62.ink, 2.6))
  p.push(geo62Line(B[0], B[1], C[0], C[1], c62.teal, 3.4))
  p.push(geo62Line(Mp[0], Mp[1], Np[0], Np[1], c62.orange, 4.2))
  p.push(geo62Dot(A[0], A[1], c62.ink, 4.5))
  p.push(geo62Dot(B[0], B[1], c62.ink, 4.5))
  p.push(geo62Dot(C[0], C[1], c62.ink, 4.5))
  p.push(geo62Dot(Mp[0], Mp[1], c62.orange, 5))
  p.push(geo62Dot(Np[0], Np[1], c62.orange, 5))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (8, 0)', 11.5, c62.ink))
  p.push(geo62Txt(C[0], C[1] - 16, 'C (2, 6)', 11.5, c62.ink))
  p.push(geo62Txt(Mp[0], Mp[1] + 24, 'M (4, 0)', 11.5, c62.orange))
  p.push(geo62Txt(128, 146, 'N (1, 3)', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(255, 192, 'MN = 4.24', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(300, 120, 'BC = 8.49', 11.5, c62.teal, 'middle', '700'))
  p.push(geo62Txt(320, 300, 'MN joins the midpoints of AB and AC — parallel to BC at exactly half its length', 12, c62.mid))
  p.push(geo62Txt(320, 322, 'BC = 6√2 ≈ 8.4853 while MN = 3√2 ≈ 4.2426 — the half law, witnessed', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — proof one: double-and-extend construction           */
/* ------------------------------------------------------------------ */
const geo62DoubleExtend = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(160, 250, 28)
  const A = M([0, 0]), B = M([8, 0]), C = M([2, 6]), Mp = M([4, 0]), Np = M([1, 3]), Pp = M([-2, 6])
  p.push(geo62Txt(320, 24, 'PROOF ONE: DOUBLE MN, THEN CLOSE THE PARALLELOGRAM', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([Mp, B, C, Pp], c62.panel2, 0.55, c62.orange, 2.4))
  p.push(geo62Poly([A, B, C], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(C[0], C[1], Pp[0], Pp[1], c62.amber, 2.2, '6 5'))
  p.push(geo62Line(Pp[0], Pp[1], B[0], B[1], c62.amber, 2.2, '6 5'))
  p.push(geo62Line(Mp[0], Mp[1], Pp[0], Pp[1], c62.orange, 4.2))
  p.push(geo62Dot(A[0], A[1], c62.ink, 4.5))
  p.push(geo62Dot(B[0], B[1], c62.ink, 4.5))
  p.push(geo62Dot(C[0], C[1], c62.ink, 4.5))
  p.push(geo62Dot(Mp[0], Mp[1], c62.orange, 5))
  p.push(geo62Dot(Np[0], Np[1], c62.ink, 5))
  p.push(geo62Dot(Pp[0], Pp[1], c62.orange, 5))
  p.push(geo62Txt(104, 66, 'P (−2, 6)', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (8, 0)', 11.5, c62.ink))
  p.push(geo62Txt(C[0], C[1] - 16, 'C (2, 6)', 11.5, c62.ink))
  p.push(geo62Txt(Mp[0], Mp[1] + 24, 'M (4, 0)', 11.5, c62.orange))
  p.push(geo62Txt(168, 162, 'N (1, 3)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(218, 140, 'MN = NP', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(320, 300, 'MBCP is a parallelogram: MB = PC = (4, 0), so BC = MP = 2 × MN', 12, c62.mid))
  p.push(geo62Txt(320, 322, 'CP = AM = MB closes the sandwich — MN = ½BC and MN ∥ BC', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — proof two: the coordinate vector chase              */
/* ------------------------------------------------------------------ */
const geo62CoordProof = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(200, 240, 24)
  const A = M([0, 0]), B = M([8, 0]), C = M([2, 6]), Mp = M([4, 0]), Np = M([1, 3])
  p.push(geo62Txt(320, 24, 'PROOF TWO: THE COORDINATE CHASE, VECTOR BY VECTOR', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(C[0], C[1], 392, 96, c62.faint, 1.5, '5 5'))
  p.push(geo62Line(392, 96, B[0], B[1], c62.faint, 1.5, '5 5'))
  p.push(geo62Arrow(Mp[0], Mp[1], Np[0], Np[1], c62.amber, 4))
  p.push(geo62Arrow(B[0], B[1], C[0], C[1], c62.orange, 3.4))
  p.push(geo62Dot(A[0], A[1], c62.ink, 4.5))
  p.push(geo62Dot(B[0], B[1], c62.ink, 4.5))
  p.push(geo62Dot(C[0], C[1], c62.ink, 4.5))
  p.push(geo62Dot(Mp[0], Mp[1], c62.amber, 5))
  p.push(geo62Dot(Np[0], Np[1], c62.amber, 5))
  p.push(geo62Txt(320, 86, '−6 in x', 11.5, c62.faint))
  p.push(geo62Txt(404, 168, '−6 in y', 11.5, c62.faint, 'start'))
  p.push(geo62Txt(180, 140, 'vector MN = (−3, 3)', 11.5, c62.amber, 'end', '700'))
  p.push(geo62Txt(212, 164, 'N (1, 3)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (8, 0)', 11.5, c62.ink))
  p.push(geo62Txt(C[0], C[1] - 12, 'C (2, 6)', 11.5, c62.ink))
  p.push(geo62Txt(Mp[0], Mp[1] + 22, 'M (4, 0)', 11.5, c62.amber))
  p.push(geo62Txt(320, 282, 'vector BC = (−6, 6) = 2 × MN', 12.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(320, 312, 'the engine checks BC = 2 × MN component for component: (−6, 6) = 2 × (−3, 3)', 12, c62.mid))
  p.push(geo62Txt(320, 334, 'same direction, double the length: |BC| = 6√2 ≈ 8.4853 = 2 × 4.2426', 12, c62.mid))
  return geo62Svg(640, 348, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the converse: one parallel, one meeting point       */
/* ------------------------------------------------------------------ */
const geo62Converse = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(180, 250, 28)
  const A = M([0, 0]), B = M([8, 0]), C = M([2, 6]), Mp = M([4, 0]), Np = M([1, 3])
  p.push(geo62Txt(320, 24, 'THE CONVERSE: ONE PARALLEL THROUGH M, ONE MEETING POINT', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(152, 110, Mp[0], Mp[1], c62.green, 2.6, '8 6'))
  p.push(`<circle cx="${Np[0]}" cy="${Np[1]}" r="7" fill="none" stroke="${c62.green}" stroke-width="2.2"/>`)
  p.push(geo62Dot(A[0], A[1], c62.ink, 4.5))
  p.push(geo62Dot(B[0], B[1], c62.ink, 4.5))
  p.push(geo62Dot(C[0], C[1], c62.ink, 4.5))
  p.push(geo62Dot(Mp[0], Mp[1], c62.orange, 5))
  p.push(geo62Dot(Np[0], Np[1], c62.green, 5))
  p.push(geo62Txt(150, 140, 'parallel to BC', 11.5, c62.green, 'end', '700'))
  p.push(geo62Txt(188, 162, 'N (1, 3)', 11.5, c62.green, 'end'))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (8, 0)', 11.5, c62.ink))
  p.push(geo62Txt(C[0], C[1] - 16, 'C (2, 6)', 11.5, c62.ink))
  p.push(geo62Txt(Mp[0], Mp[1] + 24, 'M (4, 0)', 11.5, c62.orange))
  p.push(geo62Txt(320, 300, 'uniqueness of parallels: only ONE line through M runs parallel to BC', 12, c62.mid))
  p.push(geo62Txt(320, 322, 'so it must meet AC at the midpoint N: the converse, witnessed at t = 1/2', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — THE Varignon figure                                 */
/* ------------------------------------------------------------------ */
const geo62Varignon = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(100, 280, 26)
  const A = M([0, 0]), B = M([10, 0]), C = M([8, 6]), D = M([2, 7])
  const P = M([5, 0]), Q = M([9, 3]), R = M([5, 6.5]), S = M([1, 3.5])
  p.push(geo62Txt(320, 24, 'VARIGNON: JOIN THE FOUR MIDPOINTS OF ANY QUADRILATERAL', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(A[0], A[1], C[0], C[1], c62.faint, 1.5, '6 6'))
  p.push(geo62Line(B[0], B[1], D[0], D[1], c62.faint, 1.5, '6 6'))
  p.push(geo62Poly([P, Q, R, S], c62.panel2, 0.6, c62.orange, 2.6))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4.5))
  for (const v of [P, Q, R, S]) p.push(geo62Dot(v[0], v[1], c62.orange, 5))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (10, 0)', 11.5, c62.ink))
  p.push(geo62Txt(318, 112, 'C (8, 6)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(D[0], D[1] - 14, 'D (2, 7)', 11.5, c62.ink))
  p.push(geo62Txt(P[0], P[1] + 22, 'P (5, 0)', 11.5, c62.orange))
  p.push(geo62Txt(346, 198, 'Q (9, 3)', 11.5, c62.orange, 'start'))
  p.push(geo62Txt(R[0], R[1] - 14, 'R (5, 6.5)', 11.5, c62.orange))
  p.push(geo62Txt(114, 185, 'S (1, 3.5)', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(136, 240, 'AC', 11.5, c62.faint))
  p.push(geo62Txt(321, 228, 'BD', 11.5, c62.faint))
  p.push(geo62Rect(400, 64, 200, 92, c62.paper, 0.95, c62.sep, 2))
  p.push(geo62Txt(500, 88, 'THE VARIGNON PARALLELOGRAM', 11.5, c62.ink, 'middle', '700'))
  p.push(geo62Txt(500, 110, 'each side is a midsegment', 11.5, c62.mid))
  p.push(geo62Txt(500, 128, 'of a diagonal triangle:', 11.5, c62.mid))
  p.push(geo62Txt(500, 146, 'PQ = 5 = AC/2, QR = BD/2', 11.5, c62.orange))
  p.push(geo62Txt(320, 318, 'two applications of the midpoint theorem build PQRS inside ANY quadrilateral', 12, c62.mid))
  p.push(geo62Txt(320, 334, 'AC = 10 and BD ≈ 10.6301; Varignon sides PQ = 5, QR ≈ 5.3151 are exactly half', 12, c62.mid))
  p.push(geo62Txt(320, 350, 'areas: 52 for ABCD, 26 for PQRS — the half-area law', 12, c62.mid))
  return geo62Svg(640, 360, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the trapezium with midsegment 9                     */
/* ------------------------------------------------------------------ */
const geo62TrapeziumMid = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(90, 260, 28)
  const A = M([0, 0]), B = M([12, 0]), C = M([9, 4]), D = M([3, 4])
  const E = M([1.5, 2]), F = M([10.5, 2])
  p.push(geo62Txt(320, 24, 'THE TRAPEZIUM AND ITS MIDSEGMENT: THE AVERAGE MADE VISIBLE', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(E[0], E[1], F[0], F[1], c62.orange, 4.2))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4.5))
  for (const v of [E, F]) p.push(geo62Dot(v[0], v[1], c62.orange, 5))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (12, 0)', 11.5, c62.ink))
  p.push(geo62Txt(334, 134, 'C (9, 4)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(166, 134, 'D (3, 4)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(120, 204, 'E (1.5, 2)', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(396, 204, 'F (10.5, 2)', 11.5, c62.orange, 'start'))
  p.push(geo62Txt(258, 190, 'EF = 9 = ½(12 + 6)', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(258, 284, 'AB = 12', 11.5, c62.teal))
  p.push(geo62Txt(258, 168, 'DC = 6', 11.5, c62.teal))
  p.push(geo62Txt(320, 316, 'the midsegment joins the legs\u2019 midpoints: EF = 9, dead parallel to both bases', 12, c62.mid))
  p.push(geo62Txt(320, 334, 'EF = ½(12 + 6) = 9, and 6 < 9 < 12 — the average fact, witnessed', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — extend the legs: the 4:7 / 4:3 split                */
/* ------------------------------------------------------------------ */
const geo62ExtendLegs = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(240, 60, 30)
  const O = M([0, 0]), D = M([-4, -4]), C = M([4, -4]), A = M([-7, -7]), B = M([7, -7])
  const E = M([-5.5, -5.5]), F = M([5.5, -5.5])
  p.push(geo62Txt(320, 24, 'EXTEND THE LEGS: SIMILAR TRIANGLES DO THE WORK', 13, c62.ink, 'middle', '700'))
  p.push(geo62Line(O[0], O[1], D[0], D[1], c62.amber, 2, '6 5'))
  p.push(geo62Line(O[0], O[1], C[0], C[1], c62.amber, 2, '6 5'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(D[0], D[1], C[0], C[1], c62.teal, 3.2))
  p.push(geo62Line(A[0], A[1], B[0], B[1], c62.teal, 3.2))
  p.push(geo62Line(E[0], E[1], F[0], F[1], c62.orange, 3.6, '9 6'))
  for (const v of [O, A, B, C, D, E, F]) p.push(geo62Dot(v[0], v[1], v === O || v === E || v === F ? c62.orange : c62.ink, v === O ? 5.5 : 4.5))
  p.push(geo62Txt(224, 64, 'the apex O', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(108, 170, 'D (−4, 4)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(372, 170, 'C (4, 4)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(14, 290, 'A (−7, 7)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(B[0], B[1] + 20, 'B (7, 7)', 11.5, c62.ink))
  p.push(geo62Txt(63, 229, 'E', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(421, 229, 'F', 11.5, c62.orange, 'start'))
  p.push(geo62Txt(240, 211, 'EF = 11 = ½(8 + 14)', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(240, 168, 'DC = 8', 11.5, c62.teal))
  p.push(geo62Txt(240, 292, 'AB = 14', 11.5, c62.teal))
  p.push(geo62Txt(95, 120, 'OD : DA = 4 : 3', 11.5, c62.amber))
  p.push(geo62Txt(480, 110, 'similarity ratio 4 : 7', 11.5, c62.amber))
  p.push(geo62Txt(320, 346, 'extend the legs to the apex O: BPT splits each leg OD : DA = 4 : 3', 12, c62.mid))
  p.push(geo62Txt(320, 364, 'bases 8 : 14 = 4 : 7 by similarity; midsegment EF = 11 = ½(8 + 14)', 12, c62.mid))
  return geo62Svg(640, 380, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the isosceles trapezium and its mirror              */
/* ------------------------------------------------------------------ */
const geo62IsoMirror = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(100, 250, 32)
  const A = M([0, 0]), B = M([10, 0]), C = M([8, 4]), D = M([2, 4])
  p.push(geo62Txt(320, 24, 'THE ISOSCELES TRAPEZIUM FOLDS ONTO ITSELF', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(260, 60, 260, 285, c62.green, 3))
  p.push(geo62Arc(A[0], A[1], 30, 0, -1.107, c62.amber, 2.2))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4.5))
  p.push(geo62Txt(260, 50, 'mirror x = 5', 11.5, c62.green, 'middle', '700'))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (10, 0)', 11.5, c62.ink))
  p.push(geo62Txt(366, 116, 'C (8, 4)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(164, 108, 'D (2, 4)', 11.5, c62.ink))
  p.push(geo62Txt(300, 110, 'DC = 6', 11.5, c62.teal))
  p.push(geo62Txt(146, 240, '63.43°', 11.5, c62.amber))
  p.push(geo62Txt(88, 180, '√20 ≈ 4.47', 11.5, c62.amber, 'end'))
  p.push(geo62Txt(432, 180, '√20 ≈ 4.47', 11.5, c62.amber, 'start'))
  p.push(geo62Txt(320, 312, 'the mirror x = 5 carries A to B and D to C — equal legs, equal base angles', 12, c62.mid))
  p.push(geo62Txt(320, 330, 'legs AD = BC = √20 ≈ 4.4721; base angles atan(4/2) = 63.4349°', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the equal-diagonals figure                          */
/* ------------------------------------------------------------------ */
const geo62IsoDiagonals = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(100, 250, 32)
  const A = M([0, 0]), B = M([10, 0]), C = M([8, 4]), D = M([2, 4])
  p.push(geo62Txt(320, 24, 'EQUAL DIAGONALS: THE ISOSCELES SIGNATURE', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(A[0], A[1], C[0], C[1], c62.amber, 3))
  p.push(geo62Line(B[0], B[1], D[0], D[1], c62.teal, 3))
  p.push(geo62Dot(260, 170, c62.orange, 4))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4.5))
  p.push(geo62Txt(145, 242, 'AC', 11.5, c62.amber, 'start', '700'))
  p.push(geo62Txt(365, 242, 'BD', 11.5, c62.teal, 'end', '700'))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (10, 0)', 11.5, c62.ink))
  p.push(geo62Txt(366, 116, 'C (8, 4)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(164, 108, 'D (2, 4)', 11.5, c62.ink))
  p.push(geo62Txt(320, 312, 'the diagonals cross on the mirror line — AC and BD are EQUAL', 12, c62.mid))
  p.push(geo62Txt(320, 330, 'AC = BD = √80 ≈ 8.9443 — triangle ABD lands on triangle BAC by SAS', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the Varignon half-area diagram                  */
/* ------------------------------------------------------------------ */
const geo62VarignonHalf = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(100, 280, 26)
  const A = M([0, 0]), B = M([10, 0]), C = M([8, 6]), D = M([2, 7])
  const P = M([5, 0]), Q = M([9, 3]), R = M([5, 6.5]), S = M([1, 3.5])
  p.push(geo62Txt(320, 24, 'THE HALF-AREA DIAGRAM: 26 INSIDE 52', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.35, c62.ink, 2.4))
  p.push(geo62Poly([P, Q, R, S], c62.panel2, 0.65, c62.orange, 2.6))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4))
  for (const v of [P, Q, R, S]) p.push(geo62Dot(v[0], v[1], c62.orange, 4.5))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (10, 0)', 11.5, c62.ink))
  p.push(geo62Txt(318, 112, 'C (8, 6)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(D[0], D[1] - 14, 'D (2, 7)', 11.5, c62.ink))
  p.push(geo62Txt(P[0], P[1] + 18, 'P', 11.5, c62.orange))
  p.push(geo62Txt(342, 206, 'Q', 11.5, c62.orange, 'start'))
  p.push(geo62Txt(R[0], R[1] - 12, 'R', 11.5, c62.orange))
  p.push(geo62Txt(114, 185, 'S', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(90, 160, 'ABCD = 52', 11.5, c62.ink, 'end', '700'))
  p.push(geo62Txt(136, 252, '26', 12, c62.orange, 'middle', '700'))
  p.push(geo62Txt(320, 320, 'the four outside triangles pair off inside the Varignon parallelogram', 12, c62.mid))
  p.push(geo62Txt(320, 338, 'area 26 = 52/2 — the half-area law, exact on the pinned quadrilateral', 12, c62.mid))
  return geo62Svg(640, 344, aria, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the midsegment round-trip                       */
/* ------------------------------------------------------------------ */
const geo62RoundTrip = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(90, 240, 24)
  const A = M([0, 0]), B = M([12, 0]), C = M([9, 4]), D = M([3, 4])
  const E = M([1.5, 2]), F = M([10.5, 2])
  p.push(geo62Txt(320, 24, 'THE MIDSEGMENT ROUND-TRIP: FROM m AND ONE BASE TO THE OTHER', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(E[0], E[1], F[0], F[1], c62.orange, 4))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4))
  for (const v of [E, F]) p.push(geo62Dot(v[0], v[1], c62.orange, 4.5))
  p.push(geo62Txt(234, 180, 'EF = 9', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(234, 262, 'AB = 12', 11.5, c62.teal))
  p.push(geo62Txt(234, 120, 'DC = 2 × 9 − 12 = 6', 11.5, c62.teal, 'middle', '700'))
  p.push(geo62Txt(114, 196, 'E', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(354, 196, 'F', 11.5, c62.orange, 'start'))
  p.push(geo62Txt(316, 138, 'C (9, 4)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(152, 138, 'D (3, 4)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(320, 296, 'round-trip: the midsegment m and one base give the other — DC = 2 × 9 − 12 = 6', 12, c62.mid))
  p.push(geo62Txt(320, 312, 'then check the order: 6 < 9 < 12 — the average sits strictly between', 12, c62.mid))
  return geo62Svg(640, 320, aria, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the isosceles diagonal check                    */
/* ------------------------------------------------------------------ */
const geo62IsoDiagCheck = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(80, 240, 24)
  const A = M([0, 0]), B = M([10, 0]), C = M([8, 4]), D = M([2, 4])
  p.push(geo62Txt(320, 24, 'THE ISOSCELES DIAGONAL CHECK: TWO ROUTES, ONE VALUE', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.4))
  p.push(geo62Line(A[0], A[1], C[0], C[1], c62.amber, 3))
  p.push(geo62Line(B[0], B[1], D[0], D[1], c62.teal, 3))
  p.push(geo62Dot(200, 192, c62.orange, 4))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(356, 262, 'B (10, 0)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(330, 138, 'C (8, 4)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(118, 138, 'D (2, 4)', 11.5, c62.ink, 'end'))
  p.push(geo62Rect(420, 60, 190, 180, c62.paper, 0.95, c62.sep, 2))
  p.push(geo62Txt(515, 86, 'DIAGONAL CHECK', 12, c62.ink, 'middle', '700'))
  p.push(geo62Txt(515, 112, 'AC = √(8² + 4²) = √80', 11.5, c62.amber))
  p.push(geo62Txt(515, 134, 'BD = √((−8)² + 4²) = √80', 11.5, c62.teal))
  p.push(geo62Txt(515, 160, 'BOTH = √80 ≈ 8.9443', 11.5, c62.ink))
  p.push(geo62Txt(515, 186, 'EQUAL', 12.5, c62.green, 'middle', '700'))
  p.push(geo62Txt(515, 214, 'SAS via the mirror', 11.5, c62.mid))
  p.push(geo62Txt(320, 300, 'the mirror forces the diagonals onto each other — equal legs close the SAS chase', 12, c62.mid))
  p.push(geo62Txt(320, 316, 'AC = BD = √80 ≈ 8.9443 — two different computations, one verdict', 12, c62.mid))
  return geo62Svg(640, 320, aria, p)
}

/* FIGURES ABOVE — later figures insert before this line */

export const lessonGeo02: Lesson = {
  id: 'geo-the-midpoint-theorem-and-the-trapezium',
  number: '6.2',
  title: 'The Midpoint Theorem and the Trapezium',
  concepts: ['midpoint theorem', 'converse of the midpoint theorem', 'Varignon parallelogram', 'trapezium midsegment', 'isosceles trapezium', 'half-area law', 'midpoint as average', 'midsegment'],
  objectives: [
    'Compute midpoints as coordinate averages and state the midpoint theorem: the segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length',
    'Prove the theorem twice — by the double-and-extend congruence construction (SAS chase into a parallelogram) and by coordinates (vector BC = 2 × vector MN) — and prove its converse through uniqueness of parallels',
    'Build Varignon\u2019s parallelogram inside any quadrilateral, prove it with two midpoint-theorem applications, and establish the half-area law: 26 against 52 on the pinned quadrilateral',
    'State and prove the trapezium midsegment law m = ½(b₁ + b₂) — by extending the legs into similar triangles (the 4:7 / 4:3 split) and by coordinates — and read it as the average of the bases',
    'Derive the isosceles trapezium\u2019s four signature facts — equal legs, equal base angles, the mirror line x = 5, equal diagonals √80 — and apply them in the exam corner',
  ],
  prerequisites: ['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-the-basic-proportionality-theorem-thales', 'geo-line-and-rotational-symmetry'],
  sources: ['geo-ncert9-midpoint-ground-132', 'geo-midsegment-web-canon-132'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. midpoints as averages: the theorem stated                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Midpoints as averages: the theorem takes its stand' },
    {
      kind: 'para',
      text: 'Every theorem in this lesson grows out of one small computational act: taking an average. The midpoint of a segment is the point whose coordinates are the averages of the endpoints\u2019 coordinates — nothing more mystical than adding and halving. On this lesson\u2019s witness triangle, with $A = (0,0)$, $B = (8,0)$ and $C = (2,6)$, the midpoint of $AB$ is $M = \\left(\\frac{0+8}{2}, \\frac{0+0}{2}\\right) = (4,0)$ and the midpoint of $AC$ is $N = \\left(\\frac{0+2}{2}, \\frac{0+6}{2}\\right) = (1,3)$. Two averages, two new points, and — the whole lesson will show — a bridge between them that carries half of everything the third side has: its direction and, at exactly half strength, its length.',
    },
    {
      kind: 'para',
      text: 'Before anything is built on the average law, audit it as a claim about DISTANCE, not just coordinates. A midpoint ought to be halfway in the metric sense: the two halves of the segment must measure equally. On the witness, from $A(0,0)$ to $M(4,0)$ measures $\\sqrt{4^2 + 0^2} = 4$, and from $M(4,0)$ to $B(8,0)$ measures $\\sqrt{(8-4)^2 + 0^2} = 4$ — equal halves on the base, first audit passed. The slanted side is the sterner test, because the eye is unreliable on a slope: $|AN| = \\sqrt{1^2 + 3^2} = \\sqrt{10} \\approx 3.1623$ and $|NC| = \\sqrt{(2-1)^2 + (6-3)^2} = \\sqrt{10} \\approx 3.1623$ — equal again. So “middle of the picture” is not a definition; equal halves are. Coordinates proposed $M$ and $N$, distances confirmed them, and only then does the lesson stake its theorems on those two points.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Midpoint as average (the coordinate law)',
      text: 'If $P = (x_1, y_1)$ and $Q = (x_2, y_2)$, the midpoint of $PQ$ is $\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$ — each coordinate is the average of the two endpoints\u2019 matching coordinates. The definition needs no ruler and no compass: it is arithmetic you can check. On the witness triangle it produces $M = (4,0)$ on side $AB$ and $N = (1,3)$ on side $AC$, and every claim this lesson makes about $M$ and $N$ is verified against those two exact points.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the witness triangle. M = (4, 0) and N = (1, 3) are the midpoints of AB and AC, computed as coordinate averages. The segment MN runs parallel to BC and measures 3√2 ≈ 4.2426 against BC = 6√2 ≈ 8.4853 — exactly half, dead parallel.',
      svg: geo62Witness('A triangle with vertices A (0, 0), B (8, 0) and C (2, 6). Orange dots mark the midpoints M (4, 0) on the base and N (1, 3) on the left side, joined by a thick orange segment labelled MN = 4.24, while the third side BC is labelled 8.49. Captions state MN is parallel to BC at exactly half its length.'),
    },
    {
      kind: 'para',
      text: 'Now the theorem itself — the load-bearing result of the whole lesson, and one of the most reused facts in school geometry. Join the midpoints of two sides of a triangle. The segment you get (a natural name: a midsegment) refuses to behave like an ordinary chord: it is PARALLEL to the third side, and its length is EXACTLY HALF the third side\u2019s length. On the witness: the vector from $M(4,0)$ to $N(1,3)$ is $(−3,3)$, the vector from $B(8,0)$ to $C(2,6)$ is $(−6,6)$ — the second is exactly twice the first, so the directions agree perfectly and the lengths stand in ratio $1:2$: $|MN| = \\sqrt{18} = 3\\sqrt{2} \\approx 4.2426$ and $|BC| = \\sqrt{72} = 6\\sqrt{2} \\approx 8.4853$. The Common Core writing of the same fact (G-CO.C.10) deserves its acknowledgement here: the midsegment of a triangle is half as long as the parallel side it mirrors — a wording this lesson adopts and then earns.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The midpoint theorem',
      text: 'In a triangle, the segment joining the midpoints of two sides is parallel to the third side and equal to half of it: if $M$ and $N$ are the midpoints of $AB$ and $AC$, then $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$. Witness: $MN = (−3,3)$ against $BC = (−6,6) = 2 \\times (−3,3)$; lengths $3\\sqrt{2} \\approx 4.2426$ and $6\\sqrt{2} \\approx 8.4853$. Two proofs follow — one by congruence, one by coordinates — because reasons come in different currencies, and this theorem pays in both.',
    },
    {
      kind: 'para',
      text: 'The theorem pays an immediate dividend inside the witness triangle itself. Draw all three midsegments at once: $MN$ between the midpoints of $AB$ and $AC$, plus the joins from $M(4,0)$ and $N(1,3)$ to the midpoint of $BC$ at $\\left(\\frac{8+2}{2}, \\frac{0+6}{2}\\right) = (5,3)$. The three midsegments cut $ABC$ into four small triangles, and each is a half-scale copy of the whole — take $AMN$: its sides are $AM = 4$, $AN = \\sqrt{10} \\approx 3.1623$ and $MN = 3\\sqrt{2} \\approx 4.2426$, exactly the original sides $AB$, $AC$ and $BC$ at scale $\\frac{1}{2}$. Scale $\\frac{1}{2}$ on lengths means scale $\\frac{1}{4}$ on areas, so each small triangle holds a quarter of the witness\u2019s area: $24/4 = 6$ apiece, four times over. One theorem, applied three times, decomposes any triangle into four shrunken replicas — the first hint that midpoints are a partitioning instrument, not merely a labelling convenience.',
    },
    {
      kind: 'para',
      text: 'Why give two proofs of one small theorem? Because each proof teaches a different discipline. Proof one is a construction chase: double the segment, close a parallelogram, and let the congruence criteria of Lesson 3.2 do the gripping — it shows the theorem as a CONSEQUENCE of SAS and the parallelogram\u2019s definition, the classical route every examination requires you to reproduce. Proof two is a coordinate audit: place the triangle on axes, compute the two vectors, and watch the factor 2 fall out of the arithmetic — it shows the theorem as a CHECKABLE COMPUTATION, the route a programmer or an engineer would trust. The witness triangle serves both proofs unchanged, which is exactly the point: one pinned triangle, two independent confirmations, no room for slippage. After the theorem stands, its converse takes the stage, then the theorem\u2019s great application — Varignon\u2019s parallelogram inside every quadrilateral — and finally the trapezium, where the same midpoint idea meets a pair of parallel sides and produces the most useful average in school geometry.',
    },

    /* -------------------------------------------------------------- */
    /* 2. proof one: the congruence construction                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Proof one: double the segment, close the parallelogram' },
    {
      kind: 'para',
      text: 'The classical proof begins with one audacious move: run the midsegment PAST its own endpoint. Extend $MN$ beyond $N$ to a new point $P$ with $MN = NP$ — in coordinates, $P = 2N − M = (2·1−4,\\; 2·3−0) = (−2,6)$, and the engine confirms $MN = NP = 3\\sqrt{2}$ exactly. Why double? Because halving is hard to undo directly, but doubling creates a segment ($MP = 2\\,MN$) whose length we can FORCE to match $BC$ — and then the whole game becomes showing that the doubled segment and the third side are locked together as opposite sides of a parallelogram. The construction point $P$ sits outside the triangle, above $AC$; the figure makes the plan visible before a single congruence is claimed.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — proof one. MN is extended beyond N to P = (−2, 6) with MN = NP. Triangles ANM and CNP come congruent by SAS (AN = CN = √10, MN = NP, vertical angles at N), so CP = AM = MB and CP runs parallel to AB: quadrilateral MBCP closes into a parallelogram, forcing BC = MP = 2 × MN and BC ∥ MN.',
      svg: geo62DoubleExtend('The witness triangle with the orange midsegment MN extended beyond N to the point P (minus 2, 6), with MN equal to NP. Dashed construction segments join C to P and P to B, and the quadrilateral MBCP is shaded as a parallelogram. Captions state MB equals PC, BC equals MP equals 2 times MN, and MN equals half BC parallel to BC.'),
    },
    {
      kind: 'derivation',
      title: 'The SAS chase into the parallelogram',
      statement: 'Claim: $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$. The chase: construct $P$ beyond $N$ with $MN = NP$, prove $\\triangle ANM \\cong \\triangle CNP$, and finish inside the parallelogram $MBCP$.',
      steps: [
        {
          label: 'The SAS pairing',
          formula: 'AN = CN = \\sqrt{10}, \\quad MN = NP = 3\\sqrt{2}, \\quad \\angle ANM = \\angle CNP',
          explanation: 'The two small triangles $ANM$ and $CNP$ share the vertex $N$, where the segments $AC$ and $MP$ cross: the angles $\u2220ANM$ and $\u2220CNP$ are vertical angles, hence equal. Around those angles, $AN = CN$ because $N$ is the midpoint of $AC$ (each is $\\sqrt{1^2+3^2} = \\sqrt{10} \\approx 3.1623$), and $MN = NP$ by the construction. Two sides and the included angle: SAS from Lesson 3.2 closes the congruence.',
        },
        {
          label: 'Harvest the congruence',
          formula: 'CP = AM = 4, \\quad \\angle CPN = \\angle AMN',
          explanation: 'Congruent triangles deliver equal corresponding parts: $CP = AM = 4$ (the engine checks $|CP| = |C−P| = |(4,0)| = 4$), and the angle $\u2220AMN$ lands on $\u2220CPN$. That second fact is the valuable one: equal alternate angles mean the lines $CP$ and $AB$ are PARALLEL — the congruence has manufactured a parallel.',
        },
        {
          label: 'Close the parallelogram',
          formula: 'CP = AM = MB \\; \\text{and} \\; CP \\parallel MB \\; \\Rightarrow \\; MBCP \\text{ is a parallelogram}',
          explanation: 'Now stack the harvest against the midpoint: $M$ is the midpoint of $AB$, so $AM = MB = 4$. Combine: $CP = MB$ AND $CP \\parallel MB$ — one pair of opposite sides equal and parallel is precisely the certificate that $MBCP$ is a parallelogram (the vector check: $\\vec{MB} = (4,0) = \\vec{PC}$ and $\\vec{BC} = (−6,6) = \\vec{MP}$).',
        },
        {
          label: 'Read off the theorem',
          formula: 'BC = MP = 2 \\cdot MN \\; \\text{and} \\; BC \\parallel MP \\parallel MN',
          explanation: 'In a parallelogram, opposite sides are equal and parallel: $BC = MP$ and $BC \\parallel MP$. But $MP$ is the doubled segment — $M$, $N$, $P$ are collinear with $MN = NP$, so $MP = 2\\,MN$. Therefore $BC = 2\\,MN$ and $BC$ runs along $MN$’s direction: $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$, exactly as pinned ($|BC| = |MP| = 6\\sqrt{2} \\approx 8.4853$ against $|MN| = 3\\sqrt{2} \\approx 4.2426$).',
        },
      ],
      result: 'The midsegment theorem holds: $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$ — won by one construction, one SAS congruence, and one parallelogram closing the sandwich.',
    },
    {
      kind: 'para',
      text: 'The construction point $P$ also rewards an algebraic glance, because it is the average law running in reverse. To place $P$ beyond $N$ at exactly one midsegment\u2019s distance, the proof doubles and subtracts: $P = 2N − M = (2 \\cdot 1 − 4,\\; 2 \\cdot 3 − 0) = (−2,6)$ — the same undo-move that recovers an endpoint from a midpoint, the one Exercise 3 rehearses in isolation. The doubled segment then measures $|MP| = \\sqrt{(−2−4)^2 + (6−0)^2} = \\sqrt{36+36} = 6\\sqrt{2} \\approx 8.4853$, which is $|BC|$ to the last digit — precisely what the parallelogram\u2019s opposite-side law will demand of $MP$ and $BC$. Every length the construction guessed, the distance formula then confirmed: the chase\u2019s arithmetic never drifts from its drawing.',
    },
    {
      kind: 'para',
      text: 'Read the proof again for its mechanics, because this shape of argument recurs across all of geometry. The move was: create the LENGTH you want ($MP = 2\\,MN$), then buy the DIRECTION you need ($CP \\parallel AB$, manufactured free by the SAS congruence), then let the parallelogram\u2019s definition invoice the balance. Nothing in the chase used the witness triangle\u2019s special numbers — swap in any triangle and the identical wording runs verbatim, which is what makes this a proof and not a lucky audit. It is also worth noticing what the proof did NOT need: no coordinates, no area, no similar triangles. The congruence machinery of Chapter 3, already in your hands, was sufficient — a reminder that the oldest tools still carry the heaviest beams.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why doubling is the natural inverse of halving',
      text: 'The construction $P$ with $MN = NP$ is the geometric version of running a halving argument backwards: instead of trying to prove directly that something is HALF of something else, double the small object and prove the doubled version equals the big one. Equal-and-parallel is the cheapest certificate geometry issues for a parallelogram, and doubling the midsegment is exactly what makes that certificate obtainable. Watch the same doubling trick return in the trapezium midsegment proof (Section 6), where extending the legs past the trapezium converts the average formula $m = \\frac{1}{2}(b_1 + b_2)$ into a similarity statement about one big triangle.',
    },

    /* -------------------------------------------------------------- */
    /* 3. proof two: coordinates                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Proof two: coordinates, vector by vector' },
    {
      kind: 'para',
      text: 'The second proof refuses all constructions and simply computes. Place the witness triangle on the axes — it already lives there: $A = (0,0)$, $B = (8,0)$, $C = (2,6)$ — and compute the three vectors that matter. The midsegment vector: $\\vec{MN} = N − M = (1−4,\\; 3−0) = (−3,3)$. The third-side vector: $\\vec{BC} = C − B = (2−8,\\; 6−0) = (−6,6)$. Now compare, component by component: $(−6,6) = (2·(−3),\\; 2·3) = 2\\vec{MN}$. Multiplying a vector by $2$ stretches its length by exactly $2$ and leaves its direction untouched — so $|BC| = 2|MN|$ and $BC \\parallel MN$ in one breath. The engine verifies the parallelism numerically too: the cross product $\\vec{MN} \\times \\vec{BC} = (−3)(6) − (3)(−6) = −18 + 18 = 0$, the algebraic signature of two vectors pointing along one line.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — proof two. On the axes, vector MN = (−3, 3) from M (4, 0) to N (1, 3) and vector BC = (−6, 6) from B (8, 0) to C (2, 6): the second is exactly twice the first, component for component. Cross product zero certifies the parallelism; the lengths come out 3√2 ≈ 4.2426 and 6√2 ≈ 8.4853.',
      svg: geo62CoordProof('The witness triangle on coordinate axes with an amber arrow for vector MN = (minus 3, 3) and an orange arrow for vector BC = (minus 6, 6), dashed component legs labelled minus 6 in x and minus 6 in y outside the triangle. Captions state BC equals 2 times MN component for component, with cross product 0 and lengths 6 root 2 against 3 root 2.'),
    },
    {
      kind: 'derivation',
      title: 'The coordinate proof, written out in full',
      statement: 'With $A = (0,0)$, $B = (8,0)$, $C = (2,6)$: the midpoints are $M = (4,0)$ and $N = (1,3)$. Claim: $\\vec{BC} = 2\\vec{MN}$, hence $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$.',
      steps: [
        {
          label: 'Average the endpoints',
          formula: 'M = \\left(\\tfrac{0+8}{2}, \\tfrac{0+0}{2}\\right) = (4,0), \\quad N = \\left(\\tfrac{0+2}{2}, \\tfrac{0+6}{2}\\right) = (1,3)',
          explanation: 'The midpoint law of Section 1 produces both midpoints as pure averages — no geometry has happened yet, only arithmetic on the pinned coordinates.',
        },
        {
          label: 'Form the two vectors',
          formula: '\\vec{MN} = (1-4,\\; 3-0) = (-3,3), \\quad \\vec{BC} = (2-8,\\; 6-0) = (-6,6)',
          explanation: 'A vector between two points is endpoint minus start. Both vectors are computed from the same pinned coordinates the figures use, so prose and picture cannot drift apart.',
        },
        {
          label: 'Compare component-wise',
          formula: '\\vec{BC} = (-6,6) = 2 \\cdot (-3,3) = 2\\,\\vec{MN}',
          explanation: 'Each component of $\\vec{BC}$ is exactly twice the matching component of $\\vec{MN}$. Scalar multiplication by $2$ doubles length and preserves direction, so both conclusions — the half-length and the parallelism — arrive simultaneously.',
        },
        {
          label: 'Verify the direction independently',
          formula: '\\vec{MN} \\times \\vec{BC} = (-3)(6) - (3)(-6) = 0',
          explanation: 'The cross product of parallel vectors is zero; here it evaluates to $−18 + 18 = 0$ exactly. The engine also reports the lengths: $|MN| = 3\\sqrt{2} \\approx 4.2426$, $|BC| = 6\\sqrt{2} \\approx 8.4853$, ratio $8.4853 / 4.2426 = 2.0000$ to four decimals.',
        },
      ],
      result: '$\\vec{BC} = 2\\vec{MN}$ component for component: the midsegment is parallel to the third side and exactly half its length — the theorem, re-certified by arithmetic alone.',
    },
    {
      kind: 'para',
      text: 'An honest word about what this second proof proves. Coordinates on ONE pinned triangle verify the theorem THERE, with zero approximation and zero visual guesswork — every number above is exact. The generality, the claim that the theorem holds for EVERY triangle on the plane, is carried by proof one, whose wording never touched the witness\u2019s special coordinates. The two proofs are therefore not rivals but a team: proof one earns the generality, proof two earns the trust. And there is a practical dividend. When you doubt a midsegment claim in an exercise — an angle, a length, a midpoint you suspect — the coordinate method converts the doubt into subtraction and halving: compute the two vectors, compare components, done. Several exercises at the end of this lesson are deliberately set up for exactly that move.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Parallel and half — but NOT a bisector of the third side',
      text: 'The two properties in the theorem travel together, but neither implies more than it says. $MN$ is parallel to $BC$ and half its LENGTH; $MN$ does not touch $BC$ at all, so it cannot bisect it. Students also overreach in the other direction: from $MN = \\frac{1}{2}BC$ alone they imagine the parallelism, or from a picture they assume the midsegment of $AB$ and $AC$ also cuts the median from $A$ in half (it does — but that is Varignon territory, Section 5, and it needs its own two-line proof). Keep the claims atomic: parallel, half, and nothing else until proven.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the converse                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The converse: one parallel through a midpoint' },
    {
      kind: 'para',
      text: 'The theorem runs from midpoints to a parallel half-length segment. The converse runs backwards, and it is the version you will actually use most often in constructions: draw a line through the midpoint of one side, parallel to a second side — then that line MUST exit through the midpoint of the third side. On the witness: through $M(4,0)$ there is exactly ONE line parallel to $BC$ (uniqueness of parallels — through a point not on a line, precisely one parallel exists; this is the ground floor of Euclid\u2019s fifth postulate, and Lesson 4.2\u2019s Basic Proportionality Theorem stands on the same floor). That unique line has $BC$’s direction $(−1,1)$, so its points look like $(4−t,\\; t)$. Where does it meet $AC$, whose points look like $(2s,\\; 6s)$? Solve: $4 − t = 2s$ and $t = 6s$ give $4 − 6s = 2s$, so $8s = 4$ and $s = \\frac{1}{2}$ EXACTLY — the meeting point is $(1,3)$, which is $N$ itself, the midpoint of $AC$. The parameter $s = \\frac{1}{2}$ is the whole converse in one fraction: the line through a midpoint, parallel to a side, cuts the third side at parameter one half.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the converse. Through M (4, 0) exactly one line runs parallel to BC (dashed green). Solving its intersection with AC forces the parameter t = 1/2 exactly: the meeting point is (1, 3), the midpoint N itself. Uniqueness of parallels does all the work.',
      svg: geo62Converse('The witness triangle with a dashed green line through M (4, 0) parallel to side BC, meeting side AC at the midpoint N (1, 3), which carries a green ring. A label reads parallel to BC. Captions state that uniqueness of parallels forces the meeting point to be the midpoint, witnessed at parameter t = one half.'),
    },
    {
      kind: 'derivation',
      title: 'The converse on coordinates, and why uniqueness is the engine',
      statement: 'Claim: the line through $M(4,0)$ parallel to $BC$ meets $AC$ at exactly $(1,3)$, the midpoint of $AC$ — the intersection parameter is $t = \\frac{1}{2}$, not approximately, exactly.',
      steps: [
        {
          label: 'One parallel, no more',
          formula: '\\text{line through } M \\text{ with direction } (-1,1): \\; (x,y) = (4 - t,\\; t)',
          explanation: 'Through a point off a line there is EXACTLY one parallel (Euclid I.31; the engine swept candidate slopes $−1, 0.5, 2, 3$ through $M$ and found cross product zero only for the $BC$ direction $(−6,6)$, i.e. slope $−1$). So the converse\u2019s line is not chosen — it is FORCED.',
        },
        {
          label: 'Intersect with the third side',
          formula: '(4 - t,\\; t) = (2s,\\; 6s) \\; \\Rightarrow \\; 4 - 6s = 2s \\; \\Rightarrow \\; s = \\tfrac{1}{2}',
          explanation: 'Substituting the second equation into the first collapses the system to one linear equation in the side parameter $s$: $8s = 4$. No approximation, no case analysis — the parameter is exactly one half.',
        },
        {
          label: 'Name the meeting point',
          formula: '(2s,\\; 6s) = (1,\\, 3) = N',
          explanation: 'Parameter $\\frac{1}{2}$ on segment $AC$ IS the midpoint by the average law of Section 1. The converse is thus witnessed end to end: forced parallel in, midpoint out.',
        },
        {
          label: 'Re-derive it with BPT',
          explanation: 'Lesson 4.2’s Basic Proportionality Theorem says a parallel to one side cuts the other two sides proportionally: $AN/NC = AM/MB$. Here $AM/MB = 1$ (M is the midpoint!), so $AN/NC = 1$ and $N$ is the midpoint of $AC$. Same converse, second engine — proportions instead of coordinates, as the exam will often demand.',
        },
      ],
      result: 'Through the midpoint of one side, the parallel to a second side bisects the third: the meeting parameter is exactly $t = \\frac{1}{2}$ — by uniqueness of parallels, confirmed independently by BPT.',
    },
    {
      kind: 'para',
      text: 'Now run the converse once as a working application, the way a construction actually unfolds — data first, drawing last. The datum: $M(4,0)$, the midpoint of $AB$. The instruction: through $M$, parallel to $BC$. Prediction precedes any drawing: the unique parallel carries $BC$\u2019s direction $(−1,1)$, so it travels as $(4−t,\\; t)$, while the third side $AC$ travels as $(2s,\\; 6s)$; equating the parametrisations gives $4 − t = 2s$ with $t = 6s$, hence $8s = 4$ and $s = \\frac{1}{2}$ exactly. Only now is the exit named: $(2 \\cdot \\tfrac{1}{2},\\; 6 \\cdot \\tfrac{1}{2}) = (1,3)$ — the point where the forced line meets $AC$ is $N$ itself, the very midpoint Section 1 built. That is the converse\u2019s practical power in the field: one parallel exists (uniqueness of parallels), one intersection is therefore forced, and parameter one half certifies the exit as a midpoint before any compass moves. The application certifies; it never estimates.',
    },
    {
      kind: 'para',
      text: 'Keep the logical directions sorted, because this is where examinations collect their tolls. The THEOREM says: midpoints in, parallel half-segment out. The CONVERSE says: a parallel through a midpoint, third side bisected out. They are different statements with different hypotheses, and neither substitutes for the other in a proof. The classic error is quoting the theorem when the hypothesis actually gives you a parallel and asks for a midpoint — that situation is the converse’s jurisdiction, and its proof (uniqueness of parallels, or BPT with equal ratios) must be cited, not assumed. The exercises will make you run both directions on the same witness triangle until the difference is reflexive.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The converse is a bisector-finder',
      text: 'In practical terms the converse is a machine for FINDING midpoints without measuring: whenever a line through one midpoint runs parallel to a side, you may immediately declare the far intersection a midpoint. This is exactly how the trapezium\u2019s midsegment will be certified in Section 6 (the line through the legs’ midpoints, parallel to the bases, must cut whatever it meets in half) and how Varignon’s parallelogram keeps its sides honest in Section 5. One fraction — parameter one half — powers the whole chapter.',
    },

    /* -------------------------------------------------------------- */
    /* 5. Varignon's parallelogram                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Varignon\u2019s parallelogram: the midpoint theorem goes quadrilateral' },
    {
      kind: 'para',
      text: 'Now the theorem\u2019s most spectacular dividend. Take ANY quadrilateral — not a special one, any four points in order — and join its four midpoints in order. What comes out is, always, a parallelogram. On the pinned quadrilateral $A(0,0)$, $B(10,0)$, $C(8,6)$, $D(2,7)$, the four midpoints are $P = (5,0)$, $Q = (9,3)$, $R = (5, 6.5)$ and $S = (1, 3.5)$ — each one a coordinate average, computed and verified by the engine. The claim has two layers: first, $PQRS$ is always a parallelogram; second, its area is always EXACTLY HALF the area of the host quadrilateral — here $52$ for $ABCD$ and $26$ for $PQRS$, to the last decimal. A theorem about triangles, applied twice, eats an entire quadrilateral.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the Varignon figure. The midpoints P (5, 0), Q (9, 3), R (5, 6.5), S (1, 3.5) of quadrilateral A (0, 0), B (10, 0), C (8, 6), D (2, 7) form the shaded parallelogram PQRS. Each Varignon side is a midsegment of a diagonal triangle: PQ = 5 = AC/2 and QR ≈ 5.3151 = BD/2 (BD = √113 ≈ 10.6301). Areas: 52 outside, 26 inside.',
      svg: geo62Varignon('Quadrilateral A (0, 0), B (10, 0), C (8, 6), D (2, 7) with dashed diagonals AC and BD, and the shaded Varignon parallelogram PQRS joining the four midpoints. A side panel explains that each side of PQRS is a midsegment of a diagonal triangle, with PQ = 5 = AC over 2 and QR = BD over 2. Captions give areas 52 for ABCD and 26 for PQRS, the half-area law.'),
    },
    {
      kind: 'derivation',
      title: 'Two applications of the midpoint theorem, then the half-area law',
      statement: 'Claim: for ANY quadrilateral $ABCD$ with side midpoints $P, Q, R, S$ in order, $PQRS$ is a parallelogram with $PQ = SR = \\frac{1}{2}AC$ and $QR = PS = \\frac{1}{2}BD$, and its area is exactly half of $ABCD$’s.',
      steps: [
        {
          label: 'First application: the AC triangles',
          formula: 'PQ \\parallel AC, \\; PQ = \\tfrac{1}{2}AC \\; \\text{and} \\; SR \\parallel AC, \\; SR = \\tfrac{1}{2}AC',
          explanation: 'In triangle $ABC$, $P$ and $Q$ are the midpoints of $AB$ and $BC$, so the midpoint theorem gives $PQ \\parallel AC$ and $PQ = \\frac{1}{2}AC$. In triangle $ADC$, $S$ and $R$ are the midpoints of $DA$ and $CD$, so $SR \\parallel AC$ and $SR = \\frac{1}{2}AC$. Witness numbers: $\\vec{PQ} = (4,3)$ and $\\vec{SR} = (4,3)$ — identical vectors, against $\\vec{AC} = (8,6)$, exactly double.',
        },
        {
          label: 'Second application: the BD triangles',
          formula: 'QR \\parallel BD, \\; QR = \\tfrac{1}{2}BD \\; \\text{and} \\; PS = \\tfrac{1}{2}BD',
          explanation: 'The same move in triangles $BCD$ and $BAD$ (midpoints of $BC, CD$ and of $AB, AD$): the other pair of opposite sides matches too. Witness: $\\vec{QR} = \\vec{PS} = (−4, 3.5)$, against $\\vec{BD} = (−8,7)$, exactly double — $|QR| = \\sqrt{28.25} \\approx 5.3151$ against $|BD| = \\sqrt{113} \\approx 10.6301$.',
        },
        {
          label: 'Conclude the parallelogram',
          formula: 'PQ = SR \\; \\text{and} \\; PQ \\parallel SR \\; \\Rightarrow \\; PQRS \\text{ is a parallelogram}',
          explanation: 'One pair of opposite sides equal AND parallel certifies a parallelogram — the same certificate proof one used. Note what the argument never used: no convexity, no special shape. ANY four points, no exceptions.',
        },
        {
          label: 'The half-area law',
          formula: 'area(PQRS) = \\tfrac{1}{2} \\, area(ABCD): \\; 26 = \\tfrac{52}{2}',
          explanation: 'A diagonal splits $ABCD$ into two triangles; in each triangle, the Varignon side chops off a corner triangle similar-at-half scale, and the midsegment-triangle area accounting gives area of the parallelogram as exactly half the total (the engine\u2019s shoelace audit: $52$ and $26$, ratio $0.5000$; and a four-quadrilateral sweep — areas $22.5 \\to 11.25$, $12 \\to 6$, $18.5 \\to 9.25$, $30 \\to 15$ — ratio exactly $\\frac{1}{2}$ every time).',
        },
      ],
      result: 'Varignon\u2019s theorem: the four side-midpoints of any quadrilateral form a parallelogram whose sides are half the DIAGONALS ($PQ = \\frac{1}{2}AC$, $QR = \\frac{1}{2}BD$) and whose area is exactly half the quadrilateral\u2019s.',
    },
    {
      kind: 'para',
      text: 'The half-area law deserves a second look, because \u2018exactly half\u2019 is a strong claim to make about an arbitrary shape. The accounting works like this: draw one diagonal, say $AC$. It cuts $ABCD$ into triangles $ABC$ and $ACD$. In triangle $ABC$, the midsegment $PQ$ cuts off corner triangle $BPQ$, whose area is one QUARTER of $ABC$’s (same angle at $B$, both legs halved — a dilation with scale $\\frac{1}{2}$, area scale $\\frac{1}{4}$). Diagonal $BD$ books the same quarter-scale corners at $A$ and $C$ from the other diagonal\u2019s triangles. Adding the two books: the four corner triangles together hold exactly $\\frac{1}{2} \\, area(ABCD)$ — and the shoelace engine confirms the ledger to the cent: $26$ inside $52$.',
    },
    {
      kind: 'para',
      text: 'The half-area law was audited by shoelace; the SIDES of $PQRS$ deserve their own audit, because the claim “half the diagonals” can be earned by the distance formula. From $A(0,0)$ to $C(8,6)$: $|AC| = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$, so the Varignon sides running parallel to $AC$ should measure $\\frac{1}{2} \\cdot 10 = 5$ — and indeed $|PQ| = \\sqrt{4^2 + 3^2} = 5$, exact. From $B(10,0)$ to $D(2,7)$: $|BD| = \\sqrt{8^2 + 7^2} = \\sqrt{113} \\approx 10.6301$, so the other pair should measure $\\frac{1}{2}\\sqrt{113} \\approx 5.3151$ — and indeed $|QR| = \\sqrt{16 + 12.25} = \\sqrt{28.25} \\approx 5.3151$. The two diagonals are close but not equal — $10$ against $10.6301$ — so $PQRS$ is a genuine parallelogram and NOT a rhombus. Had the host\u2019s diagonals been equal, the Varignon parallelogram would have been forced into a rhombus; hold that thought for the isosceles trapezium of Section 7, whose equal diagonals $\\sqrt{80}$ make exactly that happen.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Pierre Varignon, 1654\u20131722',
      text: 'The parallelogram bears the name of the French mathematician Pierre Varignon (1654\u20131722), a Jesuit priest and friend of the Bernoulli brothers who won early fame in mechanics and calculus before settling into geometry at the Coll\u00e8ge Mazarin. The result appeared in his \u00c9lemens de mathematique, published posthumously in 1731 — the theorem thus outlived its author by nine years and has outlived every geometry syllabus since. The history is honest here: Varignon\u2019s book presents the construction for quadrilaterals in general, and the half-area corollary is the standard modern reading of it. We give the result his name because the literature does, and we prove it ourselves with the two-application chase above, so nothing rests on authority.',
    },
    {
      kind: 'para',
      text: 'Two practical readings of Varignon make it worth the ink. First, as a LENGTH machine: the Varignon sides are half the DIAGONALS of the host — so measuring a quadrilateral\u2019s diagonals measures the little parallelogram\u2019s sides for free ($PQ = \\frac{1}{2}AC = 5$, $QR = \\frac{1}{2}BD \\approx 5.3151$ on the witness). Second, as a SHAPE machine: since the Varignon sides run parallel to the diagonals, the midpoints\u2019 parallelogram reveals the diagonal geometry at a glance — host diagonals equal give a rhombus (wait for the isosceles trapezium in Section 7), host diagonals perpendicular give a rectangle. The exercises will make you build Varignon parallelograms and read both machines off them.',
    },
    {
      kind: 'example',
      title: 'Illustration — building Varignon on a fresh quadrilateral',
      steps: [
        'Sol. Take the quadrilateral $(0,0)$, $(6,0)$, $(5,4)$, $(1,5)$ — nothing special about it, which is the point.',
        'Average the endpoints, side by side: midpoints $(3,0)$, $(5.5,2)$, $(3,4.5)$, $(0.5,2.5)$ — call them $P, Q, R, S$ in order.',
        'Check the parallelogram certificate: $\\vec{PQ} = (2.5,2)$ and $\\vec{SR} = (2.5,2)$ — equal and parallel: certified.',
        'Check the diagonal law: $\\vec{AC} = (5,4)$ and $\\vec{PQ} = (2.5,2) = \\frac{1}{2}\\vec{AC}$ — the Varignon side is exactly the halved diagonal.',
        'Areas by shoelace: host $22.5$, Varignon $11.25$ — the half-area law holds on the fresh quadrilateral too, ratio exactly $\\frac{1}{2}$.',
        'Hence the pattern is not a property of the pinned shape: any four points yield a parallelogram at half the area.',
      ],
      answer: 'midpoints $(3,0)$, $(5.5,2)$, $(3,4.5)$, $(0.5,2.5)$; $\\vec{PQ} = \\vec{SR} = (2.5,2) = \\frac{1}{2}\\vec{AC}$; areas $22.5$ and $11.25$',
    },

    /* -------------------------------------------------------------- */
    /* 6. the trapezium and its midsegment                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The trapezium: a midsegment that is an average' },
    {
      kind: 'para',
      text: 'A trapezium is a quadrilateral with a pair of parallel sides — and here this book owes you an honest conventions note, because the word\u2019s usage is genuinely divided. The INCLUSIVE school convention (adopted in this book and stated here so every later use is unambiguous): a trapezium has AT LEAST one pair of parallel sides; the two parallel sides are the BASES and the other two are the LEGS. Under this convention every parallelogram is a trapezium (both pairs parallel) — a family tree decision Lesson 6.1 already made for the parallelogram side. The EXCLUSIVE convention, common in older British usage, demands EXACTLY one pair, which would evict parallelograms; transatlantically the words also swap roles (\u2018trapezoid\u2019 in American usage for the same shape). Nothing mathematical depends on the choice — the theorems hold for every shape with a parallel pair — but an examination paper\u2019s wording does, so we adopt the inclusive convention explicitly and uniformly.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The convention, stated once and stuck to',
      text: 'In this book: trapezium = quadrilateral with at least one pair of parallel sides; bases = that parallel pair (the pinned trapezium has $AB = 12$ below and $DC = 6$ above); legs = the other two sides; midsegment = the segment joining the legs\u2019 midpoints. If your examination board uses the exclusive convention, translate the theorems unchanged — they never distinguish the two readings, because parallelograms simply satisfy them with $b_1 = b_2$. What IS dangerous is mixing conventions mid-solution: decide which one you are speaking and stay in it.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the trapezium midsegment. Trapezium A (0, 0), B (12, 0), C (9, 4), D (3, 4): bases AB = 12 and DC = 6, legs\u2019 midpoints E (1.5, 2) and F (10.5, 2). The midsegment EF runs parallel to both bases and measures exactly 9 = ½(12 + 6) — the average of the bases, with 6 < 9 < 12.',
      svg: geo62TrapeziumMid('Trapezium with vertices A (0, 0), B (12, 0), C (9, 4), D (3, 4), bases labelled 12 and 6, and the legs\u2019 midpoints E (1.5, 2) and F (10.5, 2) joined by a thick orange midsegment labelled EF = 9 = half of 12 plus 6. Captions state EF is parallel to both bases and sits strictly between them in length.'),
    },
    {
      kind: 'derivation',
      title: 'The midsegment law by coordinates: m = ½(b₁ + b₂)',
      statement: 'Claim: the trapezium\u2019s midsegment is parallel to the bases and its length is the AVERAGE of the bases: $m = \\frac{1}{2}(b_1 + b_2)$. Witness trapezium: $A(0,0)$, $B(12,0)$, $C(9,4)$, $D(3,4)$.',
      steps: [
        {
          label: 'Midpoint the legs',
          formula: 'E = \\left(\\tfrac{0+3}{2}, \\tfrac{0+4}{2}\\right) = (1.5, 2), \\quad F = \\left(\\tfrac{12+9}{2}, \\tfrac{0+4}{2}\\right) = (10.5, 2)',
          explanation: 'Four averages produce the legs\u2019 midpoints — and the $y$-coordinates agree ($2 = 2$), which is already the parallelism: both points sit halfway up the legs, on the line $y = 2$, parallel to the horizontal bases.',
        },
        {
          label: 'Measure the midsegment',
          formula: 'EF = 10.5 - 1.5 = 9 = \\tfrac{1}{2}(12 + 6)',
          explanation: 'On the shared line $y = 2$ the length is a subtraction: $9$. The bases are $b_1 = AB = 12$ and $b_2 = DC = 9 − 3 = 6$, and their average is $(12+6)/2 = 9$ — equality, exact.',
        },
        {
          label: 'Run it symbolically',
          formula: 'A(0,0),\\; B(b,0),\\; D(d,h),\\; C(c,h): \\; E = \\left(\\tfrac{d}{2}, \\tfrac{h}{2}\\right), \\; F = \\left(\\tfrac{b+c}{2}, \\tfrac{h}{2}\\right)',
          explanation: 'General trapezium, bases $b$ and $c − d$: the midpoints share $y = \\frac{h}{2}$ (parallel to the bases, automatic) and $EF = \\frac{b+c}{2} − \\frac{d}{2} = \\frac{b + (c−d)}{2} = \\frac{1}{2}(b_1 + b_2)$. The engine swept three further shapes — $(b,c−d,h) = (10,5,3)$ giving $7.5$, $(14,5,5)$ giving $9.5$, and the pinned $(12,6,4)$ giving $9$ — the formula never blinked.',
        },
        {
          label: 'Check the order fact',
          formula: 'b_2 = 6 \\; < \\; m = 9 \\; < \\; b_1 = 12',
          explanation: 'The average of two distinct numbers lies strictly between them: $6 < 9 < 12$. The midsegment is longer than the short base and shorter than the long one — a fact examiners love to test and diagrams love to lie about.',
        },
      ],
      result: 'The trapezium midsegment law: $m = \\frac{1}{2}(b_1 + b_2)$, parallel to both bases, strictly between them in length — witnessed at $EF = 9$ on the pinned trapezium.',
    },
    {
      kind: 'para',
      text: 'Coordinates are one proof; the classical one extends the legs and lets similarity sing. Extend the legs $AD$ and $BC$ upward until they meet at an apex $O$ — the pinned 8-and-14 witness for this proof: apex $O(0,0)$, top base $DC = 8$ from $(−4,4)$ to $(4,4)$, bottom base $AB = 14$ from $(−7,7)$ to $(7,7)$. The two parallel bases now cut the big triangle $OAB$: triangle $ODC$ sits on top, trapezium $ABCD$ below. By the Basic Proportionality Theorem the bases must stand in the same ratio as the leg segments from the apex: $OD/OA = DC/AB = 8/14 = 4/7$. Measure the legs: $OD = \\sqrt{32} = 4\\sqrt{2} \\approx 5.6569$ and $DA = \\sqrt{18} = 3\\sqrt{2} \\approx 4.2426$ — the apex swallows the leg in ratio $OD : DA = 4 : 3$, and indeed $4\\sqrt{2}/(4\\sqrt{2}+3\\sqrt{2}) = 4/7$. The midpoint line through $E$ and $F$ then sits at HALF the trapezium leg from the bases: distance $4\\sqrt{2} + 1.5\\sqrt{2} = 5.5\\sqrt{2}$ from the apex, out of $7\\sqrt{2}$ total — similarity scales the base by $5.5/7$, and the midsegment measures $14 \\times \\frac{5.5}{7} = 11 = \\frac{1}{2}(8+14)$. The average formula falls out of pure proportion.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — extend the legs. The legs of the trapezium (bases 8 and 14) meet at the apex O above it. BPT splits each leg OD : DA = 4 : 3, similarity fixes the base ratio 8 : 14 = 4 : 7, and the midsegment through E and F lands at EF = 11 = ½(8 + 14).',
      svg: geo62ExtendLegs('Two dashed amber legs rise from the apex O above a trapezium with top base DC = 8 and bottom base AB = 14. The leg split is labelled OD : DA = 4 : 3 on the left and the similarity ratio 4 : 7 on the right, with the dashed orange midsegment EF labelled 11 = half of 8 plus 14. Captions state BPT and similarity deliver the midsegment.'),
    },
    {
      kind: 'para',
      text: 'The 8-and-14 witness rewards one more reading: it is a member of a family, and the membership is what makes the proof general. Slice any triangle with two parallel lines and a trapezium appears; the pinned witness is the triangle with apex $O(0,0)$ and legs running along the lines $y = −x$ and $y = x$, sliced at heights $4$ and $7$ — top base $DC = 8$ between $(−4,4)$ and $(4,4)$, bottom base $AB = 14$ between $(−7,7)$ and $(7,7)$. Every member of the family obeys the same proportion law: the bases stand in the ratio of their slicing heights, $8 : 14 = 4 : 7$, and the Basic Proportionality Theorem forces the legs to split in the complementary ratio $OD : DA = 4 : 3$ — the same $4$ and $7$ repurposed, since $4 : 7$ shares the leg as $4 : (7−4)$. The midsegment then rides the average leg-distance $4\\sqrt{2} + 1.5\\sqrt{2} = 5.5\\sqrt{2}$ out of $7\\sqrt{2}$ — an average again, just as its length $11$ is the average of $8$ and $14$ — and similarity scales the bottom base by $\\frac{5.5}{7}$ to land on $14 \\times \\frac{5.5}{7} = 11$. Split, ratio and midsegment are one proportion read three ways; that is why the formula $m = \\frac{1}{2}(b_1 + b_2)$ does not care which proof delivers it.',
    },
    {
      kind: 'para',
      text: 'The average fact deserves its own sentence, because it is the formula\u2019s soul: the midsegment of a trapezium is the ARITHMETIC MEAN of the bases. Not the geometric mean ($\\sqrt{12 \\times 6} \\approx 8.49$, close here but not equal), not the difference ($6$), the AVERAGE — and it inherits every intuition averages carry: it sits strictly between the bases ($6 < 9 < 12$), it equals a base when the trapezium degenerates toward a parallelogram ($b_1 = b_2$ gives $m = b_1$, and indeed a parallelogram\u2019s \u2018midsegment\u2019 parallel to the bases is just another base), and it makes the round-trip easy: knowing $m$ and one base hands you the other, $b_2 = 2m − b_1$. The solution figure at Exercise 11 runs that round trip on the pinned trapezium: from $m = 9$ and $AB = 12$ back to $DC = 6$.',
    },
    {
      kind: 'para',
      text: 'Make the average fact concrete on the pinned 12-and-6 trapezium, because an average is best trusted through its gap arithmetic. The midsegment measures $9$: it exceeds the short base by $9 − 6 = 3$ and falls short of the long base by $12 − 9 = 3$ — equal gaps on both sides, the definition of “average” wearing geometry. The doubling check agrees from above: $2 \\times 9 = 18 = 12 + 6$, the doubled midsegment rebuilds the base sum, and each base sits the same $3$ from the meeting point. The height bookkeeping averages too: the legs\u2019 midpoints $E(1.5,2)$ and $F(10.5,2)$ sit at height $2$, exactly halfway up legs that climb from $y = 0$ to $y = 4$ — the average of the bases rides the average of the heights. And the round trip stays inside the picture: from $m = 9$ and $AB = 12$, the other base returns as $DC = 2 \\times 9 − 12 = 6$, no new measurement needed — one base and the midsegment already determine the shape\u2019s whole width profile.',
    },
    {
      kind: 'para',
      text: 'One honest note on naming, in the inclusive convention this book adopts: the trapezium\u2019s midsegment is also its MIDLINE — the segment that halves both legs — and the two names stay synonymous across the whole trapezium family, parallelograms included. On the pinned shape the midsegment joins the legs\u2019 midpoints $E(1.5,2)$ and $F(10.5,2)$: it halves both legs by construction, runs parallel to both bases by the coordinate audit, and measures their average. Under the inclusive convention a parallelogram is a trapezium with $b_1 = b_2$, and the law degrades gracefully instead of breaking: $m = \\frac{1}{2}(b + b) = b$ — the midline of a parallelogram is itself a base-length segment, parallel to the bases. The exclusive convention, which evicts parallelograms, never meets this case — one quiet reason the inclusive reading gives the cleaner theory. The midpoint coordinates close the loop: the midline\u2019s endpoints are averages of leg endpoints, its own midpoint is the average of those two averages — and in any parallelogram that centre point is exactly where the diagonals cross, the fact Lesson 6.1 already proved. Midsegment, midline, average: three names, one segment, and no member of the family where the theorem falls silent.',
    },
    {
      kind: 'example',
      title: 'Illustration — the converse finds a midpoint on a fresh triangle',
      steps: [
        'Sol. Triangle $A(0,0)$, $B(10,0)$, $C(4,8)$; the midpoint of $AB$ is $M = (5,0)$ by the average law.',
        'Draw through $M$ the line parallel to $BC$: direction $\\vec{BC} = (−6,8)$, so the line is $(5−6t,\\; 8t)$.',
        'Intersect with $AC$, whose points are $(4s, 8s)$: from $8t = 8s$ get $t = s$; then $5 − 6s = 4s$ gives $10s = 5$, so $s = \\frac{1}{2}$ exactly.',
        'The meeting point is $(2,4)$ — the midpoint of $AC$, by the converse: one parallel through a midpoint bisects the third side.',
        'Confirm by averaging: $\\frac{1}{2}(0+4, 0+8) = (2,4)$ — the converse\u2019s promise, checked against the average law.',
      ],
      answer: 'the parallel through $M(5,0)$ meets $AC$ at $(2,4)$ with parameter $s = \\frac{1}{2}$ — the midpoint of $AC$',
    },

    /* -------------------------------------------------------------- */
    /* 7. the isosceles trapezium: the exam corner                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The isosceles trapezium: equal legs, equal angles, equal diagonals' },
    {
      kind: 'para',
      text: 'One subfamily of the trapezium earns special treatment, because its symmetries make it the examination favourite: the ISOSCELES trapezium, whose legs are EQUAL. The pinned witness: $A(0,0)$, $B(10,0)$, $C(8,4)$, $D(2,4)$ — bases $10$ and $6$, legs $AD = \\sqrt{2^2 + 4^2} = \\sqrt{20} \\approx 4.4721$ and $BC = \\sqrt{(10-8)^2 + 4^2} = \\sqrt{20}$ — equal, as advertised. Everything special about this shape flows from one geometric fact: the perpendicular bisector of the bases, here the vertical line $x = 5$ (it passes through the base midpoints $(5,0)$ and $(5,4)$), is a genuine MIRROR of the whole figure. Reflect in it: $(0,0) \\to (10,0) = B$, $(2,4) \\to (8,4) = C$ — vertex for vertex, the trapezium folds onto itself. Lesson 5.3\u2019s line symmetry, applied with intent.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the isosceles trapezium and its mirror. The line x = 5 through the midpoints of the bases is the figure\u2019s mirror: A lands on B and D lands on C. Consequences: equal legs √20 ≈ 4.4721 on both sides and equal base angles — atan(4/2) = 63.4349° at A and at B.',
      svg: geo62IsoMirror('Isosceles trapezium A (0, 0), B (10, 0), C (8, 4), D (2, 4) with a green vertical mirror line x = 5 through the base midpoints, an amber base-angle arc at A labelled 63.43 degrees, and equal leg labels root 20 = 4.47 on both sides. Captions state the mirror carries A to B and D to C, forcing equal legs and equal base angles.'),
    },
    {
      kind: 'para',
      text: 'The mirror pays out three theorems at once. Equal BASE ANGLES: reflection preserves angles, and the angle the mirror-swapped leg $AD$ makes with the base equals the angle $BC$ makes — at $A$ and $B$ the base angles both measure $\\arctan(4/2) = 63.4349^\\circ$ (the engine reports both to four decimals, equal). Equal legs are the hypothesis, but the mirror also forces the converse reading: if the legs ARE equal, the base midpoints\u2019 perpendicular is automatically the mirror. And the crown jewel, EQUAL DIAGONALS: $AC = \\sqrt{8^2 + 4^2} = \\sqrt{80} \\approx 8.9443$ and $BD = \\sqrt{(10-2)^2 + 4^2} = \\sqrt{80} \\approx 8.9443$ — same value, and not by luck. The congruence chase: triangles $ABD$ and $BAC$ share side $AB$; $AD = BC$ (equal legs); and the included angles $\u2220DAB = \u2220CBA$ (equal base angles). SAS hands $\\triangle ABD \\cong \\triangle BAC$, and the third sides — the diagonals — must match: $BD = AC = \\sqrt{80}$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the equal-diagonals figure. Both diagonals of the isosceles trapezium are drawn: AC in amber and BD in teal, crossing on the mirror line x = 5. The SAS chase (common AB, equal legs, equal base angles) forces AC = BD = √80 ≈ 8.9443 — the isosceles signature.',
      svg: geo62IsoDiagonals('Isosceles trapezium A (0, 0), B (10, 0), C (8, 4), D (2, 4) with diagonal AC in amber and diagonal BD in teal crossing on the mirror line. Captions state the SAS chase through triangles ABD and BAC forces AC = BD = root 80 = 8.9443.'),
    },
    {
      kind: 'para',
      text: 'The four facts pack into a chain you should be able to quote in either direction, because examinations hand you random subsets and demand the rest: equal legs $\\Leftrightarrow$ one mirror line through the base midpoints $\\Rightarrow$ equal base angles $\\Rightarrow$ equal diagonals — and equal diagonals in a trapezium force isosceles in return (the converse holds: if $AC = BD$, triangles $ACD$ and $BDC$ share $CD$, stand on equal diagonals, and a short chase returns equal legs). The full converse chase is Exercise 15\u2019s jurisdiction; here, memorise the hub-and-spokes shape of the network: every property connects to every other through the mirror, and the mirror is why an isosceles trapezium feels like a triangle wearing a flat top.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam corner: the isosceles trapezium\u2019s four signature facts',
      text: 'What examinations actually ask, and the pinned witness answers: (1) find the legs — $AD = BC = \\sqrt{20} \\approx 4.4721$ by the distance formula; (2) find the base angles — $\\arctan(4/2) = 63.4349^\\circ$, and quote the equal-angle theorem, not just the number; (3) prove the diagonals equal — cite $\\triangle ABD \\cong \\triangle BAC$ by SAS (common side $AB$, equal legs, equal included angles), then $AC = BD = \\sqrt{80} \\approx 8.9443$; (4) the midsegment still applies — $m = \\frac{1}{2}(10 + 6) = 8$ on this witness, with the midsegment running parallel to the bases at height $2$, bisected by the mirror line $x = 5$. Marks die in the gap between computing and justifying: always name the theorem beside the number.',
    },
    {
      kind: 'table',
      caption: 'The pinned census of Lesson 6.2 — every number the engine verified, in one table.',
      head: ['Witness', 'Quantity', 'Pinned value'],
      rows: [
        ['Triangle (0,0), (8,0), (2,6)', 'midpoints M, N', 'M = (4, 0), N = (1, 3)'],
        ['Triangle (0,0), (8,0), (2,6)', 'MN against BC', 'BC = 2 × MN: 6√2 ≈ 8.4853 vs 3√2 ≈ 4.2426'],
        ['Triangle (0,0), (8,0), (2,6)', 'triangle area', '24'],
        ['Converse through M (4,0)', 'meet with AC', 'exactly (1, 3), parameter t = 1/2'],
        ['Quadrilateral (0,0), (10,0), (8,6), (2,7)', 'Varignon midpoints', 'P (5,0), Q (9,3), R (5,6.5), S (1,3.5)'],
        ['Quadrilateral (0,0), (10,0), (8,6), (2,7)', 'areas: host, Varignon', '52 then 26 — exactly half'],
        ['Quadrilateral (0,0), (10,0), (8,6), (2,7)', 'Varignon sides vs diagonals', 'PQ = 5 = AC/2; QR ≈ 5.3151 = BD/2'],
        ['Trapezium (0,0), (12,0), (9,4), (3,4)', 'midsegment', 'EF = 9 = ½(12 + 6), with 6 < 9 < 12'],
        ['Extend-the-legs witness', 'base ratio, leg split', '8 : 14 = 4 : 7; OD : DA = 4 : 3; midsegment 11'],
        ['Isosceles trapezium (0,0), (10,0), (8,4), (2,4)', 'legs', 'AD = BC = √20 ≈ 4.4721'],
        ['Isosceles trapezium (0,0), (10,0), (8,4), (2,4)', 'base angles, mirror', '63.4349° at A and B; mirror x = 5'],
        ['Isosceles trapezium (0,0), (10,0), (8,4), (2,4)', 'diagonals', 'AC = BD = √80 ≈ 8.9443'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 8. the term census                                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'midpoint (as average)', def: 'The point whose coordinates are the averages of the endpoints\u2019: $M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$. The atomic operation of this lesson; everything else is built from it.' },
        { term: 'midpoint theorem', def: 'The segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length. Witness: $MN = (−3,3)$ against $BC = (−6,6) = 2\\,\\vec{MN}$; $3\\sqrt{2} \\approx 4.2426$ against $6\\sqrt{2} \\approx 8.4853$.' },
        { term: 'converse of the midpoint theorem', def: 'Through the midpoint of one side, the line parallel to a second side bisects the third: forced by uniqueness of parallels, witnessed at meeting parameter exactly $t = \\frac{1}{2}$ on the witness triangle.' },
        { term: 'midsegment of a triangle', def: 'Any segment joining midpoints of two sides; a triangle has three, each parallel to and half of its third side, and together they cut the triangle into four half-scale copies.' },
        { term: 'Varignon parallelogram', def: 'The parallelogram formed by the four side-midpoints of ANY quadrilateral, in order. Its sides are half the diagonals of the host ($PQ = \\frac{1}{2}AC$, $QR = \\frac{1}{2}BD$) and its area is exactly half the host\u2019s: 26 inside 52 on the pinned quadrilateral.' },
        { term: 'half-area law', def: 'area(Varignon) = ½ area(host), exact for every quadrilateral — the shoelace audit gives 52 \u2192 26 on the pinned witness and ratio exactly ½ on a four-shape sweep.' },
        { term: 'trapezium (inclusive convention)', def: 'A quadrilateral with AT LEAST one pair of parallel sides; the parallel pair are the bases, the other two sides the legs. This book adopts the inclusive convention and says so; the exclusive (exactly one pair) reading changes no theorem.' },
        { term: 'midsegment of a trapezium', def: 'The segment joining the legs\u2019 midpoints: parallel to both bases, with length the average of the bases, $m = \\frac{1}{2}(b_1 + b_2)$ — witnessed at $EF = 9 = \\frac{1}{2}(12+6)$, strictly between 6 and 12.' },
        { term: 'extend-the-legs proof', def: 'The classical midsegment proof: extend the legs to an apex, read the base ratio by BPT (8 : 14 = 4 : 7) and the leg split (OD : DA = 4 : 3), and let similarity scale the midsegment to $m = \\frac{1}{2}(b_1+b_2)$.' },
        { term: 'isosceles trapezium', def: 'A trapezium with equal legs — which forces one mirror line through the base midpoints (x = 5 on the witness), equal base angles ($63.4349^\\circ$ at A and B), and equal diagonals ($AC = BD = \\sqrt{80} \\approx 8.9443$).' },
        { term: 'base angles', def: 'The angles a trapezium\u2019s legs make with a base. In an isosceles trapezium each base\u2019s pair is equal, and the two bases\u2019 angles are supplementary — consequences of the mirror, proved by reflection, not by eyeballing.' },
        { term: 'uniqueness of parallels', def: 'Through a point not on a line there is EXACTLY one parallel. It is the engine of the converse (one forced parallel through M must hit N) and the ground the Basic Proportionality Theorem stands on.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. formula cards                                               */
    /* -------------------------------------------------------------- */
    { kind: 'formula', name: 'Midpoint (average) law', latex: 'M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)', note: 'Each coordinate of a midpoint is the average of the matching endpoint coordinates — the atomic move behind every result in this lesson.' },
    { kind: 'formula', name: 'Midpoint theorem', latex: 'MN = \\tfrac{1}{2}\\,BC \\;\\text{and}\\; MN \\parallel BC', note: 'For M, N the midpoints of AB and AC of a triangle. Proved by the double-and-extend SAS chase and re-proved by vectors: BC = 2·MN component-wise.' },
    { kind: 'formula', name: 'Converse of the midpoint theorem', latex: 'M \\text{ midpoint of } AB,\\; MN \\parallel BC \\;\\Rightarrow\\; N \\text{ bisects } AC', note: 'The line through a midpoint, parallel to a side, is unique — so it must meet the third side at parameter exactly ½; BPT returns the same verdict by ratios.' },
    { kind: 'formula', name: 'Trapezium midsegment law', latex: 'm = \\tfrac{1}{2}\\,(b_1 + b_2)', note: 'The legs\u2019 midpoints segment is parallel to the bases and equals their average: EF = ½(12 + 6) = 9, strictly between the bases. Round trip: b₂ = 2m − b₁.' },
    { kind: 'formula', name: 'Varignon half-area law', latex: 'area(PQRS) = \\tfrac{1}{2}\\, area(ABCD)', note: 'The four side-midpoints of any quadrilateral form a parallelogram (sides half the diagonals) at exactly half the area: 26 inside 52 on the pinned witness.' },

    /* -------------------------------------------------------------- */
    /* exercises — fifteen questions across L1–L6, full step solutions */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — midpoints, midsegments and the average law',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Compute the two midpoints this lesson hangs everything on: the midpoint $M$ of the segment from $A(0,0)$ to $B(8,0)$, and the midpoint $N$ of the segment from $A(0,0)$ to $C(2,6)$. State the average law at each step, then audit both answers by distance — the two halves of each segment must measure equally.',
              solution: [
                'Sol. The average law: the midpoint of $(x_1, y_1)$ and $(x_2, y_2)$ is $\\left(\\frac{x_1 + x_2}{2},\\ \\frac{y_1 + y_2}{2}\\right)$ — add matching coordinates, halve the sums.',
                'M: $\\left(\\frac{0+8}{2},\\ \\frac{0+0}{2}\\right) = (4, 0)$; N: $\\left(\\frac{0+2}{2},\\ \\frac{0+6}{2}\\right) = (1, 3)$.',
                'Distance audit on the base: from $A(0,0)$ to $M(4,0)$ measures $4$, and from $M(4,0)$ to $B(8,0)$ measures $4$ — equal halves.',
                'Distance audit on the slope: $|AN| = \\sqrt{1^2 + 3^2} = \\sqrt{10} \\approx 3.1623$ and $|NC| = \\sqrt{(2-1)^2 + (6-3)^2} = \\sqrt{10} \\approx 3.1623$ — equal again.',
                'Hence $M = (4, 0)$ and $N = (1, 3)$: two averages, each confirmed from both sides.',
              ],
              answer: 'M = (4, 0) and N = (1, 3), with halves 4 and 4 on AB and √10 ≈ 3.1623 and √10 ≈ 3.1623 on AC',
            },
            {
              q: 'On the witness triangle compute $|MN|$ from $M(4,0)$ to $N(1,3)$ and $|BC|$ from $B(8,0)$ to $C(2,6)$, as exact surds and four-decimal decimals, and confirm the half-length claim through the ratio.',
              solution: [
                'Sol. Distance formula: $|PQ| = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.',
                '$|MN| = \\sqrt{(1-4)^2 + (3-0)^2} = \\sqrt{9 + 9} = \\sqrt{18} = 3\\sqrt{2} \\approx 4.2426$.',
                '$|BC| = \\sqrt{(2-8)^2 + (6-0)^2} = \\sqrt{36 + 36} = \\sqrt{72} = 6\\sqrt{2} \\approx 8.4853$.',
                'Ratio: $\\sqrt{72} = \\sqrt{4 \\times 18} = 2\\sqrt{18}$, so $|BC| = 2|MN|$ exactly — and numerically $8.4853 / 4.2426 = 2.0000$ to four decimals.',
                'Hence $|MN| = 3\\sqrt{2} \\approx 4.2426$ and $|BC| = 6\\sqrt{2} \\approx 8.4853$: the midsegment is exactly half the third side.',
              ],
              answer: '$|MN| = 3\\sqrt{2} \\approx 4.2426$ against $|BC| = 6\\sqrt{2} \\approx 8.4853$ — ratio exactly 2',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The average law runs backwards by doubling and subtracting: from a midpoint $M$ and one endpoint $P$, the other endpoint is $2M - P$. One segment has endpoint $A(0,0)$ and midpoint $M(4,0)$; another has endpoint $C(2,6)$ and midpoint $N(1,3)$. Recover the two missing endpoints, and audit each recovery by distance.',
              solution: [
                'Sol. Rearrange $M = \\frac{P + Q}{2}$ component-wise: $Q = 2M - P$.',
                'First segment: $B = 2M - A = 2(4, 0) - (0, 0) = (8, 0)$ — the witness triangle\u2019s own $B$.',
                'Second segment: $A = 2N - C = 2(1, 3) - (2, 6) = (0, 0)$ — the witness\u2019s own $A$, recovered from the other side.',
                'Audit: the halves of the base are $4$ and $4$ (from $(0,0)$ to $(4,0)$ to $(8,0)$), and the halves of the slope are $\\sqrt{10} \\approx 3.1623$ and $\\sqrt{10} \\approx 3.1623$ (from $(0,0)$ to $(1,3)$ to $(2,6)$) — both midpoint claims verified.',
                'Hence the missing endpoints are $(8, 0)$ and $(0, 0)$: doubling the midpoint and subtracting the known endpoint undoes the average exactly.',
              ],
              answer: 'B = 2M − A = (8, 0) and A = 2N − C = (0, 0), with halves 4 and 4, and √10 ≈ 3.1623 and √10 ≈ 3.1623',
            },
            {
              q: 'The pinned trapezium has $A(0,0)$, $B(12,0)$, $C(9,4)$, $D(3,4)$. Compute the legs\u2019 midpoints $E$ and $F$, the midsegment length $EF$, and verify both the parallelism and the strict order fact.',
              solution: [
                'Sol. The legs are $AD$ (from $(0,0)$ to $(3,4)$) and $BC$ (from $(12,0)$ to $(9,4)$).',
                'Averages: $E = \\left(\\frac{0+3}{2},\\ \\frac{0+4}{2}\\right) = (1.5, 2)$ and $F = \\left(\\frac{12+9}{2},\\ \\frac{0+4}{2}\\right) = (10.5, 2)$.',
                'The $y$-coordinates agree ($2 = 2$), so $EF$ runs on the line $y = 2$, parallel to the horizontal bases; its length is $10.5 - 1.5 = 9$.',
                'Bases: $AB = 12$ and $DC = 9 - 3 = 6$; the average is $\\frac{1}{2}(12 + 6) = 9$ — $EF$ equals it exactly.',
                'Order fact: $6 < 9 < 12$ — the midsegment sits strictly between the bases, as an average must.',
              ],
              answer: 'E = (1.5, 2), F = (10.5, 2), EF = 9 = ½(12 + 6), with 6 < 9 < 12',
            },
            {
              q: 'Join the four side-midpoints of the pinned quadrilateral $A(0,0)$, $B(10,0)$, $C(8,6)$, $D(2,7)$, in order: $P$ on $AB$, $Q$ on $BC$, $R$ on $CD$, $S$ on $DA$. Compute all four, and close the parallelogram certificate by showing one pair of opposite sides equal AND parallel.',
              solution: [
                'Sol. Four averages, in order: $P = (5, 0)$, $Q = (9, 3)$, $R = (5, 6.5)$, $S = (1, 3.5)$.',
                'Vectors: $\\vec{PQ} = (9-5,\\ 3-0) = (4, 3)$ and $\\vec{SR} = (5-1,\\ 6.5-3.5) = (4, 3)$.',
                '$\\vec{PQ} = \\vec{SR}$: one pair of opposite sides equal and parallel — the parallelogram certificate closes.',
                'Cross-check the other pair: $\\vec{QR} = (5-9,\\ 6.5-3) = (−4, 3.5)$ and $\\vec{PS} = (1-5,\\ 3.5-0) = (−4, 3.5)$ — equal and parallel too.',
                'Hence $P(5,0)$, $Q(9,3)$, $R(5,6.5)$, $S(1,3.5)$ form the Varignon parallelogram of the pinned quadrilateral.',
              ],
              answer: 'P (5, 0), Q (9, 3), R (5, 6.5), S (1, 3.5), with PQ = SR = (4, 3) and QR = PS = (−4, 3.5)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Apply the converse on the witness triangle: through $M(4,0)$, the midpoint of $AB$, draw the unique line parallel to $BC$ (direction $(−1,1)$). Intersect it with $AC$, whose points take the form $(2s, 6s)$, and show that the meeting parameter is $s = \\frac{1}{2}$ exactly. Name the meeting point.',
              solution: [
                'Sol. The line through $M(4,0)$ with direction $(−1,1)$ travels as $(4 - t,\\ t)$ — and it is unique, by uniqueness of parallels.',
                'Intersect with $AC$: set $4 - t = 2s$ and $t = 6s$.',
                'Substitute the second equation into the first: $4 - 6s = 2s$, so $8s = 4$ and $s = \\frac{1}{2}$ exactly — one solution, no approximation.',
                'The meeting point: $(2 \\cdot \\tfrac{1}{2},\\ 6 \\cdot \\tfrac{1}{2}) = (1, 3)$ — which is $N$, the midpoint of $AC$.',
                'Hence the converse delivers a midpoint without measuring: the parallel through $M(4,0)$ meets $AC$ at $(1,3)$, parameter exactly $\\frac{1}{2}$.',
              ],
              answer: 'the parallel through M (4, 0) meets AC at (1, 3) — the midpoint N — with parameter s = 1/2 exactly',
            },
            {
              q: 'Compute the diagonals of the pinned quadrilateral — $AC$ from $(0,0)$ to $(8,6)$ and $BD$ from $(10,0)$ to $(2,7)$ — and verify that the Varignon sides $\\vec{PQ} = (4,3)$ and $\\vec{QR} = (−4,3.5)$ are exactly half of them, as vectors and as lengths.',
              solution: [
                'Sol. $\\vec{AC} = (8, 6)$, so $|AC| = \\sqrt{64 + 36} = \\sqrt{100} = 10$. $\\vec{BD} = (2-10,\\ 7-0) = (−8, 7)$, so $|BD| = \\sqrt{64 + 49} = \\sqrt{113} \\approx 10.6301$.',
                'Half of $\\vec{AC}$: $\\frac{1}{2}(8, 6) = (4, 3) = \\vec{PQ}$ — exact, component for component.',
                'Half of $\\vec{BD}$: $\\frac{1}{2}(−8, 7) = (−4, 3.5) = \\vec{QR}$ — exact again.',
                'Lengths: $|PQ| = \\sqrt{16 + 9} = 5 = \\frac{1}{2} \\cdot 10$ exactly, and $|QR| = \\sqrt{16 + 12.25} = \\sqrt{28.25} \\approx 5.3151 = \\frac{1}{2} \\cdot 10.6301$.',
                'Hence each Varignon side is the halved diagonal: $PQ = 5 = \\frac{1}{2}AC$ and $QR \\approx 5.3151 = \\frac{1}{2}BD$.',
              ],
              answer: 'AC = 10 with PQ = 5 = AC/2; BD = √113 ≈ 10.6301 with QR ≈ 5.3151 = BD/2',
            },
            {
              q: 'Audit the half-area law by shoelace on the pinned quadrilateral: compute $area(ABCD)$ for $A(0,0)$, $B(10,0)$, $C(8,6)$, $D(2,7)$ and $area(PQRS)$ for its Varignon parallelogram $P(5,0)$, $Q(9,3)$, $R(5,6.5)$, $S(1,3.5)$, then compare the two areas.',
              solution: [
                'Sol. Shoelace on $ABCD$, vertices in order: cross-terms $0$, $10 \\times 6 - 8 \\times 0 = 60$, $8 \\times 7 - 2 \\times 6 = 44$, $0$; total $104$, so $area(ABCD) = \\frac{104}{2} = 52$.',
                'Shoelace on $PQRS$: cross-terms $5 \\times 3 - 9 \\times 0 = 15$, $9 \\times 6.5 - 5 \\times 3 = 43.5$, $5 \\times 3.5 - 1 \\times 6.5 = 11$, $1 \\times 0 - 5 \\times 3.5 = -17.5$; total $52$, so $area(PQRS) = \\frac{52}{2} = 26$.',
                'Compare: $26 = \\frac{52}{2}$ exactly — the ratio is $0.5000$ to four decimals.',
                'The ledger balances to the last decimal: the parallelogram holds half the area, and the four corner triangles hold the other half.',
                'Hence $area(ABCD) = 52$ and $area(PQRS) = 26 = \\frac{1}{2} \\times 52$ — the half-area law, audited by hand and witnessed by the solution figure.',
              ],
              answer: 'area(ABCD) = 52, area(PQRS) = 26 — exactly half, ratio 0.5000',
              figures: [
                {
                  caption: 'Solution figure — the Varignon half-area diagram for Exercise 8: the pinned quadrilateral ABCD (area 52) with the orange Varignon parallelogram PQRS (area 26) shaded inside it; the four corner triangles pair off inside PQRS and the ledger closes at 26 = 52/2 — the half-area law, drawn true to scale.',
                  svg: geo62VarignonHalf('Solution diagram: quadrilateral A (0, 0), B (10, 0), C (8, 6), D (2, 7) with area 52 and, shaded inside it, the orange Varignon parallelogram P (5, 0), Q (9, 3), R (5, 6.5), S (1, 3.5) with area 26, exactly half — the half-area law drawn true to scale.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The pinned isosceles trapezium has $A(0,0)$, $B(10,0)$, $C(8,4)$, $D(2,4)$. Compute both legs and confirm the defining property; then confirm which pair of sides is parallel, and report the two bases.',
              solution: [
                'Sol. Leg $AD$: $\\sqrt{(2-0)^2 + (4-0)^2} = \\sqrt{4 + 16} = \\sqrt{20} \\approx 4.4721$.',
                'Leg $BC$: $\\sqrt{(8-10)^2 + (4-0)^2} = \\sqrt{4 + 16} = \\sqrt{20} \\approx 4.4721$ — equal to $AD$, as the name isosceles demands.',
                'Bases: $AB$ runs from $(0,0)$ to $(10,0)$ on the line $y = 0$, and $DC$ runs from $(2,4)$ to $(8,4)$ on the line $y = 4$ — both horizontal, hence parallel, with $AB = 10$ and $DC = 6$.',
                'The legs are not parallel ($AD$ has slope $2$, $BC$ has slope $-2$), so the parallel pair — the bases — is $AB$ and $DC$.',
                'Hence $AD = BC = \\sqrt{20} \\approx 4.4721$: isosceles, with bases $10$ and $6$.',
              ],
              answer: 'AD = BC = √20 ≈ 4.4721; the bases are AB = 10 and DC = 6',
            },
            {
              q: 'Extend-the-legs witness: the legs of a trapezium with top base $DC = 8$ and bottom base $AB = 14$ meet at the apex $O(0,0)$, with $D(−4,4)$, $C(4,4)$, $A(−7,7)$, $B(7,7)$. Compute the leg split $OD : DA$ and the base ratio, show the two agree through BPT, and finish with the midsegment length.',
              solution: [
                'Sol. Legs from the apex: $OD = \\sqrt{(−4)^2 + 4^2} = \\sqrt{32} = 4\\sqrt{2} \\approx 5.6569$ and $DA = \\sqrt{(−3)^2 + 3^2} = \\sqrt{18} = 3\\sqrt{2} \\approx 4.2426$, so $OD : DA = 4 : 3$.',
                'Base ratio: $DC : AB = 8 : 14 = 4 : 7$.',
                'BPT agreement: $OA = OD + DA = 4\\sqrt{2} + 3\\sqrt{2} = 7\\sqrt{2}$, so $OD : OA = 4\\sqrt{2} : 7\\sqrt{2} = 4 : 7$ — the same ratio the bases show, exactly as the Basic Proportionality Theorem demands.',
                'Consistency: $4 : 7$ shares the leg as $4 : (7 - 4) = 4 : 3$ — the split already computed.',
                'Midsegment: the legs\u2019 midpoints sit $4\\sqrt{2} + 1.5\\sqrt{2} = 5.5\\sqrt{2}$ from the apex, out of $7\\sqrt{2}$; similarity scales the bottom base by $\\frac{5.5}{7}$: $14 \\times \\frac{5.5}{7} = 11 = \\frac{1}{2}(8 + 14)$.',
                'Hence leg split $4 : 3$, base ratio $4 : 7$, midsegment $11$ — one proportion read three ways.',
              ],
              answer: 'OD : DA = 4 : 3 and base ratio 8 : 14 = 4 : 7, agreeing through BPT; midsegment EF = 11 = ½(8 + 14)',
            },
            {
              q: 'The round trip: on the pinned trapezium you are handed the midsegment $m = 9$ and the bottom base $AB = 12$, but the top base has been smudged out. Recover it from the midsegment law, verify the recovery by running the law forwards, and check the strict order fact.',
              solution: [
                'Sol. The midsegment law: $m = \\frac{1}{2}(b_1 + b_2)$; doubling both sides gives $b_1 + b_2 = 2m$.',
                'Recover the top base: $DC = 2m - AB = 2 \\times 9 - 12 = 18 - 12 = 6$.',
                'Run the law forwards to verify: $\\frac{1}{2}(12 + 6) = 9$ — back where the law started; the trip is closed.',
                'Order fact: $6 < 9 < 12$ — the recovered base is the short one, and the average sits strictly between the bases.',
                'Hence $DC = 6$: one base and the midsegment determine the other, $b_2 = 2m - b_1$, with no new measurement taken.',
              ],
              answer: 'DC = 2 × 9 − 12 = 6, verified forwards as ½(12 + 6) = 9, with 6 < 9 < 12',
              figures: [
                {
                  caption: 'Solution figure — the midsegment round-trip for Exercise 11: from m = 9 and AB = 12 the midsegment law runs backwards to DC = 2 × 9 − 12 = 6, and the order check 6 < 9 < 12 closes the trip on the pinned trapezium A (0, 0), B (12, 0), C (9, 4), D (3, 4).',
                  svg: geo62RoundTrip('Solution diagram: the trapezium A (0, 0), B (12, 0), C (9, 4), D (3, 4) with the orange midsegment EF = 9 joining the legs midpoints, bottom base AB = 12 and recovered top base DC = 2 times 9 minus 12 = 6, order check 6 < 9 < 12 captioned below.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The exam corner\u2019s fourth fact: compute the midsegment of the pinned isosceles trapezium, whose bases are $10$ and $6$; give the midpoints $E$ and $F$, the height it runs at, and explain how the mirror line $x = 5$ treats it.',
              solution: [
                'Sol. Midsegment law: $m = \\frac{1}{2}(10 + 6) = 8$.',
                'Midpoints: $E = \\left(\\frac{0+2}{2},\\ \\frac{0+4}{2}\\right) = (1, 2)$ and $F = \\left(\\frac{10+8}{2},\\ \\frac{0+4}{2}\\right) = (9, 2)$.',
                'Both sit at height $y = 2$, halfway up legs that climb from $y = 0$ to $y = 4$ — so the midsegment runs parallel to the bases at height $2$, and indeed $9 - 1 = 8$.',
                'The mirror $x = 5$ bisects it: the midpoint of $EF$ is $(5, 2)$, which lies on the mirror, and reflection swaps $E(1, 2)$ with $F(9, 2)$.',
                'Hence $m = \\frac{1}{2}(10 + 6) = 8$, running at height $2$, cut exactly in two by the mirror $x = 5$.',
              ],
              answer: 'm = ½(10 + 6) = 8, running at height y = 2, bisected by the mirror x = 5',
            },
            {
              q: 'Two routes to one verdict on the pinned isosceles trapezium $A(0,0)$, $B(10,0)$, $C(8,4)$, $D(2,4)$: compute both diagonals by the distance formula, and then prove $AC = BD$ again by the SAS chase through triangles $ABD$ and $BAC$ — common side, equal legs $\\sqrt{20}$, equal base angles $\\arctan(4/2) = 63.4349^\\circ$.',
              solution: [
                'Sol. Route one, coordinates: $AC = \\sqrt{(8-0)^2 + (4-0)^2} = \\sqrt{64 + 16} = \\sqrt{80} \\approx 8.9443$.',
                '$BD = \\sqrt{(2-10)^2 + (4-0)^2} = \\sqrt{64 + 16} = \\sqrt{80} \\approx 8.9443$ — the same value from the other corner.',
                'Route two, congruence: triangles $ABD$ and $BAC$ share side $AB = 10$; the legs $AD = BC = \\sqrt{20} \\approx 4.4721$ are equal; and the included base angles are equal, $\\angle DAB = \\angle CBA = \\arctan(4/2) = 63.4349^\\circ$.',
                'SAS closes $\\triangle ABD \\cong \\triangle BAC$, so the third sides must match: $BD = AC = \\sqrt{80}$ — the congruence route agrees with the coordinate route to the last digit.',
                'Hence $AC = BD = \\sqrt{80} \\approx 8.9443$ two independent ways: computation and congruence, one verdict.',
              ],
              answer: 'AC = BD = √80 ≈ 8.9443 by both routes — the distance formula and the SAS chase',
              figures: [
                {
                  caption: 'Solution figure — the isosceles diagonal check for Exercise 13: both diagonals of A (0, 0), B (10, 0), C (8, 4), D (2, 4) computed as √80 ≈ 8.9443, with the mirror-driven SAS chase returning the same verdict — two routes, one value.',
                  svg: geo62IsoDiagCheck('Solution diagram: the isosceles trapezium A (0, 0), B (10, 0), C (8, 4), D (2, 4) with diagonal AC in amber and diagonal BD in teal, both measuring root 80 = 8.9443, and a check panel concluding both are equal through the mirror and the SAS chase.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove the mirror claim on the pinned witness: with $A(0,0)$, $B(10,0)$, $C(8,4)$, $D(2,4)$ and $AD = BC = \\sqrt{20}$, show that the line $x = 5$ — the perpendicular bisector of both bases — reflects $A$ onto $B$ and $D$ onto $C$, and conclude that the base angles at $A$ and $B$ are equal, each $\\arctan(4/2) = 63.4349^\\circ$.',
              solution: [
                'Sol. The bases lie on $y = 0$ and $y = 4$ with midpoints $(5, 0)$ and $(5, 4)$; the line through them, $x = 5$, is perpendicular to both horizontal bases — the perpendicular bisector of each.',
                'Reflection in $x = 5$ is the map $(x, y) \\mapsto (10 - x,\\ y)$: same height, mirrored across.',
                'Apply the map: $A(0,0) \\mapsto (10, 0) = B$ and $D(2,4) \\mapsto (8, 4) = C$ — vertex for vertex, the trapezium folds onto itself.',
                'Reflection preserves distance, so the legs map onto each other: $|AD| = |BC| = \\sqrt{20} \\approx 4.4721$ — the equal-legs property is the mirror\u2019s doing.',
                'Reflection preserves angles, so the angle $AD$ makes with the base at $A$ lands exactly on the angle $BC$ makes at $B$: both measure $\\arctan(4/2) = 63.4349^\\circ$ — equal base angles, mirror-guaranteed.',
                'Hence $x = 5$ is a genuine mirror: $A$ to $B$, $D$ to $C$, legs $\\sqrt{20}$ kept, base angles $63.4349^\\circ$ equal.',
              ],
              answer: 'x = 5 reflects A (0, 0) to B (10, 0) and D (2, 4) to C (8, 4); legs √20 kept; base angles 63.4349° equal',
            },
            {
              q: 'The converse chase the exam corner promised: a trapezium has $A(0,0)$, $B(10,0)$, top base $DC = 6$ on the line $y = 4$ with $D(d,4)$ and $C(d+6,4)$, and EQUAL diagonals $AC = BD = \\sqrt{80} \\approx 8.9443$. Determine $d$, prove the legs are equal, and name the trapezium you land on.',
              solution: [
                'Sol. Compute both diagonals from the unknown $d$: $AC^2 = (d + 6)^2 + 16$ (from $(0,0)$ to $(d+6, 4)$).',
                '$BD^2 = (10 - d)^2 + 16$ (from $B(10,0)$ to $D(d, 4)$).',
                'Equal diagonals: $(d + 6)^2 + 16 = (10 - d)^2 + 16$, so $(d + 6)^2 = (10 - d)^2$.',
                'Expand and cancel $d^2$: $12d + 36 = 100 - 20d$, so $32d = 64$ and $d = 2$ — a unique solution.',
                'Then $D = (2, 4)$, $C = (8, 4)$, and the legs: $AD = \\sqrt{2^2 + 4^2} = \\sqrt{20} \\approx 4.4721$ and $BC = \\sqrt{(8-10)^2 + 4^2} = \\sqrt{20} \\approx 4.4721$ — equal.',
                'Hence equal diagonals forced $d = 2$ and the pinned isosceles trapezium itself: the converse holds, $AC = BD$ gives $AD = BC = \\sqrt{20}$.',
              ],
              answer: 'd = 2, giving D (2, 4) and C (8, 4) with AD = BC = √20 ≈ 4.4721 — the trapezium is isosceles',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. self-check quiz (key [0,3,1,4,2] — PINNED)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The midpoint of the segment from $P(x_1, y_1)$ to $Q(x_2, y_2)$ is best computed as —',
          options: [
            'the average of the endpoints, coordinate by coordinate: $\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$ — the law that produced M (4, 0) and N (1, 3) on the witness triangle',
            'the point where the segment crosses the line y = x',
            'the point two-fifths of the way from P to Q, by the BPT ratio',
            'the foot of the perpendicular from the origin to the segment',
          ],
          answer: 0,
          explain: 'The midpoint is the average: add the coordinates, halve the sums — that is the whole definition, and it is exactly what produced $M = (4,0)$ and $N = (1,3)$ on the witness triangle. Option (b) invents a line the segment need not cross at all. Option (c) misremembers BPT, which governs parallel cut-offs, not midpoints — and the ratio is wrong besides. Option (d) describes a perpendicular foot, which in general is nowhere near the midpoint (only on segments symmetric about the origin). Every result in this lesson — the theorem, its converse, Varignon, the trapezium average — is built from this averaging operation.',
        },
        {
          q: 'In triangle $ABC$, $M$ and $N$ are the midpoints of $AB$ and $AC$. The segment $MN$ is —',
          options: [
            'equal to BC and parallel to it',
            'perpendicular to BC and half its length',
            'half of BC but generally NOT parallel to it',
            'parallel to BC and exactly half its length — the witness runs MN = (−3, 3) against BC = (−6, 6), lengths 3√2 ≈ 4.2426 against 6√2 ≈ 8.4853',
          ],
          answer: 3,
          explain: 'The midpoint theorem delivers BOTH properties together: $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$ — on the witness, $(−3,3)$ against $(−6,6) = 2 \\times (−3,3)$, so the directions agree and the lengths stand at $3\\sqrt{2} \\approx 4.2426$ vs $6\\sqrt{2} \\approx 8.4853$. Option (a) gets the parallelism but forgets the halving. Option (b) invents perpendicularity from nowhere. Option (c) is the classic half-truth: from a numeric accident on one diagram students infer the directions differ — but the cross product $\\vec{MN} \\times \\vec{BC} = 0$ exactly, always.',
        },
        {
          q: 'Through the midpoint $M$ of $AB$, a line is drawn parallel to side $BC$; it meets $AC$ at a point $X$. Then —',
          options: [
            'X depends on the triangle\u2019s shape and generally is not special',
            'X is exactly the midpoint of AC: the meeting parameter is t = 1/2 — the converse, forced by uniqueness of parallels',
            'X coincides with C',
            'X lies twice as far from A as N does',
          ],
          answer: 1,
          explain: 'The converse of the midpoint theorem: through a midpoint, the parallel to one side bisects the third. On the witness the forced line through $M(4,0)$ with $BC$’s direction meets $AC$ at parameter $s = \\frac{1}{2}$ EXACTLY — the point $(1,3)$, which is $N$. Option (a) is refuted by the computation: $8s = 4$ has the unique solution $s = \\frac{1}{2}$, no shape-dependence. Option (c) would need the parallel to pass through $C$ — it cannot, since it runs parallel to $BC$ through a point off that line. Option (d) scrambles the theorem and its converse. The engine of the proof is uniqueness of parallels: exactly one line through $M$ is parallel to $BC$, so its meeting point is not a choice.',
        },
        {
          q: 'The midsegment of a trapezium joins the legs\u2019 midpoints. Its length is —',
          options: [
            'the difference of the bases, b₁ − b₂',
            'the longer base, b₁',
            'the geometric mean of the bases, √(b₁ · b₂)',
            'half the shorter base',
            'half the SUM of the bases: m = ½(b₁ + b₂) — the average: EF = ½(12 + 6) = 9 on the pinned trapezium, with 6 < 9 < 12',
          ],
          answer: 4,
          explain: 'The trapezium midsegment law: $m = \\frac{1}{2}(b_1 + b_2)$ — the arithmetic average, witnessed at $EF = 9 = \\frac{1}{2}(12+6)$, running parallel to both bases and strictly between them: $6 < 9 < 12$. Option (a) computes $6$ — that is the short base here, not the midsegment. Option (b) collapses the trapezium into its own base. Option (c) gives $\\sqrt{72} \\approx 8.4853$ — close on THIS witness (a numerical coincidence engineered to trap calculators), but not the law, and exactly wrong on other trapeziums. Option (d) halves the wrong quantity. The formula is an average, proved by coordinates ($EF = \\frac{b+c-d}{2}$) and by extending the legs into similar triangles (ratios 4 : 7 and 4 : 3).',
        },
        {
          q: 'Joining the midpoints of the four sides of ANY quadrilateral, in order, produces —',
          options: [
            'a quadrilateral similar to the original',
            'a trapezium, always',
            'Varignon\u2019s parallelogram — sides half the diagonals, area exactly half the host: 26 inside 52 on the pinned quadrilateral',
            'a rectangle, always',
          ],
          answer: 2,
          explain: 'Varignon\u2019s theorem: the four side-midpoints of ANY quadrilateral form a parallelogram, by two applications of the midpoint theorem ($PQ = SR = \\frac{1}{2}AC$ from the $AC$ triangles, $QR = PS = \\frac{1}{2}BD$ from the $BD$ triangles). On the pinned quadrilateral the area audit gives $52$ outside, $26$ inside — the half-area law, exact. Option (a) invents similarity, which would need equal ANGLES — the host\u2019s angles generally change. Option (b) is falsified by the pinned witness itself: $\\vec{PQ} = (4,3)$ and $\\vec{QR} = (−4, 3.5)$ are not parallel. Option (d) needs perpendicular host diagonals — true only for the special subfamily. The theorem needs NO hypothesis on the quadrilateral: convex or not, special or not.',
        },
      ],
    },

/* -- APPEND TAIL (sections land above this line) -- */
  ],
}
