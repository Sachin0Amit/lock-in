import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — rose family,        */
/* the tangent chapter of the circle book)                             */
/* ------------------------------------------------------------------ */
const c73 = {
  ink: '#881337', // primary text — deep rose ink
  mid: '#9f1239', // mid rose — circles, axes
  teal: '#be123b', // captions, arcs, secondary structure
  amber: '#d97706', // tangents, motion arrows, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // centres / contact points / right angles
  green: '#16a34a', // verdicts, bisectors, structure strokes
  panel: '#ffe4e6', // rose tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#fecdd3', // light separators (bar fills)
  faint: '#fda4af', // faint dots, grids
  white: '#ffffff',
  paper: '#fff1f2',
}
const f73 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo73 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo73Txt = (
  x: number, y: number, s: string,
  size = 13, color = c73.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f73}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo73Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c73.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo73Dot = (x: number, y: number, color = c73.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo73Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo73RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c73.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo73Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo73Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo73Circ = (cx: number, cy: number, r: number, color = c73.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** filled sector: math angles m0..m1 in degrees, anticlockwise positive */
const geo73Sector = (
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
const geo73Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 4.5, gap = 5.5): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const vx = -uy, vy = ux
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo73Line(x + ux * o - vx * half, y + uy * o - vy * half, x + ux * o + vx * half, y + uy * o + vy * half, color, 2.2)
  }
  return s
}

const geo73Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g73num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/** point on a circle: math degrees, anticlockwise from east, y up */
const g73P = (cx: number, cy: number, r: number, deg: number): [number, number] =>
  [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)]

/** the two intersections of the line through P (screen direction deg) with the circle */
const g73Secant = (
  O: [number, number], r: number, P: [number, number], deg: number,
): { near: [number, number]; far: [number, number]; tNear: number; tFar: number } => {
  const a = (deg * Math.PI) / 180
  const u: [number, number] = [Math.cos(a), Math.sin(a)]
  const b = (P[0] - O[0]) * u[0] + (P[1] - O[1]) * u[1]
  const c = (P[0] - O[0]) ** 2 + (P[1] - O[1]) ** 2 - r * r
  const disc = Math.sqrt(Math.max(0, b * b - c))
  const t1 = -b - disc, t2 = -b + disc
  const pt = (t: number): [number, number] => [P[0] + t * u[0], P[1] + t * u[1]]
  return { near: pt(t1), far: pt(t2), tNear: t1, tFar: t2 }
}

/** second intersection of the line through A (on the circle) in screen direction deg */
const g73Second = (O: [number, number], r: number, A: [number, number], deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180
  const u: [number, number] = [Math.cos(a), Math.sin(a)]
  const s = -2 * ((A[0] - O[0]) * u[0] + (A[1] - O[1]) * u[1])
  return [A[0] + s * u[0], A[1] + s * u[1]]
}

