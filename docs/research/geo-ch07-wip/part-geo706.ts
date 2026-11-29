import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — cyan family,        */
/* hue-shifted to the Ptolemy seat of the circle chapter)              */
/* ------------------------------------------------------------------ */
const c76 = {
  ink: '#164e63', // primary text — deep cyan ink
  mid: '#0e7490', // mid cyan — circles, axes, structure strokes
  teal: '#155e75', // deep teal — captions, secondary structure
  amber: '#d97706', // diagonals AC, constructed rays, key values
  orange: '#ea580c', // diagonals BD, accents, highlights
  red: '#dc2626', // centres, angle marks, strict-inequality flags
  green: '#16a34a', // verdicts, equality, second similarity pair
  panel: '#cffafe', // cyan tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#a5f3fc', // light separators (bar fills, hexagon fill)
  faint: '#67e8f9', // faint construction strokes
  white: '#ffffff',
  paper: '#ecfeff',
}
const f76 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo76 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo76Txt = (
  x: number, y: number, s: string,
  size = 13, color = c76.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f76}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo76Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c76.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo76Dot = (x: number, y: number, color = c76.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo76Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo76Circ = (cx: number, cy: number, r: number, color = c76.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** right-angle mark (two legs through the corner) — carries data-seg for the clearance audit */
const geo76RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 12, color = c76.red): string => {
  const p1x = cx + ux * s, p1y = cy + uy * s
  const p2x = cx + vx * s, p2y = cy + vy * s
  const seg = `${p1x.toFixed(1)} ${p1y.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${cx.toFixed(1)} ${cy.toFixed(1)} L ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6" data-seg="${seg}"/>`
}

/** arc on a circle (screen coords, radians; carries sampled data-seg for the audit) */
const geo76Arc = (cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = ''): string => {
  const span = a1 - a0
  const steps = Math.max(2, Math.ceil(Math.abs(span) / 0.13))
  const P = (a: number): string => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`
  let seg = ''
  for (let i = 0; i <= steps; i++) seg += (i ? ' ' : '') + P(a0 + (span * i) / steps)
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const big = Math.abs(span) > Math.PI ? 1 : 0
  const sweep = span > 0 ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''} data-seg="${seg}"/>`
}

/** angle arc at vertex V between unit directions u and v (screen radians) */
const geo76AngMark = (V: [number, number], r: number, a0: number, a1: number, color: string): string =>
  geo76Arc(V[0], V[1], r, a0, a1, color, 2)

/** equal-length ticks across a segment at (x, y) with direction ang (deg, screen) */
const geo76Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 4.5, gap = 5.5): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const vx = -uy, vy = ux
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo76Line(x + ux * o - vx * half, y + uy * o - vy * half, x + ux * o + vx * half, y + uy * o + vy * half, color, 2.2)
  }
  return s
}

