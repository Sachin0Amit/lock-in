import type { Lesson } from '../../../src/data/library/types'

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



