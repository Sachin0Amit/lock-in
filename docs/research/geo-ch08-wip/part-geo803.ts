import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — deep burnt-orange   */
/* family, hue-shifted to the construction chapter)                    */
/* ------------------------------------------------------------------ */
const c83 = {
  ink: '#7c2d12', // primary text — deep burnt ink
  mid: '#c2410c', // mid orange — circles, axes
  teal: '#0d9488', // captions, parallels, secondary structure
  amber: '#d97706', // construction circles, motion arrows, connectors
  orange: '#ea580c', // tangents, ticks, key values
  red: '#dc2626', // centres / right angles / contacts (alt)
  green: '#16a34a', // verdicts, joins, ladder rungs
  panel: '#ffedd5', // orange tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#fed7aa', // light separators (bar fills)
  faint: '#fdba74', // faint dots, grids
  white: '#ffffff',
  paper: '#fff7ed',
}
const f83 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo83 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo83Txt = (
  x: number, y: number, s: string,
  size = 13, color = c83.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f83}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo83Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c83.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo83Dot = (x: number, y: number, color = c83.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo83Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo83RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c83.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo83Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo83Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo83Circ = (cx: number, cy: number, r: number, color = c83.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** equal-length tick marks across a segment at (x, y), segment direction ang (deg) */
const geo83Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 4.5, gap = 5.5): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const vx = -uy, vy = ux
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo83Line(x + ux * o - vx * half, y + uy * o - vy * half, x + ux * o + vx * half, y + uy * o + vy * half, color, 2.2)
  }
  return s
}

const geo83Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g83num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

