import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* DLD slate palette (the binding list for this seat)                  */
/* ------------------------------------------------------------------ */
const cg205c = {
  ink: '#1e293b', // primary text — dark slate ink
  mid: '#334155', // second-level labels, computed values
  sub: '#64748b', // secondary text, footnotes
  light: '#94a3b8', // faint grids, dashed guides, connectors
  panel: '#e2e8f0', // panel fills, tints
  blue: '#2563eb', // structure strokes, the old axes
  green: '#059669', // emerald — the spine line, invariants
  violet: '#7c3aed', // accent — the NEW (rotated) axes
  amber: '#d97706', // connectors, key pinned values, drops
  red: '#dc2626', // warnings, right angles, verdicts
  white: '#ffffff', // only inside filled pills / paint-order halo
}
const cg205f = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg205 SVG helpers (plain text only — no $; minus is U+2212; the     */
/* halo strokes white BEHIND the glyph via paint-order; badges: disc   */
/* r >= 17, digits >= 10.5, dark digit, colour carried by the RING)    */
/* ------------------------------------------------------------------ */
const cg205Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg205c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg205f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg205Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg205c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg205f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg205c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg205Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg205c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg205Dot = (x: number, y: number, color = cg205c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg205Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.4, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg205Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg205Circ = (cx: number, cy: number, r: number, color = cg205c.blue, w = 2.4, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);    */
/** sweep 1 = clockwise on screen; ccw = true flips to the other way   */
const cg205Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = cg205c.amber, w = 1.8, ccw = false,
): string => {
  const p = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** badge — the badge law: disc r = 17, digit 11.5, dark digit,        */
/** colour carried by the RING, never by the digit                     */
const cg205Badge = (x: number, y: number, s: string, ring = cg205c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${cg205c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${cg205f}" font-size="11.5" fill="${cg205c.ink}" text-anchor="middle" font-weight="700">${s}</text>`

/** pill badge — for longer labels: white disc, coloured ring, dark text */
const cg205Pill = (x: number, y: number, s: string, ring = cg205c.violet, size = 11): string => {
  const w = s.length * size * 0.62 + 18
  return `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - 12).toFixed(1)}" width="${w.toFixed(1)}" height="24" rx="12" fill="${cg205c.white}" stroke="${ring}" stroke-width="2.4"/>` +
    `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${cg205f}" font-size="${size}" fill="${cg205c.ink}" text-anchor="middle" font-weight="700">${s}</text>`
}

const cg205RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 11, color = cg205c.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg205Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg205Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg205c.violet, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg205Line(sx, sy, ex, ey, color, w, dash) + cg205Head(x2, y2, ux, uy, color) +
    (both ? cg205Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>            */
const cg205Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the rotation frame: old axes solid blue, new axes  */
/* dashed violet turned 30°, the θ arc; O (230,330), u = 56            */
/* ------------------------------------------------------------------ */
const cg205F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 230, OY = 330
  const c = 0.8660254, s = 0.5 // cos 30°, sin 30°
  parts.push(cg205Txt(380, 18, 'THE ROTATION FRAME — OLD AXES SOLID, NEW AXES DASHED AT 30° (u = 56 px)', 13, cg205c.ink, 'middle', '700'))
  // old axes (solid blue) with arrowheads
  parts.push(cg205Line(60, OY, 706, OY, cg205c.blue, 2.8))
  parts.push(cg205Head(710, OY, 1, 0, cg205c.blue))
  parts.push(cg205Line(OX, 388, OX, 66, cg205c.blue, 2.8))
  parts.push(cg205Head(OX, 62, 0, -1, cg205c.blue))
  parts.push(cg205Txt(700, OY + 20, 'x (old, solid)', 11.5, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(248, 76, 'y (old, solid)', 11.5, cg205c.mid, 'start', '700'))
  // new axes (dashed violet) at 30°
  parts.push(cg205Arrow(OX, OY, OX + 340 * c, OY - 340 * s, cg205c.violet, 2.4, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 200 * s, OY - 200 * c, cg205c.violet, 2.4, '7 5'))
  parts.push(cg205Halo(600, 148, 'X (new, dashed)', 11.5, cg205c.violet, 'middle', '700'))
  parts.push(cg205Halo(96, 120, 'Y (new, dashed)', 11.5, cg205c.violet, 'middle', '700'))
  // the origin and the theta arc
  parts.push(cg205Dot(OX, OY, cg205c.ink, 4.5))
  parts.push(cg205Txt(212, OY + 20, 'O (same origin)', 11.5, cg205c.ink, 'end', '700'))
  parts.push(cg205Arc(OX, OY, 64, 0, -30, cg205c.amber, 2, true))
  parts.push(cg205Txt(316, 310, 'θ = 30°', 11.5, cg205c.amber, 'middle', '700'))
  // a witness point read twice
  const Px = OX + 4 * 56, Py = OY - 2 * 56 // (4, 2)
  parts.push(cg205Dot(Px, Py, cg205c.amber, 5.5))
  parts.push(cg205Halo(Px + 14, Py - 8, 'P (4, 2) — the same point, two frames', 11.5, cg205c.ink, 'start', '700'))
  // footnotes
  parts.push(cg205Txt(380, 408, 'a rotation of axes turns the FRAME, not the points: both axes spin together about the SAME origin through the SAME angle θ', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 424, 'counterclockwise is the positive sense; the new axes are the old machine\u2019s basis vectors (cos θ, sin θ) and (−sin θ, cos θ)', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 440, 'every point of the plane is re-addressed at once — Figure F2 reads P(4, 2) in the 30° frame', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 452, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the re-address panel: P(4,2) read in the 30°       */
/* frame — projections onto both new axes; O (150,350), u = 56         */
/* ------------------------------------------------------------------ */
const cg205F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 150, OY = 350, u = 56
  const c = 0.8660254, s = 0.5
  parts.push(cg205Txt(380, 18, 'RE-ADDRESSING P(4, 2) IN THE 30° FRAME — PROJECTIONS ONTO THE NEW AXES', 13, cg205c.ink, 'middle', '700'))
  // old axes
  parts.push(cg205Line(56, OY, 706, OY, cg205c.blue, 2.4))
  parts.push(cg205Head(710, OY, 1, 0, cg205c.blue))
  parts.push(cg205Line(OX, 402, OX, 78, cg205c.blue, 2.4))
  parts.push(cg205Head(OX, 74, 0, -1, cg205c.blue))
  parts.push(cg205Txt(698, OY + 20, 'x', 12, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(OX + 12, 88, 'y', 12, cg205c.mid, 'start', '700'))
  // new axes (dashed violet)
  parts.push(cg205Arrow(OX, OY, OX + 400 * c, OY - 400 * s, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 210 * s, OY - 210 * c, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Halo(592, 130, 'X (new)', 11.5, cg205c.violet, 'middle', '700'))
  parts.push(cg205Halo(96, 132, 'Y (new)', 11.5, cg205c.violet, 'middle', '700'))
  // old drops (faint)
  const Px = OX + 4 * u, Py = OY - 2 * u // (374, 238)
  parts.push(cg205Line(Px, Py, Px, OY, cg205c.light, 1.6, '3 4'))
  parts.push(cg205Line(Px, Py, OX, Py, cg205c.light, 1.6, '3 4'))
  parts.push(cg205Txt(Px + 4, OY + 16, '4', 10.5, cg205c.light, 'middle'))
  parts.push(cg205Txt(OX - 12, Py + 4, '2', 10.5, cg205c.light, 'end'))
  // projection feet on the new axes
  const FX = OX + 4.4641016 * u * c, FY = OY - 4.4641016 * u * s // (366.3, 225.0)
  const GX = OX + 0.2679492 * u * s, GY = OY + 0.2679492 * u * c // (157.5, 363.0)
  parts.push(cg205Line(Px, Py, FX, FY, cg205c.amber, 2, '5 4'))
  parts.push(cg205Line(Px, Py, GX, GY, cg205c.amber, 2, '5 4'))
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4.5))
  parts.push(cg205Dot(GX, GY, cg205c.violet, 4.5))
  parts.push(cg205Halo(FX + 10, FY + 20, 'X = 4.4641016', 11, cg205c.violet, 'start', '700'))
  parts.push(cg205Halo(GX - 6, GY + 26, 'Y = −0.2679492', 11, cg205c.violet, 'middle', '700'))
  // the point and the theta wedge
  parts.push(cg205Dot(Px, Py, cg205c.ink, 5.5))
  parts.push(cg205Halo(Px + 16, Py - 6, 'P', 12.5, cg205c.ink, 'start', '700'))
  parts.push(cg205Pill(480, 320, 'old (4, 2)  →  new (4.4641016, −0.2679492)', cg205c.amber, 11))
  parts.push(cg205Arc(OX, OY, 40, 0, -30, cg205c.amber, 1.8, true))
  parts.push(cg205Badge(206, 312, 'θ', cg205c.amber))
  // right angles: between the projections and the new axes
  parts.push(cg205RA(FX, FY, -c, s, s, c, 9, cg205c.red))
  // footnotes
  parts.push(cg205Txt(380, 402, 'the amber drops run PARALLEL to the new axes: one lands on the new X-axis at 4.4641016, the other on the new Y-axis at −0.2679492', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 418, 'round trip: X cos 30° − Y sin 30° = 4.4641016 × 0.8660254 + 0.2679492 × 0.5 = 4 — the old address returns exactly', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 434, 'the point never moved; the FRAME turned — the new address is a reading, not a relocation', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 446, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the collapse: x − y = 0 becomes Y = 0 at 45°;      */
/* the emerald line lying along the new X-axis; O (200,310), u = 56    */
/* ------------------------------------------------------------------ */
const cg205F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 200, OY = 310, u = 56
  const q = 0.7071068 // cos 45° = sin 45° = 1/√2
  parts.push(cg205Txt(380, 18, 'THE COLLAPSE — x − y = 0 READS Y = 0 IN THE 45° FRAME', 13, cg205c.ink, 'middle', '700'))
  // old axes
  parts.push(cg205Line(60, OY, 700, OY, cg205c.blue, 2.4))
  parts.push(cg205Head(704, OY, 1, 0, cg205c.blue))
  parts.push(cg205Line(OX, 372, OX, 72, cg205c.blue, 2.4))
  parts.push(cg205Head(OX, 68, 0, -1, cg205c.blue))
  parts.push(cg205Txt(694, OY + 20, 'x', 12, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(OX + 12, 84, 'y', 12, cg205c.mid, 'start', '700'))
  // new axes (dashed violet at 45°)
  parts.push(cg205Arrow(OX, OY, OX + 250 * q, OY - 250 * q, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 150 * q, OY - 150 * q, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Halo(404, 118, 'X (new)', 11.5, cg205c.violet, 'start', '700'))
  parts.push(cg205Halo(88, 196, 'Y (new)', 11.5, cg205c.violet, 'middle', '700'))
  // the line y = x drawn ON the new X-axis (emerald, heavy)
  parts.push(cg205Line(OX - 1.8 * u * q, OY + 1.8 * u * q, OX + 6.6 * u * q, OY - 6.6 * u * q, cg205c.green, 4))
  parts.push(cg205Halo(560, 108, 'y = x — now the new X-axis itself', 11.5, cg205c.green, 'middle', '700'))
  // the 45° arc
  parts.push(cg205Arc(OX, OY, 44, 0, -45, cg205c.amber, 1.8, true))
  parts.push(cg205Txt(262, 288, 'θ = 45°', 11, cg205c.amber, 'middle', '700'))
  // the witness (2, 2)
  const Px = OX + 2 * u, Py = OY - 2 * u // (312, 198)
  parts.push(cg205Dot(Px, Py, cg205c.amber, 5.5))
  parts.push(cg205Line(Px, Py, 440, 226, cg205c.light, 1.2))
  parts.push(cg205Pill(530, 232, '(2, 2) reads (2.8284271, 0.0000000)', cg205c.amber, 11))
  parts.push(cg205Halo(Px - 14, Py - 10, '(2, 2)', 11.5, cg205c.ink, 'end', '700'))
  // footnotes
  parts.push(cg205Txt(380, 400, 'substitute the forward machine: (X cos 45° − Y sin 45°) − (X sin 45° + Y cos 45°) = −√2·Y = 0 — the X-terms annihilate in pairs', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 416, 'every point of y = x now carries ordinate 0: the line has BECOME the new X-axis — the frame was chosen to lie along it', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 432, 'the pinned witness: (2, 2) reads (2.8284271, 0.0000000) — on the new axis, zero ordinate, abscissa 4/√2 = 2.8284271', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 444, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — x + y = 1 becomes X = 0.7071068 at 45°: a line     */
/* parallel to the new Y-axis; the amber drop = the origin distance;   */
/* O (240,330), u = 150                                                */
/* ------------------------------------------------------------------ */
const cg205F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 240, OY = 330, u = 150
  const q = 0.7071068
  parts.push(cg205Txt(380, 18, 'THE SECOND READING — x + y = 1 READS X = 0.7071068 IN THE 45° FRAME', 13, cg205c.ink, 'middle', '700'))
  // old axes
  parts.push(cg205Line(70, OY, 700, OY, cg205c.blue, 2.4))
  parts.push(cg205Head(704, OY, 1, 0, cg205c.blue))
  parts.push(cg205Line(OX, 440, OX, 84, cg205c.blue, 2.4))
  parts.push(cg205Head(OX, 80, 0, -1, cg205c.blue))
  parts.push(cg205Txt(694, OY + 20, 'x', 12, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(OX + 12, 94, 'y', 12, cg205c.mid, 'start', '700'))
  // new axes (dashed violet at 45°)
  parts.push(cg205Arrow(OX, OY, OX + 210 * q, OY - 210 * q, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 150 * q, OY - 150 * q, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Halo(404, 168, 'X (new)', 11.5, cg205c.violet, 'start', '700'))
  parts.push(cg205Halo(124, 214, 'Y (new)', 11.5, cg205c.violet, 'middle', '700'))
  // the line x + y = 1 through the old intercepts
  parts.push(cg205Line(150, 90, 480, 420, cg205c.green, 3.5))
  parts.push(cg205Halo(520, 404, 'x + y = 1 (slope −1)', 11.5, cg205c.green, 'middle', '700'))
  // the perpendicular drop from O along the new X direction
  const FX = OX + q * u * q, FY = OY - q * u * q // (315, 255)
  parts.push(cg205Line(OX, OY, FX, FY, cg205c.amber, 2.6))
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4.5))
  parts.push(cg205RA(FX, FY, -q, q, q, q, 9, cg205c.red))
  parts.push(cg205Pill(360, 220, 'X = 0.7071068 = 1/√2', cg205c.violet, 11))
  parts.push(cg205Txt(262, 308, '45°', 11, cg205c.amber, 'middle', '700'))
  parts.push(cg205Arc(OX, OY, 40, 0, -45, cg205c.amber, 1.8, true))
  // old intercepts
  parts.push(cg205Dot(OX + u, OY, cg205c.green, 4.5))
  parts.push(cg205Halo(OX + u + 10, OY + 18, '(1, 0)', 11, cg205c.ink, 'start', '700'))
  parts.push(cg205Dot(OX, OY - u, cg205c.green, 4.5))
  parts.push(cg205Halo(OX - 12, OY - u - 8, '(0, 1)', 11, cg205c.ink, 'end', '700'))
  // footnotes
  parts.push(cg205Txt(380, 456, 'substitute: (X cos 45° − Y sin 45°) + (X sin 45° + Y cos 45°) = √2·X = 1 — this time the Y-terms annihilate', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 472, 'the reading X = 0.7071068 says: a line parallel to the new Y-axis, sitting 0.7071068 units along the new X-axis', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 488, 'the amber drop is the perpendicular distance 1/√2 = 0.7071068 — the SAME number the old frame gave, the first invariant of Figure F6', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 500, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the intercept invariant: L in both frames, the     */
/* intercept triangle, the rotated intercepts, the 25/144 badge;       */
/* O (250,340), u = 48                                                 */
/* ------------------------------------------------------------------ */
const cg205F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 250, OY = 340, u = 48
  const c = 0.8660254, s = 0.5
  parts.push(cg205Txt(380, 18, 'THE INTERCEPT INVARIANT — 1/a² + 1/b² READS 25/144 IN BOTH FRAMES', 13, cg205c.ink, 'middle', '700'))
  // old axes
  parts.push(cg205Line(70, OY, 720, OY, cg205c.blue, 2.4))
  parts.push(cg205Head(724, OY, 1, 0, cg205c.blue))
  parts.push(cg205Line(OX, 396, OX, 76, cg205c.blue, 2.4))
  parts.push(cg205Head(OX, 72, 0, -1, cg205c.blue))
  parts.push(cg205Txt(714, OY + 20, 'x', 12, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(OX + 12, 88, 'y', 12, cg205c.mid, 'start', '700'))
  // new axes (dashed violet at 30°)
  parts.push(cg205Arrow(OX, OY, OX + 300 * c, OY - 300 * s, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 150 * s, OY - 150 * c, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Halo(536, 180, 'X (new)', 11.5, cg205c.violet, 'start', '700'))
  parts.push(cg205Halo(90, 76, 'Y (new)', 11.5, cg205c.violet, 'middle', '700'))
  // the intercept triangle (old frame)
  parts.push(cg205Poly([[OX, OY], [OX + 4 * u, OY], [OX, OY - 3 * u]], cg205c.panel, 0.4, cg205c.light, 1.4))
  // the spine line L
  parts.push(cg205Line(480.4, 368.8, 96.4, 80.8, cg205c.green, 3.2))
  parts.push(cg205Halo(494, 374, 'L: 3x + 4y = 12', 11.5, cg205c.green, 'start', '700'))
  // old intercepts
  parts.push(cg205Dot(OX + 4 * u, OY, cg205c.green, 4.5))
  parts.push(cg205Halo(OX + 4 * u + 10, OY - 10, 'a = 4', 11, cg205c.ink, 'start', '700'))
  parts.push(cg205Dot(OX, OY - 3 * u, cg205c.green, 4.5))
  parts.push(cg205Halo(OX - 12, OY - 3 * u - 8, 'b = 3', 11, cg205c.ink, 'end', '700'))
  // rotated intercepts on the new axes
  const FX = OX + 2.6097871 * u * c, FY = OY - 2.6097871 * u * s // (358.5, 277.4)
  const GX = OX - 6.1096635 * u * s, GY = OY - 6.1096635 * u * c // (103.4, 86.0)
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4.5))
  parts.push(cg205Halo(FX + 12, FY + 18, 'A′ = 2.6097871', 11, cg205c.violet, 'start', '700'))
  parts.push(cg205Dot(GX, GY, cg205c.violet, 4.5))
  parts.push(cg205Halo(GX + 14, GY - 4, 'B′ = 6.1096635', 11, cg205c.violet, 'start', '700'))
  // the invariant badge
  parts.push(cg205Badge(322, 272, '25/144', cg205c.green))
  parts.push(cg205Arc(OX, OY, 40, 0, -30, cg205c.amber, 1.8, true))
  parts.push(cg205Txt(304, 320, '30°', 11, cg205c.amber, 'middle', '700'))
  // footnotes
  parts.push(cg205Txt(380, 420, 'old frame: 1/4² + 1/3² = 1/16 + 1/9 = 25/144 = 0.1736111 — the pinned reading of the spine line', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 436, 'new frame: 1/2.6097871² + 1/6.1096635² = (4.5980762² + 1.9641016²)/144 = 25.0000000/144 = 25/144 again', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 452, 'the intercepts MOVED (4 → 2.6097871, 3 → 6.1096635); their reciprocal squares did not — Equation (2.28)', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 464, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the origin-distance invariance: the same 12/5      */
/* drop in the old frame and the 30° frame (two panels)                */
/* ------------------------------------------------------------------ */
const cg205F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const c = 0.8660254, s = 0.5
  parts.push(cg205Txt(380, 18, 'THE ORIGIN DISTANCE DOES NOT MOVE — d(O, L) = 12/5 = 2.4 IN EVERY ROTATED FRAME', 13, cg205c.ink, 'middle', '700'))
  // panels
  parts.push(cg205Rect(30, 56, 330, 272, cg205c.panel, 0.25, cg205c.light, 1.4))
  parts.push(cg205Rect(400, 56, 330, 272, cg205c.panel, 0.25, cg205c.light, 1.4))
  parts.push(cg205Txt(195, 76, 'OLD FRAME — O READS 2.4', 11.5, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(565, 76, 'NEW FRAME (TURNED 30°) — O READS 2.4', 11.5, cg205c.mid, 'middle', '700'))
  // left panel: O (150,240), u = 40
  const L1x = 90, L1y = 75, L2x = 342, L2y = 264
  const FOx = 150, FOy = 240, FFx = 207.6, FFy = 163.2
  parts.push(cg205Line(70, FOy, 350, FOy, cg205c.blue, 2))
  parts.push(cg205Line(FOx, 320, FOx, 100, cg205c.blue, 2))
  parts.push(cg205Line(L1x, L1y, L2x, L2y, cg205c.green, 3))
  parts.push(cg205Dot(310, FOy, cg205c.green, 3.5))
  parts.push(cg205Dot(FOx, 120, cg205c.green, 3.5))
  parts.push(cg205Line(FOx, FOy, FFx, FFy, cg205c.amber, 2.6))
  parts.push(cg205Dot(FFx, FFy, cg205c.violet, 4))
  parts.push(cg205RA(FFx, FFy, -0.6, 0.8, 0.8, 0.6, 8, cg205c.red))
  parts.push(cg205Txt(FOx - 12, FOy + 16, 'O', 11.5, cg205c.ink, 'end', '700'))
  parts.push(cg205Txt(322, 250, 'L', 11.5, cg205c.green, 'start', '700'))
  parts.push(cg205Halo(238, 148, 'd = 12/5 = 2.4', 11, cg205c.amber, 'start', '700'))
  // right panel: O (520,240), u = 40
  const R1x = 460, R1y = 75, R2x = 712, R2y = 264
  const GOx = 520, GOy = 240, GFx = 577.6, GFy = 163.2
  parts.push(cg205Line(440, GOy, 720, GOy, cg205c.blue, 2))
  parts.push(cg205Line(GOx, 320, GOx, 100, cg205c.blue, 2))
  parts.push(cg205Arrow(GOx, GOy, GOx + 120 * c, GOy - 120 * s, cg205c.violet, 1.8, '6 4'))
  parts.push(cg205Arrow(GOx, GOy, GOx - 90 * s, GOy - 90 * c, cg205c.violet, 1.8, '6 4'))
  parts.push(cg205Line(R1x, R1y, R2x, R2y, cg205c.green, 3))
  parts.push(cg205Line(GOx, GOy, GFx, GFy, cg205c.amber, 2.6))
  parts.push(cg205Dot(GFx, GFy, cg205c.violet, 4))
  parts.push(cg205RA(GFx, GFy, -0.6, 0.8, 0.8, 0.6, 8, cg205c.red))
  parts.push(cg205Txt(GOx - 12, GOy + 16, 'O', 11.5, cg205c.ink, 'end', '700'))
  parts.push(cg205Txt(694, 250, 'L', 11.5, cg205c.green, 'start', '700'))
  parts.push(cg205Halo(608, 148, 'd = 12/5 = 2.4', 11, cg205c.amber, 'start', '700'))
  parts.push(cg205Txt(640, 118, 'frame turned 30°', 10.5, cg205c.violet, 'middle', '700'))
  // footnotes
  parts.push(cg205Txt(380, 348, 'rotation is an ISOMETRY: the perpendicular drop from O to L is one and the same segment in both panels — only the dashed frame around it has turned', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 364, 'the algebra guarantees it: A² + B² = a² + b² = 25 (Equation (2.26)), so |c|/√(A² + B²) = 12/5 = 2.4000000 survives every θ', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 376, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the invariant census: what survives vs what        */
/* changes, two columns of pills                                       */
/* ------------------------------------------------------------------ */
const cg205F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(cg205Txt(380, 18, 'THE INVARIANT CENSUS — WHAT A ROTATION OF AXES CANNOT TOUCH, AND WHAT IT RE-PRICES', 13, cg205c.ink, 'middle', '700'))
  // panels
  parts.push(cg205Rect(40, 56, 320, 296, cg205c.panel, 0.3, cg205c.green, 2.4))
  parts.push(cg205Rect(400, 56, 320, 296, cg205c.panel, 0.3, cg205c.violet, 2.4))
  parts.push(cg205Txt(200, 84, 'WHAT SURVIVES — INVARIANTS', 11.5, cg205c.green, 'middle', '700'))
  parts.push(cg205Txt(560, 84, 'WHAT CHANGES — FRAME-BOUND', 11.5, cg205c.violet, 'middle', '700'))
  // left column pills
  const L: string[] = [
    'distances between points',
    'the angle between two lines',
    'parallelism and perpendicularity',
    'the degree of the equation',
    'the origin distance p',
    'the sum 1/a² + 1/b²',
  ]
  L.forEach((s, i) => parts.push(cg205Pill(200, 122 + i * 40, s, cg205c.green, 10.5)))
  // right column pills
  const R: string[] = [
    'the slope of a line',
    'the intercepts a and b',
    'the coefficients a, b, c',
    'the addresses (x, y) of points',
    'which axis a line hugs',
    'the equation\u2019s written form',
  ]
  R.forEach((s, i) => parts.push(cg205Pill(560, 122 + i * 40, s, cg205c.violet, 10.5)))
  // the sorting arrow between panels
  parts.push(cg205Arrow(366, 204, 394, 204, cg205c.amber, 2.2, '', true))
  // footnotes
  parts.push(cg205Txt(380, 374, 'the census is the isometry theorem wearing a list: rotation preserves the dot product, so every dot-product quantity — length, angle, rightness — survives', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 390, 'slopes and intercepts are ADDRESS readings: they belong to the frame, not to the line — one line, six equations, one geometry (the 2.1 lesson, now with its reason)', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 406, 'the degree survives because the substitution is linear: a FIRST-degree equation can never grow an XY term under a rotation of axes — the conic ground is named, not taught', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — THE CHAPTER SYNTHESIS MAP: five stations 2.1→2.5,  */
/* the spine line with its five readings, the handoff to ch. 3         */
/* ------------------------------------------------------------------ */
const cg205F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(cg205Txt(380, 18, 'THE CHAPTER SYNTHESIS MAP — FIVE LESSONS, ONE LINE, ONE HANDOFF', 13, cg205c.ink, 'middle', '700'))
  // the five stations (flow 2.1 → 2.5)
  const SX = [100, 240, 380, 520, 660]
  const rings = [cg205c.blue, cg205c.green, cg205c.violet, cg205c.amber, cg205c.red]
  const caps: string[][] = [
    ['Slope and the Forms', 'of a Line\u2019s Equation'],
    ['Angles, Distances', 'and Concurrency'],
    ['The Family', 'of Lines'],
    ['Shifting the Axes', 'to the Origin'],
    ['Rotation and', 'the Invariants'],
  ]
  SX.forEach((x, i) => {
    if (i < 4) parts.push(cg205Arrow(x + 24, 78, SX[i + 1] - 24, 78, cg205c.amber, 2.2))
    parts.push(`<circle cx="${x}" cy="78" r="21" fill="${cg205c.white}" stroke="${rings[i]}" stroke-width="3"/>`)
    parts.push(`<text x="${x}" y="83" font-family="${cg205f}" font-size="12" fill="${cg205c.ink}" text-anchor="middle" font-weight="700">2.${i + 1}</text>`)
    parts.push(cg205Halo(x, 120, caps[i][0], 10.5, cg205c.ink, 'middle', '700'))
    parts.push(cg205Halo(x, 134, caps[i][1], 10.5, cg205c.sub, 'middle', '600'))
  })
  // the spine panel with the true-slope line
  parts.push(cg205Rect(40, 160, 680, 200, cg205c.panel, 0.35, cg205c.light, 1.4))
  parts.push(cg205Txt(120, 182, 'THE SPINE LINE', 11, cg205c.mid, 'middle', '700'))
  parts.push(cg205Line(80, 320, 310, 320, cg205c.blue, 2))
  parts.push(cg205Line(120, 345, 120, 200, cg205c.blue, 2))
  parts.push(cg205Dot(120, 320, cg205c.ink, 3.5))
  parts.push(cg205Txt(110, 334, 'O', 11, cg205c.ink, 'end', '700'))
  parts.push(cg205Line(300.2, 353.2, 72.4, 182.3, cg205c.green, 3))
  parts.push(cg205Halo(290, 196, 'L: 3x + 4y = 12', 11.5, cg205c.green, 'start', '700'))
  // five readings, each tied to a point on L
  const rows: Array<{ y: number; c: string; t: string }> = [
    { y: 195, c: cg205c.blue, t: '2.1 — six forms: slope −3/4, intercepts (4, 0), (0, 3)' },
    { y: 227, c: cg205c.green, t: '2.2 — d((1, 2), L) = 1/5; foot (1.12, 2.16)' },
    { y: 259, c: cg205c.violet, t: '2.3 — pencil through I(3/5, 8/5) = L ∩ L₂' },
    { y: 291, c: cg205c.amber, t: '2.4 — origin (2, 3): L reads 3X + 4Y + 6 = 0' },
    { y: 323, c: cg205c.red, t: '2.5 — turn 30°: 1/a² + 1/b² stays 25/144' },
  ]
  rows.forEach((r) => {
    const lx = 72.4 + (r.y - 4 - 182.3) / 0.75
    parts.push(cg205Line(lx, r.y - 4, 328, r.y - 4, cg205c.light, 1.1))
    parts.push(cg205Dot(334, r.y - 4, r.c, 4))
    parts.push(cg205Halo(344, r.y, r.t, 10.5, cg205c.ink, 'start', '600'))
  })
  // the handoff
  parts.push(cg205Arrow(660, 102, 574, 382, cg205c.amber, 2, '6 4'))
  parts.push(cg205Pill(430, 402, 'NEXT — ch. 3: Pair of Straight Lines (two lines in one equation)', cg205c.red, 11))
  parts.push(cg205Pill(430, 436, 'then the conic chapters — where rotations earn their keep', cg205c.violet, 11))
  return cg205Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the (−2, 5) re-address at 30° (exercise L2-1)  */
/* O (230,330), u = 44                                                 */
/* ------------------------------------------------------------------ */
const cg205S1 = (): string => {
  const parts: string[] = []
  const OX = 230, OY = 330, u = 44
  const c = 0.8660254, s = 0.5
  parts.push(cg205Line(50, OY, 700, OY, cg205c.blue, 2.2))
  parts.push(cg205Line(OX, 390, OX, 70, cg205c.blue, 2.2))
  parts.push(cg205Arrow(OX, OY, OX + 320 * c, OY - 320 * s, cg205c.violet, 2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 160 * s, OY - 160 * c, cg205c.violet, 2, '7 5'))
  parts.push(cg205Halo(520, 162, 'X (new)', 11, cg205c.violet, 'middle', '700'))
  parts.push(cg205Halo(146, 186, 'Y (new)', 11, cg205c.violet, 'middle', '700'))
  const Px = OX - 2 * u, Py = OY - 5 * u // (142, 110)
  const FX = OX + 0.7679492 * u * c, FY = OY - 0.7679492 * u * s // (259.3, 313.1)
  const GX = OX - 5.3301270 * u * s, GY = OY - 5.3301270 * u * c // (112.7, 127.0)
  parts.push(cg205Line(Px, Py, FX, FY, cg205c.amber, 1.8, '5 4'))
  parts.push(cg205Line(Px, Py, GX, GY, cg205c.amber, 1.8, '5 4'))
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4))
  parts.push(cg205Dot(GX, GY, cg205c.violet, 4))
  parts.push(cg205Dot(Px, Py, cg205c.ink, 5))
  parts.push(cg205Halo(Px - 10, Py - 10, 'P (−2, 5)', 11, cg205c.ink, 'end', '700'))
  parts.push(cg205Pill(430, 110, 'reads (0.7679492, 5.3301270)', cg205c.amber, 10.5))
  parts.push(cg205Arc(OX, OY, 36, 0, -30, cg205c.amber, 1.6, true))
  parts.push(cg205Txt(280, 302, '30°', 10.5, cg205c.amber, 'middle', '700'))
  parts.push(cg205Txt(375, 366, 'X = −2 × 0.8660254 + 5 × 0.5 = 0.7679492;  Y = 2 × 0.5 + 5 × 0.8660254 = 5.3301270 — the inverse machine at 30°', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(375, 382, 'round trip: 0.7679492 × 0.8660254 − 5.3301270 × 0.5 = 0.6650635 − 2.6650635 = −2; the y-coordinate returns 5', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 394, 'The point (−2, 5) re-addressed in the 30 degree frame', 'Blue old axes and dashed violet new axes at 30 degrees. The point P (−2, 5) projects parallel to the new axes onto the new X-axis at 0.7679492 and the new Y-axis at 5.3301270; a pill carries the reading and footnotes replay the machine and the round trip.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the tan θ = 4/3 frame: L reads X = 12/5        */
/* (exercise L3-3); O (170,320), u = 52                                */
/* ------------------------------------------------------------------ */
const cg205S2 = (): string => {
  const parts: string[] = []
  const OX = 170, OY = 320, u = 52
  parts.push(cg205Line(40, OY, 700, OY, cg205c.blue, 2.2))
  parts.push(cg205Line(OX, 386, OX, 70, cg205c.blue, 2.2))
  parts.push(cg205Arrow(OX, OY, OX + 240 * 0.6, OY - 240 * 0.8, cg205c.violet, 2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 160 * 0.8, OY - 160 * 0.6, cg205c.violet, 2, '7 5'))
  parts.push(cg205Halo(330, 122, 'X (new, along the normal)', 11, cg205c.violet, 'middle', '700'))
  parts.push(cg205Halo(64, 212, 'Y (new)', 11, cg205c.violet, 'middle', '700'))
  parts.push(cg205Line(430, 359, 97.2, 109.4, cg205c.green, 3))
  parts.push(cg205Halo(452, 348, 'L: 3x + 4y = 12', 11, cg205c.green, 'start', '700'))
  const FX = OX + 1.44 * u, FY = OY - 1.92 * u // (244.9, 220.2)
  parts.push(cg205Line(OX, OY, FX, FY, cg205c.amber, 2.4))
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4))
  parts.push(cg205RA(FX, FY, -0.6, 0.8, 0.8, 0.6, 8, cg205c.red))
  parts.push(cg205Dot(OX + 4 * u, OY, cg205c.green, 4))
  parts.push(cg205Halo(OX + 4 * u + 8, OY - 10, '(4, 0)', 10.5, cg205c.ink, 'start', '700'))
  parts.push(cg205Dot(OX, OY - 3 * u, cg205c.green, 4))
  parts.push(cg205Halo(OX - 10, OY - 3 * u - 8, '(0, 3)', 10.5, cg205c.ink, 'end', '700'))
  parts.push(cg205Pill(360, 172, 'X = 12/5 = 2.4 (B = 0)', cg205c.violet, 10.5))
  parts.push(cg205Txt(380, 386, 'tan θ = 4/3 → sin θ = 4/5, cos θ = 3/5:  A = 3 × 3/5 + 4 × 4/5 = 5,  B = −3 × 4/5 + 4 × 3/5 = 0 — the Y-term dies', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 402, 'the line reads 5X = 12, that is X = 12/5 = 2.4 — the perpendicular reading, and 2.4 is exactly the origin distance', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 414, 'The frame with tan theta = 4/3 reads the spine line as X = 12/5 = 2.4', 'Blue old axes; dashed violet new axes tilted so the new X-axis points along the normal of L. The emerald spine line cuts the old axes at (4, 0) and (0, 3); an amber drop from the origin along the new X-direction meets it with a red right angle at X = 2.4; a pill names the reading and footnotes carry the coefficient arithmetic.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — x + 2y = 4 at 45°: rotated intercepts and the  */
/* 5/16 badge (exercise L4-1); O (230,330), u = 44                     */
/* ------------------------------------------------------------------ */
const cg205S3 = (): string => {
  const parts: string[] = []
  const OX = 230, OY = 330, u = 44
  const q = 0.7071068
  parts.push(cg205Line(50, OY, 700, OY, cg205c.blue, 2.2))
  parts.push(cg205Line(OX, 386, OX, 80, cg205c.blue, 2.2))
  parts.push(cg205Arrow(OX, OY, OX + 220 * q, OY - 220 * q, cg205c.violet, 2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 150 * q, OY - 150 * q, cg205c.violet, 2, '7 5'))
  parts.push(cg205Halo(400, 158, 'X (new)', 11, cg205c.violet, 'middle', '700'))
  parts.push(cg205Halo(118, 216, 'Y (new)', 11, cg205c.violet, 'middle', '700'))
  parts.push(cg205Line(458.8, 356.4, 172.8, 213.4, cg205c.green, 3))
  parts.push(cg205Halo(480, 344, 'x + 2y = 4', 11, cg205c.green, 'start', '700'))
  parts.push(cg205Dot(OX + 4 * u, OY, cg205c.green, 4))
  parts.push(cg205Halo(OX + 4 * u + 8, OY - 10, '(4, 0)', 10.5, cg205c.ink, 'start', '700'))
  parts.push(cg205Dot(OX, OY - 2 * u, cg205c.green, 4))
  parts.push(cg205Halo(OX - 10, OY - 2 * u - 8, '(0, 2)', 10.5, cg205c.ink, 'end', '700'))
  const FX = OX + 1.8856181 * u * q, FY = OY - 1.8856181 * u * q // (288.7, 271.3)
  const GX = OX - 5.6568542 * u * q, GY = OY - 5.6568542 * u * q // (53.9, 153.9)
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4))
  parts.push(cg205Halo(FX + 10, FY + 16, 'A′ = 4√2/3 = 1.8856181', 10.5, cg205c.violet, 'start', '700'))
  parts.push(cg205Dot(GX, GY, cg205c.violet, 4))
  parts.push(cg205Halo(GX + 12, GY - 2, 'B′ = 4√2 = 5.6568542', 10.5, cg205c.violet, 'start', '700'))
  parts.push(cg205Badge(340, 210, '5/16', cg205c.green))
  parts.push(cg205Arc(OX, OY, 36, 0, -45, cg205c.amber, 1.6, true))
  parts.push(cg205Txt(278, 302, '45°', 10.5, cg205c.amber, 'middle', '700'))
  parts.push(cg205Txt(380, 386, 'old: 1/16 + 1/4 = 5/16 = 0.3125;  new: 9/32 + 1/32 = 10/32 = 5/16 — the invariant on the rotated intercepts', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 402, 'A′ = 4/(cos 45° + 2 sin 45°) = 4√2/3 = 1.8856181;  B′ = 4/(−sin 45° + 2 cos 45°) = 4√2 = 5.6568542', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 414, 'The line x + 2y = 4 at 45 degrees: rotated intercepts 4√2/3 and 4√2, invariant 5/16', 'Blue old axes and dashed violet new axes at 45 degrees. The emerald line cuts the old axes at (4, 0) and (0, 2) and the new axes at A-prime = 1.8856181 and B-prime = 5.6568542, each foot marked violet; a green badge reads 5/16 and footnotes verify the invariant in both frames.', parts)
}

/* -- APPEND FIGURE CONSTS ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */
export const lessonCg205: Lesson = {
  id: 'cg-rotation-of-axes-and-the-invariants',
  number: '2.5',
  title: 'Rotation of Axes and the Invariants',
  concepts: ['rotation of axes', 'orthogonal transformation', 'old and new coordinates under rotation', 'the intercept invariant', 'invariants under rotation', 'the chapter synthesis'],
  objectives: [
    'Operate the rotation machine in both directions: derive x = X cos θ − Y sin θ and y = X sin θ + Y cos θ from the unit-basis projection picture, run the inverse X = x cos θ + y sin θ and Y = −x sin θ + y cos θ, and certify the machine on the pinned witness (4, 2) → (4.4641016, −0.2679492) at 30° with its exact round trip',
    'Substitute the machine into first-degree equations and read what comes back: watch x − y = 0 collapse onto the new X-axis (Y = 0) at 45°, watch x + y = 1 become the vertical line X = 0.7071068, and carry out the general substitution a(X cos θ − Y sin θ) + b(X sin θ + Y cos θ) + c = 0 with its new coefficients',
    'Prove and use the intercept invariant: derive 1/a² + 1/b² = 1/p² from the normal form of x/a + y/b = 1, compute the rotated intercepts 2.6097871 and 6.1096635 of the spine line L at 30°, and confirm 1/a² + 1/b² = 25/144 in both frames',
    'Run the invariant census: prove A² + B² = a² + b² for the transformed coefficients and conclude the origin distance 12/5 survives every turn; classify what else survives (distances, angles, degree, parallelism, perpendicularity) and what honestly does not (slopes, intercepts, addresses, coefficients)',
    'Assemble the chapter synthesis: read the spine line L = 3x + 4y − 12 = 0 through all five lessons — forms, distances and concurrency, family, shift, rotation — and carry the JEE workhorse register: choosing θ to kill a coefficient, reading invariants as exam shortcuts, and the handoff to Pair of Straight Lines',
    'Name the boundary of the method honestly: a rotation of axes never breeds cross-terms in a first-degree equation, while the same substitution on second-degree equations is precisely the ground of the conic chapters — named here, taught there',
  ],
  prerequisites: ['cg-shifting-the-axes-to-the-origin', 'cg-polar-coordinates'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* OPENING — the second rigid move, and the question it forces     */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 2.4 moved the frame sideways: the origin was carried to a new point and the axes stayed parallel, and the whole plane was re-addressed at once — with every distance, slope and angle refusing to change. This lesson performs the second rigid move, the one translation cannot do: a ROTATION of the axes about the same origin. The frame turns through an angle θ, both axes spinning together like a single rigid body, and every address in the plane changes — yet the line, the triangle, the circle being read have not moved by a hair. Together the two moves are the rigid moves of the plane: shift the origin, turn the axes, and you can stand the frame anywhere and at any tilt while the geometry sits still. That fact closes the chapter with its sharpest question: if the addresses all change, WHAT survives the turn? The answer — a short census of quantities that no rotation can touch — is the deepest idea this chapter owns, and it is the doorway through which the conic chapters will one day walk. The spine line L: 3x + 4y − 12 = 0, which five lessons have read six ways, gets its final reading here.',
    },

    /* -------------------------------------------------------------- */
    /* (i) THE ROTATION MACHINE                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Rotation Machine' },
    {
      kind: 'para',
      text: 'Fix the old frame X′OX, Y′OY — the same old friends since 1.1 — and turn both axes counterclockwise about the origin O through an angle θ. The old x-axis tilts up; the old y-axis tilts left with it; the origin stays put. Every point P of the plane now carries two honest addresses at once: the OLD pair (x, y), read by dropping perpendiculars to the old axes, and the NEW pair (X, Y), read by dropping perpendiculars to the new axes. The rotation of axes is a dictionary between the two readings — nothing moves, everything is renamed. The dictionary must be exact, so it is derived, not guessed: the projection picture of Figure F1 hands it over in four lines, exactly as the translation machine was handed over in 2.4.',
    },
    {
      kind: 'para',
      text: 'The derivation rests on one reading: the new axes themselves are vectors in the old frame. The new X-axis points in the old direction that makes angle θ with the old x-axis, so its unit vector is (cos θ, sin θ); the new Y-axis is the same quarter-turn to the left, unit vector (−sin θ, cos θ). A point whose new address is (X, Y) sits X unit-steps along the first basis vector and Y unit-steps along the second. Adding the two old-frame contributions, component by component, is the whole machine — the same move that built OM and MP in 1.1, run on a tilted ruler.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — rotation of axes',
      text: 'A rotation of axes through an angle θ is said to be performed on a rectangular frame when both axes are turned in the same plane about the SAME origin O, through the SAME angle θ, counterclockwise as positive, with the unit and the perpendicularity of the frame left untouched. A point P is then said to have OLD coordinates (x, y) and NEW coordinates (X, Y) related by $x = X\\cos\\theta - Y\\sin\\theta, \\; y = X\\sin\\theta + Y\\cos\\theta$ (the forward machine, Equation (2.23)) and $X = x\\cos\\theta + y\\sin\\theta, \\; Y = -x\\sin\\theta + y\\cos\\theta$ (the inverse, Equation (2.24)). Thus the rotation is an ORTHOGONAL TRANSFORMATION: a change of orthonormal basis with the origin fixed — the dictionary is exact in both directions, and it loses nothing.',
    },
    {
      kind: 'derivation',
      title: 'The rotation machine, both directions, from the projection picture',
      statement: 'Claim: for a rotation of axes through θ, old and new coordinates satisfy Equations (2.23) and (2.24) — and each machine undoes the other exactly.',
      steps: [
        {
          label: 'Draw the new basis in old coordinates',
          explanation: 'The new X-axis is the old ray at angle θ, so its unit vector is (cos θ, sin θ); the new Y-axis, a quarter-turn ahead, is (−sin θ, cos θ). The two vectors are perpendicular unit vectors — an orthonormal pair, the tilted ruler the new readings will use.',
          formula: '\\mathbf{e}_X = (\\cos\\theta, \\; \\sin\\theta), \\qquad \\mathbf{e}_Y = (-\\sin\\theta, \\; \\cos\\theta)',
        },
        {
          label: 'Re-express the position vector',
          explanation: 'A point P with new address (X, Y) is reached from O by walking X steps along the new X-basis and Y steps along the new Y-basis. The same walk, written in the old basis, must land on the same point — that is the whole content of a change of address.',
          formula: 'x\\,\\mathbf{i} + y\\,\\mathbf{j} \\;=\\; X\\,\\mathbf{e}_X + Y\\,\\mathbf{e}_Y',
        },
        {
          label: 'Collect the components',
          explanation: 'Expanding the right side and matching the i-component and the j-component separately gives the forward machine — the old coordinates as mixtures of the new ones, cosines on the matching terms, sines crossed.',
          formula: 'x = X\\cos\\theta - Y\\sin\\theta, \\qquad y = X\\sin\\theta + Y\\cos\\theta',
        },
        {
          label: 'Invert by turning the frame back',
          explanation: 'The inverse dictionary is the same machine with the frame turned through −θ: swap θ for −θ, so cos θ stays and sin θ flips sign — or, identically, solve the two linear equations of (2.23) for X and Y. Both routes give the inverse in one line each.',
          formula: 'X = x\\cos\\theta + y\\sin\\theta, \\qquad Y = -x\\sin\\theta + y\\cos\\theta',
        },
        {
          label: 'Verify the round trip',
          explanation: 'Substituting (2.24) into (2.23), the cross-terms cancel by cos²θ + sin²θ = 1: the machines compose to the identity. The dictionary round-trips with no residue — which is exactly why invariants can be hunted in either frame at will.',
          formula: 'X\\cos^{2}\\theta + X\\sin^{2}\\theta = X, \\qquad Y\\sin^{2}\\theta + Y\\cos^{2}\\theta = Y',
        },
      ],
      result: 'The rotation of axes is one orthogonal machine read in both directions — Equations (2.23) and (2.24) — each the other run at −θ, and their composition the identity.',
    },
    {
      kind: 'equation',
      latex: 'x = X\\cos\\theta - Y\\sin\\theta, \\qquad y = X\\sin\\theta + Y\\cos\\theta \\tag{2.23}',
      note: 'The FORWARD machine: the old address (x, y) as a mixture of the new address (X, Y). Read it right-to-left to re-address: given (X, Y) in the turned frame, Equation (2.23) hands back the old (x, y). The cosine multiplies the coordinate read along the axis it agrees with; the sine carries the crossing.',
    },
    {
      kind: 'equation',
      latex: 'X = x\\cos\\theta + y\\sin\\theta, \\qquad Y = -x\\sin\\theta + y\\cos\\theta \\tag{2.24}',
      note: 'The INVERSE machine: the new address (X, Y) read directly from the old (x, y) — the projections of the point onto the two NEW axes. This is the working direction for re-addressing a known old point, and the direction Figure F2 draws.',
    },
    {
      kind: 'figure',
      caption: 'The rotation frame, true to scale: the solid blue axes are the old frame X′OX, Y′OY of lessons 1.1 through 2.4; the dashed violet axes are the new frame, the same origin turned 30° counterclockwise, the amber arc marking θ. The pinned witness P(4, 2) sits untouched while both frames claim it. The lesson\u2019s first discipline: a rotation of axes moves the FRAME, never the points — every re-addressing in this chapter is a renaming, and the θ arc is measured from the old x-axis to the new X-axis about the shared origin.',
      svg: cg205F1(
        'The rotation frame: old axes solid, new axes dashed at 30 degrees, the angle arc theta at the shared origin, and the witness point P(4, 2)',
        'A solid blue horizontal x-axis and vertical y-axis meet at the origin O. Dashed violet arrows leave O at 30 degrees and at 120 degrees, labelled X new and Y new, with an amber arc between the old x-axis and the new X-axis labelled theta = 30 degrees. An amber point labelled P (4, 2) sits in the first quadrant, claimed by both frames.',
      ),
    },

    {
      kind: 'example',
      title: 'Illustration 1 — the pinned witness: (4, 2) re-addressed at 30°, with the round trip',
      steps: [
        'Read the inverse machine (Equation (2.24)), because the old address is known and the new frame is asked for: X = x cos θ + y sin θ, Y = −x sin θ + y cos θ.',
        'Take cos 30° = 0.8660254 and sin 30° = 0.5, and substitute (x, y) = (4, 2): X = 4 × 0.8660254 + 2 × 0.5 = 3.4641016 + 1 = 4.4641016.',
        'Now the ordinate: Y = −4 × 0.5 + 2 × 0.8660254 = −2 + 1.7320508 = −0.2679492.',
        'So P(4, 2) reads (4.4641016, −0.2679492) in the 30° frame — far along the new X-axis, a hair BELOW it: the frame tilted up and away, leaving the point just under the new axis.',
        'Check the round trip with the forward machine: x = X cos θ − Y sin θ = 4.4641016 × 0.8660254 − (−0.2679492) × 0.5 = 3.8660254 + 0.1339746 = 4.',
        'And y = X sin θ + Y cos θ = 4.4641016 × 0.5 + (−0.2679492) × 0.8660254 = 2.2320508 − 0.2320508 = 2 — both old coordinates return exactly, the dictionary closing on itself.',
      ],
      answer: '(4, 2) → (4.4641016, −0.2679492); the round trip returns (4, 2) exactly — Equations (2.23) and (2.24) are inverse machines.',
    },
    {
      kind: 'figure',
      caption: 'The re-address panel, true to scale: the dashed amber projections run from P PARALLEL to the new axes — one lands on the new X-axis at 4.4641016, the other on the new Y-axis at −0.2679492. The faint grey drops to the OLD axes read 4 and 2 and are kept only for comparison: the old address and the new address are two honest certificates for one unmoved point. The pill carries both readings, and the footnote line replays the round trip that certifies the machine.',
      svg: cg205F2(
        'Re-addressing P(4, 2) in the 30 degree frame: projections parallel to the new axes land at 4.4641016 and minus 0.2679492',
        'Blue solid old axes and dashed violet new axes at 30 degrees share the origin. The point P(4, 2) drops faint grey lines to the old axes and dashed amber lines parallel to the new axes, landing at X = 4.4641016 on the new X-axis and Y = minus 0.2679492 on the new Y-axis, each foot marked. A pill states the old and new addresses, and notes below replay the round trip.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the machine at speed: (1, 1) re-addressed at 45°',
      steps: [
        'Take (x, y) = (1, 1) and θ = 45°, where cos 45° = sin 45° = 1/√2 = 0.7071068.',
        'Run the inverse machine: X = 1 × 0.7071068 + 1 × 0.7071068 = 1.4142136, and Y = −1 × 0.7071068 + 1 × 0.7071068 = 0.',
        'So (1, 1) reads (1.4142136, 0) — the ordinate has vanished: the point sits exactly ON the new X-axis.',
        'Read why: the point (1, 1) lies on the line y = x, which makes 45° with the old x-axis — precisely the tilt of the new frame — so the new X-axis runs straight through it.',
        'The distance audit: the old origin distance was √(1² + 1²) = 1.4142136, and the new origin distance is √(1.4142136² + 0²) = 1.4142136 — the frame turned, the radius to the point did not.',
      ],
      answer: '(1, 1) → (1.4142136, 0): a 45° frame swallows the diagonal y = x whole — the first whisper of the collapse phenomenon of section (ii).',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The direction trap — axes turn, points stay',
      text: 'The commonest error of the whole topic is running the machines with the angle\u2019s sign backwards. A rotation of AXES through +30° re-addresses the old unit point (1, 0) as X = 0.8660254, Y = −0.5: the new ordinate is NEGATIVE, because the frame tilted UP and away from the point sitting on the old x-axis. A rotation of POINTS through +30° would instead carry (1, 0) to (0.8660254, +0.5). The two pictures are opposite turns of one machine — axes by θ acts on coordinates like points by −θ — and mixing them flips every Y. The guard is cheap: after any re-addressing, ask whether a point on the OLD x-axis should end up just below the NEW X-axis (yes, for a positive turn — Figure F2 shows it), and test one such point before trusting the run.',
    },

    /* -------------------------------------------------------------- */
    /* (ii) LINES UNDER ROTATION                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Lines Under Rotation' },
    {
      kind: 'para',
      text: 'A line is its equation, and its equation is a census of addresses — so when every address changes, the equation changes with it. The procedure is exactly the one 2.4 used for translation, with the rotation machine in place of the shift: wherever x appears in the old equation, write $x = X\\cos\\theta - Y\\sin\\theta$; wherever y appears, write $y = X\\sin\\theta + Y\\cos\\theta$; collect the X-terms, the Y-terms and the constant; the result is the same geometric line described in the new frame. Two worked witnesses show what can come back: sometimes the line collapses onto a new axis (Y = 0), sometimes it stands perpendicular to a new axis (X = a constant) — and the choice of θ is what decides which reading a line will give.',
    },
    {
      kind: 'equation',
      latex: 'a(X\\cos\\theta - Y\\sin\\theta) + b(X\\sin\\theta + Y\\cos\\theta) + c \\;=\\; (a\\cos\\theta + b\\sin\\theta)\\,X + (-a\\sin\\theta + b\\cos\\theta)\\,Y + c \\;=\\; 0 \\tag{2.25}',
      note: 'The general first-degree substitution: ax + by + c = 0, read in a frame rotated by θ, becomes A·X + B·Y + c = 0 with new coefficients A = a cos θ + b sin θ, B = −a sin θ + b cos θ, and the constant c unchanged. The new coefficients are the old ones run through the same rotation machine — and the constant never moves under a rotation of AXES (only a shift of origin can touch it, as 2.4 showed).',
    },
    {
      kind: 'para',
      text: 'Equation (2.25) carries the whole first-degree theory in one line: the X-coefficient mixes a and b with cos θ and sin θ exactly as the coordinates do, the Y-coefficient is the crossed mixture, and the constant c rides through untouched. Setting B = 0 asks for −a sin θ + b cos θ = 0, that is tan θ = b/a — the frame whose X-axis points along the line\u2019s normal, and then the equation reads X = −c/A, a line PARALLEL to the new Y-axis at the perpendicular distance. Setting A = 0 asks for tan θ = −a/b, the frame whose X-axis lies ALONG the line, and then the equation reads Y = −c/B: the collapse. Both witnesses below are 45° frames, where the arithmetic is at its cleanest.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the collapse: x − y = 0 under a 45° rotation of the axes',
      steps: [
        'Write the forward machine into the equation: with cos 45° = sin 45° = 1/√2, the old x becomes (X − Y)/√2 and the old y becomes (X + Y)/√2.',
        'Substitute into x − y = 0: (X − Y)/√2 − (X + Y)/√2 = 0.',
        'Collect: the two X-terms cancel and the two Y-terms reinforce — the left side is −2Y/√2 = −√2·Y, so the equation reads −√2·Y = 0.',
        'Divide by −√2: Y = 0. The line has become the new X-axis — not a line PARALLEL to it, but the axis itself.',
        'Read the meaning: the frame was rotated by exactly the angle the line makes with the old x-axis (45°), so the new X-axis lies along the line and every point of it carries ordinate 0.',
        'Verify on the pinned witness: the old point (2, 2) — a point of the line — re-addresses as X = 2 × 0.7071068 + 2 × 0.7071068 = 2.8284271 and Y = −2 × 0.7071068 + 2 × 0.7071068 = 0.0000000, exactly on the new axis, as Figure F3 draws.',
      ],
      answer: 'x − y = 0 reads Y = 0 in the 45° frame — the line IS the new X-axis; witness (2, 2) → (2.8284271, 0.0000000).',
    },
    {
      kind: 'figure',
      caption: 'The collapse, true to scale: the emerald line y = x has been drawn ON the dashed violet new X-axis because the two coincide — the 45° frame was built along the line, and the substitution\u2019s algebra (−√2·Y = 0) says exactly what the picture shows. The pinned witness (2, 2) sits on the line and reads (2.8284271, 0.0000000): far along the new axis, zero across it. No line was moved; the frame simply agreed to lie along one of the plane\u2019s own directions.',
      svg: cg205F3(
        'The collapse: the line y = x coincides with the new X-axis in a 45 degree rotated frame, and the witness (2, 2) reads (2.8284271, 0)',
        'Blue solid old axes and dashed violet new axes at 45 degrees share the origin. A heavy emerald line runs along the direction of the new X-axis, labelled as having become the axis itself. The orange witness point (2, 2) sits on the line with a pill reading its new address (2.8284271, 0.0000000), and an amber arc marks theta = 45 degrees. Footnotes carry the substitution algebra.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the perpendicular reading: x + y = 1 under a 45° rotation of the axes',
      steps: [
        'Substitute the same 45° machines into x + y = 1: (X − Y)/√2 + (X + Y)/√2 = 1.',
        'Collect: this time the Y-terms cancel and the X-terms reinforce — the left side is 2X/√2 = √2·X, so the equation reads √2·X = 1.',
        'Divide by √2: X = 1/√2 = 0.7071068 — a line PARALLEL to the new Y-axis, one 0.7071068-step along the new X-axis.',
        'Check the geometry: the line x + y = 1 has slope −1, so it crosses the old x-axis at 135° and stands perpendicular to the 45° direction — exactly parallel to the new Y-axis, as the picture demands.',
        'Cross-check with the origin distance: the old frame reads d(O, x + y = 1) = |0 + 0 − 1|/√(1² + 1²) = 1/√2 = 0.7071068, and the new frame reads the same distance as the bare coordinate 0.7071068 — the perpendicular drop from O did not move, only its description changed from a distance formula to a coordinate.',
      ],
      answer: 'x + y = 1 reads X = 0.7071068 in the 45° frame — a line parallel to the new Y-axis, and the reading equals the origin distance exactly.',
    },
    {
      kind: 'figure',
      caption: 'The perpendicular reading, true to scale: the emerald line x + y = 1 passes through its old intercepts (1, 0) and (0, 1), and the amber perpendicular drop from the origin lands on it along the new X-direction — the foot is exactly 0.7071068 units out, the right angle marked. The pill names the new reading X = 0.7071068 = 1/√2: in the turned frame the line\u2019s equation has become a single coordinate statement. This figure is the seed of section (iii): the drop is an invariant waiting to be named.',
      svg: cg205F4(
        'The line x + y = 1 reads X = 0.7071068 in the 45 degree frame: a line parallel to the new Y-axis, with the perpendicular drop from the origin',
        'Blue solid old axes and dashed violet new axes at 45 degrees. The emerald line x + y = 1 passes through the old intercepts (1, 0) and (0, 1). An amber segment drops from the origin perpendicular to the line along the new X-direction, meeting it at a red right angle, the foot 0.7071068 units out; a pill states the new reading. Footnotes carry the substitution and the distance cross-check.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the general case: 2x + 3y − 6 = 0 under a 30° rotation',
      steps: [
        'Read the new coefficients from Equation (2.25) with a = 2, b = 3, c = −6, θ = 30°: A = a cos θ + b sin θ = 2 × 0.8660254 + 3 × 0.5 = 1.7320508 + 1.5 = 3.2320508.',
        'The Y-coefficient: B = −a sin θ + b cos θ = −2 × 0.5 + 3 × 0.8660254 = −1 + 2.5980762 = 1.5980762.',
        'The new equation: 3.2320508·X + 1.5980762·Y − 6 = 0 — the same line, no collapse, no perpendicular reading: a 30° frame matches neither the line nor its normal.',
        'Audit the coefficients: A² + B² = 3.2320508² + 1.5980762² = 10.4461525 + 2.5538475 = 13.0000000, and the old sum was a² + b² = 4 + 9 = 13 — the pair (A, B) has merely rotated inside the coefficient circle.',
        'Conclude the distance: d(O, L) = |c|/√(A² + B²) = 6/√13 = 1.6641006 in the new frame and 6/√13 = 1.6641006 in the old — the origin distance survived, and the reason is the identity A² + B² = a² + b² proved in section (iv).',
      ],
      answer: '2x + 3y − 6 = 0 reads 3.2320508·X + 1.5980762·Y − 6 = 0 at 30°; A² + B² = a² + b² = 13, so the origin distance 6/√13 = 1.6641006 is untouched.',
    },

    /* -------------------------------------------------------------- */
    /* (iii) THE INTERCEPT INVARIANT                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Intercept Invariant' },
    {
      kind: 'para',
      text: 'Figure F4 ended with a tease: the reading X = 0.7071068 of the line x + y = 1 was not just a coordinate — it was the line\u2019s distance from the origin wearing new clothes. That is the pattern to press: some quantity of a line stayed fixed while its description turned, and the intercept form x/a + y/b = 1 hides exactly such a quantity. The intercepts a and b themselves certainly move — 2.4\u2019s shifted frame already showed intercepts migrating (L\u2019s old intercepts 4 and 3 became −2 and −1.5 under a shift) — but the COMBINATION 1/a² + 1/b² does not: it equals 1/p², the reciprocal square of the origin distance, and the origin distance is a genuine measurement, blind to frames. The derivation below is three lines of algebra; the payoff is an invariant you can verify by hand on the spine line in two frames, which is precisely what the pinned witnesses do.',
    },
    {
      kind: 'derivation',
      title: 'The intercept invariant, from the normal form',
      statement: 'Claim: for every line x/a + y/b = 1, the quantity 1/a² + 1/b² equals 1/p², where p is the perpendicular distance from the origin — and since p is unchanged by any rotation of axes, so is 1/a² + 1/b², whatever the intercepts themselves do.',
      steps: [
        {
          label: 'Clear denominators and read the distance',
          explanation: 'The intercept form bx + ay = ab (after multiplying through by ab) is a general line ax + by = c in disguise, so the origin distance is the constant over the coefficient norm.',
          formula: 'p = \\frac{|ab|}{\\sqrt{a^{2} + b^{2}}}',
        },
        {
          label: 'Invert and split the fraction',
          explanation: 'Square and reciprocate: the numerator a² + b² splits over the denominator a²b² into two clean pieces — this is the whole combinatorial miracle of the identity.',
          formula: '\\frac{1}{p^{2}} = \\frac{a^{2} + b^{2}}{a^{2}b^{2}} = \\frac{1}{a^{2}} + \\frac{1}{b^{2}}',
        },
        {
          label: 'Turn the frame and recompute the intercepts',
          explanation: 'In a frame rotated by θ, Equation (2.25) gives the new coefficients A = a cos θ + b sin θ and B = −a sin θ + b cos θ with the constant c unchanged; the new intercepts follow by setting Y = 0 and X = 0 — Equation (2.27).',
          formula: "A' = \\frac{c}{a\\cos\\theta + b\\sin\\theta}, \\qquad B' = \\frac{c}{-a\\sin\\theta + b\\cos\\theta}",
        },
        {
          label: 'Test the sum on the new intercepts',
          explanation: 'Form the sum 1/A′² + 1/B′²: the numerator is (a cos θ + b sin θ)² + (−a sin θ + b cos θ)², and expanding it the cross-terms 2ab cos θ sin θ cancel in pairs — exactly the expansion behind Equation (2.26) — leaving a² + b². The sum survives.',
          formula: "\\frac{1}{A'^{2}} + \\frac{1}{B'^{2}} = \\frac{a^{2} + b^{2}}{c^{2}} = \\frac{1}{a^{2}} + \\frac{1}{b^{2}}",
        },
      ],
      result: 'The quantity 1/a² + 1/b² is frame-blind — equal to 1/p² in every rotated frame (Equation (2.28)) — even though a and b individually are not.',
    },
    {
      kind: 'equation',
      latex: 'A^{2} + B^{2} = a^{2} + b^{2} \\tag{2.26}',
      note: 'The coefficient norm is invariant: expanding (a cos θ + b sin θ)² + (−a sin θ + b cos θ)², the cross-terms 2ab cos θ sin θ cancel in pairs and the remaining four terms collect into a²(cos²θ + sin²θ) + b²(sin²θ + cos²θ) = a² + b². Consequence: d(O, ax + by + c = 0) = |c|/√(a² + b²) reads the same in every rotated frame — the origin distance is rotation-proof.',
    },
    {
      kind: 'equation',
      latex: "A' = \\frac{c}{a\\cos\\theta + b\\sin\\theta}, \\qquad B' = \\frac{c}{-a\\sin\\theta + b\\cos\\theta} \\tag{2.27}",
      note: 'The intercepts of ax + by = c in a frame rotated by θ: the X-intercept A′ is c over the mixed coefficient a cos θ + b sin θ, the Y-intercept B′ is c over the crossed coefficient −a sin θ + b cos θ. For the spine line at 30° these give A′ = 12/4.5980762 = 2.6097871 and B′ = 12/1.9641016 = 6.1096635 — the pinned rotated intercepts of Figure F5.',
    },
    {
      kind: 'equation',
      latex: "\\frac{1}{a^{2}} + \\frac{1}{b^{2}} \\;=\\; \\frac{1}{p^{2}} \\;=\\; \\frac{1}{A'^{2}} + \\frac{1}{B'^{2}} \\tag{2.28}",
      note: 'THE INTERCEPT INVARIANT: the sum of reciprocal intercept squares is the reciprocal square of the origin distance, and so is the same number in every rotated frame — 1/16 + 1/9 = 25/144 = 0.1736111 for the spine line, in the old frame and in the 30° frame alike. Examiners price this identity as a shortcut: p = 1/√(1/a² + 1/b²) without ever writing the general form.',
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the spine line\u2019s invariant, verified in both frames',
      steps: [
        'Old frame: L: 3x + 4y = 12 cuts the axes at a = 12/3 = 4 and b = 12/4 = 3, so 1/a² + 1/b² = 1/16 + 1/9 = 9/144 + 16/144 = 25/144 = 0.1736111.',
        'The normal-form reading agrees: p = 12/√(3² + 4²) = 12/5 = 2.4000000, and 1/p² = 25/144 — the two readings of Equation (2.28) match.',
        'Rotate the axes by 30°: the new X-coefficient is a cos θ + b sin θ = 3 × 0.8660254 + 4 × 0.5 = 4.5980762, so the new X-intercept is A′ = 12/4.5980762 = 2.6097871.',
        'The new Y-coefficient is −a sin θ + b cos θ = −3 × 0.5 + 4 × 0.8660254 = 1.9641016, so the new Y-intercept is B′ = 12/1.9641016 = 6.1096635.',
        'The intercepts have moved dramatically — 4 became 2.6097871 and 3 became 6.1096635 — yet 1/A′² + 1/B′² = (4.5980762² + 1.9641016²)/144 = (21.1423046 + 3.8576954)/144 = 25.0000000/144 = 25/144, to every decimal the machine carries.',
        'And the distance audit closes it: d(O, L) = 12/√(3² + 4²) = 2.4000000 in the old frame and 12/√(4.5980762² + 1.9641016²) = 12/√25.0000000 = 2.4000000 in the new — Equation (2.26) at work, Figure F5 and Figure F6 drawn from these very numbers.',
      ],
      answer: '1/a² + 1/b² = 25/144 = 0.1736111 in BOTH frames; the rotated intercepts are 2.6097871 and 6.1096635, and d(O, L) = 12/5 = 2.4 throughout.',
    },
    {
      kind: 'figure',
      caption: 'The intercept invariant, true to scale: the emerald spine line L: 3x + 4y = 12 with its OLD intercepts a = 4 and b = 3 (the shaded triangle) and its NEW intercepts A′ = 2.6097871 on the 30° X-axis and B′ = 6.1096635 on the 30° Y-axis. The badge carries the number that refused to move: 25/144. The footnotes replay both frames\u2019 arithmetic, including the exact square-sum (4.5980762² + 1.9641016² = 25) that makes the second reading exact rather than approximate.',
      svg: cg205F5(
        'The intercept invariant: the line 3x + 4y = 12 with old intercepts 4 and 3, rotated intercepts 2.6097871 and 6.1096635 on the 30 degree axes, and the badge 25/144',
        'Blue solid old axes and dashed violet new axes at 30 degrees. The emerald line L: 3x + 4y = 12 cuts the old axes at a = 4 and b = 3, forming the shaded intercept triangle, and cuts the new axes at A-prime = 2.6097871 and B-prime = 6.1096635, each foot marked violet. A green badge reads 25/144. Footnotes carry both frames\u2019 arithmetic.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the origin distance survives every turn',
      steps: [
        'State the claim under test: d(O, L) = 12/5 = 2.4000000 for the spine line, computed in 2.2\u2019s distance machine as |3·0 + 4·0 − 12|/√(3² + 4²) = 12/5.',
        'Ask what a rotation does to the machine: it replaces (a, b) by (A, B) = (a cos θ + b sin θ, −a sin θ + b cos θ) and leaves c = −12 alone.',
        'Apply Equation (2.26): A² + B² = a² + b² = 25 for EVERY θ, so the denominator √(A² + B²) stays 5.',
        'Read the new frame: d(O, L) = |c|/√(A² + B²) = 12/5 = 2.4000000 — the same decimal, whether θ is 0°, 30°, 45° or any angle at all.',
        'Read the geometry: rotation is an isometry — it preserves dot products, hence lengths, hence the perpendicular drop from O to L, which is one and the same segment before and after the turn (Figure F6).',
        'Collect the invariant family so far: the origin distance 2.4, its reciprocal square 25/144, and the round-trip guarantee of Equations (2.23)–(2.24) — three frame-blind facts, one pattern.',
      ],
      answer: 'd(O, L) = 12/5 = 2.4000000 in every rotated frame — the isometry reading and the algebra reading (A² + B² = a² + b²) agree exactly.',
    },
    {
      kind: 'figure',
      caption: 'The origin-distance invariance, two panels side by side: the same origin O, the same emerald line L, the same amber perpendicular drop of length 12/5 = 2.4 — once in the old frame, once in the frame turned 30° (dashed violet axes). The drop, its foot and its right angle are identical in both panels; only the frame around them has turned. The footnote names the two proofs: the isometry reading (rotation preserves lengths) and the algebra reading (Equation (2.26)).',
      svg: cg205F6(
        'The origin distance d(O, L) = 12/5 = 2.4 shown in the old frame and in the frame rotated 30 degrees: the same drop in both panels',
        'Two bordered panels. In each, blue axes meet at an origin O, an emerald line L runs with slope minus three quarters, and an amber perpendicular drop from O lands on L with a red right angle at the foot, labelled d = 12/5 = 2.4. In the right panel dashed violet axes turned 30 degrees overlay the same picture. Footnotes state the isometry and the algebra behind the invariance.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Theorem — what a rotation of axes cannot change (first-degree case)',
      text: 'For every line ax + by + c = 0 read in a frame rotated by θ: (i) the coefficient norm is invariant, $A^{2} + B^{2} = a^{2} + b^{2}$ (Equation (2.26)); (ii) hence the origin distance $|c|/\\sqrt{a^{2} + b^{2}}$ is invariant, and for the spine line it stays 12/5 = 2.4 in every frame; (iii) hence the intercept invariant $1/a^{2} + 1/b^{2} = 1/p^{2}$ holds in every frame (Equation (2.28)) — the spine line returns 25/144 = 0.1736111 twice, with rotated intercepts 2.6097871 and 6.1096635; (iv) the constant c is invariant because the origin is fixed. Thus every one of these is a measurement, not an address.',
    },

    /* -------------------------------------------------------------- */
    /* (iv) WHAT SURVIVES — THE INVARIANT CENSUS                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'What Survives: the Invariant Census' },
    {
      kind: 'para',
      text: 'Three invariants have now been caught in the act — the origin distance, its reciprocal-square in intercept clothing, and the round-trip integrity of the machines themselves — and the honest question is the census: what ELSE survives a turn, and what does not? The answer sorts into two piles, and the sorting principle is the deepest sentence in this chapter: a quantity survives exactly when it is a MEASUREMENT (something built from dot products — lengths, angles, right angles), and it changes exactly when it is an ADDRESS (something read off the frame — coordinates, slopes, intercepts, coefficients). Rotation is an isometry, an orthogonal transformation: it preserves the dot product, and every dot-product quantity inherits the preservation. Every frame-reading inherits the change. Figure F7 draws the two piles; the table prices each row with its witness.',
    },
    {
      kind: 'figure',
      caption: 'The invariant census as a picture: the emerald panel gathers what no rotation can touch — distances, angles, parallelism, perpendicularity, the degree of the equation, the origin distance, the intercept sum — and the violet panel gathers what the turn re-prices — slopes, intercepts, coefficients, addresses, the equation\u2019s written form. The amber arrow between the panels is the sorting principle: measurements survive, addresses change. The footnote line adds the degree guarantee: a first-degree equation never grows an XY term under rotation.',
      svg: cg205F7(
        'The invariant census: a green panel of quantities that survive rotation (distances, angles, parallelism, degree, origin distance, intercept sum) beside a violet panel of quantities that change (slopes, intercepts, coefficients, addresses, written form)',
        'Two bordered panels side by side. The left green-bordered panel lists six surviving quantities as pills; the right violet-bordered panel lists six frame-bound quantities as pills. An amber double arrow sits between the panels. Three footnote lines state the isometry principle, the address reading principle, and the degree guarantee.',
      ),
    },
    {
      kind: 'table',
      caption: 'The invariant census, row by row: each quantity, its verdict under a rotation of axes, the machinery that decides it, and the pinned witness that certifies it.',
      head: ['quantity', 'survives?', 'the machinery', 'the witness'],
      rows: [
        ['distance between two points', 'yes — isometry', 'the dot product is preserved', 'd(P, Q) reads the same at every θ'],
        ['angle between two lines', 'yes', 'slopes re-read through tan θ, angle intact', 'the axes\u2019 images stay 90° apart'],
        ['parallelism and perpendicularity', 'yes', 'A₁B₂ − A₂B₁ = 0 and A₁A₂ + B₁B₂ = 0 survive', 'the collapsed Y = 0 keeps its neighbours'],
        ['degree of the equation', 'yes', 'linear substitution into a linear form is linear', 'x = 2 → X − Y = 2√2 = 2.8284271, still degree 1'],
        ['origin distance p', 'yes', 'A² + B² = a² + b² (Equation (2.26))', 'L: 12/5 = 2.4 at every θ'],
        ['intercept sum 1/a² + 1/b²', 'yes — it is 1/p²', 'Equation (2.28)', 'L: 25/144 in both frames'],
        ['the slope of a line', 'no', 'm re-read through the turn', 'slope −2 becomes 3 at 45° (Y = 3X)'],
        ['the intercepts a and b', 'no', 'Equation (2.27) re-prices them', '4, 3 → 2.6097871, 6.1096635 at 30°'],
        ['the point addresses', 'no', 'Equations (2.23)–(2.24)', '(4, 2) → (4.4641016, −0.2679492)'],
      ],
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The slopes move: a line of old slope m reads in the turned frame with a new slope mixed from m and θ — the witness pair of Illustration 5 saw the pair (A, B) = (3.2320508, 1.5980762) emerge from (2, 3), and the exercise register below watches slope −2 become 3 under a 45° turn.',
        'The intercepts move: Equation (2.27) re-prices both of them, and the spine line\u2019s pair (4, 3) became (2.6097871, 6.1096635) at 30° — moved, yet with their reciprocal squares locked at 25/144.',
        'The coefficients move, all three slots that depend on a and b — only the constant c is rotation-proof, because only the origin is fixed; a SHIFT of origin (2.4) moves c instead and leaves a, b alone — the two rigid moves touch disjoint parts of the equation.',
        'The addresses move: every point of the plane is re-addressed at once, the witness being (4, 2) → (4.4641016, −0.2679492) with its exact round trip.',
        'The written form moves: the same line may read Y = 0 (collapsed onto an axis), X = p (perpendicular to an axis) or a full two-term equation, depending on θ — which is why the exam insists on the frame before accepting any reading.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the census works — the isometry sentence',
      text: 'A rotation of axes is an orthogonal transformation: it changes basis from (1, 0), (0, 1) to the unit pair (cos θ, sin θ), (−sin θ, cos θ), and orthonormal bases compute the same dot product. Every length is a square root of a dot product with itself; every angle is a ratio of dot products; parallelism and perpendicularity are dot-product statements. So the whole left panel of Figure F7 is one theorem wearing six costumes. The right panel is the same sentence read backwards: coordinates, slopes and intercepts are not dot products — they are comparisons against the frame\u2019s private directions — and the frame\u2019s private directions are exactly what the turn moved. This is the reason 2.2\u2019s distance machine and angle machine needed no repair after 2.4\u2019s shift, and it is the reason none is needed here.',
    },
    {
      kind: 'para',
      text: 'One honesty note, named precisely and left untaught. Substituting Equations (2.23) into a SECOND-degree equation — an x², an xy, a y² — mixes the new monomials among themselves: x·y becomes (X cos θ − Y sin θ)(X sin θ + Y cos θ), which carries an XY term of its own, and the conic chapters live on exactly that mixing, choosing θ to kill the cross-term and reveal a circle, ellipse, parabola or hyperbola in standard position. For FIRST-degree equations the danger is absent — a linear substitution of a linear form is linear, and no XY term can be born — which is why this lesson can make degree an invariant and promise it in writing. The conic doorstep is now visible from here: the same machine, one degree higher, is the whole of chapter 4\u2019s method. It is named so that the bridge is honest; it is not developed, because that ground has its own seats.',
    },
    {
      kind: 'example',
      title: 'Illustration 8 — the degree guarantee at work: x = 2 under a 45° rotation',
      steps: [
        'Take the vertical line x = 2 and turn the axes by 45°: substitute the forward machine x = (X − Y)/√2.',
        'The equation reads (X − Y)/√2 = 2, and multiplying through by √2 gives X − Y = 2√2 = 2.8284271.',
        'Inspect the form: two terms, both first-degree, no XY product anywhere — the equation is still a line\u2019s equation, degree 1, as promised.',
        'Cross-check the geometry: x = 2 is parallel to the old y-axis; the turned frame\u2019s X − Y = 2√2 has slope 1 in the new frame, which is exactly parallel to the old y-axis as seen from the 45° frame — the line\u2019s direction survived, its description changed.',
        'Contrast, by naming only: had the equation been x·y = 2, the same substitution would have mixed X², XY and Y² terms — degree survives, but the cross-term is the conic chapters\u2019 business, not ours.',
      ],
      answer: 'x = 2 reads X − Y = 2.8284271 in the 45° frame — degree 1 preserved, no cross-term possible at first degree; the guarantee holds in writing.',
    },

    /* -------------------------------------------------------------- */
    /* (v) THE CHAPTER SYNTHESIS                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter Synthesis — Five Lessons, One Line' },
    {
      kind: 'para',
      text: 'This is the seat where the chapter closes, and the closing arc maps all five lessons at once. The chapter asked one question five ways: what is a straight line, and what can be said about it that survives every change of viewpoint? Lesson 2.1 gave the line its names — slope first, then the six equation forms, each a different address for the same object. Lesson 2.2 taught measurement: angles between lines, distances of points from lines, the foot and the image, concurrency of three lines — the machines that turn pictures into numbers. Lesson 2.3 taught population: the family of lines, the pencil through a common point, the fixed point hiding in a parameter, the farthest member — the line joined to its kin. Lesson 2.4 performed the first rigid move, the sideways shift, and proved the first invariance: measurements survive translation. This lesson performed the second rigid move, the turn, and completed the census: measurements survive EVERYTHING the frame can do to itself. The map of Figure F8 walks the arc; the table below reads one single line — the spine line L: 3x + 4y − 12 = 0 — in all five lessons\u2019 languages, which is the chapter\u2019s whole argument compressed into one row-set.',
    },
    {
      kind: 'figure',
      caption: 'The chapter synthesis map: five stations (2.1 slope and forms, 2.2 angles distances concurrency, 2.3 the family, 2.4 the shift, 2.5 the rotation) chained left to right by amber arrows, and beneath them the spine panel where the true-slope line L: 3x + 4y = 12 carries one reading per lesson, each tied by a thin connector to a point on the line. From station 2.5 the amber handoff arrow drops to the next chapter — Pair of Straight Lines, two lines in one equation — and beyond it the conic doorstep. The figure is the chapter\u2019s table of contents drawn as a journey.',
      svg: cg205F8(
        'The chapter synthesis map: five lesson stations chained by arrows above the spine line 3x + 4y = 12 carrying one reading per lesson, with a handoff arrow to chapter 3',
        'Five white discs labelled 2.1 through 2.5 with coloured rings sit in a row, each captioned with its lesson name, joined by amber arrows. Below, a bordered panel holds a small true-scale drawing of the emerald line L: 3x + 4y = 12 on blue mini-axes, with five colour-dotted readings listed to its right, one per lesson. An amber dashed arrow leads from the 2.5 disc down to two pills naming the next chapter and the conic doorstep.',
      ),
    },
    {
      kind: 'table',
      caption: 'The spine line L: 3x + 4y − 12 = 0 read across all five lessons — the chapter synthesis in one table: the question each lesson answered, the reading L carries there, and the tool each lesson left in the register.',
      head: ['lesson', 'the question it answers', 'L as it reads there', 'the tool it leaves behind'],
      rows: [
        ['2.1 Slope and the Forms', 'which way, and how steep?', 'slope −3/4; intercepts (4, 0) and (0, 3); point-slope, two-point, intercept, slope-intercept, normal, symmetric — all six written', 'the forms and the slope machine'],
        ['2.2 Angles, Distances, Concurrency', 'how far? at what angle? do they meet?', 'd((1, 2), L) = 1/5; foot (1.12, 2.16); image (1.24, 2.32); normal form p = 12/5 with cos α = 3/5, sin α = 4/5', 'the distance, foot and image machines'],
        ['2.3 The Family of Lines', 'what do a line\u2019s kin share?', 'the pencil through I(3/5, 8/5) = L ∩ L₂; members L + λL₂; the centroid identity L(A) + L(B) + L(C) = 3L(G)', 'the λ-family and fixed-point machines'],
        ['2.4 Shifting the Axes', 'what survives a sideways move?', 'origin (2, 3): L reads 3X + 4Y + 6 = 0; the distance cross-check 6/5 = 1.2 in both frames; constant-kill at (0, 3) → 3X + 4Y = 0', 'the translation machine, the first invariants'],
        ['2.5 Rotation and the Invariants', 'what survives a turn?', 'intercepts 4, 3 → 2.6097871, 6.1096635 at 30°; 1/a² + 1/b² = 25/144 forever; d(O, L) = 12/5 in every frame', 'the rotation machine and the full census'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 9 — one line, five lessons: the walk in numbers',
      steps: [
        'Station 2.1 reads L\u2019s forms: slope −3/4, intercept form x/4 + y/3 = 1, slope-intercept y = −(3/4)x + 3, normal form (3/5)x + (4/5)y = 12/5 — one line, six descriptions, all consistent.',
        'Station 2.2 measures it: the distance of P(1, 2) from L is |3 + 8 − 12|/5 = 1/5 = 0.2; the foot of the perpendicular is (28/25, 54/25) = (1.12, 2.16); the image of P is (31/25, 58/25) = (1.24, 2.32).',
        'Station 2.3 populates it: L meets 2x + 3y − 6 = 0 at I(3/5, 8/5), and every line (3x + 4y − 12) + λ(2x + 3y − 6) = 0 passes through I — the family machine holding L\u2019s hand.',
        'Station 2.4 moves the frame: origin to (2, 3) re-addresses L as 3X + 4Y + 6 = 0, and the new origin\u2019s distance to L is 6/5 = 1.2 — read in either frame, the check 2.4 pinned.',
        'Station 2.5 turns the frame: at 30° the intercepts move to 2.6097871 and 6.1096635, while 1/a² + 1/b² stays 25/144 and d(O, L) stays 12/5 = 2.4 — the census closing the register.',
        'The moral of the walk: five different machines, one unchanging object — the line was never any of its descriptions; the chapter\u2019s invariants are the proofs of that sentence.',
      ],
      answer: 'The spine line reads: slope −3/4 (2.1), d((1, 2), L) = 1/5 (2.2), pencil through (3/5, 8/5) (2.3), 3X + 4Y + 6 = 0 from (2, 3) (2.4), 25/144 and 12/5 under any turn (2.5).',
    },
    {
      kind: 'para',
      text: 'The examination register — the JEE workhorse habits this chapter leaves behind. First, choose the frame: when a question prices a line\u2019s distance or asks where a line sits relative to an axis, choosing θ to kill a coefficient (tan θ = b/a for the perpendicular reading, tan θ = −a/b for the collapse) converts a two-term equation into a one-term reading, and one-term equations are answered by inspection. Second, read invariants as checks: any distance you compute in a moved frame must agree with the old-frame value (2.4\u2019s 6/5, this lesson\u2019s 12/5), and any intercept sum must return 1/p² — if the numbers disagree, the frame was mis-set, and the invariant catches the error before the answer sheet does. Third, run the machine table: (2.23) forward, (2.24) inverse, (2.25) substitution, (2.27) intercepts, (2.28) the invariant — five formulas cover every rotation question the syllabus asks at this level. The Illustration below runs habit one end to end.',
    },
    {
      kind: 'example',
      title: 'Illustration 10 — the workhorse: choose θ to kill the X-coefficient',
      steps: [
        'Task: read the line 2x + y − 4 = 0 in a frame whose X-axis lies ALONG the line — that is, choose θ so the new equation has no X-term (A = 0) and the line reads Y = constant.',
        'Set A = a cos θ + b sin θ = 0 with a = 2, b = 1: 2 cos θ + sin θ = 0, so tan θ = −2 — the frame whose X-axis is parallel to the line of slope −2, exactly the collapse condition.',
        'Turn instead to the cousin frame that kills B (tan θ = b/a = 1/2): sin θ = 1/√5 = 0.4472136, cos θ = 2/√5 = 0.8944272, and then A = 2 × 0.8944272 + 1 × 0.4472136 = 2.2360680 = √5.',
        'The new equation: √5·Y − 4 = 0, that is Y = 4/√5 = 1.7888544 — a line parallel to the new X-axis, 1.7888544 units above it.',
        'The invariant check: the origin distance of 2x + y − 4 = 0 is |−4|/√(2² + 1²) = 4/√5 = 1.7888544, and the new reading says exactly 1.7888544 — Equation (2.26) catching the arithmetic before any examiner can.',
        'The register\u2019s lesson: the choice of θ is a problem-solving MOVE, not a ritual — the frame you choose decides how much work remains.',
      ],
      answer: 'tan θ = 1/2 turns 2x + y − 4 = 0 into Y = 4/√5 = 1.7888544, and the invariant confirms it equals the origin distance 4/√5.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam callout — what the chapter will ask, and what this seat answers',
      text: 'The rotation-of-axes inventory asked at this level is short and the chapter now owns all of it: re-address a point (run Equation (2.24), verify by the round trip), transform a line\u2019s equation (Equation (2.25) or direct substitution), find the θ that collapses a line onto an axis or stands it perpendicular (tan θ = −a/b along, tan θ = b/a across), and quote the invariants (the origin distance, the intercept sum 25/144-style, the degree guarantee). The classic traps are the direction trap of this lesson\u2019s warning box (axes by θ acts like points by −θ), the intercept trap (intercepts MOVE under rotation — only their reciprocal-square sum is fixed), and the constant trap (a rotation leaves c alone; a shift moves c — the two moves are not interchangeable). Numbers to carry cold from this seat: (4, 2) → (4.4641016, −0.2679492) at 30°; (2, 2) → (2.8284271, 0) at 45°; x + y = 1 → X = 0.7071068; the spine line\u2019s 25/144 and 12/5 in every frame.',
    },
    {
      kind: 'para',
      text: 'The handoff. Chapter 2 ends here with its instrument complete: a line can be named six ways, measured, joined to its family, and read from a frame that has been shifted or turned — with a census of quantities that no rigid move can alter. Chapter 3, Pair of Straight Lines, opens by putting TWO lines into one equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 and asking what the family machines can do for a pair — the angle between them, their bisectors, their point of intersection, all read without ever separating the pair. And beyond it, the conic chapters will take the rotation machine of this lesson to its full power, choosing θ to kill cross-terms in second-degree equations and revealing the ellipse and the hyperbola in standard position — the doorstep this chapter has reached, named in section (iv) and left honestly unopened. The instrument is yours; the next chapter simply runs it on two lines at once.',
    },

    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The axes are rotated through 30° counterclockwise about the same origin. The old point (4, 2) now reads',
          options: [
            '(2.2320508, 4.4641016) — the coordinates swapped and squared',
            '(4.4641016, 0.2679492) — a positive ordinate, because the turn lifted the point',
            '(2.0000000, 4.0000000) — the distances from the new axes, both positive',
            '(5.0000000, 0.0000000) — the point\u2019s distance from the origin, placed on the new axis',
            '(4.4641016, −0.2679492) — the inverse machine with cos 30° = 0.8660254, sin 30° = 0.5',
          ],
          answer: 4,
          explain: 'Run Equation (2.24), the inverse machine, because the old address is known: X = 4 × 0.8660254 + 2 × 0.5 = 4.4641016 and Y = −4 × 0.5 + 2 × 0.8660254 = −0.2679492 — option (e), the pinned witness. Option (b) is the direction trap: the frame tilted UP and away from the point, so a point on the old x-axis ends just BELOW the new one — the ordinate is negative, and this point, which sits below the new X-axis, correctly reads −0.2679492. Option (c) confuses the new coordinates with distances from the new axes, which are |X| and |Y|, not the signed readings. Option (d) replaces the address with the origin distance 4.4721360 ≈ 5, which is invariant but is not an address. The round trip certifies the right option: 4.4641016 × 0.8660254 − (−0.2679492) × 0.5 = 3.8660254 + 0.1339746 = 4, and the y-coordinate returns 2 as well.',
        },
        {
          q: 'Under a 45° rotation of the axes, the line x − y = 0 becomes',
          options: [
            'X + Y = 0 — the line tilts the other way',
            'X = 0 — the line has become the new Y-axis',
            '√2·X = 0, an equation about the abscissa alone',
            'Y = 0 — the line IS the new X-axis, witness (2, 2) → (2.8284271, 0)',
            'it is unchanged: rotations of axes leave lines fixed',
          ],
          answer: 3,
          explain: 'Substitute the forward machine: (X − Y)/√2 − (X + Y)/√2 = −2Y/√2 = −√2·Y = 0, so the equation reads Y = 0 — option (d). The pinned witness confirms it: the old point (2, 2) lies on the line and reads X = 4/√2 = 2.8284271, Y = 0, exactly on the new X-axis, as Figure F3 draws. Option (a) errs in the substitution signs: the y-machine ADDS Y sin θ to X sin θ, so the difference eliminates X, not Y. Option (b) is the collapse of the OTHER diagonal: x + y = 0 would read X = 0 at 45°. Option (c) has the right flavour (Y-terms gone) but kills the wrong variable — the surviving terms are in Y. Option (e) denies the whole lesson: a rotation of axes changes every address, and a line\u2019s equation is written in addresses.',
        },
        {
          q: 'Under the same 45° rotation, the line x + y = 1 reads',
          options: [
            'Y = 1 — the intercept survives unchanged',
            'X = 0.7071068 = 1/√2 — a line parallel to the new Y-axis, the reading equal to the origin distance',
            'X + Y = 1 — rotations never alter a line\u2019s equation',
            '√2·Y = 1, a line parallel to the new X-axis',
          ],
          answer: 1,
          explain: 'Substitute: (X − Y)/√2 + (X + Y)/√2 = 2X/√2 = √2·X = 1, so X = 1/√2 = 0.7071068 — option (b), the pinned reading of Figure F4. The cross-check seals it: the origin distance of x + y = 1 is 1/√(1² + 1²) = 0.7071068, and a line parallel to the new Y-axis at coordinate X = 0.7071068 sits exactly that far from the origin — measurement and address agree. Option (a) mistakes the intercept for an invariant: intercepts move under rotation (only 1/a² + 1/b² is fixed). Option (c) denies that the equation changes — but the line\u2019s slope −1 is a frame reading, and the frame turned. Option (d) kills the wrong coefficient: the Y-terms cancelled, not the X-terms, so the equation constrains X.',
        },
        {
          q: 'The spine line L: 3x + 4y = 12 has intercepts a = 4, b = 3. After rotating the axes by 30°, the quantity 1/a² + 1/b²',
          options: [
            'becomes 1/2.6097871 + 1/6.1096635, a different number, because intercepts change',
            'becomes 25/72 — the turn halves it',
            'stays 25/144 = 0.1736111: the rotated intercepts 2.6097871 and 6.1096635 give the same sum, since the sum equals 1/p²',
            'is undefined in the new frame — the line no longer cuts both axes',
          ],
          answer: 2,
          explain: 'The intercept invariant (Equation (2.28)) is the whole point: 1/a² + 1/b² = 1/p², and the origin distance p is rotation-proof, so the sum must survive. The numbers run both ways: old frame 1/16 + 1/9 = 25/144 = 0.1736111; new frame 1/2.6097871² + 1/6.1096635² = (4.5980762² + 1.9641016²)/144 = 25.0000000/144 — the same 25/144, option (c). Option (a) drops the squares: 1/A′ + 1/B′ is a different (frame-bound) quantity, and the invariant is about reciprocal SQUARES. Option (b) invents a halving no theorem supplies. Option (d) is false on the arithmetic: the rotated intercepts 2.6097871 and 6.1096635 exist (Figure F5 draws both feet), so the line still cuts both new axes — the invariant holds precisely because they do.',
        },
        {
          q: 'As the axes rotate through ANY angle θ, the distance from the origin to the spine line L: 3x + 4y − 12 = 0 is',
          options: [
            '2.4 only when θ = 0; it grows as the frame turns',
            '12/5 = 2.4 in every frame — A² + B² = a² + b² keeps the denominator at 5',
            '12/√25 = 12/5 in the old frame but |−12|/√(A² + B²) with A, B changing, so it varies',
            '25/144, the intercept invariant, read as a distance',
          ],
          answer: 1,
          explain: 'Option (b) is the origin-distance invariance: under any rotation the coefficients go to A = a cos θ + b sin θ and B = −a sin θ + b cos θ, and Equation (2.26) gives A² + B² = a² + b² = 25 for every θ, so d = |−12|/√25 = 12/5 = 2.4000000 always — Figure F6 drew the same drop in two frames. Option (a) forgets that the COEFFICIENTS move with the frame: the growing-frame picture applies to fixed-coefficient formulas fed wrong inputs, not to the line\u2019s true reading. Option (c) is half-right and stops early — A and B do change, but their squares sum to the constant 25, which is exactly the content of the identity; the distance cannot vary. Option (d) confuses the invariant with its reciprocal square: 25/144 is 1/p², a dimensionless ratio, not a distance — the distance is its reciprocal square root, 2.4.',
        },
      ],
    },

    {
      kind: 'exercises',
      title: 'Exercises — The Machine, the Collapse, the Invariants',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Write the rotation-of-axes machines for θ = 90° (forward and inverse), and re-address the point (2, 0) in a frame rotated 90°. Verify by the round trip.',
            solution: [
              'Write the machines at 90°, where cos 90° = 0 and sin 90° = 1: forward x = −Y, y = X; inverse X = y, Y = −x.',
              'Take (x, y) = (2, 0) in the inverse machine: X = 0, Y = −2.',
              'So (2, 0) reads (0, −2) — the old unit-arm point swings to the negative new Y-axis, exactly the direction trap of this lesson (the frame turned up, the point stayed put).',
              'Check the round trip with the forward machine: x = X cos 90° − Y sin 90° = 0 − (−2)(1) = 2, and y = X sin 90° + Y cos 90° = 0 — both old coordinates return.',
            ],
            answer: 'At 90°: x = −Y, y = X; X = y, Y = −x. (2, 0) → (0, −2); the round trip returns (2, 0) exactly.',
          },
          {
            q: 'Re-address the point (1, 1) under a 45° rotation of the axes, and state which axis it lands on.',
            solution: [
              'Use the inverse machine at 45°, where cos 45° = sin 45° = 0.7071068: X = x cos θ + y sin θ, Y = −x sin θ + y cos θ.',
              'Take (1, 1): X = 1 × 0.7071068 + 1 × 0.7071068 = 1.4142136, and Y = −1 × 0.7071068 + 1 × 0.7071068 = 0.',
              'So the reading is (1.4142136, 0) — the ordinate is ZERO.',
              'Hence the point sits exactly on the new X-axis: the line y = x makes 45° with the old x-axis, and the 45° frame was built along it (the collapse of Illustration 3 seen from the point\u2019s side).',
            ],
            answer: '(1, 1) → (1.4142136, 0) — on the new X-axis, ordinate 0, abscissa √2.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Re-address the point (−2, 5) under a 30° rotation of the axes, giving seven-decimal readings, and verify the round trip.',
            solution: [
              'Run the inverse machine at 30° (cos 30° = 0.8660254, sin 30° = 0.5): X = x cos θ + y sin θ, Y = −x sin θ + y cos θ.',
              'Take (−2, 5): X = −2 × 0.8660254 + 5 × 0.5 = −1.7320508 + 2.5 = 0.7679492.',
              'Now Y = 2 × 0.5 + 5 × 0.8660254 = 1 + 4.3301270 = 5.3301270.',
              'So (−2, 5) reads (0.7679492, 5.3301270) — the point sits just past the new Y-axis, deep in the second quadrant of the new frame (Figure S1 draws both projections).',
              'Verify the round trip: x = X cos 30° − Y sin 30° = 0.7679492 × 0.8660254 − 5.3301270 × 0.5 = 0.6650635 − 2.6650635 = −2, and y = X sin 30° + Y cos 30° = 0.3839746 + 4.6160254 = 5.',
            ],
            answer: '(−2, 5) → (0.7679492, 5.3301270); the round trip returns (−2, 5) exactly.',
            figures: [
              {
                caption: 'Solved on the figure: the point (−2, 5) with its dashed projections onto the 30° axes — the feet land at 0.7679492 on the new X-axis and 5.3301270 out the new Y-axis — with the machine\u2019s arithmetic and the round trip on the footnote lines.',
                svg: cg205S1(),
              },
            ],
          },
          {
            q: 'The line 2x + y = 0 is read in a frame rotated by 45°. Find its new equation and its new slope, and check the slope against the angle the line makes with the new X-axis.',
            solution: [
              'Substitute the forward machine: with cos 45° = sin 45° = 0.7071068, x = (X − Y)/√2 and y = (X + Y)/√2.',
              'The equation becomes 2(X − Y)/√2 + (X + Y)/√2 = 0.',
              'Collect: (3X − Y)/√2 = 0, so the new equation is Y = 3X — new slope 3.',
              'Check by angles: the old slope is −2, so the line makes arctan(−2) with the old x-axis, that is −63.435°; the new X-axis sits at 45°; the angle between line and new axis is −63.435° − 45° ≡ 71.565°, and tan 71.565° = 3 — the new slope is confirmed.',
              'Hence the lesson\u2019s pattern: slopes are frame readings (they moved from −2 to 3), while the line itself never stirred.',
            ],
            answer: '2x + y = 0 reads Y = 3X in the 45° frame — new slope 3, confirmed by tan 71.565° = 3.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Through what angle θ must the axes be rotated so that the line x − √3·y = 0 becomes the new X-axis? Verify on the point (1, 1/√3).',
            solution: [
              'The line x − √3·y = 0 has slope 1/√3, so it makes arctan(1/√3) = 30° with the old x-axis.',
              'For the line to BE the new X-axis, the frame must turn by exactly that angle: θ = 30°.',
              'Verify with the inverse machine at 30° on the line\u2019s point (1, 1/√3): X = 1 × 0.8660254 + (1/√3) × 0.5 = 0.8660254 + 0.2886751 = 1.1547005.',
              'Y = −1 × 0.5 + (1/√3) × 0.8660254 = −0.5 + 0.5 = 0 — the ordinate vanishes, the point sits on the new X-axis.',
              'Hence the collapse condition confirmed: the new equation is Y = 0, the same reading x − y = 0 earned at 45° (Illustration 3), now earned at 30° by a line of slope 1/√3.',
            ],
            answer: 'θ = 30°; the witness (1, 1/√3) reads (1.1547005, 0.0000000) — the line collapses to Y = 0.',
          },
          {
            q: 'Re-address the point (5, 0) under a 60° rotation of the axes, and verify that the origin distance is the same in both frames.',
            solution: [
              'Run the inverse machine at 60° (cos 60° = 0.5, sin 60° = 0.8660254): X = 5 × 0.5 + 0 = 2.5.',
              'Y = −5 × 0.8660254 + 0 × 0.5 = −4.3301270.',
              'So (5, 0) reads (2.5, −4.3301270) — the unit-arm point swings far below the new X-axis, the direction trap at its largest.',
              'Old origin distance: √(5² + 0²) = 5.',
              'New origin distance: √(2.5² + 4.3301270²) = √(6.25 + 18.75) = √25 = 5 — identical, as the isometry census promised (distances survive every turn).',
            ],
            answer: '(5, 0) → (2.5, −4.3301270); the origin distance is 5 in both frames.',
          },
          {
            q: 'Find the angle θ (as a tan) for which the spine line L: 3x + 4y − 12 = 0 becomes parallel to the new Y-axis, and give the new equation.',
            solution: [
              'Parallel to the new Y-axis means no Y-term: the coefficient B = −a sin θ + b cos θ must vanish, with a = 3, b = 4.',
              'Set −3 sin θ + 4 cos θ = 0: tan θ = 4/3 — the frame whose X-axis points along the line\u2019s normal.',
              'Take sin θ = 4/5 and cos θ = 3/5 (the 3-4-5 triangle): A = 3 × 3/5 + 4 × 4/5 = 9/5 + 16/5 = 5, and B = −3 × 4/5 + 4 × 3/5 = −12/5 + 12/5 = 0.',
              'The new equation: 5X − 12 = 0, that is X = 12/5 = 2.4.',
              'The invariant closes it: 12/5 is exactly the origin distance of L — a line parallel to the new Y-axis at the perpendicular reading must sit at d(O, L), and it does (Figure S2 draws the frame and the drop).',
            ],
            answer: 'tan θ = 4/3; L reads 5X = 12, that is X = 12/5 = 2.4 — the perpendicular reading at the origin distance.',
            figures: [
              {
                caption: 'Solved on the figure: the tan θ = 4/3 frame with its new X-axis along the normal of L — the emerald spine line cuts the old axes at (4, 0) and (0, 3), the amber drop from O along the new X-direction meets it with a right angle at X = 12/5 = 2.4, and the footnotes carry the coefficient arithmetic that killed the Y-term.',
                svg: cg205S2(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'The line x + 2y = 4 has intercepts a = 4 and b = 2. Rotate the axes by 45°, compute both new intercepts, and verify the intercept invariant in both frames.',
            solution: [
              'Old frame: 1/a² + 1/b² = 1/16 + 1/4 = 1/16 + 4/16 = 5/16 = 0.3125.',
              'New X-coefficient: a cos 45° + b sin 45° = (1 + 2)/√2 = 3/√2 = 2.1213204, so the new X-intercept is A′ = 4/(3/√2) = 4√2/3 = 1.8856181.',
              'New Y-coefficient: −a sin 45° + b cos 45° = (−1 + 2)/√2 = 1/√2 = 0.7071068, so the new Y-intercept is B′ = 4/(1/√2) = 4√2 = 5.6568542.',
              'New-frame sum: 1/A′² + 1/B′² = 9/32 + 1/32 = 10/32 = 5/16 — the same 0.3125, the invariant holding on the moved intercepts (Figure S3).',
              'Cross-check with the origin distance: p = 4/√(1 + 4) = 4/√5 = 1.7888544, and 1/p² = 5/16 — both readings of Equation (2.28) agree.',
            ],
            answer: 'A′ = 4√2/3 = 1.8856181, B′ = 4√2 = 5.6568542; 1/a² + 1/b² = 5/16 = 0.3125 in BOTH frames, equal to 1/p² with p = 4/√5.',
            figures: [
              {
                caption: 'Solved on the figure: the emerald line x + 2y = 4 with old intercepts (4, 0) and (0, 2), its 45°-frame intercepts A′ = 1.8856181 and B′ = 5.6568542 marked on the dashed axes, the green 5/16 badge, and both frames\u2019 arithmetic on the footnote lines.',
                svg: cg205S3(),
              },
            ],
          },
          {
            q: 'Read the line 2x + 3y = 6 in a frame rotated by 90°. Give the new equation, the new intercepts, and verify the origin distance is unchanged.',
            solution: [
              'At 90° the machines collapse to x = −Y and y = X (cos 90° = 0, sin 90° = 1).',
              'Substitute: 2(−Y) + 3X = 6, that is 3X − 2Y = 6.',
              'New intercepts: X-axis where Y = 0 gives X = 2; Y-axis where X = 0 gives Y = −3 — the old pair (3, 0), (0, 2) has swapped with one sign flipped.',
              'Old origin distance: 6/√(4 + 9) = 6/√13 = 1.6641006.',
              'New origin distance: 6/√(9 + 4) = 6/√13 = 1.6641006 — identical, the coefficient norm A² + B² = a² + b² = 13 surviving the quarter-turn.',
            ],
            answer: '2x + 3y = 6 reads 3X − 2Y = 6 at 90°; new intercepts (2, 0) and (0, −3); d(O, L) = 6/√13 = 1.6641006 in both frames.',
          },
          {
            q: 'A point has new address (3, 4) in a frame rotated 45° from the original. Find its old address, and verify by running the forward machine back.',
            solution: [
              'This is the inverse direction in reverse: the OLD address comes from the forward machine x = X cos θ − Y sin θ, y = X sin θ + Y cos θ.',
              'At 45°: x = (3 − 4)/√2 = −1/√2 = −0.7071068.',
              'y = (3 + 4)/√2 = 7/√2 = 4.9497475.',
              'So the old address is (−0.7071068, 4.9497475) — a quadrant-II point that the 45° frame reads as a clean quadrant-I (3, 4).',
              'Verify forward into the new frame: X = x cos 45° + y sin 45° = (−0.7071068 + 4.9497475) × 0.7071068 = 4.2426407 × 0.7071068 = 3.0000000, and Y = (0.7071068 + 4.9497475) × 0.7071068 = 5.6568542 × 0.7071068 = 4.0000000 — both new coordinates return.',
            ],
            answer: 'Old address (−0.7071068, 4.9497475); the forward machine returns (3, 4) exactly.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Prove that A² + B² = a² + b² for the transformed coefficients of ax + by + c = 0 under a rotation through θ, and conclude that the origin distance is rotation-invariant.',
            solution: [
              'Write the transformed coefficients from Equation (2.25): A = a cos θ + b sin θ and B = −a sin θ + b cos θ.',
              'Expand the sum of squares: A² + B² = a² cos²θ + 2ab cos θ sin θ + b² sin²θ + a² sin²θ − 2ab sin θ cos θ + b² cos²θ.',
              'The cross-terms cancel in pairs: 2ab cos θ sin θ − 2ab sin θ cos θ = 0.',
              'Collect by cos²θ + sin²θ = 1: A² + B² = a²(cos²θ + sin²θ) + b²(sin²θ + cos²θ) = a² + b² — an identity in θ, true for every angle.',
              'Conclude: d(O, L) = |c|/√(A² + B²) = |c|/√(a² + b²), the same number in every rotated frame — the algebraic face of the isometry (the spine line: 12/5 = 2.4 at every θ).',
            ],
            answer: 'A² + B² = a² + b² (cross-terms cancel, cos²θ + sin²θ = 1); hence d(O, L) = |c|/√(a² + b²) is rotation-invariant — Equation (2.26).',
          },
          {
            q: 'For the line x/5 + y/12 = 1, compute 1/a² + 1/b², deduce the origin distance from the invariant reading, and confirm against the direct distance formula.',
            solution: [
              'Compute the invariant sum: 1/5² + 1/12² = 1/25 + 1/144 = 144/3600 + 25/3600 = 169/3600 = 0.0469444.',
              'Read the distance from the invariant: p = 1/√(169/3600) = 60/13 = 4.6153846.',
              'Confirm directly: clear denominators to 12x + 5y = 60, so p = 60/√(12² + 5²) = 60/13 = 4.6153846 — the two readings match digit for digit.',
              'Notice the 5-12-13 triangle inside: √(12² + 5²) = 13, the same triple the origin-distance lesson of 1.1 pinned at (−5, −12) → 13.',
              'The exam shortcut stands: for ANY intercept line, p = 1/√(1/a² + 1/b²) with no general form ever written — and being 1/p², the sum 169/3600 survives every rotation.',
            ],
            answer: '1/25 + 1/144 = 169/3600 = 0.0469444; p = 60/13 = 4.6153846 by the invariant and by the direct formula — identical.',
          },
          {
            q: 'Explain why the degree of a polynomial equation is never changed by a rotation of axes, why a FIRST-degree equation can never acquire an XY term, and name (without developing) where the cross-term machinery is actually needed.',
            solution: [
              'The substitution is linear: x and y are replaced by linear combinations of X and Y (Equations (2.23)).',
              'A linear substitution of a linear form is linear: ax + by + c maps to A·X + B·Y + c — no product of two new variables can appear, so a first-degree equation stays first-degree and the degree is an invariant.',
              'The same reasoning bounds the damage generally: each substitution multiplies degrees additively at worst, and here the multiplier is 1, so NO degree can grow — a quadratic stays a quadratic, a cubic a cubic.',
              'For second-degree equations the term x·y becomes (X cos θ − Y sin θ)(X sin θ + Y cos θ), which mixes X², XY and Y² — cross-terms are born and killed by choice of θ.',
              'Name the ground and stop: that cross-term machinery is the method of the conic chapters (circle, ellipse, parabola, hyperbola in standard position), deliberately not developed in this first-degree seat.',
            ],
            answer: 'Degree is invariant because the substitution is linear with multiplier 1; first-degree equations cannot grow XY terms; the cross-term machinery belongs to the conic chapters — named here, taught there.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'A point is re-addressed under a 30° rotation, and then the new frame is rotated a further 60° (total 90°). Show that re-addressing (4, 2) by the two successive moves gives the same answer as one direct 90° move — the composition of rotations is a rotation.',
            solution: [
              'First move (30°), on the pinned witness: (4, 2) → (4.4641016, −0.2679492).',
              'Second move (60° more), applied to that new address: X″ = X cos 60° + Y sin 60° = 4.4641016 × 0.5 + (−0.2679492) × 0.8660254 = 2.2320508 − 0.2320508 = 2.0.',
              'Y″ = −X sin 60° + Y cos 60° = −4.4641016 × 0.8660254 + (−0.2679492) × 0.5 = −3.8660254 − 0.1339746 = −4.0.',
              'The two-step result: (4, 2) → (2, −4).',
              'Direct 90° move: X = x cos 90° + y sin 90° = 4 × 0 + 2 × 1 = 2, and Y = −x sin 90° + y cos 90° = −4 + 0 = −4 — identical.',
              'Hence the structural fact: rotating axes by θ₁ then θ₂ re-addresses exactly as one rotation by θ₁ + θ₂ — the machine composes, which is why the invariants could not care less how many small turns built the big one.',
            ],
            answer: 'Two-step (30° then 60°) and direct 90° both give (4, 2) → (2, −4): rotation of axes composes by adding angles.',
          },
          {
            q: 'The lines 2x + y = 0 and x − 2y = 0 are perpendicular (their slopes multiply to −1). Read both lines in a frame rotated by 30° and verify that the new slopes still multiply to −1 — perpendicularity is invariant.',
            solution: [
              'Transformed coefficients from Equation (2.25) at 30° (cos = 0.8660254, sin = 0.5): for 2x + y = 0, A₁ = 2 × 0.8660254 + 1 × 0.5 = 2.2320508 and B₁ = −2 × 0.5 + 1 × 0.8660254 = −0.1339746.',
              'New slope of the first line: m₁ = −A₁/B₁ = −2.2320508/(−0.1339746) = 16.6602540 (exactly 8 + 5√3).',
              'For x − 2y = 0: A₂ = 1 × 0.8660254 − 2 × 0.5 = −0.1339746 and B₂ = −1 × 0.5 − 2 × 0.8660254 = −2.2320508.',
              'New slope of the second line: m₂ = −A₂/B₂ = 0.1339746/(−2.2320508) = −0.0600231 (exactly −1/(8 + 5√3)).',
              'Multiply: m₁ · m₂ = 16.6602540 × (−0.0600231) = −1.0000000 — the product survives.',
              'Algebraically the product is −(2 cos θ + sin θ)(2 sin θ − cos θ)/[(2 sin θ − cos θ)(2 cos θ + sin θ)] = −1 for EVERY θ: the denominator and numerator cancel identically, so perpendicularity is a dot-product statement and no turn can break it.',
            ],
            answer: 'New slopes 16.6602540 and −0.0600231 (= 8 + 5√3 and −1/(8 + 5√3)); the product is −1 at 30° and identically −1 at every θ — perpendicularity is invariant.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The rotation machine (both directions)',
      latex: 'x = X\\cos\\theta - Y\\sin\\theta, \\quad y = X\\sin\\theta + Y\\cos\\theta \\qquad X = x\\cos\\theta + y\\sin\\theta, \\quad Y = -x\\sin\\theta + y\\cos\\theta',
      note: 'Equations (2.23) and (2.24): the forward machine mixes old-out-of-new, the inverse reads the projections onto the new axes; each is the other run at −θ, and their composition is the identity (cos²θ + sin²θ = 1). Pinned witness: (4, 2) → (4.4641016, −0.2679492) at 30°, round trip exact; (1, 1) → (1.4142136, 0) at 45°.',
    },
    {
      kind: 'formula',
      name: 'The transformed first-degree equation',
      latex: 'a(X\\cos\\theta - Y\\sin\\theta) + b(X\\sin\\theta + Y\\cos\\theta) + c = 0 \\;\\Longleftrightarrow\\; A\\,X + B\\,Y + c = 0',
      note: 'Equation (2.25) with A = a cos θ + b sin θ, B = −a sin θ + b cos θ, c unchanged: the constant never moves under a rotation of AXES (only a shift touches it). Kill B by tan θ = b/a → the perpendicular reading X = −c/A; kill A by tan θ = −a/b → the collapse Y = −c/B.',
    },
    {
      kind: 'formula',
      name: 'The coefficient norm identity',
      latex: 'A^{2} + B^{2} = a^{2} + b^{2} \\qquad \\Longrightarrow \\qquad d(O,\\, L) = \\frac{|c|}{\\sqrt{a^{2} + b^{2}}} \\text{ in every frame}',
      note: 'Equation (2.26): the cross-terms cancel in pairs and cos²θ + sin²θ = 1 collects the rest. The origin distance is rotation-invariant — the spine line holds 12/5 = 2.4 at every θ, and 2x + 3y − 6 = 0 holds 6/√13 = 1.6641006 at 30° as at 0°.',
    },
    {
      kind: 'formula',
      name: 'The rotated intercepts',
      latex: "A' = \\frac{c}{a\\cos\\theta + b\\sin\\theta}, \\qquad B' = \\frac{c}{-a\\sin\\theta + b\\cos\\theta}",
      note: 'Equation (2.27): intercepts MOVE under rotation — the spine line\u2019s 4, 3 became 2.6097871 and 6.1096635 at 30°. Only the constant c is shared between the frames; both denominators are the transformed coefficients of Equation (2.25).',
    },
    {
      kind: 'formula',
      name: 'The intercept invariant',
      latex: "\\frac{1}{a^{2}} + \\frac{1}{b^{2}} = \\frac{1}{p^{2}} = \\frac{1}{A'^{2}} + \\frac{1}{B'^{2}} \\qquad \\text{(so } p = 1\\Big/\\sqrt{\\tfrac{1}{a^{2}} + \\tfrac{1}{b^{2}}}\\text{)}",
      note: 'Equation (2.28): the sum of reciprocal intercept SQUARES is frame-blind because it equals 1/p² and p is an isometry reading. Witness: 1/16 + 1/9 = 25/144 = 0.1736111 in both frames of Figure F5; the shortcut computes p with no general form.',
    },
    {
      kind: 'formula',
      name: 'The invariant census (the chapter\u2019s closing register)',
      latex: '\\text{survive: distances, angles, parallelism, perpendicularity, degree, } p, \\; 1/a^{2} + 1/b^{2} \\qquad \\text{move: slopes, intercepts, } (a, b), \\text{ addresses}',
      note: 'The sorting principle: measurements (dot products) survive the isometry; addresses (frame readings) move. Composition: rotation by θ₁ then θ₂ acts as one rotation by θ₁ + θ₂ — the two-step witness (4, 2) → (2, −4) via 30° + 60° = 90°. Named, not taught: second-degree cross-terms are the conic chapters\u2019 ground.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'rotation of axes', def: 'The transformation in which both axes turn in the plane about the SAME origin through the SAME angle θ (counterclockwise positive), the unit and the perpendicularity untouched, and every point of the plane is re-addressed at once. It is the second rigid move of the frame (2.4\u2019s shift was the first), and its dictionary is Equations (2.23)–(2.24) — one machine read in both directions.' },
        { term: 'orthogonal transformation', def: 'A change of basis between orthonormal pairs — here from (1, 0), (0, 1) to (cos θ, sin θ), (−sin θ, cos θ) — which preserves the dot product and hence every length and angle built from it. The rotation of axes is the plane\u2019s orthogonal transformation par excellence, and the invariant census (Figure F7) is its consequence list.' },
        { term: 'old and new coordinates', def: 'The two honest addresses (x, y) and (X, Y) every point carries once the frame has turned: the old pair read on the old axes by perpendicular drops, the new pair read on the turned axes the same way. Neither is the true one — both are readings — and the machines translate between them with no residue, as the round trips certify.' },
        { term: 'the forward machine', def: 'Equation (2.23): x = X cos θ − Y sin θ, y = X sin θ + Y cos θ — the old coordinates as mixtures of the new. Used when a NEW address must be carried back to the old frame (exercise L4-3), and inside every line substitution, where it converts an equation\u2019s variables one at a time.' },
        { term: 'the inverse machine', def: 'Equation (2.24): X = x cos θ + y sin θ, Y = −x sin θ + y cos θ — the projections of the point onto the two new axes. The working direction of re-addressing; its sin-terms carry the opposite sign from the forward machine\u2019s, and mixing the two signs is the direction trap this lesson warns about.' },
        { term: 're-addressing', def: 'The act of computing a point\u2019s second address after the frame moves. It relocates nothing: (4, 2) → (4.4641016, −0.2679492) at 30° is a renaming, not a journey — the pinned witness of Figure F2, whose round trip returns (4, 2) exactly.' },
        { term: 'the collapse', def: 'The reading in which a line\u2019s equation reduces to Y = 0 because the frame was turned to lie along the line: x − y = 0 at 45° (witness (2, 2) → (2.8284271, 0)). Its cousin is the perpendicular reading X = p, earned when the frame\u2019s X-axis lies along the line\u2019s normal (tan θ = b/a; the spine line reads X = 12/5 = 2.4). Choosing θ to force either reading is the chapter\u2019s chief problem-solving move.' },
        { term: 'the intercept invariant', def: 'The frame-blind quantity 1/a² + 1/b² = 1/p² (Equation (2.28)): the intercepts a and b move under rotation (4, 3 → 2.6097871, 6.1096635 on the spine line at 30°), but their reciprocal-square sum stays 25/144 = 0.1736111 in every frame. Derived from the normal form in three lines; the exam\u2019s shortest route to a line\u2019s origin distance.' },
        { term: 'invariant', def: 'A quantity that every rotation of axes leaves untouched — the census: distances between points, angles between lines, parallelism, perpendicularity, the degree of the equation, the origin distance p, and the intercept sum. An invariant is a MEASUREMENT (a dot-product quantity); its opposite is an address (a frame reading) — slopes, intercepts, coefficients, coordinates — which the turn re-prices. The word names the chapter\u2019s deepest sorting principle.' },
        { term: 'isometry', def: 'A transformation that preserves distances. A rotation of axes is an isometry of the plane\u2019s description: it moves the ruler, not the objects, so every distance, angle and right angle reads the same after the turn (Figure F6\u2019s two panels show one unchanged drop). Algebraically: A² + B² = a² + b², Equation (2.26).' },
        { term: 'the cross-term honesty', def: 'The named boundary of this lesson: substituting Equations (2.23) into a SECOND-degree equation mixes X², XY and Y² (x·y acquires an XY term), and choosing θ to kill that cross-term is the conic chapters\u2019 method. At first degree no cross-term can be born — a linear substitution of a linear form is linear — which is why degree is an invariant and is promised in writing here.' },
        { term: 'the chapter synthesis', def: 'The closing arc of section (v): five lessons mapped as one journey (2.1 forms → 2.2 measurement → 2.3 family → 2.4 shift → 2.5 rotation), the spine line L: 3x + 4y − 12 = 0 read in all five languages (Table: slope −3/4; d((1, 2), L) = 1/5; pencil through (3/5, 8/5); 3X + 4Y + 6 = 0 from (2, 3); 25/144 and 12/5 forever), and the handoff to ch. 3\u2019s Pair of Straight Lines and the conic doorstep beyond.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The rotation machine was built from the projection picture and certified on the pinned witness: (4, 2) reads (4.4641016, −0.2679492) in the 30° frame, the round trip returning (4, 2) exactly, with the direction trap (axes turn, points stay) priced in a warning box. Lines were put through the machine: x − y = 0 collapsed to Y = 0 at 45° with witness (2, 2) → (2.8284271, 0), x + y = 1 read X = 0.7071068 = its own origin distance, and the general substitution (2.25) priced the new coefficients A and B with c untouched. The invariants were caught and proved: the coefficient norm A² + B² = a² + b², the origin distance 12/5 = 2.4 in every frame, and the intercept sum 25/144 = 0.1736111 holding while the intercepts themselves moved to 2.6097871 and 6.1096635. The census sorted everything: measurements survive, addresses move, degree is safe, and the cross-term ground was named for the conics and left honestly alone. And the chapter closed its own circle: one line, five lessons, one map — forms, measurement, family, shift, rotation — handed on to Pair of Straight Lines with the instrument complete. The frame is yours to turn now; nothing true will fall off when you do.',
    },

/* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}
