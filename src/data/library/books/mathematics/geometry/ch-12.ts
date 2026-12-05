import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 12 "The Synthesis and the Doorstep" (CLOSED COMPLETE
 * by RUN 147, 2026-12-06 — the maths lane, whole-chapter cadence; WITH IT
 * THE BOOK CLOSES 12/12). The three seats banked by the RUN 146 swarm:
 *
 * 12.1 'Competition Geometry: the Craft' (geo121 — 17,075 words, quiz
 * 31024, 10 body + 4 solution figures; validated v-geo121 80/0: the
 * auxiliary-line census — hypotenuse midpoint/Apollonius, radius-tangent,
 * power of a point, bisector, Ptolemy, the 5-12-13 altitude machine
 * 60/13, the angle-doubling flagship AC²=AB²+AB·BC, Ceva/Menelaus).
 * 12.2 'The Book in One Page: the Theorem Map' (geo122 — 10,885 words,
 * quiz 24130, 6 body + 3 solution figures; validated v-geo122 80/0: the
 * LIVE census recomputed from the shipped ch.1-11 exports — 48 lessons /
 * 504,127 words / 523 terms / 259 formulas / 240 quiz / 720 exercises /
 * 126 edges = 56+67+3, the 11x11 matrix with the ch4 column-sum 23, and
 * the Euclid Book I constants 23/5/5/48 with props 47-48 at the top).
 * 12.3 'The Doorstep: Figures Acquire Addresses' (geo123 — 18,580 words,
 * quiz 04321, 9 body + 4 solution figures; validated v-geo123 74/0: the
 * Descartes address machine — distances 5/5/sqrt(80)/17, midpoints, the
 * shoelace census 0/1/24, section (2,3), centroid 2:1 with AG=sqrt(13),
 * slope 4/3 perp -3/4, the circle (x-3)²+(y+2)²=25 witnesses, and the
 * 1637 historical spine — La Géométrie one of three Discours essays,
 * Fermat's ~1636/1679 priority).
 *
 * The reference ground (v9.2 amendment 9) is banked in
 * docs/research/GEO_CH12_MASTER_PLAN.md + SOURCE_LOG row
 * 'geo-ch12-master-plan' (Evan Chen EGMO; Euclid Elements Book I via
 * Joyce; Descartes 1637 via Britannica/Wikipedia/jerrycards + Fermat).
 * STUDY-NEVER-REPRODUCE absolute: every roster, witness, figure,
 * exercise and quiz item below is OUR OWN, engine-pinned in
 * scripts/verify-book5-ch12.ts (which re-runs the verify-first
 * harnesses against THIS file and closes with the CLOSED BOOK census).
 */
/* ================================================================== */
/* lesson 12.1 — from docs/research/geo-ch12-wip/part-geo121.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* c121 palette + font (BOOK_FORMAT vivid table — the violet-craft     */
/* family, hue-shifted for the synthesis chapter's first lesson)       */
/* ------------------------------------------------------------------ */
const c121 = {
  ink: '#41117a', // primary text — deep craft violet
  mid: '#7a2fd0', // mid violet — structure, triangles, ladders
  teal: '#0f766e', // computed witnesses, secondary structure, chords
  amber: '#a16207', // key angles, pinned values, highlights
  orange: '#c2410c', // auxiliary constructions, dashed guides
  red: '#be123c', // right angles, meeting points, warnings
  green: '#047857', // verdicts, the move that lands, midlines
  panel: '#f1eaff', // violet tinted fill
  panel2: '#fdf3d8', // amber tinted fill
  sep: '#e6d9fb', // light separators, box fills
  faint: '#c9b4ef', // faint arcs, dashed guides, ghost circles
  white: '#ffffff',
  paper: '#faf7ff',
}
const f121 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* geo121 SVG helpers (plain text only — no $, minus is U+2212,        */
/* superscripts are Unicode ² ³, never carets)                         */
/* ------------------------------------------------------------------ */
const geo121Txt = (
  x: number, y: number, s: string,
  size = 13, color = c121.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f121}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="${size >= 14 ? (size / 4).toFixed(1) : '3'}" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo121Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c121.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo121Dot = (x: number, y: number, color = c121.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo121Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo121Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo121Circ = (cx: number, cy: number, r: number, color = c121.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo121RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c121.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.7"/>`

/** arc from screen-angle a1 to a2 degrees (clockwise, y-down screen coords) */
const geo121Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = c121.amber, w = 1.8,
): string => {
  const p = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** craft badge: light disc, dark digit (never smaller than 10.5), colour in the RING */
const geo121Badge = (x: number, y: number, n: number, ring: string, r = 17): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c121.white}" stroke="${ring}" stroke-width="3"/>` +
  geo121Txt(x, y + 4.5, String(n), 13.5, c121.ink, 'middle', '800')

/** svg wrapper: role="img" + <title> + <desc>, plain text only, minus = U+2212 */
const geo121Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — the craft ladder: the eight moves as a numbered    */
/* visual index. Eight rows, each = badge (light disc, dark digit,     */
/* coloured ring) + the move + the instrument it runs + the engine     */
/* witness it will be asked to reproduce in this lesson                */
/* ------------------------------------------------------------------ */
const geo121B1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const rows: Array<{ name: string; tool: string; wit: string; ring: string }> = [
    { name: 'the midpoint of the hypotenuse', tool: 'the circumcentre in disguise — complete the rectangle', wit: '3-4-5: 2.5 from all three vertices', ring: c121.mid },
    { name: 'the radius to the tangent point', tool: 'the right angle you are owed at every tangent', wit: 'OP = 13, r = 5 → PT = 12', ring: c121.teal },
    { name: 'power of a point', tool: 'one number, three registers — secant, chord, tangent', wit: '4·9 = 36 → tangent 6', ring: c121.amber },
    { name: 'the angle bisector', tool: 'a ratio planted on the far side', wit: '8 : 12 → BD = 4, DC = 6', ring: c121.red },
    { name: 'the parallel through a vertex', tool: 'midlines, ratios, the trapezium midline', wit: '(6+14)/2 = 10', ring: c121.green },
    { name: 'the altitude to the hypotenuse', tool: 'three similar right triangles, one machine', wit: 'h = 60/13 = 4.6153846', ring: c121.mid },
    { name: 'the circumcircle move', tool: 'cyclic first, then Ptolemy prices the diagonals', wit: '6·6 + 8·8 = 100 = 10·10', ring: c121.teal },
    { name: 'the angle-doubling flagship', tool: '∠B = 2∠C → a quadratic identity for the sides', wit: 'AC² = AB² + AB·BC', ring: c121.amber },
  ]
  parts.push(geo121Txt(380, 20, 'THE CRAFT LADDER — EIGHT MOVES, EVERY ONE A CONSTRUCTION', 13.5, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(380, 38, 'each rung: the move you ADD · the instrument it runs (its chapter) · the pinned witness it must reproduce', 10.8, c121.teal, 'middle'))
  const y0 = 52, rh = 53
  rows.forEach((row, i) => {
    const y = y0 + i * rh
    if (i % 2 === 0) parts.push(geo121Rect(16, y, 728, rh - 4, c121.panel, 0.55, c121.sep, 1.2))
    parts.push(geo121Badge(46, y + 25, i + 1, row.ring))
    parts.push(geo121Txt(78, y + 21, row.name, 12.5, c121.ink, 'start', '700'))
    parts.push(geo121Txt(78, y + 38, row.tool, 10.8, c121.mid, 'start', '500'))
    parts.push(geo121Txt(738, y + 30, row.wit, 11.5, c121.amber, 'end', '700'))
  })
  parts.push(geo121Txt(380, y0 + 8 * rh + 10, 'the ladder runs the whole lesson: eight stations, eight constructions, one craft', 11, c121.ink, 'middle', '600'))
  return geo121Svg(
    760, y0 + 8 * rh + 22,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — Station 1: the midpoint of the hypotenuse, 3-4-5   */
/* true to scale at u = 60 px: A = (200, 340), B = (380, 340),         */
/* C = (200, 100); M = midpoint of BC = (290, 220); the circumscribed  */
/* circle has centre M and radius 2.5u = 150 px, so MA = MB = MC = 2.5 */
/* ------------------------------------------------------------------ */
const geo121B2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 60
  const A: [number, number] = [200, 340]
  const B: [number, number] = [A[0] + 3 * u, A[1]]
  const C: [number, number] = [A[0], A[1] - 4 * u]
  const M: [number, number] = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2]
  const r = 2.5 * u
  parts.push(geo121Txt(330, 18, 'STATION 1 — THE MIDPOINT OF THE HYPOTENUSE (3-4-5, u = 60 px)', 13, c121.ink, 'middle', '700'))
  // the circumscribed circle: centre M, radius 2.5 — drawn faint FIRST
  parts.push(geo121Circ(M[0], M[1], r, c121.faint, 2.2, '7 6'))
  // the triangle
  parts.push(geo121Poly([A, B, C], c121.panel, 0.5, c121.mid, 2.8))
  // the three radii, each exactly 2.5
  parts.push(geo121Line(M[0], M[1], A[0], A[1], c121.amber, 2.4))
  parts.push(geo121Line(M[0], M[1], B[0], B[1], c121.amber, 2.4))
  parts.push(geo121Line(M[0], M[1], C[0], C[1], c121.amber, 2.4))
  // right angle at A
  parts.push(geo121RA(A[0], A[1], 1, 0, 0, -1, 14, c121.red))
  // vertices and the midpoint
  parts.push(geo121Dot(A[0], A[1], c121.ink, 4.5), geo121Dot(B[0], B[1], c121.ink, 4.5), geo121Dot(C[0], C[1], c121.ink, 4.5))
  parts.push(geo121Dot(M[0], M[1], c121.red, 5.5))
  parts.push(geo121Txt(A[0] - 12, A[1] + 18, 'A (the right angle)', 11.5, c121.ink, 'end', '700'))
  parts.push(geo121Txt(B[0] + 10, B[1] + 18, 'B', 12, c121.ink, 'start', '700'))
  parts.push(geo121Txt(C[0] - 12, C[1] - 8, 'C', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(M[0] + 12, M[1] - 10, 'M — midpoint of BC', 11.5, c121.red, 'start', '700'))
  // side labels
  parts.push(geo121Txt((A[0] + B[0]) / 2, A[1] + 18, 'AB = 3', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(A[0] - 34, (A[1] + C[1]) / 2, 'AC = 4', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt((B[0] + C[0]) / 2 + 44, (B[1] + C[1]) / 2 - 36, 'BC = 5', 11.5, c121.teal, 'middle', '700'))
  // the three 2.5 radii labels
  parts.push(geo121Txt((M[0] + A[0]) / 2 - 8, (M[1] + A[1]) / 2 + 16, 'MA = 2.5', 11, c121.amber, 'end', '700'))
  parts.push(geo121Txt((M[0] + B[0]) / 2 + 8, (M[1] + B[1]) / 2 + 16, 'MB = 2.5', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt((M[0] + C[0]) / 2 + 10, (M[1] + C[1]) / 2, 'MC = 2.5', 11, c121.amber, 'start', '700'))
  // right panel: the engine notes
  parts.push(geo121Txt(600, 88, 'WHAT THE MOVE BUYS', 12, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(600, 112, 'M is equidistant from all three', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 128, 'vertices — it IS the circumcentre,', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 144, 'and the circumradius is half the', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 160, 'hypotenuse: 5/2 = 2.5.', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 188, 'the 6-8-10 twin: M sits 5 from', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(600, 204, 'all three vertices (10/2 = 5).', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(600, 232, 'Apollonius median form:', 10.8, c121.amber, 'start', '600'))
  parts.push(geo121Txt(600, 250, '½√(2a²+2b²−c²)', 12, c121.amber, 'start', '700'))
  parts.push(geo121Txt(600, 268, '= ½√(18+32−25) = ½√25', 10.8, c121.amber, 'start', '500'))
  parts.push(geo121Txt(600, 286, '= 2.5000000 on this witness', 10.8, c121.amber, 'start', '500'))
  parts.push(geo121Txt(600, 316, 'why: reflect A through M to A′;', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(600, 332, 'ABA′C is a rectangle (Lesson 6.1),', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(600, 348, 'so MA = MB = MC = BC/2.', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(330, 386, 'every radius drawn is exactly 150 px = 2.5 × 60 — computed, then drawn; the circle was never staged', 10.5, c121.teal, 'middle'))
  return geo121Svg(
    795, 398,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — Station 2: the radius to the tangent point,        */
/* 5-12-13 true to scale at u = 28 px: O = (170, 230), P = (534, 230), */
/* OP = 364 px = 13; r = 140 px = 5; T = (223.8, 100.8) with           */
/* OT = 140, PT = 336 = 12 — and the foot F of T on OP carries         */
/* OF = 25/13 and TF = 60/13 in units (Station 6 in disguise)          */
/* ------------------------------------------------------------------ */
const geo121B3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 28
  const O: [number, number] = [170, 230]
  const P: [number, number] = [O[0] + 13 * u, O[1]]
  const r = 5 * u
  // tangent point: projection of T onto OP sits at 25/13 from O; height 60/13
  const fx = O[0] + (25 / 13) * u
  const F: [number, number] = [fx, O[1]]
  const T: [number, number] = [fx, O[1] - (60 / 13) * u]
  const T2: [number, number] = [fx, O[1] + (60 / 13) * u]
  parts.push(geo121Txt(380, 18, 'STATION 2 — THE RADIUS TO THE TANGENT POINT (5-12-13, u = 28 px)', 13, c121.ink, 'middle', '700'))
  // the circle and its centre
  parts.push(geo121Circ(O[0], O[1], r, c121.mid, 2.8))
  parts.push(geo121Dot(O[0], O[1], c121.ink, 4.5))
  parts.push(geo121Txt(O[0] - 12, O[1] + 20, 'O (centre)', 11.5, c121.ink, 'end', '700'))
  // the external point and the join
  parts.push(geo121Dot(P[0], P[1], c121.red, 5.5))
  parts.push(geo121Txt(P[0] + 8, P[1] + 20, 'P', 12, c121.red, 'start', '700'))
  parts.push(geo121Line(O[0], O[1], P[0], P[1], c121.ink, 2.4))
  parts.push(geo121Txt((O[0] + P[0]) / 2, O[1] + 18, 'OP = 13', 11.5, c121.ink, 'middle', '700'))
  // the radius to the tangent point (dashed drop from T to F first)
  parts.push(geo121Line(T[0], T[1], F[0], F[1], c121.faint, 1.5, '4 4'))
  parts.push(geo121Line(O[0], O[1], T[0], T[1], c121.teal, 2.8))
  parts.push(geo121Txt((O[0] + T[0]) / 2 - 10, (O[1] + T[1]) / 2, 'r = 5', 11.5, c121.teal, 'end', '700'))
  // the tangent at T, perpendicular to OT, plus the faint twin at T2
  const tl = Math.hypot(P[0] - T[0], P[1] - T[1])
  const ux = (P[0] - T[0]) / tl, uy = (P[1] - T[1]) / tl
  parts.push(geo121Line(T[0] - 80 * ux, T[1] - 80 * uy, T[0] + 150 * ux, T[1] + 150 * uy, c121.green, 2.8))
  parts.push(geo121Line(T2[0] - 80 * ux, T2[1] + 80 * uy, T2[0] + 150 * ux, T2[1] - 150 * uy, c121.green, 1.8, '5 5'))
  parts.push(geo121Line(T2[0], T2[1], P[0], P[1], c121.faint, 1.6, '4 4'))
  parts.push(geo121Line(O[0], O[1], T2[0], T2[1], c121.faint, 1.6, '4 4'))
  // the tangent point, the right angle, and PT
  parts.push(geo121Dot(T[0], T[1], c121.amber, 5))
  parts.push(geo121Txt(T[0] - 12, T[1] - 10, 'T', 12, c121.amber, 'end', '700'))
  parts.push(geo121RA(T[0], T[1], (O[0] - T[0]) / r, (O[1] - T[1]) / r, ux, uy, 13, c121.red))
  parts.push(geo121Line(T[0], T[1], P[0], P[1], c121.green, 2.8))
  parts.push(geo121Txt((T[0] + P[0]) / 2, (T[1] + P[1]) / 2 - 12, 'PT = 12', 11.5, c121.green, 'middle', '700'))
  // the projection foot labels (the 25/13 and 60/13 echo)
  parts.push(geo121Dot(F[0], F[1], c121.faint, 3.5))
  parts.push(geo121Txt(F[0], O[1] + 34, 'OF = 25/13 = 1.9230769', 10.5, c121.teal, 'middle', '600'))
  parts.push(geo121Txt(F[0] - 10, (F[1] + T[1]) / 2 + 22, 'TF = 60/13 = 4.6153846', 10.5, c121.teal, 'end', '600'))
  // right panel: the engine notes
  parts.push(geo121Txt(636, 84, 'THE MOVE, AS A RULE', 12, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(636, 108, 'radius OT ⊥ tangent PT at T —', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(636, 124, 'so triangle OPT is right-angled', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(636, 140, 'at T, and Pythagoras fires:', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(636, 162, 'PT² = 13² − 5² = 169 − 25', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(636, 180, '= 144 → PT = 12 (5-12-13)', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(636, 210, 'the 7-24-25 twin: OP = 25,', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(636, 226, 'r = 7 → PT² = 625 − 49 = 576', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(636, 244, '→ PT = 24.', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(636, 274, 'bonus census: the foot F splits', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(636, 290, 'OP into 25/13 = 1.9230769 and', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(636, 306, '144/13 = 11.0769231 — Station 6\u2019s', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(636, 322, 'fractions live here too.', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(636, 350, 'both tangents from P are equal:', 10.8, c121.green, 'start', '500'))
  parts.push(geo121Txt(636, 366, 'PT = PT′ = 12 (Lesson 7.3).', 10.8, c121.green, 'start', '500'))
  parts.push(geo121Txt(380, 392, 'OP = 364 px = 13 units exactly; the right angle at T is drawn from the computed unit vectors, not eyeballed', 10.5, c121.teal, 'middle'))
  return geo121Svg(
    850, 404,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — Station 3: power of a point, both drawn registers. */
/* Panel 1 (external, u = 34 px): P = (60, 268), O = (281, 268),       */
/* r = 2.5u = 85; the secant through the centre meets at               */
/* A = (196, 268) [PA = 4u] and B = (366, 268) [PB = 9u]; the tangent  */
/* point T = (248.3, 189.5): projection 36u²/6.5u from P, height       */
/* 6u·2.5u/6.5u — PT = 6u = 204 px exactly. Panel 2 (internal,         */
/* u = 15 px): O = (560, 200), r = 8u = 120, P = (500, 200) at OP =    */
/* 4u; the diameter chord splits 4u and 12u; the oblique chord (dir    */
/* (−0.25, 0.96825)) splits 6u = 90 px and 8u = 120 px: 6·8 = 4·12 = 48*/
/* ------------------------------------------------------------------ */
const geo121B4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo121Txt(380, 18, 'STATION 3 — POWER OF A POINT: ONE NUMBER, THREE REGISTERS', 13, c121.ink, 'middle', '700'))
  parts.push(geo121Line(406, 46, 406, 356, c121.faint, 1.4, '3 4'))
  // ---- panel 1: the external point ----
  const u1 = 34
  const P1: [number, number] = [60, 268]
  const O1: [number, number] = [P1[0] + 6.5 * u1, P1[1]]
  const r1 = 2.5 * u1
  const A1: [number, number] = [P1[0] + 4 * u1, P1[1]]
  const B1: [number, number] = [P1[0] + 9 * u1, P1[1]]
  const tproj = (36 / 6.5) * u1
  const tht = ((6 * 2.5) / 6.5) * u1
  const T1: [number, number] = [P1[0] + tproj, P1[1] - tht]
  parts.push(geo121Txt(213, 46, 'REGISTER 1 — P OUTSIDE (u = 34 px)', 11.5, c121.mid, 'middle', '700'))
  parts.push(geo121Circ(O1[0], O1[1], r1, c121.mid, 2.6))
  parts.push(geo121Dot(O1[0], O1[1], c121.ink, 3.5))
  parts.push(geo121Txt(O1[0] + 9, O1[1] + 16, 'O', 11, c121.ink, 'start', '700'))
  // secant P-A-B (through the centre: the diameter secant)
  parts.push(geo121Line(P1[0] - 14, P1[1], B1[0] + 16, P1[1], c121.teal, 2.4))
  parts.push(geo121Dot(P1[0], P1[1], c121.red, 5))
  parts.push(geo121Txt(P1[0] - 4, P1[1] + 22, 'P', 12, c121.red, 'middle', '700'))
  parts.push(geo121Dot(A1[0], A1[1], c121.ink, 4))
  parts.push(geo121Txt(A1[0] - 2, A1[1] - 12, 'A', 11, c121.ink, 'middle', '700'))
  parts.push(geo121Dot(B1[0], B1[1], c121.ink, 4))
  parts.push(geo121Txt(B1[0] + 8, B1[1] - 10, 'B', 11, c121.ink, 'start', '700'))
  parts.push(geo121Txt((P1[0] + A1[0]) / 2, P1[1] - 12, 'PA = 4', 10.8, c121.teal, 'middle', '700'))
  parts.push(geo121Txt((A1[0] + B1[0]) / 2, P1[1] - 12, '(inside 5)', 10.5, c121.faint, 'middle', '500'))
  parts.push(geo121Txt((P1[0] + B1[0]) / 2, P1[1] + 36, 'PB = 9 (the whole secant)', 10.8, c121.teal, 'middle', '700'))
  // the tangent at T and the radius
  const otlen = r1
  const tdx = (O1[0] - T1[0]) / otlen, tdy = (O1[1] - T1[1]) / otlen
  const pl = Math.hypot(P1[0] - T1[0], P1[1] - T1[1])
  const pux = (P1[0] - T1[0]) / pl, puy = (P1[1] - T1[1]) / pl
  parts.push(geo121Line(T1[0] - 62 * pux, T1[1] - 62 * puy, T1[0] + 96 * pux, T1[1] + 96 * puy, c121.green, 2.6))
  parts.push(geo121Line(O1[0], O1[1], T1[0], T1[1], c121.amber, 2.2))
  parts.push(geo121Dot(T1[0], T1[1], c121.green, 5))
  parts.push(geo121Txt(T1[0] - 10, T1[1] - 10, 'T', 11.5, c121.green, 'end', '700'))
  parts.push(geo121RA(T1[0], T1[1], tdx, tdy, pux, puy, 12, c121.red))
  parts.push(geo121Line(T1[0], T1[1], P1[0], P1[1], c121.green, 2.6))
  parts.push(geo121Txt((T1[0] + P1[0]) / 2 - 12, (T1[1] + P1[1]) / 2 - 6, 'PT = 6', 11, c121.green, 'end', '700'))
  parts.push(geo121Txt(213, 336, 'power = 4·9 = 36 → tangent 6', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(213, 354, '(the secant is a diameter here: PO = 6.5, r = 2.5)', 10.5, c121.teal, 'middle'))
  // ---- panel 2: the interior point ----
  const u2 = 15
  const P2: [number, number] = [500, 200]
  const O2: [number, number] = [P2[0] + 4 * u2, P2[1]]
  const r2 = 8 * u2
  const L2: [number, number] = [O2[0] - r2, O2[1]]
  const R2: [number, number] = [O2[0] + r2, O2[1]]
  const vx = -0.25, vy = Math.sqrt(1 - vx * vx)
  const C1: [number, number] = [P2[0] + 6 * u2 * vx, P2[1] + 6 * u2 * vy]
  const C2: [number, number] = [P2[0] - 8 * u2 * vx, P2[1] - 8 * u2 * vy]
  parts.push(geo121Txt(578, 46, 'REGISTER 2 — P INSIDE (u = 15 px)', 11.5, c121.mid, 'middle', '700'))
  parts.push(geo121Circ(O2[0], O2[1], r2, c121.mid, 2.6))
  parts.push(geo121Dot(O2[0], O2[1], c121.ink, 3.5))
  parts.push(geo121Txt(O2[0] + 8, O2[1] + 16, 'O (r = 8)', 10.8, c121.ink, 'start', '700'))
  parts.push(geo121Line(L2[0] - 12, L2[1], R2[0] + 12, R2[1], c121.teal, 2.4))
  parts.push(geo121Line(C2[0] - 16 * -vx, C2[1] - 16 * -vy, C1[0] + 20 * vx, C1[1] + 20 * vy, c121.orange, 2.4))
  parts.push(geo121Dot(P2[0], P2[1], c121.red, 5))
  parts.push(geo121Txt(P2[0] - 8, P2[1] - 12, 'P', 12, c121.red, 'end', '700'))
  parts.push(geo121Dot(L2[0], L2[1], c121.ink, 4), geo121Dot(R2[0], R2[1], c121.ink, 4))
  parts.push(geo121Txt(L2[0] - 6, L2[1] + 18, 'A', 11, c121.ink, 'end', '700'))
  parts.push(geo121Txt(R2[0] + 8, R2[1] + 18, 'B', 11, c121.ink, 'start', '700'))
  parts.push(geo121Txt((L2[0] + P2[0]) / 2, L2[1] - 26, 'PA = 4', 10.8, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(R2[0] + 10, R2[1] + 36, 'PB = 12', 10.8, c121.teal, 'start', '700'))
  parts.push(geo121Dot(C1[0], C1[1], c121.ink, 4), geo121Dot(C2[0], C2[1], c121.ink, 4))
  parts.push(geo121Txt(C1[0] - 8, C1[1] + 14, 'C', 11, c121.ink, 'end', '700'))
  parts.push(geo121Txt(C2[0] + 4, C2[1] - 10, 'D', 11, c121.ink, 'start', '700'))
  parts.push(geo121Txt((P2[0] + C1[0]) / 2 - 14, (P2[1] + C1[1]) / 2 + 12, 'PC = 6', 10.8, c121.orange, 'middle', '700'))
  parts.push(geo121Txt((P2[0] + C2[0]) / 2 + 16, (P2[1] + C2[1]) / 2 - 8, 'PD = 8', 10.8, c121.orange, 'middle', '700'))
  parts.push(geo121Txt(578, 336, 'power = 6·8 = 48 = 4·12', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(578, 354, '(one chord is a diameter: r = 8, OP = 4)', 10.5, c121.teal, 'middle'))
  parts.push(geo121Txt(380, 384, 'register three, tangent-squared, is panel one with the secant removed: 5·20 = 100 → tangent 10 — one number per point, on every line through it', 10.5, c121.ink, 'middle', '600'))
  return geo121Svg(
    760, 396,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — Station 4: the angle bisector plants a ratio.      */
/* Triangle AB = 8, AC = 12, BC = 10 true to scale at u = 28 px:       */
/* B = (150, 310), C = (430, 310); the apex foot sits 1 unit from B    */
/* with height √63·u = 222.2 px, so A = (178, 87.8); the bisector AD   */
/* meets BC at D = (262, 310) with BD = 4u = 112 px, DC = 6u = 168 px  */
/* ------------------------------------------------------------------ */
const geo121B5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 28
  const B: [number, number] = [150, 310]
  const C: [number, number] = [B[0] + 10 * u, B[1]]
  const hA = Math.sqrt(64 - 1) * u
  const A: [number, number] = [B[0] + 1 * u, B[1] - hA]
  const D: [number, number] = [B[0] + 4 * u, B[1]]
  const ang = (P: [number, number], Q: [number, number]): number =>
    (Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180) / Math.PI
  const aAB = ang(A, B), aAC = ang(A, C), aAD = ang(A, D)
  parts.push(geo121Txt(380, 18, 'STATION 4 — THE BISECTOR PLANTS A RATIO (u = 28 px)', 13, c121.ink, 'middle', '700'))
  parts.push(geo121Poly([A, B, C], c121.panel, 0.5, c121.mid, 2.8))
  parts.push(geo121Line(A[0], A[1], D[0], D[1], c121.orange, 2.8))
  // the two half-angle arcs at A
  parts.push(geo121Arc(A[0], A[1], 34, aAD, aAB, c121.amber, 2))
  parts.push(geo121Arc(A[0], A[1], 34, aAC, aAD, c121.amber, 2))
  const mid1 = (aAD + aAB) / 2, mid2 = (aAC + aAD) / 2
  parts.push(geo121Txt(A[0] + 50 * Math.cos((mid1 * Math.PI) / 180), A[1] + 50 * Math.sin((mid1 * Math.PI) / 180), 'α', 12, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(A[0] + 50 * Math.cos((mid2 * Math.PI) / 180), A[1] + 50 * Math.sin((mid2 * Math.PI) / 180), 'α', 12, c121.amber, 'middle', '700'))
  // vertices and the foot
  parts.push(geo121Dot(A[0], A[1], c121.ink, 4.5), geo121Dot(B[0], B[1], c121.ink, 4.5), geo121Dot(C[0], C[1], c121.ink, 4.5))
  parts.push(geo121Dot(D[0], D[1], c121.orange, 5))
  parts.push(geo121Txt(A[0] - 10, A[1] - 10, 'A', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(B[0] - 12, B[1] + 18, 'B', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(C[0] + 12, C[1] + 18, 'C', 12, c121.ink, 'start', '700'))
  parts.push(geo121Txt(D[0], D[1] - 12, 'D', 12, c121.orange, 'middle', '700'))
  // side labels
  parts.push(geo121Txt((A[0] + B[0]) / 2 - 44, (A[1] + B[1]) / 2 + 22, 'AB = 8', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt((A[0] + C[0]) / 2 + 48, (A[1] + C[1]) / 2 + 10, 'AC = 12', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(290, B[1] + 34, 'BC = 10', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(206, B[1] + 34, 'BD = 4', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(346, B[1] + 34, 'DC = 6', 11.5, c121.amber, 'middle', '700'))
  // right panel
  parts.push(geo121Txt(600, 76, 'THE MOVE, AS A RULE', 12, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(600, 100, 'the bisector from A meets BC at', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 116, 'D with BD/DC = AB/AC — the', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 132, 'far side is split in the ratio of', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 148, 'the flanking sides (Lesson 3.6).', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 176, 'here: BD/DC = 8/12 = 2/3, and', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(600, 194, 'BC = 10 splits as BD = 4,', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(600, 212, 'DC = 6 — check: 4 + 6 = 10.', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(600, 240, 'both halves of ∠A carry the same', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(600, 256, 'arc mark α: that equality is the', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(600, 272, 'engine of the whole theorem.', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(600, 300, 'the telescope: for the three', 10.8, c121.green, 'start', '500'))
  parts.push(geo121Txt(600, 316, 'bisectors of one triangle the three', 10.8, c121.green, 'start', '500'))
  parts.push(geo121Txt(600, 332, 'ratios multiply to 1 — Ceva\u2019s', 10.8, c121.green, 'start', '500'))
  parts.push(geo121Txt(600, 348, 'bisector case (Lesson 3.5).', 10.8, c121.green, 'start', '500'))
  parts.push(geo121Txt(290, 366, 'the apex foot lands 1 unit from B and √63 = 7.9372539 units up — computed, then drawn', 10.5, c121.teal, 'middle'))
  return geo121Svg(
    760, 380,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — Station 5: the parallel through a vertex. Panel 1: */
/* the isosceles trapezium, bases AD = 14u and BC = 6u, legs 5u, at    */
/* u = 20 px: A = (60, 260), D = (340, 260), B = (140, 200),           */
/* C = (260, 200); midpoints M1 = (100, 230), M2 = (300, 230) and the  */
/* midline M1M2 = 200 px = 10u = (6+14)/2. Panel 2: the triangle       */
/* midline at u = 20: BC = 10u, midpoints D of AB and E of AC,         */
/* DE = 5u ∥ BC; the doubling construction F = 2E − D builds the       */
/* parallelogram DBCF that proves DE = BC/2                            */
/* ------------------------------------------------------------------ */
const geo121B6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo121Txt(380, 18, 'STATION 5 — THE PARALLEL THROUGH A VERTEX: MIDLINES EVERYWHERE', 13, c121.ink, 'middle', '700'))
  parts.push(geo121Line(372, 44, 372, 300, c121.faint, 1.4, '3 4'))
  // ---- panel 1: the trapezium midline ----
  const u = 20
  const A: [number, number] = [60, 260]
  const D: [number, number] = [A[0] + 14 * u, A[1]]
  const B: [number, number] = [A[0] + 4 * u, A[1] - 3 * u]
  const C: [number, number] = [A[0] + 10 * u, A[1] - 3 * u]
  const M1: [number, number] = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]
  const M2: [number, number] = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2]
  parts.push(geo121Txt(200, 46, 'THE TRAPEZIUM MIDLINE (u = 20 px)', 11.5, c121.mid, 'middle', '700'))
  parts.push(geo121Poly([A, B, C, D], c121.panel, 0.55, c121.mid, 2.6))
  parts.push(geo121Line(M1[0], M1[1], M2[0], M2[1], c121.green, 3))
  parts.push(geo121Dot(M1[0], M1[1], c121.green, 4.5), geo121Dot(M2[0], M2[1], c121.green, 4.5))
  parts.push(geo121Txt(200, A[1] + 20, 'AD = 14', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(200, B[1] - 12, 'BC = 6', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(200, M1[1] - 10, 'midline = 10', 11.5, c121.green, 'middle', '700'))
  parts.push(geo121Txt(88, 244, 'leg = 5', 10.8, c121.mid, 'end', '600'))
  parts.push(geo121Txt(312, 244, 'leg = 5', 10.8, c121.mid, 'start', '600'))
  parts.push(geo121Txt(200, 300, 'midline = (6+14)/2 = 10', 12, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(200, 318, 'join the leg midpoints — the parallel was the whole move', 10.5, c121.ink, 'middle', '500'))
  // ---- panel 2: the triangle midline and its doubling proof ----
  const Bt: [number, number] = [480, 260]
  const Ct: [number, number] = [Bt[0] + 10 * u, Bt[1]]
  const At: [number, number] = [Bt[0] + 5 * u, Bt[1] - 7 * u]
  const Dm: [number, number] = [(At[0] + Bt[0]) / 2, (At[1] + Bt[1]) / 2]
  const Em: [number, number] = [(At[0] + Ct[0]) / 2, (At[1] + Ct[1]) / 2]
  const Fm: [number, number] = [2 * Em[0] - Dm[0], 2 * Em[1] - Dm[1]]
  parts.push(geo121Txt(580, 46, 'THE TRIANGLE MIDLINE AND ITS PROOF', 11.5, c121.mid, 'middle', '700'))
  parts.push(geo121Poly([Dm, Bt, Ct, Fm], c121.sep, 0.6, c121.faint, 1.4, '4 3'))
  parts.push(geo121Poly([At, Bt, Ct], c121.panel, 0.5, c121.mid, 2.6))
  parts.push(geo121Line(Dm[0], Dm[1], Fm[0], Fm[1], c121.green, 1.8, '5 4'))
  parts.push(geo121Line(Dm[0], Dm[1], Em[0], Em[1], c121.green, 3))
  parts.push(geo121Line(Ct[0], Ct[1], Fm[0], Fm[1], c121.orange, 1.8, '5 4'))
  parts.push(geo121Dot(At[0], At[1], c121.ink, 4), geo121Dot(Bt[0], Bt[1], c121.ink, 4), geo121Dot(Ct[0], Ct[1], c121.ink, 4))
  parts.push(geo121Dot(Dm[0], Dm[1], c121.green, 4.5), geo121Dot(Em[0], Em[1], c121.green, 4.5), geo121Dot(Fm[0], Fm[1], c121.orange, 4.5))
  parts.push(geo121Txt(At[0], At[1] - 12, 'A', 11.5, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(Bt[0] - 12, Bt[1] + 18, 'B', 11.5, c121.ink, 'end', '700'))
  parts.push(geo121Txt(Ct[0] + 12, Ct[1] + 18, 'C', 11.5, c121.ink, 'start', '700'))
  parts.push(geo121Txt(Dm[0] - 12, Dm[1] - 4, 'D', 11.5, c121.green, 'end', '700'))
  parts.push(geo121Txt(Em[0] + 12, Em[1] - 6, 'E', 11.5, c121.green, 'start', '700'))
  parts.push(geo121Txt(Fm[0] + 10, Fm[1] - 8, 'F', 11.5, c121.orange, 'start', '700'))
  parts.push(geo121Txt(580, Bt[1] + 20, 'BC = 10', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(580, 178, 'DE = 5, DE ∥ BC', 11.5, c121.green, 'middle', '700'))
  parts.push(geo121Txt(580, 300, 'DE = BC/2, both from the doubling EF = ED:', 11, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(580, 318, 'SAS on AE = EC, ∠AED = ∠CEF, ED = EF', 10.5, c121.ink, 'middle', '500'))
  parts.push(geo121Txt(380, 346, 'one parallel through one vertex, and a trapezium becomes a triangle plus a parallelogram — the ratio you want is the ratio you built', 10.5, c121.teal, 'middle'))
  return geo121Svg(
    760, 358,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — Station 6: the altitude machine on the 5-12-13.    */
/* True to scale at u = 25 px: A = (170, 340), B = (295, 340),         */
/* C = (170, 40); hypotenuse BC = 325 px; the foot H = B + (625/13)·   */
/* unit(B→C) = (276.5, 295.6): BH = 25/13·u, HC = 144/13·u, and        */
/* AH = 60/13·u = 115.4 px — every reading is one AA ratio             */
/* ------------------------------------------------------------------ */
const geo121B7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 25
  const A: [number, number] = [170, 340]
  const B: [number, number] = [A[0] + 5 * u, A[1]]
  const C: [number, number] = [A[0], A[1] - 12 * u]
  const bcLen = 13 * u
  const bcvx = (C[0] - B[0]) / bcLen, bcvy = (C[1] - B[1]) / bcLen
  const H: [number, number] = [B[0] + (625 / 13) * bcvx, B[1] + (625 / 13) * bcvy]
  const ahLen = (60 / 13) * u
  parts.push(geo121Txt(380, 18, 'STATION 6 — THE ALTITUDE MACHINE ON THE 5-12-13 (u = 25 px)', 13, c121.ink, 'middle', '700'))
  // the three similar triangles, shaded
  parts.push(geo121Poly([A, B, H], c121.panel, 0.55, c121.faint, 1.2, '3 3'))
  parts.push(geo121Poly([A, H, C], c121.panel2, 0.5, c121.faint, 1.2, '3 3'))
  parts.push(geo121Poly([A, B, C], c121.panel, 0, c121.mid, 2.8))
  parts.push(geo121Line(A[0], A[1], H[0], H[1], c121.orange, 2.8))
  // right angles at A and at H
  parts.push(geo121RA(A[0], A[1], 1, 0, 0, -1, 13, c121.red))
  const hax = (A[0] - H[0]) / ahLen, hay = (A[1] - H[1]) / ahLen
  const hcLen = (144 / 13) * u
  const hcx = (C[0] - H[0]) / hcLen, hcy = (C[1] - H[1]) / hcLen
  parts.push(geo121RA(H[0], H[1], hax, hay, hcx, hcy, 11, c121.red))
  // vertices and foot
  parts.push(geo121Dot(A[0], A[1], c121.ink, 4.5), geo121Dot(B[0], B[1], c121.ink, 4.5), geo121Dot(C[0], C[1], c121.ink, 4.5))
  parts.push(geo121Dot(H[0], H[1], c121.orange, 5))
  parts.push(geo121Txt(A[0] - 12, A[1] + 18, 'A', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(B[0] + 12, B[1] + 18, 'B', 12, c121.ink, 'start', '700'))
  parts.push(geo121Txt(C[0] - 12, C[1] - 8, 'C', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(H[0] + 12, H[1] + 4, 'H', 12, c121.orange, 'start', '700'))
  // segment labels
  parts.push(geo121Txt(232, A[1] + 20, 'AB = 5', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(A[0] - 36, (A[1] + C[1]) / 2, 'AC = 12', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(258, 172, 'BC = 13', 11.5, c121.teal, 'start', '700'))
  parts.push(geo121Txt(320, 330, 'BH = 25/13', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(238, 148, 'HC = 144/13', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(150, 332, 'AH = 60/13', 11, c121.orange, 'end', '700'))
  // right panel: the machine\u2019s readings
  parts.push(geo121Txt(600, 76, 'THE MACHINE, FOUR READINGS', 12, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(600, 100, 'each leg squared = its near', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 116, 'segment × the hypotenuse:', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 136, 'AB² = (25/13)·13 = 25 ✓', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(600, 154, 'AC² = (144/13)·13 = 144 ✓', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(600, 182, 'the altitude is the geometric mean:', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 200, 'AH² = (25/13)·(144/13) = 3600/169', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(600, 218, '— and (60/13)² = 3600/169 ✓', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(600, 246, 'the height from the legs (areas, 9.1):', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 264, 'AH = AB·AC/BC = 60/13 = 4.6153846', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(600, 292, 'the segments tile the hypotenuse:', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 310, '25/13 + 144/13 = 169/13 = 13 ✓', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(600, 338, '25/13 = 1.9230769 and 144/13 =', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(600, 354, '11.0769231 — the SHORT leg owns', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(600, 370, 'the SHORT segment, always.', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(240, 388, 'one dropped segment, three similar right triangles (ABH ~ ACH ~ ABC), four equations', 10.5, c121.ink, 'middle', '600'))
  return geo121Svg(
    815, 398,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B8 — Station 7: the circumcircle move, Ptolemy\u2019s    */
/* rectangle. Panel 1 (u = 32): the 6-by-8 rectangle inscribed in its  */
/* circumcircle, centre (250, 210), R = 5u = 160; diagonals 10u = 320. */
/* Ptolemy: AC·BD = AB·CD + BC·DA = 6·6 + 8·8 = 100 = 10·10. Panel 2   */
/* (u = 30): the square of side 5u = 150, circumradius 5√2/2·u =       */
/* 106.07, diagonal 5√2 = 7.0710678 — Ptolemy\u2019s d² = 5·5 + 5·5 = 50 */
/* ------------------------------------------------------------------ */
const geo121B8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo121Txt(380, 18, 'STATION 7 — THE CIRCUMCIRCLE MOVE: CYCLIC FIRST, THEN PTOLEMY', 13, c121.ink, 'middle', '700'))
  parts.push(geo121Line(430, 44, 430, 360, c121.faint, 1.4, '3 4'))
  // ---- panel 1: the 6-by-8 rectangle ----
  const u1 = 32
  const R1 = 5 * u1
  const O1: [number, number] = [250, 210]
  const A: [number, number] = [O1[0] - 3 * u1, O1[1] + 4 * u1]
  const B: [number, number] = [O1[0] + 3 * u1, O1[1] + 4 * u1]
  const C: [number, number] = [O1[0] + 3 * u1, O1[1] - 4 * u1]
  const D: [number, number] = [O1[0] - 3 * u1, O1[1] - 4 * u1]
  parts.push(geo121Txt(250, 42, 'THE 6-BY-8 RECTANGLE (u = 32 px)', 11.5, c121.mid, 'middle', '700'))
  parts.push(geo121Circ(O1[0], O1[1], R1, c121.orange, 2.2, '7 6'))
  parts.push(geo121Poly([A, B, C, D], c121.panel, 0.6, c121.mid, 2.8))
  parts.push(geo121Line(A[0], A[1], C[0], C[1], c121.teal, 2))
  parts.push(geo121Line(B[0], B[1], D[0], D[1], c121.teal, 2))
  parts.push(geo121Dot(O1[0], O1[1], c121.orange, 4))
  parts.push(geo121Txt(O1[0] - 10, O1[1] - 10, 'O', 11, c121.orange, 'end', '700'))
  parts.push(geo121Dot(A[0], A[1], c121.ink, 4), geo121Dot(B[0], B[1], c121.ink, 4), geo121Dot(C[0], C[1], c121.ink, 4), geo121Dot(D[0], D[1], c121.ink, 4))
  parts.push(geo121Txt(A[0] - 10, A[1] + 16, 'A', 11.5, c121.ink, 'end', '700'))
  parts.push(geo121Txt(B[0] + 10, B[1] + 16, 'B', 11.5, c121.ink, 'start', '700'))
  parts.push(geo121Txt(C[0] + 10, C[1] - 8, 'C', 11.5, c121.ink, 'start', '700'))
  parts.push(geo121Txt(D[0] - 10, D[1] - 8, 'D', 11.5, c121.ink, 'end', '700'))
  parts.push(geo121Txt(250, A[1] + 20, '6', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(C[0] + 14, 210, '8', 11.5, c121.teal, 'start', '700'))
  parts.push(geo121Txt(250, 256, 'AC = BD = 10', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(250, 388, 'Ptolemy: AC·BD = AB·CD + BC·DA = 6·6 + 8·8 = 100 = 10·10', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(250, 406, 'every rectangle is cyclic: ∠A + ∠C = 90° + 90° = 180°', 10.5, c121.ink, 'middle', '500'))
  // ---- panel 2: the square of side 5 ----
  const u2 = 30
  const s = 5 * u2
  const O2: [number, number] = [590, 210]
  const E: [number, number] = [O2[0] - s / 2, O2[1] + s / 2]
  const F: [number, number] = [O2[0] + s / 2, O2[1] + s / 2]
  const G: [number, number] = [O2[0] + s / 2, O2[1] - s / 2]
  const Hq: [number, number] = [O2[0] - s / 2, O2[1] - s / 2]
  parts.push(geo121Txt(590, 42, 'THE SQUARE OF SIDE 5 (u = 30 px)', 11.5, c121.mid, 'middle', '700'))
  parts.push(geo121Circ(O2[0], O2[1], (s / 2) * Math.SQRT2, c121.orange, 2.2, '7 6'))
  parts.push(geo121Poly([E, F, G, Hq], c121.panel, 0.6, c121.mid, 2.8))
  parts.push(geo121Line(E[0], E[1], G[0], G[1], c121.teal, 2))
  parts.push(geo121Line(F[0], F[1], Hq[0], Hq[1], c121.teal, 2))
  parts.push(geo121Dot(O2[0], O2[1], c121.orange, 4))
  parts.push(geo121Txt(590, E[1] + 20, '5', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(600, 196, 'd = 5√2 = 7.0710678', 11.5, c121.amber, 'start', '700'))
  parts.push(geo121Txt(590, 368, 'the diagonal IS the hypotenuse of the half-square', 10.5, c121.ink, 'middle', '500'))
  parts.push(geo121Txt(590, 388, 'Ptolemy: d² = 5·5 + 5·5 = 50 → d = 5√2 = 7.0710678', 11.5, c121.amber, 'middle', '700'))
  return geo121Svg(
    760, 422,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B9 — Station 8: the angle-doubling flagship. The        */
/* 30-60-90 witness at u = 26 px: A = (170, 330) right angle,          */
/* B = (300, 330) with AB = 5u, C = (170, 104.8) with AC = 5√3·u;      */
/* the bisector BD of ∠B lands on AC at D = (170, 254.9) with          */
/* DB = DC = 150.1 px (the isosceles half) and AD : DC = 1 : 2         */
/* (the bisector theorem); triangles ABD and ACB share the angle       */
/* set {90°, 60°, 30°} — the similar pair that forces the identity     */
/* ------------------------------------------------------------------ */
const geo121B9 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 26
  const A: [number, number] = [170, 330]
  const B: [number, number] = [A[0] + 5 * u, A[1]]
  const C: [number, number] = [A[0], A[1] - 5 * Math.sqrt(3) * u]
  const D: [number, number] = [A[0], A[1] - (5 / Math.sqrt(3)) * u]
  const ang = (P: [number, number], Q: [number, number]): number =>
    (Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180) / Math.PI
  parts.push(geo121Txt(380, 18, 'STATION 8 — THE ANGLE-DOUBLING FLAGSHIP: ∠B = 2∠C (u = 26 px)', 13, c121.ink, 'middle', '700'))
  // the big triangle and the similar small one
  parts.push(geo121Poly([A, B, C], c121.panel, 0.5, c121.mid, 2.8))
  parts.push(geo121Poly([A, B, D], c121.panel2, 0.5, c121.orange, 1.8))
  parts.push(geo121Line(B[0], B[1], D[0], D[1], c121.orange, 2.6))
  // right angle at A; three 30-degree arcs (two at B, one at C)
  parts.push(geo121RA(A[0], A[1], 1, 0, 0, -1, 13, c121.red))
  const aBA = ang(B, A), aBD = ang(B, D), aBC = ang(B, C)
  parts.push(geo121Arc(B[0], B[1], 30, aBA, aBD, c121.amber, 2))
  parts.push(geo121Arc(B[0], B[1], 38, aBD, aBC, c121.amber, 2))
  parts.push(geo121Arc(C[0], C[1], 30, ang(C, B), ang(C, A), c121.amber, 2))
  parts.push(geo121Txt(252, 322, '30°', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(271, 296, '30°', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(184, 146, '30°', 11.5, c121.amber, 'start', '700'))
  parts.push(geo121Txt(306, 276, '60°', 10.5, c121.teal, 'start', '500'))
  // the DB = DC ticks (the isosceles half)
  const mDB: [number, number] = [(B[0] + D[0]) / 2, (B[1] + D[1]) / 2]
  const mDC: [number, number] = [(D[0] + C[0]) / 2, (D[1] + C[1]) / 2]
  parts.push(geo121Line(mDB[0] - 5, mDB[1] - 8, mDB[0] + 5, mDB[1] + 8, c121.teal, 2.4))
  parts.push(geo121Line(mDC[0] - 6, mDC[1], mDC[0] + 6, mDC[1], c121.teal, 2.4))
  // vertices
  parts.push(geo121Dot(A[0], A[1], c121.ink, 4.5), geo121Dot(B[0], B[1], c121.ink, 4.5), geo121Dot(C[0], C[1], c121.ink, 4.5))
  parts.push(geo121Dot(D[0], D[1], c121.orange, 5))
  parts.push(geo121Txt(A[0] - 12, A[1] + 18, 'A', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(B[0] + 12, B[1] + 18, 'B', 12, c121.ink, 'start', '700'))
  parts.push(geo121Txt(C[0] - 12, C[1] - 8, 'C', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(D[0] - 12, D[1] + 4, 'D', 12, c121.orange, 'end', '700'))
  // side labels
  parts.push(geo121Txt(235, A[1] + 18, 'AB = 5', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(A[0] - 40, 214, 'AC = 5√3', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(268, 208, 'BC = 10', 11.5, c121.teal, 'start', '700'))
  parts.push(geo121Txt(296, 252, 'DB = DC', 11, c121.teal, 'start', '700'))
  // right panel
  parts.push(geo121Txt(598, 76, 'THE FLAGSHIP, AS A RULE', 12, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(598, 100, 'whenever ∠B = 2∠C, the sides obey', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(598, 118, 'a quadratic identity:', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(598, 140, 'AC² = AB² + AB·BC', 13, c121.amber, 'start', '800'))
  parts.push(geo121Txt(598, 164, 'the construction: bisect ∠B — the', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(598, 180, 'bisector BD builds the isosceles', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(598, 196, 'half DB = DC and the similar pair', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(598, 212, 'ABD ~ ACB (AA, Lesson 4.3).', 10.8, c121.mid, 'start', '500'))
  parts.push(geo121Txt(598, 240, 'the witness: ∠C = 30°, ∠B = 60°,', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(598, 256, '∠A = 90°, BC = 10 — the census', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(598, 272, '1 : √3 : 2 halves the hypotenuse:', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(598, 290, 'AB = 5, AC = 5√3 = 8.6602540', 11.5, c121.teal, 'start', '700'))
  parts.push(geo121Txt(598, 318, 'the identity, checked:', 10.8, c121.amber, 'start', '600'))
  parts.push(geo121Txt(598, 338, 'AC² = 75 = AB² + AB·BC', 12, c121.amber, 'start', '700'))
  parts.push(geo121Txt(598, 356, '= 25 + 50 ✓', 12, c121.amber, 'start', '700'))
  parts.push(geo121Txt(300, 386, 'one bisector: an isosceles half, a similar pair, and a quadratic identity — the flagship in three acts', 10.5, c121.ink, 'middle', '600'))
  return geo121Svg(
    810, 398,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B10 — the diagram census: a competition figure          */
/* annotated. Circle centre O = (250, 230), r = 150; vertices at       */
/* parametric angles 180°, 240°, 330°, 60°: A = (100, 230),            */
/* B = (175, 100.1), C = (379.9, 155), D = (325, 359.9); equal chords  */
/* BC = CD = 2r·sin45° = 212.1 px (90° arcs); ∠BAC = ∠BDC on chord BC; */
/* ∠ABC + ∠ADC = 180° (cyclic); the four radii dashed — the radius     */
/* nobody drew                                                         */
/* ------------------------------------------------------------------ */
const geo121B10 = (title: string, desc: string): string => {
  const parts: string[] = []
  const O: [number, number] = [250, 230]
  const r = 150
  const pt = (a: number): [number, number] => [
    O[0] + r * Math.cos((a * Math.PI) / 180),
    O[1] + r * Math.sin((a * Math.PI) / 180),
  ]
  const A = pt(180), B = pt(240), C = pt(330), D = pt(60)
  const ang = (P: [number, number], Q: [number, number], R: [number, number]): number => {
    const v1 = [Q[0] - P[0], Q[1] - P[1]], v2 = [R[0] - P[0], R[1] - P[1]]
    const dot = v1[0] * v2[0] + v1[1] * v2[1]
    const m = Math.hypot(v1[0], v1[1]) * Math.hypot(v2[0], v2[1])
    return (Math.acos(dot / m) * 180) / Math.PI
  }
  parts.push(geo121Txt(380, 18, 'THE DIAGRAM CENSUS — A COMPETITION FIGURE, ANNOTATED', 13, c121.ink, 'middle', '700'))
  parts.push(geo121Circ(O[0], O[1], r, c121.mid, 2.6))
  // the four radii nobody drew
  for (const P of [A, B, C, D]) parts.push(geo121Line(O[0], O[1], P[0], P[1], c121.teal, 1.7, '5 4'))
  parts.push(geo121Dot(O[0], O[1], c121.teal, 4.5))
  parts.push(geo121Txt(O[0] - 10, O[1] + 18, 'O', 11.5, c121.teal, 'end', '700'))
  // the cyclic quadrilateral
  parts.push(geo121Poly([A, B, C, D], c121.panel, 0.5, c121.mid, 2.8))
  parts.push(geo121Dot(A[0], A[1], c121.ink, 4.5), geo121Dot(B[0], B[1], c121.ink, 4.5), geo121Dot(C[0], C[1], c121.ink, 4.5), geo121Dot(D[0], D[1], c121.ink, 4.5))
  parts.push(geo121Txt(A[0] - 12, A[1] + 4, 'A', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(B[0] - 6, B[1] - 12, 'B', 12, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(C[0] + 12, C[1] - 6, 'C', 12, c121.ink, 'start', '700'))
  parts.push(geo121Txt(D[0] + 12, D[1] + 10, 'D', 12, c121.ink, 'start', '700'))
  // equal chords BC and CD: single ticks at their midpoints
  const mBC: [number, number] = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2]
  const mCD: [number, number] = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2]
  parts.push(geo121Line(mBC[0] - 6, mBC[1] - 6, mBC[0] + 6, mBC[1] + 6, c121.green, 2.6))
  parts.push(geo121Line(mCD[0] - 6, mCD[1] - 6, mCD[0] + 6, mCD[1] + 6, c121.green, 2.6))
  parts.push(geo121Txt(mBC[0] - 14, mBC[1] + 14, 'BC = CD', 10.5, c121.green, 'end', '700'))
  // equal angles on chord BC: arcs at A and at D, same mark (both subtend chord BC)
  const aBAC = ang(A, B, C), aBDC = ang(D, B, C)
  const angA = (Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / Math.PI
  const angA2 = (Math.atan2(C[1] - A[1], C[0] - A[0]) * 180) / Math.PI
  const angD = (Math.atan2(B[1] - D[1], B[0] - D[0]) * 180) / Math.PI
  const angD2 = (Math.atan2(C[1] - D[1], C[0] - D[0]) * 180) / Math.PI
  parts.push(geo121Arc(A[0], A[1], 30, angA, angA2, c121.amber, 2))
  parts.push(geo121Arc(D[0], D[1], 30, angD, angD2, c121.amber, 2))
  parts.push(geo121Txt(A[0] + 48, A[1] - 18, '∠BAC = ' + aBAC.toFixed(1) + '°', 10.5, c121.amber, 'start', '700'))
  parts.push(geo121Txt(D[0] - 52, D[1] - 24, '∠BDC = ' + aBDC.toFixed(1) + '°', 10.5, c121.amber, 'end', '700'))
  // checklist panel
  parts.push(geo121Txt(592, 70, 'THE CENSUS CHECKLIST', 12, c121.ink, 'middle', '700'))
  const items: Array<[string, string]> = [
    ['1', 'equal sides ticked — equal chords, equal arcs (7.1):'],
    ['2', '∠BAC = ∠BDC — same chord BC, same side (7.2):'],
    ['3', '∠ABC + ∠ADC = 180° — the cyclic test (7.4):'],
    ['4', 'OA = OB = OC = OD — the radius nobody drew:'],
    ['5', 'which triangle is the midpoint of whose hypotenuse?'],
    ['6', 'which point\u2019s power prices the wanted length?'],
  ]
  items.forEach((it, i) => {
    const y = 100 + i * 40
    parts.push(geo121Badge(462, y - 4, i + 1, [c121.mid, c121.teal, c121.amber, c121.red, c121.green, c121.orange][i], 11))
    parts.push(geo121Txt(482, y, it[1], 10.6, c121.ink, 'start', '500'))
  })
  parts.push(geo121Txt(462, 340, 'every mark is a theorem announced', 10.8, c121.mid, 'start', '600'))
  parts.push(geo121Txt(462, 356, 'before it is used — annotate first,', 10.8, c121.mid, 'start', '600'))
  parts.push(geo121Txt(462, 372, 'solve second.', 10.8, c121.mid, 'start', '600'))
  parts.push(geo121Txt(230, 398, 'chords BC = CD = 212.1 px, computed from the 90° arcs — the figure is arithmetic, not art', 10.5, c121.teal, 'middle'))
  return geo121Svg(
    760, 412,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — Ceva\u2019s test on the medians: triangle        */
/* A = (200, 90), B = (120, 320), C = (520, 320); midpoints            */
/* A′ = (320, 320) of BC, B′ = (360, 205) of CA, C′ = (160, 205) of     */
/* AB; the three medians concur at the centroid G = (280, 243.3),      */
/* which rides each median in the ratio AG : GA′ = 2 : 1 — the         */
/* product 1·1·1 = 1 is Ceva\u2019s verdict                               */
/* ------------------------------------------------------------------ */
const geo121S1 = (): string => {
  const parts: string[] = []
  const A: [number, number] = [200, 90]
  const B: [number, number] = [120, 320]
  const C: [number, number] = [520, 320]
  const A1: [number, number] = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2]
  const B1: [number, number] = [(C[0] + A[0]) / 2, (C[1] + A[1]) / 2]
  const C1: [number, number] = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]
  const G: [number, number] = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]
  const tickAt = (P: [number, number], Q: [number, number]): string => {
    const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2
    const len = Math.hypot(Q[0] - P[0], Q[1] - P[1])
    const px = -(Q[1] - P[1]) / len, py = (Q[0] - P[0]) / len
    return geo121Line(mx - 6 * px, my - 6 * py, mx + 6 * px, my + 6 * py, c121.green, 2.4)
  }
  parts.push(geo121Txt(380, 18, 'S1 — CEVA ON THE MEDIANS: 1·1·1 = 1', 13, c121.ink, 'middle', '700'))
  parts.push(geo121Poly([A, B, C], c121.panel, 0.5, c121.mid, 2.8))
  parts.push(geo121Line(A[0], A[1], A1[0], A1[1], c121.mid, 2.6))
  parts.push(geo121Line(B[0], B[1], B1[0], B1[1], c121.teal, 2.6))
  parts.push(geo121Line(C[0], C[1], C1[0], C1[1], c121.amber, 2.6))
  parts.push(tickAt(B, A1), tickAt(A1, C), tickAt(C, B1), tickAt(B1, A), tickAt(A, C1), tickAt(C1, B))
  parts.push(geo121Dot(A[0], A[1], c121.ink, 4.5), geo121Dot(B[0], B[1], c121.ink, 4.5), geo121Dot(C[0], C[1], c121.ink, 4.5))
  parts.push(geo121Dot(A1[0], A1[1], c121.green, 4.5), geo121Dot(B1[0], B1[1], c121.green, 4.5), geo121Dot(C1[0], C1[1], c121.green, 4.5))
  parts.push(geo121Dot(G[0], G[1], c121.red, 6))
  parts.push(geo121Txt(A[0], A[1] - 12, 'A', 12, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(B[0] - 12, B[1] + 18, 'B', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(C[0] + 12, C[1] + 18, 'C', 12, c121.ink, 'start', '700'))
  parts.push(geo121Txt(A1[0], A1[1] + 18, 'A′', 11.5, c121.green, 'middle', '700'))
  parts.push(geo121Txt(B1[0] + 14, B1[1] + 4, 'B′', 11.5, c121.green, 'start', '700'))
  parts.push(geo121Txt(C1[0] - 14, C1[1] + 4, 'C′', 11.5, c121.green, 'end', '700'))
  parts.push(geo121Txt(G[0] - 12, G[1] - 8, 'G', 12.5, c121.red, 'end', '800'))
  parts.push(geo121Txt(G[0] + 14, G[1] + 16, 'AG : GA′ = 2 : 1', 10.8, c121.red, 'start', '700'))
  parts.push(geo121Txt(300, 384, 'each median splits its side 1 : 1 (green ticks), so Ceva\u2019s product is 1·1·1 = 1 — concurrence certified', 10.5, c121.ink, 'middle', '600'))
  parts.push(geo121Txt(300, 402, 'the bisectors telescope to 1 as well: (AB/BC)·(CA/AB)·(BC/CA) = 1 — the incentre', 10.5, c121.teal, 'middle', '500'))
  parts.push(geo121Txt(600, 70, 'CEVA\u2019S TEST (LESSON 3.5)', 11.5, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(600, 96, '(BA′/A′C)·(CB′/B′A)', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(600, 114, '·(AC′/C′B) = 1·1·1 = 1', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(600, 142, 'the medians meet at the', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 158, 'centroid, two thirds of the', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 174, 'way down each median.', 10.8, c121.ink, 'start', '500'))
  parts.push(geo121Txt(600, 202, 'the bisector telescope: each', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(600, 218, 'bisector plants the ratio of', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(600, 234, 'its flanking sides, and the', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(600, 250, 'three ratios cancel — so the', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(600, 266, 'bisectors concur at the', 10.8, c121.teal, 'start', '500'))
  parts.push(geo121Txt(600, 282, 'incentre.', 10.8, c121.teal, 'start', '500'))
  return geo121Svg(
    760, 414,
    'Ceva\u2019s test on the medians of a triangle: three 1:1 splits multiply to 1, certifying concurrence at the centroid',
    'A violet triangle with its three medians drawn in different colours to the midpoints A prime, B prime and C prime of the opposite sides, green tick marks showing each half-side equal, and the three medians meeting at a single red point G, the centroid, labelled with the ratio AG to GA prime equals 2 to 1. Side notes give Ceva\u2019s product 1·1·1 = 1 and the bisector telescope that certifies the incentre.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the isosceles-trapezium perpendiculars:        */
/* bases AD = 14u and BC = 6u, legs 5u at u = 30 px:                   */
/* A = (90, 330), D = (510, 330), B = (210, 240), C = (390, 240);      */
/* the perpendiculars BF and CG cut projections AF = FG′... each       */
/* projection (14−6)/2 = 4u = 120 px, height √(25−16) = 3u = 90 px     */
/* — two 3-4-5 triangles flanking a 6-by-3 rectangle                  */
/* ------------------------------------------------------------------ */
const geo121S2 = (): string => {
  const parts: string[] = []
  const u = 30
  const A: [number, number] = [90, 330]
  const D: [number, number] = [A[0] + 14 * u, A[1]]
  const B: [number, number] = [A[0] + 4 * u, A[1] - 3 * u]
  const C: [number, number] = [A[0] + 10 * u, A[1] - 3 * u]
  const F1: [number, number] = [B[0], A[1]]
  const F2: [number, number] = [C[0], A[1]]
  parts.push(geo121Txt(380, 18, 'S2 — THE TRAPEZIUM PERPENDICULARS: 3-4-5 INSIDE (u = 30 px)', 13, c121.ink, 'middle', '700'))
  parts.push(geo121Poly([A, D, C, B], c121.panel, 0.55, c121.mid, 2.8))
  parts.push(geo121Poly([A, F1, B], c121.panel2, 0.6, c121.faint, 1.2, '3 3'))
  parts.push(geo121Poly([C, F2, D], c121.panel2, 0.6, c121.faint, 1.2, '3 3'))
  parts.push(geo121Line(B[0], B[1], F1[0], F1[1], c121.orange, 2.6))
  parts.push(geo121Line(C[0], C[1], F2[0], F2[1], c121.orange, 2.6))
  parts.push(geo121RA(F1[0], F1[1], -1, 0, 0, -1, 12, c121.red))
  parts.push(geo121RA(F2[0], F2[1], 1, 0, 0, -1, 12, c121.red))
  parts.push(geo121Dot(A[0], A[1], c121.ink, 4), geo121Dot(D[0], D[1], c121.ink, 4), geo121Dot(B[0], B[1], c121.ink, 4), geo121Dot(C[0], C[1], c121.ink, 4))
  parts.push(geo121Dot(F1[0], F1[1], c121.orange, 4.5), geo121Dot(F2[0], F2[1], c121.orange, 4.5))
  parts.push(geo121Txt(A[0] - 12, A[1] + 18, 'A', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(D[0] + 12, D[1] + 18, 'D', 12, c121.ink, 'start', '700'))
  parts.push(geo121Txt(B[0] - 12, B[1] - 8, 'B', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(C[0] + 12, C[1] - 8, 'C', 12, c121.ink, 'start', '700'))
  parts.push(geo121Txt(F1[0] - 6, F1[1] + 18, 'F', 11.5, c121.orange, 'end', '700'))
  parts.push(geo121Txt(F2[0] + 8, F2[1] + 18, 'G', 11.5, c121.orange, 'start', '700'))
  parts.push(geo121Txt(300, A[1] + 34, 'AD = 14', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(300, B[1] - 12, 'BC = 6', 11.5, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(128, 292, 'AB = 5', 11, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(472, 292, 'CD = 5', 11, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(150, A[1] + 18, '4', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(300, A[1] + 18, '6', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(450, A[1] + 18, '4', 11.5, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(224, 288, 'h = 3', 11, c121.orange, 'start', '700'))
  parts.push(geo121Txt(300, 390, 'each projection is (14 − 6)/2 = 4; each leg is a hypotenuse: h = √(5² − 4²) = √9 = 3', 10.8, c121.ink, 'middle', '600'))
  parts.push(geo121Txt(300, 408, 'two shaded 3-4-5 triangles flank a 6-by-3 rectangle — the decomposition is the proof', 10.5, c121.teal, 'middle', '500'))
  return geo121Svg(
    760, 420,
    'The isosceles trapezium with bases 14 and 6 and legs 5, cut by the two perpendiculars into two 3-4-5 triangles and a rectangle',
    'A violet isosceles trapezium with lower base 14, upper base 6 and legs 5 drawn at 30 pixels per unit. Two orange perpendiculars drop from the upper base to the lower one with red right-angle marks at the feet F and G, shading the two corner triangles amber. The lower base is labelled 4, 6, 4 for the two projections and the middle, the legs are labelled 5, the height is labelled h = 3, and notes below give the projection computation (14 − 6)/2 = 4 and the height √(25 − 16) = 3.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the Menelaus line, signed: triangle            */
/* A = (170, 330), B = (430, 330), C = (274, 174) (scaled from         */
/* A = (0,0), B = (10,0), C = (4,6) at u = 26 px); X on BC with        */
/* BX:XC = 2:3 → X = (367.6, 267.6); Y on CA with CY:YA = 3:4 →        */
/* Y = (229.4, 240.9); the line XY meets AB extended beyond B at       */
/* Z = (690, 330) with AZ:ZB = 2:1 — the product (2/3)·(3/4)·2 = 1     */
/* with exactly one point on an extension                              */
/* ------------------------------------------------------------------ */
const geo121S3 = (): string => {
  const parts: string[] = []
  const u = 26
  const A: [number, number] = [170, 330]
  const B: [number, number] = [A[0] + 10 * u, A[1]]
  const C: [number, number] = [A[0] + 4 * u, A[1] - 6 * u]
  const X: [number, number] = [B[0] + (2 / 5) * (C[0] - B[0]), B[1] + (2 / 5) * (C[1] - B[1])]
  const Y: [number, number] = [C[0] + (3 / 7) * (A[0] - C[0]), C[1] + (3 / 7) * (A[1] - C[1])]
  const Z: [number, number] = [A[0] + 20 * u, A[1]]
  parts.push(geo121Txt(380, 18, 'S3 — MENELAUS, SIGNED: (2/3)·(3/4)·2 = 1', 13, c121.ink, 'middle', '700'))
  // the extension of AB beyond B, dashed
  parts.push(geo121Line(B[0], B[1], Z[0] + 14, Z[1], c121.faint, 2, '6 5'))
  // the triangle
  parts.push(geo121Poly([A, B, C], c121.panel, 0.5, c121.mid, 2.8))
  // the Menelaus line through Z, X, Y, extended a little past Y
  const yx = Y[0] - Z[0], yy = Y[1] - Z[1]
  const ext: [number, number] = [Y[0] + 0.28 * yx, Y[1] + 0.28 * yy]
  parts.push(geo121Line(Z[0], Z[1], ext[0], ext[1], c121.orange, 2.8))
  // dots and labels
  parts.push(geo121Dot(A[0], A[1], c121.ink, 4.5), geo121Dot(B[0], B[1], c121.ink, 4.5), geo121Dot(C[0], C[1], c121.ink, 4.5))
  parts.push(geo121Dot(X[0], X[1], c121.orange, 5), geo121Dot(Y[0], Y[1], c121.orange, 5), geo121Dot(Z[0], Z[1], c121.red, 5.5))
  parts.push(geo121Txt(A[0] - 12, A[1] + 18, 'A', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(B[0], B[1] + 18, 'B', 12, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(C[0] - 6, C[1] - 12, 'C', 12, c121.ink, 'middle', '700'))
  parts.push(geo121Txt(X[0] + 12, X[1] + 4, 'X', 12, c121.orange, 'start', '700'))
  parts.push(geo121Txt(Y[0] - 12, Y[1] - 6, 'Y', 12, c121.orange, 'end', '700'))
  parts.push(geo121Txt(Z[0], Z[1] + 20, 'Z — beyond B', 11.5, c121.red, 'middle', '700'))
  parts.push(geo121Txt(398, 300, 'BX : XC = 2 : 3', 11, c121.amber, 'start', '700'))
  parts.push(geo121Txt(196, 232, 'CY : YA = 3 : 4', 11, c121.amber, 'end', '700'))
  parts.push(geo121Txt(560, 312, 'AZ : ZB = 2 : 1', 11, c121.amber, 'middle', '700'))
  parts.push(geo121Txt(380, 384, 'collinear X, Y, Z force (BX/XC)·(CY/YA)·(AZ/ZB) = 1 in absolute values', 10.8, c121.ink, 'middle', '600'))
  parts.push(geo121Txt(380, 402, 'the product (2/3)·(3/4)·2 = 1 — and since Z sits outside the segment, the SIGNED product is −1', 10.8, c121.amber, 'middle', '700'))
  return geo121Svg(
    760, 416,
    'The Menelaus line through a triangle: X on BC at 2:3, Y on CA at 3:4, and the line meeting AB extended beyond B at Z with AZ to ZB equal to 2 to 1',
    'A violet triangle ABC with an orange transversal line crossing side BC at X, side CA at Y, and the extension of side AB beyond B at a red point Z. The dashed extension of AB runs to Z. Labels give the ratios BX to XC = 2 to 3, CY to YA = 3 to 4 and AZ to ZB = 2 to 1, and notes below state the Menelaus product (2/3)·(3/4)·2 = 1 in absolute values with the signed product negative one because Z lies outside its segment.',
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the perpendicular chords, Ptolemy closes the   */
/* books: X = (350, 200); chord AB horizontal with AX = 4u = 88,       */
/* XB = 12u = 264; chord CD vertical with CX = 6u = 132, XD = 8u =     */
/* 176 (u = 22 px); the centre is O = (438, 222) with r = √31460 =     */
/* 177.4; the cyclic order is A, C, B, D and Ptolemy reads             */
/* AC·BD + CB·DA = AB·CD: 104 + 120 = 224 = 16·14                      */
/* ------------------------------------------------------------------ */
const geo121S4 = (): string => {
  const parts: string[] = []
  const u = 22
  const X: [number, number] = [350, 200]
  const A: [number, number] = [X[0] - 4 * u, X[1]]
  const B: [number, number] = [X[0] + 12 * u, X[1]]
  const C: [number, number] = [X[0], X[1] - 6 * u]
  const D: [number, number] = [X[0], X[1] + 8 * u]
  const O: [number, number] = [(A[0] + B[0]) / 2, (C[1] + D[1]) / 2]
  const r = Math.hypot(A[0] - O[0], A[1] - O[1])
  parts.push(geo121Txt(380, 18, 'S4 — PERPENDICULAR CHORDS: 4·12 = 6·8 = 48, THEN PTOLEMY', 13, c121.ink, 'middle', '700'))
  parts.push(geo121Circ(O[0], O[1], r, c121.mid, 2.6))
  parts.push(geo121Poly([A, C, B, D], c121.panel, 0.5, c121.mid, 2.8))
  parts.push(geo121Line(A[0] - 16, A[1], B[0] + 16, B[1], c121.teal, 2.6))
  parts.push(geo121Line(C[0], C[1] - 16, D[0], D[1] + 16, c121.orange, 2.6))
  parts.push(geo121RA(X[0], X[1], -1, 0, 0, -1, 13, c121.red))
  parts.push(geo121Dot(O[0], O[1], c121.teal, 4))
  parts.push(geo121Txt(O[0] + 10, O[1] + 16, 'O', 11, c121.teal, 'start', '700'))
  parts.push(geo121Dot(A[0], A[1], c121.ink, 4.5), geo121Dot(B[0], B[1], c121.ink, 4.5), geo121Dot(C[0], C[1], c121.ink, 4.5), geo121Dot(D[0], D[1], c121.ink, 4.5))
  parts.push(geo121Dot(X[0], X[1], c121.red, 5.5))
  parts.push(geo121Txt(A[0] - 12, A[1] + 16, 'A', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(B[0] + 12, B[1] + 16, 'B', 12, c121.ink, 'start', '700'))
  parts.push(geo121Txt(C[0] - 12, C[1] - 6, 'C', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(D[0] - 12, D[1] + 12, 'D', 12, c121.ink, 'end', '700'))
  parts.push(geo121Txt(X[0] - 12, X[1] - 8, 'X', 12, c121.red, 'end', '800'))
  parts.push(geo121Txt(306, X[1] - 12, 'AX = 4', 10.8, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(482, X[1] - 12, 'XB = 12', 10.8, c121.teal, 'middle', '700'))
  parts.push(geo121Txt(X[0] + 12, 140, 'CX = 6', 10.8, c121.orange, 'start', '700'))
  parts.push(geo121Txt(X[0] + 12, 300, 'XD = 8', 10.8, c121.orange, 'start', '700'))
  parts.push(geo121Txt(252, 118, 'AC = √52', 10.8, c121.mid, 'end', '700'))
  parts.push(geo121Txt(512, 118, 'CB = √180', 10.8, c121.mid, 'start', '700'))
  parts.push(geo121Txt(512, 292, 'BD = √208', 10.8, c121.mid, 'start', '700'))
  parts.push(geo121Txt(252, 292, 'DA = √80', 10.8, c121.mid, 'end', '700'))
  parts.push(geo121Txt(380, 424, 'power of X: 4·12 = 48 = 6·8 — so A, B, C, D are concyclic (converse chords, Lesson 7.5)', 10.8, c121.ink, 'middle', '600'))
  parts.push(geo121Txt(380, 442, 'Ptolemy on ACBD: √52·√208 + √180·√80 = 104 + 120 = 224 = 16·14 = AB·CD ✓', 11, c121.amber, 'middle', '700'))
  return geo121Svg(
    760, 452,
    'Two perpendicular chords meeting at X with parts 4, 12 and 6, 8: equal products certify concyclicity, and Ptolemy prices the cyclic quadrilateral at 104 plus 120 equals 224',
    'A violet circle with centre O containing a cyclic quadrilateral ACBD whose diagonals AB and CD are perpendicular chords crossing at a red point X with a right-angle mark. The horizontal chord is labelled AX = 4 and XB = 12, the vertical chord CX = 6 and XD = 8, the four sides are labelled root 52, root 180, root 208 and root 80, and notes below give the power check 4·12 = 48 = 6·8 and the Ptolemy check 104 + 120 = 224 = 16·14.',
    parts,
  )
}

/* -- FIGURE BUILDERS LAND ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* GEOMETRY lesson 12.1                                                */
/* ------------------------------------------------------------------ */
export const lessonGeo121: Lesson = {
  id: 'geo-competition-geometry-the-craft',
  number: '12.1',
  title: 'Competition Geometry: the Craft',
  concepts: ['auxiliary line', 'the diagram census', 'power of a point', 'similar triangles by construction', 'the circumcircle move', 'angle chasing', 'graded problem craft'],
  objectives: [
    'Read a competition problem as a craftsman reads a commission: name the goal, inventory the given instruments, and choose the auxiliary line, point or circle that creates the missing similar triangle or the missing cyclic quadrilateral',
    'Deploy the midpoint moves: complete the 3-4-5 to its circumscribed rectangle to see the hypotenuse midpoint sit 2.5 from all three vertices, then confirm it by the Apollonius median form ½√(2a²+2b²−c²) = 2.5000000',
    'Run the tangent-power family as one instrument: the radius standing perpendicular to the tangent at the point of contact (OP = 13, r = 5 → PT = 12), and the three registers of power of a point — external secants, intersecting chords, and tangent-squared',
    'Build ratios by construction: split the far side with the angle bisector (AB = 8, AC = 12, BC = 10 → BD = 4, DC = 6), and price the trapezium midline (6+14)/2 = 10 with the parallel line drawn through a vertex',
    'Operate the similarity machines: drop the altitude to the hypotenuse of the 5-12-13 and read h = 60/13 = 4.6153846 with segments 25/13 and 144/13, then draw the circumcircle and let Ptolemy price the 6-by-8 rectangle at 100 = 10·10',
    'Master the flagship identity AC² = AB² + AB·BC for ∠B = 2∠C via the doubling construction, witness it on the 30-60-90 triangle at 75 = 25 + 50, and read any competition figure with the census discipline across the graded ladder',
  ],
  prerequisites: [
    'geo-the-congruence-criteria-sas-asa-aas-sss-rhs',
    'geo-the-similarity-criteria-aa-sas-sss',
    'geo-pythagoras-proved-the-theorem-earned',
    'geo-power-of-a-point',
  ],
  sources: ['geo-ch12-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening — a different genre, the same theorems               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'A different genre, the same theorems' },
    {
      kind: 'para',
      text: 'A textbook problem hands you a finished figure and asks you to verify a fact about it. A competition problem hands you LESS and asks for MORE: four or five lines of givens, one innocent question, and a diagram that is mostly empty space. The theorems on your side are exactly the ones this book has already proved — the congruence criteria and the cevian theorems (Chapter 3), similarity and Pythagoras (Chapter 4), the parallelogram family and the midline (Chapter 6), the full circle kit from chords to Ptolemy (Chapter 7), the compass discipline (Chapter 8), areas (Chapter 9). Nothing new is needed, and that is the point: a competition problem is not a request for new mathematics. It is a request for CRAFT — the difference between owning a toolbox and knowing which tool to pick up first, and where to put it down on the page.',
    },
    {
      kind: 'para',
      text: 'What separates the two genres is the move you ADD to the diagram. In a textbook exercise the figure arrives complete; in a competition problem the figure arrives incomplete on purpose, and the missing object — one auxiliary line, one auxiliary point, one auxiliary circle — is the whole game. Draw the right one and the problem collapses into three lines of chasing; draw the wrong one and you have merely decorated the page. Watch the shape of this in advance. A problem asks for a length and hands you a right triangle hiding inside a circle: the move is to draw the radius to the tangent point, because the radius hands you a right angle you were owed but never given. A problem asks for a ratio on the far side of a triangle: the move is to draw the bisector, because the bisector PLANTS a ratio where there was none. A problem mentions that one angle is double another: the move is to halve the big one, because the halving builds a similar-triangle pair out of nothing. Every station in this lesson is one such move, stated as a rule of craft, proved from tools you already own, and witnessed on numbers pinned in advance.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The auxiliary line (and point, and circle)',
      text: 'An auxiliary object is a line, point or circle that YOU add to the given figure — one that the problem statement never mentions — chosen so that the enlarged figure contains a relationship the original figure lacked: a similar triangle that was not there, a right angle that was not there, a cyclic quadrilateral that was not there, a ratio that was not there. The auxiliary object has no truth of its own to prove; its entire job is to make the GIVEN information legible. It must be legal (constructible from the givens by the discipline of Lesson 8.1) and it must be purposeful (it earns its ink only if the relationship it creates is exactly the one the goal is missing). A construction that creates nothing is decoration, and decoration costs time in an examination.',
    },
    {
      kind: 'para',
      text: 'Because the choice is everything, the craft begins with three questions — asked in order, before any line is drawn. First, READ THE GOAL: what does the problem actually want — a length, a ratio, an angle, a proof of equality? The goal names the target relationship. Second, INVENTORY WHAT YOU CONTROL: list the givens as instruments, not as facts — a midpoint is a licence to draw a midline, a tangent is a licence to draw a perpendicular radius, a right angle is a licence to complete a rectangle, an isosceles triangle is a licence to bisect. Third, CHOOSE THE AUXILIARY THAT CREATES THE MISSING PIECE: if the goal wants a product of lengths and the figure has a circle, the missing piece is almost always power of a point; if the goal wants a length that no triangle contains, the missing piece is the similar triangle an auxiliary line would create; if the goal mentions an angle twice, the missing piece is the doubled-angle construction. This vocabulary — goal, control, the auxiliary that creates the missing similar triangle or the missing cyclic quadrilateral — is how experienced solvers talk about the craft, and it is the vocabulary this lesson drills.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The craft, in the olympiad\u2019s own vocabulary',
      text: 'The modern statement of this discipline belongs to the olympiad tradition. Evan Chen\u2019s Euclidean Geometry in Mathematical Olympiads (Mathematical Association of America, 2016) treats the construction of auxiliary lines and points as a cornerstone of technique rather than a bag of tricks, and his public advice to contestants says it in one breath: identify the goal, list what you control, then choose the auxiliary construction that creates the missing similar triangle or the missing cyclic quadrilateral. Those two objects — the similar triangle and the cyclic quadrilateral — are the currency of competition geometry because they are the two machines that CONVERT between angles and lengths: similarity converts an angle equality into a ratio of sides, and cyclicity converts an angle equality into a product of chords (via power of a point) or a sum to 180°. Nearly every auxiliary line in this lesson exists to mint one of those two currencies. When you cannot see the move, ask the minting question: which triangle here is one line away from being similar to another, and which quadrilateral is one circle away from being cyclic?',
    },
    {
      kind: 'figure',
      caption: 'The craft ladder: the eight moves of this lesson as a numbered index. Each rung carries the move you ADD to a diagram (badge), the instrument that move runs — the chapter of this book that proved it — and the pinned witness the move will be made to reproduce: the 3-4-5 with its midpoint at 2.5 from all three vertices, the tangent at 12 from the external point at 13, the power trio 4·9 = 36, the bisector split 4 and 6, the midline at 10, the altitude at 60/13 = 4.6153846, the Ptolemy rectangle at 100 = 10·10, and the doubling identity AC² = AB² + AB·BC. The eight stations of the lesson take these rungs in order, one construction each.',
      svg: geo121B1(
        'The craft ladder: eight numbered moves of competition geometry listed as a visual index, each with its instrument and pinned engine witness',
        'A two-column-free vertical ladder of eight shaded rows, each led by a circled badge numbered 1 to 8 with a coloured ring and a dark digit. Row 1: the midpoint of the hypotenuse, the circumcentre in disguise, witness 2.5 from all three vertices on the 3-4-5. Row 2: the radius to the tangent point, witness PT = 12. Row 3: power of a point, witness 4·9 = 36 giving tangent 6. Row 4: the angle bisector, witness BD = 4 and DC = 6. Row 5: the parallel through a vertex, witness (6+14)/2 = 10. Row 6: the altitude to the hypotenuse, witness h = 60/13 = 4.6153846. Row 7: the circumcircle move, witness 6·6 + 8·8 = 100 = 10·10. Row 8: the angle-doubling flagship, witness AC² = AB² + AB·BC.',
      ),
    },
    {
      kind: 'para',
      text: 'How the lesson runs. Eight stations follow, one per rung of the ladder, and every station keeps the same four-part discipline. (i) The move stated as a RULE OF CRAFT — the trigger you should learn to smell in a problem statement. (ii) WHY it works — proved honestly from this book\u2019s own tools, with the chapter and lesson named every time, so that nothing in this lesson is a new axiom smuggled in at the end of the course. (iii) A worked ILLUSTRATION with the engine\u2019s pinned numbers — every witness in this lesson was computed by code before it was drawn, and the figures show the computed decimals rather than round numbers chosen for beauty. (iv) A FIGURE true to scale — every coordinate in every figure is arithmetic done from the engine numbers, never a sketch dragged until it looked right. After the eight stations the lesson closes with the DIAGRAM CENSUS — how to read a competition figure the way a solver reads it, marking equal angles, equal sides and the circles nobody drew — and with the graded-craft callout, which says honestly how the L1 to L6 examination ladder uses these moves, level by level, without reproducing any examination question.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The auxiliary line has a pedigree',
      text: 'Adding a line to a diagram is the oldest move in the subject. Euclid\u2019s propositions construct auxiliary points as a matter of course — the proof of the Pythagorean theorem in Book I, Proposition 47 works entirely because of the perpendiculars and parallelograms Euclid builds around the triangle, none of which the statement mentions. The competition era gave the old move a new name and a new scrutiny: the national olympiads of the twentieth century and the International Mathematical Olympiad (founded 1959) built a culture in which the auxiliary construction is the recognised unit of technique, and modern training texts — of which Evan Chen\u2019s Euclidean Geometry in Mathematical Olympiads (2016) is the best-known current example — teach it as craft vocabulary rather than folklore. This lesson stands in that tradition but keeps both feet in this book: every move below is proved from Chapters 3 to 9, and every witness number was fixed by the chapter engine before a sentence of prose was written.',
    },

    /* -------------------------------------------------------------- */
    /* 2. Station 1 — the midpoint of the hypotenuse                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station 1 — the midpoint of the hypotenuse' },
    {
      kind: 'para',
      text: 'The rule of craft: the moment a problem mentions a right triangle together with a midpoint, a median to the hypotenuse, a circumcentre, or distances from one point to all three vertices — mark the midpoint of the hypotenuse and join it to every vertex. The move converts a statement about a triangle into a statement about a CIRCLE: the midpoint of the hypotenuse is the circumcentre, the three joins are radii, every radius is half the hypotenuse, and the circle you have quietly drawn is very often the circle the problem was hiding. On the 3-4-5 the three radii each measure 2.5; on the 6-8-10 they each measure 5. The move costs two strokes of the pencil and repays them with a whole circle.',
    },
    {
      kind: 'derivation',
      title: 'Why the midpoint of the hypotenuse is the circumcentre',
      statement: 'Claim: in a right triangle ABC, right-angled at A, with M the midpoint of the hypotenuse BC, the three distances MA, MB and MC are equal — each is BC/2. (This is the median-to-hypotenuse theorem, the engine behind Lesson 4.4\u2019s right-triangle work.)',
      steps: [
        {
          label: 'Reflect the right-angle vertex through M',
          formula: 'A\u2019 = 2M - A \\quad (MA = MA\u2019)',
          explanation: 'Extend AM beyond M by its own length to a new point A′. Now M is the midpoint of both AA′ (by construction) and BC (given). A quadrilateral whose diagonals bisect each other is a parallelogram — the family census of Lesson 6.1 — so ABA′C is a parallelogram.',
        },
        {
          label: 'The right angle upgrades the parallelogram',
          formula: '\\text{parallelogram} + 90^{\\circ} \\Rightarrow \\text{rectangle}',
          explanation: 'The parallelogram ABA′C has a right angle at A, because ∠BAC = 90° was given. A parallelogram with one right angle is a rectangle (Lesson 6.1 again) — the auxiliary point A′ has built a rectangle around the triangle, and the rectangle is the whole secret.',
        },
        {
          label: 'Rectangle diagonals are equal bisectors',
          formula: 'MA = MA\u2017 = MB = MC = \\tfrac{BC}{2}',
          explanation: 'In the rectangle, BC and AA′ are the two diagonals. Rectangle diagonals are equal and bisect each other (Lesson 6.1), so all four half-diagonals are equal: MA = MA′ = MB = MC. M is equidistant from all three vertices, which is the definition of the circumcentre, and the common distance is BC/2.',
        },
        {
          label: 'The Apollonius cross-check',
          formula: 'm = \\tfrac{1}{2}\\sqrt{2a^{2} + 2b^{2} - c^{2}} = \\tfrac{1}{2}\\sqrt{18 + 32 - 25} = 2.5',
          explanation: 'The segment MA is also the median from A to the side BC, so the median relation of Lesson 3.6 must price it too. With legs a = 3 and b = 4 and hypotenuse c = 5, Apollonius returns ½√25 = 2.5 — the same 2.5 the rectangle delivered. Two independent instruments, one number: that agreement is what a pinned engine is for.',
        },
      ],
      result: 'In any right triangle the midpoint of the hypotenuse is the circumcentre, with circumradius half the hypotenuse: 2.5 on the 3-4-5 (legs 3, 4), 5 on the 6-8-10 — and the median from the right angle is that radius, as Apollonius confirms at 2.5000000 and 5 respectively.',
    },
    {
      kind: 'equation',
      latex: 'm = \\tfrac{1}{2}\\sqrt{2a^{2} + 2b^{2} - c^{2}} \\tag{12.1}',
      note: 'The Apollonius median form (Lesson 3.6): the median from the vertex where sides a and b meet to the opposite side c. On the right 3-4-5 (legs 3 and 4, hypotenuse 5) it returns ½√(18 + 32 − 25) = ½√25 = 2.5000000 — the circumradius again, because that median IS the radius the rectangle proof found. On the 6-8-10 the same form returns ½√(72 + 128 − 100) = ½√100 = 5. The two stations of the engine — rectangle and median formula — never disagree.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the move on the 3-4-5, then on its twin',
      steps: [
        'Set-up: a right triangle with legs 3 and 4 and hypotenuse 5 — the founding triple of Lesson 4.4. Nothing is asked yet; the station drills the MOVE itself. Mark M, the midpoint of the hypotenuse, and join M to all three vertices.',
        'The rectangle completion: reflect the right-angle vertex A through M to A′. The quadrilateral ABA′C now has diagonals BC and AA′ bisecting each other at M, so it is a parallelogram; its right angle at A upgrades it to a rectangle.',
        'Rectangle diagonals: BC and AA′ are equal diagonals meeting at their common midpoint, so MA = MB = MC = BC/2 = 5/2 = 2.5. M is the circumcentre, and the faint circle of radius 2.5 through A, B and C is the circumcircle — drawn before your eyes from a two-stroke construction.',
        'The Apollonius cross-check: the segment MA is the median from A, and Equation (12.1) prices it at ½√(2·3² + 2·4² − 5²) = ½√25 = 2.5000000. The rectangle and the median formula agree to seven decimals — as they must, being two proofs of one fact.',
        'Scale the witness: the 6-8-10 twin puts M at 10/2 = 5 from every vertex, and Equation (12.1) agrees again: ½√(2·6² + 2·8² − 10²) = ½√100 = 5. The move does not care which Pythagorean triple arrives; half the hypotenuse is the answer every time.',
        'Answer: the circumcentre of a right triangle is the midpoint of its hypotenuse; the circumradius is half the hypotenuse — 2.5 on the 3-4-5, 5 on the 6-8-10 — and the median from the right angle is exactly that radius.',
      ],
      answer: 'MA = MB = MC = 2.5 on the 3-4-5 (circumradius half the hypotenuse); 5 on the 6-8-10; Apollonius agrees at 2.5000000 and 5.',
    },
    {
      kind: 'figure',
      caption: 'Station 1 true to scale: the 3-4-5 right triangle at 60 px per unit, right angle at A (red mark), with M the midpoint of the hypotenuse BC. The three amber joins MA, MB and MC each measure exactly 150 px = 2.5 units, and the faint dashed circle centred at M through all three vertices is the circumcircle the move builds. The side panel records the 6-8-10 twin (M at 5 from all three vertices) and the Apollonius cross-check ½√(18 + 32 − 25) = ½√25 = 2.5000000. The rectangle proof lives in the reflection of A through M, described in the derivation.',
      svg: geo121B2(
        'The 3-4-5 right triangle with the midpoint M of the hypotenuse joined to all three vertices, each join measuring 2.5, inside the circumscribed circle of radius 2.5',
        'A violet right triangle with legs 3 and 4 and hypotenuse 5 drawn at 60 pixels per unit, a red right-angle mark at A, and the midpoint M of the hypotenuse joined by three amber segments of equal length 2.5 to each vertex, with a faint dashed circle of radius 2.5 centred at M passing through all three vertices. A side panel lists the rule, the 6-8-10 twin witness where M sits 5 from every vertex, and the Apollonius median computation ½√(18+32−25) = 2.5000000.',
      ),
    },
    {
      kind: 'para',
      text: 'Learn the triggers, and learn the failure mode. The triggers: a right angle plus any midpoint in the same figure; a median drawn to a hypotenuse; the phrase circumcentre of a right triangle; a question comparing distances from one point to all three vertices of a right triangle; a rectangle with a diagonal question, since the diagonal IS a hypotenuse and its midpoint is the centre of the circumcircle through all four corners. The failure mode matters just as much: the move is worth nothing on a triangle that is not right. If the triangle is merely nearly right, the midpoint of the longest side is NOT the circumcentre, the three joins are NOT equal, and drawing the circle will waste your time while suggesting a false equality. Check the right angle — given, or proved, or bought with another move — before you spend the two strokes.',
    },

    /* -------------------------------------------------------------- */
    /* 3. Station 2 — the radius to the tangent point                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station 2 — the radius to the tangent point' },
    {
      kind: 'para',
      text: 'The rule of craft: the moment a problem mentions a tangent, draw the radius to the point of contact. The tangent-radius perpendicular (Lesson 7.3) is the most generous gift in circle geometry: it hands you a right angle you were owed but never given, exactly where you need it. Once the radius OT is drawn, every tangent-length question becomes a Pythagoras question (Lesson 4.4) on the right triangle OPT, and every angle question near the tangent becomes an angle-sum question (Lesson 2.4). The engine\u2019s two witnesses show the arithmetic: with OP = 13 and r = 5 the tangent runs PT = 12 — the 5-12-13 triple with the right angle parked at the tangent point — and with OP = 25 and r = 7 it runs PT = 24, the 7-24-25 triple.',
    },
    {
      kind: 'para',
      text: 'Why the right angle is yours by right: a tangent touches the circle at exactly one point T, and Lesson 7.3 proves the tangent there is perpendicular to the radius OT. The proof idea is worth one breath because it is a template for the whole lesson: compare the tangent with the secants through nearby points, note that OT is the shortest distance from the centre to the tangent line, and conclude the foot of the shortest segment is the contact point — so OT ⊥ tangent. The perpendicular is not an extra assumption you smuggle in; it is a theorem you cash. With the right angle installed, Pythagoras takes over in the triangle OPT: the hypotenuse is OP (it faces the right angle at T), one leg is the radius r, and the other leg is the tangent length, so PT² = OP² − r². Both tangent segments from a common external point are equal (Lesson 7.3 again), so the second tangent — the one you have not drawn — costs nothing and is sometimes the one the problem wanted.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — two external points, two triples',
      steps: [
        'Set-up: a circle of radius 5, an external point P with OP = 13, and the tangent from P touching at T. The move is already made in the set-up sentence: OT is drawn, so the right angle at T exists.',
        'The right angle: OT ⊥ PT at T (Lesson 7.3), so the triangle OPT is right-angled at T, with hypotenuse OP = 13 facing it.',
        'Pythagoras: PT² = OP² − OT² = 13² − 5² = 169 − 25 = 144, so PT = 12. The 5-12-13 triple has arrived with its right angle at the tangent point — the move did nothing but install the right angle the triple needed.',
        'The twin witness: OP = 25 and r = 7 give PT² = 625 − 49 = 576, so PT = 24 — the 7-24-25 triple, same move, no new idea. Half the classic triples are tangent problems in disguise.',
        'The bonus census: drop the perpendicular from T to the line OP, meeting it at F. The similar right triangles inside OPT give OF = OT²/OP = 25/13 = 1.9230769 and TF = OT·PT/OP = 60/13 = 4.6153846. The two fractions of Station 6 — 25/13 and 60/13 — are already on duty here, inside the tangent figure; geometry reuses its parts shamelessly.',
        'Answer: PT = 12 on the 5-12-13 witness; PT = 24 on the 7-24-25 twin — and each answer cost exactly one auxiliary segment, the radius to the tangent point.',
      ],
      answer: 'PT = 12 (OP = 13, r = 5: 169 − 25 = 144) and PT = 24 (OP = 25, r = 7: 625 − 49 = 576); bonus: the foot of T on OP splits it at 25/13 = 1.9230769 with height 60/13 = 4.6153846.',
    },
    {
      kind: 'figure',
      caption: 'Station 2 true to scale: the circle of radius 5 (28 px per unit) with external point P at OP = 13. The radius OT to the tangent point T carries the right angle (red mark) against the tangent PT, and the labels price the 5-12-13: OP = 13, r = 5, PT = 12. The faint twin tangent from P below and its dashed radius record that both tangent segments equal 12 (Lesson 7.3), and the dashed drop from T to OP exhibits the bonus fractions OF = 25/13 = 1.9230769 and TF = 60/13 = 4.6153846 — Station 6\u2019s numbers in their first job. The side panel carries the 7-24-25 twin (OP = 25, r = 7 → PT = 24).',
      svg: geo121B3(
        'The radius-to-tangent move on the 5-12-13 witness: circle radius 5, external point at 13, tangent length 12, right angle at the tangent point',
        'A violet circle of radius 140 pixels with centre O, an external point P at distance 364 pixels, the radius OT drawn in teal to the tangent point T with a red right-angle mark between radius and the green tangent line PT labelled 12. A faint second tangent from P mirrors below with dashed radius, the dashed perpendicular from T to OP is labelled with the fractions 25/13 and 60/13, and a side panel records the Pythagorean computation 13 squared minus 5 squared equals 144 and the 7-24-25 twin witness.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two mistakes the tangent move punishes',
      text: 'First mistake: joining P to the CENTRE and stopping, as if OP were the right angle\u2019s side. The right angle lives at T, between the radius OT and the tangent PT — if you have not drawn OT, you have not drawn the right angle, and the triangle OPT does not exist yet. Second mistake: assuming the tangent point T lies on the line OP. It never does: the projection of T onto OP sits at r²/OP from the centre — 25/13 = 1.9230769 units on the witness — and treating T as if it sat on OP silently turns the 5-12-13 into a fabricated 13-minus-5 = 8. One more habit worth drilling: when a problem gives two tangents from one point, draw BOTH. They are equal, they make equal angles with OP (the line OP bisects the angle between them, by the congruent right triangles OPT and OPT′), and the kite OPTT′ they form with the two radii is a symmetry machine for angle chasing.',
    },

    /* -------------------------------------------------------------- */
    /* 4. Station 3 — power of a point                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station 3 — power of a point: one number, three registers' },
    {
      kind: 'para',
      text: 'The rule of craft: whenever two lines through one point both meet a circle — secant with secant, chord with chord, secant with tangent — stop hunting for the individual lengths and compute the POINT\u2019S number first. Along any line through the point P that meets the circle twice, the product of the two distances from P to the circle is the same, whatever line you chose. That invariant is the power of the point (Lesson 7.5), and it comes in three registers: from an external point, external part times whole secant, or the square of the tangent; from an interior point, the product of the two chord parts. One number per point. The engine\u2019s witnesses: external secants 4·9 = 36, so the tangent runs 6; interior chords 6·8 = 48 = 4·12; and the tangent-squared register 5·20 = 100, so the tangent runs 10.',
    },
    {
      kind: 'derivation',
      title: 'Why the tangent squares the secant: PT² = PA·PB',
      statement: 'Claim: from an external point P, a secant through P meets the circle at A (near) and B (far), and the tangent from P touches at T. Then PT² = PA·PB — the tangent-squared register of power of a point, which with a second secant in place of the tangent becomes PA·PB = PC·PD.',
      steps: [
        {
          label: 'The shared angle at P',
          formula: '\\angle P \\text{ common to } \\triangle PAT \\text{ and } \\triangle PTB',
          explanation: 'The two triangles PAT and PTB both live at P: one runs along the tangent to T and back along the secant to A; the other runs along the secant to B and back along the tangent to T. They share the angle at P — the first AA card (Lesson 4.3) is already on the table before anything is constructed.',
        },
        {
          label: 'The alternate-segment angle',
          formula: '\\angle PTA = \\angle PBT',
          explanation: 'The angle between the tangent PT and the chord TA equals the angle the chord TA subtends at the circumference on its far side — the alternate segment theorem (Lesson 7.3). That far-side angle at B is exactly ∠PBT, because P, A, B sit on one line in that order. So the second angle of the first triangle equals the second angle of the second triangle: the second AA card.',
        },
        {
          label: 'AA closes the similarity',
          formula: '\\triangle PAT \\sim \\triangle PTB \\quad (\\text{Lesson 4.3})',
          explanation: 'Two angle cards are all AA demands. The triangles are similar — and this is the missing similar triangle the auxiliary tangent was sent to create. No length was assumed; the tangent minted a similarity out of the configuration.',
        },
        {
          label: 'Read the ratio the similarity writes',
          formula: '\\tfrac{PA}{PT} = \\tfrac{PT}{PB} \\;\\Longrightarrow\\; PT^{2} = PA \\cdot PB',
          explanation: 'Corresponding sides give PA/PT = PT/PB (side opposite the shared angle over side opposite the equal angle, in each triangle). Cross-multiplying is the theorem: the tangent squared equals the secant product. Swap the tangent for a second secant PCD and the same two triangles, run again, give PA·PB = PC·PD — the external register. For a point inside the circle, Lesson 7.5\u2019s intersecting-chords theorem gives the internal register PA·PB = PC·PD directly.',
        },
      ],
      result: 'All three registers price one number per point: outside, PA·PB = PT² (witness 4·9 = 36 → tangent 6; also 5·20 = 100 → tangent 10); inside, PA·PB = PC·PD (witness 6·8 = 48 = 4·12). The power of a point is the exchange rate between every line through P and every other.',
    },
    {
      kind: 'equation',
      latex: 'PA \\cdot PB = PC \\cdot PD = PT^{2} \\tag{12.2}',
      note: 'The power of a point (Lesson 7.5), all registers at once: for P outside, the products run along two secants or equal the tangent squared; for P inside, the products of the two parts of each chord agree. Engine witnesses: external 4·9 = 36 → tangent 6; internal 6·8 = 48 = 4·12 (one chord a diameter with r = 8, OP = 4, the other oblique); tangent-squared 5·20 = 100 → tangent 10. Compute the power from whichever line is fully known, then spend it on the line that is not.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — one number, three registers',
      steps: [
        'Set-up, register one (external): P outside the circle; a secant from P meets the circle at A then B with PA = 4 and PB = 9. The question: how long is the tangent from P?',
        'Compute the power: PA·PB = 4·9 = 36. That single number is the power of P — every line through P will reproduce it, so no second secant is needed.',
        'Spend it on the tangent: PT² = 36, so PT = 6. The tangent-squared register is the same theorem in its limiting case; the answer arrives without ever meeting the tangent point\u2019s address.',
        'Set-up, register two (internal): a point P inside a circle, one chord through it split into parts 6 and 8, another split into 4 and 12. Check the theorem: 6·8 = 48 and 4·12 = 48 — the same number, as the theorem demands. In the drawn witness the 4-and-12 chord is a diameter (r = 8 with OP = 4, so the parts are 8 − 4 = 4 and 8 + 4 = 12) and the 6-and-8 chord is oblique to it.',
        'Set-up, register three (tangent-squared as the given): a secant from P is cut into external part 5 and whole 20. Then PT² = 5·20 = 100, so PT = 10 — the register runs equally well backwards, from secant to tangent.',
        'Answer: one number per point — 36 outside (tangent 6), 48 either way inside (6·8 = 4·12), 100 in the tangent-squared register (tangent 10). The move is always the same: compute the power first, spend it where the goal lives.',
      ],
      answer: 'register one: 4·9 = 36 → PT = 6; register two: 6·8 = 48 = 4·12; register three: 5·20 = 100 → PT = 10.',
    },
    {
      kind: 'figure',
      caption: 'Station 3 true to scale, both drawn registers. Left: the external point P (u = 34 px) with a secant through the centre meeting the circle at A and B (PA = 4, PB = 9 — the secant is a diameter, PO = 6.5, r = 2.5) and the tangent PT = 6 carrying its right angle against the radius OT: 4·9 = 36 → tangent 6. Right: the interior point P (u = 15 px) with one chord a diameter (r = 8, OP = 4) split 4 and 12 and an oblique chord split 6 and 8: 6·8 = 48 = 4·12. The bottom line names the third register: 5·20 = 100 → tangent 10.',
      svg: geo121B4(
        'Power of a point in two drawn registers: an external point with secant 4 and 9 giving tangent 6, and an interior point with chords 6-and-8 equal to 4-and-12 at 48',
        'Two panels. Left: a violet circle with external point P, a teal secant through the centre labelled PA = 4 and PB = 9, and a green tangent from P touching at T with a red right angle against the amber radius, labelled PT = 6, with the power equation 4·9 = 36 below. Right: a violet circle with interior point P on a teal diameter chord labelled 4 and 12 and an orange oblique chord labelled 6 and 8, with the power equation 6·8 = 48 = 4·12 below. A bottom line records the tangent-squared register 5·20 = 100 giving tangent 10.',
      ),
    },
    {
      kind: 'para',
      text: 'When to smell the register. The configuration tell: a circle, and two lines through one point, each meeting the circle — the point may be outside (two secants, or secant and tangent) or inside (two chords, or chord and chord extended). The goal tell: the wanted quantity is a length on a line that meets the circle twice, while another line through the same point is fully labelled. The discipline: compute the power from the KNOWN line first — it is one multiplication — and only then write the equation for the unknown line. And the diagnostic that saves examination time: if the goal is a product of lengths, or a square of a length, or a ratio that rearranges into a product, power of a point is the leading move; if the goal is a bare length with no product in sight, look first for a similar triangle or a Pythagorean triple, and reach for the power only when a circle pins the point.',
    },

    /* -------------------------------------------------------------- */
    /* 5. Station 4 — the angle bisector                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station 4 — the angle bisector: a ratio on the far side' },
    {
      kind: 'para',
      text: 'The rule of craft: when the goal lives on the side OPPOSITE an angle — a ratio, a split, a point where a line meets the far side — draw the bisector of that angle, because the bisector PLANTS a ratio where the problem had none. The angle-bisector theorem (proved in Lesson 3.6 and drilled in Lesson 8.2\u2019s constructions) says the bisector from A meets BC at D with BD/DC = AB/AC: the far side is cut in the ratio of the two flanking sides. The engine witness prices it: AB = 8, AC = 12, BC = 10 forces BD = 4 and DC = 6, because 8 : 12 = 2 : 3 and 10 splits in that ratio. One drawn segment converts an ANGLE statement (the two halves are equal) into a LENGTH statement (the base is split proportionally) — which is exactly the kind of conversion a competition goal is always asking for.',
    },
    {
      kind: 'para',
      text: 'Why it works, in one area argument (Lesson 9.1). Let AD bisect ∠A. Compute the ratio of the areas of triangles ABD and ACD two ways. Base way: both triangles stand on the line BC and share the perpendicular height from A, so their areas are in the ratio BD : DC. Sine way: each area is half the product of its two sides from A with the sine of the angle between them — ½·AB·AD·sin∠BAD against ½·AC·AD·sin∠CAD — and the bisector makes the two angles equal, so the sines cancel and the areas are in the ratio AB : AC. Same two areas, two ratios: BD/DC = AB/AC. The proof is worth memorising as a TEMPLATE — the two-ways-to-count-an-area trick — because it reappears in half the ratio theorems of this book. And there is a bonus worth banking: run the same argument at all three vertices and the three planted ratios telescope — (AB/AC)·(CA/CB)·(BC/BA) = 1 — which is Ceva\u2019s theorem (Lesson 3.5) announcing that the three bisectors CONCUR, at the incentre. The medians pass the same test at 1·1·1 = 1 and concur at the centroid; the bisectors telescope to 1 and concur at the incentre. One telescope, two famous concurrences.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the planted ratio on the 8-12-10 triangle',
      steps: [
        'Set-up: a triangle with AB = 8, AC = 12 and BC = 10; the bisector of ∠A meets BC at D. The goal is the split of BC.',
        'The move: draw AD — one segment, and the two halves of ∠A now carry the same mark. Nothing else is added.',
        'The theorem: BD/DC = AB/AC = 8/12 = 2/3 — the far side inherits the ratio of the flanking sides.',
        'The split: BC = 10 divided in the ratio 2 : 3 gives parts of 4 and 6, so BD = 4 and DC = 6. Check: 4 + 6 = 10, and 4 : 6 = 2 : 3 as required.',
        'True-to-scale bookkeeping: the foot of the altitude from A lands 1 unit from B and √63 = 7.9372539 units above BC, so the drawn apex is computed, not sketched — the bisector really does land at BD = 4.',
        'Answer: BD = 4, DC = 6 — one auxiliary segment turned an angle condition into a length split.',
      ],
      answer: 'BD/DC = 8/12 = 2/3, so BD = 4 and DC = 6 (check 4 + 6 = 10).',
    },
    {
      kind: 'figure',
      caption: 'Station 4 true to scale: the triangle AB = 8, AC = 12, BC = 10 at 28 px per unit, with the bisector AD (orange) meeting BC at D. The two amber arcs at A mark the equal halves α of the bisected angle — the equality that drives the whole theorem — and the base labels price the planted ratio: BD = 4, DC = 6, with 8 : 12 = 2 : 3 = 4 : 6. The side panel records the rule, the split check 4 + 6 = 10, and the Ceva telescope that makes the three bisectors concur.',
      svg: geo121B5(
        'The angle bisector from A meeting BC at D on the 8-12-10 triangle, splitting BC into BD = 4 and DC = 6 in the ratio of the flanking sides',
        'A violet triangle with base BC = 10 drawn at 28 pixels per unit, sides AB = 8 and AC = 12, and an orange bisector from apex A to point D on the base. Two amber arcs at A mark the equal half-angles, and the base is labelled B, D = 4, C = 6. A side panel states the angle-bisector theorem BD/DC = AB/AC, the computation 8/12 = 2/3 giving BD = 4 and DC = 6 with the check 4 + 6 = 10, and the Ceva telescope note that the three bisectors of a triangle concur because their ratios multiply to 1.',
      ),
    },
    {
      kind: 'para',
      text: 'When to smell the move. The goal tell: the wanted quantity is a ratio of pieces of one side, or a point where a cevian meets a side, or a length that would be known if only the base were split in a known ratio. The given tell: an angle bisector drawn or constructed (Lesson 8.2 builds it with three arcs); an incentre or excircle mentioned; an angle given in a doubled or halved form that you are invited to bisect yourself. The reverse use is just as common: if a problem TELLS you the split — say BD : DC = 2 : 3 — then read the theorem backwards: AB : AC = 2 : 3, and the angle at A was bisected all along. The theorem is a two-way street, and examination writers love to pave it in the direction you did not expect.',
    },

    /* -------------------------------------------------------------- */
    /* 6. Station 5 — the parallel through a vertex                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station 5 — the parallel through a vertex' },
    {
      kind: 'para',
      text: 'The rule of craft: when a figure mixes lengths along different directions — a trapezium, a triangle with a cevian, any configuration where a ratio needs to travel from one line to another — draw ONE line parallel to a chosen direction through ONE well-chosen vertex. A parallel is the cheapest auxiliary there is, because it COPIES ANGLES (corresponding and alternate angles, Lesson 2.3) and copied angles mint similar triangles (AA, Lesson 4.3), and similar triangles move ratios between lines for free (the basic proportionality theorem of Lesson 4.2). Two machines in this book are nothing but frozen versions of the move. The triangle midline: join the midpoints of two sides and the segment is parallel to the third side and half its length (Lesson 6.2). The trapezium midline: join the midpoints of the legs and the segment is parallel to the bases and exactly their average, (a + b)/2. The engine\u2019s witness: bases 6 and 14 give the midline (6+14)/2 = 10 — the arithmetic mean, arriving as a length.',
    },
    {
      kind: 'para',
      text: 'Why the midline machines work, by the doubling construction — the parallel move caught in the act. Take triangle ABC with D the midpoint of AB and E the midpoint of AC; the claim is DE ∥ BC and DE = BC/2. Extend DE beyond E to a point F with EF = ED — a pure parallel-flavoured construction, building a parallelogram on purpose — and join C to F. Now triangles AED and CEF have AE = EC (E is a midpoint), ∠AED = ∠CEF (vertically opposite angles, Lesson 2.1), and ED = EF (by construction), so they are congruent by SAS (Lesson 3.2). Hence CF = AD = DB, and CF is parallel to DB (both parallel to DE\u2019s direction by the congruence\u2019s angle copy), which makes DBCF a parallelogram (Lesson 6.1): DF ∥ BC and DF = BC. But DF = DE + EF = 2·DE, so DE = BC/2 — and DE, lying along DF, is parallel to BC. For the trapezium the same argument run twice, once on each side triangle left by dropping the perpendiculars from the shorter base, averages the two bases into the midline: midline = (a + b)/2. And those dropped perpendiculars are a sibling move worth naming here: in the isosceles trapezium with bases 14 and 6 and legs 5, each perpendicular cuts off a projection of (14 − 6)/2 = 4 and stands at height √(5² − 4²) = √9 = 3 — the 3-4-5 triple living inside the trapezium, ready for any height question.',
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the midline move, both machines',
      steps: [
        'Set-up (trapezium): an isosceles trapezium with bases 14 and 6 and legs 5. The goal: the midline.',
        'The move: join the midpoints of the two legs — one segment, the midline, parallel to both bases by construction.',
        'The machine: midline = (a + b)/2 = (6 + 14)/2 = 20/2 = 10.',
        'Cross-check by decomposition: drop the perpendiculars from the ends of the shorter base. Each projection is (14 − 6)/2 = 4, and each leg of 5 carries the height √(5² − 4²) = √9 = 3 — a pair of 3-4-5 triangles. Slide them together and a 6-by-3 rectangle remains, so the area is also 10·3 = 30 by the trapezium area formula of Lesson 9.1 — the midline 10 is doing the averaging in public.',
        'Set-up (triangle): midpoints D of AB and E of AC in a triangle with BC = 10. The goal: DE.',
        'The doubling construction: extend DE to F with EF = ED; the SAS congruence on AE = EC, the vertical angles, and ED = EF builds the parallelogram DBCF, so DE = DF/2 = BC/2 = 5, parallel to BC.',
        'Answer: trapezium midline (6+14)/2 = 10; triangle midline BC/2 = 5 — one parallel through one vertex powers both machines.',
      ],
      answer: 'trapezium midline (6+14)/2 = 10 (with height 3 from the 3-4-5 legs); triangle midline BC/2 = 5 on BC = 10.',
    },
    {
      kind: 'figure',
      caption: 'Station 5 true to scale, both machines. Left: the isosceles trapezium with bases 14 and 6 and legs 5 at 20 px per unit, with the midline (green) joining the leg midpoints — exactly (6+14)/2 = 10 units long, 200 px. Right: the triangle with BC = 10 and midpoints D, E of the other two sides; the green midline DE = 5 runs parallel to BC, and the dashed doubling construction EF = ED (with CF drawn) exhibits the parallelogram DBCF that proves both the parallelism and the half-length. One parallel through one vertex is the engine of every line in the figure.',
      svg: geo121B6(
        'The parallel-through-a-vertex move as two midline machines: the trapezium midline (6+14)/2 = 10 and the triangle midline BC/2 = 5 with its doubling construction',
        'Two panels. Left: a violet isosceles trapezium with bases 14 and 6 and legs 5 drawn at 20 pixels per unit, with a green midline of length 10 joining the leg midpoints and the formula (6+14)/2 = 10 beneath. Right: a violet triangle with base BC = 10, green midline DE = 5 joining the midpoints of the other two sides, a dashed doubling extension to F with the segment CF drawn, and the faint parallelogram DBCF shaded, with the note DE = BC/2 proved by SAS on AE = EC, vertical angles and ED = EF.',
      ),
    },
    {
      kind: 'para',
      text: 'When to smell the move. Midpoints anywhere in the figure — of sides, of diagonals, of arcs — are licences to draw midlines. A trapezium with a height, area, or base question is a licence to drop the perpendiculars and average the bases. A ratio asked across non-parallel lines is a licence to build the parallel that connects them: through the vertex where the known ratio lives, draw the parallel to the line where the unknown ratio lives, and AA delivers the bridge (Lessons 4.2 and 4.3). And in the Ceva–Menelaus country of Lesson 3.5, the parallel through a vertex is the standard instrument for CONVERTING a cevian problem into a pair of similar triangles on a transversal — the exercises drill exactly that translation. The discipline to keep: draw ONE parallel, through ONE vertex, chosen so the two triangles it creates each carry one of the two quantities the goal connects. A parallel that creates two triangles neither of which touches the goal is decoration again.',
    },

    /* -------------------------------------------------------------- */
    /* 7. Station 6 — the altitude to the hypotenuse                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station 6 — the altitude to the hypotenuse: the similarity machine' },
    {
      kind: 'para',
      text: 'The rule of craft: in a right triangle, the moment the goal involves PIECES of the hypotenuse, a product of the legs, or the distance from the right angle to the hypotenuse — drop the altitude from the right angle to the hypotenuse. That one dropped segment splits the triangle into THREE similar right triangles — the big one and the two small ones — and every relation among the six lengths of the figure (two legs, one hypotenuse, two segments, one altitude) is a single ratio read off the similarity pile. This is the machine Lesson 4.4 called the altitude on the hypotenuse; competition geometry runs it constantly, because it is the only move that manufactures similar triangles inside a figure that seemed to contain only ONE triangle.',
    },
    {
      kind: 'derivation',
      title: 'Why the dropped altitude builds a machine',
      statement: 'Claim: in the right triangle ABC with the right angle at A, legs AB and AC, and hypotenuse BC, the altitude AH to BC (with BH = p and HC = q, AH = h) creates three similar right triangles and yields AB² = p·BC, AC² = q·BC, h² = p·q, and h = AB·AC/BC.',
      steps: [
        {
          label: 'Three similar right triangles',
          formula: '\\triangle ABH \\sim \\triangle ABC \\sim \\triangle ACH \\quad (\\text{AA, Lesson 4.3})',
          explanation: 'Triangle ABH shares the angle at B with triangle ABC and has a right angle at H against ABC\u2019s right angle at A — two cards, similar. Triangle ACH shares the angle at C with ABC and again brings a right angle. All three triangles carry the same three angles: the machine\u2019s moving parts are one triangle in three sizes.',
        },
        {
          label: 'Each leg squared = its near segment × the hypotenuse',
          formula: 'AB^{2} = BH \\cdot BC, \\qquad AC^{2} = HC \\cdot BC',
          explanation: 'Match the triangles carefully — vertex A of the small triangle ABH corresponds to vertex A of the big triangle, H of the small to B of the big... read the correspondence as hypotenuse-over-hypotenuse and leg-over-matching-leg: AB/BC = BH/AB gives AB² = BH·BC, and the same reading on the other side gives AC² = HC·BC. Each leg is the geometric mean of the hypotenuse and the segment adjacent to that leg.',
        },
        {
          label: 'The altitude is the geometric mean of the segments',
          formula: 'h^{2} = p \\cdot q',
          explanation: 'Match the two SMALL triangles with each other: AH of one corresponds to HC of the other and BH corresponds to AH, so AH/HC = BH/AH, which is h² = p·q. The dropped altitude is the geometric mean of the two segments it creates — the reading that gives this machine its name in Lesson 4.4.',
        },
        {
          label: 'The height from the legs — areas both ways',
          formula: 'h = \\tfrac{AB \\cdot AC}{BC}',
          explanation: 'Compute the area of the triangle twice (Lesson 9.1): half the product of the legs, and half the product of the hypotenuse with the dropped height. Equate and cancel: AB·AC = BC·h, so h = AB·AC/BC. This fourth reading is the fastest in practice and the one the engine pins hardest.',
        },
      ],
      result: 'On the 5-12-13 (legs 5 and 12, hypotenuse 13): p = 25/13 = 1.9230769, q = 144/13 = 11.0769231 — and p + q = 169/13 = 13 exactly — with h = 60/13 = 4.6153846 and h² = (25/13)·(144/13) = 3600/169. Every reading is one ratio from the pile.',
    },
    {
      kind: 'equation',
      latex: 'p = \\tfrac{AB^{2}}{BC}, \\quad q = \\tfrac{AC^{2}}{BC}, \\quad h = \\tfrac{AB \\cdot AC}{BC}, \\quad h^{2} = p q \\tag{12.3}',
      note: 'The altitude machine (Lesson 4.4\u2019s altitude on the hypotenuse, run as a competition instrument): the segments of the hypotenuse, the height, and the geometric-mean readings, all from the three similar right triangles. Engine witness on the 5-12-13: p = 25/13 = 1.9230769 and q = 144/13 = 11.0769231 (sum 13), h = 60/13 = 4.6153846, h² = (25/13)(144/13) = 3600/169, and the leg readings check at AB² = 25 and AC² = 144. Note the fractions\u2019 second appearance: 25/13 and 60/13 were already the tangent-figure\u2019s foot splits in Station 2 — one right triangle, many jobs.',
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the machine on the 5-12-13',
      steps: [
        'Set-up: the 5-12-13 right triangle, right angle at A, hypotenuse BC = 13. Drop the altitude AH; the foot H splits BC into p = BH and q = HC. All six lengths of the figure are now in play.',
        'The near segments: p = AB²/BC = 25/13 = 1.9230769 and q = AC²/BC = 144/13 = 11.0769231. The short leg owns the short segment — the correspondence discipline in one slogan.',
        'Check the tiling: 25/13 + 144/13 = 169/13 = 13 exactly. The two segments tile the hypotenuse; if your computed segments do not sum to the hypotenuse, a correspondence was misread.',
        'The height, two ways: h = AB·AC/BC = 60/13 = 4.6153846 by the area reading; and h² = p·q = (25/13)·(144/13) = 3600/169, whose square root is exactly 60/13. Two routes, one number — the honest certificate.',
        'The leg readings: AB² = p·BC = (25/13)·13 = 25 and AC² = q·BC = (144/13)·13 = 144. The machine reproduces the very legs it started from — the strongest check available, since it closes the loop.',
        'Answer: p = 25/13 = 1.9230769, q = 144/13 = 11.0769231, h = 60/13 = 4.6153846, with h² = pq = 3600/169 and p + q = 13.',
      ],
      answer: 'BH = 25/13 = 1.9230769, HC = 144/13 = 11.0769231 (sum 13), AH = 60/13 = 4.6153846; AH² = (25/13)(144/13) = 3600/169.',
    },
    {
      kind: 'figure',
      caption: 'Station 6 true to scale: the 5-12-13 at 25 px per unit with the altitude AH (orange) dropped from the right angle at A (red mark) to the hypotenuse BC, foot H. The two small triangles are shaded — triangle ABH in violet tint, triangle ACH in amber tint — the three similar triangles the drop creates. Labels price the machine: BH = 25/13, HC = 144/13, AH = 60/13, with the side panel running all four readings: AB² = (25/13)·13 = 25, AC² = (144/13)·13 = 144, AH² = (25/13)·(144/13) = 3600/169 = (60/13)², and 25/13 + 144/13 = 13 — plus the decimal census 1.9230769 and 11.0769231.',
      svg: geo121B7(
        'The altitude-to-hypotenuse machine on the 5-12-13: the dropped altitude splits the hypotenuse into 25/13 and 144/13 and stands 60/13 high',
        'A tall violet right triangle with legs 5 and 12 at 25 pixels per unit, red right-angle mark at A, and an orange altitude from A to the hypotenuse BC meeting it at H with a red right-angle mark. The two small triangles are shaded differently. Labels read AB = 5, AC = 12, BC = 13, BH = 25/13, HC = 144/13, AH = 60/13, and a side panel runs the four readings of the machine: AB squared = 25, AC squared = 144, AH squared = 3600/169 = (60/13) squared, and the segments summing to 13, with the decimals 1.9230769 and 11.0769231.',
      ),
    },
    {
      kind: 'para',
      text: 'When to smell the move, and the error it punishes. The configuration tell: a right triangle plus anything about the interior of the hypotenuse — a point on it, a foot of something, a length from the right angle across to it. The goal tell: a product of legs (the area reading h = AB·AC/BC rearranges it), a geometric mean, a projection. The classic error: misreading the correspondences. Write the three triangles in matching vertex order BEFORE reading any ratio — ABH with A first, ABC with A first, ACH with A first — because the natural instinct swaps the two segments. The engine slogan prevents it: the SHORT leg owns the SHORT segment (5 owns 25/13, 12 owns 144/13). And remember the machine runs backwards: given h and one segment, the pile returns p·q = h² and the leg readings; given the legs, it prices everything. Three similar triangles are six lengths\u2019 worth of information in a two-stroke drawing.',
    },

    /* -------------------------------------------------------------- */
    /* 8. Station 7 — the circumcircle move                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station 7 — the circumcircle: cyclic first, then Ptolemy' },
    {
      kind: 'para',
      text: 'The rule of craft: when a problem shows four points and a pair of angles that look supplementary, or a right angle sitting at two corners of a quadrilateral, or three points that a circle would love to pass through — DRAW THAT CIRCLE. The circumcircle through three of the points is always legal (Lesson 8.4 constructs it); the question is whether the fourth point lies on it, and the cyclic test is one angle sum: opposite angles adding to 180° (Lesson 7.4). Cyclicity is the second currency of competition geometry, because a certified cyclic quadrilateral pays immediately: angles standing on the same chord are equal (Lesson 7.2), opposite angles sum to two right angles, and Ptolemy\u2019s theorem (Lesson 7.6) prices the diagonals against the sides — the product of the diagonals equals the sum of the products of opposite sides. The engine\u2019s witness is the most symmetric cyclic quadrilateral of all: the rectangle. Every rectangle is cyclic (opposite angles 90° + 90° = 180°), and on the 6-by-8 rectangle Ptolemy reads AC·BD = AB·CD + BC·DA = 6·6 + 8·8 = 100 = 10·10 — the diagonal priced at 10 without a single square root.',
    },
    {
      kind: 'para',
      text: 'Ptolemy\u2019s theorem, stated and spent. In a cyclic quadrilateral ABCD with sides AB, BC, CD, DA and diagonals AC, BD: AC·BD = AB·CD + BC·DA (Lesson 7.6 proves it by the clever insertion of a point on a diagonal that splits an angle — itself a beautiful auxiliary-line story). On the rectangle the theorem is at its friendliest: both diagonals are equal (rectangle diagonals, Lesson 6.1) and both opposite-side products are squares of the sides, so Ptolemy reads d² = 6·6 + 8·8 = 100 and d = 10 — the 6-8-10 triple arriving by way of the circle. The square is the theorem\u2019s cleanest tuning fork: side 5 gives d² = 5·5 + 5·5 = 50, so d = √50 = 5√2 = 7.0710678; a square of side 7 would price at 7√2 = 9.8994949. And notice how the station composes with Station 1: the circumcircle of the rectangle has its centre at the crossing of the diagonals — the midpoint of each diagonal, each diagonal a hypotenuse — with radius exactly half the diagonal. The moves of this lesson are one family, and the rectangle witness shows three of them shaking hands.',
    },
    {
      kind: 'example',
      title: 'Illustration 7 — Ptolemy prices two rectangles',
      steps: [
        'Set-up: a 6-by-8 rectangle. The goal is its diagonal — priced here the Ptolemy way, as a drill of the circumcircle move.',
        'The move: draw the circumcircle. A rectangle is always cyclic — opposite angles are 90° + 90° = 180°, the cyclic test of Lesson 7.4 — and the centre O is the crossing of the diagonals with radius 5, because each diagonal is a hypotenuse of a right triangle and Station 1 puts its circumcentre at the midpoint (the 6-8-10 at half price: 10/2 = 5).',
        'Ptolemy: AC·BD = AB·CD + BC·DA. Substituting AB = CD = 6 and BC = DA = 8 gives 6·6 + 8·8 = 36 + 64 = 100.',
        'The diagonal: AC = BD (rectangle diagonals), so AC·BD = AC² = 100 = 10·10, giving AC = 10 — the 6-8-10 triple, priced by a circle instead of Pythagoras. Both instruments, one number; the engine checks them against each other.',
        'The square twin: side 5 gives d² = 5·5 + 5·5 = 50, so d = √50 = 5√2 = 7.0710678. A square of side 7 would price at 7√2 = 9.8994949 — the standard census of the next section.',
        'Answer: the rectangle\u2019s diagonal is 10 (Ptolemy: 6·6 + 8·8 = 100 = 10·10); the square\u2019s diagonal is 5√2 = 7.0710678.',
      ],
      answer: 'rectangle: 6·6 + 8·8 = 100 = 10·10 → diagonal 10; square: d² = 5·5 + 5·5 = 50 → d = 5√2 = 7.0710678 (and 7√2 = 9.8994949 for side 7).',
    },
    {
      kind: 'figure',
      caption: 'Station 7 true to scale, two witnesses. Left: the 6-by-8 rectangle at 32 px per unit inscribed in its circumcircle (dashed orange — the circle the move adds), centre O at the diagonal crossing, radius 5 units = 160 px; Ptolemy reads AC·BD = AB·CD + BC·DA = 6·6 + 8·8 = 100 = 10·10, pricing each diagonal at 10. Right: the square of side 5 at 30 px per unit in its circumcircle, with Ptolemy\u2019s d² = 5·5 + 5·5 = 50 giving the diagonal 5√2 = 7.0710678. Both figures carry the cyclic fact in the caption of the picture: opposite right angles summing to 180°.',
      svg: geo121B8(
        'The circumcircle move with Ptolemy: the 6-by-8 rectangle priced at 6·6 + 8·8 = 100 = 10·10, and the square of side 5 priced at 5√2 = 7.0710678',
        'Two panels. Left: a violet 6-by-8 rectangle inscribed in a dashed orange circumcircle with centre O at the diagonal crossing, sides labelled 6 and 8, diagonals labelled 10, and the Ptolemy equation 6·6 + 8·8 = 100 = 10·10 beneath, with a note that every rectangle is cyclic because opposite right angles sum to 180 degrees. Right: a violet square of side 5 in its dashed circumcircle with diagonals drawn and the equation d² = 5·5 + 5·5 = 50 giving d = 5√2 = 7.0710678.',
      ),
    },
    {
      kind: 'para',
      text: 'When to smell the move. The phrase-tell: prove that four points are concyclic; find the angle ∠APD given an inscribed configuration; compare a diagonal product with a side product. The picture-tell: two right angles subtending the same segment — that segment is a diameter of the circle through the four points (Thales, Lesson 7.2), so the circle is already there, waiting to be drawn. The composition-tell: a right triangle whose circumcircle would carry a fourth point — Station 1 builds the circle at half the hypotenuse, and the cyclic move then runs Ptolemy or the angle theorems on it. The discipline to keep: cyclicity must be EARNED — either the four angles at the vertices are certified (opposite angles summing to 180°), or the four points are certified equidistant from one centre. Drawing a beautiful circle through four points that are not certified cyclic is the most tempting false move in the entire craft; the diagram census below exists partly to police it.',
    },

    /* -------------------------------------------------------------- */
    /* 9. Station 8 — the angle-doubling flagship                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Station 8 — the angle-doubling flagship: ∠B = 2∠C' },
    {
      kind: 'para',
      text: 'The rule of craft: whenever a problem says that one angle is DOUBLE another — ∠B = 2∠C, or an exterior angle that visibly contains a copy of a remote interior angle — BISECT THE BIGGER ONE. The bisector manufactures two things at once: an isosceles triangle (the half-angle at the bisected vertex equals the original small angle, so the triangle built on them has two equal angles and therefore two equal sides, Lesson 3.3), and a similar-triangle pair (the small triangle at the bisected vertex carries the same three angles as the original triangle). Together they force a quadratic identity on the sides — the engine\u2019s flagship: AC² = AB² + AB·BC. An angle condition has become a length equation, and length equations are what examinations actually ask you to solve.',
    },
    {
      kind: 'derivation',
      title: 'The doubling identity, proved',
      statement: 'Claim: in triangle ABC with ∠B = 2∠C, the sides satisfy AC² = AB² + AB·BC. (This is the identity the engine pins as the chapter flagship; the proof is the doubling construction in four moves.)',
      steps: [
        {
          label: 'Bisect the doubled angle',
          formula: 'BD \\text{ bisects } \\angle B: \\quad \\angle ABD = \\angle DBC = \\angle C',
          explanation: 'Draw the bisector of ∠B, meeting AC at D. Each half of ∠B equals ∠C, because ∠B was given as 2∠C. One auxiliary segment; two equal-angle marks now exist in the figure.',
        },
        {
          label: 'The isosceles half',
          formula: '\\angle DBC = \\angle DCB \\;\\Longrightarrow\\; DB = DC \\ (\\text{Lesson 3.3})',
          explanation: 'In triangle DBC, the angle at B is ∠C (the half) and the angle at C is ∠C (the original) — two equal angles, so the triangle is isosceles with DB = DC. The bisector has manufactured a free length equality that the statement never mentioned.',
        },
        {
          label: 'The similar pair',
          formula: '\\triangle ABD \\sim \\triangle ACB \\quad (\\text{AA, Lesson 4.3})',
          explanation: 'Triangle ABD has angles: ∠A (shared with the big triangle), ∠ABD = ∠C, and therefore ∠ADB = 180° − ∠A − ∠C = ∠B. The big triangle ACB has angles ∠A, ∠B, ∠C. Same set — so the triangles are similar, with the correspondence A ↔ A, B ↔ C, D ↔ B. The bisector has manufactured the missing similar triangle.',
        },
        {
          label: 'Read two ratios and assemble',
          formula: 'AB^{2} = AC \\cdot AD, \\quad AB \\cdot BC = AC \\cdot BD \\;\\Longrightarrow\\; AC^{2} = AB^{2} + AB \\cdot BC',
          explanation: 'From the similarity: AB/AC = AD/AB gives AB² = AC·AD, and AB/AC = BD/CB gives AB·BC = AC·BD. Now add the side AC as AC = AD + DC = AD + DB (the isosceles half), multiply through by AC, and substitute the two ratio readings: AC² = AC·AD + AC·DB = AB² + AB·BC. The identity is proved.',
        },
      ],
      result: 'The doubling identity AC² = AB² + AB·BC whenever ∠B = 2∠C — witnessed at ∠C = 30°, ∠B = 60°, ∠A = 90°, BC = 10: AB = 5, AC = 5√3 = 8.6602540, and AC² = 75 = AB² + AB·BC = 25 + 50.',
    },
    {
      kind: 'equation',
      latex: 'AC^{2} = AB^{2} + AB \\cdot BC \\quad (\\angle B = 2\\,\\angle C) \\tag{12.4}',
      note: 'The doubling identity: the side opposite the doubled angle, squared, equals the square of the side adjacent to it plus their product with the third side. Engine witness: ∠C = 30°, ∠B = 60°, ∠A = 90° with BC = 10 forces AB = 5 and AC = 5√3 = 8.6602540 (the 1 : √3 : 2 census halves the hypotenuse), and both sides of the identity read 75 = 25 + 50. The converse also holds: sides obeying the identity force the angle doubling — the identity characterises the condition.',
    },
    {
      kind: 'example',
      title: 'Illustration 8 — the flagship on its home witness',
      steps: [
        'Set-up: triangle ABC with ∠C = 30°, ∠B = 60° — the doubling, twice over — so ∠A = 180° − 30° − 60° = 90°; and BC = 10, the hypotenuse.',
        'The census first: a 30-60-90 triangle is half an equilateral triangle (fold two copies along the long leg), so its sides run in the ratio 1 : √3 : 2 — the side opposite 30° is half the hypotenuse: AB = 10/2 = 5.',
        'The long leg: AC = AB·√3 = 5√3 = 8.6602540, the same height an equilateral triangle of side 10 carries.',
        'The identity, checked: AC² = (5√3)² = 75, and AB² + AB·BC = 5² + 5·10 = 25 + 50 = 75. Equation (12.4) holds — both sides read 75.',
        'The construction, drawn: the bisector BD of ∠B lands on AC at D. The isosceles half gives DB = DC; the bisector theorem (Station 4) gives AD : DC = AB : BC = 1 : 2, so AD = AC/3 and D sits one third of the way up the long leg — every pixel of the figure is this arithmetic.',
        'Answer: AB = 5, AC = 5√3 = 8.6602540, and AC² = 75 = 25 + 50 — the flagship witnessed from census, identity and construction at once.',
      ],
      answer: 'AB = 5, AC = 5√3 = 8.6602540; AC² = 75 = AB² + AB·BC = 25 + 50 (with ∠C = 30°, ∠B = 60°, ∠A = 90°, BC = 10).',
    },
    {
      kind: 'figure',
      caption: 'Station 8 true to scale: the 30-60-90 witness at 26 px per unit — right angle at A (red mark), ∠B = 60° bisected by BD (orange) into two 30° arcs, ∠C = 30° carrying the third equal arc. The tick marks record the isosceles half DB = DC, and the shaded triangle ABD against the whole triangle ABC exhibits the similar pair that forces the identity. Labels: AB = 5, AC = 5√3, BC = 10; the side panel runs the census 1 : √3 : 2 to AB = 5, AC = 5√3 = 8.6602540 and checks the identity AC² = 75 = 25 + 50.',
      svg: geo121B9(
        'The angle-doubling flagship on the 30-60-90 witness: the bisector of the 60-degree angle builds an isosceles half and a similar pair, forcing AC² = AB² + AB·BC',
        'A violet right triangle with the right angle at A, hypotenuse BC = 10, AB = 5 and AC = 5√3 at 26 pixels per unit. The 60-degree angle at B is bisected by an orange segment BD to point D on AC, with two amber 30-degree arcs at B and one at C, tick marks showing DB = DC, and the small triangle ABD shaded amber against the violet whole. A side panel states the identity AC² = AB² + AB·BC, the construction notes, the census 1 : √3 : 2 giving AB = 5 and AC = 5√3 = 8.6602540, and the check AC² = 75 = 25 + 50.',
      ),
    },
    {
      kind: 'para',
      text: 'When to smell the move, and the trap it sets. The triggers: an angle given as double another; an exterior angle equal to the sum of two remote interiors with one of them equal to the third; a problem asking you to prove AC² = AB² + AB·BC or any of its rearrangements (AB·BC = AC² − AB² is the same sentence factored); a 30-60-90 triangle hiding anywhere, since ∠B = 2∠C is exactly what 60 = 2·30 says. The trap: the identity is NOT symmetric in the vertices. The side that gets squared ALONE is the side opposite the DOUBLED angle — AC when ∠B = 2∠C, because AC faces B. If instead ∠C = 2∠B, the identity reads AB² = AC² + AC·BC: same theorem, different clothing, and swapping the roles silently in an examination costs the whole mark. Write the doubled angle, point at the side facing it, and square that one.',
    },

    /* -------------------------------------------------------------- */
    /* 10. the diagram census                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The diagram census: reading a competition figure' },
    {
      kind: 'para',
      text: 'Before any move is made, the figure itself must be read — and reading a competition figure is a skill with rules, not a glance. The discipline is to convert the drawing into an inventory of LICENCES: every mark you can legitimately add is a theorem you may later spend. Work through the census in order. First, mark every equal angle the moment it is proved or given — equal marks are claims, and the figure becomes a ledger of claims. Second, tick equal sides: a tick is a licence to substitute one length for another without a further word. Third, chase the cyclic quadrilaterals: dash the circumcircle through any three interesting points and test the fourth by the opposite-angle sum (Lesson 7.4) — a certified cyclic quadrilateral opens the angle-on-chord theorems (Lesson 7.2) and Ptolemy (Lesson 7.6). Fourth, draw the radius nobody drew: every centre-to-point join is a candidate perpendicular (Station 2), a candidate equal length, a candidate isosceles triangle. Fifth, ask the Station 1 question — which triangle here is the midpoint of whose hypotenuse? And sixth, price every circle-point pair by its power (Station 3): one multiplication, three registers, no diagram trust required.',
    },
    {
      kind: 'figure',
      caption: 'The diagram census on a competition figure: a cyclic quadrilateral ABCD on a circle of radius 150 px, centre O. The census marks are all present: equal chords BC = CD = 212.1 px carry single ticks (equal chords, equal arcs — Lesson 7.1); the angles ∠BAC and ∠BDC, both standing on chord BC, are marked with equal arcs and computed at 45.0° each (Lesson 7.2); the four dashed radii are the radius nobody drew; and the checklist panel asks the six census questions in order — including which triangle is the midpoint of whose hypotenuse, and which point\u2019s power prices the wanted length. Annotate first, solve second.',
      svg: geo121B10(
        'A cyclic quadrilateral annotated by the diagram census: equal chords ticked, equal angles on the same chord marked, the four radii dashed, and a six-item checklist',
        'A violet circle with centre O and a cyclic quadrilateral ABCD inscribed, drawn from computed parametric angles. The equal chords BC and CD carry green tick marks and the label BC = CD, the angles BAC and BDC are marked with amber arcs and computed labels of 45.0 degrees each, and four dashed teal radii run from the centre to the vertices. A checklist panel on the right lists the six census questions with numbered badges: equal sides ticked, angles on the same chord equal, the cyclic test on opposite angles, the radius nobody drew, which triangle is the midpoint of whose hypotenuse, and which point\u2019s power prices the wanted length.',
      ),
    },
    {
      kind: 'list',
      items: [
        'Mark every equal angle the moment it is proved — equal marks are claims you can spend later (the notation discipline of Lesson 2.1).',
        'Tick equal sides: a tick is a licence to substitute one length for another without a further word.',
        'Dash the circumcircle through any three interesting points and test the fourth by the opposite-angle sum — 180° means cyclic (Lesson 7.4), and cyclic means Ptolemy (Lesson 7.6).',
        'Draw the radius nobody drew: a centre-to-point join is a candidate perpendicular (Station 2), a candidate equal length, a candidate isosceles triangle.',
        'Ask which triangle is the midpoint of whose hypotenuse: a right angle plus a midpoint is a circumcentre waiting to be claimed (Station 1).',
        'List the similar-triangle pairs by name before touching any lengths: similarity is the only machine that converts angle equality into length ratios (Lessons 4.2 and 4.3).',
        'Price every circle-point pair by its power — one multiplication, three registers (Station 3) — before hunting individual lengths.',
        'Re-read the goal after the census, not before: the annotations decide which move the goal is inviting, and the census is what makes the invitation legible.',
      ],
    },
    {
      kind: 'table',
      caption: 'The eight moves: what you add, what it runs, what it pays',
      head: ['Station', 'The move you ADD', 'The tool it runs', 'The pinned witness'],
      rows: [
        ['1', 'the midpoint of the hypotenuse, joined to all vertices', 'rectangle completion (6.1); Apollonius median (3.6)', '3-4-5: M sits 2.5 from all three vertices; 6-8-10: 5; median 2.5000000'],
        ['2', 'the radius to the tangent point', 'tangent ⊥ radius (7.3); Pythagoras (4.4)', 'OP = 13, r = 5 → PT = 12; OP = 25, r = 7 → PT = 24'],
        ['3', 'the power line-up (any second line through the point)', 'power of a point, three registers (7.5)', '4·9 = 36 → tangent 6; 6·8 = 48 = 4·12; 5·20 = 100 → tangent 10'],
        ['4', 'the angle bisector', 'angle-bisector theorem (3.6)', 'AB = 8, AC = 12, BC = 10 → BD = 4, DC = 6'],
        ['5', 'the parallel through a vertex', 'midlines (6.2); proportionality (4.2)', 'trapezium midline (6+14)/2 = 10; triangle midline BC/2'],
        ['6', 'the altitude to the hypotenuse', 'similar right triangles (4.4)', '5-12-13: h = 60/13 = 4.6153846; segments 25/13 = 1.9230769 and 144/13 = 11.0769231'],
        ['7', 'the circumcircle', 'cyclicity (7.4); Ptolemy (7.6)', '6·6 + 8·8 = 100 = 10·10; square 5 → 5√2 = 7.0710678'],
        ['8', 'the bisector of the doubled angle', 'isosceles half (3.3); AA similarity (4.3)', '∠B = 2∠C → AC² = AB² + AB·BC; witness 75 = 25 + 50 on BC = 10'],
      ],
    },
    {
      kind: 'table',
      caption: 'The standard-triangles census: the shapes whose prices you should know cold',
      head: ['The shape', 'The census', 'The pinned price', 'Where it works'],
      rows: [
        ['the 3-4-5 right triangle', 'legs 3, 4; hypotenuse 5', 'midpoint of the hypotenuse 2.5 from all three vertices; Apollonius median 2.5000000', 'Station 1; rectangle diagonals'],
        ['the 5-12-13 right triangle', 'legs 5, 12; hypotenuse 13', 'tangent PT = 12 at OP = 13, r = 5; altitude h = 60/13 = 4.6153846; segments 25/13 = 1.9230769, 144/13 = 11.0769231', 'Stations 2 and 6'],
        ['the 6-8-10 right triangle', 'the 3-4-5 doubled', 'midpoint at 5; Ptolemy rectangle 6·6 + 8·8 = 100 = 10·10', 'Stations 1 and 7'],
        ['the 7-24-25 right triangle', 'the tangent twin', 'OP = 25, r = 7 → PT = 24', 'Station 2'],
        ['the half-equilateral (30-60-90)', 'sides 1 : √3 : 2', 'on hypotenuse 10: AB = 5, AC = 5√3 = 8.6602540; AC² = 75 = 25 + 50', 'Station 8'],
        ['the equilateral, side 10', 'all angles 60°', 'height 5√3 = 8.6602540', 'Station 8; the census'],
        ['the square, side 5', 'diagonals equal, perpendicular', 'diagonal 5√2 = 7.0710678 (Ptolemy: 5·5 + 5·5 = 50)', 'Station 7'],
        ['the square, side 7', 'the census scaled', 'diagonal 7√2 = 9.8994949', 'the standard census'],
        ['the isosceles trapezium', 'bases 14, 6; legs 5', 'projections 4, height 3 (the 3-4-5 inside); midline (6+14)/2 = 10', 'Station 5; the exercises'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. the graded craft                                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The graded craft: how L1 to L6 use these moves',
      text: 'Honest labels, level by level — and an honesty note first: nothing below reproduces an examination question; every item in this book\u2019s exercise ladder is our own, styled at the level named. L1 (recall) asks you to STATE a move and read a witness: name the midpoint-of-hypotenuse theorem, or say what the three registers of power of a point are — the answers are the stations\u2019 rules of craft. L2 (direct) runs one move once on given numbers: a tangent length from OP = 25 and r = 7 (answer 24), or a bisector split of BC = 10 in ratio 8 : 12 (answers 4 and 6). L3 (one-move) problems hide the move in a costume: a trapezium midline (6+14)/2 = 10, an equilateral height 5√3 = 8.6602540, or the perpendiculars inside an isosceles trapezium (projections 4, height 3). L4 (two-move) problems chain two stations: the altitude machine plus a power check, or Ceva\u2019s 1·1·1 = 1 with the bisector telescope, or a secant-tangent pair where the power is computed on one line and spent on another. L5 (competitive) problems run the full census: Ptolemy pricing a diagonal, Menelaus with a signed ratio and one point on an extension, the doubling identity applied to an unseen witness. L6 (olympiad-flavour) problems ask for the construction AND the computation: prove AC² = AB² + AB·BC by the doubling construction and then solve for the side, or run Ptolemy on a cyclic quadrilateral whose cyclicity itself had to be bought with power of a point. The ladder is cumulative — an L5 solver is running L2 moves without noticing, which is the whole point of practising the craft at the bottom.',
    },

    /* -------------------------------------------------------------- */
    /* 12. the exam shape of this lesson                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape of this lesson' },
    {
      kind: 'para',
      text: 'Examinations do not ask for the craft by name; they ask costumed questions, and every costume here is one of the eight moves in disguise. The first costume is the hidden-move length: a tangent whose right angle must be drawn before Pythagoras can fire (12 on the 5-12-13, 24 on the 7-24-25). The second is the product question: two secants, or a secant and a tangent, or two chords, with one length unknown — compute the power first (36 → 6; 48 = 6·8 = 4·12; 100 → 10). The third is the ratio split: a bisector planting 4-and-6 on a base of 10, or a midline averaging bases into 10. The fourth is the diagonal price: a cyclic quadrilateral whose sides are known and whose diagonals are wanted — Ptolemy, at its friendliest on the rectangle (100 = 10·10). The fifth is the identity question: prove or use AC² = AB² + AB·BC, always with ∠B = 2∠C hiding in the angle list. The sixth is the machine question: drop the altitude and read the three readings (25/13, 144/13, 60/13). The two Illustrations below work the two most instructive costumes at full length — the tangent-and-chord synthesis and the doubling identity — and both are ours, exam-style and honestly labelled.',
    },
    {
      kind: 'example',
      title: 'Illustration 9 — the tangent synthesis (exam-style, ours)',
      steps: [
        'Set-up: a circle with centre O and radius 5; an external point P with OP = 13; the two tangents PT and PT′ touch at T and T′; the chord of contact TT′ meets OP at F. Find PT, then OF, then the chord TT′.',
        'Move one — the radius to the tangent point: the right angle at T gives PT² = OP² − r² = 169 − 25 = 144, so PT = PT′ = 12 (the two tangents from one point are equal, Lesson 7.3).',
        'Move two — the similar halves: in the right triangle OPT, the altitude-style relations price the foot F: OF = OT²/OP = 25/13 = 1.9230769, and TF = OT·PT/OP = 60/13 = 4.6153846. The foot splits OP into 25/13 and 13 − 25/13 = 144/13 = 11.0769231 — the Station 6 fractions at their second job.',
        'Move three — power of F: F lies inside the circle on the diameter through OP, and the chord TT′ passes through it, so the intersecting-chords register gives TF·FT′ = FO·FP = (25/13)·(144/13) = 3600/169. Hence FT′ = 3600/169 ÷ (60/13) = 60/13 — as symmetry demanded — and the chord of contact runs TT′ = 120/13 = 9.2307692.',
        'The census check: TF² = (60/13)² = 3600/169 equals FO·FP exactly, and the altitude machine of Station 6 and the chord machine of Station 3 agree on the same point F — two stations, one figure, no disagreement.',
        'Answer: PT = 12, OF = 25/13 = 1.9230769, TT′ = 120/13 = 9.2307692 — three moves, chained.',
      ],
      answer: 'PT = PT′ = 12; OF = 25/13 = 1.9230769 (with FP = 144/13 = 11.0769231); TT′ = 120/13 = 9.2307692.',
    },
    {
      kind: 'example',
      title: 'Illustration 10 — the doubling identity at work (exam-style, ours)',
      steps: [
        'Set-up: triangle ABC with AB = 3, BC = 6, and ∠B = 2∠C. Prove that AC² = AB² + AB·BC, then find AC.',
        'The construction: bisect ∠B with BD meeting AC at D, and mark ∠ABD = ∠DBC = ∠C — the doubling move.',
        'The isosceles half: triangle DBC has ∠DBC = ∠DCB, so DB = DC (Lesson 3.3).',
        'The similar pair: triangle ABD carries the angle set {∠A, ∠C, ∠B} — the same set as triangle ACB — so triangle ABD ~ triangle ACB (AA, Lesson 4.3), giving AB² = AC·AD and AB·BC = AC·BD.',
        'The assembly: AC = AD + DC = AD + DB; multiplying by AC and substituting the two readings gives AC² = AB² + AB·BC = 3² + 3·6 = 9 + 18 = 27.',
        'The census finish: AC = √27 = 3√3 = 5.1961524 — and the sides 3, 3√3, 6 are the 1 : √3 : 2 census, so the triangle is the half-equilateral in different clothes: ∠C = 30°, ∠B = 60°, ∠A = 90°, and the given doubling 60 = 2·30 holds as it must.',
        'Answer: AC² = 27, so AC = 3√3 = 5.1961524.',
      ],
      answer: 'AC² = AB² + AB·BC = 9 + 18 = 27, so AC = 3√3 = 5.1961524 (the 1 : √3 : 2 census: ∠C = 30°, ∠B = 60°, ∠A = 90°).',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The six costumes, with the pinned numbers',
      text: '(1) The hidden-move length: OP = 13 with r = 5 → PT = 12; the twin OP = 25 with r = 7 → PT = 24; distractors subtract instead of squaring (13 − 5 = 8 is the trap). (2) The product question: outside, 4·9 = 36 → tangent 6; inside, 6·8 = 48 = 4·12; tangent-squared, 5·20 = 100 → tangent 10. (3) The ratio split: AB = 8, AC = 12 on BC = 10 → BD = 4, DC = 6; the trapezium midline (6+14)/2 = 10; the isosceles-trapezium perpendiculars: projections 4, height 3. (4) The diagonal price: 6·6 + 8·8 = 100 = 10·10 on the rectangle; the square 5√2 = 7.0710678, and side 7 gives 7√2 = 9.8994949. (5) The identity question: ∠B = 2∠C → AC² = AB² + AB·BC, witnessed at 75 = 25 + 50 on BC = 10 with AB = 5 and AC = 5√3 = 8.6602540. (6) The machine question: the 5-12-13 readings p = 25/13 = 1.9230769, q = 144/13 = 11.0769231, h = 60/13 = 4.6153846, with h² = pq = 3600/169. The recurring traps: trusting a drawn right angle that was never given; assigning the long segment to the short leg (the SHORT leg owns the SHORT segment); quoting Menelaus as an unsigned product without checking which point lies on an extension; and using Ptolemy on a quadrilateral whose cyclicity was never certified. Before trusting any keystroke, run one witness: √(13² − 5²) must return 12.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [3, 1, 0, 2, 4] — PINNED, exact 31024)                */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'What, precisely, IS an auxiliary line in competition geometry?',
          options: [
            'a line the problem statement hands you — a given median or side, which you may extend but never move',
            'any dashed line you draw while thinking, with no mathematical status until the examiner accepts it',
            'a second copy of one of the figure\u2019s sides, reflected through the nearest vertex to create symmetry',
            'a line, point or circle that YOU add — never mentioned in the statement — chosen so the enlarged figure contains the missing similar triangle or the missing cyclic quadrilateral',
            'the line the examiner intended you to find, printed faintly in the mark scheme for the careful reader',
          ],
          answer: 3,
          explain: 'The definition has two clauses, both load-bearing. LEGAL: the object is constructible from the givens (the compass discipline of Lesson 8.1) — so it is mathematics, not imagination. PURPOSEFUL: it must create exactly the relationship the goal is missing — the missing similar triangle or the missing cyclic quadrilateral, the two machines that convert angle equalities into length statements. Option (a) confuses the GIVEN with the ADDED: givens arrive in the statement; the auxiliary is yours. Option (b) describes decoration — a dashed line that creates nothing has no status at all, which is why the craft question is always “what does it create?”. Option (c) names one particular construction that is usually illegal (reflecting through a vertex is not a licensed operation unless the reflection is itself constructible) and rarely purposeful. Option (d) is folklore: mark schemes print methods, not hints, and the craft is a discipline, not telepathy. The three-question drill of the opening — read the goal, inventory what you control, choose the auxiliary that creates the missing piece — is Evan Chen\u2019s advice vocabulary, and it is the answer operationalised.',
        },
        {
          q: 'A right triangle has legs 3 and 4. Let M be the midpoint of the hypotenuse. What are the distances MA, MB and MC?',
          options: [
            'MA = 2, MB = MC = 2.25 — the midpoint sits closer to the right-angle vertex',
            'MA = MB = MC = 2.5 — M is the circumcentre, and the circumradius is half the hypotenuse',
            'MA = 2.5 but MB = MC = 3 — only the two acute vertices lie on a circle about M',
            'MA = MB = MC = 5 — half of ten, which is what the hypotenuse of the 3-4-5 doubles to',
            'MA = MB = MC = 6 — the diameter of the circumscribed circle',
          ],
          answer: 1,
          explain: 'Run the move: reflect the right-angle vertex A through M to A′; the quadrilateral ABA′C has diagonals bisecting each other at M, so it is a parallelogram, and its right angle at A upgrades it to a rectangle. Rectangle diagonals are equal and bisect each other, so MA = MA′ = MB = MC = BC/2 = 5/2 = 2.5 — all three equal, option (b). The Apollonius median form agrees: ½√(2·3² + 2·4² − 5²) = ½√25 = 2.5000000. Option (a) invents a bias toward the right angle that the rectangle proof forbids — the whole point of the move is that all three distances are EQUAL. Option (c) agrees for the wrong triangle and then breaks the equality: once M is the circumcentre, all three vertices sit on the circle of radius 2.5, with no exceptions for the right-angle vertex. Option (d) quotes 5 — but 5 is the answer for the 6-8-10 twin (hypotenuse 10, half of it 5), not for the 3-4-5 whose hypotenuse is 5; doubling confusion is exactly the trap. Option (e) quotes the diameter: the hypotenuse 5 IS the diameter of the circumcircle, so the radius is 2.5, and the distance from the centre is the radius, never the diameter.',
        },
        {
          q: 'From a point P outside a circle, a secant meets the circle at A (near) with PA = 4 and B (far) with PB = 9. How long is the tangent from P to the circle?',
          options: [
            '6 — the tangent-squared register: PT² = PA·PB = 4·9 = 36, so PT = 6',
            '6.5 — the average of the two secant readings, since the tangent balances them',
            '13 — the tangent equals the whole secant, PT = PA + PB',
            '36 — the power of P, read directly as the tangent\u2019s length',
            '√5 — the square root of the difference PB − PA',
          ],
          answer: 0,
          explain: 'Compute the point\u2019s power first: PA·PB = 4·9 = 36. Every line through P reproduces this number, and the tangent is the limiting line, so PT² = 36 and PT = 6 — option (a). The engine\u2019s siblings run the same way: inside, 6·8 = 48 = 4·12; tangent-squared, 5·20 = 100 → tangent 10. Option (b) takes an average, but the theorem multiplies — there is no balancing of the two readings, and 6.5 is not the power of anything here. Option (c) adds: 13 is the far distance plus the near distance on a DIFFERENT line (it is also OP in the 5-12-13 tangent witness, which is where the number likes to hide). Option (d) forgets the square: 36 is PT SQUARED, a squared length — reading it as a length is a units error the examiner prices. Option (e) subtracts: the difference of the two secant readings has no theorem behind it; the instrument is the product of the two segments from P, in every register.',
        },
        {
          q: 'Triangle ABC has ∠B = 2∠C, and the problem asks you to prove AC² = AB² + AB·BC. Which auxiliary move proves it?',
          options: [
            'drop the altitude from A to BC — the three similar right triangles deliver the identity',
            'draw the radius to the tangent point at B — the right angle prices all three sides',
            'bisect ∠B, meeting AC at D — the isosceles half DB = DC and the similar pair ABD ~ ACB assemble the identity',
            'draw the circumcircle of ABC and run Ptolemy on the quadrilateral it creates',
            'join the midpoints of AB and BC — the midline halves the doubled angle',
          ],
          answer: 2,
          explain: 'The doubling construction: bisect ∠B with BD meeting AC at D, so ∠ABD = ∠DBC = ∠C. Then triangle DBC is isosceles (∠DBC = ∠DCB), giving DB = DC; and triangle ABD carries the angle set {∠A, ∠C, ∠B} — the same set as triangle ACB — so the two are similar by AA, giving AB² = AC·AD and AB·BC = AC·BD. Assembling AC = AD + DC = AD + DB and multiplying by AC yields AC² = AB² + AB·BC — option (c), witnessed at ∠C = 30°, ∠B = 60°, ∠A = 90°, BC = 10: AB = 5, AC = 5√3 = 8.6602540, both sides reading 75 = 25 + 50. Option (a) is the 5-12-13 machine, which needs a RIGHT angle at A — not given here — and prices hypotenuse segments, not this identity. Option (b) needs a circle and a tangent; the statement mentions neither. Option (d) fails on a count: Ptolemy prices cyclic quadrilaterals, and a triangle offers three points — the natural fourth point is exactly the D the bisector creates, so the bisector remains the move even for a circle-flavoured finish. Option (e) confuses sides with angles: the midline halves SEGMENTS, never angles.',
        },
        {
          q: 'A 6-by-8 rectangle is inscribed in its circumcircle. What does Ptolemy\u2019s theorem AC·BD = AB·CD + BC·DA give on this witness?',
          options: [
            '100 = 36 + 64 with the diagonal product misread as 14·14 = 196 — the semiperimeter squared',
            '48 = 6·8 = 8·6 — the two products of adjacent sides, swapped to look like opposites',
            'nothing — a rectangle has no circumcircle, so the theorem never applies',
            '13 = 5 + 8 — the diagonal 13 priced as the sum of a side and the shorter side',
            '6·6 + 8·8 = 100 = 10·10 — the diagonal product equals the side-square sum, so each diagonal is 10',
          ],
          answer: 4,
          explain: 'First certify the cyclicity: every rectangle is cyclic, because opposite angles are 90° + 90° = 180°, the cyclic test of Lesson 7.4 — so option (c) is exactly backwards. Now Ptolemy pairs OPPOSITE sides: AC·BD = AB·CD + BC·DA = 6·6 + 8·8 = 36 + 64 = 100. The rectangle\u2019s diagonals are equal, so AC·BD = AC² = 100 = 10·10, giving AC = BD = 10 — option (e), the 6-8-10 triple arriving by way of the circle (and the circumradius is 5, half the diagonal — Station 1 shaking hands with Station 7). Option (a) multiplies the semiperimeter by itself: 14 is half the perimeter, not a diagonal, and the diagonal product was already computed as 100. Option (b) pairs ADJACENT sides — Ptolemy\u2019s right-hand side is a sum of products of opposite sides, and 6·8 + 8·6 = 96 is close enough to 100 to catch the careless. Option (d) adds instead of multiplying and quotes 13, the hypotenuse of the 5-12-13 — a triple from a different station entirely.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Move, Machine, Witness',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the hypotenuse-midpoint move in your own words. Then apply it: a right triangle has legs 6 and 8. Where is the circumcentre, and how far is it from each vertex?',
            solution: [
              'Recall the move: in a right triangle, the midpoint of the hypotenuse is equidistant from all three vertices — it is the circumcentre (Station 1).',
              'Now, the witness: legs 6 and 8 give hypotenuse √(36 + 64) = 10 by Pythagoras (Lesson 4.4).',
              'So, the circumcentre is the midpoint of the hypotenuse.',
              'Hence every vertex sits 10/2 = 5 from it — the circumradius is half the hypotenuse.',
              '∴ the circumcentre is the midpoint of the hypotenuse, 5 from each vertex.',
            ],
            answer: 'circumcentre = midpoint of the hypotenuse; circumradius = 10/2 = 5 (the 6-8-10 twin).',
          },
          {
            q: 'Name the three registers of power of a point (Station 3). Then apply the tangent-squared register: from an external point P, a secant is cut into an external part of 5 and a whole of 20. How long is the tangent from P?',
            solution: [
              'Recall the registers: external — external part × whole secant; internal — part × part along each chord; tangent-squared — PT² = PA·PB (Lesson 7.5).',
              'Now, apply the tangent register: PT² = 5·20 = 100.',
              'So, PT = 10.',
              'Check the reading: the tangent is the limiting secant, so the same product prices it — no second line needed.',
              '∴ PT = 10.',
            ],
            answer: 'PT² = 5·20 = 100, so PT = 10.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'A circle has radius 7, and an external point P sits at OP = 25. Find the length of each tangent from P, and name the Pythagorean triple the move runs.',
            solution: [
              'Take the move: draw the radius OT to the tangent point T — the right angle is at T (Lesson 7.3).',
              'Now, Pythagoras in triangle OPT: PT² = OP² − r² = 25² − 7² = 625 − 49 = 576.',
              'So, PT = 24.',
              'Hence the triple is 7-24-25, with the right angle parked at the tangent point.',
              '∴ each tangent from P runs 24 — the two tangents from one point are equal.',
            ],
            answer: 'PT = 24 — the 7-24-25 triple (625 − 49 = 576).',
          },
          {
            q: 'In triangle ABC, AB = 8, AC = 12 and BC = 10. The bisector of ∠A meets BC at D. Find BD and DC, and check the split.',
            solution: [
              'Take the theorem: the bisector plants BD/DC = AB/AC on the far side (Lesson 3.6).',
              'Now, substitute: BD/DC = 8/12 = 2/3.',
              'Split BC = 10 in the ratio 2 : 3 — the parts are 4 and 6.',
              'So, BD = 4 and DC = 6.',
              'Check: 4 + 6 = 10, and 4 : 6 = 2 : 3 as required.',
              '∴ BD = 4, DC = 6.',
            ],
            answer: 'BD = 4, DC = 6 (the ratio 8 : 12 = 2 : 3 planted on BC = 10).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A trapezium has parallel sides 6 and 14. Join the midpoints of the legs and find the midline; then explain, with the parallel through a vertex, why the midline is the arithmetic mean of the bases.',
            solution: [
              'Take the move: join the midpoints of the legs — the midline, parallel to both bases (Lesson 6.2).',
              'Now, the machine: midline = (a + b)/2.',
              'So, midline = (6 + 14)/2 = 20/2 = 10.',
              'Now, why the mean: draw through one endpoint of the shorter base the parallel to the opposite leg — the trapezium splits into a parallelogram standing on base 6 and a triangle standing on base 14 − 6 = 8.',
              'So, the midline crosses that triangle at half its height, where similar triangles (AA, Lesson 4.3) put it halfway between the bases — at the average, 10.',
              '∴ midline = (6+14)/2 = 10, and the parallel through a vertex is the reason it averages.',
            ],
            answer: 'midline = (6+14)/2 = 10; the parallel through a vertex splits the trapezium into a parallelogram and a triangle, and the midline sits at the half-height average.',
          },
          {
            q: 'An equilateral triangle has side 10. Drop the altitude and find its length; then state the side ratio of the half-equilateral triangle the drop creates.',
            solution: [
              'Take the move: drop the altitude — in an equilateral it is also the median and the angle bisector (Lesson 8.2).',
              'Now, half the base is 5, so the right triangle gives h² = 10² − 5² = 100 − 25 = 75.',
              'So, h = √75 = 5√3 = 8.6602540.',
              'Hence the half-equilateral runs 5 : 5√3 : 10 — that is, 1 : √3 : 2.',
              '∴ the height is 5√3 = 8.6602540, and the half-triangle carries the 1 : √3 : 2 census.',
            ],
            answer: 'h = 5√3 = 8.6602540; the half-equilateral is 1 : √3 : 2 (5, 5√3, 10).',
          },
          {
            q: 'An isosceles trapezium has bases 14 and 6 and legs 5. Drop the perpendiculars from the endpoints of the shorter base to the longer one, and find the two projections and the height.',
            solution: [
              'Take the move: drop the two perpendiculars from the shorter base, meeting the longer base at F and G.',
              'Now, symmetry: the isosceles trapezium leaves equal projections, each (14 − 6)/2 = 4.',
              'So, each leg is the hypotenuse of a right triangle with horizontal side 4: h² = 5² − 4² = 25 − 16 = 9.',
              'Hence h = 3 — the 3-4-5 triple living inside the trapezium.',
              'Check: the middle strip is a 6-by-3 rectangle flanked by the two shaded 3-4-5 triangles.',
              '∴ projections 4 and 4, height 3.',
            ],
            answer: 'each projection is (14 − 6)/2 = 4; the height is √(25 − 16) = 3 (the 3-4-5 inside the trapezium).',
            figures: [
              {
                caption: 'Solved on the figure: the isosceles trapezium at 30 px per unit with the two perpendiculars dropped from the shorter base — projections 4 and 4 (amber), the middle 6 matching the top base, legs 5 as hypotenuses, and the height h = 3 from √(5² − 4²) = √9, with the two 3-4-5 triangles shaded.',
                svg: geo121S2(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'The 5-12-13 right triangle: drop the altitude from the right angle to the hypotenuse, compute both segments of the hypotenuse and the height, and verify h² = the product of the segments.',
            solution: [
              'Take the move: drop the altitude AH from the right angle to the hypotenuse BC — three similar right triangles appear (Station 6).',
              'Now, the segments: p = AB²/BC = 25/13 = 1.9230769 and q = AC²/BC = 144/13 = 11.0769231.',
              'Check the tiling: 25/13 + 144/13 = 169/13 = 13 exactly.',
              'Now, the height: h = AB·AC/BC = 60/13 = 4.6153846.',
              'Hence the verification: h² = (60/13)² = 3600/169, and p·q = (25/13)·(144/13) = 3600/169 — equal.',
              '∴ p = 25/13 = 1.9230769, q = 144/13 = 11.0769231, h = 60/13 = 4.6153846, and h² = pq.',
            ],
            answer: 'segments 25/13 = 1.9230769 and 144/13 = 11.0769231 (sum 13); height 60/13 = 4.6153846; h² = pq = 3600/169.',
          },
          {
            q: 'Run Ceva\u2019s test (Lesson 3.5) on the three medians of a triangle, then on the three internal bisectors, and name the two concurrence points it certifies.',
            solution: [
              'Take the medians: each splits its side in the ratio 1 : 1.',
              'Now, Ceva: (BA′/A′C)·(CB′/B′A)·(AC′/C′B) = 1·1·1 = 1.',
              'So, the medians concur — at the centroid G, which rides each median in the ratio AG : GA′ = 2 : 1.',
              'Now, the bisectors: the bisector from A plants AB : AC on BC, from B plants BC : BA on CA, from C plants CA : CB on AB.',
              'So, the three ratios telescope: (AB/BC)·(CA/AB)·(BC/CA) = 1 — Ceva passes again.',
              'Hence the bisectors concur too — at the incentre.',
              '∴ medians: 1·1·1 = 1 → the centroid; bisectors: telescoping product 1 → the incentre.',
            ],
            answer: 'medians pass Ceva at 1·1·1 = 1 → the centroid (AG : GA′ = 2 : 1); bisectors telescope to 1 → the incentre.',
            figures: [
              {
                caption: 'Solved on the figure: the triangle with its three medians to A′, B′, C′ — green ticks marking each 1 : 1 split — concurring at the centroid G with AG : GA′ = 2 : 1, and the Ceva product 1·1·1 = 1 with the bisector telescope recorded beside it.',
                svg: geo121S1(),
              },
            ],
          },
          {
            q: 'From an external point P, the tangent to a circle has length 6. A secant from P meets the circle at A then B with PA = 4, and a second secant meets it at C then D with PC = 3. Find PB and PD, and state the one number that prices all three lines.',
            solution: [
              'Take the power: PT² = PA·PB, so 36 = 4·PB.',
              'So, PB = 9 — the whole first secant.',
              'Now, the second secant carries the same number: PC·PD = 36.',
              'So, 3·PD = 36, giving PD = 12.',
              'Hence the one number is 36 = 4·9 = 3·12 = 6² — the power of P, the same in every register (Equation 12.2).',
              '∴ PB = 9, PD = 12, and the power of P is 36.',
            ],
            answer: 'PB = 9 and PD = 12; the power of P is 36 (4·9 = 3·12 = 6²).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'In triangle ABC, ∠C = 30°, ∠B = 60° and BC = 10. Find AB and AC, then verify the doubling identity AC² = AB² + AB·BC on this witness.',
            solution: [
              'Take the census: ∠A = 180° − 30° − 60° = 90°, so BC is the hypotenuse.',
              'Now, the 30-60-90 is the half-equilateral: the side opposite 30° is half the hypotenuse, so AB = 10/2 = 5.',
              'So, AC = 5√3 = 8.6602540 by the 1 : √3 : 2 census.',
              'Now, verify: AC² = 75, and AB² + AB·BC = 25 + 50 = 75 — equal.',
              'Hence the doubling identity holds, as it must: ∠B = 60° = 2·30° = 2∠C (Equation 12.4).',
              '∴ AB = 5, AC = 5√3 = 8.6602540, and AC² = 75 = 25 + 50.',
            ],
            answer: 'AB = 5, AC = 5√3 = 8.6602540; AC² = 75 = AB² + AB·BC = 25 + 50.',
          },
          {
            q: 'A rectangle with sides 6 and 8 is inscribed in its circumcircle. Use Ptolemy to find the diagonal; then run the same theorem on a square of side 5 and on a square of side 7.',
            solution: [
              'Take the cyclic fact: every rectangle is cyclic — opposite angles 90° + 90° = 180° (Lesson 7.4).',
              'Now, Ptolemy: AC·BD = AB·CD + BC·DA = 6·6 + 8·8 = 36 + 64 = 100.',
              'So, with AC = BD (rectangle diagonals), AC² = 100 = 10·10, giving AC = 10.',
              'Now, the square of side 5: d² = 5·5 + 5·5 = 50, so d = √50 = 5√2 = 7.0710678.',
              'And the square of side 7 scales the census: d = 7√2 = 9.8994949.',
              '∴ rectangle diagonal 10 (Ptolemy: 100 = 10·10); squares at 5√2 = 7.0710678 and 7√2 = 9.8994949.',
            ],
            answer: 'rectangle: 6·6 + 8·8 = 100 = 10·10 → diagonal 10; square 5 → 5√2 = 7.0710678; square 7 → 7√2 = 9.8994949.',
          },
          {
            q: 'In triangle ABC, the point X on BC splits BX : XC = 2 : 3, and the point Y on CA splits CY : YA = 3 : 4. The line XY meets the line AB, extended beyond B, at Z. Use Menelaus to find AZ : ZB, and verify the product.',
            solution: [
              'Take Menelaus (Lesson 3.5): collinear X on BC, Y on CA, Z on the line AB force (BX/XC)·(CY/YA)·(AZ/ZB) = 1 in absolute values.',
              'Now, substitute the givens: (2/3)·(3/4) = 6/12 = 1/2.',
              'So, AZ/ZB must be the reciprocal, 2.',
              'Hence AZ : ZB = 2 : 1, with Z on the extension beyond B — exactly one of the three points outside its segment, which is what the signed form demands: the signed product is −1.',
              'Check the product: (2/3)·(3/4)·2 = 1.',
              '∴ AZ : ZB = 2 : 1 with Z beyond B; the witness product is (2/3)·(3/4)·2 = 1.',
            ],
            answer: 'AZ : ZB = 2 : 1, with Z beyond B on the extension; Menelaus product (2/3)·(3/4)·2 = 1 (signed product −1).',
            figures: [
              {
                caption: 'Solved on the figure: the triangle with the Menelaus line through X (BX : XC = 2 : 3), Y (CY : YA = 3 : 4) and Z beyond B (AZ : ZB = 2 : 1) — the dashed extension carries Z, and the product (2/3)·(3/4)·2 = 1 is recorded beneath with the sign note.',
                svg: geo121S3(),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'In triangle ABC, AB = 3, BC = 5 and ∠B = 2∠C. Prove that AC² = AB² + AB·BC by the doubling construction, then find AC as an exact value and as a decimal.',
            solution: [
              'Take the construction: bisect ∠B with BD meeting AC at D, so ∠ABD = ∠DBC = ∠C.',
              'Now, the isosceles half: triangle DBC has ∠DBC = ∠DCB, so DB = DC (Lesson 3.3).',
              'Now, the similar pair: triangle ABD carries the angle set {∠A, ∠C, ∠B} — the same set as triangle ACB — so the two are similar by AA (Lesson 4.3).',
              'So, the ratios: AB/AC = AD/AB gives AB² = AC·AD, and AB/AC = BD/CB gives AB·BC = AC·BD.',
              'Now, assemble: AC = AD + DC = AD + DB; multiplying by AC gives AC² = AC·AD + AC·DB = AB² + AB·BC.',
              'Hence on the witness: AC² = 3² + 3·5 = 9 + 15 = 24, so AC = √24 = 2√6 = 4.8989795.',
              '∴ AC² = 24 and AC = 2√6 = 4.8989795.',
            ],
            answer: 'AC² = AB² + AB·BC = 9 + 15 = 24, so AC = 2√6 = 4.8989795.',
          },
          {
            q: 'Chords AB and CD of a circle meet at right angles at the interior point X, with AX = 4, XB = 12, CX = 6 and XD = 8. Show that the four endpoints are concyclic, then use Ptolemy on the cyclic quadrilateral they form to verify that the side products sum to 224.',
            solution: [
              'Take the power: AX·XB = 4·12 = 48 and CX·XD = 6·8 = 48 — the same number, so A, B, C, D are concyclic by the converse of the intersecting-chords theorem (Lesson 7.5).',
              'Now, the right angle at X prices the four sides: AC = √(4² + 6²) = √52, CB = √(12² + 6²) = √180, BD = √(12² + 8²) = √208, DA = √(4² + 8²) = √80.',
              'Now, Ptolemy on the cyclic quadrilateral ACBD (its circle order): AC·BD + CB·DA = AB·CD.',
              'So, compute the products: √52·√208 = √10816 = 104, and √180·√80 = √14400 = 120.',
              'Hence the left side is 104 + 120 = 224, and the right side is AB·CD = 16·14 = 224 — the books close exactly.',
              '∴ concyclic since 4·12 = 6·8 = 48; Ptolemy: 104 + 120 = 224 = 16·14.',
            ],
            answer: 'concyclic (4·12 = 6·8 = 48); Ptolemy: √52·√208 + √180·√80 = 104 + 120 = 224 = 16·14 = AB·CD.',
            figures: [
              {
                caption: 'Solved on the figure: the two perpendicular chords at 22 px per unit — AX = 4, XB = 12 horizontal, CX = 6, XD = 8 vertical, right angle at X — with the computed centre O, the four sides √52, √180, √208, √80, and the two verdicts beneath: 4·12 = 48 = 6·8, then Ptolemy\u2019s 104 + 120 = 224 = 16·14.',
                svg: geo121S4(),
              },
            ],
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The power-of-a-point pair',
      latex: 'PA \\cdot PB = PC \\cdot PD = PT^{2}',
      note: 'one number per point, three registers (Lesson 7.5): two secants from an external point, two chords through an interior point, and the tangent-squared limit. Witnesses: external 4·9 = 36 → tangent 6; internal 6·8 = 48 = 4·12 (one chord a diameter with r = 8, OP = 4); tangent-squared 5·20 = 100 → tangent 10. Compute the power from the fully known line, spend it on the goal\u2019s line.',
    },
    {
      kind: 'formula',
      name: 'The Apollonius median form',
      latex: 'm = \\tfrac{1}{2}\\sqrt{2a^{2} + 2b^{2} - c^{2}}',
      note: 'the median from the vertex where sides a and b meet to the opposite side c (Lesson 3.6). On the right 3-4-5 the median from the right angle — which is the circumradius, since its foot is the hypotenuse\u2019s midpoint — prices at ½√(18 + 32 − 25) = ½√25 = 2.5000000; on the 6-8-10 at ½√(72 + 128 − 100) = 5. Two instruments, rectangle and formula, one number.',
    },
    {
      kind: 'formula',
      name: 'Ptolemy\u2019s theorem',
      latex: 'AC \\cdot BD = AB \\cdot CD + BC \\cdot DA',
      note: 'in a cyclic quadrilateral, the product of the diagonals equals the sum of the products of opposite sides (Lesson 7.6). Witness on the rectangle (always cyclic: 90° + 90° = 180°): 6·6 + 8·8 = 100 = 10·10, so each diagonal is 10 with circumradius 5. On the square of side 5: d² = 5·5 + 5·5 = 50 → d = 5√2 = 7.0710678 (and side 7 prices at 7√2 = 9.8994949). Cyclicity must be earned before the theorem is spent.',
    },
    {
      kind: 'formula',
      name: 'The doubling identity (∠B = 2∠C)',
      latex: 'AC^{2} = AB^{2} + AB \\cdot BC \\quad (\\angle B = 2\\,\\angle C)',
      note: 'the side opposite the doubled angle, squared, equals the square of the adjacent side plus their product with the third side — proved by bisecting ∠B: the isosceles half DB = DC and the similar pair ABD ~ ACB assemble it. Witness: ∠C = 30°, ∠B = 60°, ∠A = 90°, BC = 10 → AB = 5, AC = 5√3 = 8.6602540, both sides reading 75 = 25 + 50. Applications: AB = 3, BC = 6 → AC = 3√3 = 5.1961524; AB = 3, BC = 5 → AC = 2√6 = 4.8989795.',
    },
    {
      kind: 'formula',
      name: 'The altitude machine',
      latex: 'p = \\tfrac{AB^{2}}{BC}, \\quad q = \\tfrac{AC^{2}}{BC}, \\quad h = \\tfrac{AB \\cdot AC}{BC}, \\quad h^{2} = pq',
      note: 'the altitude dropped from the right angle creates three similar right triangles and four readings (Lesson 4.4). On the 5-12-13: p = 25/13 = 1.9230769, q = 144/13 = 11.0769231 (sum exactly 13), h = 60/13 = 4.6153846, h² = (25/13)(144/13) = 3600/169. The SHORT leg owns the SHORT segment — the correspondence slogan.',
    },
    {
      kind: 'formula',
      name: 'The angle-bisector theorem',
      latex: '\\tfrac{BD}{DC} = \\tfrac{AB}{AC}',
      note: 'the bisector from A plants the ratio of the flanking sides on the far side (Lesson 3.6). Witness: AB = 8, AC = 12, BC = 10 → BD = 4, DC = 6 (ratio 2 : 3, check 4 + 6 = 10). Run at all three vertices, the planted ratios telescope to 1 — Ceva\u2019s bisector case (Lesson 3.5), certifying the incentre; the medians pass the same test at 1·1·1 = 1 for the centroid.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'auxiliary line', def: 'A line, point or circle that the solver ADDS to the given figure — never mentioned in the problem statement — chosen so that the enlarged figure contains a relationship the original lacked: the missing similar triangle, the missing right angle, the missing cyclic quadrilateral, the missing ratio. It must be legal (constructible from the givens, Lesson 8.1) and purposeful (it creates exactly what the goal is missing). The three-question drill: read the goal, inventory what you control, choose the auxiliary that creates the missing piece — the craft vocabulary of Evan Chen\u2019s olympiad advice, operationalised.' },
        { term: 'the diagram census', def: 'The disciplined reading of a competition figure, converting the drawing into an inventory of licences: mark equal angles as soon as they are proved, tick equal sides, dash the circumcircle through three interesting points and test the fourth for cyclicity, draw the radius nobody drew, ask which triangle is the midpoint of whose hypotenuse, and price every circle-point pair by its power. Annotate first, solve second — every mark is a theorem announced before it is used.' },
        { term: 'rule of craft', def: 'Each station\u2019s move stated as a trigger-plus-action sentence: WHEN a configuration tell appears (a tangent is mentioned; a right triangle meets a midpoint; an angle is double another), THEN make the corresponding construction (draw the radius to the tangent point; join the hypotenuse\u2019s midpoint to all vertices; bisect the doubled angle). The rules are proved from the book\u2019s own chapters, so the craft is a discipline of deployed theorems, not a bag of tricks.' },
        { term: 'power of a point (the three registers)', def: 'The single number that prices every line through a point and a circle: from an external point, the product of the external part and the whole secant — or the square of the tangent; from an interior point, the product of the two parts of each chord (Lesson 7.5). Engine witnesses: 4·9 = 36 → tangent 6; 6·8 = 48 = 4·12; 5·20 = 100 → tangent 10. The discipline: compute the power from the known line first, then spend it on the goal\u2019s line.' },
        { term: 'similar triangles by construction', def: 'Similar triangle pairs that did not exist in the given figure and exist the moment an auxiliary is drawn: the tangent that mints triangle PAT ~ triangle PTB (the power proof), the bisector of a doubled angle that mints triangle ABD ~ triangle ACB (the doubling identity), the parallel through a vertex that mints a pair sharing the copied angles, the dropped altitude that mints the three-triangle pile of the altitude machine. Similarity is the only machine that converts angle equality into length ratios — so the auxiliary that creates it is the craft\u2019s commonest move.' },
        { term: 'the circumcircle move', def: 'Drawing the circle through three of a figure\u2019s points — always legal (Lesson 8.4) — and testing the fourth by the cyclic criterion (opposite angles summing to 180°, Lesson 7.4). A certified cyclic quadrilateral pays immediately: equal angles on equal chords (Lesson 7.2) and Ptolemy\u2019s diagonal pricing AC·BD = AB·CD + BC·DA (Lesson 7.6). Its friendliest witnesses: the 6-by-8 rectangle at 6·6 + 8·8 = 100 = 10·10, and the square of side 5 at 5√2 = 7.0710678.' },
        { term: 'angle chasing', def: 'The systematic conversion of angle information along a figure — using the angle sum of a triangle (Lesson 2.4), the exterior angle, isosceles base angles (Lesson 3.3), the tangent-radius perpendicular and alternate segment (Lesson 7.3), and the cyclic-quadrilateral sums (Lesson 7.4) — until the wanted angle falls out. It is the cheapest currency in the craft: every auxiliary line of this lesson pays in angles first and in lengths second.' },
        { term: 'graded problem craft', def: 'The honest mapping of the eight moves onto the difficulty ladder: L1 recalls a rule and reads a witness; L2 runs one move once on given numbers; L3 undoes a costume hiding one move; L4 chains two moves; L5 runs the full census under competitive pressure (Ptolemy pricing, signed Menelaus, the doubling identity); L6 asks for the construction AND the computation. Every exercise in this book\u2019s ladder is original — exam-style, never reproduced from a live paper.' },
        { term: 'the doubling construction', def: 'The flagship auxiliary: when ∠B = 2∠C, bisect ∠B with BD meeting AC at D. The construction manufactures an isosceles half (DB = DC, since ∠DBC = ∠DCB) and a similar pair (triangle ABD ~ triangle ACB, since the small triangle carries the big one\u2019s angle set), and the two together force the identity AC² = AB² + AB·BC. Witness: ∠C = 30°, ∠B = 60°, ∠A = 90°, BC = 10 → AB = 5, AC = 5√3 = 8.6602540, both sides reading 75 = 25 + 50.' },
        { term: 'cevian and the concurrence tests', def: 'A segment from a vertex to the opposite side\u2019s line (Lesson 3.5); medians, altitudes and bisectors are the classical families. Ceva\u2019s test: three cevians concur when the product of the three split ratios is 1 — the medians pass at 1·1·1 = 1 (the centroid, riding each median 2 : 1), the bisectors pass by telescoping (AB/BC)·(CA/AB)·(BC/CA) = 1 (the incentre). Menelaus\u2019s test: three points on the three side-LINES are collinear when the product of the directed ratios is −1 — the unsigned witness (2/3)·(3/4)·2 = 1 with one point on an extension.' },
      ],
    },
    {
      kind: 'para',
      text: 'The ladder, walked one last time. Eight moves, eight constructions, one craft: the midpoint of the hypotenuse and its Apollonius echo at 2.5 and 2.5000000; the radius to the tangent point at PT = 12 and PT = 24; the power of a point in three registers at 36, 48 and 100; the bisector planting 4 and 6 on a base of 10; the parallel through a vertex averaging bases into the midline 10 and halving sides into midlines; the altitude machine at 25/13 = 1.9230769, 144/13 = 11.0769231 and h = 60/13 = 4.6153846; the circumcircle move with Ptolemy pricing the 6-by-8 rectangle at 100 = 10·10 and the square at 5√2 = 7.0710678; and the doubling flagship AC² = AB² + AB·BC, witnessed at 75 = 25 + 50 and proved by the bisector that builds an isosceles half and a similar pair at one stroke. Around the stations, two disciplines: the diagram census, which turns a figure into an inventory of licences before a single move is made, and the graded-craft honesty, which tells you exactly which moves each rung of the ladder will ask for. What the lesson buys is not a new theorem — there is none here — but a new RELATION to the ones you own: the theorems of Chapters 3 to 9 are the instruments, and the auxiliary line is the hand that picks them up. 12.2 puts the whole book on one page — the theorem map of everything proved so far — and 12.3 carries the geometry to the doorstep of coordinates. The craft travels with you; the map is next.',
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

/* ================================================================== */
/* lesson 12.2 — from docs/research/geo-ch12-wip/part-geo122.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — teal family,        */
/* hue-shifted to the synthesis-and-theorem-map chapter)               */
/* ------------------------------------------------------------------ */
const c122 = {
  ink: '#134e4a', // primary text — deep teal ink
  mid: '#0f766e', // mid teal — node rings, structure, bundles
  teal: '#0891b2', // cross-chapter arrows, computed witnesses
  amber: '#b45309', // within-chapter chips, highlights, pinned values
  orange: '#c2410c', // the landmark arcs, cross-book edges
  red: '#b91c1c', // stuck points, warnings
  green: '#15803d', // verdicts, protocol stamps
  panel: '#ccfbf1', // teal tinted fill
  panel2: '#fef9c3', // amber tinted fill
  sep: '#99f6e4', // light separators, box fills
  faint: '#5eead4', // faint arcs, dashed guides
  white: '#ffffff',
  paper: '#f0fdfa',
}
const f122 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* geo122 SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const geo122Txt = (
  x: number, y: number, s: string,
  size = 13, color = c122.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${f122}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="${size >= 14 ? (size / 4).toFixed(1) : '3'}" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo122Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c122.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo122Dot = (x: number, y: number, color = c122.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo122Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '', rx = 0,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo122Circ = (cx: number, cy: number, r: number, color = c122.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo122Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill = 'none', fillOp = 0, stroke = c122.mid, sw = 2.4, dash = '',
): string =>
  `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** count chip — white fill, coloured RING, dark digits ≥ 10.5 (badge law) */
const geo122Badge = (x: number, y: number, s: string, ring: string, r = 10.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c122.white}" stroke="${ring}" stroke-width="2.2"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 3.7).toFixed(1)}" font-family="${f122}" font-size="10.5" fill="${c122.ink}" text-anchor="middle" font-weight="700" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo122Path = (d: string, color: string, w: number, dash = ''): string =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const geo122Head = (x: number, y: number, ux: number, uy: number, color: string, k = 9): string => {
  const bx = x - k * ux, by = y - k * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end */
const geo122Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c122.mid, w = 2.2, dash = '',
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return geo122Line(x1, y1, ex, ey, color, w, dash) + geo122Head(x2, y2, ux, uy, color)
}

/** svg wrapper: role="img" + <title> + <desc>, plain text only, minus = U+2212 */
const geo122Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE CHAPTER PREREQUISITE MATRIX (spec §2 — computed from the        */
/* shipped ch.1-11 exports by scripts/census_geo146.ts; binding).      */
/* Row r = the CITING chapter, column c = the CITED chapter:           */
/* M[r][c] = number of prerequisite edges from ch r lessons into       */
/* ch c lessons. Diagonal = within-chapter (self) edges.               */
/* Diagonal sum 56, off-diagonal sum 67, + 3 cross-book = 126.         */
/* ------------------------------------------------------------------ */
const G122_M: number[][] = [
  [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [4, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 10, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 4, 6, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 2, 4, 5, 0, 0, 0, 0, 0, 0],
  [0, 0, 2, 1, 3, 1, 0, 0, 0, 0, 0],
  [0, 0, 1, 4, 1, 3, 7, 0, 0, 0, 0],
  [3, 0, 3, 3, 0, 1, 3, 3, 0, 0, 0],
  [2, 0, 0, 2, 0, 2, 1, 0, 3, 0, 0],
  [0, 0, 0, 3, 0, 0, 0, 1, 4, 9, 0],
  [3, 4, 0, 0, 0, 0, 0, 0, 0, 2, 0],
]
const G122_LESSONS = [4, 4, 6, 4, 4, 3, 8, 4, 3, 5, 3]
const G122_NAMES = ['Foundations', 'Angles', 'Triangles', 'Similarity', 'Transforms', 'Polygons', 'Circles', 'Constructions', 'Areas', 'Solids', 'Postulates']

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — THE THEOREM MAP (the flagship). An 11-node         */
/* layered DAG drawn straight from the matrix: x = chapter number,     */
/* y = a damped barycenter pass over the citation network (the map     */
/* braids into two bands), node radius ∝ lesson count, arrow width     */
/* and midpoint chip = the matrix entry, within-chapter edges as       */
/* corner count-chips on the rim. The four reach-back arcs (ch8→ch1,   */
/* ch9→ch1, ch11→ch1, ch11→ch2) are routed over the top / under the    */
/* bottom so the braid stays readable. 27 bundled cross-chapter        */
/* arrows + 10 self counts + 3 cross-book edges (Figure B6) = 126.     */
/* ------------------------------------------------------------------ */
const geo122B1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const n = 11
  /* ---- code-computed layout ------------------------------------- */
  const X: number[] = [], R: number[] = []
  for (let i = 0; i < n; i++) { X.push(68 + i * 61); R.push(14 + G122_LESSONS[i] * 1.25) }
  const outd = G122_M.map((row) => row.reduce((a, b) => a + b, 0))
  const ind: number[] = Array(n).fill(0)
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) ind[j] += G122_M[i][j]
  const Y: number[] = []
  for (let i = 0; i < n; i++) Y.push(280 + (outd[i] - ind[i]) * 9)
  const linkW = (i: number, j: number): number => (i === j ? 0 : G122_M[i][j] + G122_M[j][i])
  for (let it = 0; it < 90; it++) {
    for (let i = 0; i < n; i++) {
      let sw = 0, sy = 0
      for (let j = 0; j < n; j++) { const w = linkW(i, j); if (w > 0) { sw += w; sy += w * Y[j] } }
      if (sw > 0) Y[i] = 0.4 * Y[i] + 0.6 * (sy / sw)
      Y[i] = Math.max(140, Math.min(440, Y[i]))
    }
  }
  for (let pass = 0; pass < 60; pass++) {
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if (Math.abs(X[i] - X[j]) < 80 && Math.abs(Y[i] - Y[j]) < R[i] + R[j] + 24) {
        const push = (R[i] + R[j] + 24 - Math.abs(Y[i] - Y[j])) / 2 + 1
        const dir = Y[i] <= Y[j] ? -1 : 1
        Y[i] += dir * push * 0.5; Y[j] -= dir * push * 0.5
      }
    }
    for (let i = 0; i < n; i++) Y[i] = Math.max(140, Math.min(440, Y[i]))
  }
  const upper = (i: number): boolean => Y[i] < 300
  const rim = (i: number, toward: number, back = 2): [number, number] => {
    const dx = X[toward] - X[i], dy = Y[toward] - Y[i]
    const len = Math.hypot(dx, dy)
    return [X[i] + (dx / len) * (R[i] + back), Y[i] + (dy / len) * (R[i] + back)]
  }
  const rimAt = (i: number, angDeg: number, back = 2): [number, number] => {
    const a = (angDeg * Math.PI) / 180
    return [X[i] + Math.cos(a) * (R[i] + back), Y[i] + Math.sin(a) * (R[i] + back)]
  }
  const landmark = (c: number, r: number): boolean =>
    (c === 8 && r === 9) || (c === 0 && r === 10) || (c === 1 && r === 10)
  const edgeCol = (c: number, r: number): string => (landmark(c, r) ? c122.orange : c122.teal)

  /* ---- edges: bundled cross-chapter arrows ----------------------- */
  // chips are COLLECTED during the edge passes and emitted after every path
  // is on the canvas, so each chip's haloed digit out-paints every arrow
  // (the detector's halo exemption needs the geometry to precede the text)
  const edgeChips: Array<[number, number, string, string]> = []
  // per-edge perpendicular bow overrides (rightward chords: negative = up)
  const bowOverride: Record<string, number> = { '2,7': 80, '2,5': -40, '3,6': -16, '3,8': -18, '5,8': -20 }
  const drawQuad = (c: number, r: number, bow: number): void => {
    const [sx, sy] = rim(c, r)
    const dx = X[r] - X[c], dy = Y[r] - Y[c]
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const [ex0, ey0] = rim(r, c, 11)
    const ex = ex0, ey = ey0
    const mx = (sx + ex) / 2, my = (sy + ey) / 2
    const cxp = mx - uy * bow, cyp = my + ux * bow
    const w = G122_M[r][c]
    const col = edgeCol(c, r)
    parts.push(`<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cxp.toFixed(1)} ${cyp.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(1.4 + w * 0.55).toFixed(2)}" stroke-linecap="round" opacity="0.92"/>`)
    parts.push(geo122Head(ex, ey, ux, uy, col))
    if (w >= 2) {
      const tx = 0.36 * sx + 0.48 * cxp + 0.16 * ex
      const ty = 0.36 * sy + 0.48 * cyp + 0.16 * ey
      edgeChips.push([tx, ty, '\u00d7' + w, col])
    }
  }
  // the two over-the-top reach-backs (explicit controls)
  const drawOver = (c: number, r: number, cxp: number, cyp: number, angS: number, angE: number): void => {
    const [sx, sy] = rimAt(c, angS)
    const [ex, ey] = rimAt(r, angE, 11)
    const ux = (ex - cxp) / Math.hypot(ex - cxp, ey - cyp)
    const uy = (ey - cyp) / Math.hypot(ex - cxp, ey - cyp)
    const w = G122_M[r][c]
    const col = edgeCol(c, r)
    parts.push(`<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cxp.toFixed(1)} ${cyp.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(1.4 + w * 0.55).toFixed(2)}" stroke-linecap="round" opacity="0.92"/>`)
    parts.push(geo122Head(ex, ey, ux, uy, col))
    const tx = 0.25 * sx + 0.5 * cxp + 0.25 * ex
    const ty = 0.25 * sy + 0.5 * cyp + 0.25 * ey
    edgeChips.push([tx, ty, '\u00d7' + w, col])
  }
  // the two under-the-bottom reach-backs (explicit multi-cubic paths)
  const drawUnder = (d: string, chipX: number, chipY: number, w: number, endX: number, endY: number, fromX: number, fromY: number): void => {
    const col = c122.orange
    parts.push(geo122Path(d, col, 1.4 + w * 0.55))
    const ux = (endX - fromX) / Math.hypot(endX - fromX, endY - fromY)
    const uy = (endY - fromY) / Math.hypot(endX - fromX, endY - fromY)
    parts.push(geo122Head(endX, endY, ux, uy, col))
    edgeChips.push([chipX, chipY, '\u00d7' + w, col])
  }
  for (let r = 1; r < n; r++) {
    for (let c = 0; c < r; c++) {
      const w = G122_M[r][c]
      if (w <= 0) continue
      if ((c === 0 && r === 10) || (c === 0 && r === 8) || (c === 0 && r === 7) || (c === 1 && r === 10)) continue
      const key = c + ',' + r
      if (key in bowOverride) { drawQuad(c, r, bowOverride[key]); continue }
      if (upper(c) === upper(r)) {
        const chord = Math.hypot(X[r] - X[c], Y[r] - Y[c])
        const off = Math.min(160, 40 + chord * 0.3)
        drawQuad(c, r, upper(c) ? -off : off)
      } else {
        drawQuad(c, r, (c + r) % 2 === 0 ? 14 : -14)
      }
    }
  }
  // ch1 -> ch11 (×3) and ch1 -> ch9 (×2) over the top
  drawOver(0, 10, 373, 88, -135, -95)
  drawOver(0, 8, 270, 102, -60, -80)
  // ch1 -> ch8 (×3): sweep under the whole braid, arrive at ch8's lower-right rim
  {
    const [ex, ey] = rimAt(7, 55, 11)
    drawUnder(
      `M ${rimAt(0, 145).map((v) => v.toFixed(1)).join(' ')} C 42 390, 170 452, 320 450 C 440 448, 520 420, 526 368 C 528 352, ${(ex + 12).toFixed(1)} ${(ey + 6).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
      110, 425, 3, ex, ey, ex + 12, ey + 6,
    )
  }
  // ch2 -> ch11 (×4): sweep under, arrive at ch11's lower-left rim
  {
    const [ex, ey] = rimAt(10, 125, 11)
    drawUnder(
      `M ${rimAt(1, 205).map((v) => v.toFixed(1)).join(' ')} C 95 445, 240 486, 400 480 C 540 474, 625 435, 648 355 C 655 325, ${(ex - 4).toFixed(1)} ${(ey + 12).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
      150, 426, 4, ex, ey, ex - 4, ey + 12,
    )
  }
  // every arrow path is on the canvas — emit the collected count chips now
  for (const [chipX, chipY, chipLab, chipCol] of edgeChips) parts.push(geo122Badge(chipX, chipY, chipLab, chipCol))

  /* ---- nodes ------------------------------------------------------ */
  for (let i = 0; i < n; i++) {
    const fill = i === 6 ? c122.panel2 : c122.panel
    parts.push(`<circle cx="${X[i].toFixed(1)}" cy="${Y[i].toFixed(1)}" r="${R[i].toFixed(1)}" fill="${fill}" fill-opacity="0.92" stroke="${i === 6 ? c122.amber : c122.mid}" stroke-width="${i === 6 ? 3.2 : 2.4}"/>`)
    parts.push(geo122Txt(X[i], Y[i] - 3, 'ch' + (i + 1), i === 6 ? 13.5 : 12.5, c122.ink, 'middle', '700'))
    parts.push(geo122Txt(X[i], Y[i] + 12, G122_LESSONS[i] + ' ln', 10.5, i === 6 ? c122.amber : c122.mid, 'middle', '700'))
    // within-chapter (self) edges as corner count chips on the rim
    const self = G122_M[i][i]
    if (self > 0) {
      // E-side chip (outside the label zone — the rim chips collided with the
      // 'chN'/'N ln' labels on small nodes; the detector caught ch1/ch3/ch5/ch9/ch6)
      parts.push(geo122Badge(X[i] + R[i] + 16, upper(i) ? Y[i] - 6 : Y[i] + 6, '\u00d7' + self, c122.amber))
    }
    // short chapter name: upper band -> below the node (into the braid gap);
    // lower band -> below the node (open space)
    const ny = upper(i) ? Y[i] + R[i] + 32 : Y[i] + R[i] + 24
    parts.push(geo122Txt(X[i], ny, G122_NAMES[i], 10.5, c122.ink, 'middle', '600'))
  }

  /* ---- header + legend -------------------------------------------- */
  parts.push(geo122Txt(380, 18, 'THE THEOREM MAP \u2014 48 LESSONS \u00b7 11 CHAPTERS \u00b7 126 PREREQUISITE EDGES', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, 'computed from the chapter matrix: x = chapter number \u00b7 y = barycenter of the citation network \u00b7 node size \u221d lesson count', 10.5, c122.mid, 'middle'))
  parts.push(geo122Arrow(36, 449, 78, 449, c122.teal, 3.2))
  parts.push(geo122Txt(86, 453, 'cross-chapter dependency \u2014 width and chip = edge count (27 bundles, 67 edges)', 10.5, c122.ink, 'start'))
  parts.push(geo122Badge(512, 449, '\u00d7N', c122.amber))
  parts.push(geo122Txt(526, 453, 'within-chapter edges (56)', 10.5, c122.ink, 'start'))
  parts.push(geo122Arrow(36, 470, 78, 470, c122.orange, 3.6))
  parts.push(geo122Txt(86, 474, 'the landmark arcs \u2014 ch10\u2192ch9 \u00d74 (solids on areas) \u00b7 ch11\u2192ch1 \u00d73 and ch11\u2192ch2 \u00d74 (the postulate story comes home)', 10.5, c122.ink, 'start'))
  parts.push(geo122Txt(36, 495, 'ch7 (amber disc) is the engine room \u2014 8 lessons, 83,349 words \u00b7 nothing cites ch11 \u00b7 + 3 cross-book edges leave the map (Figure B6)', 10.5, c122.mid, 'start'))
  parts.push(geo122Txt(36, 511, '126 = 56 + 67 + 3, every position and weight computed from the matrix \u2014 the map is the book viewed from above', 10.5, c122.mid, 'start'))
  return geo122Svg(760, 520, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — the Euclid precedent: Book I as a dependency       */
/* ladder. 23 definitions / 5 postulates / 5 common notions feed a     */
/* 48-step staircase (step height ∝ proposition number, so the         */
/* ladder literally rises to I.47–I.48); milestones at I.4, I.8,       */
/* I.29 (the fifth postulate's first use) and I.32 (the angle sum);    */
/* the capstone pair boxed in amber.                                   */
/* ------------------------------------------------------------------ */
const geo122B2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo122Txt(380, 18, 'THE EUCLID PRECEDENT \u2014 BOOK I AS A DEPENDENCY LADDER', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, '23 definitions + 5 postulates + 5 common notions feed 48 propositions \u2014 the ladder rises to the Pythagoras pair', 10.5, c122.mid, 'middle'))
  const boxes: Array<[string, string, number]> = [
    ['23 DEFINITIONS', 'points, lines, circles, angles', 62],
    ['5 POSTULATES', 'the rules of the game', 116],
    ['5 COMMON NOTIONS', 'the shared logic', 170],
  ]
  for (const [head, sub, y] of boxes) {
    parts.push(geo122Rect(28, y, 132, 40, c122.panel, 0.9, c122.mid, 2.2, '', 6))
    parts.push(geo122Txt(94, y + 17, head, 11.5, c122.ink, 'middle', '700'))
    parts.push(geo122Txt(94, y + 32, sub, 10.5, c122.mid, 'middle'))
  }
  parts.push(geo122Arrow(162, 82, 206, 316, c122.teal, 2.2))
  parts.push(geo122Arrow(162, 136, 210, 322, c122.teal, 2.2))
  parts.push(geo122Arrow(162, 190, 214, 327, c122.teal, 2.2))
  for (let i = 1; i <= 48; i++) {
    const x = 214 + (i - 1) * 10.2
    const h = i * 4.5
    const top = i >= 47
    parts.push(geo122Rect(x, 330 - h, 8.6, h, top ? c122.panel2 : c122.panel, 0.95, top ? c122.amber : c122.mid, top ? 2.4 : 1.3))
  }
  parts.push(geo122Line(206, 331.5, 706, 331.5, c122.ink, 2.4))
  parts.push(geo122Txt(210, 348, 'I.1', 10.5, c122.ink, 'start', '700'))
  parts.push(geo122Txt(700, 348, 'I.48', 10.5, c122.ink, 'end', '700'))
  // milestones (tick + label above the step)
  const milestone = (i: number, label: string, anchor: 'start' | 'end' | 'middle', ly: number): void => {
    const cx = 214 + (i - 1) * 10.2 + 4.3
    const topY = 330 - i * 4.5
    parts.push(geo122Line(cx, topY - 2, cx, topY - 9, c122.amber, 2))
    parts.push(geo122Txt(cx, ly, label, 10.5, c122.amber, anchor, '700'))
  }
  milestone(4, 'I.4 \u00b7 SAS', 'middle', 292)
  milestone(8, 'I.8 \u00b7 SSS', 'middle', 274)
  milestone(29, 'I.29 \u2014 the fifth postulate\u2019s first use', 'end', 188)
  milestone(32, 'I.32 \u00b7 the angle sum', 'start', 172)
  // capstone
  parts.push(geo122Rect(596, 52, 146, 46, c122.panel2, 0.95, c122.amber, 2.6, '', 8))
  parts.push(geo122Txt(669, 72, 'I.47 \u00b7 I.48', 15, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(669, 90, 'the Pythagoras pair \u2014 the top', 10.5, c122.amber, 'middle', '700'))
  parts.push(geo122Arrow(697.7, 112, 697.7, 100, c122.amber, 2.4))
  parts.push(geo122Txt(380, 372, 'each proposition is proved only from the definitions, postulates, common notions and EARLIER propositions \u2014 the ordering is a topological sort', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 390, '23 + 5 + 5 + 48 = 81 entries \u00b7 the Elements ships 48 propositions in Book I, this book ships 48 lessons \u2014 one ladder, one rung count', 10.5, c122.mid, 'middle'))
  parts.push(geo122Txt(380, 408, 'the map idea is Euclid\u2019s own architecture \u2014 Joyce\u2019s online edition walks the dependencies proposition by proposition', 10.5, c122.mid, 'middle'))
  return geo122Svg(760, 424, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the congruence + similarity spine close-up: four   */
/* chapter columns with lesson rows, lesson-level citation counts as   */
/* chips (in-degree), the within-chapter counts as amber corner chips  */
/* on the headers, and the bundled matrix corridors as thick arrows.   */
/* ------------------------------------------------------------------ */
const geo122B3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo122Txt(380, 18, 'THE CONGRUENCE + SIMILARITY SPINES, CLOSE UP \u2014 THE LOAD-BEARING LESSONS', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, 'chips = incoming citations (in-degree) at lesson level \u00b7 amber rows = the two hubs \u00b7 corner chips = within-chapter edges', 10.5, c122.mid, 'middle'))
  const cols: Array<{ x: number; head: string; sub: string; self: number; rows: Array<[string, number]> }> = [
    { x: 24, head: 'ch1 \u00b7 Foundations', sub: '4 lessons \u00b7 35,791 words', self: 6, rows: [
      ['1.1 Undefined Words', 5], ['1.2 Five Postulates', 5], ['1.3 Axioms & Proof', 4], ['1.4 Incidence', 4],
    ] },
    { x: 204, head: 'ch2 \u00b7 Angles', sub: '4 lessons \u00b7 38,983 words', self: 6, rows: [
      ['2.1 Angles', 3], ['2.2 Fifth Postulate', 5], ['2.3 Transversal', 1], ['2.4 Angle Sum', 2],
    ] },
    { x: 384, head: 'ch3 \u00b7 Triangles', sub: '6 lessons \u00b7 63,039 words', self: 10, rows: [
      ['3.1 Congruence Idea', 5], ['3.2 Congruence Crit.', 12], ['3.3 Isosceles', 2], ['3.4 Inequalities', 2], ['3.5 Ceva & Menelaus', 1], ['3.6 Stewart', 0],
    ] },
    { x: 564, head: 'ch4 \u00b7 Similarity', sub: '4 lessons \u00b7 44,193 words', self: 6, rows: [
      ['4.1 Similar Figures', 6], ['4.2 Thales (BPT)', 4], ['4.3 Similarity Crit.', 2], ['4.4 Pythagoras', 10],
    ] },
  ]
  const W = 150
  for (const col of cols) {
    parts.push(geo122Rect(col.x, 46, W, 36, c122.sep, 0.7, c122.mid, 2.4, '', 6))
    parts.push(geo122Txt(col.x + W / 2, 61, col.head, 11.5, c122.ink, 'middle', '700'))
    parts.push(geo122Txt(col.x + W / 2, 76, col.sub, 10.5, c122.mid, 'middle'))
    parts.push(geo122Badge(col.x + W - 12, 50, '\u00d7' + col.self, c122.amber))
    col.rows.forEach((row, k) => {
      const y = 94 + k * 30
      const hub = row[1] >= 10
      parts.push(geo122Rect(col.x, y, W, 26, hub ? c122.panel2 : c122.panel, 0.85, hub ? c122.amber : c122.mid, hub ? 2.4 : 1.6, '', 5))
      parts.push(geo122Txt(col.x + 10, y + 17, row[0], 10.5, c122.ink, 'start', hub ? '700' : '600'))
      parts.push(geo122Badge(col.x + W - 15, y + 13, '\u00d7' + row[1], hub ? c122.amber : c122.teal))
    })
  }
  const gap = (a: number, b: number, w: number): void => {
    const x1 = a + W + 3, x2 = b - 3, mid = (x1 + x2) / 2
    parts.push(geo122Arrow(x1, 139, x2, 139, c122.teal, 1.6 + w * 0.55))
    parts.push(geo122Badge(mid, 123, '\u00d7' + w, c122.teal))
  }
  gap(24, 204, 4)
  gap(204, 384, 1)
  gap(384, 564, 4)
  parts.push(geo122Txt(380, 296, 'the corridors: ch2\u2192ch1 \u00d74 \u2014 all four ch2 lessons cite 1.4 Incidence \u00b7 ch3\u2192ch2 \u00d71 \u2014 3.1 cites 2.4 Angle Sum \u00b7 ch4\u2192ch3 \u00d74 \u2014 4.1, 4.2 and 4.3 all cite 3.2', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 314, '3.2 The Congruence Criteria: SAS, ASA, AAS, SSS, RHS \u2014 12 incoming edges, 9.8% of the 123 in-book edges: the most-cited lesson in the book', 10.5, c122.amber, 'middle', '700'))
  parts.push(geo122Txt(380, 332, '4.4 Pythagoras Proved: the Theorem Earned \u2014 10 incoming edges from five chapters \u00b7 4.1 Similar Figures (6) is the doorway between the two hubs', 10.5, c122.mid, 'middle'))
  return geo122Svg(760, 348, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the circle engine: ch7 with its complete edge      */
/* census. Four feeder boxes (ch3 ×1, ch4 ×4, ch5 ×1, ch6 ×3) on the   */
/* left, the ch7 ring with its 8 lesson chips (in-degrees) and the     */
/* ×7 self chip on the rim, two outflow boxes (ch8 ×3, ch9 ×1) on the  */
/* right: 16 declared + 4 outgoing = 20 edges touching ch7.            */
/* ------------------------------------------------------------------ */
const geo122B4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo122Txt(380, 18, 'THE CIRCLE ENGINE \u2014 CH7 AND ITS SIXTEEN DECLARED EDGES', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, 'the densest cluster on the map \u00b7 8 lessons \u00b7 83,349 words \u00b7 16.5% of the book\u2019s words', 10.5, c122.mid, 'middle'))
  const feeders: Array<[string, string, number]> = [
    ['ch3 \u00b7 Triangles', '\u00d71 \u2014 3.5 Ceva & Menelaus \u2192 7.8', 72],
    ['ch4 \u00b7 Similarity', '\u00d74 \u2014 4.4 \u00d73 (7.1, 7.3, 7.5) \u00b7 4.1 \u2192 7.6', 144],
    ['ch5 \u00b7 Transforms', '\u00d71 \u2014 5.4 Dilations \u2192 7.7', 216],
    ['ch6 \u00b7 Polygons', '\u00d73 \u2014 6.3 \u00d72 (7.1, 7.2) \u00b7 6.1 \u2192 7.4', 288],
  ]
  const CX = 390, CY = 215, CR = 100
  const ringPt = (deg: number, rad: number): [number, number] => {
    const a = (deg * Math.PI) / 180
    return [CX + rad * Math.cos(a), CY + rad * Math.sin(a)]
  }
  for (const [head, sub, y] of feeders) {
    parts.push(geo122Rect(28, y, 146, 48, c122.panel, 0.9, c122.mid, 2.2, '', 6))
    parts.push(geo122Txt(101, y + 19, head, 11.5, c122.ink, 'middle', '700'))
    parts.push(geo122Txt(101, y + 36, sub, 10.5, c122.mid, 'middle'))
  }
  // arrows feeders -> ring (count chips mid-way)
  const feedArrow = (y: number, deg: number, w: number): void => {
    const [ex, ey] = ringPt(deg, CR + 2)
    parts.push(geo122Arrow(176, y + 24, ex, ey, c122.teal, 1.4 + w * 0.55))
    parts.push(geo122Badge((176 + ex) / 2, (y + 24 + ey) / 2 - 13, '\u00d7' + w, c122.teal))
  }
  feedArrow(72, 200, 1)
  feedArrow(144, 185, 4)
  feedArrow(216, 170, 1)
  feedArrow(288, 155, 3)
  // the ring
  parts.push(geo122Circ(CX, CY, CR, c122.mid, 3))
  parts.push(geo122Circ(CX, CY, CR - 26, c122.faint, 1.2, '4 4'))
  parts.push(geo122Txt(CX, 196, 'ch7', 17, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(CX, 214, 'THE CIRCLE', 11.5, c122.mid, 'middle', '700'))
  parts.push(geo122Txt(CX, 230, '8 lessons', 10.5, c122.mid, 'middle'))
  parts.push(geo122Txt(CX, 242, '83,349 words', 10.5, c122.mid, 'middle'))
  parts.push(geo122Badge(CX, CY - CR, '\u00d77', c122.amber))
  parts.push(geo122Txt(CX, CY - CR - 26, 'within-chapter', 10.5, c122.amber, 'middle', '700'))
  // the 8 lesson chips on the inner ring (in-degree counts)
  const ringLessons: Array<[string, number]> = [
    ['7.1 \u00b73', 270], ['7.2 \u00b74', 315], ['7.3 \u00b73', 0], ['7.4 \u00b71', 45],
    ['7.5 \u00b70', 90], ['7.6 \u00b70', 135], ['7.7 \u00b70', 180], ['7.8 \u00b70', 225],
  ]
  for (const [lab, deg] of ringLessons) {
    const [x, y] = ringPt(deg, 62)
    const hub = lab.includes('\u00d74')
    parts.push(geo122Rect(x - 25, y - 11, 50, 22, hub ? c122.panel2 : c122.panel, 0.95, hub ? c122.amber : c122.mid, hub ? 2.2 : 1.6, '', 5))
    parts.push(geo122Txt(x, y + 4, lab, 10.5, c122.ink, 'middle', hub ? '700' : '600'))
  }
  // outflow boxes
  const outs: Array<[string, string, number]> = [
    ['ch8 \u00b7 Constructions', '\u00d73 \u2014 8.3 \u2190 7.3 \u00b7 8.4 \u2190 7.2, 7.1', 118],
    ['ch9 \u00b7 Areas', '\u00d71 \u2014 9.3 \u2190 7.2', 240],
  ]
  for (const [head, sub, y] of outs) {
    parts.push(geo122Rect(586, y, 146, 48, c122.panel, 0.9, c122.mid, 2.2, '', 6))
    parts.push(geo122Txt(659, y + 19, head, 11.5, c122.ink, 'middle', '700'))
    parts.push(geo122Txt(659, y + 36, sub, 10.5, c122.mid, 'middle'))
  }
  const outArrow = (y: number, deg: number, w: number): void => {
    const [sx, sy] = ringPt(deg, CR + 2)
    parts.push(geo122Arrow(sx, sy, 584, y + 24, c122.teal, 1.4 + w * 0.55))
    parts.push(geo122Badge((sx + 584) / 2, (sy + y + 24) / 2 - 13, '\u00d7' + w, c122.teal))
  }
  outArrow(118, 345, 3)
  outArrow(240, 25, 1)
  parts.push(geo122Txt(380, 372, '16 declared edges: 7 within-chapter + 4 from ch4 + 3 from ch6 + 1 from ch3 + 1 from ch5 \u2014 every ch7 lesson cites exactly 2', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 390, '4 outgoing: ch8 \u00d73 (8.3, 8.4 \u00d72) and ch9 \u00d71 (9.3) \u2014 twenty edges touch ch7, more than any other chapter', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 408, 'ring chips = lesson in-degrees \u00b7 7.2 Angles in a Circle is the hub (\u00d74) \u00b7 7.5\u20137.8 sit at \u00d70 \u2014 the specialist frontier', 10.5, c122.mid, 'middle'))
  return geo122Svg(760, 424, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — the synthesis census: per-chapter words as         */
/* horizontal bars, code-scaled to the ch7 maximum (83,349 -> 445 px), */
/* ch7 highlighted in amber as the engine room, the mean chapter      */
/* (504,127 / 11 = 45,829.7) as a dashed reference line.               */
/* ------------------------------------------------------------------ */
const geo122B5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const WORDS = [35791, 38983, 63039, 44193, 44238, 29004, 83349, 43296, 27014, 54007, 41213]
  const LN = [4, 4, 6, 4, 4, 3, 8, 4, 3, 5, 3]
  const NAMES = ['Foundations', 'Angles', 'Triangles', 'Similarity', 'Transforms', 'Polygons', 'Circles', 'Constructions', 'Areas', 'Solids', 'Postulates']
  const MAXW = 83349, X0 = 232, BW = 445
  const scale = (w: number): number => (w / MAXW) * BW
  const mean = 504127 / 11
  parts.push(geo122Txt(380, 18, 'THE SYNTHESIS CENSUS \u2014 WORDS PER CHAPTER (11 CHAPTERS, 504,127 WORDS)', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, 'bar length code-scaled to the ch7 maximum \u00b7 dashed line = the mean chapter at 45,830 words', 10.5, c122.mid, 'middle'))
  // mean reference line
  const mx = X0 + scale(mean)
  parts.push(geo122Line(mx, 50, mx, 396, c122.red, 1.6, '6 5'))
  parts.push(geo122Txt(mx + 5, 46, 'mean 45,830', 10.5, c122.red, 'start', '700'))
  for (let i = 0; i < 11; i++) {
    const y = 62 + i * 31
    const w = scale(WORDS[i])
    const engine = i === 6
    parts.push(geo122Rect(X0, y, w, 20, engine ? c122.panel2 : c122.panel, 0.95, engine ? c122.amber : c122.teal, engine ? 2.4 : 1.8, '', 4))
    parts.push(geo122Txt(X0 - 10, y + 15, 'ch' + (i + 1) + ' ' + NAMES[i] + ' \u00b7 ' + LN[i] + ' ln', 10.5, c122.ink, 'end', '600'))
    parts.push(geo122Txt(X0 + w + 26, y + 14, WORDS[i].toLocaleString('en-US'), 10.5, engine ? c122.amber : c122.teal, 'start', '700'))
    if (engine) {
      parts.push(geo122Txt(X0 + w - 8, y + 15, 'THE ENGINE ROOM \u2014 16.5% of the book\u2019s words', 10.5, c122.amber, 'end', '700'))
    }
  }
  parts.push(geo122Line(X0, 50, X0, 396, c122.ink, 2))
  parts.push(geo122Txt(380, 416, 'every chapter ships exactly 15 exercises and 5 quiz items per lesson \u2014 720 = 48 \u00d7 15 and 240 = 48 \u00d7 5, the house law of Equation (12.7)', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 434, 'only ch3 (63,039) and ch7 (83,349) break the 54,000-word line \u2014 the two chapters where proof-craft is taught for its own sake', 10.5, c122.mid, 'middle'))
  return geo122Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the three cross-book edges: 5.1 -> FM + AL,        */
/* 6.3 -> FM. The geometry book panel on the left, the two island      */
/* books on the right, dashed orange ferries between them.             */
/* ------------------------------------------------------------------ */
const geo122B6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo122Txt(380, 18, 'THE THREE EDGES THAT LEAVE THE BOOK \u2014 NO BOOK IS AN ISLAND', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, '126 = 123 in-book + 3 cross-book \u2014 the only declared prerequisites whose ids live outside the geometry book', 10.5, c122.mid, 'middle'))
  // the geometry book panel
  parts.push(geo122Rect(36, 62, 306, 268, c122.panel, 0.55, c122.mid, 2.8, '', 12))
  parts.push(geo122Txt(189, 88, 'THE GEOMETRY BOOK', 12.5, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(189, 106, '48 lessons \u00b7 11 chapters \u00b7 123 in-book edges', 10.5, c122.mid, 'middle'))
  // lesson chips inside the book
  parts.push(geo122Rect(56, 138, 266, 44, c122.white, 0.9, c122.teal, 2, '', 6))
  parts.push(geo122Txt(189, 156, '5.1 The Rigid Motions:', 11, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(189, 172, 'Slides, Flips and Turns', 10.5, c122.ink, 'middle'))
  parts.push(geo122Rect(56, 232, 266, 44, c122.white, 0.9, c122.teal, 2, '', 6))
  parts.push(geo122Txt(189, 250, '6.3 Polygons: Vertex, Side,', 11, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(189, 266, 'Angle Sums, Convexity', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(189, 306, 'the citing lessons live in ch5 and ch6', 10.5, c122.mid, 'middle'))
  // the islands
  parts.push(geo122Rect(474, 68, 252, 138, c122.sep, 0.7, c122.amber, 2.4, '', 10))
  parts.push(geo122Txt(600, 90, 'FOUNDATION MATHEMATICS', 11.5, c122.ink, 'middle', '700'))
  parts.push(geo122Rect(488, 104, 224, 30, c122.white, 0.9, c122.amber, 1.8, '', 5))
  parts.push(geo122Txt(600, 123, 'fm-angles-and-their-measurement', 10.5, c122.ink, 'middle'))
  parts.push(geo122Rect(488, 144, 224, 30, c122.white, 0.9, c122.amber, 1.8, '', 5))
  parts.push(geo122Txt(600, 163, 'fm-triangles-and-the-angle-sum', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(600, 192, 'cited by 5.1 and by 6.3', 10.5, c122.amber, 'middle'))
  parts.push(geo122Rect(474, 236, 252, 94, c122.sep, 0.7, c122.orange, 2.4, '', 10))
  parts.push(geo122Txt(600, 258, 'ELEMENTARY ALGEBRA', 11.5, c122.ink, 'middle', '700'))
  parts.push(geo122Rect(488, 272, 224, 30, c122.white, 0.9, c122.orange, 1.8, '', 5))
  parts.push(geo122Txt(600, 291, 'al-the-coordinate-plane-and-linear-graphs', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(600, 320, 'cited by 5.1', 10.5, c122.orange, 'middle'))
  // the three ferries (dashed orange arrows)
  parts.push(geo122Arrow(324, 160, 472, 119, c122.orange, 2.4, '7 6'))
  parts.push(geo122Arrow(324, 176, 472, 287, c122.orange, 2.4, '7 6'))
  parts.push(geo122Arrow(324, 254, 472, 159, c122.orange, 2.4, '7 6'))
  parts.push(geo122Badge(398, 120, '\u00d71', c122.orange))
  parts.push(geo122Badge(398, 247, '\u00d71', c122.orange))
  parts.push(geo122Badge(398, 190, '\u00d71', c122.orange))
  parts.push(geo122Txt(380, 356, 'the ferries: 5.1 \u2192 fm-angles-and-their-measurement \u00b7 5.1 \u2192 al-the-coordinate-plane-and-linear-graphs \u00b7 6.3 \u2192 fm-triangles-and-the-angle-sum', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 374, 'the map\u2019s honesty: a dependency graph that pretends its island is the world has lied by omission', 10.5, c122.mid, 'middle'))
  return geo122Svg(760, 388, title, desc, parts)
}

/* ------------------------------------------------------------------ */
export const lessonGeo122: Lesson = {
  id: 'geo-the-book-in-one-page-the-theorem-map',
  number: '12.2',
  title: 'The Book in One Page: the Theorem Map',
  concepts: ['theorem map', 'dependency graph', 'postulate-to-volume arc', 'the congruence spine', 'the circle engine', 'the synthesis census', 'Euclid Book I as precedent'],
  objectives: [
    'Read the theorem map as a drawn object: eleven chapter nodes sized by lesson count, bundled prerequisite arrows weighted by citation count, corner chips for within-chapter wiring \u2014 every position computed from the chapter matrix, nothing sketched by hand',
    'Trace the Euclid precedent: Book I\u2019s 23 definitions, 5 postulates and 5 common notions feeding 48 propositions, with the Pythagoras pair I.47\u2013I.48 at the top of the dependency ladder \u2014 the map idea is Euclid\u2019s own architecture',
    'Walk the book\u2019s eight spines on the map \u2014 congruence, similarity, the transformation bypass, the quadrilateral branch, the circle engine, the construction discipline, the area layer, the postulate epilogue \u2014 naming each spine\u2019s load-bearing lessons by their own titles',
    'Read the synthesis census as a teaching instrument: 48 lessons, 11 complete chapters, 504,127 words, 523 terms, 259 formula cards, 240 quiz items, 720 exercises and 126 prerequisite edges \u2014 and say what each count teaches about the book\u2019s shape',
    'Split the 126 edges exactly \u2014 56 within-chapter + 67 cross-chapter + 3 cross-book \u2014 by deriving the split from the matrix diagonal and off-diagonal sums rather than memorizing it',
    'Use the map diagnostically: locate a stuck problem\u2019s chapter, walk its prerequisites backwards through the transitive closure, and assemble the minimal revision set \u2014 the protocol that turns a drawing into a study instrument',
  ],
  prerequisites: [
    'geo-euclids-five-postulates-the-rules-of-the-game',
    'geo-axioms-theorems-and-the-shape-of-a-proof',
    'geo-equivalent-forms-of-the-parallel-postulate',
  ],
  sources: ['geo-ch12-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening — one page, one drawing, the whole book              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One page, one drawing, the whole book' },
    {
      kind: 'para',
      text: 'Every lesson in this book ends the same way: it files its debts. Before a single paragraph is written, the lesson declares its prerequisites \u2014 the earlier lessons a reader must already command \u2014 and the library records every declaration. Forty-eight lessons have now shipped across eleven complete chapters, and their declarations add up to one hundred and twenty-six prerequisite edges. This lesson draws all of them at once. The result is the theorem map: the whole book on one page, every lesson a node, every prerequisite declaration an arrow, every chapter a bundle of nodes compressed into one disc. Read it left to right and you see the book\u2019s arc \u2014 postulates at the left edge, volumes at the right. Read it right to left and you see the book\u2019s debts \u2014 every arrow a later lesson paying an earlier one back. The map is not an illustration of the book; it IS the book, viewed from above.',
    },
    {
      kind: 'para',
      text: 'The map is computed, not sketched. A census script re-reads the eleven shipped chapter exports and recomputes, lesson by lesson and block by block, every count this lesson quotes: 48 lessons, 11 complete chapters, 504,127 words, 523 terms, 259 formula cards, 240 quiz items, 720 exercise questions, and the 126 prerequisite edges \u2014 56 of them staying within a chapter, 67 crossing between chapters, and 3 leaving the book entirely. The same pass assembles the chapter prerequisite matrix, an eleven-by-eleven table whose row-r, column-c entry counts the edges from chapter r\u2019s lessons back into chapter c\u2019s lessons. Figure B1 draws the map straight from that matrix: node positions from a barycenter pass over the citation network, node size from the lesson count, arrow width and count-chip from the matrix entry. Nothing in the figure was placed by taste; if the book changed tomorrow, the map would change with it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The theorem map, defined',
      text: 'Take the book\u2019s 48 lessons as nodes and the prerequisite declarations as directed edges, each edge pointing FROM the prerequisite TO the lesson that needs it. Bundled by chapter, the graph has eleven nodes and three kinds of edge: WITHIN-CHAPTER edges, a lesson citing a sibling in the same chapter \u2014 56 of them, drawn as amber corner chips; CROSS-CHAPTER edges, a lesson citing an earlier chapter \u2014 67 of them, drawn as weighted teal arrows; and CROSS-BOOK edges, a lesson citing another book in the library entirely \u2014 3 of them, drawn in Figure B6. The bundled graph is a directed ACYCLIC graph: no lesson ever cites a later lesson, so no arrow can run backwards \u2014 the DAG property this lesson proves in Section 2 and that Euclid pioneered twenty-three centuries ago.',
    },
    {
      kind: 'figure',
      caption: 'The theorem map: the book\u2019s 126 prerequisite edges as one drawing, computed from the chapter prerequisite matrix. Eleven chapter discs sit at x-positions given by chapter number, their heights settled by a barycenter pass over the citation network \u2014 which is why the map braids into two bands. Disc area is proportional to lesson count (ch7, the amber engine room, is largest at 8 lessons); arrow width and the small chips encode the matrix entries (ch2\u2192ch1 \u00d74, ch4\u2192ch3 \u00d74, ch10\u2192ch9 \u00d74); amber corner chips carry the within-chapter counts (ch3\u2019s \u00d710 is the deepest self-wiring in the book). The orange arcs are the landmarks: ch10\u2192ch9, the heaviest single feed, and ch11\u2019s reach-backs to ch1 \u00d73 and ch2 \u00d74 \u2014 the postulate story coming home. Nothing cites ch11: it is the terminal chapter.',
      svg: geo122B1(
        'The theorem map: an eleven-node layered DAG of the geometry book\u2019s 126 prerequisite edges, computed from the chapter prerequisite matrix',
        'Eleven discs labelled ch1 to ch11 braid into two bands, sized by lesson count, with teal arrows whose width and count chips encode cross-chapter dependency counts, amber corner chips for within-chapter edges, and orange landmark arcs: ch10 to ch9 times four, ch11 to ch1 times three, ch11 to ch2 times four, plus reach-back arcs from ch8 and ch9 to ch1 routed over the top and under the bottom. Chapter 7 is highlighted as the engine room and chapter 11 marked as the terminal chapter that nothing cites.',
      ),
    },
    {
      kind: 'equation',
      latex: '126 \\;=\\; \\underbrace{56}_{\\text{within-chapter}} \\;+\\; \\underbrace{67}_{\\text{cross-chapter}} \\;+\\; \\underbrace{3}_{\\text{cross-book}} \\tag{12.5}',
      note: 'The edge census identity. The diagonal of the chapter matrix sums to 56 (the within-chapter edges), the off-diagonal in-book entries to 67, and three edges leave the book: 5.1 The Rigid Motions cites Foundation Mathematics\u2019 fm-angles-and-their-measurement and Elementary Algebra\u2019s al-the-coordinate-plane-and-linear-graphs, and 6.3 Polygons cites Foundation Mathematics\u2019 fm-triangles-and-the-angle-sum. The derivation section rebuilds this split from the matrix itself.',
    },
    {
      kind: 'para',
      text: 'Learn to read the figure before walking it. The eleven discs sit left to right in chapter order \u2014 foundations at the left edge, the postulate epilogue at the right \u2014 and their heights come from letting each chapter drift toward the chapters it converses with, which is why the map braids into two bands rather than a line. A disc\u2019s area is proportional to its chapter\u2019s lesson count: chapter 7\u2019s amber disc, the eight-lesson circle engine, is the largest object on the page. Arrow thickness and the count-chips encode weight \u2014 chapter 3\u2019s lessons declare ten edges that stay inside chapter 3, the deepest self-wiring in the book, while the heaviest single feed into any chapter is the solids chapter leaning on the areas chapter four separate times. Two long arcs sweep over the top and two under the bottom: the reach-backs, lessons far to the right citing lessons at the very left. And one disc stands alone at the right edge with an empty rim: nothing in chapters 1 through 10 cites a chapter 11 lesson. The postulate story is a destination, not a station.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the Euclid precedent — Book I as a dependency ladder          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The precedent: Euclid drew it first' },
    {
      kind: 'para',
      text: 'The idea is older than paper. Euclid\u2019s Elements, compiled around 300 BC, opens Book I with 23 definitions \u2014 point, line, circle, right angle and their kin \u2014 then 5 postulates, then 5 common notions, and then runs 48 propositions in an order that IS a dependency graph: each proposition is proved only from the definitions, the postulates, the common notions and the propositions that came before it. Proposition I.1 builds an equilateral triangle with two circles, the third postulate doing the work; the angle-sum theorem I.32 stands on the parallel machinery of I.29 through I.31; and at the very top of the ladder sits the pair every schoolchild can quote \u2014 I.47, the Pythagorean theorem, and I.48, its converse \u2014 the deepest results in the book with the longest dependency towers beneath them. Euclid\u2019s ordering is a topological sort of his own dependency graph: the book\u2019s sequence is the map, walked. Figure B2 draws the ladder.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Euclid\u2019s architecture, walked online',
      text: 'Our source for this section is David E. Joyce\u2019s online edition of the Elements at Clark University, whose proposition pages list exactly which earlier entries each proof uses \u2014 so the whole of Book I can be read as one drawn map, with I.47\u2013I.48 at the top of the dependency graph. The modern echo is the concept-map tradition in mathematics education, studied for this run under the Boxer and Clutter reference in our source log: nodes for concepts, arrows for the dependencies that carry them, the learner\u2019s task precisely the task of this lesson \u2014 to see the structure from above. One coincidence we decline to over-read but happily report: the Elements ships 48 propositions in Book I, and this book ships 48 lessons. Euclid\u2019s ladder and ours have the same rung count.',
    },
    {
      kind: 'figure',
      caption: 'The Euclid precedent: Book I of the Elements as a dependency ladder. The 23 definitions, 5 postulates and 5 common notions (left, the foundation boxes) feed a staircase of 48 propositions, each proved only from what precedes it. The milestones mark the rungs this book has already visited: I.4 (SAS) and I.8 (SSS) are the congruence criteria of Lesson 3.2; I.29 is where the fifth postulate does its first day\u2019s work (the subject of Lesson 11.1); I.32 is the angle sum (Lesson 2.4). The capstone is the Pythagoras pair I.47\u2013I.48 \u2014 the top of Book I\u2019s dependency graph, the longest towers of prerequisites in Euclid\u2019s book, exactly as 4.4 Pythagoras Proved stands on the deepest chains in ours.',
      svg: geo122B2(
        'The Euclid precedent: Book I of the Elements as a dependency ladder rising to the Pythagoras pair',
        'Three foundation boxes on the left (23 definitions, 5 postulates, 5 common notions) send arrows into a staircase of 48 rising teal steps representing the propositions of Book I, with milestone flags at I.4, I.8, I.29 and I.32 and an amber capstone box at the top right holding I.47 and I.48, the Pythagoras pair, with a note that each proposition is proved only from earlier entries.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Theorem \u2014 the forward-flow law (the map is a DAG)',
      text: 'Every prerequisite declaration in this book points at a lesson that comes EARLIER in the book\u2019s order; consequently the lesson graph, and the chapter map of Figure B1, is a directed acyclic graph. Proof: suppose a directed cycle of lessons existed, each citing the next. Take the lesson of that cycle which comes earliest in the book\u2019s order; its prerequisite inside the cycle must come later \u2014 contradicting the law that declarations point only backwards. Hence no cycle, and the map can be drawn with every cross-chapter arrow flowing left to right, postulates at the left edge, volumes at the right \u2014 exactly the layout Figure B1 computes. The same law holds in Euclid: no proposition of Book I cites a later proposition, which is why his ladder climbs but never loops.',
    },
    {
      kind: 'equation',
      latex: '23 + 5 + 5 + 48 = 81 \\tag{12.6}',
      note: 'The Euclid Book I census: 23 definitions, 5 postulates, 5 common notions and 48 propositions \u2014 81 entries, one dependency graph. The Pythagoras pair I.47\u2013I.48 sits at its top; this book\u2019s counterpart census (Section 4) reads 48 lessons, 523 terms, 259 formula cards, 240 quiz items, 720 exercises and 126 prerequisite edges across 11 chapters.',
    },
    {
      kind: 'para',
      text: 'Why the precedent matters to a geometry student: because it licenses the reading habit this lesson teaches. A theorem you cannot yet prove is not a hole in your knowledge \u2014 it is a TOWER you have not yet built, and the map tells you exactly which storeys are missing. When Euclid wants I.47, he does not wish for talent; he walks down the ladder and collects I.4, I.8, the area propositions, the parallel machinery \u2014 each one already banked. The Elements is twenty-three centuries of evidence that mathematics is learnable in exactly one direction: along the arrows. Our book simply makes the arrows visible. The next sections walk them.',
    },

    /* -------------------------------------------------------------- */
    /* 3. walking the map — spine by spine                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Walking the map: the book\u2019s eight spines' },
    {
      kind: 'para',
      text: 'Seen from above, the book is not a single chain but a braid of corridors \u2014 eight of them, each with its own character and its own load-bearing lessons. We walk them in the order the map draws them: the congruence spine and the similarity spine down the middle (the oldest and deepest corridors), then the transformation bypass and the quadrilateral branch, the circle engine, the construction discipline, the area layer, and finally the postulate epilogue \u2014 the corridor that sweeps back to the book\u2019s first pages. Each spine is named by OUR lesson titles, because the map\u2019s nodes are lessons, not abstractions; the counts quoted are the matrix entries and the lesson-level citation counts the census computes.',
    },
    { kind: 'heading', text: 'The congruence spine: ch1 \u2192 ch2 \u2192 ch3' },
    {
      kind: 'para',
      text: 'The oldest corridor starts at the left edge. Chapter 1, Points, Lines and Planes: the Axiomatic Idea, ships four lessons \u2014 The Undefined Words and the Defined Ones; Euclid\u2019s Five Postulates: the Rules of the Game; Axioms, Theorems and the Shape of a Proof; Incidence: how Points, Lines and Planes Interlock \u2014 and chapter 2, Angles, Parallel Lines and the Transversal, cites it four times: every one of the four ch2 lessons stands on 1.4 Incidence. Chapter 3, Triangles: Congruence and the Craft of Proof, reaches back into ch2 exactly once \u2014 3.1 Congruence: the Idea of Same Shape and Size cites 2.4 Angle Sum of a Triangle and Its Consequences \u2014 and then turns inward: ten within-chapter edges tie its six lessons into the most self-referential chapter in the book, with 3.2 The Congruence Criteria: SAS, ASA, AAS, SSS, RHS at the centre, cited by four of its five siblings.',
    },
    {
      kind: 'para',
      text: 'That lesson is the single most-cited node on the whole map: twelve incoming edges, roughly one in every ten of the 123 in-book declarations. The census can name its admirers: its own siblings 3.3 Isosceles Triangles, 3.4 Inequalities in a Triangle, 3.5 The Cevian Theorems: Ceva and Menelaus and 3.6 Stewart\u2019s Theorem and the Median Relation; the similarity trio 4.1, 4.2 and 4.3; 5.2 Composing Transformations and the Isometry Idea; the quadrilateral pair 6.1 and 6.2; and the construction pair 8.1 and 8.2. Five chapters send for the congruence criteria \u2014 no other lesson is so widely quoted. If the book has a load-bearing wall, this is it, and Figure B3 draws the corridor it lives in, with every citation count on the record.',
    },
    {
      kind: 'figure',
      caption: 'The congruence and similarity spines, close up: four chapter columns with their lesson rows and lesson-level citation counts (the \u00d7N chips; amber corner chips on the headers are the within-chapter edge counts). The bundled arrows are the matrix corridors \u2014 ch2\u2192ch1 \u00d74 (all four angle lessons cite 1.4 Incidence), ch3\u2192ch2 \u00d71 (3.1 cites 2.4 Angle Sum), ch4\u2192ch3 \u00d74 (4.1, 4.2 and 4.3 all cite 3.2). The two amber rows are the hubs: 3.2 The Congruence Criteria with 12 incoming edges \u2014 the book\u2019s most-cited lesson \u2014 and 4.4 Pythagoras Proved with 10, with 4.1 Similar Figures (6) as the doorway between them.',
      svg: geo122B3(
        'The congruence and similarity spines close up: chapter columns one to four with lesson rows, citation counts and bundled dependency arrows',
        'Four tall columns labelled ch1 Foundations, ch2 Angles, ch3 Triangles and ch4 Similarity, each listing its lessons with citation-count chips; thick teal arrows between the columns carry the counts 4, 1 and 4; amber corner chips on the headers show within-chapter edge counts 6, 6, 10 and 6; the rows for 3.2 The Congruence Criteria and 4.4 Pythagoras Proved are highlighted as the two hub lessons with 12 and 10 incoming edges.',
      ),
    },
    { kind: 'heading', text: 'The similarity spine: ch3 \u2192 ch4' },
    {
      kind: 'para',
      text: 'The second corridor branches off the first. 4.1 Similar Figures: Same Shape at Any Scale opens by citing 3.1 and 3.2 \u2014 congruence re-read as same shape at ANY size \u2014 and the chapter climbs its own six-edge ladder: 4.2 The Basic Proportionality Theorem (Thales) stands on 4.1 and 3.2; 4.3 The Similarity Criteria: AA, SAS, SSS on 4.1, 4.2 and 3.2; and 4.4 Pythagoras Proved: the Theorem Earned on all three, the summit of the spine. The bundles read ch4\u2192ch3 \u00d74 and ch4 self \u00d76 \u2014 every lesson citing its predecessors, a textbook dependency ladder in miniature, the same shape as Euclid\u2019s.',
    },
    {
      kind: 'para',
      text: 'And the summit is the book\u2019s second hub. 4.4 Pythagoras Proved carries ten incoming edges from five different chapters: 5.4 Dilations, Scale Factors and Similarity Re-Read; 7.1 Chords and Arcs, 7.3 Tangents and the Alternate Segment Theorem and 7.5 Power of a Point in the circle engine; 8.2 Bisectors, Perpendiculars and Standard Triangles in the constructions; 9.1 Areas of Rectangles, Parallelograms and Triangles and 9.2 Heron\u2019s Formula, Derived; and 10.1, 10.2 and 10.3 in the solids chapter. Wherever the book needs a distance it sends for Pythagoras \u2014 the metric spine. Read together, the two hubs carry the map\u2019s deepest fact: congruence (12 citations) and the metric (10) are the load-bearing walls, and 4.1 Similar Figures (6 citations) is the doorway between them. Everything to the right of ch4 stands on this pair of walls.',
    },

    { kind: 'heading', text: 'The transformation bypass: ch5' },
    {
      kind: 'para',
      text: 'The third corridor is a bypass, not a ladder. Chapter 5, Transformations and Symmetry: the Rigid-Motion Idea, sends only two arrows back into the main spine \u2014 5.1 The Rigid Motions: Slides, Flips and Turns cites 3.1 Congruence, and 5.2 Composing Transformations and the Isometry Idea cites 3.2 \u2014 and spends five edges wiring its own four lessons. But 5.1 also declares the map\u2019s two strangest prerequisites: fm-angles-and-their-measurement from Foundation Mathematics and al-the-coordinate-plane-and-linear-graphs from Elementary Algebra \u2014 two of the only three edges in the whole book that leave it (6.3 Polygons adds the third, fm-triangles-and-the-angle-sum). The motion picture of geometry needs its angle measurements and its coordinate habit imported from the neighbouring books: no book is an island. The bypass rejoins the main road at 5.4 Dilations, Scale Factors and Similarity Re-Read \u2014 the only lesson in the book that declares six prerequisites (5.1, 5.2, 4.1, 4.2, 4.3 and 4.4), the widest fan on the map, similarity re-read through the lens of scaling.',
    },
    { kind: 'heading', text: 'The quadrilateral branch: ch6' },
    {
      kind: 'para',
      text: 'Chapter 6, Quadrilaterals and Polygons, is a short branch \u2014 three lessons \u2014 but its wiring shows the map\u2019s economy. 6.1 Parallelograms and Their Family Tree cites 3.2 and 5.1; 6.2 The Midpoint Theorem and the Trapezium cites 3.2, 4.2 The Basic Proportionality Theorem (Thales) and 5.3 Line and Rotational Symmetry; 6.3 Polygons: Vertex, Side, Angle Sums, Convexity cites 6.1 and 5.3, plus the Foundation Mathematics triangle lesson across the water. The bundles read ch6\u2192ch3 \u00d72, ch6\u2192ch4 \u00d71, ch6\u2192ch5 \u00d73, one self-edge, one cross-book edge. The branch is a junction, not a dead end: 6.1\u2019s parallelogram facts feed the circle engine\u2019s cyclic quadrilaterals (7.4) and the area chapter (9.1, 9.2); 6.3\u2019s polygon angle sums feed the first circle lessons (7.1, 7.2) and the polygon constructions (8.4). Three lessons, seven edges out, nine edges in \u2014 the map\u2019s compactest hub of passage.',
    },
    { kind: 'heading', text: 'The circle engine: ch7, the densest cluster' },
    {
      kind: 'para',
      text: 'Now the engine room. Chapter 7, The Circle: Chords, Angles and Tangents, is the largest chapter in the book \u2014 eight lessons, 83,349 words, 81 terms, 38 formula cards, 40 quiz items, 120 exercises; 16.5% of the book\u2019s words live here. Its sixteen declared prerequisite edges form the densest bundle on the map: seven within-chapter (7.2 cites 7.1; 7.3 cites 7.2; 7.4 cites 7.2; 7.5 cites 7.3; 7.6 cites 7.4; 7.7 cites 7.3; 7.8 cites 7.1), four from ch4 \u2014 three of them Pythagoras, with 7.1 Chords and Arcs, 7.3 Tangents and the Alternate Segment Theorem and 7.5 Power of a Point all citing 4.4, plus 4.1 into 7.6 Ptolemy\u2019s Theorem \u2014 three from ch6 (6.3 into both 7.1 and 7.2, 6.1 into 7.4), one from ch3 (3.5\u2019s cevians into 7.8 The Nine-Point Circle and Euler\u2019s Line) and one from ch5 (5.4\u2019s dilations into 7.7 Common Tangents and Centres of Similitude). Every ch7 lesson declares exactly two prerequisites: the chapter is dense because it is long, not because any lesson is greedy.',
    },
    {
      kind: 'para',
      text: 'And the engine drives forward: four outgoing cross-chapter edges \u2014 8.3 cites 7.3, 8.4 cites 7.2 and 7.1, and 9.3 cites 7.2 \u2014 so twenty edges touch ch7 in total, more than any other chapter. Inside the ring, the citation census has structure: 7.2 Angles in a Circle: Centre, Circumference, Segment is the chapter\u2019s hub with four incoming edges; 7.1 and 7.3 carry three each; 7.4 carries one; and 7.5 through 7.8 carry none \u2014 the frontier of the chapter, specialist results that end corridors rather than feed them, at least within the shipped eleven chapters. Figure B4 draws the cluster with its whole edge census on the record.',
    },
    {
      kind: 'figure',
      caption: 'The circle engine: ch7 with its complete edge census. The eight lesson chips ride the ring with their in-degrees (7.2 is the hub at \u00d74; 7.5\u20137.8 sit at \u00d70 \u2014 the specialist frontier). Incoming bundles from the left: ch4 \u00d74 (Pythagoras \u00d73, Similar Figures \u00d71), ch6 \u00d73, ch3 \u00d71, ch5 \u00d71; the \u00d77 chip on the rim is the within-chapter wiring; outgoing to the right: ch8 \u00d73 and ch9 \u00d71. Sixteen declared edges + four outgoing = twenty edges touching ch7, the densest cluster in the book \u2014 8 lessons, 83,349 words, 16.5% of the book.',
      svg: geo122B4(
        'The circle engine: chapter 7 as a large ring with its eight lessons, incoming dependency bundles from chapters 3, 4, 5 and 6, and outgoing edges to chapters 8 and 9',
        'A large teal ring labelled ch7 The Circle with eight lesson chips (7.1 to 7.8) riding inside it, each marked with its citation count; four feeder boxes on the left (ch3 Triangles times one, ch4 Similarity times four, ch5 Transforms times one, ch6 Polygons times three) send arrows into the ring; two boxes on the right (ch8 Constructions times three, ch9 Areas times one) receive arrows out; an amber chip on the rim counts the seven within-chapter edges; notes list the sixteen declared edges and the twenty total edges touching the chapter.',
      ),
    },
    { kind: 'heading', text: 'The construction discipline: ch8 reaches back' },
    {
      kind: 'para',
      text: 'The eighth chapter is the discipline chapter \u2014 Ruler-and-Compass Constructions \u2014 and its wiring is the map\u2019s most eloquent gesture. 8.1 The Compass-and-Straightedge Discipline cites 1.1 The Undefined Words and the Defined Ones, 1.2 Euclid\u2019s Five Postulates: the Rules of the Game and 1.3 Axioms, Theorems and the Shape of a Proof \u2014 the ch8\u2192ch1 \u00d73 bundle, a reach across seven chapters to stand on the book\u2019s first principles. The tools return to where the axioms live: a construction is a proof made of lines and circles, and its licence is the postulates themselves. The rest of the chapter wires forward \u2014 8.2 Bisectors, Perpendiculars and Standard Triangles cites 3.2, 3.3 Isosceles Triangles and 4.4; 8.3 Tangents and Similar Figures by Construction cites 7.3, 4.1 and 4.3; 8.4 Inscribed, Circumscribed and the Regular Polygons cites 7.2, 7.1 and 6.3. Sixteen declared edges in all, tying ch7\u2019s sixteen \u2014 and both are beaten only by ch10\u2019s seventeen.',
    },
    { kind: 'heading', text: 'The area layer: ch9 \u2192 ch10, the heaviest arc' },
    {
      kind: 'para',
      text: 'The area layer runs ch9 into ch10. Chapter 9, Areas: Heron\u2019s Formula and the Plane Region, is the leanest chapter in the book \u2014 27,014 words across three lessons \u2014 and its reach-backs are a foundations-and-metric mix: 9.1 Areas of Rectangles, Parallelograms and Triangles cites 1.1, 1.2, 4.4 and 6.1; 9.2 Heron\u2019s Formula, Derived cites 4.4, 6.1 and 9.1; 9.3 Sectors, Segments and Combinations of Figures cites 9.1, 9.2 and 7.2. The bundles read ch9\u2192ch1 \u00d72, ch9\u2192ch4 \u00d72, ch9\u2192ch6 \u00d72, ch9\u2192ch7 \u00d71 and three self-edges \u2014 the lightest wiring of any multi-lesson chapter, because area is a terminal operation: it consumes geometry and produces numbers.',
    },
    {
      kind: 'para',
      text: 'Chapter 10, Surface Areas and Volumes, is the map\u2019s hungriest chapter: seventeen declared edges, the heaviest out-degree in the book. Nine stay inside \u2014 the whole chapter stands on 10.1 Cross-Sections and Solids of Revolution, cited by all four of its siblings \u2014 and the rest reach back \u00d73 into ch4 (10.1, 10.2 and 10.3 all cite 4.4), \u00d71 into ch8 (10.1 cites 8.3\u2019s similar figures by construction), and \u00d74 into ch9: 10.1 cites both 9.1 and 9.3, 10.2 cites 9.1, 10.3 cites 9.3 \u2014 the heaviest single cross-chapter feed on the map, drawn as the fattest amber arrow in Figure B1. The reading is the moral of the whole layer: solids are areas, stacked and revolved. When the volumes chapter needs its formulae, it does not reach for new axioms; it sends for the plane regions it already owns.',
    },
    { kind: 'heading', text: 'The postulate epilogue: ch11 comes home' },
    {
      kind: 'para',
      text: 'The last corridor is the homecoming. Chapter 11, Proof, the Postulates and the Non-Euclidean Door, declares nine edges and not one points forward: 11.1 Equivalent Forms of the Parallel Postulate cites 1.3, 2.2 Parallel Lines and the Fifth Postulate and 2.4 Angle Sum of a Triangle and Its Consequences; 11.2 Hilbert\u2019s Axioms: the Full Rulebook cites 1.2, 1.3 and 2.2; 11.3 The Non-Euclidean Door: when Parallel Lines Misbehave cites 2.2, 10.1 Cross-Sections and Solids of Revolution and 10.5 Relation in Half Angle of Cone and Solid Angle at the Vertex. The bundles read ch11\u2192ch1 \u00d73, ch11\u2192ch2 \u00d74, ch11\u2192ch10 \u00d72 \u2014 with zero self-edges and, uniquely, zero incoming: nothing in chapters 1 through 10 cites a chapter 11 lesson. The postulate story ends the book by walking back to its beginning \u2014 the orange arcs of Figure B1 sweeping over the top and under the bottom of the whole map are this chapter\u2019s arms, reaching home. And the deepest chain in the book ends here too: twenty-four lessons from 1.1 to 11.3, the postulate-to-volume arc in one line (the exercises walk it).',
    },
    {
      kind: 'table',
      caption: 'The eight spines of the map, with their load-bearing lessons named by title and their declared edge bundles (matrix entries).',
      head: ['spine', 'chapters', 'load-bearing lessons (by title)', 'declared edges'],
      rows: [
        ['the congruence spine', 'ch1 \u2192 ch2 \u2192 ch3', 'Incidence (1.4, cited \u00d74); Angle Sum of a Triangle (2.4); The Congruence Criteria (3.2, cited \u00d712 \u2014 the book\u2019s most-cited lesson)', 'ch2\u2192ch1 \u00d74 \u00b7 ch3\u2192ch2 \u00d71 \u00b7 ch3 self \u00d710'],
        ['the similarity spine', 'ch3 \u2192 ch4', 'Similar Figures (4.1, \u00d76); The Basic Proportionality Theorem (4.2, \u00d74); Pythagoras Proved (4.4, \u00d710)', 'ch4\u2192ch3 \u00d74 \u00b7 ch4 self \u00d76'],
        ['the transformation bypass', 'ch5', 'The Rigid Motions (5.1, \u00d74); Dilations, Scale Factors and Similarity Re-Read (5.4 \u2014 the widest fan, 6 declared)', 'ch5\u2192ch3 \u00d72 \u00b7 ch5\u2192ch4 \u00d74 \u00b7 ch5 self \u00d75 \u00b7 2 cross-book'],
        ['the quadrilateral branch', 'ch6', 'Parallelograms and Their Family Tree (6.1, \u00d74); The Midpoint Theorem and the Trapezium (6.2)', 'ch6\u2192ch3 \u00d72 \u00b7 ch6\u2192ch4 \u00d71 \u00b7 ch6\u2192ch5 \u00d73 \u00b7 ch6 self \u00d71 \u00b7 1 cross-book'],
        ['the circle engine', 'ch7', 'Angles in a Circle (7.2, \u00d74); Chords and Arcs (7.1, \u00d73); Tangents and the Alternate Segment Theorem (7.3, \u00d73)', 'from ch3 \u00d71 \u00b7 from ch4 \u00d74 \u00b7 from ch5 \u00d71 \u00b7 from ch6 \u00d73 \u00b7 ch7 self \u00d77 \u00b7 out to ch8 \u00d73, ch9 \u00d71'],
        ['the construction discipline', 'ch8', 'The Compass-and-Straightedge Discipline (8.1) reaching back to 1.1, 1.2, 1.3 \u2014 the tools return to first principles', 'ch8\u2192ch1 \u00d73 \u00b7 ch8\u2192ch3 \u00d73 \u00b7 ch8\u2192ch4 \u00d73 \u00b7 ch8\u2192ch6 \u00d71 \u00b7 ch8\u2192ch7 \u00d73 \u00b7 ch8 self \u00d73'],
        ['the area layer', 'ch9 \u2192 ch10', 'Areas of Rectangles, Parallelograms and Triangles (9.1, \u00d74); Cross-Sections and Solids of Revolution (10.1, \u00d75); Pythagoras Proved (4.4, cited by 10.1\u201310.3)', 'ch9\u2192ch1 \u00d72 \u00b7 ch9\u2192ch4 \u00d72 \u00b7 ch9\u2192ch6 \u00d72 \u00b7 ch9\u2192ch7 \u00d71 \u00b7 ch9 self \u00d73 \u00b7 ch10\u2192ch4 \u00d73 \u00b7 ch10\u2192ch8 \u00d71 \u00b7 ch10\u2192ch9 \u00d74 \u00b7 ch10 self \u00d79'],
        ['the postulate epilogue', 'ch11', 'Parallel Lines and the Fifth Postulate (2.2, cited \u00d75); Euclid\u2019s Five Postulates (1.2, \u00d75); Axioms, Theorems and the Shape of a Proof (1.3, \u00d74)', 'ch11\u2192ch1 \u00d73 \u00b7 ch11\u2192ch2 \u00d74 \u00b7 ch11\u2192ch10 \u00d72 \u00b7 ch11 self \u00d70 \u00b7 in-degree 0 (the terminal chapter)'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 4. the synthesis census — the counts as a teaching instrument    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The synthesis census: what the counts say' },
    {
      kind: 'para',
      text: 'A map needs a gazetteer. The census table below is the book\u2019s: for each of the eleven chapters, its lesson count, its words, its terms, its formula cards, its quiz items and its exercise questions \u2014 every number recomputed from the shipped exports, none of them estimated. Read it as a teaching instrument, not a scoreboard. The lesson column tells you where the book spends its chapters: three on areas, three on the postulate story, eight \u2014 eight! \u2014 on the circle. The words column tells you where the book spends its prose: chapter 7 alone carries 83,349 of the book\u2019s 504,127 words. The right-hand columns tell you the house discipline held to the last page: every chapter ships exactly fifteen exercises per lesson and five quiz items per lesson, so the columns are just the lesson column in arithmetic disguise.',
    },
    {
      kind: 'table',
      caption: 'The synthesis census \u2014 the eleven chapters of the geometry book, every count computed from the shipped ch.1\u201311 exports (the whole-book totals: 48 lessons, 504,127 words, 523 terms, 259 formula cards, 240 quiz items, 720 exercises).',
      head: ['chapter', 'lessons', 'words', 'terms', 'formula cards', 'quiz items', 'exercises'],
      rows: [
        ['ch1 Points, Lines and Planes', '4', '35,791', '44', '20', '20', '60'],
        ['ch2 Angles, Parallel Lines, Transversal', '4', '38,983', '45', '21', '20', '60'],
        ['ch3 Triangles: Congruence and Proof', '6', '63,039', '75', '32', '30', '90'],
        ['ch4 Similarity: the Geometry of Proportion', '4', '44,193', '42', '20', '20', '60'],
        ['ch5 Transformations and Symmetry', '4', '44,238', '52', '20', '20', '60'],
        ['ch6 Quadrilaterals and Polygons', '3', '29,004', '34', '15', '15', '45'],
        ['ch7 The Circle: Chords, Angles, Tangents', '8', '83,349', '81', '38', '40', '120'],
        ['ch8 Ruler-and-Compass Constructions', '4', '43,296', '41', '20', '20', '60'],
        ['ch9 Areas: Heron\u2019s Formula', '3', '27,014', '33', '21', '15', '45'],
        ['ch10 Surface Areas and Volumes', '5', '54,007', '52', '34', '25', '75'],
        ['ch11 Proof, Postulates, Non-Euclidean', '3', '41,213', '24', '18', '15', '45'],
      ],
    },
    {
      kind: 'para',
      text: 'Three readings of the table earn their keep. First, the engine room: chapter 7 is the largest chapter on every axis \u2014 lessons (8), words (83,349), terms (81), formula cards (38), quiz items (40) and exercises (120) \u2014 and Figure B5 shows how far ahead of the field it runs, with the book\u2019s mean chapter (45,830 words) drawn for scale. Second, the lean finishers: the three-lesson chapters (ch6, ch9, ch11) are the book\u2019s compact units, and ch9\u2019s 27,014 words make it the leanest chapter of all \u2014 area consumes geometry and produces numbers. Third, the per-lesson means, which the table hides and Equation (12.7) exposes: the average lesson runs 10,502.6 words, but ch11\u2019s lessons are the wordiest in the book (41,213 \u00f7 3 = 13,737.7 words each \u2014 the postulate story does not come cheap) while ch1\u2019s are the leanest (35,791 \u00f7 4 = 8,947.8 \u2014 axioms are shorter than their consequences).',
    },
    {
      kind: 'figure',
      caption: 'The synthesis census in one chart: words per chapter as horizontal bars (teal), with chapter 7 \u2014 the engine room \u2014 highlighted in amber at 83,349 words, 16.5% of the book. The dashed line is the mean chapter at 45,830 words (504,127 \u00f7 11). The bars bunch in the 27,000\u201354,000 band; only ch3 (63,039) and ch7 (83,349) break out \u2014 the two chapters where the book\u2019s proof-craft is taught for its own sake.',
      svg: geo122B5(
        'The synthesis census: horizontal bar chart of words per chapter, chapter 7 highlighted as the engine room, with the mean chapter marked',
        'Eleven horizontal teal bars for chapters one to eleven with their word counts as chips at the bar ends (35,791 up to 83,349); the chapter 7 bar is amber and labelled the engine room; a dashed vertical line marks the mean of 45,830 words; chapter labels on the left carry lesson counts; notes state that every chapter ships exactly fifteen exercises and five quiz items per lesson.',
      ),
    },
    {
      kind: 'equation',
      latex: '\\frac{720}{48} = 15, \\qquad \\frac{240}{48} = 5, \\qquad \\frac{504\\,127}{48} = 10\\,502.6 \\tag{12.7}',
      note: 'The house density law. Every lesson in the book ships exactly 15 exercise questions and 5 quiz items \u2014 the exercise and quiz columns of the census are the lesson column times 15 and times 5 \u2014 and the mean lesson runs 10,502.6 words. The extremes: ch11\u2019s lessons average 13,737.7 words each (the wordiest), ch1\u2019s 8,947.8 (the leanest); ch7\u2019s eight lessons average 10,418.6, almost exactly the book mean.',
    },
    {
      kind: 'para',
      text: 'Behind the map sits its source code: the chapter prerequisite matrix, printed in full below. Row r is a chapter\u2019s shopping list \u2014 the row sums (the out-degrees) are the prerequisite edges its lessons declare, with ch10 the hungriest at 17. Column c is a chapter\u2019s resum\u00e9 \u2014 the column sums (the in-degrees) are the citations its lessons receive, with ch4 the most-cited chapter at 23 and ch11 the never-cited at 0. The diagonal is the self-wiring: ch3\u2019s 10 is the deepest in the book, ch11\u2019s 0 the sign of a chapter that never looks at itself. Every arrow in Figure B1 is one non-zero entry of this table; the derivation below compresses the whole census out of it.',
    },
    {
      kind: 'table',
      caption: 'The chapter prerequisite matrix in full \u2014 row = the citing chapter, column = the cited chapter, entry = the number of prerequisite edges (the diagonal counts within-chapter edges; the final column is each chapter\u2019s out-degree).',
      head: ['cites \\ ch', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10', 'ch11', 'out'],
      rows: [
        ['ch1', '6', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '6'],
        ['ch2', '4', '6', '0', '0', '0', '0', '0', '0', '0', '0', '0', '10'],
        ['ch3', '0', '1', '10', '0', '0', '0', '0', '0', '0', '0', '0', '11'],
        ['ch4', '0', '0', '4', '6', '0', '0', '0', '0', '0', '0', '0', '10'],
        ['ch5', '0', '0', '2', '4', '5', '0', '0', '0', '0', '0', '0', '11'],
        ['ch6', '0', '0', '2', '1', '3', '1', '0', '0', '0', '0', '0', '7'],
        ['ch7', '0', '0', '1', '4', '1', '3', '7', '0', '0', '0', '0', '16'],
        ['ch8', '3', '0', '3', '3', '0', '1', '3', '3', '0', '0', '0', '16'],
        ['ch9', '2', '0', '0', '2', '0', '2', '1', '0', '3', '0', '0', '10'],
        ['ch10', '0', '0', '0', '3', '0', '0', '0', '1', '4', '9', '0', '17'],
        ['ch11', '3', '4', '0', '0', '0', '0', '0', '0', '0', '2', '0', '9'],
      ],
    },
    {
      kind: 'derivation',
      title: 'The edge census from the matrix',
      statement: 'Claim: the chapter prerequisite matrix alone reproduces the whole edge census of Equation (12.5) \u2014 the within-chapter, cross-chapter and cross-book splits follow from two row sums and a subtraction.',
      steps: [
        {
          label: 'Sum the diagonal (within-chapter edges)',
          formula: '6+6+10+6+5+1+7+3+3+9+0 = 56',
          explanation: 'Each diagonal entry counts the prerequisite edges that stay inside one chapter: ch1 6, ch2 6, ch3 10, ch4 6, ch5 5, ch6 1, ch7 7, ch8 3, ch9 3, ch10 9, ch11 0. The triangles chapter is the most self-referential in the book at ten; the postulate chapter, alone, never cites itself.',
        },
        {
          label: 'Sum every in-book entry',
          formula: '\\sum_{i,j} m_{ij} = 123',
          explanation: 'Adding all 121 entries \u2014 equivalently adding the row totals 6+10+11+10+11+7+16+16+10+17+9 \u2014 counts every prerequisite declaration whose target lesson lives inside the geometry book: 123 edges.',
        },
        {
          label: 'Subtract',
          formula: '123 - 56 = 67',
          explanation: 'The off-diagonal entries are exactly the cross-chapter edges: a lesson citing a lesson of a different, earlier chapter. Sixty-seven of them \u2014 the teal arrows of Figure B1.',
        },
        {
          label: 'Count the departures',
          formula: '126 - 123 = 3',
          explanation: 'The census counted 126 declared prerequisite edges in total; three of their targets are ids that live outside the geometry book \u2014 the two ferried by 5.1 (fm-angles-and-their-measurement from Foundation Mathematics, al-the-coordinate-plane-and-linear-graphs from Elementary Algebra) and the one by 6.3 (fm-triangles-and-the-angle-sum).',
        },
      ],
      result: '56 + 67 + 3 = 126 \u2014 the split of Equation (12.5) is not a fact to memorize but a pair of row sums and one subtraction, reproducible from the matrix at any time (Figure B6 draws the three departures).',
    },
    {
      kind: 'para',
      text: 'The three departing edges deserve their own picture, because they are the map\u2019s honesty. A dependency graph that pretends its island is the world has lied by omission: the rigid motions of chapter 5 arrive with an angle-measurement habit formed in Foundation Mathematics and a coordinate habit formed in Elementary Algebra, and the polygon angle sums of 6.3 lean on the triangle angle sum the reader met there. Twenty-three of the book\u2019s twenty-five mathematical habits are home-grown; the last two arrive by ferry \u2014 and the map draws the ferry routes.',
    },
    {
      kind: 'figure',
      caption: 'The three edges that leave the book: 5.1 The Rigid Motions cites fm-angles-and-their-measurement (Foundation Mathematics) and al-the-coordinate-plane-and-linear-graphs (Elementary Algebra); 6.3 Polygons cites fm-triangles-and-the-angle-sum (Foundation Mathematics). Dashed orange arrows \u2014 the only edges on the map whose target ids live outside the geometry book. 126 = 123 in-book + 3 cross-book: no book is an island.',
      svg: geo122B6(
        'The three cross-book prerequisite edges: from geometry lessons 5.1 and 6.3 to Foundation Mathematics and Elementary Algebra',
        'A teal panel on the left represents the geometry book with 48 lessons, 11 chapters and 123 in-book edges, containing chips for lessons 5.1 The Rigid Motions and 6.3 Polygons; two island boxes on the right represent Foundation Mathematics (holding fm-angles-and-their-measurement and fm-triangles-and-the-angle-sum) and Elementary Algebra (holding al-the-coordinate-plane-and-linear-graphs); three dashed orange arrows ferry from the geometry lessons to the islands.',
      ),
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The census as an exam register',
      text: 'Synthesis lessons are examined as reading questions, and every costume reduces to five moves. (1) Matrix reads: a row is a chapter\u2019s declared prerequisites (out-degree; ch10\u2019s 17 is the heaviest), a column is its received citations (in-degree; ch4\u2019s 23 is the most, ch11\u2019s 0 the unique zero) \u2014 do not transpose them. (2) Census arithmetic: 720 \u00f7 48 = 15 exercises and 240 \u00f7 48 = 5 quiz items per lesson, exactly, in every chapter; 504,127 \u00f7 48 = 10,502.6 mean words. (3) The landmark facts: ch3 carries the deepest self-wiring (10); the heaviest cross-chapter feed is ch10\u2192ch9 \u00d74 (with ch7\u2192ch4 \u00d74 and ch11\u2192ch2 \u00d74 tying it, but only ch10\u2192ch9 is a chapter\u2019s heaviest single dependency); ch11 reaches home \u2014 ch1 \u00d73 and ch2 \u00d74 with nothing citing it; Euclid\u2019s Book I runs 23 definitions, 5 postulates, 5 common notions, 48 propositions with I.47\u2013I.48 at the top. (4) The split: 126 = 56 + 67 + 3, derived not memorized. (5) The traps: calling ch7 the most self-referential chapter (it is the largest and the most-cited cluster, but ch3 owns the self-title at 10 vs 7); forgetting the 3 cross-book edges when reconciling 123 against 126; reading \u00d7N chips as lesson counts rather than edge counts. Run the witness check before trusting any answer: the matrix row for ch11 must sum to 9.',
    },

    /* -------------------------------------------------------------- */
    /* 5. using the map — the revision protocol and the diagnostic      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Using the map: the revision protocol' },
    {
      kind: 'para',
      text: 'A map is only as good as the journeys it saves. The theorem map earns its keep twice: as a REVISION instrument before an examination, and as a DIAGNOSTIC instrument when a problem will not move. The revision use comes first. Find your chapter on the map; read its row of the matrix (what it declares it needs); walk those chapters\u2019 rows in turn, backwards, until the walk closes at ch1; revise in the reverse of walking order \u2014 foundations first \u2014 and the material will re-assemble in the order it was built. The diagnostic use is sharper. A stuck problem is almost never stuck where it stands: it is stuck one or two arrows back, in a prerequisite the solver cannot actually run. Locate the problem\u2019s chapter, walk ITS prerequisites backwards, and test at each stop \u2014 the first lesson you cannot pass is the real location of the blockage, whatever the worksheet says.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Find the chapter: place the problem\u2019s topic on the map \u2014 a circle angle chase lives in ch7, a frustum volume in ch10, a proof about parallels in ch2 or ch11.',
        'Read the row: the chapter\u2019s matrix row names what its lessons declare \u2014 ch10\u2019s row reads ch4 \u00d73, ch8 \u00d71, ch9 \u00d74, self \u00d79, so a solids problem stands on similarity, constructions and above all areas.',
        'Walk backwards: follow the arrows against their direction through the prerequisite chapters, collecting lessons until the walk closes \u2014 the transitive closure is the problem\u2019s true territory.',
        'Rank by recurrence: the lessons that appear at several levels of the walk (4.4 Pythagoras, 3.2 The Congruence Criteria, 9.1 Areas) are the load-bearing ones \u2014 revise those first and hardest.',
        'Test at the direct prerequisites: attempt one exercise from each directly cited lesson; every pass retires an arrow, and when the direct four (or two, or six) are green, the original problem is no longer stuck \u2014 it is merely work.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The map\u2019s honest limits',
      text: 'Three cautions keep the instrument honest. First, the map records DECLARED prerequisites \u2014 what each lesson\u2019s author formally requires \u2014 not every implicit dependence; a reader who never opens 3.4 Inequalities in a Triangle can still formally satisfy every arrow into chapter 4, though the craft will feel thin. Second, chapter-level bundling hides lesson-level structure: the ch10\u2192ch9 \u00d74 arrow is four specific citations (10.1\u21929.1, 10.1\u21929.3, 10.2\u21929.1, 10.3\u21929.3), and which one matters depends on the problem. Third, citation count is not importance: 3.6 Stewart\u2019s Theorem and the Median Relation carries zero citations and is no orphan \u2014 it is a specialist tool, cited by no lesson of the shipped chapters yet fully proved; the map measures traffic, not value. Use the map to plan revision, never to rank lessons.',
    },
    {
      kind: 'example',
      title: 'Illustration \u2014 the diagnostic walk: a problem stuck in 10.3',
      steps: [
        'Start at the stuck lesson: 10.3 Pyramids, Cones and Frustums declares four prerequisites \u2014 10.1 Cross-Sections and Solids of Revolution, 10.2 Prisms and Cylinders, 4.4 Pythagoras Proved and 9.3 Sectors, Segments and Combinations of Figures.',
        'Take the first level down: 10.1 needs 9.3, 9.1, 8.3 and 4.4; 10.2 needs 10.1, 9.1 and 4.4; 4.4 needs 4.1, 4.2 and 4.3; 9.3 needs 9.1, 9.2 and 7.2.',
        'Now watch the hubs accumulate: 4.4 was on the list from the start and returns via 10.1, 10.2, 9.1 and 9.2; 9.1 Areas returns via 10.1, 10.2, 9.2 and 9.3; 3.2 The Congruence Criteria arrives deep in the walk and never leaves it.',
        'Close the transitive closure: the backwards walk reaches 31 of the book\u2019s 48 lessons \u2014 64.6% of the book stands underneath one cone problem.',
        'So order the revision: the four direct prerequisites first (an hour each), then the recurring hubs by how often the walk re-encounters them \u2014 4.4, 9.1, 3.2 \u2014 then the remainder only as the exercises demand it.',
        'Hence the verdict: a problem stuck in 10.3 is rarely a solids problem; it is a Pythagoras-or-areas problem wearing a cone \u2014 and the map said so in four arrows.',
      ],
      answer: 'direct set {10.1, 10.2, 4.4, 9.3}; transitive closure 31 of 48 lessons (64.6% of the book); revision order \u2014 the four direct prerequisites, then the recurring hubs 4.4 Pythagoras Proved, 9.1 Areas and 3.2 The Congruence Criteria, then the rest on demand.',
    },
    {
      kind: 'para',
      text: 'The protocol generalizes, and the deepest walks make the point vivid. The longest backward chain in the book runs twenty-four lessons \u2014 from 1.1 The Undefined Words and the Defined Ones through 1.2, 1.3, 1.4, 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 4.1, 4.2, 4.3, 4.4, 7.1, 7.2, 7.3, 8.3, 10.1, 10.2, 10.3, 10.4, 10.5, and finally 11.3 The Non-Euclidean Door: when Parallel Lines Misbehave. A reader standing at the non-Euclidean door is standing on a tower of twenty-three earlier lessons \u2014 the postulate-to-volume arc in a single line. That is the map\u2019s last and largest lesson: depth is real, it is measurable, and it is exactly what the exercises below ask you to measure.',
    },

    /* -------------------------------------------------------------- */
    /* terms                                                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'theorem map', def: 'The book\u2019s prerequisite declarations drawn as one directed graph: nodes are lessons (bundled by chapter into discs), arrows run from each prerequisite to the lesson that needs it. This book\u2019s map has 11 bundled nodes and 126 edges \u2014 56 within-chapter, 67 cross-chapter and 3 cross-book \u2014 and every position, size and weight in the flagship figure is computed from the chapter matrix, never sketched.' },
        { term: 'dependency graph', def: 'Any directed graph whose arrows mean \u2018is required for\u2019: read backwards it is a map of debts, read forwards a flow of knowledge. Ours is acyclic by the forward-flow law (no lesson cites a later lesson), so it can be layered \u2014 x by chapter, y by barycenter \u2014 with every arrow flowing left to right, postulates to volumes.' },
        { term: 'prerequisite edge', def: 'One declaration: lesson L lists lesson P among the lessons a reader must already command. The book\u2019s 48 lessons declare 126 of them; the edge is the atom of the census, the unit the matrix counts and the map draws.' },
        { term: 'within-chapter edge (self-edge)', def: 'A prerequisite edge whose two ends live in the same chapter \u2014 the diagonal of the matrix, drawn as an amber corner chip. Fifty-six in the book; ch3\u2019s ten is the deepest self-wiring, ch11\u2019s zero the mark of a chapter that never cites itself.' },
        { term: 'cross-chapter edge', def: 'A prerequisite edge from a lesson of one chapter to a lesson of an earlier chapter \u2014 the off-diagonal entries, the teal arrows. Sixty-seven in the book; the heaviest is the ch10\u2192ch9 feed at \u00d74, with ch7\u2192ch4 and ch11\u2192ch2 tying it; every one points forward in book order.' },
        { term: 'cross-book edge', def: 'A declared prerequisite whose target id lives in another book of the library \u2014 exactly three: 5.1 cites Foundation Mathematics\u2019 fm-angles-and-their-measurement and Elementary Algebra\u2019s al-the-coordinate-plane-and-linear-graphs, and 6.3 cites Foundation Mathematics\u2019 fm-triangles-and-the-angle-sum. The map\u2019s only departures; no book is an island.' },
        { term: 'spine', def: 'A corridor of the map: a bundle of chapters feeding forward along one theme. The book has eight \u2014 the congruence spine (ch1\u2192ch2\u2192ch3), the similarity spine (ch3\u2192ch4), the transformation bypass (ch5), the quadrilateral branch (ch6), the circle engine (ch7), the construction discipline (ch8), the area layer (ch9\u2192ch10) and the postulate epilogue (ch11) \u2014 and together they tile the map\u2019s whole arrow stock.' },
        { term: 'in-degree and out-degree (citation counts)', def: 'For a chapter or lesson: out-degree is the prerequisite count it declares (its shopping list \u2014 ch10 the heaviest chapter at 17, 5.4 the widest lesson fan at 6); in-degree is the citations it receives (its resum\u00e9 \u2014 3.2 The Congruence Criteria the most-cited lesson at 12, ch4 the most-cited chapter at 23, ch11 the unique chapter at 0). The matrix\u2019s row sums and column sums, respectively.' },
        { term: 'the synthesis census', def: 'The computed inventory of the shipped book: 48 lessons, 11 complete chapters, 504,127 words, 523 terms, 259 formula cards, 240 quiz items, 720 exercises and 126 prerequisite edges, with the full per-chapter table and the 11\u00d711 matrix recomputable from the exports at any time \u2014 the gazetteer behind every figure and count in this lesson.' },
        { term: 'layered DAG', def: 'A directed acyclic graph drawn in tiers so that every arrow advances in one direction. The theorem map layers by chapter (x) and citation barycenter (y); Euclid\u2019s Book I is the precedent \u2014 23 definitions, 5 postulates, 5 common notions feeding 48 propositions in an order that is a topological sort of their dependencies, with the Pythagoras pair I.47\u2013I.48 at the top.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards — the map's pocket census                         */
    /* -------------------------------------------------------------- */
    { kind: 'formula', name: 'The edge reconciliation', latex: '126 = 56 + 67 + 3', note: 'Total declared prerequisite edges = within-chapter + cross-chapter + the three cross-book ferries (5.1 → Foundation Mathematics and Elementary Algebra; 6.3 → Foundation Mathematics). Run this witness check before trusting any census answer.' },
    { kind: 'formula', name: 'The per-lesson discipline', latex: '720 \\div 48 = 15, \\qquad 240 \\div 48 = 5', note: 'Every chapter of this book ships exactly 15 exercise questions and exactly 5 quiz items per lesson — the census divides evenly, and a remainder here would mean a lesson was counted twice or a set was left half-written.' },
    { kind: 'formula', name: 'The Euclid precedent census', latex: '23 + 5 + 5 + 48 = 81', note: 'Book I of the Elements: 23 definitions, 5 postulates, 5 common notions, then 48 propositions ordered as a topological sort of their dependencies — I.47 and I.48, the Pythagoras pair, stand at the top of the ladder.' },
    { kind: 'formula', name: 'The most-cited chapter', latex: '\\sum_{r=1}^{11} M[r][4] = 6+4+1+4+3+2+3 = 23', note: 'Chapter 4 (similarity and Pythagoras) receives 23 prerequisite citations — the book\u2019s busiest destination. The column sum of the matrix\u2019s ch4 column; no other column reaches 20.' },
    { kind: 'formula', name: 'The heaviest cross-arrows', latex: 'M[10][9] = M[7][4] = M[11][2] = 4', note: 'A three-way tie for the heaviest weight any cross-chapter arrow carries: the solids lean on the areas, the circle engine leans on similarity, and the postulate epilogue leans on the parallel-lines chapter.' },
    { kind: 'formula', name: 'The barycenter of the circle engine', latex: '\\bar{c}_{ch7} = \\frac{1\\cdot 3 + 4\\cdot 4 + 1\\cdot 5 + 3\\cdot 6 + 7\\cdot 7}{16} = \\frac{91}{16} = 5.6875', note: 'The mean cited chapter of ch7\u2019s sixteen declared edges: the circle engine\u2019s centre of mass sits between ch5 and ch6 — it draws on the whole middle book, not on any single supplier.' },

    /* -------------------------------------------------------------- */
    /* exercises (15 — L1×2, L2×2, L3×3, L4×3, L5×3, L6×2)             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Working with the theorem map',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'On the theorem map, what exactly does a NODE represent, and what does an ARROW represent?',
              solution: [
                'Recall the two definitions of the census.',
                'Now, a node is one LESSON of the book — 48 nodes in all, grouped into the eleven chapter tiers.',
                'So, an arrow is one declared PREREQUISITE: the tail lesson names the head lesson among its prerequisites, meaning "read the head first".',
                'Hence the map is a picture of the book\u2019s 126 reading obligations, one arrow each.',
              ],
              answer: 'A node is a lesson (48 in all); an arrow is a declared prerequisite edge — an instruction to read the cited lesson first (126 arrows in all).',
            },
            {
              q: 'Euclid\u2019s Book I is the map\u2019s precedent. State its four-part census: definitions, postulates, common notions, propositions.',
              solution: [
                'Recall the formula card: 23 + 5 + 5 + 48 = 81.',
                'So, 23 definitions open the book, then 5 postulates and 5 common notions — the unproved inputs.',
                'Then, 48 propositions follow, each proved only from entries before it.',
                'Hence the census: 23 definitions, 5 postulates, 5 common notions, 48 propositions — and the Pythagoras pair I.47\u2013I.48 closes the ladder at its top.',
              ],
              answer: '23 definitions, 5 postulates, 5 common notions, 48 propositions (81 entries; I.47\u2013I.48 at the top of the dependency ladder).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Read the synthesis census table: how many lessons, words, quiz items and exercise questions does the shipped book carry?',
              solution: [
                'Take the TOTAL row of the census table (the computed gazetteer, not a guess).',
                'So, the counts read: 48 lessons across 11 complete chapters.',
                'Now, the word count is 504,127 — half a million words of geometry.',
                'Check, the assessment stock: 240 quiz items and 720 exercise questions.',
                'Hence the census: 48 / 504,127 / 240 / 720.',
              ],
              answer: '48 lessons, 504,127 words, 240 quiz items, 720 exercise questions.',
            },
            {
              q: 'Show that the exercise census divides evenly across the lessons, and state what a remainder would betray.',
              solution: [
                'Take the two census numbers: 720 exercise questions over 48 lessons.',
                'Now, divide: 720 \u00f7 48 = 15 exactly — no remainder.',
                'So, every lesson of the book ships exactly 15 exercise questions (and likewise 240 \u00f7 48 = 5 quiz items).',
                'Hence a remainder in either division would mean the census double-counted a lesson or a set was left half-written — the check catches both bookkeeping sins at once.',
              ],
              answer: '720 \u00f7 48 = 15 exactly (and 240 \u00f7 48 = 5); a remainder would betray a miscount or an incomplete set.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The map carries 126 arrows. Reconcile the total against the matrix: 56 within-chapter, 67 cross-chapter — where do the remaining 3 go, and which lessons declare them?',
              solution: [
                'Take the matrix census: the diagonal sums to 56, the off-diagonal to 67, so the matrix accounts for 123 arrows.',
                'Now, 126 \u2212 123 = 3 arrows never landed in any matrix cell — their target ids live OUTSIDE the geometry book.',
                'So, name the three ferries: 5.1 The Rigid Motions cites Foundation Mathematics\u2019 fm-angles-and-their-measurement and Elementary Algebra\u2019s al-the-coordinate-plane-and-linear-graphs, and 6.3 Polygons cites Foundation Mathematics\u2019 fm-triangles-and-the-angle-sum.',
                'Check, Figure B6 draws exactly these three dashed departures.',
                'Hence 126 = 56 + 67 + 3, and no book is an island.',
              ],
              answer: '126 = 56 + 67 + 3: the three cross-book edges are 5.1 \u2192 fm-angles-and-their-measurement, 5.1 \u2192 al-the-coordinate-plane-and-linear-graphs and 6.3 \u2192 fm-triangles-and-the-angle-sum.',
              figures: [
                {
                  caption: 'The edge reconciliation as a balance: 56 within-chapter edges + 67 cross-chapter edges + 3 cross-book ferries = the map\u2019s 126 arrows.',
                  svg: geo122Svg(760, 180, 'Edge reconciliation: 56 + 67 + 3 = 126', 'Four panels: within-chapter 56, cross-chapter 67, cross-book 3, total 126.', [
                    geo122Rect(25, 35, 155, 105, c122.panel, 0.9, c122.teal, 2),
                    geo122Txt(102, 95, '56', 34, c122.ink, 'middle', '700'),
                    geo122Txt(102, 125, 'within-chapter', 11, c122.teal, 'middle', '600'),
                    geo122Txt(197, 100, '+', 26, c122.ink, 'middle', '700'),
                    geo122Rect(215, 35, 155, 105, c122.panel, 0.9, c122.mid, 2),
                    geo122Txt(292, 95, '67', 34, c122.ink, 'middle', '700'),
                    geo122Txt(292, 125, 'cross-chapter', 11, c122.mid, 'middle', '600'),
                    geo122Txt(388, 100, '+', 26, c122.ink, 'middle', '700'),
                    geo122Rect(405, 35, 155, 105, c122.panel2, 0.9, c122.amber, 2),
                    geo122Txt(482, 95, '3', 34, c122.ink, 'middle', '700'),
                    geo122Txt(482, 125, 'cross-book', 11, c122.amber, 'middle', '600'),
                    geo122Txt(578, 100, '=', 26, c122.ink, 'middle', '700'),
                    geo122Rect(596, 35, 140, 105, c122.white, 1, c122.orange, 3),
                    geo122Txt(666, 95, '126', 34, c122.orange, 'middle', '700'),
                    geo122Txt(666, 125, 'total edges', 11, c122.ink, 'middle', '600'),
                  ]),
                },
              ],
            },
            {
              q: 'Read ch7\u2019s matrix row [0, 0, 1, 4, 1, 3, 7, 0, 0, 0, 0]. Compute the chapter\u2019s total out-degree, and name its heaviest single supplier.',
              solution: [
                'Take the row and add the entries: 1 + 4 + 1 + 3 + 7.',
                'Now, 1 + 4 + 1 + 3 + 7 = 16 — sixteen declared prerequisites, the book\u2019s second-heaviest chapter out-degree.',
                'So, the heaviest single entry is the 7 — the within-chapter self-wiring: seven of the eight circle lessons cite a circle sibling.',
                'But, among CROSS-chapter suppliers the heaviest is ch4 with 4 arrows — and all four are the same lesson: Pythagoras (4.4), cited by 7.1, 7.2, 7.3 and 7.5.',
                'Hence out-degree 16; heaviest cross-supplier ch4, carried entirely by Lesson 4.4.',
              ],
              answer: 'Out-degree 16 (1+4+1+3+7); the heaviest cross-chapter supplier is ch4 with 4 arrows — every one of them Lesson 4.4, Pythagoras.',
            },
            {
              q: 'Which chapter receives the most prerequisite citations in the whole book? Compute the column sum from the matrix rows given in the census section and defend the total.',
              solution: [
                'Take the ch4 column of the matrix, entry by entry down the rows: ch1 0, ch2 0, ch3 0, ch4 6 (self), ch5 4, ch6 1, ch7 4, ch8 3, ch9 2, ch10 3, ch11 0.',
                'Now, sum them: 6 + 4 + 1 + 4 + 3 + 2 + 3 = 23.',
                'So, ch4 — similarity and Pythagoras — is the book\u2019s most-cited chapter at 23 inbound arrows.',
                'Check, the nearest rival: ch1\u2019s column sums to 6 + 4 + 3 + 2 = 15, and ch3\u2019s to 1 + 4 + 2 + 2 + 2 + 1 + 3 = 15 — eight behind.',
                'Hence the answer: ch4, in-degree 23, the busiest destination on the map — the price of owning Pythagoras.',
              ],
              answer: 'Chapter 4 (Similarity and Pythagoras), in-degree 6+4+1+4+3+2+3 = 23 — eight ahead of the nearest rivals ch1 and ch3 (15 each).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Walk the prerequisite chain of Lesson 10.3 "Pyramids, Cones and Frustums" backwards ONE full step and list its four direct prerequisites; then say which of the four is the deepest root of the book.',
              solution: [
                'Take 10.3\u2019s declared prerequisites: 10.1 Cross-Sections and Solids of Revolution, 10.2 Prisms and Cylinders, 4.4 Pythagoras, 9.3 Sectors, Segments and Combinations.',
                'So, the direct prerequisite set is {10.1, 10.2, 4.4, 9.3} — two solids lessons, one areas lesson, one similarity lesson.',
                'Now, the deepest root: 4.4 Pythagoras sits in ch4, and ch4\u2019s own lessons cite ch3 (congruence), which cites ch2 (angles), which cites ch1 (the postulates).',
                'But, 10.1, 10.2 and 9.3 THEMSELVES cite 4.4 and ch9\u2019s spine — so every path from 10.3 funnels through ch1\u2019s foundations eventually.',
                'Hence the four direct prerequisites are 10.1, 10.2, 4.4, 9.3; the deepest root beneath them all is the ch1 foundation layer (with 4.4 the busiest single funnel on the walk).',
              ],
              answer: 'Direct prerequisites: 10.1, 10.2, 4.4 (Pythagoras) and 9.3; the deepest root under all four paths is the ch1 foundation layer — Euclid\u2019s rules of the game.',
            },
            {
              q: 'A mini-map has five nodes A, B, C, D, E with arrows A\u2192C, B\u2192C, C\u2192D, B\u2192D, D\u2192E (an arrow X\u2192Y means "Y requires X"). Give a reading order that respects every arrow — a topological sort — and explain why Euclid\u2019s proposition order is exactly this discipline.',
              solution: [
                'Take the arrow stock: A\u2192C, B\u2192C, C\u2192D, B\u2192D, D\u2192E.',
                'Now, find the sources (no inbound arrows): A and B — they may be read first, in either order.',
                'So, after A and B, C\u2019s suppliers (A, B) are done: C becomes readable; then D (needs C and B); then E (needs D).',
                'Hence one valid order is A, B, C, D, E (another is B, A, C, D, E) — every arrow points from an earlier entry to a later one.',
                'But, that IS Euclid\u2019s discipline: Book I\u2019s 48 propositions are ordered so each is proved only from entries before it — a topological sort of the dependency graph, with I.47\u2013I.48 last because nothing sits above them.',
              ],
              answer: 'A, B, C, D, E (or B, A, C, D, E) — every arrow advances; Euclid\u2019s Book I proposition order is the same topological-sort discipline, which is why the Pythagoras pair can close the book.',
            },
            {
              q: 'Complete this out-degree table for three chapters from the matrix, then rank them by total declared prerequisites: ch2 [4,6,0,\u2026], ch8 [3,0,3,3,0,1,3,3,0,0,0], ch10 [0,0,0,3,0,0,0,1,4,9,0].',
              solution: [
                'Take each row and add its entries.',
                'So, ch2: 4 + 6 = 10 declared prerequisites.',
                'Now, ch8: 3 + 3 + 3 + 1 + 3 + 3 = 16.',
                'And, ch10: 3 + 1 + 4 + 9 = 17 — the heaviest out-degree of any chapter in the book.',
                'Hence the ranking: ch10 (17) first, ch8 and ch7 tied second (16 each), ch2 (10) last of the three — the solids chapter shops the widest, exactly as the area-layer spine predicts.',
              ],
              answer: 'ch2 = 10, ch8 = 16, ch10 = 17; ranked ch10 > ch8 = ch7 > ch2 — ch10 carries the book\u2019s heaviest shopping list.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A competitor is stuck on a hard cyclic-quadrilateral problem. Using the map, decide which chapters to revise first, in what order, and justify the order by arrow weights.',
              solution: [
                'Take the problem\u2019s home chapter: ch7, the circle engine.',
                'Now, read ch7\u2019s inbound cross-chapter arrows from the matrix: ch3 \u00d71, ch4 \u00d74, ch5 \u00d71, ch6 \u00d73.',
                'So, rank the suppliers by weight: ch4 (4 arrows, all Pythagoras 4.4), then ch6 (3), then ch3 and ch5 (1 each).',
                'Check, the within-chapter spine too: ch7\u2019s seven self-arrows say the circle theorems build on EACH OTHER — 7.4 Cyclic Quadrilaterals is the problem\u2019s own doorstep, citing 7.1\u20137.3.',
                'Hence the revision order: 7.1\u21927.4 first (the chapter\u2019s own spine), then ch4\u2019s Pythagoras, then ch6\u2019s parallelogram family, then ch3 and ch5 as needed — the map prices every detour.',
              ],
              answer: 'Revise ch7\u2019s own spine (7.1\u20137.4) first, then ch4 (\u00d74, Pythagoras), ch6 (\u00d73), ch3 (\u00d71), ch5 (\u00d71) — arrow weights set the order.',
              figures: [
                {
                  caption: 'Where a stuck circle problem sends you: ch7\u2019s four cross-chapter suppliers with their arrow weights — the revision order reads ch4 (\u00d74), ch6 (\u00d73), ch3 (\u00d71), ch5 (\u00d71).',
                  svg: geo122Svg(760, 300, 'Revision walk for a stuck circle problem', 'Four source chapters on the left with weighted arrows into ch7 on the right; ch4 heaviest at four arrows.', [
                    geo122Rect(40, 30, 170, 44, c122.panel, 0.9, c122.teal, 2),
                    geo122Txt(125, 58, 'ch3 Triangles', 13, c122.ink, 'middle', '700'),
                    geo122Rect(40, 95, 170, 44, c122.panel, 0.9, c122.teal, 2),
                    geo122Txt(125, 123, 'ch4 Similarity', 13, c122.ink, 'middle', '700'),
                    geo122Rect(40, 160, 170, 44, c122.panel, 0.9, c122.teal, 2),
                    geo122Txt(125, 188, 'ch5 Motions', 13, c122.ink, 'middle', '700'),
                    geo122Rect(40, 225, 170, 44, c122.panel, 0.9, c122.teal, 2),
                    geo122Txt(125, 253, 'ch6 Parallelograms', 13, c122.ink, 'middle', '700'),
                    geo122Arrow(212, 52, 552, 150, c122.teal, 2),
                    geo122Arrow(212, 117, 552, 150, c122.mid, 3.2),
                    geo122Arrow(212, 182, 552, 150, c122.teal, 2),
                    geo122Arrow(212, 247, 552, 150, c122.mid, 2.8),
                    geo122Badge(258, 36, '\u00d71', c122.teal),
                    geo122Badge(258, 101, '\u00d74', c122.mid),
                    geo122Badge(258, 166, '\u00d71', c122.teal),
                    geo122Badge(258, 231, '\u00d73', c122.mid),
                    geo122Rect(556, 105, 164, 90, c122.white, 1, c122.orange, 3),
                    geo122Txt(638, 142, 'ch7', 20, c122.orange, 'middle', '700'),
                    geo122Txt(638, 168, 'the circle engine', 11.5, c122.ink, 'middle', '600'),
                    geo122Txt(380, 285, 'revision order: ch7\u2019s own spine, then ch4 (\u00d74), ch6 (\u00d73), ch3 (\u00d71), ch5 (\u00d71)', 11.5, c122.ink, 'middle', '600'),
                  ]),
                },
              ],
            },
            {
              q: 'The circle engine\u2019s "barycenter" is the mean cited chapter of its declared edges. Compute it for ch7 from the row [0, 0, 1, 4, 1, 3, 7, 0, 0, 0, 0] and interpret the position.',
              solution: [
                'Take the row\u2019s nonzero entries as (weight, cited chapter) pairs: (1, ch3), (4, ch4), (1, ch5), (3, ch6), (7, ch7).',
                'Now, the edge total is 1 + 4 + 1 + 3 + 7 = 16, the weights\u2019 sum.',
                'So, the barycenter is (1\u00b73 + 4\u00b74 + 1\u00b75 + 3\u00b76 + 7\u00b77) \u00f7 16 = (3 + 16 + 5 + 18 + 49) \u00f7 16 = 91 \u00f7 16 = 5.6875.',
                'Check, the seven self-arrows at ch7 pull the mean right; the four ch4 arrows pull it left.',
                'Hence \u0109(ch7) = 5.6875 — the circle engine\u2019s centre of mass sits between ch5 and ch6: it draws on the whole middle book rather than leaning on one supplier, exactly what an eight-lesson engine room should do.',
              ],
              answer: '(1\u00b73 + 4\u00b74 + 1\u00b75 + 3\u00b76 + 7\u00b77) \u00f7 16 = 91 \u00f7 16 = 5.6875, between ch5 and ch6 — a broad, well-fed cluster, not a one-supplier satellite.',
            },
            {
              q: 'The census says the book averages 10,502.6 words per lesson. Verify the division, then judge the claim: "ch7 is the engine room because it is the biggest chapter" — does the per-lesson average support calling ch7 the engine room, or is a different statistic doing that work?',
              solution: [
                'Take the census pair: 504,127 words over 48 lessons.',
                'Now, divide: 504,127 \u00f7 48 = 10,502.6458\u2026 \u2248 10,502.6 words per lesson on average.',
                'So, ch7\u2019s own average: 83,349 \u00f7 8 = 10,418.6 per lesson — slightly BELOW the book average.',
                'But, ch3\u2019s average is 63,039 \u00f7 6 = 10,506.5, marginally above it — so per-lesson size does NOT separate ch7 from the pack.',
                'Hence the division verifies (10,502.6), and the "engine room" title is NOT a size-per-lesson claim: it rests on ch7\u2019s totals (8 lessons, 83,349 words, 16 declared edges, 81 terms — all book-leading) and its dense self-wiring. The honest sentence is "the biggest AND the most self-referential major chapter", not "the densest per lesson".',
              ],
              answer: '504,127 \u00f7 48 = 10,502.6 verified; but ch7 averages 10,418.6 per lesson — below the mean — so the engine-room title rides the chapter TOTALS and self-wiring, not per-lesson density.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove that the theorem map is ACYCLIC — that no lesson can transitively cite itself — using the two-level ordering the book maintains.',
              solution: [
                'Take the two orderings the book keeps: chapters are numbered 1..11 and every CROSS-chapter arrow points from a higher-numbered chapter\u2019s lesson to a lower-numbered one (a prerequisite is always in the same or an EARLIER chapter).',
                'Now, suppose a cycle existed: l\u2081 \u2192 l\u2082 \u2192 \u2026 \u2192 l\u2096 \u2192 l\u2081 (each arrow "cites").',
                'So, walk the chapter numbers around the cycle: each arrow keeps the chapter index the same or lowers it, and at least the arrows that change chapters strictly lower it; returning to the start forces the chapter index to be non-increasing all the way round and equal at the end.',
                'But then every arrow of the cycle must be WITHIN one chapter — and within a chapter the lesson numbers 1..n give the same argument: a citation goes to the same or an earlier-numbered lesson, and the cycle closes only if every arrow stays put, which a declared edge (two distinct lessons) never does.',
                'Hence no cycle exists: the map is a DAG, the chapter-then-lesson ordering is a topological sort of it, and no lesson is its own ancestor.',
              ],
              answer: 'Chapter numbers never increase along an arrow, and neither do lesson numbers within a chapter — a cycle would need the indices to return to their start after only non-increasing steps with at least one strict step, impossible; the map is a DAG.',
              figures: [
                {
                  caption: 'Why the map cannot loop: cross-chapter arrows only advance left (to earlier chapters), within-chapter arrows only climb (to earlier lessons) — a backward edge would make a lesson its own ancestor, and the census shows none exist.',
                  svg: geo122Svg(760, 250, 'The acyclicity ladder', 'A chapter axis with a leftward cross-chapter arrow, an upward within-chapter arrow, and a forbidden backward loop crossed out.', [
                    geo122Line(50, 215, 710, 215, c122.ink, 2),
                    geo122Head(710, 215, 1, 0, c122.ink),
                    geo122Txt(90, 235, 'ch1', 11.5, c122.ink, 'middle', '600'),
                    geo122Txt(290, 235, 'ch2', 11.5, c122.ink, 'middle', '600'),
                    geo122Txt(490, 235, 'ch3', 11.5, c122.ink, 'middle', '600'),
                    geo122Txt(690, 235, 'ch4', 11.5, c122.ink, 'middle', '600'),
                    geo122Dot(300, 140, c122.mid, 4.5),
                    geo122Txt(300, 126, '2.2', 11.5, c122.ink, 'middle', '600'),
                    geo122Dot(500, 175, c122.mid, 4.5),
                    geo122Txt(517, 175, '3.4', 11.5, c122.ink, 'start', '600'),
                    geo122Arrow(288, 143, 512, 172, c122.mid, 2.4),
                    geo122Txt(400, 143, 'cross-chapter: always earlier', 11.5, c122.mid, 'middle', '600'),
                    geo122Dot(560, 90, c122.teal, 4.5),
                    geo122Txt(577, 90, '3.3', 11.5, c122.ink, 'start', '600'),
                    geo122Dot(560, 180, c122.teal, 4.5),
                    geo122Txt(577, 180, '3.1', 11.5, c122.ink, 'start', '600'),
                    geo122Arrow(560, 168, 560, 103, c122.teal, 2.4),
                    geo122Txt(640, 137, 'within-chapter: always up', 11.5, c122.teal, 'middle', '600'),
                    geo122Path('M 120 60 C 260 20, 480 30, 620 65', c122.red, 2.4, '6 5'),
                    geo122Arrow(620, 65, 668, 96, c122.red, 2.4, '6 5'),
                    geo122Line(96, 44, 152, 92, c122.red, 3),
                    geo122Line(152, 44, 96, 92, c122.red, 3),
                    geo122Txt(370, 80, 'a backward edge (forbidden \u2014 none exist on the map)', 11.5, c122.red, 'middle', '600'),
                  ]),
                },
              ],
            },
            {
              q: 'Three NEW lessons are proposed: (a) a transformation lemma proving every rotation preserves angle sums; (b) a corollary giving the volume of a spherical cap from the sphere\u2019s volume; (c) a historical remark on Hilbert\u2019s completeness axiom. Assign each to its chapter and spine on the map, declare its natural prerequisites, and justify each placement.',
              solution: [
                'Take lesson (a), the rotation-preserves-angle-sums lemma: rotations are the subject of ch5 (The Rigid Motions), and angle sums belong to ch2 — so it is a ch5 lesson.',
                'So, its prerequisites: 5.1 and 5.2 (the motion and composition lessons) plus 2.4 (Angle Sum of a Triangle and Its Consequences) — the transformation bypass citing the congruence spine\u2019s base.',
                'Now, lesson (b), the spherical-cap volume corollary: sphere volumes live in ch10 (10.4 Spheres, Hemispheres and Combinations of Solids), so it extends 10.4 — prerequisites 10.4 and 10.3 (the cone/pyramid frustum machinery it computes with).',
                'And, lesson (c), the Hilbert completeness remark: ch11 is the postulate story\u2019s home (11.2 Hilbert\u2019s Axioms: the Full Rulebook cites it directly), so it is a ch11 remark with prerequisite 11.2 alone.',
                'Hence the placements: (a) \u2192 ch5, transformation bypass, prereqs {5.1, 5.2, 2.4}; (b) \u2192 ch10, the area layer\u2019s summit, prereqs {10.4, 10.3}; (c) \u2192 ch11, the postulate epilogue, prereq {11.2} — each arrow lands in an earlier chapter, so the map stays a DAG.',
              ],
              answer: '(a) ch5 (transformation bypass), prereqs 5.1, 5.2, 2.4; (b) ch10 (area layer summit), prereqs 10.4, 10.3; (c) ch11 (postulate epilogue), prereq 11.2 — all arrows point earlier, the DAG is preserved.',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* closing — the door this lesson opens                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The map ends at a doorstep',
      text: 'One page, one drawing, the whole book: forty-eight lessons and one hundred twenty-six reading obligations, ordered so nothing is asked before it is earned. But the map has a last property no census table shows — it points OUTWARD. The same figure that maps triangles, circles and solids also shows where geometry goes next: the three cross-book ferries of Figure B6 run to Foundation Mathematics and Elementary Algebra, and the very next lesson of this book steps through a different door entirely. In 1637 a French mathematician published an essay in which figures acquired addresses — and every theorem on this page learned to speak algebra. That lesson is the doorstep, and the book\u2019s last.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [2,4,1,3,0] — PINNED, exact 24130)                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'In the theorem map of Figure B1, what exactly do the eleven discs and the arrows between them represent?',
          options: [
            'the discs are the book\u2019s 48 lessons, one per lesson; the arrows join consecutive lessons inside each chapter',
            'the discs are the eleven chapters, sized by word count; the arrows show which chapter was written first',
            'the discs are the eleven chapters, sized by lesson count; each arrow bundles the prerequisite edges from one chapter\u2019s lessons into an earlier chapter\u2019s lessons, its weight the number of such citations',
            'the discs are the book\u2019s eight spines; the arrows are the 126 exercises',
            'the discs are the eleven chapters; the arrows point from each chapter to the chapters that cite it, so every arrow runs right to left',
          ],
          answer: 2,
          explain: 'The map bundles by chapter: eleven discs at x-positions ch1 to ch11, radius proportional to lesson count (4, 4, 6, 4, 4, 3, 8, 4, 3, 5, 3 \u2014 which is why ch7\u2019s disc dominates), and each arrow carries the prerequisite citations of one chapter\u2019s lessons into an earlier chapter, its stroke width and count-chip equal to the matrix entry (ch2\u2192ch1 \u00d74, ch4\u2192ch3 \u00d74, ch10\u2192ch9 \u00d74). Within-chapter edges are the amber corner chips on the rims, not arrows. Option (a) confuses the bundled view with the underlying 48-lesson graph the census computes from. Option (b) gets the sizing wrong \u2014 words are Figure B5\u2019s axis, not the map\u2019s \u2014 and invents an authorship order no arrow carries. Option (d) swaps the layers for the edges: the spines are corridors OF arrows, not nodes. Option (e) reverses every arrow: dependencies flow from the prerequisite forward to the chapter that needs them, left to right, by the forward-flow law \u2014 a right-to-left map would be a map of debts drawn upside down.',
        },
        {
          q: 'How many prerequisite edges stay INSIDE chapter 3, Triangles \u2014 the most self-referential chapter in the book?',
          options: [
            '3 \u2014 one per pair of adjacent lessons',
            '6 \u2014 one per lesson in the chapter',
            '7 \u2014 the same count that makes ch7 the engine room',
            '9 \u2014 tied with ch10\u2019s self-wiring',
            '10 \u2014 the diagonal entry m(ch3, ch3), the deepest self-wiring of any chapter',
          ],
          answer: 4,
          explain: 'Chapter 3\u2019s six lessons declare ten within-chapter edges: 3.2 cites 3.1; 3.3 cites 3.1 and 3.2; 3.4 cites 3.1, 3.2 and 3.3; 3.5 cites 3.2 and 3.4; 3.6 cites 3.2 and 3.4 \u2014 ten edges, the diagonal of the matrix and the amber \u00d710 chip on the map. Option (a) undercounts wildly; option (b) quotes the self-count of ch1, ch2 and ch4 (6 each) as if it were universal; option (c) hands ch3\u2019s title to ch7 \u2014 the engine room leads the book in size (8 lessons), words (83,349) and total declared edges (16), but its self-count is 7, three behind; option (d) is ch10\u2019s count (9), one off and one chapter wrong. The most self-referential chapter is the proof-craft chapter, which is exactly what one would hope: triangles are where the book teaches theorems to talk to each other.',
        },
        {
          q: 'Chapter 10, Surface Areas and Volumes, declares 17 prerequisite edges \u2014 the heaviest out-degree in the book. Which earlier chapter does it lean on most heavily?',
          options: [
            'ch4 (Similarity) \u2014 \u00d76, every metric fact routed through Pythagoras',
            'ch9 (Areas) \u2014 \u00d74, the heaviest single cross-chapter feed on the map',
            'ch8 (Constructions) \u2014 \u00d74, the solids built by construction',
            'ch7 (Circles) \u2014 \u00d74, every solid of revolution quoted from the circle engine',
            'ch1 (Foundations) \u2014 \u00d74, volume theory returning to the postulates',
          ],
          answer: 1,
          explain: 'Chapter 10\u2019s matrix row reads ch4 \u00d73, ch8 \u00d71, ch9 \u00d74, self \u00d79 \u2014 and the areas feed is the heaviest: 10.1 Cross-Sections and Solids of Revolution cites both 9.1 and 9.3, 10.2 Prisms and Cylinders cites 9.1, and 10.3 Pyramids, Cones and Frustums cites 9.3. The moral the map draws: solids are areas, stacked and revolved. Option (a) overprices ch4 \u2014 its \u00d73 is real but every one of the three is Pythagoras (4.4 cited by 10.1, 10.2 and 10.3), and three is not six. Option (c) is one edge, not four: only 10.1 cites 8.3\u2019s similar figures by construction. Options (d) and (e) are zero-edge chapters for ch10 \u2014 the circle engine and the foundations feed the book\u2019s middle, not its volumes. For the record, \u00d74 is the heaviest weight any cross-chapter arrow carries anywhere on the map \u2014 a three-way tie among ch10\u2192ch9, ch7\u2192ch4 and ch11\u2192ch2 \u2014 but only ch10\u2192ch9 is its citing chapter\u2019s heaviest single dependency.',
        },
        {
          q: 'In Euclid\u2019s Elements, Book I \u2014 the theorem map\u2019s twenty-three-century-old precedent \u2014 which propositions sit at the TOP of the dependency ladder?',
          options: [
            'I.1 and I.2 \u2014 the first constructions, on which everything else is built',
            'I.4 and I.8 \u2014 the congruence criteria SAS and SSS',
            'I.29 and I.32 \u2014 the parallel machinery and the angle sum',
            'I.47 and I.48 \u2014 the Pythagorean theorem and its converse, the results with the longest towers of prerequisites beneath them',
            'the 23 definitions \u2014 every proposition is proved from them directly',
          ],
          answer: 3,
          explain: 'Book I\u2019s census reads 23 definitions + 5 postulates + 5 common notions + 48 propositions \u2014 81 entries \u2014 and the propositions are ordered so that each is proved only from entries before it. The top of that ladder, the results with the most storeys banked beneath them, are I.47 (the Pythagorean theorem) and I.48 (its converse): the capstone of Figure B2 and the pair Joyce\u2019s edition places at the head of Book I\u2019s dependency graph. Option (a) names the BOTTOM of the ladder. Option (b) names early rungs \u2014 the congruence criteria this book teaches as Lesson 3.2. Option (c) names the middle \u2014 I.29 is where the fifth postulate first goes to work (Lesson 11.1\u2019s subject) and I.32 is the angle sum (Lesson 2.4). Option (e) mistakes the foundation for the building: definitions are the floor the ladder stands on, not its top, and propositions cite propositions far more than they cite definitions. The map idea \u2014 order by dependency, deepest results last \u2014 is Euclid\u2019s own architecture.',
        },
        {
          q: 'How many of the book\u2019s 126 prerequisite edges point at lessons OUTSIDE the geometry book?',
          options: [
            '3 \u2014 5.1 The Rigid Motions cites fm-angles-and-their-measurement and al-the-coordinate-plane-and-linear-graphs, and 6.3 Polygons cites fm-triangles-and-the-angle-sum',
            '0 \u2014 the book is fully self-contained',
            '1 \u2014 only the coordinate-plane citation from Elementary Algebra',
            '6 \u2014 two per three-lesson chapter',
            '13 \u2014 one for every cross-chapter corridor on the map',
          ],
          answer: 0,
          explain: 'The census counts 126 declared edges; the matrix accounts for 123 of them (56 within-chapter + 67 cross-chapter), and the remaining three leave the book: 5.1 The Rigid Motions: Slides, Flips and Turns cites Foundation Mathematics\u2019 fm-angles-and-their-measurement and Elementary Algebra\u2019s al-the-coordinate-plane-and-linear-graphs, and 6.3 Polygons: Vertex, Side, Angle Sums, Convexity cites Foundation Mathematics\u2019 fm-triangles-and-the-angle-sum \u2014 the dashed orange ferries of Figure B6. Option (b) is the island\u2019s vanity: the motion picture of geometry arrives with measurement and coordinate habits formed in the neighbouring books. Option (c) forgets the two Foundation Mathematics edges. Option (d) invents a rule the matrix contradicts \u2014 the three departures all leave from two lessons (5.1 twice, 6.3 once), not from three-lesson chapters in general. Option (e) confuses the 13 cross-chapter corridors (bundles) with the 67 cross-chapter edges, none of which leaves the book. The reconciliation 126 = 123 + 3 is the witness check: run it before trusting any census answer.',
        },
      ],
    },

    /* -- APPEND TAIL (later sections land above this line) -- */
  ],
}

/* ================================================================== */
/* lesson 12.3 — from docs/research/geo-ch12-wip/part-geo123.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — amber family,       */
/* hue-shifted to the synthesis-and-doorstep chapter: the amber door)  */
/* ------------------------------------------------------------------ */
const c123 = {
  ink: '#7c2d12', // primary text — deep burnt-amber ink
  mid: '#b45309', // amber 700 — addressed lines, primary structure
  teal: '#0e7490', // computed witnesses, secondary structure (the complement)
  amber: '#d97706', // key angles, pinned values, highlights
  orange: '#ea580c', // dashed guides, leaning lines, lifted vertices, ticks
  red: '#b91c1c', // right angles, warnings, contrast witnesses
  green: '#15803d', // verdicts, memberships, stamps
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ecfeff', // cyan tinted fill (contrast fill)
  sep: '#fde68a', // light grid lines, separators
  faint: '#fcd34d', // faint arcs, dashed guides
  white: '#ffffff',
  paper: '#fffbeb',
}
const f123 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* geo123 SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const geo123Txt = (
  x: number, y: number, s: string,
  size = 13, color = c123.ink, anchor = 'middle', weight = '600', noHalo = false,
): string =>
  `<text x="${x}" y="${y}" font-family="${f123}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}"${noHalo ? '' : ` stroke="#ffffff" stroke-width="${size >= 14 ? (size / 4).toFixed(1) : '3'}" paint-order="stroke" stroke-linejoin="round"`}>${s}</text>`

const geo123Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c123.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo123Dot = (x: number, y: number, color = c123.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo123Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo123Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo123Circ = (cx: number, cy: number, r: number, color = c123.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo123RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c123.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arc from screen-angle a1 to a2 degrees (clockwise, y-down screen coords) */
const geo123Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = c123.amber, w = 1.8,
): string => {
  const p = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const geo123Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const geo123Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c123.mid, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return geo123Line(sx, sy, ex, ey, color, w, dash) + geo123Head(x2, y2, ux, uy, color) +
    (both ? geo123Head(x1, y1, -ux, -uy, color) : '')
}

/** light unit grid: nx columns and ny rows at u px, top-left at (ox,oy) */
const geo123Grid = (ox: number, oy: number, nx: number, ny: number, u: number, color = c123.sep, w = 1): string => {
  const parts: string[] = []
  for (let i = 0; i <= nx; i++) parts.push(geo123Line(ox + i * u, oy, ox + i * u, oy + ny * u, color, w))
  for (let j = 0; j <= ny; j++) parts.push(geo123Line(ox, oy + j * u, ox + nx * u, oy + j * u, color, w))
  return parts.join('')
}

/** svg wrapper: role="img" + <title> + <desc>, plain text only, minus = U+2212 */
const geo123Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — the addressed plane, true to scale at u = 52 px:   */
/* grid x from −3..7, y from −2..5; quadrant sign chips; the points    */
/* (0,0), (1,2), (3,4), (−2,3), (6,−1); the segment from (−2,3) to    */
/* (6,−1) drawn as the hypotenuse of the dashed 8×4 right triangle    */
/* (legs 8 and 4 units = 416 and 208 px, hypotenuse √80 = 8.9442719)  */
/* ------------------------------------------------------------------ */
const geo123B1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 52
  const gx = (x: number): number => 276 + x * u
  const gy = (y: number): number => 306 - y * u
  parts.push(geo123Txt(380, 20, 'THE ADDRESSED PLANE — QUADRANT CHIPS AND THE √80 HYPOTENUSE', 13, c123.ink, 'middle', '700'))
  // the unit grid
  parts.push(geo123Grid(gx(-3), gy(5), 10, 7, u))
  // the axes with arrows
  parts.push(geo123Arrow(100, gy(0), 656, gy(0), c123.ink, 2.6))
  parts.push(geo123Arrow(gx(0), 420, gx(0), 36, c123.ink, 2.6))
  parts.push(geo123Txt(666, gy(0) + 5, 'x', 12.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(0) + 13, 44, 'y', 12.5, c123.ink, 'start', '700'))
  parts.push(geo123Txt(262, 300, 'O', 11.5, c123.ink, 'end', '700'))
  // a few axis ticks
  parts.push(geo123Txt(gx(-2), 324, '−2', 10.5, c123.mid, 'middle'))
  parts.push(geo123Txt(gx(3), 324, '3', 10.5, c123.mid, 'middle'))
  parts.push(geo123Txt(gx(6), 324, '6', 10.5, c123.mid, 'middle'))
  parts.push(geo123Txt(262, gy(2) + 4, '2', 10.5, c123.mid, 'end'))
  parts.push(geo123Txt(262, gy(4) + 4, '4', 10.5, c123.mid, 'end'))
  // quadrant sign chips
  const chip = (cx: number, cy: number, txt: string): string =>
    `<rect x="${(cx - 38).toFixed(1)}" y="${(cy - 13).toFixed(1)}" width="76" height="26" rx="7" fill="${c123.panel}" fill-opacity="0.95" stroke="${c123.amber}" stroke-width="1.6"/><text x="${cx}" y="${cy + 4}" font-family="${f123}" font-size="10.5" fill="${c123.ink}" text-anchor="middle" font-weight="700">${txt}</text>`
  parts.push(chip(546, 122, 'I · (+, +)'))
  parts.push(chip(198, 122, 'II · (−, +)'))
  parts.push(chip(198, 358, 'III · (−, −)'))
  parts.push(chip(510, 358, 'IV · (+, −)'))
  // the dashed 8×4 right triangle under the (−2,3)→(6,−1) segment
  parts.push(geo123Line(gx(-2), gy(3), gx(6), gy(3), c123.orange, 2.2, '7 5'))
  parts.push(geo123Line(gx(6), gy(3), gx(6), gy(-1), c123.orange, 2.2, '7 5'))
  parts.push(geo123RA(gx(6), gy(3), -1, 0, 0, 1, 12, c123.red))
  parts.push(geo123Txt(380, 142, 'run 8', 11, c123.orange, 'middle', '700'))
  parts.push(geo123Txt(gx(6) + 12, 258, 'rise −4', 11, c123.orange, 'start', '700'))
  // the hypotenuse itself
  parts.push(geo123Line(gx(-2), gy(3), gx(6), gy(-1), c123.teal, 3))
  parts.push(geo123Txt(374, 272, 'd = √80 = 8.9442719', 11.5, c123.teal, 'middle', '700'))
  // the addressed points
  parts.push(geo123Dot(gx(0), gy(0), c123.ink, 4))
  parts.push(geo123Dot(gx(1), gy(2), c123.ink, 4))
  parts.push(geo123Txt(gx(1) + 12, gy(2) - 2, '(1, 2)', 10.5, c123.ink, 'start', '700'))
  parts.push(geo123Dot(gx(3), gy(4), c123.ink, 4))
  parts.push(geo123Txt(gx(3), gy(4) - 12, '(3, 4)', 10.5, c123.ink, 'middle', '700'))
  parts.push(geo123Dot(gx(-2), gy(3), c123.amber, 5))
  parts.push(geo123Txt(gx(-2), gy(3) + 22, '(−2, 3)', 10.5, c123.amber, 'middle', '700'))
  parts.push(geo123Dot(gx(6), gy(-1), c123.amber, 5))
  parts.push(geo123Txt(gx(6), gy(-1) + 22, '(6, −1)', 10.5, c123.amber, 'middle', '700'))
  // the census rows
  parts.push(geo123Txt(380, 428, 'run = 6 − (−2) = 8 · rise = −1 − 3 = −4 · d = √(8² + (−4)²) = √80 = 8.9442719', 10.5, c123.teal, 'middle', '700'))
  parts.push(geo123Txt(380, 444, 'two addresses, one distance — Pythagoras (Lesson 4.4) does the pricing, and the signs die in the squares', 10.5, c123.teal, 'middle'))
  return geo123Svg(
    760, 452,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — why one number fails: the collision on the         */
/* perpendicular at station 3 (three points, one shared number),       */
/* versus the pair that separates them: (3,1), (3,2), (3,3), (3,4)     */
/* ------------------------------------------------------------------ */
const geo123B2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo123Txt(380, 18, 'WHY ONE NUMBER CANNOT ADDRESS A PLANE — AND WHY THE PAIR CAN', 13, c123.ink, 'middle', '700'))
  // LEFT PANEL: one reference line, one station, many claimants
  parts.push(geo123Txt(200, 52, 'ONE NUMBER: THE COLLISION', 12, c123.mid, 'middle', '700'))
  parts.push(geo123Line(70, 286, 330, 286, c123.ink, 2.8))
  for (const [x, s] of [[150, '2'], [210, '3'], [270, '4']] as Array<[number, string]>) {
    parts.push(geo123Line(x, 280, x, 292, c123.ink, 2))
    parts.push(geo123Txt(x, 306, s, 10.5, x === 210 ? c123.amber : c123.mid, 'middle', x === 210 ? '700' : '500'))
  }
  parts.push(geo123Txt(200, 328, 'one reference line — one number per point ON it', 10.5, c123.mid, 'middle'))
  // the perpendicular at 3, carrying three colliding points
  parts.push(geo123Line(210, 286, 210, 96, c123.orange, 2.2, '6 5'))
  parts.push(geo123Dot(210, 256, c123.orange, 4.5))
  parts.push(geo123Dot(210, 196, c123.orange, 4.5))
  parts.push(geo123Dot(210, 136, c123.orange, 4.5))
  parts.push(geo123Txt(224, 188, 'all three sit on the perpendicular at 3 —', 10.5, c123.orange, 'start', '600'))
  parts.push(geo123Txt(224, 204, 'a single number cannot separate them', 10.5, c123.orange, 'start', '600'))
  parts.push(geo123Txt(200, 348, 'ONE number: the vertical line at station 3 carries', 10.5, c123.ink, 'middle', '600'))
  parts.push(geo123Txt(200, 364, 'infinitely many points — all would claim the address 3', 10.5, c123.ink, 'middle', '600'))
  // divider
  parts.push(geo123Line(372, 44, 372, 372, c123.faint, 1.4, '3 4'))
  // RIGHT PANEL: the pair fixes it
  parts.push(geo123Txt(557, 52, 'THE PAIR: NO COLLISION', 12, c123.green, 'middle', '700'))
  parts.push(geo123Arrow(398, 286, 716, 286, c123.ink, 2.4))
  parts.push(geo123Arrow(430, 320, 430, 80, c123.ink, 2.4))
  parts.push(geo123Txt(724, 291, 'x', 12, c123.ink, 'start', '700'))
  parts.push(geo123Txt(442, 90, 'y', 12, c123.ink, 'start', '700'))
  parts.push(geo123Txt(420, 300, 'O', 11, c123.ink, 'end', '700'))
  parts.push(geo123Line(550, 300, 550, 100, c123.teal, 2.4))
  parts.push(geo123Txt(550, 306, '3', 10.5, c123.amber, 'middle', '700'))
  parts.push(geo123Txt(558, 112, 'the line x = 3', 10.5, c123.teal, 'start', '700'))
  const pairs: Array<[number, string]> = [[246, '(3, 1)'], [206, '(3, 2)'], [166, '(3, 3)'], [126, '(3, 4)']]
  for (const [y, s] of pairs) {
    parts.push(geo123Dot(550, y, c123.green, 4))
    parts.push(geo123Txt(562, y + 4, s, 10.5, c123.green, 'start', '700'))
  }
  parts.push(geo123Txt(557, 348, 'same first number, different second —', 10.5, c123.ink, 'middle', '600'))
  parts.push(geo123Txt(557, 364, 'four points, four addresses, no collision', 10.5, c123.ink, 'middle', '600'))
  // the verdict
  parts.push(geo123Txt(380, 388, 'a line needs ONE number; the plane needs a PAIR — the perpendicular at any single station holds infinitely many points waiting to collide', 10.5, c123.teal, 'middle', '600'))
  return geo123Svg(
    760, 398,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the distance derivation grid, true to scale at     */
/* u = 56 px: the 3-4-5 staircase from (1,2) to (4,6) — run 3, rise 4, */
/* hypotenuse 5 (168, 224 and 280 px), the right angle at (4, 2)       */
/* ------------------------------------------------------------------ */
const geo123B3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 56
  const gx = (x: number): number => 212 + x * u
  const gy = (y: number): number => 428 - y * u
  parts.push(geo123Txt(380, 18, 'THE DISTANCE STAIRCASE — (1, 2) TO (4, 6), THE 3-4-5 IN ADDRESSES', 13, c123.ink, 'middle', '700'))
  parts.push(geo123Grid(gx(0), gy(7), 6, 7, u))
  // axes
  parts.push(geo123Arrow(196, gy(0), 566, gy(0), c123.ink, 2.6))
  parts.push(geo123Arrow(gx(0), 444, gx(0), 52, c123.ink, 2.6))
  parts.push(geo123Txt(578, gy(0) + 5, 'x', 12.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(0) + 13, 60, 'y', 12.5, c123.ink, 'start', '700'))
  // unit tick labels
  for (let i = 1; i <= 6; i++) parts.push(geo123Txt(gx(i), 448, `${i}`, 10.5, c123.mid, 'middle'))
  for (let j = 1; j <= 7; j++) parts.push(geo123Txt(gx(0) - 12, gy(j) + 4, `${j}`, 10.5, c123.mid, 'end'))
  // the dashed staircase
  parts.push(geo123Line(gx(1), gy(2), gx(4), gy(2), c123.orange, 2.2, '7 5'))
  parts.push(geo123Line(gx(4), gy(2), gx(4), gy(6), c123.orange, 2.2, '7 5'))
  parts.push(geo123RA(gx(4), gy(2), -1, 0, 0, -1, 12, c123.red))
  parts.push(geo123Txt(352, 308, 'run = 4 − 1 = 3', 11, c123.orange, 'middle', '700'))
  parts.push(geo123Txt(gx(4) + 12, 208, 'rise = 6 − 2 = 4', 11, c123.orange, 'start', '700'))
  // the hypotenuse
  parts.push(geo123Line(gx(1), gy(2), gx(4), gy(6), c123.teal, 3))
  parts.push(geo123Txt(330, 190, 'd = √(3² + 4²) = √25 = 5', 11.5, c123.teal, 'middle', '700'))
  // the points
  parts.push(geo123Dot(gx(1), gy(2), c123.ink, 4.5))
  parts.push(geo123Dot(gx(4), gy(6), c123.ink, 4.5))
  parts.push(geo123Txt(gx(1), gy(2) + 24, 'A (1, 2)', 11, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(4), gy(6) - 18, 'B (4, 6)', 11, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(4), gy(2) + 24, 'corner (4, 2)', 10.5, c123.mid, 'middle', '600'))
  // census
  parts.push(geo123Txt(380, 470, 'd((1, 2), (4, 6)) = √((4−1)² + (6−2)²) = √(3² + 4²) = √25 = 5', 10.5, c123.teal, 'middle', '700'))
  parts.push(geo123Txt(380, 486, 'the 3-4-5 triple wearing addresses — Pythagoras (Lesson 4.4) prices the gap between any two points of the plane', 10.5, c123.teal, 'middle'))
  return geo123Svg(
    760, 496,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the midpoint machine, true to scale at u = 52 px:  */
/* A(−2,3), B(6,−1), the dashed rectangle (parallelogram) with the     */
/* axis-corner points P(6,3), Q(−2,−1); the diagonals cross at         */
/* M = (2,1); AM = MB = √80/2 = √20 = 4.4721360 (double ticks)         */
/* ------------------------------------------------------------------ */
const geo123B4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 52
  const gx = (x: number): number => 276 + x * u
  const gy = (y: number): number => 306 - y * u
  parts.push(geo123Txt(380, 20, 'THE MIDPOINT MACHINE — AVERAGES, WITNESSED BY THE PARALLELOGRAM', 13, c123.ink, 'middle', '700'))
  parts.push(geo123Grid(gx(-3), gy(5), 10, 7, u))
  // axes
  parts.push(geo123Arrow(100, gy(0), 656, gy(0), c123.ink, 2.6))
  parts.push(geo123Arrow(gx(0), 420, gx(0), 36, c123.ink, 2.6))
  parts.push(geo123Txt(666, gy(0) + 5, 'x', 12.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(0) + 13, 44, 'y', 12.5, c123.ink, 'start', '700'))
  parts.push(geo123Txt(262, 300, 'O', 11.5, c123.ink, 'end', '700'))
  // the dashed parallelogram (a rectangle here): A, P, B, Q
  parts.push(geo123Poly([[gx(-2), gy(3)], [gx(6), gy(3)], [gx(6), gy(-1)], [gx(-2), gy(-1)]], 'none', 0, c123.orange, 1.8, '7 5'))
  // both diagonals
  parts.push(geo123Line(gx(6), gy(3), gx(-2), gy(-1), c123.faint, 1.6, '5 4'))
  parts.push(geo123Line(gx(-2), gy(3), gx(6), gy(-1), c123.teal, 2.8))
  // the midpoint
  parts.push(geo123Dot(gx(2), gy(1), c123.amber, 5.5))
  parts.push(geo123Txt(gx(2) + 16, gy(1) - 6, 'M = (2, 1)', 11.5, c123.amber, 'start', '700'))
  // equal-length ticks: two on AM, two on MB (perpendicular to AB)
  const dirx = 0.894, diry = 0.447, perx = -0.447, pery = 0.894
  const tickAt = (px: number, py: number, k: number): string =>
    geo123Line(px + perx * 6.5 + dirx * k, py + pery * 6.5 + diry * k, px - perx * 6.5 + dirx * k, py - pery * 6.5 + diry * k, c123.red, 2.2)
  const amx = (gx(-2) + gx(2)) / 2, amy = (gy(3) + gy(1)) / 2
  const mbx = (gx(2) + gx(6)) / 2, mby = (gy(1) + gy(-1)) / 2
  for (const k of [-5, 5]) {
    parts.push(tickAt(amx, amy, k))
    parts.push(tickAt(mbx, mby, k))
  }
  parts.push(geo123Txt(258, 196, 'AM = MB = √80/2 = √20 = 4.4721360', 10.5, c123.amber, 'end', '700'))
  parts.push(geo123Txt(460, 334, 'equal halves — M is the midpoint', 10.5, c123.amber, 'start', '700'))
  // the labelled vertices
  parts.push(geo123Dot(gx(-2), gy(3), c123.ink, 4.5))
  parts.push(geo123Dot(gx(6), gy(-1), c123.ink, 4.5))
  parts.push(geo123Dot(gx(6), gy(3), c123.mid, 3.5))
  parts.push(geo123Dot(gx(-2), gy(-1), c123.mid, 3.5))
  parts.push(geo123Txt(gx(-2), gy(3) - 18, 'A (−2, 3)', 11, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(6), gy(3) - 16, 'P (6, 3)', 10.5, c123.mid, 'middle', '700'))
  parts.push(geo123Txt(gx(6), gy(-1) + 24, 'B (6, −1)', 11, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(-2), gy(-1) + 24, 'Q (−2, −1)', 10.5, c123.mid, 'middle', '700'))
  // census
  parts.push(geo123Txt(380, 428, 'x: (−2 + 6)/2 = 4/2 = 2 · y: (3 + (−1))/2 = 2/2 = 1 → M = (2, 1) — the AVERAGE of the endpoints', 10.5, c123.teal, 'middle', '700'))
  parts.push(geo123Txt(380, 444, 'the diagonals of the dashed parallelogram bisect each other at M — the midline world of Lesson 6.2, turned into arithmetic', 10.5, c123.teal, 'middle'))
  return geo123Svg(
    760, 452,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — the shoelace near-miss plate, two panels at       */
/* u = 40 px: LEFT the collinear ghost (1,2),(3,4),(5,6) — area 0;    */
/* RIGHT the near miss (1,2),(3,4),(5,7) — area 1, with the ghost     */
/* point (5,6) hollow and the +1 lift marked                          */
/* ------------------------------------------------------------------ */
const geo123B5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 40
  parts.push(geo123Txt(380, 18, 'THE SHOELACE PLATE — AREA 0 (THE GHOST) VERSUS AREA 1 (THE NEAR MISS)', 13, c123.ink, 'middle', '700'))
  // LEFT PANEL: the collinear ghost
  const lx = (x: number): number => 70 + x * u
  const ly = (y: number): number => 376 - y * u
  parts.push(geo123Txt(190, 44, 'THE GHOST — (1,2), (3,4), (5,6): COLLINEAR', 11, c123.mid, 'middle', '700'))
  parts.push(geo123Grid(70, 56, 6, 8, u))
  parts.push(geo123Line(lx(0), ly(1), lx(6), ly(7), c123.faint, 1.6, '6 4'))
  parts.push(geo123Circ(lx(1), ly(2), 4, c123.ink, 2))
  parts.push(geo123Circ(lx(3), ly(4), 4, c123.ink, 2))
  parts.push(geo123Circ(lx(5), ly(6), 4, c123.ink, 2))
  parts.push(geo123Txt(lx(1), ly(2) + 20, '(1, 2)', 10.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(lx(3) - 12, ly(4) + 4, '(3, 4)', 10.5, c123.ink, 'end', '700'))
  parts.push(geo123Txt(lx(5), ly(6) - 12, '(5, 6)', 10.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(190, 396, 'shoelace: ½|1(4−6) + 3(6−2) + 5(2−4)|', 10.5, c123.ink, 'middle', '600'))
  parts.push(geo123Txt(190, 412, '= ½|−2 + 12 − 10| = ½·0 = 0 — area zero, ONE line', 10.5, c123.mid, 'middle', '700'))
  // divider
  parts.push(geo123Line(380, 40, 380, 420, c123.faint, 1.4, '3 4'))
  // RIGHT PANEL: the near miss
  const rx = (x: number): number => 430 + x * u
  const ry = (y: number): number => 376 - y * u
  parts.push(geo123Txt(550, 44, 'THE NEAR MISS — LIFT (5,6) TO (5,7): AREA 1', 11, c123.mid, 'middle', '700'))
  parts.push(geo123Grid(430, 56, 6, 8, u))
  parts.push(geo123Poly([[rx(1), ry(2)], [rx(3), ry(4)], [rx(5), ry(7)]], c123.panel, 0.55, c123.mid, 2.6))
  parts.push(geo123Line(rx(3), ry(4), rx(5), ry(6), c123.faint, 1.6, '6 4'))
  parts.push(geo123Line(rx(5), ry(6), rx(5), ry(7), c123.orange, 2, '4 3'))
  parts.push(geo123Txt(rx(5) + 12, 118, '+1', 11, c123.orange, 'start', '700'))
  parts.push(geo123Dot(rx(1), ry(2), c123.ink, 4))
  parts.push(geo123Dot(rx(3), ry(4), c123.ink, 4))
  parts.push(geo123Dot(rx(5), ry(7), c123.amber, 5))
  parts.push(geo123Circ(rx(5), ry(6), 4, c123.faint, 1.8))
  parts.push(geo123Txt(rx(1), ry(2) + 20, '(1, 2)', 10.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(rx(3) - 12, ry(4) + 4, '(3, 4)', 10.5, c123.ink, 'end', '700'))
  parts.push(geo123Txt(rx(5), ry(7) - 12, '(5, 7)', 10.5, c123.amber, 'middle', '700'))
  parts.push(geo123Txt(rx(5), ry(6) + 22, 'ghost (5, 6)', 10.5, c123.faint, 'middle', '600', true))
  parts.push(geo123Txt(550, 396, 'shoelace: ½|1(4−7) + 3(7−2) + 5(2−4)|', 10.5, c123.ink, 'middle', '600'))
  parts.push(geo123Txt(550, 412, '= ½|−3 + 15 − 10| = ½·2 = 1 — ONE unit of area', 10.5, c123.amber, 'middle', '700'))
  // the verdict
  parts.push(geo123Txt(380, 436, 'one unit of lift on ONE vertex: 0 → 1 — the shoelace hears everything (Lesson 9.1\u2019s rectangles and triangles did the proving)', 10.5, c123.teal, 'middle', '600'))
  return geo123Svg(
    760, 448,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the section + centroid machine, true to scale at   */
/* u = 34 px: triangle A(0,0), B(6,0), C(0,9); median AM to           */
/* M(3,4.5); G = (2,3) with AG = √13 = 3.6055513 (double tick) and     */
/* GM = √13/2 = 1.8027756 (single tick); the dashed parallelogram      */
/* completion D(6,9) with the section line A→D split 1:2 at G          */
/* ------------------------------------------------------------------ */
const geo123B6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 34
  const gx = (x: number): number => 278 + x * u
  const gy = (y: number): number => 380 - y * u
  parts.push(geo123Txt(380, 18, 'THE SECTION FORMULA AND THE CENTROID — ONE POINT (2, 3), TWO MACHINES', 13, c123.ink, 'middle', '700'))
  parts.push(geo123Grid(gx(-1), gy(10), 8, 11, u))
  // axes
  parts.push(geo123Arrow(gx(0), 396, gx(0), 48, c123.ink, 2.4))
  parts.push(geo123Arrow(gx(0) - 16, gy(0), 502, gy(0), c123.ink, 2.4))
  parts.push(geo123Txt(gx(0) + 12, 56, 'y', 12, c123.ink, 'start', '700'))
  parts.push(geo123Txt(510, gy(0) + 5, 'x', 12, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(264, gy(3) + 4, '3', 10.5, c123.mid, 'end'))
  parts.push(geo123Txt(264, gy(9) + 4, '9', 10.5, c123.mid, 'end'))
  // the dashed parallelogram completion A-B-D-C
  parts.push(geo123Poly([[gx(0), gy(0)], [gx(6), gy(0)], [gx(6), gy(9)], [gx(0), gy(9)]], 'none', 0, c123.orange, 1.6, '7 5'))
  // the triangle
  parts.push(geo123Poly([[gx(0), gy(0)], [gx(6), gy(0)], [gx(0), gy(9)]], c123.panel, 0.55, c123.mid, 2.8))
  // the median AM solid, extended dashed to D
  parts.push(geo123Line(gx(0), gy(0), gx(3), gy(4.5), c123.teal, 2.6))
  parts.push(geo123Line(gx(3), gy(4.5), gx(6), gy(9), c123.faint, 1.6, '5 4'))
  // the centroid and its ticks
  parts.push(geo123Dot(gx(2), gy(3), c123.amber, 5.5))
  parts.push(geo123Txt(334, 296, 'G = (2, 3)', 11, c123.amber, 'end', '700'))
  const dirx = 0.556, diry = -0.835, perx = 0.835, pery = 0.556
  const tickAt = (px: number, py: number, k: number): string =>
    geo123Line(px - perx * 6 + dirx * k, py - pery * 6 + diry * k, px + perx * 6 + dirx * k, py + pery * 6 + diry * k, c123.red, 2.2)
  const agx = (gx(0) + gx(2)) / 2, agy = (gy(0) + gy(3)) / 2
  const gmx = (gx(2) + gx(3)) / 2, gmy = (gy(3) + gy(4.5)) / 2
  for (const k of [-5, 5]) parts.push(tickAt(agx, agy, k))
  parts.push(tickAt(gmx, gmy, 0))
  parts.push(geo123Txt(296, 344, 'AG = √13 = 3.6055513', 10.5, c123.amber, 'end', '700'))
  parts.push(geo123Txt(372, 248, 'GM = √13/2 = 1.8027756', 10.5, c123.amber, 'start', '700'))
  parts.push(geo123Txt(416, 262, 'AG : GM = 2 : 1', 11, c123.red, 'start', '700'))
  // the section-line label
  parts.push(geo123Txt(444, 150, 'the section line:', 10.5, c123.teal, 'start', '600'))
  parts.push(geo123Txt(444, 166, '(0,0)→(6,9), split 1:2 at (2, 3)', 10.5, c123.teal, 'start', '700'))
  // the labelled vertices
  parts.push(geo123Dot(gx(0), gy(0), c123.ink, 4.5))
  parts.push(geo123Dot(gx(6), gy(0), c123.ink, 4.5))
  parts.push(geo123Dot(gx(0), gy(9), c123.ink, 4.5))
  parts.push(geo123Dot(gx(3), gy(4.5), c123.mid, 4))
  parts.push(geo123Dot(gx(6), gy(9), c123.orange, 4))
  parts.push(geo123Txt(gx(0), gy(0) + 22, 'A (0, 0)', 11, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(6), gy(0) + 22, 'B (6, 0)', 11, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(0) - 14, gy(9) - 16, 'C (0, 9)', 10.5, c123.ink, 'end', '700'))
  parts.push(geo123Txt(gx(3) + 14, gy(4.5) - 3, 'M (3, 4.5)', 10.5, c123.mid, 'start', '700'))
  parts.push(geo123Txt(gx(6) + 12, gy(9) + 4, 'D (6, 9)', 10.5, c123.orange, 'start', '700'))
  // census
  parts.push(geo123Txt(380, 424, 'section 1:2 of (0,0)→(6,9): ((1·6 + 2·0)/3, (1·9 + 2·0)/3) = (2, 3) — the same point the centroid machine finds', 10.5, c123.teal, 'middle', '700'))
  parts.push(geo123Txt(380, 440, 'centroid = ((0+6+0)/3, (0+0+9)/3) = (2, 3); on the median AM: AG = √13 = 3.6055513, GM = √13/2 = 1.8027756, AG/GM = 2 exactly', 10.5, c123.teal, 'middle'))
  return geo123Svg(
    760, 452,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — the slope pair, true to scale at u = 46 px:        */
/* ℓ₁ through (1,2),(4,6) with slope 4/3, ℓ₂ through (4,6),(8,3)       */
/* with slope −3/4; both staircases dashed (3-4 and 4-−3), the red     */
/* right angle at the crossing B (4, 6); product (4/3)·(−3/4) = −1     */
/* ------------------------------------------------------------------ */
const geo123B7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 46
  const gx = (x: number): number => 150 + x * u
  const gy = (y: number): number => 402 - y * u
  parts.push(geo123Txt(380, 18, 'THE SLOPE PAIR — 4/3 MEETS −3/4 AT A RIGHT ANGLE', 13, c123.ink, 'middle', '700'))
  parts.push(geo123Grid(gx(0), gy(8), 10, 8, u))
  // axes
  parts.push(geo123Arrow(134, gy(0), 626, gy(0), c123.ink, 2.4))
  parts.push(geo123Arrow(gx(0), 416, gx(0), 26, c123.ink, 2.4))
  parts.push(geo123Txt(636, gy(0) + 5, 'x', 12, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(0) + 12, 34, 'y', 12, c123.ink, 'start', '700'))
  // the two lines, computed endpoints: l1 from (0, 2/3) to (5.5, 8); l2 from (4/3, 8) to (10, 1.5)
  parts.push(geo123Line(gx(0), gy(2 / 3), gx(5.5), gy(8), c123.mid, 2.8))
  parts.push(geo123Line(gx(4 / 3), gy(8), gx(10), gy(1.5), c123.amber, 2.8))
  // the right angle at B between the two directions
  parts.push(geo123RA(gx(4), gy(6), 0.6, -0.8, 0.8, 0.6, 13, c123.red))
  // staircase on l1: (1,2) -> (4,2) -> (4,6)
  parts.push(geo123Line(gx(1), gy(2), gx(4), gy(2), c123.orange, 2.2, '7 5'))
  parts.push(geo123Line(gx(4), gy(2), gx(4), gy(6), c123.orange, 2.2, '7 5'))
  parts.push(geo123RA(gx(4), gy(2), -1, 0, 0, -1, 11, c123.red))
  parts.push(geo123Txt(265, 302, 'run 3', 11, c123.orange, 'middle', '700'))
  parts.push(geo123Txt(gx(4) + 10, 222, 'rise 4', 11, c123.orange, 'start', '700'))
  // staircase on l2: (4,6) -> (8,6) -> (8,3)
  parts.push(geo123Line(gx(4), gy(6), gx(8), gy(6), c123.orange, 2.2, '7 5'))
  parts.push(geo123Line(gx(8), gy(6), gx(8), gy(3), c123.orange, 2.2, '7 5'))
  parts.push(geo123RA(gx(8), gy(6), -1, 0, 0, 1, 11, c123.red))
  parts.push(geo123Txt(426, 118, 'run 4', 11, c123.orange, 'middle', '700'))
  parts.push(geo123Txt(gx(8) + 10, 198, 'rise −3', 11, c123.orange, 'start', '700'))
  // slope labels
  parts.push(geo123Txt(262, 196, 'slope = 4/3', 11, c123.teal, 'end', '700'))
  parts.push(geo123Txt(560, 290, 'slope = −3/4', 11, c123.amber, 'start', '700'))
  // the three addressed points
  parts.push(geo123Dot(gx(1), gy(2), c123.ink, 4.5))
  parts.push(geo123Dot(gx(4), gy(6), c123.amber, 5))
  parts.push(geo123Dot(gx(8), gy(3), c123.ink, 4.5))
  parts.push(geo123Txt(gx(1), gy(2) + 24, '(1, 2)', 10.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(4), gy(6) - 20, 'B (4, 6)', 11, c123.amber, 'middle', '700'))
  parts.push(geo123Txt(gx(8), gy(3) + 24, '(8, 3)', 10.5, c123.ink, 'middle', '700'))
  // census
  parts.push(geo123Txt(380, 424, 'slope ℓ₁ = (6−2)/(4−1) = 4/3 · slope ℓ₂ = (3−6)/(8−4) = −3/4 · product (4/3)·(−3/4) = −1', 10.5, c123.teal, 'middle', '700'))
  parts.push(geo123Txt(380, 440, 'product −1 ⟹ perpendicular — a chapter-2 definition becomes arithmetic: the right angle at B is now a COMPUTATION', 10.5, c123.teal, 'middle'))
  return geo123Svg(
    760, 452,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B8 — the circle plate, true to scale at u = 38 px:      */
/* grid x −3..9, y −8..3; circle centre C(3,−2), r = 5 (190 px); the    */
/* on-circle witnesses (6,2) and (7,1), the radius to (6,2), and the   */
/* inside witness (0,0) at distance √13 = 3.6055513 < 5                */
/* ------------------------------------------------------------------ */
const geo123B8 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 38
  const gx = (x: number): number => 266 + x * u
  const gy = (y: number): number => 144 - y * u
  parts.push(geo123Txt(380, 16, 'THE CIRCLE PLATE — (x−3)² + (y+2)² = 25', 13, c123.ink, 'middle', '700'))
  parts.push(geo123Grid(gx(-3), gy(3), 12, 11, u))
  // axes
  parts.push(geo123Arrow(136, gy(0), 628, gy(0), c123.ink, 2.4))
  parts.push(geo123Arrow(gx(0), 460, gx(0), 20, c123.ink, 2.4))
  parts.push(geo123Txt(638, gy(0) + 5, 'x', 12, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(0) + 16, 40, 'y', 12, c123.ink, 'start', '700'))
  // the circle and its centre
  parts.push(geo123Circ(gx(3), gy(-2), 5 * u, c123.amber, 3))
  parts.push(geo123Dot(gx(3), gy(-2), c123.ink, 4.5))
  parts.push(geo123Txt(gx(3), gy(-2) + 22, 'C (3, −2)', 11, c123.ink, 'middle', '700'))
  // the radius to (6,2)
  parts.push(geo123Line(gx(3), gy(-2), gx(6), gy(2), c123.teal, 2.6))
  parts.push(geo123Txt(437, 132, 'r = 5', 11, c123.teal, 'middle', '700'))
  // on-circle witness (6,2)
  parts.push(geo123Dot(gx(6), gy(2), c123.green, 5))
  parts.push(geo123Txt(gx(6) + 14, gy(2) - 6, '(6, 2)', 10.5, c123.green, 'start', '700'))
  parts.push(geo123Txt(gx(6) + 14, gy(2) + 12, '(6−3)² + (2+2)² = 9 + 16 = 25 — ON', 10.5, c123.green, 'start', '700'))
  // on-circle witness (7,1)
  parts.push(geo123Dot(gx(7), gy(1), c123.green, 5))
  parts.push(geo123Txt(gx(7) + 14, gy(1) - 6, '(7, 1)', 10.5, c123.green, 'start', '700'))
  parts.push(geo123Txt(gx(7) + 14, gy(1) + 12, '(7−3)² + (1+2)² = 16 + 9 = 25 — ON', 10.5, c123.green, 'start', '700'))
  // the inside witness (0,0)
  parts.push(geo123Dot(gx(0), gy(0), c123.orange, 5))
  parts.push(geo123Line(gx(3), gy(-2), gx(0), gy(0), c123.orange, 2, '5 4'))
  parts.push(geo123Txt(gx(0) - 14, gy(0) - 10, '(0, 0)', 10.5, c123.orange, 'end', '700'))
  parts.push(geo123Txt(gx(0) - 14, gy(0) + 16, 'INSIDE', 11, c123.orange, 'end', '700'))
  parts.push(geo123Txt(310, 206, 'distance √13 = 3.6055513', 10.5, c123.orange, 'end', '700'))
  // census
  parts.push(geo123Txt(380, 466, '(6, 2): 9 + 16 = 25 — ON the circle · (7, 1): 16 + 9 = 25 — ON the circle', 10.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(380, 482, '(0, 0): 9 + 4 = 13 < 25 — INSIDE, at distance √13 = 3.6055513 < 5', 10.5, c123.orange, 'middle', '700'))
  parts.push(geo123Txt(380, 498, 'the address form of chapter 7\u2019s “all points at distance r from the centre” — the distance formula (12.8) as a membership test', 10.5, c123.teal, 'middle'))
  return geo123Svg(
    760, 508,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B9 — the handoff: the 12-chapter arc of the book       */
/* rising left to right along a quadratic Bezier from P0=(60,270)     */
/* via P1=(300,190) to P2=(540,240); nodes computed by the Bezier     */
/* formula; node 12 = the doorstep (amber); two doors out at right:   */
/* Coordinate Geometry ch.1 and Trigonometry                          */
/* ------------------------------------------------------------------ */
const geo123B9 = (title: string, desc: string): string => {
  const parts: string[] = []
  const P0: [number, number] = [60, 270], P1: [number, number] = [300, 190], P2: [number, number] = [540, 240]
  const bez = (t: number): [number, number] => [
    (1 - t) * (1 - t) * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0],
    (1 - t) * (1 - t) * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1],
  ]
  parts.push(geo123Txt(380, 18, 'THE HANDOFF — TWELVE CHAPTERS, TWO DOORS OUT', 13, c123.ink, 'middle', '700'))
  // the arc
  parts.push(`<path d="M ${P0[0]} ${P0[1]} Q ${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}" fill="none" stroke="${c123.mid}" stroke-width="2.2"/>`)
  // the chapter nodes, engine-placed along the curve
  for (let i = 0; i <= 11; i++) {
    const [x, y] = bez(i / 11)
    if (i < 11) {
      parts.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${c123.panel}" stroke="${c123.mid}" stroke-width="2"/>`)
      parts.push(geo123Txt(x, y + 19, `${i + 1}`, 10.5, c123.ink, 'middle', '700'))
    } else {
      parts.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="${c123.amber}" stroke="${c123.ink}" stroke-width="2.2"/>`)
      parts.push(geo123Txt(x - 14, y - 12, '12 · the doorstep', 11, c123.ink, 'end', '700'))
    }
  }
  // milestone captions
  parts.push(geo123Txt(170, 308, 'ch.1–3 · the rulebook: postulates, parallels, congruence', 10.5, c123.mid, 'middle', '600'))
  parts.push(geo123Txt(300, 150, 'ch.4–8 · the engine: similarity & Pythagoras, transformations,', 10.5, c123.mid, 'middle', '600'))
  parts.push(geo123Txt(300, 166, 'the midline, the circle, constructions', 10.5, c123.mid, 'middle', '600'))
  parts.push(geo123Txt(390, 326, 'ch.9–11 · the harvest: areas, solids, the non-Euclidean door', 10.5, c123.mid, 'middle', '600'))
  // DOOR ONE — Coordinate Geometry
  parts.push(geo123Arrow(551, 233, 578, 108, c123.teal, 2.4))
  parts.push(geo123Rect(580, 46, 170, 118, c123.panel2, 0.95, c123.teal, 2.2))
  parts.push(geo123Txt(665, 66, 'DOOR ONE', 11, c123.teal, 'middle', '700'))
  parts.push(geo123Txt(665, 82, 'Coordinate Geometry', 10.5, c123.ink, 'middle', '600'))
  parts.push(geo123Txt(665, 98, 'ch. 1: The Coordinate', 10.5, c123.ink, 'middle', '600'))
  parts.push(geo123Txt(665, 114, 'System and the Locus', 10.5, c123.ink, 'middle', '600'))
  parts.push(geo123Txt(665, 130, 'Idea — first lesson:', 10.5, c123.ink, 'middle', '600'))
  parts.push(geo123Txt(665, 146, 'Axes, Quadrants and', 10.5, c123.ink, 'middle', '600'))
  parts.push(geo123Txt(665, 158, 'the Address of a Point', 10.5, c123.ink, 'middle', '700'))
  // DOOR TWO — Trigonometry
  parts.push(geo123Arrow(551, 247, 578, 344, c123.amber, 2.4))
  parts.push(geo123Rect(580, 302, 170, 78, c123.panel2, 0.95, c123.amber, 2.2))
  parts.push(geo123Txt(665, 322, 'DOOR TWO', 11, c123.amber, 'middle', '700'))
  parts.push(geo123Txt(665, 338, 'Trigonometry', 10.5, c123.ink, 'middle', '600'))
  parts.push(geo123Txt(665, 354, 'the triangle\u2019s measuring', 10.5, c123.ink, 'middle', '600'))
  parts.push(geo123Txt(665, 368, 'instrument — angles by ratio', 10.5, c123.ink, 'middle', '600'))
  // the closing banner
  parts.push(geo123Txt(380, 396, 'POSTULATES → ADDRESSES — the twelve-chapter arc of this book, complete', 12, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(380, 414, 'the address machine continues through Door One; the triangle\u2019s measuring continues through Door Two — the doorstep belongs to both', 10.5, c123.teal, 'middle', '600'))
  return geo123Svg(
    760, 428,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the reflected addresses (u = 40 px):          */
/* grid x −7..7, y −4..4; A(−2,3), B(6,−1) and their reflections      */
/* A→(−2,−3), B→(6,1) in the x-axis; A→(2,3), B→(−6,−1) in the y-axis  */
/* ------------------------------------------------------------------ */
const geo123S1 = (): string => {
  const parts: string[] = []
  const u = 40
  const gx = (x: number): number => 380 + x * u
  const gy = (y: number): number => 200 - y * u
  parts.push(geo123Txt(380, 16, 'S1 — THE REFLECTED ADDRESSES: ONE SIGN FLIPS AT A TIME', 13, c123.ink, 'middle', '700'))
  parts.push(geo123Grid(gx(-7), gy(4), 14, 8, u))
  parts.push(geo123Arrow(84, gy(0), 688, gy(0), c123.ink, 2.4))
  parts.push(geo123Arrow(gx(0), 376, gx(0), 28, c123.ink, 2.4))
  parts.push(geo123Txt(698, gy(0) + 5, 'x', 12, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(0) + 12, 36, 'y', 12, c123.ink, 'start', '700'))
  // the reflection segments
  parts.push(geo123Line(gx(-2), gy(3), gx(-2), gy(-3), c123.teal, 1.8, '5 4'))
  parts.push(geo123Line(gx(6), gy(-1), gx(6), gy(1), c123.teal, 1.8, '5 4'))
  parts.push(geo123Line(gx(-2), gy(3), gx(2), gy(3), c123.green, 1.8, '5 4'))
  parts.push(geo123Line(gx(6), gy(-1), gx(-6), gy(-1), c123.green, 1.8, '5 4'))
  // the original pair (amber) and the reflections
  parts.push(geo123Dot(gx(-2), gy(3), c123.amber, 4.5))
  parts.push(geo123Dot(gx(6), gy(-1), c123.amber, 4.5))
  parts.push(geo123Dot(gx(-2), gy(-3), c123.teal, 4))
  parts.push(geo123Dot(gx(6), gy(1), c123.teal, 4))
  parts.push(geo123Dot(gx(2), gy(3), c123.green, 4))
  parts.push(geo123Dot(gx(-6), gy(-1), c123.green, 4))
  parts.push(geo123Txt(gx(-2), gy(3) - 16, 'A (−2, 3)', 10.5, c123.amber, 'middle', '700'))
  parts.push(geo123Txt(gx(6) + 12, gy(-1) + 4, 'B (6, −1)', 10.5, c123.amber, 'start', '700'))
  parts.push(geo123Txt(gx(-2), gy(-3) + 20, '(−2, −3)', 10.5, c123.teal, 'middle', '700'))
  parts.push(geo123Txt(gx(6) + 12, gy(1) + 4, '(6, 1)', 10.5, c123.teal, 'start', '700'))
  parts.push(geo123Txt(gx(2) + 12, gy(3) - 4, '(2, 3)', 10.5, c123.green, 'start', '700'))
  parts.push(geo123Txt(gx(-6) - 12, gy(-1) + 4, '(−6, −1)', 10.5, c123.green, 'end', '700'))
  // census
  parts.push(geo123Txt(380, 388, 'reflect in the x-axis: the sign of y flips — (−2, 3) → (−2, −3) and (6, −1) → (6, 1)', 10.5, c123.teal, 'middle', '700'))
  parts.push(geo123Txt(380, 404, 'reflect in the y-axis: the sign of x flips — (−2, 3) → (2, 3) and (6, −1) → (−6, −1)', 10.5, c123.green, 'middle', '700'))
  return geo123Svg(760, 414, 'The reflected addresses: two points and their reflections in both axes, one sign flipping at a time', 'A wide unit grid with axes. Amber points at minus two three and six minus one are joined by dashed segments to their reflections: teal reflections with the y-sign flipped below and above, green reflections with the x-sign flipped left and right. Each reflected point is labelled with its ordered pair, and census rows state which sign flips in which axis.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — collinearity by slopes (u = 44 px): the        */
/* ghost (1,2),(3,4),(5,6) with both slopes 1, against the near miss   */
/* (5,7) whose slope from (3,4) is 3/2 — off the line                  */
/* ------------------------------------------------------------------ */
const geo123S2 = (): string => {
  const parts: string[] = []
  const u = 44
  const gx = (x: number): number => 110 + x * u
  const gy = (y: number): number => 392 - y * u
  parts.push(geo123Txt(380, 16, 'S2 — COLLINEARITY BY SLOPES: THE GHOST AND THE NEAR MISS', 13, c123.ink, 'middle', '700'))
  parts.push(geo123Grid(gx(0), gy(8), 7, 8, u))
  parts.push(geo123Arrow(96, gy(0), 448, gy(0), c123.ink, 2.4))
  parts.push(geo123Arrow(gx(0), 406, gx(0), 28, c123.ink, 2.4))
  parts.push(geo123Txt(458, gy(0) + 5, 'x', 12, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(0) + 12, 36, 'y', 12, c123.ink, 'start', '700'))
  // the ghost line y = x + 1, drawn dashed to the grid edge
  parts.push(geo123Line(gx(0), gy(1), gx(6), gy(7), c123.faint, 1.6, '6 4'))
  // the two teal segments with the shared point
  parts.push(geo123Line(gx(1), gy(2), gx(3), gy(4), c123.teal, 2.6))
  parts.push(geo123Line(gx(3), gy(4), gx(5), gy(6), c123.teal, 2.6))
  // the staircase on the first segment
  parts.push(geo123Line(gx(1), gy(2), gx(3), gy(2), c123.orange, 1.8, '5 4'))
  parts.push(geo123Line(gx(3), gy(2), gx(3), gy(4), c123.orange, 1.8, '5 4'))
  parts.push(geo123RA(gx(3), gy(2), -1, 0, 0, -1, 10, c123.red))
  parts.push(geo123Txt(198, 296, 'run 2', 10.5, c123.orange, 'middle', '700'))
  parts.push(geo123Txt(gx(3) + 8, 264, 'rise 2', 10.5, c123.orange, 'start', '700'))
  parts.push(geo123Txt(176, 250, 'slope = 1', 11, c123.teal, 'end', '700'))
  // the near-miss staircase: (3,4) -> (5,7)
  parts.push(geo123Line(gx(3), gy(4), gx(5), gy(4), c123.orange, 1.8, '5 4'))
  parts.push(geo123Line(gx(5), gy(4), gx(5), gy(7), c123.orange, 1.8, '5 4'))
  parts.push(geo123Txt(286, 238, 'run 2', 10.5, c123.orange, 'middle', '700'))
  parts.push(geo123Txt(gx(5) + 8, 160, 'rise 3', 10.5, c123.orange, 'start', '700'))
  parts.push(geo123Txt(344, 132, 'slope = 3/2', 11, c123.amber, 'start', '700'))
  parts.push(geo123Line(gx(3), gy(4), gx(5), gy(7), c123.amber, 2.2, '6 4'))
  // the points
  parts.push(geo123Dot(gx(1), gy(2), c123.ink, 4))
  parts.push(geo123Dot(gx(3), gy(4), c123.ink, 4))
  parts.push(geo123Dot(gx(5), gy(6), c123.ink, 4))
  parts.push(geo123Dot(gx(5), gy(7), c123.amber, 5))
  parts.push(geo123Txt(gx(1), gy(2) + 22, '(1, 2)', 10.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(3) - 12, gy(4) + 4, '(3, 4)', 10.5, c123.ink, 'end', '700'))
  parts.push(geo123Txt(gx(5) - 12, gy(6) + 4, '(5, 6)', 10.5, c123.ink, 'end', '700'))
  parts.push(geo123Txt(gx(5) + 12, gy(7) - 4, '(5, 7)', 10.5, c123.amber, 'start', '700'))
  // census
  parts.push(geo123Txt(380, 418, 'slopes (1,2)→(3,4) = (4−2)/(3−1) = 1 and (3,4)→(5,6) = (6−4)/(5−3) = 1 — equal slopes + the shared point (3, 4) ⟹ ONE line', 10.5, c123.teal, 'middle', '700'))
  parts.push(geo123Txt(380, 434, 'the near miss: slope (3,4)→(5,7) = (7−4)/(5−3) = 3/2 ≠ 1 — off the line by half a unit of slope per unit of run', 10.5, c123.amber, 'middle', '700'))
  return geo123Svg(760, 446, 'Collinearity by slopes: equal slopes through a shared point make one line, and the lifted vertex with slope three-halves is off it', 'A unit grid with axes. Two teal segments join one-two to three-four to five-six, all sitting on a dashed diagonal line, with an orange staircase showing run two and rise two, slope one. An amber dashed segment rises from three-four to five-seven with a staircase of run two and rise three, slope three-halves. Census rows state the equal-slope collinearity verdict and the near-miss verdict.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the circle membership census (compact plate,   */
/* u = 30 px): centre C(3,−2) at screen (380,240), r = 150 px; the     */
/* witnesses (6,2), (7,1) ON, (0,0) INSIDE at √13, (10,−2) OUTSIDE     */
/* ------------------------------------------------------------------ */
const geo123S3 = (): string => {
  const parts: string[] = []
  const cx = 380, cy = 240, r = 150
  const px = (x: number): number => 380 + (x - 3) * 30
  const py = (y: number): number => 240 - (y + 2) * 30
  parts.push(geo123Txt(380, 18, 'S3 — THE MEMBERSHIP CENSUS ON (x−3)² + (y+2)² = 25', 13, c123.ink, 'middle', '700'))
  parts.push(geo123Arrow(200, 240, 650, 240, c123.ink, 2.2))
  parts.push(geo123Arrow(380, 410, 380, 70, c123.ink, 2.2))
  parts.push(geo123Txt(660, 245, 'x', 12, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(392, 80, 'y', 12, c123.ink, 'start', '700'))
  parts.push(geo123Circ(cx, cy, r, c123.amber, 2.8))
  parts.push(geo123Dot(cx, cy, c123.ink, 4.5))
  parts.push(geo123Txt(cx, cy + 22, 'C (3, −2)', 11, c123.ink, 'middle', '700'))
  parts.push(geo123Line(cx, cy, px(6), py(2), c123.teal, 2.2))
  parts.push(geo123Txt(414, 168, 'r = 5', 10.5, c123.teal, 'middle', '700'))
  parts.push(geo123Dot(px(6), py(2), c123.green, 4.5))
  parts.push(geo123Txt(px(6) + 12, py(2) - 6, '(6, 2)', 10.5, c123.green, 'start', '700'))
  parts.push(geo123Dot(px(7), py(1), c123.green, 4.5))
  parts.push(geo123Txt(px(7) + 12, py(1) - 6, '(7, 1)', 10.5, c123.green, 'start', '700'))
  parts.push(geo123Dot(px(0), py(0), c123.orange, 4.5))
  parts.push(geo123Line(cx, cy, px(0), py(0), c123.orange, 1.8, '5 4'))
  parts.push(geo123Txt(px(0) - 12, py(0) - 10, '(0, 0)', 10.5, c123.orange, 'end', '700'))
  parts.push(geo123Txt(312, 226, '√13 = 3.6055513', 10.5, c123.orange, 'end', '700'))
  parts.push(geo123Dot(px(10), py(-2), c123.mid, 4.5))
  parts.push(geo123Txt(px(10) + 12, py(-2) + 4, '(10, −2)', 10.5, c123.mid, 'start', '700'))
  parts.push(geo123Txt(px(10) + 12, py(-2) + 20, 'distance 7 > 5', 10.5, c123.mid, 'start', '600'))
  // census
  parts.push(geo123Txt(380, 424, '(6, 2): 9 + 16 = 25 — ON · (7, 1): 16 + 9 = 25 — ON', 10.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(380, 440, '(0, 0): 9 + 4 = 13 < 25 — INSIDE at √13 = 3.6055513 · (10, −2): 49 + 0 = 49 > 25 — OUTSIDE at 7', 10.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(380, 456, 'equal → on · less → inside · greater → outside: substitution decides, no compass needed', 10.5, c123.teal, 'middle', '600'))
  return geo123Svg(760, 466, 'The membership census: four addresses classified against the circle by substitution and comparison with twenty-five', 'A compact circle plate with axes. The amber circle is centred at three minus two with a teal radius to the green point six two. Green points at six two and seven one sit on the circle; an orange point at the origin is joined to the centre by a dashed segment labelled root thirteen, INSIDE; a violet point at ten minus two sits outside at distance seven. Census rows list the four substitution tests and the on-inside-outside trichotomy.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the isosceles right triangle (u = 48 px):     */
/* A(1,2), B(4,6), C(8,3); slopes 4/3 and −3/4 meeting at the red     */
/* right angle at B; sides AB = BC = 5, AC = √50 = 5√2 = 7.0710678    */
/* ------------------------------------------------------------------ */
const geo123S4 = (): string => {
  const parts: string[] = []
  const u = 48
  const gx = (x: number): number => 164 + x * u
  const gy = (y: number): number => 376 - y * u
  parts.push(geo123Txt(380, 16, 'S4 — THE ISOSCELES RIGHT TRIANGLE: 4/3 MEETS −3/4, SIDES 5, 5, 5√2', 13, c123.ink, 'middle', '700'))
  parts.push(geo123Grid(gx(0), gy(7), 9, 7, u))
  parts.push(geo123Arrow(148, gy(0), 626, gy(0), c123.ink, 2.4))
  parts.push(geo123Arrow(gx(0), 390, gx(0), 28, c123.ink, 2.4))
  parts.push(geo123Txt(636, gy(0) + 5, 'x', 12, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(0) + 12, 36, 'y', 12, c123.ink, 'start', '700'))
  // the triangle
  parts.push(geo123Poly([[gx(1), gy(2)], [gx(4), gy(6)], [gx(8), gy(3)]], c123.panel, 0.5, c123.mid, 2.8))
  // the right angle at B
  parts.push(geo123RA(gx(4), gy(6), -0.6, 0.8, 0.8, 0.6, 13, c123.red))
  // staircase AB
  parts.push(geo123Line(gx(1), gy(2), gx(4), gy(2), c123.orange, 1.8, '5 4'))
  parts.push(geo123Line(gx(4), gy(2), gx(4), gy(6), c123.orange, 1.8, '5 4'))
  parts.push(geo123RA(gx(4), gy(2), -1, 0, 0, -1, 10, c123.red))
  parts.push(geo123Txt(284, 272, 'run 3', 10.5, c123.orange, 'middle', '700'))
  parts.push(geo123Txt(gx(4) + 10, 186, 'rise 4', 10.5, c123.orange, 'start', '700'))
  // staircase BC
  parts.push(geo123Line(gx(4), gy(6), gx(8), gy(6), c123.orange, 1.8, '5 4'))
  parts.push(geo123Line(gx(8), gy(6), gx(8), gy(3), c123.orange, 1.8, '5 4'))
  parts.push(geo123RA(gx(8), gy(6), -1, 0, 0, 1, 10, c123.red))
  parts.push(geo123Txt(452, 78, 'run 4', 10.5, c123.orange, 'middle', '700'))
  parts.push(geo123Txt(gx(8) + 10, 164, 'rise −3', 10.5, c123.orange, 'start', '700'))
  // side labels
  parts.push(geo123Txt(266, 196, 'AB = 5', 10.5, c123.teal, 'end', '700'))
  parts.push(geo123Txt(470, 140, 'BC = 5', 10.5, c123.teal, 'start', '700'))
  parts.push(geo123Txt(380, 308, 'AC = √50 = 5√2 = 7.0710678', 10.5, c123.ink, 'middle', '700'))
  // the vertices
  parts.push(geo123Dot(gx(1), gy(2), c123.ink, 4.5))
  parts.push(geo123Dot(gx(4), gy(6), c123.amber, 5))
  parts.push(geo123Dot(gx(8), gy(3), c123.ink, 4.5))
  parts.push(geo123Txt(gx(1), gy(2) + 24, 'A (1, 2)', 10.5, c123.ink, 'middle', '700'))
  parts.push(geo123Txt(gx(4), gy(6) - 18, 'B (4, 6)', 11, c123.amber, 'middle', '700'))
  parts.push(geo123Txt(gx(8), gy(3) + 24, 'C (8, 3)', 10.5, c123.ink, 'middle', '700'))
  // census
  parts.push(geo123Txt(380, 396, 'slopes AB = 4/3 and BC = −3/4, product (4/3)·(−3/4) = −1 — the right angle at B, computed', 10.5, c123.teal, 'middle', '700'))
  parts.push(geo123Txt(380, 412, 'Pythagoras agrees: AB² + BC² = 25 + 25 = 50 = AC² — an isosceles right triangle, certified twice', 10.5, c123.teal, 'middle'))
  return geo123Svg(760, 424, 'The isosceles right triangle: legs of 5 and 5 at a computed right angle, hypotenuse five root two', 'A unit grid with axes. The shaded triangle has vertices at one two, four six and eight three, with a red right-angle mark at four six between the two sides. Dashed orange staircases show run three rise four on the first side and run four rise minus three on the second. Side labels give five, five and the square root of fifty, about seven point zero seven. Census rows state the slope product minus one and the Pythagorean check twenty-five plus twenty-five equals fifty.', parts)
}

/* -- FIGURE BUILDERS LAND ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* GEOMETRY lesson 12.3 — the final lesson of the book                 */
/* ------------------------------------------------------------------ */
export const lessonGeo123: Lesson = {
  id: 'geo-the-doorstep-figures-acquire-addresses',
  number: '12.3',
  title: 'The Doorstep: Figures Acquire Addresses',
  concepts: ['coordinate address', 'the ordered pair', 'distance formula', 'midpoint formula', 'shoelace area', 'section formula', 'slope and perpendicularity', 'the circle equation', 'Descartes 1637', 'the locus handoff'],
  objectives: [
    'Say why a line needs ONE number but the plane needs a PAIR — the vertical-line collision — and read any ordered pair straight into its quadrant by the sign census (+, +), (−, +), (−, −), (+, −), with axis addresses correctly exempt from every quadrant',
    'Prove the distance formula from this book\u2019s own Pythagoras (Lesson 4.4) and run it on the pinned witnesses — d((0,0),(3,4)) = 5, d((1,2),(4,6)) = 5, d((−2,3),(6,−1)) = √80 = 8.9442719, d((0,0),(8,15)) = 17 — spotting the 3-4-5 and 8-15-17 triples before computing',
    'Average two endpoints into their midpoint — witness (2, 1) from (−2, 3) and (6, −1), witness (4, 7.5) from (0, 0) and (8, 15) — and backtrack: given the midpoint and one endpoint, recover the other by the endpoint-sum machine',
    'Run the shoelace on addressed polygons — the collinear witness (1,2), (3,4), (5,6) pricing 0, the near miss (5,7) pricing 1, the rectangle pricing 24 — and test collinearity as area zero',
    'Price the section formula (the 1:2 split of (0,0)→(6,9) lands on (2, 3)) and the centroid\u2019s 2:1 division of every median — AG = √13 = 3.6055513, GM = √13/2 = 1.8027756, ratio exactly 2 — the median priced by addresses',
    'Convert direction to slope (4/3 with its perpendicular −3/4, product −1 — the first coordinate proof of a chapter-2 fact) and the circle to its equation (x−3)² + (y+2)² = 25 with on-circle witnesses (6, 2) and (7, 1) and the inside witness (0, 0) at √13 — then name the handoff honestly: Coordinate Geometry owns the full machine, Trigonometry the triangle\u2019s measuring',
  ],
  prerequisites: [
    'geo-pythagoras-proved-the-theorem-earned',
    'geo-the-midpoint-theorem-and-the-trapezium',
    'geo-areas-of-rectangles-parallelograms-and-triangles',
  ],
  sources: ['geo-ch12-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — a book of figures without addresses                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'A book full of figures, and not one address' },
    {
      kind: 'para',
      text: 'Look back across the eleven chapters behind this one and notice what is missing. The congruence proofs of chapter 3 fold one triangle onto another; the transversal census of chapter 2 counts eight angles around a crossing; the circle theorems of chapter 7 chase chords and tangents around an unnamed centre; the areas of chapter 9 cut regions into strips and reassemble them. In every one of them the points carry names — A, B, C, P, M — and a name is a label, not a location. A label lets us point at a point and argue about it; it never lets us compute with it. Ask this book, as it stood, where exactly the midpoint of two given points sits, and the honest answer is a construction: compasses, straightedge, the discipline of chapter 8. Ask how far apart two points lie, and the answer is a segment to be walked off against a ruler. Every proof in this book is a shape argument — true, rigorous, and completely silent about position. The figures have lived address-less from postulate one to the theorem map. This final lesson changes the terms: every point of the plane receives an address, a pair of numbers, and a dozen chapters of geometry turn into arithmetic that anyone can check.',
    },
    {
      kind: 'para',
      text: 'The scene of the change is Leiden, in the Netherlands, in 1637. René Descartes has just published the Discours de la méthode, and — as philosophical books with risky opinions liked to do — he backs the argument with three technical essays appended at the back: the Dioptrics on light, the Meteors on the weather, and, last, running to roughly 115 pages, La Géométrie. The essay is a strange, brilliant, famously difficult book — Descartes says in its opening pages that he has deliberately left gaps so that others may have the pleasure of filling them — but buried in it is one of the half-dozen great ideas in the history of mathematics. A geometric condition, it argues — a statement about a curve, a locus, a construction problem — can be turned into an equation in two unknowns, and then handled with the ordinary algebra of solve, substitute, simplify. Shape becomes algebra; construction becomes computation. The idea is the doorstep this whole lesson stands on, and the last door of this book.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'La Géométrie — Leiden, 1637: the honest census',
      text: 'René Descartes published La Géométrie at Leiden in 1637, as one of three essays appended to the Discours de la méthode (the other two are the Dioptrics and the Meteors); the geometry itself ran about 115 pages. Its celebrated move: turn a geometric condition into an equation in two unknowns. Now the honesty, because the legend has grown a skin the 1637 text never wore. The actual pages of La Géométrie contain NO pair of perpendicular axes drawn across the page, NO marked origin, NO ordered pair written in the modern form (x, y), NO negative coordinates, and NO quadrants — none of the furniture of the modern picture. What Descartes actually worked with is subtler and stranger to our eyes: ONE reference line, with lengths measured along it and perpendicular to it — an address system improvised problem by problem, not a fixed grid for the whole plane. The modern Cartesian plane — two perpendicular number axes, a marked origin, four quadrants, negative addresses — is a consolidation built by the century after him, and it carries his Latinized name, Cartesius, as its badge. This lesson builds the modern plane, and keeps the history straight while doing it.',
    },
    {
      kind: 'para',
      text: 'So the honest spine of the lesson runs on two rails. Rail one: build the modern plane cleanly — axes, origin, quadrants, signed addresses — the furniture the century after Descartes agreed on. Rail two: prove every formula of the address machine from THIS book\u2019s own theorems, each one traced to the chapter that earned it. The distance formula is Pythagoras, proved in Lesson 4.4 and put to work the same afternoon. The midpoint formula is the averaging face of the midline world of Lesson 6.2. The area machine descends from the rectangles and triangles of Lesson 9.1. The perpendicularity criterion converts a chapter-2 definition into arithmetic. The circle equation is chapter 7\u2019s locus sentence rewritten in addresses. Nothing here is new geometry: it is the same geometry wearing numbers — which is what Descartes promised, and what the century after him delivered.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What an address buys',
      text: 'A proof, said the first eleven chapters, is a shape argument: superpose, cut, chase the angle, quote the postulate. An address adds a second currency: a proof can now be a computation. Take any two points and the distance between them stops being a drawn segment and becomes a number — computable, checkable, immune to drafting error. Take three points and collinearity stops being an eyeball judgment and becomes area zero, decided by a formula. Take a circle and membership stops being a picture and becomes a test: substitute the address, compare with the square of the radius. None of this replaces the shape arguments — they remain the reasons the formulas are TRUE — but it changes who can participate. Anyone with arithmetic can now verify what once needed a geometer\u2019s eye. That is the democratizing move of 1637, and it is why the doorstep matters more than any single formula on it.',
    },
    {
      kind: 'para',
      text: 'The machine comes in eight stations, in this order. First, addresses themselves: why one number cannot address a plane point, the pair that can, and the sign census of the four quadrants. Second, distance. Third, the midpoint. Fourth, area by the shoelace, with collinearity as its zero case. Fifth, the section formula and the centroid\u2019s famous 2:1 division of a median. Sixth, slope — parallel as equal slopes, perpendicular as product −1. Seventh, the circle equation, the address form of a locus sentence. Eighth, the history close and the handoff: what Descartes actually wrote, what Fermat wrote independently, and which two books receive this machine next. Every number in every figure below is computed before it is drawn; every formula is proved from a named lesson; every historical claim is pinned to its source. The doorstep is the last page of this book — and, in a precise sense we will name at the end, the first page of the next one.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the address idea — one number, then a pair                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One number, then a pair: the address of a point' },
    {
      kind: 'para',
      text: 'Start with the line, because the line is honest about what it needs. A number line is an address system for a line: choose a zero, choose a unit, choose a positive direction — and every point of the line receives exactly one number, its signed distance from zero. The point at address 3 sits three units in the positive direction; the point at −2 sits two units the other way. One number per point, one point per number: a perfect one-to-one census. This is the ruler you have used since you first measured anything, and it works because a line is one-dimensional — there is exactly one direction to get lost in, so one number pins everything down.',
    },
    {
      kind: 'para',
      text: 'Now try the same trick on the plane and watch it fail. Lay down one reference line, give it addresses, and try to address a point that is not on it. The natural move is to drop a perpendicular and read the station where it lands — say, station 3. But the perpendicular at station 3 is an entire line of points: the point one unit up, the point two units up, the point at every height whatsoever, all of them dropping to the same station, all of them claiming the single address 3. One number, infinitely many claimants: collision. Figure B2 draws the failure on the left — three points strung along the vertical at 3, one shared number — and the repair on the right: give every point TWO numbers, the station along the reference line AND the height above it. The pair separates what the single number blurred: (3, 1), (3, 2), (3, 3), (3, 4) — same first number, different second, four points, four addresses, no collision. The plane is two-dimensional; it needs a pair, and the pair needs an order.',
    },
    {
      kind: 'figure',
      caption: 'Why one number cannot address a plane point. Left: a single reference line with a station at 3 — the perpendicular there carries infinitely many points, and every one of them would claim the single address 3 (three drawn, orange); a one-number census of the plane collapses into collision. Right: the pair repairs it — with two perpendicular axes, the same vertical line is the line x = 3 (teal), and its points carry distinct addresses (3, 1), (3, 2), (3, 3), (3, 4) (green), the first number fixed, the second free. A line needs one number; the plane needs an ordered pair.',
      svg: geo123B2(
        'The collision figure: one reference line whose perpendicular at station 3 carries many points sharing one number, versus the plane where ordered pairs separate them',
        'Two panels divided by a faint rule. The left panel shows a horizontal ink line with ticks at 2, 3 and 4, the tick at 3 in amber; a dashed orange vertical rises from station 3 carrying three orange dots, with a note that a single number cannot separate them. The right panel shows perpendicular x and y axes through an origin O; a teal vertical line labelled x equals 3 carries four green dots labelled with the ordered pairs 3 comma 1, 3 comma 2, 3 comma 3 and 3 comma 4. Notes beneath state that a line needs one number and the plane a pair.',
      ),
    },
    {
      kind: 'para',
      text: 'Fix the furniture. Two perpendicular number lines — the x-axis running horizontal, the y-axis running vertical — cross at the origin, the point O whose address is (0, 0). Every point P of the plane is addressed by the ordered pair (x, y): x is the signed count of units along the horizontal direction (positive to the right, negative to the left), y the signed count along the vertical (positive upward, negative downward). Read it mechanically: from O, walk x units left or right, then y units up or down, and you are standing on P. The order is a convention with a memory hook that never fails — x before y, alphabetical, the same left-to-right order in which the axes appear in every book since the consolidators agreed on the picture. And ordered is load-bearing: (3, 4) and (4, 3) are different points, three-along-four-up against four-along-three-up, and Figure B1 marks (3, 4) and (1, 2) as two different residents of the same quadrant with two different stories.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Cartesian plane and the address of a point',
      text: 'The Cartesian plane is a pair of perpendicular number lines — the x-axis and the y-axis — meeting at the origin O = (0, 0), with the positive x-direction to the right and the positive y-direction upward. The address of a point P is the ordered pair (x, y): x counts signed units along the horizontal, y counts signed units along the vertical. Every point has exactly one address, and every ordered pair names exactly one point — the one-to-one census that a single number could not deliver for the plane. The sign pair of an address is its quadrant passport: (+, +) is quadrant I (upper right), (−, +) quadrant II (upper left), (−, −) quadrant III (lower left), (+, −) quadrant IV (lower right) — numbered counterclockwise from the upper right. Addresses with a zero — (x, 0) on the x-axis, (0, y) on the y-axis — belong to no quadrant at all. The plane is called Cartesian after Cartesius, the Latinized name of Descartes: named by the century that consolidated his idea, not by the 1637 text itself.',
    },
    {
      kind: 'figure',
      caption: 'The addressed plane, drawn true to scale at 52 pixels per unit, with the grid running from x = −3 to 7 and y = −2 to 5. The four quadrant chips (amber-rimmed) carry the sign census: I · (+, +), II · (−, +), III · (−, −), IV · (+, −). Five addressed points: the origin O = (0, 0), (1, 2) and (3, 4) in quadrant I, (−2, 3) in quadrant II, (6, −1) in quadrant IV. Beneath the segment from (−2, 3) to (6, −1) hangs the dashed 8×4 right triangle (orange legs, red right angle): run 8, rise −4 — and the hypotenuse (teal) that the next section will price at √80 = 8.9442719. The addresses may sit in different quadrants; the distance machine will not care.',
      svg: geo123B1(
        'The addressed plane: axes, quadrant sign chips, five addressed points, and the segment from minus two three to six minus one drawn as the hypotenuse of a dashed eight-by-four right triangle',
        'A light unit grid with horizontal and vertical axes meeting at the origin O. Four rounded chips label the quadrants with their sign pairs: one upper right, two upper left, three lower left, four lower right. Points are marked at zero zero, one two, three four, minus two three and six minus one, each labelled with its ordered pair. An orange dashed right triangle with legs 8 and 4 hangs beneath the segment from minus two three to six minus one, the right angle marked in red, the hypotenuse in teal labelled d equals the square root of 80 equals 8.9442719. Census rows beneath the grid restate the run, rise and hypotenuse computation.',
      ),
    },
    {
      kind: 'table',
      caption: 'The quadrant census: the sign pair of an address is its passport. Read the signs in order — x first, y second — and the quadrant numbers run counterclockwise from the upper right: I, II, III, IV. The last two rows are the exam\u2019s favourite trap: an address carrying a zero lives ON an axis and belongs to NO quadrant; the origin carries two zeros and belongs to neither axis-quadrant game.',
      head: ['address shape', 'quadrant', 'region of the plane', 'example witness'],
      rows: [
        ['(+, +)', 'I', 'upper right', '(3, 4) and (1, 2) — Figure B1\u2019s quadrant-I residents'],
        ['(−, +)', 'II', 'upper left', '(−2, 3) — the √80 hypotenuse\u2019s left end'],
        ['(−, −)', 'III', 'lower left', '(−4, −1) — the reflection of (4, 1) through the origin'],
        ['(+, −)', 'IV', 'lower right', '(6, −1) — the √80 hypotenuse\u2019s right end'],
        ['(x, 0), x ≠ 0', '— none', 'on the x-axis', 'a zero in the address: no quadrant'],
        ['(0, y), y ≠ 0', '— none', 'on the y-axis', 'a zero in the address: no quadrant'],
      ],
    },
    {
      kind: 'para',
      text: 'Read Figure B1 the way the census demands, sign by sign. The point (3, 4) carries (+, +): three right, four up, quadrant I. The point (1, 2) carries (+, +) as well — the census does not care how FAR into the quadrant you sit, only which side of each axis. The point (−2, 3) carries (−, +): two left, three up, quadrant II. The point (6, −1) carries (+, −): six right, one down, quadrant IV. And the origin (0, 0) carries two zeros — on both axes, in no quadrant, the fixed point every address is measured from. The two amber points of the figure, (−2, 3) and (6, −1), were not chosen at random: they live in different quadrants, on opposite sides of both axes, and the teal segment joining them crosses the plane diagonally — and in the next section that segment acquires a length computed from nothing but the two addresses. The dashed 8×4 right triangle hanging beneath it is the engine already warming up.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The three address traps',
      text: 'Trap one, the swap: (3, 4) is not (4, 3). The pair is ORDERED, and one transposed answer lands a reflection away, across the diagonal line through the origin — the single most common coordinate mark lost in examinations. Trap two, the quadrant rush: a point ON an axis has a zero in its address and belongs to NO quadrant — answering “quadrant I” for (5, 0) is the classic lost mark, and the origin (0, 0) belongs to no quadrant twice over. Trap three, the taxicab: the gap between (−2, 3) and (6, −1) is NOT |6 − (−2)| + |−1 − 3| = 8 + 4 = 12. That is the distance a taxi drives on a street grid, block by block. The distance a crow flies is the hypotenuse of the dashed 8×4 right triangle — √80 = 8.9442719 — and the next section proves it. Legs do not add; they square and sum.',
    },
    {
      kind: 'para',
      text: 'Here is the whole machine on one card — six instruments, each one proved in this lesson from a chapter you have already earned:',
    },
    {
      kind: 'list',
      items: [
        'Distance — the crow-fly gap between two addresses, proved from Pythagoras (Lesson 4.4); witnesses 5, 5, √80 = 8.9442719 and 17',
        'Midpoint — the average of the endpoints, the arithmetic face of the midline world (Lesson 6.2); witnesses (2, 1) and (4, 7.5)',
        'Shoelace area — a polygon\u2019s area from its addresses alone, descended from the rectangles and triangles of Lesson 9.1; witnesses 0, 1 and 24',
        'Section and centroid — a segment split in any ratio, and the triangle\u2019s balance point with its 2:1 medians; witness (2, 3) with AG = √13 = 3.6055513 and GM = √13/2 = 1.8027756',
        'Slope — direction as a number: parallel means equal slopes, perpendicular means product −1; witnesses 4/3 and −3/4',
        'The circle equation — chapter 7\u2019s locus sentence in address form; witness (x−3)² + (y+2)² = 25',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 2. distance — Pythagoras pays the addresses                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Distance: Pythagoras pays the addresses' },
    {
      kind: 'para',
      text: 'Here is the first question the addresses were built to answer. Two points are given — not drawn, not constructed, just ADDRESSED — and the gap between them is wanted. The old book answers with a ruler or a construction; the new book has nothing to measure with, only two ordered pairs. But Lesson 4.4 already built exactly the engine this needs: in a right triangle, the square on the hypotenuse is the sum of the squares on the legs — Pythagoras, earned the hard way across that chapter. All that is missing is the right triangle itself, and the grid hands it over for free. Draw the horizontal through one point and the vertical through the other: they meet at a right angle — both are parallel to the axes, and the axes are perpendicular by construction — and the segment joining the original two points is the hypotenuse. One triangle from the furniture, one theorem from chapter 4, and distance becomes a formula.',
    },
    {
      kind: 'derivation',
      title: 'The distance formula, from Lesson 4.4\u2019s Pythagoras',
      statement: 'Claim: the distance between any two addresses (x₁, y₁) and (x₂, y₂) is d = √((x₂−x₁)² + (y₂−y₁)²) — proved by building one right triangle and quoting one theorem.',
      steps: [
        {
          label: 'Build the right triangle',
          formula: '(x_{1}, y_{1}),\\ (x_{2}, y_{2}) \\;\\Rightarrow\\; \\text{the corner } (x_{2}, y_{1})',
          explanation: 'Join the two points by three segments: the horizontal from (x₁, y₁) to the corner (x₂, y₁), the vertical from that corner to (x₂, y₂), and the slant joining the originals. The horizontal and the vertical meet at a right angle — each is parallel to an axis, and the axes are perpendicular — so the slant is the hypotenuse of a right triangle. Figure B3 draws the witness (1, 2)→(4, 6) with its corner at (4, 2).',
        },
        {
          label: 'Price the legs',
          formula: '\\text{run} = x_{2} - x_{1}, \\qquad \\text{rise} = y_{2} - y_{1}',
          explanation: 'The horizontal leg runs from x₁ to x₂, so its signed length is the run x₂ − x₁; the vertical leg runs from y₁ to y₂, the rise y₂ − y₁. Signed, not absolute — and that is deliberate. The rise from (−2, 3) to (6, −1) is −4, a downward trip, and the sign is about to die anyway: the next step squares both legs.',
        },
        {
          label: 'Quote Pythagoras (Lesson 4.4)',
          formula: 'd^{2} = (x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}',
          explanation: 'The slant is the hypotenuse, the legs are the run and the rise, and the theorem of Lesson 4.4 prices the hypotenuse: its square is the sum of the two leg-squares. The signs of run and rise die here — (−4)² = 16 exactly as 4² = 16 — which is why the formula never needs cases for quadrants.',
        },
        {
          label: 'Take the nonnegative root',
          formula: 'd = \\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}',
          explanation: 'Distance is a length, so the nonnegative square root is the answer — Equation (12.8). No quadrant cases, no sign discipline, no diagram: the same one-line machine for every pair of addresses in the plane, upper-left to lower-right included.',
        },
      ],
      result: 'Equation (12.8), the distance formula: one right triangle from the grid\u2019s furniture, one theorem from Lesson 4.4. It is the address machine\u2019s first instrument — and every instrument in the rest of this lesson is a costume worn by this one.',
    },
    {
      kind: 'equation',
      latex: 'd = \\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}} \\tag{12.8}',
      note: 'The distance between the addresses (x₁, y₁) and (x₂, y₂): the signed run x₂ − x₁ and rise y₂ − y₁, squared so the signs die, summed, rooted. Pinned witnesses: d((0,0),(3,4)) = √(9+16) = 5; d((1,2),(4,6)) = √(9+16) = 5; d((−2,3),(6,−1)) = √(64+16) = √80 = 8.9442719; d((0,0),(8,15)) = √(64+225) = 17.',
    },
    {
      kind: 'figure',
      caption: 'The distance staircase, drawn true to scale at 56 pixels per unit. From A = (1, 2) to B = (4, 6): the dashed orange staircase runs 3 units right (run = 4 − 1 = 3) and 4 units up (rise = 6 − 2 = 4), meeting at the corner (4, 2) with the red right angle; the teal hypotenuse is priced by Pythagoras at d = √(3² + 4²) = √25 = 5. The 3-4-5 triple is fully visible before the square root is taken — the craft the exam callout below turns into discipline.',
      svg: geo123B3(
        'The distance staircase: the segment from one-two to four-six as the hypotenuse of a dashed right triangle with legs 3 and 4, priced at 5 by Pythagoras',
        'A unit grid with axes. A dashed orange staircase runs from the point A at one two, three units right to the corner at four two, then four units up to B at four six, with a red right-angle mark at the corner. The teal hypotenuse joins A to B directly, labelled d equals the square root of three squared plus four squared, equals five. Census rows beneath restate the computation and credit Pythagoras from Lesson 4.4.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the four witnesses slowly, because each one teaches a different habit. First, d((0, 0), (3, 4)): run 3, rise 4, √(9 + 16) = √25 = 5 — the 3-4-5 triple, the first one every geometer memorizes. Second, d((1, 2), (4, 6)): run 4 − 1 = 3, rise 6 − 2 = 4 — the SAME legs from different addresses, and the same answer, 5. That repeat is a small theorem wearing a witness\u2019s coat: only the DIFFERENCES of coordinates enter the formula, so sliding both points by the same amount never changes the distance — the machine is blind to position. Third, d((−2, 3), (6, −1)): run 6 − (−2) = 8, rise −1 − 3 = −4, and √(64 + 16) = √80 = 8.9442719 — no triple, an honest surd (equivalently 4√5), and the figure to keep in mind whenever a question crosses quadrants. Fourth, d((0, 0), (8, 15)): run 8, rise 15, √(64 + 225) = √289 = 17 exactly — the 8-15-17 triple, integer to the last digit. Two triples, one surd, one repeat: the whole personality of the distance machine in four rows.',
    },
    {
      kind: 'table',
      caption: 'The distance witnesses: every row engine-computed before it was written. Rows one and two give the same value 5 from different address pairs — only coordinate DIFFERENCES enter the formula. Row three is the pinned surd, √80 = 8.9442719 (which simplifies to 4√5). Row four is the 8-15-17 triple landing exactly on 17. The last column names the triple to spot BEFORE computing — the discipline the exam callout drills.',
      head: ['address pair', 'run x₂−x₁', 'rise y₂−y₁', 'd = √(run² + rise²)', 'triple spotted'],
      rows: [
        ['(0, 0) → (3, 4)', '3', '4', '√(9 + 16) = √25 = 5', '3-4-5'],
        ['(1, 2) → (4, 6)', '3', '4', '√(9 + 16) = √25 = 5', '3-4-5, in another postcode'],
        ['(−2, 3) → (6, −1)', '8', '−4', '√(64 + 16) = √80 = 8.9442719', 'no triple — the honest surd'],
        ['(0, 0) → (8, 15)', '8', '15', '√(64 + 225) = √289 = 17', '8-15-17'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Spot the triple before you compute',
      text: 'Examiners build distance questions on Pythagorean triples, and the three that pay rent on this doorstep are 3-4-5, 5-12-13 and 8-15-17. The discipline: before touching any square root, compute the run and the rise and LOOK at them. Legs 3 and 4 promise 5; legs 5 and 12 promise 13; legs 8 and 15 promise 17. If the legs form a triple, the answer is an integer, and leaving it as √25 or √289 un-simplified can cost the final mark. If they do not — the 8-and-−4 row pricing √80 — leave the surd exact (√80, simplified to 4√5 if the paper asks) unless decimals are demanded, and then report √80 = 8.9442719. Two traps flank the craft. The postcode trap: (1, 2)→(4, 6) and (0, 0)→(3, 4) both price at 5, because distance cares about differences, not addresses — do not double the work when the legs repeat. The sign trap: from (−2, 3) to (6, −1) the rise is −1 − 3 = −4, not 4 − 1 = 3 — subtract second-minus-first in ONE consistent direction, then let the square kill the sign. Before trusting any keystroke, run the witness: √80 must return 8.9442719.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the address machine prices four gaps',
      steps: [
        'Set-up: four address pairs on the desk — (0, 0)→(3, 4), (1, 2)→(4, 6), (−2, 3)→(6, −1), (0, 0)→(8, 15) — and one freshly proved formula, Equation (12.8), built from the Pythagoras of Lesson 4.4.',
        'Pair one: run 3 − 0 = 3, rise 4 − 0 = 4 — the 3-4-5 triple declares itself before the root is taken, and d = √(3² + 4²) = √25 = 5.',
        'Pair two: run 4 − 1 = 3, rise 6 − 2 = 4 — the same legs from a different postcode, so d = 5 again; the machine has confirmed its own position-blindness on the first outing.',
        'Pair three: run 6 − (−2) = 8, rise −1 − 3 = −4 — no triple in sight, so the answer stays a surd: d = √(64 + 16) = √80 = 8.9442719, which the paper could also accept as 4√5.',
        'Pair four: run 8 − 0 = 8, rise 15 − 0 = 15 — the 8-15-17 triple: d = √(64 + 225) = √289 = 17 exactly, an integer with no rounding story attached.',
      ],
      answer: '5, 5, √80 = 8.9442719 (or 4√5), 17 — two triples spotted before computing, one honest surd kept exact, and one repeat proving the machine is blind to position.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the midpoint — averaging two addresses                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The midpoint: averaging two addresses' },
    {
      kind: 'para',
      text: 'Second question: given A = (x₁, y₁) and B = (x₂, y₂), where exactly is the midpoint of the segment AB? The old book constructs it — the perpendicular bisector of chapter 8, two arcs and a line — and the midpoint theorem of Lesson 6.2 proves its beautiful consequences for the midline of a triangle. The address book computes it, in one breath: average each coordinate. The midpoint is M = ((x₁ + x₂)/2, (y₁ + y₂)/2). The intuition is worth one slow sentence: as a point walks the segment from A to B, its x-coordinate grows steadily from x₁ to x₂ — so halfway along the walk, x has covered exactly half the total change and sits at the average; the y-coordinate does the same, and the halfway point of the walk is the midpoint of the segment.',
    },
    {
      kind: 'para',
      text: 'The shape book certifies the average, and Figure B4 shows how. Complete the dashed parallelogram whose opposite vertices are A and B — its other two corners are the axis-corner points P = (x₂, y₁) and Q = (x₁, y₂), the same corner the distance triangle used. The diagonals of a parallelogram bisect each other — the family tree of Lesson 6.1 — so the crossing point of AB and PQ is the midpoint of both, and the half-turn about that crossing (the rotations of Lesson 5.1) swaps A with B and P with Q while carrying the parallelogram onto itself. Now price the crossing by symmetry: a half-turn about the centre of a rectangle maps the x-range x₁-to-x₂ onto itself, so the centre sits at the average of the x\u2019s, and likewise at the average of the y\u2019s. The crossing point — the midpoint — is ((x₁ + x₂)/2, (y₁ + y₂)/2), certified by a turn, a parallelogram, and the symmetry of a rectangle: three chapters of this book, one line of arithmetic. (A proof by congruent triangles, no turns quoted, is built from scratch in the L6 exercises.)',
    },
    {
      kind: 'figure',
      caption: 'The midpoint machine, drawn true to scale at 52 pixels per unit. A = (−2, 3) and B = (6, −1) are opposite vertices of the dashed orange parallelogram (here a rectangle) whose other corners are the axis-corner points P = (6, 3) and Q = (−2, −1). The diagonals AB (teal, solid) and PQ (faint, dashed) cross at M = (2, 1) — the amber point — and the double red ticks certify AM = MB = √80/2 = √20 = 4.4721360. Beneath the grid, the averaging itself: x: (−2 + 6)/2 = 2, y: (3 + (−1))/2 = 1. The midline world of Lesson 6.2, turned into arithmetic.',
      svg: geo123B4(
        'The midpoint machine: the dashed rectangle on A minus two three and B six minus one, whose diagonals cross at the midpoint M equals two one, with equal-length ticks on both halves',
        'A unit grid with axes. A dashed orange rectangle has vertices at minus two three, six three, six minus one and minus two minus one. The teal diagonal from minus two three to six minus one crosses the faint dashed diagonal from six three to minus two minus one at the amber point M labelled two comma one. Red double ticks mark the two halves of the teal diagonal as equal, labelled as the square root of eighty over two, equal to four point four seven. Census rows beneath restate the coordinate averages.',
      ),
    },
    {
      kind: 'para',
      text: 'Run the witnesses. First, the pinned pair: the midpoint of (−2, 3) and (6, −1) is ((−2 + 6)/2, (3 + (−1))/2) = (4/2, 2/2) = (2, 1) — the amber point of Figure B4, sitting one unit right and one unit above the crossing of the axes, in quadrant I, exactly where the averaging said it would. Second, the 8-15-17 pair: the midpoint of (0, 0) and (8, 15) is ((0 + 8)/2, (0 + 15)/2) = (4, 7.5) — and the decimal is not a mistake but a moral: halves of odd numbers end in .5, and the address system absorbs that without ceremony. This midpoint has a chapter-7 echo, too: the segment from (0, 0) to (8, 15) is the hypotenuse of a right triangle, and the midpoint of a hypotenuse is equidistant from all three vertices — the centre of the circle through the triangle, at distance 17/2 = 8.5 from each. The averaging machine just quietly computed a circumcentre.',
    },
    {
      kind: 'para',
      text: 'The machine runs backwards as naturally as forwards — the backtracking habit that examiners love to test. The midpoint formula says M is the average of the endpoints, which rearranges into the endpoint-sum machine: A + B = 2M, the addresses adding coordinate-wise. Given the midpoint and ONE endpoint, the other endpoint is B = 2M − A, doubling the midpoint and subtracting the known end. Round trip on the pinned witness: if M = (2, 1) and A = (−2, 3), then B = (4 − (−2), 2 − 3) = (6, −1) — the machine recovers the far end it started from. And the arithmetic cross-checks the shape book\u2019s claim directly: d((−2, 3), (2, 1)) = √(4² + (−2)²) = √20 = 4.4721360, and d((2, 1), (6, −1)) = √(4² + (−2)²) = √20 = 4.4721360 — equal halves, exactly √80/2, as the double ticks of Figure B4 certified.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the shoelace — area from addresses alone                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The shoelace: area from addresses alone' },
    {
      kind: 'para',
      text: 'Lesson 9.1 built every area in this book from one discipline: base times height, with the height dropped by a perpendicular. It works everywhere, but it needs a CHOICE — which side is the base, where does the perpendicular land — and in address language it needs a construction we would rather not perform. The address machine offers something bolder: a formula that eats the vertex addresses of a polygon and returns its area, with no base chosen and no perpendicular dropped. For a triangle with vertices (x₁, y₁), (x₂, y₂) and (x₃, y₃), listed in order around the shape, the area is half the absolute value of x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂) — Equation (12.9). The name comes from the pattern of the multiplications on the written page: each x multiplies the y on each side of it, and the pen criss-crosses down the list like a shoe being laced.',
    },
    {
      kind: 'para',
      text: 'Why should such a formula work? Here is the honest one-paragraph reason, with the full proof delegated where it belongs. Join the origin to each edge of the polygon in turn: the triangle is now wrapped in a fan of three triangles, each with one vertex at the origin, and each priced by Lesson 9.1\u2019s discipline — the signed area of the triangle on addresses (x₁, y₁), (x₂, y₂) with the origin is exactly ½(x₁y₂ − x₂y₁), positive when the walk from the first address to the second turns counterclockwise, negative when it turns clockwise. Walking around the polygon and adding the signed fan-triangles, everything outside the polygon cancels against the neighbour\u2019s overlap — signed bookkeeping, the same trick the trapezium strips of Lesson 9.1 played on the midline — and what survives is the area of the polygon itself, signed by the walking direction. The absolute value at the end erases the direction. That is the whole idea; the epsilon discipline of the cancellation belongs to the Coordinate Geometry book waiting behind this doorstep, and it is flagged as owed.',
    },
    {
      kind: 'equation',
      latex: 'A = \\tfrac{1}{2}\\,\\Bigl|\\, x_{1}(y_{2} - y_{3}) + x_{2}(y_{3} - y_{1}) + x_{3}(y_{1} - y_{2}) \\,\\Bigr| \\tag{12.9}',
      note: 'The shoelace for a triangle whose vertex addresses (x₁, y₁), (x₂, y₂), (x₃, y₃) are listed in order. Each x multiplies the difference of its neighbours\u2019 y-coordinates; sum, halve, take the absolute value. Pinned witnesses: (1,2), (3,4), (5,6) → 0, the collinear ghost; (1,2), (3,4), (5,7) → 1, the near miss; the rectangle (0,0), (6,0), (6,4), (0,4) → 24.',
    },
    {
      kind: 'figure',
      caption: 'The shoelace plate: the collinear ghost and the near miss, both true to scale at 40 pixels per unit. Left: the three addresses (1, 2), (3, 4), (5, 6) sit exactly on one dashed line — the shoelace prices the \u201ctriangle\u201d at ½|−2 + 12 − 10| = ½·0 = 0: area zero, collinear. Right: lift ONE vertex one unit, (5, 6) → (5, 7), and the machine prices the new triangle at ½|−3 + 15 − 10| = ½·2 = 1 — one unit of lift creates one unit of area. The ghost point stays on the figure (hollow) with the +1 lift marked. The shoelace hears everything: a single changed digit turns a line into a triangle.',
      svg: geo123B5(
        'The shoelace plate: the collinear triple one-two, three-four, five-six pricing area zero, against the near miss with the third vertex lifted to five-seven pricing area one',
        'Two unit grids side by side. The left grid shows three hollow dots at one two, three four and five six sitting exactly on a dashed diagonal line, with the shoelace computation beneath giving half of zero, area zero, collinear. The right grid shows the shaded triangle one two, three four, five seven with the ghost point five six drawn hollow below the lifted vertex, an orange plus-one lift mark between them, and the shoelace computation beneath giving half of two, one unit of area.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk the three witnesses. The ghost: 1(4 − 6) + 3(6 − 2) + 5(2 − 4) = −2 + 12 − 10 = 0, so the area is ½·|0| = 0 — and a triangle of area zero is no triangle at all: the three addresses lie on one straight line (they sit on the line y = x + 1, as the dashed ghost of Figure B5 shows). The near miss: change ONE digit, (5, 6) → (5, 7), and the sum becomes 1(4 − 7) + 3(7 − 2) + 5(2 − 4) = −3 + 15 − 10 = 2, area ½·|2| = 1 — a genuine triangle of exactly one square unit, the thin sliver the right panel shades. The rectangle: list (0, 0), (6, 0), (6, 4), (0, 4) in walking order and the criss-cross sum is (0 − 0) + (24 − 0) + (24 − 0) + (0 − 0) = 48, area ½·|48| = 24 — in exact agreement with the base-times-height of Lesson 9.1, 6 × 4 = 24, and proof that the machine handles four-sided figures as happily as three-sided ones. Three rows, three lessons: the machine detects collinearity, it detects near-collinearity, and it agrees with the old book wherever the old book can check.',
    },
    {
      kind: 'table',
      caption: 'The shoelace census: three witnesses, every number engine-computed. Row one prices the collinear ghost at exactly 0. Row two prices the near miss at exactly 1 — one unit of lift on one vertex. Row three prices the rectangle at 24, agreeing with the 6 × 4 of Lesson 9.1 — and shows the machine extending past triangles: list the vertices of any polygon in walking order and the same criss-cross prices it.',
      head: ['vertices (in order)', 'the criss-cross sum', 'area', 'verdict'],
      rows: [
        ['(1, 2), (3, 4), (5, 6)', '1(4−6) + 3(6−2) + 5(2−4) = −2 + 12 − 10 = 0', '½·|0| = 0', 'collinear — one straight line'],
        ['(1, 2), (3, 4), (5, 7)', '1(4−7) + 3(7−2) + 5(2−4) = −3 + 15 − 10 = 2', '½·|2| = 1', 'the near miss — a real triangle'],
        ['(0, 0), (6, 0), (6, 4), (0, 4)', '(0−0) + (24−0) + (24−0) + (0−0) = 48', '½·|48| = 24', 'the rectangle — agrees with 6 × 4'],
      ],
    },
    {
      kind: 'para',
      text: 'The zero row is the address machine\u2019s collinearity test, and it deserves its own sentence in your notes: three addresses are collinear EXACTLY when their shoelace area is 0 — because a triangle of zero area is a squashed triangle, its third vertex lying on the line through the other two. Compare what the test costs by each route: by construction, draw the line through two points and squint at the third; by slopes, compute two slopes and compare fractions; by shoelace, one criss-cross and a comparison with zero. All three are honest; the shoelace is the one that never divides, never draws, and never gets surprised by a vertical line (a slope test stumbles when the line through the first two points is vertical — division by a zero run — while the shoelace marches on). The near miss is the discipline builder: (5, 6) and (5, 7) differ by one digit, and the verdicts differ by a whole triangle. When an examiner asks \u201care these three points collinear?\u201d, the expected machine is the shoelace — and the expected trap is a near miss dressed as a ghost.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Shoelace discipline: order, sign, and the near-miss trap',
      text: 'Discipline one, ORDER: list the vertices in walking order around the polygon. For a triangle any ordering gives the same absolute value — a three-letter shuffle either keeps or reverses the walk — but for four or more vertices a zigzag list subtracts what it should add and can return nonsense: the rectangle (0,0), (6,0), (0,4), (6,4) listed in zigzag prices 0, not 24. Discipline two, SIGN: walking clockwise gives the negative of walking counterclockwise, which is why the formula takes the absolute value — report the area as 1, never as −1, and never drop the absolute-value bars mid-computation. Discipline three, THE NEAR MISS: (1,2), (3,4), (5,6) prices 0 and (1,2), (3,4), (5,7) prices 1 — one changed digit separates \u201ccollinear\u201d from \u201ctriangle\u201d, so copy addresses once, slowly, and re-read the third vertex before concluding anything. Discipline four, UNITS: the machine returns SQUARE units of the grid — on a unit grid, area 1 is one full square, the sliver of Figure B5\u2019s right panel included.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the section formula and the centroid — pricing the median    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The section formula and the centroid: pricing the median' },
    {
      kind: 'para',
      text: 'The midpoint splits a segment in the ratio 1:1. The natural generalization asks for ANY ratio: the point P that divides the segment from A = (x₁, y₁) to B = (x₂, y₂) so that AP : PB = m : n. The address answer is a weighted average — and the weighting rule is the one fact students get wrong, so say it slowly: EACH ENDPOINT IS WEIGHTED BY THE RATIO NUMBER MEASURED FROM THE OTHER END. The far end B carries m, the length of the near piece AP; the near end A carries n, the length of the far piece PB: P = ((m·x₂ + n·x₁)/(m+n), (m·y₂ + n·y₁)/(m+n)). Two sanity checks anchor it. First, the midpoint is the special case m : n = 1 : 1, and the formula collapses to the plain average — the section machine contains the midpoint machine. Second, the lever intuition: the closer end pulls harder. If AP : PB = 1 : 2, the point sits twice as close to A, and the average indeed leans toward A — weight 2 on A\u2019s address, weight 1 on B\u2019s.',
    },
    {
      kind: 'para',
      text: 'Run the pinned witness: split the segment from (0, 0) to (6, 9) in the ratio 1 : 2. The machine gives P = ((1·6 + 2·0)/3, (1·9 + 2·0)/3) = (6/3, 9/3) = (2, 3). Verify it the honest way, by distances rather than by faith: AP = √(2² + 3²) = √13, and PB = √((6−2)² + (9−3)²) = √(16 + 36) = √52 = 2√13 — so AP : PB = √13 : 2√13 = 1 : 2 exactly, as ordered. The point (2, 3) really does sit one-third of the way along that diagonal. Keep this address in view — (2, 3) is about to be recovered by a completely different machine, and the coincidence will turn out to be a theorem.',
    },
    {
      kind: 'para',
      text: 'The second machine is the centroid — the balance point of a triangle, the point where the three medians concur. Chapter 3\u2019s cevian theorems (Lesson 3.5) proved the concurrence with Ceva\u2019s ratios; the address book computes the point in one line: the centroid is the AVERAGE OF THE THREE VERTICES, G = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3). Run it on the triangle with vertices (0, 0), (6, 0) and (0, 9): G = ((0 + 6 + 0)/3, (0 + 0 + 9)/3) = (2, 3) — the very address the section formula just produced. And that is no accident, as Figure B6 shows: the segment (0, 0)→(6, 9) of the section witness is the diagonal of the dashed parallelogram completed on the triangle (its fourth corner D = (6, 9) is B + C − A), the median from A extended lands exactly at D, and the centroid sits on that median — dividing the whole diagonal A→D in the ratio 1 : 2, precisely the split the section machine performed.',
    },
    {
      kind: 'para',
      text: 'Now price the median\u2019s famous division. The median from A = (0, 0) runs to the midpoint of the opposite side BC: M = ((6+0)/2, (0+9)/2) = (3, 4.5). The centroid G = (2, 3) lies on AM, and the distance formula prices both pieces: AG = √((2−0)² + (3−0)²) = √(4 + 9) = √13 = 3.6055513, and GM = √((3−2)² + (4.5−3)²) = √(1 + 2.25) = √3.25 = √13/2 = 1.8027756. The ratio AG/GM = √13 ÷ (√13/2) = 2 exactly — no rounding, no decimal apology: the centroid divides the median 2 : 1 from vertex to side, and the whole median prices at AM = √(9 + 20.25) = √29.25 = 3√13/2 = 5.4083269, which is exactly AG + GM, as lengths along one line must be. The same arithmetic prices it from the other end: the section formula at m : n = 2 : 1 on the segment A→M returns ((2·3 + 1·0)/3, (2·4.5 + 1·0)/3) = (2, 3) — the centroid, located by ratio alone, no averaging invoked. Two machines, one point, and the 2 : 1 division is the receipt.',
    },
    {
      kind: 'figure',
      caption: 'The section and centroid machine, drawn true to scale at 34 pixels per unit. The triangle A(0, 0), B(6, 0), C(0, 9) carries its median from A to M = (3, 4.5) (teal), extended dashed to D = (6, 9), the fourth corner of the completed parallelogram. The centroid G = (2, 3) (amber) sits on the median with the 2 : 1 division priced: AG = √13 = 3.6055513 (double red ticks), GM = √13/2 = 1.8027756 (single red tick), ratio exactly 2. The section formula\u2019s own witness lives on the same line: the diagonal (0, 0)→(6, 9) split 1 : 2 lands on (2, 3) — one point, two machines, and both receipts printed beneath the grid.',
      svg: geo123B6(
        'The section and centroid machine: the triangle zero-zero, six-zero, zero-nine with median to three four-point-five, centroid at two three marking the two-to-one division, and the dashed parallelogram completion at six nine',
        'A unit grid with axes. The shaded right triangle has vertices A at the origin, B at six zero and C at zero nine. A teal median runs from A through the amber centroid G at two three to M at three four-point-five, continuing as a dashed line to D at six nine, the fourth corner of a dashed orange rectangle on the triangle. Red ticks mark AG with two ticks and GM with one tick, labelled with the square root of thirteen and half of it. Census rows beneath restate the section formula split and the centroid average.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The centroid divides every median 2 : 1 — the address proof',
      text: 'Let the triangle have vertex addresses A = (x₁, y₁), B = (x₂, y₂), C = (x₃, y₃), and let M = ((x₂ + x₃)/2, (y₂ + y₃)/2) be the midpoint of BC — the far end of the median from A. The centroid is G = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3), the average of the three vertices. Now locate G on the median by the section formula at ratio 2 : 1: the point two-thirds of the way from A to M is A + (2/3)(M − A) = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3) — which IS G, coordinate by coordinate. The same computation with the median from B lands on the same address, and again from C: every median passes through G, and every one is divided 2 : 1 from vertex to side. The cevian chapter (Lesson 3.5) proved the medians CONCUR; the address book now says WHERE — and the witness arithmetic is pinned: AG = √13 = 3.6055513, GM = √13/2 = 1.8027756, ratio exactly 2.',
    },

    /* -------------------------------------------------------------- */
    /* 6. slope — direction becomes a number                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Slope: direction becomes a number' },
    {
      kind: 'para',
      text: 'A line has a direction, and a direction deserves a number. The slope of the line through two addresses is the rise over the run: m = (y₂ − y₁)/(x₂ − x₁) — the vertical change one unit of horizontal advance buys. Steeper line, bigger slope; uphill left-to-right, positive; downhill, negative. The pinned witness: the line through (1, 2) and (4, 6) has slope (6 − 2)/(4 − 1) = 4/3 — every 3 units of run buy 4 units of rise, and the dashed staircase of Figure B7 draws exactly that trade. The slope is the address machine\u2019s name for what chapter 2 called the line\u2019s inclination — and with it, two of the oldest words in this book become equations: parallel and perpendicular.',
    },
    {
      kind: 'para',
      text: 'Parallel first, because it is one sentence: two lines are parallel exactly when their slopes are EQUAL — the same direction number, no meeting, the fifth-postulate world of chapters 2 and 11 restated as arithmetic. (And if two lines share a slope AND a point, they are not parallel at all but the SAME line — the fact that powered the collinearity test of the shoelace section.) Perpendicular is the deeper half, and it is the first genuine coordinate PROOF of a chapter-2 fact: chapter 2 DEFINED perpendicular lines as lines meeting at a right angle — a definition of position, verified by a protractor or by the corner of a set square. The slope machine converts that definition into arithmetic: two non-vertical lines are perpendicular exactly when the PRODUCT of their slopes is −1. The pinned witness: slope 4/3 against slope −3/4, product (4/3)·(−3/4) = −12/12 = −1 — and the red right angle at the crossing B = (4, 6) of Figure B7 is no longer drawn on trust; it is computed.',
    },
    {
      kind: 'para',
      text: 'Why does the product land on −1? The honest argument is a quarter-turn, and it leans on the rotations of Lesson 5.1. Take the slope staircase of the first line: run a, rise b, slope b/a. Rotate the entire picture by 90° about the crossing point — a rigid motion, so angles are preserved and the rotated staircase is the staircase of the perpendicular line. Under the quarter-turn, the old rise-direction becomes the new run-direction and the old run-direction becomes the new rise-direction with a sign flip: the rotated staircase has run b and rise −a. (Check it on the witness: run 3, rise 4 turns into run 4, rise −3 — Figure B7 draws both staircases at B.) So the perpendicular\u2019s slope is −a/b, and the product is (b/a)·(−a/b) = −1, the a and b cancelling in either order. One rigid motion from chapter 5, one page of fractions, and the right angle is arithmetic. No protractor anywhere in sight.',
    },
    {
      kind: 'figure',
      caption: 'The slope pair, drawn true to scale at 46 pixels per unit. The line ℓ₁ through (1, 2) and (4, 6) (violet) carries slope 4/3 — its dashed staircase runs 3 and rises 4; the line ℓ₂ through (4, 6) and (8, 3) (amber) carries slope −3/4 — its dashed staircase runs 4 and rises −3. The two staircases are each other\u2019s quarter-turns, and the product of the slopes is (4/3)·(−3/4) = −1, so the red-marked angle at the crossing B = (4, 6) is a right angle — a chapter-2 definition computed, not constructed.',
      svg: geo123B7(
        'The slope pair: the line of slope four-thirds through one-two and four-six meeting the line of slope minus three-quarters through four-six and eight-three at a computed right angle',
        'A unit grid with axes. A violet line rises from lower left through the points one two and four six; an amber line falls through four six and eight three. At the crossing four six a red right-angle mark sits between the two directions. Two dashed orange staircases show run three with rise four on the first line and run four with rise minus three on the second. Census rows beneath compute both slopes and their product minus one.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The parallel and perpendicular criteria',
      text: 'For non-vertical lines with slopes m₁ and m₂: PARALLEL exactly when m₁ = m₂ — the same direction number (and if the lines also share one point, they coincide). PERPENDICULAR exactly when m₁ · m₂ = −1 — each slope is the negative reciprocal of the other: flip the fraction and flip the sign. Pinned witness: 4/3 and −3/4, product −1. The honest flag: a VERTICAL line has no slope number at all — its run is zero and the formula divides by zero — so both criteria are stated for non-vertical lines; the one vertical pair the examiner can poke is the axes themselves, the y-axis (no slope) perpendicular to the x-axis (slope 0), true by construction and outside the formula\u2019s jurisdiction. Exam discipline: given a slope m and asked for the perpendicular, write −1/m IMMEDIATELY — for m = 4/3 the answer −3/4, never 3/4 (sign forgotten) and never −4/3 (flip forgotten).',
    },
    {
      kind: 'para',
      text: 'Pause on what just happened, because it is the doorstep\u2019s whole promise in miniature. Chapter 2 owned the right angle as a DEFINITION — lines meeting at ninety degrees, checked by instrument. This section PROVED a right angle from arithmetic: two slopes, one product, one verdict, no instrument — the argument quoted a rotation from chapter 5 and a fraction from this page, and nothing else. That is the pattern the next book industrializes: a geometric condition becomes an equation, the equation\u2019s solution set is the geometric object. Fix the point (1, 2) and the slope 4/3, and the line through them is the set of all addresses (x, y) satisfying (y − 2)/(x − 1) = 4/3 — an equation whose solutions paint a straight line. A condition, an equation, a solution set: that is the locus idea, glimpsed from the doorstep one book early.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the circle equation — a locus gets an address                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The circle equation: a locus gets an address' },
    {
      kind: 'para',
      text: 'Chapter 7 spent an entire chapter on one sentence: a circle is the set of all points at distance r from a fixed centre — a LOCUS sentence, a condition on points, checked point by point by compass. Now that every point carries an address, the condition itself can be written down, and the circle becomes an equation. Take the pinned witness: centre (3, −2), radius 5. Which addresses (x, y) belong to the circle? Exactly those at distance 5 from (3, −2) — and the distance formula (12.8) already prices that distance. The derivation is two lines long and is the model for every locus-to-equation conversion the next book performs.',
    },
    {
      kind: 'derivation',
      title: 'The circle equation, from the distance formula',
      statement: 'Claim: the circle with centre (a, b) and radius r is exactly the set of addresses (x, y) satisfying (x − a)² + (y − b)² = r²; the pinned witness is (x − 3)² + (y + 2)² = 25.',
      steps: [
        {
          label: 'Write the locus sentence',
          formula: 'd((x, y),\\;\\;(a, b)) = r',
          explanation: 'Chapter 7\u2019s definition, verbatim: a point (x, y) is on the circle exactly when its distance from the centre (a, b) equals the radius r. The sentence is about points; the addresses are about numbers; the distance formula is the bridge.',
        },
        {
          label: 'Substitute the distance formula (12.8)',
          formula: '\\sqrt{(x - a)^{2} + (y - b)^{2}} = r',
          explanation: 'The distance between the variable address (x, y) and the fixed centre (a, b), priced by Equation (12.8) — the same machine that priced the pinned witnesses 5, 5, √80 = 8.9442719 and 17, now run with a letter in one slot.',
        },
        {
          label: 'Square both sides',
          formula: '(x - a)^{2} + (y - b)^{2} = r^{2}',
          explanation: 'Both sides are nonnegative — a distance and a radius — so squaring is safe and reversible, and the square root disappears: circle equations are famously root-free. This is Equation (12.10), the circle equation in address form.',
        },
        {
          label: 'Instantiate the pinned witness',
          formula: '(x - 3)^{2} + (y + 2)^{2} = 25',
          explanation: 'Centre (3, −2), radius 5, so a = 3, b = −2, r² = 25. Mind the signs: y − b = y − (−2) = y + 2 — the double minus is the classic slip, and the exam knows it. The equation is the address form of “all points at distance 5 from (3, −2)”.',
        },
      ],
      result: 'Equation (12.10), the circle equation: chapter 7\u2019s locus sentence rewritten as a membership test. Substitute an address, compare with r² — the compass has become an equation.',
    },
    {
      kind: 'equation',
      latex: '(x - a)^{2} + (y - b)^{2} = r^{2} \\tag{12.10}',
      note: 'The circle with centre (a, b) and radius r — the distance formula squared, root-free. Pinned witness: (x−3)² + (y+2)² = 25, centre (3, −2), radius 5. On-circle members: (6, 2) with 9 + 16 = 25 and (7, 1) with 16 + 9 = 25; the inside witness (0, 0) at 9 + 4 = 13 < 25, distance √13 = 3.6055513 < 5.',
    },
    {
      kind: 'figure',
      caption: 'The circle plate, drawn true to scale at 38 pixels per unit: the circle (x−3)² + (y+2)² = 25 with centre C = (3, −2) and radius 5 (the teal radius drawn to (6, 2)). Two on-circle witnesses dotted in green: (6, 2) — (6−3)² + (2+2)² = 9 + 16 = 25 — and (7, 1) — (7−3)² + (1+2)² = 16 + 9 = 25: the same 3-4-5 pair of offsets in two costumes. The inside witness (0, 0) in orange: its distance from the centre is √13 = 3.6055513 < 5, so it lies strictly inside — the same √13 the centroid wore in Figure B6. Membership is now substitution and comparison, not compass work.',
      svg: geo123B8(
        'The circle plate: the circle of centre three minus two and radius five, with the on-circle witnesses six two and seven one and the inside witness the origin at distance root thirteen',
        'A unit grid with axes. A large amber circle is centred on the ink dot at three minus two, with a teal radius drawn to the green point at six two labelled r equals five. Green points at six two and seven one carry their substitution checks, each summing to twenty-five. An orange point at the origin is joined to the centre by a dashed segment labelled distance root thirteen equals three point six zero five, marked INSIDE. Census rows beneath list the three membership tests.',
      ),
    },
    {
      kind: 'para',
      text: 'Membership is now a trichotomy, and Figure B8’s witnesses walk all three branches. Substitute the address, compare with r² = 25. Equal: ON the circle — (6, 2) gives (6−3)² + (2+2)² = 9 + 16 = 25, and (7, 1) gives (7−3)² + (1+2)² = 16 + 9 = 25; both are exactly on the rim, and notice the swapped summands: from the centre, (6, 2) is three along and four up while (7, 1) is four along and three up — the 3-4-5 pair wearing two different costumes, both at distance exactly 5. Less: INSIDE — (0, 0) gives 9 + 4 = 13 < 25, and its true distance from the centre is √13 = 3.6055513 < 5, the same surd the centroid wore two sections ago; the plane is a small world when the engine picks the witnesses. Greater: OUTSIDE — the due-east point (10, −2) gives (10−3)² + (−2+2)² = 49 + 0 = 49 > 25, distance 7 > 5. Three comparisons, three verdicts, no compass — and the table below is the whole exam craft in four rows.',
    },
    {
      kind: 'table',
      caption: 'The membership census for (x−3)² + (y+2)² = 25: substitute the address, compare with r² = 25. Two on-circle witnesses — the swapped summands 9 + 16 and 16 + 9 are the 3-4-5 offset pair in two costumes — the inside witness at √13 = 3.6055513 (the centroid\u2019s own surd), and one outside witness to complete the trichotomy. ON means distance exactly 5; INSIDE means strictly less; OUTSIDE means strictly more.',
      head: ['address', '(x−3)² + (y+2)²', 'distance from (3, −2)', 'verdict'],
      rows: [
        ['(6, 2)', '9 + 16 = 25', '5 exactly', 'ON the circle'],
        ['(7, 1)', '16 + 9 = 25', '5 exactly', 'ON the circle'],
        ['(0, 0)', '9 + 4 = 13 < 25', '√13 = 3.6055513 < 5', 'INSIDE'],
        ['(10, −2)', '49 + 0 = 49 > 25', '7 > 5', 'OUTSIDE'],
      ],
    },
    {
      kind: 'para',
      text: 'The pattern obvious in the circle is the general method, and one more example shows its reach. Chapter 7 met the perpendicular bisector of a chord; as a locus it says: the set of points equidistant from two fixed addresses. Take A = (−2, 3) and B = (6, −1) — the √80 pair — and write the condition: d(P, A) = d(P, B). Square both sides (safe — both nonnegative), expand, and the squares of x² and y² cancel on both sides, leaving a LINEAR equation: 16x − 8y = 24, that is y = 2x − 3. The locus is a straight line — and it passes through the midpoint (2, 1), as a perpendicular bisector must (check: 2·2 − 3 = 1 ✓), with slope 2, which is the negative reciprocal of −1/2, the slope of AB itself: the perpendicular bisector, computed rather than constructed, agreeing with every requirement chapter 7 ever placed on it. (The L5 exercises build this in full.) Geometric condition, equation, solution set: that is the method, and the next book opens by naming it.',
    },

    /* -------------------------------------------------------------- */
    /* 8. the history close — and the handoff                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'What Descartes actually wrote — and the century after' },
    {
      kind: 'para',
      text: 'Close the machine and reopen the history, because the machine\u2019s furniture deserves its receipt. The 1637 text of La Géométrie contains NO pair of perpendicular axes drawn across the page, NO marked origin, NO ordered pair written in the modern form, NO negative coordinates, and NO quadrants — five absences, each one a piece of furniture this lesson has used since its first figure. What the text contains instead is subtler: for each problem, ONE reference line, with lengths measured along it and perpendicular to it — an address system improvised for the job at hand — and the great move itself, the reduction of a geometric condition to an equation in two unknowns. The modern picture — two full number axes crossing at a marked origin, four quadrants, negative addresses on all sides — is the consolidation of the century AFTER Descartes: built piece by piece as his essay was read, simplified, and taught, until the furniture felt so natural that people started crediting the whole picture to 1637. The name is honest even where the date is not: Cartesian comes from Cartesius, his Latinized name, and the plane deserved the badge even if the badge was pinned by later hands. This lesson has tried to be honest twice over: every formula proved from this book\u2019s own theorems, and every piece of furniture credited to the century that actually built it.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Fermat\u2019s independent doorstep — written ~1636, printed 1679',
      text: 'Pierre de Fermat — the lawyer of Toulouse who did mathematics in the margins of everything — had arrived at the same door from the other side, and slightly earlier. His short treatise Ad locos planos et solidos, on plane and solid loci, was written around 1636, before La Géométrie appeared in print, and it performs the reverse conversion: take a classical locus from the ancient geometers, attach to each of its points a length and a position measured from a reference line, and derive the locus\u2019s EQUATION. Where Descartes ran from equations to curves, Fermat ran from curves to equations — two men building the same door from opposite sides, and meeting in the middle. But Fermat\u2019s treatise circulated only in manuscript, among the correspondents who shared his letters; it was not PRINTED until 1679 — a 43-year gap between writing and publication. Priority of invention is Fermat\u2019s, or as near as history can measure; priority of print, of spread, and of fame are Descartes\u2019. The doorstep\u2019s moral: in mathematics, the idea that changes the world is the idea that gets printed — and the 43-year gap is the exact width of that lesson.',
    },
    {
      kind: 'para',
      text: 'Now the handoff, said plainly, because the last page of a book owes its reader a map of the next pages. What this lesson built is the front porch of an entire discipline, and the discipline is not this book\u2019s to finish. The FULL machine includes: the transformation of axes — shifting and rotating the whole grid when a problem sits more naturally in tilted coordinates; the external section — dividing a segment from a point OUTSIDE it, where the ratio turns negative and the formula needs care; the centres of a triangle — not just the centroid but the circumcentre, the orthocentre, the incentre and the excentres, each an address computation; polar coordinates — addressing a point by distance and angle from a pole instead of two lengths; and the general locus method — condition, equation, elimination, solution set, industrialized. All of it belongs to the Coordinate Geometry book, and its opening chapter is named for exactly this moment: Chapter 1, \u201cThe Coordinate System and the Locus Idea\u201d, whose first lesson is \u201cAxes, Quadrants and the Address of a Point\u201d — this page is that lesson\u2019s doorstep, and crossing it means revisiting today\u2019s furniture with a fuller toolkit. And there is a second door, just as real: Trigonometry, the triangle\u2019s measuring instrument — angles priced by ratios, any triangle cut down to right triangles, the sine and cosine waiting to measure what this book could only compare. Two doors out of one doorstep: the address machine through one, the measuring instrument through the other — and Figure B9 draws the whole arc and both doors on one plate.',
    },
    {
      kind: 'figure',
      caption: 'The handoff: the twelve-chapter arc of this book, rising left to right, with every node engine-placed along the curve. The rulebook chapters (1–3: postulates, parallels, congruence) and the engine chapters (4–8: similarity and Pythagoras, transformations, the midline, the circle, constructions) and the harvest chapters (9–11: areas, solids, the non-Euclidean door) all converge on node 12 — the doorstep (amber), where figures acquire addresses. Two doors lead out: Door One (teal) is Coordinate Geometry, Chapter 1, \u201cThe Coordinate System and the Locus Idea\u201d, first lesson \u201cAxes, Quadrants and the Address of a Point\u201d; Door Two (amber) is Trigonometry, the triangle\u2019s measuring instrument. POSTULATES → ADDRESSES: the arc is complete.',
      svg: geo123B9(
        'The handoff map: twelve chapter nodes along a rising curve ending at the doorstep, with two labelled doors out — Coordinate Geometry and Trigonometry',
        'A violet curve rises left to right through twelve circular nodes numbered one to eleven, ending in a larger amber node twelve labelled the doorstep. Milestone captions name the rulebook chapters one to three, the engine chapters four to eight, and the harvest chapters nine to eleven. Two teal and amber arrows point from the doorstep to two panels on the right: Door One, Coordinate Geometry, chapter one, The Coordinate System and the Locus Idea, first lesson Axes, Quadrants and the Address of a Point; and Door Two, Trigonometry, the triangle\u2019s measuring instrument. A banner reads postulates to addresses, the twelve-chapter arc complete.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'THE BOOK CLOSES — postulates to addresses',
      text: 'Twelve chapters, one arc, and this page is its last step. The book began with five postulates about drawing lines and describing circles (chapter 1) and learned the shape of a proof; it counted the eight angles of a transversal (chapter 2), folded triangles onto each other by congruence (chapter 3), scaled them by similarity and earned Pythagoras (chapter 4), slid and turned the whole plane (chapter 5), assembled the quadrilateral family and met the midline (chapter 6), chased chords, tangents and powers round the circle (chapter 7), constructed with compass and straightedge (chapter 8), measured regions and certified them with Heron (chapter 9), lifted the plane into solids (chapter 10), opened — honestly — the non-Euclidean door (chapter 11), and in this chapter mapped the whole theorem tree and stepped onto the doorstep of 1637. The figures that began the book address-less now all carry addresses; the shape arguments that proved everything now have arithmetic running beside them. The arc is complete — and where it points next, through the two doors, is the next books\u2019 business, not this one\u2019s.',
    },
    {
      kind: 'para',
      text: 'The machine, one last inventory, every pinned number in one paragraph. Addresses: the ordered pair, the quadrant census (+, +), (−, +), (−, −), (+, −), axis points in no quadrant. Distance by Pythagoras (Lesson 4.4): d((0,0),(3,4)) = 5, d((1,2),(4,6)) = 5, d((−2,3),(6,−1)) = √80 = 8.9442719, d((0,0),(8,15)) = 17 — triples 3-4-5, 5-12-13, 8-15-17 spotted before computing. Midpoints by averaging (the midline world of Lesson 6.2): (−2, 3) and (6, −1) average to (2, 1); (0, 0) and (8, 15) average to (4, 7.5). Areas by the shoelace (Lesson 9.1\u2019s descendant): the ghost (1,2), (3,4), (5,6) prices 0 — collinear; the near miss (5,7) prices 1; the rectangle prices 24, agreeing with 6 × 4. The section formula: the 1:2 split of (0,0)→(6,9) lands on (2, 3). The centroid: the average of (0,0), (6,0), (0,9) is the same (2, 3), dividing every median 2:1 — AG = √13 = 3.6055513, GM = √13/2 = 1.8027756, ratio exactly 2. Slope: (1,2)→(4,6) carries 4/3, its perpendicular −3/4, product −1 — the first coordinate proof of a chapter-2 fact. The circle: (x−3)² + (y+2)² = 25, with (6, 2) on it at 9 + 16 = 25, (7, 1) on it at 16 + 9 = 25, and (0, 0) inside at 9 + 4 = 13, distance √13 = 3.6055513 < 5. Owed and named: the external section, the transformation of axes, the triangle\u2019s other centres, polar addresses, the full locus method — all through Door One; the triangle\u2019s measuring — through Door Two. Nothing hidden, nothing faked: the doorstep is swept, and the doors are labelled.',
    },

    /* -------------------------------------------------------------- */
    /* 9. the exam shape of the doorstep                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape of the doorstep' },
    {
      kind: 'para',
      text: 'No board paper examines \u201cthe history of the Cartesian plane\u201d; it examines the machine, in seven recurring costumes. Costume one, the address read: give the quadrant of an address, or the address of a described point — the sign census plus the no-quadrant trap for axis points. Costume two, the distance: two addresses in, a length out — built on the triples 3-4-5, 5-12-13, 8-15-17, with the surd √80 = 8.9442719 as the honest non-triple case. Costume three, the midpoint: average the endpoints, or backtrack from the midpoint and one endpoint to the other — the endpoint-sum machine B = 2M − A. Costume four, the shoelace: area from three or four addresses, or the collinearity test — area 0 means one line, and the near miss (5,7) against the ghost (5,6) is the planted trap. Costume five, the section and the centroid: split a segment in a ratio, or find the balance point and price its 2:1 medians. Costume six, the slope: parallel by equal slopes, perpendicular by product −1 — the negative reciprocal written instantly, −3/4 for 4/3, never 3/4 and never −4/3. Costume seven, the circle: membership by substitution — compare with r², verdict on/inside/outside, with the double-minus sign (y + 2 from b = −2) as the planted slip. The two Illustrations below run costumes five and seven at full length; the exercises drill all seven.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the centroid, priced three ways',
      steps: [
        'Set-up: the triangle with vertices A = (0, 0), B = (6, 0) and C = (0, 9) — the same witness Figure B6 drew — and three independent machines for its centroid.',
        'Machine one, averaging: G = ((0 + 6 + 0)/3, (0 + 0 + 9)/3) = (2, 3) — the average of the three vertices, one line of arithmetic.',
        'Machine two, the section formula: the median from A runs to M = (3, 4.5), and the 2:1 split of A→M lands at ((2·3 + 1·0)/3, (2·4.5 + 1·0)/3) = (2, 3) — the same address, found by ratio instead of averaging.',
        'Machine three, distances: AG = √(2² + 3²) = √13 = 3.6055513 and GM = √((3−2)² + (4.5−3)²) = √3.25 = √13/2 = 1.8027756 — so AG/GM = 2 exactly, the famous division, priced.',
        'Cross-check: AM = √(3² + 4.5²) = √29.25 = 3√13/2 = 5.4083269, and AG + GM = √13 + √13/2 = 3√13/2 — the two pieces reassemble the whole, as lengths on one line must.',
      ],
      answer: 'G = (2, 3) by averaging, by the 2:1 section, and by the distance check — AG = √13 = 3.6055513, GM = √13/2 = 1.8027756, ratio exactly 2, AM = 5.4083269 = AG + GM.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the membership census, run cold',
      steps: [
        'Set-up: the circle (x−3)² + (y+2)² = 25 on the desk, and four addresses to classify — (6, 2), (7, 1), (0, 0) and (10, −2). No figure needed: the classification is substitution and comparison.',
        'First address: (6−3)² + (2+2)² = 9 + 16 = 25 — equal to r², so (6, 2) is ON the circle, at distance exactly 5 from the centre (3, −2).',
        'Second address: (7−3)² + (1+2)² = 16 + 9 = 25 — the same sum with the summands swapped, so (7, 1) is ON the circle too: the 3-4-5 offset pair in its second costume.',
        'Third address: (0−3)² + (0+2)² = 9 + 4 = 13 < 25 — strictly less, so (0, 0) is INSIDE, at distance √13 = 3.6055513 < 5: the centroid\u2019s own surd reappears.',
        'Fourth address: (10−3)² + (−2+2)² = 49 + 0 = 49 > 25 — strictly greater, so (10, −2) is OUTSIDE, at distance 7 > 5, due east of the centre.',
        'The census closes: equal means on, less means inside, more means outside — three comparisons, three verdicts, and the compass never left the drawer.',
      ],
      answer: '(6, 2) ON at 9 + 16 = 25; (7, 1) ON at 16 + 9 = 25; (0, 0) INSIDE at 13 < 25, distance √13 = 3.6055513 < 5; (10, −2) OUTSIDE at 49 > 25, distance 7 > 5.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The seven costumes, with the pinned numbers',
      text: '(1) Address read: quadrant by signs — (+, +) is I, (−, +) is II, (−, −) is III, (+, −) is IV, counterclockwise from the upper right; axis addresses belong to NO quadrant. (2) Distance: spot the triple first — 3-4-5 gives 5 (as from (0,0) to (3,4) and from (1,2) to (4,6)), 5-12-13 gives 13, 8-15-17 gives 17; the honest surd witness is √80 = 8.9442719 from run 8 and rise −4. (3) Midpoint: average the coordinates — (−2,3) and (6,−1) give (2,1); (0,0) and (8,15) give (4,7.5); backtrack with B = 2M − A. (4) Shoelace: (1,2), (3,4), (5,6) → 0 collinear; (1,2), (3,4), (5,7) → 1; the rectangle → 24; vertices in walking order, absolute value at the end. (5) Section and centroid: 1:2 of (0,0)→(6,9) is (2,3); the centroid of (0,0), (6,0), (0,9) is the same point, with AG = √13 = 3.6055513, GM = √13/2 = 1.8027756, ratio 2. (6) Slope: 4/3 has perpendicular −3/4, product −1 — write the negative reciprocal instantly; equal slopes mean parallel (or the same line if a point is shared). (7) Circle: substitute and compare — (x−3)² + (y+2)² = 25 has (6,2) and (7,1) ON, (0,0) INSIDE at √13 = 3.6055513; mind the y + 2, which is y − (−2). Before trusting any keystroke, run the witnesses: √80 must return 8.9442719, and √13 must return 3.6055513.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [0, 4, 3, 2, 1] — PINNED, exact 04321)                */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Which of these addresses lives in the THIRD quadrant — the (−, −) region, lower left?',
          options: [
            '(−4, −1) — both coordinates negative, and it sits below and left of the origin',
            '(−4, 1) — the (−, +) region, upper left',
            '(4, −1) — the (+, −) region, lower right',
            '(4, 1) — the (+, +) region, upper right',
            '(0, −3) — on the y-axis, where no quadrant lives',
          ],
          answer: 0,
          explain: 'Read the signs in order, x first: the third quadrant is the (−, −) census box — negative x (left of the y-axis) AND negative y (below the x-axis). The address (−4, −1) carries both minus signs, so it lives lower left: option (a) is correct. The distractors walk the other census boxes: (−4, 1) is (−, +), quadrant II — option (b); (4, −1) is (+, −), quadrant IV — option (c), and it is worth remembering that (6, −1), this lesson\u2019s pinned witness, lives exactly there; (4, 1) is (+, +), quadrant I — option (d). Option (e) is the axis trap: (0, −3) carries a zero in its address, so it sits ON the y-axis and belongs to NO quadrant at all — the census\u2019s standing exception, and the most lost mark in the chapter. The memory hook: signs read alphabetically in effect — x tells you left or right, y tells you down or up, and the quadrant numbers run counterclockwise from the upper right: I (+, +), II (−, +), III (−, −), IV (+, −).',
        },
        {
          q: 'Compute the distance between the addresses (−2, 3) and (6, −1).',
          options: [
            '12 — the sum of the differences, |6 − (−2)| + |−1 − 3| = 8 + 4',
            '√48 = 6.9282032 — what you get by subtracting the squares instead of adding them: √(64 − 16)',
            '2√13 = 7.2111026 — half the run and half the rise, then Pythagoras',
            '4 — the vertical change alone, since the two addresses share a column of the grid',
            '√80 = 8.9442719 — the hypotenuse of the dashed 8×4 right triangle of Figure B1',
          ],
          answer: 4,
          explain: 'Run the machine of Equation (12.8): the run is 6 − (−2) = 8 and the rise is −1 − 3 = −4, so d = √(8² + (−4)²) = √(64 + 16) = √80 = 8.9442719 — option (e), the pinned surd, simplifyable to 4√5 if the paper demands it. Option (a) is the taxicab: 8 + 4 = 12 is the distance a car drives on a street grid, not the distance a crow flies — legs add only in the city, never in the plane. Option (b) mixes the legs into a false 4-8 subtraction: √(64 − 16) = √48 is what you get if you subtract the squares instead of adding them, a sign error wearing a decimal costume. Option (c) halves the legs before squaring — the midpoint machine\u2019s territory, not the distance machine\u2019s, and 2√13 = √52 is actually the distance from (2, 1) to (6, −1), the FAR half of the segment. Option (d) reports the rise alone: 4 is the vertical leg of the dashed right triangle, not its hypotenuse. Before trusting the keystroke, run the witness: √80 must return 8.9442719.',
        },
        {
          q: 'For the triangle with vertices A = (0, 0), B = (6, 0) and C = (0, 9), the centroid is G = (2, 3) and the midpoint of the side opposite A is M = (3, 4.5). What does the address machine say about the median from A to M?',
          options: [
            'AG = GM — the centroid bisects every median into two equal halves',
            'AG : GM = 3 : 1 — the centroid sits three times as far from the vertex as from the side',
            'GM = √13 = 3.6055513 and AG = √13/2 = 1.8027756 — the centroid is nearer the vertex',
            'AG = √13 = 3.6055513, GM = √13/2 = 1.8027756, and AG/GM = 2 exactly — the centroid divides every median 2 : 1 from vertex to side',
            'the centroid coincides with M = (3, 4.5), the midpoint of the side',
          ],
          answer: 3,
          explain: 'Price both pieces of the median with the distance formula: AG = √((2−0)² + (3−0)²) = √(4 + 9) = √13 = 3.6055513, and GM = √((3−2)² + (4.5−3)²) = √(1 + 2.25) = √3.25 = √13/2 = 1.8027756. The ratio AG/GM = √13 ÷ (√13/2) = 2 exactly — option (d): the centroid divides every median 2 : 1, the long piece toward the vertex, and the whole median reassembles as AM = √(9 + 20.25) = 3√13/2 = 5.4083269 = AG + GM. Option (a) describes a bisection — that is the MIDPOINT\u2019s job on a segment, not the centroid\u2019s on a median; if AG equalled GM, G would be the midpoint of AM, which the pricing flatly contradicts. Option (b) invents a 3 : 1 division — no such theorem exists, on this median or any other. Option (c) quotes both surds but swaps their homes: it puts the centroid nearer the vertex, reversing the true geometry — the centroid is nearer the SIDE, the vertex-ward piece being the longer. Option (e) confuses the centroid with the side-midpoint: (3, 4.5) is where the median LANDS, not where the balance point SITS; the balance point is a full one-third of AM further back, at (2, 3).',
        },
        {
          q: 'A line carries slope 4/3 — for instance the line through (1, 2) and (4, 6). What is the slope of any line perpendicular to it?',
          options: [
            '3/4 — the reciprocal of the original slope',
            '−4/3 — the original slope with its sign flipped',
            '−3/4 — the negative reciprocal, and the product (4/3)·(−3/4) = −1',
            '4/3 — parallel lines share their slope, and so do perpendicular ones',
            '−1 — the value the product of the two slopes must take',
          ],
          answer: 2,
          explain: 'The perpendicularity criterion: two non-vertical lines are perpendicular exactly when the PRODUCT of their slopes is −1, so the perpendicular to m = 4/3 carries m = −1/(4/3) = −3/4 — option (c), the negative reciprocal: flip the fraction AND flip the sign. The check is the product: (4/3)·(−3/4) = −12/12 = −1, and Figure B7 draws the pair crossing at (4, 6) with the right angle computed, not eyeballed — the line of slope −3/4 through (4, 6) passes (8, 3), its staircase running 4 and rising −3, the quarter-turned twin of the 3-then-4 staircase. Option (a) forgets the sign: 3/4 gives a product of +1, a line sloping the same general way, not a right angle. Option (b) forgets the flip: −4/3 is steeply downhill, and its product with 4/3 is −16/9, not −1. Option (d) recites the PARALLEL criterion in the wrong register — equal slopes mean parallel, never perpendicular. Option (e) is the subtlest trap: −1 is the value of the PRODUCT, not the slope of the second line — a category error between a line\u2019s slope and the criterion\u2019s verdict. Exam discipline: given m, write −1/m immediately, then verify by multiplying back to −1.',
        },
        {
          q: 'According to this lesson\u2019s historical census, which of the following did the ACTUAL 1637 text of La Géométrie NOT contain?',
          options: [
            'the reduction of a geometric condition to an equation in two unknowns — the essay\u2019s celebrated move',
            'a pair of perpendicular axes drawn across the page with a marked origin and named quadrants — none of that furniture appears in the 1637 text; the modern picture is a later consolidation',
            'roughly 115 pages of geometry, published at Leiden as one of three essays appended to the Discours de la méthode',
            'the measurement of lengths along ONE reference line and perpendicular to it, improvised problem by problem',
            'the year 1637 on its title page, at Leiden, in the Netherlands',
          ],
          answer: 1,
          explain: 'The honest census of the 1637 text: La Géométrie, published at Leiden in 1637 as one of three essays appended to the Discours de la méthode (with the Dioptrics and the Meteors), running about 115 pages, DID perform the celebrated reduction — a geometric condition turned into an equation in two unknowns — and it DID work with ONE reference line per problem, measuring along it and perpendicular to it. What it did NOT contain is the modern furniture: no pair of perpendicular axes drawn across the page, no marked origin, no ordered pair in the modern form, no negative coordinates, no quadrants — option (b) is the correct answer, and the modern Cartesian plane (named from Cartesius, his Latinized name) is the consolidation of the century after him. Options (a), (c), (d) and (e) each state a fact the essay or its publication genuinely carries — the move, the length and the appendage structure, the single reference line, the Leiden 1637 imprint — so none of them can be the absence the question demands. The lesson\u2019s spine is exactly this honesty: the IDEA is Descartes\u2019, from 1637; the PICTURE we drew all lesson is the century after\u2019s, worn with his name. And the companion fact: Fermat\u2019s independent Ad locos planos et solidos, written around 1636, was printed only in 1679 — a 43-year gap.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Addresses, Machines, Membership',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Give the quadrant (or the axis, with no quadrant) of each of these six addresses: (−2, 3), (6, −1), (−4, −1), (2, 3), (6, 1) and (−6, −1) — noting that the last four are the reflections of the first two in the axes. Then say which sign flips under a reflection in the x-axis and which under a reflection in the y-axis.',
            solution: [
              'Step 1 — the sign census: read each address in order — x first (left or right), y second (down or up) — and match the sign pair to its quadrant.',
              'Step 2 — the originals: (−2, 3) is (−, +), quadrant II, upper left; (6, −1) is (+, −), quadrant IV, lower right.',
              'Step 3 — (−4, −1) is (−, −), quadrant III, lower left — both signs negative, the reflection of (4, 1) through the origin.',
              'Step 4 — the reflections: (2, 3) is (+, +), quadrant I — the mirror of (−2, 3) in the y-axis; (6, 1) is (+, +), quadrant I — the mirror of (6, −1) in the x-axis; (−6, −1) is (−, −), quadrant III — the mirror of (6, −1) in the y-axis.',
              'Step 5 — the axis rule: none of the six addresses carries a zero, so none lives on an axis — but an address like (0, −3) would belong to NO quadrant at all, the standing exception of the census.',
              'Step 6 — the sign laws: a reflection in the x-axis flips the sign of y (the height changes sides); a reflection in the y-axis flips the sign of x (the left-right position changes sides). Exactly one sign flips per reflection.',
            ],
            answer: 'II, IV, III, I, I, III — in order; the x-axis reflection flips y\u2019s sign, the y-axis reflection flips x\u2019s sign, one flip per reflection.',
            figures: [
              {
                caption: 'Solved on the figure: the reflections of (−2, 3) and (6, −1) in both axes at 40 pixels per unit — the teal reflections flip the y-sign across the x-axis, the green reflections flip the x-sign across the y-axis, and every reflected address is labelled with its new quadrant membership.',
                svg: geo123S1(),
              },
            ],
          },
          {
            q: 'Compute the distance between each pair of addresses, spotting the triple BEFORE you compute: (0, 0)→(3, 4); (0, 0)→(8, 15); (1, 2)→(4, 6); and (−2, 3)→(6, −1).',
            solution: [
              'Step 1 — (0, 0)→(3, 4): run 3, rise 4 — the 3-4-5 triple announces itself before any square root, and d = √(9 + 16) = √25 = 5.',
              'Step 2 — (0, 0)→(8, 15): run 8, rise 15 — the 8-15-17 triple, and d = √(64 + 225) = √289 = 17 exactly.',
              'Step 3 — (1, 2)→(4, 6): run 4 − 1 = 3, rise 6 − 2 = 4 — the same 3-4-5 in another postcode, so d = 5 again: only the differences enter the formula.',
              'Step 4 — (−2, 3)→(6, −1): run 6 − (−2) = 8, rise −1 − 3 = −4 — no triple, so keep the surd: d = √(64 + 16) = √80 = 8.9442719, equivalently 4√5.',
              'Step 5 — the discipline: report integers where a triple lives (5, 17, 5), the exact surd where none does (√80), and decimals only when the paper demands them.',
            ],
            answer: '5, 17, 5, √80 = 8.9442719 (or 4√5) — two 3-4-5 sightings in different postcodes, one 8-15-17, one honest surd.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'The midpoint of a segment is M = (2, 1) and one endpoint is A = (−2, 3). Find the other endpoint B by the endpoint-sum machine, then verify that M really is the midpoint of A and B — once by averaging and once by distances.',
            solution: [
              'Step 1 — the endpoint-sum machine: the midpoint is the average, so A + B = 2M, and B = 2M − A = (4 − (−2), 2 − 3) = (6, −1).',
              'Step 2 — verify by averaging: ((−2 + 6)/2, (3 + (−1))/2) = (4/2, 2/2) = (2, 1) = M — the average returns the midpoint.',
              'Step 3 — verify by distances: d(A, M) = √((2−(−2))² + (1−3)²) = √(16 + 4) = √20 = 4.4721360, and d(M, B) = √((6−2)² + (−1−1)²) = √(16 + 4) = √20 = 4.4721360 — the halves are equal.',
              'Step 4 — the whole-segment receipt: d(A, B) = √80 = 8.9442719, and √80/2 = √20 — each half is exactly half the whole, so the two verifications agree.',
            ],
            answer: 'B = (6, −1); averaging the endpoints returns (2, 1), and both halves price at √20 = 4.4721360 = √80/2 — the midpoint certified twice.',
          },
          {
            q: 'The line ℓ passes through (1, 2) with slope 4/3. (a) Compute the slope from (1, 2) to (4, 6) and confirm (4, 6) lies on ℓ. (b) Decide whether (7, 10) lies on ℓ. (c) Produce one further address on ℓ with x-coordinate 10, and one address with x-coordinate 10 that is NOT on ℓ.',
            solution: [
              'Step 1 — (a): the slope from (1, 2) to (4, 6) is (6 − 2)/(4 − 1) = 4/3 — equal to ℓ\u2019s slope, and the two lines share the point (1, 2), so they are the SAME line: (4, 6) is on ℓ.',
              'Step 2 — (b): the slope from (1, 2) to (7, 10) is (10 − 2)/(7 − 1) = 8/6 = 4/3 — equal again, so (7, 10) IS on ℓ: six right and eight up is the same 4-per-3 trade.',
              'Step 3 — (c), on the line: from (1, 2), a run of 9 buys a rise of 12 (slope 12/9 = 4/3), so (10, 14) is on ℓ.',
              'Step 4 — (c), off the line: (10, 13) gives slope (13 − 2)/(10 − 1) = 11/9 ≠ 4/3 — one unit short of the trade, off the line.',
              'Step 5 — the moral: membership in a line is a slope comparison — the same collinearity fact the shoelace tests by area, heard in the language of direction.',
            ],
            answer: '(a) 4/3 with the shared point — on ℓ; (b) 8/6 = 4/3 — (7, 10) is on ℓ; (c) (10, 14) on (slope 12/9 = 4/3) and (10, 13) off (slope 11/9 ≠ 4/3).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Test each triple for collinearity by the shoelace, then price the near miss: (1, 2), (3, 4), (5, 6) — and then (1, 2), (3, 4), (5, 7). Cross-check the first triple by slopes.',
            solution: [
              'Step 1 — the ghost by shoelace: ½|1(4 − 6) + 3(6 − 2) + 5(2 − 4)| = ½|−2 + 12 − 10| = ½·0 = 0 — area zero, so (1, 2), (3, 4), (5, 6) are collinear.',
              'Step 2 — the cross-check by slopes: (4 − 2)/(3 − 1) = 1 and (6 − 4)/(5 − 3) = 1 — equal slopes through the shared point (3, 4), so one line; the two machines agree.',
              'Step 3 — the near miss by shoelace: ½|1(4 − 7) + 3(7 − 2) + 5(2 − 4)| = ½|−3 + 15 − 10| = ½·2 = 1 — NOT collinear; a genuine triangle of exactly one square unit.',
              'Step 4 — the one-digit moral: changing (5, 6) to (5, 7) moves one coordinate by one unit, and the verdict flips from “one line” to “area 1” — copy addresses once, slowly.',
              'Step 5 — the near miss by slopes: (7 − 4)/(5 − 3) = 3/2 ≠ 1 — the direction machine hears the lift as clearly as the area machine does.',
            ],
            answer: 'the first triple is collinear (shoelace 0; slopes 1 and 1 through the shared point); the second is not (shoelace 1; slope 3/2 against 1) — one unit of lift, one square unit of area.',
            figures: [
              {
                caption: 'Solved on the figure: the ghost (1, 2), (3, 4), (5, 6) on one dashed line with both slopes computing to 1 (run 2, rise 2 each), against the near miss (5, 7) whose staircase runs 2 and rises 3 — slope 3/2 — off the line.',
                svg: geo123S2(),
              },
            ],
          },
          {
            q: 'Price the quadrilateral (0, 0), (6, 0), (6, 4), (0, 4) by the shoelace with the vertices in walking order, cross-check against Lesson 9.1\u2019s base-times-height, and explain what goes wrong when the vertices are listed in the zigzag order (0, 0), (6, 0), (0, 4), (6, 4).',
            solution: [
              'Step 1 — the criss-cross in walking order: (0·0 − 6·0) + (6·4 − 6·0) + (6·4 − 0·4) + (0·0 − 0·4) = 0 + 24 + 24 + 0 = 48.',
              'Step 2 — halve the absolute value: area = ½·|48| = 24.',
              'Step 3 — the cross-check: the figure is a 6-by-4 rectangle, and Lesson 9.1\u2019s base × height gives 6 × 4 = 24 — the two machines agree exactly.',
              'Step 4 — the zigzag: in the order (0, 0), (6, 0), (0, 4), (6, 4) the walk crosses itself, and the criss-cross becomes (0 − 0) + (24 − 0) + (0 − 24) + (0 − 0) = 0 — the “area” prices at 0 because the two triangles swept out cancel: the walking order is part of the machine, not decoration.',
              'Step 5 — orientation: walking the rectangle clockwise instead of counterclockwise gives −48 before the absolute value; the bars restore 24 either way — report the area as 24, never −24 or 0.',
            ],
            answer: 'area 24 by the shoelace (½·|48|), agreeing with 6 × 4 = 24; the zigzag ordering returns 0 because its swept triangles cancel — vertices must walk the boundary.',
          },
          {
            q: 'For the circle (x−3)² + (y+2)² = 25, classify each address — on, inside or outside — showing the substitution: (6, 2), (7, 1), (0, 0), (10, −2). State the exact distance from the centre for the inside witness.',
            solution: [
              'Step 1 — (6, 2): (6−3)² + (2+2)² = 9 + 16 = 25 — equal to r², so (6, 2) is ON the circle, at distance exactly 5 from the centre (3, −2).',
              'Step 2 — (7, 1): (7−3)² + (1+2)² = 16 + 9 = 25 — ON again, the same 3-4-5 offset pair with its summands swapped.',
              'Step 3 — (0, 0): (0−3)² + (0+2)² = 9 + 4 = 13 < 25 — INSIDE, at distance √13 = 3.6055513 < 5.',
              'Step 4 — (10, −2): (10−3)² + (−2+2)² = 49 + 0 = 49 > 25 — OUTSIDE, at distance 7 > 5, due east of the centre.',
              'Step 5 — the trichotomy, stated: compare the substituted value with r² — equal means on, less means inside, greater means outside; and mind the y + 2 in the equation, which is y − (−2), the double-minus slip the exam plants.',
            ],
            answer: '(6, 2) ON (9 + 16 = 25); (7, 1) ON (16 + 9 = 25); (0, 0) INSIDE (13 < 25, distance √13 = 3.6055513); (10, −2) OUTSIDE (49 > 25, distance 7).',
            figures: [
              {
                caption: 'Solved on the figure: the membership census on (x−3)² + (y+2)² = 25 at 30 pixels per unit — the two green on-circle witnesses (6, 2) and (7, 1) on the rim, the orange inside witness (0, 0) at distance √13 = 3.6055513 from the centre, and the outside witness (10, −2) at distance 7 — the trichotomy drawn.',
                svg: geo123S3(),
              },
            ],
          },
        ] },

        { level: 'L4', questions: [
          {
            q: 'Split the segment from (−2, 3) to (6, −1) in the ratio 3 : 1 (measured from the first endpoint), verify the split by distances, and contrast it with the pinned 1 : 2 split of (0, 0)→(6, 9).',
            solution: [
              'Step 1 — the machine: with AP : PB = 3 : 1, each endpoint is weighted by the OTHER side\u2019s ratio number, so P = ((3·6 + 1·(−2))/4, (3·(−1) + 1·3)/4) = ((18 − 2)/4, 0/4) = (4, 0).',
              'Step 2 — verify by distances: AP = √((4−(−2))² + (0−3)²) = √(36 + 9) = √45 = 3√5 = 6.7082039, and PB = √((6−4)² + (−1−0)²) = √(4 + 1) = √5 = 2.2360680.',
              'Step 3 — the ratio check: 3√5 : √5 = 3 : 1 exactly, as ordered — the point (4, 0) sits three times as close to B as to A.',
              'Step 4 — the contrast, the pinned witness: the 1 : 2 split of (0, 0)→(6, 9) is ((1·6 + 2·0)/3, (1·9 + 2·0)/3) = (2, 3), with AP = √13 and PB = √52 = 2√13 — the same machine, ratio 1 : 2, landing on the centroid\u2019s own address.',
              'Step 5 — the sanity anchor: the midpoint is the 1 : 1 case of this same formula — the section machine contains the midpoint machine, and here it sends (−2, 3) and (6, −1) to (2, 1) as its neutral gear.',
            ],
            answer: 'P = (4, 0), with AP = 3√5 = 6.7082039 and PB = √5 = 2.2360680 — ratio 3 : 1 verified by distances; the pinned contrast: the 1 : 2 split of (0,0)→(6,9) is (2, 3).',
          },
          {
            q: 'The segment from A = (1, 2) to B = (4, 6) has slope 4/3. (a) Verify that C = (8, 3) lies on the line through B perpendicular to AB, by the product of slopes. (b) Price all three sides of the triangle A, B, C and certify the right angle by Pythagoras. (c) Name the triangle, and compute its centroid as a bonus.',
            solution: [
              'Step 1 — (a): the slope of BC is (3 − 6)/(8 − 4) = −3/4, and the product (4/3)·(−3/4) = −12/12 = −1 — the two lines are perpendicular at B, by the criterion.',
              'Step 2 — (b): AB = √(3² + 4²) = √25 = 5; BC = √(4² + (−3)²) = √25 = 5; AC = √((8−1)² + (3−2)²) = √(49 + 1) = √50 = 5√2 = 7.0710678.',
              'Step 3 — the Pythagoras check: AB² + BC² = 25 + 25 = 50 = AC² — the right angle at B is certified by Lesson 4.4\u2019s theorem, agreeing with the slope product from the other direction.',
              'Step 4 — (c): two equal legs of length 5 enclosing a right angle — an ISOSCELES RIGHT triangle, the two staircases of Figure B7 closed into a figure.',
              'Step 5 — the centroid bonus: G = ((1 + 4 + 8)/3, (2 + 6 + 3)/3) = (13/3, 11/3) = (4.3333333, 3.6666667) — the averaging machine prices a non-integer centroid without complaint.',
            ],
            answer: 'slope BC = −3/4, product −1 — perpendicular; AB = BC = 5 and AC = √50 = 5√2 = 7.0710678, with 25 + 25 = 50 certifying the right angle: an isosceles right triangle; centroid (13/3, 11/3) = (4.3333333, 3.6666667).',
            figures: [
              {
                caption: 'Solved on the figure: the isosceles right triangle A(1, 2), B(4, 6), C(8, 3) at 48 pixels per unit — both staircases drawn (run 3 rise 4, run 4 rise −3), the red right angle at B, and the three sides priced 5, 5 and √50 = 5√2 = 7.0710678, with the slope product −1 and the Pythagorean check listed beneath.',
                svg: geo123S4(),
              },
            ],
          },
          {
            q: 'For the triangle (0, 0), (6, 0), (0, 9): find the centroid by averaging, then price the 2 : 1 division on the median from B = (6, 0) — the median to the midpoint of the opposite side — and confirm that it matches the division on the first median.',
            solution: [
              'Step 1 — the centroid: G = ((0 + 6 + 0)/3, (0 + 0 + 9)/3) = (2, 3), the average of the three vertices.',
              'Step 2 — the second median: the midpoint of the side from (0, 0) to (0, 9) is N = (0, 4.5), so the median from B = (6, 0) runs from (6, 0) to (0, 4.5).',
              'Step 3 — price it: BG = √((2−6)² + (3−0)²) = √(16 + 9) = √25 = 5, and GN = √((2−0)² + (3−4.5)²) = √(4 + 2.25) = √6.25 = 2.5.',
              'Step 4 — the ratio: BG : GN = 5 : 2.5 = 2 : 1 exactly — the same division as on the first median, where AG = √13 = 3.6055513 against GM = √13/2 = 1.8027756.',
              'Step 5 — the bonuses: BG = 5 is a 3-4-5 triple in the wild (run −4, rise 3 from B to G), and the whole median reassembles: BN = 7.5 = 5 + 2.5, the receipts agreeing.',
            ],
            answer: 'G = (2, 3); on the median from B: BG = 5 and GN = 2.5 — ratio 2 : 1 exactly, matching AG = √13 = 3.6055513 and GM = √13/2 = 1.8027756 on the first median; BN = 7.5 = 5 + 2.5.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Find the equation of the circle with centre (3, −2) that passes through (6, 2); then test (7, 1) and (0, 0) against it, giving the exact distance from the centre for any address that fails to sit on the circle.',
            solution: [
              'Step 1 — the radius first: r = d((3, −2), (6, 2)) = √((6−3)² + (2−(−2))²) = √(9 + 16) = √25 = 5 — the 3-4-5 offset pair, run 3 and rise 4 from the centre.',
              'Step 2 — the equation: (x − 3)² + (y + 2)² = r² = 25 — the pinned witness, built from its conditions rather than quoted, and the y + 2 is y − (−2), the double minus respected.',
              'Step 3 — test (7, 1): (7−3)² + (1+2)² = 16 + 9 = 25 — equal to r², so (7, 1) is ON the circle at distance exactly 5.',
              'Step 4 — test (0, 0): (0−3)² + (0+2)² = 9 + 4 = 13 < 25 — INSIDE, at distance √13 = 3.6055513 < 5, the same surd the centroid wore.',
              'Step 5 — the receipt: the equation IS the locus sentence — “all addresses at distance 5 from (3, −2)” — and membership is substitution, comparison, verdict: no compass drawn at any step.',
            ],
            answer: '(x−3)² + (y+2)² = 25, built from r = 5 via the distance formula; (7, 1) is ON (16 + 9 = 25); (0, 0) is INSIDE at √13 = 3.6055513 < 5.',
          },
          {
            q: 'Test the triple (1, 2), (3, 4), (5, 6) for collinearity THREE independent ways — by the shoelace, by slopes, and by the distance shortcut (whether the two shorter distances sum to the longest) — then say which of the three machines survives a vertical line unchanged, and prove it on (1, 2), (1, 5), (1, 9).',
            solution: [
              'Step 1 — the shoelace: ½|1(4−6) + 3(6−2) + 5(2−4)| = ½|−2 + 12 − 10| = 0 — collinear.',
              'Step 2 — the slopes: (4−2)/(3−1) = 1 and (6−4)/(5−3) = 1 — equal slopes through the shared point (3, 4) — collinear.',
              'Step 3 — the distances: d((1,2),(3,4)) = √(4+4) = √8 = 2√2 = 2.8284271; d((3,4),(5,6)) = √8 = 2√2 = 2.8284271; d((1,2),(5,6)) = √(16+16) = √32 = 4√2 = 5.6568542.',
              'Step 4 — the shortcut: 2√2 + 2√2 = 4√2 — the two short distances sum EXACTLY to the long one, so the middle address lies on the segment between the outer two: collinearity, with order information the other machines do not give.',
              'Step 5 — the vertical stress test: for (1, 2), (1, 5), (1, 9) the slope route divides by a zero run and stalls — but the shoelace gives ½|1(5−9) + 1(9−2) + 1(2−5)| = ½·0 = 0, and the distances give √9 = 3, √16 = 4, √49 = 7 with 3 + 4 = 7 — both march on. The shoelace (and the distance route) are vertical-proof; the slope route is not.',
            ],
            answer: 'collinear by all three machines — shoelace 0; slopes 1 = 1 through the shared point; 2√2 + 2√2 = 4√2 (2.8284271 + 2.8284271 = 5.6568542); on the vertical triple, the shoelace still returns 0 and the distances still add (3 + 4 = 7), while the slope route divides by zero.',
          },
          {
            q: 'Build the perpendicular bisector of the segment from A = (−2, 3) to B = (6, −1) as a locus: write the equidistance condition, convert it to an equation, simplify to a line, and verify the three demands chapter 7 places on a perpendicular bisector — through the midpoint, perpendicular to AB, genuinely equidistant.',
            solution: [
              'Step 1 — the condition: the locus is the set of addresses P = (x, y) with d(P, A) = d(P, B), that is (x+2)² + (y−3)² = (x−6)² + (y+1)².',
              'Step 2 — expand and cancel: x² + 4x + 4 + y² − 6y + 9 = x² − 12x + 36 + y² + 2y + 1 — the x² and y² cancel on both sides (the signature of a LINEAR locus), leaving 16x − 8y = 24.',
              'Step 3 — the line: y = 2x − 3 — the equidistant set is a straight line, computed rather than constructed.',
              'Step 4 — demand one, the midpoint: M = ((−2+6)/2, (3+(−1))/2) = (2, 1), and 2·2 − 3 = 1 — the bisector passes through it ✓.',
              'Step 5 — demand two, perpendicularity: the slope of AB is (−1−3)/(6−(−2)) = −4/8 = −1/2, and the bisector\u2019s slope 2 gives product (−1/2)·2 = −1 ✓. Demand three, equidistance: the test address (4, 5) lies on y = 2x − 3, and its distances are √((4+2)² + (5−3)²) = √40 to A and √((4−6)² + (5+1)²) = √40 to B — equal ✓. Three demands, three receipts.',
            ],
            answer: '16x − 8y = 24, that is y = 2x − 3 — through the midpoint (2, 1), perpendicular to AB (slopes 2 and −1/2, product −1), and equidistant (the test address (4, 5) prices √40 to both ends).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the midpoint formula M = ((x₁+x₂)/2, (y₁+y₂)/2) from congruent triangles alone — no rotations quoted. Given A = (x₁, y₁) and B = (x₂, y₂) with midpoint M, draw the horizontal through M meeting the vertical line through A at P and the vertical line through B at Q; finish the argument and then run the swapped version for the other coordinate.',
            solution: [
              'Step 1 — the furniture: assume y₁ < y₂ (the mirrored case is identical). The horizontal through M meets the vertical line through A at P = (x₁, y_M) and the vertical line through B at Q = (x₂, y_M) — three heights, two verticals, one horizontal.',
              'Step 2 — the two right triangles: △APM has its right angle at P (a vertical line meets a horizontal line) with hypotenuse AM; △BQM has its right angle at Q with hypotenuse MB.',
              'Step 3 — the congruence: AM = MB, because M is the midpoint; ∠AMP = ∠BMQ, because they are vertical angles — the two lines AB and PQ cross at M; and the right angles at P and Q match. Two angles and a non-included side: the triangles are congruent by AAS (the congruence criteria of Lesson 3.2).',
              'Step 4 — the payoff: corresponding parts give AP = BQ, that is y_M − y₁ = y₂ − y_M — so 2y_M = y₁ + y₂, hence y_M = (y₁ + y₂)/2.',
              'Step 5 — the swapped argument for x: draw the VERTICAL through M, meeting the horizontal line through A at R and the horizontal line through B at S; the congruent right triangles ARM and BSM (right angles, vertical angles at M, AM = MB) give x_M − x₁ = x₂ − x_M, hence x_M = (x₁ + x₂)/2.',
              'Step 6 — the receipts: the averaging formula is now a theorem of congruent triangles — chapter 3\u2019s craft wearing coordinates — and the pinned witness prices consistently: (−2, 3) and (6, −1) average to (2, 1), with both halves at √20 = 4.4721360.',
            ],
            answer: '△APM ≅ △BQM by AAS (right angles at P and Q, vertical angles at M, AM = MB), so AP = BQ gives y_M = (y₁+y₂)/2; the swapped argument on the vertical through M gives x_M = (x₁+x₂)/2 — the midpoint formula proved from congruent triangles.',
          },
          {
            q: 'The doorstep puzzle: given the two addresses A = (1, 2) and B = (4, 6), find BOTH addresses C for which the triangle ABC is right-angled at A with AB = AC. Verify both by distances and by the perpendicularity criterion, and price one of the two triangles by the shoelace, cross-checking against Lesson 9.1\u2019s ½·base·height.',
            solution: [
              'Step 1 — the shape of the move: AB has run 3 and rise 4 — length 5, slope 4/3. A right angle at A with an equal leg needs the displacement (3, 4) turned a quarter-turn: to (−4, 3) on one side or (4, −3) on the other.',
              'Step 2 — the candidates: C₁ = A + (−4, 3) = (−3, 5) and C₂ = A + (4, −3) = (5, −1) — two addresses, one on each side of the line AB.',
              'Step 3 — verify the legs: AC₁ = √((−3−1)² + (5−2)²) = √(16 + 9) = √25 = 5, and AC₂ = √((5−1)² + (−1−2)²) = √(16 + 9) = √25 = 5 — both equal AB = 5 ✓.',
              'Step 4 — verify the right angles: slope AC₁ = (5−2)/(−3−1) = −3/4 and slope AC₂ = (−1−2)/(5−1) = −3/4, and (4/3)·(−3/4) = −1 in both cases ✓ — two right isosceles triangles, mirror twins across AB.',
              'Step 5 — the shoelace on A, B, C₂: ½|1(6−(−1)) + 4(−1−2) + 5(2−6)| = ½|7 − 12 − 20| = ½·25 = 12.5 — and the Lesson 9.1 cross-check: ½·AB·AC = ½·5·5 = 12.5 ✓, the shape book and the address book agreeing to the decimal.',
              'Step 6 — the doorstep flavour: no construction was drawn — the third vertex was COMPUTED, both candidates arrived at once, and each verification was a substitution. That is what addresses buy, and it is why the next book opens here.',
            ],
            answer: 'C₁ = (−3, 5) and C₂ = (5, −1) — each with AC = 5 = AB and slope −3/4 against 4/3 (product −1); the shoelace prices either triangle at 12.5 = ½·5·5, agreeing with Lesson 9.1.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + the closing paragraph                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The distance formula',
      latex: 'd = \\sqrt{(x_{2} - x_{1})^{2} + (y_{2} - y_{1})^{2}}',
      note: 'Equation (12.8), proved from the Pythagoras of Lesson 4.4: the run x₂ − x₁ and the rise y₂ − y₁ squared (the signs die), summed, rooted — the axis-corner right triangle\u2019s hypotenuse. Witnesses: d((0,0),(3,4)) = 5; d((1,2),(4,6)) = 5; d((−2,3),(6,−1)) = √80 = 8.9442719 (equivalently 4√5); d((0,0),(8,15)) = 17. Triples to spot before computing: 3-4-5, 5-12-13, 8-15-17.',
    },
    {
      kind: 'formula',
      name: 'The midpoint formula',
      latex: 'M = \\left( \\tfrac{x_{1} + x_{2}}{2},\\ \\tfrac{y_{1} + y_{2}}{2} \\right)',
      note: 'The average of the endpoints — the arithmetic face of the midline world (Lesson 6.2), certified by the bisecting diagonals of the axis-corner parallelogram (Lesson 6.1), by the half-turn of Lesson 5.1, or by congruent triangles (the L6 proof). Witnesses: (−2, 3) and (6, −1) average to (2, 1), each half pricing √20 = 4.4721360 = √80/2; (0, 0) and (8, 15) average to (4, 7.5). Backtrack with the endpoint-sum machine: B = 2M − A.',
    },
    {
      kind: 'formula',
      name: 'The shoelace (area from addresses)',
      latex: 'A = \\tfrac{1}{2}\\,\\Bigl| x_{1}(y_{2} - y_{3}) + x_{2}(y_{3} - y_{1}) + x_{3}(y_{1} - y_{2}) \\Bigr|',
      note: 'Equation (12.9): list the vertices in walking order; each x multiplies the difference of its neighbours\u2019 y-coordinates; sum, halve, absolute value — and the same criss-cross extends to any polygon. Witnesses: (1,2), (3,4), (5,6) → 0, collinear (area zero IS the collinearity test); (1,2), (3,4), (5,7) → 1, the near miss; the rectangle (0,0), (6,0), (6,4), (0,4) → 24 = 6 × 4, agreeing with Lesson 9.1.',
    },
    {
      kind: 'formula',
      name: 'The section formula and the centroid',
      latex: 'P = \\left( \\tfrac{m\\,x_{2} + n\\,x_{1}}{m + n},\\ \\tfrac{m\\,y_{2} + n\\,y_{1}}{m + n} \\right) \\quad (AP : PB = m : n)',
      note: 'Each endpoint weighted by the OTHER side\u2019s ratio number — the closer end pulls harder; the 1:1 case is the midpoint. The 2:1 case on a median prices the centroid\u2019s division: the centroid is the average of the vertices, G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3). Witnesses: the 1:2 split of (0,0)→(6,9) is (2, 3) with AP = √13 and PB = 2√13; the centroid of (0,0), (6,0), (0,9) is the same point, with AG = √13 = 3.6055513, GM = √13/2 = 1.8027756, ratio exactly 2.',
    },
    {
      kind: 'formula',
      name: 'Slope, parallel and perpendicular',
      latex: 'm = \\tfrac{y_{2} - y_{1}}{x_{2} - x_{1}}, \\qquad m_{1} = m_{2} \\iff \\text{parallel}, \\qquad m_{1} \\cdot m_{2} = -1 \\iff \\text{perpendicular}',
      note: 'Direction as a number: parallel by equality, perpendicular by the negative reciprocal — the quarter-turn (Lesson 5.1) swaps run and rise with one sign flip, so the perpendicular to b/a is −a/b. Witness: the line (1,2)→(4,6) carries 4/3; its perpendicular carries −3/4; product (4/3)·(−3/4) = −1 — the first coordinate proof of a chapter-2 fact. Vertical lines have no slope number: the flagged exception.',
    },
    {
      kind: 'formula',
      name: 'The circle equation',
      latex: '(x - a)^{2} + (y - b)^{2} = r^{2}',
      note: 'Equation (12.10): the distance formula squared into a membership test — chapter 7\u2019s locus sentence in addresses. Witness: (x−3)² + (y+2)² = 25, centre (3, −2), radius 5 (mind the y + 2, which is y − (−2)). (6, 2): 9 + 16 = 25 — ON; (7, 1): 16 + 9 = 25 — ON; (0, 0): 9 + 4 = 13 < 25 — INSIDE at √13 = 3.6055513 < 5. Equal means on, less means inside, more means outside.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'coordinate address (the ordered pair)', def: 'The pair (x, y) naming a point of the plane: x signed units along the horizontal from the origin, then y signed units along the vertical. Every point has exactly one address and every address names exactly one point — the one-to-one census that one number could not deliver, because the perpendicular at any single station carries infinitely many colliding claimants. Ordered is load-bearing: (3, 4) and (4, 3) are different points. Addresses carrying a zero live on an axis and belong to no quadrant.' },
        { term: 'the Cartesian plane', def: 'Two perpendicular number lines — the x-axis and the y-axis — crossing at the origin O = (0, 0), with rightward and upward positive. Named Cartesian from Cartesius, the Latinized name of Descartes, by the century that consolidated his idea. The honest census: the 1637 text of La Géométrie — Leiden, one of three essays appended to the Discours de la méthode, about 115 pages — contains no perpendicular axes pair, no origin, no ordered pairs, no negative coordinates, no quadrants; it worked with ONE reference line per problem, measuring along it and perpendicular to it, and turned geometric conditions into equations in two unknowns.' },
        { term: 'quadrant', def: 'One of the four sign regions cut out by the axes: I (+, +) upper right, II (−, +) upper left, III (−, −) lower left, IV (+, −) lower right — numbered counterclockwise from the upper right. The sign pair of an address is its quadrant passport, read x first, y second; a zero in the address means an axis point, and no quadrant at all. The census is the address book\u2019s first machine: two signs, one verdict, no computation.' },
        { term: 'distance formula', def: 'Equation (12.8): d = √((x₂−x₁)² + (y₂−y₁)²) — the Pythagoras of Lesson 4.4 wearing addresses, the gap between two points as the hypotenuse of the axis-corner right triangle with legs the run and the rise. The signs die in the squares, so the formula needs no quadrant cases. Witnesses: 5 (twice, from different postcodes — the machine is blind to position), √80 = 8.9442719, and 17. Discipline: spot the triple (3-4-5, 5-12-13, 8-15-17) before touching the root; keep the surd exact when no triple lives there.' },
        { term: 'midpoint formula', def: 'M = ((x₁+x₂)/2, (y₁+y₂)/2): the average of the endpoints, coordinate by coordinate — the arithmetic face of the midline world of Lesson 6.2. Certifiable three ways: the bisecting diagonals of the axis-corner parallelogram (Lesson 6.1), the half-turn symmetry of Lesson 5.1, or congruent triangles from first principles (the L6 exercise). Witnesses: (−2, 3) and (6, −1) average to (2, 1); (0, 0) and (8, 15) average to (4, 7.5) — halves of odd numbers end in .5, no apology needed. Backtracks by the endpoint-sum machine A + B = 2M.' },
        { term: 'shoelace formula', def: 'Equation (12.9): the area of a polygon computed from its vertex addresses listed in walking order — each x multiplied by the difference of its neighbours\u2019 y-coordinates, the sum halved and absolute-valued. Descended from the base-times-height of Lesson 9.1 through signed fan-triangles at the origin; the cancellation proof is owed to the Coordinate Geometry book. Its zero case is the collinearity test: (1,2), (3,4), (5,6) price 0 — one line; lift one vertex to (5,7) and the price is 1. The near miss is the discipline builder: one digit changes the verdict.' },
        { term: 'section formula', def: 'The point dividing the segment from A = (x₁, y₁) to B = (x₂, y₂) in the ratio AP : PB = m : n is P = ((m·x₂ + n·x₁)/(m+n), (m·y₂ + n·y₁)/(m+n)) — each endpoint weighted by the OTHER side\u2019s ratio number, so the closer end pulls harder. The 1:1 case is the midpoint machine; the 2:1 case on a median prices the centroid\u2019s division. Witness: the 1:2 split of (0,0)→(6,9) lands on (2, 3), with AP = √13 and PB = 2√13. The external section — dividing from outside the segment — is Door One\u2019s business, named and owed.' },
        { term: 'centroid (in addresses)', def: 'The average of the three vertices: G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3) — the balance point of the triangle, where the medians concur. Chapter 3\u2019s Ceva (Lesson 3.5) proved the concurrence by ratios; the address book computes the point and prices its division: every median is split 2:1 from vertex to side, the pinned witness being AG = √13 = 3.6055513 against GM = √13/2 = 1.8027756, ratio exactly 2. The other centres — circumcentre, orthocentre, incentre, excentres — are address computations waiting behind Door One.' },
        { term: 'slope and the perpendicularity criterion', def: 'The slope m = (y₂−y₁)/(x₂−x₁) is a line\u2019s direction as a number: the rise one unit of run buys. Parallel lines have equal slopes (and a shared point makes them one line); perpendicular lines have slopes multiplying to −1, each the negative reciprocal of the other — the quarter-turn of Lesson 5.1 swaps run and rise with one sign flip, turning b/a into −a/b. Witness: 4/3 against −3/4, product −1, the right angle at (4, 6) computed rather than checked by set square — the first coordinate proof of a chapter-2 fact. Vertical lines have no slope number: the honestly flagged exception.' },
        { term: 'the circle equation and the locus handoff', def: 'Equation (12.10): (x−a)² + (y−b)² = r², the distance formula squared into a membership test — substitute an address, compare with r²: equal is on, less is inside, more is outside. The pinned witness (x−3)² + (y+2)² = 25 carries (6, 2) and (7, 1) on the rim and (0, 0) inside at √13 = 3.6055513. The pattern — geometric condition, equation, solution set — is the LOCUS method, and it is the opening move of Coordinate Geometry, Chapter 1, \u201cThe Coordinate System and the Locus Idea\u201d (first lesson \u201cAxes, Quadrants and the Address of a Point\u201d); Trigonometry, the triangle\u2019s measuring instrument, is the second door out of this book.' },
      ],
    },
    {
      kind: 'para',
      text: 'Stand on the doorstep and look back once. The book began with five licenses to draw — a line between any two points, a circle at any centre — and one suspicious fifth postulate about parallels meeting; it learned to prove, to fold, to scale, to turn, to circle, to construct, to measure, to lift into three dimensions, and to doubt the fifth postulate honestly. And now, at the very last, it has given every figure a name anyone can compute with: the address that turns distance into Pythagoras, the midpoint into an average, area into a criss-cross, the centroid into a third of a sum, perpendicularity into a product of −1, the circle into an equation. Eleven chapters of shape arguments stand behind every one of those formulas — they are why the formulas are true — and the arithmetic stands beside them, ready for any reader with a pencil. The history was kept honest throughout: the idea belongs to Leiden, 1637, and to Fermat\u2019s quiet manuscript of 1636, printed only in 1679; the picture belongs to the century after. The doorstep is swept. Door One — Coordinate Geometry, \u201cThe Coordinate System and the Locus Idea\u201d, opening with \u201cAxes, Quadrants and the Address of a Point\u201d — takes the machine; Door Two — Trigonometry, the triangle\u2019s measuring instrument — takes the triangle. Twelve chapters, one arc, complete: postulates to addresses. The book closes here; the mathematics does not.',
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

export const chapter12: Chapter = {
  number: 12,
  slug: 'the-synthesis-and-the-doorstep',
  title: 'The Synthesis and the Doorstep',
    summary:
      'The closing synthesis in the house manner: competition geometry craft (the auxiliary line, the construction you add, the diagram census — olympiad-style worked problems at graded levels), the book in one page (the theorem map from postulates to volumes), and the doorstep itself: figures acquire addresses — Descartes\u2019s idea — handing off to Coordinate Geometry, with Trigonometry named as the triangle\u2019s measuring instrument.',
  status: 'complete',
  lessons: [lessonGeo121, lessonGeo122, lessonGeo123],
  plannedLessons: [],
}
