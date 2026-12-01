import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SOURCE-SCAN (v9.2 amendment — studied, never reproduced):           */
/*  · REAL BOOK: Florian Cajori, A History of Mathematics (1893),      */
/*    'Synthetic Geometry' chapter (pp. 300–306) — full text:          */
/*    https://en.wikisource.org/wiki/A_History_of_Mathematics_(1893)/  */
/*      Recent_Times/Synthetic_Geometry                                */
/*    (Lobachevsky first printed in the Kazan Messenger 1829; Bolyai's */
/*    26-page Appendix 'The Science Absolute of Space' in the Tentamen */
/*    1832–33; Klein 1871 names elliptic/parabolic/hyperbolic;         */
/*    Beltrami's realisation on surfaces of constant curvature.)        */
/*  · Bonola, Non-Euclidean Geometry (1912 Dover reissue of the        */
/*    1912 English translation) — referenced through Wikisource's      */
/*    Lobachevsky author page (archive.org unreachable from this       */
/*    sandbox): https://en.wikisource.org/wiki/Author:Nikolai_Lobachevsky */
/*  · Poincaré disk distance: https://en.wikipedia.org/wiki/           */
/*    Poincar%C3%A9_disk_model (d = arcosh(1+δ), δ = 2|u−v|²/((1−|u|²)  */
/*    (1−|v|²)); geodesics = diameters + arcs orthogonal to boundary;  */
/*    the page cites Berger, Geometry II, ch. 9.6, Springer, p. 339).  */
/*  · Girard's theorem E = A+B+C−π, area = E·R², octant excess π/2:    */
/*    https://en.wikipedia.org/wiki/Spherical_trigonometry             */
/*    + https://mathworld.wolfram.com/SphericalExcess.html ('the value */
/*    of the excess is the solid angle in steradians').                */
/*  · Geodesics of the disk: https://mathworld.wolfram.com/            */
/*    PoincareHyperbolicDisk.html                                      */
/*  · MacTutor (University of St Andrews): /Biographies/Saccheri/,     */
/*    /Biographies/Bolyai/, /Biographies/Lobachevsky/, /Biographies/  */
/*    Gauss/ (Hanover survey from 1818; heliotrope; Gauss's geodesy    */
/*    and the axiom of parallels).                                     */
/*  · History register + Gauss: https://en.wikipedia.org/wiki/         */
/*    Non-Euclidean_geometry and /wiki/Carl_Friedrich_Gauss (survey of */
/*    the Kingdom of Hanover 1820–1844, heliotrope 1821).              */
/*  · Hyperbolic angle sum < π, defect law, ideal triangle bound πR²:  */
/*    https://en.wikipedia.org/wiki/Hyperbolic_geometry                */
/*  · Elliptic no-parallels: https://en.wikipedia.org/wiki/            */
/*    Elliptic_geometry                                                */
/*  Every roster, witness, figure, exercise and quiz item below is     */
/*  OUR OWN; every drawn value is recomputed by the v-geo113 engine.   */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — violet family,      */
/* hue-shifted to the non-Euclidean close of the proof chapter)        */
/* ------------------------------------------------------------------ */
const c113 = {
  ink: '#4c1d95', // primary text — deep violet ink
  mid: '#6d28d9', // mid indigo — model disks, curvature
  teal: '#0e7490', // geodesics, secondary structure, sibling worlds
  amber: '#b45309', // boundary parallels, sums, key values
  orange: '#c2410c', // ticks, highlights, the fan between
  red: '#b91c1c', // centres, right angles, the meeting line
  green: '#15803d', // verdicts, EXACT flags, the honest yes
  panel: '#e0e7ff', // indigo tinted fill
  panel2: '#f3e8ff', // lilac tinted fill
  sep: '#c7d2fe', // light separators (bar fills)
  faint: '#a5b4fc', // faint arcs, dashed sweeps
  white: '#ffffff',
  paper: '#eef2ff',
} // mid indigo — model disks, curvature
const f113 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo113 SVG helpers (plain text only — no $, minus is U+2212;        */
/* every figure ships role="img" + <title> + <desc>)                   */
/* ------------------------------------------------------------------ */
const geo113Txt = (
  x: number, y: number, s: string,
  size = 13, color = c113.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${f113}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo113Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c113.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo113Dot = (x: number, y: number, color = c113.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo113Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo113Circ = (cx: number, cy: number, r: number, color = c113.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc on a screen circle: a0, a1 in radians of SCREEN angle (0 = east,
 *  positive = visually clockwise since y runs down) */
const geo113Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  let d = a1 - a0
  while (d > Math.PI) d -= 2 * Math.PI
  while (d < -Math.PI) d += 2 * Math.PI
  const sweep = d > 0 ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** geodesic arc of the Poincaré disk: the short arc of the circle with
 *  centre (cu,cv) and radius r (disk units), drawn between two disk
 *  points (au,av) → (bu,bv); ox,oy = disk centre on screen, s = px per unit */
const geo113Geo = (
  ox: number, oy: number, s: number,
  cu: number, cv: number, r: number,
  au: number, av: number, bu: number, bv: number,
  color: string, w = 2.6, dash = '',
): string => {
  const cx = ox + cu * s, cy = oy - cv * s, rr = r * s
  const a0 = Math.atan2(oy - av * s - cy, ox + au * s - cx)
  const a1 = Math.atan2(oy - bv * s - cy, ox + bu * s - cx)
  return geo113Arc(cx, cy, rr, a0, a1, color, w, dash)
}

/** filled sector: math angles m0..m1 in degrees, anticlockwise positive */
const geo113Sector = (
  cx: number, cy: number, r: number, m0: number, m1: number,
  fill: string, fillOp: number,
): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fill}" fill-opacity="${fillOp}"/>`
}

/** arc segment on a math-angle circle (degrees), for angle marks */
const geo113Mark = (
  cx: number, cy: number, r: number, m0: number, m1: number, color: string, w = 2,
): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

const geo113RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 12, color = c113.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo113Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — the two doors: the angle-sum census (three mini    */
/* panels, each true to scale).                                        */
/*  · Euclid: equilateral triangle, side 120 px, height 103.923 px     */
/*    (120·√3/2 — the screen triangle is exactly equilateral).         */
/*  · Hyperbolic: the witness triangle O=(0,0), B=(0.5,0), C=(0,0.5)   */
/*    in the unit disk, drawn at s = 72 px/unit; the third side is the */
/*    arc of the circle x²+y²−2.5x−2.5y+1 = 0 (centre (1.25,1.25),     */
/*    r = √2.125 — orthogonal to the boundary, verified by engine).    */
/*    Angles 90°, 30.9637565°, 30.9637565° → sum 151.9275131°.         */
/*  · Elliptic: the octant seen from the pole — a quarter disc, all   */
/*    three angles reading true 90°; sum 270°.                         */
/* ------------------------------------------------------------------ */
const geo113B1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo113Txt(320, 22, 'THE ANGLE-SUM CENSUS — ONE QUESTION, THREE DOORS', 13, c113.ink, 'middle', '700'))
  // ---- panel 1: Euclid (equilateral, true to scale) ----
  const ax = 106, ay = 196, half = 60, hh = 60 * Math.sqrt(3) // 103.923
  parts.push(geo113Txt(106, 52, 'EUCLID’S DOOR', 12.5, c113.teal, 'middle', '700'))
  parts.push(geo113Txt(106, 68, 'the fifth postulate holds', 11, c113.teal))
  parts.push(geo113Poly([[ax - half, ay], [ax + half, ay], [ax, ay - hh]], c113.panel, 0.55, c113.teal, 2.8))
  parts.push(geo113Mark(ax - half, ay, 16, 0, 60, c113.orange, 2))
  parts.push(geo113Mark(ax + half, ay, 16, 120, 180, c113.orange, 2))
  parts.push(geo113Mark(ax, ay - hh, 16, 240, 300, c113.orange, 2))
  parts.push(geo113Txt(ax - 30, ay - 12, '60°', 11, c113.orange))
  parts.push(geo113Txt(ax + 30, ay - 12, '60°', 11, c113.orange))
  parts.push(geo113Txt(ax, ay - hh + 24, '60°', 11, c113.orange))
  parts.push(geo113Txt(106, 232, 'angle sum 180° exactly', 12, c113.ink, 'middle', '700'))
  parts.push(geo113Txt(106, 248, 'two right angles, no more', 11, c113.ink))
  // ---- panel 2: hyperbolic (the witness triangle in the disk) ----
  const cx2 = 320, cy2 = 156, s2 = 72
  parts.push(geo113Txt(cx2, 52, 'THE HYPERBOLIC DOOR', 12.5, c113.mid, 'middle', '700'))
  parts.push(geo113Txt(cx2, 68, 'the fifth denied — too many parallels', 11, c113.mid))
  parts.push(geo113Circ(cx2, cy2, s2, c113.faint, 2.2))
  const O = [cx2, cy2], B = [cx2 + 0.5 * s2, cy2], C = [cx2, cy2 - 0.5 * s2]
  parts.push(geo113Poly([[O[0], O[1]], [B[0], B[1]], [C[0], C[1]]], c113.panel2, 0.6, c113.mid, 2.6))
  parts.push(geo113Geo(cx2, cy2, s2, 1.25, 1.25, Math.sqrt(2.125), 0.5, 0, 0, 0.5, c113.mid, 2.6))
  parts.push(geo113Line(O[0], O[1], B[0], B[1], c113.ink, 2.6))
  parts.push(geo113Line(O[0], O[1], C[0], C[1], c113.ink, 2.6))
  parts.push(geo113RA(O[0], O[1], 1, 0, 0, -1, 11, c113.red))
  parts.push(geo113Txt(O[0] + 22, O[1] - 8, '90°', 11, c113.red))
  parts.push(geo113Txt(B[0] + 26, B[1] + 2, '30.96°', 11, c113.orange, 'start'))
  parts.push(geo113Txt(C[0] - 6, C[1] - 12, '30.96°', 11, c113.orange, 'end'))
  parts.push(geo113Dot(O[0], O[1], c113.red, 3.5), geo113Dot(B[0], B[1], c113.ink, 3.5), geo113Dot(C[0], C[1], c113.ink, 3.5))
  parts.push(geo113Txt(cx2, 258, 'angle sum 151.9275131°', 12, c113.ink, 'middle', '700'))
  parts.push(geo113Txt(cx2, 274, 'the 28.0724869° of defect is its area (in rad)', 11, c113.ink))
  // ---- panel 3: elliptic (octant from the pole, true 90° marks) ----
  const cx3 = 534, cy3 = 156, s3 = 72
  parts.push(geo113Txt(cx3, 52, 'THE ELLIPTIC DOOR', 12.5, c113.amber, 'middle', '700'))
  parts.push(geo113Txt(cx3, 68, 'the fifth denied — no parallels at all', 11, c113.amber))
  parts.push(geo113Circ(cx3, cy3, s3, c113.faint, 2.2))
  parts.push(geo113Sector(cx3, cy3, s3, 0, 90, c113.panel2, 0.6))
  parts.push(geo113Line(cx3, cy3, cx3 + s3, cy3, c113.amber, 2.6))
  parts.push(geo113Line(cx3, cy3, cx3, cy3 - s3, c113.amber, 2.6))
  parts.push(geo113Mark(cx3, cy3, s3, 0, 90, c113.amber, 2.6))
  parts.push(geo113RA(cx3, cy3, 1, 0, 0, -1, 11, c113.red))
  parts.push(geo113RA(cx3 + s3, cy3, -1, 0, 0, -1, 11, c113.red))
  parts.push(geo113RA(cx3, cy3 - s3, 0, 1, 1, 0, 11, c113.red))
  parts.push(geo113Txt(cx3 + 22, cy3 - 8, '90°', 11, c113.red))
  parts.push(geo113Txt(cx3 + s3 - 4, cy3 + 18, '90°', 11, c113.red))
  parts.push(geo113Txt(cx3 + 26, cy3 - s3 + 8, '90°', 11, c113.red))
  parts.push(geo113Dot(cx3, cy3, c113.red, 3.5))
  parts.push(geo113Txt(cx3, 258, 'angle sum 270° exactly', 12, c113.ink, 'middle', '700'))
  parts.push(geo113Txt(cx3, 274, 'excess 90° = π/2 rad — the octant triangle', 11, c113.ink))
  // ---- the census band ----
  parts.push(geo113Line(40, 300, 600, 300, c113.sep, 1.6))
  parts.push(geo113Txt(320, 322, 'THE CENSUS:  Euclid = 180°  ·  hyperbolic < 180° (defect grows with area)  ·  elliptic > 180° (excess = area/R²)', 12, c113.ink))
  parts.push(geo113Txt(320, 342, 'small triangles cheat towards 180° in every world — the flat approximation hides the sign until the triangle grows', 11, c113.teal))
  return geo113Svg(640, 366, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — the hyperbolic parallel fan, drawn true to scale   */
/* in the unit disk at s = 190 px/unit, centre (320,230).              */
/* ℓ = the horizontal diameter (ideal points (±1,0)). P = (0,0.55).    */
/* Every geodesic through P is the arc of x²+y²+Dx−2.3681818y+1 = 0:   */
/* the two boundary parallels (D = ±2, centre (±1,1.1840909),          */
/* r = 1.1840909) land on the ideal points of ℓ; D = −1.4, 0, 1.4 give */
/* three of the infinitely many parallels between them; D = 3 meets ℓ  */
/* at x = (√5−3)/2 = −0.3820. All centres verified by engine.          */
/* ------------------------------------------------------------------ */
const geo113B2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const ox = 320, oy = 230, s = 190
  const E0 = (1 + 0.55 * 0.55) / 0.55 // 2.3681818
  parts.push(geo113Txt(320, 24, 'THROUGH P, TOO MANY PARALLELS — THE FAN, TRUE TO SCALE IN THE DISK', 13, c113.ink, 'middle', '700'))
  parts.push(geo113Circ(ox, oy, s, c113.faint, 2.4))
  // ℓ: the horizontal diameter
  parts.push(geo113Line(ox - s, oy, ox + s, oy, c113.ink, 3))
  parts.push(geo113Txt(ox - s + 4, oy + 20, 'ℓ — a geodesic (a diameter of the disk)', 12, c113.ink, 'start'))
  parts.push(geo113Dot(ox - s, oy, c113.ink, 4.5), geo113Dot(ox + s, oy, c113.ink, 4.5))
  parts.push(geo113Txt(ox - s, oy - 12, 'ideal point', 10.5, c113.ink))
  parts.push(geo113Txt(ox + s, oy - 12, 'ideal point', 10.5, c113.ink))
  // three of the infinitely many parallels (D = −1.4, 0, +1.4)
  const P = [ox, oy - 0.55 * s]
  parts.push(geo113Geo(ox, oy, s, 0.7, E0 / 2, Math.sqrt((1.96 + E0 * E0) / 4 - 1), 0, 0.55, 0.9610330, 0.2763900, c113.faint, 2.2, '7 5'))
  parts.push(geo113Geo(ox, oy, s, -0.7, E0 / 2, Math.sqrt((1.96 + E0 * E0) / 4 - 1), 0, 0.55, -0.9610330, 0.2763900, c113.faint, 2.2, '7 5'))
  parts.push(geo113Geo(ox, oy, s, 0, E0 / 2, Math.sqrt((E0 * E0) / 4 - 1), 0, 0.55, 0.5354874, 0.8445432, c113.faint, 2.2, '7 5'))
  // the two boundary parallels (D = ±2)
  parts.push(geo113Geo(ox, oy, s, 1, E0 / 2, Math.sqrt((4 + E0 * E0) / 4 - 1), 0, 0.55, 1, 0, c113.amber, 3))
  parts.push(geo113Geo(ox, oy, s, -1, E0 / 2, Math.sqrt((4 + E0 * E0) / 4 - 1), 0, 0.55, -1, 0, c113.amber, 3))
  // one line that does meet ℓ (D = 3, dashed red)
  parts.push(geo113Geo(ox, oy, s, -1.5, E0 / 2, Math.sqrt((9 + E0 * E0) / 4 - 1), 0, 0.55, -0.3819660, 0, c113.red, 2.4, '6 5'))
  parts.push(geo113Dot(ox + (-0.3819660) * s, oy, c113.red, 4))
  parts.push(geo113Txt(ox - 0.3819660 * s - 8, oy + 22, 'meets ℓ', 11, c113.red, 'end'))
  // P and the labels
  parts.push(geo113Dot(P[0], P[1], c113.red, 5))
  parts.push(geo113Txt(P[0] + 12, P[1] - 10, 'P (off ℓ)', 12, c113.red, 'start', '700'))
  parts.push(geo113Txt(ox + 1.1840909 * 0 + 452, 96, 'the two boundary', 11.5, c113.amber, 'start', '700'))
  parts.push(geo113Txt(452, 112, 'parallels — they only', 11.5, c113.amber, 'start'))
  parts.push(geo113Txt(452, 128, 'reach ℓ at its ideal', 11.5, c113.amber, 'start'))
  parts.push(geo113Txt(452, 144, 'points, never inside', 11.5, c113.amber, 'start'))
  parts.push(geo113Txt(120, 96, 'a fan of parallels', 11.5, c113.mid, 'end', '700'))
  parts.push(geo113Txt(120, 112, 'between them —', 11.5, c113.mid, 'end'))
  parts.push(geo113Txt(120, 128, 'infinitely many,', 11.5, c113.mid, 'end'))
  parts.push(geo113Txt(120, 144, 'none ever meeting ℓ', 11.5, c113.mid, 'end'))
  parts.push(geo113Line(40, 408, 600, 408, c113.sep, 1.6))
  parts.push(geo113Txt(320, 428, 'HYPERBOLIC PARALLEL AXIOM: through P not on ℓ pass INFINITELY many parallels — the fan between two boundary parallels', 12, c113.ink))
  parts.push(geo113Txt(320, 446, 'every geodesic through P is the arc of x²+y²+Dx−2.3681818y+1 = 0 for one D — D = ±2 are the boundary pair', 11, c113.teal))
  return geo113Svg(640, 468, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the Poincaré disk with two geodesics (true scale,  */
/* s = 170 px/unit, centre (320,210)): the vertical diameter, and the  */
/* arch x²+y²−3.1115637y+1 = 0 (centre (0,1.5557818), r = 1.1918292)   */
/* through the boundary points at 40° and 140°. The arch meets the     */
/* boundary at true right angles — the red squares are drawn with the  */
/* real tangent directions (the model is conformal).                   */
/* ------------------------------------------------------------------ */
const geo113B3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const ox = 320, oy = 210, s = 170
  const c40 = Math.cos((40 * Math.PI) / 180), s40 = Math.sin((40 * Math.PI) / 180)
  const E = 2 / s40 // 3.1115637
  const cy0 = E / 2, r0 = Math.sqrt((E * E) / 4 - 1) // 1.5557818, 1.1918292
  parts.push(geo113Txt(320, 24, 'THE POINCARÉ DISK — WHAT COUNTS AS “STRAIGHT”', 13, c113.ink, 'middle', '700'))
  parts.push(geo113Circ(ox, oy, s, c113.faint, 2.6))
  // geodesic 1: the vertical diameter
  parts.push(geo113Line(ox, oy + s, ox, oy - s, c113.teal, 3))
  parts.push(geo113Txt(ox + 10, oy + s - 16, 'a diameter — geodesic 1', 11.5, c113.teal, 'start', '700'))
  // geodesic 2: the orthogonal arch through 40° and 140°
  parts.push(geo113Geo(ox, oy, s, 0, cy0, r0, c40, s40, -c40, s40, c113.mid, 3))
  parts.push(geo113Txt(ox, oy - s40 * s + 40, 'an arc orthogonal to the boundary — geodesic 2', 11.5, c113.mid, 'middle', '700'))
  // the orthogonal landings: red squares from real tangents
  for (const sgn of [1, -1]) {
    const px = ox + sgn * c40 * s, py = oy - s40 * s
    const bx = -sgn * s40, by = -c40 // boundary tangent (screen, y down)
    const ax = sgn * c40, ay = s40    // arc tangent = boundary radius dir (screen)
    parts.push(geo113RA(px, py, bx, by, ax, ay, 11, c113.red))
    parts.push(geo113Dot(px, py, c113.red, 4))
  }
  parts.push(geo113Txt(ox - c40 * s - 10, oy - s40 * s - 12, 'lands at 90°', 11, c113.red, 'end'))
  parts.push(geo113Txt(ox + c40 * s + 10, oy - s40 * s - 12, 'lands at 90°', 11, c113.red, 'start'))
  parts.push(geo113Txt(ox, oy + s + 20, 'the boundary circle is NOT part of the world — its points are ideal points, at infinite distance', 11.5, c113.ink))
  parts.push(geo113Line(40, 356, 600, 356, c113.sep, 1.6))
  parts.push(geo113Txt(320, 378, 'GEODESICS = diameters + arcs meeting the boundary at right angles (verified: x²+y²−3.1115637y+1 = 0 is orthogonal to x²+y² = 1)', 11.5, c113.ink))
  parts.push(geo113Txt(320, 396, 'the model is conformal: the drawn angle IS the hyperbolic angle — Euclid’s local tools still work here', 11.5, c113.teal))
  return geo113Svg(640, 416, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the disk distance census along one radius (true    */
/* scale, s = 175 px/unit, centre (320,210)): ticks at the four pinned */
/* witnesses — 1/√5 = 0.4472136, 0.5, 9/√181 = 0.6689647, 0.9 — with   */
/* the computed hyperbolic distances and their cosh values; the        */
/* Euclidean ruler below shows how the disk lies about size.           */
/* ------------------------------------------------------------------ */
const geo113B4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const ox = 320, oy = 210, s = 175
  const wits: Array<[number, string, string, string]> = [
    [1 / Math.sqrt(5), 'd = arccosh 1.5 = 0.9624237', 'cosh d = 1.5', 'above'],
    [0.5, 'd = arccosh(5/3) = ln 3 = 1.0986123', 'cosh d = 5/3', 'below'],
    [9 / Math.sqrt(181), 'd = arccosh 2.62 = 1.6177339', 'cosh d = 2.62', 'above'],
    [0.9, 'd = arccosh(9.5263158) = ln 19 = 2.9444390', 'cosh d = 9.5263158', 'below'],
  ]
  parts.push(geo113Txt(320, 24, 'THE DISK DISTANCE CENSUS — THE EDGE STRETCHES, THE MIDDLE LIES', 13, c113.ink, 'middle', '700'))
  parts.push(geo113Circ(ox, oy, s, c113.faint, 2.6))
  parts.push(geo113Line(ox - s, oy, ox + s, oy, c113.sep, 2))
  parts.push(geo113Dot(ox, oy, c113.red, 4.5))
  parts.push(geo113Txt(ox - 10, oy + 18, 'O', 12, c113.red, 'end', '700'))
  for (const [rho, dTxt, cTxt, side] of wits) {
    const x = ox + rho * s
    parts.push(geo113Line(x, oy - 8, x, oy + 8, c113.orange, 2.2))
    parts.push(geo113Dot(x, oy, c113.mid, 3.5))
    const yy = side === 'above' ? -44 : 46
    parts.push(geo113Line(x, oy + (side === 'above' ? -10 : 10), x, oy + yy + (side === 'above' ? -8 : 8), c113.sep, 1.4))
    parts.push(geo113Txt(x, oy + yy, dTxt, 11, c113.ink, 'middle', '700'))
    parts.push(geo113Txt(x, oy + yy + (side === 'above' ? -14 : 14), cTxt, 10.5, c113.teal))
  }
  parts.push(geo113Txt(ox + s - 4, oy - 12, 'boundary (infinite)', 11, c113.amber, 'end', '700'))
  // the Euclidean ruler strip for contrast
  parts.push(geo113Line(ox - s, oy + 110, ox + s, oy + 110, c113.teal, 2))
  for (const t of [0, 0.25, 0.5, 0.75, 1]) {
    const x = ox + t * s
    parts.push(geo113Line(x, oy + 104, x, oy + 116, c113.teal, 2))
    parts.push(geo113Txt(x, oy + 132, `${t}`, 10.5, c113.teal))
  }
  parts.push(geo113Txt(ox - s - 6, oy + 114, 'the Euclidean ruler:', 11, c113.teal, 'end'))
  parts.push(geo113Txt(ox + s + 6, oy + 114, 'equal steps', 11, c113.teal, 'start'))
  parts.push(geo113Txt(320, 160, 'the disk’s truth:  0.4472136 already costs 0.9624237;  0.9 costs 2.9444390 — the walk to the boundary never ends', 12, c113.ink))
  parts.push(geo113Line(40, 356, 600, 356, c113.sep, 1.6))
  parts.push(geo113Txt(320, 378, 'distance machine (pinned):  cosh d = 1 + 2|z−w|² / ((1−|z|²)(1−|w|²)) — additivity checked: ln 3 + ln(19/3) = ln 19', 11.5, c113.ink))
  parts.push(geo113Txt(320, 396, 'each step of Euclidean size 0.05 near the rim costs more than the whole walk from O to 0.5 — that is curvature', 11.5, c113.teal))
  return geo113Svg(640, 416, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — the octant triangle on the sphere (two panels).    */
/* LEFT: polar top view — the octant is a true quarter disc (radius    */
/* 96 px), all three angles reading 90°, area = 1/8 of the sphere.     */
/* RIGHT: 3/4 orthographic globe, view direction (1,1,1)/√3, the       */
/* octant arcs sampled at 48 points each and projected — true to scale. */
/* ------------------------------------------------------------------ */
const geo113B5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo113Txt(320, 24, 'THE OCTANT TRIANGLE — THREE RIGHT ANGLES, ONE EXCESS MACHINE', 13, c113.ink, 'middle', '700'))
  // ---- left: polar view (quarter disc, all angles read true) ----
  const cx1 = 160, cy1 = 176, r1 = 88
  parts.push(geo113Txt(cx1, 54, 'seen from the pole:', 12, c113.teal, 'middle', '700'))
  parts.push(geo113Txt(cx1, 70, 'the octant is a quarter disc', 11, c113.teal))
  parts.push(geo113Circ(cx1, cy1, r1, c113.faint, 2.2))
  parts.push(geo113Sector(cx1, cy1, r1, 0, 90, c113.panel2, 0.6))
  parts.push(geo113Line(cx1, cy1, cx1 + r1, cy1, c113.mid, 2.8))
  parts.push(geo113Line(cx1, cy1, cx1, cy1 - r1, c113.mid, 2.8))
  parts.push(geo113Mark(cx1, cy1, r1, 0, 90, c113.mid, 2.8))
  parts.push(geo113RA(cx1, cy1, 1, 0, 0, -1, 12, c113.red))
  parts.push(geo113RA(cx1 + r1, cy1, -1, 0, 0, -1, 12, c113.red))
  parts.push(geo113RA(cx1, cy1 - r1, 0, 1, 1, 0, 12, c113.red))
  parts.push(geo113Txt(cx1 + 24, cy1 - 10, 'N (pole)', 11, c113.red, 'start'))
  parts.push(geo113Txt(cx1 + r1 - 2, cy1 + 18, '90°', 11, c113.red))
  parts.push(geo113Txt(cx1 + 26, cy1 - r1 + 10, '90°', 11, c113.red))
  parts.push(geo113Txt(cx1 - 8, cy1 - 14, '90°', 11, c113.red))
  parts.push(geo113Txt(cx1, 292, 'area = 1/8 of the sphere = πR²/2', 11.5, c113.ink))
  parts.push(geo113Txt(cx1, 308, 'excess E = 270° − 180° = 90° = π/2 rad', 11.5, c113.ink))
  // ---- right: 3/4 orthographic globe, view (1,1,1)/√3 ----
  const cx2 = 470, cy2 = 176, r2 = 96
  const v = [1 / Math.sqrt(3), 1 / Math.sqrt(3), 1 / Math.sqrt(3)]
  const ex = [1 / Math.sqrt(2), -1 / Math.sqrt(2), 0]
  const eyv = [v[2] * ex[1] - v[1] * ex[2], v[0] * ex[2] - v[2] * ex[0], v[1] * ex[0] - v[0] * ex[1]]
  const proj = (p: number[]): [number, number] => [cx2 + r2 * (p[0] * ex[0] + p[1] * ex[1] + p[2] * ex[2]), cy2 - r2 * (p[0] * eyv[0] + p[1] * eyv[1] + p[2] * eyv[2])]
  parts.push(geo113Txt(cx2, 54, 'the same octant in 3/4 view:', 12, c113.teal, 'middle', '700'))
  parts.push(geo113Txt(cx2, 70, 'three right angles, drawn true', 11, c113.teal))
  parts.push(geo113Circ(cx2, cy2, r2, c113.faint, 2.2))
  // equator: sample the great circle z = 0
  const eqPts: Array<[number, number]> = []
  for (let i = 0; i <= 96; i++) {
    const t = (i / 96) * 2 * Math.PI
    eqPts.push(proj([Math.cos(t), Math.sin(t), 0]))
  }
  parts.push(`<path d="M ${eqPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ')}" fill="none" stroke="${c113.faint}" stroke-width="1.8"/>`)
  // the octant arcs: V1→V2 in z=0 plane; V2→V3 in x=0; V3→V1 in y=0
  const arc3 = (which: number): string => {
    const pts: Array<[number, number]> = []
    for (let i = 0; i <= 48; i++) {
      const t = (i / 48) * (Math.PI / 2)
      const c = Math.cos(t), s2 = Math.sin(t)
      let p: number[]
      if (which === 0) p = [c, s2, 0]
      else if (which === 1) p = [0, c, s2]
      else p = [s2, 0, c]
      pts.push(proj(p))
    }
    return `<path d="M ${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ')}" fill="none" stroke="${c113.mid}" stroke-width="2.8" stroke-linecap="round"/>`
  }
  parts.push(arc3(0))
  parts.push(arc3(1))
  parts.push(arc3(2))
  // vertices and labels: V1=(1,0,0), V2=(0,1,0), V3=(0,0,1)
  const V1 = proj([1, 0, 0]), V2 = proj([0, 1, 0]), V3 = proj([0, 0, 1])
  for (const V of [V1, V2, V3]) parts.push(geo113Dot(V[0], V[1], c113.red, 4.5))
  parts.push(geo113Txt(V1[0] + 12, V1[1] + 14, 'A', 12, c113.red, 'start', '700'))
  parts.push(geo113Txt(V2[0] - 12, V2[1] + 14, 'B', 12, c113.red, 'end', '700'))
  parts.push(geo113Txt(V3[0], V3[1] - 12, 'N', 12, c113.red, 'middle', '700'))
  parts.push(geo113Txt(cx2, 296, 'the shaded octant: every angle a right angle', 11.5, c113.ink))
  parts.push(geo113Line(40, 326, 600, 326, c113.sep, 1.6))
  parts.push(geo113Txt(320, 348, 'E = A + B + C − π (Girard):  here E = π/2 — and on the unit sphere the excess IS the area, π/2 ≈ 1.5707963', 11.5, c113.ink))
  parts.push(geo113Txt(320, 366, 'the same machine prices any spherical triangle:  area = E·R² — the excess is the patch’s solid angle in steradians', 11.5, c113.teal))
  return geo113Svg(640, 388, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the excess scaling census: the same octant triangle*/
/* on R = 1 (screen radius 64) and R = 2 (screen radius 128 — exactly  */
/* double). The angles and the excess E = π/2 are intrinsic; the area  */
/* follows E·R²: π/2 = 1.5707963 vs 2π = 6.2831853.                    */
/* ------------------------------------------------------------------ */
const geo113B6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo113Txt(320, 24, 'THE SCALING CENSUS — SAME TRIANGLE, BIGGER SPHERE', 13, c113.ink, 'middle', '700'))
  // ---- sphere R = 1 ----
  const cx1 = 200, cy1 = 178, r1 = 64
  parts.push(geo113Txt(cx1, 58, 'R = 1', 13, c113.teal, 'middle', '700'))
  parts.push(geo113Circ(cx1, cy1, r1, c113.faint, 2.2))
  parts.push(geo113Sector(cx1, cy1, r1, 0, 90, c113.panel2, 0.6))
  parts.push(geo113Line(cx1, cy1, cx1 + r1, cy1, c113.mid, 2.6))
  parts.push(geo113Line(cx1, cy1, cx1, cy1 - r1, c113.mid, 2.6))
  parts.push(geo113Mark(cx1, cy1, r1, 0, 90, c113.mid, 2.6))
  parts.push(geo113RA(cx1, cy1, 1, 0, 0, -1, 10, c113.red))
  parts.push(geo113RA(cx1 + r1, cy1, -1, 0, 0, -1, 10, c113.red))
  parts.push(geo113RA(cx1, cy1 - r1, 0, 1, 1, 0, 10, c113.red))
  parts.push(geo113Txt(cx1 + 24, cy1 - r1 + 8, '90°', 10.5, c113.red, 'start'))
  parts.push(geo113Txt(cx1, cy1 + 84, 'area = π/2 ≈ 1.5707963', 12, c113.ink, 'middle', '700'))
  parts.push(geo113Txt(cx1, cy1 + 102, 'excess E = π/2', 11.5, c113.amber))
  // ---- sphere R = 2 ----
  const cx2 = 452, cy2 = 214, r2 = 128
  parts.push(geo113Txt(cx2, 52, 'R = 2  (drawn exactly twice as wide)', 13, c113.teal, 'middle', '700'))
  parts.push(geo113Circ(cx2, cy2, r2, c113.faint, 2.2))
  parts.push(geo113Sector(cx2, cy2, r2, 0, 90, c113.panel2, 0.6))
  parts.push(geo113Line(cx2, cy2, cx2 + r2, cy2, c113.mid, 2.6))
  parts.push(geo113Line(cx2, cy2, cx2, cy2 - r2, c113.mid, 2.6))
  parts.push(geo113Mark(cx2, cy2, r2, 0, 90, c113.mid, 2.6))
  parts.push(geo113RA(cx2, cy2, 1, 0, 0, -1, 12, c113.red))
  parts.push(geo113RA(cx2 + r2, cy2, -1, 0, 0, -1, 12, c113.red))
  parts.push(geo113RA(cx2, cy2 - r2, 0, 1, 1, 0, 12, c113.red))
  parts.push(geo113Txt(cx2 + 28, cy2 - r2 + 12, '90°', 11, c113.red, 'start'))
  parts.push(geo113Txt(cx2, cy2 + 136, 'area = 2π ≈ 6.2831853  —  exactly ×4', 12, c113.ink, 'middle', '700'))
  parts.push(geo113Txt(cx2, cy2 + 152, 'excess E = π/2 — UNCHANGED', 11.5, c113.amber))
  // ---- census band ----
  parts.push(geo113Line(40, 374, 600, 374, c113.sep, 1.6))
  parts.push(geo113Txt(320, 392, 'THE LAW: the angles are intrinsic (E = π/2 on every sphere) — the ground follows the sphere:  area = E·R²;  census 1 : 4 : 9 as R = 1 : 2 : 3', 11.5, c113.ink))
  return geo113Svg(640, 410, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — the Gauss–Bolyai–Lobachevsky timeline band.        */
/* Year → x: 60 + (year − 1733)·(520/138): 1733→60, 1795→193.6,        */
/* 1829→321.7, 1832→333.0, 1840→363.1, 1868–71→474.0 (combined).       */
/* ------------------------------------------------------------------ */
const geo113B7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const X = (yr: number): number => 60 + ((yr - 1733) * 520) / 138
  const band = 190
  parts.push(geo113Txt(320, 24, 'THE TWO-THOUSAND-YEAR HUNT — AND ITS CLOSE', 13, c113.ink, 'middle', '700'))
  parts.push(geo113Line(52, band, 600, band, c113.ink, 3))
  const ev = (
    yr: number, label: string, up: boolean, tier: number,
    c1: string, c2: string, anchor: string, anchorX: number,
  ): void => {
    const x = X(yr)
    const ly = up ? band - 22 - 44 * tier : band + 22 + 44 * tier
    const cy = up ? band - 42 - 44 * tier : band + 42 + 44 * tier
    parts.push(geo113Line(x, up ? band - 8 : band + 8, x, up ? ly + 6 : ly - 6, c113.faint, 1.6))
    parts.push(geo113Line(x - 5, band, x + 5, band, c113.mid, 3))
    const lx = anchorX ?? x
    parts.push(geo113Txt(lx, ly, label, 12.5, c113.amber, anchor, '700'))
    parts.push(geo113Txt(lx, cy, c1, 11, c113.ink, anchor))
    parts.push(geo113Txt(lx, cy + (up ? -14 : 14), c2, 11, c113.ink, anchor))
  }
  ev(1733, '1733', false, 0, ['Saccheri publishes', 'Euclides vindicatus'], 'start', X(1733) + 8)
  ev(1795, '1795', true, 0, ['Gauss at Göttingen —', 'the private decades begin'], 'middle', X(1795))
  ev(1829, '1829', false, 0, ['Lobachevsky: the Kazan', 'Messenger paper — first out'], 'end', X(1829) - 8)
  ev(1832, '1832', true, 0, ['Bolyai’s Appendix:', 'Science Absolute of Space'], 'start', X(1832) + 8)
  ev(1840, '1840', false, 0, ['Lobachevsky’s Berlin', 'summary — the world looks'], 'start', X(1840) - 8)
  ev(1869, '1868–71', true, 1, ['Beltrami & Klein: the models —', 'the hunt closes'], 'end', 560)
  parts.push(geo113Line(52, 316, 600, 316, c113.sep, 1.6))
  parts.push(geo113Txt(320, 338, '138 years from Saccheri’s brilliant wrong turn to a locked-open door — and the door opened by MODELS, not instruments', 11.5, c113.ink))
  parts.push(geo113Txt(320, 356, 'GAUSS–BOLYAI–LOBACHEVSKY: three independent walks through the same door, on three counts of courage', 11.5, c113.teal))
  return geo113Svg(640, 372, title, desc, parts)
}

export const lessonGeo113: Lesson = {
  id: 'geo-the-non-euclidean-door-when-parallel-lines-misbehave',
  number: '11.3',
  title: 'The Non-Euclidean Door: when Parallel Lines Misbehave',
  concepts: ['hyperbolic geometry', 'elliptic geometry', 'Poincaré disk', 'spherical excess', 'Gauss–Bolyai–Lobachevsky', 'independence', 'model'],
  objectives: [
    'Deny the fifth postulate honestly: recount the two-thousand-year hunt (Ibn al-Haytham to Saccheri’s 1733 Euclides vindicatus) and the moment Gauss, Bolyai and Lobachevsky each walked through the door instead of proving it shut',
    'Census the hyperbolic world: through a point off a line INFINITELY many parallels (the two boundary parallels drawn true to scale in the disk), triangle angle sums BELOW two right angles, the defect growing with area',
    'Compute real Poincaré-disk distances with the machine cosh d = 1 + 2|z−w|²/((1−|z|²)(1−|w|²)): the pinned witnesses ln 3 ≈ 1.0986123, ln 19 ≈ 2.9444390, arccosh 1.5 ≈ 0.9624237, arccosh 2.62 ≈ 1.6177339',
    'Census the elliptic world: no parallels at all (great circles always meet), angle sums ABOVE two right angles, and the Girard excess machine E = A/R² verified on the octant (E = π/2, area π/2 on R = 1, 2π on R = 2)',
    'Explain how a model of the hyperbolic axioms inside the Euclidean disk CLOSES the two-thousand-year hunt: the fifth postulate is independent — never provable from the other four — with consistency stated model-relative',
    'Name the history honestly: Gauss’s private decades, the Hanover geodesy that was too insensitive to decide, Bolyai’s 26-page Appendix (1832), Lobachevsky’s Kazan Messenger paper (1829) and Berlin summary (1840), Beltrami’s and Klein’s models (1868–71)',
    'Answer which-world exam questions at sight: angle-sum sign, parallel count, model recognition — and place the sphere’s geometry and 10.5’s solid-angle machinery on the family shelf',
  ],
  prerequisites: ['geo-parallel-lines-and-the-fifth-postulate', 'geo-cross-sections-and-solids-of-revolution', 'geo-half-angle-and-solid-angle-at-the-vertex'],
  sources: ['geo-ch11-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening — deny the fifth postulate                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The door that swings both ways' },
    {
      kind: 'para',
      text: 'For two thousand years the fifth postulate sat at the back of Euclid’s class like a suspicious relative. The first four postulates are short, punchy, believable — draw the segment, extend the line, swing the circle, call the right angles equal. The fifth is a paragraph: it has to spell out a whole scenario about two lines and a transversal and a sum of interior angles falling short of two right angles, and only then promise that the lines meet on that side. Generations of geometers read it and felt the same itch: this cannot be a POSTULATE, it must be a theorem in disguise — something the first four postulates already force, if only someone found the clever construction. Euclid himself seems to have shared the embarrassment: he avoided the fifth postulate for the first twenty-eight propositions of Book I, and only where forced — the parallel theory of Propositions 29 onward — did he finally call it in. The delay was a confession: everything before it is built on the first four postulates alone, and everything after it inherits the fifth.',
    },
    {
      kind: 'para',
      text: 'So the hunt began, and it was one of the longest sustained projects in the history of mathematics. Ibn al-Haytham in the eleventh century tried proofs through quadrilaterals; Omar Khayyám in the twelfth refined the same figure; Nasīr al-Dīn al-Tūsī in the thirteenth pushed it further; their work travelled to Europe and set up the Renaissance attempts of Wallis and others. The common strategy was proof by contradiction: ASSUME something contrary to the fifth postulate — too many parallels, or none — and grind out consequences until something absurd appears. The most devoted hunter of all was the Jesuit Giovanni Girolamo Saccheri, whose Euclides ab omni naevo vindicatus (‘Euclid freed of every flaw’), published in 1733, the year of his death, organised the whole war plan into three hypotheses. Build a quadrilateral with two equal sides standing at right angles on a base (the figure we now call a Saccheri quadrilateral, after him). What can the two summit angles be? Right angles — Euclid’s world. Obtuse angles — a world with no parallels, where every line eventually meets. Acute angles — a world with too many parallels. Saccheri proved theorem after theorem inside each hypothesis, hunting for the contradiction.',
    },
    {
      kind: 'para',
      text: 'The obtuse hypothesis fell quickly — with the other postulates as they stood, the contradiction was genuine. But the acute hypothesis would not die. Saccheri proved, correctly and in order: the summit angles are acute or right; if they are right, the fifth postulate follows; the farther a line wanders from its mate, the closer two distant points on them approach each other; through a point off a line in the acute world there are infinitely many lines that never meet it. Each of these was a THEOREM of the honest geometry that results from denying the fifth — the geometry we now call hyperbolic — proved inside the enemy camp. Only at the last step, exhausted, did Saccheri declare that the acute hypothesis is ‘repugnant to the nature of the straight line’. That is not a contradiction; that is fatigue. He had walked deep into the new world and documented it, and then refused to believe his own map.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The door swings both ways',
      text: 'Deny the fifth postulate and NOTHING breaks — that is the discovery of this lesson, and it has two doors, not one. Replace ‘exactly one parallel’ with ‘infinitely many’ and you get the hyperbolic world: angle sums below two right angles, an expansive, saddle-curved plane. Replace it with ‘no parallels at all’ and you get the elliptic world: every pair of lines meeting, angle sums above two right angles, the closed curved world of the sphere’s great circles. Both are as consistent as Euclid’s own — and the proof of that claim, by building MODELS, is the intellectual climax of this whole chapter. The fifth postulate is not forced by the other four; it is a choice. Euclid’s choice is the one our rooms are built in; it is not the only coherent one.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) The hyperbolic door: too many parallels — the fan, the two boundary parallels, the angle-sum deficit, and the Poincaré disk where distances are computed and pinned.',
        '(ii) The elliptic door: no parallels — great circles always meet, the octant triangle with three right angles, and the Girard excess machine E = A/R² priced on spheres of radius 1 and 2.',
        '(iii) The models: the disk as a working model of the hyperbolic axioms — the two-thousand-year hunt closed by the independence proof, with the consistency ladder stated honestly.',
        '(iv) The family shelf: where hyperbolic and elliptic sit beside the sphere’s great circles of Lesson 10.3 and the solid angles of Lesson 10.5 — and what is honestly left to later courses.',
        '(v) The exam shape: which-world questions — angle-sum sign, parallel count, model recognition — drilled in the quiz and fifteen exercises.',
      ],
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Saccheri, 1733 — the man who proved too much',
      text: 'Saccheri’s Euclides vindicatus received its approvals in the summer of 1733; he died in Milan that October, two months after his masterwork appeared. The book proves theorems of hyperbolic geometry with complete care — theorems its author believed were steps toward a contradiction that was never there. The manuscript then slept for about a century and a half, until Beltrami’s generation rediscovered what the acute hypothesis really was. Saccheri is the tragic hero of this story: he did the hard, honest, exhausting work of DISCOVERY inside a framework whose conclusion he could not permit himself to keep.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the hyperbolic world                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The hyperbolic world: too many parallels, too little angle' },
    {
      kind: 'para',
      text: 'Take Euclid’s first four postulates and replace the fifth with its opposite in the ‘too many’ direction: through a point P not on a line ℓ, there are MANY lines through P that never meet ℓ — not just one. Nothing collapses. Theorems still prove, constructions still construct, lengths still measure; the geometry is simply different, and the differences are dramatic and measurable. The first difference is the parallel census itself. In the hyperbolic plane, the lines through P split into three families with respect to ℓ: some meet ℓ (a wide cone of directions); two special lines — the boundary parallels — approach ℓ forever without ever reaching it, pinching down to ℓ’s ideal points at infinity; and between those two lies a whole fan of lines that never meet ℓ at all, not even at infinity. The fan is not a technicality: it is INFINITELY many honest parallel lines through one point, where Euclid allows exactly one.',
    },
    {
      kind: 'figure',
      caption: 'The parallel fan, drawn true to scale in the Poincaré disk. The line ℓ is the horizontal diameter; P sits at the disk point (0, 0.55). The two amber boundary parallels are the only lines through P that creep toward ℓ’s ideal points (the endpoints of the diameter); between them run the dashed fan members — three are drawn of the infinitely many; and the red dashed line, outside the fan, is one of the lines that does meet ℓ, at the marked disk point −0.3820. Every arc is the exact arc of its geodesic circle, computed and verified by the engine.',
      svg: geo113B2('The hyperbolic parallel fan drawn true to scale in the Poincaré disk: the line l is the horizontal diameter, the point P at (0, 0.55), two amber boundary parallels reaching toward the ideal points of l, three dashed fan parallels between them that never meet l, and one red dashed line through P that does meet l at disk point minus 0.382', 'A unit circle with a horizontal diameter labelled l and its two ideal points; a red point P above the diameter; two solid amber arcs from P leaning toward the ideal points; three dashed violet arcs from P staying between the amber pair; one dashed red arc from P crossing the diameter at a marked point; captions name the hyperbolic parallel axiom and the geodesic circle equation x squared plus y squared plus D x minus 2.3681818 y plus 1 equals 0.'),
    },
    {
      kind: 'para',
      text: 'The second difference is the angle sum of a triangle. In the hyperbolic plane, every triangle’s angles add to LESS than two right angles — always, for every triangle, no exceptions. The shortfall has a name, the defect, and it is not a rounding error to be apologised for: it is a genuine measurement of the triangle’s size. Small triangles have tiny defects — a triangle you could draw on this page would differ from 180° by far less than the width of the pencil line, which is exactly why twenty centuries of surveyors never tripped over the truth. But as the triangle grows, the defect grows with it, without limit: a triangle covering more and more of the hyperbolic plane has an angle sum sinking further and further below 180°. In fact the defect IS the area (measured in radians, in the unit-curvature plane): the angle sum doesn’t just dip below 180° — it dips by exactly the amount of ground the triangle covers. That law, Gauss’s theorem, is the single most beautiful identity in this lesson: area measured in angles.',
    },
    {
      kind: 'para',
      text: 'To make all of this computable rather than merely sayable, we need a model — a concrete Euclidean object in which the hyperbolic axioms hold, where ‘line’, ‘distance’ and ‘angle’ have exact definitions we can calculate with. Our model is the Poincaré disk: the inside of the unit circle. Its points are the disk’s interior points. Its lines (geodesics) are of two kinds only: diameters of the boundary circle, and arcs of circles that meet the boundary at right angles. Its angles are honest — the model is conformal, meaning the hyperbolic angle between two curves equals the ordinary Euclidean angle you see drawn, which is why our figures can be trusted with a protractor. Its distances are the surprise: every point of the disk carries a stretch factor 2/(1 − r²), where r is the point’s Euclidean distance from the centre, and the distance between two points is the accumulated stretch along the geodesic joining them. At the centre the factor is 2; at r = 0.9 it is 20; as r approaches 1 it explodes — which is why the boundary circle is not part of the world at all: it is infinitely far from every interior point, the destination of every boundary parallel, never reached.',
    },
    {
      kind: 'figure',
      caption: 'What counts as straight in the Poincaré disk: geodesic 1 is the vertical diameter; geodesic 2 is the arch through the boundary points at 40° and 140°, the arc of the circle x² + y² − 3.1115637y + 1 = 0 — centre (0, 1.5557818), radius 1.1918292, orthogonal to the boundary (verified: centre distance² 2.4204570 = radius² + 1). The red squares at the landings are drawn from the true tangent directions: the arch meets the boundary at exactly 90°, on both sides. The boundary itself is drawn faint — it is the horizon of the world, not part of it.',
      svg: geo113B3('The Poincare disk with two geodesics drawn true to scale: a vertical diameter and an arch arc orthogonal to the boundary circle, landing at right angles at the boundary points at 40 and 140 degrees', 'A unit circle; a solid teal vertical diameter labelled geodesic one; a solid violet arch from boundary point at 40 degrees to boundary point at 140 degrees labelled geodesic two, with red right-angle marks at both landings; captions state the orthogonal circle equation, that the boundary is not part of the world, and that the model is conformal so drawn angles are hyperbolic angles.'),
    },
    {
      kind: 'derivation',
      title: 'The disk distance machine, derived and pinned',
      statement: 'Claim: in the Poincaré disk, the hyperbolic distance d between points z and w satisfies $\\cosh d = 1 + \\tfrac{2\\lvert z-w\\rvert^{2}}{(1-\\lvert z\\rvert^{2})(1-\\lvert w\\rvert^{2})}$. We derive it on the radius lane (one point at the centre), pin the witnesses, and verify the machine’s internal consistency.',
      steps: [
        {
          label: 'The origin lane, from the stretch factor',
          formula: 'd(O, \\rho) = \\ln\\!\\tfrac{1+\\rho}{1-\\rho} = 2\\,\\mathrm{artanh}\\,\\rho',
          explanation: 'Along a radius, the stretch factor 2/(1 − r²) accumulates: integrating it from 0 to ρ (Elementary Calculus will own the integral; here we take the standard result and VERIFY it) gives the logarithm of the cross-ratio (1+ρ)/(1−ρ). The machine 2·artanh(ρ) is the same number, since artanh ρ = ½ln((1+ρ)/(1−ρ)).',
        },
        {
          label: 'Take the hyperbolic cosine of the origin lane',
          formula: '\\cosh d = \\tfrac{e^{d}+e^{-d}}{2} = \\tfrac{1+\\rho^{2}}{1-\\rho^{2}} = 1 + \\tfrac{2\\rho^{2}}{1-\\rho^{2}}',
          explanation: 'With d = ln((1+ρ)/(1−ρ)) we have e^d = (1+ρ)/(1−ρ) and e^−d = (1−ρ)/(1+ρ); their average is ((1+ρ)² + (1−ρ)²)/(1−ρ²) = (2 + 2ρ²)/(1−ρ²) = (1+ρ²)/(1−ρ²) = 1 + 2ρ²/(1−ρ²). The origin lane is exactly the full machine with |z| = 0 — a genuine special case of the formula, not a separate rule.',
        },
        {
          label: 'Pin witness 1: the pair (O, 0.5)',
          formula: '\\cosh d = 1 + \\tfrac{2 \\cdot 0.25}{0.75} = \\tfrac{5}{3}, \\quad d = \\mathrm{arccosh}\\tfrac{5}{3} = \\ln 3 = 1.0986123',
          explanation: 'For w = 0.5: |z−w|² = 0.25 and (1−0)(1−0.25) = 0.75, so cosh d = 1 + 0.5/0.75 = 5/3 exactly. Inverting: arccosh(5/3) = ln(5/3 + 4/3) = ln 3 — and indeed 2·artanh(0.5) = ln 3. Both forms agree to all digits: 1.0986123.',
        },
        {
          label: 'Pin witness 2: the pair (O, 0.9)',
          formula: '\\cosh d = 1 + \\tfrac{2 \\cdot 0.81}{0.19} = \\tfrac{181}{19}, \\quad d = \\ln 19 = 2.9444390',
          explanation: 'For w = 0.9: (1−0.81) = 0.19, so cosh d = 1 + 1.62/0.19 = 1 + 162/19 = 181/19 = 9.5263158 — which is exactly (19 + 1/19)/2, the hyperbolic cosine of ln 19. And 2·artanh(0.9) = ln(19) again. Euclidean 0.9 looks close to the rim; hyperbolic 2.9444390 is nearly three times the whole walk to 0.5.',
        },
        {
          label: 'The decimal register: cosh d = 1.5 and 2.62',
          formula: '\\rho = \\tfrac{1}{\\sqrt{5}} = 0.4472136,\\; d = 0.9624237; \\qquad \\rho = \\tfrac{9}{\\sqrt{181}} = 0.6689647,\\; d = 1.6177339',
          explanation: 'Solving 2ρ²/(1−ρ²) = 0.5 gives ρ² = 1/5 — the point at 1/√5 sits at hyperbolic distance exactly arccosh 1.5 = 0.9624237 from the centre. Solving 2ρ²/(1−ρ²) = 1.62 gives ρ² = 81/181 — the point 9/√181 costs exactly arccosh 2.62 = 1.6177339. The engine checks both cosh values to machine precision.',
        },
        {
          label: 'The machine is honest about additivity',
          formula: '\\ln 3 + \\ln\\tfrac{19}{3} = \\ln 19',
          explanation: 'Walking O → 0.5 → 0.9 along the diameter must give the same distance as walking O → 0.9 directly: ln 3 + ln(19/3) = ln 19, checked numerically: 1.0986123 + 1.8458267 = 2.9444390. A distance function that failed this test would not be a distance at all.',
        },
      ],
      result: 'cosh d = 1 + 2|z−w|²/((1−|z|²)(1−|w|²)); witnesses pinned: d(O,0.5) = arccosh(5/3) = ln 3 = 1.0986123; d(O,0.9) = arccosh(181/19) = ln 19 = 2.9444390; the decimal register arccosh 1.5 = 0.9624237 at ρ = 1/√5 and arccosh 2.62 = 1.6177339 at ρ = 9/√181; additivity verified.',
    },
    {
      kind: 'equation',
      latex: '\\cosh d = 1 + \\tfrac{2\\,\\lvert z-w\\rvert^{2}}{(1-\\lvert z\\rvert^{2})(1-\\lvert w\\rvert^{2})} \\tag{11.5}',
      note: 'the Poincaré disk distance machine — the Euclidean separation |z−w| is priced through the stretch factors (1−|z|²), (1−|w|²) of both endpoints; on the origin lane it collapses to 1 + 2ρ²/(1−ρ²), the hyperbolic cosine of ln((1+ρ)/(1−ρ))',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Poincaré disk (the model we compute in)',
      text: 'POINTS: the interior of the unit circle. LINES: the diameters, and the arcs of circles meeting the boundary at right angles (both kinds verified orthogonal by the engine). ANGLES: ordinary Euclidean angles as drawn — the model is conformal, so every angle mark in our figures is the true hyperbolic angle. DISTANCES: by Equation (11.5) — each point r from the centre carries the stretch 2/(1−r²), so equal Euclidean steps cost exponentially more near the rim, and the boundary sits at infinite distance from every interior point. The disk is not a picture OF hyperbolic geometry; it IS hyperbolic geometry, translated into Euclidean ink — that is what a model means.',
    },
    {
      kind: 'table',
      caption: 'The disk distance census — the four pinned witness pairs on the origin lane, each cell recomputed by the engine to full double precision. The last two rows are the decimal register: ρ chosen so that cosh d comes out exactly 1.5 and 2.62.',
      head: ['pair (O, ρ)', '|z−w|²', '(1−|z|²)(1−|w|²)', 'cosh d', 'd (hyperbolic)'],
      rows: [
        ['(O, 0.4472136 = 1/√5)', '0.2', '0.8', '1.5', 'arccosh 1.5 = 0.9624237'],
        ['(O, 0.5)', '0.25', '0.75', '5/3 = 1.6666667', 'arccosh(5/3) = ln 3 = 1.0986123'],
        ['(O, 0.6689647 = 9/√181)', '81/181', '100/181', '2.62', 'arccosh 2.62 = 1.6177339'],
        ['(O, 0.9)', '0.81', '0.19', '181/19 = 9.5263158', 'arccosh(181/19) = ln 19 = 2.9444390'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The disk distance census along one radius, true to scale at 175 px per Euclidean unit. The four orange ticks sit at the pinned witnesses 1/√5 = 0.4472136, 0.5, 9/√181 = 0.6689647 and 0.9, each carrying its computed hyperbolic price: 0.9624237, 1.0986123, 1.6177339 and 2.9444390. The teal ruler below is the Euclidean lie — equal steps — against which the disk’s true pricing shows its stretch: the step from 0.5 to 0.9 costs more than double the entire walk from O to 0.5.',
      svg: geo113B4('The disk distance census along a radius: four witness ticks at 0.4472136, 0.5, 0.6689647 and 0.9 with computed hyperbolic distances 0.9624237, 1.0986123, 1.6177339 and 2.9444390, and a Euclidean ruler strip below for contrast', 'A unit circle with a horizontal radius; four orange tick marks on the right radius with leader lines to their distance labels above and below, each with its cosh value in teal; a teal Euclidean ruler with equal steps below; captions give the distance machine and the additivity check ln 3 plus ln of 19/3 equals ln 19.'),
    },
    {
      kind: 'para',
      text: 'Now put the whole census together in one computed triangle — the witness triangle of this lesson. Take the three disk points O = (0, 0), B = (0.5, 0) and C = (0, 0.5). The sides OB and OC are diameters, so the angle at O is 90° exactly — the model is conformal, and the drawn right angle is the hyperbolic truth. The third side is the arc of the circle x² + y² − 2.5x − 2.5y + 1 = 0 (centre (1.25, 1.25), radius √2.125 — the engine checks orthogonality: centre distance² = 3.125 = 2.125 + 1). The sides price beautifully: OB = OC = ln 3 = 1.0986123 each, and BC = arccosh(25/9) = 1.6806998. The base angles come out of the hyperbolic law of cosines as arccos(5/√34) = arctan(3/5) = 30.9637565° each — the tangent form is exact, since 5² + 3²·(2/3)²… but skip the algebra and trust the two independent computations agreeing. The sum: 90° + 30.9637565° + 30.9637565° = 151.9275131° — comfortably below 180°, with defect 28.0724869° = arctan(8/15) = 0.4899573 radians.',
    },
    {
      kind: 'para',
      text: 'And here the defect law earns its keep: that 0.4899573 is not just a deficit — it is the triangle’s AREA, in the unit-curvature disk. We did not take it on faith. Our own engine integrates the disk’s area rule — the area element 4/(1−x²−y²)² of Equation (11.5)’s stretch factor, squared — over the exact geodesic-bounded region (the arc of the 2.5-2.5 circle between B and C, computed point by point), with a 256-panel Simpson pass in each direction. The result: 0.4899573 — the defect, to all printed digits. Small triangles, small defect; this witness triangle covers a visible chunk of the disk and shows it: the angle sum sank by exactly its ground. The same engine, pointed at the limit triangle with all three vertices on the boundary (the ideal triangle), would find angles 0° + 0° + 0° and area π — the whole defect budget spent, the largest triangle the hyperbolic plane can host. Defect is area: remember that identity, because the elliptic door is about to hand you its mirror twin.',
    },
    {
      kind: 'figure',
      caption: 'The angle-sum census — one question, three doors, each panel drawn true to scale. Left: Euclid’s door, an exact equilateral triangle (side 120 px, height 120·√3/2 = 103.9 px), sum 180° exactly. Centre: the hyperbolic door — the witness triangle O, (0.5, 0), (0, 0.5) in the unit disk, with its computed third side, angles 90° + 30.96° + 30.96° and sum 151.9275131°. Right: the elliptic door — the octant seen from the pole, a quarter disc whose three angles all read a true 90°, sum 270° exactly. The census line beneath is the exam’s favourite one-liner.',
      svg: geo113B1('Three-panel plate of the angle-sum census: an exact equilateral triangle with sum 180 degrees; the hyperbolic witness triangle in the unit disk with angles 90, 30.96 and 30.96 degrees summing 151.9275131 degrees; and the elliptic octant quarter disc with three right angles summing 270 degrees', 'Left panel: a shaded equilateral triangle with orange 60 degree marks at all corners. Centre panel: the unit disk with the witness triangle, its third side an orthogonal arc, a red right angle at the centre and the two base angles labelled 30.96 degrees. Right panel: a quarter-disc sector with red right-angle marks at all three corners. A census band below compares the three angle sums.'),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: '“Parallel” means three different counts — never mix worlds',
      text: 'The exam’s sharpest trap in this topic is answering with the WRONG world’s census. Euclid: through P off ℓ, exactly ONE parallel. Hyperbolic: INFINITELY many — a fan bounded by two boundary parallels. Elliptic: NONE — every line through P meets ℓ, because lines are great circles and any two great circles intersect. A question that says ‘the angle sum of a triangle is less than two right angles’ has already told you it is the hyperbolic world; one that says ‘every two lines meet’ has announced the elliptic. Read the census clue before reaching for any number: the parallel count and the angle-sum sign always travel together, and the pair (infinitely many, below 180°), (exactly one, exactly 180°), (none, above 180°) are the three fingerprints you match against. There is no world with ‘two parallels’ and none with angle sum above 180° but some parallels — the fingerprints are the worlds.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the elliptic door                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The elliptic door: no parallels, too much angle' },
    {
      kind: 'para',
      text: 'Now push the fifth postulate the other way: through a point P not on a line ℓ, there are NO lines through P parallel to ℓ — every line through P must eventually meet ℓ. To modern eyes this hypothesis looks absurd; to Saccheri it looked absurd enough to dispose of in a few pages. Yet the world it describes is one you have lived on all your life. Walk out your door and travel what your senses call a straight line — keep walking, forever, past horizon after horizon — and your path is a great circle of the Earth, the shape Lesson 10.3 gave us as the sphere’s most honest cut: the section by a plane through the centre. Two travellers heading ‘straight’ north from distant ports, convinced their paths can never cross because both aim at the pole, meet at the pole. On the sphere, the great circles are the straight lines, and ANY two great circles meet — the equator and a meridian meet at two antipodal points; two meridians meet at both poles. There are no parallel great circles at all. (The honest fine print: on the raw sphere two lines can meet twice — at antipodal points; the strict elliptic plane identifies antipodes so every meeting is a single point. For every census in this lesson the distinction is invisible: the meeting happens either way.)',
    },
    {
      kind: 'para',
      text: 'With the lines settled, the angle sum follows, and it goes the other way from hyperbolic’s. The cleanest witness in all of geometry is the octant triangle: pick three points on the sphere — the north pole, and two points a quarter of the way around the equator from each other — and join them by great-circle arcs. Each side is a quarter of a great circle; each pair of sides meets at a right angle: the equator meets every meridian at 90° (Lesson 10.3’s cross-section geometry, now doing double duty), and the two meridians meet at the pole at 90° because the longitudes differ by a quarter turn. So the octant triangle has THREE right angles: its angle sum is 270°, exceeding two right angles by 90° — and the excess, like the hyperbolic defect, measures the ground: on the unit sphere the octant’s area is π/2 ≈ 1.5707963, which is 0.4899573’s mirror twin, π/2. Note the pleasing bookkeeping: the octant covers exactly one eighth of the sphere, and 4π/8 = π/2 — the face census of Lesson 10.4 and the excess census of this lesson agree without being told about each other.',
    },
    {
      kind: 'figure',
      caption: 'The octant triangle, drawn true to scale in two views. Left: the sphere seen from directly above the pole — the octant is a quarter disc, bounded by two meridian radii and the equator arc, and all three of its angles read a true 90°, marked in red. Right: the same octant in three-quarter orthographic view along the space diagonal (1,1,1)/√3 — the three quarter-circle sides sampled and projected point by point, vertices A, B and N marked. One triangle, three right angles, excess E = 270° − 180° = 90° = π/2 rad, area πR²/2 = one eighth of the sphere.',
      svg: geo113B5('The octant triangle on the sphere in two true-to-scale views: from the pole, where it appears as a quarter disc with three true right angles, and in three-quarter orthographic projection with the three quarter-circle sides drawn and vertices A, B and N marked', 'Left: a circle with a shaded quarter-disc sector between two radii and the arc, red right-angle marks at the centre, the east rim point and the north rim point, labelled N for the pole, with area one eighth of the sphere and excess 90 degrees noted. Right: a sphere outline with the equator ellipse faint and the octant sides drawn as solid arcs between three red vertices, captioned with Girard’s excess machine.'),
    },
    {
      kind: 'derivation',
      title: 'The excess machine, derived on the octant and scaled to every sphere',
      statement: 'Claim (Girard’s machine): a spherical triangle with angles A, B, C on a sphere of radius R has spherical excess E = A + B + C − π and area $\\text{area} = E\\,R^{2}$; equivalently the excess is the ratio E = area/R². We derive it on the octant, where everything can be counted, and then scale it.',
      steps: [
        {
          label: 'Count the octant by symmetry',
          formula: '\\text{area}_{\\text{octant}} = \\tfrac{1}{8} \\cdot 4\\pi R^{2} = \\tfrac{\\pi R^{2}}{2}',
          explanation: 'The three coordinate planes through the centre slice the sphere into 8 congruent wedge-octants (each plane is a mirror; the eight pieces are related by the sign flips of the axes — the same census Lesson 10.4 ran on hemispheres). So one octant owns exactly one eighth of the skin: 4πR²/8 = πR²/2. On the unit sphere: π/2 ≈ 1.5707963.',
        },
        {
          label: 'Read the octant’s angles',
          formula: 'A + B + C = 90^{\\circ} + 90^{\\circ} + 90^{\\circ} = 270^{\\circ}',
          explanation: 'Each side is a quarter great circle; each corner is the meeting of two great circles at a quarter-turn: equator–meridian meetings are right angles by the through-centre cross-section geometry (the meridian plane stands perpendicular to the equatorial plane), and the two meridians meet at the pole at the longitude gap, a quarter turn. Three right angles, no approximations.',
        },
        {
          label: 'Equate and solve for the machine',
          formula: 'E = \\tfrac{\\text{area}}{R^{2}} = \\tfrac{\\pi R^{2}/2}{R^{2}} = \\tfrac{\\pi}{2} \\;\\; (\\text{radius-free})',
          explanation: 'The excess, 270° − 180° = 90° = π/2 rad, equals area/R² on the octant — and the R² cancels: the same triangle’s excess is π/2 on EVERY sphere. That radius-freeness is why the excess deserves to be called an ANGLE: it is the triangle’s solid angle at the sphere’s centre, priced in steradians exactly as Lesson 10.5 priced cones — the octant’s patch owns π/2 sr, one eighth of the 4π sky.',
        },
        {
          label: 'Read the machine forwards and backwards',
          formula: '\\text{area} = E\\,R^{2} \\quad\\text{and}\\quad E = \\tfrac{\\text{area}}{R^{2}}',
          explanation: 'Girard’s theorem (1610s-era, with Harriot’s earlier unpublished proof) states it in full generality: excess E = A + B + C − π, area = E·R². On the octant both directions check: E·R² = (π/2)R² = πR²/2 ✓ — the same eighth-of-the-sphere area by two independent routes, on every R.',
        },
        {
          label: 'The scaling census: same triangle, bigger sphere',
          formula: 'R = 1: \\; \\tfrac{\\pi}{2} = 1.5707963; \\quad R = 2: \\; \\tfrac{\\pi}{2} \\cdot 4 = 2\\pi = 6.2831853',
          explanation: 'Keep the SAME angles — angles are intrinsic; the triangle does not know how big its sphere is. So E stays π/2, and the area follows the sphere: on R = 2 the area is (π/2)·4 = 2π ≈ 6.2831853 — QUADRUPLED, because every patch of a doubled sphere carries four times the skin (the same square law Lesson 10.4 ran on full spheres). The census continues: on R = 3 the area is 9π/2 ≈ 14.1371669 — ratios exactly 1 : 4 : 9.',
        },
        {
          label: 'The honest 60-60-60 computation',
          formula: '\\cos A = \\tfrac{\\cos a}{1+\\cos a}: \\; A = 60^{\\circ} \\Rightarrow \\cos a = 1 \\Rightarrow a = 0',
          explanation: 'Folklore says ‘an equilateral spherical triangle has angles bigger than 60°’ — compute, don’t recite. The equilateral case of the spherical law of cosines gives cos A = cos a/(1 + cos a). Demanding A = 60° forces cos a = 1: side zero — the triangle COLLAPSES to a point; the sphere cannot host a 60-60-60 at positive size. The octant (a = 90° gives A = 90° exactly) is the clean witness. At the greedy end, A = 150° forces cos a = 3 − 2√3 = −0.4641016, side a = 117.6520956°, excess 3π/2 rad, area 4.7123890 on the unit sphere — three quarters of a hemisphere, the biggest equilateral triangle we will price.',
        },
      ],
      result: 'Girard’s machine: E = A + B + C − π = area/R², radius-free; octant witness E = π/2, area π/2 on R = 1, 2π on R = 2 (×4), 9π/2 on R = 3 (×9); the 60-60-60 spherical triangle is degenerate (sides 0) — the octant is the honest clean witness, and 150° equilateral angles cost side 117.6520956°.',
    },
    {
      kind: 'equation',
      latex: 'E = A + B + C - \\pi = \\tfrac{\\text{area}}{R^{2}} \\tag{11.6}',
      note: 'the excess machine (Girard) — the spherical excess E is both an angle sum over two right angles and a ratio of areas; read forwards it prices the angle sum from the ground, read backwards it prices the ground from the angle sum; on the unit sphere the excess IS the area, numerically',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Girard’s theorem — and its steradian twin',
      text: 'A spherical triangle with angles A, B, C (radians) on a sphere of radius R has area (A + B + C − π)R². Two readings, one machine. Reading 1 (this lesson): the excess E = A + B + C − π measures how far the angle sum climbs past two right angles, and the area is E·R². Reading 2 (Lesson 10.5’s lens): E is exactly the solid angle the triangle subtends at the sphere’s centre, in steradians — the machine E = A/R² IS the steradian definition ω = A/r² wearing a triangle. The whole spherical excess of a triangle is a patch of sky seen from the middle; the octant sees π/2 sr, one eighth of the 4π sky. When a later course hands you flux and luminosity, this same ratio will be waiting again — geometry’s machines are few and reappear.',
    },
    {
      kind: 'table',
      caption: 'The excess scaling census — the octant triangle (the same three right angles, hence the same intrinsic excess) priced on spheres of growing radius. The excess never moves; the area follows the sphere’s square law; the share stays one eighth.',
      head: ['sphere radius', 'angle sum', 'excess E', 'area = E·R²', 'share of the sphere'],
      rows: [
        ['R = 1', '270°', 'π/2 = 1.5707963 rad', 'π/2 = 1.5707963', '1/8'],
        ['R = 2', '270°', 'π/2 = 1.5707963 rad', '2π = 6.2831853', '1/8'],
        ['R = 3', '270°', 'π/2 = 1.5707963 rad', '9π/2 = 14.1371669', '1/8'],
        ['any R', '270°', 'π/2 — intrinsic', 'πR²/2 — the square law', '1/8'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The scaling census, drawn to a common scale: the same octant triangle on the sphere of radius 1 (left, screen radius 64 px) and radius 2 (right, screen radius 128 px — exactly double). The angles are identical — 90° at all three corners, the red marks confirm — because angles are intrinsic; the excess E = π/2 on both; the area quadruples from π/2 ≈ 1.5707963 to 2π ≈ 6.2831853, the square law of Lesson 10.4 operating triangle by triangle.',
      svg: geo113B6('The excess scaling census: the same octant triangle with identical right angles drawn on a sphere of radius 1 and a sphere of radius 2, areas pi over 2 and 2 pi, excess pi over 2 on both', 'Two sphere outlines to a common scale, each with a shaded quarter-disc octant sector and red right-angle marks; the left labelled R equals 1 with area pi over 2, the right labelled R equals 2 with area 2 pi and the note that the area quadrupled while the angles and the excess stayed the same; a census band below states area equals E times R squared.'),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two traps on the elliptic side',
      text: 'Trap 1: confusing the excess with the angle sum. The excess is the OVERSHOOT — sum minus 180° — not the sum itself. The octant’s sum is 270°; its excess is 90°; its area (unit sphere) is π/2, not 270 anything. When a question says ‘excess’, subtract first. Trap 2: the doubling error. Doubling the sphere’s radius does NOT double the octant’s area — it QUADRUPLES it (area = E·R², and R² jumped by 4), while the ANGLES and the excess stay put. The same trap in reverse: a bigger sphere does not dilute the angle sum — the angles are intrinsic and E = π/2 on every sphere; only the ground under them grows. And keep Girard’s machine fed in radians: 90° of excess is π/2 rad — feeding 90 into a radian-slotting formula would return a nonsense nine times too big.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the models = the independence proof                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The models close the two-thousand-year hunt' },
    {
      kind: 'para',
      text: 'Everything in Section 2’s disk was drawn and priced in ordinary Euclidean ink: circles, right angles, logarithms of ratios. That is the whole point. The Poincaré disk is a MODEL — a complete translation dictionary from hyperbolic vocabulary to Euclidean objects. ‘Point’ translates to: interior point of the unit circle. ‘Line’ translates to: diameter or orthogonal arc. ‘Angle’ translates to: the ordinary angle as drawn. ‘Between’ translates to: along the arc. Under this dictionary, every one of the first four postulates holds — two translated points determine a translated line (with two exceptions on a diameter, where the dictionary’s fine print is managed exactly as Euclid manages it); translated segments extend; translated circles swing; translated right angles are equal. And the fifth postulate FAILS: through the translated point P and off the translated line ℓ run the infinitely many fan members of Figure B2. The dictionary turns one consistent body of mathematics (Euclid’s, with circles and numbers) into a second one — without borrowing anything new from anywhere.',
    },
    {
      kind: 'para',
      text: 'Now run the argument that closes the hunt — the independence proof, three sentences long. Suppose, per impossibile, that some geometer found a proof of the fifth postulate from the first four: a chain of deductions starting only from postulates one to four. Every step of that chain would have to hold in ANY world where postulates one to four hold — that is what a proof means; it cannot distinguish between worlds that agree on all its assumptions. But the Poincaré disk is such a world, and in it the fifth postulate is FALSE: the fan exists. So the supposed proof would prove a true statement false — an impossibility. Conclusion: no such proof exists, none CAN exist; the fifth postulate is independent of the other four. Saccheri’s failure was not a failure of ingenuity; it was the discovery, arriving a century early in a costume he could not wear, that the quarry was never there. Two thousand years of hunters were chasing a theorem that is not a theorem.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Independence — the fifth postulate is a choice',
      text: '‘Independent’ is a precise status, not a polite word for ‘stuck’. A statement is independent of an axiom set when neither it nor its negation can be proved from the set. The disk model proves exactly this for the fifth postulate: it is a world satisfying the other four where the fifth is false, so the fifth is not provable; and Euclid’s own two millennia of correct geometry is a world where it is true, so its negation is not provable either. Both doors stand — the choice between them is not forced by logic. (The elliptic side needs one honest asterisk: the raw sphere satisfies the postulates with small amendments — its ‘lines’ are great circles and meet twice, at antipodes — so the sphere shows the angle-sum law can climb above 180° while geometry stays coherent, but the polished no-parallels axiom set is the elliptic plane, the sphere with antipodes glued. The hyperbolic independence argument is the clean, complete one, and it suffices to close the hunt.)',
    },
    {
      kind: 'para',
      text: 'One more honesty note, because a careful reader deserves it: what exactly did the model prove? Not that hyperbolic geometry is consistent in some absolute, from-nothing sense — nobody has ever delivered that for any serious theory, and the lesson will not pretend otherwise. What it proved is RELATIVE consistency: IF Euclidean geometry is free of contradiction, THEN hyperbolic geometry is too — because a contradiction in the disk world would be a genuine contradiction about circles and numbers inside Euclidean geometry itself. The two geometries stand or fall together; accepting one buys the other. This is the consistency ladder, and it is honest about its bottom rung: Euclidean geometry’s own consistency is modelled in its turn inside arithmetic, and there the ladder rests — on the axioms of number, believed because they have never failed, not because they are self-proving. Beltrami opened this ladder in 1868; Hilbert spent his career climbing it; the rungs below Euclid belong to later courses. What this lesson owns is the first big step: the two doors are as good as each other.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Gauss’s Hanover survey — history, honestly told',
      text: 'Gauss — who had reached the non-Euclidean door privately decades before the others, and who coined the very term ‘non-Euclidean geometry’ — was also the age’s greatest practical geodesist. From 1818 onward he carried out the survey of the Kingdom of Hanover, inventing the heliotrope in 1821 to bounce sunlight off distant hilltop stations and measure triangles hundreds of kilometres wide. The romantic story says he measured a great triangle between three peaks to test whether the angle sum exceeds 180°. The honest account: the test could not possibly decide. A triangle the size of a whole country, on a sphere the size of the Earth, carries a spherical excess of the order of a few seconds of arc — Lesson 10.4’s own numbers show it (a triangle of area 393 km² carries an excess near one arc-second) — far below the sensitivity of any instrument of the day. The survey was magnificent, and it decided nothing about the postulate; Gauss knew that, and never claimed a measurement. History remembered the wish; the record keeps the honesty: geometry’s door was opened by PROOF and MODELS, not by instruments.',
    },
    {
      kind: 'figure',
      caption: 'The timeline of the door: 1733, Saccheri publishes the hunt’s greatest near-miss; 1795, the young Gauss arrives at Göttingen and the private decades begin (he would later date his own work on the new geometry to some thirty-five years before 1832); 1829, Lobachevsky prints the first published non-Euclidean geometry in the Kazan Messenger; 1832, Bolyai’s 26-page Appendix, ‘the Science Absolute of Space’, appears with his father’s Tentamen; 1840, Lobachevsky’s Berlin summary gives the outside world its first real look; 1868–71, Beltrami’s pseudosphere and Klein’s projective models close the hunt — the geometry is consistent if Euclid’s is, and the fifth postulate is unprovable.',
      svg: geo113B7('The Gauss-Bolyai-Lobachevsky timeline band from 1733 to 1871: Saccheri 1733, Gauss 1795, Lobachevsky 1829, Bolyai 1832, Lobachevsky 1840, and the Beltrami and Klein models 1868 to 1871, each event on a dated tick with a short caption', 'A horizontal timeline with six ticks and alternating captions above and below: the hunt peaks with Saccheri’s book in 1733; Gauss’s private decades begin around 1795 at Göttingen; Lobachevsky publishes in Kazan in 1829; Bolyai’s Appendix appears in 1832; Lobachevsky’s Berlin summary follows in 1840; Beltrami and Klein close the hunt with models between 1868 and 1871.'),
    },
    {
      kind: 'para',
      text: 'Walk the band once, slowly. Saccheri (1733) proves the new world’s theorems and dies believing he has buried them. Gauss (working privately from his student years; his 1824 letter to Taurinus and his 1832 reply to Farkas Bolyai show how deep the work ran) reaches the same door, opens it, and keeps it shut — not from fear of the Church but from fear of the howl of the Kantians, as his letters confess. Lobachevsky (1829, Kazan Messenger; then the 1840 Berlin summary) walks out first in public and takes the ridicule for it — the ‘Copernicus of geometry’, some called him, meaning it half as an insult. Bolyai (1832) — a Hungarian cavalry officer, twenty-six pages that his father appended to a two-volume textbook — walks out independently, is devastated by Gauss’s letter (‘to praise it would be to praise myself’), and publishes almost nothing again. And then the third act, the one nobody alive in 1832 expected: Beltrami (1868) builds the first models, Klein (1871) builds the projective ones and names the worlds — hyperbolic, elliptic, parabolic — and the door locks open. The chapter’s title concept, the Gauss–Bolyai–Lobachevsky triangle of independent discovery, is one of the great triples of mathematics: three men, three countries, one honest answer.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the family shelf                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Where the family lives on the shelf' },
    {
      kind: 'para',
      text: 'The new worlds are not exiles; they are the chapter’s own family seen from a new angle. The sphere you sliced in Lesson 10.3 IS the elliptic world’s home: every plane through the centre cuts a great circle (that chapter’s most symmetric solid), the great circles are the elliptic lines, and the octant triangle of this lesson is exactly one of those through-centre cross-section wedges grown up and given angles to wear. When Lesson 10.3 said the sphere is the most symmetric of the solids — every central plane giving the same great-circle census — it was quietly announcing that the sphere carries a complete geometry on its skin: distances along great-circle arcs, angles at their crossings, triangles with their angle sums above 180°. Nothing new needed importing; the door was already in the wall.',
    },
    {
      kind: 'para',
      text: 'And the solid-angle machinery of Lesson 10.5 turns out to be the same machine as Equation (11.6), one more time. The steradian definition was ω = A/r²: the cap a cone cuts on the sphere about its apex, divided by the radius squared. Girard’s excess is E = A/R²: the triangle’s area on the sphere about its centre, divided by the radius squared. One ratio, two costumes: the spherical excess of a triangle IS the solid angle it subtends at the centre — a patch of sky priced from the inside. The census numbers line up without being introduced: the full sky 4π sr = 4π of excess spread over the whole sphere; a hemisphere 2π; the octant’s triangle π/2 — one eighth of the sky, exactly the octant’s share of the skin. When physics later asks you for luminosity and flux per steradian, both costumes will be hanging there.',
    },
    {
      kind: 'table',
      caption: 'The family shelf — where each world’s census lives, and which lesson of this book already owns its tools.',
      head: ['world', 'lines are', 'parallels through P', 'triangle angle sum', 'area law', 'owned by'],
      rows: [
        ['Euclidean plane', 'straight lines', 'exactly one', 'exactly 180°', 'base × height / 2', 'Chapters 1–9'],
        ['hyperbolic plane', 'geodesics (disk: diameters + orthogonal arcs)', 'infinitely many', 'below 180° (defect = area)', 'defect (rad) × R²', 'this lesson, priced in the disk'],
        ['elliptic plane / sphere', 'great circles', 'none', 'above 180° (excess = area/R²)', 'excess × R²', 'this lesson on 10.3’s sphere'],
        ['solid angle (10.5)', 'cones at an apex', '—', '—', 'Ω = A/r² (the same ratio)', 'Lesson 10.5 — the excess in disguise'],
      ],
    },
    {
      kind: 'para',
      text: 'The honest flags, in one place. USED AND VERIFIED here: the disk distance machine and its four witnesses; the witness triangle’s angles, sides, defect and area (our own Simpson integration); the octant census and the 1 : 4 : 9 scaling. USED BUT OWNED ELSEWHERE: the hyperbolic law of cosines (the tool that returned the witness triangle’s base angles) and the general Girard theorem for triangles beyond the octant — both belong to the Trigonometry arc, where hyperbolic functions sinh and cosh get their own chapters, and the spherical law of cosines is derived rather than invoked. OWNED BY CALCULUS: the stretch-factor integral behind Equation (11.5)’s origin lane, the area element 4/(1−r²)², and the general Gauss–Bonnet theorem that makes ‘defect = area’ a theorem rather than an experiment — our numerics certify, the integral calculus will prove. A geometry course that pretends to own everything owns nothing; this one shows you the ledger.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape of this lesson' },
    {
      kind: 'para',
      text: 'No examiner asks you to deny a postulate gracefully; they ask costumed census questions, and every costume in this register is a which-world question wearing different clothes. The first costume is pure recognition: a single census fact — ‘angle sum 151.9275131°’, or ‘through P there are infinitely many parallels’, or ‘every two lines meet’ — and the world must be named and its other fingerprints supplied. The second is the disk distance: a radius ρ given, the machine cosh d = 1 + 2ρ²/(1−ρ²) priced, the arccosh taken — the four pinned witnesses of Table 1 are the whole answer key. The third is the excess machine: angles given (or the triangle named), excess computed, area = E·R² — the octant does most of the work. The fourth is the scaling trap: a radius doubles, and the exam wants to know whether you quadruple the area while leaving the angles — and the excess — exactly where they were. The fifth is model recognition: diameters plus orthogonal arcs name the Poincaré disk; great circles that always meet name the sphere; and ‘which postulate is being denied?’ is the question under all five costumes.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, with the witness numbers',
      text: '(1) Which world: sum below 180° → hyperbolic (defect = area); exactly 180° → Euclid; above 180° → elliptic (excess = area/R²). Parallel counts travel in lockstep: one, infinitely many, none. (2) Disk distances: ρ = 0.5 → cosh d = 5/3 → d = ln 3 = 1.0986123; ρ = 0.9 → cosh d = 9.5263158 → d = ln 19 = 2.9444390; ρ = 1/√5 = 0.4472136 → cosh d = 1.5 → d = 0.9624237; ρ = 9/√181 = 0.6689647 → cosh d = 2.62 → d = 1.6177339. (3) Excess: three right angles → sum 270° → E = π/2 → area π/2 on R = 1, 2π on R = 2, 9π/2 on R = 3. (4) Scaling: R doubles → area ×4, angles unchanged, E unchanged. (5) Models: diameters + orthogonal arcs = the Poincaré disk; great circles = the sphere; ‘the fifth is unprovable’ = the independence theorem. The recurring traps: answering a which-world question with the wrong world’s number; feeding degrees where radians are the food (90° of excess is π/2 rad); quoting the defect or excess when the SUM was asked. Run the witness check before trusting any keystroke: the machine at ρ = 0.5 must return ln 3 = 1.0986123 — if it doesn’t, the keystrokes are in the wrong world.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the disk distance walk, priced with the pinned witnesses',
      steps: [
        'Split the walk into the four pinned stages along the radius: O to 1/√5, O to 0.5, O to 9/√181, O to 0.9.',
        'Take stage 1: ρ = 1/√5 = 0.4472136, so ρ² = 0.2 and cosh d = 1 + 2·0.2/0.8 = 1.5 exactly.',
        'So d = arccosh(1.5) = 0.9624237 — a walk of nearly a unit hyperbolic measure for a Euclidean step of under half a radius.',
        'Now stage 2: ρ = 0.5, ρ² = 0.25, cosh d = 1 + 2·0.25/0.75 = 1 + 2/3 = 5/3.',
        'So d = arccosh(5/3) = ln 3 = 1.0986123 — and the arctanh form agrees: 2·artanh(0.5) = ln 3.',
        'Now stage 3: ρ = 9/√181 = 0.6689647, ρ² = 81/181, and cosh d = 1 + 2·(81/181)/(100/181) = 1 + 162/100 = 2.62.',
        'So d = arccosh(2.62) = 1.6177339 — halfway past two units, with a third of the rim still visibly ahead.',
        'Now stage 4: ρ = 0.9, ρ² = 0.81, cosh d = 1 + 1.62/0.19 = 1 + 162/19 = 181/19 = 9.5263158.',
        'So d = arccosh(181/19) = ln 19 = 2.9444390 — and the arctanh form agrees again: 2·artanh(0.9) = ln 19.',
        'Check the walk is a walk: additivity along the diameter — ln 3 + ln(19/3) = 1.0986123 + 1.8458267 = 2.9444390 = ln 19 ✓.',
        'Hence the census: the Euclidean radius walk 0.4472136 → 0.5 → 0.6689647 → 0.9 is priced 0.9624237, 1.0986123, 1.6177339, 2.9444390 — ratios 1 : 1.14 : 1.68 : 3.06 against the first stage, and the final leg 0.5 → 0.9 alone costs 1.8458267, more than the whole walk to 0.5.',
      ],
      answer: 'The four pinned distances: arccosh 1.5 = 0.9624237, arccosh(5/3) = ln 3 = 1.0986123, arccosh 2.62 = 1.6177339, arccosh(181/19) = ln 19 = 2.9444390, with additivity ln 3 + ln(19/3) = ln 19 verified.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the octant triangle’s excess census',
      steps: [
        'Take the octant triangle: the pole N and two equator points a quarter-turn apart, joined by great-circle arcs.',
        'Take the angles: equator meets meridian at 90° twice (the through-centre cross-sections stand perpendicular), and the meridians meet at N at 90° (a quarter-turn of longitude).',
        'So the angle sum is 90° + 90° + 90° = 270°, and the excess is E = 270° − 180° = 90° = π/2 rad.',
        'Take the area on R = 1: Girard’s machine gives area = E·R² = π/2 ≈ 1.5707963.',
        'Check it against the face census: the octant is one eighth of the sphere, and 4π/8 = π/2 — two routes, one number ✓.',
        'Now scale to R = 2: the angles are intrinsic, so the sum stays 270° and E stays π/2; the area is (π/2)·4 = 2π ≈ 6.2831853 — quadrupled.',
        'Continue the census on R = 3: area = (π/2)·9 = 9π/2 ≈ 14.1371669 — ratios exactly 1 : 4 : 9.',
        'Take the solid-angle reading (Lesson 10.5’s lens): the excess π/2 is also the patch’s solid angle at the centre — π/2 sr, one eighth of the 4π sky.',
        'Hence the census: same triangle, same angles, same excess π/2 on every sphere; the ground runs π/2, 2π, 9π/2 — the square law wearing a triangle.',
      ],
      answer: 'Sum 270°, excess E = π/2 rad; area π/2 ≈ 1.5707963 on R = 1 (one eighth of the sphere, cross-checked), 2π ≈ 6.2831853 on R = 2, 9π/2 ≈ 14.1371669 on R = 3; solid angle at the centre π/2 sr.',
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
