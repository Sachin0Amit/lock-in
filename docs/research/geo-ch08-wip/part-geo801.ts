import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — deep pine family,   */
/* hue-shifted to the construction chapter)                            */
/* ------------------------------------------------------------------ */
const c81 = {
  ink: '#064e3b', // primary text — deep pine ink
  mid: '#047857', // mid pine — circles, arcs, axes
  teal: '#0f766e', // captions, bisectors, secondary structure
  amber: '#d97706', // sums, motion arrows, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // centres, right angles, the impossible ✗
  green: '#16a34a', // verdicts, SSS ticks, constructible yes
  panel: '#d1fae5', // pine tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#a7f3d0', // light separators (bar fills)
  faint: '#6ee7b7', // faint arcs, grids
  white: '#ffffff',
  paper: '#ecfdf5',
}
const f81 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo81 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo81Txt = (
  x: number, y: number, s: string,
  size = 13, color = c81.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f81}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo81Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c81.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo81Dot = (x: number, y: number, color = c81.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo81Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo81RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c81.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo81Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo81Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo81Circ = (cx: number, cy: number, r: number, color = c81.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** filled sector: math angles m0..m1 in degrees, anticlockwise positive */
const geo81Sector = (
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
const geo81Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 4.5, gap = 5.5): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const vx = -uy, vy = ux
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo81Line(x + ux * o - vx * half, y + uy * o - vy * half, x + ux * o + vx * half, y + uy * o + vy * half, color, 2.2)
  }
  return s
}

