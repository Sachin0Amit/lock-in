import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — deep teal family,   */
/* the chapter-closing seat of RUN 137)                                */
/* ------------------------------------------------------------------ */
const c84 = {
  ink: '#115e59', // primary text — deep teal ink
  mid: '#0d9488', // mid teal — circles, axes
  teal: '#0f766e', // captions, arcs, secondary structure
  amber: '#d97706', // diagonals, motion arrows, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // centres / midpoints / right angles
  green: '#16a34a', // verdicts, bisectors, structure strokes
  panel: '#ccfbf1', // teal tinted fill
  panel2: '#ffedd5', // amber tinted fill
  sep: '#99f6e4', // light separators (bar fills)
  faint: '#5eead4', // faint dots, grids
  white: '#ffffff',
  paper: '#f0fdfa',
}
const f84 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo84 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo84Txt = (
  x: number, y: number, s: string,
  size = 13, color = c84.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f84}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo84Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c84.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo84Dot = (x: number, y: number, color = c84.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo84Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo84RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c84.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo84Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo84Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo84Circ = (cx: number, cy: number, r: number, color = c84.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** equal-length tick marks across a segment at (x, y), segment direction ang (deg) */
const geo84Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 4.5, gap = 5.5): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const vx = -uy, vy = ux
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo84Line(x + ux * o - vx * half, y + uy * o - vy * half, x + ux * o + vx * half, y + uy * o + vy * half, color, 2.2)
  }
  return s
}

