import type { Lesson } from '../../../src/data/library/types'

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
