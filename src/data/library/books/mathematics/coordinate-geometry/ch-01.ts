import type { Chapter, Lesson } from '../../../types'

/**
 * Coordinate Geometry — chapter 1 "The Coordinate System and the Locus Idea"
 * (OPENED + CLOSED COMPLETE by the MATHS LANE RUNS 148 + 149, 2026-12-08/09 —
 * the whole chapter as a six-seat authoring swarm, one lesson per seat, per
 * docs/project/RUN_PROTOCOL.md's WHOLE-CHAPTER CADENCE).
 *
 * The six seats: 1.1 'Axes, Quadrants and the Address of a Point' (cg101 —
 * 12,640 words, the quadrant sign census, reflections, the 5-12-13 origin
 * witness, the oblique-frame comparison, key 43010); 1.2 'Distance, Section
 * and the Area of a Polygon' (cg102 — 14,941 words, the distance formula
 * proved, internal/external division as the two fold sections, the shoelace
 * by trapeziums, Apollonius by placement, the reflection machines, the
 * equilateral impossibility theorem, key 40410); 1.3 'The Centres of a
 * Triangle in Coordinates' (cg103 — 15,918 words, centroid/circumcentre/
 * orthocentre/incentre/excentre example families, the Euler line, key 42112);
 * 1.4 'Polar Coordinates' (cg104 — 8,798 words, the Coordinate Conversion
 * glossary fold, the corrected r = 2a·cos(theta) witness, key 23122); 1.5
 * 'Locus and Its Equation' (cg105 — 12,808 words, the locus machine, the
 * parametric eliminations, key 14123); 1.6 'Cartesian Coordinates' (cg106 —
 * 12,111 words, the shift of origin X = x − h, the invariants census,
 * completing the square as the shift, slope + inclination, the angle between
 * two lines, the chapter machine map, key 13431).
 *
 * THE PIN REGISTER: scripts/pin_check_cg148.py (106/106 GREEN, run BEFORE any
 * prose — every number below machine-pinned: distances 5/5/8.9442719/17,
 * section (2,3)/(−6,−9), shoelace 1/27/24/14.5/0, centroid (2,3), circumcentre
 * (3.5,3.5) R = 3.5355339, incentre (2.0916731, 2.0916731), Euler line HG 4/3
 * GO 2/3, polar pairs, locus curves, the shift witnesses 5.6568542 / slope 1 /
 * area 6, inclination 53.1301024°, angle 36.8698976°, rotation preview
 * (1,0) -> (0.8660254, −0.5000000)). Harnesses ALL GREEN pre-assembly:
 * v-cg101+v-cg105 26/26, v-cg102 40/40, v-cg103+v-cg104 54/54, v-cg106 38/38.
 *
 * Reference ground (v9.2 amendment 9 — books AND internet, SOURCE_LOG
 * cg-ch01-cengage-m3-01 + cg-ch01-web-ground): the Cengage M3 module's
 * Coordinate System chapter (49-page scan, six vision-extraction batches —
 * STUDY-NEVER-REPRODUCE), the library's own geo 12.3 + elementary-algebra
 * ch.10 cross-refs, NCERT 9/10 registers, MathCentre polar notes, OpenStax
 * Calculus V2 7.3, Wikipedia's polar history (re-checked 2026-12-09).
 *
 * The assembler keeps each seat's prefixed helpers (cg101..cg106) and its own
 * palette consts (c101..c106); the shipped lesson objects are byte-pass-through
 * from the parts. Equation tags (1.1)-(1.30) partitioned per seat:
 * cg101 (1.1)-(1.4), cg102 (1.5)-(1.9), cg103 (1.10)-(1.14), cg104
 * (1.15)-(1.19), cg105 (1.20)-(1.25), cg106 (1.26)-(1.30).
 */


/* ------------------------------------------------------------------ */
/* seat 1 palette + font (BOOK_FORMAT vivid table — teal/ink-green     */
/* address-ground family)                                              */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — teal/ink-green      */
/* family, the cg101 address-ground hue family per the master plan)    */
/* ------------------------------------------------------------------ */
const c101 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the axes themselves
  teal: '#0d9488', // vivid teal — drops, feet, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, mirrors, moving points
  red: '#dc2626', // vivid red — right angles, warnings, verdicts
  panel: '#d1fae5', // emerald tinted fill
  panel2: '#fef3c7', // amber tinted fill
  panel3: '#ffedd5', // orange tinted fill
  sep: '#ccfbf1', // teal-100 separators, quarter-plane fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f101 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg101 SVG helpers (plain text only — no $, minus is U+2212; the     */
/* halo variant strokes white BEHIND the glyph via paint-order, never  */
/* white fill + white stroke on the same text)                         */
/* ------------------------------------------------------------------ */
const cg101Txt = (
  x: number, y: number, s: string,
  size = 13, color = c101.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg101Halo = (
  x: number, y: number, s: string,
  size = 11, color = c101.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${c101.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg101Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c101.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg101Dot = (x: number, y: number, color = c101.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg101Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg101Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg101Circ = (cx: number, cy: number, r: number, color = c101.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen, ccw = true flips to counterclockwise  */
const cg101Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = c101.amber, w = 1.8, ccw = false,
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
const cg101Badge = (x: number, y: number, s: string, ring = c101.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${c101.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f101}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

const cg101RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c101.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg101Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg101Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c101.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg101Line(sx, sy, ex, ey, color, w, dash) + cg101Head(x2, y2, ux, uy, color) +
    (both ? cg101Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg101Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the address machine: P(4,3) at u = 56 px, origin   */
/* (170,330); drops to both axes, OM = x = 4, MP = y = 3, PN = 4       */
/* ------------------------------------------------------------------ */
const cg101F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 170, OY = 330, u = 56
  const Px = OX + 4 * u, Py = OY - 3 * u // (394, 162)
  parts.push(cg101Txt(380, 16, 'THE ADDRESS MACHINE — OM = x, MP = y (TRUE TO SCALE, u = 56 px)', 13, c101.ink, 'middle', '700'))
  // the two axes with their four arms
  parts.push(cg101Line(64, OY, 716, OY, c101.green, 2.8))
  parts.push(cg101Head(720, OY, 1, 0, c101.green))
  parts.push(cg101Line(OX, 370, OX, 60, c101.green, 2.8))
  parts.push(cg101Head(OX, 56, 0, -1, c101.green))
  parts.push(cg101Txt(728, OY + 5, 'X', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(58, OY + 20, 'X′', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(178, 64, 'Y', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(180, 366, 'Y′', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Dot(OX, OY, c101.ink, 4.5))
  parts.push(cg101Txt(158, OY + 18, 'O', 12.5, c101.ink, 'end', '700'))
  // unit ticks along the x-axis
  for (const k of [1, 2, 3, 4, 5, 6]) {
    const tx = OX + k * u
    parts.push(cg101Line(tx, OY - 5, tx, OY + 5, c101.faint, 1.6))
    parts.push(cg101Txt(tx, OY + 22, `${k}`, 10.5, c101.mid, 'middle'))
  }
  // the point and its two perpendicular drops
  parts.push(cg101Line(Px, Py, Px, OY, c101.teal, 2.2, '5 4'))
  parts.push(cg101Line(Px, Py, OX, Py, c101.teal, 2.2, '5 4'))
  parts.push(cg101RA(Px, OY, -1, 0, 0, -1, 9, c101.red))
  parts.push(cg101RA(OX, Py, 1, 0, 0, 1, 9, c101.red))
  parts.push(cg101Dot(OX, Py, c101.teal, 4))
  parts.push(cg101Txt(158, Py + 4, 'N', 12, c101.tealInk, 'end', '700'))
  parts.push(cg101Dot(Px, OY, c101.teal, 4))
  parts.push(cg101Txt(378, OY - 8, 'M', 12, c101.tealInk, 'end', '700'))
  parts.push(cg101Dot(Px, Py, c101.orange, 5.5))
  parts.push(cg101Txt(Px + 12, Py - 8, 'P (4, 3)', 12.5, c101.ink, 'start', '700'))
  // the readings
  parts.push(cg101Txt(OX + 2 * u + 4, OY - 10, 'OM = x = 4', 12, c101.green, 'middle', '700'))
  parts.push(cg101Txt(Px + 10, Py + 78, 'MP = y = 3', 12, c101.teal, 'start', '700'))
  parts.push(cg101Txt(OX + 2 * u - 6, Py - 12, 'PN = 4', 11.5, c101.teal, 'middle', '700'))
  // footnotes
  parts.push(cg101Txt(380, 384, 'OM = x = 4 — the abscissa, read along X′OX from O to the foot M of the perpendicular drop', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 400, 'MP = y = 3 — the ordinate, the drop\u2019s own length; the second drop PN back to Y′OY returns the abscissa 4', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 416, 'the drops are PERPENDICULAR: the address (4, 3) is a signed-distance certificate — Figure F7 asks what a slanted frame would say', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 428, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the quadrant wheel: four sign regions counter-     */
/* clockwise, one witness point each; ccw arrow arcs r = 150 from O    */
/* (380,240), u = 52; points (3,2),(−3,2),(−3,−2),(3,−2)               */
/* ------------------------------------------------------------------ */
const cg101F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 380, OY = 240, u = 52
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  parts.push(cg101Txt(380, 16, 'THE QUADRANT WHEEL — FOUR SIGN REGIONS, COUNTERCLOCKWISE FROM I', 13, c101.ink, 'middle', '700'))
  // quarter-plane tints
  parts.push(cg101Rect(OX, 50, 310, OY - 50, c101.panel2, 0.55, c101.faint, 1.2))
  parts.push(cg101Rect(90, 50, OX - 90, OY - 50, c101.panel, 0.55, c101.faint, 1.2))
  parts.push(cg101Rect(90, OY, OX - 90, 190, c101.panel3, 0.5, c101.faint, 1.2))
  parts.push(cg101Rect(OX, OY, 310, 190, c101.sep, 0.6, c101.faint, 1.2))
  // the axes
  parts.push(cg101Line(90, OY, 690, OY, c101.green, 2.8))
  parts.push(cg101Head(694, OY, 1, 0, c101.green))
  parts.push(cg101Line(OX, 430, OX, 50, c101.green, 2.8))
  parts.push(cg101Head(OX, 46, 0, -1, c101.green))
  parts.push(cg101Txt(702, OY + 5, 'X', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(70, OY + 20, 'X′', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(388, 42, 'Y', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(388, 428, 'Y′', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Dot(OX, OY, c101.ink, 4.5))
  parts.push(cg101Txt(368, OY + 20, 'O', 12.5, c101.ink, 'end', '700'))
  // quadrant titles
  parts.push(cg101Txt(545, 78, 'QUADRANT I — (+, +)', 12, c101.ink, 'middle', '700'))
  parts.push(cg101Txt(215, 78, 'QUADRANT II — (−, +)', 12, c101.ink, 'middle', '700'))
  parts.push(cg101Txt(215, 412, 'QUADRANT III — (−, −)', 12, c101.ink, 'middle', '700'))
  parts.push(cg101Txt(545, 412, 'QUADRANT IV — (+, −)', 12, c101.ink, 'middle', '700'))
  // counterclockwise arrow arcs (screen angle decreases: I → II → III → IV)
  parts.push(cg101Arc(OX, OY, 150, -48, -132, c101.teal, 2.2, true))
  parts.push(cg101Head(OX + 150 * Math.cos((-132 * Math.PI) / 180), OY + 150 * Math.sin((-132 * Math.PI) / 180), Math.sin((-132 * Math.PI) / 180), -Math.cos((-132 * Math.PI) / 180), c101.teal))
  parts.push(cg101Arc(OX, OY, 150, -132, -222, c101.teal, 2.2, true))
  parts.push(cg101Head(OX + 150 * Math.cos((-222 * Math.PI) / 180), OY + 150 * Math.sin((-222 * Math.PI) / 180), Math.sin((-222 * Math.PI) / 180), -Math.cos((-222 * Math.PI) / 180), c101.teal))
  parts.push(cg101Arc(OX, OY, 150, -222, -312, c101.teal, 2.2, true))
  parts.push(cg101Head(OX + 150 * Math.cos((-312 * Math.PI) / 180), OY + 150 * Math.sin((-312 * Math.PI) / 180), Math.sin((-312 * Math.PI) / 180), -Math.cos((-312 * Math.PI) / 180), c101.teal))
  parts.push(cg101Arc(OX, OY, 150, -312, -402, c101.teal, 2.2, true))
  parts.push(cg101Head(OX + 150 * Math.cos((-402 * Math.PI) / 180), OY + 150 * Math.sin((-402 * Math.PI) / 180), Math.sin((-402 * Math.PI) / 180), -Math.cos((-402 * Math.PI) / 180), c101.teal))
  // the four witnesses
  const W: Array<{ p: [number, number]; lab: string; lx: number; ly: number; la: 'start' | 'end'; bx: number; by: number; tag: string }> = [
    { p: pt(3, 2), lab: '(3, 2)', lx: 548, ly: 158, la: 'start', bx: 532, by: 108, tag: 'I' },
    { p: pt(-3, 2), lab: '(−3, 2)', lx: 212, ly: 158, la: 'end', bx: 228, by: 108, tag: 'II' },
    { p: pt(-3, -2), lab: '(−3, −2)', lx: 212, ly: 328, la: 'end', bx: 228, by: 372, tag: 'III' },
    { p: pt(3, -2), lab: '(3, −2)', lx: 548, ly: 328, la: 'start', bx: 532, by: 372, tag: 'IV' },
  ]
  for (const w of W) {
    parts.push(cg101Dot(w.p[0], w.p[1], c101.orange, 5))
    parts.push(cg101Txt(w.lx, w.ly, w.lab, 11.5, c101.ink, w.la, '700'))
    parts.push(cg101Badge(w.bx, w.by, w.tag, c101.teal))
  }
  // footnotes
  parts.push(cg101Txt(380, 452, 'counterclockwise from I: (+, +) → (−, +) → (−, −) → (+, −) — exactly one sign flips at each step of the walk', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 466, 'the passport machine: xy > 0 in I and III, xy negative in II and IV, and a zero anywhere sends the point to the axis census (Figure F3)', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 476, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the axis census: zero-address points on both       */
/* axes, none in any quadrant. O (380,230), u = 30; pinned census      */
/* (0,4), (−7,0), (0,0) plus our own (5,0) and (0,−3)                  */
/* ------------------------------------------------------------------ */
const cg101F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 380, OY = 230, u = 30
  parts.push(cg101Txt(380, 16, 'THE AXIS CENSUS — A ZERO IN THE ADDRESS MEANS NO QUADRANT', 13, c101.ink, 'middle', '700'))
  // very faint quarter-plane tints so the boundary character is visible
  parts.push(cg101Rect(OX, 55, 310, OY - 55, c101.panel2, 0.25, 'none', 0))
  parts.push(cg101Rect(95, 55, OX - 95, OY - 55, c101.panel, 0.25, 'none', 0))
  parts.push(cg101Rect(95, OY, OX - 95, 122, c101.panel3, 0.22, 'none', 0))
  parts.push(cg101Rect(OX, OY, 310, 122, c101.sep, 0.3, 'none', 0))
  // the axes
  parts.push(cg101Line(95, OY, 690, OY, c101.green, 2.8))
  parts.push(cg101Head(694, OY, 1, 0, c101.green))
  parts.push(cg101Line(OX, 352, OX, 55, c101.green, 2.8))
  parts.push(cg101Head(OX, 51, 0, -1, c101.green))
  parts.push(cg101Txt(702, OY + 5, 'X', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(76, OY + 20, 'X′', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(388, 48, 'Y', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(388, 344, 'Y′', 12.5, c101.ink, 'start', '700'))
  // the pinned census trio + two of our own
  const row: Array<{ a: number; b: number; lab: string; lx: number; ly: number; la: 'start' | 'end' | 'middle'; stamp: string; sx: number; sy: number; sa: 'start' | 'end' | 'middle' }> = [
    { a: 0, b: 4, lab: '(0, 4)', lx: 402, ly: 104, la: 'start', stamp: 'no quadrant — on Y′OY', sx: 412, sy: 120, sa: 'start' },
    { a: -7, b: 0, lab: '(−7, 0)', lx: 170, ly: 252, la: 'middle', stamp: 'no quadrant — on X′OX', sx: 170, sy: 270, sa: 'middle' },
    { a: 5, b: 0, lab: '(5, 0)', lx: 546, ly: 252, la: 'start', stamp: 'no quadrant — on X′OX', sx: 554, sy: 268, sa: 'start' },
    { a: 0, b: -3, lab: '(0, −3)', lx: 402, ly: 322, la: 'start', stamp: 'no quadrant — on Y′OY', sx: 412, sy: 338, sa: 'start' },
  ]
  for (const r of row) {
    const px = OX + r.a * u, py = OY - r.b * u
    parts.push(cg101Dot(px, py, c101.orange, 5))
    parts.push(cg101Txt(r.lx, r.ly, r.lab, 11.5, c101.ink, r.la, '700'))
    parts.push(cg101Txt(r.sx, r.sy, r.stamp, 10.5, c101.red, r.sa, '600'))
  }
  // the origin, labelled twice as hard
  parts.push(cg101Circ(OX, OY, 12, c101.red, 2.2, '4 3'))
  parts.push(cg101Txt(OX - 22, OY + 22, '(0, 0) — on BOTH axes', 10.5, c101.red, 'end', '700'))
  // footnotes
  parts.push(cg101Txt(380, 372, 'the pinned census: (0, 4), (−7, 0), (0, 0) — every address carries a zero, so every point fails BOTH sign tests', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 388, 'a zero abscissa pins the point to Y′OY; a zero ordinate pins it to X′OX; both zeros — the origin — sit on both at once', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 404, 'the axes are the frame\u2019s seams: shared by no quadrant, owned by the frame itself — Equation (1.2)\u2019s third clause', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 416, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the reflection trio of (−3,5): three mirrors       */
/* (x-axis, y-axis, y = x), three images (−3,−5), (3,5), (5,−3);       */
/* O (400,240), u = 28; connectors perpendicular and halved            */
/* ------------------------------------------------------------------ */
const cg101F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 400, OY = 240, u = 28
  const P: [number, number] = [OX - 3 * u, OY - 5 * u] // (316, 100)
  const P1: [number, number] = [OX - 3 * u, OY + 5 * u] // (316, 380)
  const P2: [number, number] = [OX + 3 * u, OY - 5 * u] // (484, 100)
  const P3: [number, number] = [OX + 5 * u, OY + 3 * u] // (540, 324)
  parts.push(cg101Txt(380, 16, 'THE REFLECTION TRIO OF (−3, 5) — THREE MIRRORS, THREE IMAGES', 13, c101.ink, 'middle', '700'))
  // the three mirrors
  parts.push(cg101Line(90, OY, 710, OY, c101.green, 2.8))
  parts.push(cg101Head(714, OY, 1, 0, c101.green))
  parts.push(cg101Head(86, OY, -1, 0, c101.green))
  parts.push(cg101Line(OX, 452, OX, 40, c101.green, 2.8))
  parts.push(cg101Head(OX, 36, 0, -1, c101.green))
  parts.push(cg101Head(OX, 456, 0, 1, c101.green))
  parts.push(cg101Line(196, 44, 604, 452, c101.orange, 2.4))
  parts.push(cg101Txt(612, 450, 'the mirror y = x', 11.5, c101.orange, 'start', '700'))
  // axis labels
  parts.push(cg101Txt(718, OY + 18, 'X′OX', 11.5, c101.ink, 'middle', '700'))
  parts.push(cg101Txt(722, OY + 5, '', 10.5, c101.ink, 'start'))
  parts.push(cg101Txt(OX + 8, 48, 'Y′OY', 11.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(OX - 12, OY + 20, 'O', 12, c101.ink, 'end', '700'))
  // connectors, each perpendicular to its mirror and halved by it
  parts.push(cg101Line(P[0], P[1], P1[0], P1[1], c101.teal, 2, '5 4'))
  parts.push(cg101Line(P[0], P[1], P2[0], P2[1], c101.teal, 2, '5 4'))
  parts.push(cg101Line(P[0], P[1], P3[0], P3[1], c101.teal, 2, '5 4'))
  parts.push(cg101RA(P[0], OY, 0, -1, -1, 0, 8, c101.red))
  parts.push(cg101RA(OX, P[1], 0, 1, 1, 0, 8, c101.red))
  parts.push(cg101RA(428, 212, 0.707, 0.707, 0.707, -0.707, 8, c101.red))
  // points and labels
  parts.push(cg101Dot(P[0], P[1], c101.ink, 5.5))
  parts.push(cg101Txt(P[0] - 12, P[1] - 8, 'P (−3, 5)', 12.5, c101.ink, 'end', '700'))
  parts.push(cg101Dot(P1[0], P1[1], c101.teal, 5))
  parts.push(cg101Txt(P1[0] - 12, P1[1] + 4, '(−3, −5)', 11.5, c101.tealInk, 'end', '700'))
  parts.push(cg101Txt(P1[0] - 12, P1[1] + 20, 'x-axis: y flips', 10.5, c101.tealInk, 'end', '600'))
  parts.push(cg101Dot(P2[0], P2[1], c101.teal, 5))
  parts.push(cg101Txt(P2[0] + 12, P2[1] - 8, '(3, 5)', 11.5, c101.tealInk, 'start', '700'))
  parts.push(cg101Txt(P2[0] + 12, P2[1] + 8, 'y-axis: x flips', 10.5, c101.tealInk, 'start', '600'))
  parts.push(cg101Dot(P3[0], P3[1], c101.teal, 5))
  parts.push(cg101Txt(P3[0] + 12, P3[1] + 4, '(5, −3)', 11.5, c101.tealInk, 'start', '700'))
  parts.push(cg101Txt(P3[0] + 12, P3[1] + 20, 'y = x: swap', 10.5, c101.orange, 'start', '600'))
  // footnotes
  parts.push(cg101Txt(380, 472, 'each dashed connector is perpendicular to its mirror and cut exactly in half by it — that is what reflection MEANS', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 486, 'the pinned trio: (−3, −5) in the x-axis, (3, 5) in the y-axis, (5, −3) in y = x — Equation (1.4)\u2019s first three machines', 10.5, c101.ink, 'middle'))
  return cg101Svg(760, 498, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the translation slide: (2,3) → (6,1), the direct   */
/* orange arrow and the two teal legs +4 right, −2 down; O (200,290),  */
/* u = 52; waypoint (6,3)                                              */
/* ------------------------------------------------------------------ */
const cg101F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 200, OY = 290, u = 52
  const A: [number, number] = [OX + 2 * u, OY - 3 * u] // (304, 134)
  const C: [number, number] = [OX + 6 * u, OY - 3 * u] // (512, 134)
  const B: [number, number] = [OX + 6 * u, OY - 1 * u] // (512, 238)
  parts.push(cg101Txt(380, 16, 'THE TRANSLATION SLIDE — (2, 3) MOVED 4 RIGHT AND 2 DOWN', 13, c101.ink, 'middle', '700'))
  // axes
  parts.push(cg101Line(120, OY, 640, OY, c101.green, 2.4))
  parts.push(cg101Head(644, OY, 1, 0, c101.green))
  parts.push(cg101Line(OX, 350, OX, 70, c101.green, 2.4))
  parts.push(cg101Head(OX, 66, 0, -1, c101.green))
  parts.push(cg101Txt(652, OY + 5, 'X', 12, c101.ink, 'start', '700'))
  parts.push(cg101Txt(188, 82, 'Y', 12, c101.ink, 'end', '700'))
  parts.push(cg101Txt(OX - 12, OY + 18, 'O', 12, c101.ink, 'end', '700'))
  // unit ticks
  for (const k of [1, 2, 3, 4, 5, 6, 7]) {
    const tx = OX + k * u
    parts.push(cg101Line(tx, OY - 4, tx, OY + 4, c101.faint, 1.5))
    parts.push(cg101Txt(tx, OY + 20, `${k}`, 10.5, c101.mid, 'middle'))
  }
  // the decomposed legs first (underneath), then the direct slide
  parts.push(cg101Arrow(A[0], A[1], C[0], C[1], c101.teal, 2.2, '6 5'))
  parts.push(cg101Arrow(C[0], C[1], B[0], B[1], c101.teal, 2.2, '6 5'))
  parts.push(cg101Arrow(A[0], A[1], B[0], B[1], c101.orange, 2.6))
  // points and labels
  parts.push(cg101Dot(A[0], A[1], c101.ink, 5))
  parts.push(cg101Txt(A[0] - 12, A[1] - 8, '(2, 3)', 12, c101.ink, 'end', '700'))
  parts.push(cg101Dot(C[0], C[1], c101.teal, 4))
  parts.push(cg101Txt(C[0] - 10, C[1] - 8, '(6, 3)', 10.5, c101.tealInk, 'end', '600'))
  parts.push(cg101Dot(B[0], B[1], c101.orange, 5.5))
  parts.push(cg101Txt(B[0] + 12, B[1] + 4, '(6, 1)', 12, c101.ink, 'start', '700'))
  // move labels
  parts.push(cg101Txt(408, 122, 'Δx = +4 — four units right', 11, c101.tealInk, 'middle', '700'))
  parts.push(cg101Txt(524, 190, 'Δy = −2', 11, c101.tealInk, 'start', '700'))
  parts.push(cg101Txt(524, 206, 'two down', 10.5, c101.tealInk, 'start', '600'))
  parts.push(cg101Txt(380, 210, 'the direct slide', 10.5, c101.orange, 'middle', '600'))
  // footnotes
  parts.push(cg101Txt(380, 374, 'the pinned move: (2, 3) + 4 right + 2 down = (2 + 4, 3 − 2) = (6, 1) — translation adds componentwise', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 390, 'the two legs price the slide separately: the x-move cannot change y, the y-move cannot change x', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 406, 'reverse the arrows: (6, 1) + 4 left + 2 up = (2, 3) — every translation undoes itself exactly', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the origin distance at (−5,−12): the drop builds   */
/* the 5-12-13 right triangle; O (470,96), u = 17; M (385,96),         */
/* P (385,300); right angle at M                                       */
/* ------------------------------------------------------------------ */
const cg101F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 470, OY = 96, u = 17
  const Mx = OX - 5 * u // 385
  const Py = OY + 12 * u // 300
  parts.push(cg101Txt(380, 16, 'THE ORIGIN DISTANCE AT P(−5, −12) — THE DROPS BUILD A 5-12-13 TRIANGLE (u = 17 px)', 13, c101.ink, 'middle', '700'))
  // the triangle
  parts.push(cg101Poly([[OX, OY], [Mx, OY], [Mx, Py]], c101.panel, 0.65, c101.green, 2.6))
  parts.push(cg101RA(Mx, OY, 1, 0, 0, 1, 10, c101.red))
  // the axes (light — the triangle is the story)
  parts.push(cg101Line(330, OY, 660, OY, c101.teal, 2, '7 5'))
  parts.push(cg101Line(OX, 40, OX, 310, c101.teal, 2, '7 5'))
  parts.push(cg101Txt(668, OY + 5, 'X', 12, c101.ink, 'start', '700'))
  parts.push(cg101Txt(478, 52, 'Y', 12, c101.ink, 'start', '700'))
  // points
  parts.push(cg101Dot(OX, OY, c101.ink, 5))
  parts.push(cg101Txt(OX + 12, OY - 10, 'O (0, 0)', 12, c101.ink, 'start', '700'))
  parts.push(cg101Dot(Mx, OY, c101.teal, 4.5))
  parts.push(cg101Txt(Mx - 6, OY + 26, 'M (−5, 0)', 11.5, c101.tealInk, 'end', '700'))
  parts.push(cg101Dot(Mx, Py, c101.orange, 5.5))
  parts.push(cg101Txt(Mx + 12, Py + 4, 'P (−5, −12)', 12.5, c101.ink, 'start', '700'))
  // leg and hypotenuse readings
  parts.push(cg101Txt((OX + Mx) / 2, OY - 10, 'OM = |x| = 5', 12, c101.green, 'middle', '700'))
  parts.push(cg101Txt(Mx - 10, (OY + Py) / 2, 'MP = |y| = 12', 12, c101.tealInk, 'end', '700'))
  parts.push(cg101Txt((OX + Mx) / 2 - 6, (OY + Py) / 2 + 22, '13', 13, c101.amber, 'middle', '700'))
  // footnotes
  parts.push(cg101Txt(380, 344, 'the drop foot M is at signed distance x = −5 along X′OX and the drop itself runs |y| = 12 — the legs of a right triangle at M', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 360, 'OP² = OM² + MP² = 5² + 12² = 25 + 144 = 169 ⇒ OP = 13 — the pinned 5-12-13 witness, certified by the frame itself', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 376, 'signs die in the square: all four addresses (±5, ±12) sit 13 from the origin — the quadrant is invisible to OP', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 388, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — oblique versus rectangular: the SAME point P(4,3)  */
/* carries (4,3) in the rectangular frame and (2.2679492, 3.4641016)   */
/* in a frame whose y′ leans 30°; O (210,330), u = 52                  */
/* ------------------------------------------------------------------ */
const cg101F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 210, OY = 330, u = 52
  const Px = OX + 4 * u, Py = OY - 3 * u // (418, 174)
  const Rx = OX + 2.2679492 * u // 327.9 — the x-leg\u2019s end
  parts.push(cg101Txt(380, 16, 'RECTANGULAR VERSUS OBLIQUE — WHY PERPENDICULAR AXES WIN (u = 52 px)', 13, c101.ink, 'middle', '700'))
  // the rectangular frame (green, solid)
  parts.push(cg101Line(110, OY, 700, OY, c101.green, 2.8))
  parts.push(cg101Head(704, OY, 1, 0, c101.green))
  parts.push(cg101Line(OX, 370, OX, 80, c101.green, 2.8))
  parts.push(cg101Head(OX, 76, 0, -1, c101.green))
  parts.push(cg101Txt(712, OY + 5, 'X', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(198, 92, 'Y', 12.5, c101.green, 'end', '700'))
  parts.push(cg101Txt(198, OY + 18, 'O', 12.5, c101.ink, 'end', '700'))
  // the oblique y′ axis, leaning 30 degrees off the vertical (dashed orange)
  parts.push(cg101Line(OX, OY, OX + 0.5 * 290, OY - 0.8660254 * 290, c101.orange, 2.4, '7 5'))
  parts.push(cg101Head(OX + 0.5 * 294, OY - 0.8660254 * 294, 0.5, -0.8660254, c101.orange))
  parts.push(cg101Txt(OX + 0.5 * 294 + 10, OY - 0.8660254 * 294 + 2, 'Y′ (leaning 30°)', 11.5, c101.orange, 'start', '700'))
  parts.push(cg101Arc(OX, OY, 40, -90, -60, c101.amber, 2))
  parts.push(cg101Txt(254, 294, '30°', 11, c101.amber, 'start', '700'))
  // the rectangular drops (teal)
  parts.push(cg101Line(Px, Py, Px, OY, c101.teal, 2, '5 4'))
  parts.push(cg101Line(Px, Py, OX, Py, c101.teal, 2, '5 4'))
  parts.push(cg101RA(Px, OY, -1, 0, 0, -1, 8, c101.red))
  parts.push(cg101RA(OX, Py, 1, 0, 0, 1, 8, c101.red))
  parts.push(cg101Txt(Px + 10, 252, 'MP = 3', 11.5, c101.tealInk, 'start', '700'))
  parts.push(cg101Txt(OX + 104, OY + 16, 'OM = 4', 11.5, c101.green, 'middle', '700'))
  // the oblique construction: b along the leaning axis, then a along X (computed)
  parts.push(cg101Line(OX, OY, Rx, OY, c101.orange, 2.2, '6 5'))
  parts.push(cg101Line(Rx, OY, Px, Py, c101.orange, 2.2, '6 5'))
  parts.push(cg101Dot(Rx, OY, c101.orange, 3.5))
  parts.push(cg101Txt(272, 320, 'a = 2.2679492', 11, c101.orange, 'middle', '700'))
  parts.push(cg101Halo(334, 306, 'b = 3.4641016', 11, c101.orange, 'end', '700'))
  // the point, identical in both frames
  parts.push(cg101Dot(Px, Py, c101.orange, 5.5))
  parts.push(cg101Txt(Px + 12, Py + 18, 'P (4, 3) — the SAME point', 12.5, c101.ink, 'start', '700'))
  // footnotes
  parts.push(cg101Txt(380, 392, 'same point, two frames: rectangular P = (4, 3); oblique (y′ leaning 30° off the vertical) P = (2.2679492, 3.4641016)', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 408, 'the oblique arithmetic: b·cos30° = 3 ⇒ b = 3.4641016, and a + b·sin30° = 4 ⇒ a = 2.2679492 — computed, not staged', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 424, 'why perpendicular wins: the drops ARE the coordinates — only the rectangular frame keeps the address a signed-distance certificate', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 436, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the plotting practice grid: five plotted addresses */
/* (2,3) I, (−3,1) II, (−2,−3) III, (4,−1) IV, (0,2) axis; O           */
/* (380,245), u = 44, grid −7..7 by −4..4; plotting drops on point 1   */
/* ------------------------------------------------------------------ */
const cg101F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 380, OY = 245, u = 44
  parts.push(cg101Txt(380, 16, 'THE PLOTTING PRACTICE GRID — FIVE ADDRESSES, FIVE DOTS, NO COLLISIONS (u = 44 px)', 13, c101.ink, 'middle', '700'))
  // the faint grid
  for (let k = -7; k <= 7; k++) parts.push(cg101Line(OX + k * u, 69, OX + k * u, 421, c101.faint, k === 0 ? 0 : 1, ''))
  for (let k = -4; k <= 4; k++) parts.push(cg101Line(72, OY + k * u, 688, OY + k * u, c101.faint, k === 0 ? 0 : 1, ''))
  // the axes
  parts.push(cg101Line(64, OY, 700, OY, c101.green, 2.6))
  parts.push(cg101Head(704, OY, 1, 0, c101.green))
  parts.push(cg101Line(OX, 430, OX, 60, c101.green, 2.6))
  parts.push(cg101Head(OX, 56, 0, -1, c101.green))
  parts.push(cg101Txt(712, OY + 5, 'X', 12, c101.ink, 'start', '700'))
  parts.push(cg101Txt(56, OY + 20, 'X′', 12, c101.ink, 'start', '700'))
  parts.push(cg101Txt(388, 68, 'Y', 12, c101.ink, 'start', '700'))
  parts.push(cg101Txt(388, 428, 'Y′', 12, c101.ink, 'start', '700'))
  parts.push(cg101Txt(368, OY + 20, 'O', 12, c101.ink, 'end', '700'))
  // axis numbers every two units
  for (const k of [-6, -4, -2, 2, 4, 6]) parts.push(cg101Txt(OX + k * u, OY + 20, k < 0 ? `−${-k}` : `${k}`, 10.5, c101.mid, 'middle'))
  for (const k of [-4, -2, 4]) parts.push(cg101Txt(OX - 12, OY - k * u + 4, k < 0 ? `−${-k}` : `${k}`, 10.5, c101.mid, 'end'))
  // plotting drops on the first address
  parts.push(cg101Line(OX + 2 * u, OY - 3 * u, OX + 2 * u, OY, c101.teal, 1.8, '4 3'))
  parts.push(cg101Line(OX + 2 * u, OY - 3 * u, OX, OY - 3 * u, c101.teal, 1.8, '4 3'))
  parts.push(cg101RA(OX + 2 * u, OY, -1, 0, 0, -1, 7, c101.red))
  parts.push(cg101RA(OX, OY - 3 * u, 1, 0, 0, 1, 7, c101.red))
  // the five addresses with badges
  const pts: Array<{ a: number; b: number; lab: string; lx: number; ly: number; la: 'start' | 'end'; bx: number; by: number; tag: string; dot: string }> = [
    { a: 2, b: 3, lab: '(2, 3)', lx: 456, ly: 109, la: 'end', bx: 494, by: 95, tag: '1', dot: c101.teal },
    { a: -3, b: 1, lab: '(−3, 1)', lx: 260, ly: 197, la: 'start', bx: 222, by: 183, tag: '2', dot: c101.teal },
    { a: -2, b: -3, lab: '(−2, −3)', lx: 304, ly: 381, la: 'start', bx: 266, by: 399, tag: '3', dot: c101.teal },
    { a: 4, b: -1, lab: '(4, −1)', lx: 568, ly: 283, la: 'start', bx: 582, by: 307, tag: '4', dot: c101.teal },
    { a: 0, b: 2, lab: '(0, 2)', lx: 392, ly: 151, la: 'start', bx: 354, by: 135, tag: '5', dot: c101.orange },
  ]
  for (const p of pts) {
    const px = OX + p.a * u, py = OY - p.b * u
    parts.push(cg101Dot(px, py, p.dot, 5.5))
    parts.push(cg101Txt(p.lx, p.ly, p.lab, 11.5, c101.ink, p.la, '700'))
    parts.push(cg101Badge(p.bx, p.by, p.tag, c101.amber))
  }
  // footnotes
  parts.push(cg101Txt(380, 446, 'plotting discipline: read the abscissa along X′OX, walk the perpendicular, count the ordinate, mark, label — Figure F1\u2019s machine run in reverse', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 462, 'five addresses, five dots, no collisions: distinct ordered pairs always land on distinct points — the census is one-to-one', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 478, 'the passports: (2, 3) → I, (−3, 1) → II, (−2, −3) → III, (4, −1) → IV — and (0, 2) carries a zero: axis point, no quadrant', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 490, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the sign-passport census drawn for Exercise    */
/* L2-1: (2,3) I, (−5,4) II, (−4,−3) III, (6,−2) IV, (0,−4) axis;      */
/* O (380,235), u = 36                                                 */
/* ------------------------------------------------------------------ */
const cg101S1 = (): string => {
  const parts: string[] = []
  const OX = 380, OY = 235, u = 36
  parts.push(cg101Txt(380, 16, 'S1 — THE SIGN-PASSPORT CENSUS, DRAWN (u = 36 px)', 13, c101.ink, 'middle', '700'))
  for (let k = -6; k <= 7; k++) parts.push(cg101Line(OX + k * u, 55, OX + k * u, 415, c101.faint, 1, ''))
  for (let k = -5; k <= 5; k++) parts.push(cg101Line(128, OY + k * u, 668, OY + k * u, c101.faint, 1, ''))
  parts.push(cg101Line(120, OY, 676, OY, c101.green, 2.4))
  parts.push(cg101Head(680, OY, 1, 0, c101.green))
  parts.push(cg101Line(OX, 424, OX, 50, c101.green, 2.4))
  parts.push(cg101Head(OX, 46, 0, -1, c101.green))
  parts.push(cg101Txt(686, OY + 5, 'X', 11.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(108, OY + 18, 'X′', 11.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(386, 60, 'Y', 11.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(386, 420, 'Y′', 11.5, c101.ink, 'start', '700'))
  const pts: Array<{ a: number; b: number; lab: string; lx: number; ly: number; dot: string }> = [
    { a: 2, b: 3, lab: '(2, 3) — quadrant I', lx: 464, ly: 123, dot: c101.teal },
    { a: -5, b: 4, lab: '(−5, 4) — quadrant II', lx: 212, ly: 87, dot: c101.teal },
    { a: -4, b: -3, lab: '(−4, −3) — quadrant III', lx: 248, ly: 347, dot: c101.teal },
    { a: 6, b: -2, lab: '(6, −2) — quadrant IV', lx: 608, ly: 303, dot: c101.teal },
    { a: 0, b: -4, lab: '(0, −4) — axis: no quadrant', lx: 392, ly: 383, dot: c101.orange },
  ]
  for (const p of pts) {
    parts.push(cg101Dot(OX + p.a * u, OY - p.b * u, p.dot, 5))
    parts.push(cg101Txt(p.lx, p.ly, p.lab, 11, c101.ink, 'start', '700'))
  }
  parts.push(cg101Txt(380, 440, 'each verdict is the sign census read at the point: a negative abscissa with a positive ordinate hands over II, and so on round the wheel', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 456, '(0, −4) carries a zero — the axis census applies: an axis point belongs to NO quadrant', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 468, 'The sign-passport census drawn: five plotted addresses with their quadrant verdicts and one axis point carrying no quadrant', 'A light grid with green axes and five orange or teal dots: (2, 3) in quadrant I, (−5, 4) in quadrant II, (−4, −3) in quadrant III, (6, −2) in quadrant IV and (0, −4) on the negative y-axis labelled as belonging to no quadrant. Notes below state that each verdict comes from the sign census and that the zero address sends the point to the axis.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — three origin-distance triangles side by side:  */
/* (−9,12) → 15, (−5,−12) → 13 (the pinned witness), (7,24) → 25;      */
/* per-panel scales u = 6.5, 6.5, 4.5                                  */
/* ------------------------------------------------------------------ */
const cg101S2 = (): string => {
  const parts: string[] = []
  parts.push(cg101Txt(380, 16, 'S2 — THREE ORIGIN-DISTANCE TRIANGLES, EACH TRUE TO SCALE AT ITS OWN u', 13, c101.ink, 'middle', '700'))
  parts.push(cg101Line(253, 40, 253, 310, c101.faint, 1.4, '3 4'))
  parts.push(cg101Line(507, 40, 507, 310, c101.faint, 1.4, '3 4'))
  // panel 1: (−9, 12), u = 6.5 — O (190,88), M (131.5,88), P (131.5,166)
  parts.push(cg101Txt(126, 44, '(−9, 12)', 12, c101.ink, 'middle', '700'))
  parts.push(cg101Poly([[190, 88], [131.5, 88], [131.5, 166]], c101.panel, 0.6, c101.green, 2.2))
  parts.push(cg101RA(131.5, 88, 1, 0, 0, 1, 7, c101.red))
  parts.push(cg101Line(105, 88, 225, 88, c101.teal, 1.6, '4 3'))
  parts.push(cg101Dot(190, 88, c101.ink, 4), cg101Dot(131.5, 88, c101.teal, 3.5), cg101Dot(131.5, 166, c101.orange, 4))
  parts.push(cg101Txt(196, 84, 'O', 10.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(125, 84, 'M', 10.5, c101.tealInk, 'end', '700'))
  parts.push(cg101Txt(123, 170, 'P', 10.5, c101.ink, 'end', '700'))
  parts.push(cg101Txt(160, 82, '9', 10.5, c101.green, 'middle', '700'))
  parts.push(cg101Txt(124, 130, '12', 10.5, c101.tealInk, 'end', '700'))
  parts.push(cg101Txt(150, 128, '15', 10.5, c101.amber, 'middle', '700'))
  parts.push(cg101Txt(126, 204, '9² + 12² = 81 + 144 = 225 = 15²', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(126, 220, 'OP = 15 exactly', 11, c101.amber, 'middle', '700'))
  // panel 2: (−5, −12), u = 6.5 — O (444,88), M (411.5,88), P (411.5,166)
  parts.push(cg101Txt(380, 44, '(−5, −12) — the pinned witness', 12, c101.ink, 'middle', '700'))
  parts.push(cg101Poly([[444, 88], [411.5, 88], [411.5, 166]], c101.panel2, 0.7, c101.green, 2.2))
  parts.push(cg101RA(411.5, 88, 1, 0, 0, 1, 7, c101.red))
  parts.push(cg101Line(385, 88, 505, 88, c101.teal, 1.6, '4 3'))
  parts.push(cg101Dot(444, 88, c101.ink, 4), cg101Dot(411.5, 88, c101.teal, 3.5), cg101Dot(411.5, 166, c101.orange, 4))
  parts.push(cg101Txt(450, 84, 'O', 10.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(405, 84, 'M', 10.5, c101.tealInk, 'end', '700'))
  parts.push(cg101Txt(403, 170, 'P', 10.5, c101.ink, 'end', '700'))
  parts.push(cg101Txt(428, 82, '5', 10.5, c101.green, 'middle', '700'))
  parts.push(cg101Txt(404, 130, '12', 10.5, c101.tealInk, 'end', '700'))
  parts.push(cg101Txt(430, 128, '13', 10.5, c101.amber, 'middle', '700'))
  parts.push(cg101Txt(380, 204, '5² + 12² = 25 + 144 = 169 = 13²', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 220, 'OP = 13 — the 5-12-13 witness', 11, c101.amber, 'middle', '700'))
  // panel 3: (7, 24), u = 4.5 — O (694,48), M (725.5,48), P (725.5,156)
  parts.push(cg101Txt(630, 44, '(7, 24)', 12, c101.ink, 'middle', '700'))
  parts.push(cg101Poly([[694, 48], [725.5, 48], [725.5, 156]], c101.panel3, 0.6, c101.green, 2.2))
  parts.push(cg101RA(725.5, 48, -1, 0, 0, 1, 7, c101.red))
  parts.push(cg101Line(672, 48, 748, 48, c101.teal, 1.6, '4 3'))
  parts.push(cg101Dot(694, 48, c101.ink, 4), cg101Dot(725.5, 48, c101.teal, 3.5), cg101Dot(725.5, 156, c101.orange, 4))
  parts.push(cg101Txt(688, 44, 'O', 10.5, c101.ink, 'end', '700'))
  parts.push(cg101Txt(731, 44, 'M', 10.5, c101.tealInk, 'start', '700'))
  parts.push(cg101Txt(731, 160, 'P', 10.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(710, 42, '7', 10.5, c101.green, 'middle', '700'))
  parts.push(cg101Txt(719, 105, '24', 10.5, c101.tealInk, 'end', '700'))
  parts.push(cg101Txt(630, 204, '7² + 24² = 49 + 576 = 625 = 25²', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(630, 220, 'OP = 25 exactly', 11, c101.amber, 'middle', '700'))
  parts.push(cg101Txt(380, 330, 'Pythagoras at the drop foot: OP² = |x|² + |y|² — the frame builds the right triangle every time, in every quadrant', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 346, 'the pinned row: (−5, −12) → 5, 12, 13; our own witnesses: 9-12-15 and 7-24-25 — OP measures distance only, never direction', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 360, 'Three origin-distance right triangles true to scale: the 9-12-15 triangle at (−9, 12), the pinned 5-12-13 witness at (−5, −12) and the 7-24-25 triangle at (7, 24)', 'Three panels separated by faint rules, each holding a shaded right triangle with its right angle at the drop foot M: the legs labelled with the axis distances 9 and 12, 5 and 12, and 7 and 24, the hypotenuse distances 15, 13 and 25 marked, and beneath each panel the Pythagoras arithmetic and the resulting origin distance.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the reflection census for our own witness      */
/* (−2,−3): images (−2,3), (2,−3), (−3,−2); O (400,240), u = 28        */
/* ------------------------------------------------------------------ */
const cg101S3 = (): string => {
  const parts: string[] = []
  const OX = 400, OY = 240, u = 28
  const P: [number, number] = [OX - 2 * u, OY + 3 * u] // (344, 324)
  const I1: [number, number] = [OX - 2 * u, OY - 3 * u] // (344, 156)
  const I2: [number, number] = [OX + 2 * u, OY + 3 * u] // (456, 324)
  const I3: [number, number] = [OX - 3 * u, OY + 2 * u] // (316, 296)
  parts.push(cg101Txt(380, 16, 'S3 — THE REFLECTION CENSUS ON (−2, −3): THREE MIRRORS, THREE IMAGES', 13, c101.ink, 'middle', '700'))
  parts.push(cg101Line(90, OY, 710, OY, c101.green, 2.8))
  parts.push(cg101Head(714, OY, 1, 0, c101.green))
  parts.push(cg101Head(86, OY, -1, 0, c101.green))
  parts.push(cg101Line(OX, 452, OX, 40, c101.green, 2.8))
  parts.push(cg101Head(OX, 36, 0, -1, c101.green))
  parts.push(cg101Head(OX, 456, 0, 1, c101.green))
  parts.push(cg101Line(188, 452, 612, 28, c101.orange, 2.4))
  parts.push(cg101Txt(618, 30, 'the mirror y = x', 11, c101.orange, 'start', '700'))
  parts.push(cg101Txt(700, OY + 18, 'X′OX', 11, c101.ink, 'middle', '700'))
  parts.push(cg101Txt(OX + 8, 50, 'Y′OY', 11, c101.ink, 'start', '700'))
  parts.push(cg101Txt(OX - 12, OY + 20, 'O', 11.5, c101.ink, 'end', '700'))
  parts.push(cg101Line(P[0], P[1], I1[0], I1[1], c101.teal, 2, '5 4'))
  parts.push(cg101Line(P[0], P[1], I2[0], I2[1], c101.teal, 2, '5 4'))
  parts.push(cg101Line(P[0], P[1], I3[0], I3[1], c101.teal, 2, '5 4'))
  parts.push(cg101RA(P[0], OY, 0, 1, -1, 0, 8, c101.red))
  parts.push(cg101RA(OX, P[1], 0, 1, 1, 0, 8, c101.red))
  parts.push(cg101RA(330, 310, -0.707, -0.707, 0.707, -0.707, 8, c101.red))
  parts.push(cg101Dot(P[0], P[1], c101.ink, 5.5))
  parts.push(cg101Txt(P[0], P[1] + 20, 'P (−2, −3)', 12, c101.ink, 'middle', '700'))
  parts.push(cg101Dot(I1[0], I1[1], c101.teal, 5))
  parts.push(cg101Txt(I1[0] - 12, I1[1] - 6, '(−2, 3)', 11.5, c101.tealInk, 'end', '700'))
  parts.push(cg101Txt(I1[0] - 12, I1[1] + 10, 'x-axis: y flips → II', 10.5, c101.tealInk, 'end', '600'))
  parts.push(cg101Dot(I2[0], I2[1], c101.teal, 5))
  parts.push(cg101Txt(I2[0] + 12, I2[1] + 4, '(2, −3)', 11.5, c101.tealInk, 'start', '700'))
  parts.push(cg101Txt(I2[0] + 12, I2[1] + 20, 'y-axis: x flips → IV', 10.5, c101.tealInk, 'start', '600'))
  parts.push(cg101Dot(I3[0], I3[1], c101.teal, 5))
  parts.push(cg101Txt(I3[0] - 12, I3[1] - 10, '(−3, −2)', 11.5, c101.orange, 'end', '700'))
  parts.push(cg101Txt(I3[0] - 12, I3[1] + 6, 'y = x: swap → III', 10.5, c101.orange, 'end', '600'))
  parts.push(cg101Txt(380, 478, 'the pinned witness was (−3, 5); this census is our own: (−2, −3) → flip y → (−2, 3), flip x → (2, −3), swap → (−3, −2)', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 494, 'quadrant check by the passport: (−2, 3) → II, (2, −3) → IV, (−3, −2) → III — one sign moves at a time, as the wheel predicts', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 506, 'The reflection census on the point (−2, −3): the three mirrors and the three images with their quadrant verdicts', 'A green x-axis and y-axis with an orange mirror line y equals x. The ink point P at (−2, −3) in the third quadrant sends dashed teal connectors to its three images: (−2, 3) above it in quadrant II, (2, −3) beside it in quadrant IV and (−3, −2) across the diagonal in quadrant III, each connector perpendicular to and halved by its mirror. Notes below give the sign checks and the quadrant verdicts.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the oblique frame at lean 60°: same P(4,3),    */
/* address (−1.1961524, 6); O (210,330), u = 52                        */
/* ------------------------------------------------------------------ */
const cg101S4 = (): string => {
  const parts: string[] = []
  const OX = 210, OY = 330, u = 52
  const Px = OX + 4 * u, Py = OY - 3 * u // (418, 174)
  const Qx = OX + 6 * 0.8660254 * u // 480.2
  parts.push(cg101Txt(380, 16, 'S4 — THE OBLIQUE FRAME AT LEAN 60°: THE SAME P, A WORSE ADDRESS (u = 52 px)', 13, c101.ink, 'middle', '700'))
  parts.push(cg101Line(110, OY, 700, OY, c101.green, 2.8))
  parts.push(cg101Head(704, OY, 1, 0, c101.green))
  parts.push(cg101Line(OX, 370, OX, 80, c101.green, 2.8))
  parts.push(cg101Head(OX, 76, 0, -1, c101.green))
  parts.push(cg101Txt(712, OY + 5, 'X', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(198, 92, 'Y', 12.5, c101.green, 'end', '700'))
  parts.push(cg101Txt(198, OY + 18, 'O', 12.5, c101.ink, 'end', '700'))
  parts.push(cg101Line(OX, OY, OX + 0.8660254 * 300, OY - 0.5 * 300, c101.orange, 2.4, '7 5'))
  parts.push(cg101Head(OX + 0.8660254 * 304, OY - 0.5 * 304, 0.8660254, -0.5, c101.orange))
  parts.push(cg101Txt(OX + 0.8660254 * 304 + 17, OY - 0.5 * 304, 'Y″ (leaning 60°)', 11.5, c101.orange, 'start', '700'))
  parts.push(cg101Arc(OX, OY, 40, -90, -30, c101.amber, 2))
  parts.push(cg101Txt(258, 304, '60°', 11, c101.amber, 'start', '700'))
  parts.push(cg101Line(Px, Py, Px, OY, c101.teal, 2, '5 4'))
  parts.push(cg101Txt(Px + 10, 252, 'MP = 3', 11.5, c101.tealInk, 'start', '700'))
  parts.push(cg101Txt(OX + 104, OY + 16, 'OM = 4', 11.5, c101.green, 'middle', '700'))
  parts.push(cg101Line(OX, OY, Qx, Py, c101.orange, 2.2, '6 5'))
  parts.push(cg101Line(Qx, Py, Px, Py, c101.orange, 2.2, '6 5'))
  parts.push(cg101Dot(Qx, Py, c101.orange, 3.5))
  parts.push(cg101Txt(338, 280, 'b = 6', 11, c101.orange, 'start', '700'))
  parts.push(cg101Txt(449, 164, 'a = −1.1961524 (NEGATIVE!)', 11, c101.orange, 'middle', '700'))
  parts.push(cg101Dot(Px, Py, c101.orange, 5.5))
  parts.push(cg101Txt(Px + 12, Py + 28, 'P (4, 3) — the SAME point', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(380, 396, 'same point P(4, 3): lean 60° gives b·cos60° = 3 ⇒ b = 6, and a = 4 − 6·sin60° = −1.1961524 — the abscissa went NEGATIVE', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 412, 'a point visibly right of Y′OY carrying a negative abscissa: in oblique frames the signs stop meaning direction at a glance', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 428, 'rectangular axes are not a convention we merely tolerate — they are the choice that keeps the address a signed-distance certificate', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 440, 'The oblique frame at lean 60 degrees: the same point P(4, 3) now carries the abscissa −1.1961524 and ordinate 6', 'Green rectangular axes and a dashed orange leaning axis at 60 degrees from the vertical. The construction runs 6 units along the leaning axis to a waypoint and then 1.1961524 units LEFT along the x-axis to reach P, so the oblique abscissa is negative although the point sits right of the y-axis. The teal drop MP = 3 and OM = 4 show the rectangular readings for contrast.', parts)
}

/* ------------------------------------------------------------------ */
/* COORDINATE GEOMETRY lesson 1.1                                      */
/* ------------------------------------------------------------------ */


/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — amber/orange        */
/* metric family, the cg102 hue family per the master plan)            */
/* ------------------------------------------------------------------ */
const c102 = {
  ink: '#7c2d12', // primary text — deep umber ink
  mid: '#c2410c', // burnt orange — second-level labels, computed values
  amber: '#d97706', // bright amber — key pinned values, connectors
  gold: '#b45309', // dark amber — structure strokes, the axes themselves
  orange: '#ea580c', // vivid orange — points, moving elements, accents
  red: '#dc2626', // vivid red — right angles, warnings, verdicts
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  panel3: '#fff7ed', // palest orange fill — negative/subtracted strips
  sep: '#fde68a', // amber-200 separators
  faint: '#fcd34d', // amber-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f102 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg102 SVG helpers (plain text only — no $, minus is U+2212; the     */
/* halo variant strokes white BEHIND the glyph via paint-order, never  */
/* white fill + white stroke on the same text)                         */
/* ------------------------------------------------------------------ */
const cg102Txt = (
  x: number, y: number, s: string,
  size = 13, color = c102.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg102Halo = (
  x: number, y: number, s: string,
  size = 11, color = c102.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${c102.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg102Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c102.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg102Dot = (x: number, y: number, color = c102.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg102Ring = (x: number, y: number, color = c102.orange, r = 6): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c102.white}" stroke="${color}" stroke-width="2.6"/>`

const cg102Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg102Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg102Circ = (cx: number, cy: number, r: number, color = c102.amber, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen, ccw = true flips to counterclockwise  */
const cg102Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = c102.amber, w = 1.8, ccw = false,
): string => {
  const p = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** badge — the badge law: disc r >= 17, text >= 10.5, dark text,       */
/** colour carried by the RING, never by the glyph                      */
const cg102Badge = (x: number, y: number, s: string, ring = c102.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${c102.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f102}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

const cg102RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c102.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg102Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg102Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c102.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg102Line(sx, sy, ex, ey, color, w, dash) + cg102Head(x2, y2, ux, uy, color) +
    (both ? cg102Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg102Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the axis-corner right triangle behind the distance */
/* formula: A(−2,3), B(6,−1), corner C(6,3); legs 8 and 4, AB=√80;     */
/* O (250,210), u = 40                                                 */
/* ------------------------------------------------------------------ */
const cg102F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 250, OY = 210, u = 40
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(-2, 3), B = pt(6, -1), C = pt(6, 3)
  parts.push(cg102Txt(380, 16, 'THE AXIS-CORNER TRIANGLE — EVERY DISTANCE IS A HYPOTENUSE (TRUE TO SCALE, u = 40 px)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(80, OY, 700, OY, c102.gold, 2.8))
  parts.push(cg102Head(704, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 380, OX, 60, c102.gold, 2.8))
  parts.push(cg102Head(OX, 56, 0, -1, c102.gold))
  parts.push(cg102Txt(710, OY + 5, 'X', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(68, OY + 20, 'X′', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(258, 66, 'Y', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(258, 378, 'Y′', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Dot(OX, OY, c102.ink, 4.5))
  parts.push(cg102Txt(240, OY + 20, 'O', 12.5, c102.ink, 'end', '700'))
  // ticks
  for (const k of [-2, -1, 1, 2, 3, 4, 5, 6]) {
    const tx = OX + k * u
    parts.push(cg102Line(tx, OY - 5, tx, OY + 5, c102.faint, 1.6))
    parts.push(cg102Txt(k === 6 ? tx + 12 : tx, OY + 22, k < 0 ? `−${-k}` : `${k}`, 10.5, c102.mid, 'middle'))
  }
  for (const k of [-1, 1, 2, 3]) {
    const ty = OY - k * u
    parts.push(cg102Line(OX - 5, ty, OX + 5, ty, c102.faint, 1.6))
    parts.push(cg102Txt(OX - 12, k === 3 ? ty - 6 : ty + 4, k < 0 ? `−${-k}` : `${k}`, 10.5, c102.mid, 'end'))
  }
  // the corner legs + hypotenuse
  parts.push(cg102Poly([A, C, B], c102.panel, 0.55, c102.amber, 2.4))
  parts.push(cg102Line(A[0], A[1], B[0], B[1], c102.orange, 3.2))
  parts.push(cg102RA(C[0], C[1], -1, 0, 0, 1, 11, c102.red))
  parts.push(cg102Ring(A[0], A[1], c102.orange), cg102Ring(B[0], B[1], c102.orange), cg102Dot(C[0], C[1], c102.ink, 4.5))
  // labels
  parts.push(cg102Txt(A[0] - 12, A[1] - 8, 'A(−2, 3)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(B[0] + 12, B[1] + 16, 'B(6, −1)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(C[0] + 12, C[1] - 6, 'C(6, 3) — the axis-corner', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(A[0] + 86, C[1] + 16, 'horizontal leg |Δx| = |6−(−2)| = 8', 11.5, c102.amber, 'start', '700'))
  parts.push(cg102Txt(C[0] + 12, (C[1] + B[1]) / 2, 'vertical leg |Δy| = 4', 11.5, c102.amber, 'start', '700'))
  parts.push(cg102Halo(330, 186, 'AB = √80 = 4√5 ≈ 8.9442719', 12.5, c102.orange, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 404, 'the corner C(6, 3) is manufactured from the two addresses: run Δx = 8 along the axis, drop Δy = −4 — the legs are 8 and 4, the signs dead in the squares', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 420, 'Pythagoras (Geometry 4.4) closes the corner: AB² = 8² + 4² = 64 + 16 = 80, so AB = √80 = 4√5 ≈ 8.9442719 — irrational, and honest about it', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 436, 'the formula never asks which quadrant anyone is in — A above the axis, B below, and the corner still lands in the two legs', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 452, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the similar-triangles derivation of the section    */
/* formula: A(0,0), P(2,3) internal 1:2, B(6,9); drops PM, BN;         */
/* △APM ~ △ANB with ratio 1 : 3. O (150,350), u = 30                   */
/* ------------------------------------------------------------------ */
const cg102F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 150, OY = 350, u = 30
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(0, 0), P = pt(2, 3), B = pt(6, 9), M = pt(2, 0), N = pt(6, 0)
  parts.push(cg102Txt(380, 16, 'THE SECTION FORMULA FROM SIMILAR TRIANGLES — THE PINNED 1 : 2 SPLIT OF A(0, 0) AND B(6, 9)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(60, OY, 360, OY, c102.gold, 2.6))
  parts.push(cg102Head(364, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 372, OX, 56, c102.gold, 2.6))
  parts.push(cg102Head(OX, 52, 0, -1, c102.gold))
  parts.push(cg102Txt(372, OY + 5, 'X', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(OX + 8, 62, 'Y', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Dot(OX, OY, c102.ink, 4.5))
  parts.push(cg102Txt(142, OY + 18, 'A(0, 0)', 12, c102.ink, 'end', '700'))
  // the segment with its 1:2 point, and the two drops
  parts.push(cg102Poly([A, P, M], c102.panel, 0.7, c102.amber, 2))
  parts.push(cg102Poly([A, B, N], c102.panel2, 0.4, c102.amber, 2))
  parts.push(cg102Line(A[0], A[1], B[0], B[1], c102.orange, 3))
  parts.push(cg102Line(P[0], P[1], M[0], M[1], c102.gold, 2, '5 4'))
  parts.push(cg102Line(B[0], B[1], N[0], N[1], c102.gold, 2, '5 4'))
  parts.push(cg102RA(M[0], M[1], -1, 0, 0, -1, 9, c102.red))
  parts.push(cg102RA(N[0], N[1], -1, 0, 0, -1, 9, c102.red))
  parts.push(cg102Ring(P[0], P[1], c102.orange), cg102Ring(B[0], B[1], c102.orange))
  parts.push(cg102Dot(M[0], M[1], c102.gold, 4), cg102Dot(N[0], N[1], c102.gold, 4))
  // labels
  parts.push(cg102Txt(P[0] - 10, P[1] - 8, 'P(2, 3)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(B[0] + 6, B[1] - 8, 'B(6, 9)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(M[0] + 4, OY + 18, 'M(2, 0)', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Txt(N[0] + 4, OY + 18, 'N(6, 0)', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Txt(M[0] - 8, (M[1] + P[1]) / 2 - 40, 'MP = 3', 11, c102.mid, 'end', '700'))
  parts.push(cg102Txt(N[0] - 8, (N[1] + B[1]) / 2 + 40, 'NB = 9', 11, c102.mid, 'end', '700'))
  // the right-hand derivation panel
  parts.push(cg102Rect(392, 60, 344, 250, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(564, 88, '△APM ~ △ANB — AA: the drops are both', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(564, 106, 'perpendicular to the axis, the angle at A shared', 11.5, c102.ink, 'middle'))
  parts.push(cg102Txt(564, 136, 'AM : AN = 2 : 6 = 1 : 3', 12, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(564, 158, 'MP : NB = 3 : 9 = 1 : 3', 12, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(564, 180, 'AP : AB = 1 : 3 — so AP : PB = 1 : 2', 12, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(564, 210, 'the ratio m : n passes from hypotenuse to feet:', 11, c102.mid, 'middle'))
  parts.push(cg102Txt(564, 230, 'AM = 3·AP means x-P = (1·6 + 2·0)/3 = 2', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(564, 250, 'MP = 3·PB … y-P = (1·9 + 2·0)/3 = 3', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(564, 292, 'P(2, 3) — the pinned internal witness', 12, c102.orange, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 400, 'two right triangles under one shared angle: the similarity walks the ratio m : n from the segment onto the drops and the feet', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 416, 'with A off the origin the same picture needs three drops — AL, PM, BN — and hands over Equation (1.6), the section formula', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 432, 'check by distance: AP = √13 ≈ 3.6055513 and PB = 2√13 ≈ 7.2111026 — the ratio is real, not just claimed', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — internal vs external division on one line:         */
/* A(0,0), P(2,3), B(6,9), E(−6,−9) = mirror of B in A;                */
/* O (380,235), u = 18                                                 */
/* ------------------------------------------------------------------ */
const cg102F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 380, OY = 235, u = 18
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(0, 0), P = pt(2, 3), B = pt(6, 9), E = pt(-6, -9)
  parts.push(cg102Txt(380, 16, 'ONE LINE, TWO MACHINES — INTERNAL P(2, 3) AND EXTERNAL E(−6, −9) ON THE SEGMENT A(0, 0) — B(6, 9)', 13, c102.ink, 'middle', '700'))
  // axes (faint — the line is the star)
  parts.push(cg102Line(90, OY, 500, OY, c102.faint, 2))
  parts.push(cg102Line(OX, 430, OX, 56, c102.faint, 2))
  parts.push(cg102Txt(506, OY + 5, 'X', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(OX + 8, 64, 'Y', 12, c102.ink, 'start', '700'))
  parts.push(cg102Dot(OX, OY, c102.ink, 3.5))
  // the full line through E, A, P, B with faint extensions
  parts.push(cg102Line(E[0] - 26, E[1] + 39, B[0] + 26, B[1] - 39, c102.faint, 2, '4 5'))
  parts.push(cg102Line(E[0], E[1], B[0], B[1], c102.gold, 2.6))
  // points
  parts.push(cg102Ring(A[0], A[1], c102.ink))
  parts.push(cg102Ring(P[0], P[1], c102.amber))
  parts.push(cg102Ring(B[0], B[1], c102.orange))
  parts.push(cg102Ring(E[0], E[1], c102.mid))
  // ratio badges
  parts.push(cg102Badge(P[0] + 30, P[1] - 6, '1:2', c102.amber))
  parts.push(cg102Badge(E[0] - 28, E[1] + 10, '1:2', c102.orange))
  // labels
  parts.push(cg102Txt(A[0] + 10, A[1] + 18, 'A(0, 0)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(P[0] - 12, P[1] + 6, 'P(2, 3)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(B[0] + 8, B[1] - 10, 'B(6, 9)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(E[0] - 6, E[1] - 14, 'E(−6, −9)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(P[0] + 100, P[1] - 38, 'internal — P between A and B', 11, c102.amber, 'end', '700'))
  parts.push(cg102Txt(E[0] + 6, E[1] - 34, 'external — E outside, beyond A', 11, c102.mid, 'start', '700'))
  // right-hand distance panel
  parts.push(cg102Rect(524, 96, 218, 216, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(633, 122, 'THE DISTANCE LEDGER', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(536, 148, 'AP = √13 ≈ 3.6055513', 11.5, c102.amber, 'start', '700'))
  parts.push(cg102Txt(536, 170, 'PB = 2√13 ≈ 7.2111026', 11.5, c102.amber, 'start', '700'))
  parts.push(cg102Txt(536, 192, 'AE = 3√13 ≈ 10.8166538', 11.5, c102.mid, 'start', '700'))
  parts.push(cg102Txt(536, 214, 'EB = 6√13 ≈ 21.6333077', 11.5, c102.mid, 'start', '700'))
  parts.push(cg102Txt(536, 244, 'AE : EB = 3√13 : 6√13 = 1 : 2', 11, c102.ink, 'start'))
  parts.push(cg102Txt(536, 266, 'AE : AP : PB = 3 : 1 : 2 —', 11, c102.ink, 'start'))
  parts.push(cg102Txt(536, 284, 'one √13 ruler measures all three', 11, c102.ink, 'start'))
  parts.push(cg102Txt(536, 304, 'E = mirror of B in A', 11.5, c102.orange, 'start', '700'))
  // footnotes
  parts.push(cg102Txt(380, 452, 'internal division solves for the point between (denominator m + n); external division solves outside it (denominator m − n)', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 470, 'the external 1:2 witness is a reflection in disguise: E(−6, −9) = 2A − B, with A the midpoint of EB — every value engine-pinned', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 490, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the trapezium decomposition proof of the shoelace: */
/* A(1,2), B(3,7) apex, C(5,4); drops AL, BM, CN; traps 9 + 11 − 12;   */
/* O (190,330), u = 38                                                 */
/* ------------------------------------------------------------------ */
const cg102F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 190, OY = 330, u = 38
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(1, 2), B = pt(3, 7), C = pt(5, 4)
  const L = pt(1, 0), M = pt(3, 0), N = pt(5, 0)
  parts.push(cg102Txt(380, 16, 'THE TRAPEZIUM DECOMPOSITION — THE SHOELACE PROVED UNDER THREE DROPS (TRUE TO SCALE, u = 38 px)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(100, OY, 460, OY, c102.gold, 2.6))
  parts.push(cg102Head(464, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 344, OX, 76, c102.faint, 1.8))
  parts.push(cg102Txt(178, 348, 'O', 11, c102.ink, 'end', '700'))
  // the subtracted trapezium (outline only) and the two counted strips
  parts.push(cg102Poly([A, L, N, C], c102.panel3, 0.85, c102.mid, 2, '6 4'))
  parts.push(cg102Poly([A, L, M, B], c102.panel, 0.65, c102.amber, 2.2))
  parts.push(cg102Poly([B, M, N, C], c102.panel2, 0.65, c102.amber, 2.2))
  parts.push(cg102Poly([A, B, C], 'none', 0, c102.orange, 3.2))
  parts.push(cg102RA(L[0], L[1], 1, 0, 0, -1, 8, c102.red))
  parts.push(cg102RA(M[0], M[1], -1, 0, 0, -1, 8, c102.red))
  parts.push(cg102RA(N[0], N[1], -1, 0, 0, -1, 8, c102.red))
  // point labels
  parts.push(cg102Txt(A[0] - 10, A[1] - 6, 'A(1, 2)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(B[0], B[1] - 8, 'B(3, 7)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(C[0] + 10, C[1] + 4, 'C(5, 4)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(L[0], OY + 18, 'L', 11, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(M[0], OY + 18, 'M', 11, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(N[0], OY + 18, 'N', 11, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(L[0] - 8, (A[1] + OY) / 2, 'AL = 2', 11, c102.mid, 'end', '700'))
  parts.push(cg102Halo(M[0] - 8, 190, 'BM = 7', 11, c102.mid, 'end', '700'))
  parts.push(cg102Txt(N[0] + 8, (C[1] + OY) / 2, 'CN = 4', 11, c102.mid, 'start', '700'))
  // strip verdict labels
  parts.push(cg102Halo(248, 300, '+9', 13, c102.amber, 'middle', '700'))
  parts.push(cg102Halo(356, 296, '+11', 13, c102.amber, 'middle', '700'))
  parts.push(cg102Halo(300, 244, '−12', 13, c102.mid, 'middle', '700'))
  // right-hand derivation panel
  parts.push(cg102Rect(452, 60, 296, 216, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(600, 86, 'Area(ABC) = ALMB + BMNC − ALNC', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(600, 112, 'ALMB: ½(2 + 7)·2 = 9', 11.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(600, 136, 'BMNC: ½(7 + 4)·2 = 11', 11.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(600, 160, 'ALNC: ½(2 + 4)·4 = 12', 11.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(600, 186, 'Area = 9 + 11 − 12 = 8', 12.5, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(600, 214, 'expand — the drops cancel:', 11, c102.mid, 'middle'))
  parts.push(cg102Txt(600, 234, 'Area = ½|x₁(y₂−y₃) + x₂(y₃−y₁)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(600, 252, '+ x₃(y₁−y₂)| — the shoelace (1.8)', 11.5, c102.ink, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 374, 'three trapezia under the drops: the two under the rising edges count positive, the dashed one under the closing edge counts negative — 9 + 11 − 12 = 8', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 390, 'every drop and every width dies in the expansion: what survives is one alternating sum of cross-products — the shoelace', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 406, 'the trapezium is Geometry 6.2\u2019s old friend, now doing coordinate work: area = mean of the parallel sides × the gap between the feet', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 422, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the pentagon shoelace walk: (1,1),(4,1),(6,3),     */
/* (4,5),(1,4); down 60, up 31, area 14.5. O (170,300), u = 52         */
/* ------------------------------------------------------------------ */
const cg102F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 170, OY = 300, u = 52
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const V1 = pt(1, 1), V2 = pt(4, 1), V3 = pt(6, 3), V4 = pt(4, 5), V5 = pt(1, 4)
  parts.push(cg102Txt(380, 16, 'THE PENTAGON SHOELACE WALK — FIVE VERTICES, FIVE CROSS-PRODUCTS, ONE SUBTRACTION (u = 52 px)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(100, OY, 502, OY, c102.gold, 2.4))
  parts.push(cg102Head(506, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 318, OX, 58, c102.gold, 2.4))
  parts.push(cg102Head(OX, 54, 0, -1, c102.gold))
  parts.push(cg102Txt(512, OY + 5, 'X', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(OX + 8, 48, 'Y', 12, c102.ink, 'start', '700'))
  for (const k of [1, 2, 3, 4, 5, 6]) parts.push(cg102Txt(OX + k * u, OY + 18, `${k}`, 10.5, c102.mid, 'middle'))
  // the polygon with walk arrows
  parts.push(cg102Poly([V1, V2, V3, V4, V5], c102.panel2, 0.6, c102.gold, 2.8))
  parts.push(cg102Arrow(285, 248, 315, 248, c102.amber, 2))
  parts.push(cg102Arrow(412, 214, 436, 190, c102.amber, 2))
  parts.push(cg102Arrow(448, 110, 424, 86, c102.amber, 2))
  parts.push(cg102Arrow(318, 58, 289, 68, c102.amber, 2))
  parts.push(cg102Arrow(222, 150, 222, 180, c102.amber, 2))
  // vertices + walk badges
  const V = [V1, V2, V3, V4, V5]
  for (const v of V) parts.push(cg102Ring(v[0], v[1], c102.orange))
  parts.push(cg102Badge(196, 272, '1', c102.amber))
  parts.push(cg102Badge(402, 272, '2', c102.amber))
  parts.push(cg102Badge(500, 136, '3', c102.amber))
  parts.push(cg102Badge(404, 48, '4', c102.amber))
  parts.push(cg102Badge(196, 72, '5', c102.amber))
  // the shoelace panel
  parts.push(cg102Rect(516, 56, 232, 232, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(632, 82, 'THE WALK (counterclockwise)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(632, 102, '1(1, 1) → 2(4, 1) → 3(6, 3)', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(632, 120, '→ 4(4, 5) → 5(1, 4) → back', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(632, 152, 'down: 1·1 + 4·3 + 6·5', 11.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(632, 170, '+ 4·4 + 1·1 = 60', 11.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(632, 200, 'up: 4·1 + 6·1 + 4·3', 11.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(632, 218, '+ 1·5 + 1·4 = 31', 11.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(632, 248, 'area = |60 − 31| ÷ 2 = 29 ÷ 2', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(632, 270, '= 14.5 — the pinned pentagon', 12, c102.orange, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 338, 'no base, no height, no decomposition into triangles: the shoelace multiplies each abscissa by the NEXT ordinate', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 356, 'on the walk, then each ordinate by the next abscissa', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 374, 'the pinned walk lands 14.5 exactly — a half unit, because the boundary cuts grid squares; the walking order decides the sign of the 29', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 390, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the parallelogram/rectangle diagonal test:         */
/* (1,2),(7,2),(9,6),(3,6) vs (0,0),(6,0),(6,4),(0,4); two panels      */
/* ------------------------------------------------------------------ */
const cg102F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(cg102Txt(380, 16, 'THE DIAGONAL TESTS — SHARED MIDPOINT PROVES THE PARALLELOGRAM, EQUAL LENGTHS ADD THE RECTANGLE', 13, c102.ink, 'middle', '700'))
  parts.push(cg102Line(390, 34, 390, 336, c102.faint, 1.6, '4 5'))
  // left panel — the parallelogram (u = 30, O (80,260))
  const p = (a: number, b: number): [number, number] => [80 + a * 30, 260 - b * 30]
  const P1 = p(1, 2), P2 = p(7, 2), P3 = p(9, 6), P4 = p(3, 6)
  parts.push(cg102Txt(230, 46, 'THE PARALLELOGRAM', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Poly([P1, P2, P3, P4], c102.panel, 0.6, c102.gold, 2.6))
  parts.push(cg102Line(P1[0], P1[1], P3[0], P3[1], c102.orange, 2.6))
  parts.push(cg102Line(P2[0], P2[1], P4[0], P4[1], c102.amber, 2.6))
  parts.push(cg102Dot(230, 140, c102.ink, 4.5))
  parts.push(cg102Halo(230, 124, '(5, 4) — BOTH midpoints', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(85, 240, '√80 = 8.9442719', 11, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(330, 240, '√32 = 5.6568542', 11, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(P1[0] - 8, P1[1] + 16, '(1, 2)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(P2[0] + 8, P2[1] + 16, '(7, 2)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(P3[0] + 8, P3[1] - 6, '(9, 6)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(P4[0] - 8, P4[1] - 6, '(3, 6)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(230, 316, 'midpoints (5, 4) = (5, 4) → parallelogram', 11.5, c102.ink, 'middle'))
  parts.push(cg102Txt(230, 334, '8.9442719 ≠ 5.6568542 → NOT a rectangle', 12, c102.red, 'middle', '700'))
  // right panel — the rectangle (u = 30, O (470,260))
  const r = (a: number, b: number): [number, number] => [470 + a * 30, 260 - b * 30]
  const R1 = r(0, 0), R2 = r(6, 0), R3 = r(6, 4), R4 = r(0, 4)
  parts.push(cg102Txt(560, 46, 'THE RECTANGLE', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Poly([R1, R2, R3, R4], c102.panel2, 0.6, c102.gold, 2.6))
  parts.push(cg102Line(R1[0], R1[1], R3[0], R3[1], c102.orange, 2.6))
  parts.push(cg102Line(R2[0], R2[1], R4[0], R4[1], c102.amber, 2.6))
  parts.push(cg102Dot(560, 200, c102.ink, 4.5))
  parts.push(cg102Halo(560, 184, '(3, 2) — BOTH midpoints', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(500, 296, '√52 = 7.2111026', 11, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(620, 296, '√52 = 7.2111026', 11, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(R1[0] - 8, R1[1] + 16, '(0, 0)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(R2[0] + 8, R2[1] + 16, '(6, 0)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(R3[0] + 8, R3[1] - 6, '(6, 4)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(R4[0] - 8, R4[1] - 6, '(0, 4)', 10.5, c102.ink, 'end'))
  parts.push(cg102RA(R1[0], R1[1], 1, 0, 0, -1, 9, c102.red))
  parts.push(cg102RA(R2[0], R2[1], -1, 0, 0, -1, 9, c102.red))
  parts.push(cg102Txt(560, 316, 'midpoints (3, 2) = (3, 2) → parallelogram', 11.5, c102.ink, 'middle'))
  parts.push(cg102Txt(560, 334, '7.2111026 = 7.2111026 → rectangle indeed', 12, c102.amber, 'middle', '700'))
  // footnote
  parts.push(cg102Txt(380, 364, 'two computations per quadrilateral — the midpoints of the two diagonals, then their two lengths: equality up-grades the verdict, inequality refuses it', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the Apollonius placement machine: A(1,3),          */
/* B(−2,0), C(2,0), D(0,0) = midpoint of BC; AB²+AC² = 28 = 2(10+4);   */
/* O (400,280), u = 55                                                 */
/* ------------------------------------------------------------------ */
const cg102F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 400, OY = 280, u = 55
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(1, 3), B = pt(-2, 0), C = pt(2, 0), D = pt(0, 0)
  parts.push(cg102Txt(380, 16, 'THE APOLLONIUS PLACEMENT MACHINE — D AT THE ORIGIN, B AND C SYMMETRIC (TRUE TO SCALE, u = 55 px)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(150, OY, 540, OY, c102.gold, 2.6))
  parts.push(cg102Head(544, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 300, OX, 90, c102.gold, 2.6))
  parts.push(cg102Head(OX, 86, 0, -1, c102.gold))
  parts.push(cg102Txt(544, OY + 38, 'X', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(OX + 8, 96, 'Y', 12, c102.ink, 'start', '700'))
  for (const k of [-2, -1, 1, 2]) parts.push(cg102Txt(OX + k * u, OY + 20, k < 0 ? `−${-k}` : `${k}`, 10.5, c102.mid, 'middle'))
  for (const k of [1, 2, 3]) parts.push(cg102Txt(OX - 12, OY - k * u + 4, `${k}`, 10.5, c102.mid, 'end'))
  // triangle, base, median
  parts.push(cg102Poly([A, B, C], c102.panel, 0.5, c102.gold, 2.4))
  parts.push(cg102Arrow(A[0], A[1], D[0], D[1], c102.amber, 2.6))
  parts.push(cg102Ring(A[0], A[1], c102.orange), cg102Ring(B[0], B[1], c102.mid), cg102Ring(C[0], C[1], c102.mid))
  parts.push(cg102Dot(D[0], D[1], c102.ink, 5))
  // midpoint ticks on BD and DC
  parts.push(cg102Line(345, OY - 5, 345, OY + 5, c102.ink, 1.8))
  parts.push(cg102Line(455, OY - 5, 455, OY + 5, c102.ink, 1.8))
  // labels
  parts.push(cg102Txt(A[0] + 10, A[1] - 8, 'A(1, 3)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(B[0] - 8, OY + 20, 'B(−2, 0)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(C[0] + 8, OY + 20, 'C(2, 0)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(D[0], OY + 34, 'D(0, 0) — the midpoint', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Halo(372, 195, 'AB² = 18', 11, c102.mid, 'middle', '700'))
  parts.push(cg102Halo(492, 195, 'AC² = 10', 11, c102.mid, 'middle', '700'))
  parts.push(cg102Halo(345, 242, 'AD² = 10', 11, c102.amber, 'middle', '700'))
  parts.push(cg102Halo(345, 268, 'BD = 2', 10.5, c102.ink, 'middle', '700'))
  parts.push(cg102Halo(455, 268, 'DC = 2', 10.5, c102.ink, 'middle', '700'))
  // placement panel
  parts.push(cg102Rect(556, 76, 192, 202, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(652, 102, 'THE PLACEMENT', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(652, 122, 'D at the origin,', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(652, 140, 'B(−k, 0), C(k, 0), A = (u, v)', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(652, 170, 'AB² = (u+k)² + v²', 11.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(652, 192, 'AC² = (u−k)² + v²', 11.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(652, 220, 'sum = 2u² + 2v² + 2k²', 11.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(652, 242, '= 2(AD² + BD²)', 12, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(652, 268, 'u, k, v all cancel —', 10.5, c102.mid, 'middle'))
  // footnotes
  parts.push(cg102Txt(380, 352, 'the pinned verdict: AB² + AC² = 18 + 10 = 28 = 2(AD² + BD²) = 2(10 + 4) — Apollonius certified at the symmetric placement', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 370, 'D is the midpoint of BC: the theorem prices the two sides against the median and the half-base — no special triangle, only squared distances', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the reflection optimization: P(1,3), Q(7,1),       */
/* mirror x-axis, Q′(7,−1), straight line through R(5.5,0);            */
/* min = √52 = 7.2111026, max = √40 = 6.3245553. O (130,240), u = 52   */
/* ------------------------------------------------------------------ */
const cg102F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 130, OY = 240, u = 52
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const P = pt(1, 3), Q = pt(7, 1), Q2 = pt(7, -1), Rs = pt(5.5, 0), R0 = pt(3, 0), Rx = pt(10, 0)
  parts.push(cg102Txt(380, 16, 'THE REFLECTION MACHINE — P(1, 3), Q(7, 1), THE MIRROR X-AXIS, AND THE STRAIGHT LINE THROUGH Q′(7, −1)', 13, c102.ink, 'middle', '700'))
  // the mirror
  parts.push(cg102Line(60, OY, 700, OY, c102.gold, 3))
  parts.push(cg102Txt(64, OY - 10, 'x-axis — the mirror', 11.5, c102.gold, 'start', '700'))
  for (const k of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
    parts.push(cg102Line(OX + k * u, OY - 4, OX + k * u, OY + 4, c102.faint, 1.4))
    if (k % 2 === 0 || k === 7 || k === 5) parts.push(cg102Txt(OX + k * u, OY + 18, `${k}`, 10.5, c102.mid, 'middle'))
  }
  // the fold Q → Q′
  parts.push(cg102Line(Q[0], Q[1], Q2[0], Q2[1], c102.mid, 2, '5 4'))
  parts.push(cg102Txt(Q2[0] - 8, OY - 16, 'the fold: Q → Q′', 11, c102.mid, 'end', '700'))
  // the losing bent path through R₀
  parts.push(cg102Line(P[0], P[1], R0[0], R0[1], c102.faint, 2, '6 4'))
  parts.push(cg102Line(R0[0], R0[1], Q[0], Q[1], c102.faint, 2, '6 4'))
  // the straight winner P → Q′
  parts.push(cg102Arrow(P[0], P[1], Q2[0], Q2[1], c102.orange, 3))
  // P → Q and the collinear extension to R(10, 0)
  parts.push(cg102Line(P[0], P[1], Q[0], Q[1], c102.mid, 2.2))
  parts.push(cg102Line(Q[0], Q[1], Rx[0], Rx[1], c102.mid, 2, '5 4'))
  // points
  parts.push(cg102Ring(P[0], P[1], c102.orange), cg102Ring(Q[0], Q[1], c102.orange), cg102Ring(Q2[0], Q2[1], c102.mid))
  parts.push(cg102Dot(Rs[0], Rs[1], c102.amber, 5.5), cg102Dot(R0[0], R0[1], c102.ink, 4.5), cg102Dot(Rx[0], Rx[1], c102.mid, 4.5))
  // labels
  parts.push(cg102Txt(P[0] - 10, P[1] - 6, 'P(1, 3)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(Q[0] + 10, Q[1] - 8, 'Q(7, 1)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(Q2[0] + 10, Q2[1] + 6, 'Q′(7, −1) — the reflection', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(Rs[0] - 4, Rs[1] + 38, 'R(5.5, 0)', 12, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(R0[0] - 2, R0[1] + 38, 'R₀(3, 0)', 11, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(Rx[0] - 4, Rx[1] + 38, 'R(10, 0)', 11, c102.mid, 'middle', '700'))
  parts.push(cg102Halo(306, 140, 'the straight line P → Q′ — the shortest of all bent paths', 11, c102.orange, 'middle', '700'))
  // the ledger box
  parts.push(cg102Rect(500, 318, 248, 118, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(512, 338, 'reflect Q in the mirror: Q′(7, −1)', 11, c102.ink, 'start'))
  parts.push(cg102Txt(512, 358, 'PR + RQ = PR + RQ′ ≥ PQ′', 11, c102.ink, 'start', '700'))
  parts.push(cg102Txt(512, 378, 'equality: P, R, Q′ collinear →', 11, c102.ink, 'start'))
  parts.push(cg102Txt(512, 398, 'R(5.5, 0), min = √52 = 7.2111026', 11, c102.amber, 'start', '700'))
  parts.push(cg102Txt(512, 418, 'max |PR − RQ| = √40 = 6.3245553', 11, c102.mid, 'start', '700'))
  // footnotes
  parts.push(cg102Txt(380, 452, 'the mirror buys a straight line: PR + RQ = PR + RQ′ always, and among all bent paths the straight', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 470, 'one P → Q′ is shortest — the pinned min √52 = 7.2111026', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 488, 'the difference machine needs no mirror: |PR − RQ| ≤ PQ with equality exactly when P, R, Q are', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 506, 'collinear — R(10, 0) pays the full √40 = 6.3245553', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 516, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the four pinned distance witnesses as corner   */
/* triangles: 5, 5, √80 = 8.9442719, 17; four panels, own scales       */
/* ------------------------------------------------------------------ */
const cg102S1 = (): string => {
  const parts: string[] = []
  parts.push(cg102Txt(380, 16, 'S1 — THE PINNED DISTANCE CENSUS: FOUR CORNER TRIANGLES, EACH TRUE TO SCALE AT ITS OWN u', 13, c102.ink, 'middle', '700'))
  for (const dx of [190, 380, 570]) parts.push(cg102Line(dx, 36, dx, 300, c102.faint, 1.4, '3 5'))
  // panel 1 — (0,0) → (3,4), u = 20
  parts.push(cg102Poly([[95, 250], [155, 250], [155, 170]], c102.panel, 0.6, c102.amber, 2.2))
  parts.push(cg102RA(155, 250, -1, 0, 0, -1, 7, c102.red))
  parts.push(cg102Dot(95, 250, c102.ink, 4), cg102Dot(155, 170, c102.orange, 4.5), cg102Dot(155, 250, c102.gold, 3.5))
  parts.push(cg102Txt(95, 56, '(0, 0) → (3, 4)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(125, 244, '3', 10.5, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(162, 214, '4', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Halo(112, 206, '5', 11.5, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(95, 290, '3² + 4² = 25 = 5²', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(95, 308, 'd = 5 — the 3-4-5', 11, c102.amber, 'middle', '700'))
  // panel 2 — (1,2) → (4,6), u = 17
  parts.push(cg102Poly([[250, 170], [301, 170], [301, 102]], c102.panel, 0.6, c102.amber, 2.2))
  parts.push(cg102RA(301, 170, -1, 0, 0, -1, 7, c102.red))
  parts.push(cg102Dot(250, 170, c102.orange, 4.5), cg102Dot(301, 102, c102.orange, 4.5), cg102Dot(301, 170, c102.gold, 3.5))
  parts.push(cg102Txt(285, 56, '(1, 2) → (4, 6)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(244, 174, '(1, 2)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(308, 100, '(4, 6)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(275, 164, '3', 10.5, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(308, 140, '4', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Halo(262, 128, '5', 11.5, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(285, 290, 'Δx = 3, Δy = 4 again', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(285, 308, 'd = 5 — the triple travels', 11, c102.amber, 'middle', '700'))
  // panel 3 — (−2,3) → (6,−1), u = 13
  parts.push(cg102Poly([[371, 160], [475, 160], [475, 212]], c102.panel2, 0.6, c102.amber, 2.2))
  parts.push(cg102RA(475, 160, -1, 0, 0, 1, 7, c102.red))
  parts.push(cg102Dot(371, 160, c102.orange, 4.5), cg102Dot(475, 212, c102.orange, 4.5), cg102Dot(475, 160, c102.gold, 3.5))
  parts.push(cg102Txt(475, 56, '(−2, 3) → (6, −1)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(365, 156, '(−2, 3)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(482, 216, '(6, −1)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(482, 154, '(6, 3)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(423, 154, '8', 10.5, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(482, 190, '4', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Halo(420, 122, '√80', 11.5, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(475, 290, 'Δx = 8, Δy = −4 — signs die', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(475, 308, 'd = √80 = 4√5', 11, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(475, 324, '8.9442719 — no triple', 10.5, c102.mid, 'middle'))
  // panel 4 — (0,0) → (8,15), u = 7.2
  parts.push(cg102Poly([[665, 265], [722.6, 265], [722.6, 157]], c102.panel, 0.6, c102.amber, 2.2))
  parts.push(cg102RA(722.6, 265, -1, 0, 0, -1, 7, c102.red))
  parts.push(cg102Dot(665, 265, c102.ink, 4), cg102Dot(722.6, 157, c102.orange, 4.5), cg102Dot(722.6, 265, c102.gold, 3.5))
  parts.push(cg102Txt(665, 56, '(0, 0) → (8, 15)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(658, 268, '(0, 0)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(728, 154, '(8, 15)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(694, 259, '8', 10.5, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(727, 215, '15', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Halo(682, 205, '17', 11.5, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(665, 290, '8² + 15² = 289 = 17²', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(665, 308, 'd = 17 — the 8-15-17', 11, c102.amber, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 344, 'the pinned census: 5, 5, √80 = 8.9442719 — no triple, so the radical stays — and 17, the 8-15-17 landing on a perfect square', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 360, 'two legs in, one hypotenuse out: the formula never asks the quadrant — the signs are dead before the squares begin', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 376, 'The four pinned distance witnesses drawn as corner triangles: the two 3-4-5 landings at distance 5, the 8-by-4 corner at sqrt(80) and the 8-15-17 corner at distance 17', 'Four panels separated by faint rules, each holding a shaded right triangle built at the axis corner between two addresses: the legs labelled with their differences, the hypotenuses 5, 5, sqrt(80) about 8.9442719 and 17 marked in orange, and beneath each panel the Pythagoras arithmetic or the difference reading that produced it.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the isosceles witness (0,0),(6,0),(3,4):       */
/* sides 6, 5, 5; area 12 by shoelace and by base-height;              */
/* O (280,300), u = 55                                                 */
/* ------------------------------------------------------------------ */
const cg102S2 = (): string => {
  const parts: string[] = []
  const OX = 280, OY = 300, u = 55
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(0, 0), B = pt(6, 0), C = pt(3, 4)
  parts.push(cg102Txt(380, 16, 'S2 — THE ISOSCELES WITNESS: SIDES 6, 5, 5 AND AREA 12, CHECKED TWO WAYS (u = 55 px)', 13, c102.ink, 'middle', '700'))
  parts.push(cg102Line(180, OY, 680, OY, c102.gold, 2.4))
  parts.push(cg102Poly([A, B, C], c102.panel, 0.55, c102.gold, 2.6))
  parts.push(cg102Line(C[0], C[1], C[0], OY, c102.mid, 2, '5 4'))
  parts.push(cg102RA(C[0], OY, 1, 0, 0, -1, 8, c102.red))
  parts.push(cg102Ring(A[0], A[1], c102.orange), cg102Ring(B[0], B[1], c102.orange), cg102Ring(C[0], C[1], c102.orange))
  parts.push(cg102Dot(C[0], OY, c102.mid, 4))
  parts.push(cg102Txt(A[0] - 8, OY + 18, 'A(0, 0)', 11.5, c102.ink, 'end', '700'))
  parts.push(cg102Txt(B[0] + 8, OY + 18, 'B(6, 0)', 11.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(C[0], C[1] - 12, 'C(3, 4)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Halo(352, 190, 'AC = 5', 11.5, c102.gold, 'middle', '700'))
  parts.push(cg102Halo(538, 190, 'BC = 5', 11.5, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(452, 190, 'the height drop = 4', 11, c102.mid, 'start', '700'))
  parts.push(cg102Txt(C[0], OY - 10, 'M(3, 0) — the foot, and the midpoint of AB', 10.5, c102.mid, 'middle'))
  parts.push(cg102Txt(445, 342, 'AB = 6 — the base', 11.5, c102.amber, 'middle', '700'))
  // the verdict lines
  parts.push(cg102Txt(380, 368, 'AC = √(3² + 4²) = √25 = 5 and BC = √(3² + 4²) = 5 — twin legs over the midpoint of the base', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 390, 'shoelace: ½|0·(0−4) + 6·(4−0) + 3·(0−0)| = ½|24| = 12', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(380, 412, 'base-height: ½ · 6 · 4 = 12 — the two machines agree exactly', 11.5, c102.amber, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 440, 'the pinned verdict: sides 6, 5, 5 — an isosceles triangle with the apex directly over the midpoint of AB, which the twin distances guarantee', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 456, 'area 12 both ways: the shoelace never needs the height, but the height is there anyway — C sits at (3, 4), three units along, four up', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 472, 'The isosceles triangle at (0, 0), (6, 0), (3, 4) with computed sides 6, 5 and 5, the height drop of 4 to the midpoint of the base, and the area 12 verified by both the shoelace and the base-height formula', 'A shaded triangle over a gold axis with vertices at the origin, six units along and the apex three units along and four up. The twin legs are labelled AC = 5 and BC = 5, the base AB = 6, a dashed teal drop marks the height 4 with a red right angle at its foot M(3, 0), and three verdict lines below verify the sides by Pythagoras and the area 12 by shoelace and base-height alike.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the external 1:2 ruler: E, A, P, B collinear   */
/* with AE : AP : PB = 3 : 1 : 2, all in √13 units; honest m = n flag  */
/* ------------------------------------------------------------------ */
const cg102S3 = (): string => {
  const parts: string[] = []
  parts.push(cg102Txt(380, 16, 'S3 — THE EXTERNAL 1:2 RULER: E, A, P, B ON ONE LINE, EVERY PIECE A MULTIPLE OF √13', 13, c102.ink, 'middle', '700'))
  // the ruler line with its four stations
  parts.push(cg102Line(60, 190, 700, 190, c102.gold, 2.6))
  parts.push(cg102Ring(80, 190, c102.mid), cg102Ring(350, 190, c102.ink), cg102Ring(440, 190, c102.amber), cg102Ring(620, 190, c102.orange))
  parts.push(cg102Txt(80, 168, 'E(−6, −9)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(350, 168, 'A(0, 0)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(440, 168, 'P(2, 3)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(620, 168, 'B(6, 9)', 11.5, c102.ink, 'middle', '700'))
  // brace row 1: AE, AP, PB
  for (const [x1, x2] of [[80, 350], [350, 440], [440, 620]] as Array<[number, number]>) {
    parts.push(cg102Line(x1, 206, x2, 206, c102.faint, 1.6))
    parts.push(cg102Line(x1, 202, x1, 210, c102.faint, 1.6))
    parts.push(cg102Line(x2, 202, x2, 210, c102.faint, 1.6))
  }
  parts.push(cg102Txt(215, 234, 'AE = 3√13 ≈ 10.8166538', 10.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(395, 234, 'AP = √13 ≈ 3.6055513', 10.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(530, 234, 'PB = 2√13 ≈ 7.2111026', 10.5, c102.amber, 'middle', '700'))
  // brace row 2: EB
  parts.push(cg102Line(80, 260, 620, 260, c102.faint, 1.6))
  parts.push(cg102Line(80, 256, 80, 264, c102.faint, 1.6))
  parts.push(cg102Line(620, 256, 620, 264, c102.faint, 1.6))
  parts.push(cg102Txt(350, 284, 'EB = 6√13 ≈ 21.6333077 — ratio AE : EB = 1 : 2, externally', 11.5, c102.orange, 'middle', '700'))
  // the formula lines
  parts.push(cg102Txt(380, 322, 'E = (m·B − n·A)/(m − n) = (1·(6, 9) − 2·(0, 0))/(1 − 2) = (−6, −9)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(380, 344, 'the check: AE = AB = 3√13 — E mirrors B in A, with A itself the midpoint of EB', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 366, 'm = n honest flag: the denominator m − n = 0 — no finite external point exists for a 1 : 1 external demand', 11, c102.mid, 'middle'))
  // footnote
  parts.push(cg102Txt(380, 398, 'the exercise verdict: external division of A(0, 0), B(6, 9) in the ratio 1 : 2 is E(−6, −9) — AE : AP : PB = 3 : 1 : 2, one √13 ruler for the whole line', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 414, 'The external division ruler for the pinned witness: E(−6, −9), A(0, 0), P(2, 3) and B(6, 9) on one line with the pieces AE = 3√13, AP = √13, PB = 2√13 and EB = 6√13, plus the honest m = n flag', 'A horizontal gold ruler carrying four ringed stations labelled with their addresses, braced below in three pieces with their sqrt(13) lengths and again as the whole EB span, with the external division formula and its (−6, −9) landing, the reflection check, and the warning that a 1 to 1 external ratio divides by zero.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the collinearity parameter: (1,1),(3,2),(9,5)  */
/* on y = (x+1)/2; the determinant test gives k = 9;                   */
/* O (130,290), u = 40                                                 */
/* ------------------------------------------------------------------ */
const cg102S4 = (): string => {
  const parts: string[] = []
  const OX = 130, OY = 290, u = 40
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  parts.push(cg102Txt(380, 16, 'S4 — THE COLLINEARITY PARAMETER: ONE LINE y = (x+1)/2, ONE DETERMINANT, k = 9 (u = 40 px)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(80, OY, 600, OY, c102.gold, 2.4))
  parts.push(cg102Head(604, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 302, OX, 72, c102.gold, 2.4))
  parts.push(cg102Head(OX, 68, 0, -1, c102.gold))
  for (const k of [1, 2, 3, 4, 5, 6, 7, 8, 9]) parts.push(cg102Txt(OX + k * u, OY + 18, `${k}`, 10.5, c102.mid, 'middle'))
  for (const k of [1, 2, 3, 4, 5]) parts.push(cg102Txt(OX - 12, OY - k * u + 4, `${k}`, 10.5, c102.mid, 'end'))
  // the carrier line
  parts.push(cg102Line(122, 274, 552, 62, c102.amber, 2.8))
  parts.push(cg102Halo(330, 158, 'slope = ½ throughout', 11, c102.amber, 'middle', '700'))
  // the three collinear points
  const P1 = pt(1, 1), P2 = pt(3, 2), P3 = pt(9, 5)
  parts.push(cg102Ring(P1[0], P1[1], c102.orange), cg102Ring(P2[0], P2[1], c102.orange), cg102Ring(P3[0], P3[1], c102.orange))
  parts.push(cg102Txt(P1[0] + 8, P1[1] + 18, '(1, 1)', 11, c102.ink, 'start', '700'))
  parts.push(cg102Txt(P2[0] + 8, P2[1] + 18, '(3, 2)', 11, c102.ink, 'start', '700'))
  parts.push(cg102Txt(P3[0] + 8, P3[1] - 10, '(9, 5) — k = 9', 11.5, c102.orange, 'start', '700'))
  // the determinant panel
  parts.push(cg102Rect(556, 86, 192, 150, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(652, 110, 'AREA ZERO ⇔ COLLINEAR', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(568, 136, '(3−1)(5−1) − (k−1)(2−1) = 0', 11, c102.ink, 'start', '700'))
  parts.push(cg102Txt(568, 160, '8 − (k − 1) = 0', 11, c102.ink, 'start'))
  parts.push(cg102Txt(568, 184, 'k = 9 — the pinned answer', 11, c102.amber, 'start', '700'))
  parts.push(cg102Txt(652, 218, 'y = (x+1)/2 carries all three', 10.5, c102.mid, 'middle'))
  // footnotes
  parts.push(cg102Txt(380, 322, 'the verdict: k = 9 — the third point must land on the line through (1, 1) and (3, 2), and (9, 5) does exactly', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 338, 'one determinant, three points, one line: area zero is the fastest collinearity certificate in the plane', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 352, 'The collinearity witness: the line y = (x+1)/2 carrying (1, 1), (3, 2) and the found point (9, 5), with the determinant computation (3−1)(5−1) − (k−1)(2−1) = 0 giving k = 9', 'Gold axes with a solid amber carrier line of slope one half through the plane; three ringed orange points sit exactly on it, labelled with their addresses and the answer k = 9; a pale panel on the right runs the area-zero determinant step by step, and notes below restate the verdict and the certificate.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S5 — the reflection race: three candidates on the   */
/* mirror for min(PR+RQ), plus the max machine at R(10,0);             */
/* O (110,230), u = 45                                                 */
/* ------------------------------------------------------------------ */
const cg102S5 = (): string => {
  const parts: string[] = []
  const OX = 110, OY = 230, u = 45
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const P = pt(1, 3), Q = pt(7, 1), Q2 = pt(7, -1)
  const R1 = pt(2, 0), R2 = pt(5.5, 0), R3 = pt(8, 0), Rx = pt(10, 0)
  parts.push(cg102Txt(380, 16, 'S5 — THE REFLECTION RACE: THREE CANDIDATES ON THE MIRROR, ONE WINNER AT R(5.5, 0)', 13, c102.ink, 'middle', '700'))
  // mirror and fold
  parts.push(cg102Line(60, OY, 600, OY, c102.gold, 3))
  parts.push(cg102Line(Q[0], Q[1], Q2[0], Q2[1], c102.mid, 2, '5 4'))
  // the losing bent paths
  parts.push(cg102Line(P[0], P[1], R1[0], R1[1], c102.faint, 2, '6 4'))
  parts.push(cg102Line(R1[0], R1[1], Q[0], Q[1], c102.faint, 2, '6 4'))
  parts.push(cg102Line(P[0], P[1], R3[0], R3[1], c102.faint, 2, '3 5'))
  parts.push(cg102Line(R3[0], R3[1], Q[0], Q[1], c102.faint, 2, '3 5'))
  // the winner and the max-machine line
  parts.push(cg102Arrow(P[0], P[1], Q2[0], Q2[1], c102.orange, 3))
  parts.push(cg102Line(P[0], P[1], Q[0], Q[1], c102.mid, 2.2))
  parts.push(cg102Line(Q[0], Q[1], Rx[0], Rx[1], c102.mid, 2, '5 4'))
  // points
  parts.push(cg102Ring(P[0], P[1], c102.orange), cg102Ring(Q[0], Q[1], c102.orange), cg102Ring(Q2[0], Q2[1], c102.mid))
  parts.push(cg102Dot(R1[0], R1[1], c102.ink, 4.5), cg102Dot(R2[0], R2[1], c102.amber, 5.5), cg102Dot(R3[0], R3[1], c102.ink, 4.5), cg102Dot(Rx[0], Rx[1], c102.mid, 4.5))
  // labels
  parts.push(cg102Txt(P[0] - 8, P[1] - 8, 'P(1, 3)', 11.5, c102.ink, 'end', '700'))
  parts.push(cg102Txt(Q[0] + 8, Q[1] - 8, 'Q(7, 1)', 11.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(Q2[0] + 8, Q2[1] + 6, 'Q′(7, −1)', 11.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(R1[0] - 4, R1[1] + 22, 'R₁(2, 0)', 10.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(R2[0], R2[1] + 24, 'R₂(5.5, 0) — the winner', 11, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(R3[0] - 2, R3[1] + 40, 'R₃(8, 0)', 10.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(Rx[0] - 4, Rx[1] + 40, 'R(10, 0)', 10.5, c102.mid, 'middle', '700'))
  // the race table
  parts.push(cg102Rect(572, 84, 176, 146, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(660, 106, 'THE RACE (PR + RQ)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(584, 130, 'R₁: √10 + √26 = 8.2612972', 11, c102.ink, 'start'))
  parts.push(cg102Txt(584, 152, 'R₂: √52 = 7.2111026', 11, c102.amber, 'start', '700'))
  parts.push(cg102Txt(584, 174, 'R₃: √58 + √2 = 9.0299867', 11, c102.ink, 'start'))
  parts.push(cg102Txt(584, 198, 'max |PR − RQ| = √40', 11, c102.mid, 'start', '700'))
  parts.push(cg102Txt(584, 216, '= 6.3245553 at R(10, 0)', 11, c102.mid, 'start'))
  // footnotes
  parts.push(cg102Txt(380, 320, 'three candidates race: the straight-line reflection point wins at 7.2111026 — the bent paths pay 8.2612972 and 9.0299867', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 336, 'the max machine at the far end: |PR − RQ| peaks at PQ = √40 = 6.3245553, paid exactly when P, R, Q are collinear', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 352, 'The reflection race for the pinned minimum: two bent dashed paths through R(2, 0) and R(8, 0) lose against the straight orange line from P(1, 3) through R(5.5, 0) to the reflected point Q′(7, −1), with the totals 8.2612972, 7.2111026 and 9.0299867 tabulated and the maximum difference machine paying 6.3245553 at R(10, 0)', 'A gold mirror axis with P and Q ringed above it and Q′ ringed below. Dashed faint bent paths through two candidate points on the mirror lose to the solid straight orange winner crossing at R(5.5, 0); a dashed burnt line runs from P through Q out to R(10, 0) for the difference machine, and a pale table lists the three race totals plus the maximum difference value.', parts)
}

/* ------------------------------------------------------------------ */
/* export — the lesson 1.2 identity (spec §1, verbatim)                */
/* ------------------------------------------------------------------ */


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


/* ================================================================== */
/* cg105 — Locus and Its Equation (Coordinate Geometry 1.5, RUN 148)   */
/* Written by seat 148-e. Every engine number in this file is pinned   */
/* by scripts/pin_check_cg148.py (cg105 section) BEFORE prose.         */
/* ================================================================== */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — violet/teal         */
/* family, the cg105 locus-curve hue family per the master plan)       */
/* ------------------------------------------------------------------ */
const c105 = {
  ink: '#4c1d95', // primary text — deep violet ink
  violet: '#7c3aed', // vivid violet — locus curves, structure strokes
  mid: '#9333ea', // mid purple — moving points, secondary structure
  teal: '#0e7490', // teal — witnesses, computed values, machines
  tealInk: '#155e75', // deep teal ink — teal text, captions
  amber: '#b45309', // amber — key pinned values, equal marks, highlights
  orange: '#c2410c', // orange — refused points, accents, would-be members
  red: '#b91c1c', // red — warnings, forbidden, right angles
  green: '#15803d', // green — verdicts, stamps, the ONE verdict line
  panel: '#ede9fe', // violet tinted fill
  panel2: '#fef9c3', // amber tinted fill
  panel3: '#cffafe', // cyan tinted fill
  sep: '#ddd6fe', // violet-100 separators, box fills
  faint: '#c4b5fd', // violet-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#faf5ff',
}
const f105 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg105 SVG helpers (plain text only — no $, minus is U+2212; the     */
/* halo variant strokes white BEHIND the glyph via paint-order, never  */
/* white fill + white stroke on the same text)                         */
/* ------------------------------------------------------------------ */
const cg105Txt = (
  x: number, y: number, s: string,
  size = 13, color = c105.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f105}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg105Halo = (
  x: number, y: number, s: string,
  size = 11, color = c105.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f105}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${c105.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg105Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c105.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg105Dot = (x: number, y: number, color = c105.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg105Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg105Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg105Circ = (cx: number, cy: number, r: number, color = c105.violet, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg105Ell = (
  cx: number, cy: number, rx: number, ry: number,
  color = c105.violet, w = 2.8, dash = '',
): string =>
  `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen, ccw = true flips to counterclockwise  */
const cg105Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = c105.amber, w = 1.8, ccw = false,
): string => {
  const p = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

const cg105RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c105.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg105Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg105Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c105.mid, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg105Line(sx, sy, ex, ey, color, w, dash) + cg105Head(x2, y2, ux, uy, color) +
    (both ? cg105Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const cg105Badge = (x: number, y: number, s: string, ring = c105.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${c105.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f105}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** single equal-length tick across a segment at fraction t of the way  */
const cg105Tick = (
  x1: number, y1: number, x2: number, y2: number,
  t: number, color = c105.amber, n = 1,
): string => {
  const mx = x1 + (x2 - x1) * t, my = y1 + (y2 - y1) * t
  const len = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const px = -uy, py = ux
  let s = ''
  for (let k = 0; k < n; k++) {
    const off = (k - (n - 1) / 2) * 4.4
    const cx = mx + ux * off, cy = my + uy * off
    s += cg105Line(cx - 4.5 * px, cy - 4.5 * py, cx + 4.5 * px, cy + 4.5 * py, color, 2)
  }
  return s
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg105Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the moving point and its traced path: a point P    */
/* moves with PA = 3 from the fixed point A = O. u = 40 px, circle     */
/* radius 3u = 120. Ghost positions at 15°, 75°, 135°, 195°, 255°,     */
/* 315°; the current point at 75°; two REFUSED points priced: (1, 0)   */
/* with PA = 1 and (4.4, 0.8) with PA = √20 = 4.4721360                */
/* ------------------------------------------------------------------ */
const cg105F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 330, OY = 222, u = 40, R = 3 * u
  const pt = (deg: number, rr: number): [number, number] => [
    OX + rr * Math.cos((deg * Math.PI) / 180),
    OY - rr * Math.sin((deg * Math.PI) / 180),
  ]
  parts.push(cg105Txt(380, 18, 'THE MOVING POINT AND ITS TRACED PATH — PA = 3 FROM A(0, 0), TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  for (let k = -4; k <= 9; k++) parts.push(cg105Line(OX + k * u, 40, OX + k * u, 400, c105.faint, 0.8, ''))
  for (let k = -4; k <= 4; k++) parts.push(cg105Line(90, OY + k * u, 690, OY + k * u, c105.faint, 0.8, ''))
  parts.push(cg105Line(80, OY, 700, OY, c105.tealInk, 2.2))
  parts.push(cg105Head(704, OY, 1, 0, c105.tealInk))
  parts.push(cg105Line(OX, 408, OX, 34, c105.tealInk, 2.2))
  parts.push(cg105Head(OX, 30, 0, -1, c105.tealInk))
  parts.push(cg105Txt(706, OY + 16, 'x', 11.5, c105.tealInk, 'start', '700'))
  parts.push(cg105Txt(OX + 14, 44, 'y', 11.5, c105.tealInk, 'start', '700'))
  // the traced circle
  parts.push(cg105Circ(OX, OY, R, c105.violet, 2.8))
  // ghost positions
  for (const a of [15, 135, 195, 255, 315]) {
    const [gx, gy] = pt(a, R)
    parts.push(cg105Dot(gx, gy, c105.faint, 3.5))
  }
  const [px, py] = pt(75, R)
  // trail arc behind the current point (from 15° to 75°, counterclockwise)
  parts.push(cg105Arc(OX, OY, R + 7, -15, -75, c105.mid, 2, true))
  const [tx, ty] = pt(75, R + 7)
  const tlen = Math.hypot(tx - OX, ty - OY)
  parts.push(cg105Head(tx, ty, (tx - OX) / tlen, (ty - OY) / tlen, c105.mid))
  // radius arm + current point
  parts.push(cg105Line(OX, OY, px, py, c105.amber, 2.4))
  parts.push(cg105Dot(px, py, c105.amber, 5.5))
  parts.push(cg105Dot(OX, OY, c105.ink, 5))
  parts.push(cg105Halo(OX - 10, OY + 26, 'O = A — the fixed point', 11, c105.ink, 'middle'))
  parts.push(cg105Halo(px + 12, py - 10, 'P — the moving point', 11, c105.amber, 'start'))
  parts.push(cg105Halo(px + 14, py + 8, 'PA = 3 at every instant', 11, c105.tealInk, 'start'))
  // refused points: one inside, one outside
  parts.push(cg105Dot(OX + u, OY, c105.orange, 4.5))
  parts.push(cg105Txt(OX + u + 130, OY + 22, 'PA = 1 < 3 — refused', 11, c105.orange, 'start', '700'))
  const [rx, ry] = pt(10.3, Math.sqrt(20) * u)
  parts.push(cg105Dot(rx, ry, c105.orange, 4.5))
  parts.push(cg105Txt(rx + 12, ry + 4, 'PA = √20 = 4.4721360 — refused', 11, c105.orange, 'start', '700'))
  parts.push(cg105Txt(590, 134, 'the condition PA = 3 prices the WHOLE circle —', 11.5, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(590, 150, 'every point of the rim qualifies,', 11.5, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(590, 166, 'nothing else does', 11.5, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(380, 420, 'the point moves; the condition does not: PA = 3 holds at every instant, so the traced path is exactly the set of points at distance 3 from A', 10.5, c105.tealInk, 'middle'))
  parts.push(cg105Txt(380, 434, 'that set — all of it, and nothing more — is the LOCUS of the condition; the current point carries the trail of every past position', 10.5, c105.tealInk, 'middle'))
  return cg105Svg(760, 446, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the perpendicular-bisector machine for A(1, 2),    */
/* B(5, 4). u = 55 px, origin screen (200, 335). The witness P(3, 3)   */
/* (the midpoint) carries PA = PB = √5 = 2.2360680; the second         */
/* witness Q(4, 1) carries QA = QB = √10 = 3.1622777. The bisector     */
/* 2x + y = 9 runs perpendicular to AB (screen slopes 2 and −1/2)      */
/* ------------------------------------------------------------------ */
const cg105F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 200, OY = 335, u = 55
  const sx = (x: number): number => OX + x * u
  const sy = (y: number): number => OY - y * u
  parts.push(cg105Txt(380, 14, 'THE PERPENDICULAR-BISECTOR MACHINE — PA = PB FOR A(1, 2), B(5, 4), TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  for (let k = -1; k <= 9; k++) parts.push(cg105Line(sx(k), 40, sx(k), 430, c105.faint, 0.8, ''))
  for (let k = -1; k <= 6; k++) parts.push(cg105Line(70, sy(k), 700, sy(k), c105.faint, 0.8, ''))
  parts.push(cg105Line(60, OY, 706, OY, c105.tealInk, 2.2))
  parts.push(cg105Head(710, OY, 1, 0, c105.tealInk))
  parts.push(cg105Line(OX, 436, OX, 34, c105.tealInk, 2.2))
  parts.push(cg105Head(OX, 30, 0, -1, c105.tealInk))
  parts.push(cg105Txt(712, OY + 16, 'x', 11.5, c105.tealInk, 'start', '700'))
  parts.push(cg105Txt(OX + 14, 44, 'y', 11.5, c105.tealInk, 'start', '700'))
  parts.push(cg105Txt(OX - 12, OY + 18, 'O', 11.5, c105.tealInk, 'end', '700'))
  // the bisector line 2x + y = 9
  parts.push(cg105Line(sx(2), sy(5), sx(5.5), sy(-2), c105.green, 3))
  parts.push(cg105Txt(sx(2.18), sy(5) - 26, 'PA = PB ⟺ 2x + y = 9', 12.5, c105.green, 'middle', '700'))
  // the segment AB
  parts.push(cg105Line(sx(1), sy(2), sx(5), sy(4), c105.mid, 2, '6 5'))
  parts.push(cg105Txt(sx(4), sy(4) - 8, 'AB — the dashed segment', 10.5, c105.mid, 'middle'))
  // witness P(3,3): the midpoint
  parts.push(cg105Line(sx(1), sy(2), sx(3), sy(3), c105.amber, 2.4))
  parts.push(cg105Line(sx(5), sy(4), sx(3), sy(3), c105.amber, 2.4))
  parts.push(cg105Tick(sx(1), sy(2), sx(3), sy(3), 0.55, c105.amber, 1))
  parts.push(cg105Tick(sx(5), sy(4), sx(3), sy(3), 0.55, c105.amber, 1))
  parts.push(cg105Dot(sx(3), sy(3), c105.ink, 5))
  parts.push(cg105Halo(sx(3) - 12, sy(3) - 10, 'P(3, 3) — the midpoint', 11, c105.ink, 'end', '700'))
  parts.push(cg105Halo(sx(1.55), sy(2.42), 'PA = √5 = 2.2360680', 11, c105.amber, 'end', '700'))
  parts.push(cg105Halo(sx(4.35), sy(3.6), 'PB = √5 = 2.2360680', 11, c105.amber, 'start', '700'))
  // witness Q(4,1): NOT the midpoint
  parts.push(cg105Line(sx(1), sy(2), sx(4), sy(1), c105.teal, 1.8, '4 4'))
  parts.push(cg105Line(sx(5), sy(4), sx(4), sy(1), c105.teal, 1.8, '4 4'))
  parts.push(cg105Dot(sx(4), sy(1), c105.teal, 4.5))
  parts.push(cg105Halo(sx(4.12), sy(1) + 20, 'Q(4, 1): 2·4 + 1 = 9 — on the line, NOT the midpoint', 11, c105.tealInk, 'start', '700'))
  parts.push(cg105Halo(sx(4.6), sy(2.55), 'QA = QB = √10 = 3.1622777', 11, c105.teal, 'start', '700'))
  parts.push(cg105Txt(380, 470, 'one tick on PA and one on PB: the equal-length mark. The line was GUARANTEED linear — the squared terms x² + y² die on both sides', 10.5, c105.ink, 'middle'))
  return cg105Svg(760, 482, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the point/axis parabola teaser: equidistant from   */
/* the focus (0, 4) and the x-axis. u = 30 px, origin (380, 368).      */
/* The curve is SAMPLED from y = x²/8 + 2 (i.e. x² − 8y + 16 = 0);     */
/* witnesses (0, 2) and (4, 4) with both distances drawn and ticked    */
/* ------------------------------------------------------------------ */
const cg105F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 380, OY = 368, u = 30
  const sx = (x: number): number => OX + x * u
  const sy = (y: number): number => OY - y * u
  parts.push(cg105Txt(380, 18, 'EQUIDISTANT FROM (0, 4) AND THE X-AXIS — THE PARABOLA TEASER, TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  // the sampled curve
  const pts: string[] = []
  for (let x = -7.4; x <= 7.401; x += 0.2) {
    const y = (x * x) / 8 + 2
    pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`)
  }
  parts.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c105.violet}" stroke-width="3"/>`)
  // directrix and axis of symmetry
  parts.push(cg105Line(70, OY, 706, OY, c105.teal, 2.8, '9 6'))
  parts.push(cg105Txt(706, OY + 20, 'the directrix: the x-axis (y = 0)', 11, c105.teal, 'end', '700'))
  parts.push(cg105Line(OX, 90, OX, 380, c105.faint, 1.4, '5 6'))
  parts.push(cg105Txt(OX + 8, 104, 'axis of symmetry x = 0', 10.5, c105.faint, 'start'))
  // focus
  parts.push(cg105Dot(OX, sy(4), c105.amber, 5.5))
  parts.push(cg105Txt(OX + 14, sy(4) - 10, 'the focus (0, 4)', 11.5, c105.amber, 'start', '700'))
  // witness (0, 2)
  parts.push(cg105Line(OX, sy(2), OX, sy(4), c105.amber, 2, '4 3'))
  parts.push(cg105Line(OX, sy(2), OX, sy(0), c105.amber, 2, '4 3'))
  parts.push(cg105Dot(OX, sy(2), c105.ink, 4.5))
  parts.push(cg105Halo(OX - 10, sy(2) - 8, '(0, 2): up 2 to the focus,', 11, c105.ink, 'end', '700'))
  parts.push(cg105Halo(OX - 10, sy(2) + 6, 'down 2 to the axis — equal', 11, c105.ink, 'end', '700'))
  // witness (4, 4)
  parts.push(cg105Line(sx(4), sy(4), OX, sy(4), c105.teal, 2, '4 3'))
  parts.push(cg105Line(sx(4), sy(4), sx(4), sy(0), c105.teal, 2, '4 3'))
  parts.push(cg105Dot(sx(4), sy(4), c105.ink, 4.5))
  parts.push(cg105Halo(sx(4) + 10, sy(4) - 8, '(4, 4): 4 left to the focus,', 11, c105.tealInk, 'start', '700'))
  parts.push(cg105Halo(sx(4) + 10, sy(4) + 8, '4 down to the axis — equal', 11, c105.tealInk, 'start', '700'))
  parts.push(cg105Tick(sx(2), sy(4), sx(2.4), sy(4), 0.5, c105.teal, 1))
  parts.push(cg105Tick(sx(4), sy(2), sx(4), sy(2.4), 0.5, c105.teal, 1))
  parts.push(cg105Txt(96, sy(2), 'x² − 8y + 16 = 0', 12.5, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(96, sy(2) + 18, 'i.e. y = x²/8 + 2', 11, c105.violet, 'middle', '600'))
  parts.push(cg105Txt(sx(-4), OY + 20, '−4', 10.5, c105.tealInk, 'middle'))
  parts.push(cg105Txt(sx(4), OY + 20, '4', 10.5, c105.tealInk, 'middle'))
  parts.push(cg105Txt(380, 408, 'the vertex (0, 2) sits exactly halfway between focus and directrix; every curve point repeats the same priced equality', 10.5, c105.tealInk, 'middle'))
  parts.push(cg105Txt(380, 426, 'the PARABOLA enters here as a locus — its full conic treatment rides a later chapter', 10.5, c105.ink, 'middle'))
  return cg105Svg(760, 436, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the Thales circle: right angle at P on the         */
/* diameter A(−3, 0), B(3, 0). u = 52 px, centre (380, 240), r = 156.  */
/* P at 60°: (1.5, 2.5980762); PA = √27 = 5.1961524, PB = 3, and       */
/* PA² + PB² = 27 + 9 = 36 = AB². A second rim point at 210°           */
/* ------------------------------------------------------------------ */
const cg105F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const CX = 380, CY = 240, u = 52, R = 3 * u
  const pt = (deg: number): [number, number] => [
    CX + R * Math.cos((deg * Math.PI) / 180),
    CY - R * Math.sin((deg * Math.PI) / 180),
  ]
  const A: [number, number] = [CX - R, CY]
  const B: [number, number] = [CX + R, CY]
  const P = pt(60)
  const Q = pt(210)
  const unit = (fx: number, fy: number, tx: number, ty: number): [number, number] => {
    const len = Math.hypot(tx - fx, ty - fy)
    return [(tx - fx) / len, (ty - fy) / len]
  }
  parts.push(cg105Txt(380, 18, 'THE THALES LOCUS — THE RIGHT ANGLE RIDES THE CIRCLE x² + y² = 9, TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  parts.push(cg105Circ(CX, CY, R, c105.violet, 2.8))
  // diameter
  parts.push(cg105Line(A[0], A[1], B[0], B[1], c105.teal, 3))
  parts.push(cg105Dot(A[0], A[1], c105.tealInk, 5))
  parts.push(cg105Dot(B[0], B[1], c105.tealInk, 5))
  parts.push(cg105Halo(A[0] - 4, A[1] + 24, 'A(−3, 0)', 11.5, c105.tealInk, 'middle', '700'))
  parts.push(cg105Halo(B[0] + 4, B[1] + 24, 'B(3, 0)', 11.5, c105.tealInk, 'middle', '700'))
  parts.push(cg105Halo(CX, CY + 22, 'AB = 6 — the diameter', 11, c105.teal, 'middle', '700'))
  // the travelling right angle at P
  parts.push(cg105Line(P[0], P[1], A[0], A[1], c105.amber, 2.4))
  parts.push(cg105Line(P[0], P[1], B[0], B[1], c105.amber, 2.4))
  const [ua1, ua2] = unit(P[0], P[1], A[0], A[1])
  const [ub1, ub2] = unit(P[0], P[1], B[0], B[1])
  parts.push(cg105RA(P[0], P[1], ua1, ua2, ub1, ub2, 15, c105.red))
  parts.push(cg105Dot(P[0], P[1], c105.amber, 5.5))
  parts.push(cg105Halo(P[0] + 10, P[1] - 22, 'P(1.5, 2.5980762) — the right angle', 11, c105.amber, 'start', '700'))
  parts.push(cg105Halo(238, 132, 'PA = √27 = 5.1961524', 11, c105.amber, 'middle', '700'))
  parts.push(cg105Halo(497, 190, 'PB = 3', 11, c105.amber, 'start', '700'))
  // second rim point
  parts.push(cg105Dot(Q[0], Q[1], c105.faint, 4))
  const [qa1, qa2] = unit(Q[0], Q[1], A[0], A[1])
  const [qb1, qb2] = unit(Q[0], Q[1], B[0], B[1])
  parts.push(cg105RA(Q[0], Q[1], qa1, qa2, qb1, qb2, 11, c105.faint))
  parts.push(cg105Txt(Q[0] - 12, Q[1] + 22, 'another rim point — the right angle travels', 10.5, c105.mid, 'end'))
  parts.push(cg105Txt(118, 74, 'the condition: ∠APB = 90°', 12, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(118, 92, 'the price: x² + y² = 9', 12, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(118, 110, 'the proof: PA² + PB² = AB²', 11, c105.tealInk, 'middle', '600'))
  parts.push(cg105Txt(620, 122, 'PA² + PB² = 27 + 9 = 36 = AB²', 11.5, c105.green, 'middle', '700'))
  parts.push(cg105Txt(620, 140, 'the check runs at THIS drawn point', 10.5, c105.green, 'middle'))
  parts.push(cg105Txt(380, 428, 'P is pinned to the rim — never inside, never outside, never at A or B — and the same equality holds at every rim point without exception', 10.5, c105.tealInk, 'middle'))
  return cg105Svg(760, 440, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the parameter swing: x = cos t, y = sin t on the   */
/* unit circle. u = 145 px, centre (380, 228). Seven sample points     */
/* t = 0..6 computed from Math.cos / Math.sin; radius arm to t = 2;    */
/* motion arrows along the direction of increasing t                   */
/* ------------------------------------------------------------------ */
const cg105F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const CX = 380, CY = 228, u = 145, R = u
  const at = (t: number): [number, number] => [CX + R * Math.cos(t), CY - R * Math.sin(t)]
  const labs: Array<{ t: number; lx: number; ly: number; anch: string }> = [
    { t: 0, lx: 540, ly: 226, anch: 'start' },
    { t: 1, lx: 470, ly: 96, anch: 'start' },
    { t: 2, lx: 306, ly: 84, anch: 'end' },
    { t: 3, lx: 222, ly: 200, anch: 'end' },
    { t: 4, lx: 270, ly: 352, anch: 'end' },
    { t: 5, lx: 434, ly: 380, anch: 'start' },
    { t: 6, lx: 534, ly: 288, anch: 'start' },
  ]
  parts.push(cg105Txt(380, 18, 'ONE PARAMETER, ONE SWINGING POINT — x = cos t, y = sin t, TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  parts.push(cg105Circ(CX, CY, R, c105.violet, 2.8))
  // motion arrows at gap midpoints, tangent to the circle
  for (let k = 0; k < 7; k++) {
    const t = k + 0.5
    const hx = CX + (R + 2) * Math.cos(t), hy = CY - (R + 2) * Math.sin(t)
    const ux = -Math.sin(t), uy = -Math.cos(t)
    parts.push(cg105Head(hx, hy, ux, uy, c105.mid))
  }
  // radius arm to t = 2
  const [ax, ay] = at(2)
  parts.push(cg105Line(CX, CY, ax, ay, c105.amber, 2.4))
  parts.push(cg105Dot(CX, CY, c105.tealInk, 5))
  parts.push(cg105Halo(CX - 12, CY + 24, 'O', 11.5, c105.tealInk, 'end', '700'))
  for (const l of labs) {
    const [x, y] = at(l.t)
    const dot = l.t === 2 ? c105.amber : c105.teal
    parts.push(cg105Dot(x, y, dot, l.t === 2 ? 5.5 : 4.5))
    const coord = `(${Math.cos(l.t).toFixed(7).replace('-', '\u2212')}, ${Math.sin(l.t).toFixed(7).replace('-', '\u2212')})`
    parts.push(cg105Halo(l.lx, l.ly, `t = ${l.t}: ${coord}`, 10.8, l.t === 2 ? c105.amber : c105.tealInk, l.anch, l.t === 2 ? '700' : '600'))
  }
  parts.push(cg105Txt(96, 92, 'the parameter t is the', 11.5, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(96, 108, 'ANGLE — one dial, one point', 11.5, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(96, 126, 'x² + y² = cos²t + sin²t', 11.5, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(96, 142, '= 1 at EVERY t', 11.5, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(380, 434, 'seven sampled addresses, one circle: the parameter never appears in the pair (x, y) itself — the swing is the whole story', 10.5, c105.tealInk, 'middle'))
  return cg105Svg(760, 446, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the ellipse machine: x = 4cos t, y = 3sin t.       */
/* u = 55 px, centre (380, 235), rx = 220, ry = 165. The auxiliary     */
/* a-circle x² + y² = 16 (dashed) carries the swing; the ordinate is   */
/* squeezed by b/a = 3/4. Witness t = 0.7: (3.0593687, 1.9326531)      */
/* ------------------------------------------------------------------ */
const cg105F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const CX = 380, CY = 235, u = 46, RA = 4 * u, RB = 3 * u
  const wx = CX + 4 * Math.cos(0.7) * u
  const wy = CY - 3 * Math.sin(0.7) * u
  const hx = CX + 4 * Math.cos(0.7) * u
  const hy = CY - 4 * Math.sin(0.7) * u
  parts.push(cg105Txt(380, 18, 'THE ELLIPSE MACHINE — x = 4cos t, y = 3sin t, TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  // auxiliary a-circle (dashed) and the ellipse
  parts.push(cg105Circ(CX, CY, RA, c105.faint, 1.6, '6 6'))
  parts.push(cg105Ell(CX, CY, RA, RB, c105.violet, 3))
  // axes through the centre
  parts.push(cg105Line(90, CY, 690, CY, c105.tealInk, 2))
  parts.push(cg105Line(CX, 424, CX, 56, c105.tealInk, 2))
  // arms a and b
  parts.push(cg105Line(CX, CY, CX + RA, CY, c105.teal, 2.6))
  parts.push(cg105Line(CX, CY, CX, CY - RB, c105.teal, 2.6))
  parts.push(cg105Halo(CX + RA / 2, CY - 10, 'a = 4', 11.5, c105.teal, 'middle', '700'))
  parts.push(cg105Halo(CX - 24, CY - RB / 2 - 16, 'b = 3', 11.5, c105.teal, 'middle', '700'))
  // swing point on the a-circle and the squeeze
  parts.push(cg105Line(CX, CY, hx, hy, c105.faint, 1.6, '4 4'))
  parts.push(cg105Dot(hx, hy, c105.mid, 4))
  parts.push(cg105Halo(hx - 30, hy - 34, '(4cos 0.7, 4sin 0.7) on the a-circle', 10.8, c105.mid, 'end', '600'))
  parts.push(cg105Line(hx, hy, wx, wy, c105.orange, 1.8, '3 3'))
  parts.push(cg105Arrow(hx, hy + (wy - hy) / 2 + 8, hx, wy - 4, c105.orange, 1.8, '3 3'))
  parts.push(cg105Halo(hx - 10, (hy + wy) / 2 + 4, 'the ordinate is squeezed by b/a = 3/4', 10.8, c105.orange, 'end', '600'))
  // the witness
  parts.push(cg105Dot(wx, wy, c105.amber, 5.5))
  parts.push(cg105Halo(wx - 12, wy + 24, 't = 0.7: (3.0593687, 1.9326531)', 11, c105.amber, 'end', '700'))
  parts.push(cg105Txt(140, 84, 'x²/16 + y²/9 = 1', 12.5, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(140, 102, 'eliminate t: divide by 16', 10.8, c105.tealInk, 'middle', '600'))
  parts.push(cg105Txt(140, 118, 'and by 9, then add', 10.8, c105.tealInk, 'middle', '600'))
  parts.push(cg105Txt(614, 356, 'check at t = 0.7:', 11, c105.green, 'middle', '700'))
  parts.push(cg105Txt(622, 372, 'cos²0.7 + sin²0.7 = 0.5849836 + 0.4150164', 10.8, c105.green, 'middle', '600'))
  parts.push(cg105Txt(614, 388, '= 1.0000000', 11, c105.green, 'middle', '700'))
  // vertices
  for (const v of [[RA, 0], [-RA, 0], [0, RB], [0, -RB]]) {
    parts.push(cg105Dot(CX + v[0], CY - v[1], c105.teal, 3.5))
  }
  parts.push(cg105Txt(CX + RA + 20, CY + 18, '(4, 0)', 10.5, c105.tealInk, 'middle'))
  parts.push(cg105Txt(CX - RA - 26, CY + 18, '(−4, 0)', 10.5, c105.tealInk, 'middle'))
  parts.push(cg105Txt(CX + 44, CY - RB - 55, '(0, 3)', 10.5, c105.tealInk, 'middle'))
  parts.push(cg105Txt(CX + 44, CY + RB + 12, '(0, −3)', 10.5, c105.tealInk, 'middle'))
  parts.push(cg105Txt(380, 442, 'the cos drives the horizontal swing on the a-circle, the sin the vertical; the ellipse is the a-circle with its heights scaled by 3/4', 10.5, c105.tealInk, 'middle'))
  return cg105Svg(760, 454, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the section-with-parameter machine: B swings on    */
/* the radius-10 circle, P divides OB internally 2 : 3. u = 22 px,     */
/* O at (250, 245), outer r = 220 (dashed), traced inner r = 88.       */
/* Witness t = 1: B = (5.4030231, 8.4147098), P = (2.1612092,          */
/* 3.3658839); OP : PB = 4 : 6 = 2 : 3                                 */
/* ------------------------------------------------------------------ */
const cg105F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 250, OY = 245, u = 20
  const bx = OX + 10 * Math.cos(1) * u
  const by = OY - 10 * Math.sin(1) * u
  const px = OX + 4 * Math.cos(1) * u
  const py = OY - 4 * Math.sin(1) * u
  const off = (t: number, d: number): [number, number] => {
    const mx = OX + (bx - OX) * t, my = OY + (by - OY) * t
    const len = Math.hypot(bx - OX, by - OY)
    const ux = -(by - OY) / len, uy = (bx - OX) / len
    return [mx + ux * d, my + uy * d]
  }
  parts.push(cg105Txt(380, 18, 'THE SECTION-WITH-PARAMETER MACHINE — P CUTS THE MOVING RADIUS 2 : 3, TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  // the outer swing circle (B) and the traced circle (P)
  parts.push(cg105Circ(OX, OY, 10 * u, c105.faint, 1.8, '7 6'))
  parts.push(cg105Circ(OX, OY, 4 * u, c105.violet, 3))
  // the moving radius OB with its cut point P
  parts.push(cg105Line(OX, OY, bx, by, c105.teal, 2.6))
  parts.push(cg105Dot(OX, OY, c105.ink, 5))
  parts.push(cg105Dot(bx, by, c105.tealInk, 5))
  parts.push(cg105Dot(px, py, c105.amber, 5.5))
  parts.push(cg105Halo(OX - 14, OY + 20, 'O(0, 0)', 11, c105.ink, 'end', '700'))
  parts.push(cg105Halo(bx - 30, by - 8, 'B = (10cos t, 10sin t)', 11, c105.tealInk, 'end', '700'))
  parts.push(cg105Halo(bx - 30, by + 10, '— the moving endpoint', 11, c105.tealInk, 'end', '700'))
  parts.push(cg105Halo(px + 12, py + 6, 'P — the 2 : 3 cut', 11, c105.amber, 'start', '700'))
  // ratio ticks and labels along OB
  parts.push(cg105Tick(OX, OY, px, py, 0.5, c105.amber, 1))
  parts.push(cg105Tick(px, py, bx, by, 0.5, c105.amber, 2))
  const [l1x, l1y] = off(0.2, 16)
  const [l2x, l2y] = off(0.7, 16)
  parts.push(cg105Halo(l1x, l1y, 'OP = 4', 11, c105.amber, 'middle', '700'))
  parts.push(cg105Halo(l2x, l2y, 'PB = 6 — ratio OP : PB = 2 : 3', 11, c105.amber, 'middle', '700'))
  // traced circle label
  parts.push(cg105Txt(140, 380, 'the traced circle', 11.5, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(140, 398, 'x² + y² = 16', 12, c105.violet, 'middle', '700'))
  // right panel
  parts.push(cg105Rect(486, 60, 262, 336, c105.panel3, 0.9, c105.sep, 2))
  parts.push(cg105Txt(617, 88, 'THE SECTION MACHINE', 12.5, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(617, 112, 'B = (10cos t, 10sin t) swings', 11, c105.ink, 'middle', '600'))
  parts.push(cg105Txt(617, 129, 'on the radius-10 circle', 11, c105.ink, 'middle', '600'))
  parts.push(cg105Txt(617, 151, 'P divides OB internally 2 : 3', 11, c105.ink, 'middle', '600'))
  parts.push(cg105Txt(617, 173, 'P = (2·B + 3·O)/5 = (4cos t, 4sin t)', 11, c105.tealInk, 'middle', '600'))
  parts.push(cg105Txt(617, 199, 'the locus: x² + y² = 16', 12, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(617, 225, 'witness at t = 1:', 11, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(617, 243, 'x = 4cos 1 = 2.1612092', 11, c105.tealInk, 'middle', '600'))
  parts.push(cg105Txt(617, 261, 'y = 4sin 1 = 3.3658839', 11, c105.tealInk, 'middle', '600'))
  parts.push(cg105Txt(617, 283, 'x² + y² = 16(cos²1 + sin²1) = 16', 11, c105.green, 'middle', '600'))
  parts.push(cg105Txt(617, 309, 'the section formula of Lesson 1.2', 10.8, c105.ink, 'middle', '600'))
  parts.push(cg105Txt(617, 326, 'now runs on a MOVING endpoint —', 10.8, c105.ink, 'middle', '600'))
  parts.push(cg105Txt(617, 343, 'the ratio imports t into P', 10.8, c105.ink, 'middle', '600'))
  parts.push(cg105Txt(380, 460, 'one fixed point, one moving endpoint, one fixed ratio: the section formula feeds the parameter into P and the radius-4 circle comes out for free', 10.5, c105.tealInk, 'middle'))
  return cg105Svg(760, 472, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the locus classification gallery: four panels,     */
/* four fates. A CURVE (PA = 5 — the whole rim), A SEGMENT (PA + PB    */
/* = AB = 6 — the in-between only), A RAY (the bisector apex cut by    */
/* one side of the base), NOTHING (PA + PB < 6 — triangle inequality   */
/* forbids; the drawn candidate prices 6.9462220 > 6)                  */
/* ------------------------------------------------------------------ */
const cg105F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(cg105Txt(380, 18, 'THE CLASSIFICATION GALLERY — FOUR CONDITIONS, FOUR DIFFERENT FATES, ALL TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  // PANEL A — a curve
  parts.push(cg105Rect(8, 26, 366, 208, c105.panel, 0.5, c105.sep, 1.8))
  parts.push(cg105Txt(191, 48, 'PANEL A — A CURVE: the whole rim', 12.5, c105.ink, 'middle', '700'))
  parts.push(cg105Circ(191, 140, 38, c105.violet, 2.6))
  parts.push(cg105Dot(191, 140, c105.ink, 4.5))
  const ax = 191 + 38 * Math.cos(0.7), ay = 140 - 38 * Math.sin(0.7)
  parts.push(cg105Line(191, 140, ax, ay, c105.amber, 2.2))
  parts.push(cg105Dot(ax, ay, c105.amber, 5))
  parts.push(cg105Halo(ax + 10, ay - 6, 'PA = 5 ✓', 11, c105.amber, 'start', '700'))
  parts.push(cg105Txt(191, 196, 'the condition PA = 5 (A the centre)', 10.8, c105.tealInk, 'middle', '600'))
  parts.push(cg105Txt(191, 212, 'prices every rim point — and nothing else', 10.8, c105.tealInk, 'middle', '600'))
  parts.push(cg105Txt(191, 228, 'x² + y² = 25', 11, c105.violet, 'middle', '700'))
  // PANEL B — a segment
  parts.push(cg105Rect(386, 26, 366, 208, c105.panel, 0.5, c105.sep, 1.8))
  parts.push(cg105Txt(569, 48, 'PANEL B — A SEGMENT: the in-between only', 12.5, c105.ink, 'middle', '700'))
  parts.push(cg105Line(448, 150, 688, 150, c105.ink, 3))
  parts.push(cg105Dot(448, 150, c105.ink, 5))
  parts.push(cg105Dot(688, 150, c105.ink, 5))
  parts.push(cg105Dot(528, 150, c105.teal, 5))
  parts.push(cg105Dot(648, 150, c105.faint, 4))
  parts.push(cg105Txt(448, 170, 'A(0, 0)', 10.8, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(688, 170, 'B(6, 0)', 10.8, c105.ink, 'middle', '700'))
  parts.push(cg105Halo(528, 136, 'PA + PB = 2 + 4 = 6 ✓', 11, c105.teal, 'middle', '700'))
  parts.push(cg105Txt(569, 196, 'the condition PA + PB = AB = 6', 10.8, c105.tealInk, 'middle', '600'))
  parts.push(cg105Txt(569, 213, 'prices the whole segment — endpoints', 10.8, c105.tealInk, 'middle', '600'))
  parts.push(cg105Txt(569, 230, 'included — and nothing beyond it', 10.8, c105.tealInk, 'middle', '600'))
  // PANEL C — a ray
  parts.push(cg105Rect(8, 242, 366, 208, c105.panel2, 0.5, c105.sep, 1.8))
  parts.push(cg105Txt(191, 264, 'PANEL C — A RAY: the bisector, cut in half', 12.5, c105.ink, 'middle', '700'))
  parts.push(cg105Line(70, 390, 310, 390, c105.ink, 3))
  parts.push(cg105Dot(70, 390, c105.ink, 5))
  parts.push(cg105Dot(310, 390, c105.ink, 5))
  parts.push(cg105Line(190, 390, 190, 276, c105.green, 2.8, '7 5'))
  parts.push(cg105Head(190, 272, 0, -1, c105.green))
  parts.push(cg105Line(70, 390, 190, 310, c105.amber, 2.2))
  parts.push(cg105Line(310, 390, 190, 310, c105.amber, 2.2))
  parts.push(cg105Tick(70, 390, 190, 310, 0.5, c105.amber, 1))
  parts.push(cg105Tick(310, 390, 190, 310, 0.5, c105.amber, 1))
  parts.push(cg105Dot(190, 310, c105.amber, 5))
  parts.push(cg105Txt(70, 408, 'A(0, 0)', 10.8, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(310, 408, 'B(6, 0)', 10.8, c105.ink, 'middle', '700'))
  parts.push(cg105Halo(378, 306, 'P(3, 2): PA = PB = √13 = 3.6055513', 11, c105.amber, 'end', '700'))
  parts.push(cg105Txt(191, 428, 'the condition PA = PB with the apex forced', 10.8, c105.ink, 'middle', '600'))
  parts.push(cg105Txt(191, 444, 'above the base — the ray x = 3, y ≥ 0', 10.8, c105.ink, 'middle', '600'))
  // PANEL D — nothing
  parts.push(cg105Rect(386, 242, 366, 208, c105.panel2, 0.5, c105.sep, 1.8))
  parts.push(cg105Txt(569, 264, 'PANEL D — NOTHING: the empty locus', 12.5, c105.ink, 'middle', '700'))
  parts.push(cg105Line(448, 390, 688, 390, c105.ink, 3))
  parts.push(cg105Dot(448, 390, c105.ink, 5))
  parts.push(cg105Dot(688, 390, c105.ink, 5))
  parts.push(cg105Txt(448, 408, 'A(0, 0)', 10.8, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(688, 408, 'B(6, 0)', 10.8, c105.ink, 'middle', '700'))
  parts.push(cg105Dot(568, 320, c105.orange, 5))
  parts.push(cg105Line(558, 310, 578, 330, c105.red, 2.4))
  parts.push(cg105Line(578, 310, 558, 330, c105.red, 2.4))
  parts.push(cg105Halo(748, 322, 'PA + PB = 6.9462220 > 6 — refused', 11, c105.orange, 'end', '700'))
  parts.push(cg105Txt(569, 428, 'asked: PA + PB < 6 — but the triangle inequality', 10.8, c105.red, 'middle', '600'))
  parts.push(cg105Txt(569, 444, 'says PA + PB ≥ AB = 6 ALWAYS — the locus is EMPTY', 10.8, c105.red, 'middle', '600'))
  parts.push(cg105Txt(380, 474, 'a locus need not be a curve: one point moving under one condition can trace a rim, a stub, a half-line — or price NOTHING at all', 10.5, c105.tealInk, 'middle'))
  return cg105Svg(760, 486, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — for exercise L3.1: PA² − PB² = 16 with         */
/* A(0, 0), B(8, 0) is the vertical line x = 5. u = 34 px.             */
/* Witnesses (5, 2): 29 − 13 = 16 and (5, −1): 26 − 10 = 16            */
/* ------------------------------------------------------------------ */
const cg105S1 = (): string => {
  const parts: string[] = []
  const OX = 150, OY = 200, u = 34
  parts.push(cg105Txt(380, 18, 'S1 — PA² − PB² = 16 IS THE VERTICAL LINE x = 5, TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  parts.push(cg105Line(60, OY, 700, OY, c105.tealInk, 2))
  parts.push(cg105Line(OX, 272, OX, 40, c105.tealInk, 2))
  parts.push(cg105Line(OX + 5 * u, 40, OX + 5 * u, 276, c105.green, 3))
  parts.push(cg105Txt(OX + 5 * u + 10, 54, 'x = 5', 12, c105.green, 'start', '700'))
  parts.push(cg105Dot(OX, OY, c105.ink, 5))
  parts.push(cg105Dot(OX + 8 * u, OY, c105.ink, 5))
  parts.push(cg105Txt(OX - 4, OY + 20, 'A(0, 0)', 11, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(OX + 8 * u, OY + 20, 'B(8, 0)', 11, c105.ink, 'middle', '700'))
  parts.push(cg105Dot(OX + 5 * u, OY - 2 * u, c105.amber, 5))
  parts.push(cg105Line(OX, OY, OX + 5 * u, OY - 2 * u, c105.amber, 1.8, '4 3'))
  parts.push(cg105Line(OX + 8 * u, OY, OX + 5 * u, OY - 2 * u, c105.amber, 1.8, '4 3'))
  parts.push(cg105Halo(OX + 5 * u + 12, OY - 2 * u - 8, '(5, 2): PA² = 29, PB² = 13 — 29 − 13 = 16 ✓', 11, c105.amber, 'start', '700'))
  parts.push(cg105Dot(OX + 5 * u, OY + u, c105.teal, 5))
  parts.push(cg105Line(OX, OY, OX + 5 * u, OY + u, c105.teal, 1.8, '4 3'))
  parts.push(cg105Line(OX + 8 * u, OY, OX + 5 * u, OY + u, c105.teal, 1.8, '4 3'))
  parts.push(cg105Halo(OX + 5 * u + 12, OY + u + 6, '(5, −1): PA² = 26, PB² = 10 — 26 − 10 = 16 ✓', 11, c105.teal, 'start', '700'))
  parts.push(cg105Txt(104, 96, 'PA² − PB² = 16', 12.5, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(104, 114, '⟺ x = 5', 12.5, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(380, 292, 'both witnesses are priced, not staged: the constant difference survives the drop to either point of the line', 10.5, c105.tealInk, 'middle'))
  return cg105Svg(760, 304, 'Solved on the figure: the constant-difference condition PA² − PB² = 16 for A(0, 0) and B(8, 0) collapses to the vertical line x = 5, with two priced witnesses', 'A horizontal axis carries A(0, 0) and B(8, 0); the green vertical line x = 5 stands between them with an amber witness (5, 2) labelled PA² = 29, PB² = 13, difference 16, and a teal witness (5, −1) labelled PA² = 26, PB² = 10, difference 16.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — for exercise L4.1: the Thales variant on the   */
/* diameter A(−4, 0), B(4, 0): witness (0, 4) with PA = PB = 4 and     */
/* PA² + PB² = 32 = AB². u = 32 px, centre (250, 160)                  */
/* ------------------------------------------------------------------ */
const cg105S2 = (): string => {
  const parts: string[] = []
  const CX = 250, CY = 160, u = 32, R = 4 * u
  const A: [number, number] = [CX - R, CY]
  const B: [number, number] = [CX + R, CY]
  const P: [number, number] = [CX, CY - R]
  const unit = (fx: number, fy: number, tx: number, ty: number): [number, number] => {
    const len = Math.hypot(tx - fx, ty - fy)
    return [(tx - fx) / len, (ty - fy) / len]
  }
  parts.push(cg105Txt(380, 18, 'S2 — THE RIGHT ANGLE ON THE DIAMETER (−4, 0), (4, 0) PRICES x² + y² = 16, TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  parts.push(cg105Circ(CX, CY, R, c105.violet, 2.6))
  parts.push(cg105Line(A[0], A[1], B[0], B[1], c105.teal, 3))
  parts.push(cg105Dot(A[0], A[1], c105.tealInk, 5))
  parts.push(cg105Dot(B[0], B[1], c105.tealInk, 5))
  parts.push(cg105Txt(A[0] - 44, A[1] + 22, 'A(−4, 0)', 11, c105.tealInk, 'middle', '700'))
  parts.push(cg105Txt(B[0] + 56, B[1] + 22, 'B(4, 0)', 11, c105.tealInk, 'middle', '700'))
  parts.push(cg105Line(P[0], P[1], A[0], A[1], c105.amber, 2.2))
  parts.push(cg105Line(P[0], P[1], B[0], B[1], c105.amber, 2.2))
  const [ua1, ua2] = unit(P[0], P[1], A[0], A[1])
  const [ub1, ub2] = unit(P[0], P[1], B[0], B[1])
  parts.push(cg105RA(P[0], P[1], ua1, ua2, ub1, ub2, 14, c105.red))
  parts.push(cg105Dot(P[0], P[1], c105.amber, 5))
  parts.push(cg105Halo(P[0] + 8, P[1] + 2, 'P(0, 4): PA = PB = 4', 11, c105.amber, 'start', '700'))
  parts.push(cg105Txt(560, 84, 'PA² + PB² = 16 + 16 = 32', 11.5, c105.green, 'middle', '700'))
  parts.push(cg105Txt(560, 102, '= AB² = 8² — Thales again', 11.5, c105.green, 'middle', '700'))
  parts.push(cg105Txt(560, 126, 'the locus: x² + y² = 16', 12, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(560, 148, 'the vertices A and B are NOT', 10.8, c105.orange, 'middle', '600'))
  parts.push(cg105Txt(560, 164, 'on the locus — the angle', 10.8, c105.orange, 'middle', '600'))
  parts.push(cg105Txt(560, 180, 'degenerates there', 10.8, c105.orange, 'middle', '600'))
  parts.push(cg105Txt(380, 310, 'the drawn witness is priced: 16 + 16 = 32 exactly, and the equation agrees with the drawing to the pixel', 10.5, c105.tealInk, 'middle'))
  return cg105Svg(760, 320, 'Solved on the figure: the right-angle locus on the diameter from (−4, 0) to (4, 0) is the circle x² + y² = 16, witnessed at (0, 4) with PA² + PB² = 32 = AB²', 'A violet circle of radius 128 pixels centred at (250, 160) carries the teal diameter from A(−4, 0) to B(4, 0) and the amber right-angle witness P(0, 4) with a red right-angle mark; notes state PA² + PB² = 32 = AB², the locus x² + y² = 16, and that the vertices are excluded.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — for exercise L4.3: the bisector of             */
/* A(−2, 3), B(4, −1) is the line 3x − 2y = 1. u = 42 px, origin       */
/* (250, 190). Witnesses (1, 1): PA = PB = √13 = 3.6055513 and         */
/* (3, 4): PA = PB = √26 = 5.0990195                                   */
/* ------------------------------------------------------------------ */
const cg105S3 = (): string => {
  const parts: string[] = []
  const OX = 250, OY = 190, u = 36
  const sx = (x: number): number => OX + x * u
  const sy = (y: number): number => OY - y * u
  parts.push(cg105Txt(380, 18, 'S3 — THE BISECTOR OF A(−2, 3), B(4, −1) IS THE LINE 3x − 2y = 1, TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  parts.push(cg105Line(60, OY, 700, OY, c105.tealInk, 2))
  parts.push(cg105Line(OX, 290, OX, 40, c105.tealInk, 2))
  parts.push(cg105Line(sx(-1), sy(-2), sx(3.3), sy(4.45), c105.green, 3))
  parts.push(cg105Txt(96, 76, 'PA = PB', 12.5, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(96, 94, '⟺ 3x − 2y = 1', 12.5, c105.green, 'middle', '700'))
  // the segment AB
  parts.push(cg105Line(sx(-2), sy(3), sx(4), sy(-1), c105.mid, 2, '6 5'))
  parts.push(cg105Dot(sx(-2), sy(3), c105.ink, 5))
  parts.push(cg105Dot(sx(4), sy(-1), c105.ink, 5))
  parts.push(cg105Halo(sx(-2) - 10, sy(3) - 8, 'A(−2, 3)', 11, c105.ink, 'end', '700'))
  parts.push(cg105Halo(sx(4) + 10, sy(-1) + 18, 'B(4, −1)', 11, c105.ink, 'start', '700'))
  // witness (1,1) — the midpoint
  parts.push(cg105Line(sx(-2), sy(3), sx(1), sy(1), c105.amber, 2))
  parts.push(cg105Line(sx(4), sy(-1), sx(1), sy(1), c105.amber, 2))
  parts.push(cg105Tick(sx(-2), sy(3), sx(1), sy(1), 0.55, c105.amber, 1))
  parts.push(cg105Tick(sx(4), sy(-1), sx(1), sy(1), 0.55, c105.amber, 1))
  parts.push(cg105Dot(sx(1), sy(1), c105.amber, 5))
  parts.push(cg105Halo(sx(1) - 4, sy(1) - 12, '(1, 1) — the midpoint: PA = PB = √13 = 3.6055513', 11, c105.amber, 'end', '700'))
  // witness (3,4) — not the midpoint
  parts.push(cg105Dot(sx(3), sy(4), c105.teal, 4.5))
  parts.push(cg105Halo(sx(3) + 6, sy(4) + 16, '(3, 4): PA = PB = √26 = 5.0990195 — not the midpoint', 11, c105.teal, 'start', '700'))
  parts.push(cg105Txt(380, 306, 'two priced witnesses, one line: the midpoint earns the equality by symmetry, the far point earns it by the equation', 10.5, c105.tealInk, 'middle'))
  return cg105Svg(760, 318, 'Solved on the figure: the perpendicular bisector of A(−2, 3) and B(4, −1) is the line 3x − 2y = 1 with priced witnesses (1, 1) and (3, 4)', 'A coordinate frame carries the dashed segment from A(−2, 3) to B(4, −1); the green bisector line 3x − 2y = 1 runs perpendicular to it; the amber midpoint witness (1, 1) and teal witness (3, 4) both carry equal-distance ticks with values √13 = 3.6055513 and √26 = 5.0990195.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — for exercise L6.1: PA = 2·PB with A(0, 0),     */
/* B(3, 0) is the Apollonius circle (x − 4)² + y² = 4. u = 48 px,      */
/* origin (330, 165). Witness (4, 2): PA = √20 = 4.4721360 = 2·√5 =    */
/* 2·PB; diameter ends (2, 0) and (6, 0) priced on the axis            */
/* ------------------------------------------------------------------ */
const cg105S4 = (): string => {
  const parts: string[] = []
  const OX = 330, OY = 165, u = 48
  const sx = (x: number): number => OX + x * u
  const sy = (y: number): number => OY - y * u
  parts.push(cg105Txt(380, 18, 'S4 — PA = 2·PB BENDS THE BISECTOR INTO THE APOLLONIUS CIRCLE (x − 4)² + y² = 4, TRUE TO SCALE', 13, c105.ink, 'middle', '700'))
  parts.push(cg105Line(60, OY, 700, OY, c105.tealInk, 2))
  parts.push(cg105Circ(sx(4), OY, 2 * u, c105.violet, 2.8))
  parts.push(cg105Dot(sx(0), OY, c105.ink, 5))
  parts.push(cg105Dot(sx(3), OY, c105.ink, 5))
  parts.push(cg105Txt(sx(0) - 6, OY + 22, 'A(0, 0)', 11, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(sx(3) - 8, OY + 22, 'B(3, 0)', 11, c105.ink, 'middle', '700'))
  // the axis witnesses
  parts.push(cg105Dot(sx(2), OY, c105.teal, 4.5))
  parts.push(cg105Halo(sx(2), OY - 14, '(2, 0): 2 = 2·1 ✓', 10.8, c105.teal, 'middle', '700'))
  parts.push(cg105Dot(sx(6), OY, c105.teal, 4.5))
  parts.push(cg105Halo(sx(6) + 4, OY - 14, '(6, 0): 6 = 2·3 ✓', 10.8, c105.teal, 'middle', '700'))
  // the off-axis witness
  parts.push(cg105Line(sx(0), OY, sx(4), sy(2), c105.amber, 2))
  parts.push(cg105Line(sx(3), OY, sx(4), sy(2), c105.amber, 2))
  parts.push(cg105Dot(sx(4), sy(2), c105.amber, 5))
  parts.push(cg105Halo(sx(4) + 8, sy(2) - 10, '(4, 2): PA = √20 = 4.4721360', 11, c105.amber, 'start', '700'))
  parts.push(cg105Halo(sx(4) + 8, sy(2) + 8, 'PB = √5 = 2.2360680 — exactly half', 11, c105.amber, 'start', '700'))
  parts.push(cg105Txt(104, 84, 'PA = 2·PB', 12.5, c105.ink, 'middle', '700'))
  parts.push(cg105Txt(104, 102, '⟺ (x − 4)² + y² = 4', 12, c105.violet, 'middle', '700'))
  parts.push(cg105Txt(380, 292, 'a ratio condition with ratio 1 would have given the bisector line; ratio 2 bends it into a circle whose centre drifted off the midpoint', 10.5, c105.tealInk, 'middle'))
  return cg105Svg(760, 304, 'Solved on the figure: the ratio condition PA = 2 PB for A(0, 0) and B(3, 0) is the Apollonius circle (x − 4)² + y² = 4', 'A coordinate frame carries A(0, 0) and B(3, 0); the violet Apollonius circle centred at (4, 0) of radius 2 carries the amber witness (4, 2) with PA = √20 = 4.4721360 and PB = √5 = 2.2360680; the axis witnesses (2, 0) and (6, 0) are priced on the x-axis.', parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */


/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — red/amber family,   */
/* the cg106 shift+slope hue family per the master plan)               */
/* ------------------------------------------------------------------ */
const c106 = {
  ink: '#991b1b', // primary text — deep red ink
  red: '#dc2626', // vivid red — structure strokes, key curves, verdicts
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, second lines, moving parts
  rose: '#e11d48', // vivid rose — highlights, witnesses
  teal: '#0d9488', // teal accent — the NEW frame, dashed guides (sparing)
  tealInk: '#0f766e', // teal ink — teal-primary labels
  panel: '#fee2e2', // red tinted fill
  panel2: '#fef3c7', // amber tinted fill
  panel3: '#ffedd5', // orange tinted fill
  faint: '#fecaca', // red-200 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f106 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg106 SVG helpers (plain text only — no $, no caret; minus is       */
/* U+2212; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)      */
/* ------------------------------------------------------------------ */
const cg106Txt = (
  x: number, y: number, s: string,
  size = 13, color = c106.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f106}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg106Halo = (
  x: number, y: number, s: string,
  size = 11, color = c106.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f106}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${c106.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg106Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c106.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg106Dot = (x: number, y: number, color = c106.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg106Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg106Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg106Circ = (cx: number, cy: number, r: number, color = c106.red, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen, ccw = true flips to counterclockwise  */
const cg106Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = c106.amber, w = 1.8, ccw = false,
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
const cg106Badge = (x: number, y: number, s: string, ring = c106.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${c106.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f106}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

const cg106RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c106.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg106Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg106Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c106.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg106Line(sx, sy, ex, ey, color, w, dash) + cg106Head(x2, y2, ux, uy, color) +
    (both ? cg106Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg106Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the shift of origin: old frame solid, new frame    */
/* dashed at O′(2,3), the point P(7,10) carrying BOTH addresses;       */
/* Q(3,6) joins as the distance witness. u = 34, O = (120, 430)        */
/* ------------------------------------------------------------------ */
const cg106F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 120, OY = 430, u = 34
  const px = (a: number): number => OX + a * u
  const py = (b: number): number => OY - b * u
  parts.push(cg106Txt(380, 16, 'THE SHIFT OF ORIGIN — ONE POINT, TWO ADDRESSES (u = 34 px)', 13, c106.ink, 'middle', '700'))
  // old frame (solid red)
  parts.push(cg106Line(52, OY, 656, OY, c106.red, 2.8))
  parts.push(cg106Head(660, OY, 1, 0, c106.red))
  parts.push(cg106Line(OX, 460, OX, 30, c106.red, 2.8))
  parts.push(cg106Head(OX, 26, 0, -1, c106.red))
  parts.push(cg106Txt(672, OY + 5, 'X', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(106, 42, 'Y', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(OX, OY, c106.ink, 4.5))
  parts.push(cg106Txt(112, 445, 'O (0, 0) old ·', 11.5, c106.ink, 'end', '700'))
  parts.push(cg106Txt(112, 460, '(−2, −3) new', 11.5, c106.ink, 'end', '700'))
  for (const k of [2, 4, 6, 8, 10, 12]) {
    parts.push(cg106Line(px(k), OY - 5, px(k), OY + 5, c106.faint, 1.6))
    parts.push(cg106Txt(px(k), OY + 20, `${k}`, 10.5, c106.ink, 'middle'))
  }
  for (const k of [2, 4, 6, 8, 10]) {
    parts.push(cg106Line(OX - 5, py(k), OX + 5, py(k), c106.faint, 1.6))
    parts.push(cg106Txt(OX - 12, py(k) + 4, `${k}`, 10.5, c106.ink, 'end'))
  }
  // new frame (dashed teal) through O′(2,3)
  parts.push(cg106Line(60, py(3), 704, py(3), c106.teal, 2.2, '7 5'))
  parts.push(cg106Head(708, py(3), 1, 0, c106.teal))
  parts.push(cg106Line(px(2), 459, px(2), 66, c106.teal, 2.2, '7 5'))
  parts.push(cg106Head(px(2), 62, 0, -1, c106.teal))
  parts.push(cg106Txt(716, py(3) + 5, 'X', 12, c106.tealInk, 'start', '700'))
  parts.push(cg106Txt(px(2) + 8, 74, 'Y', 12, c106.tealInk, 'start', '700'))
  parts.push(cg106Dot(px(2), py(3), c106.teal, 5))
  parts.push(cg106Txt(px(2) + 10, py(3) + 18, 'O′ (2, 3) — the NEW origin', 11.5, c106.tealInk, 'start', '700'))
  // the move arrow O -> O′
  parts.push(cg106Arrow(OX + 4, OY - 4, px(2) - 4, py(3) + 4, c106.amber, 2.2))
  parts.push(cg106Txt(214, 396, 'the origin moves +2 right, +3 up', 11, c106.amber, 'start', '700'))
  // P(7,10) and its drops to the NEW axes
  parts.push(cg106Line(px(7), py(10), px(7), py(3), c106.teal, 2, '5 4'))
  parts.push(cg106Line(px(7), py(10), px(2), py(10), c106.teal, 2, '5 4'))
  parts.push(cg106RA(px(7), py(3), -1, 0, 0, -1, 9, c106.red))
  parts.push(cg106RA(px(2), py(10), 1, 0, 0, 1, 9, c106.red))
  parts.push(cg106Txt(px(7) + 10, py(3) - 10, 'X = 5', 11.5, c106.tealInk, 'start', '700'))
  parts.push(cg106Txt(px(2) + 62, py(10) - 8, 'Y = 7', 11.5, c106.tealInk, 'middle', '700'))
  // Q(3,6) and the distance segment P-Q (identical in both frames)
  parts.push(cg106Line(px(7), py(10), px(3), py(6), c106.red, 2.6))
  parts.push(cg106Txt(286, 142, 'd = sqrt(32) = 5.6568542', 11, c106.ink, 'start', '700'))
  parts.push(cg106Dot(px(3), py(6), c106.orange, 5))
  parts.push(cg106Txt(px(3) + 10, py(6) - 6, 'Q — old (3, 6) · new (1, 3)', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(px(7), py(10), c106.rose, 6))
  parts.push(cg106Txt(px(7) + 12, py(10) - 4, 'P — old (7, 10) · new (5, 7)', 12.5, c106.ink, 'start', '700'))
  // footnotes
  parts.push(cg106Txt(380, 476, 'the machine X = x − h, Y = y − k at (h, k) = (2, 3): old (7, 10) reads new (5, 7); the inverse runs (5, 7) back to (7, 10)', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, 491, 'the old origin joins its own census: addressed (0, 0) in the old frame, it carries (−2, −3) in the new — no point is exempt', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, 506, 'what the frame forgets: nothing — d(P, Q) = sqrt(32) = 5.6568542 and slope 1 read identically from both addresses', 10.5, c106.tealInk, 'middle'))
  return cg106Svg(760, 518, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the circle re-centred: x²+y²−4x−6y−3=0 becomes     */
/* X²+Y²=16; centre (2,3), r = 4 in the old frame. u = 36, O(240,350)  */
/* ------------------------------------------------------------------ */
const cg106F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 240, OY = 350, u = 36
  const px = (a: number): number => OX + a * u
  const py = (b: number): number => OY - b * u
  const CX = px(2), CY = py(3), R = 4 * u
  parts.push(cg106Txt(380, 16, 'THE CIRCLE RE-CENTRED — X² + Y² = 16 AT THE NEW ORIGIN (u = 36 px)', 13, c106.ink, 'middle', '700'))
  // old frame (solid red)
  parts.push(cg106Line(120, OY, 680, OY, c106.red, 2.8))
  parts.push(cg106Head(684, OY, 1, 0, c106.red))
  parts.push(cg106Line(OX, 430, OX, 60, c106.red, 2.8))
  parts.push(cg106Head(OX, 56, 0, -1, c106.red))
  parts.push(cg106Txt(694, OY + 5, 'X', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(246, 66, 'Y', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(OX, OY, c106.ink, 4.5))
  parts.push(cg106Txt(228, OY + 20, 'O', 12.5, c106.ink, 'end', '700'))
  for (const k of [-2, 2, 4, 6]) {
    parts.push(cg106Line(px(k), OY - 5, px(k), OY + 5, c106.faint, 1.6))
    parts.push(cg106Txt(px(k), OY + 20, k < 0 ? `−${-k}` : `${k}`, 10.5, c106.ink, 'middle'))
  }
  for (const k of [2, 4, 6]) {
    parts.push(cg106Line(OX - 5, py(k), OX + 5, py(k), c106.faint, 1.6))
    parts.push(cg106Txt(OX - 12, py(k) + 4, k < 0 ? `−${-k}` : `${k}`, 10.5, c106.ink, 'end'))
  }
  // the circle — ONE curve, drawn once
  parts.push(cg106Circ(CX, CY, R, c106.red, 3))
  // new frame dashed teal through the centre
  parts.push(cg106Line(100, CY, 640, CY, c106.teal, 2.2, '7 5'))
  parts.push(cg106Head(644, CY, 1, 0, c106.teal))
  parts.push(cg106Line(CX, 420, CX, 70, c106.teal, 2.2, '7 5'))
  parts.push(cg106Head(CX, 66, 0, -1, c106.teal))
  // centre + radius
  parts.push(cg106Line(CX, CY, CX + R, CY, c106.amber, 2.6))
  parts.push(cg106Txt(CX + R / 2, CY - 10, 'r = 4', 12, c106.amber, 'middle', '700'))
  parts.push(cg106Dot(CX, CY, c106.ink, 5.5))
  parts.push(cg106Txt(CX + 10, CY + 22, 'centre (2, 3) —', 12, c106.tealInk, 'start', '700'))
  parts.push(cg106Txt(CX + 10, CY + 37, 'the new origin', 12, c106.tealInk, 'start', '700'))
  // compass points of the circle on the new axes
  for (const q of [[CX + R, CY], [CX - R, CY], [CX, CY - R], [CX, CY + R]] as Array<[number, number]>) {
    parts.push(cg106Dot(q[0], q[1], c106.rose, 4))
  }
  // the two descriptions
  parts.push(cg106Txt(452, 104, 'old: x² + y² − 4x − 6y − 3 = 0', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(452, 126, 'new: X² + Y² = 16', 12.5, c106.amber, 'start', '700'))
  // footnotes
  parts.push(cg106Txt(380, 448, 'substitute x = X + 2, y = Y + 3 and collect: the constants 4 + 9 − 8 − 18 − 3 = −16 walk to the right side as X² + Y² = 16', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, 463, 'the description changed; the geometry did not — same centre (2, 3), same r² = 4 + 9 + 3 = 16, same r = 4, now read at a glance', 10.5, c106.tealInk, 'middle'))
  return cg106Svg(760, 474, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the invariants census: the triangle (0,0),(4,0),   */
/* (0,3) area 6, and its shifted image (2,3),(6,3),(2,6), same area.   */
/* u = 44, old O = (150, 400)                                          */
/* ------------------------------------------------------------------ */
const cg106F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 150, OY = 400, u = 44
  const px = (a: number): number => OX + a * u
  const py = (b: number): number => OY - b * u
  parts.push(cg106Txt(380, 16, 'THE INVARIANTS CENSUS — ONE TRIANGLE, TWO FRAMES, ONE AREA (u = 44 px)', 13, c106.ink, 'middle', '700'))
  // old frame (solid red)
  parts.push(cg106Line(80, OY, 700, OY, c106.red, 2.8))
  parts.push(cg106Head(704, OY, 1, 0, c106.red))
  parts.push(cg106Line(OX, 452, OX, 70, c106.red, 2.8))
  parts.push(cg106Head(OX, 66, 0, -1, c106.red))
  parts.push(cg106Txt(714, OY + 5, 'X', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(156, 80, 'Y', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(OX, OY, c106.ink, 4.5))
  parts.push(cg106Txt(140, 418, 'O (0, 0)', 11.5, c106.ink, 'end', '700'))
  // new frame dashed teal through O′(2,3)
  parts.push(cg106Line(110, py(3), 690, py(3), c106.teal, 2.2, '7 5'))
  parts.push(cg106Head(694, py(3), 1, 0, c106.teal))
  parts.push(cg106Line(px(2), 420, px(2), 84, c106.teal, 2.2, '7 5'))
  parts.push(cg106Head(px(2), 80, 0, -1, c106.teal))
  parts.push(cg106Dot(px(2), py(3), c106.teal, 5))
  parts.push(cg106Txt(px(2) + 10, py(3) + 20, 'O′ (2, 3) — the new origin', 11.5, c106.tealInk, 'start', '700'))
  // the old triangle (amber) and the shifted triangle (red) — same shape
  parts.push(cg106Poly([[px(0), py(0)], [px(4), py(0)], [px(0), py(3)]], c106.panel2, 0.75, c106.amber, 2.6))
  parts.push(cg106Poly([[px(2), py(3)], [px(6), py(3)], [px(2), py(6)]], c106.panel, 0.75, c106.red, 2.6))
  // old addresses
  parts.push(cg106Txt(px(4) + 4, py(0) + 20, '(4, 0)', 11, c106.ink, 'middle', '700'))
  parts.push(cg106Txt(px(0) - 10, py(3) - 8, '(0, 3)', 11, c106.ink, 'end', '700'))
  parts.push(cg106Txt(212, 366, 'area = 6', 12, c106.amber, 'middle', '700'))
  // shifted image addresses (new-frame readings)
  parts.push(cg106Txt(px(6) + 4, py(3) + 20, '(4, 0) new', 11, c106.ink, 'middle', '700'))
  parts.push(cg106Txt(px(2) + 10, py(6) - 8, '(0, 3) new', 11, c106.ink, 'start', '700'))
  parts.push(cg106Txt(px(4), py(4) + 40, 'area = 6', 12, c106.red, 'middle', '700'))
  // footnotes
  parts.push(cg106Txt(380, 470, 'the shoelace census reads 6 in both frames — every cross-term the shift adds, a matching cross-term cancels', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, 485, 'distance, midpoint differences, slope, area: SURVIVE — the coordinates and the equation\u2019s constants: change, bookkeeping only', 10.5, c106.tealInk, 'middle'))
  return cg106Svg(760, 496, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — completing the square as a shift: y = x²+4x+5 =    */
/* (x+2)²+1, vertex (−2,1) marked, shifted axes Y = X². u = 24,        */
/* old O = (430, 330)                                                  */
/* ------------------------------------------------------------------ */
const cg106F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 430, OY = 330, u = 24
  const px = (a: number): number => OX + a * u
  const py = (b: number): number => OY - b * u
  parts.push(cg106Txt(380, 16, 'COMPLETING THE SQUARE IS THE SHIFT — y = x² + 4x + 5 → Y = X² (u = 24 px)', 13, c106.ink, 'middle', '700'))
  // old frame (solid red)
  parts.push(cg106Line(250, OY, 620, OY, c106.red, 2.8))
  parts.push(cg106Head(624, OY, 1, 0, c106.red))
  parts.push(cg106Line(OX, 430, OX, 60, c106.red, 2.8))
  parts.push(cg106Head(OX, 56, 0, -1, c106.red))
  parts.push(cg106Txt(634, OY + 5, 'X', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(436, 66, 'Y', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(OX, OY, c106.ink, 4.5))
  parts.push(cg106Txt(418, OY + 20, 'O', 12.5, c106.ink, 'end', '700'))
  for (const k of [-4, -2, 2, 4]) {
    parts.push(cg106Line(px(k), OY - 5, px(k), OY + 5, c106.faint, 1.6))
    parts.push(cg106Txt(px(k), OY + 20, k < 0 ? `−${-k}` : `${k}`, 10.5, c106.ink, 'middle'))
  }
  for (const k of [2, 4, 6, 8, 10]) {
    parts.push(cg106Line(OX - 5, py(k), OX + 5, py(k), c106.faint, 1.6))
    parts.push(cg106Txt(OX - 12, py(k) + 4, k < 0 ? `−${-k}` : `${k}`, 10.5, c106.ink, 'end'))
  }
  // the parabola y = x² + 4x + 5, drawn as one computed path
  let path = ''
  for (let t = -5.3; t <= 1.3001; t += 0.05) {
    const y = t * t + 4 * t + 5
    path += `${path ? 'L' : 'M'} ${(OX + u * t).toFixed(1)} ${(OY - u * y).toFixed(1)} `
  }
  parts.push(`<path d="${path}" fill="none" stroke="${c106.red}" stroke-width="3"/>`)
  // shifted frame (dashed teal) through the vertex (−2, 1)
  parts.push(cg106Line(270, py(1), 600, py(1), c106.teal, 2.2, '7 5'))
  parts.push(cg106Head(604, py(1), 1, 0, c106.teal))
  parts.push(cg106Line(px(-2), 420, px(-2), 80, c106.teal, 2.2, '7 5'))
  parts.push(cg106Head(px(-2), 76, 0, -1, c106.teal))
  // vertex + y-intercept
  parts.push(cg106Dot(px(-2), py(1), c106.rose, 5.5))
  parts.push(cg106Txt(px(-2) + 60, py(1) - 17, 'vertex (−2, 1) — the new origin', 12, c106.tealInk, 'start', '700'))
  parts.push(cg106Dot(px(0), py(5), c106.orange, 4.5))
  parts.push(cg106Txt(px(0) + 10, py(5) - 6, '(0, 5)', 11, c106.ink, 'start', '700'))
  // the two descriptions
  parts.push(cg106Txt(474, 104, 'y = x² + 4x + 5', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(474, 124, '  = (x + 2)² + 1', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(474, 144, 'new: Y = X² — the parent parabola', 12.5, c106.amber, 'start', '700'))
  // footnotes
  parts.push(cg106Txt(380, 452, 'half of 4 is 2: x² + 4x + 5 = (x + 2)² + 1 — the square completed; set X = x + 2, Y = y − 1 and the equation reads Y = X²', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, 467, 'the vertex (−2, 1) is the point where X = 0, Y = 0 — completing the square re-addresses the parabola at its own natural origin', 10.5, c106.tealInk, 'middle'))
  return cg106Svg(760, 478, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — slope as rise over run on (1,2) → (4,6): run 3,    */
/* rise 4, m = 4/3 = 1.3333333, θ = 53.1301024°. u = 52, O(160,360)    */
/* ------------------------------------------------------------------ */
const cg106F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 160, OY = 360, u = 52
  const px = (a: number): number => OX + a * u
  const py = (b: number): number => OY - b * u
  parts.push(cg106Txt(380, 16, 'SLOPE AS RISE OVER RUN — (1, 2) → (4, 6): m = 4/3 (u = 52 px)', 13, c106.ink, 'middle', '700'))
  // frame
  parts.push(cg106Line(100, OY, 540, OY, c106.red, 2.8))
  parts.push(cg106Head(544, OY, 1, 0, c106.red))
  parts.push(cg106Line(OX, 392, OX, 60, c106.red, 2.8))
  parts.push(cg106Head(OX, 56, 0, -1, c106.red))
  parts.push(cg106Txt(554, OY + 5, 'X', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(166, 64, 'Y', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(OX, OY, c106.ink, 4.5))
  for (const k of [1, 2, 3, 4]) {
    parts.push(cg106Line(px(k), OY - 5, px(k), OY + 5, c106.faint, 1.6))
    parts.push(cg106Txt(px(k), OY + 20, `${k}`, 10.5, c106.ink, 'middle'))
  }
  for (const k of [2, 4, 6]) {
    parts.push(cg106Line(OX - 5, py(k), OX + 5, py(k), c106.faint, 1.6))
    parts.push(cg106Txt(OX - 12, py(k) + 4, `${k}`, 10.5, c106.ink, 'end'))
  }
  // the run-rise legs and the line itself
  parts.push(cg106Line(px(1), py(2), px(4), py(2), c106.teal, 3.2))
  parts.push(cg106Line(px(4), py(2), px(4), py(6), c106.teal, 3.2))
  parts.push(cg106Line(px(1), py(2), px(4), py(6), c106.red, 3))
  parts.push(cg106RA(px(4), py(2), -1, 0, 0, -1, 11, c106.red))
  // labels
  parts.push(cg106Txt((px(1) + px(4)) / 2, py(2) + 20, 'run = x2 − x1 = 3', 11.5, c106.tealInk, 'middle', '700'))
  parts.push(cg106Txt(px(4) + 10, py(4), 'rise = y2 − y1 = 4', 11.5, c106.tealInk, 'start', '700'))
  parts.push(cg106Halo(288, 148, 'm = 4/3 = 1.3333333', 12, c106.ink, 'end', '700'))
  parts.push(cg106Arc(px(1), py(2), 46, 0, -53.1301024, c106.amber, 2))
  parts.push(cg106Txt(248, 218, 'θ = 53.1301024°', 11.5, c106.amber, 'start', '700'))
  // point labels
  parts.push(cg106Txt(px(1) - 8, py(2) + 18, '(1, 2)', 11.5, c106.ink, 'end', '700'))
  parts.push(cg106Txt(px(4) + 8, py(6) - 2, '(4, 6)', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(px(4) + 8, py(2) + 16, '(4, 2)', 11, c106.tealInk, 'start', '700'))
  // footnotes
  parts.push(cg106Txt(380, 414, 'm = tan θ = rise/run = 4/3 = 1.3333333 — the right triangle the two addresses build; θ = atan2(4, 3) = 53.1301024°', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, 429, 'any other pair of points on the line builds a similar triangle — the ratio, and so the slope, belongs to the line itself', 10.5, c106.tealInk, 'middle'))
  return cg106Svg(760, 440, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the inclination quadrant map: 45° vs 135°, with    */
/* the (−3,−3) and (3,−3) opposite walks dashed — the line reads,      */
/* not the walk. O = (380, 250)                                        */
/* ------------------------------------------------------------------ */
const cg106F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 380, OY = 250, L = 120.2 // 170 * cos45°
  parts.push(cg106Txt(380, 16, 'THE INCLINATION QUADRANT MAP — THE LINE\u2019S ANGLE, NOT THE WALK\u2019S', 13, c106.ink, 'middle', '700'))
  // frame
  parts.push(cg106Line(100, OY, 690, OY, c106.red, 2.8))
  parts.push(cg106Head(694, OY, 1, 0, c106.red))
  parts.push(cg106Line(OX, 420, OX, 60, c106.red, 2.8))
  parts.push(cg106Head(OX, 56, 0, -1, c106.red))
  parts.push(cg106Txt(704, OY + 5, 'X', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(386, 66, 'Y', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(OX, OY, c106.ink, 4.5))
  parts.push(cg106Txt(368, OY + 20, 'O', 12.5, c106.ink, 'end', '700'))
  // the two full lines (faint) and their directed rays
  parts.push(cg106Line(266, OY + 114, 494, OY - 114, c106.faint, 1.8, '6 5'))
  parts.push(cg106Line(266, OY - 114, 494, OY + 114, c106.faint, 1.8, '6 5'))
  parts.push(cg106Arrow(OX, OY, OX + L, OY - L, c106.red, 3))          // 45° direction
  parts.push(cg106Arrow(OX, OY, OX - L, OY - L, c106.orange, 3))      // 135° direction
  parts.push(cg106Arrow(OX, OY, OX - L, OY + L, c106.amber, 2.6, '7 5')) // the (−3, −3) walk
  parts.push(cg106Arrow(OX, OY, OX + L, OY + L, c106.rose, 2.6, '7 5'))  // the (3, −3) walk
  // inclination arcs
  parts.push(cg106Arc(OX, OY, 64, 0, -45, c106.amber, 2, true))
  parts.push(cg106Txt(474, 231, '45°', 12, c106.amber, 'start', '700'))
  parts.push(cg106Arc(OX, OY, 88, 0, -135, c106.orange, 2, true))
  parts.push(cg106Txt(420, 164, '135°', 12, c106.orange, 'start', '700'))
  // direction labels
  parts.push(cg106Txt(506, 110, '(0, 0) → (3, 3): slope 1, θ = 45°', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(254, 110, 'direction (0, 0) → (−3, 3): slope −1, θ = 135°', 11.5, c106.ink, 'end', '700'))
  parts.push(cg106Txt(254, 388, 'the (−3, −3) walk — into quadrant III', 11.5, c106.ink, 'end', '700'))
  parts.push(cg106Txt(254, 406, 'SLOPE still 1 · INCLINATION still 45°', 11.5, c106.amber, 'end', '700'))
  parts.push(cg106Txt(506, 388, 'the (3, −3) walk reads 135° too', 11.5, c106.ink, 'start', '700'))
  // quadrant tags
  parts.push(cg106Txt(560, 200, 'Q I', 11, c106.ink, 'middle', '700'))
  parts.push(cg106Txt(200, 200, 'Q II', 11, c106.ink, 'middle', '700'))
  parts.push(cg106Txt(200, 330, 'Q III', 11, c106.ink, 'middle', '700'))
  parts.push(cg106Txt(560, 330, 'Q IV', 11, c106.ink, 'middle', '700'))
  // footnotes
  parts.push(cg106Txt(380, 450, 'inclination belongs to the LINE: the (−3, −3) walk points into quadrant III, yet its line leans at 45° and its slope is 1', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, 465, 'θ lives in [0°, 180°) and tan θ = slope: 45° ↔ 1 and 135° ↔ −1 — one line, one inclination, opposite walks sharing it', 10.5, c106.tealInk, 'middle'))
  return cg106Svg(760, 476, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the angle between two lines: m1 = 1/2 (amber) and  */
/* m2 = 2 (red), θ = 36.8698976° marked. u = 34, O = (200, 360)        */
/* ------------------------------------------------------------------ */
const cg106F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 200, OY = 360
  parts.push(cg106Txt(380, 16, 'THE ANGLE BETWEEN TWO LINES — m1 = 1/2 AND m2 = 2: θ = 36.8698976° (u = 34 px)', 13, c106.ink, 'middle', '700'))
  // frame
  parts.push(cg106Line(120, OY, 690, OY, c106.red, 2.8))
  parts.push(cg106Head(694, OY, 1, 0, c106.red))
  parts.push(cg106Line(OX, 378, OX, 60, c106.red, 2.8))
  parts.push(cg106Head(OX, 56, 0, -1, c106.red))
  parts.push(cg106Txt(704, OY + 5, 'X', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(206, 66, 'Y', 12.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(OX, OY, c106.ink, 4.5))
  parts.push(cg106Txt(188, OY + 20, 'O', 12.5, c106.ink, 'end', '700'))
  // the two lines through O
  parts.push(cg106Arrow(OX, OY, 642, 139, c106.amber, 3))   // m = 1/2
  parts.push(cg106Arrow(OX, OY, 356, 47, c106.red, 3))     // m = 2
  // inclination arcs and the angle between
  parts.push(cg106Arc(OX, OY, 56, 0, -26.5650512, c106.amber, 1.8))
  parts.push(cg106Arc(OX, OY, 78, 0, -63.4349488, c106.orange, 1.8))
  parts.push(cg106Arc(OX, OY, 44, -26.5650512, -63.4349488, c106.rose, 2.6))
  parts.push(cg106Halo(281, 340, '26.5650512°', 10.5, c106.amber, 'start', '700'))
  parts.push(cg106Halo(293, 305, '63.4349488°', 10.5, c106.orange, 'start', '700'))
  parts.push(cg106Txt(306, 254, 'θ = 36.8698976°', 12, c106.rose, 'start', '700'))
  // line labels at their far ends
  parts.push(cg106Txt(648, 136, 'm1 = 1/2', 12, c106.amber, 'start', '700'))
  parts.push(cg106Txt(648, 152, 'θ1 = 26.5650512°', 11, c106.ink, 'start', '700'))
  parts.push(cg106Txt(364, 42, 'm2 = 2', 12, c106.red, 'start', '700'))
  parts.push(cg106Txt(364, 58, 'θ2 = 63.4349488°', 11, c106.ink, 'start', '700'))
  // footnotes
  parts.push(cg106Txt(380, 398, 'tan θ = |(m2 − m1)/(1 + m1·m2)| = |(2 − 0.5)/(1 + 0.5·2)| = 0.75 → θ = 36.8698976°', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, 413, 'check by inclinations: 63.4349488° − 26.5650512° = 36.8698976° — the machine and the direct read agree', 10.5, c106.tealInk, 'middle'))
  return cg106Svg(760, 424, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the chapter machine map: six badge stations,       */
/* serpentine flow, badge law honoured (r = 17 disc, 11.5 dark digit,  */
/* colour on the ring)                                                 */
/* ------------------------------------------------------------------ */
const cg106F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  const r1 = 120, r2 = 240
  parts.push(cg106Txt(380, 18, 'THE CHAPTER IN ONE MACHINE MAP — SIX LESSONS, ONE INSTRUMENT', 13, c106.ink, 'middle', '700'))
  // highlight halo behind station 6
  parts.push(`<circle cx="130" cy="${r2}" r="26" fill="${c106.panel}" fill-opacity="0.9"/>`)
  // flow arrows: 1.1 → 1.2 → 1.3, drop, 1.4 → 1.5 → 1.6 (right to left)
  parts.push(cg106Arrow(149, r1, 361, r1, c106.orange, 2.4))
  parts.push(cg106Arrow(399, r1, 611, r1, c106.orange, 2.4))
  parts.push(cg106Arrow(630, r1 + 19, 630, r2 - 19, c106.orange, 2.4))
  parts.push(cg106Arrow(611, r2, 399, r2, c106.orange, 2.4))
  parts.push(cg106Arrow(361, r2, 149, r2, c106.orange, 2.4))
  // the six badges
  parts.push(cg106Badge(130, r1, '1.1', c106.teal))
  parts.push(cg106Badge(380, r1, '1.2', c106.amber))
  parts.push(cg106Badge(630, r1, '1.3', c106.rose))
  parts.push(cg106Badge(630, r2, '1.4', c106.orange))
  parts.push(cg106Badge(380, r2, '1.5', c106.red))
  parts.push(cg106Badge(130, r2, '1.6', c106.ink))
  // station names
  parts.push(cg106Txt(130, r1 + 38, '1.1 — THE FRAME', 11.5, c106.ink, 'middle', '700'))
  parts.push(cg106Txt(130, r1 + 53, 'axes, quadrants, addresses', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, r1 + 38, '1.2 — THE METRIC', 11.5, c106.ink, 'middle', '700'))
  parts.push(cg106Txt(380, r1 + 53, 'distance, section, area', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(630, r1 + 38, '1.3 — THE CENTRES', 11.5, c106.ink, 'middle', '700'))
  parts.push(cg106Txt(630, r1 + 53, 'centroid, circumcentre, incentre', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(630, r2 + 38, '1.4 — THE POLAR WHEEL', 11.5, c106.ink, 'middle', '700'))
  parts.push(cg106Txt(630, r2 + 53, 'r and θ: two ways to say one point', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, r2 + 38, '1.5 — THE LOCUS MACHINE', 11.5, c106.ink, 'middle', '700'))
  parts.push(cg106Txt(380, r2 + 53, 'a condition becomes an equation', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(130, r2 + 38, '1.6 — SHIFT + SLOPE', 11.5, c106.ink, 'middle', '700'))
  parts.push(cg106Txt(130, r2 + 53, 'move the frame, read the line', 10.5, c106.tealInk, 'middle'))
  // footnotes
  parts.push(cg106Txt(380, 320, 'frame → metric → centres → polar → locus → shift + slope: each lesson inherits the previous machine and adds one moving part', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, 335, 'the handoff: chapter 2, Straight Lines — the slope m stops being a reading and becomes the equation\u2019s business, y = mx + c', 10.5, c106.tealInk, 'middle'))
  return cg106Svg(760, 348, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the shift machine drawn for exercise L1-1:     */
/* P(7,10) → (5,7), Q(3,6) → (1,3), d = sqrt(32) both frames.          */
/* u = 30, O = (110, 370)                                              */
/* ------------------------------------------------------------------ */
const cg106S1 = (): string => {
  const parts: string[] = []
  const OX = 110, OY = 370, u = 30
  const px = (a: number): number => OX + a * u
  const py = (b: number): number => OY - b * u
  parts.push(cg106Txt(380, 16, 'S1 — THE SHIFT MACHINE AT (h, k) = (2, 3) (u = 30 px)', 13, c106.ink, 'middle', '700'))
  // old frame
  parts.push(cg106Line(60, OY, 600, OY, c106.red, 2.6))
  parts.push(cg106Head(604, OY, 1, 0, c106.red))
  parts.push(cg106Line(OX, 392, OX, 44, c106.red, 2.6))
  parts.push(cg106Head(OX, 40, 0, -1, c106.red))
  parts.push(cg106Txt(614, OY + 5, 'X', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(116, 50, 'Y', 11.5, c106.ink, 'start', '700'))
  // new frame (dashed teal)
  parts.push(cg106Line(60, py(3), 650, py(3), c106.teal, 2, '7 5'))
  parts.push(cg106Head(654, py(3), 1, 0, c106.teal))
  parts.push(cg106Line(px(2), 372, px(2), 54, c106.teal, 2, '7 5'))
  parts.push(cg106Head(px(2), 50, 0, -1, c106.teal))
  parts.push(cg106Dot(px(2), py(3), c106.teal, 4.5))
  parts.push(cg106Txt(px(2) + 8, py(3) + 18, 'O′ (2, 3) — new origin', 11, c106.tealInk, 'start', '700'))
  // P and Q with their drops to the new axes
  parts.push(cg106Line(px(7), py(10), px(7), py(3), c106.teal, 1.8, '5 4'))
  parts.push(cg106Line(px(7), py(10), px(2), py(10), c106.teal, 1.8, '5 4'))
  parts.push(cg106Line(px(3), py(6), px(3), py(3), c106.teal, 1.8, '5 4'))
  parts.push(cg106Line(px(3), py(6), px(2), py(6), c106.teal, 1.8, '5 4'))
  parts.push(cg106RA(px(7), py(3), -1, 0, 0, -1, 8, c106.red))
  // the distance segment
  parts.push(cg106Line(px(7), py(10), px(3), py(6), c106.red, 2.6))
  parts.push(cg106Halo(268, 124, 'd = sqrt(32) = 5.6568542 — same both frames', 11, c106.ink, 'start', '700'))
  // points + labels
  parts.push(cg106Dot(px(7), py(10), c106.rose, 5.5))
  parts.push(cg106Txt(px(7) + 10, py(10) - 6, 'P (7, 10) → (5, 7)', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(px(7) + 8, py(3) - 10, 'X = 5', 11, c106.tealInk, 'start', '700'))
  parts.push(cg106Txt(px(2) + 64, py(10) - 8, 'Y = 7', 11, c106.tealInk, 'middle', '700'))
  parts.push(cg106Dot(px(3), py(6), c106.orange, 5))
  parts.push(cg106Txt(px(3) + 9, py(6) - 6, 'Q (3, 6) → (1, 3)', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(px(3) + 8, py(3) - 10, 'X = 1', 11, c106.tealInk, 'start', '700'))
  parts.push(cg106Dot(OX, OY, c106.ink, 4))
  parts.push(cg106Txt(OX + 8, OY + 18, 'O (0, 0) → (−2, −3)', 11, c106.ink, 'start', '700'))
  // footnote
  parts.push(cg106Txt(380, 412, 'X = x − 2, Y = y − 3 forward; x = X + 2, y = Y + 3 back — and d(P, Q) = sqrt(32) = 5.6568542 from either pair of addresses', 10.5, c106.ink, 'middle'))
  return cg106Svg(760, 424, 'The shift machine drawn: P(7, 10) re-addressed to (5, 7) and Q(3, 6) to (1, 3) under the new origin (2, 3), with the invariant distance labelled', 'Old red axes and dashed teal new axes on one plane: the new origin O′ sits at (2, 3); P and Q carry both addresses with dashed drops to the new axes reading X = 5, Y = 7 and X = 1, Y = 3; the red segment PQ carries the label d = sqrt(32) = 5.6568542, the same in both frames.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — rise over run triangle for exercise L4-1:      */
/* (1,2) → (4,6), m = 4/3, θ = 53.1301024°. u = 44, O = (150, 300)     */
/* ------------------------------------------------------------------ */
const cg106S2 = (): string => {
  const parts: string[] = []
  const OX = 150, OY = 300, u = 44
  const px = (a: number): number => OX + a * u
  const py = (b: number): number => OY - b * u
  parts.push(cg106Txt(380, 16, 'S2 — RISE OVER RUN ON (1, 2) → (4, 6) (u = 44 px)', 13, c106.ink, 'middle', '700'))
  // frame
  parts.push(cg106Line(90, OY, 490, OY, c106.red, 2.6))
  parts.push(cg106Head(494, OY, 1, 0, c106.red))
  parts.push(cg106Line(OX, 330, OX, 26, c106.red, 2.6))
  parts.push(cg106Head(OX, 22, 0, -1, c106.red))
  parts.push(cg106Txt(504, OY + 5, 'X', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(156, 32, 'Y', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(OX, OY, c106.ink, 4))
  // the triangle
  parts.push(cg106Line(px(1), py(2), px(4), py(2), c106.teal, 3))
  parts.push(cg106Line(px(4), py(2), px(4), py(6), c106.teal, 3))
  parts.push(cg106Line(px(1), py(2), px(4), py(6), c106.red, 3))
  parts.push(cg106RA(px(4), py(2), -1, 0, 0, -1, 10, c106.red))
  parts.push(cg106Txt((px(1) + px(4)) / 2, py(2) + 18, 'run = 3', 11.5, c106.tealInk, 'middle', '700'))
  parts.push(cg106Txt(px(4) + 9, py(4), 'rise = 4', 11.5, c106.tealInk, 'start', '700'))
  parts.push(cg106Halo(266, 106, 'm = 4/3 = 1.3333333', 12, c106.ink, 'end', '700'))
  parts.push(cg106Arc(px(1), py(2), 36, 0, -53.1301024, c106.amber, 2))
  parts.push(cg106Halo(226, 180, 'θ = 53.1301024°', 11, c106.amber, 'start', '700'))
  // point labels
  parts.push(cg106Txt(px(1) - 8, py(2) + 16, '(1, 2)', 11, c106.ink, 'end', '700'))
  parts.push(cg106Txt(px(4) + 8, py(6) - 4, '(4, 6)', 11, c106.ink, 'start', '700'))
  parts.push(cg106Txt(px(4) + 8, py(2) + 14, '(4, 2)', 10.5, c106.tealInk, 'start', '700'))
  // footnote
  parts.push(cg106Txt(380, 352, 'm = rise/run = 4/3 = 1.3333333; θ = atan2(4, 3) = 53.1301024° — the steepness read straight from two addresses', 10.5, c106.ink, 'middle'))
  return cg106Svg(760, 364, 'The rise-over-run triangle on (1, 2) to (4, 6): run 3, rise 4, slope 4/3 = 1.3333333 and inclination 53.1301024° marked', 'Red axes with a teal run leg of 3 from (1, 2) to (4, 2), a teal rise leg of 4 up to (4, 6), the red line between the two points labelled m = 4/3 = 1.3333333, an amber arc at (1, 2) marked θ = 53.1301024°, and a right angle at (4, 2).', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the perpendicular witness for exercise L4-3:   */
/* slopes 4/3 and −3/4 through the origin, right angle marked          */
/* ------------------------------------------------------------------ */
const cg106S3 = (): string => {
  const parts: string[] = []
  const OX = 300, OY = 280
  parts.push(cg106Txt(380, 16, 'S3 — THE PERPENDICULAR WITNESS: 4/3 AND −3/4', 13, c106.ink, 'middle', '700'))
  // frame
  parts.push(cg106Line(160, OY, 600, OY, c106.red, 2.6))
  parts.push(cg106Head(604, OY, 1, 0, c106.red))
  parts.push(cg106Line(OX, 390, OX, 60, c106.red, 2.6))
  parts.push(cg106Head(OX, 56, 0, -1, c106.red))
  parts.push(cg106Txt(614, OY + 5, 'X', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(306, 66, 'Y', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(OX, OY, c106.ink, 4.5))
  parts.push(cg106Txt(288, OY + 20, 'O', 11.5, c106.ink, 'end', '700'))
  // the two perpendicular lines through O
  parts.push(cg106Arrow(216, 392, 390, 160, c106.red, 3))    // m = 4/3
  parts.push(cg106Arrow(180, 190, 452, 394, c106.orange, 3)) // m = −3/4
  parts.push(cg106RA(OX, OY, 0.6, -0.8, 0.8, 0.6, 14, c106.red))
  // labels
  parts.push(cg106Txt(398, 152, 'm1 = 4/3', 12, c106.red, 'start', '700'))
  parts.push(cg106Txt(462, 390, 'm2 = −3/4', 12, c106.orange, 'start', '700'))
  parts.push(cg106Txt(346, 272, '90°', 12, c106.red, 'start', '700'))
  parts.push(cg106Txt(480, 120, '1 + m1·m2 = 1 + (4/3)·(−3/4) = 0', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(480, 140, 'm1·m2 = −1 — negative reciprocals', 11.5, c106.amber, 'start', '700'))
  // footnotes
  parts.push(cg106Txt(380, 416, 'the product condition catches the right angle: 1 + (4/3)(−3/4) = 0 → θ = 90° — no protractor was needed', 10.5, c106.ink, 'middle'))
  parts.push(cg106Txt(380, 431, 'either slope is the negative reciprocal of the other: −3/4 = −1/(4/3), and the product m1·m2 = −1 seals it', 10.5, c106.tealInk, 'middle'))
  return cg106Svg(760, 444, 'The perpendicular witness: the line of slope 4/3 and the line of slope −3/4 crossing at the origin with the right angle marked', 'Red axes; a red line climbing at slope 4/3 labelled m1 = 4/3 and an orange line falling at slope −3/4 labelled m2 = −3/4, meeting at the origin where a red right-angle square sits; annotations state 1 + m1·m2 = 0 and m1·m2 = −1 — negative reciprocals.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — collinearity by equal slopes for L3-2:         */
/* (2,3), (1,1), (−1,−3) on one line, slope 2 both ways.               */
/* u = 40, O = (280, 260)                                              */
/* ------------------------------------------------------------------ */
const cg106S4 = (): string => {
  const parts: string[] = []
  const OX = 280, OY = 260, u = 40
  const px = (a: number): number => OX + a * u
  const py = (b: number): number => OY - b * u
  parts.push(cg106Txt(380, 16, 'S4 — COLLINEARITY BY EQUAL SLOPES: (2, 3), (1, 1), (−1, −3) (u = 40 px)', 13, c106.ink, 'middle', '700'))
  // frame
  parts.push(cg106Line(120, OY, 680, OY, c106.red, 2.6))
  parts.push(cg106Head(684, OY, 1, 0, c106.red))
  parts.push(cg106Line(OX, 440, OX, 50, c106.red, 2.6))
  parts.push(cg106Head(OX, 46, 0, -1, c106.red))
  parts.push(cg106Txt(694, OY + 5, 'X', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(286, 56, 'Y', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(OX, OY, c106.ink, 4))
  // the one line through all three points
  parts.push(cg106Arrow(200, py(-4), 400, py(6), c106.red, 3))
  // the rise-run legs from (1, 1) to (−1, −3)
  parts.push(cg106Line(px(1), py(1), px(-1), py(1), c106.teal, 2.4, '6 4'))
  parts.push(cg106Line(px(-1), py(1), px(-1), py(-3), c106.teal, 2.4, '6 4'))
  parts.push(cg106Txt((px(1) + px(-1)) / 2, py(1) - 8, 'run = 2', 11, c106.tealInk, 'middle', '700'))
  parts.push(cg106Txt(px(-1) - 9, py(-1), 'rise = 4', 11, c106.tealInk, 'end', '700'))
  // the three witnesses
  parts.push(cg106Dot(px(2), py(3), c106.rose, 5.5))
  parts.push(cg106Txt(px(2) + 9, py(3) - 6, '(2, 3)', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(px(1), py(1), c106.rose, 5.5))
  parts.push(cg106Txt(px(1) + 9, py(1) + 16, '(1, 1)', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Dot(px(-1), py(-3), c106.rose, 5.5))
  parts.push(cg106Txt(px(-1) - 9, py(-3) + 18, '(−1, −3)', 11.5, c106.ink, 'end', '700'))
  // the slope readings
  parts.push(cg106Txt(470, 200, 'slope (3 − 1)/(2 − 1) = 2', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(470, 220, 'slope (1 + 3)/(1 + 1) = 2', 11.5, c106.ink, 'start', '700'))
  parts.push(cg106Txt(470, 240, 'equal slopes → ONE line', 11.5, c106.amber, 'start', '700'))
  parts.push(cg106Arc(OX, OY, 70, 0, -63.4349488, c106.amber, 2))
  parts.push(cg106Txt(356, 210, 'θ = 63.4349488°', 11, c106.amber, 'start', '700'))
  // footnote
  parts.push(cg106Txt(380, 462, 'two slopes, both 2: the three addresses sit on ONE line of inclination 63.4349488° — collinearity is a slope question, no plotting needed', 10.5, c106.ink, 'middle'))
  return cg106Svg(760, 474, 'Collinearity by equal slopes: the three addresses (2, 3), (1, 1) and (−1, −3) on one line of slope 2 and inclination 63.4349488°', 'Red axes with a single red line through three rose dots labelled (2, 3), (1, 1) and (−1, −3); dashed teal run and rise legs of 2 and 4 connect (1, 1) to (−1, −3); annotations give both slope readings as 2 and equal slopes meaning one line, with the inclination arc at the origin marked 63.4349488°.', parts)
}

export const lessonCg101: Lesson = {
  id: 'cg-axes-quadrants-and-the-address-of-a-point',
  number: '1.1',
  title: 'Axes, Quadrants and the Address of a Point',
  concepts: ['rectangular coordinate system', 'x-axis and y-axis', 'origin', 'ordered pair', 'abscissa and ordinate', 'quadrant signs', 'reflection in the axes'],
  objectives: [
    'Construct the rectangular coordinate system from first principles: the two fixed perpendicular number lines X′OX and Y′OY, the origin O, the perpendicular drops that read OM = x and MP = y, and the honest comparison with oblique frames that shows why perpendicular axes are the ones worth trusting',
    'Run the quadrant sign census: name the four quadrants counterclockwise with their sign passports (+, +), (−, +), (−, −) and (+, −), decide quadrant membership from signs alone, and apply the zero-address law that sends (0, 4), (−7, 0) and (0, 0) to the axes — no quadrant',
    'Compute the distances the frame can read: the axis distances |x| and |y| via the perpendicular drops (witness (−3, 5): distances 3 and 5), and the origin distance OP proved by Pythagoras at the drop foot and certified on the pinned 5-12-13 witness (−5, −12) → 13',
    'Operate the frame\u2019s reflection machines — flip the ordinate in the x-axis, flip the abscissa in the y-axis, swap the pair in y = x — verifying each machine on the witness trio of (−3, 5): (−3, −5), (3, 5) and (5, −3)',
    'Translate points componentwise by the machine (x, y) + (h, k) = (x + h, y + k), check the pinned slide (2, 3) + 4 right + 2 down = (6, 1) together with its exact reversal, and read the frame as the first coordinate machine',
    'Plot with discipline and audit the one-to-one census: the five-step plotting routine, the distinct-pairs-never-collide guarantee, the honest 1637 history told exactly once, and the school register where these same conventions are examined',
  ],
  prerequisites: ['geo-the-doorstep-figures-acquire-addresses', 'al-the-coordinate-plane-and-linear-graphs'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the doorstep handoff                               */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A geometry book closed its run on a doorstep, and this one opens by walking through it. Geometry 12.3 — The Doorstep: Figures Acquire Addresses — handed every figure in the plane a pair of numbers and proved the machinery that makes the handover lawful: distances read off addresses, midpoints splitting segments, the shoelace census measuring regions, the circle taking an equation. That lesson PROVED the address machine; this chapter OWNS it. From here the address stops being a convenience at the end of a geometry book and becomes the primary object of study: the whole of this book — distance, section, area, the centres of a triangle, polar coordinates, loci, shifts of origin — will be conducted in the currency of ordered pairs. Elementary Algebra\u2019s own lesson, The Coordinate Plane and Linear Graphs, already drew straight lines on this same plane, and nothing from it will be re-taught here. What this first lesson does is slower and deeper: it installs the frame itself, certifies that the frame\u2019s dictionary is perfect, and then begins to USE the frame as a machine. Every number that follows was computed by the chapter\u2019s pin engine before a word of this prose existed — the figures are drawn from the arithmetic, never the other way round.',
    },
    {
      kind: 'para',
      text: 'The plan is four moves. First, the full formal ground: the rectangular (or Cartesian) coordinate system — two fixed perpendicular number lines, the origin, the perpendicular drops, the ordered pair, and the honest comparison with oblique frames that shows why perpendicularity is not a stylistic choice. Second, the quadrant census: the four sign regions, the sign passport that assigns every address to a quadrant or to an axis, and the distances the frame can read — from the axes and from the origin, where the pinned 5-12-13 witness does its work. Third, the symmetries of the frame: reflections in the two axes and in the diagonal, and translations — the first genuine coordinate machines, arithmetic that moves points. Fourth, the practice: plotting with discipline, the one-to-one audit in the field, the 1637 history told exactly once, and the school register. By the end of the lesson the frame will have stopped being a picture and become an instrument — and the next lesson will point that instrument at distance, section and area.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE FOLD — the rectangular (or Cartesian) coordinate system  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Rectangular (or Cartesian) Coordinate System' },
    {
      kind: 'para',
      text: 'Install the frame in the classical way. In a plane, draw two fixed lines X′OX and Y′OY meeting at the point O, and make them PERPENDICULAR — ninety degrees between them, on both sides of both lines. The line X′OX is called the x-axis; the line Y′OY is called the y-axis; together they are the axes of coordinates. Each is a NUMBER LINE, not merely a line: on X′OX the distances from O are counted positive to the right (the arm OX) and negative to the left (the arm X′O); on Y′OY positive upward (the arm OY) and negative downward (the arm Y′O). The two scales share the same unit, and the unit is agreed in advance — the frame is a measuring instrument, and an instrument without a fixed unit measures nothing. The point O where the axes meet is the origin: the zero of both scales at once, and the only point of the plane that belongs to both axes. The primes in X′OX and Y′OY mark the negative arms; the notation is old, standard, and every syllabus still speaks it, so this book will use it without apology.',
    },
    {
      kind: 'para',
      text: 'The name deserves one honest paragraph before the formal definition. The system is called RECTANGULAR because the axes meet at right angles — the rectangle is the shape the two axes and the drops build; it is called CARTESIAN after René Descartes, whose La Géométrie of 1637 set mathematics onto the program of doing geometry by algebra. Both names appear on this lesson\u2019s fold; the history gets its own paragraph near the end, where it can be told exactly and told once. What matters now is the machinery the rectangle buys. Because the axes are perpendicular, a point\u2019s coordinates can be read as PERPENDICULAR DISTANCES — and perpendicular distance is the one notion of distance every geometer already trusts, the same notion that measured heights of triangles and radii of circles for two thousand years before anyone drew an axis. The address, in other words, is not a new kind of quantity: it is two old distances, wearing signs.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The rectangular coordinate system',
      text: 'A rectangular (or Cartesian) coordinate system is said to be installed on a plane when two fixed perpendicular number lines X′OX and Y′OY are drawn meeting at the origin O, with a common unit agreed and positive directions fixed — to the right along X′OX, upward along Y′OY. A point P of the plane is then said to have the ordered pair (x, y) as its address if x is the signed distance OM from O to the foot M of the perpendicular drop from P onto X′OX (read along the x-axis), and y is the signed length MP of the drop itself (positive above the x-axis, negative below). Thus, $P = (x, y) \\;\\Longleftrightarrow\\; OM = x \\text{ along } X\'OX \\text{ and } MP = y \\text{ perpendicular to it}$ — Equation (1.1) states the law formally, and Figure F1 draws it at the pinned witness P(4, 3).',
    },
    {
      kind: 'equation',
      latex: '\\text{the address of } P \\text{ is the ordered pair } (x, y) \\;\\Longleftrightarrow\\; OM = x \\ \\text{(along } X\'OX\\text{)}, \\quad MP = y \\ \\text{(the perpendicular drop)} \\tag{1.1}',
      note: 'The addressing law of the rectangular frame: M is the foot of the perpendicular from P to the x-axis, OM is read with its sign along X′OX, and MP is the drop\u2019s signed length. The witness of Figure F1: P(4, 3) gives OM = 4, MP = 3 — and the second drop PN back to Y′OY returns the same 4, the frame cross-checking itself.',
    },
    {
      kind: 'figure',
      caption: 'The address machine, true to scale at 56 pixels per unit: the green axes X′OX and Y′OY meet at the origin O, and the orange point P(4, 3) sits four units along the x-axis and three above it. The teal dashed drops run from P down to the foot M on X′OX (red right angle marked) and across to the foot N on Y′OY; the readings OM = x = 4 and MP = y = 3 are exactly the signed distances the two drops carry. The address is not a picture convention — it is a two-line certificate, each line measured perpendicular to an axis, and the second drop PN = 4 confirms the first.',
      svg: cg101F1(
        'The address machine: the rectangular frame with the point P(4, 3), its perpendicular drops to both axes, and the readings OM = 4 and MP = 3',
        'A green horizontal x-axis and vertical y-axis meeting at the origin O, with unit ticks along the positive arms. An orange point P sits at four units right and three units up; dashed teal lines drop from P to the foot M on the x-axis and to the foot N on the y-axis, each meeting marked with a red right angle. Labels read OM = x = 4, MP = y = 3 and PN = 4, and notes below state that the abscissa is read along the x-axis to the drop foot and the ordinate is the drop\u2019s own length.',
      ),
    },
    {
      kind: 'para',
      text: 'The two entries of the address carry old names, and the names deserve their formal definitions now, because the rest of the book will use them weekly. The abscissa of a point is its signed distance from the y-axis, measured along the x-axis — the x-entry of the address. The ordinate is its signed distance from the x-axis, measured along the perpendicular drop — the y-entry. Abscissa is Latin for cut off: the abscissa is the length cut off along the x-axis up to the drop\u2019s foot. Ordinate comes from the same Latin family as order and ordinal: it descends from linea ordinata applicata — the applied, set-up line — the segment the medieval geometers raised at the foot, in an orderly direction. Both words were fixed in their modern roles in the eighteenth century, and both mean exactly what the drops measure. Note the grammar and keep it for life: abscissa FIRST, ordinate SECOND, always. The pair is ordered, and the order is the law — the warning box below prices the mistake.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Abscissa and ordinate',
      text: 'A point P with address (x, y) is said to have abscissa x and ordinate y if M is the foot of the perpendicular from P on X′OX and N is the foot on Y′OY, with x the signed length OM along the x-axis and y the signed length MP along the perpendicular. Thus, $x = OM \\text{ (signed along } X\'OX\\text{)}$ and $y = MP \\text{ (signed along the drop)}$ — the pair is always written abscissa first, ordinate second, and the signs come from the arms: rightward and upward positive, leftward and downward negative.',
    },
    {
      kind: 'para',
      text: 'Now the census that makes the whole dictionary lawful: every ordered pair names exactly one point, and every point carries exactly one address. The claim sounds obvious and is worth proving carefully, because everything downstream — every graph, every locus, every transformation — spends this fact by the handful. The engine pins it from the small side too: the four unit stations (1, 0), (0, 1), (−1, 0) and (0, −1) are four DISTINCT pairs, and the census guarantees they are four distinct points — one on each arm of the frame, no two coinciding. Twelve distinct pairs would give twelve distinct points; a million pairs, a million points; the correspondence never forks and never merges. The derivation below runs the census properly, and it is short because the frame is honest: all the work was done in advance by the uniqueness of the perpendicular foot.',
    },
    {
      kind: 'derivation',
      title: 'The one-to-one census, proved at the drops',
      statement: 'Claim: in a rectangular frame the correspondence between the points of the plane and the ordered pairs of real numbers is one-to-one — distinct pairs name distinct points, and no point carries two different addresses.',
      steps: [
        {
          label: 'Addressing is well-defined',
          formula: 'P \\longmapsto (x, y), \\qquad x = OM \\text{ signed}, \\quad y = MP \\text{ signed}',
          explanation: 'Given a point P, the drop to X′OX has a unique foot M — the perpendicular from a point to a line is unique — and the foot\u2019s signed position along the axis is a single number x; the drop\u2019s signed length is a single number y. One point, one pair: the forward arrow of the dictionary never forks.',
        },
        {
          label: 'Equal pairs force equal points',
          formula: 'x_1 = x_2 \\text{ and } y_1 = y_2 \\;\\Rightarrow\\; M_1 = M_2 \\text{ and } MP_1 = MP_2 \\;\\Rightarrow\\; P_1 = P_2',
          explanation: 'Equal abscissas put the two feet at the same signed position on the axis, hence at the same point M. Equal ordinates make the two drops the same length, and both drops stand perpendicular at the same foot on the same side of the axis — so the two points coincide. The pair determines the point.',
        },
        {
          label: 'Equal points force equal pairs',
          formula: 'P_1 = P_2 \\;\\Rightarrow\\; OM_1 = OM_2 \\text{ and } MP_1 = MP_2 \\;\\Rightarrow\\; (x_1, y_1) = (x_2, y_2)',
          explanation: 'The same point has the same foot and the same height — there is nothing else to read off. The point determines the pair; the census now closes in both directions, and no point can smuggle a second address.',
        },
        {
          label: 'The engine\u2019s station census',
          formula: '(1, 0), \\ (0, 1), \\ (-1, 0), \\ (0, -1) \\;\\text{ — four distinct pairs, four distinct points}',
          explanation: 'The four unit stations pass the census at the engine\u2019s small witness: their pairs are pairwise distinct (the distinct-set check returns exactly 4), and by the two steps above their points are pairwise distinct — one on each arm of the frame, none repeated. The same argument scales to any set of pairwise-distinct pairs, which is exactly the guarantee plotting will spend.',
        },
      ],
      result: 'The dictionary point ↔ ordered pair is perfect in both directions: a genuine one-to-one correspondence. Every graph this book will ever draw and every locus it will ever chase leans on this census — and the census itself rests on nothing deeper than the uniqueness of the perpendicular foot, which is precisely why the axes must be straight, fixed, and (as Figure F7 is about to show) perpendicular.',
    },
    {
      kind: 'para',
      text: 'The word RECTANGULAR in the definition is doing real work, and the honest way to see how much is to draw the alternative. Axes need not be perpendicular: an oblique frame leans its second axis off the vertical and still addresses every point of the plane — the construction simply stops being the perpendicular drop. Figure F7 carries one point through both frames. In the rectangular frame the address is the clean (4, 3), each entry a perpendicular distance the eye can check. In the oblique frame whose second axis leans 30 degrees off the vertical, the SAME point carries the address (2.2679492, 3.4641016): the entries are no longer distances in any sense the eye trusts, and the construction must walk a slanted path — b·cos30° = 3 forces b = 3.4641016 units along the leaning axis, and then a = 4 − b·sin30° = 2.2679492 units along the shared x-axis. Both frames are legal; they are not equal. The oblique frame destroys two gifts at once: coordinates stop meaning perpendicular distances, and signs stop meaning direction — an L5 exercise below meets a point sitting visibly to the right of the leaning axis while carrying a NEGATIVE abscissa. Rectangularity is not a convention we tolerate; it is the choice that keeps the address a certificate.',
    },
    {
      kind: 'figure',
      caption: 'Rectangular versus oblique, true to scale at 52 pixels per unit. The green rectangular frame addresses the orange point as (4, 3) by perpendicular drops, right angles marked. The dashed orange oblique frame shares the x-axis but leans its second axis 30 degrees; the same point now demands the construction a = 2.2679492 along the x-axis and b = 3.4641016 along the leaning axis — both values computed from b·cos30° = 3 and a + b·sin30° = 4, both visibly uglier than the rectangular reading, and neither one a distance. The perpendicular frame is the one whose address is worth trusting, and the lesson keeps it.',
      svg: cg101F7(
        'Rectangular versus oblique axes: the same point P addressed as (4, 3) by perpendicular drops in the rectangular frame and by the slanted construction (2.2679492, 3.4641016) in an oblique frame leaning 30 degrees',
        'A green rectangular frame and a dashed orange oblique frame sharing the x-axis, with the second oblique axis leaning 30 degrees. The orange point P sits at four units right and three up. Teal dashed perpendicular drops give the rectangular reading OM = 4 and MP = 3 with right angles marked; dashed orange construction lines run along the x-axis for 2.2679492 units and along the leaning axis for 3.4641016 units to reach the same point, with the angle arc of 30 degrees marked at the origin and the arithmetic stated beneath.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The order is the law — (2, 3) and (3, 2) are different points',
      text: 'The commonest error of the first week, priced here once: swapping the entries. The pair is ORDERED — abscissa first, ordinate second — and the census makes the swap visible: (2, 3) and (3, 2) are two different spots of quadrant I; (−3, 5) sits in quadrant II while its swap (5, −3) sits in quadrant IV; and the four unit stations (1, 0), (0, 1), (−1, 0), (0, −1) are four distinct points precisely because order matters — if (a, b) meant the same as (b, a), the station census would collapse four points to two and the whole dictionary would break. Write the pair the way the drops read it: along, then up. Every exercise below audits the order, and the quiz does too.', 
    },

    /* -------------------------------------------------------------- */
    /* 2. quadrants: the sign census                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Quadrants: the Sign Census' },
    {
      kind: 'para',
      text: 'Stand the axes up as walls and look at what they build. Two perpendicular lines crossing at O divide the plane into four infinite regions, each bounded by the two axes and containing no point of either. These are the quadrants, and their naming convention is a piece of arithmetic everyone eventually absorbs without noticing they have memorized it: begin in the region where both coordinates are positive — upper right — and walk COUNTERCLOCKWISE. First quadrant I, then upper-left II, then lower-left III, then lower-right IV, and back to I. The walk is worth performing once slowly, because it encodes a small miracle of bookkeeping: exactly ONE sign flips at each step of the counterclockwise walk, from (+, +) to (−, +) to (−, −) to (+, −) and home. The four regions are not four unrelated boxes; they are one wheel, and the sign passport below is the wheel\u2019s gear train.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Quadrant',
      text: 'The two axes of a rectangular frame are said to divide the rest of the plane into four regions called quadrants. A point P with address (x, y) is said to lie in the first quadrant I if x > 0 and y > 0, in the second quadrant II if x < 0 and y > 0, in the third quadrant III if x < 0 and y < 0, and in the fourth quadrant IV if x > 0 and y < 0 — the order running counterclockwise from the upper right. Thus, $(+, +)$ names I, $(-, +)$ names II, $(-, -)$ names III, $(+, -)$ names IV — and $xy = 0$ names no quadrant at all, the axis clause that the census below makes honest.',
    },
    {
      kind: 'figure',
      caption: 'The quadrant wheel, true to scale at 52 pixels per unit: the four tinted regions counterclockwise from the upper right, each carrying its sign passport and one orange witness — (3, 2) in I, (−3, 2) in II, (−3, −2) in III, (3, −2) in IV — with ring badges marking the counterclockwise walk. The teal arrows trace the census round the origin: exactly one sign flips at each step. The wheel is the whole geometry of the census; the rest is bookkeeping.',
      svg: cg101F2(
        'The quadrant wheel: the four sign regions counterclockwise from quadrant I, each labelled with its sign passport and carrying one witness point',
        'Green axes divide a lightly tinted plane into four regions: quadrant I upper right tinted amber with witness (3, 2), quadrant II upper left tinted green with witness (−3, 2), quadrant III lower left tinted orange with witness (−3, −2) and quadrant IV lower right tinted teal with witness (3, −2). Teal arcs with arrowheads run counterclockwise around the origin from one region to the next, ring badges label the quadrants, and notes below record that one sign flips at each step and that a zero address sends the point to the axis census.',
      ),
    },
    {
      kind: 'table',
      caption: 'The quadrant sign table — the census in one glance. The sign pair determines the quadrant with no measurement at all: read the two signs, name the region. The witness addresses are the wheel\u2019s own; the counterclockwise order is the convention every syllabus examines.',
      head: ['quadrant', 'abscissa sign', 'ordinate sign', 'sign passport', 'witness address', 'position'],
      rows: [
        ['I', 'positive', 'positive', '(+, +)', '(3, 2)', 'upper right'],
        ['II', 'negative', 'positive', '(−, +)', '(−3, 2)', 'upper left'],
        ['III', 'negative', 'negative', '(−, −)', '(−3, −2)', 'lower left'],
        ['IV', 'positive', 'negative', '(+, −)', '(3, −2)', 'lower right'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table as a machine rather than a list, because the exam will run it as one. The sign passport asks two yes-or-no questions — is the abscissa positive, is the ordinate positive — and the two answers, in order, spell the quadrant\u2019s name: (+, +) is I, (−, +) is II, (−, −) is III, (+, −) is IV. No distances are measured, no angles compared: the census runs on SIGNS alone, which is why it works at any scale, in any drawing, for any point however far from the axes. The passport even compresses into one product: the product xy is positive exactly in quadrants I and III (both signs agreeing) and negative exactly in II and IV (signs disagreeing) — a one-line census this book will spend many times, Equation (1.2). And the wheel\u2019s single-flip walk gives the fact an audit trail: to move a point from any quadrant to the next counterclockwise, exactly one sign changes, never two.',
    },
    {
      kind: 'equation',
      latex: 'xy > 0 \\;\\Longleftrightarrow\\; P \\text{ in I or III}, \\qquad xy < 0 \\;\\Longleftrightarrow\\; P \\text{ in II or IV}, \\qquad xy = 0 \\;\\Longleftrightarrow\\; P \\text{ on an axis — no quadrant} \\tag{1.2}',
      note: 'The sign census compressed to one product. Read xy as the passport\u2019s checksum: agreeing signs give a positive product (I or III), disagreeing signs a negative one (II or IV), and a zero product means at least one coordinate is zero — the axis clause, which Figure F3 census-pins on (0, 4), (−7, 0) and (0, 0).',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The sign passport is the frame\u2019s first genuinely coordinate argument',
      text: 'Notice what just happened, because it is a quiet revolution. Deciding which region a point occupies used to be a drawing question — look and see. After the census it is an ARITHMETIC question: read two signs, name a quadrant. No ruler, no protractor, no diagram trust; the answer follows from the address by pure bookkeeping, and it travels anywhere — a point ten thousand units out and a point a thousandth of a unit from the origin pass through the identical two-question passport. This is the shape of every coordinate argument to come: turn a looking problem into a reading problem. The quadrant census is the smallest, cleanest instance of the program this book exists to teach.',
    },
    {
      kind: 'para',
      text: 'Every census needs its boundary law, and the quadrant census has a sharp one: a point with a ZERO in its address belongs to NO quadrant. The reason is not pedantry but failure of the test — the passport asks for the SIGN of each coordinate, and zero has no sign; both questions come back undecided, and the point is left unclaimed by all four regions. What it is, instead, is an axis point: a zero abscissa pins the point to the y-axis Y′OY, a zero ordinate pins it to the x-axis X′OX, and both zeros — the origin itself — sit on both axes at once. The engine pins the boundary census on three witnesses: (0, 4) on the upper y-axis, (−7, 0) on the negative x-arm, and (0, 0) the origin, every one carrying a zero and none belonging to any quadrant. Figure F3 draws the census and adds two more of our own, (5, 0) and (0, −3), because a boundary law deserves more than three witnesses before it is trusted in an exam hall.',
    },
    {
      kind: 'figure',
      caption: 'The axis census, true to scale at 30 pixels per unit: five points whose addresses carry a zero, each stamped with its verdict. The pinned trio — (0, 4), (−7, 0) and (0, 0) — plus our own (5, 0) and (0, −3): every one fails both sign tests and belongs to no quadrant, the origin doubly so, sitting on both axes at once (red dashed ring). The quarter-plane tints stop exactly at the axes, and the axis points sit exactly on the seams — shared by no region, owned by the frame itself.',
      svg: cg101F3(
        'The axis census: five zero-address points on the two axes, each stamped as belonging to no quadrant, with the origin ringed for sitting on both axes',
        'Green axes over faint quarter-plane tints that stop at the axes. Orange dots mark (0, 4) and (0, −3) on the y-axis and (−7, 0) and (5, 0) on the x-axis, each with its address and a red stamp reading no quadrant, and the origin is ringed in red and labelled as sitting on both axes. Notes below state the pinned census of (0, 4), (−7, 0) and (0, 0), explain that a zero pins the point to one axis and two zeros to both, and point to the third clause of Equation (1.2).',
      ),
    },
    {
      kind: 'table',
      caption: 'The axis census table — the boundary law in rows. A zero in the address decides everything: which axis the point lives on, and that it lives in no quadrant. What survives is worth reading too: the nonzero coordinate still carries its sign and its distance, so even axis points are not outside the frame\u2019s arithmetic.',
      head: ['address', 'where the zero sits', 'on which axis', 'quadrant verdict', 'what survives'],
      rows: [
        ['(0, 4)', 'the abscissa', 'Y′OY, upper arm', 'no quadrant', 'distance 4 from X′OX; the ordinate\u2019s + still says upper'],
        ['(−7, 0)', 'the ordinate', 'X′OX, left arm', 'no quadrant', 'distance 7 from Y′OY; the abscissa\u2019s − still says left'],
        ['(0, 0)', 'both coordinates', 'both — the origin', 'no quadrant', 'the frame\u2019s own address: zero from every axis'],
        ['(5, 0)', 'the ordinate', 'X′OX, right arm', 'no quadrant', 'distance 5 from Y′OY; the abscissa\u2019s + still says right'],
        ['(0, −3)', 'the abscissa', 'Y′OY, lower arm', 'no quadrant', 'distance 3 from X′OX; the ordinate\u2019s − still says lower'],
      ],
    },
    {
      kind: 'para',
      text: 'The frame\u2019s next gift is distance, and it arrives in two sizes. The small gift first: the DISTANCE FROM EACH AXIS is read straight off the address, with the sign thrown away. A point P(x, y) sits |y| units from the x-axis — that is exactly the length of the perpendicular drop MP — and |x| units from the y-axis, the length of the cross-drop PN. The pinned witness: P(−3, 5) sits 3 units from the y-axis (the abscissa\u2019s absolute value) and 5 units from the x-axis (the ordinate\u2019s); the signs say it is in quadrant II, the absolute values say how far out, and together they say everything the address knows. Distances from the axes are the frame\u2019s cheapest measurement — no Pythagoras yet, just the drops — and Equation (1.3) states both readings in one line.',
    },
    {
      kind: 'equation',
      latex: 'd(P,\\, X\'OX) = |y|, \\qquad d(P,\\, Y\'OY) = |x|, \\qquad OP = \\sqrt{x^{2} + y^{2}} \\tag{1.3}',
      note: 'The frame\u2019s distance readings: the perpendicular drop to the x-axis carries |y|, the cross-drop to the y-axis carries |x|, and the origin distance is Pythagoras at the drop foot — the pinned witness P(−5, −12) runs all three at once: 12 from the x-axis, 5 from the y-axis, 13 from the origin.',
    },
    {
      kind: 'para',
      text: 'The large gift is the distance from the ORIGIN, and it is where the frame pays its first real theorem. The two drops do not merely read the address — they BUILD a right triangle: drop from P(−5, −12) to the foot M on the x-axis and the triangle OMP has legs OM = |x| = 5 and MP = |y| = 12 with the right angle at M. Pythagoras, which the geometry book earned honestly and this book now inherits, finishes the job: OP² = 5² + 12² = 25 + 144 = 169, so OP = 13 exactly. The pinned 5-12-13 witness is not a lucky triple; it is the frame demonstrating its deepest habit — turning a distance question into a right-triangle question, with the axes themselves supplying the right angle. The derivation runs it once properly, and Figure F6 draws the triangle true to scale.',
    },
    {
      kind: 'derivation',
      title: 'The origin distance, proved at the drop foot',
      statement: 'Claim: for any point P(x, y) of the frame, OP² = x² + y² — so OP = the square root of x² + y² — with the pinned witness P(−5, −12) at origin distance exactly 13.',
      steps: [
        {
          label: 'The drops build a right triangle',
          formula: 'OM = |x|, \\quad MP = |y|, \\quad \\angle OMP = 90^{\\circ}',
          explanation: 'M is the foot of the perpendicular drop from P to the x-axis, so the angle at M between the axis and the drop is right BY CONSTRUCTION — no assumption, the frame itself supplies it. The legs carry the absolute values because a triangle\u2019s legs are lengths, not signed quantities.',
        },
        {
          label: 'Pythagoras at M',
          formula: 'OP^{2} = OM^{2} + MP^{2} = |x|^{2} + |y|^{2} = x^{2} + y^{2}',
          explanation: 'Pythagoras on triangle OMP, and the squares swallow the signs: the square of an absolute value is the square of the value, so the formula needs no quadrant clause at all. This is the first place the frame proves something the eye could never check at a glance.',
        },
        {
          label: 'The pinned witness',
          formula: 'OP = \\sqrt{(-5)^{2} + (-12)^{2}} = \\sqrt{25 + 144} = \\sqrt{169} = 13',
          explanation: 'P(−5, −12) sits 12 units below the x-axis and 5 left of the y-axis; the drop foot M is at (−5, 0), and Pythagoras lands on exactly 169 — a perfect square, the 5-12-13 triple doing its work at the frame\u2019s own right angle. The engine verified every step before this lesson was written.',
        },
        {
          label: 'Why the quadrant is invisible to OP',
          formula: 'OP(3, 4) = OP(-3, 4) = OP(-3, -4) = OP(3, -4) = 5',
          explanation: 'The formula reads squares only, so all four sign-cousins of an address share one origin distance: the four quadrant images of (3, 4) sit at distance 5 from O alike. OP measures HOW FAR, never WHICH WAY — the direction is the sign passport\u2019s job, and the division of labor between the two is the frame working as a system.',
        },
      ],
      result: 'OP = the square root of x² + y² — the frame\u2019s first distance theorem, proved at the drop foot with no diagram trust, certified on the pinned 5-12-13 witness (−5, −12) → 13. The axis distances |x| and |y| are the legs; the origin distance is the hypotenuse; and the next lesson will generalize the same right triangle to the distance between ANY two points.',
    },
    {
      kind: 'figure',
      caption: 'The origin-distance witness at P(−5, −12), true to scale at 17 pixels per unit: the drop foot M(−5, 0) on the x-axis, the right angle marked at M, legs OM = |x| = 5 and MP = |y| = 12, hypotenuse OP = 13 — the pinned 5-12-13 triangle, built by the frame\u2019s own drops. The dashed teal axes run light behind the triangle because the triangle is the story; the third note below the figure records that all four sign-cousins (±5, ±12) share the same origin distance.',
      svg: cg101F6(
        'The origin-distance triangle at P(−5, −12): legs 5 and 12 with the right angle at the drop foot M and hypotenuse OP = 13',
        'A shaded right triangle with one vertex at the origin O, one at the drop foot M on the x-axis five units left, and the orange point P twelve units below M, with the dashed teal axes drawn lightly behind. The right angle at M is marked red, the legs are labelled OM = 5 and MP = 12, the hypotenuse carries 13, and notes below give the Pythagoras arithmetic 25 + 144 = 169 and the remark that signs die in the square.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The frame\u2019s distance readings',
      text: 'Three readings, one machine. From the x-axis: |y| — the drop\u2019s length. From the y-axis: |x| — the cross-drop\u2019s length. From the origin: the square root of x² + y² — Pythagoras at the drop foot. The first two are definitions wearing formulas; the third is a THEOREM, and it is the frame\u2019s first, proved above and pinned at (−5, −12) → 13. Exam discipline: the axis distances are exactly the absolute values of the address entries — no arithmetic at all — while the origin distance needs the square root, and a PERFECT square under that root (169 here, 225 on the 9-12-15 witness, 625 on the 7-24-25) is the exam\u2019s way of telling you the triple was chosen on purpose.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the symmetries of the frame                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Symmetries of the Frame' },
    {
      kind: 'para',
      text: 'A frame that measures is already useful; a frame that MOVES points is an instrument. The frame\u2019s first moving parts are its reflections, and they deserve the formal definition before the machine talk: the reflection of a point in a line is the point on the far side of the line at the same perpendicular distance from it — the line is the perpendicular bisector of the join. The frame offers three mirrors of rank one: the x-axis X′OX, the y-axis Y′OY, and the diagonal y = x through the origin. Against each, the address transforms by the simplest arithmetic imaginable — and the pinned witness (−3, 5) will visit all three mirrors and return three images that the engine verified before this lesson existed: (−3, −5), (3, 5) and (5, −3). Watch the sign bookkeeping do the geometry: that is the lesson\u2019s whole method in miniature.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Reflection in a line',
      text: 'A point Q is said to be the reflection (or image) of a point P in a line ℓ if ℓ is the perpendicular bisector of the segment PQ — that is, if ℓ crosses PQ at right angles at its midpoint. Thus, $PM = MQ$ with $M \\in \\ell$ and $PQ \\perp \\ell$: the connector is perpendicular to the mirror and cut exactly in half by it. In the rectangular frame the three rank-one mirrors act by pure sign bookkeeping, Equation (1.4) — the x-axis flips the ordinate, the y-axis flips the abscissa, and the diagonal y = x swaps the pair.',
    },
    {
      kind: 'figure',
      caption: 'The reflection trio of (−3, 5), true to scale at 28 pixels per unit: three mirrors and three images. In the x-axis the ordinate flips and the image is (−3, −5), the dashed connector vertical with its midpoint on the mirror; in the y-axis the abscissa flips and the image is (3, 5), the connector horizontal; in the diagonal y = x the pair swaps and the image is (5, −3), the connector perpendicular to the mirror (right angle marked) and halved by it. Each image sits exactly as far from its mirror as P does — reflection measured, not gestured.',
      svg: cg101F4(
        'The reflection trio of the point (−3, 5): the three mirrors x-axis, y-axis and the diagonal y = x, with the three images (−3, −5), (3, 5) and (5, −3) and their perpendicular halved connectors',
        'Green x and y axes with an orange diagonal mirror through the origin. The ink point P(−3, 5) in quadrant II sends dashed teal connectors to its three images: (−3, −5) below it across the x-axis, (3, 5) beside it across the y-axis and (5, −3) across the diagonal in quadrant IV, each connector perpendicular to and halved by its mirror, with red right-angle marks at the crossing points. Labels give each machine in words: the x-axis flips the ordinate, the y-axis flips the abscissa, the diagonal swaps the pair.',
      ),
    },
    {
      kind: 'table',
      caption: 'The reflection machine table — three mirrors, three rules, one witness. The general rule is the row\u2019s last entry: each machine acts on the PAIR by touching only what its mirror controls. The fourth row names the fourth mirror of rank one, y = −x, which the L5 exercises prove and use; the witness (−3, 5) → (−5, 3) is this lesson\u2019s own, engine-checked.',
      head: ['mirror', 'machine', 'witness (−3, 5)', 'general rule'],
      rows: [
        ['the x-axis X′OX', 'the ordinate flips sign', '(−3, 5) → (−3, −5)', '(a, b) → (a, −b)'],
        ['the y-axis Y′OY', 'the abscissa flips sign', '(−3, 5) → (3, 5)', '(a, b) → (−a, b)'],
        ['the diagonal y = x', 'the pair swaps places', '(−3, 5) → (5, −3)', '(a, b) → (b, a)'],
        ['the diagonal y = −x', 'swap and flip both', '(−3, 5) → (−5, 3)', '(a, b) → (−b, −a)'],
      ],
    },
    {
      kind: 'para',
      text: 'Why the machines are TRUE is a two-line argument each, and it is worth watching once because the same argument returns at every rank of this book. In the y-axis: the drop from P(−3, 5) meets the mirror at N(0, 5); the reflection sits on the same horizontal, at the same distance 3 on the far side — abscissa −(−3) = +3, ordinate untouched. In the x-axis: the drop meets the mirror at (−3, 0); the image hangs the same distance 5 below it — ordinate −5, abscissa untouched. In the diagonal y = x: the connector from (−3, 5) perpendicular to the mirror crosses it at (1, 1) — the midpoint of (−3, 5) and (5, −3), engine-checked — and the arithmetic of the swap falls out of the symmetry of the mirror itself. No congruence argument needed, no diagram trust: the sign bookkeeping IS the geometry, which is why the machines are safe to run blind. Run them blind is exactly what the exercises will do.',
    },
    {
      kind: 'equation',
      latex: '(x, y) \\;\\xrightarrow{\\;X\'OX\\;}\\; (x, -y), \\qquad (x, y) \\;\\xrightarrow{\\;Y\'OY\\;}\\; (-x, y), \\qquad (x, y) \\;\\xrightarrow{\\;y = x\\;}\\; (y, x), \\qquad (x, y) \\;\\xrightarrow{\\;+(h, k)\\;}\\; (x + h,\\; y + k) \\tag{1.4}',
      note: 'The frame\u2019s first machines in one line: reflection in the x-axis flips the ordinate; reflection in the y-axis flips the abscissa; reflection in y = x swaps the pair; and the translation machine adds the move (h, k) to each coordinate separately. The witness trio runs the first three: (−3, 5) → (−3, −5), (3, 5), (5, −3); the pinned slide runs the fourth: (2, 3) + (4, −2) = (6, 1).',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The reflection machines, and why they run blind',
      text: 'Three mirrors, three rules, no exceptions: the x-axis sends (a, b) to (a, −b); the y-axis sends (a, b) to (−a, b); the diagonal y = x sends (a, b) to (b, a). Each rule follows from the perpendicular-bisector definition plus the frame\u2019s own drops — the argument takes two lines per mirror and was walked above on the pinned witness (−3, 5), whose three images (−3, −5), (3, 5) and (5, −3) are engine-pinned. The rules run BLIND because each touches only the coordinate its mirror controls: flipping y cannot move x, flipping x cannot move y, and swapping needs no sign arithmetic at all. A point ON a mirror is its own image — the zero-address law again — which is the machines\u2019 quiet self-check.',
    },
    {
      kind: 'para',
      text: 'The fourth moving part is not a mirror but a slide. TRANSLATION — moving every point the same amount in the same direction — acts on the address by pure addition: the move h units right and k units up sends (x, y) to (x + h, y + k), each coordinate minding its own business. The pinned witness: start at (2, 3), slide 4 right and 2 down — that is (h, k) = (4, −2), the minus sign doing the downward work — and the machine returns (2 + 4, 3 − 2) = (6, 1). Figure F5 draws the slide with its two legs, and the legs teach the deeper point: the horizontal leg cannot change the ordinate and the vertical leg cannot change the abscissa, so the two contributions cannot interfere. Translation is the first machine that MOVES without reflecting, and the reversal is free: (6, 1) + (−4, 2) = (2, 3), every slide undoing itself exactly.',
    },
    {
      kind: 'figure',
      caption: 'The translation slide, true to scale at 52 pixels per unit: the pinned move (2, 3) + 4 right + 2 down = (6, 1). The orange arrow runs the direct slide; the teal dashed legs decompose it — Δx = +4 along the horizontal to the waypoint (6, 3), then Δy = −2 down the vertical to (6, 1). The legs are the machine\u2019s honesty: each coordinate moves separately, neither leg can disturb the other\u2019s coordinate, and the reverse arrows retrace the whole move to (2, 3).',
      svg: cg101F5(
        'The translation slide from (2, 3) to (6, 1): the direct orange arrow and the two teal legs, four units right and two units down, with the waypoint (6, 3) marked',
        'Light green axes with unit ticks. An ink dot at (2, 3) and an orange dot at (6, 1); a solid orange arrow runs directly between them while dashed teal arrows run four units right to the waypoint (6, 3) and then two units down, each leg labelled with its move. Notes below state the pinned arithmetic (2 + 4, 3 − 2) = (6, 1), the independence of the two legs and the exact reversal (6, 1) + 4 left + 2 up = (2, 3).',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The frame is the first coordinate MACHINE — and every later lesson is a bigger one',
      text: 'Stop and name what the frame has become. Four machines now run on pure arithmetic: the sign passport names regions, the distance readings measure from axes and origin, the reflection machines move points across mirrors, and the translation machine slides them across the plane — and not one of them touched a compass or measured a drawn angle. That is the coordinate method\u2019s founding trade: geometry surrendered to bookkeeping, and bookkeeping repaid with SPEED and BLIND SAFETY. This lesson\u2019s machines are the smallest of the species; 1.2 builds the distance-and-section machines on the same right triangle, 1.3 runs the centres of a triangle through them, and by 1.6 the frame will shift its own origin to simplify whatever stands on it. Every machine to come is this one, grown.',
    },

    /* -------------------------------------------------------------- */
    /* 4. reading and plotting: the address in practice                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading and Plotting: the Address in Practice' },
    {
      kind: 'para',
      text: 'The machines run in both directions, and practice means running them both ways. READING — point to address — is Figure F1\u2019s machine: drop, read along the axis, read the drop. PLOTTING — address to point — is the same machine reversed, and it deserves a fixed discipline because everything else in the book assumes it was done cleanly. The discipline is five steps, and the list below is meant to be memorized as a procedure, not admired as prose. What the discipline buys is the census: a plot done by the five steps cannot collide two distinct pairs, because steps two and three run the one-to-one derivation in reverse — the foot is chosen first, the height second, and no two different pairs choose both the same.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Draw and label the axes X′OX and Y′OY, fix the unit, and mark the origin O — the frame is an instrument, and instruments are set up before they are used.',
        'Read the abscissa x and walk it along X′OX from O: rightward if positive, leftward if negative, no move at all if zero — the foot of the coming drop is now chosen.',
        'At that foot raise the perpendicular: upward if the ordinate is positive, downward if negative, none if zero — the drop machine of Figure F1 run in reverse.',
        'Count |y| units along the perpendicular and mark the point; for a zero ordinate the point is already at the foot, sitting on the axis.',
        'Label the dot with its address, then audit: run the sign passport against the quadrant you believe, and confirm the census — no other plotted point may carry the same pair.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The plotting practice grid, true to scale at 44 pixels per unit: five addresses plotted by the five-step discipline — (2, 3) with its drops shown in full (steps two and three made visible), (−3, 1), (−2, −3), (4, −1) and the axis point (0, 2) carrying a zero. Five distinct pairs, five dots, no collisions: the one-to-one census doing its work in the field. The passports: I, II, III, IV — and no quadrant for the zero address.',
      svg: cg101F8(
        'The plotting practice grid: five plotted addresses on a light coordinate grid with the plotting drops shown for the first point and badges marking the five',
        'A faint teal grid with green axes. The point (2, 3) shows dashed teal drops to both axes with red right angles, demonstrating the plotting discipline in reverse; four further dots mark (−3, 1), (−2, −3), (4, −1) and (0, 2), each labelled and badged one to five. Notes below restate the five-step discipline, the no-collision census and the four quadrant verdicts plus the axis verdict for the zero address.',
      ),
    },
    {
      kind: 'para',
      text: 'The census also hands the reader an audit habit worth keeping for the whole book: answers come back through the frame. A computed address is checked by re-running the passport; a plotted point is checked by re-reading the drops; a claimed image is checked by measuring both distances to the mirror. Nothing here is pedantry — the audit is cheap (two sign questions, two subtractions) and it catches the two classic slips before they propagate: the swapped pair, and the sign flipped on the wrong side of a mirror. The exercises below ask for the audit explicitly in several places; later lessons will assume it silently. An instrument you do not check is an instrument you do not have.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1637, told once',
      text: 'The honest register, in one paragraph, exactly as promised at the fold. Descartes\u2019 La Géométrie — published at Leiden in 1637 as one of the three essays appended to the Discours de la méthode — carried ONE reference line, with distances measured along it and above it: no pair of fixed perpendicular axes, no origin at a crossing, no quadrants, no counterclockwise census. Those are the work of the century that followed, as commentators and textbook writers drew what Descartes had described. Fermat\u2019s parallel manuscript, written around 1636, circulated privately and reached print only in 1679 — two founders, one program, neither drawing today\u2019s picture. The rectangular frame of this lesson, with its four signed quadrants and its unit-station census, is the eighteenth century\u2019s standardization and the schoolroom\u2019s inheritance. The full story, with its honesty flags, was told in geometry 12.3; this book keeps it told ONCE and inherits the frame as a going concern — which is a courtesy to Descartes and a convenience to the reader.',
    },
    {
      kind: 'para',
      text: 'The fold\u2019s obligations are now met, and the instrument is warm. Geometry 12.3 proved on this very frame the machines this book will industrialize: the distance machine, the midpoint machine, the shoelace census for regions, the section machine, the slope readings and the circle\u2019s equation. This chapter rebuilds each with the full derivations an epilogue could only gesture at: 1.2 takes distance, section and polygon area; 1.3 the centres of a triangle; 1.4 polar coordinates — a second addressing system that the rectangular frame will convert to and from; 1.5 the locus idea, where addresses become equations; 1.6 the shift of origin, where the frame learns to move itself. The frame of THIS lesson is the hardware every one of those lessons runs on — which is why the fold was worth a section, and why the census was worth proving rather than asserting.',
    },
    {
      kind: 'para',
      text: 'One register note before the exam shapes. The school syllabus carries its own chapter on exactly this ground — the class 9 text orients its reader on the Cartesian plane with the same axes, the same counterclockwise quadrants, the same abscissa-then-ordinate grammar, and the same zero-means-axis law; the newest edition even frames the chapter as orienting yourself with coordinates. Nothing in this lesson contradicts the register: the notation X′OX and Y′OY, the sign passports, the witness addresses — all of it is the school convention worn to a finer edge. The difference is depth, not doctrine. The school chapter asks you to USE the frame; this chapter asks you to TRUST it, because you have watched the one-to-one census close in both directions and the 5-12-13 witness land on 13 exactly. Exam questions will be set from the register and answered with the depth — that is the deal this book offers, and the next section prices it.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the exam shape of this lesson                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape of this lesson' },
    {
      kind: 'para',
      text: 'No board paper asks for the frame\u2019s philosophy; it asks five costumes, and every costume is one of this lesson\u2019s moves in exam clothes. The first costume is quadrant naming: an address in, a roman numeral out — with the zero-address distractor waiting for the unwary. The second is the reflection recall: one mirror or three, witness points or general (a, b) — the machine table is the whole answer. The third is the axis-distance read: |x| and |y| straight off the address, sometimes dressed as a perpendicular distance to an axis. The fourth is the origin distance: a Pythagoras landing on a clean triple — 5-12-13 pinned here, 9-12-15 and 7-24-25 ours. The fifth is census discipline: plot a list of addresses and audit that no two collide, or count zero-address points and refuse them quadrants. The three Illustrations below run the costumes at full length, and the fifteen exercises drill all five at six levels.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the full dossier of the point (−3, 5)',
      steps: [
        'Draw the frame and the point: (−3, 5) walks 3 left along X′OX, then 5 up the perpendicular — quadrant II by the plot, and the passport will confirm it.',
        'Read the passport: x = −3 < 0 says left, y = 5 > 0 says upper — the pair (−, +) names quadrant II.',
        'Read the distances: |x| = 3 from the y-axis, |y| = 5 from the x-axis — the drops land at (0, 5) and (−3, 0), and the origin distance is OP = the square root of 9 + 25 = the square root of 34 ≈ 5.8309519.',
        'Run the mirrors: the x-axis flips the ordinate to (−3, −5); the y-axis flips the abscissa to (3, 5); the diagonal y = x swaps to (5, −3).',
        'Check the images by the passport: (−3, −5) → III, (3, 5) → I, (5, −3) → IV — exactly one sign moved at a time, as the wheel predicts.',
      ],
      answer: 'P(−3, 5): quadrant II; 3 from the y-axis and 5 from the x-axis; OP = sqrt(34) ≈ 5.8309519; images (−3, −5) in the x-axis, (3, 5) in the y-axis, (5, −3) in y = x — every value engine-pinned.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the translation census, there and back',
      steps: [
        'Name the move: 4 units right and 2 units down is the pair (h, k) = (4, −2) — the minus sign does the downward work.',
        'Run the machine on (2, 3): (2 + 4, 3 − 2) = (6, 1) — the pinned slide of Figure F5.',
        'Check by the legs: (2, 3) → (6, 3) → (6, 1) — the horizontal leg moved only the abscissa, the vertical leg only the ordinate, neither interfering.',
        'Run the reversal: (6, 1) + (−4, 2) = (2, 3) — four left, two up, home exactly; every slide undoes itself.',
        'Take a second witness of our own: (−2, 4) + (−5, 3) = (−7, 7) — five left, three up, both coordinates moving independently of their signs.',
      ],
      answer: '(2, 3) + (4, −2) = (6, 1); the reversal is (6, 1) + (−4, 2) = (2, 3); the second witness lands (−2, 4) + (−5, 3) = (−7, 7) — translation adds componentwise and reverses exactly.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the axis census walk',
      steps: [
        'Test (0, 4): the abscissa is zero — the sign test on x has no answer, so no quadrant; a zero abscissa pins the point to Y′OY, four units up the upper arm.',
        'Test (−7, 0): the ordinate is zero — no quadrant; a zero ordinate pins the point to X′OX, seven units out the left arm.',
        'Test (0, 0): both zero — the origin, on BOTH axes at once and in no quadrant, with distance 0 from every axis and every mirror.',
        'Read what survives: (0, 4) still reports upper and (−7, 0) still reports left — the nonzero coordinate keeps its voice even on the seam.',
        'Hence the boundary law: zero address ⇒ axis point ⇒ no quadrant — Equation (1.2)\u2019s third clause, engine-pinned on exactly these three witnesses.',
      ],
      answer: '(0, 4) on Y′OY, (−7, 0) on X′OX, (0, 0) on both — all three carry a zero and none belongs to any quadrant; the surviving coordinates still say upper and left.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, with the pinned numbers',
      text: '(1) Quadrant naming: (−3, 5) → II and (6, −2) → IV by the passport; the trap is the axis case — (0, 4), (−7, 0), (0, 0) belong to NO quadrant, and any option claiming a quadrant for a zero address is wrong by definition. (2) Reflections: the x-axis flips y, the y-axis flips x, y = x swaps — witness (−3, 5) → (−3, −5), (3, 5), (5, −3); the classic distractor swaps AND flips, which is the y = −x machine, not the y = x one. (3) Axis distances: for P(−3, 5) the distances are 3 from the y-axis and 5 from the x-axis — never reversed; the distance from an axis is the OTHER coordinate\u2019s absolute value. (4) Origin distances: (−5, −12) → 13 (the pinned 5-12-13), with 9-12-15 → 15 and 7-24-25 → 25 as our own; check the landing square: 25 + 144 = 169 = 13². (5) Census discipline: distinct pairs never collide, (2, 3) and (3, 2) are different points, and (2, 3) + (4, −2) = (6, 1) must come back (2, 3) under (−4, 2). Before trusting any keystroke, run the pinned witnesses: the trio of (−3, 5) and the slide to (6, 1).',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [4, 3, 0, 1, 0] — PINNED, exact 43010)                */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The point P(−3, 5) sits in which quadrant?',
          options: [
            'quadrant I — the distances 3 and 5 put it right of the y-axis and above the x-axis',
            'quadrant III — a negative abscissa always forces the third quadrant',
            'quadrant IV — on the counterclockwise walk from quadrant II one sign flips, landing in IV',
            'no quadrant — the address carries a zero coordinate',
            'quadrant II — the sign passport is (−, +): x < 0 says left, y > 0 says upper',
          ],
          answer: 4,
          explain: 'Run the passport, not the distances: the abscissa x = −3 is negative, which says LEFT of the y-axis, and the ordinate y = 5 is positive, which says ABOVE the x-axis — the pair (−, +) names quadrant II, option (e). Option (a) reads the absolute values 3 and 5 and forgets that distances say HOW FAR, never WHICH REGION — the signs do that job. Option (b) is the sign-flip disaster: one negative coordinate cannot put a point in III, which needs BOTH negative. Option (c) misreads the wheel: the counterclockwise walk flips exactly one sign at each step, so II\u2019s neighbor past the y-axis is I, not IV — IV is two steps on. Option (d) fails the zero-address law: (−3, 5) carries no zero, and only zero addresses go to the axes. The distances, for the record: 3 from the y-axis, 5 from the x-axis — both engine-pinned.',
        },
        {
          q: 'Reflection in the line y = x sends the general point (a, b) to which address?',
          options: [
            '(−a, −b) — both coordinates flip',
            '(a, −b) — only the ordinate flips',
            '(−a, b) — only the abscissa flips',
            '(b, a) — the mirror swaps the two entries',
          ],
          answer: 3,
          explain: 'The mirror y = x is the diagonal of the frame, symmetric in the two coordinates, so its machine SWAPS the pair: (a, b) → (b, a) — option (d). The pinned witness ran it: (−3, 5) → (5, −3), the connector perpendicular to the mirror and halved by it. Option (a) is the half-turn about the origin — the composition of the two axis mirrors, not a reflection in y = x at all; its witness would send (−3, 5) to (3, −5). Options (b) and (c) are the x-axis and y-axis machines respectively, whose connectors are vertical and horizontal — perpendicular to the AXES, not to the diagonal — so neither image of (−3, 5) would be halved by y = x. The check that separates the machines: reflect (−3, 5) in y = x and the image must sit as far BELOW the diagonal as P sits above it; only the swap does that.',
        },
        {
          q: 'The distance of the point (−5, −12) from the origin is',
          options: [
            '13 — Pythagoras at the drop foot: 5² + 12² = 169',
            '12 — the larger of the two coordinates',
            '17 — the sum of the coordinate sizes, 5 + 12',
            'the square root of 119 — the difference of the squares, 144 − 25',
            '7 — the difference of the coordinate sizes, 12 − 5',
          ],
          answer: 0,
          explain: 'The drop to the x-axis lands at (−5, 0), building the right triangle with legs |x| = 5 and |y| = 12 and the right angle at the foot; Pythagoras gives OP² = 25 + 144 = 169, so OP = 13 exactly — option (a), the pinned 5-12-13 witness. Option (b) mistakes the leg for the hypotenuse. Option (c) adds the legs as if the path to the origin ran along both — but the straight join cuts the corner, and 5 + 12 would only be the walking distance of the two-leg route. Option (d) subtracts the squares, which no right-triangle relation does — 144 − 25 = 119 belongs to no witness here. Option (e) subtracts the legs, again the walking-distance error in another costume. The landing 169 = 13² is a perfect square: the exam\u2019s fingerprint that the triple was chosen on purpose.',
        },
        {
          q: 'Which of these addresses belongs to NO quadrant?',
          options: [
            '(−3, 5) — its two signs disagree',
            '(−7, 0) — the zero ordinate pins it to the x-axis',
            '(6, −2) — the negative ordinate disqualifies it',
            '(2, 3) — two positives always mean an axis point',
            '(−4, −1) — two negatives always mean an axis point',
          ],
          answer: 1,
          explain: 'The zero-address law decides it: any coordinate equal to zero fails the sign test, and the point is an axis point — no quadrant. Only (−7, 0) carries a zero: its zero ORDINATE pins it to X′OX, seven units out the left arm — option (b), and Figure F3 drew it stamped. Option (a) is quadrant II (disagreeing signs are the II/IV passport, not an axis verdict). Option (c) is quadrant IV — a negative ordinate with a positive abscissa is the (+, −) passport, perfectly legal. Option (d) is quadrant I, the (+, +) passport. Option (e) is quadrant III, the (−, −) passport — two negatives mean a quadrant, never an axis. The audit habit: scan the ADDRESS for a zero before running the passport; it takes one glance and it is the commonest trap of the costume.',
        },
        {
          q: 'What does the one-to-one census assert about ordered pairs?',
          options: [
            '(2, 3) and (3, 2) name different points — the order of the entries is the message',
            '(2, 3) and (3, 2) are the same point written in two orders',
            'a point may carry two different addresses in the same frame',
            'the ordinate is always written first, then the abscissa',
            'distinct ordered pairs can land on the same point when the unit is small',
          ],
          answer: 0,
          explain: 'The census was PROVED in both directions at the drops: distinct pairs name distinct points, and no point carries two addresses. Option (a) is exactly the forward direction at the swap witness: (2, 3) and (3, 2) are different spots of quadrant I — and the four unit stations (1, 0), (0, 1), (−1, 0), (0, −1) are four distinct points precisely because order matters; if the pair were unordered, the station census would collapse four points to two. Option (b) is the classic first-week error the warning box priced. Option (c) contradicts the backward direction of the derivation — the same foot and the same height leave nothing else to read. Option (d) reverses the grammar: abscissa FIRST, ordinate second, always. Option (e) invents a unit-dependent collision that the derivation forbids at ANY unit — the census argument never touched the scale.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Passport, Mirror, Census',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Name the quadrant of each address, or its axis if it carries a zero: (4, 3), (−6, 1), (−5, −2), (7, −4).',
            solution: [
              'Draw the sign passports first: read the sign of the abscissa, then the sign of the ordinate — no measurement, no plotting.',
              'Take (4, 3): the passport (+, +) hands over quadrant I.',
              'Take (−6, 1): the passport (−, +) hands over quadrant II.',
              'Take (−5, −2): the passport (−, −) hands over quadrant III.',
              'Take (7, −4): the passport (+, −) hands over quadrant IV.',
              'Check: no address carries a zero, so every point passes its passport and none sits on an axis.',
            ],
            answer: '(4, 3) → I; (−6, 1) → II; (−5, −2) → III; (7, −4) → IV — all four in quadrants, none on an axis.',
          },
          {
            q: 'For P(−3, 5) and Q(6, −2), state the distance of each from the x-axis and from the y-axis, and name each point\u2019s quadrant.',
            solution: [
              'Recall the two readings: the distance from the x-axis is |y| — the drop\u2019s length — and the distance from the y-axis is |x|, the cross-drop\u2019s.',
              'Take P(−3, 5): |y| = 5 from the x-axis and |x| = 3 from the y-axis; the passport (−, +) names quadrant II.',
              'Take Q(6, −2): |y| = 2 from the x-axis and |x| = 6 from the y-axis; the passport (+, −) names quadrant IV.',
              'So the signs name the region and the absolute values name the distances — the two halves of the address each doing its own job.',
            ],
            answer: 'P(−3, 5): 5 from the x-axis, 3 from the y-axis, quadrant II; Q(6, −2): 2 from the x-axis, 6 from the y-axis, quadrant IV.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Plot the census five and pass each sign passport: (2, 3), (−5, 4), (−4, −3), (6, −2), (0, −4). State the quadrant or the axis of each.',
            solution: [
              'Plot by the five-step discipline: walk the abscissa along X′OX, raise the perpendicular, count the ordinate, mark, label, audit.',
              'Take (2, 3), (−5, 4), (−4, −3) and (6, −2): the passports (+, +), (−, +), (−, −), (+, −) hand over quadrants I, II, III and IV.',
              'Take (0, −4): the abscissa is zero — the sign test fails, the point sits on Y′OY four units down the lower arm, and NO quadrant claims it.',
              'Check the census: five distinct pairs, five distinct dots, no collisions — the one-to-one guarantee doing its work in the field.',
              'Hence the verdicts: four quadrants and one axis point.',
            ],
            answer: '(2, 3) → I; (−5, 4) → II; (−4, −3) → III; (6, −2) → IV; (0, −4) → on Y′OY, no quadrant.',
            figures: [
              {
                caption: 'Solved on the figure: the five addresses plotted true to scale at 36 pixels per unit with their quadrant verdicts attached — and the zero-address point (0, −4) on the y-axis, stamped no quadrant by the axis census.',
                svg: cg101S1(),
              },
            ],
          },
          {
            q: 'Give the images of (−3, 5) in the x-axis, in the y-axis and in the line y = x, with a one-line sign check for each.',
            solution: [
              'Run the x-axis machine: the ordinate flips — (−3, 5) → (−3, −5); check the passport: (−, −), quadrant III.',
              'Run the y-axis machine: the abscissa flips — (−3, 5) → (3, 5); check: (+, +), quadrant I.',
              'Run the diagonal machine: the pair swaps — (−3, 5) → (5, −3); check: (+, −), quadrant IV.',
              'Hence the trio is the pinned witness: (−3, −5), (3, 5), (5, −3) — one sign moving at a time, never two.',
            ],
            answer: '(−3, −5) in the x-axis (III), (3, 5) in the y-axis (I), (5, −3) in y = x (IV) — the pinned trio.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Compute the distance of each point from the origin: (−9, 12), (−5, −12), (7, 24). Which row is the pinned 5-12-13 witness?',
            solution: [
              'Drop to the foot M on the x-axis and run Pythagoras at the right angle: OP² = |x|² + |y|² — signs die in the square.',
              'Take (−9, 12): 9² + 12² = 81 + 144 = 225 = 15², so OP = 15 exactly — the 9-12-15 triple.',
              'Take (−5, −12): 5² + 12² = 25 + 144 = 169 = 13², so OP = 13 — the pinned 5-12-13 witness.',
              'Take (7, 24): 7² + 24² = 49 + 576 = 625 = 25², so OP = 25 exactly — the 7-24-25 triple.',
              'Check the pattern: three perfect-square landings, three Pythagorean triples — the exam\u2019s fingerprints, all three engine-verified.',
            ],
            answer: 'OP(−9, 12) = 15; OP(−5, −12) = 13, the pinned 5-12-13; OP(7, 24) = 25.',
            figures: [
              {
                caption: 'Solved on the figure: the three origin-distance triangles drawn true to scale, each at its own scale — legs 9 and 12 with hypotenuse 15, the pinned 5-12-13 with hypotenuse 13, legs 7 and 24 with hypotenuse 25, each right angle at the drop foot.',
                svg: cg101S2(),
              },
            ],
          },
          {
            q: 'Explain why (0, 4), (−7, 0) and (0, 0) belong to no quadrant, name the axis each lies on, and state what the nonzero coordinates still report.',
            solution: [
              'Run the sign passport on each: the passport needs the SIGN of every coordinate, and zero has no sign — one or both tests come back undecided.',
              'Take (0, 4): the zero abscissa pins the point to Y′OY, four units up the upper arm; no quadrant.',
              'Take (−7, 0): the zero ordinate pins the point to X′OX, seven units out the left arm; no quadrant.',
              'Take (0, 0): both coordinates zero — the origin, on BOTH axes at once, the only such point; no quadrant, doubly.',
              'Read what survives: (0, 4) still reports upper (ordinate +), (−7, 0) still reports left (abscissa −), and the origin reports distance 0 from every axis.',
              'Hence the boundary law: zero address ⇒ axis point ⇒ no quadrant — Equation (1.2)\u2019s third clause, engine-pinned on exactly these three.',
            ],
            answer: 'All three carry a zero, so all three fail the sign tests: (0, 4) on Y′OY upper, (−7, 0) on X′OX left, (0, 0) on both — no quadrant for any; the surviving coordinates still say upper and left.',
          },
          {
            q: 'The point (2, 3) is moved 4 units right and 2 units down. Give the new address, verify it by the two legs, and give the move that returns it.',
            solution: [
              'Name the move: 4 right and 2 down is the pair (h, k) = (4, −2) — the minus sign does the downward work.',
              'Run the machine: (2, 3) + (4, −2) = (2 + 4, 3 − 2) = (6, 1) — the pinned slide.',
              'Check by the legs: (2, 3) → (6, 3) → (6, 1) — the horizontal leg moves only the abscissa, the vertical leg only the ordinate.',
              'Run the reversal: (6, 1) + (−4, 2) = (2, 3) — four left, two up, back home exactly.',
            ],
            answer: 'New address (6, 1); the leg route (2, 3) → (6, 3) → (6, 1) verifies it; the return move is (h, k) = (−4, 2).',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Reflect (−2, −3) in the x-axis, in the y-axis and in the line y = x; name each image\u2019s quadrant; and show that the swap machine applied twice returns the original point.',
            solution: [
              'Run the x-axis machine: flip the ordinate — (−2, −3) → (−2, 3); the passport (−, +) says quadrant II.',
              'Run the y-axis machine: flip the abscissa — (−2, −3) → (2, −3); the passport (+, −) says quadrant IV.',
              'Run the swap machine: exchange the entries — (−2, −3) → (−3, −2); the passport (−, −) says quadrant III.',
              'Apply the swap twice: (−2, −3) → (−3, −2) → (−2, −3) — the second swap undoes the first, because exchanging entries is its own inverse.',
              'Check the census of the images: three distinct pairs, three distinct points in three different quadrants — the wheel\u2019s one-sign-at-a-time walk confirming every image.',
            ],
            answer: 'Images (−2, 3) in II, (2, −3) in IV, (−3, −2) in III; the swap applied twice returns (−2, −3) — the machine is self-inverse.',
            figures: [
              {
                caption: 'Solved on the figure: the reflection census on our own witness (−2, −3) drawn true to scale at 28 pixels per unit — three mirrors, three images with their quadrant verdicts, and each dashed connector perpendicular to and halved by its mirror.',
                svg: cg101S3(),
              },
            ],
          },
          {
            q: 'A point P lies in quadrant II at distance 7 from the y-axis and 24 from the x-axis; a point Q lies in quadrant IV at distance 20 from the y-axis and 21 from the x-axis. Write both addresses and compute both origin distances.',
            solution: [
              'Convert distances to signs first: quadrant II means x < 0 with y > 0; quadrant IV means x > 0 with y < 0.',
              'Take P: |x| = 7 with x < 0 gives x = −7, and |y| = 24 with y > 0 gives y = 24 — the address is (−7, 24).',
              'Pythagoras for P: OP² = 7² + 24² = 49 + 576 = 625 = 25², so OP = 25 exactly.',
              'Take Q: |x| = 20 with x > 0 and |y| = 21 with y < 0 — the address is (20, −21).',
              'Pythagoras for Q: OQ² = 20² + 21² = 400 + 441 = 841 = 29², so OQ = 29 exactly.',
              'Check the discipline: the quadrant chose the signs, the distances chose the sizes — the address assembles from the two halves, and the squares swallow the signs again.',
            ],
            answer: 'P(−7, 24) with OP = 25; Q(20, −21) with OQ = 29 — two more perfect-square landings.',
          },
          {
            q: 'Without plotting anything, classify by the product xy and then by the passport: (−4, −9), (5, −6), (−1, 8), (2, 7) — state the quadrant of each.',
            solution: [
              'Recall Equation (1.2): xy > 0 means the signs agree — I or III; xy < 0 means they disagree — II or IV; xy = 0 would mean an axis, and no address here carries a zero.',
              'Take (−4, −9): (−)(−) = + narrows to I or III, and the passport (−, −) settles it — quadrant III.',
              'Take (5, −6): (+)(−) = − narrows to II or IV, and the passport (+, −) settles it — quadrant IV.',
              'Take (−1, 8): (−)(+) = − narrows to II or IV, and the passport (−, +) settles it — quadrant II.',
              'Take (2, 7): (+)(+) = + narrows to I or III, and the passport (+, +) settles it — quadrant I.',
              'Hence the two-move routine: the product halves the wheel, the passport finishes the job — no plotting anywhere.',
            ],
            answer: '(−4, −9) → III; (5, −6) → IV; (−1, 8) → II; (2, 7) → I.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'A frame\u2019s second axis leans 60° off the vertical, sharing the x-axis with the rectangular frame. Show that the point whose rectangular address is (4, 3) carries the oblique address (−1.1961524, 6), and explain what the negative abscissa teaches.',
            solution: [
              'Set up the oblique reading: b units along the leaning axis and then a units along the shared x-axis must land on the same point.',
              'Split vertically: the leaning axis carries b·cos60° of height, and cos60° = 0.5, so b·0.5 = 3 gives b = 6 exactly.',
              'Split horizontally: the leaning axis also carries b·sin60° = 6 × 0.8660254 = 5.1961524 rightward, so a + 5.1961524 = 4 gives a = −1.1961524.',
              'Check the construction: 6 units along the lean reaches the waypoint, then 1.1961524 units LEFT lands on P — the negative sign doing the leftward work.',
              'Hence the lesson: a point visibly right of the y-axis carries a NEGATIVE abscissa in the oblique frame — signs stop meaning direction when axes stop being perpendicular, and this book keeps the rectangular frame.',
            ],
            answer: 'b = 6 exactly (cos60° = 0.5) and a = 4 − 6·sin60° = −1.1961524: the oblique address is (−1.1961524, 6) — a rightward point with a negative abscissa.',
            figures: [
              {
                caption: 'Solved on the figure: the oblique frame at lean 60° drawn true to scale at 52 pixels per unit — the 6-unit run along the leaning axis to the waypoint and the 1.1961524-unit leftward leg to P, against the rectangular drops OM = 4 and MP = 3.',
                svg: cg101S4(),
              },
            ],
          },
          {
            q: 'Prove that reflection in the line y = −x sends (a, b) to (−b, −a); verify on (−3, 5); and name the two rank-one machines whose composition is this reflection.',
            solution: [
              'State the mirror\u2019s geometry: the line y = −x runs in the direction (1, −1), and the connector of a reflection in it must run perpendicular to that — direction (1, 1) — and be halved by the mirror.',
              'Propose the image (−b, −a) and check the halving: the midpoint of (a, b) and (−b, −a) is ((a − b)/2, (b − a)/2), and (b − a)/2 = −(a − b)/2 puts the midpoint exactly on y = −x.',
              'Check the perpendicularity: the join from (a, b) to (−b, −a) runs (a + b, b + a) — direction (1, 1) — and (1, 1) is perpendicular to the mirror\u2019s (1, −1); both reflection conditions hold.',
              'Verify on the witness: (−3, 5) → (−5, 3); the midpoint is (−4, 4), which satisfies 4 = −(−4), and the join direction (−2, −2) is parallel to (1, 1) — perpendicular to the mirror.',
              'Name the composition: swap the pair to (b, a), then apply the double flip to (−b, −a) — reflection in y = −x is the swap machine composed with the half-turn, both rank-one.',
            ],
            answer: 'y = −x sends (a, b) → (−b, −a); witness (−3, 5) → (−5, 3) with midpoint (−4, 4) on the mirror; it is the swap composed with the double flip.',
          },
          {
            q: 'Count the lattice points (both coordinates integers) on the boundary of the square with corners (±4, ±4), and in its interior; verify the total against 9 × 9.',
            solution: [
              'Split the census: boundary points are those with the larger of |x|, |y| equal to 4; interior points are those with |x| ≤ 3 and |y| ≤ 3 both.',
              'Count the interior: x and y each run −3 to 3 — seven values each — so 7 × 7 = 49 interior points.',
              'Count one side: the bottom side y = −4 carries x = −4 to 4 — nine lattice points; four sides give 4 × 9 = 36.',
              'Correct the corners: each corner was counted on two sides, and there are four corners — 36 − 4 = 32 boundary points.',
              'Verify the total: 49 + 32 = 81 = 9 × 9 — every lattice point of the 9-by-9 block classified exactly once, the census closing with no remainder.',
            ],
            answer: 'Boundary 32, interior 49, total 81 = 9 × 9.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'A point P is known to lie at distance 3 from the y-axis and distance 5 from the x-axis. List every address P could carry, name each one\u2019s quadrant, compute the origin distance of each, and state the single fact that lets four different addresses share one origin distance.',
            solution: [
              'Convert distances to absolute values: |x| = 3 and |y| = 5, so each coordinate has two sign choices — 2 × 2 = 4 candidates.',
              'List them with their passports: (3, 5) in I, (−3, 5) in II, (−3, −5) in III, (3, −5) in IV — the four sign-cousins of one pair of sizes.',
              'Compute the origin distances: every candidate gives OP² = 3² + 5² = 9 + 25 = 34, so OP = the square root of 34 = 5.8309519 for all four.',
              'Name the fact: OP reads squares only — x² + y² — so the signs vanish inside the squares; the quadrant lives in the signs, the distance lives in the squares.',
              'Check the honesty: 34 is not a perfect square, and the answer says so — 5.8309519 to seven decimals, an irrational distance reported without embarrassment.',
            ],
            answer: 'Addresses (3, 5), (−3, 5), (−3, −5), (3, −5) in quadrants I, II, III, IV; each at OP = sqrt(34) = 5.8309519 — OP reads squares, so the quadrant is invisible to it.',
          },
          {
            q: 'Start at (2, 3): reflect in the line y = x, then translate 4 right and 2 down, then reflect in the x-axis. Find the finishing address, name its quadrant status, give the shortest return sequence to (2, 3), and state what the middle landing teaches about zero addresses.',
            solution: [
              'Run machine one, the swap: (2, 3) → (3, 2).',
              'Run machine two, the slide: (3, 2) + (4, −2) = (7, 0).',
              'Run machine three, the flip: (7, 0) → (7, 0) — the ordinate is ZERO, the point sits ON the x-axis, and a mirror fixes its own points.',
              'So the finishing address is (7, 0): an axis point, in NO quadrant — the zero-address law catching the composition mid-flight.',
              'Plan the return: undo the third machine first — here a no-op, since (7, 0) is its own image; then slide (−4, 2) to reach (3, 2); then swap to reach (2, 3).',
              'Hence the teaching: a composition of coordinate machines can LAND on the boundary, where one of the machines goes silent — and the shortest return is the reverse run, slide-then-swap.',
            ],
            answer: 'Finishing address (7, 0) — on the x-axis, no quadrant, fixed by the final reflection; the return: translate (−4, 2) to (3, 2), then swap to (2, 3).',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The address machine',
      latex: 'P = (x, y), \\qquad OM = x \\ \\text{(along } X\'OX\\text{)}, \\qquad MP = y \\ \\text{(the perpendicular drop)}',
      note: 'Equation (1.1): the abscissa is read along the x-axis to the foot M of the drop, the ordinate is the drop\u2019s signed length; abscissa first, ordinate second, always. Witness: P(4, 3) gives OM = 4, MP = 3, with the cross-drop PN = 4 confirming (Figure F1); the drops are perpendicular — the address is a signed-distance certificate.',
    },
    {
      kind: 'formula',
      name: 'The quadrant sign census',
      latex: '\\text{I } (+, +), \\quad \\text{II } (-, +), \\quad \\text{III } (-, -), \\quad \\text{IV } (+, -) \\quad \\text{(counterclockwise from I)}',
      note: 'the sign pair names the region with no measurement; compressed: xy > 0 in I and III, xy < 0 in II and IV, xy = 0 on an axis — no quadrant (Equation (1.2)); witnesses (3, 2), (−3, 2), (−3, −2), (3, −2) on the wheel of Figure F2; the axis census (0, 4), (−7, 0), (0, 0) pinned by Figure F3.',
    },
    {
      kind: 'formula',
      name: 'Distances from the axes',
      latex: 'd(P,\\, X\'OX) = |y|, \\qquad d(P,\\, Y\'OY) = |x|',
      note: 'the distance from an axis is the OTHER coordinate\u2019s absolute value — never reversed; witness: P(−3, 5) sits 3 from the y-axis and 5 from the x-axis (and 6, −2 sits 2 from the x-axis, 6 from the y-axis); the drops already carry the readings, Equation (1.3)\u2019s first two clauses.',
    },
    {
      kind: 'formula',
      name: 'The origin distance',
      latex: 'OP = \\sqrt{x^{2} + y^{2}}',
      note: 'Pythagoras at the drop foot — the frame\u2019s first distance theorem, proved in the derivation and quadrant-blind: signs die in the square. Witnesses: (−5, −12) → 5² + 12² = 169 = 13² (the pinned 5-12-13); our own (−9, 12) → 15 and (7, 24) → 25; and the four sign-cousins of (3, 5) all at OP = sqrt(34) = 5.8309519.',
    },
    {
      kind: 'formula',
      name: 'The reflection machines',
      latex: '(a, b) \\to (a, -b), \\qquad (a, b) \\to (-a, b), \\qquad (a, b) \\to (b, a)',
      note: 'in the x-axis the ordinate flips; in the y-axis the abscissa flips; in y = x the pair swaps — Equation (1.4)\u2019s first three clauses, proved from the perpendicular-bisector definition and safe to run blind. Pinned witness: (−3, 5) → (−3, −5), (3, 5), (5, −3). The fourth mirror y = −x sends (a, b) → (−b, −a), witness (−3, 5) → (−5, 3); a point on a mirror is its own image.',
    },
    {
      kind: 'formula',
      name: 'The translation machine',
      latex: '(x, y) + (h, k) = (x + h, \\; y + k)',
      note: 'the move h right and k up adds componentwise — Equation (1.4)\u2019s fourth clause; the pinned slide (2, 3) + (4, −2) = (6, 1) reverses exactly: (6, 1) + (−4, 2) = (2, 3); second witness (−2, 4) + (−5, 3) = (−7, 7); the legs cannot interfere — the horizontal leg moves only the abscissa, the vertical only the ordinate.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'rectangular (Cartesian) coordinate system', def: 'The frame of two fixed perpendicular number lines X′OX and Y′OY meeting at the origin O, with a common unit and fixed positive directions, installed on a plane so that every point carries the ordered pair (x, y) as its address. RECTANGULAR names the right angles; CARTESIAN names the 1637 program. The formal definition is the lesson\u2019s first callout, the law is Equation (1.1), and the honest comparison with oblique frames (Figure F7) is why the perpendicularity is load-bearing.' },
        { term: 'axes of coordinates', def: 'The two lines X′OX (the x-axis) and Y′OY (the y-axis), each a number line with its positive arm (OX, OY) and negative arm (X′O, Y′O). They are the frame\u2019s seams: every quadrant borders two of them, no quadrant contains any of them, and the zero-address law makes each of their points an axis point belonging to no quadrant.' },
        { term: 'origin', def: 'The point O where the axes meet: the zero of both scales at once, the address (0, 0), the only point of the plane that belongs to both axes, and the frame\u2019s anchor for every distance reading. Its distance from every axis and every mirror is 0, and reflections and translations that would move it keep it fixed unless the move touches O itself.' },
        { term: 'abscissa', def: 'The first entry x of the address: the signed distance OM from the origin to the foot M of the perpendicular drop on X′OX — positive rightward, negative leftward. Latin for cut off. The distance of P from the y-axis is the abscissa\u2019s absolute value |x| — the OTHER coordinate\u2019s size, a pairing every exam question quietly tests.' },
        { term: 'ordinate', def: 'The second entry y of the address: the signed length MP of the perpendicular drop from P to the x-axis — positive upward, negative downward. From linea ordinata applicata, the applied line the medieval geometers raised at the foot. The distance from the x-axis is |y|; a zero ordinate pins the point to the x-axis and kills its quadrant membership.' },
        { term: 'ordered pair', def: 'The pair (x, y) written abscissa first, ordinate second — the ORDER is the law. The one-to-one census (proved at the drops) makes the dictionary perfect: distinct pairs name distinct points and no point carries two addresses; the four unit stations (1, 0), (0, 1), (−1, 0), (0, −1) are the smallest witness, and (2, 3) versus (3, 2) is the standing warning.' },
        { term: 'quadrant', def: 'One of the four regions into which the two axes divide the rest of the plane, numbered counterclockwise from the upper right: I (+, +), II (−, +), III (−, −), IV (+, −). Exactly one sign flips at each step of the walk; the product xy is positive in I and III, negative in II and IV; and a zero in either coordinate means the point is on an axis, in NO quadrant.' },
        { term: 'the sign passport', def: 'The two-question machine that names regions: is the abscissa positive, is the ordinate positive — the two answers in order spell the quadrant\u2019s name. It runs on signs alone, at any scale, with no plotting; the census\u2019s checksum is the product xy (Equation (1.2)), and its boundary clause is the zero-address law that Figure F3 stamps on (0, 4), (−7, 0) and (0, 0).' },
        { term: 'oblique coordinates', def: 'The addressing that results when the second axis leans off the vertical: still lawful, no longer a certificate. The same point P(4, 3) of the rectangular frame carries (2.2679492, 3.4641016) in a frame leaning 30 degrees and (−1.1961524, 6) in one leaning 60 degrees — computed, drawn, and rejected: entries stop being perpendicular distances and signs stop meaning direction. Rectangularity is the choice that keeps the address honest.' },
        { term: 'the coordinate machines', def: 'The frame\u2019s first moving parts, all pure arithmetic: the sign passport (region naming), the distance readings (|x|, |y| from the axes; the square root of x² + y² from the origin), the reflection machines (flip the ordinate, flip the abscissa, swap the pair), and the translation machine (add the move componentwise). Equation (1.4) carries all four; every later machine of this book — distance, section, area, centres, loci, shift of origin — is one of these, grown.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The fold installed the instrument: two fixed perpendicular number lines X′OX and Y′OY meeting at the origin, the perpendicular drops reading OM = x and MP = y, the ordered pair written abscissa-first, and the one-to-one census proved in both directions at the drops — with the oblique frames of Figures F7 and S4 priced and refused. The sign census named the wheel: I (+, +), II (−, +), III (−, −), IV (+, −) counterclockwise, one sign flipping per step, the passport compressed to xy and closed by the zero-address law that leaves (0, 4), (−7, 0) and (0, 0) on the seams. The distance readings came next: |y| and |x| from the axes on the witness (−3, 5), and the frame\u2019s first theorem at the origin — OP = the square root of x² + y², pinned at (−5, −12) → 13. The machines moved points: (−3, 5) visited three mirrors and returned (−3, −5), (3, 5), (5, −3); (2, 3) slid to (6, 1) and back. And the practice bound it: the five-step plot, the no-collision audit, the 1637 history told once, the school register honored. Next lesson the frame points at itself: distance between two arbitrary points, section formulas, polygon areas — the same right triangle of Figure F6, drawn between new feet. The instrument is yours now; 1.2 simply runs it harder.',
    },

/* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}

export const lessonCg102: Lesson = {
  id: 'cg-distance-section-and-the-area-of-a-polygon',
  number: '1.2',
  title: 'Distance, Section and the Area of a Polygon',
  concepts: ['the distance formula', 'the section formula', 'internal division', 'external division', 'the lambda form', 'shoelace area', 'collinearity test', 'Apollonius in coordinates'],
  objectives: [
    'Prove the distance formula from Pythagoras (Geometry 4.4) by building the axis-corner right triangle between two addresses, then run it on the pinned witnesses 5, 5, sqrt(80) = 8.9442719 and 17 — spotting the triples 3-4-5, 5-12-13 and 8-15-17 before any root is evaluated',
    'Classify triangles by their computed sides — the isosceles (6, 5, 5) witness at (0, 0), (6, 0), (3, 4), the right 5-12-13 witness at (2, 2), (7, 2), (2, 14) and the scalene witness at C(−0.25, 2.9895652) — and prove the equilateral impossibility: rational vertices force a rational shoelace area, while (sqrt(3)/4)a² is irrational for every nonzero rational side',
    'Prove the section formula by the similar-triangle perpendiculars, then compute internal divisions: the pinned 1:2 split of (0, 0) and (6, 9) landing at (2, 3) with AP = sqrt(13) = 3.6055513 and PB = 2sqrt(13) = 7.2111026, the midpoint as the 1:1 case at (3, 4.5), the two trisection points (1, 2) and (2, 4), and the ratio in which a line cuts a segment',
    'Run the external division machine — proved by the route that makes B divide AP internally in (m−n) : n — land the pinned witness (−6, −9), operate the lambda form with lambda > 0 internal and lambda < 0 external, and flag honestly the case m = n where the denominator dies and no external point exists',
    'Compute areas by the shoelace: prove the triangle formula by the trapezium decomposition, respect the walking order and signed area, certify collinearity as area zero (the near-miss 1 against the exact 0), measure the pinned pentagon at 14.5, and test parallelograms and rectangles by their diagonals 8.9442719 versus 5.6568542 and the shared 7.2111026',
    'Deploy the two optimization machines: Apollonius proved by placement (D at the origin, B(−k, 0), C(k, 0)) and certified at 28 = 2(10 + 4), and the reflection machines pricing min(PR + RQ) at 7.2111026 and max |PR − RQ| at 6.3245553 — closing with the parameter-free area that ignores its parameter t entirely',
  ],
  prerequisites: ['cg-axes-quadrants-and-the-address-of-a-point', 'geo-pythagoras-proved-the-theorem-earned', 'geo-the-midpoint-theorem-and-the-trapezium'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the three metric questions                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 1.1 installed an instrument; this lesson points it at the three questions the plane exists to answer. How FAR apart are two points? In WHAT RATIO does a point split the segment between two others? What AREA does a ring of points enclose? Every schoolroom answer to all three is a formula, and every formula here is priced from the same raw material: two addresses. No rulers, no protractors, no measurement of any kind — the abscissa and the ordinate of two ordered pairs contain, between them, every distance, every ratio and every polygon area in the plane. That is the promise of this lesson, and it is not rhetoric: each of the three metric formulas below will be PROVED from the frame of 1.1 — the distance formula from Pythagoras itself, exactly as Geometry 4.4 earned it; the section formula from the similar-triangle perpendiculars that the drop machinery builds for free; the shoelace from the trapezium areas that Geometry 6.2 already taught the book to love. The coordinate frame is not a picture of geometry; after this lesson it is the ENGINE of it.',
    },
    {
      kind: 'para',
      text: 'The plan is five moves and a curiosity. First, the distance formula: the axis-corner right triangle, the triple-spotting discipline that lands exact answers (3-4-5, 5-12-13, 8-15-17), the triangle-type checks that let three computed sides name a triangle isosceles, right or scalene — and the equilateral impossibility, a genuine little theorem proving that no nondegenerate equilateral triangle can have all-rational vertices. Second, the fold section on INTERNAL DIVISION: the section formula proved by parallel perpendiculars, the midpoint as its 1:1 case, the trisection points, the lambda form that compresses the whole machine into one parameter, and the ratio in which a line cuts a segment. Third, the fold section on EXTERNAL DIVISION: the m−n formula proved by a route that reuses the internal machine, the witness that turns out to be a reflection, and the honest flag for the case m = n where the formula\u2019s denominator dies and no external point exists. Fourth, the shoelace: the trapezium-decomposition proof, signed area and walking order, collinearity as area zero, the pentagon that lands on a half-unit, and the diagonal tests that certify parallelograms and rectangles from coordinates alone. Fifth, two optimization machines: Apollonius\u2019 median theorem proved by a placement trick, and the reflection machines that price the shortest bent path and the longest difference. Then the curiosity: a triangle whose area is 4 no matter what its parameter t is — and the exam shapes that dress all of it for the paper. Every number below was computed by the chapter\u2019s pin engine before this prose existed; the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the distance formula, proved at the corner                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Distance Formula' },
    {
      kind: 'para',
      text: 'Lesson 1.1 could measure only a privileged distances: from a point to the two axes (the drops, |x| and |y|) and from a point to the origin (Pythagoras at the drop foot). Every one of those ran to an AXIS. The question that makes this lesson a lesson is the general one: what is the distance between two arbitrary points A(x₁, y₁) and B(x₂, y₂) — neither of which owes anything to an axis? The answer is already sitting inside the frame, and the trick for seeing it is one construction old enough to have a name: build the CORNER. From A run horizontally until you stand on the same vertical as B; from B run vertically until you stand on the same horizontal as A. The two short runs meet at a point C — the axis-corner — and they meet, by construction, at a right angle. The frame of 1.1 manufactures right triangles between any two addresses whatsoever, and Geometry 4.4 already proved the only theorem a right triangle needs. The distance formula is Pythagoras wearing coordinates — nothing more, and, as the derivation now shows, nothing less.',
    },
    {
      kind: 'derivation',
      title: 'The distance formula, proved from Pythagoras',
      statement: 'Claim: the distance between A(x₁, y₁) and B(x₂, y₂) equals the square root of (x₂ − x₁)² + (y₂ − y₁)² — computed from the addresses alone, in every quadrant, with no measurement.',
      steps: [
        {
          label: 'Build the axis-corner',
          formula: 'C = (x_2,\\ y_1), \\qquad AC \\text{ horizontal}, \\quad CB \\text{ vertical}',
          explanation: 'From A(x₁, y₁) run horizontally to the vertical line through B: that lands exactly at (x₂, y₁) — the point C. The leg AC is horizontal, the leg CB is vertical, and a horizontal line meets a vertical line at a right angle: the corner is a genuine right triangle, built for free by the frame, in whatever quadrant the points happen to live.',
        },
        {
          label: 'Name the two legs',
          formula: 'AC = |x_2 - x_1|, \\qquad CB = |y_2 - y_1|',
          explanation: 'Each leg is a single-coordinate distance — the kind 1.1 already certified. AC is the signed gap between the two abscissas; CB is the signed gap between the two ordinates; the absolute values are the honest lengths. The pinned witness of Figure F1: A(−2, 3), B(6, −1) gives legs 8 and 4 — and notice B sits BELOW the axis while A sits above it, which costs the construction nothing.',
        },
        {
          label: 'Apply Pythagoras at the corner',
          formula: 'AB^{2} = AC^{2} + CB^{2} = (x_2 - x_1)^{2} + (y_2 - y_1)^{2}',
          explanation: 'Geometry 4.4 earned this step: the square on the hypotenuse equals the squares on the legs, at the right angle C. The absolute values square to the same things the signed differences do — the signs die here, which is why the formula never asks which quadrant anyone is in.',
        },
        {
          label: 'Take the positive root',
          formula: 'd(A, B) = \\sqrt{(x_2 - x_1)^{2} + (y_2 - y_1)^{2}}',
          explanation: 'Distance is a length, so it is the NONNEGATIVE root. The square root of a sum of squares is symmetric in A and B — swapping the two points flips both differences\u2019 signs and changes nothing — so d(A, B) = d(B, A) falls out of the formula rather than being assumed.',
        },
        {
          label: 'Audit on the pinned witnesses',
          formula: 'd((0,0), (3,4)) = 5, \\quad d((1,2), (4,6)) = 5, \\quad d((-2,3), (6,-1)) = \\sqrt{80}, \\quad d((0,0), (8,15)) = 17',
          explanation: 'Four witnesses, two of them triples: 3-4-5 twice (the second shifted, proving the formula travels — distance is translation-blind), then the 8-by-4 corner landing on the square root of 80, then 8-15-17 landing exactly on 17. The census of the next block reads these four again, slowly.',
        },
      ],
      result: 'The distance formula is Pythagoras at the axis-corner, and it inherits everything Pythagoras earned in Geometry 4.4: validity in every quadrant, symmetry in the two points, and exactness — the formula computes what IS, radical or integer, without a single measurement.',
    },
    {
      kind: 'equation',
      latex: 'd(A, B) = \\sqrt{(x_2 - x_1)^{2} + (y_2 - y_1)^{2}} \\;\\ge\\; 0, \\qquad d(A, B) = d(B, A) \\tag{1.5}',
      note: 'The distance law of the frame: subtract in the same order inside each square, add the squares, root, keep the nonnegative value. Witness of Figure F1: A(−2, 3) to B(6, −1) — legs 8 and 4, distance the square root of 80 = 4√5 ≈ 8.9442719, irrational and exact at once. The formula is quadrant-blind: only the two drops decide.',
    },
    {
      kind: 'figure',
      caption: 'The axis-corner right triangle behind the distance formula, true to scale at 40 pixels per unit. From A(−2, 3) the horizontal leg runs 8 units to the corner C(6, 3); from C the vertical leg drops 4 units to B(6, −1) — crossing the x-axis on the way down, which troubles nothing. Pythagoras at the red right angle prices the hypotenuse: 8² + 4² = 80, so AB = √80 = 4√5 ≈ 8.9442719. One point above the axis, one below, and the corner still lands in the two legs — the formula never asks the quadrant.',
      svg: cg102F1(
        'The axis-corner right triangle behind the distance formula: A(−2, 3) and B(6, −1) joined by the hypotenuse, the corner built at C(6, 3) with legs 8 and 4, and the distance sqrt(80) = 4√5 ≈ 8.9442719',
        'A gold coordinate frame with unit ticks. An orange hypotenuse joins A(−2, 3) to B(6, −1); an amber shaded right triangle fills the corner with legs 8 along the axis direction and 4 down, the right angle marked red at C(6, 3). Labels read the horizontal leg, the vertical leg, and AB = sqrt(80) = 4√5 ≈ 8.9442719, with footnotes explaining that the corner is manufactured from the two addresses and that signs die in the squares.',
      ),
    },
    {
      kind: 'para',
      text: 'The formula is five moves, and the moves deserve to be run as a discipline rather than admired as a display — because the exam pays for speed with accuracy, and the discipline is where the speed comes from. Subtract in ONE order (both differences from the same point to the same point), square (the order stops mattering the instant you do), add, root, and — the move that separates the efficient from the merely correct — SPOT THE TRIPLE before reaching for the root. A sum of two squares that lands on a perfect square is the exam\u2019s fingerprint: the question was built so the answer comes out exact, and the three triples that carry most of the load are 3-4-5, 5-12-13 and 8-15-17. When no triple lands — the square root of 80 in the pinned witness — the honest answer is the radical itself, simplified if it simplifies: 80 = 16 · 5, so the distance is 4√5, and 8.9442719 is an APPROXIMATION to it, never a replacement. The list below is the discipline; the illustrations run it at full length.',
    },
    {
      kind: 'list',
      marker: 'decimal',
      items: [
        'Subtract once, in one fixed order: x₂ − x₁ and y₂ − y₁, both differences travelling the same way — reversed pairs give the same squares, but a habit with one order catches sign slips before they happen.',
        'Square both differences: the signs die here — (−4)² and 4² are the same 16, which is why the formula is quadrant-blind and why |Δx|, |Δy| can replace the signed differences whenever the eye prefers lengths.',
        'Add the squares and AUDIT the sum: 9 + 16, 25 + 144, 64 + 225 — each is a perfect square (25, 169, 289), and each announces a Pythagorean triple: 3-4-5, 5-12-13, 8-15-17.',
        'If a triple lands, take the integer root and move on — exactness is the point. If none lands, simplify the radical by the largest square factor (√80 = 4√5) and leave it there.',
        'Refuse the decimal as a final answer: 8.9442719 is seven-decimal evidence about 4√5, not the value itself — quotes of it belong to prose and captions, the radical belongs in the answer.',
      ],
    },
    {
      kind: 'para',
      text: 'The triple census deserves its Illustration, because running the four pinned witnesses side by side shows the discipline working in four different registers: an origin triple, a travelling triple, an irrational that refuses the root, and a large triple that lands clean. Figure S1, drawn with the exercises below, lays all four corner triangles out to scale.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the pinned distance census, four corners in a row',
      steps: [
        'Take (0, 0) to (3, 4): the corner sits at (3, 0); legs 3 and 4; 3² + 4² = 9 + 16 = 25 = 5² — the 3-4-5 triple, distance 5 exactly.',
        'Take (1, 2) to (4, 6): differences 3 and 4 again — the SAME triple one unit right and two up; 25 = 5², distance 5. Distance is translation-blind: the formula counts gaps, not addresses.',
        'Take (−2, 3) to (6, −1): differences 8 and −4; 64 + 16 = 80. No triple — 80 = 16 · 5, so the distance is √80 = 4√5 ≈ 8.9442719, kept in radicals as the exact value.',
        'Take (0, 0) to (8, 15): 64 + 225 = 289 = 17² — the 8-15-17 triple, distance 17, the largest of the pinned witnesses.',
        'Check the symmetry clause on the irrational witness: running the subtraction the other way gives differences −8 and 4, squares unchanged — d(A, B) = d(B, A) without a second computation.',
      ],
      answer: 'The pinned census reads 5, 5, √80 = 4√5 ≈ 8.9442719, and 17 — two exact triples, one honest radical, and the symmetry clause verified on the worst case.',
    },
    {
      kind: 'para',
      text: 'Three computed sides do more than measure a triangle — they NAME it. The distance formula turns any three addresses into three side lengths, and the side lengths decide the type with no diagram and no doubt: two equal sides say isosceles, all three equal say equilateral, and the squares hold the right-angle test of Geometry 4.4 — a right angle lives exactly where the two shorter squares sum to the largest. The witnesses in the table below are the ones this lesson and its exercises will keep returning to: the isosceles family with sides 6, 5, 5; the right triangle carrying the full 5-12-13; and the scalene triangle whose third vertex C(−0.25, 2.9895652) sits on the radius-3 circle about the origin — two sides clean (2 and 3), the third the square root of 14 ≈ 3.7416574, no two equal, no square sum: scalene through and through.',
    },
    {
      kind: 'table',
      caption: 'Triangle-type witnesses: three addresses in, three side lengths out, one verdict each — every row engine-pinned.',
      head: ['Triangle', 'Vertices', 'Sides computed', 'Verdict'],
      rows: [
        ['isosceles', 'A(0, 0), B(6, 0), C(3, 4)', 'AB = 6, AC = √(9 + 16) = 5, BC = √(9 + 16) = 5', 'isosceles — twin legs 5, 5 on base 6; area 12 (census of the shoelace section)'],
        ['right', 'A(2, 2), B(7, 2), C(2, 14)', 'AB = 5, AC = 12, BC = √(25 + 144) = 13', 'right at A — 5² + 12² = 25 + 144 = 169 = 13², the 5-12-13 witness'],
        ['scalene', 'A(0, 0), B(2, 0), C(−0.25, 2.9895652)', 'AB = 2, AC = 3, BC = √14 ≈ 3.7416574', 'scalene — 2, 3, √14: no two equal, and 4 + 9 = 13 ≠ 14, no right angle'],
        ['equilateral attempt', 'A(0, 0), B(4, 0), C(2, 2√3)', 'AB = 4, AC = BC = √(4 + 12) = 4 — but the ordinate 2√3 = 3.4641016 is irrational', 'all sides 4, yet the third vertex is OFF the rational grid — see the impossibility below'],
      ],
    },
    {
      kind: 'para',
      text: 'The last row of the table is the door to a small theorem with a large moral. Suppose someone hands you three RATIONAL addresses — every coordinate a fraction — and claims they form an equilateral triangle. Two things are now simultaneously true and incompatible. First, the area: the shoelace formula of the later section computes area from the coordinates by subtracting, multiplying and halving — all rational operations — so the area of a rational-vertex triangle is a RATIONAL number, no matter how ugly. Second, the equilateral demand: an equilateral triangle of side a has area (√3/4)a² — and if a is rational and nonzero, that quantity is irrational, because √3 is irrational and no rational multiple of an irrational is rational. Rational area versus irrational area: the two cannot both hold, so the triangle cannot exist. The attempt in the table shows the escape hatch honestly — the third vertex C(2, 2√3) has to climb OFF the rational grid, its ordinate 3.4641016 irrational, before the three sides can all equal 4, and the area then lands at 4√3 = 6.9282032, irrational exactly as predicted.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The equilateral impossibility',
      text: 'No nondegenerate equilateral triangle has all three vertices at rational points. Proof in one breath: rational vertices make the shoelace area rational (it is built from the coordinates by rational operations); an equilateral triangle of rational side a ≠ 0 has area (√3/4)a², irrational since √3 is irrational; one area cannot be both. The witness (0, 0), (4, 0), (2, 2√3) pays the price openly: the third ordinate 2√3 = 3.4641016 leaves the grid, and the area 4√3 = 6.9282032 stays irrational — the impossibility visible in the arithmetic. The theorem is this book\u2019s first piece of honest NO: the frame is powerful, and the power has edges worth knowing.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The decimal is evidence, not the answer',
      text: 'The commonest distance-formula sin on a script: writing 8.9442719 (or worse, 8.94) where √80 = 4√5 belongs. The seven-decimal string is a certificate that the radical was EVALUATED; it is not the value. Unless the question demands a decimal — some applied ones do, and then say so — the exact radical is the answer, simplified by the largest square factor: √80 = 4√5, √52 = 2√13, √117 = 3√13. Keep the pinned seven-decimal forms for CHECKING (√80 ≈ 8.9442719, √52 ≈ 7.2111026, √13 ≈ 3.6055513) and for captions, never as the terminal value. Every exercise below that lands on a radical expects the radical.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE FOLD — internal division                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Internal Division' },
    {
      kind: 'para',
      text: 'The distance formula answered HOW FAR. The second metric question of the opening — in WHAT RATIO? — is the business of this fold, and it begins from a picture every geometer trusts: a point P sitting on the segment from A to B, with the two pieces it leaves behind in a fixed ratio AP : PB = m : n. The claim of the section formula is that the ratio alone pins P\u2019s address — no measuring of AP or PB required, only the four coordinates of the two ends and the two integers m, n. The proof is the proof the reference text built its section on, and this book will run it honestly: the same perpendicular drops that read addresses in 1.1 make two similar right triangles, the ratio climbs from the segment onto the drops and the feet, and the formula falls out. The pinned witness throughout is the 1:2 split of A(0, 0) and B(6, 9), which lands at P(2, 3) — the address Figure F2 draws and the derivation verifies by distance at the end.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Internal division',
      text: 'A point P is said to divide the segment joining A(x₁, y₁) and B(x₂, y₂) INTERNALLY in the ratio m : n when P lies on the segment AB and the lengths satisfy AP : PB = m : n. (Internal means strictly between: m, n > 0 and the walk from A to B passes through P, never past it.) The section formula computes the address: $P = \\left(\\dfrac{m x_2 + n x_1}{m + n},\\; \\dfrac{m y_2 + n y_1}{m + n}\\right)$ — Equation (1.6). The pinned witness: A(0, 0), B(6, 9) in the ratio 1 : 2 gives $P = \\left(\\tfrac{1 \\cdot 6 + 2 \\cdot 0}{3},\\; \\tfrac{1 \\cdot 9 + 2 \\cdot 0}{3}\\right) = (2, 3)$.',
    },
    {
      kind: 'figure',
      caption: 'The similar-triangles derivation at the pinned witness, true to scale at 30 pixels per unit. The orange segment runs from A(0, 0) to B(6, 9); the internal point P(2, 3) splits it 1 : 2. The perpendicular drops PM and BN land at M(2, 0) and N(6, 0) with red right angles, and because both drops are perpendicular to the same axis while the angle at A is shared, the small triangle APM is similar to the large triangle ANB — ratio 1 : 3 on every pair of sides: AM : AN = 2 : 6, MP : NB = 3 : 9, AP : AB = 1 : 3. The same 1 : 3 that governs the hypotenuses governs the feet and the drops, which is precisely why the ratio m : n can be read straight onto the coordinates.',
      svg: cg102F2(
        'The section formula derived from similar triangles: the pinned 1 : 2 split of A(0, 0) and B(6, 9) landing at P(2, 3), with the drops PM and BN making triangle APM similar to triangle ANB in the ratio 1 : 3',
        'A gold frame carrying an orange segment from the origin to B(6, 9) with the amber ratio badge 1:2 at P(2, 3). Dashed gold drops fall from P and B to the axis at M(2, 0) and N(6, 0) with red right angles; the small triangle APM is shaded amber and the large triangle ANB faintly shaded. A derivation panel on the right lists the similarity, the three 1 : 3 ratios, and the coordinate arithmetic x = (1·6 + 2·0)/3 = 2, y = (1·9 + 2·0)/3 = 3.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The section formula, proved by the parallel drops',
      statement: 'Claim: if P divides A(x₁, y₁), B(x₂, y₂) internally in the ratio m : n, then x-P = (m x₂ + n x₁)/(m + n) and y-P = (m y₂ + n y₁)/(m + n).',
      steps: [
        {
          label: 'Drop the perpendiculars',
          formula: 'AL \\perp X\'OX, \\quad PM \\perp X\'OX, \\quad BN \\perp X\'OX',
          explanation: 'Drop AL, PM and BN to the x-axis from all three stations. The three drops are parallel — each is perpendicular to the same axis — and the feet sit at the abscissas: L at x₁, M at the unknown x-P, N at x₂. This is the machinery of 1.1 doing new work: the drops are the only measuring sticks the proof will ever need.',
        },
        {
          label: 'Meet the drops with the horizontal through A',
          formula: '\\triangle APM \\sim \\triangle ABN, \\qquad \\text{ratio } \\frac{AP}{AB} = \\frac{m}{m+n}',
          explanation: 'The horizontal line through A meets the P-drop and the B-drop extended, building the two right triangles of Figure F2 — right angles at the shared horizontals, and the angle at A common to both. AA similarity hands over the ratio: since AP : PB = m : n, the whole is AB = AP + PB and AP/AB = m/(m + n).',
        },
        {
          label: 'Climb the ratio onto the feet',
          formula: '\\frac{x_P - x_1}{x_2 - x_1} = \\frac{m}{m + n} \\;\\Rightarrow\\; x_P = \\frac{m x_2 + n x_1}{m + n}',
          explanation: 'In the similar triangles the horizontal legs correspond: the gap from x₁ to the unknown x-P is the m/(m+n) part of the gap from x₁ to x₂. Solve the one linear equation: multiply out, carry the x₁ term across, and the abscissa formula appears — B weighted by m, A weighted by n, over m + n.',
        },
        {
          label: 'Repeat on the vertical side',
          formula: '\\frac{y_P - y_1}{y_2 - y_1} = \\frac{m}{m + n} \\;\\Rightarrow\\; y_P = \\frac{m y_2 + n y_1}{m + n}',
          explanation: 'The corresponding vertical legs — the drops themselves — carry the same ratio, and the same one linear equation gives the ordinate. Nothing in either argument used where the points sat: the formula is quadrant-blind, like the distance formula before it.',
        },
        {
          label: 'Verify the witness by distance',
          formula: 'AP = \\sqrt{13} \\approx 3.6055513, \\qquad PB = 2\\sqrt{13} \\approx 7.2111026',
          explanation: 'The formula claimed (2, 3) for the 1 : 2 split of (0, 0) and (6, 9); the distance formula now audits the claim: AP = the square root of 4 + 9 = √13 ≈ 3.6055513 and PB = the square root of 16 + 36 = √52 = 2√13 ≈ 7.2111026 — and 3.6055513 : 7.2111026 is exactly 1 : 2. Two formulas agreeing is the strongest certificate the frame can issue.',
        },
      ],
      result: 'The section formula (Equation (1.6)) is proved: the ratio m : n travels along the segment onto the drops and the feet by similarity, and the address of the dividing point is a weighted average of the two ends — B weighted by m, A weighted by n, the denominators simply m + n.',
    },
    {
      kind: 'equation',
      latex: 'P = \\left( \\frac{m x_2 + n x_1}{m + n},\\; \\frac{m y_2 + n y_1}{m + n} \\right) \\quad \\text{for } AP : PB = m : n, \\;\\; m, n > 0 \\tag{1.6}',
      note: 'The internal section formula. Read the weights honestly: m multiplies B, the FAR end; n multiplies A, the NEAR end — the coefficients cross. Family: m = n = 1 is the midpoint; 1 : 2 and 2 : 1 are the two trisection points. Witness: (0, 0) and (6, 9) split 1 : 2 land at (2, 3) with AP = √13 ≈ 3.6055513 and PB = 2√13 ≈ 7.2111026 — Figure F2.',
    },
    {
      kind: 'para',
      text: 'Two special ratios are worth naming before the family table collects them, because they carry most of the practical traffic. The MIDPOINT is the 1 : 1 case: m = n = 1 collapses the formula to the half-sums ((x₁ + x₂)/2, (y₁ + y₂)/2) — the most-used formula in all of coordinate geometry, and here it is not a separate memorized item but a clause of Equation (1.6). Its pinned witness: (0, 0) and (6, 9) have midpoint (3, 4.5). The TRISECTION points are the 1 : 2 and 2 : 1 cases: on the segment from (0, 0) to (3, 6), the 1 : 2 division lands at (1, 2) and the 2 : 1 division at (2, 4) — two points cutting the segment into three equal pieces, each one third of the whole. Notice the pairing: swapping m and n reflects the point through the midpoint, because swapping the weights swaps which end gets which weight, and (1, 2) with (2, 4) do indeed balance about (1.5, 3).',
    },
    {
      kind: 'table',
      caption: 'The section-formula family: every division machine is a costume of Equation (1.6) — with its pinned or computed witness.',
      head: ['Division', 'Ratio / parameter', 'Machine', 'Witness'],
      rows: [
        ['midpoint', 'm : n = 1 : 1', 'half-sums ((x₁+x₂)/2, (y₁+y₂)/2)', '(0, 0), (6, 9) → (3, 4.5)'],
        ['trisection, nearer A', '1 : 2', 'P = (B + 2A)/3', '(0, 0), (3, 6) → (1, 2)'],
        ['trisection, nearer B', '2 : 1', 'P = (2B + A)/3', '(0, 0), (3, 6) → (2, 4)'],
        ['internal m : n', 'm, n > 0', 'Equation (1.6)', '(0, 0), (6, 9) split 1 : 2 → (2, 3)'],
        ['external m : n', 'm ≠ n, point outside', 'Equation (1.7) — the next fold', '(0, 0), (6, 9) split 1 : 2 → (−6, −9)'],
        ['lambda, internal', 'λ > 0', 'P = (A + λB)/(1 + λ)', 'λ = 2 on (1, 2) → (4, 6): (3, 4.6666667)'],
        ['lambda, external', 'λ < 0, λ ≠ −1', 'same formula, λ negative', 'λ = −2 on (1, 2) → (4, 6): (7, 10)'],
        ['a line cuts a segment', 'ratio found backwards', 'solve for the cut point, then read AP : PB', 'x + y = 4 cuts (1, 1)–(5, 5) at (2, 2) in 1 : 3'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The coefficient cross — m weights B, n weights A',
      text: 'The single most expensive slip of the section: reading AP : PB = m : n as \u201cm weights A\u201d. It does not. In Equation (1.6) the coefficient of the FAR point B is m — the ratio label attached to the NEAR piece AP — and n lands on A. Check it on the witness: the 1 : 2 split of (0, 0) and (6, 9) gives (1·6 + 2·0)/3 = 2, which is NEARER A, exactly as a 1 : 2 demand requires — P has walked only one of the three parts. Had the coefficients not crossed, (2, 3) would have come out (4, 6) and the audit AP = √13, PB = 2√13 would have caught it. Every exercise answer below survives a distance audit; let the audit judge the order.',
    },
    {
      kind: 'para',
      text: 'The lambda form is the same machine with the ratio compressed into a single dial. Write the demand as AP : PB = λ : 1 — one parameter λ instead of two integers — and Equation (1.6) folds up to P = (A + λB)/(1 + λ): the endpoint A plus λ shares of the endpoint B, divided by the total weight 1 + λ. The dial has three regions worth knowing cold. λ > 0 is INTERNAL division — positive weights keep P between A and B, and λ = 1 is the midpoint again. λ = 0 is a degenerate special case worth a glance: P = A itself, zero parts of B. λ < 0, λ ≠ −1, is EXTERNAL division — P jumps off the segment — and that region belongs to the next fold, where it will be priced properly; one preview here: λ = −2 on the segment from (1, 2) to (4, 6) lands at (7, 10), beyond B, with the distances still in the 2 : 1 demand. And λ = −1 is the honest death of the dial: denominator 1 + λ = 0, no finite point — the external 1 : 1 impossibility, exactly the m = n flag of the next section wearing its other costume.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the lambda dial at λ = 2 and λ = −2',
      steps: [
        'Set the segment: A(1, 2), B(4, 6), and the demand AP : PB = λ : 1 with λ = 2 — P should sit two parts from A, one part from B.',
        'Run the lambda machine: P = (A + λB)/(1 + λ) = ((1, 2) + 2(4, 6))/3 = ((1 + 8)/3, (2 + 12)/3) = (3, 14/3) — the pinned landing (3, 4.6666667).',
        'Audit by distance: AP = the square root of 4 + 64/9 = 10/3, PB = the square root of 1 + 16/9 = 5/3 — ratio 2 : 1, exactly the demand; two formulas agree.',
        'Now the negative dial: λ = −2 gives P = ((1, 2) − 2(4, 6))/(−1) = (−7, −10)/(−1) = (7, 10) — off the segment, beyond B: the external region.',
        'Audit the external landing too: AP = the square root of 36 + 64 = 10, PB = the square root of 9 + 16 = 5 — ratio 2 : 1 preserved, with P outside. Same dial, two regions, one denominator that dies at λ = −1.',
      ],
      answer: 'λ = 2 lands internally at (3, 14/3) = (3, 4.6666667); λ = −2 lands externally at (7, 10); both audited at 2 : 1 by the distance formula — and λ = −1 is the death of the dial (denominator zero).',
    },
    {
      kind: 'para',
      text: 'The section formula also runs BACKWARDS, and the backwards run is a standard exam move: when a LINE cuts a segment at an unknown ratio, find the cut point first, then read the ratio from the two distances — or better, verify the ratio by running Equation (1.6) forwards and watching it reproduce the cut point. The pinned witness: the line x + y = 4 cuts the segment from (1, 1) to (5, 5). Both points lie on y = x, so the cut point satisfies x + x = 4: it is (2, 2) — and it is genuinely ON the segment, its coordinates between the ends\u2019. Now the distances: AP = the square root of 1 + 1 = √2 ≈ 1.4142136 and PB = the square root of 9 + 9 = 3√2 ≈ 4.2426407 — the ratio √2 : 3√2 = 1 : 3. The forward check: Equation (1.6) with m : n = 1 : 3 gives (1·5 + 3·1)/4 = 2 and (1·5 + 3·1)/4 = 2 — the cut point (2, 2) again, the circle closed. Illustration 3 walks it.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the ratio in which a line cuts a segment',
      steps: [
        'Set the players: the segment from A(1, 1) to B(5, 5) — both ends on y = x — and the cutting line x + y = 4.',
        'Find the cut point: on y = x the line demands x + x = 4, so x = 2 and the cut lands at P(2, 2); check it lies between the ends: 1 ≤ 2 ≤ 5 on both coordinates.',
        'Measure the two pieces: AP = √((2−1)² + (2−1)²) = √2 ≈ 1.4142136; PB = √((5−2)² + (5−2)²) = √18 = 3√2 ≈ 4.2426407.',
        'Read the ratio: AP : PB = √2 : 3√2 = 1 : 3 — the line cuts the segment in the ratio 1 : 3, P much nearer A.',
        'Close the circle forwards: the section formula with m : n = 1 : 3 returns ((1·5 + 3·1)/4, (1·5 + 3·1)/4) = (2, 2) — the cut point again, the backwards reading certified.',
      ],
      answer: 'The line x + y = 4 cuts the segment (1, 1)–(5, 5) at (2, 2) in the ratio 1 : 3 — measured as √2 : 3√2 and certified by running the section formula forwards to the same point.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE FOLD — external division                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'External Division' },
    {
      kind: 'para',
      text: 'The second fold lifts the restriction that P must sit between A and B. A point E divides the segment AB EXTERNALLY in the ratio m : n when E lies on the LINE through A and B — outside the segment, on one side or the other — with AE : EB = m : n. There are two outside positions, and the ratio decides which: when m < n the ratio demands the near piece smaller, so E sits beyond A (as with the pinned 1 : 2 witness, where the whole EB is twice the piece AE); when m > n, E sits beyond B. What is surprising is not that such points exist but that the ADDRESS is again forced by the four coordinates and the two integers — a second machine, Equation (1.7), whose denominator is m − n instead of m + n. And the derivation is not a new argument at all: it is the internal machine run on a cleverly renamed segment, which is the kind of economy this book exists to display.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'External division',
      text: 'A point E is said to divide the segment joining A(x₁, y₁) and B(x₂, y₂) EXTERNALLY in the ratio m : n when E lies on the line AB but outside the segment, with AE : EB = m : n and m ≠ n. The external section formula computes the address: $E = \\left(\\dfrac{m x_2 - n x_1}{m - n},\\; \\dfrac{m y_2 - n y_1}{m - n}\\right)$ — Equation (1.7). The pinned witness: A(0, 0), B(6, 9) divided externally 1 : 2 gives $E = \\left(\\tfrac{1 \\cdot 6 - 2 \\cdot 0}{1 - 2},\\; \\tfrac{1 \\cdot 9 - 2 \\cdot 0}{1 - 2}\\right) = (-6, -9)$ — the reflection of B in A.',
    },
    {
      kind: 'derivation',
      title: 'The external formula, proved by the internal route',
      statement: 'Claim: if E divides A(x₁, y₁), B(x₂, y₂) externally in the ratio m : n (m ≠ n), then E = ((m x₂ − n x₁)/(m − n), (m y₂ − n y₁)/(m − n)) — proved by making B an internal divider of a longer segment.',
      steps: [
        {
          label: 'Rename the segment (the case m > n, E beyond B)',
          formula: 'AE : EB = m : n, \\quad PB = EB, \\quad AP = AB + EB',
          explanation: 'E sits beyond B on the line. Look at the LONGER segment from A to E: it contains B as an honest internal point. Its pieces are AB and BP = EB, so whatever the external ratio says about AE and EB also says, internally, where B sits on AE. The external problem has become an internal one with different ends.',
        },
        {
          label: 'Convert the ratio',
          formula: 'AB : BP = (m - n) : n',
          explanation: 'From AE : EB = m : n write EB = (n/m)·AE, so AB = AE − EB = AE·(m − n)/m; hence AB : BP = (m − n)/m : n/m = (m − n) : n. B now divides the segment from A to E INTERNALLY in the ratio (m − n) : n — exactly the route the spec of this fold promised.',
        },
        {
          label: 'Run the internal machine on the renamed ends',
          formula: 'B = \\frac{(m - n)\\,E + n\\,A}{(m - n) + n} = \\frac{(m - n)\\,E + n\\,A}{m}',
          explanation: 'Equation (1.6), applied with ends A and E and ratio (m − n) : n, expresses the KNOWN point B in terms of the unknown E and the known A. The internal machine is being read backwards — no new formula, only new names.',
        },
        {
          label: 'Solve for E',
          formula: 'm\\,B = (m - n)\\,E + n\\,A \\;\\Rightarrow\\; E = \\frac{m\\,B - n\\,A}{m - n}',
          explanation: 'One linear move: multiply by m, isolate the (m − n)E term, divide. The external formula appears with its minus-sign structure in full view — the same weights m, n as the internal formula, but subtracted, over m − n. For m < n (E beyond A) the mirror argument makes A the internal divider of EB in the ratio (n − m) : m, and the algebra lands on the identical formula — so the machine is general, as the witness will now confirm from the other side.',
        },
      ],
      result: 'The external section formula (Equation (1.7)) is proved by reusing the internal one: the point outside is solved for by making the inner endpoint an internal divider of the extended segment. Internal and external division are one machine with two signs — plus for between, minus for outside.',
    },
    {
      kind: 'equation',
      latex: 'E = \\left( \\frac{m x_2 - n x_1}{m - n},\\; \\frac{m y_2 - n y_1}{m - n} \\right) \\quad \\text{for } AE : EB = m : n, \\;\\; m \\ne n \\tag{1.7}',
      note: 'The external section formula — Equation (1.6) with minus signs and the denominator m − n. The lambda dial of the previous fold is the same machine: P = (A + λB)/(1 + λ) with λ < 0. Witness: A(0, 0), B(6, 9) externally 1 : 2 lands at E(−6, −9), the mirror of B in A, with AE = 3√13 ≈ 10.8166538 and EB = 6√13 ≈ 21.6333077 — Figure F3.',
    },
    {
      kind: 'figure',
      caption: 'Internal and external division on one line, true to scale at 18 pixels per unit. The line through A(0, 0) and B(6, 9) carries the internal point P(2, 3) between them — ratio AP : PB = 1 : 2, denominator m + n = 3 — and the external point E(−6, −9) beyond A — ratio AE : EB = 1 : 2, denominator m − n = −1. The distance ledger on the right prices every piece in the same unit: AP = √13 ≈ 3.6055513, PB = 2√13 ≈ 7.2111026, AE = 3√13 ≈ 10.8166538, EB = 6√13 ≈ 21.6333077 — so AE : AP : PB = 3 : 1 : 2, one √13 ruler for the whole line. And the external landing is a reflection in disguise: E = 2A − B, with A itself the midpoint of EB.',
      svg: cg102F3(
        'One line, two machines: the internal 1 : 2 division of A(0, 0) and B(6, 9) landing at P(2, 3) between them, and the external 1 : 2 division landing at E(−6, −9) beyond A, with the distance ledger in multiples of sqrt(13)',
        'Faint axes behind a gold line running from E(−6, −9) up through A(0, 0) and P(2, 3) to B(6, 9), with faint dashed extensions at both ends. Ratio badges 1:2 hang at P (amber) and E (orange), the four points are ringed in their own colors, and a ledger panel on the right lists the four distances in sqrt(13) units with the reflection verdict E = mirror of B in A.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the pinned external witness, fully audited',
      steps: [
        'State the demand: E divides A(0, 0), B(6, 9) externally with AE : EB = 1 : 2 — the near piece smaller, so E should sit beyond A.',
        'Run Equation (1.7): E = ((1·6 − 2·0)/(1 − 2), (1·9 − 2·0)/(1 − 2)) = (6/(−1), 9/(−1)) = (−6, −9) — the pinned landing, in the expected region beyond A.',
        'Read the structure: E = 2A − B — the mirror of B in A. The external 1 : 2 demand ALWAYS reflects B across A, whatever the segment.',
        'Audit by distance: AE = √(36 + 81) = √117 = 3√13 ≈ 10.8166538; EB = √(144 + 324) = √468 = 6√13 ≈ 21.6333077; the ratio 10.8166538 : 21.6333077 is exactly 1 : 2.',
        'Audit the mirror route too: A should divide EB internally in (n − m) : m = 1 : 1 — the midpoint of E(−6, −9) and B(6, 9) is ((−6 + 6)/2, (−9 + 9)/2) = (0, 0) = A. Three machines, one point, zero gaps.',
      ],
      answer: 'The external 1 : 2 division of A(0, 0) and B(6, 9) is E(−6, −9) — the reflection of B in A, audited by distances 3√13 ≈ 10.8166538 and 6√13 ≈ 21.6333077 and by the midpoint route; Figure S3 lays the whole ruler out.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'When the denominator dies — the m = n flag',
      text: 'Set m = n in Equation (1.7) and the machine divides by zero: there is NO finite point that divides a segment externally in the ratio 1 : 1. The honest reading: AE : EB = 1 : 1 outside the segment would demand AE = EB from a point off the segment — impossible, since a point equidistant from A and B lies on the perpendicular bisector, and the only one of those ON the line AB is the midpoint itself, which is internal. The lambda dial flags it the same way at λ = −1. If an exam question asks for the external 1 : 1 division point, the correct answer is that none exists — and any option that supplies a finite address has already lost. The frame is honest about its edges; so should the reader be.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the shoelace and the area of a polygon                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Shoelace and the Area of a Polygon' },
    {
      kind: 'para',
      text: 'The third metric question — WHAT AREA? — has the most surprising answer of the three, because the surprise is how little machinery it needs. To price a polygon, the shoelace asks only for a WALK: list the vertices in order around the boundary, cross each abscissa with the next ordinate, cross each ordinate with the next abscissa, subtract the two totals, halve. No base, no height, no decomposition into triangles, no trigonometry — one alternating sum, valid for a triangle, a pentagon, or any simple polygon with any number of sides, convex or not. And like everything in this lesson the formula is not an incantation: it is the trapezium arithmetic of Geometry 6.2 wearing coordinates, and the proof below runs it honestly — two strips of area counted on the way out, one strip subtracted on the way back, and every drop cancelling in the expansion.',
    },
    {
      kind: 'figure',
      caption: 'The trapezium-decomposition proof of the shoelace, true to scale at 38 pixels per unit. The triangle A(1, 2), B(3, 7), C(5, 4) is walked with B the apex; the three drops AL, BM, CN (feet at the abscissas 1, 3, 5) raise three trapezia: ALMB with parallel sides 2 and 7 over the gap 2 (area 9), BMNC with sides 7 and 4 over the gap 2 (area 11), and ALNC with sides 2 and 4 over the gap 4 (area 12) — the dashed one, under the closing edge C→A, which must be SUBTRACTED. The two rising strips together cover the triangle plus the dashed strip, so Area = 9 + 11 − 12 = 8. Expanding kills every drop and every width and leaves one alternating sum of cross-products: the shoelace.',
      svg: cg102F4(
        'The trapezium decomposition proof of the shoelace: triangle A(1, 2), B(3, 7), C(5, 4) under three drops to the x-axis, with trapezia ALMB = 9 and BMNC = 11 counted positive and ALNC = 12 subtracted, giving area 8',
        'A gold x-axis with a pale vertical axis; three dashed perpendicular drops from A, B and C land at L, M and N. Two amber-tinted trapezia sit under the rising edges with plus labels 9 and 11; a dashed orange trapezium under the closing edge carries the minus 12; the triangle itself is outlined in bold orange. A derivation panel on the right prices the three trapezia, sums them to 8, and states the expanded cross-product form — the shoelace of Equation (1.8).',
      ),
    },
    {
      kind: 'derivation',
      title: 'The shoelace proved by the trapezium decomposition',
      statement: 'Claim: for a triangle walked A(x₁, y₁), B(x₂, y₂), C(x₃, y₃) with x₁ ≤ x₂ ≤ x₃ and B above AC, the area equals ½[x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)] — one alternating sum, sign set by the walking direction.',
      steps: [
        {
          label: 'Drop and strip',
          formula: 'AL \\perp X\'OX, \\quad BM \\perp X\'OX, \\quad CN \\perp X\'OX',
          explanation: 'Drop AL, BM, CN from the three vertices to the x-axis, feet at the abscissas. The two rising edges AB and BC, the closing edge CA, and the three drops carve the region between the triangle and the axis into three trapezia — Geometry 6.2\u2019s staple figure, mean of parallel sides times the gap.',
        },
        {
          label: 'Two strips count, one strip subtracts',
          formula: '\\text{Area}(ABC) = [ALMB] + [BMNC] - [ALNC]',
          explanation: 'The strips under the two rising edges together cover BOTH the triangle and the strip under the closing edge — so subtracting the closing strip leaves exactly the triangle. On the witness of Figure F4: 9 + 11 − 12 = 8, and the witness triangle\u2019s shoelace will confirm 8 at the end of the derivation.',
        },
        {
          label: 'Price each trapezium',
          formula: '\\tfrac12 (y_1 + y_2)(x_2 - x_1) + \\tfrac12 (y_2 + y_3)(x_3 - x_2) - \\tfrac12 (y_1 + y_3)(x_3 - x_1)',
          explanation: 'Each strip is mean of parallel sides times width: on the witness that is ½(2 + 7)·2 = 9, ½(7 + 4)·2 = 11, and ½(2 + 4)·4 = 12. Keep the sign structure — the closing edge\u2019s strip carries its minus because it is walked backwards.',
        },
        {
          label: 'Expand — everything cancels',
          formula: '\\text{Area} = \\tfrac12 \\left[ x_2 y_1 - x_1 y_2 + x_3 y_2 - x_2 y_3 + x_1 y_3 - x_3 y_1 \\right]',
          explanation: 'Multiply the three means by the three widths and watch the drops and widths annihilate: the products with equal indices (x₁y₁, x₂y₂, x₃y₃) cancel pairwise, leaving six cross-products — each vertex\u2019s coordinates crossed with a neighbour\u2019s. This is the shoelace\u2019s engine room: nothing but products of coordinates survives.',
        },
        {
          label: 'Reorder and certify on the witness',
          formula: '\\text{Area} = \\tfrac12 \\left| x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) \\right|',
          explanation: 'Regrouping by vertex gives the standard form — each x multiplied by the difference of the two neighbouring y\u2019s. On the witness: ½|1(7 − 4) + 3(4 − 2) + 5(2 − 7)| = ½|3 + 6 − 25| = ½|−16| = 8 — the same 8 the trapezia paid, two routes one answer.',
        },
      ],
      result: 'The shoelace is the trapezium decomposition with the scaffolding removed: for the triangle it is one bracketed alternating sum, and the absolute value forgives the walking direction while the SIGN remembers it — counterclockwise walks pay plus, clockwise walks pay minus.',
    },
    {
      kind: 'equation',
      latex: 'A = \\frac{1}{2} \\left| \\sum_{i=1}^{n} \\left( x_i y_{i+1} - x_{i+1} y_i \\right) \\right|, \\qquad (x_{n+1}, y_{n+1}) = (x_1, y_1) \\tag{1.8}',
      note: 'The shoelace area of any simple polygon whose vertices are walked in order and closed (the first vertex repeated at the end). Triangle form: A = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|. Signed area: the sum inside is +2A for a counterclockwise walk, −2A for clockwise. Witnesses: the right triangle (0, 0), (6, 0), (0, 9) pays 27; the rectangle 24; the isosceles 12; the pentagon 14.5; the collinear triple exactly 0 — Figure F5.',
    },
    {
      kind: 'para',
      text: 'The walking order is not decoration — it is the difference between an area and a lie, and the discipline is four lines. Walk the vertices IN ORDER around the boundary, each connected to the next, the last back to the first: skipping, shuffling or zig-zagging produces a number, but the number prices the wrong polygon. Counterclockwise walks make the inside sum positive; clockwise walks make it negative; the absolute value forgives the choice, but the sign is worth reading anyway, because it is a free orientation detector — and in later lessons the signed form is the one that generalizes. Reversing the walk flips the sign and nothing else: the same polygon, the same area. And the walk must be CLOSED — either the first vertex repeated at the end of the list or the wrap-around implied by the cyclic subscript y(n+1) = y₁ in Equation (1.8); an unclosed walk is the classic silent error, the one that costs marks without ever producing a wrong-looking number. The census table below prices every witness this lesson has promised, by one machine, in one pass.',
    },
    {
      kind: 'table',
      caption: 'The shoelace census: every area this lesson pinned, priced by Equation (1.8) in a single pass.',
      head: ['Region', 'Walk', 'Cross-product columns', 'Area'],
      rows: [
        ['right triangle', '(0, 0), (6, 0), (0, 9)', 'down 0·0 + 6·9 + 0·0 = 54; up 6·0 + 0·0 + 0·9 = 0', '½|54 − 0| = 27'],
        ['rectangle', '(0, 0), (6, 0), (6, 4), (0, 4)', 'down 48; up 0', '½|48| = 24'],
        ['isosceles triangle', '(0, 0), (6, 0), (3, 4)', 'down 24; up 0', '½|24| = 12 — matches ½ · 6 · 4'],
        ['near-miss triangle', '(1, 2), (3, 4), (5, 7)', 'down 35; up 33', '½|35 − 33| = 1'],
        ['collinear triple', '(1, 2), (3, 4), (5, 6)', 'down 32; up 32', '½|32 − 32| = 0 — exactly collinear'],
        ['pentagon', '(1, 1), (4, 1), (6, 3), (4, 5), (1, 4)', 'down 60; up 31', '½|60 − 31| = 14.5'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the near-miss and the exact zero',
      steps: [
        'Walk the near-miss triangle (1, 2), (3, 4), (5, 7): down-column 1·4 + 3·7 + 5·2 = 4 + 21 + 10 = 35; up-column 3·2 + 5·4 + 1·7 = 6 + 20 + 7 = 33.',
        'Price it: ½|35 − 33| = 1 — the pinned near-miss, a triangle one square unit thin, surviving by a margin of 2 in the raw columns.',
        'Walk the cousin (1, 2), (3, 4), (5, 6): down 1·4 + 3·6 + 5·2 = 32; up 3·2 + 5·4 + 1·6 = 32.',
        'Price it: ½|32 − 32| = 0 — exact zero, and exact zero means EXACT collinearity: the third point sits on the line through the first two (the line y = x + 1).',
        'Read the moral: one unit of x-step changed the columns from equal to unequal by 2 — the shoelace is a collinearity detector with a built-in sensitivity scale, and area zero is the fastest three-point certificate the plane owns.',
      ],
      answer: 'The near-miss triangle (1, 2), (3, 4), (5, 7) has area 1; its collinear cousin (1, 2), (3, 4), (5, 6) has area exactly 0 — the same walk, a two-unit column gap between them.',
    },
    {
      kind: 'para',
      text: 'Collinearity as area zero generalizes to the parameter hunt, and it is a standard exam costume: given two fixed points and a third with an unknown coordinate k, set the shoelace to zero and solve — one linear equation, one answer. The pinned witness: for which k are (1, 1), (3, 2), (k, 5) collinear? The determinant test (twice the signed area) gives (3 − 1)(5 − 1) − (k − 1)(2 − 1) = 8 − (k − 1) = 0, so k = 9 — and indeed the line through (1, 1) and (3, 2) has slope ½ and equation y = (x + 1)/2, which (9, 5) satisfies exactly. Figure S4, drawn with the exercises, walks the carrier line and the determinant panel together. Note what the test does NOT do: area zero is necessary and sufficient for three points on one line, but for four or more points the pairwise structure needs more care — the shoelace prices polygons, and a zero-area quadrilateral is a different conversation (one the exercises skirt honestly).',
    },
    {
      kind: 'figure',
      caption: 'The pentagon shoelace walk at the pinned witness, true to scale at 52 pixels per unit. The walk 1(1, 1) → 2(4, 1) → 3(6, 3) → 4(4, 5) → 5(1, 4) → back to 1 runs counterclockwise — the amber arrows show it — so the inside sum is positive. The down-column totals 1·1 + 4·3 + 6·5 + 4·4 + 1·1 = 60; the up-column totals 4·1 + 6·1 + 4·3 + 1·5 + 1·4 = 31; the area is |60 − 31| ÷ 2 = 29 ÷ 2 = 14.5 — a half unit, because the boundary cuts grid squares. Five vertices, five cross-products, one subtraction: no base, no height, no triangular decomposition anywhere in the computation.',
      svg: cg102F5(
        'The pinned pentagon (1, 1), (4, 1), (6, 3), (4, 5), (1, 4) walked counterclockwise with numbered badges, the walk arrows, and the shoelace columns 60 and 31 giving the area 14.5',
        'A gold frame holding the amber-filled pentagon with its five vertices ringed and badged one to five in walking order and small arrows marking the counterclockwise direction on each edge. A panel on the right lists the walk, the down-column sum 60, the up-column sum 31, and the division 29 ÷ 2 = 14.5, with footnotes on the half-unit landing and the walking order deciding the sign.',
      ),
    },
    {
      kind: 'para',
      text: 'Polygons of more than three sides are where the shoelace leaves every classical formula behind: the pentagon above has no neat base and height, and dissecting it into triangles would take three diagonals and three shoelaces anyway — the walk does all five vertices in one pass and the same six lines of arithmetic. The ONLY hypotheses are that the polygon is simple (its edges do not cross) and that the walk visits the vertices in true boundary order. Grant those, and Equation (1.8) prices n-gons of any shape; break them — walk the vertices out of order, or let the boundary self-intersect — and the machine returns a number, but the number is the algebraic measure of the walk, not the area of anything drawn. That honesty matters in the exercises, where one question deliberately walks a quadrilateral in the wrong order and asks what went wrong.',
    },
    {
      kind: 'para',
      text: 'The shoelace also powers the coordinate tests for the special quadrilaterals, and the cleanest of them runs on the DIAGONALS. Take the four vertices of the pinned parallelogram (1, 2), (7, 2), (9, 6), (3, 6). The two diagonals join (1, 2)–(9, 6) and (7, 2)–(3, 6); their midpoints — two half-sum machine calls — are ((1+9)/2, (2+6)/2) = (5, 4) and ((7+3)/2, (2+6)/2) = (5, 4): the SAME point. One shared midpoint, and the quadrilateral is certified a parallelogram — that is the midpoint test, and it is conclusive on its own. The second computation asks for more: the diagonal LENGTHS are the square root of 64 + 16 = √80 ≈ 8.9442719 and the square root of 16 + 16 = √32 ≈ 5.6568542 — unequal, so the upgrade to rectangle FAILS. The pinned rectangle (0, 0), (6, 0), (6, 4), (0, 4) passes both: midpoints (3, 2) and (3, 2), and both diagonals the square root of 52 = 2√13 ≈ 7.2111026. Figure F6 prices both verdicts side by side.',
    },
    {
      kind: 'figure',
      caption: 'The parallelogram and the rectangle under the diagonal tests, each true to scale at 30 pixels per unit. Left: the parallelogram (1, 2), (7, 2), (9, 6), (3, 6) — its two diagonals cross at the shared midpoint (5, 4), certifying the parallelogram, but their lengths √80 ≈ 8.9442719 and √32 ≈ 5.6568542 disagree, refusing the rectangle upgrade. Right: the rectangle (0, 0), (6, 0), (6, 4), (0, 4) — midpoints (3, 2) shared AND both diagonals √52 = 2√13 ≈ 7.2111026, with the red right angles confirming what the lengths already knew. Two computations per quadrilateral: the midpoints decide the family, the lengths decide the rank.',
      svg: cg102F6(
        'The diagonal tests: the parallelogram (1, 2), (7, 2), (9, 6), (3, 6) passes the shared-midpoint test at (5, 4) but fails the equal-lengths test with sqrt(80) versus sqrt(32), while the rectangle (0, 0), (6, 0), (6, 4), (0, 4) passes both with midpoints (3, 2) and both diagonals sqrt(52)',
        'Two panels divided by a faint rule. The left panel draws the amber parallelogram with its orange and amber diagonals crossing at the ink dot labelled (5, 4) — both midpoints — and prints the unequal diagonal lengths with the red NOT-a-rectangle verdict. The right panel draws the orange-tinted rectangle with red right angles at two corners, its two diagonals crossing at (3, 2), both labelled sqrt(52) = 7.2111026, and the amber rectangle verdict.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The diagonal tests, coordinate edition',
      text: 'A quadrilateral, vertices known: (1) if the two diagonals have the same midpoint, the quadrilateral is a PARALLELOGRAM — one half-sum computation per diagonal, and the pinned witness (1, 2), (7, 2), (9, 6), (3, 6) certifies at (5, 4) = (5, 4). (2) if the diagonals ALSO have equal lengths, the parallelogram is a RECTANGLE — the pinned witness passes with both diagonals √52 = 2√13 ≈ 7.2111026, while the pinned parallelogram fails honestly at √80 ≈ 8.9442719 versus √32 ≈ 5.6568542. (For the record, the side route agrees: adjacent sides (6, 0) and (2, 4) have dot product 12 ≠ 0, no right angle — two machines, one verdict.) Equal midpoints are the parallelogram\u2019s certificate; equal midpoints plus equal lengths are the rectangle\u2019s.',
    },

    /* -------------------------------------------------------------- */
    /* 5. two optimization machines                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two Optimization Machines' },
    {
      kind: 'para',
      text: 'Everything so far has computed what IS. The last section computes what is BEST: two machines that price an optimum — a smallest sum and a largest difference — over every point of a line, and both run on coordinates alone. The first, Apollonius\u2019 median theorem, is a statement about ANY triangle: the two sides through a vertex, squared and summed, equal twice the median-square plus the half-base-square. Its proof here is not the classical synthetic one but the placement trick the reference course teaches and this chapter can now justify: put the midpoint at the origin and the two base vertices symmetric about it, and the general theorem collapses to two binomial squares. The second machine is the reflection principle: to find the point of a line that minimizes a bent path, FOLD one leg of the path across the line and draw straight. Both machines earn their keep on pinned witnesses — 28 = 2(10 + 4) for the median, √52 = 7.2111026 for the shortest bent path.',
    },
    {
      kind: 'figure',
      caption: 'The Apollonius placement machine at the pinned witness, true to scale at 55 pixels per unit. The base vertices B(−2, 0) and C(2, 0) sit symmetric about the origin — the placement puts the midpoint D(0, 0) at the origin and the base on the x-axis — and the vertex A(1, 3) is wherever it likes. The median AD (amber arrow) runs from the vertex to the midpoint; the squared sides read AB² = 18 and AC² = 10, the median square AD² = 10, the half-base square BD² = 4 — and the theorem\u2019s verdict: 18 + 10 = 28 = 2(10 + 4). The panel on the right runs the general placement: B(−k, 0), C(k, 0), A = (u, v), and the two binomial squares collapse to 2u² + 2v² + 2k², in which every parameter dies.',
      svg: cg102F7(
        'The Apollonius witness placed for proof: B(−2, 0) and C(2, 0) symmetric about the origin, the median AD from A(1, 3) to the midpoint D(0, 0), and the squared verdict AB² + AC² = 28 = 2(AD² + BD²) = 2(10 + 4)',
        'A gold frame with the base on the x-axis, the triangle shaded pale amber, the median drawn as an amber arrow to the ink midpoint dot with equal ticks on the two half-base pieces. Halo labels price AB² = 18, AC² = 10, AD² = 10 and the half-base 2 and 2, and a placement panel on the right derives the general case with B(−k, 0), C(k, 0) and A = (u, v).',
      ),
    },
    {
      kind: 'derivation',
      title: 'Apollonius proved by placement',
      statement: 'Claim: in any triangle ABC with D the midpoint of BC, the squares satisfy AB² + AC² = 2(AD² + BD²) — the median theorem, proved by placing D at the origin.',
      steps: [
        {
          label: 'Make the placement',
          formula: 'D = (0, 0), \\quad B = (-k, 0), \\quad C = (k, 0), \\quad A = (u, v)',
          explanation: 'Every distance in the theorem survives a rigid move — the translation machine of 1.1 plus a rotation — so the proof may PLACE the triangle wherever computation is easiest. Put the midpoint D at the origin and the base on the x-axis: the symmetry of the midpoint then forces B and C to the mirror positions (−k, 0) and (k, 0), while the vertex A keeps the general address (u, v). Nothing is lost: k, u, v still range over every triangle.',
        },
        {
          label: 'Square the two sides',
          formula: 'AB^{2} = (u + k)^{2} + v^{2}, \\qquad AC^{2} = (u - k)^{2} + v^{2}',
          explanation: 'Two distance-formula calls from Equation (1.5): from A(u, v) to B(−k, 0) the differences are u + k and v; to C(k, 0) they are u − k and v. The two expressions differ ONLY in the sign of k — the symmetry the placement bought is already visible in the algebra.',
        },
        {
          label: 'Sum and watch the cross-terms die',
          formula: 'AB^{2} + AC^{2} = 2u^{2} + 2v^{2} + 2k^{2}',
          explanation: 'Expand both binomial squares and add: the ±2uk cross-terms cancel — one plus, one minus, the mirror signature of the placement — leaving twice the squared distance AD² = u² + v² and twice the half-base square BD² = k², each with a factor 2 ready-made.',
        },
        {
          label: 'Recognize the median terms',
          formula: 'AB^{2} + AC^{2} = 2\\left(AD^{2} + BD^{2}\\right)',
          explanation: 'AD is the median from A to the midpoint D: AD² = u² + v². BD is half the base: BD² = k². The collapsed sum is exactly twice their sum — the median theorem, with no synthetic machinery anywhere in sight: two distance calls, one expansion, one cancellation.',
        },
        {
          label: 'Certify on the pinned witness',
          formula: 'AB^{2} + AC^{2} = 18 + 10 = 28 = 2(10 + 4)',
          explanation: 'The witness triangle A(1, 3), B(−2, 0), C(2, 0) already sits in the placed position: AB² = 9 + 9 = 18, AC² = 1 + 9 = 10, AD² = 1 + 9 = 10, BD² = 4 — and 28 = 2(14) on both sides. The witness needed no translation at all; the placement was chosen so the pinned numbers would land in it natively.',
        },
      ],
      result: 'Apollonius in coordinates — Equation (1.9): the median theorem is the statement that (u+k)² + (u−k)² = 2u² + 2k² — the mirror cancellation of the symmetric placement, dressed as a theorem about any triangle. Placement is the proof.',
    },
    {
      kind: 'equation',
      latex: 'AB^{2} + AC^{2} = 2\\left(AD^{2} + BD^{2}\\right), \\qquad D = \\text{the midpoint of } BC \\tag{1.9}',
      note: 'Apollonius\u2019 median theorem: the two sides through a vertex, squared and summed, price twice the median-square plus twice the half-base-square. Pinned witness: A(1, 3), B(−2, 0), C(2, 0), D(0, 0) — AB² + AC² = 18 + 10 = 28 = 2(AD² + BD²) = 2(10 + 4) — Figure F7. Placement edition: B(−k, 0), C(k, 0), A = (u, v), and the cross-terms ±2uk cancel.',
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the median theorem audited at the pinned witness',
      steps: [
        'Read the placement: A(1, 3), B(−2, 0), C(2, 0) — the midpoint of BC is ((−2 + 2)/2, (0 + 0)/2) = (0, 0), so D(0, 0) is already at the origin and the base already symmetric.',
        'Square the sides: AB² = (1 + 2)² + 3² = 9 + 9 = 18; AC² = (1 − 2)² + 3² = 1 + 9 = 10. Sum: 28.',
        'Square the median and the half-base: AD² = 1² + 3² = 10; BD² = (−2)² = 4. Twice their sum: 2(10 + 4) = 28.',
        'Compare: 28 = 2(10 + 4) — the theorem holds to the unit, with every square an integer, no radicals anywhere.',
        'Run one more triangle through the same machine to see the placement earn its keep: A(4, 2), B(−1, 0), C(3, 0) has midpoint D(1, 0); square the sides AB² = 5² + 2² = 29 and AC² = 1² + 2² = 5, sum 34; square the median AD² = 3² + 2² = 13 and the half-base BD² = 2² = 4, twice their sum 2(13 + 4) = 34 — the theorem again, this time on a triangle the placement had to translate first.',
      ],
      answer: 'At the pinned witness the median theorem reads 18 + 10 = 28 = 2(10 + 4) exactly, and our own second witness pays 29 + 5 = 34 = 2(13 + 4) — the placement machine general, both audits integer-clean.',
    },
    {
      kind: 'para',
      text: 'The second machine is older than coordinates — the reflection principle — and the frame executes it beautifully. The problem: P(1, 3) and Q(7, 1) sit on the same side of the x-axis, and R may be ANY point of the x-axis; what choice of R makes the bent path PR + RQ as SHORT as possible? The answer is a fold. Reflect Q in the x-axis to Q′(7, −1) — the machine of 1.1, flip the ordinate. For every R on the axis the fold makes RQ = RQ′ (the mirror is the perpendicular bisector of QQ′), so PR + RQ = PR + RQ′ — a bent path to a fixed pair P, Q′. But a bent path between two fixed points is never shorter than the straight one, with equality EXACTLY when R sits on the segment: the straight line from P(1, 3) to Q′(7, −1) crosses the x-axis where 3 − 4·(x − 1)/6 = 0, at x = 5.5 — the winning point R(5.5, 0), and the minimum is PQ′ itself: the square root of 36 + 16 = √52 = 7.2111026, the pinned value. Figure F8 draws the fold, the straight winner, and one losing bent path; Figure S5, with the exercises, races three candidates and prints their totals.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the mirror buys a straight line',
      text: 'The whole machine is the triangle inequality plus one reflection. PR + RQ = PR + RQ′ because the mirror kills the kink: every point of the mirror is equidistant from Q and Q′ (it is the perpendicular bisector — the locus lesson of this chapter will chase that line again). Then PR + RQ′ ≥ PQ′ is the triangle inequality in the triangle P-R-Q′, with equality if and only if P, R, Q′ are COLLINEAR — which pins R uniquely as the crossing of the mirror with the segment PQ′, here (5.5, 0). The same inequality run the other way prices the MAX machine: |PR − RQ| ≤ PQ for every R, with equality when P, R, Q are collinear and R outside the segment — the pinned maximum √40 = 6.3245553 paid at R(10, 0). One inequality, two optima, and the equality conditions are the whole exam answer.',
    },
    {
      kind: 'figure',
      caption: 'The reflection optimization at the pinned witness, true to scale at 52 pixels per unit. The gold x-axis is the mirror; P(1, 3) and Q(7, 1) sit above it; the dashed fold drops Q to its reflection Q′(7, −1). The solid orange straight line P → Q′ is the shortest of all bent paths and crosses the mirror at the winner R(5.5, 0) — the minimum PR + RQ = PQ′ = √52 = 7.2111026. The faint dashed bent path through R₀(3, 0) loses (the ledger box prices it), and the dashed burnt line from P through Q extended to R(10, 0) is the max machine: |PR − RQ| peaks there at PQ = √40 = 6.3245553, the pinned maximum.',
      svg: cg102F8(
        'The reflection machine: P(1, 3) and Q(7, 1) above the mirror x-axis, Q folded to Q′(7, −1), the straight orange path through the winner R(5.5, 0) giving the minimum sqrt(52) = 7.2111026, and the collinear extension to R(10, 0) giving the maximum difference sqrt(40) = 6.3245553',
        'A gold mirror axis with tick marks one to ten; ringed points P and Q above, Q′ below with a dashed vertical fold; a solid orange arrow from P through R(5.5, 0) to Q′ marking the shortest path; faint dashed bent paths through R₀(3, 0); a burnt dashed line from P through Q out to R(10, 0) for the difference machine; a ledger box listing the reflection inequality, the equality condition and both pinned values.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 7 — both machines priced at the pinned witnesses',
      steps: [
        'Set up the min machine: P(1, 3), Q(7, 1), R free on the x-axis. Reflect: Q′(7, −1). For every R: PR + RQ = PR + RQ′ ≥ PQ′.',
        'Find the equality point: the line from P(1, 3) to Q′(7, −1) has slope −2/3 and meets y = 0 at x = 5.5 — R(5.5, 0), the unique winner.',
        'Price the minimum: PQ′ = √((7 − 1)² + (−1 − 3)²) = √(36 + 16) = √52 = 2√13 ≈ 7.2111026 — the pinned minimum.',
        'Set up the max machine: |PR − RQ| ≤ PQ by the triangle inequality, equality when P, R, Q are collinear with R beyond the segment — the line PQ meets the axis at x = 10.',
        'Price the maximum: PQ = √(36 + 4) = √40 = 2√10 ≈ 6.3245553, paid at R(10, 0) — and Figure S5\u2019s race shows the losers paying 8.2612972 and 9.0299867 for their bends.',
      ],
      answer: 'Min(PR + RQ) = √52 = 2√13 ≈ 7.2111026 at R(5.5, 0); max |PR − RQ| = √40 = 2√10 ≈ 6.3245553 at R(10, 0) — one reflection, one inequality, both optima pinned.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the close — the parameter-free curiosity and the exam shape  */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The close belongs to a curiosity that could only be discovered by a machine: a triangle whose vertices move with a parameter t, yet whose area ignores t completely. Walk the shoelace on the triangle (t, t − 2), (t + 2, t + 2), (t + 3, t) — three points that slide bodily along the plane as t changes. At t = 1 the vertices are (1, −1), (3, 3), (4, 1) and the shoelace columns pay 2 and 10 for a signed sum of −8, area 4. At t = 5 the vertices are (5, 3), (7, 7), (8, 5) and the columns pay 94 and 102 — the same signed sum −8, the same area 4. Two witnesses, one coincidence? No: the derivation block below runs the walk symbolically and the parameter cancels term by term — the area is 4 for EVERY t, because the triangle does not change shape as it slides; the parameter moves it, and area is a shape question, not a location question. Translation-invariance, which the distance formula showed in Illustration 1, returns here at the level of area.',
    },
    {
      kind: 'derivation',
      title: 'The parameter-free area, walked symbolically',
      statement: 'Claim: for every real t, the triangle (t, t − 2), (t + 2, t + 2), (t + 3, t) has area exactly 4 — the parameter cancels in the shoelace.',
      steps: [
        {
          label: 'Walk the three cross-products',
          formula: 't(t + 2) - (t + 2)(t - 2) + (t + 2)t - (t + 3)(t + 2) + (t + 3)(t - 2) - t \\cdot t',
          explanation: 'The shoelace sum of Equation (1.8) with the parameterized vertices in walking order: each vertex crossed with the next, three times, closed back to the first. Every entry is a product of two t-expressions, so every entry expands to quadratics in t.',
        },
        {
          label: 'Expand each pair',
          formula: '(t^{2} + 2t) - (t^{2} - 4) + (t^{2} + 2t) - (t^{2} + 5t + 6) + (t^{2} + t - 6) - t^{2}',
          explanation: 'Four quadratics and two linears — and now the t² arithmetic announces itself: two of the expanded products carry +t², four carry −t² when the subtraction distributes. Count them: the t² terms are 1 − 1 + 1 − 1 + 1 − 1 = 0 — three plus, three minus. All six die.',
        },
        {
          label: 'Watch t cancel with it',
          formula: '(2t + 4) + (-3t - 6) + (t - 6) = -8',
          explanation: 'What survives is linear in t: 2t − 3t + t = 0 — the parameter cancels with the quadratics — leaving the constant 4 − 6 − 6 = −8. The signed sum is −8 independent of t: negative because the walk as parameterized runs clockwise, magnitude 8 because the shape never changes.',
        },
        {
          label: 'Halve and verify at the pinned witnesses',
          formula: 'A = \\tfrac{|{-8}|}{2} = 4 \\quad \\text{at } t = 1 \\text{ and at } t = 5',
          explanation: 'Area 4, for every t — and the engine\u2019s two witnesses confirm it numerically: at t = 1 the walk pays 2 − 10 = −8; at t = 5 it pays 94 − 102 = −8; both halve to 4. The curiosity is a theorem: a translating triangle\u2019s area cannot hear the translation.',
        },
      ],
      result: 'Area 4 for every t — the parameter-free triangle. The shoelace did not just compute the area; it PROVED the invariance, which is what happens when a formula is strong enough to carry symbols instead of numbers.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of this lesson, with the pinned numbers',
      text: 'The paper asks five costumes. (1) DISTANCE with triple-spotting: run the corner, audit the sum of squares — 3-4-5 lands 5, 5-12-13 lands 13, 8-15-17 lands 17, and no triple means the simplified radical (√80 = 4√5, never the bare decimal 8.9442719). (2) SECTION FORMULA, internal: weights cross — the 1 : 2 split of (0, 0) and (6, 9) is (2, 3) with AP = √13 ≈ 3.6055513 and PB = 2√13 ≈ 7.2111026; the midpoint clause at (3, 4.5) and the trisection pair (1, 2), (2, 4) ride the same formula. (3) EXTERNAL and lambda: minus signs and the m − n denominator — the 1 : 2 external of the same segment is (−6, −9), λ = 2 on (1, 2) → (4, 6) lands (3, 4.6666667), and m = n has NO point. (4) SHOELACE and collinearity: the near-miss (1, 2), (3, 4), (5, 7) pays 1, the collinear cousin pays 0, the parameter hunt (1, 1), (3, 2), (k, 5) gives k = 9, and parallelogram/rectangle verdicts run on shared midpoints (5, 4) plus diagonal equality (√80 vs √32 refuses; √52 = 7.2111026 twice confirms). (5) THE MACHINES: Apollonius 28 = 2(10 + 4), reflection min √52 = 7.2111026 and max √40 = 6.3245553. Before any keystroke, run the pinned witnesses from this callout — every one was computed before this lesson was written.',
    },
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The distance between (−2, 3) and (6, −1) is √80. Its exact simplified form is',
          options: [
            '8 — the horizontal leg carries the distance; the vertical leg 4 is direction, not length',
            '12 — the legs 8 and 4 walked in succession',
            '√89 — the corner misread at (6, 2), making the legs 8 and 5',
            '2√20 — the standard form keeps the smallest square factor inside',
            '4√5 — since 80 = 16 · 5; the decimal 8.9442719 is only a check, never the answer',
          ],
          answer: 4,
          explain: 'Run the corner honestly: differences 8 and −4, squares 64 and 16, sum 80. Then simplify by the LARGEST square factor: 80 = 16 · 5, so √80 = 4√5 — option (e). Option (a) confuses a leg with the hypotenuse: the vertical drop is a real leg, and Pythagoras forbids discarding it. Option (b) adds the legs as if the path bent at the corner instead of cutting straight — the walking distance, not the distance. Option (c) builds the corner at the wrong point: the corner of (−2, 3) and (6, −1) is (6, 3), with legs 8 and 4, and 64 + 16 = 80, not 89. Option (d) half-does the simplification — 20 = 4 · 5 still hides a square factor, so 2√20 is unsimplified; the exam\u2019s standard is the largest square out: 4√5. The decimal 8.9442719 belongs in prose and captions as a check, exactly as the warn box ruled.',
        },
        {
          q: 'P divides A(0, 0) and B(6, 9) internally in the ratio AP : PB = 1 : 2. Where does P land?',
          options: [
            '(2, 3) — the section formula weights B by m = 1 and A by n = 2, over 3',
            '(4, 6) — the weights applied without crossing: B by 2, A by 1',
            '(3, 4.5) — the midpoint, where every internal split begins',
            '(1, 2) — a trisection point of some segment, though not of this one',
            '(−6, −9) — the external division of the same segment in the same ratio',
          ],
          answer: 0,
          explain: 'The coefficients CROSS: AP : PB = m : n weights the far end B by m = 1 and the near end A by n = 2 — P = ((1·6 + 2·0)/3, (1·9 + 2·0)/3) = (2, 3), option (a). The distance audit certifies it: AP = √13 ≈ 3.6055513 and PB = 2√13 ≈ 7.2111026, exactly 1 : 2. Option (b) is the coefficient-cross slip priced in the warn box — (4, 6) is the 2 : 1 landing, twice as far from A as the demand allows. Option (c) answers a different question: (3, 4.5) is the 1 : 1 midpoint. Option (d) is the trisection witness of the segment (0, 0)–(3, 6), not of this one — right machine, wrong segment. Option (e) is the external machine\u2019s answer: (−6, −9) divides the SAME segment in the SAME ratio but externally, beyond A — the distinction this lesson spent a whole fold earning.',
        },
        {
          q: 'E divides A(x₁, y₁) and B(x₂, y₂) externally in the ratio AE : EB = m : n, with m ≠ n. The external section formula is',
          options: [
            '((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n)) — the internal formula; external division needs no new machine',
            '((n x₂ + m x₁)/(m + n), (n y₂ + m y₁)/(m + n)) — the internal formula with the weights swapped',
            '((m x₂ − n x₁)/(m + n), (m y₂ − n y₁)/(m + n)) — minus signs, but the internal denominator kept',
            '((n x₂ − m x₁)/(m − n), (n y₂ − m y₁)/(m − n)) — the weights swapped as well as the signs',
            '((m x₂ − n x₁)/(m − n), (m y₂ − n y₁)/(m − n)) — the internal weights, minus signs, and the m − n denominator',
          ],
          answer: 4,
          explain: 'The external formula is Equation (1.7): the same crossed weights as the internal case — m on the far end B, n on the near end A — but SUBTRACTED, over m − n: option (e). The derivation earned exactly that shape by the internal route: B divides the extended segment AE internally in (m − n) : n, and solving the internal machine for E produces the minus signs and the new denominator together. Option (a) is the internal machine — it always lands BETWEEN the ends, never outside. Option (b) swaps the weights, which changes the ratio demanded, not the region. Option (c) gets the minus signs but keeps m + n below — the hybrid that every audit catches: on the pinned witness it returns ((6 − 0)/3, (9 − 0)/3) = (2, 3), the INTERNAL point, not the external (−6, −9). Option (d) swaps the weights on top of the signs — the mirror error. Check every external answer against the witness: A(0, 0), B(6, 9) externally 1 : 2 must land (−6, −9), with AE = 3√13 ≈ 10.8166538 and EB = 6√13 ≈ 21.6333077.',
        },
        {
          q: 'The shoelace area of the triangle (1, 2), (3, 4), (5, 7) is',
          options: [
            '0 — the three points are collinear, so the walk pays nothing',
            '1 — half of |35 − 33|: the near-miss that survives by two column units',
            '2 — the raw difference of the columns, the halving forgotten',
            '33 — the up-column total, mistaken for the area itself',
            '68 — the two columns added instead of subtracted',
          ],
          answer: 1,
          explain: 'Walk the columns: down, x₁y₂ + x₂y₃ + x₃y₁ = 1·4 + 3·7 + 5·2 = 35; up, x₂y₁ + x₃y₂ + x₁y₃ = 3·2 + 5·4 + 1·7 = 33. The area is half the DIFFERENCE: ½|35 − 33| = 1 — option (b), the pinned near-miss: a genuine triangle, one square unit thin. Option (a) describes the cousin (1, 2), (3, 4), (5, 6), whose columns tie at 32 — collinear, area exactly 0; this triangle\u2019s columns do not tie. Option (c) forgets the ½ — the raw difference 2 is TWICE the area, the most common shoelace slip on a script. Option (d) mistakes one column for the answer; neither column alone is anything at all — only their difference is. Option (e) adds the columns, an operation the formula never requests: 68 is not twice anything here (2 · 33 ≠ 68, 2 · 35 ≠ 68). The near-miss is the whole moral: two units of column gap, one unit of area — the sensitivity scale the collinearity test runs on.',
        },
        {
          q: 'Which single computation certifies that a quadrilateral is a parallelogram?',
          options: [
            'the two diagonals share one midpoint — (5, 4) = (5, 4) on the pinned witness',
            'the two diagonals have equal lengths — √52 = √52 on the rectangle witness',
            'the four sides are all unequal — scalene sides force the opposite sides parallel',
            'one diagonal is longer than both diagonals of the pinned rectangle',
            'the shoelace area is a half-integer — every parallelogram cuts grid squares',
          ],
          answer: 0,
          explain: 'The midpoint test decides the family: if the two diagonals have the same midpoint, each diagonal bisects the other, and that is exactly the parallelogram\u2019s defining property — option (a), certified on the pinned witness (1, 2), (7, 2), (9, 6), (3, 6), whose diagonal midpoints are both (5, 4). Option (b) prices the RANK, not the family: equal diagonals upgrade a parallelogram to a rectangle (the pinned rectangle\u2019s √52 = 2√13 ≈ 7.2111026 twice), but unequal diagonals do not stop the pinned witness from being a parallelogram — its diagonals are √80 ≈ 8.9442719 and √32 ≈ 5.6568542, and it is one anyway. Option (c) is backwards: equal OPPOSITE sides (or parallel opposite sides) make the parallelogram; scalene sides prove nothing. Option (d) invents a test no theorem states. Option (e) confuses a possible CONSEQUENCE of nice coordinates with a certificate — half-integer areas appear wherever boundaries cut grid squares, parallelogram or not. Two computations, two ranks: shared midpoints for the parallelogram, shared midpoints plus equal lengths for the rectangle.',
        },
      ],
    },

    {
      kind: 'exercises',
      title: 'Exercises 1.2',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the distance between (2, 3) and (7, 15).',
              solution: [
                'Split the differences: run x₂ − x₁ = 7 − 2 = 5, rise y₂ − y₁ = 15 − 3 = 12.',
                'Now, apply the distance formula: d = sqrt(5² + 12²) = sqrt(25 + 144) = sqrt(169).',
                'Check the triple-spotting discipline: 5-12-13 is a Pythagorean triple, so the hypotenuse is a whole number — no radicals survive.',
                'Hence d((2, 3), (7, 15)) = 13.',
              ],
              answer: '13',
            },
            {
              q: 'State the midpoint of the segment joining (−2, 3) and (6, −1).',
              solution: [
                'Take the midpoint clause of Equation (1.6): the 1 : 1 case, half-sums of each coordinate.',
                'Split the sums: x = (−2 + 6)/2 = 4/2 = 2, y = (3 + (−1))/2 = 2/2 = 1.',
                'So, the midpoint is (2, 1) — each coordinate the average of the two ends, exactly as the weights m = n = 1 demand.',
                'Hence the midpoint is (2, 1).',
              ],
              answer: '(2, 1)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the point that divides the segment from (0, 0) to (5, 10) internally in the ratio 2 : 3.',
              solution: [
                'Split the section formula (Equation (1.6)) open: m = 2, n = 3, the crossed weights — B weighted by m, A by n.',
                'Now, compute the abscissa: x = (2·5 + 3·0)/(2 + 3) = 10/5 = 2.',
                'Take the ordinate: y = (2·10 + 3·0)/5 = 20/5 = 4.',
                'Check the ratio honestly: AP = sqrt(2² + 4²) = sqrt(20) = 2·sqrt(5); PB = sqrt(3² + 6²) = sqrt(45) = 3·sqrt(5) — the ratio is 2 : 3 as demanded.',
                'Hence the dividing point is (2, 4).',
              ],
              answer: '(2, 4)',
            },
            {
              q: 'Compute the shoelace area of the triangle (0, 0), (8, 0), (0, 6).',
              solution: [
                'Walk the shoelace down: x₁y₂ + x₂y₃ + x₃y₁ = 0·0 + 8·6 + 0·0 = 48.',
                'Take the up-column: x₂y₁ + x₃y₂ + x₁y₃ = 8·0 + 0·6 + 0·0 = 0.',
                'Now, the area is half the difference: ½|48 − 0| = 24.',
                'Check against the right-triangle shortcut: legs 8 and 6 along the axes, area = ½ · 8 · 6 = 24 — the machines agree.',
                'Hence the area is 24 square units.',
              ],
              answer: '24 square units',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Find the point that divides the segment from A(2, 3) to B(8, 12) EXTERNALLY in the ratio 1 : 2, and verify the ratio with distances.',
              solution: [
                'Split Equation (1.7) open: external 1 : 2 means m = 1, n = 2, denominator m − n = −1 — the point lands beyond A.',
                'Now, compute: x = (1·8 − 2·2)/(1 − 2) = (8 − 4)/(−1) = −4; y = (1·12 − 2·3)/(−1) = 6/(−1) = −6.',
                'Take the distance audit: AE = sqrt((−4 − 2)² + (−6 − 3)²) = sqrt(36 + 81) = sqrt(117) = 3·sqrt(13) ≈ 10.8166538.',
                'Check the far leg: EB = sqrt((8 + 4)² + (12 + 6)²) = sqrt(144 + 324) = sqrt(468) = 6·sqrt(13) ≈ 21.6333077.',
                'So, AE : EB = 3·sqrt(13) : 6·sqrt(13) = 1 : 2 exactly — the external ratio certified.',
                'Hence the external division point is (−4, −6), with the ratio 1 : 2 verified by distances.',
              ],
              answer: '(−4, −6), ratio verified AE : EB = 1 : 2',
              figures: [
                {
                  caption: 'The external division witness for Exercise L3-1, true to scale: A(2, 3) and B(8, 12) on the line of slope 1.5, with the external point E(−4, −6) lying beyond A. The legs read AE = 3·sqrt(13) ≈ 10.8166538 and EB = 6·sqrt(13) ≈ 21.6333077 — the demanded ratio 1 : 2, certified by distances.',
                  svg: cg102Svg(760, 260, 'External division 1 : 2 of the segment A(2, 3) to B(8, 12): the point E(−4, −6) beyond A',
                    'A line of slope 1.5 carrying three marked points: E(−4, −6) far left, A(2, 3) in the middle, B(8, 12) upper right. The segment from E to A is labeled AE, the segment from A to B is labeled AB, and a note states AE : EB = 1 : 2 with AE = 3·sqrt(13) and EB = 6·sqrt(13).',
                    [
                      cg102Line(60, 232.5, 500, 1.5, c102.gold, 2.6),
                      cg102Head(505, -0.5, 1, -1.5 / 1.8027756, c102.gold),
                      cg102Poly([[88, 216], [256, 117], [424, 18]], 'none', 0, 'none', 0),
                      cg102Dot(88, 216, c102.orange, 5.5),
                      cg102Dot(256, 117, c102.ink, 5.5),
                      cg102Dot(424, 18, c102.orange, 5.5),
                      cg102Halo(64, 240, 'E (−4, −6) — beyond A', 11.5, c102.mid, 'middle', '700'),
                      cg102Halo(238, 136, 'A (2, 3)', 11.5, c102.ink, 'end', '700'),
                      cg102Halo(430, 14, 'B (8, 12)', 11.5, c102.mid, 'start', '700'),
                      cg102Halo(150, 186, 'AE = 3·sqrt(13) ≈ 10.8166538', 11.5, c102.mid, 'middle', '600'),
                      cg102Halo(330, 62, 'AB continues', 11.5, c102.gold, 'middle', '600'),
                      cg102Rect(480, 40, 226, 64, c102.panel, 0.85, c102.amber, 2),
                      cg102Txt(593, 66, 'AE : EB = 1 : 2 exactly', 12, c102.ink, 'middle', '700'),
                      cg102Txt(593, 90, 'EB = 6·sqrt(13) ≈ 21.6333077', 11.5, c102.mid, 'middle', '600'),
                    ]),
                },
              ],
            },
            {
              q: 'Find the value of k for which the points (1, 2), (3, 4) and (k, 9) are collinear.',
              solution: [
                'Split the slope of the first pair: m = (4 − 2)/(3 − 1) = 2/2 = 1.',
                'Now, collinearity demands the second pair carry the same slope: (9 − 2)/(k − 1) = 1.',
                'Take the algebra straight: 9 − 2 = k − 1, so k = 8.',
                'Check with the shoelace instead: ½|1·4 + 3·9 + 8·2 − 3·2 − 8·4 − 1·9| = ½|4 + 27 + 16 − 6 − 32 − 9| = ½|0| = 0 — collinear confirmed.',
                'Hence k = 8.',
              ],
              answer: 'k = 8',
            },
            {
              q: 'The lambda form: find the point dividing (2, 1) to (6, 5) internally with lambda = 2.',
              solution: [
                'Split the lambda reading: lambda = 2 means AP : PB = 2 : 1, so the point sits twice as far from A as from B.',
                'Now, weight by the lambda machine: x = (2·6 + 1·2)/(2 + 1) = 14/3, y = (2·5 + 1·1)/3 = 11/3.',
                'Take the decimals: (14/3, 11/3) = (4.6666667, 3.6666667).',
                'Check the ratio: AP = sqrt((14/3 − 2)² + (11/3 − 1)²) = sqrt((8/3)² + (8/3)²) = (8/3)·sqrt(2); PB = sqrt((6 − 14/3)² + (5 − 11/3)²) = (4/3)·sqrt(2) — the ratio is 2 : 1 exactly.',
                'Hence the dividing point is (14/3, 11/3) = (4.6666667, 3.6666667).',
              ],
              answer: '(14/3, 11/3) = (4.6666667, 3.6666667)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Classify the triangle A(3, 7), B(3, 1), C(11, 1) by its sides and angles, and compute its area by the shoelace.',
              solution: [
                'Split the three distances: AB = sqrt((3 − 3)² + (7 − 1)²) = 6; BC = sqrt((11 − 3)² + (1 − 1)²) = 8; CA = sqrt((3 − 11)² + (7 − 1)²) = sqrt(64 + 36) = 10.',
                'Now, spot the triple: 6-8-10 is the 3-4-5 family doubled — the triangle is RIGHT-ANGLED, and the corner sits at B: AB is vertical (x = 3 throughout), BC horizontal (y = 1 throughout), so the angle at B is ninety degrees.',
                'Take the shoelace: down-column 3·1 + 3·1 + 11·7 = 3 + 3 + 77 = 83; up-column 3·7 + 11·1 + 3·1 = 21 + 11 + 3 = 35.',
                'So, area = ½|83 − 35| = ½ · 48 = 24.',
                'Check against the legs: ½ · 6 · 8 = 24 — the machines agree.',
                'Hence right-angled at B with sides 6, 8, 10 and area 24 square units.',
              ],
              answer: 'right-angled at B, sides 6-8-10, area 24 square units',
              figures: [
                {
                  caption: 'The 6-8-10 corner for Exercise L4-1, true to scale: A(3, 7) above B(3, 1), C(11, 1) to the right, the right angle marked at B. AB = 6 vertical, BC = 8 horizontal, CA = 10 the hypotenuse; the shoelace and the leg formula agree on 24 square units.',
                  svg: cg102Svg(760, 260, 'The triangle A(3, 7), B(3, 1), C(11, 1): right angle at B, sides 6-8-10, area 24',
                    'A filled right triangle with vertices A(3, 7) top left, B(3, 1) bottom left, C(11, 1) bottom right, the right angle marked at B, sides labeled 6, 8 and 10, and a badge carrying the area 24.',
                    [
                      cg102Poly([[120, 20], [120, 200], [360, 200]], c102.panel, 0.9, c102.gold, 3),
                      cg102RA(120, 200, 0, -1, 1, 0, 14, c102.red),
                      cg102Dot(120, 20, c102.orange, 5.5),
                      cg102Dot(120, 200, c102.orange, 5.5),
                      cg102Dot(360, 200, c102.orange, 5.5),
                      cg102Txt(100, 12, 'A (3, 7)', 11.5, c102.ink, 'end', '700'),
                      cg102Txt(120, 222, 'B (3, 1) — the right angle', 11.5, c102.ink, 'middle', '700'),
                      cg102Txt(372, 204, 'C (11, 1)', 11.5, c102.ink, 'start', '700'),
                      cg102Txt(102, 110, 'AB = 6', 12, c102.mid, 'end', '700'),
                      cg102Txt(240, 220, 'BC = 8', 12, c102.mid, 'middle', '700'),
                      cg102Txt(258, 96, 'CA = 10 — the triple family, doubled', 12, c102.gold, 'middle', '700'),
                      cg102Badge(560, 70, '24', c102.amber),
                      cg102Txt(560, 110, 'area = ½ · 6 · 8', 12, c102.ink, 'middle', '600'),
                    ]),
                },
              ],
            },
            {
              q: 'Verify Apollonius in coordinates: A(2, 4), B(−1, 1), C(5, 1), with D the midpoint of BC. Confirm AB² + AC² = 2(AD² + BD²).',
              solution: [
                'Split the placement machine: B(−1, 1) and C(5, 1) have midpoint D = (2, 1) — the median from A drops straight down (A and D share x = 2).',
                'Now, the squares: AB² = (2 + 1)² + (4 − 1)² = 9 + 9 = 18; AC² = (2 − 5)² + (4 − 1)² = 9 + 9 = 18.',
                'Take the sum: AB² + AC² = 18 + 18 = 36.',
                'Check the right side: AD² = (2 − 2)² + (4 − 1)² = 9; BD² = (−1 − 2)² + 0² = 9; so 2(AD² + BD²) = 2 · 18 = 36.',
                'So, both sides carry 36 — Apollonius certified on the symmetric placement, where the isosceles shape makes every square a 3-3 pair.',
                'Hence AB² + AC² = 36 = 2(AD² + BD²) = 2(9 + 9) — the same law the pinned witness A(1, 3), B(−2, 0), C(2, 0) carries as 28 = 2(10 + 4).',
              ],
              answer: '36 = 2(9 + 9), verified',
            },
            {
              q: 'P(2, 9) and Q(8, 1) are given. For a point R on the x-axis, find the minimum of PR + RQ and state where the minimum walks.',
              solution: [
                'Split the reflection machine: the x-axis is the mirror, so reflect Q(8, 1) in it — the mirror twin Q′(8, −1).',
                'Now, the straight-line certificate: PR + RQ is minimum exactly when R lies on the straight walk from P to Q′, because PR + RQ = PR + RQ′ and the shortest path between P and Q′ is the line.',
                'Take the distance: min(PR + RQ) = PQ′ = sqrt((8 − 2)² + (−1 − 9)²) = sqrt(36 + 100) = sqrt(136) ≈ 11.6619038.',
                'Check the walking point: the line from P(2, 9) to Q′(8, −1) has slope −10/6 = −5/3; it crosses y = 0 when 0 − 9 = −5/3 · (x − 2), so x − 2 = 27/5, R = (6.4, 0).',
                'Hence the minimum is sqrt(136) ≈ 11.6619038, walked at R = (6.4, 0).',
              ],
              answer: 'sqrt(136) ≈ 11.6619038 at R = (6.4, 0)',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Prove the impossibility theorem for side 2: no equilateral triangle of side 2 has all three vertices on rational coordinates.',
              solution: [
                'Split the supposition: suppose all three vertices carry rational coordinates, and the side is 2.',
                'Now, the shoelace law: every polygon with rational vertices has a RATIONAL area — the shoelace formula adds and multiplies rationals and halves the result, never leaving the rational field.',
                'Take the equilateral demand: an equilateral triangle of side 2 has altitude sqrt(3) (Pythagoras: height² = 4 − 1 = 3), so its area is ½ · 2 · sqrt(3) = sqrt(3) ≈ 1.7320508.',
                'Check the field conflict: sqrt(3) is IRRATIONAL — no rational squared gives 3 — so the demanded area cannot live in the rational field the shoelace builds.',
                'So, the supposition dies: at least one vertex must carry an irrational coordinate.',
                'Hence no equilateral triangle of side 2 stands on three rational vertices — the rational-vertices-rational-area law meets the irrational sqrt(3) and loses.',
              ],
              answer: 'impossible: rational vertices force rational area, but the area would be sqrt(3), irrational',
            },
            {
              q: 'The line 2x + y = 10 cuts the segment from (1, 1) to (7, 7). Find the cutting point and the ratio in which it divides the segment.',
              solution: [
                'Split the segment into parameters: every point of the segment walks (1 + 6t, 1 + 6t), t from 0 to 1 — the segment lies on y = x.',
                'Now, feed the line: 2(1 + 6t) + (1 + 6t) = 10 gives 3 + 18t = 10, so t = 7/18.',
                'Take the point: (1 + 6 · 7/18, 1 + 6 · 7/18) = (1 + 7/3, 1 + 7/3) = (10/3, 10/3).',
                'Check the ratio by distances: AP = sqrt(2) · (10/3 − 1) = sqrt(2) · 7/3; PB = sqrt(2) · (7 − 10/3) = sqrt(2) · 11/3 — the ratio is 7 : 11.',
                'Hence the line cuts the segment at (10/3, 10/3) in the ratio 7 : 11.',
              ],
              answer: '(10/3, 10/3), ratio 7 : 11',
            },
            {
              q: 'Compute the area of the pentagon (2, 1), (6, 1), (8, 4), (5, 8), (1, 5) by the shoelace walk.',
              solution: [
                'Split the down-column: x₁y₂ + x₂y₃ + x₃y₄ + x₄y₅ + x₅y₁ = 2·1 + 6·4 + 8·8 + 5·5 + 1·1 = 2 + 24 + 64 + 25 + 1 = 116.',
                'Now, the up-column: x₂y₁ + x₃y₂ + x₄y₃ + x₅y₄ + x₁y₅ = 6·1 + 8·1 + 5·4 + 1·8 + 2·5 = 6 + 8 + 20 + 8 + 10 = 52.',
                'Take the difference: 116 − 52 = 64.',
                'So, the area is half: ½ · 64 = 32.',
                'Check the walking order: the vertices were listed counterclockwise, so the difference is positive — reversing the order would flip the sign, not the area.',
                'Hence the pentagon covers 32 square units.',
              ],
              answer: '32 square units',
              figures: [
                {
                  caption: 'The shoelace walk for Exercise L5-3, true to scale: the pentagon (2, 1), (6, 1), (8, 4), (5, 8), (1, 5) walked counterclockwise. The columns read 116 down and 52 up, difference 64, area 32 square units.',
                  svg: cg102Svg(760, 260, 'The pentagon (2, 1), (6, 1), (8, 4), (5, 8), (1, 5): area 32 square units',
                    'A filled orange pentagon walked counterclockwise through its five labeled vertices, with a badge carrying the area 32 and a note giving the shoelace columns 116 and 52.',
                    [
                      cg102Poly([[80, 200], [184, 200], [236, 122], [156, 18], [54, 122]], c102.panel2, 0.9, c102.orange, 3),
                      cg102Dot(80, 200, c102.orange, 5),
                      cg102Dot(184, 200, c102.orange, 5),
                      cg102Dot(236, 122, c102.orange, 5),
                      cg102Dot(156, 18, c102.orange, 5),
                      cg102Dot(54, 122, c102.orange, 5),
                      cg102Txt(80, 218, '(2, 1)', 11.5, c102.ink, 'middle', '700'),
                      cg102Txt(196, 218, '(6, 1)', 11.5, c102.ink, 'middle', '700'),
                      cg102Txt(258, 126, '(8, 4)', 11.5, c102.ink, 'start', '700'),
                      cg102Txt(140, 10, '(5, 8)', 11.5, c102.ink, 'end', '700'),
                      cg102Txt(46, 126, '(1, 5)', 11.5, c102.ink, 'end', '700'),
                      cg102Badge(560, 70, '32', c102.orange),
                      cg102Txt(560, 110, '½ |116 − 52| = 32', 12, c102.ink, 'middle', '600'),
                      cg102Txt(560, 140, 'counterclockwise walk', 11.5, c102.mid, 'middle', '600'),
                    ]),
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A triangle has sides AB = 4, AC = 3, BC = 2, placed with A(0, 0) and B(4, 0). Compute the exact coordinates of C, and the area of the triangle to seven decimals.',
              solution: [
                'Split the two-circle placement: C satisfies x² + y² = AC² = 9 and (x − 4)² + y² = BC² = 4.',
                'Now, subtract the circles: (x − 4)² − x² = 4 − 9 gives −8x + 16 = −5, so x = 21/8 = 2.625.',
                'Take the altitude: y² = 9 − (21/8)² = (576 − 441)/64 = 135/64, so y = sqrt(135)/8 ≈ 1.4523688 — the scalene 2-3-4 triangle has no nice vertex, exactly as the impossibility theorem predicts.',
                'Check by Heron: s = (3 + 4 + 2)/2 = 4.5, and area = sqrt(4.5 · 1.5 · 0.5 · 2.5) = sqrt(8.4375) ≈ 2.9047375.',
                'So, the shoelace agrees: ½ · base 4 · height sqrt(135)/8 = sqrt(135)/4 ≈ 2.9047375.',
                'Hence C = (21/8, sqrt(135)/8) = (2.625, 1.4523688) and the area is sqrt(135)/4 ≈ 2.9047375 square units.',
              ],
              answer: 'C = (2.625, 1.4523688), area ≈ 2.9047375',
            },
            {
              q: 'Prove that no point E divides a segment AB externally in the ratio 1 : 1 — and say precisely where the algebra dies.',
              solution: [
                'Split the formula: external 1 : 1 feeds m = n = 1 into Equation (1.7), and the denominator m − n = 0 dies.',
                'Now, ask the geometry what the algebra refused: AE = EB with E on the LINE through A and B, outside the segment.',
                'Take the locus reading: AE = EB places E on the perpendicular bisector of AB.',
                'Check the intersection: the perpendicular bisector meets the LINE through A and B exactly once — at the midpoint, which is INSIDE the segment.',
                'So, an external point with AE = EB cannot exist: the perpendicular bisector never touches the line again, and the external branch of the line carries no equal-distance point.',
                'Hence external 1 : 1 division is impossible — the denominator-zero flag is the algebra\u2019s honest picture of a genuine geometric impossibility, not a machine failure.',
              ],
              answer: 'impossible: AE = EB forces E onto the perpendicular bisector, which meets the line AB only at the internal midpoint',
            },
          ],
        },
      ],
    },

    {
      kind: 'formula',
      name: 'The distance formula',
      latex: 'd(A, B) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
      note: 'Pythagoras priced at the axis corner: run and rise are the two legs, the distance is the hypotenuse. Spot the triples — 3-4-5, 5-12-13, 8-15-17 — before reaching for decimals.',
    },
    {
      kind: 'formula',
      name: 'The internal section formula (Equation (1.6))',
      latex: 'P = \\left( \\frac{m x_2 + n x_1}{m + n},\\; \\frac{m y_2 + n y_1}{m + n} \\right), \\quad AP : PB = m : n',
      note: 'The weights CROSS: the far end B is weighted by m, the near end A by n. Midpoint = the 1 : 1 clause; trisection = the 1 : 2 and 2 : 1 clauses.',
    },
    {
      kind: 'formula',
      name: 'The external section formula (Equation (1.7))',
      latex: 'E = \\left( \\frac{m x_2 - n x_1}{m - n},\\; \\frac{m y_2 - n y_1}{m - n} \\right), \\quad m \\ne n',
      note: 'Minus signs and the m − n denominator travel together — earned by the internal route (B divides AE in (m − n) : n). At m = n the formula dies: no external point exists.',
    },
    {
      kind: 'formula',
      name: 'The shoelace for a triangle (Equation (1.8))',
      latex: '\\text{Area} = \\tfrac{1}{2} \\left| x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) \\right|',
      note: 'Half the absolute difference of the two columns. Collinearity = the difference exactly zero; a rational-vertex area is always rational.',
    },
    {
      kind: 'formula',
      name: 'The shoelace for any polygon',
      latex: '\\text{Area} = \\tfrac{1}{2} \\left| \\sum_{i=1}^{n} (x_i y_{i+1} - x_{i+1} y_i) \\right|',
      note: 'The walk closes the loop (i + 1 wraps to 1). Counterclockwise walks pay positive; the order flips the sign, never the area.',
    },
    {
      kind: 'formula',
      name: 'Apollonius in coordinates',
      latex: 'AB^2 + AC^2 = 2\\left(AD^2 + BD^2\\right), \\quad D = \\text{the midpoint of } BC',
      note: 'The median\u2019s square bookkeeping — proved by placing D at the origin and B, C at (−k, 0), (k, 0). The Apollonius sum is always even.',
    },

    {
      kind: 'terms',
      items: [
        { term: 'the distance formula', def: 'The Pythagoras machine on two addresses: d(A, B) = sqrt((x₂ − x₁)² + (y₂ − y₁)²) — Equation (1.5). Symmetric, non-negative, and at its most honest when a Pythagorean triple lets the radical die whole. Pinned witnesses: 5, 5, sqrt(80) = 8.9442719 = 4·sqrt(5), and 17 on the 8-15-17 triple.' },
        { term: 'Pythagorean triple', def: 'A whole-number leg-leg-hypotenuse family — 3-4-5, 5-12-13, 8-15-17 — that lets a distance computation finish without a radical. The triple-spotting discipline: difference the addresses first, THEN look for the triple, and only compute the decimal as a last-resort check.' },
        { term: 'internal division', def: 'A point P on segment AB with AP : PB = m : n, both weights positive — P strictly between the ends. The address is the crossed-weight average ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n)) — Equation (1.6) — proved by the similar-triangle perpendiculars.' },
        { term: 'the section formula', def: 'The one machine behind every ratio-point problem: crossed weights over the weight sum internally (Equation (1.6)), crossed weights minus, over the weight difference, externally (Equation (1.7)). The midpoint is the 1 : 1 clause; the trisection points are the 1 : 2 and 2 : 1 clauses.' },
        { term: 'external division', def: 'A point E on the LINE through A and B, outside the segment, with AE : EB = m : n. Its formula carries minus signs and the denominator m − n (Equation (1.7)); at m = n the machine dies because no external equal-distance point exists — the algebra\u2019s honest picture of a geometric impossibility.' },
        { term: 'the lambda form', def: 'The section formula re-parametrized by lambda = m/n: the point dividing A to B with AP : PB = lambda : 1 carries the address ((lambda·x_B + x_A)/(1 + lambda), (lambda·y_B + y_A)/(1 + lambda)). Lambda > 0 is internal; lambda < 0 is external (the signs re-cross on the negative branch); lambda = −1 is the forbidden denominator-zero — the external 1 : 1 impossibility priced in the fold. Pinned witness: lambda = 2 on (1, 2) to (4, 6) lands (3, 4.6666667).' },
        { term: 'the shoelace formula', def: 'The area machine: half the absolute difference of the two column sums x_i·y_(i+1) and x_(i+1)·y_i walked around the polygon\u2019s vertices in order — Equation (1.8) for the triangle, the closed-loop sum for any polygon. Proved for the triangle by the trapezium decomposition; generalized by triangulation.' },
        { term: 'signed area', def: 'The half-difference BEFORE the absolute value: positive on a counterclockwise walk, negative on a clockwise one. Reversing the walking order flips the sign, never the magnitude — the shoelace audits the walk you chose while the area stays put.' },
        { term: 'the collinearity test', def: 'Three points are collinear exactly when their shoelace area is ZERO — the down-column and up-column tie. The near-miss matters as much as the zero: (1, 2), (3, 4), (5, 7) has columns 35 and 33, area 1 — one square unit of genuine triangle from two column units of gap.' },
        { term: 'Apollonius\u2019s theorem', def: 'The median\u2019s law: AB² + AC² = 2(AD² + BD²) with D the midpoint of BC — proved by placing D at the origin with B(−k, 0), C(k, 0). Pinned witness: A(1, 3), B(−2, 0), C(2, 0): 18 + 10 = 28 = 2(10 + 4). The sum of the squares to the two ends is always even.' },
      ],
    },

    {
      kind: 'para',
      text: 'The lesson, walked one last time. The distance formula priced every gap in the plane from two addresses — Pythagoras at the axis corner, the triples dying whole, the triangle-type checks sorting isosceles from right from scalene, and the impossibility theorem forbidding the equilateral family from rational ground. The section formula earned its two costumes: internal division as the crossed-weight average, proved by the similar-triangle perpendiculars, with the midpoint and the trisection as its 1 : 1 and 1 : 2 clauses; external division as the minus-signed machine over m − n, proved by the internal route, its denominator-zero death named honestly as the 1 : 1 impossibility. The shoelace measured every region — triangle proved by trapeziums, polygons by the closed walk, collinearity as the exact zero, the near-miss 1 as the sensitivity scale — and the diagonal midpoints sorted parallelograms from rectangles. The optimization machines closed the metric: Apollonius by placement, the reflection principle by the straight-line certificate. Chapter 1.3 takes this metric to the triangle\u2019s centres: centroid, circumcentre, orthocentre and incentre, each one a section-formula or a perpendicular-machine answer, each one priced in coordinates.',
    },
  ],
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

export const lessonCg105: Lesson = {
  id: 'cg-locus-and-its-equation',
  number: '1.5',
  title: 'Locus and Its Equation',
  concepts: ['locus', 'the condition-to-equation method', 'perpendicular bisector locus', 'elimination of the parameter', 'drop the subscripts', 'locus classification'],
  objectives: [
    'Define the locus of a condition as the set of ALL points satisfying it and ONLY those — the formal definition with its Thus-line, the all-or-nothing membership discipline, and the honest classification that lets one condition price a curve, another a segment, another a ray, and another nothing at all',
    'Run the condition-to-equation method on the distance machine: name the moving point, state the condition in coordinates through the distance formula of Section 1.2, simplify, and watch PA = 3 from the origin become the circle x² + y² = 9 with the squared terms doing all the work',
    'Prove the perpendicular-bisector machine: PA = PB is ALWAYS linear because the x² and y² terms die on both sides, derive the two-point equation 2(b − a)x + 2(d − c)y = b² + d² − a² − c², and certify it on the pinned witnesses x = 3 and 2x + y = 9 with PA = PB = √5 = 2.2360680',
    'Price the beyond-bisector conditions: the constant difference PA² − PB² = −24 collapsing to the vertical line x = 1, the point-versus-axis equality opening the parabola x² − 8y + 16 = 0 as a conic teaser, and the Thales right angle riding the circle x² + y² = 9 through PA² + PB² = AB²',
    'Eliminate the parameter from the parametric families — circle, ellipse, shifted circle, the parabola y² = 4(x − 1), the hyperbola y² − x² = 4 — keep the drop-the-subscripts discipline explicit, and run the section-with-parameter and centroid-locus machines to their circle verdicts x² + y² = 16 and (3x − 3)² + (3y − 1)² = 8',
    'Read an equation as a verdict: substitute an address, compare the two sides, and classify the point as on, inside or outside the locus — then connect the locus method to the conic chapters ahead, where every circle, parabola, ellipse and hyperbola will be defined as a locus first and drawn second',
  ],
  prerequisites: ['cg-distance-section-and-the-area-of-a-polygon', 'cg-polar-coordinates'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [
    {
      kind: 'para',
      text: 'Five sections of this chapter have been spent building instruments: the address machine of Section 1.1, the distance, section and area machines of Section 1.2, the centres of Section 1.3, the polar wheel of Section 1.4. Every one of them answers a question of the same shape: GIVEN a point, WHAT is true at that point? This lesson turns the chapter inside out and runs it backwards. Now a CONDITION is given first — a statement that is decisively true or false at each point of the plane — and the task is to find ALL the points where it holds. That set of points has a name older than coordinates themselves: the locus. And because every point carries an address, the set of points becomes an equation: the equation IS the condition, translated address by address into $x$ and $y$.',
    },
    {
      kind: 'para',
      text: 'This is the idea the rest of the book runs on. Every conic ahead — every circle, parabola, ellipse and hyperbola in the later chapters — will be DEFINED as a locus, priced as an equation, and only then drawn. From this point on a curve is not a picture that happens to have an equation; it is the set of points satisfying a condition, and its equation is the condition itself in address language. The method of this lesson is therefore not one topic among many: it is the founding act of analytic geometry, and the examination treats it that way.',
    },

    /* -------------------------------------------------------------- */
    /* (i) What a Locus Is                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'What a Locus Is' },
    {
      kind: 'para',
      text: 'Begin with the picture. Fix a point A in the plane and let a second point P move — freely, continuously, with no track laid down in advance. Now impose ONE restriction: the distance PA must stay equal to 3 at every instant. The moving point is not free any more. It may roam wherever the condition allows and nowhere else: every position must sit exactly three units from A, so the allowed positions are precisely the points of the circle of radius 3 centred at A. The moving point PAINTS that circle — not because anyone drew it first, but because the condition admits those points and refuses every other.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — Locus',
      text: 'A locus is the set of ALL points of the plane, and ONLY those points, that satisfy a given condition (or a given set of conditions). The condition is a statement that is definitively true or false at each point of the plane; the locus is the region where it is true. A point P is said to lie on the locus of a condition C if P satisfies C. Thus: locus of C = the set of all points P for which C holds at P — the set reading is the whole definition: every qualifying point in, every failing point out.',
    },
    {
      kind: 'para',
      text: 'Two words in that definition carry all the weight, and Figure F1 shows both at work. ALL: the locus is not a sample of the qualifying points, not the first few positions the moving point happens to visit — it is the complete set, including the positions no single motion would ever reach. ONLY: the locus is not a region that contains the qualifying points among others — a point that fails the condition by one part in a million is out, all or nothing. On the condition PA = 3 of Figure F1, the six ghost positions and the current point all sit on the same circle, while the two orange candidates fail by real margins — PA = 1 on the inside, PA = √20 = 4.4721360 on the outside — and both are refused without appeal.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the moving point and its traced path. The condition PA = 3 from A(0, 0) is priced at every position: six ghost positions, the current point, and two refused candidates (PA = 1 inside, PA = √20 = 4.4721360 outside). The traced circle is the locus — all of it, and nothing else.',
      svg: cg105F1('The moving point and its traced path: a point P moving with PA = 3 from the fixed point A(0, 0) traces the circle of radius 3; ghost positions, the current radius arm, and two refused points inside and outside the rim', 'A coordinate grid with the violet circle of radius 120 pixels centred at the origin. Ghost dots sit on the rim at several angles, the amber current point sits at 75 degrees with its radius arm, a mid-violet trail arc follows behind it, and two orange refused points are labelled PA = 1 and PA = root 20 = 4.4721360. Notes state that the condition prices the whole circle and nothing else.'),
    },
    {
      kind: 'equation',
      latex: '\\text{Q lies on the locus of the condition } C \\;\\Longleftrightarrow\\; \\text{the address } (x_Q,\\, y_Q) \\text{ of Q satisfies the equation } E(x, y) = 0 \\tag{1.20}',
      note: 'The locus-equivalence law — the founding act of the whole book. The equation E = 0 and the condition C have IDENTICAL solution sets: a geometric set of points and an algebraic equation in two letters become one object read in two languages. The left-to-right direction builds the equation (this lesson, sections one to four); the right-to-left direction reads it (the closing section, and every conic chapter after).',
    },
    {
      kind: 'para',
      text: 'The condition-to-equation method — the engine of this lesson — runs in four moves, and every derivation below is one of these four wearing different clothes. One: NAME the moving point — give the generic point of the locus an address, written (x, y), or (x₁, y₁) while the algebra is still in progress, a bookkeeping habit with its own discipline called drop the subscripts that this lesson keeps explicit and named. Two: STATE the condition in coordinates — rewrite the geometric statement (a distance, an equality, an angle) using the distance machine of Section 1.2. Three: SIMPLIFY — expand, cancel, collect; the algebra often dies down to something far smaller than the condition looked. Four: DROP THE SUBSCRIPTS and read — the finished equation must speak of the general point (x, y), because the locus belongs to every qualifying point at once, not to one named witness.',
    },
    {
      kind: 'derivation',
      title: 'The first worked machine — PA = 3 from the origin, proved',
      statement: 'A point P moves so that its distance from the origin O(0, 0) is constantly 3. Prove that the locus is the circle $x^{2} + y^{2} = 9$.',
      steps: [
        {
          label: 'Name the moving point',
          explanation: 'Give the generic position of P the address (x, y). Every point of the plane is a candidate until the condition filters the set.',
        },
        {
          label: 'State the condition in coordinates',
          formula: 'PA = 3, \\quad A = (0, 0) \\;\\Longrightarrow\\; \\sqrt{x^{2} + y^{2}} = 3',
          explanation: 'The distance machine of Section 1.2 converts the geometric distance PA into the square root of the squared coordinate differences — here just x² + y², since the fixed point is the origin.',
        },
        {
          label: 'Square both sides',
          formula: 'x^{2} + y^{2} = 9',
          explanation: 'The square root is the only obstacle. Squaring is SAFE here: both sides are non-negative, so no extraneous branch is manufactured and the solution set cannot grow.',
        },
        {
          label: 'Drop the subscripts and read',
          explanation: 'No subscripts were needed this time — the fixed point A carries the address (0, 0), nothing to confuse with the moving pair. The finished equation speaks of a general (x, y), and it is the circle of radius 3 centred at O: exactly the curve Figure F1 traced, now owned as algebra.',
        },
      ],
      result: 'PA = 3 from the origin prices the circle $x^{2} + y^{2} = 9$ — the whole rim, and nothing else.',
    },
    {
      kind: 'para',
      text: 'Not every condition prices a curve. This is the honesty clause of the definition, and skipping it is the classic beginner error — the phrase the locus is a curve is simply false in general. Figure F8 exhibits four fates side by side, all true to scale. A condition can price a CURVE: PA = 5 with A the origin admits every point of the rim x² + y² = 25 and nothing else. It can price a SEGMENT: PA + PB = AB with A(0, 0) and B(6, 0) admits exactly the points of the segment AB itself — at the interior point (2, 0) the sum is 2 + 4 = 6 ✓, at the endpoints it is 0 + 6 = 6 ✓, and at the off-segment point (3, 4) the sum is 5 + 5 = 10 > 6, refused. It can price a RAY: the apex condition PA = PB with the apex forced above the base prices the upper half of the perpendicular bisector — the half-line x = 3, y ≥ 0 of panel C, where the drawn apex (3, 2) pays PA = PB = √13 = 3.6055513. And it can price NOTHING: PA + PB < AB asks for a triangle thinner than the triangle inequality allows — PA + PB ≥ AB holds at every point of the plane without exception, so the locus is the empty set.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'A CURVE — the condition admits a full continuum of directions: the circle PA = 3, the bisector lines of the next section, the parabola teaser of the section after.',
        'A SEGMENT — the condition pins the point between two fixed endpoints: the sum-equals-gap condition PA + PB = AB is the canonical case, endpoints included.',
        'A RAY — the condition admits a continuum in ONE direction only: the bisector apex forced to one side of its base is the canonical case, and the Thales arcs are its curved cousins.',
        'NOTHING — the condition contradicts a law of the plane: the sum-less-than-gap demand dies on the triangle inequality, and the locus is the empty set. The algebra will not rescue it; no equation, no graph, no points.',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the locus classification gallery, all true to scale. Panel A: PA = 5 prices the whole rim (a curve). Panel B: PA + PB = 6 = AB prices the segment itself, endpoints included. Panel C: the bisector apex forced above the base prices the ray x = 3, y ≥ 0 — witness (3, 2) with PA = PB = √13 = 3.6055513. Panel D: PA + PB < 6 prices nothing — the drawn candidate pays 6.9462220 > 6, and the triangle inequality forbids every point.',
      svg: cg105F8('The locus classification gallery: four panels showing the four fates of a condition — a curve (the circle PA = 5), a segment (the sum equals the gap), a ray (the bisector apex cut to one side of the base), and nothing (the sum less than the gap, forbidden by the triangle inequality)', 'Four tinted panels. Panel A shows a violet circle of radius 64 pixels with its centre and one amber rim point labelled PA = 5. Panel B shows the segment from A(0, 0) to B(6, 0) with an interior teal point priced PA + PB = 2 + 4 = 6. Panel C shows the base with a dashed green upward ray and the amber apex P(3, 2) with equal ticks and PA = PB = root 13 = 3.6055513. Panel D shows a refused orange candidate crossed in red, priced PA + PB = 6.9462220 which exceeds 6. A footer states a locus need not be a curve.'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The three-line census before the algebra',
      text: 'The classification is a census you can run on any sum-of-distances condition before writing a single equation: compare the demanded sum with the gap AB. Demanding MORE than the gap prices a curve — an ellipse, named here and priced in the conic chapters. Demanding EXACTLY the gap prices the segment — the triangle degenerates flat. Demanding LESS than the gap prices nothing — no triangle can be thinner than degenerate. The census runs before the algebra and the algebra confirms it after; on a difference condition PA² − PB² held constant, the census already promises a straight line, and the next section collects that promise with a proof.',
    },
    {
      kind: 'table',
      caption: 'Table — the condition-to-equation dictionary: seven conditions from this lesson, six different verdicts, one empty set. The verdict column is the shape the method hands back; nothing in it is a guess.',
      head: ['The condition on the moving point', 'The equation it becomes', 'The verdict shape'],
      rows: [
        ['PA = 3 with A = (0, 0) — a fixed distance', 'x² + y² = 9', 'a circle — every rim point, nothing else'],
        ['PA = PB with A(1, 2), B(5, 4) — equal distances', '2x + y = 9', 'a straight line — the perpendicular bisector'],
        ['PA² − PB² = −24 with A(0, 0), B(6, 0)', 'x = 1', 'a vertical line — the squared terms survive, their difference does not'],
        ['equidistant from (0, 4) and the x-axis', 'x² − 8y + 16 = 0', 'a parabola — the conic teaser of Section 3'],
        ['∠APB = 90° with A(−3, 0), B(3, 0) — the right angle on a fixed diameter', 'x² + y² = 9 (endpoints excluded)', 'a circle — the Thales locus, proved below'],
        ['PA + PB = AB with A(0, 0), B(6, 0)', 'y = 0 with 0 ≤ x ≤ 6', 'a segment — the in-between only, endpoints included'],
        ['PA + PB < AB with A(0, 0), B(6, 0)', 'no equation can hold — the triangle inequality forbids it', 'NOTHING — the empty locus'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* (ii) The Perpendicular-Bisector Machine                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Perpendicular-Bisector Machine' },
    {
      kind: 'para',
      text: 'The most famous locus in the plane is also the gentlest to prove: the set of points equidistant from two fixed points. The construction chapters of the geometry book built this line point by point with compass and straightedge; Lesson 5.1 of that book explains the deeper why — reflection in this very line swaps the two fixed points, so the mirror axis is exactly the set of points that the two fixed points see at equal distances. This chapter prices the same line in coordinates, and the price comes with a guarantee: the equation is LINEAR before any witness is checked, and the proof below shows exactly which algebraic event forces it.',
    },
    {
      kind: 'derivation',
      title: 'The perpendicular-bisector machine, proved — and why the equation was guaranteed linear',
      statement: 'A point P moves equidistant from two fixed points A(a, c) and B(b, d). Prove that the locus is a straight line, and find its equation.',
      steps: [
        {
          label: 'State the condition in coordinates',
          formula: '(x - a)^{2} + (y - c)^{2} = (x - b)^{2} + (y - d)^{2}',
          explanation: 'PA = PB squared, the distance machine run on both sides. Squaring is safe: both sides are non-negative, so the squared equation has exactly the same solutions.',
        },
        {
          label: 'Expand both sides',
          formula: 'x^{2} - 2ax + a^{2} + y^{2} - 2cy + c^{2} \\;=\\; x^{2} - 2bx + b^{2} + y^{2} - 2dy + d^{2}',
          explanation: 'The expansion looks heavier, but watch the squared terms: x² appears on BOTH sides, and so does y². They are the same terms — they are about to die.',
        },
        {
          label: 'Cancel and collect',
          formula: '2(b - a)\\,x + 2(d - c)\\,y \\;=\\; b^{2} + d^{2} - a^{2} - c^{2}',
          explanation: 'The x² + y² pair cancels identically — that cancellation IS the engine of the theorem, and it is unconditional: no choice of A and B can keep the squares alive. What survives is one linear equation in x and y, so the locus is a straight line, guaranteed before a single witness is priced. The line passes through the midpoint of AB (substitute it: both sides agree), and its normal direction (2(b − a), 2(d − c)) is the direction of AB itself — so the line is perpendicular to AB. It is the perpendicular bisector, every word of the construction now algebra.',
        },
        {
          label: 'Witness 1 — the symmetric pair (0, 0), (6, 0)',
          formula: '2(6)\\,x = 36 \\;\\Longrightarrow\\; x = 3',
          explanation: 'The machine collapses to x = 3: the vertical bisector. Direct check at (3, 3): PA = √18 = 4.2426407 and PB = √18 = 4.2426407 — equal to the seventh decimal, and the same at every other point of x = 3.',
        },
        {
          label: 'Witness 2 — the pinned pair (1, 2), (5, 4)',
          formula: '2(4)\\,x + 2(2)\\,y = 25 + 16 - 1 - 4 = 36 \\;\\Longrightarrow\\; 2x + y = 9',
          explanation: 'The witness (3, 3) — which happens to be the midpoint — pays PA = PB = √5 = 2.2360680 on the nose. The non-midpoint witness (4, 1) pays QA = QB = √10 = 3.1622777. Two priced points, one line, zero doubt: the midpoint earns the equality by symmetry, the far point earns it by the equation.',
        },
      ],
      result: 'PA = PB always prices a straight line: $2(b - a)\\,x + 2(d - c)\\,y = b^{2} + d^{2} - a^{2} - c^{2}$ — the perpendicular bisector of AB, the compass construction of geometry owned as a one-line equation.',
    },
    {
      kind: 'equation',
      latex: 'PA = PB \\;\\Longrightarrow\\; 2(b - a)\\,x + 2(d - c)\\,y = b^{2} + d^{2} - a^{2} - c^{2}, \\qquad A = (a, c), \\; B = (b, d) \\tag{1.21}',
      note: 'The perpendicular-bisector machine in one line. The verdict is ALWAYS a line — the x² and y² terms die on both sides, and nothing in the data can save them. Pinned witnesses: A(0, 0), B(6, 0) give x = 3; A(1, 2), B(5, 4) give 2x + y = 9 with the midpoint witness (3, 3) paying PA = PB = √5 = 2.2360680.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the bisector machine at work on (1, 2) and (5, 4)',
      steps: [
        'State the condition: the moving point P(x, y) satisfies PA = PB, where A(1, 2) and B(5, 4) are fixed.',
        'Substitute into Equation (1.21): 2(5 − 1)x + 2(4 − 2)y = 5² + 4² − 1² − 2², that is 8x + 4y = 36.',
        'Divide by the common 4: 2x + y = 9 — the bisector in one move, no case analysis, no drawing needed first.',
        'Check the midpoint M(3, 3): the equation gives 2·3 + 3 = 9 ✓, and the distances give PA = √((3 − 1)² + (3 − 2)²) = √5 = 2.2360680 and PB = √((5 − 3)² + (4 − 3)²) = √5 = 2.2360680 — equal to the seventh decimal.',
        'Check a non-midpoint Q(4, 1): the equation gives 2·4 + 1 = 9 ✓, and QA = √(3² + 1²) = √10 = 3.1622777 = QB. The locus is not one lucky point: every point of the line answers the condition, and the line answers for all of them at once.',
        'Read the verdict: the locus of PA = PB is the whole line 2x + y = 9 — Figure F2 shows both witnesses priced on it, ticks and all.',
      ],
      answer: 'the locus is the line 2x + y = 9, witnessed at (3, 3) with PA = PB = √5 = 2.2360680 and at (4, 1) with QA = QB = √10 = 3.1622777.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the perpendicular-bisector machine for A(1, 2), B(5, 4), true to scale. The bisector 2x + y = 9 (green) runs perpendicular to the dashed segment AB; the midpoint witness P(3, 3) carries PA = PB = √5 = 2.2360680 with the equal-length tick marks; the non-midpoint witness Q(4, 1) carries QA = QB = √10 = 3.1622777. One condition, one line, every point of it.',
      svg: cg105F2('The perpendicular-bisector machine: points equidistant from A(1, 2) and B(5, 4) form the line 2x + y = 9, with equal-distance witnesses at the midpoint (3, 3) and at (4, 1)', 'A coordinate grid carries the dashed violet segment from A(1, 2) to B(5, 4); the green line 2x + y = 9 crosses it at the midpoint; amber segments from both fixed points to the midpoint P(3, 3) carry one tick each and are labelled root 5 = 2.2360680; dashed teal segments to the second witness Q(4, 1) are labelled root 10 = 3.1622777. A footer notes the squared terms died and the line was guaranteed.'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the equation was guaranteed linear — and when the guarantee lapses',
      text: 'The cancellation x² = x² and y² = y² is not a lucky accident of the witness pair; it happens for EVERY equidistance condition, because both sides of PA = PB carry the identical quantity x² + y² with different corrections. That is the whole secret: equidistance conditions are linear conditions in disguise. The guarantee lapses the moment the condition stops being a pure equality of two distances. A constant DIFFERENCE of squared distances (next derivation) stays linear by a second cancellation; but a constant SUM (PA + PB = k) keeps two square roots alive, and a constant RATIO with unequal ratio bends the locus into a circle — the Apollonius surprise waiting in the exercise set. Learn to predict the verdict from the SHAPE of the condition: equality of distances, a line; difference of squared distances, a line; sum of distances beyond the gap, a curve; and the algebra below will keep confirming the census.',
    },

    /* -------------------------------------------------------------- */
    /* (iii) Distance Conditions Beyond Bisectors                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Distance Conditions Beyond Bisectors' },
    {
      kind: 'para',
      text: 'The bisector consumed the case where the two distances are EQUAL. The moment the condition changes — a constant difference of squared distances, an equality between a point and a line, a right angle sitting on a fixed segment — the linear guarantee must be re-earned, and each new condition earns it in its own way. This section prices three such conditions, each one a machine the conic chapters will later own: a difference machine that still lands on a line, a point-versus-axis machine that lands on the parabola, and the Thales machine that lands on the circle with two excluded points.',
    },
    {
      kind: 'derivation',
      title: 'The constant-difference machine — PA² − PB² = −24 collapses to x = 1',
      statement: 'A point P moves with PA² − PB² = −24, where A(0, 0) and B(6, 0). Find the locus.',
      steps: [
        {
          label: 'State the condition in coordinates',
          formula: '(x^{2} + y^{2}) - \\left((x - 6)^{2} + y^{2}\\right) = -24',
          explanation: 'Both squared distances come straight from the distance machine; no square roots remain, because the condition itself speaks in squares.',
        },
        {
          label: 'Expand and cancel',
          formula: 'x^{2} + y^{2} - x^{2} + 12x - 36 - y^{2} = -24 \\;\\Longrightarrow\\; 12x - 36 = -24',
          explanation: 'The y² dies at once and the x² dies against itself: the difference of the two squared distances is linear in x ALONE. The y-coordinate never entered the pricing — that asymmetry is the forecast of a vertical verdict line.',
        },
        {
          label: 'Solve the one-letter equation',
          formula: '12x = 12 \\;\\Longrightarrow\\; x = 1',
          explanation: 'A vertical line — and notice it is NOT the bisector x = 3: it is the line where the squared-distance balance tips to exactly −24, a different condition with its own address.',
        },
        {
          label: 'Witness it twice',
          explanation: 'At (1, 0): PA = 1 and PB = 5, so PA² − PB² = 1 − 25 = −24 ✓. At (1, 4): PA² = 1 + 16 = 17 and PB² = 25 + 16 = 41, difference again −24 ✓. The y-coordinate is free, which is exactly why the locus is the WHOLE line — the constant difference is carried identically by every point of it.',
        },
      ],
      result: 'PA² − PB² = −24 on A(0, 0), B(6, 0) prices the vertical line $x = 1$ — every point of the line carries the same constant difference.',
    },
    {
      kind: 'para',
      text: 'The next condition mixes a POINT with a LINE — a fundamentally different kind of distance, because the distance to a line is a perpendicular drop, not a segment between two named points. The method does not change; only the second distance does. And the verdict changes with it: the linear guarantee now fails on one side, and a curve appears — the first curve in this lesson that is not a circle or a line.',
    },
    {
      kind: 'derivation',
      title: 'The point-versus-axis machine — the parabola teaser, proved',
      statement: 'A point P moves equidistant from the fixed point (0, 4) and the x-axis. Prove that the locus is $x^{2} - 8y + 16 = 0$.',
      steps: [
        {
          label: 'Name the two distances',
          formula: '\\sqrt{x^{2} + (y - 4)^{2}} = |y|',
          explanation: 'The distance to the fixed point (0, 4) is the usual square-root drop; the distance to the x-axis is |y| — the axis is a LINE, so the distance is the perpendicular length, never negative.',
        },
        {
          label: 'Square — with the non-negativity check',
          formula: 'x^{2} + (y - 4)^{2} = y^{2}',
          explanation: 'Both sides are non-negative (a square root, and an absolute value), so squaring adds no branch; the absolute value handles itself because |y|² = y².',
        },
        {
          label: 'Expand and cancel',
          formula: 'x^{2} + y^{2} - 8y + 16 = y^{2} \\;\\Longrightarrow\\; x^{2} - 8y + 16 = 0',
          explanation: 'The y² dies again. What survives is quadratic in x and linear in y — a NEW shape: the curve opens upward, and its vertex sits at (0, 2), exactly halfway between the fixed point (0, 4) and the axis y = 0. That halfway-ness is no accident; it is the defining character of the shape, and Figure F3 draws it.',
        },
        {
          label: 'Witness it twice',
          explanation: 'At the vertex (0, 2): the equation gives 0 − 16 + 16 = 0 ✓, and the geometry gives 2 up to the fixed point, 2 down to the axis — equal ✓. At (4, 4): the equation gives 16 − 32 + 16 = 0 ✓, and the geometry gives 4 left to the fixed point, 4 down to the axis — equal ✓. Both witnesses carry their priced segments in Figure F3.',
        },
      ],
      result: 'Equidistance from (0, 4) and the x-axis prices $x^{2} - 8y + 16 = 0$ — the PARABOLA, entering this book as a locus; its full conic treatment rides the later chapters.',
    },
    {
      kind: 'equation',
      latex: 'x^{2} + (y - k)^{2} = y^{2} \\;\\Longrightarrow\\; x^{2} - 2k\\,y + k^{2} = 0 \\tag{1.22}',
      note: 'The point-versus-axis machine for a fixed point (0, k) and the x-axis: equidistance prices the parabola x² − 2ky + k² = 0. The pinned case k = 4 gives x² − 8y + 16 = 0 with vertex (0, 2) — halfway between focus and directrix, the halfway-ness that the conic chapters will formalize.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the point-versus-axis parabola teaser, true to scale, the curve SAMPLED from y = x²/8 + 2. The focus (0, 4) in amber, the directrix y = 0 in teal dash, and two witnesses with both distances drawn and ticked: the vertex (0, 2) pays 2 and 2; the point (4, 4) pays 4 and 4. Every curve point repeats the same priced equality.',
      svg: cg105F3('The locus of points equidistant from the focus (0, 4) and the x-axis is the parabola x² − 8y + 16 = 0, drawn true to scale with priced witnesses at the vertex (0, 2) and at (4, 4)', 'A sampled violet parabola opening upward with vertex at (0, 2); the teal dashed directrix along the x-axis; the amber focus dot at (0, 4); dashed priced segments at (0, 2) showing 2 up and 2 down, and at (4, 4) showing 4 left and 4 down with tick marks. The axis of symmetry is drawn faintly and the equation is labelled at the left.'),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two squaring traps the method must dodge',
      text: 'Trap one: squaring is only safe when BOTH sides are known non-negative. PA = PB is safe (both sides are distances); PA = −3 is safe in a different sense — it prices the EMPTY set before any algebra, because a distance cannot be negative, and squaring it into x² + y² = 9 would manufacture a whole circle of phantom solutions. Trap two: the distance to a LINE is |y| (for the x-axis), never y alone — below the axis the drop is still positive. The teaser derivation survives because |y|² = y² absorbs the absolute value; but a condition mixing signed quantities with axis distances must keep the bars until the squaring is justified. The discipline costs one line and saves an entire wrong graph.',
    },
    {
      kind: 'derivation',
      title: 'The Thales machine — the right angle rides the circle, proved',
      statement: 'A point P moves so that ∠APB = 90°, where A(−3, 0) and B(3, 0). Prove that the locus is $x^{2} + y^{2} = 9$ with the endpoints excluded.',
      steps: [
        {
          label: 'Translate the angle into algebra',
          formula: 'PA^{2} + PB^{2} = AB^{2}',
          explanation: 'The Pythagoras reading of the right angle: the angle at P is right exactly when the two squared distances from P add to the squared gap AB. This one line is the geometric heart of the machine — everything after is coordinate bookkeeping.',
        },
        {
          label: 'State it in coordinates',
          formula: '(x + 3)^{2} + y^{2} + (x - 3)^{2} + y^{2} = 36',
          explanation: 'PA² from A(−3, 0), PB² from B(3, 0), and AB = 6 so AB² = 36. No square roots, no absolute values — the condition was handed to us squared.',
        },
        {
          label: 'Expand and collect',
          formula: '2x^{2} + 18 + 2y^{2} = 36 \\;\\Longrightarrow\\; x^{2} + y^{2} = 9',
          explanation: 'The +6x and −6x terms die against each other — the symmetry of the diameter does it unconditionally. What survives is the circle of radius 3 on the given diameter: the angle is inscribed in a semicircle, which the geometry book proved as the Thales theorem; here the SAME circle arrives as a locus, priced in coordinates.',
        },
        {
          label: 'Price the witness and the exclusions',
          explanation: 'At the drawn point P(1.5, 2.5980762) of Figure F4: PA² = 27 and PB² = 9, and the sum is 27 + 9 = 36 = AB² ✓. But the two endpoints A and B themselves are NOT on the locus: at a fixed point the angle is undefined — an angle needs two genuine arms — so the locus is the circle MINUS (−3, 0) and (3, 0). The equation cannot see the difference; the condition can, and the condition wins.',
        },
      ],
      result: '∠APB = 90° on the diameter (−3, 0), (3, 0) prices $x^{2} + y^{2} = 9$ with both endpoints excluded — the Thales circle, now a locus.',
    },
    {
      kind: 'equation',
      latex: 'PA^{2} + PB^{2} = AB^{2} \\;\\Longleftrightarrow\\; x^{2} + y^{2} = a^{2}, \\qquad A = (-a, 0), \\; B = (a, 0) \\tag{1.23}',
      note: 'Equation (1.23), the Thales machine for a diameter of half-length a on the x-axis: the right-angle locus is the circle of radius a on that diameter, endpoints excluded. The pinned case a = 3 gives x² + y² = 9, witnessed at (1.5, 2.5980762) with PA² + PB² = 27 + 9 = 36 = AB². The exclusion is invisible to the equation and visible to the condition — a standing lesson in what algebra cannot say.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the Thales circle, true to scale. The diameter A(−3, 0), B(3, 0) in teal; the rim in violet; the travelling right angle at P(1.5, 2.5980762) in red with PA = √27 = 5.1961524 and PB = 3 priced on the drawing; a second rim point at 210° shows the right angle moves. The check PA² + PB² = 27 + 9 = 36 = AB² runs at the drawn point — not staged, priced.',
      svg: cg105F4('The Thales locus: points P with a right angle APB on the fixed diameter from (−3, 0) to (3, 0) form the circle x² + y² = 9 minus its endpoints, witnessed at (1.5, 2.5980762)', 'A violet circle of radius 156 pixels carries the teal diameter from A(−3, 0) to B(3, 0); the amber point P at 60 degrees joins both endpoints with segments carrying a red right-angle mark; PA = root 27 = 5.1961524 and PB = 3 are labelled; a faint second rim point at 210 degrees carries a faint right-angle mark; notes price PA² + PB² = 36 = AB² at the drawn point.'),
    },

    /* -------------------------------------------------------------- */
    /* (iv) Locus by Elimination of the Parameter                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Locus by Elimination of the Parameter' },
    {
      kind: 'para',
      text: 'Every locus so far arrived as a CONDITION stated in words. There is a second road to a locus, and the conic chapters travel it constantly: hand over the moving point COORDINATES as functions of a parameter — x = g(t), y = h(t) — and let t run. The parameter is a dial: each setting of t places ONE point of the plane, and the full sweep of the dial sweeps out a set. The set is a locus by construction; the task is to find its equation. The method is named elimination of the parameter: combine the two coordinate equations so that t disappears, leaving one equation in x and y alone. What survives the elimination is the locus; what dies in it is the motion.',
    },
    {
      kind: 'para',
      text: 'Figure F5 shows the simplest dial in action: x = cos t, y = sin t. One parameter, one swinging point — and a circle that fills in behind it, position by position, with every address the dial passes through priced before it is visited.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — one parameter, one swinging point: x = cos t, y = sin t sampled at t = 0, 1, 2, 3, 4, 5, 6 (each address computed from the actual functions and labelled to seven decimals). The radius arm stands at t = 2; the arrows follow increasing t. At every t the address satisfies x² + y² = cos²t + sin²t = 1 — the circle is the elimination before it is written.',
      svg: cg105F5('The parametric point (cos t, sin t) swinging on the unit circle, sampled at t = 0 through 6 with seven-decimal addresses and motion arrows; the radius arm stands at t = 2', 'A violet unit circle of radius 145 pixels centred on the origin; seven teal sample dots with labels t = 0 through t = 6 and their exact coordinates; amber radius arm to t = 2; small arrows along the circle show the direction of increasing t; a note states x squared plus y squared equals cos squared plus sin squared equals 1 at every t.'),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — eliminating the dial: (cos t, sin t) to the unit circle',
      steps: [
        'State the family: x = cos t and y = sin t, with t running over the reals — one dial, one point, the whole unit circle swept (Figure F5).',
        'Square the coordinate equations: x² = cos²t and y² = sin²t.',
        'Add, and invoke the identity: x² + y² = cos²t + sin²t = 1 — the parameter dies in one line, because the identity holds for every t at once.',
        'Witness at t = 1: the address is (0.5403023, 0.8414710), and 0.2919266 + 0.7080734 = 1.0000000 ✓ — the identity priced at a drawn instant.',
        'Read the verdict honestly: every address the swing visits satisfies the circle, and every point of the circle carries an angle t — the dial and the equation describe the SAME set. The elimination created nothing; it translated the motion.',
      ],
      answer: 'x² + y² = 1 — the unit circle, re-derived from the parameter in one line.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the ellipse machine: (4cos t, 3sin t) to x²/16 + y²/9 = 1',
      steps: [
        'State the family: x = 4cos t, y = 3sin t — the unit swing stretched to 4 across and 3 up: the swing on the a-circle with its ordinates squeezed by the factor 3/4 (Figure F6).',
        'Isolate the trigonometric parts: cos t = x/4 and sin t = y/3.',
        'Invoke the identity: cos²t + sin²t = 1 becomes x²/16 + y²/9 = 1 — an ellipse of semi-axes a = 4 and b = 3.',
        'Witness at t = 0.7: the address is (3.0593687, 1.9326531), and 9.3597371/16 + 3.7351479/9 = 0.5849836 + 0.4150164 = 1.0000000 ✓ — the pinned engine check, exact at the identity level.',
        'Read the shape: the stretch 4 and the squeeze 3/4 rode through the elimination untouched, landing as the denominators 16 and 9. The parameters of the FAMILY become the constants of the LOCUS.',
      ],
      answer: 'x²/16 + y²/9 = 1 — the ellipse with a = 4, b = 3, witnessed at t = 0.7 by (3.0593687, 1.9326531).',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the ellipse machine, true to scale: the dashed auxiliary circle x² + y² = 16 carries the swing point (4cos 0.7, 4sin 0.7); the dashed orange drop squeezes the ordinate by b/a = 3/4 down to the ellipse witness (3.0593687, 1.9326531). The arms a = 4 and b = 3 are drawn, the four vertices are marked, and the check cos²0.7 + sin²0.7 = 0.5849836 + 0.4150164 = 1.0000000 is printed on the panel.',
      svg: cg105F6('The parametric point (4cos t, 3sin t) swinging on the ellipse x²/16 + y²/9 = 1, with the auxiliary a-circle showing the squeeze of the ordinate by 3/4 and the witness at t = 0.7', 'A violet ellipse of 220 by 165 pixels with a dashed faint auxiliary circle of radius 220; teal arms a = 4 and b = 3; the faint swing point on the a-circle with an orange dashed drop down to the amber ellipse witness labelled t = 0.7 with coordinates; the four vertices marked; the elimination recipe and the identity check printed at the sides.'),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the shifted circle: (2cos t + 1, 2sin t − 3) to (x − 1)² + (y + 3)² = 4',
      steps: [
        'State the family: x = 2cos t + 1 and y = 2sin t − 3 — a radius-2 swing dragged by the constant vector (1, −3).',
        'Isolate the trigonometric parts: cos t = (x − 1)/2 and sin t = (y + 3)/2 — the constants ride along as shifts.',
        'Invoke the identity: ((x − 1)/2)² + ((y + 3)/2)² = 1, which rearranges to (x − 1)² + (y + 3)² = 4 — the circle of radius 2 centred at (1, −3).',
        'Witness at t = 1: the address is (2.0806046, −1.3170580), and the check is exact — (x − 1)² + (y + 3)² = (2cos 1)² + (2sin 1)² = 4(cos²1 + sin²1) = 4 ✓, no rounding to argue with.',
        'Read the lesson of the shift: the drag vector (1, −3) changed the centre and nothing else. Shifting never changes the SHAPE of a locus, only its address — a fact the shift-of-origin chapter will turn into a full machine.',
      ],
      answer: '(x − 1)² + (y + 3)² = 4 — the radius-2 circle centred at (1, −3), witnessed at t = 1 by (2.0806046, −1.3170580).',
    },
    {
      kind: 'example',
      title: 'Illustration 5 — no trigonometry needed: (t² + 1, 2t) to y² = 4(x − 1)',
      steps: [
        'State the family: x = t² + 1 and y = 2t, with t running over the reals — the parameter is an ordinary number now, not an angle.',
        'Solve the EASIER coordinate equation for t: y = 2t hands over t = y/2.',
        'Substitute into the other equation: x = (y/2)² + 1 = y²/4 + 1.',
        'Rearrange to the standard shape: y² = 4(x − 1) — a parabola with vertex (1, 0), opening rightward.',
        'Witness at t = 2: the address is (5, 4), and 4² = 4(5 − 1) = 16 ✓ — pinned, exact, integer: the engine check that the elimination is faithful.',
        'Honesty check the coverage: as t runs over the reals, y = 2t runs over all reals and x = t² + 1 ≥ 1 — the WHOLE parabola is covered, no branch missing, nothing extra tagged on.',
      ],
      answer: 'y² = 4(x − 1) — the rightward parabola of vertex (1, 0), witnessed at t = 2 by the address (5, 4).',
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the product move: (t − 1/t, t + 1/t) to y² − x² = 4',
      steps: [
        'State the family: x = t − 1/t and y = t + 1/t, with t ≠ 0 — at t = 0 the term 1/t explodes, so the dial has one forbidden setting.',
        'Add and subtract the coordinate equations: x + y = 2t and y − x = 2/t.',
        'Multiply the two — the parameter dies in the product: (x + y)(y − x) = (2t)(2/t) = 4, that is y² − x² = 4.',
        'Witness at t = 2: the address is (1.5, 2.5), and 2.5² − 1.5² = 6.25 − 2.25 = 4 ✓ — exact, no rounding.',
        'Honesty check the coverage: y = t + 1/t satisfies |y| ≥ 2 (the AM-GM bound on t + 1/t), and the hyperbola y² − x² = 4 has y² = x² + 4 ≥ 4 — so the WHOLE hyperbola, both branches, is covered. The vertices (0, 2) and (0, −2) are hit at t = 1 and t = −1; positive t drives the upper branch, negative t the lower.',
      ],
      answer: 'y² − x² = 4 — the whole hyperbola, both branches, vertices (0, ±2), witnessed at t = 2 by the address (1.5, 2.5).',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The discipline — drop the subscripts',
      text: 'When a condition mentions TWO points at once — a fixed point and the moving point — the algebra needs two addresses, and the honest notation marks them apart: the moving point writes itself as (x₁, y₁) while the fixed point keeps its letters. During the derivation the subscripts are load-bearing: they stop you from substituting the moving point into itself and from confusing a distance TO the point with a distance FROM it. But the finished equation must describe EVERY point of the locus, and the label 1 was only ever a bookmark for the derivation. The final move of every condition-to-equation run therefore relabels (x₁, y₁) as (x, y) — drop the subscripts — so the printed equation speaks of the general point. The drop is a rename, not a rearrangement: nothing changes except the bookmark. Skipping the move costs marks on the examination: an answer left in (x₁, y₁) reads as a statement about ONE point, and a locus is a statement about ALL of them.',
    },
    {
      kind: 'table',
      caption: 'Table — the parametric families and their eliminations: one identity per row, one locus per row. The identity does the killing; the bookkeeping only feeds it.',
      head: ['The parametric family (x, y)', 'The elimination move', 'The locus it prices'],
      rows: [
        ['(cos t, sin t)', 'square both coordinates and add — cos²t + sin²t = 1', 'x² + y² = 1, the unit circle'],
        ['(4cos t, 3sin t) — a = 4, b = 3', 'isolate cos t = x/4, sin t = y/3, then add', 'x²/16 + y²/9 = 1, the ellipse'],
        ['(2cos t + 1, 2sin t − 3)', 'isolate, then add — the shift rides along untouched', '(x − 1)² + (y + 3)² = 4, the shifted circle'],
        ['(t² + 1, 2t)', 'solve y = 2t for t, substitute into x', 'y² = 4(x − 1), the rightward parabola'],
        ['(t − 1/t, t + 1/t) with t ≠ 0', 'add and subtract the coordinates, then multiply', 'y² − x² = 4, the hyperbola, both branches'],
        ['(4cos t, 4sin t) — the section machine below', 'square and add', 'x² + y² = 16, the radius-4 circle'],
        ['(sec t, tan t)', 'use sec²t − tan²t = 1', 'x² − y² = 1, the hyperbola with |x| ≥ 1 only'],
      ],
    },
    {
      kind: 'para',
      text: 'The section machine of Section 1.2 now meets the parameter, and the meeting is the most examinable idea of this lesson: a ratio condition can IMPORT a parameter into a point that never held one. Fix A(0, 0) and let B swing on the radius-10 circle, B = (10cos t, 10sin t). Ask for the point P that cuts AB internally in the ratio 2 : 3. P is not swinging on anything yet — it is a cut of a segment whose endpoint moves. Watch what the section formula does to the dial.',
    },
    {
      kind: 'derivation',
      title: 'The section-with-parameter machine — the radius-4 circle, proved',
      statement: 'A(0, 0) is fixed; B = (10cos t, 10sin t) swings on the radius-10 circle; P divides AB internally with AP : PB = 2 : 3. Prove that the locus of P is $x^{2} + y^{2} = 16$.',
      steps: [
        {
          label: 'Run the section formula on the moving endpoint',
          formula: 'P = \\frac{2B + 3A}{5} = \\frac{2(10\\cos t,\\; 10\\sin t) + 3(0, 0)}{5} = (4\\cos t,\\; 4\\sin t)',
          explanation: 'The section formula of Section 1.2 — AP : PB = m : n puts P at (mB + nA)/(m + n) — now runs on an endpoint that MOVES. The ratio imports the parameter into P with no new geometry whatsoever: P becomes a parametric point.',
        },
        {
          label: 'Eliminate the parameter',
          formula: 'x^{2} + y^{2} = 16\\cos^{2} t + 16\\sin^{2} t = 16',
          explanation: 'The identity does the killing again. Read the radius honestly: the ratio 2 : 3 scales every vector from A by 2/(2 + 3) = 2/5, and 2/5 of 10 is 4 — P swings on the circle of radius 4.',
        },
        {
          label: 'Witness it at t = 1',
          explanation: 'B = (5.4030231, 8.4147098) sits on the radius-10 circle; the cut delivers P = (2.1612092, 3.3658839), and x² + y² = 4.6708253 + 11.3291747 = 16.0000000 ✓ — the decimals illustrate what the identity guarantees: 16(cos²1 + sin²1) = 16 exactly. Figure F7 draws the whole machine: the outer dial, the inner traced circle, the ratio ticks.',
        },
      ],
      result: 'The 2 : 3 cut of a radius-10 swing prices $x^{2} + y^{2} = 16$ — the section formula first, the identity second, the radius scaled by 2/(2 + 3).',
    },
    {
      kind: 'equation',
      latex: 'P = \\tfrac{m}{m + n}\\,(R\\cos t,\\; R\\sin t) \\;\\Longrightarrow\\; x^{2} + y^{2} = \\left(\\tfrac{mR}{m + n}\\right)^{2} \\tag{1.24}',
      note: 'The section-with-parameter machine in general: a fixed origin, an endpoint swinging on radius R, an internal ratio m : n — the cut rides the circle of radius mR/(m + n) about the fixed point. The pinned case m = 2, n = 3, R = 10 gives x² + y² = 16 with the witness x = 4cos 1 = 2.1612092.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the section-with-parameter machine, true to scale. B swings on the dashed radius-10 circle; P = (4cos t, 4sin t) rides the solid radius-4 circle it traces; the radius OB at t = 1 carries the ratio ticks OP = 4 and PB = 6 — ratio 2 : 3 — with the witness B = (5.4030231, 8.4147098) and P = (2.1612092, 3.3658839) priced on the panel.',
      svg: cg105F7('The section-with-parameter machine: as B swings on the radius-10 circle, the point P cutting OB in the ratio 2 : 3 traces the circle x² + y² = 16, witnessed at t = 1', 'A large dashed faint circle of radius 220 pixels carries the teal point B labelled (10cos t, 10sin t); the solid violet inner circle of radius 88 pixels is the traced locus; the teal radius OB carries the amber cut point P with tick marks reading OP = 4 and PB = 6 in ratio 2 : 3; the right panel lists the section-formula substitution, the locus x² + y² = 16 and the t = 1 witness x = 4cos 1 = 2.1612092.'),
    },
    {
      kind: 'para',
      text: 'One more machine before the verdicts — the centroid, revisited on MOVING vertices. Section 1.3 averaged three fixed addresses; now two of the three swing, one quarter-turn out of phase, while the third sits still. The question is the same as always: what does the average do?',
    },
    {
      kind: 'derivation',
      title: 'The centroid-locus machine — (3x − 3)² + (3y − 1)² = 8, proved step by step',
      statement: 'A = (2cos a, 2sin a) and B = (2sin a, −2cos a) swing on the circle x² + y² = 4 as the parameter a runs, while C(3, 1) stays fixed. Prove that the locus of the centroid G(x, y) of triangle ABC is $(3x - 3)^{2} + (3y - 1)^{2} = 8$.',
      steps: [
        {
          label: 'Write the centroid coordinates',
          formula: 'x = \\tfrac{2\\cos a + 2\\sin a + 3}{3}, \\qquad y = \\tfrac{2\\sin a - 2\\cos a + 1}{3}',
          explanation: 'The centroid machine of Section 1.3 — average the three addresses. The parameter a rides into BOTH coordinates through A and B; the fixed vertex C contributes only the constants 3 and 1.',
        },
        {
          label: 'Strip the constants off each coordinate',
          formula: '3x - 3 = 2(\\cos a + \\sin a), \\qquad 3y - 1 = 2(\\sin a - \\cos a)',
          explanation: 'Multiply through by 3 and subtract the constant part of each coordinate: 3x − 3 keeps the moving part of x, 3y − 1 keeps the moving part of y. The constants (3, 1) — the address of C — are about to become the centre of the coming circle.',
        },
        {
          label: 'Square and add — the cross terms kill each other',
          formula: '(3x - 3)^{2} + (3y - 1)^{2} = 4\\left[(\\cos a + \\sin a)^{2} + (\\sin a - \\cos a)^{2}\\right] = 4(2) = 8',
          explanation: 'Expand the brackets: (cos a + sin a)² carries the cross term 2 cos a sin a, and (sin a − cos a)² carries the exact opposite −2 sin a cos a. The cross terms die in the sum — unconditionally, for every a — leaving cos² + sin² + sin² + cos² = 2. The identity does the killing one more time, now through cancellation.',
        },
        {
          label: 'Read the verdict',
          formula: '(3x - 3)^{2} + (3y - 1)^{2} = 8 \\;\\Longleftrightarrow\\; (x - 1)^{2} + \\left(y - \\tfrac{1}{3}\\right)^{2} = \\tfrac{8}{9}',
          explanation: 'Divide the constant 8 by the 9 from the two squared threes: the locus is the circle of centre (1, 1/3) — the fixed vertex C scaled by 1/3, since the swinging pair averages to the origin — and radius √(8/9) = 2√2/3 = 0.9428090.',
        },
        {
          label: 'Witness it at a = 0.9',
          explanation: 'A = (1.2432199, 1.5666538) and B = (1.5666538, −1.2432199) — quarter-turn twins, both on x² + y² = 4 ✓. The centroid is G = (1.9366246, 0.4411446), and (3x − 3)² + (3y − 1)² = 7.8953905 + 0.1046095 = 8.0000000 ✓ — the identity priced at a drawn instant.',
        },
      ],
      result: 'The centroid of the quarter-turn pair and the fixed vertex C(3, 1) prices $(3x - 3)^{2} + (3y - 1)^{2} = 8$ — the circle of centre (1, 1/3) and radius 2√2/3 = 0.9428090.',
    },
    {
      kind: 'equation',
      latex: 'G = \\tfrac{1}{3}(A + B + C) \\;\\Longrightarrow\\; (3x - 3)^{2} + (3y - 1)^{2} = 8, \\quad A = (2\\cos a,\\, 2\\sin a), \\; B = (2\\sin a,\\, -2\\cos a), \\; C = (3, 1) \\tag{1.25}',
      note: 'Equation (1.25), the centroid-locus machine, pinned: the quarter-turn swing of A and B averages to zero, so the centroid rides the circle of centre (1, 1/3) — C scaled by 1/3 — and radius 2√2/3 = 0.9428090, witnessed at a = 0.9 by G = (1.9366246, 0.4411446). Two machines in sequence: the average first, the identity second.',
    },

    /* -------------------------------------------------------------- */
    /* (v) Reading an Equation as a Verdict                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading an Equation as a Verdict' },
    {
      kind: 'para',
      text: 'Everything so far ran left to right across Equation (1.20): a condition went in, an equation came out. The reverse direction is just as important and twice as quick: an equation is a VERDICT MACHINE. Substitute any address into the left side, compare the two sides, and the equation classifies the point — on the locus, or off it, and usually on which side of it. One substitution, one verdict; the graph never needs to be drawn first.',
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the circle membership test on x² + y² = 9',
      steps: [
        'The question the equation answers: given an address, is it ON the locus — and if not, on which side?',
        'Substitute (2, √5): the left side is 4 + 5 = 9 — exact equality. The point IS on the circle: its distance from the centre is √9 = 3 ✓.',
        'Substitute (2, 2): the left side is 4 + 4 = 8 < 9 — the left side under-runs the radius squared: the point is INSIDE, at distance √8 = 2.8284271 from the centre.',
        'Substitute (3, 2): the left side is 9 + 4 = 13 > 9 — the left side over-runs: the point is OUTSIDE, at distance √13 = 3.6055513.',
        'Name the rule: on the circle x² + y² = r² centred at the origin, the expression x² + y² IS the squared distance from the centre — so comparing it with r² compares the distance with the radius. Equal: on. Less: inside. More: outside. The same reading works for every locus equation once you can name what its left side measures.',
      ],
      answer: '(2, √5) lies ON the circle; (2, 2) lies INSIDE at distance √8 = 2.8284271; (3, 2) lies OUTSIDE at distance √13 = 3.6055513.',
    },
    {
      kind: 'para',
      text: 'This verdict-reading is the skill the whole book now leans on. Every conic ahead is a locus wearing an equation: the circle is the fixed-distance locus of this lesson grown up; the parabola is the point-versus-line teaser of Section 3 formalized; the ellipse is the more-than-gap sum-of-distances case of the three-line census; the hyperbola is the difference case that the family (t − 1/t, t + 1/t) pre-figured. In each chapter the definition will be a condition, the derivation an elimination or a translation of this lesson, and the graph a verdict machine of exactly the kind Illustration 7 ran. Learn the method here and the conics become reading comprehension.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Section 1.1 — Axes, Quadrants and the Address of a Point: the frame and the sign passport; every locus in this lesson was drawn on it.',
        'Section 1.2 — Distance, Section and the Area of a Polygon: the distance machine powering every condition here, and the section formula that powered the radius-4 machine.',
        'Section 1.3 — The Centres of a Triangle in Coordinates: the centroid machine, reused today on MOVING vertices.',
        'Section 1.4 — Polar Coordinates: the angle parameter behind the circle, ellipse and hyperbola families; the identities cos²t + sin²t = 1 and sec²t − tan²t = 1 are its native language.',
        'Section 1.5 — this lesson: the condition-to-equation method, the bridge every conic chapter will cross — the condition in, the equation out, the verdict back.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of this lesson',
      text: 'Four recurring tasks, with the pinned witnesses to drill. (1) FIND THE LOCUS: equidistant from (0, 0) and (6, 0) prices x = 3; equidistant from (1, 2) and (5, 4) prices 2x + y = 9 with the witness PA = PB = √5 = 2.2360680 at (3, 3); PA² − PB² = −24 on (0, 0), (6, 0) prices x = 1; equidistant from (0, 4) and the x-axis prices x² − 8y + 16 = 0; the right angle on (−3, 0), (3, 0) prices x² + y² = 9 MINUS the endpoints. (2) ELIMINATE THE PARAMETER: (t² + 1, 2t) gives y² = 4(x − 1) with the witness t = 2 → (5, 4); (t − 1/t, t + 1/t) gives y² − x² = 4 with the witness t = 2 → (1.5, 2.5); (4cos t, 3sin t) gives x²/16 + y²/9 = 1 with the witness t = 0.7 → (3.0593687, 1.9326531); the 2 : 3 cut of a radius-10 swing gives x² + y² = 16. (3) CLASSIFY BEFORE COMPUTING: PA = 5 is a circle; a sum equal to the gap is a segment; a sum less than the gap is NOTHING — say the triangle inequality out loud, it is the whole answer. (4) STATE THE DISCIPLINE: the moving point is (x₁, y₁) during the derivation and (x, y) in the answer — drop the subscripts, every time. The recurring traps: forgetting the Thales endpoint exclusions; writing y for |y| in axis distances; squaring a condition with a negative or unsigned side; and leaving a parameter alive in the final equation — a locus equation contains exactly two letters, x and y, and nothing else.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [1, 4, 1, 2, 3] — PINNED, exact 14123)                */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Which statement is the DEFINITION of the locus of a condition?',
          options: [
            'the path a moving point happens to trace first, before the condition is imposed',
            'the set of ALL points satisfying the condition, and ONLY those points — every qualifying point in, every failing point out',
            'any curve that can be written as an equation in x and y',
            'the shortest set of points connecting two fixed points',
            'the region between a curve and the axes that contains it',
          ],
          answer: 1,
          explain: 'Option (b) is the definition, both words doing their work: ALL forbids a sample of the qualifying points, ONLY forbids a region that merely contains them — membership is all or nothing. Option (a) confuses the locus with one possible MOTION: the moving point may never visit every qualifying position, yet the locus is the complete set (Figure F1 showed ghost positions plus a trail; the circle was the locus, not the trail). Option (c) puts the cart before the horse — the equation is the locus TRANSLATED into address language, not the other way round, and some loci (a segment, an empty set) are not curves at all. Option (d) describes one particular locus — the segment of the classification gallery — not the definition. Option (e) invents a boundary condition no definition states. The witnesses that separate the options: PA + PB = AB prices the segment (a locus that is not a curve), and PA + PB < AB prices nothing at all — both fatal to any curve-based or path-based definition.',
        },
        {
          q: 'A point P moves equidistant from A(0, 0) and B(6, 0). What is the equation of its locus?',
          options: [
            'y = 3',
            'x = 6',
            'y = x',
            'x² + y² = 6',
            'x = 3',
          ],
          answer: 4,
          explain: 'Square the condition PA = PB: x² + y² = (x − 6)² + y², and the y² dies at once; expanding the right side gives x² = x² − 12x + 36, so 12x = 36 and x = 3 — option (e). The machine of Equation (1.21) says the same: 2(6 − 0)x + 2(0 − 0)y = 36 + 0 − 0 − 0. Option (a) would be the bisector of (0, 6) and (0, 0) — a different pair on a different axis. Option (b) passes through B, where PB = 0 but PA = 6 — hardly equidistant. Option (c) is the diagonal, equidistant from the axes, not from these two points. Option (d) confuses the bisector with a distance condition: PA = PB prices a LINE, while a fixed distance PA = √6 would price the circle x² + y² = 6. Witness for the correct option: (3, 3) gives PA = √18 = 4.2426407 = PB ✓.',
        },
        {
          q: 'Which of these conditions prices NOTHING — an empty locus?',
          options: [
            'PA = 5 with A the origin',
            'PA + PB < AB with A(0, 0) and B(6, 0)',
            'PA + PB = AB with A(0, 0) and B(6, 0)',
            '∠APB = 90° with A(−3, 0) and B(3, 0)',
            'PA = PB with A(1, 2) and B(5, 4)',
          ],
          answer: 1,
          explain: 'Option (b) asks for a triangle with perimeter thinner than its own base: the triangle inequality says PA + PB ≥ AB at EVERY point of the plane without exception, so no point qualifies — the locus is the empty set, and no equation can be written for it. Option (c) is its boundary twin and prices the segment AB itself: every interior point pays PA + PB = 6 exactly, the endpoints pay 0 + 6 and 6 + 0, and the off-segment point (3, 4) pays 5 + 5 = 10 and is refused — a locus, but a segment, not a curve. Option (a) is the fixed-distance machine: the circle x² + y² = 25. Option (d) is the Thales machine: the circle x² + y² = 9 minus the two endpoints, where the angle degenerates. Option (e) is the perpendicular-bisector machine: the line 2x + y = 9, witnessed at (3, 3) with PA = PB = √5 = 2.2360680. The moral of the distractors: every non-empty condition above is priced by the three-line census BEFORE the algebra — the empty case is the one the census kills outright.',
        },
        {
          q: 'The family is x = t² + 1, y = 2t. Eliminating the parameter t gives which locus equation?',
          options: [
            'x = y² + 1 — solved for the wrong letter and left unsimplified',
            'y² = 4x — the shift of the vertex was lost on the way',
            'y² = 4(x − 1)',
            'y = 4(x − 1)² — the squaring landed on the wrong side',
            'x² + y² = 1 — confused with the trigonometric family',
          ],
          answer: 2,
          explain: 'Solve the easier coordinate equation for the parameter: y = 2t gives t = y/2. Substitute into the other: x = (y/2)² + 1 = y²/4 + 1, and rearrange: y² = 4(x − 1) — option (c), the rightward parabola of vertex (1, 0). Option (a) stops one algebra step short and reads backwards. Option (b) forgets the +1 that shifted the vertex to (1, 0) instead of the origin. Option (d) squares the wrong variable — the parameter entered x through t², so the SQUARE survives in y, not in x. Option (e) is a different family altogether: it belongs to (cos t, sin t), where the identity kills the parameter. The pinned witness settles every option at once: t = 2 gives the address (5, 4), and 4² = 4(5 − 1) = 16 ✓ — the address satisfies (c) and none of the others.',
        },
        {
          q: 'What exactly does the drop-the-subscripts discipline require at the END of a condition-to-equation run?',
          options: [
            'keep the subscripts — the final equation should stay in (x₁, y₁) to show where the moving point was',
            'delete the subscripts at the START, before the condition is even written',
            'replace the parameter t with a subscript to keep the notation uniform',
            'write the moving point as (x₁, y₁) while the algebra runs, then relabel it as (x, y) in the finished equation, so the result speaks of the general point',
            'subscript the fixed point instead, since the moving point is the star of the derivation',
          ],
          answer: 3,
          explain: 'Option (d) is the discipline, both halves of it. During the derivation the subscripts are load-bearing — they keep the moving address (x₁, y₁) distinct from the fixed point\u2019s letters, and they stop you from substituting the moving point into itself. But the label 1 is only a bookmark: the finished equation must describe EVERY point of the locus, so the last move relabels (x₁, y₁) as (x, y) — a rename, not a rearrangement; nothing in the equation changes except the bookmark. Option (a) leaves the answer reading as a statement about ONE point — an examination deduction, since a locus is a statement about ALL of them. Option (b) destroys the bookkeeping while it is still needed and invites substituting the moving point into itself. Option (c) confuses two different objects: the parameter is a dial value, not an address label, and no substitution of one for the other is meaningful. Option (d) being correct, option (e) simply inverts a convention that exists to protect the moving point — the fixed point\u2019s letters are already distinct.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Condition, Machine, Verdict',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Write the equation of the locus of points whose distance from the origin is 4, name two witnesses that lie on it, and one address that fails.',
            solution: [
              'Name the moving point: P(x, y), the fixed point the origin O(0, 0).',
              'State the condition in coordinates: PO = 4 gives √(x² + y²) = 4.',
              'Square both sides — both are non-negative, so no branch is manufactured: x² + y² = 16.',
              'Drop the subscripts (none were needed: the fixed point is the origin) and read: the locus is the circle of radius 4 centred at O.',
              'Witness the equation: (4, 0) gives 16 + 0 = 16 ✓ and (0, 4) gives 0 + 16 = 16 ✓.',
              'Refuse the failure: (2, 2) gives 4 + 4 = 8 < 16 — inside the rim, not on it, all or nothing.',
            ],
            answer: 'x² + y² = 16 — the radius-4 circle centred at O; (4, 0) and (0, 4) on it, (2, 2) inside and refused.',
          },
          {
            q: 'Find the locus of points equidistant from A(2, 0) and B(8, 0), and check the equation at a witness.',
            solution: [
              'State the condition: PA = PB with A(2, 0) and B(8, 0); square it — (x − 2)² + y² = (x − 8)² + y².',
              'Cancel y² on both sides and expand: x² − 4x + 4 = x² − 16x + 64 — the squared terms die, exactly as the machine of Equation (1.21) guarantees.',
              'Collect the survivors: 12x = 60, so x = 5 — the vertical bisector through the midpoint (5, 0).',
              'Witness it: at (5, 3), PA = √(3² + 3²) = √18 = 4.2426407 and PB = √(3² + 3²) = √18 = 4.2426407 — equal ✓.',
              'Read the verdict: every point of x = 5 answers the condition, the y-coordinate is free — the whole line, and nothing else.',
            ],
            answer: 'x = 5 — the perpendicular bisector; the witness (5, 3) pays PA = PB = √18 = 4.2426407.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Points P move equidistant from A(1, 1) and B(7, 7). Derive the equation of the locus, verify it contains the midpoint, and price one non-midpoint witness.',
            solution: [
              'Square the condition: (x − 1)² + (y − 1)² = (x − 7)² + (y − 7)².',
              'Expand both sides: x² − 2x + 1 + y² − 2y + 1 = x² − 14x + 49 + y² − 14y + 49; the x² and y² die on both sides, as Equation (1.21) promises.',
              'Collect: 12x + 12y = 96, that is x + y = 8 — a line of slope −1, perpendicular to AB of slope 1 ✓.',
              'Check the midpoint M(4, 4): 4 + 4 = 8 ✓, and MA = √(3² + 3²) = √18 = 4.2426407 = MB ✓.',
              'Price a non-midpoint: at (3, 5), the equation gives 3 + 5 = 8 ✓ and PA = √(2² + 4²) = √20 = 4.4721360 = PB ✓ — the line answers for all its points, midpoint or not.',
            ],
            answer: 'x + y = 8 — the bisector; the midpoint (4, 4) pays √18 and the non-midpoint (3, 5) pays PA = PB = √20 = 4.4721360.',
          },
          {
            q: 'Eliminate the parameter from x = 3cos t + 1, y = 3sin t + 2. Name the locus with its centre and radius, and verify at t = 1.',
            solution: [
              'Isolate the trigonometric parts: cos t = (x − 1)/3 and sin t = (y − 2)/3 — the constants ride along as shifts.',
              'Invoke the identity: ((x − 1)/3)² + ((y − 2)/3)² = 1, which rearranges to (x − 1)² + (y − 2)² = 9.',
              'Read the verdict: a circle of centre (1, 2) and radius 3 — the shift (1, 2) moved only the centre, the 3 set the radius.',
              'Verify at t = 1: the address is (1 + 3·0.5403023, 2 + 3·0.8414710) = (2.6209069, 4.5244130), and the check is exact — (3cos 1)² + (3sin 1)² = 9(cos²1 + sin²1) = 9 ✓.',
              'Hence the locus is fully priced: equation, centre, radius, and a drawn witness all agree.',
            ],
            answer: '(x − 1)² + (y − 2)² = 9 — centre (1, 2), radius 3; the t = 1 witness (2.6209069, 4.5244130) sits on it.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A point P moves so that PA² − PB² = 16, where A(0, 0) and B(8, 0). Find the locus, classify its shape, and price two witnesses on it.',
            solution: [
              'State the condition in coordinates: (x² + y²) − ((x − 8)² + y²) = 16.',
              'Expand and cancel: x² + y² − x² + 16x − 64 − y² = 16, that is 16x − 64 = 16 — the squared terms died twice over, first the y², then the x².',
              'Solve: 16x = 80, so x = 5 — a vertical line, and NOT the bisector x = 4: the constant difference tips the balance off the midpoint.',
              'Witness twice: at (5, 2), PA² = 25 + 4 = 29 and PB² = 9 + 4 = 13, difference 29 − 13 = 16 ✓; at (5, −1), PA² = 25 + 1 = 26 and PB² = 9 + 1 = 10, difference 16 ✓ again.',
              'Classify honestly: the y-coordinate never entered the pricing, so the locus is the WHOLE line x = 5 — a straight line from the constant-difference machine, witnessed in Figure S1.',
            ],
            answer: 'x = 5 — a vertical line; the witnesses (5, 2) with 29 − 13 = 16 and (5, −1) with 26 − 10 = 16.',
            figures: [
              {
                caption: 'Solved on the figure: the constant-difference machine prices the vertical line x = 5 between A(0, 0) and B(8, 0), with both witnesses priced — (5, 2) paying 29 − 13 = 16 and (5, −1) paying 26 − 10 = 16.',
                svg: cg105S1(),
              },
            ],
          },
          {
            q: 'Find the locus of points equidistant from the fixed point (0, 6) and the x-axis. Where is the vertex, and which point of the form (6, y) lies on the curve?',
            solution: [
              'Name the two distances: the drop to (0, 6) is √(x² + (y − 6)²); the drop to the x-axis is |y| — the axis is a line, so the distance never goes negative.',
              'Square, with the non-negativity check: both sides are non-negative, so x² + (y − 6)² = y² is safe.',
              'Expand and cancel: x² + y² − 12y + 36 = y², that is x² − 12y + 36 = 0 — Equation (1.22) with k = 6.',
              'Read the vertex: at x = 0 the equation gives y = 3 — exactly halfway between the focus (0, 6) and the directrix y = 0, the halfway-ness doing its work.',
              'Price (6, y): substituting gives 36 − 12y + 36 = 0, so y = 6 — the point (6, 6) lies on the curve, and its two distances agree: 6 to the focus, 6 down to the axis ✓.',
            ],
            answer: 'x² − 12y + 36 = 0 — the parabola of vertex (0, 3); the point (6, 6) lies on it with both distances equal to 6.',
          },
          {
            q: 'Eliminate the parameter from x = 2t², y = 4t, verify the witness at t = 2, and state exactly what part of the curve the dial covers.',
            solution: [
              'Solve the easier coordinate equation for the parameter: y = 4t gives t = y/4.',
              'Substitute into x = 2t²: x = 2(y/4)² = y²/8.',
              'Rearrange to the standard shape: y² = 8x — a rightward parabola of vertex (0, 0).',
              'Witness at t = 2: the address is (8, 8), and 8² = 8·8 = 64 ✓ — exact, integer, no rounding.',
              'Coverage honesty: t = 0 delivers the vertex (0, 0); positive t drives the upper arm and negative t the lower, while y = 4t covers every real value — the WHOLE parabola is priced, nothing missing, nothing extra.',
            ],
            answer: 'y² = 8x — the whole rightward parabola of vertex (0, 0), witnessed at t = 2 by the address (8, 8).',
          },
        ] },

        { level: 'L4', questions: [
          {
            q: 'A point P moves so that ∠APB = 90°, where A(−4, 0) and B(4, 0). Derive the locus equation, price the witness (0, 4), and state which points of that circle are NOT on the locus.',
            solution: [
              'Translate the angle first: ∠APB = 90° says PA² + PB² = AB² = 64 — the Pythagoras reading of the right angle, the geometric heart of the machine.',
              'State it in coordinates: (x + 4)² + y² + (x − 4)² + y² = 64.',
              'Expand and collect: 2x² + 32 + 2y² = 64 — the +8x and −8x terms die against each other, the symmetry of the diameter doing the work unconditionally — so x² + y² = 16.',
              'Price the witness (0, 4): PA = PB = 4, and PA² + PB² = 16 + 16 = 32 = AB² ✓ — Figure S2 draws it with the right-angle mark in place.',
              'State the exclusions: at A and B the angle is undefined — an angle needs two genuine arms — so the endpoints (−4, 0) and (4, 0) are NOT on the locus. The equation cannot see the difference; the condition can, and the condition wins.',
            ],
            answer: 'x² + y² = 16 minus the two endpoints; the witness (0, 4) pays PA = PB = 4 with 16 + 16 = 32 = AB².',
            figures: [
              {
                caption: 'Solved on the figure: the Thales machine on the diameter (−4, 0), (4, 0) prices the circle x² + y² = 16, witnessed at (0, 4) with PA = PB = 4 and PA² + PB² = 32 = AB² — the endpoints excluded because the angle degenerates there.',
                svg: cg105S2(),
              },
            ],
          },
          {
            q: 'A(0, 0) is fixed and B = (6cos t, 6sin t) swings on the radius-6 circle. P divides AB internally in the ratio 1 : 2. Find the locus of P and verify the witness at t = 60°.',
            solution: [
              'Run the section formula on the moving endpoint: P = (1·B + 2·A)/3 = (2cos t, 2sin t) — the ratio imports the parameter into P with no new geometry.',
              'Eliminate: x² + y² = 4cos²t + 4sin²t = 4 — the identity kills the dial in one line.',
              'Read the radius honestly: the ratio 1 : 2 scales every vector from A by 1/(1 + 2) = 1/3, and 1/3 of 6 is 2 — P swings on the radius-2 circle, the machine of Equation (1.24) with mR/(m + n) = 2.',
              'Verify at t = 60°: the address is (2·0.5, 2·0.8660254) = (1, 1.7320508), and 1 + 3 = 4 ✓ — exact, since cos 60° = 1/2 and sin 60° = √3/2.',
              'Classify: the whole rim of the radius-2 circle centred at A, and nothing else — B\u2019s radius-6 dial never touches the equation; only the scaled copy of it does.',
            ],
            answer: 'x² + y² = 4 — the radius-2 circle centred at A; the t = 60° witness (1, 1.7320508) pays 1 + 3 = 4 exactly.',
          },
          {
            q: 'Points P move equidistant from A(−2, 3) and B(4, −1). Derive the locus equation, verify it at the midpoint, and price one non-midpoint witness on the line.',
            solution: [
              'Square the condition: (x + 2)² + (y − 3)² = (x − 4)² + (y + 1)².',
              'Expand: x² + 4x + 4 + y² − 6y + 9 = x² − 8x + 16 + y² + 2y + 1; the x² and y² die on both sides — Equation (1.21) at work on an oblique pair.',
              'Collect: 12x − 8y = 4, that is 3x − 2y = 1 — a line of slope 3/2, perpendicular to AB of slope (−1 − 3)/(4 + 2) = −2/3 ✓, through the midpoint (1, 1).',
              'Verify the midpoint M(1, 1): the equation gives 3 − 2 = 1 ✓, and MA = √(3² + 2²) = √13 = 3.6055513 = MB ✓.',
              'Price a non-midpoint: at (3, 4), the equation gives 9 − 8 = 1 ✓ and PA = √(5² + 1²) = √26 = 5.0990195 = PB ✓ — Figure S3 draws both witnesses on the green line.',
            ],
            answer: '3x − 2y = 1 — the bisector; the midpoint (1, 1) pays √13 = 3.6055513 and the non-midpoint (3, 4) pays √26 = 5.0990195.',
            figures: [
              {
                caption: 'Solved on the figure: the bisector of A(−2, 3) and B(4, −1) is the line 3x − 2y = 1, with the midpoint witness (1, 1) paying √13 = 3.6055513 and the non-midpoint (3, 4) paying √26 = 5.0990195 — equal ticks on both pairs.',
                svg: cg105S3(),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'A = (3cos a, 3sin a) and B = (3sin a, −3cos a) swing on the radius-3 circle while C(5, 2) is fixed. Prove that the centroid G(x, y) of triangle ABC traces a circle, and find its centre and radius.',
            solution: [
              'Average the three addresses: x = (3cos a + 3sin a + 5)/3 and y = (3sin a − 3cos a + 2)/3 — the centroid machine of Section 1.3, now on moving vertices.',
              'Strip the constants: 3x − 5 = 3(cos a + sin a) and 3y − 2 = 3(sin a − cos a) — the fixed vertex C(5, 2) survives only as the constants 5 and 2.',
              'Square and add: (3x − 5)² + (3y − 2)² = 9[(cos a + sin a)² + (sin a − cos a)²] — the cross terms 2 cos a sin a and −2 sin a cos a die in the sum, leaving 9·2 = 18.',
              'Read the verdict: (3x − 5)² + (3y − 2)² = 18, that is (x − 5/3)² + (y − 2/3)² = 2 — the circle of centre (5/3, 2/3), the fixed vertex scaled by 1/3 because the swinging pair averages to the origin, and radius √2 = 1.4142136.',
              'Witness at a = 0.9: A = (1.8648299, 2.3499807), B = (2.3499807, −1.8648299), the centroid G = (3.0716035, 0.8283836), and (3x − 5)² + (3y − 2)² = 17.7646287 + 0.2353713 = 18.0000000 ✓ — the identity priced at a drawn instant.',
            ],
            answer: '(3x − 5)² + (3y − 2)² = 18 — the circle of centre (5/3, 2/3) and radius √2 = 1.4142136; witness G(3.0716035, 0.8283836) at a = 0.9.',
          },
          {
            q: 'Eliminate the parameter from x = t + 1/t, y = t − 1/t (t ≠ 0). Locate the vertices of the resulting curve, and explain why no point with |x| < 2 can lie on it.',
            solution: [
              'Add and subtract the coordinate equations: x + y = 2t and x − y = 2/t.',
              'Multiply the two — the parameter dies in the product: (x + y)(x − y) = (2t)(2/t) = 4, that is x² − y² = 4 — a hyperbola opening along the x-axis.',
              'Locate the vertices: y = 0 gives x² = 4, so (2, 0) and (−2, 0); the dial delivers them at t = 1 and t = −1 ✓ — check: 1 + 1 = 2 and −1 − 1 = −2.',
              'Prove the bound: for t > 0, AM-GM gives t + 1/t ≥ 2; for t < 0 the same argument on −t gives t + 1/t ≤ −2. So |x| ≥ 2 everywhere on the locus — no point with |x| < 2 can lie on it, which matches the curve\u2019s own demand x² = y² + 4 ≥ 4.',
              'Coverage honesty: y = t − 1/t takes every real value, and for each |x| ≥ 2 both signs of y are delivered by the dial — the WHOLE hyperbola, both branches, priced by one forbidden setting (t = 0) and one identity.',
            ],
            answer: 'x² − y² = 4 — the hyperbola with vertices (±2, 0), delivered at t = ±1; |x| ≥ 2 always, so the strip between the branches carries no locus points.',
          },
          {
            q: 'Eliminate the parameter from x = 5 + 4cos t, y = 3sin t, name the locus with all its constants, and verify the witness at t = 1.2.',
            solution: [
              'Isolate the trigonometric parts: cos t = (x − 5)/4 and sin t = y/3 — the shift 5 rides on the x-equation alone, and no shift rides on y.',
              'Invoke the identity: ((x − 5)/4)² + (y/3)² = 1, that is (x − 5)²/16 + y²/9 = 1.',
              'Read the constants: an ellipse of centre (5, 0), horizontal semi-axis a = 4 and vertical semi-axis b = 3 — the shift moved only the centre, exactly as the shifted-circle Illustration promised.',
              'Verify at t = 1.2: the address is (5 + 4·0.3623578, 3·0.9320391) = (6.4494310, 2.7961173), and the check is exact at the identity level — (4cos 1.2)²/16 + (3sin 1.2)²/9 = cos²1.2 + sin²1.2 = 1 ✓.',
              'Coverage honesty: as t runs, the dial sweeps the WHOLE ellipse — every point of it carries a parameter, no arc missing — and the four vertices (1, 0), (9, 0), (5, 3), (5, −3) are hit at t = π, 0, π/2, 3π/2.',
            ],
            answer: '(x − 5)²/16 + y²/9 = 1 — the ellipse of centre (5, 0) with a = 4, b = 3; the witness at t = 1.2 is (6.4494310, 2.7961173).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'A point P moves so that PA = 2·PB, where A(0, 0) and B(3, 0). Derive the locus equation, classify it, and price the three witnesses (4, 2), (2, 0) and (6, 0).',
            solution: [
              'State the condition in coordinates: √(x² + y²) = 2√((x − 3)² + y²); square it — both sides non-negative — to get x² + y² = 4((x − 3)² + y²).',
              'Expand: x² + y² = 4x² − 24x + 36 + 4y²; collect everything leftward: 3x² + 3y² − 24x + 36 = 0.',
              'Divide by 3 and complete the square: x² + y² − 8x + 12 = 0, that is (x − 4)² + y² = 4.',
              'Classify: a circle — the Apollonius circle — of centre (4, 0) and radius 2. The ratio 2 ≠ 1 bent the bisector idea into a curve whose centre drifted off the midpoint, clean past B.',
              'Price the witnesses: at (4, 2), PA = √(16 + 4) = √20 = 4.4721360 and PB = √(1 + 4) = √5 = 2.2360680 — exactly half ✓; at (2, 0), PA = 2 and PB = 1 ✓; at (6, 0), PA = 6 and PB = 3 ✓ — Figure S4 draws all three on the circle.',
              'Contrast with the census: the equal-ratio case PA = PB prices a LINE; the unequal ratio prices a CIRCLE. The shape of the condition, not its size, picks the verdict.',
            ],
            answer: '(x − 4)² + y² = 4 — the Apollonius circle of centre (4, 0) and radius 2; witnesses (4, 2), (2, 0) and (6, 0) all priced with PA = 2·PB.',
            figures: [
              {
                caption: 'Solved on the figure: the ratio condition PA = 2·PB for A(0, 0) and B(3, 0) prices the Apollonius circle (x − 4)² + y² = 4 — witness (4, 2) with PA = √20 = 4.4721360 and PB = √5 = 2.2360680, and the axis witnesses (2, 0) and (6, 0) priced on the x-axis.',
                svg: cg105S4(),
              },
            ],
          },
          {
            q: 'Eliminate the parameter from x = sec t, y = tan t. Name the locus, identify exactly which parts of the standard curve the dial delivers, and price the witness at t = 1.',
            solution: [
              'The relevant identity is sec²t − tan²t = 1 — the Pythagorean identity of Section 1.4\u2019s wheel, the minus sign doing the work this time.',
              'Substitute the coordinate equations directly: x² − y² = 1 — no solving, no rearranging; the parameter dies by identity, the fastest elimination in the lesson.',
              'Honesty check the coverage: |sec t| ≥ 1 for every real t (the cosine never exceeds 1 in size), so |x| ≥ 1 on the locus; y = tan t sweeps every real value. The dial delivers the FULL hyperbola x² − y² = 1 — both branches, with the vertices (±1, 0) hit at t = 0 and t = π.',
              'Price the witness at t = 1: the address is (1/cos 1, sin 1/cos 1) = (1.8508157, 1.5574077), and the check is exact — sec²1 − tan²1 = 1 ✓, the identity itself, no rounding to argue with.',
              'Contrast the two elimination identities: cos²t + sin²t = 1 ADDS to a circle, sec²t − tan²t = 1 SUBTRACTS to a hyperbola — the sign of the identity is the shape of the locus.',
            ],
            answer: 'x² − y² = 1 — the whole hyperbola, both branches, vertices (±1, 0); the witness at t = 1 is (1.8508157, 1.5574077).',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards (6)                                               */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The circle machine',
      latex: '\\sqrt{(x - a)^{2} + (y - b)^{2}} = r \\;\\Longleftrightarrow\\; (x - a)^{2} + (y - b)^{2} = r^{2}',
      note: 'The fixed-distance locus: PA = r about A(a, b) prices the circle. Pinned case: PA = 3 from the origin — x² + y² = 9.',
    },
    {
      kind: 'formula',
      name: 'The perpendicular-bisector machine',
      latex: '2(b - a)\\,x + 2(d - c)\\,y = b^{2} + d^{2} - a^{2} - c^{2} \\qquad (A = (a, c),\\; B = (b, d))',
      note: 'PA = PB is ALWAYS linear — the x² and y² terms die on both sides. Pinned cases: x = 3 and 2x + y = 9, with PA = PB = √5 = 2.2360680 at the witness (3, 3).',
    },
    {
      kind: 'formula',
      name: 'The point-versus-axis parabola',
      latex: 'x^{2} + (y - k)^{2} = y^{2} \\;\\Longleftrightarrow\\; x^{2} - 2k\\,y + k^{2} = 0',
      note: 'Equidistance from the fixed point (0, k) and the x-axis; the vertex sits at (0, k/2), halfway between focus and directrix. Pinned case k = 4: x² − 8y + 16 = 0, witness (0, 2).',
    },
    {
      kind: 'formula',
      name: 'The Thales machine',
      latex: 'PA^{2} + PB^{2} = AB^{2} \\;\\Longleftrightarrow\\; x^{2} + y^{2} = a^{2} \\qquad (A = (-a, 0),\\; B = (a, 0),\\; \\text{endpoints excluded})',
      note: 'The right angle on a fixed diameter prices the circle on that diameter, endpoints excluded. Pinned case a = 3: x² + y² = 9, witness (1.5, 2.5980762) with PA² + PB² = 27 + 9 = 36.',
    },
    {
      kind: 'formula',
      name: 'The parametric families',
      latex: '(a\\cos t,\\, b\\sin t) \\to \\frac{x^{2}}{a^{2}} + \\frac{y^{2}}{b^{2}} = 1, \\qquad (t^{2} + 1,\\, 2t) \\to y^{2} = 4(x - 1), \\qquad \\left(t - \\tfrac{1}{t},\\; t + \\tfrac{1}{t}\\right) \\to y^{2} - x^{2} = 4',
      note: 'Three eliminations to keep cold: the identity kills the trigonometric families, the solve-and-substitute and the product move kill the algebraic ones. Pinned witnesses: t = 0.7 → (3.0593687, 1.9326531) on the ellipse a = 4, b = 3; t = 2 → (5, 4) and (1.5, 2.5).',
    },
    {
      kind: 'formula',
      name: 'The section-with-parameter machine',
      latex: 'P = \\tfrac{m}{m + n}\\,(R\\cos t,\\, R\\sin t) \\;\\Longrightarrow\\; x^{2} + y^{2} = \\left(\\tfrac{mR}{m + n}\\right)^{2}',
      note: 'The section formula imports the dial into the cut, and the radius scales by m/(m + n). Pinned case 2 : 3 of a radius-10 swing: x² + y² = 16, witness x = 4cos 1 = 2.1612092.',
    },

    /* -------------------------------------------------------------- */
    /* terms                                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'locus', def: 'The set of ALL points, and only those, satisfying a given condition — a point is on the locus exactly when the condition holds at its address, all or nothing.' },
        { term: 'condition-to-equation method', def: 'The four-move engine of the lesson: name the moving point, state the condition in coordinates, simplify, drop the subscripts — a geometric condition becomes an equation with the same solution set.' },
        { term: 'moving point', def: 'The generic point of the locus, written (x, y) — or (x₁, y₁) mid-derivation — standing for every candidate address at once, not for one sampled position.' },
        { term: 'perpendicular bisector', def: 'The locus of PA = PB: a line through the midpoint of AB, perpendicular to it, priced in one move by Equation (1.21) — linear because the squared terms die.' },
        { term: 'elimination of the parameter', def: 'Combining x = g(t) and y = h(t) so that t disappears: the dial dies, and the equation that survives is the locus the dial was tracing.' },
        { term: 'drop the subscripts', def: 'The closing discipline: relabel the mid-derivation address (x₁, y₁) as (x, y), so the finished equation speaks of the general point — a rename, never a rearrangement.' },
        { term: 'witness', def: 'A concrete point substituted into BOTH the condition and the equation to certify that the two sets agree — priced to seven decimals, never staged.' },
        { term: 'Thales circle', def: 'The locus of the right angle on a fixed diameter: the circle on that diameter minus its endpoints, proved here by PA² + PB² = AB² with coordinates.' },
        { term: 'locus classification', def: 'The honesty census: one condition may price a curve, another a segment, another a ray — and another NOTHING, as when the triangle inequality kills PA + PB < AB outright.' },
        { term: 'focus and directrix', def: 'The point and the line behind the parabola teaser: equidistance from (0, k) and the x-axis prices x² − 2ky + k² = 0, the conic chapters\u2019 founding condition.' },
      ],
    },
    {
      kind: 'para',
      text: 'The instrument panel of the chapter is complete. Five lessons have built the machines, and this one — the condition-to-equation method — is the bridge that turns geometry into algebra and back: the condition in, the equation out, the verdict back. Every curve ahead is waiting to be read the way this lesson read x² + y² = 9 and y² = 4(x − 1): substitute, compare, classify. One lesson remains in the chapter — the shift of origin and the slope — and then the conic chapters begin, and every one of them starts exactly here: a condition, a moving point, and the equation that prices them both.',
    },
  ],
}

export const lessonCg106: Lesson = {
  id: 'cg-cartesian-coordinates',
  number: '1.6',
  title: 'Cartesian Coordinates',
  concepts: ['shift of origin', 'the translation machine', 'invariants of the shift', 'completing the square as a shift', 'slope of a line', 'inclination', 'angle between two lines', 'the chapter map'],
  objectives: [
    'Shift the origin with the translation machine: run X = x − h, Y = y − k forward and backward on the pinned witnesses — (7, 10) re-addresses to (5, 7) when the origin moves to (2, 3), the inverse returns (7, 10) exactly, and the old origin wears its own new badge (−2, −3)',
    'Prove the invariants census: show by pure cancellation that distance, midpoint differences, slope and shoelace area SURVIVE any shift of origin — d((7, 10), (3, 6)) = sqrt(32) = 5.6568542 in both frames, slope 1 in both, area 6 in both — and separate the description that changes from the geometry that cannot',
    'Re-centre equations by substitution: expand x² + y² − 4x − 6y − 3 = 0 under x = X + 2, y = Y + 3 into X² + Y² = 16 with centre (2, 3) and r² = 4 + 9 + 3 = 16, and read completing the square as the same machine in disguise on y = x² + 4x + 5 → Y = X² with vertex (−2, 1)',
    'Compute slope and inclination from addresses: derive m = tan θ = (y2 − y1)/(x2 − x1) from the right triangle, read the window [0°, 180°) honestly — 4/3 = 1.3333333 → 53.1301024°, the quadrant-III direction (−3, −3) still 45° — name the vertical exception, and extract slope from an equation (2x + 3y = 6 → −2/3 = −0.6666667 with intercepts (3, 0) and (0, 2))',
    'Operate the angle machine between two lines: prove tan θ = |(m2 − m1)/(1 + m1 m2)| from the inclination difference, run the perpendicular condition 1 + m1 m2 = 0 on 4/3 and −3/4, the worked angle 36.8698976° on slopes 1/2 and 2, and the parallel verdict 0° on equal slopes',
    'Assemble the chapter map: walk the six lessons as one instrument — frame, metric, centres, polar wheel, locus, shift and slope — decide collinearity by equal slopes on (2, 3), (1, 1), (−1, −3), preview the 30° rotation witness (1, 0) → (0.8660254, −0.5000000), and hand the instrument to chapter 2\u2019s Straight Lines',
  ],
  prerequisites: ['cg-distance-section-and-the-area-of-a-polygon', 'cg-the-centres-of-a-triangle-in-coordinates', 'al-slope-the-steepness-theorem'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter closes, the instrument is assembled     */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Five lessons have built an instrument, and this closing lesson does what every instrument deserves at the end of its commissioning: it is fully assembled, tested against its own invariants, and handed over with an operating manual. The first assembly is the boldest move of the chapter — the frame itself can be RELOCATED. Carry the origin to any point O′(h, k) with both axes kept parallel to themselves, and every point of the plane is re-addressed at once: the pinned witness (7, 10) becomes (5, 7) the moment the origin settles at (2, 3). The deep fact, proved here by nothing deeper than bookkeeping, is that the move changes the DESCRIPTION of every object while leaving every MEASUREMENT intact — distances, midpoints, slopes and areas read the same in both frames, and the lesson walks the census that certifies it. The second assembly reads the straight line, which the addresses have been quietly preparing all along: a line\u2019s two questions — which way, and how steep — are answered by one number, the slope m, read as a ratio of coordinate differences and re-read as the angle tan θ = m.',
    },
    {
      kind: 'para',
      text: 'The plan is five moves. First, the shift of origin: the translation machine X = x − h, Y = y − k proved as pure bookkeeping, the old origin\u2019s own re-addressing, the worked substitution that re-centres a circle, and the invariants census with its three engine-pinned witnesses. Second, completing the square unmasked as the same machine in an algebra costume, with the rotation formula previewed and honestly delegated to chapter 2. Third, slope: the right-triangle derivation of m = tan θ, the inclination window [0°, 180°) and its quadrant-III surprise, the vertical exception named honestly, slope extracted from an equation, and collinearity decided by equal slopes. Fourth, the angle between two lines, from the borrowed tan(A − B) identity to the perpendicularity condition m1 m2 = −1. Fifth, the chapter in one machine map — the six lessons as a single instrument, and the handoff to chapter 2. Every number below was pinned by the chapter engine before this prose was written; the figures are drawn from the arithmetic, never the reverse.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE SHIFT OF ORIGIN — the translation machine + the census    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Shift of Origin' },
    {
      kind: 'para',
      text: 'The frame has been fixed since lesson 1.1 — and it was always ours to move. Nothing in the addressing contract says the origin must sit where Descartes\u2019 engravers put it: any point of the plane can be promoted to origin, with both axes carried parallel to themselves, the unit unchanged and the positive directions kept. What the move does is refresh the ADDRESSES of every point at a stroke, because an address is a pair of distances from the origin, and the origin has moved. What the move cannot do — and the whole lesson turns on this — is disturb a single geometric fact: the distance between two points, the midpoint between them, the steepness of the line they span, the area of the polygon they frame. The new frame is not a new geometry; it is the same geometry, wearing new coordinates. That separation — description from substance — is the deepest idea this chapter owns, and the shift of origin is where it is proved rather than promised.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Shift of origin to O′(h, k)',
      text: 'A shift of origin is said to be performed when the origin O is moved to the point O′ with old address (h, k), the axes are carried parallel to themselves with the unit and the positive directions unchanged, and every point P of the plane that carried the old address (x, y) is assigned the NEW address (X, Y) read from the new origin. The two addresses are exact bookkeeping on the same point: $X = x - h, \\quad Y = y - k$ forward, and $x = X + h, \\quad y = Y + k$ backward — Equation (1.26) states the law, and Figure F1 draws it on the pinned witness.',
    },
    {
      kind: 'equation',
      latex: '\\text{shift of origin to } O\'(h, k): \\quad X = x - h, \\quad Y = y - k \\qquad \\Longleftrightarrow \\qquad x = X + h, \\quad y = Y + k \\tag{1.26}',
      note: 'The translation machine, both directions in one line. Witness: with (h, k) = (2, 3) the old address (7, 10) reads new (5, 7), and the inverse returns (7, 10) exactly; the old origin itself re-addresses to (−h, −k) = (−2, −3). No geometry enters the machine — it is subtraction and addition, componentwise.',
    },
    {
      kind: 'derivation',
      title: 'The translation machine, proved as pure bookkeeping',
      statement: 'Claim: when the origin moves to O′ with old address (h, k), every point P of old address (x, y) carries the new address (X, Y) = (x − h, y − k), the machine reverses exactly, and the old origin joins the census with new address (−h, −k).',
      steps: [
        {
          label: 'Where the new origin sits',
          formula: 'O\' = (h, k) \\text{ in the OLD frame}',
          explanation: 'The new origin is a point of the old plane like any other: it sits h units along the old x-axis and k units up the old y-axis. Here (h, k) = (2, 3) — no mystery attaches to the move; a frame is simply being carried to a place, and the place already has an old address.',
        },
        {
          label: 'Measure P from the new origin',
          formula: 'X = x - h, \\qquad Y = y - k',
          explanation: 'The walk from O′ to P is the walk from O to P minus the walk from O to O′, leg by leg: the horizontal leg shrinks by h, the vertical by k. The pinned witness: P(7, 10) with O′(2, 3) reads X = 7 − 2 = 5 and Y = 10 − 3 = 7 — subtraction, componentwise, nothing deeper.',
        },
        {
          label: 'The inverse machine',
          formula: 'x = X + h, \\qquad y = Y + k',
          explanation: 'Solving the two equations for the old entries reverses the move exactly: add h and add k. The new address (5, 7) returns (7, 10) with no residue — and a machine that undoes itself perfectly is a machine that can be spent without fear, which is the whole reason shifts will be trusted in chapter 2.',
        },
        {
          label: 'The old origin joins the census',
          formula: 'O: \\ (0, 0) \\longmapsto (0 - h, \\ 0 - k) = (-h, -k) = (-2, -3)',
          explanation: 'The old origin is a point of the plane, and the machine does not exempt it: measured from O′ it sits h units left and k units down. The badge (−2, −3) is the honest symmetry of the move — the frame that did the addressing now carries an address of its own.',
        },
      ],
      result: 'X = x − h, Y = y − k, reversing to x = X + h, y = Y + k — a perfect two-way bookkeeping with (7, 10) ⇔ (5, 7) and the old origin at (−2, −3): Equation (1.26), with not one geometric fact touched.',
    },
    {
      kind: 'figure',
      caption: 'The shift of origin, true to scale at 34 pixels per unit: the red old frame and the teal new frame live on the same plane, the new origin O′ standing at the old address (2, 3). The point P carries BOTH addresses — (7, 10) measured from O, (5, 7) measured from O′ — and its dashed drops to the new axes read X = 5 and Y = 7 exactly. Q(3, 6) joins the census as (1, 3), and the red segment PQ has the same length in either frame: the geometry has not moved; only the bookkeeping has. The amber arrow marks the move itself: +2 right, +3 up.',
      svg: cg106F1(
        'The shift of origin: the point P(7, 10) carrying the new address (5, 7) after the origin moves to (2, 3), with Q(3, 6) re-addressed to (1, 3) and the distance PQ unchanged',
        'Red old axes and dashed teal new axes on one plane: the new origin O′ sits at the old address (2, 3), reached by an amber arrow marked plus two right and plus three up. The rose point P is labelled with both addresses, old (7, 10) and new (5, 7), with dashed teal drops to the new axes reading X = 5 and Y = 7. The orange point Q carries old (3, 6) and new (1, 3), and the red segment PQ is labelled d = sqrt(32) = 5.6568542 — the same in both frames.',
      ),
    },
    {
      kind: 'para',
      text: 'Points were the first re-addressing, and equations are the second — the same machine run on a whole curve at once. An equation in x and y is a sentence about distances from the OLD origin; to hear the same sentence in the new frame, substitute the inverse machine x = X + h, y = Y + k and simplify. The substitution is mechanical, the expansion is elementary, and the reward is a description whose shape tells the truth at a glance. The pinned witness is a circle that wears its off-centre costume in the old frame — x² + y² − 4x − 6y − 3 = 0 — and drops the costume entirely once the origin is carried to the right place. The Illustration below runs the substitution term by term; the general law lands in Equation (1.27).',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the circle re-centred, step by step',
      steps: [
        'Name the shift: the linear terms hint the centre — half of −4 is −2 and half of −6 is −3 — so move the origin to (2, 3) and write x = X + 2, y = Y + 3 (Equation (1.26) in reverse).',
        'Substitute and expand the squares: (X + 2)² = X² + 4X + 4 and (Y + 3)² = Y² + 6Y + 9 — two squares, four new constants to carry.',
        'Now collect the linear terms: + 4X from the first square meets − 4x = − 4X − 8 from the original — the X terms cancel exactly; in the same way + 6Y meets − 6Y.',
        'So the constant column decides the verdict: 4 + 9 − 8 − 18 − 3 = −16, and the shifted equation reads X² + Y² − 16 = 0 — that is, X² + Y² = 16.',
        'Check against completing the square in the OLD frame: (x − 2)² + (y − 3)² = 4 + 9 + 3 = 16 — the same centre (2, 3), the same r² = 16, the same r = 4, reached by a second route.',
      ],
      answer: 'Under x = X + 2, y = Y + 3 the circle x² + y² − 4x − 6y − 3 = 0 becomes X² + Y² = 16: centre (2, 3), r² = 4 + 9 + 3 = 16, r = 4 — one circle, two descriptions.',
    },
    {
      kind: 'figure',
      caption: 'The circle re-centred, true to scale at 36 pixels per unit: ONE curve, drawn once, wearing two descriptions. In the old frame it is x² + y² − 4x − 6y − 3 = 0, its centre hiding in the linear terms; shifted to its own centre (2, 3) it reads X² + Y² = 16 — radius 4, no linear terms, no constant residue. The amber radius runs from the new origin to the point (6, 3) old, which is (4, 0) new: four units in either language, the census keeping score. The rose dots mark the four points where the circle crosses its own new axes.',
      svg: cg106F2(
        'The circle re-centred: the curve x² + y² − 4x − 6y − 3 = 0 in the old frame reading X² + Y² = 16 from the new origin at its centre (2, 3), radius 4',
        'Red old axes and dashed teal new axes; the teal new origin sits at (2, 3), the circle\u2019s centre. The red circle of radius 4 units passes through the four rose dots where it crosses the new axes; an amber radius segment runs four units from the centre to the point (6, 3) old, labelled r = 4. Two annotations name the descriptions: the old equation with its linear terms, and the new equation X² + Y² = 16.',
      ),
    },
    {
      kind: 'equation',
      latex: '\\text{the circle } x^{2} + y^{2} + 2gx + 2fy + c = 0 \\text{ has centre } (-g, -f) \\text{ and } r^{2} = g^{2} + f^{2} - c \\text{; shifted to its own centre it reads } X^{2} + Y^{2} = r^{2} \\tag{1.27}',
      note: 'The re-centring law in general dress. The witness: −4 = 2g gives g = −2 and −6 = 2f gives f = −3, so the centre is (−g, −f) = (2, 3) and r² = 4 + 9 + 3 = 16 — the constants of Illustration 1 exactly. A shift to the centre is how an ugly circle equation confesses its shape.',
    },
    {
      kind: 'para',
      text: 'Now the question that makes the shift worth having rather than merely legal: what SURVIVES it? The machine can re-address points, curves and the origin itself, so a careless reader might fear that everything downstream — distances, midpoints, slopes, areas, every measurement the last five lessons built — must be recomputed in the new currency. The answer is the invariants census, and it is the most reassuring theorem of the chapter: distance, midpoint differences, slope and area all SURVIVE the shift, unchanged to the last decimal. The engine pins three witnesses, one for each headline measurement, and the derivation below proves the general cancellation behind all three.',
    },
    {
      kind: 'derivation',
      title: 'The invariants census, proved by cancellation',
      statement: 'Claim: distance, midpoint differences, slope and shoelace area are unchanged by any shift of origin — the census reads the same in both frames; only the description changes.',
      steps: [
        {
          label: 'Distance: the shift cancels inside the differences',
          formula: '(x_2 - x_1) = (X_2 + h) - (X_1 + h) = X_2 - X_1',
          explanation: 'Each coordinate enters distance only through squared differences, and the shift adds the same constant to both members of every difference — h kills h, k kills k. The pinned witness: d((7, 10), (3, 6)) = sqrt(4² + 4²) = sqrt(32) = 5.6568542, and from the new addresses (5, 7), (1, 3) the same sqrt(4² + 4²) = 5.6568542, digit for digit.',
        },
        {
          label: 'Midpoint: the average shifts WITH the points',
          formula: '\\left(\\tfrac{x_1 + x_2}{2}, \\tfrac{y_1 + y_2}{2}\\right) \\text{ old} = \\left(\\tfrac{X_1 + X_2}{2} + h, \\tfrac{Y_1 + Y_2}{2} + k\\right) \\text{ old}',
          explanation: 'The midpoint of (7, 10) and (3, 6) is (5, 8) old, which re-addresses to (3, 5) new — exactly the midpoint of (5, 7) and (1, 3). Midpoints do not merely survive the shift; they commute with it, the signature of a purely linear bookkeeping: half-sums move half as much as the points they average.',
        },
        {
          label: 'Slope: a ratio of two cancelled differences',
          formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{Y_2 - Y_1}{X_2 - X_1}',
          explanation: 'The constant k cancels in the numerator and the constant h in the denominator — the ratio never notices the move. The witness line through (7, 10) and (3, 6) has slope (10 − 6)/(7 − 3) = 1 old and slope (7 − 3)/(5 − 1) = 1 new: one number, two frames, no discrepancy.',
        },
        {
          label: 'Area: the shoelace cross-terms cancel in the cycle',
          formula: '\\textstyle\\sum (x_i y_{i+1} - x_{i+1} y_i) = \\sum (X_i Y_{i+1} - X_{i+1} Y_i)',
          explanation: 'Substituting x = X + h, y = Y + k spawns four cross-families — the h·Y terms, the k·X terms, and the constants — and each family cancels around the polygon cycle: every +h·Y is paid by a −h·Y at the neighbouring edge, and the hk constants cancel inside each cross-term. The witness: the triangle (0, 0), (4, 0), (0, 3) has shoelace area 6, and its shifted image (2, 3), (6, 3), (2, 6) has area 6.',
        },
      ],
      result: 'Distance (5.6568542), midpoint ((3, 5) = (3, 5)), slope (1) and area (6) are INVARIANTS of the shift: the geometry cannot feel the move. What changes is coordinates, equation constants and the origin\u2019s address — the description, never the substance.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The invariants census — the shift\u2019s guarantee',
      text: 'Under any shift of origin X = x − h, Y = y − k, these survive exactly: the DISTANCE between every pair of points (witness sqrt(32) = 5.6568542 in both frames), the MIDPOINT of every pair up to the expected re-addressing ((5, 8) old = (3, 5) new, itself the midpoint of the re-addressed pair), the SLOPE of every non-vertical line (witness 1 in both frames), and the AREA of every polygon by the shoelace census (witness 6 in both frames). What changes is pure bookkeeping: coordinates, the constants of an equation, the origin\u2019s own badge. Thus any computation may be run in whichever frame makes it easiest — the answer, once converted back by Equation (1.26), is the same answer.',
    },
    {
      kind: 'figure',
      caption: 'The invariants census on the pinned triangle, true to scale at 44 pixels per unit: the amber triangle (0, 0), (4, 0), (0, 3) and its red shifted image (2, 3), (6, 3), (2, 6) — same base 4, same height 3, same area 6, each vertex labelled in both frames. The teal new axes run through O′(2, 3), and against them the red triangle is the ORIGINAL (0, 0), (4, 0), (0, 3) again. The shift translated the triangle; the shoelace census cannot tell the difference — and neither can distance or slope.',
      svg: cg106F3(
        'The invariants census: the triangle (0, 0), (4, 0), (0, 3) of area 6 and its shifted image (2, 3), (6, 3), (2, 6), the same triangle in both frames, both areas marked 6',
        'Red old axes and dashed teal new axes through O′(2, 3). An amber tinted right triangle sits at the old origin with legs 4 and 3 and the label area = 6; a red tinted congruent triangle sits with its right angle at the new origin, also labelled area = 6. Vertices are labelled with old and new addresses, and notes below record that the shoelace census reads 6 in both frames and that distance, midpoint, slope and area all survive.',
      ),
    },
    {
      kind: 'table',
      caption: 'The invariants census — the shift\u2019s balance sheet. Quantities that survive are the geometry; quantities that change are the description. Every cell is engine-computed on this lesson\u2019s pinned witnesses, and the two right-hand rows are the licence the shift grants: compute wherever the arithmetic is kindest.',
      head: ['quantity', 'old frame', 'new frame', 'verdict'],
      rows: [
        ['coordinates of P', '(7, 10)', '(5, 7)', 'changes — bookkeeping only'],
        ['the origin\u2019s address', '(0, 0)', '(−2, −3)', 'changes — bookkeeping only'],
        ['the circle\u2019s equation', 'x² + y² − 4x − 6y − 3 = 0', 'X² + Y² = 16', 'changes — but not the centre or the radius'],
        ['distance d(P, Q)', 'sqrt(32) = 5.6568542', 'sqrt(32) = 5.6568542', 'SURVIVES'],
        ['midpoint of P, Q', '(5, 8)', '(3, 5) — the same point', 'SURVIVES, commuting with the shift'],
        ['slope of PQ', '1', '1', 'SURVIVES'],
        ['shoelace area of the census triangle', '6', '6', 'SURVIVES'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table as a working licence, not a curiosity. Because the geometry survives, a problem set in an awkward frame can be MOVED to a kind one: the circle equation confessed its centre the moment the origin arrived there; a polygon can be measured about any convenient vertex; a midpoint or a slope can be read wherever the numbers fall smallest. The discipline that keeps the licence honest is the inverse machine — convert the answer back with x = X + h, y = Y + k, and report it in the frame the question asked about. Chapter 2 will spend this licence constantly, and the rotation of Figure F8\u2019s horizon — same origin, turned axes — will extend it. What the shift cannot do is also worth stating once: it cannot change a measurement, so any computation that CLAIMS a frame-dependent distance or area has blundered in its bookkeeping, not in its geometry.',
    },
    /* -------------------------------------------------------------- */
    /* 2. COMPLETING THE SQUARE IS THE SHIFT — the algebra disguise     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Completing the Square IS the Shift' },
    {
      kind: 'para',
      text: 'Algebra has been running the shift machine all along, in costume. Every completing-the-square computation is a shift of origin in disguise: the square that gets completed locates where the curve\u2019s natural origin should sit, and the linear terms it strips away are exactly the terms the shift cancels. The pinned witness is the parabola y = x² + 4x + 5 — awkward about the old origin, its vertex buried in coefficients. Half of 4 is 2, the square completes, and the equation reads y = (x + 2)² + 1. Now read that as a frame change: X = x + 2 and Y = y − 1 turn it into Y = X², the parent parabola, vertex at the origin. The vertex (−2, 1) IS the new origin; the algebra and the geometry are one machine, and Figure F4 draws the disguise coming off.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — completing the square as the shift, on y = x² + 4x + 5',
      steps: [
        'Take half the linear coefficient: half of 4 is 2, and 2² = 4 — the patch the perfect square needs.',
        'Now split the constant honestly: y = (x² + 4x + 4) + 1 — the 5 pays the patch of 4 and leaves a residue of 1.',
        'So the bracket collapses: y = (x + 2)² + 1 — a perfect square plus a residue, the completed form.',
        'Read the machine inside it: set X = x + 2 and Y = y − 1 — then (x + 2)² = X² and y − 1 = Y, so the equation becomes Y = X² exactly.',
        'Check the vertex: X = 0 needs x = −2, and Y = 0 needs y = 1 — the vertex (−2, 1) is the shifted equation\u2019s origin, and the parent parabola Y = X² is the same curve re-addressed.',
      ],
      answer: 'y = x² + 4x + 5 = (x + 2)² + 1; the shift X = x + 2, Y = y − 1 turns it into Y = X²; vertex (−2, 1) — completing the square is the shift of origin in an algebra costume.',
    },
    {
      kind: 'figure',
      caption: 'Completing the square as a shift, true to scale at 24 pixels per unit: the parabola y = x² + 4x + 5 = (x + 2)² + 1 with its vertex (−2, 1) marked, the y-intercept (0, 5) dotted. The teal frame is the shifted one — X = x + 2, Y = y − 1 — and against it the same curve is the parent parabola Y = X²: vertex at the origin, no linear terms, no residue. The new axis is tangent to the curve at the vertex, exactly as a shifted x-axis should be. The algebra and the geometry are one machine: the vertex IS the new origin.',
      svg: cg106F4(
        'Completing the square as a shift: the parabola y = x² + 4x + 5 equals (x + 2)² + 1 with vertex (−2, 1), and the shifted axes turn it into Y = X²',
        'Red old axes and dashed teal new axes meeting at the vertex (−2, 1). The red parabola is drawn from the computed points of y = x² + 4x + 5, tangent to the new horizontal axis at the vertex; the y-intercept (0, 5) is dotted orange. Annotations carry the two descriptions — the old equation completed to (x + 2)² + 1, and the new parent form Y = X².',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the disguise is worth unmasking',
      text: 'The unmasking pays three times. First, in algebra: completing the square stops being a memorized recipe and becomes a frame change with a direction — find the vertex, move the origin there, and the quadratic collapses to its parent form, y = x² for parabolas, X² + Y² = r² for circles. Second, in reading: an equation\u2019s linear terms stop being noise and become coordinates in disguise — −4x and −6y literally advertise the centre (2, 3) of Illustration 1. Third, in temperament: the quadratic formula\u2019s discriminant, the vertex form, the circle\u2019s standard equation and chapter 2\u2019s conics are all the SAME instinct — move the description to where the shape confesses itself. The machine is one; the costumes are many.',
    },
    {
      kind: 'para',
      text: 'The same machine has a chapter of its own ahead, and the cross-reference deserves to be exact. Chapter 2\u2019s lesson Shifting the Axes: Transformation to Origin runs the substitution on whole families of equations — circles off-centre, parabolas off-vertex, curves wearing linear terms — and its companion Rotation of Axes and the Invariants turns the axes about a fixed origin, where the census survives by a subtler trigonometric cancellation. Those lessons go deeper than this one and own the territory; nothing here replaces them. What this preview owes the reader is the rotation formula in the same preview spirit as the shift: with the axes turned through θ about the same origin, a point of old address (x, y) carries the new address X = x cos θ + y sin θ, Y = −x sin θ + y cos θ.',
    },
    {
      kind: 'para',
      text: 'The 30-degree witness prices the preview honestly. The old frame\u2019s unit point (1, 0) reads X = cos 30° = 0.8660254 and Y = −sin 30° = −0.5000000 after the turn — the point\u2019s address rotates with the axes, and the new address still sits exactly one unit from the origin: the square root of 0.8660254² + 0.5000000² is the square root of 0.75 + 0.25, which is 1. Distance from the origin, like every member of the census, survives the rotation; what changes is which coordinates carry it. Full treatment — the rotation\u2019s invariants in general, the choice of θ that kills cross terms, the conic equations it serves — rides chapter 2. Here it stands as the shift\u2019s sibling: same plane, same points, fresh coordinates, untouched geometry.',
    },
    {
      kind: 'list',
      items: [
        'the shift: origin moves, axes stay PARALLEL — X = x − h, Y = y − k with inverse x = X + h, y = Y + k; the census survives by pairwise cancellation, and the old origin re-addresses to (−h, −k)',
        'the rotation (previewed): origin fixed, axes TURN through θ — X = x cos θ + y sin θ, Y = −x sin θ + y cos θ; the census survives by the trigonometric identities, and the witness 30° sends (1, 0) to (0.8660254, −0.5000000), still one unit out',
        'the instinct both machines serve: move the frame to fit the problem, compute where the arithmetic is kindest, convert back by the inverse machine — and report the answer in the frame the question asked about',
        'the delegation: chapter 2\u2019s Shifting the Axes: Transformation to Origin and Rotation of Axes and the Invariants run both machines on conics and own the deeper theory — this lesson installs the instinct and pins the first witnesses',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 3. SLOPE — the direction read from addresses                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Slope: the Direction Read from Addresses' },
    {
      kind: 'para',
      text: 'The chapter\u2019s last unclaimed object is the straight line, and the addresses answer its two questions at once. Which way does the line point — rising or falling, and how decided? How steep does it stand — shallower than the diagonal or steeper? Both answers live in one number, the slope m: its SIGN carries the direction (positive rising, negative falling, zero horizontal) and its SIZE carries the steepness, with 1 the diagonal, fractions shallower and growth past 1 steeper. The machine that produces m is the ratio of differences between any two addresses on the line — and because the line\u2019s own geometry forces every such ratio to agree, one letter can name the whole line\u2019s tilt. The derivation proves the ratio\u2019s independence and its identity with a tangent; the definition states the law; Figure F5 draws the pinned witness.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Slope and inclination of a line',
      text: 'A non-vertical line through two points (x1, y1) and (x2, y2) with x2 ≠ x1 has SLOPE $m = \\dfrac{y_2 - y_1}{x_2 - x_1}$ — independent of the chosen pair. Its INCLINATION θ is the angle the line makes with the positive x-direction, measured counterclockwise in the window $[0^\\circ, 180^\\circ)$, and $m = \\tan\\theta$. A rising line has m > 0, a falling line m < 0, a horizontal line m = 0; the VERTICAL line has no slope at all — the formula\u2019s run x2 − x1 is zero and the division is forbidden. Equation (1.28) states the law, and Figure F5 draws it at the pinned witness (1, 2) → (4, 6).',
    },
    {
      kind: 'equation',
      latex: 'm = \\tan\\theta = \\frac{y_2 - y_1}{x_2 - x_1}, \\qquad \\theta \\in [0^{\\circ},\\ 180^{\\circ}), \\qquad \\text{undefined when } x_2 = x_1 \\tag{1.28}',
      note: 'The slope machine and its angle reading. Witness: (1, 2) → (4, 6) gives m = 4/3 = 1.3333333 and θ = 53.1301024°; the direction (0, 0) → (−3, −3) gives slope 1 and inclination 45° — a quadrant-III walk still reading 45°, because the window belongs to the line. The vertical exception is part of the law, not a footnote.',
    },
    {
      kind: 'derivation',
      title: 'Slope from the right triangle, proved pair-independent',
      statement: 'Claim: for a non-vertical line, the ratio (y2 − y1)/(x2 − x1) is the same for every pair of points on the line, equals tan θ for the inclination θ, and survives any shift of origin.',
      steps: [
        {
          label: 'Build the run-rise rectangle',
          formula: '\\text{run} = x_2 - x_1, \\qquad \\text{rise} = y_2 - y_1',
          explanation: 'From the first point walk the run along the x-axis, then the rise vertically, and you stand on the second point: the two legs make the right triangle the frame hands out for free. On the pinned witness (1, 2) → (4, 6) the run is 3 and the rise is 4 — Figure F5 draws the triangle exactly.',
        },
        {
          label: 'Why the ratio is the line\u2019s own',
          formula: '\\frac{y_2 - y_1}{x_2 - x_1} = \\frac{y_4 - y_3}{x_4 - x_3}',
          explanation: 'Two run-rise rectangles on the same line are SIMILAR — their hypotenuses lie on one line, so their legs stay proportional — and similar triangles hand over equal ratios. The ratio therefore belongs to the line, not to the pair, which is why a single letter m can carry it; a second pair on the witness line, (0, 2/3) and (6, 8), returns (8 − 2/3)/(6 − 0) = 4/3 again.',
        },
        {
          label: 'The tangent reading',
          formula: 'm = \\tan\\theta = \\frac{\\text{rise}}{\\text{run}}',
          explanation: 'The inclination θ sits in the same right triangle — the angle at the first point between the line and the positive x-direction, opposite the rise and adjacent to the run — and tangent is defined as opposite over adjacent. The slope is the steepness read as a ratio; the inclination is the same steepness read as an angle; tan is the dictionary between the two languages.',
        },
        {
          label: 'The census check',
          formula: 'm = \\frac{Y_2 - Y_1}{X_2 - X_1} \\quad \\text{(the shift cancels)}',
          explanation: 'By the invariants census the same line read from a shifted frame yields the same ratio — on the census witness the slope is 1 old and 1 new. The slope machine and the translation machine interlock: neither disturbs the other, and every frame change leaves the line\u2019s steepness untouched.',
        },
      ],
      result: 'm = tan θ = (y2 − y1)/(x2 − x1) — pair-independent by similar triangles, shift-proof by the census, and pinned at 4/3 = 1.3333333 with θ = 53.1301024°: Equation (1.28).',
    },
    {
      kind: 'figure',
      caption: 'Slope as rise over run, true to scale at 52 pixels per unit: from (1, 2) the run of 3 along the x-axis and the rise of 4 up the vertical build the right triangle, and the red line climbs its hypotenuse with m = 4/3 = 1.3333333. The amber arc measures the same number as an angle: tan θ = 4/3 delivers θ = 53.1301024°. Ratio and angle are one fact in two costumes, and the right angle at (4, 2) is the frame\u2019s own guarantee that the triangle is honest.',
      svg: cg106F5(
        'Slope as rise over run: the line through (1, 2) and (4, 6) with run 3, rise 4, slope m = 4/3 = 1.3333333 and inclination θ = 53.1301024° marked',
        'Red axes; a teal horizontal run leg of 3 from (1, 2) to (4, 2), a teal vertical rise leg of 4 from (4, 2) to (4, 6) with a red right angle at the corner, and the red line from (1, 2) to (4, 6) labelled m = 4/3 = 1.3333333. An amber arc at (1, 2) between the x-axis and the line is marked θ = 53.1301024°.',
      ),
    },
    {
      kind: 'para',
      text: 'The inclination window deserves its own paragraph, because it hides the exam\u2019s favourite trap. The angle θ is defined in [0°, 180°) — measured counterclockwise from the positive x-direction, never past the negative x-axis — and it belongs to the LINE, not to any walk along it. The pinned witness: the direction (0, 0) → (−3, −3) points into quadrant III, southwest by southwest, yet its inclination reads 45°. The reason is honest arithmetic: the slope is (−3 − 0)/(−3 − 0) = 1, and tan θ = 1 has the acute answer θ = 45° inside the agreed window — the angle 225° describes the same line but lives outside [0°, 180°). A quadrant-I walk (3, 3) and a quadrant-III walk (−3, −3) are opposite directions of ONE line of inclination 45°; Figure F6 shows the mirror case at 135°, where the (3, −3) walk into quadrant IV reads the same inclination as its quadrant-II opposite. Direction and inclination are different questions; the syllabus examines the inclination, and the honest answer names the window.',
    },
    {
      kind: 'figure',
      caption: 'The inclination quadrant map: the 45° direction (0, 0) → (3, 3) and the 135° direction (0, 0) → (−3, 3) drawn solid from the origin, with their opposite walks — (−3, −3) into quadrant III and (3, −3) into quadrant IV — dashed. The walks differ; the LINES do not: inclination is defined in [0°, 180°) and belongs to the line, so the quadrant-III walk reads 45° and the quadrant-IV walk reads 135°, exactly as tan θ = slope promises with θ confined to the window. The faint strokes are the full lines; the solid and dashed arrows are the walks that live on them.',
      svg: cg106F6(
        'The inclination quadrant map: the 45° line and the 135° line with their opposite quadrant-III and quadrant-IV walks, showing inclination belongs to the line, not the walk',
        'Red axes with quadrant tags; a solid red arrow leaves the origin at 45 degrees labelled slope 1, a dashed amber arrow leaves at 225 degrees labelled the (−3, −3) walk with slope still 1 and inclination still 45°; a solid orange arrow leaves at 135 degrees labelled slope −1 and a dashed rose arrow at 315 degrees reading 135° too. Amber and orange arcs at the origin mark 45° and 135°.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The vertical exception — named honestly, not papered over',
      text: 'The line x = 3 carries NO slope, and no formula rescues it. Every point on it has abscissa 3, so any two of them give run x2 − x1 = 0: the slope machine divides by zero and stops — not at a large number, not at infinity on this syllabus, but at an UNDEFINED reading, and the exercise sheets expect the word undefined, not a value. The honest inventory: the vertical line\u2019s inclination is 90° (the one angle in [0°, 180°) whose tangent does not exist), it is parallel to every other vertical line and perpendicular to every horizontal one, but the tan θ = |(m2 − m1)/(1 + m1 m2)| machine of section 4 needs slopes as INPUTS and must be replaced by direct reasoning for verticals. The commonest exam trap: answering 0 — that is the HORIZONTAL line\u2019s slope; a zero run is the opposite failure of a zero rise, and the two must never be confused.',
    },
    {
      kind: 'para',
      text: 'Equations hand over their slopes without plotting. Solving 2x + 3y = 6 for y gives y = 2 − (2/3)x, and the coefficient of x is the slope: m = −2/3 = −0.6666667, negative — the line falls. The intercept route reaches the same number through two addresses: set y = 0 to find the point (3, 0), set x = 0 to find the point (0, 2), and run the slope machine between them: (2 − 0)/(0 − 3) = −2/3. Equation (1.29) compresses the general law — for ax + by + c = 0 the slope is −a/b, with the intercepts (−c/a, 0) and (0, −c/b) — and the Illustration runs both routes on the pinned witness so the agreement can be checked digit for digit.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the slope of 2x + 3y = 6, two routes',
      steps: [
        'Take the intercept route first: set y = 0 and 2x = 6 gives x = 3 — the address (3, 0); set x = 0 and 3y = 6 gives y = 2 — the address (0, 2).',
        'Now run the slope machine between the intercepts: (2 − 0)/(0 − 3) = 2/(−3) = −2/3 = −0.6666667.',
        'Cross-check by the coefficient law: for ax + by + c = 0 the slope is −a/b — here −2/3 with a = 2, b = 3, the same reading.',
        'Read the sign honestly: from (3, 0) to (0, 2) the walk travels 3 left and 2 up — leftward travel with upward gain is a FALLING line in the standard reading, and the inclination lands in the second quadrant: 180° − 33.6900675° = 146.3099325°.',
        'Hence the full description: slope −2/3 = −0.6666667, intercepts (3, 0) and (0, 2), inclination 146.3099325° — all three certified by the two routes agreeing.',
      ],
      answer: '2x + 3y = 6: m = −2/3 = −0.6666667 by both routes, intercepts (3, 0) and (0, 2), inclination 146.3099325° — Equation (1.29) at work.',
    },
    {
      kind: 'equation',
      latex: 'ax + by + c = 0 \\;\\Longrightarrow\\; m = -\\frac{a}{b} \\quad (b \\neq 0), \\qquad x\\text{-intercept } \\left(-\\tfrac{c}{a},\\ 0\\right), \\quad y\\text{-intercept } \\left(0,\\ -\\tfrac{c}{b}\\right) \\tag{1.29}',
      note: 'Slope and intercepts read straight from the general linear equation. Witness: 2x + 3y = 6 has a = 2, b = 3, c = −6, giving m = −2/3 = −0.6666667 and intercepts (3, 0), (0, 2) — the Illustration\u2019s two routes in one law. The b ≠ 0 clause is the vertical exception again: b = 0 is the line x = −c/a, slope undefined.',
    },
    {
      kind: 'para',
      text: 'Three addresses, one line or three? The slope machine answers without a single plot. Take the pinned trio (2, 3), (1, 1), (−1, −3): the slope from (2, 3) to (1, 1) is (3 − 1)/(2 − 1) = 2, and the slope from (1, 1) to (−1, −3) is (1 − (−3))/(1 − (−1)) = 4/2 = 2. Equal slopes mean both pairs span the SAME line — collinearity certified — and the line\u2019s inclination comes free: tan θ = 2 gives θ = 63.4349488°. Had any pair disagreed, the three points would be the vertices of a genuine triangle, and the shoelace census of lesson 1.2 would return a positive area; slope and shoelace are the two collinearity verdicts, and slope is the cheaper whenever two of the points are already joined. Figure F7\u2019s sibling logic — angles from slope differences — is about to make the same trio\u2019s line measurable against any other line.',
    },
    {
      kind: 'table',
      caption: 'The slope readings table — one line, one row, both languages. The slope answers which way and how steep; the inclination answers the same question in degrees inside [0°, 180°); the verdict column is the exam\u2019s business. Every value is engine-pinned, and the vertical row is deliberately present: a complete slope vocabulary includes the word undefined.',
      head: ['line or pair of points', 'slope', 'inclination', 'verdict'],
      rows: [
        ['through (1, 2) and (4, 6)', '4/3 = 1.3333333', '53.1301024°', 'rising, steeper than the diagonal'],
        ['through (0, 0) and (−3, −3)', '1', '45°', 'quadrant-III direction — still 45°: the window belongs to the line'],
        ['the vertical line x = 3', 'undefined', '90°', 'run = 0 — the division-by-zero run, named honestly'],
        ['the line 2x + 3y = 6', '−2/3 = −0.6666667', '146.3099325°', 'falling; intercepts (3, 0) and (0, 2)'],
        ['through (2, 3), (1, 1), (−1, −3)', '2 and 2', '63.4349488°', 'equal slopes — collinear: three points, one line'],
      ],
    },
    {
      kind: 'para',
      text: 'One sentence of debt, owed and paid: Elementary Algebra 10.2 — the steepness theorem — already proved that rise over run measures a graph\u2019s steepness, and this lesson borrows that result without re-teaching it. What the coordinates add is the frame-level view the algebra course could not give: the slope survives shifts of origin (the census proves it), pairs with an angle in [0°, 180°) (the inclination defines it), reads straight from an equation (−a/b extracts it), and decides collinearity by agreement (the trio certifies it). The table above is the whole inventory; the exercises below drill it to reflex, and the next section teaches the slope to do something no single line could: measure the angle BETWEEN two lines.',
    },
    /* -------------------------------------------------------------- */
    /* 4. THE ANGLE BETWEEN TWO LINES — tan(A − B) does the work        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Angle between Two Lines' },
    {
      kind: 'para',
      text: 'One line has an inclination; two lines have an angle BETWEEN them, and the addresses measure that too — by slope arithmetic alone, no protractor anywhere. The two lines of the pinned witness lean at 26.5650512° (slope 1/2) and 63.4349488° (slope 2), and the angle between them is plainly the difference of the inclinations, 36.8698976°. What the derivation adds is the shortcut that turns that thought into a formula needing only the two slopes: the identity tan(A − B), borrowed honestly from trigonometry, where it is proved once for all angles and merely quoted here. The formula also earns its keep by breaking at exactly the right moment — when the denominator 1 + m1 m2 vanishes, the machine\u2019s failure IS the perpendicularity, and the lesson names that failure rather than hiding it.',
    },
    {
      kind: 'derivation',
      title: 'The angle machine, from the inclination difference',
      statement: 'Claim: for two non-vertical lines of slopes m1 and m2, the acute angle θ between them satisfies tan θ = |(m2 − m1)/(1 + m1 m2)|, with perpendicularity when 1 + m1 m2 = 0 and parallelism when m1 = m2.',
      steps: [
        {
          label: 'Angles subtract',
          formula: '\\theta = \\theta_2 - \\theta_1, \\qquad m_1 = \\tan\\theta_1, \\quad m_2 = \\tan\\theta_2',
          explanation: 'Each line carries its inclination from Equation (1.28), and the angle between the lines is the difference of the inclinations — on the witness, 63.4349488° − 26.5650512°. Everything now hangs on evaluating the tangent of a difference, which is pure trigonometry: the identity tan(A − B) = (tan A − tan B)/(1 + tan A tan B) is proved in the trigonometry course and borrowed here, honestly, without re-proof.',
        },
        {
          label: 'Apply the borrowed identity',
          formula: '\\tan(\\theta_2 - \\theta_1) = \\frac{\\tan\\theta_2 - \\tan\\theta_1}{1 + \\tan\\theta_1 \\tan\\theta_2} = \\frac{m_2 - m_1}{1 + m_1 m_2}',
          explanation: 'Substituting tan θi = mi turns a trigonometric statement into a statement about slopes alone — the whole angle machine in two symbols. The absolute value keeps the acute answer regardless of which line is steeper: on the witness, |(2 − 0.5)/(1 + 0.5·2)| = 1.5/2 = 0.75, and atan(0.75) = 36.8698976°.',
        },
        {
          label: 'The denominator goes to zero',
          formula: '1 + m_1 m_2 = 0 \\;\\Longleftrightarrow\\; m_1 m_2 = -1 \\;\\Longleftrightarrow\\; \\theta = 90^{\\circ}',
          explanation: 'As the denominator 1 + m1 m2 shrinks toward zero, the tangent grows without bound — and the only angle in [0°, 180°) with no finite tangent is 90°. The formula does not fail at perpendicularity; it SHOUTS it: the witness 1 + (4/3)(−3/4) = 1 − 1 = 0 is the algebraic signature of a right angle.',
        },
        {
          label: 'Parallel collapses the numerator',
          formula: 'm_2 = m_1 \\;\\Longrightarrow\\; \\tan\\theta = 0 \\;\\Longrightarrow\\; \\theta = 0^{\\circ}',
          explanation: 'Equal slopes make the numerator vanish — the two inclinations coincide, and no angle remains. The same formula reads parallelism for free, with the witness m1 = m2 = 1/2 returning exactly 0°: one machine, three verdicts, no case analysis beyond the numerator and the denominator.',
        },
      ],
      result: 'tan θ = |(m2 − m1)/(1 + m1 m2)| — Equation (1.30): perpendicularity is the denominator\u2019s zero (m1 m2 = −1), parallelism is the numerator\u2019s zero (m1 = m2), and the worked witness reads 0.75 → 36.8698976°.',
    },
    {
      kind: 'equation',
      latex: '\\tan\\theta = \\left| \\frac{m_2 - m_1}{1 + m_1 m_2} \\right| \\qquad \\text{parallel: } m_1 = m_2 \\ (\\theta = 0^{\\circ}) \\qquad \\text{perpendicular: } 1 + m_1 m_2 = 0 \\ (\\theta = 90^{\\circ}) \\tag{1.30}',
      note: 'The angle machine, with its two built-in verdicts. Witness: m1 = 1/2, m2 = 2 gives tan θ = 0.75 and θ = 36.8698976°; the perpendicular witness 4/3 and −3/4 sends the denominator to zero and the angle to 90°; the parallel witness m1 = m2 = 1/2 sends the numerator to zero and the angle to 0°.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The perpendicularity condition — m1 m2 = −1',
      text: 'Two non-vertical lines are PERPENDICULAR exactly when 1 + m1 m2 = 0 — equivalently m1 m2 = −1, equivalently each slope is the negative reciprocal of the other. The pinned witness: m1 = 4/3 and m2 = −3/4 — the product (4/3)·(−3/4) = −1, the sum 1 + (−1) = 0, the angle 90°. The negative-reciprocal reading −1/m is the machine for CONSTRUCTING a perpendicular: given any slope, flip it and flip its sign, and the result is guaranteed to meet the original at a right angle. The condition is symmetric and the geometry is not: a horizontal line (m = 0) pairs with a VERTICAL line (no slope) outside the formula, by direct reasoning — the one case the product condition cannot reach, named honestly in the vertical exception\u2019s warning box.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the worked angle, 36.8698976°',
      steps: [
        'Name the slopes: line one carries m1 = 1/2 and line two carries m2 = 2 — neither vertical, so the machine applies as written.',
        'Feed the machine: tan θ = |(m2 − m1)/(1 + m1 m2)| = |(2 − 0.5)/(1 + 0.5·2)| = |1.5/2| = 0.75.',
        'Now invert the tangent: θ = 36.8698976° — acute, inside [0°, 90°), exactly as the absolute value promises.',
        'Check by inclinations: atan(2) = 63.4349488° and atan(0.5) = 26.5650512°, and the difference 63.4349488° − 26.5650512° = 36.8698976° — the direct route certifies the formula route.',
        'Hence the geometry: the steeper line overhangs the shallower by a little more than a third of a right angle — computed from four numbers and one borrowed identity, with no drawing at all.',
      ],
      answer: 'tan θ = 0.75 → θ = 36.8698976°, certified independently as 63.4349488° − 26.5650512° — the angle between the lines of slope 1/2 and 2.',
    },
    {
      kind: 'para',
      text: 'The same formula reads the whole taxonomy of line-pairs. Equal slopes make the numerator vanish — parallel, 0°, and the witness m1 = m2 = 1/2 returns exactly that. A product of −1 makes the denominator vanish — perpendicular, 90°, the 4/3 and −3/4 witness. Any other pair delivers the angle itself, acute by the absolute value: the machine\u2019s three behaviours are the exam\u2019s three question types, and Figure F7 shows the 36.8698976° case with both inclinations marked and the difference standing out plainly. Note what the machine does NOT need: the lines\u2019 equations, their intercepts, or their meeting point — two slopes suffice, because the angle between two lines is a property of their DIRECTIONS alone, and directions are exactly what slopes carry. That is also why the census guarantees the angle survives any shift of origin: the slopes feeding the machine are invariants.',
    },
    {
      kind: 'figure',
      caption: 'The angle between two lines, drawn true to scale at 34 pixels per unit: the amber line of slope 1/2 inclined 26.5650512° and the red line of slope 2 inclined 63.4349488°, with arcs marking each inclination and the rose arc marking the angle θ between them. The difference of the inclinations, 63.4349488° − 26.5650512°, is exactly the 36.8698976° the slope machine delivers from |(2 − 0.5)/(1 + 0.5·2)| = 0.75 — formula and picture agreeing to the seventh decimal.',
      svg: cg106F7(
        'The angle between two lines: the line of slope 1/2 inclined 26.5650512° and the line of slope 2 inclined 63.4349488°, with the angle between them marked 36.8698976°',
        'Red axes from the origin; an amber ray at 26.5650512 degrees labelled m1 = 1/2 and a red ray at 63.4349488 degrees labelled m2 = 2. Amber and orange arcs mark the two inclinations from the x-axis, and a rose arc between the rays is labelled θ = 36.8698976°. Notes below give the machine evaluation tan θ = 0.75 and the inclination-difference check.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 5. THE CHAPTER IN ONE MACHINE MAP — synthesis + handoff          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter in One Machine Map' },
    {
      kind: 'para',
      text: 'Six lessons, one instrument, and the map is worth walking before the handoff. Lesson 1.1 installed the frame: two perpendicular number lines, the origin, the drops, the ordered pair, the quadrant census. Lesson 1.2 taught the frame to MEASURE: distance by Pythagoras, section formulas internal and external, polygon areas by the shoelace census. Lesson 1.3 taught it to BALANCE: centroid, circumcentre, orthocentre, incentre — the triangle\u2019s centres read from addresses by arithmetic alone. Lesson 1.4 opened the second dictionary: polar coordinates, r and θ, two languages for one point. Lesson 1.5 built the locus machine: a spoken condition translated into an equation, circles and lines and stranger curves appearing on command. And this lesson 1.6 moved the frame itself — the shift, with its invariants census — and read the straight line: slope, inclination, the angle between two lines. Figure F8 draws the six stations; the table walks them with their formulas and their pinned witnesses.',
    },
    {
      kind: 'figure',
      caption: 'The chapter in one machine map: six badge stations in a serpentine flow — 1.1 the frame, 1.2 the metric, 1.3 the centres, 1.4 the polar wheel, 1.5 the locus machine, and 1.6 shift + slope, highlighted as the lesson now ending. Each lesson inherited the previous machine and added one moving part: addressing, then measuring, then balancing, then re-addressing in a second language, then converting conditions to equations, then moving the frame and reading the line. The handoff arrow points where the instrument goes next: chapter 2, Straight Lines.',
      svg: cg106F8(
        'The chapter machine map: six badge stations from 1.1 the frame through 1.2 the metric, 1.3 the centres, 1.4 the polar wheel and 1.5 the locus machine to 1.6 shift plus slope, flowing clockwise to the chapter 2 handoff',
        'A serpentine flow of six white discs with coloured rings and dark lesson numbers: 1.1, 1.2 and 1.3 across the top row, 1.4, 1.5 and 1.6 back along the bottom row, orange arrows joining them and a highlighted halo around station 1.6. Each station carries its name and one-line description beneath.',
      ),
    },
    {
      kind: 'table',
      caption: 'The chapter map in rows — six lessons, one instrument. Each row names the machine, what it added to the previous one, and the pinned witness every reader can now reproduce cold. Column four is the lesson\u2019s fingerprint: the one computation that proves the machine was really learned.',
      head: ['lesson', 'the machine', 'what it added', 'the pinned witness'],
      rows: [
        ['1.1 the frame', 'addressing', 'the plane becomes data', '(−3, 5): quadrant II, distances 3 and 5, images (−3, −5), (3, 5), (5, −3)'],
        ['1.2 the metric', 'distance, section, shoelace', 'measurement by address', 'the 5-12-13 origin distance; the shoelace census on pinned polygons'],
        ['1.3 the centres', 'centroid, circumcentre, incentre', 'balance points by arithmetic', 'the centroid (2, 3) with AG = sqrt(13)'],
        ['1.4 the polar wheel', '(r, θ) ⇔ (x, y)', 'a second dictionary', '(3, 4) = (5, 53.1301024°)'],
        ['1.5 the locus machine', 'condition → equation', 'curves from sentences', 'PA = 3 → x² + y² = 9'],
        ['1.6 shift + slope', 'the translation machine + the slope machine', 'the frame moves; the line gets its angle', '(7, 10) → (5, 7) with everything surviving; 2x + 3y = 6 → m = −2/3'],
      ],
    },
    {
      kind: 'para',
      text: 'The handoff is precise. Chapter 2\u2019s opening lesson Straight Lines takes the slope this chapter has been READING and makes it the equation\u2019s BUSINESS: y = mx + c becomes the line\u2019s name, the two-point form builds equations from addresses, and the angle machine of Equation (1.30) returns as the tool that classifies and constructs perpendiculars. The shift of origin returns too, promoted from a lesson to a habit: any equation wearing linear terms gets re-addressed to its natural origin before it is classified. Nothing from this chapter needs re-learning there — the frame, the metric, the invariants and the slope vocabulary carry over whole — and the reader who can run the six rows of the table above is, by definition, ready. The instrument is assembled; chapter 2 simply runs it harder.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The pinned numbers, exam-cold',
      text: 'The shift: origin to (2, 3) re-addresses (7, 10) → (5, 7), the inverse returns (7, 10), the old origin wears (−2, −3). The circle: x² + y² − 4x − 6y − 3 = 0 becomes X² + Y² = 16 under x = X + 2, y = Y + 3 — constants 4 + 9 − 8 − 18 − 3 = −16, centre (2, 3), r² = 4 + 9 + 3 = 16, r = 4. The census: d((7, 10), (3, 6)) = sqrt(32) = 5.6568542 in both frames, slope 1 in both, shoelace area 6 in both. Completing the square: y = x² + 4x + 5 = (x + 2)² + 1 → Y = X², vertex (−2, 1). The slope machine: 4/3 = 1.3333333 → 53.1301024°; the (−3, −3) direction → slope 1, inclination 45°; x = 3 → undefined; 2x + 3y = 6 → m = −2/3 = −0.6666667 with intercepts (3, 0), (0, 2). The angle machine: 4/3 × −3/4 → 1 + m1 m2 = 0 → 90°; 1/2 vs 2 → tan θ = 0.75 → 36.8698976°; equal slopes → 0°. Collinearity: (2, 3), (1, 1), (−1, −3) — slopes 2 and 2. The rotation preview: 30° sends (1, 0) → (0.8660254, −0.5000000), still one unit out. Run these before trusting any keystroke: they are the chapter\u2019s checksums.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [1, 3, 4, 3, 1] — PINNED, exact 13431)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The origin shifts to (2, 3). The point that carried the old address (7, 10) now carries which new address?',
          options: [
            '(9, 13) — the origin\u2019s own move added to the point',
            '(5, 7) — X = 7 − 2 and Y = 10 − 3, the machine run forward',
            '(7, 10) — addresses belong to the point, not the frame',
            '(−5, −7) — the subtraction run with both signs reversed',
            '(2, 3) — every point shares the new origin\u2019s badge',
          ],
          answer: 1,
          explain: 'The machine X = x − h, Y = y − k subtracts the new origin\u2019s old address: 7 − 2 = 5 and 10 − 3 = 7 — option (b), engine-pinned. Option (a) runs the INVERSE machine (adding h and k) where the forward one was asked. Option (c) denies the shift its only effect: addresses are read from the origin, and the origin moved. Option (d) is the double-sign error, which would describe walking DOWN-LEFT from the new origin. Option (e) confuses the point with the new origin itself — the old address (2, 3) belongs to O′, whose own new address is (0, 0).',
        },
        {
          q: 'After a shift of origin, which quantity is GUARANTEED to be unchanged?',
          options: [
            'the coordinates of every point',
            'the constant term of the circle\u2019s equation',
            'the address of the old origin',
            'the distance between any two points',
            'the coefficient of x in every equation',
          ],
          answer: 3,
          explain: 'Distance is an invariant: the shift cancels inside every squared difference, so d((7, 10), (3, 6)) = sqrt(32) = 5.6568542 in BOTH frames — option (d), the census\u2019s headline witness. Option (a) is the one thing the shift certainly changes: (7, 10) re-addresses to (5, 7). Option (b) changes with it — the circle\u2019s constant walked from −3 to −16 in Illustration 1. Option (c) changes: the old origin now wears (−2, −3). Option (e) changes too — the −4x of the circle equation dissolved entirely. Slope and area share the guarantee, but the option as written names distance.',
        },
        {
          q: 'The slope of the line 2x + 3y = 6 is',
          options: [
            '3/2 — the reciprocal of the coefficient ratio',
            '2/3 — the coefficients in their written order',
            '2 — the coefficient of x, read as the slope',
            '−3/2 — the right sign over the wrong ratio',
            '−2/3 — the law m = −a/b with a = 2, b = 3',
          ],
          answer: 4,
          explain: 'For ax + by + c = 0 the slope is −a/b: here −2/3 = −0.6666667 — option (e), certified a second time by the intercepts (3, 0) and (0, 2): (2 − 0)/(0 − 3) = −2/3. Option (a) inverts the ratio; option (b) drops the minus sign that y\u2019s positive coefficient demands. Option (c) mistakes a coefficient for a slope. Option (d) gets the sign but inverts the ratio. The negative value matters — the line FALLS, with inclination 146.3099325° — so sign errors are verdict errors, not cosmetics.',
        },
        {
          q: 'A line has slope 4/3. The slope of any line perpendicular to it is',
          options: [
            '3/4 — the reciprocal, sign untouched',
            '−4/3 — the same size, sign flipped',
            '4/3 — perpendicular lines may share a slope',
            '−3/4 — the negative reciprocal: (4/3)·(−3/4) = −1',
            '0 — perpendicular to a rising line means horizontal',
          ],
          answer: 3,
          explain: 'The perpendicularity condition is 1 + m1 m2 = 0, so m2 = −1/m1 = −3/4 — option (d); indeed 1 + (4/3)(−3/4) = 1 − 1 = 0 forces the 90° reading. Option (a) flips the fraction but not the sign. Option (b) flips the sign but not the fraction — its product with 4/3 is −16/9, not −1. Option (c) describes parallel lines. Option (e) describes the horizontal line, which is perpendicular only to VERTICAL lines — a case the product condition cannot reach, since the vertical carries no slope at all.',
        },
        {
          q: 'The direction (0, 0) → (−3, −3) walks into quadrant III. Read in [0°, 180°), its inclination is',
          options: [
            '135° — the mirror direction across the y-axis',
            '45° — the LINE of the walk leans at 45°; inclination belongs to the line',
            '225° — the direction measured from the positive x-axis',
            'undefined — negative coordinates kill the reading',
            '90° — a negative run means the line is vertical',
          ],
          answer: 1,
          explain: 'The slope is (−3 − 0)/(−3 − 0) = 1, and tan θ = 1 gives θ = 45° inside the window [0°, 180°) — option (b): inclination belongs to the LINE, so the quadrant-III walk shares the quadrant-I reading of the same line. Option (a) is the 135° line\u2019s value — slope −1, a different line. Option (c) describes the direction truly but leaves the agreed window, which is exactly what the window forbids. Option (d) is false: the slope machine runs fine on negatives. Option (e) confuses a negative run with a ZERO run — verticality needs x2 = x1, here −3 − 0 = −3.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the Shift, the Slope, the Angle',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'The origin is shifted to (2, 3). Find the new addresses of P(7, 10) and Q(3, 6), the new address of the old origin, and the old address of the point whose new address is (5, 7).',
            solution: [
              'Split the machine into its two directions: forward X = x − h, Y = y − k with (h, k) = (2, 3); backward x = X + h, y = Y + k.',
              'Take P(7, 10): X = 7 − 2 = 5 and Y = 10 − 3 = 7 — the new address is (5, 7).',
              'Take Q(3, 6): X = 3 − 2 = 1 and Y = 6 − 3 = 3 — the new address is (1, 3).',
              'Take the old origin (0, 0): X = −2 and Y = −3 — the badge (−2, −3), the origin exempting nobody from its own machine.',
              'Now run the inverse on (5, 7): x = 5 + 2 = 7 and y = 7 + 3 = 10 — back to (7, 10) with no residue.',
              'Check the census on P and Q: d(P, Q) = sqrt(4² + 4²) = sqrt(32) = 5.6568542 from either pair of addresses — the geometry untouched.',
            ],
            answer: 'P → (5, 7); Q → (1, 3); the old origin → (−2, −3); the new address (5, 7) came from (7, 10).',
            figures: [
              {
                caption: 'Solved on the figure: the shift machine at (2, 3) — P(7, 10) re-addressed to (5, 7) and Q(3, 6) to (1, 3), with the invariant distance sqrt(32) = 5.6568542 labelled on PQ.',
                svg: cg106S1(),
              },
            ],
          },
          {
            q: 'A new origin is chosen at (−1, 2). Find the new addresses of (4, 6), (0, 0) and (−3, −5), and verify one of them by the inverse machine.',
            solution: [
              'Name the machine: with (h, k) = (−1, 2), the forward law is X = x + 1, Y = y − 2 — the minus inside h doing leftward work.',
              'Take (4, 6): X = 5 and Y = 4 — the new address (5, 4).',
              'Take (0, 0): X = 1 and Y = −2 — the old origin re-addresses to (1, −2), exactly the promised (−h, −k).',
              'Take (−3, −5): X = −2 and Y = −7 — the new address (−2, −7).',
              'Check the inverse on the first: x = X − 1 = 4 and y = Y + 2 = 6 — (5, 4) returns (4, 6) exactly.',
            ],
            answer: '(4, 6) → (5, 4); (0, 0) → (1, −2) = (−h, −k); (−3, −5) → (−2, −7); the inverse machine returns (5, 4) to (4, 6).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'The origin moves to (3, −2). A point P carries the new address (−4, 5). Recover its old address, and verify by running the forward machine.',
            solution: [
              'Run the inverse machine: x = X + h, y = Y + k with (h, k) = (3, −2).',
              'Take the entries: x = −4 + 3 = −1 and y = 5 + (−2) = 3 — the old address is (−1, 3).',
              'Check the forward machine: X = −1 − 3 = −4 and Y = 3 − (−2) = 5 — back to (−4, 5) exactly.',
              'So the two addresses name one point: (−1, 3) in the old frame, (−4, 5) in the new — and the invariants census guarantees no measurement can tell the frames apart.',
            ],
            answer: 'The old address is (−1, 3); the forward machine returns (−4, 5) — one point, two frames, no residue.',
          },
          {
            q: 'Find the slope and both intercepts of the line 2x + 3y = 6 by the intercept route, and confirm the slope by the coefficient law m = −a/b.',
            solution: [
              'Take the intercepts first: set y = 0 and 2x = 6 gives x = 3 — the point (3, 0); set x = 0 and 3y = 6 gives y = 2 — the point (0, 2).',
              'Now run the slope machine between them: (2 − 0)/(0 − 3) = 2/(−3) = −2/3 = −0.6666667.',
              'Check the coefficient law: for ax + by + c = 0, m = −a/b = −2/3 — the two routes agree digit for digit.',
              'Read the verdict: the slope is negative, so the line falls, with inclination 180° − 33.6900675° = 146.3099325°.',
            ],
            answer: 'm = −2/3 = −0.6666667, intercepts (3, 0) and (0, 2), inclination 146.3099325° — both routes agree.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Reduce x² + y² − 8x + 2y + 8 = 0 by shifting the origin to the centre; state the centre, the shifted equation and the radius.',
            solution: [
              'Split the linear terms for the centre: half of −8 is −4 and half of +2 is +1 — the centre is (4, −1), so write x = X + 4, y = Y − 1.',
              'Substitute and expand: (X + 4)² = X² + 8X + 16 and (Y − 1)² = Y² − 2Y + 1.',
              'Now collect: the linear terms 8X − 8X and −2Y + 2Y cancel exactly; the constants give 16 + 1 − 32 − 2 + 8 = −9.',
              'So the shifted equation reads X² + Y² = 9 — the circle re-centred at the new origin.',
              'Check the radius law: r² = g² + f² − c with g = −4, f = 1, c = 8 gives 16 + 1 − 8 = 9, so r = 3 — the same verdict from Equation (1.27).',
            ],
            answer: 'Centre (4, −1); under x = X + 4, y = Y − 1 the equation becomes X² + Y² = 9; r² = 16 + 1 − 8 = 9, r = 3.',
          },
          {
            q: 'Are (2, 3), (1, 1), (−1, −3) collinear? Decide by slopes, and give the inclination of the line if they are.',
            solution: [
              'Take the slope from (2, 3) to (1, 1): (3 − 1)/(2 − 1) = 2/1 = 2.',
              'Take the slope from (1, 1) to (−1, −3): (1 − (−3))/(1 − (−1)) = 4/2 = 2.',
              'So both slopes read 2 — the two pairs span the same line, and the three addresses are collinear.',
              'Hence the inclination: tan θ = 2 gives θ = 63.4349488°, inside [0°, 180°).',
              'Check by the shoelace habit: equal slopes mean the triangle\u2019s area collapses to zero — and it does.',
            ],
            answer: 'Yes — slopes 2 and 2, all three on one line of inclination 63.4349488°.',
            figures: [
              {
                caption: 'Solved on the figure: the three addresses on one line — both slope readings 2, rise 4 over run 2, inclination 63.4349488°.',
                svg: cg106S4(),
              },
            ],
          },
          {
            q: 'Re-address y = x² − 6x + 10 by completing the square; give the completed form, the vertex, and the shifted equation under X = x − 3, Y = y − 1.',
            solution: [
              'Take half the linear coefficient: half of −6 is −3, and (−3)² = 9 — the patch the square needs.',
              'Now split the constant: y = (x² − 6x + 9) + 1 — the 10 pays the patch of 9 and leaves a residue of 1.',
              'So the completed form is y = (x − 3)² + 1.',
              'Run the machine: X = x − 3 and Y = y − 1 turn it into Y = X² exactly.',
              'Check the vertex: X = 0 needs x = 3 and Y = 0 needs y = 1 — the vertex (3, 1), the mirror image of the pinned witness (−2, 1) across the y-axis.',
            ],
            answer: 'y = x² − 6x + 10 = (x − 3)² + 1; vertex (3, 1); the shift X = x − 3, Y = y − 1 gives Y = X².',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Find the slope and the inclination of the line joining (1, 2) and (4, 6), and confirm the slope from a second pair of points on the same line.',
            solution: [
              'Take the run-rise rectangle: run = 4 − 1 = 3, rise = 6 − 2 = 4.',
              'So m = 4/3 = 1.3333333 — rising, steeper than the diagonal.',
              'Hence the inclination: θ = atan2(4, 3) = 53.1301024°, inside [0°, 180°).',
              'Now confirm from a second pair: (0, 2/3) and (6, 8) lie on the same line, and (8 − 2/3)/(6 − 0) = (22/3)/6 = 4/3 — the ratio belongs to the line, not the pair.',
              'Check the census: the same line read from a shifted frame still carries 4/3 — slope survives every shift of origin.',
            ],
            answer: 'm = 4/3 = 1.3333333, θ = 53.1301024°; the second pair returns 4/3 — the ratio is the line\u2019s own.',
            figures: [
              {
                caption: 'Solved on the figure: the rise-over-run triangle — run 3, rise 4, m = 4/3 = 1.3333333, θ = 53.1301024°.',
                svg: cg106S2(),
              },
            ],
          },
          {
            q: 'A ray leaves the origin in the direction (−3, −3). Find its slope and its inclination in [0°, 180°), and explain in one sentence why a quadrant-III walk reads 45°.',
            solution: [
              'Take the slope: (−3 − 0)/(−3 − 0) = 1 — the negatives cancel inside the ratio.',
              'Now read the angle: tan θ = 1 gives θ = 45° inside the window [0°, 180°); the angle 225° describes the same line but lives outside the window.',
              'Check the window law: inclination belongs to the LINE, not the walk — (3, 3) and (−3, −3) are opposite directions of one line leaning at 45°.',
              'Hence the one-sentence answer: a quadrant-III walk reads 45° because inclination is the line\u2019s angle with the positive x-axis, and this line\u2019s is 45° whichever way it is walked.',
            ],
            answer: 'Slope 1, inclination 45° — the walk points into quadrant III, but the line it lives on leans at 45°.',
          },
          {
            q: 'Show that the lines with slopes 4/3 and −3/4 are perpendicular, by the product condition and by the angle machine; name the angle.',
            solution: [
              'Take the product condition: m1 m2 = (4/3)·(−3/4) = −1 — negative reciprocals.',
              'So 1 + m1 m2 = 1 − 1 = 0 — the angle machine\u2019s denominator vanishes.',
              'Now read the failure honestly: a zero denominator sends tan θ beyond all bounds, and the only angle in [0°, 180°) with no finite tangent is 90°.',
              'Check the symmetry: −3/4 = −1/(4/3) and 4/3 = −1/(−3/4) — either slope is the negative reciprocal of the other, as perpendicularity demands.',
              'Hence the verdict: the lines meet at 90° — certified by the product, located by the denominator\u2019s failure.',
            ],
            answer: 'm1 m2 = −1, so 1 + m1 m2 = 0 and the angle is 90° — perpendicular by both routes.',
            figures: [
              {
                caption: 'Solved on the figure: slopes 4/3 and −3/4 meeting at the origin with the right angle marked — the product −1 driving 1 + m1 m2 to zero.',
                svg: cg106S3(),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Find the angle between the lines with slopes 1/2 and 2, and check the answer by the two inclinations.',
            solution: [
              'Take the machine: tan θ = |(m2 − m1)/(1 + m1 m2)| with m1 = 1/2 and m2 = 2.',
              'Compute the numerator: 2 − 0.5 = 1.5; compute the denominator: 1 + 0.5·2 = 2.',
              'So tan θ = 1.5/2 = 0.75, and θ = 36.8698976° — acute, as the absolute value promises.',
              'Now check by inclinations: atan(2) = 63.4349488° and atan(0.5) = 26.5650512°, and the difference is exactly 36.8698976°.',
              'Hence the verdict: 36.8698976° by both routes — the machine and the protractor agree.',
            ],
            answer: 'tan θ = 0.75 → θ = 36.8698976°, confirmed as 63.4349488° − 26.5650512°.',
          },
          {
            q: 'Classify each pair of slopes and give the angle between the lines: (a) 2/5 and −5/2; (b) 3/4 and 3/4; (c) 1/3 and 3.',
            solution: [
              'Take pair (a): the product (2/5)·(−5/2) = −1, so 1 + m1 m2 = 0 — perpendicular, angle 90°.',
              'Take pair (b): the slopes are equal, so the numerator m2 − m1 vanishes — parallel, angle 0°.',
              'Take pair (c): tan θ = |(3 − 1/3)/(1 + (1/3)·3)| = |(8/3)/2| = 4/3 = 1.3333333.',
              'Hence θ = 53.1301024° for pair (c) — the pinned witness returning in new clothes.',
              'Check the census of verdicts: product −1, equal slopes, and a clean 4/3 — one evaluation each, no plotting anywhere.',
            ],
            answer: '(a) perpendicular, 90°; (b) parallel, 0°; (c) tan θ = 4/3 = 1.3333333 → 53.1301024°.',
          },
          {
            q: 'The origin is shifted to (2, 3). Compute the distance between (7, 10) and (3, 6) in BOTH frames, and the shoelace area of (0, 0), (4, 0), (0, 3) and of its shifted image. State the census verdict.',
            solution: [
              'Take the old-frame distance: sqrt((7 − 3)² + (10 − 6)²) = sqrt(16 + 16) = sqrt(32) = 5.6568542.',
              'Now the new frame: the addresses become (5, 7) and (1, 3), and sqrt((5 − 1)² + (7 − 3)²) = sqrt(32) = 5.6568542 — the same to all seven decimals.',
              'Take the triangle\u2019s shoelace: (0, 0), (4, 0), (0, 3) gives half of |0·0 − 4·0 + 4·3 − 0·0 + 0·0 − 0·3| = half of 12 = 6.',
              'Now the shifted image (2, 3), (6, 3), (2, 6): the shoelace total is again 12, the area 6 — the cross-terms cancelled around the cycle.',
              'Hence the verdict: distance and area SURVIVE the shift — the census changes the description, never the geometry.',
            ],
            answer: 'd = sqrt(32) = 5.6568542 in both frames; area 6 in both frames — the invariants census holds.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'The axes are rotated through 30° about a fixed origin, so X = x cos 30° + y sin 30°, Y = −x sin 30° + y cos 30°. Find the new address of (1, 0) and verify that its distance from the origin is unchanged.',
            solution: [
              'Take the values: cos 30° = 0.8660254 and sin 30° = 0.5.',
              'Now the machine: X = 1·0.8660254 + 0·0.5 = 0.8660254, and Y = −1·0.5 + 0·0.8660254 = −0.5000000.',
              'So (1, 0) → (0.8660254, −0.5000000) — the unit point swung down with the turned x-axis.',
              'Check the census: the distance from the origin is sqrt(0.8660254² + 0.5000000²) = sqrt(0.75 + 0.25) = 1 — unchanged, as the rotation\u2019s guarantee promises.',
              'Hence the preview\u2019s lesson: the rotation, like the shift, re-addresses without re-measuring — the full theory rides chapter 2.',
            ],
            answer: '(1, 0) → (0.8660254, −0.5000000); the distance from the origin stays 1 — the rotation preserves what the shift preserves.',
          },
          {
            q: 'Find the angle between the lines 2x + 3y = 6 and x − 2y = 4, using Equation (1.29) for both slopes and Equation (1.30) for the angle.',
            solution: [
              'Take the first slope: 2x + 3y = 6 has a = 2, b = 3, so m1 = −2/3 = −0.6666667.',
              'Take the second slope: x − 2y = 4 has a = 1, b = −2, so m2 = −1/(−2) = 1/2 = 0.5.',
              'Now the machine: tan θ = |(0.5 − (−0.6666667))/(1 + (−0.6666667)·0.5)| = |1.1666667/0.6666667| = 1.75.',
              'Hence θ = atan(1.75) = 60.2551187° — the angle between the lines.',
              'Check the shape: one line falls (m1 negative), one rises (m2 positive), and the angle should exceed the 53.1301024° the diagonal makes — 60.2551187° is exactly that shape.',
            ],
            answer: 'm1 = −2/3 = −0.6666667 and m2 = 1/2; tan θ = 1.75 → θ = 60.2551187°.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The translation machine',
      latex: 'X = x - h, \\quad Y = y - k \\qquad \\Longleftrightarrow \\qquad x = X + h, \\quad y = Y + k',
      note: 'Equation (1.26): the shift of origin to O′(h, k), both directions in one law. Witness: (h, k) = (2, 3) re-addresses (7, 10) → (5, 7), and the inverse returns (7, 10) exactly; the old origin joins the census at (−h, −k) = (−2, −3). Pure bookkeeping — no geometric fact is touched.',
    },
    {
      kind: 'formula',
      name: 'The re-centred circle',
      latex: 'x^{2} + y^{2} + 2gx + 2fy + c = 0: \\quad \\text{centre } (-g, -f), \\quad r^{2} = g^{2} + f^{2} - c',
      note: 'Equation (1.27): shift the origin to the centre and the equation reads X² + Y² = r². Witness: x² + y² − 4x − 6y − 3 = 0 has g = −2, f = −3, c = −3 — centre (2, 3), r² = 4 + 9 + 3 = 16, r = 4, and the shifted constants collect as 4 + 9 − 8 − 18 − 3 = −16.',
    },
    {
      kind: 'formula',
      name: 'The slope machine',
      latex: 'm = \\tan\\theta = \\frac{y_2 - y_1}{x_2 - x_1}, \\qquad \\theta \\in [0^{\\circ}, 180^{\\circ})',
      note: 'Equation (1.28): the direction read from addresses — pair-independent, shift-proof, undefined when x2 = x1. Witnesses: 4/3 = 1.3333333 → 53.1301024°; the (−3, −3) direction → slope 1, inclination still 45°; x = 3 → undefined, the vertical exception named honestly.',
    },
    {
      kind: 'formula',
      name: 'Slope from the equation',
      latex: 'ax + by + c = 0 \\Longrightarrow m = -\\frac{a}{b} \\quad (b \\neq 0)',
      note: 'Equation (1.29): the slope read without plotting, with intercepts (−c/a, 0) and (0, −c/b). Witness: 2x + 3y = 6 → m = −2/3 = −0.6666667, intercepts (3, 0) and (0, 2), inclination 146.3099325°. The b = 0 clause is the vertical exception again: x = −c/a, slope undefined.',
    },
    {
      kind: 'formula',
      name: 'The angle between two lines',
      latex: '\\tan\\theta = \\left| \\frac{m_2 - m_1}{1 + m_1 m_2} \\right|',
      note: 'Equation (1.30), from the borrowed tan(A − B) identity. Perpendicular: 1 + m1 m2 = 0 ⇔ m1 m2 = −1 — witness 4/3 × −3/4, angle 90°. Parallel: m1 = m2, angle 0°. Worked witness: m1 = 1/2, m2 = 2 → tan θ = 0.75 → 36.8698976°, checked as 63.4349488° − 26.5650512°.',
    },
    {
      kind: 'formula',
      name: 'The rotation preview',
      latex: 'X = x\\cos\\theta + y\\sin\\theta, \\qquad Y = -x\\sin\\theta + y\\cos\\theta',
      note: 'The axes turned through θ about a fixed origin — the shift\u2019s sibling, full treatment in chapter 2\u2019s Rotation of Axes and the Invariants. Witness: 30° sends (1, 0) to (0.8660254, −0.5000000), whose distance from the origin is sqrt(0.75 + 0.25) = 1 — the rotation, like the shift, re-addresses without re-measuring.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'shift of origin', def: 'The move that carries the origin to a point O′(h, k) with both axes kept parallel, the unit unchanged and the positive directions kept. Every point is re-addressed by the translation machine while the invariants census guarantees that no measurement changes. The chapter\u2019s licence to compute wherever the arithmetic is kindest, with the inverse machine as the toll booth on the way home.' },
        { term: 'the translation machine', def: 'The two-line law X = x − h, Y = y − k, reversing exactly to x = X + h, y = Y + k — Equation (1.26). It re-addresses points, equations and the origin itself, the old origin taking the badge (−h, −k). Pinned witness: (h, k) = (2, 3) turns (7, 10) into (5, 7) and back. Proved as pure bookkeeping: subtraction and addition, componentwise.' },
        { term: 'invariant', def: 'A quantity the transformation cannot touch. The shift\u2019s census: distance (sqrt(32) = 5.6568542 in both frames), midpoint differences ((5, 8) old = (3, 5) new, commuting with the shift), slope (1 in both frames) and shoelace area (6 in both frames). What changes — coordinates, equation constants, the origin\u2019s address — is description only; the geometry never moves. The word transfers to the rotation in chapter 2.' },
        { term: 'completing the square as a shift', def: 'The algebra costume of the translation machine: y = x² + 4x + 5 = (x + 2)² + 1, then X = x + 2, Y = y − 1 turns it into Y = X². The linear terms a completing-the-square removes are exactly the terms a shift to the vertex cancels, and the vertex (−2, 1) is the new origin. The same unmasking re-centres circles — Illustration 1 is the machine in the round.' },
        { term: 'vertex', def: 'The turning point of a parabola: the point where the completed square\u2019s bracket vanishes and the shifted equation\u2019s origin sits. Witnesses: (−2, 1) for y = x² + 4x + 5 and (3, 1) for y = x² − 6x + 10 — mirror images across the y-axis. In the shifted frame the parabola is Y = X², the parent form, with the shifted x-axis tangent to the curve at the vertex.' },
        { term: 'slope', def: 'The number m = (y2 − y1)/(x2 − x1) that answers the line\u2019s two questions at once: its sign says which way (positive rising, negative falling, zero horizontal) and its size says how steep. Pair-independent by similar triangles, shift-proof by the census, and readable straight from an equation as −a/b. The vertical line has no slope — a structural fact, not a defect.' },
        { term: 'inclination', def: 'The angle θ a line makes with the positive x-direction, measured counterclockwise in [0°, 180°), with tan θ = m — Equation (1.28). It belongs to the LINE, not to any walk along it: the quadrant-III direction (−3, −3) reads 45°, and the quadrant-IV direction (3, −3) reads 135°, because opposite walks share one line and one window. The vertical line\u2019s inclination is 90°, the one angle whose tangent does not exist.' },
        { term: 'the vertical exception', def: 'The line x = 3 (any x = constant) divides by zero in the slope machine: its run x2 − x1 is 0 for every pair of points, so its slope is UNDEFINED — the honest word the syllabus expects. It is parallel to every other vertical, perpendicular to every horizontal by direct reasoning, and the commonest trap is answering 0, which is the horizontal line\u2019s slope. A zero run and a zero rise are opposite failures.' },
        { term: 'the angle between two lines', def: 'The acute angle θ with tan θ = |(m2 − m1)/(1 + m1 m2)| — Equation (1.30), proved from the inclination difference by the borrowed tan(A − B) identity. Its three behaviours are the exam\u2019s three questions: numerator zero (m1 = m2) means parallel, 0°; denominator zero (m1 m2 = −1, negative reciprocals) means perpendicular, 90° — witness 4/3 and −3/4; otherwise the angle itself — witness 1/2 and 2, tan θ = 0.75, θ = 36.8698976°. Needs two slopes only: the angle is a property of directions.' },
        { term: 'the chapter machine map', def: 'The six lessons as one instrument: 1.1 the frame (addressing), 1.2 the metric (distance, section, shoelace), 1.3 the centres (balance by arithmetic), 1.4 the polar wheel (the second dictionary), 1.5 the locus machine (condition → equation), 1.6 shift + slope (the frame moves, the line gets its angle). Figure F8 draws the flow; the chapter-map table walks it with each machine\u2019s pinned witness; chapter 2 Straight Lines inherits the whole instrument.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The shift of origin installed the chapter\u2019s boldest machine: the translation law X = x − h, Y = y − k proved as pure bookkeeping, the old origin re-badged (−2, −3), the circle x² + y² − 4x − 6y − 3 = 0 confessing X² + Y² = 16 at its own centre (2, 3) with r = 4, and the invariants census certifying that distance 5.6568542, midpoint, slope 1 and area 6 survive every move. Completing the square stepped out of its costume: y = x² + 4x + 5 = (x + 2)² + 1 is the shift to the vertex (−2, 1), the rotation formula previewed at 30° with (1, 0) → (0.8660254, −0.5000000), and the deeper treatment honestly delegated to chapter 2. The slope read the line from addresses: 4/3 = 1.3333333 and 53.1301024° on the right-triangle witness, the (−3, −3) direction still 45° in the window [0°, 180°), x = 3 undefined and named so, 2x + 3y = 6 yielding −2/3 = −0.6666667 through (3, 0) and (0, 2), and the trio (2, 3), (1, 1), (−1, −3) collinear on slopes 2 and 2. The angle machine closed the line\u2019s story: 4/3 × −3/4 → 90°, 1/2 vs 2 → 36.8698976°, equal slopes → 0°. And the map assembled the six lessons into one instrument, ready for the handoff. Chapter 2 Straight Lines now takes the slope from the reader\u2019s hands and writes it into equations; the frame is moved, the line is read, the instrument is yours — run it harder.',
    },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'the-coordinate-system',
  title: 'The Coordinate System and the Locus Idea',
  summary:
    'Elementary Algebra’s graphs become a precise instrument: the rectangular axes, transformation of axes, the distance formula and the area of a polygon, the section formula (internal and external), the centres of a triangle (centroid, circumcentre, orthocentre, incentre, excentres), slope, polar coordinates, and the locus — the curve as the set of points that satisfy a condition, its equation found by elimination. Every formula proved, not quoted; Geometry’s figures now carry addresses. The section formula priced once for internal division and once for external — the one machine behind every centre-of-gravity and ratio-point problem.',
  status: 'complete',
  lessons: [lessonCg101, lessonCg102, lessonCg103, lessonCg104, lessonCg105, lessonCg106],
}