const geo84Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the dual witness plate: the 3-4-5 right triangle   */
/* with its incircle (r = 1) AND circumcircle (R = 2.5)                */
/* ------------------------------------------------------------------ */
const geo84DualWitness = (aria: string): string => {
  const parts: string[] = []
  const u = 52, ox = 240, oy = 380
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo84Txt(320, 22, 'THE DUAL WITNESS: ONE 3–4–5 TRIANGLE, TWO CIRCLES', 13, c84.ink, 'middle', '700'))
  // triangle (fill) + sides
  parts.push(geo84Poly([[px(0), py(0)], [px(4), py(0)], [px(0), py(3)]], c84.panel, 0.4, c84.sep, 1.4))
  parts.push(geo84Line(px(0), py(0), px(4), py(0), c84.ink, 3))
  parts.push(geo84Line(px(0), py(0), px(0), py(3), c84.ink, 3))
  parts.push(geo84Line(px(4), py(0), px(0), py(3), c84.ink, 3))
  // circumcircle through A, B, C (centre (2, 1.5), R = 2.5)
  parts.push(geo84Circ(px(2), py(1.5), 2.5 * u, c84.mid, 3))
  // incircle (centre (1, 1), r = 1)
  parts.push(geo84Circ(px(1), py(1), 1 * u, c84.green, 3))
  // tangent points: (1,0) on AB, (0,1) on AC, (1.6, 1.8) on BC
  parts.push(geo84Dot(px(1), py(0), c84.orange, 4))
  parts.push(geo84Dot(px(0), py(1), c84.orange, 4))
  parts.push(geo84Dot(px(1.6), py(1.8), c84.orange, 4))
  // the two centres
  parts.push(geo84Dot(px(1), py(1), c84.green, 5))
  parts.push(geo84Dot(px(2), py(1.5), c84.red, 5))
  parts.push(geo84RA(px(0), py(0), 1, 0, 0, -1, 12, c84.red))
  // labels
  parts.push(geo84Txt(px(0) - 12, py(0) + 16, 'A (0, 0)', 12, c84.ink, 'middle'))
  parts.push(geo84Txt(px(4) + 10, py(0) + 16, 'B (4, 0)', 12, c84.ink, 'middle'))
  parts.push(geo84Txt(px(0) - 12, py(3) - 10, 'C (0, 3)', 12, c84.ink, 'middle'))
  parts.push(geo84Txt(px(1) + 6, py(1) - 8, 'I (1, 1)', 12, c84.green, 'start'))
  parts.push(geo84Txt(px(2) + 8, py(1.5) + 16, 'O (2, 1.5)', 12, c84.red, 'start'))
  parts.push(geo84Txt(296, 404, 'incircle, r = 1', 11.5, c84.green))
  parts.push(geo84Txt(508, 160, 'circumcircle,', 11.5, c84.mid, 'start'))
  parts.push(geo84Txt(508, 176, 'R = 2.5', 11.5, c84.mid, 'start'))
  parts.push(geo84Txt(352, 396, 'AB = 4', 11.5, c84.ink, 'start'))
  parts.push(geo84Txt(228, 292, 'AC = 3', 11.5, c84.ink, 'end'))
  parts.push(geo84Txt(396, 330, 'BC = 5', 11.5, c84.ink, 'start'))
  parts.push(geo84Txt(320, 432, 'inside: tangent to all three sides; around: through all three vertices', 12, c84.teal))
  return geo84Svg(640, 452, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the IV.4 incircle script plate                     */
/* ------------------------------------------------------------------ */
const geo84IncircleScript = (aria: string): string => {
  const parts: string[] = []
  const u = 52, ox = 240, oy = 380
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo84Txt(320, 22, 'EUCLID IV.4 — THE INCIRCLE SCRIPT: BISECT ANY TWO ANGLES', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Poly([[px(0), py(0)], [px(4), py(0)], [px(0), py(3)]], c84.panel, 0.35, c84.sep, 1.4))
  parts.push(geo84Line(px(0), py(0), px(4), py(0), c84.ink, 3))
  parts.push(geo84Line(px(0), py(0), px(0), py(3), c84.ink, 3))
  parts.push(geo84Line(px(4), py(0), px(0), py(3), c84.ink, 3))
  // bisector 1: at A, the line y = x (45°), from A to the hypotenuse
  parts.push(geo84Line(px(0), py(0), px(12 / 7), py(12 / 7), c84.green, 2.4, '7 5'))
  // bisector 2: at B, direction (−3, 1), from B to (0.4, 1.2)
  parts.push(geo84Line(px(4), py(0), px(0.4), py(1.2), c84.green, 2.4, '7 5'))
  // angle marks: the two halves at A and at B
  parts.push(geo84Arc(px(0), py(0), 26, -Math.PI / 2, -Math.PI / 4, c84.green, 2))
  parts.push(geo84Arc(px(0), py(0), 34, -Math.PI / 4, 0, c84.green, 2))
  const bAng = Math.atan2(py(1.2) - py(0), px(0.4) - px(4))
  parts.push(geo84Arc(px(4), py(0), 30, Math.PI, bAng, c84.green, 2))
  parts.push(geo84Arc(px(4), py(0), 38, bAng, Math.PI - Math.atan(3 / 4), c84.green, 2))
  // incenter I (1,1) + the perpendicular drop to AB at (1,0): the inradius
  parts.push(geo84Line(px(1), py(1), px(1), py(0), c84.orange, 2.6))
  parts.push(geo84RA(px(1), py(0), 0, -1, 1, 0, 11, c84.orange))
  parts.push(geo84Circ(px(1), py(1), 1 * u, c84.green, 2.6, '6 5'))
  parts.push(geo84Dot(px(1), py(1), c84.green, 5))
  parts.push(geo84Dot(px(1), py(0), c84.orange, 4))
  parts.push(geo84Txt(px(1) + 8, py(1) - 6, 'I (1, 1)', 12, c84.green, 'start'))
  parts.push(geo84Txt(px(1) + 8, py(0.5) + 4, 'r = 1', 12, c84.orange, 'start'))
  parts.push(geo84Txt(px(0) - 12, py(0) + 16, 'A', 12.5, c84.ink))
  parts.push(geo84Txt(px(4) + 10, py(0) + 16, 'B', 12.5, c84.ink))
  parts.push(geo84Txt(px(0) - 12, py(3) - 10, 'C', 12.5, c84.ink))
  // the numbered script, right column
  const steps: Array<[string, string]> = [
    ['1', 'bisect ∠A'],
    ['2', 'bisect ∠B'],
    ['3', 'I = meet'],
    ['4', 'r = 1'],
  ]
  steps.forEach((st, i) => {
    const y = 96 + i * 44
    parts.push(`<circle cx="540" cy="${y}" r="13" fill="${c84.panel}" stroke="${c84.green}" stroke-width="1.6"/>`)
    parts.push(geo84Txt(540, y + 4, st[0], 12, c84.ink, 'middle', '700'))
    parts.push(geo84Txt(560, y + 4, st[1], 11.5, c84.teal, 'start'))
  })
  parts.push(geo84Txt(320, 430, 'the bisectors of ANY two angles meet at the incenter I (1, 1) — Euclid IV.4', 12, c84.teal))
  parts.push(geo84Txt(320, 452, 'the perpendicular from I to a side is the inradius: r = 1 = K/s (K = 6, s = 6)', 12, c84.teal))
  return geo84Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the IV.5 circumcircle script plate                 */
/* ------------------------------------------------------------------ */
const geo84CircumScript = (aria: string): string => {
  const parts: string[] = []
  const u = 52, ox = 240, oy = 380
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo84Txt(320, 22, 'EUCLID IV.5 — THE CIRCUMCIRCLE SCRIPT: BISECT ANY TWO SIDES', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Poly([[px(0), py(0)], [px(4), py(0)], [px(0), py(3)]], c84.panel, 0.35, c84.sep, 1.4))
  parts.push(geo84Line(px(0), py(0), px(4), py(0), c84.ink, 3))
  parts.push(geo84Line(px(0), py(0), px(0), py(3), c84.ink, 3))
  parts.push(geo84Line(px(4), py(0), px(0), py(3), c84.ink, 3))
  // circumcircle through A, B, C
  parts.push(geo84Circ(px(2), py(1.5), 2.5 * u, c84.mid, 3))
  // bisector 1: perpendicular bisector of AB (the vertical x = 2)
  parts.push(geo84Line(px(2), py(0), px(2), py(-1.1), c84.green, 2.4, '7 5'))
  // bisector 2: perpendicular bisector of AC (the horizontal y = 1.5)
  parts.push(geo84Line(px(0), py(1.5), px(5.1), py(1.5), c84.green, 2.4, '7 5'))
  // right-angle marks at the two midpoints + double ticks on the halves
  parts.push(geo84RA(px(2), py(0), 0, -1, 1, 0, 11, c84.green))
  parts.push(geo84RA(px(0), py(1.5), 1, 0, 0, -1, 11, c84.green))
  parts.push(geo84Tick(px(1), py(0), 0, c84.orange, 2))
  parts.push(geo84Tick(px(3), py(0), 0, c84.orange, 2))
  parts.push(geo84Tick(px(0), py(0.75), 90, c84.orange, 2))
  parts.push(geo84Tick(px(0), py(2.25), 90, c84.orange, 2))
  // circumcentre O and the radius to A
  parts.push(geo84Line(px(2), py(1.5), px(0), py(0), c84.amber, 2.6))
  parts.push(geo84Dot(px(2), py(1.5), c84.red, 5))
  parts.push(geo84Txt(px(2) + 8, py(1.5) + 16, 'O (2, 1.5)', 12, c84.red, 'start'))
  parts.push(geo84Txt(px(1.1), py(0.85), 'R = 2.5', 12, c84.amber, 'middle'))
  parts.push(geo84Txt(px(2), py(0) + 16, 'M₁ (2, 0)', 12, c84.teal))
  parts.push(geo84Txt(px(0) + 10, py(1.5) - 8, 'M₂ (0, 1.5)', 12, c84.teal, 'start'))
  parts.push(geo84Txt(px(0) - 12, py(0) + 16, 'A', 12.5, c84.ink))
  parts.push(geo84Txt(px(4) + 10, py(0) + 16, 'B', 12.5, c84.ink))
  parts.push(geo84Txt(px(0) - 12, py(3) - 10, 'C', 12.5, c84.ink))
  const steps: Array<[string, string]> = [
    ['1', 'bisect AB'],
    ['2', 'bisect AC'],
    ['3', 'O = meet'],
    ['4', 'R = 2.5'],
  ]
  steps.forEach((st, i) => {
    const y = 96 + i * 44
    parts.push(`<circle cx="540" cy="${y}" r="13" fill="${c84.panel}" stroke="${c84.green}" stroke-width="1.6"/>`)
    parts.push(geo84Txt(540, y + 4, st[0], 12, c84.ink, 'middle', '700'))
    parts.push(geo84Txt(560, y + 4, st[1], 11.5, c84.teal, 'start'))
  })
  parts.push(geo84Txt(320, 430, 'the perpendicular bisectors of any two sides meet at the circumcentre O', 12, c84.teal))
  parts.push(geo84Txt(320, 452, 'the circle through A, B, C has R = 2.5 — the shortcut: R = half the hypotenuse', 12, c84.teal))
  return geo84Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — Euler's formula: the OI hinge on the witness       */
/* ------------------------------------------------------------------ */
const geo84Euler = (aria: string): string => {
  const parts: string[] = []
  const u = 52, ox = 240, oy = 380
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo84Txt(320, 22, 'EULER\u2019S FORMULA ON THE WITNESS: OI² = R² − 2Rr', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Poly([[px(0), py(0)], [px(4), py(0)], [px(0), py(3)]], c84.panel, 0.3, c84.sep, 1.4))
  parts.push(geo84Line(px(0), py(0), px(4), py(0), c84.ink, 2.8))
  parts.push(geo84Line(px(0), py(0), px(0), py(3), c84.ink, 2.8))
  parts.push(geo84Line(px(4), py(0), px(0), py(3), c84.ink, 2.8))
  parts.push(geo84Circ(px(2), py(1.5), 2.5 * u, c84.mid, 2.4, '7 6'))
  parts.push(geo84Circ(px(1), py(1), 1 * u, c84.green, 2.4, '7 6'))
  // the OI hinge
  parts.push(geo84Line(px(2), py(1.5), px(1), py(1), c84.amber, 3.4))
  parts.push(geo84Head(px(2), py(1.5), Math.atan2(py(1) - py(1.5), px(1) - px(2)), c84.amber, 8))
  parts.push(geo84Head(px(1), py(1), Math.atan2(py(1.5) - py(1), px(2) - px(1)), c84.amber, 8))
  parts.push(geo84Dot(px(2), py(1.5), c84.red, 5))
  parts.push(geo84Dot(px(1), py(1), c84.green, 5))
  parts.push(geo84Txt(px(2) + 8, py(1.5) - 10, 'O', 12.5, c84.red, 'start'))
  parts.push(geo84Txt(px(1) - 8, py(1) + 14, 'I', 12.5, c84.green, 'end'))
  parts.push(geo84Txt(372, py(1.2), 'OI = 1.1180340', 12, c84.amber, 'start'))
  parts.push(geo84Txt(px(0) - 12, py(0) + 16, 'A', 12.5, c84.ink))
  parts.push(geo84Txt(px(4) + 10, py(0) + 16, 'B', 12.5, c84.ink))
  parts.push(geo84Txt(px(0) - 12, py(3) - 10, 'C', 12.5, c84.ink))
  parts.push(geo84Txt(320, 430, 'Euler: OI² = R² − 2Rr = 6.25 − 5 = 1.25 → OI = 1.1180340 (coordinates agree)', 12, c84.teal))
  parts.push(geo84Txt(320, 452, 'R = 2.5, r = 1; R ≥ 2r with equality iff the triangle is equilateral', 12, c84.teal))
  return geo84Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the hexagon compass walk                           */
/* ------------------------------------------------------------------ */
const geo84Walk = (aria: string): string => {
  const parts: string[] = []
  const cx = 300, cy = 238, R = 150
  const pt = (aDeg: number): [number, number] => [cx + R * Math.cos((aDeg * Math.PI) / 180), cy + R * Math.sin((aDeg * Math.PI) / 180)]
  const V = [-90, -30, 30, 90, 150, 210].map(pt)
  parts.push(geo84Txt(320, 22, 'THE HEXAGON COMPASS WALK: STEP THE RADIUS ROUND THE CIRCLE', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Circ(cx, cy, R, c84.mid, 3))
  parts.push(geo84Poly(V, c84.panel, 0.3, c84.mid, 2.8))
  // two compass arcs showing the stepping (centred at V0 and V1, radius = side = R)
  parts.push(geo84Arc(V[0][0], V[0][1], R, 0.35, 1.2, c84.green, 2, '5 4'))
  parts.push(geo84Arc(V[1][0], V[1][1], R, 1.5, 2.4, c84.green, 2, '5 4'))
  // radius spoke to V0 + central angle mark
  parts.push(geo84Line(cx, cy, V[0][0], V[0][1], c84.amber, 2.6))
  parts.push(geo84Line(cx, cy, V[1][0], V[1][1], c84.ink, 1.8))
  parts.push(geo84Arc(cx, cy, 30, -Math.PI / 2, -Math.PI / 6, c84.teal, 2))
  parts.push(geo84Txt(324, 204, '60°', 11, c84.teal, 'start'))
  parts.push(geo84Dot(cx, cy, c84.red, 4.5))
  V.forEach((v) => parts.push(geo84Dot(v[0], v[1], c84.ink, 4.5)))
  parts.push(geo84Txt(310, 162, 'r = 5', 11.5, c84.amber, 'start'))
  parts.push(geo84Txt(438, 244, 's = r = 5', 11.5, c84.ink, 'start'))
  parts.push(geo84Txt(300, 74, 'P₀', 12, c84.ink))
  parts.push(geo84Txt(446, 158, 'P₁', 12, c84.ink, 'start'))
  parts.push(geo84Txt(446, 326, 'P₂', 12, c84.ink, 'start'))
  parts.push(geo84Txt(300, 408, 'P₃', 12, c84.ink))
  parts.push(geo84Txt(154, 326, 'P₄', 12, c84.ink, 'end'))
  parts.push(geo84Txt(154, 158, 'P₅', 12, c84.ink, 'end'))
  parts.push(geo84Txt(304, 244, 'O', 12, c84.red, 'start'))
  parts.push(geo84Txt(320, 428, 'the compass walk: six radius steps return home — the chord of 60° equals r', 12, c84.teal))
  parts.push(geo84Txt(320, 452, 'hexagon at r = 5: side 5, perimeter 30, area (3√3/2)·25 = 64.9519053', 12, c84.teal))
  return geo84Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the square: two perpendicular diameters            */
/* ------------------------------------------------------------------ */
const geo84Square = (aria: string): string => {
  const parts: string[] = []
  const cx = 300, cy = 238, R = 150
  const pt = (aDeg: number): [number, number] => [cx + R * Math.cos((aDeg * Math.PI) / 180), cy + R * Math.sin((aDeg * Math.PI) / 180)]
  const Q = [-45, 45, 135, 225].map(pt)
  parts.push(geo84Txt(320, 22, 'THE SQUARE: TWO PERPENDICULAR DIAMETERS AT THE CENTRE', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Circ(cx, cy, R, c84.mid, 3))
  parts.push(geo84Poly([Q[0], Q[1], Q[2], Q[3]], c84.panel2, 0.4, c84.amber, 2.8))
  // the two perpendicular diameters through opposite vertices
  parts.push(geo84Line(Q[0][0], Q[0][1], Q[2][0], Q[2][1], c84.ink, 2.6))
  parts.push(geo84Line(Q[1][0], Q[1][1], Q[3][0], Q[3][1], c84.green, 2.4, '7 5'))
  parts.push(geo84RA(cx, cy, 0.707, 0.707, -0.707, 0.707, 13, c84.red))
  parts.push(geo84Dot(cx, cy, c84.red, 4.5))
  Q.forEach((v) => parts.push(geo84Dot(v[0], v[1], c84.ink, 4.5)))
  parts.push(geo84Txt(300, 118, 'side = 5√2 = 7.0710678', 11.5, c84.ink))
  parts.push(geo84Txt(250, 158, '10 = 2r', 11.5, c84.amber))
  parts.push(geo84Txt(304, 244, 'O', 12, c84.red, 'start'))
  parts.push(geo84Txt(320, 428, 'the square build: draw a diameter, bisect it at the centre at right angles', 12, c84.teal))
  parts.push(geo84Txt(320, 452, 'side 5√2 = 7.0710678, diagonal 10 = 2r; the circumscribed square has side 10', 12, c84.teal))
  return geo84Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the equilateral: 120° chords + the R/2 dual        */
/* ------------------------------------------------------------------ */
const geo84Equilateral = (aria: string): string => {
  const parts: string[] = []
  const cx = 300, cy = 246, R = 150
  const pt = (aDeg: number): [number, number] => [cx + R * Math.cos((aDeg * Math.PI) / 180), cy + R * Math.sin((aDeg * Math.PI) / 180)]
  const T = [-90, 30, 150].map(pt)
  parts.push(geo84Txt(320, 22, 'THE EQUILATERAL: 120° CHORDS AND THE R/2 DUAL', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Circ(cx, cy, R, c84.mid, 3))
  parts.push(geo84Poly(T, c84.panel, 0.4, c84.teal, 3))
  T.forEach((v) => parts.push(geo84Line(cx, cy, v[0], v[1], c84.ink, 1.8)))
  parts.push(geo84Arc(cx, cy, 30, -Math.PI / 2, Math.PI / 6, c84.teal, 2))
  parts.push(geo84Arc(cx, cy, 30, Math.PI / 6, (5 * Math.PI) / 6, c84.teal, 2))
  parts.push(geo84Txt(344, 222, '120°', 11, c84.teal, 'start'))
  parts.push(geo84Txt(300, 296, '120°', 11, c84.teal))
  // the height and the dual incircle
  parts.push(geo84Line(300, 96, 300, 321, c84.red, 2, '6 5'))
  parts.push(geo84Dot(300, 321, c84.red, 3.5))
  parts.push(geo84Txt(308, 208, 'height = 7.5', 11.5, c84.red, 'start'))
  parts.push(geo84Circ(cx, cy, 75, c84.green, 2.4, '6 5'))
  parts.push(geo84Txt(300, 192, 'inradius = R/2 = 2.5', 11.5, c84.green))
  parts.push(geo84Dot(cx, cy, c84.red, 4.5))
  parts.push(geo84Txt(304, 250, 'O', 12, c84.red, 'start'))
  T.forEach((v) => parts.push(geo84Dot(v[0], v[1], c84.ink, 4.5)))
  parts.push(geo84Txt(300, 84, 'P₀', 12, c84.ink))
  parts.push(geo84Txt(300, 346, 'side = 5√3 = 8.6602540', 11.5, c84.ink))
  parts.push(geo84Txt(320, 428, 'the equilateral from 120° chords — or every second vertex of the compass walk', 12, c84.teal))
  parts.push(geo84Txt(320, 452, 'area = 75√3/4 = 32.4759526; the dual circles share the centre: inradius = R/2', 12, c84.teal))
  return geo84Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the pentagon: the golden ground (IV.10–11)         */
/* ------------------------------------------------------------------ */
const geo84Pentagon = (aria: string): string => {
  const parts: string[] = []
  const cx = 300, cy = 240, R = 150
  const pt = (aDeg: number): [number, number] => [cx + R * Math.cos((aDeg * Math.PI) / 180), cy + R * Math.sin((aDeg * Math.PI) / 180)]
  const V = [-90, -18, 54, 126, 198].map(pt)
  parts.push(geo84Txt(320, 22, 'THE PENTAGON: THE GOLDEN GROUND (IV.10–11)', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Circ(cx, cy, R, c84.mid, 3))
  parts.push(geo84Poly(V, c84.panel, 0.25, c84.amber, 2.8))
  // the 36-72-72 ground: two diagonals from V0 + the side V2V3
  parts.push(geo84Poly([V[0], V[2], V[3]], c84.panel2, 0.5, c84.sep, 1.4))
  parts.push(geo84Line(V[0][0], V[0][1], V[2][0], V[2][1], c84.amber, 2.6))
  parts.push(geo84Line(V[0][0], V[0][1], V[3][0], V[3][1], c84.amber, 2.6))
  parts.push(geo84Line(V[2][0], V[2][1], V[3][0], V[3][1], c84.green, 2.8))
  // angle marks
  parts.push(geo84Arc(cx, cy, 30, (54 * Math.PI) / 180, (126 * Math.PI) / 180, c84.teal, 2))
  parts.push(geo84Txt(300, 292, '72°', 11, c84.teal))
  parts.push(geo84Txt(300, 140, '36°', 11.5, c84.orange))
  parts.push(geo84Txt(350, 354, '72°', 11.5, c84.orange))
  parts.push(geo84Txt(250, 354, '72°', 11.5, c84.orange))
  V.forEach((v) => parts.push(geo84Dot(v[0], v[1], c84.ink, 4.5)))
  parts.push(geo84Txt(300, 78, 'V₀', 12, c84.ink))
  parts.push(geo84Txt(452, 190, 'V₁', 12, c84.ink, 'start'))
  parts.push(geo84Txt(396, 380, 'V₂', 12, c84.ink))
  parts.push(geo84Txt(204, 380, 'V₃', 12, c84.ink))
  parts.push(geo84Txt(148, 190, 'V₄', 12, c84.ink, 'end'))
  parts.push(geo84Txt(370, 228, '9.5105652', 11.5, c84.amber, 'start'))
  parts.push(geo84Txt(190, 118, 'φ = 1.6180340', 11.5, c84.amber))
  parts.push(geo84Txt(300, 400, 's = 5.8778525', 11.5, c84.green))
  parts.push(geo84Txt(320, 428, 'the golden ground (IV.10): the 36–72–72 triangle — base angles double the apex', 12, c84.teal))
  parts.push(geo84Txt(320, 452, 'diagonal = φ·s = 9.5105652, φ = (1+√5)/2 = 1.6180340 — IV.11 described', 12, c84.teal))
  return geo84Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the 15-gon arc dial                                */
/* ------------------------------------------------------------------ */
const geo84Dial = (aria: string): string => {
  const parts: string[] = []
  const cx = 300, cy = 240, R = 150
  const pt = (aDeg: number, rr = R): [number, number] => [cx + rr * Math.cos((aDeg * Math.PI) / 180), cy + rr * Math.sin((aDeg * Math.PI) / 180)]
  parts.push(geo84Txt(320, 22, 'THE 15-GON ARC DIAL: 60° − 36° = 24°', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Circ(cx, cy, R, c84.mid, 3))
  // the 15-gon outline, faint
  parts.push(geo84Poly(Array.from({ length: 15 }, (_, i) => pt(-i * 24)), c84.paper, 0.0, c84.sep, 1.4))
  // the three spokes: 0°, −36° (decagon), −60° (hexagon)
  parts.push(geo84Line(cx, cy, pt(0)[0], pt(0)[1], c84.ink, 2.2))
  parts.push(geo84Line(cx, cy, pt(-36)[0], pt(-36)[1], c84.ink, 2.2))
  parts.push(geo84Line(cx, cy, pt(-60)[0], pt(-60)[1], c84.ink, 2.2))
  // the arcs: pentagon-halved step 36°, the difference 24°, the hexagon bracket 60°
  parts.push(geo84Arc(cx, cy, R, 0, -Math.PI / 5, c84.green, 5))
  parts.push(geo84Arc(cx, cy, R, -Math.PI / 5, -Math.PI / 3, c84.orange, 5))
  parts.push(geo84Arc(cx, cy, R + 16, 0, -Math.PI / 3, c84.amber, 2.2))
  parts.push(geo84Head(...pt(-60, R + 16), 240, c84.amber, 8))
  parts.push(geo84Txt(pt(-18, R - 26)[0], pt(-18, R - 26)[1] + 4, '36°', 11.5, c84.green))
  parts.push(geo84Txt(pt(-48, R - 26)[0], pt(-48, R - 26)[1] + 4, '24°', 11.5, c84.orange))
  parts.push(geo84Txt(pt(-30, R + 30)[0], pt(-30, R + 30)[1] + 4, '60°', 11.5, c84.amber))
  // the 15 vertex dots
  Array.from({ length: 15 }, (_, i) => pt(-i * 24)).forEach((v, i) =>
    parts.push(geo84Dot(v[0], v[1], i === 0 ? c84.orange : i === 2 ? c84.green : i === 3 ? c84.orange : c84.faint, i % 6 === 0 ? 4.5 : 3)))
  parts.push(geo84Dot(cx, cy, c84.red, 4.5))
  parts.push(geo84Txt(320, 428, 'Euclid IV.16: hexagon step minus decagon step — 60° − 36° = 24° = 360°/15', 12, c84.teal))
  parts.push(geo84Txt(320, 452, 'the 15-gon at r = 5: side 2·5·sin 12° = 2.0791169 — both steps constructible', 12, c84.teal))
  return geo84Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — Exercise 12: the full 3-4-5 build + Euler      */
/* ------------------------------------------------------------------ */
const geo84SolBuild = (aria: string): string => {
  const parts: string[] = []
  const u = 52, ox = 240, oy = 380
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo84Txt(320, 22, 'THE 3–4–5 BUILD, SOLVED: BOTH CIRCLES AND THE EULER CHECK', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Poly([[px(0), py(0)], [px(4), py(0)], [px(0), py(3)]], c84.panel, 0.35, c84.sep, 1.4))
  parts.push(geo84Line(px(0), py(0), px(4), py(0), c84.ink, 2.8))
  parts.push(geo84Line(px(0), py(0), px(0), py(3), c84.ink, 2.8))
  parts.push(geo84Line(px(4), py(0), px(0), py(3), c84.ink, 2.8))
  parts.push(geo84Circ(px(2), py(1.5), 2.5 * u, c84.mid, 2.6))
  parts.push(geo84Circ(px(1), py(1), 1 * u, c84.green, 2.6))
  parts.push(geo84Line(px(2), py(1.5), px(1), py(1), c84.amber, 3))
  parts.push(geo84Dot(px(2), py(1.5), c84.red, 5))
  parts.push(geo84Dot(px(1), py(1), c84.green, 5))
  parts.push(geo84Dot(px(1), py(0), c84.orange, 4))
  parts.push(geo84Dot(px(0), py(1), c84.orange, 4))
  parts.push(geo84Dot(px(1.6), py(1.8), c84.orange, 4))
  parts.push(geo84RA(px(0), py(0), 1, 0, 0, -1, 12, c84.red))
  parts.push(geo84Txt(292, 306, 'r = 1', 11.5, c84.green))
  parts.push(geo84Txt(352, 288, 'R = 2.5', 11.5, c84.mid, 'start'))
  parts.push(geo84Txt(372, 340, 'OI = 1.1180340', 11.5, c84.amber, 'start'))
  parts.push(geo84Txt(px(0) - 12, py(0) + 16, 'A (0, 0)', 12, c84.ink))
  parts.push(geo84Txt(px(4) + 10, py(0) + 16, 'B (4, 0)', 12, c84.ink))
  parts.push(geo84Txt(px(0) - 12, py(3) - 10, 'C (0, 3)', 12, c84.ink))
  parts.push(geo84Txt(320, 406, 'Exercise 12 solved: incircle r = 1 at I (1, 1); circumcircle R = 2.5 at O (2, 1.5)', 12, c84.teal))
  parts.push(geo84Txt(320, 428, 'Euler check: OI² = 6.25 − 5 = 1.25 and the coordinates give √1.25 = 1.1180340', 12, c84.teal))
  return geo84Svg(640, 446, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — Exercise 10: the walk computed                 */
/* ------------------------------------------------------------------ */
const geo84SolWalk = (aria: string): string => {
  const parts: string[] = []
  const cx = 300, cy = 228, R = 150
  const pt = (aDeg: number, rr = R): [number, number] => [cx + rr * Math.cos((aDeg * Math.PI) / 180), cy + rr * Math.sin((aDeg * Math.PI) / 180)]
  const V = [-90, -30, 30, 90, 150, 210].map((a) => pt(a))
  parts.push(geo84Txt(320, 22, 'THE HEXAGON WALK, SOLVED AT r = 5', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Circ(cx, cy, R, c84.mid, 3))
  parts.push(geo84Poly(V, c84.panel, 0.3, c84.mid, 2.8))
  V.forEach((v) => parts.push(geo84Line(cx, cy, v[0], v[1], c84.faint, 1.6)))
  const nums = ['1', '2', '3', '4', '5', '6']
  nums.forEach((n, i) => {
    const p = pt(-90 - i * 60 - 30, R - 24)
    parts.push(geo84Txt(p[0], p[1] + 4, n, 12, c84.teal, 'middle', '700'))
  })
  parts.push(geo84Dot(cx, cy, c84.red, 4.5))
  V.forEach((v) => parts.push(geo84Dot(v[0], v[1], c84.ink, 4.5)))
  parts.push(geo84Txt(438, 232, 'side = 5', 11.5, c84.ink, 'start'))
  parts.push(geo84Txt(310, 156, 'r = 5', 11.5, c84.amber, 'start'))
  parts.push(geo84Txt(320, 406, 'Exercise 10 solved: six radius steps of 5 — every chord of 60° equals r', 12, c84.teal))
  parts.push(geo84Txt(320, 428, 'perimeter 30; area (3√3/2)·25 = 64.9519053; apothem 5·cos30° = 4.3301270', 12, c84.teal))
  return geo84Svg(640, 446, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — Exercise 9: the arc trick                      */
/* ------------------------------------------------------------------ */
const geo84SolDial = (aria: string): string => {
  const parts: string[] = []
  const cx = 300, cy = 218, R = 138
  const pt = (aDeg: number, rr = R): [number, number] => [cx + rr * Math.cos((aDeg * Math.PI) / 180), cy + rr * Math.sin((aDeg * Math.PI) / 180)]
  parts.push(geo84Txt(320, 22, 'THE ARC TRICK, SOLVED: 60° − 36° = 24° = 360°/15', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Circ(cx, cy, R, c84.mid, 3))
  parts.push(geo84Poly(Array.from({ length: 15 }, (_, i) => pt(-i * 24)), c84.paper, 0.0, c84.sep, 1.4))
  parts.push(geo84Line(cx, cy, pt(0)[0], pt(0)[1], c84.ink, 2.2))
  parts.push(geo84Line(cx, cy, pt(-36)[0], pt(-36)[1], c84.ink, 2.2))
  parts.push(geo84Line(cx, cy, pt(-60)[0], pt(-60)[1], c84.ink, 2.2))
  parts.push(geo84Arc(cx, cy, R, 0, -Math.PI / 5, c84.green, 5))
  parts.push(geo84Arc(cx, cy, R, -Math.PI / 5, -Math.PI / 3, c84.orange, 5))
  parts.push(geo84Txt(pt(-18, R - 24)[0], pt(-18, R - 24)[1] + 4, '36°', 11.5, c84.green))
  parts.push(geo84Txt(pt(-48, R - 24)[0], pt(-48, R - 24)[1] + 4, '24°', 11.5, c84.orange))
  Array.from({ length: 15 }, (_, i) => pt(-i * 24)).forEach((v, i) =>
    parts.push(geo84Dot(v[0], v[1], i === 0 ? c84.orange : i === 2 ? c84.green : c84.faint, 3)))
  parts.push(geo84Dot(cx, cy, c84.red, 4.5))
  parts.push(geo84Txt(436, 330, '60° − 36° = 24°', 11.5, c84.orange, 'start'))
  parts.push(geo84Txt(320, 400, 'Exercise 9 solved: the hexagon 60° minus the decagon 36° leaves the 15-gon 24°', 12, c84.teal))
  parts.push(geo84Txt(320, 422, 'the step repeats 15 times round the circle; side 2·5·sin 12° = 2.0791169 at r = 5', 12, c84.teal))
  return geo84Svg(640, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — Exercise 7: the fresh 13-14-15 check           */
/* ------------------------------------------------------------------ */
const geo84SolFresh = (aria: string): string => {
  const parts: string[] = []
  const u = 24, ox = 100, oy = 330
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo84Txt(320, 22, 'THE FRESH WITNESS 13–14–15: s = 21, K = 84, r = 4', 13, c84.ink, 'middle', '700'))
  parts.push(geo84Poly([[px(0), py(0)], [px(14), py(0)], [px(5), py(12)]], c84.panel, 0.35, c84.sep, 1.4))
  parts.push(geo84Line(px(0), py(0), px(14), py(0), c84.ink, 2.8))
  parts.push(geo84Line(px(0), py(0), px(5), py(12), c84.ink, 2.8))
  parts.push(geo84Line(px(14), py(0), px(5), py(12), c84.ink, 2.8))
  parts.push(geo84Line(px(5), py(12), px(5), py(0), c84.faint, 1.6, '5 4'))
  parts.push(geo84Circ(px(6), py(4), 4 * u, c84.green, 2.6))
  parts.push(geo84Line(px(6), py(4), px(6), py(0), c84.red, 2.4))
  parts.push(geo84Dot(px(6), py(4), c84.green, 5))
  parts.push(geo84Txt(px(6) + 12, py(4) - 14, 'I (6, 4)', 12, c84.green, 'start'))
  parts.push(geo84Txt(px(6) + 10, py(2) + 4, 'r = 4', 12, c84.red, 'start'))
  parts.push(geo84Txt(px(5) - 10, py(12) - 8, 'C (5, 12)', 12, c84.ink, 'start'))
  parts.push(geo84Txt(px(0) - 12, py(0) + 16, 'A (0, 0)', 12, c84.ink))
  parts.push(geo84Txt(px(14) + 6, py(0) + 16, 'B (14, 0)', 12, c84.ink, 'middle'))
  parts.push(geo84Txt(px(7), py(0) + 16, 'AB = 14', 11.5, c84.ink))
  parts.push(geo84Txt(px(2.5) - 10, py(6) + 4, 'AC = 13', 11.5, c84.ink, 'end'))
  parts.push(geo84Txt(px(9.5) + 10, py(6) + 4, 'BC = 15', 11.5, c84.ink, 'start'))
  parts.push(geo84Txt(px(5) - 8, py(6) + 4, 'h = 12', 11.5, c84.teal, 'end'))
  parts.push(geo84Txt(320, 384, 'Exercise 7 solved: s = 21, K = √(21·8·7·6) = √7056 = 84, r = K/s = 4', 12, c84.teal))
  parts.push(geo84Txt(320, 406, 'the incenter (6, 4) sits at distance 4 from all three sides — verified', 12, c84.teal))
  return geo84Svg(640, 424, aria, parts)
}

export const lessonGeo804: Lesson = {
  id: 'geo-inscribed-circumscribed-and-the-regular-polygons',
  number: '8.4',
  title: 'Inscribed, Circumscribed and the Regular Polygons',
  concepts: ['incircle', 'circumcircle', 'incenter', 'circumcentre', 'compass walk', 'regular polygon', 'constructible n-gon', '15-gon arc trick'],
  objectives: [
    'Construct the incircle of any triangle (Euclid IV.4) and its circumcircle (IV.5), naming the incenter and circumcentre and their radii',
    'Cross-check every construction by formula: the inradius $r = K/s$ and the right-triangle circumradius $R = c/2$ (Thales)',
    'Verify Euler\u2019s formula $OI^2 = R^2 - 2Rr$ on coordinates and state Euler\u2019s inequality $R \\ge 2r$ with its equality case',
    'Inscribe the regular hexagon by the compass walk, the square by two perpendicular diameters, the equilateral by 120° chords, and the pentagon on the golden ground',
    'Run the side engine $s = 2r\\sin(180°/n)$ for $n = 3, \\dots, 8$ and its area partner, with exact radical forms where they exist',
    'Execute the 15-gon arc trick ($60° - 36° = 24°$) and recite the constructible census $n = 2^a \\times$ distinct Fermat primes',
  ],
  prerequisites: ['geo-tangents-and-similar-figures-by-construction', 'geo-angles-in-a-circle-centre-circumference-segment', 'geo-chords-and-arcs-the-first-circle-theorems', 'geo-polygons-vertex-side-angle-sums-convexity'],
  sources: ['geo-ch08-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the two circle-contact problems                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The two circle-contact problems' },
    {
      kind: 'para',
      text: 'This chapter has been one long rehabilitation of the two oldest tools in mathematics. The ruler draws the line through two points; the compass copies one distance to another place. Lesson 8.1 used both to build $\\sqrt{5}$ and, with it, the golden ratio $\\varphi$; Lesson 8.2 constructed tangents and put similar figures to work; Lesson 8.3 read the angles that a circle hands out to its chords and vertices. Now the chapter closes with the two problems Euclid placed at the very gate of Book IV, and they are mirror images of each other. Given a triangle, construct the circle that sits INSIDE it, tangent to all three sides. Given the same triangle, construct the circle that sits AROUND it, passing through all three vertices. One circle touches the sides; the other touches the vertices. One lives at a point equidistant from sides; the other at a point equidistant from vertices. Everything in this lesson — every construction, every formula, every pinned decimal — hangs on that single contrast.',
    },
    {
      kind: 'para',
      text: 'As everywhere in this chapter, we run the theory on a witness before we prove anything: the 3-4-5 right triangle with $A = (0, 0)$, $B = (4, 0)$, $C = (0, 3)$ — the same triangle that carried Lesson 7.1\u2019s chord machine, wearing new clothes. Its semiperimeter is $s = (3 + 4 + 5)/2 = 6$ and its area is $K = \\tfrac{1}{2} \\cdot 4 \\cdot 3 = 6$. The circle inside has radius $r = K/s = 6/6 = 1$, and its centre — the incenter — sits at $I = (1, 1)$: one unit from the leg $AB$ along $y = 0$, one unit from the leg $AC$ along $x = 0$, and — this is the part to check — exactly one unit from the hypotenuse too, since the line $BC$ is $3x + 4y = 12$ and $|3 \\cdot 1 + 4 \\cdot 1 - 12|/5 = 5/5 = 1$. The circle around has the hypotenuse\u2019s midpoint $O = (2, 1.5)$ as its centre — the circumcentre — and radius $R = 2.5$, with $OA = OB = OC = 2.5$: Thales again, the right angle\u2019s private privilege.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the dual witness plate. The 3-4-5 right triangle A(0,0), B(4,0), C(0,3) carries both circles at once: the incircle, centre I(1,1), radius 1, tangent to all three sides (orange dots at the three touch points), and the circumcircle, centre O(2,1.5), radius 2.5, through the three vertices. The right angle at A is marked.',
      svg: geo84DualWitness('The 3-4-5 right triangle with vertices A at the origin, B at (4, 0) and C at (0, 3), carrying two circles: a green incircle of radius 1 centred at (1, 1) tangent to all three sides, and a teal circumcircle of radius 2.5 centred at (2, 1.5) passing through all three vertices.'),
    },
    {
      kind: 'para',
      text: 'Read Figure F1 slowly, because the whole lesson is a commentary on it. The green circle nests in the corner at $A$, kissing both legs and slipping under the hypotenuse — and it fits so perfectly that the gap to each side is the same one unit everywhere. The larger circle swells outward until it catches all three corners, and because the triangle is right-angled its centre lands exactly halfway along the hypotenuse, the Thales position from Lesson 8.3. Two centres, then, in one small triangle: $I = (1, 1)$ and $O = (2, 1.5)$. They are not the same point, and they are not related by accident — by the end of Section 4 we will know their distance to seven decimal places: $OI = 1.1180340$, forced by a formula Euler found that links the two radii $R = 2.5$ and $r = 1$ in one stroke.',
    },
    {
      kind: 'para',
      text: 'The pairing has a grammar worth fixing now. A circle tangent to all three sides of a triangle is the triangle\u2019s incircle, and its centre is the incenter — the point where the three ANGLE bisectors meet. A circle through all three vertices is the circumcircle, and its centre is the circumcentre — the point where the three PERPENDICULAR bisectors of the sides meet. Note the objects the two centres measure distance to: the incenter is a sides-point, the circumcentre is a vertices-point. Almost every error in this topic is a lapse of that grammar — bisecting sides when you want the incenter, or bisecting angles when you want the circumcentre — so the lesson will keep repeating the pairing until it is reflex.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Incircle, circumcircle, and their centres',
      text: 'The incircle of a triangle is the circle tangent to all three sides; its centre, the incenter, is the common point of the three internal angle bisectors, and its radius is the inradius $r$. The circumcircle is the circle through all three vertices; its centre, the circumcentre, is the common point of the three perpendicular bisectors of the sides, and its radius is the circumradius $R$. The incenter always lies inside the triangle; the circumcentre lies inside for an acute triangle, at the midpoint of the hypotenuse for a right triangle, and outside for an obtuse one.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why Book IV opens here',
      text: 'Euclid\u2019s Book IV is the book of inscribing and circumscribing — of fitting circles to polygons and polygons to circles — and its first four propositions set the pattern for everything this chapter has done: IV.4 constructs the incircle by bisecting angles; IV.5 constructs the circumcircle by bisecting sides. Both scripts are two-line constructions: find a point equidistant from the right objects, then set the compass to the right distance. The rest of Book IV — the regular triangle, square, pentagon, hexagon and, at the end, the famous 15-gon — is the same discipline pointed at a circle instead of a triangle, which is exactly where Sections 5 and 6 take it.',
    },
    {
      kind: 'para',
      text: 'Here is the route. Section 2 runs the incircle script (IV.4) step by step on the witness and proves the one fact that makes it work — that the bisectors meet at a point equidistant from all three sides — then installs the checking formula $r = K/s$. Section 3 runs the circumcircle script (IV.5), proves its equidistance fact the same way, and harvests the right-triangle shortcut. Section 4 states and verifies Euler\u2019s formula $OI^2 = R^2 - 2Rr$, the hinge that connects the two centres, with its honest inequality $R \\ge 2r$. Section 5 turns to the circle itself and inscribes the regular polygons: the hexagon by the compass walk, the square by two perpendicular diameters, the equilateral by 120° chords, the pentagon on the golden ground of Lesson 8.1 — all governed by one side engine, $s = 2r\\sin(180°/n)$, tabulated for $n = 3$ to $8$. Section 6 executes the 15-gon arc trick and faces the constructible census, including what CANNOT be built. Section 7 closes the chapter and hands its tools forward. Every printed number — every $1.1180340$, every $64.9519053$, every $51.4285714°$ — was recomputed by this lesson\u2019s verification engine before the prose was allowed to stand.',
    },
    {
      kind: 'para',
      text: 'One commitment before the constructions begin, because this chapter has made it every lesson and makes it again: a construction is only as good as its check. Every circle this lesson builds is verified twice — once by the Euclid script that produces it, once by an independent formula ($r = K/s$ for the incircle, $R = c/2$ for the right triangle\u2019s circumcircle, $s = 2r\\sin(180°/n)$ for the regulars) that must agree with it to every printed decimal. Where the two disagree, the arithmetic wins and the figure is redrawn. That double bookkeeping is not pedantry; it is the working habit of every geometer who has ever had to trust a drawing.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'incircle', def: 'The circle tangent to all three sides of a triangle; constructed by Euclid IV.4. On the witness: centre (1, 1), radius 1.' },
        { term: 'incenter', def: 'The incircle\u2019s centre — the common point of the three internal angle bisectors, equidistant from all three SIDES. Always inside the triangle.' },
        { term: 'circumcircle', def: 'The circle through all three vertices of a triangle; constructed by Euclid IV.5. On the witness: centre (2, 1.5), radius 2.5.' },
        { term: 'circumcentre', def: 'The circumcircle\u2019s centre — the common point of the three perpendicular bisectors of the sides, equidistant from all three VERTICES. Inside for acute triangles, on the hypotenuse\u2019s midpoint for right triangles, outside for obtuse ones.' },
        { term: 'inradius r', def: 'The incircle\u2019s radius; the check formula is r = K/s (area over semiperimeter). Witness: 6/6 = 1. Fresh drill: 84/21 = 4 for the 13-14-15 triangle.' },
        { term: 'circumradius R', def: 'The circumcircle\u2019s radius; for a right triangle R = c/2, half the hypotenuse (Thales). Witness: 5/2 = 2.5.' },
        { term: 'compass walk', def: 'The hexagon construction: step the raw radius round the circle six times; each chord of 60° equals r, and the sixth step lands home.' },
        { term: 'regular polygon', def: 'A polygon with all sides and all angles equal; inscribing one in radius r is governed by the side engine s = 2r·sin(180°/n).' },
        { term: 'constructible n-gon', def: 'A regular n-gon the ruler and compass can build: n = 2^a times a product of DISTINCT Fermat primes (3, 5, 17, 257, 65537). The heptagon, 51.4285714° to a side-step, is not one.' },
        { term: '15-gon arc trick', def: 'Euclid IV.16: the hexagon\u2019s 60° arc minus the decagon\u2019s 36° arc leaves 24° = 360°/15 — the 15-gon built by subtracting two constructions.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 2. the incircle construction (IV.4)                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The incircle construction (Euclid IV.4)' },
    {
      kind: 'para',
      text: 'The script that builds the circle inside is Euclid\u2019s fourth proposition of Book IV, and it is short enough to carry in your head. Step i: bisect ANY two angles of the triangle — say the angle at $A$ and the angle at $B$ — with the standard compass-and-straightedge bisection of Lesson 8.2. Step ii: the two bisectors meet at a point $I$ (two straight lines that are not parallel cannot help meeting). Step iii: drop the perpendicular from $I$ to any one side; its length is the inradius $r$. Step iv: draw the circle centred at $I$ with radius $r$ — the claim is that this circle is tangent to all THREE sides, not just the one you measured. The whole burden of the proof is step iv\u2019s promise, and the promise is kept by a single word: equidistant.',
    },
    {
      kind: 'para',
      text: 'Run the script on the witness and watch every step land on a whole number. The angle at $A$ is the right angle between the legs, so its bisector is the line $y = x$ at $45°$ to each axis. The angle at $B$ is the $\\arctan(3/4) = 36.8698976°$ corner of the 3-4-5 triangle; its bisector leaves $B$ in the direction $(-3, 1)$, because the two arms of the bisector are the unit vectors along $BA$ and $BC$, and $(-1, 0) + (-0.8, 0.6) = (-1.8, 0.6)$ points along $(-3, 1)$. The line $y = x$ and the line from $B = (4, 0)$ along $(-3, 1)$ — parametrically $(4 - 3t,\\ t)$ — meet where $t = 4 - 3t$, that is $t = 1$: the point $(1, 1)$. Drop the perpendicular to the leg $AB$ (the line $y = 0$): the foot is $(1, 0)$ and the length is exactly $1$. The construction has produced $I = (1, 1)$ and $r = 1$ with nothing but bisecting, crossing and dropping — no area formula anywhere in sight.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the IV.4 script plate. The bisector of the right angle at A is the line y = x; the bisector of the 36.8698976° angle at B runs in the direction (−3, 1); they cross at I(1,1), and the perpendicular from I to leg AB meets it at (1,0) with length r = 1. The numbered tags on the right follow the four steps of the Euclid script.',
      svg: geo84IncircleScript('Construction plate for the incircle of the 3-4-5 triangle: dashed green angle bisectors from A and from B crossing at the incenter I (1, 1), an orange perpendicular dropped from I to the leg AB of length 1 marked r, right-angle marks, and the four numbered script steps in circles on the right.'),
    },
    {
      kind: 'derivation',
      title: 'Why the bisectors meet at a point equidistant from all three sides',
      statement: 'Claim: the intersection of the bisectors of ANY two angles of a triangle is equidistant from all three sides — so the circle centred there with that common distance is tangent to the third side as well, and it is the incircle. The argument is a chain of two equidistance facts, one per bisector.',
      steps: [
        {
          label: 'The angle-bisector locus',
          formula: 'd(P, AB) = d(P, AC) \\quad \\text{for } P \\text{ on the bisector of } \\angle A',
          explanation: 'The one fact this proof rents from the tangent lesson: a point on the bisector of an angle is exactly the points equidistant from the two arms of that angle. (Reflect across the bisector: each arm maps onto the other, and reflection preserves distance to the reflecting line — so the two distances are equal, and conversely equal distances force the point onto the bisector.)',
        },
        {
          label: 'First bisector',
          explanation: 'Since $I$ lies on the bisector of the angle at $A$, the distance from $I$ to side $AB$ equals the distance from $I$ to side $AC$. On the witness: $d(I, AB) = 1$ (the drop to $y = 0$) and $d(I, AC) = 1$ (the drop to $x = 0$) — equal, as promised.',
        },
        {
          label: 'Second bisector',
          explanation: 'Since the same point $I$ lies on the bisector of the angle at $B$, the distance from $I$ to side $BA$ equals the distance from $I$ to side $BC$. The side $BA$ is the side $AB$ again — so the chain closes: $d(I, AB) = d(I, AC)$ and $d(I, AB) = d(I, BC)$ force all three to be equal.',
        },
        {
          label: 'Tangency of the third side',
          explanation: 'Let the common distance be $r$. The circle centred at $I$ with radius $r$ touches $AB$ and $AC$ by construction; and it touches $BC$ too, because the perpendicular from $I$ to $BC$ has length exactly $r$ — the radius meets that side at a right angle at its one common point, which is what tangency means (the tangent lesson\u2019s own criterion). On the witness: $d(I, BC) = |3 \\cdot 1 + 4 \\cdot 1 - 12|/5 = 1 = r$, the third orange dot of Figure F1.',
        },
        {
          label: 'Uniqueness',
          explanation: 'Any incircle\u2019s centre must be equidistant from all three sides; but the locus equidistant from $AB$ and $AC$ IS the bisector of $\\angle A$, and the locus equidistant from $AB$ and $BC$ IS the bisector of $\\angle B$ — so the centre must lie on both bisectors, at their one crossing. The circle the script draws is therefore the only one.',
        },
      ],
      result: 'The three angle bisectors of a triangle meet at one point, the incenter, which is equidistant from all three sides; the circle of that radius centred there is the incircle, tangent to every side. This is Euclid IV.4 — and ANY two angles suffice, which is why the script never has to run twice.',
    },
    {
      kind: 'para',
      text: 'The construction is now honest, but a construction without an independent check is a drawing without a receipt — so the lesson installs the checker it will use for the rest of the chapter. If the triangle has area $K$ and semiperimeter $s$ (half the perimeter, the sum of the three sides over two), the inradius is $r = K/s$. The reason is a dissection you can do in your head: join the incenter to the three vertices and the triangle falls into three smaller triangles, each with base one side of the original and height exactly $r$ (the perpendicular from $I$ to that side). The areas add: $K = \\tfrac{1}{2} a r + \\tfrac{1}{2} b r + \\tfrac{1}{2} c r = \\tfrac{1}{2}(a + b + c)\\,r = s\\,r$, and dividing by $s$ gives the formula. On the witness: $K = 6$, $s = 6$, so $r = 6/6 = 1$ — the same one unit the compass produced, from arithmetic the compass never touched.',
    },
    {
      kind: 'formula',
      name: 'The inradius check: r = K/s',
      latex: 'r = \\frac{K}{s}, \\qquad s = \\tfrac{1}{2}(a + b + c)',
      note: 'K is the area, s the semiperimeter — the dissection into three height-r triangles is the whole proof. Witness: K = 6, s = 6, r = 1.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the incircle of the witness, built and checked',
      steps: [
        'Sol. Build first, check second. The angle at $A$ is the right angle between the legs, so its bisector is $y = x$; the angle at $B$ has arms along $(-1, 0)$ and $(-0.8, 0.6)$, so its bisector runs from $B = (4, 0)$ in the direction $(-3, 1)$.',
        'The bisectors meet: the line $y = x$ meets $(4 - 3t,\\ t)$ where $t = 4 - 3t$, so $t = 1$ and $I = (1, 1)$ — the incenter, produced by construction alone.',
        'Drop the perpendicular from $I$ to the leg $AB$ (the line $y = 0$): the foot is $(1, 0)$ and the inradius is $r = 1$.',
        'Now the independent check by the side-distance formula: the hypotenuse $BC$ is the line $3x + 4y = 12$, so $d(I, BC) = |3 \\cdot 1 + 4 \\cdot 1 - 12|/5 = |{-5}|/5 = 1$ — the same unit, to the third side the construction never measured.',
        'Arithmetic check by $r = K/s$: legs $3$ and $4$ give $K = \\tfrac{1}{2} \\cdot 3 \\cdot 4 = 6$; sides $3, 4, 5$ give $s = 6$; so $r = 6/6 = 1$. Three routes, one radius.',
      ],
      answer: 'incenter $I = (1, 1)$; inradius $r = 1$ — by construction, by side-distance, and by $r = K/s$',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style drill: the fresh-triangle check (13-14-15)',
      text: 'Examiners love $r = K/s$ because it tests two skills at once — Heron\u2019s area and the semiperimeter bookkeeping. Worked example, exam-style: for the triangle of sides $13, 14, 15$, the semiperimeter is $s = 42/2 = 21$, and Heron\u2019s formula (from Chapter 9\u2019s toolkit, used here as a checker) gives $K = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = \\sqrt{7056} = 84$. So $r = K/s = 84/21 = 4$. The numbers were verified in this lesson\u2019s engine before printing — and Exercise 7 asks you to reproduce them step by step, then confirm the incenter\u2019s side-distances directly, as the witness figure there shows.',
    },
    {
      kind: 'para',
      text: 'One caution about the script\u2019s freedom. ANY two angles work — the bisectors of $\\angle A$ and $\\angle B$, or $\\angle B$ and $\\angle C$, or $\\angle C$ and $\\angle A$ — and all three pairs meet at the same incenter. The freedom is real, not decorative: it means a damaged or ambiguous figure can be rebuilt from whichever two angles are cleanest to bisect, and it means the third bisector is a free checker. If your construction is honest, the third bisector (the one you never drew) will pass through your $I$ exactly; if it misses, one of your bisections slipped, and the error is caught before it propagates. Classical draughtsmen kept that habit for two thousand years; the verification harness of this lesson keeps it today.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the circumcircle construction (IV.5)                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The circumcircle construction (Euclid IV.5)' },
    {
      kind: 'para',
      text: 'The mirror script builds the circle around. Euclid\u2019s fifth proposition of Book IV, in the same four steps with the objects swapped: Step i — bisect any two SIDES at right angles (the perpendicular-bisector construction, the same one that found the centre of a chord in Lesson 7.1). Step ii — the two bisectors meet at a point $O$. Step iii — the distance from $O$ to any vertex is the circumradius $R$. Step iv — the circle centred at $O$ with radius $R$ passes through all THREE vertices. Again the burden is the third promise, and again one word keeps it: equidistant — but this time from vertices, not sides.',
    },
    {
      kind: 'para',
      text: 'On the witness, both bisectors are one-liners. The side $AB$ runs horizontally from $(0, 0)$ to $(4, 0)$, so its perpendicular bisector is the vertical line $x = 2$ (midpoint $M_1 = (2, 0)$). The side $AC$ runs vertically from $(0, 0)$ to $(0, 3)$, so its perpendicular bisector is the horizontal line $y = 1.5$ (midpoint $M_2 = (0, 1.5)$). They cross at $O = (2, 1.5)$ — and the radius test is a single Pythagoras: $OA = \\sqrt{2^2 + 1.5^2} = \\sqrt{4 + 2.25} = \\sqrt{6.25} = 2.5$. The other vertices come free: $OB = \\sqrt{(4-2)^2 + (0-1.5)^2} = \\sqrt{6.25} = 2.5$ and $OC = \\sqrt{(0-2)^2 + (3-1.5)^2} = \\sqrt{6.25} = 2.5$. All three at $2.5$; the circle of radius $2.5$ centred at $(2, 1.5)$ is the circumcircle.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the IV.5 script plate. The perpendicular bisector of AB is the vertical line x = 2 through M₁(2, 0); the perpendicular bisector of AC is the horizontal line y = 1.5 through M₂(0, 1.5); they meet at O(2, 1.5), and the arc through A gives R = 2.5. Double ticks mark the bisected halves of both sides.',
      svg: geo84CircumScript('Construction plate for the circumcircle of the 3-4-5 triangle: dashed green perpendicular bisectors of sides AB and AC meeting at the circumcentre O (2, 1.5), the circumcircle through the three vertices, double tick marks on the bisected halves, right-angle marks at the midpoints, and the radius to A labelled 2.5.'),
    },
    {
      kind: 'derivation',
      title: 'Why the perpendicular bisectors meet at a point equidistant from all vertices',
      statement: 'Claim: the intersection of the perpendicular bisectors of any two sides of a triangle is equidistant from all three vertices — so the circle centred there through two vertices passes through the third, and it is the circumcircle. The argument is again a chain, now over the side-bisector locus.',
      steps: [
        {
          label: 'The perpendicular-bisector locus',
          formula: '|PA| = |PB| \\quad \\text{for } P \\text{ on the bisector of } AB',
          explanation: 'The locus fact rented from Lesson 7.1 (proved there by SSS congruence): a point on the perpendicular bisector of a segment is exactly the points equidistant from the segment\u2019s two endpoints.',
        },
        {
          label: 'First bisector',
          explanation: 'Since $O$ lies on the perpendicular bisector of side $AB$: $OA = OB$. On the witness: the vertical line $x = 2$ puts $O = (2, 1.5)$ at distance $\\sqrt{6.25} = 2.5$ from both $A$ and $B$.',
        },
        {
          label: 'Second bisector',
          explanation: 'Since the same point $O$ lies on the perpendicular bisector of side $AC$: $OA = OC$. The chain closes exactly as it did for the incenter, with vertices in place of sides: $OA = OB$ and $OA = OC$ force all three equal.',
        },
        {
          label: 'The third vertex rides free',
          explanation: 'Let the common distance be $R$. The circle centred at $O$ with radius $R$ passes through $A$ and $B$ by construction — and through $C$ automatically, because $OC = R$ was forced by the second bisector, not measured separately. Nothing about $C$ was assumed beyond being a vertex.',
        },
        {
          label: 'Uniqueness',
          explanation: 'A circumcentre must be equidistant from all three vertices; the locus equidistant from $A$ and $B$ is the bisector of $AB$, and from $A$ and $C$ the bisector of $AC$ — so the centre must lie on both, at their one crossing. Two non-parallel lines meet once; the circumcircle is unique, as a circle through three non-collinear points must be.',
        },
      ],
      result: 'The three perpendicular bisectors of a triangle\u2019s sides meet at one point, the circumcentre, equidistant from all three vertices; the circle of that radius centred there is the circumcircle. This is Euclid IV.5 — the 7.1 bisector fact, cashed.',
    },
    {
      kind: 'para',
      text: 'Right triangles earn a shortcut worth its own box, because it converts the whole construction into one glance. If the triangle is right-angled, the hypotenuse\u2019s midpoint IS the circumcentre and half the hypotenuse IS the circumradius: $R = c/2$ where $c$ is the hypotenuse. The proof is Thales\u2019s theorem running backwards (Lesson 8.3): the angle in a semicircle is a right angle, so the circle with the hypotenuse as diameter passes through the right-angle vertex — and a circle through all three vertices with centre on the hypotenuse leaves no room for any other circumcircle. On the witness: the hypotenuse $BC = 5$, its midpoint $(2, 1.5)$, radius $2.5$ — the same point and radius the full script produced, without drawing a single bisector. The right angle is the only angle whose vertex the circumcircle\u2019s diameter arc is forced through, which is why the shortcut is the right triangle\u2019s alone.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Where the circumcentre lands (the three cases)',
      text: 'For an acute triangle the circumcentre lies INSIDE, equidistant from the vertices. For a right triangle it lies exactly at the midpoint of the hypotenuse, with $R = c/2$ — the Thales shortcut. For an obtuse triangle it lies OUTSIDE, beyond the longest side, because the largest angle must open onto more than a semicircle of the circumcircle. The incenter, by contrast, is always inside, for every triangle: bisectors of interior angles cannot escape. So for an obtuse triangle the two centres can be far apart, and Section 4\u2019s formula will measure exactly how far.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — a circumcircle away from the right angle',
      steps: [
        'Sol. Take the non-right triangle $A = (0, 0)$, $B = (6, 0)$, $C = (2, 4)$ — no hypotenuse to shortcut, so run the full IV.5 script.',
        'Bisect $AB$ at right angles: the side is horizontal, midpoint $(3, 0)$, so the bisector is the vertical line $x = 3$.',
        'Bisect $AC$: midpoint $M = (1, 2)$; the side has slope $4/2 = 2$, so the bisector has slope $-1/2$ and passes through $M$: the line $y - 2 = -\\tfrac{1}{2}(x - 1)$.',
        'Cross the bisectors: at $x = 3$, $y - 2 = -\\tfrac{1}{2}(3 - 1) = -1$, so $y = 1$ and $O = (3, 1)$ — the circumcentre.',
        'Radius: $OA = \\sqrt{3^2 + 1^2} = \\sqrt{10} = 3.1622777$; and the third vertex rides free — $OC = \\sqrt{(2-3)^2 + (4-1)^2} = \\sqrt{10}$ and $OB = \\sqrt{(6-3)^2 + (0-1)^2} = \\sqrt{10}$, all three equal as the derivation promised.',
      ],
      answer: 'circumcentre $O = (3, 1)$, circumradius $R = \\sqrt{10} = 3.1622777$',
    },
    /* -------------------------------------------------------------- */
    /* 4. Euler's formula: the hinge between the centres               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Euler\u2019s formula: the hinge between the two centres' },
    {
      kind: 'para',
      text: 'The incircle and the circumcircle of a triangle carry two different centres, and a natural question sits between them: how far apart? For an equilateral triangle the answer is zero — the bisectors of the angles and the bisectors of the sides are the same three lines, so both centres collapse into one. For the witness they are the distinct points $(2, 1.5)$ and $(1, 1)$, a little over one unit apart. In 1765 Euler found the exact law, and it is one of the most economical formulas in geometry: the squared distance between incenter and circumcentre is determined by the two radii alone — no angles, no side lengths, no coordinates.',
    },
    {
      kind: 'equation',
      latex: 'OI^2 = R^2 - 2Rr \\tag{8.1}',
      note: 'Euler\u2019s incenter–circumcentre formula: the whole triangle\u2019s shape, as far as the two centres are concerned, compressed into its two radii. On the witness: OI² = 6.25 − 5 = 1.25.',
    },
    {
      kind: 'para',
      text: 'Verify it on the witness, both ways at once. By the formula: $R = 2.5$ and $r = 1$, so $OI^2 = 6.25 - 2 \\cdot 2.5 \\cdot 1 = 6.25 - 5 = 1.25$, and $OI = \\sqrt{1.25} = 1.1180340$. By coordinates: the centres are $O = (2, 1.5)$ and $I = (1, 1)$, so $OI^2 = (2 - 1)^2 + (1.5 - 1)^2 = 1 + 0.25 = 1.25$ — the same $1.25$ to the last digit, the formula and the coordinate geometry agreeing exactly. The engine recomputed both routes before this paragraph was allowed to print them, and Exercise 12 asks you to run the double check yourself.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the Euler hinge. On the 3-4-5 witness, the amber segment OI runs from the circumcentre (2,1.5) to the incenter (1,1): OI² = R² − 2Rr = 6.25 − 5 = 1.25, so OI = 1.1180340 — and the coordinate distance √(1² + 0.5²) = √1.25 agrees digit for digit.',
      svg: geo84Euler('The 3-4-5 witness triangle with both circles dashed, the circumcentre O and incenter I marked, and a thick amber segment with arrowheads joining them, labelled OI = 1.1180340 — Euler\u2019s hinge between the two centres.'),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Euler\u2019s inequality, with its honest sketch',
      text: 'The formula $OI^2 = R^2 - 2Rr$ has an immediate consequence: a squared distance can never be negative, so $R^2 - 2Rr \\ge 0$, which (since $R > 0$) says $R \\ge 2r$ — every triangle\u2019s circumradius is at least twice its inradius. Equality forces $OI = 0$, the two centres coinciding, and two centres coincide exactly when the angle bisectors and side bisectors are the same lines — the equilateral case, where indeed $r = R/2$. That is the honest sketch of Euler\u2019s inequality; the deeper fact it rests on (that the two centres CAN coincide only for the equilateral triangle) is the collapse argument just given, and the full algebraic proof of formula (8.1) itself is deferred to university algebra — this lesson verifies it on witnesses rather than deriving it.',
    },
    {
      kind: 'para',
      text: 'The equilateral triangle deserves its own sentence, because it is the hinge\u2019s null case and the cleanest dual in the chapter. For an equilateral triangle the incircle and circumcircle are concentric: same centre, and the radii stand in the exact ratio $r = R/2$ — a vertical cross-section through the centre cuts a $30°$-$60°$-$90°$ triangle in which the inradius is the short leg, $R$ the hypotenuse, and the half-height $R/2$. At $R = 5$: inradius $2.5$, height $5 + 2.5 = 7.5$, exactly the height printed on Figure F7. The witness\u2019s numbers — $R = 2.5$, $r = 1$, $OI = 1.1180340$ — sit comfortably inside the inequality $R \\ge 2r$ (here $2.5 \\ge 2$), and the fresh 13-14-15 triangle of the exam callout obeys it too ($R = 8.125 \\ge 8 = 2r$), as every triangle must.',
    },
    {
      kind: 'formula',
      name: 'Euler\u2019s hinge and the inequality it hands over',
      latex: 'OI^2 = R^2 - 2Rr \\; \\Rightarrow \\; R \\ge 2r',
      note: 'the two centres pinned by the two radii alone. Witness: 6.25 − 5 = 1.25, OI = 1.1180340; equality R = 2r iff equilateral.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three slips the formula will catch',
      text: 'First, the distance-swap slip: the incenter is at distance $r$ from the SIDES, the circumcentre at distance $R$ from the VERTICES — writing “the incenter is $r$ from the vertices” is wrong, and on the witness the distance from $I = (1, 1)$ to $A$ is $\\sqrt{2}$, not $1$. Second, the subtraction slip: $OI$ is NOT $R - r$ ($2.5 - 1 = 1.5 \\ne 1.1180340$) — the centres are not collinear with anything helpful, and only the squared formula (8.1) holds. Third, the direction slip: the formula needs $R \\ge 2r$ in that order; the circumradius governs, because the circumcircle is the bigger circle. A quick Euler check catches all three at once.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the regular polygons on a circle                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The regular polygons on a circle' },
    {
      kind: 'para',
      text: 'Now turn the instruments around: instead of fitting circles to triangles, fit polygons to a circle. A regular polygon is the polygon with all sides equal and all angles equal, and to inscribe one in a circle of radius $r$ is to place $n$ vertices on the circle so that the arcs between neighbours are all equal — each a $360°/n$ slice of the full turn. The chord between neighbouring vertices is the polygon\u2019s side, and Lesson 7.1\u2019s chord machine measures it instantly: the perpendicular from the centre bisects the chord AND the central angle, so the half-chord stands opposite the half-angle $180°/n$ in a right triangle whose hypotenuse is the radius. One derivation, one formula, every regular polygon at once.',
    },
    {
      kind: 'derivation',
      title: 'The side engine: s = 2r·sin(180°/n)',
      statement: 'Claim: the side of the regular n-gon inscribed in a circle of radius $r$ is $s = 2r\\sin(180°/n)$. The argument is the chord machine pointed at the regular vertex ring.',
      steps: [
        {
          label: 'Set the central angle',
          formula: '\\theta = \\frac{360°}{n}',
          explanation: 'The $n$ vertices cut the circle into $n$ equal arcs, so the central angle between neighbouring vertices is $\\theta = 360°/n$ — the polygon\u2019s step.',
        },
        {
          label: 'Drop the bisector',
          explanation: 'The perpendicular from the centre to the chord (a side of the polygon) bisects both the chord and the central angle — the first circle theorem of Lesson 7.1, working for free.',
        },
        {
          label: 'Read the right triangle',
          formula: '\\tfrac{s}{2} = r\\sin\\!\\bigl(\\tfrac{180°}{n}\\bigr)',
          explanation: 'The half-chord $s/2$ stands opposite the half-angle $180°/n$ in a right triangle whose hypotenuse is the radius $r$ — the definition of the sine, no more.',
        },
        {
          label: 'Double it',
          formula: 's = 2r\\sin\\!\\bigl(\\tfrac{180°}{n}\\bigr)',
          explanation: 'The chord is twice its half: the side engine. Setting $n = 6$ gives $s = 2r\\sin 30° = r$ — the compass walk before we have even narrated it.',
        },
      ],
      result: 'One engine, every regular polygon: $s = 2r\\sin(180°/n)$. Its area partner, summing $n$ isosceles triangles of angle $360°/n$ at the centre, is $A = \\tfrac{n}{2} r^2 \\sin(360°/n)$.',
    },
    {
      kind: 'table',
      caption: 'The side engine at r = 5, for n = 3 to 8 — with the exact radical form where the constructible census allows one (Section 6 explains the two dashes)',
      head: ['n', 'central angle 360°/n', 'side s = 2r·sin(180°/n)', 'exact form', 'area A = (n/2)r²·sin(360°/n)'],
      rows: [
        ['3', '120°', '8.6602540', '5√3', '32.4759526'],
        ['4', '90°', '7.0710678', '5√2', '50'],
        ['5', '72°', '5.8778525', '(5/2)·√(10−2√5)', '59.4410323'],
        ['6', '60°', '5', 'r itself', '64.9519053'],
        ['7', '51.4285714°', '4.3388374', '— (not constructible)', '68.4102523'],
        ['8', '45°', '3.8268343', '5·√(2−√2)', '70.7106781'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table as a story, not a list. The hexagon row is the celebrity: its side is $r$ ITSELF, the only row where the radius does the measuring. The triangle and square rows carry the purest radicals, $5\\sqrt{3}$ and $5\\sqrt{2}$ — both born of bisections. The pentagon row carries the golden radical $\\sqrt{10 - 2\\sqrt{5}}$, the fingerprint of Lesson 8.1\u2019s $\\sqrt{5}$ nested one level deep. And the heptagon row is the honest one: no radical exists, the side $4.3388374$ is a number without a ruler-and-compass address, and Section 6 will say exactly why. Every row was recomputed by the engine at $r = 5$ before printing; the areas use the partner engine $A = \\tfrac{n}{2} r^2 \\sin(360°/n)$.',
    },
    {
      kind: 'para',
      text: 'The hexagon first, because it builds itself. Claim: the side of the inscribed hexagon equals the radius — the chord of a $60°$ central angle is $2r\\sin 30° = r$. So take the compass, set it to the radius, plant it anywhere on the circle, and step: six radius-chords later the foot lands exactly home, having printed six vertices on the rim. That is the compass walk, and it is the oldest production line in geometry — the figure shows two of the stepping arcs, each centred on a vertex with the compass still open at the radius. Walk the walk and then join the dots: a regular hexagon of side $r = 5$, perimeter $30$, and area $(3\\sqrt{3}/2) \\cdot 25 = 64.9519053$ — the largest area of the first four rows, the polygon that fills its circle most generously this side of the round number itself.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the compass walk. Six radius steps from P₀ return home; each chord of 60° equals the radius (side = r = 5 at r = 5), and the dashed green arcs show the compass doing the stepping, centred on a vertex with radius = side. Perimeter 30; area (3√3/2)·25 = 64.9519053.',
      svg: geo84Walk('A circle of radius 5 with an inscribed regular hexagon, six labelled vertices P0 to P5, a radius spoke to the top vertex, a 60-degree central angle mark at the centre, and two dashed compass arcs showing the radius stepping from vertex to vertex.'),
    },
    {
      kind: 'para',
      text: 'Why does the walk CLOSE — why does the sixth step land on the start rather than drifting past it? Because the hexagon\u2019s side is the chord of $60°$, and $6 \\times 60° = 360°$ exactly: six steps of one-sixth of a turn must complete the turn. The triangle formed by the centre and any two neighbouring vertices is not merely isosceles but equilateral — two radii and a side that all measure $r$ — so the walk is really six equilateral triangles taking turns. That observation pays immediately: every SECOND vertex of the hexagon is a vertex of an inscribed equilateral triangle, every second vertex of THAT is a diameter\u2019s worth apart, and bisecting the arcs gives the 12-gon. The compass walk is not one construction but a family tree.',
    },
    {
      kind: 'para',
      text: 'The square\u2019s build is the other classical one-liner: draw any diameter, then construct the perpendicular diameter at the centre (bisecting the first diameter\u2019s straight angle, or erecting the perpendicular by the standard construction of Lesson 8.2). Four radius-points on the rim, $90°$ of arc apart, joined in order: a square. The two perpendicular diameters ARE the square\u2019s diagonals, so the geometry reads off the figure at a glance: the diagonal is $2r = 10$, and the side — the leg of the right triangle the two diagonals cut the square into — is $10/\\sqrt{2} = 5\\sqrt{2} = 7.0710678$. The engine row agrees: $2 \\cdot 5 \\sin 45° = 5\\sqrt{2}$. And the dual construction prices itself instantly: the square CIRCUMSCRIBED about the same circle (sides tangent at those same four radius-points) has side exactly $2r = 10$ — twice the inscribed side, a factor the inscribed/circumscribed pair will meet again in Chapter 9\u2019s area work.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the square build. One diameter (ink) and its perpendicular bisector at the centre (dashed green) place the four vertices; the right-angle mark at O shows the diagonals crossing at 90°. Side 5√2 = 7.0710678, diagonal 10 = 2r; the circumscribed square has side 10.',
      svg: geo84Square('A circle of radius 5 with an inscribed square whose vertices sit on two perpendicular diameters, one drawn solid and one dashed, with a right-angle mark at the centre, the side labelled 5√2 = 7.0710678 and the diagonal labelled 10 = 2r.'),
    },
    {
      kind: 'para',
      text: 'The equilateral takes the walk\u2019s every-second-vertex shortcut or runs its own $120°$ chords: three vertices, central angles of $120°$ each, sides $2 \\cdot 5 \\sin 60° = 5\\sqrt{3} = 8.6602540$. The figure carries its whole dossier: the height is $5\\sqrt{3} \\cdot \\tfrac{\\sqrt{3}}{2} = 7.5$ (the apex sits one radius above the centre, the base one inradius below it), and the area is $\\tfrac{\\text{side}^2 \\sqrt{3}}{4} = \\tfrac{75\\sqrt{3}}{4} = 32.4759526$. But the equilateral\u2019s real gift is the DUAL: it is the one triangle whose incircle and circumcircle share a centre, and the figure draws both — circumcircle radius $5$, incircle radius $2.5$, concentric, the ratio exactly $R/2$. This is Euler\u2019s equality case from Section 4, drawn rather than argued: at the equilateral, the two-centre hinge collapses to zero and the inequality $R \\ge 2r$ snaps taut.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the equilateral and its dual. Three 120° chords (central angles marked), side 5√3 = 8.6602540, height 7.5 (dashed red from apex to base midpoint), area 75√3/4 = 32.4759526; the dashed green incircle of radius 2.5 = R/2 shares the circumcircle\u2019s centre.',
      svg: geo84Equilateral('A circle of radius 5 with an inscribed equilateral triangle, three radii to the vertices with 120-degree central angle marks, the dashed height from apex to base midpoint labelled 7.5, the side labelled 5√3 = 8.6602540, and a concentric dashed incircle of radius 2.5.'),
    },
    {
      kind: 'para',
      text: 'The pentagon is the mountain of Book IV, and this lesson climbs it honestly. The ground is Euclid IV.10: construct the isosceles triangle with apex angle $36°$ and base angles $72°$ — each base angle DOUBLE the apex. Inside the inscribed pentagon this triangle is everywhere at once: Figure F8 shades one, built on two diagonals from one vertex and the side between their far ends. Its angles are not decoration: the apex angle at $V_0$ faces the side $V_2V_3$, which subtends $72°$ of arc — half of that is $36°$; the base angles face $144°$ arcs — half of each is $72°$. Given that triangle, IV.11 sets it on a circle through three of its vertices and copies it round the rim, five times, closing exactly because $5 \\times 72° = 360°$. The side and diagonal then measure out golden: side $2 \\cdot 5 \\sin 36° = 5.8778525$, diagonal $2 \\cdot 5 \\sin 72° = 9.5105652$, and the ratio is Lesson 8.1\u2019s constant: diagonal $= \\varphi \\cdot$ side with $\\varphi = (1 + \\sqrt{5})/2 = 1.6180340$ — check it: $1.6180340 \\times 5.8778525 = 9.5105652$, to every digit. The pentagon is where the golden ratio lives in the circle.',
    },
    {
      kind: 'para',
      text: 'An honest deferral, in plain words: the complete Euclid IV.11 blueprint — the golden-ratio side machine that constructs the $36°$-$72°$-$72°$ triangle from scratch with ruler and compass, cutting a segment in extreme and mean ratio and transferring the pieces — is DESCRIBED here, not reproduced step-for-step. Its engine is Lesson 8.1\u2019s (the $\\sqrt{5}$ constructions); its promise is that the pentagon\u2019s side and diagonal come out constructible because $\\sqrt{5}$ is; its full chain runs to several pages of Euclid and belongs to a course on the classical constructions. What this lesson certifies is the MEASURE: side $5.8778525$, diagonal $9.5105652$, ratio $\\varphi = 1.6180340$, all verified — and Exercise 13 walks you through the golden computation yourself.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the pentagon\u2019s golden ground. The shaded triangle on diagonals V₀V₂ and V₀V₃ with the side V₂V₃ is the 36–72–72 isosceles of IV.10 (apex at V₀, base angles double the apex); the teal arc marks the 72° central angle. Side s = 5.8778525, diagonal = φ·s = 9.5105652, φ = 1.6180340.',
      svg: geo84Pentagon('A circle of radius 5 with an inscribed regular pentagon, one shaded isosceles triangle formed by two diagonals from the top vertex and the opposite side, with the apex angle marked 36 degrees, the two base angles marked 72 degrees each, the side labelled 5.8778525, and the diagonal labelled 9.5105652.'),
    },
    {
      kind: 'formula',
      name: 'The side engine and its area partner',
      latex: 's = 2r\\sin\\!\\bigl(\\tfrac{180°}{n}\\bigr), \\qquad A = \\tfrac{n}{2} r^2 \\sin\\!\\bigl(\\tfrac{360°}{n}\\bigr)',
      note: 'every inscribed regular n-gon from one dial: hexagon s = r, square s = r√2, triangle s = r√3, pentagon s = 5.8778525 at r = 5.',
    },
    {
      kind: 'formula',
      name: 'The compass walk (n = 6) and the dual (equilateral)',
      latex: 's_6 = r, \\qquad r_{\\text{in}} = \\tfrac{R}{2} \\; (\\text{equilateral})',
      note: 'six radius steps close the hexagon; the equilateral\u2019s incircle and circumcircle are concentric with r = R/2 (2.5 at R = 5).',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the inscribed octagon, engine-measured',
      steps: [
        'Sol. The octagon is the square\u2019s arcs bisected once, but the engine measures it directly: $s = 2r\\sin(180°/8) = 10\\sin 22.5° = 3.8268343$ at $r = 5$.',
        'Exact form: $\\sin 22.5° = \\tfrac{1}{2}\\sqrt{2 - \\sqrt{2}}$, so $s = 5\\sqrt{2 - \\sqrt{2}} = 3.8268343$ — a nested radical, one level deeper than the square\u2019s, the bisection leaving its fingerprint.',
        'Perimeter: $8 \\times 3.8268343 = 30.6146744$ — just over the hexagon\u2019s 30, as a polygon closer to the circle must be.',
        'Area by the partner engine: $A = \\tfrac{8}{2} \\cdot 25 \\cdot \\sin 45° = 100 \\cdot \\tfrac{\\sqrt{2}}{2} = 50\\sqrt{2} = 70.7106781$ — past the hexagon\u2019s $64.9519053$, closing on the circle\u2019s $\\pi \\cdot 25 = 78.5398163$.',
        'Hence the octagon row of the table: side $3.8268343$, area $70.7106781$ — the ladder\u2019s next rung, climbed by one bisection.',
      ],
      answer: 'side $5\\sqrt{2 - \\sqrt{2}} = 3.8268343$; area $50\\sqrt{2} = 70.7106781$',
    },
    /* -------------------------------------------------------------- */
    /* 6. the 15-gon trick and the constructible census                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The 15-gon arc trick and the constructible census' },
    {
      kind: 'para',
      text: 'Book IV saves its party trick for last. Proposition IV.16 asks for the regular 15-gon — fifteen sides, central angle $360°/15 = 24°$ — and it has no construction of its own. Instead it ARITHMETICS two constructions the book already owns: set off, from the same point of the circle, the arc of the hexagon ($60°$) and the arc of the decagon ($36°$ — the pentagon\u2019s $72°$ step halved, and the decagon rides free on the pentagon\u2019s diagonals). The arc BETWEEN them, the difference, is $60° - 36° = 24° = 360°/15$: the 15-gon\u2019s own step. Subtraction of arcs is the whole construction — copy the leftover arc fifteen times round the rim and it closes exactly, because $15 \\times 24° = 360°$. At $r = 5$ the step\u2019s chord is $2 \\cdot 5 \\sin 12° = 2.0791169$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the 15-gon arc dial. From the same point: the hexagon step of 60° (amber bracket) and the decagon step of 36° (green arc, the pentagon\u2019s 72° halved). The orange arc between them is the difference 24° = 360°/15; the faint ring shows the 15-gon those steps tile out.',
      svg: geo84Dial('A circle with a faint 15-gon ring, three radii at 0, minus 36 and minus 60 degrees, a green arc marking the 36-degree decagon step, an orange arc marking the 24-degree difference, and an amber bracket arc marking the 60-degree hexagon step.'),
    },
    {
      kind: 'para',
      text: 'The trick generalizes into a census, and the census is the deepest thing this chapter will say. Which regular n-gons can a ruler and compass build at all? The classical answer (Gauss\u2019s, completed by Wantzel) reads: $n$ is constructible exactly when $n = 2^a$ times a product of DISTINCT Fermat primes — the primes of the form $2^{2^k} + 1$: just five of them are known, $3, 5, 17, 257, 65537$. At this book\u2019s level the criterion is stated and APPLIED, not proved; its honest content is two lists and a reason. The YES list among the small $n$: $3, 4, 5, 6, 8, 10, 12, 15, 17, 20$ — every one built in this chapter or one bisection away (and every power of two, like $16 = 2^4$, is constructible by repeated diameter-bisection, which is why the NO list never contains one). The NO list: $7, 9, 11, 13, 14, 18, 19$ — the heptagon (prime but not Fermat), the enneagon ($9 = 3^2$, a REPEATED Fermat prime, and distinctness is part of the law), the primes 11, 13, 19 (not Fermat), and the doubles 14, 18 of forbidden bases.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Powers of two: $n = 2^a$ is always constructible — bisect arcs repeatedly from the diameter (4, 8, 16, ... all in).',
        'Fermat primes: $3, 5, 17, 257, 65537$ — each unlocks one new family; the 17-gon is Gauss\u2019s (below).',
        'Distinct products: $n = 2^a \\times p_1 p_2 \\cdots$ with the $p_i$ DIFFERENT Fermat primes — so $15 = 3 \\times 5$ is in, but $9 = 3^2$ and $25 = 5^2$ are out.',
        'The no-list at small $n$: $7, 9, 11, 13, 14, 18, 19$ — and $21 = 3 \\times 7$ fails too, sabotaged by the 7.',
        'The heptagon\u2019s confession: its central angle $360°/7 = 51.4285714°$ is a perfectly good number — the compass just cannot step it, and no amount of bisecting will ever produce it.',
      ],
    },
    {
      kind: 'para',
      text: 'Feel the weight of the NO list before moving on. A ruler and compass, used for a lifetime, can bisect, add and subtract angles — nothing finer. Bisection reaches angles of the form $360°/2^a$; addition and subtraction (via the arc trick) reach sums and differences of constructible steps; multiplication by small integers comes free by copying arcs. The reachable angles are exactly the ones the census admits, and $360°/7$ is not among them: the heptagon is not hard, it is IMPOSSIBLE — provably beyond the tools, the first genuine impossibility this course has met. The engine\u2019s brute-force census check (two thousand years of geometry compressed into one predicate: strip the powers of two, peel off each Fermat prime ONCE, demand nothing left over) verified both lists before this paragraph was printed.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Gauss, 1796: the 17-gon and the birthday note',
      text: 'On 30 March 1796, an eighteen-year-old Carl Friedrich Gauss woke with the insight that the regular 17-gon is constructible — the first new constructible polygon in two thousand years, missing from every geometer\u2019s list since Euclid. The reason, in this chapter\u2019s language: $17 = 2^{2^2} + 1$ is a Fermat prime, so $\\cos(2\\pi/17)$ (the 17-gon\u2019s measuring number) collapses into square roots — degree $8 = 2^3$ over the rationals, a power of two, exactly what bisections can reach; its side at $r = 5$ is $1.8374952$, at central angle $360°/17 = 21.1764706°$. Gauss was so proud that he asked for the 17-gon on his tombstone (the stonemason declined; the bronze stele in Brunswick obliged). The same morning\u2019s work produced the census criterion this section states.',
    },
    {
      kind: 'para',
      text: 'And the census closes the chapter\u2019s arc of honesty: the constructible list is finite in character even where it is infinite in length, the impossible list is genuinely impossible (not merely unbuilt), and the engine that separates them is the same bisection discipline every lesson of this chapter has used. The 15-gon — the number the arc trick unlocked — was Euclid\u2019s own summit, and Gauss\u2019s 17-gon is its modern echo: two polygons, twenty-two centuries apart, built by the same two tools and the same refusal to accept “probably close” as an answer.',
    },

    /* -------------------------------------------------------------- */
    /* 7. chapter closing: the ruler-and-compass arc                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Chapter closing: what the ruler and compass built' },
    {
      kind: 'para',
      text: 'Look back across the chapter with the census in hand, because it is the chapter\u2019s own story retold. Lesson 8.1 constructed the irrationals: $\\sqrt{2}$ and $\\sqrt{5}$ and the golden ratio, the numbers a compass can transfer and a ruler can halve — the raw material. Lesson 8.2 constructed tangents and put similar figures to work — the machinery of exact position. Lesson 8.3 read angles in a circle — the reading instrument. And this lesson built the two great circles about a triangle and the regular polygons about a circle, ending at the boundary of the possible. The through-line is a discipline: every object must be REACHED by the postulates — drawn, not approximated — and every claimed drawing must survive an independent numerical check. The postulates generated the constructions; the constructions generated the numbers; the numbers exposed the impossibles.',
    },
    {
      kind: 'list',
      marker: 'decimal',
      items: [
        'The bisection discipline: every construction in the chapter reduces to bisecting — angles (IV.4), sides (IV.5), arcs (the square, the octagon, the 15-gon difference) — the one fine move the tools own.',
        'The equidistance discipline: IV.4 and IV.5 are the same proof wearing different objects — find the point equidistant from the right things (sides or vertices), set the compass to the common distance.',
        'The witness discipline: one 3-4-5 triangle carried r = 1, R = 2.5, OI = 1.1180340 — and the same triangle will return.',
        'The census discipline: name what CANNOT be done as precisely as what can — the heptagon\u2019s absence is a theorem, not an omission.',
      ],
    },
    {
      kind: 'para',
      text: 'Forward links, so the tools stay sharp. Chapter 9 opens on area, and its first big formula is Heron\u2019s — $K = \\sqrt{s(s-a)(s-b)(s-c)}$ — which will REUSE this chapter\u2019s witness verbatim: sides $3, 4, 5$, semiperimeter $s = 6$, area $K = 6$, and through this lesson\u2019s checker $r = K/s = 1$ the incircle returns as Heron\u2019s rearrangement $K = r \\cdot s$. The 13-14-15 triangle ($s = 21$, $K = 84$, $r = 4$) is pre-staged as the fresh drill. And the sector and segment language of Lesson 7.1, together with this lesson\u2019s area engine $A = \\tfrac{n}{2} r^2 \\sin(360°/n)$, is the bridge over which the regular polygons will pass into the measurement of the circle itself — the polygon ladder climbed toward $\\pi$, one bisected arc at a time.',
    },
    {
      kind: 'para',
      text: 'The chapter\u2019s last sentence belongs to its first tools. Two instruments — a ruler that draws the line through two points, a compass that carries one distance — built the golden ratio, the tangent lines, the angle dictionary, the incircle, the circumcircle, the hexagon, the pentagon, the 15-gon and the 17-gon; refused, provably, the heptagon; and checked every number they printed by an engine that never sleeps. That is the classical programme of geometry, and it is also this book\u2019s: reach for the exact thing, verify it from a second side, and say plainly what cannot be reached. The next chapter takes the same discipline into area — where the polygons this lesson inscribed will finally be measured.',
    },
    /* -------------------------------------------------------------- */
    /* quiz (key [1,2,4,0,3] — PINNED)                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The incenter of a triangle is the single point that is equidistant from —',
          options: [
            'the three vertices, which is why it is also the circumcentre\u2019s twin',
            'all three sides — it is the incircle\u2019s centre, the meeting point of the angle bisectors',
            'exactly two sides: the two that meet at the triangle\u2019s largest angle',
            'the centroid, at one third of each median\u2019s length',
          ],
          answer: 1,
          explain: 'The incenter is defined by the incircle it must centre: a circle tangent to all three sides needs a centre at equal PERPENDICULAR distance from all three sides, and the angle-bisector locus (Section 2\u2019s derivation) delivers exactly that point. Option (a) swaps the grammar — equidistance from vertices is the CIRCUMCENTRE\u2019s job (IV.5, side bisectors), and the two centres coincide only for the equilateral. Option (c) describes a point on ONE bisector: distances to the two arms of that angle are equal, but the third side is unconstrained — the witness\u2019s incenter (1, 1) is 1 from every side, not just two. Option (d) confuses the incenter with the centroid, a different centre with a different definition (medians, not bisectors); on the witness the centroid is (4/3, 1), which is at distance 1 from AB but not from the other sides.',
        },
        {
          q: 'A triangle is right-angled. Where is the centre of its circumcircle, and what is the circumradius?',
          options: [
            'inside the triangle, at the meeting point of the three angle bisectors',
            'at the right-angle vertex, since the circle must pass through it',
            'at the midpoint of the hypotenuse, with R = half the hypotenuse (Thales)',
            'outside the triangle, beyond the longest side, at distance 2r from the incenter',
          ],
          answer: 2,
          explain: 'Thales\u2019s theorem runs backwards: the circle with the hypotenuse as diameter passes through the right-angle vertex (an angle in a semicircle is 90°), so the hypotenuse IS a diameter of the circumcircle — centre at its midpoint, radius c/2. On the witness: hypotenuse BC = 5, centre (2, 1.5), R = 2.5 — the same answer the full IV.5 script produces. Option (a) describes the INCENTER, which is equidistant from sides and sits elsewhere. Option (b) puts the centre ON the circle it should centre — the right-angle vertex is a point of the circumcircle, not its centre. Option (d) is right about the obtuse case\u2019s flavour but wrong in law: a right triangle\u2019s circumcentre is exactly ON the triangle (on the hypotenuse), and 2r has nothing to do with it.',
        },
        {
          q: 'The classical ruler-and-compass construction of the regular hexagon inscribed in a circle of radius r is —',
          options: [
            'construct the equilateral triangle first, then bisect each of its three arcs twice',
            'measure the side s = 2r·sin(30°) with a graduated ruler and mark six chords of that length',
            'draw three diameters at 60° to each other, stepped off with a protractor',
            'construct the square first and then trisect each of the four arcs between its vertices',
            'the compass walk: step the raw radius round the circle six times — each chord of 60° equals r, and the sixth step lands home',
          ],
          answer: 4,
          explain: 'The hexagon\u2019s central angle is 60°, and the chord of 60° is 2r·sin(30°) = r: the side IS the radius, so the compass — set once to the radius — can print all six vertices by stepping round the rim, closing exactly because 6 × 60° = 360°. That is the compass walk, and it needs no measurement at all. Option (a) is the equilateral\u2019s route in reverse and works, but it is not the classical hexagon script (and costs two bisections). Option (b) reaches for a graduated ruler — not a ruler-and-compass move, and the whole point of the walk is that no measuring is needed. Option (c) imports a protractor, which is not even a classical tool. Option (d) fails outright: trisection of an arbitrary angle is exactly the kind of construction the census forbids.',
        },
        {
          q: 'Euclid IV.16 builds the regular 15-gon out of constructions the book already owns. The move is —',
          options: [
            'subtract the steps: the hexagon\u2019s 60° minus the decagon\u2019s 36° leaves 24° = 360°/15',
            'add the steps: 60° + 36° = 96°, and 360°/96 gives the 15-gon\u2019s step',
            'average the steps: (60° + 36°)/2 = 48°, the 15-gon\u2019s central angle',
            'bisect the hexagon\u2019s 60° step repeatedly until a divisor of 15 turns up',
            'trisect the pentagon\u2019s 72° step into three 24° pieces',
          ],
          answer: 0,
          explain: 'Set off both arcs from the same point: 60° of hexagon, 36° of decagon (the pentagon\u2019s 72° halved). The arc between them is the DIFFERENCE, 60° − 36° = 24°, and 15 × 24° = 360° — so the leftover arc is exactly the 15-gon\u2019s step, and copying it fifteen times closes the rim. Option (b) sums to 96°, and 360/96 is not an integer: no polygon steps by 96°. Option (c) averages to 48°, the 7.5-gon\u2019s would-be step — not a polygon at all. Option (d) cannot work on arithmetic alone: bisections of 60° produce 30°, 15°, 7.5°, ... — never 24°, which is not 60° divided by a power of two. Option (e) is the classic trap: angle trisection is IMPOSSIBLE with ruler and compass in general (the census\u2019s own lesson), so a construction that needs one is not a construction.',
        },
        {
          q: 'Euler\u2019s formula ties the two centres of a triangle together. For inradius r, circumradius R and centre distance OI, it reads —',
          options: [
            'OI = R + r, with equality exactly for the equilateral triangle',
            'OI² = R² − r², the Pythagorean relation between the two radii',
            'OI = R − r, so the incenter always sits on the circumradius line',
            'OI² = R² − 2Rr — which forces R ≥ 2r, with equality iff the triangle is equilateral',
            'OI² = R² + 2Rr, so the centres drift apart as the triangle grows thinner',
          ],
          answer: 3,
          explain: 'Euler\u2019s formula (8.1) is OI² = R² − 2Rr: on the witness, 6.25 − 5 = 1.25, and the coordinate distance √1.25 = 1.1180340 agrees digit for digit. Because a squared distance cannot be negative, the formula hands over Euler\u2019s inequality R ≥ 2r for free, with equality exactly when OI = 0 — the equilateral case, where the two circles are concentric and r = R/2. Option (a) fails numerically (R + r = 3.5 ≠ 1.1180340) and logically (equality would then be the degenerate case, not the equilateral). Option (b) gives 6.25 − 1 = 5.25 ≠ 1.25: it subtracts the wrong product. Option (c) is numerically wrong too (1.5 ≠ 1.1180340) — the incenter is not pinned to any radius line. Option (d) ... is the pinned truth; option (e) gets the sign backwards and would make OI² ≥ R², contradicting the witness (1.25 < 6.25).',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises (15 questions, L1..L6)                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Inscribed, Circumscribed, and the Regular Polygons',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Name the objects, straight from the census of Section 1: (i) the circle tangent to all three sides of a triangle, and its centre; (ii) the circle through all three vertices, and its centre; (iii) which bisectors build each centre — angle bisectors or side bisectors?',
            solution: [
              'This is the grammar drill: every name here is a definition, so the work is matching each phrase to the right circle and the right bisectors.',
              '(i) The circle tangent to all three sides is the INCIRCLE; its centre is the incenter.',
              '(ii) The circle through all three vertices is the CIRCUMCIRCLE; its centre is the circumcentre.',
              '(iii) The incenter is built from the three ANGLE bisectors (Euclid IV.4) — it is a sides-point, equidistant from the sides. The circumcentre is built from the three PERPENDICULAR bisectors of the sides (Euclid IV.5) — it is a vertices-point, equidistant from the vertices.',
              'Memory hook: incenter = inside, inscribed, angle bisectors; circumcentre = around, circumscribed, side bisectors.',
            ],
            answer: '(i) incircle, centre the incenter; (ii) circumcircle, centre the circumcentre; (iii) angle bisectors build the incenter, perpendicular side bisectors build the circumcentre.',
          },
          {
            q: 'The 3-4-5 witness has legs 3 and 4 and hypotenuse 5. Compute its semiperimeter $s$, its area $K$, its inradius by $r = K/s$, and state the incenter\u2019s coordinates — with the one-line reason a right triangle\u2019s incenter must sit at $(r, r)$ when the legs lie on the axes.',
            solution: [
              'Semiperimeter: $s = (3 + 4 + 5)/2 = 12/2 = 6$.',
              'Area: the legs are perpendicular, so $K = \\tfrac{1}{2} \\cdot 3 \\cdot 4 = 6$.',
              'Inradius by the checker: $r = K/s = 6/6 = 1$.',
              'Position: the incircle must be tangent to BOTH legs; a circle of radius 1 tangent to the line $y = 0$ from above has centre at height 1, and tangent to the line $x = 0$ from the right has centre at $x$-coordinate 1 — so the centre is $(1, 1)$.',
              'In general, a right triangle with legs on the axes has incenter $(r, r)$ — the tangent-to-two-perpendicular-lines argument, no bisection needed.',
            ],
            answer: 's = 6; K = 6; r = 1; incenter (1, 1).',
          },
          {
            q: 'An equilateral triangle is inscribed in a circle of radius R = 5. State its inradius, and describe the two circles\u2019 relationship — naming the theorem of Section 4 that makes the answer certain.',
            solution: [
              'The equilateral triangle is the equality case of Euler\u2019s inequality: incenter and circumcentre coincide, so the incircle and circumcircle are concentric.',
              'The ratio is fixed by the 30-60-90 cross-section through the centre: inradius $r = R/2$.',
              'At $R = 5$: $r = 5/2 = 2.5$.',
              'The two circles share ONE centre — incircle radius 2.5 inside circumcircle radius 5 — and Euler\u2019s formula reads $OI^2 = R^2 - 2Rr = 25 - 25 = 0$, confirming $O = I$.',
              'Hence inradius 2.5, the dual circles concentric — Euler\u2019s formula (8.1) at its equality case.',
            ],
            answer: 'inradius 2.5 = R/2; the two circles are concentric (Euler\u2019s equality case, OI² = 0).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'The 6-8-10 right triangle has its right angle at the origin, legs along the axes: $A = (0, 0)$, $B = (8, 0)$, $C = (0, 6)$. Find its incenter and inradius by the $r = K/s$ checker, and verify the distance to the hypotenuse directly (the hypotenuse is the line $3x + 4y = 24$).',
            solution: [
              'The checker: $K = \\tfrac{1}{2} \\cdot 8 \\cdot 6 = 24$; $s = (6 + 8 + 10)/2 = 12$; so $r = 24/12 = 2$.',
              'Position: legs on the axes put the incenter at $(r, r) = (2, 2)$.',
              'Direct verification to the hypotenuse: the line $BC$ through $(8, 0)$ and $(0, 6)$ is $3x + 4y = 24$.',
              'Distance from $(2, 2)$: $|3 \\cdot 2 + 4 \\cdot 2 - 24|/5 = |6 + 8 - 24|/5 = 10/5 = 2$ — equal to $r$, exactly as the incircle requires.',
              'Hence incenter $(2, 2)$, inradius $2$ — the checker and the direct side-distance agree (and the triangle is the 3-4-5 witness scaled by 2, as its numbers confess).',
            ],
            answer: 'incenter (2, 2); inradius 2; the hypotenuse distance |6+8−24|/5 = 2 confirms it.',
          },
          {
            q: 'A right triangle has hypotenuse 13. State its circumradius, the position of its circumcentre, and the diameter of the circumcircle — citing the shortcut theorem by name.',
            solution: [
              'The shortcut is Thales\u2019s: for a right triangle the hypotenuse is a diameter of the circumcircle.',
              'Circumradius: $R = c/2 = 13/2 = 6.5$.',
              'Position: the circumcentre is the MIDPOINT of the hypotenuse — on the triangle itself, in the right-triangle case.',
              'Diameter: $2R = 13$, the hypotenuse as promised.',
              'Hence $R = 6.5$, circumcentre at the hypotenuse\u2019s midpoint, diameter 13 — no bisector needed.',
            ],
            answer: 'R = 6.5; circumcentre = midpoint of the hypotenuse; diameter 13 (Thales).',
          },
          {
            q: 'A square is inscribed in a circle of radius 5. Compute its diagonal, its side, and its area — then state the side of the square CIRCUMSCRIBED about the same circle.',
            solution: [
              'The inscribed square\u2019s vertices sit on two perpendicular diameters, so each diagonal is a full diameter: diagonal $= 2r = 10$.',
              'Side: the diagonal of a square is $\\sqrt{2}$ times its side, so $s = 10/\\sqrt{2} = 5\\sqrt{2} = 7.0710678$.',
              'Engine cross-check: $s = 2r\\sin(180°/4) = 10\\sin 45° = 5\\sqrt{2} = 7.0710678$ — agreeing.',
              'Area: $s^2 = 50$.',
              'Circumscribed square: its sides are tangent at the four radius-points, so its side is $2r = 10$ — twice the inscribed side.',
            ],
            answer: 'diagonal 10; side 5√2 = 7.0710678; area 50; circumscribed side 10.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'The fresh triangle has sides 13, 14, 15. Compute its semiperimeter $s$, its area by Heron\u2019s formula $K = \\sqrt{s(s-a)(s-b)(s-c)}$, and its inradius by $r = K/s$. (The printed numbers were verified by this lesson\u2019s engine before printing.)',
            solution: [
              'Semiperimeter: $s = (13 + 14 + 15)/2 = 42/2 = 21$.',
              'Heron\u2019s products: $s - 13 = 8$, $s - 14 = 7$, $s - 15 = 6$.',
              'Area: $K = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = \\sqrt{7056} = 84$.',
              'Inradius: $r = K/s = 84/21 = 4$.',
              'Cross-check by coordinates: place $A = (0, 0)$, $B = (14, 0)$, $C = (5, 12)$ (the third vertex found from the sides: $x = (14^2 + 13^2 - 15^2)/28 = 5$, $y = \\sqrt{13^2 - 5^2} = 12$); the shoelace gives $K = \\tfrac{1}{2} \\cdot 14 \\cdot 12 = 84$ — agreeing, and the incenter lands at $(6, 4)$, distance 4 from all three sides.',
            ],
            answer: 's = 21; K = 84 (Heron: √7056); r = 84/21 = 4.',
            figures: [
              {
                caption: 'Exercise 7, solved on the figure: the 13-14-15 triangle at A(0,0), B(14,0), C(5,12) with its incircle — s = 21, K = √7056 = 84, r = K/s = 4, the incenter (6,4) at distance 4 from all three sides.',
                svg: geo84SolFresh('The 13-14-15 triangle drawn on axes with its green incircle of radius 4 centred at (6, 4), the perpendicular from the incenter to the base marked r = 4, the sides labelled 13, 14, 15, and the height 12 dashed from C to the base.'),
              },
            ],
          },
          {
            q: 'Run the 15-gon arc trick: verify the arithmetic $60° - 36° = 24° = 360°/15$, name the two constructions the trick borrows, and compute the 15-gon\u2019s side length in the circle of radius 5.',
            solution: [
              'Arithmetic: $60 - 36 = 24$, and $360/15 = 24$ — the same number, so the leftover arc is exactly the 15-gon\u2019s step.',
              'The borrowed constructions: the HEXAGON (compass walk, step 60°) and the DECAGON (step 36° — the pentagon\u2019s 72° step halved; the decagon comes free from the pentagon\u2019s diagonals).',
              'Euclid IV.16: set both arcs off from the same point; the arc BETWEEN them is $60° - 36° = 24° = 360°/15$.',
              'Copy the 24° arc fifteen times round the rim: $15 \\times 24° = 360°$, so it closes exactly.',
              'Side at $r = 5$ by the engine: $s = 2 \\cdot 5 \\sin(180°/15) = 10\\sin 12° = 2.0791169$.',
            ],
            answer: '60° − 36° = 24° = 360°/15 (hexagon + decagon steps); side at r = 5: 2.0791169.',
            figures: [
              {
                caption: 'Exercise 9, solved on the figure: the arc dial — the hexagon\u2019s 60° minus the decagon\u2019s 36° leaves the 15-gon step of 24° = 360°/15; the side at r = 5 is 2·5·sin 12° = 2.0791169.',
                svg: geo84SolDial('The arc trick solved on a circle with a faint 15-gon ring: a green arc marks the 36-degree decagon step, an orange arc the 24-degree difference, with the subtraction 60 minus 36 equals 24 printed beside the circle.'),
              },
            ],
          },
          {
            q: 'The equilateral triangle inscribed in the circle of radius 5: compute its side, its height, and its area — each by the side engine or its partners, and each cross-checked.',
            solution: [
              'Side by the engine: $s = 2r\\sin(180°/3) = 10\\sin 60° = 5\\sqrt{3} = 8.6602540$.',
              'Height: $h = s \\cdot \\tfrac{\\sqrt{3}}{2} = 5\\sqrt{3} \\cdot \\tfrac{\\sqrt{3}}{2} = \\tfrac{15}{2} = 7.5$ — equivalently $R + r = 5 + 2.5$, apex one radius above the centre, base one inradius below.',
              'Area: $K = \\tfrac{1}{2} \\cdot \\text{base} \\cdot \\text{height} = \\tfrac{1}{2} \\cdot 5\\sqrt{3} \\cdot 7.5 = \\tfrac{75\\sqrt{3}}{4} = 32.4759526$.',
              'Partner-engine check: $A = \\tfrac{3}{2} r^2 \\sin(120°) = 37.5 \\cdot \\tfrac{\\sqrt{3}}{2} = 32.4759526$ — the two engines agree.',
              'Hence side $5\\sqrt{3} = 8.6602540$, height $7.5$, area $\\tfrac{75\\sqrt{3}}{4} = 32.4759526$.',
            ],
            answer: 'side 5√3 = 8.6602540; height 7.5; area 75√3/4 = 32.4759526.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Walk the compass round the circle of radius 5: explain WHY each step equals the radius (name the chord fact), why the sixth step lands home, and compute the hexagon\u2019s perimeter and area.',
            solution: [
              'The chord fact: the chord of a $60°$ central angle is $2r\\sin 30° = r$ — the side engine at $n = 6$.',
              'So the compass, opened to the radius, steps off chords each equal to $r$: six vertices, each $60°$ of arc from the last.',
              'The walk closes because $6 \\times 60° = 360°$ — the sixth step returns to the start exactly.',
              'Perimeter: $6 \\times 5 = 30$.',
              'Area: the hexagon is six equilateral triangles of side 5; each has area $\\tfrac{\\sqrt{3}}{4} \\cdot 25$, so the total is $\\tfrac{6\\sqrt{3}}{4} \\cdot 25 = \\tfrac{3\\sqrt{3}}{2} \\cdot 25 = 64.9519053$ — matching the area engine $A = \\tfrac{6}{2} \\cdot 25 \\cdot \\sin 60° = 64.9519053$.',
            ],
            answer: 'each chord of 60° equals r = 5 (side engine at n = 6); six steps close; perimeter 30; area (3√3/2)·25 = 64.9519053.',
            figures: [
              {
                caption: 'Exercise 10, solved on the figure: the compass walk at r = 5 — six radius steps, every chord of 60° equal to r, perimeter 30, area (3√3/2)·25 = 64.9519053, apothem 5·cos30° = 4.3301270.',
                svg: geo84SolWalk('The hexagon walk solved: a circle of radius 5 with the inscribed hexagon, its six vertices numbered one to six in step order, faint spokes from the centre to each vertex, the radius labelled 5 and one side labelled side equals 5.'),
              },
            ],
          },
          {
            q: 'The heptagon\u2019s row of the engine table: compute its central angle and its side at $r = 5$, and then explain — with the census of Section 6 — why no ruler-and-compass construction can produce it.',
            solution: [
              'Central angle: $360°/7 = 51.4285714°$.',
              'Side by the engine: $s = 2 \\cdot 5 \\sin(180°/7) = 10\\sin 25.7142857° = 4.3388374$.',
              'The number exists and the polygon exists in principle — the engine computes both to seven decimals.',
              'But the census says: a regular n-gon is constructible exactly when $n = 2^a$ times DISTINCT Fermat primes. Here $n = 7$ is prime and NOT a Fermat prime ($2^{2^k} + 1$ gives 3, 5, 17, 257, 65537 — no 7).',
              'So 7 sits on the NO list ($7, 9, 11, 13, 14, 18, 19$): the heptagon is impossible, not merely unbuilt — no bisection or arc-arithmetic can ever reach a $51.4285714°$ step.',
            ],
            answer: 'central angle 51.4285714°; side 4.3388374 at r = 5; not constructible — 7 is prime but not a Fermat prime.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'The full build on the 3-4-5 witness: construct (by coordinates) the incircle and the circumcircle of $A = (0, 0)$, $B = (4, 0)$, $C = (0, 3)$, and then run Euler\u2019s check — the formula $OI^2 = R^2 - 2Rr$ against the coordinate distance between the two centres.',
            solution: [
              'The incircle: legs on the axes give incenter $(r, r)$; by the checker $r = K/s = 6/6 = 1$, so $I = (1, 1)$ — tangent to $AB$ at $(1, 0)$, to $AC$ at $(0, 1)$, and to $BC$ (the line $3x + 4y = 12$) at $(1.6, 1.8)$, all three distances equal to 1.',
              'The circumcircle: the right angle puts the circumcentre at the hypotenuse\u2019s midpoint $O = (2, 1.5)$, with $R = 5/2 = 2.5$ — checked: $OA = \\sqrt{4 + 2.25} = 2.5 = OB = OC$.',
              'Euler\u2019s formula: $OI^2 = R^2 - 2Rr = 6.25 - 5 = 1.25$, so $OI = \\sqrt{1.25} = 1.1180340$.',
              'Coordinate check: $OI^2 = (2-1)^2 + (1.5-1)^2 = 1 + 0.25 = 1.25$ — the same $1.25$, digit for digit.',
              'Inequality read: $R = 2.5 \\ge 2r = 2$, with slack — this triangle is NOT the equality case (that is the equilateral\u2019s alone, $r = R/2$).',
            ],
            answer: 'incircle r = 1 at I = (1, 1); circumcircle R = 2.5 at O = (2, 1.5); Euler: OI² = 1.25, OI = 1.1180340, coordinate distance agrees.',
            figures: [
              {
                caption: 'Exercise 12, solved on the figure: the 3-4-5 witness with both circles — incircle r = 1 at (1,1), circumcircle R = 2.5 at (2,1.5), the amber OI segment, and Euler\u2019s check OI² = 6.25 − 5 = 1.25 → OI = 1.1180340 against the coordinate √1.25.',
                svg: geo84SolBuild('The 3-4-5 triangle with its incircle and circumcircle drawn, the two centres marked, the amber segment OI joining them labelled 1.1180340, orange tangent points on all three sides, and the Euler check printed beneath.'),
              },
            ],
          },
          {
            q: 'The pentagon\u2019s golden computation: for the regular pentagon inscribed in the circle of radius 5, compute the side $s = 2r\\sin 36°$ and the diagonal $d = 2r\\sin 72°$; then show that $d/s$ equals the golden ratio $\\varphi = (1 + \\sqrt{5})/2$, and verify $\\varphi \\cdot s = d$ to all printed digits.',
            solution: [
              'Side: $s = 2 \\cdot 5 \\sin 36° = 5.8778525$.',
              'Diagonal: the diagonal spans two steps, so $d = 2 \\cdot 5 \\sin 72° = 9.5105652$.',
              'Ratio: $d/s = 9.5105652/5.8778525 = 1.6180340$ — and the golden ratio is $\\varphi = (1 + \\sqrt{5})/2 = 1.6180340$: equal to seven decimals.',
              'The exact reason: $\\sin 72°/\\sin 36° = 2\\cos 36°$, and $2\\cos 36° = \\varphi$ exactly (the pentagon\u2019s isosceles triangle carries $\\cos 36° = \\varphi/2$, the $\\sqrt{5}$ ground of Lesson 8.1).',
              'Verification: $\\varphi \\cdot s = 1.6180340 \\times 5.8778525 = 9.5105652$ — the diagonal, to every printed digit. (This is why the pentagon is constructible: $\\sqrt{5}$ is a constructible number, so $\\varphi$ is, so the pentagon\u2019s ground is reachable.)',
            ],
            answer: 's = 5.8778525; d = 9.5105652; d/s = φ = 1.6180340 exactly, and φ·s = 9.5105652.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Explain why EVERY triangle obeys Euler\u2019s inequality $R \\ge 2r$ — from formula (8.1) alone — and characterise the equality case. Then test the inequality on the 13-14-15 triangle ($R = abc/(4K) = 8.125$, $r = 4$) and on the witness.',
            solution: [
              'Euler\u2019s formula: $OI^2 = R^2 - 2Rr$.',
              'The left side is a squared DISTANCE, so it cannot be negative: $OI^2 \\ge 0$ — a fact about the plane, independent of the triangle.',
              'Hence $R^2 - 2Rr \\ge 0$; and $R > 0$, so dividing by $R$ gives $R \\ge 2r$ for EVERY triangle.',
              'Equality $R = 2r$ forces $OI = 0$: the two centres coincide. That happens exactly when the angle bisectors and side bisectors are the same lines — the equilateral triangle, where indeed $r = R/2$ (the 30-60-90 cross-section).',
              'Tests: the witness $R = 2.5 \\ge 2r = 2$ ✓ (slack $OI^2 = 1.25$); the fresh 13-14-15 triangle $R = 8.125 \\ge 2r = 8$ ✓ (slack $OI^2 = 8.125^2 - 65 = 1.015625$); the equilateral at $R = 5$: $r = 2.5$, equality, $OI = 0$ ✓. The inequality never blinks.',
            ],
            answer: 'OI² = R² − 2Rr ≥ 0 forces R ≥ 2r for every triangle; equality iff equilateral (r = R/2). Witness: 2.5 ≥ 2; 13-14-15: 8.125 ≥ 8.',
          },
          {
            q: 'The census applied: for each of $n = 12$, $15$, $9$, $14$, $21$, decide constructibility from the criterion $n = 2^a \\times$ DISTINCT Fermat primes, and give the blocking factor where the answer is no.',
            solution: [
              '$n = 12$: strip the power of two, $12 = 4 \\times 3$ — a single Fermat prime 3, distinct by default. CONSTRUCTIBLE (bisect the hexagon\u2019s arcs once).',
              '$n = 15$: $15 = 3 \\times 5$ — two DIFFERENT Fermat primes, distinctness respected. CONSTRUCTIBLE (this is why the arc trick\u2019s 15-gon works).',
              '$n = 9$: $9 = 3^2$ — the Fermat prime 3 REPEATED; distinctness is part of the law. NOT constructible.',
              '$n = 14$: $14 = 2 \\times 7$ — the factor 7 is prime but not Fermat. NOT constructible (the heptagon\u2019s curse, doubled).',
              '$n = 21$: $21 = 3 \\times 7$ — the 3 is fine but the 7 sabotages the product; one forbidden factor poisons all. NOT constructible.',
              'Pattern: the criterion is unforgiving in two ways — primes must be Fermat, and no Fermat prime may repeat. Both failures are provable impossibilities, not gaps in technique.',
            ],
            answer: '12: yes (4×3); 15: yes (3×5); 9: no (3 repeated); 14: no (7 not Fermat); 21: no (7 poisons the product).',
          },
        ] },
      ],
    },
    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
