import type { Lesson } from '../../../src/data/library/types'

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
  parts.push(cg101Txt(386, OY - 8, 'M', 12, c101.tealInk, 'end', '700'))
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
  parts.push(cg101Txt(78, OY + 20, 'X′', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(388, 60, 'Y', 12.5, c101.ink, 'start', '700'))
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
    { p: pt(-3, -2), lab: '(−3, −2)', lx: 212, ly: 328, la: 'end', bx: 228, by: 340, tag: 'III' },
    { p: pt(3, -2), lab: '(3, −2)', lx: 548, ly: 328, la: 'start', bx: 532, by: 340, tag: 'IV' },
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
  parts.push(cg101Rect(95, OY, OX - 95, 185, c101.panel3, 0.22, 'none', 0))
  parts.push(cg101Rect(OX, OY, 310, 185, c101.sep, 0.3, 'none', 0))
  // the axes
  parts.push(cg101Line(95, OY, 690, OY, c101.green, 2.8))
  parts.push(cg101Head(694, OY, 1, 0, c101.green))
  parts.push(cg101Line(OX, 415, OX, 55, c101.green, 2.8))
  parts.push(cg101Head(OX, 51, 0, -1, c101.green))
  parts.push(cg101Txt(702, OY + 5, 'X', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(83, OY + 20, 'X′', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(388, 65, 'Y', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(388, 413, 'Y′', 12.5, c101.ink, 'start', '700'))
  // the pinned census trio + two of our own
  const row: Array<{ a: number; b: number; lab: string; lx: number; ly: number; la: 'start' | 'end' | 'middle'; stamp: string; sx: number; sy: number; sa: 'start' | 'end' | 'middle' }> = [
    { a: 0, b: 4, lab: '(0, 4)', lx: 402, ly: 104, la: 'start', stamp: 'no quadrant — on Y′OY', sx: 412, sy: 120, sa: 'start' },
    { a: -7, b: 0, lab: '(−7, 0)', lx: 170, ly: 252, la: 'middle', stamp: 'no quadrant — on X′OX', sx: 150, sy: 268, sa: 'end' },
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
  parts.push(cg101Txt(612, 462, 'the mirror y = x', 11.5, c101.orange, 'start', '700'))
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
  parts.push(cg101Line(OX, 40, OX, 340, c101.teal, 2, '7 5'))
  parts.push(cg101Txt(668, OY + 5, 'X', 12, c101.ink, 'start', '700'))
  parts.push(cg101Txt(478, 52, 'Y', 12, c101.ink, 'start', '700'))
  // points
  parts.push(cg101Dot(OX, OY, c101.ink, 5))
  parts.push(cg101Txt(OX + 12, OY - 10, 'O (0, 0)', 12, c101.ink, 'start', '700'))
  parts.push(cg101Dot(Mx, OY, c101.teal, 4.5))
  parts.push(cg101Txt(Mx - 6, OY + 22, 'M (−5, 0)', 11.5, c101.tealInk, 'middle', '700'))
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
  parts.push(cg101Txt(P[0] + 10, P[1] + 18, 'P (−2, −3)', 12, c101.ink, 'start', '700'))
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
  parts.push(cg101Txt(OX + 0.8660254 * 304 + 10, OY - 0.5 * 304, 'Y″ (leaning 60°)', 11.5, c101.orange, 'start', '700'))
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
  parts.push(cg101Txt(Px + 12, Py + 20, 'P (4, 3) — the SAME point', 12.5, c101.ink, 'start', '700'))
  parts.push(cg101Txt(380, 396, 'same point P(4, 3): lean 60° gives b·cos60° = 3 ⇒ b = 6, and a = 4 − 6·sin60° = −1.1961524 — the abscissa went NEGATIVE', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 412, 'a point visibly right of Y′OY carrying a negative abscissa: in oblique frames the signs stop meaning direction at a glance', 10.5, c101.ink, 'middle'))
  parts.push(cg101Txt(380, 428, 'rectangular axes are not a convention we merely tolerate — they are the choice that keeps the address a signed-distance certificate', 10.5, c101.tealInk, 'middle'))
  return cg101Svg(760, 440, 'The oblique frame at lean 60 degrees: the same point P(4, 3) now carries the abscissa −1.1961524 and ordinate 6', 'Green rectangular axes and a dashed orange leaning axis at 60 degrees from the vertical. The construction runs 6 units along the leaning axis to a waypoint and then 1.1961524 units LEFT along the x-axis to reach P, so the oblique abscissa is negative although the point sits right of the y-axis. The teal drop MP = 3 and OM = 4 show the rectangular readings for contrast.', parts)
}

/* ------------------------------------------------------------------ */
/* COORDINATE GEOMETRY lesson 1.1                                      */
/* ------------------------------------------------------------------ */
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
