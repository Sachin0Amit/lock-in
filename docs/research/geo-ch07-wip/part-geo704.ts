import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — lime family,        */
/* the cyclic-quadrilateral chapter of the circle book)                */
/* ------------------------------------------------------------------ */
const c74 = {
  ink: '#365314', // primary text — deep lime ink
  mid: '#4d7c0f', // mid lime — circles, main structure strokes
  teal: '#3f6212', // captions, secondary structure, verdicts
  amber: '#d97706', // second angle family, motion arrows, extensions
  orange: '#ea580c', // accents — key values, exterior marks
  red: '#dc2626', // centres, forced points, right angles
  green: '#16a34a', // first angle family, symmetry, verdicts
  panel: '#ecfccb', // lime tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#d9f99d', // light separators (box fills)
  faint: '#bef264', // faint guides, dashed circles
  white: '#ffffff',
  paper: '#f7fee7',
}
const f74 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo74 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo74Txt = (
  x: number, y: number, s: string,
  size = 13, color = c74.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f74}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo74Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c74.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo74Dot = (x: number, y: number, color = c74.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo74Ring = (x: number, y: number, color = c74.red, r = 7, w = 2): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`

const geo74Circ = (cx: number, cy: number, r: number, color = c74.mid, w = 2.5, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo74Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo74RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c74.red): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo74Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const geo74Arrow = (
  x1: number, y1: number, x2: number, y2: number, color = c74.amber, w = 2,
  dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return geo74Line(x1, y1, x2, y2, color, w, dash) + geo74Head(x2, y2, a, color, 8)
}

type Pt = [number, number]

/** screen arc between two screen angles (radians), short way, sweep 1 */
const geo74Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** arc on a circle from math angle t0 to t1 (degrees, t1 > t0, anticlockwise in maths) */
const geo74ArcM = (
  cx: number, cy: number, r: number, t0: number, t1: number, color: string, w = 2, dash = '', op = 1,
): string => {
  const p = (t: number): Pt => [cx + r * Math.cos((t * Math.PI) / 180), cy - r * Math.sin((t * Math.PI) / 180)]
  const a = p(t0), b = p(t1)
  const big = t1 - t0 > 180 ? 1 : 0
  return `<path d="M ${a[0].toFixed(1)} ${a[1].toFixed(1)} A ${r} ${r} 0 ${big} 0 ${b[0].toFixed(1)} ${b[1].toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${op !== 1 ? ` opacity="${op}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** interior angle mark at V between rays to P1 and P2, with optional value label */
const geo74Ang = (
  V: Pt, P1: Pt, P2: Pt, color: string, r = 16, label = '', lr = 30, fs = 11.5,
): string => {
  const a1 = Math.atan2(P1[1] - V[1], P1[0] - V[0])
  const a2 = Math.atan2(P2[1] - V[1], P2[0] - V[0])
  let d = a2 - a1
  while (d > Math.PI) d -= 2 * Math.PI
  while (d < -Math.PI) d += 2 * Math.PI
  const lo = Math.min(a1, a1 + d), hi = Math.max(a1, a1 + d)
  const arc = geo74Arc(V[0], V[1], r, lo, hi, color, 1.8)
  const am = a1 + d / 2
  const lx = V[0] + lr * Math.cos(am), ly = V[1] + lr * Math.sin(am)
  return arc + (label ? geo74Txt(lx, ly + 4, label, fs, color) : '')
}

/** vertex label nudged radially outward from a circle */
const geo74VL = (cx: number, cy: number, r: number, deg: number, name: string, color = c74.ink, off = 22): string => {
  const x = cx + r * Math.cos((deg * Math.PI) / 180), y = cy - r * Math.sin((deg * Math.PI) / 180)
  return geo74Txt(x + off * (x - cx) / r, y + off * (y - cy) / r + 4, name, 12.5, color)
}

const geo74Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* shared witness seat: circle centre (300, 245), R = 140, vertices at 130/230/290/10 */
const W = { cx: 300, cy: 245, r: 140 }
const wpt = (deg: number): Pt => [W.cx + W.r * Math.cos((deg * Math.PI) / 180), W.cy - W.r * Math.sin((deg * Math.PI) / 180)]

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the witness cyclic quad, both pairs marked         */
/* ------------------------------------------------------------------ */
const geo74Witness = (aria: string): string => {
  const parts: string[] = []
  const A = wpt(130), B = wpt(230), C = wpt(290), D = wpt(10)
  parts.push(geo74Txt(320, 20, 'THE WITNESS: FOUR VERTICES ON ONE CIRCLE', 13, c74.ink, 'middle', '700'))
  parts.push(geo74ArcM(W.cx, W.cy, W.r, 230, 370, c74.green, 13, '', 0.3)) // arc DCB, read by ∠A
  parts.push(geo74ArcM(W.cx, W.cy, W.r, 10, 230, c74.amber, 13, '', 0.28)) // arc DAB, read by ∠C
  parts.push(geo74Circ(W.cx, W.cy, W.r, c74.mid, 2.2))
  parts.push(geo74Poly([A, B, C, D], c74.panel, 0.3, c74.ink, 2.6))
  parts.push(geo74Dot(W.cx, W.cy, c74.red, 4.5))
  parts.push(geo74Txt(W.cx + 12, W.cy + 16, 'O', 12, c74.red, 'start'))
  parts.push(geo74Ang(A, B, D, c74.green, 18, '70°', 38))
  parts.push(geo74Ang(C, D, B, c74.amber, 18, '110°', 40))
  parts.push(geo74Ang(B, A, C, c74.teal, 15, '100°', 34))
  parts.push(geo74Ang(D, A, C, c74.teal, 15, '80°', 34))
  parts.push(geo74Txt(250, 190, 'arc DAB = 220°', 12, c74.amber))
  parts.push(geo74Txt(280, 310, 'arc DCB = 140°', 12, c74.green))
  parts.push(geo74VL(W.cx, W.cy, W.r, 130, 'A'), geo74VL(W.cx, W.cy, W.r, 230, 'B'), geo74VL(W.cx, W.cy, W.r, 290, 'C'), geo74VL(W.cx, W.cy, W.r, 10, 'D'))
  parts.push(geo74Txt(320, 418, '∠A + ∠C = 70° + 110° = 180°   ·   ∠B + ∠D = 100° + 80° = 180°', 12.5, c74.teal, 'middle', '700'))
  parts.push(geo74Txt(320, 434, 'both opposite pairs supplementary — the cyclic law', 11.5, c74.teal))
  return geo74Svg(640, 442, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the arc-census proof: two arcs tile the circle     */
/* ------------------------------------------------------------------ */
const geo74ArcProof = (aria: string): string => {
  const parts: string[] = []
  const cx = 205, cy = 240, r = 140
  const p = (deg: number): Pt => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)]
  const A = p(130), B = p(230), C = p(290), D = p(10)
  parts.push(geo74Txt(320, 20, 'WHY ∠A + ∠C = 180°: THE TWO ARCS SPLIT THE CIRCLE', 13, c74.ink, 'middle', '700'))
  parts.push(geo74ArcM(cx, cy, r, 230, 370, c74.green, 12, '', 0.32))
  parts.push(geo74ArcM(cx, cy, r, 10, 230, c74.amber, 12, '', 0.3))
  parts.push(geo74Circ(cx, cy, r, c74.mid, 2.2))
  parts.push(geo74Line(A[0], A[1], B[0], B[1], c74.ink, 2))
  parts.push(geo74Line(A[0], A[1], D[0], D[1], c74.ink, 2))
  parts.push(geo74Line(C[0], C[1], B[0], B[1], c74.ink, 2))
  parts.push(geo74Line(C[0], C[1], D[0], D[1], c74.ink, 2))
  parts.push(geo74Ang(A, B, D, c74.green, 18, '70°', 38))
  parts.push(geo74Ang(C, D, B, c74.amber, 18, '110°', 40))
  parts.push(geo74Txt(235, 310, 'arc DCB = 140°', 11.5, c74.green))
  parts.push(geo74Txt(230, 230, 'arc DAB = 220°', 11.5, c74.amber))
  for (const [q, nm] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D']] as Array<[Pt, string]>) {
    parts.push(geo74Dot(q[0], q[1], c74.ink, 4))
    parts.push(geo74Txt(q[0] + 16 * (q[0] - cx) / r, q[1] + 16 * (q[1] - cy) / r + 4, nm, 12.5, c74.ink))
  }
  parts.push(geo74Txt(400, 100, '∠A reads arc DCB:', 12.5, c74.ink, 'start', '700'))
  parts.push(geo74Txt(400, 122, '70° = 140° ÷ 2', 12.5, c74.green, 'start', '700'))
  parts.push(geo74Txt(400, 152, '∠C reads arc DAB:', 12.5, c74.ink, 'start', '700'))
  parts.push(geo74Txt(400, 174, '110° = 220° ÷ 2', 12.5, c74.amber, 'start', '700'))
  parts.push(geo74Txt(400, 208, '140° + 220° = 360°:', 12.5, c74.ink, 'start', '700'))
  parts.push(geo74Txt(400, 230, 'the arcs tile the circle', 12.5, c74.teal, 'start'))
  parts.push(geo74Txt(400, 258, 'so 70° + 110° = 180°', 13, c74.teal, 'start', '700'))
  parts.push(geo74Txt(320, 424, 'each inscribed angle is half ITS arc; the two arcs share the full 360°', 12, c74.teal))
  return geo74Svg(640, 436, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the exterior angle: 110° out = 110° opposite       */
/* ------------------------------------------------------------------ */
const geo74Exterior = (aria: string): string => {
  const parts: string[] = []
  const A = wpt(130), B = wpt(230), C = wpt(290), D = wpt(10)
  const E: Pt = [A[0] + 0.45 * (A[0] - B[0]), A[1] + 0.45 * (A[1] - B[1])]
  parts.push(geo74Txt(320, 20, 'THE EXTERIOR ANGLE LAW: 110° OUT = 110° OPPOSITE', 13, c74.ink, 'middle', '700'))
  parts.push(geo74Circ(W.cx, W.cy, W.r, c74.faint, 2, '6 5'))
  parts.push(geo74Poly([A, B, C, D], c74.panel, 0.3, c74.ink, 2.6))
  parts.push(geo74Line(A[0], A[1], E[0], E[1], c74.orange, 2.4, '7 5'))
  parts.push(geo74Dot(E[0], E[1], c74.orange, 4.5))
  parts.push(geo74Txt(E[0] - 14, E[1] + 4, 'E', 12.5, c74.orange, 'end'))
  parts.push(geo74Txt(320, 52, 'BA extended to E', 11.5, c74.orange))
  parts.push(geo74Ang(A, D, E, c74.orange, 18, '110°', 44))
  parts.push(geo74Ang(A, B, D, c74.teal, 13, '70°', 30))
  parts.push(geo74Ang(C, B, D, c74.mid, 18, '110°', 42))
  parts.push(geo74Txt(135, 95, '180° − ∠A = 110°', 11.5, c74.orange, 'end'))
  parts.push(geo74Txt(480, 320, 'the remote interior', 11.5, c74.mid))
  parts.push(geo74Txt(480, 336, '∠C = 110°', 12.5, c74.mid, 'middle', '700'))
  for (const [q, nm] of [[A, 'A'], [B, 'B'], [C, 'C'], [D, 'D']] as Array<[Pt, string]>) {
    parts.push(geo74Dot(q[0], q[1], c74.ink, 4))
    parts.push(geo74Txt(q[0] + 18 * (q[0] - W.cx) / W.r, q[1] + 18 * (q[1] - W.cy) / W.r + 4, nm, 12.5, c74.ink))
  }
  parts.push(geo74Txt(320, 418, 'exterior at A = interior opposite at C — always, in any cyclic quadrilateral', 12, c74.teal))
  return geo74Svg(640, 432, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the converse: the ray meets the circle at D′ = D   */
/* ------------------------------------------------------------------ */
const geo74Converse = (aria: string): string => {
  const parts: string[] = []
  const A = wpt(130), B = wpt(230), C = wpt(290), D = wpt(10)
  const dv: Pt = [D[0] - A[0], D[1] - A[1]]
  const X1: Pt = [A[0] + 0.55 * dv[0], A[1] + 0.55 * dv[1]]
  const X3: Pt = [A[0] + 1.5 * dv[0], A[1] + 1.5 * dv[1]]
  const Y: Pt = [A[0] + 1.35 * dv[0], A[1] + 1.35 * dv[1]]
  parts.push(geo74Txt(320, 20, 'THE CONVERSE: ONE SUPPLEMENTARY PAIR FORCES D ONTO THE CIRCLE', 13, c74.ink, 'middle', '700'))
  parts.push(geo74Circ(W.cx, W.cy, W.r, c74.mid, 2.2))
  parts.push(geo74Poly([A, B, C], c74.panel, 0.35, c74.ink, 2.2))
  parts.push(geo74Line(C[0], C[1], X1[0], X1[1], c74.faint, 1.2, '4 4'))
  parts.push(geo74Line(C[0], C[1], X3[0], X3[1], c74.faint, 1.2, '4 4'))
  parts.push(geo74Arrow(A[0], A[1], Y[0], Y[1], c74.amber, 2.2))
  parts.push(geo74Dot(X1[0], X1[1], c74.teal, 3.5))
  parts.push(geo74Dot(X3[0], X3[1], c74.teal, 3.5))
  parts.push(geo74Txt(X1[0] - 10, X1[1] - 8, 'X₁', 11, c74.teal, 'end'))
  parts.push(geo74Txt(X3[0] + 10, X3[1] + 12, 'X₃', 11, c74.teal, 'start'))
  parts.push(geo74Ring(D[0], D[1], c74.red, 8, 2))
  parts.push(geo74Dot(D[0], D[1], c74.red, 4))
  parts.push(geo74Txt(470, 200, 'D′ = D', 12.5, c74.red, 'start', '700'))
  parts.push(geo74Txt(470, 216, '110° EXACTLY', 11.5, c74.orange, 'start', '700'))
  parts.push(geo74Txt(320, 424, '∠A + ∠C = 180° forces ∠D = 80°; the circle forces ∠D′ = 80° too: D′ = D', 12, c74.teal))
  parts.push(geo74Txt(320, 442, '∠BCX₁ ≈ 76.3° · ∠BCD′ = 110° · ∠BCX₃ ≈ 140.7° — only D′ reads the pinned 110°', 11.5, c74.teal))
  for (const [q, nm] of [[A, 'A'], [B, 'B'], [C, 'C']] as Array<[Pt, string]>) {
    parts.push(geo74Dot(q[0], q[1], c74.ink, 4))
    parts.push(geo74Txt(q[0] + 18 * (q[0] - W.cx) / W.r, q[1] + 18 * (q[1] - W.cy) / W.r + 4, nm, 12.5, c74.ink))
  }
  parts.push(geo74Dot(W.cx, W.cy, c74.red, 3.5))
  return geo74Svg(640, 452, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the 3 × 4 rectangle on its circle, R = 2.5         */
/* ------------------------------------------------------------------ */
const geo74Rect = (aria: string): string => {
  const parts: string[] = []
  const P: Pt[] = [[220, 130], [380, 130], [380, 250], [220, 250]]
  const O: Pt = [300, 190]
  parts.push(geo74Txt(320, 20, 'EVERY RECTANGLE IS CYCLIC: THE 3 × 4 ON ITS CIRCLE', 13, c74.ink, 'middle', '700'))
  parts.push(geo74Circ(O[0], O[1], 100, c74.mid, 2.4))
  parts.push(geo74Poly(P, c74.panel2, 0.5, c74.ink, 2.8))
  parts.push(geo74Line(P[0][0], P[0][1], P[2][0], P[2][1], c74.amber, 2))
  parts.push(geo74Line(P[1][0], P[1][1], P[3][0], P[3][1], c74.amber, 2))
  parts.push(geo74Line(O[0], O[1], P[3][0], P[3][1], c74.teal, 2))
  parts.push(geo74RA(P[0][0], P[0][1], 1, 0, 0, 1, 12, c74.red))
  parts.push(geo74RA(P[1][0], P[1][1], -1, 0, 0, 1, 12, c74.red))
  parts.push(geo74RA(P[2][0], P[2][1], -1, 0, 0, -1, 12, c74.red))
  parts.push(geo74RA(P[3][0], P[3][1], 1, 0, 0, -1, 12, c74.red))
  parts.push(geo74Dot(O[0], O[1], c74.red, 4))
  parts.push(geo74Txt(O[0] + 12, O[1] - 4, 'O', 12, c74.red, 'start'))
  parts.push(geo74Txt(300, 116, '4', 12.5, c74.ink, 'middle', '700'))
  parts.push(geo74Txt(300, 268, '4', 12.5, c74.ink, 'middle', '700'))
  parts.push(geo74Txt(396, 194, '3', 12.5, c74.ink, 'start', '700'))
  parts.push(geo74Txt(192, 194, '3', 12.5, c74.ink, 'end', '700'))
  parts.push(geo74Txt(200, 146, '√(3² + 4²) = 5', 11.5, c74.amber, 'end'))
  parts.push(geo74Txt(312, 238, 'R = 2.5', 11.5, c74.teal))
  parts.push(geo74Txt(206, 124, 'A', 12.5, c74.ink, 'end'), geo74Txt(394, 124, 'B', 12.5, c74.ink, 'start'))
  parts.push(geo74Txt(394, 262, 'C', 12.5, c74.ink, 'start'), geo74Txt(206, 262, 'D', 12.5, c74.ink, 'end'))
  parts.push(geo74Txt(320, 300, '90° + 90° = 180° — twice', 12, c74.teal, 'middle', '700'))
  parts.push(geo74Txt(320, 318, 'the diagonal 5 is a diameter, so R = 5 ÷ 2 = 2.5', 12, c74.teal))
  return geo74Svg(640, 330, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the isosceles trapezium on its circle              */
/* ------------------------------------------------------------------ */
const geo74Trap = (aria: string): string => {
  const parts: string[] = []
  const A: Pt = [206, 300], B: Pt = [434, 300], C: Pt = [396, 224], D: Pt = [244, 224]
  const O: Pt = [320, 309.5]
  parts.push(geo74Txt(320, 20, 'EVERY ISOSCELES TRAPEZIUM IS CYCLIC TOO', 13, c74.ink, 'middle', '700'))
  parts.push(geo74Circ(O[0], O[1], 114.4, c74.mid, 2))
  parts.push(geo74Poly([A, B, C, D], c74.panel, 0.35, c74.ink, 2.8))
  parts.push(geo74Line(320, 195.1, 320, 423.9, c74.green, 1.8, '6 5'))
  parts.push(geo74Txt(330, 210, 'axis', 11, c74.green, 'start'))
  parts.push(geo74Ang(A, B, D, c74.green, 16, '63.4°', 34))
  parts.push(geo74Ang(B, A, C, c74.green, 16, '63.4°', 34))
  parts.push(geo74Ang(D, A, C, c74.orange, 13, '116.6°', 38))
  parts.push(geo74Ang(C, B, D, c74.orange, 13, '116.6°', 38))
  parts.push(geo74Txt(208, 258, '5', 11.5, c74.ink, 'end', '700'))
  parts.push(geo74Txt(432, 258, '5', 11.5, c74.ink, 'start', '700'))
  parts.push(geo74Txt(270, 316, '6', 11.5, c74.ink, 'middle', '700'))
  parts.push(geo74Txt(300, 216, '4', 11.5, c74.ink, 'middle', '700'))
  parts.push(geo74Dot(O[0], O[1], c74.red, 4))
  parts.push(geo74Txt(332, 314, 'O', 12, c74.red, 'start'))
  parts.push(geo74Txt(470, 400, 'R = √9.0625 ≈ 3.01', 11.5, c74.teal))
  parts.push(geo74Txt(320, 442, 'equal base angles → both opposite sums 180°: 63.4° + 116.6° = 180°', 12, c74.teal, 'middle', '700'))
  parts.push(geo74Txt(320, 460, 'one circle through all four vertices — the centre rides the symmetry axis', 11.5, c74.teal))
  return geo74Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the 60° rhombus fails: D sits at the centre        */
/* ------------------------------------------------------------------ */
const geo74Rhombus = (aria: string): string => {
  const parts: string[] = []
  const A: Pt = [140, 350], B: Pt = [260, 350]
  const C: Pt = [320, 350 - 60 * Math.sqrt(3)], D: Pt = [200, 350 - 60 * Math.sqrt(3)]
  parts.push(geo74Txt(320, 20, 'THE HONEST COUNTER-SIDE: A 60° RHOMBUS IS NOT CYCLIC', 13, c74.ink, 'middle', '700'))
  parts.push(geo74Circ(D[0], D[1], 120, c74.mid, 2.2))
  parts.push(geo74Poly([A, B, C, D], c74.panel2, 0.45, c74.ink, 2.8))
  parts.push(geo74Dot(D[0], D[1], c74.red, 5))
  parts.push(geo74Txt(200, 222, 'D sits at the centre', 11.5, c74.red, 'middle', '700'))
  parts.push(geo74Txt(200, 236, 'distance 0 from it; R = 2', 11, c74.red))
  parts.push(geo74Ang(A, B, D, c74.green, 16, '60°', 32))
  parts.push(geo74Ang(B, A, C, c74.amber, 16, '120°', 38))
  parts.push(geo74Ang(C, B, D, c74.green, 16, '60°', 32))
  parts.push(geo74Ang(D, A, C, c74.amber, 16, '120°', 38))
  parts.push(geo74Txt(126, 362, 'A', 12.5, c74.ink, 'end'), geo74Txt(272, 362, 'B', 12.5, c74.ink, 'start'))
  parts.push(geo74Txt(334, 240, 'C', 12.5, c74.ink, 'start'))
  parts.push(geo74Txt(320, 404, 'opposite sums: 60 + 60 = 120 and 120 + 120 = 240 — never 180', 12, c74.teal, 'middle', '700'))
  parts.push(geo74Txt(320, 422, 'equal sides do NOT make a cyclic quad; supplementary opposite angles do', 11.5, c74.teal))
  return geo74Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the Brahmagupta 5-6-7-8 quad, diagonal drawn       */
/* ------------------------------------------------------------------ */
const geo74Brahma = (aria: string): string => {
  const parts: string[] = []
  const e = 8.8960404 // the bisection engine's diagonal: ∠B(e) + ∠D(e) = 180° exactly
  const xB = (25 - 36 + e * e) / (2 * e), hB = Math.sqrt(25 - xB * xB)
  const xD = (64 - 49 + e * e) / (2 * e), hD = Math.sqrt(64 - xD * xD)
  const u = 24, ox = 170, oy = 70 + hB * u
  const A: Pt = [ox, oy], B: Pt = [ox + xB * u, oy - hB * u], C: Pt = [ox + e * u, oy], D: Pt = [ox + xD * u, oy + hD * u]
  parts.push(geo74Txt(320, 20, 'BRAHMAGUPTA WITNESS: THE 5, 6, 7, 8 CYCLIC QUAD', 13, c74.ink, 'middle', '700'))
  parts.push(`<polygon points="${[A, B, C].map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${c74.panel}" fill-opacity="0.45"/>`)
  parts.push(`<polygon points="${[A, C, D].map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${c74.panel2}" fill-opacity="0.45"/>`)
  parts.push(geo74Poly([A, B, C, D], c74.panel, 0.0001, c74.ink, 2.8))
  parts.push(geo74Line(A[0], A[1], C[0], C[1], c74.amber, 2.2))
  parts.push(geo74Txt(276.7, 136, 'AC = e ≈ 8.8960', 11.5, c74.amber))
  parts.push(geo74Txt(196, 104, 'a = 5', 12, c74.ink, 'end', '700'))
  parts.push(geo74Txt(330, 100, 'b = 6', 12, c74.ink, 'start', '700'))
  parts.push(geo74Txt(352, 216, 'c = 7', 12, c74.ink, 'start', '700'))
  parts.push(geo74Txt(222, 226, 'd = 8', 12, c74.ink, 'end', '700'))
  parts.push(geo74Txt(271.8, 118, 'Δ₁ ≈ 14.2981', 11, c74.teal))
  parts.push(geo74Txt(283.5, 192, 'Δ₂ ≈ 26.6897', 11, c74.teal))
  parts.push(geo74Dot(A[0], A[1], c74.ink, 4), geo74Dot(B[0], B[1], c74.ink, 4), geo74Dot(C[0], C[1], c74.ink, 4), geo74Dot(D[0], D[1], c74.ink, 4))
  parts.push(geo74Txt(156, 152, 'A', 12.5, c74.ink, 'end'), geo74Txt(254, 62, 'B', 12.5, c74.ink, 'end'))
  parts.push(geo74Txt(392, 152, 'C', 12.5, c74.ink, 'start'), geo74Txt(297, 306, 'D', 12.5, c74.ink, 'middle'))
  parts.push(geo74Txt(320, 330, 's = (5 + 6 + 7 + 8) ÷ 2 = 13 → (s−a)(s−b)(s−c)(s−d) = 8 · 7 · 6 · 5 = 1680', 11.5, c74.ink))
  parts.push(geo74Txt(320, 352, 'area = √1680 = 4√105 ≈ 40.9878031 square units', 12.5, c74.orange, 'middle', '700'))
  parts.push(geo74Txt(320, 372, 'Δ₁ + Δ₂ = 14.2981 + 26.6897 = 40.9878 — the two triangles agree', 11.5, c74.teal))
  return geo74Svg(640, 400, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the Heron degeneration: D slides onto A            */
/* ------------------------------------------------------------------ */
const geo74HeronDeg = (aria: string): string => {
  const parts: string[] = []
  const cx = 300, cy = 235, r = 140
  const p = (deg: number): Pt => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)]
  const A = p(130), B = p(230), C = p(290)
  const G1 = p(40), G2 = p(70), G3 = p(100)
  parts.push(geo74Txt(320, 20, 'THE HERON HANDSHAKE: D SLIDES ONTO A AND d → 0', 13, c74.ink, 'middle', '700'))
  parts.push(geo74Circ(cx, cy, r, c74.mid, 2.2))
  parts.push(geo74Poly([A, B, C], c74.panel, 0.45, c74.ink, 2.6))
  parts.push(geo74Line(C[0], C[1], G1[0], G1[1], c74.faint, 1.4, '5 4'))
  parts.push(geo74Line(G1[0], G1[1], A[0], A[1], c74.faint, 1.4, '5 4'))
  parts.push(geo74Line(C[0], C[1], G2[0], G2[1], c74.faint, 1.4, '5 4'))
  parts.push(geo74Line(G2[0], G2[1], A[0], A[1], c74.faint, 1.4, '5 4'))
  parts.push(geo74Line(C[0], C[1], G3[0], G3[1], c74.faint, 1.4, '5 4'))
  parts.push(geo74Line(G3[0], G3[1], A[0], A[1], c74.faint, 1.4, '5 4'))
  parts.push(geo74Arrow(G1[0], G1[1], G2[0] + 8, G2[1] + 6, c74.amber, 2))
  parts.push(geo74Arrow(G2[0] - 6, G2[1] + 4, G3[0] + 8, G3[1] + 6, c74.amber, 2))
  parts.push(geo74Dot(G1[0], G1[1], c74.amber, 4), geo74Dot(G2[0], G2[1], c74.amber, 4), geo74Dot(G3[0], G3[1], c74.amber, 4))
  parts.push(geo74Txt(428, 142, 'd = 8 sin 45°', 11, c74.amber, 'start'))
  parts.push(geo74Txt(360, 90, 'd = 8 sin 30°', 11, c74.amber, 'start'))
  parts.push(geo74Txt(276, 82, 'd = 8 sin 15°', 11, c74.amber))
  parts.push(geo74Ring(A[0], A[1], c74.red, 8, 2))
  parts.push(geo74Txt(150, 108, 'd = 0 here', 11, c74.red, 'end', '700'))
  parts.push(geo74Dot(A[0], A[1], c74.ink, 4), geo74Dot(B[0], B[1], c74.ink, 4), geo74Dot(C[0], C[1], c74.ink, 4))
  parts.push(geo74Txt(194, 122, 'A', 12.5, c74.ink, 'end'), geo74Txt(194, 350, 'B', 12.5, c74.ink, 'end'), geo74Txt(362, 374, 'C', 12.5, c74.ink, 'start'))
  parts.push(geo74Txt(320, 404, 'd → 0: s → (a + b + c) ÷ 2 and (s − d) → s', 12, c74.ink))
  parts.push(geo74Txt(320, 422, 'Brahmagupta reads Heron exactly — the triangle is the limit quad', 11.5, c74.teal))
  return geo74Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */
const geo74SolChase = (aria: string): string => {
  const parts: string[] = []
  const cx = 290, cy = 210, r = 120
  const p = (deg: number): Pt => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)]
  const A = p(150), B = p(306), C = p(46), D = p(96)
  const E: Pt = [B[0] + 0.35 * (B[0] - A[0]), B[1] + 0.35 * (B[1] - A[1])]
  parts.push(geo74Txt(320, 20, 'THE 128° CHASE, SOLVED ON THE FIGURE', 13, c74.ink, 'middle', '700'))
  parts.push(geo74Circ(cx, cy, r, c74.faint, 2, '6 5'))
  parts.push(geo74Poly([A, B, C, D], c74.panel, 0.35, c74.ink, 2.6))
  parts.push(geo74Line(B[0], B[1], E[0], E[1], c74.orange, 2.4, '7 5'))
  parts.push(geo74Dot(E[0], E[1], c74.orange, 4))
  parts.push(geo74Txt(E[0] + 10, E[1] + 6, 'E', 12, c74.orange, 'start'))
  parts.push(geo74Ang(A, B, D, c74.teal, 15, '75°', 32))
  parts.push(geo74Ang(B, A, C, c74.teal, 14, '52°', 32))
  parts.push(geo74Ang(B, C, E, c74.orange, 18, '128°', 42))
  parts.push(geo74Ang(C, B, D, c74.mid, 16, '105°', 38))
  parts.push(geo74Ang(D, A, C, c74.mid, 16, '128°', 38))
  for (const [q, nm, anch] of [[A, 'A', 'end'], [B, 'B', 'start'], [C, 'C', 'start'], [D, 'D', 'middle']] as Array<[Pt, string, string]>) {
    parts.push(geo74Dot(q[0], q[1], c74.ink, 4))
    parts.push(geo74Txt(q[0] + 17 * (q[0] - cx) / r, q[1] + 17 * (q[1] - cy) / r + 4, nm, 12, c74.ink, anch))
  }
  parts.push(geo74Txt(320, 388, 'exterior at B = 128° → ∠B = 52° and ∠D = 128° (the exterior law)', 11.5, c74.teal))
  parts.push(geo74Txt(320, 406, 'then ∠C = 180° − 75° = 105°: the census (75, 52, 105, 128) sums to 360°', 11.5, c74.teal))
  return geo74Svg(640, 420, aria, parts)
}

const geo74SolRadius = (aria: string): string => {
  const parts: string[] = []
  const P: Pt[] = [[232, 139], [368, 139], [368, 241], [232, 241]]
  const O: Pt = [300, 190]
  parts.push(geo74Txt(320, 20, 'THE 3 × 4 DRILL: THE DIAGONAL MACHINE', 13, c74.ink, 'middle', '700'))
  parts.push(geo74Circ(O[0], O[1], 85, c74.mid, 2.2))
  parts.push(geo74Poly(P, c74.panel2, 0.5, c74.ink, 2.6))
  parts.push(geo74Line(P[0][0], P[0][1], P[2][0], P[2][1], c74.amber, 2))
  parts.push(geo74Line(P[1][0], P[1][1], P[3][0], P[3][1], c74.amber, 2))
  parts.push(geo74RA(P[0][0], P[0][1], 1, 0, 0, 1, 11, c74.red))
  parts.push(geo74RA(P[1][0], P[1][1], -1, 0, 0, 1, 11, c74.red))
  parts.push(geo74RA(P[2][0], P[2][1], -1, 0, 0, -1, 11, c74.red))
  parts.push(geo74RA(P[3][0], P[3][1], 1, 0, 0, -1, 11, c74.red))
  parts.push(geo74Dot(O[0], O[1], c74.red, 4))
  parts.push(geo74Txt(312, 186, 'O', 11.5, c74.red, 'start'))
  parts.push(geo74Txt(300, 128, '4', 12, c74.ink, 'middle', '700'))
  parts.push(geo74Txt(380, 196, '3', 12, c74.ink, 'start', '700'))
  parts.push(geo74Txt(340, 168, '√(3² + 4²) = 5', 11.5, c74.amber))
  parts.push(geo74Txt(246, 226, 'R = 2.5', 11.5, c74.teal))
  parts.push(geo74Txt(218, 134, 'A', 12, c74.ink, 'end'), geo74Txt(382, 134, 'B', 12, c74.ink, 'start'))
  parts.push(geo74Txt(382, 254, 'C', 12, c74.ink, 'start'), geo74Txt(218, 254, 'D', 12, c74.ink, 'end'))
  parts.push(geo74Txt(320, 282, 'each corner reads 90° (Thales) — the diagonal is a diameter', 12, c74.teal))
  parts.push(geo74Txt(320, 302, 'so R = diagonal ÷ 2 = 5 ÷ 2 = 2.5', 12.5, c74.orange, 'middle', '700'))
  return geo74Svg(640, 320, aria, parts)
}

const geo74SolBrahma = (aria: string): string => {
  const parts: string[] = []
  const boxes: Array<[number, string, string]> = [
    [48, '8', '(s − 5)'], [198, '7', '(s − 6)'], [348, '6', '(s − 7)'], [498, '5', '(s − 8)'],
  ]
  parts.push(geo74Txt(320, 24, 'BRAHMAGUPTA BUILD-UP: SIDES 5, 6, 7, 8', 13, c74.ink, 'middle', '700'))
  parts.push(geo74Txt(320, 52, 's = (5 + 6 + 7 + 8) ÷ 2 = 13', 12.5, c74.ink))
  for (const [bx, big, sub] of boxes) {
    parts.push(`<rect x="${bx}" y="76" width="100" height="64" fill="${c74.sep}" fill-opacity="0.6" stroke="${c74.mid}" stroke-width="2"/>`)
    parts.push(geo74Txt(bx + 50, 104, big, 14, c74.ink, 'middle', '700'))
    parts.push(geo74Txt(bx + 50, 128, sub, 11, c74.teal))
  }
  parts.push(geo74Txt(173, 114, '·', 14, c74.ink, 'middle', '700'))
  parts.push(geo74Txt(323, 114, '·', 14, c74.ink, 'middle', '700'))
  parts.push(geo74Txt(473, 114, '·', 14, c74.ink, 'middle', '700'))
  parts.push(geo74Txt(320, 176, '8 · 7 · 6 · 5 = 1680', 13, c74.ink, 'middle', '700'))
  parts.push(geo74Arrow(320, 188, 320, 214, c74.amber, 2.2))
  parts.push(geo74Txt(320, 244, 'area = √1680 = 4√105 ≈ 40.9878031', 14, c74.orange, 'middle', '700'))
  parts.push(geo74Txt(320, 278, 'the four factors are (s − a), (s − b), (s − c), (s − d)', 11.5, c74.teal))
  return geo74Svg(640, 300, aria, parts)
}

/* ------------------------------------------------------------------ */
/* lesson object                                                       */
/* ------------------------------------------------------------------ */
export const lessonGeo704: Lesson = {
  id: 'geo-cyclic-quadrilaterals',
  number: '7.4',
  title: 'Cyclic Quadrilaterals',
  concepts: ['cyclic quadrilateral', 'concyclic points', 'opposite angles', 'exterior angle', 'Brahmagupta’s formula', 'isosceles trapezium', 'circumcircle', 'semiperimeter'],
  objectives: [
    'Test whether four points are concyclic by checking ONE pair of opposite angles for a supplementary sum, and run the test in both directions (the law and its converse)',
    'Prove and apply the opposite-angles theorem through the inscribed-angle arc census of Lesson 7.2',
    'Extend a side and read the exterior angle of a cyclic quadrilateral as the interior opposite angle',
    'Sort the quadrilateral family: every rectangle and every isosceles trapezium is cyclic, a parallelogram only when it is a rectangle, a rhombus never (unless square)',
    'Compute cyclic areas with Brahmagupta’s formula, watch it collapse to Heron as d → 0, and justify why the cyclic bent maximises the area',
  ],
  prerequisites: ['geo-angles-in-a-circle-centre-circumference-segment', 'geo-parallelograms-and-their-family-tree'],
  sources: ['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the definition                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Four vertices, one circle: the definition' },
    {
      kind: 'para',
      text: 'Draw any three points that are not in a line and a circle passes through all of them — Lesson 7.2 leaned on that fact repeatedly. Add a fourth point and something new can happen: the point may sit on that circle, or it may not, and the two cases look nothing alike. When four points DO share one circle, the geometry world calls them concyclic, and the quadrilateral they form — each vertex a spoke-end of the circle, each side a chord — is a cyclic quadrilateral. The name is worth reading slowly: cyclic means the circle is not an accident that happens to touch the four points; it is the structure that holds them. A cyclic quadrilateral is the circle’s own quadrilateral, the shape the circle builds when four of its points take turns as corners.',
    },
    {
      kind: 'para',
      text: 'Most quadrilaterals are not cyclic, and the failure is easy to witness. Take a scalene quadrilateral and try to draw a circle through its four vertices: the circle through the first three misses the fourth, usually by a wide margin. The circumcircle through $A$, $B$, $C$ is completely determined — three non-collinear points leave it no freedom — so the fourth vertex either lands on it or does not, and there is no adjusting. This is why the property is special rather than generic, and why a whole lesson pays attention to the cases where it holds. The payoff will be a string of theorems with no analogue off the circle: supplementary opposite angles, the exterior-angle mirror law, and a area formula — Brahmagupta’s — that works ONLY because the four vertices sit on one circle.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Concyclic points and the cyclic quadrilateral',
      text: 'Four points are concyclic if one single circle passes through all of them; that circle is their circumcircle, and the quadrilateral $ABCD$ they form (vertices named in order around it) is a cyclic quadrilateral. The working test, inherited from Lesson 7.2 and proved in Section 2: a quadrilateral is cyclic if and only if each pair of opposite angles sums to $180^\\circ$ — in symbols $\\angle A + \\angle C = 180^\\circ$ and $\\angle B + \\angle D = 180^\\circ$. One pair suffices (Section 4), because the $360^\\circ$ census of any quadrilateral then forces the other pair.',
    },
    {
      kind: 'para',
      text: 'This lesson runs on one witness quadrilateral, built once and revisited until it feels like home. Place four points on a circle in order: $A$ at the $130^\\circ$ mark, $B$ at $230^\\circ$, $C$ at $290^\\circ$, $D$ at $10^\\circ$. The arcs between consecutive vertices are then $100^\\circ$, $60^\\circ$, $80^\\circ$ and $120^\\circ$, and the inscribed-angle engine of Lesson 7.2 — each interior angle is half the arc it intercepts — measures the four angles as $\\angle A = 70^\\circ$, $\\angle B = 100^\\circ$, $\\angle C = 110^\\circ$, $\\angle D = 80^\\circ$. Read the opposite pairs: $70 + 110 = 180$ and $100 + 80 = 180$. Both close on the nose. That is not a coincidence of these particular arcs — Section 2 proves it has to happen — but the witness is where the theorem stops being a sentence and becomes a measurement. Figure F1 draws the arrangement: arcs shaded by pair, all four angles priced, both sums printed \u2014 the figure every later section re-reads.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the witness cyclic quadrilateral on its circle. The arc DCB (140°) and the arc DAB (220°) split the circumference between them, and the opposite pairs both close to 180°: 70 + 110 and 100 + 80. Every angle here is an engine measurement, not a decoration.',
      svg: geo74Witness('Cyclic quadrilateral A B C D on one circle with centre O: the arc D C B measures 140 degrees and is read by angle A of 70 degrees, the arc D A B measures 220 degrees and is read by angle C of 110 degrees; angles B and D read 100 and 80; both opposite pairs sum to 180 degrees.'),
    },
    {
      kind: 'para',
      text: 'Notice what the witness does NOT need: coordinates, side lengths, or any information beyond the four arc positions. Cyclicity is a statement about angles, and the angle test is the cheapest possible membership card. Given any quadrilateral, measure (or compute) one pair of opposite angles: if they sum to $180^\\circ$, the quadrilateral is cyclic; if not, no circle on earth passes through all four vertices. Lesson 7.2 stated this as the fourth-point criterion; this lesson restates it as THE test and pays the two debts attached to it — the proof that the supplementary sum is forced (Section 2), and the proof that one supplementary pair is enough to force the fourth vertex onto the circle (Section 4). With the test in hand, the rest of the lesson becomes a harvest: rectangles and isosceles trapezia pass the test for free (Section 5), and the passing quadrilaterals admit an area formula no ordinary quadrilateral can claim (Section 6).',
    },
    {
      kind: 'para',
      text: 'A note on discipline before the theorems start. The definition cuts one clean line between the haves and the have-nots, and every sentence of this lesson stays on one side of it or the other: either the four vertices are on their circle and the supplementary laws are FORCED, or they are not and nothing cyclic may be claimed. The subtle failures are the near-misses — a quadrilateral whose opposite angles sum to $179^\\circ$ or $181^\\circ$ is infinitely far from cyclic in the only sense that matters, because the unique circle through three of its vertices simply does not pass through the fourth. Keep the binary honest: cyclicity is not a mood that figures can approximate; it is membership, and the test reads exact supplements.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the opposite-angles theorem                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The opposite-angles theorem, proved' },
    {
      kind: 'para',
      text: 'Here is the theorem the witness has been auditioning for. In any cyclic quadrilateral, each pair of opposite angles sums to exactly $180^\\circ$ — the angles are supplementary. The claim costs one sentence to state and one picture to prove, and the picture is pure Lesson 7.2: an inscribed angle equals half the arc it intercepts, where the intercepted arc is the arc cut off by the two sides of the angle, the arc NOT containing the vertex. Everything in this section is that half-arc law, run twice and added.',
    },
    {
      kind: 'para',
      text: 'Watch the run on the witness before formalising it. The angle $\\angle A$ opens between sides $AB$ and $AD$, so it intercepts the arc from $D$ to $B$ that avoids $A$ — the arc $DCB$, which measures $\\text{arc } CD + \\text{arc } BC = 80^\\circ + 60^\\circ = 140^\\circ$. The inscribed-angle law then reads $\\angle A = 140^\\circ / 2 = 70^\\circ$. Meanwhile $\\angle C$, opening between $CB$ and $CD$, intercepts the OTHER arc from $D$ to $B$ — the arc $DAB$ through $A$, measuring $120^\\circ + 100^\\circ = 220^\\circ$ — so $\\angle C = 110^\\circ$. Now the punchline, which is just bookkeeping: the two intercepted arcs are complementary pieces of the same circle. They share the endpoints $D$ and $B$ and between them they use up every degree of the circumference: $140^\\circ + 220^\\circ = 360^\\circ$. Halving both sides of that equation gives $\\angle A + \\angle C = 180^\\circ$, and nothing in the argument used the witness\u2019s particular arcs. Figure F2 lays the census out on the circle: one intercepted arc green, the other amber, the two halves of the proof side by side.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the arc census behind the opposite-angles theorem. Angle A reads the 140° arc DCB, angle C reads the 220° arc DAB; the two arcs tile the full 360° circle, so their halves — 70° and 110° — must sum to 180°.',
      svg: geo74ArcProof('Proof figure for the opposite-angles theorem: angle A intercepts arc D C B of 140 degrees so angle A is 70 degrees, angle C intercepts arc D A B of 220 degrees so angle C is 110 degrees, and the two arcs together make the whole 360 degree circle, forcing the opposite angles to sum to 180 degrees.'),
    },
    {
      kind: 'derivation',
      title: 'The opposite-angles theorem from the arc census',
      statement: 'Claim: if $A$, $B$, $C$, $D$ lie in order on one circle, then $\\angle A + \\angle C = 180^\\circ$ and $\\angle B + \\angle D = 180^\\circ$. The only tool is Lesson 7.2’s inscribed-angle law: an inscribed angle measures half its intercepted arc.',
      steps: [
        {
          label: 'Name the arcs',
          explanation: 'Let the arcs between consecutive vertices be $x = \\text{arc } AB$, $y = \\text{arc } BC$, $z = \\text{arc } CD$, $w = \\text{arc } DA$, in degrees. Because the four arcs tile the circle, $x + y + z + w = 360$. On the witness these read 100, 60, 80, 120.',
        },
        {
          label: 'Read each opposite pair',
          formula: '\\angle A = \\tfrac{1}{2}(z + y), \\quad \\angle C = \\tfrac{1}{2}(w + x)',
          explanation: 'The angle at $A$ intercepts arc $DCB$ ($z + y$); the angle at $C$ intercepts the complementary arc $DAB$ ($w + x$). Each is half its own arc by the inscribed-angle law.',
        },
        {
          label: 'Add the pair',
          explanation: '$\\angle A + \\angle C = \\tfrac{1}{2}(z + y + w + x) = \\tfrac{1}{2} \\cdot 360 = 180$. The four arc letters appear exactly once each because the two intercepted arcs partition the circle — that partition is the entire engine of the proof.',
        },
        {
          label: 'The other pair is the same argument',
          explanation: '$\\angle B$ intercepts arc $CDA$ ($z + w$) and $\\angle D$ intercepts arc $ABC$ ($x + y$), which again partition the circle, so $\\angle B + \\angle D = 180$. Witness: $\\tfrac{1}{2}(80 + 120) + \\tfrac{1}{2}(100 + 60) = 100 + 80 = 180$.',
        },
        {
          label: 'The engine cross-check',
          explanation: 'The verification engine did not take the algebra on faith: it built 300 random cyclic quadrilaterals by seeded sampling, measured every angle from coordinates, and confirmed both sums equal 180 in all 300 — the theorem as a census.',
        },
      ],
      result: 'In every cyclic quadrilateral, $\\angle A + \\angle C = 180^\\circ$ and $\\angle B + \\angle D = 180^\\circ$ — the opposite-angles theorem, proved by the partition of the circle into two intercepted arcs.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The cyclic law (opposite angles supplementary)',
      text: 'A quadrilateral is cyclic if and only if each pair of opposite angles is supplementary: $\\angle A + \\angle C = 180^\\circ$ and $\\angle B + \\angle D = 180^\\circ$. Witness: the cyclic quad with angles $(70^\\circ, 100^\\circ, 110^\\circ, 80^\\circ)$ closes both sums. The forward direction is the arc-census proof above; the converse — one supplementary pair forces the fourth vertex onto the circle — is proved in Section 4.',
    },
    {
      kind: 'para',
      text: 'The theorem earns its keep the moment you count how much information one angle donates. Know $\\angle A$ alone in a cyclic quadrilateral and you know $\\angle C$; know $\\angle B$ and you know $\\angle D$. Two measurements buy all four, and the $360^\\circ$ census ties the whole purchase together: once both supplementary laws hold, the four angles carry only two degrees of freedom, exactly as two numbers $p$ and $q$ generate the family $(p, q, 180 - p, 180 - q)$. The witness realises the family at $(p, q) = (70, 100)$; the exam hall realises it at every cyclic-angle question ever set. The census table below is the whole story on one card — keep its shape in mind, because the exercises reuse it constantly.',
    },
    {
      kind: 'example',
      title: 'Illustration — the full census of the witness from two angles',
      steps: [
        'Sol. Given: the cyclic quadrilateral with $\\angle A = 70^\\circ$ and $\\angle B = 100^\\circ$ (arcs $100^\\circ$, $60^\\circ$, $80^\\circ$, $120^\\circ$ in order).',
        'Opposites first: $\\angle C = 180^\\circ - 70^\\circ = 110^\\circ$ and $\\angle D = 180^\\circ - 100^\\circ = 80^\\circ$.',
        'Arc check from Lesson 7.2: $\\angle C$ reads arc $DAB = 120^\\circ + 100^\\circ = 220^\\circ$, half of which is $110^\\circ$; $\\angle D$ reads arc $ABC = 100^\\circ + 60^\\circ = 160^\\circ$, half $80^\\circ$ — both agree.',
        'Exterior audit: extending $BA$ beyond $A$ throws $180^\\circ - 70^\\circ = 110^\\circ = \\angle C$ — the exterior law confirming the census independently.',
        'Hence the witness census is (70°, 100°, 110°, 80°) with both opposite sums 180° — the reference numbers this lesson reuses everywhere.',
      ],
      answer: '(70°, 100°, 110°, 80°), both opposite sums 180°',
    },
    {
      kind: 'example',
      title: 'Illustration — rebuilding the fourth vertex from one demanded angle',
      steps: [
        'Sol. Fixed points on the circle: $A$ at the $130^\\circ$ mark, $B$ at $230^\\circ$, $C$ at $290^\\circ$ — arcs $AB = 100^\\circ$ and $BC = 60^\\circ$ already in place.',
        'The demand: place $D$ so that $\\angle A = 70^\\circ$.',
        'Arc accounting: $\\angle A = \\tfrac{1}{2}(\\text{arc } CD + \\text{arc } BC)$, so $\\text{arc } CD + 60^\\circ = 140^\\circ$ and $\\text{arc } CD = 80^\\circ$.',
        'Place $D$: $80^\\circ$ onward from $C$ lands at the $10^\\circ$ mark.',
        'Measure (the engine did): $\\angle A = 70^\\circ$ on the nose, and $\\angle D = \\tfrac{1}{2}(100^\\circ + 60^\\circ) = 80^\\circ$ — both opposite sums close 180°.',
        'Hence the fourth vertex is the $10^\\circ$ point: the witness, rebuilt from one demanded angle.',
      ],
      answer: 'D sits at the 10° mark — arc CD = 80° restores ∠A = 70° and ∠D = 80°',
    },
    {
      kind: 'para',
      text: 'Read the census backwards as well as forwards, because exam questions run both ways. Forwards: angles given, complete the family. Backwards: a target angle given, constrain the arcs — if $\\angle C$ must read $110^\\circ$, the arc it intercepts must measure $220^\\circ$, which pins how the two arcs flanking the opposite side must split. The same backward reading drives constructions: to place a fourth vertex with a prescribed angle, place the ARC first and read the vertex off the circle. One habit keeps both directions safe: before writing any conclusion, check which pair of vertices the angle in your hand actually owns — the test forgives arithmetic slips far less readily than it forgives pairing the wrong corners.',
    },
    {
      kind: 'table',
      caption: 'The witness census: two numbers in, four angles out',
      head: ['Vertex', 'Angle', 'Its opposite', 'The pair’s sum', 'The law reads'],
      rows: [
        ['A', '70°', 'C = 110°', '180°', 'supplementary — forced'],
        ['B', '100°', 'D = 80°', '180°', 'supplementary — forced'],
        ['any vertex', 'p', '180° − p', '180°', 'the cyclic family (p, q, 180° − p, 180° − q)'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 3. the exterior angle                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exterior angle equals the interior opposite' },
    {
      kind: 'para',
      text: 'Take any side of a cyclic quadrilateral and extend it past a vertex: a straight line now sticks out of the figure, and the angle between that extension and the adjacent side is the exterior angle of the cyclic quadrilateral at that vertex. The name generalises the triangle’s exterior angle, but the law it obeys is different — and prettier. For a triangle, the exterior angle equals the SUM of the two remote interior angles. For a cyclic quadrilateral, the exterior angle equals ONE angle: the interior opposite, the angle at the vertex across the figure. The supplementary law of Section 2 converts instantly into this form, because the exterior angle and its neighbouring interior angle form a linear pair.',
    },
    {
      kind: 'para',
      text: 'Run it on the witness. At vertex $A$ the interior angle is $\\angle DAB = 70^\\circ$. Extend side $BA$ beyond $A$ to a point $E$ on the line: the rays $AE$ and $AB$ are opposite rays, so $\\angle DAE$ and $\\angle DAB$ form a linear pair and $\\angle DAE = 180^\\circ - 70^\\circ = 110^\\circ$. That is the exterior angle at $A$. Now cross the figure: $\\angle C = 110^\\circ$. Equal — exactly, not approximately, because both numbers are the supplement of the same $70^\\circ$. The theorem says this is no accident of the witness: WHICHEVER vertex you extend at, the exterior angle you create equals the interior angle at the opposite vertex. Figure F3 draws the two $110^\\circ$ angles in their two colours — the newborn exterior at $A$ and the veteran interior at $C$ — standing face to face across the quadrilateral.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the exterior angle of a cyclic quadrilateral. Extending side BA beyond the 70° vertex throws the exterior angle ∠DAE = 110° (orange), which equals the remote interior opposite ∠C = 110° (deep lime) — the linear pair chained to the supplementary law.',
      svg: geo74Exterior('Exterior angle figure on the witness cyclic quadrilateral: side B A is extended beyond A to E, the exterior angle D A E reads 110 degrees as the supplement of the 70 degree interior at A, and it equals the interior opposite angle C of 110 degrees across the quadrilateral.'),
    },
    {
      kind: 'derivation',
      title: 'The exterior-angle theorem: linear pair + the cyclic law',
      statement: 'Claim: in a cyclic quadrilateral $ABCD$, the exterior angle formed at any vertex by extending a side equals the interior opposite angle. Witness: extending $BA$ beyond $A$ gives an exterior $110^\\circ$ equal to $\\angle C = 110^\\circ$.',
      steps: [
        {
          label: 'Form the linear pair',
          explanation: 'Let $E$ sit on line $BA$ with $A$ between $B$ and $E$. The exterior angle is $\\angle DAE$, and it pairs with the interior angle $\\angle DAB$ along the straight line $BE$: the two angles share the ray $AD$ and sit on the straight line, so $\\angle DAE + \\angle DAB = 180^\\circ$ — the linear-pair law, pure straightness, no circle yet.',
        },
        {
          label: 'Invoke the cyclic law',
          explanation: 'The quadrilateral is cyclic, so the opposite pair is supplementary: $\\angle C + \\angle DAB = 180^\\circ$. This is Section 2’s theorem doing the only circle-work in the proof.',
        },
        {
          label: 'Compare the two supplements',
          explanation: 'Both $\\angle DAE$ and $\\angle C$ are supplements of the SAME angle $\\angle DAB$, and supplements of one angle are equal: $\\angle DAE = 180^\\circ - \\angle DAB = \\angle C$. Witness arithmetic: $180^\\circ - 70^\\circ = 110^\\circ$ both ways.',
        },
        {
          label: 'Any vertex, either side',
          explanation: 'The argument never used which vertex was extended or which side: extending $AD$ beyond $A$ gives the mirror exterior $\\angle BAF = 180^\\circ - 70^\\circ = 110^\\circ = \\angle C$ as well; extending at $B$ gives $180^\\circ - 100^\\circ = 80^\\circ = \\angle D$. The engine confirmed the equality on five more seeded cyclic quads — always the interior opposite, never a sum.',
        },
      ],
      result: 'Every exterior angle of a cyclic quadrilateral equals its interior opposite angle: $\\angle DAE = \\angle C$ — one linear pair plus one supplementary law, with the witness reading 110° = 110°.',
    },
    {
      kind: 'example',
      title: 'Illustration — the exterior angle taken both ways at A',
      steps: [
        'Sol. The witness cyclic quadrilateral has $\\angle A = 70^\\circ$ and $\\angle C = 110^\\circ$.',
        'First extension: side $BA$ carried beyond $A$ to $E$. Linear pair: $\\angle DAE = 180^\\circ - 70^\\circ = 110^\\circ$. The exterior-angle law names its partner: $\\angle C = 110^\\circ$. Match.',
        'Second extension: side $DA$ carried beyond $A$ to $F$. Linear pair: $\\angle BAF = 180^\\circ - 70^\\circ = 110^\\circ$ — the OTHER exterior at $A$, on the far side of the figure. Partner: $\\angle C = 110^\\circ$ again.',
        'Both exteriors at $A$ equal $110^\\circ$ because both are supplements of the same $70^\\circ$ interior; the theorem guarantees each equals the interior opposite.',
        'Cross-check at $B$: extending $AB$ beyond $B$ gives $180^\\circ - 100^\\circ = 80^\\circ$, and $\\angle D = 80^\\circ$ — the same law at the next vertex.',
        'Hence every exterior angle at $A$ reads $110^\\circ = \\angle C$, and at $B$ reads $80^\\circ = \\angle D$ — the exterior-angle law witnessed in both directions.',
      ],
      answer: 'both exteriors at A measure 110° and equal ∠C; the exterior at B measures 80° and equals ∠D',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The triangle reflex, and the wrong opposite',
      text: 'Two reflexes from the triangle chapter misfire here. FIRST, the sum reflex: a triangle’s exterior angle equals the sum of the two remote interior angles, and students faithfully add the two remaining quadrilateral angles — for the witness that would read $100^\\circ + 110^\\circ = 210^\\circ$, nothing of the sort. In a cyclic quadrilateral the exterior equals ONE angle, the interior opposite, full stop. SECOND, the neighbour reflex: the angle adjacent to the exterior along the extended side is its linear-pair partner ($70^\\circ$ at the witness), not its equal — the equal one lives ACROSS the figure. The one-line audit: exterior $= 180^\\circ -$ local interior $=$ interior opposite, and all three readings must agree before you trust the chase.',
    },
    {
      kind: 'para',
      text: 'Eight exterior angles live on a cyclic quadrilateral — two at each vertex, one for each extended side — and the law prices them all in one breath: each is the supplement of its local interior, hence equal to the interior opposite. The witness carries exteriors $110^\\circ$ and $110^\\circ$ at $A$, $80^\\circ$ and $80^\\circ$ at $B$, $70^\\circ$ and $70^\\circ$ at $C$, $100^\\circ$ and $100^\\circ$ at $D$ — a mirror image of the interior census, crossed vertex to opposite vertex. This doubled census is why angle-chase drills love extensions: one extension converts an unknown interior into a known opposite for free, and a chase that stalls from the inside often finishes from the outside. When a figure offers an extended side, read the exterior first — it is the same theorem wearing its working clothes.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the converse                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The converse: one supplementary pair is enough' },
    {
      kind: 'para',
      text: 'The forward law says cyclic quadrilaterals have supplementary opposite pairs. The converse runs upstream and it is the direction the fourth-point test actually needs: if ONE pair of opposite angles of a quadrilateral sums to $180^\\circ$, must the fourth vertex lie on the circle through the other three? The answer is yes, and the proof is a small drama in three acts. Suppose $\\angle A + \\angle C = 180^\\circ$ in quadrilateral $ABCD$. Act one: draw the circle through $A$, $B$, $C$ — three non-collinear points, one unique circle, no freedom left. Act two: let the ray $AD$ meet that circle again at $D^\\prime$. The quadrilateral $ABCD^\\prime$ is cyclic by construction, so the forward law applies to it: $\\angle D^\\prime = 180^\\circ - \\angle B$. Act three, the squeeze: the original quadrilateral’s own census gives $\\angle D = 360^\\circ - \\angle A - \\angle B - \\angle C = 180^\\circ - \\angle B$ too. So $\\angle D = \\angle D^\\prime$, both angles standing on the same ray from $A$ — and the ray has no room for two such points. Figure F4 stages the whole drama on the witness circle: the triangle fixed, the ray drawn, $D^\\prime$ ringed exactly where it lands.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the converse on the witness. The circle through A, B, C meets the ray AD again at D′, which the angle chase forces to coincide with D: the angle at C reads 76.3° at the inner trial point, exactly 110° at D′ = D, and 140.7° at the outer one — the monotone squeeze leaves one survivor.',
      svg: geo74Converse('Converse figure: the circle through A, B and C, the ray from A through D meeting the circle again at D prime which is forced to equal D, with trial points X one and X three on the ray whose angles at C read about 76.3 and 140.7 degrees against the exact 110 degrees at D prime.'),
    },
    {
      kind: 'para',
      text: 'Why does the ray have room for only one? Because the pointer $C \\to X$ changes direction STRICTLY monotonically as $X$ slides along the ray from $A$: the direction sweeps around $C$ one way only, never doubling back, so the angle it makes with the fixed pointer $C \\to B$ takes any particular value — in particular the value $110^\\circ$ — at exactly one station. On the witness the engine measured the sweep: $76.3^\\circ$ at the inner trial point, $110^\\circ$ at $D^\\prime$, $140.7^\\circ$ at the outer one, strictly rising all the way. Two distinct points $D$ and $D^\\prime$ on one ray with $\\angle BCD = \\angle BCD^\\prime = 110^\\circ$ would break the monotonicity, so $D = D^\\prime$: the fourth vertex was ON the circle all along. That completes the converse, and with it the two-sided test of Section 1: opposite angles supplementary $\\iff$ cyclic.',
    },
    {
      kind: 'para',
      text: 'The word ONE in the headline carries real weight, and the arithmetic explains it. A quadrilateral’s angles sum to $360^\\circ$ — straightness, no circle involved. So one supplementary pair, say $\\angle A + \\angle C = 180^\\circ$, leaves $\\angle B + \\angle D = 360^\\circ - 180^\\circ = 180^\\circ$: the second pair comes free, forced by the census. This is why Section 5’s family checks can stop after verifying a single pair, and why the $88^\\circ, 92^\\circ, 88^\\circ, 92^\\circ$ trap of the exercises fails so instructively: its ADJACENT pairs sum to $180^\\circ$ (any two consecutive angles there do), but its opposite pairs read $88 + 88 = 176^\\circ$ and $92 + 92 = 184^\\circ$ — the test never asked about adjacent pairs, and the quadrilateral is not cyclic. The converse also closes the loop with Lesson 7.2’s fourth-point criterion: three points fix one circle, the fourth joins them exactly when one opposite pair closes $180^\\circ$.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One pair is enough — the freedom accounting',
      text: 'Count the freedom: the circle through $A$, $B$, $C$ is UNIQUE (three non-collinear points, zero choices), so the fourth vertex has no circle to negotiate with — it is on it or off it. The single supplementary pair acts as the tie-breaker: it pins $\\angle D$ to $180^\\circ - \\angle B$, and the monotone ray chase shows only one point of the ray $AD$ can deliver that angle — the circle’s own crossing point $D^\\prime$. The converses of geometry theorems are usually false; this one is true because uniqueness (of the circle) plus monotonicity (of the sweep) leave no room for a counterexample. The engine verified the whole construction on two independent witness quads, roots of the ray–circle intersection at $t = 0$ and $t = 1$ exactly.',
    },
    {
      kind: 'para',
      text: 'State the converse carefully, because its power is exactly bounded. It does NOT say that any four points are nearly cyclic, nor that a quadrilateral with one supplementary ADJACENT pair is cyclic — adjacent sums say nothing (the $88^\\circ/92^\\circ$ trap again). It says: one supplementary OPPOSITE pair, plus the fourth vertex somewhere on the ray through an existing vertex, pins that vertex to the unique circle through the other three. As a construction tool it is remarkably direct: given $A$, $B$, $C$ and a demanded angle at $D$, draw the circle, draw the ray from $A$ at whatever bearing the figure allows, and the demanded angle picks the crossing uniquely — the monotone sweep guarantees there is no second candidate. The engine watched the construction succeed on two independent witnesses, the ray–circle roots landing at $t = 0$ and $t = 1$ both times.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the family census                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Rectangles and isosceles trapezia: the always-cyclic family' },
    {
      kind: 'para',
      text: 'With the test proved in both directions, whole families of quadrilaterals can be waved through in one line each. Start with the rectangle. Its four angles are $90^\\circ$, so the opposite pairs read $90 + 90 = 180^\\circ$ twice over: every rectangle is cyclic, no measuring required. But a rectangle on its circle pays a bonus that no generic cyclic quad offers — its diagonals are equal and bisect each other, so their crossing point is equidistant from all four corners: it IS the circumcentre. The circumradius is therefore half a diagonal, and for the $3 \\times 4$ witness rectangle that is $\\tfrac{1}{2}\\sqrt{3^2 + 4^2} = \\tfrac{5}{2} = 2.5$. The Thales law of Lesson 7.2 says the same thing from the other end: a corner angle of $90^\\circ$ subtends a diameter, so the diagonal through the right-angle corner is a diameter of the circumcircle. Figure F5 draws the machine \u2014 diagonals crossing at the centre, the radius priced 2.5 \u2014 and every rectangle you will ever meet runs identically.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the rectangle census. The 3 × 4 rectangle rides its circle with centre at the diagonal crossing: all four corners sit at distance 2.5, the diagonal √(3² + 4²) = 5 is a diameter (Thales at every corner), and the circumradius is half the diagonal.',
      svg: geo74Rect('Rectangle three by four on its circumcircle: the diagonals cross at the centre O, each corner has a right angle mark, the diagonal measures square root of three squared plus four squared equals five and is a diameter, and the circumradius R equals 2.5.'),
    },
    {
      kind: 'para',
      text: 'The radius law deserves its own sentence because it converts every rectangle-radius question into a Pythagoras question: circumradius $= \\tfrac{1}{2} \\cdot \\text{diagonal}$. The square of side 6 runs the machine the same way: diagonal $6\\sqrt{2}$, so $R = 3\\sqrt{2} \\approx 4.2426407$. The $6 \\times 8$ rectangle gives diagonal 10 and $R = 5$. No new ideas — the diagonal machine eats them all. Now the trapezium aisle of the family tree. An isosceles trapezium has legs of equal length, which forces its base angles equal in mirror pairs (the symmetry axis through the midpoints of the bases is a folded mirror): say each base angle is $p$ and each top angle is $180^\\circ - p$, co-interior angles along a leg. Then $\\angle A + \\angle C = p + (180^\\circ - p) = 180^\\circ$, and likewise for the other pair. ONE supplementary pair is enough — Section 4 just proved it — so every isosceles trapezium is cyclic, and its symmetry axis obligingly carries the circumcentre. Figure F6 draws the witness trapezium with both angle families marked and the axis dashed through the centre.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the isosceles trapezium census. With bases 6 and 4 and legs √5 at height 2, the base angles are equal (63.4° each) and both opposite sums close to 180°; the circumcentre (0, −0.25), equidistant √9.0625 ≈ 3.01 from all four vertices, rides the symmetry axis.',
      svg: geo74Trap('Isosceles trapezium with bases six and four on its circumcircle: base angles equal at 63.4 degrees each, top angles 116.6 degrees each, opposite sums 180 degrees, and the dashed symmetry axis passes through the circumcentre O with radius about 3.01.'),
    },
    {
      kind: 'para',
      text: 'Why does the circumcentre ride the symmetry axis? Because a reflection argument settles it in one line: the axis mirrors the trapezium onto itself, swapping $A$ with $B$ and $D$ with $C$ while fixing the axis pointwise, and any reflection preserves distances — so the mirror image of a circumcentre is again a circumcentre. The circumcentre is unique (three of the vertices already fix it), so it must equal its own mirror image, and the fixed points of the reflection are exactly the axis. On the drawn witness that lands the centre at $(0, -0.25)$, a quarter-unit below the long base, at radius $\\sqrt{9.0625} \\approx 3.0103980$ from all four vertices — every number engine-measured. The general moral is worth pocketing: symmetry arguments locate centres for free whenever a figure mirrors onto itself.',
    },
    {
      kind: 'para',
      text: 'Then the honest counter-side, because a census that only admits is a census that misleads. The parallelogram: its opposite angles are EQUAL, so the cyclic test reads $\\angle A + \\angle C = 2\\angle A$, and $2\\angle A = 180^\\circ$ forces $\\angle A = 90^\\circ$ — the parallelogram is cyclic exactly when it is a rectangle. The rhombus with $60^\\circ$ and $120^\\circ$ corners is the spectacular failure: its opposite sums are $60 + 60 = 120^\\circ$ and $120 + 120 = 240^\\circ$, nowhere near $180^\\circ$. And the failure is not a near-miss. Draw the circle through three of its vertices $A$, $B$, $C$: the circumcentre lands at $(1, \\sqrt{3})$ with radius 2 — which is precisely the fourth vertex $D$. The fourth vertex does not merely miss the circle; it sits at the circle’s CENTRE, the one point whose distance from the circle is maximal, a full radius away from membership. Equal sides seduce nobody who keeps the test in view: cyclicity is angle law, not side law. Figure F7 shows the failure at full scale: $D$ sitting at the centre of the circle through $A$, $B$, $C$ \u2014 a full radius from membership, the farthest a point can sit from a circle without leaving the page.',
    },
    {
      kind: 'para',
      text: 'One more row finishes the census honestly. The kite: two pairs of adjacent equal sides force ONE pair of equal opposite angles (the angles between the unequal sides), say $\\angle B = \\angle D$. The cyclic test then reads $\\angle B + \\angle D = 2\\angle B$, so a kite is cyclic exactly when $\\angle B = 90^\\circ$ — the right kite, and only the right kite. And the square, for completeness, is the family’s double agent: rhombus by sides, rectangle by angles — cyclic through its rectangle blood, whatever its side law claims. The pattern across the whole table is the lesson’s quiet slogan: the circle admits by ANGLES. Equal sides, symmetry and pedigree count for nothing until the supplementary sum closes.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the rhombus counterexample. The 60°/120° rhombus fails both opposite sums (120° and 240°), and the fourth vertex D lands exactly at the centre of the circle through A, B, C — distance 0 from the centre of a circle of radius 2, as far off the circle as a point can be.',
      svg: geo74Rhombus('Counterexample figure: a rhombus with 60 and 120 degree corners; the circle through A, B and C has radius 2 and its centre is exactly the fourth vertex D, so D sits at distance zero from the centre and fails to be on the circle; opposite sums 120 and 240 degrees.'),
    },
    {
      kind: 'table',
      caption: 'The family census: who rides the circle',
      head: ['Quadrilateral', 'Cyclic?', 'The reason on the test'],
      rows: [
        ['rectangle', 'always', '90° + 90° = 180° both ways; circumradius = diagonal ÷ 2'],
        ['square', 'always', 'the rectangle case at 45°-45°-90° diagonals'],
        ['isosceles trapezium', 'always', 'equal base angles → opposite sums 180°'],
        ['parallelogram', 'only if rectangle', 'opposite angles equal → 2∠A = 180° forces ∠A = 90°'],
        ['rhombus (non-square)', 'never', '60°/120° sums read 120° and 240° — the fourth vertex at the circle’s centre'],
        ['any quad, one supplementary pair', 'always', 'the converse of Section 4'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 6. Brahmagupta's formula                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Brahmagupta’s formula and the Heron handshake' },
    {
      kind: 'para',
      text: 'Cyclicity would be a curiosity if it only certified memberships; its real prize is an area formula. Any quadrilateral splits along a diagonal into two triangles, so its area is the sum of two triangle areas — but for a general quadrilateral those two triangles wobble independently and no closed formula in the sides alone can exist: the same four sides can be hinged at different angles and enclose different areas. A CYCLIC quadrilateral has no hinge freedom — the circle locks the fourth vertex once the sides are chosen — and the reward is a formula in the sides alone, the work of the seventh-century Indian mathematician Brahmagupta: if a cyclic quadrilateral has sides $a$, $b$, $c$, $d$ and semiperimeter $s = \\tfrac{a + b + c + d}{2}$, then its area is $\\sqrt{(s - a)(s - b)(s - c)(s - d)}$. Four sides in, one area out — a formula Heron’s triangle result will recognise as a cousin.',
    },
    {
      kind: 'para',
      text: 'The engine witness runs the whole machine. Sides 5, 6, 7, 8: the semiperimeter is $s = (5 + 6 + 7 + 8)/2 = 13$, so the four factors read $(s - a)(s - b)(s - c)(s - d) = 8 \\cdot 7 \\cdot 6 \\cdot 5 = 1680$, and the area is $\\sqrt{1680} = 4\\sqrt{105} \\approx 40.9878031$. Every number here is earned, not asserted: the verification engine found the diagonal $e$ by bisection — hunting the unique $e$ with $\\angle B(e) + \\angle D(e) = 180^\\circ$, landing on $e = 8.8960404$ (exactly $e^2 = 13612/172$) — built the quadrilateral from its two triangles, and shoelaced the area to 40.9878031. It even confirmed the quad is genuinely cyclic: the circumcircle of triangle $ABC$ passes through $D$ to the last digit. Figure F8 shows the built witness with both triangle areas shaded and priced.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the Brahmagupta witness. The cyclic quad with sides 5, 6, 7, 8 splits along its diagonal e ≈ 8.8960 into triangles of area 14.2981 and 26.6897: the sum is 40.9878031 = √1680 = 4√105, exactly what (s − a)(s − b)(s − c)(s − d) with s = 13 predicts.',
      svg: geo74Brahma('The cyclic quadrilateral with sides a 5, b 6, c 7 and d 8, drawn true to scale with diagonal A C of about 8.896: the two shaded triangles have areas 14.2981 and 26.6897, summing to 40.9878, which equals square root of 1680, i.e. 4 times square root of 105, from Brahmagupta with s equals 13.'),
    },
    {
      kind: 'derivation',
      title: 'Brahmagupta’s formula from two triangles',
      statement: 'Claim: a cyclic quadrilateral with sides $a$, $b$, $c$, $d$ and semiperimeter $s$ has $\\text{area}^2 = (s - a)(s - b)(s - c)(s - d)$. The proof splits the quad along diagonal $AC$ and lets the cyclic condition $\\angle B + \\angle D = 180^\\circ$ do the locking.',
      steps: [
        {
          label: 'Split along the diagonal',
          explanation: 'Write $u = ab$ and $v = cd$. The area is the sum of the two diagonal triangles: $\\text{area} = \\tfrac{1}{2}ab\\sin B + \\tfrac{1}{2}cd\\sin D = \\tfrac{1}{2}(u \\sin B + v \\sin D)$. So far any quadrilateral.',
        },
        {
          label: 'The cyclic lock and the constant K',
          explanation: 'The diagonal obeys the cosine rule in both triangles: $e^2 = a^2 + b^2 - 2u\\cos B = c^2 + d^2 - 2v\\cos D$. Cyclic means $\\angle B + \\angle D = 180^\\circ$, so $\\cos D = -\\cos B$ and the two readings collapse into ONE unknown — this is the hinge-locking that makes a sides-only formula possible. Keep the constant $K = \\tfrac{a^2 + b^2 - c^2 - d^2}{2}$, so that $u\\cos B - v\\cos D = K$ holds whether or not the quad is cyclic.',
        },
        {
          label: 'The cos-swing identity',
          explanation: 'Expand $(u \\sin B + v \\sin D)^2 + (u\\cos B - v\\cos D)^2$: the squares give $u^2 + v^2$, and the cross terms combine into $-2uv(\\cos B\\cos D - \\sin B\\sin D) = -2uv\\cos(B + D)$. So $(2 \\cdot \\text{area})^2 + K^2 = u^2 + v^2 - 2uv\\cos(B + D)$ — an identity for EVERY quadrilateral with these sides.',
        },
        {
          label: 'Maximise, then factorise',
          explanation: 'Cosine never exceeds 1, so the right side is at most $u^2 + v^2 + 2uv = (u + v)^2$, with equality exactly when $\\cos(B + D) = -1$, i.e. $B + D = 180^\\circ$ — the cyclic bent. Then $4 \\cdot \\text{area}^2 = (u + v)^2 - K^2 = (u + v + K)(u + v - K)$, and the factors rewrite as $(a + b + c - d)(a + b - c + d)(c + d + a - b)(c + d - a + b) = 16(s - a)(s - b)(s - c)(s - d)$.',
        },
        {
          label: 'The witness audit',
          explanation: 'On 5-6-7-8: $u = 30$, $v = 56$, $K = -26$; the identity at the cyclic bend reads $4 \\times 1680 + 676 = 7396 = 86^2$ on the nose. Off the bend (diagonal forced to 8, angles $92.8659^\\circ$ and $64.0556^\\circ$ summing to $156.9215^\\circ$) both sides of the identity read 7127.1 instead — smaller, as maximality demands.',
        },
      ],
      result: 'Brahmagupta: $\\text{area} = \\sqrt{(s - a)(s - b)(s - c)(s - d)}$ for cyclic sides — proved by the cos-swing identity, which also proves the cyclic bent is the MAXIMAL-area bent of those four sides.',
    },
    {
      kind: 'example',
      title: 'Illustration — Brahmagupta on sides 3, 4, 5, 6',
      steps: [
        'Sol. Sides $a = 3$, $b = 4$, $c = 5$, $d = 6$: semiperimeter $s = (3 + 4 + 5 + 6)/2 = 9$.',
        'The four factors: $(s - a)(s - b)(s - c)(s - d) = 6 \\cdot 5 \\cdot 4 \\cdot 3 = 360$.',
        'Brahmagupta: area $= \\sqrt{360} = 6\\sqrt{10} \\approx 18.9736660$.',
        'Engine cross-check: the bisection finds the diagonal with $\\angle B + \\angle D = 180^\\circ$, builds the quad, and shoelaces the same $\\sqrt{360}$; the cos-swing audit reads $4 \\times 360 + 18^2 = 1764 = 42^2$ with $u = 12$, $v = 30$, $K = -18$.',
        'Hence the cyclic 3-4-5-6 encloses $6\\sqrt{10} \\approx 18.9736660$ square units — no other bent of these sides encloses more.',
      ],
      answer: 'area = √360 = 6√10 ≈ 18.9736660 square units',
    },
    {
      kind: 'para',
      text: 'A word of craft about the square root, because exam answers want the SIMPLIFIED surd. Factor out perfect squares first: $\\sqrt{1680} = \\sqrt{16 \\cdot 105} = 4\\sqrt{105}$, and $105 = 3 \\cdot 5 \\cdot 7$ has no repeated factor, so $4\\sqrt{105}$ is fully simplified. On the 3-4-5-6 witness the same drill gives $\\sqrt{360} = \\sqrt{36 \\cdot 10} = 6\\sqrt{10}$. The habit pays twice: the simplified surd is the exact answer markers want, and its decimal shadow ($4\\sqrt{105} \\approx 40.9878031$) is the cross-check the engine ran against the shoelace computation — exact and decimal agreeing to all printed places is what “earned” means here.',
    },
    {
      kind: 'para',
      text: 'Now the handshake, and it is the most satisfying line in the chapter. Feed Brahmagupta a DEGENERATE cyclic quadrilateral — let side $d$ shrink to zero so the fourth vertex $D$ slides around the circle onto $A$ and the quad collapses into the triangle with sides $a$, $b$, $c$. The formula never blinks: $s$ becomes $\\tfrac{a + b + c}{2}$, the triangle’s own semiperimeter, and the fourth factor $(s - d)$ becomes $s$ itself, so the expression reads $\\sqrt{s(s - a)(s - b)(s - c)}$ — HERON’s formula, recovered as the limit. Figure F9 shows the slide. The engine ran the collapse on the classic 13-14-15 triangle: with $d = 0$, $s = 21$ and $(s-a)(s-b)(s-c)(s-d) = 8 \\cdot 7 \\cdot 6 \\cdot 21 = 7056$, area $\\sqrt{7056} = 84$ — the same 84 Heron gives directly. Two formulas, one truth; Chapter 9 meets Heron again with the triangle as the main character.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the Heron degeneration. D slides along the circle toward A through side lengths d = 8 sin 45°, 8 sin 30°, 8 sin 15°, and at d = 0 the quad is the triangle: s → (a + b + c)/2 and (s − d) → s, so Brahmagupta reads Heron verbatim.',
      svg: geo74HeronDeg('Degeneration figure: a triangle A B C on a circle, with a fourth vertex D sliding along the circle toward A through side lengths 8 sin 45 degrees, 8 sin 30 degrees and 8 sin 15 degrees, collapsing at d equals 0; Brahmagupta becomes Heron in the limit.'),
    },
    {
      kind: 'para',
      text: 'The maximality claim inside the derivation deserves its own hearing, because exams love it and the engine verified it by brute force. Hinge the same four sides 5, 6, 7, 8 at a different diagonal — force $e = 8$ instead of the cyclic $8.8960404$ — and the two triangles reprice: $\\sqrt{224.4375} + \\sqrt{633.9375} = 40.1593538$, a deficit of $0.8284493$ square units against the cyclic $40.9878031$. Every off-peak hinge loses area; the sweep over all legal diagonals peaks at exactly the cyclic one. The reason is the cos-swing identity: area grows as $\\cos(B + D)$ falls toward $-1$, and cosine hits its floor exactly at the supplementary pair. The circle, in other words, is the area-maximising arrangement of any four rigid sides — a fact worth remembering even if the formula is forgotten, because it tells you WHAT the formula is measuring.',
    },
    {
      kind: 'para',
      text: 'A decision procedure for area questions rounds off the section. If the figure is a RECTANGLE, skip every formula: area is width times height, and the only circle question is the diagonal machine. If it is a TRIANGLE, Heron owns it (or half-base-times-height when a height is honest). If it is a quadrilateral with four sides AND a cyclicity claim attached — the word itself, an isosceles trapezium, or a one-pair certificate — Brahmagupta applies: semiperimeter, four factors, one square root. If it is a quadrilateral with NO cyclicity claim, refuse all four-side shortcuts and split along a diagonal — two triangles, two Herons, and an honest warning that the answer depends on the bend. The refusal is the discipline the whole chapter has been building: formulas are contracts, and every contract names its signatories.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Brahmagupta, 628 CE',
      text: 'Brahmagupta stated the quadrilateral area rule in the Brāhmasphuṭasiddhānta (“correctly established doctrine of Brahma”), composed in 628 CE in Bhinmal, India — the same astronomical treatise that gave the world its first systematic arithmetic with zero as a number. His original phrasing covered the triangles-and-triangle-pairs he worked with, and later commentators sharpened it to the statement used today: exact for CYCLIC quadrilaterals, maximal among all bends of the same four sides. The degeneration to Heron’s triangle formula (Alexandria, c. 60 CE) was already visible to the tradition: the triangle is the quadrilateral with a vanishing side. The formula thus sits on a millennium-long line of exact area bookkeeping — and the engine’s bisection-and-shoelace cross-check is the modern rerun of an argument Brahmagupta would recognise instantly.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the registers                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The registers: Ptolemy’s doorstep, the drill families, the one-circle promise' },
    {
      kind: 'para',
      text: 'Three registers close the lesson. The first is a doorway left deliberately locked: Ptolemy’s theorem, the identity $AC \\cdot BD = AB \\cdot CD + BC \\cdot DA$ connecting the diagonals and sides of a CYCLIC quadrilateral, is owned by Lesson 7.6. What belongs here is the address: Ptolemy’s equality holds if and only if the quadrilateral is cyclic — for non-cyclic quads the inequality $AC \\cdot BD < AB \\cdot CD + BC \\cdot DA$ strictens — so everything this lesson built (the test, the converse, the rectangle and trapezium admissions) is the on-ramp. When 7.6 proves the product law, the cyclic quadrilateral it lives on will be exactly the figure you can now certify in one angle check.',
    },
    {
      kind: 'para',
      text: 'The second register is the exam laboratory, and it sorts into two drill families. The angle-chase family hands you one or two angles of a cyclic quadrilateral — or one exterior angle from an extended side — and asks for the full census: supplement each angle for its opposite, apply the exterior law for any extension in sight, and close the books with the $360^\\circ$ census. The find-the-vertex family hands you three points and a condition — often a rectangle or isosceles trapezium in disguise — and asks for the fourth vertex or the circumradius: run the supplementary test to certify cyclicity, then let the circle pay (the diagonal machine for rectangles, the symmetry axis for trapezia). Both families run entirely on this lesson’s four formula cards; the worked exercises below drill each family at six levels of stretch.',
    },
    {
      kind: 'para',
      text: 'The third register is the promise that organises the whole chapter. Three non-collinear points lie on EXACTLY ONE circle — not two, not a family: one. The derivation below runs the promise honestly. Everything cyclic inherits it: a cyclic quadrilateral does not merely sit on A circle, it sits on THE circle — the one its first three vertices fixed, the one the converse forced the fourth onto. That uniqueness is what made Section 4’s squeeze airtight, what makes “the circumcircle” a definite article rather than a hope, and what lets this lesson’s witness quad serve as a permanent reference frame for the chapter.',
    },
    {
      kind: 'derivation',
      title: 'Why the circle through three points is unique',
      statement: 'Claim: three non-collinear points $A$, $B$, $C$ lie on exactly one circle. This is the one-circle promise invoked by the converse (Section 4) and paid in full by Lesson 7.8.',
      steps: [
        {
          label: 'Bisect the first chord',
          explanation: 'Any centre of a circle through $A$ and $B$ is equidistant from them, and the locus of points equidistant from $A$ and $B$ is the perpendicular bisector of chord $AB$ — Lesson 7.1’s chord geometry, reused as a sieve.',
        },
        {
          label: 'Bisect the second chord',
          explanation: 'The same centre must be equidistant from $B$ and $C$, so it also lies on the perpendicular bisector of $BC$. Two sieves, one grain.',
        },
        {
          label: 'Cross the bisectors once',
          explanation: 'Because $A$, $B$, $C$ are non-collinear, the two bisectors are not parallel, so they meet in exactly ONE point $O$ — the circumcentre — and $OA = OB = OC$ fixes the circumradius.',
        },
        {
          label: 'No second candidate',
          explanation: 'Any other circle through the three points would need its centre on BOTH bisectors, and the crossing is unique — so the circle is unique. Engine witness: the 5-6-7-8 quad’s circumcentre $(4.4480, -1.4108)$ measures equidistant from all four vertices to the last digit — the fourth vertex admitted by the converse rides the SAME unique circle.',
        },
      ],
      result: 'Three non-collinear points, one circle — the circumcentre promise that makes “the circumcircle” a definite article and the converse’s squeeze airtight.',
    },
    {
      kind: 'list',
      items: [
        'Backward to 7.2: the inscribed-angle law is the engine of the arc census; Thales is the rectangle’s diameter law.',
        'Forward to 7.5: the same chords and secants reappear as products — the power of a point, where $PA \\cdot PB$ becomes a number that never depends on the secant.',
        'Forward to 7.6: Ptolemy’s diagonal product law lives on exactly the figures this lesson certifies — cyclic or nothing.',
        'Forward to 7.8: the unique circumcircle of three points is the brick the nine-point circle builds with.',
        'Across to Chapter 9: Heron’s triangle formula is Brahmagupta’s degenerate case — one tradition, two chapters.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam register: two drills, one audit',
      text: 'Examiners test this lesson with near-total predictability. Angle-chase items: a cyclic quad with one or two angles given ($\\angle B = 112^\\circ$ type, or an exterior $128^\\circ$ type) — answer by supplements and the exterior law, then AUDIT with the $360^\\circ$ census before writing the final line. Radius items: a rectangle with sides given — answer circumradius = half the diagonal via Pythagoras ($3 \\times 4 \\to 2.5$ is the canonical witness), and say “Thales: the right angle subtends a diameter” to earn the reasoning mark. Membership items: four points or a named quadrilateral — certify with ONE supplementary pair (the converse), and never certify from equal sides or adjacent sums; the $88^\\circ/92^\\circ$ trap and the 60° rhombus are the standard detectors. Area items: four sides of a CYCLIC quad — Brahmagupta with the semiperimeter shown ($s = 13$ on the 5-6-7-8 witness, $\\sqrt{1680} = 4\\sqrt{105} \\approx 40.9878031$), and if the quad is NOT cyclic, say so and refuse the formula: that refusal is itself the tested skill.',
    },

    /* -------------------------------------------------------------- */
    /* 8. collected law: formula cards                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Five cards collect the lesson. The first is the cyclic law itself, the test in both directions; the second is its exterior-angle rewrite; the third is Brahmagupta’s formula with the witness numbers printed on the card; the fourth is the rectangle radius machine; the fifth is the converse stated as the working criterion. Every number on every card is an engine value re-derived in this lesson’s verification harness.',
    },
    {
      kind: 'formula',
      name: 'The cyclic law: opposite angles supplementary',
      latex: '\\angle A + \\angle C = 180^\\circ, \\quad \\angle B + \\angle D = 180^\\circ',
      note: 'holds in every cyclic quadrilateral and forces cyclicity in return; witness: (70°, 100°, 110°, 80°) with both sums 180° — proved by the arc census (the two intercepted arcs tile the 360° circle)',
    },
    {
      kind: 'formula',
      name: 'The exterior angle of a cyclic quadrilateral',
      latex: '\\angle DAE = 180^\\circ - \\angle A = \\angle C',
      note: 'extend side BA beyond A: the linear pair plus the cyclic law; witness: exterior 110° = interior opposite ∠C = 110° — one angle, never a sum (that is the triangle law)',
    },
    {
      kind: 'formula',
      name: 'Brahmagupta’s formula (cyclic area)',
      latex: '\\text{area} = \\sqrt{(s - a)(s - b)(s - c)(s - d)}, \\quad s = \\tfrac{a + b + c + d}{2}',
      note: 'cyclic sides only; witness: 5-6-7-8 gives s = 13, 8·7·6·5 = 1680, area = √1680 = 4√105 ≈ 40.9878031; degenerates to Heron as d → 0 (13-14-15-0 → 84); the cyclic bent is the maximal-area bend of the four sides',
    },
    {
      kind: 'formula',
      name: 'Rectangle circumradius (the diagonal machine)',
      latex: 'R = \\tfrac{1}{2} \\cdot \\text{diagonal} = \\tfrac{1}{2}\\sqrt{w^2 + h^2}',
      note: 'every rectangle is cyclic (90° + 90° = 180° twice); the right-angle corners make the diagonal a diameter (Thales); witnesses: 3 × 4 → R = 2.5, 6 × 8 → R = 5, square side 6 → R = 3√2 ≈ 4.2426407',
    },
    {
      kind: 'formula',
      name: 'The converse criterion (one pair suffices)',
      latex: '\\angle A + \\angle C = 180^\\circ \\; \\Longrightarrow \\; A, B, C, D \\text{ concyclic}',
      note: 'the 360° census forces the other pair, and the monotone ray squeeze forces D = D′ on the unique circle through A, B, C; every isosceles trapezium passes (equal base angles), a parallelogram only when it is a rectangle, a 60° rhombus never (sums 120° and 240°)',
    },

    /* -------------------------------------------------------------- */
    /* 9. terms                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Cyclic quadrilateral', def: 'A quadrilateral whose four vertices lie on one circle — the circle’s own quadrilateral, each side a chord. Test: opposite angles supplementary ($70^\\circ + 110^\\circ$, $100^\\circ + 80^\\circ$ on the witness).' },
        { term: 'Concyclic points', def: 'Points sharing a single common circle. Three non-collinear points always are (and fix that circle uniquely); a fourth joins them exactly when one opposite pair of the formed quadrilateral sums to $180^\\circ$.' },
        { term: 'Opposite angles', def: 'Angles of a quadrilateral at non-adjacent vertices: $\\angle A$ with $\\angle C$, $\\angle B$ with $\\angle D$. In a cyclic quadrilateral each pair is supplementary — the arc-census theorem of Section 2.' },
        { term: 'Exterior angle of a cyclic quadrilateral', def: 'The angle between one side extended past a vertex and the adjacent side: $\\angle DAE = 180^\\circ - \\angle A = \\angle C$. It equals the INTERIOR OPPOSITE — one angle, not the triangle’s two-angle sum.' },
        { term: 'Brahmagupta’s formula', def: 'Area of a cyclic quadrilateral with sides $a$, $b$, $c$, $d$: $\\sqrt{(s - a)(s - b)(s - c)(s - d)}$, $s$ the semiperimeter. Witness: sides 5-6-7-8 give $\\sqrt{1680} = 4\\sqrt{105} \\approx 40.9878031$.' },
        { term: 'Isosceles trapezium', def: 'A trapezium with equal legs; the equal base angles force both opposite sums to $180^\\circ$, so every isosceles trapezium is cyclic, with the circumcentre on the symmetry axis (witness: base angles $63.4349488^\\circ$, radius $\\sqrt{9.0625}$).' },
        { term: 'Circumcircle', def: 'The unique circle through a cyclic figure’s vertices; its centre is the circumcentre and its radius the circumradius. For a rectangle the circumcentre is the diagonal crossing and the circumradius is half the diagonal (3 × 4: R = 2.5).' },
        { term: 'Semiperimeter', def: 'Half the perimeter: $s = \\tfrac{a + b + c + d}{2}$ for the quad, $\\tfrac{a+b+c}{2}$ for the triangle. The raw material of Brahmagupta’s and Heron’s factors — on 5-6-7-8, $s = 13$.' },
        { term: 'Maximality (the cyclic bent)', def: 'Among all quadrilaterals with given sides, the cyclic one encloses the largest area: the cos-swing identity peaks exactly at $\\angle B + \\angle D = 180^\\circ$ (40.9878031 cyclic vs 40.1593538 for the same sides bent to diagonal 8).' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. quiz (key [0,2,1,3,4] — PINNED)                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'In the cyclic quadrilateral ABCD the angle at A is 78°. The angle at C must be —',
          options: [
            '102° — the opposite pair closes to 180°: 180° − 78° = 102°',
            '78° — opposite angles of a cyclic quadrilateral are equal',
            '51° — each angle of a cyclic quadrilateral is half its opposite',
            '12° — the complement of 78°',
          ],
          answer: 0,
          explain: 'The cyclic law pairs A with C: $\\angle A + \\angle C = 180^\\circ$, so $\\angle C = 180^\\circ - 78^\\circ = 102^\\circ$ — option (a). Option (b) is the parallelogram reflex: in a parallelogram opposite angles are EQUAL, but in a cyclic quadrilateral they are SUPPLEMENTARY — the arc census halves two arcs that tile 360°, and halved complements are not equal. Option (c) invents a halving between opposite angles; halving belongs to the central-versus-inscribed law, which relates an angle to an ARC, not to the opposite corner. Option (d) confuses complement (90°) with supplement (180°). The audit: 78 + 102 = 180 on the nose.',
        },
        {
          q: 'Side BA of the cyclic quadrilateral ABCD is extended beyond A, and the interior angle at A is 64°. The exterior angle just created equals —',
          options: [
            '64° — an exterior angle equals the adjacent interior angle',
            '26° — it is the complement of the interior angle',
            '116° — it supplements the 64° interior, and the exterior-angle law says it equals the opposite angle ∠C',
            '128° — it doubles the interior angle',
          ],
          answer: 2,
          explain: 'The extension throws a linear pair with the 64° interior: the exterior reads $180^\\circ - 64^\\circ = 116^\\circ$, and the exterior-angle theorem (linear pair chained to the cyclic law) makes it equal the interior opposite $\\angle C$ — option (c). Option (a) is impossible on a straight line: 64 + 64 does not close 180°. Option (b) confuses complement with supplement. Option (d) invents a doubling that no law performs here — doubling appears in the central-versus-inscribed theorem, not at a linear pair. The audit that catches all slips: the exterior, its neighbouring interior, and the interior opposite must satisfy exterior + interior = 180 and exterior = ∠C simultaneously; only 116° does both.',
        },
        {
          q: 'Which of these quadrilaterals is ALWAYS cyclic — its four vertices forced onto one circle?',
          options: [
            'any parallelogram, because its opposite angles are equal',
            'any isosceles trapezium — equal base angles force both opposite sums to 180°',
            'any rhombus, because all four sides are equal',
            'any quadrilateral, since three points fix a circle and the fourth always fits',
          ],
          answer: 1,
          explain: 'Equal base angles $p$ come in mirror pairs, the co-interior angles along each leg read $180^\\circ - p$, and then $\\angle A + \\angle C = p + (180^\\circ - p) = 180^\\circ$: one supplementary pair, so the converse forces the fourth vertex onto the circle — option (b). Option (a) fails on the numbers: equal opposite angles sum to $2\\angle A$, which is 180° only when $\\angle A = 90^\\circ$ — a parallelogram is cyclic only as a rectangle. Option (c) is the seductive equal-sides trap: the 60°/120° rhombus reads opposite sums 120° and 240°, and its fourth vertex lands at the CENTRE of the circle through the other three. Option (d) denies the fourth-point criterion outright — the fourth vertex lands on the circle only under the supplementary condition; most quadrilaterals are not cyclic.',
        },
        {
          q: 'A cyclic quadrilateral has sides 5, 6, 7 and 8. Brahmagupta gives its area as —',
          options: [
            '169 — the semiperimeter squared: s = 13 and 13² = 169',
            '√17160 ≈ 130.99 — the product s(s − a)(s − b)(s − c), keeping three factors',
            '43 — the two triangle areas ½ · 5 · 6 + ½ · 7 · 8 with both sines at 1',
            '√1680 = 4√105 ≈ 40.9878031 — from 8 · 7 · 6 · 5 with s = 13',
          ],
          answer: 3,
          explain: 'Semiperimeter $s = (5 + 6 + 7 + 8)/2 = 13$, so the four factors are $(s - a)(s - b)(s - c)(s - d) = 8 \\cdot 7 \\cdot 6 \\cdot 5 = 1680$ and the area is $\\sqrt{1680} = 4\\sqrt{105} \\approx 40.9878031$ — option (d), the engine’s own shoelace value on the built witness. Option (a) uses $s^2$, which no law ever stated. Option (b) drops the $(s - d)$ factor — and as a bonus tells you the formula it used is Heron-shaped for a triangle, not a quadrilateral. Option (c) maximises each triangle separately with sine 1, but the cyclic condition forces the two sines EQUAL (the angles are supplementary), so the two maxima cannot happen together; the honest maximum is the cyclic 40.9878031 itself.',
        },
        {
          q: 'The 3-by-4 rectangle sits on its circumcircle. The circumradius is —',
          options: [
            '12 — the area, since the circle must enclose the rectangle',
            '3 — the radius matches the shorter side',
            '5 — the full diagonal, corner to corner',
            '6 — half the perimeter, 12 ÷ 2',
            '2.5 — the diagonal √(3² + 4²) = 5 halved, because the right-angle corners make the diagonal a diameter',
          ],
          answer: 4,
          explain: 'Every rectangle is cyclic ($90^\\circ + 90^\\circ = 180^\\circ$ both ways), and Thales promotes the diagonal to a diameter — each right-angle corner subtends it — so the circumradius is half the diagonal: $\\tfrac{1}{2}\\sqrt{3^2 + 4^2} = \\tfrac{5}{2} = 2.5$ — option (e). Option (a) confuses area with radius outright. Option (b) would leave two corners off the circle: a circle of radius 3 centred anywhere misses at least one corner of the 3 × 4. Option (c) names the DIAMETER (5), not the radius — the classic half-off error. Option (d) invents a perimeter rule; the perimeter 12 has nothing to do with the circle through the corners. The engine measured all four corner distances on the drawn witness: 2.5 each, from the diagonal crossing.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1-L6, full Cengage step solutions)  */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the cyclic tests and their harvests',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A cyclic quadrilateral has $\\angle A = 70^\\circ$ and $\\angle B = 100^\\circ$ — the witness census. Find $\\angle C$ and $\\angle D$, and verify both opposite sums.',
              solution: [
                'Sol. The cyclic law: $\\angle A + \\angle C = 180^\\circ$, so $\\angle C = 180^\\circ - 70^\\circ = 110^\\circ$.',
                'Likewise $\\angle B + \\angle D = 180^\\circ$, so $\\angle D = 180^\\circ - 100^\\circ = 80^\\circ$.',
                'Verify pair one: $70^\\circ + 110^\\circ = 180^\\circ$. Verify pair two: $100^\\circ + 80^\\circ = 180^\\circ$.',
                'Census audit: $70 + 100 + 110 + 80 = 360$ — the quadrilateral angle sum closes.',
                'Hence $\\angle C = 110^\\circ$ and $\\angle D = 80^\\circ$, both opposite sums exactly 180°.',
              ],
              answer: '$\\angle C = 110^\\circ$ and $\\angle D = 80^\\circ$; both opposite sums read 180°',
            },
            {
              q: 'One angle of a cyclic quadrilateral is $112^\\circ$. Find the angle opposite it, and explain honestly why the OTHER two angles cannot be found from this information alone.',
              solution: [
                'Sol. Let the $112^\\circ$ angle be $\\angle B$. Its opposite is $\\angle D$: $\\angle D = 180^\\circ - 112^\\circ = 68^\\circ$.',
                'The other pair obeys $\\angle A + \\angle C = 180^\\circ$, but the law fixes only the SUM.',
                'Any split works: $\\angle A = 90^\\circ$, $\\angle C = 90^\\circ$ closes it; so do $\\angle A = 30^\\circ$, $\\angle C = 150^\\circ$ — different cyclic quadrilaterals, same single fact.',
                'So the data determine $\\angle D = 68^\\circ$ and the sum $\\angle A + \\angle C = 180^\\circ$, and nothing more.',
                'Hence the opposite angle is $68^\\circ$; the remaining two angles are undetermined beyond their 180° sum.',
              ],
              answer: '$\\angle D = 68^\\circ$; $\\angle A$ and $\\angle C$ are undetermined beyond $\\angle A + \\angle C = 180^\\circ$',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'In cyclic quadrilateral ABCD, $\\angle A = 65^\\circ$. Side BA is extended beyond A to E. Find the exterior angle $\\angle DAE$ and name the angle it equals across the figure.',
              solution: [
                'Sol. Linear pair at A: $\\angle DAE + \\angle DAB = 180^\\circ$, so $\\angle DAE = 180^\\circ - 65^\\circ = 115^\\circ$.',
                'The exterior-angle law: the exterior equals the interior opposite, so $\\angle DAE = \\angle C$.',
                'Cross-check with the cyclic law: $\\angle C = 180^\\circ - \\angle A = 180^\\circ - 65^\\circ = 115^\\circ$ — agrees.',
                'Bonus forced pair: $\\angle B + \\angle D = 180^\\circ$ comes free from the 360° census.',
                'Hence the exterior angle is $115^\\circ$, equal to the interior opposite $\\angle C = 115^\\circ$.',
              ],
              answer: '$\\angle DAE = 115^\\circ = \\angle C$; and $\\angle B + \\angle D = 180^\\circ$ is forced',
            },
            {
              q: 'Find the circumradius of the 6-by-8 rectangle, and of the square of side 6. State the law each answer rides on.',
              solution: [
                'Sol. Every rectangle is cyclic: its corners read 90°, and 90° + 90° = 180° both ways.',
                'Law: the right-angle corners make each diagonal a diameter (Thales), so the circumradius is half the diagonal.',
                'The 6-by-8: diagonal $= \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$, so $R = 10/2 = 5$.',
                'The square of side 6: diagonal $= 6\\sqrt{2}$, so $R = 3\\sqrt{2} \\approx 4.2426407$.',
                'Hence $R = 5$ for the 6-by-8 and $R = 3\\sqrt{2} \\approx 4.2426407$ for the square — the diagonal machine both times.',
              ],
              answer: '$R = 5$ for the 6-by-8; $R = 3\\sqrt{2} \\approx 4.2426407$ for the square',
            },
            {
              q: 'An isosceles trapezium has base angles of 55°. Find all four angles and confirm it is cyclic by the one-pair test.',
              solution: [
                'Sol. Isosceles legs give equal base angles: both base angles read $55^\\circ$.',
                'Co-interior angles along a leg are supplementary: each top angle reads $180^\\circ - 55^\\circ = 125^\\circ$.',
                'The census: $55 + 55 + 125 + 125 = 360$ — closes.',
                'One-pair test: $\\angle A + \\angle C = 55^\\circ + 125^\\circ = 180^\\circ$ — one pair suffices, so the trapezium is cyclic.',
                'Hence the angles are (55°, 55°, 125°, 125°) and both opposite sums read 180°.',
              ],
              answer: '(55°, 55°, 125°, 125°), both opposite sums 180° — cyclic',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The angle-chase drill: in cyclic quadrilateral ABCD, $\\angle A = 75^\\circ$, and side AB extended beyond B throws an exterior angle of 128°. Find all four angles and audit the census.',
              solution: [
                'Sol. The exterior at B pairs with the interior along the line: $\\angle B = 180^\\circ - 128^\\circ = 52^\\circ$.',
                'The exterior-angle law reads the same 128° across the figure: $\\angle D = 128^\\circ$, the interior opposite.',
                'Cross-check: $\\angle B + \\angle D = 52^\\circ + 128^\\circ = 180^\\circ$ — the forced pair closes.',
                'The first pair: $\\angle C = 180^\\circ - \\angle A = 180^\\circ - 75^\\circ = 105^\\circ$.',
                'Census audit: $75 + 52 + 105 + 128 = 360$ — the books balance.',
                'Hence the full census is (75°, 52°, 105°, 128°), every number chained from the given two.',
              ],
              answer: '(75°, 52°, 105°, 128°), summing to 360° — audited',
              figures: [
                {
                  caption: 'The 128° angle chase solved on its own figure: the exterior at B reads 128°, the interior at B reads 52°, and the interior opposite at D reads 128° — the exterior law drawn, with the census (75, 52, 105, 128) closing to 360°.',
                  svg: geo74SolChase('Solution diagram of the angle chase on a cyclic quadrilateral: exterior angle at B of 128 degrees from the extension E, interior angle at B of 52 degrees, interior opposite at D of 128 degrees, angle A of 75 degrees and angle C of 105 degrees, all angles marked on the figure.'),
                },
              ],
            },
            {
              q: 'A quadrilateral has angles 88°, 92°, 88°, 92° in order. A student claims it is cyclic “because neighbouring angles sum to 180°”. Rule on the claim.',
              solution: [
                'Sol. The test reads OPPOSITE pairs, not neighbours. Opposite pair one: $88^\\circ + 88^\\circ = 176^\\circ$.',
                'Opposite pair two: $92^\\circ + 92^\\circ = 184^\\circ$.',
                'Neither pair closes 180°: the claim confuses adjacent (co-interior) sums with the required opposite sums.',
                'If it WERE cyclic, the 360° census plus one 180° pair would force the other pair to 180° — the actual sums 176° and 184° miss in opposite directions, the classic signature.',
                'Hence the quadrilateral is NOT cyclic: opposite sums 176° and 184° fail the one-pair test.',
              ],
              answer: 'not cyclic — opposite sums 176° and 184°, adjacent sums are irrelevant to the test',
            },
            {
              q: 'Quadrilateral KLMN has $\\angle K = 95^\\circ$ and $\\angle M = 85^\\circ$, where K and M are opposite vertices. Is KLMN cyclic? What if instead $\\angle M = 75^\\circ$?',
              solution: [
                'Sol. K and M are opposite, so the one-pair test applies directly: $95^\\circ + 85^\\circ = 180^\\circ$.',
                'One supplementary pair forces the fourth vertex onto the circle of the other three — KLMN is cyclic.',
                'Forced bonus: $\\angle L + \\angle N = 360^\\circ - 180^\\circ = 180^\\circ$ as well.',
                'Variant: $95^\\circ + 75^\\circ = 170^\\circ \\neq 180^\\circ$ — the pair misses by 10°, so KLMN is not cyclic (the circle through K, L, M misses N).',
                'Hence yes for $\\angle M = 85^\\circ$; no for $\\angle M = 75^\\circ$, where the sum reads 170°.',
              ],
              answer: 'cyclic when ∠M = 85° (sum 180°); not cyclic when ∠M = 75° (sum 170°)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A cyclic quadrilateral has sides 5, 6, 7, 8. Compute its area by Brahmagupta’s formula, giving the semiperimeter, the four factors, and the exact and decimal area.',
              solution: [
                'Sol. Semiperimeter: $s = (5 + 6 + 7 + 8)/2 = 13$.',
                'The four factors: $(s - a)(s - b)(s - c)(s - d) = 8 \\cdot 7 \\cdot 6 \\cdot 5 = 1680$.',
                'Brahmagupta: $\\text{area} = \\sqrt{1680} = \\sqrt{16 \\cdot 105} = 4\\sqrt{105}$.',
                'Decimal: $\\sqrt{105} \\approx 10.2469508$, so the area reads $\\approx 40.9878031$ — the engine’s shoelace value on the built witness.',
                'Hence the area is $4\\sqrt{105} = \\sqrt{1680} \\approx 40.9878031$ square units.',
              ],
              answer: 's = 13; factors 8 · 7 · 6 · 5 = 1680; area = 4√105 = √1680 ≈ 40.9878031',
              figures: [
                {
                  caption: 'The Brahmagupta build-up for the 5-6-7-8 witness: s = 13 splits into the four factors (s − 5) = 8, (s − 6) = 7, (s − 7) = 6 and (s − 8) = 5; the product is 1680 and the square root reads 4√105 ≈ 40.9878031.',
                  svg: geo74SolBrahma('Build-up diagram of Brahmagupta for sides 5, 6, 7 and 8: semiperimeter s equals 13, four factor boxes 8, 7, 6 and 5 multiply to 1680, and the square root gives area 4 times square root of 105, about 40.9878031.'),
                },
              ],
            },
            {
              q: 'The 3-by-4 rectangle: show it is cyclic, find its circumradius, and explain why the diagonal is a diameter of the circumcircle.',
              solution: [
                'Sol. Cyclicity: all four corners read 90°, and $90^\\circ + 90^\\circ = 180^\\circ$ for both opposite pairs — the one-pair test passes twice over.',
                'Diagonal: $\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.',
                'Thales at work: a right angle subtends a diameter, so the diagonal seen from either unused corner is a diameter of the circumcircle.',
                'The two diagonals are equal and bisect each other, so their crossing point is equidistant 2.5 from all four corners — it is the circumcentre.',
                'Hence the circumradius is $R = 5/2 = 2.5$, half the diagonal.',
              ],
              answer: 'cyclic (90° + 90° twice); R = 5/2 = 2.5, half the diagonal √(3² + 4²) = 5',
              figures: [
                {
                  caption: 'The 3 × 4 diagonal machine for the radius drill: both diagonals drawn, crossing at the circumcentre O; the diagonal reads √(3² + 4²) = 5 and is a diameter (Thales at every corner), so R = 2.5.',
                  svg: geo74SolRadius('Solution diagram of the three by four rectangle on its circumcircle: the diagonals cross at the centre O, the diagonal measures square root of three squared plus four squared equals five and is a diameter, so the circumradius R equals 2.5.'),
                },
              ],
            },
            {
              q: 'An isosceles trapezium has parallel bases 8 and 2 and legs of length 5. Find its height and base angles, then verify from the angles that it is cyclic.',
              solution: [
                'Sol. The leg’s horizontal offset: the bases differ by $8 - 2 = 6$, split evenly, so each side offsets by 3.',
                'Height: $\\sqrt{5^2 - 3^2} = \\sqrt{16} = 4$ — the 3-4-5 triangle again.',
                'Base angle: $\\tan p = 4/3$, so $p = 53.1301024^\\circ$ (both base angles equal).',
                'Top angles: $180^\\circ - 53.1301024^\\circ = 126.8698976^\\circ$ each (co-interior along the legs).',
                'One-pair test: $53.1301024^\\circ + 126.8698976^\\circ = 180^\\circ$ — cyclic, with both sums closing.',
                'Hence height 4, base angles 53.1301024°, top angles 126.8698976° — cyclic confirmed.',
              ],
              answer: 'height 4; base angles 53.1301024°, top angles 126.8698976° — cyclic (sums 180°)',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Run Brahmagupta on the degenerate cyclic quadrilateral with sides 13, 14, 15 and d = 0, and confirm the result agrees with Heron’s formula for the 13-14-15 triangle.',
              solution: [
                'Sol. With $d = 0$ the fourth vertex has slid onto A: the quad IS the 13-14-15 triangle.',
                'Semiperimeter: $s = (13 + 14 + 15 + 0)/2 = 21$.',
                'Brahmagupta: $(s - a)(s - b)(s - c)(s - d) = 8 \\cdot 7 \\cdot 6 \\cdot 21 = 7056$, area $= \\sqrt{7056} = 84$.',
                'Heron on the triangle: $s = 21$ and $\\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = \\sqrt{7056} = 84$ — the same product, the same 84.',
                'Hence both formulas read 84 square units: Brahmagupta degenerates to Heron exactly as d → 0.',
              ],
              answer: 's = 21; both formulas give √7056 = 84 square units',
            },
            {
              q: 'Maximality by numbers: the sides 5, 6, 7, 8 are bent twice — once to the cyclic diagonal $e = 8.8960404$, once to $e = 8$. Compute both areas and the deficit, and state which bend wins.',
              solution: [
                'Sol. Cyclic bend: the two diagonal triangles have areas $\\tfrac{1}{2} \\cdot 8.8960404 \\cdot 3.2144797 = 14.2980708$ and $\\tfrac{1}{2} \\cdot 8.8960404 \\cdot 6.0003622 = 26.6897322$.',
                'Cyclic total: $14.2980708 + 26.6897322 = 40.9878031$ — Brahmagupta’s $\\sqrt{1680}$, as promised.',
                'Bent to $e = 8$: the triangles price by Heron at $\\sqrt{224.4375} = 14.9812389$ and $\\sqrt{633.9375} = 25.1783535$.',
                'Off-peak total: $40.1593538$ — a deficit of $40.9878031 - 40.1593538 = 0.8284493$ square units.',
                'Hence the cyclic bend wins by 0.8284493: the supplementary pair $\\angle B + \\angle D = 180^\\circ$ is the maximal-area arrangement.',
              ],
              answer: 'cyclic 40.9878031 vs off-peak 40.1593538 — the cyclic bend wins by 0.8284493',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove: a parallelogram is cyclic if and only if it is a rectangle. Then witness the failure on the 60°/120° rhombus with coordinates A(0, 0), B(2, 0), C(3, √3), D(1, √3): compute both opposite sums and locate D relative to the circle through A, B, C.',
              solution: [
                'Sol. Forward: in a parallelogram opposite angles are EQUAL, so the cyclic test reads $\\angle A + \\angle C = 2\\angle A$.',
                '$2\\angle A = 180^\\circ$ forces $\\angle A = 90^\\circ$, and one right angle in a parallelogram makes all four right angles: it is a rectangle.',
                'Converse: a rectangle reads 90° + 90° = 180° on both pairs, so it is cyclic.',
                'Rhombus witness: opposite sums read $\\angle A + \\angle C = 60^\\circ + 60^\\circ = 120^\\circ$ and $\\angle B + \\angle D = 120^\\circ + 120^\\circ = 240^\\circ$ — both fail 180°.',
                'The circle through A(0, 0), B(2, 0), C(3, √3): its centre is (1, √3) with radius 2 — precisely the vertex D. Distance from D to the centre: 0.',
                'Hence a parallelogram is cyclic iff rectangular, and the 60° rhombus fails maximally: D sits at the circle’s centre, a full radius 2 from membership.',
              ],
              answer: 'cyclic iff rectangle; the 60° rhombus fails with sums 120° and 240°, D at the circumcentre (distance 0, radius 2)',
            },
            {
              q: 'Prove the maximality theorem: among all quadrilaterals with given sides a, b, c, d, the cyclic one has the largest area. Then audit the identity on the 5-6-7-8 witness at both the cyclic and an off-peak bend.',
              solution: [
                'Sol. Split along a diagonal and write $u = ab$, $v = cd$: area $= \\tfrac{1}{2}(u\\sin B + v\\sin D)$, and the cosine rule on the shared diagonal gives the constant $K = u\\cos B - v\\cos D = \\tfrac{a^2 + b^2 - c^2 - d^2}{2}$ for every bend.',
                'The cos-swing identity: $(2 \\cdot \\text{area})^2 + K^2 = u^2 + v^2 - 2uv\\cos(B + D)$ — expand the squares and the cross terms fold into $\\cos(B + D)$.',
                'Cosine is at least $-1$, so the right side is at most $u^2 + v^2 + 2uv = (u + v)^2$, with equality exactly when $\\cos(B + D) = -1$, i.e. $\\angle B + \\angle D = 180^\\circ$ — the cyclic bend.',
                'Therefore $4 \\cdot \\text{area}^2 \\leq (u + v)^2 - K^2$ for every bend, with equality iff cyclic — and $(u + v + K)(u + v - K)$ factorises to $16(s - a)(s - b)(s - c)(s - d)$, handing back Brahmagupta.',
                'Witness audit, cyclic bend: $4 \\times 1680 + 676 = 7396 = 86^2$ (with $u = 30$, $v = 56$, $K = -26$) — equality, as the theorem demands.',
                'Off-peak audit (diagonal 8, $\\angle B + \\angle D = 156.9215^\\circ$): both sides of the identity read 7127.1 — strictly smaller, the deficit already priced at 0.8284493.',
              ],
              answer: 'equality iff ∠B + ∠D = 180°; witness: 4 × 1680 + 676 = 7396 = 86² cyclic, 7127.1 off-peak',
            },
          ],
        },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
