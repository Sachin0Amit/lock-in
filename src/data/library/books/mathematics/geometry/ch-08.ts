import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 8 "Ruler-and-Compass Constructions" (CLOSED COMPLETE by
 * RUN 137, 2026-11-30 — the maths lane, whole-chapter cadence, v9.5 protocol,
 * the four-lesson first-wave swarm + one completion retry and one banked-whole
 * seat).
 *
 * The four seats: 8.1 'The Compass-and-Straightedge Discipline' (geo801
 * 73/73 — 27 engine + 46 pins, 10,363 words); 8.2 'Bisectors, Perpendiculars
 * and Standard Triangles' (geo802 80/80 — 34 + 46, banked whole by a seat
 * that died at the gateway deadline AFTER its final staged writes); 8.3
 * 'Tangents and Similar Figures by Construction' (geo803 98/98 — 48 + 50,
 * 10,247 words, the completion retry landed the tail sections); 8.4
 * 'Inscribed, Circumscribed and the Regular Polygons' (geo804 78/78 — 32 +
 * 46, 10,683 words, the chapter-closing seat). The master pin set:
 * scripts/pin_check_geo137.py 73/73.
 *
 * PROVENANCE: ground = the reference-scan-first pass (v9.2 amendment 9,
 * banked in docs/research/GEO_CH08_MASTER_PLAN.md + SOURCE_LOG's run-137
 * block): NCERT class X Mathematics ch. 11 'Constructions' (the real book,
 * downloaded — division of a segment in ratio m:n justified by the Basic
 * Proportionality Theorem, similar triangles per scale factor, tangents from
 * an external point), the NCERT class IX ch. 11 exercise register (the 90/45
 * degree justifications), the Euclid Elements canon (Book I props 9-12, Book
 * III prop 17, the Book IV register IV.1-IV.16 incl. the incircle IV.4, the
 * circumcircle IV.5, the hexagon IV.15 with its side-equals-radius
 * corollary, the 15-gon IV.16), the Gauss/Wantzel/Lindemann impossibility
 * canon, and the sibling geometry chapters 1-7 (the congruence engine, the
 * similarity/BPT arc, the circle-theorem arc). STUDY-NEVER-REPRODUCE
 * absolute: every roster, witness, figure, exercise and quiz item below is
 * OUR OWN, engine-pinned in scripts/verify-book5-ch08.ts (which re-runs the
 * verify-first harnesses against THIS file and closes with the CLOSED
 * chapter census).
 */
/* ================================================================== */
/* lesson 8.1 — from docs/research/geo-ch08-wip/part-geo801.ts              */
/* ================================================================== */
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
  `<text x="${x}" y="${y}" font-family="${f81}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
  parts.push(geo81Txt(C[0] + 14, (C[1] + M[1]) / 2 - 6, 'height = 3√3 ≈ 5.1961524', 11.5, c81.amber, 'start'))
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
  parts.push(geo81Txt(147.7, 127.0, 'arc r, centre Q', 11, c81.mid))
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
  parts.push(geo81Txt(146.5, 301.8, 'trisect the 60°: the 20° rays', 11.5, c81.ink))
  parts.push(geo81Txt(130, 314, 'do not exist for the compass', 11.5, c81.ink))
  parts.push(geo81Txt(143.5, 348, 'cubic: 8x³ − 6x − 1 = 0', 11, c81.teal))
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
  parts.push(geo81Txt(150, 336, 'double the altar\u2019s volume:', 11.5, c81.ink))
  parts.push(geo81Txt(147.0, 380, 'side ∛2 = 1.2599210', 11.5, c81.ink))
  parts.push(geo81Txt(150, 362, 'degree 3 — no tower of √s', 11, c81.teal))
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

/* ================================================================== */
/* lesson 8.2 — from docs/research/geo-ch08-wip/part-geo802.ts              */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — deep plum family,   */
/* hue-shifted to the constructions chapter)                           */
/* ------------------------------------------------------------------ */
const c82 = {
  ink: '#701a75', // primary text — deep plum ink
  mid: '#a21caf', // mid plum — lines, arcs, axes
  teal: '#0f766e', // captions, secondary structure, bisector strokes
  amber: '#d97706', // construction arcs, motion arrows, connectors
  orange: '#ea580c', // ticks, highlights, key values
  red: '#dc2626', // centres / midpoints / right angles
  green: '#16a34a', // verdicts, bisectors, structure strokes
  panel: '#fae8ff', // plum tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#f5d0fe', // light separators (bar fills)
  faint: '#d8b4fe', // faint dots, grids
  white: '#ffffff',
  paper: '#fdf4ff',
}
const f82 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo82 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo82Txt = (
  x: number, y: number, s: string,
  size = 13, color = c82.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f82}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo82Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c82.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo82Dot = (x: number, y: number, color = c82.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo82Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo82RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c82.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo82Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo82Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  // sampled polyline on the intended circle: SVG's A command can pick the
  // other centre for a chord/radius pair, silently drawing the wrong arc
  const n = Math.max(10, Math.ceil(Math.abs(a1 - a0) / 0.05))
  let d = ''
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n
    d += `${i ? ' L ' : 'M '}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo82Circ = (cx: number, cy: number, r: number, color = c82.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** filled sector: math angles m0..m1 in degrees, anticlockwise positive */
const geo82Sector = (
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
const geo82Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 4.5, gap = 5.5): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const vx = -uy, vy = ux
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo82Line(x + ux * o - vx * half, y + uy * o - vy * half, x + ux * o + vx * half, y + uy * o + vy * half, color, 2.2)
  }
  return s
}

