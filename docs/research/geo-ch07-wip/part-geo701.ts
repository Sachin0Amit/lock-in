import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — sky family,         */
/* hue-shifted to the circle-theorem chapter)                          */
/* ------------------------------------------------------------------ */
const c71 = {
  ink: '#0c4a6e', // primary text — deep sky ink
  mid: '#0369a1', // mid sky — circles, axes
  teal: '#0e7490', // captions, arcs, secondary structure
  amber: '#d97706', // hypotenuses, motion arrows, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // centres / midpoints / right angles
  green: '#16a34a', // verdicts, bisectors, structure strokes
  panel: '#e0f2fe', // sky tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#bae6fd', // light separators (bar fills)
  faint: '#7dd3fc', // faint dots, grids
  white: '#ffffff',
  paper: '#f0f9ff',
}
const f71 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo71 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo71Txt = (
  x: number, y: number, s: string,
  size = 13, color = c71.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f71}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo71Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c71.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo71Dot = (x: number, y: number, color = c71.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo71Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo71RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c71.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo71Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo71Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo71Circ = (cx: number, cy: number, r: number, color = c71.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** filled sector: math angles m0..m1 in degrees, anticlockwise positive */
const geo71Sector = (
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
const geo71Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 4.5, gap = 5.5): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const vx = -uy, vy = ux
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo71Line(x + ux * o - vx * half, y + uy * o - vy * half, x + ux * o + vx * half, y + uy * o + vy * half, color, 2.2)
  }
  return s
}

