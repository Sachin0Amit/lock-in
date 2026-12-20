import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* COORDINATE GEOMETRY — chapter 1, lesson 1.3 (RUN 148, seat 148-c)   */
/* "The Centres of a Triangle in Coordinates"                          */
/* Every number in this file is machine-pinned pre-prose by            */
/* scripts/pin_check_cg148.py (the cg103 section — ALL GREEN).         */
/* Figure palette: green/teal centres family per the master plan.      */
/* SVG text law: minus U+2212, no carets (Unicode superscripts),       */
/* no text below 10.5 units, halo = white stroke BEHIND the glyph.     */
/* ------------------------------------------------------------------ */

const c103 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#84cc16', // bright lime — tick numerals, computed values
  green: '#16a34a', // vivid green — triangle sides, structure strokes
  teal: '#0d9488', // vivid teal — circles, centres, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  deepTeal: '#115e59', // deep teal — altitudes, heavy secondary strokes
  amber: '#d97706', // bright amber — radii, pinned values, key labels
  orange: '#ea580c', // vivid orange — points of interest, the Euler line
  red: '#dc2626', // vivid red — right angles, outside verdicts
  panel: '#d1fae5', // emerald tinted fill
  panel2: '#ccfbf1', // teal tinted fill
  panel3: '#fef9c3', // lemon tinted fill
  sep: '#a7f3d0', // separators, faint fills
  faint: '#6ee7b7', // faint guides, dashed bisectors
  white: '#ffffff',
  paper: '#fffdf5',
}
const f103 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg103 SVG helpers (plain text only — no $, minus is U+2212; the     */
/* halo variant strokes white BEHIND the glyph via paint-order)        */
/* ------------------------------------------------------------------ */
const cg103Txt = (
  x: number, y: number, s: string,
  size = 13, color = c103.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg103Halo = (
  x: number, y: number, s: string,
  size = 11, color = c103.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${c103.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg103Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c103.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg103Dot = (x: number, y: number, color = c103.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg103Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg103Circ = (cx: number, cy: number, r: number, color = c103.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen, ccw = true flips to counterclockwise  */
const cg103Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = c103.amber, w = 1.8, ccw = false,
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
const cg103Badge = (x: number, y: number, s: string, ring = c103.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${c103.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f103}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

const cg103RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c103.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** equality tick across a segment at parameter t (0..1): a short        */
/** stroke perpendicular to the segment — n ticks = n strokes            */
const cg103Ticks = (
  x1: number, y1: number, x2: number, y2: number, t: number, n = 1, color = c103.amber,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const px = -uy, py = ux
  const mx = x1 + t * (x2 - x1), my = y1 + t * (y2 - y1)
  let s = ''
  for (let k = 0; k < n; k++) {
    const off = (k - (n - 1) / 2) * 3.2
    const cx = mx + off * px, cy = my + off * py
    s += `<line x1="${(cx - 5 * ux).toFixed(1)}" y1="${(cy - 5 * uy).toFixed(1)}" x2="${(cx + 5 * ux).toFixed(1)}" y2="${(cy + 5 * uy).toFixed(1)}" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`
  }
  return s
}

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg103Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg103Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c103.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg103Line(sx, sy, ex, ey, color, w, dash) + cg103Head(x2, y2, ux, uy, color) +
    (both ? cg103Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc> */
const cg103Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the centroid of (0,0),(6,0),(0,9): three medians   */
/* concurring at G(2,3), the 2:1 marks on the median from A, the six   */
/* equal areas 4.5 tinted alternately. Frame O (150,470), u = 40.      */
/* ------------------------------------------------------------------ */
const cg103F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 150, OY = 470, u = 40
  const A: [number, number] = [OX, OY] // (0,0)
  const B: [number, number] = [OX + 6 * u, OY] // (390,470)
  const C: [number, number] = [OX, OY - 9 * u] // (150,110)
  const G: [number, number] = [OX + 2 * u, OY - 3 * u] // (230,350)
  const Mab: [number, number] = [OX + 3 * u, OY] // (270,470) midpoint of AB
  const Mca: [number, number] = [OX, OY - 4.5 * u] // (150,290) midpoint of CA
  const Mbc: [number, number] = [OX + 3 * u, OY - 4.5 * u] // (270,290) midpoint of BC
  parts.push(cg103Txt(380, 16, 'THE CENTROID — THREE MEDIANS, ONE AVERAGE, SIX EQUAL AREAS (u = 40 px)', 13, c103.ink, 'middle', '700'))
  // the six equal-area regions first (underneath), alternating tints
  parts.push(cg103Poly([G, Mbc, C], c103.panel2, 0.75, 'none', 0))
  parts.push(cg103Poly([G, C, Mca], c103.panel, 0.75, 'none', 0))
  parts.push(cg103Poly([G, Mca, A], c103.panel2, 0.75, 'none', 0))
  parts.push(cg103Poly([G, A, Mab], c103.panel, 0.75, 'none', 0))
  parts.push(cg103Poly([G, Mab, B], c103.panel2, 0.75, 'none', 0))
  parts.push(cg103Poly([G, B, Mbc], c103.panel, 0.75, 'none', 0))
  // the medians (under the sides)
  parts.push(cg103Line(A[0], A[1], Mbc[0], Mbc[1], c103.teal, 2.4))
  parts.push(cg103Line(B[0], B[1], Mca[0], Mca[1], c103.teal, 2.4))
  parts.push(cg103Line(C[0], C[1], Mab[0], Mab[1], c103.teal, 2.4))
  // the triangle sides
  parts.push(cg103Poly([A, B, C], 'none', 0, c103.green, 3))
  // 2 : 1 marks on the median from A: double tick on AG, single on GM
  parts.push(cg103Ticks(A[0], A[1], Mbc[0], Mbc[1], 1 / 3, 2, c103.deepTeal))
  parts.push(cg103Ticks(A[0], A[1], Mbc[0], Mbc[1], 5 / 6, 1, c103.deepTeal))
  // the same marks echoed on the median from B (the law is per-median)
  parts.push(cg103Ticks(B[0], B[1], Mca[0], Mca[1], 1 / 3, 2, c103.tealInk))
  parts.push(cg103Ticks(B[0], B[1], Mca[0], Mca[1], 5 / 6, 1, c103.tealInk))
  // axes, light — the triangle is the story
  parts.push(cg103Line(70, OY, 690, OY, c103.faint, 2, '7 5'))
  parts.push(cg103Line(OX, 500, OX, 60, c103.faint, 2, '7 5'))
  for (const k of [1, 2, 3, 4, 5, 6]) {
    parts.push(cg103Line(OX + k * u, OY - 4, OX + k * u, OY + 4, c103.mid, 1.4))
    parts.push(cg103Txt(OX + k * u, OY + 34, `${k}`, 10.5, c103.mid, 'middle'))
  }
  for (const k of [3, 6, 9]) {
    parts.push(cg103Line(OX - 4, OY - k * u, OX + 4, OY - k * u, c103.mid, 1.4))
    parts.push(cg103Txt(OX - 14, OY - k * u + 4, `${k}`, 10.5, c103.mid, 'end'))
  }
  // 4.5 labels in three of the six regions
  parts.push(cg103Txt(216, 254, '4.5', 11.5, c103.amber, 'middle', '700'))
  parts.push(cg103Txt(216, 434, '4.5', 11.5, c103.amber, 'middle', '700'))
  parts.push(cg103Txt(300, 434, '4.5', 11.5, c103.amber, 'middle', '700'))
  // points and labels
  parts.push(cg103Dot(A[0], A[1], c103.ink, 5))
  parts.push(cg103Txt(A[0] - 12, A[1] + 18, 'A (0, 0)', 12, c103.ink, 'end', '700'))
  parts.push(cg103Dot(B[0], B[1], c103.ink, 5))
  parts.push(cg103Txt(B[0] + 12, B[1] + 18, 'B (6, 0)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Dot(C[0], C[1], c103.ink, 5))
  parts.push(cg103Txt(C[0] + 12, C[1] - 8, 'C (0, 9)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Dot(Mab[0], Mab[1], c103.teal, 4))
  parts.push(cg103Txt(Mab[0] + 12, Mab[1] - 14, 'M (3, 0)', 11, c103.tealInk, 'start', '700'))
  parts.push(cg103Dot(Mca[0], Mca[1], c103.teal, 4))
  parts.push(cg103Txt(Mca[0] - 12, Mca[1] + 4, 'M (0, 4.5)', 11, c103.tealInk, 'end', '700'))
  parts.push(cg103Dot(Mbc[0], Mbc[1], c103.teal, 4))
  parts.push(cg103Txt(Mbc[0] + 14, Mbc[1] - 6, 'M (3, 4.5)', 11, c103.tealInk, 'start', '700'))
  parts.push(cg103Circ(G[0], G[1], 10, c103.amber, 2.2))
  parts.push(cg103Dot(G[0], G[1], c103.orange, 5.5))
  parts.push(cg103Halo(G[0] - 16, G[1] + 5, 'G (2, 3)', 12.5, c103.ink, 'end', '700'))
  // the AG and GM readings
  parts.push(cg103Txt(144, 402, 'AG = √13 = 3.6055513', 11, c103.tealInk, 'end', '700'))
  parts.push(cg103Halo(282, 322, 'GM = √13/2 = 1.8027756', 11, c103.tealInk, 'start', '700'))
  parts.push(cg103Badge(196, 378, '2:1', c103.amber))
  // footnotes
  parts.push(cg103Txt(380, 520, 'G(2, 3) = the plain average of (0, 0), (6, 0), (0, 9) — and the medians concur there because the average divides EVERY median 2 : 1', 10.5, c103.ink, 'middle'))
  parts.push(cg103Txt(380, 536, 'the median from A: AG = √13 = 3.6055513 against GM = √13/2 = 1.8027756 — double tick against single, the ratio exactly 2', 10.5, c103.ink, 'middle'))
  parts.push(cg103Txt(380, 552, 'six regions, six equal areas 4.5 each (27/6): the centroid is the balance point — and the medial triangle (3, 4.5), (0, 4.5), (3, 0) has centroid (2, 3) too', 10.5, c103.tealInk, 'middle'))
  return cg103Svg(760, 560, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the circumcentre equidistance machine on           */
/* (1,1),(6,1),(4,7): bisectors meeting at O(3.5,3.5), R² = 12.5,      */
/* R = 3.5355339, three equal radii ticked. Frame O (170,400), u = 44. */
/* ------------------------------------------------------------------ */
const cg103F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 170, OY = 400, u = 44
  const A: [number, number] = [OX + 1 * u, OY - 1 * u] // (214,356)
  const B: [number, number] = [OX + 6 * u, OY - 1 * u] // (434,356)
  const C: [number, number] = [OX + 4 * u, OY - 7 * u] // (346,92)
  const Oc: [number, number] = [OX + 3.5 * u, OY - 3.5 * u] // (324,246)
  const R = 3.5355339 * u
  parts.push(cg103Txt(380, 16, 'THE EQUIDISTANCE MACHINE — TWO BISECTORS, ONE CENTRE, THREE EQUAL RADII (u = 44 px)', 13, c103.ink, 'middle', '700'))
  // perpendicular bisectors first (underneath): of AB (vertical x=3.5), of AC
  parts.push(cg103Line(Oc[0], 96, Oc[0], OY - 0.4 * u, c103.faint, 2, '6 5'))
  parts.push(cg103Line(192, 180, 456, 312, c103.faint, 2, '6 5'))
  // the circumcircle
  parts.push(cg103Circ(Oc[0], Oc[1], R, c103.teal, 2.6))
  // the triangle
  parts.push(cg103Poly([A, B, C], c103.panel, 0.35, c103.green, 3))
  // right angles where the bisectors cross their sides
  parts.push(cg103RA(Oc[0], OY - 1 * u, 0, -1, 1, 0, 8, c103.red))
  parts.push(cg103RA(OX + 2.5 * u, OY - 4 * u, 2 / Math.sqrt(5), 1 / Math.sqrt(5), 1 / Math.sqrt(5), -2 / Math.sqrt(5), 8, c103.red))
  // the three equal radii, each double-ticked at midpoint
  parts.push(cg103Line(Oc[0], Oc[1], A[0], A[1], c103.amber, 2.2))
  parts.push(cg103Line(Oc[0], Oc[1], B[0], B[1], c103.amber, 2.2))
  parts.push(cg103Line(Oc[0], Oc[1], C[0], C[1], c103.amber, 2.2))
  parts.push(cg103Ticks(Oc[0], Oc[1], A[0], A[1], 0.55, 2, c103.deepTeal))
  parts.push(cg103Ticks(Oc[0], Oc[1], B[0], B[1], 0.55, 2, c103.deepTeal))
  parts.push(cg103Ticks(Oc[0], Oc[1], C[0], C[1], 0.55, 2, c103.deepTeal))
  // points and labels
  parts.push(cg103Dot(A[0], A[1], c103.ink, 5))
  parts.push(cg103Txt(A[0] - 12, A[1] + 18, 'A (1, 1)', 12, c103.ink, 'end', '700'))
  parts.push(cg103Dot(B[0], B[1], c103.ink, 5))
  parts.push(cg103Txt(B[0] + 12, B[1] + 18, 'B (6, 1)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Dot(C[0], C[1], c103.ink, 5))
  parts.push(cg103Txt(C[0] + 12, C[1] - 8, 'C (4, 7)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Dot(Oc[0], Oc[1], c103.orange, 5.5))
  parts.push(cg103Halo(Oc[0] - 14, Oc[1] + 5, 'O (3.5, 3.5)', 12.5, c103.ink, 'end', '700'))
  parts.push(cg103Halo(388, 310, 'R = 3.5355339', 11, c103.amber, 'start', '700'))
  // footnotes
  parts.push(cg103Txt(380, 432, 'the machine: OA² = OB² gives x = 3.5 (the y-terms cancel); OA² = OC² gives 6x + 12y = 63 → y = 3.5 — two LINEAR equations', 10.5, c103.ink, 'middle'))
  parts.push(cg103Txt(380, 448, 'R² = (2.5)² + (2.5)² = 12.5, so R = √12.5 = 3.5355339 — all three radii carry the equality ticks', 10.5, c103.ink, 'middle'))
  parts.push(cg103Txt(380, 464, 'the dashed bisectors meet at the one point equidistant from all three vertices: the circumcentre, and the circle through A, B, C', 10.5, c103.tealInk, 'middle'))
  return cg103Svg(760, 478, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the right-triangle circumcentre at the hypotenuse  */
/* midpoint: (0,0),(5,0),(0,12) → (2.5,6), R = 6.5 (5-12-13).          */
/* Frame O (250,450), u = 27.                                          */
/* ------------------------------------------------------------------ */
const cg103F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 250, OY = 450, u = 27
  const A: [number, number] = [OX, OY] // (0,0)
  const B: [number, number] = [OX + 5 * u, OY] // (385,450)
  const C: [number, number] = [OX, OY - 12 * u] // (250,126)
  const Oc: [number, number] = [OX + 2.5 * u, OY - 6 * u] // (317.5,288)
  const R = 6.5 * u
  parts.push(cg103Txt(380, 16, 'THE RIGHT-TRIANGLE CLAUSE — THE CIRCUMCENTRE IS THE HYPOTENUSE MIDPOINT (u = 27 px)', 13, c103.ink, 'middle', '700'))
  // the circumcircle
  parts.push(cg103Circ(Oc[0], Oc[1], R, c103.teal, 2.6))
  // the triangle
  parts.push(cg103Poly([A, B, C], c103.panel, 0.5, c103.green, 3))
  parts.push(cg103RA(A[0], A[1], 1, 0, 0, -1, 11, c103.red))
  // the three radii from the hypotenuse midpoint
  parts.push(cg103Line(Oc[0], Oc[1], A[0], A[1], c103.teal, 2, '6 5'))
  parts.push(cg103Line(Oc[0], Oc[1], B[0], B[1], c103.teal, 2, '6 5'))
  parts.push(cg103Line(Oc[0], Oc[1], C[0], C[1], c103.teal, 2, '6 5'))
  parts.push(cg103Ticks(Oc[0], Oc[1], A[0], A[1], 0.55, 2, c103.amber))
  parts.push(cg103Ticks(Oc[0], Oc[1], B[0], B[1], 0.55, 2, c103.amber))
  parts.push(cg103Ticks(Oc[0], Oc[1], C[0], C[1], 0.55, 2, c103.amber))
  // the hypotenuse runs through the centre — mark the midpoint clearly
  parts.push(cg103Circ(Oc[0], Oc[1], 7, c103.amber, 2.4))
  parts.push(cg103Dot(Oc[0], Oc[1], c103.orange, 5))
  // labels
  parts.push(cg103Txt(A[0] - 12, A[1] + 20, 'A (0, 0) — the right angle', 11.5, c103.red, 'end', '700'))
  parts.push(cg103Txt(B[0] + 12, B[1] + 18, 'B (5, 0)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Txt(C[0] - 14, C[1] - 4, 'C (0, 12)', 12, c103.ink, 'end', '700'))
  parts.push(cg103Halo(Oc[0] + 14, Oc[1] - 8, 'O (2.5, 6) = midpoint of BC', 11.5, c103.ink, 'start', '700'))
  parts.push(cg103Halo(360, 382, 'R = 6.5', 11, c103.amber, 'start', '700'))
  parts.push(cg103Txt(296, 292, '5-12-13', 10.5, c103.tealInk, 'end', '700'))
  // footnotes
  parts.push(cg103Txt(380, 482, 'right angle at A(0, 0), certified by the axis-corner legs 5 and 12 with hypotenuse 13 — the pinned 5-12-13 triangle', 10.5, c103.ink, 'middle'))
  parts.push(cg103Txt(380, 496, 'the circumcentre lands on the hypotenuse midpoint (2.5, 6): R = 13/2 = 6.5 exactly, one radius for all three vertices', 10.5, c103.ink, 'middle'))
  return cg103Svg(760, 510, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the orthocentre of (0,0),(8,0),(2,6) as the        */
/* altitude intersection: altitudes y = x, x = 2, y = -(x-8)/3 meet    */
/* at H(2,2); slope checks pinned. Frame O (110,420), u = 55.          */
/* ------------------------------------------------------------------ */
const cg103F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 110, OY = 420, u = 55
  const A: [number, number] = [OX, OY] // (0,0)
  const B: [number, number] = [OX + 8 * u, OY] // (550,420)
  const C: [number, number] = [OX + 2 * u, OY - 6 * u] // (220,90)
  const H: [number, number] = [OX + 2 * u, OY - 2 * u] // (220,310)
  const FootA: [number, number] = [OX + 4 * u, OY - 4 * u] // (330,200) foot on BC
  parts.push(cg103Txt(380, 16, 'THE ORTHOCENTRE — THREE ALTITUDES, ONE CONCURRENCE (u = 55 px)', 13, c103.ink, 'middle', '700'))
  // the triangle
  parts.push(cg103Poly([A, B, C], c103.panel, 0.35, c103.green, 3))
  // the three altitudes
  parts.push(cg103Line(A[0], A[1], 345, 185, c103.deepTeal, 2.4))
  parts.push(cg103Line(C[0], C[1], C[0], OY, c103.deepTeal, 2.4))
  parts.push(cg103Line(165, 292, B[0], B[1], c103.deepTeal, 2.4))
  // right angles at the two feet
  parts.push(cg103RA(FootA[0], FootA[1], -0.707, -0.707, 0.707, -0.707, 9, c103.red))
  parts.push(cg103RA(C[0], OY, 1, 0, 0, -1, 9, c103.red))
  // the concurrence point
  parts.push(cg103Circ(H[0], H[1], 10, c103.amber, 2.2))
  parts.push(cg103Dot(H[0], H[1], c103.orange, 5.5))
  // labels
  parts.push(cg103Txt(A[0] - 12, A[1] + 20, 'A (0, 0)', 12, c103.ink, 'end', '700'))
  parts.push(cg103Txt(B[0] + 12, B[1] + 20, 'B (8, 0)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Txt(C[0] + 12, C[1] - 8, 'C (2, 6)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Halo(H[0] - 16, H[1] + 6, 'H (2, 2)', 12.5, c103.ink, 'end', '700'))
  parts.push(cg103Txt(FootA[0] + 28, FootA[1] - 8, 'foot (4, 4)', 10.5, c103.tealInk, 'start', '700'))
  parts.push(cg103Txt(148, 362, 'slope AH = 1', 11, c103.deepTeal, 'end', '700'))
  parts.push(cg103Txt(398, 240, 'slope BC = −1', 11, c103.deepTeal, 'start', '700'))
  parts.push(cg103Halo(238, 150, 'altitude: x = 2', 10.5, c103.deepTeal, 'start', '700'))
  parts.push(cg103Halo(372, 386, 'slope AC = 3 → altitude slope −1/3', 10.5, c103.deepTeal, 'middle', '700'))
  parts.push(cg103Badge(262, 348, '×−1', c103.red))
  // footnotes
  parts.push(cg103Txt(380, 452, 'the altitudes: y = x from A (slope 1 against BC\u2019s −1), x = 2 from C (AB is horizontal), y = −(x−8)/3 from B — they concur at H(2, 2)', 10.5, c103.ink, 'middle'))
  parts.push(cg103Txt(380, 468, 'the pinned check: slope AH × slope BC = 1 × (−1) = −1 — the perpendicularity certificate; the altitude from B passes (2, 2) too', 10.5, c103.ink, 'middle'))
  return cg103Svg(760, 482, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the incentre of (0,0),(6,0),(0,9) with the         */
/* incircle tangent to all three sides: I = (2.0916731, 2.0916731),    */
/* r = 2.0916731. Frame O (170,450), u = 36.                           */
/* ------------------------------------------------------------------ */
const cg103F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 170, OY = 450, u = 36
  const A: [number, number] = [OX, OY] // (0,0)
  const B: [number, number] = [OX + 6 * u, OY] // (386,450)
  const C: [number, number] = [OX, OY - 9 * u] // (170,126)
  const I: [number, number] = [OX + 2.0916731 * u, OY - 2.0916731 * u] // (245.3,374.7)
  const r = 2.0916731 * u
  const Tab: [number, number] = [I[0], OY] // (245.3,450)
  const Tac: [number, number] = [OX, I[1]] // (170,374.7)
  const Tbc: [number, number] = [OX + 3.8320503 * u, OY - 3.2519246 * u] // (308,332.9)
  parts.push(cg103Txt(380, 16, 'THE INCENTRE — THE INCIRCLE TOUCHES ALL THREE SIDES AT ONE RADIUS (u = 36 px)', 13, c103.ink, 'middle', '700'))
  // the triangle
  parts.push(cg103Poly([A, B, C], c103.panel, 0.4, c103.green, 3))
  // the incircle and its three radii
  parts.push(cg103Circ(I[0], I[1], r, c103.teal, 2.6))
  parts.push(cg103Line(I[0], I[1], Tab[0], Tab[1], c103.amber, 2))
  parts.push(cg103Line(I[0], I[1], Tac[0], Tac[1], c103.amber, 2))
  parts.push(cg103Line(I[0], I[1], Tbc[0], Tbc[1], c103.amber, 2))
  parts.push(cg103Ticks(I[0], I[1], Tab[0], Tab[1], 0.5, 1, c103.deepTeal))
  parts.push(cg103Ticks(I[0], I[1], Tac[0], Tac[1], 0.5, 1, c103.deepTeal))
  parts.push(cg103Ticks(I[0], I[1], Tbc[0], Tbc[1], 0.5, 1, c103.deepTeal))
  // right angles at the tangency points
  parts.push(cg103RA(Tab[0], Tab[1], 1, 0, 0, -1, 9, c103.red))
  parts.push(cg103RA(Tac[0], Tac[1], 0, 1, 1, 0, 9, c103.red))
  parts.push(cg103RA(Tbc[0], Tbc[1], -0.6, -0.8, 0.8, -0.6, 9, c103.red))
  // tangency dots
  parts.push(cg103Dot(Tab[0], Tab[1], c103.teal, 3.5))
  parts.push(cg103Dot(Tac[0], Tac[1], c103.teal, 3.5))
  parts.push(cg103Dot(Tbc[0], Tbc[1], c103.teal, 3.5))
  // points and labels
  parts.push(cg103Txt(A[0] - 12, A[1] + 18, 'A (0, 0)', 12, c103.ink, 'end', '700'))
  parts.push(cg103Txt(B[0] + 12, B[1] + 18, 'B (6, 0)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Txt(C[0] + 12, C[1] - 8, 'C (0, 9)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Circ(I[0], I[1], 9, c103.amber, 2.2))
  parts.push(cg103Dot(I[0], I[1], c103.orange, 5))
  parts.push(cg103Halo(I[0] + 18, I[1] - 8, 'I (2.0916731, 2.0916731)', 11.5, c103.ink, 'start', '700'))
  parts.push(cg103Halo(Tab[0] + 12, OY - 14, 'r = 2.0916731', 11, c103.amber, 'start', '700'))
  parts.push(cg103Halo(318, 302, '3x + 2y = 18', 10.5, c103.tealInk, 'start', '700'))
  parts.push(cg103Txt(196, 342, '(0, 2.0917)', 10.5, c103.tealInk, 'start', '600'))
  // footnotes
  parts.push(cg103Txt(380, 482, 'tangencies: (2.0916731, 0) on AB, (0, 2.0916731) on AC, and the perpendicular foot (3.8320503, 3.2519246) on the hypotenuse 3x + 2y = 18', 10.5, c103.ink, 'middle'))
  parts.push(cg103Txt(380, 498, 'inradius = area/s = 27/12.9083269 = 2.0916731 — and because the legs lie ON the axes, both coordinates of I equal the inradius', 10.5, c103.ink, 'middle'))
  return cg103Svg(760, 512, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the excentre picture for the 3-4-5 triangle:       */
/* (0,0),(4,0),(0,3), excentre opposite A at (6,6), r1 = 6, excircle   */
/* tangent to BC itself and to the extensions of AB and AC.            */
/* Frame O (200,460), u = 36.                                          */
/* ------------------------------------------------------------------ */
const cg103F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 200, OY = 460, u = 36
  const A: [number, number] = [OX, OY] // (0,0)
  const B: [number, number] = [OX + 4 * u, OY] // (344,460)
  const C: [number, number] = [OX, OY - 3 * u] // (200,352)
  const I1: [number, number] = [OX + 6 * u, OY - 6 * u] // (416,244)
  const r1 = 6 * u
  const Tab: [number, number] = [OX + 6 * u, OY] // (416,460) tangency on AB\u2019s extension
  const Tac: [number, number] = [OX, OY - 6 * u] // (200,244) tangency on AC\u2019s extension
  const Tbc: [number, number] = [OX + 2.4 * u, OY - 1.2 * u] // (286.4,416.8) tangency on the side itself
  parts.push(cg103Txt(380, 16, 'THE EXCENTRE OPPOSITE A — ONE EXCIRCLE, ONE SIDE TOUCHED, TWO EXTENSIONS (u = 36 px)', 13, c103.ink, 'middle', '700'))
  // light axes
  parts.push(cg103Line(120, OY, 700, OY, c103.faint, 2, '7 5'))
  parts.push(cg103Line(OX, OY + 22, OX, 230, c103.faint, 2, '7 5'))
  // the dashed extensions beyond B and beyond C
  parts.push(cg103Line(B[0], OY, 488, OY, c103.orange, 2, '6 5'))
  parts.push(cg103Line(OX, C[1], OX, 236, c103.orange, 2, '6 5'))
  // the triangle
  parts.push(cg103Poly([A, B, C], c103.panel, 0.5, c103.green, 3))
  // the excircle and its radii
  parts.push(cg103Circ(I1[0], I1[1], r1, c103.teal, 2.6))
  parts.push(cg103Line(I1[0], I1[1], Tab[0], Tab[1], c103.amber, 2, '6 5'))
  parts.push(cg103Line(I1[0], I1[1], Tac[0], Tac[1], c103.amber, 2, '6 5'))
  parts.push(cg103Line(I1[0], I1[1], Tbc[0], Tbc[1], c103.amber, 2))
  parts.push(cg103Ticks(I1[0], I1[1], Tab[0], Tab[1], 0.5, 1, c103.deepTeal))
  parts.push(cg103Ticks(I1[0], I1[1], Tac[0], Tac[1], 0.5, 1, c103.deepTeal))
  parts.push(cg103Ticks(I1[0], I1[1], Tbc[0], Tbc[1], 0.5, 1, c103.deepTeal))
  // right angles at the tangency points
  parts.push(cg103RA(Tab[0], Tab[1], 1, 0, 0, -1, 9, c103.red))
  parts.push(cg103RA(Tac[0], Tac[1], 0, 1, 1, 0, 9, c103.red))
  parts.push(cg103RA(Tbc[0], Tbc[1], -0.8, 0.6, 0.6, 0.8, 9, c103.red))
  // tangency dots
  parts.push(cg103Dot(Tab[0], Tab[1], c103.teal, 3.5))
  parts.push(cg103Dot(Tac[0], Tac[1], c103.teal, 3.5))
  parts.push(cg103Dot(Tbc[0], Tbc[1], c103.teal, 3.5))
  // points and labels
  parts.push(cg103Txt(A[0] - 12, A[1] + 20, 'A (0, 0)', 12, c103.ink, 'end', '700'))
  parts.push(cg103Txt(B[0] + 8, B[1] + 20, 'B (4, 0)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Txt(C[0] + 12, C[1] - 6, 'C (0, 3)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Circ(I1[0], I1[1], 9, c103.amber, 2.2))
  parts.push(cg103Dot(I1[0], I1[1], c103.orange, 5))
  parts.push(cg103Halo(I1[0] + 16, I1[1] - 6, 'I\u2081 (6, 6)', 12.5, c103.ink, 'start', '700'))
  parts.push(cg103Halo(I1[0] + 14, 356, 'r\u2081 = 6', 11, c103.amber, 'start', '700'))
  parts.push(cg103Halo(316, 436, '3x + 4y = 12', 10.5, c103.tealInk, 'start', '700'))
  parts.push(cg103Txt(Tbc[0] + 12, Tbc[1] - 10, '(2.4, 1.2)', 10.5, c103.tealInk, 'start', '700'))
  parts.push(cg103Txt(Tab[0] + 8, Tab[1] + 18, '(6, 0)', 10.5, c103.tealInk, 'start', '600'))
  parts.push(cg103Txt(Tac[0] - 10, Tac[1] - 6, '(0, 6)', 10.5, c103.tealInk, 'end', '600'))
  // footnotes
  parts.push(cg103Txt(380, 496, 'the excircle opposite A touches the side BC itself — at (2.4, 1.2) — and the EXTENSIONS of AB beyond B and AC beyond C (dashed orange)', 10.5, c103.ink, 'middle'))
  parts.push(cg103Txt(380, 510, 'I\u2081 = (6, 6) from the signed weights; r\u2081 = area/(s \u2212 a) = 6/(6 \u2212 5) = 6 = s; the distance check |3\u00b76 + 4\u00b76 \u2212 12|/5 = 6 lands exactly', 10.5, c103.tealInk, 'middle'))
  return cg103Svg(760, 524, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the Euler line of (0,0),(8,0),(2,6): H(2,2),       */
/* G(3.3333333,2), O(4,2) on one horizontal, HG = 4/3, GO = 2/3,       */
/* ratio 2:1. Frame O (110,410), u = 45.                               */
/* ------------------------------------------------------------------ */
const cg103F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 110, OY = 410, u = 45
  const A: [number, number] = [OX, OY] // (0,0)
  const B: [number, number] = [OX + 8 * u, OY] // (470,410)
  const C: [number, number] = [OX + 2 * u, OY - 6 * u] // (200,140)
  const H: [number, number] = [OX + 2 * u, OY - 2 * u] // (200,320)
  const G: [number, number] = [OX + (10 / 3) * u, OY - 2 * u] // (260,320)
  const Oc: [number, number] = [OX + 4 * u, OY - 2 * u] // (290,320)
  parts.push(cg103Txt(380, 16, 'THE EULER LINE — THREE CENTRES, ONE STRAIGHT LINE, A FIXED 2 : 1 RATIO (u = 45 px)', 13, c103.ink, 'middle', '700'))
  // the triangle
  parts.push(cg103Poly([A, B, C], c103.panel, 0.35, c103.green, 3))
  // the Euler line
  parts.push(cg103Arrow(170, 320, 380, 320, c103.orange, 2.6, '', true))
  // the three centres
  parts.push(cg103Circ(H[0], H[1], 8, c103.amber, 2.2))
  parts.push(cg103Dot(H[0], H[1], c103.ink, 5))
  parts.push(cg103Dot(G[0], G[1], c103.orange, 5.5))
  parts.push(cg103Dot(Oc[0], Oc[1], c103.teal, 5.5))
  // measure arrows
  parts.push(cg103Arrow(H[0], 304, G[0], 304, c103.deepTeal, 1.8, '', true))
  parts.push(cg103Arrow(G[0], 304, Oc[0], 304, c103.deepTeal, 1.8, '', true))
  parts.push(cg103Txt(230, 296, 'HG = 4/3', 11, c103.deepTeal, 'middle', '700'))
  parts.push(cg103Txt(296, 296, 'GO = 2/3', 11, c103.deepTeal, 'start', '700'))
  // labels
  parts.push(cg103Txt(A[0] - 12, A[1] + 20, 'A (0, 0)', 12, c103.ink, 'end', '700'))
  parts.push(cg103Txt(B[0] + 12, B[1] + 20, 'B (8, 0)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Txt(C[0] + 12, C[1] - 8, 'C (2, 6)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Txt(196, 340, 'H (2, 2)', 11.5, c103.ink, 'end', '700'))
  parts.push(cg103Halo(266, 362, 'G (3.3333333, 2)', 11, c103.ink, 'start', '700'))
  parts.push(cg103Txt(290, 344, 'O (4, 2)', 11.5, c103.tealInk, 'middle', '700'))
  parts.push(cg103Badge(330, 320, '2:1', c103.orange))
  // footnotes
  parts.push(cg103Txt(380, 446, 'the pinned trio on (0, 0), (8, 0), (2, 6): H(2, 2), G(3.3333333, 2), O(4, 2) — all three on the horizontal y = 2, nobody planned it', 10.5, c103.ink, 'middle'))
  parts.push(cg103Txt(380, 461, 'HG = 4/3 = 1.3333333 and GO = 2/3 = 0.6666667: the ratio 2 : 1 exactly — G divides HO internally, twice as close to O', 10.5, c103.ink, 'middle'))
  parts.push(cg103Txt(380, 476, 'the section machine G = (H + 2O)/3 = ((2 + 8)/3, (2 + 4)/3) = (3.3333333, 2) — the identity that builds the centroid from the other two', 10.5, c103.tealInk, 'middle'))
  return cg103Svg(760, 490, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the circumcentre-at-origin identity: (3,4),        */
/* (-4,3), (5,0) all at distance 5 from O; H = A+B+C = (4,7), with     */
/* the two altitudes drawn. u = 30, frame origin (360,380).            */
/* ------------------------------------------------------------------ */
const cg103F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 360, OY = 380, u = 30
  const A: [number, number] = [OX + 3 * u, OY - 4 * u] // (450,260)
  const B: [number, number] = [OX - 4 * u, OY - 3 * u] // (240,290)
  const C: [number, number] = [OX + 5 * u, OY] // (510,380)
  const H: [number, number] = [OX + 4 * u, OY - 7 * u] // (480,170)
  parts.push(cg103Txt(380, 16, 'THE ORIGIN IDENTITY — CIRCUMCENTRE AT O, SO H = A + B + C (u = 30 px)', 13, c103.ink, 'middle', '700'))
  // faint axes
  parts.push(cg103Line(170, OY, 560, OY, c103.faint, 2, '7 5'))
  parts.push(cg103Line(OX, 533, OX, 120, c103.faint, 2, '7 5'))
  // the circumcircle
  parts.push(cg103Circ(OX, OY, 5 * u, c103.teal, 2.6))
  // the triangle
  parts.push(cg103Poly([A, B, C], c103.panel, 0.3, c103.green, 3))
  // the three radii from the origin, ticked equal
  parts.push(cg103Line(OX, OY, A[0], A[1], c103.amber, 2, '6 5'))
  parts.push(cg103Line(OX, OY, B[0], B[1], c103.amber, 2, '6 5'))
  parts.push(cg103Line(OX, OY, C[0], C[1], c103.amber, 2, '6 5'))
  parts.push(cg103Ticks(OX, OY, A[0], A[1], 0.55, 3, c103.deepTeal))
  parts.push(cg103Ticks(OX, OY, B[0], B[1], 0.55, 3, c103.deepTeal))
  parts.push(cg103Ticks(OX, OY, C[0], C[1], 0.55, 3, c103.deepTeal))
  // the two audited altitudes through H
  parts.push(cg103Line(470, 100, 515, 410, c103.deepTeal, 2.2))
  parts.push(cg103Line(435, 305, 495, 125, c103.deepTeal, 2.2))
  // points and labels
  parts.push(cg103Dot(OX, OY, c103.ink, 5))
  parts.push(cg103Txt(OX - 12, OY + 17, 'O (0, 0)', 11.5, c103.ink, 'end', '700'))
  parts.push(cg103Txt(OX - 12, OY + 35, '— the circumcentre', 11.5, c103.ink, 'end', '700'))
  parts.push(cg103Dot(A[0], A[1], c103.ink, 5))
  parts.push(cg103Txt(A[0] + 12, A[1] - 6, 'A (3, 4)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Dot(B[0], B[1], c103.ink, 5))
  parts.push(cg103Txt(B[0] - 12, B[1] - 6, 'B (−4, 3)', 12, c103.ink, 'end', '700'))
  parts.push(cg103Dot(C[0], C[1], c103.ink, 5))
  parts.push(cg103Txt(C[0] + 12, C[1] + 16, 'C (5, 0)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Circ(H[0], H[1], 10, c103.amber, 2.2))
  parts.push(cg103Dot(H[0], H[1], c103.orange, 5.5))
  parts.push(cg103Halo(H[0] + 16, H[1] - 6, 'H = A + B + C = (4, 7)', 12, c103.ink, 'start', '700'))
  parts.push(cg103Txt(508, 250, 'altitude slope −7', 10.5, c103.deepTeal, 'start', '600'))
  parts.push(cg103Txt(458, 200, 'altitude slope 3', 10.5, c103.deepTeal, 'end', '600'))
  parts.push(cg103Txt(435, 396, 'all radii = 5', 10.5, c103.amber, 'middle', '700'))
  // footnotes
  parts.push(cg103Txt(380, 548, 'all three vertices lie at distance 5 from the origin — (3, 4), (−4, 3), (5, 0): the circle x² + y² = 25 IS the circumcircle, centred at O', 10.5, c103.ink, 'middle'))
  parts.push(cg103Txt(380, 563, 'the identity: H = A + B + C = (3 − 4 + 5, 4 + 3 + 0) = (4, 7) — the orthocentre computed by plain addition', 10.5, c103.ink, 'middle'))
  return cg103Svg(760, 576, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* COORDINATE GEOMETRY lesson 1.3                                      */
/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES S1-S4 (exercise solutions, spec §7: >= 3 required)  */
/* S1 ex-L2.1 circumcentre at the hypotenuse midpoint of 8-6-10         */
/* S2 ex-L4.3 the incircle of 8-6-10 tangent to both axes               */
/* S3 ex-L6.1 the five-centre capstone on 9-12-15                       */
/* S4 ex-L4.2 the orthocentre altitude intersection on (0,0),(6,0),(3,4)*/
/* ------------------------------------------------------------------ */
const cg103S1 = (title: string, desc: string): string => {
  const u = 36
  const ox = 120, oy = 420
  const P = (x: number, y: number): [number, number] => [ox + x * u, oy - y * u]
  const A = P(0, 0), B = P(8, 0), C = P(0, 6), O = P(4, 3)
  return cg103Svg(560, 560, title, desc, [
    cg103Line(P(-0.6, 0)[0], P(-0.6, 0)[1], P(8.9, 0)[0], P(8.9, 0)[1], c103.faint, 1.4, '5 5'),
    cg103Line(P(0, -0.6)[0], P(0, -0.6)[1], P(0, 6.9)[0], P(0, 6.9)[1], c103.faint, 1.4, '5 5'),
    cg103Poly([A, B, C], c103.panel, 0.45, c103.green, 2.8),
    cg103Circ(O[0], O[1], 5 * u, c103.teal, 2.6),
    cg103Line((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, O[0], O[1], c103.faint, 2, '4 4'),
    cg103Line((A[0] + C[0]) / 2, (A[1] + C[1]) / 2, O[0], O[1], c103.faint, 2, '4 4'),
    cg103RA((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 0, -1, 1, 0, 11, c103.red),
    cg103Line(O[0], O[1], A[0], A[1], c103.amber, 2.2),
    cg103Line(O[0], O[1], B[0], B[1], c103.amber, 2.2),
    cg103Line(O[0], O[1], C[0], C[1], c103.amber, 2.2),
    cg103Ticks(O[0], O[1], A[0], A[1], 0.62, 1),
    cg103Ticks(O[0], O[1], B[0], B[1], 0.62, 1),
    cg103Ticks(O[0], O[1], C[0], C[1], 0.62, 1),
    cg103Dot(A[0], A[1]), cg103Dot(B[0], B[1]), cg103Dot(C[0], C[1]),
    cg103Dot(O[0], O[1], c103.orange, 5),
    cg103Halo(A[0] - 24, A[1] + 16, 'A(0, 0)', 12.5),
    cg103Halo(B[0] + 34, B[1] + 16, 'B(8, 0)', 12.5),
    cg103Halo(C[0] - 26, C[1] - 12, 'C(0, 6)', 12.5),
    cg103Halo(O[0] + 42, O[1] - 8, 'O(4, 3) = midpoint of BC', 12.5, c103.orange, 'start'),
    cg103Halo(O[0] - 6, O[1] - 96, 'R = 5', 12.5, c103.amber),
    cg103Badge(468, 96, '1'),
    cg103Halo(468, 130, 'OA = OB = OC', 11.5, c103.tealInk),
    cg103Halo(468, 148, '= R = 5 exactly', 11.5, c103.tealInk),
    cg103Halo(280, 522, 'right angle at A ⇒ O is the midpoint of the hypotenuse BC, and R = BC/2 = 10/2 = 5', 12, c103.ink),
    cg103Halo(280, 542, 'the circumcircle of radius 5 passes through A, B and C alike — no bisector solve needed', 12, c103.tealInk),
  ].join(''))
}

const cg103S2 = (title: string, desc: string): string => {
  const u = 36
  const ox = 120, oy = 420
  const P = (x: number, y: number): [number, number] => [ox + x * u, oy - y * u]
  const A = P(0, 0), B = P(8, 0), C = P(0, 6), I = P(2, 2), T = P(3.2, 3.6)
  return cg103Svg(560, 560, title, desc, [
    cg103Line(P(-0.6, 0)[0], P(-0.6, 0)[1], P(8.9, 0)[0], P(8.9, 0)[1], c103.faint, 1.4, '5 5'),
    cg103Line(P(0, -0.6)[0], P(0, -0.6)[1], P(0, 6.9)[0], P(0, 6.9)[1], c103.faint, 1.4, '5 5'),
    cg103Poly([A, B, C], c103.panel, 0.45, c103.green, 2.8),
    cg103Circ(I[0], I[1], 2 * u, c103.teal, 2.6),
    cg103Dot(I[0], I[1], c103.orange, 5),
    cg103Dot(T[0], T[1], c103.amber, 4),
    cg103Line(I[0], I[1], P(2, 0)[0], P(2, 0)[1], c103.amber, 2),
    cg103Line(I[0], I[1], P(0, 2)[0], P(0, 2)[1], c103.amber, 2),
    cg103Line(I[0], I[1], T[0], T[1], c103.amber, 2),
    cg103Halo((I[0] + P(2, 0)[0]) / 2 + 22, (I[1] + P(2, 0)[1]) / 2 + 16, 'r = 2', 12, c103.amber),
    cg103Halo((I[0] + P(0, 2)[0]) / 2 - 24, (I[1] + P(0, 2)[1]) / 2 - 4, 'r = 2', 12, c103.amber),
    cg103Halo(T[0] + 44, T[1] - 10, 'r = 2 to BC too', 12, c103.amber, 'start'),
    cg103Halo(I[0] - 8, I[1] + 22, 'I(2, 2)', 12.5, c103.orange),
    cg103Halo(A[0] - 24, A[1] + 16, 'A(0, 0)', 12.5),
    cg103Halo(B[0] + 34, B[1] + 16, 'B(8, 0)', 12.5),
    cg103Halo(C[0] - 26, C[1] - 12, 'C(0, 6)', 12.5),
    cg103Badge(468, 96, '2'),
    cg103Halo(468, 130, 'I = (aA + bB + cC)/24', 11.5, c103.tealInk),
    cg103Halo(468, 148, '= (48, 48)/24 = (2, 2)', 11.5, c103.tealInk),
    cg103Halo(280, 522, 'weights are the OPPOSITE sides: a = BC = 10, b = CA = 6, c = AB = 8 — the 6-8-10 kin of 3-4-5', 12, c103.ink),
    cg103Halo(280, 542, 'the incircle touches both axes and 3x + 4y − 24 = 0 at (3.2, 3.6), each at distance r = Δ/s = 24/12 = 2', 12, c103.tealInk),
  ].join(''))
}

const cg103S3 = (title: string, desc: string): string => {
  const u = 28
  const ox = 110, oy = 440
  const P = (x: number, y: number): [number, number] => [ox + x * u, oy - y * u]
  const A = P(0, 0), B = P(9, 0), C = P(0, 12)
  const G = P(3, 4), O = P(4.5, 6), I = P(3, 3), H = A
  return cg103Svg(560, 560, title, desc, [
    cg103Line(P(-0.5, 0)[0], P(-0.5, 0)[1], P(9.6, 0)[0], P(9.6, 0)[1], c103.faint, 1.4, '5 5'),
    cg103Line(P(0, -0.5)[0], P(0, -0.5)[1], P(0, 12.6)[0], P(0, 12.6)[1], c103.faint, 1.4, '5 5'),
    cg103Poly([A, B, C], c103.panel, 0.4, c103.green, 2.8),
    cg103Circ(O[0], O[1], 7.5 * u, c103.teal, 2.2, '7 5'),
    cg103Circ(I[0], I[1], 3 * u, c103.tealInk, 2.2),
    cg103Line(H[0], H[1], O[0], O[1], c103.orange, 2.4, '8 4'),
    cg103Dot(A[0], A[1], c103.red, 5), cg103Dot(B[0], B[1]), cg103Dot(C[0], C[1]),
    cg103Dot(G[0], G[1], c103.orange, 5), cg103Dot(O[0], O[1], c103.orange, 5),
    cg103Dot(I[0], I[1], c103.amber, 5),
    cg103Halo(A[0] - 22, A[1] + 16, 'A = H(0, 0)', 12, c103.red),
    cg103Halo(B[0] + 32, B[1] + 16, 'B(9, 0)', 12.5),
    cg103Halo(C[0] - 26, C[1] - 10, 'C(0, 12)', 12.5),
    cg103Halo(G[0] - 8, G[1] + 4, 'G(3, 4)', 12.5, c103.orange, 'end'),
    cg103Halo(O[0] + 52, O[1] - 6, 'O(4.5, 6)', 12.5, c103.orange, 'start'),
    cg103Halo(I[0] + 6, I[1] - 12, 'I(3, 3), r = 3', 12, c103.tealInk, 'start'),
    cg103Badge(476, 74, '3'),
    cg103Halo(476, 106, 'Euler: HG = 5, GO = 2.5', 11.5, c103.tealInk),
    cg103Halo(476, 124, 'ratio 2 : 1, G = (H + 2O)/3', 11.5, c103.tealInk),
    cg103Halo(476, 142, 'excentre opposite A:', 11.5, c103.tealInk),
    cg103Halo(476, 160, '(18, 18) with r_a = 18', 11.5, c103.tealInk),
    cg103Halo(280, 498, 'the 9-12-15 capstone: every centre lands on clean addresses —', 12, c103.ink),
    cg103Halo(280, 516, 'R = 7.5, r = Δ/s = 54/18 = 3, r_a = 54/3 = 18', 12, c103.ink),
    cg103Halo(280, 534, 'the dashed Euler line runs from the orthocentre A through G to O —', 12, c103.tealInk),
    cg103Halo(280, 552, 'the centroid one third of the way along', 12, c103.tealInk),
  ].join(''))
}

const cg103S4 = (title: string, desc: string): string => {
  const u = 44
  const ox = 110, oy = 430
  const P = (x: number, y: number): [number, number] => [ox + x * u, oy - y * u]
  const A = P(0, 0), B = P(6, 0), C = P(3, 4), H = P(3, 2.25)
  return cg103Svg(560, 560, title, desc, [
    cg103Line(P(-0.5, 0)[0], P(-0.5, 0)[1], P(6.6, 0)[0], P(6.6, 0)[1], c103.faint, 1.4, '5 5'),
    cg103Line(P(0, -0.5)[0], P(0, -0.5)[1], P(0, 5.4)[0], P(0, 5.4)[1], c103.faint, 1.4, '5 5'),
    cg103Poly([A, B, C], c103.panel, 0.45, c103.green, 2.8),
    cg103Line(C[0], C[1], C[0], P(3, 0)[1], c103.deepTeal, 2.2, '6 4'),
    cg103Line(B[0], B[1], P(0, 4.5)[0], P(0, 4.5)[1], c103.deepTeal, 2.2, '6 4'),
    cg103Line(A[0], A[1], P(4.2, 3.15)[0], P(4.2, 3.15)[1], c103.deepTeal, 2.2, '6 4'),
    cg103Dot(A[0], A[1]), cg103Dot(B[0], B[1]), cg103Dot(C[0], C[1]),
    cg103Dot(H[0], H[1], c103.orange, 5),
    cg103Halo(A[0] - 22, A[1] + 16, 'A(0, 0)', 12.5),
    cg103Halo(B[0] + 30, B[1] + 16, 'B(6, 0)', 12.5),
    cg103Halo(C[0] + 8, C[1] - 12, 'C(3, 4)', 12.5, 'start'),
    cg103Halo(H[0] + 10, H[1] + 4, 'H(3, 2.25)', 12.5, c103.orange, 'start'),
    cg103Halo(C[0] + 26, C[1] + 44, 'altitude from C: x = 3', 11.5, c103.deepTeal, 'start'),
    cg103Halo(P(0.6, 4.62)[0], P(0.6, 4.62)[1] - 6, 'altitude from B: slope −3/4', 11.5, c103.deepTeal),
    cg103Badge(476, 74, '4'),
    cg103Halo(476, 106, 'two altitudes meet at H,', 11.5, c103.tealInk),
    cg103Halo(476, 124, 'the third audits it:', 11.5, c103.tealInk),
    cg103Halo(476, 142, 'slope AH = 2.25/3 = 3/4', 11.5, c103.tealInk),
    cg103Halo(476, 160, 'against slope BC = −4/3', 11.5, c103.tealInk),
    cg103Halo(280, 498, 'altitude from C is vertical against AB; altitude from B carries slope −3/4', 12, c103.ink),
    cg103Halo(280, 516, 'against AC\u2019s 4/3 — they cross at H(3, 2.25)', 12, c103.ink),
    cg103Halo(280, 534, 'the audit: the altitude from A rises at 3/4 and also passes H —', 12, c103.tealInk),
    cg103Halo(280, 552, 'slope products (3/4)(−4/3) = −1 close the case', 12, c103.tealInk),
  ].join(''))
}

export const lessonCg103: Lesson = {
  id: 'cg-the-centres-of-a-triangle-in-coordinates',
  number: '1.3',
  title: 'The Centres of a Triangle in Coordinates',
  concepts: ['centroid', 'circumcentre', 'orthocentre', 'incentre', 'excentres', 'the Euler line', 'side-weighted averages', 'the equidistance machine'],
  objectives: [
    'Compute the centroid as the plain average of the three vertices, prove the average from the 2 : 1 median division with the section formula of Lesson 1.2, and verify both on the pinned witness (0, 0), (6, 0), (0, 9) → (2, 3) with AG = 3.6055513 against GM = 1.8027756 and the six equal areas 4.5',
    'Run the circumcentre machine: translate OA² = OB² = OC² into two LINEAR equations by subtraction, solve the system for the circumcircle\u2019s centre and radius, and apply the right-triangle clause — hypotenuse midpoint, R = half the hypotenuse — on the 5-12-13 witness (2.5, 6) and the right-at-A witness (4, 8) with R = 6.7082039',
    'Construct the orthocentre as the altitude intersection: write each altitude from the slope product −1 test, solve for the concurrence point on (0, 0), (8, 0), (2, 6) → (2, 2), and certify the perpendicularities by the pinned slope checks (slope AH = 1 against slope BC = −1)',
    'Derive the incentre\u2019s side-weighted average I = (aA + bB + cC)/(a + b + c) from the angle-bisector route, compute inradii by the identity r = area/s, and witness both on the pinned right triangle (2.0916731, 2.0916731) and the 3-4-5 triangle (1, 1) with r = 1',
    'Compute the three excentres by the signed-weight formula and verify each by a distance-to-line check, including the 3-4-5 excentre (6, 6) with r₁ = 6 against the hypotenuse 3x + 4y − 12 = 0',
    'Prove and use the Euler-line machinery: H, G, O collinear with HG : GO = 2 : 1, the section machine G = (H + 2O)/3, and the circumcentre-at-origin identity H = A + B + C, each certified on its pinned witness',
  ],
  prerequisites: ['cg-distance-section-and-the-area-of-a-polygon', 'geo-bisectors-perpendiculars-and-standard-triangles', 'geo-the-cevian-theorems-ceva-and-menelaus'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — from concurrence proved to concurrence computed    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 1.2 armed this chapter with three metric machines: the distance formula, the section formula for internal and external division, and the shoelace census for areas. This lesson spends them on the oldest question in triangle geometry. A triangle does not have one centre — it has a small family of them, each defined by its own concurrence or equidistance property, and each worth an address of its own. Geometry 3.5 — The Cevian Theorems: Ceva and Menelaus — already proved the great concurrences by ratios: the medians meet because Ceva\u2019s product closes at 1, and the angle bisectors meet for the same bookkeeping reason. What a ratio proof certifies is THAT the lines meet; what it never delivers is WHERE. Coordinates finish the job: each centre is defined by a property the addresses can carry, the defining equations turn out to be linear, and solving the small system hands over a pair of numbers. Five centres, five addresses, one method — and every number in this lesson was computed by the pin engine before this prose existed.',
    },
    {
      kind: 'para',
      text: 'The family has five members, and each is defined by a property that survives translation into arithmetic. The centroid is the average of the vertices — the balance point where the medians meet, dividing each in the ratio 2 : 1. The circumcentre is the equidistance machine — the unique point with OA² = OB² = OC², the centre of the circle through all three vertices. The orthocentre is the altitude intersection — where the three perpendiculars from the vertices to the opposite sides concur. The incentre is the side-weighted average — the point whose perpendicular distance to every side is the same inradius, its weights the side lengths themselves. And the excentres are the signed weights — three points outside the triangle whose circles touch one side and the extensions of the other two. Through three of them runs a deep rail: the Euler line, which carries the orthocentre, the centroid and the circumcentre on one straight line with a fixed 2 : 1 ratio — and when the circumcentre sits at the origin, the orthocentre is nothing but the sum of the three vertices, added like groceries.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Ceva certifies THAT; coordinates certify WHERE',
      text: 'A ratio proof of concurrence ends with the intersection being non-empty. A coordinate computation ends with an address — (2, 3), (3.5, 3.5), (4, 8) — exact, checkable, plottable. The method is always the same three moves: translate the defining property into an equation on the addresses; watch the equation come out LINEAR, because the squares cancel inside the differences; solve the small linear system. Every centre of this lesson is that machine run on a different property, and the Euler line at the end is what happens when three of the five addresses turn out to be collinear for a reason nobody put there.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the centroid: the average                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Centroid: the Average' },
    {
      kind: 'para',
      text: 'Start with the oldest of the five. A median of a triangle is the join from a vertex to the midpoint of the opposite side, and geometry 3.5 proved the three medians concurrent by Ceva: each midpoint cuts its side in the ratio 1 : 1, the product of the three ratios closes at 1, and the cevians must meet. The concurrence point — the centroid — divides each median in the ratio 2 : 1 counted from the vertex, the median fact that this lesson now converts into an address. The conversion spends Lesson 1.2\u2019s machines twice: the midpoint machine reads the median\u2019s far endpoint off the two addresses of the side, and the internal section formula divides the median 2 : 1. Watch the algebra collapse the whole question into a plain average — the derivation below is short because the section formula has already done the work.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The centroid',
      text: 'The centroid G of a triangle is the point of concurrence of its three medians — the joins from each vertex to the midpoint of the opposite side. Geometry 3.5 proved the concurrence by Ceva\u2019s ratios; coordinates compute the point itself: $G = \\left(\\frac{x_A + x_B + x_C}{3}, \\; \\frac{y_A + y_B + y_C}{3}\\right)$ — the plain average of the three addresses — with the division $AG : GM = 2 : 1$ on every median, counted from the vertex to the midpoint M of the opposite side. The centroid is the triangle\u2019s balance point: it is the one point from which the triangle\u2019s area splits into six equal pieces, and it always lies inside the triangle.',
    },
    {
      kind: 'derivation',
      title: 'The centroid is the average of the vertices, proved on the median',
      statement: 'Claim: the medians\u2019 concurrence point is $G = \\left(\\frac{x_A + x_B + x_C}{3}, \\; \\frac{y_A + y_B + y_C}{3}\\right)$ — the plain average of the three vertices — and it divides every median internally in the ratio AG : GM = 2 : 1.',
      steps: [
        {
          label: 'Name the median and read its far end',
          formula: 'M = \\left(\\frac{x_B + x_C}{2}, \\; \\frac{y_B + y_C}{2}\\right)',
          explanation: 'The median from A runs to the midpoint M of the opposite side BC. Lesson 1.2\u2019s midpoint machine reads M straight off the two addresses of the side — no drawing, no measuring; the midpoint is itself a 1 : 1 internal division, the section formula\u2019s smallest case.',
        },
        {
          label: 'The median division fact',
          formula: 'AG : GM = 2 : 1',
          explanation: 'Geometry 3.5 proved the three medians concur by Ceva, and the same ratio bookkeeping certifies the division: the concurrence point cuts EVERY median in the ratio 2 : 1 counted from the vertex. Ceva\u2019s product closes at 1 and hands over the ratio; what it does not hand over is the point — that is the coordinates\u2019 job now.',
        },
        {
          label: 'Divide the median internally 2 : 1',
          formula: 'G = \\frac{1 \\cdot A + 2 \\cdot M}{2 + 1} = \\frac{A + B + C}{3}',
          explanation: 'The internal section formula of Lesson 1.2, run with AP : PB = 2 : 1 on the segment from A to M: the point is (1·A + 2·M)/3. Substitute M = (B + C)/2 and the numerator collapses — A + 2M = A + B + C. The median machinery disappears and a plain average is left standing.',
        },
        {
          label: 'Read the machine on the pinned witness',
          formula: 'G = \\left(\\frac{0 + 6 + 0}{3}, \\; \\frac{0 + 0 + 9}{3}\\right) = (2, 3)',
          explanation: 'A(0, 0), B(6, 0), C(0, 9): the average is (2, 3). Check the division on the median from A to M(3, 4.5): AG = √13 = 3.6055513 and GM = √13/2 = 1.8027756 — the ratio 2 : 1 exactly, engine-verified to seven decimals on both lengths. The average is not a pattern noticed on one triangle; it is a theorem with a pinned witness.',
        },
      ],
      result: 'The centroid is the plain average of the three vertices — proved from the 2 : 1 median division and Lesson 1.2\u2019s section formula, certified on the pinned witness (0, 0), (6, 0), (0, 9) → G(2, 3) with AG = 3.6055513 against GM = 1.8027756. Equation (1.10) states the machine, and Figure F1 draws it true to scale.',
    },
    {
      kind: 'equation',
      latex: 'G = \\left(\\frac{x_A + x_B + x_C}{3}, \\; \\frac{y_A + y_B + y_C}{3}\\right), \\qquad AG : GM = 2 : 1 \\ \\text{on every median} \\tag{1.10}',
      note: 'The centroid machine: the average of the three vertices, proved from the 2 : 1 median division by the section formula of Lesson 1.2. Pinned witness: (0, 0), (6, 0), (0, 9) → G(2, 3), with AG = √13 = 3.6055513 against GM = √13/2 = 1.8027756 on the median from A — the division exactly 2.',
    },
    {
      kind: 'figure',
      caption: 'The centroid of the pinned witness (0, 0), (6, 0), (0, 9), true to scale at 40 pixels per unit: the three medians (teal) run from each vertex to the midpoint of the opposite side and concur at G(2, 3), the plain average of the three addresses. On the median from A, the double tick marks the long half AG = √13 = 3.6055513 against the single tick of the short half GM = √13/2 = 1.8027756 — the ratio 2 : 1 exactly, echoed on the median from B. The six regions the medians build are tinted alternately and carry equal areas 4.5 each (three labelled): the centroid is the one point from which the triangle balances in six equal pieces.',
      svg: cg103F1(
        'The centroid of the triangle (0, 0), (6, 0), (0, 9): the three medians concurring at G(2, 3), the 2 : 1 tick marks on the medians, and the six equal areas of 4.5',
        'A right triangle with vertices A(0, 0), B(6, 0) and C(0, 9) on light dashed axes. Three teal medians run from each vertex to the midpoint of the opposite side and cross at the orange point G(2, 3), ringed in amber. The median from A carries a double tick on the long segment AG and a single tick on the short segment GM with both lengths printed, and a 2 : 1 badge sits beside G. The six small regions are tinted alternately with three of them labelled 4.5, and notes below give the average arithmetic, the pinned lengths and the medial-triangle coincidence.',
      ),
    },

    {
      kind: 'para',
      text: 'The average formula earns a second look, because it hides two bonuses. The first is the six-equal-areas property: the three medians cut the triangle into six small triangles, and all six have the SAME area — 27/6 = 4.5 each on the pinned witness, whose total area the shoelace census prices at 27. That is the precise sense in which G is the balance point: a triangle made of uniform sheet balances on a knife-edge through G in every direction, because every direction splits it into equal-area halves. The second bonus is the medial coincidence: the medial triangle — the triangle whose vertices are the three midpoints (3, 4.5), (0, 4.5) and (3, 0) — is itself a triangle with its own centroid, and that centroid is (2, 3) again, the very same point. The average of the midpoints is the average of the vertices, because averaging is linear: nothing mystical, everything checkable, and both bonuses are pinned by the engine on the witness of Figure F1.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The six equal areas, and the medial coincidence',
      text: 'Two facts ride free with the average formula. (1) The three medians divide the triangle into six triangles of EQUAL area — on (0, 0), (6, 0), (0, 9): 27/6 = 4.5 each. Reason: each median splits the triangle into two equal areas (same base-to-vertex height, equal bases), and the three of them together carve six pieces that a short area chase shows equal — each carries a quarter of the triangle on one side of a median and an eighth on the other, twice over. (2) The centroid of the medial triangle coincides with the centroid of the original: the midpoints (3, 4.5), (0, 4.5), (3, 0) average to (2, 3), exactly the centroid of (0, 0), (6, 0), (0, 9). Averaging is linear, so the average of averages of pairs is the average of the whole — the coincidence is the linearity, made visible.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the centroid dossier of (0, 0), (6, 0), (0, 9)',
      steps: [
        'Average the vertices: G = ((0 + 6 + 0)/3, (0 + 0 + 9)/3) = (2, 3) — one line of arithmetic; the centroid machine needs nothing but the sum.',
        'Read the median from A: the midpoint of BC is M(3, 4.5), and AG = √13 = 3.6055513 by the distance machine — the legs from (0, 0) to (2, 3) are 2 and 3.',
        'Read the short half: GM = √13/2 = 1.8027756 — exactly half of AG, because G divides the median 2 : 1; the ratio AG/GM = 2 with no rounding, engine-pinned to seven decimals on both lengths.',
        'Census the areas: the shoelace prices the triangle at 27, the medians carve six pieces, each 27/6 = 4.5 — the six equal areas of Figure F1\u2019s tints.',
        'Check the medial triangle: its vertices are the midpoints (3, 4.5), (0, 4.5), (3, 0), and their average is ((3 + 0 + 3)/3, (4.5 + 4.5 + 0)/3) = (2, 3) — the same centroid, the linearity bonus.',
      ],
      answer: 'G(2, 3); AG = √13 = 3.6055513 and GM = √13/2 = 1.8027756 with ratio exactly 2; six equal areas 4.5; the medial triangle\u2019s centroid is (2, 3) too — every value engine-pinned.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the circumcentre: the equidistance machine                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Circumcentre: the Equidistance Machine' },
    {
      kind: 'para',
      text: 'The second centre is defined not by concurrence but by equidistance, and the geometry book already built its instrument: the perpendicular bisector of a segment is the locus of points equidistant from the segment\u2019s endpoints — a locus idea Lesson 1.5 will chase properly, but the machine needs only the equation form now. A point equidistant from A and B lies on the bisector of AB; a point equidistant from all three vertices lies on the bisector of AB AND on the bisector of AC — two lines, one intersection. The work is to write each bisector as a linear equation, and the subtraction trick does it: expand OA² and OB², cancel the squares that appear on both sides, and what remains is linear. That one trick is the whole circumcentre machine. It is worth watching once in full, because the same cancellation will power every equidistance computation in this book.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The circumcentre and the circumcircle',
      text: 'The circumcentre O of a triangle is the point equidistant from its three vertices, and the circumcircle is the circle centred there passing through all three: $OA^{2} = OB^{2} = OC^{2} = R^{2}$, with R the circumradius. The point is unique — the perpendicular bisectors of two sides are distinct lines that meet exactly once. For a right triangle the circumcentre is the midpoint of the hypotenuse and R is half of it: Thales\u2019 theorem read backwards. The circumcentre need not lie inside the triangle — inside for acute triangles, on the hypotenuse for right triangles, outside for obtuse ones — the position census of the closing section prices all three rows.',
    },

    {
      kind: 'derivation',
      title: 'The equidistance machine, proved linear',
      statement: 'Claim: the circumcentre of a triangle with vertices A, B, C is the unique solution of the two linear equations $OA^{2} = OB^{2}$ and $OA^{2} = OC^{2}$ — the subtraction of squared distances kills every quadratic term, so the machine never solves a quadratic.',
      steps: [
        {
          label: 'Write the defining property',
          formula: 'OA^{2} = OB^{2} = OC^{2}',
          explanation: 'The circumcentre is DEFINED as the point equidistant from the three vertices — the centre of the circle through them, the circumcircle. The property names the point; the equations will find it.',
        },
        {
          label: 'Subtract the first pair — the squares cancel',
          formula: '(x-x_A)^{2} + (y-y_A)^{2} = (x-x_B)^{2} + (y-y_B)^{2} \\;\\Rightarrow\\; 2(x_B - x_A)x + 2(y_B - y_A)y = x_B^{2} + y_B^{2} - x_A^{2} - y_A^{2}',
          explanation: 'Expand both sides: the x² and y² terms appear on BOTH sides and cancel, leaving a linear equation in x and y. Geometrically this line is the perpendicular bisector of AB in equation form; algebraically it is the miracle that makes the machine cheap — equidistance is quadratic, but the DIFFERENCE of equidistances is linear.',
        },
        {
          label: 'Subtract the second pair',
          formula: 'OA^{2} = OC^{2}: \\quad 2(x_C - x_A)x + 2(y_C - y_A)y = x_C^{2} + y_C^{2} - x_A^{2} - y_A^{2}',
          explanation: 'The same cancellation against C: a second linear equation, the perpendicular bisector of AC in disguise. Two distinct lines meet in exactly one point, so the machine is a 2-by-2 linear system — no quadratics, no case analysis, no guessing.',
        },
        {
          label: 'Solve on the pinned witness',
          formula: 'x = 3.5, \\qquad 6x + 12y = 63 \\Rightarrow y = 3.5, \\qquad R^{2} = 12.5, \\quad R = 3.5355339',
          explanation: 'A(1, 1), B(6, 1), C(4, 7): the first equation cancels the y-terms outright — AB is horizontal — and gives 10x = 35, so x = 3.5; the second expands to 6x + 12y = 63, hence y = 3.5. The radius follows from any vertex: R² = (2.5)² + (2.5)² = 12.5 and R = √12.5 = 3.5355339 to seven decimals, identical from all three vertices — engine-pinned.',
        },
      ],
      result: 'The circumcentre is found by two linear equations — OA² = OB² and OA² = OC² — because the squared terms cancel in every pairwise difference. The witness (1, 1), (6, 1), (4, 7) lands O(3.5, 3.5) with R² = 12.5 and R = 3.5355339. Equation (1.11) states the machine and its right-triangle clause, and Figure F2 draws the bisectors meeting.',
    },
    {
      kind: 'equation',
      latex: 'OA^{2} = OB^{2} = OC^{2}: \\ \\text{two linear equations from the pairwise differences}, \\qquad \\angle A = 90^{\\circ} \\Rightarrow O = \\frac{B + C}{2}, \\ \\ R = \\frac{BC}{2} \\tag{1.11}',
      note: 'The equidistance machine and its right-triangle clause. Subtraction of squared distances is linear, so the circumcentre always costs a 2-by-2 linear solve. When the triangle is right-angled the machine closes instantly: the circumcentre is the midpoint of the hypotenuse and R is half of it — witnessed on the 5-12-13 triangle at (2.5, 6) with R = 6.5, and on the right angle at A(1, 2) with circumcentre (4, 8) and R = √45 = 6.7082039.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the machine at full length on (1, 1), (6, 1), (4, 7)',
      steps: [
        'State the machine: OA² = OB² = OC² with O = (x, y) unknown — the defining property, Equation (1.11)\u2019s left clause, translated to two subtractions.',
        'Run the first difference: (x−1)² + (y−1)² = (x−6)² + (y−1)². The y-terms and the squares cancel, leaving x² − 2x + 1 = x² − 12x + 36, hence 10x = 35 and x = 3.5.',
        'Run the second difference: (x−1)² + (y−1)² = (x−4)² + (y−7)² expands to 6x + 12y = 63; at x = 3.5 that reads 21 + 12y = 63, so y = 3.5.',
        'The circumcentre is O(3.5, 3.5) — exactly where the two dashed bisectors of Figure F2 meet, one on the vertical bisector of AB, one on the sloped bisector of AC.',
        'Read the radius from any vertex: R² = (3.5 − 1)² + (3.5 − 1)² = 6.25 + 6.25 = 12.5, so R = √12.5 = 3.5355339; the check runs from all three — OA = OB = OC = 3.5355339, engine-pinned to seven decimals.',
      ],
      answer: 'O(3.5, 3.5) with R² = 12.5 and R = 3.5355339 — two linear equations from the equidistance property, solved, with all three radii equal.',
    },
    {
      kind: 'figure',
      caption: 'The equidistance machine, true to scale at 44 pixels per unit: the circumcircle of (1, 1), (6, 1), (4, 7) centred at O(3.5, 3.5) with radius √12.5 = 3.5355339. The two dashed bisectors meet at O — the vertical one over the horizontal side AB with its right angle marked at the midpoint, and the sloped one over AC marked likewise — and the three amber radii carry equality ticks: OA = OB = OC, all identical to seven decimals. Two linear equations, one intersection, one circle through all three vertices.',
      svg: cg103F2(
        'The circumcentre machine on (1, 1), (6, 1), (4, 7): the perpendicular bisectors meeting at O(3.5, 3.5), the circumcircle of radius 3.5355339, and the three ticked radii',
        'A triangle with vertices A(1, 1), B(6, 1) and C(4, 7) on light dashed axes, circled by the teal circumcircle. Dashed bisectors — vertical through the midpoint of AB and sloped through the midpoint of AC — meet at the orange centre O(3.5, 3.5) with red right angles where they cross their sides. Amber radii run from O to each vertex with equality ticks, the radius value 3.5355339 is printed, and notes below give the two linear equations, the squared radius 12.5 and the machine\u2019s one-intersection logic.',
      ),
    },

    {
      kind: 'para',
      text: 'The machine has a shortcut for the most examinable family of all. If the triangle is right-angled, the circumcentre is the midpoint of the hypotenuse and the circumradius is half of it — no equations. The reason is Thales\u2019 theorem, which the standard-triangles lesson proved honestly: an angle inscribed in a semicircle is right, so the circle with diameter BC passes through A exactly when the angle at A is right — which means the midpoint of BC is equidistant from all three vertices, and that is the circumcentre\u2019s definition, discovered without solving anything. The engine pins two witnesses of the family: the 5-12-13 triangle (0, 0), (5, 0), (0, 12), whose circumcentre is (2.5, 6) with R = 6.5 exactly; and the right angle at A(1, 2) with legs to B(7, 2) and C(1, 14), whose circumcentre is (4, 8) with R = √45 = 6.7082039. Figure F3 draws the first of the two; the two Illustrations below work both in full.',
    },
    {
      kind: 'figure',
      caption: 'The right-triangle clause, true to scale at 27 pixels per unit: the 5-12-13 triangle (0, 0), (5, 0), (0, 12) with its right angle marked at A. The circumcircle passes through all three vertices centred at the hypotenuse midpoint O(2.5, 6) — the amber ring sits exactly halfway along BC — and the three dashed radii carry equality ticks: R = 13/2 = 6.5 exactly, engine-pinned from all three vertices. The centre lies ON the hypotenuse, neither inside nor outside: the right-triangle row of the position census, and Thales\u2019 theorem read backwards.',
      svg: cg103F3(
        'The circumcentre of the right triangle (0, 0), (5, 0), (0, 12) sitting at the hypotenuse midpoint (2.5, 6) with circumradius 6.5',
        'A right triangle with vertices A(0, 0), B(5, 0) and C(0, 12), the right angle at A marked red. A teal circumcircle is centred at the amber-ringed midpoint of the hypotenuse, labelled O(2.5, 6), with dashed radii to all three vertices carrying equality ticks and the radius value R = 6.5 printed beside one of them. Notes below identify the pinned 5-12-13 triple, the midpoint-of-hypotenuse clause and the Thales reading.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the 5-12-13 triangle: the clause at work on (0, 0), (5, 0), (0, 12)',
      steps: [
        'Detect the right angle first: AB runs from (0, 0) to (5, 0) — horizontal; AC runs from (0, 0) to (0, 12) — vertical. The two legs meet at A along the axes themselves, so the angle at A is right by the frame\u2019s own construction, and the third side BC = 13 closes the pinned 5-12-13 triple.',
        'Apply the clause and skip the machine: the circumcentre of a right triangle is the midpoint of the hypotenuse — O = ((5 + 0)/2, (0 + 12)/2) = (2.5, 6). No equations: the clause IS the machine, already solved.',
        'Read the radius: R = half the hypotenuse = 13/2 = 6.5; verify from (2.5, 6) to A(0, 0): √(6.25 + 36) = √42.25 = 6.5 — and the same value from B and C, engine-pinned on all three.',
        'Read the Thales route: the circle with diameter BC passes through A, because an angle inscribed in a semicircle is right — the exact reason the midpoint of BC serves as circumcentre.',
        'Note the position: O(2.5, 6) lies ON the hypotenuse — the right-triangle row of the closing census: the centre sits on the boundary, neither inside nor outside.',
      ],
      answer: 'Right angle at A(0, 0); circumcentre O(2.5, 6) = the midpoint of BC; R = 6.5 exactly — the pinned 5-12-13 witness, equal from all three vertices.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the right angle away from the origin: (1, 2), (7, 2), (1, 14)',
      steps: [
        'Read the vertices: A(1, 2), B(7, 2), C(1, 14). Side AB is horizontal — both ordinates equal 2 — and side AC is vertical — both abscissas equal 1 — so the right angle sits at A, where the legs meet.',
        'Certify the right angle by the squares: AB = 5, AC = 12, BC = 13, and 5² + 12² = 25 + 144 = 169 = 13² — Pythagoras closing exactly is the coordinate proof of the right angle, independent of the picture.',
        'Apply the clause: the circumcentre is the midpoint of the hypotenuse BC — O = ((7 + 1)/2, (2 + 14)/2) = (4, 8).',
        'Read the radius: R = OA = the distance from (4, 8) to (1, 2) = √(9 + 36) = √45 = 6.7082039 — engine-pinned to seven decimals; OB and OC return the identical value.',
        'Contrast with Illustration 3: same clause, different corner. Here the right angle is NOT at the origin and the axes do not carry the legs — yet the midpoint formula does all the work regardless. The clause is address-blind, which is the whole point of coordinates.',
      ],
      answer: 'Right angle at A(1, 2); circumcentre (4, 8) = the midpoint of B(7, 2) and C(1, 14); R = √45 = 6.7082039 — engine-pinned.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The machine subtracts — never solve the quadratic',
      text: 'Two classic slips, priced once. The first: setting OA = OB instead of OA² = OB² and expanding — the squares then survive the algebra and the solver drowns in a quadratic that was never necessary. Always square-equate, subtract, cancel: the quadratic terms are guaranteed to die. The second: forgetting that the right-triangle clause makes the machine unnecessary. If the squares of the sides close as leg² + leg² = hypotenuse², the circumcentre is the hypotenuse midpoint by inspection, and grinding the full 2-by-2 system wastes a page to reach the same point. The discipline: detect the right angle first — slopes multiplying to −1, the axis-corner shape, or Pythagoras closing — then run the clause if it is there and the machine if it is not.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the orthocentre: the altitude intersection                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Orthocentre: the Altitude Intersection' },
    {
      kind: 'para',
      text: 'The third centre is the one the equidistance machine cannot reach. An ALTITUDE of a triangle is the perpendicular from a vertex to the line of the opposite side, and the three altitudes concur — geometry 3.5 closes their product at 1 through the trigonometric form of Ceva, one more ratio fact inherited from the cevian lesson. But a concurrence proved by ratios is a THat without a WHERE: coordinates name the point by intersecting two of the altitudes and auditing with the third. The instrument is the slope product test — two lines are perpendicular exactly when the product of their slopes is −1 — which turns every altitude into a linear equation through a vertex. The method is two lines, one intersection, one free audit, and the engine pins it on the witness (0, 0), (8, 0), (2, 6) whose altitudes land at H(2, 2).',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Altitude and orthocentre',
      text: 'An altitude of a triangle is the perpendicular from a vertex to the LINE of the opposite side — note line, not segment: in an obtuse triangle two of the feet fall outside the triangle, on the extensions. The orthocentre H is the point of concurrence of the three altitudes. In slope language, the altitude from A satisfies $m_{AH} \\cdot m_{BC} = -1$ (with the vertical-horizontal cases read separately), and the orthocentre is the intersection of any two altitudes — the third is the built-in audit. For a right triangle the orthocentre is the right-angle vertex itself: the two legs are altitudes of each other, and the third altitude meets them there.',
    },
    {
      kind: 'derivation',
      title: 'The altitude-intersection method, proved and audited',
      statement: 'Claim: the orthocentre of a triangle is found by writing two altitudes as linear equations through the slope product −1 test, intersecting them, and verifying that the third altitude — computed independently — passes through the same point.',
      steps: [
        {
          label: 'Translate perpendicularity into slopes',
          formula: 'm_{AH} \\cdot m_{BC} = -1, \\qquad \\text{so} \\qquad m_{AH} = -\\frac{1}{m_{BC}}',
          explanation: 'The slope product test for perpendicularity, inherited from the slope lesson of geometry: a line of slope m meets a line of slope −1/m at right angles, because the product −1 is exactly the tangent condition for 90 degrees. Horizontal against vertical is the special case the product cannot name — AB horizontal sends the altitude from C vertical, the axis-corner case of the pinned witnesses.',
        },
        {
          label: 'Write two altitudes as linear equations',
          formula: 'y - y_A = -\\frac{1}{m_{BC}}(x - x_A), \\qquad y - y_B = -\\frac{1}{m_{AC}}(x - x_B)',
          explanation: 'Each altitude is a line: through a known vertex, with a slope computed from the opposite side\u2019s address difference. No measuring, no protractor — the perpendicular is an arithmetic consequence of the two addresses that span the side.',
        },
        {
          label: 'Intersect — and audit with the third',
          formula: 'H = \\text{the intersection of the two altitude lines}',
          explanation: 'Two non-parallel lines meet exactly once, and that intersection is the orthocentre. The concurrence of ALL THREE is the theorem — trigonometric Ceva at geometry 3.5 — and coordinates turn it into a free audit: compute the third altitude independently and check that it passes through H. If it does, the computation is certified; if it does not, an arithmetic slip is exposed before it propagates.',
        },
        {
          label: 'The right-triangle clause',
          formula: '\\angle A = 90^{\\circ} \\Rightarrow H = A',
          explanation: 'In a right triangle at A, the legs AB and AC are perpendicular, so each leg is already the altitude to the other — two of the three altitudes pass through A, and the third (from A to the hypotenuse) starts there. The orthocentre is the right-angle vertex itself, no computation: the pinned witnesses (0, 0), (5, 0), (0, 12) and (1, 2), (7, 2), (1, 14) both carry their orthocentres at their right-angle corners.',
        },
      ],
      result: 'The orthocentre is the intersection of two altitudes, each written from the slope product −1 test, and audited by the third — with the right-triangle clause handing the point over at the vertex. The full run on the pinned witness (0, 0), (8, 0), (2, 6) → H(2, 2) is Illustration 5, and Figure F4 draws all three altitudes meeting.',
    },
    {
      kind: 'equation',
      latex: 'm_{AH} \\cdot m_{BC} = -1, \\quad m_{BH} \\cdot m_{AC} = -1, \\quad m_{CH} \\cdot m_{AB} = -1 \\;\\Rightarrow\\; H = \\text{their common point}; \\qquad \\angle A = 90^{\\circ} \\Rightarrow H = A \\tag{1.12}',
      note: 'The orthocentre machine: each altitude certified by the slope product −1, the orthocentre the common intersection, the third altitude the audit. Pinned witness: (0, 0), (8, 0), (2, 6) → H(2, 2) with slope AH = 1 against slope BC = −1 — the product exactly −1. Right-triangle clause: the orthocentre is the right-angle vertex, no computation.',
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the altitude dossier of (0, 0), (8, 0), (2, 6)',
      steps: [
        'Compute the altitude from A: side BC runs from (8, 0) to (2, 6) with slope (6 − 0)/(2 − 8) = −1, so the altitude has slope −1/(−1) = 1 and passes through the origin: its equation is y = x.',
        'Compute the altitude from C: side AB is horizontal — the axis-corner case — so the altitude from C(2, 6) is the vertical line x = 2.',
        'Intersect: y = x and x = 2 give H = (2, 2).',
        'Run the pinned slope check: slope AH = (2 − 0)/(2 − 0) = 1 and slope BC = −1; the product is 1 × (−1) = −1 — the perpendicularity certificate, engine-pinned.',
        'Audit with the third altitude: side AC has slope (6 − 0)/(2 − 0) = 3, so the altitude from B(8, 0) has slope −1/3: y = −(x − 8)/3. At x = 2 it gives y = −(−6)/3 = 2 — through H exactly. The concurrence is certified, not assumed.',
      ],
      answer: 'H(2, 2) — the altitudes y = x, x = 2 and y = −(x − 8)/3 concur, with slope AH × slope BC = 1 × (−1) = −1 pinned and the third-altitude audit passed.',
    },
    {
      kind: 'figure',
      caption: 'The orthocentre as the altitude intersection, true to scale at 55 pixels per unit: the triangle (0, 0), (8, 0), (2, 6) with all three altitudes drawn (deep teal) — y = x from A against BC\u2019s slope of −1, the vertical x = 2 from C, and the slope −1/3 line from B. They concur at H(2, 2), ringed in amber, with the pinned slope product 1 × (−1) = −1 badged beside it and right angles marked at the two feet — (4, 4) on BC and (2, 0) on AB. The third-altitude audit is visible: the line from B passes through H exactly as the concurrence theorem demands.',
      svg: cg103F4(
        'The orthocentre of (0, 0), (8, 0), (2, 6): the three altitudes y = x, x = 2 and y = −(x−8)/3 concurring at H(2, 2) with the pinned slope product −1',
        'A triangle with vertices A(0, 0), B(8, 0) and C(2, 6). Three deep-teal altitude lines run from the vertices, crossing at the orange point H(2, 2) ringed in amber, with red right angles marked at the foot on side BC and at the foot on AB. Slope labels annotate the altitude from A (slope 1) against side BC (slope −1), the vertical altitude x = 2, and the altitude from B with slope −1/3, and a badge records the product −1.',
      ),
    },
    {
      kind: 'para',
      text: 'The right-triangle clause deserves its own sentence of prose, because it is the orthocentre\u2019s exam costume: no computation is ever needed for a right triangle. When the angle at A is right, the legs AB and AC are perpendicular to each other — so AB, standing on AC, is already the altitude from B; AC, standing on AB, is already the altitude from A. Two altitudes pass through A, and the third — from A down to the hypotenuse — begins there too. The orthocentre IS the right-angle vertex: on (0, 0), (5, 0), (0, 12) it is (0, 0); on (1, 2), (7, 2), (1, 14) it is (1, 2). Pair this with the circumcentre clause and the right triangle closes completely: its circumcentre is the hypotenuse midpoint, its orthocentre the right-angle vertex, and the segment joining them is half the hypotenuse long — a fact the Euler section will price exactly.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the incentre: the side-weighted average                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Incentre: the Side-Weighted Average' },
    {
      kind: 'para',
      text: 'The fourth centre is the one with equal distances to the SIDES rather than the vertices, and its defining instrument is the angle bisector. A point equidistant from the two lines of an angle lies on one of that angle\u2019s bisectors — the bisectors-perpendiculars lesson proved the locus fact, and the internal bisector is the branch inside the angle. The incentre is the common point of the three internal bisectors (one more concurrence that geometry 3.5 certifies by ratios), and it is the centre of the incircle, the circle tangent to all three sides, whose common radius r is the inradius. Coordinates do two things here. First, they PROVE the address formula: the angle-bisector route run through the section formula twice leaves a weighted average in which the weight on each vertex is the length of the OPPOSITE side. Second, they price the inradius by an identity so clean it doubles as the definition: r = area divided by semiperimeter. Both results are engine-pinned below.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Incentre, incircle, inradius',
      text: 'The incentre I of a triangle is the point of concurrence of the three internal angle bisectors, and the incircle is the circle centred there tangent to all three sides; the common radius r is the inradius, so the perpendicular distances from I to the three sidelines are all equal to $r$. The address machine is the side-weighted average, $I = \\frac{aA + bB + cC}{a + b + c}$, where $a = BC$, $b = CA$, $c = AB$ — the weight on each vertex is the length of the OPPOSITE side — and the inradius is the identity $r = \\frac{\\Delta}{s}$ with $\\Delta$ the area and $s = \\frac{a+b+c}{2}$ the semiperimeter. The incentre always lies inside the triangle — the only one of the four classic centres with that guarantee shared by the centroid.',
    },
    {
      kind: 'derivation',
      title: 'The side-weighted average, proved by the angle-bisector route',
      statement: 'Claim: the incentre is the side-weighted average $I = \\frac{aA + bB + cC}{a + b + c}$, and its radius satisfies $r = \\frac{\\Delta}{s}$ — both proved by running the angle-bisector theorem through the section formula twice.',
      steps: [
        {
          label: 'The first bisector cuts the opposite side',
          formula: 'D = \\frac{bB + cC}{b + c}, \\qquad \\text{because } BD : DC = AB : AC = c : b',
          explanation: 'Let the bisector of the angle at A meet BC at D. The angle-bisector theorem — proved in the bisectors-perpendiculars lesson — splits the opposite side in the ratio of the adjacent sides: BD : DC = AB : AC = c : b. The section formula converts the ratio into an address: D is the weighted average of B and C with weights b and c.',
        },
        {
          label: 'The second bisector locates I on AD',
          formula: 'AI : ID = AB : BD = c : \\frac{ac}{b + c} = (b + c) : a',
          explanation: 'The incentre lies on the bisector from B as well. Inside triangle ABD, the line BI bisects the angle ABD (BD runs along BC, so that angle IS the angle at B), and the angle-bisector theorem applies AGAIN: AI : ID = AB : BD. The first application prices BD = ac/(b + c), so the ratio collapses to (b + c) : a — the incentre divides the bisector segment AD in a ratio made of all four weights.',
        },
        {
          label: 'Run the section formula and watch it collapse',
          formula: 'I = \\frac{a \\cdot A + (b + c) \\cdot D}{a + b + c} = \\frac{aA + bB + cC}{a + b + c}',
          explanation: 'Dividing AD internally in (b + c) : a puts I at (a·A + (b+c)·D)/(a + b + c). Substituting D = (bB + cC)/(b + c) folds the second factor into bB + cC exactly — and the weighted average stands with the SIDE LENGTHS as the vertex weights. The opposite side weights the vertex: that is the formula\u2019s shape, and now its proof.',
        },
        {
          label: 'The inradius identity by area decomposition',
          formula: '\\Delta = \\frac{ar}{2} + \\frac{br}{2} + \\frac{cr}{2} \\;\\Rightarrow\\; r = \\frac{2\\Delta}{a + b + c} = \\frac{\\Delta}{s}',
          explanation: 'The incircle\u2019s radius is the height of each of the three triangles IBC, ICA, IAB over its side as base, so the area is the sum of a·r/2 + b·r/2 + c·r/2. Solving for r gives the identity r = Δ/s — the semiperimeter in the denominator — and the identity is what prices every inradius in this lesson without ever computing a tangency point.',
        },
        {
          label: 'The pinned witness computed',
          formula: 'I = \\frac{9(6, 0) + 6(0, 9)}{\\sqrt{117} + 9 + 6} = \\frac{(54, 54)}{25.8166538} = (2.0916731,\\ 2.0916731)',
          explanation: 'For (0, 0), (6, 0), (0, 9): a = BC = √117 = 10.8166538, b = CA = 9, c = AB = 6. The weightless corner A(0, 0) contributes nothing; the legs\u2019 weights 9 and 6 land (54, 54) over the perimeter 25.8166538, and the inradius identity agrees: r = 27/12.9083269 = 2.0916731 — the same number as both coordinates, engine-pinned.',
        },
      ],
      result: 'The incentre is the side-weighted average I = (aA + bB + cC)/(a + b + c) — proved by the angle-bisector theorem run through the section formula twice — and the inradius is r = Δ/s by area decomposition. Pinned witness: (0, 0), (6, 0), (0, 9) → I(2.0916731, 2.0916731) with r = 27/12.9083269 = 2.0916731. Equation (1.13) states the machine; Figure F5 draws the incircle.',
    },
    {
      kind: 'equation',
      latex: 'I = \\frac{aA + bB + cC}{a + b + c}, \\qquad r = \\frac{\\Delta}{s}, \\quad s = \\frac{a + b + c}{2} \\tag{1.13}',
      note: 'The side-weighted average and the inradius identity. The weight on each vertex is the length of the OPPOSITE side — a, b, c against A, B, C. Pinned witnesses: (0, 0), (6, 0), (0, 9) → I(2.0916731, 2.0916731) with r = 27/12.9083269 = 2.0916731; the 3-4-5 triangle (0, 0), (4, 0), (0, 3) → I(1, 1) with r = (4 + 3 − 5)/2 = 1.',
    },
    {
      kind: 'figure',
      caption: 'The incentre of the pinned witness (0, 0), (6, 0), (0, 9), true to scale at 36 pixels per unit: the incircle sits tangent to all three sides, centred at I(2.0916731, 2.0916731) — both coordinates equal to the inradius because the legs lie on the axes, so the distances to AB and AC ARE the coordinates. The three amber radii run to the tangency points — (2.0916731, 0) on AB, (0, 2.0916731) on AC and the perpendicular foot (3.8320503, 3.2519246) on the hypotenuse 3x + 2y = 18 — each carrying the equality tick and a red right angle: the radius meets the side at 90 degrees, the tangency certificate. The inradius identity prices it: 27/12.9083269 = 2.0916731.',
      svg: cg103F5(
        'The incentre of (0, 0), (6, 0), (0, 9) with the incircle tangent to all three sides at the common radius 2.0916731',
        'A right triangle with vertices A(0, 0), B(6, 0) and C(0, 9). The teal incircle is centred at the orange point I(2.0916731, 2.0916731) ringed in amber, with amber radii to the three tangency points carrying equality ticks and red right angles where each radius meets its side. The hypotenuse is labelled 3x + 2y = 18 and the radius value is printed along the vertical radius, with notes below giving the tangency points and the inradius identity 27/12.9083269.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the side-weighted average on (0, 0), (6, 0), (0, 9)',
      steps: [
        'Name the sides: a = BC = √(36 + 81) = √117 = 10.8166538, b = CA = 9, c = AB = 6; the perimeter is 25.8166538 and the semiperimeter s = 12.9083269.',
        'Run the weighted average: I = (a·A + b·B + c·C)/(a + b + c) = (9·(6, 0) + 6·(0, 9))/25.8166538 = (54/25.8166538, 54/25.8166538) = (2.0916731, 2.0916731) — the hypotenuse-weighted corner A(0, 0) contributes nothing, and the LEGS do the weighting.',
        'Compute the inradius by the identity: the shoelace prices the area at 27, so r = Δ/s = 27/12.9083269 = 2.0916731 — the same number as both coordinates of I.',
        'Read why the coordinates equal r: the legs lie ON the axes, so the distance from I to AB (the line y = 0) is its ordinate and the distance to AC (the line x = 0) is its abscissa; both must equal r, so both coordinates ARE the inradius — the configuration, not an accident.',
        'Audit on the third side: the hypotenuse is 3x + 2y − 18 = 0, and the distance formula gives |3(2.0916731) + 2(2.0916731) − 18|/√13 = 7.5416345/3.6055513 = 2.0916731 — all three distances identical, engine-pinned.',
      ],
      answer: 'I(2.0916731, 2.0916731) with r = Δ/s = 27/12.9083269 = 2.0916731 — coordinates and inradius identical because the legs are the axes; the distance to 3x + 2y − 18 = 0 confirms the tangency.',
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the 3-4-5 witness: (0, 0), (4, 0), (0, 3) → I(1, 1), r = 1',
      steps: [
        'Name the sides: for A(0, 0), B(4, 0), C(0, 3): a = BC = 5 — the hypotenuse — b = CA = 3, c = AB = 4; the perimeter is 12 and s = 6.',
        'Run the weighted average: I = (5·(0, 0) + 3·(4, 0) + 4·(0, 3))/12 = (12/12, 12/12) = (1, 1) — the weights 3 and 4 land the point one unit out along each axis.',
        'Compute the inradius: r = Δ/s = 6/6 = 1; the right-triangle shortcut (leg + leg − hypotenuse)/2 = (4 + 3 − 5)/2 = 1 agrees — two routes, one number.',
        'Check all three distances: to AB (the line y = 0): |1| = 1; to AC (the line x = 0): |1| = 1; to the hypotenuse 3x + 4y − 12 = 0: |3 + 4 − 12|/√(9 + 16) = 5/5 = 1 — the incircle touches everything at radius 1.',
        'Note the pattern: for a right triangle with legs on the axes, I = (r, r) — the 3-4-5 gives (1, 1) and the 6-9 witness gives (2.0916731, 2.0916731), the same axis configuration at two scales.',
      ],
      answer: 'I(1, 1) with r = 1 = (4 + 3 − 5)/2 — the 3-4-5 witness, all three side distances exactly 1, engine-pinned.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the weights are the sides',
      text: 'The formula I = (aA + bB + cC)/(a + b + c) looks like the centroid with fancier weights, and the weights deserve understanding rather than memorization. They are the angle-bisector theorem\u2019s footprint: the bisector from A cuts BC in the ratio of the ADJACENT sides (c : b), and running the section formula twice — once for that foot D, once for the incentre\u2019s position on AD — leaves exactly the opposite-side lengths as the vertex weights. The hypotenuse-weighted corner contributed nothing in both Illustrations only because that vertex sat at the origin; move the triangle and the same weight moves the answer with it. Weights belong to VERTICES, not to coordinates — and that is precisely the lesson the excentres push one step further, by negating a weight and watching the centre fly outside.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the excentres: the signed weights                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Excentres: the Signed Weights' },
    {
      kind: 'para',
      text: 'Every triangle also has three EXCIRCLES — circles tangent to one side of the triangle and to the extensions of the other two — and their centres are the excentres. The excentre opposite A sits on the internal bisector of the angle at A and on the EXTERNAL bisectors at B and C, which parks it outside the triangle, on the far side of BC from A. The incentre\u2019s machinery survives with one change of sign. Signed distances are the honest bookkeeping: measure the distance to each sideline, positive on the side the triangle\u2019s interior lies on, negative across. The incentre reads (+r, +r, +r); the excentre opposite A reads (−r₁, +r₁, +r₁) — outside across BC, inside-feeling across the other two lines. Feed that sign pattern into the area identity and the signed-weight formula falls out: the side-weighted average with the weight on A negated. The engine pins the witness on the 3-4-5, where the numbers are kind and the picture is dramatic.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Excentre and excircle',
      text: 'The excentre I₁ opposite A is the centre of the excircle tangent to side BC and to the extensions of AB and AC: it lies on the internal bisector of the angle at A and on the external bisectors at B and C. In signed distances to the three sidelines it reads $(-r_1,\\; r_1,\\; r_1)$, with the exradius $r_1 = \\frac{\\Delta}{s - a}$. The address machine is the signed-weight average $I_1 = \\frac{-aA + bB + cC}{-a + b + c}$ — the side-weighted average with the weight on A negated — and cyclically $I_2 = \\frac{aA - bB + cC}{a - b + c}$, $I_3 = \\frac{aA + bB - cC}{a + b - c}$ for the other two. Every triangle has exactly three excircles, and each touches ONE side of the triangle itself and TWO extensions.',
    },
    {
      kind: 'derivation',
      title: 'The signed weights, proved by the signed-area identity',
      statement: 'Claim: the excentre opposite A is $I_1 = \\frac{-aA + bB + cC}{-a + b + c}$ with exradius $r_1 = \\frac{\\Delta}{s - a}$ — and the same signed-area identity returns the incentre\u2019s $r = \\Delta/s$ as its all-positive case.',
      steps: [
        {
          label: 'The signed-area decomposition',
          formula: '[PBC] + [PCA] + [PAB] = [ABC] = \\Delta \\quad \\text{for every point } P',
          explanation: 'Signed areas — the shoelace census of Lesson 1.2 with its walking order — are linear in the point: move P anywhere in the plane and the three signed triangle areas still sum to the triangle\u2019s area, the overlaps cancelling automatically. Inside the triangle all three are positive; outside, the area across a side flips sign.',
        },
        {
          label: 'Each signed area is side times signed height, halved',
          formula: '[PBC] = \\frac{a \\cdot d_a}{2}, \\qquad [PCA] = \\frac{b \\cdot d_b}{2}, \\qquad [PAB] = \\frac{c \\cdot d_c}{2}',
          explanation: 'Here d_a is the SIGNED perpendicular distance from P to the line BC, positive on A\u2019s side of it; similarly d_b, d_c. The master identity follows at once: a·d_a + b·d_b + c·d_c = 2Δ for EVERY point of the plane — the sides weigh the signed distances, always.',
        },
        {
          label: 'The all-positive case is the incentre',
          formula: 'a\\,r + b\\,r + c\\,r = 2\\Delta \\;\\Rightarrow\\; r = \\frac{\\Delta}{s}',
          explanation: 'The incentre\u2019s signed distances are (+r, +r, +r), so (a + b + c)r = 2Δ and r = Δ/s — the inradius identity, now proved twice over, and the same identity that priced both pinned witnesses at 2.0916731 and 1.',
        },
        {
          label: 'Flip one sign, get the excentre',
          formula: '(-a)\\,r_1 + b\\,r_1 + c\\,r_1 = 2\\Delta \\;\\Rightarrow\\; r_1 = \\frac{\\Delta}{s - a}, \\qquad I_1 = \\frac{-aA + bB + cC}{-a + b + c}',
          explanation: 'The excentre opposite A sits across BC, so its pattern is (−r₁, +r₁, +r₁), and the identity gives r₁ = 2Δ/(−a + b + c) = Δ/(s − a). The point itself: signed distance to a fixed line is an AFFINE function of the address, so a weighted average of vertices carries the same-weighted average of signed distances — and (−aA + bB + cC)/(−a + b + c) reads (−2Δ, 0, 0) and (0, 0, 2Δ) contributions exactly: the (−r₁, +r₁, +r₁) pattern. Three non-parallel sidelines determine a point, so that weighted average IS the excentre.',
        },
        {
          label: 'The 3-4-5 witness computed',
          formula: 'I_1 = \\frac{3(4, 0) + 4(0, 3)}{-5 + 3 + 4} = \\frac{(12, 12)}{2} = (6, 6), \\qquad r_1 = \\frac{6}{6 - 5} = 6',
          explanation: 'a = 5, b = 3, c = 4, Δ = 6: the negated weight on A(0, 0) contributes nothing, the surviving weights 3 and 4 land (6, 6), and the exradius is 6 — the semiperimeter itself, because s − a = 1. The distance check to the hypotenuse closes the certification in Illustration 8.',
        },
      ],
      result: 'The excentre opposite A is the side-weighted average with A\u2019s weight negated — I₁ = (−aA + bB + cC)/(−a + b + c), with r₁ = Δ/(s − a) — proved from the signed-area identity whose all-positive case is the inradius. The 3-4-5 witness lands (6, 6) with r₁ = 6, and Figure F6 draws the excircle against the side and the two extensions.',
    },
    {
      kind: 'figure',
      caption: 'The excentre picture for the 3-4-5 triangle, true to scale at 36 pixels per unit: the excircle opposite A(0, 0) is centred at I₁(6, 6) with exradius r₁ = 6 — larger than the whole triangle, as excircles always are. It touches the hypotenuse BC (the line 3x + 4y = 12) at the foot (2.4, 1.2), which lies ON the segment, and touches the EXTENSIONS of AB at (6, 0) and of AC at (0, 6) — the dashed orange arms. The three amber radii carry equality ticks and red right angles at all three tangencies: one radius, three touches, one side and two extensions — the excircle\u2019s signature. The distance check |3·6 + 4·6 − 12|/5 = 6 certifies the radius by machine.',
      svg: cg103F6(
        'The excircle opposite A of the 3-4-5 triangle: centred at I\u2081(6, 6) with exradius 6, tangent to the hypotenuse at (2.4, 1.2) and to the extensions of the legs at (6, 0) and (0, 6)',
        'A small right triangle with vertices A(0, 0), B(4, 0) and C(0, 3) on light dashed axes, dwarfed by the large teal excircle centred at the orange point I\u2081(6, 6). Dashed orange extensions continue the legs beyond B and beyond C; amber radii run from I\u2081 to the three tangency points with equality ticks and red right angles, and the hypotenuse is labelled 3x + 4y = 12. Notes below give the tangency points, the signed-weight arithmetic and the pinned distance check.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 8 — the excentre opposite A of the 3-4-5: (6, 6) with r₁ = 6',
      steps: [
        'Name the signed pattern: the excentre opposite A is outside across BC and inside-feeling across the other two sidelines — signed distances (−r₁, +r₁, +r₁), the definition in three signs.',
        'Run the signed weights: I₁ = (−5·(0, 0) + 3·(4, 0) + 4·(0, 3))/(−5 + 3 + 4) = (12, 12)/2 = (6, 6) — the negated hypotenuse-weight vanishes at the origin, the legs\u2019 weights land the point.',
        'Compute the exradius: r₁ = Δ/(s − a) = 6/(6 − 5) = 6 — for a right triangle the exradius opposite the right angle is the semiperimeter s = 6, the identity\u2019s cleanest case.',
        'Run the pinned distance check: the hypotenuse is 3x + 4y − 12 = 0, and the distance formula gives |3·6 + 4·6 − 12|/√(9 + 16) = 30/5 = 6 = r₁ exactly — engine-pinned, the excircle touching the hypotenuse\u2019s line at radius 6.',
        'Locate the tangencies: the foot of the perpendicular from (6, 6) to the hypotenuse is (6, 6) − (30/25)(3, 4) = (2.4, 1.2), which lies ON the segment BC; the circle touches y = 0 at (6, 0) and x = 0 at (0, 6), both on EXTENSIONS of the legs. One side touched, two extensions — drawn in Figure F6.',
      ],
      answer: 'I₁(6, 6) with r₁ = 6 = s; the distance to 3x + 4y − 12 = 0 is exactly 6; tangencies at (2.4, 1.2) on the side itself and (6, 0), (0, 6) on the extensions — engine-pinned.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the Euler line, computed                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Euler Line, Computed' },
    {
      kind: 'para',
      text: 'Five centres have been computed one at a time, each from its own defining property. The chapter\u2019s deepest result connects three of them for free. The Euler line of a triangle is the straight line carrying the orthocentre H, the centroid G and the circumcentre O — three points that no definition ever forced to align, yet always collinear, with the centroid dividing the segment HO in the fixed ratio HG : GO = 2 : 1, twice as close to the circumcentre as to the orthocentre. Euler found it by hand in the eighteenth century; coordinates prove it in two moves: a vector identity that hands over H from O and the vertices, and the average formula that hands over G. The engine pins the whole story on the witness (0, 0), (8, 0), (2, 6), whose three centres all land on the horizontal y = 2 — H(2, 2), G(3.3333333, 2), O(4, 2) — and whose distances come out 4/3 and 2/3, the ratio 2 : 1 exactly.',
    },
    {
      kind: 'derivation',
      title: 'The Euler line, proved by the vector identity',
      statement: 'Claim: for every triangle, $H = A + B + C - 2O$ — where O is the circumcentre as a position vector — and therefore $G = \\frac{H + 2O}{3}$: the centroid divides HO internally in the ratio HG : GO = 2 : 1, so H, G, O are collinear.',
      steps: [
        {
          label: 'Assemble the three addresses on the witness',
          formula: 'H = (2, 2), \\qquad G = \\left(\\frac{10}{3}, 2\\right), \\qquad O = (4, 2)',
          explanation: 'On (0, 0), (8, 0), (2, 6): the orthocentre is Illustration 5\u2019s H(2, 2); the centroid is the plain average (10/3, 2) = (3.3333333, 2); the circumcentre comes from the equidistance machine — OA² = OB² gives x = 4, and OA² = OC² gives 16 + y² = 4 + (y − 6)², hence y = 2. All three ordinates read 2: the line announces itself.',
        },
        {
          label: 'The identity that hands over H',
          formula: 'H = A + B + C - 2O',
          explanation: 'For ANY triangle: the point Q = A + B + C − 2O satisfies the altitude conditions. Its difference from C is A + B − 2O, and the dot product with the side direction A − B gives (A + B − 2O)·(A − B) = |A − O|² − |B − O|² = R² − R² = 0 — the last equality is exactly the circumcentre\u2019s definition. So Q lies on the altitude from C, and the same computation against the other two sides puts it on all three altitudes: Q is H. The circumcentre\u2019s equidistance, which defined O, now builds H.',
        },
        {
          label: 'Average, and the ratio appears',
          formula: 'G = \\frac{A + B + C}{3} = \\frac{(H + 2O)}{3}, \\qquad HG : GO = 2 : 1',
          explanation: 'Substitute the identity: A + B + C = H + 2O, so the centroid\u2019s average formula reads G = (H + 2O)/3 — the internal section formula dividing the segment from H to O in the ratio 2 : 1 counted from H. Collinearity is no longer an observation but a definition: G sits ON segment HO by construction.',
        },
        {
          label: 'The pinned ratio, measured',
          formula: 'HG = \\frac{4}{3} = 1.3333333, \\qquad GO = \\frac{2}{3} = 0.6666667, \\qquad HG = 2 \\cdot GO',
          explanation: 'On the witness the three centres sit on y = 2, so the distances are plain abscissa differences: from 2 to 10/3 is 4/3 = 1.3333333; from 10/3 to 4 is 2/3 = 0.6666667. The ratio is exactly 2 — engine-pinned to seven decimals on both lengths, and the section machine confirms: (H + 2O)/3 = ((2 + 8)/3, (2 + 4)/3) = (10/3, 2) = G.',
        },
      ],
      result: 'H, G, O are collinear for every triangle, with G = (H + 2O)/3 dividing HO in the ratio HG : GO = 2 : 1 — proved by the vector identity H = A + B + C − 2O and the centroid\u2019s average. Pinned witness: (0, 0), (8, 0), (2, 6) → H(2, 2), G(3.3333333, 2), O(4, 2), HG = 1.3333333 = 2 × 0.6666667 = 2·GO. Equation (1.14) states the machinery; Figure F7 draws the line.',
    },
    {
      kind: 'equation',
      latex: 'H = A + B + C - 2O, \\qquad G = \\frac{H + 2O}{3}, \\qquad HG = 2\\,GO; \\qquad O = (0, 0) \\;\\Rightarrow\\; H = A + B + C \\tag{1.14}',
      note: 'The Euler-line machinery: the vector identity builds H from O and the vertices, the section form builds G from H and O, and the ratio 2 : 1 rides on both. The final clause is the origin special case — circumcentre at O(0, 0) makes the orthocentre the plain sum of the three vertices: (3, 4), (−4, 3), (5, 0) → H = (4, 7), both altitudes verified below.',
    },
    {
      kind: 'figure',
      caption: 'The Euler line of the pinned witness (0, 0), (8, 0), (2, 6), true to scale at 45 pixels per unit: the orthocentre H(2, 2) from the altitudes, the centroid G(3.3333333, 2) from the average, and the circumcentre O(4, 2) from the equidistance machine — all three on the horizontal y = 2, with the orange Euler line running through them. The deep-teal measure arrows show HG = 4/3 = 1.3333333 against GO = 2/3 = 0.6666667: the 2 : 1 ratio badged at the right. The centroid divides the segment HO internally, twice as close to the circumcentre as to the orthocentre — the identity G = (H + 2O)/3 made visible.',
      svg: cg103F7(
        'The Euler line of (0, 0), (8, 0), (2, 6): the orthocentre, centroid and circumcentre collinear on y = 2 with HG = 2·GO',
        'A triangle with vertices A(0, 0), B(8, 0) and C(2, 6). An orange horizontal Euler line carries three marked points — the ink orthocentre H(2, 2) in an amber ring, the orange centroid G(3.3333333, 2) and the teal circumcentre O(4, 2) — with deep-teal measure arrows above showing HG = 4/3 against GO = 2/3 and a 2 : 1 badge on the line. Notes below give the three addresses, the pinned distances and the section machine G = (H + 2O)/3.',
      ),
    },
    {
      kind: 'para',
      text: 'The identity\u2019s final clause deserves its own stage. When the circumcentre sits at the ORIGIN, the general machine H = A + B + C − 2O collapses its last term and the orthocentre becomes the plain sum of the three vertex addresses — add the coordinates, no equations, no altitudes. The clause is honest only when the premise is checked first: all three vertices must lie at the same distance from the origin, because that is what makes the origin the circumcentre. The engine\u2019s witness is a small marvel of Pythagorean casting: (3, 4), (−4, 3) and (5, 0) all sit at distance exactly 5 from O — 9 + 16, 16 + 9, and 25 + 0 — so the circle x² + y² = 25 is their circumcircle with its centre already at the origin, and the identity hands over H = (3 − 4 + 5, 4 + 3 + 0) = (4, 7). The derivation proves the clause properly, and the two altitude slope checks — the ones the pin engine demands — are the audit.',
    },
    {
      kind: 'derivation',
      title: 'The origin identity: H = A + B + C when the circumcentre is the origin',
      statement: 'Claim: if the circumcentre of a triangle is the origin — so that the vertex vectors satisfy $|A| = |B| = |C| = R$ — then the orthocentre is the sum of the vertices, $H = A + B + C$.',
      steps: [
        {
          label: 'The premise is the equidistance',
          formula: '|A|^{2} = |B|^{2} = |C|^{2} = R^{2}',
          explanation: 'A triangle whose three vertices are all at distance R from the origin has the origin as its circumcentre — that is the equidistance property, Equation (1.11), read with O = (0, 0). The witness: (3, 4) at √(9 + 16) = 5, (−4, 3) at √(16 + 9) = 5, (5, 0) at √25 = 5 — all exactly 5.',
        },
        {
          label: 'Test the sum on the altitude from C',
          formula: '(H - C) \\cdot (A - B) = (A + B) \\cdot (A - B) = |A|^{2} - |B|^{2} = R^{2} - R^{2} = 0',
          explanation: 'Propose H = A + B + C. The altitude from C is perpendicular to AB, and the dot product certifies it: the difference-of-squares cancels to zero BECAUSE the two vertices share the circumradius. The proposed point lies on the altitude from C.',
        },
        {
          label: 'The cyclic argument closes it',
          formula: '(H - A) \\cdot (B - C) = |B|^{2} - |C|^{2} = 0, \\qquad (H - B) \\cdot (C - A) = 0',
          explanation: 'The same computation against the other two sides: H − A = B + C is perpendicular to BC, and H − B = A + C is perpendicular to AC — every cancellation powered by the common radius. A point on all three altitudes is the orthocentre; the sum of the vertices IS that point.',
        },
        {
          label: 'Compute and audit on the pinned witness',
          formula: 'H = (3 - 4 + 5,\\ 4 + 3 + 0) = (4, 7)',
          explanation: 'Adding the addresses: (4, 7). The audit the engine pins, in both places: the altitude from C(5, 0) has slope −7 against AB\u2019s slope 1/7 — y = −7(x − 5) gives y(4) = 7 ✓; the altitude from A(3, 4) has slope 3 against BC\u2019s slope −1/3 — y − 4 = 3(x − 3) gives y(4) = 7 ✓. Both land exactly, and Figure F8 draws the circle, the sum-point and the two audited altitudes.',
        },
      ],
      result: 'When the circumcentre is the origin, H = A + B + C — proved by three dot products that each cancel the common radius against itself. Pinned witness: (3, 4), (−4, 3), (5, 0), all at distance 5, give H = (4, 7), with the altitude slope checks from (5, 0) (slope −7 against 1/7) and from (3, 4) (slope 3 against −1/3) both landing at 7.',
    },
    {
      kind: 'figure',
      caption: 'The circumcentre-at-origin identity on its pinned witness, true to scale at 30 pixels per unit: the three vertices (3, 4), (−4, 3) and (5, 0) sit on the circle x² + y² = 25 — their three dashed amber radii from the origin carry triple equality ticks, every radius exactly 5 — and the orthocentre H(4, 7) is ringed above the circle, the plain coordinate sum (3 − 4 + 5, 4 + 3 + 0). The two audited altitudes (deep teal) run through H: the slope −7 line from C(5, 0) and the slope 3 line from A(3, 4), each certified against its side\u2019s slope (1/7 and −1/3). The circumcentre built the identity; the identity built the orthocentre; the altitudes certified them both.',
      svg: cg103F8(
        'The identity H = A + B + C on (3, 4), (−4, 3), (5, 0): three radii of length 5 from the origin, the sum-point H(4, 7), and the two audited altitudes',
        'A teal circle of radius 5 centred at the origin on faint dashed axes, with three vertices on it — A(3, 4), B(−4, 3) and C(5, 0) — joined into a lightly shaded triangle. Dashed amber radii run from the origin to each vertex with triple equality ticks labelled all radii = 5. The orange point H(4, 7) sits ringed in amber above the circle with its sum formula printed, and two deep-teal altitude lines through H are annotated with their slopes −7 and 3.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 9 — the full Euler dossier of (0, 0), (8, 0), (2, 6)',
      steps: [
        'Compute the centroid: G = ((0 + 8 + 2)/3, (0 + 0 + 6)/3) = (10/3, 2) = (3.3333333, 2) — the average, one line.',
        'Compute the circumcentre: the perpendicular bisector of AB gives x = 4; then OA² = OC² reads 16 + y² = 4 + (y − 6)², which collapses to y = 2. So O = (4, 2), with R² = 16 + 4 = 20 and R = 4.4721359.',
        'Compute the orthocentre: slope BC = −1 gives the altitude from A the slope 1 (y = x); AB horizontal gives the altitude from C the line x = 2; they meet at H(2, 2), and the audit altitude from B — slope −1/3 — passes through (2, 2) too.',
        'Test the line: all three ordinates equal 2 — collinear on y = 2, the Euler line horizontal, nobody planned it.',
        'Measure and machine: HG = 4/3 = 1.3333333, GO = 2/3 = 0.6666667, the ratio exactly 2 : 1; and G = (H + 2O)/3 = ((2 + 8)/3, (2 + 4)/3) = (10/3, 2) — every value engine-pinned.',
      ],
      answer: 'H(2, 2), G(3.3333333, 2), O(4, 2) collinear with HG = 1.3333333 = 2 × 0.6666667 = 2·GO and G = (H + 2O)/3 — the Euler line, pinned end to end.',
    },
    {
      kind: 'example',
      title: 'Illustration 10 — the origin identity witness: (3, 4), (−4, 3), (5, 0) → H(4, 7)',
      steps: [
        'Check the premise first: (3, 4) at √(9 + 16) = 5, (−4, 3) at √(16 + 9) = 5, (5, 0) at √25 = 5 — all three at distance exactly 5, so the origin IS the circumcentre and the identity is licensed.',
        'Run the identity: H = A + B + C = (3 + (−4) + 5, 4 + 3 + 0) = (4, 7) — addition only.',
        'Audit the altitude from C(5, 0): the side AB from (3, 4) to (−4, 3) has slope (3 − 4)/(−4 − 3) = 1/7, so the altitude has slope −7: y = −7(x − 5). At x = 4 it gives y = 7 — through H.',
        'Audit the altitude from A(3, 4): the side BC from (−4, 3) to (5, 0) has slope (0 − 3)/(5 + 4) = −1/3, so the altitude has slope 3: y − 4 = 3(x − 3). At x = 4 it gives y = 7 — through H again.',
        'Both audits land at 7, engine-pinned: the sum of the vertices is certified as the orthocentre, and the third altitude (from B, perpendicular to AC\u2019s slope −1/3, hence slope 3 through (−4, 3)) passes through (4, 7) by the same cancellation — the concurrence is the identity\u2019s guarantee.',
      ],
      answer: 'H = (4, 7) = the sum of (3, 4), (−4, 3), (5, 0); both pinned altitude audits — slope −7 against 1/7 and slope 3 against −1/3 — land at 7 exactly.',
    },

    /* -------------------------------------------------------------- */
    /* 7. which centre where: the census                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Which Centre Where: the Census' },
    {
      kind: 'para',
      text: 'The five machines answer WHERE the centres are; the census answers where they SIT — inside the triangle, on its boundary, or outside — and the answer is the triangle\u2019s shape talking. The classifier is the squares: compute the three side squares and compare the largest against the sum of the other two. Closing exactly (leg² + leg² = hypotenuse²) certifies a right angle; falling short means acute; overshooting means obtuse. On the census witness (0, 0), (10, 0), (2, 3): the sides are √13 = 3.6055513, √73 = 8.5440037 and 10, and 100 > 13 + 73 = 86 — obtuse at C, and the census will place the circumcentre outside across AB and the orthocentre outside beyond C. The centroid and the incentre are the faithful two: inside for EVERY triangle, because averages and weighted averages of the vertices carry positive weights that sum to more than their denominator and cannot leave the convex hull. The other two travel with the shape, and the excentres never come inside at all.',
    },
    {
      kind: 'table',
      caption: 'The five-centres formula table — the lesson\u2019s machines in one grid. Each row: the centre\u2019s definition, its address machine, its right-triangle clause, and the pinned witness that certifies it. The Euler line runs across three of the rows (H, G, O) with the fixed ratio 2 : 1 — Equation (1.14).',
      head: ['centre', 'defined by', 'address machine', 'right-triangle case', 'pinned witness'],
      rows: [
        ['centroid G', 'the medians concur; 2 : 1 on each median', 'the average (A + B + C)/3 — Equation (1.10)', 'the average, no clause needed', '(0, 0), (6, 0), (0, 9) → (2, 3)'],
        ['circumcentre O', 'OA² = OB² = OC² — Equation (1.11)', 'two linear equations from the pairwise differences', 'the hypotenuse midpoint; R = half of it', '(1, 1), (6, 1), (4, 7) → (3.5, 3.5), R = 3.5355339'],
        ['orthocentre H', 'the altitudes concur — Equation (1.12)', 'slope product −1, intersect two, audit the third', 'the right-angle vertex itself', '(0, 0), (8, 0), (2, 6) → (2, 2)'],
        ['incentre I', 'equal distances to the three sides — Equation (1.13)', 'I = (aA + bB + cC)/(a + b + c); r = Δ/s', 'I = (r, r) when the legs are the axes', '(0, 0), (6, 0), (0, 9) → (2.0916731, 2.0916731)'],
        ['excentre I₁', 'signed distances (−r₁, +r₁, +r₁)', 'I₁ = (−aA + bB + cC)/(−a + b + c); r₁ = Δ/(s − a)', 'r₁ = s opposite the right angle', 'the 3-4-5 → (6, 6) with r₁ = 6'],
      ],
    },
    {
      kind: 'para',
      text: 'The census itself, in three columns. The right-triangle column is the cheapest — every right-triangle clause of this lesson lands there at once: the circumcentre ON the hypotenuse (its midpoint, R half of it), the orthocentre AT the right-angle vertex, and the Euler segment between them is half the hypotenuse long. The obtuse column is where the drama lives: the circumcentre crosses the longest side and the orthocentre sails out past the obtuse vertex, the two of them still shackled to the centroid by the same 2 : 1 ratio — the Euler line does not care where its endpoints wander. And the Euler-line census in one line: O at the origin turns H into the plain sum of the vertices, the identity the L5 exercises will run on (3, 4), (−4, 3), (5, 0) → (4, 7).',
    },
    {
      kind: 'table',
      caption: 'The position census table — where each centre sits, by the triangle\u2019s angle shape. Two centres are faithful (always inside); two travel (inside, boundary, outside as the triangle sharpens); the excentres never come inside. The classifier that fills the columns is the side-square test: largest square against the sum of the other two.',
      head: ['centre', 'acute triangle', 'right triangle', 'obtuse triangle'],
      rows: [
        ['centroid G', 'inside — always', 'inside', 'inside — always'],
        ['incentre I', 'inside — always', 'inside', 'inside — always'],
        ['circumcentre O', 'inside', 'ON the hypotenuse — its midpoint', 'outside, across the longest side'],
        ['orthocentre H', 'inside', 'AT the right-angle vertex', 'outside, beyond the obtuse vertex'],
        ['excentres I₁, I₂, I₃', 'outside — all three, always', 'outside — all three, always', 'outside — all three, always'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The six costumes, with the pinned numbers',
      text: '(1) The centroid average: add the three addresses, divide by 3 — (0, 0), (6, 0), (0, 9) → (2, 3); the trap is the median ratio — the point dividing a median 2 : 1 from the VERTEX is G, the same ratio read from the midpoint is not. (2) The circumcentre machine: equate SQUARES, subtract, cancel — (1, 1), (6, 1), (4, 7) → (3.5, 3.5) with R² = 12.5, R = 3.5355339; the trap is solving the quadratic that subtraction kills for free. (3) The right-triangle clause: circumcentre = hypotenuse midpoint, R = half of it — (0, 0), (5, 0), (0, 12) → (2.5, 6) with R = 6.5, and (1, 2), (7, 2), (1, 14) → (4, 8) with R = √45 = 6.7082039; spot the right angle first by slopes or by the squares closing. (4) The orthocentre: one slope product −1 per altitude, intersect two, audit with the third — (0, 0), (8, 0), (2, 6) → (2, 2) with slope AH = 1 against slope BC = −1; for a right triangle the answer is the right-angle vertex, no computation. (5) The incentre weights: the weight on a vertex is the OPPOSITE side — (0, 0), (6, 0), (0, 9) → (2.0916731, 2.0916731) with r = 27/12.9083269 = 2.0916731; the trap is weighting by the adjacent sides, and the 3-4-5 witness (1, 1) with r = 1 is the fastest check. (6) The Euler ratio: HG : GO = 2 : 1 with G = (H + 2O)/3 — 4/3 against 2/3 on the pinned trio — and O at the origin makes H the plain sum of the vertices: (3, 4), (−4, 3), (5, 0) → (4, 7). Run the pinned witnesses before trusting any keystroke.',
    },

    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The centroid of the triangle with vertices (0, 0), (6, 0) and (0, 9) sits at',
          options: [
            '(3, 3) — the average of the two legs\u2019 midpoints',
            '(2, 2) — one third of the way along the shortest median',
            '(6, 3) — twice the average of the legs\u2019 midpoints',
            '(2.5, 3) — the average of the median feet',
            '(2, 3) — the plain average of the three vertex addresses',
          ],
          answer: 4,
          explain: 'The centroid machine is the simplest of the five: add the three addresses coordinate by coordinate and divide by 3 — ((0 + 6 + 0)/3, (0 + 0 + 9)/3) = (2, 3) — option (e). Option (a) averages the two leg midpoints (3, 0) and (0, 4.5) to (1.5, 2.25), not (3, 3), and no correct formula does that anyway. Option (b) invents a fraction of a median without saying which — the true one-third point on a median from a vertex is G itself. Option (c) is the anticomplementary ghost: it doubles where it should divide. Option (d) averages the feet of the medians — a point with no theorem behind it. The engine\u2019s dossier pins it: G(2, 3), and each of the three medians passes through (2, 3) at exactly a 2 : 1 split from its vertex.',
        },
        {
          q: 'In any right triangle, the circumcentre sits',
          options: [
            'at the right-angle vertex — the legs are equal radii there',
            'at the midpoint of the longer leg — R is half of it',
            'at the midpoint of the hypotenuse — R is half of it',
            'outside the triangle, opposite the sharpest acute angle',
            'nowhere predictable — it must be solved from the bisectors like any triangle\u2019s',
          ],
          answer: 2,
          explain: 'The right-angle clause is the chapter\u2019s fastest theorem: the hypotenuse subtends a diameter at the right angle, so the point equidistant from all three vertices is exactly the hypotenuse\u2019s midpoint — option (c) — and R is half of it. The pinned witnesses: (0, 0), (5, 0), (0, 12) → O(2.5, 6) with R = 6.5; (1, 2), (7, 2), (1, 14) → O(4, 8) with R = √45 = 6.7082039. Option (a) is the ORTHOCENTRE\u2019s address, not the circumcentre\u2019s — the two centres trade places in a right triangle, one at the vertex, one at the hypotenuse midpoint. Options (b) and (d) have no theorem behind them; option (e) forgets that the two-equation machine, when fed a right angle, collapses to the midpoint for free.',
        },
        {
          q: 'The incentre of a triangle with vertices A, B, C and opposite sides a, b, c is computed as',
          options: [
            'the plain coordinate average (A + B + C)/3 — every centre is an average',
            '(a·A + b·B + c·C)/(a + b + c) — each vertex weighted by its OPPOSITE side',
            '(b·A + c·B + a·C)/(a + b + c) — each vertex weighted by an adjacent side',
            'the average of the three side midpoints',
            '(a²·A + b²·B + c²·C)/(a² + b² + c²) — the squares encode the angles',
          ],
          answer: 1,
          explain: 'The angle-bisector route proves the weights are the sides ACROSS from each vertex: I = (a·A + b·B + c·C)/(a + b + c) — option (b). The pinned dossier ran it on (0, 0), (6, 0), (0, 9): sides √117 = 10.8166538, 9 and 6 hand over I = (2.0916731, 2.0916731), with the inradius identity r = Δ/s = 27/12.9083269 = 2.0916731 matching the distance to both axes. Option (a) is the CENTROID\u2019s machine — the conflating of centres is the classic trap. Option (c) weights by adjacent sides, which tilts the point off the bisectors; option (d) is the medial triangle\u2019s centroid, a different point; option (e) has no theorem. The symmetry check: the 3-4-5 triangle (0, 0), (4, 0), (0, 3) lands I(1, 1) with r = 1 — weights and witnesses agreeing to seven decimals.',
        },
        {
          q: 'The orthocentre of a right triangle is',
          options: [
            'the midpoint of the hypotenuse — the altitudes are perpendicular bisectors there',
            'the right-angle vertex itself — the two legs are already altitudes',
            'the incentre — the angle bisectors meet where the altitudes do',
            'undefined — two altitudes come out parallel in a right triangle',
            'outside the triangle, opposite the hypotenuse',
          ],
          answer: 1,
          explain: 'Stand at the right angle A: the altitude from B is the leg BA itself (it meets CA at 90°) and the altitude from C is the leg CA itself — so the two \u201caltitudes\u201d intersect AT A, before any line is drawn — option (b). The general dossier\u2019s audit clause confirms it: slope products of the leg pairs are already −1. Option (a) is the CIRCUMCENTRE again — in a right triangle the two centres swap: H goes to the vertex, O to the hypotenuse midpoint, and the Euler line simply shrinks to the median from the right angle. Option (c) confuses the bisectors with the altitudes; option (d) is false — no altitude pair in a triangle is parallel; option (e) describes an obtuse triangle\u2019s orthocentre, not a right one\u2019s.',
        },
        {
          q: 'On the Euler line of any non-equilateral triangle, the ratio HG : GO is always',
          options: [
            '1 : 1 — the orthocentre bisects the segment from G to O',
            '3 : 1 — the centroid three times as far from O as from H',
            '2 : 1, with G = (H + 2O)/3 — the centroid one third of the way from H to O',
            '2 : 3 — the centroid closer to H than to O',
            'variable — the ratio changes with the triangle\u2019s shape',
          ],
          answer: 2,
          explain: 'Euler\u2019s theorem is a fixed ratio, not a tendency: HG : GO = 2 : 1 always — option (c) — so the centroid sits exactly one third of the way from H to O, or equivalently G = (H + 2O)/3. The pinned dossier walked it: on (0, 0), (8, 0), (2, 6) the centres are H(2, 2), G(10/3, 2) = (3.3333333, 2) and O(4, 2) — collinear on y = 2, with HG = 4/3, GO = 2/3, ratio exactly 2. Option (a) would make G the midpoint, which is false; option (b) reverses the inequality\u2019s size; option (d) flips the ratio; option (e) mistakes the POSITIONS (which do vary) for the RATIO (which never does). And the origin identity closes the chapter\u2019s loop: when O = (0, 0), H = A + B + C — witness (3, 4), (−4, 3), (5, 0) → H(4, 7), all three vertices at distance exactly 5.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises — Averages, Machines, the Euler Line',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Compute the centroid of the triangle with vertices (1, 2), (5, 2) and (3, 8), and verify it by reading the 2 : 1 split on the median from (3, 8).',
            solution: [
              'Average the addresses coordinate by coordinate — the centroid machine needs no bisectors: G = ((1 + 5 + 3)/3, (2 + 2 + 8)/3) = (3, 4).',
              'Take the median from C(3, 8) to the midpoint of AB: midpoint of (1, 2) and (5, 2) is (3, 2), so the median runs vertically from (3, 8) to (3, 2).',
              'Read the split: G(3, 4) divides it — CG = 8 − 4 = 4 from the vertex and GM = 4 − 2 = 2 from the midpoint, the ratio 2 : 1 exactly.',
              '∴ G(3, 4), and the median check certifies the average.',
            ],
            answer: 'G(3, 4); on the vertical median from (3, 8) the split is CG = 4 against GM = 2 — the 2 : 1 law, verified.',
          },
          {
            q: 'The right triangle with vertices A(0, 0), B(6, 0) and C(0, 8) carries two centres for free. Name the orthocentre and the circumcentre with their addresses, and give R.',
            solution: [
              'Right angle at A: the legs AB and AC are themselves altitudes, so the orthocentre is the vertex — H = A = (0, 0), no computation.',
              'The hypotenuse BC runs from (6, 0) to (0, 8); its midpoint is O = (3, 4) — the circumcentre, by the right-angle clause.',
              'The radius is half the hypotenuse: BC = the square root of 6² + 8² = 10, so R = 5 — confirmed directly: OA = OB = OC = the square root of 3² + 4² = 5.',
              '∴ H(0, 0), O(3, 4), R = 5 — the two centres at the two ends of the median from A, the Euler line already visible between them.',
            ],
            answer: 'H(0, 0) at the right-angle vertex; O(3, 4) at the hypotenuse midpoint; R = 5.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Find the circumcentre of the right triangle (0, 0), (8, 0), (0, 6) two ways — by the clause and by the equidistance machine — and reconcile the two answers.',
            solution: [
              'Route 1, the clause: right angle at the origin, hypotenuse from (8, 0) to (0, 6) has midpoint (4, 3) — that is O, with R = half of BC = half of the square root of 64 + 36 = half of 10 = 5.',
              'Route 2, the machine: equate OA² = OB² → x² + y² = (x − 8)² + y² gives x = 4; equate OA² = OC² → x² + y² = x² + (y − 6)² gives y = 3.',
              'Both routes land O(4, 3); the machine\u2019s two linear equations and the clause\u2019s one midpoint agree to the digit, and R² = 4² + 3² = 25 fixes R = 5.',
              '∴ O(4, 3), R = 5 — see Figure S1 for the circle through all three vertices.',
            ],
            answer: 'O(4, 3) both ways; R = 5 (R² = 25).',
            figures: [
              {
                caption: 'Solved on the figure: the 8-6-10 right triangle with its circumcircle of radius 5 centred at the hypotenuse midpoint O(4, 3) — the three amber radii ticked equal, the clause and the machine landing on the same point.',
                svg: cg103S1(
                  'The circumcentre of (0, 0), (8, 0), (0, 6) at the hypotenuse midpoint (4, 3) with R = 5 and three ticked radii',
                  'A right triangle with legs 8 and 6 on dashed axes, circled by the teal circumcircle of radius 5 centred at O(4, 3) on the hypotenuse. Amber radii run to all three vertices with equality ticks, a red right angle marks the foot of the vertical bisector on AB, and notes give the clause route and the machine route.',
                ),
              },
            ],
          },
          {
            q: 'For the triangle (0, 0), (10, 0), (2, 6), locate the centroid by the 2 : 1 median split and confirm it by the coordinate average.',
            solution: [
              'Take the median from C(2, 6) to the midpoint of AB: midpoint of (0, 0) and (10, 0) is (5, 0).',
              'Walk two thirds from the vertex: G = C + (2/3)((5, 0) − (2, 6)) = (2 + 2, 6 − 4) = (4, 2).',
              'Confirm by the average: ((0 + 10 + 2)/3, (0 + 0 + 6)/3) = (4, 2) — the same address from two independent machines.',
              '∴ G(4, 2); the 2 : 1 split and the plain average are one theorem in two costumes.',
            ],
            answer: 'G(4, 2) — by the median walk and by the average, identically.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'The triangle (1, 1), (5, 1), (1, 5) is right-angled at (1, 1). Find its circumcentre and R without solving any equation.',
            solution: [
              'Spot the right angle first: the legs run horizontally and vertically from (1, 1) — slopes 0 and undefined — so the clause applies.',
              'The hypotenuse joins (5, 1) to (1, 5); its midpoint is O = ((5 + 1)/2, (1 + 5)/2) = (3, 3).',
              'R is half the hypotenuse: BC = the square root of 4² + 4² = the square root of 32, so R = the square root of 32 / 2 = the square root of 8 = 2.8284271.',
              'Direct check: the distance from (3, 3) to (1, 1) is the square root of 4 + 4 = 2.8284271 — equal to the distance to both other vertices.',
              '∴ O(3, 3), R = √8 = 2.8284271.',
            ],
            answer: 'O(3, 3); R = √8 = 2.8284271.',
          },
          {
            q: 'Compute the incentre of the isosceles triangle A(0, 0), B(6, 0), C(3, 8) by the side-weighted average, and confirm it with the inradius identity r = Δ/s.',
            solution: [
              'Measure the three sides: a = BC = the square root of 3² + 8² = √73 = 8.5440037, b = CA = √73 = 8.5440037, c = AB = 6; perimeter 23.0880075.',
              'Run the weights — each vertex weighted by its OPPOSITE side: I = (a·A + b·B + c·C)/(a + b + c) = (8.5440037·(0, 0) + 8.5440037·(6, 0) + 6·(3, 8))/23.0880075.',
              'Numerators: x = 51.2640224 + 18 = 69.2640224, y = 48 — so I = (69.2640224, 48)/23.0880075 = (3, 2.0790014).',
              'The symmetry check: the triangle is isosceles about x = 3, and indeed I_x = 3 exactly.',
              'Confirm by the inradius: Δ = half of 6 × 8 = 24, s = 23.0880075/2 = 11.5440037, r = 24/11.5440037 = 2.0790014 — the distance from I to the x-axis, and the identity closes.',
              '∴ I(3, 2.0790014) with r = 2.0790014 = Δ/s, weights and incircle agreeing.',
            ],
            answer: 'I(3, 2.0790014); r = Δ/s = 24/11.5440037 = 2.0790014 — the two computations coincide.',
          },
          {
            q: 'For the triangle (0, 0), (8, 0), (4, 6), find the centroid, the length of the median from (4, 6), and the length of the median from (0, 0), verifying G lies 2 : 1 along each.',
            solution: [
              'Centroid first: ((0 + 8 + 4)/3, (0 + 0 + 6)/3) = (4, 2).',
              'The median from C(4, 6) runs to the midpoint of AB, (4, 0) — a vertical segment of length 6; G(4, 2) divides it 4 from the vertex against 2 from the foot — the ratio 2 : 1.',
              'The median from A(0, 0) runs to the midpoint of BC, ((8 + 4)/2, (0 + 6)/2) = (6, 3); its full length is the square root of 6² + 3² = √45 = 6.7082039.',
              'G on it: from A, the segment to (4, 2) is the square root of 4² + 2² = √20 = 4.4721360 — and 4.4721360 = (2/3) × 6.7082039, the same 2 : 1 read on the second median.',
              '∴ G(4, 2); medians 6 and 6.7082039, each split 2 : 1 at the centroid.',
            ],
            answer: 'G(4, 2); median from (4, 6) has length 6, median from (0, 0) has length √45 = 6.7082039; both carry the 2 : 1 split (4.4721360 = two thirds of 6.7082039).',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Solve for the circumcentre of A(0, 0), B(4, 0), C(1, 3) by the equidistance machine — two linear equations, subtract, cancel — and give R.',
            solution: [
              'Set OA² = OB²: x² + y² = (x − 4)² + y². Expand and cancel: 0 = −8x + 16, so x = 2 — the perpendicular bisector of AB.',
              'Set OA² = OC²: x² + y² = (x − 1)² + (y − 3)². Expand: 0 = −2x − 6y + 10, so 2x + 6y = 10.',
              'Substitute x = 2: 4 + 6y = 10 gives y = 1. O = (2, 1).',
              'Radius: R² = 2² + 1² = 5, R = √5 = 2.2360680; audit against C: (2 − 1)² + (1 − 3)² = 1 + 4 = 5 — the same square.',
              '∴ O(2, 1), R = √5 = 2.2360680 — subtraction killed both quadratics, as the machine promises.',
            ],
            answer: 'O(2, 1); R² = 5, R = 2.2360680, audited against all three vertices.',
          },
          {
            q: 'Find the orthocentre of A(0, 0), B(6, 0), C(3, 4), audit it with the third altitude, and then locate G and O to verify the Euler ratio on the vertical line x = 3.',
            solution: [
              'Altitude from C: AB lies on the x-axis, so the altitude is the vertical x = 3.',
              'Altitude from B: AC has slope 4/3, so the altitude carries slope −3/4: y = −(3/4)(x − 6). At x = 3: y = −(3/4)(−3) = 9/4 = 2.25. H = (3, 2.25).',
              'Audit with the third altitude: BC has slope (4 − 0)/(3 − 6) = −4/3, so the altitude from A rises at slope 3/4: y = (3/4)x. At x = 3: y = 2.25 — through H. Audit passed.',
              'Centroid: G = ((0 + 6 + 3)/3, (0 + 0 + 4)/3) = (3, 4/3) = (3, 1.3333333).',
              'Circumcentre: the bisector of AB is x = 3; the bisector of AC passes (1.5, 2) with slope −3/4: at x = 3, y = 2 − (3/4)(1.5) = 0.875. O = (3, 0.875), R = 3.125 exactly (R² = 9 + 0.765625 = 9.765625 = 3.125²).',
              'Euler on the shared vertical: HG = 2.25 − 1.3333333 = 0.9166667, GO = 1.3333333 − 0.875 = 0.4583333, ratio 2 exactly; and (H + 2O)/3 = ((3 + 6)/3, (2.25 + 1.75)/3) = (3, 1.3333333) = G.',
              '∴ H(3, 2.25), G(3, 1.3333333), O(3, 0.875) — collinear, HG : GO = 2 : 1, R = 25/8. See Figure S4.',
            ],
            answer: 'H(3, 2.25); G(3, 1.3333333); O(3, 0.875) with R = 3.125; HG : GO = 0.9166667 : 0.4583333 = 2 : 1 exactly.',
            figures: [
              {
                caption: 'Solved on the figure: the three altitudes of (0, 0), (6, 0), (3, 4) — vertical from C, slope −3/4 from B, slope 3/4 from A — concurring at H(3, 2.25), with the audit slopes printed.',
                svg: cg103S4(
                  'The orthocentre of (0, 0), (6, 0), (3, 4): three dashed altitudes concurring at H(3, 2.25), the audit slope products marked',
                  'A triangle with vertices A(0, 0), B(6, 0) and C(3, 4) on dashed axes. Three teal dashed altitudes run: vertical from C to the base, a falling one from B and a rising one from A, all crossing at the orange point H(3, 2.25). Labels name each altitude\u2019s slope, a badge lists the audit, and notes below give the concurrency logic and the −1 slope products.',
                ),
              },
            ],
          },
          {
            q: 'The right triangle (0, 0), (8, 0), (0, 6) has sides a = BC = 10, b = CA = 6, c = AB = 8. Compute its incentre by the side-weighted average and verify the inradius against the axes and the hypotenuse 3x + 4y − 24 = 0.',
            solution: [
              'Run the weights — opposite sides: I = (a·A + b·B + c·C)/(a + b + c) = (10·(0, 0) + 6·(8, 0) + 8·(0, 6))/24.',
              'Numerators: x = 48, y = 48 — I = (2, 2), dead on the symmetry of the 6-8-10 kin of 3-4-5.',
              'Inradius by the identity: Δ = half of 8 × 6 = 24, s = 24/2 = 12, r = Δ/s = 2.',
              'Verify against the axes: the distance from (2, 2) to the x-axis is 2, to the y-axis is 2 — the legs are the axes themselves.',
              'Verify against the hypotenuse: the distance from (2, 2) to 3x + 4y − 24 = 0 is |3·2 + 4·2 − 24|/5 = |−10|/5 = 2 — all three distances equal.',
              '∴ I(2, 2), r = 2 — weights, identity and distances all agreeing. See Figure S2.',
            ],
            answer: 'I(2, 2) with r = 2; the incircle touches both axes and the hypotenuse at (3.2, 3.6).',
            figures: [
              {
                caption: 'Solved on the figure: the incircle of the 8-6-10 right triangle — centre I(2, 2), radius 2, tangent to both axes and to the hypotenuse 3x + 4y − 24 = 0 at (3.2, 3.6).',
                svg: cg103S2(
                  'The incircle of (0, 0), (8, 0), (0, 6): centre I(2, 2), radius 2, tangent to both axes and to the hypotenuse',
                  'A right triangle with legs on the dashed axes and the teal incircle of radius 2 inside it. Amber radii run from I(2, 2) to the two tangent points on the axes and to the tangency point (3.2, 3.6) on the hypotenuse, each labelled r = 2. A badge carries the weight formula, and notes below give the opposite-side weights and the inradius identity.',
                ),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'The 3-4-5 triangle (0, 0), (4, 0), (0, 3) has incentre (1, 1). Find all THREE of its excentres, and verify each radius by the distance to the sides (the hypotenuse is 3x + 4y − 12 = 0).',
            solution: [
              'Sides: a = BC = 5 (opposite the origin A), b = CA = 3, c = AB = 4; s = 6, Δ = 6.',
              'Excentre opposite A — signed weights (−a, b, c): I_A = (−5·(0, 0) + 3·(4, 0) + 4·(0, 3))/(−5 + 3 + 4) = (12, 12)/2 = (6, 6); r_a = Δ/(s − a) = 6/1 = 6. Distance check: |3·6 + 4·6 − 12|/5 = 30/5 = 6 — and 6 from each axis too.',
              'Excentre opposite B — signs (a, −b, c): I_B = (5·(0, 0) − 3·(4, 0) + 4·(0, 3))/(5 − 3 + 4) = (−12, 12)/6 = (−2, 2); r_b = 6/(6 − 3) = 2. Distances: 2 from the y-axis, 2 from the x-axis, |−6 + 8 − 12|/5 = 2 from the hypotenuse.',
              'Excentre opposite C — signs (a, b, −c): I_C = (5·(0, 0) + 3·(4, 0) − 4·(0, 3))/(5 + 3 − 4) = (12, −12)/4 = (3, −3); r_c = 6/(6 − 4) = 3. Distances: 3, 3, and |9 − 12 − 12|/5 = 3.',
              '∴ the three excentres are (6, 6), (−2, 2) and (3, −3) with radii 6, 2 and 3 — every one certified by distance.',
            ],
            answer: 'I_A(6, 6) r_a = 6; I_B(−2, 2) r_b = 2; I_C(3, −3) r_c = 3 — all three verified by signed weights and by distance.',
          },
          {
            q: 'For the triangle A(0, 0), B(6, 0), C(1, 4), compute H, G and O and verify the Euler line\u2019s two claims: collinearity and the 2 : 1 ratio.',
            solution: [
              'Orthocentre: the altitude from C is x = 1 (against the x-axis base); AC has slope 4, so the altitude from B carries slope −1/4: y = −(x − 6)/4; at x = 1, y = 5/4 = 1.25. H = (1, 1.25).',
              'Centroid: G = ((0 + 6 + 1)/3, (0 + 0 + 4)/3) = (7/3, 4/3) = (2.3333333, 1.3333333).',
              'Circumcentre: the bisector of AB is x = 3; the bisector of AC passes (0.5, 2) with slope −1/4: at x = 3, y = 2 − (2.5)/4 = 1.375. O = (3, 1.375).',
              'Collinearity: slope HG = (4/3 − 5/4)/(7/3 − 1) = (1/12)/(4/3) = 1/16 = 0.0625; slope GO = (11/8 − 4/3)/(3 − 7/3) = (1/24)/(2/3) = 1/16 — the same slope, so the three points share one line.',
              'The ratio: HG = the square root of (4/3)² + (1/12)² = √257/12 = 1.3359350; GO = the square root of (2/3)² + (1/24)² = √257/24 = 0.6679675 — the same √257 with halved denominators, so HG : GO = 2 : 1 exactly.',
              'The vector check: (H + 2O)/3 = ((1 + 6)/3, (1.25 + 2.75)/3) = (7/3, 4/3) = G — the machine\u2019s own signature.',
              '∴ H(1, 1.25), G(2.3333333, 1.3333333), O(3, 1.375): collinear at slope 1/16, ratio 2 : 1, G = (H + 2O)/3.',
            ],
            answer: 'H(1, 1.25), G(2.3333333, 1.3333333), O(3, 1.375); slopes HG and GO both 0.0625; HG = √257/12 = 1.3359350 against GO = √257/24 = 0.6679675 — ratio 2 : 1 exactly.',
          },
          {
            q: 'Without computing any centre, name the free centre(s) each description buys, with one sentence of justification: (i) a right triangle; (ii) an equilateral triangle; (iii) an isosceles triangle; (iv) a triangle whose circumcentre lies on a side; (v) a triangle whose three altitudes you already drew.',
            solution: [
              '(i) Right triangle: TWO free centres — the orthocentre is the right-angle vertex (the legs are altitudes) and the circumcentre is the hypotenuse midpoint (R = half of it).',
              '(ii) Equilateral triangle: all FIVE centres coincide at one point — medians, altitudes and bisectors are the same lines, and the Euler line collapses to a point.',
              '(iii) Isosceles triangle: every centre lies ON the symmetry axis — each machine is symmetric under the swap of the two equal sides, so all five addresses sit on that one line, though not at one point.',
              '(iv) Circumcentre on a side: the side subtends a diameter — the triangle is RIGHT, and the side is the hypotenuse; recover both free centres of (i).',
              '(v) Altitudes already drawn: the orthocentre is FREE — it is their intersection point; and the foot census comes free with them.',
              '∴ (i) H and O free; (ii) all five coincide; (iii) all on the axis; (iv) right with the side as hypotenuse; (v) H free.',
            ],
            answer: '(i) orthocentre = the right-angle vertex and circumcentre = the hypotenuse midpoint; (ii) all five centres coincide; (iii) all five on the symmetry axis; (iv) the triangle is right with that side as hypotenuse; (v) the orthocentre is the drawn intersection.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'The capstone: for the 9-12-15 right triangle A(0, 0), B(9, 0), C(0, 12), compute all of G, O, H, I and the excentre opposite A, verify the Euler line, and state every radius.',
            solution: [
              'Centroid: G = ((0 + 9 + 0)/3, (0 + 0 + 12)/3) = (3, 4).',
              'Circumcentre: right angle at A, so O is the midpoint of BC = (4.5, 6), with R = half of 15 = 7.5.',
              'Orthocentre: right angle at A, so H = A = (0, 0).',
              'Incentre: sides a = 15, b = 12, c = 9, perimeter 36 — I = (15·(0, 0) + 12·(9, 0) + 9·(0, 12))/36 = (108, 108)/36 = (3, 3); r = Δ/s = 54/18 = 3 (Δ = half of 9 × 12 = 54).',
              'Excentre opposite A: I_A = (−15·(0, 0) + 12·(9, 0) + 9·(0, 12))/(−15 + 12 + 9) = (108, 108)/6 = (18, 18); r_a = Δ/(s − a) = 54/3 = 18. Distance audit: to each axis 18; to BC (4x + 3y − 36 = 0): |72 + 54 − 36|/5 = 18.',
              'Euler line: H(0, 0), G(3, 4), O(4.5, 6) — slopes 4/3 and (6 − 4)/(4.5 − 3) = 2/1.5 = 4/3: collinear; HG = the square root of 3² + 4² = 5, GO = the square root of 1.5² + 2² = 2.5 — ratio 2 : 1; and (H + 2O)/3 = (3, 4) = G.',
              '∴ G(3, 4), O(4.5, 6) R = 7.5, H(0, 0), I(3, 3) r = 3, I_A(18, 18) r_a = 18 — every centre clean, the Euler ratio exact. See Figure S3.',
            ],
            answer: 'G(3, 4); O(4.5, 6) with R = 7.5; H(0, 0); I(3, 3) with r = 3; I_A(18, 18) with r_a = 18; Euler HG = 5 against GO = 2.5 — 2 : 1 with G = (H + 2O)/3.',
            figures: [
              {
                caption: 'Solved on the figure: the 9-12-15 capstone with all its centres — G(3, 4), O(4.5, 6) on the dashed circumcircle, H at the origin, I(3, 3) with its incircle, and the orange Euler line threading H through G to O.',
                svg: cg103S3(
                  'The five-centre capstone on (0, 0), (9, 0), (0, 12): the centroid, circumcentre, orthocentre, incentre and the Euler line in one true-to-scale picture',
                  'A right triangle with legs 9 and 12 on dashed axes. The dashed teal circumcircle of radius 7.5 centres on O(4.5, 6); the solid teal incircle of radius 3 centres on I(3, 3); the orange Euler line runs from H(0, 0) through G(3, 4) to O(4.5, 6). Orange dots mark G, O and H, an amber dot marks I, and a badge lists the Euler ratio and the excentre (18, 18).',
                ),
              },
            ],
          },
          {
            q: 'Prove the medial coincidence on the pinned triangle (0, 0), (6, 0), (0, 9): show the medial triangle\u2019s centroid is the original centroid (2, 3), and account for the six equal areas of 4.5.',
            solution: [
              'The medial triangle\u2019s vertices are the three side midpoints: (3, 0), (0, 4.5) and (3, 4.5).',
              'Its centroid: ((3 + 0 + 3)/3, (0 + 4.5 + 4.5)/3) = (2, 3) — the ORIGINAL centroid\u2019s address.',
              'Why it must be so: each medial vertex is half a vertex-sum, so averaging the three midpoints re-average the vertex coordinates — ((A + B)/2 + (B + C)/2 + (C + A)/2)/3 = (A + B + C)/3. The algebra is the proof.',
              'The six areas: the three medians cut Δ = half of 6 × 9 = 27 into six triangles of equal area — 27/6 = 4.5 each — and the medial triangle (area Δ/4 = 6.75) plus its three neighbours tile the whole.',
              '∴ the medial centroid is (2, 3) — the same point — and the six small triangles each carry area 4.5.',
            ],
            answer: 'Medial centroid (2, 3) = original G; six equal areas 27/6 = 4.5; the coincidence follows from the midpoint algebra (A + B + C)/3.',
          },
        ] },
      ],
    },
    {
      kind: 'formula',
      name: 'The centroid average',
      latex: 'G = \\left(\\frac{x_A + x_B + x_C}{3}, \\; \\frac{y_A + y_B + y_C}{3}\\right), \\qquad AG : GM = 2 : 1 \\ \\text{on every median}',
      note: 'Equation (1.10): the centroid is the plain average of the vertex addresses, proved from the 2 : 1 median division — the section formula\u2019s first reuse. Witness: (0, 0), (6, 0), (0, 9) → G(2, 3) with AG = √13 = 3.6055513 against GM = √13/2 = 1.8027756; the six areas the medians build are 4.5 each, and the medial triangle\u2019s centroid is G itself.',
    },
    {
      kind: 'formula',
      name: 'The circumcentre machine',
      latex: 'OA^{2} = OB^{2} = OC^{2} \\;\\Rightarrow\\; \\text{two linear equations by subtraction}, \\qquad \\angle A = 90^{\\circ} \\Rightarrow O = \\tfrac{B + C}{2}, \\; R = \\tfrac{BC}{2}',
      note: 'Equation (1.11): equate SQUARED distances — the machine\u2019s subtraction cancels both quadratics and hands over two lines. Witness: (1, 1), (6, 1), (4, 7) → O(3.5, 3.5) with R² = 12.5, R = 3.5355339; the right-angle clause on (0, 0), (5, 0), (0, 12) → O(2.5, 6), R = 6.5, and on (1, 2), (7, 2), (1, 14) → O(4, 8), R = √45 = 6.7082039.',
    },
    {
      kind: 'formula',
      name: 'The orthocentre as the altitude intersection',
      latex: 'm_{AH} \\cdot m_{BC} = -1, \\quad m_{BH} \\cdot m_{AC} = -1, \\quad m_{CH} \\cdot m_{AB} = -1 \\;\\Rightarrow\\; H = \\text{their common point}',
      note: 'Equation (1.12): intersect two altitudes, audit with the third — slope products of −1 are the certificate. Witness: (0, 0), (8, 0), (2, 6) → H(2, 2) with slope AH = 1 against slope BC = −1; in a right triangle H is the right-angle vertex itself, the legs being altitudes already.',
    },
    {
      kind: 'formula',
      name: 'The incentre weights and the inradius',
      latex: 'I = \\frac{aA + bB + cC}{a + b + c}, \\qquad r = \\frac{\\Delta}{s}, \\quad s = \\frac{a + b + c}{2}',
      note: 'Equation (1.13): the weight on a vertex is the OPPOSITE side — the angle-bisector route\u2019s verdict, never the adjacent sides. Witnesses: (0, 0), (6, 0), (0, 9) → I(2.0916731, 2.0916731) with r = 27/12.9083269 = 2.0916731; the 3-4-5 triangle (0, 0), (4, 0), (0, 3) → I(1, 1) with r = 1.',
    },
    {
      kind: 'formula',
      name: 'The excentre signed weights',
      latex: 'I_A = \\frac{-aA + bB + cC}{-a + b + c}, \\qquad r_a = \\frac{\\Delta}{s - a} \\;\\; \\text{(and the cyclic kin)}',
      note: 'the excircle opposite A touches side BC and the two extensions; the signed-weight machine is the incentre\u2019s with one sign flipped. Witness: the 3-4-5 triangle\u2019s I_A(6, 6) with r_a = 6 — |3·6 + 4·6 − 12|/5 = 6 against the hypotenuse 3x + 4y − 12 = 0; the other two, (−2, 2) and (3, −3), carry radii 2 and 3.',
    },
    {
      kind: 'formula',
      name: 'The Euler line and the origin identity',
      latex: 'H = A + B + C - 2O, \\qquad G = \\frac{H + 2O}{3}, \\qquad HG = 2\\,GO; \\qquad O = (0, 0) \\;\\Rightarrow\\; H = A + B + C',
      note: 'Equation (1.14): the three centres stand in fixed formation — collinear, 2 : 1, the centroid one third of the way from H to O. Pinned trio: (0, 0), (8, 0), (2, 6) → H(2, 2), G(3.3333333, 2), O(4, 2). The origin clause: (3, 4), (−4, 3), (5, 0) all at distance 5 from O make the origin the circumcentre, so H = (3 − 4 + 5, 4 + 3 + 0) = (4, 7).',
    },
    {
      kind: 'terms',
      items: [
        { term: 'centroid', def: 'The triangle\u2019s balance point and its plain average: G = ((x_A + x_B + x_C)/3, (y_A + y_B + y_C)/3), proved from the 2 : 1 median division. The centroid is the one point from which the triangle balances in six equal areas, it survives the medial construction (the medial triangle\u2019s centroid is G itself), and it is the only centre that always sits inside the triangle. Coordinates COMPUTE it; Ceva had certified that the medians meet.' },
        { term: 'median', def: 'The segment from a vertex to the midpoint of the opposite side — the centroid\u2019s own cevian. Each median is divided 2 : 1 by G, counted from the vertex: AG = √13 = 3.6055513 against GM = √13/2 = 1.8027756 on the pinned (0, 0), (6, 0), (0, 9). The three medians build six equal areas (4.5 each on the pinned triangle) — the balance property in coordinates.' },
        { term: 'circumcentre', def: 'The point O equidistant from all three vertices, the centre of the circumcircle through them. Its machine: equate OA² = OB² = OC², subtract, cancel — two linear equations, no quadratic. In a right triangle it collapses to the hypotenuse midpoint with R half of it (witnesses (2.5, 6) with R = 6.5 and (4, 8) with R = √45 = 6.7082039); in an obtuse triangle it leaves the triangle altogether.' },
        { term: 'circumcircle', def: 'The unique circle through the three vertices, centred at the circumcentre with radius R the common vertex distance. On (1, 1), (6, 1), (4, 7) it carries R² = 12.5 — R = 3.5355339 — and every chord behaviour (the right angle subtending a diameter) rides on it. The right-triangle clause is its theorem: the hypotenuse is a diameter, which is why the midpoint works.' },
        { term: 'orthocentre', def: 'The point H where the three altitudes meet. The machine: one altitude from each vertex perpendicular to the opposite side (slope products −1), intersect two, audit with the third. Witness: (0, 0), (8, 0), (2, 6) → H(2, 2). In a right triangle H is the right-angle vertex itself — the legs are altitudes already — and on the Euler line H is the far end from O, linked by the fixed 2 : 1 through G.' },
        { term: 'altitude', def: 'The perpendicular from a vertex to the line of the opposite side — the orthocentre\u2019s cevian, and the area machine\u2019s height. Its coordinate form is a line through the vertex with slope the negative reciprocal of the opposite side\u2019s: slope −3/4 against AC\u2019s 4/3, slope 3/4 against BC\u2019s −4/3. The audit law: the two altitudes that locate H must also satisfy the third\u2019s slope product.' },
        { term: 'incentre', def: 'The point I where the internal angle bisectors meet — the centre of the inscribed circle. Its machine is the side-weighted average I = (aA + bB + cC)/(a + b + c), the weight on each vertex being the OPPOSITE side (proved by the bisector route). Witnesses: (0, 0), (6, 0), (0, 9) → I(2.0916731, 2.0916731); the 3-4-5 → I(1, 1). It is the only centre whose defining property is distance to SIDES, not to vertices.' },
        { term: 'incircle and inradius', def: 'The circle inscribed in the triangle, tangent to all three sides, centred at the incentre with radius r = Δ/s. On the pinned triangle r = 27/12.9083269 = 2.0916731 — the same value as the x-distance, because the legs are the axes; on the 3-4-5, r = 1. The tangency certificate: the perpendicular distances from I to all three side lines are equal — check them, never assume them.' },
        { term: 'excentre', def: 'The centre of an excircle — the circle tangent to one side and the extensions of the other two, lying outside the triangle. Its machine is the incentre\u2019s with one sign flipped: I_A = (−aA + bB + cC)/(−a + b + c), radius r_a = Δ/(s − a). The 3-4-5 carries all three cleanly: (6, 6) with r_a = 6, (−2, 2) with r_b = 2, (3, −3) with r_c = 3 — each certified by distances to the side lines.' },
        { term: 'the Euler line', def: 'The straight line on which the orthocentre, centroid and circumcentre stand in fixed formation: HG : GO = 2 : 1 always, equivalently G = (H + 2O)/3. Witness trio: H(2, 2), G(3.3333333, 2), O(4, 2) on y = 2. The origin identity is its sharpest clause: when the circumcentre is the origin, H = A + B + C — witness (3, 4), (−4, 3), (5, 0) → H(4, 7). In an equilateral triangle the line collapses to a point.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Ceva had certified THAT the cevians meet; coordinates now certify WHERE — five machines, one address each. The centroid came first and cheapest: the plain average (2, 3) of the pinned triangle, proved from the 2 : 1 median split the section formula already carries, with the six equal areas of 4.5 and the medial coincidence as its balance certificates. The circumcentre turned equidistance into algebra — squares equated, quadratics cancelled, O(3.5, 3.5) with R = 3.5355339 on the machine\u2019s witness — and the right-angle clause traded the whole solve for one midpoint: (2.5, 6) with R = 6.5, (4, 8) with R = 6.7082039. The orthocentre met itself at the altitudes\u2019 crossing, H(2, 2) audited by slope products of −1, collapsing to the right-angle vertex when the legs do the perpendicular work. The incentre weighted by opposite sides — I(2.0916731, 2.0916731) with r = 27/s, the 3-4-5 landing I(1, 1) — and the excentres flipped one sign to step outside: (6, 6) with r₁ = 6 against the hypotenuse. And the Euler line closed the formation: H, G, O collinear at the fixed 2 : 1, G = (H + 2O)/3, with the origin identity H = A + B + C as its sharpest clause — H(4, 7) from the three points on x² + y² = 25. The exercises carried it forward: excentres found three at a time, Euler verified on our own (1, 1.25), (2.3333333, 1.3333333), (3, 1.375), and the 9-12-15 capstone landing every centre on a clean address. Next lesson the frame turns with the point: polar coordinates, where the address becomes distance and direction from a lamp. The centres are yours now; 1.4 changes the address system itself.',
    },
  ],
}