const geo82Svg = (w: number, h: number, label: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><title>${label}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g82num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the perpendicular bisector rhombus (AB = 8, r = 5) */
/* ------------------------------------------------------------------ */
const geo82PerpRhombus = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 34, ox = 120, oy = 240
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const A: [number, number] = [px(0), py(0)], B: [number, number] = [px(8), py(0)]
  const C: [number, number] = [px(4), py(3)], D: [number, number] = [px(4), py(-3)]
  const M: [number, number] = [px(4), py(0)]
  parts.push(geo82Txt(320, 24, 'THE PERPENDICULAR BISECTOR AS A RHOMBUS: AB = 8, ARCS r = 5', 13, c82.ink, 'middle', '700'))
  // the two construction arcs (faint), centred A and B, radius 5
  parts.push(geo82Arc(A[0], A[1], 5 * u, (-62 * Math.PI) / 180, (62 * Math.PI) / 180, c82.amber, 2, '5 4'))
  parts.push(geo82Arc(B[0], B[1], 5 * u, ((180 - 62) * Math.PI) / 180, ((180 + 62) * Math.PI) / 180, c82.amber, 2, '5 4'))
  // the rhombus ACBD (order A, C, B, D)
  parts.push(geo82Poly([A, C, B, D], c82.panel, 0.65, c82.sep, 1.6))
  // diagonals
  parts.push(geo82Line(A[0], A[1], B[0], B[1], c82.ink, 3))
  parts.push(geo82Line(C[0], C[1], D[0], D[1], c82.green, 3))
  // the 3-4-5 triangle A-M-C shaded
  parts.push(geo82Poly([A, M, C], c82.panel2, 0.75, c82.sep, 1.4))
  parts.push(geo82RA(M[0], M[1], -1, 0, 0, 1, 12, c82.red))
  // ticks: halves of AB (double orange), halves of CD (double green), side ticks
  parts.push(geo82Tick(px(2), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(6), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(4), py(1.5), 90, c82.green, 2))
  parts.push(geo82Tick(px(4), py(-1.5), 90, c82.green, 2))
  parts.push(geo82Tick(px(2), py(1.5), 36.87, c82.mid, 1))
  parts.push(geo82Tick(px(6), py(1.5), 143.13, c82.mid, 1))
  // dots
  parts.push(geo82Dot(A[0], A[1], c82.ink, 4.5))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 4.5))
  parts.push(geo82Dot(D[0], D[1], c82.ink, 4.5))
  parts.push(geo82Dot(M[0], M[1], c82.red, 4))
  // labels
  parts.push(geo82Txt(A[0] - 12, A[1] + 16, 'A (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(B[0] + 12, B[1] + 16, 'B (8, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(C[0], C[1] - 12, 'C (4, 3)', 12.5, c82.ink))
  parts.push(geo82Txt(D[0], D[1] + 18, 'D (4, −3)', 12.5, c82.ink))
  parts.push(geo82Txt(M[0] + 10, M[1] + 16, 'M (4, 0)', 12, c82.red, 'start'))
  // side annotations
  parts.push(geo82Txt(492, 120, 'all four sides: 5', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(492, 142, 'AC = CB = BD = DA', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(492, 170, 'AB = 8, CD = 6', 11.5, c82.ink, 'start'))
  parts.push(geo82Txt(492, 192, 'diagonals bisect:', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(492, 210, 'AM = MB = 4', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(492, 228, 'CM = MD = 3', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(455, 208, '3–4–5', 11.5, c82.orange, 'middle'))
  parts.push(geo82Txt(320, 414, 'the equal-radii trick: two arcs of ONE radius build the bisecting diagonal', 12, c82.teal))
  return geo82Svg(640, 432, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the angle-bisector rhombus (60° at O, r = 3)       */
/* ------------------------------------------------------------------ */
const geo82AngRhombus = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 46, ox = 130, oy = 400
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const O: [number, number] = [px(0), py(0)]
  const P: [number, number] = [px(3), py(0)]
  const Q: [number, number] = [px(1.5), py(2.5980762)]
  const W: [number, number] = [px(4.5), py(2.5980762)]
  parts.push(geo82Txt(320, 24, 'THE ANGLE BISECTOR AS A RHOMBUS: 60° AT O, MARKS AT r = 3', 13, c82.ink, 'middle', '700'))
  // shaded 60 sector at O
  parts.push(geo82Sector(px(0), py(0), 2.2 * u, 0, 60, c82.panel, 0.6))
  // marking arc (centred O through P and Q) and the two W arcs (faint)
  parts.push(geo82Arc(px(0), py(0), 3 * u, 0, (-60 * Math.PI) / 180, c82.amber, 2, '5 4'))
  parts.push(geo82Arc(P[0], P[1], 3 * u, (-80 * Math.PI) / 180, (-10 * Math.PI) / 180, c82.faint, 2, '4 4'))
  parts.push(geo82Arc(Q[0], Q[1], 3 * u, (-35 * Math.PI) / 180, (35 * Math.PI) / 180, c82.faint, 2, '4 4'))
  // the rhombus OPWQ
  parts.push(geo82Poly([O, P, W, Q], c82.panel, 0.5, c82.sep, 1.6))
  // rays beyond the marks, PQ, OW
  parts.push(geo82Line(O[0], O[1], px(5.4), py(0), c82.ink, 2.6))
  parts.push(geo82Line(O[0], O[1], px(5.4 * 0.5), py(5.4 * 0.8660254), c82.ink, 2.6))
  parts.push(geo82Line(P[0], P[1], Q[0], Q[1], c82.teal, 2.6))
  parts.push(geo82Line(O[0], O[1], px(5.6 * 0.8660254), py(5.6 * 0.5), c82.green, 2.8, '7 5'))
  // right angle where OW crosses PQ: crossing = midpoint of PQ = (2.25, 1.2990381)
  parts.push(geo82RA(px(2.25), py(1.2990381), 0.8660254, -0.5, -0.5, -0.8660254, 10, c82.red))
  // angle marks at O: 30 + 30
  parts.push(geo82Arc(px(0), py(0), 58, (0 * Math.PI) / 180, (30 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(px(0), py(0), 44, (0 * Math.PI) / 180, (30 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(px(0), py(0), 58, (30 * Math.PI) / 180, (60 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(px(0), py(0), 44, (30 * Math.PI) / 180, (60 * Math.PI) / 180, c82.red, 2))
  // side ticks
  parts.push(geo82Tick(px(1.5), py(0), 0, c82.mid, 1))
  parts.push(geo82Tick(px(0.75), py(1.2990381), 60, c82.mid, 1))
  parts.push(geo82Tick(px(3.75), py(0), 0, c82.mid, 1))
  parts.push(geo82Tick(px(3), py(1.2990381), 120, c82.mid, 1))
  // dots
  parts.push(geo82Dot(O[0], O[1], c82.red, 4.5))
  parts.push(geo82Dot(P[0], P[1], c82.ink, 4.5))
  parts.push(geo82Dot(Q[0], Q[1], c82.ink, 4.5))
  parts.push(geo82Dot(W[0], W[1], c82.green, 4.5))
  // labels
  parts.push(geo82Txt(O[0] - 14, O[1] + 4, 'O', 12.5, c82.red, 'end'))
  parts.push(geo82Txt(P[0] + 4, P[1] + 10, 'P (3, 0)', 12.5, c82.ink))
  parts.push(geo82Txt(Q[0] - 6, Q[1] - 10, 'Q (1.5, 2.598)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(W[0] + 10, W[1] - 8, 'W (4.5, 2.598)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(px(3.6), 426, 'OP = OQ = PW = WQ = 3', 11.5, c82.mid))
  parts.push(geo82Txt(px(2.62), py(1.62), 'PQ = 3', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(px(1.32), py(0.5), '30°', 11.5, c82.red))
  parts.push(geo82Txt(px(1.5), py(0.95), '30°', 11.5, c82.red))
  parts.push(geo82Txt(320, 444, 'W completes the rhombus: diagonal OW bisects and crosses PQ at right angles', 12, c82.teal))
  return geo82Svg(640, 456, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the locus: equidistant from A and B                */
/* ------------------------------------------------------------------ */
const geo82LocusEnds = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 30, ox = 110, oy = 230
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const A: [number, number] = [px(0), py(0)], B: [number, number] = [px(8), py(0)]
  const M: [number, number] = [px(4), py(0)]
  const X1: [number, number] = [px(4), py(2.5)], X2: [number, number] = [px(4), py(0)], X3: [number, number] = [px(4), py(-2.2)]
  const Xoff: [number, number] = [px(6.5), py(1.8)]
  parts.push(geo82Txt(320, 24, 'THE LOCUS READING: THE BISECTOR IS THE WHOLE EQUIDISTANT LINE', 13, c82.ink, 'middle', '700'))
  // the line through M (the bisector)
  parts.push(geo82Line(M[0], M[1] - 150, M[0], M[1] + 150, c82.green, 2.6, '7 5'))
  // equal dashed pairs from the three on-line samples
  for (const X of [X1, X2, X3]) {
    parts.push(geo82Line(A[0], A[1], X[0], X[1], c82.mid, 1.8, '4 4'))
    parts.push(geo82Line(B[0], B[1], X[0], X[1], c82.mid, 1.8, '4 4'))
  }
  // unequal pair from the off-line point
  parts.push(geo82Line(A[0], A[1], Xoff[0], Xoff[1], c82.orange, 1.8, '4 4'))
  parts.push(geo82Line(B[0], B[1], Xoff[0], Xoff[1], c82.orange, 1.8, '4 4'))
  // base segment
  parts.push(geo82Line(A[0], A[1], B[0], B[1], c82.ink, 3))
  parts.push(geo82Tick(px(2), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(6), py(0), 0, c82.orange, 2))
  parts.push(geo82RA(M[0], M[1], -1, 0, 0, 1, 11, c82.red))
  // dots
  parts.push(geo82Dot(A[0], A[1], c82.ink, 4.5))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(M[0], M[1], c82.red, 4))
  for (const X of [X1, X2, X3]) parts.push(geo82Dot(X[0], X[1], c82.green, 4))
  parts.push(geo82Dot(Xoff[0], Xoff[1], c82.orange, 4))
  // labels
  parts.push(geo82Txt(A[0] - 10, A[1] + 16, 'A (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(B[0] + 10, B[1] + 16, 'B (8, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(M[0] + 8, M[1] + 16, 'M', 12, c82.red, 'start'))
  parts.push(geo82Txt(X1[0] - 10, X1[1] - 6, 'X₁', 12, c82.green, 'end'))
  parts.push(geo82Txt(X3[0] - 10, X3[1] + 14, 'X₃', 12, c82.green, 'end'))
  parts.push(geo82Txt(Xoff[0] + 10, Xoff[1] - 4, 'X off the line', 12, c82.orange, 'start'))
  // legend
  parts.push(geo82Txt(400, 96, 'each X on the line:', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(400, 116, 'XA = XB (equal dashes)', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(400, 140, 'X off the line:', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(400, 160, 'XA = 6.7446, XB = 2.3431', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(400, 190, 'the line x = 4 carries', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(400, 210, 'ALL of them, forever:', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(400, 230, 'd² = 16 + y² both ways', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(320, 400, 'forward: on the line ⇒ equal; converse: equal ⇒ on the line', 12, c82.teal))
  return geo82Svg(640, 418, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — I.11: erecting a perpendicular, the 60+60 walk     */
/* ------------------------------------------------------------------ */
const geo82Erect = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 80, cx = 320, cy = 385
  const E: [number, number] = [cx - u, cy], F: [number, number] = [cx + u, cy]
  const G: [number, number] = [cx - u / 2, cy - (u * Math.sqrt(3)) / 2]
  const H: [number, number] = [cx + u / 2, cy - (u * Math.sqrt(3)) / 2]
  const K: [number, number] = [cx, cy - u * 1.9568966]
  parts.push(geo82Txt(320, 24, 'I.11 — ERECTING A PERPENDICULAR: THE 60° + 60° WALK', 13, c82.ink, 'middle', '700'))
  // the line and the marking arc centred C
  parts.push(geo82Line(cx - 140, cy, cx + 140, cy, c82.ink, 2.8))
  parts.push(geo82Arc(cx, cy, u, (20 * Math.PI) / 180, (-200 * Math.PI) / 180, c82.amber, 2.2, '6 4'))
  // equal-radius arcs from E and F (through G, C and H, C)
  parts.push(geo82Arc(E[0], E[1], u, (-115 * Math.PI) / 180, (0 * Math.PI) / 180, c82.mid, 1.8, '4 4'))
  parts.push(geo82Arc(F[0], F[1], u, (180 * Math.PI) / 180, (295 * Math.PI) / 180, c82.mid, 1.8, '4 4'))
  // equal-radius arcs from G and H meeting at K
  parts.push(geo82Arc(G[0], G[1], 1.2 * u, (-100 * Math.PI) / 180, (-25 * Math.PI) / 180, c82.faint, 1.8, '4 4'))
  parts.push(geo82Arc(H[0], H[1], 1.2 * u, (-155 * Math.PI) / 180, (-80 * Math.PI) / 180, c82.faint, 1.8, '4 4'))
  // walk segments CG, CH and the dashed GK, HK
  parts.push(geo82Line(cx, cy, G[0], G[1], c82.amber, 2.2))
  parts.push(geo82Line(cx, cy, H[0], H[1], c82.amber, 2.2))
  parts.push(geo82Line(G[0], G[1], K[0], K[1], c82.mid, 1.8, '4 4'))
  parts.push(geo82Line(H[0], H[1], K[0], K[1], c82.mid, 1.8, '4 4'))
  // the perpendicular CK
  parts.push(geo82Line(cx, cy, K[0], K[1], c82.green, 3))
  // angle marks at C: 60 between E and G, 30 between G and K, 30 between K and H, 60 between H and F
  parts.push(geo82Arc(cx, cy, 30, (180 * Math.PI) / 180, (120 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(cx, cy, 20, (120 * Math.PI) / 180, (90 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(cx, cy, 20, (90 * Math.PI) / 180, (60 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(cx, cy, 30, (60 * Math.PI) / 180, (0 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82RA(cx, cy, 0, -1, 1, 0, 13, c82.red))
  // dots
  parts.push(geo82Dot(cx, cy, c82.red, 4.5))
  parts.push(geo82Dot(E[0], E[1], c82.ink, 4.5))
  parts.push(geo82Dot(F[0], F[1], c82.ink, 4.5))
  parts.push(geo82Dot(G[0], G[1], c82.ink, 4))
  parts.push(geo82Dot(H[0], H[1], c82.ink, 4))
  parts.push(geo82Dot(K[0], K[1], c82.green, 4.5))
  // labels
  parts.push(geo82Txt(cx - 10, cy + 18, 'C (0, 0)', 12.5, c82.red, 'end'))
  parts.push(geo82Txt(E[0] - 6, E[1] + 18, 'E (−1, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(F[0] + 6, F[1] + 18, 'F (1, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(G[0] - 10, G[1] - 6, 'G', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(H[0] + 10, H[1] - 6, 'H', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(K[0], K[1] - 12, 'K (0, 1.957)', 12.5, c82.green))
  // annotation column (start-anchored, x = 470)
  parts.push(geo82Txt(470, 130, '60° + 60° marks', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(470, 152, 'two equilateral pairs', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(470, 180, 'SSS halves 60°:', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(470, 202, '30° + 30° at C', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(470, 230, '60° + 30° = 90°', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(470, 258, 'CK ⊥ line at C', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(320, 452, 'C is the free midpoint of EF; CK is the perpendicular — protractor never used', 12, c82.teal))
  return geo82Svg(640, 470, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — I.12: dropping a perpendicular, equal arcs r = 5   */
/* ------------------------------------------------------------------ */
const geo82Drop = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 34, ox = 100, oy = 370
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const X1: [number, number] = [px(0), py(0)], X2: [number, number] = [px(6), py(0)]
  const M: [number, number] = [px(3), py(0)], P: [number, number] = [px(3), py(4)]
  parts.push(geo82Txt(320, 24, 'I.12 — DROPPING A PERPENDICULAR: THE EQUAL-ARCS METHOD', 13, c82.ink, 'middle', '700'))
  // the two radius-5 arcs through P
  parts.push(geo82Arc(X1[0], X1[1], 5 * u, (-55 * Math.PI) / 180, (0 * Math.PI) / 180, c82.amber, 2.2, '6 4'))
  parts.push(geo82Arc(X2[0], X2[1], 5 * u, (180 * Math.PI) / 180, (235 * Math.PI) / 180, c82.amber, 2.2, '6 4'))
  // the line and the segments
  parts.push(geo82Line(px(-1.8), py(0), px(7.8), py(0), c82.ink, 2.8))
  parts.push(geo82Line(X1[0], X1[1], P[0], P[1], c82.mid, 2.2, '5 4'))
  parts.push(geo82Line(X2[0], X2[1], P[0], P[1], c82.mid, 2.2, '5 4'))
  parts.push(geo82Line(M[0], M[1], P[0], P[1], c82.green, 3))
  parts.push(geo82RA(M[0], M[1], -1, 0, 0, -1, 12, c82.red))
  // ticks: single on the two equal arcs' chords, double on the bisected halves
  parts.push(geo82Tick(px(1.5), py(2), 53.13, c82.mid, 1))
  parts.push(geo82Tick(px(4.5), py(2), 126.87, c82.mid, 1))
  parts.push(geo82Tick(px(1.5), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(4.5), py(0), 0, c82.orange, 2))
  // dots
  parts.push(geo82Dot(X1[0], X1[1], c82.ink, 4.5))
  parts.push(geo82Dot(X2[0], X2[1], c82.ink, 4.5))
  parts.push(geo82Dot(M[0], M[1], c82.red, 4))
  parts.push(geo82Dot(P[0], P[1], c82.ink, 4.5))
  // labels
  parts.push(geo82Txt(X1[0] - 6, X1[1] + 18, 'X₁ (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(X2[0] + 6, X2[1] + 18, 'X₂ (6, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(M[0] + 8, M[1] + 18, 'M (3, 0)', 12.5, c82.red, 'start'))
  parts.push(geo82Txt(P[0], P[1] - 12, 'P (3, 4)', 12.5, c82.ink))
  parts.push(geo82Txt(M[0] - 10, M[1] - 40, 'PM = 4', 11.5, c82.green, 'end'))
  parts.push(geo82Txt(px(1.5), py(0) + 32, 'XM = 3', 11.5, c82.orange))
  // annotation column (start-anchored, x = 400)
  parts.push(geo82Txt(400, 150, 'PX₁ = PX₂ = 5:', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(400, 172, 'equal arcs through P', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(400, 200, 'M is the free midpoint', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(400, 222, 'of X₁X₂ — the foot', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(400, 250, 'PM ⊥ line at M', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(400, 272, 'the 3–4–5 again', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(320, 428, 'the rhombus X₁ P X₂ P′ hides behind the arcs: its diagonal PM is the drop', 12, c82.teal))
  return geo82Svg(640, 456, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the bisector locus: equidistant from the SIDES     */
/* ------------------------------------------------------------------ */
const geo82LocusSides = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 60, ox = 100, oy = 340
  const px = (t: number, a: number): [number, number] => [ox + t * u * Math.cos((a * Math.PI) / 180), oy - t * u * Math.sin((a * Math.PI) / 180)]
  const O: [number, number] = [ox, oy]
  const X1: [number, number] = px(2.2, 30), X2: [number, number] = px(4.2, 30)
  const F1a: [number, number] = px(2.2 * Math.cos((30 * Math.PI) / 180), 0)
  const F1b: [number, number] = px(2.2 * Math.cos((30 * Math.PI) / 180), 60)
  const F2a: [number, number] = px(4.2 * Math.cos((30 * Math.PI) / 180), 0)
  const F2b: [number, number] = px(4.2 * Math.cos((30 * Math.PI) / 180), 60)
  parts.push(geo82Txt(320, 24, 'THE BISECTOR LOCUS: POINTS ON OW ARE EQUIDISTANT FROM THE SIDES', 13, c82.ink, 'middle', '700'))
  // the two sides and the bisector
  parts.push(geo82Line(px(0, 0)[0], px(0, 0)[1], px(5.2, 0)[0], px(5.2, 0)[1], c82.ink, 2.8))
  parts.push(geo82Line(px(0, 60)[0], px(0, 60)[1], px(5.2, 60)[0], px(5.2, 60)[1], c82.ink, 2.8))
  parts.push(geo82Line(px(0, 30)[0], px(0, 30)[1], px(5.6, 30)[0], px(5.6, 30)[1], c82.green, 2.8, '7 5'))
  // shaded sector
  parts.push(geo82Sector(ox, oy, 1.6 * u, 0, 60, c82.panel, 0.55))
  // drops from X1 and X2 to both sides (dashed), with right-angle marks
  for (const [X, Fa, Fb] of [[X1, F1a, F1b], [X2, F2a, F2b]] as Array<[[number, number], [number, number], [number, number]]>) {
    parts.push(geo82Line(X[0], X[1], Fa[0], Fa[1], c82.mid, 1.8, '4 4'))
    parts.push(geo82Line(X[0], X[1], Fb[0], Fb[1], c82.mid, 1.8, '4 4'))
    parts.push(geo82RA(Fa[0], Fa[1], 0, -1, 1, 0, 10, c82.red))
    parts.push(geo82RA(Fb[0], Fb[1], 0.5, 0.8660254, -0.8660254, 0.5, 10, c82.red))
    parts.push(geo82Tick((X[0] + Fa[0]) / 2, (X[1] + Fa[1]) / 2, 90, c82.green, 1))
    parts.push(geo82Tick((X[0] + Fb[0]) / 2, (X[1] + Fb[1]) / 2, -30, c82.green, 1))
  }
  // angle marks at O: 30 + 30
  parts.push(geo82Arc(ox, oy, 52, (0 * Math.PI) / 180, (30 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(ox, oy, 52, (30 * Math.PI) / 180, (60 * Math.PI) / 180, c82.red, 2))
  // dots
  parts.push(geo82Dot(O[0], O[1], c82.red, 4.5))
  parts.push(geo82Dot(X1[0], X1[1], c82.green, 4.5))
  parts.push(geo82Dot(X2[0], X2[1], c82.green, 4.5))
  parts.push(geo82Dot(F1a[0], F1a[1], c82.mid, 3.5))
  parts.push(geo82Dot(F1b[0], F1b[1], c82.mid, 3.5))
  parts.push(geo82Dot(F2a[0], F2a[1], c82.mid, 3.5))
  parts.push(geo82Dot(F2b[0], F2b[1], c82.mid, 3.5))
  // labels
  parts.push(geo82Txt(O[0] - 12, O[1] + 4, 'O', 12.5, c82.red, 'end'))
  parts.push(geo82Txt(X1[0] + 10, X1[1] + 4, 'X₁', 12, c82.green, 'start'))
  parts.push(geo82Txt(X2[0] + 10, X2[1] + 4, 'X₂', 12, c82.green, 'start'))
  parts.push(geo82Txt(455, 330, 'side 1', 12, c82.ink, 'start'))
  parts.push(geo82Txt(285, 62, 'side 2', 12, c82.ink, 'start'))
  parts.push(geo82Txt(398, 170, 'the bisector', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(ox + 40, oy + 26, 'd₁ = d₂ (both drops)', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(320, 404, 'XD = XE for every X of the bisector — AAS forward, HL back', 12, c82.teal))
  return geo82Svg(640, 422, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — SSS: two arcs, the apex and its mirror twin        */
/* ------------------------------------------------------------------ */
const geo82SSSArcs = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 44, ox = 80, oy = 240
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const B: [number, number] = [px(0), py(0)], C: [number, number] = [px(6), py(0)]
  const A1: [number, number] = [px(3.75), py(3.3071890)], A2: [number, number] = [px(3.75), py(-3.3071890)]
  parts.push(geo82Txt(320, 24, 'SSS FROM THREE SIDES: TWO ARCS, ONE APEX (AND ITS MIRROR)', 13, c82.ink, 'middle', '700'))
  // the two arcs (upper, solid; lower, dashed faint)
  parts.push(geo82Arc(B[0], B[1], 5 * u, (-20 * Math.PI) / 180, (-65 * Math.PI) / 180, c82.amber, 2.4))
  parts.push(geo82Arc(C[0], C[1], 4 * u, (-100 * Math.PI) / 180, (-145 * Math.PI) / 180, c82.mid, 2.4))
  parts.push(geo82Arc(B[0], B[1], 5 * u, (20 * Math.PI) / 180, (65 * Math.PI) / 180, c82.faint, 1.8, '4 4'))
  parts.push(geo82Arc(C[0], C[1], 4 * u, (100 * Math.PI) / 180, (145 * Math.PI) / 180, c82.faint, 1.8, '4 4'))
  // the triangle and its mirror hint
  parts.push(geo82Poly([B, A1, C], c82.panel, 0.65, c82.sep, 1.6))
  parts.push(geo82Poly([B, A2, C], c82.panel2, 0.45, c82.sep, 1.6, '5 4'))
  // base and height
  parts.push(geo82Line(B[0], B[1], C[0], C[1], c82.ink, 3))
  parts.push(geo82Line(A1[0], A1[1], px(3.75), py(0), c82.red, 2.2, '5 4'))
  parts.push(geo82Tick(px(1.5), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(4.5), py(0), 0, c82.orange, 2))
  // dots
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 4.5))
  parts.push(geo82Dot(A1[0], A1[1], c82.green, 4.5))
  parts.push(geo82Dot(A2[0], A2[1], c82.mid, 4))
  parts.push(geo82Dot(px(3.75), py(0), c82.red, 3.5))
  // labels
  parts.push(geo82Txt(B[0] - 8, B[1] + 18, 'B (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(C[0] + 8, C[1] + 18, 'C (6, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(A1[0] + 10, A1[1] - 6, 'A (3.75, 3.3072)', 12.5, c82.green, 'start'))
  parts.push(geo82Txt(A2[0] + 10, A2[1] + 14, 'A′ (3.75, −3.3072)', 12.5, c82.mid, 'start'))
  parts.push(geo82Txt(px(3.75) - 8, py(0) + 16, 'h down from x = 3.75', 11.5, c82.red, 'end'))
  parts.push(geo82Txt(px(1.2), py(2.9), 'r_B = 5', 11.5, c82.amber))
  parts.push(geo82Txt(px(5.4), py(2.6), 'r_C = 4', 11.5, c82.mid))
  // annotation column (start-anchored, x = 470)
  parts.push(geo82Txt(470, 130, 'gate: |5 − 4| &lt; 6 &lt; 9', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(470, 158, 'x = 3.75 from the', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(470, 180, 'coordinate machine', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(470, 208, 'h = √10.9375 =', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(470, 230, '3.3071890', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(470, 258, 'mirror twin below:', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(470, 280, 'same triangle, flipped', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(320, 452, 'the arcs meet at A and at its mirror A′ — one triangle up to reflection', 12, c82.teal))
  return geo82Svg(640, 470, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the register plate: SAS, ASA, RHS                  */
/* ------------------------------------------------------------------ */
const geo82RegisterPlate = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 24, oy = 240
  // --- panel 1: SAS ---
  const B1: [number, number] = [40, oy], C1: [number, number] = [40 + 6 * u, oy]
  const A1: [number, number] = [40 + 3.2139380 * u, oy - 3.8302222 * u]
  parts.push(geo82Txt(112, 56, 'SAS', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Txt(112, 76, 'sides 5, 6 · angle 50°', 11.5, c82.teal))
  parts.push(geo82Poly([B1, A1, C1], c82.panel, 0.6, c82.sep, 1.6))
  parts.push(geo82Line(B1[0], B1[1], C1[0], C1[1], c82.ink, 2.6))
  parts.push(geo82Line(B1[0], B1[1], A1[0], A1[1], c82.mid, 2.4))
  parts.push(geo82Line(A1[0], A1[1], C1[0], C1[1], c82.mid, 2.4))
  parts.push(geo82Arc(B1[0], B1[1], 26, (0 * Math.PI) / 180, (-50 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(B1[0], B1[1], 18, (0 * Math.PI) / 180, (-50 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Dot(B1[0], B1[1], c82.ink, 4))
  parts.push(geo82Dot(C1[0], C1[1], c82.ink, 4))
  parts.push(geo82Dot(A1[0], A1[1], c82.green, 4))
  parts.push(geo82Txt(86, 214, '50°', 11.5, c82.red))
  parts.push(geo82Txt(66, 186, '5', 11.5, c82.mid))
  parts.push(geo82Txt(112, 258, '6', 11.5, c82.ink))
  parts.push(geo82Txt(112, 286, 'apex (3.2139, 3.8302)', 11.5, c82.teal))
  // --- panel 2: ASA ---
  const B2: [number, number] = [260, oy], C2: [number, number] = [260 + 6 * u, oy]
  const A2: [number, number] = [260 + 3.5543776 * u, oy - 4.2359423 * u]
  parts.push(geo82Txt(332, 56, 'ASA', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Txt(332, 76, 'angles 50°, 60°', 11.5, c82.teal))
  parts.push(geo82Poly([B2, A2, C2], c82.panel, 0.6, c82.sep, 1.6))
  parts.push(geo82Line(B2[0], B2[1], C2[0], C2[1], c82.ink, 2.6))
  parts.push(geo82Line(B2[0], B2[1], 260 + 6.6 * u * Math.cos((50 * Math.PI) / 180), oy - 6.6 * u * Math.sin((50 * Math.PI) / 180), c82.mid, 2, '5 4'))
  parts.push(geo82Line(C2[0], C2[1], 260 + 6 * u - 6.6 * u * Math.cos((60 * Math.PI) / 180), oy - 6.6 * u * Math.sin((60 * Math.PI) / 180), c82.mid, 2, '5 4'))
  parts.push(geo82Line(B2[0], B2[1], A2[0], A2[1], c82.ink, 2.4))
  parts.push(geo82Line(A2[0], A2[1], C2[0], C2[1], c82.ink, 2.4))
  parts.push(geo82Arc(B2[0], B2[1], 22, (0 * Math.PI) / 180, (-50 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(C2[0], C2[1], 22, (180 * Math.PI) / 180, (240 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Dot(B2[0], B2[1], c82.ink, 4))
  parts.push(geo82Dot(C2[0], C2[1], c82.ink, 4))
  parts.push(geo82Dot(A2[0], A2[1], c82.green, 4))
  parts.push(geo82Txt(300, 220, '50°', 11.5, c82.red))
  parts.push(geo82Txt(376, 220, '60°', 11.5, c82.red))
  parts.push(geo82Txt(332, 258, 'AB = 5.5296299', 11.5, c82.ink))
  parts.push(geo82Txt(332, 286, 'apex (3.5544, 4.2359)', 11.5, c82.teal))
  // --- panel 3: RHS ---
  const B3: [number, number] = [480, oy], C3: [number, number] = [480 + 3 * u, oy]
  const A3: [number, number] = [480, oy - 4 * u]
  parts.push(geo82Txt(536, 56, 'RHS', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Txt(536, 76, 'hyp 5, side 3', 11.5, c82.teal))
  parts.push(geo82Poly([B3, A3, C3], c82.panel2, 0.6, c82.sep, 1.6))
  parts.push(geo82Line(B3[0], B3[1], C3[0], C3[1], c82.ink, 2.6))
  parts.push(geo82Line(B3[0], B3[1], A3[0], A3[1], c82.ink, 2.4))
  parts.push(geo82Line(A3[0], A3[1], C3[0], C3[1], c82.amber, 2.6))
  parts.push(geo82Arc(C3[0], C3[1], 5 * u, (-90 * Math.PI) / 180, (-127 * Math.PI) / 180, c82.amber, 2, '4 4'))
  parts.push(geo82RA(B3[0], B3[1], 0, -1, 1, 0, 12, c82.red))
  parts.push(geo82Dot(B3[0], B3[1], c82.ink, 4))
  parts.push(geo82Dot(C3[0], C3[1], c82.ink, 4))
  parts.push(geo82Dot(A3[0], A3[1], c82.green, 4))
  parts.push(geo82Txt(498, 186, '4', 11.5, c82.ink))
  parts.push(geo82Txt(518, 258, '3', 11.5, c82.ink))
  parts.push(geo82Txt(560, 196, '5', 11.5, c82.amber))
  parts.push(geo82Txt(536, 286, 'leg √(25 − 9) = 4', 11.5, c82.teal))
  parts.push(geo82Txt(320, 24, 'THE THREE NAMED REGISTERS: SAS, ASA, RHS ON ONE PLATE', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Txt(320, 302, 'first move, then the naming arc — then re-measure every given', 12, c82.teal))
  return geo82Svg(640, 318, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the double-triangle trick (perimeter 12)           */
/* ------------------------------------------------------------------ */
const geo82DoubleTriangle = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 34, ox = 116, oy = 380
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const P: [number, number] = [px(0), py(0)], Q: [number, number] = [px(12), py(0)]
  const R: [number, number] = [px(7.1087552), py(4.1042417)]
  const B: [number, number] = [px(4.7391701), py(0)], C: [number, number] = [px(7.8324437), py(0)]
  parts.push(geo82Txt(320, 24, 'THE DOUBLE-TRIANGLE TRICK: PERIMETER 12, TARGET ANGLES 60/40/80', 13, c82.ink, 'middle', '700'))
  // the two rays from P and Q (30° and 40° half-angles)
  parts.push(geo82Line(P[0], P[1], px(9.9), py(9.9 * Math.tan((30 * Math.PI) / 180)), c82.mid, 2.2, '6 5'))
  parts.push(geo82Line(Q[0], Q[1], px(12 - 6.6 * Math.cos((40 * Math.PI) / 180)), py(6.6 * Math.sin((40 * Math.PI) / 180)), c82.mid, 2.2, '6 5'))
  // base
  parts.push(geo82Line(P[0], P[1], Q[0], Q[1], c82.ink, 3))
  // the double triangle PRQ (light) and the target RBC (filled)
  parts.push(geo82Poly([P, R, Q], c82.panel, 0.4, c82.sep, 1.6))
  parts.push(geo82Poly([R, B, C], c82.panel2, 0.8, c82.sep, 1.8))
  // the two perpendicular bisectors cutting back to B and C
  parts.push(geo82Line(214.4, 271.3, 284.4, 392.7, c82.green, 2.2, '5 4'))
  parts.push(geo82Line(408.8, 272, 455.2, 387, c82.green, 2.2, '5 4'))
  // angle marks
  parts.push(geo82Arc(P[0], P[1], 30, (0 * Math.PI) / 180, (-30 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(Q[0], Q[1], 30, (180 * Math.PI) / 180, (220 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(R[0], R[1], 26, (150 * Math.PI) / 180, (120 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(R[0], R[1], 26, (120 * Math.PI) / 180, (80 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(R[0], R[1], 26, (80 * Math.PI) / 180, (40 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(B[0], B[1], 26, (0 * Math.PI) / 180, (-60 * Math.PI) / 180, c82.orange, 2))
  parts.push(geo82Arc(C[0], C[1], 26, (180 * Math.PI) / 180, (260 * Math.PI) / 180, c82.orange, 2))
  // dots
  parts.push(geo82Dot(P[0], P[1], c82.ink, 4.5))
  parts.push(geo82Dot(Q[0], Q[1], c82.ink, 4.5))
  parts.push(geo82Dot(R[0], R[1], c82.ink, 4.5))
  parts.push(geo82Dot(B[0], B[1], c82.red, 4))
  parts.push(geo82Dot(C[0], C[1], c82.red, 4))
  // labels
  parts.push(geo82Txt(P[0] - 6, P[1] + 12, 'P', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(Q[0] + 6, Q[1] + 12, 'Q', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(R[0] + 6, R[1] - 10, 'R', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(B[0] - 4, B[1] + 12, 'B', 12.5, c82.red, 'end'))
  parts.push(geo82Txt(C[0] + 4, C[1] + 12, 'C', 12.5, c82.red, 'start'))
  parts.push(geo82Txt(96, 330, '30°', 11.5, c82.red, 'end'))
  parts.push(geo82Txt(520, 330, '40°', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(300, 296, '110°', 11.5, c82.red, 'end'))
  parts.push(geo82Txt(287.5, 362.2, '60°', 11.5, c82.orange, 'end'))
  parts.push(geo82Txt(400, 362, '80°', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(320, 408, 'PQ = 12 (the whole perimeter)', 11.5, c82.ink))
  // annotation column
  parts.push(geo82Txt(470, 130, 'PR = 8.2084834', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(470, 152, 'QR = 6.3850666', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(470, 180, 'PB = RB gives B', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(470, 202, 'CQ = RC gives C', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(470, 230, '60 + 80 = 140 at', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(470, 252, 'the base; apex 40', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(320, 452, 'bisect PR and QR onto the base: PB = RB, CQ = RC finish the target', 12, c82.teal))
  return geo82Svg(640, 470, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION mini-plates for the Illustrations                          */
/* ------------------------------------------------------------------ */
const geo82MiniSSS = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 32, ox = 60, oy = 190
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const B: [number, number] = [px(0), py(0)], C: [number, number] = [px(6), py(0)]
  const A: [number, number] = [px(3.75), py(3.3071890)]
  parts.push(geo82Arc(B[0], B[1], 5 * u, (-20 * Math.PI) / 180, (-65 * Math.PI) / 180, c82.amber, 2))
  parts.push(geo82Arc(C[0], C[1], 4 * u, (-100 * Math.PI) / 180, (-145 * Math.PI) / 180, c82.mid, 2))
  parts.push(geo82Poly([B, A, C], c82.panel, 0.6, c82.sep, 1.4))
  parts.push(geo82Line(B[0], B[1], C[0], C[1], c82.ink, 2.4))
  parts.push(geo82Line(A[0], A[1], px(3.75), py(0), c82.red, 1.8, '4 4'))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 3.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 3.5))
  parts.push(geo82Dot(A[0], A[1], c82.green, 3.5))
  parts.push(geo82Txt(B[0] - 6, B[1] + 14, 'B', 12, c82.ink, 'end'))
  parts.push(geo82Txt(C[0] + 6, C[1] + 14, 'C', 12, c82.ink, 'start'))
  parts.push(geo82Txt(A[0], A[1] - 10, 'A (3.75, 3.3072)', 11.5, c82.green))
  parts.push(geo82Txt(px(1.2), py(2.6), 'r = 5', 11.5, c82.amber))
  parts.push(geo82Txt(px(5.2), py(2.4), 'r = 4', 11.5, c82.mid))
  parts.push(geo82Txt(px(3.75), py(0) + 26, 'h = 3.3071890', 11.5, c82.red))
  return geo82Svg(300, 240, aria, desc ?? aria, parts)
}

const geo82MiniASA = (aria: string, desc: string): string => {
  const parts: string[] = []
  const u = 30, ox = 60, oy = 200
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const B: [number, number] = [px(0), py(0)], C: [number, number] = [px(6), py(0)]
  const A: [number, number] = [px(3.5543776), py(4.2359423)]
  parts.push(geo82Line(B[0], B[1], px(6.6), py(0), c82.ink, 2.4))
  parts.push(geo82Line(B[0], B[1], px(6.6 * Math.cos((50 * Math.PI) / 180)), py(6.6 * Math.sin((50 * Math.PI) / 180)), c82.mid, 2, '5 4'))
  parts.push(geo82Line(C[0], C[1], px(6 - 6.6 * Math.cos((60 * Math.PI) / 180)), py(6.6 * Math.sin((60 * Math.PI) / 180)), c82.mid, 2, '5 4'))
  parts.push(geo82Poly([B, A, C], c82.panel, 0.6, c82.sep, 1.4))
  parts.push(geo82Line(B[0], B[1], A[0], A[1], c82.ink, 2.2))
  parts.push(geo82Line(A[0], A[1], C[0], C[1], c82.ink, 2.2))
  parts.push(geo82Arc(B[0], B[1], 22, (0 * Math.PI) / 180, (-50 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(C[0], C[1], 22, (180 * Math.PI) / 180, (240 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 3.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 3.5))
  parts.push(geo82Dot(A[0], A[1], c82.green, 3.5))
  parts.push(geo82Txt(B[0] - 6, B[1] + 14, 'B', 12, c82.ink, 'end'))
  parts.push(geo82Txt(C[0] + 6, C[1] + 14, 'C', 12, c82.ink, 'start'))
  parts.push(geo82Txt(A[0], A[1] - 10, 'A (3.5544, 4.2359)', 11.5, c82.green))
  parts.push(geo82Txt(92.7, 194.7, '50°', 11.5, c82.red))
  parts.push(geo82Txt(204, 196, '60°', 11.5, c82.red))
  parts.push(geo82Txt(150, 232, 'AB = 6·sin60°/sin70° = 5.5296299', 11.5, c82.teal))
  return geo82Svg(300, 240, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the rhombus computation over AB = 8            */
/* ------------------------------------------------------------------ */
const geo82SolRhombus = (aria: string, desc?: string): string => {
  const parts: string[] = []
  const u = 30, ox = 140, oy = 230
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const A: [number, number] = [px(0), py(0)], B: [number, number] = [px(8), py(0)]
  const C: [number, number] = [px(4), py(3)], D: [number, number] = [px(4), py(-3)]
  const M: [number, number] = [px(4), py(0)]
  parts.push(geo82Txt(320, 24, 'EXERCISE SOLVED: THE RHOMBUS ACBD OVER AB = 8, ARCS r = 5', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Arc(A[0], A[1], 5 * u, (-58 * Math.PI) / 180, (58 * Math.PI) / 180, c82.amber, 2, '5 4'))
  parts.push(geo82Arc(B[0], B[1], 5 * u, ((180 - 58) * Math.PI) / 180, ((180 + 58) * Math.PI) / 180, c82.amber, 2, '5 4'))
  parts.push(geo82Poly([A, C, B, D], c82.panel, 0.6, c82.sep, 1.6))
  parts.push(geo82Poly([A, M, C], c82.panel2, 0.75, c82.sep, 1.4))
  parts.push(geo82Line(A[0], A[1], B[0], B[1], c82.ink, 3))
  parts.push(geo82Line(C[0], C[1], D[0], D[1], c82.green, 3))
  parts.push(geo82RA(M[0], M[1], -1, 0, 0, 1, 12, c82.red))
  parts.push(geo82Tick(px(2), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(6), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(4), py(1.5), 90, c82.green, 2))
  parts.push(geo82Tick(px(4), py(-1.5), 90, c82.green, 2))
  parts.push(geo82Dot(A[0], A[1], c82.ink, 4.5))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 4.5))
  parts.push(geo82Dot(D[0], D[1], c82.ink, 4.5))
  parts.push(geo82Dot(M[0], M[1], c82.red, 4))
  parts.push(geo82Txt(A[0] - 10, A[1] + 16, 'A (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(B[0] + 10, B[1] + 16, 'B (8, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(C[0], C[1] - 12, 'C (4, 3)', 12.5, c82.ink))
  parts.push(geo82Txt(D[0], D[1] + 18, 'D (4, −3)', 12.5, c82.ink))
  parts.push(geo82Txt(M[0] + 10, M[1] + 16, 'M (4, 0)', 12, c82.red, 'start'))
  parts.push(geo82Txt(455, 150, 'sides 5, 5, 5, 5', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(455, 172, 'diagonals 8 and 6', 11.5, c82.ink, 'start'))
  parts.push(geo82Txt(455, 194, 'AMC: legs 4, 3', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(455, 216, 'hyp 5 (3–4–5)', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(455, 244, 'CD = 6 is the', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(455, 266, 'perp bisector', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(320, 396, 'CD = 6 is the perpendicular bisector; AMC is the 3–4–5 witness', 12, c82.teal))
  return geo82Svg(640, 414, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the 5-5-8 triangle                             */
/* ------------------------------------------------------------------ */
const geo82SolIso = (aria: string, desc?: string): string => {
  const parts: string[] = []
  const u = 40, ox = 90, oy = 250
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const B: [number, number] = [px(0), py(0)], C: [number, number] = [px(8), py(0)]
  const A1: [number, number] = [px(4), py(3)], A2: [number, number] = [px(4), py(-3)]
  parts.push(geo82Txt(320, 24, 'EXERCISE SOLVED: THE 5–5–8 TRIANGLE — APEX (4, 3)', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Arc(B[0], B[1], 5 * u, (-18 * Math.PI) / 180, (-62 * Math.PI) / 180, c82.amber, 2.2))
  parts.push(geo82Arc(C[0], C[1], 5 * u, ((180 - 62) * Math.PI) / 180, ((180 + 18) * Math.PI) / 180, c82.mid, 2.2))
  parts.push(geo82Poly([B, A1, C], c82.panel, 0.65, c82.sep, 1.6))
  parts.push(geo82Poly([B, A2, C], c82.panel2, 0.4, c82.sep, 1.6, '5 4'))
  parts.push(geo82Line(B[0], B[1], C[0], C[1], c82.ink, 3))
  parts.push(geo82Line(A1[0], A1[1], px(4), py(0), c82.red, 2.2, '5 4'))
  parts.push(geo82Tick(px(2), py(0), 0, c82.orange, 2))
  parts.push(geo82Tick(px(6), py(0), 0, c82.orange, 2))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 4.5))
  parts.push(geo82Dot(A1[0], A1[1], c82.green, 4.5))
  parts.push(geo82Dot(A2[0], A2[1], c82.mid, 4))
  parts.push(geo82Dot(px(4), py(0), c82.red, 3.5))
  parts.push(geo82Txt(B[0] - 8, B[1] + 18, 'B (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(C[0] + 8, C[1] + 18, 'C (8, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(A1[0], A1[1] - 12, 'A (4, 3)', 12.5, c82.green))
  parts.push(geo82Txt(A2[0], A2[1] + 18, 'A′ (4, −3)', 12.5, c82.mid))
  parts.push(geo82Txt(px(4) + 8, py(0) + 16, 'foot (4, 0)', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(455, 160, 'gate: 0 &lt; 8 &lt; 10', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(455, 188, 'x = 64/16 = 4', 11.5, c82.teal, 'start'))
  parts.push(geo82Txt(455, 216, 'h = √(25 − 16) = 3', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(455, 244, '|AB| = |AC| = 5', 11.5, c82.mid, 'start'))
  parts.push(geo82Txt(320, 414, 'gate 0 &lt; 8 &lt; 10; height √(25 − 16) = 3; mirror twin below', 12, c82.teal))
  return geo82Svg(640, 432, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the double triangle at perimeter 9             */
/* ------------------------------------------------------------------ */
const geo82SolDouble9 = (aria: string, desc?: string): string => {
  const parts: string[] = []
  const u = 26, ox = 150, oy = 380
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const P: [number, number] = [px(0), py(0)], Q: [number, number] = [px(9), py(0)]
  const R: [number, number] = [px(5.3315664), py(3.0781813)]
  const B: [number, number] = [px(3.5543776), py(0)], C: [number, number] = [px(5.8743328), py(0)]
  parts.push(geo82Txt(320, 24, 'EXERCISE SOLVED: THE DOUBLE TRIANGLE AT PERIMETER 9', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Line(P[0], P[1], px(8), py(8 * Math.tan((30 * Math.PI) / 180)), c82.mid, 2, '6 5'))
  parts.push(geo82Line(Q[0], Q[1], px(9 - 7 * Math.cos((40 * Math.PI) / 180)), py(7 * Math.sin((40 * Math.PI) / 180)), c82.mid, 2, '6 5'))
  parts.push(geo82Line(P[0], P[1], Q[0], Q[1], c82.ink, 3))
  parts.push(geo82Poly([P, R, Q], c82.panel, 0.4, c82.sep, 1.5))
  parts.push(geo82Poly([R, B, C], c82.panel2, 0.85, c82.sep, 1.8))
  parts.push(geo82Line(201.8, 309.7, 275, 382.7, c82.green, 2, '5 4'))
  parts.push(geo82Line(313.8, 313.2, 300.9, 382.1, c82.green, 2, '5 4'))
  parts.push(geo82Arc(P[0], P[1], 26, (0 * Math.PI) / 180, (-30 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(Q[0], Q[1], 26, (180 * Math.PI) / 180, (220 * Math.PI) / 180, c82.red, 2))
  parts.push(geo82Arc(B[0], B[1], 22, (0 * Math.PI) / 180, (-60 * Math.PI) / 180, c82.orange, 2))
  parts.push(geo82Arc(C[0], C[1], 22, (180 * Math.PI) / 180, (260 * Math.PI) / 180, c82.orange, 2))
  parts.push(geo82Dot(P[0], P[1], c82.ink, 4.5))
  parts.push(geo82Dot(Q[0], Q[1], c82.ink, 4.5))
  parts.push(geo82Dot(R[0], R[1], c82.ink, 4.5))
  parts.push(geo82Dot(B[0], B[1], c82.red, 4))
  parts.push(geo82Dot(C[0], C[1], c82.red, 4))
  parts.push(geo82Txt(P[0] - 6, P[1] + 12, 'P', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(Q[0] + 6, Q[1] + 12, 'Q', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(R[0] + 8, R[1] - 6, 'R', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(B[0] - 4, B[1] + 12, 'B', 12.5, c82.red, 'end'))
  parts.push(geo82Txt(C[0] + 4, C[1] + 12, 'C', 12.5, c82.red, 'start'))
  parts.push(geo82Txt(122, 348, '30°', 11.5, c82.red, 'end'))
  parts.push(geo82Txt(414, 348, '40°', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(226, 366, '60°', 11.5, c82.orange, 'end'))
  parts.push(geo82Txt(318, 366, '80°', 11.5, c82.orange, 'start'))
  parts.push(geo82Txt(320, 408, 'PQ = 9, the whole perimeter; R = (5.3316, 3.0782)', 11.5, c82.ink))
  parts.push(geo82Txt(320, 434, 'PB = RB and CQ = RC recover 60°, 80°, 40° with perimeter 9', 12, c82.teal))
  return geo82Svg(640, 452, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the RHS build                                  */
/* ------------------------------------------------------------------ */
const geo82SolRHS = (aria: string, desc?: string): string => {
  const parts: string[] = []
  const u = 40, ox = 320, oy = 380
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const B: [number, number] = [px(0), py(0)], C: [number, number] = [px(3), py(0)]
  const A: [number, number] = [px(0), py(4)]
  parts.push(geo82Txt(320, 24, 'EXERCISE SOLVED: THE RHS BUILD — HYP 5, SIDE 3, LEG 4', 13, c82.ink, 'middle', '700'))
  parts.push(geo82Arc(C[0], C[1], 5 * u, (-90 * Math.PI) / 180, (-150 * Math.PI) / 180, c82.amber, 2.2, '6 4'))
  parts.push(geo82Poly([B, A, C], c82.panel2, 0.7, c82.sep, 1.6))
  parts.push(geo82Line(px(-2.4), py(0), px(5.6), py(0), c82.ink, 2.8))
  parts.push(geo82Line(B[0], B[1], px(0), py(5.4), c82.ink, 2.4, '6 5'))
  parts.push(geo82Line(B[0], B[1], A[0], A[1], c82.ink, 2.6))
  parts.push(geo82Line(A[0], A[1], C[0], C[1], c82.amber, 2.6))
  parts.push(geo82RA(B[0], B[1], 0, -1, 1, 0, 13, c82.red))
  parts.push(geo82Tick(px(1.5), py(0), 0, c82.orange, 1))
  parts.push(geo82Tick(px(0), py(2), 90, c82.ink, 1))
  parts.push(geo82Dot(B[0], B[1], c82.ink, 4.5))
  parts.push(geo82Dot(C[0], C[1], c82.ink, 4.5))
  parts.push(geo82Dot(A[0], A[1], c82.green, 4.5))
  parts.push(geo82Txt(B[0] - 10, B[1] + 16, 'B (0, 0)', 12.5, c82.ink, 'end'))
  parts.push(geo82Txt(C[0] + 10, C[1] + 16, 'C (3, 0)', 12.5, c82.ink, 'start'))
  parts.push(geo82Txt(A[0] - 10, A[1] - 8, 'A (0, 4)', 12.5, c82.green, 'end'))
  parts.push(geo82Txt(px(1.5), py(0) + 18, '3', 11.5, c82.orange))
  parts.push(geo82Txt(px(0) - 14, py(2), '4', 11.5, c82.ink, 'end'))
  parts.push(geo82Txt(px(1.7), py(2.4), '5', 11.5, c82.amber))
  parts.push(geo82Txt(150, 200, 'right angle at B built', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(150, 222, 'by the I.11 walk', 11.5, c82.red, 'start'))
  parts.push(geo82Txt(150, 250, 'arc r = 5 centred C', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(150, 272, 'cuts the ray at A', 11.5, c82.amber, 'start'))
  parts.push(geo82Txt(150, 300, 'AB = √(25 − 9) = 4', 11.5, c82.green, 'start'))
  parts.push(geo82Txt(320, 414, 'the arc meets the perpendicular ray exactly once iff hyp > side', 12, c82.teal))
  return geo82Svg(640, 432, aria, desc ?? aria, parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo802: Lesson = {
  id: 'geo-bisectors-perpendiculars-and-standard-triangles',
  number: '8.2',
  title: 'Bisectors, Perpendiculars and Standard Triangles',
  concepts: ['perpendicular bisector', 'angle bisector', 'rhombus witness', 'SSS construction', 'SAS/ASA/RHS', 'CPCT justification'],
  objectives: [
    'Run the two bisection constructions — angle (I.9) and segment (I.10) — as equal-radii rhombus constructions, and justify them by SSS and CPCT',
    'State and prove the two equidistance theorems — bisector to sides, perpendicular bisector to endpoints — in both directions, and read them as loci',
    'Erect a perpendicular at a point of a line (I.11) and drop one from a point to a line (I.12), recovering the midpoint as a free by-product',
    'Construct the standard triangles: SSS from three sides through the two-arc apex machine, SAS and ASA from their registers, and the right-angle family (RHS) — then re-measure every given',
    'Solve the perimeter-and-angles classic by the double-triangle trick and justify why it recovers the target angles',
    'Apply the triangle-inequality gate $|r_B - r_C| < BC < r_B + r_C$ to decide where arcs meet — and where they cannot',
  ],
  prerequisites: ['geo-the-compass-and-straightedge-discipline', 'geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-isosceles-triangles-the-classic-consequences', 'geo-pythagoras-proved-the-theorem-earned'],
  sources: ['geo-ch08-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. bisection two ways                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Bisection two ways: the rhombus trick' },
    {
      kind: 'para',
      text: 'Lesson 8.1 handed you the discipline: compass and straightedge only, no measuring, no marking, and every move justified. This lesson spends that discipline on the constructions every examination paper asks for. Two of them come first because everything else is built from them: bisect an ANGLE, and bisect a SEGMENT. Euclid proved both in Book I — the angle bisection is Proposition I.9, the segment bisection I.10 — and both proofs hide the same machine, which is the reason we teach them together. That machine is a rhombus: a quadrilateral with all four sides equal, built by swinging two arcs of ONE radius from the two things being bisected.',
    },
    {
      kind: 'para',
      text: 'Take the segment bisection first, on a witness concrete enough to check on graph paper. Let the segment be $AB = 8$, laid from $A = (0, 0)$ to $B = (8, 0)$. Open the compass to radius $r = 5$ — any radius greater than the half-segment $4$ works, and $5$ prices every triangle in sight. Swing an arc of radius 5 centred at $A$, and an arc of radius 5 centred at $B$. They cross twice: once above the segment, once below. The crossings are $C = (4, 3)$ and $D = (4, -3)$ — check them: $|AC| = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5$ and $|BC| = \\sqrt{(8-4)^2 + 3^2} = 5$ likewise, and the same arithmetic holds for $D$ below, since $D$ is the mirror of $C$ in the line $AB$. Now join $A$ to $C$, $C$ to $B$, $B$ to $D$, $D$ to $A$: the quadrilateral $ACBD$ has all four sides equal to 5. It is a rhombus by definition, and it is the whole construction.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the perpendicular bisector as a rhombus. Two arcs of radius 5, centred at A(0, 0) and B(8, 0), meet at C(4, 3) and D(4, −3), so ACBD has all four sides 5 — a rhombus. Its diagonals AB = 8 and CD = 6 cross at M(4, 0), at right angles; the shaded triangle AMC is the 3-4-5 witness (legs 4 and 3, hypotenuse 5). The diagonal CD is the perpendicular bisector of AB.',
      svg: geo82PerpRhombus(
        'Two arcs of radius 5 centred at A and B meet above and below the segment AB of length 8, forming the rhombus ACBD with all sides 5; the vertical diagonal CD of length 6 crosses the horizontal diagonal AB at its midpoint M, with a shaded right triangle AMC of legs 4 and 3 and hypotenuse 5.',
        'A horizontal segment from A at the origin to B at 8 units carries two dashed compass arcs of radius 5 that intersect at C above and D below; the rhombus ACBD is shaded, its vertical diagonal CD is drawn in green through the midpoint M with a right-angle mark, and the amber shaded triangle AMC shows legs 4 and 3 with hypotenuse 5.',
      ),
    },
    {
      kind: 'para',
      text: 'Why does the diagonal $CD$ bisect $AB$ — and perpendicularly? Because of a small theorem every rhombus obeys, worth proving once and renting forever: in a rhombus, the diagonals bisect each other at right angles, and each diagonal bisects the angles at its own two vertices. The proof is two rounds of congruence, and both rounds use the criterion you already own from the congruence lesson: SSS first, then SAS. Round one matches the triangles $\\triangle ACD$ and $\\triangle BCD$: $AC = BC$ (both are 5, both construction radii), $AD = BD$ (both are 5 again), and $CD$ is shared — three sides matched, so the triangles are congruent by SSS, and CPCT hands over the angle equality $\\angle ACD = \\angle DCB$: the diagonal $CD$ bisects the rhombus angle at $C$. Round two matches $\\triangle ACM$ and $\\triangle BCM$, where $M$ is where the diagonals cross: $AC = BC$ again, $\\angle ACM = \\angle BCM$ from round one, and $CM$ shared — congruent by SAS. CPCT now gives $AM = BM$ (so $M$ is the midpoint of $AB$) and $\\angle AMC = \\angle BMC$, two angles on the straight line $AB$ — equal and supplementary at once, so each is $90^\\circ$ and $CD \\perp AB$. Both conclusions at once: the midpoint and the right angle.',
    },
    {
      kind: 'derivation',
      title: 'The rhombus diagonal theorem: one quadrilateral, four conclusions',
      statement: 'Claim: in a rhombus $ACBD$ (all four sides equal), the diagonals $AB$ and $CD$ bisect each other at right angles, and each diagonal bisects the angles at its own two vertices. The argument is SSS for the angle, then SAS for the midpoint and the perpendicular.',
      steps: [
        {
          label: 'Match the big triangles by SSS',
          formula: '\\triangle ACD \\cong \\triangle BCD',
          explanation: 'The sides: $AC = BC$ and $AD = BD$ are the construction radii — equal by the very arcs that built the rhombus — and $CD$ is shared. Three sides in order, so the triangles are congruent by SSS, and CPCT gives $\\angle ACD = \\angle DCB$: the diagonal $CD$ bisects the angle at $C$ (and the same argument at $D$).',
        },
        {
          label: 'Match the half-triangles by SAS',
          formula: '\\triangle ACM \\cong \\triangle BCM',
          explanation: 'Let $M$ be the crossing of the diagonals. We now have $AC = BC$ (radii), $\\angle ACM = \\angle BCM$ (round one), and $CM$ shared — two sides and the INCLUDED angle, so SAS congruence applies.',
        },
        {
          label: 'Read off the midpoint',
          formula: 'AM = MB',
          explanation: 'CPCT on the congruent half-triangles: the third sides $AM$ and $MB$ are equal, so the diagonals meet at the midpoint of $AB$ — the bisection of the segment, delivered as a by-product of the rhombus.',
        },
        {
          label: 'Read off the right angle',
          formula: '\\angle AMC = \\angle BMC = 90°',
          explanation: 'CPCT again: $\\angle AMC = \\angle BMC$, and the two angles sit on the straight line $AB$, so they sum to $180^\\circ$. Equal and supplementary forces each to be $90^\\circ$: the diagonals cross at right angles.',
        },
        {
          label: 'Collect the construction',
          explanation: 'Applied to the witness: $M = (4, 0)$ is the midpoint of $AB = 8$, the line $CD$ is perpendicular to $AB$ there, and $CD = 6$ with the 3-4-5 triangle $AMC$ (legs 4 and 3, hypotenuse 5) hiding in the half-diagonal. The bisection of a segment is now a three-arc construction with a proof that never touches a protractor.',
        },
      ],
      result: 'In a rhombus the diagonals bisect each other at right angles and bisect the vertex angles — so the equal-radii arc trick bisects a segment (I.10) as a special case of the diagonal theorem, with CPCT doing all the justifying.',
    },
    {
      kind: 'para',
      text: 'Now the angle bisection — and watch the same machine run with different scenery. Let the angle be $60^\\circ$ at $O$, its sides two rays at $0^\\circ$ and $60^\\circ$. Swing the marking arc of radius $r = 3$ centred at $O$; it cuts the sides at $P = (3, 0)$ and $Q = (1.5, 2.5980762)$, both at distance 3 from $O$. The triangle $OPQ$ is isosceles with apex angle $60^\\circ$ — which makes it EQUILATERAL, since the base angles must share the remaining $120^\\circ$ in equal halves: $PQ = 2 \\cdot 3 \\cdot \\sin 30^\\circ = 3$. Now swing two more arcs of the SAME radius 3, centred at $P$ and at $Q$; they meet at $W = (4.5, 2.5980762)$ on the far side. The quadrilateral $OPWQ$ has $OP = OQ = 3$ (the marking arc) and $QW = WP = 3$ (the new arcs): all four sides 3 — a rhombus again. Its diagonal $OW$ bisects the angle at $O$ into $30^\\circ + 30^\\circ$ (the diagonal theorem, round one), crosses $PQ$ at right angles (round two), and measures $OW = 3\\sqrt{3} \\approx 5.1961524$. The angle bisection I.9 is the segment bisection I.10 wearing an angle as scenery: mark two points at one radius, find the fourth rhombus vertex, keep the diagonal that starts at the vertex.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the angle bisector as a rhombus. The marking arc of radius 3 cuts the sides of the 60° angle at P(3, 0) and Q(1.5, 2.598), making OPQ equilateral with PQ = 3. Arcs of the same radius from P and Q meet at W(4.5, 2.598), completing the rhombus OPWQ (all sides 3). Its diagonal OW bisects the angle into 30° + 30° and crosses PQ at right angles — with OW = 3√3 ≈ 5.1961524.',
      svg: geo82AngRhombus(
        'A 60 degree angle at O with sides along 0 and 60 degrees; the marking arc of radius 3 cuts the sides at P and Q making an equilateral triangle, and arcs of the same radius from P and Q meet at W, forming the rhombus OPWQ whose diagonal OW bisects the angle into 30 plus 30 degrees and meets PQ at a right-angle mark.',
        'The sector of the 60 degree angle is shaded at O; the dashed marking arc through P and Q and the two faint arcs from P and Q are the compass work; the rhombus OPWQ is lightly shaded, the teal segment PQ carries the right-angle mark where the dashed green bisector OW crosses it, and double arcs mark the halved 30 degree angles at O.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The two bisections, formally',
      text: 'The perpendicular bisector of a segment $AB$ is the line through the midpoint of $AB$ perpendicular to $AB$ — constructed by two equal arcs from $A$ and $B$ meeting at $C$ and $D$, then joining $CD$ (Euclid I.10). The bisector of an angle $\\angle AOB$ is the ray from $O$ splitting it into two equal angles — constructed by a marking arc cutting the sides at $P$ and $Q$ at one radius, then two equal arcs from $P$ and $Q$ meeting at $W$, then the ray $OW$ (Euclid I.9). Both constructions are the rhombus trick: equal radii build a rhombus, and a diagonal of the rhombus does the bisecting. In both cases the compass work also delivers the mirror point for free — $D$ below the segment, or the second crossing of the two $W$-arcs below the angle.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the rhombus witness computed: AB = 8, arcs r = 5',
      steps: [
        'Sol. Set up the segment: $AB = 8$, from $A = (0, 0)$ to $B = (8, 0)$. Open the compass to $r = 5$ — larger than the half-segment 4, as the construction demands.',
        'Now, the two arcs: centred at $A$ and centred at $B$, both of radius 5. They meet at $C = (4, 3)$ above and $D = (4, -3)$ below: $|AC| = \\sqrt{4^2 + 3^2} = 5$, $|BC| = \\sqrt{4^2 + 3^2} = 5$, and the same pair of equalities holds for $D$.',
        'So, the quadrilateral $ACBD$ has all four sides equal to 5 — a rhombus. Its diagonals are $AB = 8$ and $CD = 6$, and the diagonal theorem bisects each at $M = (4, 0)$, at right angles.',
        'Check the 3-4-5 inside: triangle $AMC$ has legs $AM = 4$, $MC = 3$ and hypotenuse $AC = 5$ — the same witness triangle that prices the arcs.',
        'Hence the perpendicular bisector of $AB$ is the line through $M(4, 0)$ perpendicular to $AB$ — the vertical line $x = 4$ — drawn for free as the diagonal of the rhombus.',
      ],
      answer: 'the perpendicular bisector of AB is the line x = 4 through M(4, 0) — rhombus ACBD with sides 5, diagonals 8 and 6.',
    },
    {
      kind: 'para',
      text: 'Notice what the rhombus trick did NOT need: no protractor, no measuring of the midpoint, no folding. The midpoint $M(4, 0)$ arrived as the crossing of diagonals, unbidden — the first of several free by-products this lesson will collect. And notice what the construction has quietly promised but not yet paid: we called $CD$ the perpendicular bisector because one point of it (the midpoint) and the right angle were proved — but the LINE has infinitely many points, and the construction only justified two. What is true of every point of that line? That is the business of the next section: the equidistance theorems, which upgrade the construction from a picture to a locus — a whole line, every point of it earning the same property, in both directions.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the two equidistance theorems                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The two equidistance theorems, both directions' },
    {
      kind: 'para',
      text: 'The constructions of Section 1 drew two special lines; this section proves what every point of those lines does. The first theorem belongs to the perpendicular bisector: any point on the perpendicular bisector of a segment is equidistant from the segment\u2019s two ENDPOINTS. Run it on the witness. The bisector of $AB = 8$ is the line $x = 4$; pick any point of it, say $X = (4, 2.2)$. Then $|XA| = \\sqrt{4^2 + 2.2^2} = \\sqrt{20.84} = 4.5650849$ and $|XB| = \\sqrt{(8-4)^2 + 2.2^2} = \\sqrt{20.84} = 4.5650849$ — the same number, to every digit, because both computations are the same expression $\\sqrt{16 + y^2}$. The proof in general is SAS: let $M$ be the midpoint with $XM \\perp AB$; triangles $\\triangle XMA$ and $\\triangle XMB$ have $AM = MB$ (midpoint), $\\angle XMA = \\angle XMB = 90^\\circ$ (the perpendicular), and $XM$ shared — two sides and the included angle, so SAS congruent, and CPCT reads $XA = XB$.',
    },
    {
      kind: 'para',
      text: 'The converse is the locus\u2019s other jaw: any point equidistant from the two endpoints lies ON the perpendicular bisector. Given $XA = XB$, join $X$ to the midpoint $M$ and compare $\\triangle XMA$ with $\\triangle XMB$: $XA = XB$ (given), $AM = BM$ (midpoint), $XM$ shared — SSS this time, so $\\angle XMA = \\angle XMB$, and the two angles sit on the straight line $AB$: equal and supplementary, hence each $90^\\circ$, hence $XM \\perp AB$, hence $X$ lies on the perpendicular through $M$ — the bisector. Forward by SAS, backward by SSS: the two directions together say the perpendicular bisector is EXACTLY the set of points equidistant from the endpoints — not more, not less. A set of points sharing a property is called a locus, and the bisection lesson of Section 1 can now be restated with total honesty: to construct the perpendicular bisector is to construct the equidistant locus itself.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the locus reading. The green line x = 4 is the perpendicular bisector of A(0, 0)B(8, 0): each marked point X₁, M, X₃ of the line carries equal dashed distances to A and B. The off-line point X(6.5, 1.8) fails the property — XA = 6.7446 against XB = 2.3431. One line, one property, in both directions.',
      svg: geo82LocusEnds(
        'The vertical perpendicular bisector of a horizontal segment from A at the origin to B at 8; three marked points of the line each carry a pair of equal dashed segments to A and B, while an off-line point carries an unequal orange pair, showing the line as the exact equidistant locus.',
        'A horizontal segment AB with midpoint M and right-angle mark; the dashed green bisector stands vertical through M; three sample points on it show equal dashed distances to both endpoints, and one orange point off the line shows unequal distances 6.74 and 2.34.',
      ),
    },
    {
      kind: 'para',
      text: 'The distance engine makes the locus verdict quantitative, and the table below is that engine swept along the whole line — five sample points, five pairs of equal distances, every one recomputed by the verification harness before printing. Read the pattern: as $y$ grows in size from 0 to 9, the common distance $\\sqrt{16 + y^2}$ grows from 4 to 9.8488578; the minimum sits at $y = 0$, exactly at the midpoint $M$ — the nearest point of the bisector to either endpoint is the midpoint itself, which is the everyday fact that the shortest way to two places meets in the middle.',
    },
    {
      kind: 'table',
      caption: 'The locus engine on the line x = 4: every point equidistant from A(0, 0) and B(8, 0)',
      head: ['point (4, y) on the line', 'distance to A(0, 0)', 'distance to B(8, 0)'],
      rows: [
        ['(4, −7)', '√65 = 8.0622577', '√65 = 8.0622577'],
        ['(4, −1.3)', '√17.69 = 4.2059482', '√17.69 = 4.2059482'],
        ['(4, 0) = M', '4', '4'],
        ['(4, 2.2)', '√20.84 = 4.5650849', '√20.84 = 4.5650849'],
        ['(4, 9)', '√97 = 9.8488578', '√97 = 9.8488578'],
      ],
    },
    {
      kind: 'para',
      text: 'The second theorem belongs to the angle bisector, and its statement swaps the targets: any point on the bisector of an angle is equidistant from the angle\u2019s two SIDES — and conversely, any point equidistant from the two sides lies on the bisector. Distance from a point to a side means the perpendicular distance, so the theorem talks about dropped perpendiculars — the very construction of Section 3 will build them. The forward proof is AAS: let $X$ lie on the bisector of $\\angle AOB$, and drop the perpendiculars $XD$ to side $OA$ and $XE$ to side $OB$. Triangles $\\triangle OXD$ and $\\triangle OXE$ share the hypotenuse-ish side $OX$, carry the bisected angle $\\angle XOD = \\angle XOE$, and carry the right angles $\\angle ODX = \\angle OEX = 90^\\circ$ — two angles and a matching side, so AAS congruent, and CPCT reads $XD = XE$. The converse is HL: given $XD = XE$ with both right angles and the shared $OX$, the right triangles are congruent by Hypotenuse–Leg, so $\\angle XOD = \\angle XOE$ and $X$ sits on the bisector. The isosceles lesson\u2019s HL rule pays its rent here.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the bisector locus. Two points X₁ and X₂ of the bisector ray (green, dashed) of the 60° angle at O; from each, the perpendicular drops to both sides (dashed, with right-angle marks), and the two drops from each point are equal — the green ticks pair them. Anywhere on the ray is the same story: the bisector is the exact equidistant-from-the-sides locus.',
      svg: geo82LocusSides(
        'A 60 degree angle at O with two sample points on its dashed bisector ray; from each sample point a perpendicular drops to each side with right-angle marks, and equal-length ticks show the two drops from each point are equal.',
        'The angle sector is shaded at O with the halved 30 degree marks; the two ink rays are the sides; two green points ride the dashed bisector, each carrying two dashed perpendiculars with right-angle marks and paired green ticks proving the drops equal.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The two equidistance theorems, with their exact hypotheses',
      text: 'First: a point lies on the perpendicular bisector of segment $AB$ $\\iff$ it is equidistant from the endpoints $A$ and $B$ (forward by SAS, converse by SSS). Second: a point lies in the interior of $\\angle AOB$ on its bisector $\\iff$ its perpendicular distances to the two SIDES $OA$ and $OB$ are equal (forward by AAS, converse by HL). Read the fine print: the first theorem measures distances to POINTS (the endpoints), the second to LINES (the sides, perpendicular distance only). Mixing the two — measuring point distances in an angle, or line distances from a segment — is the classic slip; the hypotheses are different because the bisected objects are different.',
    },
    {
      kind: 'para',
      text: 'The off-line probe shows the boundary of both theorems at once. Take $X = (6.5, 1.8)$, comfortably off the line $x = 4$: then $|XA| = \\sqrt{6.5^2 + 1.8^2} = 6.7446$ while $|XB| = \\sqrt{1.5^2 + 1.8^2} = 2.3431$ — unequal, as the locus promises, because $X$ misses the bisector. Slide $X$ toward the line and the two numbers slide toward equality, meeting exactly on it. That continuous closing is the geometric face of the \u201ciff\u201d: the bisector is not merely A line where the property holds, it is THE line — every off-line point fails, every on-line point passes, and the examination question \u201cprove that X lies on the perpendicular bisector\u201d is exactly the converse direction, waiting for the SSS argument above. Exercise 14 writes that proof out in full, examination style.',
    },

    /* -------------------------------------------------------------- */
    /* 3. erecting and dropping perpendiculars                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Erecting and dropping perpendiculars (I.11 and I.12)' },
    {
      kind: 'para',
      text: 'Half of all construction geometry is perpendiculars, and Euclid\u2019s Book I carries two propositions for the two possible situations: I.11 erects a perpendicular AT a given point of a line; I.12 drops one FROM a given point onto the line. Both are rhombus constructions in disguise, and both leave a free by-product on the table: the midpoint. Watch the erecting version run on a witness you can check in your head — the line is the x-axis, the point is $C = (0, 0)$, the working radius is 1. The script has five moves:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'With centre $C$ and radius $r = 1$, swing an arc cutting the line at $E = (-1, 0)$ and $F = (1, 0)$ — the marking arc, and already $C$ is the midpoint of $EF$ for free.',
        'With centre $E$ and the SAME radius, cut the marking arc again at $G$ (above the line); with centre $F$ and the same radius, cut it at $H$. Now $CE = CG = EG = 1$ and $CF = CH = FH = 1$: the triangles $CEG$ and $CFH$ are both equilateral, so $\\angle ECG = 60^\\circ$ and $\\angle FCH = 60^\\circ$ — the 60° + 60° walk.',
        'With centres $G$ and $H$ and one fresh equal radius (anything over half the gap $GH$), swing two arcs meeting at $K$ above; then $GK = HK$ by construction and $CG = CH$ because both are radii of the marking arc.',
        'Join $C$ to $K$. In triangles $\\triangle CGK$ and $\\triangle CHK$: $CG = CH$, $GK = HK$, $CK$ shared — SSS congruent, so CPCT gives $\\angle GCK = \\angle KCH$: the 60° gap between $G$ and $H$ is halved into $30^\\circ + 30^\\circ$.',
        'Read the verdict at $C$: $\\angle ECK = \\angle ECG + \\angle GCK = 60^\\circ + 30^\\circ = 90^\\circ$. The line $CK$ is the perpendicular — erected, not measured.',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — erecting a perpendicular (the I.11 walk). The marking arc of radius 1 cuts the line at E(−1, 0) and F(1, 0); equal-radius arcs from E and F land the equilateral marks G and H (two equilateral pairs, 60° each at C); equal arcs from G and H meet at K(0, 1.957); SSS halves the middle 60° into 30° + 30°, and ∠ECK = 60° + 30° = 90°.',
      svg: geo82Erect(
        'A horizontal line with point C at its centre; the marking arc cuts the line at E and F, equal-radius arcs from E and F land at G and H making two equilateral triangles, further equal arcs from G and H meet at K above, and the green segment CK stands perpendicular to the line with the 60, 30 and 30 degree marks at C.',
        'The amber marking arc centred C passes over the line; the plum arcs from E and F mark G and H; faint arcs from G and H cross at K; the green perpendicular rises from C to K with a right-angle mark, and red arcs label the 60 plus 30 plus 30 degree walk.',
      ),
    },
    {
      kind: 'para',
      text: 'Three remarks on the walk, because examiners ask exactly these. First, the halving step is legitimate only because $CG = CH$ (both on the marking arc) and $GK = HK$ (equal-radius arcs) — SSS needs THREE matched sides, and the shared $CK$ is the third; a student who bisects \u201cby eye\u201d forfeits the justification mark. Second, the radius in move (iii) must exceed half of $GH$ or the two arcs will not meet — the same meeting-condition discipline the triangle-inequality gate of Section 4 will formalize. Third, the by-product: $C$ is the midpoint of $EF$ the moment move (i) is done, because equal radii cut equal distances — so erecting a perpendicular at a point also bisects the marking-arc chord through it, and this is the cheapest midpoint construction on the syllabus when the midpoint happens to be wanted at a marked point.',
    },
    {
      kind: 'para',
      text: 'Dropping a perpendicular runs the same rhombus machine in reverse: the given point rides ABOVE the line, and the arcs pass through it. Witness: the point $P = (3, 4)$, the line the x-axis. Choose the marking radius $r = 5$ — anything from just over the perpendicular distance onward will do — and note the two arc-centres it selects on the line: $X_1 = (0, 0)$ and $X_2 = (6, 0)$, both exactly at distance 5 from $P$ ($|PX_1| = \\sqrt{9 + 16} = 5$, $|PX_2| = \\sqrt{9 + 16} = 5$). The two radius-5 arcs centred at $X_1$ and $X_2$ meet twice — once at $P$, once at the mirror point $P\\,\\prime = (3, -4)$ below the line. Now name the hidden quadrilateral $X_1 P X_2 P\\,\\prime$: all four sides are 5, so it is a rhombus, and the diagonal theorem of Section 1 applies verbatim — its diagonals $X_1X_2$ and $PP\\,\\prime$ bisect each other at right angles. The crossing is $M = (3, 0)$: the foot of the dropped perpendicular, with $PM \\perp$ the line, $PM = 4$, and $M$ the midpoint of $X_1X_2$ thrown in for free. The 3-4-5 triangle appears a third time today: legs $X_1M = 3$ and $PM = 4$, hypotenuse 5.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — dropping a perpendicular (the I.12 drop). Equal arcs of radius 5 centred at X₁(0, 0) and X₂(6, 0) pass through P(3, 4); the hidden rhombus X₁PX₂P′ (mirror point below the line) has diagonals crossing at M(3, 0) — so PM = 4 stands perpendicular to the line, and M is the midpoint of X₁X₂, free.',
      svg: geo82Drop(
        'The x-axis with two arc centres X one and X two; dashed equal chords of length 5 rise from each centre to the point P at height 4; the green perpendicular drops from P to the midpoint M of the two centres with a right-angle mark, and the two compass arcs through P are drawn dashed.',
        'Two amber dashed arcs of radius 5 centred on the line pass through P above; the plum dashed chords X one P and X two P carry single ticks; the green segment PM is vertical with a right-angle mark at M, and orange double ticks mark the equal halves of the centres\u2019 join.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One machine, four propositions',
      text: 'Stand back and count: the SAME rhombus machine — equal radii from two centres, keep the diagonal — delivered the segment bisection (I.10), the angle bisection (I.9), the erected perpendicular (I.11, via the 60° walk) and the dropped perpendicular (I.12, via the equal arcs through $P$). In each case the justification is the same two-round congruence: SSS for the shared-angle round, SAS or supplementary-halves for the midpoint-and-right-angle round. This is what it means for a chapter to have a spine: four examination constructions, one proof pattern, zero new machinery. When revision time comes, practise the machine, not the four scripts separately.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the standard triangles                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The standard triangles: SSS, SAS, ASA and the right-angle family' },
    {
      kind: 'para',
      text: 'With the bisectors, the perpendiculars and the loci banked, the lesson can deliver its main payload: the standard triangles, the four ways a triangle is pinned down by given parts, each with its own construction script and its own justification. The language of registers is deliberate — each register is a fixed input-output pair: GIVEN parts in, apex out. In every case the apex arrives from two compass strokes that cross: two arcs (SSS), an arc cutting a ray (SAS, RHS), or two rays crossing (ASA). Before any construction, a gate question: do the given parts even DETERMINE a triangle? The congruence criteria lesson answered yes for the four register patterns; the inequality gate below prices the one case where the answer is quantitative. The whole lesson\u2019s machinery sits on one table:',
    },
    {
      kind: 'table',
      caption: 'The four standard-triangle registers: given parts, first moves, and where the apex comes from',
      head: ['register', 'given parts', 'first moves', 'where the apex comes from'],
      rows: [
        ['SSS', 'the three sides (here 6, 5, 4)', 'draw the base BC = 6; open to 5 and 4', 'the two arcs r_B = 5, r_C = 4 cross at the apex (and its mirror)'],
        ['SAS', 'two sides and the included angle (6, 5, 50° at B)', 'draw BC = 6; raise the 50° ray at B', 'the arc of radius 5 from B cuts the ray at the apex'],
        ['ASA', 'one side and both end angles (6; 50°, 60°)', 'draw BC = 6; raise the 50° ray at B and the 120° ray at C', 'the two rays cross at the apex'],
        ['RHS', 'right angle, hypotenuse, side (90°; 5; 3)', 'draw BC = 3; erect the perpendicular at B (I.11)', 'the arc of radius 5 centred at C cuts the perpendicular at the apex'],
      ],
    },
    {
      kind: 'para',
      text: 'Take SSS slowly, because it carries the deepest numbers. The base is $BC = 6$, from $B = (0, 0)$ to $C = (6, 0)$; the given sides are $AB = 5$ and $AC = 4$. Gate first, before the compass opens: the triangle inequality says a triangle with sides 6, 5, 4 exists exactly when each side is less than the sum of the other two — equivalently, when the base sits between $|r_B - r_C| = |5 - 4| = 1$ and $r_B + r_C = 9$. Our base 6 passes: $1 < 6 < 9$. Now the two arcs: centred at $B$ with radius 5, centred at $C$ with radius 4. They cross twice — once above the base, once below — and each crossing is a genuine apex: both arcs pass through it, so it sits at distance 5 from $B$ AND distance 4 from $C$, which is the entire meaning of SSS. The apex machine pins the crossing exactly, and the pinning is worth a derivation of its own.',
    },
    {
      kind: 'derivation',
      title: 'The SSS apex coordinate machine',
      statement: 'Claim: with the base $BC = 6$ on the x-axis from $B = (0, 0)$ to $C = (6, 0)$ and arc radii $r_B = 5$, $r_C = 4$, the apex $A = (x, h)$ satisfies $x = \\tfrac{BC^2 + r_B^2 - r_C^2}{2 \\cdot BC}$ and $h = \\sqrt{r_B^2 - x^2}$ — the coordinate machine that prices every SSS construction.',
      steps: [
        {
          label: 'Write both arc equations',
          formula: 'x^2 + h^2 = r_B^2 = 25 \\quad \\text{and} \\quad (x - 6)^2 + h^2 = r_C^2 = 16',
          explanation: 'The apex lies on BOTH arcs: distance 5 from $B$ and distance 4 from $C$. Two equations, two unknowns $x$ and $h$ — the arcs\u2019 crossing, translated into algebra.',
        },
        {
          label: 'Subtract to kill h',
          formula: '(x-6)^2 - x^2 = 16 - 25 \\Rightarrow -12x + 36 = -9',
          explanation: 'Subtracting the first equation from the second removes $h^2$ entirely — the vertical coordinate never enters, and what remains is one linear equation in $x$. Geometrically: the apex sits on the line of points whose distance DIFFERENCE is fixed.',
        },
        {
          label: 'Solve for the foot',
          formula: 'x = \\frac{45}{12} = 3.75',
          explanation: 'Linear and final: $x = 45/12 = 3.75$. The foot of the apex on the base divides $BC$ in the ratio the two given sides demand — closer to $C$ (the shorter radius) than to $B$.',
        },
        {
          label: 'Recover the height',
          formula: 'h = \\sqrt{25 - 3.75^2} = \\sqrt{10.9375} = 3.3071890',
          explanation: 'Substitute back into $x^2 + h^2 = 25$: $h^2 = 25 - 14.0625 = 10.9375$, so $h = 3.3071890$ — pinned to seven decimal places by the verification engine. The right triangle under the apex (legs 3.75 and 3.3071890, hypotenuse 5) is the SSS construction\u2019s private witness.',
        },
        {
          label: 'Count the apexes',
          explanation: 'The machine has two solutions $h = \\pm 3.3071890$: the apex above the base and its MIRROR below. Both satisfy the arcs; the two triangles are reflections of each other, congruent by SSS trivially. So SSS determines the triangle UNIQUELY up to mirror — the precise sense in which \u201cthree sides determine a triangle\u201d is true.',
        },
      ],
      result: 'The SSS apex is $(3.75, 3.3071890)$ (or its mirror) — the two-arc construction made exact, with the gate $|r_B - r_C| < BC < r_B + r_C$ guarding the square root against going negative.',
    },
    {
      kind: 'equation',
      latex: 'x = \\frac{BC^2 + AB^2 - AC^2}{2 \\cdot BC} = \\frac{36 + 25 - 16}{12} = 3.75 \\tag{8.2.1}',
      note: 'the foot of the SSS apex: subtract the two arc equations and the height cancels — witness: base 6, radii 5 and 4 give $x = 3.75$',
    },
    {
      kind: 'equation',
      latex: 'h = \\sqrt{AB^2 - x^2} = \\sqrt{25 - 14.0625} = \\sqrt{10.9375} = 3.3071890 \\tag{8.2.2}',
      note: 'the height of the SSS apex: one Pythagoras on the private right triangle — the mirror twin carries the same height with a minus sign',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the SSS two-arc construction. Base BC = 6 from B(0, 0) to C(6, 0); the arc r_B = 5 from B and the arc r_C = 4 from C cross at the apex A(3.75, 3.3071890) above the base and at its mirror A′(3.75, −3.3071890) below. The gate |5 − 4| < 6 < 9 admits the construction; the mirror pair is one triangle up to reflection.',
      svg: geo82SSSArcs(
        'A horizontal base from B at the origin to C at 6; the amber arc of radius 5 centred at B and the plum arc of radius 4 centred at C cross at the apex A above the base with the dashed height to x = 3.75, and dashed faint mirror arcs cross at A prime below the base in a shaded reflection.',
        'The upper triangle BAC is shaded plum with the apex labelled by its coordinates; the lower mirror triangle is shaded amber with dashed edges; double ticks mark the equal halves of the base, and the annotation column prints the gate, the foot 3.75 and the height 3.3071890.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the SSS script run end to end: base 6, sides 5 and 4',
      steps: [
        'Sol. Given: $BC = 6$, $AB = 5$, $AC = 4$. Gate: $|5 - 4| = 1 < 6 < 9 = 5 + 4$ — the arcs will meet, so the construction is legal.',
        'Draw the base $BC = 6$; open the compass to 5 and swing the arc centred at $B$; open to 4 and swing the arc centred at $C$.',
        'The arcs cross at $A = (3.75, 3.3071890)$ above the base — check: $|AB| = \\sqrt{3.75^2 + 3.3071890^2} = \\sqrt{10.9375 + 14.0625} = 5$ and $|AC| = \\sqrt{2.25^2 + 3.3071890^2} = \\sqrt{5.0625 + 10.9375} = 4$.',
        'So, the triangle is fixed: join $A$ to $B$ and $C$. The mirror crossing below gives the reflected twin — the SAME triangle, flipped.',
        'Hence the SSS construction yields apex $(3.75, 3.3071890)$, height $\\sqrt{10.9375}$, unique up to mirror — every printed digit engine-checked.',
      ],
      answer: 'apex (3.75, 3.3071890); height √10.9375 = 3.3071890; one triangle up to mirror.',
      figures: [
        {
          caption: 'Illustration 2 on the figure: the two arcs r = 5 and r = 4 over base 6 meeting at A(3.75, 3.3071890), with the dashed height and the private 3.75-3.3072-5 right triangle.',
          svg: geo82MiniSSS(
            'A small plate of the SSS construction: base from B to C of length 6, the arc of radius 5 from B and the arc of radius 4 from C crossing at the apex A with a dashed height of 3.3071890 down to the foot.',
            'The shaded triangle BAC sits over the base with both construction arcs drawn dashed beyond the apex, and the height drops to the foot at 3.75.',
          ),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The inequality gate: where the arcs cannot meet',
      text: 'The square root in the apex machine refuses to run when $r_B^2 - x^2 < 0$, and the geometry behind that refusal is the triangle inequality: the arcs of radii $r_B$ and $r_C$ meet iff $|r_B - r_C| < BC < r_B + r_C$. Push the base to $BC = 10$ with the same radii 5 and 4: then $10 > 9 = 5 + 4$, the arcs pass each other by on parallel tracks and NEVER cross — there is no triangle, and the machine\u2019s $h$ comes out not-a-number, the algebra\u2019s way of agreeing with the compass. Pull the base to exactly $BC = 9$: the arcs touch at ONE point ON the line — the \u201ctriangle\u201d has zero height, a degenerate segment. And squeeze the base below $|r_B - r_C| = 1$ and one arc hides entirely inside the other. The gate is not pedantry: it is the exact boundary between constructible and impossible, and Exercise 12 walks it in full.',
    },
    {
      kind: 'para',
      text: 'The SAS register runs ray-first, arc-second. Given the base $BC = 6$, the side $AB = 5$ and the included angle $\\angle B = 50^\\circ$: draw the base, then raise the ray from $B$ at $50^\\circ$ (in honest compass work a $50^\\circ$ angle arrives on the paper protractor-drawn or pre-given — the compass-constructible angles are the dyadic relatives of $60^\\circ$; the register does not care how the angle got there). Then open the compass to 5 and cut the ray: the cut is the apex. In coordinates the cut is forced: apex $= B + 5 \\cdot (\\cos 50^\\circ, \\sin 50^\\circ) = (3.2139380, 3.8302222)$ — pinned to seven decimals. The re-measure check closes the loop: the third side, computed from the distance formula or the law of cosines ($AC^2 = 5^2 + 6^2 - 2 \\cdot 5 \\cdot 6 \\cdot \\cos 50^\\circ = 61 - 38.5672566 = 22.4327434$), comes to $AC = 4.7363217$ — and feeding $(3.2139380, 3.8302222)$ back into $|A - C|$ returns the same number, which is what \u201cthe apex is where the arc cuts the ray\u201d means numerically.',
    },
    {
      kind: 'para',
      text: 'The ASA register runs ray-and-ray, and the sine engine prices it. Given the base $BC = 6$ with $\\angle B = 50^\\circ$ and $\\angle C = 60^\\circ$: draw the base, raise the $50^\\circ$ ray at $B$, and raise the ray at $C$ making $60^\\circ$ with the base — which points at $180^\\circ - 60^\\circ = 120^\\circ$. The rays cross at the apex, and the third angle needs no construction at all: $\\angle A = 180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$. The sine rule then prices both unknown sides in one breath: $AB = 6 \\cdot \\tfrac{\\sin 60^\\circ}{\\sin 70^\\circ} = 5.5296299$ and $AC = 6 \\cdot \\tfrac{\\sin 50^\\circ}{\\sin 70^\\circ} = 4.8912448$, with the apex at $A = AB \\cdot (\\cos 50^\\circ, \\sin 50^\\circ) = (3.5543776, 4.2359423)$ — every figure re-derived by the engine from the raw ray crossing, so the sine engine and the compass agree digit for digit.',
    },
    {
      kind: 'equation',
      latex: 'AB = BC \\cdot \\frac{\\sin \\angle C}{\\sin \\angle A} = 6 \\cdot \\frac{\\sin 60^\\circ}{\\sin 70^\\circ} = 5.5296299 \\tag{8.2.3}',
      note: 'the ASA sine engine: the base over the sine of the opposite angle sets the exchange rate — the same engine returns $AC = 4.8912448$',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the ASA script and its sine-engine check',
      steps: [
        'Sol. Given: $BC = 6$, $\\angle B = 50^\\circ$, $\\angle C = 60^\\circ$. The third angle is forced: $\\angle A = 180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$.',
        'Now, the rays: from $B$ at $50^\\circ$ above the base; from $C$ at $120^\\circ$ (the $60^\\circ$ base angle seen from inside). They cross at the apex $A$.',
        'So, price the sides by the sine engine: $AB = 6 \\cdot \\tfrac{\\sin 60^\\circ}{\\sin 70^\\circ} = 5.5296299$, and $AC = 6 \\cdot \\tfrac{\\sin 50^\\circ}{\\sin 70^\\circ} = 4.8912448$.',
        'Check by re-measuring: the apex sits at $A = (3.5543776, 4.2359423)$, and $|A - B| = \\sqrt{3.5543776^2 + 4.2359423^2} = 5.5296299$ — the engine confirms the sine rule to the last printed digit.',
        'Hence $AB = 5.5296299$, $AC = 4.8912448$, apex $(3.5543776, 4.2359423)$ — the ASA register, constructed and priced.',
      ],
      answer: 'AB = 5.5296299; AC = 4.8912448; apex (3.5543776, 4.2359423).',
      figures: [
        {
          caption: 'Illustration 3 on the figure: the two rays at 50° and 120° over base 6 crossing at A(3.5544, 4.2359), with the sine-engine length AB = 5.5296299 printed beneath.',
          svg: geo82MiniASA(
            'A small plate of the ASA construction: base from B to C of length 6, the dashed ray at 50 degrees from B and the dashed ray at 120 degrees from C crossing at the apex A above the base.',
            'The shaded triangle carries red angle marks at both base ends, and the caption line prints the sine-engine price of side AB.',
          ),
        },
      ],
    },
    {
      kind: 'para',
      text: 'The RHS register is the right-angle family\u2019s whole story: given the right angle, the HYPOTENUSE and one side, the triangle is forced — and the right angle itself comes free of any protractor, because Section 3\u2019s I.11 builds it with three arcs. Script: draw the given side $BC = 3$ on the base; erect the perpendicular at $B$ by the 60° + 60° walk; open the compass to the hypotenuse 5 and swing the arc centred at $C$ — it cuts the perpendicular ray at the apex $A$, and the triangle $ABC$ is right-angled at $B$ with $AB = \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4$: the 3-4-5 triangle, constructed rather than remembered. The arc\u2019s honesty condition deserves its own sentence: the perpendicular ray from $B$ has its closest point to $C$ at exactly $BC = 3$ (that is what perpendicular MEANS — shortest distance), and distances along the ray grow from 3 upward, so the radius-5 arc meets the ray in exactly one point IFF the hypotenuse exceeds the side, $5 > 3$. Give hypotenuse 3 and side 5 and the arc never reaches the ray — the register refuses the job, exactly as the congruence lesson promised.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the register plate. Three panels, one discipline. SAS: base 6, ray at 50°, arc of radius 5 — apex (3.2139, 3.8302). ASA: base 6, rays at 50° and 120° — apex (3.5544, 4.2359), AB = 5.5296299. RHS: side 3, the I.11 perpendicular at B, the hypotenuse arc of radius 5 from C — apex at leg 4.',
      svg: geo82RegisterPlate(
        'Three small construction panels side by side: SAS with the 50 degree ray and cutting arc, ASA with two crossing dashed rays, and RHS with a perpendicular at B and the hypotenuse arc from C, each panel shading its triangle and labelling the apex.',
        'The SAS panel shows the double red arc at B and the resulting triangle; the ASA panel shows two dashed rays crossing at the apex with red angle marks at both base ends; the RHS panel shows the amber hypotenuse arc cutting the vertical perpendicular, with the right angle marked at B.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 5. the perimeter-and-angles classic                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The perimeter-and-angles classic: the double triangle' },
    {
      kind: 'para',
      text: 'Here is the examination classic that defeats every naive script: construct a triangle whose PERIMETER is 12 and whose angles are $60^\\circ$, $40^\\circ$ and $80^\\circ$. The difficulty is structural — no side is given, so there is no base to draw and no arc to swing; the three given angles live at three different vertices that do not exist yet. The classic solves it with one beautiful inversion: build a BIGGER triangle that carries the perimeter as its base, then bisect the big triangle\u2019s sloping sides back down onto that base. The big triangle is called the double triangle, and its base-end angles are the HALVES of the target\u2019s base angles — the whole trick lives in that halving, and the justification (Exercise 15) is two isosceles triangles deep. The script:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Draw the base segment $PQ = 12$ — the whole perimeter laid out straight, endpoints $P = (0, 0)$ and $Q = (12, 0)$.',
        'At $P$ raise the ray at $30^\\circ$ — HALF the target\u2019s $60^\\circ$ base angle; at $Q$ raise the ray at $40^\\circ$ — HALF the target\u2019s $80^\\circ$. Let the rays meet at $R$: the double triangle $PRQ$ has base angles $30^\\circ$ and $40^\\circ$, apex $\\angle PRQ = 180^\\circ - 30^\\circ - 40^\\circ = 110^\\circ$, and sides $PR = 8.2084834$, $QR = 6.3850666$ (the sine engine against $\\angle R = 110^\\circ$).',
        'Bisect the segment $PR$ with the perpendicular bisector of Section 1, and let it meet $PQ$ at $B$; bisect $RQ$ the same way, meeting $PQ$ at $C$. The bisector hands over $PB = RB$ and $CQ = RC$ — equal by construction, which is the entire engine.',
        'Join $R$ to $B$ and $C$: the triangle $RBC$ is the answer, with $B = (4.7391701, 0)$ and $C = (7.8324437, 0)$.',
        'Re-measure everything: $\\angle RBC = 60^\\circ$ and $\\angle RCB = 80^\\circ$ (the base angles recovered), $\\angle BRC = 40^\\circ$ (the apex), and $PB + BC + CQ = 12$ exactly — the perimeter, kept honest.',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the double-triangle trick. On the perimeter laid flat as PQ = 12, the half-angle rays at 30° (from P) and 40° (from Q) meet at R, giving the double triangle with apex 110° = 30° + 40° + 40°. The perpendicular bisectors of PR and QR cut the base at B(4.7391701, 0) and C(7.8324437, 0), and the shaded triangle RBC carries the target angles 60°, 80°, 40° with the perimeter PB + BC + CQ = 12.',
      svg: geo82DoubleTriangle(
        'A long base segment P to Q of length 12; a ray at 30 degrees from P and a ray at 40 degrees from Q meet at the apex R of a tall light triangle; the two green dashed perpendicular bisectors of the sloping sides drop to the base at B and C, and the small filled triangle RBC inside carries the target angles.',
        'The double triangle PRQ is lightly shaded with its 110 degree apex split by red arcs into 30, 40 and 40; the inner target triangle RBC is shaded amber with orange angle marks 60 at B and 80 at C; the annotation column prints the sine-engine side lengths and the bisector equalities.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the classic worked: perimeter 12, angles 60°, 40°, 80°',
      steps: [
        'Sol. The perimeter is $12$ and the target angles are $60^\\circ$, $40^\\circ$, $80^\\circ$. No side is given, so lay the perimeter flat: $PQ = 12$.',
        'Now, the half-angle rays: at $P$ raise $30^\\circ$ (half of 60°), at $Q$ raise $40^\\circ$ (half of 80°). They meet at $R = (7.1087552, 4.1042417)$, with $PR = 8.2084834$, $QR = 6.3850666$ and apex $\\angle PRQ = 110^\\circ$.',
        'So, bisect back: the perpendicular bisector of $PR$ meets $PQ$ at $B = (4.7391701, 0)$ with $PB = RB$; the perpendicular bisector of $RQ$ meets $PQ$ at $C = (7.8324437, 0)$ with $CQ = RC$.',
        'Check the recovery: $\\triangle PBR$ is isosceles ($PB = RB$), so the exterior angle at $B$ is $30^\\circ + 30^\\circ = 60^\\circ$; likewise the exterior at $C$ is $40^\\circ + 40^\\circ = 80^\\circ$; and $\\angle BRC = 180^\\circ - 60^\\circ - 80^\\circ = 40^\\circ$.',
        'Hence triangle $RBC$ has angles $60^\\circ$, $80^\\circ$, $40^\\circ$ and perimeter $PB + BC + CQ = 12$ exactly — the classic delivered, with the recovered base angles summing to $60 + 80 = 140$.',
      ],
      answer: 'triangle RBC: angles 60°, 80°, 40°; perimeter exactly 12; B = (4.7391701, 0), C = (7.8324437, 0).',
    },
    {
      kind: 'para',
      text: 'Why the halving is the whole trick: the bisector\u2019s gift $PB = RB$ makes $\\triangle PBR$ ISOSCELES, so its base angles match — $\\angle BPR = \\angle BRP = 30^\\circ$ — and the exterior angle of that pair at $B$ (outside the small triangle, inside the target) is their sum, $60^\\circ$. The half-angle at $P$ has doubled itself back into the full target angle, purely because the bisector made two sides equal. The same doubling runs at $Q$ for the $80^\\circ$, and the leftover angle at $R$ inside the target triangle is $180^\\circ - 60^\\circ - 80^\\circ = 40^\\circ$ — the third target angle, unconstructed, arrived by subtraction. Notice also where the apex\u2019s $110^\\circ$ went: $30^\\circ + 40^\\circ$ of it is spent on the two aisle halves flanking the target triangle, and $40^\\circ$ remains as the target\u2019s own apex. Exercise 15 writes the full justification out; the examination version asks for exactly the two isosceles sentences plus the perimeter sum, each worth its own mark.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the verification habit and the exam corner                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The verification habit and the examination corner' },
    {
      kind: 'para',
      text: 'Every triangle this lesson built is checkable, and that is not a slogan — it is the marking scheme. A construction that cannot be re-measured against its givens is a drawing, not a solution; one that can is a SOLUTION, and the difference is worth real marks. The habit costs thirty seconds: after the compass stops, verify every given against the finished figure. The tour below is the whole lesson compressed into six checks — run them in order and no register can lie to you:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Perpendicular bisector: fold the mental page — or measure — A to the line equals B to the line at TWO points of the drawn bisector, and the right angle at the midpoint. Witness: on x = 4, every point carries $\\sqrt{16 + y^2}$ both ways.',
        'Angle bisector: drop the perpendiculars from any interior point of the drawn ray to the two sides; the two drops must read equal (the AAS/HL theorem of Section 2).',
        'I.11: the erected line must meet the marking arc\u2019s two line-points at $60^\\circ + 30^\\circ = 90^\\circ$ — measure the 90 at C, and the two equilateral 60s while the arcs are still visible.',
        'SSS: re-measure all three sides against the givens — on the witness, the apex must sit at $(3.75, 3.3071890)$ over base 6, giving $|AB| = 5$ and $|AC| = 4$ to the last printed digit.',
        'SAS and ASA: re-measure the given side(s), the given angle(s), and the COMPUTED side: $AB = 5.5296299$ must come off the ruler for the ASA witness, apex $(3.5543776, 4.2359423)$.',
        'RHS and the double triangle: the right angle reads 90 at B; the recovered triangle reads $60^\\circ$, $80^\\circ$, $40^\\circ$ and its three pieces tile $PQ = 12$ exactly.',
      ],
    },
    {
      kind: 'para',
      text: 'The examination corner, for the CBSE-style constructions paper, runs on a fixed economy: the construction itself carries one mark, the NAMING of every constructed point and line carries one, and the JUSTIFICATION — the why for each move, in SSS/SAS/AAS/HL/rhombus-diagonal language — carries the rest. That split tells you exactly how to write: full arcs (not ticks pretending to be arcs), every crossing lettered as you go, and one sentence per move tying it to a named theorem. The three killers of marks are all avoidable: arcs sketched so faintly the examiner cannot see the compass did the work; conclusions asserted (\u201cthen CD bisects AB\u201d) without the SSS or CPCT sentence that earns them; and angles built by protractor where the question demanded compass — the 60° family comes from equilateral triangles, the 30° and 45° and 90° from bisections and the I.11 walk, and everything else must be honestly labelled as given.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style marking scheme, restated as a checklist',
      text: 'For each construction item (SSS, SAS, ASA, RHS, bisection, perpendicular, the perimeter classic): (1) draw the full construction arcs and letter every crossing — construction mark; (2) name the answer object explicitly (\u201cthe required triangle is $RBC$\u201d) — naming mark; (3) write the justification chain, one theorem per move: the rhombus diagonal theorem for bisections, SAS/SSS for the equidistance loci, the equilateral 60s and the SSS halving for I.11, the diagonal theorem again for I.12, the gate and the apex machine for SSS, the sine engine for ASA, the closest-point argument for RHS, and the two isosceles sentences plus the perimeter sum for the double triangle — justification marks. A construction without its justification is half an answer; the engine\u2019s re-measurement habit is how you know the other half is true.',
    },
    {
      kind: 'para',
      text: 'Where does this sit in the chapter? Lesson 8.1 gave the discipline; this lesson gave the standard repertoire — every construction an examiner can ask, each reduced to one machine and one proof pattern. The next lesson (8.3) leans on today\u2019s perpendiculars and bisectors to construct tangents and similar figures by compass, and the chapter\u2019s later lessons will call for the standard triangles constantly, as the private engines inside bigger figures. Keep the register table and the apex machine warm: they are the vocabulary with which the rest of the constructions chapter is spoken.',
    },

    /* -------------------------------------------------------------- */
    /* 7. collected law: formula cards                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Collected law: the formula cards' },
    {
      kind: 'para',
      text: 'Five cards collect the lesson for the revision sheet. The first is the SSS apex machine — the two-arc crossing turned into coordinates. The second and third are the register engines for ASA and SAS. The fourth is the gate that decides, before the compass opens, whether the arcs can meet at all. The fifth is the pair of locus equivalences that every bisection theorem in the lesson hangs from.',
    },
    {
      kind: 'formula',
      name: 'The SSS apex machine',
      latex: 'x = \\frac{BC^2 + AB^2 - AC^2}{2\\,BC} \\;\\; \\text{and} \\;\\; h = \\sqrt{AB^2 - x^2}',
      note: 'the two-arc crossing pinned in coordinates — witnesses: base 6 with radii 5, 4 gives x = 3.75, h = √10.9375 = 3.3071890; the 5-5-8 triangle gives x = 4, h = 3; the mirror apex carries −h',
    },
    {
      kind: 'formula',
      name: 'The ASA sine engine',
      latex: 'AB = BC \\cdot \\frac{\\sin \\angle C}{\\sin \\angle A}',
      note: 'the base over the sine of its opposite angle sets the exchange rate — witness: base 6, angles 50° and 60° give AB = 6·sin60°/sin70° = 5.5296299 and AC = 6·sin50°/sin70° = 4.8912448, apex (3.5543776, 4.2359423)',
    },
    {
      kind: 'formula',
      name: 'The SAS ray-arc apex',
      latex: 'A = B + AB \\cdot (\\cos \\angle B, \\; \\sin \\angle B)',
      note: 'the arc cuts the raised ray where the cosine and sine put it — witness: base 6, angle 50°, side 5 give apex (3.2139380, 3.8302222), and the law of cosines agrees: AC = 4.7363217',
    },
    {
      kind: 'formula',
      name: 'The triangle-inequality gate',
      latex: '|r_B - r_C| < BC < r_B + r_C',
      note: 'the SSS arcs meet iff the base sits strictly between the radius gap and the radius sum — radii 5 and 4: base 6 legal, base 9 degenerate (h = 0 on the line), base 10 impossible (nowhere to meet)',
    },
    {
      kind: 'formula',
      name: 'The two loci, both directions',
      latex: '|PA| = |PB| \\iff P \\in \\text{perp bis of } AB; \\quad d(P, OA) = d(P, OB) \\iff P \\text{ on bis of } \\angle AOB',
      note: 'endpoints versus SIDES: SAS/AAS forward, SSS/HL back — the witness sweep on x = 4 runs √65 = 8.0622577, √17.69 = 4.2059482, 4, √20.84 = 4.5650849, √97 = 9.8488578, each distance paid twice',
    },

    /* -------------------------------------------------------------- */
    /* 8. the working vocabulary                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The working vocabulary' },
    {
      kind: 'terms',
      items: [
        { term: 'perpendicular bisector', def: 'The line through the midpoint of a segment, perpendicular to it — constructed by two equal arcs from the endpoints. It is EXACTLY the locus of points equidistant from the endpoints: forward by SAS, converse by SSS.' },
        { term: 'angle bisector', def: 'The ray splitting an angle into two equal halves — constructed by the marking arc plus two equal arcs (I.9). It is exactly the locus of points equidistant from the two SIDES: forward by AAS, converse by HL.' },
        { term: 'rhombus witness', def: 'The quadrilateral with all four sides equal that the equal-radii arc trick builds as a by-product — the witness rhombus ACBD over AB = 8 with arcs r = 5 has sides 5, 5, 5, 5 and diagonals 8 and 6.' },
        { term: 'diagonal theorem', def: 'In a rhombus the diagonals bisect each other at right angles, and each bisects the angles at its own vertices — proved by SSS then SAS with CPCT; it is the justification engine for I.9, I.10 and I.12.' },
        { term: 'CPCT justification', def: 'Corresponding Parts of Congruent Triangles are Corresponding parts of the other triangle — the sentence that converts a congruence into the needed equality. Examiners award the justification mark for naming the criterion (SSS/SAS/AAS/HL) AND writing the CPCT conclusion.' },
        { term: 'SSS construction', def: 'Triangle from three sides: base drawn, two arcs of the given radii, apex at the crossing. Apex machine: $x = \\tfrac{BC^2 + AB^2 - AC^2}{2\\,BC}$, $h = \\sqrt{AB^2 - x^2}$ — witness (base 6; 5, 4): $(3.75, 3.3071890)$.' },
        { term: 'SAS', def: 'Triangle from two sides and the INCLUDED angle: ray raised at the given angle, arc of the given side length cutting it. Apex witness: $B + 5(\\cos 50^\\circ, \\sin 50^\\circ) = (3.2139380, 3.8302222)$ with $AC = 4.7363217$.' },
        { term: 'ASA', def: 'Triangle from one side and both end angles: two rays raised at the given angles, apex at the crossing. The sine engine prices the sides: base 6 with 50°, 60° gives $AB = 5.5296299$, $AC = 4.8912448$.' },
        { term: 'RHS', def: 'Right angle, Hypotenuse, Side: the right angle built by I.11, the hypotenuse arc swung from the far end of the given side. The arc meets the perpendicular ray exactly once iff hyp > side — witness: hyp 5, side 3, leg 4 (the 3-4-5 triangle).' },
        { term: 'mirror twin', def: 'The second crossing of the SSS arcs, below the base: a reflected copy of the same triangle. SSS determines the triangle UNIQUELY up to this mirror — apexes $(3.75, \\pm 3.3071890)$ over base 6 with radii 5 and 4.' },
        { term: 'the inequality gate', def: '$|r_B - r_C| < BC < r_B + r_C$: the exact condition for the two arcs to meet. Radii 5 and 4 admit base 6, collapse at base 9 (apex on the line, height 0) and fail at base 10 (nowhere to meet).' },
        { term: 'the double triangle', def: 'The bigger triangle built on the perimeter as base, with the HALVES of the target base angles at its ends: bisect its sloping sides back onto the base and the target falls out — perimeter 12 with 60°, 40°, 80° gives $B = (4.7391701, 0)$, $C = (7.8324437, 0)$, angles 60/80/40, perimeter exactly 12.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. quiz (key [4,1,2,3,0] — PINNED)                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A point X satisfies XA = XB, where A and B are the endpoints of a given segment. Which of the following is GUARANTEED?',
          options: [
            'X lies on the segment AB itself, somewhere between A and B',
            'X lies on the perpendicular bisector of AB only if it also lies on AB',
            'X is the midpoint of AB',
            'X lies on the bisector of angle AXB, at distance 5 from both ends',
            'X lies on the perpendicular bisector of AB — the equidistant locus, in the converse direction',
          ],
          answer: 4,
          explain: 'The converse locus theorem of Section 2: a point equidistant from the two endpoints lies ON the perpendicular bisector — proved by joining X to the midpoint M and running SSS on triangles XMA and XMB (XA = XB given, AM = BM, XM shared), then reading the equal supplementary halves as the right angle at M. Option (a) is false in general: equidistant points are plentiful off the segment — every point of the bisector line, above and below. Option (b) invents a membership condition the theorem never states; on the segment, the only equidistant point is the midpoint, which is option (c) — a possible special case, not a guarantee for an arbitrary X. Option (d) confuses the two loci: the bisector of angle AXB is a different line entirely, and the number 5 is imported from nowhere.',
        },
        {
          q: 'In the rhombus ACBD built by arcs of radius 5 over the segment AB = 8 (C above, D below), the diagonal CD —',
          options: [
            'equals AB = 8, since both are diagonals of the same rhombus',
            'measures 6, crosses AB at the midpoint M(4, 0), and is perpendicular to AB — the bisector itself',
            'is parallel to AB and twice as long as the rhombus side',
            'passes through A and B, because all four sides are equal',
            'has length 5, matching the four equal sides',
          ],
          answer: 1,
          explain: 'The rhombus ACBD has sides AC = CB = BD = DA = 5; its diagonals are AB = 8 (horizontal, from (0, 0) to (8, 0)) and CD = 3 − (−3) = 6 (vertical, from (4, 3) to (4, −3)), crossing at M(4, 0) — and the diagonal theorem (SSS then SAS with CPCT) says they bisect each other at right angles. So CD is the perpendicular bisector of AB. Option (a) is the classic slip: the diagonals of a rhombus bisect each other but are equal only in a SQUARE — here 8 ≠ 6. Option (c) is geometrically impossible: the diagonals CROSS, and no line through both C and D can be parallel to AB. Option (d) confuses sides with diagonals — a diagonal connecting A and B would make ACBD degenerate. Option (e) grabs the side length for the diagonal: the sides are 5; the vertical diagonal is the doubled height √(25 − 16)·2 = 6.',
        },
        {
          q: 'With base BC = 6 and arcs of radii r_B = 5 (centred at B) and r_C = 4 (centred at C), the two arcs meet —',
          options: [
            'in infinitely many points, so the triangle is not determined',
            'nowhere, because 5 + 4 = 9 is less than the base 6',
            'at exactly two points, (3.75, 3.3071890) and its mirror (3.75, −3.3071890) — one triangle up to reflection',
            'at exactly one point, since two distinct arcs can never cross twice',
            'only when the two radii are equal',
          ],
          answer: 2,
          explain: 'The apex machine pins the crossing: x = (36 + 25 − 16)/12 = 45/12 = 3.75 and h = √(25 − 3.75²) = √10.9375 = 3.3071890 — and the mirror twin (3.75, −3.3071890) satisfies the same two arc equations, so the arcs cross exactly twice, once on each side of the base. Two crossings, but ONE triangle up to reflection (SSS uniqueness). Option (a) mistakes the situation: two circles (or arcs) meet in at most two points, and the triangle is fully determined. Option (b) inverts the gate arithmetic — 9 > 6, so the base sits INSIDE the legal band |5 − 4| < 6 < 9, and the arcs do meet. Option (c) is wrong as stated: two circles meet in 0, 1 or 2 points; two crossings is the generic case here. Option (e) adds a condition the gate never demands — equal radii give isosceles triangles, but unequal radii 5 and 4 are perfectly legal.',
        },
        {
          q: 'A triangle is built on base BC = 6 with angle B = 50° and angle C = 60°. The side AB comes out as —',
          options: [
            '6·sin50°/sin60° ≈ 5.3060, by pairing each angle with its neighbouring side',
            'exactly 5, since the base is 6 and the largest side cannot exceed it',
            '3.2139, the horizontal coordinate of the apex from the SAS register',
            '6·sin60°/sin70° = 5.5296299 — the sine engine against angle A = 70°',
            '4.8912448, which is AC rather than AB',
          ],
          answer: 3,
          explain: 'The third angle is forced first: ∠A = 180° − 50° − 60° = 70°. Then the sine rule prices AB — the side OPPOSITE ∠C = 60°: AB = 6·sin60°/sin70° = 5.5296299, and the ray crossing confirms it: the apex sits at (3.5543776, 4.2359423), exactly 5.5296299 from B. Option (a) is the neighbour-swap: sin50° pairs with side AC (opposite B), not AB — the wrong pairing gives 5.3060. Option (b) invents a non-rule: no principle bounds a side by the largest given side (here AB = 5.5296 < 6 anyway, but the reason is the sine engine, not a ceiling). Option (c) imports the SAS witness\u2019s apex x-coordinate — a different register, different givens. Option (d) computes the correct side AC = 6·sin50°/sin70° = 4.8912448 and mislabels it AB.',
        },
        {
          q: 'To construct a triangle of perimeter 12 with angles 60°, 40° and 80°, the double triangle on PQ = 12 is raised with base-end angles —',
          options: [
            '30° and 40°, the halves of 60° and 80°; the bisectors of PR and QR then cut off PB = RB and CQ = RC, recovering 60 + 80 = 140 at the base',
            '60° and 80°, the target angles placed directly at the base ends of PQ',
            '40° and 40°, the apex angle halved symmetrically at both ends',
            '90° at each end, perpendicular rays being the easiest to raise',
            '20° and 20°, one third of each base angle, to leave room for the apex',
          ],
          answer: 0,
          explain: 'The trick halves the base angles: rays at 30° from P and 40° from Q meet at R (double apex 110°), the perpendicular bisectors of PR and QR land at B(4.7391701, 0) and C(7.8324437, 0), and the two isosceles triangles PBR and QCR DOUBLE the halves back into the target angles 60° and 80° at the base — which sum to 140, leaving apex ∠BRC = 40°, with PB + BC + CQ = 12 exactly. Option (b) builds the full angles at the base ends: the rays then meet far too steeply, and the isosceles recoveries never fire because no bisection is in play. Option (c) halves the wrong angle — the apex angle belongs at the TOP of the double triangle, and here it is not even given (it arrives as 180 − 30 − 40 = 110). Option (d) constructs perpendiculars, which fixes both base angles at 90° and can never reach 60/80. Option (e) thirds instead of halves: the recovery doubles whatever is at the base ends, so 20° would come back as 40°, not 60°.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. exercises                                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Bisectors, Perpendiculars and the Standard Triangles',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State, straight from the definitions: (i) the locus of points equidistant from two given points; (ii) the locus of points equidistant from the two SIDES of an angle; (iii) the quadrilateral the equal-radii arc trick builds, whose diagonal does the bisecting.',
            solution: [
              'Read each phrase back against Sections 1 and 2 — no construction is needed, only the vocabulary.',
              '(i) The locus of points equidistant from two given points is the perpendicular bisector of the segment joining them — forward by SAS, converse by SSS, both proved in Section 2.',
              '(ii) The locus of points equidistant from the two SIDES of an angle is the bisector of the angle — forward by AAS, converse by HL, distance meaning perpendicular distance.',
              '(iii) The equal-radii trick builds a rhombus — all four sides equal — and the diagonal theorem makes one of its diagonals do the bisecting.',
              'Hence: perpendicular bisector; angle bisector; rhombus.',
            ],
            answer: 'perpendicular bisector; angle bisector; rhombus.',
          },
          {
            q: 'A segment AB = 8 is drawn, and arcs of radius 5 centred at A and at B meet at C on one side. (i) Why is AC = BC = 5 automatic, with no measuring? (ii) Which single further stroke completes the perpendicular bisector, and why is one crossing not enough?',
            solution: [
              '(i) The arc centred at A of radius 5 is exactly the set of points at distance 5 from A, so C, lying on it, has AC = 5 — the compass setting IS the guarantee. Likewise BC = 5 because C lies on the arc centred at B.',
              'The two equalities together say C is equidistant from A and B — one point of the bisector.',
              '(ii) Swing the SAME two arcs on the other side of AB: they meet again at D, equidistant from A and B by the same compass argument.',
              'Then Section 2\u2019s locus theorem finishes it: the equidistant set is ONE line — the perpendicular bisector — and it contains both C and D; so the single stroke CD is the perpendicular bisector.',
              'Why one crossing is not enough: a single point C names only a point of the line, and the line through C perpendicular to AB is not yet located without D (or without re-deriving the perpendicularity). Two points determine the line honestly.',
              'Hence the arcs give the equal distances, and the mirrored pair of crossings CD completes the bisector.',
            ],
            answer: 'AC = BC = 5 by the compass settings; the mirrored arcs give D, and CD is the perpendicular bisector.',
          },
          {
            q: 'In bisecting the 60° angle at O with marking radius 3, the marks land at P(3, 0) and Q(1.5, 2.5980762). Show that PQ = 3, name the triangle OPQ, and state what the two equal-radius arcs from P and Q deliver.',
            solution: [
              'Both marks sit ON the marking arc of radius 3, so OP = OQ = 3 and triangle OPQ is isosceles.',
              'The apex angle is the given 60°, so the base angles share the remaining 120° in equal halves: 60° each. An isosceles triangle with apex 60° is equilateral.',
              'Directly: PQ = 2 · 3 · sin 30° = 6 · 0.5 = 3 — the chord of a 60° arc equals the radius.',
              'So OPQ is equilateral with all three sides 3.',
              'The two arcs of radius 3 from P and Q meet at W with WP = WQ = 3 — the fourth vertex of the rhombus OPWQ, whose diagonal OW bisects the angle into 30° + 30° and crosses PQ at right angles (OW = 3√3 ≈ 5.1961524).',
              'Hence PQ = 3, OPQ equilateral, and the arcs deliver the rhombus vertex W that completes the construction.',
            ],
            answer: 'PQ = 3; OPQ is equilateral; the arcs deliver W, the fourth vertex of rhombus OPWQ.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Construct-and-justify (exam-style): the segment AB = 8 is given, and the arcs of radius 5 meet at C(4, 3) above and D(4, −3) below. Compute all four sides of ACBD, both diagonals, their crossing M, and the right triangle inside; then name the diagonal that bisects AB and justify it in one sentence.',
            solution: [
              'The four sides: AC = √((4−0)² + (3−0)²) = √(16 + 9) = 5; BC = √((4−8)² + 3²) = √(16 + 9) = 5; AD = 5 and BD = 5 by the same arithmetic below the segment. All four sides equal: ACBD is a rhombus.',
              'The diagonals: AB = 8 (horizontal, from (0, 0) to (8, 0)) and CD = 3 − (−3) = 6 (vertical, from (4, 3) to (4, −3)).',
              'The crossing M: the vertical diagonal sits at x = 4 and the horizontal at y = 0, so M = (4, 0).',
              'The right triangle inside: A(0, 0), M(4, 0), C(4, 3) has legs AM = 4 and MC = 3 with hypotenuse AC = 5 — the 3-4-5 witness.',
              'The bisecting diagonal is CD: it joins the two points C and D that are equidistant from A and B, and the locus theorem says the equidistant set is exactly the perpendicular bisector — one sentence, justified.',
              'Hence sides 5, 5, 5, 5; diagonals 8 and 6; M(4, 0); triangle AMC is 3-4-5; CD is the perpendicular bisector.',
            ],
            answer: 'sides 5, 5, 5, 5; diagonals 8 and 6; M(4, 0); AMC is 3-4-5; CD is the perpendicular bisector.',
            figures: [
              {
                caption: 'Exercise 4, solved on the figure: the rhombus ACBD over AB = 8 with arcs r = 5 — sides 5, diagonals 8 and 6 crossing at M(4, 0), the 3-4-5 triangle AMC shaded.',
                svg: geo82SolRhombus('The rhombus construction solved: two dashed arcs of radius 5 over the segment AB of length 8 meet at C above and D below, forming the rhombus with both diagonals drawn, the crossing M marked with a right angle, and the shaded 3-4-5 triangle AMC.'),
              },
            ],
          },
          {
            q: 'P = (3, 4) is given above the x-axis, and the two arcs of radius 5 centred at (0, 0) and (6, 0) both pass through P. Find the foot M of the dropped perpendicular, the length PM, and name the theorem the construction proves.',
            solution: [
              'Check the arcs honestly: |PX₁| = √(3² + 4²) = √(9 + 16) = 5 and |PX₂| = √((3−6)² + 4²) = 5 — P lies on both, as claimed.',
              'The hidden quadrilateral X₁ P X₂ P′ (with P′ = (3, −4), the arcs\u2019 second crossing) has all four sides equal to 5: a rhombus.',
              'By the diagonal theorem its diagonals X₁X₂ and PP′ bisect each other at right angles — so PP′ crosses the x-axis at the midpoint of X₁X₂: M = (3, 0).',
              'The length: PM = 4 (from P(3, 4) straight down to (3, 0)), and PM ⊥ the x-axis — the right angle the diagonal theorem guaranteed.',
              'The theorem proved: the perpendicular from a point to a line is constructible with compass alone, and the foot arrives as a free midpoint. The 3-4-5 triangle under P prices it: legs 3 and 4, hypotenuse 5.',
              'Hence M = (3, 0), PM = 4, PM perpendicular to the line.',
            ],
            answer: 'M(3, 0); PM = 4; PM ⊥ the x-axis — the drop is the rhombus diagonal.',
          },
          {
            q: 'The 60° angle at O is bisected with marking radius 3, giving P(3, 0), Q(1.5, 2.5980762) and W(4.5, 2.5980762). Verify PQ = 3, compute the diagonal OW, and confirm with a dot product that OW ⊥ PQ.',
            solution: [
              'PQ: the distance from (3, 0) to (1.5, 2.5980762) is √(1.5² + 2.5980762²) = √(2.25 + 6.75) = √9 = 3 — the equilateral chord, as promised.',
              'OW: the distance from O(0, 0) to W(4.5, 2.5980762) is √(4.5² + 2.5980762²) = √(20.25 + 6.75) = √27 = 3√3 ≈ 5.1961524.',
              'The directions: PQ runs along (1.5 − 3, 2.5980762 − 0) = (−1.5, 2.5980762); OW runs along (4.5, 2.5980762).',
              'Dot product: (−1.5)(4.5) + (2.5980762)(2.5980762) = −6.75 + 6.75 = 0 — exactly zero, so OW ⊥ PQ.',
              'Hence PQ = 3, OW = 3√3 ≈ 5.1961524, and the bisector crosses the chord at right angles — the rhombus diagonal theorem, verified numerically.',
            ],
            answer: 'PQ = 3; OW = 3√3 ≈ 5.1961524; dot product 0, so OW ⊥ PQ.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Construct-and-justify (exam-style): construct the triangle with sides 5, 5 and 8, and justify the construction. Include the gate check and the apex coordinates.',
            solution: [
              'Gate: with base 8 and equal radii 5, the arcs meet iff |5 − 5| < 8 < 5 + 5, that is 0 < 8 < 10 — legal, and the symmetry of equal radii promises a centred apex.',
              'Draw the base BC = 8; swing the arc of radius 5 centred at B and the arc of radius 5 centred at C; they cross at the apex A above the base (and at the mirror below).',
              'The apex machine with r_B = r_C = 5: x = (8² + 5² − 5²)/(2·8) = 64/16 = 4 — dead centre, as symmetry demands.',
              'The height: h = √(25 − 4²) = √(25 − 16) = 3 — the 3-4-5 witness, now inside the SSS register.',
              'Justification: A = (4, 3) satisfies |AB| = √(16 + 9) = 5 and |AC| = √(16 + 9) = 5, so both given sides are honest, and the third side is the drawn base 8. The only other point on both arcs is the mirror (4, −3) — the same triangle reflected.',
              'Hence the 5-5-8 triangle with apex (4, 3), height 3, unique up to mirror — constructed and justified.',
            ],
            answer: 'apex (4, 3) or (4, −3); height 3; the 5-5-8 triangle, unique up to mirror.',
            figures: [
              {
                caption: 'Exercise 7, solved on the figure: base 8 with equal arcs of radius 5 meeting at the apex (4, 3), height 3 dashed to the foot, mirror twin shaded below.',
                svg: geo82SolIso('The 5-5-8 construction solved: the base from B to C of length 8 with two dashed arcs of radius 5 crossing at the apex A at (4, 3) above and the mirror A prime below, the dashed height of 3 dropping to the centred foot.'),
              },
            ],
          },
          {
            q: 'The SAS register on base BC = 6 with angle B = 50° and AB = 5. Compute the apex coordinates, then verify the third side AC both by the law of cosines and by the distance formula.',
            solution: [
              'The ray from B at 50° carries the apex at distance 5: A = B + 5·(cos 50°, sin 50°).',
              'Numerically: 5·cos 50° = 3.2139380 and 5·sin 50° = 3.8302222, so A = (3.2139380, 3.8302222).',
              'Law of cosines: AC² = AB² + BC² − 2·AB·BC·cos 50° = 25 + 36 − 60·cos 50° = 61 − 38.5672566 = 22.4327434.',
              'So AC = √22.4327434 = 4.7363217.',
              'Distance formula on the apex: |A − C| = √((6 − 3.2139380)² + 3.8302222²) = √(7.7621414 + 14.6706019) = √22.4327434 = 4.7363217 — the same number to the last digit.',
              'Hence apex (3.2139380, 3.8302222) and AC = 4.7363217, verified twice.',
            ],
            answer: 'apex (3.2139380, 3.8302222); AC = 4.7363217 (law of cosines = distance formula).',
          },
          {
            q: 'The ASA register on base BC = 6 with angle B = 50° and angle C = 60°. Run the sine engine for AB and AC, and check the engine against the ray-crossing apex.',
            solution: [
              'The third angle is forced: ∠A = 180° − 50° − 60° = 70°.',
              'Sine engine: AB = 6·sin 60°/sin 70° = 6·0.8660254/0.9396926 = 5.5296299.',
              'Sine engine again: AC = 6·sin 50°/sin 70° = 6·0.7660444/0.9396926 = 4.8912448.',
              'The apex from the crossing: A = AB·(cos 50°, sin 50°) = 5.5296299·(0.6427876, 0.7660444) = (3.5543776, 4.2359423).',
              'Check: |A − C| = √((6 − 3.5543776)² + 4.2359423²) = √(5.9828177 + 17.9432215) = √23.9260392 = 4.8912448 — engine and coordinates agree digit for digit.',
              'Hence AB = 5.5296299, AC = 4.8912448, apex (3.5543776, 4.2359423) — the ASA register, priced and checked.',
            ],
            answer: 'AB = 5.5296299; AC = 4.8912448; apex (3.5543776, 4.2359423).',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Construct-and-justify (exam-style): the RHS build with right angle at B, hypotenuse 5 and side BC = 3. Write the script, find the third side, and prove the hypotenuse arc meets the perpendicular ray exactly once.',
            solution: [
              'Draw the base BC = 3; erect the perpendicular at B by the I.11 walk — marking arc, two equilateral pairs at 60°, the SSS halving into 30° + 30°, and 60° + 30° = 90°.',
              'Open the compass to the hypotenuse 5 and swing the arc centred at C: it cuts the perpendicular ray at the apex A.',
              'The third side: AB = √(AC² − BC²) = √(25 − 9) = √16 = 4 — the 3-4-5 right triangle, constructed rather than remembered.',
              'The meeting proof: the closest point of the perpendicular ray to C is B itself, at distance BC = 3 (perpendicular means shortest distance), and distances along the ray grow continuously from 3 upward.',
              'So the radius-5 arc meets the ray exactly once iff 5 > 3 — and it does, at the unique point A with |CA| = 5. With hypotenuse 3 against side 5 the arc would never reach: the register refuses the job.',
              'Hence AB = 4, the right angle at B honest, the arc meeting unique — the RHS build, justified.',
            ],
            answer: 'AB = 4 (3-4-5); the arc meets the ray exactly once iff hyp 5 > side 3 — the meeting condition.',
            figures: [
              {
                caption: 'Exercise 10, solved on the figure: the RHS build — side 3 on the base, the I.11 perpendicular at B, and the hypotenuse arc of radius 5 from C cutting the ray at A(0, 4).',
                svg: geo82SolRHS('The RHS construction solved: the base carries side BC of length 3, the perpendicular rises at B with a right-angle mark, and the dashed hypotenuse arc of radius 5 centred at C cuts the ray at the apex A at height 4, completing the 3-4-5 triangle.'),
              },
            ],
          },
          {
            q: 'Erect a perpendicular to a line ℓ at a point C on it, using the 60° + 60° walk. Write the construction as numbered moves and justify every step — the examination scheme awards construction 1, naming 1, justification 2.',
            solution: [
              'Move 1 (construction): with centre C and radius r, swing an arc cutting ℓ at E and F — C is the midpoint of EF for free, equal radii cutting equal distances.',
              'Move 2 (construction + naming): with centres E and F and the SAME radius, cut the first arc at G and H above the line. CEG and CFH are equilateral — CE = CG = EG = r and CF = CH = FH = r — so ∠ECG = ∠FCH = 60°.',
              'Move 3 (construction + naming): with centres G and H and one fresh equal radius (over half of GH), swing arcs meeting at K. GK = HK by the equal settings; CG = CH as radii of the first arc.',
              'Justification 1 (SSS + CPCT): triangles CGK and CHK share CK, carry CG = CH and GK = HK — SSS congruent, so CPCT gives ∠GCK = ∠KCH: the 60° between G and H is halved into 30° + 30°.',
              'Justification 2 (angle chase): ∠ECK = ∠ECG + ∠GCK = 60° + 30° = 90° — CK is the perpendicular at C, no protractor anywhere.',
              'Hence CK ⊥ ℓ at C, with the equilateral pairs giving the 60s and SSS giving the halving.',
            ],
            answer: 'CK ⊥ ℓ at C — equilateral pairs give 60°, SSS halves it into 30° + 30°, and 60° + 30° = 90°.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Base BC = 10 is drawn, and arcs of radii r_B = 5 (centred at B) and r_C = 4 (centred at C) are swung, hoping for an SSS apex. (i) Show the arcs cannot meet. (ii) Find the largest base for which the triangle with sides 5, 4 and that base exists. (iii) What happens at base exactly 9?',
            solution: [
              '(i) The gate: the arcs meet iff |r_B − r_C| < BC < r_B + r_C. Here |5 − 4| = 1 is satisfied, but the upper bound fails: BC = 10 > 9 = 5 + 4. The arcs pass each other by — nowhere to meet, no triangle.',
              'The apex machine agrees: x = (100 + 25 − 16)/20 = 109/20 = 5.45, and h = √(25 − 5.45²) = √(25 − 29.7025) = √(−4.7025) — not a number. The algebra and the compass agree.',
              '(ii) The upper bound is the binding one: the triangle with sides 5, 4 and base b exists iff b < 9 (and b > 1). Strictly below 9 — there is no largest legal base, only the boundary value 9 approached but not attained.',
              '(iii) At base exactly 9: the machine gives x = (81 + 25 − 16)/18 = 90/18 = 5 and h = √(25 − 25) = 0. The arcs touch at ONE point ON the base line — the height is zero, the triangle collapses to the segment. Degenerate, and exactly why the gate\u2019s inequalities are strict.',
              'Hence (i) no meeting at base 10; (ii) exists iff 1 < b < 9; (iii) at 9 the apex lands on the line with height 0 — degenerate.',
            ],
            answer: 'no triangle (10 > 9); exists iff 1 < b < 9; at base 9 the height is 0 — degenerate.',
          },
          {
            q: 'Construct (and justify briefly) the triangle with perimeter 9 and angles 60°, 40°, 80°.',
            solution: [
              'Lay the perimeter flat: PQ = 9. Raise the ray at 30° from P (half of 60°) and the ray at 40° from Q (half of 80°); they meet at R.',
              'The engine numbers at this scale: R = (5.3315664, 3.0781813), with PR = 6.1563626 and double apex ∠PRQ = 180° − 30° − 40° = 110°.',
              'Bisect back: the perpendicular bisector of PR meets PQ at B = (3.5543776, 0) — so PB = RB; the perpendicular bisector of RQ meets PQ at C = (5.8743328, 0) — so CQ = RC.',
              'The isosceles recoveries: triangle PBR (PB = RB) doubles the 30° into the exterior angle 60° at B; triangle QCR (CQ = RC) doubles the 40° into 80° at C; and ∠BRC = 180° − 60° − 80° = 40°.',
              'Perimeter check: B and C sit ON PQ, so PB + BC + CQ = 9 exactly — the whole segment, tiled.',
              'Hence triangle RBC has angles 60°, 80°, 40° and perimeter exactly 9 — the classic at scale 9/12, justified by the two isosceles sentences.',
            ],
            answer: 'RBC: angles 60°, 80°, 40°; perimeter exactly 9; B = (3.5543776, 0), C = (5.8743328, 0).',
            figures: [
              {
                caption: 'Exercise 13, solved on the figure: the double triangle at perimeter 9 — rays 30° and 40° meeting at R(5.3316, 3.0782), bisectors landing at B and C, target triangle shaded.',
                svg: geo82SolDouble9('The perimeter-9 classic solved: the base PQ of length 9 with the 30 degree and 40 degree rays meeting at R, the two dashed perpendicular bisectors dropping to B and C on the base, and the small shaded target triangle RBC with its recovered angles.'),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the converse locus theorem in full: if a point X satisfies XA = XB, then X lies on the perpendicular bisector of AB. (Structure: join X to the midpoint M; SSS; supplementary halves; conclude perpendicular — and say why the line XM is THE perpendicular bisector.)',
            solution: [
              'Let M be the midpoint of AB, so AM = BM. Join X to M, and compare triangles XMA and XMB.',
              'Side 1: XA = XB — the given hypothesis, equidistance. Side 2: AM = BM — M is the midpoint by construction. Side 3: XM = XM — shared identity.',
              'Three sides matched in order: triangles XMA and XMB are congruent by SSS.',
              'CPCT: ∠XMA = ∠XMB. The two angles sit adjacent on the straight line AB, so they sum to 180°; equal and supplementary at once, each is 180°/2 = 90°.',
              'So XM ⊥ AB at the midpoint M — and the line through M perpendicular to AB is precisely the perpendicular bisector. Hence X lies on it.',
              'Why THE: the forward direction (SAS, Section 2) fills the whole line with equidistant points and the converse (this proof) admits no others — the equidistant set is exactly that one line, so X, being equidistant, cannot lie anywhere else.',
              'Hence the claim: XA = XB forces X onto the perpendicular bisector.',
            ],
            answer: 'X lies on the perpendicular bisector — SSS then equal supplements give XM ⊥ AB at the midpoint.',
          },
          {
            q: 'Prove that the double-triangle construction recovers the target triangle: with PQ the given perimeter, ∠QPR = ½∠B and ∠PQR = ½∠C of the target, and B, C the feet of the perpendicular bisectors of PR and QR on PQ, show ∠RBC = ∠B, ∠RCB = ∠C, ∠BRC = ∠A, and PB + BC + CQ = PQ.',
            solution: [
              'Setup: B lies on the perpendicular bisector of PR, so PB = RB (Section 2\u2019s theorem — every point of the bisector is equidistant from the two endpoints). Likewise CQ = RC.',
              'Isosceles one: triangle PBR has PB = RB, so its base angles match: ∠BPR = ∠BRP = ½∠B — the base angle at P IS the constructed half-angle. Now ∠RBC is exterior to triangle PBR at B along the line PQ, so it equals the sum of the two remote interior angles: ∠RBC = ∠BPR + ∠BRP = ½∠B + ½∠B = ∠B.',
              'Isosceles two: identically, triangle QCR has CQ = RC with base angles ½∠C, and the exterior angle at C gives ∠RCB = ∠C.',
              'The apex: in triangle RBC the angles sum to 180°, so ∠BRC = 180° − ∠B − ∠C = ∠A, because the target\u2019s angles satisfy ∠A + ∠B + ∠C = 180°.',
              'The perimeter: B and C lie ON the segment PQ, so PB + BC + CQ = PQ = the given perimeter, piece by piece; and the target triangle\u2019s perimeter is RB + BC + RC = PB + CQ + BC — the same sum by the bisector equalities.',
              'Hence ∠RBC = ∠B, ∠RCB = ∠C, ∠BRC = ∠A, and PB + BC + CQ = PQ — the double triangle reconstructs the target for ANY angle list summing to 180°.',
            ],
            answer: '∠RBC = ∠B and ∠RCB = ∠C by the exterior-angle sums over the two isosceles triangles; ∠BRC = ∠A; and PB + BC + CQ = PQ.',
          },
        ] },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

/* ================================================================== */
/* lesson 8.3 — from docs/research/geo-ch08-wip/part-geo803.ts              */
/* ================================================================== */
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
  `<text x="${x}" y="${y}" font-family="${f83}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
  parts.push(geo83Txt(320, 136, 'A (1.8, 2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(321.4, 366.6, 'B (1.8, −2.4)', 12, c83.ink, 'middle'))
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
  parts.push(geo83Txt(454.5, 287.5, 'P (5, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(330, 283, 'M', 12.5, c83.red, 'middle'))
  parts.push(geo83Txt(310, 151, 'A (1.8, 2.4)', 12, c83.green, 'middle'))
  parts.push(geo83Txt(310, 383, 'B (1.8, −2.4)', 12, c83.green, 'middle'))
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
  parts.push(geo83Txt(219.5, 96.2, 'A (1.8, 2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(216.5, 372.3, 'B (1.8, −2.4)', 12, c83.ink, 'middle'))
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
  parts.push(geo83Txt(118, 268, '2.4', 11.5, c83.orange, 'start'))
  parts.push(geo83Txt(200, 262, '3.0', 11.5, c83.orange, 'middle'))
  parts.push(geo83Txt(452, 58, 'k = 3/5 → 1.8, 2.4, 3.0', 11, c83.orange, 'start'))
  parts.push(geo83Txt(320, 388, 'k &lt; 1 builds INSIDE: sides 1.8, 2.4, 3.0; area 2.16 = 6 × 9/25', 12, c83.teal))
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
  parts.push(geo83Txt(249, 390, 'B (1.8, −2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(320.9, 218.0, '36.8698976°', 11, c83.red, 'end'))
  parts.push(geo83Txt(336, 266, '36.8698976°', 11, c83.red, 'end'))
  parts.push(geo83Txt(394, 170, '73.7397953°', 11, c83.orange, 'end'))
  parts.push(geo83Txt(262, 288, '106.2602047°', 11, c83.teal, 'start'))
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
  parts.push(geo83Txt(425.5, 267.4, 'P (5, 0)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(301.2, 284.2, 'M (2.5, 0)', 11.5, c83.red, 'middle'))
  parts.push(geo83Txt(291, 146, 'A (1.8, 2.4)', 12, c83.green, 'middle'))
  parts.push(geo83Txt(296.7, 357.7, 'B (1.8, −2.4)', 12, c83.green, 'middle'))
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
  parts.push(geo83Txt(448, 180, 'C (8, 0)', 11.5, c83.ink, 'start'))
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
  parts.push(geo83Txt(249, 390, 'B (1.8, −2.4)', 12, c83.ink, 'middle'))
  parts.push(geo83Txt(292.7, 252.5, 'OP = 5 (axis)', 11.5, c83.teal, 'middle'))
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

/* ================================================================== */
/* lesson 8.4 — from docs/research/geo-ch08-wip/part-geo804.ts              */
/* ================================================================== */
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
  `<text x="${x}" y="${y}" font-family="${f84}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
  parts.push(geo84Txt(215.8, 297.2, 'AC = 3', 11.5, c84.ink, 'end'))
  parts.push(geo84Txt(396, 330, 'BC = 5', 11.5, c84.ink, 'start'))
  parts.push(geo84Txt(322.6, 446.8, 'inside: tangent to all three sides; around: through all three vertices', 12, c84.teal))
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
  parts.push(geo84Txt(456.1, 247.0, 's = r = 5', 11.5, c84.ink, 'start'))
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
  parts.push(geo84Txt(307.0, 250.0, 'O', 12, c84.red, 'start'))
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
  parts.push(geo84Txt(300.0, 403.0, 's = 5.8778525', 11.5, c84.green))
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
  parts.push(geo84Txt(458.0, 232.6, 'side = 5', 11.5, c84.ink, 'start'))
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

export const chapter8: Chapter = {
  number: 8,
  slug: 'ruler-and-compass-constructions',
  title: 'Ruler-and-Compass Constructions',
    summary:
      'The discipline the rationalized textbook dropped and the classic canon keeps: constructions with unmarked straightedge and collapsing compass — bisectors, perpendiculars, triangles from given parts, tangents to circles, similar figures. Each construction ends with its PROOF that the figure has the required property; the impossible constructions (trisecting a general angle) are named honestly and deferred to the algebra that explains them.',
  status: 'complete',
  lessons: [lessonGeo801, lessonGeo802, lessonGeo803, lessonGeo804],
  plannedLessons: [],
}