const geo71Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g71num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the circle charter: the vocabulary census          */
/* ------------------------------------------------------------------ */
const geo71Anatomy = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 240, r = 150
  const pt = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const A: [number, number] = [cx - r, cy], B: [number, number] = [cx + r, cy]
  const T = pt(135)
  const E = pt(20), F = pt(80)
  const C = pt(-50), D = pt(-130)
  parts.push(geo71Txt(320, 24, 'THE CIRCLE CHARTER: EVERY WORD ON ONE FIGURE', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(cx, cy, r, c71.mid, 3))
  // major arc CD (dashed, over the top) and minor arc CD (thick teal, under the bottom)
  parts.push(geo71Arc(cx, cy, r, (50 * Math.PI) / 180, (-230 * Math.PI) / 180, c71.faint, 2, '5 5'))
  parts.push(geo71Arc(cx, cy, r, (50 * Math.PI) / 180, (130 * Math.PI) / 180, c71.teal, 4))
  // the segment: chord CD + minor arc, shaded
  parts.push(`<path d="M ${C[0].toFixed(1)} ${C[1].toFixed(1)} A ${r} ${r} 0 0 0 ${D[0].toFixed(1)} ${D[1].toFixed(1)} Z" fill="${c71.panel}" fill-opacity="0.85"/>`)
  // the sector OEF, shaded
  parts.push(geo71Sector(cx, cy, r, 20, 80, c71.panel2, 0.9))
  // diameter AB, radius OT, chord CD
  parts.push(geo71Line(A[0], A[1], B[0], B[1], c71.ink, 2.8))
  parts.push(geo71Line(cx, cy, T[0], T[1], c71.amber, 2.6))
  parts.push(geo71Line(D[0], D[1], C[0], C[1], c71.ink, 2.8))
  // sector radii + central-angle mark
  parts.push(geo71Line(cx, cy, E[0], E[1], c71.ink, 2.2))
  parts.push(geo71Line(cx, cy, F[0], F[1], c71.ink, 2.2))
  parts.push(geo71Arc(cx, cy, 30, (20 * Math.PI) / 180, (80 * Math.PI) / 180, c71.red, 2))
  // dots
  parts.push(geo71Dot(cx, cy, c71.red, 4.5))
  parts.push(geo71Dot(A[0], A[1], c71.ink, 4))
  parts.push(geo71Dot(B[0], B[1], c71.ink, 4))
  parts.push(geo71Dot(T[0], T[1], c71.amber, 4))
  parts.push(geo71Dot(E[0], E[1], c71.ink, 4))
  parts.push(geo71Dot(F[0], F[1], c71.ink, 4))
  parts.push(geo71Dot(C[0], C[1], c71.ink, 4))
  parts.push(geo71Dot(D[0], D[1], c71.ink, 4))
  // labels (nudged into clear pockets)
  parts.push(geo71Txt(162, 266, 'A', 12.5, c71.ink))
  parts.push(geo71Txt(478, 266, 'B', 12.5, c71.ink))
  parts.push(geo71Txt(203, 124, 'T', 12.5, c71.amber))
  parts.push(geo71Txt(473, 192, 'E', 12.5, c71.ink, 'start'))
  parts.push(geo71Txt(338, 78, 'F', 12.5, c71.ink))
  parts.push(geo71Txt(428, 368, 'C', 12.5, c71.ink))
  parts.push(geo71Txt(212, 368, 'D', 12.5, c71.ink))
  parts.push(geo71Txt(306, 258, 'O', 12.5, c71.red, 'end'))
  parts.push(geo71Txt(238, 212, 'radius r = OT', 11.5, c71.amber))
  parts.push(geo71Txt(400, 262, 'diameter AB = 2r', 11.5, c71.ink))
  parts.push(geo71Txt(320, 344, 'chord CD', 11.5, c71.ink))
  parts.push(geo71Txt(320, 372, 'segment', 11, c71.teal))
  parts.push(geo71Txt(320, 408, 'minor arc CD', 11.5, c71.teal))
  parts.push(geo71Txt(280, 76, 'major arc CD', 11.5, c71.teal))
  parts.push(geo71Txt(381, 167, 'sector', 11.5, c71.orange))
  parts.push(geo71Txt(348, 206, 'θ', 12, c71.red))
  parts.push(geo71Txt(320, 446, 'the circle: the limit of the ch.6 polygon ladder; every chord a rung', 12, c71.teal))
  return geo71Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the 3-4-5 witness (r = 5, chord 8, OM = 3)         */
/* ------------------------------------------------------------------ */
const geo71Witness = (aria: string): string => {
  const parts: string[] = []
  const u = 33, ox = 320, oy = 210
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  // grid + axes
  for (let x = -6; x <= 6; x++) parts.push(geo71Line(px(x), py(-5), px(x), py(5), c71.faint, 1.2))
  for (let y = -5; y <= 5; y++) parts.push(geo71Line(px(-6), py(y), px(6), py(y), c71.faint, 1.2))
  parts.push(geo71Line(px(-6), py(0), px(6), py(0), c71.mid, 2))
  parts.push(geo71Line(px(0), py(5), px(0), py(-5), c71.mid, 2))
  for (let x = -6; x <= 6; x += 2) if (x !== 0) parts.push(geo71Txt(px(x), oy + 14, g71num(x), 11, c71.teal))
  for (let y = -4; y <= 4; y += 2) if (y !== 0) parts.push(geo71Txt(ox - 8, py(y) + 4, g71num(y), 11, c71.teal, 'end'))
  parts.push(geo71Txt(320, 22, 'THE 3–4–5 WITNESS: r = 5, CHORD AB = 8, OM = 3, OM ⊥ AB', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(px(0), py(0), 5 * u, c71.mid, 3))
  // shaded right triangle OMB
  parts.push(geo71Poly([[px(0), py(0)], [px(0), py(-3)], [px(4), py(-3)]], c71.panel, 0.65, c71.sep, 1.4))
  parts.push(geo71Line(px(-4), py(-3), px(4), py(-3), c71.ink, 3))
  parts.push(geo71Line(px(0), py(0), px(0), py(-3), c71.red, 2.6))
  parts.push(geo71RA(px(0), py(-3), 0, -1, 1, 0, 13, c71.red))
  parts.push(geo71Dot(px(0), py(0), c71.red, 4.5))
  parts.push(geo71Dot(px(-4), py(-3), c71.ink, 4.5))
  parts.push(geo71Dot(px(4), py(-3), c71.ink, 4.5))
  parts.push(geo71Dot(px(0), py(-3), c71.red, 4))
  parts.push(geo71Txt(307, 202, 'O', 12.5, c71.red, 'end'))
  parts.push(geo71Txt(172, 328, 'A (−4, −3)', 12, c71.ink))
  parts.push(geo71Txt(468, 328, 'B (4, −3)', 12, c71.ink))
  parts.push(geo71Txt(320, 330, 'M (0, −3)', 12, c71.red))
  parts.push(geo71Txt(302, 264, 'OM = 3', 11.5, c71.red, 'end'))
  parts.push(geo71Txt(392, 322, 'MB = 4', 11.5, c71.teal))
  parts.push(geo71Txt(400, 252, 'OB = r = 5', 11.5, c71.amber))
  parts.push(geo71Txt(248, 294, 'AB = 8', 11.5, c71.ink))
  parts.push(geo71Txt(320, 414, 'the 3–4–5 right triangle OMB: legs 3 and 4, hypotenuse 5', 12, c71.teal))
  return geo71Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the HL proof: two congruent right triangles        */
/* ------------------------------------------------------------------ */
const geo71HL = (aria: string): string => {
  const parts: string[] = []
  const O: [number, number] = [320, 190], A: [number, number] = [200, 280], B: [number, number] = [440, 280]
  const M: [number, number] = [320, 280]
  parts.push(geo71Txt(320, 22, 'THE HL PROOF: TWO RIGHT TRIANGLES, ONE SHARED SIDE', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(O[0], O[1], 150, c71.mid, 3))
  parts.push(geo71Poly([O, M, A], c71.panel, 0.6, c71.sep, 1.4))
  parts.push(geo71Poly([O, M, B], c71.panel2, 0.6, c71.sep, 1.4))
  parts.push(geo71Line(A[0], A[1], B[0], B[1], c71.ink, 2.8))
  parts.push(geo71Line(O[0], O[1], M[0], M[1], c71.red, 2.6))
  parts.push(geo71RA(M[0], M[1], 0, -1, -1, 0, 11, c71.red))
  parts.push(geo71RA(M[0], M[1], 0, -1, 1, 0, 11, c71.red))
  parts.push(geo71Tick(254, 239.5, 143.13, c71.green, 1))
  parts.push(geo71Tick(386, 239.5, 36.87, c71.green, 1))
  parts.push(geo71Tick(320, 235, 90, c71.green, 2))
  parts.push(geo71Tick(260, 280, 0, c71.orange, 2))
  parts.push(geo71Tick(380, 280, 0, c71.orange, 2))
  parts.push(geo71Dot(O[0], O[1], c71.red, 4.5))
  parts.push(geo71Dot(A[0], A[1], c71.ink, 4.5))
  parts.push(geo71Dot(B[0], B[1], c71.ink, 4.5))
  parts.push(geo71Dot(M[0], M[1], c71.red, 4))
  parts.push(geo71Txt(306, 182, 'O', 12.5, c71.red, 'end'))
  parts.push(geo71Txt(188, 300, 'A', 12.5, c71.ink))
  parts.push(geo71Txt(452, 300, 'B', 12.5, c71.ink))
  parts.push(geo71Txt(320, 302, 'M', 12.5, c71.red))
  parts.push(geo71Txt(251, 224, 'r', 12, c71.green))
  parts.push(geo71Txt(389, 224, 'r', 12, c71.green))
  parts.push(geo71Txt(320, 414, 'OA = OB (radii) and OM shared: HL congruence forces AM = MB', 12, c71.teal))
  return geo71Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — two perpendicular bisectors meet at the centre     */
/* ------------------------------------------------------------------ */
const geo71Bisectors = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 230, r = 155
  const A: [number, number] = [184.4, 305], B: [number, number] = [455.6, 305]
  const M1: [number, number] = [320, 305]
  const p = (a: number): [number, number] => [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  const C = p((200 * Math.PI) / 180), D = p((260 * Math.PI) / 180)
  const M2: [number, number] = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2]
  const bisDir: [number, number] = [0.6427, 0.7656]
  const chordAng = -40
  parts.push(geo71Txt(320, 22, 'TWO PERPENDICULAR BISECTORS, ONE MEETING POINT: THE CENTRE', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(cx, cy, r, c71.mid, 3))
  parts.push(geo71Line(320, 88, 320, 382, c71.green, 2.2, '6 5'))
  parts.push(geo71Line(M2[0] - 60 * bisDir[0], M2[1] - 60 * bisDir[1], M2[0] + 160 * bisDir[0], M2[1] + 160 * bisDir[1], c71.green, 2.2, '6 5'))
  parts.push(geo71Line(A[0], A[1], B[0], B[1], c71.ink, 2.8))
  parts.push(geo71Line(C[0], C[1], D[0], D[1], c71.ink, 2.8))
  parts.push(geo71RA(M1[0], M1[1], 0, -1, 1, 0, 11, c71.red))
  parts.push(geo71RA(M2[0], M2[1], 0.7656, -0.6427, bisDir[0], bisDir[1], 11, c71.red))
  parts.push(geo71Tick(252, 305, 0, c71.orange, 2))
  parts.push(geo71Tick(388, 305, 0, c71.orange, 2))
  parts.push(geo71Tick(M2[0] + 55 * 0.7656, M2[1] - 55 * 0.6427, chordAng, c71.orange, 2))
  parts.push(geo71Tick(M2[0] - 55 * 0.7656, M2[1] + 55 * 0.6427, chordAng, c71.orange, 2))
  parts.push(geo71Dot(cx, cy, c71.red, 4.5))
  parts.push(geo71Dot(A[0], A[1], c71.ink, 4))
  parts.push(geo71Dot(B[0], B[1], c71.ink, 4))
  parts.push(geo71Dot(C[0], C[1], c71.ink, 4))
  parts.push(geo71Dot(D[0], D[1], c71.ink, 4))
  parts.push(geo71Dot(M1[0], M1[1], c71.red, 3.5))
  parts.push(geo71Dot(M2[0], M2[1], c71.red, 3.5))
  parts.push(geo71Txt(172, 322, 'A', 12.5, c71.ink))
  parts.push(geo71Txt(468, 322, 'B', 12.5, c71.ink))
  parts.push(geo71Txt(162, 168, 'C', 12.5, c71.ink))
  parts.push(geo71Txt(300, 90, 'D', 12.5, c71.ink))
  parts.push(geo71Txt(335, 320, 'M₁', 12, c71.red))
  parts.push(geo71Txt(218, 150, 'M₂', 12, c71.red))
  parts.push(geo71Txt(306, 222, 'O', 12.5, c71.red, 'end'))
  parts.push(geo71Txt(170, 60, 'both perpendicular bisectors pass through O', 11.5, c71.green))
  parts.push(geo71Txt(320, 440, 'each bisector passes through O: the centre is their common point (Lesson 7.8)', 12, c71.teal))
  return geo71Svg(640, 460, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — equal chords, equal distances (the r = 5 engine)   */
/* ------------------------------------------------------------------ */
const geo71Equidist = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 230, u = 38, r = 5 * u
  const P: [number, number] = [cx - 3 * u, cy + 4 * u], Q: [number, number] = [cx + 3 * u, cy + 4 * u]
  const R: [number, number] = [cx - 4 * u, cy - 3 * u], S: [number, number] = [cx + 4 * u, cy - 3 * u]
  const Mlow: [number, number] = [cx, cy + 4 * u], Mup: [number, number] = [cx, cy - 3 * u]
  parts.push(geo71Txt(320, 22, 'EQUAL CHORDS, EQUAL DISTANCES — THE r = 5 ENGINE', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(cx, cy, r, c71.mid, 3))
  parts.push(geo71Poly([[cx, cy], Mlow, P], c71.panel, 0.65, c71.sep, 1.4))
  parts.push(geo71Poly([[cx, cy], Mup, R], c71.panel2, 0.65, c71.sep, 1.4))
  parts.push(geo71Line(P[0], P[1], Q[0], Q[1], c71.ink, 2.8))
  parts.push(geo71Line(R[0], R[1], S[0], S[1], c71.ink, 2.8))
  parts.push(geo71Line(cx, cy, Mlow[0], Mlow[1], c71.red, 2.6))
  parts.push(geo71Line(cx, cy, Mup[0], Mup[1], c71.red, 2.6))
  parts.push(geo71Line(cx, cy, P[0], P[1], c71.amber, 2.2))
  parts.push(geo71Line(cx, cy, R[0], R[1], c71.amber, 2.2))
  parts.push(geo71RA(Mlow[0], Mlow[1], 0, -1, -1, 0, 12, c71.red))
  parts.push(geo71RA(Mup[0], Mup[1], 0, 1, -1, 0, 12, c71.red))
  parts.push(geo71Dot(cx, cy, c71.red, 4.5))
  parts.push(geo71Dot(P[0], P[1], c71.ink, 4))
  parts.push(geo71Dot(Q[0], Q[1], c71.ink, 4))
  parts.push(geo71Dot(R[0], R[1], c71.ink, 4))
  parts.push(geo71Dot(S[0], S[1], c71.ink, 4))
  parts.push(geo71Dot(Mlow[0], Mlow[1], c71.red, 3.5))
  parts.push(geo71Dot(Mup[0], Mup[1], c71.red, 3.5))
  parts.push(geo71Txt(194, 396, 'P', 12.5, c71.ink))
  parts.push(geo71Txt(446, 396, 'Q', 12.5, c71.ink))
  parts.push(geo71Txt(156, 104, 'R', 12.5, c71.ink))
  parts.push(geo71Txt(484, 104, 'S', 12.5, c71.ink))
  parts.push(geo71Txt(306, 226, 'O', 12.5, c71.red, 'end'))
  parts.push(geo71Txt(340, 400, 'M', 12.5, c71.red))
  parts.push(geo71Txt(340, 98, 'M', 12.5, c71.red))
  parts.push(geo71Txt(302, 330, 'd = 4', 11.5, c71.red, 'end'))
  parts.push(geo71Txt(302, 166, 'd = 3', 11.5, c71.red, 'end'))
  parts.push(geo71Txt(252, 298, 'r = 5', 11.5, c71.amber))
  parts.push(geo71Txt(236, 184, 'r = 5', 11.5, c71.amber))
  parts.push(geo71Txt(263, 372, 'half-chord 3', 11.5, c71.teal))
  parts.push(geo71Txt(244, 130, 'half-chord 4', 11.5, c71.teal))
  parts.push(geo71Txt(409, 372, 'PQ = 6', 11.5, c71.ink))
  parts.push(geo71Txt(410, 132, 'RS = 8', 11.5, c71.ink))
  parts.push(geo71Txt(320, 444, 'chord 6 → distance 4; chord 8 → distance 3: the longer chord sits closer', 12, c71.teal))
  return geo71Svg(640, 460, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the central-angle pair (73.74° and 106.26°)        */
/* ------------------------------------------------------------------ */
const geo71Central = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 230, u = 34, r = 5 * u
  const a1 = 36.8698976, a2 = 53.1301024
  const ptm = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const P = ptm(-a1), Q = ptm(a1)
  const R = ptm(180 - a2), S = ptm(180 + a2)
  parts.push(geo71Txt(320, 22, 'EQUAL CHORDS, EQUAL CENTRAL ANGLES: 73.74° AND 106.26°', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(cx, cy, r, c71.mid, 3))
  parts.push(geo71Sector(cx, cy, r, -a1, a1, c71.panel, 0.5))
  parts.push(geo71Sector(cx, cy, r, 180 - a2, 180 + a2, c71.panel2, 0.5))
  parts.push(geo71Arc(cx, cy, r, (a1 * Math.PI) / 180, (-a1 * Math.PI) / 180, c71.teal, 5))
  parts.push(geo71Arc(cx, cy, r, ((180 + a2) * Math.PI) / 180, ((180 - a2) * Math.PI) / 180, c71.amber, 5))
  parts.push(geo71Arc(cx, cy, 44, (a1 * Math.PI) / 180, (-a1 * Math.PI) / 180, c71.red, 2))
  parts.push(geo71Arc(cx, cy, 44, ((180 + a2) * Math.PI) / 180, ((180 - a2) * Math.PI) / 180, c71.red, 2))
  parts.push(geo71Line(P[0], P[1], Q[0], Q[1], c71.ink, 2.8))
  parts.push(geo71Line(R[0], R[1], S[0], S[1], c71.ink, 2.8))
  parts.push(geo71Line(cx, cy, P[0], P[1], c71.mid, 2.2))
  parts.push(geo71Line(cx, cy, Q[0], Q[1], c71.mid, 2.2))
  parts.push(geo71Line(cx, cy, R[0], R[1], c71.mid, 2.2))
  parts.push(geo71Line(cx, cy, S[0], S[1], c71.mid, 2.2))
  parts.push(geo71Dot(cx, cy, c71.red, 4.5))
  parts.push(geo71Dot(P[0], P[1], c71.ink, 4))
  parts.push(geo71Dot(Q[0], Q[1], c71.ink, 4))
  parts.push(geo71Dot(R[0], R[1], c71.ink, 4))
  parts.push(geo71Dot(S[0], S[1], c71.ink, 4))
  parts.push(geo71Txt(470, 344, 'P', 12.5, c71.ink))
  parts.push(geo71Txt(470, 120, 'Q', 12.5, c71.ink))
  parts.push(geo71Txt(204, 82, 'R', 12.5, c71.ink))
  parts.push(geo71Txt(204, 378, 'S', 12.5, c71.ink))
  parts.push(geo71Txt(306, 224, 'O', 12.5, c71.red, 'end'))
  parts.push(geo71Txt(382, 230, '73.74°', 12, c71.red))
  parts.push(geo71Txt(258, 230, '106.26°', 12, c71.red))
  parts.push(geo71Txt(320, 444, 'the two central angles sum to exactly 180° (their halves sum to 90°)', 12, c71.teal))
  return geo71Svg(640, 460, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the arc dial: 72° at r = 5 gives arc 2π            */
/* ------------------------------------------------------------------ */
const geo71ArcDial = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 215, u = 36, r = 5 * u
  const ptm = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const E = ptm(54), F = ptm(126)
  const half = Math.PI * u
  parts.push(geo71Txt(320, 22, 'THE ARC DIAL: CENTRAL 72° AT r = 5 GIVES ARC 2π', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(cx, cy, r, c71.mid, 3))
  parts.push(geo71Sector(cx, cy, r, 54, 126, c71.panel2, 0.9))
  parts.push(geo71Arc(cx, cy, r, (-54 * Math.PI) / 180, (-126 * Math.PI) / 180, c71.teal, 5))
  parts.push(geo71Arc(cx, cy, 40, (-54 * Math.PI) / 180, (-126 * Math.PI) / 180, c71.red, 2))
  parts.push(geo71Line(cx, cy, E[0], E[1], c71.ink, 2.4))
  parts.push(geo71Line(cx, cy, F[0], F[1], c71.ink, 2.4))
  parts.push(geo71Dot(cx, cy, c71.red, 4.5))
  parts.push(geo71Dot(E[0], E[1], c71.ink, 4))
  parts.push(geo71Dot(F[0], F[1], c71.ink, 4))
  parts.push(geo71Txt(434, 56, 'E', 12.5, c71.ink))
  parts.push(geo71Txt(206, 56, 'F', 12.5, c71.ink))
  parts.push(geo71Txt(304, 210, 'O', 12.5, c71.red, 'end'))
  parts.push(geo71Txt(320, 159, '72°', 12, c71.red))
  parts.push(geo71Txt(383, 150, 'r = 5', 11.5, c71.ink))
  parts.push(geo71Txt(257, 135, 'r = 5', 11.5, c71.ink))
  parts.push(geo71Txt(455, 50, 'arc EF = 2π ≈ 6.2831853', 11.5, c71.teal, 'start'))
  // the unrolled arc: a straight bar of the same length 2π·u
  parts.push(geo71Line(cx - half, 428, cx + half, 428, c71.teal, 5))
  parts.push(geo71Line(cx - half, 421, cx - half, 435, c71.ink, 2))
  parts.push(geo71Line(cx + half, 421, cx + half, 435, c71.ink, 2))
  parts.push(geo71Txt(320, 456, 'the same arc unrolled: length 2π ≈ 6.2831853', 12, c71.teal))
  return geo71Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the concentric re-read: one chord, two radii       */
/* ------------------------------------------------------------------ */
const geo71Concentric = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 225, u = 11
  const rIn = 13 * u, rOut = 15 * u, half = 12 * u
  const P: [number, number] = [cx - half, cy + 5 * u], Q: [number, number] = [cx + half, cy + 5 * u]
  const R: [number, number] = [cx - half, cy + 9 * u], S: [number, number] = [cx + half, cy + 9 * u]
  parts.push(geo71Txt(320, 22, 'THE CONCENTRIC RE-READ: ONE CHORD LENGTH, TWO RADII', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(cx, cy, rOut, c71.ink, 3))
  parts.push(geo71Circ(cx, cy, rIn, c71.mid, 2.6))
  parts.push(geo71Poly([[cx, cy], [cx, cy + 5 * u], P], c71.panel, 0.7, c71.sep, 1.4))
  parts.push(geo71Poly([[cx, cy], [cx, cy + 9 * u], R], c71.panel2, 0.55, c71.sep, 1.4))
  parts.push(geo71Line(P[0], P[1], Q[0], Q[1], c71.ink, 2.6))
  parts.push(geo71Line(R[0], R[1], S[0], S[1], c71.mid, 2.6))
  parts.push(geo71Line(cx, cy, cx, cy + 5 * u, c71.red, 2.4))
  parts.push(geo71Line(cx, cy, cx, cy + 9 * u, c71.red, 2.4))
  parts.push(geo71Line(cx, cy, P[0], P[1], c71.amber, 2.2))
  parts.push(geo71Line(cx, cy, R[0], R[1], c71.amber, 2.2))
  parts.push(geo71RA(cx, cy + 5 * u, 0, -1, -1, 0, 11, c71.red))
  parts.push(geo71RA(cx, cy + 9 * u, 0, -1, -1, 0, 11, c71.red))
  parts.push(geo71Dot(cx, cy, c71.red, 4.5))
  parts.push(geo71Dot(P[0], P[1], c71.ink, 4))
  parts.push(geo71Dot(Q[0], Q[1], c71.ink, 4))
  parts.push(geo71Dot(R[0], R[1], c71.ink, 4))
  parts.push(geo71Dot(S[0], S[1], c71.ink, 4))
  parts.push(geo71Txt(176, 270, 'P', 12.5, c71.ink))
  parts.push(geo71Txt(464, 270, 'Q', 12.5, c71.ink))
  parts.push(geo71Txt(176, 336, 'R', 12.5, c71.ink))
  parts.push(geo71Txt(464, 336, 'S', 12.5, c71.ink))
  parts.push(geo71Txt(334, 216, 'O', 12.5, c71.red))
  parts.push(geo71Txt(392, 270, 'c = 24', 11.5, c71.ink))
  parts.push(geo71Txt(392, 314, 'c = 24', 11.5, c71.ink))
  parts.push(geo71Txt(306, 255, 'd = 5', 11.5, c71.red, 'end'))
  parts.push(geo71Txt(306, 300, 'd = 9', 11.5, c71.red, 'end'))
  parts.push(geo71Txt(249, 242, 'r = 13', 11.5, c71.amber))
  parts.push(geo71Txt(247, 265, 'r = 15', 11.5, c71.amber))
  parts.push(geo71Txt(320, 444, 'c = 24 in both circles: r = 13 gives d = 5; r = 15 gives d = 9', 12, c71.teal))
  return geo71Svg(640, 460, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the diameter sweep: the chord grows to 2r          */
/* ------------------------------------------------------------------ */
const geo71Sweep = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 220, u = 34, r = 5 * u
  parts.push(geo71Txt(320, 22, 'THE DIAMETER SWEEP: THE CHORD GROWS TO 2r', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(cx, cy, r, c71.mid, 3))
  // chord at d = 4 (length 6)
  parts.push(geo71Line(cx - 3 * u, cy + 4 * u, cx + 3 * u, cy + 4 * u, c71.ink, 2.6))
  // chord at d = 3 (length 8)
  parts.push(geo71Line(cx - 4 * u, cy + 3 * u, cx + 4 * u, cy + 3 * u, c71.mid, 2.6))
  // the diameter (d = 0, length 10)
  parts.push(geo71Line(cx - r, cy, cx + r, cy, c71.red, 3.2))
  parts.push(geo71Line(cx, cy, cx, cy + 3 * u, c71.amber, 2, '4 3'))
  parts.push(geo71Line(cx, cy, cx, cy + 4 * u, c71.amber, 2, '4 3'))
  parts.push(geo71RA(cx, cy + 3 * u, 0, -1, 1, 0, 10, c71.red))
  parts.push(geo71RA(cx, cy + 4 * u, 0, -1, -1, 0, 10, c71.red))
  parts.push(geo71Arc(cx, cy, 60, (70 * Math.PI) / 180, (10 * Math.PI) / 180, c71.amber, 2.2))
  parts.push(geo71Head(cx + 60 * Math.cos((10 * Math.PI) / 180), cy + 60 * Math.sin((10 * Math.PI) / 180), -80, c71.amber, 9))
  parts.push(geo71Dot(cx, cy, c71.red, 4.5))
  parts.push(geo71Txt(320, 204, 'O', 12.5, c71.red))
  parts.push(geo71Txt(432, 372, 'd = 4 → c = 6', 11.5, c71.ink, 'start'))
  parts.push(geo71Txt(466, 338, 'd = 3 → c = 8', 11.5, c71.mid, 'start'))
  parts.push(geo71Txt(494, 206, 'd = 0 → c = 10 = 2r', 11.5, c71.red, 'start'))
  parts.push(geo71Txt(398, 262, 'the sweep: d shrinks, c grows', 11.5, c71.amber, 'start'))
  parts.push(geo71Txt(320, 424, 'as d shrinks the chord grows: 6 → 8 → 10, and 10 = 2r is the longest chord of all', 12, c71.teal))
  return geo71Svg(640, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F10 — the exemplar drill: three moves on one strip      */
/* ------------------------------------------------------------------ */
const geo71DrillMoves = (aria: string): string => {
  const parts: string[] = []
  const u = 4.2
  const r = 17 * u
  const p1x = 110, p2x = 320, cy = 190
  parts.push(geo71Txt(320, 22, 'THE EXEMPLAR DRILL: DIAMETER 34, CHORD 30 — THREE MOVES TO d = 8', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Txt(p1x, 60, 'MOVE 1 — HALVE THE DIAMETER', 11.5, c71.teal))
  parts.push(geo71Txt(p2x, 60, 'MOVE 2 — HALVE THE CHORD', 11.5, c71.teal))
  parts.push(geo71Txt(530, 60, 'MOVE 3 — RUN THE MACHINE', 11.5, c71.teal))
  // panel 1: the diameter 34 as two equal radii, one drawn amber
  parts.push(geo71Circ(p1x, cy, r, c71.mid, 2.6))
  parts.push(geo71Line(p1x - r, cy, p1x, cy, c71.ink, 3))
  parts.push(geo71Line(p1x, cy, p1x + r, cy, c71.amber, 3))
  parts.push(geo71Tick(p1x - r / 2, cy, 90, c71.green, 1))
  parts.push(geo71Tick(p1x + r / 2, cy, 90, c71.green, 1))
  parts.push(geo71Dot(p1x, cy, c71.red, 4.5))
  parts.push(geo71Dot(p1x - r, cy, c71.ink, 4))
  parts.push(geo71Dot(p1x + r, cy, c71.ink, 4))
  parts.push(geo71Txt(30, 186, '34', 12.5, c71.ink, 'end'))
  parts.push(geo71Txt(96, 177, 'O', 12.5, c71.red))
  parts.push(geo71Txt(146, 210, 'r = 17', 11.5, c71.amber))
  parts.push(geo71Txt(p1x, 296, 'r = 34/2 = 17', 12, c71.ink))
  // panel 2: the chord 30 halved at its midpoint by the centre drop
  const chordY = cy + 8 * u
  const half = 15 * u
  parts.push(geo71Circ(p2x, cy, r, c71.mid, 2.6))
  parts.push(geo71Line(p2x - half, chordY, p2x + half, chordY, c71.ink, 2.8))
  parts.push(geo71Line(p2x, cy, p2x, chordY, c71.amber, 2, '4 3'))
  parts.push(geo71Tick(p2x - half / 2, chordY, 0, c71.orange, 2))
  parts.push(geo71Tick(p2x + half / 2, chordY, 0, c71.orange, 2))
  parts.push(geo71Dot(p2x, cy, c71.red, 4.5))
  parts.push(geo71Dot(p2x - half, chordY, c71.ink, 4))
  parts.push(geo71Dot(p2x + half, chordY, c71.ink, 4))
  parts.push(geo71Dot(p2x, chordY, c71.red, 3.5))
  parts.push(geo71Txt(287, 213, '30', 12.5, c71.ink))
  parts.push(geo71Txt(306, 177, 'O', 12.5, c71.red))
  parts.push(geo71Txt(334, 245, 'M', 12.5, c71.red))
  parts.push(geo71Txt(288, 243, '15', 11.5, c71.teal))
  parts.push(geo71Txt(352, 243, '15', 11.5, c71.teal))
  parts.push(geo71Txt(p2x, 296, 'half = 30/2 = 15', 12, c71.ink))
  // panel 3: the shaded 8-15-17 triangle, the machine run to its answer
  const O3: [number, number] = [472, 152], M3: [number, number] = [472, 211.2], P3: [number, number] = [583, 211.2]
  parts.push(geo71Poly([O3, M3, P3], c71.panel, 0.7, c71.sep, 1.4))
  parts.push(geo71Line(O3[0], O3[1], P3[0], P3[1], c71.amber, 2.6))
  parts.push(geo71Line(O3[0], O3[1], M3[0], M3[1], c71.red, 2.4))
  parts.push(geo71Line(M3[0], M3[1], P3[0], P3[1], c71.ink, 2.4))
  parts.push(geo71RA(M3[0], M3[1], 0, -1, 1, 0, 11, c71.red))
  parts.push(geo71Dot(O3[0], O3[1], c71.red, 4.5))
  parts.push(geo71Dot(M3[0], M3[1], c71.red, 3.5))
  parts.push(geo71Dot(P3[0], P3[1], c71.ink, 4))
  parts.push(geo71Txt(472, 140, 'O', 12.5, c71.red))
  parts.push(geo71Txt(462, 224, 'M', 12.5, c71.red, 'end'))
  parts.push(geo71Txt(596, 202, 'P', 12.5, c71.ink))
  parts.push(geo71Txt(535, 170, '17', 12.5, c71.amber))
  parts.push(geo71Txt(463, 185, 'd = 8', 11.5, c71.red, 'end'))
  parts.push(geo71Txt(527, 229, '15', 11.5, c71.teal))
  parts.push(geo71Txt(530, 296, 'd = √(289 − 225) = 8', 12, c71.ink))
  parts.push(geo71Txt(320, 324, 'three moves, one machine: halve, halve, then Pythagoras', 12, c71.teal))
  return geo71Svg(640, 340, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the exam drill solved (34/30 → 8)              */
/* ------------------------------------------------------------------ */
const geo71SolDrill = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 215, u = 8.5, r = 17 * u, half = 15 * u, d = 8 * u
  const P: [number, number] = [cx - half, cy + d], Q: [number, number] = [cx + half, cy + d]
  parts.push(geo71Txt(320, 22, 'EXAM-STYLE DRILL SOLVED: DIAMETER 34, CHORD 30 → d = 8', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(cx, cy, r, c71.mid, 3))
  parts.push(geo71Poly([[cx, cy], [cx, cy + d], P], c71.panel, 0.7, c71.sep, 1.4))
  parts.push(geo71Line(P[0], P[1], Q[0], Q[1], c71.ink, 2.8))
  parts.push(geo71Line(cx, cy, cx, cy + d, c71.red, 2.6))
  parts.push(geo71Line(cx, cy, P[0], P[1], c71.amber, 2.2))
  parts.push(geo71RA(cx, cy + d, 0, -1, -1, 0, 12, c71.red))
  parts.push(geo71Dot(cx, cy, c71.red, 4.5))
  parts.push(geo71Dot(P[0], P[1], c71.ink, 4))
  parts.push(geo71Dot(Q[0], Q[1], c71.ink, 4))
  parts.push(geo71Dot(cx, cy + d, c71.red, 3.5))
  parts.push(geo71Txt(334, 206, 'O', 12.5, c71.red))
  parts.push(geo71Txt(334, 297, 'M', 12.5, c71.red))
  parts.push(geo71Txt(180, 295, 'P', 12.5, c71.ink))
  parts.push(geo71Txt(460, 295, 'Q', 12.5, c71.ink))
  parts.push(geo71Txt(250, 238, 'r = 17', 11.5, c71.amber))
  parts.push(geo71Txt(306, 253, 'd = 8', 11.5, c71.red, 'end'))
  parts.push(geo71Txt(256, 301, 'half = 15', 11.5, c71.teal))
  parts.push(geo71Txt(400, 301, 'chord = 30', 11.5, c71.ink))
  parts.push(geo71Txt(320, 410, 'r = 17, half-chord 15: d = √(289 − 225) = √64 = 8', 12, c71.teal))
  return geo71Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the chord-6 distance construction              */
/* ------------------------------------------------------------------ */
const geo71SolChord6 = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 215, u = 36, r = 5 * u
  const P: [number, number] = [cx - 3 * u, cy + 4 * u], Q: [number, number] = [cx + 3 * u, cy + 4 * u]
  parts.push(geo71Txt(320, 22, 'CONSTRUCTION: CHORD 6 IN r = 5 → DISTANCE 4', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(cx, cy, r, c71.mid, 3))
  parts.push(geo71Poly([[cx, cy], [cx, cy + 4 * u], P], c71.panel, 0.7, c71.sep, 1.4))
  parts.push(geo71Line(P[0], P[1], Q[0], Q[1], c71.ink, 2.8))
  parts.push(geo71Line(cx, cy, cx, cy + 4 * u, c71.red, 2.6))
  parts.push(geo71Line(cx, cy, P[0], P[1], c71.amber, 2.2))
  parts.push(geo71RA(cx, cy + 4 * u, 0, -1, -1, 0, 12, c71.red))
  parts.push(geo71Dot(cx, cy, c71.red, 4.5))
  parts.push(geo71Dot(P[0], P[1], c71.ink, 4))
  parts.push(geo71Dot(Q[0], Q[1], c71.ink, 4))
  parts.push(geo71Dot(cx, cy + 4 * u, c71.red, 3.5))
  parts.push(geo71Txt(334, 206, 'O', 12.5, c71.red))
  parts.push(geo71Txt(334, 381, 'M', 12.5, c71.red))
  parts.push(geo71Txt(200, 373, 'P', 12.5, c71.ink))
  parts.push(geo71Txt(440, 373, 'Q', 12.5, c71.ink))
  parts.push(geo71Txt(256, 280, 'r = 5', 11.5, c71.amber))
  parts.push(geo71Txt(306, 294, 'd = 4', 11.5, c71.red, 'end'))
  parts.push(geo71Txt(266, 349, 'half = 3', 11.5, c71.teal))
  parts.push(geo71Txt(320, 412, 'half-chord 3, so d = √(25 − 9) = 4 — the 3–4–5 triangle again', 12, c71.teal))
  return geo71Svg(640, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the r = 13, d = 5 machine check (c = 24)       */
/* ------------------------------------------------------------------ */
const geo71SolMachine = (aria: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 200, u = 11, r = 13 * u, half = 12 * u, d = 5 * u
  const P: [number, number] = [cx - half, cy + d], Q: [number, number] = [cx + half, cy + d]
  parts.push(geo71Txt(320, 22, 'MACHINE CHECK: r = 13, d = 5 → c = 2√(169 − 25) = 24', 13, c71.ink, 'middle', '700'))
  parts.push(geo71Circ(cx, cy, r, c71.mid, 3))
  parts.push(geo71Poly([[cx, cy], [cx, cy + d], P], c71.panel, 0.7, c71.sep, 1.4))
  parts.push(geo71Line(P[0], P[1], Q[0], Q[1], c71.ink, 2.8))
  parts.push(geo71Line(cx, cy, cx, cy + d, c71.red, 2.6))
  parts.push(geo71Line(cx, cy, P[0], P[1], c71.amber, 2.2))
  parts.push(geo71RA(cx, cy + d, 0, -1, -1, 0, 12, c71.red))
  parts.push(geo71Dot(cx, cy, c71.red, 4.5))
  parts.push(geo71Dot(P[0], P[1], c71.ink, 4))
  parts.push(geo71Dot(Q[0], Q[1], c71.ink, 4))
  parts.push(geo71Dot(cx, cy + d, c71.red, 3.5))
  parts.push(geo71Txt(334, 191, 'O', 12.5, c71.red))
  parts.push(geo71Txt(334, 267, 'M', 12.5, c71.red))
  parts.push(geo71Txt(176, 242, 'P', 12.5, c71.ink))
  parts.push(geo71Txt(464, 242, 'Q', 12.5, c71.ink))
  parts.push(geo71Txt(249, 216, 'r = 13', 11.5, c71.amber))
  parts.push(geo71Txt(306, 232, 'd = 5', 11.5, c71.red, 'end'))
  parts.push(geo71Txt(266, 245, '12', 11.5, c71.teal))
  parts.push(geo71Txt(320, 281, 'c = 24', 11.5, c71.ink))
  parts.push(geo71Txt(320, 400, 'the 5–12–13 right triangle doubled: the chord is 2 × 12 = 24', 12, c71.teal))
  return geo71Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo701: Lesson = {
  id: 'geo-chords-and-arcs-the-first-circle-theorems',
  number: '7.1',
  title: 'Chords and Arcs: the First Circle Theorems',
  concepts: ['chord', 'arc', 'central angle', 'segment', 'sector', 'distance of a chord', 'perpendicular bisector'],
  objectives: [
    'Name every part of a circle — centre, radius, diameter, chord, arc, segment, sector — and read the circle as the set of points at distance r from the centre',
    'Prove and use the first circle theorem: the perpendicular from the centre bisects the chord, together with its two converses',
    'Run the right-triangle engine $r^2 = d^2 + (c/2)^2$ in both directions: $c = 2\\sqrt{r^2 - d^2}$ and $d = \\sqrt{r^2 - (c/2)^2}$',
    'Establish the equal-chords dictionary — equal chords, equal distances, equal central angles, equal arcs — and prove the diameter is the longest chord',
    'Compute arc lengths with $\\ell = r\\theta$ (radians) and the degree proportion, and say exactly why every arc is longer than its chord',
  ],
  prerequisites: ['geo-pythagoras-proved-the-theorem-earned', 'geo-polygons-vertex-side-angle-sums-convexity'],
  sources: ['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the circle charter                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The circle charter: a vocabulary census' },
    {
      kind: 'para',
      text: 'Chapter 6 ended on a doorstep. We had climbed the ladder of regular polygons — triangle, square, pentagon, hexagon, and onwards, each rung a polygon with one more side — and we watched, on that lesson\u2019s final figure, what happens as the sides multiply: the polygon fills out, its boundary stiffening toward a curve that is somehow all corner and no corner at once. That limiting shape is the circle, and this chapter walks through the door it left open. The definition is pure distance, and it is worth saying slowly: a circle with centre $O$ and radius $r$ is the set of all points $P$ in the plane with $|OP| = r$ — every point at exactly that distance, nothing closer, nothing farther. Not one distance but ALL of them, gathered. If the last chapter was the geometry of flat sides and corner angles, this one is the geometry of a single number held constant.',
    },
    {
      kind: 'para',
      text: 'Because the definition is a distance definition, the tool you will use most in this lesson is the one you earned in the Pythagoras lesson: the right triangle. Every theorem we prove today — the perpendicular that bisects a chord, the equal distances of equal chords, the longest-chord supremacy of the diameter — is secretly a right triangle wearing a circle as a costume. Keep that reading in mind and the chapter will feel less like new geometry and more like Chapter 2\u2019s triangle engine pointed at a new target. When in doubt, drop a perpendicular from the centre, shade the right triangle that appears, and compute.',
    },
    {
      kind: 'para',
      text: 'First, the census — every word the rest of the chapter needs, drawn on one figure. A chord is a segment joining two points of the circle; its endpoints sit ON the circle, and its middle lies inside. A diameter is the special chord that passes through the centre: it is made of two radii laid end to end, so its length is $2r$, and we will prove later in this lesson that it is the longest chord a circle owns. An arc is a portion of the circle itself — the curved path between two points, running along the circumference. Two points on a circle cut it into TWO arcs: the shorter one is the minor arc, the longer one (going the other way round) is the major arc; when the two points are opposite ends of a diameter, each arc is a semicircle, and neither is major nor minor.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the circle charter. One circle carries the whole vocabulary: centre O, radius OT, diameter AB = 2r through O, chord CD, the shaded segment between chord CD and its minor arc, the shaded sector between the radii OE, OF and its arc, and the central angle θ at O. The dashed path from C to D over the top is the major arc CD.',
      svg: geo71Anatomy('Anatomy of a circle showing centre O, radius OT to the circle, horizontal diameter AB through O, a lower chord CD with the minor arc below it shaded as a segment, a sector bounded by two radii OE and OF with the central angle theta marked at O, and the dashed major arc from C to D passing over the top of the circle.'),
    },
    {
      kind: 'para',
      text: 'Walk the figure part by part, because each shaded region has a precise name and the names are not optional. The region trapped between a chord and its minor arc — the crescent-shaped sliver at the bottom of Figure F1, bounded below by the thick teal arc and above by the chord CD — is called a segment of the circle. The region trapped between two radii and the arc they cut off — the wedge near the top right, bounded by OE, by OF and by the arc EF — is called a sector. Segment is chord plus arc; sector is two radii plus arc. The distinction matters in every area formula you will meet: pie slices are sectors, moon slivers are segments, and mixing them up is the classic examination slip.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The circle and its parts',
      text: 'A circle with centre $O$ and radius $r$ is the set of all points $P$ with $|OP| = r$. A chord is a segment whose two endpoints lie on the circle; the chord through $O$ is the diameter, of length $2r$. An arc is a connected piece of the circle itself; of the two arcs cut off by a chord, the shorter is the minor arc and the longer is the major arc, and each arc of a diameter is a semicircle. The region between a chord and its minor arc is a segment; the region between two radii and their arc is a sector; the angle the two radii make at the centre is a central angle. The distance of a chord is the perpendicular distance from the centre to the chord — a phrase this lesson will make precise and then use relentlessly.',
    },
    {
      kind: 'para',
      text: 'Why should a chapter spend its first lesson on chords rather than on the more famous angles? Because chords are the bridge back to everything you already know. Join three points of a circle pairwise by chords and you have an inscribed triangle; join more points and you have the regular polygons of Chapter 6 — the circle is the limit of that ladder, and every chord is one rung of it. The whole programme of classical circle geometry is: prove something about chords using triangles, then let the chords thicken into arcs, and finally read off what the arcs say about angles. Today we take the first two steps: the chord theorems (Sections 2 to 5) and the arithmetic of arcs (Section 6), collected into one working formula machine (Section 7).',
    },
    {
      kind: 'para',
      text: 'Here is the route in one breath. Section 2 proves the first circle theorem — the perpendicular from the centre to a chord bisects the chord — on a witness so concrete you can check it on graph paper, and by a congruence argument (two right triangles, one shared side) that will become the chapter\u2019s workhorse. Section 3 turns the theorem around and harvests the two converses, ending with the quiet discovery that the perpendicular bisectors of chords all pass through the centre — the seed of the circumcentre construction we will cash in Lesson 7.8. Section 4 establishes that equal chords sit at equal distances from the centre, in both directions, and crowns the diameter as the longest chord. Section 5 measures chords by the central angles they subtend. Section 6 unrolls arcs and builds their length formula. Section 7 assembles the machines and drills them on examination-grade numbers. Every number printed from here on — every 3, 4, 5, every 73.7397953°, every 6.2831853 — was recomputed by this lesson\u2019s verification engine before the prose was allowed to stand.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the first theorem                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The first theorem: the perpendicular from the centre bisects the chord' },
    {
      kind: 'para',
      text: 'Take any chord of any circle and drop a perpendicular from the centre onto it. The theorem says: the foot of that perpendicular is the midpoint of the chord. Before any proof, feel the symmetry. A chord hangs inside the circle like a washing line pinned at two points of the rim; the centre sits on the axis of symmetry of the whole picture — fold the figure along the line joining the centre to the middle of the line and the two halves trade places exactly, because the two ends of the chord sit at equal distances $r$ from the centre, and the circle itself could not care less which end is which. Symmetry suggests the result; proof must earn it, and the earning is a two-triangle argument you already own.',
    },
    {
      kind: 'para',
      text: 'Run it on a witness first, with coordinates, so that every number is checkable. Let the circle have centre $O = (0, 0)$ and radius $r = 5$, and take the chord from $A = (-4, -3)$ to $B = (4, -3)$. Are the endpoints honestly on the circle? $|OA| = \\sqrt{(-4)^2 + (-3)^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5$, and $|OB| = \\sqrt{4^2 + (-3)^2} = 5$ again — both equal the radius, both on the circle. The chord runs horizontally at height $-3$, so its length is the difference of the x-coordinates: $AB = 4 - (-4) = 8$. Its midpoint is $M = \\bigl(\\tfrac{-4 + 4}{2},\\ \\tfrac{-3 + (-3)}{2}\\bigr) = (0, -3)$. Now the two claims the theorem makes, checked by arithmetic. First, the join from the centre to the midpoint is perpendicular to the chord: the vector $\\overrightarrow{OM} = (0, -3)$ and the direction of the chord $\\overrightarrow{AB} = (8, 0)$ have dot product $0 \\cdot 8 + (-3) \\cdot 0 = 0$ — a right angle, exactly. Second, that perpendicular meets the chord at its midpoint, because $AM = MB = 4$ by construction. And the distance from the centre to the chord is $OM = 3$, which the machine of Section 7 will recompute as $d = \\sqrt{r^2 - (c/2)^2} = \\sqrt{25 - 16} = 3$ — coordinates and formula agreeing on the nose.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the 3-4-5 witness. In the circle of radius 5 centred at the origin, the chord A(−4, −3)–B(4, −3) has length 8; the perpendicular from O meets it at M(0, −3), the midpoint, with OM = 3 and AM = MB = 4. The shaded right triangle OMB is a 3-4-5 triangle with hypotenuse the radius OB = 5.',
      svg: geo71Witness('Coordinate grid showing the circle of radius 5 centred at the origin and the horizontal chord from A at (minus 4, minus 3) to B at (4, minus 3) of length 8; the perpendicular from the centre meets the chord at its midpoint M (0, minus 3), and the shaded right triangle OMB has legs 3 and 4 and hypotenuse 5.'),
    },
    {
      kind: 'para',
      text: 'The picture is worth staring at, because it contains the whole engine. The shaded triangle $OMB$ has legs $OM = 3$ and $MB = 4$ and hypotenuse $OB = 5$ — the 3-4-5 triangle, arrived at honestly, with the radius playing the hypotenuse. Half the chord is one leg, the distance from the centre is the other, and Pythagoras stitches them to the radius: $r^2 = d^2 + (c/2)^2$. Every number this lesson computes — and there will be many — is this one triangle re-scaled. What the witness cannot do is prove the theorem for ALL chords; a million examples are not a proof. For the proof we set coordinates aside and argue by congruence.',
    },
    {
      kind: 'derivation',
      title: 'The first circle theorem: the perpendicular from the centre bisects the chord',
      statement: 'Claim: if $OM$ is the perpendicular from the centre $O$ of a circle to a chord $AB$ of that circle, then $AM = MB$ — the foot of the perpendicular is the midpoint of the chord. The argument joins the two right triangles the perpendicular creates and matches them piece by piece.',
      steps: [
        {
          label: 'Draw the two triangles',
          formula: '\\triangle OMA \\quad \\text{and} \\quad \\triangle OMB',
          explanation: 'Join $O$ to both endpoints. The chord splits into the two halves $MA$ and $MB$, and each half with the perpendicular $OM$ and a radius makes a right triangle — right-angled at $M$, since $OM \\perp AB$ means both angles $\\angle OMA$ and $\\angle OMB$ are $90^\\circ$.',
        },
        {
          label: 'Match the hypotenuses',
          formula: 'OA = OB = r',
          explanation: 'Both are radii of the SAME circle — this is the one place the circle enters the proof, and it is the whole of it. The hypotenuse of $\\triangle OMA$ is the radius $OA$; the hypotenuse of $\\triangle OMB$ is the radius $OB$; radii are equal.',
        },
        {
          label: 'Match the shared leg',
          formula: 'OM = OM',
          explanation: 'The perpendicular is one and the same segment for both triangles — a leg shared like a common wall between two rooms. Nothing to compute; equality is identity.',
        },
        {
          label: 'Invoke HL',
          explanation: 'Two right triangles with equal hypotenuses and one equal leg are congruent by the Hypotenuse–Leg rule (the right-triangle congruence you earned with Pythagoras — HL is the one case where a single side suffices). So $\\triangle OMA \\cong \\triangle OMB$, and corresponding parts match.',
        },
        {
          label: 'Read off the bisection',
          formula: 'AM = MB',
          explanation: 'The halves $MA$ and $MB$ sit opposite the matched radii — wait, more carefully: they are the third sides of congruent triangles, so they are equal. The foot of the perpendicular is equidistant from the endpoints, which is exactly what it means to be the midpoint.',
        },
      ],
      result: 'The perpendicular from the centre of a circle to a chord bisects the chord. And by the same congruence, the two arcs cut off are equal too — a bonus the arc sections will collect.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the HL proof. The perpendicular OM from the centre to the chord AB creates two right triangles. Single green ticks mark the equal radii OA = OB; the double green ticks mark the shared side OM; the double orange ticks record the conclusion AM = MB, and the right-angle marks at M show both triangles are right-angled. HL congruence seals the bisection.',
      svg: geo71HL('A circle with centre O and a horizontal chord AB below the centre; the perpendicular from O meets the chord at M, forming two right triangles shaded in different tints, with single tick marks on the two equal radii, double tick marks on the shared perpendicular, double tick marks on the two halves of the chord, and right-angle marks at M.'),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Theorem (chord bisection), with its exact hypotheses',
      text: 'If $OM$ is drawn from the centre $O$ of a circle perpendicular to a chord $AB$, then $M$ is the midpoint of $AB$. Read the fine print, because examinations live there: the segment must start at the CENTRE, it must be PERPENDICULAR to the chord, and its conclusion is about the CHORD, not the arc. A perpendicular drawn from a point of the circle, or from an arbitrary interior point, bisects nothing in general. The theorem also hands you a distance definition for free: the length of that perpendicular, $OM$, is called the distance of the chord from the centre, written $d$ from now on — the number the formula machines of Section 7 will grind.',
    },
    {
      kind: 'para',
      text: 'One warning before we turn the theorem around, because it is the most common slip in the topic. The theorem does NOT say that every line from the centre cuts every chord in half. Only the perpendicular does. Slant the join from $O$ to the chord and the two pieces come out unequal — the more the join tilts toward the shorter end of the chord, the more lopsided the split. The perpendicularity is not decoration; it is the load-bearing hypothesis, and the two congruent right triangles of Figure F3 are precisely where it does the carrying. When a problem hands you a midpoint instead of a perpendicular, or a perpendicular from the wrong point, pause and ask which hypothesis is actually present before you claim the conclusion.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the converse pair                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The converse pair: midpoints, perpendiculars and the hidden centre' },
    {
      kind: 'para',
      text: 'A theorem this useful immediately begs to be run backwards, and the first converse is almost free. Suppose instead of dropping a perpendicular, you join the centre to the MIDPOINT of a chord: is that join perpendicular? Yes, and the proof is a congruence with the same cast. Let $M$ be the midpoint of chord $AB$, so $AM = MB$ by hypothesis; join $OM$. In triangles $\\triangle OMA$ and $\\triangle OMB$ we have $OA = OB$ (radii), $AM = MB$ (the midpoint), and $OM$ shared — three sides matched, so the triangles are congruent by SSS. Congruent triangles have equal corresponding angles, so $\\angle OMA = \\angle OMB$; and these two angles are adjacent on a straight line, summing to $180^\\circ$. Equal and supplementary forces each to be $90^\\circ$: the join from the centre to the midpoint is perpendicular to the chord. Same six points, same two triangles — but the hypothesis and the conclusion have traded places.',
    },
    {
      kind: 'para',
      text: 'The second converse is quieter and, in the long run, more important. Take any chord $AB$ of a circle, and take its perpendicular bisector — the line through the midpoint of $AB$, perpendicular to it, the locus line you have used since the earliest construction lessons. Does anything force that line to pass through the centre? Yes, and the reason is beautifully short: the centre $O$ satisfies $|OA| = |OB|$ (both are radii), and the perpendicular bisector of $AB$ is exactly the set of points equidistant from $A$ and $B$ — that is its defining character. Since $O$ is equidistant from the endpoints, $O$ lies on the bisector. Every chord\u2019s perpendicular bisector, without exception, passes through the centre of the circle. Notice what did the work: not a congruence this time but a locus — the set reading of equidistance, the same idea that will return with force when we construct circumcircles.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — two perpendicular bisectors, one meeting point. The horizontal chord AB and the slanted chord CD each carry a dashed perpendicular bisector through its midpoint (M₁, M₂ with right-angle marks and double ticks marking the equal halves); both dashed lines pass through the centre O. Bisect any two chords of a drawn circle and the intersection of the bisectors recovers the centre — the circumcentre construction of Lesson 7.8 in embryo.',
      svg: geo71Bisectors('A circle with a horizontal chord AB and a slanted chord CD; the dashed perpendicular bisector of each chord, marked with right angles and equal-half tick marks at the midpoints M one and M two, passes through the common centre O where the two dashed lines cross.'),
    },
    {
      kind: 'para',
      text: 'Put the two converses together and you have a practical machine: how to find the centre of a circle that somebody has drawn for you without marking it. Draw any two chords — they need not be parallel, they need not be long, they must merely be genuine chords with both endpoints on the circle. Construct the perpendicular bisector of each. The bisectors meet at a single point, and that point is the centre, because each bisector is guaranteed to pass through it. Two chords suffice; a third would be redundant confirmation. This is exactly the construction that, in Lesson 7.8, we will point at three non-collinear POINTS instead of a drawn circle — bisect the joins, meet at the centre, drop the radius — and thereby build the circumcircle of a triangle from scratch. The honest preview: what looks today like a trick for recovering a hidden centre will reappear as the circumcentre construction, one of the classical compass-and-straightedge acts.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the centre hides on every bisector',
      text: 'The one-sentence reason each perpendicular bisector must catch the centre: the centre is equidistant from the endpoints of every chord (radii!), and the perpendicular bisector is precisely the equidistant locus. Characterise a point by a property, exhibit a line that collects all points with that property, and the point lands on the line. This pattern — trade a metric fact for a membership in a locus — recurs throughout circle geometry, and is worth more than any amount of memorised diagram.',
    },
    {
      kind: 'para',
      text: 'A coordinate audit keeps the converse pair honest, in the same spirit as the 3-4-5 witness. Chord one: from $(-4, -3)$ to $(4, -3)$, the familiar horizontal run at height $-3$. Its midpoint is $(0, -3)$ and its perpendicular bisector is the vertical line $x = 0$ — the y-axis, which visibly passes through the centre $(0, 0)$. Chord two: from $(-4, -3)$ to $(3, 4)$ — and check the endpoints first, $\\sqrt{16 + 9} = 5$ and $\\sqrt{9 + 16} = 5$, both on our radius-5 circle. Its midpoint is $(-0.5,\\ 0.5)$, and the chord\u2019s direction $(7, 7)$ calls for a bisector of direction $(1, -1)$: the line through $(-0.5, 0.5)$ with slope $-1$, which is the line $y = -x$ — and $(0, 0)$ lies on it, as substituting zero for zero confirms. Two bisectors, $x = 0$ and $y = -x$, meeting at exactly the centre. The engine re-ran both computations before this paragraph was allowed to stand.',
    },

    /* -------------------------------------------------------------- */
    /* 4. equal chords, equal distances                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Equal chords, equal distances' },
    {
      kind: 'para',
      text: 'Fix a circle of radius $r$ and ask a natural comparative question: do chords of the same length sit at the same distance from the centre? The right-triangle engine answers before the sentence is even finished. For a chord of length $c$, the perpendicular from the centre bisects it (Section 2), so the half-chord $c/2$, the distance $d$ and the radius $r$ make a right triangle with the radius as hypotenuse: $r^2 = d^2 + (c/2)^2$, hence $d = \\sqrt{r^2 - (c/2)^2}$. Now read that formula as a machine: the input is the chord length $c$ (and the fixed radius $r$), the output is the distance $d$. A machine gives ONE output per input — so two equal chords, fed through the same machine, must emerge with the same distance. Equal chords are equidistant from the centre. The converse runs the machine backwards: equal distances $d$ give equal half-chords $\\sqrt{r^2 - d^2}$, hence equal chords. The equivalence is a two-line argument, and both lines are Pythagoras.',
    },
    {
      kind: 'derivation',
      title: 'Equal chords are equidistant — and conversely',
      statement: 'Claim: in a circle of radius $r$, chords $AB$ and $PQ$ satisfy $AB = PQ$ if and only if their distances from the centre are equal, $d_{AB} = d_{PQ}$. One engine, two directions.',
      steps: [
        {
          label: 'Halve the chords',
          explanation: 'Drop the perpendiculars $OM$ and $ON$ from the centre $O$ to the two chords. By the first theorem each perpendicular bisects its chord, so the half-chords are $c/2$ each — where $c$ is whichever chord\u2019s length we are feeding the machine.',
        },
        {
          label: 'Run Pythagoras on each',
          formula: 'r^2 = d_{AB}^2 + (AB/2)^2, \\quad r^2 = d_{PQ}^2 + (PQ/2)^2',
          explanation: 'Each right triangle has the radius as hypotenuse: same $r$ both times, because both chords live in the SAME circle. This shared hypotenuse is what welds the two computations together.',
        },
        {
          label: 'Forward direction',
          explanation: 'Suppose $AB = PQ$. Then $(AB/2)^2 = (PQ/2)^2$, so $d_{AB}^2 = r^2 - (AB/2)^2 = r^2 - (PQ/2)^2 = d_{PQ}^2$, and distances are non-negative, so $d_{AB} = d_{PQ}$. Equal in, equal out.',
        },
        {
          label: 'Reverse direction',
          explanation: 'Suppose instead $d_{AB} = d_{PQ}$. Then $(AB/2)^2 = r^2 - d_{AB}^2 = r^2 - d_{PQ}^2 = (PQ/2)^2$, so $AB = PQ$ by taking the positive square root and doubling. The machine run backwards converts equal distances into equal chords.',
        },
        {
          label: 'Moral',
          explanation: 'The equivalence never used anything about WHERE each chord sits — only its length. Chords of one circle are sorted by distance exactly as they are sorted by length; the two orderings are the same ordering.',
        },
      ],
      result: 'In one circle: $AB = PQ \\iff d_{AB} = d_{PQ}$. Equal chords are equidistant from the centre, and equidistant chords are equal.',
    },
    {
      kind: 'para',
      text: 'Now feed the machine the pinned numbers of this lesson, the $r = 5$ engine. Chord of length 6: half is 3, so the distance is $d = \\sqrt{25 - 9} = \\sqrt{16} = 4$. Chord of length 8: half is 4, so $d = \\sqrt{25 - 16} = \\sqrt{9} = 3$. Read the pair aloud and a pattern surfaces: the LONGER chord sits CLOSER to the centre. It is not a coincidence of these two numbers — it is the machine\u2019s design. Inside the square root, the distance shrinks as the half-chord grows, because their squares must sum to the fixed $r^2$: every unit of chord length is paid for out of the same budget of radius-squared. A chord hugging the rim spends its budget on length and keeps almost no distance; a chord through the centre spends everything on length — $c = 2r$ — and keeps distance exactly zero.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — equal chords, equal distances: the engine at r = 5. The chord PQ of length 6 sits at distance 4 (half-chord 3, shaded lower triangle); the chord RS of length 8 sits at distance 3 (half-chord 4, shaded upper triangle). Both right triangles have hypotenuse the radius 5: the 3-4-5 triangle once, and again with its legs swapped — which is why the longer chord sits closer.',
      svg: geo71Equidist('A circle of radius 5 with a lower chord PQ of length 6 at distance 4 from the centre and an upper chord RS of length 8 at distance 3; each chord has a shaded right triangle from the centre to its midpoint and one endpoint, with the hypotenuse a radius of 5, showing half-chords 3 and 4 and distances 4 and 3.'),
    },
    {
      kind: 'para',
      text: 'Figure F5 shows both triangles at once, and they are worth comparing side by side. The chord-6 triangle has legs 3 (half-chord) and 4 (distance); the chord-8 triangle has legs 4 (half-chord) and 3 (distance). It is the same 3-4-5 triangle with its legs TRADED — which is precisely why the two central angles of Section 5 will turn out to be complementary halves. The swap also explains a fact students often get backwards: near the rim, chords are SHORT and FAR from the centre; near the centre, chords are LONG and CLOSE. If you remember only one image from this section, remember the washing line: pin it near the top of the circle and it sags short; pin it across the middle and it spans the whole circle.',
    },
    {
      kind: 'para',
      text: 'The extreme of the sweep settles the longest-chord question with a proof. For any chord, $c = 2\\sqrt{r^2 - d^2}$ with $0 \\le d \\le r$; the square root is at most $r$ (it is $r$ exactly when $d = 0$), so $c \\le 2r$, with equality precisely for the chord of distance zero — the chord through the centre, which is the diameter. And the diameter is not merely the longest, it is UNIQUELY longest: every chord with $d > 0$ has $c < 2r$ strictly. Figure F6\u2019s later companion, the sweep of Figure F9, draws the monotone climb: at distance 4 the chord is 6; at distance 3 it is 8; at distance 0 it is 10, the diameter, $2r$ in the flesh — and no chord of the $r = 5$ circle will ever reach past it. (The intermediate rung the engine also checked: distance 2 gives $c = 2\\sqrt{21} \\approx 9.1651514$, already longer than 8 and still short of 10; and distance 1 gives $2\\sqrt{24} \\approx 9.7979590$ — the climb decelerates as it approaches the ceiling.)',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the diameter sweep. Three parallel chords of the r = 5 circle at distances 4, 3 and 0: the chord shrinks to length 6, the chord to length 8, and the chord at distance 0 is the diameter of length 10 = 2r. As the perpendicular distance d shrinks (amber dashed segments), the chord grows — and 10 = 2r is the ceiling no chord can beat.',
      svg: geo71Sweep('A circle of radius 5 with three parallel horizontal chords at distances 4, 3 and 0 from the centre, of lengths 6, 8 and the diameter 10; dashed perpendicular segments from the centre to the first two chords and a curved sweep arrow show the distance shrinking as the chord grows to the diameter, the longest chord.'),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three slips the examination sets traps for',
      text: 'First: the equidistance theorem compares chords of the SAME circle. Two circles of different radii can host chords of equal length at different distances — Section 7\u2019s concentric figure shows exactly that, with the same chord 24 at distances 5 and 9 in radii 13 and 15. Second: closer to the centre means LONGER, not shorter — fight the intuition that being near the centre is being small. Third: the diameter is the longest CHORD, but it is not the longest SEGMENT in the circle — that honour belongs to the diameter too, but you must say chord, since any line through the interior can be longer than every chord except the diameter itself only by being the diameter.',
    },

    /* -------------------------------------------------------------- */
    /* 5. equal chords, equal central angles                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Equal chords, equal central angles' },
    {
      kind: 'para',
      text: 'A chord can be measured by its length, and it can be measured another way: by the angle it opens at the centre. Join the centre to both endpoints of a chord and you get an isosceles triangle — two sides are radii — whose apex angle at $O$ is called the central angle subtended by the chord. The claim of this section is that the two measurements carry the same information: equal chords subtend equal central angles, and conversely. One direction is instant SAS: if chords $AB$ and $PQ$ of one circle are equal, then triangles $\\triangle OAB$ and $\\triangle OPQ$ have $OA = OB = OP = OQ$ (four radii) and $AB = PQ$, so the apex angles $\\angle AOB$ and $\\angle POQ$ match. The converse is SSS: equal apex angles between pairs of equal radii force the third sides equal — the chords. Length and central angle are two dials reading the same machine.',
    },
    {
      kind: 'para',
      text: 'The engine that converts between the dials is pure right-triangle work. Halve the central angle (the perpendicular from the centre bisects the chord, and in the isosceles triangle it bisects the apex angle too); in the half-triangle, the half-chord $c/2$ stands opposite the half-angle $\\theta/2$ while the radius $r$ is the hypotenuse. So $\\sin(\\theta/2) = c/(2r)$, and solving for the angle: $\\theta = 2\\arcsin(c/2r)$. Feed it the pinned pair. Chord 6 in the $r = 5$ circle: $\\theta = 2\\arcsin(3/5) = 73.7397953°$. Chord 8: $\\theta = 2\\arcsin(4/5) = 106.2602047°$. The halves are $36.8698976°$ and $53.1301024°$ — the two acute angles of the 3-4-5 triangle, which is why they sum to exactly $90°$, and why the two full angles sum to exactly $180°$: the arcs they cut would together tile a semicircle.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the central-angle pair. In the r = 5 circle, the chord PQ of length 6 subtends the central angle ∠POQ = 73.7397953° (halves 36.8698976°, teal arc), and the chord RS of length 8 subtends ∠ROS = 106.2602047° (halves 53.1301024°, amber arc). The half-angles are the acute angles of the 3-4-5 triangle, so they sum to 90° and the central angles sum to exactly 180°.',
      svg: geo71Central('A circle of radius 5 with a vertical chord on the right subtending a central angle of 73.74 degrees shaded light blue with its arc thickened in teal, and a vertical chord on the left subtending a central angle of 106.26 degrees shaded light amber with its arc thickened in amber; the two angles at the centre O are marked in red.'),
    },
    {
      kind: 'para',
      text: 'Everything the lesson has earned so far fits on one dial, and the table below is that dial — keep it beside you for the exercises. Read the monotonicity down the rows: chord grows 6, 8, 10; half-chord grows 3, 4, 5; distance FALLS 4, 3, 0; central angle grows 73.7397953°, 106.2602047°, 180°. The last row is the diameter, where the isosceles triangle degenerates flat — apex angle a straight angle, distance zero, half-chord the full radius. The engine recomputed every cell of this table from scratch; none of them is a rounded folk memory.',
    },
    {
      kind: 'table',
      caption: 'The r = 5 engine: chords, distances and central angles on one dial',
      head: ['chord c', 'half-chord c/2', 'distance d = √(r² − (c/2)²)', 'central angle 2·arcsin(c/2r)'],
      rows: [
        ['6', '3', '4', '73.7397953°'],
        ['8', '4', '3', '106.2602047°'],
        ['10 (the diameter)', '5', '0', '180°'],
      ],
    },
    {
      kind: 'para',
      text: 'A caution before moving on: the equivalence of this section is between equal chords and equal CENTRAL angles — angles whose vertex is the centre. The next lesson\u2019s headline theorem, the inscribed angle theorem, says that an angle with vertex ON the circle, standing on the same chord, is exactly half the central angle; and a whole family of equal-looking inscribed angles can share one chord without any of their vertices being the centre. Do not let today\u2019s theorem leak into that setting early. What you may carry forward is the dictionary\u2019s skeleton: in one circle, chord length, distance from centre and central angle are three readings of one underlying quantity — fix any one and the other two are determined.',
    },

    /* -------------------------------------------------------------- */
    /* 6. arcs and their measure                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Arcs and their measure: the dial reads rθ' },
    {
      kind: 'para',
      text: 'Chords have been doing the work; now let the arcs take the measurement. The measure of an arc is DEFINED as the measure of the central angle that cuts it off: arc $EF$ subtended by $\\angle EOF = \\theta$ is an arc of $\\theta$ degrees, and the whole circle, whose central angle is the full turn, measures $360°$. The definition is not laziness — it is the bridge between the straight world of angles at a point and the curved world of the rim, and it immediately sorts every pair of points into minor arc (less than $180°$, the short way), major arc (more than $180°$, the long way) and the boundary case of the semicircle (exactly $180°$, when the chord is a diameter). On the $r = 5$ dial of Section 5: the chord 6 owns the minor arc of $73.7397953°$, the chord 8 the minor arc of $106.2602047°$, and the diameter the semicircle of $180°$.',
    },
    {
      kind: 'para',
      text: 'Measure is an angle; LENGTH is a distance, and the two must not be confused. How long, in units, is the arc cut by central angle $\\theta$ in a circle of radius $r$? Argue by proportion, the cleanest of all arguments. The full turn, $360°$, cuts the whole circumference, which is $2\\pi r$; so one degree cuts $\\tfrac{1}{360}$ of that, and $\\theta$ degrees cut $\\bigl(\\tfrac{\\theta}{360}\\bigr) \\cdot 2\\pi r$ — the arc is the SAME FRACTION of the circumference as its angle is of the full turn. The formula simplifies beautifully if the angle is measured in radians, the natural unit where a full turn is $2\\pi$ rather than 360: the fraction $\\theta/(2\\pi)$ times $2\\pi r$ cancels to just $\\ell = r\\theta$. Arc equals radius times angle. That cancellation is the entire reason mathematicians prefer radians — and it is why the radian was defined in the first place: one radian is the angle whose arc length equals the radius.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the arc dial. A central angle of 72° in the r = 5 circle cuts the sector OEF (shaded) and the arc EF (thick teal); the arc measures L = 5 · 72π/180 = 2π ≈ 6.2831853. Below, the same arc unrolled into a straight bar of length 2π: one-fifth of the circumference 10π, because 72° is one-fifth of 360°.',
      svg: geo71ArcDial('A circle of radius 5 with a 72 degree sector shaded at the top between radii OE and OF; the arc EF is thickened in teal and labelled 2 pi, and below the circle the same arc is unrolled into a straight bar of length 2 pi with end ticks, showing the arc as one fifth of the circumference.'),
    },
    {
      kind: 'para',
      text: 'Run the witness numbers. Central angle $72°$ at radius $r = 5$: in degrees, $\\ell = \\tfrac{72}{360} \\cdot 2\\pi \\cdot 5 = \\tfrac{1}{5} \\cdot 10\\pi = 2\\pi \\approx 6.2831853$; in radians, $72° = \\tfrac{2\\pi}{5}$ rad, and $\\ell = r\\theta = 5 \\cdot \\tfrac{2\\pi}{5} = 2\\pi$ — the same answer by the short route, as it must be. The full circumference is $2\\pi r = 10\\pi \\approx 31.4159265$, so the major partner of our arc — the long way from E to F — carries the remaining $288°$ and measures $10\\pi - 2\\pi = 8\\pi \\approx 25.1327412$. And the shaded sector, if you want its area, is the same one-fifth of the disc: $\\tfrac{72}{360} \\cdot \\pi r^2 = \\tfrac{1}{5} \\cdot 25\\pi = 5\\pi \\approx 15.7079633$. One angle, four numbers, all earned by the same proportion.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the 72° dial at r = 5, all four numbers',
      steps: [
        'Sol. Set up: central angle $\\theta = 72°$, radius $r = 5$. The fraction of the full turn is $\\tfrac{72}{360} = \\tfrac{1}{5}$.',
        'Arc: $\\ell = \\tfrac{72}{360} \\cdot 2\\pi r = \\tfrac{1}{5} \\cdot 10\\pi = 2\\pi \\approx 6.2831853$ — or in radians, $\\theta = \\tfrac{2\\pi}{5}$, so $\\ell = r\\theta = 5 \\cdot \\tfrac{2\\pi}{5} = 2\\pi$.',
        'Circumference for reference: $2\\pi r = 10\\pi \\approx 31.4159265$; the major arc from E to F is the complement $10\\pi - 2\\pi = 8\\pi \\approx 25.1327412$.',
        'Sector: $\\tfrac{72}{360} \\cdot \\pi r^2 = \\tfrac{1}{5} \\cdot 25\\pi = 5\\pi \\approx 15.7079633$.',
        'Hence the 72° cut at radius 5 gives arc $2\\pi \\approx 6.2831853$, major arc $8\\pi \\approx 25.1327412$, sector area $5\\pi \\approx 15.7079633$.',
      ],
      answer: 'arc $2\\pi \\approx 6.2831853$; major arc $8\\pi \\approx 25.1327412$; sector $5\\pi \\approx 15.7079633$',
    },
    {
      kind: 'para',
      text: 'Now the chord-and-arc dictionary, the section\u2019s harvest. In one circle: equal chords cut equal minor arcs, and equal arcs stand on equal chords. Half of it is already banked — equal chords subtend equal central angles (Section 5), and equal central angles are, by definition, arcs of equal measure; the other half runs through the same door in reverse. So the full dictionary reads: equal chords $\\iff$ equal distances $\\iff$ equal central angles $\\iff$ equal arcs. Four currencies, one exchange rate, and the exchange is always honest because each arrow has been proved in both directions along the way.',
    },
    {
      kind: 'para',
      text: 'One more comparison belongs in the dictionary\u2019s margin: chord versus arc on the SAME cut. The chord 6 subtends $73.7397953°$, so its minor arc measures $5 \\cdot 73.7397953° \\cdot \\tfrac{\\pi}{180} = 6.4350111$ — longer than the chord by about 0.44. The chord 8 subtends $106.2602047°$, arc $9.2729522$ — longer by more than 1.27. The pattern is a theorem of Euclid: the arc ALWAYS exceeds its chord, because the straight segment is the shortest path between two points and the arc is a curved path between the same two. The gap — call it the bend tax — grows with the central angle and would reach its extreme on the diameter: chord 10, arc $10\\pi/2 = 5\\pi \\approx 15.7079633$. When a problem quotes an arc length and asks for a chord, remember you are stepping from the curved path down to the straight one, and only the right-triangle machine (Section 7) can price the step.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the chord formula machine                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The chord formula machine' },
    {
      kind: 'para',
      text: 'Collect the lesson\u2019s engine into its final, portable form. In a circle of radius $r$, a chord at perpendicular distance $d$ from the centre satisfies $r^2 = d^2 + (c/2)^2$ — Pythagoras on the shaded triangle of Figure F2. Solved for the chord: $c = 2\\sqrt{r^2 - d^2}$. Solved for the distance: $d = \\sqrt{r^2 - (c/2)^2}$. Three quantities, one equation, so any two determine the third: that is the whole craft of examination problems in this topic — identify which two of $r$, $d$, $c$ the statement hands you, run the machine for the third, and sanity-check the output against the longest-chord ceiling $c \\le 2r$ and the distance bound $0 \\le d \\le r$.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the machine forward: chord 8 at r = 5',
      steps: [
        'Sol. Identify the givens: radius $r = 5$, chord $c = 8$; wanted: the distance $d$.',
        'Halve the chord: $c/2 = 4$ — this is the leg of the right triangle opposite the centre.',
        'Run the distance machine: $d = \\sqrt{r^2 - (c/2)^2} = \\sqrt{25 - 16} = \\sqrt{9} = 3$.',
        'Sanity check: the chord 8 is longer than the chord 6, so it must sit CLOSER than distance 4 — and $3 < 4$; also $c = 8 < 10 = 2r$, so the chord is legal.',
        'Hence the chord of length 8 sits at distance $d = 3$ from the centre — the pinned row of the Section 5 table, re-earned.',
      ],
      answer: '$d = \\sqrt{25 - 16} = 3$',
    },
    {
      kind: 'para',
      text: 'The machine\u2019s favourite disguise is the scaled Pythagorean triple, because clean triples make clean chords. Take the 5-12-13 triangle and let the RADIUS be 13 with the distance 5: then the half-chord is 12 and the full chord is $c = 2\\sqrt{169 - 25} = 2 \\cdot 12 = 24$. The 5-12-13 triangle DOUBLED across its 12-leg — mirror the half-chord through the perpendicular and the two halves join into one chord. Run the machine backwards to check: chord 24 at radius 13 has half-chord 12, so $d = \\sqrt{169 - 144} = \\sqrt{25} = 5$ — round trip complete, both directions verified on the same numbers.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the doubling machine: r = 13, d = 5',
      steps: [
        'Sol. Givens: $r = 13$, $d = 5$; wanted: the chord $c$.',
        'The right triangle under the chord has hypotenuse 13 and one leg 5, so the half-chord is $\\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12$.',
        'Double it: $c = 2 \\times 12 = 24$ — the 5-12-13 triangle with its 12-leg as the half-chord.',
        'Reverse check: at $r = 13$, the chord 24 has half 12, so its distance is $\\sqrt{169 - 144} = 5$ — the machine returns the given $d$ exactly.',
        'Ceiling check: $24 < 26 = 2r$, comfortably legal.',
        'Hence $c = 2\\sqrt{169 - 25} = 24$, verified in both directions.',
      ],
      answer: '$c = 2\\sqrt{169 - 25} = 24$',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the concentric re-read. Two circles share the centre O: the inner of radius 13, the outer of radius 15. The SAME chord length 24 appears in both — as chord PQ at distance 5 in the inner circle (shaded 5-12-13 triangle) and as chord RS at distance 9 in the outer (shaded 9-12-15 triangle). One chord length, two radii, two distances: the machine needs two of the three to name the third.',
      svg: geo71Concentric('Two concentric circles of radii 13 and 15 with centre O; a chord of length 24 in the inner circle sits at distance 5 from the centre with a shaded right triangle of legs 5 and 12 and hypotenuse 13, and a chord of the same length 24 in the outer circle sits at distance 9 with a shaded right triangle of legs 9 and 12 and hypotenuse 15.'),
    },
    {
      kind: 'para',
      text: 'Figure F8 is the re-read that examiners love and the warn callout of Section 4 promised. The same chord length 24 lives in the radius-13 circle at distance 5 and in the radius-15 circle at distance 9 — because the outer circle\u2019s extra radius must be absorbed by extra distance if the half-chord stays 12: $\\sqrt{225 - 144} = \\sqrt{81} = 9$, the 9-12-15 triangle (which is the 3-4-5 triangle scaled by 3, just as 5-12-13 is its own family). The equidistance theorem is untouched — it speaks only of ONE circle — and the two facts side by side teach the precise scope of every theorem you own: the hypothesis “same circle” is doing real work, and the day you cannot say why, you have memorised instead of understood.',
    },
    {
      kind: 'table',
      caption: 'The machine on three settings: two of (r, d, c) always name the third',
      head: ['radius r', 'distance d', 'half-chord √(r² − d²)', 'chord c = 2√(r² − d²)'],
      rows: [
        ['13', '5', '12', '24'],
        ['15', '9', '12', '24'],
        ['5', '0', '5', '10 (the diameter)'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style drill (NCERT-exemplar pattern): diameter 34, chord 30',
      text: 'A circle has diameter 34 and a chord of length 30; find the distance of the chord from the centre. Step 1, the radius: $r = 34/2 = 17$. Step 2, the half-chord: $30/2 = 15$. Step 3, the machine: $d = \\sqrt{17^2 - 15^2} = \\sqrt{289 - 225} = \\sqrt{64} = 8$. The triangle under the chord is the 8-15-17 right triangle, and the drill\u2019s moral is the drill\u2019s speed: the entire solution is three divisions and one square root, because Section 2\u2019s theorem already did the geometry. This pattern — diameter and chord in, distance out — is among the most frequent one-mark items on school-leaving examinations, and the worked exercise in the set below solves it on the figure.',
    },
    {
      kind: 'figure',
      caption: 'Figure F10 — the exemplar drill, move by move. The NCERT-exemplar pattern (diameter 34, chord 30) as a three-move strip: Move 1 halves the diameter 34 to name the radius 17, one radius drawn amber against the ink half with single green ticks marking the two equal radii; Move 2 halves the chord 30 to name the half-chord 15 — the midpoint M, the double orange ticks and the dashed amber drop are the first theorem at work; Move 3 runs the machine on the shaded right triangle, legs 15 and d with hypotenuse 17, to land d = √(289 − 225) = √64 = 8. The worked exercise in the set below re-runs the drill on the single solved figure.',
      svg: geo71DrillMoves('The exemplar drill as a three-panel strip: move one halves the diameter 34 of a circle to name the radius 17, with one half drawn amber and equal-half ticks; move two halves the chord 30 of a second circle to name the half-chord 15, with midpoint M, double ticks and the dashed perpendicular from the centre; move three shades the right triangle of legs 15 and d with hypotenuse 17 and runs the machine to land d = 8.'),
    },
    {
      kind: 'para',
      text: 'Figure F10 freezes the drill into its three moves, because the pattern — not the particular numbers — is what an examination buys. Move 1: halve the diameter, $34/2 = 17$, and the radius is named. Move 2: halve the chord, $30/2 = 15$, and the half-chord is named — the halving being the first theorem at work, not a new fact. Move 3: run the machine on the right triangle those two numbers define, $d = \\sqrt{17^2 - 15^2} = \\sqrt{289 - 225} = \\sqrt{64} = 8$. Two divisions and one square root: the entire drill, with the 8-15-17 triangle standing under the chord where the compass never needed to go. Run the same three moves on diameter 26 with chord 24 — radius 13, half-chord 12, distance $\\sqrt{169 - 144} = 5$ — and the 5-12-13 row of the table above appears; the numbers change, the moves never do. That immutability is what makes the drill worth drilling: it is the machine of this lesson compressed to three keystrokes, and the exercise set below hands it to you once more, on the figure, at examination speed.',
    },
    {
      kind: 'para',
      text: 'Where does all this go next? The chords have earned their theorems; the arcs have their lengths; and the two are locked in the dictionary. Lesson 7.2 moves the vertex: angles standing on a chord from a point ON the circle — inscribed angles — and the theorem that each is half the central angle, which will explain why the angle in a semicircle is always a right angle and why the chords of today reappear as the sides of right triangles tomorrow. Lesson 7.8 will spend the bisector discovery of Section 3 on constructions: the circumcentre, the circumcircle, and the recovery of centres with compass and straightedge. Between them, the cyclic quadrilaterals of the chapter\u2019s later lessons will lean on today\u2019s dictionary at every step. Keep the two machines ($c = 2\\sqrt{r^2 - d^2}$, $\\ell = r\\theta$) warm; they are the currency of everything that follows.',
    },

    /* -------------------------------------------------------------- */
    /* 8. collected law: formula cards                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Four cards collect the lesson for the revision sheet. The first two are the chord machine and its mirror, the distance machine — one Pythagorean equation read in both directions, with the pinned witnesses printed on the cards. The third is the arc engine, in both the degree proportion and the radian form that makes the cancellation visible. The fourth is the dictionary itself: the four-way equivalence that lets you translate freely between chord length, distance, central angle and arc.',
    },
    {
      kind: 'formula',
      name: 'The chord machine (c from r and d)',
      latex: 'c = 2\\sqrt{r^2 - d^2}',
      note: 'the half-chord is a leg of the right triangle whose hypotenuse is the radius and whose other leg is the distance — witnesses: r = 13, d = 5 → c = 24; r = 5, d = 4 → c = 6; r = 5, d = 3 → c = 8; d = 0 → c = 2r, the diameter, the longest chord',
    },
    {
      kind: 'formula',
      name: 'The distance machine (d from r and c)',
      latex: 'd = \\sqrt{r^2 - \\left(\\tfrac{c}{2}\\right)^2}',
      note: 'run the same triangle backwards — witnesses: chord 8 in r = 5 → d = √(25 − 16) = 3; chord 6 → d = 4; the exam drill: diameter 34, chord 30 → r = 17, half 15, d = √(289 − 225) = 8',
    },
    {
      kind: 'formula',
      name: 'Arc length (radians and degrees)',
      latex: '\\ell = r\\theta \\; (\\theta \\text{ in radians}); \\qquad \\ell = \\tfrac{\\theta}{360} \\cdot 2\\pi r \\; (\\theta \\text{ in degrees})',
      note: 'the arc is the same fraction of the circumference as its central angle is of the full turn — witness: 72° at r = 5 → ℓ = 2π ≈ 6.2831853, one fifth of the circumference 10π ≈ 31.4159265; the major partner 8π ≈ 25.1327412; the sector (72/360)·π·25 = 5π ≈ 15.7079633',
    },
    {
      kind: 'formula',
      name: 'The equal-chords dictionary (one circle)',
      latex: 'AB = CD \\iff d(O, AB) = d(O, CD) \\iff \\angle AOB = \\angle COD \\iff \\widehat{AB} = \\widehat{CD}',
      note: 'equal chords, equal distances from the centre, equal central angles, equal minor arcs — four readings of one quantity in a fixed circle; and c = 2·r·sin(θ/2) is the exchange rate between the length and angle dials (θ = 2·arcsin(c/2r): chord 6 → 73.7397953°, chord 8 → 106.2602047°, summing to exactly 180°)',
    },

    /* -------------------------------------------------------------- */
    /* 9. terms                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'chord', def: 'A segment joining two points of a circle. The perpendicular from the centre bisects every chord; conversely, the join from the centre to a chord\u2019s midpoint is perpendicular, and the perpendicular bisector of any chord passes through the centre.' },
        { term: 'diameter', def: 'The chord through the centre, of length $2r$ — two radii end to end. It is the uniquely longest chord of the circle: every other chord has $c = 2\\sqrt{r^2 - d^2} < 2r$ strictly.' },
        { term: 'minor arc and major arc', def: 'The two arcs into which two points of a circle split the circumference: the shorter (measure under 180°) is the minor arc, the longer is the major arc. Equal arcs are the fourth column of the equal-chords dictionary. When the two points are ends of a diameter, each arc is a semicircle of measure 180°.' },
        { term: 'segment', def: 'The region between a chord and its minor arc — chord plus arc, the crescent. Not to be confused with the sector, which is bounded by two radii.' },
        { term: 'sector', def: 'The region between two radii and the arc they cut off — the pie slice. Its area is the central-angle fraction of the disc: $\\tfrac{\\theta}{360} \\cdot \\pi r^2$ (witness: 72° at r = 5 gives $5\\pi \\approx 15.7079633$).' },
        { term: 'central angle', def: 'The angle at the centre subtended by a chord or arc — the angle between the two radii to the endpoints. Equal chords subtend equal central angles and conversely: $\\theta = 2\\arcsin(c/2r)$.' },
        { term: 'distance of a chord', def: 'The perpendicular distance $d$ from the centre to the chord, delivered by the first theorem\u2019s perpendicular. It obeys $r^2 = d^2 + (c/2)^2$, so $d = \\sqrt{r^2 - (c/2)^2}$; longer chords sit at smaller distances, and the diameter\u2019s distance is 0.' },
        { term: 'semicircle', def: 'Each of the two equal arcs cut off by a diameter, of measure exactly 180°; informally also the half-disc. On the r = 5 dial its arc length is $\\pi r = 5\\pi \\approx 15.7079633$.' },
        { term: 'the first circle theorem', def: 'The perpendicular from the centre of a circle to a chord bisects the chord — proved by HL on the two right triangles the perpendicular creates (equal radii as hypotenuses, shared perpendicular as a leg).' },
        { term: 'the chord machine', def: 'The Pythagorean engine under every chord: $c = 2\\sqrt{r^2 - d^2}$ and $d = \\sqrt{r^2 - (c/2)^2}$ — any two of radius, distance, chord length determine the third. Pinned witnesses: (5, 4, 6), (5, 3, 8), (13, 5, 24), (15, 9, 24), (17, 8, 30).' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. quiz (key [1,3,0,4,2] — PINNED)                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'In a circle with centre O, the perpendicular drawn from O to a chord AB meets the chord at M. The first circle theorem guarantees that —',
          options: [
            'M is the midpoint of the ARC AB, not of the chord',
            'AM = MB — the perpendicular from the centre bisects the chord',
            'OM equals the radius, because M lies on the circle',
            'the chord doubles in length whenever the perpendicular is drawn',
          ],
          answer: 1,
          explain: 'The theorem\u2019s conclusion is about the chord: the foot of the centre\u2019s perpendicular is the chord\u2019s midpoint, so AM = MB — proved by HL on the two right triangles (equal radii as hypotenuses, shared perpendicular as a leg). Option (a) swaps the conclusion onto the arc — a related but different statement about equal arcs, not the bisection of the chord. Option (c) mistakes the foot for a point of the circle: M lies strictly INSIDE unless the chord degenerates, and OM is the distance d, which is less than r for every proper chord. Option (d) invents a growth: drawing a segment cannot change the chord\u2019s length; the theorem measures, it does not stretch.',
        },
        {
          q: 'In a circle of radius 5, a chord has length 8. Its distance from the centre is —',
          options: [
            '4, because the half-chord 4 and the radius 5 leave 4 for the other leg',
            '5, since a distance inside the circle cannot exceed the radius anyway',
            '2, half of the gap between the diameter 10 and the chord 8',
            '3 — the half-chord is 4, so d = √(25 − 16) = 3',
          ],
          answer: 3,
          explain: 'Halve the chord to get 4, then run the distance machine: $d = \\sqrt{r^2 - (c/2)^2} = \\sqrt{25 - 16} = \\sqrt{9} = 3$. Option (a) is the classic leg-swap: the half-chord 4 is one leg and the radius 5 the hypotenuse, so the OTHER leg is 3, not 4 — the pair (half 4, distance 4) would need hypotenuse $\\sqrt{32}$, not 5. Option (b) is a true but useless bound: many numbers are at most 5, and the machine pins the exact one. Option (c) subtracts chord from diameter as if the difference were spread evenly on one side only — the gap of 2 splits as 1 per side along the diameter direction, and even that measures the wrong thing: distance is perpendicular, not along the diameter.',
        },
        {
          q: 'Which chord of a circle is the longest?',
          options: [
            'the diameter — at 2r it is the longest chord',
            'the chord that runs closest to the circumference without touching the centre',
            'any chord perpendicular to a diameter',
            'all chords are equal in length because the radius is constant',
          ],
          answer: 0,
          explain: 'Every chord obeys $c = 2\\sqrt{r^2 - d^2} \\le 2r$, with equality exactly when the distance $d$ is zero — that is, exactly for the chord through the centre, the diameter; and it is UNIQUELY longest, since any $d > 0$ makes the inequality strict. Option (b) points at the shortest chords: near the rim, distance is large and the chord is small. Option (c) is a red herring — perpendicularity to some diameter is a relation, not a length, and chords perpendicular to a diameter range from tiny to the diameter itself (which is, after all, perpendicular to the diameter at right angles through the centre). Option (d) confuses the constancy of the radius with equality of chords: the endpoints are all at distance r from the centre, but the distance BETWEEN the two endpoints varies with the central angle.',
        },
        {
          q: 'A chord of a circle of radius 13 sits at distance 5 from the centre. The chord\u2019s length is —',
          options: [
            '12, the leg of the 5-12-13 right triangle',
            '18, the sum of the radius and the distance',
            '√194, from r² + d²',
            '26, the doubled radius',
            '24 — c = 2√(169 − 25) = 24',
          ],
          answer: 4,
          explain: 'The machine forward: $c = 2\\sqrt{r^2 - d^2} = 2\\sqrt{169 - 25} = 2\\sqrt{144} = 2 \\times 12 = 24$ — the 5-12-13 triangle doubled across its 12-leg. Option (a) forgets the doubling: 12 is the HALF-chord, and the perpendicular from the centre bisects the chord, so the full chord is twice it. Option (b) adds the wrong pair: radius plus distance is 18, but no Pythagorean relation sums hypotenuse to leg. Option (c) adds the SQUARES instead of subtracting: $\\sqrt{169 + 25} = \\sqrt{194}$ is the diagonal of a rectangle 13 by 5, not a chord of this circle. Option (d) is the diameter — the ceiling, reached only at distance 0, and this chord sits at distance 5, so it must fall short of 26.',
        },
        {
          q: 'A central angle of 72° cuts an arc in a circle of radius 5. The arc\u2019s length is —',
          options: [
            '14.4, the angle divided by the radius',
            '360, the radius multiplied by the degree measure',
            '2π ≈ 6.2831853 — the arc is 72/360 = 1/5 of the circumference 10π',
            '7.2, which is one tenth of the circumference',
          ],
          answer: 2,
          explain: 'The proportion is the whole argument: 72° is one fifth of the full turn, so the arc is one fifth of the circumference, $\\tfrac{72}{360} \\cdot 2\\pi r = \\tfrac{1}{5} \\cdot 10\\pi = 2\\pi \\approx 6.2831853$ — or in radians, $\\ell = r\\theta = 5 \\cdot \\tfrac{2\\pi}{5} = 2\\pi$. Option (a) divides the wrong quantities (angle over radius is meaningless in degrees, and even in radians the quotient is 1 here, not the length). Option (b) multiplies radius by degrees as if a degree were a length — units do not cancel that way. Option (d) miscomputes the fraction: one tenth of $10\\pi$ would need a central angle of 36°, half of ours. The sanity check that seals it: the arc (≈ 6.28) must exceed its chord, which for 72° at r = 5 is $2 \\cdot 5 \\sin 36° \\approx 5.88$ — and it does.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. exercises                                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Chords, Distances and Arcs',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Name it, straight from the census of Section 1: (i) a chord that passes through the centre; (ii) the region between a chord and its minor arc; (iii) the region between two radii and the arc they cut off; (iv) the two arcs into which any chord splits the circle.',
            solution: [
              'Read each phrase back against the charter of Section 1 — every name here IS a definition, so no computation is needed, only the census.',
              '(i) A chord that passes through the centre is the diameter, the special chord made of two radii end to end, of length $2r$.',
              '(ii) The region between a chord and its minor arc is a segment — the crescent sliver of Figure F1.',
              '(iii) The region between two radii and the arc they cut off is a sector — the pie slice, with the central angle at its point.',
              '(iv) The two arcs are the minor arc (the shorter) and the major arc (the longer); when the chord is a diameter, each is a semicircle and neither is major nor minor.',
              'Hence: diameter; segment; sector; minor arc and major arc.',
            ],
            answer: 'diameter; segment; sector; minor arc and major arc.',
          },
          {
            q: 'A circle has diameter 26. Name its radius, and state the length of its longest chord — together with the reason that length is a maximum.',
            solution: [
              'The radius is half the diameter, two radii laid end to end: $r = 26/2 = 13$.',
              'For the longest chord, feed any chord of this circle into the machine: a chord at perpendicular distance $d$ has $c = 2\\sqrt{r^2 - d^2}$.',
              'The square root is at most $r$, with equality exactly when $d = 0$ — so $c \\le 2r$, with equality precisely for the chord through the centre, which is the diameter itself.',
              'So the longest chord is the diameter, of length $2r = 26$ — and it is uniquely longest: any chord with $d > 0$ falls strictly short, since the inequality is then strict.',
              'Hence radius $13$, and the longest chord is the diameter $26$, by the ceiling $c \\le 2r$ of Section 4.',
            ],
            answer: 'radius 13; longest chord 26 (the diameter, by c ≤ 2r).',
          },
          {
            q: 'Two points of a circle are the ends of a diameter. What are the two arcs between them — their names and their measures — and how long is each arc in a circle of radius 5?',
            solution: [
              'The diameter passes through the centre, so it cuts the circumference into two arcs of exactly equal standing.',
              'Each of the two arcs is a semicircle, of measure exactly $180°$ — neither minor nor major, because the two are equal.',
              'Arc length: each semicircle is half the circumference, $\\ell = \\tfrac{1}{2} \\cdot 2\\pi r = \\pi r$.',
              'At $r = 5$: $\\ell = 5\\pi \\approx 15.7079633$ apiece.',
              'Hence two semicircles of $180°$ each, of length $5\\pi \\approx 15.7079633$ apiece at radius 5 — the pinned semicircle dial of the terms sheet.',
            ],
            answer: 'two semicircles, 180° each; length 5π ≈ 15.7079633 apiece at r = 5.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'A chord of length 16 is drawn in a circle of radius 10. How far from the centre does it sit?',
            solution: [
              'Identify the givens: radius $r = 10$, chord $c = 16$; wanted, the distance $d$.',
              'The first theorem halves the chord for free: the perpendicular from the centre meets the chord at its midpoint, so the half-chord is $16/2 = 8$.',
              'Run the distance machine: $d = \\sqrt{r^2 - (c/2)^2} = \\sqrt{100 - 64} = \\sqrt{36} = 6$.',
              'Sanity checks: the distance $6 < 10$ as it must be, and the chord $16 < 20 = 2r$ is legal; the triangle under the chord is the 6-8-10 right triangle — the 3-4-5 family scaled by 2.',
              'Hence $d = 6$, with the 6-8-10 triangle standing under the chord.',
            ],
            answer: 'd = 6.',
          },
          {
            q: 'In a circle of radius 25, a chord sits at distance 7 from the centre. What is the chord\u2019s length?',
            solution: [
              'Identify the givens: radius $r = 25$, distance $d = 7$; wanted, the chord $c$.',
              'Machine forward: $c = 2\\sqrt{r^2 - d^2} = 2\\sqrt{625 - 49} = 2\\sqrt{576}$.',
              'Now, $\\sqrt{576} = 24$, so $c = 2 \\times 24 = 48$ — the perpendicular bisects the chord, and each half is 24.',
              'Read the triangle: legs 7 (distance) and 24 (half-chord), hypotenuse 25 — the 7-24-25 right triangle, doubled across its 24-leg into the full chord.',
              'Ceiling check: $48 < 50 = 2r$, comfortably legal. Hence $c = 48$.',
            ],
            answer: 'c = 48.',
          },
          {
            q: 'A central angle of 90° stands at the centre of a circle of radius 5. Find the length of the arc it cuts — once by the degree proportion, once in the radian form.',
            solution: [
              'Degree proportion: the arc is the same fraction of the circumference as its central angle is of the full turn.',
              'So $\\ell = \\tfrac{90}{360} \\cdot 2\\pi r = \\tfrac{1}{4} \\cdot 10\\pi = 2.5\\pi$.',
              'Radian form: $90° = \\pi/2$ radians, so $\\ell = r\\theta = 5 \\cdot \\tfrac{\\pi}{2} = 2.5\\pi$ — the two forms agree, as they must.',
              'Numerically, $2.5\\pi \\approx 7.8539816$ — one quarter of the circumference $10\\pi \\approx 31.4159265$, exactly as a quarter should be.',
              'Hence the arc cut by the right angle is $\\ell = 2.5\\pi \\approx 7.8539816$.',
            ],
            answer: 'ℓ = 2.5π ≈ 7.8539816.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A chord of length 6 is to be drawn in a circle of radius 5. At what distance from the centre must it sit, and which right triangle fixes the position?',
            solution: [
              'Identify the givens: radius $r = 5$, chord $c = 6$; wanted, the distance $d$ that pins the chord\u2019s position.',
              'Halve the chord: the perpendicular from the centre bisects it (the first theorem), so the half-chord is $3$.',
              'Run the machine: $d = \\sqrt{r^2 - (c/2)^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4$.',
              'The triangle that fixes the position has legs 3 (half-chord) and 4 (distance) with hypotenuse 5 (radius) — the 3-4-5 triangle with its legs in working order, the same witness that carried Section 2.',
              'Position check: the chord 6 is shorter than the chord 8, so it must sit farther out — and $4 > 3$, matching the engine rows of Section 4.',
              'Hence $d = 4$, fixed by the 3-4-5 triangle under the chord.',
            ],
            answer: 'd = 4; the 3-4-5 triangle (half-chord 3, distance 4, radius 5).',
            figures: [
              {
                caption: 'Exercise 7, solved on the figure: the 3-4-5 triangle under the chord — half-chord 3, distance 4, radius 5 — pinning the chord 6 in the r = 5 circle.',
                svg: geo71SolChord6('The chord-6 construction solved: a circle of radius 5 with centre O and a chord PQ of length 6; the shaded right triangle from O to the midpoint M and the endpoint P has half-chord 3, distance 4 and radius 5, so the chord sits at distance 4 from the centre.'),
              },
            ],
          },
          {
            q: 'In the circle of radius 5, the chords of lengths 6 and 8 each subtend a central angle at O. Compute both angles and show that they sum to exactly 180°.',
            solution: [
              'Central-angle engine: halve the chord and halve the angle, and the half-chord stands opposite the half-angle with the radius as hypotenuse — $\\theta = 2\\arcsin(c/2r)$.',
              'Chord 6: half-chord 3, so $\\theta = 2\\arcsin(3/5) = 73.7397953°$.',
              'Chord 8: half-chord 4, so $\\theta = 2\\arcsin(4/5) = 106.2602047°$.',
              'Sum: $73.7397953 + 106.2602047 = 180$ — exactly $180°$, to every printed digit.',
              'Why the sum is exact: the half-angles are $36.8698976°$ and $53.1301024°$, the two acute angles of the 3-4-5 triangle, which sum to exactly $90°$; doubling keeps the exactness.',
              'Hence $73.7397953° + 106.2602047° = 180°$ exactly — the pair of Figure F6, whose arcs would tile a semicircle.',
            ],
            answer: '73.7397953° + 106.2602047° = 180° exactly.',
          },
          {
            q: 'M is the midpoint of a chord AB of a circle with centre O, and the segment OM is drawn. What is the angle between OM and AB? Prove your claim.',
            solution: [
              'Claim: the angle is $90°$ — the join from the centre to a chord\u2019s midpoint is perpendicular to the chord (the first converse of Section 3).',
              'Compare triangles $\\triangle OMA$ and $\\triangle OMB$: $OA = OB$ (both radii of the one circle), $AM = MB$ (M is the midpoint), and $OM$ is shared.',
              'Three sides matched in order, so the triangles are congruent by SSS.',
              'Congruent triangles have equal corresponding angles, so $\\angle OMA = \\angle OMB$; and these two sit adjacent on the straight line AB, so they sum to $180°$.',
              'Equal and supplementary at once: each angle is $180/2 = 90°$. Hence $OM \\perp AB$.',
            ],
            answer: '90° — OM ⊥ AB, by SSS then equal supplements.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'A circle has diameter 34 and a chord of length 30. Find the distance of the chord from the centre — the NCERT-exemplar drill of Section 7, solved on the figure.',
            solution: [
              'Identify the givens: diameter 34, chord 30; wanted, the distance $d$.',
              'Move 1 — halve the diameter: $r = 34/2 = 17$.',
              'Move 2 — halve the chord: the perpendicular from the centre bisects it, so the half-chord is $30/2 = 15$.',
              'Move 3 — run the machine: $d = \\sqrt{17^2 - 15^2} = \\sqrt{289 - 225} = \\sqrt{64} = 8$.',
              'The triangle under the chord is the 8-15-17 right triangle; and the ceiling check holds, $30 < 34$, as every proper chord must fall short of the diameter.',
              'Hence $d = 8$ — the exemplar drill, three moves on the figure, exactly as the exam callout promised.',
            ],
            answer: 'd = 8.',
            figures: [
              {
                caption: 'Exercise 10, solved on the figure: the 8-15-17 triangle under the chord — radius 17, half-chord 15, distance 8 — for the diameter-34, chord-30 drill.',
                svg: geo71SolDrill('The exam drill solved on the figure: a circle of radius 17 with centre O and a chord PQ of length 30; the shaded right triangle from O to the midpoint M and the endpoint P has legs 8 and 15 with hypotenuse 17, so the distance of the chord from the centre is 8.'),
              },
            ],
          },
          {
            q: 'A chord sits at distance 5 from the centre of a circle of radius 13. Find its length, then run the machine backwards to confirm the distance returns.',
            solution: [
              'Identify the givens: radius $r = 13$, distance $d = 5$; wanted, the chord $c$.',
              'Machine forward: $c = 2\\sqrt{r^2 - d^2} = 2\\sqrt{169 - 25} = 2\\sqrt{144} = 2 \\times 12 = 24$.',
              'Read the triangle: legs 5 (distance) and 12 (half-chord), hypotenuse 13 — the 5-12-13 right triangle, doubled across its 12-leg into the full chord.',
              'Reverse check: at $r = 13$, the chord 24 has half-chord 12, so its distance is $\\sqrt{169 - 144} = \\sqrt{25} = 5$ — the given distance returns exactly.',
              'Ceiling check: $24 < 26 = 2r$, comfortably legal.',
              'Hence $c = 24$, verified in both directions on the figure.',
            ],
            answer: 'c = 24.',
            figures: [
              {
                caption: 'Exercise 11, machine check on the figure: the 5-12-13 triangle doubled across its 12-leg — half-chord 12, distance 5, chord 24 in the r = 13 circle.',
                svg: geo71SolMachine('The machine check on the figure: a circle of radius 13 with centre O and a chord PQ of length 24 at distance 5 from the centre; the shaded right triangle from O to the midpoint M and the endpoint P has legs 5 and 12 with hypotenuse 13, doubled across the 12-leg into the chord 24.'),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Two concentric circles have radii 13 and 15. A chord of the inner circle has length 24. (i) At what distance from the common centre does it sit? (ii) A chord of the outer circle, also of length 24 — at what distance? (iii) Why is there no contradiction with the equal-chords theorem?',
            solution: [
              '(i) Inner circle, $r = 13$, $c = 24$: the half-chord is 12, so $d = \\sqrt{169 - 144} = \\sqrt{25} = 5$.',
              '(ii) Outer circle, $r = 15$, same chord $c = 24$: the half-chord is 12 again, so $d = \\sqrt{225 - 144} = \\sqrt{81} = 9$.',
              'The two triangles under the two chords: 5-12-13 inside, 9-12-15 outside — the outer is the 3-4-5 family scaled by 3, the inner its own family.',
              '(iii) No contradiction, because the equidistance theorem speaks only of chords of ONE circle: equal chords of a fixed circle sit at equal distances, and here the two chords of length 24 belong to two DIFFERENT circles.',
              'The bookkeeping: the outer circle\u2019s extra radius, $15 - 13 = 2$, is absorbed as extra distance, $9 - 5 = 4$, because the shared half-chord 12 spends the budget differently against each radius.',
              'Hence $d = 5$ in the inner circle and $d = 9$ in the outer — the concentric re-read of Figure F8, with the theorem safe because its one-circle hypothesis is doing real work.',
            ],
            answer: 'inner d = 5; outer d = 9; no contradiction — the theorem compares chords of one circle only.',
          },
          {
            q: 'A central angle of 72° stands at the centre of a circle of radius 5. Find the minor arc and the major arc it cuts, and check their sum.',
            solution: [
              'Minor arc, by the degree proportion: $\\ell = \\tfrac{72}{360} \\cdot 2\\pi r = \\tfrac{1}{5} \\cdot 10\\pi = 2\\pi \\approx 6.2831853$.',
              'Major arc: the rest of the turn, so $\\tfrac{288}{360} \\cdot 10\\pi = \\tfrac{4}{5} \\cdot 10\\pi = 8\\pi \\approx 25.1327412$.',
              'Sum: $2\\pi + 8\\pi = 10\\pi \\approx 31.4159265$ — the full circumference, as it must be, since the two arcs together ARE the whole circle.',
              'Radian reading of the same pair: $\\theta = 72° = 2\\pi/5$, so the minor arc is $5 \\cdot 2\\pi/5 = 2\\pi$ and the major is $5 \\cdot 8\\pi/5 = 8\\pi$ — same answers, one cancellation each.',
              'Hence the minor arc is $2\\pi \\approx 6.2831853$ and the major arc is $8\\pi \\approx 25.1327412$, summing to the circumference $10\\pi \\approx 31.4159265$.',
            ],
            answer: 'minor 2π ≈ 6.2831853; major 8π ≈ 25.1327412; sum 10π ≈ 31.4159265.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'In a circle of radius 5, two parallel chords have lengths 6 and 8, both on the same side of the centre. Find the distance between them — then find it again for the case where the chords lie on opposite sides of the centre.',
            solution: [
              'Distances first, one machine run per chord. Chord 6: half 3, so $d_1 = \\sqrt{25 - 9} = 4$. Chord 8: half 4, so $d_2 = \\sqrt{25 - 16} = 3$.',
              'Parallel chords of a circle are both perpendicular to one common diameter, so their positions on that diameter measure the gap between them.',
              'Same side: the chords sit at perpendicular distances 4 and 3 from the centre along the SAME direction, so the gap is $4 - 3 = 1$.',
              'Opposite sides: the distances now point in OPPOSITE directions along the diameter, so the gap is $4 + 3 = 7$.',
              'Geometry checks: on the same side the longer chord 8 is the closer one, at 3, with the shorter chord 6 farther out at 4 — the ordering the machine promises; and the same-side pair cannot cross, exactly because $4 \\neq 3$ fixes their heights.',
              'Hence the distance between the chords is $1$ when they lie on the same side of the centre, and $7$ when they lie on opposite sides.',
            ],
            answer: '1 (same side of the centre); 7 (opposite sides).',
          },
          {
            q: 'A central angle of 72° in a circle of radius 5 cuts off a sector. Compute (i) the arc of the sector, (ii) the area of the sector, (iii) the chord spanning the same two endpoints, and (iv) explain — without any computation — why the arc must exceed the chord.',
            solution: [
              '(i) Arc: $\\ell = r\\theta$ with $\\theta = 72° = 2\\pi/5$ radians, so $\\ell = 5 \\cdot 2\\pi/5 = 2\\pi \\approx 6.2831853$.',
              '(ii) Sector area: the central-angle fraction of the whole disc, $\\tfrac{72}{360} \\cdot \\pi r^2 = \\tfrac{1}{5} \\cdot 25\\pi = 5\\pi \\approx 15.7079633$.',
              '(iii) Chord: the perpendicular from the centre bisects both the chord and the central angle, so the half-chord stands opposite $36°$ with the radius as hypotenuse: $c = 2 \\cdot 5 \\sin 36° \\approx 5.8778525$.',
              '(iv) The arc and the chord join the SAME two points of the circle; the straight segment is the shortest path between two points, and the arc is a curved path between those same two — so the arc is strictly longer, always, for every central angle short of zero.',
              'Bend-tax check: $6.2831853 - 5.8778525 = 0.4053328$, the price of bending at 72° — modest here, and growing with the angle (at the diameter it reaches $5\\pi - 10 \\approx 5.7079633$).',
              'Hence arc $2\\pi \\approx 6.2831853$, sector area $5\\pi \\approx 15.7079633$, chord $\\approx 5.8778525$, and arc > chord by the shortest-path principle.',
            ],
            answer: 'arc 2π ≈ 6.2831853; sector 5π ≈ 15.7079633; chord ≈ 5.8778525; arc > chord always.',
          },
        ] },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
