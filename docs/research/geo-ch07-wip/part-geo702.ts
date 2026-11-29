import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — violet family,      */
/* the angles-in-a-circle seat of the circle-theorem chapter)          */
/* ------------------------------------------------------------------ */
const c72 = {
  ink: '#4c1d95', // primary text — deep violet ink
  mid: '#5b21b6', // mid violet — circles, axes
  teal: '#6d28d9', // captions, arcs, secondary structure
  amber: '#d97706', // hypotenuses, motion arrows, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // centres / midpoints / right angles
  green: '#16a34a', // verdicts, bisectors, structure strokes
  panel: '#ede9fe', // violet tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#ddd6fe', // light separators (bar fills)
  faint: '#c4b5fd', // faint dots, grids
  white: '#ffffff',
  paper: '#f5f3ff',
}
const f72 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo72 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo72Txt = (
  x: number, y: number, s: string,
  size = 13, color = c72.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f72}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo72Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c72.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo72Dot = (x: number, y: number, color = c72.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo72Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo72RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c72.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vx * 0 + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo72Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo72Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo72Circ = (cx: number, cy: number, r: number, color = c72.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** filled sector: math angles m0..m1 in degrees, anticlockwise positive */
const geo72Sector = (
  cx: number, cy: number, r: number, m0: number, m1: number,
  fill: string, fillOp: number,
): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fill}" fill-opacity="${fillOp}"/>`
}

/** angle-mark arc given in MATH degrees (anticlockwise, y up) */
const geo72MArc = (
  cx: number, cy: number, r: number, m0: number, m1: number, color: string, w = 2, dash = '',
): string =>
  geo72Arc(cx, cy, r, (-m0 * Math.PI) / 180, (-m1 * Math.PI) / 180, color, w, dash)

/** point on a circle from a MATH-degree angle (y up) — the true-to-scale engine */
const geo72Pt = (cx: number, cy: number, r: number, m: number): [number, number] =>
  [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]

/** equal-length tick marks across a segment at (x, y), segment direction ang (deg) */
const geo72Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 4.5, gap = 5.5): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const vx = -uy, vy = ux
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo72Line(x + ux * o - vx * half, y + uy * o - vy * half, x + ux * o + vx * half, y + uy * o + vy * half, color, 2.2)
  }
  return s
}