const geo81Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g81num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the two-tools plate                                */
/* ------------------------------------------------------------------ */
const geo81Tools = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo81Txt(320, 24, 'THE TWO TOOLS AND THE THREE RIGHTS', 13, c81.ink, 'middle', '700'))
  // left panel: the straightedge — a plain unmarked ruler
  parts.push(geo81Txt(175, 60, 'the straightedge', 12.5, c81.mid, 'middle', '700'))
  parts.push(`<rect x="65" y="90" width="220" height="34" rx="5" fill="${c81.panel}" stroke="${c81.ink}" stroke-width="2"/>`)
  parts.push(geo81Line(85, 107, 265, 107, c81.faint, 1.4))
  parts.push(geo81Txt(175, 112, 'NO marks · NO scale', 11, c81.teal))
  parts.push(geo81Dot(85, 190, c81.ink, 4.5), geo81Dot(265, 190, c81.ink, 4.5))
  parts.push(geo81Line(85, 190, 265, 190, c81.mid, 2.8))
  parts.push(geo81Txt(72, 208, 'P', 12.5, c81.ink), geo81Txt(278, 208, 'Q', 12.5, c81.ink))
  parts.push(geo81Txt(175, 240, 'right 1: draw the line through two points', 11.5, c81.ink))
  parts.push(geo81Txt(175, 262, '(and extend any segment as far as needed)', 11, c81.teal))
  // right panel: the compass — two legs, and it collapses on lift
  parts.push(geo81Txt(470, 60, 'the compass', 12.5, c81.mid, 'middle', '700'))
  const hx = 470, hy = 100
  parts.push(geo81Line(hx, hy, 415, 245, c81.ink, 3))
  parts.push(geo81Line(hx, hy, 525, 245, c81.ink, 3))
  parts.push(geo81Dot(hx, hy, c81.red, 5))
  parts.push(geo81Dot(415, 245, c81.amber, 4.5), geo81Dot(525, 245, c81.amber, 4.5))
  parts.push(geo81Txt(404, 264, 'point', 11, c81.amber))
  parts.push(geo81Txt(537, 264, 'pencil', 11, c81.amber))
  parts.push(geo81Arc(hx, hy, 148, 1.18, 1.96, c81.mid, 2.4, ''))
  parts.push(geo81Txt(470, 300, 'right 2: circle with any centre and radius', 11.5, c81.ink))
  parts.push(geo81Txt(470, 322, 'right 3: the compass COLLAPSES on lift —', 11, c81.orange))
  parts.push(geo81Txt(470, 340, 'Euclid turns this defect into I.2', 11, c81.teal))
  parts.push(geo81Line(40, 370, 600, 370, c81.sep, 1.6))
  parts.push(geo81Txt(320, 392, 'two tools, three rights — and everything in this chapter is built from them alone', 12, c81.teal))
  return geo81Svg(640, 410, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — Euclid I.1: the two-arc equilateral                */
/* ------------------------------------------------------------------ */
const geo81Equi = (aria: string): string => {
  const parts: string[] = []
  const u = 50
  const px = (x: number): number => 140 + x * u
  const py = (y: number): number => 340 - y * u
  const A: [number, number] = [px(0), py(0)], B: [number, number] = [px(6), py(0)]
  const C: [number, number] = [px(3), py(3 * Math.sqrt(3))]
  const M: [number, number] = [px(3), py(0)]
  parts.push(geo81Txt(320, 24, 'EUCLID I.1 — TWO ARCS RAISE THE EQUILATERAL', 13, c81.ink, 'middle', '700'))
  // the two construction arcs (r = 6 = AB), the portions that matter
  parts.push(geo81Arc(A[0], A[1], 6 * u, (-46 * Math.PI) / 180, 0, c81.mid, 2.4))
  parts.push(geo81Arc(B[0], B[1], 6 * u, Math.PI, (240 * Math.PI) / 180, c81.mid, 2.4))
  // faint full circles to show where the arcs came from
  parts.push(geo81Circ(A[0], A[1], 6 * u, c81.faint, 1.4, '4 5'))
  parts.push(geo81Circ(B[0], B[1], 6 * u, c81.faint, 1.4, '4 5'))
  // the triangle
  parts.push(geo81Poly([A, B, C], c81.panel, 0.55, c81.ink, 2.8))
  // the height
  parts.push(geo81Line(C[0], C[1], M[0], M[1], c81.amber, 2, '5 4'))
  parts.push(geo81RA(M[0], M[1], 0, -1, 1, 0, 12, c81.amber))
  // ticks: single on CA, CB, AB (all equal)
  parts.push(geo81Tick((A[0] + C[0]) / 2, (A[1] + C[1]) / 2, 60, c81.green, 1))
  parts.push(geo81Tick((B[0] + C[0]) / 2, (B[1] + C[1]) / 2, -60, c81.green, 1))
  parts.push(geo81Tick((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 0, c81.green, 1))
  // dots + labels
  parts.push(geo81Dot(A[0], A[1], c81.red, 4.5), geo81Dot(B[0], B[1], c81.red, 4.5), geo81Dot(C[0], C[1], c81.red, 4.5), geo81Dot(M[0], M[1], c81.amber, 3.5))
  parts.push(geo81Txt(A[0] - 14, A[1] + 16, 'A', 12.5, c81.ink), geo81Txt(B[0] + 14, B[1] + 16, 'B', 12.5, c81.ink), geo81Txt(C[0], C[1] - 12, 'C', 12.5, c81.ink), geo81Txt(M[0] + 6, M[1] + 16, 'M', 12, c81.amber, 'start'))
  parts.push(geo81Txt(px(3), py(0) + 30, 'base AB = 6', 11.5, c81.ink))
  parts.push(geo81Txt(px(1.1), py(2.1), 'arc r = 6, centre A', 11, c81.mid, 'middle'))
  parts.push(geo81Txt(px(5.1), py(2.1), 'arc r = 6, centre B', 11, c81.mid, 'middle'))
  parts.push(geo81Txt(C[0] + 14, (C[1] + M[1]) / 2 + 20, 'height = 3√3 ≈ 5.1961524', 11.5, c81.amber, 'start'))
  parts.push(geo81Txt(320, 396, 'CA = CB = AB = 6 — SSS seals the triangle', 12, c81.teal))
  return geo81Svg(640, 414, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the 60° angle from the equilateral             */
/* ------------------------------------------------------------------ */
const geo81SolSixty = (aria: string): string => {
  const parts: string[] = []
  const P: [number, number] = [110, 300], Q: [number, number] = [330, 300]
  const r = 220
  const R: [number, number] = [P[0] + r * Math.cos((60 * Math.PI) / 180), P[1] - r * Math.sin((60 * Math.PI) / 180)]
  parts.push(geo81Txt(320, 22, 'ILLUSTRATION 1 — A 60° ANGLE AT P, ON THE RAY PQ', 13, c81.ink, 'middle', '700'))
  parts.push(geo81Line(P[0], P[1], 545, P[1], c81.ink, 2.8))
  parts.push(geo81Head(545, P[1], 0, c81.ink))
  parts.push(geo81Arc(P[0], P[1], r, 0, (-60 * Math.PI) / 180, c81.mid, 2.4, '6 5'))
  parts.push(geo81Arc(Q[0], Q[1], r, Math.PI, (240 * Math.PI) / 180, c81.mid, 2.4, '6 5'))
  parts.push(geo81Line(P[0], P[1], R[0], R[1], c81.orange, 3))
  parts.push(geo81Line(Q[0], Q[1], R[0], R[1], c81.teal, 2, '4 4'))
  parts.push(geo81Arc(P[0], P[1], 78, 0, (-60 * Math.PI) / 180, c81.red, 2.4))
  parts.push(geo81Dot(P[0], P[1], c81.red, 4.5), geo81Dot(Q[0], Q[1], c81.ink, 4.5), geo81Dot(R[0], R[1], c81.red, 4.5))
  parts.push(geo81Txt(P[0] - 16, P[1] + 16, 'P', 12.5, c81.ink), geo81Txt(Q[0], Q[1] + 20, 'Q', 12.5, c81.ink), geo81Txt(R[0] - 4, R[1] - 12, 'R', 12.5, c81.ink))
  parts.push(geo81Txt(390, 292, 'arc r, centre P', 11, c81.mid))
  parts.push(geo81Txt(178, 130, 'arc r, centre Q', 11, c81.mid))
  parts.push(geo81Txt(214, 296, '60°', 12.5, c81.red, 'start'))
  parts.push(geo81Txt(330, 352, 'PQ = QR = RP = r — equilateral by SSS, so angle RPQ = 60°', 12, c81.teal))
  return geo81Svg(640, 372, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the compass walk and the hexagon                   */
/* ------------------------------------------------------------------ */
const geo81Walk = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 240, r = 150
  const pt = (k: number): [number, number] => [cx + r * Math.cos(((-90 + 60 * k) * Math.PI) / 180), cy + r * Math.sin(((-90 + 60 * k) * Math.PI) / 180)]
  const hex: Array<[number, number]> = [0, 1, 2, 3, 4, 5].map(pt)
  parts.push(geo81Txt(320, 24, 'THE COMPASS WALK — SIX STEPS OF 60° CLOSE THE CIRCLE', 13, c81.ink, 'middle', '700'))
  parts.push(geo81Poly(hex, c81.panel2, 0.45, c81.mid, 2.6))
  parts.push(geo81Circ(cx, cy, r, c81.faint, 1.4, '4 5'))
  // the two radii bounding the first 60° step, with the angle marked
  parts.push(geo81Line(cx, cy, hex[0][0], hex[0][1], c81.ink, 2))
  parts.push(geo81Line(cx, cy, hex[1][0], hex[1][1], c81.ink, 2))
  parts.push(geo81Arc(cx, cy, 46, ((-90) * Math.PI) / 180, ((-30) * Math.PI) / 180, c81.red, 2.2))
  parts.push(geo81Txt(388, 186, '60°', 12, c81.red))
  // step arrows around the rim, numbered 1..6
  for (let k = 0; k < 6; k++) {
    const a0 = (-90 + 60 * k + 4) * (Math.PI / 180), a1 = (-90 + 60 * (k + 1) - 4) * (Math.PI / 180)
    parts.push(geo81Arc(cx, cy, r + 10, a0, a1, c81.orange, 2.2))
    const am = (-90 + 60 * k + 30) * (Math.PI / 180)
    parts.push(geo81Head(cx + (r + 10) * Math.cos(a1), cy + (r + 10) * Math.sin(a1), (60 * k + 64), c81.orange, 7))
    parts.push(geo81Txt(cx + 186 * Math.cos(am), cy + 186 * Math.sin(am) + 4, String(k + 1), 11.5, c81.orange))
  }
  // side = r label
  parts.push(geo81Txt((hex[2][0] + hex[3][0]) / 2 - 34, (hex[2][1] + hex[3][1]) / 2 + 18, 'side = r', 11.5, c81.teal))
  parts.push(geo81Dot(cx, cy, c81.red, 4.5))
  hex.forEach((p) => parts.push(geo81Dot(p[0], p[1], c81.ink, 4)))
  parts.push(geo81Txt(cx + 12, cy + 16, 'O', 12, c81.red, 'start'))
  parts.push(geo81Txt(320, 424, 'each step: the arc of radius r centred at the current point cuts the circle 60° on', 11.5, c81.ink))
  parts.push(geo81Txt(320, 444, '6 × 60 = 360 — the walk closes: the regular hexagon, side exactly r', 12, c81.teal))
  return geo81Svg(640, 462, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the 90° construction (60 + 30)                     */
/* ------------------------------------------------------------------ */
const geo81Ninety = (aria: string): string => {
  const parts: string[] = []
  const P: [number, number] = [120, 330]
  const ray = (m: number, L: number): [number, number] => [P[0] + L * Math.cos((m * Math.PI) / 180), P[1] - L * Math.sin((m * Math.PI) / 180)]
  const E0 = ray(0, 350), E30 = ray(30, 290), E60 = ray(60, 300), E90 = ray(90, 300)
  const Q: [number, number] = ray(0, 140)
  const R = ray(60, 140)
  parts.push(geo81Txt(320, 24, 'THE 90° CONSTRUCTION — 60 + 30 = 90', 13, c81.ink, 'middle', '700'))
  // construction arcs (dashed faint)
  parts.push(geo81Arc(P[0], P[1], 140, (-70 * Math.PI) / 180, 0, c81.faint, 1.6, '4 5'))
  parts.push(geo81Arc(Q[0], Q[1], 140, Math.PI, (240 * Math.PI) / 180, c81.faint, 1.6, '4 5'))
  // rays: base 0°, bisector 30°, equilateral 60°, vertical 90°
  parts.push(geo81Line(P[0], P[1], E0[0], E0[1], c81.ink, 2.8))
  parts.push(geo81Head(E0[0], E0[1], 0, c81.ink))
  parts.push(geo81Line(P[0], P[1], E30[0], E30[1], c81.teal, 2.2, '6 5'))
  parts.push(geo81Line(P[0], P[1], E60[0], E60[1], c81.mid, 2.8))
  parts.push(geo81Line(P[0], P[1], E90[0], E90[1], c81.amber, 3.2))
  parts.push(geo81RA(P[0], P[1], 1, 0, 0, -1, 16, c81.amber))
  // angle marks
  parts.push(geo81Arc(P[0], P[1], 85, 0, (-60 * Math.PI) / 180, c81.mid, 2.2))
  parts.push(geo81Arc(P[0], P[1], 55, 0, (-30 * Math.PI) / 180, c81.teal, 2))
  parts.push(geo81Arc(P[0], P[1], 110, (-60 * Math.PI) / 180, (-90 * Math.PI) / 180, c81.amber, 2.2))
  parts.push(geo81Txt(ray(30, 118)[0] + 16, ray(30, 118)[1] + 4, '60°', 12, c81.mid))
  parts.push(geo81Txt(ray(14, 74)[0] + 12, ray(14, 74)[1] + 6, '30°', 11.5, c81.teal))
  parts.push(geo81Txt(ray(75, 132)[0] + 22, ray(75, 132)[1], '30°', 11.5, c81.amber))
  parts.push(geo81Txt(ray(45, 148)[0] + 20, ray(45, 148)[1] + 4, '90°', 12.5, c81.amber, 'start'))
  // points
  parts.push(geo81Dot(P[0], P[1], c81.red, 4.5), geo81Dot(Q[0], Q[1], c81.ink, 4), geo81Dot(R[0], R[1], c81.ink, 4))
  parts.push(geo81Txt(P[0] - 14, P[1] + 16, 'P', 12.5, c81.ink), geo81Txt(Q[0] + 2, Q[1] + 18, 'Q', 12.5, c81.ink), geo81Txt(R[0] + 14, R[1] - 6, 'R', 12.5, c81.ink))
  parts.push(geo81Txt(E90[0] - 12, E90[1] + 14, 'V', 12.5, c81.amber))
  parts.push(geo81Txt(320, 386, 'bisect the 60°, copy the 30° up onto it — V stands at 90°', 12, c81.teal))
  return geo81Svg(640, 404, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the constructible-angle ladder dial                */
/* ------------------------------------------------------------------ */
const geo81Dial = (aria: string): string => {
  const parts: string[] = []
  const V: [number, number] = [210, 400]
  const ray = (m: number, L: number): [number, number] => [V[0] + L * Math.cos((m * Math.PI) / 180), V[1] - L * Math.sin((m * Math.PI) / 180)]
  const rungs: Array<{ m: number; c: string; tag: string }> = [
    { m: 15, c: c81.teal, tag: 'half' },
    { m: 22.5, c: c81.teal, tag: 'half' },
    { m: 30, c: c81.mid, tag: 'generator' },
    { m: 45, c: c81.teal, tag: 'half' },
    { m: 60, c: c81.mid, tag: 'generator' },
    { m: 75, c: c81.amber, tag: 'sum' },
    { m: 90, c: c81.mid, tag: 'generator' },
    { m: 105, c: c81.amber, tag: 'sum' },
    { m: 120, c: c81.amber, tag: 'sum' },
  ]
  parts.push(geo81Txt(320, 24, 'THE CONSTRUCTIBLE-ANGLE LADDER — THE DIAL', 13, c81.ink, 'middle', '700'))
  parts.push(geo81Line(V[0], V[1], 540, V[1], c81.faint, 1.6))
  parts.push(geo81Txt(540, V[1] + 16, '0°', 11, c81.faint))
  parts.push(geo81Arc(V[0], V[1], 244, 0, (-120 * Math.PI) / 180, c81.faint, 1.6, '5 5'))
  for (const rung of rungs) {
    const e = ray(rung.m, 300)
    parts.push(geo81Line(V[0], V[1], e[0], e[1], rung.c, 2.6))
    const l = ray(rung.m, 320)
    parts.push(geo81Txt(l[0], l[1] + 4, `${rung.m}°`, 11.5, rung.c))
  }
  parts.push(geo81Dot(V[0], V[1], c81.red, 4.5))
  parts.push(geo81Txt(V[0] - 8, V[1] + 16, 'P', 12, c81.red, 'end'))
  // legend
  parts.push(geo81Line(70, 432, 106, 432, c81.mid, 2.6), geo81Txt(112, 436, 'generators 30, 60, 90 — from I.1 and its bisection', 11.5, c81.mid, 'start'))
  parts.push(geo81Line(70, 452, 106, 452, c81.teal, 2.6), geo81Txt(112, 456, 'halves 15, 22.5, 45 — one compass move each', 11.5, c81.teal, 'start'))
  return geo81Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the impossibles plate                              */
/* ------------------------------------------------------------------ */
const geo81Imposs = (aria: string): string => {
  const parts: string[] = []
  const cross = (x: number, y: number): string =>
    geo81Line(x - 9, y - 9, x + 9, y + 9, c81.red, 2.6) + geo81Line(x - 9, y + 9, x + 9, y - 9, c81.red, 2.6)
  parts.push(geo81Txt(320, 24, 'THE THREE FAMOUS IMPOSSIBLES — CLOSED, NOT MERELY HARD', 13, c81.ink, 'middle', '700'))
  // panel A: trisection of 60°
  const P: [number, number] = [130, 290]
  const ray = (m: number, L: number): [number, number] => [P[0] + L * Math.cos((m * Math.PI) / 180), P[1] - L * Math.sin((m * Math.PI) / 180)]
  parts.push(geo81Line(P[0], P[1], ray(0, 110)[0], ray(0, 110)[1], c81.ink, 2.4))
  parts.push(geo81Line(P[0], P[1], ray(60, 110)[0], ray(60, 110)[1], c81.ink, 2.4))
  parts.push(geo81Line(P[0], P[1], ray(20, 100)[0], ray(20, 100)[1], c81.teal, 1.8, '4 4'))
  parts.push(geo81Line(P[0], P[1], ray(40, 100)[0], ray(40, 100)[1], c81.teal, 1.8, '4 4'))
  parts.push(cross(202, 218))
  parts.push(geo81Txt(130, 318, 'trisect the 60°: the 20° rays', 11.5, c81.ink))
  parts.push(geo81Txt(130, 336, 'do not exist for the compass', 11.5, c81.ink))
  parts.push(geo81Txt(130, 356, 'cubic: 8x³ − 6x − 1 = 0', 11, c81.teal))
  // panel B: doubling the cube
  const sq = (x: number, y: number, s: number): string => {
    const d = s * 0.42
    return geo81Poly([[x, y - s], [x + s, y - s], [x + s, y], [x, y]], c81.panel, 0.5, c81.ink, 2) +
      geo81Poly([[x, y - s], [x + d, y - s - d], [x + s + d, y - s - d], [x + s, y - s]], c81.panel2, 0.7, c81.ink, 2) +
      geo81Poly([[x + s, y], [x + s + d, y - d], [x + s + d, y - s - d], [x + s, y - s]], c81.panel2, 0.7, c81.ink, 2)
  }
  parts.push(sq(70, 268, 44))
  parts.push(sq(122, 276, 56))
  parts.push(cross(214, 236))
  parts.push(geo81Txt(150, 318, 'double the altar\u2019s volume:', 11.5, c81.ink))
  parts.push(geo81Txt(150, 336, 'side ∛2 = 1.2599210', 11.5, c81.ink))
  parts.push(geo81Txt(150, 356, 'degree 3 — no tower of √s', 11, c81.teal))
  // panel C: squaring the circle
  parts.push(geo81Circ(392, 240, 44, c81.mid, 2.4))
  parts.push(`<rect x="478" y="196" width="88" height="88" fill="${c81.panel}" fill-opacity="0.5" stroke="${c81.ink}" stroke-width="2"/>`)
  parts.push(cross(452, 240))
  parts.push(geo81Txt(470, 318, 'square the circle at r = 1:', 11.5, c81.ink))
  parts.push(geo81Txt(470, 336, 'side √π = 1.7724539', 11.5, c81.ink))
  parts.push(geo81Txt(470, 356, 'π transcendental (Lindemann 1882)', 11, c81.teal))
  parts.push(geo81Line(36, 382, 604, 382, c81.sep, 1.6))
  parts.push(geo81Txt(320, 402, 'each plate carries its barrier: the cubic, the degree, the transcendence', 12, c81.teal))
  return geo81Svg(640, 420, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the Fermat census                                  */
/* ------------------------------------------------------------------ */
const geo81Fermat = (aria: string): string => {
  const parts: string[] = []
  const YES = new Set([3, 4, 5, 6, 8, 10, 12, 15, 16, 17, 20])
  parts.push(geo81Txt(320, 24, 'THE FERMAT CENSUS, n ≤ 20 — WHO MAY BE CONSTRUCTED', 13, c81.ink, 'middle', '700'))
  for (let i = 0; i < 9; i++) {
    const n = 3 + i, x = 92 + 56 * i, y = 140
    const yes = YES.has(n)
    parts.push(`<circle cx="${x}" cy="${y}" r="23" fill="${yes ? c81.green : c81.red}" fill-opacity="${yes ? 0.22 : 0.14}" stroke="${yes ? c81.green : c81.red}" stroke-width="2"/>`)
    parts.push(geo81Txt(x, y + 4, String(n), 12.5, yes ? c81.green : c81.red))
    if (n === 17) parts.push(geo81Txt(x, y - 32, 'Gauss 1796', 11, c81.amber))
  }
  for (let i = 0; i < 9; i++) {
    const n = 12 + i, x = 92 + 56 * i, y = 252
    const yes = YES.has(n)
    parts.push(`<circle cx="${x}" cy="${y}" r="23" fill="${yes ? c81.green : c81.red}" fill-opacity="${yes ? 0.22 : 0.14}" stroke="${yes ? c81.green : c81.red}" stroke-width="2"/>`)
    parts.push(geo81Txt(x, y + 4, String(n), 12.5, yes ? c81.green : c81.red))
  }
  parts.push(`<rect x="150" y="316" width="14" height="14" fill="${c81.green}" fill-opacity="0.35" stroke="${c81.green}" stroke-width="1.6"/>`)
  parts.push(geo81Txt(172, 327, 'YES — n = 2^a × distinct Fermat primes', 11.5, c81.green, 'start'))
  parts.push(`<rect x="150" y="340" width="14" height="14" fill="${c81.red}" fill-opacity="0.2" stroke="${c81.red}" stroke-width="1.6"/>`)
  parts.push(geo81Txt(172, 351, 'NO — a non-Fermat prime, or a repeated Fermat factor', 11.5, c81.red, 'start'))
  parts.push(geo81Txt(320, 396, 'yes: 3, 4, 5, 6, 8, 10, 12, 15, 16, 17, 20 · no: 7, 9, 11, 13, 14, 18, 19', 12, c81.ink))
  parts.push(geo81Txt(320, 416, '17 is the only prime on the list the ancients did not know — Gauss found it at 19', 11.5, c81.teal))
  return geo81Svg(640, 432, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the 17-gon glimpse                                 */
/* ------------------------------------------------------------------ */
const geo81Seventeen = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 250, r = 170
  const n = 17
  const pts: Array<[number, number]> = []
  for (let k = 0; k < n; k++) {
    const a = ((-90 + (360 / n) * k) * Math.PI) / 180
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)])
  }
  parts.push(geo81Txt(320, 24, 'THE REGULAR 17-GON — GAUSS, 1796 (AGE 19)', 13, c81.ink, 'middle', '700'))
  parts.push(geo81Circ(cx, cy, r, c81.faint, 1.4, '4 5'))
  parts.push(geo81Poly(pts, c81.panel, 0.4, c81.teal, 1.8))
  pts.forEach((p) => parts.push(geo81Dot(p[0], p[1], c81.teal, 2.6)))
  parts.push(geo81Line(cx, cy, pts[0][0], pts[0][1], c81.ink, 2))
  parts.push(geo81Line(cx, cy, pts[1][0], pts[1][1], c81.ink, 2))
  parts.push(geo81Arc(cx, cy, 52, ((-90) * Math.PI) / 180, ((-90 + 360 / 17) * Math.PI) / 180, c81.red, 2.4))
  parts.push(geo81Txt(398, 196, '360/17 = 21.1764706°', 11.5, c81.red))
  parts.push(geo81Dot(cx, cy, c81.red, 4.5))
  parts.push(geo81Txt(320, 436, '17 − 1 = 16 = 2⁴ : a degree 8 equation for cos(360/17),', 12, c81.teal))
  parts.push(geo81Txt(320, 454, 'solved by four nested square roots — Gauss 1796, age 19', 12, c81.teal))
  return geo81Svg(640, 468, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — equilateral on base 10 (exercise)              */
/* ------------------------------------------------------------------ */
const geo81SolEqui10 = (aria: string): string => {
  const parts: string[] = []
  const u = 24
  const px = (x: number): number => 90 + x * u
  const py = (y: number): number => 330 - y * u
  const A: [number, number] = [px(0), py(0)], B: [number, number] = [px(10), py(0)]
  const C: [number, number] = [px(5), py(5 * Math.sqrt(3))]
  const M: [number, number] = [px(5), py(0)]
  parts.push(geo81Txt(320, 22, 'EXERCISE 3, ON THE FIGURE — BASE 10, HEIGHT 5√3', 13, c81.ink, 'middle', '700'))
  parts.push(geo81Arc(A[0], A[1], 10 * u, (-44 * Math.PI) / 180, 0, c81.mid, 2.2, '6 5'))
  parts.push(geo81Arc(B[0], B[1], 10 * u, Math.PI, (236 * Math.PI) / 180, c81.mid, 2.2, '6 5'))
  parts.push(geo81Poly([A, B, C], c81.panel, 0.5, c81.ink, 2.6))
  parts.push(geo81Line(C[0], C[1], M[0], M[1], c81.amber, 2, '5 4'))
  parts.push(geo81RA(M[0], M[1], 0, -1, 1, 0, 11, c81.amber))
  parts.push(geo81Tick((A[0] + C[0]) / 2, (A[1] + C[1]) / 2, 60, c81.green, 1))
  parts.push(geo81Tick((B[0] + C[0]) / 2, (B[1] + C[1]) / 2, -60, c81.green, 1))
  parts.push(geo81Tick((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 0, c81.green, 1))
  parts.push(geo81Dot(A[0], A[1], c81.red, 4), geo81Dot(B[0], B[1], c81.red, 4), geo81Dot(C[0], C[1], c81.red, 4), geo81Dot(M[0], M[1], c81.amber, 3))
  parts.push(geo81Txt(A[0] - 12, A[1] + 14, 'A', 12, c81.ink), geo81Txt(B[0] + 12, B[1] + 14, 'B', 12, c81.ink), geo81Txt(C[0], C[1] - 10, 'C', 12, c81.ink), geo81Txt(M[0] + 6, M[1] + 14, 'M', 11, c81.amber, 'start'))
  parts.push(geo81Txt(C[0] + 12, (C[1] + M[1]) / 2 + 16, '5√3 ≈ 8.6602540', 11, c81.amber, 'start'))
  parts.push(geo81Txt(320, 376, 'AM = 5, AC = 10 → height = √(100 − 25) = 5√3 ≈ 8.6602540', 12, c81.teal))
  return geo81Svg(640, 394, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the hexagon walk at r = 5 (exercise)           */
/* ------------------------------------------------------------------ */
const geo81SolWalk5 = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 212, r = 130
  const pt = (k: number): [number, number] => [cx + r * Math.cos(((-90 + 60 * k) * Math.PI) / 180), cy + r * Math.sin(((-90 + 60 * k) * Math.PI) / 180)]
  const hex: Array<[number, number]> = [0, 1, 2, 3, 4, 5].map(pt)
  parts.push(geo81Txt(320, 22, 'EXERCISE 5, ON THE FIGURE — THE WALK AT r = 5', 13, c81.ink, 'middle', '700'))
  parts.push(geo81Poly(hex, c81.panel2, 0.4, c81.mid, 2.4))
  parts.push(geo81Circ(cx, cy, r, c81.faint, 1.4, '4 5'))
  for (let k = 0; k < 6; k++) {
    const a0 = (-90 + 60 * k + 5) * (Math.PI / 180), a1 = (-90 + 60 * (k + 1) - 5) * (Math.PI / 180)
    parts.push(geo81Arc(cx, cy, r + 9, a0, a1, c81.orange, 2))
    parts.push(geo81Head(cx + (r + 9) * Math.cos(a1), cy + (r + 9) * Math.sin(a1), (60 * k + 65), c81.orange, 6.5))
    const am = (-90 + 60 * k + 30) * (Math.PI / 180)
    parts.push(geo81Txt(cx + 158 * Math.cos(am), cy + 158 * Math.sin(am) + 4, String(k + 1), 11, c81.orange))
  }
  parts.push(geo81Line(cx, cy, hex[0][0], hex[0][1], c81.ink, 2))
  parts.push(geo81Line(cx, cy, hex[1][0], hex[1][1], c81.ink, 2))
  parts.push(geo81Arc(cx, cy, 40, ((-90) * Math.PI) / 180, ((-30) * Math.PI) / 180, c81.red, 2))
  parts.push(geo81Txt(376, 168, '60°', 11.5, c81.red))
  hex.forEach((p) => parts.push(geo81Dot(p[0], p[1], c81.ink, 3.5)))
  parts.push(geo81Dot(cx, cy, c81.red, 4))
  parts.push(geo81Txt((hex[3][0] + hex[4][0]) / 2 - 30, (hex[3][1] + hex[4][1]) / 2 + 16, 'side = r = 5', 11, c81.teal))
  parts.push(geo81Txt(320, 396, 'six steps of 60° close the walk: 6 × 60 = 360; side 5, perimeter 6 × 5 = 30', 12, c81.teal))
  return geo81Svg(640, 414, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — building 105° = 90 + 15 (exercise)             */
/* ------------------------------------------------------------------ */
const geo81Sol105 = (aria: string): string => {
  const parts: string[] = []
  const P: [number, number] = [110, 320]
  const ray = (m: number, L: number): [number, number] => [P[0] + L * Math.cos((m * Math.PI) / 180), P[1] - L * Math.sin((m * Math.PI) / 180)]
  parts.push(geo81Txt(320, 22, 'EXERCISE 10, ON THE FIGURE — 105 = 90 + 15', 13, c81.ink, 'middle', '700'))
  parts.push(geo81Line(P[0], P[1], 500, P[1], c81.faint, 1.8))
  parts.push(geo81Line(P[0], P[1], ray(90, 280)[0], ray(90, 280)[1], c81.mid, 2.6))
  parts.push(geo81Line(P[0], P[1], ray(15, 280)[0], ray(15, 280)[1], c81.teal, 2.2, '6 5'))
  parts.push(geo81Line(P[0], P[1], ray(105, 285)[0], ray(105, 285)[1], c81.amber, 3.2))
  parts.push(geo81Arc(P[0], P[1], 118, 0, (-90 * Math.PI) / 180, c81.mid, 2))
  parts.push(geo81Arc(P[0], P[1], 82, (-90 * Math.PI) / 180, (-105 * Math.PI) / 180, c81.teal, 2))
  parts.push(geo81Arc(P[0], P[1], 168, 0, (-105 * Math.PI) / 180, c81.amber, 2.2))
  parts.push(geo81Txt(ray(45, 132)[0] + 14, ray(45, 132)[1] + 2, '90°', 11.5, c81.mid))
  parts.push(geo81Txt(ray(97.5, 96)[0] - 4, ray(97.5, 96)[1] - 4, '15°', 11.5, c81.teal))
  parts.push(geo81Txt(ray(52.5, 186)[0] + 16, ray(52.5, 186)[1] + 2, '105°', 12, c81.amber, 'start'))
  parts.push(geo81Dot(P[0], P[1], c81.red, 4.5))
  parts.push(geo81Txt(P[0] - 14, P[1] + 14, 'P', 12, c81.ink))
  parts.push(geo81Txt(320, 356, 'the amber ray is the 90° ray with the 15° halving copied on top: 90 + 15 = 105', 12, c81.teal))
  return geo81Svg(640, 374, aria, parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo801: Lesson = {
  id: 'geo-the-compass-and-straightedge-discipline',
  number: '8.1',
  title: 'The Compass-and-Straightedge Discipline',
  concepts: ['straightedge', 'collapsing compass', 'construction', 'postulate', 'bisect', 'constructible angle', 'impossible construction'],
  objectives: [
    'Name the two classical tools, state the three construction rights the postulates grant, and say exactly why the straightedge carries no marks and the compass collapses on lift',
    'Perform and justify the founding construction Euclid I.1 — the equilateral triangle on a given base — by SSS, and compute its height $3\\sqrt{3} \\approx 5.1961524$ on base 6',
    'Run the compass walk: step a fixed radius six times around its own circle at 60° per step and close the regular hexagon (6 × 60 = 360)',
    'Build the constructible-angle ladder — 45, 22.5, 15, 75, 105, 120 — from 60 and 90 by bisecting and adding, one compass move per halving',
    'State the three famous impossibles (trisection of 60°, cube doubling, circle squaring) with the cubic-degree and transcendence reasons, and credit Wantzel 1837, Gauss 1796 and Lindemann 1882',
    'Apply the Fermat-prime polygon criterion to sort every n up to 20 into constructible and not, and describe Gauss\u2019s 17-gon as a degree-8 tower of square roots',
  ],
  prerequisites: ['geo-the-undefined-words-and-the-defined-ones', 'geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-the-congruence-criteria-sas-asa-aas-sss-rhs'],
  sources: ['geo-ch08-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the two tools and the three rights                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The two tools and the three rights' },
    {
      kind: 'para',
      text: 'Geometry has a branch where the proof and the picture are the same thing. A construction is an argument carried out with instruments: instead of writing "there exists a point equidistant from A and B", you put the compass on the paper and produce the point, and the sequence of moves IS the existence proof. For two thousand years the whole branch was governed by a discipline of almost monastic severity — exactly two tools, and exactly three things you may do with them. This lesson is about that discipline: what the tools are, what the postulates grant, how the founding construction works, how far the method reaches (a whole ladder of angles, a census of polygons), and — most dramatically — where it stops, at three problems the greatest mathematicians of antiquity could not crack and that took the nineteenth century to close.',
    },
    {
      kind: 'para',
      text: 'The first tool is the straightedge: a rigid bar with two parallel edges and NOTHING else. No centimetres, no inches, no marks of any kind — Figure F1 shows it deliberately blank. With it you may do one thing: draw the straight line through two given points (and extend an already-drawn segment as far as you like). Notice what is forbidden: you may not measure. A marked ruler would smuggle the entire arithmetic of lengths into the game through the back door — laying off a length "equal to 3" is an act no postulate of Chapter 4 authorises. The unmarked straightedge can only connect what already exists; it cannot import a number.',
    },
    {
      kind: 'para',
      text: 'The second tool is the compass, and the classical version is stranger than the one in your pencil case: Euclid\u2019s compass is COLLAPSING. You may set its legs to any opening, draw the circle with any centre and any radius — but when you lift it off the paper, the legs fall together and the opening is lost. You cannot carry a radius from one place to another the way a modern compass (or a set of dividers, which hold their opening) would. This sounds like a crippling restriction, and Euclid treats it as a feature: his Proposition I.2 shows how to re-place a length at a given point using only the collapsing compass — a small miracle of bookkeeping we will meet again in Lesson 8.2. The modern fixed compass is a convenience; the collapsing one is the honest tool of the postulates.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The two tools and the three construction rights',
      text: 'The straightedge draws the unique line through two given points (right 1: Postulate 1 in substance); it carries no marks and cannot measure. The compass draws the circle with any given centre and any given radius (right 2: Postulate 3 verbatim); the classical compass is collapsing — its opening survives only while it touches the paper (right 3 is the license to repeat: each postulate may be used as often as needed). A construction is a finite sequence of these moves; a point, line or circle is constructible if it can be so obtained. Nothing else is allowed: no measuring, no marked rulers, no protractors, no sliding.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the two-tools plate. Left: the straightedge, deliberately unmarked, doing its one job — connecting P and Q with a straight line. Right: the compass with its hinge (red), its point leg and its pencil leg, swinging an arc; the caption records the collapsing defect that Euclid converts into Proposition I.2.',
      svg: geo81Tools('Two-panel plate: on the left an unmarked straightedge (a blank ruler rectangle) drawing the line through points P and Q; on the right a compass with two legs hinged at a red point, one leg ending in a point and the other in a pencil tip, having swung an arc; annotations name the three construction rights and note that the classical compass collapses when lifted.'),
    },
    {
      kind: 'para',
      text: 'Why tie the tools to the postulates? Because the match is exact, and the exactness is the discipline. Postulate 1 says a straight line can be drawn from any point to any point — that is the straightedge. Postulate 2 says any limited line can be extended — the same straightedge, used again. Postulate 3 says a circle can be described with any centre and distance — that is the compass, and the phrase "any distance" is precisely the collapsing licence: the radius must be produced on the spot, from points already on the paper, every single time. Postulates 4 and 5 (all right angles are equal; the parallel postulate) are not construction moves at all — they are the axiomatic weather in which the constructions live. So the first three postulates are not descriptions of the tools; they ARE the tools, stated as assumptions.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) Through two given points, draw the straight line that joins them — the straightedge move, granted by Postulates 1 and 2.',
        '(ii) With any given centre and any radius already present on the paper, draw the circle — the compass move, granted by Postulate 3.',
        '(iii) Repeat (i) and (ii) as often as the argument needs — constructions are finite, but finiteness is the only limit on repetition.',
      ],
    },
    {
      kind: 'para',
      text: 'One more word on why constructions count as proofs, because the whole chapter stands on it. When Euclid writes "on a given finite straight line to construct an equilateral triangle", the claim is an existence claim: such a triangle exists. The construction demonstrates existence by producing the object in finitely many licensed moves, and the JUSTIFICATION — usually a congruence argument of the kind you practised in Chapter 2 — proves that what was produced really has the demanded property. Construction without justification is doodling; justification without construction is empty existence. The classical discipline always delivers both, in the order: moves first, then the proof that the moves did what they promised. Every item in this lesson follows that two-beat rhythm, and the exercises will ask you to supply the justification beat explicitly — that is where the examination marks live.',
    },
    {
      kind: 'para',
      text: 'The route from here. Section 2 performs the founding move — Euclid I.1, the equilateral triangle — and proves it by SSS, with the height $3\\sqrt{3} \\approx 5.1961524$ computed exactly on base 6. Section 3 turns the same arc-pair into a walk: step the radius around its own circle six times and the regular hexagon closes, because $6 \\times 60 = 360$. Section 4 builds the bisection family and the constructible-angle ladder — every angle obtainable from 60 and 90 by halving and adding. Section 5 states the theory honestly bounded: what the ladder cannot reach, and the three famous impossibles with their nineteenth-century explanations. Section 6 runs the Fermat census of constructible polygons and honours Gauss\u2019s 17-gon. Section 7 asks why the discipline survived the calculator, and hands the collaterals (SSS, the bisectors, the CPCT habit) forward to Lesson 8.2.',
    },

    /* -------------------------------------------------------------- */
    /* 2. Euclid I.1 — the equilateral triangle                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Euclid I.1: the equilateral triangle' },
    {
      kind: 'para',
      text: 'The very first proposition of the very first book of the Elements asks: on a given finite straight line, to construct an equilateral triangle. It is the founding move of the whole discipline — the first time the two tools are picked up together, and the template for every construction since: a short list of compass and straightedge moves, followed by a congruence proof that the result is what was promised. Take the given segment AB (we will run it with $AB = 6$, though the argument never uses the number) and perform exactly three moves.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) With centre A and radius AB, draw the circle (or the useful arc of it) — Postulate 3, radius produced on the spot.',
        '(ii) With centre B and radius BA, draw the matching arc — the same radius again, produced at the other end.',
        '(iii) The two arcs meet at a point C above the segment (and at a twin C\u2032 below); join C to A and C to B with the straightedge. Triangle ABC is the answer.',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — Euclid I.1 on base 6. The two arcs, each of radius 6 (centred A and B), meet at the apex C; the triangle ABC is shaded, the amber dashed segment is the height CM = 3√3 ≈ 5.1961524 with the right angle marked at its foot M, and the green ticks certify CA = CB = AB = 6.',
      svg: geo81Equi('Euclid I.1 construction on base AB of length 6: two arcs of radius 6 centred at A and B meeting at the apex C of the shaded equilateral triangle; the dashed amber height from C to the midpoint M measures 3 root 3, about 5.1961524, with a right-angle mark at M and tick marks showing all three sides equal.'),
    },
    {
      kind: 'para',
      text: 'Now the justification beat, in the two-beat rhythm the discipline demands. Why do the arcs meet at all, and why does the triangle they force have the demanded property? The second question is the easier one: C lies on the arc centred at A, so $CA = AB = 6$ as radii of one circle; C lies on the arc centred at B, so $CB = BA = 6$ for the same reason. All three sides of triangle ABC are equal to 6 — and by SSS, triangle ABC is congruent to any reference equilateral of side 6. Congruent triangles have equal corresponding angles (the CPCT habit from your congruence lesson), and the equilateral reference has all angles $60°$; hence every angle of ABC is $60°$. The construction does not approximate an equilateral triangle. It IS one, exactly, by the definition of the two circles it was born from.',
    },
    {
      kind: 'derivation',
      title: 'Why the two arcs meet where they meet',
      statement: 'Claim: the arcs of radius $r = AB$, centred at A and at B, meet at a point C with $CM \\perp AB$ at the midpoint $M$, and the height $CM = \\tfrac{\\sqrt{3}}{2}\\, AB$ — on base 6, $CM = 3\\sqrt{3} \\approx 5.1961524$. The argument is symmetry first, Pythagoras second.',
      steps: [
        {
          label: 'Symmetry pins the x-coordinate',
          formula: 'MA = MB = 3',
          explanation: 'The whole figure — two circles of equal radius 6 through each other\u2019s centres — is symmetric under the perpendicular reflection that swaps A and B. The point C, being the intersection of one arc from each side, must respect the symmetry: it sits on the axis, so its foot M on AB is the midpoint, $MA = MB = 3$. (The congruence proof below earns this without appealing to pictures: $CA = CB$ makes C equidistant from A and B, and the locus of points equidistant from two points is the perpendicular bisector.)',
        },
        {
          label: 'The right triangle under the apex',
          formula: 'AC^2 = AM^2 + CM^2',
          explanation: 'Drop the height $CM$. In the right triangle AMC the hypotenuse is the radius $AC = 6$ and one leg is the half-base $AM = 3$, so $CM^2 = 36 - 9 = 27$ and $CM = \\sqrt{27} = 3\\sqrt{3}$.',
        },
        {
          label: 'The pinned decimal',
          formula: 'CM = 3\\sqrt{3} \\approx 5.1961524',
          explanation: 'To seven decimal places, $\\sqrt{27} = 5.1961524$ — the height the figure prints, and the number this lesson\u2019s engine recomputes before the prose is allowed to stand. Note the general law already visible: height $= \\tfrac{\\sqrt{3}}{2} \\times$ base, since $3\\sqrt{3} = \\tfrac{\\sqrt{3}}{2} \\cdot 6$.',
        },
        {
          label: 'SSS seals the triangle',
          formula: '\\triangle ABC: \\; CA = CB = AB = 6',
          explanation: 'Both slanted sides are radii ($CA = 6$ from circle A, $CB = 6$ from circle B) and the base is the given 6, so the triangle is equilateral by SSS — and there is a twin apex $C\\prime$ below the base giving the mirror-image triangle, which is why the two FULL circles intersect twice.',
        },
      ],
      result: 'The arcs meet exactly on the perpendicular bisector of AB, at height $\\tfrac{\\sqrt{3}}{2}\\,AB$ ($3\\sqrt{3} \\approx 5.1961524$ on base 6); the triangle is equilateral by SSS, with every angle $60°$ by CPCT.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Euclid I.1 (the founding construction), with its exact hypotheses',
      text: 'On any given finite segment AB, an equilateral triangle can be constructed in three moves (two arcs of radius AB, one pair of joins), and the construction is correct: $CA = CB = AB$ because each slanted side is a radius of one of the two arcs, and SSS congruence against a reference equilateral forces every angle to be $60°$. The hypotheses are exactly the postulates: the radius $AB$ exists on the paper (so Postulate 3 applies), the joins are straightedge moves (Postulate 1), and the arcs genuinely meet — which Euclid quietly assumes from the diagram, and which modern axiomatisations (Lesson 8.3\u2019s continuity story) repair explicitly.',
    },
    {
      kind: 'para',
      text: 'A historical aside worth a full breath. Proposition I.2 — the very NEXT proposition in the Elements — exists purely to service the collapsing compass. Euclid shows there how to transfer a length to a given point WITHOUT lifting a fixed opening: the collapsing compass is enough, provided you rebuild the radius from scratch at the new location. The lesson the ancient text teaches is the one modern mathematics relearned constantly: restrictions breed technique. The I.1 two-arc pattern you just watched will do another tour of duty immediately — because if you keep stepping that same radius around, you do not get one triangle, you get a hexagon.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — construct a 60° angle at a given point P on a ray',
      steps: [
        'Draw the ray from P and mark any point Q on it at a comfortable radius r — the ray PQ will be the first side of the angle.',
        'Now with centre P and radius PQ, swing the arc above the ray (Postulate 3: the radius is already on the paper).',
        'So, with the SAME opening and without lifting the compass, place the point at Q and swing the second arc of radius r, cutting the first at R.',
        'Now join P to R with the straightedge. Triangle PQR has PQ = r by choice, and QR = PR = r because R lies on both arcs — all three sides equal, equilateral by SSS.',
        'Hence angle RPQ = 60°: the equilateral triangle forces all its angles to 60° by CPCT, and the angle at P is one of them.',
      ],
      answer: 'angle RPQ = 60° — the equilateral construction in three moves, justified by SSS and CPCT.',
      figures: [
        {
          caption: 'Illustration 1, on the figure: the ray PQ, the two dashed arcs of equal radius r centred at P and Q meeting at R, the orange join PR, and the 60° angle marked at P. The three sides PQ, QR, RP are all r — equilateral by SSS.',
          svg: geo81SolSixty('Construction of a 60 degree angle at point P on a ray PQ: two dashed arcs of equal radius, one centred at P and one centred at Q, meet at R above the ray; the segment PR is drawn and the angle at P between the ray and PR is marked 60 degrees; triangle PQR is equilateral with all sides r.'),
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 3. the compass walk and the 60° register                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The compass walk and the 60° register' },
    {
      kind: 'para',
      text: 'Keep the compass open to the same radius after I.1 finishes and go for a walk. Put the point on the apex C, swing the arc of radius $r$ centred at C, and mark where it cuts the circle you started from: the new point is exactly one equilateral-triangle step away, because the chord you just laid down subtends $60°$ at the centre. Do it again — point on the new mark, same radius, mark the next cut — and again, and count. After six steps you arrive back where you began, because each step advances the radius by a sixth of a full turn and $6 \\times 60 = 360$. The trace of the walk is the regular hexagon: six chords, each equal to the radius itself.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the compass walk. The arc of radius r centred at each landing point cuts the circle 60° on; the six numbered steps close after a full turn (6 × 60 = 360) and the trace is the regular hexagon with every side exactly r. The red central angle marks the first step.',
      svg: geo81Walk('A circle with a regular hexagon inscribed: six numbered orange step-arrows walk the rim in 60-degree jumps, the two radii of the first step frame a red central angle of 60 degrees, and the hexagon sides are labelled equal to the radius r, closing after six steps because six times 60 is 360.'),
    },
    {
      kind: 'para',
      text: 'The machine under the walk is worth its own sentence: a chord that subtends $60°$ at the centre has length $c = 2r\\sin 30° = r$ — the triangle formed by the two radii and the chord is isosceles with apex angle $60°$, hence equilateral, hence all three sides equal. That is why the hexagon\u2019s side is exactly the radius, and it is the same fact I.1 produced on a flat base: the equilateral angle and the sixth of a turn are one and the same thing seen from two sides. Walk the other direction and you close in six steps anticlockwise; walk with skip-one chords and you get the equilateral triangle inscribed in the same circle (the chord spanning $120°$ is $r\\sqrt{3}$). The compass walk is the register in which the whole classical theory of constructible polygons is written, and Chapter 6\u2019s hexagon was its first public performance.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The 60° register — one number, three costumes',
      text: 'The equilateral angle, the chord that equals the radius ($c = 2r\\sin 30° = r$), and the sixth of a full turn ($360/6 = 60$) are the same fact wearing three costumes. I.1 builds it with two arcs; the walk builds it six times; the hexagon draws it as a perimeter. Whenever a construction argument feels stuck, ask what the 60° register says about it — usually the equilateral triangle is already hiding in the figure.',
    },
    {
      kind: 'para',
      text: 'Notice how the walk also answers the question the collapsing compass raised in Section 1. Every step needs a radius "the same as before" — and every step manufactures it on the spot: the radius for the next arc is the chord just walked, present on the paper between the last two landing points. No fixed opening is ever carried. Euclid\u2019s fourth proposition of Book IV uses precisely this trick to inscribe the hexagon (and through it the triangle, by taking every second vertex) in a given circle — the register of this section, executed one proposition at a time.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the bisection family and the angle ladder                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The bisection family and the angle ladder' },
    {
      kind: 'para',
      text: 'One compass move divides any constructible angle in half. The move: with the compass open to any convenient radius, swing an arc across BOTH sides of the angle (centred at the vertex); then, with the SAME radius, swing equal arcs centred at the two points where the first arc crossed — they meet on the bisector. The justification is the SSS habit again: the two small triangles formed at the vertex have the two swing-radius sides equal, the two crossing-radius sides equal, and the vertex-to-meeting segment shared — three sides matched, so the two half-angles are equal by CPCT. From the generators 60 and 90 the family multiplies: halving 60 gives 30, halving 30 gives 15, halving 15 gives 7.5; halving 90 gives 45, halving 45 gives 22.5; and because two constructible angles can be ADDED (copy one on top of the other, a straightedge-and-compass routine justified by the same congruence machinery), sums fill in the rest of the dial: 75 = 45 + 30, 105 = 90 + 15, 120 = 60 + 60.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the 90° construction. From the ray PQ, the two dashed arcs build the 60° equilateral ray PR; the dashed 30° ray is its bisection; copying the 30° on top of the 60° ray erects the amber ray PV at exactly 90°, with the right angle marked at P. The Thales semicircle is the second, independent register for the same angle.',
      svg: geo81Ninety('Angle construction at point P: the horizontal ray PQ, the equilateral ray PR at 60 degrees built from two dashed arcs, the dashed bisection ray at 30 degrees, and the amber vertical ray PV at 90 degrees marked with a right angle; arcs and labels show 60, 30, 30 and the total 90 degrees.'),
    },
    {
      kind: 'para',
      text: 'The right angle therefore has TWO independent constructions, and the redundancy is a feature. The first: build 60 by I.1, bisect to 30, copy the 30 on top — Figure F4\u2019s route. The second is the semicircle: any point on the circle with diameter AB sees AB at a right angle (the Thales register — the inscribed-angle theorem of the next lesson, borrowed early), so erecting a perpendicular at A is one diameter and one semicircle away. Every angle on the ladder can be audited against both routes, and the exercises will make you do exactly that audit for 45°. What the two routes share is deeper than the result: both are finite sequences of licensed moves, both end in a congruence proof, and both produce the SAME number — because a construction is an existence proof, and existence proofs do not leave the value of what exists ambiguous.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the ladder dial. Nine rays from one vertex: the generators 30, 60 and 90 (pine), the halves 15, 22.5 and 45 (teal), and the sums 75, 105 and 120 (amber). Every ray is reachable from 60 and 90 by bisecting and adding. The 20° direction is deliberately absent — Section 5 proves no sequence of moves can reach it.',
      svg: geo81Dial('A fan of nine rays from a common vertex P over a horizontal baseline, coloured by family: pine rays at 30, 60 and 90 degrees (the generators), teal rays at 15, 22.5 and 45 (the halves), amber rays at 75, 105 and 120 (the sums), each ray labelled with its angle, with a legend naming the three families.'),
    },
    {
      kind: 'table',
      caption: 'The constructible-angle register to 120°: halves and sums of the two generators 60 and 90. The final row is the boundary the next section proves.',
      head: ['angle', 'recipe from the generators', 'family'],
      rows: [
        ['60°', 'I.1 itself — the equilateral angle', 'generator'],
        ['90°', '60 + 30 (bisect the 60, copy it up); or the Thales semicircle', 'generator'],
        ['30°', 'half of 60', 'halving'],
        ['45°', 'half of 90', 'halving'],
        ['15°', 'half of 30 (half of half of 60)', 'halving'],
        ['22.5°', 'half of 45', 'halving'],
        ['75°', '45 + 30', 'sum'],
        ['105°', '90 + 15', 'sum'],
        ['120°', '60 + 60 (two equilateral steps of the walk)', 'sum'],
        ['20°', 'no recipe exists — the cubic $8x^3 - 6x - 1 = 0$ keeps it off', 'not constructible'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 2 — construct a 45° angle at a point P, from scratch',
      steps: [
        'Build the 60° first: with centre P and any radius r swing an arc across the given ray, and with the same radius centred at the crossing point Q swing the second arc — their meeting R gives ray PR at 60°, equilateral by SSS.',
        'Now bisect the 60°: two equal small arcs centred at P and Q meet at S, and ray PS splits the equilateral angle into 30° + 30° (SSS again).',
        'So copy the 30° up onto the 60° ray — bisect the angle between ray PS and ray PR with the same two-arc trick to place the copy, and the new ray PV stands at 60 + 30 = 90°.',
        'Now bisect the right angle: equal arcs across both sides of angle RPV meet at T, and ray PT splits 90° into 45° + 45°.',
        'Hence angle TPQ = 45° — the chain 60 → (bisect) 30 → (copy up) 90 → (bisect) 45, every step licensed and every step justified by SSS congruence.',
      ],
      answer: 'angle TPQ = 45° — 60 to 30 to 90 to 45, two bisections and one angle-copy on the 60° register.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The examination contract: every move earns its line',
      text: 'A construction answer is marked on the JUSTIFICATION, not the picture. The examiner expects each compass move to name its licence (which postulate, which radius from the paper) and the closing argument to name its congruence (SSS for the bisection and for I.1; SAS or ASA when a copy is involved) — then the CPCT conclusion that the demanded angle or length really resulted. Write "by SSS, the two halves are equal" and the mark is yours; draw the arcs without a word and the mark is not. Lesson 8.2 will add the locus language on top of this contract.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the constructible-angle theory, honestly bounded            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The constructible-angle theory, honestly bounded' },
    {
      kind: 'para',
      text: 'What does the ladder of Section 4 actually reach? An honest theorem, stated with its boundary. Every angle obtainable from the generators 60 and 90 by finitely many halvings, sums and differences is constructible — the ladder descends by powers of two ($90 \\to 45 \\to 22.5 \\to 11.25$, $60 \\to 30 \\to 15 \\to 7.5$) and fills in by addition (75, 105, 120, and 120\u2032s halves). But the converse is the point: NOT every angle is on the ladder. The most famous absent rung is 20°, one third of the equilateral angle — and the failure is not a shortage of cleverness. It is a theorem: no finite sequence of straightedge and compass moves trisects the 60° angle. The proof is one of the great closures of mathematics, and at this book\u2019s level it runs through one polynomial.',
    },
    {
      kind: 'equation',
      latex: '8x^{3} - 6x - 1 = 0 \\quad \\text{with} \\quad x = \\cos 20^{\\circ} \\approx 0.9396926 \\tag{1}',
      note: 'the cubic trap: the triple-angle identity $8\\cos^3\\theta - 6\\cos\\theta = 2\\cos 3\\theta$ at $\\theta = 20°$ gives $2\\cos 60° - 1 = 0$',
    },
    {
      kind: 'para',
      text: 'Here is the chain of the argument, one link per sentence. If the angle $20°$ were constructible, then the number $\\cos 20° \\approx 0.9396926$ would be constructible too (it is the leg of a right triangle with hypotenuse 1 under that angle). Constructible numbers, in turn, are exactly those that can be built from the unit by a TOWER of square roots — halving an angle is solving a quadratic; adding segments adds; nothing in the whole two-tool repertoire ever solves a cubic. But the triple-angle identity forces our number to satisfy the cubic $8x^3 - 6x - 1 = 0$: with $\\theta = 20°$, $3\\theta = 60°$, so $8\\cos^3 20° - 6\\cos 20° = 2\\cos 60° = 1$. A quantity whose minimal polynomial has degree 3 cannot live at the top of a square-root tower, because 3 is not a power of 2. Therefore $\\cos 20°$ is not constructible, and neither is the angle. This is Wantzel\u2019s theorem of 1837 — the same paper that demolished the Delian dream below.',
    },
    {
      kind: 'derivation',
      title: 'The degree barrier: why cubic means impossible',
      statement: 'Claim: a constructible number must lie in a number tower whose degrees are powers of 2 — every floor is reached by a square root, so the full tower has degree $2^k$ over the rationals. A number whose honest (minimal) polynomial has degree 3 can never stand at the top of such a tower.',
      steps: [
        {
          label: 'What the tools can do, algebraically',
          formula: 'new \\; x = a + b, \\; a - b, \\; ab, \\; a/b, \\; \\sqrt{a}',
          explanation: 'Each licensed move either draws a line/circle through known objects (coordinates: sums, products, quotients of known numbers) or intersects two circles or a circle and a line (coordinates: those same field operations PLUS at most one square root). Nothing else ever enters.',
        },
        {
          label: 'So the tower doubles, never triples',
          formula: '[K_{k+1} : K_k] \\le 2',
          explanation: 'Each step from one constructible floor $K_k$ to the next adjoins at most a square root, so each storey has degree 1 or 2 over the one below; the whole tower over the rationals has degree $2^k$ (or a divisor of it).',
        },
        {
          label: 'A cubic cannot divide a power of two',
          formula: '3 \\nmid 2^k',
          explanation: 'If cos 20° were constructible, its minimal polynomial (the cubic of equation (1), irreducible — Wantzel checked) would have degree dividing $2^k$. But 3 divides no power of 2. The contradiction is the theorem.',
        },
        {
          label: 'The same wall stops the Delian altar',
          formula: '\\sqrt[3]{2} \\approx 1.2599210',
          explanation: 'Doubling a cube of side 1 needs side $\\sqrt[3]{2}$ — and $x^3 - 2$ is irreducible of degree 3. Same degree barrier, same verdict: the cube cannot be doubled by straightedge and compass. Wantzel 1837 closed both questions in one paper.',
        },
      ],
      result: 'Constructible = tower of square roots = degrees that are powers of 2. The cubic $8x^3 - 6x - 1 = 0$ (degree 3) and $x^3 - 2$ (degree 3) sit outside every such tower: the 60° angle cannot be trisected, the cube cannot be doubled. Not "hard" — impossible.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the impossibles plate. Left: the trisection of the 60° angle — the two dashed 20° and 40° rays are crossed out; the barrier is the cubic 8x³ − 6x − 1 = 0 satisfied by cos 20°. Centre: doubling the unit cube needs side ∛2 = 1.2599210 — degree 3 again. Right: squaring the circle of radius 1 needs a square of side √π = 1.7724539 — π is transcendental (Lindemann 1882).',
      svg: geo81Imposs('Three panels with red crosses: the 60 degree angle with crossed-out dashed trisector rays at 20 and 40 degrees and the cubic 8x cubed minus 6x minus 1 equals 0; a unit cube beside a larger cube of side root-cube-root-of-2 about 1.2599210; and a circle of radius 1 beside a square of side root-pi about 1.7724539, with the note that pi is transcendental by Lindemann 1882.'),
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) Trisection of the general angle (in particular of 60°): IMPOSSIBLE — cos 20° satisfies the irreducible cubic $8x^3 - 6x - 1 = 0$; degree 3 is not a power of 2 (Wantzel, 1837).',
        '(ii) Doubling the cube (the Delian altar): IMPOSSIBLE — the required side is $\\sqrt[3]{2} = 1.2599210$, whose polynomial $x^3 - 2$ is likewise cubic (Wantzel, 1837).',
        '(iii) Squaring the circle: IMPOSSIBLE — the required side is $\\sqrt{\\pi} = 1.7724539$ at radius 1, and π is TRANSCENDENTAL: no polynomial with integer coefficients has π as a root (Lindemann, 1882), so π is not even algebraic, let alone a tower of square roots.',
      ],
    },
    {
      kind: 'para',
      text: 'The third impossible needs its own paragraph, because its barrier is a rung ABOVE the degree barrier. A transcendental number is not the root of ANY polynomial with integer coefficients — it is not algebraic at any degree, cubic or otherwise. The number π itself is only pinned by infinite processes; the famous approximations $22/7$ (too big by about $0.0012645$) and $3.1415926$ (too small by about $0.00000027$) are honest decimals but never exact. Squaring the circle of radius 1 asks for a square of area π, hence side $\\sqrt{\\pi} \\approx 1.7724539$; if that side were constructible, its square π would be constructible, hence algebraic — contradicting Lindemann\u2019s 1882 theorem. Note the beautiful asymmetry of history: the transcendence of π also settles, at a stroke, no question about polygons — polygon construction only ever needs square roots — which is why the census of the next section survives the calculator intact.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Three names, three closures — and one teenage thunderbolt',
      text: 'Pierre Wantzel (1837) proved the impossibility of trisection and of doubling the cube — a degree barrier, polynomial by polynomial. Ferdinand von Lindemann (1882) proved π transcendental — a barrier above all polynomials, closing circle-squaring. And Carl Friedrich Gauss (1796, aged nineteen — 1796 minus his birth year 1777) announced the constructibility of the regular 17-gon, the first NEW constructible polygon in two thousand years; Gauss was so proud of it that he wanted the 17-pointed star carved on his tombstone. Wantzel and Lindemann close doors; Gauss opened one.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: '"Impossible" is a proof, not a complaint',
      text: 'Students (and popular books) write "nobody has managed to trisect the angle" — false and unmarked. The correct sentence: NO sequence of straightedge-and-compass moves can trisect the 60° angle, because every such sequence builds numbers of degree a power of 2, and cos 20° has degree 3. The trisection IS possible with a marked ruler, with origami, with a neusis — but those tools grant rights the three postulates never did. Discipline matters: within the two-tool contract the door is provably locked; change the contract and you are in a different building.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the Fermat census of constructible polygons                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Fermat census of constructible polygons' },
    {
      kind: 'para',
      text: 'Which regular polygons can the two tools draw? The Greeks knew three primes: 3 (I.1), 5 (the pentagon, via the golden ratio below), and 17 came only with Gauss\u2019s 1796 thunderbolt. The complete answer — proved by Gauss at nineteen, polished by Wantzel — is a factorisation test. A regular n-gon is constructible exactly when $n = 2^a \\times p_1 p_2 \\cdots p_k$, where the $p_i$ are DISTINCT Fermat primes: primes of the form $2^{2^m} + 1$, of which only five are known — 3, 5, 17, 257, 65537. Powers of 2 are free (bisect your way to 4, 8, 16); distinct Fermat primes multiply (6 = 2·3, 10 = 2·5, 15 = 3·5, 20 = 4·5); and everything else fails, for degree reasons exactly like the trisection barrier. The census below sorts every n up to 20.',
    },
    {
      kind: 'equation',
      latex: 'n = 2^{a} \\, p_1 p_2 \\cdots p_k, \\qquad p_i \\in \\{3,\\ 5,\\ 17,\\ 257,\\ 65537\\} \\text{ distinct} \\tag{2}',
      note: 'the Fermat polygon criterion; $a$ any non-negative integer — halvings are always licensed',
    },
    {
      kind: 'table',
      caption: 'The census of regular polygons, n = 3 to 20, by the Fermat criterion: green rows constructible, red rows provably not. Note the traps 9 = 3² and 18 = 2·3² (repeated Fermat factor) and 14 = 2·7 (7 is prime but not Fermat).',
      head: ['n', 'factorisation', 'verdict', 'why'],
      rows: [
        ['3', '3', 'YES', 'Fermat prime 3 — Euclid I.1'],
        ['4', '2²', 'YES', 'power of 2 — bisect the square from 2'],
        ['5', '5', 'YES', 'Fermat prime 5 — the golden-ratio route'],
        ['6', '2 × 3', 'YES', 'the compass walk of Section 3'],
        ['7', '7', 'NO', 'prime, not Fermat — central angle 360/7 = 51.4285714° unreachable'],
        ['8', '2³', 'YES', 'power of 2 — three halvings of the square'],
        ['9', '3²', 'NO', 'repeated Fermat factor — distinctness fails'],
        ['10', '2 × 5', 'YES', 'decagon: bisect the pentagon\u2019s central angles'],
        ['11', '11', 'NO', 'prime, not Fermat'],
        ['12', '2² × 3', 'YES', 'dodecagon: 30° central angles, on the ladder'],
        ['13', '13', 'NO', 'prime, not Fermat'],
        ['14', '2 × 7', 'NO', '7 spoils the product'],
        ['15', '3 × 5', 'YES', 'product of two DISTINCT Fermat primes'],
        ['16', '2⁴', 'YES', 'power of 2 — the ladder\u2019s 22.5° rung'],
        ['17', '17', 'YES', 'Fermat prime 17 — Gauss 1796 (age 19)'],
        ['18', '2 × 3²', 'NO', 'repeated Fermat factor again'],
        ['19', '19', 'NO', 'prime, not Fermat'],
        ['20', '2² × 5', 'YES', 'product of a power of 2 and Fermat prime 5'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the Fermat census plate. Every n from 3 to 20, green if constructible (n = 2^a × distinct Fermat primes), red if not. The amber halo crowns n = 17, Gauss\u2019s discovery — the only green prime the ancient geometers never suspected.',
      svg: geo81Fermat('Two rows of labelled circles for n from 3 to 20: green circles mark the constructible values 3, 4, 5, 6, 8, 10, 12, 15, 16, 17 and 20; red circles mark 7, 9, 11, 13, 14, 18 and 19; the circle 17 is crowned with the note Gauss 1796; a legend states the criterion.'),
    },
    {
      kind: 'para',
      text: 'The heptagon is the census\u2019s most instructive red entry, because nothing is "wrong" with 7: it is prime, respectable, and much drawn by artists. Its central angle is $360/7 = 51.4285714°$, and no tower of square roots produces that angle — cos(360/7) satisfies an irreducible cubic (the cousin of the trisection cubic), degree 3 again, wall again. Compare 12: central angle 30°, a straight ladder rung — green. Compare 9: central angle 40°, which is twice 20°, and 20° is the trisection\u2019s famous victim — the repeated Fermat factor 3·3 is the census\u2019s way of encoding the SAME wall. The census is not a new law but the trisection barrier wearing a number-theory coat: constructibility of polygons and constructibility of angles are one question.',
    },
    {
      kind: 'derivation',
      title: 'Why φ carries √5 — the pentagon\u2019s ground floor',
      statement: 'Claim: the regular pentagon\u2019s diagonal-to-side ratio is the golden ratio $\\varphi = (1 + \\sqrt{5})/2 = 1.6180340$, and the $\\sqrt{5}$ inside it is exactly the hypotenuse of the legs-(1, 2) right triangle — which is why the pentagon is constructible at all (5 is a Fermat prime, and $\\sqrt{5}$ is one square root deep).',
      steps: [
        {
          label: 'The golden triangle inside the pentagon',
          formula: '\\text{isosceles } 36\\text{-}72\\text{-}72',
          explanation: 'Draw one diagonal of the pentagon; it cuts off an isosceles triangle with apex angle 36° and base angles 72°. Because the other diagonals make the SAME apex angles, this triangle is similar to the one its own diagonal cuts off — the similarity forces diagonal/side = side/(diagonal − side): the diagonal splits in extreme and mean ratio.',
        },
        {
          label: 'The golden equation',
          formula: '\\varphi^2 = 1 + \\varphi',
          explanation: 'If diagonal/side = φ, the split gives $\\varphi^2 = \\varphi + 1$, i.e. $\\varphi^2 - \\varphi - 1 = 0$ — a QUADRATIC. Quadratics are licensed: one square root.',
        },
        {
          label: 'Solve and pin the decimal',
          formula: '\\varphi = \\frac{1 + \\sqrt{5}}{2} = 1.6180340',
          explanation: 'The positive root uses $\\sqrt{5} = 2.2360680$ — constructible from the unit by the legs-(1, 2) right triangle. And the identity holds numerically: $\\varphi^2 = 2.6180340 = 1 + \\varphi$. One square-root floor, degree 2, power of 2 — the pentagon is legally reachable.',
        },
        {
          label: 'The 72° dividend',
          formula: '72 = 60 + 12 = 60 + (72 - 60)',
          explanation: 'The pentagon in hand, its central angle 72° joins the register: 72 − 60 = 12, and halving gives 6 and 3 — the fine structure of the 3°-multiples family. The pentagon is the ladder\u2019s second engine, exactly as I.1 was the first.',
        },
      ],
      result: 'Diagonal/side = φ = 1.6180340 with φ² = 1 + φ = 2.6180340; the √5 = 2.2360680 that carries φ is one licensed square root (legs 1, 2), so the pentagon — and through it 10, 15, 20 — stands on the constructible side of the census.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the 17-gon glimpse. The regular 17-gon inscribed in its circle; the two radii frame the central angle 360/17 = 21.1764706°. Gauss showed the cosine of that angle satisfies a degree-8 equation — (17 − 1)/2 = 8 — solved by four nested square roots, since 16 = 2⁴.',
      svg: geo81Seventeen('A circle with the regular 17-gon inscribed, its 17 vertices dotted on the rim; two radii to the topmost adjacent vertices frame the red central angle of 21.1764706 degrees; the caption line records 17 minus 1 equals 16 equals 2 to the fourth, the tower of four square roots.'),
    },
    {
      kind: 'para',
      text: 'What Gauss actually did, stated but not reproduced (the full extraction runs two pages of nested roots). Since $17 - 1 = 16 = 2^4$, the theory of Section 5 PROMISES the 17-gon is constructible — but promise is not recipe. Gauss found the recipe: the 16 primitive 17th roots of unity split into periods of lengths 8, 4, 2 and 1, each period solving a quadratic over the one before — so cos(360/17) satisfies a degree-8 equation (degree $(17-1)/2 = 8$) whose roots are reached by FOUR nested square roots. The tower: 16 → 8 → 4 → 2 → 1, four floors of degree 2, exactly the architecture the degree barrier permits. Every later constructible prime (257, 65537) follows the same period-tower plan with more floors; 257 was constructed by Richelot in 1832 in a monograph-length computation, and 65537 has been carried out once, by hand, in a decade of careful algebra. The census is complete: within n ≤ 20, eleven greens, seven reds, and one crown.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — is the 72° central angle constructible? (the pentagon audit)',
      steps: [
        'The question: the regular pentagon\u2019s central angle is 360/5 = 72°. Is it on the constructible side of the census?',
        'Now consult the criterion (2): n = 5 is a Fermat prime, so the pentagon is constructible — therefore its central angle 72° is constructible with it.',
        'So audit the number: 72° needs cos 72°, and the pentagon diagonal/side ratio is φ = (1 + √5)/2 = 1.6180340, built from √5 = 2.2360680 — the legs-(1, 2) hypotenuse, one square root deep.',
        'Now confirm the tower is clean: φ² = 1 + φ = 2.6180340 is a quadratic, not a cubic — degree 2 divides 2^k, no barrier.',
        'Hence 72° is constructible, by the Fermat criterion and by the explicit √5 tower — and its dividend 72 − 60 = 12, halved twice, stocks the ladder down to 3°.',
      ],
      answer: 'yes — 72° is constructible: 5 is a Fermat prime, cos 72° rides on φ = 1.6180340 = (1 + √5)/2 with √5 = 2.2360680, one licensed square root.',
    },

    /* -------------------------------------------------------------- */
    /* 7. why the discipline survived the calculator                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why the discipline survived the calculator' },
    {
      kind: 'para',
      text: 'A calculator can produce $3\\sqrt{3} \\approx 5.1961524$ faster than any compass — so why does the discipline still matter? Because a construction was never about the NUMBER; it is an existence proof, and existence proofs certify something a decimal cannot: that the object genuinely sits in the geometry the axioms describe, reached by moves the postulates license. When I.1 lays down its two arcs, the equilateral triangle is not approximated, estimated or rounded — it is PRODUCED, with a congruence proof that its sides are exactly equal. Every figure in this chapter has that double status: a picture you can check with eyes, and a proof you can check with the SSS/CPCT habit earned in Chapter 2. The calculator answers "how much"; the construction answers "and can it be at all". Different questions, different instruments, and the second question is the one a proof-based course keeps asking.',
    },
    {
      kind: 'para',
      text: 'The lesson also deposits specific collaterals that the rest of the chapter will spend. The I.1 pattern (two equal-radius arcs meeting on the perpendicular bisector) returns in Lesson 8.2 as the loci method for finding the circumcentre of any triangle — the bisector move of Section 4 is its engine. The compass walk returns in Lesson 8.4 when the 15-gon needs its arc trick, standing on the same 60° register built today. The bisection family underwrites every perpendicular and every midpoint construction to come. And the impossibles set the honest boundary that makes the whole theory rigorous: knowing that 20°, ∛2 and √π are UNREACHABLE is what proves that the reachable set — the ladder, the census, Gauss\u2019s tower — is a genuine structure with real walls, not just an unfinished map. Constructibility is a theorem about the tools; impossibility is what makes it one.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The discipline as a definition of "classical"',
      text: 'When mathematicians say a problem is solved "by straightedge and compass", they mean: in finitely many moves, each licensed by Postulates 1–3, with each move justified — usually by a congruence. The phrase names a complexity class of geometry, exactly as "polynomial time" names one in computer science. Gauss\u2019s 17-gon, Wantzel\u2019s cubic and Lindemann\u2019s transcendence are the boundary theorems of that class — and this lesson has walked you round the whole frontier: inside it, the ladder and the census; outside it, the three impossibles.',
    },
    {
      kind: 'para',
      text: 'One last habit to carry forward, and it is the habit this book has been building since the undefined words: read a construction as a PROOF WITH INSTRUMENTS, and read its justification as a proof with the ordinary machinery — postulates, congruence, CPCT. The exercises below drill exactly that double reading: first the moves, then the why. If you can do both for the 60°, the 45°, the hexagon and the pentagon audit, you are ready for Lesson 8.2, where the two tools start solving problems that do not come with their answer printed in the proposition\u2019s title.',
    },

    /* -------------------------------------------------------------- */
    /* terms + formula cards                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'straightedge', def: 'The unmarked rigid bar: it draws the line through two given points and extends drawn segments — and does NOTHING else. No measuring, no laying off lengths: a marked ruler would grant rights no postulate licenses.' },
        { term: 'collapsing compass', def: 'Euclid\u2019s compass: it draws the circle with any centre and any radius PRODUCED ON THE PAPER, but its opening collapses on lift, so no length is ever carried. Euclid\u2019s I.2 re-places a length without a marked ruler to service exactly this defect.' },
        { term: 'construction', def: 'A finite sequence of straightedge and compass moves, together with a justification (usually congruence) that the produced object has the demanded property. A construction is an existence proof with instruments.' },
        { term: 'postulate', def: 'One of the licensed first moves. Postulates 1–2 are the straightedge\u2019s rights; Postulate 3 (circle with any centre and radius present on the paper) is the compass\u2019s; repetition is finite but free.' },
        { term: 'bisect', def: 'To halve a constructible angle (or segment) in one compass move: equal-radius arcs from the two sides meet on the bisector, and SSS congruence proves the halves equal. The engine of the ladder: 60 → 30 → 15, 90 → 45 → 22.5.' },
        { term: 'constructible angle', def: 'An angle obtainable from the generators 60 and 90 by finitely many halvings, sums and differences — 45, 22.5, 15, 75, 105, 120, and (via the pentagon\u2019s 72°) the whole 3°-multiples family. The 20° angle is provably NOT one.' },
        { term: 'impossible construction', def: 'A task provably outside the two-tool contract: trisecting the 60° angle (cubic $8x^3 - 6x - 1 = 0$), doubling the cube ($\\sqrt[3]{2} = 1.2599210$), squaring the circle ($\\sqrt{\\pi} = 1.7724539$, π transcendental). Impossible is a proof, not a complaint.' },
        { term: 'Fermat prime', def: 'A prime of the form $2^{2^m} + 1$; only five are known — 3, 5, 17, 257, 65537. A regular n-gon is constructible exactly when $n = 2^a$ times a product of DISTINCT Fermat primes (Gauss–Wantzel).' },
        { term: 'golden ratio', def: '$\\varphi = (1 + \\sqrt{5})/2 = 1.6180340$, with $\\varphi^2 = 1 + \\varphi = 2.6180340$: the pentagon\u2019s diagonal-to-side ratio, and the reason 5-gons are constructible — $\\sqrt{5} = 2.2360680$ is one licensed square root (legs 1, 2).' },
      ],
    },
    {
      kind: 'formula',
      name: 'The equilateral height',
      latex: 'h = \\frac{\\sqrt{3}}{2}\\, s',
      note: 'base 6 → $3\\sqrt{3} \\approx 5.1961524$; base 10 → $5\\sqrt{3} \\approx 8.6602540$ — from $h^2 = s^2 - (s/2)^2$',
    },
    {
      kind: 'formula',
      name: 'The chord of 60°',
      latex: 'c = 2r\\sin 30^{\\circ} = r',
      note: 'the compass walk: six radius steps close the circle, $6 \\times 60 = 360$ — the regular hexagon, side = radius',
    },
    {
      kind: 'formula',
      name: 'The bisection move',
      latex: '\\theta \\mapsto \\tfrac{\\theta}{2}',
      note: 'one compass move each: $60 \\to 30 \\to 15$ and $90 \\to 45 \\to 22.5$; sums fill $75 = 45 + 30$, $105 = 90 + 15$, $120 = 60 + 60$',
    },
    {
      kind: 'formula',
      name: 'The golden ratio',
      latex: '\\varphi = \\frac{1 + \\sqrt{5}}{2} = 1.6180340',
      note: '$\\varphi^2 = 1 + \\varphi = 2.6180340$; $\\sqrt{5} = 2.2360680$ from the legs-(1, 2) right triangle',
    },
    {
      kind: 'formula',
      name: 'The Fermat polygon criterion',
      latex: 'n = 2^{a}\\, p_1 p_2 \\cdots p_k',
      note: '$p_i$ distinct Fermat primes 3, 5, 17, 257, 65537; census $n \\le 20$: yes 3, 4, 5, 6, 8, 10, 12, 15, 16, 17, 20 — no 7, 9, 11, 13, 14, 18, 19',
    },
    {
      kind: 'formula',
      name: 'The trisection cubic',
      latex: '8x^{3} - 6x - 1 = 0',
      note: '$x = \\cos 20^{\\circ} = 0.9396926$; degree 3 divides no power of 2 (Wantzel 1837); cube doubling needs $\\sqrt[3]{2} = 1.2599210$',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [2,4,0,1,3] — PINNED)                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Why must the classical straightedge carry no marks?',
          options: [
            'because marks make the bar heavier and harder to align on the paper',
            'because Euclid\u2019s workshop did not stock marked rulers',
            'because a marked ruler would smuggle MEASURING into the game — no postulate grants it: the straightedge carries no marks and only joins two given points',
            'because pencil marks would smudge the drawn lines',
            'because marks are only useful in arithmetic lessons',
          ],
          answer: 2,
          explain: 'The straightedge\u2019s licence is exactly Postulates 1–2: draw the line through two points, extend a segment. Laying off a length "equal to 3" would be a measurement act no postulate authorises — that is the whole point of the unmarked bar, and the collapsing compass exists so that even radius-transport is rebuilt honestly from the paper. Option (a) invents an ergonomic reason where the real one is logical. Option (b) is biographical fiction — the restriction is a matter of principle, not of ancient retail. Option (d) is a practical quibble with no axiomatic content: lines are ideal, not ink. Option (e) is a red herring about usefulness; the marks would not be merely useless, they would be ILLEGAL — they would change what the tool can prove.',
        },
        {
          q: 'Euclid I.1 is run on base AB = 6. How far above AB does the apex C sit?',
          options: [
            '6, the same as the arc radius',
            '3, exactly half the base',
            '2√3 ≈ 3.4641016',
            '4.5, three quarters of the base',
            '3√3 ≈ 5.1961524 — the height law (√3/2)·6',
          ],
          answer: 4,
          explain: 'The apex sits on the perpendicular bisector of AB (it is equidistant from A and B), so the right triangle under it has half-base 3 and hypotenuse 6 (a radius): height = √(36 − 9) = √27 = 3√3 ≈ 5.1961524. Option (a) confuses the height with the side: the slanted sides are 6, the height is strictly less. Option (b) reads the half-base as the height. Option (c) halved once too often — √3·2 would be the height of a triangle with half-base 3 and side √(9 + 12) = √21, not ours. Option (d) is a linear guess with no right triangle in it. The general law h = (√3/2)·s pins the decimal to the seventh place.',
        },
        {
          q: 'Which ONE of these angles is constructible with straightedge and compass?',
          options: [
            '75° = 45 + 30 — a sum of two ladder angles',
            '40°, half of the 80° angle',
            '20°, one third of the equilateral angle',
            '50°, one half of the 100° central angle',
            '70°, one seventh of the full turn times 2',
          ],
          answer: 0,
          explain: '75 = 45 + 30: both 45 (half of 90) and 30 (half of 60) are ladder rungs, and constructible angles may be added, so 75 is constructible. Option (b) is backwards — half of 80 would be constructible if 80 were, but 80 itself is not (it is not a 3°-multiple obtainable from 60, 90 and 72), and you may not divide an angle you cannot build. Option (c) is the famous victim: cos 20° satisfies the cubic 8x³ − 6x − 1 = 0, degree 3 divides no power of 2 (Wantzel 1837). Option (d) likewise assumes 100° is in hand, which it is not. Option (e) tries to divide the full turn by 7 — exactly the heptagon\u2019s forbidden move.',
        },
        {
          q: 'Which of these regular polygons passes the Fermat criterion (n ≤ 20)?',
          options: [
            'the 9-gon, since 9 = 3 × 3 uses the Fermat prime 3',
            'the 12-gon: 12 = 4 × 3 — a power of 2 times a Fermat prime',
            'the 14-gon, since 14 = 2 × 7 is a power of 2 times a prime',
            'the 18-gon, since 18 = 2 × 3 × 3',
            'the 11-gon, since 11 is prime',
          ],
          answer: 1,
          explain: 'The criterion demands n = 2^a × DISTINCT Fermat primes. Option (b) qualifies: 12 = 2² × 3, central angle 30°, a straight ladder rung. Option (a) fails on distinctness: 3² repeats the Fermat factor (the 9-gon\u2019s central angle 40° is twice the impossible 20°). Option (c) fails because 7 is prime but NOT Fermat. Option (d) fails exactly as (a) does — the repeated 3. Option (e) fails because primality alone is not enough: 11 is not of the form 2^(2^m) + 1. The census: yes 3, 4, 5, 6, 8, 10, 12, 15, 16, 17, 20; no 7, 9, 11, 13, 14, 18, 19.',
        },
        {
          q: 'Why does squaring the circle fail — the honest reason?',
          options: [
            'because circles have no corners for a square\u2019s sides to meet',
            'because π = 22/7 is only approximate, so a better approximation of π will finish the job',
            'because the compass cannot draw straight lines',
            'because π is transcendental (Lindemann, 1882) — it is the root of no integer-coefficient polynomial, so √π ≈ 1.7724539 is no tower of square roots',
            'because a square has four sides and a circle only one',
          ],
          answer: 3,
          explain: 'Squaring the circle of radius 1 needs a square of area π, hence side √π; constructibility would make π algebraic — but Lindemann proved in 1882 that π is transcendental, above every polynomial barrier. Option (a) is a picture-level remark with no mathematical content. Option (b) is the classic eternal-student answer: no decimal approximation, however long, is ever EXACT, and constructions need exactness — 22/7 differs from π by about 0.0012645 and even 3.1415926 falls short by about 0.00000027. Option (c) is simply false: the straightedge draws all the straight lines. Option (e) counts sides where the question asks about areas.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises                                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Tools, Ladders and the Census',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Name the two classical tools, and state exactly one right each is granted by the postulates — plus the one act each tool is forbidden.',
            solution: [
              'Tool 1: the straightedge, an unmarked rigid bar.',
              'Its right (Postulates 1–2): to draw the straight line through two given points, and to extend any drawn segment as far as needed.',
              'Its forbidden act: measuring — no marks, no laying off a length, because no postulate licenses it.',
              'Tool 2: the (collapsing) compass.',
              'Its right (Postulate 3): to draw the circle with any given centre and any radius already produced on the paper.',
              'Its forbidden act: carrying an opening — on lift the legs collapse, so no radius is ever transported; Euclid\u2019s I.2 rebuilds lengths at new points honestly.',
              'Hence: straightedge (join two points; no marks) and collapsing compass (any centre, any on-paper radius; no carrying).',
            ],
            answer: 'straightedge: joins two points (no marks, no measuring); collapsing compass: any centre and on-paper radius (no carrying an opening).',
          },
          {
            q: 'Match each construction right to its postulate: (i) drawing the line through two points; (ii) drawing a circle with any centre and distance; (iii) doing all of this again as often as needed.',
            solution: [
              '(i) Drawing the line through two given points is Postulate 1 (and extending it, Postulate 2) — the straightedge\u2019s move.',
              '(ii) Drawing the circle with any centre and distance is Postulate 3 verbatim — the compass\u2019s move, with the radius read off the paper.',
              '(iii) Repeating as often as needed is not a numbered postulate but the standing licence of every axiomatic system: constructions are FINITE sequences, with no cap on how many licensed moves they stack.',
              'Postulates 4 and 5 (right angles equal; parallels) are not moves at all — they are the ambient rules the moves live under.',
              'Hence (i) → Postulates 1–2 (straightedge); (ii) → Postulate 3 (compass); (iii) → the finiteness licence on repetition.',
            ],
            answer: '(i) Postulates 1–2, the straightedge; (ii) Postulate 3, the compass; (iii) the finite-repetition licence.',
          },
          {
            q: 'Euclid I.1 is run on base AB = 10. Give all three side lengths, and compute the height of the apex above AB.',
            solution: [
              'Both arcs have radius AB = 10, so each slanted side is a radius: CA = 10 and CB = 10, with AB = 10 given — all three sides equal, SSS equilateral.',
              'The apex C is equidistant from A and B, so it sits on the perpendicular bisector: the foot M is the midpoint, AM = 5.',
              'Right triangle AMC: hypotenuse 10, leg 5, so $CM^2 = 100 - 25 = 75$ and $CM = \\sqrt{75} = 5\\sqrt{3}$.',
              'Numerically, $5\\sqrt{3} \\approx 8.6602540$ — the height law $h = \\tfrac{\\sqrt{3}}{2} \\cdot 10$ agreeing to seven decimals.',
              'Hence sides 10, 10, 10 and height $5\\sqrt{3} \\approx 8.6602540$.',
            ],
            answer: 'sides 10, 10, 10; height 5√3 ≈ 8.6602540.',
            figures: [
              {
                caption: 'Exercise 3, solved on the figure: the two dashed arcs of radius 10 centred at A and B raise the apex C; the amber height CM = 5√3 ≈ 8.6602540 stands on the midpoint M with the right angle marked.',
                svg: geo81SolEqui10('Equilateral construction on base AB of length 10: dashed arcs of radius 10 from A and B meet at apex C of the shaded triangle; the dashed amber height from C to midpoint M is 5 root 3, about 8.6602540, with a right-angle mark at M and ticks showing all sides equal.'),
              },
            ],
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Construct a 60° angle at a given point P on a ray, and justify each move.',
            solution: [
              'Move 1: mark Q on the ray at any radius r — the ray PQ is the first side.',
              'Move 2 (Postulate 3, radius PQ on the paper): swing the arc of radius r centred at P.',
              'Move 3 (same licence, same radius produced at Q): swing the arc of radius r centred at Q; it cuts the first arc at R.',
              'Move 4 (Postulate 1): join P to R. Now PQ = r by choice, QR = r and PR = r as radii — triangle PQR is equilateral by SSS.',
              'CPCT: an equilateral triangle has all angles 60°, so the angle RPQ at P is 60° — exactly, not approximately.',
              'Hence angle RPQ = 60°, three compass moves and one join, sealed by SSS and CPCT.',
            ],
            answer: 'angle RPQ = 60° — two equal-radius arcs, one join; equilateral PQR by SSS, so 60° by CPCT.',
          },
          {
            q: 'A circle of radius 5 carries the compass walk. What is the side of the resulting hexagon, what is its perimeter, and why does the walk close after exactly six steps?',
            solution: [
              'The chord subtending 60° at the centre has length $c = 2r\\sin 30° = 2 \\cdot 5 \\cdot \\tfrac{1}{2} = 5$: the walk\u2019s step triangle (two radii + chord) is isosceles with apex 60°, hence equilateral — the side equals the radius, 5.',
              'Perimeter: six sides of length 5 give $6 \\times 5 = 30$.',
              'Closing: each step advances the radius direction by 60°, and $6 \\times 60 = 360$ — a full turn, so the sixth landing point is the start.',
              'The same reasoning is I.1 repeated: each step builds an equilateral triangle on the previous chord, radius manufactured on the paper every time (the collapsing compass never carries an opening).',
              'Hence side 5, perimeter 30, closure by 6 × 60 = 360.',
            ],
            answer: 'side 5 (chord of 60° = 2r sin 30° = r); perimeter 30; closes since 6 × 60 = 360.',
            figures: [
              {
                caption: 'Exercise 5, solved on the figure: the walk at r = 5 — six numbered 60° steps close the circle (6 × 60 = 360); every side is the radius, 5, so the perimeter is 30.',
                svg: geo81SolWalk5('The compass walk on a circle of radius 5: six numbered orange arrows step 60 degrees at a time around the rim, the two radii of the first step frame a red 60 degree angle, and every hexagon side equals the radius 5, the walk closing after six steps.'),
              },
            ],
          },
          {
            q: 'Starting from a constructible 60° angle, describe the two compass moves that produce 30° and then 15°, and justify that each halving is legal.',
            solution: [
              'Halving move (one compass move): swing an arc of any convenient radius across BOTH sides of the 60° angle, centred at the vertex.',
              'With the SAME radius, swing equal arcs centred at the two crossing points; they meet at a point on the bisector. Join it to the vertex: the 60° is split into 30° + 30°.',
              'Why legal: the two triangles at the vertex have the swing radii equal, the crossing radii equal, and the vertex-join shared — SSS congruence, so the two half-angles are equal by CPCT. Each half is exactly 30°.',
              'Repeat the identical move on the 30°: same two-arc trick, same SSS justification, and the halves are 15° + 15°.',
              'Hence 30° and then 15°, one compass move per halving, every halving justified by SSS — the ladder\u2019s descending rungs 60 → 30 → 15.',
            ],
            answer: '30° and 15°, one two-arc compass move each; SSS congruence proves the halves equal at every step.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Build a 45° angle at a point P from scratch: give the full chain of moves and justify why the endpoint is exactly 45°, not approximately.',
            solution: [
              'Stage 1: build the 60° (Illustration 1): two arcs of equal radius about P and the crossing point Q meet at R — equilateral by SSS, so ray PR stands at 60°.',
              'Stage 2: bisect the 60° (equal arcs from P and Q meet on the bisector) — the 30° ray, SSS-justified.',
              'Stage 3: copy the 30° on top of the 60° ray (bisect the angle between the 30° ray and the 60° ray to place the copy) — the new ray stands at 60 + 30 = 90°, an exact sum of exact angles.',
              'Stage 4: bisect the 90° — equal arcs across its two sides meet on the bisector, splitting it into 45° + 45°, SSS again.',
              'Every stage is either a postulate move or a congruence-justified halving/copy, so the result is EXACTLY 45°: constructions are existence proofs, and existence proofs do not approximate.',
              'Hence 45°, by the chain 60 → (bisect) 30 → (copy up) 90 → (bisect) 45 — four stages, every one licensed.',
            ],
            answer: '45°, by the chain 60 → (bisect) 30 → (copy up) 90 → (bisect) 45 — SSS-justified at every halving.',
          },
          {
            q: 'Explain how to construct a 22.5° angle, and verify that 22.5 = 90/2/2 — quoting the exact halving chain.',
            solution: [
              'The chain: start at the generator 90 (built in Section 4 as 60 + 30, or by the Thales semicircle).',
              'Halve once: 90/2 = 45 (one two-arc move, SSS).',
              'Halve again: 45/2 = 22.5 (the same move; SSS applies to any constructible angle, whatever its size).',
              'Verify the arithmetic: $90/2/2 = 22.5$ exactly, and $22.5 + 22.5 = 45$, $45 + 45 = 90$ — the halves reassemble the parents, which is the SSS congruence restated numerically.',
              'No cubic, no barrier: 22.5 sits two square-root floors deep, and every floor is a power of 2.',
              'Hence 22.5°, the ladder\u2019s second deep rung: 90 → 45 → 22.5, two licensed moves.',
            ],
            answer: '22.5° = 90/2 = 45, then /2 again — the chain 90 → 45 → 22.5, two SSS-justified halvings.',
          },
          {
            q: 'Exam-style: construct a 120° angle at point P on a straight line, and justify each move with the register it uses.',
            solution: [
              'Recipe: 120 = 60 + 60 — two equilateral steps of the compass walk, planted on a line.',
              'Move 1: on the ray PQ, build the equilateral triangle (two arcs of radius PQ meeting at R): ray PR is at 60°, SSS equilateral, CPCT for the angle.',
              'Move 2: with the SAME radius r (still on the paper as PQ, so no carrying is needed), swing the arc centred at R: it cuts the first arc\u2019s circle at S, one 60° step further round.',
              'Move 3: join P to S. The triangle PRS is equilateral again (PR = PS = RS = r as radii), so angle RPS = 60°; adding it to angle RPQ = 60° gives angle SPQ = 120°.',
              'Justification audit: two SSS equilateral constructions (each move licensed by Postulate 3 with the radius present on the paper), one exact angle addition — no approximation anywhere.',
              'Hence angle SPQ = 120°, the sum 60 + 60 of two equilateral angles.',
            ],
            answer: '120° = 60 + 60: two SSS equilateral steps (arcs of the same on-paper radius), then exact addition.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style: construct a 105° angle at a point P on a line. Give the moves, and justify the 15° ingredient and the final addition.',
            solution: [
              'Plan the decomposition: 105 = 90 + 15 — both ingredients are ladder angles, so build them and add.',
              'Build 90: 60 (I.1, SSS) → bisect → 30 (SSS) → copy the 30 on top of the 60 → 90, exact.',
              'Build 15: halve the 30 (15 = 30/2, one two-arc move, SSS) — 15°, two halvings deep from 60.',
              'Add: copy the 15° angle on top of the 90° ray (bisect the angle between the 15° ray and the 90° ray\u2019s neighbour to place the copy) — the final ray stands at 90 + 15 = 105°.',
              'Justification: every stage is a postulate move or an SSS-halving/copy; the addition is exact because the copy is exact (SAS on the copied angle\u2019s triangle).',
              'Hence 105°, assembled as 90 + 15 with the 15° halved honestly out of the 30° — the Figure F5 dial\u2019s amber rung, built and audited.',
            ],
            answer: '105° = 90 + 15, with 90 = 60 + 30 and 15 = 30/2; every halving and copy SSS/SAS-justified.',
            figures: [
              {
                caption: 'Exercise 10, solved on the figure: the 90° ray (pine) with the 15° halving (teal) copied on top gives the amber 105° ray — the angle marks read 90°, 15° and the total 105°.',
                svg: geo81Sol105('Angle construction at P: the faint baseline, the pine 90 degree ray, the dashed teal 15 degree ray and the thick amber 105 degree ray; arcs mark 90 degrees from the baseline, 15 degrees between 90 and 105, and the full 105 degrees, showing 90 plus 15 equals 105.'),
              },
            ],
          },
          {
            q: 'A regular pentagon has side 2. Compute its diagonal (the golden ratio route), verify the golden identity numerically, and say where the √5 comes from.',
            solution: [
              'The pentagon\u2019s diagonal-to-side ratio is the golden ratio: diagonal = 2φ.',
              '$\\varphi = \\tfrac{1 + \\sqrt{5}}{2}$ with $\\sqrt{5} = 2.2360680$, so $\\varphi = 1.6180340$ and the diagonal is $2 \\times 1.6180340 = 3.2360680$.',
              'Where the √5 lives: the legs-(1, 2) right triangle has hypotenuse $\\sqrt{1 + 4} = \\sqrt{5} = 2.2360680$ — one licensed square root, which is why the pentagon is constructible at all (5 is a Fermat prime).',
              'Verify the golden identity: $\\varphi^2 = 1.6180340^2 = 2.6180340$ and $1 + \\varphi = 2.6180340$ — equal to every printed digit, i.e. $\\varphi^2 = 1 + \\varphi$, the quadratic $\\varphi^2 - \\varphi - 1 = 0$.',
              'Quadratics are legal: degree 2 divides 2^k, so the whole tower is square-root-clean — no cubic wall like the trisection.',
              'Hence diagonal 3.2360680, identity φ² = 1 + φ = 2.6180340 confirmed, √5 = 2.2360680 from legs 1 and 2.',
            ],
            answer: 'diagonal 2φ = 3.2360680; φ² = 2.6180340 = 1 + φ; √5 = 2.2360680 is the legs-(1, 2) hypotenuse.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Prove that the 20° angle is NOT constructible with straightedge and compass — state the polynomial, the degree argument, and the historian\u2019s credit line.',
            solution: [
              'Suppose 20° were constructible. Then $\\cos 20° = 0.9396926$ would be constructible too: it is the adjacent leg over hypotenuse 1 in the right triangle under that angle.',
              'But the triple-angle identity gives $8\\cos^3\\theta - 6\\cos\\theta = 2\\cos 3\\theta$; at $\\theta = 20°$ this reads $8\\cos^3 20° - 6\\cos 20° = 2\\cos 60° = 1$.',
              'So $x = \\cos 20°$ satisfies the cubic $8x^3 - 6x - 1 = 0$ — and this polynomial is irreducible over the rationals (Wantzel\u2019s check), so $\\cos 20°$ has degree 3.',
              'Every constructible number sits at the top of a tower of square roots, of total degree a power of 2; a degree-3 quantity cannot stand there, since 3 divides no $2^k$.',
              'Contradiction — the supposition fails: the 60° angle cannot be trisected by the two tools.',
              'Hence 20° is NOT constructible; the credit line reads Wantzel, 1837 — polynomial by polynomial, door by door.',
            ],
            answer: 'no — cos 20° = 0.9396926 satisfies 8x³ − 6x − 1 = 0; degree 3 divides no 2^k (Wantzel 1837).',
          },
          {
            q: 'The Delian altar: a cube of side 1 must be replaced by a cube of double the volume. Give the required side, verify it numerically, and prove the task impossible with the two tools.',
            solution: [
              'Volume doubles: $s^3 = 2$, so $s = \\sqrt[3]{2}$.',
              'Numerically, $\\sqrt[3]{2} = 1.2599210$ — check the cube: $1.2599210^3 = 2.0000000$ to seven decimals.',
              'The number $\\sqrt[3]{2}$ is a root of $x^3 - 2$, which is irreducible of degree 3 (no rational root, by the rational-root test).',
              'By the degree barrier, a constructible number\u2019s degree must divide a power of 2; 3 never does — so $\\sqrt[3]{2}$ is not constructible, and the side cannot be laid off.',
              'The verdict is Wantzel\u2019s (1837), the same paper as the trisection: one degree barrier, two famous closures.',
              'Hence the required side is ∛2 = 1.2599210, and the doubling is IMPOSSIBLE for straightedge and compass.',
            ],
            answer: 'side ∛2 = 1.2599210 (cube = 2 exactly); x³ − 2 has degree 3, not a power of 2 — impossible (Wantzel 1837).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'The regular heptagon: compute its central angle exactly as a decimal, and explain — with the criterion — why it sits on the red side of the census even though 7 is prime.',
            solution: [
              'Central angle of a regular n-gon: $360/n$. At n = 7: $360/7 = 51.4285714°$ to seven decimals.',
              'Primality is not the test. The Gauss–Wantzel criterion: constructible exactly when $n = 2^a \\times$ DISTINCT Fermat primes (3, 5, 17, 257, 65537).',
              'Here n = 7 is prime but NOT of the form $2^{2^m} + 1$, so it is not a Fermat prime — the criterion fails outright.',
              'The degree wall behind it: $\\cos(360/7)$ satisfies an irreducible cubic (the trisection cubic\u2019s cousin), degree 3 dividing no $2^k$ — so no tower of square roots reaches the angle 51.4285714°.',
              'Compare the greens: 7 fails where 12 = 4 × 3 passes, because 3 is Fermat and 7 is not; and where 9 fails on repetition, 7 fails on identity.',
              'Hence central angle 51.4285714° and verdict NO: 7 is prime, but not a Fermat prime — the wall is degree 3.',
            ],
            answer: '360/7 = 51.4285714°; 7 is prime but not Fermat, so the 7-gon is not constructible (degree-3 wall).',
          },
          {
            q: 'Research item (stated, not reproduced): report Gauss\u2019s 1796 result on the regular 17-gon — the central angle, the degree of the cosine equation, the tower of square roots, and the age at which it was found.',
            solution: [
              'The result (Gauss, 1796): the regular 17-gon IS constructible — the first new constructible prime polygon since the Greeks.',
              'Central angle: $360/17 = 21.1764706°$ to seven decimals.',
              'Degree: $\\cos(360/17)$ satisfies an equation of degree $(17 - 1)/2 = 8$ — and 8 is a power of 2, so no barrier.',
              'The tower: $17 - 1 = 16 = 2^4$, and Gauss\u2019s periods of lengths 16 → 8 → 4 → 2 → 1 solve four successive quadratics — FOUR nested square roots extract the angle. (The full two-page extraction is stated here, not reproduced.)',
              'The criterion slot: 17 is the fourth Fermat prime ($2^{2^2} + 1$), so the census marks it green — and Gauss was 19 years old (1796 − 1777 = 19).',
              'Hence: central angle 21.1764706°, degree-8 equation, tower of four square roots over 16 = 2⁴, discovered in 1796 at age 19.',
            ],
            answer: '360/17 = 21.1764706°; degree 8 = (17 − 1)/2; 16 = 2⁴ → four nested square roots; Gauss, 1796, age 19.',
          },
        ] },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