const geo76Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g76num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/* shared screen-point helper: math angle (deg, anticlockwise, y up) -> pixels */
const geo76Pt = (cx: number, cy: number, r: number, m: number): [number, number] =>
  [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the statement census: the pairing on one circle    */
/* ------------------------------------------------------------------ */
const geo76Statement = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 245, R = 150
  const A = geo76Pt(cx, cy, R, -140), B = geo76Pt(cx, cy, R, -50), C = geo76Pt(cx, cy, R, 30), D = geo76Pt(cx, cy, R, 130)
  parts.push(geo76Txt(320, 22, 'THE STATEMENT: AC · BD = AB · CD + BC · DA (ABCD IN CYCLIC ORDER)', 13, c76.ink, 'middle', '700'))
  parts.push(geo76Circ(cx, cy, R, c76.mid, 3))
  parts.push(geo76Poly([A, B, C, D], c76.panel, 0.35, c76.ink, 2.8))
  parts.push(geo76Line(A[0], A[1], C[0], C[1], c76.amber, 3.2))
  parts.push(geo76Line(B[0], B[1], D[0], D[1], c76.orange, 3.2))
  parts.push(geo76Dot(A[0], A[1], c76.ink), geo76Dot(B[0], B[1], c76.ink), geo76Dot(C[0], C[1], c76.ink), geo76Dot(D[0], D[1], c76.ink))
  parts.push(geo76Txt(190, 350, 'A', 12.5, c76.ink, 'end'))
  parts.push(geo76Txt(428, 376, 'B', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(462, 166, 'C', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(210, 122, 'D', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(310.8, 372, 'a = AB', 12.5, c76.teal, 'middle'))
  parts.push(geo76Txt(474, 272, 'b = BC', 12.5, c76.teal, 'start'))
  parts.push(geo76Txt(336.7, 134, 'c = CD', 12.5, c76.teal, 'middle'))
  parts.push(geo76Txt(164, 240, 'd = DA', 12.5, c76.teal, 'end'))
  parts.push(geo76Txt(372, 196, 'p = AC', 12.5, c76.amber, 'middle'))
  parts.push(geo76Txt(291.5, 170.6, 'q = BD', 12.5, c76.orange, 'middle'))
  parts.push(geo76Txt(320, 414, 'Ptolemy pairs the diagonal product p · q against a · c + b · d', 12.5, c76.teal))
  return geo76Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the unit square on its circle: 2 = 2               */
/* ------------------------------------------------------------------ */
const geo76Square = (aria: string): string => {
  const parts: string[] = []
  const A: [number, number] = [150, 330], B: [number, number] = [300, 330], C: [number, number] = [300, 180], D: [number, number] = [150, 180]
  parts.push(geo76Txt(320, 22, 'THE UNIT SQUARE ON ITS CIRCLE: BOTH READINGS GIVE 2', 13, c76.ink, 'middle', '700'))
  parts.push(geo76Circ(225, 255, 150 * Math.SQRT2 / 2, c76.mid, 2.6))
  parts.push(geo76Poly([A, B, C, D], c76.panel, 0.4, c76.ink, 3))
  parts.push(geo76Line(A[0], A[1], C[0], C[1], c76.amber, 2.6))
  parts.push(geo76Line(B[0], B[1], D[0], D[1], c76.orange, 2.6))
  parts.push(geo76Dot(A[0], A[1], c76.ink), geo76Dot(B[0], B[1], c76.ink), geo76Dot(C[0], C[1], c76.ink), geo76Dot(D[0], D[1], c76.ink))
  parts.push(geo76Txt(134, 348, 'A', 12.5, c76.ink, 'end'))
  parts.push(geo76Txt(316, 348, 'B', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(316, 168, 'C', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(134, 168, 'D', 12.5, c76.ink, 'end'))
  parts.push(geo76Txt(225, 346, 'AB = 1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(292, 259, 'BC = 1', 12, c76.teal, 'end'))
  parts.push(geo76Txt(225, 170, 'CD = 1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(162, 259, 'DA = 1', 12, c76.teal, 'start'))
  parts.push(geo76Txt(225, 200, 'AC = √2', 12.5, c76.amber, 'middle'))
  parts.push(geo76Txt(225, 310, 'BD = √2', 12.5, c76.orange, 'middle'))
  parts.push(geo76Txt(470, 190, 'Ptolemy:', 12.5, c76.teal, 'middle'))
  parts.push(geo76Txt(470, 216, 'AC · BD = √2 · √2 = 2', 12.5, c76.amber, 'middle'))
  parts.push(geo76Txt(470, 244, 'AB · CD + BC · DA = 1 + 1 = 2', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(470, 278, '2 = 2 — EQUAL', 13, c76.green, 'middle', '700'))
  parts.push(geo76Txt(320, 404, 'the square on its circle: Ptolemy\u2019s first witness, exact to the last digit', 12.5, c76.teal))
  return geo76Svg(640, 420, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the 3×4 rectangle: Ptolemy IS Pythagoras           */
/* ------------------------------------------------------------------ */
const geo76Rect34 = (aria: string): string => {
  const parts: string[] = []
  const A: [number, number] = [140, 330], B: [number, number] = [310, 330], C: [number, number] = [310, 195], D: [number, number] = [140, 195]
  parts.push(geo76Txt(320, 22, 'THE 3×4 RECTANGLE: PTOLEMY DEGENERATES INTO PYTHAGORAS', 13, c76.ink, 'middle', '700'))
  parts.push(geo76Circ(225, 262.5, 112.5, c76.mid, 2.6))
  parts.push(geo76Poly([A, B, C, D], c76.panel, 0.4, c76.ink, 3))
  parts.push(geo76Line(A[0], A[1], C[0], C[1], c76.amber, 2.6))
  parts.push(geo76Line(B[0], B[1], D[0], D[1], c76.orange, 2.6))
  parts.push(geo76Dot(A[0], A[1], c76.ink), geo76Dot(B[0], B[1], c76.ink), geo76Dot(C[0], C[1], c76.ink), geo76Dot(D[0], D[1], c76.ink))
  parts.push(geo76Txt(124, 346, 'A', 12.5, c76.ink, 'end'))
  parts.push(geo76Txt(326, 346, 'B', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(326, 186, 'C', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(124, 186, 'D', 12.5, c76.ink, 'end'))
  parts.push(geo76Txt(225, 348, 'AB = 4', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(302, 266, 'BC = 3', 12, c76.teal, 'end'))
  parts.push(geo76Txt(225, 184, 'CD = 4', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(148, 266, 'DA = 3', 12, c76.teal, 'start'))
  parts.push(geo76Txt(128, 372, 'AC = 5', 12.5, c76.amber, 'middle'))
  parts.push(geo76Txt(375, 364, 'BD = 5', 12.5, c76.orange, 'middle'))
  parts.push(geo76Txt(480, 200, 'AC · BD = 5 · 5 = 25', 12.5, c76.amber, 'middle'))
  parts.push(geo76Txt(480, 228, 'AB · CD + BC · DA', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(480, 252, '= 4 · 4 + 3 · 3 = 16 + 9 = 25', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(480, 288, '25 = 25 — EQUAL', 13, c76.green, 'middle', '700'))
  parts.push(geo76Txt(480, 318, 'on a rectangle Ptolemy', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(480, 336, 'IS Pythagoras AC² = AB² + BC²', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(320, 398, 'both diagonals 5: Ptolemy reads 25 = 16 + 9 —', 12.5, c76.teal))
  parts.push(geo76Txt(320, 414, 'the diagonal identity AC² = AB² + BC² dressed in Ptolemy\u2019s clothes', 12.5, c76.teal))
  return geo76Svg(640, 420, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the proof construction: E on AC, two similar pairs  */
/* ------------------------------------------------------------------ */
const geo76Proof = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 245, R = 150
  const A = geo76Pt(cx, cy, R, -140), B = geo76Pt(cx, cy, R, -50), C = geo76Pt(cx, cy, R, 30), D = geo76Pt(cx, cy, R, 130)
  // construct E on AC with ∠ABE = ∠DBC (screen space, same run as the engine)
  const dirOf = (P: [number, number], Q: [number, number]): number => Math.atan2(Q[1] - P[1], Q[0] - P[0])
  const na = (x: number): number => {
    let a = x
    while (a > Math.PI) a -= 2 * Math.PI
    while (a <= -Math.PI) a += 2 * Math.PI
    return a
  }
  const aBA = dirOf(B, A), aBC = dirOf(B, C), aBD = dirOf(B, D)
  const aBE = aBA + Math.sign(na(aBC - aBA)) * Math.abs(na(aBC - aBD))
  const dx = Math.cos(aBE), dy = Math.sin(aBE)
  const den = (C[0] - A[0]) * dy - (C[1] - A[1]) * dx
  const t = ((B[0] - A[0]) * dy - (B[1] - A[1]) * dx) / den
  const E: [number, number] = [A[0] + t * (C[0] - A[0]), A[1] + t * (C[1] - A[1])]
  parts.push(geo76Txt(320, 22, 'THE PROOF: E ON AC WITH ∠ABE = ∠DBC — TWO SIMILAR PAIRS, ONE ADDITION', 13, c76.ink, 'middle', '700'))
  parts.push(geo76Circ(cx, cy, R, c76.mid, 2.6))
  parts.push(geo76Poly([A, B, C, D], c76.panel, 0.22, c76.ink, 2.8))
  parts.push(geo76Poly([A, B, E], c76.panel, 0.5, c76.amber, 2.4))
  parts.push(geo76Poly([D, B, C], c76.panel2, 0.55, c76.amber, 2.4))
  parts.push(geo76Line(A[0], A[1], C[0], C[1], c76.amber, 2.6))
  parts.push(geo76Line(B[0], B[1], D[0], D[1], c76.orange, 2.6))
  parts.push(geo76Line(B[0], B[1], E[0], E[1], c76.amber, 2.2, '6 4'))
  // angle marks: the constructed equal pair at B, the same-segment pairs at A and D
  parts.push(geo76AngMark(B, 26, aBD, aBC, c76.red))
  parts.push(geo76AngMark(B, 34, aBA, aBE, c76.red))
  parts.push(geo76AngMark(A, 30, dirOf(A, B), dirOf(A, E), c76.green))
  parts.push(geo76AngMark(D, 26, dirOf(D, B), dirOf(D, A), c76.green))
  parts.push(geo76Dot(A[0], A[1], c76.ink), geo76Dot(B[0], B[1], c76.ink), geo76Dot(C[0], C[1], c76.ink), geo76Dot(D[0], D[1], c76.ink))
  parts.push(geo76Dot(E[0], E[1], c76.red, 4.5))
  parts.push(geo76Txt(190, 350, 'A', 12.5, c76.ink, 'end'))
  parts.push(geo76Txt(428, 376, 'B', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(462, 166, 'C', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(210, 122, 'D', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(358, 251, 'E', 13, c76.red, 'middle', '700'))
  parts.push(geo76Txt(374.8, 335.9, '50°', 11.5, c76.red, 'middle'))
  parts.push(geo76Txt(406, 321.3, '50°', 11.5, c76.red, 'middle'))
  parts.push(geo76Txt(251, 330, '40°', 11.5, c76.green, 'middle'))
  parts.push(geo76Txt(237.4, 174, '45°', 11.5, c76.green, 'middle'))
  parts.push(geo76Tick((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI, c76.amber))
  parts.push(geo76Tick((D[0] + B[0]) / 2, (D[1] + B[1]) / 2, Math.atan2(B[1] - D[1], B[0] - D[0]) * 180 / Math.PI, c76.amber))
  parts.push(geo76Tick((A[0] + D[0]) / 2, (A[1] + D[1]) / 2, Math.atan2(D[1] - A[1], D[0] - A[0]) * 180 / Math.PI, c76.green, 2))
  parts.push(geo76Tick((E[0] + C[0]) / 2, (E[1] + C[1]) / 2, Math.atan2(C[1] - E[1], C[0] - E[0]) * 180 / Math.PI, c76.green, 2))
  parts.push(geo76Txt(520, 190, '△ABE ~ △DBC', 12.5, c76.amber, 'middle', '700'))
  parts.push(geo76Txt(520, 220, '△ABD ~ △EBC', 12.5, c76.green, 'middle', '700'))
  parts.push(geo76Txt(320, 414, '△ABE ~ △DBC gives AB·CD = DB·AE; △ABD ~ △EBC gives AD·BC = DB·EB — add them', 12, c76.teal))
  return geo76Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the regular pentagon: Ptolemy derives φ            */
/* ------------------------------------------------------------------ */
const geo76Pentagon = (aria: string): string => {
  const parts: string[] = []
  const cx = 300, cy = 245, R = 90 / (2 * Math.sin((36 * Math.PI) / 180))
  const A = geo76Pt(cx, cy, R, 90), B = geo76Pt(cx, cy, R, 18), C = geo76Pt(cx, cy, R, -54), D = geo76Pt(cx, cy, R, -126), E = geo76Pt(cx, cy, R, 162)
  parts.push(geo76Txt(320, 22, 'THE REGULAR PENTAGON: PTOLEMY DERIVES THE GOLDEN RATIO', 13, c76.ink, 'middle', '700'))
  parts.push(geo76Circ(cx, cy, R, c76.mid, 2.6))
  parts.push(geo76Poly([A, B, C, D, E], c76.panel, 0.3, c76.ink, 2.8))
  parts.push(geo76Poly([A, B, C, D], c76.panel2, 0.5, c76.amber, 2.4))
  parts.push(geo76Line(A[0], A[1], C[0], C[1], c76.amber, 2.6))
  parts.push(geo76Line(B[0], B[1], D[0], D[1], c76.orange, 2.6))
  parts.push(geo76Dot(A[0], A[1], c76.ink), geo76Dot(B[0], B[1], c76.ink), geo76Dot(C[0], C[1], c76.ink), geo76Dot(D[0], D[1], c76.ink), geo76Dot(E[0], E[1], c76.ink))
  parts.push(geo76Txt(300, 156, 'A', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(388, 218, 'B', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(357, 324, 'C', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(243, 324, 'D', 12.5, c76.ink, 'end'))
  parts.push(geo76Txt(216, 212, 'E', 12.5, c76.ink, 'end'))
  parts.push(geo76Txt(328.8, 205.4, '1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(346.5, 260.1, '1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(300, 293.9, '1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(218, 273, '1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(251.8, 174, '1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(289.9, 241.7, 'AD = φ', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(320, 287, 'φ', 12.5, c76.amber, 'middle', '700'))
  parts.push(geo76Txt(325, 272, 'φ', 12.5, c76.orange, 'middle', '700'))
  parts.push(geo76Txt(400, 300, 'Ptolemy on A, B, C, D:', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(400, 322, 'φ · φ = 1 · 1 + 1 · φ', 12.5, c76.amber, 'start'))
  parts.push(geo76Txt(400, 344, 'φ² = 1 + φ (golden identity)', 12.5, c76.green, 'start'))
  parts.push(geo76Txt(400, 366, 'φ = (1+√5)/2 = 1.6180340', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(400, 388, 'φ² = 2.6180340', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(320, 414, 'φ² = 1 + φ → φ = (1+√5)/2 = 1.6180340 — the golden identity, earned by Ptolemy', 12.5, c76.teal))
  return geo76Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the golden-rectangle handshake                     */
/* ------------------------------------------------------------------ */
const geo76Golden = (aria: string): string => {
  const parts: string[] = []
  const u = 150
  const x0 = 90, y0 = 190
  const w = u * (1 + Math.sqrt(5)) / 2
  const xs = x0 + u // the square's right edge
  parts.push(geo76Txt(320, 22, 'THE GOLDEN-RECTANGLE HANDSHAKE: CUT THE SQUARE OFF', 13, c76.ink, 'middle', '700'))
  parts.push(geo76Poly([[x0, y0], [xs, y0], [xs, y0 + u], [x0, y0 + u]], c76.panel, 0.5, c76.ink, 2.8))
  parts.push(geo76Poly([[xs, y0], [x0 + w, y0], [x0 + w, y0 + u], [xs, y0 + u]], c76.panel2, 0.6, c76.orange, 2.8))
  parts.push(geo76Line(xs, y0, xs, y0 + u, c76.amber, 2.6))
  parts.push(geo76Txt(211.35, 176, 'φ', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(165, 176, '1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(76, 269, '1', 12, c76.teal, 'end'))
  parts.push(geo76Txt(346, 269, '1', 12, c76.teal, 'start'))
  parts.push(geo76Txt(165, 258, 'the 1×1 square', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(286, 258, 'φ − 1', 12.5, c76.orange, 'middle'))
  parts.push(geo76Txt(286, 280, 'wide', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(380, 210, 'the residual (φ − 1) × 1', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(380, 232, 'is SIMILAR to the original', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(380, 254, 'the ratio is φ again:', 12.5, c76.teal, 'start'))
  parts.push(geo76Txt(380, 276, 'φ/1 = 1/(φ − 1) = φ', 12.5, c76.amber, 'start'))
  parts.push(geo76Txt(380, 298, 'φ − 1 = 1/φ ≈ 0.6180340', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(320, 370, 'cut off the square: the remainder (φ − 1) × 1 repeats the ratio φ', 12.5, c76.teal))
  parts.push(geo76Txt(320, 388, '— the geometric face of φ² = 1 + φ', 12.5, c76.teal))
  return geo76Svg(640, 400, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the chord engine: c = 2R sin(θ/2), hexagon = R     */
/* ------------------------------------------------------------------ */
const geo76Chord = (aria: string): string => {
  const parts: string[] = []
  const cx = 250, cy = 240, R = 150
  const P0 = geo76Pt(cx, cy, R, 0), P1 = geo76Pt(cx, cy, R, 60)
  const M: [number, number] = [(P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2]
  const hex = [0, 60, 120, 180, 240, 300].map((m) => geo76Pt(cx, cy, R, m))
  parts.push(geo76Txt(320, 22, 'THE CHORD ENGINE: c = 2R·sin(θ/2) — THE INSCRIBED HEXAGON SETS THE SCALE', 13, c76.ink, 'middle', '700'))
  parts.push(geo76Poly(hex, c76.sep, 0.25, c76.faint, 1.6))
  parts.push(geo76Circ(cx, cy, R, c76.mid, 2.6))
  parts.push(geo76Line(cx, cy, P0[0], P0[1], c76.teal, 2.2))
  parts.push(geo76Line(cx, cy, P1[0], P1[1], c76.teal, 2.2))
  parts.push(geo76Line(P0[0], P0[1], P1[0], P1[1], c76.amber, 3.2))
  parts.push(geo76Line(cx, cy, M[0], M[1], c76.red, 1.8, '5 4'))
  parts.push(geo76Arc(cx, cy, 34, 0, (-60 * Math.PI) / 180, c76.red, 2))
  parts.push(geo76RA(M[0], M[1], -0.5, -0.866, 0.866, -0.5, 10, c76.red))
  parts.push(geo76Dot(P0[0], P0[1], c76.ink), geo76Dot(P1[0], P1[1], c76.ink))
  parts.push(geo76Dot(cx, cy, c76.red, 4.5))
  parts.push(geo76Txt(299, 206, '60°', 11.5, c76.red, 'middle'))
  parts.push(geo76Txt(342.1, 152.7, 'c', 12.5, c76.amber, 'middle', '700'))
  parts.push(geo76Txt(404, 262, 'c = R', 12, c76.amber, 'start'))
  parts.push(geo76Txt(412, 244, 'A₀', 12, c76.ink, 'start'))
  parts.push(geo76Txt(311, 123.5, 'A₁', 12, c76.ink, 'end'))
  parts.push(geo76Txt(505, 200, 'chord θ = 2R sin(θ/2)', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(505, 226, '60°: c = 2R sin 30° = R', 12.5, c76.amber, 'middle'))
  parts.push(geo76Txt(505, 252, '90°: √2 R ≈ 1.4142136 R', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(505, 278, '120°: √3 R ≈ 1.7320508 R', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(505, 304, '180°: 2R — the diameter', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(505, 336, 'the hexagon side = R:', 12.5, c76.teal, 'middle'))
  parts.push(geo76Txt(505, 358, 'six chords of length R', 12.5, c76.teal, 'middle'))
  parts.push(geo76Txt(320, 414, 'the chord engine: every chord is a doubled sine — Ptolemy\u2019s raw material', 12.5, c76.teal))
  return geo76Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the sine-addition witness: 0°, 30°, 90°, −60°      */
/* ------------------------------------------------------------------ */
const geo76Sine = (aria: string): string => {
  const parts: string[] = []
  const cx = 240, cy = 240, R = 150
  const A = geo76Pt(cx, cy, R, 0), B = geo76Pt(cx, cy, R, 30), C = geo76Pt(cx, cy, R, 90), D = geo76Pt(cx, cy, R, -60)
  parts.push(geo76Txt(520, 130, 'THE SINE-ADDITION ENGINE', 13, c76.ink, 'middle', '700'))
  parts.push(geo76Circ(cx, cy, R, c76.mid, 2.6))
  parts.push(geo76Poly([A, B, C, D], c76.panel, 0.3, c76.ink, 2.6))
  parts.push(geo76Line(A[0], A[1], C[0], C[1], c76.amber, 2.8))
  parts.push(geo76Line(B[0], B[1], D[0], D[1], c76.orange, 2.8))
  parts.push(geo76Dot(A[0], A[1], c76.ink), geo76Dot(B[0], B[1], c76.ink), geo76Dot(C[0], C[1], c76.ink), geo76Dot(D[0], D[1], c76.ink))
  parts.push(geo76Txt(404, 244, 'A (0°)', 12, c76.ink, 'start'))
  parts.push(geo76Txt(383, 158, 'B (30°)', 12, c76.ink, 'start'))
  parts.push(geo76Txt(240, 74, 'C (90°)', 12, c76.ink, 'middle'))
  parts.push(geo76Txt(331, 390, 'D (−60°)', 12, c76.ink, 'start'))
  parts.push(geo76Txt(398, 186, 'AB = 2 sin 15°', 12, c76.teal, 'start'))
  parts.push(geo76Txt(330, 106, 'BC = 2 sin 30° = 1', 12, c76.green, 'start'))
  parts.push(geo76Txt(208, 262, 'CD = 2 sin 75°', 12, c76.teal, 'end'))
  parts.push(geo76Txt(382, 322, 'DA = 2 sin 30° = 1', 12, c76.green, 'start'))
  parts.push(geo76Txt(306.5, 173.5, 'AC = √2', 12, c76.amber, 'end'))
  parts.push(geo76Txt(344, 300, 'BD = √2', 12, c76.orange, 'middle'))
  parts.push(geo76Txt(520, 162, 'chord(θ) = 2 sin(θ/2)', 12, c76.ink, 'middle'))
  parts.push(geo76Txt(520, 192, '(2 sin 15°)(2 sin 75°) = 1', 12, c76.ink, 'middle'))
  parts.push(geo76Txt(520, 222, 'BC · DA = 1 · 1 = 1', 12, c76.ink, 'middle'))
  parts.push(geo76Txt(520, 252, '→ AB·CD + BC·DA = 2 = AC·BD', 12, c76.green, 'middle'))
  parts.push(geo76Txt(520, 288, 'divide by 4 and read:', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(520, 318, 'sin(a + b) = sin a cos b', 12.5, c76.amber, 'middle'))
  parts.push(geo76Txt(532, 344, '+ cos a sin b', 12.5, c76.amber, 'middle'))
  parts.push(geo76Txt(320, 408, 'AC · BD = √2 · √2 = 2 = AB · CD + BC · DA — Ptolemy on 0°, 30°, 90°, −60°', 12.5, c76.teal))
  parts.push(geo76Txt(320, 427, 'sin 90° = sin 30° cos 60° + cos 30° sin 60°: 1 = 0.25 + 0.75', 12.5, c76.ink))
  return geo76Svg(640, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the inequality: cyclic square vs the 60° flex      */
/* ------------------------------------------------------------------ */
const geo76Ineq = (aria: string): string => {
  const parts: string[] = []
  // left: the unit square on its circle (equality)
  const sA: [number, number] = [112.5, 197.5], sB: [number, number] = [187.5, 197.5], sC: [number, number] = [187.5, 272.5], sD: [number, number] = [112.5, 272.5]
  parts.push(geo76Circ(150, 235, 75 * Math.SQRT2 / 2, c76.mid, 2.4))
  parts.push(geo76Poly([sA, sB, sC, sD], c76.panel, 0.45, c76.ink, 2.6))
  parts.push(geo76Line(sA[0], sA[1], sC[0], sC[1], c76.amber, 2.2))
  parts.push(geo76Line(sB[0], sB[1], sD[0], sD[1], c76.orange, 2.2))
  parts.push(geo76Txt(100, 290, 'A', 12, c76.ink, 'end'))
  parts.push(geo76Txt(200, 290, 'B', 12, c76.ink, 'start'))
  parts.push(geo76Txt(200, 184, 'C', 12, c76.ink, 'start'))
  parts.push(geo76Txt(100, 184, 'D', 12, c76.ink, 'end'))
  parts.push(geo76Txt(150, 60, 'CYCLIC: THE SQUARE (EQUALITY)', 13, c76.green, 'middle', '700'))
  parts.push(geo76Txt(150, 86, 'same four sides 1, 1, 1, 1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(150, 396, '√2 · √2 = 2 = 1 + 1 — EQUAL', 12.5, c76.green, 'middle', '700'))
  // separator
  parts.push(geo76Line(320, 44, 320, 380, c76.sep, 2))
  // right: the 60° rhombus flex (strict), with the circle through A, B, C dashed
  const sin60 = Math.sqrt(3) / 2
  const rA: [number, number] = [395, 272.5], rB: [number, number] = [470, 272.5]
  const rC: [number, number] = [470 + 37.5, 272.5 - 75 * sin60], rD: [number, number] = [395 + 37.5, 272.5 - 75 * sin60]
  parts.push(geo76Circ(rD[0], rD[1], 75, c76.faint, 1.8, '5 5'))
  parts.push(geo76Poly([rA, rB, rC, rD], c76.panel2, 0.5, c76.ink, 2.6))
  parts.push(geo76Line(rA[0], rA[1], rC[0], rC[1], c76.amber, 2.2))
  parts.push(geo76Line(rB[0], rB[1], rD[0], rD[1], c76.orange, 2.2))
  parts.push(geo76Dot(rD[0], rD[1], c76.red, 4))
  parts.push(geo76Txt(382, 288, 'A', 12, c76.ink, 'end'))
  parts.push(geo76Txt(476, 292, 'B', 12, c76.ink, 'start'))
  parts.push(geo76Txt(519, 200, 'C', 12, c76.ink, 'start'))
  parts.push(geo76Txt(426, 190, 'D', 12, c76.ink, 'end'))
  parts.push(geo76Txt(416, 237, 'AC = √3', 11.5, c76.amber, 'middle'))
  parts.push(geo76Txt(464, 248, 'BD = 1', 11.5, c76.orange, 'middle'))
  parts.push(geo76Txt(470, 60, 'FLEXED 60°: THE RHOMBUS (STRICT)', 13, c76.red, 'middle', '700'))
  parts.push(geo76Txt(470, 86, 'the same four sides, flexed', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(470, 396, '√3 ≈ 1.7320508 < 2 — STRICT', 12.5, c76.red, 'middle', '700'))
  parts.push(geo76Txt(320, 420, 'same sides, two flexes — equality iff the four points are concyclic', 12.5, c76.teal))
  return geo76Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F10 — the isosceles-trapezium register: d² = 24 + 9     */
/* ------------------------------------------------------------------ */
const geo76Trapz = (aria: string): string => {
  const parts: string[] = []
  const u = 32
  const A: [number, number] = [168, 330], B: [number, number] = [168 + 6 * u, 330]
  const C: [number, number] = [B[0] - u, 330 - 2 * Math.sqrt(2) * u], D: [number, number] = [A[0] + u, 330 - 2 * Math.sqrt(2) * u]
  const O: [number, number] = [(A[0] + B[0]) / 2, 330 - (3 * Math.sqrt(2) / 8) * u]
  parts.push(geo76Txt(320, 22, 'THE ISOSCELES-TRAPEZIUM REGISTER: PTOLEMY AS A ONE-STEP DIAGONAL MACHINE', 13, c76.ink, 'middle', '700'))
  parts.push(geo76Circ(O[0], O[1], Math.sqrt(9.28125) * u, c76.faint, 2))
  parts.push(geo76Poly([A, B, C, D], c76.panel, 0.4, c76.ink, 2.8))
  parts.push(geo76Line(A[0], A[1], C[0], C[1], c76.amber, 2.6))
  parts.push(geo76Line(B[0], B[1], D[0], D[1], c76.orange, 2.6))
  parts.push(geo76Dot(A[0], A[1], c76.ink), geo76Dot(B[0], B[1], c76.ink), geo76Dot(C[0], C[1], c76.ink), geo76Dot(D[0], D[1], c76.ink))
  parts.push(geo76Dot(O[0], O[1], c76.red, 4))
  parts.push(geo76Txt(152, 346, 'A', 12.5, c76.ink, 'end'))
  parts.push(geo76Txt(374, 346, 'B', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(342, 230, 'C', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(192, 230, 'D', 12.5, c76.ink, 'end'))
  parts.push(geo76Txt(292, 318, 'O', 12, c76.red, 'start'))
  parts.push(geo76Txt(280, 348, 'AB = 6', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(264, 252, 'CD = 4', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(338, 290, 'BC = 3', 12, c76.teal, 'end'))
  parts.push(geo76Txt(190, 290, 'DA = 3', 12, c76.teal, 'start'))
  parts.push(geo76Txt(150, 392, 'AC = √33', 12, c76.amber, 'middle'))
  parts.push(geo76Txt(434, 392, 'BD = √33', 12, c76.orange, 'middle'))
  parts.push(geo76Txt(505, 150, 'the isosceles trapezium', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(505, 176, 'is cyclic (7.4) — its diagonals', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(505, 202, 'are EQUAL: d² = AB·CD + BC·DA', 12.5, c76.ink, 'middle'))
  parts.push(geo76Txt(505, 228, '= 6·4 + 3·3 = 33', 12.5, c76.amber, 'middle'))
  parts.push(geo76Txt(505, 254, 'd = √33 ≈ 5.7445626', 12.5, c76.green, 'middle'))
  return geo76Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */
const geo76SolRect = (aria: string): string => {
  const parts: string[] = []
  const A: [number, number] = [90, 240], B: [number, number] = [330, 240], C: [number, number] = [330, 140], D: [number, number] = [90, 140]
  parts.push(geo76Circ(210, 190, 130, c76.mid, 2.2))
  parts.push(geo76Poly([A, B, C, D], c76.panel, 0.4, c76.ink, 2.6))
  parts.push(geo76Line(A[0], A[1], C[0], C[1], c76.amber, 2.4))
  parts.push(geo76Line(B[0], B[1], D[0], D[1], c76.orange, 2.4))
  parts.push(geo76Dot(A[0], A[1], c76.ink), geo76Dot(B[0], B[1], c76.ink), geo76Dot(C[0], C[1], c76.ink), geo76Dot(D[0], D[1], c76.ink))
  parts.push(geo76Txt(76, 256, 'A', 12, c76.ink, 'end'))
  parts.push(geo76Txt(344, 256, 'B', 12, c76.ink, 'start'))
  parts.push(geo76Txt(344, 130, 'C', 12, c76.ink, 'start'))
  parts.push(geo76Txt(76, 130, 'D', 12, c76.ink, 'end'))
  parts.push(geo76Txt(210, 258, 'AB = 12', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(348, 194, 'BC = 5', 12, c76.teal, 'start'))
  parts.push(geo76Txt(210, 128, 'CD = 12', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(72, 194, 'DA = 5', 12, c76.teal, 'end'))
  parts.push(geo76Txt(166.2, 220.2, 'AC = 13', 12, c76.amber, 'middle'))
  parts.push(geo76Txt(157.8, 181.1, 'BD = 13', 12, c76.orange, 'middle'))
  parts.push(geo76Txt(210, 342, '169 = 144 + 25 — Ptolemy IS Pythagoras', 12.5, c76.green, 'middle', '700'))
  return geo76Svg(460, 350, aria, parts)
}

const geo76SolPent = (aria: string): string => {
  const parts: string[] = []
  const cx = 230, cy = 180, R = 60 / (2 * Math.sin((36 * Math.PI) / 180))
  const A = geo76Pt(cx, cy, R, 90), B = geo76Pt(cx, cy, R, 18), C = geo76Pt(cx, cy, R, -54), D = geo76Pt(cx, cy, R, -126), E = geo76Pt(cx, cy, R, 162)
  parts.push(geo76Circ(cx, cy, R, c76.mid, 2.2))
  parts.push(geo76Poly([A, B, C, D, E], c76.panel, 0.3, c76.ink, 2.4))
  parts.push(geo76Poly([A, B, C, D], c76.panel2, 0.5, c76.amber, 2.2))
  parts.push(geo76Line(A[0], A[1], C[0], C[1], c76.amber, 2.4))
  parts.push(geo76Line(B[0], B[1], D[0], D[1], c76.orange, 2.4))
  parts.push(geo76Dot(A[0], A[1], c76.ink), geo76Dot(B[0], B[1], c76.ink), geo76Dot(C[0], C[1], c76.ink), geo76Dot(D[0], D[1], c76.ink), geo76Dot(E[0], E[1], c76.ink))
  parts.push(geo76Txt(230, 118, 'A', 12, c76.ink, 'middle'))
  parts.push(geo76Txt(290, 160, 'B', 12, c76.ink, 'start'))
  parts.push(geo76Txt(268, 234, 'C', 12, c76.ink, 'start'))
  parts.push(geo76Txt(192, 234, 'D', 12, c76.ink, 'end'))
  parts.push(geo76Txt(174, 160, 'E', 12, c76.ink, 'end'))
  parts.push(geo76Txt(246.7, 157.1, '1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(262, 193, '1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(230, 244, '1', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(234.5, 178.5, 'd', 12.5, c76.amber, 'middle', '700'))
  parts.push(geo76Txt(246.3, 202.5, 'd', 12.5, c76.orange, 'middle', '700'))
  parts.push(geo76Txt(236, 178.8, 'φ', 12, c76.teal, 'middle', '700'))
  parts.push(geo76Txt(360, 150, 'd · d = 1 + d', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(360, 174, 'd² − d − 1 = 0', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(360, 198, 'd = (1+√5)/2 = φ', 12.5, c76.amber, 'start'))
  parts.push(geo76Txt(360, 222, '= 1.6180340', 12.5, c76.green, 'start'))
  parts.push(geo76Txt(360, 254, 'side 2 → d = 2φ', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(360, 278, '= 3.2360680', 12.5, c76.green, 'start'))
  return geo76Svg(560, 350, aria, parts)
}

const geo76SolChase = (aria: string): string => {
  const parts: string[] = []
  const u = 36
  const cosB = 3 / 13, sinB = Math.sqrt(160) / 13
  const A: [number, number] = [110, 290], B: [number, number] = [110 + 6 * u, 290]
  const C: [number, number] = [B[0] - 4 * u * cosB, 290 - 4 * u * sinB]
  // D: |DA| = 5u, |DC| = 3u, opposite side of AC from B
  const AC = Math.hypot(C[0] - A[0], C[1] - A[1])
  const ux = (C[0] - A[0]) / AC, uy = (C[1] - A[1]) / AC
  const aF = (AC * AC + 25 * u * u - 9 * u * u) / (2 * AC)
  const hF = Math.sqrt(25 * u * u - aF * aF)
  const F: [number, number] = [A[0] + aF * ux, A[1] + aF * uy]
  const sideB = Math.sign((C[0] - A[0]) * (B[1] - A[1]) - (C[1] - A[1]) * (B[0] - A[0]))
  const D: [number, number] = [F[0] - sideB * hF * (-uy), F[1] - sideB * hF * ux]
  const O: [number, number] = [A[0] + 3 * u, 290 - (17 * Math.sqrt(10) / 40) * u]
  parts.push(geo76Circ(O[0], O[1], Math.sqrt(10.80625) * u, c76.faint, 2))
  parts.push(geo76Poly([A, B, C, D], c76.panel, 0.35, c76.ink, 2.6))
  parts.push(geo76Line(A[0], A[1], C[0], C[1], c76.amber, 2.6))
  parts.push(geo76Line(B[0], B[1], D[0], D[1], c76.orange, 2.6))
  parts.push(geo76Dot(A[0], A[1], c76.ink), geo76Dot(B[0], B[1], c76.ink), geo76Dot(C[0], C[1], c76.ink), geo76Dot(D[0], D[1], c76.ink))
  parts.push(geo76Txt(96, 306, 'A', 12, c76.ink, 'end'))
  parts.push(geo76Txt(340, 306, 'B', 12, c76.ink, 'start'))
  parts.push(geo76Txt(302, 138, 'C', 12, c76.ink, 'start'))
  parts.push(geo76Txt(180, 116, 'D', 12, c76.ink, 'end'))
  parts.push(geo76Txt(218, 308, 'AB = 6', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(346, 222, 'BC = 4', 12, c76.teal, 'start'))
  parts.push(geo76Txt(242.25, 115, 'CD = 3', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(94, 208, 'DA = 5', 12, c76.teal, 'end'))
  parts.push(geo76Txt(205, 205, 'AC ≈ 6.3971', 12, c76.amber, 'middle'))
  parts.push(geo76Txt(330, 190, 'BD ≈ 5.9402', 12, c76.orange, 'start'))
  parts.push(geo76Txt(380, 150, 'Ptolemy twice:', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(380, 174, 'AC·BD = 6·3 + 4·5 = 38', 12.5, c76.amber, 'start'))
  parts.push(geo76Txt(380, 198, 'cos B = 3/13', 12, c76.teal, 'start'))
  parts.push(geo76Txt(380, 222, 'AC² = 532/13', 12, c76.teal, 'start'))
  parts.push(geo76Txt(380, 246, 'BD² = 247/7', 12, c76.teal, 'start'))
  parts.push(geo76Txt(380, 278, 'AC ≈ 6.3971147', 12.5, c76.green, 'start'))
  parts.push(geo76Txt(380, 302, 'BD ≈ 5.9401780', 12.5, c76.green, 'start'))
  parts.push(geo76Txt(280, 375, 'two runs, one answer: the angle chase and Ptolemy agree to the digit', 12, c76.teal))
  return geo76Svg(560, 384, aria, parts)
}

const geo76SolFlex = (aria: string): string => {
  const parts: string[] = []
  const u = 30
  const sin60 = Math.sqrt(3) / 2
  const A: [number, number] = [80, 260], B: [number, number] = [80 + 4 * u, 260]
  const D: [number, number] = [A[0] + 3 * u * 0.5, 260 - 3 * u * sin60], C: [number, number] = [B[0] + 3 * u * 0.5, 260 - 3 * u * sin60]
  const Cp: [number, number] = [B[0], 260 - 3 * u], Dp: [number, number] = [A[0], 260 - 3 * u]
  parts.push(geo76Poly([A, B, Cp, Dp], c76.paper, 0.9, c76.faint, 1.8, '5 4'))
  parts.push(geo76Line(B[0], Cp[1], Cp[0], Cp[1], c76.faint, 1.8, '5 4'))
  parts.push(geo76Poly([A, B, C, D], c76.panel2, 0.5, c76.ink, 2.6))
  parts.push(geo76Line(A[0], A[1], C[0], C[1], c76.amber, 2.4))
  parts.push(geo76Line(B[0], B[1], D[0], D[1], c76.orange, 2.4))
  parts.push(geo76Dot(A[0], A[1], c76.ink), geo76Dot(B[0], B[1], c76.ink), geo76Dot(C[0], C[1], c76.ink), geo76Dot(D[0], D[1], c76.ink))
  parts.push(geo76Txt(66, 276, 'A', 12, c76.ink, 'end'))
  parts.push(geo76Txt(212, 276, 'B', 12, c76.ink, 'start'))
  parts.push(geo76Txt(258, 176, 'C', 12, c76.ink, 'start'))
  parts.push(geo76Txt(108, 196, 'D', 12, c76.ink, 'end'))
  parts.push(geo76Txt(140, 136, 'the cyclic flex: 25 = 25', 12, c76.green, 'middle'))
  parts.push(geo76Txt(200, 158, 'AC = √37 ≈ 6.0828', 12, c76.amber, 'middle'))
  parts.push(geo76Txt(186, 236, 'BD', 12, c76.orange, 'middle'))
  parts.push(geo76Txt(60, 300, 'BD = √13 ≈ 3.6056', 12, c76.orange, 'start'))
  parts.push(geo76Txt(360, 190, 'sides 4, 3, 4, 3:', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(360, 216, 'rectangle: 25 = 25', 12.5, c76.green, 'start'))
  parts.push(geo76Txt(360, 246, '60° flex:', 12.5, c76.ink, 'start'))
  parts.push(geo76Txt(360, 272, '21.9317122 < 25', 12.5, c76.red, 'start'))
  parts.push(geo76Txt(360, 300, 'equality iff cyclic', 12.5, c76.teal, 'start'))
  parts.push(geo76Txt(240, 320, 'the 60° flex: √37 · √13 = √481 ≈ 21.9317122 < 25', 12, c76.teal, 'middle'))
  return geo76Svg(580, 350, aria, parts)
}

/* ------------------------------------------------------------------ */
/* lesson object                                                       */
/* ------------------------------------------------------------------ */
export const lessonGeo706: Lesson = {
  id: 'geo-ptolemy-s-theorem',
  number: '7.6',
  title: 'Ptolemy\u2019s Theorem',
  concepts: ['Ptolemy\u2019s theorem', 'cyclic quadrilateral', 'cyclic order', 'diagonal product', 'golden ratio', 'chord engine', 'Ptolemy\u2019s inequality', 'sine-addition formula'],
  objectives: [
    'State Ptolemy\u2019s theorem for a cyclic quadrilateral and run it by hand on the rectangle witnesses (2 = 2 and 25 = 16 + 9)',
    'Reproduce the classical proof: construct E on AC with ∠ABE = ∠DBC, read off the two similar pairs, and add the two proportions',
    'Derive the golden identity φ² = 1 + φ from the regular pentagon, and run the chord engine c = 2R sin(θ/2) on a circle',
    'Watch Ptolemy deliver the sine-addition formula sin(a+b) = sin a cos b + cos a sin b on four points of the unit circle',
    'Apply Ptolemy\u2019s inequality AC·BD ≤ AB·CD + BC·DA, with equality exactly when the quadrilateral is cyclic',
  ],
  prerequisites: ['geo-cyclic-quadrilaterals', 'geo-similar-figures-same-shape-at-any-scale'],
  sources: ['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the statement                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The theorem: one crossing, two ways to multiply it' },
    {
      kind: 'para',
      text: 'Lesson 7.4 left you with a beautiful fact: a quadrilateral whose four vertices sit on one circle has its opposite angles summing to $180^\\circ$ — and a shortlist of exactly which quadrilaterals manage it (every rectangle, every isosceles trapezium, and a whole universe of others). This lesson asks the question that fact was preparing: does cyclicity force a NUMERICAL law on the four sides and two diagonals? The answer is the single most surprising identity in the school circle chapter, first stated by Claudius Ptolemy of Alexandria in the second century as the working engine of his chord tables. Take a cyclic quadrilateral $ABCD$, with the letters written in cyclic order around the circle, and multiply the two diagonals: $AC \\cdot BD$. Then multiply each pair of OPPOSITE sides and add: $AB \\cdot CD + BC \\cdot DA$. Ptolemy\u2019s theorem says the two numbers are exactly equal — not approximately, not generically, but identically, for every cyclic quadrilateral there is.',
    },
    {
      kind: 'para',
      text: 'Read the identity once more, slowly, because its shape is the whole lesson: the product of the two diagonals equals the SUM of two side products. A quadrilateral owns six distances — four sides and two diagonals — and Ptolemy\u2019s theorem is a rigid constraint knitting all six together: knowing any five, the sixth is forced. That has no analogue for a general quadrilateral: flex a non-cyclic quadrilateral and its diagonals slide continuously, obeying no fixed equation. Cyclicity is exactly the condition that freezes the flex, and the frozen law is Ptolemy\u2019s. Figure F1 draws the cast: the circle, the four points in cyclic order, the sides $a$, $b$, $c$, $d$ and the diagonals $p$, $q$, with the pairing $p \\cdot q = a \\cdot c + b \\cdot d$ displayed — side $a$ pairs against side $c$ (they do not share a vertex), side $b$ against side $d$, and the diagonal product sits on the other side of the equation balancing them both.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the statement census. Four points A, B, C, D on one circle in cyclic order; the sides a = AB, b = BC, c = CD, d = DA and the diagonals p = AC (amber) and q = BD (orange). Ptolemy\u2019s pairing: p · q = a · c + b · d. On this seat the engine measures AB = DA = √2 ≈ 1.4142136, BC ≈ 1.2855752, CD ≈ 1.5320889, AC ≈ 1.9923894 and BD = 2 (a diameter): 1.9923894 × 2 = 3.9847788 = 2.1667009 + 1.8180779, to the last digit.',
      svg: geo76Statement('Cyclic quadrilateral A, B, C, D on a circle with sides a, b, c, d labelled and diagonals p and q drawn; the statement reads diagonal product p q equals a c plus b d.'),
    },
    {
      kind: 'para',
      text: 'One warning before any celebrating: the identity is married to the CYCLIC ORDER. The theorem as stated wants the vertices named in their order around the circle — $A$, then $B$, then $C$, then $D$ — so that $AC$ and $BD$ genuinely are the diagonals (the chords that cross inside) and $AB$, $BC$, $CD$, $DA$ genuinely are the sides. Name the same four points in a scrambled order and the same sentence becomes false: the products pair the wrong chords against each other. Every exercise in this lesson hands you the vertices in cyclic order, and every figure draws them that way; when a later chapter hands you four points in some other order, the first move is always to relabel them around the circle before reaching for Ptolemy. This is the same discipline as reading a fraction\u2019s numerator before its denominator: the order is not decoration, it is part of the data.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Ptolemy\u2019s theorem (cyclic quadrilateral)',
      text: 'If $ABCD$ is a cyclic quadrilateral (four concyclic points, named in cyclic order), then $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA$: the product of the diagonals equals the sum of the products of the two pairs of opposite sides. The engine\u2019s generic witness, measured on the circle of Figure F1: $1.9923894 \\times 2 = 3.9847788$ on the left and $1.4142136 \\times 1.5320889 + 1.4142136 \\times 1.2855752 = 2.1667009 + 1.8180779 = 3.9847788$ on the right — equal to seven decimal places, as they must be identically.',
    },
    {
      kind: 'para',
      text: 'Why should you care about one more quadrilateral identity, when Lesson 7.4 already banked the opposite-angles law and Brahmagupta\u2019s area formula? Because Ptolemy\u2019s theorem is not one more law — it is the LOOM that weaves the others together, and before this lesson ends it will have done three jobs at once. On rectangles it collapses into Pythagoras\u2019 theorem, giving you a two-second sanity check you can run in your head. On the regular pentagon it DERIVES the golden ratio, the famous number $\\varphi = 1.6180340$, from nothing but four vertices and one multiplication. And on the unit circle it becomes the sine-addition formula from trigonometry — the identity this book\u2019s future trigonometry volume will ask you to memorise, here EARNED from a quadrilateral you can draw. One theorem, three faces, and a proof you can carry in your head. Here is the route: Section 2 checks the theorem on the two rectangles everyone owns; Section 3 proves it; Section 4 cashes it for the golden ratio; Section 5 runs it as a chord engine and watches the sine-addition formula fall out; Section 6 states the inequality that governs every NON-cyclic quadrilateral; Section 7 drills the registers — the diagonal chase, the Brahmagupta handshake, and the doorstep to trigonometry.',

    },

    {
      kind: 'callout',
      tone: 'historical',
      title: 'Claudius Ptolemy and the chord table',
      text: 'The theorem takes its name from Claudius Ptolemy of Alexandria (c. 100–170 CE), who deployed it in Book I of the Almagest to build a table of chords at half-degree steps — the most accurate trigonometric table the ancient world produced, and the ancestor of every sine table printed since. Ptolemy likely inherited the result from Hipparchus (c. 150 BCE), whose own chord table is lost; and the mathematician-king Al-Mu’taman ibn Hud rediscovered the proof independently in eleventh-century Zaragoza, a millennium later. The equal-chords-in-equal-circles machinery the proof runs on is standard Greek circle geometry — the same NCERT Grade 9 circle chapter this lesson grows from. History\u2019s verdict: the theorem was never a museum piece. It was a working engine for star catalogues, navigation and eclipse prediction — exactly the computing role Section 5 hands back to it.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the rectangle rehearsals                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two rectangle rehearsals: the checks you can run in your head' },
    {
      kind: 'para',
      text: 'Before proving anything, watch the theorem work on the two shapes everyone already owns. The unit square is the cheapest cyclic quadrilateral there is: its four vertices sit on the circle through them (Lesson 7.4 proved every rectangle cyclic), its sides are all $1$, and its diagonals both measure $\\sqrt{2}$ — the diagonal of a unit square, the number Pythagoras hands over immediately. Run Ptolemy: the diagonal product reads $\\sqrt{2} \\cdot \\sqrt{2} = 2.0000000$; the side products read $AB \\cdot CD + BC \\cdot DA = 1 \\cdot 1 + 1 \\cdot 1 = 2$. Two, and two — EQUAL, and the equality is not a coincidence of the drawing: the engine recomputed it symbolically before this prose was allowed to stand. The circumcircle itself is worth naming: its centre is the square\u2019s centre and its radius is half the diagonal, $\\sqrt{2}/2 \\approx 0.7071068$ — the rectangle census of Lesson 7.4, seen again from the Ptolemy side.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the unit-square check. The square of side 1 on its circumcircle (radius √2/2 ≈ 0.7071068), diagonals √2 ≈ 1.4142136 drawn: the diagonal product √2 · √2 = 2 and the side products 1 · 1 + 1 · 1 = 2 — both readings give exactly 2.',
      svg: geo76Square('Unit square A B C D on its circumcircle with both diagonals drawn; the diagonal product reads 2 and the opposite-side products also sum to 2, so Ptolemy holds with equality.'),
    },
    {
      kind: 'para',
      text: 'The 3×4 rectangle runs the same rehearsal with less symmetric numbers — always the honest second test. Its diagonals both measure $\\sqrt{4^2 + 3^2} = 5$ by Pythagoras, so the diagonal product is $5 \\cdot 5 = 25$. The opposite-side products are $AB \\cdot CD + BC \\cdot DA = 4 \\cdot 4 + 3 \\cdot 3 = 16 + 9 = 25$. Again EQUAL — and here the deeper pattern steps out of the arithmetic. Write the two readings side by side: Ptolemy says $d \\cdot d = w \\cdot w + h \\cdot h$ for a $w \\times h$ rectangle with diagonal $d$, and that is PYTHAGORAS\u2019 THEOREM wearing Ptolemy\u2019s clothes. The diagonal identity you have used since Chapter 2 is the special case of Ptolemy\u2019s theorem in which the quadrilateral is a rectangle — because in a rectangle the diagonals are equal, so the diagonal product degenerates to a square, and the two opposite-side products degenerate to the two leg-squares. Pythagoras is not merely consistent with Ptolemy; it is Ptolemy, restricted to the cyclic quadrilaterals with the most symmetry.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the 3×4 rectangle. Both diagonals 5 (Pythagoras), circumradius 2.5 = half the diagonal: the diagonal product 5 · 5 = 25 against the side products 4 · 4 + 3 · 3 = 16 + 9 = 25. On a rectangle, Ptolemy\u2019s identity IS the diagonal identity AC² = AB² + BC².',
      svg: geo76Rect34('Rectangle A B C D four by three on its circumcircle with both diagonals of length five; the diagonal product 25 equals sixteen plus nine from the side squares, so Ptolemy reduces to Pythagoras.'),
    },
    {
      kind: 'derivation',
      title: 'Why Ptolemy on a rectangle is Pythagoras',
      statement: 'Claim: for a rectangle with sides $w$, $h$ and diagonal $d$, Ptolemy\u2019s identity reads $d^2 = w^2 + h^2$ — the theorem of Chapter 2 recovered as a special case.',
      steps: [
        {
          label: 'List the six distances',
          formula: 'AB = CD = w,\\; BC = DA = h,\\; AC = BD = d',
          explanation: 'A rectangle\u2019s opposite sides are equal, and so are its diagonals (congruent triangles $\\triangle ABC$ and $\\triangle BAD$, or the symmetry through the centre — Lesson 7.4\u2019s rectangle census).',
        },
        {
          label: 'Substitute into Ptolemy',
          formula: 'd \\cdot d = w \\cdot w + h \\cdot h',
          explanation: 'The diagonal product collapses to $d^2$ because both diagonals measure $d$, and each opposite-side product collapses to a single side squared.',
        },
        {
          label: 'Recognise the guest',
          formula: 'd^2 = w^2 + h^2',
          explanation: 'This is exactly Pythagoras\u2019 theorem for the right triangle cut off by the diagonal — so the NEW theorem reproduces the OLD one verbatim on every rectangle. That is what a good generalisation looks like: nothing you trusted is lost.',
        },
        {
          label: 'Read the radius bonus',
          explanation: 'The circumradius of any rectangle is half its diagonal ($R = d/2$: the centre is the diagonal midpoint, Lesson 7.4), so the 3×4 rectangle rides a circle of radius $2.5$ and the unit square one of radius $\\sqrt{2}/2 \\approx 0.7071068$.',
        },
      ],
      result: 'On every rectangle, Ptolemy\u2019s identity $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA$ becomes $d^2 = w^2 + h^2$: Pythagoras is the rectangle-shaped shadow of Ptolemy\u2019s theorem.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — two rectangle drills, worked by the engine\u2019s book',
      steps: [
        'The 5×12 rectangle: the diagonal is $\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$, so Ptolemy\u2019s diagonal product is $13 \\cdot 13 = 169$.',
        'The side products: $5 \\cdot 5 + 12 \\cdot 12 = 25 + 144 = 169$ — equal, and the circumradius is $13/2 = 6.5$.',
        'The 6×8 rectangle: the diagonal is $\\sqrt{36 + 64} = 10$, the diagonal product $100$, the side products $36 + 64 = 100$ — equal again, circumradius $5$.',
        'The habit being built: on ANY rectangle you never need Ptolemy\u2019s full machinery — Pythagoras and the half-diagonal radius settle everything — but running Ptolemy on rectangles is the cheapest way to keep the identity\u2019s SHAPE in your fingers.',
        'The audit that catches slips: the two legs must land on OPPOSITE sides of the equation, and the diagonal product must be a SQUARE of the diagonal. If your reading gives $25 + 144$ against $169$ with the 5 and 12 swapped into the diagonal product, the census fails and the relabelling is wrong.',
      ],
      answer: '5×12: 169 = 25 + 144 with R = 6.5; 6×8: 100 = 36 + 64 with R = 5 — Ptolemy = Pythagoras on both',
    },

    {
      kind: 'para',
      text: 'A word on the culture of checking, because the rectangles teach it better than the proof does. Ptolemy\u2019s theorem is a COVENANT between the figure and the arithmetic: if the four points really are concyclic, the two readings MUST agree — so whenever a problem tells you a quadrilateral is cyclic, the identity doubles as a free self-audit. Compute the diagonal product AND the side products; if they disagree by more than rounding, somebody has mislabelled the vertices, misread a side, or invented a cyclicity that was never given. The rectangle drills make the audit mechanical (both readings are squares of familiar numbers), which is precisely why this lesson runs them first: a check you can execute in ten seconds is a check you will actually execute under exam pressure. The same habit scales up — the 6-4-3-5 chase of Section 7 ends with Ptolemy auditing the supplementary-angle run, and the 5-6-7-8 handshake ends with $83^2 = 6889$ closing the case.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the proof                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The proof: one constructed point, two similar pairs, one addition' },
    {
      kind: 'para',
      text: 'The classical proof is a single construction long, and every ingredient is a theorem you already own from Lessons 7.2 and 7.4 plus the similarity engine of Chapter 6. Given the cyclic quadrilateral $ABCD$ (cyclic order), mark the point $E$ on the diagonal $AC$ that makes the angle $\\angle ABE$ equal to the angle $\\angle DBC$. Why does such a point exist? At vertex $B$ the two rays $BA$ and $BC$ form the interior angle $\\angle ABC$, and the ray $BD$ lies inside it (both $D$ and the diagonal region are on the same side); the angle $\\angle DBC$ is therefore strictly smaller than $\\angle ABC$, so the ray from $B$ obtained by turning from $BA$ toward $BC$ through exactly $\\angle DBC$ lands strictly inside the angle — and since $AC$ runs across the whole angle from $A$ to $C$, that ray must cross the diagonal at a point $E$ strictly between $A$ and $C$. On Figure F4\u2019s seat the engine measures $\\angle DBC = 50^\\circ$, constructs the copy at $B$, and finds $E$ about 54% of the way along $AC$ from $A$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the proof construction. E on AC with ∠ABE = ∠DBC (both 50°, marked red): △ABE ~ △DBC (amber ticks on AB and DB) and △ABD ~ △EBC (green ticks on AD and EC), the same-segment pairs 40° and 45° marked green. Adding the two proportions gives AB·CD + AD·BC = DB·(AE + EB) = DB · AC.',
      svg: geo76Proof('Proof figure: cyclic quadrilateral with constructed point E on diagonal AC making angle A B E equal to angle D B C at fifty degrees; triangles A B E and D B C shaded amber, triangles A B D and E B C ticked green; the addition gives Ptolemy.'),
    },
    {
      kind: 'para',
      text: 'Now read the two similar-triangle pairs off the figure — this is exactly the same-segment law of Lesson 7.2 doing the angle bookkeeping. FIRST PAIR: $\\triangle ABE$ and $\\triangle DBC$ share the constructed angle $\\angle ABE = \\angle DBC$, and they share a second equality for free: $\\angle BAE = \\angle BDC$, because both are inscribed angles standing on the same chord $BC$ from the same segment (the engine measures both at $40^\\circ$ on this seat). Two angles: similar by AA. SECOND PAIR: $\\triangle ABD$ and $\\triangle EBC$ — here the constructed equality needs one small nudge: since $\\angle ABE = \\angle DBC$, adding the common angle $\\angle EBD$ to both sides of that equation (or subtracting it, depending which side of $BD$ the ray $BE$ lands) leaves $\\angle ABD = \\angle EBC$; and the second equality is again free, $\\angle ADB = \\angle ECB$, both inscribed on the same chord $AB$ (measured $45^\\circ$ each). Two angles: similar by AA. Every angle on the figure is now an engine number: 50, 50, 40, 40, 45, 45.',
    },
    {
      kind: 'derivation',
      title: 'Ptolemy\u2019s theorem, proved in four moves',
      statement: 'Claim: for a cyclic quadrilateral $ABCD$ in cyclic order, $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA$.',
      steps: [
        {
          label: 'Construct E and the first proportion',
          formula: '\\triangle ABE \\sim \\triangle DBC \\;\\Rightarrow\\; \\frac{AB}{DB} = \\frac{AE}{DC}',
          explanation: 'AA by the constructed angle and the same-segment angle on chord $BC$. Cross-multiplying the ratio of the sides opposite the equal angles: $AB \\cdot CD = DB \\cdot AE$. On the figure\u2019s seat the engine measures all three ratios at $0.7071068 = 1/\\sqrt{2}$, to nine decimal places.',
        },
        {
          label: 'The second proportion',
          formula: '\\triangle ABD \\sim \\triangle EBC \\;\\Rightarrow\\; \\frac{AD}{EC} = \\frac{BD}{BC}',
          explanation: 'AA by the construction-plus-common-angle equality and the same-segment angle on chord $AB$. Cross-multiplying: $AD \\cdot BC = BD \\cdot EC$. The engine\u2019s measured ratios: $1.5557238$ on all three sides of the proportion.',
        },
        {
          label: 'Add the two products',
          formula: 'AB \\cdot CD + AD \\cdot BC = BD \\cdot AE + BD \\cdot EC = BD(AE + EC)',
          explanation: 'Factor the right side: both terms carry the factor $BD$. What remains inside the bracket is the whole reason $E$ was placed on $AC$: the two pieces $AE$ and $EC$ reassemble the diagonal.',
        },
        {
          label: 'Close with E on AC',
          formula: 'AE + EC = AC \\;\\Rightarrow\\; AB \\cdot CD + BC \\cdot DA = AC \\cdot BD',
          explanation: 'Since $E$ lies ON the segment $AC$, the pieces sum to the whole: the bracket collapses to $AC$, and the equation is Ptolemy\u2019s theorem exactly. The engine\u2019s seat check: $2.1667009 + 1.8180779 = 3.9847788 = 2 \\times 1.9923894$, where the last factor 2 is the diameter $BD$.',
        },
      ],
      result: 'Ptolemy\u2019s theorem: one point constructed on the diagonal, two AA similarities, one factoring, one collapse — $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA$, earned from Lesson 7.2\u2019s same-segment law alone.',
    },
    {
      kind: 'para',
      text: 'Two honest remarks about the machinery. First, the proof never used the OPPOSITE-ANGLES law of Lesson 7.4 directly — it used the same-segment law twice, which is the deeper engine underneath that law; the two lessons are two readings of one circle fact. Second, the proof quietly shows WHY the theorem needs cyclicity: both similar pairs are powered by inscribed angles agreeing on shared chords, and inscribed angles agree only when their vertices sit on the same arc. Break cyclicity — nudge one vertex off the circle — and one of the two pairs stops being similar; the two proportions fail together, and the equality decays into the inequality of Section 6. Nothing in mathematics is free: the equality was purchased with the circle, and the proof displays the receipt.',
    },
    {
      kind: 'para',
      text: 'A third remark, for the careful reader: the constructed point E is UNIQUE, and saying why sharpens the whole argument. At vertex B there is exactly one ray inside angle ABC making the angle $\\angle ABE$ equal to the fixed angle $\\angle DBC$ (rays through a point are ordered by their direction, so the rotation that creates the prescribed angle lands on exactly one ray), and a ray crossing the interior of a triangle meets the opposite side exactly once — so E exists, is unique, and splits AC into pieces AE and EC that belong to the construction alone. Notice also what the proof does NOT need: no side lengths, no angle values, no coordinates. It is pure incidence and similarity — four points on a circle, one clever extra point, and the algebra of proportions. That poverty of hypotheses is the theorem\u2019s strength: every cyclic quadrilateral in existence, from the square to the lopsided, is served by the same four moves.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the pentagon and the golden ratio                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The regular pentagon: Ptolemy derives the golden ratio' },
    {
      kind: 'para',
      text: 'Now point the theorem at the most storied polygon in geometry. A regular pentagon of side 1 has, besides its five sides, five diagonals — the chords skipping one vertex — and all five diagonals share one length; call it $d$. Ptolemy\u2019s theorem computes $d$ with almost no work. Take the four CONSECUTIVE vertices $A$, $B$, $C$, $D$ of the pentagon. Three of the quadrilateral\u2019s sides are pentagon sides: $AB = BC = CD = 1$. Its fourth side $DA$ is a pentagon diagonal, so $DA = d$. And its two diagonals $AC$ and $BD$ are pentagon diagonals too, so $AC = BD = d$. One application of Ptolemy: $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA$ reads $d \\cdot d = 1 \\cdot 1 + 1 \\cdot d$, that is, $d^2 = 1 + d$. The engine runs the coordinates — circumradius $1/(2\\sin 36^\\circ) \\approx 0.8506508$, diagonal measured $1.6180340$ — and confirms the identity $d^2 = 1 + d$ to twelve decimal places before any algebra is trusted.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the regular pentagon of side 1 on its circle (R ≈ 0.8506508 at unit side; drawn at side 90 px, R ≈ 76.5585728 px). The four consecutive vertices A, B, C, D (the 7.4 isosceles trapezium, BC ∥ AD) carry Ptolemy\u2019s reading φ · φ = 1 · 1 + 1 · φ: the diagonal d satisfies d² = 1 + d, so d = φ = (1+√5)/2 = 1.6180340 and φ² = 2.6180340.',
      svg: geo76Pentagon('Regular pentagon of side one with the trapezium of four consecutive vertices shaded and both diagonals drawn; Ptolemy forces d squared equals one plus d, so the diagonal is the golden ratio 1.6180340.'),
    },
    {
      kind: 'derivation',
      title: 'The golden identity, earned geometrically',
      statement: 'Claim: the diagonal $d$ of the unit regular pentagon satisfies $d^2 = 1 + d$, hence $d = \\varphi = \\tfrac{1+\\sqrt{5}}{2} = 1.6180340$ — the golden ratio — and $\\varphi^2 = 1 + \\varphi = 2.6180340$.',
      steps: [
        {
          label: 'Ptolemy on four consecutive vertices',
          formula: 'd \\cdot d = 1 \\cdot 1 + 1 \\cdot d',
          explanation: 'The quadrilateral $ABCD$ has sides $1, 1, 1, d$ and diagonals $d, d$ — every one of the six distances is either a side or a diagonal of the pentagon, so the equation contains exactly one unknown.',
        },
        {
          label: 'Solve the quadratic honestly',
          formula: 'd^2 - d - 1 = 0 \\;\\Rightarrow\\; d = \\frac{1 \\pm \\sqrt{5}}{2}',
          explanation: 'The quadratic formula applies; the negative root $\\tfrac{1 - \\sqrt{5}}{2} \\approx -0.6180340$ is rejected because $d$ is a LENGTH, so $d = \\tfrac{1+\\sqrt{5}}{2} = 1.6180340$.',
        },
        {
          label: 'Name the number',
          formula: '\\varphi = \\tfrac{1+\\sqrt{5}}{2},\\qquad \\varphi^2 = 1 + \\varphi',
          explanation: 'This is the DEFINING identity of the golden ratio: subtracting $\\varphi$ from $\\varphi^2$ leaves exactly 1. The engine checks $\\varphi^2 = 2.6180340 = 1 + 1.6180340$ to floating precision — an algebraic fact the pentagon just handed over geometrically, no quadratic formula in sight until we chose to solve.',
        },
        {
          label: 'Why the quad was a trapezium',
          explanation: 'The quadrilateral of four consecutive vertices is precisely Lesson 7.4\u2019s isosceles trapezium — the engine verifies $BC \\parallel AD$ from the coordinates (cross product zero) with legs $AB = CD = 1$ — so its cyclicity was guaranteed by 7.4 before Ptolemy was ever invoked. Two lessons, one figure.',
        },
      ],
      result: 'The diagonal of the unit regular pentagon is $\\varphi = 1.6180340$, and Ptolemy\u2019s theorem ON the pentagon IS the golden identity $\\varphi^2 = 1 + \\varphi$ — the number the Renaissance called divine, delivered by one multiplication across a trapezium.',
    },
    {
      kind: 'para',
      text: 'The golden identity has a famous picture, and Ptolemy has already earned it for you. Cut a square off a $\\varphi \\times 1$ rectangle: the remainder measures $(\\varphi - 1) \\times 1$. Is the remainder shaped like the original? The original\u2019s ratio is $\\varphi/1 = \\varphi$; the remainder\u2019s ratio is $1/(\\varphi - 1)$ — and the golden identity $\\varphi^2 = 1 + \\varphi$ rearranges to $\\varphi(\\varphi - 1) = 1$, giving $1/(\\varphi - 1) = \\varphi$. SAME RATIO: the remainder is a smaller copy of the original, which is why cutting the square off again and again never ends — the spiral door of Figure F6. The engine pins the decimals: $\\varphi - 1 = 0.6180340 = 1/\\varphi$, both readings of the same fact. What Ptolemy adds to this familiar story is the PROVENANCE: the ratio $\\varphi$ is not a numerological accident of a rectangle someone drew, it is FORCED by five equal chords around a circle, and the forcing machine is this lesson\u2019s theorem.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the golden-rectangle handshake. The φ × 1 rectangle (drawn 242.7051 × 150 px) with the 1 × 1 square cut off: the residual (φ − 1) × 1 = 0.6180340 × 1 is similar to the original, since φ/1 = 1/(φ − 1) = φ — the endless spiral door, and the geometric face of φ² = 1 + φ.',
      svg: geo76Golden('Golden rectangle phi by one with a unit square cut off; the remaining strip is similar to the original rectangle, illustrating phi squared equals one plus phi.'),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — pentagon diagonals at other side lengths',
      steps: [
        'Scaling first: a regular pentagon of side $s$ has diagonal $d = \\varphi s$, because similarity multiplies every chord by the same factor (Chapter 6\u2019s engine).',
        'Side $s = 2$: the diagonal is $2\\varphi = 3.2360680$; Ptolemy on four consecutive vertices reads $(2\\varphi)^2 = 2 \\cdot 2 + 2 \\cdot 2\\varphi$, that is $4\\varphi^2 = 4 + 4\\varphi$ — the unit identity $\\varphi^2 = 1 + \\varphi$ multiplied through by 4.',
        'Side $s = 3$: the diagonal is $3\\varphi = 4.8541020$, and Ptolemy reads $9\\varphi^2 = 9 + 9\\varphi$ — checked by the engine to nine decimals.',
        'The working rule: NEVER re-derive $\\varphi$ per exercise. Solve $d^2 = 1 + d$ once, remember $\\varphi = 1.6180340$, and scale.',
      ],
      answer: 'side 2 → diagonal 2φ ≈ 3.2360680; side 3 → diagonal 3φ ≈ 4.8541020 — the golden identity scales linearly',
    },

    /* -------------------------------------------------------------- */
    /* 5. the chord engine and the sine-addition formula              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The chord engine: Ptolemy turns into trigonometry' },
    {
      kind: 'para',
      text: 'Everything so far ran on specific quadrilaterals. Now do what Ptolemy himself did in the Almagest: let the four points roam the UNIT circle and watch the theorem stop being a statement about one figure and become a statement about the sine function. The instrument is the chord engine. A chord subtending a central angle $\\theta$ in a circle of radius $R$ has length $c = 2R\\sin(\\theta/2)$: drop the perpendicular from the centre to the chord, bisect the angle, and read the right triangle — half the chord is $R\\sin(\\theta/2)$ (Figure F7). The engine sweeps $\\theta$ from $5^\\circ$ to $355^\\circ$ in $5^\\circ$ steps and confirms the formula at all seventy-one positions to twelve decimals. The scale-setting witness is the hexagon: a central angle of $60^\\circ$ gives $c = 2R\\sin 30^\\circ = R$ — the inscribed hexagon\u2019s side EQUALS the radius, exactly as Lesson 7.1\u2019s hexagon promised. Then $90^\\circ$ gives $\\sqrt{2}R \\approx 1.4142136R$ (the square\u2019s side), $120^\\circ$ gives $\\sqrt{3}R \\approx 1.7320508R$ (the triangle\u2019s side), and $180^\\circ$ gives the diameter $2R$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the chord engine. The chord c subtending central angle θ in the circle of radius R: half-chord = R sin(θ/2), so c = 2R sin(θ/2). The hexagon witness: central 60° → c = 2R sin 30° = R — six chords of length R close into the inscribed hexagon.',
      svg: geo76Chord('Unit circle with two radii separated by sixty degrees and the chord between their endpoints drawn; the perpendicular from the centre bisects the chord, and the table lists chords for sixty, ninety, one-twenty and one-eighty degrees.'),
    },
    {
      kind: 'table',
      caption: 'The chord census on the circle of radius R — the values Ptolemy tabulated by hand in the second century',
      head: ['Central angle θ', 'Chord c = 2R sin(θ/2)', 'The polygon it builds'],
      rows: [
        ['60°', 'R', 'the regular hexagon: side equals radius'],
        ['90°', '√2 R ≈ 1.4142136 R', 'the inscribed square'],
        ['120°', '√3 R ≈ 1.7320508 R', 'the inscribed equilateral triangle'],
        ['180°', '2R', 'the diameter, the longest chord'],
      ],
    },
    {
      kind: 'para',
      text: 'Now run Ptolemy with the engine. Place four points on the unit circle ($R = 1$, so every chord is its own half-angle sine doubled) at angles $0^\\circ$, $a$, $a + b$ and $-b$ — the fourth point placed BEFORE the first, splitting the circle into the honest single-gap setup: from $-b$ up to $0$ is one gap of size $b$, from $0$ to $a$ a gap of size $a$, from $a$ to $a+b$ another gap of size $b$. The pinned witness takes $a = 30^\\circ$, $b = 60^\\circ$: points at $0^\\circ$, $30^\\circ$, $90^\\circ$, $-60^\\circ$ (Figure F8). The chord engine reads all six distances: $AB = 2\\sin 15^\\circ \\approx 0.5176381$; $BC = 2\\sin 30^\\circ = 1$; $CD = 2\\sin 75^\\circ \\approx 1.9318517$; $DA = 2\\sin 30^\\circ = 1$; and both diagonals $AC = BD = 2\\sin 45^\\circ = \\sqrt{2} \\approx 1.4142136$. Ptolemy multiplies: $AC \\cdot BD = \\sqrt{2} \\cdot \\sqrt{2} = 2.0000000$, while $AB \\cdot CD + BC \\cdot DA = (2\\sin 15^\\circ)(2\\sin 75^\\circ) + 1 \\cdot 1 = 1.0000000 + 1 = 2$ — EQUAL, exactly, the product $(2\\sin 15^\\circ)(2\\sin 75^\\circ)$ being 1 to the last float bit.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the sine-addition witness. Four points at 0°, 30°, 90°, −60° on the unit circle; Ptolemy\u2019s quadrilateral inscribed with both diagonals √2. The readings: AC · BD = 2 and AB · CD + BC · DA = 1 + 1 = 2 — and dividing by 4 turns the identity into sin(a+b) = sin a cos b + cos a sin b: here sin 90° = 1 = 0.25 + 0.75.',
      svg: geo76Sine('Unit circle with four points at zero, thirty, ninety and minus sixty degrees; quadrilateral and both diagonals drawn with chord labels two sine fifteen, two sine thirty, two sine seventy-five; the products give two equals one plus one and the sine addition identity.'),
    },
    {
      kind: 'derivation',
      title: 'Ptolemy delivers the sine-addition formula',
      statement: 'Claim: for angles $a$, $b$ with $a + 2b < 180^\\circ$, Ptolemy on the diameter seat $C(-2b)$, $A(0^\\circ)$, $B(2a)$, $D(180^\\circ)$ reads $\\sin(a+b) = \\sin b \\cos a + \\sin a \\cos b$.',
      steps: [
        {
          label: 'Read the six chords',
          formula: 'CB = 2\\sin(a+b),\\; CA = 2\\sin b,\\; AB = 2\\sin a,\\; BD = 2\\cos a,\\; DC = 2\\cos b,\\; AD = 2',
          explanation: 'The chord engine at $R = 1$: $CA$ subtends $2b$, $AB$ subtends $2a$, $BD$ subtends $180^\\circ - 2a$ so $BD = 2\\sin(90^\\circ - a) = 2\\cos a$, and $DC$ subtends $180^\\circ + 2b$, whose half-angle sine is $\\sin(90^\\circ + b) = \\cos b$. The diameter $AD$ is the one side that is not a chord formula: $AD = 2$ exactly.',
        },
        {
          label: 'Apply Ptolemy',
          formula: 'CB \\cdot AD = CA \\cdot BD + AB \\cdot DC',
          explanation: 'The quadrilateral $C, A, B, D$ is inscribed in cyclic order (C before A, B before the antipode D), so the theorem applies verbatim: diagonal product left, opposite-side products right.',
        },
        {
          label: 'Substitute and divide by 4',
          formula: '2\\sin(a+b) \\cdot 2 = 2\\sin b \\cdot 2\\cos a + 2\\sin a \\cdot 2\\cos b',
          explanation: 'Every term carries the factor 4; dividing it out leaves a clean statement about sines and cosines only — the geometry has left the room and trigonometry remains.',
        },
        {
          label: 'Recognise the formula',
          formula: '\\sin(a+b) = \\sin b \\cos a + \\sin a \\cos b',
          explanation: 'The SINE-ADDITION FORMULA. The engine verifies it at five $(a, b)$ pairs geometrically (Ptolemy from raw coordinates) and then across the whole $5^\\circ$ grid up to $85^\\circ$: one hundred and thirty-six pairs, all exact to $10^{-12}$. The witness $a = 30^\\circ$, $b = 60^\\circ$: $\\sin 90^\\circ = 1 = \\sin 30^\\circ \\cos 60^\\circ + \\cos 30^\\circ \\sin 60^\\circ = 0.5 \\cdot 0.5 + (\\sqrt{3}/2)(\\sqrt{3}/2) = 0.25 + 0.75 = 1$.',
        },
      ],
      result: 'Ptolemy\u2019s theorem on the unit circle IS the sine-addition formula $\\sin(a+b) = \\sin a \\cos b + \\cos a \\sin b$ — the first of the addition formulas of trigonometry, proved here by quadrilateral instead of by unit-circle projections.',
    },
    {
      kind: 'para',
      text: 'Pause on what just happened, because it is the intellectual climax of the circle chapter. A fact about four points on a circle became a fact about the sine of a SUM — the identity that generates the wave addition of physics, the compound-angle tables of navigation, the entire business of Chapter 2\u2019s transversal census reborn in trigonometric clothing. Ptolemy did not merely know the theorem that bears his name; he USED it as a computing engine, tabulating chords at half-degree steps for his star catalogue — the ancestor of every sine table ever printed. When your future trigonometry volume states $\\sin(a+b) = \\sin a \\cos b + \\cos a \\sin b$ and asks you to memorise it, you may instead remember where it comes from: a diameter, two constructed angles, and one honest multiplication around a circle. The promise this book makes: the trigonometry volume will GENERALIZE this identity (the addition formulas for cosine and tangent follow from the same engine), and nothing there will be new in kind — only new in notation.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One theorem, three faces',
      text: 'Ptolemy\u2019s theorem wears three costumes in this lesson, and the costume change is the education. On the RECTANGLE it is Pythagoras ($25 = 16 + 9$): the diagonal identity, the first theorem you ever proved. On the PENTAGON it is the golden identity ($\\varphi^2 = 1 + \\varphi$): the definition of $\\varphi = 1.6180340$, forced by five equal chords. On the UNIT CIRCLE it is the sine-addition formula ($1 = 0.25 + 0.75$ at the witness $30^\\circ + 60^\\circ$): the doorway to all of trigonometry. When a single statement powers three islands of mathematics, it is not a curiosity — it is structure, and structures are what this book exists to hand you.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the inequality                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Ptolemy\u2019s inequality: equality iff cyclic' },
    {
      kind: 'para',
      text: 'What happens to a quadrilateral that FAILS the cyclic test? The equality cannot survive — but it does not collapse into chaos. For EVERY quadrilateral, cyclic or not, the diagonal product never exceeds the sum of the opposite-side products: $AC \\cdot BD \\leq AB \\cdot CD + BC \\cdot DA$, with EQUALITY exactly when the four points are concyclic (in cyclic order). That is Ptolemy\u2019s INEQUALITY, and the engine proves the bound the modern way — by brute force: 2000 random convex quadrilaterals were sampled, and not one exceeded the bound (all 2000 strictly below), while 2000 random concyclic quadruples landed on EQUALITY every time. The geometry behind the bound is the straight-path principle: among all paths from one point to another, the straight segment is shortest; applying it to the two triangles built on the diagonal (or, classically, inverting the quadrilateral in a circle centred at one vertex) turns Ptolemy\u2019s equation into the triangle inequality — the cyclic case is precisely the case where the flex wastes no length, the maximal case, the one Lesson 7.4 already singled out as the maximum-area flex.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the inequality, both readings. LEFT: the unit square on its circle — the cyclic flex, product √2 · √2 = 2 = 1 + 1, EQUALITY. RIGHT: the same four sides 1, 1, 1, 1 flexed to the 60° rhombus (7.4\u2019s counterexample): diagonals √3 ≈ 1.7320508 and 1, product √3 < 2, STRICT — the circle through A, B, C (dashed) has its centre AT D (red dot), so D is the one point that cannot join.',
      svg: geo76Ineq('Two panels: the unit square on its circle with equality two equals two, and the same four sides flexed to a sixty degree rhombus whose diagonal product is strictly less than two; the dashed circle through three vertices has its centre at the fourth.'),
    },
    {
      kind: 'para',
      text: 'The rhombus flex is the witness to internalise. Take four sides of length 1. Laid out as the square, they are concyclic, and Ptolemy reads $\\sqrt{2} \\cdot \\sqrt{2} = 2 = 1 \\cdot 1 + 1 \\cdot 1$: equality. Flexed to the $60^\\circ/120^\\circ$ rhombus — the very counterexample Lesson 7.4 used to show a parallelogram need not be cyclic — the diagonals measure $\\sqrt{3} \\approx 1.7320508$ and $1$, and Ptolemy reads $\\sqrt{3} < 2$: strictly less, with a deficit of $2 - \\sqrt{3} \\approx 0.2679492$. The engine adds the beautiful detail: the circle through three of the rhombus\u2019s vertices is centred AT the fourth vertex (the $60^\\circ$ rhombus has $DA = DB = DC$), so the fourth point sits at the one place in the plane furthest from joining the circle — its own centre. At side 5 the same shape reads $25\\sqrt{3} \\approx 43.3012702$ against $50$: still strictly less, still by the same geometry.',
    },
    {
      kind: 'para',
      text: 'The inequality makes Ptolemy a CYCLICITY TEST, the partner to Lesson 7.4\u2019s opposite-angle test: compute the two readings; if they come out equal, the quadrilateral is cyclic; if the diagonal product comes out strictly less, it is not — and no quadrilateral can ever make the diagonal product come out GREATER. Watch the test work on a parallelogram: a $3 \\times 4$ rectangle (cyclic) reads $25 = 16 + 9$: equality. Flex the same four sides to a $60^\\circ$ parallelogram: the engine measures diagonals $\\sqrt{37} \\approx 6.0827625$ and $\\sqrt{13} \\approx 3.6055513$, product $\\sqrt{481} \\approx 21.9317122 < 25$ — strictly less, so not cyclic, exactly as 7.4 promised (a parallelogram is cyclic iff it is a rectangle). The engine\u2019s brute sweep makes the converse just as solid: among all quadrilaterals with given four sides, the cyclic one is the unique equality case — the unique maximiser of the diagonal product, the sibling of 7.4\u2019s maximality theorem for area.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Ptolemy\u2019s inequality (every quadrilateral)',
      text: 'For any four points $A$, $B$, $C$, $D$: $AC \\cdot BD \\leq AB \\cdot CD + BC \\cdot DA$, with equality if and only if the four points are concyclic (or collinear) in cyclic order. The witnesses: square $2 = 2$ (equality, cyclic); $60^\\circ$ rhombus $\\sqrt{3} \\approx 1.7320508 < 2$ and at side 5: $25\\sqrt{3} \\approx 43.3012702 < 50$ (strict, not cyclic); $3 \\times 4$ rectangle $25 = 16 + 9$ (equality) against its $60^\\circ$ flex $\\sqrt{481} \\approx 21.9317122 < 25$ (strict). Engine audit: 2000 random quadrilaterals strictly below, 2000 concyclic quadruples exactly equal, zero violations.',
    },
    {
      kind: 'para',
      text: 'Why is equality EXACTLY the cyclic case? A sketch of the classical reason, with the machinery kept honest. Invert the whole configuration in a circle centred at A: every point flies to a new point along its ray from A, at distance scaled so that points ON the circle through A map to points ON A LINE (the image of a circle through the inversion centre is a line not through it — Lesson 7.5\u2019s power-of-a-point machinery in action). Under that inversion, the three vertices B, C, D of a cyclic quadrilateral land on one straight line, and the image equation collapses to the TRIANGLE INEQUALITY on that line: the straight path is the shortest, with equality exactly when the image points are collinear — that is, exactly when the original B, C, D sat on one circle with A. The brute sweep above is this argument made empirical: 4000 samples, zero violations, equality precisely on the circle. The exam-facing content is the statement and the two witnesses; the inversion is the reason the statement could not have been otherwise.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the rhombus audit, run honestly',
      steps: [
        'The suspect: a rhombus of side 5 with angles $60^\\circ$ and $120^\\circ$ — Lesson 7.4\u2019s non-cyclic counterexample, now on Ptolemy\u2019s bench.',
        'The diagonals: the $60^\\circ$ rhombus has diagonals $2 \\cdot 5 \\cdot \\cos 30^\\circ = 5\\sqrt{3} \\approx 8.6602540$ and $2 \\cdot 5 \\cdot \\sin 30^\\circ = 5$, so the diagonal product is $25\\sqrt{3} \\approx 43.3012702$.',
        'The side products: $5 \\cdot 5 + 5 \\cdot 5 = 50$. Ptolemy compares: $43.3012702 < 50$ — STRICTLY LESS, so the rhombus is not cyclic; the deficit is $50 - 25\\sqrt{3} \\approx 6.6987298$.',
        'The engine\u2019s confirmation from the other side: the circle through $A$, $B$, $C$ has radius exactly 5 and its centre is $D$ itself — the fourth vertex sits at the centre of the other three\u2019s circle, maximally off the rim.',
        'The verdict: opposite angles $60^\\circ + 60^\\circ = 120^\\circ \\neq 180^\\circ$ (7.4\u2019s test) and product strictly below (Ptolemy\u2019s test) — two independent engines, one verdict.',
      ],
      answer: '25√3 ≈ 43.3012702 < 50, strictly: the 60° rhombus is not cyclic — confirmed by Ptolemy\u2019s inequality and by the missing circle',
    },

    /* -------------------------------------------------------------- */
    /* 7. the registers                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The registers: drills, the Brahmagupta handshake, and the doorstep' },
    {
      kind: 'para',
      text: 'The exam register runs on one flagship move: the DIAGONAL CHASE. Given a cyclic quadrilateral\u2019s four sides, both diagonals are forced — find one diagonal by the supplementary-angle run (Lesson 7.4\u2019s $\\angle B + \\angle D = 180^\\circ$ turning the two diagonal-split triangles into one equation in one unknown), then get the second diagonal from Ptolemy in a single division. The chase is honest to demo on the sides 6, 4, 3, 5. Let $\\cos B$ be the cosine of the angle at $B$: the diagonal $AC$ is computed twice, once from each triangle, and the two expressions must agree — $52 - 48\\cos B = 34 + 30\\cos B$, giving $\\cos B = 18/78 = 3/13 \\approx 0.2307692$, so $AC^2 = 52 - 48 \\cdot 3/13 = 532/13 \\approx 40.9230769$ and $AC \\approx 6.3971147$. Ptolemy then finishes in one line: $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA = 6 \\cdot 3 + 4 \\cdot 5 = 38$, so $BD = 38/AC \\approx 5.9401780$. The engine re-runs the chase the independent way — building the quadrilateral from its sides, recovering the fourth vertex from two circle intersections, and measuring $BD = \\sqrt{247/7}$ directly — and the two runs agree to the digit, $BD^2 = 247/7 \\approx 35.2857143$ both ways.',
    },
    {
      kind: 'para',
      text: 'A gentler register move rides on symmetry: when the cyclic quadrilateral is an ISOSCELES TRAPEZIUM (cyclic by 7.4) the two diagonals are EQUAL, and Ptolemy collapses to a one-step diagonal machine: $d^2 = AB \\cdot CD + BC \\cdot DA$. The bases-6-and-4, legs-3 trapezium: $d^2 = 6 \\cdot 4 + 3 \\cdot 3 = 24 + 9 = 33$, so both diagonals measure $\\sqrt{33} \\approx 5.7445626$ (Figure F10). The engine verifies the circumcircle too: centre $(3, 3\\sqrt{2}/8) \\approx (3, 0.5303301)$, $R^2 = 9.28125$, all four vertices aboard. Compare the labour: without Ptolemy you would compute the height ($\\sqrt{3^2 - 1^2} = 2\\sqrt{2} \\approx 2.8284271$), then each diagonal by Pythagoras — two square roots and a subtraction; with Ptolemy, one multiplication and one addition. Symmetry plus Ptolemy is the fastest diagonal law in the chapter.',
    },
    {
      kind: 'figure',
      caption: 'Figure F10 — the isosceles-trapezium register. Bases 6 and 4, legs 3, drawn on its circumcircle (R = √9.28125 ≈ 3.0465144 at scale 32; centre O marked): the diagonals are equal, so Ptolemy reads d · d = 6·4 + 3·3 = 33 and d = √33 ≈ 5.7445626 — one step, both diagonals.',
      svg: geo76Trapz('Isosceles trapezium with bases six and four and legs three on its circumcircle; both diagonals drawn equal, and Ptolemy gives d squared equals twenty-four plus nine equals thirty-three.'),
    },
    {
      kind: 'para',
      text: 'Then the HANDSHAKE: Lesson 7.4\u2019s Brahmagupta formula and this lesson\u2019s Ptolemy theorem are the two great cyclic-quadrilateral laws, and on any single quadrilateral they hold simultaneously. The 5-6-7-8 cyclic quadrilateral — 7.4\u2019s pinned witness — now gets its diagonals: the supplementary-angle run gives $\\cos B = (a^2 + b^2 - c^2 - d^2)/(2(ab + cd)) = -13/43 \\approx -0.3023256$, so $AC = \\sqrt{3403/43} \\approx 8.8960404$; likewise $\\cos A = 1/41 \\approx 0.0243902$ gives $BD = \\sqrt{3569/41} \\approx 9.3299936$; and Ptolemy confirms the pair to the digit: $AC \\cdot BD = 83.0000000 = 5 \\cdot 7 + 6 \\cdot 8$ — the engine squares the product and finds exactly $6889 = 83^2$. Meanwhile Brahmagupta still owns the area: $s = 13$, $(s-a)(s-b)(s-c)(s-d) = 8 \\cdot 7 \\cdot 6 \\cdot 5 = 1680$, area $\\sqrt{1680} = 4\\sqrt{105} \\approx 40.9878031$. Two laws, one quadrilateral, no contradiction: Brahmagupta measures the INSIDE (area), Ptolemy measures the CROSSING (diagonals), and together they pin the shape completely.',
    },
    {
      kind: 'table',
      caption: 'The witness census — every number in this lesson, engine-verified before the prose stood',
      head: ['Quadrilateral', 'AC · BD', 'AB · CD + BC · DA', 'Verdict'],
      rows: [
        ['unit square', '√2 · √2 = 2', '1 + 1 = 2', 'equal — cyclic'],
        ['3×4 rectangle', '5 · 5 = 25', '16 + 9 = 25', 'equal — Ptolemy = Pythagoras'],
        ['regular pentagon (4 vertices)', 'φ · φ = 2.6180340', '1 + φ = 2.6180340', 'equal — the golden identity'],
        ['60° rhombus, side 1', '√3 ≈ 1.7320508', '1 + 1 = 2', 'strictly less — not cyclic'],
        ['isosceles trapezium 6-4-3-3', '√33 · √33 = 33', '24 + 9 = 33', 'equal — cyclic, d = √33'],
        ['cyclic 6-4-3-5', '6.3971147 · 5.9401780 = 38', '18 + 20 = 38', 'equal — the diagonal chase'],
      ],
    },
    {
      kind: 'para',
      text: 'The registers also run in REVERSE, and examiners know it. Given both diagonals and three sides, Ptolemy hands over the fourth (Exercise 9 works one: $DA = 32/5 = 6.4$). Given the diagonals and the ratio of two sides, the identity becomes one linear equation in one unknown. Given three sides and the AREA, Brahmagupta returns the fourth side and Ptolemy the diagonal product — the two laws alternating like climbers on the same rope. And the cyclic-order warning of Section 1 becomes a mark-earner in its own right: when a problem names four concyclic points in a scrambled order, RELABEL them around the circle first, in writing, before any product is formed. Every one of these moves is the same single sentence — $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA$ — read from a different chair. That is what mastery of a theorem means: not memorising the sentence, but owning every chair it can be read from.',
    },
    {
      kind: 'para',
      text: 'And one door opens. The sine-addition formula of Section 5 is the FIRST of the addition formulas — the seed of the entire compound-angle theory. The trigonometry volume in this library\u2019s future will grow the whole family from it: the cosine addition (run Ptolemy on a different diameter seat, or pair the sine formula with the complementary-angle identities), the tangent addition (divide), the double-angle formulas (set $b = a$). Nothing there will demand new geometry — the chord engine and Ptolemy\u2019s theorem already own the proofs, and you have now SEEN the derivation happen honestly: a diameter, four chords, one multiplication. This is the doorway the circle chapter was always building toward: Lesson 7.1 measured chords, 7.2 measured their angles, 7.3 brought tangents, 7.4 closed quadrilaterals into the circle, 7.5 powered points against it — and 7.6 turned the whole machine into trigonometry. The exam-facing summary follows, then the drills.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: running Ptolemy for marks',
      text: 'Four habits score. FIRST, write the theorem before substituting: $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA$ earns the method mark even if the arithmetic slips, and it forces you to CHECK the cyclic order — the commonest fatal error is pairing the wrong sides. SECOND, on rectangles go straight to Pythagoras: the diagonal product is the SQUARE of the diagonal ($25 = 16 + 9$; $169 = 25 + 144$), and the circumradius is half the diagonal. THIRD, learn the two signature results verbatim: pentagon diagonal $= \\varphi s$ with $\\varphi = 1.6180340$ (side $s$), and isosceles-trapezium diagonal $d = \\sqrt{AB \\cdot CD + BC \\cdot DA}$ ($\\sqrt{33} \\approx 5.7445626$ on the 6-4-3-3 witness). FOURTH, for find-the-diagonal chases (sides 6, 4, 3, 5 style), name your method in the margin — \u201csupplementary angles for the first diagonal, Ptolemy for the second\u201d — then show both runs; markers award the structure. Typical traps: applying the EQUALITY to a shape nobody proved cyclic (rhombus! parallelogram! run the inequality instead), forgetting that the fourth point BEFORE the first still counts in cyclic order, and dividing by 4 at the wrong stage in the chord-engine questions. Typical mark scheme: the stated identity is a mark; each correct substitution is a mark; the final exact or 7-decimal value is a mark.',
    },

    /* -------------------------------------------------------------- */
    /* 8. formula cards + terms                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Five cards collect the lesson: the theorem itself, its inequality shadow, the chord engine that turns it into trigonometry, the pentagon\u2019s golden identity, and the addition formula it delivers. These are the revision-sheet sentences — each carries its engine-verified witness so the memory has a number to stand on.',
    },
    {
      kind: 'formula',
      name: 'Ptolemy\u2019s theorem (cyclic quadrilateral)',
      latex: 'AC \\cdot BD = AB \\cdot CD + BC \\cdot DA',
      note: 'diagonal product = sum of opposite-side products, for four concyclic points in cyclic order — witnesses: unit square 2 = 2; 3×4 rectangle 25 = 16 + 9 (Ptolemy = Pythagoras); trapezium 6-4-3-3: 33 = 24 + 9',
    },
    {
      kind: 'formula',
      name: 'Ptolemy\u2019s inequality (every quadrilateral)',
      latex: 'AC \\cdot BD \\leq AB \\cdot CD + BC \\cdot DA',
      note: 'equality iff the four points are concyclic (cyclic order) — witnesses: 60° rhombus √3 ≈ 1.7320508 < 2 (side 1) and 25√3 ≈ 43.3012702 < 50 (side 5); the 3×4 flex √481 ≈ 21.9317122 < 25; engine sweep 2000/2000 strict, 2000/2000 cyclic equalities',
    },
    {
      kind: 'formula',
      name: 'The chord engine',
      latex: 'c = 2R \\sin(\\theta/2)',
      note: 'a chord subtending central angle θ — witnesses: 60° → R (the hexagon side equals the radius), 90° → √2 R ≈ 1.4142136 R, 120° → √3 R ≈ 1.7320508 R, 180° → 2R',
    },
    {
      kind: 'formula',
      name: 'The pentagon diagonal and the golden identity',
      latex: 'd^2 = 1 + d \\;\\Rightarrow\\; d = \\varphi = \\frac{1+\\sqrt{5}}{2} = 1.6180340',
      note: 'Ptolemy on four consecutive vertices of the unit regular pentagon; φ² = 1 + φ = 2.6180340 and φ − 1 = 1/φ ≈ 0.6180340 (the golden rectangle); side s → diagonal φs',
    },
    {
      kind: 'formula',
      name: 'The sine-addition formula',
      latex: '\\sin(a+b) = \\sin a \\cos b + \\cos a \\sin b',
      note: 'Ptolemy on the diameter seat C(−2b), A(0°), B(2a), D(180°) divided by 4 — witness: sin 90° = 1 = sin 30° cos 60° + cos 30° sin 60° = 0.25 + 0.75; engine sweep 136 pairs exact',
    },

    /* -------------------------------------------------------------- */
    /* 9. terms                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Ptolemy\u2019s theorem', def: 'For a cyclic quadrilateral $ABCD$ in cyclic order: $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA$. Proved by constructing $E$ on $AC$ with $\\angle ABE = \\angle DBC$ and adding the two similar-pair proportions (engine ratios 0.7071068 and 1.5557238 on the figure seat).' },
        { term: 'Diagonal of a quadrilateral', def: 'A chord joining two non-adjacent vertices: $AC$ and $BD$ in $ABCD$. The diagonal product $AC \\cdot BD$ is Ptolemy\u2019s left side; on a rectangle both diagonals equal $d$ and the product degenerates to $d^2 = w^2 + h^2$ — Pythagoras.' },
        { term: 'Cyclic order', def: 'The naming of a polygon\u2019s vertices in their order around the circle. Ptolemy\u2019s identity is married to it: the same four points named in a scrambled order pair the wrong chords and the sentence fails. A point placed BEFORE the first (at $-b$, say) still counts.' },
        { term: 'Golden ratio', def: 'The number $\\varphi = (1+\\sqrt{5})/2 = 1.6180340$, defined by $\\varphi^2 = 1 + \\varphi$. Ptolemy DERIVES it: the diagonal of the unit regular pentagon satisfies $d^2 = 1 + d$, so $d = \\varphi$; the golden rectangle (φ × 1 minus its square) repeats the ratio since $\\varphi - 1 = 1/\\varphi \\approx 0.6180340$.' },
        { term: 'Chord engine', def: 'The formula $c = 2R\\sin(\\theta/2)$ for a chord subtending central angle $\\theta$. Witnesses: $60^\\circ \\to R$ (hexagon side = radius), $90^\\circ \\to \\sqrt{2}R \\approx 1.4142136R$, $120^\\circ \\to \\sqrt{3}R \\approx 1.7320508R$, $180^\\circ \\to 2R$. It converts Ptolemy into trigonometry.' },
        { term: 'Ptolemy\u2019s inequality', def: 'For ANY four points: $AC \\cdot BD \\leq AB \\cdot CD + BC \\cdot DA$, with equality iff concyclic in cyclic order — the maximal case. Witnesses: the $60^\\circ$ rhombus $\\sqrt{3} \\approx 1.7320508 < 2$; its side-5 cousin $25\\sqrt{3} \\approx 43.3012702 < 50$; the flexed $3\\times4$ parallelogram $\\sqrt{481} \\approx 21.9317122 < 25$.' },
        { term: 'Sine-addition formula', def: '$\\sin(a+b) = \\sin a \\cos b + \\cos a \\sin b$ — Ptolemy\u2019s theorem on the unit-circle seat $C(-2b), A(0^\\circ), B(2a), D(180^\\circ)$, divided by 4. Witness: $\\sin 90^\\circ = 1 = 0.25 + 0.75$ at $a = 30^\\circ$, $b = 60^\\circ$; the four points $0^\\circ, 30^\\circ, 90^\\circ, -60^\\circ$ carry the numeric run.' },
        { term: 'Diagonal chase', def: 'The exam register move: four known sides of a cyclic quadrilateral force both diagonals — first diagonal by the supplementary-angle run ($\\cos B = 3/13$ on the 6-4-3-5 witness), second by Ptolemy ($BD = 38/AC \\approx 5.9401780$), cross-checked by a second independent run ($BD^2 = 247/7$).' },
        { term: 'Brahmagupta\u2013Ptolemy handshake', def: 'The two great cyclic-quad laws hold simultaneously: on the 5-6-7-8 quadrilateral Brahmagupta gives area $4\\sqrt{105} \\approx 40.9878031$ (7.4) while Ptolemy gives $AC \\cdot BD = 83$ with $AC \\approx 8.8960404$, $BD \\approx 9.3299936$ — area inside, diagonals crossing, shape pinned.' },
        { term: 'Isosceles-trapezium register', def: 'Because an isosceles trapezium is cyclic (7.4) with EQUAL diagonals, Ptolemy becomes $d^2 = AB \\cdot CD + BC \\cdot DA$: the 6-4-3-3 trapezium gives $d^2 = 33$, $d = \\sqrt{33} \\approx 5.7445626$ — a one-step diagonal machine.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. quiz (key [1,0,3,2,4] — PINNED)                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A cyclic quadrilateral has AB = 4, BC = 3, CD = 5, DA = 6. Ptolemy\u2019s theorem gives AC · BD = —',
          options: [
            '12 — the product of the two shortest sides',
            '38 = 4·5 + 3·6 — the sum of the two opposite-side products',
            '18 — the perimeter of the quadrilateral',
            'impossible to find without knowing the angles',
          ],
          answer: 1,
          explain: 'Ptolemy pairs the sides that do NOT share a vertex: $AB$ with $CD$ and $BC$ with $DA$, giving $4 \\cdot 5 + 3 \\cdot 6 = 20 + 18 = 38$. Option (a) multiplies two ADJACENT sides — the pairing is wrong. Option (c) adds instead of multiplying: Ptolemy is a statement about products, not lengths. Option (d) is the classic doubt, but the whole point of the theorem is that for a CYCLIC quadrilateral the sides alone force the diagonal product — no angles needed. The audit: name the vertices in cyclic order, then read off the two opposite pairs.',
        },
        {
          q: 'On the 3 × 4 rectangle, Ptolemy\u2019s identity reads —',
          options: [
            '5 · 5 = 25 = 4 · 4 + 3 · 3 — on a rectangle Ptolemy IS Pythagoras',
            '5 · 5 = 20 + 5 — the diagonal splits the perimeter',
            '25 = 9 — only the shorter sides enter the identity',
            '7 · 7 = 49 — the two diagonals add to the semiperimeter',
          ],
          answer: 0,
          explain: 'Both diagonals of the 3×4 rectangle measure $\\sqrt{4^2 + 3^2} = 5$, so the diagonal product is $5 \\cdot 5 = 25$; the opposite-side products are $4 \\cdot 4 + 3 \\cdot 3 = 16 + 9 = 25$. Equal — and in general a $w \\times h$ rectangle turns Ptolemy into $d^2 = w^2 + h^2$, Pythagoras verbatim. Option (b) invents a perimeter split that appears nowhere in the identity. Option (c) drops a leg: both opposite pairs enter. Option (d) is fantasy arithmetic — the diagonals multiply (5 · 5), they do not add, and 49 is not any reading of this rectangle. The engine pinned all three numbers: 5, 25, and 16 + 9.',
        },
        {
          q: 'The diagonal of the regular pentagon of side 1 measures —',
          options: [
            '1 — all sides of a regular pentagon are equal, diagonals included',
            '√2 ≈ 1.4142136 — the square\u2019s diagonal',
            '√3 ≈ 1.7320508 — the equilateral triangle\u2019s height doubled',
            'φ = (1+√5)/2 ≈ 1.6180340 — Ptolemy on four consecutive vertices forces d² = 1 + d',
            '2 — the diameter of the circumcircle',
          ],
          answer: 3,
          explain: 'Take four consecutive vertices: three sides equal 1, the fourth side is a diagonal $d$, and both diagonals of the quadrilateral are pentagon diagonals $d$. Ptolemy: $d \\cdot d = 1 \\cdot 1 + 1 \\cdot d$, so $d^2 - d - 1 = 0$ and the positive root is $d = (1+\\sqrt{5})/2 = \\varphi \\approx 1.6180340$ — the golden identity $\\varphi^2 = 1 + \\varphi = 2.6180340$ earned geometrically. Option (a) confuses sides with diagonals (a pentagon\u2019s diagonal is LONGER than its side). Option (b) is the square\u2019s diagonal — a different polygon. Option (c) is a garbled triangle fact. Option (e): the circumradius is $1/(2\\sin 36^\\circ) \\approx 0.8506508$, so the diameter is $\\approx 1.7013016$, not 2 — and a diagonal is a chord, not the diameter (the pentagon\u2019s vertices are not opposite). The engine measured the diagonal from coordinates: 1.6180340 to seven decimals.',
        },
        {
          q: 'A rhombus of side 1 with angles 60° and 120° runs Ptolemy\u2019s inequality as —',
          options: [
            '√3 = 2 — every rhombus is cyclic, so equality',
            '√3 > 2 — the inequality reverses for obtuse angles',
            '√3 ≈ 1.7320508 < 2, strictly less: the 60° flex is not cyclic — equality would force the square',
            '2 − √3 ≈ 0.2679492 is the area of the rhombus',
            'the inequality cannot be applied without the diagonals',
          ],
          answer: 2,
          explain: 'The $60^\\circ/120^\\circ$ rhombus has diagonals $2\\sin 60^\\circ = \\sqrt{3} \\approx 1.7320508$ and $2\\sin 30^\\circ = 1$, so the diagonal product is $\\sqrt{3}$ while the side products sum to $1 + 1 = 2$: strictly less, which is Ptolemy\u2019s inequality CERTIFYING non-cyclicity — Lesson 7.4\u2019s counterexample seen from the new side. Option (a) is the trap: opposite angles $60^\\circ + 60^\\circ = 120^\\circ \\neq 180^\\circ$, so the rhombus is NOT cyclic (only the square is, among rhombi). Option (b) reverses the inequality for no reason — the diagonal product can approach the sum but never exceed it. Option (d) confuses the Ptolemy deficit $2 - \\sqrt{3}$ with the area (which is $\\sin 60^\\circ \\approx 0.8660254$). Option (e) forgets that the diagonals are computable: $\\sqrt{3}$ and 1 from the $30\\text{-}60\\text{-}90$ half-rhombus. The engine measured the product to seven decimals: 1.7320508.',
        },
        {
          q: 'Ptolemy applied to four points of the unit circle at angles 0°, a, a+b, −b — read through the chord engine c = 2 sin(θ/2) — delivers —',
          options: [
            'the Pythagorean theorem, because one side is a diameter',
            'Brahmagupta\u2019s formula for the area of the quadrilateral',
            'the intersecting-chords products of Lesson 7.5',
            'a proof that every inscribed quadrilateral is a rectangle',
            'the sine-addition formula: sin(a+b) = sin a cos b + cos a sin b',
          ],
          answer: 4,
          explain: 'This is the Almagest\u2019s own engine. The chord engine names every side and diagonal as a doubled sine ($2\\sin(a/2)$, $2\\sin(b/2)$, $2\\sin((a+b)/2)$, ...), Ptolemy multiplies them out, and after dividing by 4 the identity rearranges into $\\sin(a+b) = \\sin a \\cos b + \\cos a \\sin b$. The pinned witness $a = 30^\\circ$, $b = 60^\\circ$ (points at $0^\\circ, 30^\\circ, 90^\\circ, -60^\\circ$): both diagonal products give 2, the side products give $1 + 1$, and the formula reads $\\sin 90^\\circ = 1 = 0.25 + 0.75$. Option (a): no diameter is needed — and Pythagoras is the RECTANGLE face of Ptolemy, not this one. Option (b): Brahmagupta needs the semiperimeter and gives area, a different quantity. Option (c): the chord products of 7.5 live at a crossing point inside the circle, not at four marked vertices. Option (d) is false — the witness quadrilateral itself is not a rectangle. The engine verified the identity on 136 angle pairs to $10^{-12}$.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1-L6, full Cengage step solutions)  */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the theorem, the engine, and the inequality',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Run Ptolemy\u2019s theorem on the unit square: compute the diagonal product and the two opposite-side products, and state the circumradius.',
              solution: [
                'Sol. The unit square has all four sides equal to 1 and both diagonals equal to $\\sqrt{2}$ (Pythagoras: $\\sqrt{1^2 + 1^2} = \\sqrt{2} \\approx 1.4142136$).',
                'The diagonal product: $AC \\cdot BD = \\sqrt{2} \\cdot \\sqrt{2} = 2.0000000$.',
                'The opposite-side products: $AB \\cdot CD + BC \\cdot DA = 1 \\cdot 1 + 1 \\cdot 1 = 1 + 1 = 2$.',
                'The two readings agree exactly: the diagonal product 2 and the side products 2 — Ptolemy holds with equality, as it must for a cyclic quadrilateral (every rectangle is cyclic).',
                'The circumcircle: centre at the square\u2019s centre, radius half the diagonal, $R = \\sqrt{2}/2 \\approx 0.7071068$.',
              ],
              answer: 'AC·BD = 2 and AB·CD + BC·DA = 1 + 1 = 2 — equal, with circumradius √2/2 ≈ 0.7071068',
            },
            {
              q: 'The 5 × 12 rectangle: find both diagonals, run Ptolemy\u2019s two readings, and give the circumradius.',
              solution: [
                'Sol. Diagonals first, by Pythagoras: $\\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13$, and both diagonals of a rectangle measure the same: 13 and 13.',
                'The diagonal product: $AC \\cdot BD = 13 \\cdot 13 = 169$.',
                'The opposite-side products: $AB \\cdot CD + BC \\cdot DA = 5 \\cdot 5 + 12 \\cdot 12 = 25 + 144 = 169$.',
                'Equal: the diagonal product 169 and the side products 169 — on a rectangle Ptolemy\u2019s identity IS Pythagoras read twice.',
                'Circumradius: half the diagonal, $R = 13/2 = 6.5$.',
              ],
              answer: 'diagonals 13 and 13; 169 = 144 + 25 — equal, with circumradius R = 6.5',
              figures: [
                {
                  caption: 'The rectangle-Pythagoras drill for Exercise 2: the 5×12 rectangle on its circumcircle (R = 6.5), both diagonals 13 — Ptolemy reads 169 = 144 + 25.',
                  svg: geo76SolRect('Solution diagram: the five by twelve rectangle on its circumcircle with both diagonals of length thirteen; the diagonal product one sixty-nine equals one forty-four plus twenty-five.'),
                },
              ],
            },
            {
              q: 'The 6 × 8 rectangle: verify Ptolemy\u2019s identity, and explain why EVERY rectangle passes this test.',
              solution: [
                'Sol. Diagonals: $\\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$ — both of them.',
                'The diagonal product: $10 \\cdot 10 = 100$.',
                'The opposite-side products: $6 \\cdot 6 + 8 \\cdot 8 = 36 + 64 = 100$ — equal, identity verified.',
                'Why every rectangle passes: opposite sides are equal ($w$, $h$, $w$, $h$) and both diagonals equal $d$, so Ptolemy\u2019s sentence always degenerates to $d \\cdot d = w \\cdot w + h \\cdot h$ — Pythagoras itself, true for every rectangle.',
                'And cyclicity is automatic (Lesson 7.4): opposite angles are $90^\\circ + 90^\\circ = 180^\\circ$ both ways, so every rectangle is cyclic with $R = d/2$ — here $R = 10/2 = 5$.',
              ],
              answer: '100 = 36 + 64 with both diagonals 10 and R = 5 — every rectangle is cyclic, so Ptolemy always degenerates to Pythagoras',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'An isosceles trapezium has bases 6 and 4 and legs 3. Use Ptolemy\u2019s theorem (and the equality of its diagonals) to find both diagonals in one step.',
              solution: [
                'Sol. The isosceles trapezium is cyclic (equal base angles, Lesson 7.4), so Ptolemy applies: $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA$.',
                'Symmetry hands over the second fact: an isosceles trapezium\u2019s diagonals are EQUAL, $AC = BD = d$ — the figure mirrors across its axis.',
                'Substitute: $d \\cdot d = 6 \\cdot 4 + 3 \\cdot 3 = 24 + 9 = 33$.',
                'So $d^2 = 33$ and $d = \\sqrt{33} \\approx 5.7445626$ — both diagonals at once from one multiplication and one addition.',
                'Sanity check by the long road: the height is $\\sqrt{3^2 - 1^2} = 2\\sqrt{2} \\approx 2.8284271$, and each diagonal is $\\sqrt{5^2 + (2\\sqrt{2})^2} = \\sqrt{25 + 8} = \\sqrt{33}$ — the same $\\sqrt{33}$, honest both ways.',
              ],
              answer: 'd² = 33 = 24 + 9, so d = √33 ≈ 5.7445626 — both diagonals, one step',
            },
            {
              q: 'A rhombus has side 5 and angles 60° and 120°. Compute both diagonals, run Ptolemy\u2019s inequality, and conclude whether the rhombus is cyclic.',
              solution: [
                'Sol. Diagonals from the half-rhombus: each diagonal is $2 \\cdot 5 \\cdot \\sin(60^\\circ/2)$ or $2 \\cdot 5 \\cdot \\cos(60^\\circ/2)$: the short diagonal is $10 \\sin 30^\\circ = 5$ and the long diagonal is $10 \\cos 30^\\circ = 5\\sqrt{3} \\approx 8.6602540$.',
                'The diagonal product: $5\\sqrt{3} \\cdot 5 = 25\\sqrt{3} \\approx 43.3012702$.',
                'The opposite-side products: $5 \\cdot 5 + 5 \\cdot 5 = 50$.',
                'Ptolemy\u2019s inequality compares: $43.3012702 < 50$ — STRICTLY LESS, so the rhombus is not cyclic; the deficit is $50 - 25\\sqrt{3} \\approx 6.6987298$.',
                'Cross-check with Lesson 7.4: opposite angles $60^\\circ + 60^\\circ = 120^\\circ \\neq 180^\\circ$ — the same verdict by the angle test.',
              ],
              answer: 'diagonals 5√3 ≈ 8.6602540 and 5; the product 25√3 ≈ 43.3012702 < 50 strictly — not cyclic',
            },
            {
              q: 'A regular pentagon has side 2. Find its diagonal, and verify Ptolemy\u2019s identity on four consecutive vertices.',
              solution: [
                'Sol. Scaling first: the unit pentagon\u2019s diagonal satisfies $d^2 = 1 + d$, so $d = \\varphi = 1.6180340$; similarity multiplies every chord by the side, so a side-2 pentagon has diagonal $2\\varphi \\approx 3.2360680$.',
                'Name the six distances on four consecutive vertices $A$, $B$, $C$, $D$: sides $AB = BC = CD = 2$, the trapezium base $DA = 2\\varphi \\approx 3.2360680$, and diagonals $AC = BD = 2\\varphi \\approx 3.2360680$.',
                'Ptolemy: $AC \\cdot BD = (2\\varphi)^2 = 4\\varphi^2$, while $AB \\cdot CD + BC \\cdot DA = 2 \\cdot 2 + 2 \\cdot 2\\varphi = 4 + 4\\varphi$.',
                'Both sides equal because $\\varphi^2 = 1 + \\varphi$: numerically $4\\varphi^2 = 10.4721360$ and $4 + 4\\varphi = 4 + 6.4721360 = 10.4721360$ — equal.',
                'The golden identity persists: $\\varphi^2 = 1 + \\varphi = 2.6180340$, so the diagonal of any side-$s$ pentagon is $\\varphi s$ — here $2\\varphi \\approx 3.2360680$.',
              ],
              answer: 'diagonal 2φ ≈ 3.2360680, with 4φ² = 4 + 4φ: the identity φ² = 1 + φ = 2.6180340 scaled by the side',
              figures: [
                {
                  caption: 'The pentagon-diagonal drill for Exercise 6: the pentagon\u2019s four consecutive vertices run Ptolemy to d² = 1 + d, solved by the quadratic on the figure — d = φ = 1.6180340; side 2 scales the diagonal to 2φ ≈ 3.2360680.',
                  svg: geo76SolPent('Solution diagram: regular pentagon with four consecutive vertices shaded; Ptolemy gives d squared equals one plus d, the quadratic solved to the golden ratio 1.6180340, scaling to side two.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A cyclic quadrilateral has AB = 3, BC = 4, CD = 5, DA = 6. Compute AC · BD. If a construction gives BD = 9, what is AC?',
              solution: [
                'Sol. Ptolemy pairs the opposite sides: $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA = 3 \\cdot 5 + 4 \\cdot 6$.',
                'Arithmetic: $15 + 24 = 39$ — the diagonal product is forced by the sides alone.',
                'Given $BD = 9$: divide — $AC = 39/9 = 13/3 \\approx 4.3333333$.',
                'The audit: the product 39 is exact (integers in, integer out); the division $39/9$ reduces to $13/3$, and $13/3 \\approx 4.3333333$.',
                'Note what Ptolemy bought: without the theorem, two sides-and-a-diagonal questions would need the circle\u2019s radius and a shelf of trigonometry; with it, one multiplication and one division.',
              ],
              answer: 'AC·BD = 39; with BD = 9, AC = 13/3 ≈ 4.3333333',
            },
            {
              q: 'Four points sit on the unit circle at angles 0°, 40°, 130° and 250°, in cyclic order. Use the chord engine to compute all six distances and verify Ptolemy\u2019s theorem numerically.',
              solution: [
                'Sol. The chord engine at $R = 1$: each chord is $2\\sin(\\text{arc}/2)$. The arcs between neighbours are $40^\\circ$, $90^\\circ$, $120^\\circ$ and $110^\\circ$.',
                'The sides: $AB = 2\\sin 20^\\circ \\approx 0.6840403$; $BC = 2\\sin 45^\\circ \\approx 1.4142136$; $CD = 2\\sin 60^\\circ \\approx 1.7320508$; $DA = 2\\sin 55^\\circ \\approx 1.6383041$.',
                'The diagonals: $AC$ spans $130^\\circ$, so $AC = 2\\sin 65^\\circ \\approx 1.8126156$; $BD$ spans $210^\\circ$, so the minor arc is $150^\\circ$ and $BD = 2\\sin 75^\\circ \\approx 1.9318517$.',
                'Ptolemy\u2019s left side: $AC \\cdot BD \\approx 1.8126156 \\cdot 1.9318517 \\approx 3.5017044$.',
                'Ptolemy\u2019s right side: $AB \\cdot CD + BC \\cdot DA \\approx 0.6840403 \\cdot 1.7320508 + 1.4142136 \\cdot 1.6383041 \\approx 1.1847925 + 2.3169119 \\approx 3.5017044$ — equal to seven decimals: the theorem verified on measured chords.',
              ],
              answer: 'AC ≈ 1.8126156 and BD ≈ 1.9318517 give AC·BD ≈ 3.5017044, equal to 1.1847925 + 2.3169119 — verified',
            },
            {
              q: 'A cyclic quadrilateral has AB = 6, BC = 5, CD = 4 and diagonals AC = 7, BD = 8. Use Ptolemy\u2019s theorem to find the fourth side DA.',
              solution: [
                'Sol. Ptolemy read backwards: $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA$ with three sides and both diagonals known.',
                'Substitute: $7 \\cdot 8 = 6 \\cdot 4 + 5 \\cdot DA$, that is $56 = 24 + 5 \\cdot DA$.',
                'Solve: $5 \\cdot DA = 56 - 24 = 32$, so $DA = 32/5 = 6.4$.',
                'Check the reading: the sides pair as $AB$ with $CD$ (6 with 4) and $BC$ with $DA$ (5 with the unknown) — the cyclic order $A$, $B$, $C$, $D$ puts it that way.',
                'The audit: $24 + 5 \\cdot 6.4 = 24 + 32 = 56 = 7 \\cdot 8$ — Ptolemy closed, fourth side found.',
              ],
              answer: 'DA = 32/5 = 6.4 — Ptolemy run backwards from the diagonal product',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The diagonal chase. A cyclic quadrilateral has AB = 6, BC = 4, CD = 3, DA = 5. Find AC by the supplementary-angle run, then BD by Ptolemy, and state both to seven decimal places.',
              solution: [
                'Sol. Split along $AC$: triangle $ABC$ has sides 6, 4, $AC$ with angle $B$; triangle $ADC$ has sides 5, 3, $AC$ with angle $D$.',
                'The cyclicity equation: $\\angle B + \\angle D = 180^\\circ$, so $\\cos D = -\\cos B$. Law of cosines twice: $AC^2 = 52 - 48\\cos B$ and $AC^2 = 34 - 30\\cos D = 34 + 30\\cos B$.',
                'Equate: $52 - 48\\cos B = 34 + 30\\cos B$ gives $18 = 78\\cos B$, so $\\cos B = 3/13 \\approx 0.2307692$.',
                'Then $AC^2 = 52 - 48 \\cdot 3/13 = 532/13 \\approx 40.9230769$, so $AC = \\sqrt{532/13} \\approx 6.3971147$.',
                'Ptolemy finishes: $AC \\cdot BD = 6 \\cdot 3 + 4 \\cdot 5 = 38$, so $BD = 38/6.3971147 \\approx 5.9401780$ — and the engine\u2019s independent second run agrees: $BD^2 = 247/7 \\approx 35.2857143$.',
              ],
              answer: 'AC = √(532/13) ≈ 6.3971147 and BD = √(247/7) ≈ 5.9401780, with AC·BD = 38',
              figures: [
                {
                  caption: 'The diagonal-chase drill for Exercise 10: the cyclic 6-4-3-5 quadrilateral with both diagonals measured — cos B = 3/13 gives AC ≈ 6.3971147, and Ptolemy gives BD = 38/AC ≈ 5.9401780; the two runs agree on BD² = 247/7.',
                  svg: geo76SolChase('Solution diagram: cyclic quadrilateral with sides six, four, three and five on its circumcircle; both diagonals drawn with the angle chase and Ptolemy agreeing on the values.'),
                },
              ],
            },
            {
              q: 'A regular pentagon has side 3. Find its diagonal, and write the Ptolemy identity that four consecutive vertices satisfy.',
              solution: [
                'Sol. Scaling: the diagonal of a side-$s$ regular pentagon is $\\varphi s$, so here $d = 3\\varphi \\approx 4.8541020$.',
                'Name the quadrilateral of four consecutive vertices: sides $3, 3, 3$ and $3\\varphi$, diagonals $3\\varphi$ and $3\\varphi$.',
                'Ptolemy: $AC \\cdot BD = 3\\varphi \\cdot 3\\varphi = 9\\varphi^2$, and $AB \\cdot CD + BC \\cdot DA = 3 \\cdot 3 + 3 \\cdot 3\\varphi = 9 + 9\\varphi$.',
                'The identity: $9\\varphi^2 = 9 + 9\\varphi$ — the unit golden identity $\\varphi^2 = 1 + \\varphi$ multiplied by 9, verified numerically: $9 \\cdot 2.6180340 = 23.5623060 = 9 + 14.5623060$.',
                'So the diagonal is $3\\varphi \\approx 4.8541020$, and every side-$s$ pentagon repeats the same equation scaled by $s^2$.',
              ],
              answer: 'diagonal 3φ ≈ 4.8541020, with the Ptolemy identity 9φ² = 9 + 9φ',
            },
            {
              q: 'A parallelogram has sides 4 and 3 with a 60° angle. Compute both diagonals, run Ptolemy\u2019s inequality, and conclude about cyclicity.',
              solution: [
                'Sol. Coordinates: $A = (0, 0)$, $B = (4, 0)$, $D = (3\\cos 60^\\circ, 3\\sin 60^\\circ) = (1.5, 2.5980762)$, $C = B + D = (5.5, 2.5980762)$.',
                'Diagonal $AC$: from $(0,0)$ to $(5.5, 2.5980762)$: $\\sqrt{30.25 + 6.75} = \\sqrt{37} \\approx 6.0827625$.',
                'Diagonal $BD$: from $(4, 0)$ to $(1.5, 2.5980762)$: $\\sqrt{6.25 + 6.75} = \\sqrt{13} \\approx 3.6055513$.',
                'Ptolemy\u2019s inequality: $AC \\cdot BD = \\sqrt{37} \\cdot \\sqrt{13} = \\sqrt{481} \\approx 21.9317122$ against $AB \\cdot CD + BC \\cdot DA = 4 \\cdot 4 + 3 \\cdot 3 = 25$: $21.9317122 < 25$, STRICTLY less.',
                'Verdict: not cyclic (a parallelogram is cyclic iff it is a rectangle); the same four sides as the 3×4 rectangle — which reads $25 = 16 + 9$ with equality — lose about 3.07 units of diagonal product in the flex.',
              ],
              answer: 'AC·BD = √481 ≈ 21.9317122 < 25, strictly — the 60° flex is not cyclic',
              figures: [
                {
                  caption: 'The flex drill for Exercise 12: the 3×4 parallelogram at 60° with diagonals √37 ≈ 6.0828 and √13 ≈ 3.6056 — product √481 ≈ 21.9317122 < 25, against the cyclic rectangle\u2019s 25 = 25.',
                  svg: geo76SolFlex('Solution diagram: the three-by-four parallelogram flexed to sixty degrees with both diagonals drawn, beside the ghost of the cyclic rectangle; the product is strictly below twenty-five.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The Brahmagupta\u2013Ptolemy handshake. A cyclic quadrilateral has sides 5, 6, 7, 8. Find both diagonals, verify Ptolemy\u2019s product, and confirm the area by Lesson 7.4\u2019s formula.',
              solution: [
                'Sol. The supplementary-angle run: $\\cos B = (a^2 + b^2 - c^2 - d^2)/(2(ab + cd))$ with $a=5$, $b=6$, $c=7$, $d=8$: $(25 + 36 - 49 - 64)/(2(30 + 56)) = -52/172 = -13/43 \\approx -0.3023256$.',
                'Then $AC^2 = 25 + 36 - 2 \\cdot 30 \\cdot (-13/43) = 61 + 780/43 = 3403/43 \\approx 79.1395349$, so $AC = \\sqrt{3403/43} \\approx 8.8960404$.',
                'Same run at the other vertex: $\\cos A = (25 + 64 - 36 - 49)/(2(40 + 42)) = 4/164 = 1/41 \\approx 0.0243902$, so $BD^2 = 89 - 80/41 = 3569/41 \\approx 87.0487805$ and $BD \\approx 9.3299936$.',
                'Ptolemy verifies the pair: $AC \\cdot BD = 8.8960404 \\cdot 9.3299936 = 83.0000000 = 5 \\cdot 7 + 6 \\cdot 8 = 35 + 48$ — the engine checks $(AC \\cdot BD)^2 = 6889 = 83^2$ exactly.',
                'The handshake: Brahmagupta still owns the area — $s = 13$, $(s-a)(s-b)(s-c)(s-d) = 8 \\cdot 7 \\cdot 6 \\cdot 5 = 1680$, area $\\sqrt{1680} = 4\\sqrt{105} \\approx 40.9878031$ — two laws, one quadrilateral.',
              ],
              answer: 'AC ≈ 8.8960404 and BD ≈ 9.3299936 with AC·BD = 83; the area is 4√105 ≈ 40.9878031',
            },
            {
              q: 'The sine-addition engine at a second seat: verify the identity for a = 20° and b = 50°, both by the trigonometric formula and by running Ptolemy on the four unit-circle points 0°, 20°, 70°, −50°.',
              solution: [
                'Sol. The formula first: $\\sin 70^\\circ \\approx 0.9396926$, and $\\sin 20^\\circ \\cos 50^\\circ + \\cos 20^\\circ \\sin 50^\\circ \\approx 0.3420201 \\cdot 0.6427876 + 0.9396926 \\cdot 0.7660444 \\approx 0.2198463 + 0.7198463 = 0.9396926$ — equal.',
                'Now geometry: the chord engine reads the six chords of the seat $0^\\circ, 20^\\circ, 70^\\circ, -50^\\circ$: $AB = 2\\sin 10^\\circ \\approx 0.3472964$, $BC = DA = 2\\sin 25^\\circ \\approx 0.8452365$, $CD = 2\\sin 60^\\circ \\approx 1.7320508$, and both diagonals $AC = BD = 2\\sin 35^\\circ \\approx 1.1471529$.',
                'Ptolemy\u2019s left side: $AC \\cdot BD = (2\\sin 35^\\circ)^2 \\approx 1.3159598$.',
                'Ptolemy\u2019s right side: $AB \\cdot CD + BC \\cdot DA \\approx 0.3472964 \\cdot 1.7320508 + 0.8452365^2 \\approx 0.6015349 + 0.7144248 = 1.3159598$ — equal, to seven decimals.',
                'Dividing the identity by 4 recovers $\\sin(a+b) = \\sin a \\cos b + \\cos a \\sin b$: the same formula, now witnessed at a second seat.',
              ],
              answer: 'sin 70° ≈ 0.9396926 = 0.2198463 + 0.7198463, and AC·BD ≈ 1.3159598 = 0.6015349 + 0.7144248 — the addition formula witnessed geometrically',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The full inequality audit. A quadrilateral has vertices A = (0, 0), B = (4, 0), C = (5.5, 2.5980762), D = (1.5, 2.5980762). Compute all four sides and both diagonals, run Ptolemy\u2019s inequality, and decide cyclicity. Then show how the SAME four sides can be re-flexed into a quadrilateral where equality holds.',
              solution: [
                'Sol. The sides: $AB = 4$; $CD = |(5.5 - 1.5, 0)| = 4$; $BC = \\sqrt{(5.5-4)^2 + 2.5980762^2} = \\sqrt{2.25 + 6.75} = \\sqrt{9} = 3$; $DA = \\sqrt{1.5^2 + 2.5980762^2} = \\sqrt{9} = 3$ — a parallelogram with sides 4, 3, 4, 3.',
                'The diagonals: $AC = \\sqrt{5.5^2 + 2.5980762^2} = \\sqrt{30.25 + 6.75} = \\sqrt{37} \\approx 6.0827625$; $BD = \\sqrt{(4 - 1.5)^2 + 2.5980762^2} = \\sqrt{6.25 + 6.75} = \\sqrt{13} \\approx 3.6055513$.',
                'Ptolemy\u2019s inequality: $AC \\cdot BD = \\sqrt{37} \\cdot \\sqrt{13} = \\sqrt{481} \\approx 21.9317122$ against $AB \\cdot CD + BC \\cdot DA = 16 + 9 = 25$: $21.9317122 < 25$, STRICTLY less — the quadrilateral is NOT cyclic.',
                'The re-flex: the same four sides 4, 3, 4, 3 laid out as the 3×4 RECTANGLE have both diagonals equal to 5, and Ptolemy reads $5 \\cdot 5 = 25 = 16 + 9$ — EQUALITY, because the rectangle is cyclic.',
                'The conclusion, in full: the diagonal product 21.9317122 < 25 convicts the 60° flex; the maximal flex (the cyclic one) restores equality — Ptolemy\u2019s inequality with equality iff cyclic, witnessed on one pair of quadrilaterals that share their sides.',
              ],
              answer: 'AC·BD ≈ 21.9317122 < 25 = AB·CD + BC·DA, strictly: not cyclic; the 3×4 rectangle re-flex restores 25 = 25 — equality iff cyclic',
            },
          ],
        },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