const geo72Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g72num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the 110° stage: one arc, two readers              */
/* ------------------------------------------------------------------ */
const geo72Stage = (aria: string): string => {
  const parts: string[] = []
  const cx = 225, cy = 220, R = 140
  const A = geo72Pt(cx, cy, R, -55), B = geo72Pt(cx, cy, R, 55), P = geo72Pt(cx, cy, R, 180)
  parts.push(geo72Txt(320, 26, 'THE 110° STAGE: ONE ARC, TWO READERS', 13, c72.ink, 'middle', '700'))
  // both sectors shaded: major (violet, where P lives) and minor (amber)
  parts.push(geo72Sector(cx, cy, R, 55, 305, c72.panel, 0.55))
  parts.push(geo72Sector(cx, cy, R, -55, 55, c72.panel2, 0.8))
  parts.push(geo72Circ(cx, cy, R, c72.mid, 3))
  // the two arcs: major teal, minor amber
  parts.push(geo72Arc(cx, cy, R, (55 * Math.PI) / 180, (305 * Math.PI) / 180, c72.teal, 3.5))
  parts.push(geo72Arc(cx, cy, R, (55 * Math.PI) / 180, (-55 * Math.PI) / 180, c72.amber, 5))
  // structure: radii, the chords from P, the chord AB itself
  parts.push(geo72Line(cx, cy, A[0], A[1], c72.ink, 2.6))
  parts.push(geo72Line(cx, cy, B[0], B[1], c72.ink, 2.6))
  parts.push(geo72Line(P[0], P[1], A[0], A[1], c72.ink, 2.4))
  parts.push(geo72Line(P[0], P[1], B[0], B[1], c72.ink, 2.4))
  parts.push(geo72Line(A[0], A[1], B[0], B[1], c72.green, 2.6))
  // angle marks: 110° at O, 55° at P
  parts.push(geo72MArc(cx, cy, 36, -55, 55, c72.red, 2))
  parts.push(geo72MArc(P[0], P[1], 28, -27.5, 27.5, c72.red, 2))
  // dots
  parts.push(geo72Dot(cx, cy, c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(P[0], P[1], c72.ink, 4))
  // labels (nudged into clear pockets)
  parts.push(geo72Txt(280, 224, '110°', 12.5, c72.red))
  parts.push(geo72Txt(128, 224, '55°', 12.5, c72.red))
  parts.push(geo72Txt(322, 92, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(322, 348, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(70, 208, 'P', 12.5, c72.ink))
  parts.push(geo72Txt(214, 244, 'O', 12.5, c72.red, 'end'))
  parts.push(geo72Txt(262, 206, 'r = 5', 11.5, c72.amber))
  parts.push(geo72Txt(98, 80, 'major arc 250°', 11.5, c72.teal))
  parts.push(geo72Txt(430, 330, 'minor arc 110°', 11.5, c72.amber))
  parts.push(geo72Txt(320, 428, 'the centre reads 110°, every point of the major arc reads 55°', 12, c72.teal))
  return geo72Svg(640, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the Theorem 9 proof machine (case I)              */
/* ------------------------------------------------------------------ */
const geo72Theorem9 = (aria: string): string => {
  const parts: string[] = []
  const cx = 225, cy = 225, R = 135
  const A = geo72Pt(cx, cy, R, -55), B = geo72Pt(cx, cy, R, 55), P = geo72Pt(cx, cy, R, 180), X = geo72Pt(cx, cy, R, 0)
  parts.push(geo72Txt(320, 26, 'THEOREM 9, CASE I: THE AUXILIARY RADIUS OP', 13, c72.ink, 'middle', '700'))
  parts.push(geo72Circ(cx, cy, R, c72.mid, 3))
  parts.push(geo72Arc(cx, cy, R, (55 * Math.PI) / 180, (-55 * Math.PI) / 180, c72.amber, 4))
  // the auxiliary line PX through O
  parts.push(geo72Line(P[0], P[1], X[0], X[1], c72.amber, 2.4))
  // structure
  parts.push(geo72Line(cx, cy, A[0], A[1], c72.ink, 2.6))
  parts.push(geo72Line(cx, cy, B[0], B[1], c72.ink, 2.6))
  parts.push(geo72Line(P[0], P[1], A[0], A[1], c72.ink, 2.4))
  parts.push(geo72Line(P[0], P[1], B[0], B[1], c72.ink, 2.4))
  // angle marks at O: 2α below OX, 2β above OX
  parts.push(geo72MArc(cx, cy, 44, -55, 0, c72.red, 2))
  parts.push(geo72MArc(cx, cy, 30, 0, 55, c72.orange, 2))
  // angle marks at P: α and β
  parts.push(geo72MArc(P[0], P[1], 30, 0, 27.5, c72.red, 2))
  parts.push(geo72MArc(P[0], P[1], 44, -27.5, 0, c72.orange, 2))
  // base-angle marks at A and B
  parts.push(geo72MArc(A[0], A[1], 24, 62.5, 117.5, c72.green, 2))
  parts.push(geo72MArc(B[0], B[1], 24, 62.5, 117.5, c72.green, 2))
  // equal-radius ticks
  parts.push(geo72Tick((cx + A[0]) / 2, (cy + A[1]) / 2, 55, c72.red, 1))
  parts.push(geo72Tick((cx + B[0]) / 2, (cy + B[1]) / 2, -55, c72.red, 1))
  parts.push(geo72Tick((P[0] + X[0]) / 2, cy, 0, c72.red, 1))
  // dots
  parts.push(geo72Dot(cx, cy, c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(P[0], P[1], c72.ink, 4))
  parts.push(geo72Dot(X[0], X[1], c72.ink, 4))
  // labels (nudged into clear pockets)
  parts.push(geo72Txt(291.5, 263.6, '2α = 55°', 11.5, c72.red))
  parts.push(geo72Txt(291.5, 190.4, '2β = 55°', 11.5, c72.orange))
  parts.push(geo72Txt(196.9, 251.2, 'α = 27.5°', 11.5, c72.red))
  parts.push(geo72Txt(196.9, 198.8, 'β = 27.5°', 11.5, c72.orange))
  parts.push(geo72Txt(264.9, 302.7, 'α', 12, c72.green))
  parts.push(geo72Txt(264.9, 147.3, 'β', 12, c72.green))
  parts.push(geo72Txt(320, 100, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(318, 352, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(75, 212, 'P', 12.5, c72.ink))
  parts.push(geo72Txt(376, 210, 'X', 12.5, c72.ink))
  parts.push(geo72Txt(260, 242, 'O', 12.5, c72.red))
  parts.push(geo72Txt(320, 438, 'the exterior angle at O counts each base angle twice', 12, c72.teal))
  return geo72Svg(640, 450, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the Thales semicircle family                     */
/* ------------------------------------------------------------------ */
const geo72Thales = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 225, R = 130
  const A: [number, number] = [cx - R, cy], B: [number, number] = [cx + R, cy]
  const P1 = geo72Pt(cx, cy, R, 140), P2 = geo72Pt(cx, cy, R, 90), P3 = geo72Pt(cx, cy, R, 40)
  parts.push(geo72Txt(320, 26, 'THE SEMICIRCLE FAMILY: EVERY POINT READS A RIGHT ANGLE', 13, c72.ink, 'middle', '700'))
  parts.push(geo72Sector(cx, cy, R, 0, 180, c72.panel, 0.5))
  parts.push(geo72Circ(cx, cy, R, c72.mid, 3))
  // diameter
  parts.push(geo72Line(A[0], A[1], B[0], B[1], c72.amber, 3))
  // the six legs
  for (const P of [P1, P2, P3]) {
    parts.push(geo72Line(P[0], P[1], A[0], A[1], c72.ink, 2.2))
    parts.push(geo72Line(P[0], P[1], B[0], B[1], c72.ink, 2.2))
  }
  // right-angle marks at each Pi (unit vectors toward A and B)
  const uTo = (P: [number, number], Q: [number, number]): [number, number] => {
    const d = Math.hypot(Q[0] - P[0], Q[1] - P[1])
    return [(Q[0] - P[0]) / d, (Q[1] - P[1]) / d]
  }
  for (const P of [P1, P2, P3]) {
    const u = uTo(P, A), v = uTo(P, B)
    parts.push(geo72RA(P[0], P[1], u[0], u[1], v[0], v[1], 13, c72.red))
  }
  // dots
  parts.push(geo72Dot(cx, cy, c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(P1[0], P1[1], c72.ink, 4))
  parts.push(geo72Dot(P2[0], P2[1], c72.ink, 4))
  parts.push(geo72Dot(P3[0], P3[1], c72.ink, 4))
  // labels (nudged into clear pockets)
  parts.push(geo72Txt(200.5, 124.7, '90°', 11.5, c72.red))
  parts.push(geo72Txt(320, 66, '90°', 11.5, c72.red))
  parts.push(geo72Txt(439.5, 124.7, '90°', 11.5, c72.red))
  parts.push(geo72Txt(176, 250, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(464, 250, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(305, 248, 'O', 12.5, c72.red, 'end'))
  parts.push(geo72Txt(320, 385, 'three points, three right angles — the diameter always sees 90°', 12, c72.teal))
  return geo72Svg(640, 400, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the hypotenuse-diameter converse                 */
/* ------------------------------------------------------------------ */
const geo72Converse = (aria: string): string => {
  const parts: string[] = []
  const A: [number, number] = [140, 330], B: [number, number] = [260, 330], C: [number, number] = [260, 240]
  const M: [number, number] = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]
  parts.push(geo72Txt(320, 26, 'THE CONVERSE: THE HYPOTENUSE IS THE DIAMETER', 13, c72.ink, 'middle', '700'))
  parts.push(geo72Circ(M[0], M[1], 75, c72.mid, 2.6))
  // triangle: legs ink, hypotenuse amber
  parts.push(geo72Line(A[0], A[1], B[0], B[1], c72.ink, 2.6))
  parts.push(geo72Line(B[0], B[1], C[0], C[1], c72.ink, 2.6))
  parts.push(geo72Line(A[0], A[1], C[0], C[1], c72.amber, 3))
  // right angle at B
  parts.push(geo72RA(B[0], B[1], -1, 0, 0, -1, 14, c72.ink))
  // auxiliary radii from M (thin: 1.8)
  parts.push(geo72Line(M[0], M[1], A[0], A[1], c72.faint, 1.8))
  parts.push(geo72Line(M[0], M[1], B[0], B[1], c72.faint, 1.8))
  parts.push(geo72Line(M[0], M[1], C[0], C[1], c72.faint, 1.8))
  // dots
  parts.push(geo72Dot(M[0], M[1], c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(C[0], C[1], c72.ink, 4))
  // labels (nudged into clear pockets)
  parts.push(geo72Txt(128, 350, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(274, 350, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(278, 230, 'C', 12.5, c72.ink))
  parts.push(geo72Txt(184, 276, 'M', 12.5, c72.red, 'end'))
  parts.push(geo72Txt(160.4, 294.7, '5', 11.5, c72.amber))
  parts.push(geo72Txt(200, 344, '4', 11.5, c72.ink))
  parts.push(geo72Txt(176, 258, 'r = 2.5', 11.5, c72.red))
  parts.push(geo72Txt(280, 250, '3', 11.5, c72.ink))
  parts.push(geo72Txt(320, 385, 'a right triangle carries its own circle: centre at the hypotenuse midpoint', 12, c72.teal))
  return geo72Svg(640, 400, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the same-segment slide                           */
/* ------------------------------------------------------------------ */
const geo72Slide = (aria: string): string => {
  const parts: string[] = []
  const cx = 225, cy = 220, R = 140
  const A = geo72Pt(cx, cy, R, -55), B = geo72Pt(cx, cy, R, 55)
  const P1 = geo72Pt(cx, cy, R, 130), P2 = geo72Pt(cx, cy, R, 180), P3 = geo72Pt(cx, cy, R, 230)
  parts.push(geo72Txt(320, 26, 'THE SAME-SEGMENT SLIDE: 55° AT EVERY POSITION', 13, c72.ink, 'middle', '700'))
  // the major segment shaded (where the sliding happens)
  parts.push(`<path d="M ${A[0].toFixed(1)} ${A[1].toFixed(1)} A ${R} ${R} 0 1 1 ${B[0].toFixed(1)} ${B[1].toFixed(1)} Z" fill="${c72.panel}" fill-opacity="0.5"/>`)
  parts.push(geo72Circ(cx, cy, R, c72.mid, 3))
  // the faint radii carrying the 110°
  parts.push(geo72Line(cx, cy, A[0], A[1], c72.faint, 1.8))
  parts.push(geo72Line(cx, cy, B[0], B[1], c72.faint, 1.8))
  parts.push(geo72MArc(cx, cy, 30, -55, 55, c72.red, 2))
  // the chord
  parts.push(geo72Line(A[0], A[1], B[0], B[1], c72.green, 2.6))
  // three readers, three colours
  parts.push(geo72Line(P1[0], P1[1], A[0], A[1], c72.teal, 2.2))
  parts.push(geo72Line(P1[0], P1[1], B[0], B[1], c72.teal, 2.2))
  parts.push(geo72Line(P2[0], P2[1], A[0], A[1], c72.ink, 2.2))
  parts.push(geo72Line(P2[0], P2[1], B[0], B[1], c72.ink, 2.2))
  parts.push(geo72Line(P3[0], P3[1], A[0], A[1], c72.orange, 2.2))
  parts.push(geo72Line(P3[0], P3[1], B[0], B[1], c72.orange, 2.2))
  // angle marks
  parts.push(geo72MArc(P1[0], P1[1], 22, 58.5, 88.5, c72.teal, 2))
  parts.push(geo72MArc(P2[0], P2[1], 22, -27.5, 27.5, c72.red, 2))
  parts.push(geo72MArc(P3[0], P3[1], 22, -88.5, -58.5, c72.orange, 2))
  // dots
  parts.push(geo72Dot(cx, cy, c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(P1[0], P1[1], c72.ink, 4))
  parts.push(geo72Dot(P2[0], P2[1], c72.ink, 4))
  parts.push(geo72Dot(P3[0], P3[1], c72.ink, 4))
  // labels (nudged into clear pockets)
  parts.push(geo72Txt(174, 137.4, '55°', 11.5, c72.teal))
  parts.push(geo72Txt(128, 224, '55°', 11.5, c72.red))
  parts.push(geo72Txt(174, 302.6, '55°', 11.5, c72.orange))
  parts.push(geo72Txt(280, 224, '110°', 12, c72.red))
  parts.push(geo72Txt(120, 100, 'P₁', 12.5, c72.ink))
  parts.push(geo72Txt(70, 208, 'P₂', 12.5, c72.ink))
  parts.push(geo72Txt(120, 340, 'P₃', 12.5, c72.ink))
  parts.push(geo72Txt(322, 92, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(322, 348, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(222, 254, 'O', 12.5, c72.red, 'end'))
  parts.push(geo72Txt(320, 428, 'as P slides along the major arc, ∠APB stays 55° — both are half the same 110°', 12, c72.teal))
  return geo72Svg(640, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — opposite segments: the supplement                 */
/* ------------------------------------------------------------------ */
const geo72Opposite = (aria: string): string => {
  const parts: string[] = []
  const cx = 225, cy = 220, R = 140
  const A = geo72Pt(cx, cy, R, -55), B = geo72Pt(cx, cy, R, 55)
  const P = geo72Pt(cx, cy, R, 180), Q = geo72Pt(cx, cy, R, 0)
  parts.push(geo72Txt(320, 26, 'OPPOSITE SEGMENTS: THE SUPPLEMENT', 13, c72.ink, 'middle', '700'))
  // minor segment amber, major segment violet
  parts.push(`<path d="M ${A[0].toFixed(1)} ${A[1].toFixed(1)} A ${R} ${R} 0 0 0 ${B[0].toFixed(1)} ${B[1].toFixed(1)} Z" fill="${c72.panel2}" fill-opacity="0.8"/>`)
  parts.push(`<path d="M ${A[0].toFixed(1)} ${A[1].toFixed(1)} A ${R} ${R} 0 1 1 ${B[0].toFixed(1)} ${B[1].toFixed(1)} Z" fill="${c72.panel}" fill-opacity="0.4"/>`)
  parts.push(geo72Circ(cx, cy, R, c72.mid, 3))
  // radii + central mark
  parts.push(geo72Line(cx, cy, A[0], A[1], c72.ink, 2.6))
  parts.push(geo72Line(cx, cy, B[0], B[1], c72.ink, 2.6))
  parts.push(geo72MArc(cx, cy, 36, -55, 55, c72.red, 2))
  // the chord
  parts.push(geo72Line(A[0], A[1], B[0], B[1], c72.green, 2.6))
  // the two readers
  parts.push(geo72Line(P[0], P[1], A[0], A[1], c72.ink, 2.4))
  parts.push(geo72Line(P[0], P[1], B[0], B[1], c72.ink, 2.4))
  parts.push(geo72Line(Q[0], Q[1], A[0], A[1], c72.orange, 2.4))
  parts.push(geo72Line(Q[0], Q[1], B[0], B[1], c72.orange, 2.4))
  parts.push(geo72MArc(P[0], P[1], 28, -27.5, 27.5, c72.red, 2))
  parts.push(geo72MArc(Q[0], Q[1], 30, 117.5, 242.5, c72.red, 2))
  // dots
  parts.push(geo72Dot(cx, cy, c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(P[0], P[1], c72.ink, 4))
  parts.push(geo72Dot(Q[0], Q[1], c72.ink, 4))
  // labels (nudged into clear pockets)
  parts.push(geo72Txt(128, 224, '55°', 12, c72.red))
  parts.push(geo72Txt(335, 224, '125°', 12, c72.red))
  parts.push(geo72Txt(280, 224, '110°', 12, c72.red))
  parts.push(geo72Txt(322, 92, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(322, 348, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(70, 208, 'P', 12.5, c72.ink))
  parts.push(geo72Txt(382, 208, 'Q', 12.5, c72.ink))
  parts.push(geo72Txt(214, 244, 'O', 12.5, c72.red, 'end'))
  parts.push(geo72Txt(320, 428, 'opposite arcs, supplementary readers: 55° + 125° = 180°', 12, c72.teal))
  return geo72Svg(640, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the cyclic quadrilateral preview                 */
/* ------------------------------------------------------------------ */
const geo72Quad = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 215, R = 150
  const A = geo72Pt(cx, cy, R, 90), B = geo72Pt(cx, cy, R, 50), C = geo72Pt(cx, cy, R, -70), D = geo72Pt(cx, cy, R, -90)
  parts.push(geo72Txt(320, 26, 'THE CYCLIC QUADRILATERAL: BOTH PAIRS SUPPLEMENTARY', 13, c72.ink, 'middle', '700'))
  // the shaded quadrilateral
  parts.push(geo72Poly([A, B, C, D], c72.panel, 0.6, c72.ink, 2.6))
  parts.push(geo72Circ(cx, cy, R, c72.mid, 3))
  // DA is a diameter — amber
  parts.push(geo72Line(D[0], D[1], A[0], A[1], c72.amber, 3))
  // angle marks at the four vertices
  parts.push(geo72MArc(A[0], A[1], 26, 168, 262, c72.red, 2))
  parts.push(geo72MArc(B[0], B[1], 26, 218, 318, c72.red, 2))
  parts.push(geo72MArc(C[0], C[1], 26, 268, 8, c72.red, 2))
  parts.push(geo72MArc(D[0], D[1], 26, 318, 58, c72.red, 2))
  // dots + centre
  parts.push(geo72Dot(cx, cy, c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(C[0], C[1], c72.ink, 4))
  parts.push(geo72Dot(D[0], D[1], c72.ink, 4))
  // labels (nudged into clear pockets)
  parts.push(geo72Txt(320, 48, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(434, 88, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(385, 375, 'C', 12.5, c72.ink))
  parts.push(geo72Txt(305, 385, 'D', 12.5, c72.ink))
  parts.push(geo72Txt(343.9, 97.1, '70°', 12, c72.red))
  parts.push(geo72Txt(379, 123.2, '100°', 12, c72.red))
  parts.push(geo72Txt(340.2, 324.8, '110°', 12, c72.red))
  parts.push(geo72Txt(339.2, 342, '80°', 12, c72.red))
  parts.push(geo72Txt(378.8, 53.4, '40°', 11, c72.teal))
  parts.push(geo72Txt(495.3, 245.9, '120°', 11, c72.teal))
  parts.push(geo72Txt(349.9, 384.4, '20°', 11, c72.teal))
  parts.push(geo72Txt(128, 215, 'DA = 180°', 11, c72.teal))
  parts.push(geo72Txt(320, 428, 'both pairs supplementary: 70 + 110 = 180 and 100 + 80 = 180; DA is a diameter', 12, c72.teal))
  return geo72Svg(640, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the inscribed census: hexagon and square          */
/* ------------------------------------------------------------------ */
const geo72Census = (aria: string): string => {
  const parts: string[] = []
  // --- hexagon ---
  {
    const cx = 170, cy = 190, R = 105
    const V = [0, 60, 120, 180, 240, 300].map((m) => geo72Pt(cx, cy, R, m))
    const P = V[3]
    parts.push(geo72Txt(170, 30, 'HEXAGON: 60° AT O → 30° ON THE ARC', 12.5, c72.ink, 'middle', '700'))
    parts.push(geo72Poly(V, c72.panel, 0.4, c72.ink, 2.4))
    parts.push(geo72Circ(cx, cy, R, c72.mid, 2.6))
    parts.push(geo72Line(cx, cy, V[0][0], V[0][1], c72.ink, 2.2))
    parts.push(geo72Line(cx, cy, V[1][0], V[1][1], c72.ink, 2.2))
    parts.push(geo72Line(P[0], P[1], V[0][0], V[0][1], c72.amber, 2.2))
    parts.push(geo72Line(P[0], P[1], V[1][0], V[1][1], c72.amber, 2.2))
    parts.push(geo72MArc(cx, cy, 30, 0, 60, c72.red, 2))
    parts.push(geo72MArc(P[0], P[1], 26, 0, 30, c72.red, 2))
    parts.push(geo72Dot(cx, cy, c72.red, 4.5))
    for (const v of V) parts.push(geo72Dot(v[0], v[1], c72.ink, 3.6))
    parts.push(geo72Txt(209.8, 167, '60°', 11.5, c72.red))
    parts.push(geo72Txt(124.9, 174, '30°', 11.5, c72.red))
    parts.push(geo72Txt(290, 196, 'V₀', 12, c72.ink))
    parts.push(geo72Txt(236, 84, 'V₁', 12, c72.ink))
    parts.push(geo72Txt(48, 176, 'P', 12, c72.ink))
    parts.push(geo72Txt(170, 213, 'O', 12, c72.red))
    parts.push(geo72Txt(170, 330, 'side = r = 5; interior 120° = ½ × 240°', 11.5, c72.teal))
  }
  // --- square ---
  {
    const cx = 470, cy = 190, R = 105
    const S = [45, 135, 225, 315].map((m) => geo72Pt(cx, cy, R, m))
    parts.push(geo72Txt(470, 30, 'SQUARE: 90° AT O → 45° ON THE ARC', 12.5, c72.ink, 'middle', '700'))
    parts.push(geo72Poly(S, c72.panel2, 0.5, c72.ink, 2.4))
    parts.push(geo72Circ(cx, cy, R, c72.mid, 2.6))
    parts.push(geo72Line(cx, cy, S[0][0], S[0][1], c72.ink, 2.2))
    parts.push(geo72Line(cx, cy, S[1][0], S[1][1], c72.ink, 2.2))
    parts.push(geo72Line(S[2][0], S[2][1], S[0][0], S[0][1], c72.amber, 2.2))
    parts.push(geo72Line(S[2][0], S[2][1], S[1][0], S[1][1], c72.ink, 2.2))
    parts.push(geo72MArc(cx, cy, 30, 45, 135, c72.red, 2))
    parts.push(geo72MArc(S[2][0], S[2][1], 26, 45, 90, c72.red, 2))
    parts.push(geo72Dot(cx, cy, c72.red, 4.5))
    for (const s of S) parts.push(geo72Dot(s[0], s[1], c72.ink, 3.6))
    parts.push(geo72Txt(470, 146, '90°', 11.5, c72.red))
    parts.push(geo72Txt(414.2, 219.9, '45°', 11.5, c72.red))
    parts.push(geo72Txt(562, 102, 'S₀', 12, c72.ink))
    parts.push(geo72Txt(383, 102, 'S₁', 12, c72.ink))
    parts.push(geo72Txt(383, 278, 'S₂', 12, c72.ink))
    parts.push(geo72Txt(470, 213, 'O', 12, c72.red))
    parts.push(geo72Txt(470, 330, 'side = 5√2 ≈ 7.07; interior 90°', 11.5, c72.teal))
  }
  return geo72Svg(640, 350, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the arc-half dial (84° → 42°)                     */
/* ------------------------------------------------------------------ */
const geo72Dial = (aria: string): string => {
  const parts: string[] = []
  const cx = 250, cy = 225, R = 130
  const A = geo72Pt(cx, cy, R, -42), B = geo72Pt(cx, cy, R, 42), P = geo72Pt(cx, cy, R, 180)
  parts.push(geo72Txt(320, 26, 'THE ARC-HALF DIAL: 84° IN, 42° OUT', 13, c72.ink, 'middle', '700'))
  parts.push(geo72Sector(cx, cy, R, -42, 42, c72.panel2, 0.75))
  parts.push(geo72Circ(cx, cy, R, c72.mid, 3))
  parts.push(geo72Arc(cx, cy, R, (42 * Math.PI) / 180, (-42 * Math.PI) / 180, c72.amber, 5))
  parts.push(geo72Line(cx, cy, A[0], A[1], c72.ink, 2.6))
  parts.push(geo72Line(cx, cy, B[0], B[1], c72.ink, 2.6))
  parts.push(geo72Line(P[0], P[1], A[0], A[1], c72.ink, 2.4))
  parts.push(geo72Line(P[0], P[1], B[0], B[1], c72.ink, 2.4))
  parts.push(geo72Line(A[0], A[1], B[0], B[1], c72.green, 2.6))
  parts.push(geo72MArc(cx, cy, 38, -42, 42, c72.red, 2))
  parts.push(geo72MArc(P[0], P[1], 28, -21, 21, c72.red, 2))
  parts.push(geo72Dot(cx, cy, c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(P[0], P[1], c72.ink, 4))
  // labels (nudged into clear pockets)
  parts.push(geo72Txt(306, 229, '84°', 12, c72.red))
  parts.push(geo72Txt(168, 229, '42°', 12, c72.red))
  parts.push(geo72Txt(364, 326, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(364, 126, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(105, 212, 'P', 12.5, c72.ink))
  parts.push(geo72Txt(239, 249, 'O', 12.5, c72.red, 'end'))
  parts.push(geo72Txt(415, 229, 'arc 84°', 11.5, c72.amber))
  parts.push(geo72Txt(480, 300, 'chord = 6.6913061', 11.5, c72.ink))
  parts.push(geo72Txt(480, 325, 'arc = 7.3303829', 11.5, c72.ink))
  parts.push(geo72Txt(480, 180, 'inscribed = ½ × arc', 12, c72.green))
  parts.push(geo72Txt(320, 408, 'the inscribed angle is half the intercepted arc, whatever the radius', 12, c72.teal))
  return geo72Svg(640, 420, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the stage read both ways (110° → 55°, 125°)    */
/* ------------------------------------------------------------------ */
const geo72SolBothWays = (aria: string): string => {
  const parts: string[] = []
  const cx = 225, cy = 230, R = 140
  const A = geo72Pt(cx, cy, R, -55), B = geo72Pt(cx, cy, R, 55)
  const P = geo72Pt(cx, cy, R, 180), Q = geo72Pt(cx, cy, R, 0)
  parts.push(geo72Txt(320, 26, 'THE STAGE READ BOTH WAYS: 55° AND 125°', 13, c72.ink, 'middle', '700'))
  parts.push(geo72Sector(cx, cy, R, -55, 55, c72.panel2, 0.8))
  parts.push(geo72Sector(cx, cy, R, 55, 305, c72.panel, 0.5))
  parts.push(geo72Circ(cx, cy, R, c72.mid, 3))
  parts.push(geo72Arc(cx, cy, R, (-55 * Math.PI) / 180, (55 * Math.PI) / 180, c72.amber, 5))
  parts.push(geo72Line(cx, cy, A[0], A[1], c72.ink, 2.6))
  parts.push(geo72Line(cx, cy, B[0], B[1], c72.ink, 2.6))
  parts.push(geo72Line(A[0], A[1], B[0], B[1], c72.green, 2.6))
  parts.push(geo72Line(P[0], P[1], A[0], A[1], c72.ink, 2.4))
  parts.push(geo72Line(P[0], P[1], B[0], B[1], c72.ink, 2.4))
  parts.push(geo72Line(Q[0], Q[1], A[0], A[1], c72.orange, 2.4))
  parts.push(geo72Line(Q[0], Q[1], B[0], B[1], c72.orange, 2.4))
  parts.push(geo72MArc(cx, cy, 36, -55, 55, c72.red, 2))
  parts.push(geo72MArc(P[0], P[1], 28, -27.5, 27.5, c72.red, 2))
  parts.push(geo72MArc(Q[0], Q[1], 30, 117.5, 242.5, c72.red, 2))
  parts.push(geo72Dot(cx, cy, c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(P[0], P[1], c72.ink, 4))
  parts.push(geo72Dot(Q[0], Q[1], c72.ink, 4))
  parts.push(geo72Txt(280, 234, '110°', 12, c72.red))
  parts.push(geo72Txt(128, 234, '55°', 12, c72.red))
  parts.push(geo72Txt(335, 234, '125°', 12, c72.red))
  parts.push(geo72Txt(322, 102, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(322, 358, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(70, 218, 'P', 12.5, c72.ink))
  parts.push(geo72Txt(382, 218, 'Q', 12.5, c72.ink))
  parts.push(geo72Txt(214, 254, 'O', 12.5, c72.red, 'end'))
  parts.push(geo72Txt(98, 90, 'major arc 250°', 11.5, c72.teal))
  parts.push(geo72Txt(430, 340, 'minor arc 110°', 11.5, c72.amber))
  parts.push(geo72Txt(320, 438, 'one arc, two readers: 55° + 125° = 180°', 12, c72.teal))
  return geo72Svg(640, 450, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the 96° chase (48° → 96° → 132°)               */
/* ------------------------------------------------------------------ */
const geo72SolChase = (aria: string): string => {
  const parts: string[] = []
  const cx = 225, cy = 230, R = 140
  const A = geo72Pt(cx, cy, R, -48), B = geo72Pt(cx, cy, R, 48)
  const P = geo72Pt(cx, cy, R, 180), Q = geo72Pt(cx, cy, R, 0)
  parts.push(geo72Txt(320, 26, 'THE 96° CHASE: ONE CENTRAL ANGLE, THREE READINGS', 13, c72.ink, 'middle', '700'))
  parts.push(geo72Sector(cx, cy, R, -48, 48, c72.panel2, 0.8))
  parts.push(geo72Sector(cx, cy, R, 48, 312, c72.panel, 0.5))
  parts.push(geo72Circ(cx, cy, R, c72.mid, 3))
  parts.push(geo72Arc(cx, cy, R, (-48 * Math.PI) / 180, (48 * Math.PI) / 180, c72.amber, 5))
  parts.push(geo72Line(cx, cy, A[0], A[1], c72.ink, 2.6))
  parts.push(geo72Line(cx, cy, B[0], B[1], c72.ink, 2.6))
  parts.push(geo72Line(A[0], A[1], B[0], B[1], c72.green, 2.6))
  parts.push(geo72Line(P[0], P[1], A[0], A[1], c72.ink, 2.4))
  parts.push(geo72Line(P[0], P[1], B[0], B[1], c72.ink, 2.4))
  parts.push(geo72Line(Q[0], Q[1], A[0], A[1], c72.orange, 2.4))
  parts.push(geo72Line(Q[0], Q[1], B[0], B[1], c72.orange, 2.4))
  parts.push(geo72MArc(cx, cy, 36, -48, 48, c72.red, 2))
  parts.push(geo72MArc(P[0], P[1], 28, -24, 24, c72.red, 2))
  parts.push(geo72MArc(Q[0], Q[1], 30, 114, 246, c72.red, 2))
  parts.push(geo72Dot(cx, cy, c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(P[0], P[1], c72.ink, 4))
  parts.push(geo72Dot(Q[0], Q[1], c72.ink, 4))
  parts.push(geo72Txt(283, 234, '96°', 12, c72.red))
  parts.push(geo72Txt(128, 234, '48°', 12, c72.red))
  parts.push(geo72Txt(340, 234, '132°', 12, c72.red))
  parts.push(geo72Txt(336, 112, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(336, 348, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(70, 218, 'P', 12.5, c72.ink))
  parts.push(geo72Txt(382, 218, 'Q', 12.5, c72.ink))
  parts.push(geo72Txt(214, 254, 'O', 12.5, c72.red, 'end'))
  parts.push(geo72Txt(475, 180, 'minor arc = 96°', 11.5, c72.amber))
  parts.push(geo72Txt(480, 320, 'major arc = 264°', 11.5, c72.teal))
  parts.push(geo72Txt(320, 438, 'double 48 to 96, or halve 264: both land ∠AQB = 132°', 12, c72.teal))
  return geo72Svg(640, 450, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the fourth-angle ladder (arcs bar 40/120/20/180)*/
/* ------------------------------------------------------------------ */
const geo72SolLadder = (aria: string): string => {
  const parts: string[] = []
  const x0 = 40, W = 560, yT = 60, yB = 100
  const wA = (W * 40) / 360, wB = (W * 120) / 360, wC = (W * 20) / 360, wD = (W * 180) / 360
  const x1 = x0 + wA, x2 = x1 + wB, x3 = x2 + wC, x4 = x3 + wD
  parts.push(geo72Txt(320, 24, 'THE FOURTH-ANGLE LADDER: ARCS INTO ANGLES', 13, c72.ink, 'middle', '700'))
  parts.push(geo72Poly([[x0, yT], [x1, yT], [x1, yB], [x0, yB]], c72.panel, 0.9, c72.ink, 2.4))
  parts.push(geo72Poly([[x1, yT], [x2, yT], [x2, yB], [x1, yB]], c72.panel2, 0.9, c72.ink, 2.4))
  parts.push(geo72Poly([[x2, yT], [x3, yT], [x3, yB], [x2, yB]], c72.sep, 1, c72.ink, 2.4))
  parts.push(geo72Poly([[x3, yT], [x4, yT], [x4, yB], [x3, yB]], c72.faint, 0.7, c72.ink, 2.4))
  parts.push(geo72Line(x1, 64, x1, 96, c72.ink, 2.2))
  parts.push(geo72Line(x2, 64, x2, 96, c72.ink, 2.2))
  parts.push(geo72Line(x3, 64, x3, 96, c72.ink, 2.2))
  parts.push(geo72Txt(x0 + wA / 2, 48, 'AB 40°', 11.5, c72.ink))
  parts.push(geo72Txt(x1 + wB / 2, 48, 'BC 120°', 11.5, c72.ink))
  parts.push(geo72Txt(x2 + wC / 2, 48, 'CD 20°', 11.5, c72.ink))
  parts.push(geo72Txt(x3 + wD / 2, 48, 'DA 180° (diameter)', 11.5, c72.teal))
  parts.push(geo72Txt(320, 134, '∠A = ½(arc BC + arc CD) = ½(120° + 20°) = 70°', 12.5, c72.ink))
  parts.push(geo72Txt(320, 162, '∠B = ½(arc CD + arc DA) = ½(20° + 180°) = 100°', 12.5, c72.ink))
  parts.push(geo72Txt(320, 190, '∠C = ½(arc DA + arc AB) = ½(180° + 40°) = 110°', 12.5, c72.ink))
  parts.push(geo72Txt(320, 218, '∠D = ½(arc AB + arc BC) = ½(40° + 120°) = 80°', 12.5, c72.ink))
  parts.push(geo72Txt(320, 252, 'checks: 70 + 110 = 180, 100 + 80 = 180, 70 + 100 + 110 + 80 = 360', 12, c72.green))
  parts.push(geo72Txt(320, 284, 'four arcs stack to 360°; each vertex halves the two arcs it does not sit on', 12, c72.teal))
  return geo72Svg(640, 300, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the 5-12-13 circumcircle (R = 6.5)             */
/* ------------------------------------------------------------------ */
const geo72SolCircum = (aria: string): string => {
  const parts: string[] = []
  const u = 14
  const B: [number, number] = [150, 330], C: [number, number] = [150 + 5 * u, 330], A: [number, number] = [150, 330 - 12 * u]
  const M: [number, number] = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]
  parts.push(geo72Txt(320, 26, 'THE 5−12−13 TRIANGLE CARRIES ITS OWN CIRCLE', 13, c72.ink, 'middle', '700'))
  parts.push(geo72Circ(M[0], M[1], 6.5 * u, c72.mid, 2.6))
  parts.push(geo72Line(A[0], A[1], B[0], B[1], c72.ink, 2.6))
  parts.push(geo72Line(B[0], B[1], C[0], C[1], c72.ink, 2.6))
  parts.push(geo72Line(A[0], A[1], C[0], C[1], c72.amber, 3))
  parts.push(geo72RA(B[0], B[1], 1, 0, 0, -1, 14, c72.ink))
  parts.push(geo72Line(M[0], M[1], A[0], A[1], c72.faint, 1.8))
  parts.push(geo72Line(M[0], M[1], B[0], B[1], c72.faint, 1.8))
  parts.push(geo72Line(M[0], M[1], C[0], C[1], c72.faint, 1.8))
  parts.push(geo72Dot(M[0], M[1], c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(C[0], C[1], c72.ink, 4))
  parts.push(geo72Txt(134, 152, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(132, 344, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(232, 344, 'C', 12.5, c72.ink))
  parts.push(geo72Txt(197, 242, 'M', 12.5, c72.red))
  parts.push(geo72Txt(128, 250, '12', 11.5, c72.ink))
  parts.push(geo72Txt(185, 350, '5', 12.5, c72.ink))
  parts.push(geo72Txt(340, 240, 'hypotenuse = 13', 11.5, c72.amber))
  parts.push(geo72Txt(185, 378, 'R = 6.5 = 13/2', 12, c72.red))
  parts.push(geo72Txt(320, 400, 'the circumcentre of a right triangle is the hypotenuse midpoint', 12, c72.teal))
  return geo72Svg(640, 420, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S5 — the bisector landing (27.5° + 27.5° → 125°)    */
/* ------------------------------------------------------------------ */
const geo72SolBisector = (aria: string): string => {
  const parts: string[] = []
  const cx = 225, cy = 230, R = 140
  const A = geo72Pt(cx, cy, R, -55), B = geo72Pt(cx, cy, R, 55)
  const P = geo72Pt(cx, cy, R, 180), M = geo72Pt(cx, cy, R, 0)
  parts.push(geo72Txt(320, 26, 'THE BISECTOR LANDING: 27.5° + 27.5° = 55°', 13, c72.ink, 'middle', '700'))
  parts.push(geo72Circ(cx, cy, R, c72.mid, 3))
  parts.push(geo72Arc(cx, cy, R, 0, (55 * Math.PI) / 180, c72.amber, 4))
  parts.push(geo72Arc(cx, cy, R, (-55 * Math.PI) / 180, 0, c72.amber, 4))
  parts.push(geo72Line(cx, cy, A[0], A[1], c72.faint, 1.8))
  parts.push(geo72Line(cx, cy, B[0], B[1], c72.faint, 1.8))
  parts.push(geo72Line(A[0], A[1], B[0], B[1], c72.green, 2.6))
  parts.push(geo72Line(P[0], P[1], A[0], A[1], c72.ink, 2.4))
  parts.push(geo72Line(P[0], P[1], B[0], B[1], c72.ink, 2.4))
  parts.push(geo72Line(P[0], P[1], M[0], M[1], c72.amber, 2.6))
  parts.push(geo72MArc(P[0], P[1], 32, -27.5, 0, c72.red, 2))
  parts.push(geo72MArc(P[0], P[1], 32, 0, 27.5, c72.orange, 2))
  parts.push(geo72MArc(M[0], M[1], 28, 117.5, 242.5, c72.red, 2))
  parts.push(geo72Dot(cx, cy, c72.red, 4.5))
  parts.push(geo72Dot(A[0], A[1], c72.ink, 4))
  parts.push(geo72Dot(B[0], B[1], c72.ink, 4))
  parts.push(geo72Dot(P[0], P[1], c72.ink, 4))
  parts.push(geo72Dot(M[0], M[1], c72.ink, 4))
  parts.push(geo72Txt(155, 216, '27.5°', 11.5, c72.red))
  parts.push(geo72Txt(155, 246, '27.5°', 11.5, c72.orange))
  parts.push(geo72Txt(322, 102, 'B', 12.5, c72.ink))
  parts.push(geo72Txt(322, 358, 'A', 12.5, c72.ink))
  parts.push(geo72Txt(70, 218, 'P', 12.5, c72.ink))
  parts.push(geo72Txt(380, 214, 'M', 12.5, c72.ink))
  parts.push(geo72Txt(214, 254, 'O', 12.5, c72.red, 'end'))
  parts.push(geo72Txt(455, 262, '∠AMB = 125°', 12, c72.red))
  parts.push(geo72Txt(400, 130, 'arc MB = 55°', 11.5, c72.amber))
  parts.push(geo72Txt(400, 330, 'arc AM = 55°', 11.5, c72.amber))
  parts.push(geo72Txt(320, 452, 'the bisector lands at the arc midpoint M: ∠AMB = 125° reads back', 12, c72.teal))
  return geo72Svg(640, 470, aria, parts)
}

export const lessonGeo702: Lesson = {
  id: 'geo-angles-in-a-circle-centre-circumference-segment',
  number: '7.2',
  title: 'Angles in a Circle: Centre, Circumference, Segment',
  concepts: [
    'central angle',
    'inscribed angle',
    'angle in a semicircle',
    'same segment',
    'opposite segments',
    'cyclic quadrilateral',
    'intercepted arc',
  ],
  objectives: [
    'Read an arc through its central angle and compute the degree measure of any arc',
    'State and prove Theorem 9: the centre reads double any angle on the remaining arc',
    'Recognise the angle in a semicircle as a right angle and use its hypotenuse converse',
    'Explain why angles in the same segment are equal and why opposite segments supplement',
    'Run the arc-half engine (inscribed = half the intercepted arc) on polygons and dials',
  ],
  prerequisites: [
    'geo-chords-and-arcs-the-first-circle-theorems',
    'geo-polygons-vertex-side-angle-sums-convexity',
  ],
  sources: [
    'geo-ncert9-circles-ground-135',
    'geo-drive-m1-triangles-ground-135',
    'geo-circle-canon-135',
  ],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the centre reads the arc                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The arc as the angle’s shadow' },
    {
      kind: 'para',
      text: 'Lesson 7.1 ended with a circle measured from the inside out: every chord pinned by the machine $c = 2\\sqrt{r^2 - d^2}$, every arc pinned by its share of the circumference. But those were length measurements, and lengths are only half of what a circle has to say. The other half is angular. Two radii swing out from the centre and pinch an arc between their far ends; the pinching angle and the pinched arc are two views of one event, and this lesson is about learning to read both views at once — then discovering, with something close to shock, that a point on the circumference reads the very same arc at exactly half price.',
    },
    {
      kind: 'para',
      text: 'Set the stage on the witness circle of the whole chapter, radius $r = 5$, centre $O$. Mark two points $A$ and $B$ on it so that the angle $\\angle AOB$ at the centre — the angle between the two radii — is exactly $110°$. The 7.1 machines already tell us everything about this configuration: the chord is $c = 2 \\cdot 5 \\cdot \\sin 55° = 8.1915204$, the minor arc it cuts has length $5 \\cdot 110° \\cdot \\pi/180 = 9.5993109$, and the major arc around the far side measures $5 \\cdot 250° \\cdot \\pi/180 = 21.8166156$. Those two arcs add to the full circumference $10\\pi \\approx 31.4159265$, as they must: $110° + 250° = 360°$, and $9.5993109 + 21.8166156 = 31.4159265$ to every quoted digit.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The 110° stage on the r = 5 witness circle. The minor arc AB (amber, 110°) is read by the centre as the central angle ∠AOB = 110° and by the point P on the major arc as the inscribed angle ∠APB = 55° — the theorem this lesson earns.',
      svg: geo72Stage('Circle with centre O and radius 5: radii OA and OB make a central angle of 110 degrees; point P on the major arc sees chord AB under an inscribed angle of 55 degrees; both arcs shaded and labelled.'),
    },
    {
      kind: 'para',
      text: 'Look at what the figure actually records. The arc $AB$ on the right — the short way round, the amber one — is not a length here but a sweep: it is the shadow that the angle $\\angle AOB = 110°$ throws onto the circumference. Say it as a definition and it becomes the first law of the lesson: the degree measure of an arc is the degree measure of the central angle that intercepts it. The major arc, the long violet way round through $P$, then measures $360° − 110° = 250°$ automatically. Nothing new is being computed; an angle at the centre and its arc are the same number wearing two units of clothing.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Central angle, intercepted arc, arc measure',
      text: 'A central angle of a circle is an angle whose vertex is the centre. The arc lying in the interior of that angle is the intercepted arc, and the measure of the arc is defined to equal the measure of the central angle that intercepts it (the major arc gets the reflex partner, $360°$ minus the minor). On our stage: central $\\angle AOB = 110°$ intercepts minor arc $AB$ of measure $110°$; the major arc $AB$ measures $250°$.',
    },
    {
      kind: 'para',
      text: 'Now stand at $P$, a point on the major arc, and look back at the same chord $AB$. The segments $PA$ and $PB$ meet at $P$ and make an angle $\\angle APB$ — an angle whose vertex sits on the circumference, an inscribed angle. The figure prints its value: $55°$. Check the arithmetic of the shock: $110 = 2 \\times 55$, exactly, with no radius anywhere in sight. Move $P$ anywhere along the major arc and the reading stays $55°$; move it onto the minor arc and the reading flips to $125°$ — which is half of the OTHER arc, the $250°$ one, since from the minor arc it is the major arc that gets intercepted. These three facts — double at the centre, constant along an arc, half of the intercepted arc — are the entire lesson, and the next four sections earn them one at a time.',
    },
    {
      kind: 'para',
      text: 'Before earning anything, notice why the centre is a natural first reader. The triangle $OAB$ is isosceles — $OA = OB = 5$, both radii — so its base angles agree: $\\angle OAB = \\angle OBA = (180° − 110°)/2 = 35°$ each. This radii-forced symmetry is the lever that will crack the whole problem open in the next section: wherever a radius meets a chord, an isosceles triangle appears, and isosceles triangles come with equal base angles that can be counted. The centre is not merely one reader among many; it is the reader whose triangles are always isosceles.',
    },
    {
      kind: 'equation',
      latex: 'm(\\text{arc } AB) = m\\angle AOB, \\qquad m(\\text{major arc } AB) = 360° − m\\angle AOB',
      note: 'the arc is the angle’s shadow: on the stage, 110° and 250°; with the chord 8.1915204 and arcs 9.5993109 and 21.8166156 from the 7.1 machines.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE theorem of theorems                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Theorem 9: the centre reads double' },
    {
      kind: 'para',
      text: 'Here is the theorem that every later circle fact quietly leans on. In the NCERT Grade-9 treatment of circles it stands as Theorem 9, and we acknowledge that source plainly: the angle subtended by an arc at the centre is double the angle subtended by it at any point of the remaining part of the circle. The phrasing is dense, so unfold it on our stage. The arc is the minor arc $AB$ of $110°$. The centre reads it as $\\angle AOB = 110°$. Any point of the remaining arc — any point of the major arc, the part the theorem politely calls the remaining part — reads the same arc through a vertex on the circumference: $\\angle APB = 55°$. Double, exactly, always.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Theorem 9 (the central double)',
      text: 'The angle an arc subtends at the centre is double the angle it subtends at any point of the remaining arc: if arc $AB$ has central angle $\\angle AOB$ and $P$ is any point of the other arc, then $\\angle AOB = 2\,\\angle APB$. Read right-to-left it is a halving machine: $\\angle APB = \\tfrac{1}{2}\,\\angle AOB$. On the stage: $110° \\to 55°$.',
    },
    {
      kind: 'derivation',
      title: 'Theorem 9 — the doubling, earned (case I, with case II on the record)',
      statement: 'Given the arc AB with central angle ∠AOB and a point P on the remaining arc, prove that ∠AOB = 2 ∠APB.',
      steps: [
        {
          label: 'Draw the auxiliary radius',
          formula: 'PX \\text{ passes through } O',
          explanation: 'Join $P$ to the centre $O$ and extend the line beyond $O$ until it meets the circle again at $X$. This one auxiliary line is the entire trick: it cuts $\\angle APB$ into $\\angle APO + \\angle OPB$ and organises $\\angle AOB$ into pieces we can chase through two small triangles.',
        },
        {
          label: 'Two isosceles triangles appear',
          formula: 'OA = OP = OB = r',
          explanation: '$OA = OP$ (radii), so triangle $OAP$ is isosceles and its base angles agree: call them $\\alpha$, so $\\angle OAP = \\angle APO = \\alpha$. Likewise $OB = OP$ makes triangle $OBP$ isosceles with $\\angle OBP = \\angle OPB = \\beta$. Every angle at the circumference is now a base angle of one of these triangles.',
        },
        {
          label: 'Exterior angle of triangle OAP',
          formula: '\\angle AOX = \\alpha + \\alpha = 2\\alpha',
          explanation: 'The angle $\\angle AOX$ is exterior to triangle $OAP$ at $O$, and an exterior angle equals the sum of the two remote interior angles: $\\angle AOX = \\angle OAP + \\angle APO = 2\\alpha$. On the stage this is the $55°$ printed below the auxiliary line.',
        },
        {
          label: 'Exterior angle of triangle OBP',
          formula: '\\angle XOB = \\beta + \\beta = 2\\beta',
          explanation: 'Identically, $\\angle XOB$ is exterior to triangle $OBP$ at $O$, so $\\angle XOB = 2\\beta$ — the $55°$ above the line on the stage, where the symmetry of $A$ and $B$ makes $\\alpha = \\beta = 27.5°$.',
        },
        {
          label: 'Add (case I: X inside the central angle)',
          formula: '\\angle AOB = 2\\alpha + 2\\beta = 2(\\alpha + \\beta) = 2\,\\angle APB',
          explanation: 'When the ray $OX$ falls inside $\\angle AOB$, the central angle is the sum $\\angle AOX + \\angle XOB = 2\\alpha + 2\\beta$, while at the circumference $\\angle APB = \\angle APO + \\angle OPB = \\alpha + \\beta$. One halving step finishes: $\\angle AOB = 2\,\\angle APB$. Numbers: $2\\alpha = 2\\beta = 55°$, $\\alpha + \\beta = 55°$, $55° + 55° = 110° = 2 \\times 55°$.',
        },
        {
          label: 'Case II (X outside): subtract instead',
          formula: '\\angle AOB = 2\\beta - 2\\alpha = 2(\\beta - \\alpha) = 2\,\\angle APB',
          explanation: 'If the ray $OX$ falls outside $\\angle AOB$, subtraction replaces addition: $\\angle AOB = \\angle XOB - \\angle XOA = 2\\beta - 2\\alpha$, while $\\angle APB = \\beta - \\alpha$. The factor of two survives untouched. A concrete witness: $\\alpha = 12.5°$, $\\beta = 67.5°$, so $\\angle XOB = 135°$ and $\\angle XOA = 25°$, and $135° - 25° = 110° = 2 \\times (67.5° - 12.5°) = 2 \\times 55°$ — the same verdict by subtraction.',
        },
      ],
      result: 'The angle an arc subtends at the centre is double the angle it subtends at any point of the remaining arc: $\\angle AOB = 2\,\\angle APB$, in both cases, with nothing used but radii, isosceles triangles and the exterior angle law.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The Theorem 9 machine, case I: the auxiliary radius OP (extended to X on the circle) creates two isosceles triangles; the exterior angles at O count the base angles α and β twice, so the centre reads 2(α + β) where the circumference reads α + β — 110° against 55°.',
      svg: geo72Theorem9('Circle with centre O: chord AB subtends 110 degrees at O; the auxiliary line from P through O to X splits the inscribed angle into alpha and beta; exterior angle marks show 2 alpha and 2 beta at the centre, each 55 degrees.'),
    },
    {
      kind: 'para',
      text: 'Read the proof backwards to see why it had to work. The whole argument lives in the two isosceles triangles that the auxiliary radius manufactures for free — and isosceles triangles are exactly what a circle guarantees, because every vertex that matters is joined to the centre by a radius. The exterior angle law then converts each base angle into a doubled entry at $O$. Nothing about the $110°$ was special: swap in any central angle and the algebra never notices. Run the machine on a dial of witnesses: central $40°$ gives inscribed $20°$; $60°$ gives $30°$; $84°$ gives $42°$; $90°$ gives $45°$; $150°$ gives $75°$; even a reflex central angle of $200°$ gives $100°$ on the remaining arc. Halving is the whole tariff.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 · The stage read both ways',
      steps: [
        'Given: the $r = 5$ stage with central $\\angle AOB = 110°$; $P$ is a point on the major arc, $Q$ a point on the minor arc. Find both circumference readings $\\angle APB$ and $\\angle AQB$.',
        'Theorem 9 left to right: the centre reads double, so the circumference reads half. From the major arc the intercepted arc is the minor one: $\\angle APB = 110°/2 = 55°$.',
        'From the minor arc, the intercepted arc flips to the major one: measure $360° − 110° = 250°$.',
        'Theorem 9 again, on the new arc: $\\angle AQB = 250°/2 = 125°$.',
        'Check the bookkeeping: $55° + 125° = 180°$. The two readers, on opposite arcs, split a straight angle — a coincidence that section 5 will turn into a theorem.',
      ],
      answer: '∠APB = 55° and ∠AQB = 125°',
    },
    {
      kind: 'para',
      text: 'One phrase in the theorem deserves a second look, because exams hunt it: any point of the remaining arc. The doubling compares the centre against points of the OTHER arc — the one not being read. A point sitting on the intercepted arc itself does not get $55°$; it gets the supplement, as Illustration 1 just computed, because from there it is the other arc being intercepted. When a problem says “$P$ is on the major arc”, it is quietly telling you which arc is being read and which is doing the reading. Miss the phrase and every angle in the problem turns into its supplement.',
    },

    /* -------------------------------------------------------------- */
    /* 3. Thales: the angle in a semicircle                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Thales: the angle in a semicircle is a right angle' },
    {
      kind: 'para',
      text: 'Push Theorem 9 to its extreme and something famous falls out. Let the intercepted arc grow until it is a semicircle — let $B$ travel around until $AB$ is a diameter. The central angle is now a straight angle of $180°$, and the theorem does not hesitate: every point of the remaining arc reads $180°/2 = 90°$. No exceptions, no fine print, no dependence on where the point sits. The angle in a semicircle is a right angle — the result tradition attributes to Thales of Miletus, and the first great theorem of Greek geometry worth the name: a specific, checkable, surprising consequence drawn from a general argument.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The semicircle family: with AB a diameter, three points on the arc read the same chord AB under three right angles — 90° at each, because the central angle is the straight 180° and Thales is Theorem 9 at the extreme.',
      svg: geo72Thales('Circle with diameter AB and three points on the upper semicircle; each point joins to A and B with a right-angle mark of 90 degrees at every position.'),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Thales’ theorem (Theorem 9 at the extreme)',
      text: 'An angle inscribed in a semicircle is a right angle: if $AB$ is a diameter of a circle and $P$ is any point of the circle other than $A$ and $B$, then $\\angle APB = 90°$. Proof: the central angle over the semicircle is the straight angle $180°$, and $180°/2 = 90°$. The converse also holds and is proved below.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Thales and the first earned right angle',
      text: 'Thales of Miletus (c. 624–546 BCE) is credited by later Greek writers with the first proofs in the sense we mean the word: reasons compelled to produce results. The semicircle right angle is one of the five results tradition attaches to his name, alongside the base-angle equality of isosceles triangles — the very tool our Theorem 9 proof leans on twice. The attribution is two centuries after the fact and impossible to verify; what is verifiable is the theorem, and it needs no authority but the proof.',
    },
    {
      kind: 'para',
      text: 'Now run the theorem backwards, because the backwards direction is where right triangles acquire their circle. Suppose a triangle has a right angle at $B$ — no circle in sight yet. Draw the circle whose diameter is the hypotenuse $AC$. Claim: $B$ lies on it. If true, every right triangle comes with a built-in circumcircle, and the hypotenuse is always its diameter. The proof needs one auxiliary construction and one fact from lesson 6.2 about diagonals that bisect each other.',
    },
    {
      kind: 'derivation',
      title: 'The hypotenuse-diameter converse (the circumcircle of a right triangle)',
      statement: 'If a triangle ABC is right-angled at B, then B lies on the circle with the hypotenuse AC as diameter — equivalently, the midpoint M of AC satisfies MA = MB = MC = AC/2.',
      steps: [
        {
          label: 'Double the median',
          formula: 'BM = MB’ \\text{ by construction}',
          explanation: 'Let $M$ be the midpoint of the hypotenuse $AC$ and join $B$ to $M$; extend $BM$ beyond $M$ to a point $B’$ with $MB’ = MB$, so that $M$ bisects both $AC$ and $BB’$ — the diagonals of the quadrilateral $ABCB’$.',
        },
        {
          label: 'A parallelogram with a right angle',
          formula: 'ABCB’ \\text{ is a rectangle}',
          explanation: 'A quadrilateral whose diagonals bisect each other is a parallelogram (lesson 6.2); one right angle makes it a rectangle, and all four of its angles are right. In particular $\\angle B’CB = 90°$ and $\\angle AB’C = 90°$.',
        },
        {
          label: 'Rectangles have equal diagonals',
          formula: 'AC = BB’, \;\\text{so}\; MB = \\tfrac{1}{2} BB’ = \\tfrac{1}{2} AC',
          explanation: 'The diagonals of a rectangle are equal, so $BB’ = AC$; halving both (their common midpoint is $M$) gives $MB = MA = MC = AC/2$. The median to the hypotenuse is exactly half the hypotenuse.',
        },
        {
          label: 'B lands on the circle',
          formula: 'MA = MB = MC = \\tfrac{AC}{2}',
          explanation: 'The three vertices $A$, $B$, $C$ are all at the same distance $AC/2$ from $M$ — so all three lie on the circle with centre $M$ and radius $AC/2$, which is precisely the circle with the hypotenuse $AC$ as diameter. The circumcircle of a right triangle has the hypotenuse as diameter and circumradius $AC/2$.',
        },
        {
          label: 'Witnesses',
          formula: '3\\text{-}4\\text{-}5 \\to R = 2.5; \\quad 5\\text{-}12\\text{-}13 \\to R = 6.5',
          explanation: 'For the $3$-$4$-$5$ triangle with right angle between the legs $3$ and $4$, the hypotenuse is $5$ and the circumradius is $2.5$ exactly: the midpoint of the hypotenuse sits at distance $2.5$ from all three corners. For the $5$-$12$-$13$ triangle the hypotenuse is $13$ and the circumradius is $6.5$ exactly. No square root is ever needed — halving the hypotenuse is the whole computation.',
        },
      ],
      result: 'A triangle is right-angled if and only if one side is a diameter of its circumcircle; that side is the hypotenuse, and the circumradius is half of it: $R = \\tfrac{\\text{hypotenuse}}{2}$.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The hypotenuse-diameter converse on the 3-4-5 triangle: the right angle sits at B, the hypotenuse AC has length 5, and the circle with diameter AC (centre M, the hypotenuse midpoint, radius 2.5) passes through all three vertices — every right triangle ships with its circumcircle.',
      svg: geo72Converse('Right triangle with legs 3 and 4 and hypotenuse 5; the circle with the hypotenuse as diameter passes through the right-angle vertex; centre M at the hypotenuse midpoint with radius 2.5.'),
    },
    {
      kind: 'para',
      text: 'Together the two directions form a two-way street, and exams drive it in both directions. Forward: see a diameter, claim the right angle — the fastest right angle in geometry, no Pythagoras required. Backward: see a right triangle, claim the circle — drop the hypotenuse in as a diameter and every chord-length and arc machine from lesson 7.1 comes alive on the triangle. One warning the harness of the converse deserves: the hypothesis is a right angle at the vertex in question, not just any triangle. An acute triangle still has a circumcircle (lesson 6.4 drew it), but only the right one gets it for free, centred on the hypotenuse midpoint at half the hypotenuse.',
    },

    /* -------------------------------------------------------------- */
    /* 4. same segment, same angle                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Angles in the same segment are equal' },
    {
      kind: 'para',
      text: 'A chord cuts the disc into two segments — the minor segment between chord and minor arc, the major segment between chord and major arc (lesson 7.1 drew them). Pick the major segment and drop three different points $P_1$, $P_2$, $P_3$ anywhere inside it, on the arc. Each one reads the chord $AB$ under an angle. The figure prints all three readings: $55°$, $55°$, $55°$. Not approximately, not by careful choice of the points — identically, because there is nothing left for the points to influence.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 · The same-segment slide: P₁, P₂ and P₃ sit at three different points of the major segment, and each reads the chord AB under exactly 55° — the inscribed angle is a property of the segment, not of the point.',
      svg: geo72Slide('Circle with chord AB and three points on the major arc; each point sees the chord under the same 55-degree angle; the faint central angle of 110 degrees explains the constancy.'),
    },
    {
      kind: 'para',
      text: 'The reason is one line of Theorem 9, applied three times. $\\angle AP_1B$, $\\angle AP_2B$ and $\\angle AP_3B$ are all angles subtended by the same arc $AB$ at points of the remaining arc, so each equals half the same central angle: $110°/2 = 55°$. The points differ; the central angle they halve does not. That is the entire mechanism — the inscribed angle never measures the point where you stand, only the arc you look at. Formally: angles in the same segment of a circle are equal, or in the arc phrasing this book prefers, angles subtended by an arc at different points of its remaining arc are equal.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One chord, one angle per segment',
      text: 'A chord fixes exactly two angles in a circle: one for each segment. Every point of the major segment reads the chord under the same angle $\\theta$; every point of the minor segment reads it under the supplement $180° − \\theta$. On the stage: $55°$ for the whole major segment, $125°$ for the whole minor segment, and nothing else is available.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 · The slide that changes nothing',
      steps: [
        'Given: chord $AB$ of a circle, $\\angle APB = 55°$ for a point $P$ of the major segment. A second point $R$ of the same segment reads the chord; a point $S$ of the other segment reads it too. Find both readings, and the central angle.',
        'Same segment, same angle: $R$ sits where $P$ sits as far as the chord is concerned, so $\\angle ARB = 55°$ — no computation, the segment is a constant-angle region.',
        'The centre: Theorem 9 doubles the circumference reading, so $\\angle AOB = 2 \\times 55° = 110°$. (Equivalently the minor arc $AB$ measures $110°$.)',
        'The other segment reads the other arc: the major arc measures $360° − 110° = 250°$, so $\\angle ASB = 250°/2 = 125°$.',
        'Consistency check: $55° + 125° = 180°$, and $110° + 250° = 360°$ — both bookkeepings close exactly, as they must.',
      ],
      answer: '∠ARB = 55°, ∠AOB = 110°, ∠ASB = 125°',
    },
    {
      kind: 'para',
      text: 'Watch the direction of the deduction in that illustration, because it is the exam habit to build. Given an angle on the circumference, double it to name the arc; given an arc, halve it to predict every circumference reading on the far side; given two points in the same segment, copy the angle across without apology. Three moves — double, halve, copy — and the fourth (the supplement across the chord) is next.',
    },

    /* -------------------------------------------------------------- */
    /* 5. opposite segments                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Opposite segments: the 180° partnership' },
    {
      kind: 'para',
      text: 'Now put one reader in each segment: $P$ on the major arc, $Q$ on the minor arc, both looking at the chord $AB$. Their readings cannot be equal — they intercept different arcs — but they turn out to be locked together even more tightly: they sum to a straight angle. On the stage, $55° + 125° = 180°$. The quadrilateral $APBQ$ makes this vivid: its four vertices lie on one circle, and the pair of angles at $P$ and $Q$ are opposite vertices of that quadrilateral. The circle forces them to be supplementary — a fact that will grow into the cyclic quadrilateral theorem of lesson 7.4.',
    },
    {
      kind: 'derivation',
      title: 'The opposite-segment supplement, earned from Theorem 9',
      statement: 'If a chord AB subtends ∠APB at a point P of the major arc and ∠AQB at a point Q of the minor arc, then ∠APB + ∠AQB = 180°.',
      steps: [
        {
          label: 'Name the two arcs',
          formula: 'm(\\text{minor } AB) + m(\\text{major } AB) = 360°',
          explanation: 'The chord $AB$ splits the circumference into a minor arc and a major arc whose measures sum to the full turn: on the stage, $110° + 250° = 360°$.',
        },
        {
          label: 'Halve each arc for its reader',
          formula: '\\angle APB = \\tfrac{1}{2} m(\\text{minor } AB), \\quad \\angle AQB = \\tfrac{1}{2} m(\\text{major } AB)',
          explanation: '$P$ sits on the major arc, so its intercepted arc is the minor one, and Theorem 9 gives $\\angle APB$ as half of $110°$. $Q$ sits on the minor arc, so it intercepts the major arc and $\\angle AQB$ is half of $250°$. Each reader halves exactly the arc it does NOT sit on.',
        },
        {
          label: 'Add the two halves',
          formula: '\\angle APB + \\angle AQB = \\tfrac{1}{2}\\bigl(110° + 250°\\bigr) = \\tfrac{360°}{2} = 180°',
          explanation: 'The sum of the two readings is half the sum of the two arcs, and the two arcs are the whole circumference: half of a full turn is a straight angle. On the stage: $55° + 125° = 180°$, term by term.',
        },
        {
          label: 'Why the radius never mattered',
          formula: '\\theta + (180° - \\theta) = 180°',
          explanation: 'Nothing in the chain used the value $110°$: write the minor arc as $\\theta$ and the major as $360° − \\theta$, and the readings $\\theta/2$ and $180° − \\theta/2$ sum to $180°$ for every chord of every circle, long or short.',
        },
      ],
      result: 'Angles subtended by a chord at opposite segments are supplementary: $\\angle APB + \\angle AQB = 180°$. Equivalently, opposite angles of a cyclic quadrilateral sum to $180°$ — the seed of lesson 7.4.',
    },
    {
      kind: 'figure',
      caption: 'Figure 6 · Opposite segments: P in the major segment reads the chord AB at 55°, Q in the minor segment reads it at 125°, and the two readings partition a straight angle — 55° + 125° = 180°, because they are halves of the two arcs that partition the circumference.',
      svg: geo72Opposite('Circle with chord AB; point P on the major arc sees 55 degrees, point Q on the minor arc sees 125 degrees; the minor segment shaded amber, the major violet; the two angles sum to 180 degrees.'),
    },
    {
      kind: 'example',
      title: 'Illustration 3 · The supplement in action',
      steps: [
        'Given: $\\angle APB = 48°$ where $P$ is on the major arc of chord $AB$; $Q$ is any point of the minor arc. Find $\\angle AQB$, the two arc measures, and the central angle.',
        'Arc first: Theorem 9 backwards — the minor arc is twice the reading from the far side, so minor arc $AB = 2 \\times 48° = 96°$.',
        'The major arc completes the circle: $360° − 96° = 264°$.',
        '$Q$ halves the arc it does not sit on: $\\angle AQB = 264°/2 = 132°$. The central angle over the minor arc is $96°$ (it equals the minor arc by definition).',
        'Check: $48° + 132° = 180°$, and $96° + 264° = 360°$ — both partitions close.',
      ],
      answer: '∠AQB = 132°, minor arc 96°, major arc 264°, central angle 96°',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Same chord, opposite sides — or nothing',
      text: 'The supplement belongs only to readings of the SAME chord from OPPOSITE sides. Two angles subtending different chords, or two points sitting on the same side, are not supplementary — the same-side pair is equal, not supplementary. Before writing $180° − \\theta$, confirm in the diagram that the two vertices sit on opposite arcs cut by the one chord; if they sit on the same arc, copy $\\theta$ instead.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the cyclic quadrilateral preview                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The cyclic quadrilateral: a preview' },
    {
      kind: 'para',
      text: 'Put four points $A$, $B$, $C$, $D$ on one circle, in order, and join them: a cyclic quadrilateral — a quadrilateral whose vertices all lie on a circle. Section 5 already whispered its main law: opposite vertices of $APBQ$ read the same chord from opposite sides, so their angles sum to $180°$. With four vertices there are two opposite pairs, and the circle forces the supplement on both. The figure stages it on arcs $AB = 40°$, $BC = 120°$, $CD = 20°$ and $DA = 180°$ (yes — $D$ and $A$ sit at the ends of a diameter), and prints all four angles: $70°$, $100°$, $110°$, $80°$, with $70 + 110 = 180$ and $100 + 80 = 180$.',
    },
    {
      kind: 'figure',
      caption: 'Figure 7 · The cyclic quadrilateral on arcs 40°, 120°, 20° and 180°: angles 70°, 100°, 110°, 80°, both opposite pairs supplementary — 70 + 110 = 180 and 100 + 80 = 180. The side DA is a diameter, so Thales hides inside the quad at the two vertices reading it.',
      svg: geo72Quad('Cyclic quadrilateral ABCD on a circle with arcs 40, 120, 20 and 180 degrees; the four interior angles are 70, 100, 110 and 80 degrees; opposite pairs sum to 180; the diagonal DA is a diameter.'),
    },
    {
      kind: 'para',
      text: 'Earn each number from the arcs, the way the figure cannot. $\\angle A$ intercepts the arc from $B$ to $D$ that avoids $A$: arc $BC$ + arc $CD = 120° + 20° = 140°$, and half of $140°$ is $70°$. $\\angle B$ intercepts arc $CD$ + arc $DA = 20° + 180° = 200°$, halving to $100°$. $\\angle C$ intercepts arc $DA$ + arc $AB = 180° + 40° = 220°$, halving to $110°$. $\\angle D$ intercepts arc $AB$ + arc $BC = 40° + 120° = 160°$, halving to $80°$. The two sums then close themselves: $70° + 110° = 180°$ and $100° + 80° = 180°$, and all four angles total $360°$ exactly, as every quadrilateral’s must (lesson 6.1). The 7.1 chord machine prices the sides while it is here: chords of $40°$, $120°$, $20°$ and the diameter give $3.4202014$, $8.6602540$, $1.7364818$ and $10$ on the $r = 5$ circle.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Cyclic quadrilateral (preview of lesson 7.4’s main law)',
      text: 'Both pairs of opposite angles of a cyclic quadrilateral are supplementary: $\\angle A + \\angle C = 180°$ and $\\angle B + \\angle D = 180°$. On the figure: $70° + 110° = 180°$ and $100° + 80° = 180°$. The full statement, its converse and all its exam work belong to lesson 7.4; we preview it here because it is nothing but the opposite-segment supplement read twice.',
    },
    {
      kind: 'para',
      text: 'The converse deserves honest flagging rather than a quiet implication: if a quadrilateral has ONE pair of opposite angles supplementary, the fourth vertex is forced onto the circle through the other three — there is nowhere else for it to sit, because the segment angle is constant and the supplement pins it. That criterion (how to prove four points concyclic) is genuinely lesson 7.4’s business, and this lesson only records the forward direction. What we can already do is spot the diameter hiding in the figure: $DA$ is a diameter, so Thales fires at both vertices that read it — $\\angle DBA = 90°$ and $\\angle DCA = 90°$, two right angles the circle smuggled into a quadrilateral nobody asked to be right-angled anywhere.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why quadrilaterals want circles',
      text: 'A triangle always fits a circle (lesson 6.4 built the circumcircle). A quadrilateral usually does not: four arbitrary points are not concyclic. The cyclic ones are special precisely because their angles stop being free — the circle demands $\\angle A + \\angle C = 180°$. Supplementation is the membership fee, and lesson 7.4 will prove it is also the entry test.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the inscribed census and the arc-half engine                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The inscribed census and the arc-half engine' },
    {
      kind: 'para',
      text: 'Everything so far compresses into one sentence: an inscribed angle equals half the arc it intercepts. Theorem 9 says the centre reads the arc in full; the inscribed angle reads half of it; same-segment equality says the half is the same half everywhere on the remaining arc; the supplement says the two halves of the two arcs total $180°$. Run the engine on the regular polygons from lesson 6.3 and the whole family lines up in a census.',
    },
    {
      kind: 'para',
      text: 'The regular hexagon first, on the $r = 5$ circle. Adjacent vertices sit $60°$ apart (six equal arcs of $360°/6$), so the side subtends a central angle of $60°$ — and, by the 7.1 machine, a chord of $2 \\cdot 5 \\cdot \\sin 30° = 5$, exactly the radius: the hexagon’s side equals its circumradius, which is why hexagons tile. The inscribed angle on the far arc halves the $60°$: $30°$. And the hexagon’s interior angle? The vertex $V_2$ reading the side $V_0V_1$ intercepts the far arc of $360° − 60° = 240°$, so the interior angle is $240°/2 = 120°$ — the familiar hexagon angle, earned for the first time from a circle rather than from $(6-2) \\times 180°/6$. Both roads land on $120°$, and neither ever mentions the other.',
    },
    {
      kind: 'figure',
      caption: 'Figure 8 · The inscribed census, left panel — the regular hexagon: side V₀V₁ subtends 60° at the centre and 30° at the far vertex P; right panel — the square: side S₀S₁ subtends 90° at the centre and 45° at the far vertex S₂, whose interior angle is 90° because its neighbouring vertices are antipodal (Thales inside the square).',
      svg: geo72Census('Two circles side by side: a regular hexagon with central angle 60 degrees over a side and inscribed angle 30 degrees at the opposite vertex; a square with central angle 90 degrees over a side and inscribed angle 45 degrees at the opposite vertex.'),
    },
    {
      kind: 'para',
      text: 'The square, same stage. Adjacent vertices sit $90°$ apart, the side is a chord of $2 \\cdot 5 \\cdot \\sin 45° = 5\\sqrt{2} \\approx 7.0710678$, and the far-vertex reading of a side is $90°/2 = 45°$. The interior angle is where the square pulls ahead: a vertex’s two neighbours are ends of a diameter ($180°$ apart — the diagonal through the vertex), so Thales fires and the interior angle is $90°$ exactly. The square is the polygon where the inscribed-angle engine and the right-angle engine give the same answer by different arguments — half of $180°$, or a diameter seen from the circle.',
    },
    {
      kind: 'equation',
      latex: '\\text{inscribed angle} = \\tfrac{1}{2} \\times \\text{intercepted arc measure}',
      note: 'the whole lesson in one line — with the centre reading the arc in full (Theorem 9), and the two readers on opposite arcs summing to half of 360° = 180°.',
    },
    {
      kind: 'figure',
      caption: 'Figure 9 · The arc-half dial: an 84° arc feeds the machine and a 42° inscribed angle comes out at any point of the remaining arc. On the r = 5 circle the chord is 2·5·sin 42° = 6.6913061 and the arc length is 5·84°·π/180 = 7.3303829 — lengths from 7.1, angles from 7.2, one dial.',
      svg: geo72Dial('Circle with an 84-degree arc shaded amber; the central angle is 84 degrees and the inscribed angle at the far point is 42 degrees; the chord and arc length are printed.'),
    },
    {
      kind: 'para',
      text: 'The dial sweeps cleanly: arcs of $30°$, $84°$, $120°$, $180°$, $250°$ come out as $15°$, $42°$, $60°$, $90°$, $125°$ — and the $180°$ row is Thales again, the dial’s middle entry doubling as his theorem. Here is the census table the lesson has been assembling, one earned row at a time.',
    },
    {
      kind: 'table',
      caption: 'The inscribed census: central angle in, inscribed angle out',
      head: ['Configuration', 'Arc (central angle)', 'Inscribed angle (half)'],
      rows: [
        ['regular hexagon, one side', '60°', '30°'],
        ['square, one side', '90°', '45°'],
        ['the arc-half dial', '84°', '42°'],
        ['the 110° stage', '110°', '55°'],
        ['semicircle (diameter)', '180°', '90°'],
      ],
    },
    {
      kind: 'para',
      text: 'For the exam desk, the same content rearranged by what a problem hands you. Read this table as moves, not facts: identify what is given, run the one register it feeds, and land the answer with a check.',
    },
    {
      kind: 'table',
      caption: 'The exam registers: what is given, what to run',
      head: ['What the problem gives', 'The register to run'],
      rows: [
        ['an angle at the centre', 'halve it for every point of the remaining arc (Theorem 9 read right to left)'],
        ['an angle on the circumference', 'double it for the centre; copy it across the whole arc — angles in the same segment are equal'],
        ['a second vertex on the other arc', 'subtract from 180 — opposite-segment angles are supplementary'],
        ['a diameter or a hypotenuse', 'claim the right angle at once — the angle in a semicircle is a right angle, and the hypotenuse fits the circle as its diameter'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'How this lesson is examined',
      text: 'Circle-geometry papers are built from exactly four moves: halve (centre to circumference), double (circumference to centre), copy (same segment), subtract from 180 (opposite segments) — with the diameter as a free right angle. A typical chain: give $\\angle APB = 48°$, ask for $\\angle AQB$ across the chord ($132°$), then the central angle ($96°$), then the arc measure ($96°$ again — the arc equals its central angle by definition, a free mark for knowing lesson 7.2’s first line). Draw the arc you are intercepting before you compute; most lost marks in this topic are intercepted-arc mix-ups, not arithmetic.',
    },

    /* -------------------------------------------------------------- */
    /* 8. the collected law: formula cards                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Where does all this go next? The halving tariff is now on the table, and the rest of the chapter spends it. Lesson 7.3 moves the vertex off the circle entirely — tangents from an outside point — and proves that the tangent-chord angle equals the angle in the alternate segment: the inscribed-angle engine of today, aimed along a tangent instead of a chord. Lesson 7.4 makes the cyclic quadrilateral a first-class citizen: the supplement earned in Section 5 becomes both pairs at once, and the converse — one supplementary pair forces the fourth vertex onto the circle through the other three — becomes the standard test for concyclicity. Keep the four moves warm (halve, double, copy, subtract from 180); they are the currency of everything that follows.',
    },
    {
      kind: 'para',
      text: 'Five cards collect the lesson for the revision sheet. The first is the central double itself — Theorem 9, the engine everything else idles on. The second is its arc phrasing, the one-line compression the census ran. The third and fourth are the two segment laws: equality within a segment, supplement across the chord. The fifth is Thales with his converse — the diameter’s right angle and the circumradius that comes from halving a hypotenuse. Every witness printed on the cards is an engine number, recomputed by the harness to seven digits wherever a length is involved.',
    },
    {
      kind: 'formula',
      name: 'The central double (Theorem 9)',
      latex: '\\angle AOB = 2\\,\\angle APB',
      note: 'the centre reads double any angle on the remaining arc; read right to left it halves — witnesses: 110° → 55°, 96° → 48°, 60° → 30°, 90° → 45°, 84° → 42°, and the reflex 200° → 100°; the proof is one auxiliary radius, two isosceles triangles and the exterior angle law',
    },
    {
      kind: 'formula',
      name: 'The arc-half engine (inscribed angle)',
      latex: '\\text{inscribed angle} = \\tfrac{1}{2} \\times \\text{intercepted arc}',
      note: 'an inscribed angle is half its intercepted arc, at every point of the remaining arc, whatever the radius — the census: hexagon side 60° → 30°, square side 90° → 45°, dial 84° → 42°, stage 110° → 55°, semicircle 180° → 90°',
    },
    {
      kind: 'formula',
      name: 'Same-segment equality',
      latex: '\\angle APB = \\angle ARB \\;\\; (P, R \\text{ in the same segment})',
      note: 'angles in the same segment are equal — both halves of the one central angle: every point of the stage’s major segment reads 55°, the whole minor segment reads 125°, and nothing else is available',
    },
    {
      kind: 'formula',
      name: 'The opposite-segment supplement',
      latex: '\\angle APB + \\angle AQB = 180°',
      note: 'opposite-segment angles are supplementary — halves of the two arcs that partition the circumference sum to half of 360°: 55° + 125° = 180° on the stage; the seed of the cyclic-quadrilateral law of lesson 7.4',
    },
    {
      kind: 'formula',
      name: 'Thales and the circumradius of a right triangle',
      latex: 'AB \\text{ a diameter} \\Rightarrow \\angle APB = 90°; \\qquad R = \\tfrac{1}{2} \\times \\text{hypotenuse}',
      note: 'the angle in a semicircle is a right angle, and conversely the hypotenuse of a right triangle is the diameter of its circumcircle — witnesses: the 3-4-5 triangle to R = 2.5, the 5-12-13 to R = 6.5, by halving alone, no square root ever needed',
    },

    /* -------------------------------------------------------------- */
    /* 9. terms                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'central angle', def: 'An angle whose vertex is the centre of a circle, its two sides radii. The measure of the intercepted arc is defined to equal it — on the stage, $\\angle AOB = 110°$ makes the minor arc $110°$ and the major arc $250°$ — and equal chords of one circle subtend equal central angles (lesson 7.1’s dictionary).' },
        { term: 'inscribed angle', def: 'An angle whose vertex lies on the circumference, its two sides chords of the circle. It reads the intercepted arc at half price: $\\angle APB = \\tfrac{1}{2}\\,\\angle AOB$ for any point $P$ of the remaining arc — 55° against the stage’s 110°.' },
        { term: 'intercepted arc', def: 'The arc lying in the interior of an angle, between the two points where its sides cut the circle. A vertex on the major arc intercepts the minor arc and vice versa; deciding which arc a given vertex intercepts is the whole skill of this lesson’s exercises.' },
        { term: 'same segment', def: 'One of the two regions a chord cuts the disc into — chord plus its arc. Angles in the same segment are equal: every point of the stage’s major segment reads the chord under $55°$, every point of the minor segment under $125°$, and nothing else is available.' },
        { term: 'opposite segments', def: 'The two segments cut by one and the same chord, one on each side. Angles subtended from opposite segments are supplementary — $55° + 125° = 180°$ on the stage — because they are halves of the two arcs that partition the circumference.' },
        { term: 'angle in a semicircle', def: 'The inscribed angle standing on a diameter. Thales: it is a right angle, always — the intercepted arc is the semicircle of $180°$, and $180°/2 = 90°$; the family of readers along one semicircle is a family of right angles.' },
        { term: 'remaining arc', def: 'The NCERT phrase for the arc a point of the circle does NOT sit on — the one it reads an angle through. Theorem 9 compares the centre with any point of the remaining arc, and missing the phrase turns every answer into its supplement.' },
        { term: 'cyclic quadrilateral', def: 'A quadrilateral whose four vertices lie on one circle. Both pairs of opposite angles are supplementary — $70° + 110° = 180°$ and $100° + 80° = 180°$ on the preview stage — because each pair reads one chord from opposite segments; the converse is lesson 7.4’s business.' },
        { term: 'hypotenuse-diameter converse', def: 'A triangle is right-angled if and only if its hypotenuse is a diameter of its circumcircle: the circumcentre is the hypotenuse midpoint and $R = \\tfrac{1}{2} \\times \\text{hypotenuse}$ — the 3-4-5 triangle to $R = 2.5$, the 5-12-13 to $R = 6.5$, by halving alone.' },
        { term: 'arc measure', def: 'The degree measure of an arc: the measure of the central angle that intercepts it, with the major arc taking $360°$ minus the minor. On the $r = 5$ stage, arcs of $110°$ and $250°$ carry lengths $9.5993109$ and $21.8166156$ from the 7.1 machines.' },
        { term: 'the arc-half engine', def: 'The one-line compression of the lesson: an inscribed angle equals half its intercepted arc, whatever the radius — $60° \\to 30°$ for a hexagon side, $90° \\to 45°$ for a square side, $84° \\to 42°$ on the dial, $180° \\to 90°$ for the diameter (Thales again).' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. quiz (key [4,1,3,0,2] — PINNED)                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'On the witness circle of radius 5, the radii OA and OB make ∠AOB = 110°, and P is any point of the major arc. Then ∠APB is —',
          options: [
            '110°, because the angle at the circumference copies the angle at the centre unchanged',
            '35°, the base angle of the isosceles triangle OAB',
            '220°, the central reading doubled instead of halved',
            '125°, half of the major arc of 250°',
            '55° — the centre reads double any angle on the remaining arc, so P reads 110°/2 = 55°',
          ],
          answer: 4,
          explain: 'Theorem 9 is a halving tariff between the two readers of one arc: the centre reads the minor arc in full at 110°, and every point of the remaining (major) arc reads half of it, $110°/2 = 55°$. Option (a) copies where it must halve — the circumference is the discounted reader, not a mirror. Option (b) quotes a true but different angle: $OA = OB = 5$ makes triangle $OAB$ isosceles with base angles $(180° − 110°)/2 = 35°$ at $A$ and $B$ — angles between a radius and the chord, not the chord-to-chord reading at an interior point of the arc. Option (c) doubles in the wrong direction; 220° is what a centre reading over a 220° arc would be, and no reading at $P$ reaches it. Option (d) is the right number from the wrong seat: $125° = 250°/2$ is what a point of the MINOR arc reads, and $P$ is on the major arc — the phrase remaining part of the circle is what tells you which arc halves which.',
        },
        {
          q: 'AB is a diameter of a circle, and P is any point of the circle other than A and B. Then ∠APB is —',
          options: [
            '180°, because the angle at the circumference copies the straight angle at the centre',
            '90° — the angle in a semicircle is a right angle: the diameter intercepts a semicircle of 180°, and 180°/2 = 90°',
            '45°, half of 90°, since the central angle over a diameter is a right angle',
            'it depends on where P sits on the circle — nearer A gives a larger angle',
          ],
          answer: 1,
          explain: 'Thales is Theorem 9 at the extreme: the diameter is a chord through the centre, so the central angle over either semicircle is the straight $180°$, and the circumference halves it — $180°/2 = 90°$ at every point of the circle other than $A$ and $B$. Option (a) hands the centre’s straight angle to the circumference, forgetting the factor of one half. Option (c) halves the wrong angle: there is no 90° at the centre of this configuration until Thales produces one at the circumference; the central angle here is $180°$, not $90°$. Option (d) is the classic slip the theorem exists to kill — the reading does NOT depend on $P$; the whole semicircle family of Figure 3 reads $90°$, which is exactly what makes the result famous.',
        },
        {
          q: 'Chord AB of a circle subtends ∠APB = 55° at a point P of the major arc. A second point R, also on the major arc, reads the same chord. Then ∠ARB is —',
          options: [
            '125°, because a second reader must take the supplement',
            '27.5°, the 55° halved a second time',
            '110°, since a different point reads the chord double',
            '55° — angles in the same segment are equal: both are halves of the same 110° central angle',
          ],
          answer: 3,
          explain: '$P$ and $R$ sit in the same segment, and a segment is a constant-angle region: every point of the major arc intercepts the same minor arc and halves the same central angle of $110°$, so $\\angle ARB = 55°$ with no computation at all. Option (a) reaches for the supplement, but that belongs to a reader on the OTHER arc — the minor segment — not to a second reader on the same side. Option (b) halves again, as if each new reader paid half of the previous reading; the halving is of the central angle, and it happens once. Option (c) doubles instead — $110°$ is what the CENTRE reads, and $R$ is on the circumference. The move this drills is the copy: same segment, same angle, no apology.',
        },
        {
          q: 'In the same configuration, Q is a point of the MINOR arc cut off by the chord AB, with ∠APB = 55° read from the major arc. Then ∠AQB is —',
          options: [
            '125° — opposite-segment angles are supplementary: 180° − 55° = 125°, half of the major arc of 250°',
            '55°, because every inscribed angle on the chord is equal wherever it sits',
            '110°, the doubled reading at the centre',
            '27.5°, half of the 55° read at P',
          ],
          answer: 0,
          explain: '$P$ and $Q$ read the one chord from opposite segments, so their angles supplement: each halves the arc it does NOT sit on, and the two arcs partition the circumference — half of $110°$ plus half of $250°$ is half of $360°$, which is $180°$. Numerically $\\angle AQB = 250°/2 = 125°$, and $55° + 125° = 180°$. Option (b) applies same-segment equality across a segment boundary — equality holds only WITHIN one segment; across the chord it is the supplement that holds. Option (c) quotes the centre’s reading, which no point of the circumference ever receives. Option (d) halves the wrong quantity — the halving is always of an arc (or of the central angle), never of another circumference reading. Before writing $180° − \\theta$, confirm in the diagram that the two vertices sit on opposite arcs of the one chord.',
        },
        {
          q: 'An arc of measure 84° is intercepted by an angle whose vertex sits on the circle, in the remaining arc. The inscribed angle is —',
          options: [
            '84°, equal to the arc it stands on',
            '168°, double the arc, as the centre would read it',
            '42° — an inscribed angle is half the intercepted arc: 84°/2 = 42°',
            '21°, a quarter of the arc',
          ],
          answer: 2,
          explain: 'The whole lesson compresses into one line: an inscribed angle equals half the arc it intercepts, at every point of the remaining arc — so the $84°$ arc is read at $84°/2 = 42°$, the dial of Figure 9, where the $r = 5$ circle prices the chord at $6.6913061$ and the arc at $7.3303829$. Option (a) copies the arc measure to the circumference, but copying is the centre’s privilege; the circumference pays half. Option (b) doubles — $168°$ is what a central angle over a $168°$ arc would read, and no triangle angle at $P$ can even hold it here. Option (d) quarters the arc, halving twice — once for the arc-to-inscribed tariff and once more by mistake; the tariff is a single factor of one half. The $180°$ row of the same dial is Thales again: half of a semicircle is a right angle.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. exercises — the halving tariff at work                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Centre, Circumference, Segment',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Name it, straight from the definitions of Section 1: (i) an angle whose vertex is the centre of a circle; (ii) an angle whose vertex sits on the circumference with chords for sides; (iii) the arc lying in the interior of an angle, between the two points where its sides cut the circle; (iv) the arc a point of the circle does NOT sit on — the one it reads an angle through.',
            solution: [
              'Read each phrase back against the charter of Section 1 — every name here IS a definition, so no computation is needed, only the census.',
              '(i) An angle whose vertex is the centre, made of two radii, is a central angle — on the stage, $\\angle AOB = 110°$ is one.',
              '(ii) An angle whose vertex sits on the circumference, sides chords, is an inscribed angle — $\\angle APB = 55°$ is the stage’s own.',
              '(iii) The arc inside the angle, between the two cutting points, is the intercepted arc — the minor arc $AB$ of $110°$ for the central angle, the major arc of $250°$ for a reader standing on the minor arc.',
              '(iv) That is the remaining arc — the NCERT phrase any point of the remaining part of the circle names exactly the arc the point does NOT sit on, the one Theorem 9 lets it read at half price.',
              'Hence: central angle; inscribed angle; intercepted arc; remaining arc.',
            ],
            answer: 'central angle; inscribed angle; intercepted arc; remaining arc.',
          },
          {
            q: 'A central angle of a circle measures 84°. (i) What does the intercepted arc measure? (ii) What does the major arc measure? (iii) What angle does the intercepted arc subtend at a point of the remaining arc?',
            solution: [
              'First law of the lesson: the degree measure of an arc equals the degree measure of the central angle that intercepts it — the arc is the angle’s shadow.',
              '(i) The intercepted arc measures exactly $84°$ — the dial of Figure 9.',
              '(ii) The major arc completes the full turn: $360° − 84° = 276°$.',
              '(iii) Theorem 9 read right to left halves the central reading for every point of the remaining arc: $84°/2 = 42°$.',
              'Hence the arc measures $84°$, the major arc $276°$, and the inscribed reading is $42°$ — the arc-half dial in one turn.',
            ],
            answer: 'arc 84°; major arc 276°; inscribed angle 42°.',
          },
          {
            q: 'AB is a diameter of a circle and P is any point of the circle other than A and B. State ∠APB with its theorem. Then, if a right triangle has hypotenuse 10, where does its circumcentre sit and what is its circumradius?',
            solution: [
              'The diameter is the chord through the centre: each of the two arcs it cuts is a semicircle of $180°$.',
              'Thales: the angle in a semicircle is a right angle — the central angle over the diameter is the straight $180°$, and $180°/2 = 90°$, so $\\angle APB = 90°$ at every position of $P$.',
              'The converse ships the circle with the triangle: a right triangle’s circumcircle has the hypotenuse for diameter, so the circumcentre is the hypotenuse midpoint and the circumradius is half the hypotenuse.',
              'Hypotenuse 10: circumradius $10/2 = 5$ — halving is the whole computation, no square root in sight.',
              'Hence $\\angle APB = 90°$ by Thales, and the hypotenuse-10 triangle has circumradius 5 centred at the hypotenuse midpoint.',
            ],
            answer: '∠APB = 90° (Thales); circumradius 5, centre at the hypotenuse midpoint.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'On the r = 5 witness circle, radii OA and OB make ∠AOB = 110°, and the chord AB cuts the circle into two segments. P is a point of the major arc and Q a point of the minor arc. Find both readings ∠APB and ∠AQB, and check their sum.',
            solution: [
              'Identify the stage: the central angle $\\angle AOB = 110°$ stands over the minor arc, so the minor arc measures $110°$ and the major arc measures $360° − 110° = 250°$.',
              'P sits on the major arc, so P intercepts the minor arc: Theorem 9 halves the central reading, $\\angle APB = 110°/2 = 55°$.',
              'Q sits on the minor arc, so Q intercepts the OTHER arc, the major one: $\\angle AQB = 250°/2 = 125°$.',
              'Check the supplement: $55° + 125° = 180°$ — the two readers are halves of the two arcs that partition the circumference, and half of $360°$ is exactly a straight angle.',
              'The figure stages the whole chase on the one circle: one arc, two readers, one sum that closes.',
              'Hence $\\angle APB = 55°$ and $\\angle AQB = 125°$, with $55° + 125° = 180°$.',
            ],
            answer: '∠APB = 55°, ∠AQB = 125°; sum 180°.',
            figures: [
              {
                caption: 'Exercise 4, solved on the figure: the 110° stage read both ways — P on the major arc reads ∠APB = 55°, Q on the minor arc reads ∠AQB = 125°, and the two readings partition a straight angle.',
                svg: geo72SolBothWays('Circle with centre O and a chord AB under a central angle of 110 degrees; point P on the major arc sees 55 degrees, point Q on the minor arc sees 125 degrees; both arcs shaded and the supplement 55 + 125 = 180 printed.'),
              },
            ],
          },
          {
            q: 'Chord AB of a circle subtends ∠APB = 55° at a point P of the major segment. (i) A second point R of the same segment reads the chord — what is ∠ARB? (ii) What is the central angle ∠AOB? (iii) What do the two arcs AB measure?',
            solution: [
              '(i) Same segment, same angle: $P$ and $R$ both sit on the major arc and both intercept the minor one, so $\\angle ARB = 55°$ with no computation at all — the segment is a constant-angle region.',
              '(ii) Theorem 9 doubles a circumference reading to name the centre’s: $\\angle AOB = 2 \\times 55° = 110°$.',
              '(iii) An arc equals its central angle: the minor arc $AB$ measures $110°$, and the major arc completes the turn at $360° − 110° = 250°$.',
              'Consistency: a reader on the minor arc would get $250°/2 = 125°$, and $55° + 125° = 180°$ — the same bookkeeping the stage always closes.',
              'Hence $\\angle ARB = 55°$, $\\angle AOB = 110°$, and the arcs measure $110°$ and $250°$.',
            ],
            answer: '∠ARB = 55°; ∠AOB = 110°; arcs 110° and 250°.',
          },
          {
            q: 'A regular hexagon is inscribed in a circle of radius 5. (i) What central angle does one side subtend, and how long is the side? (ii) What does that side subtend at a point of the far arc? (iii) Compute the hexagon’s interior angle from the circle, and cross-check it against the polygon angle sum.',
            solution: [
              '(i) Six equal arcs share the full turn, so one side spans $360°/6 = 60°$ of arc — a central angle of $60°$ — and the 7.1 chord machine prices the side at $2 \\cdot 5 \\cdot \\sin 30° = 5$, exactly the radius.',
              '(ii) Theorem 9 halves for any reader on the remaining arc: $60°/2 = 30°$.',
              '(iii) The interior angle at a vertex joins it to its two neighbours, so as an inscribed angle it intercepts the arc between those neighbours that avoids the vertex: the neighbours sit two $60°$ steps apart, $120°$ the near way, leaving a far arc of $360° − 120° = 240°$.',
              'Halve it: the interior angle is $240°/2 = 120°$. The polygon road agrees, $(6 − 2) \\times 180°/6 = 120°$ — two roads, one number, neither mentioning the other.',
              'Hence central $60°$ with side 5, far reading $30°$, interior $120°$ — the hexagon row of the census.',
            ],
            answer: 'central 60°, side 5; inscribed 30°; interior 120°.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'In a circle with centre O, ∠APB = 48° where P lies on the major arc of the chord AB, and Q is any point of the minor arc. Find the minor arc AB, the central angle ∠AOB, and ∠AQB — then check both partitions.',
            solution: [
              'Arc first, the exam habit: a circumference reading doubles to name its arc, so the minor arc $AB = 2 \\times 48° = 96°$.',
              'The central angle equals its arc by the first law of the lesson: $\\angle AOB = 96°$.',
              'The major arc completes the circle: $360° − 96° = 264°$.',
              'Q halves the arc it does NOT sit on: $\\angle AQB = 264°/2 = 132°$.',
              'Checks: $48° + 132° = 180°$ and $96° + 264° = 360°$ — both partitions close exactly, and the figure prints all three numbers on the one circle.',
              'Hence the minor arc is $96°$, $\\angle AOB = 96°$, and $\\angle AQB = 132°$.',
            ],
            answer: 'minor arc 96°; ∠AOB = 96°; ∠AQB = 132°.',
            figures: [
              {
                caption: 'Exercise 7, solved on the figure: the 96° chase — ∠APB = 48° on the major arc doubles to the central 96°, the major arc completes the turn at 264°, and Q halves it into ∠AQB = 132°.',
                svg: geo72SolChase('Circle with centre O and a chord AB under a central angle of 96 degrees; point P on the major arc sees 48 degrees and point Q on the minor arc sees 132 degrees; the minor arc 96 degrees and major arc 264 degrees annotated.'),
              },
            ],
          },
          {
            q: 'A cyclic quadrilateral ABCD sits on arcs AB = 40°, BC = 120°, CD = 20° and DA = 180° — the diagonal DA is a diameter. Compute all four angles from the arcs, and verify that both opposite pairs are supplementary.',
            solution: [
              'The engine: each vertex halves the arc its two neighbours cut off — the arc that avoids the vertex.',
              '$\\angle A$ intercepts the arc from $B$ to $D$ that avoids $A$: arc $BC$ + arc $CD = 120° + 20° = 140°$, so $\\angle A = 140°/2 = 70°$.',
              '$\\angle B$ intercepts arc $CD$ + arc $DA = 20° + 180° = 200°$, so $\\angle B = 100°$.',
              '$\\angle C$ intercepts arc $DA$ + arc $AB = 180° + 40° = 220°$, so $\\angle C = 110°$.',
              '$\\angle D$ intercepts arc $AB$ + arc $BC = 40° + 120° = 160°$, so $\\angle D = 80°$.',
              'Checks: $70° + 110° = 180°$ and $100° + 80° = 180°$ — both opposite pairs supplementary — and $70 + 100 + 110 + 80 = 360°$, as every quadrilateral’s angles must. The arc bar of the figure stacks the four arcs into the one full turn, and the halvings fall out vertex by vertex.',
              'Hence $70°$, $100°$, $110°$, $80°$, both pairs summing to $180°$.',
            ],
            answer: '∠A = 70°, ∠B = 100°, ∠C = 110°, ∠D = 80°; both pairs supplementary.',
            figures: [
              {
                caption: 'Exercise 8, solved on the bar: the four arcs 40°, 120°, 20° and 180° stack to the one full turn, and each vertex of the cyclic quadrilateral halves the two arcs it does not sit on — 70°, 100°, 110°, 80°, both opposite pairs supplementary.',
                svg: geo72SolLadder('A horizontal bar split into four coloured segments of widths proportional to the arcs 40, 120, 20 and 180 degrees, stacking to the full 360-degree turn; below, the four inscribed angles 70, 100, 110 and 80 degrees each shown as half of the two arcs the vertex avoids.'),
              },
            ],
          },
          {
            q: 'A square is inscribed in a circle of radius 5. (i) What central angle does one side subtend, and how long is the side? (ii) What does a side subtend at the far vertex of the square? (iii) Explain the square’s interior angle of 90° from the circle alone, without the polygon angle sum.',
            solution: [
              '(i) Four equal arcs share the turn: a side spans $360°/4 = 90°$, a central angle of $90°$, and the chord machine prices the side at $2 \\cdot 5 \\cdot \\sin 45° = 5\\sqrt{2} \\approx 7.0710678$.',
              '(ii) Any reader on the remaining arc halves the $90°$: the far vertex reads the side under $45°$.',
              '(iii) At any vertex, the two neighbours are ends of a diameter — the diagonal through the vertex, $180°$ apart — so Thales fires: the interior angle is the angle in a semicircle, $180°/2 = 90°$ exactly.',
              'The square is the polygon where the arc-half engine and the right-angle engine give the same answer by different arguments — half of $180°$, or a diameter seen from the circle.',
              'Hence central $90°$ with side $5\\sqrt{2} \\approx 7.0710678$, far reading $45°$, interior $90°$ by Thales.',
            ],
            answer: 'central 90°, side 5√2 ≈ 7.0710678; inscribed 45°; interior 90° (Thales).',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'A right triangle has legs 5 and 12. (i) How long is its hypotenuse? (ii) Where does its circumcentre sit, and what is its circumradius? (iii) Which right triangle has circumradius 2.5, and why does no square root ever appear in the radius computation?',
            solution: [
              '(i) Pythagoras: the hypotenuse is $\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$.',
              '(ii) The hypotenuse-diameter converse: the circumcentre of a right triangle is the midpoint of the hypotenuse, and the circumradius is half of it, $13/2 = 6.5$ — all three vertices sit at distance 6.5 from that midpoint, on the circle with the hypotenuse as diameter.',
              '(iii) Circumradius 2.5 asks for a hypotenuse of 5, the 3-4-5 triangle: legs 3 and 4 give $\\sqrt{9 + 16} = 5$, and $5/2 = 2.5$.',
              'No square root survives into the radius because halving a known hypotenuse is the whole computation — the root, if any, was spent once, on the hypotenuse itself; the circle then comes for free.',
              'The figure draws the 5-12-13 triangle to scale inside its circumcircle: centre at the hypotenuse midpoint, radius 6.5, every vertex on the ring.',
              'Hence hypotenuse 13, circumcentre at the hypotenuse midpoint, circumradius 6.5 — and 2.5 for the 3-4-5.',
            ],
            answer: 'hypotenuse 13; circumradius 6.5 at the hypotenuse midpoint (3-4-5 → 2.5).',
            figures: [
              {
                caption: 'Exercise 10, solved on the figure: the 5-12-13 right triangle with its circumcircle — centre M at the hypotenuse midpoint, radius 6.5 = 13/2, every vertex on the ring and the right angle marked at B.',
                svg: geo72SolCircum('Right triangle with legs 5 and 12 and hypotenuse 13, drawn to scale inside its circumcircle: the centre M sits at the hypotenuse midpoint and the radius is 6.5, with all three vertices on the circle.'),
              },
            ],
          },
          {
            q: 'On the witness circle of radius 5, an arc of 84° is intercepted. (i) Find the inscribed angle it subtends at any point of the remaining arc. (ii) Find the chord spanning the arc’s endpoints. (iii) Find the arc length, and check that it exceeds the chord.',
            solution: [
              '(i) The arc-half engine: inscribed $= 84°/2 = 42°$ at every point of the remaining arc — the dial of Figure 9.',
              '(ii) The 7.1 chord machine: $c = 2 \\cdot 5 \\cdot \\sin 42° = 6.6913061$.',
              '(iii) The arc length: $\\ell = 5 \\cdot 84° \\cdot \\pi/180 = 7.3303829$.',
              'Check: $7.3303829 > 6.6913061$ — the arc exceeds its chord, as the shortest-path principle demands: the straight segment is the shortest path between the two endpoints, and the arc is a bent path joining the same pair.',
              'Hence inscribed $42°$, chord $6.6913061$, arc $7.3303829$ — angles from 7.2, lengths from 7.1, one dial.',
            ],
            answer: 'inscribed 42°; chord 6.6913061; arc length 7.3303829.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'In the cyclic quadrilateral of Exercise 8 (arcs AB = 40°, BC = 120°, CD = 20°, DA = 180°), the diagonal DA is a diameter. (i) Prove that ∠DBA and ∠DCA are both right angles. (ii) Price all four sides on the r = 5 circle. (iii) Where do the two right angles sit, and why did nobody have to ask for them?',
            solution: [
              '(i) $\\angle DBA$ stands on the chord $DA$ from $B$, and $\\angle DCA$ stands on the same chord from $C$: both are inscribed angles intercepting $DA$ — and $DA$ is a diameter, so each intercepts a semicircle of $180°$.',
              'Thales: an angle in a semicircle is a right angle, so $\\angle DBA = \\angle DCA = 180°/2 = 90°$, whatever the shapes of triangles $DBA$ and $DCA$.',
              '(ii) Sides by the chord machine at $r = 5$: chord $40°$ is $2 \\cdot 5 \\cdot \\sin 20° = 3.4202014$; chord $120°$ is $2 \\cdot 5 \\cdot \\sin 60° = 8.6602540$; chord $20°$ is $2 \\cdot 5 \\cdot \\sin 10° = 1.7364818$; and $DA$ is the diameter, $10$.',
              '(iii) The right angles sit at $B$ and at $C$ — the two vertices reading the diameter — and nobody had to ask because a cyclic quadrilateral with a diameter for a diagonal smuggles two Thales right angles in for free: the circle decides, not the drawing.',
              'Consistency: triangles $DBA$ and $DCA$ are right with hypotenuse $10$, so each has circumradius $5$ — the very circle they live on, as the converse promises.',
              'Hence $\\angle DBA = \\angle DCA = 90°$ by Thales on the diameter, and the sides are $3.4202014$, $8.6602540$, $1.7364818$ and $10$.',
            ],
            answer: '∠DBA = ∠DCA = 90°; sides 3.4202014, 8.6602540, 1.7364818, 10.',
          },
          {
            q: 'A regular hexagon and a square are inscribed in the same circle of radius 5. (i) Compare their side lengths. (ii) Compare the inscribed angles a side subtends at a far point of the circle. (iii) Explain from the arcs why the hexagon’s interior angle is 120° while the square’s is 90°.',
            solution: [
              '(i) Hexagon: six arcs of $60°$, side $2 \\cdot 5 \\cdot \\sin 30° = 5$ — the radius itself. Square: four arcs of $90°$, side $2 \\cdot 5 \\cdot \\sin 45° = 5\\sqrt{2} \\approx 7.0710678$. The square’s side is $\\sqrt{2}$ times the hexagon’s.',
              '(ii) Far readings: the hexagon side is read at $60°/2 = 30°$, the square side at $90°/2 = 45°$ — each side is read at half its arc, whatever the polygon.',
              '(iii) The interior angle at a vertex is an inscribed angle standing on the chord joining its two neighbours, so it halves the far arc between them. Hexagon: the neighbours sit $120°$ apart the near way, the far arc is $360° − 120° = 240°$, and the interior is $240°/2 = 120°$.',
              'Square: the neighbours are antipodal — ends of the diagonal through the vertex — so the far arc is $180°$ and the interior is $180°/2 = 90°$, which is Thales firing inside the square.',
              'Hence hexagon side 5 against square side $5\\sqrt{2} \\approx 7.0710678$, far readings $30°$ against $45°$, interiors $120°$ against $90°$ — one circle, two census rows.',
            ],
            answer: 'hexagon 5 vs square 5√2 ≈ 7.0710678; readings 30° vs 45°; interiors 120° vs 90°.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'On the r = 5 stage with central ∠AOB = 110° and P on the major arc, the bisector of ∠APB meets the circle again at M. (i) Find ∠APM and ∠MPB. (ii) Show that M is the midpoint of the minor arc AB, and give the arcs AM and MB. (iii) Find ∠AMB, and check it against ∠APB.',
            solution: [
              '(i) The bisector halves the $55°$ at $P$ into two equal parts: $\\angle APM = \\angle MPB = 27.5°$ apiece.',
              '(ii) Double each half at the centre — Theorem 9 applied to the arcs $AM$ and $MB$ separately: $\\angle AOM = 2 \\times 27.5° = 55°$ and $\\angle MOB = 55°$, so the arcs $AM$ and $MB$ measure $55°$ apiece.',
              'Equal arcs place $M$ exactly at the midpoint of the minor arc $AB$ — and $55° + 55° = 110°$ recovers the stage’s central angle, as it must.',
              '(iii) $M$ sits on the minor arc, so it reads the major arc of $250°$: $\\angle AMB = 250°/2 = 125°$.',
              'Check: $\\angle APB + \\angle AMB = 55° + 125° = 180°$ — $P$ and $M$ are opposite vertices of the cyclic quadrilateral $APMB$, and their angles supplement, exactly as Section 5 promises.',
              'The figure draws the landing to scale: the bisector from $P$ strikes the circle at the arc midpoint $M$, with $27.5°$ on each side and $125°$ reading back.',
              'Hence $\\angle APM = \\angle MPB = 27.5°$, arcs $AM = MB = 55°$ with $M$ the minor-arc midpoint, and $\\angle AMB = 125°$.',
            ],
            answer: '∠APM = ∠MPB = 27.5°; arcs AM = MB = 55°; ∠AMB = 125°.',
            figures: [
              {
                caption: 'Exercise 14, solved on the figure: the bisector of ∠APB = 55° meets the circle again at the minor-arc midpoint M — 27.5° on each side, arcs AM = MB = 55°, and ∠AMB = 125° reading back across the chord.',
                svg: geo72SolBisector('Circle with chord AB and point P on the major arc; the bisector of the 55-degree angle at P meets the circle at the arc midpoint M, splitting the angle into 27.5 degrees each side; the angle AMB reads 125 degrees.'),
              },
            ],
          },
          {
            q: 'On the witness circle of radius 5, a chord has length 8.1915204. (i) Recover the central angle it subtends. (ii) Give the measures of both arcs. (iii) Give both inscribed readings and check their sum. (iv) Say which reading belongs to the whole major segment.',
            solution: [
              '(i) Run the chord machine backwards: $c = 2r\\sin(\\theta/2)$ gives $\\sin(\\theta/2) = 8.1915204/10 = 0.8191520$, so $\\theta/2 = 55°$ and $\\theta = 110°$.',
              '(ii) The minor arc equals its central angle: $110°$. The major arc completes the turn: $360° − 110° = 250°$.',
              '(iii) Readers on the major arc halve the minor: $110°/2 = 55°$. Readers on the minor arc halve the major: $250°/2 = 125°$. Sum: $55° + 125° = 180°$.',
              '(iv) The major segment is the constant-angle region reading $55°$ — the segment, not the point, fixes the angle; the minor segment owns the $125°$.',
              'Arc lengths while we are here, the 7.1 dial: minor $5 \\cdot 110° \\cdot \\pi/180 = 9.5993109$ and major $5 \\cdot 250° \\cdot \\pi/180 = 21.8166156$, summing to the circumference $10\\pi \\approx 31.4159265$.',
              'Hence central $110°$, arcs $110°$ and $250°$, readings $55°$ and $125°$ summing to $180°$ — the stage of the whole lesson, rebuilt from one chord length.',
            ],
            answer: 'central 110°; arcs 110° and 250°; readings 55° (major segment) and 125° (minor segment).',
          },
        ] },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
