import type { Lesson } from '../../../src/data/library/types'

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