/** intersection of two lines, each given by point + screen direction (deg) */
const g73X = (
  p1: [number, number], d1: number, p2: [number, number], d2: number,
): [number, number] => {
  const a1 = (d1 * Math.PI) / 180, a2 = (d2 * Math.PI) / 180
  const u1 = [Math.cos(a1), Math.sin(a1)], u2 = [Math.cos(a2), Math.sin(a2)]
  const det = u1[0] * u2[1] - u1[1] * u2[0]
  const t = ((p2[0] - p1[0]) * u2[1] - (p2[1] - p1[1]) * u2[0]) / det
  return [p1[0] + t * u1[0], p1[1] + t * u1[1]]
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the secant rotates: two crossings merge into one   */
/* (engine seat E29: O=(185,205), r=80, contact at math 32°, P=175 out) */
/* ------------------------------------------------------------------ */
const geo73Fig1 = (aria: string): string => {
  const parts: string[] = []
  const O: [number, number] = [185, 205]
  const r = 80
  const tA = (32 * Math.PI) / 180
  const T: [number, number] = [O[0] + r * Math.cos(tA), O[1] - r * Math.sin(tA)]
  const dir: [number, number] = [Math.sin(tA), Math.cos(tA)]
  const P: [number, number] = [T[0] + 175 * dir[0], T[1] + 175 * dir[1]]
  const s1 = g73Secant(O, r, P, 215)
  const s2 = g73Secant(O, r, P, 232)
  parts.push(geo73Txt(260, 26, 'THE SECANT ROTATES: TWO CROSSINGS MERGE INTO ONE', 13.5, c73.ink, 'middle', '700'))
  parts.push(geo73Circ(O[0], O[1], r, c73.mid, 2.6))
  // secant 1 (deep) and secant 2 (shallow), both through P
  {
    const rad = (215 * Math.PI) / 180
    const u: [number, number] = [Math.cos(rad), Math.sin(rad)]
    parts.push(geo73Line(P[0] - 20 * u[0], P[1] - 20 * u[1], P[0] + s1.tFar + 26 * u[0], P[1] + s1.tFar + 26 * u[1], c73.faint, 2, '6 5'))
    parts.push(geo73Dot(s1.near[0], s1.near[1], c73.ink, 3.6))
    parts.push(geo73Dot(s1.far[0], s1.far[1], c73.ink, 3.6))
  }
  {
    const rad = (232 * Math.PI) / 180
    const u: [number, number] = [Math.cos(rad), Math.sin(rad)]
    parts.push(geo73Line(P[0] - 20 * u[0], P[1] - 20 * u[1], P[0] + s2.tFar + 26 * u[0], P[1] + s2.tFar + 26 * u[1], c73.teal, 2, '6 5'))
    parts.push(geo73Dot(s2.near[0], s2.near[1], c73.ink, 3.6))
    parts.push(geo73Dot(s2.far[0], s2.far[1], c73.ink, 3.6))
  }
  // the tangent: from beyond P back through T and past it
  parts.push(geo73Line(P[0] + 25 * dir[0], P[1] + 25 * dir[1], T[0] - 70 * dir[0], T[1] - 70 * dir[1], c73.amber, 3))
  // the rotation arrow near P
  parts.push(geo73Arc(P[0], P[1], 42, (215 * Math.PI) / 180, (236 * Math.PI) / 180, c73.orange, 2))
  {
    const e = (236 * Math.PI) / 180
    parts.push(geo73Head(P[0] + 42 * Math.cos(e), P[1] + 42 * Math.sin(e), 236 + 90, c73.orange, 8))
  }
  parts.push(geo73Dot(O[0], O[1], c73.red, 4.5))
  parts.push(geo73Dot(P[0], P[1], c73.red, 4.5))
  parts.push(geo73Dot(T[0], T[1], c73.green, 5))
  parts.push(geo73Txt(170, 201, 'O', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(358, 316, 'P', 12.5, c73.red, 'start'))
  parts.push(geo73Txt(236, 150, 'T — the merge point', 11.5, c73.green, 'end'))
  parts.push(geo73Txt(268, 306, 'secant 1', 12, c73.teal))
  parts.push(geo73Txt(318, 222, 'secant 2', 12, c73.teal))
  parts.push(geo73Txt(376, 342, 'the tangent', 12, c73.amber, 'start'))
  parts.push(geo73Txt(260, 424, 'left of the limit: two crossings; at the limit: one', 11.5, c73.teal))
  return geo73Svg(520, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the contact law with the shortest-distance proof    */
/* (3-4-5 shortest-distance seat at scale 40: r=120, AQ=160, OQ=200)    */
/* ------------------------------------------------------------------ */
const geo73Fig2 = (aria: string): string => {
  const parts: string[] = []
  const O: [number, number] = [180, 280]
  const r = 120
  const A: [number, number] = [300, 280]
  const Q: [number, number] = [300, 120]
  parts.push(geo73Txt(320, 26, 'THE CONTACT LAW: TANGENT ⊥ RADIUS', 13.5, c73.ink, 'middle', '700'))
  parts.push(geo73Circ(O[0], O[1], r, c73.mid, 2.6))
  parts.push(geo73Line(300, 75, 300, 460, c73.amber, 3))
  parts.push(geo73Line(O[0], O[1], A[0], A[1], c73.ink, 2.8))
  parts.push(geo73Line(O[0], O[1], Q[0], Q[1], c73.red, 2.4, '7 5'))
  parts.push(geo73RA(300, 280, -1, 0, 0, -1, 15, c73.red))
  // the sweep: faint dots along the tangent, every one strictly outside
  for (const y of [95, 310, 340, 370, 400, 430]) parts.push(geo73Dot(300, y, c73.faint, 3))
  parts.push(geo73Dot(O[0], O[1], c73.red, 4.5))
  parts.push(geo73Dot(A[0], A[1], c73.green, 4.5))
  parts.push(geo73Dot(Q[0], Q[1], c73.ink, 4))
  parts.push(geo73Txt(165, 272, 'O', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(312, 296, 'A (point of contact)', 11.5, c73.green, 'start'))
  parts.push(geo73Txt(312, 116, 'Q', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(240, 268, 'r = 3', 12.5, c73.amber))
  parts.push(geo73Txt(288, 206, '4', 12.5, c73.amber, 'end'))
  parts.push(geo73Txt(253, 212, '5', 12.5, c73.red, 'start'))
  parts.push(geo73Txt(320, 462, 'the 3–4–5 right triangle OAQ (scale 40): OQ = 5 > r = 3', 11.5, c73.teal))
  parts.push(geo73Txt(320, 486, 'every other point of the tangent line lies strictly outside the circle', 11.5, c73.teal))
  return geo73Svg(640, 500, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the two-tangent kite OAPB (3-4-5 seat, scale 60)    */
/* ------------------------------------------------------------------ */
const geo73Fig3 = (aria: string): string => {
  const parts: string[] = []
  const O: [number, number] = [200, 215]
  const r = 180
  const P: [number, number] = [500, 215]
  const A: [number, number] = [308, 71]
  const B: [number, number] = [308, 359]
  parts.push(geo73Txt(320, 26, 'THE KITE OAPB: TWO RIGHT TRIANGLES GLUED ALONG OP', 13.5, c73.ink, 'middle', '700'))
  parts.push(geo73Circ(O[0], O[1], r, c73.mid, 2.6))
  parts.push(geo73Poly([O, A, P, B], c73.panel, 0.5, c73.sep, 1.4))
  parts.push(geo73Line(O[0], O[1], P[0], P[1], c73.ink, 2.6))
  parts.push(geo73Line(O[0], O[1], A[0], A[1], c73.green, 2.6))
  parts.push(geo73Line(O[0], O[1], B[0], B[1], c73.green, 2.6))
  parts.push(geo73Line(P[0], P[1], A[0], A[1], c73.amber, 2.8))
  parts.push(geo73Line(P[0], P[1], B[0], B[1], c73.amber, 2.8))
  parts.push(geo73RA(308, 71, -0.6, 0.8, 0.8, 0.6, 15, c73.red))
  parts.push(geo73RA(308, 359, -0.6, -0.8, 0.8, -0.6, 15, c73.red))
  // equal-tangent ticks (double) and equal-radius ticks (single)
  parts.push(geo73Tick(254, 143, 126.87, c73.green, 1))
  parts.push(geo73Tick(254, 287, 233.13, c73.green, 1))
  parts.push(geo73Tick(404, 143, 36.87, c73.amber, 2))
  parts.push(geo73Tick(404, 287, -36.87, c73.amber, 2))
  // the two bisections: equal angle arcs at P and at O
  parts.push(geo73Arc(500, 215, 30, Math.PI, (216.87 * Math.PI) / 180, c73.red, 2))
  parts.push(geo73Arc(500, 215, 30, (143.13 * Math.PI) / 180, Math.PI, c73.red, 2))
  parts.push(geo73Arc(200, 215, 34, (-53.13 * Math.PI) / 180, 0, c73.red, 2))
  parts.push(geo73Arc(200, 215, 34, 0, (53.13 * Math.PI) / 180, c73.red, 2))
  parts.push(geo73Dot(O[0], O[1], c73.red, 4.5))
  parts.push(geo73Dot(P[0], P[1], c73.red, 4.5))
  parts.push(geo73Dot(A[0], A[1], c73.ink, 4))
  parts.push(geo73Dot(B[0], B[1], c73.ink, 4))
  parts.push(geo73Txt(185, 210, 'O', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(514, 220, 'P', 12.5, c73.red, 'start'))
  parts.push(geo73Txt(296, 60, 'A', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(296, 378, 'B', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(415, 200, 'PA = PB', 12.5, c73.amber))
  parts.push(geo73Txt(255, 167, 'OA = 3', 12.5, c73.green, 'start'))
  parts.push(geo73Txt(255, 268, 'OB = 3', 12.5, c73.green, 'start'))
  parts.push(geo73Txt(392, 158, '4', 12.5, c73.amber, 'end'))
  parts.push(geo73Txt(392, 278, '4', 12.5, c73.amber, 'end'))
  parts.push(geo73Txt(350, 205, '5', 12.5, c73.ink))
  parts.push(geo73Txt(320, 440, 'HL: OA = OB = r (legs), OP shared (hypotenuse) → PA = PB, both bisections', 11.5, c73.teal))
  return geo73Svg(640, 460, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the shaded 3-4-5 tangent triangle in its circle     */
/* (scale 55: r = 165, PA = 220, OP = 275)                             */
/* ------------------------------------------------------------------ */
const geo73Fig4 = (aria: string): string => {
  const parts: string[] = []
  const O: [number, number] = [170, 300]
  const P: [number, number] = [445, 300]
  const A: [number, number] = [269, 168]
  parts.push(geo73Txt(320, 26, 'THE 3–4–5 TANGENT TRIANGLE, SHADED INSIDE ITS CIRCLE', 13.5, c73.ink, 'middle', '700'))
  parts.push(geo73Circ(O[0], O[1], 165, c73.mid, 2.6))
  parts.push(geo73Poly([O, A, P], c73.panel, 0.65, c73.ink, 2.8))
  // the tangent line at A (through P), drawn a little beyond both ends
  parts.push(geo73Line(225, 135, 493, 336, c73.amber, 2.6))
  parts.push(geo73RA(269, 168, -0.6, 0.8, 0.8, 0.6, 15, c73.red))
  parts.push(geo73Dot(O[0], O[1], c73.red, 4.5))
  parts.push(geo73Dot(P[0], P[1], c73.red, 4.5))
  parts.push(geo73Dot(A[0], A[1], c73.green, 4.5))
  parts.push(geo73Txt(152, 295, 'O', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(240, 178, 'A', 13, c73.green))
  parts.push(geo73Txt(460, 322, 'P', 12.5, c73.red, 'start'))
  parts.push(geo73Txt(233, 246, '3', 13, c73.amber))
  parts.push(geo73Txt(346, 250, '4', 13, c73.amber))
  parts.push(geo73Txt(307, 288, '5', 13, c73.ink))
  parts.push(geo73Txt(276, 208, '90°', 11.5, c73.red))
  parts.push(geo73Txt(320, 480, 'right angle at the contact point: OA² + PA² = OP², so 9 + 16 = 25', 11.5, c73.teal))
  return geo73Svg(640, 500, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the two engine witnesses (E26 pixel seats)          */
/* panel 1: 90-120-150 (3-4-5 at scale 30); panel 2: 50-120-130         */
/* (5-12-13 at scale 10)                                               */
/* ------------------------------------------------------------------ */
const geo73Fig5 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo73Txt(320, 24, 'THE TWO ENGINE WITNESSES, DRAWN TO SCALE', 13.5, c73.ink, 'middle', '700'))
  parts.push(geo73Poly([[45, 42], [305, 42], [305, 232], [45, 232]], c73.paper, 0.9, c73.sep, 1.8))
  parts.push(geo73Poly([[335, 42], [595, 42], [595, 232], [335, 232]], c73.paper, 0.9, c73.sep, 1.8))
  // witness 1: O=(80,190), A=(170,190), P=(170,70) — legs 90, 120, hyp 150
  parts.push(geo73Poly([[80, 190], [170, 190], [170, 70]], c73.panel2, 0.7, c73.ink, 2.4))
  parts.push(geo73RA(170, 190, -1, 0, 0, -1, 13, c73.red))
  parts.push(geo73Txt(66, 186, 'O', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(178, 204, 'A', 12.5, c73.green, 'start'))
  parts.push(geo73Txt(160, 60, 'P', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(125, 208, '3', 12.5, c73.amber))
  parts.push(geo73Txt(178, 132, '4', 12.5, c73.amber, 'start'))
  parts.push(geo73Txt(111, 120, '5', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(175, 255, 'witness 1: r = 3, OP = 5 → PA = 4', 12, c73.ink))
  // witness 2: O=(380,190), A=(430,190), P=(430,70) — legs 50, 120, hyp 130
  parts.push(geo73Poly([[380, 190], [430, 190], [430, 70]], c73.panel2, 0.7, c73.ink, 2.4))
  parts.push(geo73RA(430, 190, -1, 0, 0, -1, 13, c73.red))
  parts.push(geo73Txt(366, 186, 'O', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(438, 204, 'A', 12.5, c73.green, 'start'))
  parts.push(geo73Txt(420, 60, 'P', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(405, 208, '5', 12.5, c73.amber))
  parts.push(geo73Txt(438, 132, '12', 12.5, c73.amber, 'start'))
  parts.push(geo73Txt(389, 123, '13', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(465, 255, 'witness 2: r = 5, OP = 13 → PA = 12', 12, c73.ink))
  return geo73Svg(640, 275, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the tangent-angle engine, three seats              */
/* (90/120/100 central -> 90/60/80 between the tangents; E12 seats)    */
/* ------------------------------------------------------------------ */
const geo73Fig6 = (aria: string): string => {
  const parts: string[] = []
  const r = 58
  const panel = (Ox: number, gam: number): void => {
    const O: [number, number] = [Ox, 165]
    const half = (gam / 2) * (Math.PI) / 180
    const d = r / Math.cos(half)
    const P: [number, number] = [O[0] + d, O[1]]
    const A: [number, number] = [O[0] + r * Math.cos(half), O[1] - r * Math.sin(half)]
    const B: [number, number] = [O[0] + r * Math.cos(half), O[1] + r * Math.sin(half)]
    parts.push(geo73Circ(O[0], O[1], r, c73.mid, 2.2))
    parts.push(geo73Line(O[0], O[1], A[0], A[1], c73.green, 1.8))
    parts.push(geo73Line(O[0], O[1], B[0], B[1], c73.green, 1.8))
    parts.push(geo73Line(O[0], O[1], P[0], P[1], c73.ink, 1.8, '5 4'))
    parts.push(geo73Line(P[0], P[1], A[0], A[1], c73.amber, 2.4))
    parts.push(geo73Line(P[0], P[1], B[0], B[1], c73.amber, 2.4))
    // central angle arc + label (below OP, between the radii)
    parts.push(geo73Arc(O[0], O[1], 22, -half, half, c73.red, 2))
    parts.push(geo73Txt(O[0] + 36, O[1] + 14, `${gam}°`, 12, c73.red))
    // angle between the tangents, arc + label (above OP, west of P)
    parts.push(geo73Arc(P[0], P[1], 20, Math.PI / 2 + half, (3 * Math.PI) / 2 - half, c73.orange, 2))
    parts.push(geo73Txt(P[0] - 45, P[1] - 15, `${180 - gam}°`, 12, c73.amber))
    parts.push(geo73Dot(O[0], O[1], c73.red, 4))
    parts.push(geo73Dot(P[0], P[1], c73.red, 4))
    parts.push(geo73Dot(A[0], A[1], c73.ink, 3.5))
    parts.push(geo73Dot(B[0], B[1], c73.ink, 3.5))
    parts.push(geo73Txt(O[0] - 12, O[1] + 4, 'O', 12, c73.red, 'end'))
    parts.push(geo73Txt(P[0] + 10, P[1] + 4, 'P', 12, c73.red, 'start'))
    parts.push(geo73Txt(O[0] + 45, 262, `∠AOB = ${gam}° → ∠APB = ${180 - gam}°`, 12, c73.ink))
  }
  parts.push(geo73Txt(350, 24, 'THE TANGENT-ANGLE ENGINE: THREE CENTRAL ANGLES, THREE VERDICTS', 13.5, c73.ink, 'middle', '700'))
  panel(105, 90)
  panel(320, 120)
  panel(535, 100)
  return geo73Svg(700, 300, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the alternate segment on the pinned 100° witness    */
/* (E13 seat: A at 0°, B at 100°, C at 235°, r = 130)                  */
/* ------------------------------------------------------------------ */
const geo73Fig7 = (aria: string): string => {
  const parts: string[] = []
  const O: [number, number] = [255, 235]
  const r = 130
  const A = g73P(O[0], O[1], r, 0)
  const B = g73P(O[0], O[1], r, 100)
  const C = g73P(O[0], O[1], r, 235)
  parts.push(geo73Txt(320, 26, 'THE ALTERNATE SEGMENT: BOTH ANGLES ARE 50°', 13.5, c73.ink, 'middle', '700'))
  // shade the alternate segment: chord AB + the arc through C
  parts.push(`<path d="M ${A[0].toFixed(1)} ${A[1].toFixed(1)} L ${B[0].toFixed(1)} ${B[1].toFixed(1)} A ${r} ${r} 0 1 0 ${A[0].toFixed(1)} ${A[1].toFixed(1)} Z" fill="${c73.panel}" fill-opacity="0.8"/>`)
  parts.push(geo73Circ(O[0], O[1], r, c73.mid, 2.6))
  parts.push(geo73Line(A[0], A[1], B[0], B[1], c73.ink, 2.8))
  parts.push(geo73Line(C[0], C[1], A[0], A[1], c73.teal, 2.2))
  parts.push(geo73Line(C[0], C[1], B[0], B[1], c73.teal, 2.2))
  parts.push(geo73Line(385, 110, 385, 380, c73.amber, 3))
  parts.push(geo73Line(O[0], O[1], A[0], A[1], c73.red, 2, '6 4'))
  parts.push(geo73Line(O[0], O[1], B[0], B[1], c73.red, 2, '6 4'))
  // central 100° at O
  parts.push(geo73Arc(O[0], O[1], 30, (-100 * Math.PI) / 180, 0, c73.red, 2))
  parts.push(geo73Txt(283, 201, '100°', 12.5, c73.red))
  // tangent-chord 50° at A (between the upward tangent and chord AB)
  parts.push(geo73Arc(A[0], A[1], 36, (-140 * Math.PI) / 180, (-90 * Math.PI) / 180, c73.orange, 2.2))
  parts.push(geo73Txt(363, 188, '50°', 12.5, c73.orange))
  // inscribed 50° at C
  parts.push(geo73Arc(C[0], C[1], 30, (-77.5 * Math.PI) / 180, (-27.5 * Math.PI) / 180, c73.green, 2.2))
  parts.push(geo73Txt(222, 322, '50°', 12.5, c73.green))
  parts.push(geo73Dot(O[0], O[1], c73.red, 4.5))
  parts.push(geo73Dot(A[0], A[1], c73.ink, 4))
  parts.push(geo73Dot(B[0], B[1], c73.ink, 4))
  parts.push(geo73Dot(C[0], C[1], c73.green, 4.5))
  parts.push(geo73Txt(240, 252, 'O', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(397, 248, 'A', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(244, 96, 'B', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(166, 356, 'C', 12.5, c73.green, 'end'))
  parts.push(geo73Txt(378, 96, 'tangent at A', 11.5, c73.amber, 'end'))
  parts.push(geo73Txt(320, 432, 'central 100° → inscribed 50° at C → tangent-chord 50° at A', 11.5, c73.teal))
  return geo73Svg(640, 450, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the diameter construction behind the proof          */
/* (E14 seat: A at 0°, B at 100°, T at 180°, r = 130)                  */
/* ------------------------------------------------------------------ */
const geo73Fig8 = (aria: string): string => {
  const parts: string[] = []
  const O: [number, number] = [255, 235]
  const r = 130
  const A = g73P(O[0], O[1], r, 0)
  const B = g73P(O[0], O[1], r, 100)
  const T = g73P(O[0], O[1], r, 180)
  parts.push(geo73Txt(320, 26, 'THE DIAMETER CONSTRUCTION: THALES TWICE, THEN SUBTRACT', 13.5, c73.ink, 'middle', '700'))
  parts.push(geo73Poly([A, B, T], c73.panel2, 0.55, c73.ink, 2.6))
  parts.push(geo73Circ(O[0], O[1], r, c73.mid, 2.6))
  parts.push(geo73Line(A[0], A[1], T[0], T[1], c73.ink, 2.8))
  parts.push(geo73Line(A[0], A[1], B[0], B[1], c73.ink, 2.6))
  parts.push(geo73Line(B[0], B[1], T[0], T[1], c73.teal, 2.4))
  parts.push(geo73Line(385, 120, 385, 350, c73.amber, 3))
  parts.push(geo73RA(B[0], B[1], 0.766, 0.642, -0.644, 0.767, 14, c73.red))
  parts.push(geo73RA(A[0], A[1], -1, 0, 0, -1, 14, c73.amber))
  // ∠BAT = 40° at A (between chord AB and diameter AT)
  parts.push(geo73Arc(A[0], A[1], 26, Math.PI, (220 * Math.PI) / 180, c73.red, 2))
  parts.push(geo73Txt(347, 221, '40°', 11.5, c73.red))
  // ∠ATB = 50° at T
  parts.push(geo73Arc(T[0], T[1], 26, (-50 * Math.PI) / 180, 0, c73.green, 2))
  parts.push(geo73Txt(161, 218, '50°', 11.5, c73.green))
  // tangent-chord 50° at A (between the upward tangent and chord AB)
  parts.push(geo73Arc(A[0], A[1], 44, (-140 * Math.PI) / 180, (-90 * Math.PI) / 180, c73.orange, 2.2))
  parts.push(geo73Txt(360, 182, '50°', 12.5, c73.orange))
  // the 90° at B
  parts.push(geo73Txt(234, 130, '90°', 11.5, c73.ink))
  parts.push(geo73Dot(O[0], O[1], c73.red, 4.5))
  parts.push(geo73Dot(A[0], A[1], c73.ink, 4))
  parts.push(geo73Dot(B[0], B[1], c73.ink, 4))
  parts.push(geo73Dot(T[0], T[1], c73.ink, 4))
  parts.push(geo73Txt(243, 222, 'O', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(397, 248, 'A', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(244, 96, 'B', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(113, 222, 'T', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(378, 112, 'tangent at A', 11.5, c73.amber, 'end'))
  parts.push(geo73Txt(320, 425, 'triangle ABT: 40° + 90° + 50° = 180° (Thales at B)', 11.5, c73.teal))
  parts.push(geo73Txt(320, 447, 'tangent ⊥ diameter AT → tangent-chord angle = 90° − 40° = 50°', 11.5, c73.teal))
  return geo73Svg(640, 465, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the converse on trial: the false line vs the true   */
/* (O=(230,230), r=120, A at −10°, B at 110°, C at 200°)               */
/* ------------------------------------------------------------------ */
const geo73Fig9 = (aria: string): string => {
  const parts: string[] = []
  const O: [number, number] = [230, 230]
  const r = 120
  const A = g73P(O[0], O[1], r, -10)
  const B = g73P(O[0], O[1], r, 110)
  const C = g73P(O[0], O[1], r, 200)
  // the false line: 40° off the chord instead of 60°, cutting again at D
  const uF: [number, number] = [Math.cos((260 * Math.PI) / 180), Math.sin((260 * Math.PI) / 180)]
  const D = g73Second(O, r, A, 260)
  // the true tangent at A: perpendicular to OA
  const uT: [number, number] = [Math.cos((280 * Math.PI) / 180), Math.sin((280 * Math.PI) / 180)]
  parts.push(geo73Txt(320, 26, 'THE CONVERSE: ONLY THE 60° LINE MISSES THE CIRCLE', 13.5, c73.ink, 'middle', '700'))
  parts.push(geo73Circ(O[0], O[1], r, c73.mid, 2.6))
  parts.push(geo73Line(A[0], A[1], B[0], B[1], c73.ink, 2.6))
  parts.push(geo73Line(C[0], C[1], A[0], A[1], c73.teal, 2))
  parts.push(geo73Line(C[0], C[1], B[0], B[1], c73.teal, 2))
  parts.push(geo73Line(A[0] - 20 * uF[0], A[1] - 20 * uF[1], D[0] + 55 * uF[0], D[1] + 55 * uF[1], c73.red, 2.2, '6 4'))
  parts.push(geo73Line(A[0] - 25 * uT[0], A[1] - 25 * uT[1], A[0] + 150 * uT[0], A[1] + 150 * uT[1], c73.green, 3))
  // inscribed 60° at C (alternate segment angle)
  parts.push(geo73Arc(C[0], C[1], 26, (-65 * Math.PI) / 180, (-5 * Math.PI) / 180, c73.green, 2))
  parts.push(geo73Txt(150, 248, '60°', 12, c73.green))
  // true tangent-chord 60° at A
  parts.push(geo73Arc(A[0], A[1], 40, (220 * Math.PI) / 180, (280 * Math.PI) / 180, c73.orange, 2.2))
  parts.push(geo73Txt(329, 198, '60°', 12.5, c73.orange))
  // the wrong 40° on the false line
  parts.push(geo73Arc(A[0], A[1], 22, (220 * Math.PI) / 180, (260 * Math.PI) / 180, c73.red, 1.8))
  parts.push(geo73Txt(331, 224, '40°', 11.5, c73.red))
  parts.push(geo73Dot(O[0], O[1], c73.red, 4))
  parts.push(geo73Dot(A[0], A[1], c73.ink, 4))
  parts.push(geo73Dot(B[0], B[1], c73.ink, 4))
  parts.push(geo73Dot(C[0], C[1], c73.green, 4))
  parts.push(geo73Dot(D[0], D[1], c73.red, 4))
  parts.push(geo73Txt(216, 224, 'O', 12, c73.red, 'end'))
  parts.push(geo73Txt(360, 262, 'A', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(200, 100, 'B', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(96, 296, 'C', 12.5, c73.green, 'end'))
  parts.push(geo73Txt(346, 168, 'D', 12.5, c73.red, 'start'))
  parts.push(geo73Txt(381, 120, 'true tangent', 11.5, c73.green, 'start'))
  parts.push(geo73Txt(300, 108, 'false line: cuts again', 11.5, c73.red, 'end'))
  parts.push(geo73Txt(320, 428, 'the 40° line cuts the circle again at D: a secant, not a tangent', 11.5, c73.teal))
  return geo73Svg(640, 445, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F10 — a circumscribed triangle with its incircle         */
/* (I=(320,240), r=95; contacts at math 80°, 200°, 330°)               */
/* ------------------------------------------------------------------ */
const geo73Fig10 = (aria: string): string => {
  const parts: string[] = []
  const I: [number, number] = [320, 240]
  const r = 95
  const P1 = g73P(I[0], I[1], r, 80)
  const P2 = g73P(I[0], I[1], r, 200)
  const P3 = g73P(I[0], I[1], r, 330)
  // side directions: perpendicular to the radii at the contacts
  const d1 = 10 // side 1 (through P1): screen dir 10°
  const d2 = 70 // side 2 (through P2): screen dir 70°
  const d3 = 120 // side 3 (through P3): screen dir 120°
  const V12 = g73X(P1, d1, P2, d2)
  const V13 = g73X(P1, d1, P3, d3)
  const V23 = g73X(P2, d2, P3, d3)
  parts.push(geo73Txt(320, 26, 'A CIRCUMSCRIBED TRIANGLE: THREE EQUAL TANGENT PAIRS', 13.5, c73.ink, 'middle', '700'))
  parts.push(geo73Poly([V12, V13, V23], c73.paper, 0.6, c73.ink, 3))
  parts.push(geo73Circ(I[0], I[1], r, c73.mid, 2.6))
  for (const P of [P1, P2, P3]) {
    parts.push(geo73Line(I[0], I[1], P[0], P[1], c73.red, 1.8, '5 4'))
    parts.push(geo73Dot(P[0], P[1], c73.red, 4))
  }
  parts.push(geo73RA(P1[0], P1[1], -0.1736, 0.9848, 0.9848, 0.1736, 12, c73.red))
  parts.push(geo73RA(P2[0], P2[1], 0.9397, -0.342, 0.342, 0.9397, 12, c73.red))
  parts.push(geo73RA(P3[0], P3[1], -0.866, -0.5, -0.5, 0.866, 12, c73.red))
  // equal-pair ticks: vertex V12 single, V13 double, V23 triple
  const mid = (X: [number, number], Y: [number, number]): [number, number] => [(X[0] + Y[0]) / 2, (X[1] + Y[1]) / 2]
  parts.push(geo73Tick(...mid(V12, P1), d1, c73.green, 1))
  parts.push(geo73Tick(...mid(V12, P2), d2, c73.green, 1))
  parts.push(geo73Tick(...mid(V13, P1), d1, c73.green, 2))
  parts.push(geo73Tick(...mid(V13, P3), d3, c73.green, 2))
  parts.push(geo73Tick(...mid(V23, P2), d2, c73.green, 3))
  parts.push(geo73Tick(...mid(V23, P3), d3, c73.green, 3))
  parts.push(geo73Dot(I[0], I[1], c73.red, 4.5))
  parts.push(geo73Txt(306, 234, 'I', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(250, 122, 'x', 12.5, c73.green))
  parts.push(geo73Txt(186, 178, 'x', 12.5, c73.green, 'end'))
  parts.push(geo73Txt(410, 148, 'y', 12.5, c73.green))
  parts.push(geo73Txt(454, 216, 'y', 12.5, c73.green, 'start'))
  parts.push(geo73Txt(232, 310, 'z', 12.5, c73.green, 'end'))
  parts.push(geo73Txt(380, 348, 'z', 12.5, c73.green, 'start'))
  parts.push(geo73Txt(353, 278, 'r', 12.5, c73.red))
  parts.push(geo73Txt(156, 106, 'P', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(484, 162, 'Q', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(298, 492, 'R', 12.5, c73.ink))
  parts.push(geo73Txt(320, 524, 'each vertex contributes two equal tangents: the sides are x + y, y + z, z + x', 11.5, c73.teal))
  return geo73Svg(640, 540, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the 9-12-15 circumscribed seat (E27 pixels)    */
/* C=(200,395) right angle, A=(434,395), B=(200,83), I=(278,317), r=78 */
/* ------------------------------------------------------------------ */
const geo73Sol1 = (aria: string): string => {
  const parts: string[] = []
  const C: [number, number] = [200, 395]
  const A: [number, number] = [434, 395]
  const B: [number, number] = [200, 83]
  const I: [number, number] = [278, 317]
  const r = 78
  // foot of the perpendicular from I to AB (the contact point on the hypotenuse)
  const dAB = Math.hypot(A[0] - B[0], A[1] - B[1])
  const u: [number, number] = [(B[0] - A[0]) / dAB, (B[1] - A[1]) / dAB]
  const t = (I[0] - A[0]) * u[0] + (I[1] - A[1]) * u[1]
  const F: [number, number] = [A[0] + t * u[0], A[1] + t * u[1]]
  const T1: [number, number] = [278, 395]
  const T2: [number, number] = [200, 317]
  parts.push(geo73Txt(310, 30, 'THE 9–12–15 CIRCUMSCRIBED SEAT (scale 26)', 12.5, c73.ink, 'middle', '700'))
  parts.push(geo73Poly([C, A, B], c73.panel, 0.5, c73.ink, 3))
  parts.push(geo73Circ(I[0], I[1], r, c73.mid, 2.4))
  for (const P of [T1, T2, F]) {
    parts.push(geo73Line(I[0], I[1], P[0], P[1], c73.red, 1.8, '5 4'))
    parts.push(geo73Dot(P[0], P[1], c73.red, 4))
  }
  parts.push(geo73RA(278, 395, 0, -1, 1, 0, 12, c73.red))
  parts.push(geo73RA(200, 317, 1, 0, 0, -1, 12, c73.red))
  parts.push(geo73RA(F[0], F[1], -0.8, 0.6, 0.6, 0.8, 12, c73.red))
  parts.push(geo73Dot(I[0], I[1], c73.red, 4.5))
  parts.push(geo73Txt(446, 400, 'A', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(188, 78, 'B', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(182, 388, 'C', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(266, 306, 'I', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(318, 306, 'r', 11.5, c73.red))
  parts.push(geo73Txt(317, 414, '9', 13, c73.ink))
  parts.push(geo73Txt(212, 239, '12', 13, c73.ink, 'start'))
  parts.push(geo73Txt(332, 228, '15', 13, c73.ink))
  parts.push(geo73Txt(216, 384, '3', 11.5, c73.green))
  parts.push(geo73Txt(400, 372, '6', 11.5, c73.green))
  parts.push(geo73Txt(230, 112, '9', 11.5, c73.green))
  parts.push(geo73Txt(310, 448, 'area = r·s = 3 × 18 = 54', 12, c73.ink))
  return geo73Svg(620, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the 120° kite (E30 seat, scale 15)             */
/* O=(240,225), r=90, P=(420,225): OP=180, PA=90√3≈155.88             */
/* ------------------------------------------------------------------ */
const geo73Sol2 = (aria: string): string => {
  const parts: string[] = []
  const O: [number, number] = [240, 225]
  const r = 90
  const P: [number, number] = [420, 225]
  const Ah: [number, number] = [285, 225 - (90 * Math.sqrt(3)) / 2]
  const Bh: [number, number] = [285, 225 + (90 * Math.sqrt(3)) / 2]
  parts.push(geo73Txt(320, 30, 'THE 120° KITE: r = 6 GIVES OP = 12 AND PA = 6√3', 12.5, c73.ink, 'middle', '700'))
  parts.push(geo73Circ(O[0], O[1], r, c73.mid, 2.4))
  parts.push(geo73Poly([O, Ah, P, Bh], c73.panel, 0.5, c73.sep, 1.4))
  parts.push(geo73Line(O[0], O[1], P[0], P[1], c73.ink, 2.4))
  parts.push(geo73Line(O[0], O[1], Ah[0], Ah[1], c73.green, 2.4))
  parts.push(geo73Line(O[0], O[1], Bh[0], Bh[1], c73.green, 2.4))
  parts.push(geo73Line(P[0], P[1], Ah[0], Ah[1], c73.amber, 2.8))
  parts.push(geo73Line(P[0], P[1], Bh[0], Bh[1], c73.amber, 2.8))
  parts.push(geo73RA(Ah[0], Ah[1], -0.5, 0.866, 0.866, 0.5, 14, c73.red))
  parts.push(geo73RA(Bh[0], Bh[1], -0.5, -0.866, 0.866, -0.5, 14, c73.red))
  // 120° at O, 60° and 30° at P, 60° at O between OA and OP
  parts.push(geo73Arc(O[0], O[1], 30, (-60 * Math.PI) / 180, (60 * Math.PI) / 180, c73.red, 2))
  parts.push(geo73Txt(283, 211, '120°', 12, c73.red))
  parts.push(geo73Arc(P[0], P[1], 26, (150 * Math.PI) / 180, (210 * Math.PI) / 180, c73.orange, 2))
  parts.push(geo73Txt(375, 243, '60°', 12, c73.amber))
  parts.push(geo73Arc(P[0], P[1], 40, Math.PI, (210 * Math.PI) / 180, c73.orange, 1.8))
  parts.push(geo73Txt(372, 211, '30°', 11.5, c73.orange))
  parts.push(geo73Arc(O[0], O[1], 44, (-60 * Math.PI) / 180, 0, c73.green, 1.8))
  parts.push(geo73Txt(297, 192, '60°', 12, c73.green))
  parts.push(geo73Tick(262.5, 186, -60, c73.green, 1))
  parts.push(geo73Tick(262.5, 264, 60, c73.green, 1))
  parts.push(geo73Tick(352.5, 186, 30, c73.amber, 2))
  parts.push(geo73Tick(352.5, 264, -30, c73.amber, 2))
  parts.push(geo73Dot(O[0], O[1], c73.red, 4.5))
  parts.push(geo73Dot(P[0], P[1], c73.red, 4.5))
  parts.push(geo73Dot(Ah[0], Ah[1], c73.ink, 4))
  parts.push(geo73Dot(Bh[0], Bh[1], c73.ink, 4))
  parts.push(geo73Txt(226, 220, 'O', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(434, 230, 'P', 12.5, c73.red, 'start'))
  parts.push(geo73Txt(266, 128, 'A', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(266, 326, 'B', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(277, 196, '6', 12.5, c73.green))
  parts.push(geo73Txt(330, 211, '12', 12.5, c73.ink))
  parts.push(geo73Txt(362, 169, '6√3', 12.5, c73.amber))
  parts.push(geo73Txt(320, 398, '∠APO = 30°, ∠APB = 60°, ∠AOB = 120° — the half-kite is a 30–60–90 triangle', 11.5, c73.teal))
  return geo73Svg(640, 415, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the alternate-segment chase at 130°            */
/* (A at 0°, B at 130°, C at 255°, r = 120)                            */
/* ------------------------------------------------------------------ */
const geo73Sol3 = (aria: string): string => {
  const parts: string[] = []
  const O: [number, number] = [250, 240]
  const r = 120
  const A = g73P(O[0], O[1], r, 0)
  const B = g73P(O[0], O[1], r, 130)
  const C = g73P(O[0], O[1], r, 255)
  parts.push(geo73Txt(320, 30, 'THE ALTERNATE-SEGMENT CHASE AT 130°', 13, c73.ink, 'middle', '700'))
  parts.push(`<path d="M ${A[0].toFixed(1)} ${A[1].toFixed(1)} L ${B[0].toFixed(1)} ${B[1].toFixed(1)} A ${r} ${r} 0 1 0 ${A[0].toFixed(1)} ${A[1].toFixed(1)} Z" fill="${c73.panel}" fill-opacity="0.8"/>`)
  parts.push(geo73Circ(O[0], O[1], r, c73.mid, 2.6))
  parts.push(geo73Line(A[0], A[1], B[0], B[1], c73.ink, 2.8))
  parts.push(geo73Line(C[0], C[1], A[0], A[1], c73.teal, 2.2))
  parts.push(geo73Line(C[0], C[1], B[0], B[1], c73.teal, 2.2))
  parts.push(geo73Line(370, 110, 370, 385, c73.amber, 3))
  parts.push(geo73Line(O[0], O[1], A[0], A[1], c73.red, 2, '6 4'))
  parts.push(geo73Line(O[0], O[1], B[0], B[1], c73.red, 2, '6 4'))
  parts.push(geo73Arc(O[0], O[1], 28, (-130 * Math.PI) / 180, 0, c73.red, 2))
  parts.push(geo73Txt(268, 202, '130°', 12.5, c73.red))
  parts.push(geo73Arc(C[0], C[1], 26, (-102.5 * Math.PI) / 180, (-37.5 * Math.PI) / 180, c73.green, 2.2))
  parts.push(geo73Txt(233, 316, '65°', 12.5, c73.green))
  parts.push(geo73Arc(A[0], A[1], 38, (-155 * Math.PI) / 180, (-90 * Math.PI) / 180, c73.orange, 2.2))
  parts.push(geo73Txt(342, 196, '65°', 12.5, c73.orange))
  parts.push(geo73Dot(O[0], O[1], c73.red, 4.5))
  parts.push(geo73Dot(A[0], A[1], c73.ink, 4))
  parts.push(geo73Dot(B[0], B[1], c73.ink, 4))
  parts.push(geo73Dot(C[0], C[1], c73.green, 4.5))
  parts.push(geo73Txt(234, 254, 'O', 12.5, c73.red, 'end'))
  parts.push(geo73Txt(382, 253, 'A', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(160, 134, 'B', 12.5, c73.ink))
  parts.push(geo73Txt(232, 374, 'C', 12.5, c73.green))
  parts.push(geo73Txt(363, 118, 'tangent at A', 11.5, c73.amber, 'end'))
  parts.push(geo73Txt(320, 428, 'central 130° → inscribed 65° at C → tangent-chord 65° at A', 11.5, c73.teal))
  return geo73Svg(640, 445, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the 8-15-17 circumscribed seat (E28 pixels)    */
/* C=(240,390) right angle, A=(400,390), B=(240,90), I=(300,330), r=60 */
/* ------------------------------------------------------------------ */
const geo73Sol4 = (aria: string): string => {
  const parts: string[] = []
  const C: [number, number] = [240, 390]
  const A: [number, number] = [400, 390]
  const B: [number, number] = [240, 90]
  const I: [number, number] = [300, 330]
  const r = 60
  const dAB = Math.hypot(A[0] - B[0], A[1] - B[1])
  const u: [number, number] = [(B[0] - A[0]) / dAB, (B[1] - A[1]) / dAB]
  const t = (I[0] - A[0]) * u[0] + (I[1] - A[1]) * u[1]
  const F: [number, number] = [A[0] + t * u[0], A[1] + t * u[1]]
  const T1: [number, number] = [300, 390]
  const T2: [number, number] = [240, 330]
  parts.push(geo73Txt(300, 28, 'THE 8–15–17 CIRCUMSCRIBED SEAT (scale 20)', 12.5, c73.ink, 'middle', '700'))
  parts.push(geo73Poly([C, A, B], c73.panel, 0.5, c73.ink, 3))
  parts.push(geo73Circ(I[0], I[1], r, c73.mid, 2.2))
  for (const P of [T1, T2, F]) {
    parts.push(geo73Line(I[0], I[1], P[0], P[1], c73.red, 1.8, '5 4'))
    parts.push(geo73Dot(P[0], P[1], c73.red, 4))
  }
  parts.push(geo73RA(300, 390, 0, -1, 1, 0, 11, c73.red))
  parts.push(geo73RA(240, 330, 1, 0, 0, -1, 11, c73.red))
  parts.push(geo73RA(F[0], F[1], -0.8824, 0.4706, 0.4706, 0.8824, 11, c73.red))
  parts.push(geo73Dot(I[0], I[1], c73.red, 4.5))
  parts.push(geo73Txt(412, 395, 'A', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(228, 84, 'B', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(226, 384, 'C', 12.5, c73.ink, 'end'))
  parts.push(geo73Txt(288, 318, 'I', 12, c73.red, 'end'))
  parts.push(geo73Txt(333, 329, 'r', 11.5, c73.red))
  parts.push(geo73Txt(320, 408, '8', 12.5, c73.ink))
  parts.push(geo73Txt(252, 240, '15', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(336, 232, '17', 12.5, c73.ink))
  parts.push(geo73Txt(255, 378, '3', 11.5, c73.green))
  parts.push(geo73Txt(378, 372, '5', 11.5, c73.green))
  parts.push(geo73Txt(266, 114, '12', 11.5, c73.green))
  parts.push(geo73Txt(300, 442, 'area = r·s = 3 × 20 = 60', 12, c73.ink))
  return geo73Svg(600, 460, aria, parts)
}

/* @@FIGURES@@ */

/* ================================================================== */
/* LESSON 7.3 — Tangents and the Alternate Segment Theorem             */
/* ================================================================== */
export const lessonGeo703: Lesson = {
  id: 'geo-tangents-and-the-alternate-segment-theorem',
  number: '7.3',
  title: 'Tangents and the Alternate Segment Theorem',
  concepts: [
    'tangent',
    'point of contact',
    'tangent length',
    'alternate segment',
    'tangent-chord angle',
    'circumscribed polygon',
    'external point',
  ],
  objectives: [
    'Prove that the tangent at a point of a circle is perpendicular to the radius there, and use the converse to certify tangency.',
    'Derive the two-tangent kite: PA = PB from any external point, with OP bisecting both the angle at P and the angle at the centre.',
    'Run the tangent-length engine PA = √(d² − r²) forwards and backwards between the three quantities radius, distance and tangent length.',
    'Compute the angle between two tangents as the 180° complement of the central angle between the contact points.',
    'State, prove and apply the alternate segment theorem and its converse, including the circumscribed-polygon tangent-length bookkeeping.',
  ],
  prerequisites: [
    'geo-angles-in-a-circle-centre-circumference-segment',
    'geo-pythagoras-proved-the-theorem-earned',
  ],
  sources: [
    'geo-ncert9-circles-ground-135',
    'geo-drive-m1-triangles-ground-135',
    'geo-circle-canon-135',
  ],
  blocks: [
    {
      kind: 'para',
      text: 'A chord joins two points of a circle. A secant stretches that idea: a line that cuts the circle at two points, chopping a chord out of it as it passes through. This lesson is about the line that stops one step short — the tangent, the line that meets the circle at exactly one point and never gets inside. It sounds like a small promotion: two crossing points become one. But that single change of sign is what turns chords into tangent segments, turns the Pythagorean ledger we built in Chapter 6 and Lesson 7.1 into a new engine, and produces one of the most-quoted theorems in school geometry: the alternate segment theorem.',
    },
    {
      kind: 'para',
      text: 'The picture to hold in mind is a secant that rotates. Fix a circle and a point $P$ outside it. Draw a line through $P$ that cuts the circle twice: a near crossing and a far crossing. Now rotate the line about $P$, keeping it a secant, and watch the two crossing points. They ride toward each other along the circumference, the chord trapped between them shrinking as they go. At one special position the two crossings fuse into a single point $T$ — and past that position the line misses the circle altogether. The tangent is precisely the limit position: the secant whose two intersection points have merged.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — A secant through the external point P rotates toward the limit: its two crossing points ride together and merge at T, where the line just touches. The tangent is the limit of the secants.',
      svg: geo73Fig1('A circle with centre O and an external point P. Two dashed secants through P each cut the circle at two marked points; a third line through P, the tangent, touches the circle once at the merge point T.'),
    },
    {
      kind: 'para',
      text: 'Notice what the merge does to the vocabulary. A secant hands you a chord — a segment with two endpoints on the circle. The tangent hands you a single point, the point of contact, and a segment from an external point to that contact point: the tangent segment, whose length we will learn to compute exactly. And notice, too, the honesty of the limit: on one side of the tangent position the line cuts twice, on the other side it misses entirely, and exactly at the boundary it touches once. There is no position where it cuts exactly once at two points. Uniqueness of the contact point is not an extra rule; it is what the word tangent means.',
    },
    {
      kind: 'heading',
      text: '1. The tangent: the line that touches once',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — tangent and point of contact',
      text: 'A line is a tangent to a circle when it meets the circle at exactly one point. That single common point is the point of contact. A segment from an external point $P$ to the point of contact is a tangent segment, and its length is the tangent length from $P$. The tangent line is the limit of a family of secants through $P$ whose two intersection points with the circle merge.',
    },
    {
      kind: 'para',
      text: 'Where does a tangent live? Pick any point of the plane and ask how many tangents to a given circle pass through it. Inside the circle: none — every line through an interior point cuts the circle twice, because a segment from an interior point in any direction must exit the disc exactly once in each direction. On the circle: exactly one, the tangent at that point itself (we prove this within the page). Outside the circle: exactly two, symmetric about the line joining the point to the centre — and these two are the stars of this lesson. The whole chapter hangs off one external point $P$, its two contact points $A$ and $B$, and the kite the four segments $OA$, $OB$, $PA$, $PB$ weave between them.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The word itself',
      text: 'The Latin verb tangere means to touch, and its present participle, tangens, gives us tangent — the touching line. The same verb hides behind tangible (touchable) and, through a more tangled route, the mathematical taste of a tangent in calculus. The contrast pair is secare, to cut: a secant cuts the circle, a tangent merely brushes it. The vocabulary is doing real work: it encodes the crossing count, and the crossing count is what every proof in this lesson runs on.',
    },
    {
      kind: 'heading',
      text: 'The perpendicularity law',
    },
    {
      kind: 'para',
      text: 'Draw a circle with centre $O$ and radius $r$, and let a tangent touch it at $A$. Join $O$ to $A$. The claim is the most useful sentence in the whole subject: the radius drawn to the point of contact is perpendicular to the tangent. Not steep, not almost perpendicular — exactly $90^\\circ$, every time, at every contact point, for every circle. The reason is a distance argument, and it is worth learning as a piece of reasoning rather than a slogan, because the same skeleton proves the converse for free.',
    },
    {
      kind: 'derivation',
      title: 'The contact law: tangent ⊥ radius, and its converse',
      statement: 'Let a line ℓ touch a circle with centre O and radius r at the point A. Then OA ⊥ ℓ. Conversely, the line through A perpendicular to OA touches the circle at A and at no other point — it is the tangent at A.',
      steps: [
        {
          label: 'Everything but A is outside',
          formula: 'Q \\in \\ell,\ Q \\neq A \\implies |OQ| > r',
          explanation: 'Take any other point $Q$ of the tangent line. If $Q$ were on the circle, the line would meet the circle at two points, $A$ and $Q$, and it would be a secant, not a tangent. If $Q$ were inside, the line through it would cut the circle twice on either side. So $Q$ is strictly outside: its distance from $O$ strictly exceeds $r$.',
        },
        {
          label: 'The perpendicular is the shortest route',
          formula: '|OF| \\le |OQ| \\text{ for the foot } F \\text{ of the perpendicular}',
          explanation: 'Among all segments from $O$ to the line $\\ell$, the perpendicular one is the shortest — a fact we proved with the Pythagorean ledger: any slanted segment $OQ$ splits into the perpendicular $OF$ and a horizontal jog $FQ$, so $|OQ|^2 = |OF|^2 + |FQ|^2 \\ge |OF|^2$.',
        },
        {
          label: 'Force the right angle',
          formula: '|OF| < r \\text{ unless } F = A',
          explanation: 'Suppose the perpendicular foot $F$ were different from $A$. Then $|OF| < |OA| = r$, since $A$ is a non-perpendicular point of the line and the perpendicular beats it. But a point of $\\ell$ strictly inside the circle is impossible by step 1 — every point of $\\ell$ other than $A$ is strictly outside, at distance greater than $r$. Contradiction. So $F = A$: the perpendicular from $O$ to the line lands exactly at the contact point, which is the statement $OA \\perp \\ell$.',
        },
        {
          label: 'The converse, for free',
          formula: 'Q \\neq A \\implies |OQ|^2 = r^2 + |AQ|^2 > r^2',
          explanation: 'Now start instead with the line through $A$ perpendicular to $OA$, and take any other point $Q$ on it. The triangle $OAQ$ is right-angled at $A$ with leg $OA = r$, so $|OQ|^2 = r^2 + |AQ|^2 > r^2$ strictly. Every point other than $A$ is strictly outside, so the line meets the circle exactly once — at $A$ — which is the definition of the tangent.',
        },
      ],
      result: 'The tangent at A is exactly the perpendicular to the radius OA at its outer end — and that perpendicular is exactly the tangent. One law, two readings.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — The contact law with the shortest-distance argument drawn: the tangent at A is perpendicular to the radius OA, and any other point Q of the tangent line is strictly outside, with OQ longer than r.',
      svg: geo73Fig2('A circle with centre O and horizontal radius OA of length r ending at the contact point A on a vertical tangent. A point Q on the tangent above A is joined to O by a dashed segment longer than the radius; faint dots mark other points of the tangent, all outside the circle.'),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The contact law (the 90° pin)',
      text: 'The tangent to a circle is perpendicular to the radius drawn to the point of contact. Conversely, the perpendicular to a radius at its outer end is the tangent at that point. On the witness seat of Figure 2 — radius 3 units drawn at 120 px, the run $AQ$ of 4 units drawn at 160 px — the slanted distance $OQ$ comes to exactly 5 units drawn at 200 px: $\\sqrt{3^2 + 4^2} = 5 > 3$. Every non-contact point of the tangent line obeys this strict inequality; that is the whole proof.',
    },
    {
      kind: 'para',
      text: 'The converse deserves a second look, because it is the direction exams actually use. Nobody hands you a tangent and asks you to check it is perpendicular; they hand you a line through a point of the circle and ask whether it is a tangent. The converse is the certificate: measure the angle between the line and the radius at that point; if it is $90^\\circ$, the line is the tangent — no other check needed. If it falls short of $90^\\circ$, the line leans into the circle and must cut it again; if it overshoots, it leans away and was never going to touch. Perpendicularity is not a property of tangents among others. It is the identity card.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the limit picture and the 90° law are the same fact',
      text: 'Watch the rotating secant again, but measure the angle it makes with the radius to the moving far crossing point. As the two crossings merge at $T$, the chord between them shrinks to zero, and the angle between the chord direction and the radius $OT$ — which the first circle theorem of Lesson 7.1 keeps pinned at the isosceles fold — collapses to $90^\\circ$ in the limit. The tangent is the limiting secant, and the perpendicularity law is the limiting case of the isosceles triangle. Nothing new is asserted at the limit; the right angle was always there, waiting for the two base vertices to fuse.',
    },

    {
      kind: 'heading',
      text: '2. Two tangents from an external point: the kite',
    },
    {
      kind: 'para',
      text: 'Fix an external point $P$ and draw both tangents, touching at $A$ and at $B$. Join $O$ to $P$, $O$ to $A$, $O$ to $B$. The four segments $OA$, $AP$, $PB$, $BO$ close up around the diagonal $OP$ into a four-sided figure $OAPB$ — and it is a kite in the strict sense: two pairs of adjacent equal sides. One pair is forced ($OA = OB = r$, both radii). The other pair is the theorem: $PA = PB$. The two tangent segments from a common external point are equal. Before we prove it, see why it is plausible from the rotation picture: as the secant rotates toward the tangent position, the two crossing points merge symmetrically about the line $OP$, so the two limit contact points sit mirror-image to each other across $OP$, and $P$ is on the mirror. Symmetry hints; congruence proves.',
    },
    {
      kind: 'derivation',
      title: 'The kite proof: PA = PB and both bisections, by HL',
      statement: 'From an external point P, tangents touch a circle with centre O at A and B. Then PA = PB, and the joining segment OP bisects both the angle between the tangents and the angle at the centre.',
      steps: [
        {
          label: 'Two right triangles',
          formula: '\\angle OAP = \\angle OBP = 90^\\circ',
          explanation: 'The contact law applies at each contact point: $PA$ is perpendicular to $OA$, and $PB$ is perpendicular to $OB$. So the kite $OAPB$ splits along the diagonal $OP$ into two right triangles, $OAP$ and $OBP$, each with its right angle at a contact point.',
        },
        {
          label: 'Match the parts (HL)',
          formula: 'OA = OB = r, \\quad OP \\text{ shared}',
          explanation: 'Triangle $OAP$ has hypotenuse $OP$ (opposite its right angle) and leg $OA$. Triangle $OBP$ has hypotenuse $OP$ — the same segment — and leg $OB = OA = r$. Hypotenuse and a leg: that is exactly the HL congruence criterion from our triangle ledger, the one that decides right triangles on two pieces of data.',
        },
        {
          label: 'Read off the correspondences',
          formula: 'PA = PB, \\quad \\angle APO = \\angle OPB, \\quad \\angle AOP = \\angle POB',
          explanation: 'Congruent triangles have equal corresponding parts. The leg opposite $O$ in one corresponds to the leg opposite $O$ in the other, so $PA = PB$. The angle at $P$ splits into two copies, and the angle at $O$ into two copies: $OP$ bisects $\\angle APB$ and $OP$ bisects $\\angle AOB$. One diagonal, two bisections.',
        },
        {
          label: 'The symmetry made exact',
          formula: '\\triangle OAP \\cong \\triangle OBP',
          explanation: 'The mirror symmetry the rotation picture suggested is now a proven fact: reflecting in the line $OP$ swaps $A$ and $B$ and fixes the circle and $P$. Every statement about the pair of tangents from one external point is a statement about this reflection.',
        },
      ],
      result: 'From any external point P, the two tangent segments are equal (PA = PB), and OP bisects both the angle at P and the angle at O.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — The kite OAPB: two HL-congruent right triangles glued along the shared hypotenuse OP, with the right angles at the contact points, the equal-side ticks, and the paired angle arcs at P and O.',
      svg: geo73Fig3('A circle with centre O and an external point P to the right. Two tangent segments from P touch the circle at A above and B below, forming the kite OAPB with right-angle marks at A and B, single ticks on the radii OA and OB, double ticks on PA and PB, and equal angle arcs at P and at O.'),
    },
    {
      kind: 'para',
      text: 'Run the census on the standard seat: radius 3, distance $OP = 5$. The two triangles $OAP$ and $OBP$ are $3$-$4$-$5$ right triangles with the right angle at the contact point, so $PA = PB = 4$. The angle at $P$ in each triangle satisfies $\\sin \\angle APO = 3/5$, which the engine evaluates to $36.8698976^\\circ$; the angle at $O$ is its complement, $53.1301024^\\circ$. Doubling each half gives the whole angles: $\\angle APB = 73.7397953^\\circ$ between the tangents and $\\angle AOB = 106.2602048^\\circ$ at the centre — and these two sum to exactly $180^\\circ$. That complement is not a coincidence of this seat; it is the next theorem, and we get it from the same quadrilateral census.',
    },
    {
      kind: 'table',
      caption: 'The two-tangent census: what the kite OAPB hands you for free',
      head: ['What the kite gives', 'The statement'],
      rows: [
        ['Equal tangent lengths', 'PA = PB — the two tangent segments from one external point are equal (HL on the half-kites)'],
        ['Angle bisection at P', 'OP bisects the angle between the tangents: ∠APO = ∠OPB'],
        ['Angle bisection at O', 'OP bisects the angle at the centre: ∠AOP = ∠POB'],
        ['Right angles at the contacts', '∠OAP = ∠OBP = 90° — the contact law applied twice'],
        ['The line of symmetry', 'Reflecting in OP swaps A and B and fixes both the circle and P'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The kite is a machine for equalities',
      text: 'A kite with two right angles is a very rigid object: its two diagonals are perpendicular, one of them bisects the other pair of angles, and HL forces the equal sides. Whenever an exam figure shows two tangents from one point, you should hear the word kite and immediately write down three equalities — $PA = PB$, the bisection at $P$, the bisection at $O$ — before doing any arithmetic. Most two-tangent questions are three lines long once those equalities are on the page; without them they are riddles.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the engine forward on the classic seat',
      steps: [
        'A circle has centre $O$ and radius $3$. A point $P$ sits at distance $OP = 5$ from the centre. The tangent from $P$ touches at $A$. Find $PA$.',
        'The contact law sets the right angle: the tangent $PA$ is perpendicular to the radius $OA$, so triangle $OAP$ is right-angled at $A$ with hypotenuse $OP$.',
        'Pythagoras on the legs: $PA = \\sqrt{OP^2 - OA^2} = \\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = \\sqrt{16}$.',
        'So $PA = 4$, and the triangle is the classic $3$-$4$-$5$ triple with the radius as one leg and the tangent as the other.',
        'The mirror tangent gives the same length by the kite theorem of this section: both tangent segments from $P$ measure $4$.',
      ],
      answer: 'PA = 4',
    },

    {
      kind: 'heading',
      text: '3. The tangent-length engine',
    },
    {
      kind: 'para',
      text: 'The contact law turns every tangent question into a right-triangle question. Look at the shape of it: centre $O$, contact point $A$, external point $P$. The radius $OA = r$ is one leg; the tangent $PA$ is the other leg, perpendicular to it; the join $OP = d$ closes the hypotenuse. Three quantities, one right angle, and the machine of Chapter 6 turns over: $r^2 + PA^2 = d^2$, so the tangent length is $PA = \\sqrt{d^2 - r^2}$. That square root is the tangent-length engine. Feed it the distance from the centre and the radius; it returns the tangent length. Run it backwards and it recovers either input from the other two.',
    },
    {
      kind: 'equation',
      latex: 'PA = \\sqrt{d^2 - r^2}',
      note: 'The tangent-length engine: r the radius, d = OP the distance from the centre to the external point, PA the tangent segment. The right angle at the contact point is the contact law; the rest is Pythagoras.',
    },
    {
      kind: 'para',
      text: 'Two witnesses pin the engine down, and both belong on your mental shelf. First the classic: radius $r = 3$, distance $OP = 5$. The engine returns $PA = \\sqrt{25 - 9} = \\sqrt{16} = 4$, and the contact triangle $OAP$ is the $3$-$4$-$5$ right triangle, drawn to scale in Figure 4 with the tangent as the 4-leg and shaded so you can see the engine sitting inside the circle picture. Second, one size up: radius $r = 5$, distance $OP = 13$. The engine returns $PA = \\sqrt{169 - 25} = \\sqrt{144} = 12$ — the $5$-$12$-$13$ triangle, drawn beside the first in Figure 5. Neither witness is a decoration: when an exam question hands you two of the three numbers, it is almost always quietly handing you one of these two triples or a small multiple of one.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — The 3-4-5 tangent triangle OAP, shaded inside its circle: the radius OA = 3 and the tangent PA = 4 meet at right angles at the contact point, and the hypotenuse OP = 5 runs from centre to external point.',
      svg: geo73Fig4('A circle with centre O and an external point P to its right. The tangent from P touches at A, and the triangle OAP is shaded: the horizontal radius OA, the tangent PA, and the join OP, with a right-angle mark at A and the side labels 3, 4 and 5.'),
    },
    {
      kind: 'figure',
      caption: 'Figure 5 — The two engine witnesses drawn to scale: the 3-4-5 seat on the left and the 5-12-13 seat on the right, each a right triangle with the right angle at the contact point A and the hypotenuse from O to P.',
      svg: geo73Fig5('Two panels, each with a right triangle: on the left legs 3 and 4 with hypotenuse 5; on the right legs 5 and 12 with hypotenuse 13, the right angles marked at the contact points A.'),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the engine backwards',
      steps: [
        'A tangent from $P$ to a circle of radius $5$ has length $PA = 12$. Find the distance $OP$ from $P$ to the centre.',
        'The same right triangle, read the other way: $OA = 5$ and $PA = 12$ are the legs, so $OP = \\sqrt{r^2 + PA^2}$.',
        'Substitute: $OP = \\sqrt{25 + 144} = \\sqrt{169} = 13$.',
        'The seat is the $5$-$12$-$13$ witness with the hypotenuse recovered: distance 13, radius 5, tangent 12.',
        'Sanity check the direction of the inequality: the distance must exceed the radius (otherwise $P$ would not be outside), and $13 > 5$ comfortably.',
      ],
      answer: 'OP = 13',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The leg-swap trap',
      text: 'The engine subtracts: $PA = \\sqrt{d^2 - r^2}$, because the distance $d$ is the hypotenuse and the radius is a leg. The classic error prints the radius as the hypotenuse and gets $\\sqrt{r^2 - d^2}$ — which is not even a real number whenever the point is outside the circle, since then $d > r$. Train the reflex: outside point means the join to the centre is the longest of the three segments. If your triangle does not have $OP$ as its hypotenuse, you have drawn the wrong triangle.',
    },
    {
      kind: 'para',
      text: 'One more reading of the engine, honestly flagged as a preview. The engine says $PA^2 = d^2 - r^2$. Factor the right-hand side: $PA^2 = (d + r)(d - r)$. Now $d - r$ is the near cut and $d + r$ is the far cut of the diameter through $P$ — the external piece and the whole secant, if you slide the tangent over into a secant along the line $OP$. So the square of the tangent length equals a product of two secant pieces. That is the first smile of the power of a point, the grand unifying theorem of Lesson 7.5; we do not need it yet, but you should recognise its handwriting. On the two witnesses: $8 \\times 2 = 16 = 4^2$ for the $3$-$4$-$5$ seat ($d = 5$, $r = 3$), and $18 \\times 8 = 144 = 12^2$ for the $5$-$12$-$13$ seat ($d = 13$, $r = 5$).',
    },
    {
      kind: 'para',
      text: 'How far out does the engine reach? As $P$ retreats to infinity, $d$ grows without bound and so does $PA = \\sqrt{d^2 - r^2}$, which hugs $d$ ever more closely — the two tangents from a very distant point are nearly parallel, nearly length $d$, and the circle looks like a dot between them. As $P$ approaches the circle, $d$ shrinks to $r$, the engine returns $\\sqrt{r^2 - r^2} = 0$, and the two contact points ride together to meet $P$ on the circumference: the two tangents merge into the single tangent at that point. The engine knows about the whole journey of $P$, including its two endpoints.',
    },

    {
      kind: 'heading',
      text: '4. The angle between the two tangents',
    },
    {
      kind: 'para',
      text: 'Back to the kite $OAPB$, and this time count its angles instead of its sides. It is a quadrilateral, so its interior angles sum to $360^\\circ$. Two of them are pinned by the contact law: $90^\\circ$ at $A$ and $90^\\circ$ at $B$. What remains is $360^\\circ - 90^\\circ - 90^\\circ = 180^\\circ$, split between the angle at the centre $\\angle AOB$ and the angle at the external point $\\angle APB$. So they are supplements: the angle between the two tangents is $180^\\circ$ minus the central angle between the contact points. On the standard seat of Section 2 this read $73.7397953^\\circ + 106.2602048^\\circ = 180^\\circ$, and now we see that no decimal was ever necessary — the complement is exact for every seat, because it is just the quadrilateral census.',
    },
    {
      kind: 'derivation',
      title: 'The 180° complement (the quadrilateral census)',
      statement: 'Tangents from an external point P touch a circle with centre O at A and B. Then ∠APB = 180° − ∠AOB.',
      steps: [
        {
          label: 'Four angles, one frame',
          formula: '\\angle OAP + \\angle APB + \\angle PBO + \\angle BOA = 360^\\circ',
          explanation: 'The four points $O$, $A$, $P$, $B$ form a quadrilateral (the kite), and the interior angles of any quadrilateral sum to $360^\\circ$ — the census we have used since the parallelogram lessons.',
        },
        {
          label: 'Two of them are right angles',
          formula: '\\angle OAP = \\angle OBP = 90^\\circ',
          explanation: 'The contact law applies at each contact point: each tangent is perpendicular to the radius drawn there. So the two contact angles eat exactly $180^\\circ$ of the budget.',
        },
        {
          label: 'The remaining 180° splits two ways',
          formula: '\\angle APB + \\angle AOB = 180^\\circ',
          explanation: 'What is left of the census is the angle at $P$ between the tangents and the angle at $O$ between the radii. They must sum to exactly $180^\\circ$: they are supplements. Equivalently, the kite has one pair of opposite right angles, so the other pair are supplementary.',
        },
        {
          label: 'The engine form',
          formula: '\\angle APB = 180^\\circ - \\angle AOB',
          explanation: 'Given the central angle, subtract from $180^\\circ$. Given the angle between the tangents, subtract that instead to recover the central angle. The half-angles come free from the bisections of Section 2: $\\angle AOP = \\angle AOB/2$ and $\\angle APO = \\angle APB/2$.',
        },
      ],
      result: 'The angle between two tangents from one point is the 180° complement of the central angle between the contact points — and vice versa.',
    },
    {
      kind: 'figure',
      caption: 'Figure 6 — The tangent-angle engine on three seats: central 90° gives 90° between the tangents, central 120° gives 60°, central 100° gives 80°. Each panel draws the seat with OP as the bisector, exactly as the engine constructs it.',
      svg: geo73Fig6('Three panels, each with a circle, an external point P to its right, and two tangents from P touching at A above and B below. The central angles at O are 90, 120 and 100 degrees, and the angles at P are marked 90, 60 and 80 degrees.'),
    },
    {
      kind: 'para',
      text: 'The table of pinned witnesses deserves a row each, because these three seats cover every exam mood. Central $90^\\circ$: the contact points sit a quarter-turn apart, the kite is a square with a diagonal missing, and the tangents cross at $90^\\circ$ — the engine returns $180^\\circ - 90^\\circ = 90^\\circ$. Central $120^\\circ$: the engine returns $60^\\circ$, and the half-kite is a $30$-$60$-$90$ triangle — we drill this seat in the exercises with radius 6, where the distance comes to exactly $12 = 2r$ and the tangent length to $6\\sqrt{3}$. Central $100^\\circ$: the engine returns $80^\\circ$, the seat we carry into the next section, where the chord $AB$ subtending $100^\\circ$ at the centre will teach us the alternate segment theorem.',
    },
    {
      kind: 'table',
      caption: 'The tangent-angle engine: central angle, half-angles, and the angle between the tangents',
      head: ['Central angle ∠AOB', '∠AOP = ∠POB (at O)', '∠APO = ∠OPB (at P)', '∠APB = 180° − ∠AOB'],
      rows: [
        ['90°', '45°', '45°', '90°'],
        ['120°', '60°', '30°', '60°'],
        ['100°', '50°', '40°', '80°'],
        ['130°', '65°', '25°', '50°'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the 100° seat',
      steps: [
        'Two tangents from $P$ touch a circle at $A$ and $B$, and the radii to the contact points meet at $\\angle AOB = 100^\\circ$. Find $\\angle APB$.',
        'Run the census: the kite $OAPB$ carries $90^\\circ$ at $A$ and $90^\\circ$ at $B$, leaving $180^\\circ$ for the angles at $O$ and $P$.',
        'So $\\angle APB = 180^\\circ - 100^\\circ = 80^\\circ$.',
        'The half-angles come from the bisection: $\\angle APO = \\angle OPB = 40^\\circ$ and $\\angle AOP = \\angle POB = 50^\\circ$ — a tidy check, since $40^\\circ + 50^\\circ = 90^\\circ$ is exactly the contact triangle.',
      ],
      answer: '∠APB = 80°',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Which angle does the question mean?',
      text: 'Between two tangents there are two angles at $P$: the sharp one inside the kite and the reflex one around the outside; they sum to $360^\\circ$. The complement law pins the one that lives in the same quadrilateral as the central angle $\\angle AOB$ — the angle whose sides run from $P$ toward the contact points. If a question instead mentions the angle the two tangents make on the far side of $P$, subtract from $360^\\circ$ instead of $180^\\circ$. Read the figure, decide which angle is being asked for, then choose the census it belongs to.',
    },

    {
      kind: 'heading',
      text: '5. The alternate segment theorem',
    },
    {
      kind: 'para',
      text: 'Everything so far has treated the tangent as a guest arriving from an external point. Now let the tangent live on the circle itself and meet a chord. Draw a circle, pick a point $A$ on it, draw the tangent at $A$, and draw a chord $AB$. The tangent and the chord make an angle at $A$ — the tangent-chord angle. The chord also splits the disc into two segments; the one on the far side of the chord from the tangent-chord angle is called the alternate segment. The theorem is a single sentence: the tangent-chord angle equals the angle in the alternate segment — that is, the angle the chord $AB$ subtends at any point $C$ on the arc of that far segment. It is the theorem that lets a tangent stand in for an inscribed angle, and it is responsible for a remarkable share of all circle questions ever set.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — alternate segment and tangent-chord angle',
      text: 'For a chord $AB$ with the tangent drawn at $A$: the tangent-chord angle is the angle between the tangent and the chord, measured at $A$ on one chosen side of the chord. The alternate segment is the segment of the circle lying on the opposite side of the chord from that angle. The angle in the alternate segment is the inscribed angle $\\angle ACB$ for any $C$ on the arc bounding that segment.',
    },
    {
      kind: 'para',
      text: 'The witness first, the proof right after. Take the chord that subtends a central angle of $100^\\circ$: so $\\angle AOB = 100^\\circ$ with $A$ the contact point of the tangent. The inscribed-angle engine of Lesson 7.2 says the chord subtends $50^\\circ$ at any point of the major arc — half the central angle. The alternate segment theorem says the tangent-chord angle at $A$ is that same $50^\\circ$. Both $50^\\circ$ markings sit in Figure 7, one in orange at the tangent, one in green at $C$ deep in the alternate segment, and the equality of two angles drawn in different colours is the whole content of the theorem.',
    },
    {
      kind: 'figure',
      caption: 'Figure 7 — The alternate segment on the pinned 100° witness: chord AB subtends central 100°, the inscribed angle at C in the alternate segment is 50°, and the tangent-chord angle at A is 50° as well — the two angles marked in the two colours.',
      svg: geo73Fig7('A circle with centre O. A chord AB runs from the rightmost point A up-left to B. The tangent at A is a vertical line. The segment of the circle opposite the tangent-chord angle is shaded, with a point C on its arc. The central angle AOB is marked 100 degrees; the inscribed angle ACB and the tangent-chord angle at A are both marked 50 degrees.'),
    },
    {
      kind: 'derivation',
      title: 'The alternate segment theorem: the diameter chase',
      statement: 'The tangent at A makes with the chord AB an angle equal to the angle the chord subtends at any point of the circle on the opposite side of the chord from that angle.',
      steps: [
        {
          label: 'Draw the diameter',
          formula: 'AT \\text{ a diameter, } T \\text{ opposite } A',
          explanation: 'Join $A$ through the centre to the opposite point $T$ of the circle. This is the move that converts tangent facts into triangle facts, because the tangent at $A$ is perpendicular to the diameter $AT$ by the contact law.',
        },
        {
          label: 'Thales at B',
          formula: '\\angle ABT = 90^\\circ',
          explanation: 'The angle $ABT$ stands on the diameter $AT$, and an angle in a semicircle is a right angle — Thales, the crown of Lesson 7.2. So the triangle $ABT$ is right-angled at $B$.',
        },
        {
          label: 'The inscribed half',
          formula: '\\angle ATB = \\tfrac{1}{2}\\, \\angle AOB',
          explanation: 'The angle at $T$ is an ordinary inscribed angle standing on the arc $AB$, so it is half the central angle on the same arc. Call it $x$: on the witness seat, $x = 50^\\circ$ from the central $100^\\circ$.',
        },
        {
          label: 'Chase the triangle',
          formula: '\\angle BAT = 90^\\circ - x',
          explanation: 'The angles of triangle $ABT$ sum to $180^\\circ$: the right angle at $B$, the angle $x$ at $T$, and the angle at $A$ between the chord and the diameter. So $\\angle BAT = 180^\\circ - 90^\\circ - x = 90^\\circ - x$. On the witness seat: $90^\\circ - 50^\\circ = 40^\\circ$.',
        },
        {
          label: 'Subtract at the tangent',
          formula: '\\text{tangent-chord} = 90^\\circ - \\angle BAT = x',
          explanation: 'The tangent at $A$ is perpendicular to the diameter $AT$, so the angle between the tangent and the chord is the complement of the angle between the diameter and the chord: $90^\\circ - (90^\\circ - x) = x$. And the inscribed angle at any point of the arc opposite the tangent-chord angle is the same $x$, half the central angle. The two angles coincide.',
        },
      ],
      result: 'The angle between the tangent at A and the chord AB equals the angle in the alternate segment: both are half the central angle subtended by AB.',
    },
    {
      kind: 'figure',
      caption: 'Figure 8 — The diameter construction behind the proof: with T the point opposite A, the triangle ABT is right-angled at B by Thales, carries 40° at A and 50° at T on the pinned witness, and the tangent-chord angle falls out as 90° − 40° = 50°.',
      svg: geo73Fig8('A circle with centre O and a horizontal diameter from T on the left to A on the right. The chord AB rises up-left from A, and the chord BT closes a triangle shaded amber. The tangent at A is vertical. Angle marks: 90 degrees at B, 40 degrees at A between chord and diameter, 50 degrees at T, and 50 degrees between the tangent and the chord at A.'),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The alternate segment theorem',
      text: 'The angle between a tangent and a chord drawn from the point of contact is equal to the angle in the alternate segment. Both angles are half of the central angle standing on the same chord — the tangent-chord angle is an inscribed angle in disguise. On the pinned witness: chord subtending central $100^\\circ$ gives inscribed $50^\\circ$ on the alternate arc and tangent-chord $50^\\circ$ at the contact point. On the exercise witnesses the same chase gives central $130^\\circ$ to $65^\\circ$, central $80^\\circ$ to $40^\\circ$, and central $116^\\circ$ to $58^\\circ$.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the 100° chord',
      steps: [
        'A chord $AB$ of a circle with centre $O$ subtends $\\angle AOB = 100^\\circ$, and the tangent at $A$ is drawn. Find the angle between the tangent and the chord.',
        'Name the target: the tangent-chord angle at $A$, on the side away from the centre.',
        'By the alternate segment theorem it equals the inscribed angle on the opposite arc, and the inscribed-angle engine halves the central angle: $\\tfrac{1}{2} \\times 100^\\circ = 50^\\circ$.',
        'Or run the diameter chase by hand: $T$ opposite $A$ gives $\\angle ABT = 90^\\circ$ and $\\angle ATB = 50^\\circ$, so $\\angle BAT = 40^\\circ$, and the tangent-chord angle is $90^\\circ - 40^\\circ = 50^\\circ$.',
        'Both routes land on $50^\\circ$ — as they must, since they are the same route wearing different shoes.',
      ],
      answer: 'the tangent-chord angle is 50°',
    },
    {
      kind: 'para',
      text: 'Two cautions before the theorem earns its keep. First, the chord has two ends, and either can host the tangent: the tangent at $A$ pairs with the alternate segment across chord $AB$, and the tangent at $B$ pairs with its own — both tangent-chord angles equal the same inscribed angle, one from each side. Second, there are two tangent-chord angles at $A$ (one on each side of the chord), and each equals the inscribed angle in the segment on the opposite side; the pair of them therefore sums to $180^\\circ$, exactly as the two opposite angles of a cyclic quadrilateral do. The theorem is symmetric under this flip, so reading the figure carefully matters more than memorising the orientation.',
    },
    {
      kind: 'heading',
      text: '6. The converse, and polygons made of tangents',
    },
    {
      kind: 'para',
      text: 'The forward theorem says: tangent at $A$, chord $AB$, therefore the tangent-chord angle equals the angle in the alternate segment. The converse reverses the arrow: if a line through $A$ makes with the chord $AB$ an angle equal to the angle in the alternate segment, then that line is the tangent at $A$. The converse is what turns the theorem into a test for tangency — the exam-friendly direction, since figures come with angles attached far more often than with the word tangent. It is proved by contradiction, and the contradiction is worth seeing once in full because the shape of the argument (assume a second crossing, then destroy it) recurs all over geometry.',
    },
    {
      kind: 'derivation',
      title: 'The converse of the alternate segment theorem (by contradiction)',
      statement: 'Let AB be a chord of a circle and let a line through A make with AB an angle equal to the angle the chord subtends at points of the segment on the other side of AB. Then the line touches the circle at A only — it is the tangent at A.',
      steps: [
        {
          label: 'Set up the given angle',
          formula: '\\angle(\\text{line}, AB) = \\angle ACB = x',
          explanation: 'Let the line through $A$ make the angle $x$ with the chord, where $x$ is the inscribed angle $\\angle ACB$ subtended by $AB$ at a point $C$ of the segment on the far side. By the inscribed-angle engine, $x$ is half of the central angle on the arc $AB$ that lies on the near side — the side the angle at $A$ opens toward.',
        },
        {
          label: 'Suppose it is not the tangent',
          formula: '\\text{line} \\neq \\text{tangent} \\implies \\text{it meets the circle again at } D',
          explanation: 'A line through a point of a circle either touches there or cuts through: there is no third behaviour. If our line is not the tangent at $A$, it must cross the circle at a second point $D$.',
        },
        {
          label: 'Locate the second crossing',
          formula: 'D \\text{ lies on the arc } AB \\text{ of the near side}',
          explanation: 'The ray from $A$ that makes the angle $x$ with the chord points into the near-side segment, so any re-entry point $D$ lies on the near arc, strictly between $A$ and $B$ along it.',
        },
        {
          label: 'Two readings of one angle',
          formula: '\\angle DAB = x = \\tfrac{1}{2} \\widehat{AB}, \\text{ but } \\angle DAB = \\tfrac{1}{2} \\widehat{DB}',
          explanation: 'The angle between the line and the chord is $x$ by hypothesis, and as an inscribed angle at $A$ it subtends the arc $DB$, so it equals half of $\\widehat{DB}$. But $x$ also equals half of the full arc $\\widehat{AB}$. Hence $\\widehat{DB} = \\widehat{AB}$.',
        },
        {
          label: 'The contradiction',
          formula: '\\widehat{DB} \\subsetneq \\widehat{AB}',
          explanation: 'Since $D$ lies strictly between $A$ and $B$ on the near arc, the arc $DB$ is a proper part of the arc $AB$ — strictly shorter. It cannot equal it. The second crossing point cannot exist.',
        },
      ],
      result: 'The line meets the circle only at A: it is the tangent at A. Equal angles with the chord force tangency.',
    },
    {
      kind: 'figure',
      caption: 'Figure 9 — The converse on trial: through A, the line making the wrong 40° with the chord cuts the circle again at D and is a secant; only the line making the alternate-segment angle of 60° stays outside — the true tangent.',
      svg: geo73Fig9('A circle with centre O, a chord AB from the lower right to the upper left, and a point C on the major arc. Through A, a green tangent line and a red dashed false line: the false line makes 40 degrees with the chord and re-enters the circle at D; the true tangent makes 60 degrees, matching the inscribed angle at C.'),
    },
    {
      kind: 'para',
      text: 'Now turn the perspective inside out. Instead of tangents meeting a circle, take a polygon whose sides are tangents to a circle — a circumscribed polygon, and the circle its incircle. Every side touches at exactly one point, and at every contact point the contact law holds: the radius to the contact is perpendicular to the side. Triangles are the leading case, drawn in Figure 10: label the tangent lengths from the three vertices $x$, $y$ and $z$, so each side is a sum of two of them. The tangent-length bookkeeping is pure bookkeeping — but it is the bookkeeping that runs whole families of exam questions.',
    },
    {
      kind: 'figure',
      caption: 'Figure 10 — A circumscribed triangle with its incircle: from each vertex the two tangent segments are equal (the paired ticks), each side reassembles as a sum of two tangent lengths, and every radius to a contact point meets its side at 90°.',
      svg: geo73Fig10('A triangle PQR circumscribed about a circle with centre I. Each side touches the circle at a marked contact point, and the radii to the contact points are drawn at right angles to the sides. Tangent-length labels x, y and z appear twice each, with matching tick marks on the equal pairs.'),
    },
    {
      kind: 'para',
      text: 'Here is the drill that makes the bookkeeping famous. In any triangle circumscribed about a circle of radius $r$, split the triangle into three pieces by joining the incentre $I$ to the three vertices: each piece has the inradius as its height and one side of the triangle as its base. So the area is $\\tfrac{1}{2} r$ times the perimeter — which is $r$ times the semiperimeter $s$: area $= r \\cdot s$. On the $9$-$12$-$15$ right triangle, whose inradius is $r = (9 + 12 - 15)/2 = 3$: semiperimeter $s = 18$, and $r \\cdot s = 54$, matching $\\tfrac{1}{2} \\cdot 9 \\cdot 12 = 54$ exactly. The same seat carries the tangent lengths $3$, $6$ and $9$ from its three corners — and the sides reassemble as $3 + 6 = 9$, $3 + 9 = 12$, $6 + 9 = 15$. We drill the $8$-$15$-$17$ seat and the equilateral seat in the exercises.',
    },
    {
      kind: 'heading',
      text: '7. The tangent registers',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'What examinations actually ask',
      text: 'Four registers cover the examined surface of this lesson. (1) The engine: given two of radius, distance, tangent length, produce the third — expect the $3$-$4$-$5$ and $5$-$12$-$13$ witnesses or their small multiples. (2) The kite: given an angle at $P$ or at $O$, produce the other by the $180^\\circ$ complement, and the half-angles by bisection. (3) The alternate segment: convert a tangent-chord angle into an inscribed angle or back, often inside a chase with several steps. (4) The circumscribed perimeter: use equal tangent lengths from each vertex to rebuild sides or perimeters, with area $= r \\cdot s$ as the shortcut. Every one of these is a two-line answer once the right register is identified; the entire difficulty is the identification.',
    },
    {
      kind: 'para',
      text: 'A glance ahead, with promises kept honest. The chord of contact — the segment joining the two contact points of the tangents from $P$ — is a chord like any other, and its angles feed both the complement law and the alternate segment theorem; Lesson 7.7 makes it the pivot of the common-tangent census (internal and external common tangents of two circles, and the distance formulas that govern them). The power of a point, previewed in Section 3 through $PA^2 = (d + r)(d - r)$, returns in Lesson 7.5 as the master theorem unifying tangents, secants and chords through one external point. Nothing in this lesson will be discarded; every register here is a working part of the machines to come.',
    },
    {
      kind: 'table',
      caption: 'The circumscribed-perimeter drills: three seats, one engine (area = r·s)',
      head: ['Circumscribed triangle', 'Inradius r', 'Semiperimeter s', 'Area = r·s', 'Independent check'],
      rows: [
        ['Right 9-12-15', '3', '18', '54', '½ · 9 · 12 = 54'],
        ['Right 8-15-17', '3', '20', '60', '½ · 8 · 15 = 60'],
        ['Equilateral, r = 3', '3', '9√3 ≈ 15.5885', '27√3 ≈ 46.7654', '(√3/4) · (6√3)² = 27√3'],
      ],
    },
    {
      kind: 'para',
      text: 'The three drills in the table are the same story at three speeds. The two right-triangle seats hide their inradius inside a Pythagorean triple: for legs $a$ and $b$ with hypotenuse $c$, the corner tangent length at the right angle is exactly $(a + b - c)/2$, which is the inradius; the two remaining tangent lengths are $a - r$ and $b - r$, and the sides reassemble accordingly. The equilateral seat is slower and cleaner: each tangent length is $r / \\tan 30^\\circ = 3\\sqrt{3}$, so the side is $6\\sqrt{3} \\approx 10.3923$, the semiperimeter $9\\sqrt{3} \\approx 15.5885$, and the area $27\\sqrt{3} \\approx 46.7654$ — in exact agreement with the classical $(\\sqrt{3}/4) \\cdot \\text{side}^2$. When two machines built for different purposes return the same number, that is not luck; that is the tangent bookkeeping being consistent with the area ledger.',
    },
    {
      kind: 'list',
      items: [
        'Contact law: tangent ⊥ radius at the point of contact — and the converse certifies tangency.',
        'Two tangents from one external point: PA = PB, with OP bisecting both angle pairs (the kite, by HL).',
        'Tangent-length engine: PA = √(d² − r²), with the 3-4-5 and 5-12-13 witnesses pinned.',
        'Angle between two tangents: ∠APB = 180° − ∠AOB — the quadrilateral census.',
        'Alternate segment theorem: tangent-chord angle = angle in the alternate segment, both half the central angle.',
        'Circumscribed polygons: equal tangent lengths from each vertex, and area = r·s for the circumscribed triangle.',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 8. formula cards — the four engines of the lesson               */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The tangent length engine (PA from d and r)',
      latex: 'PA = \\sqrt{d^2 - r^2}',
      note: 'the contact triangle OAP is right-angled at A — the radius r and the tangent PA are the legs, the distance d = OP is the hypotenuse. Witnesses: r = 3, d = 5 → PA = 4 (the 3-4-5 seat); r = 5, d = 13 → PA = 12 (the 5-12-13 seat). Run backwards it recovers either input: d = √(r² + PA²); and the factored reading PA² = (d + r)(d − r) previews the power of a point of Lesson 7.5.',
    },
    {
      kind: 'formula',
      name: 'Two tangents from one external point',
      latex: 'PA = PB, \\;\\; OP \\text{ bisects } \\angle APB \\text{ and } \\angle AOB',
      note: 'the kite OAPB, decided by HL: equal radii OA = OB as the legs, the shared join OP as the common hypotenuse, and right angles at both contact points by the contact law. One congruence hands out three equalities — equal tangent lengths PA = PB, the bisection of the angle at P, and the bisection of the angle at O — and the reflection in OP swaps A with B while fixing both the circle and P.',
    },
    {
      kind: 'formula',
      name: 'The angle between two tangents',
      latex: '\\angle APB = 180^\\circ - \\angle AOB',
      note: 'the quadrilateral census on the kite OAPB: the two right angles at the contact points eat exactly 180° of the 360° budget, so the angle at the centre and the angle at the external point are supplements. Witnesses: central 90° → 90°, central 120° → 60°, central 100° → 80°; the half-angles arrive free from the two bisections — 45° and 45°, 60° and 30°, 50° and 40°.',
    },
    {
      kind: 'formula',
      name: 'The alternate segment theorem',
      latex: '\\angle(\\text{tangent}, AB) = \\angle ACB = \\tfrac{1}{2}\\, \\angle AOB',
      note: 'the tangent-chord angle at the point of contact equals the inscribed angle in the alternate segment — both are half the central angle standing on the same chord. Witnesses: central 100° → 50° and 50° on the pinned seat; the exercise seats give central 130° → 65°, central 80° → 40° and central 116° → 58°. The converse certifies tangency: a line through A making the alternate-segment angle with the chord AB touches the circle at A only.',
    },

    /* -------------------------------------------------------------- */
    /* 9. terms — the registers of the lesson                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Tangent', def: 'A line that meets a circle at exactly one point. It is the limit of a family of secants through an external point whose two crossings merge into one; equivalently, the perpendicular to the radius at its outer end. From an interior point no tangents can be drawn, from a point of the circle exactly one, and from an external point exactly two — symmetric about the join to the centre.' },
        { term: 'Point of contact', def: 'The single common point of a tangent line and its circle. The radius drawn to it is perpendicular to the tangent — the contact law — and the two tangent segments from any external point end at the two contact points, which sit mirror-image to each other across the line joining the point to the centre.' },
        { term: 'Tangent length', def: 'The length $PA$ of the tangent segment from an external point $P$ to its point of contact $A$, delivered by the engine $PA = \\sqrt{d^2 - r^2}$ with $d = OP$ the distance from the centre. Witnesses: $r = 3$ with $d = 5$ gives $PA = 4$, and $r = 5$ with $d = 13$ gives $PA = 12$. The two tangent lengths from one external point are always equal.' },
        { term: 'Alternate segment', def: 'For a chord $AB$ with the tangent drawn at $A$: the segment of the circle lying on the opposite side of the chord from a chosen tangent-chord angle. The angle in the alternate segment — the inscribed angle $\\angle ACB$ at any point $C$ of its arc — equals that tangent-chord angle: the alternate segment theorem, both being half the central angle on the chord.' },
        { term: 'Tangent-chord angle', def: 'The angle between the tangent at $A$ and the chord $AB$, measured at the point of contact on one chosen side of the chord. It equals the inscribed angle in the alternate segment; on the pinned witness, a chord subtending a central $100^\\circ$ gives a tangent-chord angle of $50^\\circ$. The two tangent-chord angles at $A$ (one per side) are supplementary.' },
        { term: 'Circumscribed polygon', def: 'A polygon whose sides are all tangents to one circle — the incircle. Every side touches at exactly one point, the radius to each contact is perpendicular to its side, and each vertex contributes two equal tangent lengths, so every side is a sum of two tangent-length letters. For the circumscribed triangle, area $= r \\cdot s$.' },
        { term: 'External point', def: 'A point strictly outside the circle, at distance $d > r$ from the centre — the only position from which two tangents can be drawn. The join from the centre to an external point is the hypotenuse of both contact triangles, the axis of symmetry of the kite $OAPB$, and the bisector of both angle pairs.' },
        { term: 'Chord of contact', def: 'The segment joining the two contact points $A$ and $B$ of the tangents from an external point $P$. Its central angle is the supplement of the angle between the tangents, and the tangent $PA$ together with the chord $AB$ displays the alternate segment theorem: the angle between them equals the inscribed angle on the far arc.' },
        { term: 'Contact law', def: 'The tangent at a point of a circle is perpendicular to the radius drawn to that point; conversely, the perpendicular to a radius at its outer end is the tangent there. The proof is a shortest-distance argument: every other point of the tangent line lies strictly outside the circle, and the perpendicular is the shortest route from the centre to a line.' },
        { term: 'Kite OAPB', def: 'The quadrilateral woven by the two radii $OA$, $OB$ and the two tangent segments $PA$, $PB$ from one external point. Right angles at both contact points, equal radii, and the shared hypotenuse $OP$: HL gives $PA = PB$ with $OP$ bisecting both the angle at $P$ and the angle at $O$, and the two remaining angles sum to $180^\\circ$.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. quiz (key [2,0,4,1,3] — PINNED)                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A circle has centre O and radius 3. The external point P sits at distance OP = 5, and the tangent from P touches the circle at A. The tangent length PA is —',
          options: [
            '√34, since the two legs 3 and 5 add under the root',
            '5, the length of the join OP itself',
            '4 — the engine: PA = √(5² − 3²) = √16 = 4',
            '3, because a tangent cannot be longer than the radius',
          ],
          answer: 2,
          explain: 'Run the engine: the contact law puts the right angle at A, so the join OP = 5 is the HYPOTENUSE of the contact triangle, the radius 3 is one leg, and the tangent is the other leg: PA = √(25 − 9) = √16 = 4 — the 3-4-5 triangle with the tangent as its 4-leg. Option (a) is the leg-swap trap: 25 + 9 = 34 belongs under no root in this figure, because the hypotenuse is already given as 5; adding the squares describes a hypotenuse √34 that the seat does not have. Option (b) hands the hypotenuse to a leg — the join OP is the longest of the three segments precisely because P is outside the circle. Option (d) invents a ceiling the engine never states: nothing stops a tangent from exceeding the radius, and on the 5-12-13 seat the tangent 12 dwarfs the radius 5.',
        },
        {
          q: 'At the point of contact A of a tangent to a circle with centre O, the tangent line is —',
          options: [
            'perpendicular to the radius OA — the contact law, a 90° angle at A',
            'parallel to the radius OA, so the two run alongside without meeting',
            'at 45° to the radius OA, leaning away from the circle',
            'perpendicular to the radius only when A is the easternmost point of the circle',
          ],
          answer: 0,
          explain: 'The contact law is the identity card of tangency: the radius drawn to the point of contact meets the tangent at exactly 90°, proved by the shortest-distance argument — every other point of the tangent line lies strictly outside the circle, and among all segments from the centre to a line the perpendicular is the shortest, so the perpendicular foot can only be the contact point itself. Option (a) is right; option (b) fails because a line through A parallel to the radius runs straight through the disc — a diameter direction, a secant, not a touching direction. Option (c) is the near-miss that ruins machines: a 45° lean would place points of the line inside the disc, forcing a second crossing. Option (d) bolts on a condition the law does not carry — the 90° holds at every contact point of every circle, wherever the point sits on the circumference.',
        },
        {
          q: 'Two tangents from an external point P touch a circle with centre O at A and B, and the central angle ∠AOB = 100°. The angle between the tangents is —',
          options: [
            '100°, equal to the central angle by vertical angles',
            '50°, half of the central angle',
            '90°, because the contact angles are right angles',
            '260°, the reflex angle at P',
            '80° — the census: 360° − 90° − 90° − 100° = 80°',
          ],
          answer: 4,
          explain: 'The census on the kite OAPB: the four interior angles sum to 360°, the contact law pins 90° at A and 90° at B, and what remains splits between the centre and P — so ∠APB = 360° − 90° − 90° − 100° = 80°. Option (a) claims the two angles are equal, but the budget left after the two right angles is 180°, and the pair at O and P splits it as supplements, not as copies. Option (b) halves the central angle — that is the inscribed-angle engine of Lesson 7.2, a machine for points ON the circle, not for the external point P. Option (c) counts only the two contact right angles and forgets that the central angle 100° must still be paid out of the budget. Option (d) names the reflex angle at P, the one on the far side of the crossing — a real angle, but not the one the quadrilateral census pins.',
        },
        {
          q: 'A chord AB subtends the central angle ∠AOB = 100°, and the tangent at A is drawn. The tangent-chord angle at A equals —',
          options: [
            '100°, the central angle itself',
            '50° — the angle in the alternate segment, half of the central angle',
            '80°, the supplement of the central angle',
            '40°, the complement of the inscribed half-angle',
          ],
          answer: 1,
          explain: 'The alternate segment theorem: the tangent-chord angle equals the inscribed angle in the segment on the far side of the chord, and both are half the central angle standing on that chord — half of 100° is 50°, drawn twice over in Figure 7 (orange at the tangent, green at C deep in the alternate segment). Option (a) forgets the halving: the central angle is what the chord sees from the centre O, not what the tangent sees at A. Option (b) is right; option (c) picks 80° — that is the angle between TWO tangents, the register of Section 4, imported into the wrong question. Option (d) grabs the 40° of the diameter chase — the angle between the chord and the diameter at A, which the chase then complements to reach 50°; it is a working number on the way, not the answer at the end.',
        },
        {
          q: 'Two tangents from P touch a circle at A and B, meeting at ∠APB = 44°. The central angle between the contact points, ∠AOB, is —',
          options: [
            '44°, since the two angles stand on the same chord of contact',
            '22°, half of 44°',
            '316°, the reflex angle at the centre',
            '136° — the supplement: 180° − 44° = 136°',
          ],
          answer: 3,
          explain: 'Run the census backwards: the kite OAPB carries 90° at A and 90° at B by the contact law, so the angles at O and at P must sum to 180° — hence ∠AOB = 180° − 44° = 136°, with half-angles 68° at the centre and 22° at P thrown in by the bisections. Option (a) treats the pair as copies, but the budget after the two right angles is 180°, split as supplements; equality would need the contact angles to eat nothing. Option (b) halves 44° — that is ∠APO, the half-angle at P, a genuine angle in the figure but not the one asked for. Option (c) subtracts an angle at P from the full turn at O, mixing the 360° census of one vertex with the 180° census of the quadrilateral; the reflex angle at the centre is 360° − 136° = 224°, anyway.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. exercises — 15 questions, L1 through L6                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Tangents and the Alternate Segment Theorem',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'A circle has centre O and radius 4. An external point P sits at distance OP = 5 from the centre, and the tangent from P touches the circle at A. Find the tangent length PA.',
            solution: [
              'Draw the contact triangle first: join $O$ to $A$ and $O$ to $P$. The contact law pins the right angle — the tangent $PA$ is perpendicular to the radius $OA$ — so the triangle $OAP$ is right-angled at $A$ with the join $OP$ as its hypotenuse.',
              'Load the engine: the legs are the radius $r = 4$ and the unknown tangent $PA$; the hypotenuse is $d = OP = 5$. So $PA = \\sqrt{d^2 - r^2}$.',
              'Substitute: $PA = \\sqrt{5^2 - 4^2} = \\sqrt{25 - 16} = \\sqrt{9} = 3$.',
              'The contact triangle is the $3$-$4$-$5$ right triangle with the radius and the tangent as its two legs — the little sibling of the lesson\u2019s founding witness (radius 3, distance 5, tangent 4), the same triple with its legs swapped.',
              'Check the direction of the inequality: $d = 5 > r = 4$, so $P$ really is outside the circle and the engine\u2019s subtraction is legal — the hypotenuse is the longest side of the three.',
              'Hence $PA = 3$, and by the kite theorem the second tangent from $P$ carries the same length.',
            ],
            answer: 'PA = 3 (the 3-4-5 contact triangle, legs swapped).',
          },
          {
            q: 'State the contact law and its converse, one sentence each. Then give the tangent census: how many tangents to a fixed circle pass through (i) an interior point, (ii) a point of the circle itself, (iii) an external point?',
            solution: [
              'The contact law: the tangent to a circle is perpendicular to the radius drawn to the point of contact — the $90^\\circ$ pin of Section 1, proved by the shortest-distance argument.',
              'The converse: the line through a point of the circle perpendicular to the radius there touches the circle at that point and no other — it IS the tangent, which is what makes perpendicularity the identity card of tangency rather than one property among others.',
              '(i) An interior point admits no tangents: every line through it must exit the disc once in each direction, so it cuts the circle twice — a secant, never a tangent.',
              '(ii) A point of the circle admits exactly one tangent: the perpendicular to the radius at that point, certified by the converse just stated.',
              '(iii) An external point admits exactly two tangents, symmetric about the join to the centre — the two contact triangles of the kite $OAPB$, with both tangent lengths equal.',
              'Hence: none; exactly one; exactly two — the census the whole lesson runs on.',
            ],
            answer: 'tangent ⊥ radius at the contact point; the perpendicular at the outer end of a radius is the tangent; (i) none, (ii) exactly one, (iii) exactly two.',
          },
          {
            q: 'A circle has centre O and radius 6. The external point P sits at distance OP = 10, and both tangents from P are drawn, touching at A and B. Find PA and PB.',
            solution: [
              'Both contact triangles share the same three numbers — one radius, one join, right angles at the contacts — so a single engine run settles both tangents.',
              'Set up: the contact law gives the right angles at $A$ and $B$; the hypotenuse of each contact triangle is the join $OP = 10$, and one leg of each is the radius $r = 6$.',
              'Run the engine: $PA = \\sqrt{d^2 - r^2} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8$.',
              'Now the kite theorem of Section 2: HL on the half-kites $OAP$ and $OBP$ (equal radii as legs, the shared $OP$ as hypotenuse) hands out $PB = PA$ with no further arithmetic.',
              'So both tangent segments from $P$ measure 8, and the contact triangle is the $6$-$8$-$10$ right triangle — the $3$-$4$-$5$ family scaled by 2, with the tangent as its 8-leg.',
            ],
            answer: 'PA = PB = 8.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Two tangents from an external point P touch a circle with centre O at A and B. Given that PA = 5 and that the radii to the contact points meet at ∠AOB = 130°, find PB and the angle ∠APB between the tangents.',
            solution: [
              'Equal tangent lengths first, before any arithmetic: the kite $OAPB$ has $OA = OB$ as its equal radii and the shared hypotenuse $OP$, so HL hands out $PB = PA = 5$ with no computation at all — that is the first row of the census table.',
              'Now the angle. The kite is a quadrilateral, so its four interior angles sum to $360^\\circ$ — the census of Section 4.',
              'Two of the four are pinned by the contact law: $90^\\circ$ at $A$ and $90^\\circ$ at $B$, eating exactly $180^\\circ$ of the budget between them.',
              'What remains splits between the angle at the centre and the angle at $P$, so they are supplements: $\\angle APB = 180^\\circ - \\angle AOB = 180^\\circ - 130^\\circ = 50^\\circ$.',
              'Check: $50^\\circ + 130^\\circ = 180^\\circ$ exactly, the supplement the census promises; and the half-angles $25^\\circ$ at $P$ and $65^\\circ$ at $O$ come free from the two bisections.',
              'Hence $PB = 5$ and $\\angle APB = 50^\\circ$.',
            ],
            answer: 'PB = 5 and ∠APB = 50°.',
          },
          {
            q: 'The angle between the two tangents drawn from an external point P is ∠APB = 36°. Find the central angle ∠AOB between the contact points, and all four half-angles that the joining segment OP bisects.',
            solution: [
              'Run the census backwards this time: the kite $OAPB$ carries $90^\\circ$ at each contact point, so the angle at the centre and the angle at $P$ must sum to $180^\\circ$ — supplements, always.',
              'Solve for the centre: $\\angle AOB = 180^\\circ - \\angle APB = 180^\\circ - 36^\\circ = 144^\\circ$.',
              'The bisection at $O$: the joining segment $OP$ splits $\\angle AOB$ into two equal halves, so $\\angle AOP = \\angle POB = 144^\\circ/2 = 72^\\circ$.',
              'The bisection at $P$: the same segment splits the angle between the tangents, so $\\angle APO = \\angle OPB = 36^\\circ/2 = 18^\\circ$.',
              'Check each half-kite against its own triangle census: $72^\\circ + 18^\\circ + 90^\\circ = 180^\\circ$ — the contact triangle closes, as every contact triangle must.',
              'Hence $\\angle AOB = 144^\\circ$, with half-angles $72^\\circ$ at the centre and $18^\\circ$ at $P$.',
            ],
            answer: '∠AOB = 144°; ∠AOP = ∠POB = 72° and ∠APO = ∠OPB = 18°.',
          },
          {
            q: 'A triangle is circumscribed about a circle. The tangent lengths from its three vertices are x = 2, y = 3 and z = 4. Reassemble the three sides from the tangent pieces, and give the perimeter.',
            solution: [
              'Set the bookkeeping up as in Figure 10: label the tangent length from each vertex once — $x$ from the first vertex, $y$ from the second, $z$ from the third — so that each side of the circumscribed triangle is a sum of exactly two of the letters.',
              'The kite equality does the assembling: from each vertex the two tangent segments to the incircle are equal, so the side between the $x$-vertex and the $y$-vertex is $x + y$, and likewise for the other two pairs.',
              'Substitute: the sides are $x + y = 2 + 3 = 5$, $y + z = 3 + 4 = 7$ and $z + x = 4 + 2 = 6$.',
              'Perimeter: add the three sides and watch the letters pair up — each tangent length appears exactly twice, so the perimeter is $2(x + y + z) = 2 \\times 9 = 18$.',
              'Check: $5 + 7 + 6 = 18$ directly, agreeing with the doubled sum — the reassembly is consistent both ways round, which is the whole charm of the tangent-length letters.',
              'Hence the sides are 5, 6 and 7, and the perimeter is 18.',
            ],
            answer: 'sides x + y = 5, y + z = 7, z + x = 6; perimeter 2(x + y + z) = 18.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A chord AB of a circle with centre O subtends the central angle ∠AOB = 80°, and the tangent at A is drawn. Find the tangent-chord angle between the tangent and the chord — twice: once by the alternate segment theorem, once by the diameter chase.',
            solution: [
              'Name the target precisely: the tangent-chord angle at $A$, on the side of the chord away from the centre — the angle whose alternate segment is the segment the chord cuts off on that far side.',
              'Route 1 — the theorem: the tangent-chord angle equals the inscribed angle in the alternate segment, and the inscribed-angle engine of Lesson 7.2 halves the central angle standing on the chord: $\\tfrac{1}{2} \\times 80^\\circ = 40^\\circ$.',
              'Route 2 — the diameter chase, with the scaffolding left in: join $A$ through $O$ to the opposite point $T$ of the circle. Thales pins $\\angle ABT = 90^\\circ$ (an angle in a semicircle), and the inscribed half gives $\\angle ATB = 40^\\circ$.',
              'Chase the triangle $ABT$: its angles sum to $180^\\circ$, so $\\angle BAT = 180^\\circ - 90^\\circ - 40^\\circ = 50^\\circ$ — the angle between the chord and the diameter at $A$.',
              'Subtract at the tangent: the tangent at $A$ is perpendicular to the diameter $AT$ by the contact law, so the tangent-chord angle is the complement $90^\\circ - 50^\\circ = 40^\\circ$.',
              'Both routes land on $40^\\circ$ — as they must, since they are the same route wearing different shoes: the theorem is the chase with the scaffolding struck away.',
            ],
            answer: 'the tangent-chord angle is 40°.',
          },
          {
            q: 'Two tangents from an external point P touch a circle of radius 6 at A and B, with ∠AOB = 120°. Find the distance OP and the tangent length PA — exactly, and to four decimals where irrational. The seat is drawn in the solution figure.',
            solution: [
              'Split the kite along its axis first: $OP$ bisects both angle pairs, so the half-kite $OAP$ carries $\\angle AOP = 60^\\circ$ at the centre, $\\angle APO = 30^\\circ$ at $P$, and the contact right angle at $A$ — a $30$-$60$-$90$ triangle with the radius 6 as the leg at the $60^\\circ$ end.',
              'Solve the half-kite for the hypotenuse: with the angle at $O$ equal to $60^\\circ$, the radius is the adjacent leg, so $\\cos 60^\\circ = r/OP$ and $OP = 6/\\cos 60^\\circ = 6/0.5 = 12$ — exactly $2r$, the doubled radius that the $120^\\circ$ seat always produces.',
              'Now the tangent leg: $PA = \\sqrt{d^2 - r^2} = \\sqrt{12^2 - 6^2} = \\sqrt{144 - 36} = \\sqrt{108} = 6\\sqrt{3}$, the $\\sqrt{3}$-leg of the $30$-$60$-$90$ half-kite.',
              'Decimals and checks: $6\\sqrt{3} \\approx 10.3923$; the angle census reads $30^\\circ + 60^\\circ + 90^\\circ = 180^\\circ$; and Pythagoras reads $6^2 + (6\\sqrt{3})^2 = 36 + 108 = 144 = 12^2$. All three machines agree.',
              'The figure draws the seat at scale 15 — legs 90 px and $90\\sqrt{3}$ px with hypotenuse 180 px — with the $120^\\circ$ arc at $O$, the $60^\\circ$ arc at $P$ and both right angles marked, exactly as computed here.',
              'Hence $OP = 12 = 2r$ and $PA = 6\\sqrt{3} \\approx 10.3923$; and the complement law adds the angle between the tangents for free: $180^\\circ - 120^\\circ = 60^\\circ$, visible at $P$ in the figure.',
            ],
            answer: 'OP = 12 (= 2r); PA = 6√3 ≈ 10.3923 to four decimals.',
            figures: [
              {
                caption: 'Exercise 8, solved on the figure: the 120° kite at radius 6 — the half-kite is a 30-60-90 triangle, OP = 12 = 2r along the bisector, and PA = 6√3 ≈ 10.3923, with the right angles at both contact points.',
                svg: geo73Sol2('The 120° kite solved on the figure: a circle with centre O and radius 6, an external point P with OP = 12, and the two tangents PA and PB of length 6√3 touching at A above and B below. The half-kite OAP is a 30-60-90 triangle with right angles at A and B, the 120° angle at O and the 60° angle at P marked.'),
              },
            ],
          },
          {
            q: 'The tangent at A to a circle makes an angle of 58° with the chord AB. Find (i) the angle the chord subtends at any point C of the alternate segment, (ii) the central angle ∠AOB, and (iii) the angle it subtends at any point of the arc on the same side of the chord as the tangent.',
            solution: [
              '(i) The alternate segment theorem is an exchange, not a computation: tangent-chord angle in, inscribed angle out. The chord $AB$ subtends $58^\\circ$ at every point $C$ of the alternate arc, with no arithmetic between the given and the answer.',
              '(ii) Double it for the centre: the inscribed angle is half the central angle on the same chord, so $\\angle AOB = 2 \\times 58^\\circ = 116^\\circ$.',
              '(iii) A point on the other arc stands on the major arc $AB$, of measure $360^\\circ - 116^\\circ = 244^\\circ$, so its inscribed angle is $\\tfrac{1}{2} \\times 244^\\circ = 122^\\circ$.',
              'Check the pairing: $58^\\circ + 122^\\circ = 180^\\circ$, and the two tangent-chord angles at $A$ (one on each side of the chord) are exactly this supplementary pair — each equals the inscribed angle on the arc opposite it, the flip symmetry of Section 5.',
              'Check the chase: with $T$ opposite $A$, Thales gives $\\angle ABT = 90^\\circ$ and the inscribed half gives $\\angle ATB = 58^\\circ$, so $\\angle BAT = 32^\\circ$ and the tangent-chord angle is $90^\\circ - 32^\\circ = 58^\\circ$ — the diameter chase returns the given number and closes the loop.',
              'Hence (i) $58^\\circ$, (ii) $116^\\circ$, (iii) $122^\\circ$.',
            ],
            answer: '(i) 58°; (ii) 116°; (iii) 122°.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'A right triangle with legs 9 and 12 is circumscribed about its incircle. Find the inradius r, the three tangent lengths from the vertices, the semiperimeter s, and verify the area both ways.',
            solution: [
              'The hypotenuse first, since every tangent length leans on it: $c = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15$ — the $9$-$12$-$15$ seat, the $3$-$4$-$5$ family scaled by 3.',
              'The corner tangent length at the right angle is the inradius: the two legs are tangents from the right-angle vertex and meet at $90^\\circ$, so the tangent piece along each leg equals $r$ — the little square in the corner — and chasing the letters around the triangle gives $r = (a + b - c)/2 = (9 + 12 - 15)/2 = 3$.',
              'The other two tangent lengths: from the vertex at the far end of leg 9 the piece is $9 - r = 6$, and from the vertex at the far end of leg 12 it is $12 - r = 9$. The three letters are 3, 6 and 9.',
              'Reassemble the sides: $3 + 6 = 9$, $3 + 9 = 12$ and $6 + 9 = 15$ — all three sides return exactly, the bookkeeping closing on itself.',
              'Semiperimeter and area: $s = (9 + 12 + 15)/2 = 18$, and the tangent-triangle decomposition gives area $= r \\cdot s = 3 \\times 18 = 54$.',
              'Independent check: $\\tfrac{1}{2} \\times 9 \\times 12 = 54$ — the two machines agree exactly; and the figure draws the seat at scale 26 with the contact feet marked where the pieces 3, 6 and 9 sit.',
            ],
            answer: 'r = 3; tangent lengths 3, 6 and 9; s = 18; area = 54 both ways.',
            figures: [
              {
                caption: 'Exercise 10, solved on the figure: the 9-12-15 circumscribed seat at scale 26 — inradius 3, tangent pieces 3, 6 and 9 reassembling the sides 9, 12 and 15, with the contact feet marked and area = r·s = 3 × 18 = 54.',
                svg: geo73Sol1('The 9-12-15 circumscribed seat solved on the figure: a right triangle with legs 9 and 12 and hypotenuse 15 drawn at scale 26 around its incircle of radius 3. The contact points split the sides into tangent pieces 3, 6 and 9, the radii to the contacts are perpendicular to the sides, and the area works out to 54 both ways.'),
              },
            ],
          },
          {
            q: 'Run the same drill on the 8-15-17 right triangle with its incircle: find the inradius, the three tangent lengths, the semiperimeter, and check the area both ways.',
            solution: [
              'Hypotenuse: $c = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17$ — given in the name of the seat, but worth re-deriving once: it certifies a genuine Pythagorean triple, not a rounding.',
              'Inradius: $r = (8 + 15 - 17)/2 = 6/2 = 3$ — the same inradius as the $9$-$12$-$15$ seat, a coincidence of the two triples, not a law.',
              'Tangent lengths: from the right-angle vertex the piece is $r = 3$; along the legs the remaining pieces are $8 - 3 = 5$ and $15 - 3 = 12$. The three letters are 3, 5 and 12.',
              'Reassemble: $3 + 5 = 8$, $3 + 12 = 15$ and $5 + 12 = 17$ — all three sides return; and the semiperimeter is $s = (8 + 15 + 17)/2 = 20$.',
              'Area: $r \\cdot s = 3 \\times 20 = 60$, against the leg product $\\tfrac{1}{2} \\times 8 \\times 15 = 60$ — agreement, as the tangent-triangle decomposition promises.',
              'The figure draws the seat at scale 20: hypotenuse 340 px, inradius 60 px, and the contact foot on the hypotenuse splitting it into 100 px and 240 px — the pieces 5 and 12 scaled up, exactly as computed here.',
            ],
            answer: 'r = 3; tangent lengths 3, 5 and 12; s = 20; area = 60 both ways.',
            figures: [
              {
                caption: 'Exercise 11, solved on the figure: the 8-15-17 circumscribed seat at scale 20 — inradius 3, tangent pieces 3, 5 and 12 reassembling the sides 8, 15 and 17, and area = r·s = 3 × 20 = 60.',
                svg: geo73Sol4('The 8-15-17 circumscribed seat solved on the figure: a right triangle with legs 8 and 15 and hypotenuse 17 drawn at scale 20 around its incircle of radius 3. The contact points split the sides into tangent pieces 3, 5 and 12, the radii meet the sides at right angles, and the area works out to 60 both ways.'),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'A chord AB of a circle with centre O subtends ∠AOB = 130°, and the tangent at A is drawn. Find (i) the tangent-chord angle at A on the far side of the chord from the centre, (ii) the inscribed angle at a point C of the alternate arc, (iii) the tangent-chord angle on the other side of the chord, and (iv) the sum of the two tangent-chord angles.',
            solution: [
              '(i) Halve the central angle, as the inscribed-angle engine does: any point of the alternate arc sees the chord under $\\tfrac{1}{2} \\times 130^\\circ = 65^\\circ$, and the alternate segment theorem exchanges that inscribed angle for the tangent-chord angle at $A$: $65^\\circ$.',
              '(ii) That IS the inscribed angle: $\\angle ACB = 65^\\circ$ for every $C$ on the alternate arc — the engine of Lesson 7.2, unchanged by the tangent\u2019s presence; the theorem only adds a second angle with the same value.',
              '(iii) The other side: at $A$ the chord and the tangent are two straight lines crossing, so the four angles around $A$ pair into supplements — the other tangent-chord angle is $180^\\circ - 65^\\circ = 115^\\circ$.',
              '(iv) Sum: $65^\\circ + 115^\\circ = 180^\\circ$ — and each of the pair equals the inscribed angle in the segment opposite it, the $65$-$115$ pair mirroring the two segments the chord cuts the disc into.',
              'Diameter-chase check: with $T$ opposite $A$, Thales gives $\\angle ABT = 90^\\circ$ and the inscribed half gives $\\angle ATB = 65^\\circ$, so $\\angle BAT = 25^\\circ$ and the tangent-chord angle is $90^\\circ - 25^\\circ = 65^\\circ$ — the chase agrees with the theorem, as it must.',
              'The figure draws the chase: central $130^\\circ$ at $O$ in red, the inscribed $65^\\circ$ at $C$ in green, the tangent-chord $65^\\circ$ at $A$ in orange — two colours carrying the same number is the theorem made visible.',
            ],
            answer: '(i) 65°; (ii) 65°; (iii) 115°; (iv) 65° + 115° = 180°.',
            figures: [
              {
                caption: 'Exercise 12, solved on the figure: the alternate-segment chase at central 130° — the inscribed angle at C and the tangent-chord angle at A are both 65°, and the shaded region is the alternate segment.',
                svg: geo73Sol3('The alternate-segment chase at central 130° solved on the figure: a circle with centre O, a chord AB subtending 130° at the centre, a point C on the alternate arc, and the tangent at A. The inscribed angle at C and the tangent-chord angle at A are both marked 65°, and the alternate segment is shaded.'),
              },
            ],
          },
          {
            q: 'An equilateral triangle is circumscribed about a circle of radius 3. Find the tangent length from each vertex, the side, the semiperimeter and the area — and check the area against the classical formula (√3/4)·side².',
            solution: [
              'Symmetry first: in the equilateral seat the three vertices are interchangeable, so ONE tangent length decides all three, and each join from the incentre to a vertex bisects the $60^\\circ$ angle there into two $30^\\circ$ halves.',
              'Run the half-kite: join the incentre $I$ to a vertex and to the contact point on the near side. The contact radius is perpendicular to the side, and the angle at the vertex is $30^\\circ$, so the tangent length is the leg next to that angle with the inradius opposite it: $r/\\tan 30^\\circ = 3\\sqrt{3} \\approx 5.1962$.',
              'The side: two equal tangent lengths end to end, $2 \\times 3\\sqrt{3} = 6\\sqrt{3} \\approx 10.3923$.',
              'Semiperimeter: half of three equal sides, $\\tfrac{3}{2} \\times 6\\sqrt{3} = 9\\sqrt{3} \\approx 15.5885$.',
              'Area by the tangent-triangle decomposition: $r \\cdot s = 3 \\times 9\\sqrt{3} = 27\\sqrt{3} \\approx 46.7654$.',
              'Classical check: $(\\sqrt{3}/4) \\times (6\\sqrt{3})^2 = (\\sqrt{3}/4) \\times 108 = 27\\sqrt{3}$ — the two machines, built for different purposes, return the same number; the tangent bookkeeping is consistent with the area ledger.',
            ],
            answer: 'tangent length 3√3 ≈ 5.1962; side 6√3 ≈ 10.3923; s = 9√3 ≈ 15.5885; area 27√3 ≈ 46.7654.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Two tangents from an external point P touch a circle at A and B, meeting at ∠APB = 44°. Find (i) the central angle ∠AOB, (ii) the base angles of the isosceles triangle PAB, and (iii) the angle the chord of contact AB subtends at a point C of the major arc. Then name the theorem that parts (ii) and (iii) verify together.',
            solution: [
              '(i) Census: the kite $OAPB$ spends $90^\\circ + 90^\\circ$ at the contact points, so the angles at $O$ and $P$ are supplements — $\\angle AOB = 180^\\circ - 44^\\circ = 136^\\circ$.',
              '(ii) Triangle $PAB$ is isosceles, because $PA = PB$ is the kite equality; its apex angle at $P$ is the given $44^\\circ$, so the base angles agree: $\\angle PAB = \\angle ABP = (180^\\circ - 44^\\circ)/2 = 68^\\circ$.',
              '(iii) The chord of contact $AB$ subtends half its central angle at any point of the major arc: $\\angle ACB = \\tfrac{1}{2} \\times 136^\\circ = 68^\\circ$.',
              'Parts (ii) and (iii) agree at $68^\\circ$, and that agreement IS the alternate segment theorem: the angle $\\angle PAB$ between the tangent $PA$ and the chord $AB$ equals the angle in the alternate segment — here the inscribed angle at $C$ on the arc opposite the tangent.',
              'It was guaranteed in advance because the theorem is a theorem: the tangent at $A$ and the chord $AB$ are the same objects in both readings, so the two computations could not have disagreed. The complement law, the kite equality and the alternate segment theorem are three windows onto one figure.',
              'Hence $\\angle AOB = 136^\\circ$, base angles $68^\\circ$, and $\\angle ACB = 68^\\circ$ — the alternate segment theorem, witnessed on the chord of contact.',
            ],
            answer: '∠AOB = 136°; base angles 68°; ∠ACB = 68° — the alternate segment theorem on the chord of contact.',
          },
          {
            q: 'Run the full census on the classic seat: a circle of radius 3 with an external point P at distance OP = 5. Find (i) the tangent length, (ii) both whole angles ∠APB and ∠AOB to seven decimals, (iii) their sum, and (iv) the factored power-of-a-point preview (d + r)(d − r).',
            solution: [
              '(i) The engine: $PA = \\sqrt{d^2 - r^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4$, and $PB = 4$ with it by the kite equality — the $3$-$4$-$5$ contact triangle, the founding witness of the lesson.',
              '(ii) The half-angle at $P$: in the contact triangle, $\\sin \\angle APO = r/d = 3/5$, which the engine evaluates to $36.8698976^\\circ$; doubling gives $\\angle APB = 73.7397953^\\circ$.',
              'The half-angle at $O$ is its complement inside the contact triangle: $53.1301024^\\circ$, doubled to $\\angle AOB = 106.2602048^\\circ$.',
              '(iii) Sum: $73.7397953^\\circ + 106.2602048^\\circ = 180^\\circ$ exactly — the census holding to the last decimal, with no rounding luck involved, because the complement is exact for every seat.',
              '(iv) Factor the engine: $PA^2 = d^2 - r^2 = (d + r)(d - r) = 8 \\times 2 = 16 = 4^2$ — the far cut times the near cut of the diameter through $P$, the first smile of the power of a point that Lesson 7.5 collects in full.',
              'Every register of the lesson on one seat: engine, kite, census and the preview — four machines, four agreeing answers, and the seat small enough to check by hand.',
            ],
            answer: 'PA = 4; ∠APB ≈ 73.7397953°; ∠AOB ≈ 106.2602048°; sum exactly 180°; (d + r)(d − r) = 8 × 2 = 16 = PA².',
          },
        ] },
      ],
    },

    /* @@BLOCKS@@ */

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
