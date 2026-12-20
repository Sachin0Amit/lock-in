import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* COORDINATE GEOMETRY — chapter 1, lesson 1.4 (RUN 149, seat 148-d)   */
/* "Polar Coordinates"                                                 */
/* Every number in this file is machine-pinned pre-prose by            */
/* scripts/pin_check_cg148.py (the cg104 section — ALL GREEN; the      */
/* r=2a·cos(theta) witness corrected at source 2026-12-09: polar       */
/* (3, 60 deg) = Cartesian (1.5, 2.5980762), exactly 3 from (3,0)).    */
/* Figure palette: orange/teal polar family per the master plan.       */
/* SVG text law: minus U+2212, no carets (Unicode superscripts),       */
/* no text below 10.5 units, halo = white stroke BEHIND the glyph.     */
/* Angles carry the degree sign in SVG text as plain text.             */
/* ------------------------------------------------------------------ */

const c104 = {
  ink: '#9a3412', // primary text — deep burnt-orange ink
  mid: '#ea580c', // vivid orange — computed values, second-level labels
  orange: '#f97316', // bright orange — structure strokes, rays
  teal: '#0d9488', // vivid teal — circles, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  deepTeal: '#115e59', // deep teal — heavy secondary strokes, distance chords
  amber: '#d97706', // bright amber — angle arcs, pinned values
  lime: '#65a30d', // bright lime — tick numerals, footprint labels
  red: '#dc2626', // vivid red — right angles, warnings
  panel: '#ffedd5', // orange tinted fill
  panel2: '#fef3c7', // amber tinted fill
  panel3: '#ccfbf1', // teal tinted fill
  sep: '#fed7aa', // separators, faint fills
  faint: '#5eead4', // faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f104 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg104 SVG helpers (plain text only — no $, minus is U+2212; the     */
/* halo variant strokes white BEHIND the glyph via paint-order)        */
/* ------------------------------------------------------------------ */
const cg104Txt = (
  x: number, y: number, s: string,
  size = 13, color = c104.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f104}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg104Halo = (
  x: number, y: number, s: string,
  size = 11, color = c104.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f104}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${c104.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg104Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c104.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg104Dot = (x: number, y: number, color = c104.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg104Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg104Circ = (cx: number, cy: number, r: number, color = c104.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);     */
/** sweep 1 = clockwise on screen; a NEGATIVE a is above the axis        */
const cg104Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = c104.amber, w = 1.8, ccw = false,
): string => {
  const p = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const cg104Badge = (x: number, y: number, s: string, ring = c104.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${c104.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f104}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

const cg104RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c104.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg104Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg104Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c104.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg104Line(sx, sy, ex, ey, color, w, dash) + cg104Head(x2, y2, ux, uy, color) +
    (both ? cg104Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc> */
const cg104Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the polar frame: pole, polar axis, the address      */
/* (5, 53.1301024 deg) with r and theta marked (u = 48).                */
/* ------------------------------------------------------------------ */
const cg104F1 = (title: string, desc: string): string => {
  const ox = 120, oy = 430, u = 48
  const P = [ox + 5 * u * Math.cos((53.1301024 * Math.PI) / 180), oy - 5 * u * Math.sin((53.1301024 * Math.PI) / 180)]
  return cg104Svg(560, 540, title, desc, [
    cg104Line(ox - 30, oy, ox + 400, oy, c104.orange, 2.6),
    cg104Head(ox + 400, oy, 1, 0, c104.orange),
    cg104Line(ox, oy, ox, 90, c104.faint, 1.4, '5 5'),
    cg104Txt(ox + 396, oy + 20, 'the polar axis', 12, c104.ink, 'end'),
    cg104Dot(ox, oy, c104.ink, 5),
    cg104Halo(ox - 4, oy + 22, 'O — the pole', 12.5, c104.ink),
    [1, 2, 3, 4, 5].map((k) => cg104Line(ox + k * u, oy - 4, ox + k * u, oy + 4, c104.mid, 1.6)).join(''),
    [1, 2, 3, 4].map((k) => cg104Halo(ox + k * u, oy + 18, String(k), 10.5, c104.mid)).join(''),
    cg104Line(ox, oy, P[0] + 14 * Math.cos((-53.1301024 * Math.PI) / 180), P[1] + 14 * Math.sin((-53.1301024 * Math.PI) / 180), c104.teal, 2.6),
    cg104Dot(P[0], P[1], c104.orange, 5.5),
    cg104Halo(P[0] + 66, P[1] - 10, 'P(5, 53.1301024°)', 12.5, c104.orange, 'start'),
    cg104Halo(ox + 220, oy - 34, 'r = 5 — the radius vector', 12, c104.tealInk, 'start'),
    cg104Arc(ox, oy, 62, 0, -53.1301024, c104.amber, 2),
    cg104Halo(ox + 86, oy - 34, 'θ = 53.1301024°', 12, c104.amber, 'start'),
    cg104Arc(ox, oy, 88, 0, -26, c104.faint, 1.4),
    cg104Arc(ox, oy, 88, -80, -53.1301024, c104.faint, 1.4),
    cg104Badge(452, 96, '1'),
    cg104Halo(452, 130, 'the address is a walk:', 11.5, c104.tealInk),
    cg104Halo(452, 148, 'face 53.1301024°, walk 5', 11.5, c104.tealInk),
    cg104Halo(280, 482, 'the pole replaces the origin, the polar axis replaces the x-axis,', 12, c104.ink),
    cg104Halo(280, 501, 'and the address (5, 53.1301024°) means: stand at the pole, face 53.1301024°', 12, c104.ink),
    cg104Halo(280, 520, 'anticlockwise from the axis, walk 5 units — distance and direction', 12, c104.tealInk),
  ].join(''))
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the conversion right triangle behind x=r·cos,       */
/* y=r·sin for the witness (3, 4) at r = 5, theta = 53.1301024 deg.     */
/* ------------------------------------------------------------------ */
const cg104F2 = (title: string, desc: string): string => {
  const ox = 110, oy = 440, u = 44
  const P = [ox + 3 * u, oy - 4 * u]
  return cg104Svg(560, 540, title, desc, [
    cg104Line(ox - 30, oy, ox + 380, oy, c104.faint, 1.4, '5 5'),
    cg104Line(ox, oy + 20, ox, 90, c104.faint, 1.4, '5 5'),
    cg104Poly([[ox, oy], [P[0], oy], [P[0], P[1]]], c104.panel, 0.45, c104.teal, 2.4),
    cg104Line(ox, oy, P[0], P[1], c104.orange, 2.8),
    cg104Dot(ox, oy, c104.ink, 5),
    cg104Dot(P[0], P[1], c104.orange, 5.5),
    cg104RA(P[0], oy, 0, -1, 1, 0, 12, c104.red),
    cg104Halo(P[0] + 46, P[1] - 6, 'P(3, 4)', 12.5, c104.orange, 'start'),
    cg104Halo((ox + P[0]) / 2, oy + 18, 'x = r·cosθ = 3', 12, c104.tealInk),
    cg104Halo(P[0] + 40, (oy + P[1]) / 2, 'y = r·sinθ = 4', 12, c104.tealInk, 'start'),
    cg104Halo((ox + P[0]) / 2 + 8, (oy + P[1]) / 2 - 14, 'r = 5', 12.5, c104.amber),
    cg104Arc(ox, oy, 54, 0, -53.1301024, c104.amber, 2),
    cg104Halo(ox + 74, oy - 28, 'θ = 53.1301024°', 12, c104.amber, 'start'),
    cg104Badge(452, 96, '2'),
    cg104Halo(452, 130, 'the drop turns polar', 11.5, c104.tealInk),
    cg104Halo(452, 148, 'into the old right triangle', 11.5, c104.tealInk),
    cg104Halo(280, 484, 'x = r·cos(53.1301024°) = 5 × 0.6 = 3 and y = r·sin(53.1301024°) = 5 × 0.8 = 4 — the conversion pair', 12, c104.ink),
    cg104Halo(280, 503, 'is Pythagoras wearing a compass: the hypotenuse is r, the legs are the drops,', 12, c104.tealInk),
    cg104Halo(280, 522, 'the angle sits at the pole', 12, c104.tealInk),
  ].join(''))
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the quadrant-care wheel: (3, 4) and (-3, 4) share   */
/* the arctan ratio 4/3 but carry 53.1301024 deg vs 126.8698976 deg.    */
/* ------------------------------------------------------------------ */
const cg104F3 = (title: string, desc: string): string => {
  const ox = 320, oy = 330, u = 40
  const A = [ox + 3 * u, oy - 4 * u]
  const B = [ox - 3 * u, oy - 4 * u]
  return cg104Svg(640, 540, title, desc, [
    cg104Line(ox - 280, oy, ox + 280, oy, c104.faint, 1.4, '5 5'),
    cg104Line(ox, oy + 30, ox, 80, c104.faint, 1.4, '5 5'),
    cg104Line(A[0], A[1], B[0], B[1], c104.faint, 1.8, '4 4'),
    cg104Line(ox, oy, A[0], A[1], c104.orange, 2.6),
    cg104Line(ox, oy, B[0], B[1], c104.teal, 2.6),
    cg104Dot(A[0], A[1], c104.orange, 5.5),
    cg104Dot(B[0], B[1], c104.teal, 5.5),
    cg104Dot(ox, oy, c104.ink, 5),
    cg104Halo(A[0] + 52, A[1] - 8, '(3, 4): θ = 53.1301024°', 12, c104.orange, 'start'),
    cg104Halo(B[0] - 10, B[1] - 10, '(−3, 4): θ = 126.8698976°', 12, c104.tealInk, 'end'),
    cg104Halo(A[0] + 52, A[1] + 12, 'atan2(4, 3) — quadrant I', 11.5, c104.mid, 'start'),
    cg104Halo(B[0] - 10, B[1] + 14, 'atan2(4, −3) — quadrant II', 11.5, c104.teal, 'end'),
    cg104Arc(ox, oy, 58, 0, -53.1301024, c104.amber, 2),
    cg104Arc(ox, oy, 84, -126.8698976, 0, c104.teal, 2, true),
    cg104Halo(ox + 76, oy - 26, '53.13°', 11.5, c104.amber),
    cg104Halo(ox - 106, oy - 66, '126.87°', 11.5, c104.teal),
    cg104Badge(556, 96, '3'),
    cg104Halo(556, 130, 'same ratio 4/3,', 11.5, c104.tealInk),
    cg104Halo(556, 148, 'different quadrants', 11.5, c104.tealInk),
    cg104Halo(320, 500, 'arctan(4/3) alone prints 53.1301024° for BOTH points — the ratio cannot see the quadrant; the atan2 machine', 12, c104.ink),
    cg104Halo(320, 520, 'reads the signs of x and y with the ratio and hands over 53.1301024° and 126.8698976° — the honest inverse', 12, c104.tealInk),
  ].join(''))
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the non-uniqueness family: one point, three names.  */
/* ------------------------------------------------------------------ */
const cg104F4 = (title: string, desc: string): string => {
  const ox = 150, oy = 400, u = 44
  const P = [ox + 3 * u, oy - 4 * u]
  return cg104Svg(600, 540, title, desc, [
    cg104Line(ox - 40, oy, ox + 380, oy, c104.faint, 1.4, '5 5'),
    cg104Dot(ox, oy, c104.ink, 5),
    cg104Halo(ox - 4, oy + 22, 'O', 12.5, c104.ink),
    cg104Line(ox, oy, P[0], P[1], c104.orange, 2.8),
    cg104Dot(P[0], P[1], c104.orange, 6),
    cg104Halo(P[0] + 8, P[1] + 28, 'one point', 12.5, c104.orange, 'start'),
    cg104Arc(ox, oy, 54, 0, -53.1301024, c104.amber, 2),
    cg104Circ(P[0] + 26, P[1] - 26, 13, c104.teal, 1.6, '3 3'),
    cg104Head(P[0] + 26 + 13 * Math.cos((300 * Math.PI) / 180), P[1] - 26 + 13 * Math.sin((300 * Math.PI) / 180), Math.sin((300 * Math.PI) / 180), -Math.cos((300 * Math.PI) / 180), c104.teal),
    cg104Halo(P[0] + 8, P[1] - 64, '+360°k — one full turn', 11, c104.teal, 'start'),
    cg104Badge(478, 108, '4'),
    cg104Halo(478, 140, '(5, 53.1301024°)', 11.5, c104.ink),
    cg104Halo(478, 158, '= (5, 413.1301024°)', 11.5, c104.tealInk),
    cg104Halo(478, 176, '= (−5, 233.1301024°)', 11.5, c104.tealInk),
    cg104Halo(300, 482, 'one full turn returns to the same ray, and a negative radius walks the OPPOSITE ray —', 12, c104.ink),
    cg104Halo(300, 501, 'so the polar name of a point is a FAMILY, (r, θ + 360k) = (−r, θ + 180), while the Cartesian', 12, c104.ink),
    cg104Halo(300, 520, 'pair (3, 4) stays unique — both systems, honestly kept', 12, c104.tealInk),
  ].join(''))
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the negative-radius walk: (−3, 53.1301024 deg)      */
/* lands on the opposite ray, = (3, 233.1301024 deg) = (−1.8, −2.4).    */
/* ------------------------------------------------------------------ */
const cg104F5 = (title: string, desc: string): string => {
  const ox = 300, oy = 250, u = 62
  const dir = (deg: number): [number, number] => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)]
  const P = [ox - 1.8 * u, oy + 2.4 * u]
  const d1 = dir(53.1301024)
  const d2 = dir(233.1301024)
  return cg104Svg(560, 600, title, desc, [
    cg104Line(ox - 270, oy, ox + 250, oy, c104.faint, 1.4, '5 5'),
    cg104Line(ox, oy - 200, ox, oy + 320, c104.faint, 1.4, '5 5'),
    cg104Dot(ox, oy, c104.ink, 5),
    cg104Halo(ox + 6, oy - 8, 'O', 12.5, c104.ink, 'start'),
    cg104Line(ox, oy, ox + d1[0] * 3.2 * u, oy - d1[1] * 3.2 * u, c104.amber, 2.2, '6 5'),
    cg104Head(ox + d1[0] * 3.2 * u, oy - d1[1] * 3.2 * u, d1[0], -d1[1], c104.amber),
    cg104Halo(ox + d1[0] * 3.2 * u - 12, oy - d1[1] * 3.2 * u + 18, 'the ray at 53.1301024°', 11.5, c104.amber, 'end'),
    cg104Line(ox, oy, P[0], P[1], c104.teal, 3),
    cg104Dot(P[0], P[1], c104.orange, 6),
    cg104Halo(P[0] - 10, P[1] + 22, '(−1.8, −2.4)', 12.5, c104.orange, 'end'),
    cg104Halo(ox + 108, oy - 56, '(−3, 53.1301024°)', 12, c104.ink, 'start'),
    cg104Halo(ox + 108, oy - 38, 'asks for the ray, backwards', 11, c104.mid, 'start'),
    cg104Arrow(ox + d1[0] * 1.7 * u, oy - d1[1] * 1.7 * u, ox + d2[0] * 1.7 * u, oy - d2[1] * 1.7 * u, c104.teal, 1.8, '4 4'),
    cg104Halo(P[0] + 12, P[1] - 6, '= (3, 233.1301024°)', 12, c104.tealInk, 'start'),
    cg104Halo(P[0] + 12, P[1] + 12, 'the honest same point', 11, c104.tealInk, 'start'),
    cg104Badge(486, 460, '5'),
    cg104Halo(486, 482, 'a negative r is not a', 11.5, c104.tealInk),
    cg104Halo(486, 500, 'forbidden address — it is', 11.5, c104.tealInk),
    cg104Halo(486, 518, 'a walk down the OPPOSITE', 11.5, c104.tealInk),
    cg104Halo(486, 536, 'ray: (−r, θ) = (r, θ + 180°)', 11.5, c104.tealInk),
    cg104Halo(280, 554, 'the polar frame survives its own negative sign: (−3, 53.1301024°) and (3, 233.1301024°)', 12, c104.ink),
    cg104Halo(280, 573, 'are two names for one point — Cartesian (−1.8, −2.4) — because walking 3 backwards', 12, c104.ink),
    cg104Halo(280, 592, 'along a ray is walking 3 forwards down its opposite', 12, c104.tealInk),
  ].join(''))
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the polar-distance triangle: (3, 0 deg) and         */
/* (4, 90 deg) with the included right angle at the pole, d = 5.        */
/* ------------------------------------------------------------------ */
const cg104F6 = (title: string, desc: string): string => {
  const ox = 130, oy = 440, u = 44
  const P1 = [ox + 3 * u, oy]
  const P2 = [ox, oy - 4 * u]
  return cg104Svg(560, 560, title, desc, [
    cg104Line(ox - 40, oy, ox + 360, oy, c104.faint, 1.4, '5 5'),
    cg104Line(ox, oy + 20, ox, 120, c104.faint, 1.4, '5 5'),
    cg104Poly([[ox, oy], P1 as [number, number], P2 as [number, number]], c104.panel, 0.45, c104.teal, 2.4),
    cg104Line(P1[0], P1[1], P2[0], P2[1], c104.deepTeal, 2.8),
    cg104Line(ox, oy, P1[0], P1[1], c104.orange, 2.6),
    cg104Line(ox, oy, P2[0], P2[1], c104.orange, 2.6),
    cg104Dot(ox, oy, c104.ink, 5),
    cg104Dot(P1[0], P1[1], c104.orange, 5.5),
    cg104Dot(P2[0], P2[1], c104.orange, 5.5),
    cg104RA(ox, oy, 1, 0, 0, -1, 13, c104.red),
    cg104Halo(P1[0] + 44, P1[1] - 4, 'P₁(3, 0°)', 12.5, c104.orange, 'start'),
    cg104Halo(P2[0] - 10, P2[1] - 12, 'P₂(4, 90°)', 12.5, c104.orange, 'end'),
    cg104Halo(P1[0] / 2 + 4, oy + 18, 'r₁ = 3', 12, c104.tealInk),
    cg104Halo(ox - 26, (oy + P2[1]) / 2, 'r₂ = 4', 12, c104.tealInk),
    cg104Halo((P1[0] + P2[0]) / 2 + 44, (oy + P2[1]) / 2, 'd = 5', 12.5, c104.amber),
    cg104Halo(ox + 26, oy - 22, '90°', 11.5, c104.amber),
    cg104Badge(452, 96, '6'),
    cg104Halo(452, 130, 'd² = r₁² + r₂² − 2r₁r₂·cos(θ₂ − θ₁)', 11.5, c104.tealInk),
    cg104Halo(452, 148, 'the cosine rule in polar dress', 11.5, c104.tealInk),
    cg104Halo(280, 482, 'the two radius vectors and the wanted chord close a triangle whose included angle is', 12, c104.ink),
    cg104Halo(280, 501, 'θ₂ − θ₁ = 90° — the cosine rule hands over d² = 9 + 16 − 0 = 25, d = 5; and', 12, c104.ink),
    cg104Halo(280, 520, '(2, 30°) against (3, 150°) gives √19 = 4.3588989 with angle 120°', 12, c104.tealInk),
  ].join(''))
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the r = 2a·cos(theta) circle: a = 3, the theta=60   */
/* witness polar (3, 60 deg) = Cartesian (1.5, 2.5980762), Thales RA.   */
/* ------------------------------------------------------------------ */
const cg104F7 = (title: string, desc: string): string => {
  const ox = 130, oy = 420, u = 48
  const Cx = ox + 3 * u
  const r3 = 3 * u
  const W = [ox + 1.5 * u, oy - 2.5980762 * u]
  const Far = [ox + 6 * u, oy]
  return cg104Svg(560, 576, title, desc, [
    cg104Line(ox - 40, oy, ox + 420, oy, c104.faint, 1.4, '5 5'),
    cg104Line(ox, oy + 20, ox, 130, c104.faint, 1.4, '5 5'),
    cg104Circ(Cx, oy, r3, c104.teal, 2.8),
    cg104Line(ox, oy, Far[0], Far[1], c104.amber, 2, '6 4'),
    cg104Line(ox, oy, W[0], W[1], c104.orange, 2.6),
    cg104Line(W[0], W[1], Far[0], Far[1], c104.deepTeal, 2.4),
    (() => {
      const u1: [number, number] = [(ox - W[0]) / (3 * u), (oy - W[1]) / (3 * u)]
      const u2: [number, number] = [(Far[0] - W[0]) / (Math.sqrt(27) * u), (Far[1] - W[1]) / (Math.sqrt(27) * u)]
      return cg104RA(W[0], W[1], u1[0], u1[1], u2[0], u2[1], 13, c104.red)
    })(),
    cg104Dot(ox, oy, c104.ink, 5),
    cg104Dot(W[0], W[1], c104.orange, 5.5),
    cg104Dot(Far[0], Far[1], c104.teal, 5),
    cg104Halo(ox - 6, oy + 22, 'O — the pole', 12, c104.ink),
    cg104Halo(Far[0] - 10, oy + 22, '(6, 0) — the far end', 11.5, c104.tealInk, 'end'),
    cg104Halo(Far[0] - 10, oy + 40, 'of the diameter', 11.5, c104.tealInk, 'end'),
    cg104Halo(W[0] - 12, W[1] - 10, 'witness: polar (3, 60°)', 12, c104.orange, 'end'),
    cg104Halo(W[0] - 12, W[1] + 8, '= Cartesian (1.5, 2.5980762)', 11.5, c104.mid, 'end'),
    cg104Halo((ox + W[0]) / 2 + 6, (oy + W[1]) / 2 + 16, 'r = 6·cos60° = 3', 12, c104.amber),
    cg104Badge(452, 96, '7'),
    cg104Halo(452, 130, 'r = 2a·cosθ: centre (a, 0),', 11.5, c104.tealInk),
    cg104Halo(452, 148, 'radius a, THROUGH the pole', 11.5, c104.tealInk),
    cg104Halo(280, 484, 'every ray from the pole meets the circle again exactly at r = 2a·cosθ — at θ = 60°', 12, c104.ink),
    cg104Halo(280, 503, 'the radius is 3 and the point (1.5, 2.5980762) sits exactly 3 from the centre (3, 0);', 12, c104.ink),
    cg104Halo(280, 522, 'Thales closes the proof: the diameter at the pole subtends a right angle at every', 12, c104.tealInk),
    cg104Halo(280, 541, 'circle point, and the right triangle hands over r = 6·cosθ on the hypotenuse', 12, c104.tealInk),
  ].join(''))
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the four standard curves gallery: r=a, θ=α,         */
/* r=2a·cosθ, r=2a·sinθ (four mini-panels).                             */
/* ------------------------------------------------------------------ */
const cg104F8 = (title: string, desc: string): string => {
  const cell = (x0: number, y0: number, draw: string, label: string, sub: string): string =>
    cg104Line(x0 + 12, y0 + 224, x0 + 250, y0 + 224, c104.faint, 1.2, '4 4') +
    cg104Line(x0 + 30, y0 + 240, x0 + 30, y0 + 16, c104.faint, 1.2, '4 4') +
    draw +
    cg104Halo(x0 + 131, y0 + 30, label, 12.5, c104.ink) +
    cg104Halo(x0 + 131, y0 + 250, sub, 11, c104.tealInk)
  const p1 = cell(10, 10,
    cg104Circ(105 + 0, 130, 52, c104.orange, 2.8),
    'r = a', 'the circle at the pole')
  const p2 = cell(292, 10,
    cg104Line(105 + 292 - 60, 234, 105 + 292 + 60, 26, c104.orange, 2.8),
    'θ = α', 'the line through the pole')
  const p3 = cell(10, 270,
    cg104Circ(105 + 60, 130 + 260, 52, c104.teal, 2.8) + cg104Dot(105, 130 + 260, c104.ink, 4),
    'r = 2a·cosθ', 'circle through the pole, centre (a, 0)')
  const p4 = cell(292, 270,
    cg104Circ(105 + 292, 130 + 260 + 52, 52, c104.teal, 2.8) + cg104Dot(105 + 292, 130 + 260, c104.ink, 4),
    'r = 2a·sinθ', 'circle through the pole, centre (0, a)')
  return cg104Svg(560, 560, title, desc, [
    p1, p2, p3, p4,
    cg104Halo(280, 556, 'four equations, four pictures: the whole gallery carries the pole in its algebra', 12, c104.ink),
  ].join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES S1-S3 (exercise solutions):                         */
/* S1 ex-L2.1 the 6-8-10 conversion triangle with the 53.1301024 angle  */
/* S2 ex-L3.1 the (−1, −1) quadrant walk to 225 deg                     */
/* S3 ex-L3.3 the polar distance √19 triangle at included angle 60 deg  */
/* ------------------------------------------------------------------ */
const cg104S1 = (title: string, desc: string): string => {
  const ox = 110, oy = 440, u = 34
  const P = [ox + 6 * u, oy - 8 * u]
  return cg104Svg(560, 560, title, desc, [
    cg104Line(ox - 30, oy, ox + 380, oy, c104.faint, 1.4, '5 5'),
    cg104Line(ox, oy + 20, ox, 100, c104.faint, 1.4, '5 5'),
    cg104Poly([[ox, oy], [P[0], oy], [P[0], P[1]]], c104.panel, 0.45, c104.teal, 2.4),
    cg104Line(ox, oy, P[0], P[1], c104.orange, 2.8),
    cg104Dot(ox, oy, c104.ink, 5),
    cg104Dot(P[0], P[1], c104.orange, 5.5),
    cg104RA(P[0], oy, 0, -1, 1, 0, 11, c104.red),
    cg104Halo(P[0] + 44, P[1] - 4, '(6, 8)', 12.5, c104.orange, 'start'),
    cg104Halo((ox + P[0]) / 2, oy + 18, 'x = 6', 12, c104.tealInk),
    cg104Halo(P[0] + 36, (oy + P[1]) / 2, 'y = 8', 12, c104.tealInk, 'start'),
    cg104Halo((ox + P[0]) / 2 + 10, (oy + P[1]) / 2 - 12, 'r = 10', 12.5, c104.amber),
    cg104Arc(ox, oy, 46, 0, -53.1301024, c104.amber, 2),
    cg104Halo(ox + 62, oy - 24, '53.1301024°', 12, c104.amber, 'start'),
    cg104Badge(452, 96, '1'),
    cg104Halo(452, 130, 'the 3-4-5 at scale 2:', 11.5, c104.tealInk),
    cg104Halo(452, 148, 'r = 10, θ = 53.1301024°', 11.5, c104.tealInk),
    cg104Halo(280, 482, 'r = the square root of 6² + 8² = 10 and atan2(8, 6) = 53.1301024° —', 12, c104.ink),
    cg104Halo(280, 501, 'the same angle as (3, 4), the same triangle doubled: the polar address is (10, 53.1301024°):', 12, c104.ink),
    cg104Halo(280, 520, 'doubling a Cartesian point doubles r and leaves θ untouched', 12, c104.tealInk),
  ].join(''))
}

const cg104S2 = (title: string, desc: string): string => {
  const ox = 280, oy = 240, u = 58
  const P = [ox - 1 * u, oy + 1 * u]
  return cg104Svg(560, 560, title, desc, [
    cg104Line(ox - 240, oy, ox + 240, oy, c104.faint, 1.4, '5 5'),
    cg104Line(ox, oy - 200, ox, oy + 200, c104.faint, 1.4, '5 5'),
    cg104Dot(ox, oy, c104.ink, 5),
    cg104Halo(ox + 6, oy - 8, 'O', 12.5, c104.ink, 'start'),
    cg104Line(ox, oy, P[0], P[1], c104.teal, 2.8),
    cg104Dot(P[0], P[1], c104.orange, 5.5),
    cg104Halo(P[0] - 12, P[1] + 20, '(−1, −1)', 12.5, c104.orange, 'end'),
    cg104Arc(ox, oy, 44, -180, -225, c104.amber, 2, true),
    cg104Halo(ox - 66, oy + 60, '180° + 45°', 11.5, c104.amber),
    cg104Line(ox - 170, oy, ox - 240, oy, c104.mid, 1.8, '5 4'),
    cg104Halo(ox - 206, oy - 8, 'the 180° line', 10.5, c104.mid),
    cg104Arc(ox, oy, 66, -180, -180, c104.faint, 1),
    cg104Badge(470, 96, '2'),
    cg104Halo(470, 128, 'r = √2 = 1.4142136', 11.5, c104.tealInk),
    cg104Halo(470, 146, 'θ = 225° (QIII)', 11.5, c104.tealInk),
    cg104Halo(470, 164, 'arctan(1) alone: 45°', 11.5, c104.mid),
    cg104Halo(470, 182, '— it cannot see QIII', 11.5, c104.mid),
    cg104Halo(280, 482, 'both coordinates negative puts the point in quadrant III: the reference angle is', 12, c104.ink),
    cg104Halo(280, 501, 'arctan(1) = 45° and the honest polar angle is 180° + 45° = 225° — atan2(−1, −1) reads the', 12, c104.ink),
    cg104Halo(280, 520, 'signs with the ratio; arctan(−1/−1) alone would print 45° and lie', 12, c104.tealInk),
  ].join(''))
}

const cg104S3 = (title: string, desc: string): string => {
  const ox = 120, oy = 470, u = 34
  const P1 = [ox + 5 * u * Math.cos((20 * Math.PI) / 180), oy - 5 * u * Math.sin((20 * Math.PI) / 180)]
  const P2 = [ox + 3 * u * Math.cos((80 * Math.PI) / 180), oy - 3 * u * Math.sin((80 * Math.PI) / 180)]
  return cg104Svg(560, 560, title, desc, [
    cg104Line(ox - 40, oy, ox + 420, oy, c104.faint, 1.4, '5 5'),
    cg104Dot(ox, oy, c104.ink, 5),
    cg104Halo(ox - 4, oy + 20, 'O — the pole', 12, c104.ink),
    cg104Line(ox, oy, P1[0], P1[1], c104.orange, 2.6),
    cg104Line(ox, oy, P2[0], P2[1], c104.orange, 2.6),
    cg104Line(P1[0], P1[1], P2[0], P2[1], c104.deepTeal, 2.8),
    cg104Dot(P1[0], P1[1], c104.orange, 5.5),
    cg104Dot(P2[0], P2[1], c104.orange, 5.5),
    cg104Halo(P1[0] + 40, P1[1] + 14, 'P₁(5, 20°)', 12, c104.orange, 'start'),
    cg104Halo(P2[0] - 10, P2[1] - 12, 'P₂(3, 80°)', 12, c104.orange, 'end'),
    cg104Halo(P1[0] - 30, P1[1] + 34, 'r₁ = 5', 12, c104.tealInk),
    cg104Halo(P2[0] - 28, P2[1] + 40, 'r₂ = 3', 12, c104.tealInk, 'end'),
    cg104Halo((P1[0] + P2[0]) / 2 + 30, (P1[1] + P2[1]) / 2, 'd = √19 = 4.3588989', 12.5, c104.amber, 'start'),
    cg104Arc(ox, oy, 54, -80, -20, c104.amber, 2),
    cg104Halo(ox + 84, oy - 34, '60°', 12, c104.amber),
    cg104Badge(462, 96, '3'),
    cg104Halo(462, 128, 'd² = 25 + 9 − 30·cos60°', 11.5, c104.tealInk),
    cg104Halo(462, 146, '= 34 − 15 = 19', 11.5, c104.tealInk),
    cg104Halo(280, 508, 'the included angle at the pole is θ₂ − θ₁ = 60°, so the cosine rule gives d² = 25 + 9 −', 12, c104.ink),
    cg104Halo(280, 527, '2·5·3·0.5 = 19 — the same √19 = 4.3588989 as the pinned (2, 30°)-(3, 150°) pair —', 12, c104.ink),
    cg104Halo(280, 546, 'different rays, same cosine, same distance', 12, c104.tealInk),
  ].join(''))
}

export const lessonCg104: Lesson = {
  id: 'cg-polar-coordinates',
  number: '1.4',
  title: 'Polar Coordinates',
  concepts: ['the pole', 'the polar axis', 'radius vector', 'polar angle', 'coordinate conversion', 'negative radius', 'polar equations of curves', 'the atan2 machine'],
  objectives: [
    'read and write polar addresses (r, θ) against the pole and the polar axis, including axis and ray cases',
    'convert polar addresses to Cartesian and back with the pinned seven-witness table, honoring the quadrant care',
    'run the atan2 machine honestly — explain why arctan(y/x) alone lies in quadrants II and III',
    'name the non-uniqueness family (r, θ + 360k) = (−r, θ + 180) and walk negative-radius re-expressions',
    'compute distances between polar addresses by the cosine-rule law and convert equations both directions',
    'match the standard polar curves r = a, θ = α, r = 2a·cosθ and r = 2a·sinθ to their Cartesian circles',
  ],
  prerequisites: ['cg-axes-quadrants-and-the-address-of-a-point', 'geo-angles-types-pairs-and-measures'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [
    {
      kind: 'para',
      text: 'Every address so far in this book has answered two questions about a point: how far ACROSS and how far UP — the Cartesian street grid, walked from a fixed origin. This lesson installs a different interrogator, one the navigators, the astronomers and the radar operators never stopped using: how far OUT, and in which DIRECTION. Stand at a fixed lamp — the pole, the frame\u2019s new origin — face a fixed ray — the polar axis, the frame\u2019s new prime meridian — and describe any point by the distance you must walk and the angle you must turn. The address becomes (r, θ): a radius and a rotation, a compass-and-range fixing where street-and-avenue was. The 1.1 machine (the frame, the quadrants, the address as a certificate) does not retire; it gains a second dialect, and the conversion pair between the two dialects is this lesson\u2019s first theorem — Equation (1.15) — proved by nothing more than the right triangle the two frames share. But the honest ledger has a debit column too: polar names are NOT unique, the radius may be negative (a walk down the opposite ray), and the naive arctan(y/x) inverse lies in two of the four quadrants. The lesson prices every one of those debts, converts equations as well as points, and closes with the curves the frame was born to describe — circles centred at the pole, rays through it, and the two families of circles that pass through it.',
    },
    {
      kind: 'heading',
      text: 'The Polar Frame',
    },
    {
      kind: 'para',
      text: 'The installation takes exactly two decisions. First, choose a point O of the plane and name it the POLE — the lamp everything is measured from, the polar frame\u2019s only anchor (the origin\u2019s successor). Second, choose a ray — a half-line starting at O and running forever in one chosen direction — and name it the POLAR AXIS, the frame\u2019s east (the prime meridian every angle is reckoned from). With the two choices made, every point P of the plane carries a new address (r, θ): r, the RADIUS VECTOR, is the straight distance OP from the pole to the point — always read first, and for now always taken non-negative; θ, the POLAR ANGLE, is the angle from the polar axis to the ray OP, measured anticlockwise (the mathematician\u2019s positive turn, the same convention Geometry 4.1 fixed for bearing work). The address (5, 53.1301024°) says: face 53.1301024° up from the axis, walk 5 units. Figure F1 draws the whole instrument, and the walking reading — face, then pace — is the frame\u2019s whole grammar.',
    },
    {
      kind: 'figure',
      caption: 'The polar frame, true to scale at 48 pixels per unit: the pole O, the polar axis running right with its unit ticks, and the point P(5, 53.1301024°) — the teal radius vector of length 5 and the amber angle arc of 53.1301024° marked. The address is a walk: face the angle, pace the radius.',
      svg: cg104F1(
        'The polar frame: the pole O, the polar axis, and the point (5, 53.1301024°) with radius vector 5 and angle arc 53.1301024° marked',
        'A horizontal polar axis with unit ticks runs right from the pole O. A teal segment of length 5 rises at 53.1301024° to the orange point P, with the amber angle arc between axis and segment labelled 53.1301024°. A badge and notes below give the face-then-pace reading of the address (5, 53.1301024°).',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The polar address (r, θ)',
      text: 'Given the pole O and the polar axis (a chosen ray from O), the polar address of a point P is the ordered pair (r, θ) where r = OP, the distance from the pole to the point (the radius vector\u2019s length), and θ = the angle from the polar axis to the ray OP, measured anticlockwise. The order is radius first, angle second — the reverse of the everyday bearing habit, and the first trap of the frame. The pole itself carries (0, θ) for EVERY θ: its radius is zero, so the angle has nothing to aim at — the honest degeneracy, priced in the non-uniqueness section below.',
    },
    {
      kind: 'para',
      text: 'Two conventions need their honesty declared now, not later. The anticlockwise-positive turn matches the unit circle and the trigonometric tables — a clockwise angle simply goes negative, so (5, −306.8698976°) would name the same point as (5, 53.1301024°) (−306.8698976° + 360° = 53.1301024°), a taste of the non-uniqueness to come. And the angle is measured from the AXIS TO THE RAY — the ray OP itself, not its drop — so the address is intrinsically about the direction of the point, not the direction of its shadow. Both choices are conventions, not laws of nature; both are the community\u2019s fixed usage, and every machine below assumes them exactly.',
    },
    {
      kind: 'heading',
      text: 'Conversion: Both Directions',
    },
    {
      kind: 'para',
      text: 'The two frames share one right triangle, and the shared triangle is the whole conversion theory. Given a polar address (r, θ) with r ≥ 0: drop the perpendicular from P to the polar axis\u2019s line. The drop\u2019s foot sits at horizontal distance r·cosθ from the pole, and the drop itself rises r·sinθ — because the angle at the pole is θ, the hypotenuse is r, and adjacent = hypotenuse·cos, opposite = hypotenuse·sin (the 1.1 drop discipline and the elementary definitions of the trigonometric ratios, geometry 4.1\u2019s ground). So the Cartesian address is x = r·cosθ, y = r·sinθ — Equation (1.15) — and Figure F2 draws it on the chapter\u2019s oldest witness: (5, 53.1301024°) converts to (5 × 0.6, 5 × 0.8) = (3, 4), the 3-4-5 triangle wearing a compass. Every polar-to-Cartesian conversion in this book is that one triangle, re-measured.',
    },
    {
      kind: 'equation',
      latex: 'x = r \\cos\\theta, \\qquad y = r \\sin\\theta \\qquad \\text{(the conversion pair: polar to Cartesian)}',
      note: 'Equation (1.15): the right triangle shared by both frames does the work — r the hypotenuse, θ at the pole, the drops carrying x and y. Witnesses: (5, 53.1301024°) → (3, 4); (√2, 135°) → (−1, 1), because cos135° = −√2/2 and sin135° = √2/2 multiply √2 to −1 and 1; (4, 210°) → (−3.4641016, −2), the third quadrant\u2019s double negative. The pair is quadrant-blind: cos and sin carry the signs, no separate passport needed.',
    },
    {
      kind: 'figure',
      caption: 'The conversion right triangle, true to scale at 44 pixels per unit: the pole, the axis, and P(3, 4) reached as the polar point (5, 53.1301024°) — the orange hypotenuse r = 5, the teal legs x = r·cosθ = 3 and y = r·sinθ = 4, the red right angle at the drop foot, and the amber 53.1301024° arc at the pole.',
      svg: cg104F2(
        'The conversion pair on the witness (5, 53.1301024°) = (3, 4): the right triangle with r = 5, x = 3, y = 4 and the angle at the pole',
        'Dashed axes through the pole. A tinted right triangle carries the orange hypotenuse from the pole to P(3, 4) labelled r = 5, the horizontal leg labelled x = 3 and the vertical leg labelled y = 4, with the amber angle arc 53.1301024° at the pole and a red right angle at the drop foot. Notes below state the conversion pair and its Pythagorean reading.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The inverse machine, proved — and the quadrant care',
      statement: 'From x = r·cosθ and y = r·sinθ (Equation (1.15)) recover r and θ: the radius by Pythagoras, the angle by a machine that sees quadrants — and the reason the bare ratio cannot, laid out step by step.',
      steps: [
        { label: 'The radius', explanation: 'Square both equations and add: x² + y² = r²cos²θ + r²sin²θ = r²(cos²θ + sin²θ) = r² — the Pythagorean identity doing the collapsing. So r = the square root of x² + y²: the radius vector is just the 1.2 origin distance wearing its polar name, and on the principal range r ≥ 0 the positive branch recovers it exactly.' },
        { label: 'The ratio', explanation: 'Divide the two equations: y/x = (r·sinθ)/(r·cosθ) = tanθ — so the RATIO of the coordinates recovers the angle\u2019s reference value only up to the tangent\u2019s periodicity: tan has period 180°, so arctan(y/x) can distinguish θ from θ + 180° NEVER.' },
        { label: 'The concrete lie', explanation: '(3, 4) and (−3, 4) share the ratio 4/3, so plain arctan(4/3) prints 53.1301024° for both — yet the first sits in quadrant I (θ = 53.1301024°) and the second in quadrant II (θ = 180° − 53.1301024° = 126.8698976°). The ratio cannot see the quadrant; the SIGNS of x and y must be read alongside it.' },
        { label: 'The honest machine', explanation: 'atan2(y, x) takes BOTH coordinates un-divided, reads their signs, and returns the angle in its true quadrant: atan2(4, 3) = 0.9272952 radians = 53.1301024°, while atan2(4, −3) = 126.8698976°. Equation (1.16) carries the pair: r = √(x² + y²), θ = atan2(y, x).' },
        { label: 'The quadrant witnesses', explanation: 'Pinned, one per quadrant: (3, 4) → (5, 53.1301024°) in I; (−1, 1) → (√2 = 1.4142136, 135°) in II; (−2, −2√3) → (4, 240°) in III — atan2\u2019s output lands past 180° and is read mod 360°; (1, −1) → (√2, 315°) in IV. Four quadrants, four addresses, one machine.' },
      ],
      result: 'r = √(x² + y²) always; θ = atan2(y, x) honestly — the quadrant care is not a refinement but the price of the inverse, and arctan(y/x) alone misfiles every quadrant-II and III point by a half-turn.',
    },
    {
      kind: 'equation',
      latex: 'r = \\sqrt{x^{2} + y^{2}}, \\qquad \\theta = \\operatorname{atan2}(y, x) \\qquad \\text{(Cartesian to polar — with the quadrant care)}',
      note: 'Equation (1.16): the radius from Pythagoras, the angle from the two-argument machine. The witnesses: (3, 4) → (5, 53.1301024°); (−1, 1) → (1.4142136, 135°); (−2, −2√3) → (4, 240°); (1, −1) → (1.4142136, 315°). The honest warning: arctan(y/x) ALONE prints the reference angle and cannot separate θ from θ + 180° — quadrant II and III points would all be misfiled into I and IV.',
    },
    {
      kind: 'figure',
      caption: 'The quadrant-care wheel, true to scale at 40 pixels per unit: (3, 4) and (−3, 4) joined by a dashed mirror line across the y-axis — the same arctan ratio 4/3 carrying two different honest angles, 53.1301024° in quadrant I against 126.8698976° in quadrant II, both arcs drawn from the pole.',
      svg: cg104F3(
        'The atan2 machine\u2019s quadrant care: (3, 4) at 53.1301024° against (−3, 4) at 126.8698976° — the same ratio, different quadrants',
        'Axes through the pole with the two points mirrored across the y-axis, joined by a dashed line. The orange radius runs to (3, 4) with the 53.1301024° arc, the teal radius runs to (−3, 4) with the 126.8698976° arc, and labels name each point\u2019s atan2 call. Notes below state the lie of arctan(y/x) alone and the cure.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the conversion dossier, both directions',
      steps: [
        'Polar to Cartesian, the pinned trio: (5, 53.1301024°) → (5 × 0.6, 5 × 0.8) = (3, 4); (√2, 135°) → (√2 × (−√2/2), √2 × (√2/2)) = (−1, 1); (4, 210°) → (4 × (−√3/2), 4 × (−1/2)) = (−3.4641016, −2).',
        'Cartesian to polar, the same trio backwards: (3, 4) → r = √25 = 5, θ = atan2(4, 3) = 0.9272952 rad = 53.1301024°; (−1, 1) → r = √2 = 1.4142136, θ = 135°; (−3.4641016, −2) → r = √(12 + 4) = 4, θ = atan2(−2, −3.4641016) = 210°.',
        'Round-trip audit: every address came back to itself — the conversion pair and the atan2 machine are exact inverses on r ≥ 0, and the audit is the certificate.',
        'The quadrant walk on (−2, −2√3): the ratio −2√3/−2 = √3 prints a reference 60°, but the signs (−, −) say quadrant III, so θ = 180° + 60° = 240° — atan2 confirms, arctan alone would have said 60° and been wrong by 180°.',
        'Now the pole\u2019s own case: (0, 0) has r = 0 and atan2(0, 0) is DEFINED as 0 by convention — but any θ serves, since the walk is zero paces long whatever the facing. The address degeneracy is real and harmless, once named.',
      ],
      answer: 'The conversion pair and the atan2 machine invert each other exactly on the four pinned witnesses — (3, 4) ⇄ (5, 53.1301024°), (−1, 1) ⇄ (1.4142136, 135°), (−3.4641016, −2) ⇄ (4, 210°) — and the quadrant care is the price of the inverse.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The arctan trap, named once and for all',
      text: 'arctan(y/x) prints a value in (−90°, 90°) — ALWAYS. It can never emit an angle in quadrants II or III, so feeding it the coordinates of (−1, 1) (ratio −1) prints −45°, whose honest reading is 180° − 45° = 135° only after YOU apply the sign passport by hand. Feed it (−2, −2√3) (ratio √3) and it prints 60° for a quadrant-III point whose honest angle is 240°. The machine\u2019s sin is structural: the division y/x ERASES the signs that carry the quadrant, and no cleverness downstream can recover what the division destroyed. atan2(y, x) takes the coordinates un-divided precisely so the signs survive. Every exam key that offers \u201cthe polar angle of (−3, 4)\u201d with a −53.1301024° option is fishing for exactly this error.',
    },
    {
      kind: 'heading',
      text: 'The Honest Non-uniqueness',
    },
    {
      kind: 'para',
      text: 'The Cartesian census of 1.1 proved a one-to-one guarantee: distinct pairs name distinct points, no point carries two addresses. The polar frame signs NO such contract, and the shortfall has two clean sources. The first is the turn itself: angles are reckoned on a circle, so adding one full turn — 360°, or any whole number of turns — lands the ray exactly where it started. The second is the radius\u2019s freedom to go negative: walking r units backwards along a ray is walking |r| units forwards down the OPPOSITE ray, so (−r, θ) and (r, θ + 180°) name the same point. Equation (1.17) states the family: (r, θ) = (r, θ + 360°k) = (−r, θ + 180°), for every integer k. Figure F4 shows one point wearing three names; the engine\u2019s witness is the chapter\u2019s oldest address, (3, 4): it is (5, 53.1301024°) on the standard range, and equally (5, 413.1301024°) — one full turn added, 5cos413.1301024° = 5cos53.1301024° = 3 exactly — and equally (−5, 233.1301024°), where −5cos233.1301024° = −5 × (−0.6) = 3 lands the same abscissa. Three names, one point, zero ambiguity once the family is understood.',
    },
    {
      kind: 'equation',
      latex: '(r, \\;\\theta) = (r, \\;\\theta + 360^{\\circ}k) = (-r, \\;\\theta + 180^{\\circ}) \\qquad \\text{for every integer } k',
      note: 'Equation (1.17): the non-uniqueness family. Witness on (3, 4): (5, 53.1301024°) = (5, 413.1301024°) = (−5, 233.1301024°) — all three convert to x = 3, y = 4 exactly. The pole is the extreme case: (0, θ) names it for EVERY θ, an infinite family resting on a zero radius. The cure is a convention, not a theorem: the PRINCIPAL address takes r ≥ 0 and 0° ≤ θ < 360° (or 0° ≤ θ < 180° when r is free) — one name per point by agreement.',
    },
    {
      kind: 'figure',
      caption: 'The non-uniqueness family, true to scale at 44 pixels per unit: one point reached by the plain radius at 53.1301024°, by the same radius after one full turn (the teal +360° loop annotation), and by the negative radius walking the opposite ray — three names, one point, the family (r, θ + 360°k) = (−r, θ + 180°) drawn honestly.',
      svg: cg104F4(
        'One point, three polar names: (5, 53.1301024°) = (5, 413.1301024°) = (−5, 233.1301024°), the non-uniqueness family of Equation (1.17)',
        'The pole with one orange radius to the point. A dashed teal loop with an arrowhead annotates the +360° full-turn identity beside the point, and a badge lists all three names. Notes below contrast the polar family with the unique Cartesian pair (3, 4).',
      ),
    },
    {
      kind: 'para',
      text: 'The negative radius deserves its own paragraph, because it is the convention students most often meet as a surprise. The address (−3, 53.1301024°) does NOT violate anything: read it as a DIRECTED walk — face 53.1301024° as instructed, but pace 3 units BACKWARDS along the facing ray. The landing point is the Cartesian (−3 × 0.6, −3 × 0.8) = (−1.8, −2.4), down and to the left. The same point is reached positively by facing 233.1301024° (the opposite ray) and pacing 3 forwards: 3cos233.1301024° = −1.8 and 3sin233.1301024° = −2.4, exactly — Equation (1.17)\u2019s second clause in numbers. Figure F5 draws the backwards walk and its forward twin. Why keep such a convention at all? Because the great polar curves NEED it: the rose curves, the lemniscates, the spirals sweep through negative radii as the angle turns, and forbidding the sign would tear half of each curve away. The price is the non-uniqueness; the prize is the gallery at this lesson\u2019s end. Mathematicians kept both frames precisely because each pays for what the other cannot buy — Cartesian uniqueness against polar curves — and the conversion pair lets you collect from either ledger.',
    },
    {
      kind: 'figure',
      caption: 'The negative-radius walk, true to scale at 62 pixels per unit: the dashed amber ray at 53.1301024° (the instructed facing), the solid teal walk down the OPPOSITE ray landing at Cartesian (−1.8, −2.4) — the same point as (3, 233.1301024°) — with the flip arrow joining the two readings.',
      svg: cg104F5(
        'The negative radius: (−3, 53.1301024°) walks backwards down its ray and lands on (3, 233.1301024°) = Cartesian (−1.8, −2.4)',
        'Axes through the pole with the amber dashed ray at 53.1301024° running up-right, the solid teal segment running down-left to the orange landing point labelled both (−1.8, −2.4) and (3, 233.1301024°), and a dashed flip arrow between the two directions. A badge states the (−r, θ) = (r, θ + 180°) law and notes below give the walking reading.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the family dossier and the negative walk',
      steps: [
        'Name the family of (5, 53.1301024°): add whole turns — (5, 413.1301024°), (5, −306.8698976°), (5, 1133.1301024°) — and flip the radius — (−5, 233.1301024°), (−5, −126.8698976°) — an infinite roster, one point.',
        'Convert the two extreme names to prove the claim: 5cos413.1301024° = 3 and 5sin413.1301024° = 4 (the turn vanishes in the trigonometric functions\u2019 360° periodicity); −5cos233.1301024° = 3 and −5sin233.1301024° = 4 (the flip vanishes in cos\u2019 and sin\u2019s 180° anti-periodicity).',
        'The negative walk, pinned: (−3, 53.1301024°) converts directly — x = −3cos53.1301024° = −1.8, y = −3sin53.1301024° = −2.4 — and the positive twin (3, 233.1301024°) converts to the same (−1.8, −2.4). The flip identity verified at the coordinate level.',
        'The principal-address discipline: to hand ONE name per point, take r ≥ 0 and reduce θ mod 360° into [0°, 360°) — (−3, 53.1301024°) principalizes to (3, 233.1301024°); (5, 413.1301024°) to (5, 53.1301024°).',
        'The pole\u2019s infinite roster: (0, θ) is the pole for every θ at all — r = 0 leaves nothing to aim at; and the pole\u2019s Cartesian address (0, 0) is unique. The degeneracy is the frame\u2019s, not the plane\u2019s.',
      ],
      answer: '(r, θ + 360°k) = (−r, θ + 180°) verified coordinate-exactly on (5, 53.1301024°) and on the negative walk (−3, 53.1301024°) = (3, 233.1301024°) = (−1.8, −2.4); the principal address (r ≥ 0, θ mod 360°) restores one name per point.',
    },
    {
      kind: 'heading',
      text: 'Distance and Equations in Polar',
    },
    {
      kind: 'para',
      text: 'Two polar points P₁(r₁, θ₁) and P₂(r₂, θ₂) and the distance between them: the two radius vectors and the wanted chord close a triangle at the pole, and the triangle\u2019s two known sides carry the known included angle θ₂ − θ₁. That is the cosine rule\u2019s exact shape (Geometry 3.4\u2019s analytic toolkit, where the rule already ran on pinned witnesses \u2014 never re-taught here): d² = r₁² + r₂² − 2r₁r₂·cos(θ₂ − θ₁) — Equation (1.18), the polar distance law. The engine\u2019s witnesses: (3, 0°) against (4, 90°) gives d² = 9 + 16 − 2·3·4·cos90° = 25, d = 5 — the 3-4-5 triangle surfacing yet again, its right angle sitting honestly at the pole; and (2, 30°) against (3, 150°) gives d² = 4 + 9 − 2·2·3·cos120° = 13 + 6 = 19, d = √19 = 4.3588989, the included 120° turning the subtraction into an addition. Figure F6 draws the first witness\u2019s triangle. The law reduces to the 1.2 distance formula when the two points are first converted — because it IS that formula, rotated into the polar dialect, and converting both points and running √((x₂−x₁)² + (y₂−y₁)²) must agree to the digit.',
    },
    {
      kind: 'equation',
      latex: 'd^{2} = r_{1}^{2} + r_{2}^{2} - 2\\,r_{1}r_{2}\\cos(\\theta_{2} - \\theta_{1})',
      note: 'Equation (1.18): the polar distance law, the cosine rule on the radius vectors. Witnesses: (3, 0°)-(4, 90°) → d = 5; (2, 30°)-(3, 150°) → d = √19 = 4.3588989 (cos120° = −0.5). The sanity clauses: θ₂ = θ₁ (same ray) gives |r₂ − r₁|; r₁ = r₂ with θ₂ − θ₁ = 180° gives 2r (diametrically opposite).',
    },
    {
      kind: 'figure',
      caption: 'The polar-distance triangle, true to scale at 44 pixels per unit: P₁(3, 0°) on the axis and P₂(4, 90°) on the vertical ray, the red right angle at the pole, the deep-teal chord d = 5 closing the 3-4-5 triangle — with the cosine-rule badge and the √19 witness noted below.',
      svg: cg104F6(
        'The polar distance law on (3, 0°) and (4, 90°): the included right angle at the pole and the chord d = 5',
        'Dashed axes from the pole with the tinted triangle between P₁ on the axis and P₂ on the vertical ray. The orange radii carry r₁ = 3 and r₂ = 4, the red square marks the 90° included angle, and the deep-teal chord is labelled d = 5. The badge carries the cosine-rule formula and notes below add the √19 witness.',
      ),
    },
    {
      kind: 'para',
      text: 'Points convert; so do EQUATIONS, and the conversion pair works on whole relations. The machine is substitution: feed x = r·cosθ and y = r·sinθ into any Cartesian equation and simplify. The pinned roster, each step honest: the circle x² + y² = 25 becomes r²cos²θ + r²sin²θ = 25, the identity collapses it to r² = 25, and r = ±5 — the principal range keeping r = 5 — Equation (1.19)\u2019s first clause: a circle centred AT THE POLE is the simplest polar equation of all. The line y = x becomes r·sinθ = r·cosθ, and dividing (honestly, where r ≠ 0) gives tanθ = 1: θ = 45° — a full LINE through the pole dressed as one angle (the θ = 45° ray plus its θ = 225° extension together form the line, the non-uniqueness doing the joining for free). The vertical line x = 4 becomes r·cosθ = 4 — a relation, not a function of θ alone; at θ = 0° the radius is 4, at θ = 60° it must grow to 8 (4/cos60°), and the line is traced as the radius stretches while the ray flattens.',
    },
    {
      kind: 'para',
      text: 'The richest conversion runs the other way and builds a curve family: the circle through the pole. Take x² + y² = 4x (complete the square in Cartesian: (x − 2)² + y² = 4 — centre (2, 0), radius 2, passing through the origin). Substitute: r² = 4r·cosθ, divide by r (honest away from the pole; the pole itself satisfies the original), and r = 4cosθ — a polar EQUATION that writes the whole circle in two symbols. The general clause: r = 2a·cosθ is the circle of centre (a, 0) and radius a through the pole, and its rotated kin r = 2a·sinθ is the circle of centre (0, a). The engine\u2019s witness on a = 3: the equation r = 6cosθ at θ = 60° gives r = 3 exactly, and the point converts to Cartesian (1.5, 2.5980762) — which sits at distance the square root of (1.5 − 3)² + 2.5980762² = the square root of 9 = 3 from the centre (3, 0): ON the circle, exactly. The proof that the whole family works is one right triangle: the diameter from the pole to (2a, 0) subtends a right angle at every circle point (Thales), and the adjacent leg of that triangle is r = 2a·cosθ — Figure F7 draws the machine, Figure F8 hangs the gallery.',
    },
    {
      kind: 'equation',
      latex: 'x^{2} + y^{2} = 2ax \\;\\Leftrightarrow\\; r = 2a\\cos\\theta \\quad \\text{(circle, centre } (a, 0), \\text{ radius } a\\text{, through the pole)}; \\qquad r = 2a\\sin\\theta \\text{ its } (0, a) \\text{ kin}',
      note: 'Equation (1.19): the circles through the pole. Witness (a = 3, θ = 60°): r = 6cos60° = 3, Cartesian (1.5, 2.5980762), exactly 3 from the centre (3, 0). The Thales proof: the pole-to-(2a, 0) diameter subtends 90° at every circle point, and the right triangle\u2019s adjacent leg reads r = 2a·cosθ. Companion clauses: r = a the pole-centred circle; θ = α the line through the pole.',
    },
    {
      kind: 'figure',
      caption: 'The r = 2a·cosθ construction, true to scale at 48 pixels per unit with a = 3: the teal circle through the pole with centre (3, 0), the amber diameter to (6, 0), the orange ray at 60° meeting the circle at polar (3, 60°) = Cartesian (1.5, 2.5980762) — exactly 3 from the centre — and the red Thales right angle at the witness.',
      svg: cg104F7(
        'The circle r = 6·cosθ (centre (3, 0), radius 3) through the pole, with the 60° witness (3, 60°) = (1.5, 2.5980762) and the Thales right angle',
        'Dashed axes, the teal circle through the pole O with the amber dashed diameter to (6, 0). The orange radius at 60° runs to the witness point, which joins to the far diameter end by a deep-teal chord; the red right angle marks Thales at the witness. Labels give r = 6·cos60° = 3 and the Cartesian conversion; notes below prove the machine.',
      ),
    },
    {
      kind: 'table',
      caption: 'The conversion witness table — every pinned value in one ledger. Each row names the address or equation, the direction of conversion, the converted form and the check that certifies it.',
      head: ['address / equation', 'direction', 'converted form', 'the check that certifies it'],
      rows: [
        ['(5, 53.1301024°)', 'polar → Cartesian', '(3, 4)', '5 × 0.6 = 3, 5 × 0.8 = 4 — the 3-4-5 triangle'],
        ['(√2, 135°)', 'polar → Cartesian', '(−1, 1)', 'cos135° = −√2/2, sin135° = √2/2'],
        ['(4, 210°)', 'polar → Cartesian', '(−3.4641016, −2)', 'cos210° = −√3/2, sin210° = −1/2'],
        ['(3, 4)', 'Cartesian → polar', '(5, 53.1301024°)', 'atan2(4, 3) = 0.9272952 rad = 53.1301024°'],
        ['(−1, 1)', 'Cartesian → polar', '(√2, 135°) = (1.4142136, 135°)', 'quadrant II: 180° − 45°'],
        ['(−2, −2√3)', 'Cartesian → polar', '(4, 240°)', 'quadrant III: 180° + 60°, read mod 360°'],
        ['(1, −1)', 'Cartesian → polar', '(√2, 315°)', 'quadrant IV: 360° − 45°'],
        ['(−3, 53.1301024°)', 'negative radius', '(3, 233.1301024°) = (−1.8, −2.4)', '−3cos53.1301024° = −1.8, −3sin53.1301024° = −2.4'],
        ['(2, 30°) vs (3, 150°)', 'polar distance', 'd = √19 = 4.3588989', 'd² = 4 + 9 − 12cos120° = 19'],
        ['x² + y² = 25', 'equation, C → P', 'r = 5', 'r²(cos²θ + sin²θ) = 25'],
        ['y = x', 'equation, C → P', 'θ = 45° (the full line with its 225° ray)', 'tanθ = 1 where r ≠ 0'],
        ['x = 4', 'equation, C → P', 'r·cosθ = 4', 'at θ = 60°: r = 8, point (4, 6.9282032)'],
        ['x² + y² = 4x', 'equation, C → P', 'r = 4cosθ (centre (2, 0), radius 2)', 'divide r² = 4r·cosθ by r'],
        ['r = 6cosθ at θ = 60°', 'equation, P → C', 'polar (3, 60°) = (1.5, 2.5980762)', 'exactly 3 from the centre (3, 0)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The standard-curves gallery in four true-to-scale panels: r = a the circle at the pole; θ = α the line through the pole; r = 2a·cosθ the circle through the pole with centre (a, 0); r = 2a·sinθ its centre-(0, a) kin — the four equations every polar reader meets first.',
      svg: cg104F8(
        'Four standard polar curves: r = a, θ = α, r = 2a·cosθ and r = 2a·sinθ, each in its own panel with the pole marked',
        'A gallery of four mini-panels on dashed axes: an orange circle centred on the pole; an orange line through the pole at a tilt; two teal circles through the pole, one centred right of it and one centred above it, each with the pole dotted. Captions name each equation and its Cartesian identity.',
      ),
    },
    {
      kind: 'table',
      caption: 'The standard-curves table — the polar dialect\u2019s first grammar. Each row: the polar equation, the curve it names, its Cartesian identity and the reading that draws it.',
      head: ['polar equation', 'the curve', 'Cartesian identity', 'the reading that draws it'],
      rows: [
        ['r = a', 'circle, centre at the pole, radius a', 'x² + y² = a²', 'every ray meets the curve at the same pace'],
        ['θ = α', 'full line through the pole at angle α', 'y = x·tanα (α = 45°: y = x)', 'one facing, every pace — the ray and its opposite'],
        ['r = 2a·cosθ', 'circle through the pole, centre (a, 0), radius a', '(x − a)² + y² = a²', 'the radius stretches from 0 at 90° to 2a at 0°'],
        ['r = 2a·sinθ', 'circle through the pole, centre (0, a), radius a', 'x² + (y − a)² = a²', 'the same machine rotated 90° anticlockwise'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Coordinate Conversion — the glossary entry, used',
      text: 'Coordinate conversion is the dictionary between the two addressing systems: the PAIR of machines (Equation (1.15) forward — x = r·cosθ, y = r·sinθ — and Equation (1.16) inverse — r = √(x² + y²), θ = atan2(y, x)) that re-expresses any point, any relation, any curve in the other frame without moving it. The point does not travel; only its NAME is translated. This lesson has used conversion four ways: to land polar points in the Cartesian grid (the witness trio), to recover angles honestly (the atan2 quadrant care), to translate whole equations (x² + y² = 25 → r = 5; x² + y² = 4x → r = 4cosθ), and to certify a curve\u2019s identity across frames (the r = 2a·cosθ circle checked at (1.5, 2.5980762)). The term earns its glossary place because it is a STANDING INSTRUMENT, not a one-time trick — every future lesson that mixes frames (the conics of ch. 3, the calculus of polar curves in the shelf\u2019s later books) runs on it.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Who thought this way first — the honest register',
      text: 'The idea of fixing a point by distance and direction is as old as navigation, but the FRAME has a dated lineage. Isaac Newton worked with polar-style descriptions of curves in his Method of Fluxions (written around 1671, printed long after), including what are now called polar forms of conics — the earliest known systematic use. Jakob Bernoulli gave the modern fluent treatment in 1691 in the Acta Eruditorum, deriving the radius and angle machinery for spirals and publishing the calculus of r as a function of θ; Bonaventura Cavalieri and James Gregory had earlier foreshadowed parts of the apparatus in their curve work. The NAME came last: the term \u201cpolar coordinates\u201d is credited to Gregorio Fontana in the eighteenth century, and Giusto Bellavitis\u2019s nineteenth-century polarization completed the vocabulary. Our own words throughout; the dates are the web-ground\u2019s, checked against the standard histories during this chapter\u2019s reference scan (SOURCE_LOG cg-ch01-web-ground).',
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The frame was installed in two decisions — the pole and the polar axis — and the address (r, θ) learned its walking grammar: face, then pace. The conversion pair fell out of the shared right triangle (Equation (1.15): (5, 53.1301024°) → (3, 4)), the inverse took Pythagoras for the radius and the atan2 machine for the angle (Equation (1.16), with the quadrant care that arctan alone cannot pay), and the four quadrant witnesses — 53.1301024°, 135°, 240°, 315° — mapped the whole compass. The honest ledger priced the frame\u2019s two debts: the non-uniqueness family (Equation (1.17): one point, many names, the principal address as the cure) and the negative radius (a backwards walk that lands on the opposite ray — (−3, 53.1301024°) = (3, 233.1301024°) = (−1.8, −2.4) — and pays for itself in the curve gallery). Distance moved in with the cosine rule (Equation (1.18): 5 and √19 = 4.3588989 on the two witnesses), equations converted both directions, and the standard curves took their seats: r = a, θ = α, and the two circle families r = 2a·cosθ and r = 2a·sinθ with the Thales proof and the exact witness (1.5, 2.5980762). Next lesson the frame stops describing points and starts describing OBLIGATIONS — the locus, the set of points bound by a condition, and its equation. The polar dialect is yours now; 1.5 teaches the frame to make promises.',
    },
    {
      kind: 'formula',
      name: 'The conversion pair',
      latex: 'x = r \\cos\\theta, \\qquad y = r \\sin\\theta',
      note: 'Equation (1.15): polar to Cartesian, proved by the shared right triangle — r the hypotenuse, θ at the pole. Witnesses: (5, 53.1301024°) → (3, 4); (√2, 135°) → (−1, 1); (4, 210°) → (−3.4641016, −2). Quadrant-blind: the trigonometric functions carry every sign.',
    },
    {
      kind: 'formula',
      name: 'The inverse machine',
      latex: 'r = \\sqrt{x^{2} + y^{2}}, \\qquad \\theta = \\operatorname{atan2}(y, x)',
      note: 'Equation (1.16): the radius by Pythagoras (the 1.2 origin distance in polar dress), the angle by the two-argument machine that reads the signs with the ratio. Witnesses: (3, 4) → (5, 53.1301024°); (−1, 1) → (1.4142136, 135°); (−2, −2√3) → (4, 240°); (1, −1) → (1.4142136, 315°). arctan(y/x) alone cannot file quadrants II and III.',
    },
    {
      kind: 'formula',
      name: 'The non-uniqueness family',
      latex: '(r, \\theta) = (r, \\theta + 360^{\\circ}k) = (-r, \\theta + 180^{\\circ})',
      note: 'Equation (1.17): one point, a family of names — the turn\u2019s periodicity and the directed radius. Witness: (5, 53.1301024°) = (5, 413.1301024°) = (−5, 233.1301024°), all landing Cartesian (3, 4); the pole wears (0, θ) for every θ. The principal address (r ≥ 0, θ in [0°, 360°)) restores one name per point.',
    },
    {
      kind: 'formula',
      name: 'The polar distance law',
      latex: 'd^{2} = r_{1}^{2} + r_{2}^{2} - 2\\,r_{1}r_{2}\\cos(\\theta_{2} - \\theta_{1})',
      note: 'Equation (1.18): the cosine rule on the radius vectors — included angle θ₂ − θ₁ at the pole. Witnesses: (3, 0°)-(4, 90°) → d = 5; (2, 30°)-(3, 150°) → d = √19 = 4.3588989. Same-ray and opposite-ray clauses: |r₂ − r₁| and r₁ + r₂.',
    },
    {
      kind: 'formula',
      name: 'The simplest polar equations',
      latex: 'r = a \\;\\Leftrightarrow\\; x^{2} + y^{2} = a^{2}, \\qquad \\theta = \\alpha \\;\\Leftrightarrow\\; y = x\\tan\\alpha',
      note: 'the circle at the pole and the line through the pole — one constant each. The line\u2019s polar clause carries both rays (θ = 45° with its 225° twin makes the full y = x); the circle\u2019s reads r = ±a off the principal range\u2019s r = a. The vertical line x = 4 needs the relation r·cosθ = 4 — a relation, not a constant.',
    },
    {
      kind: 'formula',
      name: 'The circles through the pole',
      latex: 'r = 2a\\cos\\theta \\;\\Leftrightarrow\\; (x-a)^{2} + y^{2} = a^{2}, \\qquad r = 2a\\sin\\theta \\;\\Leftrightarrow\\; x^{2} + (y-a)^{2} = a^{2}',
      note: 'Equation (1.19): the two circle families, centres (a, 0) and (0, a), each passing through the pole with radius a. Witness (a = 3, θ = 60°): r = 3, Cartesian (1.5, 2.5980762), exactly 3 from (3, 0). The Thales proof: the pole-to-(2a, 0) diameter subtends a right angle at every circle point, and the right triangle\u2019s adjacent leg is r = 2a·cosθ.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'pole', def: 'The fixed point O from which every polar distance is measured — the polar frame\u2019s only anchor, the origin\u2019s successor. Distances are OP, radii start there, and its own address is the degenerate (0, θ) for every θ: zero radius leaves the angle nothing to aim at. The Cartesian (0, 0) under the standard installation, where the polar axis lies along the positive x-axis.' },
        { term: 'polar axis', def: 'The chosen ray from the pole against which all angles are reckoned — the frame\u2019s east, its prime meridian. Under the standard installation it lies along the positive x-axis, so the two frames share the right half of one line. Angles turn anticlockwise from it; a clockwise turn simply carries a negative angle.' },
        { term: 'radius vector', def: 'The segment from the pole to the point — the r of the address (r, θ), always named first. Its length is the straight distance OP (the 1.2 origin distance under the standard installation); its DIRECTION carries the frame\u2019s whole novelty. On the principal range r ≥ 0; the directed radius of the non-uniqueness section lets r go negative — a backwards walk.' },
        { term: 'polar angle', def: 'The angle θ from the polar axis to the radius vector, measured anticlockwise — named SECOND in the address, the reverse of the everyday bearing habit. Measured in degrees here (radians on the calculus shelf); read mod 360°; and only recoverable from coordinates by a machine that sees quadrants (atan2), never by arctan of a ratio alone.' },
        { term: 'Coordinate Conversion', def: 'The standing dictionary between the frames: Equation (1.15) forward — x = r·cosθ, y = r·sinθ — and Equation (1.16) inverse — r = √(x² + y²), θ = atan2(y, x). It moves no points, only their names: (5, 53.1301024°) ⇄ (3, 4), x² + y² = 25 ⇄ r = 5, x² + y² = 4x ⇄ r = 4cosθ. Used throughout this lesson on points, distances, equations and the standard curves; the instrument every future mixed-frame lesson runs on.' },
        { term: 'the atan2 machine', def: 'The two-argument arctangent atan2(y, x) that returns the polar angle in its true quadrant by reading the signs of BOTH coordinates alongside their ratio. atan2(4, 3) = 53.1301024° but atan2(4, −3) = 126.8698976° — values plain arctan(4/3) cannot distinguish. The honest inverse; the cure for the quadrant lie named in the warn callout.' },
        { term: 'negative radius', def: 'The convention that (−r, θ) is a lawful address: face θ, then walk r units BACKWARDS — landing on the opposite ray, so (−r, θ) = (r, θ + 180°). Witness: (−3, 53.1301024°) = (3, 233.1301024°) = Cartesian (−1.8, −2.4). Kept because the great polar curves sweep through negative radii; paid for by the non-uniqueness it deepens.' },
        { term: 'principal address', def: 'The convention that restores one name per point: r ≥ 0 with θ reduced mod 360° into [0°, 360°). (−3, 53.1301024°) principalizes to (3, 233.1301024°); (5, 413.1301024°) to (5, 53.1301024°). A convention, not a theorem — the family of Equation (1.17) is the truth, the principal address its one-name filing system.' },
        { term: 'polar equation', def: 'A relation between r and θ that names a curve: r = a the circle at the pole; θ = α the line through the pole; r = 2a·cosθ and r = 2a·sinθ the two circle families through the pole. Translated to Cartesian by substitution (x = r·cosθ, y = r·sinθ) and back by the same machines — the grammar that makes the polar dialect worth speaking.' },
        { term: 'the standard curves', def: 'The gallery every polar reader meets first: r = a (circle, centre the pole, radius a); θ = α (full line through the pole at angle α, both rays included); r = 2a·cosθ (circle through the pole, centre (a, 0), radius a); r = 2a·sinθ (its centre-(0, a) kin). The two circle families proved by Thales and certified by the exact witness (1.5, 2.5980762) at distance 3 from (3, 0).' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The Cartesian address of the polar point (5, 53.1301024°) is',
          options: [
            '(4, 3) — the coordinates read in the reverse order of the address',
            '(5, 5) — the radius copied to both entries',
            '(3, 4) — x = 5·cos53.1301024° = 3 and y = 5·sin53.1301024° = 4',
            '(6, 8) — the doubled triangle',
            '(3.5, 4) — the hypotenuse halved into the ordinate',
          ],
          answer: 2,
          explain: 'The conversion pair does it in one line: x = r·cosθ = 5 × cos53.1301024° = 5 × 0.6 = 3, and y = r·sinθ = 5 × 0.8 = 4 — option (c), the 3-4-5 triangle wearing its compass. Option (a) is the order trap: the address names radius FIRST, but x comes from the cosine and y from the sine — nothing reverses. Option (b) confuses the radius with the coordinates. Option (d) doubles a different witness — (6, 8) is the polar point (10, 53.1301024°), the same angle at twice the pace. Option (e) invents a halving that no machine performs. The check: the new point must sit at distance 5 from the origin — the square root of 3² + 4² = 5 — and only (3, 4) passes.',
        },
        {
          q: 'The honest polar angle of the Cartesian point (−1, 1) is',
          options: [
            '45° — arctan(1/−1) reduces to it',
            '315° — the fourth-quadrant angle',
            '53.1301024° — the (3, 4) angle',
            '135° — quadrant II: 180° − 45°, as atan2(1, −1) returns',
            '225° — the third-quadrant angle',
          ],
          answer: 3,
          explain: 'The point (−1, 1) sits left and UP — quadrant II by the 1.1 passport. The ratio y/x = −1 prints a reference 45°, and the honest quadrant-II angle is 180° − 45° = 135° — option (d), exactly what atan2(1, −1) returns. Option (a) is the arctan-alone lie: the division erased the signs, and 45° names a quadrant-I point. Option (b) files it below the axis — the ordinate is positive. Option (c) is another lesson\u2019s angle (the ratio 4/3, not 1). Option (d)\u2019s neighbour 225° belongs to (−1, −1), where BOTH coordinates are negative. The conversion audit settles it: √2·cos135° = −1 and √2·sin135° = 1 — only 135° reproduces the point.',
        },
        {
          q: 'The address (−3, 53.1301024°) names the same point as',
          options: [
            '(3, 53.1301024°) — the minus sign drops away',
            '(3, 233.1301024°) — the opposite ray, walked forwards',
            '(−3, 233.1301024°) — the angle flips too',
            '(6, 53.1301024°) — the radius doubles',
            '(3, 53.1301024° + 90°) — the radius turns a quadrant',
          ],
          answer: 1,
          explain: 'A negative radius is a directed walk: face 53.1301024°, pace 3 BACKWARDS — which lands on the OPPOSITE ray, at angle 53.1301024° + 180° = 233.1301024°, paced 3 forwards: option (b). The coordinates agree to the digit: −3cos53.1301024° = −1.8 and 3cos233.1301024° = −1.8, with −2.4 for both ordinates. Option (a) forgets the walk — dropping the sign moves the point to (1.8, 2.4). Option (c) double-flips: negating BOTH entries is the identity (−r, θ + 180°), not a change. Option (d) and (e) invent machines no lesson teaches. This is Equation (1.17)\u2019s second clause in action: (−r, θ) = (r, θ + 180°).',
        },
        {
          q: 'The polar equation of the circle x² + y² = 25 is',
          options: [
            'θ = 25° — the circle read as one angle',
            'r = 25 — the constant copied from the right side',
            'r = 5 — substituting x = r·cosθ, y = r·sinθ gives r² = 25',
            'r = 5θ — the spiral guess',
            'x² + r² = 25 — half-converted',
          ],
          answer: 2,
          explain: 'Substitute the conversion pair: r²cos²θ + r²sin²θ = 25, and the Pythagorean identity collapses the left side to r² = 25 — so r = 5 on the principal range (r = −5 is the same circle walked negatively) — option (c). Option (a) confuses an equation in θ alone (a LINE through the pole) with a circle; option (b) forgets to square-root; option (d) is a spiral, a different curve family entirely; option (e) mixes frames mid-sentence, which no honest conversion permits. The general lesson: any circle centred AT THE POLE, x² + y² = a², converts to the one-clause equation r = a — the polar dialect\u2019s simplest object.',
        },
        {
          q: 'The distance between the polar points (3, 0°) and (4, 90°) is',
          options: [
            '7 — the radii added',
            '1 — the radii subtracted',
            '5 — d² = 9 + 16 − 2·3·4·cos90° = 25, the 3-4-5 right angle at the pole',
            '√7 — the radii squared and summed without the cross term',
            '12 — the radii multiplied',
          ],
          answer: 2,
          explain: 'The cosine rule on the radius vectors: d² = r₁² + r₂² − 2r₁r₂·cos(θ₂ − θ₁) = 9 + 16 − 24·cos90° = 25, so d = 5 — option (c). The included angle at the pole is 90°, and cos90° = 0 kills the cross term — leaving the bare Pythagorean sum, the 3-4-5 triangle standing on the two rays. Option (a) and (b) forget that the radii close a TRIANGLE, not a line (the add/subtract shortcuts hold only on the SAME ray or opposite rays). Option (d) drops the cross term even when the angle is not 90°. Option (e) multiplies what should be cross-multiplied by cos. The audit: converting both points to Cartesian (3, 0) and (0, 4) and running the 1.2 distance formula gives the square root of 9 + 16 = 5 — the same digit.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises — Conversions, Walks, the First Curves',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Convert the polar addresses to Cartesian: (10, 0°) and (4, 90°).',
            solution: [
              'Run the conversion pair on the first: x = 10·cos0° = 10 × 1 = 10, y = 10·sin0° = 10 × 0 = 0 — the address sits ON the polar axis, so the Cartesian answer is (10, 0).',
              'Run it on the second: x = 4·cos90° = 4 × 0 = 0, y = 4·sin90° = 4 × 1 = 4 — a quarter turn from the axis is the positive y-axis, and the answer is (0, 4).',
              'Audit both by the radius: the square root of 10² + 0² = 10 and the square root of 0² + 4² = 4 — the radii return exactly.',
              '∴ (10, 0°) → (10, 0) and (4, 90°) → (0, 4).',
            ],
            answer: '(10, 0) and (0, 4) — the axis and the quarter-turn ray, both audited by the radius.',
          },
          {
            q: 'Convert (2, 240°) to Cartesian, and audit by converting back.',
            solution: [
              'The conversion pair: x = 2·cos240° = 2 × (−0.5) = −1; y = 2·sin240° = 2 × (−√3/2) = −1.7320508.',
              'Read the quadrant: both entries negative — quadrant III, which 240° correctly names (180° + 60°).',
              'Audit the radius: the square root of (−1)² + (−1.7320508)² = the square root of 1 + 3 = 2 — returned exactly.',
              'Audit the angle: atan2(−1.7320508, −1) lands in quadrant III at 180° + arctan(√3) = 240° — the round trip closes.',
              '∴ (2, 240°) → (−1, −1.7320508).',
            ],
            answer: '(−1, −1.7320508) — quadrant III, radius and angle both audited on the round trip.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Convert the Cartesian point (6, 8) to polar, and explain why the angle is the SAME as that of (3, 4).',
            solution: [
              'Radius first: r = the square root of 6² + 8² = the square root of 100 = 10.',
              'Angle next, honestly: atan2(8, 6) = 0.9272952 radians = 53.1301024° — quadrant I, no correction needed.',
              'Why the same angle: (6, 8) = 2 × (3, 4) — doubling a point\u2019s coordinates doubles the triangle\u2019s legs AND its hypotenuse, leaving the angles untouched (similar triangles, Geometry 4.1\u2019s ground). The ratio 8/6 = 4/3 is (3, 4)\u2019s ratio exactly.',
              'See Figure S1 for the doubled triangle.',
              '∴ (6, 8) → (10, 53.1301024°) — the 3-4-5 at scale 2.',
            ],
            answer: '(10, 53.1301024°) — same angle as (3, 4) because scaling a point scales r and preserves θ.',
            figures: [
              {
                caption: 'Solved on the figure: the 6-8-10 right triangle — the 3-4-5 doubled — with the amber 53.1301024° arc at the pole and the radius r = 10 labelled on the orange hypotenuse.',
                svg: cg104S1(
                  'The conversion of (6, 8) to (10, 53.1301024°): the doubled 3-4-5 triangle with the same angle',
                  'Dashed axes with the tinted right triangle from the pole to (6, 8), the orange hypotenuse labelled r = 10, the legs labelled 6 and 8, the amber angle arc 53.1301024° at the pole and the red right angle at the drop foot. Notes below give the scaling argument.',
                ),
              },
            ],
          },
          {
            q: 'Convert (0, 5) to polar, and explain why plain arctan cannot even start here.',
            solution: [
              'Radius: r = the square root of 0² + 5² = 5.',
              'Angle: the point sits on the positive y-axis — atan2(5, 0) returns 90° cleanly.',
              'Why arctan alone fails: y/x = 5/0 is DIVISION BY ZERO — the ratio does not exist, so the one-argument machine has no input at all. The axis cases are exactly where the two-argument machine is mandatory.',
              'The walk reading confirms: face 90° (straight up from the axis), pace 5 — the address (5, 90°).',
              '∴ (0, 5) → (5, 90°).',
            ],
            answer: '(5, 90°); arctan(5/0) is undefined — the axis points are atan2\u2019s home ground.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Convert (−1, −1) to polar, naming the quadrant, the reference angle and the honest angle.',
            solution: [
              'Radius: r = the square root of 1 + 1 = √2 = 1.4142136.',
              'Quadrant: both coordinates negative — quadrant III by the 1.1 passport.',
              'Reference angle: arctan(|y|/|x|) = arctan(1) = 45°.',
              'Honest angle: 180° + 45° = 225° — atan2(−1, −1) confirms, read mod 360°.',
              'The lie priced: arctan(−1/−1) = arctan(1) would print 45° — a quadrant-I angle, wrong by exactly 180°.',
              '∴ (−1, −1) → (√2, 225°) = (1.4142136, 225°). See Figure S2.',
            ],
            answer: '(√2, 225°) — quadrant III, reference 45°, honest angle 180° + 45°; arctan alone would have said 45°.',
            figures: [
              {
                caption: 'Solved on the figure: the quadrant-III walk to (−1, −1) — the teal radius of length √2, the amber 180° + 45° arc, and the honest 225° address printed beside the point.',
                svg: cg104S2(
                  'The conversion of (−1, −1) to (√2, 225°): the quadrant-III walk with the reference-angle construction',
                  'Axes through the pole with the teal radius running down-left to the orange point labelled (−1, −1), the amber arc marking the 225° turn (180° + 45°), a dashed annotation on the 180° line, and a badge listing the radius, the honest angle and the arctan-alone lie. Notes below give the quadrant logic.',
                ),
              },
            ],
          },
          {
            q: 'Re-express the address (2, 30°) with a negative radius, and verify both names convert to the same Cartesian point.',
            solution: [
              'The flip law: (−r, θ) = (r, θ + 180°) — so (2, 30°) = (−2, 210°).',
              'Convert the original: x = 2·cos30° = 2 × 0.8660254 = 1.7320508, y = 2·sin30° = 2 × 0.5 = 1 — the point (1.7320508, 1).',
              'Convert the flipped name: x = −2·cos210° = −2 × (−0.8660254) = 1.7320508, y = −2·sin210° = −2 × (−0.5) = 1 — the SAME point, entry by entry.',
              'The reading: face 30° and pace 2 backwards = face 210° and pace 2 forwards — one walk, two descriptions.',
              '∴ (2, 30°) = (−2, 210°) → (1.7320508, 1).',
            ],
            answer: '(−2, 210°), converting to the identical (1.7320508, 1) — the flip law verified coordinate-exactly.',
          },
          {
            q: 'Compute the distance between the polar points (5, 20°) and (3, 80°) by the polar distance law.',
            solution: [
              'The included angle at the pole: θ₂ − θ₁ = 80° − 20° = 60°.',
              'The law: d² = r₁² + r₂² − 2r₁r₂·cos(θ₂ − θ₁) = 25 + 9 − 2 × 5 × 3 × cos60° = 34 − 30 × 0.5 = 34 − 15 = 19.',
              'd = √19 = 4.3588989.',
              'The audit: convert both points — (5cos20°, 5sin20°) = (4.6984631, 1.7101007) and (3cos80°, 3sin80°) = (0.5209445, 2.9544233) — and run the 1.2 formula: the difference squares to 4.1775186² + (−1.2443226)² = 17.4516… + 1.5483… = 19.0000 exactly.',
              '∴ d = √19 = 4.3588989. See Figure S3.',
            ],
            answer: '√19 = 4.3588989 — the cosine rule at included angle 60°, audited against the Cartesian formula.',
            figures: [
              {
                caption: 'Solved on the figure: the distance triangle between (5, 20°) and (3, 80°) — both radii drawn from the pole, the amber 60° included arc, and the deep-teal chord labelled √19 = 4.3588989.',
                svg: cg104S3(
                  'The polar distance between (5, 20°) and (3, 80°): the cosine-rule triangle with included angle 60° and chord √19',
                  'Dashed axis from the pole with two orange radii at 20° and 80° labelled r₁ = 5 and r₂ = 3, the amber arc marking the 60° between them, and the deep-teal chord labelled d = √19 = 4.3588989. The badge carries the cosine-rule arithmetic and notes below give the audit.',
                ),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Convert (−3, 4) to polar, and show which wrong answer the bare ratio would print.',
            solution: [
              'Radius: r = the square root of 9 + 16 = 5.',
              'Quadrant: abscissa negative, ordinate positive — quadrant II.',
              'The honest angle: 180° − arctan(4/3) = 180° − 53.1301024° = 126.8698976° — atan2(4, −3) returns exactly this.',
              'The bare-ratio lie: arctan(4/−3) = arctan(−4/3) prints −53.1301024° — a quadrant-IV reading, wrong by a full half-turn plus a reflection.',
              'The audit: 5cos126.8698976° = 5 × (−0.6) = −3 and 5sin126.8698976° = 5 × 0.8 = 4 — returned exactly.',
              '∴ (−3, 4) → (5, 126.8698976°); the ratio alone prints −53.1301024° and misfiles quadrant II into quadrant IV.',
            ],
            answer: '(5, 126.8698976°); the bare ratio would print −53.1301024° — the arctan trap, exactly as the warn callout promised.',
          },
          {
            q: 'Convert the vertical line x = 4 to a polar relation, and find the polar radius at which it meets the 60° ray.',
            solution: [
              'Substitute x = r·cosθ: the line becomes r·cosθ = 4 — a RELATION between r and θ, not a single constant.',
              'Read it: at θ = 0° the radius is 4/1 = 4; at θ = 60° it is 4/cos60° = 4/0.5 = 8; as the ray flattens toward 90°, the radius must grow without bound — the line is traced by a stretching radius.',
              'At 60° the meeting point converts back: r = 8 gives Cartesian (8cos60°, 8sin60°) = (4, 6.9282032) — abscissa 4, exactly on the line.',
              'The honest note: cosθ = 0 at 90° and 270° — the relation has no solution there, because the line x = 4 never crosses the y-axis.',
              '∴ x = 4 ⇔ r·cosθ = 4, meeting the 60° ray at (8, 60°) = (4, 6.9282032).',
            ],
            answer: 'r·cosθ = 4; at θ = 60° the radius is 8, landing Cartesian (4, 6.9282032).',
          },
          {
            q: 'Convert x² + y² = 16 to polar, and state the honest full answer including the negative branch.',
            solution: [
              'Substitute: r²cos²θ + r²sin²θ = 16, the identity collapses: r² = 16.',
              'The full solution: r = ±4 — both branches name the same circle, since (−4, θ) walks to (4, θ + 180°) and the circle carries every ray.',
              'The principal range keeps r = 4: every ray from the pole meets the circle at pace 4, so the one-clause equation r = 4 traces the whole curve.',
              'The reading: a circle centred AT THE POLE is the polar dialect\u2019s simplest object — one constant, no θ anywhere.',
              '∴ x² + y² = 16 ⇔ r² = 16, written r = 4 on the principal range (r = ±4 in full honesty).',
            ],
            answer: 'r = 4 (r = ±4 in full honesty) — the pole-centred circle as the simplest polar equation.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Convert x² + y² = 4x to polar, identify the curve, and certify the identification at θ = 45°.',
            solution: [
              'Substitute: r² = 4r·cosθ; divide by r (honest away from the pole — and the pole itself satisfies the original equation, so nothing is lost): r = 4cosθ.',
              'Identify in Cartesian first: x² + y² = 4x completes the square to (x − 2)² + y² = 4 — a circle of centre (2, 0) and radius 2, passing through the origin.',
              'Certify at θ = 45°: the polar equation gives r = 4 × 0.7071068 = 2.8284271, converting to Cartesian (2.8284271 × 0.7071068, 2.8284271 × 0.7071068) = (2, 2).',
              'The certification: the distance from (2, 2) to the centre (2, 0) is exactly 2 — ON the circle, to the digit.',
              '∴ x² + y² = 4x ⇔ r = 4cosθ — the circle through the pole, centre (2, 0), radius 2, certified at (2, 2).',
            ],
            answer: 'r = 4cosθ, the circle centre (2, 0) radius 2 through the pole; at θ = 45° the point (2, 2) sits exactly 2 from the centre.',
          },
          {
            q: 'The kin equation r = 4sinθ (so a = 2): identify its Cartesian circle, and show that at θ = 45° it passes through the SAME point as the r = 4cosθ circle of the previous exercise.',
            solution: [
              'Substitute r = 4sinθ: multiply through by r to keep the algebra honest — r² = 4r·sinθ becomes x² + y² = 4y (since r·sinθ = y and r² = x² + y²).',
              'Complete the square: x² + (y − 2)² = 4 — the circle of centre (0, 2) and radius 2 through the pole: the cos-machine rotated 90° anticlockwise.',
              'At θ = 45°: r = 4 × 0.7071068 = 2.8284271, converting to (2.8284271 × 0.7071068, 2.8284271 × 0.7071068) = (2, 2) — the same Cartesian point as the cos-circle at the same angle.',
              'The certification: the distance from (2, 2) to (0, 2) is exactly 2 — on THIS circle too.',
              'The meeting: the two circles intersect where 4cosθ = 4sinθ, i.e. tanθ = 1, i.e. θ = 45° (and its 225° kin) — the algebra and the pictures agree.',
              '∴ r = 4sinθ ⇔ x² + (y − 2)² = 4, and both circle families meet at (2, 2) on the 45° ray.',
            ],
            answer: 'x² + (y − 2)² = 4, centre (0, 2); both circles pass through (2, 2) at θ = 45° — where 4cosθ = 4sinθ.',
          },
          {
            q: 'Write the full non-uniqueness family of the address (10, 20°): two whole-turn variants, one negative-radius variant, and the principal name — then verify the negative variant converts to the same Cartesian point as the original.',
            solution: [
              'Whole turns: (10, 380°) and (10, −340°) — the same ray at the same pace, one turn added or subtracted.',
              'Negative radius: (−10, 200°) — the opposite ray at 20° + 180°, walked backwards, which lands forwards.',
              'The principal name: (10, 20°) itself — r ≥ 0, θ already in [0°, 360°).',
              'Verify the negative variant: 10cos20° = 9.3969262 and 10sin20° = 3.4202014; then −10cos200° = −10 × (−0.9396926) = 9.3969262 and −10sin200° = −10 × (−0.3420201) = 3.4202014 — identical, entry by entry.',
              '∴ the family {(10, 20° + 360°k)} ∪ {(−10, 200° + 360°k)}, principal name (10, 20°), all landing (9.3969262, 3.4202014).',
            ],
            answer: '(10, 380°), (10, −340°), (−10, 200°) all name the principal (10, 20°) = Cartesian (9.3969262, 3.4202014) — the family verified.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'The capstone round trip: convert (4, 210°) to Cartesian, then back to polar, naming at every step which machine runs and which quadrant care applies.',
            solution: [
              'Forward, Equation (1.15): x = 4cos210° = 4 × (−√3/2) = −3.4641016; y = 4sin210° = 4 × (−0.5) = −2 — the pair (−3.4641016, −2).',
              'Read the landing: both entries negative — quadrant III, consistent with 210° = 180° + 30°.',
              'Backward radius, Equation (1.16): r = the square root of 12 + 4 = the square root of 16 = 4.',
              'Backward angle: atan2(−2, −3.4641016) — the ratio 2/3.4641016 = 1/√3 prints reference 30°, the signs (−, −) file quadrant III, so θ = 180° + 30° = 210° (mod 360°).',
              'The round trip closed: (4, 210°) → (−3.4641016, −2) → (4, 210°) — forward machine, then radius by Pythagoras, then angle by atan2 with the quadrant care.',
              '∴ the round trip is exact, and every machine\u2019s jurisdiction is named.',
            ],
            answer: '(−3.4641016, −2) and back to (4, 210°) — the conversion pair, Pythagoras and atan2 in one honest circuit.',
          },
          {
            q: 'The synthesis: convert (2, 60°) to Cartesian; show the point lies on the circle r = 4cosθ; and state, in one sentence each, when polar wins and when Cartesian wins.',
            solution: [
              'Convert: x = 2cos60° = 1, y = 2sin60° = 1.7320508 — the point (1, 1.7320508), quadrant I.',
              'On the circle? The circle r = 4cosθ at θ = 60° gives r = 4 × 0.5 = 2 — and our point\u2019s radius IS 2: the point satisfies the polar equation directly.',
              'Certify in Cartesian: the circle is (x − 2)² + y² = 4 (centre (2, 0), radius 2), and (1 − 2)² + 1.7320508² = 1 + 3 = 4 — exactly on it, both frames agreeing on one point.',
              'When polar wins: rotation, rays and pole-centred circles — curves whose algebra is DISTANCE FROM ONE POINT and ANGLE FROM ONE DIRECTION (r = a is one clause; θ = α is one clause; the gallery of Figure F8).',
              'When Cartesian wins: uniqueness of address (the 1.1 census), grid-aligned lines and drops, and every machine built on x-and-y bookkeeping — the 1.2 formulas, the shoelace, the shift of origin of 1.6.',
              '∴ (2, 60°) = (1, 1.7320508), certified on the r = 4cosθ circle in both frames; the two dialects are kept because each pays for what the other cannot buy.',
            ],
            answer: '(1, 1.7320508), on the circle r = 4cosθ (radius 2 there, Cartesian check (1 − 2)² + 3 = 4) — polar for rotation and rays, Cartesian for uniqueness and grid work.',
          },
        ] },
      ],
    },
  ],
}
