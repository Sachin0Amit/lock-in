import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 7 "The Circle: Chords, Angles and Tangents"
 * (CLOSED COMPLETE by RUNS 135+136, 2026-11-29 — the maths lane,
 * whole-chapter cadence, v9.2 protocol; opened verify-first in run 135,
 * closed by the run-136 wave).
 *
 * The eight seats: 7.1 'Chords and Arcs: the First Circle Theorems'
 * (geo701 72/0 — 10,523 words); 7.2 'Angles in a Circle: Centre,
 * Circumference, Segment' (geo702 85/0 — 10,097 words); 7.3 'Tangents
 * and the Alternate Segment Theorem' (geo703 76/0 — 11,886 words) —
 * the run-135 wave, staged-seat + smaller-retry pattern; 7.4 'Cyclic
 * Quadrilaterals' (geo704 76/0 — 10,147 words); 7.5 'Power of a Point'
 * (geo705 76/0 — 10,337 words); 7.6 'Ptolemy\u2019s Theorem' (geo706
 * 93/0 — banked WHOLE by a seat that died at the gateway deadline AFTER
 * its final staged writes — the write-early-often law paid); 7.7 'Common
 * Tangents and Centres of Similitude' (geo707 84/0 — 10,034 words);
 * 7.8 'The Nine-Point Circle and Euler\u2019s Line' (geo708 86/0 —
 * 10,326 words) — the run-136 five-seat wave, all landed green in one
 * launch. The master pin set: scripts/pin_check_geo135.py 65/65.
 *
 * PROVENANCE: ground = the run-135 reference-scan-first pass (v9.2
 * amendment 9, banked in docs/research/GEO_CH07_MASTER_PLAN.md +
 * SOURCE_LOG's geo-ncert9-circles-ground-135 / geo-drive-m1-triangles-
 * ground-135 / geo-circle-canon-135 blocks): the NCERT Grade 9 'Circles'
 * chapter (iemh105.pdf, real book) + the class-IX exemplar CIRCLES unit
 * (ieep210.pdf), the Drive library's M1 Trigonometry 'Properties of
 * Triangles' chapter (the triangle-centre + tangent-length registers,
 * cross-read against M3 Coordinate Geometry '4. Circle'), and the web
 * canon (AoPS + Brilliant on Ptolemy and power of a point, the
 * alternate-segment statements) — plus the sibling chapters 3-6 (the
 * congruence engine, similarity, the rigid motions, the polygon ladder
 * the circle limits toward). STUDY-NEVER-REPRODUCE absolute: every
 * roster, witness, figure, exercise and quiz item below is OUR OWN,
 * engine-pinned in scripts/verify-book5-ch07.ts (which re-runs the
 * verify-first harnesses against THIS file and closes with the CLOSED
 * chapter census).
 */
/* ================================================================== */
/* lesson 7.1 — from docs/research/geo-ch07-wip/part-geo701.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — sky family,         */
/* hue-shifted to the circle-theorem chapter)                          */
/* ------------------------------------------------------------------ */
const c71 = {
  ink: '#166534', // primary text — deep sky ink
  mid: '#0d9488', // mid sky — circles, axes
  teal: '#0e7490', // captions, arcs, secondary structure
  amber: '#d97706', // hypotenuses, motion arrows, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // centres / midpoints / right angles
  green: '#16a34a', // verdicts, bisectors, structure strokes
  panel: '#fef3c7', // sky tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#fcd34d', // light separators (bar fills)
  faint: '#5eead4', // faint dots, grids
  white: '#ffffff',
  paper: '#ffedd5',
}
const f71 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo71 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo71Txt = (
  x: number, y: number, s: string,
  size = 13, color = c71.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f71}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
  parts.push(geo71Txt(302.6, 93.7, 'D', 12.5, c71.ink))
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
  parts.push(geo71Txt(305.1, 225.2, 'O', 12.5, c71.red, 'end'))
  parts.push(geo71Txt(382, 230, '73.74°', 12, c71.red))
  parts.push(geo71Txt(255.0, 229.9, '106.26°', 12, c71.red))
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
  parts.push(geo71Txt(388.4, 152.6, 'r = 5', 11.5, c71.ink))
  parts.push(geo71Txt(244.7, 140.5, 'r = 5', 11.5, c71.ink))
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
  parts.push(geo71Txt(389.5, 255.3, 'the sweep: d shrinks, c grows', 11.5, c71.amber, 'start'))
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

/* ================================================================== */
/* lesson 7.2 — from docs/research/geo-ch07-wip/part-geo702.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — violet family,      */
/* the angles-in-a-circle seat of the circle-theorem chapter)          */
/* ------------------------------------------------------------------ */
const c72 = {
  ink: '#14532d', // primary text — deep violet ink
  mid: '#d97706', // mid violet — circles, axes
  teal: '#0f766e', // captions, arcs, secondary structure
  amber: '#d97706', // hypotenuses, motion arrows, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // centres / midpoints / right angles
  green: '#16a34a', // verdicts, bisectors, structure strokes
  panel: '#ffedd5', // violet tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#fcd34d', // light separators (bar fills)
  faint: '#fcd34d', // faint dots, grids
  white: '#ffffff',
  paper: '#ffedd5',
}
const f72 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo72 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo72Txt = (
  x: number, y: number, s: string,
  size = 13, color = c72.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f72}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
  parts.push(geo72Txt(272.0, 203.0, 'r = 5', 11.5, c72.amber))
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
  parts.push(geo72Txt(257.0, 238.7, 'O', 12.5, c72.red))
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
  parts.push(geo72Txt(321.4, 226.2, '125°', 12, c72.red))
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
  parts.push(geo72Txt(308.7, 378.5, 'D', 12.5, c72.ink))
  parts.push(geo72Txt(343.9, 97.1, '70°', 12, c72.red))
  parts.push(geo72Txt(379, 123.2, '100°', 12, c72.red))
  parts.push(geo72Txt(340.2, 324.8, '110°', 12, c72.red))
  parts.push(geo72Txt(339.2, 342, '80°', 12, c72.red))
  parts.push(geo72Txt(378.8, 53.4, '40°', 11, c72.teal))
  parts.push(geo72Txt(495.3, 245.9, '120°', 11, c72.teal))
  parts.push(geo72Txt(349.9, 390.0, '20°', 11, c72.teal))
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
  parts.push(geo72Txt(321.4, 236.2, '125°', 12, c72.red))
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
  parts.push(geo72Txt(350.5, 234.0, '132°', 12, c72.red))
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

/* ================================================================== */
/* lesson 7.3 — from docs/research/geo-ch07-wip/part-geo703.ts            */
/* ================================================================== */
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
  `<text x="${x}" y="${y}" font-family="${f73}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
    parts.push(geo73Line(P[0] - 20 * u[0], P[1] - 20 * u[1], P[0] + (s1.tFar + 26) * u[0], P[1] + (s1.tFar + 26) * u[1], c73.faint, 2, '6 5'))
    parts.push(geo73Dot(s1.near[0], s1.near[1], c73.ink, 3.6))
    parts.push(geo73Dot(s1.far[0], s1.far[1], c73.ink, 3.6))
  }
  {
    const rad = (232 * Math.PI) / 180
    const u: [number, number] = [Math.cos(rad), Math.sin(rad)]
    parts.push(geo73Line(P[0] - 20 * u[0], P[1] - 20 * u[1], P[0] + (s2.tFar + 26) * u[0], P[1] + (s2.tFar + 26) * u[1], c73.teal, 2, '6 5'))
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
  parts.push(geo73Txt(234.9, 139.0, '90°', 11.5, c73.ink))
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
  parts.push(geo73Txt(336.3, 229.2, '40°', 11.5, c73.red))
  parts.push(geo73Dot(O[0], O[1], c73.red, 4))
  parts.push(geo73Dot(A[0], A[1], c73.ink, 4))
  parts.push(geo73Dot(B[0], B[1], c73.ink, 4))
  parts.push(geo73Dot(C[0], C[1], c73.green, 4))
  parts.push(geo73Dot(D[0], D[1], c73.red, 4))
  parts.push(geo73Txt(216, 224, 'O', 12, c73.red, 'end'))
  parts.push(geo73Txt(360, 262, 'A', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(202.9, 93.1, 'B', 12.5, c73.ink, 'start'))
  parts.push(geo73Txt(96, 296, 'C', 12.5, c73.green, 'end'))
  parts.push(geo73Txt(346, 168, 'D', 12.5, c73.red, 'start'))
  parts.push(geo73Txt(381, 120, 'true tangent', 11.5, c73.green, 'start'))
  parts.push(geo73Txt(250, 76, 'false line: cuts again', 11.5, c73.red, 'start'))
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
  parts.push(geo73Txt(297.2, 210.0, '120°', 12, c73.red))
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
  parts.push(geo73Txt(278.7, 191.9, '6', 12.5, c73.green))
  parts.push(geo73Txt(337.9, 207.8, '12', 12.5, c73.ink))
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
  parts.push(geo73Txt(260.2, 208.6, '130°', 12.5, c73.red))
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

/* ================================================================== */
/* lesson 7.4 — from docs/research/geo-ch07-wip/part-geo704.ts            */
/* ================================================================== */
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
  `<text x="${x}" y="${y}" font-family="${f74}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
  parts.push(geo74Txt(390.4, 191.9, '3', 12.5, c74.ink, 'start', '700'))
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
  parts.push(geo74Txt(392, 152, 'C', 12.5, c74.ink, 'start'), geo74Txt(297.0, 309.0, 'D', 12.5, c74.ink, 'middle'))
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
  parts.push(geo74Txt(376.0, 197.2, '3', 12, c74.ink, 'start', '700'))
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

/* ================================================================== */
/* lesson 7.5 — from docs/research/geo-ch07-wip/part-geo705.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — fuchsia family,     */
/* hue-shifted to the power-of-a-point seat of the circle chapter)     */
/* ------------------------------------------------------------------ */
const c75 = {
  ink: '#14532d', // primary text — deep fuchsia ink
  mid: '#d97706', // mid fuchsia — circles, axes
  teal: '#0f766e', // captions, light strokes, secondary structure
  amber: '#d97706', // tangents, motion arrows, connectors
  orange: '#ea580c', // secants, ticks, highlights, key values
  red: '#dc2626', // centres / marked points / right angles
  green: '#16a34a', // structure strokes — bisectors, verdicts, the radical axis
  panel: '#fef3c7', // fuchsia tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#fcd34d', // light separators (bar fills)
  faint: '#5eead4', // faint dots, grids
  white: '#ffffff',
  paper: '#fffdf5',
}
const f75 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo75 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo75Txt = (
  x: number, y: number, s: string,
  size = 13, color = c75.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f75}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
  parts.push(geo75Txt(216, 266, 'same segment', 12, c75.green, 'middle'))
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
  parts.push(geo75Txt(339.0, 236.3, 'd = 5 → pow = 0', 12, c75.green, 'middle'))
  parts.push(geo75Txt(508, 148, 'd = 13 → pow = +144', 12, c75.red, 'middle'))
  parts.push(geo75Txt(208, 58, 'T', 12, c75.amber, 'middle'))
  parts.push(geo75Txt(400, 96, 'PT = √144 = 12', 12, c75.amber, 'middle'))
  parts.push(geo75Txt(320, 344, 'inside d &lt; r → pow &lt; 0 · on d = r → pow = 0 · outside d > r → pow > 0', 12.5, c75.teal, 'middle'))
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
  parts.push(geo75Txt(320.2, 343.5, 'a whole line of equal power — the doorstep, deferred to the Coordinate re-read', 12.5, c75.teal, 'middle'))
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
  parts.push(geo75Txt(379.5, 196.2, 'PT = 6', 12, c75.amber, 'start'))
  parts.push(geo75Txt(172, 253, 'O', 12, c75.red, 'end'))
  parts.push(geo75Txt(110, 130, 'r = 8', 11.5, c75.teal, 'middle'))
  parts.push(geo75Txt(327.4, 250.5, 'd = 10', 11.5, c75.teal, 'middle'))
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

