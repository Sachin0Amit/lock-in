import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — fuchsia family,     */
/* hue-shifted to the power-of-a-point seat of the circle chapter)     */
/* ------------------------------------------------------------------ */
const c75 = {
  ink: '#4a044e', // primary text — deep fuchsia ink
  mid: '#a21caf', // mid fuchsia — circles, axes
  teal: '#86198f', // captions, light strokes, secondary structure
  amber: '#d97706', // tangents, motion arrows, connectors
  orange: '#ea580c', // secants, ticks, highlights, key values
  red: '#dc2626', // centres / marked points / right angles
  green: '#16a34a', // structure strokes — bisectors, verdicts, the radical axis
  panel: '#fae8ff', // fuchsia tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#f5d0fe', // light separators (bar fills)
  faint: '#f0abfc', // faint dots, grids
  white: '#ffffff',
  paper: '#fdf4ff',
}
const f75 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo75 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo75Txt = (
  x: number, y: number, s: string,
  size = 13, color = c75.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f75}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo75Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c75.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo75Dot = (x: number, y: number, color = c75.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo75Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo75RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c75.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo75Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo75Circ = (cx: number, cy: number, r: number, color = c75.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo75Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURE F1 — the power fan: three secants, one product 36       */
/* ================================================================== */
const geo75Fan = (aria: string): string => {
  const parts: string[] = []
  const u = 34, ox = 175, oy = 235 // units: r = 4.5, d = 7.5 → r px 153, P (430, 235)
  const P: [number, number] = [430, 235]
  const phi1 = Math.acos(13 / 15) // the 4/9 secant direction
  const phi2 = (12 * Math.PI) / 180 // the third fan secant
  const at = (t: number, phi: number, sign: number): [number, number] =>
    [P[0] - t * u * Math.cos(phi), P[1] - sign * t * u * Math.sin(phi)]
  const A0: [number, number] = [328, 235], B0: [number, number] = [22, 235]
  const A1 = at(4, phi1, 1), B1 = at(9, phi1, 1)
  const A2 = at(3.2124, phi2, -1), B2 = at(11.2066, phi2, -1)
  const T: [number, number] = [ox + 2.7 * u, oy - 3.6 * u]
  parts.push(geo75Txt(320, 20, 'ONE POINT, THREE SECANTS, ONE PRODUCT: PA · PB = 36', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Circ(ox, oy, 153, c75.mid, 2.8))
  parts.push(geo75Line(P[0], P[1], B0[0], B0[1], c75.orange, 3))
  parts.push(geo75Line(P[0], P[1], B1[0], B1[1], c75.orange, 3))
  parts.push(geo75Line(P[0], P[1], B2[0], B2[1], c75.orange, 3))
  parts.push(geo75Line(P[0], P[1], T[0], T[1], c75.amber, 2.2, '7 5'))
  parts.push(geo75Dot(T[0], T[1], c75.amber, 4))
  parts.push(geo75Dot(ox, oy, c75.red, 4))
  parts.push(geo75Dot(P[0], P[1], c75.red, 5))
  for (const p of [A0, A1, A2]) parts.push(geo75Dot(p[0], p[1], c75.amber, 4))
  for (const p of [B0, B1, B2]) parts.push(geo75Dot(p[0], p[1], c75.ink, 4))
  parts.push(geo75Txt(ox - 12, oy + 17, 'O', 12.5, c75.red, 'middle'))
  parts.push(geo75Txt(440, 226, 'P (d = 7.5)', 12.5, c75.red, 'start'))
  parts.push(geo75Txt(256, 96, 'T', 12, c75.amber, 'end'))
  parts.push(geo75Txt(306, 124, 'PT = 6', 12, c75.amber, 'start'))
  parts.push(geo75Txt(379, 223, '3', 12, c75.teal, 'middle'))
  parts.push(geo75Txt(120, 223, '9', 12, c75.teal, 'middle'))
  parts.push(geo75Txt(210, 257, '3 · 12 = 36', 12, c75.teal, 'middle'))
  parts.push(geo75Txt(160, 68, '4 · 9 = 36', 12, c75.teal, 'middle'))
  parts.push(geo75Txt(105, 356, 'product 36', 12, c75.teal, 'middle'))
  parts.push(geo75Txt(320, 415, 'every secant pays the same product 36 = 7.5² − 4.5²: the power of P', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 430, aria, parts)
}

/* ================================================================== */
/* BODY FIGURE F2 — intersecting chords: pieces 3/4 crossing 2/6       */
/* ================================================================== */
const geo75Chords = (aria: string): string => {
  const parts: string[] = []
  const u = 28, X: [number, number] = [300, 225]
  const v: [number, number] = [Math.cos((115 * Math.PI) / 180), -Math.sin((115 * Math.PI) / 180)]
  const A: [number, number] = [X[0] - 3 * u, X[1]], B: [number, number] = [X[0] + 4 * u, X[1]]
  const C: [number, number] = [X[0] - 2 * u * v[0], X[1] - 2 * u * v[1]]
  const D: [number, number] = [X[0] + 6 * u * v[0], X[1] + 6 * u * v[1]]
  const Oc: [number, number] = [X[0] + 0.5 * u, X[1] - 2.4399 * u], r = 4.2665 * u
  parts.push(geo75Txt(320, 20, 'TWO CHORDS, ONE CROSSING, ONE PRODUCT: 3 · 4 = 2 · 6 = 12', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Circ(Oc[0], Oc[1], r, c75.mid, 2.8))
  parts.push(geo75Line(A[0], A[1], B[0], B[1], c75.orange, 3))
  parts.push(geo75Line(C[0], C[1], D[0], D[1], c75.orange, 3))
  parts.push(geo75Dot(Oc[0], Oc[1], c75.red, 3.5))
  parts.push(geo75Dot(X[0], X[1], c75.red, 5))
  for (const p of [A, B, C, D]) parts.push(geo75Dot(p[0], p[1], c75.ink, 4))
  parts.push(geo75Txt(258, 245, '3', 12.5, c75.teal, 'middle'))
  parts.push(geo75Txt(362, 211, '4', 12.5, c75.teal, 'middle'))
  parts.push(geo75Txt(330, 254, '2', 12.5, c75.teal, 'start'))
  parts.push(geo75Txt(243, 145, '6', 12.5, c75.teal, 'end'))
  parts.push(geo75Txt(320, 216, 'X', 12.5, c75.red, 'start'))
  parts.push(geo75Txt(326, 162, 'O', 12, c75.red, 'start'))
  parts.push(geo75Txt(450, 231, '3 · 4 = 12', 12.5, c75.teal, 'start'))
  parts.push(geo75Txt(120, 100, '2 · 6 = 12', 12.5, c75.teal, 'middle'))
  parts.push(geo75Txt(320, 415, 'the crossing multiplies equal: XA · XB = XC · XD — here 12 = 12', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 430, aria, parts)
}

/* ================================================================== */
/* BODY FIGURE F3 — the AA engine: vertical + same-segment angles      */
/* ================================================================== */
const geo75ChordProof = (aria: string): string => {
  const parts: string[] = []
  const u = 28, X: [number, number] = [300, 225]
  const v: [number, number] = [Math.cos((115 * Math.PI) / 180), -Math.sin((115 * Math.PI) / 180)]
  const A: [number, number] = [X[0] - 3 * u, X[1]], B: [number, number] = [X[0] + 4 * u, X[1]]
  const C: [number, number] = [X[0] - 2 * u * v[0], X[1] - 2 * u * v[1]]
  const D: [number, number] = [X[0] + 6 * u * v[0], X[1] + 6 * u * v[1]]
  const Oc: [number, number] = [X[0] + 0.5 * u, X[1] - 2.4399 * u], r = 4.2665 * u
  const angXC = Math.atan2(C[1] - X[1], C[0] - X[0])
  const angXD = Math.atan2(D[1] - X[1], D[0] - X[0])
  const angAC = Math.atan2(C[1] - A[1], C[0] - A[0])
  const angDB = Math.atan2(B[1] - D[1], B[0] - D[0])
  const deg65 = (65 * Math.PI) / 180
  parts.push(geo75Txt(320, 20, 'THE AA ENGINE BEHIND THE CHORD PRODUCT', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Circ(Oc[0], Oc[1], r, c75.mid, 2.8))
  parts.push(geo75Line(A[0], A[1], B[0], B[1], c75.orange, 3))
  parts.push(geo75Line(C[0], C[1], D[0], D[1], c75.orange, 3))
  parts.push(geo75Arc(X[0], X[1], 26, angXC, Math.PI, c75.amber, 2.2))
  parts.push(geo75Arc(X[0], X[1], 26, angXD, 2 * Math.PI, c75.amber, 2.2))
  parts.push(geo75Arc(A[0], A[1], 24, 0, angAC, c75.green, 2.2))
  parts.push(geo75Arc(D[0], D[1], 24, angDB, deg65, c75.green, 2.2))
  parts.push(geo75Dot(X[0], X[1], c75.red, 5))
  for (const p of [A, B, C, D]) parts.push(geo75Dot(p[0], p[1], c75.ink, 4))
  parts.push(geo75Txt(320, 216, 'X', 12.5, c75.red, 'start'))
  parts.push(geo75Txt(206, 210, 'A', 12.5, c75.ink, 'end'))
  parts.push(geo75Txt(396, 210, 'B', 12.5, c75.ink, 'start'))
  parts.push(geo75Txt(336, 288, 'C', 12.5, c75.ink, 'start'))
  parts.push(geo75Txt(214, 60, 'D', 12.5, c75.ink, 'end'))
  parts.push(geo75Txt(290, 300, 'vertical angles', 12, c75.amber, 'middle'))
  parts.push(geo75Txt(216, 258, 'same segment', 12, c75.green, 'middle'))
  parts.push(geo75Txt(150, 52, 'same segment', 12, c75.green, 'middle'))
  parts.push(geo75Txt(320, 415, 'ΔAXC ~ ΔDXB (AA), so XA/XD = XC/XB and XA · XB = XC · XD', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 430, aria, parts)
}

/* ==FIGS== */

/* ================================================================== */
/* BODY FIGURE F4 — the sign census: −16 inside, 0 on, +144 outside    */
/* ================================================================== */
const geo75SignCensus = (aria: string): string => {
  const parts: string[] = []
  const u = 26, oy = 190 // r = 130 px; O (170, 190); d = 3/5/13 → 78/130/338 px
  parts.push(geo75Txt(320, 20, 'THE SIGN CENSUS: d² − r² IN THE THREE ZONES', 13, c75.ink, 'middle', '700'))
  parts.push(`<circle cx="170" cy="${oy}" r="130" fill="${c75.panel}" fill-opacity="0.5"/>`)
  parts.push(geo75Circ(170, oy, 130, c75.mid, 2.8))
  parts.push(geo75Line(170, oy, 560, oy, c75.teal, 2))
  parts.push(geo75Line(508, oy, 220, 70, c75.amber, 2.2, '7 5'))
  parts.push(geo75Dot(170, oy, c75.red, 4.5))
  parts.push(geo75Dot(248, oy, c75.amber, 5))
  parts.push(geo75Dot(300, oy, c75.green, 5))
  parts.push(geo75Dot(508, oy, c75.red, 5))
  parts.push(geo75Dot(220, 70, c75.amber, 4))
  parts.push(geo75Txt(158, 208, 'O', 12.5, c75.red, 'middle'))
  parts.push(geo75Txt(248, 148, 'd = 3 → pow = −16', 12, c75.amber, 'middle'))
  parts.push(geo75Txt(300, 232, 'd = 5 → pow = 0', 12, c75.green, 'middle'))
  parts.push(geo75Txt(508, 148, 'd = 13 → pow = +144', 12, c75.red, 'middle'))
  parts.push(geo75Txt(208, 58, 'T', 12, c75.amber, 'middle'))
  parts.push(geo75Txt(400, 96, 'PT = √144 = 12', 12, c75.amber, 'middle'))
  parts.push(geo75Txt(320, 344, 'inside d < r → pow < 0 · on d = r → pow = 0 · outside d > r → pow > 0', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 360, aria, parts)
}

/* ================================================================== */
/* BODY FIGURE F5 — the bisected chord: two chords through X, −16      */
/* ================================================================== */
const geo75PerpChord = (aria: string): string => {
  const parts: string[] = []
  const u = 30, ox = 240, oy = 230 // r = 150; X at d = 3 → (330, 230); chord x = 330, y 110..350
  parts.push(geo75Txt(320, 20, 'THE BISECTED CHORD: TWO CHORDS THROUGH X, ONE POWER', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Circ(ox, oy, 150, c75.mid, 2.8))
  parts.push(geo75Line(90, oy, 390, oy, c75.orange, 3))
  parts.push(geo75Line(330, 110, 330, 350, c75.orange, 3))
  parts.push(geo75Line(ox, oy, 330, oy, c75.green, 3.5))
  parts.push(geo75RA(330, oy, -1, 0, 0, -1, 12, c75.red))
  parts.push(geo75Dot(ox, oy, c75.red, 4.5))
  parts.push(geo75Dot(330, oy, c75.red, 5))
  parts.push(geo75Dot(330, 110, c75.ink, 4))
  parts.push(geo75Dot(330, 350, c75.ink, 4))
  parts.push(geo75Dot(390, oy, c75.ink, 3.5))
  parts.push(geo75Dot(90, oy, c75.ink, 3.5))
  parts.push(geo75Txt(224, 250, 'O', 12.5, c75.red, 'end'))
  parts.push(geo75Txt(342, 250, 'X', 12.5, c75.red, 'start'))
  parts.push(geo75Txt(316, 124, '4', 12.5, c75.teal, 'end'))
  parts.push(geo75Txt(316, 342, '4', 12.5, c75.teal, 'end'))
  parts.push(geo75Txt(316, 196, '(−4) · (+4) = −16', 12, c75.amber, 'end'))
  parts.push(geo75Txt(285, 216, 'OX = 3', 12, c75.green, 'middle'))
  parts.push(geo75Txt(400, 236, '(−8) · (+2) = −16', 12, c75.amber, 'start'))
  parts.push(geo75Txt(320, 420, 'both chords pay −16 = d² − r² = 9 − 25: the signed bookkeeping verified twice', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 440, aria, parts)
}

/* ================================================================== */
/* BODY FIGURE F6 — tangent-secant: PT² = PA · PB, thick tangent       */
/* ================================================================== */
const geo75TanSec = (aria: string): string => {
  const parts: string[] = []
  const u = 34, ox = 175, oy = 240 // r = 153; P (430, 240); T (266.8, 117.6); secant 4/9
  const P: [number, number] = [430, 240]
  const T: [number, number] = [ox + 2.7 * u, oy - 3.6 * u]
  const phi = Math.acos(13 / 15)
  const A: [number, number] = [P[0] - 4 * u * Math.cos(phi), P[1] - 4 * u * Math.sin(phi)]
  const B: [number, number] = [P[0] - 9 * u * Math.cos(phi), P[1] - 9 * u * Math.sin(phi)]
  parts.push(geo75Txt(320, 20, 'THE TANGENT-SECANT THEOREM: PT² = PA · PB', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Circ(ox, oy, 153, c75.mid, 2.8))
  parts.push(geo75Line(P[0], P[1], B[0], B[1], c75.orange, 3))
  parts.push(geo75Line(P[0], P[1], T[0], T[1], c75.amber, 4.5))
  parts.push(geo75Line(ox, oy, T[0], T[1], c75.teal, 2))
  const ux = (ox - T[0]) / 153, uy = (oy - T[1]) / 153
  const vx = (P[0] - T[0]) / 204, vy = (P[1] - T[1]) / 204
  parts.push(geo75RA(T[0], T[1], ux, uy, vx, vy, 13, c75.red))
  parts.push(geo75Dot(ox, oy, c75.red, 4.5))
  parts.push(geo75Dot(T[0], T[1], c75.amber, 5))
  parts.push(geo75Dot(P[0], P[1], c75.red, 5))
  parts.push(geo75Dot(A[0], A[1], c75.amber, 4))
  parts.push(geo75Dot(B[0], B[1], c75.ink, 4))
  parts.push(geo75Txt(163, 258, 'O', 12.5, c75.red, 'middle'))
  parts.push(geo75Txt(250, 104, 'T', 12, c75.amber, 'end'))
  parts.push(geo75Txt(440, 232, 'P', 12.5, c75.red, 'start'))
  parts.push(geo75Txt(306, 124, 'PT = 6', 12.5, c75.amber, 'start'))
  parts.push(geo75Txt(362, 236, 'PA = 4', 12, c75.teal, 'middle'))
  parts.push(geo75Txt(196, 124, 'PB = 9', 12, c75.teal, 'end'))
  parts.push(geo75Txt(320, 415, 'PT² = 36 and PA · PB = 4 · 9 = 36 — the tangent pays the secant product', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 430, aria, parts)
}

/* ================================================================== */
/* BODY FIGURE F7 — the limiting secant: B slides into A               */
/* ================================================================== */
const geo75Limit = (aria: string): string => {
  const parts: string[] = []
  const u = 30, ox = 150, oy = 250 // r = 135; P (375, 250); T (231, 142)
  const P: [number, number] = [375, 250]
  const T: [number, number] = [ox + 2.7 * u, oy - 3.6 * u]
  const dir = (deg: number): [number, number] => {
    const a = (deg * Math.PI) / 180
    return [-Math.cos(a), -Math.sin(a)]
  }
  const pt = (t: number, d: [number, number]): [number, number] => [P[0] + t * u * d[0], P[1] + t * u * d[1]]
  const d0 = dir(0), d20 = dir(20), d32 = dir(32), dT = dir(36.8698976)
  const B0 = pt(12, d0), A0 = pt(3, d0)
  const B20 = pt(10.745, d20), A20 = pt(3.3504, d20)
  const B32 = pt(8.4708, d32), A32 = pt(4.25, d32)
  const arc0 = Math.PI, arc1 = Math.atan2(T[1] - P[1], T[0] - P[0])
  parts.push(geo75Txt(320, 20, 'THE LIMITING SECANT: B SLIDES INTO A', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Circ(ox, oy, 135, c75.mid, 2.8))
  parts.push(geo75Line(P[0], P[1], B0[0], B0[1], c75.orange, 2.4))
  parts.push(geo75Line(P[0], P[1], B20[0], B20[1], c75.orange, 2.4))
  parts.push(geo75Line(P[0], P[1], B32[0], B32[1], c75.orange, 2.4))
  parts.push(geo75Line(P[0], P[1], T[0], T[1], c75.amber, 4.5))
  parts.push(geo75Arc(P[0], P[1], 60, arc0, arc1, c75.amber, 2))
  parts.push(geo75Dot(ox, oy, c75.red, 4))
  parts.push(geo75Dot(P[0], P[1], c75.red, 5))
  parts.push(geo75Dot(T[0], T[1], c75.amber, 5))
  for (const p of [A0, A20, A32]) parts.push(geo75Dot(p[0], p[1], c75.amber, 3.5))
  for (const p of [B0, B20, B32]) parts.push(geo75Dot(p[0], p[1], c75.ink, 3))
  parts.push(geo75Txt(219, 128, 'T', 12, c75.amber, 'end'))
  parts.push(geo75Txt(387, 244, 'P', 12.5, c75.red, 'start'))
  parts.push(geo75Txt(395, 330, 'secants at 0°, 20°, 32°', 12, c75.teal, 'middle'))
  parts.push(geo75Txt(500, 150, 'the near piece climbs', 12, c75.ink, 'middle'))
  parts.push(geo75Txt(500, 170, '3 → 3.35 → 4.25', 12, c75.amber, 'middle'))
  parts.push(geo75Txt(500, 190, 'and merges at PT = 6', 12, c75.ink, 'middle'))
  parts.push(geo75Txt(500, 215, 'the far piece falls', 12, c75.ink, 'middle'))
  parts.push(geo75Txt(500, 235, '12 → 10.75 → 8.47 → 6', 12, c75.amber, 'middle'))
  parts.push(geo75Txt(320, 415, 'the secant turns into the tangent: B slides into A, PA · PB closes on PT²', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 430, aria, parts)
}

/* ================================================================== */
/* BODY FIGURE F8 — the geometric mean: the tangent as mean secant     */
/* ================================================================== */
const geo75Mean = (aria: string): string => {
  const parts: string[] = []
  const k = 30 // 30 px per unit
  parts.push(geo75Txt(320, 20, 'THE TANGENT IS THE GEOMETRIC-MEAN SECANT: √(4 · 9) = √36 = 6', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Txt(560, 60, 'PA · PB = 36', 12, c75.teal, 'end'))
  parts.push(geo75Line(170, 95, 560, 95, c75.orange, 3))
  parts.push(geo75Dot(560, 95, c75.red, 5))
  parts.push(geo75Dot(440, 95, c75.amber, 4.5))
  parts.push(geo75Dot(170, 95, c75.ink, 4))
  parts.push(geo75Txt(500, 82, 'A (near 4)', 11.5, c75.amber, 'middle'))
  parts.push(geo75Txt(280, 82, 'B (far 9)', 11.5, c75.ink, 'middle'))
  parts.push(geo75Line(170, 115, 560, 115, c75.faint, 1.2))
  parts.push(geo75Line(440, 109, 440, 121, c75.faint, 1.2))
  parts.push(geo75Line(170, 109, 170, 121, c75.faint, 1.2))
  parts.push(geo75Txt(305, 135, 'PB = 9', 12, c75.teal, 'middle'))
  parts.push(geo75Line(440, 133, 560, 133, c75.faint, 1.2))
  parts.push(geo75Line(560, 127, 560, 139, c75.faint, 1.2))
  parts.push(geo75Txt(500, 155, 'PA = 4', 12, c75.teal, 'middle'))
  parts.push(geo75Line(380, 215, 560, 215, c75.amber, 4.5))
  parts.push(geo75Dot(560, 215, c75.red, 5))
  parts.push(geo75Dot(380, 215, c75.amber, 5))
  parts.push(geo75Line(380, 235, 560, 235, c75.faint, 1.2))
  parts.push(geo75Line(380, 229, 380, 241, c75.faint, 1.2))
  parts.push(geo75Txt(470, 258, 'PT = 6 = √(4 · 9)', 12.5, c75.amber, 'middle'))
  parts.push(geo75Txt(100, 160, 'same scale: 30 px per unit', 11.5, c75.teal, 'start'))
  parts.push(geo75Txt(320, 288, 'one tangent, two secants, one mean: the tangent length sits between the pieces', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 300, aria, parts)
}

/* ================================================================== */
/* BODY FIGURE F9 — the radical axis doorstep: the equal-power line    */
/* ================================================================== */
const geo75Radical = (aria: string): string => {
  const parts: string[] = []
  const u = 25, oy = 190 // O1 (180,190) r 112.5; O2 (430,190) r 75; axis x = 319.06
  parts.push(geo75Txt(320, 20, 'THE RADICAL AXIS DOORSTEP: TWO CIRCLES, ONE EQUAL-POWER LINE', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Circ(180, oy, 112.5, c75.mid, 2.8))
  parts.push(geo75Circ(430, oy, 75, c75.mid, 2.8))
  parts.push(geo75Line(180, oy, 430, oy, c75.teal, 2))
  parts.push(geo75Line(319.06, 50, 319.06, 330, c75.green, 2.4, '8 6'))
  parts.push(geo75Dot(180, oy, c75.red, 4.5))
  parts.push(geo75Dot(430, oy, c75.red, 4.5))
  parts.push(geo75Dot(319.06, 250, c75.green, 4.5))
  parts.push(geo75Line(319.06, 250, 180, oy, c75.faint, 1.2, '4 4'))
  parts.push(geo75Line(319.06, 250, 430, oy, c75.faint, 1.2, '4 4'))
  parts.push(geo75Txt(168, 206, 'O1', 12, c75.red, 'end'))
  parts.push(geo75Txt(442, 206, 'O2', 12, c75.red, 'start'))
  parts.push(geo75Txt(180, 130, 'r1 = 4.5', 11.5, c75.teal, 'middle'))
  parts.push(geo75Txt(430, 148, 'r2 = 3', 11.5, c75.teal, 'middle'))
  parts.push(geo75Txt(323, 214, 'd = 10', 11.5, c75.teal, 'middle'))
  parts.push(geo75Txt(319, 42, 'the equal-power line (radical axis)', 12, c75.green, 'middle', '700'))
  parts.push(geo75Txt(340, 300, 'same power on both circles', 12, c75.green, 'middle'))
  parts.push(geo75Txt(320, 342, 'a whole line of equal power — the doorstep, deferred to the Coordinate re-read', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 360, aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURE S1 — find the distance: power −16, r = 5 → d = 3    */
/* ================================================================== */
const geo75SolDistance = (aria: string): string => {
  const parts: string[] = []
  const u = 30, ox = 250, oy = 210 // r = 150; X (340, 210); chord x = 340, y 90..330
  parts.push(geo75Txt(320, 20, 'THE FIND-THE-DISTANCE DRILL: POWER −16, RADIUS 5 → d = 3', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Circ(ox, oy, 150, c75.mid, 2.8))
  parts.push(geo75Poly([[ox, oy], [340, oy], [340, 90]], c75.panel2, 0.45, c75.amber, 2.2))
  parts.push(geo75Line(340, 90, 340, 330, c75.orange, 3))
  parts.push(geo75RA(340, oy, -1, 0, 0, -1, 12, c75.red))
  parts.push(geo75Dot(ox, oy, c75.red, 4.5))
  parts.push(geo75Dot(340, oy, c75.red, 5))
  parts.push(geo75Dot(340, 90, c75.ink, 4))
  parts.push(geo75Dot(340, 330, c75.ink, 4))
  parts.push(geo75Txt(280, 142, 'r = 5', 12, c75.teal, 'end'))
  parts.push(geo75Txt(352, 152, '4', 12.5, c75.teal, 'start'))
  parts.push(geo75Txt(352, 282, '4', 12.5, c75.teal, 'start'))
  parts.push(geo75Txt(295, 232, 'd = 3', 12, c75.green, 'middle'))
  parts.push(geo75Txt(410, 250, 'pow = −16', 12, c75.amber, 'start'))
  parts.push(geo75Txt(320, 380, 'pow = d² − r² → −16 = d² − 25 → d² = 9 → d = 3', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 400, aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURE S2 — tangent from power: d = 13, r = 5 → PT = 12    */
/* ================================================================== */
const geo75SolTangent = (aria: string): string => {
  const parts: string[] = []
  const u = 24, ox = 200, oy = 220 // r = 120; P (512, 220); T (246.15, 109.23)
  const P: [number, number] = [512, 220]
  const T: [number, number] = [ox + (25 / 13) * u, oy - (60 / 13) * u]
  parts.push(geo75Txt(320, 20, 'THE TANGENT-FROM-POWER DRILL: d = 13, r = 5 → PT = 12', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Circ(ox, oy, 120, c75.mid, 2.8))
  parts.push(geo75Poly([[ox, oy], P, T], c75.panel2, 0.45, c75.amber, 2.2))
  parts.push(geo75Line(P[0], P[1], T[0], T[1], c75.amber, 4.5))
  parts.push(geo75Line(ox, oy, T[0], T[1], c75.teal, 2))
  const ux = (ox - T[0]) / 120, uy = (oy - T[1]) / 120
  const vx = (P[0] - T[0]) / 288, vy = (P[1] - T[1]) / 288
  parts.push(geo75RA(T[0], T[1], ux, uy, vx, vy, 12, c75.red))
  parts.push(geo75Dot(ox, oy, c75.red, 4.5))
  parts.push(geo75Dot(T[0], T[1], c75.amber, 5))
  parts.push(geo75Dot(P[0], P[1], c75.red, 5))
  parts.push(geo75Txt(186, 238, 'O', 12.5, c75.red, 'end'))
  parts.push(geo75Txt(524, 226, 'P', 12.5, c75.red, 'start'))
  parts.push(geo75Txt(232, 96, 'T', 12, c75.amber, 'middle'))
  parts.push(geo75Txt(208, 158, 'r = 5', 12, c75.teal, 'end'))
  parts.push(geo75Txt(366, 196, 'PT = 12', 12.5, c75.amber, 'middle'))
  parts.push(geo75Txt(356, 238, 'd = 13', 12, c75.green, 'middle'))
  parts.push(geo75Txt(320, 380, 'pow = 13² − 5² = 169 − 25 = 144 → PT = √144 = 12', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 400, aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURE S3 — the 36-machine: secants 4/9 and 2/18, PT = 6   */
/* ================================================================== */
const geo75SolSecant = (aria: string): string => {
  const parts: string[] = []
  const u = 20, ox = 185, oy = 235 // r = 160; P (385, 235); T (313, 139)
  const P: [number, number] = [385, 235]
  const T: [number, number] = [ox + 6.4 * u, oy - 4.8 * u]
  const phi = Math.acos(0.65)
  const A2: [number, number] = [P[0] - 4 * u * Math.cos(phi), P[1] - 4 * u * Math.sin(phi)]
  const B2: [number, number] = [P[0] - 9 * u * Math.cos(phi), P[1] - 9 * u * Math.sin(phi)]
  parts.push(geo75Txt(320, 20, 'THE 36-MACHINE DRILL: TWO SECANTS AND THE TANGENT', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Circ(ox, oy, 160, c75.mid, 2.8))
  parts.push(geo75Line(P[0], P[1], 25, oy, c75.orange, 3))
  parts.push(geo75Line(P[0], P[1], B2[0], B2[1], c75.orange, 3))
  parts.push(geo75Line(P[0], P[1], T[0], T[1], c75.amber, 2.6, '7 5'))
  parts.push(geo75Dot(ox, oy, c75.red, 4))
  parts.push(geo75Dot(P[0], P[1], c75.red, 5))
  parts.push(geo75Dot(T[0], T[1], c75.amber, 4))
  parts.push(geo75Dot(345, oy, c75.amber, 4))
  parts.push(geo75Dot(25, oy, c75.ink, 3.5))
  parts.push(geo75Dot(A2[0], A2[1], c75.amber, 4))
  parts.push(geo75Dot(B2[0], B2[1], c75.ink, 3.5))
  parts.push(geo75Txt(365, 224, '2', 12.5, c75.teal, 'middle'))
  parts.push(geo75Txt(150, 224, '18', 12.5, c75.teal, 'middle'))
  parts.push(geo75Txt(370, 198, '4', 12.5, c75.teal, 'start'))
  parts.push(geo75Txt(276, 128, '9', 12.5, c75.teal, 'end'))
  parts.push(geo75Txt(296, 122, 'T', 12, c75.amber, 'end'))
  parts.push(geo75Txt(366, 196, 'PT = 6', 12, c75.amber, 'start'))
  parts.push(geo75Txt(172, 253, 'O', 12, c75.red, 'end'))
  parts.push(geo75Txt(110, 130, 'r = 8', 11.5, c75.teal, 'middle'))
  parts.push(geo75Txt(330, 252, 'd = 10', 11.5, c75.teal, 'middle'))
  parts.push(geo75Txt(320, 418, '4 · 9 = 36 and far 18 → near = 36/18 = 2; the tangent √36 = 6 checks both', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 430, aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURE S4 — bookkeeping drill: ⊥ chord 12/12, diameter 8/18 */
/* ================================================================== */
const geo75SolChord13 = (aria: string): string => {
  const parts: string[] = []
  const u = 14, ox = 240, oy = 220 // r = 182; X (310, 220); chord x = 310, y 52..388
  parts.push(geo75Txt(320, 20, 'THE BOOKKEEPING DRILL: THE ⊥ CHORD AND THE DIAMETER AGREE', 13, c75.ink, 'middle', '700'))
  parts.push(geo75Circ(ox, oy, 182, c75.mid, 2.8))
  parts.push(geo75Line(58, oy, 422, oy, c75.orange, 3))
  parts.push(geo75Line(310, 52, 310, 388, c75.orange, 3))
  parts.push(geo75Line(ox, oy, 310, oy, c75.green, 3.5))
  parts.push(geo75RA(310, oy, -1, 0, 0, -1, 11, c75.red))
  parts.push(geo75Dot(ox, oy, c75.red, 4))
  parts.push(geo75Dot(310, oy, c75.red, 5))
  parts.push(geo75Dot(310, 52, c75.ink, 3.5))
  parts.push(geo75Dot(310, 388, c75.ink, 3.5))
  parts.push(geo75Txt(324, 130, '12', 12.5, c75.teal, 'start'))
  parts.push(geo75Txt(324, 316, '12', 12.5, c75.teal, 'start'))
  parts.push(geo75Txt(366, 238, '8', 12.5, c75.teal, 'middle'))
  parts.push(geo75Txt(184, 238, '18', 12.5, c75.teal, 'middle'))
  parts.push(geo75Txt(300, 96, '(−12) · (+12) = −144', 12, c75.amber, 'end'))
  parts.push(geo75Txt(170, 262, '(−18) · (+8) = −144', 12, c75.amber, 'middle'))
  parts.push(geo75Txt(275, 208, 'OX = 5', 12, c75.green, 'middle'))
  parts.push(geo75Txt(140, 120, 'r = 13', 11.5, c75.teal, 'middle'))
  parts.push(geo75Txt(320, 418, 'OX = 5, r = 13 → half-chord 12 and diameter pieces 8, 18 — one power −144', 12.5, c75.teal, 'middle'))
  return geo75Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* lesson object                                                       */
/* ------------------------------------------------------------------ */
export const lessonGeo705: Lesson = {
  id: 'geo-power-of-a-point',
  number: '7.5',
  title: 'Power of a Point',
  concepts: ['power of a point', 'secant', 'chord', 'intersecting-chords theorem', 'signed power', 'tangent-secant theorem', 'geometric mean'],
  objectives: [
    'Compute the power of a point as the constant secant product and run the intersecting-chords machine XA · XB = XC · XD in both directions',
    'Prove the chord, tangent-secant and secant-secant products by the AA machinery (vertical angles, the 7.2 same-segment law, 7.3’s alternate segment)',
    'Read the signed power d² − r² in its three zones — −16 inside, 0 on, +144 outside at radius 5 — and verify it on the bisected chord',
    'Recover distances and tangents from a power: d = √(r² + pow), PT = √(d² − r²), and the geometric-mean read PT = √(PA · PB)',
    'State the power criterion for concyclicity and the radical-axis doorstep (honestly deferred to the Coordinate Geometry re-read)',
  ],
  prerequisites: ['geo-tangents-and-the-alternate-segment-theorem', 'geo-pythagoras-proved-the-theorem-earned'],
  sources: ['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the constant product                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The constant product: meeting the power of a point' },
    {
      kind: 'para',
      text: 'Fix a point P and a circle. Draw a line through P that cuts the circle twice, and multiply the two distances from P to the cutting points. Now draw a DIFFERENT line through P and multiply again. The remarkable fact this lesson proves — and then exploits for six sections — is that the two products agree, and not just for those two lines: EVERY line through P that meets the circle twice pays exactly the same product. That unchanging number is called the power of the point P. The name is apt: it is a single number that summarises the whole relationship between P and the circle, the way an exchange rate summarises a market — whatever line you bring, you pay the same. One measurement, made once, governs every secant through P forever.',
    },
    {
      kind: 'para',
      text: 'Vocabulary first, because the machines need it. A SECANT is a line that meets the circle at two points — 7.3 studied the tangent, which touches at one; the secant is its two-point cousin, and every secant through an outside point P comes with a NEAR piece (from P to the first contact) and a FAR piece (from P to the second). For a point P outside the circle, the power is the product near × far along any secant. For a point inside, every line through P is a pair of CHORDS crossing at P, and the power will be the product of the two pieces on one chord — with a sign convention, arriving in Section 3, that makes the inside story negative and thereby honest. The two configurations are one theorem wearing two costumes, and the sign is what stitches them together.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The power of a point',
      text: 'Given a circle of centre O and radius r and a point P, draw ANY line through P meeting the circle at two points A and B. The product PA · PB (with signed distances once Section 3’s convention is in force) is the same for every such line. That constant is the power of P. In Section 3 it collapses into one formula: pow(P) = d² − r², where d = OP. Until then, watch it as a measured fact: the fan of Figure F1 pays 36 on every branch.',
    },
    {
      kind: 'para',
      text: 'See the constancy before proving it. Figure F1 fixes a circle of radius r = 4.5 and an outside point P at distance d = 7.5 from the centre, and fans three secants through P. The centre-secant cuts the circle at distances 3 and 12: the product is $3 \\cdot 12 = 36$. A second secant, tilted up, cuts at 4 and 9: the product is $4 \\cdot 9 = 36$. A third, tilted down, cuts at distances the engine measures as 3.2124 and 11.2066 — and their product is 36 again, to the last decimal the drawing supports. The dashed tangent direction is drawn too, because it is the fan’s boundary and Section 5’s star: there the two cutting points merge, and the product becomes $PT^2$, the square of one tangent length. Every branch of the fan pays 36 — and 36 is not arbitrary: it is $7.5^2 - 4.5^2$, the quantity Section 3 names.',
    },
    {
      kind: 'para',
      text: 'The idea has a long pedigree — the products behind it were known to the Greek geometers as “the rectangle of the segments”, and the theorem of this section appears in Euclid’s third book as the meeting of two chords — but the modern packaging is what earns the name POWER. A power is a single number that a point carries toward a circle, the way a potential carries energy: specify the point, specify the circle, and the number is fixed, before any line is drawn. Old geometry stated the chord theorem and the tangent theorem separately and left them standing side by side; the power point of view dares to ask what they have in common, and the answer — one formula, $d^2 - r^2$, wearing signs — is the spine of this lesson. The exercises will make you use all three costumes interchangeably, which is the practical test that the unification took.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the secant fan. Three secants from the outside point P cut the circle (r = 4.5, OP = 7.5) in piece pairs 3/12, 4/9 and 3.2124/11.2066; every product is 36, and the dashed tangent direction P–T carries PT = 6 with PT² = 36. One point, one circle, one number.',
      svg: geo75Fan('The secant fan: a circle of radius 4.5 with outside point P at distance 7.5; three secants from P cut piece pairs 3 and 12, 4 and 9, and 3.2124 and 11.2066, each pair multiplying to the same product 36; a dashed tangent direction touches at T with tangent length 6.'),
    },
    {
      kind: 'para',
      text: 'Here is the route. Section 2 proves the product law where the geometry is friendliest — two chords crossing INSIDE the circle — using only vertical angles and the same-segment law of 7.2, a two-step AA argument. Section 3 introduces the signed power pow(P) = d² − r² and censuses its three zones: negative inside, zero on the circle, positive outside, on the pinned witnesses −16, 0 and +144 at radius 5. Section 4 verifies the formula twice on one figure, the chord perpendicular to OX. Section 5 moves P outside and earns the tangent-secant theorem PT² = PA · PB twice over — once by a limiting argument, once by 7.3’s alternate segment. Section 6 runs the two-secant machine both directions and reads the tangent as a geometric mean. Section 7 opens the registers: the radical-axis doorstep, the two exam drill classes, and the power criterion for concyclicity. Every number in that plan was recomputed by this lesson’s verification engine before the prose you are reading was allowed to stand.',
    },

    /* -------------------------------------------------------------- */
    /* 2. intersecting chords                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Intersecting chords: the product machine inside the circle' },
    {
      kind: 'para',
      text: 'Put P inside the circle and rename it X, the crossing point. Any line through X now meets the circle at two points on OPPOSITE sides, so the natural objects are the four chord pieces: two on each chord through X. The claim of this section: for two chords AB and CD crossing at X, the products of the alternate pieces agree — $XA \\cdot XB = XC \\cdot XD$. No coordinates, no arc lengths: just the similarity machinery Chapter 3 and Lesson 7.2 already built. The witness the whole lesson carries: pieces 3 and 4 on one chord, pieces 2 and 6 on the other — products 12 and 12. Figure F2 draws the seat true to scale; the four endpoints are exactly concyclic, which the engine checked by building the circle through three of them and finding the fourth already on it at the same radius.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — intersecting chords. Chords AB (pieces 3 and 4) and CD (pieces 2 and 6) cross at X inside the circle; the products agree: XA · XB = 3 · 4 = 12 and XC · XD = 2 · 6 = 12. The four endpoints are concyclic — the circle through A, B, C carries D at the same radius.',
      svg: geo75Chords('Intersecting chords figure: two chords crossing at point X inside a circle, one chord cut into pieces 3 and 4, the other into pieces 2 and 6, both products equal to 12, centre O marked, all four endpoints on the circle.'),
    },
    {
      kind: 'para',
      text: 'Why must the products agree? Because the two triangles the crossing creates are similar, and the similarity is visible in two moves. Move one: the angles at X — ∠AXC and ∠DXB — are VERTICAL angles, formed by the same two crossing lines, so they are equal; that is the vertical-angle law, no circle needed. Move two: the angle ∠XAC (at A, between the chords) and ∠XDB (at D) are both inscribed angles standing on the same chord CB from the same segment — A and D sit on the same side of the line CB — so by the same-segment law of 7.2 they are equal. Two pairs of equal angles: AA similarity, ΔAXC ~ ΔDXB. Figure F3 ticks both pairs on the drawing.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the AA engine. The amber arcs tick the vertical pair ∠AXC = ∠DXB at the crossing; the green arcs tick the same-segment pair ∠XAC = ∠XDB standing on chord CB. Two angle pairs close the similarity ΔAXC ~ ΔDXB, whose side ratios reassemble into XA · XB = XC · XD.',
      svg: geo75ChordProof('The intersecting chords proof figure: amber arcs mark the equal vertical angles at the crossing X, green arcs mark the equal same-segment angles at A and D standing on chord CB, labelling the AA similarity of the two triangles formed by the crossing chords.'),
    },
    {
      kind: 'derivation',
      title: 'The intersecting-chords theorem: XA · XB = XC · XD by AA',
      statement: 'Claim: if two chords AB and CD of a circle cross at X, then $XA \\cdot XB = XC \\cdot XD$ — the four pieces form two equal products. The witness seat: pieces 3 and 4 crossing pieces 2 and 6, both products 12.',
      steps: [
        {
          label: 'Vertical angles',
          formula: '\\angle AXC = \\angle DXB',
          explanation: 'The rays XA, XB are opposite (one chord), and XC, XD are opposite (the other); the angles between the two pairs are vertical, hence equal. This costs nothing — it is true for any two crossing lines, circle or not.',
        },
        {
          label: 'Same segment (7.2)',
          formula: '\\angle XAC = \\angle XDB',
          explanation: 'Both angles are inscribed angles standing on the same chord CB, with vertices A and D in the same segment (the same side of line CB). Lesson 7.2’s same-segment law makes them equal — the circle fact doing the work.',
        },
        {
          label: 'AA similarity',
          formula: '\\triangle AXC \\sim \\triangle DXB \\implies \\frac{XA}{XD} = \\frac{XC}{XB}',
          explanation: 'Two angle pairs close ΔAXC ~ ΔDXB (A ↔ D, X ↔ X, C ↔ B). Matching sides give XA/XD = XC/XB — on the witness seat, 3/6 = 2/4 = 0.5, the ratio the engine measured on the constructed figure.',
        },
        {
          label: 'Cross-multiply',
          formula: 'XA \\cdot XB = XC \\cdot XD',
          explanation: 'Cross-multiplying the ratio earns the theorem: 3 · 4 = 12 = 2 · 6. The product is the same for the two chords — and since the two chords were arbitrary, it is the same for EVERY chord through X: that constant is the power of X (signed, in Section 3).',
        },
      ],
      result: 'Chords through a common inside point X satisfy $XA \\cdot XB = XC \\cdot XD$ — proved by vertical angles plus the same-segment law, witnessed by 3 · 4 = 2 · 6 = 12, and reversible: any missing piece comes from the other three.',
    },
    {
      kind: 'para',
      text: 'The machine runs backwards, and the backward run is where exercises live. Given three of the four pieces, the fourth is forced: $XC = \\frac{XA \\cdot XB}{XD}$. On new numbers: if one chord is cut into 3 and 8 and the other has a piece 4 on one side, its far piece must be $\\frac{3 \\cdot 8}{4} = 6$ — the product 24 cannot be escaped. Two readings of the same fact are worth fixing now. Read as algebra: the four pieces form two equal products. Read as bookkeeping: every chord through X pays the same toll, 24, so a chord whose near piece is small must be repaid with a far piece that is large. That bookkeeping read is what survives the passage to signed distances — and signs are exactly where the story goes next, because inside the circle the honest product is NEGATIVE.',
    },
    {
      kind: 'para',
      text: 'A forward pointer, cashed in Section 7: the product law has a CONVERSE with the same machinery. If two lines through a point X meet four points A, B and C, D with $XA \\cdot XB = XC \\cdot XD$, then the four points lie on one circle — for the circle through A, B and C charges X some fixed toll on every line, and the line through C and D is already paying exactly that toll, so D has no choice but to sit on the circle. Lesson 7.4 proved the cyclic-quadrilateral criterion by angles; the power reading proves it by bookkeeping, and the engine has verified both directions on the pinned seat: the 3-4-2-6 witness is concyclic, and a nudged-off-line D breaks the product and falls off the circle in the same stroke. Keep the pairing in mind — every product equality in this lesson is secretly a statement about circles through four points.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the signed power                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The signed power: d² − r² and the three zones' },
    {
      kind: 'para',
      text: 'Inside the circle, the unsigned product of Section 2 depends on nothing — but it cannot yet see WHERE along each chord the pieces sit, and it cannot talk to the outside story, where products are large and positive. The fix is one convention: measure pieces as SIGNED distances along the line. Pick a direction on the line; distances measured with it are positive, against it negative. For a chord through X, the two pieces then carry opposite signs — one negative, one positive — so their product is negative, exactly as an inside point deserves. The diameter through X and the centre O is the cleanest line to compute on. If X sits at distance d from O inside a circle of radius r, the two cuts of the diameter are at signed distances $-(r - d)$ (back through the centre to the far side) and $+(r + d)$ (out past X), so the product is $-(r - d)(r + d) = d^2 - r^2$.',
    },
    {
      kind: 'para',
      text: 'That last expression deserves its own name and its own census. Define the signed power of P by $\\mathrm{pow}(P) = d^2 - r^2$, where $d = OP$. The sign does the sorting, and at radius 5 the three pinned witnesses tell the whole story. Inside, at $d = 3$: $9 - 25 = -16$, negative, as the signed chord product promised. On the circle, at $d = 5$: $25 - 25 = 0$ — a point of the circle pays nothing, which is right: any line through it has a zero-length piece at the circle itself. Outside, at $d = 13$: $169 - 25 = +144$, positive, and $\\sqrt{144} = 12$ is exactly the tangent length 7.3 computed on this same seat — the first hint that the tangent length engine and the power are the same number. Figure F4 walks one radius and reads the census off the three marked points.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the sign census. One circle of radius 5, three marked points on one ray: inside at d = 3 the power reads −16, on the circle at d = 5 it reads 0, outside at d = 13 it reads +144 — and the dashed tangent from the outside point carries PT = √144 = 12.',
      svg: geo75SignCensus('The sign census figure: one circle of radius 5 with three marked points along a ray — an inside point at distance 3 with power minus 16, a point on the circle at distance 5 with power 0, and an outside point at distance 13 with power plus 144, plus a dashed tangent of length 12.'),
    },
    {
      kind: 'table',
      caption: 'The sign census — pow(P) = d² − r² at radius 5, engine-verified on all three witnesses',
      head: ['Where P sits', 'Distance read', 'pow(P) = d² − r²', 'Witness at r = 5'],
      rows: [
        ['inside the circle', 'd < r', 'negative', 'd = 3 → −16'],
        ['on the circle', 'd = r', 'zero', 'd = 5 → 0'],
        ['outside the circle', 'd > r', 'positive', 'd = 13 → +144, tangent √144 = 12'],
      ],
    },
    {
      kind: 'para',
      text: 'The census is a diagnostic instrument, not a decoration. Given any power value and a radius, the sign alone tells you which side of the circle the point lives on, and the magnitude tells you how far — the whole find-the-distance drill class of Section 7 falls out of $d^2 = r^2 + \\mathrm{pow}(P)$, one Pythagoras rearrangement. The factorised form $(d - r)(d + r)$ is worth a second look too: it is literally the signed product along the diameter, the near cut times the far cut, so the formula d² − r² is not a magic identity produced out of algebra — it IS the diameter’s chord product, computed. Section 4 now shows the same value arriving along a completely different chord, which is the moment the formula stops being a coincidence.',
    },
    {
      kind: 'para',
      text: 'The factorised form rewards one more reading, because $(d - r)(d + r)$ is not just algebra — it is the diameter’s two cuts written in distance language. From an OUTSIDE point at distance d, the secant through the centre cuts near piece $d - r$ and far piece $d + r$, so the outside product literally displays the two factors: at the 10-24-26 seat, $d = 26$ and $r = 10$ give $(26 - 10)(26 + 10) = 16 \\cdot 36 = 576$. From an INSIDE point at distance d the same two factors appear with the near one negative: $-(r - d)(r + d)$, the minus carrying the inside sign. One product, one factorisation, both sides of the circle — and the tangent length, arriving in Section 5, will be the square root of it. When an exam gives you d and r, writing the factorised form first is the fastest road to every cut of the centre secant and to the power itself.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three sign mistakes, named for the fix',
      text: 'FIRST, dropping the sign inside: pieces of a chord through an interior point must carry opposite signs, so the product is negative — computing (−4)(+4) as 16, or as “4 times 4”, forfeits the whole inside story; the −16 census witness exists precisely to catch this. SECOND, treating the power as a distance: it can be negative and its units are length-squared — it is bookkeeping, not a ruler reading; the honest question is always “what does the product read”, never “how far is it” (the distance is recovered by $d = \\sqrt{r^2 + \\mathrm{pow}}$, a separate step). THIRD, mixing near and far outside: the tangent-secant product uses near × far in the SAME direction along one secant — pairing a piece of one secant with a piece of another produces a number no theorem protects.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the perpendicular chord                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The perpendicular chord: the bookkeeping verified twice' },
    {
      kind: 'para',
      text: 'One formula, two independent witnesses — that is the standard this lesson holds itself to, and the chord perpendicular to OX provides both. Lesson 7.1 proved that the perpendicular from the centre to a chord bisects it, so the chord through X perpendicular to OX is cut into two EQUAL halves. Each half is one leg of a right triangle with hypotenuse r and leg d: the half-chord is $\\sqrt{r^2 - d^2}$. At the pinned seat, r = 5 and OX = 3: the half-chord is $\\sqrt{25 - 9} = 4$, the chord is 8, and the signed product along it is $(-4) \\cdot (+4) = -16$ — the same −16 that $d^2 - r^2$ computed along the diameter. Figure F5 carries the whole audit: the bisection, the right angle at X, the halves of 4, and both products printed.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the perpendicular chord (the bisected chord). The chord through X perpendicular to OX is cut into halves of 4 (the 7.1 law, right angle marked), and its signed product (−4) · (+4) equals −16; the diameter through X pays (−8) · (+2) = −16. Two chords, one signed power: d² − r² = 9 − 25 = −16.',
      svg: geo75PerpChord('The bisected chord figure: a circle of radius 5 with interior point X at distance 3; the chord through X perpendicular to OX is bisected into halves of 4 with a right-angle mark, its signed product minus 4 times plus 4 equals minus 16, and the diameter through X carries signed pieces minus 8 and plus 2 with the same product minus 16.'),
    },
    {
      kind: 'para',
      text: 'The diameter row on the same figure is the second witness, and it is not a repetition: the diameter’s pieces are 8 and 2 — unequal, visibly — yet the signed product $(-8) \\cdot (+2)$ is again −16. Two chords through X, one bisected and perpendicular, one the longest chord the circle owns, agreeing on the same signed number. And why must they? Because Section 2’s theorem says every chord through X pays the same product, the diameter computed $d^2 - r^2$ in one line, so every other chord is FORCED to match: the ⊥ chord’s $(\\sqrt{r^2-d^2}) \\cdot (-\\sqrt{r^2-d^2}) = d^2 - r^2$ is the general audit, and the pinned 4-and-4 witness is its arithmetic face. The formula and the theorem shake hands, and the signed power is now verified geometry, not asserted algebra.',
    },
    {
      kind: 'derivation',
      title: 'The signed power formula: pow(P) = d² − r² from the bisected chord',
      statement: 'Claim: for a point X at distance d from the centre of a circle of radius r, the signed chord product through X equals $d^2 - r^2$ — negative inside, zero on the circle, positive outside when the same computation is read from beyond the circle.',
      steps: [
        {
          label: 'Bisect the perpendicular chord',
          formula: '\\text{half-chord} = \\sqrt{r^2 - d^2}',
          explanation: 'The chord through X perpendicular to OX is bisected by the foot of the perpendicular (7.1), and each half is a leg of the right triangle with hypotenuse r and leg d — Pythagoras gives the half-length.',
        },
        {
          label: 'Sign the halves',
          formula: '(-\\sqrt{r^2 - d^2}) \\cdot (+\\sqrt{r^2 - d^2})',
          explanation: 'Along the chosen direction, one half is measured against it (negative) and one with it (positive) — the two pieces of any chord through an interior point carry opposite signs.',
        },
        {
          label: 'Multiply',
          formula: '-\\bigl(\\sqrt{r^2 - d^2}\\bigr)^2 = -(r^2 - d^2) = d^2 - r^2',
          explanation: 'The square of the half-chord is $r^2 - d^2$ exactly, so the signed product is $d^2 - r^2$ — the formula, earned from the bisection law and Pythagoras rather than decreed. Witness: $-(25 - 9) = -16$ at the pinned seat.',
        },
        {
          label: 'Check on the diameter',
          formula: '(-(r - d)) \\cdot (+ (r + d)) = -(r - d)(r + d) = d^2 - r^2',
          explanation: 'The diameter through X computes the same value with pieces r − d and r + d — the factorised form. Two different chords, one formula: the intersecting-chords theorem guarantees the agreement, and the engine verified both products at −16.',
        },
      ],
      result: 'The signed power of X is $d^2 - r^2$: computed along the bisected chord, recomputed along the diameter, identical both ways — and the sign sorts every point into inside (negative), on (zero), outside (positive).',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the −16 audit at X, three independent reads',
      steps: [
        'The seat: a circle of radius $r = 5$ with an interior point X at distance $d = OX = 3$ from the centre; the target: the signed power of X, computed three ways that must agree.',
        'Read one, the formula: $\\mathrm{pow}(X) = d^2 - r^2 = 9 - 25 = -16$.',
        'Read two, the bisected chord: the chord through X perpendicular to OX has half-length $\\sqrt{25 - 9} = 4$, so its signed product is $(-4) \\cdot (+4) = -16$ — the 7.1 bisection and Pythagoras doing the work.',
        'Read three, the diameter: the cuts sit at signed distances $-8$ (through the centre to the far side, $3 + 5$) and $+2$ (out to the near rim, $5 - 3$), so the product is $(-8) \\cdot (+2) = -16$.',
        'Verdict: three reads, one number. Any two of them would certify the third — that is what it means for the signed power to be a well-defined constant rather than a lucky chord.',
      ],
      answer: 'the signed power of X is −16, computed identically by the formula d² − r², the bisected chord (−4)(+4), and the diameter (−8)(+2)',
    },

    /* -------------------------------------------------------------- */
    /* 5. tangent-secant                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The tangent-secant theorem: the limiting secant outside' },
    {
      kind: 'para',
      text: 'Now move the point outside, where the tangent lives. From an external point P draw a tangent touching at T and a secant cutting at A (near) and B (far). The theorem of this section: the tangent length squared equals the secant product, $PT^2 = PA \\cdot PB$ — and since Section 3 taught us the secant product IS the power, the tangent length is determined by the point and circle alone. The pinned witness: $PT = 6$, near piece $PA = 4$, so the far piece is forced to $PB = 9$ and the books balance at $36 = 4 \\cdot 9$. Figure F6 draws the seat: the tangent drawn thick, the radius to the contact point marked at right angles (7.3’s law), and the secant cut into 4 and 9.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the tangent-secant theorem. The thick tangent PT (length 6) and the secant cut at PA = 4, PB = 9: PT² = 36 = 4 · 9. The radius OT meets the tangent at a right angle — 7.3’s contact law — and the products agree to the unit.',
      svg: geo75TanSec('The tangent-secant theorem figure: from outside point P, a thick tangent segment PT of length 6 touches the circle at T with the radius OT meeting it at a right angle, and a secant through the centre region cuts near piece 4 and far piece 9, with 6 squared equal to 4 times 9 equals 36.'),
    },
    {
      kind: 'para',
      text: 'Proof one, by the limit — the argument that explains WHY a tangent belongs in a product law at all. Take the secant of Figure F6 and rotate it slowly about P toward the tangent direction. The near piece PA grows; the far piece PB shrinks; the product never moves, because it is the power of P and Section 2’s theorem (run outside, with both cuts on one ray) fixes it. At the tangent direction the two cutting points MERGE: the engine verifies that the intersection discriminant vanishes exactly at the tangent angle — the 3-4-5 angle of 36.8698976° on this seat — where near and far both equal 6. So $PA \\cdot PB$ closes in on $PT \\cdot PT$: a limiting secant is a tangent, and its product is the tangent length squared. Figure F7 draws the slide: three positions, the pieces converging 3 → 3.35 → 4.25 and 12 → 10.75 → 8.47, both toward 6.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the limiting secant. Three secant positions at 0°, 20° and 32° carry (near, far) = (3, 12), (3.35, 10.75), (4.25, 8.47); the near pieces climb, the far pieces fall, and at the tangent direction both merge at PT = 6 — the secant product never left 36.',
      svg: geo75Limit('The limiting secant figure: three secants from P at increasing tilt with near pieces 3, 3.35 and 4.25 climbing and far pieces 12, 10.75 and 8.47 falling, a thick tangent where both merge at length 6, and an arc showing the rotation of the line about P.'),
    },
    {
      kind: 'para',
      text: 'Proof two, by similarity — the argument that makes the law a theorem rather than a limit. In triangles PT A and PBT: the angle at P is shared. And the angle ∠PTA between the tangent PT and the chord TA equals the inscribed angle ∠TBA in the alternate segment — that is precisely 7.3’s alternate segment theorem, quoted at the moment it was built for. Two angles: ΔPTA ~ ΔPBT by AA, matching T ↔ B, P ↔ P, A ↔ T. The ratio $\\frac{PT}{PB} = \\frac{PA}{PT}$ cross-multiplies to $PT^2 = PA \\cdot PB$. On the witness: $\\frac{6}{9} = \\frac{4}{6} = \\frac{2}{3}$, the ratio the similarity demands, and the products land at 36 on both sides.',
    },
    {
      kind: 'derivation',
      title: 'The tangent-secant theorem: PT² = PA · PB by AA (alternate segment)',
      statement: 'Claim: from an external point P, a tangent of length PT and a secant cutting at A (near) and B (far) satisfy $PT^2 = PA \\cdot PB$. Witness: PT = 6, PA = 4, PB = 9 — 36 = 36.',
      steps: [
        {
          label: 'The shared angle',
          formula: '\\angle TPA = \\angle BPT',
          explanation: 'Both are the same angle at P between the tangent ray and the secant ray — one angle serving two triangles, the free half of the AA.',
        },
        {
          label: 'The alternate segment (7.3)',
          formula: '\\angle PTA = \\angle TBA',
          explanation: 'The angle between the tangent PT and the chord TA equals the inscribed angle standing on TA from the far side — 7.3’s alternate segment theorem, exactly the engine it was built for.',
        },
        {
          label: 'AA and the ratio',
          formula: '\\triangle PTA \\sim \\triangle PBT \\implies \\frac{PT}{PB} = \\frac{PA}{PT}',
          explanation: 'Two angles close the similarity (T ↔ B, P ↔ P, A ↔ T). Matching sides put both tangent lengths on one ratio: PT over PB equals PA over PT — on the witness, 6/9 = 4/6.',
        },
        {
          label: 'Cross-multiply',
          formula: 'PT^2 = PA \\cdot PB',
          explanation: 'Cross-multiplying earns the theorem: 6² = 36 = 4 · 9. Combined with Section 3, the tangent length is the square root of the power: $PT = \\sqrt{d^2 - r^2}$ — the two lessons shake hands on the same number.',
        },
      ],
      result: 'From an external point, $PT^2 = PA \\cdot PB$ — proved by the alternate segment (and visible as the limiting secant), witnessed by 6² = 4 · 9 = 36, and equivalent to the tangent length engine PT = √(d² − r²) of 7.3.',
    },
    {
      kind: 'para',
      text: 'The handshake deserves its own paragraph, because it is the deepest fact of the lesson. Lesson 7.3 computed tangent lengths by Pythagoras: $PA = \\sqrt{d^2 - r^2}$ on the right triangle OAP. This lesson computes the same number as a square root of a product: $PT = \\sqrt{PA \\cdot PB}$. Two completely different derivations — one standing on a right angle at the contact point, one standing on two thousand years of chord products — and they agree everywhere, because both equal $\\sqrt{d^2 - r^2}$. On the pinned seat the agreement is the 5-12-13 triangle: at $d = 13$, $r = 5$ the power is $169 - 25 = 144$ and the tangent is $\\sqrt{144} = 12$, with the contact point at $\\bigl(\\tfrac{25}{13}, \\tfrac{60}{13}\\bigr)$ exactly where 7.3 left it. The same census runs down the whole Pythagorean family — 6-8-10 gives power 64 and tangent 8, 9-12-15 gives power 144 and tangent 12, 10-24-26 gives power 576 and tangent 24 — every seat a handshake.',
    },
    {
      kind: 'para',
      text: 'The theorem also runs as a TEST, which is how examinations prefer to collect it. Given a candidate “tangent” from P touching at T, you need not measure the angle at T: compute the power and compare. If $PT^2 = \\mathrm{pow}(P)$ exactly, then T sits on the circle at the tangent distance — and a point of the circle at the tangent distance IS a tangency point, because a secant through P arriving at distance PT has its two cuts merged there, zero spread. If instead $PT^2$ exceeds the power, the segment reaches past the circle without touching (the line through T misses); if it falls short, the segment stops inside the disc and the line cuts twice. The criterion inherits the rigour of the AA proof and the speed of the formula: one square, one subtraction, one comparison — the tangent length engine doubling as a tangency oracle.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One number, three costumes',
      text: 'The power of P wears three costumes on one figure: the chord product through an interior crossing (Section 2), the signed value d² − r² (Section 3), and the tangent length squared (this section). They are not three facts but one fact, and each costume earns the others: the AA chord proof forces every secant to pay the same product; the diameter computes that product as d² − r²; the limiting secant identifies the outside product with PT². When an exam asks for any one of the three, you may collect it from whichever costume is cheapest — the distance drill reads the formula, the secant drill reads the product, the tangent drill reads the square root — because underneath, the number is singular.',
    },

    /* -------------------------------------------------------------- */
    /* 6. two secants and the geometric mean                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two secants and the geometric mean' },
    {
      kind: 'para',
      text: 'Two secants from the same outside point P are two customers at the same stall: each pays the power. So their products agree, $PA \\cdot PB = PC \\cdot PD$, with the near pieces multiplied by their own far pieces — never crosswise. The pinned witness pairs the fan’s first two branches: $3 \\cdot 12 = 4 \\cdot 9 = 36$. The machine runs in both directions, and both runs are exam bread: given near 3 and far 12, a second secant with near piece 4 must carry far piece $\\frac{36}{4} = 9$; given near 4 and far 9, a second secant whose far piece is 12 must have near piece $\\frac{36}{12} = 3$. One product, four entries, any entry recoverable from the other three — Figure F1 already drew both directions, and the drill figure S3 in the exercises runs the machine on a fresh seat.',
    },
    {
      kind: 'para',
      text: 'A word of discipline about WHICH pieces may meet in a product, because this is where exam marks reliably bleed. Each secant is a single LINE through P: its near and far piece are measured along that one line, in the same direction, to the two contacts. The law pairs a piece with its own far partner — near of the first with far of the first, near of the second with far of the second — and NEVER crosses the streams. The moment you write “$3 \\cdot 9$” on the fan seat, you have crossed: 3 lives on the centre secant and 9 lives on the tilted one, and no theorem protects their product. A safe habit: mark the two contacts of each line before writing anything, multiply within the line, and only then compare the two products. Forty-five seconds of bookkeeping that the 36-witness confirms every time.',
    },
    {
      kind: 'para',
      text: 'The tangent-secant theorem now reads as a statement about MEANS. Take any secant with pieces a (near) and b (far): the tangent satisfies $PT^2 = a \\cdot b$, so $PT = \\sqrt{a \\cdot b}$ — the tangent length is the GEOMETRIC MEAN of the two pieces of every secant through P. On the pinned seat: $\\sqrt{4 \\cdot 9} = \\sqrt{36} = 6$ and $\\sqrt{3 \\cdot 12} = \\sqrt{36} = 6$ — one tangent, the same mean of every pair. The geometric mean always sits between its arguments, and the figure makes that visible: 6 lies between 4 and 9, between 3 and 12, between 2 and 18. The secant whose pieces are EQUAL would pay its product with no spread at all — and pieces 6 and 6 is exactly the tangent itself, the secant with zero spread, the mean reached. Figure F8 puts the secant and the tangent on one scale so the mean can be seen, not just computed.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the geometric mean, drawn on one scale. The secant cut into 4 and 9 with the tangent of length 6 drawn on the same scale: √(4 · 9) = √36 = 6. The tangent length sits between the two pieces — the mean proportional — and equals √(3 · 12) on the neighbouring secant just as well.',
      svg: geo75Mean('The geometric mean figure: a horizontal secant bar cut into near piece 4 and far piece 9 with the whole reading 13, and below it on the same scale a tangent bar of length 6 labelled as the square root of 4 times 9 equals the square root of 36 equals 6.'),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the 36-machine, run in both directions',
      steps: [
        'The seat: an outside point P whose power is 36 (the fan seat of Figure F1: r = 4.5, d = 7.5); one secant is known completely — near 4, far 9 — and every other line through P must obey the same bookkeeping.',
        'Direction one, find the far piece: a second secant has near piece 3; its far piece must satisfy $3 \\cdot PB = 36$, so $PB = 12$ — the centre secant of the fan, recovered.',
        'Direction two, find the near piece: a third secant has far piece 18; its near piece satisfies $PA \\cdot 18 = 36$, so $PA = 2$ — a realisable secant on this power (it lives on the radius-8, distance-10 cousin of the seat, where the centre cut is exactly 2 and 18).',
        'The tangent as auditor: $PT = \\sqrt{36} = 6$, and 6 is the geometric mean of all three pairs — $\\sqrt{4 \\cdot 9}$, $\\sqrt{3 \\cdot 12}$, $\\sqrt{2 \\cdot 18}$ all return it.',
        'Verdict: three secants and a tangent, one product — the machine has no free entries; knowing the power and any one piece fixes its partner.',
      ],
      answer: 'far 12 from near 3, near 2 from far 18, and the tangent √36 = 6 — the 36-machine run in both directions with the tangent as auditor',
    },

    /* -------------------------------------------------------------- */
    /* 7. the registers                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The registers: radical axis, exam drills, and concyclicity' },
    {
      kind: 'para',
      text: 'The first register is a doorstep we shall open but not walk through. For TWO circles, ask: where are the points whose power to the first circle equals their power to the second? The equal-power locus meets the line of centres exactly once — at $x = \\frac{d^2 + r_1^2 - r_2^2}{2d}$ from the first centre, on the seat of Figure F9 at 5.5625 units — and the engine verifies that a second, off-axis point of the same perpendicular line reads equal powers on both circles too: the locus is a whole LINE perpendicular to the line of centres. That line is the RADICAL AXIS, the backbone of the coordinate treatment of circles: coaxal families, the chord of contact, the geometry behind every “common chord” computation. Its natural proofs live in coordinates, so the full story is honestly deferred to the Coordinate Geometry re-read; what this lesson banks is the definition, the perpendicularity, and the worked seat.',
    },
    {
      kind: 'para',
      text: 'It is worth saying precisely what the Coordinate Geometry re-read will add, so the deferral is a map and not a shrug. There, with centres at coordinates and distances computed by the squared-distance formula, the power $d^2 - r^2$ becomes a POLYNOMIAL in the coordinates: subtracting the two circles’ equations leaves a linear equation — and a linear equation is a LINE, which is the radical axis computed rather than described. The synthetic lesson can only exhibit the line on one seat and verify equal powers at two of its points; the coordinate re-read will derive its equation, intersect it with other axes, and extract the common chord when the circles meet. What this lesson banks — the definition, the perpendicularity to the line of centres, the worked seat at 5.5625 — is exactly the geometric content the algebra will formalise, which is why the doorstep metaphor is honest in both directions.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the radical axis doorstep. Two circles (r1 = 4.5 and r2 = 3, centres 10 apart) with the dashed equal-power line standing perpendicular to the line of centres at 5.5625 from the first centre; the sample point on the line reads the same power on both circles.',
      svg: geo75Radical('The radical axis figure: two disjoint circles of radii 4.5 and 3 with centres 10 apart, a dashed vertical line perpendicular to the line of centres at 5.5625 units from the first centre, and a sample point on the line whose powers to the two circles are equal.'),
    },
    {
      kind: 'para',
      text: 'The second register is the drill pair the examinations keep in stock. Drill class one, FIND THE DISTANCE: given a power and a radius, recover the position — rearrange $\\mathrm{pow} = d^2 - r^2$ into $d = \\sqrt{r^2 + \\mathrm{pow}}$ and let the sign sort the picture. The pinned run: power −16 at radius 5 gives $d = \\sqrt{25 - 16} = 3$, inside — solution figure S1 draws the 3-4-5 half-chord triangle that the answer produces. Drill class two, TANGENT FROM POWER: given an outside point’s power, the tangent length is $\\sqrt{\\mathrm{pow}}$ directly. The pinned run: power +144 at $d = 13$, $r = 5$ gives $PT = \\sqrt{144} = 12$ — solution figure S2 shades the 5-12-13 contact triangle. Every seat in the Pythagorean family (6-8-10, 9-12-15, 10-24-26) is one of these drills wearing different numbers, and the exercises work all of them.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the two drill classes, run as one chain',
      steps: [
        'Drill class one, find the distance: a point has signed power −16 to a circle of radius 5; the sign says inside, and the machine gives $d = \\sqrt{r^2 + \\mathrm{pow}} = \\sqrt{25 - 16} = 3$ — three from the centre, on the 3-4-5 triangle.',
        'Drill class two, tangent from power: an outside point on the same radius has power +144; the tangent is $PT = \\sqrt{144} = 12$, no further data needed.',
        'The reverse run earns its keep: given only the tangent 12 and the radius 5, the distance recovers as $d = \\sqrt{r^2 + PT^2} = \\sqrt{25 + 144} = 13$ — the 5-12-13 seat rebuilt from either end.',
        'The geometric mean audits a third class: on the power-36 seat, a secant cut at 4 and 9 demands $PT = \\sqrt{4 \\cdot 9} = 6$, and the tangent delivers exactly 6 — product, root and length in one line.',
        'Verdict: distance from power, tangent from power, distance from tangent, tangent from product — one formula $\\mathrm{pow}(P) = d^2 - r^2$ read in four directions, every direction closing on the same 5-12-13 and 3-4-5 witnesses.',
      ],
      answer: 'd = 3 from power −16; PT = 12 from power +144; d = 13 from the tangent pair (5, 12); PT = 6 from the product 36 — one formula, four directions',
    },
    {
      kind: 'para',
      text: 'The third register closes a loop opened in 7.4. There, four points were concyclic exactly when a crossing made two products of SEGMENTS agree — the intersecting-chords criterion read as an angle fact. Power of a point re-reads the same criterion without mentioning angles: if two lines through X meet four points A, B and C, D with $XA \\cdot XB = XC \\cdot XD$, the four points lie on one circle — because the circle through A, B, C has some power at X, every line through X must cut it in a product equal to that power, and the line XCD already pays the right price, which forces D onto the circle. The engine verified both directions on the pinned seat: the 3-4-2-6 witness is concyclic, and nudging D off its chord line breaks the product (to about 12.07) and throws D off the circle in the same stroke. Product equality is not merely evidence of concyclicity — it is the definition of the power, turned backwards into a test.',
    },
    {
      kind: 'table',
      caption: 'The product machines — one power, four costumes, every witness engine-verified',
      head: ['Configuration', 'Law', 'Pinned witness'],
      rows: [
        ['two chords crossing at X (inside)', 'XA · XB = XC · XD', '3 · 4 = 2 · 6 = 12'],
        ['the signed read at X', '(signed) × (signed) = d² − r²', '(−4) · (+4) = −16'],
        ['tangent + secant from P (outside)', 'PT² = PA · PB', '6² = 4 · 9 = 36'],
        ['two secants from P (outside)', 'PA · PB = PC · PD', '3 · 12 = 4 · 9 = 36'],
        ['the tangent length', 'PT = √(d² − r²)', '√144 = 12 at d = 13, r = 5'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the three habits that collect the marks',
      text: 'FIRST, name the machine before computing: “intersecting chords”, “tangent-secant”, “two secants” — the named law earns the method mark even when an arithmetic slip follows, and it prevents the classic blunder of multiplying a near piece of one secant against the far piece of another. SECOND, sign the inside: pieces on opposite sides of the crossing carry opposite signs, so an interior audit must produce a NEGATIVE product — if your inside computation returns positive, the sign was dropped, and the −16 witness is the fastest self-check in the chapter. THIRD, close every drill with a second read: a distance recovered from a power should reproduce the power when substituted back; a tangent recovered from a product should square to it ($12^2 = 144$); a missing piece from the 36-machine should restore 36 when multiplied by its partner. Typical mark scheme: the named law is a mark, each correct product or square-root step is a mark, and the closing verification is a mark — three habits, three marks, every time.',
    },

    /* -------------------------------------------------------------- */
    /* 8. collected law: formula cards                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Five cards collect the lesson in the form the revision sheet wants. The first two are the inside machines — the chord product and the signed power that uniformises it. The next two are the outside machines — the tangent-secant product and the tangent-length engine it contains. The fifth is the two-secant machine with its geometric-mean read. Each card carries its pinned witness, because a formula without its witness is a sentence without its proof.',
    },
    {
      kind: 'formula',
      name: 'Intersecting chords through X',
      latex: 'XA \\cdot XB = XC \\cdot XD',
      note: 'the product machine inside: 3 · 4 = 2 · 6 = 12 on the pinned witness; proof by AA (vertical angles plus the 7.2 same-segment law); runs backwards as XC = XA · XB / XD, and read with signs it becomes the power of X',
    },
    {
      kind: 'formula',
      name: 'The signed power of a point',
      latex: '\\mathrm{pow}(P) = d^2 - r^2 = (d - r)(d + r)',
      note: 'negative inside (d = 3, r = 5 → −16), zero on the circle (d = 5 → 0), positive outside (d = 13 → +144); verified twice on the bisected chord: (−4)(+4) = −16 and the diameter (−8)(+2) = −16',
    },
    {
      kind: 'formula',
      name: 'The tangent-secant theorem',
      latex: 'PT^2 = PA \\cdot PB = \\mathrm{pow}(P)',
      note: 'witness PT = 6, PA = 4 → PB = 9: 36 = 36; proved by AA from 7.3’s alternate segment (∠PTA = ∠TBA) and visible as the limiting secant whose pieces merge at T',
    },
    {
      kind: 'formula',
      name: 'The tangent length engine',
      latex: 'PT = \\sqrt{d^2 - r^2} = \\sqrt{\\mathrm{pow}(P)}',
      note: '7.3’s Pythagoras engine re-read as the square root of the power: √144 = 12 at d = 13, r = 5 — the 5-12-13 handshake; the family census: 6-8-10 → 8, 9-12-15 → 12, 10-24-26 → 24',
    },
    {
      kind: 'formula',
      name: 'Two secants and the geometric mean',
      latex: 'PA \\cdot PB = PC \\cdot PD, \\quad PT = \\sqrt{PA \\cdot PB}',
      note: '3 · 12 = 4 · 9 = 36 on the pinned witness; the tangent is the geometric-mean secant: √(4·9) = √(3·12) = √(2·18) = 6 — the mean that sits between the pieces, reached when the pieces equal it',
    },

    /* -------------------------------------------------------------- */
    /* 9. terms                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Power of a point', def: 'The constant product $PA \\cdot PB$ carried by every line through P that meets the circle twice; equal to the signed value $d^2 - r^2$ and, from outside, to $PT^2$. One number governing every secant — the exchange rate between P and the circle.' },
        { term: 'Secant', def: 'A line meeting the circle at two points. From an external point it comes with a NEAR piece and a FAR piece, whose product is the power: 3 · 12 or 4 · 9 on the fan of Figure F1.' },
        { term: 'Intersecting-chords theorem', def: 'Two chords through a common interior point X satisfy $XA \\cdot XB = XC \\cdot XD$ — proved by AA (vertical angles plus the same-segment law of 7.2) and witnessed by 3 · 4 = 2 · 6 = 12.' },
        { term: 'Signed power', def: 'The chord product measured with signs: pow(P) = d² − r², negative inside (−16 at d = 3, r = 5), zero on the circle, positive outside (+144 at d = 13). The sign is what makes the inside and outside stories one theorem.' },
        { term: 'Tangent-secant theorem', def: 'From an external point P, $PT^2 = PA \\cdot PB$: the tangent length squared equals the near-times-far product of any secant. Proved by the alternate segment of 7.3 and by the limiting secant; witnessed by 6² = 4 · 9 = 36.' },
        { term: 'Geometric mean', def: 'The number $\\sqrt{a \\cdot b}$ sitting between a and b in multiplicative middle. The tangent length is the geometric mean of every secant’s pieces: √(4·9) = √(3·12) = 6 — the secant with equal pieces 6 and 6 is the tangent itself.' },
        { term: 'Radical axis', def: 'For two circles, the locus of points with EQUAL power to both — a line perpendicular to the line of centres (at 5.5625 units on the Figure F9 seat). The backbone of the coordinate treatment; the full development is deferred to the Coordinate Geometry re-read.' },
        { term: 'Limiting secant', def: 'The picture behind the tangent-secant theorem: a secant rotating about P until its two cutting points merge at the contact point — near and far pieces converge to PT, and the product closes on PT² without ever changing.' },
        { term: 'Power criterion for concyclicity', def: 'Four points A, B, C, D with two lines through X satisfying $XA \\cdot XB = XC \\cdot XD$ are concyclic — the 7.4 criterion re-read through power: the circle through A, B, C charges X the same toll on every line, so D is forced aboard.' },
        { term: 'Near and far pieces', def: 'The two distances from an external point P along a secant: PA to the first contact, PB to the second. The product PA · PB is the power; confusing a near piece of one secant with the far piece of another is the classic exam error.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. quiz (key [3,4,2,1,0] — PINNED)                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Two chords cross at X. One is cut into pieces 3 and 4, the other into 2 and 6. The value both products share is —',
          options: [
            '7 — the length of the first chord (3 + 4)',
            '8 — the length of the second chord (2 + 6)',
            '24 — the product of all four pieces',
            '12 — the common product: 3 · 4 = 2 · 6',
          ],
          answer: 3,
          explain: 'The intersecting-chords theorem pairs the pieces of EACH chord separately: $XA \\cdot XB = 3 \\cdot 4 = 12$ and $XC \\cdot XD = 2 \\cdot 6 = 12$ — one product, twice. Option (a) and (b) report chord LENGTHS, which no theorem keeps equal (7 and 8 differ). Option (c) multiplies all four pieces — a number no law produces; the theorem multiplies within each chord, never across. Option (d) is the pinned witness 12 = 12 of Figure F2.',
        },
        {
          q: 'A circle has radius 5. A point P inside it sits at distance d = 3 from the centre. The signed power of P is —',
          options: [
            '+34 — the sum 9 + 25',
            '+16 — the product 4 · 4 of the half-chord',
            '0 — every interior point pays nothing',
            '+9 — the squared distance d²',
            '−16 — inside the circle the power d² − r² is negative: 9 − 25',
          ],
          answer: 4,
          explain: 'The signed power is $d^2 - r^2 = 9 - 25 = -16$: inside, one chord piece is measured against the chosen direction, so the honest product is negative. Option (a) adds where the formula subtracts. Option (b) computes the UNSIGNED half-chord square — the sign dropped, the classic inside error. Option (c) confuses the point ON the circle (power 0) with a point inside. Option (d) reports $d^2$ alone, forgetting the radius entirely. Option (e) is the pinned census witness: −16, verified again by the bisected chord (−4)(+4).',
        },
        {
          q: 'From an external point P, the tangent length is PT = 6 and a secant has near piece PA = 4. The far piece PB is —',
          options: [
            '10 — the tangent plus the near piece',
            '2 — the tangent minus the near piece',
            '9 — the far piece forced by PT² = PA · PB: PB = 36/4',
            '13 — the hypotenuse of the 5-12-13 contact triangle',
          ],
          answer: 2,
          explain: 'The tangent-secant theorem fixes the books: $PT^2 = PA \\cdot PB$, so $36 = 4 \\cdot PB$ and $PB = 9$ — the near-times-far product must equal the tangent squared. Option (a) adds lengths no law adds. Option (b) subtracts, producing a far piece SMALLER than the near piece — impossible for an outside point, where far > near always. Option (d) quotes a true number from the 5-12-13 seat (d = 13) but answers a different question. Option (c) is the pinned witness 6² = 4 · 9 = 36.',
        },
        {
          q: 'Two secants from P cut the circle in near/far pieces 3/12 and 4/9. The power of P is —',
          options: [
            '15 — the sum 3 + 12',
            '36 — both products agree: 3 · 12 = 4 · 9',
            '28 — the sum of all four pieces',
            '144 — the square of the far piece 12²',
          ],
          answer: 1,
          explain: 'Two secants from one point pay one price: $3 \\cdot 12 = 36$ and $4 \\cdot 9 = 36$ — the agreement is the theorem, and the shared value is the power. Option (a) sums one secant’s pieces (that is its chord length). Option (c) sums all four pieces — no law counts them that way. Option (d) squares a far piece; powers are PRODUCTS of near and far, never the square of one piece (only the tangent length squares to the power). Option (b) is the pinned witness 3 · 12 = 4 · 9 = 36 of the fan figure.',
        },
        {
          q: 'A circle has radius 5 and an external point at distance d = 13 from the centre. The tangent length from the point is —',
          options: [
            '12 — the square root of the power: √(169 − 25) = √144',
            '8 — the 3-4-5 tangent at scale 2',
            '18 — the sum 13 + 5',
            '√194 ≈ 13.9284 — the square root of the sum 169 + 25',
          ],
          answer: 0,
          explain: 'The tangent length engine: $PT = \\sqrt{d^2 - r^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$ — the 5-12-13 handshake between 7.3’s Pythagoras and this lesson’s power. Option (b) misremembers the family (3-4-5 scaled would need d = 10, r = 6). Option (c) adds the radius to the distance — the secant’s FAR cut, not a tangent. Option (d) adds the squares where the engine subtracts them, the signature error of a mis-drawn contact triangle. Option (a) is the pinned +144 → 12 witness of Figure F4 and S2.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1-L6, full step solutions)          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the power machines and their audits',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Two chords cross at X. One is cut into pieces 3 and 8; the other has a piece 4 on one side of X. Find the other piece of the second chord, and verify both products.',
              solution: [
                'Sol. Name the machine: intersecting chords through X — $XA \\cdot XB = XC \\cdot XD$.',
                'Substitute the three known pieces: $3 \\cdot 8 = 4 \\cdot XD$, so the common product is 24.',
                'Solve: $XD = \\frac{24}{4} = 6$.',
                'Verify: $3 \\cdot 8 = 24$ and $4 \\cdot 6 = 24$ — both chords pay the same toll, as the theorem demands.',
                'Hence the missing piece is 6, with both products equal to 24.',
              ],
              answer: 'XD = 6; both products equal 3 · 8 = 4 · 6 = 24',
            },
            {
              q: 'A circle has radius 10. Compute the signed power of a point P when OP = 6, when OP = 10, and when OP = 26; in the last case also find the tangent length from P.',
              solution: [
                'Sol. The machine: $\\mathrm{pow}(P) = d^2 - r^2$ with r = 10 throughout.',
                'Inside, d = 6: $36 - 100 = -64$ — negative, as an interior point must read.',
                'On the circle, d = 10: $100 - 100 = 0$ — a point of the circle pays nothing.',
                'Outside, d = 26: $676 - 100 = 576$ — positive; the factorised read is $(26 - 10)(26 + 10) = 16 \\cdot 36$.',
                'Tangent: $PT = \\sqrt{576} = 24$ — the 10-24-26 contact triangle, the 5-12-13 family at scale 2.',
                'Hence the powers are −64, 0 and +576, with tangent length 24.',
              ],
              answer: 'pow = −64 at d = 6; pow = 0 at d = 10; pow = +576 at d = 26; tangent PT = 24',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A circle has radius 13 and an interior point X with OX = 5. Find the half-chord of the chord through X perpendicular to OX, its signed product, and the signed pieces of the diameter through X. Verify all readings agree.',
              solution: [
                'Sol. The ⊥ chord is bisected by the foot of the perpendicular from O (the 7.1 law), and each half is a leg of the right triangle with hypotenuse 13 and leg 5.',
                'Half-chord: $\\sqrt{169 - 25} = \\sqrt{144} = 12$, so the chord length is 24.',
                'Signed product along it: $(-12) \\cdot (+12) = -144$.',
                'Diameter through X: the cuts sit at signed distances $-18$ (through the centre, $5 + 13$) and $+8$ (out to the rim, $13 - 5$), so the product is $(-18) \\cdot (+8) = -144$.',
                'Formula check: $d^2 - r^2 = 25 - 169 = -144$ — three reads, one number.',
                'Hence the half-chord is 12, and every reading of the signed power returns −144.',
              ],
              answer: 'half-chord 12 (chord 24); signed product (−12)(+12) = −144; diameter pieces 8 and 18 also give −144 = d² − r²',
              figures: [
                {
                  caption: 'The bookkeeping drill for Exercise 3: in the r = 13 circle the ⊥ chord at OX = 5 is bisected into halves of 12, and the diameter through X carries pieces 8 and 18 — both signed products −144.',
                  svg: geo75SolChord13('Solution diagram: a circle of radius 13 with interior point X at distance 5; the perpendicular chord is bisected into halves of 12 and the diameter carries pieces 8 and 18, both signed products equal to minus 144.'),
                },
              ],
            },
            {
              q: 'An external point P sits at distance d = 10 from the centre of a circle of radius 6. Find the tangent length from P and the two pieces of the secant through the centre; then verify the tangent-secant theorem on them.',
              solution: [
                'Sol. Tangent first: $PT = \\sqrt{d^2 - r^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8$ — the 6-8-10 contact triangle.',
                'The centre secant cuts near and far at signed distances $d - r$ and $d + r$: near piece $10 - 6 = 4$, far piece $10 + 6 = 16$.',
                'Tangent-secant check: $PT^2 = 64$ and $PA \\cdot PB = 4 \\cdot 16 = 64$ — the books balance.',
                'Factorised read: $(10 - 6)(10 + 6) = 64$ is literally the secant product — the power wearing its diameter costume.',
                'Hence PT = 8 with secant pieces 4 and 16, and $8^2 = 4 \\cdot 16 = 64$ verifies the theorem.',
              ],
              answer: 'PT = 8; centre-secant pieces 4 and 16; 8² = 4 · 16 = 64 verified',
            },
            {
              q: 'One secant from an external point P cuts the circle at near 5 and far 20. A second secant has near piece 4. Find its far piece, and find the tangent length from P.',
              solution: [
                'Sol. One secant fixes the power: $PA \\cdot PB = 5 \\cdot 20 = 100$.',
                'The second secant pays the same: $4 \\cdot PD = 100$, so $PD = \\frac{100}{4} = 25$.',
                'Tangent as auditor: $PT = \\sqrt{100} = 10$.',
                'Mean read: 10 is the geometric mean of both pairs — $\\sqrt{5 \\cdot 20}$ and $\\sqrt{4 \\cdot 25}$ both return it.',
                'Hence the far piece is 25 and the tangent length is 10.',
              ],
              answer: 'PD = 25 (since 5 · 20 = 4 · 25 = 100); tangent PT = √100 = 10',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A point P inside a circle of radius 5 has signed power −16. How far is P from the centre? Draw the audit: which right triangle does the answer complete?',
              solution: [
                'Sol. The machine, run backwards: $\\mathrm{pow} = d^2 - r^2$ with $-16 = d^2 - 25$.',
                'Solve: $d^2 = 25 - 16 = 9$, so $d = 3$ (distance is positive).',
                'The sign said inside before any arithmetic: −16 < 0 forces d < r, and indeed 3 < 5.',
                'The triangle: the chord through P perpendicular to OP has half-chord $\\sqrt{25 - 9} = 4$, completing the 3-4-5 right triangle with legs d = 3 and half-chord 4 under the radius 5 — the answer was hiding in the family.',
                'Hence P sits 3 from the centre — Figure S1 draws the solved seat.',
              ],
              answer: 'd = 3, inside; the audit completes the 3-4-5 triangle (d = 3, half-chord 4, r = 5)',
              figures: [
                {
                  caption: 'The find-the-distance drill for Exercise 6: power −16 at radius 5 solves to d = 3, with the bisected chord of halves 4 completing the 3-4-5 right triangle.',
                  svg: geo75SolDistance('Solution diagram: a circle of radius 5 with the interior point at distance 3 solved from power minus 16; the perpendicular chord is bisected into halves of 4 and the shaded right triangle shows legs 3 and 4 under the radius 5.'),
                },
              ],
            },
            {
              q: 'From an external point P the power to a circle is 36. One secant has far piece 18. Find its near piece, and find the tangent length. Then check both answers on the seat r = 8, d = 10.',
              solution: [
                'Sol. One entry missing from the machine: $PA \\cdot 18 = 36$, so the near piece is $PA = \\frac{36}{18} = 2$.',
                'Tangent: $PT = \\sqrt{36} = 6$ — and 6 is the geometric mean of 2 and 18, $\\sqrt{2 \\cdot 18}$, as it must be.',
                'Seat check: at r = 8, d = 10 the power is $100 - 64 = 36$ — the same power, so the same bookkeeping holds.',
                'On that seat the centre secant cuts at $(10 - 8)(10 + 8) = 2 \\cdot 18$ — the near 2 and far 18 are literally the diameter cuts, and the tangent $\\sqrt{100 - 64} = 6$ agrees.',
                'Hence the near piece is 2, the tangent is 6, and the r = 8, d = 10 seat carries both honestly — Figure S3 draws the machine.',
              ],
              answer: 'near piece 2 (2 · 18 = 36); tangent PT = √36 = 6; verified on the seat r = 8, d = 10 whose centre secant cuts 2 and 18',
              figures: [
                {
                  caption: 'The 36-machine drill for Exercise 7: on the r = 8, d = 10 seat the centre secant carries 2 and 18, a tilted secant carries 4 and 9, and the dashed tangent has length 6 — one power, all three lines.',
                  svg: geo75SolSecant('Solution diagram: a circle of radius 8 with outside point at distance 10; the centre secant carries pieces 2 and 18, a second secant carries 4 and 9, and a dashed tangent of length 6 touches at T — all products 36.'),
                },
              ],
            },
            {
              q: 'Two chords cross at X: one is cut into 2 and 12, the other into 3 and an unknown piece. Find the unknown piece, state both chord lengths, and verify the products.',
              solution: [
                'Sol. Intersecting chords: $2 \\cdot 12 = 3 \\cdot XD$, so the common product is 24.',
                'Solve: $XD = \\frac{24}{3} = 8$.',
                'Chord lengths: the first is $2 + 12 = 14$; the second is $3 + 8 = 11$.',
                'Verify: $2 \\cdot 12 = 24$ and $3 \\cdot 8 = 24$ — equal products, unequal chords, exactly as the theorem allows.',
                'Hence the unknown piece is 8, with chord lengths 14 and 11 and both products 24.',
              ],
              answer: 'XD = 8; chord lengths 14 and 11; both products equal 2 · 12 = 3 · 8 = 24',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'An external point P sits at distance 13 from the centre of a circle of radius 5. Compute the power of P, the tangent length, and name the right triangle that certifies both.',
              solution: [
                'Sol. Power: $\\mathrm{pow}(P) = 13^2 - 5^2 = 169 - 25 = 144$.',
                'Tangent: $PT = \\sqrt{144} = 12$ — the square root of the power, no new machinery needed.',
                'The certifying triangle: OAP with OA = 5, PA = 12, OP = 13 — $25 + 144 = 169$, a perfect 5-12-13.',
                'Cross-check as secant: the centre secant through P cuts at $(13 - 5)(13 + 5) = 8 \\cdot 18 = 144$ — the same power on the diameter line.',
                'Hence the power is +144, the tangent length is 12, and the 5-12-13 contact triangle carries the whole audit — Figure S2 shades it.',
              ],
              answer: 'power +144; tangent PT = 12; certified by the 5-12-13 triangle (5² + 12² = 13²)',
              figures: [
                {
                  caption: 'The tangent-from-power drill for Exercise 9: at d = 13, r = 5 the power is 144 and the tangent is 12, with the 5-12-13 contact triangle shaded.',
                  svg: geo75SolTangent('Solution diagram: a circle of radius 5 with external point at distance 13; the shaded contact triangle has legs 5 and 12 and hypotenuse 13, and the tangent length 12 equals the square root of the power 144.'),
                },
              ],
            },
            {
              q: 'A circle of radius 9 has an external point at distance 15. Find the tangent length and the centre-secant pieces; then find the far piece of a secant whose near piece is 8.',
              solution: [
                'Sol. Power: $15^2 - 9^2 = 225 - 81 = 144$ — the same power as the 5-12-13 seat, on a bigger circle.',
                'Tangent: $\\sqrt{144} = 12$ — the 9-12-15 contact triangle ($81 + 144 = 225$).',
                'Centre secant: $(15 - 9)(15 + 9) = 6 \\cdot 24 = 144$ — tangent-secant verified, $12^2 = 6 \\cdot 24$.',
                'The near-8 secant: $8 \\cdot PD = 144$, so $PD = 18$; the reach check passes, since $8 + 18 = 26$ does not exceed the maximum near-plus-far of $2d = 30$.',
                'Hence tangent 12, centre pieces 6 and 24, and the near-8 secant carries far piece 18.',
              ],
              answer: 'PT = 12; centre-secant pieces 6 and 24 (12² = 6 · 24 = 144); near 8 → far 18',
            },
            {
              q: 'A circle has radius 10 and an interior point X with OX = 6. Compute the signed product of the chord through X perpendicular to OX, and of the diameter through X. Verify the two agree with the formula.',
              solution: [
                'Sol. Half-chord of the ⊥ chord: $\\sqrt{100 - 36} = \\sqrt{64} = 8$; chord length 16.',
                'Signed product along it: $(-8) \\cdot (+8) = -64$.',
                'Diameter through X: cuts at signed distances $-16$ (through the centre, $6 + 10$) and $+4$ (to the rim, $10 - 6$); product $(-16) \\cdot (+4) = -64$.',
                'Formula: $d^2 - r^2 = 36 - 100 = -64$ — the ⊥ chord, the diameter and the formula all read −64.',
                'Hence both signed products are −64, in triple agreement with the signed power.',
              ],
              answer: '⊥ chord: (−8)(+8) = −64; diameter: (−16)(+4) = −64; formula d² − r² = −64 agrees',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Prove the intersecting-chords theorem: two chords AB and CD crossing at X satisfy XA · XB = XC · XD. Structure the proof as AA, name both angle laws, and witness it on pieces 3, 4, 2, 6 including the ratio check.',
              solution: [
                'Sol. Angle one: ∠AXC = ∠DXB — vertical angles at the crossing, equal for any two lines, no circle needed.',
                'Angle two: ∠XAC = ∠XDB — both are inscribed angles standing on chord CB with vertices A and D in the same segment, so the same-segment law of 7.2 makes them equal.',
                'AA: ΔAXC ~ ΔDXB with the correspondence A ↔ D, X ↔ X, C ↔ B.',
                'Ratios: $\\frac{XA}{XD} = \\frac{XC}{XB}$, and cross-multiplying gives $XA \\cdot XB = XC \\cdot XD$.',
                'Witness: pieces 3, 4 on one chord and 2, 6 on the other — products $3 \\cdot 4 = 12 = 2 \\cdot 6$, and the ratio reads $\\frac{3}{6} = \\frac{2}{4} = 0.5$, exactly what the similarity demands.',
                'Hence the theorem holds, proved by two angle laws and witnessed at 12 = 12 with ratio 0.5.',
              ],
              answer: 'AA via vertical angles (∠AXC = ∠DXB) and the 7.2 same-segment law (∠XAC = ∠XDB); ratio 3/6 = 2/4 = 0.5; products 3 · 4 = 2 · 6 = 12',
            },
            {
              q: 'An external point has two secants with pieces 4/9 and 3/12. Show that both products agree, compute the tangent length from the point, and explain why the tangent length is called the geometric mean of a secant’s pieces.',
              solution: [
                'Sol. Both secants pay the power: $4 \\cdot 9 = 36$ and $3 \\cdot 12 = 36$ — the secant-secant agreement, one product two ways.',
                'Tangent: $PT = \\sqrt{36} = 6$ by the tangent-secant theorem.',
                'Mean read: $\\sqrt{4 \\cdot 9} = 6$ and $\\sqrt{3 \\cdot 12} = 6$ — the tangent length is the square root of each secant’s product.',
                'Why the name: the geometric mean of a and b is $\\sqrt{a \\cdot b}$, the number whose square is their product — it always sits between a and b (6 between 4 and 9, and between 3 and 12). The secant whose pieces are EQUAL would have no spread, pieces 6 and 6 — which is precisely the tangent, the secant whose two cuts merged.',
                'Hence both products are 36, the tangent is 6, and the tangent length is the geometric mean of every secant through P.',
              ],
              answer: 'both products 36 (4 · 9 = 3 · 12); tangent PT = 6 = √(4 · 9) = √(3 · 12) — the geometric-mean secant',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove the tangent-secant theorem PT² = PA · PB using the alternate segment theorem of 7.3, and witness the proof at PT = 6, PA = 4. Then reconcile the proof with the limiting-secant argument: why do both arguments return the same law?',
              solution: [
                'Sol. Triangles PTA and PBT: the angle at P is shared — one angle between the tangent ray and the secant ray serving both triangles.',
                'Angle two: ∠PTA = ∠TBA — the angle between tangent PT and chord TA equals the inscribed angle standing on TA from the alternate segment, 7.3’s theorem applied at its moment of need.',
                'AA closes ΔPTA ~ ΔPBT (T ↔ B, P ↔ P, A ↔ T), giving $\\frac{PT}{PB} = \\frac{PA}{PT}$; cross-multiply: $PT^2 = PA \\cdot PB$.',
                'Witness: with PT = 6 and PA = 4, the law forces $PB = \\frac{36}{4} = 9$ — and the ratio reads $\\frac{6}{9} = \\frac{4}{6} = \\frac{2}{3}$, as the similarity requires.',
                'Reconciliation: the limiting argument shows the product PA · PB never changes as the secant rotates (it is the power), and at the tangent direction the two pieces merge at PT, so the constant product becomes PT · PT. The similarity proof shows the same identity holds at every fixed position, no limit needed. One law, two engines: the limit explains it, the AA proves it.',
                'Hence PT² = PA · PB — witnessed at 6² = 4 · 9 = 36, proved by AA, explained by the limit.',
              ],
              answer: 'PT² = PA · PB by AA on ∠P (shared) and ∠PTA = ∠TBA (alternate segment); witness 6² = 4 · 9 = 36 with ratio 6/9 = 4/6; the limit and the similarity are two engines for one law',
            },
            {
              q: 'The limit audit. (i) Explain why a secant through an external P keeps the product PA · PB as it rotates about P, and what happens to the two pieces at the tangent direction. (ii) Derive the signed power formula from the diameter through an interior point X, and state the full census at radius 5 for d = 3, 5, 13.',
              solution: [
                'Sol. (i) As the secant rotates, its two pieces change — the near piece grows, the far piece shrinks — but Section 2’s product theorem, read outside with signs, fixes their product at the power of P: the rotation moves the pieces, never the product.',
                'At the tangent direction the two cutting points MERGE: near and far become equal, both to PT, so the constant product reads PT · PT — the tangent-secant theorem as a limit, with the tangent the secant of zero spread.',
                '(ii) Interior X at distance d: the diameter through X cuts at signed distances $-(r - d)$ and $+(r + d)$, so the product is $-(r - d)(r + d) = -(r^2 - d^2) = d^2 - r^2$ — the signed power, derived from one chord.',
                'The ⊥ chord confirms it independently: $(-\\sqrt{r^2 - d^2})(+\\sqrt{r^2 - d^2}) = d^2 - r^2$, the 7.1 bisection at work.',
                'Census at r = 5: d = 3 → $9 - 25 = -16$ (inside, negative); d = 5 → $25 - 25 = 0$ (on the circle); d = 13 → $169 - 25 = +144$ (outside, positive, tangent $\\sqrt{144} = 12$).',
                'Hence the product is rotation-invariant, the tangent is its zero-spread case, and the signed power d² − r² reads −16, 0, +144 across the three zones.',
              ],
              answer: 'the product is fixed by the chord theorem (rotation moves pieces, not product); at the tangent both pieces merge at PT; pow = (d − r)(d + r) = d² − r²; census −16 / 0 / +144 at r = 5 for d = 3, 5, 13',
            },
          ],
        },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