const D2R = Math.PI / 180

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the external-point problem plate                   */
/* ------------------------------------------------------------------ */
const geo83Plate = (aria: string): string => {
  const parts: string[] = []
  const u = 40, O: [number, number] = [240, 250], P: [number, number] = [440, 250]
  const A: [number, number] = [O[0] + 1.8 * u, O[1] - 2.4 * u], B: [number, number] = [O[0] + 1.8 * u, O[1] + 2.4 * u]
  parts.push(geo83Txt(320, 22, 'THE PROBLEM: TWO TANGENTS FROM AN EXTERNAL POINT', 13, c83.ink, 'middle', '700'))
  parts.push(geo83Poly([O, A, P, B], c83.panel, 0.5, c83.sep, 1.4))
  parts.push(geo83Circ(O[0], O[1], 3 * u, c83.mid, 3))
  parts.push(geo83Line(O[0], O[1], P[0], P[1], c83.ink, 2.6))
  parts.push(geo83Line(P[0], P[1], A[0], A[1], c83.orange, 3))
  parts.push(geo83Line(P[0], P[1], B[0], B[1], c83.orange, 3))
  parts.push(geo83Line(O[0], O[1], A[0], A[1], c83.mid, 2.2))
  parts.push(geo83Line(O[0], O[1], B[0], B[1], c83.mid, 2.2))
  parts.push(geo83RA(A[0], A[1], -0.6, 0.8, 0.8, 0.6, 13, c83.red))
  parts.push(geo83RA(B[0], B[1], -0.6, -0.8, 0.8, -0.6, 13, c83.red))
  parts.push(geo83Tick(276, 202, -53.13, c83.green, 1))
  parts.push(geo83Tick(276, 298, 53.13, c83.green, 1))
  parts.push(geo83Tick(376, 202, -143.13, c83.amber, 2))
  parts.push(geo83Tick(376, 298, 143.13, c83.amber, 2))
  parts.push(geo83Dot(O[0], O[1], c83.red, 4.5))
  parts.push(geo83Dot(P[0], P[1], c83.ink, 4.5))
  parts.push(geo83Dot(A[0], A[1], c83.amber, 4.5))
  parts.push(geo83Dot(B[0], B[1], c83.amber, 4.5))
  parts.push(geo83Txt(226, 254, 'O', 12.5, c83.red, 'end'))
  parts.push(geo83Txt(446, 272, 'P (5, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(312, 136, 'A (1.8, 2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(312, 366, 'B (1.8, −2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(250, 190, 'r = 3', 11.5, c83.amber, 'middle'))
  parts.push(geo83Txt(326, 266, 'd = OP = 5', 11.5, c83.teal, 'middle'))
  parts.push(geo83Txt(430, 180, 'PA = PB = ?', 12, c83.orange, 'middle'))
  parts.push(geo83Txt(320, 448, 'P sits 5 from the centre O of the r = 3 circle: exactly two tangents can touch', 12, c83.teal))
  return geo83Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — construction A: the circle on OP as diameter        */
/* ------------------------------------------------------------------ */
const geo83ConA = (aria: string): string => {
  const parts: string[] = []
  const u = 40, O: [number, number] = [230, 265], P: [number, number] = [430, 265]
  const M: [number, number] = [330, 265]
  const A: [number, number] = [O[0] + 1.8 * u, O[1] - 2.4 * u], B: [number, number] = [O[0] + 1.8 * u, O[1] + 2.4 * u]
  parts.push(geo83Txt(320, 22, 'CONSTRUCTION A: THE CIRCLE ON OP AS DIAMETER', 13, c83.ink, 'middle', '700'))
  parts.push(geo83Txt(320, 44, 'step 1: join OP · step 2: bisect OP at M (2.5, 0)', 11.5, c83.ink, 'middle', '600'))
  parts.push(geo83Txt(320, 60, 'step 3: draw the circle on OP as diameter (centre M, radius 2.5)', 11.5, c83.amber, 'middle', '600'))
  parts.push(geo83Txt(320, 76, 'step 4: its two cuts with the given circle ARE the contacts A, B', 11.5, c83.green, 'middle', '600'))
  parts.push(geo83Circ(O[0], O[1], 3 * u, c83.mid, 3))
  parts.push(geo83Circ(M[0], M[1], 2.5 * u, c83.amber, 2.4, '6 5'))
  parts.push(geo83Line(O[0], O[1], P[0], P[1], c83.ink, 2.6))
  parts.push(geo83Line(P[0], P[1], A[0], A[1], c83.orange, 2.8))
  parts.push(geo83Line(P[0], P[1], B[0], B[1], c83.orange, 2.8))
  parts.push(geo83Line(O[0], O[1], A[0], A[1], c83.mid, 2.2))
  parts.push(geo83Line(O[0], O[1], B[0], B[1], c83.mid, 2.2))
  parts.push(geo83RA(A[0], A[1], -0.6, 0.8, 0.8, 0.6, 12, c83.red))
  parts.push(geo83RA(B[0], B[1], -0.6, -0.8, 0.8, -0.6, 12, c83.red))
  parts.push(geo83Dot(O[0], O[1], c83.red, 4.5))
  parts.push(geo83Dot(M[0], M[1], c83.red, 3.5))
  parts.push(geo83Dot(P[0], P[1], c83.ink, 4.5))
  parts.push(geo83Dot(A[0], A[1], c83.green, 5))
  parts.push(geo83Dot(B[0], B[1], c83.green, 5))
  parts.push(geo83Txt(216, 269, 'O', 12.5, c83.red, 'end'))
  parts.push(geo83Txt(436, 287, 'P (5, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(330, 283, 'M', 12.5, c83.red, 'middle'))
  parts.push(geo83Txt(302, 151, 'A (1.8, 2.4)', 12, c83.green, 'middle'))
  parts.push(geo83Txt(302, 383, 'B (1.8, −2.4)', 12, c83.green, 'middle'))
  parts.push(geo83Txt(320, 440, 'Thales does the proving: ∠OAP = ∠OBP = 90° on the diameter circle', 12, c83.teal))
  return geo83Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the kite OAPB with its right angles                 */
/* ------------------------------------------------------------------ */
const geo83Kite = (aria: string): string => {
  const parts: string[] = []
  const u = 48, O: [number, number] = [150, 235], P: [number, number] = [390, 235]
  const A: [number, number] = [O[0] + 1.8 * u, O[1] - 2.4 * u], B: [number, number] = [O[0] + 1.8 * u, O[1] + 2.4 * u]
  parts.push(geo83Txt(320, 22, 'THE KITE OAPB: TWO RADII, TWO EQUAL TANGENTS', 13, c83.ink, 'middle', '700'))
  parts.push(geo83Circ(O[0], O[1], 3 * u, c83.faint, 1.6, '5 5'))
  parts.push(geo83Poly([O, A, P, B], c83.panel, 0.55, c83.sep, 1.4))
  parts.push(geo83Line(O[0], O[1], A[0], A[1], c83.mid, 2.6))
  parts.push(geo83Line(O[0], O[1], B[0], B[1], c83.mid, 2.6))
  parts.push(geo83Line(P[0], P[1], A[0], A[1], c83.orange, 3))
  parts.push(geo83Line(P[0], P[1], B[0], B[1], c83.orange, 3))
  parts.push(geo83Line(O[0], O[1], P[0], P[1], c83.ink, 2.8))
  parts.push(geo83Line(A[0], A[1], B[0], B[1], c83.teal, 2.2, '5 4'))
  parts.push(geo83RA(A[0], A[1], -0.6, 0.8, 0.8, 0.6, 12, c83.red))
  parts.push(geo83RA(B[0], B[1], -0.6, -0.8, 0.8, -0.6, 12, c83.red))
  parts.push(geo83Tick(193.2, 177.4, -53.13, c83.green, 1))
  parts.push(geo83Tick(193.2, 292.6, 53.13, c83.green, 1))
  parts.push(geo83Tick(313.2, 177.4, -143.13, c83.amber, 2))
  parts.push(geo83Tick(313.2, 292.6, 143.13, c83.amber, 2))
  parts.push(geo83Dot(O[0], O[1], c83.red, 4.5))
  parts.push(geo83Dot(P[0], P[1], c83.ink, 4.5))
  parts.push(geo83Dot(A[0], A[1], c83.amber, 4.5))
  parts.push(geo83Dot(B[0], B[1], c83.amber, 4.5))
  parts.push(geo83Txt(136, 239, 'O', 12.5, c83.red, 'end'))
  parts.push(geo83Txt(402, 255, 'P (5, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(236, 100, 'A (1.8, 2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(236, 372, 'B (1.8, −2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(150, 310, 'OA = OB = 3', 11.5, c83.green, 'middle'))
  parts.push(geo83Txt(390, 180, 'PA = PB = 4', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(274, 251, 'OP = 5', 11.5, c83.teal, 'middle'))
  parts.push(geo83Txt(244, 225, 'AB = 4.8', 11.5, c83.teal, 'start'))
  parts.push(geo83Txt(250, 108, '90°', 11.5, c83.red, 'start'))
  parts.push(geo83Txt(250, 368, '90°', 11.5, c83.red, 'start'))
  parts.push(geo83Txt(320, 446, 'the axis OP is the perpendicular bisector of the contact chord AB = 4.8', 12, c83.teal))
  return geo83Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — construction B: tangent at a point of the circle    */
/* ------------------------------------------------------------------ */
const geo83ConB = (aria: string): string => {
  const parts: string[] = []
  const u = 30, O: [number, number] = [320, 260]
  const T: [number, number] = [O[0] + 3 * u, O[1] - 4 * u]
  parts.push(geo83Txt(320, 22, 'CONSTRUCTION B: TANGENT AT A POINT OF THE CIRCLE (III.17)', 13, c83.ink, 'middle', '700'))
  parts.push(geo83Circ(O[0], O[1], 5 * u, c83.mid, 3))
  parts.push(geo83Line(320, 260 - 5 * u, 320, 260 + 5 * u, c83.faint, 1.2, '4 4'))
  parts.push(geo83Line(320 - 5 * u, 260, 320 + 5 * u, 260, c83.faint, 1.2, '4 4'))
  parts.push(geo83Line(T[0], T[1], T[0] - 120, T[1] - 90, c83.orange, 2.8))
  parts.push(geo83Line(T[0], T[1], T[0] + 120, T[1] + 90, c83.orange, 2.8))
  parts.push(geo83Line(O[0], O[1], T[0], T[1], c83.amber, 2.8))
  parts.push(geo83RA(T[0], T[1], -0.6, 0.8, -0.8, -0.6, 13, c83.red))
  parts.push(geo83Dot(O[0], O[1], c83.red, 4.5))
  parts.push(geo83Dot(T[0], T[1], c83.orange, 5))
  parts.push(geo83Txt(306, 264, 'O', 12.5, c83.red, 'end'))
  parts.push(geo83Txt(394, 158, 'T (3, 4)', 12, c83.ink, 'end'))
  parts.push(geo83Txt(366, 190, 'radius OT = 5', 11, c83.amber, 'end'))
  parts.push(geo83Txt(462, 102, 'tangent at T', 11.5, c83.orange, 'start'))
  parts.push(geo83Txt(497, 207, 'direction (−4, 3)', 11, c83.orange, 'start'))
  parts.push(geo83Txt(34, 150, 'dot = (3)(−4) + (4)(3) = 0', 11, c83.ink, 'start'))
  parts.push(geo83Txt(320, 436, 'dot product check: (3)(−4) + (4)(3) = −12 + 12 = 0 → OT ⊥ tangent', 11.5, c83.ink))
  parts.push(geo83Txt(320, 458, 'Euclid III.17: the tangent is the perpendicular to the radius at the contact', 11.5, c83.teal))
  return geo83Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the ray ladder: dividing AB = 10 in the ratio 3:2   */
/* ------------------------------------------------------------------ */
const geo83Ladder = (aria: string): string => {
  const parts: string[] = []
  const u = 50, A: [number, number] = [70, 350], B: [number, number] = [570, 350]
  const C: [number, number] = [A[0] + 6 * u, 350]
  const ray = (i: number): [number, number] => [A[0] + i * 30, A[1] - i * 51.96]
  const A3 = ray(3), A5 = ray(5)
  parts.push(geo83Txt(320, 22, 'DIVIDING AB = 10 IN THE RATIO 3 : 2 — THE RAY LADDER', 13, c83.ink, 'middle', '700'))
  for (let i = 1; i <= 5; i++) {
    const p = ray(i)
    parts.push(geo83Dot(p[0], p[1], c83.amber, 3))
    parts.push(geo83Txt(p[0] - 10, p[1] - 2, ['A₁', 'A₂', 'A₃', 'A₄', 'A₅'][i - 1], 11, c83.ink, 'end'))
  }
  parts.push(geo83Line(A[0], A[1], 235, 64.3, c83.mid, 2.4))
  parts.push(geo83Line(A[0], A[1], B[0], B[1], c83.ink, 3))
  parts.push(geo83Line(A5[0], A5[1], B[0], B[1], c83.green, 2.4))
  parts.push(geo83Line(A3[0], A3[1], C[0], C[1], c83.teal, 2.2, '6 4'))
  parts.push(geo83Dot(A3[0], A3[1], c83.teal, 4))
  parts.push(geo83Dot(A5[0], A5[1], c83.green, 4))
  parts.push(geo83Dot(A[0], A[1], c83.ink, 4.5))
  parts.push(geo83Dot(B[0], B[1], c83.ink, 4.5))
  parts.push(geo83Dot(C[0], C[1], c83.orange, 5))
  parts.push(geo83Txt(60, 56, 'five equal steps', 11, c83.amber, 'start'))
  parts.push(geo83Txt(60, 72, 'parallel through step 3', 11, c83.teal, 'start'))
  parts.push(geo83Txt(150, 110, 'AA₃ : A₃A₅ = 3 : 2', 11.5, c83.ink, 'middle'))
  parts.push(geo83Txt(220, 341, 'AC = 6', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(470, 341, 'CB = 4', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(70, 368, 'A (0, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(370, 368, 'C (6, 0)', 12, c83.orange, 'middle'))
  parts.push(geo83Txt(570, 368, 'B (10, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(320, 402, 'the parallel through step 3 lands at C: AC = 6, CB = 4 (BPT, Section 5)', 12, c83.teal))
  return geo83Svg(640, 420, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the k = 3/2 build on the 3-4-5                      */
/* ------------------------------------------------------------------ */
const geo83ScaleUp = (aria: string): string => {
  const parts: string[] = []
  const u = 45, A: [number, number] = [100, 330]
  const B: [number, number] = [A[0] + 3 * u, 330], C: [number, number] = [A[0], 330 - 4 * u]
  const Bp: [number, number] = [A[0] + 4.5 * u, 330], Cp: [number, number] = [A[0], 330 - 6 * u]
  const ray = (i: number): [number, number] => [A[0] + i * 21, A[1] - i * 36.37]
  const A2 = ray(2), A3 = ray(3)
  parts.push(geo83Txt(320, 22, 'SCALING THE 3–4–5 TRIANGLE BY k = 3/2 — THE LADDER RUNS PAST B', 13, c83.ink, 'middle', '700'))
  parts.push(geo83Poly([A, Bp, Cp], c83.panel2, 0.45, c83.sep, 1.4))
  parts.push(geo83Poly([A, B, C], c83.panel, 0.65, c83.sep, 1.4))
  parts.push(geo83Line(A[0], A[1], Bp[0], Bp[1], c83.ink, 2.8))
  parts.push(geo83Line(A[0], A[1], C[0], C[1], c83.ink, 2.6))
  parts.push(geo83Line(C[0], C[1], Cp[0], Cp[1], c83.ink, 1.8, '4 4'))
  parts.push(geo83Line(B[0], B[1], C[0], C[1], c83.ink, 2.6))
  parts.push(geo83Line(Bp[0], Bp[1], Cp[0], Cp[1], c83.teal, 2.4, '6 4'))
  parts.push(geo83Line(A[0], A[1], 172, 205, c83.mid, 2.2))
  parts.push(geo83Line(A2[0], A2[1], B[0], B[1], c83.green, 2.2))
  parts.push(geo83Line(A3[0], A3[1], Bp[0], Bp[1], c83.teal, 2.2, '6 4'))
  for (let i = 1; i <= 3; i++) {
    const p = ray(i)
    parts.push(geo83Dot(p[0], p[1], c83.amber, 3))
    parts.push(geo83Txt(p[0] - 10, p[1] - 2, ['A₁', 'A₂', 'A₃'][i - 1], 11, c83.ink, 'end'))
  }
  parts.push(geo83RA(A[0], A[1], 1, 0, 0, -1, 12, c83.red))
  parts.push(geo83Dot(A[0], A[1], c83.ink, 4.5))
  parts.push(geo83Dot(B[0], B[1], c83.ink, 4.5))
  parts.push(geo83Dot(C[0], C[1], c83.ink, 4.5))
  parts.push(geo83Dot(Bp[0], Bp[1], c83.green, 5))
  parts.push(geo83Dot(Cp[0], Cp[1], c83.green, 5))
  parts.push(geo83Txt(100, 348, 'A (0, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(235, 348, 'B (3, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(302.5, 348, 'B′', 12, c83.green, 'middle'))
  parts.push(geo83Txt(302.5, 364, '(4.5, 0)', 12, c83.green, 'middle'))
  parts.push(geo83Txt(92, 150, 'C (0, 4)', 12, c83.ink, 'end'))
  parts.push(geo83Txt(112, 64, 'C′ (0, 6)', 12, c83.green, 'start'))
  parts.push(geo83Txt(170, 322, '3', 11.5, c83.ink, 'middle'))
  parts.push(geo83Txt(268, 318, '4.5', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(108, 244, '4', 11.5, c83.ink, 'start'))
  parts.push(geo83Txt(108, 110, '6', 11.5, c83.orange, 'start'))
  parts.push(geo83Txt(246, 298, '5', 11.5, c83.ink, 'middle'))
  parts.push(geo83Txt(224, 178, '7.5', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(452, 58, 'k = 3/2 → 4.5, 6, 7.5', 11, c83.orange, 'start'))
  parts.push(geo83Txt(320, 388, 'B′ lands beyond B (k > 1): sides 4.5, 6, 7.5; area 13.5 = 6 × 9/4', 12, c83.teal))
  return geo83Svg(640, 400, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the k = 3/5 build (scale < 1, inside)               */
/* ------------------------------------------------------------------ */
const geo83ScaleDown = (aria: string): string => {
  const parts: string[] = []
  const u = 45, A: [number, number] = [100, 330]
  const B: [number, number] = [A[0] + 3 * u, 330], C: [number, number] = [A[0], 330 - 4 * u]
  const Bp: [number, number] = [A[0] + 1.8 * u, 330], Cp: [number, number] = [A[0], 330 - 2.4 * u]
  const ray = (i: number): [number, number] => [A[0] + i * 22.5, A[1] - i * 38.97]
  const A3 = ray(3), A5 = ray(5)
  parts.push(geo83Txt(320, 22, 'SCALING THE 3–4–5 TRIANGLE BY k = 3/5 — THE BUILD STAYS INSIDE', 13, c83.ink, 'middle', '700'))
  parts.push(geo83Poly([A, B, C], c83.panel, 0.7, c83.sep, 1.4))
  parts.push(geo83Poly([A, Bp, Cp], c83.panel2, 0.85, c83.sep, 1.4))
  parts.push(geo83Line(A[0], A[1], B[0], B[1], c83.ink, 2.8))
  parts.push(geo83Line(A[0], A[1], C[0], C[1], c83.ink, 2.6))
  parts.push(geo83Line(B[0], B[1], C[0], C[1], c83.ink, 2.6))
  parts.push(geo83Line(Bp[0], Bp[1], Cp[0], Cp[1], c83.teal, 2.4, '6 4'))
  parts.push(geo83Line(A[0], A[1], 220, 122, c83.mid, 2.2))
  parts.push(geo83Line(A5[0], A5[1], B[0], B[1], c83.green, 2.2))
  parts.push(geo83Line(A3[0], A3[1], Bp[0], Bp[1], c83.teal, 2.2, '6 4'))
  for (let i = 1; i <= 5; i++) {
    const p = ray(i)
    parts.push(geo83Dot(p[0], p[1], c83.amber, 3))
    parts.push(geo83Txt(p[0] - 10, p[1] - 2, ['A₁', 'A₂', 'A₃', 'A₄', 'A₅'][i - 1], 11, c83.ink, 'end'))
  }
  parts.push(geo83RA(A[0], A[1], 1, 0, 0, -1, 12, c83.red))
  parts.push(geo83Dot(A[0], A[1], c83.ink, 4.5))
  parts.push(geo83Dot(B[0], B[1], c83.ink, 4.5))
  parts.push(geo83Dot(C[0], C[1], c83.ink, 4.5))
  parts.push(geo83Dot(Bp[0], Bp[1], c83.green, 5))
  parts.push(geo83Dot(Cp[0], Cp[1], c83.green, 5))
  parts.push(geo83Txt(100, 348, 'A (0, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(235, 348, 'B (3, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(181, 364, 'B′ (1.8, 0)', 12, c83.green, 'middle'))
  parts.push(geo83Txt(92, 150, 'C (0, 4)', 12, c83.ink, 'end'))
  parts.push(geo83Txt(92, 220, 'C′ (0, 2.4)', 12, c83.green, 'end'))
  parts.push(geo83Txt(140.5, 320, '1.8', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(108, 282, '2.4', 11.5, c83.orange, 'start'))
  parts.push(geo83Txt(200, 262, '3.0', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(452, 58, 'k = 3/5 → 1.8, 2.4, 3.0', 11, c83.orange, 'start'))
  parts.push(geo83Txt(320, 388, 'k < 1 builds INSIDE: sides 1.8, 2.4, 3.0; area 2.16 = 6 × 9/25', 12, c83.teal))
  return geo83Svg(640, 400, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the tangent-angle census dial                       */
/* ------------------------------------------------------------------ */
const geo83Dial = (aria: string): string => {
  const parts: string[] = []
  const u = 44, O: [number, number] = [170, 240], P: [number, number] = [390, 240]
  const A: [number, number] = [O[0] + 1.8 * u, O[1] - 2.4 * u], B: [number, number] = [O[0] + 1.8 * u, O[1] + 2.4 * u]
  const half = 36.8698976 * D2R, comp = 53.1301024 * D2R
  parts.push(geo83Txt(320, 22, 'THE ANGLE CENSUS OF THE TANGENT PAIR', 13, c83.ink, 'middle', '700'))
  parts.push(geo83Circ(O[0], O[1], 3 * u, c83.mid, 3))
  parts.push(geo83Poly([O, A, P, B], c83.panel, 0.4, c83.sep, 1.4))
  parts.push(geo83Line(O[0], O[1], A[0], A[1], c83.mid, 2.4))
  parts.push(geo83Line(O[0], O[1], B[0], B[1], c83.mid, 2.4))
  parts.push(geo83Line(P[0], P[1], A[0], A[1], c83.orange, 2.6))
  parts.push(geo83Line(P[0], P[1], B[0], B[1], c83.orange, 2.6))
  parts.push(geo83Line(O[0], O[1], P[0], P[1], c83.ink, 2.6))
  parts.push(geo83Line(A[0], A[1], B[0], B[1], c83.teal, 2, '5 4'))
  parts.push(geo83Arc(P[0], P[1], 30, -2.4981, -Math.PI, c83.red, 2))
  parts.push(geo83Arc(P[0], P[1], 30, 2.4981, Math.PI, c83.red, 2))
  parts.push(geo83Arc(P[0], P[1], 66, -2.4981, -3.7854, c83.orange, 2.2))
  parts.push(geo83Arc(O[0], O[1], 70, -comp, comp, c83.teal, 2.2))
  parts.push(geo83Arc(O[0], O[1], 26, -comp, 0, c83.green, 2))
  parts.push(geo83Arc(O[0], O[1], 26, 0, comp, c83.green, 2))
  parts.push(geo83Line(168, 186, 204, 220, c83.faint, 1.2))
  parts.push(geo83Line(256, 268, 240, 265, c83.faint, 1.2))
  parts.push(geo83RA(A[0], A[1], -0.6, 0.8, 0.8, 0.6, 11, c83.red))
  parts.push(geo83RA(B[0], B[1], -0.6, -0.8, 0.8, -0.6, 11, c83.red))
  parts.push(geo83Dot(O[0], O[1], c83.red, 4.5))
  parts.push(geo83Dot(P[0], P[1], c83.ink, 4.5))
  parts.push(geo83Dot(A[0], A[1], c83.amber, 4.5))
  parts.push(geo83Dot(B[0], B[1], c83.amber, 4.5))
  parts.push(geo83Txt(156, 244, 'O', 12.5, c83.red, 'end'))
  parts.push(geo83Txt(402, 255, 'P (5, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(249, 108, 'A (1.8, 2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(249, 372, 'B (1.8, −2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(336, 214, '36.8698976°', 11, c83.red, 'end'))
  parts.push(geo83Txt(336, 266, '36.8698976°', 11, c83.red, 'end'))
  parts.push(geo83Txt(394, 170, '73.7397953°', 11, c83.orange, 'end'))
  parts.push(geo83Txt(262, 272, '106.2602047°', 11, c83.teal, 'start'))
  parts.push(geo83Txt(140, 180, '53.1301024°', 11, c83.green, 'middle'))
  parts.push(geo83Txt(268, 120, '90°', 11.5, c83.red, 'start'))
  parts.push(geo83Txt(268, 368, '90°', 11.5, c83.red, 'start'))
  parts.push(geo83Txt(320, 446, 'half-angle arcsin(3/5) = 36.8698976°; full 73.7397953° = 180° − 106.2602047°', 12, c83.teal))
  return geo83Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the diameter-circle step plate                  */
/* ------------------------------------------------------------------ */
const geo83SolPlate = (aria: string): string => {
  const parts: string[] = []
  const u = 34, O: [number, number] = [230, 250], P: [number, number] = [400, 250]
  const M: [number, number] = [315, 250]
  const A: [number, number] = [O[0] + 1.8 * u, O[1] - 2.4 * u], B: [number, number] = [O[0] + 1.8 * u, O[1] + 2.4 * u]
  parts.push(geo83Txt(320, 22, 'SOLUTION PLATE: THE DIAMETER-CIRCLE CUTS ARE THE CONTACTS', 13, c83.ink, 'middle', '700'))
  parts.push(geo83Circ(O[0], O[1], 3 * u, c83.mid, 3))
  parts.push(geo83Circ(M[0], M[1], 2.5 * u, c83.amber, 2.2, '6 5'))
  parts.push(geo83Line(O[0], O[1], P[0], P[1], c83.ink, 2.4))
  parts.push(geo83Line(P[0], P[1], A[0], A[1], c83.orange, 2.6))
  parts.push(geo83Line(P[0], P[1], B[0], B[1], c83.orange, 2.6))
  parts.push(geo83Line(O[0], O[1], A[0], A[1], c83.mid, 2.2))
  parts.push(geo83Line(O[0], O[1], B[0], B[1], c83.mid, 2.2))
  parts.push(geo83RA(A[0], A[1], -0.6, 0.8, 0.8, 0.6, 11, c83.red))
  parts.push(geo83RA(B[0], B[1], -0.6, -0.8, 0.8, -0.6, 11, c83.red))
  parts.push(geo83Tick(272.5, 250, 0, c83.amber, 1))
  parts.push(geo83Tick(357.5, 250, 0, c83.amber, 1))
  parts.push(geo83Dot(O[0], O[1], c83.red, 4.5))
  parts.push(geo83Dot(M[0], M[1], c83.red, 3.5))
  parts.push(geo83Dot(P[0], P[1], c83.ink, 4.5))
  parts.push(geo83Dot(A[0], A[1], c83.green, 4.5))
  parts.push(geo83Dot(B[0], B[1], c83.green, 4.5))
  parts.push(geo83Txt(216, 254, 'O', 12.5, c83.red, 'end'))
  parts.push(geo83Txt(410, 268, 'P (5, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(315, 284, 'M (2.5, 0)', 11.5, c83.red, 'middle'))
  parts.push(geo83Txt(291, 146, 'A (1.8, 2.4)', 12, c83.green, 'middle'))
  parts.push(geo83Txt(291, 352, 'B (1.8, −2.4)', 12, c83.green, 'middle'))
  parts.push(geo83Txt(236, 182, 'r = 2.5', 11, c83.amber, 'middle'))
  parts.push(geo83Txt(390, 150, 'given circle r = 3', 11, c83.mid, 'start'))
  parts.push(geo83Txt(320, 420, 'PA = PB = √(5² − 3²) = √(25 − 9) = 4 — the built-in length check', 12, c83.teal))
  return geo83Svg(640, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the ladder for the 3 : 2 division               */
/* ------------------------------------------------------------------ */
const geo83SolLadder = (aria: string): string => {
  const parts: string[] = []
  const u = 48, A: [number, number] = [80, 300], B: [number, number] = [560, 300]
  const C: [number, number] = [A[0] + 6 * u, 300]
  const ray = (i: number): [number, number] => [A[0] + i * 24, A[1] - i * 41.57]
  const A3 = ray(3), A5 = ray(5)
  parts.push(geo83Txt(320, 22, 'THE LADDER AT WORK: AB = 10 CUT IN THE RATIO 3 : 2', 13, c83.ink, 'middle', '700'))
  for (let i = 1; i <= 5; i++) {
    const p = ray(i)
    parts.push(geo83Dot(p[0], p[1], c83.amber, 3))
    parts.push(geo83Txt(p[0] - 10, p[1] - 2, ['A₁', 'A₂', 'A₃', 'A₄', 'A₅'][i - 1], 11, c83.ink, 'end'))
  }
  parts.push(geo83Line(A[0], A[1], 207.5, 79.2, c83.mid, 2.4))
  parts.push(geo83Line(A[0], A[1], B[0], B[1], c83.ink, 3))
  parts.push(geo83Line(A5[0], A5[1], B[0], B[1], c83.green, 2.4))
  parts.push(geo83Line(A3[0], A3[1], C[0], C[1], c83.teal, 2.2, '6 4'))
  parts.push(geo83Dot(A[0], A[1], c83.ink, 4.5))
  parts.push(geo83Dot(B[0], B[1], c83.ink, 4.5))
  parts.push(geo83Dot(C[0], C[1], c83.orange, 5))
  parts.push(geo83Txt(120, 100, 'AA₃ : A₃A₅ = 3 : 2', 11.5, c83.ink, 'middle'))
  parts.push(geo83Txt(240, 290, 'AC = 6, CB = 4', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(80, 318, 'A (0, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(368, 318, 'C (6, 0)', 12, c83.orange, 'middle'))
  parts.push(geo83Txt(560, 318, 'B (10, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(320, 346, 'BPT: AC/CB = AA3/A3A5 = 3/2, so AC = 3/5 × 10 = 6 and CB = 4', 12, c83.teal))
  return geo83Svg(640, 360, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — SSS verification of the k = 3/2 image           */
/* ------------------------------------------------------------------ */
const geo83SolScale = (aria: string): string => {
  const parts: string[] = []
  const u = 40
  const A1: [number, number] = [110, 300], B1: [number, number] = [230, 300], C1: [number, number] = [110, 160]
  const A2: [number, number] = [380, 310], B2: [number, number] = [560, 310], C2: [number, number] = [380, 70]
  parts.push(geo83Txt(320, 22, 'SSS VERIFICATION: THE 3–4–5 SCALED BY 3/2', 13, c83.ink, 'middle', '700'))
  parts.push(geo83Poly([A1, B1, C1], c83.panel, 0.65, c83.sep, 1.4))
  parts.push(geo83Poly([A2, B2, C2], c83.panel2, 0.65, c83.sep, 1.4))
  parts.push(geo83Line(A1[0], A1[1], B1[0], B1[1], c83.ink, 2.6))
  parts.push(geo83Line(A1[0], A1[1], C1[0], C1[1], c83.ink, 2.6))
  parts.push(geo83Line(B1[0], B1[1], C1[0], C1[1], c83.ink, 2.6))
  parts.push(geo83Line(A2[0], A2[1], B2[0], B2[1], c83.ink, 2.6))
  parts.push(geo83Line(A2[0], A2[1], C2[0], C2[1], c83.ink, 2.6))
  parts.push(geo83Line(B2[0], B2[1], C2[0], C2[1], c83.ink, 2.6))
  parts.push(geo83RA(A1[0], A1[1], 1, 0, 0, -1, 10, c83.red))
  parts.push(geo83RA(A2[0], A2[1], 1, 0, 0, -1, 10, c83.red))
  parts.push(geo83Line(300, 220, 350, 220, c83.amber, 2.2))
  parts.push(geo83Head(350, 220, 0, c83.amber, 9))
  parts.push(geo83Txt(325, 208, '× 3/2', 11.5, c83.amber, 'middle'))
  parts.push(geo83Txt(98, 316, 'A', 12.5, c83.ink, 'end'))
  parts.push(geo83Txt(238, 316, 'B', 12.5, c83.ink, 'start'))
  parts.push(geo83Txt(100, 148, 'C', 12.5, c83.ink, 'end'))
  parts.push(geo83Txt(170, 318, '3', 11.5, c83.ink, 'middle'))
  parts.push(geo83Txt(102, 232, '4', 11.5, c83.ink, 'middle'))
  parts.push(geo83Txt(196, 244, '5', 11.5, c83.ink, 'middle'))
  parts.push(geo83Txt(368, 66, 'C′', 12.5, c83.orange, 'end'))
  parts.push(geo83Txt(368, 328, 'A′', 12.5, c83.orange, 'middle'))
  parts.push(geo83Txt(568, 314, 'B′', 12.5, c83.orange, 'start'))
  parts.push(geo83Txt(470, 328, '4.5', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(372, 192, '6', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(496, 190, '7.5', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(320, 346, 'SSS: 4.5/3 = 6/4 = 7.5/5 = 1.5; area 6 → 13.5 (ratio (3/2)² = 9/4)', 12, c83.teal))
  return geo83Svg(640, 360, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — common tangents of two circles                  */
/* ------------------------------------------------------------------ */
const geo83SolTwo = (aria: string): string => {
  const parts: string[] = []
  const u = 28, O: [number, number] = [180, 190], C: [number, number] = [404, 190]
  parts.push(geo83Txt(320, 22, 'TWO CIRCLES, FOUR COMMON TANGENTS (d = 8, r = 3 AND r = 1)', 13, c83.ink, 'middle', '700'))
  parts.push(geo83Circ(O[0], O[1], 3 * u, c83.mid, 2.8))
  parts.push(geo83Circ(C[0], C[1], u, c83.teal, 2.8))
  parts.push(geo83Line(172.1, 101.2, 439.9, 170.4, c83.orange, 2.6))
  parts.push(geo83Line(172.1, 278.8, 439.9, 209.6, c83.orange, 2.6))
  parts.push(geo83Line(196, 102.3, 416, 227.2, c83.red, 2.2, '6 4'))
  parts.push(geo83Line(196, 277.7, 416, 152.8, c83.red, 2.2, '6 4'))
  parts.push(geo83Dot(O[0], O[1], c83.red, 4))
  parts.push(geo83Dot(C[0], C[1], c83.teal, 4))
  parts.push(geo83Txt(180, 212, 'O (0, 0)', 11.5, c83.ink, 'middle'))
  parts.push(geo83Txt(440, 180, 'C (8, 0)', 11.5, c83.ink, 'start'))
  parts.push(geo83Txt(446, 86, 'external √60 = 7.7459667', 11, c83.orange, 'start'))
  parts.push(geo83Txt(446, 104, 'internal √48 = 6.9282032', 11, c83.red, 'start'))
  parts.push(geo83Txt(320, 344, 'external pair: √(8² − 2²) = √60 = 7.7459667 — the kite engine at work twice', 12, c83.teal))
  parts.push(geo83Txt(320, 362, 'internal pair: √(8² − 4²) = √48 = 6.9282032 (dashed) — full census in the ch.7 lesson', 11.5, c83.teal))
  return geo83Svg(640, 380, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S5 — the kite census: diagonals, area, perimeter     */
/* ------------------------------------------------------------------ */
const geo83SolKite = (aria: string): string => {
  const parts: string[] = []
  const u = 44, O: [number, number] = [170, 240], P: [number, number] = [390, 240]
  const A: [number, number] = [O[0] + 1.8 * u, O[1] - 2.4 * u], B: [number, number] = [O[0] + 1.8 * u, O[1] + 2.4 * u]
  parts.push(geo83Txt(320, 22, 'THE KITE CENSUS: DIAGONALS, AREA, PERIMETER', 13, c83.ink, 'middle', '700'))
  parts.push(geo83Poly([O, A, P, B], c83.panel, 0.55, c83.sep, 1.4))
  parts.push(geo83Circ(O[0], O[1], 3 * u, c83.faint, 1.6, '5 5'))
  parts.push(geo83Line(O[0], O[1], A[0], A[1], c83.mid, 2.4))
  parts.push(geo83Line(O[0], O[1], B[0], B[1], c83.mid, 2.4))
  parts.push(geo83Line(P[0], P[1], A[0], A[1], c83.orange, 2.8))
  parts.push(geo83Line(P[0], P[1], B[0], B[1], c83.orange, 2.8))
  parts.push(geo83Line(O[0], O[1], P[0], P[1], c83.ink, 2.8))
  parts.push(geo83Line(A[0], A[1], B[0], B[1], c83.teal, 2.2, '5 4'))
  parts.push(geo83RA(A[0], A[1], -0.6, 0.8, 0.8, 0.6, 11, c83.red))
  parts.push(geo83RA(B[0], B[1], -0.6, -0.8, 0.8, -0.6, 11, c83.red))
  parts.push(geo83Tick(193.2, 177.4, -53.13, c83.green, 1))
  parts.push(geo83Tick(193.2, 292.6, 53.13, c83.green, 1))
  parts.push(geo83Tick(313.2, 177.4, -143.13, c83.amber, 2))
  parts.push(geo83Tick(313.2, 292.6, 143.13, c83.amber, 2))
  parts.push(geo83Dot(O[0], O[1], c83.red, 4.5))
  parts.push(geo83Dot(P[0], P[1], c83.ink, 4.5))
  parts.push(geo83Dot(A[0], A[1], c83.amber, 4.5))
  parts.push(geo83Dot(B[0], B[1], c83.amber, 4.5))
  parts.push(geo83Txt(156, 244, 'O', 12.5, c83.red, 'end'))
  parts.push(geo83Txt(402, 255, 'P (5, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(249, 112, 'A (1.8, 2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(249, 372, 'B (1.8, −2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(300, 256, 'OP = 5 (axis)', 11.5, c83.teal, 'middle'))
  parts.push(geo83Txt(256, 225, 'AB = 4.8', 11.5, c83.teal, 'start'))
  parts.push(geo83Txt(150, 310, 'OA = OB = 3', 11.5, c83.green, 'middle'))
  parts.push(geo83Txt(390, 180, 'PA = PB = 4', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(320, 424, 'area = ½ · d₁ · d₂ = ½ · 5 · 4.8 = 12 — the diagonal formula', 12, c83.teal))
  parts.push(geo83Txt(320, 444, 'also 2 × (½ · 3 · 4) = 12; perimeter 2(3 + 4) = 14', 12, c83.teal))
  return geo83Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo803: Lesson = {
  id: 'geo-tangents-and-similar-figures-by-construction',
  number: '8.3',
  title: 'Tangents and Similar Figures by Construction',
  concepts: [
    'tangent from an external point',
    'circle on a diameter (Thales)',
    'tangent length engine',
    'ratio division of a segment',
    'scale-factor construction',
    'Basic Proportionality Theorem justification',
  ],
  objectives: [
    'Construct the two tangents from an external point by the circle on $OP$ as diameter, and prove the contacts with Thales\u2019 angle-in-a-semicircle argument',
    'Construct the tangent at a point of the circle as the perpendicular to the radius there (Euclid III.17), verifying the right angle by a dot product',
    'Run the tangent-length engine $PT = \\sqrt{d^2 - r^2}$ and read the contact coordinates $x = r^2/d$, $y = \\pm r\\sqrt{d^2 - r^2}/d$ off the algebra',
    'Take the angle census of the finished tangent pair: half-angle $\\arcsin(r/d)$, full angle $180° - 2\\arccos(r/d)$, and the kite\u2019s symmetry',
    'Divide a segment in a given ratio $m : n$ by the ray ladder, justified by the Basic Proportionality Theorem',
    'Construct a similar triangle for any scale factor $k > 1$ or $k < 1$, verify it by SSS, and check areas by the square law $k^2$',
  ],
  prerequisites: [
    'geo-bisectors-perpendiculars-and-standard-triangles',
    'geo-tangents-and-the-alternate-segment-theorem',
    'geo-similar-figures-same-shape-at-any-scale',
    'geo-the-similarity-criteria-aa-sas-sss',
  ],
  sources: ['geo-ch08-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the tangent problem, restated as a construction problem     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The tangent problem, restated as a construction problem' },
    {
      kind: 'para',
      text: 'Lesson 8.2 left us holding one of the tangent family\u2019s deepest facts — the alternate segment theorem — and behind it the ground rule of everything tangent-shaped: a tangent touches its circle at exactly one point, and at that point of contact it is perpendicular to the radius. This lesson turns that ground rule into a tool kit. The question we now ask is the practical one the classical geometers asked: given the circle and the external point, how do you construct the tangents — with straightedge and compass, honestly, not by eye and not by luck? The question splits in two. When the external point $P$ is given and the contact points are not, we need Construction A (Section 2). When a contact is already given and the tangent through it is wanted, we need Construction B (Section 3). Both constructions rest on one right angle, and everything else is the triangle engine of the chapters before this one.',
    },
    {
      kind: 'para',
      text: 'Why must the contact see $OP$ at a right angle? The perpendicularity is not an accident of one picture; it is the definition of tangency doing its work. Suppose $PT$ is a tangent at $T$, with $P$ external and $O$ the centre. The radius $OT$ runs from the centre to the point of contact, and Lesson 8.2 proved that the radius meets its tangent at $90°$ — the tangent cannot lean in or out, because any tilt would carry it across the rim into a second intersection, and a tangent has only one. So $\\angle OTP = 90°$ is forced. Now turn that fact around and it becomes a locus statement: $T$ is a point from which the segment $OP$ is seen under a right angle. The Chapter 7 angle lessons know exactly which points manage that — Thales\u2019 theorem says the angle in a semicircle is a right angle, and its converse says only points on that semicircle\u2019s circle see the diameter at $90°$. Every contact point therefore lives on one specific circle: the circle with diameter $OP$. Finding the tangents from $P$ has become finding the cuts of two circles — and two circles we can certainly draw.',
    },
    {
      kind: 'para',
      text: 'Put numbers on the claim at once, because every number in this lesson is a checked number. Take the circle of radius $r = 3$ centred at $O = (0, 0)$ and the external point $P = (5, 0)$, so $d = OP = 5$. The diameter circle on $OP$ has centre $(2.5, 0)$ and radius $2.5$. Where do the two circles cut? Solving $x^2 + y^2 = 9$ together with $x^2 + y^2 = 5x$ gives $x = \\tfrac{9}{5} = 1.8$ and $y = \\pm\\tfrac{12}{5} = \\pm 2.4$: the contacts are $A = (1.8, 2.4)$ and $B = (1.8, -2.4)$. The tangent length comes from the engine $PT = \\sqrt{d^2 - r^2} = \\sqrt{25 - 9} = 4$ — the 3-4-5 triangle again, its hypotenuse $OP$, its legs the radius 3 and the tangent 4. And the distance check straight from the coordinates: $\\sqrt{(5 - 1.8)^2 + 2.4^2} = \\sqrt{10.24 + 5.76} = \\sqrt{16} = 4$ exactly, from either contact, so the kite $OAPB$ has $OA = OB = 3$ and $PA = PB = 4$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the external-point problem plate. Circle of radius 3 centred at O, external point P = (5, 0) with d = OP = 5. The two orange strokes are the tangents we must construct; the right-angle marks at the contacts A (1.8, 2.4) and B (1.8, −2.4) are the signature of tangency, and the kite OAPB is already shaded in.',
      svg: geo83Plate('Problem plate: a circle of radius 3 centred at O with external point P at distance 5; two orange tangent strokes touch the circle at contacts A (1.8, 2.4) and B (1.8, minus 2.4), each contact carrying a right-angle mark, and the kite OAPB shaded between them.'),
    },
    {
      kind: 'para',
      text: 'Walk the plate slowly, because it is the whole lesson in one drawing. The orange strokes are what we want; the red right-angle marks at their feet are what we know must be there; and the shaded kite $OAPB$ — two radii $OA$, $OB$ and two tangents $PA$, $PB$ — is the shape the finished construction always leaves behind. The two questions this lesson answers, in order: where are the contacts (Construction A finds them as the cuts of two circles; Construction B handles a contact that is already given), and how long are the tangents (the engine $\\sqrt{d^2 - r^2}$, with the kite\u2019s symmetry guaranteeing the two lengths agree). Then Sections 5 and 6 carry the same construction discipline onto the straight line: dividing a segment in a given ratio, and building a similar triangle to any scale factor — both justified by the Basic Proportionality Theorem, the engine you earned with the similarity criteria.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The objects of this lesson',
      text: 'A tangent from an external point is a line through $P$ (outside the circle) touching the circle at exactly one point, its point of contact. The circle on $OP$ as diameter — Thales\u2019 circle — is the circle whose diameter is the join from the centre $O$ to the external point $P$; by Thales\u2019 theorem, precisely its points see $OP$ at $90°$, which is exactly the tangency condition at a contact. The tangent-length engine is the formula $PT = \\sqrt{d^2 - r^2}$ for the length of the tangent from $P$ at distance $d$ from the centre of a circle of radius $r$ — Pythagoras read in the right triangle $OTP$. The ray ladder is the construction device of Sections 5 and 6: an auxiliary ray from one end of a segment carrying equal steps, on which parallels do the dividing.',
    },
    {
      kind: 'para',
      text: 'Here is the route in one breath. Section 2 scripts Construction A — bisect $OP$, draw the circle on it as diameter, take the cuts — and proves the cuts really are the contacts with the Thales argument and its converse. Section 3 scripts Construction B at a given contact, verifies it on the witness $T(3, 4)$ of the radius-5 circle, and installs the tangent-length engine as the built-in check of every construction in the lesson. Section 4 takes the angle census: the half-angle at $P$, the central angle at $O$, and the kite\u2019s symmetry, reusing the Chapter 7 engines honestly. Section 5 divides a segment in a given ratio $m : n$ by the ray ladder, justified line by line by the Basic Proportionality Theorem. Section 6 scales a whole triangle by any factor $k$, the $k > 1$ and $k < 1$ situations handled with their honest difference, and verifies the output by SSS and the area square law. Section 7 maps the examination registers and fixes the verify-your-own-output habit. Every printed number was recomputed by this lesson\u2019s verification engine before the prose was allowed to stand.',},

    /* -------------------------------------------------------------- */
    /* 2. construction A: the circle on OP as diameter                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Construction A: the circle on OP as diameter' },
    {
      kind: 'para',
      text: 'Here is the classic, and by the end of this section you will be able to run it with your eyes shut. The problem: circle with centre $O$, external point $P$, construct the tangents from $P$. The plan, in one sentence: the contacts are exactly the points that see $OP$ under a right angle (Section 1), and the set of all such points is the circle with diameter $OP$ — so draw that circle and take its cuts with the given circle. The practical way to draw a circle on $OP$ as diameter is the oldest move in the construction book: bisect $OP$ with the standard perpendicular-bisector construction from the bisectors lesson, which delivers the midpoint $M$; then draw the circle centred at $M$ with radius $MO = MP$. Two cuts with the given circle — there will be exactly two whenever $P$ is genuinely outside — and those cuts are the contacts. The joins from $P$ to the contacts are the tangents.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Join $O$ to $P$: the segment whose very ends set up the problem; its length $d = OP$ is the distance register of the whole construction.',
        'Bisect $OP$: construct the perpendicular bisector of $OP$ in the standard way (two arcs, two crossings, join), and let $M$ be the midpoint — so $OM = MP = d/2$.',
        'Draw the circle on $OP$ as diameter: centre $M$, radius $MO = d/2$. This is Thales\u2019 circle — the locus of points seeing $OP$ at $90°$.',
        'Mark the cuts: the two intersection points of the diameter circle with the GIVEN circle are the contacts $A$ and $B$. (They are honestly on the given circle by construction, and on the Thales circle by construction — the two facts are the whole proof.)',
        'Join $P$ to each contact: the two lines $PA$ and $PB$ are the tangents. The construction is finished; the check — tangent length $\\sqrt{d^2 - r^2}$ against the measured joins — belongs to Section 3\u2019s engine.',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — construction A step panel on the r = 3 circle with P = (5, 0). OP is joined and bisected at M (2.5, 0); the dashed amber circle on OP as diameter (centre M, radius 2.5) cuts the given circle at exactly the contacts A (1.8, 2.4) and B (1.8, −2.4), each marked green with its right angle.',
      svg: geo83ConA('Construction panel: given circle radius 3 centred at O, point P at 5; the join OP bisected at the midpoint M, the dashed circle on OP as diameter, and its two green cut points A and B on the given circle, which are the contacts of the two tangents drawn from P.'),
    },
    {
      kind: 'para',
      text: 'Why are the cuts really the contacts? Because the argument runs both ways, and the two directions slot together like a lock and key. Forward: if $T$ is a cut point, then $T$ lies on the Thales circle, so by Thales\u2019 theorem $\\angle OTP = 90°$; but $OT$ is a radius of the given circle (T is on it by assumption), and a line through the end of a radius perpendicular to it touches the circle at that point and nowhere else — Lesson 8.2\u2019s tangency criterion. So $PT$ is a tangent. Backward: if $PT$ is any tangent from $P$ whatsoever, touching at $T$, then tangency forces $\\angle OTP = 90°$ (the radius meets its tangent at right angles), so $T$ sees $OP$ at a right angle, so by the Thales converse $T$ lies on the circle with diameter $OP$ — that is, $T$ is one of the cut points. Every tangent lands on a cut; every cut yields a tangent. The set of tangents and the set of joins-to-cuts are one and the same set, and since two honest circles cut in exactly two points, there are exactly two tangents.',
    },
    {
      kind: 'derivation',
      title: 'The diameter-circle cuts are exactly the contacts (Thales, both directions)',
      statement: 'Claim: with $O$ the centre of the given circle of radius $r$ and $P$ an external point at distance $d > r$, the contact points of the tangents from $P$ are precisely the intersection points of the given circle with the circle on $OP$ as diameter. The proof is the forward reading (cut gives tangent) plus the backward reading (tangent gives cut), tied together by Thales\u2019 angle-in-a-semicircle theorem and its converse.',
      steps: [
        {
          label: 'Forward: take a cut point T',
          formula: 'T \\text{ on both circles} \\implies \\angle OTP = 90°',
          explanation: '$T$ lies on the given circle (so $OT = r$) and on the Thales circle (so $T$ sees the diameter $OP$ under a right angle, by Thales: the angle at the circumference standing on a diameter is $90°$). The right angle is at $T$ — between the radius $OT$ and the join $TP$.',
        },
        {
          label: 'Conclude the forward reading',
          formula: 'OT \\perp TP \\implies TP \\text{ tangent at } T',
          explanation: 'A line through a point of the circle perpendicular to the radius there meets the circle at that point only — Lesson 8.2\u2019s criterion, the III.16-17 ground. So $TP$ cannot cross the rim twice: it is a tangent. Every cut point delivers a genuine tangent.',
        },
        {
          label: 'Backward: take any tangent from P',
          formula: 'PT \\text{ tangent} \\implies OT \\perp TP \\implies \\angle OTP = 90°',
          explanation: 'Tangency forces the radius at the contact to be perpendicular to the tangent — the ground rule of Section 1. So the contact point $T$ of ANY tangent from $P$ sees $OP$ at a right angle.',
        },
        {
          label: 'Apply the Thales converse',
          formula: '\\angle OTP = 90° \\implies T \\text{ on the circle on } OP \\text{ as diameter}',
          explanation: 'The converse of Thales: the locus of points from which a given segment is seen at $90°$ is exactly the circle with that segment as diameter (minus its endpoints). So the contact lies on the Thales circle — and it lies on the given circle by being a contact. It is a cut point.',
        },
        {
          label: 'Count the contacts',
          formula: 'd - r < d/2 \\cdot 2 < d + r \\iff |r - d/2| < d/2 < r + d/2',
          explanation: 'Two circles meet in exactly two points when the distance between centres lies strictly between the difference and the sum of the radii: here $|r - d/2| < d/2$ holds whenever $d > r$ (the given circle is not swallowed), and $d/2 < r + d/2$ always. Two cuts, hence exactly two tangents — no more, no fewer.',
        },
      ],
      result: 'The cuts of the given circle with the circle on $OP$ as diameter are exactly the contacts of the tangents from $P$. Construction A is not a recipe that happens to work — it is the locus argument wearing compass-and-straightedge clothes.',
    },
    {
      kind: 'para',
      text: 'Run the numbers on the standing witness once more, now as a completed construction. Given circle $r = 3$ at $O = (0, 0)$; external point $P = (5, 0)$; so $M = (2.5, 0)$ and the Thales circle has radius $2.5$. Its cuts with $x^2 + y^2 = 9$: a point on both circles satisfies $x^2 + y^2 = 9$ and $x^2 + y^2 = 5x$ (the Thales circle\u2019s equation: centre $2.5$, radius $2.5$ gives $(x - 2.5)^2 + y^2 = 6.25$, which expands to $x^2 + y^2 = 5x$). Subtracting, $5x = 9$, so $x = \\tfrac{9}{5} = 1.8$, and then $y^2 = 9 - 3.24 = 5.76$, so $y = \\pm 2.4$. The contacts are $A = (1.8, 2.4)$ and $B = (1.8, -2.4)$, printed as fractions $(\\tfrac{9}{5}, \\pm\\tfrac{12}{5})$ when the ratio-reading matters. Both contacts lie on the vertical line $x = 1.8$: the contact chord is perpendicular to the axis $OP$, exactly as the kite\u2019s symmetry demands — and we will measure that chord in Section 4.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the kite OAPB of the finished construction: OA = OB = 3 (single green ticks, radii), PA = PB = 4 (double amber ticks, tangents), right angles at A and B, diagonals OP = 5 and the contact chord AB = 4.8, which OP perpendicularly bisects.',
      svg: geo83Kite('The kite formed by the centre O, the two contacts A and B on the circle of radius 3, and the external point P: two equal radii ticked once, two equal tangents ticked twice, right-angle marks at the contacts, the axis OP and the dashed contact chord AB crossing perpendicularly.'),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The two-tangent theorem (the kite\u2019s symmetry), with its hypotheses',
      text: 'If $PA$ and $PB$ are the two tangents from $P$ to a circle with centre $O$, touching at $A$ and $B$, then $PA = PB$; moreover the axis $OP$ bisects the angle between the tangents and perpendicularly bisects the contact chord $AB$. The proof is the kite\u2019s congruence: in triangles $\\triangle OAP$ and $\\triangle OBP$ we have $OA = OB$ (radii), $\\angle OAP = \\angle OBP = 90°$ (tangency), and $OP$ shared — right-hypotenuse-leg congruence — so $PA = PB$ and all corresponding parts match. Read the fine print: the theorem needs $P$ OUTSIDE the circle; a point on the circle owns exactly one tangent (Construction B), and a point inside owns none.',
    },
    {
      kind: 'para',
      text: 'A word on why the perpendicular bisector of $OP$ is there at all, since the naked instruction \u201cdraw the circle on $OP$ as diameter\u201d hides it. A compass alone cannot centre a circle at an unmarked midpoint; the bisector construction is the standard way to MANUFACTURE the midpoint $M$ honestly, two arc-crossings at a time. This is also the lesson\u2019s first echo of the bisectors-and-perpendiculars lesson that opened this chapter: the same perpendicular-bisector construction that recovered a hidden circle-centre in Lesson 8.1 here delivers the centre of the Thales circle. One construction, two chapters, two different circles served.',},

    /* -------------------------------------------------------------- */
    /* 3. construction B: the tangent at a point of the circle         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Construction B: the tangent at a point of the circle (III.17)' },
    {
      kind: 'para',
      text: 'Construction A answers the question \u201cwhere are the contacts?\u201d — but half the time the contact is not the mystery; it is GIVEN. A wheel touches its rail at a known point; a circle rolls onto a line at a marked spot; an examination paper says \u201cdraw the tangent to the circle at the point T\u201d. This is the older problem, solved by Euclid in Book III, Proposition 17, and its solution is one sentence: the tangent at a point of the circle is the perpendicular to the radius at that point. Draw the radius from the centre $O$ out to the contact $T$; construct the perpendicular to $OT$ at $T$ by the standard right-angle construction; the line so built touches the circle at $T$ and at $T$ only. The proof is the tangency criterion read forward: a line perpendicular to the radius at a point of the circle cannot cross the rim a second time, so it touches once — tangent.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — construction B on the witness circle r = 5: at the contact T (3, 4) the radius OT is drawn, and the orange tangent is the perpendicular to OT at T, with direction (−4, 3). The dot product (3)(−4) + (4)(3) = 0 certifies the right angle; the right-angle mark sits at T.',
      svg: geo83ConB('Witness circle of radius 5 centred at O with the marked contact T at coordinates (3, 4); the radius OT drawn amber, and the orange tangent line through T perpendicular to the radius, its direction minus 4 comma 3 annotated, with a right-angle mark at T.'),
    },
    {
      kind: 'para',
      text: 'The witness keeps the construction honest in coordinates. On the circle $r = 5$ centred at the origin, the point $T = (3, 4)$ is a genuine point of the circle: $\\sqrt{3^2 + 4^2} = 5$. The radius direction is the vector $(3, 4)$; a perpendicular direction is $(−4, 3)$ — rotate a quarter turn — and the dot product certifies it: $(3)(−4) + (4)(3) = −12 + 12 = 0$, exactly zero, no rounding. The tangent is the line through $T$ in direction $(−4, 3)$ (or $(4, −3)$ — the line does not care which way you walk). And it only touches: any other point of that line, $T + s \\cdot (−4, 3)$ with $s \\neq 0$, sits at squared distance $25 + 25s^2 > 25$ from $O$, strictly outside. One point on the circle, zero inside the disc — the definition of tangency, verified dot product in hand. This is the III.17 register of Section 1\u2019s ground, now with numbers.',
    },
    {
      kind: 'equation',
      latex: 'PT = \\sqrt{d^2 - r^2} \\tag{8.1}',
      note: 'the tangent-length engine: in the right triangle OTP (right angle at T, by tangency), the hypotenuse is d = OP and the legs are r = OT and the tangent PT — Pythagoras solved for PT',
    },
    {
      kind: 'para',
      text: 'Equation (8.1) is the built-in check of every construction in this lesson, and it deserves a slow reading because it packs three facts into one square root. First, it is Pythagoras in the contact triangle $OTP$: tangency gives the right angle at $T$, the radius gives the leg $r$, the distance to the centre gives the hypotenuse $d$, and the tangent length is the other leg. Second, it is a solvability flag: $\u221a(d^2 - r^2)$ is a real number exactly when $d \\ge r$, with equality $d = r$ giving the degenerate length 0 — the point ON the circle, one tangent of length zero — and $d < r$ giving no real length at all, matching the fact that an interior point owns no tangent. Third, it is a machine that runs both ways: given $r = 5$ and a measured tangent of 12, the source of the tangent sits at $d = \\sqrt{12^2 + 5^2} = 13$. Run the registers: $r = 3, d = 5$ gives 4 (the 3-4-5); $r = 6, d = 10$ gives 8 (the 6-8-10); $r = 9, d = 15$ gives 12 (the 9-12-15 — the 3-4-5 tripled). One engine, one family.',
    },
    {
      kind: 'formula',
      name: 'The tangent-length engine',
      latex: 'PT = \\sqrt{d^2 - r^2}',
      note: 'witnesses: (r, d) = (3, 5) → 4; (6, 10) → 8; (9, 15) → 12; (4, 5) → 3; (3, 6) → 3√3 ≈ 5.1961524',
    },
    {
      kind: 'formula',
      name: 'The contact-point coordinates',
      latex: 'x = \\frac{r^2}{d}, \\qquad y = \\pm \\frac{r\\sqrt{d^2 - r^2}}{d}',
      note: 'the algebra of construction A solved once: witness (r, d) = (3, 5) → x = 9/5 = 1.8, y = ±12/5 = ±2.4 — the foot of the contact chord sits at r²/d from O',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two constructions are not interchangeable',
      text: 'Construction B needs the contact ON the circle; construction A needs the point OFF it. The classic examination slip is running the perpendicular-to-the-radius script at a point $P$ that is merely NEAR the circle, or feeding an external point into construction B\u2019s wording \u201cat a point of the circle\u201d. Diagnose before you build: is the given point ON the circle (use B, one tangent) or OUTSIDE it (use A, two tangents)? Inside — stop: no tangent exists, and no construction will manufacture one.',
    },
    {
      kind: 'para',
      text: 'One more honest observation before the angle census. Construction B is hidden inside construction A: once the Thales circle has delivered the contact $A$, the tangent from $P$ could equally be finished by erecting the perpendicular to $OA$ at $A$ — the III.17 script — rather than joining $P$ to $A$. Both finishings draw the same line, because the kite\u2019s right angle at $A$ says the join $PA$ IS the perpendicular to the radius. The two constructions are one theory wearing two outfits: A manufactures the contact, B manufactures the direction, and tangency is the theorem that the two products coincide.',},

    /* -------------------------------------------------------------- */
    /* 4. the angle census of the tangent pair                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The angle census of the tangent pair' },
    {
      kind: 'para',
      text: 'Construction A hands us the contacts; the finished kite $OAPB$ hands us far more than two tangent strokes — it hands us a complete angle census, and the census is the cheapest verification tool this lesson owns. Start from the kite\u2019s symmetry. The two-tangent theorem proved $PA = PB$ and made the axis $OP$ the bisector of the angle between the tangents; so the full angle between the tangents at $P$ — call it $\\angle APB$ — splits into two equal halves, and each half lives in the right triangle $OTP$. There the geometry reads like a sentence: the angle at $P$ in triangle $OTP$ has opposite side $OT = r$ and hypotenuse $OP = d$, so its sine is $r/d$. The half-angle at $P$ is therefore $\\arcsin(r/d)$, the full angle between the tangents is twice that, and for the standing witness $r = 3$, $d = 5$ the half-angle is $\\arcsin(0.6) = 36.8698976°$, so the tangents open at a full $73.7397953°$ — a wide, confident V, and both halves certify each other.',
    },
    {
      kind: 'para',
      text: 'The census closes at the centre. The quadrilateral $OAPB$ carries four angles: $90°$ at $A$, $90°$ at $B$ (tangency, both certified by the construction), the full angle $73.7397953°$ at $P$, and the central angle $\\angle AOB$ at $O$. The angle book must balance to $360°$, so $\\angle AOB = 360° - 90° - 90° - 73.7397953° = 106.2602047°$ — and the same number falls out of the Chapter 7 engine directly: $\\angle AOB = 2\\arccos(r/d) = 2\\arccos(0.6) = 106.2602047°$. Two independent routes, one number: $180° - 106.2602047° = 73.7397953°$, the quadrilateral identity and the arcsin identity agreeing to the last printed digit. Inside the right triangle $OTP$ itself there is one more angle worth naming: the complement at $O$, $90° - 36.8698976° = 53.1301024°$ — the angle the axis $OP$ makes with the contact radius $OA$, read as $\\arccos(0.6)$ by the same cosine engine.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the angle census dial for the standing witness: the red half-angles of 36.8698976° at P open into the full 73.7397953° between the tangents, the teal central angle at O reads 106.2602047°, and the green complement at O is 53.1301024° — with 180° − 106.2602047° = 73.7397953°, the two engines agreeing in one drawing.',
      svg: geo83Dial('Angle census dial: the tangent pair on the radius 3 circle with the half-angle at P, the full angle between the tangents, the central angle between the contact radii, and the complement angle, each labelled with its degree measure.'),
    },
    {
      kind: 'formula',
      name: 'The half-angle of the tangent pair',
      latex: '\\tfrac{1}{2}\\angle APB = \\arcsin\\frac{r}{d}',
      note: 'witnesses: (r, d) = (3, 5): half-angle 36.8698976°, full 73.7397953°, central 106.2602047°; (5, 13): half 22.6198649°, full 45.2397299°, central 134.7602701°; the swap register (4, 5): half 53.1301024°, full 106.2602047°, central 73.7397953°',
    },
    {
      kind: 'para',
      text: 'Run the census on a fresh register to watch its shape change with distance. Take $r = 5$, $d = 13$ — the 5-12-13 triangle standing on its radius: the tangent length is $\\sqrt{169 - 25} = 12$, and the contact coordinates read off the Section 3 formula as $x = r^2/d = 25/13 = 1.9230769$ and $y = \\pm r\\sqrt{d^2 - r^2}/d = \\pm 60/13 = \\pm 4.6153846$. The half-angle at $P$ is $\\arcsin(5/13) = 22.6198649°$, so the full angle between the tangents is a slim $45.2397299°$, while the central angle swells to $134.7602701°$. The pattern is this lesson\u2019s distance law in one glance: push the external point away from the circle and the tangents pinch together at $P$ while the contact radii spread apart at $O$. Pull the point in close instead — the swap register $r = 4$, $d = 5$ mirrors the standing witness exactly, with half-angle $53.1301024°$, full angle $106.2602047°$, central angle $73.7397953°$: the same right triangle wearing the other leg as its radius.',
    },
    {
      kind: 'table',
      caption: 'The angle census of the tangent pair across the honest registers — the half-angle by arcsin, the full angle by the kite\u2019s symmetry, the central angle by the Chapter 7 cosine engine; every entry recomputed by this lesson\u2019s verification engine before printing.',
      head: ['register (r, d)', 'tangent length PT', 'half-angle at P', 'full angle APB', 'central angle AOB'],
      rows: [
        ['(3, 5) — the standing witness', '4', '36.8698976°', '73.7397953°', '106.2602047°'],
        ['(4, 5) — the swap register', '3', '53.1301024°', '106.2602047°', '73.7397953°'],
        ['(5, 13) — the 5-12-13 register', '12', '22.6198649°', '45.2397299°', '134.7602701°'],
        ['(3, 6) — the 30° design (d = 2r)', '$3\\sqrt{3} = 5.1961524$', '30°', '60°', '120°'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the census always closes at 180°',
      text: 'The identity full angle $= 180° -$ central angle is not a coincidence of one nice register — it is the angle book of the kite $OAPB$, which must balance to $360°$ and carries a forced $90°$ at each contact. Wherever the point $P$ sits and whatever the radius, the two right angles eat half the budget, so the angle at $P$ and the angle at $O$ must share the remaining $180°$ exactly. That is why the census of the $(5, 13)$ register reads full $45.2397299°$ against central $134.7602701°$ — they sum to $180°$ — and why the swap register exchanges the two angles when the legs of the right triangle trade roles. One line of bookkeeping, valid for every tangent pair you will ever draw.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — construct the tangents from P to the r = 3 circle at O with OP = 5, then certify the finished pair',
      steps: [
        'Split the data: the circle $x^2 + y^2 = 9$ has centre $O = (0, 0)$ and radius $r = 3$; the point $P = (5, 0)$ sits at $d = OP = 5 > r$, so two tangents are expected and the engine $\\sqrt{d^2 - r^2}$ will be a real number.',
        'Join $OP$ and bisect it: the perpendicular-bisector construction delivers the midpoint $M = (2.5, 0)$, and the circle on $OP$ as diameter has centre $M$ and radius $2.5$.',
        'Now, the diameter circle cuts the given circle where $x^2 + y^2 = 9$ meets $x^2 + y^2 = 5x$: subtracting gives $x = 9/5 = 1.8$, then $y^2 = 9 - 3.24 = 5.76$, so $y = \\pm 2.4$ — the contacts are $A = (1.8, 2.4)$ and $B = (1.8, -2.4)$.',
        'So, join $P$ to each contact: $PA$ and $PB$ are the tangents, and the right-angle marks at $A$ and $B$ certify the tangency — Thales puts $\\angle OAP$ and $\\angle OBP$ at $90°$ because both contacts sit on the diameter circle.',
        'Check, the built-in way: the tangent-length engine gives $\\sqrt{25 - 9} = 4$, and the coordinates agree — $\\sqrt{(5 - 1.8)^2 + 2.4^2} = \\sqrt{10.24 + 5.76} = \\sqrt{16} = 4$ from either contact, so $PA = PB = 4$.',
        'Hence, the angle census: half-angle $\\arcsin(3/5) = 36.8698976°$, full angle $73.7397953°$, central angle $106.2602047°$; the kite $OAPB$ closes with diagonals $OP = 5$ and $AB = 4.8$, area $12$, perimeter $14$.',
      ],
      figures: [
        {
          caption: 'Solution figure — the kite census of the finished pair: diagonals OP = 5 and the contact chord AB = 4.8 crossing at right angles, area ½ · 5 · 4.8 = 12 read two ways, perimeter 2(3 + 4) = 14.',
          svg: geo83SolKite('Kite census: the kite OAPB with its two diagonals, the right-angle marks at the contacts, and the diagonal-formula area and perimeter annotated.'),
        },
      ],
      answer: 'The tangents from $P$ touch at $A = (1.8, 2.4)$ and $B = (1.8, -2.4)$ with $PA = PB = 4$, full angle $73.7397953°$ — every number certified by the engine.',
    },

    /* -------------------------------------------------------------- */
    /* 5. division of a segment in a given ratio m : n                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Division of a segment in a given ratio m : n' },
    {
      kind: 'para',
      text: 'Tangents were circles talking to lines; the second half of this lesson is lines talking to lines. The task: cut a given segment $AB$ in a given ratio $m : n$ — say $3 : 2$ — with straightedge and compass, no measuring and no guessing. You cannot simply pace off three-fifths of a length with your eyes; what you CAN do honestly is manufacture a proportional copy of the situation and let a parallel do the cutting. The device is the ray ladder: an auxiliary ray out of $A$ at a comfortable acute angle to $AB$, carrying equal steps — five of them for the $3 : 2$ job — and one carefully placed parallel that transfers the ladder\u2019s ratio down onto the segment itself. The construction re-expresses, as our own formulation, the standard school register for this job (the NCERT 11.2 box in the constructions chapter), and its justification is a theorem you already own from the similarity chapter: the Basic Proportionality Theorem, which says a parallel to one side of a triangle cuts the other two sides proportionally.',
    },
    {
      kind: 'para',
      text: 'The ladder carries the ratio in its COUNT, not in its length: five equal steps, and the ratio $3 : 2$ is the split of five as three-then-two. This is why any convenient step length works — small steps if the paper is short, large steps if the ray has room — because the parallel through the right rung reads off the proportion, never the absolute size. The same ladder serves a second master, and the double duty is worth naming now: dividing $AB = 10$ in the ratio $3 : 2$ produces the cut at $C$ with $AC = 6$, and that is EXACTLY the image of $B$ under the scale factor $k = 3/5$ about $A$ — $10 \\cdot \\tfrac{3}{5} = 6$. Division is the $k < 1$ face of the scale machine of Section 6; the $k > 1$ face is the same ladder read past the end of the segment. One device, two readings, and the engine of this lesson verifies both.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Draw the auxiliary ray: from $A$, draw a ray $AX$ making a comfortable acute angle with $AB$ — the angle need not be any special size; comfort, not correctness, is the criterion.',
        'Mark five equal steps: with the compass set to one fixed opening, step off $A_1, A_2, A_3, A_4, A_5$ along $AX$ so that $AA_1 = A_1A_2 = \\dots = A_4A_5$ — five rungs for the $3 + 2$ split of the ratio $3 : 2$.',
        'Join the last rung to $B$: the segment $A_5B$ closes the ladder into the scaffolding triangle $ABA_5$.',
        'Raise the parallel through step 3: through $A_3$, construct the parallel to $A_5B$ by the standard parallel construction — it meets $AB$ at the cut point $C$.',
        'Read the division: the parallel hands over $AC : CB = AA_3 : A_3A_5 = 3 : 2$ by the Basic Proportionality Theorem — on the witness $AB = 10$ this is $AC = 6$, $CB = 4$, and the check $6 + 4 = 10$ closes the job.',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the ray ladder dividing AB = 10 in the ratio 3 : 2: five equal steps on the auxiliary ray from A, the join from step 5 to B, and the parallel through step 3 landing at C (6, 0) — AC = 6, CB = 4, with the rung ratio AA₃ : A₃A₅ = 3 : 2 printed on the ray.',
      svg: geo83Ladder('Ray ladder diagram: the segment AB from (0, 0) to (10, 0), the auxiliary ray from A carrying five equal labelled steps, the join of the fifth step to B, and the dashed parallel through the third step meeting AB at C (6, 0).'),
    },
    {
      kind: 'derivation',
      title: 'Why the ladder divides in the asked ratio (the Basic Proportionality Theorem justification)',
      statement: 'Claim: the ray-ladder construction divides $AB$ in the ratio $m : n$ — for the script above, $3 : 2$. The proof is one application of the Basic Proportionality Theorem (BPT) inside the scaffolding triangle $ABA_5$, plus the observation that the ladder\u2019s own ratio $AA_3 : A_3A_5$ is built into the equal steps.',
      steps: [
        {
          label: 'Read the ladder as a split of the ray',
          formula: 'AA_3 : A_3A_5 = 3 : 2',
          explanation: 'The five rungs are equally spaced, so $AA_3$ spans three steps and $A_3A_5$ spans the remaining two: the ray $AX$ is divided at $A_3$ in exactly the asked ratio $3 : 2$, regardless of the step length chosen.',
        },
        {
          label: 'The parallel creates a proportional copy',
          formula: 'A_3C \\parallel A_5B \\text{ in } \\triangle ABA_5',
          explanation: 'The segment $A_5B$ and the constructed segment $A_3C$ are parallel by construction, both lying inside the triangle $ABA_5$ with $A_3$ on side $AA_5$ and $C$ on side $AB$. This is precisely the BPT\u2019s setting.',
        },
        {
          label: 'Apply the Basic Proportionality Theorem',
          formula: 'AC : CB = AA_3 : A_3A_5',
          explanation: 'The BPT states: a line parallel to one side of a triangle, intersecting the other two sides, cuts them proportionally. Here the parallel $A_3C$ to the side $A_5B$ cuts $AB$ at $C$ and $AA_5$ at $A_3$, so the cut on the base matches the cut on the ray.',
        },
        {
          label: 'Transfer the ratio',
          formula: 'AC : CB = 3 : 2',
          explanation: 'Chaining the two readings: $AC : CB = AA_3 : A_3A_5 = 3 : 2$. The ladder\u2019s count has been transferred onto the segment honestly — no measurement was made anywhere in the construction.',
        },
        {
          label: 'Verify on the witness segment',
          formula: 'AB = 10 \\implies AC = \\tfrac{3}{5} \\cdot 10 = 6, \\quad CB = 4',
          explanation: 'With $AB = 10$, the ratio $3 : 2$ splits the segment as $6$ and $4$; the coordinate picture (the parallel through step 3 meets the axis at $C = (6, 0)$) confirms it, and the engine of this lesson recomputes the same landing point exactly.',
        },
      ],
      result: 'The ray ladder with $m + n$ equal steps, closed by the parallel through step $m$, divides $AB$ in the ratio $m : n$ — justified line by line by the Basic Proportionality Theorem. The construction is the theorem, drawn.',
    },
    {
      kind: 'formula',
      name: 'The division machine (the ladder\u2019s output)',
      latex: 'AC = \\frac{m}{m+n} \\cdot AB',
      note: 'witnesses: AB = 10 in 3 : 2 gives AC = 6, CB = 4; AB = 12 in 2 : 3 gives AC = 4.8, CB = 7.2; AB = 9 in 1 : 2 gives AC = 3, CB = 6 — every output recomputed by the engine before printing',
    },
    {
      kind: 'para',
      text: 'A note on the honest double reading, because the examination loves to ask it sideways. The SAME construction, viewed as a scale build, divides nothing: it maps $B$ to $C$ under the scale factor $k = \\tfrac{3}{5}$ about $A$. On the witness coordinates, $B = (10, 0)$ lands at $C = (6, 0)$ — the image, exactly as the engine computes it. So when Section 6 asks for a similar triangle at scale $k = 3/5$, the base work is ALREADY done by this section\u2019s ladder; the only new move is carrying the apex $C$ of the triangle up the parallels. Conversely, when an exam asks for a $3 : 2$ division, the $k < 1$ register of the scale build is a legal route to the same cut. The ladder does not know which question you are answering; it only knows how to move a ratio from a ray onto a line.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — divide a segment AB = 10 in the ratio 3 : 2, and justify the cut with the Basic Proportionality Theorem',
      steps: [
        'Split the data: $AB = 10$ given as a segment; the asked ratio is $3 : 2$, and $3 + 2 = 5$ steps will dress the ladder.',
        'Draw the ray $AX$ from $A$ at about $60°$ to $AB$, and step off five equal rungs $A_1$ through $A_5$ with one fixed compass opening.',
        'Join $A_5$ to $B$, then raise the parallel to $A_5B$ through $A_3$; let it meet $AB$ at $C$.',
        'Check, by the theorem: in $\\triangle ABA_5$ the parallel gives $AC : CB = AA_3 : A_3A_5 = 3 : 2$ — the Basic Proportionality Theorem doing the justifying.',
        'Now, read the lengths: $AC = \\tfrac{3}{5} \\cdot 10 = 6$ and $CB = 10 - 6 = 4$, and the coordinate landing $C = (6, 0)$ agrees rung for rung with the engine.',
        'Hence, the double reading: $C$ is simultaneously the $3 : 2$ division point AND the image of $B$ under scale $k = 3/5$ about $A$ — one machine, two honest outputs.',
      ],
      figures: [
        {
          caption: 'Solution figure — the ray ladder for the 3 : 2 division of AB = 10: five equal steps on the ray from A, the join A₅B, and the dashed parallel through A₃ landing at C (6, 0) with AC = 6, CB = 4.',
          svg: geo83SolLadder('Solution ladder: the segment AB of length 10, the auxiliary ray with five equal steps, the join from the fifth step to B, and the parallel through the third step cutting AB at C with the lengths 6 and 4 annotated.'),
        },
      ],
      answer: 'The cut lands at $C$ with $AC = 6$ and $CB = 4$ — the ratio $3 : 2$, delivered by the Basic Proportionality Theorem.',
    },

    /* -------------------------------------------------------------- */
    /* 6. constructing a similar triangle for any scale factor k        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Constructing a similar triangle for any scale factor k' },
    {
      kind: 'para',
      text: 'Now the ladder scales a whole triangle. The plan has two halves, and the order matters: scale the BASE first with the ray ladder (the base is a segment, and Section 5 just taught the machine that maps a segment to any multiple of itself), then carry the apex up by parallels. Take the witness triangle — the $3$-$4$-$5$ right triangle with $A = (0, 0)$, $B = (3, 0)$, $C = (0, 4)$, area $6$ — and build the image at scale $k = 3/2$. Since $k > 1$, the ladder lands BEYOND the base end: mark the ray from $A$ with equal steps, join step $2$ to $B$, and raise the parallel through step $3$ — it meets the extension of $AB$ past $B$ at $B\\prime = (4.5, 0)$, exactly the engine\u2019s landing point, with $4.5 > 3$ telling you the build grew. The apex then rides the parallel to $BC$ through $B\\prime$, which crosses the extension of $AC$ at $C\\prime = (0, 6)$: the parallels carry the apex honestly, because the same proportionality that moved the base moves the height.',
    },
    {
      kind: 'para',
      text: 'Read the output the way an examiner will. The image triangle $AB\\prime C\\prime$ has sides $4.5$, $6$, $7.5$ — each base side grown by the factor $1.5$ — and the SSS check confirms similarity at a glance: $4.5/3 = 6/4 = 7.5/5 = 1.5$, three ratios, one number. The right angle is preserved automatically ($4.5^2 + 6^2 = 20.25 + 36 = 56.25 = 7.5^2$), and the area obeys the square law: $\\tfrac{1}{2} \\cdot 4.5 \\cdot 6 = 13.5 = 6 \\times \\tfrac{9}{4}$, the base area $6$ multiplied by $k^2 = (3/2)^2 = 9/4$. The square law is the built-in lie detector of scale work: if anyone\u2019s claimed image area does not equal the base area times $k^2$, the build is wrong — no exceptions, no rounding escapes.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — scaling the 3-4-5 triangle by k = 3/2: the ladder runs past B (three steps against two), the parallel through step 3 delivers B′ (4.5, 0) and the apex parallel delivers C′ (0, 6); sides 4.5, 6, 7.5 with SSS ratios 1.5, right angle preserved, and area 13.5 = 6 × 9/4.',
      svg: geo83ScaleUp('Scale-up construction: the 3-4-5 right triangle at A with the base ladder running past B, the parallel through the third ladder step landing at B prime on the extended base, the image triangle shaded with sides 4.5, 6 and 7.5 labelled.'),
    },
    {
      kind: 'para',
      text: 'The $k < 1$ situation has its own honest geometry: the build stays INSIDE the base triangle. Take $k = 3/5$ on the same witness. The ladder now carries five steps with the join running from step $5$ back to $B$, and the parallel through step $3$ meets $AB$ itself — not its extension — at $B\\prime = (1.8, 0)$, between $A$ and $B$ as the engine confirms with $1.8 < 3$. The apex parallel through $B\\prime$ meets $AC$ at $C\\prime = (0, 2.4)$, inside the segment. The image triangle $AB\\prime C\\prime$ has sides $1.8$, $2.4$, $3.0$ — the base sides shrunk by the factor $0.6$ — with the SSS check reading $1.8/3 = 2.4/4 = 3.0/5 = 0.6$, the right angle preserved ($1.8^2 + 2.4^2 = 3.24 + 5.76 = 9 = 3^2$), and the area at $\\tfrac{1}{2} \\cdot 1.8 \\cdot 2.4 = 2.16 = 6 \\times \\tfrac{9}{25}$, the square law running below one: $k^2 = (3/5)^2 = 9/25$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — scaling the 3-4-5 triangle by k = 3/5: the build stays inside; the five-step ladder with the join A₅B and the parallel through step 3 delivers B′ (1.8, 0) and C′ (0, 2.4); sides 1.8, 2.4, 3.0 with SSS ratios 0.6, right angle preserved, and area 2.16 = 6 × 9/25.',
      svg: geo83ScaleDown('Scale-down construction: the 3-4-5 right triangle shaded around the smaller image triangle, the five-step ladder from A, the parallel through the third step landing at B prime inside the base, and the image sides 1.8, 2.4 and 3.0 labelled.'),
    },
    {
      kind: 'formula',
      name: 'The area square law',
      latex: '[AB\\prime C\\prime] = k^2 \\cdot [ABC]',
      note: 'witnesses: k = 3/2 on the 3-4-5: area 6 → 13.5 with k² = 9/4; k = 3/5: area 6 → 2.16 with k² = 9/25; k = 5/4: area 6 → 9.375 with k² = 25/16 — the square law is the built-in check of every scale build',
    },
    {
      kind: 'table',
      caption: 'The two-scale register on the 3-4-5 witness — the honesty of where the ladder lands is the whole difference between the k > 1 and k < 1 situations.',
      head: ['scale factor k', 'where the ladder lands', 'sides of the image', 'square law k²', 'area of the image'],
      rows: [
        ['k = 3/2 (scale > 1)', 'beyond B, on the extension of AB', '4.5, 6, 7.5', '$k^2 = 9/4$', '13.5'],
        ['k = 3/5 (scale < 1)', 'inside AB, between A and B', '1.8, 2.4, 3.0', '$k^2 = 9/25$', '2.16'],
      ],
    },
    {
      kind: 'para',
      text: 'Two more quick registers to make the machine feel routine, both recomputed by the engine. At $k = 5/4$ the image sides are $3.75$, $5$, $6.25$ (SSS ratios $1.25$; $3.75^2 + 5^2 = 39.0625 = 6.25^2$, the right angle surviving again) and the area is $9.375 = 6 \\times 25/16$. At $k = 2/3$ the build shrinks inside: sides $2$, $8/3$, $10/3$ with ratios $2/3$, and the area is $8/3 = 6 \\times 4/9$. And the verification habit that closes every job, the one this lesson has been rehearsing since Construction A: after ANY scale build, run the three SSS ratios, check the preserved angle if the triangle has a signature one, and price the area against $k^2$. Three checks, ten seconds, and the examiner\u2019s margin stays clean.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — build the image of the 3-4-5 triangle at scale k = 3/2, and verify it by SSS and the area square law',
      steps: [
        'Split the data: the witness triangle has $A = (0, 0)$, $B = (3, 0)$, $C = (0, 4)$, area $6$; the asked scale is $k = 3/2 > 1$, so the ladder will land beyond $B$.',
        'Run the ladder on the base: mark equal steps on the ray from $A$, join step $2$ to $B$, and raise the parallel through step $3$ — it meets the extension of $AB$ at $B\\prime = (4.5, 0)$, the engine\u2019s exact landing with $4.5 > 3$.',
        'Carry the apex: through $B\\prime$ draw the parallel to $BC$; it meets the extension of $AC$ at $C\\prime = (0, 6)$ — the height scaled by the same factor, honestly.',
        'Check, by SSS: the image sides are $4.5$, $6$, $7.5$ and $4.5/3 = 6/4 = 7.5/5 = 1.5$ — three ratios, one number, similarity certified.',
        'Now, the angle book: $4.5^2 + 6^2 = 56.25 = 7.5^2$, so the right angle at $A$ survived the scaling — the image is the same shape at a different size.',
        'Hence, the square law: area $= \\tfrac{1}{2} \\cdot 4.5 \\cdot 6 = 13.5 = 6 \\times \\tfrac{9}{4}$, and the price $13.5$ matches the base area $6$ times $k^2 = (3/2)^2 = 9/4$ exactly.',
      ],
      figures: [
        {
          caption: 'Solution figure — SSS verification of the k = 3/2 image: the base triangle A B C with the ladder × 3/2 annotated, the image A′ B′ C′ beyond it, and the ratios 4.5/3 = 6/4 = 7.5/5 = 1.5 printed with the area step 6 → 13.5.',
          svg: geo83SolScale('Solution scale plate: the base 3-4-5 triangle with A, B, C labelled, the multiplication arrow marked times 3 over 2, and the image triangle with its scaled sides 4.5, 6 and 7.5 annotated.'),
        },
      ],
      answer: 'The image triangle has vertices $A$, $B\\prime = (4.5, 0)$, $C\\prime = (0, 6)$, sides $4.5$, $6$, $7.5$ (SSS ratio $1.5$) and area $13.5 = 6 \\times 9/4$ — verified three ways.',
    },

    /* -------------------------------------------------------------- */
    /* 7. exam corner + the verify habit                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: the construction registers and the verify habit' },
    {
      kind: 'para',
      text: 'The examination papers of this level draw from a small, honest set of construction registers, and this lesson now owns all of them. The two-tangents register: construct the tangents from an external point to the circle, usually with $d$ and $r$ chosen so the engine lands on a clean triple — the $3$-$4$-$5$ pair with $r = 3$, $d = 5$ giving $PT = \\sqrt{25 - 9} = 4$ is the classic. The division register: cut a segment in a given ratio by the ladder and justify with the Basic Proportionality Theorem. The scale register: build a similar triangle at $k > 1$ or $k < 1$ and verify by SSS. The point-on-circle register: the tangent at a given contact by the perpendicular to the radius. Each register is three marks of disciplined script plus one mark of verification — and the verification mark is where most candidates bleed, which is why the habit below is worth more than any single construction.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'What the paper actually asks, mark by mark',
      text: 'A representative examination line-up, with the verification habit priced in. (1) Construct the tangents from $P$ to the circle with $r = 3$, $d = 5$, and measure to check $PT = 4$ — the measuring step is marked, so do it: the engine says $\\sqrt{25 - 9} = 4$ and the compass setting must agree. (2) Divide a $10$ cm segment in the ratio $3 : 2$ and state the theorem used — write the words Basic Proportionality Theorem, not just the picture: $AC = 6$, $CB = 4$ follows from $AA_3 : A_3A_5 = 3 : 2$. (3) Build the similar triangle at $k = 3/2$ and at $k = 3/5$, naming where the ladder lands — beyond the base end for $k > 1$, inside for $k < 1$ — and verify by SSS ratios plus the area square law ($13.5$ and $2.16$ against the base area $6$). (4) The two-circle question is a Chapter 7 citizen: for centres $8$ apart with radii $3$ and $1$, the external common tangents run $\\sqrt{64 - 4} = 7.7459667$ and the internal pair $\\sqrt{64 - 16} = 6.9282032$ — this lesson\u2019s kite engine at work twice, with the full census belonging honestly to the Chapter 7 lesson on tangents.',
    },
    {
      kind: 'para',
      text: 'The verify-your-own-output habit, stated once and meant forever. Every construction in this lesson finishes with a measurement it already knows the answer to, and the gap between the constructed length and the computed length is the honesty gap: zero when the compass work is clean, visible when it is not. For tangents, measure the join and compare against $\\sqrt{d^2 - r^2}$; for divisions, compare the two pieces against the asked ratio; for scale builds, run the three SSS ratios and price the area against $k^2$. A construction that cannot be checked is a drawing; a construction that survives its check is a theorem with a picture attached. Examiners mark the check; geometry lives on the check.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The two-thousand-year-old receipts',
      text: 'Euclid\u2019s Elements, Book III, carries the ground this lesson walks on: Proposition 16 shows the tangent touches at exactly one point, Proposition 17 constructs the tangent at a given point of the circle — the perpendicular to the radius, our Construction B verbatim — and the angle-in-a-semicircle theorem that powers Construction A\u2019s diameter circle is the Thales result the Greek tradition attributed to the philosopher who allegedly sacrificed an ox in gratitude for proving it. The ray ladder and the Basic Proportionality Theorem descend from Book VI\u2019s theory of proportion — the same theorem school books name after Thales\u2019 intercept tradition. The notation is modern; the moves are twenty-three centuries old, and every one of them still passes its check.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Tangent from an external point', def: 'A line through a point $P$ outside the circle that touches the circle at exactly one point; a genuinely external point owns exactly two of them, constructed by Construction A.' },
        { term: 'Point of contact (the contact)', def: 'The single point where a tangent meets its circle; the radius through the contact is perpendicular to the tangent there — the ground rule both constructions exploit.' },
        { term: 'The diameter circle on OP', def: 'The circle drawn with the segment from the centre $O$ to the external point $P$ as its diameter; its cuts with the given circle are precisely the contact points, because its points see $OP$ at $90°$.' },
        { term: 'Thales\u2019 theorem (angle in a semicircle)', def: 'The angle at the circumference standing on a diameter is a right angle — and its converse says only such points see the diameter at $90°$; together they make the diameter circle the locus of contacts.' },
        { term: 'Tangent-length engine', def: 'The formula $PT = \\sqrt{d^2 - r^2}$ for the tangent length from a point at distance $d$ from the centre of a radius-$r$ circle; Pythagoras read in the contact triangle, and the built-in check of every construction.' },
        { term: 'Contact chord', def: 'The segment joining the two contact points of the tangent pair; for the standing witness it measures $4.8$, is perpendicular to the axis $OP$, and is bisected by it at distance $r^2/d$ from $O$.' },
        { term: 'The ray ladder', def: 'The auxiliary ray from one end of a segment carrying equal compass steps, on which parallels transfer a ratio onto the segment — the device behind both ratio division and scale construction.' },
        { term: 'Basic Proportionality Theorem', def: 'The theorem that a line parallel to one side of a triangle cuts the other two sides proportionally; the justification certificate of the ladder\u2019s division, named in the exam script as BPT.' },
        { term: 'Scale factor (k)', def: 'The number by which a construction multiplies every length of a figure; $k > 1$ builds beyond the base end on the extended ladder, $k < 1$ builds inside, and SSS ratios of $k$ certify the image.' },
        { term: 'Area square law', def: 'The law that a scale-$k$ image carries area $k^2$ times the base area — $13.5$ and $2.16$ against $6$ in this lesson\u2019s registers — the built-in lie detector of every scale build.' },
      ],
    },

    {
      kind: 'quiz',
      title: 'Checkpoint: tangents, ladders and scale builds',
      items: [
        {
          q: 'A circle has centre $O$ and radius $3$; the external point $P$ sits $5$ from $O$. How long is each tangent drawn from $P$?',
          options: [
            '3, the radius itself',
            '5, the distance $OP$',
            '$\\sqrt{25 + 9}$, adding the squares',
            '√(25 − 9) = 4, by the tangent-length engine',
            '9, the square of the radius',
          ],
          answer: 3,
          explain: 'The tangent length comes from the engine $\\sqrt{d^2 - r^2}$ with $d = 5$, $r = 3$: $\\sqrt{25 - 9} = 4$ — Pythagoras in the contact triangle $OTP$ with the right angle at the contact. The radius 3 is a leg of that triangle, not the tangent; 5 is the hypotenuse $OP$ itself, not the tangent; $\\sqrt{25 + 9}$ adds the squares where Pythagoras subtracts them; and 9 is the squared radius, a number of square units, not a tangent length in this register.',
        },
        {
          q: 'In Construction A, which circle carries the contact points, and what are its centre and radius for $OP = 5$?',
          options: [
            'The diameter circle on OP as diameter: centre M (2.5, 0), radius 2.5',
            'The given circle itself, traced a second time',
            'A circle of radius 5 centred at $P$',
            'A circle of radius 3 centred at the midpoint of $OP$',
            'Any circle through $P$ large enough to cut the given circle twice',
          ],
          answer: 0,
          explain: 'Construction A bisects $OP$ and draws the circle on it as diameter: for $OP = 5$ the midpoint is $M = (2.5, 0)$ and the radius is $2.5$ — by Thales, exactly its points see $OP$ at $90°$, which is the tangency condition, so its cuts with the given circle ARE the contacts. The given circle already carries the contacts; it is not the circle being drawn. A radius-5 circle centred at $P$ is the wrong centre and the wrong radius; a radius-3 circle centred at $M$ misses both endpoints $O$ and $P$; and an arbitrary circle through $P$ has no reason to pass through the contacts at all.',
        },
        {
          q: 'For the standing witness $r = 3$, $d = 5$, what is the full angle between the two tangents at $P$?',
          options: [
            '36.8698976° — the half-angle itself',
            '73.7397953° = 2·arcsin(3/5) = 180° − 106.2602047°',
            '106.2602047° — the angle at the centre',
            '53.1301024° — the complement in triangle OTP',
            '90° — each tangent is perpendicular to a radius',
          ],
          answer: 1,
          explain: 'The kite\u2019s symmetry bisects the tangent pair, so the full angle is twice the half-angle $\\arcsin(3/5) = 36.8698976°$, giving $73.7397953°$ — and the same number follows from the angle book: $180° - 106.2602047° = 73.7397953°$. The value $36.8698976°$ is only one half of the pair; $106.2602047°$ is the central angle at $O$ between the contact radii, not the angle at $P$; $53.1301024°$ is the complement living inside the right triangle $OTP$; and $90°$ is the angle each tangent makes with its radius, not the angle the tangents make with each other.',
        },
        {
          q: 'Dividing a segment $AB = 10$ in the ratio $3 : 2$ by the ray ladder, where does the cut point $C$ land?',
          options: [
            '$AC = 4$ — the ratio read backwards',
            '$AC = 5$ — the midpoint, since all ratios halve',
            '$AC = 6$ — the Basic Proportionality Theorem at step 3 of 5',
            '$AC = 3$ — one rung per ratio unit',
            '$AC = 10$ — the whole segment',
          ],
          answer: 2,
          explain: 'The ladder carries five equal rungs for the $3 + 2$ split, the parallel through rung 3 hands over $AC : CB = AA_3 : A_3A_5 = 3 : 2$ by the Basic Proportionality Theorem, so $AC = \\tfrac{3}{5} \\cdot 10 = 6$ and $CB = 4$. Reading the ratio backwards gives 4, which is $CB$ not $AC$; the midpoint 5 belongs to the ratio $1 : 1$; one rung per unit confuses the count of rungs with the ratio\u2019s first entry; and the whole segment is no division at all.',
        },
        {
          q: 'The 3-4-5 right triangle (area 6) is scaled by the factor $k = 3/2$. What is the area of the image triangle?',
          options: [
            '6 — area is invariant under scaling',
            '9 — the square law without the base area',
            '12 — twice the base area for any $k > 1$',
            '18 — the area scales by $k = 1.5$',
            '13.5 — the square law: 6 × 9/4',
          ],
          answer: 4,
          explain: 'The area square law multiplies the base area by $k^2$: with $k = 3/2$, $k^2 = 9/4$ and the image area is $6 \\times \\tfrac{9}{4} = 13.5$ — the same number the direct computation gives, $\\tfrac{1}{2} \\cdot 4.5 \\cdot 6 = 13.5$. The base area 6 is not invariant — scaling always moves area; 9 confuses $k^2 = 9/4$ with a bare 9; 12 is the kite\u2019s area from the tangent census, an unrelated register; and 18 prices the area at $k = 1.5$ instead of $k^2 = 2.25$ — the classic linear-area slip.',
        },
      ],
    },

    {
      kind: 'exercises',
      title: 'Exercises — tangents, ladders and scale builds',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Construct the two tangents from $P$ to a circle of radius $3$ centred at $O$, where $OP = 5$, and verify the tangent length by the engine.',
              solution: [
                'Split the data: $r = 3$, $d = OP = 5 > r$, so two tangents exist and the engine predicts the length √(25 − 9) = 4.',
                'Join $OP$ and bisect it: the midpoint is $M = (2.5, 0)$, and the circle on $OP$ as diameter has centre $M$ and radius $2.5$.',
                'Draw the diameter circle; its two cuts with the given circle are the contacts $A = (1.8, 2.4)$ and $B = (1.8, -2.4)$ — Thales certifies the right angles there.',
                'So, join $P$ to $A$ and $P$ to $B$: the two tangents are drawn.',
                'Check: $\\sqrt{(5 - 1.8)^2 + 2.4^2} = \\sqrt{10.24 + 5.76} = \\sqrt{16} = 4$ from either contact — the constructed length equals the engine\u2019s prediction.',
              ],
              answer: 'The tangents touch at $A = (1.8, 2.4)$ and $B = (1.8, -2.4)$ with $PA = PB = 4$ — the $\\sqrt{25 - 9}$ check agrees.',
              figures: [
                {
                  caption: 'Solution plate — the diameter circle on OP as diameter (centre M (2.5, 0), radius 2.5) cutting the given circle at the contacts; PA = PB = 4 by the √(25 − 9) check.',
                  svg: geo83SolPlate('Solution plate: the given circle of radius 3, the dashed diameter circle on OP centred at the midpoint M, and the two contacts where the circles cut, with the tangents joined from P.'),
                },
              ],
            },
            {
              q: 'A circle of radius $6$ carries an external point $10$ from its centre. Compute the tangent length and name the register.',
              solution: [
                'Split the data: $r = 6$, $d = 10$, so the engine gives $\\sqrt{d^2 - r^2} = \\sqrt{100 - 36} = \\sqrt{64}$.',
                'Take the square root: $\\sqrt{64} = 8$ — the tangent length.',
                'Check, the register way: 6-8-10 is the 3-4-5 triple scaled by $2$ — radius 6, tangent 8, hypotenuse 10, all three entries grown by one factor.',
              ],
              answer: 'The tangent length is $8$ — the 6-8-10 register (the 3-4-5 doubled).',
            },
            {
              q: 'A point $P$ lies ON a circle of radius $5$, so $d = r = 5$. How many tangents does $P$ own, and what does the engine return?',
              solution: [
                'Split the data: $d = r = 5$ — the borderline case between outside and inside.',
                'Run the engine: $\\sqrt{d^2 - r^2} = \\sqrt{25 - 25} = \\sqrt{0} = 0$ — a tangent of length $0$.',
                'Now, read the census: a length-$0$ tangent is the degenerate contact at $P$ itself — the single tangent at a point of the circle, Construction B\u2019s III.17 situation.',
                'Hence, the count: one tangent, not two — the engine\u2019s $0$ flags the boundary between the outside world (two tangents) and the inside world (none).',
              ],
              answer: 'Exactly one tangent, of length $0$ — the degenerate contact at $P$ itself.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Divide a segment $AB = 10$ in the ratio $3 : 2$ by the ray ladder, and justify the cut with the Basic Proportionality Theorem.',
              solution: [
                'Draw the ray $AX$ from $A$ at a comfortable angle and step off five equal rungs $A_1$ through $A_5$ — five, because $3 + 2 = 5$ for the ratio $3 : 2$.',
                'Join $A_5$ to $B$ and raise the parallel to $A_5B$ through $A_3$; it meets $AB$ at the cut point $C$.',
                'Now, the Basic Proportionality Theorem in triangle $ABA_5$: the parallel $A_3C$ cuts the sides $AB$ and $AA_5$ proportionally, so $AC : CB = AA_3 : A_3A_5 = 3 : 2$.',
                'Check, by length: $AC = \\tfrac{3}{5} \\cdot 10 = 6$ and $CB = 4$, and the coordinate landing $C = (6, 0)$ agrees with the engine\u2019s ladder.',
              ],
              answer: '$C$ with $AC = 6$ and $CB = 4$ — the $3 : 2$ division, justified by the Basic Proportionality Theorem.',
              figures: [
                {
                  caption: 'Solution plate — the ray ladder for the 3 : 2 division of AB = 10: five equal rungs on the ray from A, the join A₅B, and the dashed parallel through A₃ landing at C (6, 0).',
                  svg: geo83SolLadder('Solution plate: the segment AB of length 10, the auxiliary ray carrying five equal rungs, the join from the fifth rung to B, and the parallel through the third rung cutting AB at C.'),
                },
              ],
            },
            {
              q: 'Divide a segment $AB = 12$ in the ratio $2 : 3$, and state the length of each piece.',
              solution: [
                'Draw the ray $AX$ and step off five equal rungs ($2 + 3 = 5$); join $A_5$ to $B$ and raise the parallel through $A_2$, meeting $AB$ at $C$.',
                'Now, the BPT reading: $AC : CB = AA_2 : A_2A_5 = 2 : 3$, so $AC = \\tfrac{2}{5} \\cdot 12 = 4.8$.',
                'Hence, $CB = 12 - 4.8 = 7.2$, and the check $4.8 + 7.2 = 12$ closes the job — both pieces pinned by the engine\u2019s division register.',
              ],
              answer: '$AC = 4.8$ and $CB = 7.2$ — the $2 : 3$ division, and $4.8 + 7.2 = 12$ reassembles the segment.',
            },
            {
              q: 'Divide a segment $AB = 9$ in the ratio $1 : 2$, and explain why the cut point is the image of $B$ under a scale factor.',
              solution: [
                'Draw the ray $AX$ with three equal rungs ($1 + 2 = 3$), join $A_3$ to $B$, and raise the parallel through $A_1$ — it meets $AB$ at $C$.',
                'Now, the BPT: $AC : CB = AA_1 : A_1A_3 = 1 : 2$, so $AC = \\tfrac{1}{3} \\cdot 9 = 3$ and $CB = 6$.',
                'So, the scale reading: $C$ is the image of $B$ under $k = 1/3$ about $A$, since $AC/AB = 3/9 = 1/3$ — the division IS the $k < 1$ face of the scale machine, the identity the engine pins on the $3 : 2$ witness.',
                'Check: $3 + 6 = 9$ — the pieces reassemble the segment.',
              ],
              answer: '$AC = 3$ and $CB = 6$; $C$ is the image of $B$ under the scale factor $k = 1/3$, the division-as-scale identity.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The 3-4-5 right triangle sits with $A = (0, 0)$, $B = (3, 0)$, $C = (0, 4)$. Construct its image at scale $k = 3/2$, and verify by SSS and the area square law.',
              solution: [
                'Run the ladder on the base $AB$: join step $2$ to $B$ and raise the parallel through step $3$ — it lands on the extension at $B\\prime = (4.5, 0)$, beyond $B$ since $k > 1$ (the engine\u2019s landing, $4.5 > 3$).',
                'Carry the apex: the parallel to $BC$ through $B\\prime$ meets the extension of $AC$ at $C\\prime = (0, 6)$.',
                'Now, the SSS check: the image sides are $4.5$, $6$, $7.5$ and $4.5/3 = 6/4 = 7.5/5 = 1.5$ — three sides, one ratio.',
                'So, the angle book: $4.5^2 + 6^2 = 20.25 + 36 = 56.25 = 7.5^2$ — the right angle survived the scaling.',
                'Hence, the square law: $\\tfrac{1}{2} \\cdot 4.5 \\cdot 6 = 13.5 = 6 \\times \\tfrac{9}{4}$, with $k^2 = (3/2)^2 = 9/4$ — the price matches the law.',
              ],
              answer: 'Image sides $4.5$, $6$, $7.5$ (SSS ratio $1.5$), area $13.5 = 6 \\times 9/4$ — verified.',
              figures: [
                {
                  caption: 'Solution plate — SSS verification of the k = 3/2 image: the base triangle with the × 3/2 ladder annotated and the image triangle A′ B′ C′, its sides 4.5, 6, 7.5 and the area step 6 → 13.5 printed.',
                  svg: geo83SolScale('Solution plate: the base right triangle with vertices A, B, C, the multiplication arrow marked times 3 over 2, and the scaled image triangle with its side lengths annotated for the SSS check.'),
                },
              ],
            },
            {
              q: 'Build the same 3-4-5 witness triangle at scale $k = 5/4$, and verify the output (exam-style).',
              solution: [
                'Since $k = 5/4 > 1$, run the ladder on the base: join step $4$ to $B$ and raise the parallel through step $5$ — it lands beyond $B$ at $B\\prime = (3.75, 0)$ (the engine\u2019s landing for this register).',
                'Carry the apex by the parallel to $BC$: it meets the extension of $AC$ at $C\\prime = (0, 5)$.',
                'Now, the SSS check: the image sides are $3.75$, $5$, $6.25$ and $3.75/3 = 5/4 = 6.25/5 = 1.25$.',
                'Check, the right angle: $3.75^2 + 5^2 = 14.0625 + 25 = 39.0625 = 6.25^2$ — preserved.',
                'Hence, the square law: $\\tfrac{1}{2} \\cdot 3.75 \\cdot 5 = 9.375 = 6 \\times \\tfrac{25}{16}$, and $k^2 = (5/4)^2 = 25/16$.',
              ],
              answer: 'Image sides $3.75$, $5$, $6.25$ (SSS ratio $1.25$), area $9.375 = 6 \\times 25/16$ — verified.',
            },
            {
              q: 'Build the same witness triangle at scale $k = 3/5$, and verify the output (the scale-below-one case).',
              solution: [
                'Since $k = 3/5 < 1$, the build stays inside: step off five rungs, join $A_5$ to $B$, and raise the parallel through $A_3$ — it meets $AB$ itself at $B\\prime = (1.8, 0)$ (the engine\u2019s landing, $1.8 < 3$).',
                'Carry the apex: the parallel to $BC$ through $B\\prime$ meets $AC$ at $C\\prime = (0, 2.4)$.',
                'Now, the SSS check: the image sides are $1.8$, $2.4$, $3.0$ and $1.8/3 = 2.4/4 = 3.0/5 = 0.6$ — one ratio again.',
                'Hence, the square law: $\\tfrac{1}{2} \\cdot 1.8 \\cdot 2.4 = 2.16 = 6 \\times \\tfrac{9}{25}$, with $k^2 = (3/5)^2 = 9/25$ — the law running below one.',
              ],
              answer: 'Image sides $1.8$, $2.4$, $3.0$ (SSS ratio $0.6$), area $2.16 = 6 \\times 9/25$ — verified.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Construct the tangent at the point $T = (3, 4)$ of the circle $x^2 + y^2 = 25$ (Euclid III.17), and verify the right angle by a dot product.',
              solution: [
                'Split the data: $T = (3, 4)$ sits on the circle, since $9 + 16 = 25$ — a genuine point of the $r = 5$ circle.',
                'Draw the radius $OT$; its direction is the vector $(3, 4)$.',
                'Erect the perpendicular to $OT$ at $T$: a quarter-turn of the radius gives the direction $(-4, 3)$ — the tangent runs through $T$ in that direction.',
                'Check, by dot product: $(3)(-4) + (4)(3) = -12 + 12 = 0$ — perpendicularity certified exactly, the engine\u2019s own witness.',
                'Hence, the touch test: any other point $T + s \\cdot (-4, 3)$ sits at squared distance $25 + 25s^2 > 25$ from $O$ — the line meets the circle at $T$ and nowhere else.',
              ],
              answer: 'The tangent at $T$ runs in direction $(-4, 3)$ — the perpendicular to the radius $OT$, dot product $0$ exactly.',
              figures: [
                {
                  caption: 'Solution plate — construction B (III.17) at the contact T (3, 4): the tangent is the perpendicular to the radius OT, running in direction (−4, 3) with dot product 0.',
                  svg: geo83ConB('Solution plate: the circle of radius 5 centred at O, the radius drawn out to the contact T, and the tangent line through T perpendicular to that radius, with the right-angle mark at T.'),
                },
              ],
            },
            {
              q: 'Construct the tangent at the point $T = (0, -5)$ of the circle $x^2 + y^2 = 25$, and verify.',
              solution: [
                'Split the data: $T = (0, -5)$ sits on the circle, since $0 + 25 = 25$; the radius direction is $(0, -5)$ — pointing straight down the axis.',
                'Erect the perpendicular at $T$: the horizontal direction $(1, 0)$, so the tangent is the line $y = -5$.',
                'Check, by dot product: $(0)(1) + (-5)(0) = 0$ — radius and tangent perpendicular, the engine\u2019s witness for this contact.',
                'Hence, the touch test: any other point $(s, -5)$ of the line sits at distance $\\sqrt{s^2 + 25} > 5$ from $O$ — single contact at $T$, tangent certified.',
              ],
              answer: 'The tangent is the horizontal line $y = -5$ — perpendicular to the vertical radius, single contact at $T = (0, -5)$.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Two circles with centres $O$ and $C$, $8$ apart, carry radii $3$ and $1$. Compute the lengths of the external and internal common tangents, and name the lesson that owns the full census.',
              solution: [
                'Split the data: $d = OC = 8$, $r_1 = 3$, $r_2 = 1$ — the two-circle generalisation of the kite engine.',
                'External pair: the engine runs on the DIFFERENCE of the radii — $\\sqrt{d^2 - (r_1 - r_2)^2} = \\sqrt{64 - 4} = \\sqrt{60} = 7.7459667$ (the engine\u2019s register).',
                'Internal pair: the engine runs on the SUM — $\\sqrt{d^2 - (r_1 + r_2)^2} = \\sqrt{64 - 16} = \\sqrt{48} = 6.9282032$, shorter than the external pair, as the crossing between the circles demands.',
                'Hence, the honest pointer: both lengths are this lesson\u2019s $\\sqrt{d^2 - r^2}$ engine at work twice, and the full two-circle census — contact points, four tangents, the lot — belongs to the Chapter 7 tangents lesson.',
              ],
              answer: 'External $\\sqrt{60} = 7.7459667$; internal $\\sqrt{48} = 6.9282032$ — the full census is the Chapter 7 tangents lesson\u2019s.',
              figures: [
                {
                  caption: 'Solution plate — two circles d = 8, r = 3 and r = 1: the external common tangents run √60 = 7.7459667 and the (dashed) internal pair √48 = 6.9282032.',
                  svg: geo83SolTwo('Solution plate: two circles eight apart with radii 3 and 1, the external common tangents drawn solid and the internal pair dashed, with both engine lengths annotated.'),
                },
              ],
            },
            {
              q: 'A tangent drawn from an external point to a circle of radius $5$ measures $12$. How far is the point from the centre (exam-style)?',
              solution: [
                'Split the data: $r = 5$ and tangent $PT = 12$ — the engine run backwards, from length to distance.',
                'Now, Pythagoras in the contact triangle: $d^2 = r^2 + PT^2 = 25 + 144 = 169$.',
                'So, $d = \\sqrt{169} = 13$ — the 5-12-13 register read backwards, exactly the engine\u2019s own witness for this triple.',
                'Check: the engine run forward gives $\\sqrt{169 - 25} = \\sqrt{144} = 12$ — the loop closes.',
              ],
              answer: '$d = 13$ — the 5-12-13 register read backwards.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove that exactly two tangents can be drawn to a circle from an external point $P$ with $d > r$, using the power-of-a-point reading and the two-circle count.',
              solution: [
                'Set the power: any tangent $PT$ satisfies $PT^2 = OP^2 - r^2 = d^2 - r^2$ — the engine itself — which is a positive real number exactly when $d > r$: the power reading of tangency.',
                'Now, the locus: tangency forces $\\angle OTP = 90°$, so every contact lies on the circle with diameter $OP$ — the Thales circle, centre $M$ at the midpoint, radius $d/2$.',
                'So, the count: the given circle (radius $r$, centre $O$) and the Thales circle (radius $d/2$, centre $M$) have their centres $d/2$ apart, and $|r - d/2| < d/2 < r + d/2$ holds whenever $d > r$ — neither nested nor separate, so the circles cut in exactly two points.',
                'Hence, the degenerate census: $d = r$ gives one tangent of length $0$ and $d < r$ gives none (a square root of a negative) — $d > r$ is exactly the two-tangent regime, and the two cuts are the two contacts.',
              ],
              answer: 'Exactly two tangents — the given circle and the diameter circle cut in exactly two points whenever $d > r$.',
            },
            {
              q: 'Explain why dividing a segment in the ratio $3 : 2$ is the same machine as constructing at scale $k = 3/5$, working the case on $AB = 10$ and carrying the argument to triangles.',
              solution: [
                'Run the division: the $3 : 2$ ladder lands the cut at $C$ with $AC = 6$ and $CB = 4$ on the segment $AB = 10$.',
                'Now, the scale reading: $k = 3/5$ maps $B = (10, 0)$ to $10 \\cdot \\tfrac{3}{5} = 6$, landing exactly at $C = (6, 0)$ — the division point IS the image of $B$, the identity the engine pins.',
                'So, the triangle version: carrying the apex of a triangle by the parallels through $C$ builds the scale-$k$ image inside the original — the same ladder with one extra parallel, no new machinery.',
                'Hence, the honest summary: division in $3 : 2$ is the $k = 3/5$ face of the scale machine; the $k > 1$ face is the same ladder landing beyond the base end — one device, two readings, both pinned by the engine.',
              ],
              answer: 'One machine: the $3 : 2$ division of $AB = 10$ is the $k = 3/5$ scale build — $C = (6, 0)$ is the image of $B = (10, 0)$.',
            },
          ],
        },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