/* ================================================================== */
/* lesson 7.6 — from docs/research/geo-ch07-wip/part-geo706.ts            */
/* ================================================================== */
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
  `<text x="${x}" y="${y}" font-family="${f76}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
  parts.push(geo76Txt(404, 228, 'A (0°)', 12, c76.ink, 'start'))
  parts.push(geo76Txt(383, 158, 'B (30°)', 12, c76.ink, 'start'))
  parts.push(geo76Txt(240, 74, 'C (90°)', 12, c76.ink, 'middle'))
  parts.push(geo76Txt(331, 390, 'D (−60°)', 12, c76.ink, 'start'))
  parts.push(geo76Txt(383.0, 174, 'AB = 2 sin 15°', 12, c76.teal, 'start'))
  parts.push(geo76Txt(330, 106, 'BC = 2 sin 30° = 1', 12, c76.green, 'start'))
  parts.push(geo76Txt(208, 262, 'CD = 2 sin 75°', 12, c76.teal, 'end'))
  parts.push(geo76Txt(367.0, 330.3, 'DA = 2 sin 30° = 1', 12, c76.green, 'start'))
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
  parts.push(geo76Txt(470, 396, '√3 ≈ 1.7320508 &lt; 2 — STRICT', 12.5, c76.red, 'middle', '700'))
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
  parts.push(geo76Txt(225.0, 178.6, 'd', 12.5, c76.amber, 'middle', '700'))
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
  parts.push(geo76Txt(341.5, 221.9, 'BC = 4', 12, c76.teal, 'start'))
  parts.push(geo76Txt(242.25, 115, 'CD = 3', 12, c76.teal, 'middle'))
  parts.push(geo76Txt(94, 208, 'DA = 5', 12, c76.teal, 'end'))
  parts.push(geo76Txt(205, 205, 'AC ≈ 6.3971', 12, c76.amber, 'middle'))
  parts.push(geo76Txt(370, 172.5, 'BD ≈ 5.9402', 12, c76.orange, 'end'))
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
  parts.push(geo76Txt(360, 272, '21.9317122 &lt; 25', 12.5, c76.red, 'start'))
  parts.push(geo76Txt(360, 300, 'equality iff cyclic', 12.5, c76.teal, 'start'))
  parts.push(geo76Txt(240, 320, 'the 60° flex: √37 · √13 = √481 ≈ 21.9317122 &lt; 25', 12, c76.teal, 'middle'))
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
      text: 'The inequality makes Ptolemy a CYCLICITY TEST, the partner to Lesson 7.4\u2019s opposite-angle test: compute the two readings; if they come out equal, the quadrilateral is cyclic; if the diagonal product comes out strictly less, it is not — and no quadrilateral can ever make the diagonal product come out GREATER. Watch the test work on a parallelogram: a $3 \\times 4$ rectangle (cyclic) reads $25 = 16 + 9$: equality. Flex the same four sides to a $60^\\circ$ parallelogram: the engine measures diagonals $\\sqrt{37} \\approx 6.0827625$ and $\\sqrt{13} \\approx 3.6055513$, product $\\sqrt{481} \\approx 21.9317122 &lt; 25$ — strictly less, so not cyclic, exactly as 7.4 promised (a parallelogram is cyclic iff it is a rectangle). The engine\u2019s brute sweep makes the converse just as solid: among all quadrilaterals with given four sides, the cyclic one is the unique equality case — the unique maximiser of the diagonal product, the sibling of 7.4\u2019s maximality theorem for area.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Ptolemy\u2019s inequality (every quadrilateral)',
      text: 'For any four points $A$, $B$, $C$, $D$: $AC \\cdot BD \\leq AB \\cdot CD + BC \\cdot DA$, with equality if and only if the four points are concyclic (or collinear) in cyclic order. The witnesses: square $2 = 2$ (equality, cyclic); $60^\\circ$ rhombus $\\sqrt{3} \\approx 1.7320508 < 2$ and at side 5: $25\\sqrt{3} \\approx 43.3012702 < 50$ (strict, not cyclic); $3 \\times 4$ rectangle $25 = 16 + 9$ (equality) against its $60^\\circ$ flex $\\sqrt{481} \\approx 21.9317122 &lt; 25$ (strict). Engine audit: 2000 random quadrilaterals strictly below, 2000 concyclic quadruples exactly equal, zero violations.',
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
      note: 'equality iff the four points are concyclic (cyclic order) — witnesses: 60° rhombus √3 ≈ 1.7320508 &lt; 2 (side 1) and 25√3 ≈ 43.3012702 < 50 (side 5); the 3×4 flex √481 ≈ 21.9317122 &lt; 25; engine sweep 2000/2000 strict, 2000/2000 cyclic equalities',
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
        { term: 'Ptolemy\u2019s inequality', def: 'For ANY four points: $AC \\cdot BD \\leq AB \\cdot CD + BC \\cdot DA$, with equality iff concyclic in cyclic order — the maximal case. Witnesses: the $60^\\circ$ rhombus $\\sqrt{3} \\approx 1.7320508 < 2$; its side-5 cousin $25\\sqrt{3} \\approx 43.3012702 < 50$; the flexed $3\\times4$ parallelogram $\\sqrt{481} \\approx 21.9317122 &lt; 25$.' },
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
            '√3 ≈ 1.7320508 &lt; 2, strictly less: the 60° flex is not cyclic — equality would force the square',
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
                'Ptolemy\u2019s inequality: $AC \\cdot BD = \\sqrt{37} \\cdot \\sqrt{13} = \\sqrt{481} \\approx 21.9317122$ against $AB \\cdot CD + BC \\cdot DA = 4 \\cdot 4 + 3 \\cdot 3 = 25$: $21.9317122 &lt; 25$, STRICTLY less.',
                'Verdict: not cyclic (a parallelogram is cyclic iff it is a rectangle); the same four sides as the 3×4 rectangle — which reads $25 = 16 + 9$ with equality — lose about 3.07 units of diagonal product in the flex.',
              ],
              answer: 'AC·BD = √481 ≈ 21.9317122 &lt; 25, strictly — the 60° flex is not cyclic',
              figures: [
                {
                  caption: 'The flex drill for Exercise 12: the 3×4 parallelogram at 60° with diagonals √37 ≈ 6.0828 and √13 ≈ 3.6056 — product √481 ≈ 21.9317122 &lt; 25, against the cyclic rectangle\u2019s 25 = 25.',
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
                'Ptolemy\u2019s inequality: $AC \\cdot BD = \\sqrt{37} \\cdot \\sqrt{13} = \\sqrt{481} \\approx 21.9317122$ against $AB \\cdot CD + BC \\cdot DA = 16 + 9 = 25$: $21.9317122 &lt; 25$, STRICTLY less — the quadrilateral is NOT cyclic.',
                'The re-flex: the same four sides 4, 3, 4, 3 laid out as the 3×4 RECTANGLE have both diagonals equal to 5, and Ptolemy reads $5 \\cdot 5 = 25 = 16 + 9$ — EQUALITY, because the rectangle is cyclic.',
                'The conclusion, in full: the diagonal product 21.9317122 &lt; 25 convicts the 60° flex; the maximal flex (the cyclic one) restores equality — Ptolemy\u2019s inequality with equality iff cyclic, witnessed on one pair of quadrilaterals that share their sides.',
              ],
              answer: 'AC·BD ≈ 21.9317122 &lt; 25 = AB·CD + BC·DA, strictly: not cyclic; the 3×4 rectangle re-flex restores 25 = 25 — equality iff cyclic',
            },
          ],
        },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

/* ================================================================== */
/* lesson 7.7 — from docs/research/geo-ch07-wip/part-geo707.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — orange hues,        */
/* the tangent-family seat of ch.7: burnt orange ink on warm paper)    */
/* ------------------------------------------------------------------ */
const c77 = {
  ink: '#7c2d12', // primary text — deep burnt-orange ink
  mid: '#c2410c', // mid orange — circle strokes, axes
  teal: '#9a3412', // rust — captions, helper strokes, secondary structure
  amber: '#d97706', // connectors, belt, motion
  orange: '#ea580c', // accent — key values, highlights
  red: '#dc2626', // marked points — centres of similitude
  green: '#16a34a', // structure strokes — the tangents themselves
  panel: '#ffedd5', // orange tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#fed7aa', // light separators (bar fills)
  faint: '#fdba74', // faint dots, grids, ghost strokes
  white: '#ffffff',
  paper: '#fff7ed',
}
const f77 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo77 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo77Txt = (
  x: number, y: number, s: string,
  size = 12, color = c77.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f77}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo77Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c77.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo77Dot = (x: number, y: number, color = c77.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo77Circle = (
  cx: number, cy: number, r: number,
  color = c77.mid, w = 2.6, fill = c77.panel, fillOp = 0.5, dash = '',
): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo77Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** arc on a circle (screen coords: 0 = east, positive angles run downward) */
const geo77Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2.4, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const sweep = a1 > a0 ? 1 : 0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** right-angle mark at corner c between unit directions u and v */
const geo77RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 12, color = c77.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

type P77 = [number, number]

/**
 * The exact common tangents of circle 1 (radius r1, centre (0,0)) and
 * circle 2 (radius r2, centre (d,0)): a line {n·X = c} is tangent to both
 * exactly when |n| = 1, |c| = r1 and |n·(d,0) − c| = r2. Returns the contact
 * pair {a on circle 1, b on circle 2} for every common tangent line.
 */
const geo77Tangents = (r1: number, r2: number, d: number): Array<{ a: P77; b: P77 }> => {
  const out: Array<{ a: P77; b: P77 }> = []
  const seen = new Set<string>()
  for (const c of [r1, -r1]) for (const s of [1, -1]) {
    const mx = (c + s * r2) / d
    if (Math.abs(mx) > 1 + 1e-12) continue
    const my2 = 1 - mx * mx
    for (const my of my2 <= 1e-12 ? [0] : [Math.sqrt(my2), -Math.sqrt(my2)]) {
      let nx = mx, ny = my, cc = c
      if (cc < 0) { nx = -nx; ny = -ny; cc = -cc }
      const key = `${nx.toFixed(9)}|${ny.toFixed(9)}|${cc.toFixed(9)}`
      if (seen.has(key)) continue
      seen.add(key)
      const a: P77 = [nx * cc, ny * cc]
      const b: P77 = [d - nx * (nx * d - cc), -ny * (nx * d - cc)]
      out.push({ a, b })
    }
  }
  return out
}

/** pick the DIRECT pair (contacts on the same side) and its upper member */
const geo77Direct = (r1: number, r2: number, d: number): Array<{ a: P77; b: P77 }> =>
  geo77Tangents(r1, r2, d).filter((t) => t.a[1] * t.b[1] > 0)

/** pick the TRANSVERSE pair (contacts on opposite sides), upper member first */
const geo77Transverse = (r1: number, r2: number, d: number): Array<{ a: P77; b: P77 }> =>
  geo77Tangents(r1, r2, d).filter((t) => t.a[1] * t.b[1] < 0)

/* main seat: witness pair r1 = 3 at O1, r2 = 1 at O2, d = 10, at 30 px/unit */
const U77 = 30, OX77 = 100, OY77 = 260
const px77 = (x: number): number => OX77 + x * U77
const py77 = (y: number): number => OY77 - y * U77
const W1 = { r: 3, d: 10 } // witness radii and separation (r2 = 1)

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the census panel: five positions, 4/3/2/1/0        */
/* ------------------------------------------------------------------ */
const geo77Census = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(450, 20, 'THE COMMON-TANGENT CENSUS — COUNT BY RELATIVE POSITION', 13, c77.ink, 'middle', '700'))
  const panels: Array<{ name: string; d: number; count: string; cond: string }> = [
    { name: 'disjoint', d: 10, count: 'FOUR tangents', cond: 'd beyond r₁ + r₂' },
    { name: 'external touch', d: 4.5, count: 'THREE tangents', cond: 'd equals r₁ + r₂' },
    { name: 'intersecting', d: 3.5, count: 'TWO tangents', cond: 'd between 1.5 and 4.5' },
    { name: 'internal touch', d: 1.5, count: 'ONE tangent', cond: 'd equals r₁ − r₂' },
    { name: 'nested', d: 1, count: 'ZERO tangents', cond: 'd under r₁ − r₂' },
  ]
  const u = 8, r1 = 3, r2 = 1.5, oy = 100
  panels.forEach((p, k) => {
    const off = 8 + k * 180
    const o1x = off + 30, o2x = off + 30 + p.d * u
    parts.push(geo77Txt(off + 84, 44, p.name, 11, c77.teal, 'middle', '700'))
    parts.push(geo77Line(off + 6, oy, off + 162, oy, c77.faint, 1.2, '2 5'))
    parts.push(geo77Circle(o1x, oy, r1 * u, c77.mid, 2.2))
    parts.push(geo77Circle(o2x, oy, r2 * u, c77.orange, 2))
    if (p.name === 'nested') parts.push(geo77Circle(o2x, oy, r2 * u, c77.orange, 2, c77.white, 0))
    const tang = geo77Tangents(r1, r2, p.d)
    for (const t of tang) {
      const ax = o1x + t.a[0] * u, ay = oy - t.a[1] * u
      const bx = o1x + t.b[0] * u, by = oy - t.b[1] * u
      if (Math.hypot(bx - ax, by - ay) < 0.6) {
        parts.push(geo77Line(ax, ay - r1 * u, ax, ay + r1 * u, c77.green, 1.8))
      } else {
        const L = Math.hypot(bx - ax, by - ay), e = 0.22
        const ux = (bx - ax) / L, uy = (by - ay) / L
        parts.push(geo77Line(ax - e * L * ux, ay - e * L * uy, bx + e * L * ux, by + e * L * uy, c77.green, 1.8))
      }
    }
    parts.push(geo77Txt(off + 84, 178, p.count, 12, c77.ink, 'middle', '700'))
    parts.push(geo77Txt(off + 84, 196, p.cond, 11, c77.teal))
  })
  parts.push(geo77Txt(450, 220, 'one witness family (r₁ = 3, r₂ = 1.5) slid through all five positions', 11.5, c77.teal))
  return geo77Svg(900, 232, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the direct tangents and the √96 shift triangle     */
/* ------------------------------------------------------------------ */
const geo77DirectFig = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE DIRECT COMMON TANGENTS — WITNESS r₁ = 3, r₂ = 1, d = 10', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(70, 260, 580, 260, c77.faint, 1.4))
  parts.push(geo77Line(px77(up.a[0]) - 23.5, py77(up.a[1]) - 4.8, 550, 260, c77.green, 2.4))
  parts.push(geo77Line(px77(up.a[0]) - 23.5, py77(-up.a[1]) + 4.8, 550, 260, c77.green, 2.4))
  parts.push(geo77Line(92.4, 197.1, 439.2, 269.4, c77.teal, 1.8, '6 5'))
  parts.push(geo77Line(px77(0), py77(0), px77(0.4), py77(1.9596), c77.ink, 1.8))
  const fx = px77(0.4), fy = py77(1.9596)
  parts.push(geo77RA(fx, fy, -0.2, 0.98, 0.98, 0.2, 12, c77.ink))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(550, 260, c77.red, 5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(fx, fy, c77.teal, 3.6))
  parts.push(geo77Txt(250, 254, 'd = 10', 11.5, c77.ink))
  parts.push(geo77Txt(94, 188, '2', 12, c77.orange, 'end', '700'))
  parts.push(geo77Txt(520, 318, '√96 = 4√6 ≈ 9.7979590', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(80, 376, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 306, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(556, 250, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(112, 162, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 224, 'C₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(112, 366, 'C₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 302, 'C₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(120, 196, 'F', 12, c77.teal, 'start', '700'))
  parts.push(geo77Txt(320, 448, 'slide the tangent toward O₂ until it passes through the centre', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'right triangle O₁FO₂: legs r₁ − r₂ = 2 and √96 = 4√6 ≈ 9.7979590, hypotenuse d = 10', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the transverse tangents and the √84 helper         */
/* ------------------------------------------------------------------ */
const geo77TransverseFig = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE TRANSVERSE COMMON TANGENTS — WITNESS r₁ = 3, r₂ = 1, d = 10', 13, c77.ink, 'middle', '700'))
  const tra = geo77Transverse(3, 1, 10)
  const up = tra.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(70, 260, 580, 260, c77.faint, 1.4))
  parts.push(geo77Line(114, 167.9, 410, 297.1, c77.green, 2.4))
  parts.push(geo77Line(114, 352.1, 410, 222.9, c77.green, 2.4))
  parts.push(geo77Line(129.7, 142, 422, 269.6, c77.teal, 1.8, '6 5'))
  parts.push(geo77Line(px77(0), py77(0), px77(1.6), py77(3.6661), c77.ink, 1.8))
  const fx = px77(1.6), fy = py77(3.6661)
  parts.push(geo77RA(fx, fy, -0.4, 0.9165, 0.9165, 0.4, 12, c77.ink))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(325, 260, c77.red, 5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(fx, fy, c77.teal, 3.6))
  parts.push(geo77Txt(250, 254, 'd = 10', 11.5, c77.ink))
  parts.push(geo77Txt(84, 188, '4', 12, c77.orange, 'end', '700'))
  parts.push(geo77Txt(516, 288, '√84 = 2√21 ≈ 9.1651514', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(80, 376, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 306, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(325, 244, 'I', 12.5, c77.red, 'middle', '700'))
  parts.push(geo77Txt(126, 164, 'T₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(420, 312, 'T₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(130, 366, 'T₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(398, 216, 'T₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(156, 146, 'F′', 12, c77.teal, 'start', '700'))
  parts.push(geo77Txt(320, 448, 'slide the tangent until it passes through O₂: the helper sits r₁ + r₂ from O₁', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'right triangle O₁F′O₂: legs r₁ + r₂ = 4 and √84 = 2√21 ≈ 9.1651514, hypotenuse d = 10', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the external centre E: both direct tangents meet   */
/* ------------------------------------------------------------------ */
const geo77External = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE EXTERNAL CENTRE OF SIMILITUDE — BOTH DIRECT TANGENTS PASS THROUGH E', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(70, 260, 600, 260, c77.faint, 1.4))
  parts.push(geo77Line(px77(up.a[0]) - 23.5, py77(up.a[1]) - 4.8, 563.7, 262.8, c77.green, 2.4))
  parts.push(geo77Line(px77(up.a[0]) - 23.5, py77(-up.a[1]) + 4.8, 563.7, 257.2, c77.green, 2.4))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(550, 260, c77.red, 5.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.4))
  parts.push(geo77Txt(250, 244, 'EO₁ = 15', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(475, 240, 'EO₂ = 5', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(250, 276, 'd = 10', 11.5, c77.ink))
  parts.push(geo77Txt(100, 200, 'r₁ = 3', 11.5, c77.ink))
  parts.push(geo77Txt(400, 252, 'r₂ = 1', 11.5, c77.ink))
  parts.push(geo77Txt(80, 376, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 306, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(556, 250, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(112, 162, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 224, 'C₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(112, 366, 'C₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 302, 'C₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(320, 448, 'E divides O₁O₂ externally in the ratio of the radii — beyond the smaller circle', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'EO₁ : EO₂ = 15 : 5 = 3 : 1 = r₁ : r₂, and EO₁ − EO₂ = 15 − 5 = 10 = d', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the internal centre I: both transverse tangents    */
/* ------------------------------------------------------------------ */
const geo77Internal = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE INTERNAL CENTRE OF SIMILITUDE — BOTH TRANSVERSE TANGENTS PASS THROUGH I', 13, c77.ink, 'middle', '700'))
  const tra = geo77Transverse(3, 1, 10)
  const up = tra.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(70, 260, 580, 260, c77.faint, 1.4))
  parts.push(geo77Line(114, 167.9, 410, 297.1, c77.green, 2.4))
  parts.push(geo77Line(114, 352.1, 410, 222.9, c77.green, 2.4))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(325, 260, c77.red, 5.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.4))
  parts.push(geo77Txt(212, 240, 'IO₁ = 7.5', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(356, 228, 'IO₂ = 2.5', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(212, 280, 'd = 10', 11.5, c77.ink))
  parts.push(geo77Txt(100, 200, 'r₁ = 3', 11.5, c77.ink))
  parts.push(geo77Txt(400, 252, 'r₂ = 1', 11.5, c77.ink))
  parts.push(geo77Txt(86, 372, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 306, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(325, 244, 'I', 12.5, c77.red, 'middle', '700'))
  parts.push(geo77Txt(126, 164, 'T₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(420, 312, 'T₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(130, 366, 'T₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(398, 216, 'T₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(320, 448, 'I divides O₁O₂ internally in the ratio of the radii — between the centres', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'IO₁ : IO₂ = 7.5 : 2.5 = 3 : 1 = r₁ : r₂, and IO₁ + IO₂ = 7.5 + 2.5 = 10 = d', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the homothety at E with scale 1/3                  */
/* ------------------------------------------------------------------ */
const geo77Homothety = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE HOMOTHETY AT E — SCALE r₂/r₁ = 1/3 MAPS CIRCLE 1 ONTO CIRCLE 2', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.green, 3))
  parts.push(geo77Line(550, 260, 98.4, 167.8, c77.amber, 1.8, '7 5'))
  parts.push(geo77Line(550, 260, 98.4, 352.2, c77.amber, 1.8, '7 5'))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.green, 4.5))
  parts.push(geo77Dot(550, 260, c77.red, 5.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.ink, 3.6))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.ink, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.6))
  parts.push(geo77Txt(478, 230, '×1/3', 12, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(100, 200, 'r₁ = 3', 11.5, c77.ink))
  parts.push(geo77Txt(400, 252, 'r₂ = 1', 11.5, c77.green))
  parts.push(geo77Txt(80, 376, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(416, 318, 'O₂ = image', 11.5, c77.green, 'start', '700'))
  parts.push(geo77Txt(556, 250, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(112, 162, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 224, 'C₂', 12, c77.green, 'start'))
  parts.push(geo77Txt(112, 366, 'C₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 302, 'C₂′', 12, c77.green, 'start'))
  parts.push(geo77Txt(320, 448, 'every ray from E maps circle 1 onto circle 2; the tangents through E map to themselves', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'EO₂ = EO₁/3: 5 = 15/3 — the centres, the contact points, every point at scale 1/3', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the anti-homothety at I with scale −1/3            */
/* ------------------------------------------------------------------ */
const geo77Anti = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE ANTI-HOMOTHETY AT I — SCALE −1/3, THE HALF-TURN FOLDED IN', 13, c77.ink, 'middle', '700'))
  const tra = geo77Transverse(3, 1, 10)
  const up = tra.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.green, 3))
  parts.push(geo77Line(114, 167.9, 406.3, 295.5, c77.amber, 1.8, '7 5'))
  parts.push(geo77Line(114, 352.1, 406.3, 224.5, c77.amber, 1.8, '7 5'))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.green, 4.5))
  parts.push(geo77Dot(325, 260, c77.red, 5.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.ink, 3.6))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.ink, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.6))
  parts.push(geo77Txt(325, 214, '×(−1/3)', 12, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(100, 200, 'r₁ = 3', 11.5, c77.ink))
  parts.push(geo77Txt(400, 252, 'r₂ = 1', 11.5, c77.green))
  parts.push(geo77Txt(86, 372, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(448, 284, 'O₂ = image', 11.5, c77.green, 'start', '700'))
  parts.push(geo77Txt(325, 244, 'I', 12.5, c77.red, 'middle', '700'))
  parts.push(geo77Txt(126, 164, 'T₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(420, 312, 'T₂', 12, c77.green, 'start'))
  parts.push(geo77Txt(130, 366, 'T₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(398, 216, 'T₂′', 12, c77.green, 'start'))
  parts.push(geo77Txt(320, 448, 'the scale is NEGATIVE: each ray maps circle 1 onto circle 2 through the half-turn at I', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'IO₂ = IO₁/3 with direction reversed: 2.5 = 7.5/3 on the far side — the anti-homothety', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the open belt around both circles                  */
/* ------------------------------------------------------------------ */
const geo77Belt = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'THE OPEN BELT — 2 TANGENT SEGMENTS + 2 WRAP ARCS', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  const aDeg = 78.4630410
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(px77(up.a[0]), py77(up.a[1]), px77(up.b[0]), py77(up.b[1]), c77.amber, 3))
  parts.push(geo77Line(px77(up.a[0]), py77(-up.a[1]), px77(up.b[0]), py77(-up.b[1]), c77.amber, 3))
  parts.push(geo77Arc(px77(10), py77(0), 30, (-aDeg * Math.PI) / 180, (aDeg * Math.PI) / 180, c77.amber, 3))
  parts.push(geo77Arc(px77(0), py77(0), 90, (aDeg * Math.PI) / 180, ((360 - aDeg) * Math.PI) / 180, c77.amber, 3))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.ink, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.ink, 3.4))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.ink, 3.4))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.ink, 3.4))
  parts.push(geo77Txt(262, 226, '√96 ≈ 9.7980', 11.5, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(262, 310, '√96 ≈ 9.7980', 11.5, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(58, 260, 'wrap 10.6329', 11.5, c77.teal, 'middle', '700'))
  parts.push(geo77Txt(474, 260, 'wrap 2.7389', 11.5, c77.teal, 'middle', '700'))
  parts.push(geo77Txt(100, 200, 'r₁ = 3', 11.5, c77.ink))
  parts.push(geo77Txt(400, 252, 'r₂ = 1', 11.5, c77.ink))
  parts.push(geo77Txt(80, 376, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 306, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(112, 162, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 224, 'C₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(112, 366, 'C₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 302, 'C₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(320, 448, 'open belt ≈ 32.9677202', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(320, 464, '2 × 9.7980 + 10.6329 + 2.7389 = 32.9677; the crossed belt = 34.1888', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — tangent lengths from E (the 7.3 law, twice)        */
/* ------------------------------------------------------------------ */
const geo77TanFromE = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'TANGENT LENGTHS FROM E — THE 7.3 LAW ACROSS TWO CIRCLES', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), py77(0), 90, c77.mid, 2.6))
  parts.push(geo77Circle(px77(10), py77(0), 30, c77.orange, 2.4))
  parts.push(geo77Line(94.5, 167, 550, 260, c77.faint, 1.6))
  parts.push(geo77Line(94.5, 353, 550, 260, c77.faint, 1.6))
  parts.push(geo77Line(550, 260, px77(up.a[0]), py77(up.a[1]), c77.green, 3.4))
  parts.push(geo77Line(550, 260, px77(up.a[0]), py77(-up.a[1]), c77.green, 3.4))
  parts.push(geo77Dot(px77(0), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), py77(0), c77.ink, 4.5))
  parts.push(geo77Dot(550, 260, c77.red, 5.5))
  parts.push(geo77Dot(px77(up.a[0]), py77(up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.a[0]), py77(-up.a[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(up.b[1]), c77.green, 3.6))
  parts.push(geo77Dot(px77(up.b[0]), py77(-up.b[1]), c77.green, 3.6))
  parts.push(geo77Txt(262, 150, '|EC₁| = 6√6 ≈ 14.6969385', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(486, 322, '|EC₂| = 2√6 ≈ 4.8989795', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(86, 282, 'O₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(397.2, 247.5, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(556, 250, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(112, 162, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 224, 'C₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(112, 366, 'C₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(414, 302, 'C₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(320, 448, 'from E the two tangents to EACH circle are equal — the 7.3 two-tangent law, applied twice', 11, c77.teal))
  parts.push(geo77Txt(320, 464, 'and the two lengths compare as the radii do: 6√6 : 2√6 = 3 : 1 = r₁ : r₂', 11, c77.teal))
  return geo77Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the census drill (r1=5, r2=2, d=9) solved      */
/* ------------------------------------------------------------------ */
const geo77SolCensus = (aria: string): string => {
  const parts: string[] = []
  const u = 20, o1x = 150, o2x = 330, oy = 150
  parts.push(geo77Txt(320, 20, 'DRILL — r₁ = 5, r₂ = 2, d = 9: FOUR COMMON TANGENTS', 13, c77.ink, 'middle', '700'))
  parts.push(geo77Circle(o1x, oy, 100, c77.mid, 2.4))
  parts.push(geo77Circle(o2x, oy, 40, c77.orange, 2.2))
  parts.push(geo77Line(30, oy, 470, oy, c77.faint, 1.3, '2 5'))
  const tang = geo77Tangents(5, 2, 9)
  for (const t of tang) {
    const ax = o1x + t.a[0] * u, ay = oy - t.a[1] * u
    const bx = o1x + t.b[0] * u, by = oy - t.b[1] * u
    const L = Math.hypot(bx - ax, by - ay), e = 0.16
    const ux = (bx - ax) / L, uy = (by - ay) / L
    parts.push(geo77Line(ax - e * L * ux, ay - e * L * uy, bx + e * L * ux, by + e * L * uy, c77.green, 2))
    parts.push(geo77Dot(ax, ay, c77.green, 3))
    parts.push(geo77Dot(bx, by, c77.green, 3))
  }
  parts.push(geo77Dot(o1x, oy, c77.ink, 4))
  parts.push(geo77Dot(o2x, oy, c77.ink, 4))
  parts.push(geo77Txt(320, 286, 'd = 9 is beyond r₁ + r₂ = 7, so the circles are disjoint: FOUR common tangents', 11, c77.teal))
  parts.push(geo77Txt(144, 268, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(330, 176, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(174, 44, 'D₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(352, 106, 'D₂', 12, c77.ink, 'start'))
  parts.push(geo77Txt(180, 270, 'D₁′', 12, c77.ink, 'end'))
  parts.push(geo77Txt(354, 204, 'D₂′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(240, 92, 'N₁', 12, c77.ink, 'start'))
  parts.push(geo77Txt(282, 192, 'N₂', 12, c77.ink, 'end'))
  parts.push(geo77Txt(240, 220, 'N₁′', 12, c77.ink, 'start'))
  parts.push(geo77Txt(282, 116, 'N₂′', 12, c77.ink, 'end'))
  return geo77Svg(640, 300, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the √96 shift triangle built on the witness    */
/* ------------------------------------------------------------------ */
const geo77SolDirect = (aria: string): string => {
  const parts: string[] = []
  const oy = 240
  parts.push(geo77Txt(320, 20, 'DRILL — THE DIRECT SEGMENT BUILT: √96 = 4√6 ≈ 9.7979590', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  parts.push(geo77Circle(px77(0), oy, 90, c77.faint, 1.6, c77.paper, 0.6, '5 4'))
  parts.push(geo77Circle(px77(10), oy, 30, c77.faint, 1.6, c77.paper, 0.6, '5 4'))
  parts.push(geo77Line(70, oy, 580, oy, c77.faint, 1.4))
  parts.push(geo77Line(px77(up.a[0]) - 23.5, oy - 88.2 - 4.8, 550, oy, c77.green, 2.2))
  parts.push(geo77Line(92.4, 177.1, 439.2, 249.4, c77.teal, 1.8, '6 5'))
  parts.push(geo77Line(px77(0), oy, px77(0.4), oy - 58.8, c77.ink, 1.8))
  const fx = px77(0.4), fy = oy - 58.8
  parts.push(geo77RA(fx, fy, -0.2, 0.98, 0.98, 0.2, 12, c77.ink))
  parts.push(geo77Dot(px77(0), oy, c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), oy, c77.ink, 4.5))
  parts.push(geo77Dot(fx, fy, c77.teal, 3.6))
  parts.push(geo77Dot(550, oy, c77.red, 5))
  parts.push(geo77Txt(250, 234, 'd = 10', 11.5, c77.ink))
  parts.push(geo77Txt(94, 168, '2', 12, c77.orange, 'end', '700'))
  parts.push(geo77Txt(500, 290, '√96 = 4√6 ≈ 9.7979590', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(86, 262, 'O₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(400, 286, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(112, 142, 'C₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(124.4, 167.7, 'F', 12, c77.teal, 'start', '700'))
  parts.push(geo77Txt(556, 230, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(320, 400, 'the shift: slide the tangent toward O₂ until it passes through the centre', 11, c77.teal))
  parts.push(geo77Txt(320, 416, 'legs 2 and √96: 2² + 96 = 10² — Pythagoras is the whole proof', 11, c77.teal))
  return geo77Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — E and I located on the line of centres         */
/* ------------------------------------------------------------------ */
const geo77SolDivision = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo77Txt(320, 20, 'DRILL — BOTH SIMILITUDE CENTRES ON THE LINE OF CENTRES (TO SCALE)', 13, c77.ink, 'middle', '700'))
  parts.push(geo77Circle(px77(0), 150, 90, c77.faint, 1.6, c77.paper, 0.6, '5 4'))
  parts.push(geo77Circle(px77(10), 150, 30, c77.faint, 1.6, c77.paper, 0.6, '5 4'))
  parts.push(geo77Line(70, 150, 600, 150, c77.faint, 1.4))
  parts.push(geo77Dot(px77(0), 150, c77.ink, 4.5))
  parts.push(geo77Dot(px77(10), 150, c77.ink, 4.5))
  parts.push(geo77Dot(550, 150, c77.red, 5.5))
  parts.push(geo77Dot(325, 150, c77.red, 5.5))
  parts.push(geo77Txt(310, 136, 'EO₁ = 15', 11, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(475, 136, 'EO₂ = 5', 11, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(207, 268, 'IO₁ = 7.5', 11, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(385, 268, 'IO₂ = 2.5', 11, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(100, 258, 'O₁', 12, c77.ink))
  parts.push(geo77Txt(400, 196, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(556, 136, 'E', 12.5, c77.red, 'start', '700'))
  parts.push(geo77Txt(315, 172, 'I', 12.5, c77.red, 'middle', '700'))
  parts.push(geo77Txt(320, 286, 'E: external division 3 : 1 — EO₁ = 15, EO₂ = 5 (difference 10)', 11, c77.teal))
  parts.push(geo77Txt(320, 302, 'I: internal division 3 : 1 — IO₁ = 7.5, IO₂ = 2.5 (sum 10)', 11, c77.teal))
  return geo77Svg(640, 320, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the open belt assembled and summed             */
/* ------------------------------------------------------------------ */
const geo77SolBelt = (aria: string): string => {
  const parts: string[] = []
  const oy = 240
  parts.push(geo77Txt(320, 20, 'DRILL — THE OPEN BELT, ASSEMBLED AND SUMMED', 13, c77.ink, 'middle', '700'))
  const dir = geo77Direct(3, 1, 10)
  const up = dir.find((t) => t.a[1] > 0)!
  const aDeg = 78.4630410
  parts.push(geo77Circle(px77(0), oy, 90, c77.mid, 2.4))
  parts.push(geo77Circle(px77(10), oy, 30, c77.orange, 2.2))
  parts.push(geo77Line(px77(up.a[0]), oy - 88.2, px77(up.b[0]), oy - 29.4, c77.amber, 3))
  parts.push(geo77Line(px77(up.a[0]), oy + 88.2, px77(up.b[0]), oy + 29.4, c77.amber, 3))
  parts.push(geo77Arc(px77(10), oy, 30, (-aDeg * Math.PI) / 180, (aDeg * Math.PI) / 180, c77.amber, 3))
  parts.push(geo77Arc(px77(0), oy, 90, (aDeg * Math.PI) / 180, ((360 - aDeg) * Math.PI) / 180, c77.amber, 3))
  parts.push(geo77Dot(px77(0), oy, c77.ink, 4))
  parts.push(geo77Dot(px77(10), oy, c77.ink, 4))
  parts.push(geo77Txt(262, 206, '√96 ≈ 9.7980', 11.5, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(262, 290, '√96 ≈ 9.7980', 11.5, c77.amber, 'middle', '700'))
  parts.push(geo77Txt(58, 240, 'wrap 10.6329', 11.5, c77.teal, 'middle', '700'))
  parts.push(geo77Txt(474, 240, 'wrap 2.7389', 11.5, c77.teal, 'middle', '700'))
  parts.push(geo77Txt(86, 262, 'O₁', 12, c77.ink, 'end'))
  parts.push(geo77Txt(400, 286, 'O₂', 12, c77.ink))
  parts.push(geo77Txt(320, 396, '2 × 9.7979590 + 10.6329255 + 2.7388768 = 32.9677202', 11.5, c77.orange, 'middle', '700'))
  parts.push(geo77Txt(320, 412, 'the crossed belt: 2 × 9.1651514 + 4 × 3.9646263 = 34.1888082', 11, c77.teal))
  return geo77Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* lesson object                                                       */
/* ------------------------------------------------------------------ */
export const lessonGeo707: Lesson = {
  id: 'geo-common-tangents-and-centres-of-similitude',
  number: '7.7',
  title: 'Common Tangents and Centres of Similitude',
  concepts: ['common tangent', 'direct common tangent', 'transverse common tangent', 'centre of similitude', 'homothety', 'belt problem', 'touching circles'],
  objectives: [
    'Count the common tangents of two circles from their relative position: the census 4/3/2/1/0 as d falls from beyond r₁ + r₂ to under |r₁ − r₂|',
    'Compute both tangent segments from Pythagoras: √(d² − (r₁−r₂)²) for the direct pair and √(d² − (r₁+r₂)²) for the transverse pair, via the shift trick',
    'Locate the external and internal centres of similitude by dividing the line of centres externally and internally in the ratio r₁ : r₂',
    'Read the tangent family as a homothety: scale r₂/r₁ at E, scale −r₂/r₁ at I, and use the equal tangent lengths from either centre',
    'Assemble belt lengths from tangent segments plus wrap arcs, and re-read eclipses and transits as similitude configurations',
  ],
  prerequisites: ['geo-tangents-and-the-alternate-segment-theorem', 'geo-dilations-scale-factors-and-similarity-re-read'],
  sources: ['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the census                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two circles, one question: the common-tangent census' },
    {
      kind: 'para',
      text: 'One circle and one line: that was the business of Lesson 7.3, where a tangent kissed a circle once and taught us the $90^\\circ$ contact law. Two circles and a shared line is a richer affair, because now the line must satisfy TWO tangency demands at once — distance $r_1$ from the first centre, distance $r_2$ from the second — and the two demands can agree with each other in more ways than one. A common tangent of two circles is a straight line tangent to both. Draw two coins on the table and hold a ruler against both at once: the ruler can rest on top of both coins, wedged between them, or fail entirely — and which of those happens is decided by exactly one number, the gap between the centres measured against the two radii.',
    },
    {
      kind: 'para',
      text: 'Fix vocabulary before counting. A direct common tangent (also called an external common tangent) leaves both circles on the SAME side of the line — the ruler resting on top of both coins. A transverse common tangent (also called an internal common tangent) has the circles on OPPOSITE sides — the ruler wedged between the coins, touching each from a different side. The names are worth memorising through their geometry: direct tangents do not cross the segment joining the centres, while transverse tangents must cross it, because a line with the two centres on opposite sides has no choice. Every count in the census below is a count of direct plus transverse lines, and every one of them will be earned rather than asserted.',
    },
    {
      kind: 'para',
      text: 'The census itself is a short ladder, and it hangs on a single comparison: the centre distance $d$ against the sum $r_1 + r_2$ and the difference $|r_1 - r_2|$. If the circles are far apart ($d > r_1 + r_2$) a ruler can ride over both and wedge between them: four common tangents, two of each kind. If the circles touch externally ($d = r_1 + r_2$) the two transverse tangents merge into the single tangent at the shared point: three. If they overlap ($|r_1 - r_2| < d < r_1 + r_2$) no line can wedge between them, but both can still be ridden from one side: two, both direct. If they touch internally ($d = |r_1 - r_2|$) only the tangent at the shared point survives: one. And if one circle sits strictly inside the other ($d < |r_1 - r_2|$) no line can touch the inner circle without crossing the outer: zero. Figure F1 walks one witness family through all five positions so you can watch the count fall 4, 3, 2, 1, 0.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the common-tangent census. One family (r₁ = 3, r₂ = 1.5) slides through the five positions: disjoint d = 10 gives four tangents (two direct, two transverse); external touch d = 4.5 gives three; intersecting d = 3.5 gives two; internal touch d = 1.5 gives one; nested d = 1 gives none. Every drawn line is tangent to both circles at its contact points.',
      svg: geo77Census('Five panels showing the same two circles in the five relative positions: disjoint with four common tangents, externally touching with three, intersecting with two, internally touching with one, and one circle nested inside the other with none.'),
    },
    {
      kind: 'para',
      text: 'The witness pair for the whole lesson is fixed now so that every later number lands on the same drawing: circle 1 with radius $r_1 = 3$ centred at $O_1$, circle 2 with radius $r_2 = 1$ centred at $O_2$, and the centres $d = 10$ apart. Since $10 > 3 + 1 = 4$, the witness is comfortably disjoint and owns all four tangents — the roomiest seat in the census, which is why it is the one we draw. The working theme of the lesson: every quantity attached to this pair (tangent segment lengths, the two similitude centres, the homothety scales, belt lengths) is computed from exactly three numbers $3$, $1$, $10$, and every such computation below is machine-verified before the prose is allowed to print it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Common tangent, and the census in one box',
      text: 'A common tangent of two circles is a line tangent to both. Direct (external) common tangents keep both centres on the same side; transverse (internal) common tangents put the centres on opposite sides, so they cross the line of centres. The count depends only on the position: $d > r_1 + r_2$ gives four (2 direct + 2 transverse); $d = r_1 + r_2$ gives three; $|r_1 - r_2| < d < r_1 + r_2$ gives two; $d = |r_1 - r_2|$ gives one; $d < |r_1 - r_2|$ gives zero. The reasons chain: a transverse line needs the gap between the circles to exist ($d \\geq r_1 + r_2$ puts the discs in the way), and a direct line needs neither disc to swallow the other ($d \\geq |r_1 - r_2|$).',
    },
    {
      kind: 'para',
      text: 'Why should the ladder be trusted at its joints? Because each rung is a continuity claim you can feel in Figure F1. Slide the right-hand circle leftward and the two transverse tangents tilt steeper and steeper; at the moment of external contact they coincide — two lines become one, which is why the count drops by exactly one there and why the merged line stands at right angles to the line of centres. Keep sliding: inside the overlap the wedge region between the discs closes entirely and both transverse lines vanish together. Slide further and each direct tangent, which has been flattening toward the line of centres, flattens onto it at the internal touch and disappears. The census is not five unrelated facts; it is one sliding family photographed five times.',
    },
    {
      kind: 'table',
      caption: 'The tangent-count census — every row verified by exact enumeration of the tangent lines (engine check E02)',
      head: ['Position', 'Condition on d', 'Tangents', 'Breakdown', 'Witness row (r₁ = 3, r₂ = 1)'],
      rows: [
        ['disjoint', 'd > r₁ + r₂', 'four', '2 direct + 2 transverse', 'd = 10 beyond 4: four'],
        ['external touch', 'd = r₁ + r₂', 'three', '2 direct + 1 at the touch point', 'd = 4: three'],
        ['intersecting', '|r₁ − r₂| < d < r₁ + r₂', 'two', '2 direct only', 'd = 3 (between 2 and 4): two'],
        ['internal touch', 'd = |r₁ − r₂|', 'one', '1 at the touch point', 'd = 2: one'],
        ['nested', 'd < |r₁ − r₂|', 'zero', 'no common tangent exists', 'd = 1 (under 2): zero'],
      ],
    },
    {
      kind: 'para',
      text: 'The census also survives an algebraic interrogation, and the interrogation is worth watching once because it generalises. Write a line as $n \\cdot X = c$ with $n$ a unit vector: tangency to circle 1 demands $|c| = r_1$, tangency to circle 2 demands $|n \\cdot O_2 - c| = r_2$, and since $n \\cdot O_2$ telescopes to $d$ times one component of $n$, the whole system collapses to a handful of linear equations in the components of $n$. Solving them and discarding duplicates (a line and its negative describe the same line) yields exactly the census counts — four candidates survive for the disjoint witness, and the surviving lines can then each be verified at their contact points: unit normal, distance 3 from $O_1$, distance 1 from $O_2$, right angles at both feet. The lesson’s verification engine ran exactly this audit, which is why the census table can be printed without an asterisk: every row is a theorem with a certificate, not a memory item with a hope.',
    },
    {
      kind: 'para',
      text: 'Read the third row’s condition carefully, because it is written with the difference $|r_1 - r_2|$ and that absolute value is load-bearing: when circle 2 is the larger one the roles of the radii swap, and the condition survives only because of the bars. The census answers the first question any exam asks about two circles — how many common tangents? — in one comparison, before any length is computed. The next two sections compute those lengths; the two after that find where the tangents MEET, which is where the lesson turns from counting to structure.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the direct tangents                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The direct common tangents and the shift trick' },
    {
      kind: 'para',
      text: 'How long is the piece of a common tangent between its two contact points? For the direct pair there is a one-move proof that turns the question into Pythagoras, and the move is a parallel slide. Take the upper direct tangent of the witness pair, touching circle 1 at $C_1$ and circle 2 at $C_2$, and slide the whole line TOWARD the centres (perpendicularly to itself) until it passes through $O_2$, the centre of the smaller circle. The slide moves the line by exactly $r_2$, because the line started at distance $r_2$ from $O_2$ and ends up passing through it. The radii being equal-tilted, the slid line now sits at distance $r_1 - r_2$ from $O_1$ — the two original distances $r_1$ and $r_2$ were measured on the same side, and sliding toward the centres subtracts. Figure F2 draws the slid line dashed and names the foot of the perpendicular from $O_1$ as $F$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the direct tangents of the witness pair, with the shift trick made visible. Sliding the upper tangent toward O₂ until it passes through the centre leaves it at distance r₁ − r₂ = 2 from O₁: the right triangle O₁FO₂ has legs r₁ − r₂ = 2 and √96 = 4√6 ≈ 9.7979590 under hypotenuse d = 10. The direct tangents meet at E = (15, 0), beyond the smaller circle.',
      svg: geo77DirectFig('The witness pair r1 = 3 and r2 = 1 with centres ten apart: both green direct common tangents drawn meeting at the red point E, and a dashed helper line through O2 cutting the radius at F to form the right triangle with legs 2 and the square root of 96.'),
    },
    {
      kind: 'para',
      text: 'Now read the triangle $O_1 F O_2$ in Figure F2. The angle at $F$ is right (the slid line is perpendicular to the dropped perpendicular), the hypotenuse is the centre distance $|O_1 O_2| = d = 10$, and the short leg is $|O_1 F| = r_1 - r_2 = 2$. The remaining leg — the piece of the slid line from $F$ to $O_2$ — is therefore $\\sqrt{d^2 - (r_1 - r_2)^2}$, and here $\\sqrt{100 - 4} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$. But the slid line is PARALLEL to the original tangent, and parallel lines cut any transversal in proportional pieces; sliding the line by $r_2$ along the perpendicular direction does not change the length of the segment cut off between the two perpendicular feet, because $O_1 C_1$ and $O_2 C_2$ (both perpendicular to the tangent) remain the perpendicular feet after the slide. So the tangent segment $|C_1 C_2|$ equals $|F O_2|$: the direct common tangent segment of the witness pair is $\\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$.',
    },
    {
      kind: 'derivation',
      title: 'The direct common tangent segment, proved by the shift trick',
      statement: 'Claim: for two circles of radii $r_1$, $r_2$ with centres $d$ apart ($d > |r_1 - r_2|$), each direct common tangent cuts a segment of length $\\sqrt{d^2 - (r_1 - r_2)^2}$ between its contact points. On the witness pair this reads $\\sqrt{100 - 4} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$.',
      steps: [
        {
          label: 'Slide the tangent',
          formula: 'd(C_1\\text{-line},\\ O_2) = r_2 \\quad\\Longrightarrow\\quad \\text{slide by } r_2 \\text{ toward the centres}',
          explanation: 'The line starts at distance $r_2$ from $O_2$; sliding it perpendicularly to itself until it passes through $O_2$ uses up exactly that distance. Because both circles were on the same side (direct tangent), the slid line now stands at distance $r_1 - r_2$ from $O_1$.',
        },
        {
          label: 'Name the right triangle',
          formula: 'O_1F = r_1 - r_2,\\quad \\angle O_1FO_2 = 90^\\circ,\\quad O_1O_2 = d',
          explanation: 'The slid line passes through $O_2$, and $F$ is the foot of the perpendicular from $O_1$: the triangle $O_1FO_2$ is right-angled at $F$ with known hypotenuse and one leg.',
        },
        {
          label: 'Apply Pythagoras',
          formula: 'FO_2 = \\sqrt{d^2 - (r_1 - r_2)^2}',
          explanation: 'On the witness pair: $\\sqrt{10^2 - 2^2} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$. The slide did not move the feet: $O_1C_1$ and $O_2C_2$ are the SAME perpendiculars as $O_1F$ and $O_2$’s zero-length drop, so $C_1C_2$ and $FO_2$ are matching segments of parallel lines between the same two perpendiculars — equal.',
        },
        {
          label: 'Keep the certificate',
          formula: 'C_1C_2 = \\sqrt{d^2 - (r_1-r_2)^2} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590',
          explanation: 'The engine drew the upper tangent from its computed contact points $C_1 = (0.6, 2.9393877)$ and $C_2 = (10.2, 0.9797959)$ and measured $|C_1C_2| = 9.7979590$: formula and figure agree to all printed digits, and the radii meet the tangent at right angles at both contacts (dot products 0).',
        },
      ],
      result: 'Direct common tangent segment $= \\sqrt{d^2 - (r_1 - r_2)^2}$; on the witness $\\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$, earned from one slide and one right triangle.',
    },
    {
      kind: 'para',
      text: 'It is worth pausing on how the figure earns trust, because the discipline generalises to every drawing in this lesson. Figure F2 is not an artist’s impression of a shift triangle: the contact points are computed from the tangent conditions ($C_1 = (0.6, 2.9393877)$ on circle 1, $C_2 = (10.2, 0.9797959)$ on circle 2), the dashed helper is the true slid line through $O_2$, and the right-angle mark at $F$ sits where the dot products actually vanish. Measure the figure and you recover the mathematics: the contact segment spans $9.7979590$ units of the thirty-to-the-unit scale, the short leg measures exactly $2$, and the two green tangents converge at the red point labelled $E$. A reader with a ruler can audit the prose against the drawing — which is precisely the standard every figure below will be held to.',
    },
    {
      kind: 'para',
      text: 'Two by-products of the derivation are worth pocketing. First, the tangent’s TILT: the slid triangle shows the direct tangents make angle $\\arcsin\\bigl(\\tfrac{r_1 - r_2}{d}\\bigr)$ with the line of centres — for the witness, $\\arcsin(0.2) = 11.5369590^\\circ$, so the two direct tangents meet at twice that, $23.0739181^\\circ$, whenever they meet at a finite point (equal radii make the angle zero: the tangents run parallel, and the meeting point sails off to infinity). Second, the contact radius: since the contact radius is perpendicular to the tangent, it makes $90^\\circ - 11.5369590^\\circ = 78.4630410^\\circ$ with the line of centres — which is why the drawn contact point $C_1$ sits at $(0.6, 2.9393877)$, nearly on top of circle 1. Both facts get reused the moment we ask where the direct tangents meet, which is the business of Section 4.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two classic slips on the direct segment',
      text: 'FIRST, subtracting in the wrong place: the direct segment uses the DIFFERENCE $(r_1 - r_2)^2$ and the transverse uses the SUM $(r_1 + r_2)^2$ — mixing them turns the witness pair’s $4\\sqrt{6} \\approx 9.7979590$ into $2\\sqrt{21} \\approx 9.1651514$ and costs the method mark even though the arithmetic inside is flawless. The audit: the direct segment is always the LONGER of the two (subtracting less under the square root), so if your “direct” comes out shorter than your “transverse”, swap them. SECOND, forgetting the census before the formula: $\\sqrt{d^2 - (r_1 - r_2)^2}$ is real only when $d \\geq |r_1 - r_2|$, and $\\sqrt{d^2 - (r_1+r_2)^2}$ only when $d \\geq r_1 + r_2$ — the formulas do not merely fail outside those ranges, the tangents themselves cease to exist, which is exactly the census of Section 1 read algebraically.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the transverse tangents                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The transverse common tangents: threading between the circles' },
    {
      kind: 'para',
      text: 'The transverse pair repeats the shift trick with one honest change of sign, and the change is the whole story. A transverse tangent keeps the two centres on OPPOSITE sides, so when we slide it (again perpendicularly to itself) until it passes through $O_2$, the slid line moves AWAY from $O_1$ by $r_2$ instead of toward: the distance from $O_1$ grows from $r_1$ to $r_1 + r_2$. The right triangle therefore has short leg $r_1 + r_2$ rather than $r_1 - r_2$, hypotenuse $d$ as before, and the tangent segment — equal to the third leg by the same parallel-lines argument as before — is $\\sqrt{d^2 - (r_1 + r_2)^2}$. On the witness pair: $\\sqrt{100 - 16} = \\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$, slightly shorter than the direct $4\\sqrt{6} \\approx 9.7979590$ because the leg under the square root grew from 4 to 16. Figure F3 draws the pair, the dashed helper through $O_2$, and the helper triangle with legs $4$ and $\\sqrt{84}$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the transverse tangents of the witness pair. Both green tangents cross the line of centres, meeting it at I = (7.5, 0) between the circles; each upper contact pairs with a lower contact on the other circle. The dashed helper sits at distance r₁ + r₂ = 4 from O₁: the right triangle O₁F′O₂ has legs r₁ + r₂ = 4 and √84 = 2√21 ≈ 9.1651514 under hypotenuse d = 10.',
      svg: geo77TransverseFig('The witness pair r1 = 3 and r2 = 1 with centres ten apart: both green transverse common tangents crossing the centre line at the red point I, and a dashed helper line through O2 forming the right triangle with legs 4 and the square root of 84.'),
    },
    {
      kind: 'para',
      text: 'The crossing is not an accident of the drawing — it is the definition finally cashed. A transverse tangent has $O_1$ and $O_2$ on opposite sides, so the segment $O_1 O_2$ must pierce the line somewhere; the engine computed the piercing point for the upper tangent and found $x = 7.5$, exactly the internal centre of similitude that Section 5 will name $I$. The tilt also steepens, exactly as the algebra predicts: $\\arcsin\\bigl(\\tfrac{r_1 + r_2}{d}\\bigr) = \\arcsin(0.4) = 23.5781785^\\circ$, so the two transverse tangents meet at $I$ under $47.1563570^\\circ$ — a visibly wider cone than the direct pair’s $23.0739181^\\circ$, because threading between the circles is a tighter manoeuvre than riding over them. The contact radius follows the same rule as ever: $90^\\circ - 23.5781785^\\circ = 66.4218215^\\circ$ from the line of centres, which is why the upper transverse contact $T_1 = (1.2, 2.7495454)$ sits lower on circle 1 than the direct contact did.',
    },
    {
      kind: 'derivation',
      title: 'The transverse common tangent segment, by the same shift',
      statement: 'Claim: for two circles of radii $r_1$, $r_2$ with centres $d$ apart ($d \\geq r_1 + r_2$), each transverse common tangent cuts a segment of length $\\sqrt{d^2 - (r_1 + r_2)^2}$ between its contact points. On the witness pair: $\\sqrt{100 - 16} = \\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$.',
      steps: [
        {
          label: 'Slide, watching the sign',
          formula: '\\text{slide by } r_2 \\text{ until through } O_2 \\quad\\Longrightarrow\\quad d(\\text{slid line},\\ O_1) = r_1 + r_2',
          explanation: 'Opposite sides means the slide toward $O_2$ carries the line FURTHER from $O_1$: the distances add instead of subtracting. This single sign is the entire difference from the direct case.',
        },
        {
          label: 'The right triangle',
          formula: 'O_1F = r_1 + r_2,\\quad \\angle O_1FO_2 = 90^\\circ,\\quad O_1O_2 = d',
          explanation: 'On the witness pair the helper foot is $F = (1.6, 3.6660605)$: the leg $|O_1F| = 4$ sticks out beyond circle 1 (radius 3), which is why the drawn helper triangle clears the disc instead of cutting it as the direct helper did.',
        },
        {
          label: 'Pythagoras, then transfer',
          formula: 'C_1C_2 = FO_2 = \\sqrt{d^2 - (r_1 + r_2)^2} = \\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514',
          explanation: 'The feet argument runs verbatim: contact radii stay perpendicular through the slide, so the contact segment equals the helper leg. The engine measured $|C_1C_2| = 9.1651514$ off the drawn contacts $T_1 = (1.2, 2.7495454)$ and $T_2 = (9.6, -0.9165151)$ — agreement to all printed digits.',
        },
        {
          label: 'Why shorter, in one sentence',
          explanation: 'Subtracting a bigger square leaves less under the root: the transverse pair pays for threading between the circles, and the census is consistent — at $d = r_1 + r_2$ the payment is total and the segment vanishes, merging the pair into the single touch tangent.',
        },
      ],
      result: 'Transverse common tangent segment $= \\sqrt{d^2 - (r_1 + r_2)^2}$; on the witness $\\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$, the shorter thread.',
    },
    {
      kind: 'para',
      text: 'The crossing point $x = 7.5$ can be earned a second way, and the agreement is the kind of check this book trades in. The tangent line tilts at $23.5781785^\\circ$ to the centre line and passes through the contact point $T_1 = (1.2, 2.7495454)$; descending at that slope, it drops the $2.7495454$ vertical units after exactly $2.7495454/\\tan(23.5781785^\\circ) = 6.3$ horizontal units, landing at $1.2 + 6.3 = 7.5$. The same number falls out of the division formula of Section 5 before that section is even written: $\\tfrac{d\\,r_1}{r_1 + r_2} = \\tfrac{30}{4} = 7.5$. Geometry (where the line pierces the axis) and algebra (where the ratio puts the centre) agree to the digit — and the lower tangent, by mirror symmetry, pierces at the identical point, which is why the two transverse tangents form a cone with apex at $I$ rather than two unrelated crossing lines.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — count, then compute: the family (4, 1, 7)',
      steps: [
        'The circles: $r_1 = 4$, $r_2 = 1$, centres $d = 7$ apart. Census first: is $7$ beyond $r_1 + r_2 = 5$? Yes — disjoint, so FOUR common tangents, two of each kind.',
        'Direct segment: $\\sqrt{d^2 - (r_1 - r_2)^2} = \\sqrt{49 - 9} = \\sqrt{40} = 2\\sqrt{10} \\approx 6.3245553$.',
        'Transverse segment: $\\sqrt{d^2 - (r_1 + r_2)^2} = \\sqrt{49 - 16} = \\sqrt{33}$? No — careful: $r_1 + r_2 = 5$, so $\\sqrt{49 - 25} = \\sqrt{24} = 2\\sqrt{6} \\approx 4.8989795$ (the engine flagged exactly this slip in drafting: $49 - 16$ would belong to a different pair).',
        'Sanity: direct $6.3245553$ exceeds transverse $4.8989795$, as it must; both are positive because $7$ clears both $|r_1 - r_2| = 3$ and $r_1 + r_2 = 5$.',
        'Hence four tangents, with segments $2\\sqrt{10} \\approx 6.3245553$ and $2\\sqrt{6} \\approx 4.8989795$ — census, formula, audit, in that order.',
      ],
      answer: 'four common tangents; direct $2\\sqrt{10} \\approx 6.3245553$, transverse $2\\sqrt{6} \\approx 4.8989795$',
    },

    /* -------------------------------------------------------------- */
    /* 4. the external centre                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The external centre of similitude: where the direct tangents meet' },
    {
      kind: 'para',
      text: 'Extend the two direct tangents of the witness pair to the right and they meet — Figure F4 shows the meeting point at $(15, 0)$, on the line of centres, beyond the smaller circle. This point deserves a name and a title: it is the external centre of similitude $E$, and its title is earned by a ratio. Measure from $E$: the distance to $O_1$ is $15$, to $O_2$ is $5$, and $15 : 5 = 3 : 1 = r_1 : r_2$. The external centre divides the line of centres EXTERNALLY in the ratio of the radii — externally meaning $E$ sits outside the segment $O_1O_2$, on the side of the smaller circle, so that the distances DIFFER by $d$: indeed $15 - 5 = 10$. The engine solved the two conditions $EO_1 = 3\\,EO_2$ and $EO_1 - EO_2 = 10$ and got $(15, 5)$ — the same point the tangents chose on their own.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the external centre of similitude. Both direct tangents pass through E = (15, 0), beyond the smaller circle; the ratio ticks read EO₁ = 15 and EO₂ = 5, in ratio 3 : 1 = r₁ : r₂ with difference 15 − 5 = 10 = d. E divides O₁O₂ externally in the ratio of the radii.',
      svg: geo77External('The witness pair with both green direct common tangents extended to meet at the red point E fifteen units from O1 and five from O2, with the distances labelled and the ratio three to one noted.'),
    },
    {
      kind: 'para',
      text: 'Why MUST both direct tangents pass through one point? Lesson 7.3 already paid for this: from an external point, the two tangent segments to a circle are equal (the two-tangent law, proved there by the hypotenuse-leg congruence of the two right triangles). Suppose the direct tangents meet at some point $E$ on the far side of the small circle. From $E$, the two tangents to circle 1 are equal — call their common length $t_1$; the two tangents to circle 2 are equal — call theirs $t_2$. But each tangent LINE touches both circles, so the long tangent from $E$ to circle 1’s contact splits at circle 2’s contact into $t_2 + $ the contact segment, and the contact segment is the SAME piece $\\sqrt{96}$ on both lines. Hence $t_1 = t_2 + \\sqrt{96}$ on both lines identically — no contradiction, and the two lines are pinned to a single symmetric seat on the line of centres. The cleaner argument is the one the engine ran: solve the ratio equations and the point is FORCED to $(15, 0)$; then check both tangent lines pass through it (the engine’s collinearity audit returned cross product zero for both).',
    },
    {
      kind: 'para',
      text: 'Figure F9 quotes the 7.3 law one more time and reads a bonus off it: from $E$, the tangent length to circle 1 is $\\sqrt{15^2 - 3^2} = \\sqrt{216} = 6\\sqrt{6} \\approx 14.6969385$, and to circle 2 is $\\sqrt{5^2 - 1^2} = \\sqrt{24} = 2\\sqrt{6} \\approx 4.8989795$. Each circle owns a PAIR of equal tangents from $E$, and across the two circles the lengths sit in ratio $6\\sqrt{6} : 2\\sqrt{6} = 3 : 1$ — the radii ratio again, everywhere the same ratio, as if the whole configuration were stamped with it. Which, the next paragraph argues, it exactly is.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — tangent lengths from E. The two tangents from E to circle 1 both measure 6√6 ≈ 14.6969385 and the two from E to circle 2 both measure 2√6 ≈ 4.8989795 (the 7.3 two-tangent law applied at each circle); across circles the ratio is 3 : 1 = r₁ : r₂.',
      svg: geo77TanFromE('The witness pair with the heavy green tangent segments from the red point E marked: both tangents to the large circle measure the same length, as do both to the small circle, and the two lengths compare as three to one.'),
    },
    {
      kind: 'para',
      text: 'Why should equal pairs from $E$ have been expected, beyond the 7.3 citation? The proof there was two lines and bears repeating because it is the engine of this whole section: the segment from $E$ to the centre, the radius to a contact point, and the tangent segment form a right triangle (the $90^\\circ$ contact law); the two triangles built on the two contacts of ONE circle share hypotenuse $EO$ and leg $r$, so hypotenuse-leg congruence forces the two tangent segments equal. Nothing in that argument notices which circle is being touched, so it runs twice, once per circle, and the two runs are independent — which is why the pairs are equal WITHIN each circle while the ACROSS-circles comparison is governed by the dilation instead. Two theorems, cleanly partitioned: 7.3 owns the within-pair equalities, the homothety owns the across-pair ratio, and Figure F9 is the overlap of their jurisdictions.',
    },
    {
      kind: 'para',
      text: 'The structural reading: a DILATION centred at $E$ with scale $r_2/r_1$ maps circle 1 onto circle 2. Check it on the witness: the image of $O_1$ is $E + \\tfrac13 (O_1 - E) = (15, 0) + \\tfrac13(-15, 0) = (10, 0) = O_2$, and a dilation of scale $1/3$ multiplies every radius by $1/3$: radius $3$ becomes $1$. Every ray from $E$ is mapped to itself, so each direct tangent — a line through $E$ touching circle 1 — is mapped to a line through $E$ touching circle 2 that is THE SAME LINE: the tangents are shared because they are invariant rays of the map. Figure F6 draws the rays and the scale. This is the 5.4 handshake arriving on schedule: Lesson 5.4 taught that a dilation is fixed by a centre and a scale, and that similarities carry figures to similar figures; here two circles — always similar — are carried onto each other by the specific dilation the tangents point at.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the homothety at E. Dashed rays from E through the contact points: E + (1/3)(C₁ − E) = C₂ on both rays, O₂ = E + (1/3)(O₁ − E), and radius 3 shrinks to radius 1 — the dilation of scale 1/3 that maps circle 1 onto circle 2, carrying each direct tangent to itself.',
      svg: geo77Homothety('Dashed rays from the red point E through both circles: points on the large circle map to points one third of the way to E on the small circle, the centres correspond the same way, and the small circle is drawn as the image under scale one third.'),
    },
    {
      kind: 'derivation',
      title: 'The similitude divisions, solved from the ratio conditions',
      statement: 'Claim: the external centre divides $O_1O_2$ externally in the ratio $r_1 : r_2$, at distances $EO_1 = \\tfrac{d\\,r_1}{r_1 - r_2}$ and $EO_2 = \\tfrac{d\\,r_2}{r_1 - r_2}$; the internal centre divides internally at $IO_1 = \\tfrac{d\\,r_1}{r_1 + r_2}$ and $IO_2 = \\tfrac{d\\,r_2}{r_1 + r_2}$. The witness pair pins both rows.',
      steps: [
        {
          label: 'Write the external conditions',
          formula: 'EO_1 = \\tfrac{r_1}{r_2}\\,EO_2,\\qquad EO_1 - EO_2 = d',
          explanation: 'Two conditions, two unknowns: the ratio (the definition of similitude centre) and the difference (forced by $E$ sitting outside the segment on the small-circle side).',
        },
        {
          label: 'Solve them',
          formula: '\\bigl(\\tfrac{r_1}{r_2} - 1\\bigr)EO_2 = d \\Longrightarrow EO_2 = \\tfrac{d\\,r_2}{r_1 - r_2},\\quad EO_1 = \\tfrac{d\\,r_1}{r_1 - r_2}',
          explanation: 'Witness: $EO_2 = \\tfrac{10 \\cdot 1}{2} = 5$, $EO_1 = \\tfrac{10 \\cdot 3}{2} = 15$. The engine solved and confirmed, and separately confirmed the tangents pass through $(15, 0)$ — ratio and tangency agree.',
        },
        {
          label: 'The internal twin',
          formula: 'IO_1 = \\tfrac{r_1}{r_2}\\,IO_2,\\qquad IO_1 + IO_2 = d \\Longrightarrow IO_1 = \\tfrac{d\\,r_1}{r_1+r_2},\\ IO_2 = \\tfrac{d\\,r_2}{r_1+r_2}',
          explanation: 'Same ratio, but $I$ sits BETWEEN the centres so the distances SUM to $d$: witness $IO_1 = \\tfrac{30}{4} = 7.5$, $IO_2 = \\tfrac{10}{4} = 2.5$, and $7.5 + 2.5 = 10$.',
        },
        {
          label: 'The ratio machine',
          formula: '\\tfrac{EO_1}{EO_2} = \\tfrac{IO_1}{IO_2} = \\tfrac{r_1}{r_2}',
          explanation: 'One ratio, two centres: $15/5 = 7.5/2.5 = 3$. Everything else in this lesson — which tangents pass through which centre, what scale maps which circle onto which — is this line wearing different clothes.',
        },
      ],
      result: 'External: $(15, 5)$; internal: $(7.5, 2.5)$ — both divisions in ratio $r_1 : r_2 = 3 : 1$, one by difference $d$, one by sum $d$.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — locating E and I for the family (4, 1, 7)',
      steps: [
        'The family from Illustration 1: $r_1 = 4$, $r_2 = 1$, $d = 7$. External centre: $EO_1 = \\tfrac{d\\,r_1}{r_1 - r_2} = \\tfrac{28}{3} \\approx 9.3333333$ and $EO_2 = \\tfrac{7}{3} \\approx 2.3333333$, sitting $9.3333333 - 2.3333333 = 7 = d$ apart.',
        'Audit the ratio: $\\tfrac{28/3}{7/3} = 4 = r_1/r_2$ ✓, and $E$ lies beyond the smaller circle ($EO_2 \\approx 2.3333333 < 7$ from $O_1$ means $E$ is $9.3333333$ out, past the far edge of circle 2).',
        'Internal centre: $IO_1 = \\tfrac{d\\,r_1}{r_1 + r_2} = \\tfrac{28}{5} = 5.6$ and $IO_2 = \\tfrac{7}{5} = 1.4$, summing to $7 = d$ with ratio $5.6/1.4 = 4$ ✓.',
        'The homothety scales: $r_2/r_1 = \\tfrac14$ from $E$, and $-\\tfrac14$ from $I$ — the negative sign to be earned in Section 5.',
        'Hence $E$ at distance $28/3 \\approx 9.3333333$ from $O_1$ and $I$ at $5.6$: both on the line of centres, both stamped with the ratio $4 : 1$.',
      ],
      answer: 'EO₁ = 28/3 ≈ 9.3333333, EO₂ = 7/3 ≈ 2.3333333; IO₁ = 5.6, IO₂ = 1.4; scales ±1/4',
    },
    {
      kind: 'table',
      caption: 'The ratio machine on the witness pair — one ratio, two centres, four distances (engine checks E13–E15)',
      head: ['Centre', 'Division', 'Distances', 'Ratio', 'Check'],
      rows: [
        ['E (external)', 'outside, past the smaller circle', 'EO₁ = 15, EO₂ = 5', 'r₁ : r₂ = 3 : 1', 'EO₁ − EO₂ = 10 = d'],
        ['I (internal)', 'between the centres', 'IO₁ = 7.5, IO₂ = 2.5', 'r₁ : r₂ = 3 : 1', 'IO₁ + IO₂ = 10 = d'],
        ['tangents through E', 'the 2 direct tangents', '6√6 ≈ 14.6969385 and 2√6 ≈ 4.8989795', '3 : 1', 'equal pairs at each circle (7.3)'],
        ['tangents through I', 'the 2 transverse tangents', '3√21/2 ≈ 6.8738642 and √21/2 ≈ 2.2912878', '3 : 1', 'equal pairs at each circle (7.3)'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The centre of similitude is a viewpoint',
      text: 'Stand at $E$ and look at the two circles: they subtend the SAME angle, $2\\arcsin(r_1/EO_1) = 2\\arcsin(r_2/EO_2)$ — on the witness, $2\\arcsin(3/15) = 2\\arcsin(1/5) = 23.0739181^\\circ$. That is not a coincidence to admire but the DEFINITION of the point doing its job: $E$ is exactly where the two discs look the same size, and the tangent cone from $E$ — the two grazing sight lines — is exactly the pair of direct common tangents. An eclipse is this configuration with the moon, the sun and the eye at a similitude centre; the moon need not be anywhere near the sun’s size, only near the right RATIO of size to distance. The lesson returns to this in Section 7 with the transit arithmetic.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the internal centre                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The internal centre: the same ratio with a half-turn folded in' },
    {
      kind: 'para',
      text: 'Section 3 left a clue on the table: the transverse tangents cross the line of centres at $x = 7.5$. Figure F5 names that point $I$ and reads its ratio: $IO_1 = 7.5$, $IO_2 = 2.5$, and $7.5 : 2.5 = 3 : 1 = r_1 : r_2$ — the SAME ratio as at $E$, but the division is now INTERNAL: $I$ sits between the centres, so its two distances SUM to $d$ ($7.5 + 2.5 = 10$) instead of differing by it. The derivation of Section 4 solved both divisions from one ratio condition each; the tangents independently chose the same two points, exactly as the two-tangent-law argument forced them to. Between the two centres the lesson’s cast is complete: every common tangent of the witness pair passes through $E$ or through $I$ — the direct pair through the external centre, the transverse pair through the internal one.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the internal centre of similitude. Both transverse tangents pass through I = (7.5, 0) between the centres; the ratio ticks read IO₁ = 7.5 and IO₂ = 2.5, in ratio 3 : 1 = r₁ : r₂ with sum 7.5 + 2.5 = 10 = d. I divides O₁O₂ internally in the ratio of the radii.',
      svg: geo77Internal('The witness pair with both green transverse common tangents crossing at the red point I between the centres, seven and a half units from O1 and two and a half from O2, with the distances labelled and the ratio three to one noted.'),
    },
    {
      kind: 'para',
      text: 'Now the beautiful half. The dilation reading works at $I$ too, but the scale comes out NEGATIVE: the map $X \\mapsto I - \\tfrac13 (X - I)$ sends $O_1$ to $I - \\tfrac13(O_1 - I) = (7.5, 0) + (2.5, 0) = (10, 0) = O_2$ and shrinks radius 3 to radius 1 — yet a negative scale is not a shrink alone, it is a shrink COMPOSED WITH A HALF-TURN about the centre, the 5.4 dilation with its direction reversed. Watch where the upper transverse contact $T_1 = (1.2, 2.7495454)$ goes: $I - \\tfrac13(T_1 - I) = (7.5 + 2.1,\\ -0.9165151) = (9.6, -0.9165151) = T_2$ — the LOWER contact of circle 2. The ray enters circle 1 at the top and delivers its image at the bottom, which is precisely the threading the transverse tangents draw. Figure F7 shows the half-turn folded into the scale.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the anti-homothety at I. Dashed rays through I: the upper transverse contact T₁ of circle 1 maps to the LOWER transverse contact T₂ of circle 2 under scale −1/3, the half-turn built into the negative dilation. The scale is −r₂/r₁ = −1/3.',
      svg: geo77Anti('Dashed rays through the red point I between the circles: each ray enters the large circle above the centre line and meets the small circle below it, showing the half-turn folded into the negative scale minus one third.'),
    },
    {
      kind: 'para',
      text: 'The tangent lengths from $I$ close the pattern: to circle 1, $\\sqrt{7.5^2 - 3^2} = \\sqrt{47.25} = \\tfrac{3\\sqrt{21}}{2} \\approx 6.8738642$; to circle 2, $\\sqrt{2.5^2 - 1^2} = \\sqrt{5.25} = \\tfrac{\\sqrt{21}}{2} \\approx 2.2912878$. Equal pairs at each circle (7.3 again), ratio $3 : 1$ across the circles (the stamp again), and both transverse tangents threading through $I$ to make each pair the two legs of one cone. One honest note about placement: $I$ lies between the circles exactly when they are disjoint — the census condition $d > r_1 + r_2$ is what leaves room for it — and as the circles close to external touch, $I$ marches to the touch point and the transverse cone closes onto the single shared tangent. The internal centre is a resident of the gap; no gap, no interior residence, and the census row says so.',
    },
    {
      kind: 'para',
      text: 'The edge cases deserve one honest paragraph, because exams love them and the formulas behave beautifully right up to their edges. Equal radii kill the external centre softly: $r_1 - r_2 = 0$ puts $E$ at infinity, the direct tangents open into parallels to the line of centres, and the direct segment formula degrades gracefully to $\\sqrt{d^2} = d$ — no singularity, just a limit. Equal radii also flatten the internal centre onto the midpoint of $O_1O_2$ with ratio $1 : 1$ and scale $-1$. At the other extreme, one radius much larger than the other drags $E$ far out (for $r_1 = 10$, $r_2 = 1$, $d = 11$, external touch, $EO_1 = \\tfrac{11 \\cdot 10}{9} \\approx 12.2222222$), which is the astronomy case in miniature: the similitude viewpoint retreats as the discs diverge in size. Every degenerate row of the census is one of these limits taken exactly, never a formula breaking down.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why one centre must carry a negative scale',
      text: 'Both maps send circle 1 onto circle 2, but they disagree about ORIENTATION along the line of centres: from $E$, the image of any point of circle 1 lies on the SAME ray (a positive dilation keeps direction); from $I$, points of circle 1 land on the ray through the OPPOSITE side (a negative dilation reverses direction). The tangents report the difference faithfully: the direct pair keeps each tangent on its own side (both contacts above the line, say), while the transverse pair swaps top for bottom. A centre with $\\tfrac{EO_1}{EO_2} = \\tfrac{r_1}{r_2}$ by difference pairs with scale $+\\tfrac{r_2}{r_1}$; a centre with $\\tfrac{IO_1}{IO_2} = \\tfrac{r_1}{r_2}$ by sum pairs with $-\\tfrac{r_2}{r_1}$. Same ratio, opposite signs — the two signs are why there are TWO centres and not one.',
    },

    /* -------------------------------------------------------------- */
    /* 6. construction register + belt                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Drawing them: the construction register and the belt problem' },
    {
      kind: 'para',
      text: 'Everything computed so far can be drawn with ruler and compasses, and the register is short enough to state here while its full working belongs to Chapter 8, which owns constructions. For the TRANSVERSE tangents: draw the circle on $O_1O_2$ as diameter; where it meets the circle centred $O_1$ with radius $r_1 + r_2$, draw lines from $O_1$ through those meeting points — they meet circle 1 at the transverse contacts, because the diameter circle makes the angle at the meeting point right (Thales, 7.2) and the resulting triangle is exactly the shift triangle with leg $r_1 + r_2$. For the DIRECT tangents: the same Thales trick run with radius $r_1 - r_2$ — draw the circle on $O_1O_2$ as diameter, intersect it with the circle centred $O_1$ of radius $r_1 - r_2$, and the lines from $O_1$ through the intersections carry the direct contacts. Both constructions are the shift triangle rebuilt point by point; Chapter 8 will execute them with straightedge discipline and verify the contacts.',
    },
    {
      kind: 'para',
      text: 'The belt problem is where the tangent segments earn a physical wage: a strap wraps two pulleys, straight where it runs tangent and curved where it wraps. The OPEN belt (uncrossed, Figure F8) rides over both pulleys: its length is two direct tangent segments plus the far-wrap arc of each pulley. On the witness pulleys ($r_1 = 3$, $r_2 = 1$, $d = 10$): the straights contribute $2\\sqrt{96} = 19.5959179$; the contact radius of each direct tangent stands at $78.4630410^\\circ$ from the centre line, so the big pulley wraps $360^\\circ - 2 \\times 78.4630410^\\circ = 203.0739181^\\circ$ of arc, length $3 \\times \\tfrac{203.0739181^\\circ}{180^\\circ}\\pi = 10.6329255$, and the small pulley wraps the remaining $156.9260819^\\circ$, length $2.7388768$. Total: $19.5959179 + 10.6329255 + 2.7388768 = 32.9677202$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the open belt on the witness pulleys. Two straight tangent segments (each √96 ≈ 9.7980) plus the wrap arcs: 203.0739181° on the big pulley (length 10.6329255) and 156.9260819° on the small one (length 2.7388768); total open belt ≈ 32.9677202.',
      svg: geo77Belt('The open belt drawn around both witness circles: two straight amber segments tangent to both circles plus the amber wrap arc around the far side of each circle, with the segment and arc lengths labelled.'),
    },
    {
      kind: 'para',
      text: 'The CROSSED belt trades the direct tangents for transverse ones — the strap twists between the pulleys — and pays for it twice over: the straights shrink to $2\\sqrt{84} = 18.3303028$, but each pulley now wraps more than half a turn, $180^\\circ + 2\\arcsin(0.4) = 227.1563570^\\circ$ each, contributing $(r_1 + r_2) \\times \\tfrac{227.1563570^\\circ}{180^\\circ}\\pi = 4 \\times 3.9646263 = 15.8585054$. Total: $18.3303028 + 15.8585054 = 34.1888082$, about $1.22$ longer than the open belt on the same pulleys — the classic engineer’s fact that a crossed drive reverses rotation at a cost in strap. The general formulas, with $\\alpha = \\arcsin\\bigl(\\tfrac{r_1 - r_2}{d}\\bigr)$ and $\\beta = \\arcsin\\bigl(\\tfrac{r_1 + r_2}{d}\\bigr)$, are collected in the formula cards below; the engine verified both totals two independent ways (formula and drawn-arc sums).',
    },

    /* -------------------------------------------------------------- */
    /* 7. registers                                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The registers: exam drills, the eclipse re-read, and the doors ahead' },
    {
      kind: 'para',
      text: 'The exam register runs through the similitude centres as length machines. Drill one: tangent lengths from a similitude centre — from $E$ or $I$, tangents to each circle are equal in pairs (7.3), and across circles they scale by $r_1 : r_2$, so ONE tangent length and the ratio determine all four. Drill two: the division formulas — given $r_1$, $r_2$, $d$, both centres are two-line computations ($\\tfrac{d\\,r_1}{r_1 - r_2}, \\tfrac{d\\,r_2}{r_1 - r_2}$ and $\\tfrac{d\\,r_1}{r_1 + r_2}, \\tfrac{d\\,r_2}{r_1 + r_2}$), and the checks write themselves ($EO_1 - EO_2 = d$, $IO_1 + IO_2 = d$). Drill three: the census under disguise — examiners hide the position test inside words (“one lies partly inside the other” is intersecting, $2 < 4$: two tangents) or inside near-boundary numbers ($d = 2.1$ against $|r_1 - r_2| = 2$: two tangents with a vanishingly short direct segment $\\sqrt{0.41} \\approx 0.6403124$). Illustration 3 works drill one end to end.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the tangent-length chase from both centres (family 4, 1, 7)',
      steps: [
        'From Illustration 2 the centres sit at $EO_1 = \\tfrac{28}{3} \\approx 9.3333333$ and $IO_1 = 5.6$. Tangent length from $E$ to circle 1: $\\sqrt{\\bigl(\\tfrac{28}{3}\\bigr)^2 - 16} = \\sqrt{\\tfrac{784 - 144}{9}} = \\sqrt{\\tfrac{640}{9}} = \\tfrac{8\\sqrt{10}}{3} \\approx 8.4327404$.',
        'From $E$ to circle 2: $\\sqrt{\\bigl(\\tfrac{7}{3}\\bigr)^2 - 1} = \\sqrt{\\tfrac{49 - 9}{9}} = \\tfrac{2\\sqrt{10}}{3} \\approx 2.1081851$ — ratio $8.4327404 : 2.1081851 = 4 : 1 = r_1 : r_2$ ✓.',
        'From $I$ to circle 1: $\\sqrt{5.6^2 - 16} = \\sqrt{15.36} = \\tfrac{8\\sqrt{6}}{5} \\approx 3.9191836$; from $I$ to circle 2: $\\sqrt{1.4^2 - 1} = \\sqrt{0.96} = \\tfrac{2\\sqrt{6}}{5} \\approx 0.9797959$ — ratio $4 : 1$ ✓ again.',
        'Cross-check by the power read (7.5): $\\bigl(\\tfrac{8\\sqrt{10}}{3}\\bigr)^2 = \\tfrac{640}{9}$ equals $EO_1^2 - r_1^2$ ✓; $\\bigl(\\tfrac{8\\sqrt{6}}{5}\\bigr)^2 = \\tfrac{384}{25} = 15.36$ equals $IO_1^2 - r_1^2$ ✓.',
        'Hence all eight tangent lengths from the two centres, one per line of arithmetic, every one stamped with the ratio $4 : 1$.',
      ],
      answer: 'from E: 8√10/3 ≈ 8.4327404 and 2√10/3 ≈ 2.1081851; from I: 8√6/5 ≈ 3.9191836 and 2√6/5 ≈ 0.9797959 — ratio r₁ : r₂ throughout',
    },
    {
      kind: 'para',
      text: 'A closing register of the lesson’s numbers, gathered in one place so the exercises can be auditioned against them. Witness pair, $r_1 = 3$, $r_2 = 1$, $d = 10$: census four; direct segment $\\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$; transverse segment $\\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$; centres $E = (15, 0)$ and $I = (7.5, 0)$ with distances $15$, $5$ and $7.5$, $2.5$; scales $\\tfrac13$ and $-\\tfrac13$; tangent lengths from $E$: $6\\sqrt{6} \\approx 14.6969385$ and $2\\sqrt{6} \\approx 4.8989795$; from $I$: $\\tfrac{3\\sqrt{21}}{2} \\approx 6.8738642$ and $\\tfrac{\\sqrt{21}}{2} \\approx 2.2912878$; tilts $11.5369590^\\circ$ and $23.5781785^\\circ$; cones $23.0739181^\\circ$ and $47.1563570^\\circ$; contact angles $78.4630410^\\circ$ and $66.4218215^\\circ$; belts $32.9677202$ and $34.1888082$. Twelve lines, every number machine-verified, none printed on faith — the census of the census, and the right place to start any revision.',
    },
    {
      kind: 'para',
      text: 'The eclipse re-read, with the arithmetic this time. From $E = (15, 0)$, circle 1 (radius 3) subtends $2\\arcsin\\bigl(\\tfrac{3}{15}\\bigr) = 23.0739181^\\circ$; circle 2 (radius 1 at distance 5) subtends $2\\arcsin\\bigl(\\tfrac{1}{5}\\bigr) = 23.0739181^\\circ$ — the SAME angle, which is the similitude property stated visually, and it is ALSO the angle between the direct tangents: the grazing sight lines of the tangent cone are the rim of the eclipse. During a total solar eclipse the moon (small, near) sits at the sun-earth system’s external similitude centre reading, and the corona that peeks out is the bit of the sun outside the tangent cone. During a TRANSIT (Venus crossing the sun’s disc) the same ratio machinery says when the silhouette fits inside: the angular sizes and the alignment do all the talking, and the centres of similitude are the points from which the two discs share a rim. The geometry of this lesson is, among other things, the mathematics of looking.',
    },
    {
      kind: 'para',
      text: 'Two doors open at the end of the lesson. Door one, back one chapter: Coordinate Geometry will re-derive the common tangents as LINES with equations — a line tangent to $x^2 + y^2 = r_1^2$ and to a shifted circle is the same census run in algebra, and the similitude centres will reappear as points dividing the centre segment in $r_1 : r_2$, now solvable by section formula. Door two, forward: Chapter 8 owns ruler-and-compass CONSTRUCTION, and the register sketched in Section 6 (Thales circles on the line of centres) is exactly the ground it will build on. The belt register, meanwhile, pays off immediately in mechanics — any wrapped drive, cable or conveyor is this lesson’s tangent segments plus wrap arcs, and the witness numbers $\\sqrt{96}$ and $\\sqrt{84}$ are now, officially, belt lengths.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the census, the two segments, the two centres',
      text: 'The topic examines fast. FIRST answer the census question in one line — compare $d$ with $r_1 + r_2$ and $|r_1 - r_2|$; state “disjoint, so four” before touching a length. SECOND compute segments with the shift triangle, writing the legs explicitly ($r_1 - r_2$ direct, $r_1 + r_2$ transverse) — the stated triangle earns the method mark; on the witness pair the expected answers are $4\\sqrt{6} \\approx 9.7979590$ and $2\\sqrt{21} \\approx 9.1651514$. THIRD place the centres by the division formulas and VERIFY with the sum/difference checks ($15 - 5 = 10$, $7.5 + 2.5 = 10$) — the checks catch swapped formulas instantly, since a “difference of $10$” from the internal formulas is impossible. The standard traps: using the transverse formula for equal radii (then $\\sqrt{d^2 - (2r)^2}$ can go imaginary — for $r_1 = r_2$ the transverse segment is $\\sqrt{d^2 - 4r^2}$, real only when $d \\geq 2r$, the touching census again); reporting tangent COUNT without kind (say “two direct”); and mixing up which centre the transverse tangents pass through ($I$, internal, internally divided). Typical mark scheme: census comparison one mark, each segment with its stated triangle one mark, each centre with its check one mark, and the passing-through statement (which tangents through which centre) one mark.',
    },

    /* -------------------------------------------------------------- */
    /* 8. formula cards                                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Five cards collect the lesson: the census, the two segment formulas with their shift triangles, the division formulas for the two centres, and the belt totals. Each card carries its witness-pair value so the memory has a number to audition against.',
    },
    {
      kind: 'formula',
      name: 'The tangent-count census',
      latex: 'd > r_1 + r_2: 4;\\quad d = r_1 + r_2: 3;\\quad |r_1 - r_2| < d < r_1 + r_2: 2;\\quad d = |r_1 - r_2|: 1;\\quad d < |r_1 - r_2|: 0',
      note: 'count common tangents by comparing d with the sum r₁ + r₂ and the difference |r₁ − r₂|; witness (r₁ = 3, r₂ = 1): d = 10 → four, d = 4 → three, d = 3 → two, d = 2 → one, d = 1 → zero',
    },
    {
      kind: 'formula',
      name: 'Direct common tangent segment',
      latex: '\\ell_{\\text{direct}} = \\sqrt{d^2 - (r_1 - r_2)^2}',
      note: 'shift the tangent parallel until it passes through one centre; the shift triangle has legs r₁ − r₂ and ℓ_direct under hypotenuse d — witness: √(100 − 4) = √96 = 4√6 ≈ 9.7979590',
    },
    {
      kind: 'formula',
      name: 'Transverse common tangent segment',
      latex: '\\ell_{\\text{transverse}} = \\sqrt{d^2 - (r_1 + r_2)^2}',
      note: 'same shift, but the tangent passes between the circles so the helper sits at r₁ + r₂ — witness: √(100 − 16) = √84 = 2√21 ≈ 9.1651514; the transverse tangents cross the line of centres at I',
    },
    {
      kind: 'formula',
      name: 'The similitude divisions',
      latex: '\\frac{EO_1}{EO_2} = \\frac{IO_1}{IO_2} = \\frac{r_1}{r_2},\\quad EO_1 = \\frac{d\\,r_1}{r_1 - r_2},\\quad EO_2 = \\frac{d\\,r_2}{r_1 - r_2},\\quad IO_1 = \\frac{d\\,r_1}{r_1 + r_2},\\quad IO_2 = \\frac{d\\,r_2}{r_1 + r_2}',
      note: 'E divides externally (distances differ by d), I internally (distances sum to d); witness: EO₁ = 15, EO₂ = 5, IO₁ = 7.5, IO₂ = 2.5; the direct tangents pass through E with homothety scale r₂/r₁ = 1/3, the transverse through I with scale −1/3',
    },
    {
      kind: 'formula',
      name: 'Belt lengths on two pulleys',
      latex: 'L_{\\text{open}} = 2\\sqrt{d^2 - (r_1 - r_2)^2} + r_1(\\pi + 2\\alpha) + r_2(\\pi - 2\\alpha),\\quad \\alpha = \\arcsin\\tfrac{r_1 - r_2}{d};\\quad L_{\\text{crossed}} = 2\\sqrt{d^2 - (r_1 + r_2)^2} + (r_1 + r_2)(\\pi + 2\\beta),\\quad \\beta = \\arcsin\\tfrac{r_1 + r_2}{d}',
      note: 'tangent segments plus wrap arcs; witness: open 19.5959179 + 10.6329255 + 2.7388768 = 32.9677202, crossed 18.3303028 + 15.8585054 = 34.1888082',
    },

    /* -------------------------------------------------------------- */
    /* 9. terms                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Common tangent', def: 'A line tangent to two circles at once. It must stand at distance $r_1$ from $O_1$ and distance $r_2$ from $O_2$ simultaneously, and the count depends only on the relative position (the census 4/3/2/1/0).' },
        { term: 'Direct common tangent', def: 'A common tangent leaving both circles on the same side (also called an external common tangent). It does not cross the segment $O_1O_2$; both direct tangents meet at the external centre of similitude, and the segment between contact points is $\\sqrt{d^2 - (r_1 - r_2)^2}$.' },
        { term: 'Transverse common tangent', def: 'A common tangent with the circles on opposite sides (also called an internal common tangent). It crosses the line of centres at the internal centre of similitude; the segment between contact points is $\\sqrt{d^2 - (r_1 + r_2)^2}$.' },
        { term: 'Centre of similitude', def: 'A point on the line of centres from which both circles are seen under the same angle — equivalently, a point dividing $O_1O_2$ in the ratio $r_1 : r_2$. Each circle’s pair of tangents from such a point is equal (7.3), and across circles the tangent lengths scale as $r_1 : r_2$.' },
        { term: 'External centre of similitude', def: 'The point $E$ dividing $O_1O_2$ externally in the ratio $r_1 : r_2$, at $EO_1 = \\tfrac{d r_1}{r_1 - r_2}$, $EO_2 = \\tfrac{d r_2}{r_1 - r_2}$ (witness: 15 and 5). Both direct common tangents pass through $E$; the dilation centred at $E$ with scale $r_2/r_1$ maps circle 1 onto circle 2.' },
        { term: 'Internal centre of similitude', def: 'The point $I$ dividing $O_1O_2$ internally in the ratio $r_1 : r_2$, at $IO_1 = \\tfrac{d r_1}{r_1 + r_2}$, $IO_2 = \\tfrac{d r_2}{r_1 + r_2}$ (witness: 7.5 and 2.5). Both transverse common tangents pass through $I$; the dilation centred at $I$ has scale $-r_2/r_1$, a half-turn folded into the shrink.' },
        { term: 'Homothety', def: 'A dilation: the map $X \\mapsto S + k(X - S)$ with centre $S$ and scale $k$. Circles are always similar, and the tangent configuration hands over the centre ($E$ or $I$) and the scale ($\\pm r_2/r_1$): two circles are carried onto each other by two homotheties, one direct and one opposite.' },
        { term: 'The shift trick', def: 'Slide a common tangent parallel to itself until it passes through one centre; the slid line, the perpendicular from the other centre and the centre distance form the right triangle whose legs $r_1 \\mp r_2$ (direct/transverse) and $\\sqrt{d^2 - (r_1 \\mp r_2)^2}$ solve both segment lengths at once.' },
        { term: 'Belt problem', def: 'The length of a strap wrapped around two pulleys: two common tangent segments plus the wrap arcs. Open belt: $2\\sqrt{d^2 - (r_1 - r_2)^2} + r_1(\\pi + 2\\alpha) + r_2(\\pi - 2\\alpha)$ with $\\alpha = \\arcsin\\tfrac{r_1 - r_2}{d}$; crossed belt uses the transverse segment and longer wraps. Witness: 32.9677202 open, 34.1888082 crossed.' },
        { term: 'Touching circles', def: 'External touch ($d = r_1 + r_2$): the two transverse tangents merge into the one shared tangent at the touch point — three tangents in all. Internal touch ($d = |r_1 - r_2|$): only that shared tangent survives — one in all. The touch tangent stands perpendicular to the line of centres at the contact.' },
        { term: 'Line of centres', def: 'The segment joining the two centres, the axis on which the whole lesson is organised: the census compares $d$ against the radii, the shift triangles hang off it, and both similitude centres divide it in the ratio $r_1 : r_2$.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. quiz (key [2,3,0,4,1] — PINNED)                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Two circles have radii 3 and 1 with centres 10 apart. How many common tangents do they own?',
          options: [
            'two — the circles overlap too much',
            'three — they touch externally',
            'four common tangents — the circles are disjoint, since 10 > 3 + 1 = 4',
            'five — every pair of circles owns five',
          ],
          answer: 2,
          explain: 'The census is one comparison: $d = 10$ exceeds $r_1 + r_2 = 4$, so the circles are disjoint and own the full set of four — two direct and two transverse. Option (a) is wrong because overlapping needs $d < 4$, nowhere near 10. Option (b) is the touching census, which needs $d = 4$ exactly. Option (d) invents a fifth: no position ever produces five — the ladder runs 4, 3, 2, 1, 0. The audit habit: compare $d$ with the sum AND the difference before counting.',
        },
        {
          q: 'For the same pair (r₁ = 3, r₂ = 1, d = 10), the direct common tangent segment between contact points measures —',
          options: [
            '$\\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$ — that is the transverse segment',
            'exactly 8, half the centre distance',
            'exactly 10, the centre distance itself',
            '$\\sqrt{96} = 4\\sqrt{6}$ — that is 4√6 ≈ 9.7979590, from $\\sqrt{d^2 - (r_1 - r_2)^2} = \\sqrt{100 - 4}$',
          ],
          answer: 3,
          explain: 'The direct segment subtracts the DIFFERENCE of squares: $\\sqrt{100 - 2^2} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$. Option (a) quotes the transverse segment $\\sqrt{100 - 16}$ — the classic sum-for-difference swap. Option (b) has no source: 8 arises for the equal-radii transverse case $\\sqrt{100 - 36}$, not here. Option (c) confuses the segment with the centre distance; the tangent segment is shorter than $d$ precisely because the radii differ ($r_1 - r_2 = 2$ is the leg Pythagoras subtracts). The standing audit: the direct segment is the longer of the two — here 9.7979590 against 9.1651514.',
        },
        {
          q: 'The external centre of similitude of the witness pair is the point that divides O₁O₂ —',
          options: [
            'externally in the ratio r₁ : r₂ — EO₁ = 15 and EO₂ = 5, beyond the smaller circle',
            'internally in the ratio r₁ : r₂ — that point lies between the centres',
            'externally in the ratio r₂ : r₁ — beyond the larger circle',
            'at the midpoint of O₁O₂, which is why both tangents pass through it',
          ],
          answer: 0,
          explain: 'The external centre divides EXTERNALLY in $r_1 : r_2 = 3 : 1$, so its distances differ by $d$: $15 - 5 = 10$, with $E$ on the smaller circle’s side. Option (b) describes the INTERNAL centre $I$ at $(7.5, 2.5)$ — right ratio, wrong side. Option (c) inverts the ratio: inverting would put the point beyond the larger circle, where no tangent cone sees both discs alike. Option (d) is the midpoint $(5, 0)$ — equidistant from the centres is a ratio $1 : 1$, which is the similitude centre only of equal circles. The check that settles every such question: $EO_1 - EO_2$ must equal $d$.',
        },
        {
          q: 'The dilation centred at I that maps circle 1 onto circle 2 has scale —',
          options: [
            '$+\\tfrac{1}{3}$, the same scale as the map centred at E',
            '$+3$, the inverse of the shrink',
            '$-3$',
            '$+\\tfrac{1}{9}$, because areas scale by the square',
            'the scale is −1/3 — the shrink with a half-turn folded in, i.e. $-\\tfrac{r_2}{r_1}$',
          ],
          answer: 4,
          explain: 'From $I$, the image of $O_1$ lies on the ray through $I$ on the OPPOSITE side: $I - \\tfrac13(O_1 - I) = (10, 0) = O_2$. The scale is $-\\tfrac{r_2}{r_1} = -\\tfrac{1}{3}$: magnitude one third (radius 3 to radius 1), sign negative (direction reversed). Option (a) belongs to the map centred at $E$, which keeps direction. Option (b) maps circle 2 onto circle 1 from $E$, not circle 1 onto circle 2 from $I$. Option (c) has the right sign but would triple the radius. Option (d) confuses the length scale with the area scale — dilations act on lengths by $k$, on areas by $k^2$. The transverse tangents certify the sign: each swaps top contact for bottom contact.',
        },
        {
          q: 'Two circles overlap partially (|r₁ − r₂| < d < r₁ + r₂). The number of common tangents is —',
          options: [
            'four — position never changes the count',
            'exactly 2 common tangents — both direct, since no line can thread between overlapping discs',
            'three — one per contact, but there is no contact',
            'zero — overlapping destroys all tangency',
          ],
          answer: 1,
          explain: 'Inside the overlap band the wedge between the discs has closed, so both transverse tangents vanish; each disc still shows its outer rim, so the two direct tangents survive: exactly 2 common tangents, both direct. Option (a) denies the census ladder, which moves 4/3/2/1/0 as $d$ falls. Option (c) is incoherent — three tangents require an actual touch point at $d = r_1 + r_2$. Option (d) overshoots: full tangency loss waits for $d \\leq |r_1 - r_2|$, one circle swallowing the other. Quick memory hook: overlap keeps the pair of tangents you can ride, kills the pair you would have to wedge.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1-L6, full Cengage step solutions)   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the census, the segments, the centres',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Classify the pair $r_1 = 5$, $r_2 = 2$, $d = 9$ by relative position, count its common tangents, and state how many of each kind.',
              solution: [
                'Sol. Compare $d$ with the two census thresholds: $r_1 + r_2 = 7$ and $|r_1 - r_2| = 3.',
                'Test: $9 > 7$, so the circles are disjoint — neither touches the other and neither contains the other.',
                'Census row: disjoint means the full set — four common tangents, two direct and two transverse.',
                'Check by the transverse existence test: the wedge between the discs is $9 - 5 - 2 = 2$ units wide, so transverse tangents exist; and $9$ clears $3$, so direct tangents exist.',
                'Hence the pair is disjoint with four common tangents (2 direct + 2 transverse).',
              ],
              answer: 'disjoint (9 beyond 7): four common tangents, 2 direct + 2 transverse',
              figures: [
                {
                  caption: 'The census drill solved for Exercise 1: r₁ = 5, r₂ = 2, d = 9 drawn to scale with all four common tangents — direct contacts D₁, D₂, D₁′, D₂′ and transverse contacts N₁, N₂, N₁′, N₂′ — since d = 9 is beyond r₁ + r₂ = 7.',
                  svg: geo77SolCensus('Solution diagram: two disjoint circles of radii five and two with centres nine apart, all four green common tangents drawn with their contact points labelled, verdict four tangents because nine is beyond seven.'),
                },
              ],
            },
            {
              q: 'For circles of radii $r_1 = 4$ and $r_2 = 1$, classify the position and count the common tangents when the centre distance is $d = 5$, then $d = 3.5$, then $d = 2$.',
              solution: [
                'Sol. Thresholds first: $r_1 + r_2 = 5$ and $|r_1 - r_2| = 3.',
                'At $d = 5$: equality with the sum — external touch; the two transverse tangents merge at the touch point. Count: three.',
                'At $d = 3.5$: between 3 and 5 — intersecting. Count: two, both direct.',
                'At $d = 2$: below the difference 3 — nested, circle 2 inside circle 1. Count: zero.',
                'Hence three, two, zero — the census ladder sampled at three positions of one family.',
              ],
              answer: 'd = 5: three; d = 3.5: two; d = 2: zero',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Two equal circles of radius 3 have centres 10 apart. Find both common tangent segment lengths, and state where their direct tangents meet.',
              solution: [
                'Sol. Equal radii: $r_1 - r_2 = 0$, so the direct segment reads $\\sqrt{10^2 - 0^2} = 10 = d$ exactly.',
                'Why equal to $d$: with no radius difference to shift over, the direct tangents run PARALLEL to the line of centres — the shift triangle flattens, and the tangent segment coincides with the centre distance.',
                'Transverse segment: $\\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8$ exactly.',
                'Meeting point: parallel lines never meet — the external centre of equal circles sits at infinity, while the internal centre sits at the midpoint $(5, 0)$ with ratio $1 : 1$.',
                'Hence direct segments $10$, transverse segments $8$, four tangents, and the direct pair parallel to the line of centres.',
              ],
              answer: 'direct 10 = d (tangents parallel to the line of centres), transverse 8; E at infinity',
            },
            {
              q: 'For the witness pair $r_1 = 3$, $r_2 = 1$, $d = 10$: compute both common tangent segment lengths from the shift triangles, quoting the legs each time.',
              solution: [
                'Sol. Direct: slide the tangent until it passes through $O_2$; the helper sits $r_1 - r_2 = 2$ from $O_1$.',
                'Direct segment: $\\sqrt{10^2 - 2^2} = \\sqrt{100 - 4} = \\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$.',
                'Transverse: slide until through $O_2$ on the far side; the helper sits $r_1 + r_2 = 4$ from $O_1$.',
                'Transverse segment: $\\sqrt{10^2 - 4^2} = \\sqrt{100 - 16} = \\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$.',
                'Audit: direct exceeds transverse as it must, and both are real because $10$ clears both 4 and 2 — four tangents, lengths $4\\sqrt{6} \\approx 9.7979590$ and $2\\sqrt{21} \\approx 9.1651514$.',
              ],
              answer: 'direct 4√6 ≈ 9.7979590 (legs 2, √96, 10); transverse 2√21 ≈ 9.1651514 (legs 4, √84, 10)',
              figures: [
                {
                  caption: 'The direct-segment drill solved for Exercise 4: the dashed shift line through O₂ meets the radius at F, building the right triangle with legs r₁ − r₂ = 2 and √96 = 4√6 ≈ 9.7979590 under hypotenuse d = 10.',
                  svg: geo77SolDirect('Solution diagram: the witness circles ghosted, the upper direct tangent drawn, the dashed helper through O2 cutting the radius at F, and the right triangle labelled with legs two and the square root of 96 under hypotenuse ten.'),
                },
              ],
            },
            {
              q: 'Compute the direct and transverse common tangent segments for $r_1 = 5$, $r_2 = 1$, $d = 12$, as exact surds and decimals.',
              solution: [
                'Sol. Position check: $12 > 6 = r_1 + r_2$, so all four tangents exist.',
                'Direct: $\\sqrt{12^2 - (5 - 1)^2} = \\sqrt{144 - 16} = \\sqrt{128} = 8\\sqrt{2} \\approx 11.3137085$.',
                'Transverse: $\\sqrt{12^2 - (5 + 1)^2} = \\sqrt{144 - 36} = \\sqrt{108} = 6\\sqrt{3} \\approx 10.3923048$.',
                'Audit: $11.3137085 > 10.3923048$ ✓, and the tilt check reads $\\arcsin(4/12) = 19.4712206^\\circ$ for the direct pair, steeper $\\arcsin(6/12) = 30^\\circ$ for the transverse pair.',
                'Hence direct $8\\sqrt{2} \\approx 11.3137085$ and transverse $6\\sqrt{3} \\approx 10.3923048$.',
              ],
              answer: 'direct 8√2 ≈ 11.3137085; transverse 6√3 ≈ 10.3923048',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Locate both centres of similitude for $r_1 = 4$, $r_2 = 2$, $d = 6$, and verify each with its sum/difference check.',
              solution: [
                'Sol. External centre: $EO_1 = \\tfrac{d r_1}{r_1 - r_2} = \\tfrac{6 \\cdot 4}{2} = 12$ and $EO_2 = \\tfrac{6 \\cdot 2}{2} = 6$.',
                'Check: $12 - 6 = 6 = d$ ✓, and the ratio $12 : 6 = 2 : 1 = r_1 : r_2$ ✓ — $E$ sits 6 beyond $O_2$, past the smaller circle.',
                'Internal centre: $IO_1 = \\tfrac{d r_1}{r_1 + r_2} = \\tfrac{24}{6} = 4$ and $IO_2 = \\tfrac{12}{6} = 2$.',
                'Check: $4 + 2 = 6 = d$ ✓, ratio $4 : 2 = 2 : 1$ ✓ — $I$ sits between the centres, 2 short of $O_2$.',
                'Hence $E$ at distance 12 from $O_1$ (6 beyond $O_2$) and $I$ at distance 4 from $O_1$: the ratio $2 : 1$ stamped on both divisions.',
              ],
              answer: 'EO₁ = 12 and EO₂ = 6; IO₁ = 4 and IO₂ = 2 — ratio 2 : 1 both ways',
              figures: [
                {
                  caption: 'The similitude-division drill solved for Exercise 6: the line of centres drawn to scale with E at 12 from O₁ (6 beyond O₂) and I at 4 from O₁ (2 short of O₂), both divisions in the ratio 2 : 1.',
                  svg: geo77SolDivision('Solution diagram: the line of centres to scale with both circles ghosted, the red external point E twelve units from O1 and the red internal point I four units from O1, distances labelled fifteen and five style with the ratio two to one noted.'),
                },
              ],
            },
            {
              q: 'From the external centre $E$ of the witness pair ($r_1 = 3$, $r_2 = 1$, $d = 10$, $EO_1 = 15$), compute the tangent length to each circle and verify the ratio claim.',
              solution: [
                'Sol. Tangent length from $E$ to circle 1: $\\sqrt{EO_1^2 - r_1^2} = \\sqrt{15^2 - 3^2} = \\sqrt{225 - 9} = \\sqrt{216} = 6\\sqrt{6} \\approx 14.6969385$.',
                'Tangent length from $E$ to circle 2: $\\sqrt{EO_2^2 - r_2^2} = \\sqrt{5^2 - 1^2} = \\sqrt{24} = 2\\sqrt{6} \\approx 4.8989795$.',
                'Two-tangent law (7.3) at each circle: both tangents from $E$ to circle 1 measure $6\\sqrt{6} \\approx 14.6969385$; both to circle 2 measure $2\\sqrt{6} \\approx 4.8989795$.',
                'Ratio: $6\\sqrt{6} : 2\\sqrt{6} = 3 : 1 = r_1 : r_2$ — the tangent lengths scale exactly as the radii, the homothety of scale $\\tfrac13$ at work.',
                'Hence $6\\sqrt{6} \\approx 14.6969385$ and $2\\sqrt{6} \\approx 4.8989795$, in ratio $3 : 1$.',
              ],
              answer: '6√6 ≈ 14.6969385 to circle 1 and 2√6 ≈ 4.8989795 to circle 2; ratio 3 : 1',
            },
            {
              q: 'For $r_1 = 5$, $r_2 = 2$, $d = 10$: locate both similitude centres and state the scale of the dilation centred at each that maps circle 1 onto circle 2.',
              solution: [
                'Sol. External: $EO_1 = \\tfrac{10 \\cdot 5}{3} = \\tfrac{50}{3} \\approx 16.6666667$, $EO_2 = \\tfrac{20}{3} \\approx 6.6666667$; check $\\tfrac{50}{3} - \\tfrac{20}{3} = 10 = d$ ✓.',
                'Internal: $IO_1 = \\tfrac{10 \\cdot 5}{7} = \\tfrac{50}{7} \\approx 7.1428571$, $IO_2 = \\tfrac{20}{7} \\approx 2.8571429$; check $\\tfrac{50}{7} + \\tfrac{20}{7} = 10 = d$ ✓.',
                'Scale from $E$: $r_2/r_1 = \\tfrac{2}{5} = 0.4$ (positive — direct rays), mapping radius 5 to radius 2 and $O_1$ to $O_2$ along same-side rays.',
                'Scale from $I$: $-r_2/r_1 = -0.4$ (negative — opposite rays, the half-turn folded in), matching how the transverse tangents swap top for bottom contacts.',
                'Hence centres at $\\bigl(\\tfrac{50}{3}, \\tfrac{20}{3}\\bigr)$ from $O_1$ and $\\bigl(\\tfrac{50}{7}, \\tfrac{20}{7}\\bigr)$ from $O_1$, with scales $0.4$ and $-0.4$.',
              ],
              answer: 'EO₁ = 50/3 ≈ 16.6666667, EO₂ = 20/3 ≈ 6.6666667; IO₁ = 50/7 ≈ 7.1428571, IO₂ = 20/7 ≈ 2.8571429; scales ±2/5 = ±0.4',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Circles of radii 8 and 2 touch externally ($d = 10$). Count the common tangents, describe the tangent at the touch point, and compute the direct tangent segment.',
              solution: [
                'Sol. Census: $d = 10 = r_1 + r_2$, external touch — three common tangents.',
                'Touch point: on the line of centres, 8 from $O_1$ (and 2 from $O_2$); the shared tangent there stands PERPENDICULAR to the line of centres.',
                'Why it is tangent to both: it sits at distance 8 = $r_1$ from $O_1$ and distance $10 - 8 = 2 = r_2$ from $O_2$ — both contact laws at once, at the single shared point.',
                'Direct segment: $\\sqrt{10^2 - (8 - 2)^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8$ exactly.',
                'Hence three tangents (two direct of length 8, one shared at the touch point), and the transverse pair has merged into the shared tangent.',
              ],
              answer: 'three tangents; the shared tangent stands at x = 8 perpendicular to the line of centres; direct segment 8',
            },
            {
              q: 'Compute the angle between the two direct tangents and between the two transverse tangents (a) for the witness pair $r_1 = 3$, $r_2 = 1$, $d = 10$, and (b) for $r_1 = 5$, $r_2 = 1$, $d = 12$.',
              solution: [
                'Sol. (a) Direct tilt: $\\arcsin\\bigl(\\tfrac{r_1 - r_2}{d}\\bigr) = \\arcsin(0.2) = 11.5369590^\\circ$, so the direct pair meets at $2 \\times 11.5369590^\\circ = 23.0739181^\\circ$.',
                'Transverse tilt: $\\arcsin(0.4) = 23.5781785^\\circ$, so the transverse pair meets at $47.1563570^\\circ$ — the wider cone at $I$.',
                '(b) Direct: $2\\arcsin\\bigl(\\tfrac{5 - 1}{12}\\bigr) = 2\\arcsin\\bigl(\\tfrac{1}{3}\\bigr) = 2 \\times 19.4712206^\\circ = 38.9424413^\\circ$.',
                'Transverse for (b): $2\\arcsin\\bigl(\\tfrac{6}{12}\\bigr) = 2 \\times 30^\\circ = 60^\\circ$ — the right-angle-shaped cone, since the sum leg is half the distance.',
                'Hence (a) $23.0739181^\\circ$ and $47.1563570^\\circ$; (b) $38.9424413^\\circ$ and $60^\\circ$.',
              ],
              answer: '(a) direct 23.0739181°, transverse 47.1563570°; (b) direct 38.9424413°, transverse 60°',
            },
            {
              q: 'The witness pulleys ($r_1 = 3$, $r_2 = 1$, $d = 10$) drive an open belt, then a crossed belt. Compute both lengths.',
              solution: [
                'Sol. Open belt straights: $2\\sqrt{10^2 - 2^2} = 2\\sqrt{96} = 19.5959179$.',
                'Open belt wraps: contact radius at $\\arcsin(0.2) = 11.5369590^\\circ$ from the tilt, so contact angle $78.4630410^\\circ$; big pulley wraps $360^\\circ - 2 \\times 78.4630410^\\circ = 203.0739181^\\circ$, length $3\\pi \\times \\tfrac{203.0739181}{180} = 10.6329255$; small pulley wraps $156.9260819^\\circ$, length $2.7388768$.',
                'Open total: $19.5959179 + 10.6329255 + 2.7388768 = 32.9677202$.',
                'Crossed belt: straights $2\\sqrt{100 - 16} = 2\\sqrt{84} = 18.3303028$; each pulley wraps $180^\\circ + 2\\arcsin(0.4) = 227.1563570^\\circ$, total wrap $(3 + 1)\\pi \\times \\tfrac{227.1563570}{180} = 15.8585054$.',
                'Crossed total: $18.3303028 + 15.8585054 = 34.1888082$ — the longer strap, as the crossing must wrap extra.',
              ],
              answer: 'open belt 32.9677202; crossed belt 34.1888082',
              figures: [
                {
                  caption: 'The belt drill solved for Exercise 11: the open belt assembled on the witness pulleys — two straight segments of √96 ≈ 9.7980 each, wrap 10.6329255 on the big pulley and 2.7388768 on the small — totalling 32.9677202.',
                  svg: geo77SolBelt('Solution diagram: the open belt around both witness circles with the two straight amber segments and both wrap arcs labelled, and the arithmetic of the sum thirty two point nine six printed below.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'From the internal centre $I$ of the witness pair ($IO_1 = 7.5$, $IO_2 = 2.5$), compute the tangent length to each circle; verify one of them by the power-of-a-point read.',
              solution: [
                'Sol. To circle 1: $\\sqrt{7.5^2 - 3^2} = \\sqrt{56.25 - 9} = \\sqrt{47.25} = \\tfrac{3\\sqrt{21}}{2} \\approx 6.8738642$.',
                'To circle 2: $\\sqrt{2.5^2 - 1^2} = \\sqrt{6.25 - 1} = \\sqrt{5.25} = \\tfrac{\\sqrt{21}}{2} \\approx 2.2912878$.',
                'Two-tangent law at each circle: both transverse tangents from $I$ deliver equal lengths at circle 1, and equal lengths at circle 2 — the pairs the threaded tangents physically are.',
                'Power check (7.5): the signed power of $I$ with respect to circle 1 is $IO_1^2 - r_1^2 = 56.25 - 9 = 47.25$, and the tangent length is its square root $6.8738642$ ✓ — the same number both ways.',
                'Ratio: $6.8738642 : 2.2912878 = 3 : 1 = r_1 : r_2$; hence $\\tfrac{3\\sqrt{21}}{2} \\approx 6.8738642$ and $\\tfrac{\\sqrt{21}}{2} \\approx 2.2912878$.',
              ],
              answer: '3√21/2 ≈ 6.8738642 and √21/2 ≈ 2.2912878; ratio 3 : 1, power check 47.25 ✓',
            },
            {
              q: 'For $r_1 = 3$, $r_2 = 1$ with centre distance $d = 2.1$, count the common tangents and compute the direct segment; then repeat the count at $d = 1.9$. What happens at $d = 2$ exactly?',
              solution: [
                'Sol. Thresholds: $r_1 + r_2 = 4$ and $|r_1 - r_2| = 2.',
                'At $d = 2.1$: $2 < 2.1 < 4$ — intersecting; count two, both direct.',
                'Direct segment: $\\sqrt{2.1^2 - 2^2} = \\sqrt{4.41 - 4} = \\sqrt{0.41} \\approx 0.6403124$ — a short, nearly radial sliver.',
                'At $d = 1.9$: $1.9 < 2$ — nested; count zero, no common tangent of any kind.',
                'At $d = 2$ exactly: internal touch — the direct segment shrinks to $\\sqrt{0} = 0$, both direct tangents collapse onto the single tangent at the touch point: count one. Hence 2.1 → two (segment $\\sqrt{0.41} \\approx 0.6403124$); 1.9 → zero; 2 → one.',
              ],
              answer: 'd = 2.1: two tangents, direct segment √0.41 ≈ 0.6403124; d = 1.9: zero; d = 2: one',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove the transverse-segment formula: for circles of radii $r_1$, $r_2$ with centres $d \\geq r_1 + r_2$ apart, each transverse common tangent cuts a segment of length $\\sqrt{d^2 - (r_1 + r_2)^2}$. Then evaluate on $r_1 = 3$, $r_2 = 1$, $d = 10$ and say why the value must be smaller than the direct segment’s.',
              solution: [
                'Sol. Slide the transverse tangent parallel to itself, perpendicularly, until it passes through $O_2$.',
                'Because the tangent keeps $O_1$ and $O_2$ on opposite sides, the slide AWAY from $O_2$’s side moves the line further from $O_1$: its distance from $O_1$ becomes $r_1 + r_2$ (was $r_1$, and the slide consumed the $r_2$ gap in the unlucky direction).',
                'Let $F$ be the foot of the perpendicular from $O_1$ to the slid line: triangle $O_1FO_2$ is right at $F$ with $|O_1F| = r_1 + r_2$ and hypotenuse $|O_1O_2| = d$.',
                'Pythagoras: $|FO_2| = \\sqrt{d^2 - (r_1 + r_2)^2}$. The contact radii $O_1C_1$, $O_2C_2$ are the same perpendiculars after unsliding, so $|C_1C_2| = |FO_2|$: the formula.',
                'Witness: $\\sqrt{100 - 16} = \\sqrt{84} = 2\\sqrt{21} \\approx 9.1651514$. Smaller than the direct $\\sqrt{96} = 4\\sqrt{6} \\approx 9.7979590$ because $(r_1 + r_2)^2 = 16$ exceeds $(r_1 - r_2)^2 = 4$: bigger leg subtracted, less remains — and at $d = r_1 + r_2$ nothing remains, which is the census again.',
              ],
              answer: '√(d² − (r₁+r₂)²); witness √84 = 2√21 ≈ 9.1651514, shorter than the direct √96 = 4√6 ≈ 9.7979590',
            },
            {
              q: 'The eclipse exercise. From the external centre $E$ of the witness pair, compute the angle each circle subtends, and show that both equal the angle between the direct tangents. State the transit reading.',
              solution: [
                'Sol. Angular size of circle 1 from $E$: the tangent from $E$ touches at distance $\\sqrt{15^2 - 3^2} = 6\\sqrt{6}$, and the half-angle satisfies $\\sin = \\tfrac{3}{15} = \\tfrac{1}{5}$, so the disc subtends $2\\arcsin\\bigl(\\tfrac{3}{15}\\bigr) = 2\\arcsin(0.2) = 23.0739181^\\circ$.',
                'Angular size of circle 2 from $E$: half-angle $\\tfrac{1}{5}$ again, so $2\\arcsin\\bigl(\\tfrac{1}{5}\\bigr) = 23.0739181^\\circ$ — the SAME angle.',
                'The direct tangents are exactly the two grazing sight lines from $E$, one per side of the twin discs, so the angle between them IS the common angular size: $23.0739181^\\circ$, engine-verified.',
                'Why equal had to hold: $E$ divides the centres in ratio $3 : 1 = r_1 : r_2$, so $\\tfrac{r_1}{EO_1} = \\tfrac{r_2}{EO_2}$ — equal size-to-distance ratios, equal angles, the defining property of the similitude centre.',
                'Transit reading: a smaller nearer disc shares the rim of a larger farther one precisely when viewed from a similitude centre; at such a viewpoint an eclipse total, off it the nearer disc’s silhouette either falls short (annular) or overspills (partial).',
              ],
              answer: 'both subtend 2 arcsin(1/5) = 23.0739181°, equal to the direct-tangent angle — the similitude property, seen',
            },
          ],
        },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

/* ================================================================== */
/* lesson 7.8 — from docs/research/geo-ch07-wip/part-geo708.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — slate family,       */
/* the triangle-centre chapter of the circle book)                     */
/* ------------------------------------------------------------------ */
const c78 = {
  ink: '#14532d', // primary text — deep slate ink
  mid: '#0f766e', // mid slate — triangle edges, structure
  teal: '#0f766e', // captions, Euler line, secondary structure
  amber: '#d97706', // medians, centroid, incircle
  orange: '#ea580c', // accent — radii, highlights, excircles
  red: '#dc2626', // orthocentre, altitudes, marked points
  green: '#16a34a', // circumcentre, bisectors, the nine-point circle
  panel: '#f5f5f4', // slate tinted fill
  panel2: '#fef3c7', // amber tinted fill (inset)
  sep: '#ccfbf1', // light separators (panel frames)
  faint: '#5eead4', // faint grids, ghost circles
  white: '#ffffff',
  paper: '#fffdf5',
}
const f78 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo78 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo78Txt = (
  x: number, y: number, s: string,
  size = 13, color = c78.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f78}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo78Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c78.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo78Dot = (x: number, y: number, color = c78.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo78Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo78RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c78.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo78Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const geo78Arrow = (
  x1: number, y1: number, x2: number, y2: number, color = c78.amber, w = 2,
  dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return geo78Line(x1, y1, x2, y2, color, w, dash) + geo78Head(x2, y2, a, color, 8)
}

const geo78Circ = (cx: number, cy: number, r: number, color = c78.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo78Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** equal-length tick marks across a point, drawn at angle ang (deg) */
const geo78Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 5, gap = 6): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo78Line(x + ux * o - uy * half, y + uy * o + ux * half, x + ux * o + uy * half, y + uy * o - ux * half, color, 2.2)
  }
  return s
}

const geo78Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g78num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/* the shared witness window: math (x, y) sits at pixel (66 + 62x, 386 − 62y) */
const wpx = (x: number): number => 66 + 62 * x
const wpy = (y: number): number => 386 - 62 * y
/** faint integer grid over the witness window */
const geo78Grid = (): string => {
  let s = ''
  for (let x = 0; x <= 7; x++) s += geo78Line(wpx(x), wpy(0), wpx(x), wpy(4), c78.faint, 1.2)
  for (let y = 0; y <= 4; y++) s += geo78Line(wpx(0), wpy(y), wpx(7), wpy(y), c78.faint, 1.2)
  return s
}
/** the witness triangle edges */
const geo78Tri = (w = 3): string =>
  geo78Poly([[wpx(0), wpy(0)], [wpx(6), wpy(0)], [wpx(2), wpy(4)]], c78.paper, 0.5, c78.mid, w)
const A78: [number, number] = [wpx(0), wpy(0)], B78: [number, number] = [wpx(6), wpy(0)], C78: [number, number] = [wpx(2), wpy(4)]
const H78: [number, number] = [wpx(2), wpy(2)], O78: [number, number] = [wpx(3), wpy(1)], G78: [number, number] = [wpx(8 / 3), wpy(4 / 3)], N78: [number, number] = [wpx(2.5), wpy(1.5)]

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — three centres, one triangle (the assembly)         */
/* ------------------------------------------------------------------ */
const geo78ThreeCentres = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE WITNESS TRIANGLE: THREE CENTRES, ONE FIGURE', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Tri())
  // two altitudes (red dashed), two medians (amber dashed), two bisectors (green dashed)
  parts.push(geo78Line(B78[0], B78[1], wpx(1.2), wpy(2.4), c78.red, 2, '7 5'))
  parts.push(geo78Line(C78[0], C78[1], wpx(2), wpy(0), c78.red, 2, '7 5'))
  parts.push(geo78Line(B78[0], B78[1], wpx(1), wpy(2), c78.amber, 2, '7 5'))
  parts.push(geo78Line(C78[0], C78[1], wpx(3), wpy(0), c78.amber, 2, '7 5'))
  parts.push(geo78Line(wpx(3), wpy(0), wpx(3), 120, c78.green, 2, '7 5'))
  parts.push(geo78Line(wpx(0), wpy(3), wpx(5), wpy(0.5), c78.green, 2, '7 5'))
  // side-midpoint anchors (small ink dots)
  parts.push(geo78Dot(wpx(3), wpy(0), c78.mid, 3))
  parts.push(geo78Dot(wpx(4), wpy(2), c78.mid, 3))
  parts.push(geo78Dot(wpx(1), wpy(2), c78.mid, 3))
  // vertices + centres
  parts.push(geo78Dot(A78[0], A78[1], c78.ink, 4.5))
  parts.push(geo78Dot(B78[0], B78[1], c78.ink, 4.5))
  parts.push(geo78Dot(C78[0], C78[1], c78.ink, 4.5))
  parts.push(geo78Dot(H78[0], H78[1], c78.red, 5))
  parts.push(geo78Dot(G78[0], G78[1], c78.amber, 5))
  parts.push(geo78Dot(O78[0], O78[1], c78.green, 5))
  parts.push(geo78Txt(A78[0], 407, 'A', 12.5, c78.ink))
  parts.push(geo78Txt(B78[0], 407, 'B', 12.5, c78.ink))
  parts.push(geo78Txt(C78[0], 122, 'C', 12.5, c78.ink))
  parts.push(geo78Txt(200, 256, 'H', 12.5, c78.red, 'start', '700'))
  parts.push(geo78Txt(222, 308, 'G', 12.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(259.2, 337.1, 'O', 12.5, c78.green, 'start', '700'))
  // legend (one row under the grid — nothing strokes it)
  parts.push(geo78Txt(130, 436, 'altitudes: H (2, 2)', 11.5, c78.red, 'start'))
  parts.push(geo78Txt(300, 436, 'medians: G (8/3, 4/3)', 11.5, c78.amber, 'start'))
  parts.push(geo78Txt(470, 436, 'bisectors: O (3, 1)', 11.5, c78.green, 'start'))
  parts.push(geo78Txt(320, 458, 'two lines per family locate the centre; the third is forced to follow', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the altitude computation: slopes, feet, H          */
/* ------------------------------------------------------------------ */
const geo78Altitudes = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE ALTITUDE MACHINE: TWO SLOPES, ONE INTERSECTION', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Tri())
  parts.push(geo78Line(B78[0], B78[1], wpx(1.2), wpy(2.4), c78.red, 2.2, '7 5'))
  parts.push(geo78Line(C78[0], C78[1], wpx(2), wpy(0), c78.red, 2.2, '7 5'))
  parts.push(geo78Dot(wpx(1.2), wpy(2.4), c78.amber, 4))
  parts.push(geo78Dot(wpx(2), wpy(0), c78.amber, 4))
  parts.push(geo78Dot(H78[0], H78[1], c78.red, 5))
  // right-angle marks: at the foot on AB, at the foot on AC, at H
  parts.push(geo78RA(wpx(2), wpy(0), 1, 0, 0, -1, 13, c78.red))
  parts.push(geo78RA(wpx(1.2), wpy(2.4), 0.8944, 0.4472, -0.4472, 0.8944, 13, c78.red))
  parts.push(geo78RA(H78[0], H78[1], 0, 1, 0.8944, 0.4472, 13, c78.red))
  parts.push(geo78Txt(A78[0], 407, 'A (0, 0)', 12, c78.ink))
  parts.push(geo78Txt(B78[0], 407, 'B (6, 0)', 12, c78.ink))
  parts.push(geo78Txt(C78[0], 122, 'C (2, 4)', 12, c78.ink))
  parts.push(geo78Txt(110, 218, 'AC: slope 2', 11.5, c78.amber, 'end'))
  parts.push(geo78Txt(128, 252, 'foot (1.2, 2.4)', 11.5, c78.amber, 'end'))
  parts.push(geo78Txt(340, 352, 'slope −1/2', 11.5, c78.red, 'end'))
  parts.push(geo78Txt(184, 300, 'x = 2', 11.5, c78.red, 'end'))
  parts.push(geo78Txt(186, 338, 'from C', 11.5, c78.red, 'end'))
  parts.push(geo78Txt(200, 256, 'H (2, 2)', 11.5, c78.red, 'start', '700'))
  parts.push(geo78Txt(320, 456, 'AC has slope 2 so the altitude from B has slope −1/2;', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'AB is horizontal so the altitude from C is x = 2; they meet at H (2, 2)', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the circumcentre: bisectors and R = √10            */
/* ------------------------------------------------------------------ */
const geo78Circum = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE CIRCUMCENTRE: THE BISECTORS MEET WHERE THE DISTANCES AGREE', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Tri())
  // the circumcircle through A, B, C (top arc drawn; radius √10 × 62 = 196.1)
  parts.push(geo78Arc(O78[0], O78[1], Math.sqrt(10) * 62, 2.8198, 6.6042, c78.faint, 2))
  parts.push(geo78Line(wpx(3), wpy(0), wpx(3), 120, c78.green, 2.2, '7 5'))
  parts.push(geo78Line(wpx(0), wpy(3), wpx(5), wpy(0.5), c78.green, 2.2, '7 5'))
  parts.push(geo78RA(wpx(3), wpy(0), 1, 0, 0, -1, 12, c78.green))
  parts.push(geo78RA(wpx(1), wpy(2), 0.4472, -0.8944, 0.8944, 0.4472, 12, c78.green))
  // the three radii
  parts.push(geo78Line(O78[0], O78[1], A78[0], A78[1], c78.orange, 2))
  parts.push(geo78Line(O78[0], O78[1], B78[0], B78[1], c78.orange, 2))
  parts.push(geo78Line(O78[0], O78[1], C78[0], C78[1], c78.orange, 2))
  parts.push(geo78Dot(A78[0], A78[1], c78.ink, 4.5))
  parts.push(geo78Dot(B78[0], B78[1], c78.ink, 4.5))
  parts.push(geo78Dot(C78[0], C78[1], c78.ink, 4.5))
  parts.push(geo78Dot(O78[0], O78[1], c78.green, 5))
  parts.push(geo78Txt(A78[0], 407, 'A', 12.5, c78.ink))
  parts.push(geo78Txt(B78[0], 407, 'B', 12.5, c78.ink))
  parts.push(geo78Txt(C78[0], 122, 'C', 12.5, c78.ink))
  parts.push(geo78Txt(240, 314, 'O (3, 1)', 11.5, c78.green, 'end', '700'))
  parts.push(geo78Txt(146, 346, '√10', 11.5, c78.orange, 'end'))
  parts.push(geo78Txt(340, 372, '√10', 11.5, c78.orange, 'middle'))
  parts.push(geo78Txt(208, 224, '√10', 11.5, c78.orange, 'end'))
  parts.push(geo78Txt(320, 456, 'the bisector of AB (x = 3) and of AC (through (1, 2), slope −1/2)', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'meet at O (3, 1); OA = OB = OC = √10 ≈ 3.1622777', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — Euler's line: collinear, ratio 1 : 2               */
/* ------------------------------------------------------------------ */
const geo78EulerLine = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'EULER\u2019S LINE: O, G, H ON ONE LINE, THE RATIO 1 : 2', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Poly([A78, B78, C78], c78.paper, 0.4, c78.faint, 2))
  // the Euler line y = −x + 4, from (−0.6, 4.6) to (5, −1)
  parts.push(geo78Line(wpx(-0.6), wpy(4.6), wpx(5), wpy(-1), c78.teal, 2.5))
  // the two vectors and the ratio ticks
  parts.push(geo78Arrow(O78[0], O78[1], G78[0], G78[1], c78.amber, 2.2))
  parts.push(geo78Arrow(G78[0], G78[1], H78[0], H78[1], c78.red, 2.2))
  parts.push(geo78Tick(241.7, 313.7, 135, c78.amber, 1, 5, 6))
  parts.push(geo78Tick(210.7, 282.7, 135, c78.red, 2, 5, 6))
  parts.push(geo78Dot(H78[0], H78[1], c78.red, 5))
  parts.push(geo78Dot(G78[0], G78[1], c78.amber, 5))
  parts.push(geo78Dot(O78[0], O78[1], c78.green, 5))
  parts.push(geo78Dot(N78[0], N78[1], c78.ink, 3.5))
  parts.push(geo78Txt(262, 330, 'O', 12.5, c78.green, 'start', '700'))
  parts.push(geo78Txt(218, 306, 'G', 12.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(200, 256, 'H', 12.5, c78.red, 'start', '700'))
  parts.push(geo78Txt(232, 292, 'N', 12, c78.ink, 'start', '700'))
  parts.push(geo78Txt(268, 358, 'OG = (−1/3, 1/3)', 11.5, c78.amber, 'end'))
  parts.push(geo78Txt(196, 240, 'GH = (−2/3, 2/3) = 2 × OG', 11.5, c78.red, 'start'))
  parts.push(geo78Txt(248, 310, '1', 11.5, c78.amber, 'start'))
  parts.push(geo78Txt(216, 278, '2', 11.5, c78.red, 'start'))
  parts.push(geo78Txt(325.7, 463.7, 'OG = (−1/3, 1/3), GH = (−2/3, 2/3) = 2 × OG — the ratio 1 : 2, with N waiting', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the vector identity H = 3G − 2O                    */
/* ------------------------------------------------------------------ */
const geo78Vector = (aria: string): string => {
  const parts: string[] = []
  const u = 52, ox = 58, oy = 420
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'THE VECTOR IDENTITY: H = 3G − 2O', 13, c78.ink, 'middle', '700'))
  for (let x = 0; x <= 8; x++) parts.push(geo78Line(px(x), py(0), px(x), py(4.5), c78.faint, 1.2))
  for (let y = 0; y <= 4; y++) parts.push(geo78Line(px(0), py(y), px(8.5), py(y), c78.faint, 1.2))
  parts.push(geo78Arrow(px(0), py(0), px(3), py(1), c78.green, 2.4))
  parts.push(geo78Arrow(px(0), py(0), px(8), py(4), c78.amber, 2, '6 4'))
  parts.push(geo78Arrow(px(0), py(0), px(2), py(2), c78.red, 2.4))
  parts.push(geo78Arrow(px(8), py(4), px(2), py(2), c78.red, 2, '6 4'))
  parts.push(geo78Dot(px(3), py(1), c78.green, 5))
  parts.push(geo78Dot(px(8 / 3), py(4 / 3), c78.amber, 5))
  parts.push(geo78Dot(px(2), py(2), c78.red, 5))
  parts.push(geo78Dot(px(6), py(2), c78.teal, 4))
  parts.push(geo78Dot(px(8), py(4), c78.amber, 4))
  parts.push(geo78Txt(222, 372, 'O', 12.5, c78.green, 'start', '700'))
  parts.push(geo78Txt(188, 344, 'G', 12.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(160, 306, 'H', 12.5, c78.red, 'end', '700'))
  parts.push(geo78Txt(214, 392, 'O (3, 1)', 11.5, c78.green))
  parts.push(geo78Txt(376, 312, '2O (6, 2)', 11.5, c78.teal, 'start'))
  parts.push(geo78Txt(480, 200, '3G (8, 4)', 11.5, c78.amber, 'start'))
  parts.push(geo78Txt(306, 250, '−2o', 11.5, c78.red))
  parts.push(geo78Txt(486, 244, 'o = (3, 1)', 11.5, c78.green, 'start'))
  parts.push(geo78Txt(503.5, 263.7, 'g = (8/3, 4/3)', 11.5, c78.amber, 'start'))
  parts.push(geo78Txt(486, 284, 'h = (2, 2)', 11.5, c78.red, 'start'))
  parts.push(geo78Txt(486, 304, '3g − 2o = h', 11.5, c78.ink, 'start', '700'))
  parts.push(geo78Txt(320, 458, '3g = (8, 4); subtract 2o = (6, 2) and you land on h = (2, 2): H = 3G − 2O', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the nine points, three families                    */
/* ------------------------------------------------------------------ */
const geo78NinePoints = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE NINE POINTS: THREE FAMILIES, ONE TRIANGLE', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Tri())
  // the nine-point circle preview (dashed green)
  parts.push(geo78Circ(N78[0], N78[1], (Math.sqrt(10) / 2) * 62, c78.green, 2, '5 5'))
  // side midpoints (red)
  parts.push(geo78Dot(wpx(3), wpy(0), c78.red, 4.5))
  parts.push(geo78Dot(wpx(4), wpy(2), c78.red, 4.5))
  parts.push(geo78Dot(wpx(1), wpy(2), c78.red, 4.5))
  // altitude feet (amber)
  parts.push(geo78Dot(wpx(2), wpy(0), c78.amber, 4.5))
  parts.push(geo78Dot(wpx(1.2), wpy(2.4), c78.amber, 4.5))
  parts.push(geo78Dot(wpx(3), wpy(3), c78.amber, 4.5))
  // Euler midpoints (green)
  parts.push(geo78Dot(wpx(1), wpy(1), c78.green, 4.5))
  parts.push(geo78Dot(wpx(4), wpy(1), c78.green, 4.5))
  parts.push(geo78Dot(wpx(2), wpy(3), c78.green, 4.5))
  parts.push(geo78Dot(A78[0], A78[1], c78.ink, 4.5))
  parts.push(geo78Dot(B78[0], B78[1], c78.ink, 4.5))
  parts.push(geo78Dot(C78[0], C78[1], c78.ink, 4.5))
  parts.push(geo78Txt(A78[0], 407, 'A', 12.5, c78.ink))
  parts.push(geo78Txt(B78[0], 407, 'B', 12.5, c78.ink))
  parts.push(geo78Txt(C78[0], 122, 'C', 12.5, c78.ink))
  parts.push(geo78Txt(258, 404, 'S (3, 0)', 11, c78.red, 'start'))
  parts.push(geo78Txt(322, 254, 'S (4, 2)', 11, c78.red, 'start'))
  parts.push(geo78Txt(120, 254, 'S (1, 2)', 11, c78.red, 'end'))
  parts.push(geo78Txt(184, 404, 'F (2, 0)', 11, c78.amber, 'end'))
  parts.push(geo78Txt(132, 228, 'F (1.2, 2.4)', 11, c78.amber, 'end'))
  parts.push(geo78Txt(258, 192, 'F (3, 3)', 11, c78.amber, 'start'))
  parts.push(geo78Txt(149.5, 305.7, 'E (1, 1)', 11, c78.green))
  parts.push(geo78Txt(318, 346, 'E (4, 1)', 11, c78.green, 'start'))
  parts.push(geo78Txt(200, 186, 'E (2, 3)', 11, c78.green))
  // legend
  parts.push(geo78Dot(472, 136, c78.red, 4))
  parts.push(geo78Txt(502.5, 138.7, 'side midpoints', 11.5, c78.red, 'start'))
  parts.push(geo78Dot(472, 160, c78.amber, 4))
  parts.push(geo78Txt(486, 164, 'altitude feet', 11.5, c78.amber, 'start'))
  parts.push(geo78Dot(472, 184, c78.green, 4))
  parts.push(geo78Txt(486, 188, 'Euler midpoints', 11.5, c78.green, 'start'))
  parts.push(geo78Txt(491.7, 213.7, '(midpoints to H)', 11, c78.teal, 'start'))
  parts.push(geo78Txt(320, 456, 'all nine points in place — the dashed circle they share', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'is the nine-point circle: centre N (2.5, 1.5), radius √10/2 ≈ 1.5811388', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the nine-point circle: R/2 vs R                    */
/* ------------------------------------------------------------------ */
const geo78NPCircle = (aria: string): string => {
  const parts: string[] = []
  const u = 58, ox = 60, oy = 295
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'THE NINE-POINT CIRCLE: RADIUS R/2, CENTRE THE MIDPOINT OF OH', 13, c78.ink, 'middle', '700'))
  for (let x = 0; x <= 6; x++) parts.push(geo78Line(px(x), py(-2.2), px(x), py(4.2), c78.faint, 1.2))
  for (let y = -2; y <= 4; y++) parts.push(geo78Line(px(0), py(y), px(6), py(y), c78.faint, 1.2))
  parts.push(geo78Poly([[px(0), py(0)], [px(6), py(0)], [px(2), py(4)]], c78.paper, 0.4, c78.mid, 2.5))
  parts.push(geo78Circ(px(3), py(1), Math.sqrt(10) * u, c78.faint, 2, '6 5'))
  parts.push(geo78Circ(px(2.5), py(1.5), (Math.sqrt(10) / 2) * u, c78.green, 2.6))
  parts.push(geo78Line(px(3), py(1), px(6), py(0), c78.orange, 2))
  parts.push(geo78Line(px(2.5), py(1.5), px(4), py(2), c78.green, 2))
  // the nine points
  const S: Array<[number, number]> = [[3, 0], [4, 2], [1, 2]]
  const F: Array<[number, number]> = [[2, 0], [1.2, 2.4], [3, 3]]
  const E: Array<[number, number]> = [[1, 1], [4, 1], [2, 3]]
  S.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.red, 4)))
  F.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.amber, 4)))
  E.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.green, 4)))
  parts.push(geo78Dot(px(0), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(6), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(2), py(4), c78.ink, 4.5))
  parts.push(geo78Dot(px(2), py(2), c78.red, 5))
  parts.push(geo78Dot(px(3), py(1), c78.green, 5))
  parts.push(geo78Dot(px(2.5), py(1.5), c78.ink, 5))
  parts.push(geo78Txt(px(0), py(0) + 18, 'A', 12, c78.ink))
  parts.push(geo78Txt(px(6), py(0) + 18, 'B', 12, c78.ink))
  parts.push(geo78Txt(px(2), py(4) - 14, 'C', 12, c78.ink))
  parts.push(geo78Txt(164, 174, 'H', 12.5, c78.red, 'end', '700'))
  parts.push(geo78Txt(244, 250, 'O', 12.5, c78.green, 'start', '700'))
  parts.push(geo78Txt(196, 202, 'N', 12.5, c78.ink, 'end', '700'))
  parts.push(geo78Txt(320, 246, 'R = √10', 11.5, c78.orange, 'start'))
  parts.push(geo78Txt(229.5, 178.3, 'R/2 = √10/2', 11.5, c78.green, 'start'))
  parts.push(geo78Txt(320, 458, 'centre N (2.5, 1.5), the midpoint of OH; radius √10/2 ≈ 1.5811388 = R/2', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the homothety proof: two images, one circle        */
/* ------------------------------------------------------------------ */
const geo78Homothety = (aria: string): string => {
  const parts: string[] = []
  const u = 58, ox = 60, oy = 295
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'THE HOMOTHETY PROOF: TWO SCALED COPIES, ONE CIRCLE', 13, c78.ink, 'middle', '700'))
  for (let x = 0; x <= 6; x++) parts.push(geo78Line(px(x), py(-2.2), px(x), py(4.2), c78.faint, 1.2))
  for (let y = -2; y <= 4; y++) parts.push(geo78Line(px(0), py(y), px(6), py(y), c78.faint, 1.2))
  parts.push(geo78Poly([[px(0), py(0)], [px(6), py(0)], [px(2), py(4)]], c78.paper, 0.4, c78.mid, 2.5))
  parts.push(geo78Circ(px(3), py(1), Math.sqrt(10) * u, c78.faint, 2, '6 5'))
  parts.push(geo78Circ(px(2.5), py(1.5), (Math.sqrt(10) / 2) * u, c78.green, 2.6))
  // rays from H to the vertices, with the Euler midpoints as images
  parts.push(geo78Line(px(2), py(2), px(0), py(0), c78.red, 1.8, '5 4'))
  parts.push(geo78Line(px(2), py(2), px(6), py(0), c78.red, 1.8, '5 4'))
  parts.push(geo78Line(px(2), py(2), px(2), py(4), c78.red, 1.8, '5 4'))
  parts.push(geo78Dot(px(1), py(1), c78.green, 4))
  parts.push(geo78Dot(px(4), py(1), c78.green, 4))
  parts.push(geo78Dot(px(2), py(3), c78.green, 4))
  // one G-homothety representative: A lands on the midpoint of BC
  parts.push(geo78Arrow(px(2.5), py(1.5), px(4), py(2), c78.amber, 2))
  parts.push(geo78Dot(px(4), py(2), c78.red, 4))
  parts.push(geo78Dot(px(0), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(6), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(2), py(4), c78.ink, 4.5))
  parts.push(geo78Dot(px(2), py(2), c78.red, 5))
  parts.push(geo78Dot(px(2.5), py(1.5), c78.amber, 5))
  parts.push(geo78Txt(164, 174, 'H', 12.5, c78.red, 'end', '700'))
  parts.push(geo78Txt(196, 204, 'G', 12.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(186.0, 110.4, 'image of C', 11, c78.green, 'start'))
  parts.push(geo78Txt(98, 254, 'image of A', 11, c78.green, 'end'))
  parts.push(geo78Txt(324, 236, 'image of B', 11, c78.green, 'start'))
  parts.push(geo78Txt(184, 172, 'H, scale 1/2', 11, c78.red, 'start'))
  parts.push(geo78Txt(247.5, 169.8, 'scale −1/2', 11, c78.amber, 'start'))
  parts.push(geo78Txt(320, 456, 'homothety H scale 1/2 → the Euler-midpoint circle; homothety G scale −1/2 →', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'the side-midpoint circle — 3G = H + 2O makes the two images ONE circle', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the generalization register: three panels          */
/* ------------------------------------------------------------------ */
const geo78Panels = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE GENERALIZATION REGISTER: THE SAME MACHINE, RERUN', 13, c78.ink, 'middle', '700'))
  const frame = (x: number): string =>
    `<rect x="${x}" y="58" width="186" height="346" fill="${c78.paper}" stroke="${c78.sep}" stroke-width="1.5"/>`
  parts.push(frame(16), frame(226), frame(436))
  parts.push(geo78Txt(109, 48, '1. ANOTHER TRIANGLE', 11.5, c78.ink, 'middle', '700'))
  parts.push(geo78Txt(319, 48, '2. THE EQUILATERAL', 11.5, c78.ink, 'middle', '700'))
  parts.push(geo78Txt(529, 48, '3. THE RIGHT TRIANGLE', 11.5, c78.ink, 'middle', '700'))
  // panel 1: A(0,0), B(4,0), C(1,3) — u = 34, ox = 36, oy = 330
  {
    const px = (x: number): number => 36 + x * 34
    const py = (y: number): number => 330 - y * 34
    parts.push(geo78Poly([[px(0), py(0)], [px(4), py(0)], [px(1), py(3)]], c78.panel, 0.5, c78.mid, 2))
    parts.push(geo78Line(19, py(1), 196, py(1), c78.teal, 2))
    parts.push(geo78Circ(px(1.5), py(1), (Math.sqrt(5) / 2) * 34, c78.green, 2))
    const S: Array<[number, number]> = [[2, 0], [2.5, 1.5], [0.5, 1.5]]
    const F: Array<[number, number]> = [[1, 0], [0.4, 1.2], [2, 2]]
    const E: Array<[number, number]> = [[0.5, 0.5], [2.5, 0.5], [1, 2]]
    S.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.red, 2.8)))
    F.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.amber, 2.8)))
    E.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.green, 2.8)))
    parts.push(geo78Dot(px(1), py(1), c78.red, 3.5))
    parts.push(geo78Dot(px(1.5), py(1), c78.ink, 3.5))
    parts.push(geo78Dot(px(2), py(1), c78.green, 3.5))
    parts.push(geo78Tick(px(5 / 3), py(1), 90, c78.amber, 1, 5, 6))
    parts.push(geo78Txt(67.2, 293.3, 'H', 11.5, c78.red, 'end', '700'))
    parts.push(geo78Txt(84, 284, 'N', 11.5, c78.ink, 'end', '700'))
    parts.push(geo78Txt(108, 314, 'O', 11.5, c78.green, 'start', '700'))
    parts.push(geo78Txt(109, 414, 'A(0,0), B(4,0), C(1,3)', 11.5, c78.ink))
    parts.push(geo78Txt(109, 430, 'R = √5, nine-point R/2', 11.5, c78.teal))
  }
  // panel 2: the equilateral collapse A(0,0), B(2,0), C(1,√3) — u = 62, ox = 257, oy = 320
  {
    const px = (x: number): number => 257 + x * 62
    const py = (y: number): number => 320 - y * 62
    const s3 = Math.sqrt(3)
    parts.push(geo78Poly([[px(0), py(0)], [px(2), py(0)], [px(1), py(s3)]], c78.panel, 0.5, c78.mid, 2))
    parts.push(geo78Circ(px(1), py(s3 / 3), (1 / s3) * 62, c78.green, 2))
    // feet coincide with side midpoints: amber under red
    const SA: Array<[number, number]> = [[1, 0], [1.5, s3 / 2], [0.5, s3 / 2]]
    SA.forEach((p) => {
      parts.push(geo78Dot(px(p[0]), py(p[1]), c78.amber, 4))
      parts.push(geo78Dot(px(p[0]), py(p[1]), c78.red, 2.5))
    })
    const E: Array<[number, number]> = [[0.5, s3 / 6], [1.5, s3 / 6], [1, 2 * s3 / 3]]
    E.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.green, 3)))
    parts.push(geo78Dot(px(1), py(s3 / 3), c78.red, 4))
    parts.push(geo78Txt(319, 338, 'O = G = H', 11, c78.red, 'middle', '700'))
    parts.push(geo78Txt(319, 414, 'equilateral: O = G = H', 11.5, c78.ink))
    parts.push(geo78Txt(319, 430, 'the Euler line shrinks', 11.5, c78.teal))
  }
  // panel 3: the right triangle A(0,0), B(4,0), C(0,3) — u = 34, ox = 446, oy = 330
  {
    const px = (x: number): number => 446 + x * 34
    const py = (y: number): number => 330 - y * 34
    parts.push(geo78Poly([[px(0), py(0)], [px(4), py(0)], [px(0), py(3)]], c78.panel, 0.5, c78.mid, 2))
    parts.push(geo78RA(px(0), py(0), 1, 0, 0, -1, 12, c78.ink))
    parts.push(geo78Line(px(0), py(0), 580, 229.5, c78.teal, 2))
    parts.push(geo78Circ(px(1), py(0.75), 1.25 * 34, c78.green, 2))
    parts.push(geo78Dot(px(2), py(0), c78.red, 2.8))
    parts.push(geo78Dot(px(2), py(1.5), c78.green, 4))
    parts.push(geo78Dot(px(2), py(1.5), c78.red, 2.5))
    parts.push(geo78Dot(px(0), py(1.5), c78.green, 4))
    parts.push(geo78Dot(px(0), py(1.5), c78.red, 2.5))
    parts.push(geo78Dot(px(1.44), py(1.92), c78.amber, 2.8))
    parts.push(geo78Dot(px(0), py(0), c78.red, 4))
    parts.push(geo78Dot(px(0), py(0), c78.green, 2.5))
    parts.push(geo78Dot(px(4 / 3), py(1), c78.amber, 3))
    parts.push(geo78Dot(px(1), py(0.75), c78.ink, 3.5))
    parts.push(geo78Txt(439.7, 341.0, 'H = A', 11.5, c78.red, 'end', '700'))
    parts.push(geo78Txt(472, 300, 'N', 11.5, c78.ink, 'end', '700'))
    parts.push(geo78Txt(524, 274, 'O', 11.5, c78.green, 'start', '700'))
    parts.push(geo78Txt(529, 414, 'right angle at A: H = A', 11.5, c78.ink))
    parts.push(geo78Txt(529, 430, 'five distinct nine points', 11.5, c78.teal))
  }
  parts.push(geo78Txt(320, 448, 'nothing was special about the witness:', 12, c78.teal))
  parts.push(geo78Txt(320, 462, 'every triangle owns its Euler line and its nine-point circle', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F10 — Feuerbach: stated, witnessed, deferred            */
/* ------------------------------------------------------------------ */
const geo78Feuerbach = (aria: string): string => {
  const parts: string[] = []
  const u = 27, ox = 170, oy = 310
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'FEUERBACH\u2019S THEOREM: STATED HERE, WITNESSED HERE, PROVED LATER', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Poly([[px(0), py(0)], [px(6), py(0)], [px(2), py(4)]], c78.paper, 0.5, c78.mid, 2))
  // incircle, nine-point circle, three excircles (the excircles are clipped
  // to the plate: they are huge dashed witnesses, not page-filling circles)
  parts.push(`<defs><clipPath id="feuerClip"><rect x="0" y="0" width="640" height="480"/></clipPath></defs>`)
  parts.push(`<g clip-path="url(#feuerClip)">` +
    geo78Circ(px(8.0645), py(4.9841), 4.9841 * u, c78.orange, 2, '6 5') +
    geo78Circ(px(-2.0645), py(3.3404), 3.3404 * u, c78.orange, 2, '6 5') +
    geo78Circ(px(3.5924), py(-5.8126), 5.8126 * u, c78.orange, 2, '6 5') +
    `</g>`)
  parts.push(geo78Circ(px(2.4076), py(1.4880), 1.4880 * u, c78.amber, 2.2))
  parts.push(geo78Circ(px(2.5), py(1.5), (Math.sqrt(10) / 2) * u, c78.green, 2.6))
  // tangency points
  parts.push(geo78Dot(px(0.932), py(1.296), c78.red, 3.5))
  parts.push(geo78Dot(px(3.8401), py(2.3391), c78.red, 3))
  parts.push(geo78Dot(px(1.0336), py(2.0913), c78.red, 3))
  parts.push(geo78Dot(px(2.7336), py(-0.0638), c78.red, 3))
  parts.push(geo78Dot(px(2.5), py(1.5), c78.ink, 4))
  parts.push(geo78Txt(162, 326, 'A', 12, c78.ink))
  parts.push(geo78Txt(340, 326, 'B', 12, c78.ink))
  parts.push(geo78Txt(224, 188, 'C', 12, c78.ink))
  parts.push(geo78Txt(280, 226, 'nine-point circle', 11.5, c78.green, 'start'))
  parts.push(geo78Txt(204, 304, 'incircle', 11.5, c78.amber, 'start'))
  parts.push(geo78Txt(420, 140, 'A-excircle', 11.5, c78.orange, 'start'))
  parts.push(geo78Txt(30, 150, 'B-excircle', 11.5, c78.orange, 'start'))
  parts.push(geo78Txt(300, 440, 'C-excircle', 11.5, c78.orange, 'start'))
  parts.push(geo78Txt(188, 268, 'F', 12, c78.red, 'end', '700'))
  parts.push(geo78Txt(244, 262, 'N', 12, c78.ink, 'start', '700'))
  // the ×8 zoom inset on the tangency
  parts.push(`<rect x="470" y="150" width="160" height="130" fill="${c78.panel2}" stroke="${c78.sep}" stroke-width="1.5"/>`)
  parts.push(geo78Txt(515.7, 170.3, '×8 zoom at F', 11, c78.ink, 'middle', '700'))
  // the inset is a true 8x zoom about F: both circle centres and radii are
  // scaled from the witness, so the two circles kiss at F exactly as claimed
  const zf = 8
  const nC: [number, number] = [550 + (2.5 - 0.932) * zf, 215 - (1.5 - 1.296) * zf]
  const iC: [number, number] = [550 + (2.4076 - 0.932) * zf, 215 - (1.488 - 1.296) * zf]
  parts.push(geo78Circ(nC[0], nC[1], (Math.sqrt(10) / 2) * zf, c78.green, 2.2))
  parts.push(geo78Circ(iC[0], iC[1], 1.488 * zf, c78.amber, 2))
  parts.push(geo78Dot(550, 215, c78.red, 3.5))
  parts.push(geo78Txt(476, 184.8, 'nine-point', 11, c78.green, 'start'))
  parts.push(geo78Txt(476, 200, 'circle', 11, c78.green, 'start'))
  parts.push(geo78Txt(476, 262, 'incircle', 11, c78.amber, 'start'))
  parts.push(geo78Txt(622, 240, 'the Feuerbach point', 11, c78.ink, 'end'))
  parts.push(geo78Txt(320, 452, 'Feuerbach (stated, proved in the trigonometry book): the nine-point circle', 12, c78.teal))
  parts.push(geo78Txt(331.1, 468, 'touches the incircle at F and all three excircles: |NI| = R/2 − r, witnessed', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the find-the-centres drill (right triangle)    */
/* ------------------------------------------------------------------ */
const geo78SolCentres = (aria: string): string => {
  const parts: string[] = []
  const u = 58, ox = 60, oy = 415
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'THE DRILL: FOUR CENTRES ON THE RIGHT TRIANGLE A(0,0), B(6,0), C(0,4)', 13, c78.ink, 'middle', '700'))
  for (let x = 0; x <= 6; x++) parts.push(geo78Line(px(x), py(-0.8), px(x), py(4.5), c78.faint, 1.2))
  for (let y = -0.5; y <= 4; y++) parts.push(geo78Line(px(0), py(y), px(6), py(y), c78.faint, 1.2))
  parts.push(geo78Poly([[px(0), py(0)], [px(6), py(0)], [px(0), py(4)]], c78.paper, 0.5, c78.mid, 2.6))
  parts.push(geo78RA(px(0), py(0), 1, 0, 0, -1, 14, c78.ink))
  parts.push(geo78Line(px(0), py(0), px(3), py(2), c78.amber, 2, '7 5'))
  parts.push(geo78Line(px(0), py(0), px(24 / 13), py(36 / 13), c78.red, 2, '7 5'))
  parts.push(geo78Circ(px(1.5), py(1), (Math.sqrt(13) / 2) * u, c78.green, 2.4))
  parts.push(geo78Dot(px(3), py(0), c78.red, 4))
  parts.push(geo78Dot(px(0), py(2), c78.red, 4))
  parts.push(geo78Dot(px(24 / 13), py(36 / 13), c78.amber, 4))
  parts.push(geo78Dot(px(0), py(0), c78.red, 5))
  parts.push(geo78Dot(px(3), py(2), c78.green, 5))
  parts.push(geo78Dot(px(2), py(4 / 3), c78.amber, 5))
  parts.push(geo78Dot(px(1.5), py(1), c78.ink, 5))
  parts.push(geo78Txt(66, 437, 'A = H (0, 0)', 11.5, c78.red, 'start', '700'))
  parts.push(geo78Txt(408, 437, 'B (6, 0)', 12, c78.ink))
  parts.push(geo78Txt(68, 176, 'C (0, 4)', 12, c78.ink, 'start'))
  parts.push(geo78Txt(244, 258, 'O (3, 2)', 11.5, c78.green, 'start', '700'))
  parts.push(geo78Txt(165.3, 347.0, 'G (2, 4/3)', 11.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(120, 380, 'N (1.5, 1)', 11.5, c78.ink, 'middle', '700'))
  parts.push(geo78Txt(174, 204, '(24/13, 36/13)', 11, c78.amber, 'start'))
  parts.push(geo78Txt(320, 452, 'H at the right angle, O the hypotenuse midpoint (3, 2), G the average (2, 4/3),', 12, c78.teal))
  parts.push(geo78Txt(320, 466, 'N = (1.5, 1); the circle of radius √13/2 ≈ 1.8027756 carries the nine points', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the Euler-ratio chase                          */
/* ------------------------------------------------------------------ */
const geo78SolEuler = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE RATIO CHASE ON THE WITNESS: FOUR DISTANCES, ONE LINE', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Line(wpx(-0.6), wpy(4.6), wpx(5), wpy(-1), c78.teal, 2.5))
  parts.push(geo78Arrow(O78[0], O78[1], G78[0], G78[1], c78.amber, 2.2))
  parts.push(geo78Arrow(G78[0], G78[1], H78[0], H78[1], c78.red, 2.2))
  parts.push(geo78Tick(241.7, 313.7, 135, c78.amber, 1, 5, 6))
  parts.push(geo78Tick(210.7, 282.7, 135, c78.red, 2, 5, 6))
  parts.push(geo78Dot(H78[0], H78[1], c78.red, 5))
  parts.push(geo78Dot(G78[0], G78[1], c78.amber, 5))
  parts.push(geo78Dot(O78[0], O78[1], c78.green, 5))
  parts.push(geo78Dot(N78[0], N78[1], c78.ink, 3.5))
  parts.push(geo78Txt(262, 330, 'O', 12.5, c78.green, 'start', '700'))
  parts.push(geo78Txt(218, 306, 'G', 12.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(200, 256, 'H', 12.5, c78.red, 'start', '700'))
  parts.push(geo78Txt(232, 292, 'N', 12, c78.ink, 'start', '700'))
  parts.push(geo78Txt(268, 358, '|OG| = √2/3', 11.5, c78.amber, 'end'))
  parts.push(geo78Txt(196, 240, '|GH| = 2√2/3', 11.5, c78.red, 'start'))
  parts.push(geo78Txt(312, 420, '|OH| = √2 ≈ 1.4142', 11.5, c78.ink, 'end'))
  parts.push(geo78Txt(150, 300, '|GN| = √2/6', 11.5, c78.ink, 'end'))
  parts.push(geo78Txt(320, 456, 'the ratio chase: |OG| = √2/3 ≈ 0.4714045 and |GH| = 2√2/3 ≈ 0.9428090 —', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'exactly 1 : 2; |OH| = √2 ≈ 1.4142136 = 3|OG| and |GN| = √2/6 ≈ 0.2357023', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the second-triangle census                     */
/* ------------------------------------------------------------------ */
const geo78SolSecond = (aria: string): string => {
  const parts: string[] = []
  const u = 72, ox = 60, oy = 408
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'THE SECOND TRIANGLE, FULLY SOLVED: A(0,0), B(4,0), C(1,3)', 13, c78.ink, 'middle', '700'))
  for (let x = 0; x <= 4; x++) parts.push(geo78Line(px(x), py(-0.8), px(x), py(3.5), c78.faint, 1.2))
  for (let y = -0.5; y <= 3; y++) parts.push(geo78Line(px(0), py(y), px(4.5), py(y), c78.faint, 1.2))
  parts.push(geo78Poly([[px(0), py(0)], [px(4), py(0)], [px(1), py(3)]], c78.paper, 0.5, c78.mid, 2.5))
  parts.push(geo78Line(24, py(1), 398, py(1), c78.teal, 2, '7 5'))
  parts.push(geo78Circ(px(1.5), py(1), (Math.sqrt(5) / 2) * u, c78.green, 2.4))
  const S: Array<[number, number]> = [[2, 0], [2.5, 1.5], [0.5, 1.5]]
  const F: Array<[number, number]> = [[1, 0], [0.4, 1.2], [2, 2]]
  const E: Array<[number, number]> = [[0.5, 0.5], [2.5, 0.5], [1, 2]]
  S.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.red, 3.5)))
  F.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.amber, 3.5)))
  E.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.green, 3.5)))
  parts.push(geo78Dot(px(1), py(1), c78.red, 4))
  parts.push(geo78Dot(px(5 / 3), py(1), c78.amber, 3))
  parts.push(geo78Dot(px(1.5), py(1), c78.ink, 3))
  parts.push(geo78Dot(px(2), py(1), c78.green, 4))
  parts.push(geo78Dot(px(0), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(4), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(1), py(3), c78.ink, 4.5))
  parts.push(geo78Txt(60, 428, 'A (0, 0)', 11.5, c78.ink))
  parts.push(geo78Txt(348, 428, 'B (4, 0)', 11.5, c78.ink))
  parts.push(geo78Txt(132, 176, 'C (1, 3)', 11.5, c78.ink))
  parts.push(geo78Txt(138, 326, 'H (1, 1)', 11, c78.red, 'start', '700'))
  parts.push(geo78Txt(188.6, 352.9, 'O (2, 1)', 11, c78.green, 'start', '700'))
  parts.push(geo78Txt(168, 372, 'N (1.5, 1)', 11, c78.ink, 'middle', '700'))
  parts.push(geo78Txt(214, 426, '(2, 0)', 11, c78.red))
  parts.push(geo78Txt(248, 296, '(2.5, 1.5)', 11, c78.red, 'start'))
  parts.push(geo78Txt(88, 296, '(0.5, 1.5)', 11, c78.red, 'end'))
  parts.push(geo78Txt(320, 456, 'O (2, 1), G (5/3, 1), H (1, 1), N (1.5, 1) — one line, the Euler line rerun', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'R = √5 ≈ 2.2360680; all nine points at distance² 1.25 = 5/4 from N', 12, c78.teal))
  return geo78Svg(640, 480, aria, parts)
}

/* ------------------------------------------------------------------ */
/* lesson object                                                       */
/* ------------------------------------------------------------------ */
export const lessonGeo708: Lesson = {
  id: 'geo-the-nine-point-circle-and-euler-s-line',
  number: '7.8',
  title: 'The Nine-Point Circle and Euler\u2019s Line',
  concepts: ['orthocentre', 'circumcentre', 'centroid', 'Euler line', 'nine-point circle', 'nine-point centre', 'altitude foot', 'Feuerbach\u2019s theorem'],
  objectives: [
    'Compute the three centres of a triangle from its coordinates: the orthocentre H from the altitudes, the circumcentre O from the perpendicular bisectors, the centroid G from the vertex average',
    'Prove and use Euler\u2019s line: O, G, H are collinear with OG : GH = 1 : 2, packed into the vector identity H = 3G − 2O',
    'Construct the nine-point circle: the three side midpoints, the three altitude feet and the three Euler midpoints, all at distance R/2 from N = (O + H)/2',
    'Witness the theorem numerically and know its limits: the homothety proof, the special-case collapses, and Feuerbach\u2019s theorem stated with its proof honestly deferred',
    'Run the whole machine on any triangle from coordinates — the general drill that exams examine',
  ],
  prerequisites: ['geo-the-cevian-theorems-ceva-and-menelaus', 'geo-chords-and-arcs-the-first-circle-theorems'],
  sources: ['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. three centres, one triangle                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Three centres, one triangle: the promise paid' },
    {
      kind: 'para',
      text: 'A triangle carries three famous centres, and this book has earned them one at a time. Chapter 3 built the centroid: the medians concur, and the concurrence point divides each median in the ratio $2 : 1$ counted from the vertex. Chapter 3 built the orthocentre too: the three altitudes meet in a single point. And Lesson 7.1 promised the circumcentre: the perpendicular bisectors of the three sides concur at a point equidistant from all three vertices — though that lesson, honest about what it had proved, showed THAT the bisectors meet without computing WHERE. This lesson pays that debt in full. One witness triangle, honest coordinates, and all three centres computed to the last decimal. Then the lesson discovers something none of the three separate chapters could see: the three centres are not independent facts about a triangle. They are chained together on one line, in a fixed ratio, and the chain drags a remarkable circle behind it.',
    },
    {
      kind: 'para',
      text: 'The witness is the triangle with vertices $A = (0, 0)$, $B = (6, 0)$, $C = (2, 4)$, and the choice is deliberate. The vertices are integers, so every slope, midpoint and distance in the lesson is checkable by hand with the distance and slope machines of the coordinate chapters. The triangle is scalene and not right-angled, so nothing collapses and no special case flatters the result. And the numbers that fall out are small enough to hold in mind at once: the orthocentre lands on $H = (2, 2)$, the circumcentre on $O = (3, 1)$, the centroid on $G = (8/3, 4/3)$. Every pinned number in this lesson was recomputed by the verification engine before the prose you are reading was allowed to stand — and at the end of the lesson the whole machine is rerun on a second triangle, precisely to prove that nothing above was special about the first.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The three centres of a triangle',
      text: 'The circumcentre $O$ is the common point of the three perpendicular bisectors of the sides; it satisfies $|OA| = |OB| = |OC| = R$, the circumradius, so the circle centred at $O$ with radius $R$ passes through all three vertices (the circumcircle of Lesson 7.1). The centroid $G$ is the common point of the three medians; it is the average of the vertices, $G = \\tfrac{1}{3}(A + B + C)$, and it divides each median in the ratio $2 : 1$ from the vertex (Chapter 3). The orthocentre $H$ is the common point of the three altitudes, one altitude dropped from each vertex perpendicular to the opposite side. Chapter 3 proved each concurrence as a theorem; this lesson computes all three on one triangle and then reads the relations between them.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the three centres re-assembled on the witness triangle A(0, 0), B(6, 0), C(2, 4). Two altitudes (red dashed) meet at H (2, 2); two medians (amber dashed) meet at G (8/3, 4/3); two perpendicular bisectors (green dashed) meet at O (3, 1). Two lines of each family locate the centre; the third line of each family is forced through the same point — the concurrences of Chapter 3 and Lesson 7.1, now with addresses.',
      svg: geo78ThreeCentres('Coordinate figure of the witness triangle with vertices A (0, 0), B (6, 0), C (2, 4): red dashed altitudes meeting at the orthocentre H (2, 2), amber dashed medians meeting at the centroid G (8/3, 4/3), and green dashed perpendicular bisectors meeting at the circumcentre O (3, 1), with a colour legend.'),
    },
    {
      kind: 'para',
      text: 'Figure F1 deserves a slow read, because it is the whole lesson in miniature. The red altitudes drop from $B$ and from $C$ and cross at $H$; the amber medians from $B$ and $C$ cross at $G$; the green perpendicular bisectors of $AB$ and $AC$ cross at $O$. In each family two lines already fix the point — and the theorem of the earlier chapters says the third line of each family has no choice but to run through the same point. That is what concurrence means, and here it is not a diagram\u2019s promise but a computation\u2019s fact: the altitudes from $B$ and $C$ meet at exactly $(2, 2)$, and the third altitude, from $A$, will be verified to pass through exactly that point in Section 2. Definitions have become addresses.',
    },
    {
      kind: 'para',
      text: 'Here is the route. Section 2 runs the full witness computation: the altitudes and their intersection $H$, the perpendicular bisectors and their intersection $O$ with the circumradius $R = \\sqrt{10}$, the medians and their intersection $G$. Section 3 discovers Euler\u2019s line: the three centres are collinear, with $G$ dividing the segment from $O$ to $H$ in the ratio $1 : 2$, a fact packed into the vector identity $H = 3G - 2O$ and proved by a homothety you already own. Section 4 assembles the nine points: three side midpoints, three altitude feet, three vertex-to-orthocentre midpoints. Section 5 draws the nine-point circle through all of them — centre the midpoint of $OH$, radius exactly $R/2$ — and proves it with two homotheties. Section 6 reruns everything on a second triangle and walks the special cases: the equilateral collapse and the right-triangle degeneracy. Section 7 states Feuerbach\u2019s theorem, witnesses it numerically, defers its proof honestly, and opens the doors out of the circle book.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the witness computation                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The witness computation: finding H, O and G' },
    {
      kind: 'para',
      text: 'Start with the altitudes, because the orthocentre is the centre the coordinates give up most willingly. The side $AC$ runs from $(0, 0)$ to $(2, 4)$, so its slope is $\\tfrac{4-0}{2-0} = 2$. An altitude must be perpendicular to its side, and perpendicular slopes multiply to $-1$: the altitude from $B$ therefore has slope $-\\tfrac{1}{2}$, and since it passes through $B = (6, 0)$ its equation is $y = -\\tfrac{1}{2}(x - 6)$. The side $AB$ is horizontal — both endpoints sit at height $0$ — so the altitude from $C$ is vertical: the line $x = 2$. Two lines, two equations, one intersection: substitute $x = 2$ into the first altitude and read $y = -\\tfrac{1}{2}(2 - 6) = -\\tfrac{1}{2}(-4) = 2$. The orthocentre is $H = (2, 2)$. Figure F2 shows both altitudes, both right angles at the feet, and the right angle the altitudes make with each other at $H$ itself.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the altitude computation. AC has slope 2, so the altitude from B (dashed red) has slope −1/2; AB is horizontal, so the altitude from C is the vertical x = 2. The right-angle marks sit at the feet (2, 0) and (1.2, 2.4) and at H (2, 2), where the two altitudes meet each other at 90°.',
      svg: geo78Altitudes('Coordinate figure showing the altitude machine on the witness triangle: the side AC with slope 2, the altitude from B with slope minus one half, the vertical altitude x = 2 from C, right-angle marks at the feet (2, 0) and (1.2, 2.4), and the orthocentre H (2, 2).'),
    },
    {
      kind: 'para',
      text: 'The concurrence theorem now earns its keep as a check rather than a surprise. The third altitude runs from $A$ perpendicular to $BC$. The side $BC$ drops from $(6, 0)$ to $(2, 4)$ with slope $\\tfrac{4 - 0}{2 - 6} = -1$, so the altitude from $A$ has slope $+1$: the line $y = x$. Does it pass through $H = (2, 2)$? The point satisfies $2 = 2$ — yes. Three altitudes, computed independently, arriving at one point to the last decimal. The dot-product audit says the same thing in the machine\u2019s language: the vector from $H$ to $A$ is $(-2, -2)$ and the vector from $B$ to $C$ is $(-4, 4)$, and their dot product is $(-2)(-4) + (-2)(4) = 8 - 8 = 0$; the same test reads $0$ for the other two altitudes. The orthocentre of the witness triangle is $(2, 2)$, witnessed three ways.',
    },
    {
      kind: 'para',
      text: 'The circumcentre is the bisectors\u2019 meeting, exactly as Lesson 7.1 defined it. The perpendicular bisector of $AB$: the side runs horizontally from $(0, 0)$ to $(6, 0)$, its midpoint is $(3, 0)$, and the bisector is the vertical line $x = 3$. The perpendicular bisector of $AC$: the side has slope $2$, the midpoint is $(1, 2)$, and the bisector has slope $-\\tfrac{1}{2}$, running $y - 2 = -\\tfrac{1}{2}(x - 1)$. Substitute $x = 3$: the bisector gives $y = 2 - \\tfrac{1}{2}(2) = 1$. The circumcentre is $O = (3, 1)$. And now the distance machine runs the verification that makes the name honest: $|OA| = \\sqrt{3^2 + 1^2} = \\sqrt{10}$, $|OB| = \\sqrt{(6-3)^2 + (0-1)^2} = \\sqrt{9 + 1} = \\sqrt{10}$, $|OC| = \\sqrt{(2-3)^2 + (4-1)^2} = \\sqrt{1 + 9} = \\sqrt{10}$. Three computations, one answer: $R = \\sqrt{10} \\approx 3.1622777$. The circumradius is earned, not asserted. Figure F3 draws both bisectors, both right angles at the midpoints, the circumcircle arc, and the three equal radii.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the circumcentre computed. The perpendicular bisector of AB (x = 3) and of AC (through (1, 2) with slope −1/2) meet at O (3, 1); the three orange radii all measure √10 ≈ 3.1622777, and the faint arc is the circumcircle they generate.',
      svg: geo78Circum('Coordinate figure showing the circumcentre construction: the perpendicular bisector x = 3 of AB and the bisector of AC through (1, 2) with slope minus one half meeting at O (3, 1), with three equal orange radii of length square root of 10 to A, B and C and the faint circumcircle arc.'),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the circumcentre, computed end to end',
      steps: [
        'The task: find the point equidistant from $A = (0, 0)$, $B = (6, 0)$, $C = (2, 4)$, using the perpendicular-bisector definition.',
        'Bisector of $AB$: midpoint $\\bigl(\\tfrac{0+6}{2}, \\tfrac{0+0}{2}\\bigr) = (3, 0)$; the side is horizontal, so the bisector is the vertical line $x = 3$.',
        'Bisector of $AC$: midpoint $\\bigl(\\tfrac{0+2}{2}, \\tfrac{0+4}{2}\\bigr) = (1, 2)$; the side has slope $2$, so the bisector has slope $-\\tfrac{1}{2}$: $y - 2 = -\\tfrac{1}{2}(x - 1)$.',
        'Intersect: $x = 3$ forces $y - 2 = -\\tfrac{1}{2}(3 - 1) = -1$, so $y = 1$: the candidate is $O = (3, 1)$.',
        'Distance machine, three ways: $|OA| = \\sqrt{9 + 1} = \\sqrt{10}$; $|OB| = \\sqrt{(6-3)^2 + (-1)^2} = \\sqrt{10}$; $|OC| = \\sqrt{(-1)^2 + 3^2} = \\sqrt{10}$ — equal, so $O$ is the circumcentre and $R = \\sqrt{10} \\approx 3.1622777$.',
      ],
      answer: 'the circumcentre is O (3, 1) with circumradius R = √10 ≈ 3.1622777, equal to all three vertices',
    },
    {
      kind: 'para',
      text: 'The centroid is the easiest of the three and the Chapter 3 machinery makes it a one-liner: the medians meet at the average of the vertices. $G = \\bigl(\\tfrac{0 + 6 + 2}{3}, \\tfrac{0 + 0 + 4}{3}\\bigr) = (\\tfrac{8}{3}, \\tfrac{4}{3}) = (2.6667, 1.3333)$ to four decimals. The average formula is worth one verification, because the $2 : 1$ median fact is the engine of Section 3\u2019s proof. The median from $A$ runs to the midpoint of $BC$, which is $\\bigl(\\tfrac{6+2}{2}, \\tfrac{0+4}{2}\\bigr) = (4, 2)$. Parametrise: points on the median look like $(4t, 2t)$ as $t$ runs from $0$ at $A$ to $1$ at the midpoint. The centroid satisfies $\\tfrac{8}{3} = 4t$, so $t = \\tfrac{2}{3}$: the centroid sits two-thirds of the way along each median from its vertex, which is precisely the ratio $2 : 1$ of Chapter 3 (the piece from vertex to centroid is twice the piece from centroid to midpoint). The same $t = \\tfrac{2}{3}$ reads off the medians from $B$ and from $C$. The three centres now stand computed: $H = (2, 2)$, $O = (3, 1)$, $G = (\\tfrac{8}{3}, \\tfrac{4}{3})$. Hold them; the next section reveals they were never three independent facts.',
    },

    /* -------------------------------------------------------------- */
    /* 3. Euler's line                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Euler\u2019s line: the collinearity and the ratio 1 : 2' },
    {
      kind: 'para',
      text: 'Set the three computed centres side by side and subtract. The vector from $O$ to $G$ is $G - O = (\\tfrac{8}{3} - 3, \\tfrac{4}{3} - 1) = (-\\tfrac{1}{3}, \\tfrac{1}{3})$. The vector from $G$ to $H$ is $H - G = (2 - \\tfrac{8}{3}, 2 - \\tfrac{4}{3}) = (-\\tfrac{2}{3}, \\tfrac{2}{3})$. Now look at the pair: $(-\\tfrac{2}{3}, \\tfrac{2}{3}) = 2 \\times (-\\tfrac{1}{3}, \\tfrac{1}{3})$. The second vector is exactly twice the first — same direction, double length. Two vectors from the same starting point that are multiples of each other point along one line, so $O$, $G$ and $H$ are collinear, and the ratio is fixed: $OG : GH = 1 : 2$. This line has a name — Euler\u2019s line — and the name is deserved, because the collinearity is not an accident of the witness triangle. It holds for every triangle, and Section 6 will run the check on a second one. Figure F4 draws the line, the two vectors, and the ratio ticks: one tick on $OG$, two on $GH$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — Euler\u2019s line on the witness triangle. The vector OG = (−1/3, 1/3) and the vector GH = (−2/3, 2/3) = 2 × OG: same direction, double length, so O, G, H are collinear with OG : GH = 1 : 2. The single tick on OG and the double tick on GH mark the ratio; N (2.5, 1.5), the midpoint of OH, is already on the line.',
      svg: geo78EulerLine('Coordinate figure of Euler line on the witness triangle: the line through O (3, 1), G (8/3, 4/3) and H (2, 2), with the amber vector OG and the double-length red vector GH, ratio ticks one and two, and the nine-point centre N marked on the line.'),
    },
    {
      kind: 'derivation',
      title: 'Euler\u2019s line from the median homothety',
      statement: 'Claim: for every triangle, the orthocentre $H$, the centroid $G$ and the circumcentre $O$ are collinear, with $G$ dividing the segment from $O$ to $H$ in the ratio $1 : 2$. The engine witnessed the claim on the witness triangle; the argument below shows it had to happen, using only the homothety machine and the two facts this lesson has already earned.',
      steps: [
        {
          label: 'Recall the two facts',
          formula: 'G = \\tfrac{1}{3}(A + B + C), \\quad AG : GM_{BC} = 2 : 1',
          explanation: 'The centroid is the vertex average, and it sits two-thirds of the way along each median — the Chapter 3 facts, here verified numerically on the witness in Section 2.',
        },
        {
          label: 'Apply the homothety centre G, scale −1/2',
          formula: 'A \\mapsto G - \\tfrac{1}{2}(A - G) = \\tfrac{3}{2}G - \\tfrac{1}{2}A = \\tfrac{1}{2}(B + C)',
          explanation: 'Because $3G = A + B + C$, the image of $A$ is exactly the midpoint of $BC$ — and by the same computation the images of $B$ and $C$ are the other two side midpoints. The homothety carries the whole triangle onto its medial triangle, flipped and halved.',
        },
        {
          label: 'Follow the altitudes',
          explanation: 'A homothety maps a line to a parallel line through the image of any of its points. The altitude from $A$ is perpendicular to $BC$; its image is the line through the midpoint of $BC$ perpendicular to $BC$ — which is precisely the perpendicular bisector of $BC$. The same reading maps all three altitudes to all three perpendicular bisectors.',
        },
        {
          label: 'Follow the intersection',
          explanation: 'The altitudes meet at $H$; their images meet at the image of $H$, which is $G - \\tfrac{1}{2}(H - G)$. But the images of the altitudes are the perpendicular bisectors, and those meet at $O$. So the image of $H$ IS $O$.',
        },
        {
          label: 'Read the vector equation',
          formula: 'G - \\tfrac{1}{2}(H - G) = O \\iff 3G - H = 2O \\iff H = 3G - 2O',
          explanation: 'One line of algebra converts the homothety statement into the Euler vector identity. The engine checks it on the witness: $3(\\tfrac{8}{3}, \\tfrac{4}{3}) - 2(3, 1) = (8 - 6, 4 - 2) = (2, 2) = H$ exactly.',
        },
        {
          label: 'Collinearity and ratio fall out',
          formula: 'H - G = 2(G - O)',
          explanation: 'Rearranged, $H = 3G - 2O$ says the vector from $G$ to $H$ is twice the vector from $O$ to $G$: the three points are collinear and $OG : GH = 1 : 2$ — for EVERY triangle, not just the witness.',
        },
      ],
      result: 'Euler\u2019s line: $H = 3G - 2O$ for every triangle, so $O$, $G$, $H$ are collinear with $OG : GH = 1 : 2$ — proved from the median homothety and the centroid\u2019s $2 : 1$ fact alone.',
    },
    {
      kind: 'para',
      text: 'The identity $H = 3G - 2O$ repays being read as vector arithmetic, because it turns the relation into a computation you can run in either direction. Given the vertices, you can find all three centres and check the identity; given any two of the centres, the third is forced — $G = \\tfrac{1}{3}(H + 2O)$, so the centroid is a weighted average of the other two, sitting one-third of the way from $O$ to $H$. Figure F5 stages the witness arithmetic as a picture: the position vector $g$ trebled to $3g = (8, 4)$, the position vector $o$ doubled to $2o = (6, 2)$, and the difference landing exactly on $h = (2, 2)$. Nothing in the picture is special to the witness — treble any triangle\u2019s centroid vector, subtract twice its circumcentre vector, and the orthocentre is waiting at the end of the arrow.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the vector identity as arithmetic. From the origin, 3g = (8, 4) (dashed amber); the dashed red arrow labelled −2o subtracts 2o = (6, 2) and lands on h = (2, 2) = H. The solid arrows are o = (3, 1), g = (8/3, 4/3) and h itself.',
      svg: geo78Vector('Vector diagram on the coordinate grid: the position vectors o (3, 1) in green, g (8/3, 4/3) in amber and h (2, 2) in red from the origin, with the dashed arrow 3g to (8, 4) and the dashed red arrow minus 2o landing on H (2, 2), plus a small legend.'),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the Euler ratio, verified to the decimals',
      steps: [
        'The claim under test: on the witness triangle, $OG : GH = 1 : 2$ and $|OH| = 3\\,|OG|$.',
        'Compute the vectors: $OG = (\\tfrac{8}{3} - 3, \\tfrac{4}{3} - 1) = (-\\tfrac{1}{3}, \\tfrac{1}{3})$; $GH = (2 - \\tfrac{8}{3}, 2 - \\tfrac{4}{3}) = (-\\tfrac{2}{3}, \\tfrac{2}{3}) = 2\\,OG$. Same direction, double components.',
        'Compute the lengths: $|OG| = \\sqrt{\\tfrac{1}{9} + \\tfrac{1}{9}} = \\tfrac{\\sqrt{2}}{3} \\approx 0.4714045$; $|GH| = \\tfrac{2\\sqrt{2}}{3} \\approx 0.9428090$; the ratio is $0.4714045 : 0.9428090 = 1 : 2$ exactly.',
        'The whole segment: $|OH| = \\sqrt{(3-2)^2 + (1-2)^2} = \\sqrt{2} \\approx 1.4142136$, and indeed $\\sqrt{2} = 3 \\times \\tfrac{\\sqrt{2}}{3}$: the line is split in the ratio $1 : 2$ at $G$.',
        'A preview that Section 5 will spend: the midpoint $N$ of $OH$ is $(2.5, 1.5)$, and $|GN| = \\sqrt{(\\tfrac{8}{3} - \\tfrac{5}{2})^2 + (\\tfrac{4}{3} - \\tfrac{3}{2})^2} = \\tfrac{\\sqrt{2}}{6} \\approx 0.2357023 = |OH|/6$ — the centroid sits one-sixth of the Euler segment from its midpoint.',
      ],
      answer: 'OG : GH = 1 : 2 exactly, with |OG| = √2/3 ≈ 0.4714045, |GH| = 2√2/3 ≈ 0.9428090, |OH| = √2 ≈ 1.4142136, |GN| = √2/6 ≈ 0.2357023',
    },

    /* -------------------------------------------------------------- */
    /* 4. the nine points                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The nine points: three families of three' },
    {
      kind: 'para',
      text: 'Euler\u2019s line hands us a midpoint for free: $N$, the midpoint of the segment from the circumcentre to the orthocentre. On the witness triangle $N = \\bigl(\\tfrac{3 + 2}{2}, \\tfrac{1 + 2}{2}\\bigr) = (2.5, 1.5)$. This section builds a crowd around $N$ — nine points in three families of three — and the next section shows that all nine stand at one single distance from it. Each family is cheap to compute, and each is defined by a phrase worth memorising: the side midpoints, the altitude feet, and the Euler midpoints (the midpoints of the three segments from each vertex to the orthocentre).',
    },
    {
      kind: 'para',
      text: 'Family one, the side midpoints — the vertices of the medial triangle from Chapter 3. Average the vertex pairs: midpoint of $AB$ is $(3, 0)$; of $BC$ is $\\bigl(\\tfrac{6+2}{2}, \\tfrac{0+4}{2}\\bigr) = (4, 2)$; of $CA$ is $(1, 2)$. Family two, the altitude feet — the points where the altitudes land on (or beyond) the sides. The altitude from $C$ is the vertical $x = 2$ and $AB$ is the x-axis, so the foot is $(2, 0)$. The foot from $B$ onto the line $AC$ ($y = 2x$): a point of the line looks like $(t, 2t)$, and the segment to $B(6, 0)$ must be perpendicular to $(1, 2)$, so $(6 - t) \\cdot 1 + (0 - 2t) \\cdot 2 = 0$, giving $6 - 5t = 0$ and $t = \\tfrac{6}{5}$: the foot is $(1.2, 2.4)$. The foot from $A$ onto the line $BC$ ($y = 6 - x$): the perpendicular through $A$ is $y = x$, and $x = 6 - x$ gives the foot $(3, 3)$. Family three, the Euler midpoints: midpoint of $AH$ is $\\bigl(\\tfrac{0+2}{2}, \\tfrac{0+2}{2}\\bigr) = (1, 1)$; of $BH$ is $(4, 1)$; of $CH$ is $(2, 3)$. Nine points, three red, three amber, three green in Figure F6.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the nine points in their three families: the side midpoints (3, 0), (4, 2), (1, 2) in red; the altitude feet (2, 0), (1.2, 2.4), (3, 3) in amber; the Euler midpoints (1, 1), (4, 1), (2, 3) in green. The dashed green circle is the nine-point circle they all share — centre N (2.5, 1.5), radius √10/2 ≈ 1.5811388, proved in Section 5.',
      svg: geo78NinePoints('Coordinate figure of the witness triangle carrying all nine points in three colour families: red side midpoints (3, 0), (4, 2), (1, 2); amber altitude feet (2, 0), (1.2, 2.4), (3, 3); green Euler midpoints (1, 1), (4, 1), (2, 3); with the dashed nine-point circle through them and a legend.'),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two confusions the families punish',
      text: 'First: the Euler midpoints are NOT the altitude feet. The midpoint of $CH$ is $(2, 3)$, but the foot of the altitude from $C$ is $(2, 0)$ — both lie on the altitude line $x = 2$, and exam papers love the swap. The Euler midpoint is the midpoint of the whole segment from vertex to orthocentre; the foot is where that segment\u2019s LINE meets the side, generally far from the middle. Second: the centroid is not on the nine-point circle. Here $G = (\\tfrac{8}{3}, \\tfrac{4}{3})$ sits at distance $\\tfrac{\\sqrt{2}}{6} \\approx 0.2357023$ from $N$, while the circle\u2019s radius is $\\tfrac{\\sqrt{10}}{2} \\approx 1.5811388$ — the centroid floats well INSIDE the circle, on Euler\u2019s line between $N$ and $O$. Counting $G$ among the nine is a classic lost mark.',
    },
    {
      kind: 'para',
      text: 'Two structural facts about the families are worth stating before the circle appears, because both become proof-fuel in Section 5. First, each altitude foot is collinear with its vertex and the orthocentre: $B$, $H$ and the foot $(1.2, 2.4)$ all lie on the altitude from $B$ (the engine checks the collinearity cross-products are zero). Second, the Euler midpoints are homothety images: the homothety centred at $H$ with scale $\\tfrac{1}{2}$ carries each vertex $X$ to the midpoint of $HX$ — exactly the Euler-midpoint family. So the map $X \\mapsto \\tfrac{1}{2}(X + H)$ carries the triangle\u2019s vertices onto family three, and — the next section\u2019s opening move — it carries the whole circumcircle somewhere too.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the nine-point circle                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The nine-point circle: N, the radius R/2, and the machine check' },
    {
      kind: 'para',
      text: 'The claim of the section is the theorem the lesson is named for: the nine points of Figure F6 all lie on one circle, its centre is $N$, the midpoint of the Euler segment $OH$, and its radius is exactly half the circumradius. On the witness triangle: centre $N = (2.5, 1.5)$, radius $\\tfrac{R}{2} = \\tfrac{\\sqrt{10}}{2} \\approx 1.5811388$. Before any proof, the engine runs the honest check — the same distance machine that verified $O$ in Section 2, applied nine times. The distance squared from $N$ to each point should be $\\tfrac{10}{4} = 2.5$, and the census in Illustration 3 shows all nine readings: $2.5$ every time, to the last digit the machine carries. Figure F7 draws the picture: the faint circumcircle of radius $R$, the green nine-point circle of radius $R/2$, and the nine points riding the smaller one.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the nine-point circle (green, radius R/2 = √10/2 ≈ 1.5811388, centre N (2.5, 1.5), the midpoint of OH) inside the faint circumcircle (radius R = √10 ≈ 3.1622777, centre O (3, 1)). All nine points of Figure F6 lie on the green circle; the drawn R/2 is exactly half the drawn R.',
      svg: geo78NPCircle('Coordinate figure comparing the faint circumcircle of radius square root of 10 about O (3, 1) with the green nine-point circle of radius square root of 10 over 2 about N (2.5, 1.5), the nine points drawn on the smaller circle, one radius of each length marked.'),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the nine-fold census, every distance printed',
      steps: [
        'The test: each of the nine points must satisfy $|PN|^2 = 2.5$ exactly, where $N = (2.5, 1.5)$.',
        'Side midpoints: $(3, 0)$ gives $0.5^2 + 1.5^2 = 0.25 + 2.25 = 2.5$; $(4, 2)$ gives $1.5^2 + 0.5^2 = 2.5$; $(1, 2)$ gives $1.5^2 + 0.5^2 = 2.5$.',
        'Altitude feet: $(2, 0)$ gives $0.5^2 + 1.5^2 = 2.5$; $(1.2, 2.4)$ gives $1.3^2 + 0.9^2 = 1.69 + 0.81 = 2.5$; $(3, 3)$ gives $0.5^2 + 1.5^2 = 2.5$.',
        'Euler midpoints: $(1, 1)$ gives $1.5^2 + 0.5^2 = 2.5$; $(4, 1)$ gives $1.5^2 + 0.5^2 = 2.5$; $(2, 3)$ gives $0.5^2 + 1.5^2 = 2.5$.',
        'Verdict: nine readings, all exactly $2.5 = \\tfrac{10}{4}$, so all nine distances equal $\\sqrt{2.5} = \\tfrac{\\sqrt{10}}{2} \\approx 1.5811388 = R/2$ — the census the engine ran before this prose was trusted.',
      ],
      answer: 'all nine points at distance² 2.5 = 10/4 from N (2.5, 1.5): the nine-point radius is √10/2 ≈ 1.5811388 = R/2',
    },
    {
      kind: 'table',
      caption: 'The nine-point census — every point of Figure F6, its family, and its squared distance from N (2.5, 1.5)',
      head: ['Family', 'Point', 'Coordinates', 'Distance² from N'],
      rows: [
        ['side midpoint', 'of AB', '(3, 0)', '2.5'],
        ['side midpoint', 'of BC', '(4, 2)', '2.5'],
        ['side midpoint', 'of CA', '(1, 2)', '2.5'],
        ['altitude foot', 'from C onto AB', '(2, 0)', '2.5'],
        ['altitude foot', 'from B onto AC', '(1.2, 2.4)', '2.5'],
        ['altitude foot', 'from A onto BC', '(3, 3)', '2.5'],
        ['Euler midpoint', 'of AH', '(1, 1)', '2.5'],
        ['Euler midpoint', 'of BH', '(4, 1)', '2.5'],
        ['Euler midpoint', 'of CH', '(2, 3)', '2.5'],
      ],
    },
    {
      kind: 'derivation',
      title: 'One circle from two homotheties',
      statement: 'Claim: the side midpoints, the altitude feet and the Euler midpoints all lie on the circle of radius $R/2$ centred at $N = \\tfrac{1}{2}(O + H)$. The census verified the claim numerically; the two-homothety argument shows why it had to be true.',
      steps: [
        {
          label: 'The H-homothety',
          formula: 'X \\mapsto H + \\tfrac{1}{2}(X - H)',
          explanation: 'A homothety of scale $\\tfrac{1}{2}$ centred at $H$ shrinks every distance by half and maps circles to circles. Applied to the circumcircle — centre $O$, radius $R$ — it produces a circle of radius $R/2$ whose centre is the image of $O$, namely $N = H + \\tfrac{1}{2}(O - H) = \\tfrac{1}{2}(O + H)$.',
        },
        {
          label: 'The vertices map to the Euler midpoints',
          formula: 'A \\mapsto \\tfrac{1}{2}(A + H), \\quad B \\mapsto \\tfrac{1}{2}(B + H), \\quad C \\mapsto \\tfrac{1}{2}(C + H)',
          explanation: 'On the witness: $(1, 1)$, $(4, 1)$, $(2, 3)$ — family three. So the Euler-midpoint circle has centre $N$ and radius $R/2$.',
        },
        {
          label: 'The altitude feet ride the same map',
          explanation: 'Let $P_B$ be the point where the altitude from $B$ meets the circumcircle a second time. The engine computes $P_B = (0.4, 2.8)$ — which is the reflection of $H$ in the side $AC$, since $AC$ cuts $HP_B$ perpendicularly in half at the foot. The foot $(1.2, 2.4)$ is exactly the midpoint of $H$ and $P_B$: the image of $P_B$ under the H-homothety. The same holds at the other two altitudes ($P_C = (2, -2)$, $P_A = (4, 4)$). Feet are images of circumcircle points, so they lie on the image circle too.',
        },
        {
          label: 'The G-homothety',
          formula: 'X \\mapsto G - \\tfrac{1}{2}(X - G)',
          explanation: 'The scale $-\\tfrac{1}{2}$ homothety centred at $G$ maps each vertex to the OPPOSITE side\u2019s midpoint (Section 3\u2019s derivation): on the witness, $A \\mapsto (4, 2)$, $B \\mapsto (1, 2)$, $C \\mapsto (3, 0)$ — family one. It maps the circumcircle to a circle of radius $R/2$ centred at the image of $O$, namely $\\tfrac{3}{2}G - \\tfrac{1}{2}O = \\tfrac{1}{2}(3G - O)$.',
        },
        {
          label: 'The two centres agree',
          formula: '\\tfrac{1}{2}(3G - O) = \\tfrac{1}{2}(H + 2O - O) = \\tfrac{1}{2}(H + O) = N',
          explanation: 'This is where Euler\u2019s identity $3G = H + 2O$ cashes in: the side-midpoint circle and the Euler-midpoint circle have the SAME centre and the SAME radius $R/2$ — they are one circle.',
        },
        {
          label: 'The count',
          explanation: 'One circle, centre $N = \\tfrac{1}{2}(O + H)$, radius $R/2$, carrying three Euler midpoints, three side midpoints (from the G-homothety) and three altitude feet (from the reflections) — nine points, three families, one circle. The theorem is proved, and the witness census confirms every coordinate of it.',
        },
      ],
      result: 'The nine-point circle exists for every triangle: centre $N = \\tfrac{1}{2}(O + H)$, radius $R/2$, through the three side midpoints, the three altitude feet and the three Euler midpoints.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the homothety proof drawn. The faint circumcircle; the green nine-point circle. The red rays from H carry the vertices to their images (the Euler midpoints) under scale 1/2; the amber arrow from G shows the scale −1/2 map carrying A to the opposite side\u2019s midpoint. Euler\u2019s identity 3G = H + 2O makes both images land on the same circle.',
      svg: geo78Homothety('Coordinate figure of the homothety proof: the faint circumcircle and the green nine-point circle, dashed red rays from H to the vertices with the image Euler midpoints marked, and the amber arrow from G to the side midpoint image, labelled with the two scales.'),
    },
    {
      kind: 'para',
      text: 'The radius law $r_9 = R/2$ is the theorem\u2019s most exam-friendly face, and it doubles as a construction tool: once you know any triangle\u2019s circumcircle, the nine-point circle needs no new machinery — halve the radius, take the midpoint of $OH$ for the centre. The proof also explains WHY the centre is the midpoint of $OH$ rather than some more exotic point: $N$ is simply where the two homotheties put the image of $O$. And the theorem restates Euler\u2019s line as a relation between circles: the nine-point circle is the image of the circumcircle under the half-turn-homotheties anchored at $H$ and $G$, so as the triangle flexes, the small circle follows the line, always the same half-size echo of the big one.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The nine-point circle theorem',
      text: 'In any triangle, the three side midpoints, the three altitude feet and the three midpoints of the segments from the vertices to the orthocentre lie on one circle — the nine-point circle — whose centre is the midpoint $N$ of the Euler segment $OH$ and whose radius is $R/2$, half the circumradius. Witness on the lesson\u2019s triangle: $N = (2.5, 1.5)$, nine-point radius $\\tfrac{\\sqrt{10}}{2} \\approx 1.5811388$, all nine squared distances $2.5$. The proof is the two homotheties: centre $H$ scale $\\tfrac{1}{2}$ (vertices to Euler midpoints, altitude-second-points to feet) and centre $G$ scale $-\\tfrac{1}{2}$ (vertices to side midpoints), reconciled by Euler\u2019s identity $3G = H + 2O$.',
    },

    {
      kind: 'para',
      text: 'There is a second reading of the theorem that repays a moment, because it shows the nine-point circle wearing two other hats at once. The medial triangle — the triangle whose vertices are the side midpoints $(3, 0)$, $(4, 2)$, $(1, 2)$ — is a genuine triangle, and its circumcircle is the circle through those three points: centre $(2.5, 1.5)$, radius $\\tfrac{\\sqrt{10}}{2}$. The orthic triangle — the triangle whose vertices are the three altitude feet $(2, 0)$, $(1.2, 2.4)$, $(3, 3)$ — is another genuine triangle, and its circumcircle is centred at $(2.5, 1.5)$ with radius $\\tfrac{\\sqrt{10}}{2}$ as well. The nine-point circle is thus three circumcircles in one: of the original triangle (halved by the homotheties), of its medial triangle, and of its orthic triangle. That triple identity is why the theorem is robust — each reading independently pins the centre at $N$ and the radius at $R/2$ — and it is the fact Chapter 9\u2019s area work will pick up: the orthic triangle\u2019s area chains to the original\u2019s, and the circle that carries it is the one this lesson built.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the generalization register                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The generalization register: another triangle, the collapses' },
    {
      kind: 'para',
      text: 'Every number so far came from one triangle, and the honest question is whether the witness was chosen to flatter the theorem. So the engine reran the entire machine on a second triangle with no relationship to the first: $A = (0, 0)$, $B = (4, 0)$, $C = (1, 3)$. The altitudes: from $C$, the vertical $x = 1$ (since $AB$ is horizontal); from $B$, slope $-\\tfrac{1}{3}$ (since $AC$ has slope $3$); they meet at $H = (1, 1)$. The bisectors: of $AB$, the vertical $x = 2$; of $AC$, through the midpoint $(0.5, 1.5)$ with slope $-\\tfrac{1}{3}$; they meet at $O = (2, 1)$. The centroid: $G = (\\tfrac{5}{3}, 1) = (1.6667, 1)$. And Euler\u2019s line reruns: $OG = (-\\tfrac{1}{3}, 0)$, $GH = (-\\tfrac{2}{3}, 0) = 2\\,OG$ — all four points $H$, $N$, $G$, $O$ on the horizontal line $y = 1$, with $N = (1.5, 1)$ and circumradius $R = \\sqrt{5} \\approx 2.2360680$. The nine-point census: all nine points at distance squared $1.25 = \\tfrac{5}{4}$ from $N$, i.e. radius $\\tfrac{\\sqrt{5}}{2} \\approx 1.1180340 = R/2$. Figure F9 (panel 1) draws it; the second-triangle exercise below runs the full census line by line.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the generalization register in three panels. Panel 1: the second triangle A(0,0), B(4,0), C(1,3) with its Euler line y = 1 and its own nine-point circle (R = √5, radius R/2 ≈ 1.1180340). Panel 2: the equilateral collapse — O = G = H at one point, the Euler line shrunk to nothing, the nine points collapsed to six. Panel 3: the right triangle A(0,0), B(4,0), C(0,3) — H = A, and only five distinct nine points.',
      svg: geo78Panels('Three-panel figure: panel one, another triangle with Euler line and nine-point circle; panel two, the equilateral triangle where all three centres coincide and the Euler line shrinks to a point; panel three, the right triangle where the orthocentre sits at the right-angle vertex and the nine points reduce to five distinct ones.'),
    },
    {
      kind: 'table',
      caption: 'The generalization register — the machine\u2019s output on four triangles (coordinates as computed by the engine)',
      head: ['Triangle', 'O', 'G', 'H', 'N', 'R', 'Nine-point radius'],
      rows: [
        ['witness A(0,0), B(6,0), C(2,4)', '(3, 1)', '(8/3, 4/3)', '(2, 2)', '(2.5, 1.5)', '√10 ≈ 3.1622777', '√10/2 ≈ 1.5811388'],
        ['second A(0,0), B(4,0), C(1,3)', '(2, 1)', '(5/3, 1)', '(1, 1)', '(1.5, 1)', '√5 ≈ 2.2360680', '√5/2 ≈ 1.1180340'],
        ['Equilateral, side 2', '(1, 0.5773503)', '(1, 0.5773503)', '(1, 0.5773503)', '(1, 0.5773503)', '2/√3 ≈ 1.1547005', '1/√3 ≈ 0.5773503'],
        ['Right 3-4-5 at A', '(2, 1.5)', '(4/3, 1)', '(0, 0) = A', '(1, 0.75)', '2.5', '1.25'],
      ],
    },
    {
      kind: 'para',
      text: 'Panel 2 of Figure F9 records the first collapse. An equilateral triangle\u2019s altitudes, medians and perpendicular bisectors are the same three lines, so all three centres coincide: $O = G = H$, and Euler\u2019s line — a line determined by two distinct points — shrinks to a single point. The theorem does not fail; it degenerates gracefully. The nine-point centre is the midpoint of a zero-length segment, so $N$ sits on the shared centre, and the nine-point radius is still $R/2$: with side $2$, $R = \\tfrac{2}{\\sqrt{3}} \\approx 1.1547005$ and the radius is $\\tfrac{1}{\\sqrt{3}} \\approx 0.5773503$. What does change is the count: each altitude foot coincides with its side midpoint, so the nine points collapse to six distinct positions (the engine\u2019s census: six points, each at squared distance $\\tfrac{1}{3}$ from the shared centre). Degeneracy is information: the nine-point theorem survives even where Euler\u2019s line loses its geometry.',
    },
    {
      kind: 'para',
      text: 'Panel 3 records the second collapse, and it is the one exams exploit. In a right triangle the two legs are themselves altitudes, so the orthocentre IS the right-angle vertex: for $A(0,0)$, $B(4,0)$, $C(0,3)$, $H = A = (0, 0)$. The circumcentre is the midpoint of the hypotenuse, $O = (2, 1.5)$; the centroid is $(\\tfrac{4}{3}, 1)$; the nine-point centre is $N = (1, 0.75)$. Now count the nine points honestly. The side midpoints are $(2, 0)$, $(2, 1.5)$ and $(0, 1.5)$; the feet from $B$ and $C$ are both the right-angle vertex itself; the Euler midpoints coincide with the side midpoints (midpoint of $BH$ is $(2, 0)$, midpoint of $CH$ is $(0, 1.5)$, midpoint of $AH$ is $A$). Distinct survivors: five — $(2, 0)$, $(2, 1.5)$, $(0, 1.5)$, $(0, 0)$ and the foot $(1.44, 1.92)$ from the right angle onto the hypotenuse — all at squared distance $1.5625 = \\tfrac{25}{16}$ from $N$. And one beautiful bonus fact falls out: since $|OH| = 2.5 = R$, both $O$ and $H$ themselves lie on the nine-point circle, which therefore has the Euler segment as a diameter.',
    },

    {
      kind: 'para',
      text: 'Why run a register at all? Because a theorem proved on one triangle is a hypothesis until a second triangle agrees, and because the special cases are where understanding actually lives. The witness method has a logic worth naming: choose a triangle whose arithmetic is honest (integers in, surds and decimals out), compute every object from its definition rather than from a formula quoted on faith, and then rerun the whole machine on a structurally different input to prove nothing was hidden in the choice. The two collapses play the same role from the other side: they stress the theorem where its objects degenerate, and the fact that the nine-point circle survives both — with six points in the equilateral case, five in the right case, Euler\u2019s line a point in the first and a proper segment in the second — tells you exactly which parts of the statement are essential and which are incident. A student who can narrate all four rows of the register table owns the theorem, not just its picture.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the outer register: Feuerbach and the doors                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The outer register: Feuerbach stated, and the doors out' },
    {
      kind: 'para',
      text: 'One theorem stands at the border of what this book\u2019s machines can reach, and honest teaching means stating it precisely at the border rather than pretending to cross it. In the 1820s Karl Wilhelm Feuerbach proved: the nine-point circle of a triangle is TANGENT to all four of its touching circles — internally tangent to the incircle, externally tangent to each of the three excircles. The incircle you know from the drive chapter: the circle inscribed in the triangle, tangent to all three sides. An excircle is its mirror sibling: tangent to one side and to the extensions of the other two, centred where two external angle bisectors and one internal one meet. Feuerbach\u2019s theorem says the little circle built from midpoints kisses all four.',
    },
    {
      kind: 'figure',
      caption: 'Figure F10 — Feuerbach\u2019s theorem on the witness triangle, stated and witnessed. The green nine-point circle; the amber incircle (centre I (2.4076, 1.4880), radius 1.4880039), touching it internally at the Feuerbach point F (0.9320, 1.2963); the three orange excircles, each touching it externally. The ×8 inset zooms the tangency at F. The proof is deferred to the trigonometry book — the tangency itself is witnessed to seven decimals.',
      svg: geo78Feuerbach('Coordinate figure of Feuerbach theorem on the witness triangle: the green nine-point circle, the amber incircle touching it internally at the marked Feuerbach point F, three dashed orange excircles each touching externally, an inset box zooming the tangency eight times, and the vertices labelled.'),
    },
    {
      kind: 'para',
      text: 'What this lesson\u2019s machine CAN do is witness the theorem numerically, and the witness is worth printing because it shows how tight the claim is. For the witness triangle the sides measure $a = 4\\sqrt{2} \\approx 5.6568542$, $b = 2\\sqrt{5} \\approx 4.4721360$, $c = 6$, so the semiperimeter is $s = 8.0644951$ and the inradius is $r = \\tfrac{12}{s} = 1.4880039$ (the area is $12$ by the base-height formula). The incentre lands at $I = (2.4076, 1.4880)$ — its height over the side $AB$ is the inradius itself, as it must be for a circle tangent to $y = 0$. Now measure: $|NI| = 0.0931350$, and $R/2 - r = 1.5811388 - 1.4880039 = 0.0931350$. The distance between the centres is EXACTLY the difference of the radii — the definition of internal tangency, holding to all seven printed decimals. The excircles repeat the trick on the other side of the ledger: the A-excircle (centre $(8.0645, 4.9841)$, radius $4.9841321$) satisfies $|NI_A| = 6.5652709 = R/2 + r_A$; likewise $|NI_B| = 4.9215621$ and $|NI_C| = 7.3936980$, each the sum the external-tangency definition demands. Four circles, four tangencies, one small circle — witnessed. Why the PROOF waits: the clean arguments run through Euler\u2019s formula for the distance between the circumcentre and incentre, $|OI|^2 = R^2 - 2Rr$, and that formula needs the trigonometric identities of the trigonometry book. The door is marked; it opens next year.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Feuerbach\u2019s theorem (stated; proof deferred)',
      text: 'The nine-point circle of a triangle is internally tangent to the incircle and externally tangent to all three excircles. Witness on the lesson\u2019s triangle: inradius $r = 1.4880039$, incentre $(2.4076, 1.4880)$, and $|NI| = 0.0931350 = R/2 - r$ to seven decimals; the excircle tangencies read $|N - I_A| = 6.5652709 = R/2 + r_A$, $|N - I_B| = 4.9215621 = R/2 + r_B$, $|N - I_C| = 7.3936980 = R/2 + r_C$. The point of tangency with the incircle is called the Feuerbach point — $(0.9320, 1.2963)$ here. The standard proof runs on Euler\u2019s $|OI|^2 = R^2 - 2Rr$ and the half-angle formulas, which live in the trigonometry book.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: how this topic is examined',
      text: 'The exam drills come in three shapes, and every one is a machine run. FIRST, find-the-centres: given three vertices, compute $H$, $O$, $G$ and $N$ — state the altitude equations (perpendicular slopes), the bisector equations, the average formula, and the midpoint $N = \\tfrac{1}{2}(O + H)$; the drill triangle $(0,0), (6,0), (0,4)$ in the exercises is the canonical practice. Method marks attach to stated rules, arithmetic marks to the intersections. SECOND, the ratio chase: given two of $O$, $G$, $H$, produce the third via $H = 3G - 2O$, and quote $OG : GH = 1 : 2$ with the length audit ($|OH| = 3|OG|$, $|GN| = |OH|/6$). THIRD, the nine-point census: list the three families, compute the radius as $R/2$, and verify one distance — never all nine by hand when one will do, but never zero. The classic traps: swapping altitude feet with Euler midpoints (both live on the altitudes), putting the centroid ON the nine-point circle (it is inside, at $|OH|/6$ from $N$), halving the wrong radius (nine-point radius is $R/2$, not $R/\\sqrt{2}$ and not $R/3$), and asserting Euler\u2019s line for the equilateral triangle (there it is a point — say so and say why). A full-mark answer states the rule, computes, and closes with one machine check.',
    },
    {
      kind: 'para',
      text: 'Three doors open out of this lesson. The first leads to Chapter 9, the areas book: the orthic triangle — the triangle formed by the three altitude feet — has an area that chains to the original by factors the area machinery will compute, and the nine-point circle is its circumcircle, a fact that restarts the whole lesson on new ground. The second leads to the trigonometry book, where the vector proof of Euler\u2019s line generalises and Feuerbach\u2019s proof finally runs: the lesson has banked the coordinates; trigonometry will bank the identities. The third door is the shelf-level close of the circle book itself. This chapter began with chords and promised that circles and triangles speak to each other; it ends with a circle defined entirely BY a triangle\u2019s centres — a circle that would not exist without the concurrence theorems of Chapter 3. The circle book ends where the triangle-centre story began, and the two books of geometry are one conversation.',
    },
    {
      kind: 'list',
      items: [
        'Find-the-centres drill: from three vertices, compute H (altitudes), O (bisectors), G (average), then N = (O + H)/2 and the nine-point radius R/2.',
        'Euler-ratio chase: two centres given, the third forced by H = 3G − 2O; the ratio 1 : 2 audited with lengths |OH| = 3|OG| and |GN| = |OH|/6.',
        'Nine-point census: three families (side midpoints, altitude feet, Euler midpoints), one circle, radius R/2, one distance check closes the proof.',
        'Special-case honesty: equilateral — all centres coincide, line shrinks to a point, six distinct nine points; right triangle — H at the right angle, five distinct nine points, OH a diameter of the nine-point circle.',
        'Feuerbach witnessed: |NI| = R/2 − r and |N − I_ex| = R/2 + r_ex, seven-decimal tangencies; proof deferred to the trigonometry book.',
      ],
    },

    {
      kind: 'para',
      text: 'One last look at the ledger before the cards collect it. The lesson promised to pay 7.1\u2019s debt, and the payment was exact: the circumcentre computed, not merely proved to exist. It borrowed the centroid\u2019s $2 : 1$ fact from Chapter 3 and repaid it with interest, turning that ratio into Euler\u2019s line and the line into a circle. It kept every promise about honesty: each centre verified by a machine check, the theorem witnessed on a second triangle, the degenerate cases counted rather than waved away, and Feuerbach\u2019s theorem stated at the border with its proof honestly routed to the book that owns the machinery. The remaining cards compress all of it into five lines and ten terms; the quiz and the fifteen exercises then put the machine in your hands. Run every drill the long way at least once — altitudes written, bisectors written, averages taken — and the shortcuts will be safe forever, because you will know precisely which computations they abbreviate.',
    },

    /* -------------------------------------------------------------- */
    /* 8. collected law: formula cards                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Five cards collect the lesson in the form the revision sheet wants: the ratio that defines Euler\u2019s line, the vector identity that packs it, the centre and radius of the nine-point circle, and the homothety pair that proves both. Each card carries its witness from the lesson\u2019s triangle — the same numbers the engine recomputed before a word of prose was trusted.',
    },
    {
      kind: 'formula',
      name: 'Euler\u2019s line ratio',
      latex: 'OG : GH = 1 : 2, \\quad |OH| = 3\\,|OG|, \\quad |GN| = \\tfrac{1}{6}|OH|',
      note: 'the centroid divides the segment from the circumcentre to the orthocentre in the ratio 1 : 2 from O — witness: |OG| = √2/3 ≈ 0.4714045, |GH| = 2√2/3 ≈ 0.9428090, |OH| = √2 ≈ 1.4142136, |GN| = √2/6 ≈ 0.2357023',
    },
    {
      kind: 'formula',
      name: 'The vector identity (Euler\u2019s line, packed)',
      latex: 'H = 3G - 2O, \\qquad G = \\tfrac{1}{3}(H + 2O)',
      note: 'given any two of the three centres the third is forced — witness: 3(8/3, 4/3) − 2(3, 1) = (8 − 6, 4 − 2) = (2, 2) = H; rerun on A(0,0), B(4,0), C(1,3): 3(5/3, 1) − 2(2, 1) = (1, 1) = H',
    },
    {
      kind: 'formula',
      name: 'The nine-point centre',
      latex: 'N = \\tfrac{1}{2}(O + H)',
      note: 'the midpoint of the Euler segment — witness: N = ((3+2)/2, (1+2)/2) = (2.5, 1.5); it lies on Euler\u2019s line, at |GN| = |OH|/6 from G',
    },
    {
      kind: 'formula',
      name: 'The nine-point radius',
      latex: 'r_9 = \\tfrac{R}{2}',
      note: 'exactly half the circumradius — witness: R = √10 ≈ 3.1622777 gives r₉ = √10/2 ≈ 1.5811388; all nine points at squared distance 2.5 from N; second triangle: R = √5 ≈ 2.2360680 gives √5/2 ≈ 1.1180340',
    },
    {
      kind: 'formula',
      name: 'The two homotheties (the proof, packed)',
      latex: 'H,\\ \\tfrac{1}{2}: X \\mapsto \\tfrac{1}{2}(X + H); \\qquad G,\\ -\\tfrac{1}{2}: X \\mapsto \\tfrac{3}{2}G - \\tfrac{1}{2}X',
      note: 'centre H scale 1/2 maps the circumcircle to the Euler-midpoint circle (vertices to (1,1), (4,1), (2,3); O to N); centre G scale −1/2 maps it to the side-midpoint circle (A to (4,2), B to (1,2), C to (3,0)); Euler\u2019s identity 3G = H + 2O makes the images one circle',
    },

    /* -------------------------------------------------------------- */
    /* 9. terms                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Orthocentre', def: 'The common point $H$ of the three altitudes of a triangle. Witness: $H = (2, 2)$ for the lesson\u2019s triangle — found by intersecting the altitude $x = 2$ from $C$ with the altitude of slope $-\\tfrac{1}{2}$ from $B$. In a right triangle it is the right-angle vertex itself.' },
        { term: 'Circumcentre', def: 'The common point $O$ of the three perpendicular bisectors, equidistant from all vertices: $|OA| = |OB| = |OC| = R$. Witness: $O = (3, 1)$ with $R = \\sqrt{10} \\approx 3.1622777$; the circle it centres passes through all three vertices (the circumcircle of Lesson 7.1).' },
        { term: 'Centroid', def: 'The common point $G$ of the three medians: the average of the vertices, $G = \\tfrac{1}{3}(A + B + C)$, dividing each median $2 : 1$ from the vertex. Witness: $G = (\\tfrac{8}{3}, \\tfrac{4}{3}) = (2.6667, 1.3333)$, sitting at $t = \\tfrac{2}{3}$ of each median from its vertex.' },
        { term: 'Euler line', def: 'The line through $O$, $G$ and $H$ — collinear for every triangle, with $OG : GH = 1 : 2$, packed as $H = 3G - 2O$. Witness: the line $y = -x + 4$ through $(3, 1)$, $(\\tfrac{8}{3}, \\tfrac{4}{3})$, $(2, 2)$. In the equilateral case it degenerates to a single point.' },
        { term: 'Altitude foot', def: 'The point where an altitude meets its side\u2019s line. Witness feet: $(2, 0)$ from $C$ onto $AB$, $(1.2, 2.4)$ from $B$ onto $AC$, $(3, 3)$ from $A$ onto $BC$. Each foot is collinear with its vertex and the orthocentre, and is the midpoint of $H$ and the altitude\u2019s second crossing of the circumcircle.' },
        { term: 'Euler midpoint', def: 'The midpoint of a segment from a vertex to the orthocentre: the image of the vertex under the homothety centre $H$ scale $\\tfrac{1}{2}$. Witness: $(1, 1)$, $(4, 1)$, $(2, 3)$. Not to be confused with the altitude feet — the two families both live on the altitudes but do not coincide (except in special triangles).' },
        { term: 'Nine-point circle', def: 'The circle through the three side midpoints, the three altitude feet and the three Euler midpoints — the image of the circumcircle under both homotheties (centre $H$ scale $\\tfrac{1}{2}$, centre $G$ scale $-\\tfrac{1}{2}$). Centre $N = \\tfrac{1}{2}(O + H)$, radius $R/2$. In a right triangle it has the Euler segment as a diameter.' },
        { term: 'Nine-point centre', def: 'The point $N$, midpoint of the Euler segment from $O$ to $H$. Witness: $N = (2.5, 1.5)$, at squared distance $2.5$ from all nine points, and $\\tfrac{\\sqrt{2}}{6} \\approx 0.2357023$ from the centroid — the centroid lies INSIDE the circle, never on it.' },
        { term: 'Feuerbach\u2019s theorem', def: 'The nine-point circle is internally tangent to the incircle and externally tangent to all three excircles. Witnessed here to seven decimals: $|NI| = 0.0931350 = R/2 - r$ with $r = 1.4880039$; proof deferred to the trigonometry book (it runs on Euler\u2019s $|OI|^2 = R^2 - 2Rr$).' },
        { term: 'Homothety', def: 'A map $X \\mapsto C + k(X - C)$: every segment scaled by $k$ about a centre $C$; circles map to circles of radius $|k|$ times as big. The nine-point proof runs on two of them: centre $H$ scale $\\tfrac{1}{2}$ and centre $G$ scale $-\\tfrac{1}{2}$, reconciled by $3G = H + 2O$.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. quiz (key [4,2,1,0,3] — PINNED)                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'On the witness triangle A(0, 0), B(6, 0), C(2, 4), the orthocentre is —',
          options: [
            '(3, 1) — where the perpendicular bisectors meet',
            '(8/3, 4/3) — the average of the vertices',
            '(2.5, 1.5) — the midpoint of the Euler segment',
            '(2, 4) — the tallest vertex',
            '(2, 2) — where the altitudes x = 2 and y = −(x − 6)/2 cross',
          ],
          answer: 4,
          explain: 'The orthocentre is the altitudes\u2019 meeting point: the altitude from C is the vertical $x = 2$ (AB is horizontal) and the altitude from B has slope $-\\tfrac{1}{2}$ (AC has slope 2), and at $x = 2$ the second gives $y = 2$. Option (a) is the circumcentre — bisectors, not altitudes. Option (b) is the centroid, the vertex average. Option (c) is the nine-point centre N, the midpoint of OH. Option (d) is the vertex C itself, a point no centre generally occupies. Only (e) names the altitude intersection (2, 2), and the third altitude $y = x$ passes through it as the concurrence check.',
        },
        {
          q: 'On each median of a triangle, the centroid divides it in the ratio —',
          options: [
            '1 : 2 counted from the vertex (the vertex gets the short piece)',
            '1 : 1 — the midpoint of the median',
            '2 : 1 from the vertex (AG : GM = 2 : 1)',
            '3 : 1 from the vertex',
            'it depends on the triangle\u2019s shape',
          ],
          answer: 2,
          explain: 'The Chapter 3 median fact, verified in this lesson\u2019s Section 2: the centroid sits at $t = \\tfrac{2}{3}$ along each median from its vertex, so the piece from vertex to centroid is TWICE the piece from centroid to midpoint — witness: $A = (0,0)$ to the midpoint $(4, 2)$ passes through $G = (\\tfrac{8}{3}, \\tfrac{4}{3})$ at exactly $t = \\tfrac{2}{3}$. Option (a) reads the ratio backwards. Option (b) confuses the centroid with the midpoint. Option (d) invents a ratio no median carries. Option (e) is the classic dodge — the ratio is universal, which is precisely why the homothety proof of Euler\u2019s line works for every triangle.',
        },
        {
          q: 'Euler\u2019s line carries the circumcentre O, the centroid G and the orthocentre H. On that line —',
          options: [
            'OG : GH = 2 : 1 — G sits two-thirds of the way from O to H',
            'OG : GH = 1 : 2 — G sits one-third of the way from O to H',
            'OG = GH — G is the midpoint of OH',
            'the three points make a right angle at G',
            'the three points are collinear only for acute triangles',
          ],
          answer: 1,
          explain: 'Euler\u2019s identity $H = 3G - 2O$ rearranges to $H - G = 2(G - O)$: the vector from $G$ to $H$ is twice the vector from $O$ to $G$, so $OG : GH = 1 : 2$ and $G$ is one-third of the way from $O$ to $H$. Witness: $OG = (-\\tfrac{1}{3}, \\tfrac{1}{3})$, $GH = (-\\tfrac{2}{3}, \\tfrac{2}{3}) = 2\\,OG$, with $|OG| = \\tfrac{\\sqrt{2}}{3} \\approx 0.4714045$ and $|GH| = \\tfrac{2\\sqrt{2}}{3} \\approx 0.9428090$. Option (a) flips the ratio. Option (c) is the nine-point centre N\u2019s job — N, not G, is the midpoint of OH. Option (d) invents an angle; the three points are collinear. Option (e) is false: the collinearity holds for every triangle, acute, right or obtuse.',
        },
        {
          q: 'The nine-point circle\u2019s radius is always —',
          options: [
            'R/2 — exactly half the circumradius',
            'R — the same as the circumradius',
            '2R — twice the circumradius',
            'R/√2 — the circumradius shrunk by the diagonal factor',
            'R/3 — one-third of the circumradius',
          ],
          answer: 0,
          explain: 'The homothety proof settles it in one line: the maps that produce the nine points are homotheties of scale $\\tfrac{1}{2}$ (centre H) and $-\\tfrac{1}{2}$ (centre G), and a homothety of scale $k$ scales every radius by $|k|$ — so the image circles have radius $R/2$, and Euler\u2019s identity $3G = H + 2O$ makes them ONE circle of radius $R/2$. Witness: $R = \\sqrt{10} \\approx 3.1622777$ gives nine-point radius $\\tfrac{\\sqrt{10}}{2} \\approx 1.5811388$, and all nine squared distances from $N$ read $2.5 = R^2/4$. Option (b) forgets the shrinking. Option (c) would be an ENLARGEMENT, the opposite of what happens. Option (d) is the diagonal-shrink factor from turns, imported from a different chapter. Option (e) confuses the centroid\u2019s distance from N ($|OH|/6$, a length along the line) with the radius.',
        },
        {
          q: 'On the witness triangle, the nine-point centre N is —',
          options: [
            '(2, 2) — the orthocentre itself',
            '(3, 1) — the circumcentre itself',
            '(8/3, 4/3) — the centroid, which sits inside the circle',
            '(2.5, 1.5) — the midpoint of OH',
            '(1.5, 2.5) — the midpoint of OH with the coordinates swapped',
          ],
          answer: 3,
          explain: 'The nine-point centre is the midpoint of the Euler segment: $N = \\tfrac{1}{2}(O + H) = \\tfrac{1}{2}\\bigl((3, 1) + (2, 2)\\bigr) = (2.5, 1.5)$, and the census shows every one of the nine points at squared distance $2.5$ from it. Option (a) is H — H lies on the nine-point circle only in a RIGHT triangle (there $|OH| = R$ makes OH a diameter), never in general. Option (b) is O — same story: the circumcentre rides the nine-point circle only in the right-triangle collapse. Option (c) is G, which sits INSIDE the circle at distance $\\tfrac{\\sqrt{2}}{6} \\approx 0.2357023$ from N — a classic trap. Option (e) is the coordinate-swap slip; the x-coordinate is the average of 3 and 2, not of 1 and 2.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1-L6, full step solutions)           */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the centres, the line and the circle',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the centroid of the witness triangle $A = (0, 0)$, $B = (6, 0)$, $C = (2, 4)$ by the average formula, and verify the $2 : 1$ median fact on the median from $A$.',
              solution: [
                'Sol. The medians meet at the average of the vertices: $G = \\bigl(\\tfrac{0 + 6 + 2}{3}, \\tfrac{0 + 0 + 4}{3}\\bigr) = (\\tfrac{8}{3}, \\tfrac{4}{3}) = (2.6667, 1.3333)$.',
                'The median from $A$ runs to the midpoint of $BC$: $\\bigl(\\tfrac{6+2}{2}, \\tfrac{0+4}{2}\\bigr) = (4, 2)$.',
                'Parametrise the median: $(4t, 2t)$ runs from $A$ at $t = 0$ to $(4, 2)$ at $t = 1$.',
                'Set $\\tfrac{8}{3} = 4t$: $t = \\tfrac{2}{3}$ — the centroid sits two-thirds of the way from the vertex, so $AG : GM = 2 : 1$.',
                'Check the second coordinate: $\\tfrac{2}{3} \\times 2 = \\tfrac{4}{3}$ — the same $t$ fits both coordinates, as it must.',
                'Hence $G = (\\tfrac{8}{3}, \\tfrac{4}{3}) = (2.6667, 1.3333)$, at $t = \\tfrac{2}{3}$ along each median from its vertex.',
              ],
              answer: 'G = (8/3, 4/3) = (2.6667, 1.3333), at t = 2/3 of the way along each median',
            },
            {
              q: 'Given that the circumcentre of the witness triangle is $O = (3, 1)$, verify with the distance machine that $O$ is equidistant from all three vertices, and state the circumradius.',
              solution: [
                'Sol. Run the distance machine three times, one per vertex.',
                'To $A = (0, 0)$: $|OA| = \\sqrt{(3-0)^2 + (1-0)^2} = \\sqrt{9 + 1} = \\sqrt{10}$.',
                'To $B = (6, 0)$: $|OB| = \\sqrt{(3-6)^2 + (1-0)^2} = \\sqrt{9 + 1} = \\sqrt{10}$.',
                'To $C = (2, 4)$: $|OC| = \\sqrt{(3-2)^2 + (1-4)^2} = \\sqrt{1 + 9} = \\sqrt{10}$.',
                'All three read $\\sqrt{10} \\approx 3.1622777$ — equal, so $O$ is the circumcentre by definition and $R = \\sqrt{10} \\approx 3.1622777$.',
                'Hence $OA = OB = OC = \\sqrt{10} \\approx 3.1622777$: one centre, three equal radii.',
              ],
              answer: 'OA = OB = OC = √10 ≈ 3.1622777, so R = √10 ≈ 3.1622777',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the orthocentre of the witness triangle $A = (0, 0)$, $B = (6, 0)$, $C = (2, 4)$ from the altitude equations, and verify that the third altitude passes through it.',
              solution: [
                'Sol. Side $AC$ has slope $\\tfrac{4 - 0}{2 - 0} = 2$, so the altitude from $B$ has slope $-\\tfrac{1}{2}$: $y = -\\tfrac{1}{2}(x - 6)$.',
                'Side $AB$ is horizontal, so the altitude from $C$ is the vertical line $x = 2$.',
                'Substitute $x = 2$ into the first altitude: $y = -\\tfrac{1}{2}(2 - 6) = -\\tfrac{1}{2}(-4) = 2$. So $H = (2, 2)$.',
                'Third altitude: side $BC$ has slope $\\tfrac{4 - 0}{2 - 6} = -1$, so the altitude from $A$ has slope $+1$: the line $y = x$.',
                'Check: $H = (2, 2)$ satisfies $2 = 2$ — the third altitude passes through it, and the dot product of $(-2, -2)$ (from $H$ to $A$) with $(-4, 4)$ (from $B$ to $C$) is $8 - 8 = 0$.',
                'Hence $H = (2, 2)$, witnessed by all three altitudes.',
              ],
              answer: 'H = (2, 2), and the third altitude y = x passes through it',
            },
            {
              q: 'For the witness triangle, $O = (3, 1)$ and $H = (2, 2)$. Find the nine-point centre $N$ and the nine-point radius, as a surd and a decimal.',
              solution: [
                'Sol. The nine-point centre is the midpoint of the Euler segment: $N = \\tfrac{1}{2}(O + H) = \\bigl(\\tfrac{3 + 2}{2}, \\tfrac{1 + 2}{2}\\bigr) = (2.5, 1.5)$.',
                'The circumradius is $R = \\sqrt{10} \\approx 3.1622777$ (verified on $A$, $B$, $C$ in the L1 drill).',
                'The nine-point radius is half the circumradius: $r_9 = \\tfrac{R}{2} = \\tfrac{\\sqrt{10}}{2} \\approx 1.5811388$.',
                'Spot-check the radius machine on one nine-point point, the side midpoint $(3, 0)$: $|N(3,0)|^2 = 0.5^2 + 1.5^2 = 2.5 = (\\tfrac{\\sqrt{10}}{2})^2$ — the radius is honest.',
                'Hence $N = (2.5, 1.5)$ with nine-point radius $\\sqrt{10}/2 \\approx 1.5811388$.',
              ],
              answer: 'N = (2.5, 1.5), radius √10/2 ≈ 1.5811388',
            },
            {
              q: 'Compute the three Euler midpoints of the witness triangle (the midpoints of $AH$, $BH$, $CH$ with $H = (2, 2)$), and verify that each lies at squared distance $2.5$ from $N = (2.5, 1.5)$.',
              solution: [
                'Sol. Midpoint of $AH$: $A = (0, 0)$, $H = (2, 2)$, so $\\bigl(\\tfrac{0+2}{2}, \\tfrac{0+2}{2}\\bigr) = (1, 1)$.',
                'Midpoint of $BH$: $B = (6, 0)$, so $\\bigl(\\tfrac{6+2}{2}, \\tfrac{0+2}{2}\\bigr) = (4, 1)$.',
                'Midpoint of $CH$: $C = (2, 4)$, so $\\bigl(\\tfrac{2+2}{2}, \\tfrac{4+2}{2}\\bigr) = (2, 3)$.',
                'Distance audit from $N = (2.5, 1.5)$: $(1, 1)$ gives $1.5^2 + 0.5^2 = 2.5$; $(4, 1)$ gives $1.5^2 + 0.5^2 = 2.5$; $(2, 3)$ gives $0.5^2 + 1.5^2 = 2.5$.',
                'Hence the Euler midpoints are $(1, 1)$, $(4, 1)$, $(2, 3)$, each at distance² 2.5 from N — the third family on the nine-point circle.',
              ],
              answer: '(1, 1), (4, 1), (2, 3) — each at distance² 2.5 from N',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Compute the three altitude feet of the witness triangle, and verify that each lies at squared distance $2.5$ from $N = (2.5, 1.5)$.',
              solution: [
                'Sol. Foot from $C$ onto $AB$: the altitude is the vertical $x = 2$ and $AB$ is the x-axis, so the foot is $(2, 0)$.',
                'Foot from $B$ onto $AC$: points of $AC$ ($y = 2x$) look like $(t, 2t)$; perpendicularity to $(1, 2)$ gives $(6 - t) - 4t = 0$, so $t = \\tfrac{6}{5}$ and the foot is $(1.2, 2.4)$.',
                'Foot from $A$ onto $BC$: the line $BC$ is $y = 6 - x$; the perpendicular through $A$ is $y = x$; intersect: $x = 3$, so the foot is $(3, 3)$.',
                'Distance audit from $N$: $(2, 0)$ gives $0.5^2 + 1.5^2 = 2.5$; $(1.2, 2.4)$ gives $1.3^2 + 0.9^2 = 1.69 + 0.81 = 2.5$; $(3, 3)$ gives $0.5^2 + 1.5^2 = 2.5$.',
                'Hence the feet are (2, 0), (1.2, 2.4), (3, 3), each at distance² 2.5 from N — the second family on the nine-point circle.',
              ],
              answer: 'feet (2, 0), (1.2, 2.4), (3, 3), each at distance² 2.5 from N',
            },
            {
              q: 'The second-triangle drill. For $A = (0, 0)$, $B = (4, 0)$, $C = (1, 3)$, find $H$, $O$, $G$ and $N$, state the Euler line, and verify the nine-point census.',
              solution: [
                'Sol. $AB$ is horizontal, so the altitude from $C$ is $x = 1$; $AC$ has slope $3$, so the altitude from $B$ has slope $-\\tfrac{1}{3}$: $y = -\\tfrac{1}{3}(x - 4)$. At $x = 1$: $y = 1$. So $H = (1, 1)$.',
                'Bisector of $AB$: the vertical $x = 2$. Bisector of $AC$: through the midpoint $(0.5, 1.5)$ with slope $-\\tfrac{1}{3}$: at $x = 2$, $y = 1.5 - \\tfrac{1}{2} = 1$. So $O = (2, 1)$, and $R = |OA| = \\sqrt{5} \\approx 2.2360680$.',
                'Centroid: $G = (\\tfrac{0+4+1}{3}, \\tfrac{0+0+3}{3}) = (\\tfrac{5}{3}, 1) = (1.6667, 1)$.',
                'Euler audit: $OG = (-\\tfrac{1}{3}, 0)$ and $GH = (-\\tfrac{2}{3}, 0) = 2\\,OG$ — the line is $y = 1$, ratio $1 : 2$. Nine-point centre: $N = \\tfrac{1}{2}(O + H) = (1.5, 1)$.',
                'Census: the nine points are the side midpoints $(2, 0)$, $(2.5, 1.5)$, $(0.5, 1.5)$; the feet $(1, 0)$, $(0.4, 1.2)$, $(2, 2)$; the Euler midpoints $(0.5, 0.5)$, $(2.5, 0.5)$, $(1, 2)$ — and each sits at squared distance $1.25 = \\tfrac{5}{4}$ from $N$ (e.g. $(0.4, 1.2)$: $1.1^2 + 0.2^2 = 1.21 + 0.04 = 1.25$).',
                'Hence O = (2, 1), G = (5/3, 1), H = (1, 1), N = (1.5, 1) on the line y = 1; all nine points at distance² 1.25 = 5/4 from N — the machine reruns unchanged.',
              ],
              answer: 'O = (2, 1), G = (5/3, 1), H = (1, 1), N = (1.5, 1); all nine at distance² 1.25 = 5/4 from N',
              figures: [
                {
                  caption: 'The second-triangle census for the L3 drill: A(0,0), B(4,0), C(1,3) with its Euler line y = 1 carrying H (1,1), N (1.5,1), G (5/3,1), O (2,1), and the nine-point circle of radius √5/2 ≈ 1.1180340 through all nine labelled points.',
                  svg: geo78SolSecond('Solution diagram: the second triangle A (0, 0), B (4, 0), C (1, 3) with Euler line y = 1 through H, N, G and O, and the nine-point circle of radius square root of 5 over 2 through the nine points in three colour families.'),
                },
              ],
            },
            {
              q: 'Compute the three side midpoints of the witness triangle and verify that each lies at squared distance $2.5$ from $N = (2.5, 1.5)$. Which family of the nine is this, and which homothety produces it?',
              solution: [
                'Sol. Midpoint of $AB$: $\\bigl(\\tfrac{0+6}{2}, \\tfrac{0+0}{2}\\bigr) = (3, 0)$.',
                'Midpoint of $BC$: $\\bigl(\\tfrac{6+2}{2}, \\tfrac{0+4}{2}\\bigr) = (4, 2)$.',
                'Midpoint of $CA$: $\\bigl(\\tfrac{2+0}{2}, \\tfrac{4+0}{2}\\bigr) = (1, 2)$.',
                'Distance audit from $N$: $(3, 0)$ gives $0.5^2 + 1.5^2 = 2.5$; $(4, 2)$ gives $1.5^2 + 0.5^2 = 2.5$; $(1, 2)$ gives $1.5^2 + 0.5^2 = 2.5$.',
                'Family: the side midpoints — the medial triangle\u2019s vertices, produced by the homothety centred at $G$ with scale $-\\tfrac{1}{2}$, which carries $A$ to $(4, 2)$, $B$ to $(1, 2)$, $C$ to $(3, 0)$.',
                'Hence the side midpoints (3, 0), (4, 2), (1, 2), each at distance² 2.5 from N.',
              ],
              answer: '(3, 0), (4, 2), (1, 2) — each at distance² 2.5 from N',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The find-the-centres drill. For the right triangle $A = (0, 0)$, $B = (6, 0)$, $C = (0, 4)$, find $H$, $O$, $G$ and $N$, the circumradius and the nine-point radius, the altitude foot from $A$, and count the distinct nine points.',
              solution: [
                'Sol. The right angle is at $A$, and the legs $AB$, $AC$ are themselves altitudes — so $H = A = (0, 0)$.',
                'The circumcentre of a right triangle is the hypotenuse midpoint: $O = \\bigl(\\tfrac{6+0}{2}, \\tfrac{0+4}{2}\\bigr) = (3, 2)$, and $R = |OB| = \\sqrt{13} \\approx 3.6055513$.',
                'Centroid: $G = (\\tfrac{0+6+0}{3}, \\tfrac{0+0+4}{3}) = (2, \\tfrac{4}{3}) = (2, 1.3333)$.',
                'Nine-point centre: $N = \\tfrac{1}{2}(O + H) = (1.5, 1)$; nine-point radius $\\tfrac{\\sqrt{13}}{2} \\approx 1.8027756$.',
                'Foot from $A$ onto $BC$ (the line $2x + 3y = 12$): the perpendicular from $A$ has direction $(2, 3)$, so the foot is $t(2, 3)$ with $2(2t) + 3(3t) = 12$: $t = \\tfrac{12}{13}$, foot $(\\tfrac{24}{13}, \\tfrac{36}{13}) = (1.8462, 2.7692)$.',
                'Count the nine: side midpoints $(3, 0)$, $(3, 2)$, $(0, 2)$; feet $(0, 0)$, $(0, 0)$, $(1.8462, 2.7692)$; Euler midpoints $(0, 0)$, $(3, 0)$, $(0, 2)$ — five DISTINCT points, all at squared distance $\\tfrac{13}{4} = 3.25$ from $N$ (e.g. $(3, 0)$: $1.5^2 + 1^2 = 3.25$).',
                'Hence H = (0, 0), O = (3, 2), G = (2, 4/3), N = (1.5, 1); R = √13 ≈ 3.6055513, nine-point radius √13/2 ≈ 1.8027756, foot (1.8462, 2.7692), five distinct nine points.',
              ],
              answer: 'H = (0, 0), O = (3, 2), G = (2, 4/3), N = (1.5, 1); R = √13 ≈ 3.6055513, nine-point radius √13/2 ≈ 1.8027756',
              figures: [
                {
                  caption: 'The find-the-centres drill: the right triangle A(0,0), B(6,0), C(0,4) with H = A, the median from A to O (3, 2), the centroid G (2, 4/3), the nine-point centre N (1.5, 1) with its circle of radius √13/2 ≈ 1.8027756, and the altitude foot (24/13, 36/13) on the hypotenuse.',
                  svg: geo78SolCentres('Solution diagram: the right triangle A (0, 0), B (6, 0), C (0, 4) with the right-angle mark at A, the orthocentre at A, the circumcentre O (3, 2) as hypotenuse midpoint, the centroid G (2, 4/3), the nine-point centre N (1.5, 1) with its circle, and the altitude foot on the hypotenuse.'),
                },
              ],
            },
            {
              q: 'Run both homotheties on the witness triangle: centre $H = (2, 2)$ with scale $\\tfrac{1}{2}$ applied to $A$, $B$, $C$, $O$; and centre $G = (\\tfrac{8}{3}, \\tfrac{4}{3})$ with scale $-\\tfrac{1}{2}$ applied to the same four points. Identify every image.',
              solution: [
                'Sol. The H-homothety maps $X$ to $H + \\tfrac{1}{2}(X - H) = \\tfrac{1}{2}(X + H)$.',
                'Images: $A \\mapsto \\tfrac{1}{2}(0 + 2, 0 + 2) = (1, 1)$; $B \\mapsto (4, 1)$; $C \\mapsto (2, 3)$ — the three Euler midpoints; $O \\mapsto \\tfrac{1}{2}(3 + 2, 1 + 2) = (2.5, 1.5) = N$.',
                'The G-homothety maps $X$ to $G - \\tfrac{1}{2}(X - G) = \\tfrac{3}{2}G - \\tfrac{1}{2}X$.',
                'Images: $A \\mapsto (4, 2)$; $B \\mapsto (1, 2)$; $C \\mapsto (3, 0)$ — the three side midpoints; $O \\mapsto \\tfrac{1}{2}(3G - O) = \\tfrac{1}{2}(8 - 3, 4 - 1) = (2.5, 1.5) = N$ again.',
                'Both images of the circumcircle are circles of radius $R/2$ centred at $N$ — one circle, because $3G = H + 2O$ makes the two image centres agree.',
                'Hence H, 1/2: (1, 1), (4, 1), (2, 3) and O ↦ N = (2.5, 1.5); G, −1/2: (4, 2), (1, 2), (3, 0) and O ↦ N again.',
              ],
              answer: 'H, 1/2: (1, 1), (4, 1), (2, 3) and O ↦ N = (2.5, 1.5); G, −1/2: (4, 2), (1, 2), (3, 0) and O ↦ N again',
            },
            {
              q: 'The equilateral collapse. For the equilateral triangle $A = (0, 0)$, $B = (2, 0)$, $C = (1, \\sqrt{3})$, show that $O = G = H$, find the nine-point centre and radius, and count the distinct nine points.',
              solution: [
                'Sol. The centroid: $G = (\\tfrac{0 + 2 + 1}{3}, \\tfrac{0 + 0 + \\sqrt{3}}{3}) = (1, \\tfrac{\\sqrt{3}}{3}) = (1, 0.5773503)$.',
                'By symmetry the circumcentre and orthocentre sit on the axis $x = 1$; the circumcentre is equidistant from all vertices: $|O A|^2 = 1 + y^2$ and $|OC|^2 = (\\sqrt{3} - y)^2$ give $1 + y^2 = 3 - 2\\sqrt{3}y + y^2$, so $y = \\tfrac{\\sqrt{3}}{3}$: $O = (1, 0.5773503) = G$.',
                'The orthocentre lies on all three altitudes; the altitude from $C$ is the vertical $x = 1$ and the altitude from $A$ has slope $\\tfrac{1}{\\sqrt{3}}$... through $(1, \\tfrac{\\sqrt{3}}{3})$ it passes: $H = (1, 0.5773503) = O = G$ — all three centres coincide.',
                'Euler\u2019s line degenerates to a point; $N = \\tfrac{1}{2}(O + H) = (1, 0.5773503)$ — the same point. Circumradius $R = \\tfrac{2}{\\sqrt{3}} \\approx 1.1547005$, nine-point radius $\\tfrac{1}{\\sqrt{3}} \\approx 0.5773503 = R/2$.',
                'Count the nine: the three altitude feet coincide with the three side midpoints $(1, 0)$, $(1.5, 0.8660)$, $(0.5, 0.8660)$; the Euler midpoints are $(0.5, 0.2887)$, $(1.5, 0.2887)$, $(1, 1.1547)$ — SIX distinct points, each at squared distance $\\tfrac{1}{3} = 0.3333333$ from the shared centre.',
                'Hence O = G = H = (1, 0.5773503); nine-point radius 1/√3 ≈ 0.5773503; six distinct points at distance² 1/3 from it.',
              ],
              answer: 'O = G = H = (1, 0.5773503); nine-point radius 1/√3 ≈ 0.5773503; six distinct points at distance² 1/3',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The Euler-ratio chase. A triangle has circumcentre $O = (1, 2)$ and orthocentre $H = (5, 8)$. Find $G$ and $N$, and verify the full ratio audit: $OG : GH = 1 : 2$, $|OH| = 3|OG|$, $|GN| = |OH|/6$.',
              solution: [
                'Sol. Euler\u2019s identity runs in reverse: $G = \\tfrac{1}{3}(H + 2O) = \\tfrac{1}{3}\\bigl((5, 8) + (2, 4)\\bigr) = (\\tfrac{7}{3}, 4) = (2.3333, 4)$.',
                'The nine-point centre: $N = \\tfrac{1}{2}(O + H) = (3, 5)$.',
                'Vectors: $OG = (\\tfrac{7}{3} - 1, 4 - 2) = (\\tfrac{4}{3}, 2)$ and $GH = (5 - \\tfrac{7}{3}, 8 - 4) = (\\tfrac{8}{3}, 4) = 2\\,OG$ — ratio $1 : 2$.',
                'Lengths: $|OH| = \\sqrt{16 + 36} = \\sqrt{52} = 2\\sqrt{13} \\approx 7.2111026$; $|OG| = \\tfrac{2\\sqrt{13}}{3} \\approx 2.4037009$; $|GH| = \\tfrac{4\\sqrt{13}}{3} \\approx 4.8074017$ — and indeed $2.4037009 : 4.8074017 = 1 : 2$ with $3|OG| = |OH|$.',
                'Midpoint audit: $|GN| = \\sqrt{(3 - \\tfrac{7}{3})^2 + 1^2} = \\tfrac{\\sqrt{13}}{3} \\approx 1.2018504 = \\tfrac{2\\sqrt{13}}{6} = |OH|/6$.',
                'Hence G = (7/3, 4) = (2.3333, 4), N = (3, 5); |OG| = 2√13/3 ≈ 2.4037009, |GH| = 4√13/3 ≈ 4.8074017 in ratio 1 : 2, |GN| = √13/3 ≈ 1.2018504 = |OH|/6 with |OH| = 2√13 ≈ 7.2111026.',
              ],
              answer: 'G = (7/3, 4) = (2.3333, 4), N = (3, 5); |OG| = 2√13/3 ≈ 2.4037009, |GH| = 4√13/3 ≈ 4.8074017 (1 : 2), |GN| = √13/3 ≈ 1.2018504 = |OH|/6 with |OH| = 2√13 ≈ 7.2111026',
              figures: [
                {
                  caption: 'The Euler-ratio chase on the witness line: O (3, 1), G (8/3, 4/3), N (2.5, 1.5) and H (2, 2) with the vector arrows, the 1 : 2 ratio ticks, and the four audited lengths |OG| = √2/3 ≈ 0.4714045, |GH| = 2√2/3 ≈ 0.9428090, |OH| = √2 ≈ 1.4142136, |GN| = √2/6 ≈ 0.2357023.',
                  svg: geo78SolEuler('Solution diagram: Euler line through O, G, N and H with the amber vector OG and red vector GH, ratio ticks one and two, and the four lengths OG, GH, OH and GN labelled with their surd and decimal values.'),
                },
              ],
            },
            {
              q: 'The reflection engine. For the witness triangle, verify that the reflection of $H = (2, 2)$ in the side $AC$ (the line $y = 2x$) is $P_B = (0.4, 2.8)$, that $P_B$ lies on the circumcircle, and that the foot of the altitude from $B$ is the midpoint of $H$ and $P_B$. State the corresponding points $P_C$ and $P_A$ for the other two sides.',
              solution: [
                'Sol. Reflect $H$ in the line $y = 2x$ through the origin with direction $(1, 2)$: the foot of the perpendicular from $H$ is $\\bigl(\\tfrac{H \\cdot (1,2)}{5}\\bigr)(1, 2) = \\tfrac{6}{5}(1, 2) = (1.2, 2.4)$ — the altitude foot itself.',
                'The reflection is $2 \\times (1.2, 2.4) - (2, 2) = (0.4, 2.8) = P_B$.',
                'Circumcircle check: $|P_B O|^2 = (0.4 - 3)^2 + (2.8 - 1)^2 = 6.76 + 3.24 = 10 = R^2$ — $P_B$ lies on the circumcircle.',
                'The foot is the midpoint of $H$ and $P_B$: $\\tfrac{1}{2}\\bigl((2, 2) + (0.4, 2.8)\\bigr) = (1.2, 2.4)$ — so the foot is the image of $P_B$ under the homothety centre $H$ scale $\\tfrac{1}{2}$.',
                'The same run on the other sides: reflecting $H$ in $AB$ gives $P_C = (2, -2)$ (midpoint $(2, 0)$, the foot from $C$); reflecting in $BC$ gives $P_A = (4, 4)$ (midpoint $(3, 3)$, the foot from $A$) — both verified on the circumcircle.',
                'Hence P_B = (0.4, 2.8), P_C = (2, −2), P_A = (4, 4), all on the circumcircle, with the feet as the midpoints of H with each P.',
              ],
              answer: 'P_B = (0.4, 2.8), P_C = (2, −2), P_A = (4, 4), all on the circumcircle; the feet are the midpoints of H with P_B, P_C, P_A',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove $H = 3G - 2O$ from the median homothety (the derivation of Section 3, written out in full), then witness the identity on the second triangle $A = (0, 0)$, $B = (4, 0)$, $C = (1, 3)$ by computing both sides.',
              solution: [
                'Sol. The homothety centred at $G$ with scale $-\\tfrac{1}{2}$ maps each vertex to the opposite side\u2019s midpoint: the image of $A$ is $G - \\tfrac{1}{2}(A - G) = \\tfrac{3}{2}G - \\tfrac{1}{2}A = \\tfrac{1}{2}(3G - A) = \\tfrac{1}{2}(B + C)$, because $3G = A + B + C$.',
                'A homothety maps lines to parallel lines: the altitude from $A$ (perpendicular to $BC$) maps to the line through the midpoint of $BC$ perpendicular to $BC$ — the perpendicular bisector of $BC$. All three altitudes map to all three perpendicular bisectors.',
                'So the image of the altitudes\u2019 intersection $H$ is the bisectors\u2019 intersection $O$: $G - \\tfrac{1}{2}(H - G) = O$.',
                'Rearrange: $\\tfrac{3}{2}G - \\tfrac{1}{2}H = O$, so $3G - H = 2O$, i.e. $H = 3G - 2O$ — and $H - G = 2(G - O)$ gives the collinearity and the ratio $OG : GH = 1 : 2$ at once.',
                'Witness on the second triangle: $G = (\\tfrac{5}{3}, 1)$, $O = (2, 1)$, so $3G - 2O = (5 - 4, 3 - 2) = (1, 1)$ — and the altitude computation gave $H = (1, 1)$. Both sides agree exactly.',
                'Hence H = 3G − 2O is proved and witnessed; on A(0,0), B(4,0), C(1,3): OG = (−1/3, 0), GH = (−2/3, 0) = 2 × OG.',
              ],
              answer: 'H = 3G − 2O holds; on A(0,0), B(4,0), C(1,3): OG = (−1/3, 0), GH = (−2/3, 0) = 2 × OG',
            },
            {
              q: 'The Feuerbach witness. Compute the incentre and inradius of the witness triangle (sides $a = 4\\sqrt{2}$, $b = 2\\sqrt{5}$, $c = 6$, area $12$), then verify $|NI| = R/2 - r$ to seven decimals, and state what this witnesses and why the proof is deferred.',
              solution: [
                'Sol. Semiperimeter: $s = \\tfrac{4\\sqrt{2} + 2\\sqrt{5} + 6}{2} = 8.0644951$. Inradius: $r = \\tfrac{\\text{area}}{s} = \\tfrac{12}{8.0644951} = 1.4880039$.',
                'Incentre by side-length weights: $I = \\tfrac{aA + bB + cC}{a + b + c} = \\bigl(\\tfrac{4.4721360 \\times 6 + 6 \\times 2}{16.1289902}, \\tfrac{6 \\times 4}{16.1289902}\\bigr) = (2.4076, 1.4880)$.',
                'The height of $I$ over $AB$ equals $r$ — the incircle touches $y = 0$, as it must.',
                'Measure: $|NI| = \\sqrt{(2.5 - 2.4076)^2 + (1.5 - 1.4880)^2} = 0.0931350$, and $R/2 - r = 1.5811388 - 1.4880039 = 0.0931350$ — equal to all printed decimals.',
                'Centre distance = difference of radii: that is internal tangency, witnessed. The excircles repeat it with sums: $|N I_A| = 6.5652709 = R/2 + r_A$, $|N I_B| = 4.9215621$, $|N I_C| = 7.3936980$ — Feuerbach\u2019s theorem witnessed on all four circles.',
                'Hence I = (2.4076, 1.4880), r = 1.4880039, |NI| = 0.0931350 = R/2 − r with R/2 = 1.5811388: internal tangency witnessed; the proof waits for Euler\u2019s $|OI|^2 = R^2 - 2Rr$ in the trigonometry book.',
              ],
              answer: 'I = (2.4076, 1.4880), r = 1.4880039, |NI| = 0.0931350 = R/2 − r (with R/2 = 1.5811388): internal tangency',
            },
          ],
        },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

export const chapter7: Chapter = {
  number: 7,
  slug: 'the-circle',
  title: 'The Circle: Chords, Angles and Tangents',
  summary:
    'The circle read the classical way: chords and arcs, the angle-at-the-centre theorem, angles in the same segment, the cyclic quadrilateral and its opposite angles, tangents and the alternate-segment theorem. Every result proved from congruence and the angle census \u2014 the theorems that olympiad geometry actually runs on.',
  status: 'complete',
  lessons: [lessonGeo701, lessonGeo702, lessonGeo703, lessonGeo704, lessonGeo705, lessonGeo706, lessonGeo707, lessonGeo708],
  plannedLessons: [],
}
