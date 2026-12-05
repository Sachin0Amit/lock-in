import type { Lesson } from '../../../src/data/library/types'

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
