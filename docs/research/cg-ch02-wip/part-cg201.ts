import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* DLD slate palette — the ONLY colours permitted in every SVG below   */
/* ------------------------------------------------------------------ */
const cg201C = {
  ink: '#1e293b', // primary text
  mid: '#334155', // second-level text, heavy structure
  sec: '#64748b', // axes, secondary strokes
  light: '#94a3b8', // ticks, faint guides
  panel: '#e2e8f0', // panel fills
  blue: '#2563eb', // structure: the line itself
  green: '#059669', // drops, run/rise staircases, secondary structure
  violet: '#7c3aed', // accent: points, moving elements
  amber: '#d97706', // key pinned values
  red: '#dc2626', // right angles, warnings
  white: '#ffffff', // only inside filled bars / paint-order halos
}
const cg201Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg201 SVG helpers (plain text only — no $, minus is U+2212, no      */
/* carets; the halo variant strokes white BEHIND the glyph)            */
/* ------------------------------------------------------------------ */
const cg201Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg201C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg201Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg201Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg201C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg201Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg201C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg201Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg201C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg201Dot = (x: number, y: number, color = cg201C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg201Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg201Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords) */
const cg201Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = cg201C.amber, w = 1.8, ccw = false,
): string => {
  const q = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = q(a1)
  const [x2, y2] = q(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

const cg201RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = cg201C.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg201Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg201Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg201C.violet, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg201Line(sx, sy, ex, ey, color, w, dash) + cg201Head(x2, y2, ux, uy, color) +
    (both ? cg201Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const cg201Badge = (x: number, y: number, s: string, ring = cg201C.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${cg201C.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${cg201Font}" font-size="11.5" fill="${cg201C.ink}" text-anchor="middle" font-weight="700">${s}</text>`

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg201Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the slope staircase on (1,2) -> (4,6): run 3,      */
/* rise 4, m = 4/3. u = 44 px, origin (150, 428)                       */
/* ------------------------------------------------------------------ */
const cg201F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 428, u = 44
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE SLOPE STAIRCASE — RUN 3, RISE 4, m = 4/3 (TRUE TO SCALE)', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(56, OY, 706, OY, cg201C.sec, 2.4))
  p.push(cg201Head(710, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 468, OX, 56, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 52, 0, -1, cg201C.sec))
  p.push(cg201Txt(716, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(64, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 62, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 466, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  // ticks
  for (const k of [-1, 1, 2, 3, 4, 5, 6, 7]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, k < 0 ? '−1' : `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the line itself: y = 2 + (4/3)(x − 1), from (−1, −2/3) to (5.875, 8.5)
  p.push(cg201Line(X(-1), Y(-2 / 3), X(5.875), Y(8.5), cg201C.blue, 3))
  p.push(cg201Txt(560, 120, 'y = 2 + (4/3)(x − 1)', 12.5, cg201C.blue, 'middle', '700'))
  // the staircase: run then rise
  p.push(cg201Poly([[X(1), Y(2)], [X(4), Y(2)], [X(4), Y(6)]], cg201C.panel, 0.75, cg201C.green, 2.2, '6 4'))
  p.push(cg201RA(X(4), Y(2), -1, 0, 0, 1, 9, cg201C.red))
  p.push(cg201Txt(X(2.5), Y(2) + 20, 'run = 4 − 1 = 3', 12, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(X(4) + 12, Y(4), 'rise = 6 − 2 = 4', 12, cg201C.green, 'start', '700'))
  // witnesses
  p.push(cg201Dot(X(1), Y(2), cg201C.violet, 5.5))
  p.push(cg201Txt(X(1) - 10, Y(2) + 18, 'A (1, 2)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(4), Y(6), cg201C.violet, 5.5))
  p.push(cg201Txt(X(4) + 12, Y(6) - 6, 'B (4, 6)', 12, cg201C.ink, 'start', '700'))
  // badges + reading
  p.push(cg201Badge(560, 190, '1', cg201C.green))
  p.push(cg201Txt(584, 195, 'run = Δx = 3', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(560, 240, '2', cg201C.green))
  p.push(cg201Txt(584, 245, 'rise = Δy = 4', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(560, 290, '3', cg201C.amber))
  p.push(cg201Txt(584, 295, 'm = Δy/Δx = 4/3', 11.5, cg201C.ink, 'start', '700'))
  // footnotes
  p.push(cg201Txt(380, 492, 'slope = rise/run counted along the staircase: 4 up for every 3 across — the same 4/3 from ANY pair on the line', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 504, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the point-slope construction: P(x, y) sliding on   */
/* the 4/3 line through (1, 2); the ratio (y−2)/(x−1) held at 4/3.     */
/* u = 40 px, origin (140, 430)                                        */
/* ------------------------------------------------------------------ */
const cg201F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 140, OY = 430, u = 40
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE POINT–SLOPE CONSTRUCTION — (y − 2)/(x − 1) = 4/3 FOR EVERY P ON THE LINE', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(48, OY, 716, OY, cg201C.sec, 2.4))
  p.push(cg201Head(720, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 470, OX, 52, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 48, 0, -1, cg201C.sec))
  p.push(cg201Txt(726, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(56, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 60, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 468, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [1, 2, 3, 4, 5, 6, 7]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the line: y = 2 + (4/3)(x − 1) from (−0.75, 0) to (6.25, 9)
  p.push(cg201Line(X(-0.75), Y(0), X(6.25), Y(9), cg201C.blue, 3))
  p.push(cg201Txt(600, 100, 'the fixed point (1, 2)', 12, cg201C.blue, 'middle', '700'))
  p.push(cg201Txt(600, 116, 'and slope 4/3 pin the line', 12, cg201C.blue, 'middle', '700'))
  // the construction at P(5.5, 8)
  p.push(cg201Poly([[X(1), Y(2)], [X(5.5), Y(2)], [X(5.5), Y(8)]], cg201C.panel, 0.7, cg201C.green, 2, '6 4'))
  p.push(cg201RA(X(5.5), Y(2), -1, 0, 0, 1, 9, cg201C.red))
  p.push(cg201Txt(X(3.25), Y(2) + 20, 'x − 1 (run)', 12, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(X(5.5) + 10, Y(5), 'y − 2 (rise)', 12, cg201C.green, 'start', '700'))
  // points
  p.push(cg201Dot(X(1), Y(2), cg201C.violet, 6))
  p.push(cg201Txt(X(1) - 10, Y(2) + 20, 'P₁ (1, 2) — FIXED', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(5.5), Y(8), cg201C.violet, 6))
  p.push(cg201Txt(X(5.5) + 12, Y(8) - 4, 'P(x, y) — SLIDING', 12.5, cg201C.ink, 'start', '700'))
  p.push(cg201Arrow(X(5.5) + 6, Y(8) + 8, X(6.9), Y(8) + 34, cg201C.violet, 2))
  p.push(cg201Txt(X(6.9) + 8, Y(8) + 40, 'every landing keeps the ratio', 11, cg201C.violet, 'start', '600'))
  // the ratio callout
  p.push(cg201Badge(600, 220, 'm', cg201C.amber))
  p.push(cg201Txt(624, 226, '(y − 2)/(x − 1) = 4/3', 11.5, cg201C.ink, 'start', '700'))
  p.push(cg201Badge(600, 270, '1', cg201C.green))
  p.push(cg201Txt(624, 276, 'one point + one slope', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(600, 310, '2', cg201C.green))
  p.push(cg201Txt(624, 316, '= one whole line', 11.5, cg201C.ink, 'start', '600'))
  // footnotes
  p.push(cg201Txt(380, 494, 'the slope census: P on the line ⟺ the staircase from P₁ to P has rise/run = 4/3 — one equation, no exceptions', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 506, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the two-point determinant picture: the collinear   */
/* witness strip (1,2), (4,6), (7,10) with equal slope triangles.      */
/* u = 38 px, origin (110, 420)                                        */
/* ------------------------------------------------------------------ */
const cg201F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 110, OY = 420, u = 38
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE TWO-POINT CENSUS — THREE COLLINEAR WITNESSES, TWO EQUAL STAIRCASES', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(40, OY, 716, OY, cg201C.sec, 2.4))
  p.push(cg201Head(720, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 458, OX, 50, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 46, 0, -1, cg201C.sec))
  p.push(cg201Txt(726, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(48, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 58, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 456, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [1, 2, 3, 4, 5, 6, 7]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the line: y = 2 + (4/3)(x − 1) from (−0.75, 0) to (7, 10)
  p.push(cg201Line(X(-0.75), Y(0), X(7), Y(10), cg201C.blue, 3))
  p.push(cg201Txt(560, 84, 'one line through (1, 2)', 12.5, cg201C.blue, 'middle', '700'))
  p.push(cg201Txt(560, 102, 'with slope 4/3', 12.5, cg201C.blue, 'middle', '700'))
  // two equal staircases
  p.push(cg201Poly([[X(1), Y(2)], [X(4), Y(2)], [X(4), Y(6)]], cg201C.panel, 0.75, cg201C.green, 2, '6 4'))
  p.push(cg201Poly([[X(4), Y(6)], [X(7), Y(6)], [X(7), Y(10)]], cg201C.panel, 0.75, cg201C.green, 2, '6 4'))
  p.push(cg201RA(X(4), Y(2), -1, 0, 0, 1, 8, cg201C.red))
  p.push(cg201RA(X(7), Y(6), -1, 0, 0, 1, 8, cg201C.red))
  p.push(cg201Txt(X(2.5), Y(2) + 19, 'run 3', 11.5, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(X(5.5), Y(6) + 19, 'run 3', 11.5, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(X(4) + 9, Y(4), 'rise 4', 11.5, cg201C.green, 'start', '700'))
  p.push(cg201Txt(X(7) + 9, Y(8), 'rise 4', 11.5, cg201C.green, 'start', '700'))
  // the three witnesses
  p.push(cg201Dot(X(1), Y(2), cg201C.violet, 5.5))
  p.push(cg201Txt(X(1) - 9, Y(2) + 20, 'A (1, 2)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(4), Y(6), cg201C.violet, 5.5))
  p.push(cg201Txt(X(4) - 9, Y(6) + 20, 'B (4, 6)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(7), Y(10), cg201C.violet, 5.5))
  p.push(cg201Txt(X(7) + 12, Y(10), 'C (7, 10)', 12, cg201C.ink, 'start', '700'))
  // badges
  p.push(cg201Badge(560, 180, '1', cg201C.green))
  p.push(cg201Txt(584, 185, 'slope AB = 4/3', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(560, 225, '2', cg201C.green))
  p.push(cg201Txt(584, 230, 'slope BC = 4/3 — equal', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(560, 270, '3', cg201C.amber))
  p.push(cg201Txt(584, 275, 'determinant Δ = 0', 11.5, cg201C.ink, 'start', '700'))
  // footnotes
  p.push(cg201Txt(380, 484, 'collinearity = one slope read twice: the two staircases are congruent, so the determinant certificate collapses to 0', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 496, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the intercept triangle of 2x + 3y − 12 = 0:        */
/* cuts (6, 0) and (0, 4), slope read as −b/a = −2/3.                  */
/* u = 52 px, origin (250, 430)                                        */
/* ------------------------------------------------------------------ */
const cg201F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 430, u = 52
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE INTERCEPT TRIANGLE — 2x + 3y − 12 = 0 CUTS THE AXES AT (6, 0) AND (0, 4)', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(64, OY, 712, OY, cg201C.sec, 2.4))
  p.push(cg201Head(716, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 460, OX, 52, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 48, 0, -1, cg201C.sec))
  p.push(cg201Txt(722, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(72, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 60, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 458, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [-1, 1, 2, 3, 4, 5, 6]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, k < 0 ? '−1' : `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the intercept triangle (panel) and the line, extended a little
  p.push(cg201Poly([[X(0), Y(0)], [X(6), Y(0)], [X(0), Y(4)]], cg201C.panel, 0.72, cg201C.green, 2.2))
  p.push(cg201Line(X(-1), Y(14 / 3), X(7), Y(-2 / 3), cg201C.blue, 3))
  p.push(cg201RA(OX, OY, 1, 0, 0, 1, 9, cg201C.red))
  // intercept witnesses
  p.push(cg201Dot(X(6), Y(0), cg201C.violet, 5.5))
  p.push(cg201Txt(X(6) + 10, Y(0) + 20, 'A (6, 0)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(0), Y(4), cg201C.violet, 5.5))
  p.push(cg201Txt(X(0) - 10, Y(4) - 8, 'B (0, 4)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Txt(X(3), OY + 40, 'a = 6 — the x-intercept', 12, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(OX - 14, Y(2), 'b = 4 — the y-intercept', 12, cg201C.green, 'end', '700'))
  // slope reading
  p.push(cg201Badge(600, 180, '1', cg201C.amber))
  p.push(cg201Txt(624, 186, 'slope = −b/a = −4/6', 11.5, cg201C.ink, 'start', '700'))
  p.push(cg201Badge(600, 226, '2', cg201C.green))
  p.push(cg201Txt(624, 232, 'triangle legs 6 and 4', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(600, 266, '3', cg201C.green))
  p.push(cg201Txt(624, 272, 'area = ab/2 = 12', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Txt(600, 330, 'y = −(2/3)x + 4', 12.5, cg201C.blue, 'middle', '700'))
  // footnotes
  p.push(cg201Txt(380, 492, 'two cuts, one triangle: the intercepts name where the line crosses the axes, and −b/a reads the slope without any point', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 504, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the normal form of L: 3x + 4y − 12 = 0; foot N at  */
/* p = 12/5 = 2.4 along the direction (cos α, sin α) = (3/5, 4/5);     */
/* the 3-4-5 triangle scaled by 2.4/5 (legs 1.44, 1.92). u = 64 px,    */
/* origin (300, 380)                                                   */
/* ------------------------------------------------------------------ */
const cg201F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 380, u = 64
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE NORMAL FORM OF L — THE FOOT N AT p = 12/5 = 2.4000000 ALONG (3/5, 4/5)', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(120, OY, 712, OY, cg201C.sec, 2.4))
  p.push(cg201Head(716, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 440, OX, 56, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 52, 0, -1, cg201C.sec))
  p.push(cg201Txt(722, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(128, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 64, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 438, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4.5))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [1, 2, 3, 4]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the line L through (4, 0) and (0, 3), extended
  p.push(cg201Line(X(-0.64), Y(3.48), X(4.64), Y(-0.48), cg201C.blue, 3))
  p.push(cg201Txt(560, 130, 'L: 3x + 4y − 12 = 0', 12.5, cg201C.blue, 'middle', '700'))
  // the 3-4-5 triangle scaled by 2.4/5: legs 1.44 and 1.92
  p.push(cg201Poly([[X(0), Y(0)], [X(1.44), Y(0)], [X(1.44), Y(1.92)]], cg201C.panel, 0.72, cg201C.green, 2, '6 4'))
  p.push(cg201RA(X(1.44), Y(0), -1, 0, 0, 1, 9, cg201C.red))
  // the normal ON and the foot N
  p.push(cg201Line(OX, OY, X(1.44), Y(1.92), cg201C.amber, 3))
  p.push(cg201Dot(X(1.44), Y(1.92), cg201C.amber, 6))
  p.push(cg201Txt(X(1.44) + 12, Y(1.92) - 6, 'N (1.44, 1.92)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Halo(X(1) - 6, Y(0) + 40, '1.44 = p·cos α', 10.5, cg201C.green, 'end', '700'))
  p.push(cg201Txt(X(1.44) + 10, Y(0.96), '1.92 = p·sin α', 11.5, cg201C.green, 'start', '700'))
  p.push(cg201Halo(X(0.55), Y(1.45), 'p = 2.4', 11.5, cg201C.amber, 'end', '700'))
  // the angle α at O between X′OX and ON (screen: 0 to −53.13°)
  p.push(cg201Arc(OX, OY, 46, 0, -53.13, cg201C.amber, 2, true))
  p.push(cg201Txt(OX + 62, OY - 18, 'α', 12.5, cg201C.amber, 'middle', '700'))
  // intercept witnesses
  p.push(cg201Dot(X(4), Y(0), cg201C.violet, 5.5))
  p.push(cg201Txt(X(4) + 8, Y(0) + 20, '(4, 0)', 11.5, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(0), Y(3), cg201C.violet, 5.5))
  p.push(cg201Txt(X(0) + 10, Y(3) - 8, '(0, 3)', 11.5, cg201C.ink, 'start', '700'))
  // badges
  p.push(cg201Badge(600, 210, '1', cg201C.amber))
  p.push(cg201Txt(624, 216, 'cos α = 3/5 = 0.6', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(600, 252, '2', cg201C.amber))
  p.push(cg201Txt(624, 258, 'sin α = 4/5 = 0.8', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(600, 294, '3', cg201C.amber))
  p.push(cg201Txt(624, 300, 'p = 12/5 = 2.4000000', 11.5, cg201C.ink, 'start', '700'))
  // footnotes
  p.push(cg201Txt(380, 470, 'N is the foot of the perpendicular from the origin: |ON| = p, ON makes angle α with X′OX', 10.5, cg201C.ink, 'middle'))
  p.push(cg201Txt(380, 486, 'the 3-4-5 triangle scaled by 2.4/5 gives legs 1.44 and 1.92, hypotenuse 2.4 — the line read from its own normal', 10.5, cg201C.green, 'middle'))
  return cg201Svg(760, 498, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the parametric ray: from (2, 3) at θ = 60°, the    */
/* ±r witnesses (4.5, 7.3301270) and (−0.5, −1.3301270). u = 40 px,    */
/* origin (330, 400)                                                   */
/* ------------------------------------------------------------------ */
const cg201F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 330, OY = 400, u = 40
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE SYMMETRIC (PARAMETRIC) MACHINE — r SIGNED ALONG THE θ = 60° DIRECTION', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(130, OY, 714, OY, cg201C.sec, 2.4))
  p.push(cg201Head(718, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 480, OX, 56, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 52, 0, -1, cg201C.sec))
  p.push(cg201Txt(724, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(138, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 64, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 478, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [-1, 1, 2, 3, 4, 5, 6, 7]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, k < 0 ? '−1' : `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the whole line: from r = −6.2 to r = 6.2 about (2, 3)
  p.push(cg201Line(X(2 - 3.1), Y(3 - 5.3694), X(2 + 3.1), Y(3 + 5.3694), cg201C.blue, 3))
  p.push(cg201Txt(270, 352, 'one line,', 12.5, cg201C.blue, 'middle', '700'))
  p.push(cg201Txt(270, 370, 'two signed rays', 12.5, cg201C.blue, 'middle', '700'))
  // horizontal reference + the angle θ = 60° at P
  p.push(cg201Line(X(2), Y(3), X(2) + 190, Y(3), cg201C.light, 1.8, '5 4'))
  p.push(cg201Arc(X(2), Y(3), 56, 0, -60, cg201C.amber, 2, true))
  p.push(cg201Txt(X(2) + 74, Y(3) - 22, 'θ = 60°', 12, cg201C.amber, 'middle', '700'))
  // the base point
  p.push(cg201Dot(X(2), Y(3), cg201C.violet, 6))
  p.push(cg201Txt(X(2) - 12, Y(3) + 20, 'P₁ (2, 3)', 12.5, cg201C.ink, 'end', '700'))
  // r = +5 arrow and witness
  p.push(cg201Arrow(X(2), Y(3), X(4.5), Y(3 + 4.3301), cg201C.violet, 2.6))
  p.push(cg201Dot(X(4.5), Y(3 + 4.3301), cg201C.violet, 5.5))
  p.push(cg201Txt(X(4.5) + 12, Y(3 + 4.3301) - 4, 'r = +5 → (4.5, 7.3301270)', 12, cg201C.ink, 'start', '700'))
  // r = −5 arrow and witness
  p.push(cg201Arrow(X(2), Y(3), X(-0.5), Y(3 - 4.3301), cg201C.amber, 2.6))
  p.push(cg201Dot(X(-0.5), Y(3 - 4.3301), cg201C.amber, 5.5))
  p.push(cg201Txt(X(-0.5) - 12, Y(3 - 4.3301) + 4, 'r = −5 → (−0.5, −1.3301270)', 12, cg201C.ink, 'end', '700'))
  // badges
  p.push(cg201Badge(575, 200, '1', cg201C.green))
  p.push(cg201Txt(599, 206, 'x = 2 + r·cos θ', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(575, 240, '2', cg201C.green))
  p.push(cg201Txt(599, 246, 'y = 3 + r·sin θ', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(575, 296, '3', cg201C.amber))
  p.push(cg201Txt(599, 302, 'r > 0 forward, r < 0 back', 11.5, cg201C.ink, 'start', '700'))
  // footnotes (haloed: the line's lower reach passes behind them)
  p.push(cg201Halo(380, 502, 'the symmetric form (x − x₁)/cos θ = (y − y₁)/sin θ = r: one signed number r moves along the line, cos θ = 1/2, sin θ = √3/2', 10.5, cg201C.ink, 'middle', '600'))
  p.push(cg201Halo(380, 518, 'the two witnesses are 10 apart: 5 forward plus 5 backward — PQ = |r₁ − r₂| reads straight off the parameter', 10.5, cg201C.green, 'middle', '600'))
  return cg201Svg(760, 530, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the family pencil through (1, 2): the parallel     */
/* member 3x + 4y − 11 = 0 and the perpendicular member 4x − 3y + 2=0  */
/* against L itself. u = 46 px, origin (250, 330)                      */
/* ------------------------------------------------------------------ */
const cg201F7 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 330, u = 46
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE FAMILY PENCIL THROUGH (1, 2) — PARALLEL KEEPS COEFFICIENTS, PERPENDICULAR SWAPS THEM', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(110, OY, 714, OY, cg201C.sec, 2.4))
  p.push(cg201Head(718, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 444, OX, 52, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 48, 0, -1, cg201C.sec))
  p.push(cg201Txt(724, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(118, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 60, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 442, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  // L (blue): 3x + 4y = 12 from (−1, 3.75) to (5.33, −1)
  p.push(cg201Line(X(-1), Y(3.75), X(16 / 3), Y(-1), cg201C.blue, 3))
  p.push(cg201Txt(560, 92, 'L: 3x + 4y − 12 = 0', 12, cg201C.blue, 'middle', '700'))
  // parallel member (green): 3x + 4y = 11 from (−1, 3.5) to (5, −1)
  p.push(cg201Line(X(-1), Y(3.5), X(5), Y(-1), cg201C.green, 3))
  p.push(cg201Txt(596, 176, '3x + 4y − 11 = 0', 12, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(596, 194, 'parallel member — same a, b', 10.5, cg201C.green, 'middle', '600'))
  // perpendicular member (amber): y = (4x + 2)/3 from (−2, −2) to (4.5, 6.667)
  p.push(cg201Line(X(-2), Y(-2), X(4.5), Y(20 / 3), cg201C.amber, 3))
  p.push(cg201Txt(600, 58, '4x − 3y + 2 = 0', 12, cg201C.amber, 'middle', '700'))
  p.push(cg201Txt(600, 76, 'perpendicular member — (a, b) → (b, −a)', 10.5, cg201C.amber, 'middle', '600'))
  // the hinge point (1, 2) and the right angle
  p.push(cg201Dot(X(1), Y(2), cg201C.violet, 6))
  p.push(cg201Txt(X(1) + 14, Y(2) + 18, '(1, 2)', 12.5, cg201C.ink, 'start', '700'))
  p.push(cg201RA(X(1), Y(2), 0.8, 0.6, 0.6, -0.8, 11, cg201C.red))
  // badges
  p.push(cg201Badge(570, 240, '1', cg201C.green))
  p.push(cg201Txt(594, 246, 'parallel: ax + by + k = 0', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(570, 282, '2', cg201C.amber))
  p.push(cg201Txt(594, 288, '⊥ member: bx − ay + k = 0', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(570, 324, '3', cg201C.red))
  p.push(cg201Txt(594, 330, '(−3/4)·(4/3) = −1', 11.5, cg201C.ink, 'start', '700'))
  // footnotes
  p.push(cg201Txt(380, 470, 'all three lines are first-degree sentences; the family question is which coefficients may change without changing the direction', 10.5, cg201C.ink, 'middle'))
  p.push(cg201Txt(380, 486, 'the perpendicular member through (1, 2) coincides with the point–slope construction of slope 4/3 — two machines, one line', 10.5, cg201C.green, 'middle'))
  return cg201Svg(760, 498, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the conversion census: one line, 2x + 3y − 12=0,   */
/* read five ways around one true-to-scale picture. u = 48 px,         */
/* origin (280, 420)                                                   */
/* ------------------------------------------------------------------ */
const cg201F8 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 280, OY = 420, u = 48
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE CONVERSION CENSUS — ONE LINE 2x + 3y − 12 = 0, FIVE FORMS, ONE PICTURE', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(70, OY, 714, OY, cg201C.sec, 2.4))
  p.push(cg201Head(718, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 462, OX, 52, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 48, 0, -1, cg201C.sec))
  p.push(cg201Txt(724, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(78, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 60, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 460, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [-1, 1, 2, 3, 4, 5, 6]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, k < 0 ? '−1' : `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the line, extended: from (−1.5, 5) to (7.5, −1)
  p.push(cg201Line(X(-1.5), Y(5), X(7.5), Y(-1), cg201C.blue, 3))
  // the intercept triangle
  p.push(cg201Poly([[X(0), Y(0)], [X(6), Y(0)], [X(0), Y(4)]], cg201C.panel, 0.55, cg201C.green, 1.8, '5 4'))
  // intercept witnesses
  p.push(cg201Dot(X(6), Y(0), cg201C.violet, 5.5))
  p.push(cg201Txt(X(6) + 10, Y(0) + 20, '(6, 0)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(0), Y(4), cg201C.violet, 5.5))
  p.push(cg201Txt(X(0) + 12, Y(4) - 6, '(0, 4)', 12, cg201C.ink, 'start', '700'))
  // the normal foot N₂ = (24/13, 36/13) ≈ (1.8461538, 2.7692308)
  p.push(cg201Line(OX, OY, X(24 / 13), Y(36 / 13), cg201C.amber, 2.6))
  p.push(cg201Dot(X(24 / 13), Y(36 / 13), cg201C.amber, 5.5))
  p.push(cg201Txt(X(24 / 13) - 12, Y(36 / 13) + 16, 'N₂ (1.8461538, 2.7692308)', 11, cg201C.amber, 'end', '700'))
  p.push(cg201RA(X(24 / 13), Y(36 / 13), -0.5547, -0.8321, 0.8321, -0.5547, 10, cg201C.red))
  p.push(cg201Halo(OX + 42, OY - 58, 'p = 3.3282012', 11, cg201C.amber, 'middle', '700'))
  // the parametric arrow from (6, 0) along (−3, 2)/√13 to (3, 2)
  p.push(cg201Arrow(X(6), Y(0), X(3), Y(2), cg201C.violet, 2.4, '7 4'))
  p.push(cg201Txt(X(4.5), Y(0) + 52, 'parametric ray from (6, 0)', 11, cg201C.violet, 'middle', '700'))
  // the five census badges
  p.push(cg201Badge(610, 116, '1', cg201C.blue))
  p.push(cg201Txt(634, 122, 'general: 2x + 3y − 12 = 0', 11, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(610, 158, '2', cg201C.green))
  p.push(cg201Txt(634, 164, 'slope-intercept: y = −(2/3)x + 4', 11, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(610, 200, '3', cg201C.green))
  p.push(cg201Txt(634, 206, 'intercept: x/6 + y/4 = 1', 11, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(610, 242, '4', cg201C.amber))
  p.push(cg201Txt(634, 248, 'normal: p = 3.3282012,', 11, cg201C.ink, 'start', '600'))
  p.push(cg201Txt(634, 264, 'cos α = 0.5547002, sin α = 0.8320503', 11, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(610, 300, '5', cg201C.violet))
  p.push(cg201Txt(634, 306, 'parametric: from (6, 0), dir (−3, 2)/√13', 11, cg201C.ink, 'start', '600'))
  // footnotes
  p.push(cg201Txt(380, 492, 'five sentences, one geometric fact: every form carries the same line, each carrying a different working handle', 10.5, cg201C.ink, 'middle'))
  p.push(cg201Txt(380, 508, 'the census line is its own y-flavoured cousin of L — same machinery, fresh coefficients, all values engine-checked', 10.5, cg201C.green, 'middle'))
  return cg201Svg(840, 520, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — for Exercise 11: the ±r parametric census on   */
/* the θ = 60° ray from (2, 3). u = 36 px, origin (300, 340)           */
/* ------------------------------------------------------------------ */
const cg201S1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 340, u = 36
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 16, 'EXERCISE 11 — r = +5 AND r = −5 ON THE 60° RAY FROM (2, 3)', 12.5, cg201C.ink, 'middle', '700'))
  p.push(cg201Line(150, OY, 714, OY, cg201C.sec, 2))
  p.push(cg201Line(OX, 420, OX, 40, cg201C.sec, 2))
  p.push(cg201Txt(722, OY + 4, 'X', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 8, 48, 'Y', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 3.5))
  p.push(cg201Txt(OX - 8, OY + 16, 'O', 12, cg201C.mid, 'end', '700'))
  // the line from r = −5.6 to r = 5.8 about (2, 3)
  p.push(cg201Line(X(2 - 2.8), Y(3 - 4.8497), X(2 + 2.9), Y(3 + 5.0174), cg201C.blue, 2.6))
  p.push(cg201Line(X(2), Y(3), X(2) + 150, Y(3), cg201C.light, 1.6, '5 4'))
  p.push(cg201Arc(X(2), Y(3), 44, 0, -60, cg201C.amber, 1.8, true))
  p.push(cg201Txt(X(2) + 58, Y(3) - 16, '60°', 11.5, cg201C.amber, 'middle', '700'))
  // base point and witnesses
  p.push(cg201Dot(X(2), Y(3), cg201C.violet, 5.5))
  p.push(cg201Txt(X(2) - 10, Y(3) + 18, 'P₁ (2, 3)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Arrow(X(2), Y(3), X(4.5), Y(3 + 4.3301), cg201C.violet, 2.4))
  p.push(cg201Dot(X(4.5), Y(3 + 4.3301), cg201C.violet, 5))
  p.push(cg201Txt(X(4.5) + 10, Y(3 + 4.3301), 'Q (4.5, 7.3301270)', 11.5, cg201C.ink, 'start', '700'))
  p.push(cg201Arrow(X(2), Y(3), X(-0.5), Y(3 - 4.3301), cg201C.amber, 2.4))
  p.push(cg201Dot(X(-0.5), Y(3 - 4.3301), cg201C.amber, 5))
  p.push(cg201Txt(X(-0.5) - 10, Y(3 - 4.3301) + 4, 'P (−0.5, −1.3301270)', 11.5, cg201C.ink, 'end', '700'))
  p.push(cg201Txt(380, 440, 'PQ = |+5 − (−5)| = 10: the distance between two parametric points is the difference of their r values', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 452, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — for Exercise 12: the perpendicular bisector of */
/* A(2, 3), B(6, −5); midpoint M(4, −1), bisector x − 2y − 6 = 0.      */
/* u = 30 px, origin (280, 290)                                        */
/* ------------------------------------------------------------------ */
const cg201S2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 280, OY = 290, u = 30
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 16, 'EXERCISE 12 — THE PERPENDICULAR BISECTOR OF A(2, 3) AND B(6, −5)', 12.5, cg201C.ink, 'middle', '700'))
  p.push(cg201Line(90, OY, 714, OY, cg201C.sec, 2))
  p.push(cg201Line(OX, 440, OX, 34, cg201C.sec, 2))
  p.push(cg201Txt(722, OY + 4, 'X', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 8, 42, 'Y', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 3.5))
  p.push(cg201Txt(OX - 8, OY + 16, 'O', 12, cg201C.mid, 'end', '700'))
  // the bisector x − 2y − 6 = 0 from (−2, −4) to (14, 4)
  p.push(cg201Line(X(-2), Y(-4), X(14), Y(4), cg201C.blue, 2.6))
  p.push(cg201Txt(620, 130, 'x − 2y − 6 = 0', 12, cg201C.blue, 'middle', '700'))
  p.push(cg201Txt(620, 148, 'slope 1/2', 11, cg201C.blue, 'middle', '600'))
  // segment AB and midpoint M
  p.push(cg201Line(X(2), Y(3), X(6), Y(-5), cg201C.violet, 2.6))
  p.push(cg201Dot(X(2), Y(3), cg201C.violet, 5))
  p.push(cg201Txt(X(2) - 10, Y(3) - 6, 'A (2, 3)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(6), Y(-5), cg201C.violet, 5))
  p.push(cg201Txt(X(6) + 10, Y(-5) + 4, 'B (6, −5)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(4), Y(-1), cg201C.green, 5.5))
  p.push(cg201Txt(X(4) + 12, Y(-1) + 16, 'M (4, −1) — midpoint', 11.5, cg201C.green, 'start', '700'))
  // right angle between AB and the bisector at M
  p.push(cg201RA(X(4), Y(-1), 0.4472, -0.8944, 0.8944, 0.4472, 9, cg201C.red))
  p.push(cg201Txt(380, 462, 'MA = MB = √20 = 4.4721359: every point of the blue line is equidistant from A and B — that is the bisector defined', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 474, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — for Exercise 13: the altitude from A(1, 2) to  */
/* BC in triangle A(1,2), B(4,6), C(−2,3); foot H(0, 4).               */
/* u = 40 px, origin (250, 330)                                        */
/* ------------------------------------------------------------------ */
const cg201S3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 330, u = 40
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 16, 'EXERCISE 13 — THE ALTITUDE FROM A(1, 2) TO BC MEETS BC AT H(0, 4)', 12.5, cg201C.ink, 'middle', '700'))
  p.push(cg201Line(70, OY, 714, OY, cg201C.sec, 2))
  p.push(cg201Line(OX, 424, OX, 34, cg201C.sec, 2))
  p.push(cg201Txt(722, OY + 4, 'X', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 8, 42, 'Y', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 3.5))
  p.push(cg201Txt(OX - 8, OY + 16, 'O', 12, cg201C.mid, 'end', '700'))
  // triangle ABC
  p.push(cg201Poly([[X(1), Y(2)], [X(4), Y(6)], [X(-2), Y(3)]], cg201C.panel, 0.7, cg201C.violet, 2.2))
  // BC extended (blue): y = x/2 + 4 from (−4, 2) to (6, 7)
  p.push(cg201Line(X(-4), Y(2), X(6), Y(7), cg201C.blue, 2.6))
  p.push(cg201Txt(560, 60, 'BC: y = x/2 + 4', 12, cg201C.blue, 'middle', '700'))
  p.push(cg201Txt(560, 78, 'slope 1/2', 11, cg201C.blue, 'middle', '600'))
  // altitude from A (green, dashed): 2x + y = 4 from (−1, 6) to (1.5, 1)
  p.push(cg201Line(X(-1), Y(6), X(1.5), Y(1), cg201C.green, 2.4, '6 4'))
  p.push(cg201Txt(140, 100, 'altitude from A:', 11.5, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(140, 116, '2x + y − 4 = 0, slope −2', 11, cg201C.green, 'middle', '600'))
  // the vertices and the foot
  p.push(cg201Dot(X(1), Y(2), cg201C.violet, 5))
  p.push(cg201Txt(X(1) + 12, Y(2) + 16, 'A (1, 2)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(4), Y(6), cg201C.violet, 5))
  p.push(cg201Txt(X(4) + 12, Y(6), 'B (4, 6)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(-2), Y(3), cg201C.violet, 5))
  p.push(cg201Txt(X(-2) - 12, Y(3) + 4, 'C (−2, 3)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(0), Y(4), cg201C.amber, 6))
  p.push(cg201Halo(X(0) + 12, Y(4) - 8, 'H (0, 4)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201RA(X(0), Y(4), -0.8944, -0.4472, 0.4472, -0.8944, 9, cg201C.red))
  p.push(cg201Txt(380, 448, 'altitude slope = −1/(1/2) = −2; H solves 2x + y = 4 with x − 2y + 8 = 0 → H(0, 4), on the y-axis', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 460, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — for Exercise 14: the reflection-ray turn at    */
/* H(3.7320508, 0): incoming θ = −60°, reflected θ = +60°.             */
/* u = 44 px, origin (200, 300)                                        */
/* ------------------------------------------------------------------ */
const cg201S4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 300, u = 44
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 16, 'EXERCISE 14 — THE RAY TURNS AT H(3.7320508, 0): −60° IN, +60° OUT', 12.5, cg201C.ink, 'middle', '700'))
  p.push(cg201Line(80, OY, 714, OY, cg201C.sec, 2.2))
  p.push(cg201Head(718, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 396, OX, 36, cg201C.sec, 2))
  p.push(cg201Txt(724, OY + 4, 'X', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 8, 44, 'Y', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 3.5))
  p.push(cg201Txt(OX - 8, OY + 16, 'O', 12, cg201C.mid, 'end', '700'))
  // the incident ray from P(2, 3) down to H, then the reflected ray up
  p.push(cg201Arrow(X(2), Y(3), X(2 + Math.sqrt(3)), Y(0), cg201C.violet, 2.6))
  p.push(cg201Arrow(X(2 + Math.sqrt(3)), Y(0), X(2 + Math.sqrt(3) + 2.5), Y(2.5 * Math.sqrt(3)), cg201C.green, 2.6))
  // the normal at H (dashed) and the two 30° arcs
  p.push(cg201Line(X(2 + Math.sqrt(3)), OY, X(2 + Math.sqrt(3)), 120, cg201C.light, 1.6, '5 4'))
  p.push(cg201Arc(X(2 + Math.sqrt(3)), Y(0), 40, -90, -120, cg201C.amber, 1.8, false))
  p.push(cg201Arc(X(2 + Math.sqrt(3)), Y(0), 40, -90, -60, cg201C.amber, 1.8, true))
  p.push(cg201Txt(X(2 + Math.sqrt(3)) - 26, Y(0) - 42, '30°', 11, cg201C.amber, 'end', '700'))
  p.push(cg201Txt(X(2 + Math.sqrt(3)) + 26, Y(0) - 42, '30°', 11, cg201C.amber, 'start', '700'))
  // points
  p.push(cg201Dot(X(2), Y(3), cg201C.violet, 5))
  p.push(cg201Txt(X(2) - 10, Y(3) - 8, 'P (2, 3)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(2 + Math.sqrt(3)), Y(0), cg201C.amber, 6))
  p.push(cg201Txt(X(2 + Math.sqrt(3)) + 8, OY + 22, 'H (3.7320508, 0)', 11.5, cg201C.ink, 'start', '700'))
  // labels
  p.push(cg201Txt(190, 250, 'incident ray θ = −60°', 11.5, cg201C.violet, 'middle', '700'))
  p.push(cg201Txt(600, 120, 'reflected ray θ = +60°', 11.5, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(600, 138, '(vertical component flips sign)', 10.5, cg201C.green, 'middle', '600'))
  p.push(cg201Txt(380, 424, 'reflection in the x-axis: the signed vertical speed −√3/2 flips to +√3/2, the horizontal 1/2 survives — equal angles about the normal', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 436, title, desc, p)
}

/* >>> FIGURES-APPEND <<< */

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */
export const lessonCg201: Lesson = {
  id: 'cg-line-slope-and-the-forms-of-its-equation',
  number: '2.1',
  title: 'Slope and the Forms of a Line’s Equation',
  concepts: ['slope of a line', 'point-slope form', 'two-point form', 'intercept form', 'slope-intercept form', 'normal form', 'symmetric and parametric forms'],
  objectives: [
    'Compute the slope of a line from any two of its points by the difference ratio, read it as the tangent of the inclination, honour the vertical-line honesty that leaves the slope undefined, and certify parallel equality and perpendicular product −1 on the chapter witnesses 4/3 and −3/4',
    'Derive and operate the point–slope form y − y₁ = m(x − x₁) from the slope ratio itself, reduce it to the general first-degree equation, and handle the axis-parallel cases y = y₁ and x = x₁ where one of the two differences vanishes',
    'Assemble the two–point form from the equality of two slope readings, state its determinant condition, and turn the same identity into the collinearity test that admits the witness (7, 10) onto the line through (1, 2) and (4, 6)',
    'Define the x- and y-intercepts formally, derive the intercept form x/a + y/b = 1 from the axis pair (a, 0) and (0, b), read the slope −b/a straight off the intercepts, and witness the whole chain on 2x + 3y − 12 = 0',
    'Convert any first-degree equation to the normal form x cos α + y sin α = p by the signed division machine, extract p and the direction (cos α, sin α), and verify both witnesses p = 12/5 = 2.4000000 and p = 3.3282012',
    'Parametrise a line by direction cosines through the symmetric form (x − x₁)/cos θ = (y − y₁)/sin θ = r, land the ±r witnesses (4.5, 7.3301270) and (−0.5, −1.3301270), and classify the parallel and perpendicular members of a family',
  ],
  prerequisites: ['cg-axes-quadrants-and-the-address-of-a-point', 'cg-cartesian-coordinates', 'al-slope-the-steepness-theorem'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — from addresses to the line equation    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Chapter 1 taught this book to speak one language: the ordered pair. Its opening lesson, Axes, Quadrants and the Address of a Point, installed the frame, certified the dictionary, and gave every figure an address; its closing lessons built the first machines — the slope of a segment, the angle between two lines, the shift of origin. Through all of it the POINTS were the objects and the machinery moved them. This chapter turns the camera around: the LINE itself becomes the object of study, a single algebraic sentence — a first-degree equation in x and y — that names an infinity of points at once. The straight line is the simplest locus the plane owns, the only figure whose whole character fits into two coefficients and a constant, and it is the correct first citizen for a chapter called Straight Lines: every later tool of analytic geometry — distance from a point to a line, the angle between lines, bisectors, families, transformations — will be aimed at these sentences, so the sentences must first be built, form by form, and built to interconvert.',
    },
    {
      kind: 'para',
      text: 'The plan is seven moves. First, slope: the direction census — one number read from any two points, with the vertical-line honesty faced squarely and the parallel and perpendicular laws certified on the witnesses 4/3 and −3/4. Second, the point–slope form: one fixed point plus one slope, assembled directly from the slope ratio. Third, the two–point form: two points instead of a slope, with its determinant condition doubling as the collinearity test. Fourth, the intercepts: where the line cuts the axes, and the intercept form that reads a line off its two cuts. Fifth, the normal form: the line described by the length and direction of the perpendicular from the origin — the form distances will be computed from in the next lesson. Sixth, the symmetric (parametric) form: the line as a ray machine, position read by a single signed distance r. Seventh, the families: parallel members that keep coefficients and perpendicular members that swap them, closing with the conversion census — one line read in every form at once, the skill the whole chapter exists to install.',
    },

    /* -------------------------------------------------------------- */
    /* 1. SLOPE: THE DIRECTION CENSUS                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Slope: the Direction Census' },
    {
      kind: 'para',
      text: 'A line needs a direction before it needs an equation, and the plane already owns the right number for direction. Take any two distinct points P₁(x₁, y₁) and P₂(x₂, y₂) of a non-vertical line and build the difference ratio — the rise of the staircase between them divided by its run. The Algebra lesson Slope: the Steepness Theorem proved the fact that makes this census lawful: the ratio is the SAME for every choice of pair on the line, because the small staircases between consecutive points are all similar right triangles. So the ratio is not a property of the two points you happened to pick; it is a property of the line itself. That is why it earns a name of its own — the slope of the line — and why a single number m can stand for an entire direction. In this chapter the slope stops being a formula you occasionally evaluate and becomes the identity card of the line: every equation form below is a different way of wearing the same m.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Slope of a line',
      text: 'A non-vertical line is said to have slope m (also called gradient) if, for any two distinct points P₁(x₁, y₁) and P₂(x₂, y₂) on it, $m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{\\Delta y}{\\Delta x}$ — the same value for every pair of distinct points of the line. If θ is the angle the line makes with the positive x-axis, measured counterclockwise, then $m = \\tan\\theta$. Thus, a line is said to be determined in direction by its slope alone, and two distinct lines are parallel if and only if their slopes are equal.',
    },
    {
      kind: 'equation',
      latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{\\Delta y}{\\Delta x} = \\tan\\theta \\qquad (x_2 \\neq x_1) \\tag{2.1}',
      note: 'The slope census: the difference ratio is pair-independent on a non-vertical line, and the tangent reading ties it to the inclination θ. Engine witnesses: the pair (1, 2), (4, 6) gives m = 4/3 = 1.3333; the pair (−2, 3), (4, −1) gives m = −2/3 = −0.6666667 — one rising, one falling.',
    },
    {
      kind: 'figure',
      caption: 'The slope staircase, true to scale at 44 pixels per unit: from A(1, 2) to B(4, 6) the run is Δx = 3 and the rise is Δy = 4, so the slope is m = 4/3. The green staircase is drawn as one right triangle — run first, rise second — with the right angle marked at its corner. Every other pair of points on the blue line builds a staircase similar to this one: the ratio 4/3 belongs to the line, not to the pair. This is the line the whole chapter keeps returning to: its perpendicular cousin 4x − 3y + 2 = 0 through (1, 2) will be built twice, once from the point–slope form and once from the perpendicular-member machine, and the two constructions must agree.',
      svg: cg201F1(
        'The slope staircase from A(1, 2) to B(4, 6): run 3, rise 4, slope m = 4/3, with the blue line y = 2 + (4/3)(x − 1) drawn true to scale',
        'A coordinate frame with a blue line rising through the pinned witnesses A(1, 2) and B(4, 6). A green right-triangle staircase connects A to B: a horizontal run of 3 followed by a vertical rise of 4, the right angle marked in red. Badges read run = Δx = 3, rise = Δy = 4 and m = Δy/Δx = 4/3.',
      ),
    },
    {
      kind: 'para',
      text: 'The sign of m is a direction verdict, and the census reads it without any geometry beyond arithmetic. A positive slope rises to the right: walking along the line in the direction of increasing x, y climbs. A negative slope falls to the right. A slope of zero is neither — it is the honesty of the horizontal, a line along which y never changes no matter how far x walks, so every rise is 0. And the magnitude is a steepness verdict: slope 4/3 (inclination about 53.13°, the arctangent of 4/3) is steeper than slope 1, shallower than slope 2. The tangent reading m = tan θ bundles both verdicts into one trigonometric fact: θ between 0° and 90° gives positive tan, θ between 90° and 180° gives negative tan, θ = 0° gives tan 0° = 0 for the horizontal, and θ approaching 90° blows up — which is exactly the vertical case, and it deserves its own honest paragraph.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the two slope witnesses',
      steps: [
        'Take the census on the first witness pair: through P(1, 2) and Q(4, 6), the rise is $6 - 2 = 4$ and the run is $4 - 1 = 3$.',
        'So $m = \\dfrac{4}{3} = 1.3333$: positive, hence rising to the right; inclination $\\arctan(4/3) \\approx 53.13^\\circ$, the complementary angle of the 3-4-5 triangle.',
        'Now the second witness pair: through P(−2, 3) and Q(4, −1), the rise is $-1 - 3 = -4$ and the run is $4 - (-2) = 6$.',
        'So $m = \\dfrac{-4}{6} = -\\dfrac{2}{3} = -0.6666667$: negative, hence falling to the right; the sign and the magnitude each carry their own verdict.',
        'Check the pair-independence claim: from (1, 2) to (7, 10) — a third point the engine certifies lies on the same 4/3 line — the rise is 8 and the run 6, and $\\dfrac{8}{6} = \\dfrac{4}{3}$ again.',
      ],
      answer: 'Slopes 4/3 = 1.3333 and −2/3 = −0.6666667 on the two witness pairs; the third pair re-reads 4/3, confirming the ratio belongs to the line.',
    },
    {
      kind: 'para',
      text: 'The vertical honesty first. If x₁ = x₂ the run of the census is zero and the difference ratio (y₂ − y₁)/0 is not a number — it is undefined, and no algebraic cleverness rescues it. This is not a defect of the formula; it is a true fact about the plane: a vertical line has no finite steepness because its direction makes a 90° angle with the x-axis, and tan 90° does not exist. Geometry says it independently: a vertical line is PARALLEL to the y-axis, so it never rises relative to a run — it moves in x with y hanging free, the exact reverse of the horizontal case. The practical law is therefore two-sided and both sides matter: horizontal lines have slope 0 and vertical lines have undefined slope, and confusing the two is one of the classic examination errors. The definition box below prices the mistake; the Illustration after it runs the axis-parallel pair through (2, 3) so both cases live on the same point.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The vertical-line honesty',
      text: 'A vertical line — every point of it of the form (c, y) — has UNDEFINED slope: the census formula divides by x₂ − x₁ = 0, and tan θ at θ = 90° does not exist. A horizontal line — every point of the form (x, c) — has slope exactly 0: the numerator y₂ − y₁ vanishes while the run survives. The two statements are not interchangeable; “undefined” and “zero” are different verdicts, and each exam season the interchange costs marks.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the axis-parallel pair through (2, 3)',
      steps: [
        'The horizontal member through (2, 3) is the line y = 3: EVERY point of it has ordinate 3 and nothing else is forced.',
        'Census check on any pair, say (2, 3) and (7, 3): rise $= 3 - 3 = 0$, run $= 7 - 2 = 5$, so $m = 0/5 = 0$ — defined, and exactly zero.',
        'The vertical member through (2, 3) is the line x = 2: every point has abscissa 2.',
        'Census check on (2, 3) and (2, 9): rise $= 9 - 3 = 6$, run $= 2 - 2 = 0$ — the ratio 6/0 is undefined, and no pair on the line escapes it.',
        'So the two members through (2, 3) exhaust the axis-parallel cases: y = 3 with slope 0, x = 2 with no slope at all — and they are perpendicular to each other, a fact the slope product cannot certify here (one slope does not exist) but the geometry can.',
      ],
      answer: 'y = 3 has slope 0; x = 2 has undefined slope — the vertical honesty in one picture, both members pinned on (2, 3).',
    },
    {
      kind: 'para',
      text: 'With the census in hand, the two parallel-perpendicular laws of Chapter 1 become one-line certifications. Parallel lines make equal angles with the x-axis, so equal tangents — equal slopes — and conversely equal slopes with different anchors are parallel. Perpendicular lines have inclinations differing by exactly 90°, and the tangent subtraction formula converts that into the product law: the slopes of perpendicular lines multiply to −1, provided both slopes exist (the vertical-horizontal pair is perpendicular precisely when the census is silent, as Illustration 2 just showed). These laws are the direction-census dividend: they convert parallelism and perpendicularity — geometric existence statements — into equations among numbers, which is the currency every later chapter spends. On the chapter witnesses the product law reads perfectly: slope of L is −3/4, slope of the 4/3 line is 4/3, and $(-3/4) \\times (4/3) = -1$ exactly.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Slopes of parallel and perpendicular lines',
      text: 'Two non-vertical lines with slopes m₁ and m₂ are said to be parallel if and only if $m_1 = m_2$, and perpendicular if and only if $m_1 m_2 = -1$. Thus, a line of slope m is parallel to every line ax + by + k = 0 (which has slope $-a/b$) and perpendicular to every line of slope $-1/m$ — for L: 3x + 4y − 12 = 0 the slope is −3/4 and the perpendicular slope is 4/3, whose product is −1.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE POINT–SLOPE FORM                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Point–Slope Form' },
    {
      kind: 'para',
      text: 'One fixed point and one slope: that is the entire anatomy of a non-vertical line, and the point–slope form writes the anatomy down as a single sentence. The derivation is the shortest in this book because the slope census does all the work — the form is not a new fact at all, it is the census rearranged. Let P₁(x₁, y₁) be a fixed point and m a fixed slope. A point P(x, y) lies on the line through P₁ with slope m exactly when the staircase from P₁ to P has rise/run equal to m — that is, when (y − y₁)/(x − x₁) = m, for x ≠ x₁. Multiply through by the run and the quotient becomes a product: y − y₁ = m(x − x₁). The point P(x, y) is the only variable in that sentence, and it is free to be any point of the line — including x = x₁ itself, where the product form reads 0 = 0 and honestly admits the point P₁, which the quotient form had to exclude by construction.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The point–slope form',
      text: 'The equation of a non-vertical line is said to be in point–slope form if it is written as $y - y_1 = m(x - x_1)$, where (x₁, y₁) is a fixed point of the line and m is its slope. Thus, $P(x, y)$ lies on the line $\\iff y - y_1 = m(x - x_1)$ — the slope census rearranged so that the quotient (y − y₁)/(x − x₁) becomes a product and the fixed point is admitted without exception.',
    },
    {
      kind: 'derivation',
      title: 'The point–slope form, assembled from the census',
      statement: 'Claim: the line through the fixed point P₁(x₁, y₁) with slope m has equation y − y₁ = m(x − x₁), and every point satisfying the equation lies on the line.',
      steps: [
        {
          label: 'State the membership condition',
          explanation: 'By the definition of slope, a point P(x, y) with x ≠ x₁ lies on the line through P₁ with slope m exactly when the staircase ratio equals m.',
          formula: '\\frac{y - y_1}{x - x_1} = m \\qquad (x \\neq x_1)',
        },
        {
          label: 'Clear the denominator',
          explanation: 'Multiplying by the run (x − x₁) turns the quotient into a product — and the product form no longer needs the exclusion, because it is meaningful even at x = x₁.',
          formula: 'y - y_1 = m(x - x_1)',
        },
        {
          label: 'Admit the fixed point',
          explanation: 'At P = P₁ the equation reads 0 = 0, true. So the fixed point is included automatically — the form describes the whole line, anchor included.',
          formula: '(x, y) = (x_1, y_1): \\quad 0 = 0',
        },
        {
          label: 'Read off the degree',
          explanation: 'Expanding gives y − y₁ = mx − mx₁, a first-degree equation in x and y — a line, as promised. Every point of the line satisfies it (first step, reversed) and every solution of it is a point of the line (the steps run backward).',
          formula: 'mx - y + (y_1 - m x_1) = 0',
        },
      ],
      result: 'The point–slope form y − y₁ = m(x − x₁) is exactly the slope census with the denominator cleared — Equation (2.2) below — and it is the generator from which every other form in this lesson is derived.',
    },
    {
      kind: 'equation',
      latex: 'y - y_1 = m(x - x_1) \\tag{2.2}',
      note: 'The point–slope form. Engine witness: through (1, 2) with slope 4/3 it reads y − 2 = (4/3)(x − 1), which reduces to 4x − 3y + 2 = 0 — the same line the perpendicular-member machine builds in the final section.',
    },
    {
      kind: 'figure',
      caption: 'The point–slope construction, true to scale at 40 pixels per unit: the fixed point P₁(1, 2) anchors the line, the slope 4/3 fixes its direction, and the sliding point P(x, y) — drawn here at (5.5, 8) — must keep the staircase ratio (y − 2)/(x − 1) equal to 4/3 wherever it lands. The green right triangle shows the run x − 1 and the rise y − 2 from the anchor to the current position of P; the red square marks the right angle that makes the ratio a slope at all. One point plus one slope equals one whole line: that is the census count of the picture, and the badges restate it.',
      svg: cg201F2(
        'The point–slope construction on the line through (1, 2) with slope 4/3: the sliding point P(x, y) keeps (y − 2)/(x − 1) = 4/3',
        'A coordinate frame with the blue line y = 2 + (4/3)(x − 1). The fixed point P₁(1, 2) is marked; a green dashed right triangle runs from P₁ to the sliding point P at (5.5, 8), with run labelled x − 1 and rise labelled y − 2. A violet arrow suggests P sliding along the line, and badges restate the ratio and the one-point-one-slope census.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the point–slope witness line',
      steps: [
        'Anchor the machine: fixed point (1, 2), slope $m = 4/3$. The form reads $y - 2 = \\dfrac{4}{3}(x - 1)$.',
        'Clear the fraction by multiplying through by 3: $3y - 6 = 4x - 4$.',
        'Collect everything to one side: $4x - 3y + 2 = 0$ — the general first-degree form, Equation (2.2) reduced.',
        'Verify the anchor: $4(1) - 3(2) + 2 = 4 - 6 + 2 = 0$. Verify the slope witness: $4(4) - 3(6) + 2 = 16 - 18 + 2 = 0$.',
        'Verify the collinearity witness: $4(7) - 3(10) + 2 = 28 - 30 + 2 = 0$ — the point (7, 10) is admitted, exactly as the census promised.',
        'Read the slope back off the general form: $m = -a/b = -4/(-3) = 4/3$ — the same 4/3 the construction started with, closing the loop.',
      ],
      answer: 'y − 2 = (4/3)(x − 1) reduces to 4x − 3y + 2 = 0, which the engine certifies on (1, 2), (4, 6) and (7, 10).',
    },
    {
      kind: 'para',
      text: 'The axis-parallel cases now fall out of the form as honest degeneracies instead of exceptions to memorize. A horizontal line through (x₁, y₁) has slope m = 0, so the form reads y − y₁ = 0(x − x₁), which is y = y₁ — the run (x − x₁) becomes irrelevant, exactly as the horizontal demands. A vertical line through (x₁, y₁) cannot use the form at all, because it has no slope to insert; its equation is written directly from the census of the abscissa: x = x₁, the statement that the run never leaves zero. Both cases are first-degree equations — one in y only, one in x only — and both belong to the general family ax + by + c = 0: y = y₁ is 0·x + 1·y − y₁ = 0 and x = x₁ is 1·x + 0·y − x₁ = 0. The general form is the common envelope of every form in this lesson, and its slope reading m = −a/b (for b ≠ 0) is the conversion key the whole lesson runs on.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE TWO–POINT FORM                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Two–Point Form' },
    {
      kind: 'para',
      text: 'The slope census can be run backward: instead of a slope handed to you, TWO points handed to you — and the slope between them computed first. That is the whole idea of the two–point form. If P₁(x₁, y₁) and P₂(x₂, y₂) are two distinct points with x₁ ≠ x₂, the slope of the line through them is m = (y₂ − y₁)/(x₂ − x₁) by Equation (2.1), and then the point–slope form applied at P₁ finishes the job: y − y₁ = m(x − x₁) with that m inserted. Substituting and clearing the denominator gives the two–point form in its symmetric reading — the equation that treats P₁ and P₂ identically, as it must, since neither point deserves seniority. The cross-multiplied shape (y − y₁)(x₂ − x₁) = (y₂ − y₁)(x − x₁) is worth a second look: it says the staircase from P₁ to an arbitrary P has the same rise/run as the staircase from P₁ to P₂, which is precisely the statement that P, P₁ and P₂ are collinear.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The two–point form',
      text: 'The equation of a line is said to be in two–point form if it is written as $y - y_1 = \\dfrac{y_2 - y_1}{x_2 - x_1}(x - x_1)$, where (x₁, y₁) and (x₂, y₂) are two distinct points of the line with $x_1 \\neq x_2$. Thus, $P(x, y)$ lies on the line through $P_1$ and $P_2 \\iff (y - y_1)(x_2 - x_1) = (y_2 - y_1)(x - x_1)$ — the two staircases from P₁ to P and from P₁ to P₂ forced congruent.',
    },
    {
      kind: 'derivation',
      title: 'The two–point form and its determinant certificate',
      statement: 'Claim: the line through distinct P₁(x₁, y₁), P₂(x₂, y₂) (x₁ ≠ x₂) has two–point equation (y − y₁)(x₂ − x₁) = (y₂ − y₁)(x − x₁), equivalently the determinant condition Δ = 0 below.',
      steps: [
        {
          label: 'Compute the slope from the pair',
          explanation: 'The census formula (2.1) applied to the given pair yields the slope of the line — no additional data required.',
          formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
        },
        {
          label: 'Insert into the point–slope form',
          explanation: 'The point–slope form (2.2) anchored at P₁ with this slope gives the line — one derivation chained on the previous one.',
          formula: 'y - y_1 = \\frac{y_2 - y_1}{x_2 - x_1}(x - x_1)',
        },
        {
          label: 'Clear the denominator symmetrically',
          explanation: 'Multiplying both sides by (x₂ − x₁) puts the equation in the cross-multiplied form that names neither point first — the honest two-point sentence.',
          formula: '(y - y_1)(x_2 - x_1) = (y_2 - y_1)(x - x_1)',
        },
        {
          label: 'Expand and collect the determinant',
          explanation: 'Expanding and moving everything left gives x(y₁ − y₂) + y(x₂ − x₁) + (x₁y₂ − x₂y₁) = 0 — which is exactly the expansion of the 3-by-3 determinant with a row of the running point on top.',
          formula: '\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0',
        },
        {
          label: 'Read the collinearity corollary',
          explanation: 'A point (x, y) satisfies the equation exactly when it lies on the line through P₁ and P₂ — so the determinant vanishing is the general collinearity test for three points, with the third playing the role of the running point.',
          formula: '\\Delta = \\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0 \\iff \\text{collinear}',
        },
      ],
      result: 'The two–point form is the point–slope form with the slope computed on the spot, and its determinant shape doubles as the collinearity certificate used for the witness (7, 10) below.',
    },
    {
      kind: 'equation',
      latex: '\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0 \\tag{2.3}',
      note: 'The two–point determinant condition: three points are collinear exactly when this determinant vanishes. Engine witness: the rows (7, 10, 1), (1, 2, 1), (4, 6, 1) give Δ = 7(2 − 6) − 10(1 − 4) + (6 − 8) = −28 + 30 − 2 = 0 — collinear, on the 4/3 line.',
    },
    {
      kind: 'figure',
      caption: 'The two–point census picture, true to scale at 38 pixels per unit: the three engine witnesses A(1, 2), B(4, 6) and C(7, 10) sit on ONE blue line, and the two green staircases built from A to B and from B to C are congruent — run 3 and rise 4 twice over, the right angles marked. Equal staircases are the geometric content of the determinant condition: slope AB = 4/3 = slope BC means the three points cannot form a triangle. This is the collinearity reading of Equation (2.3) — one line, one census, no exceptions.',
      svg: cg201F3(
        'The collinear witness strip: A(1, 2), B(4, 6), C(7, 10) on one line with two congruent slope staircases (run 3, rise 4 each)',
        'A coordinate frame with the blue line y = 2 + (4/3)(x − 1) passing through the three violet witnesses A(1, 2), B(4, 6) and C(7, 10). Two green dashed staircases from A to B and from B to C each show run 3 and rise 4, right angles marked in red. Badges record the equal slopes and the vanishing determinant.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the two–point witness line, three ways',
      steps: [
        'Through (1, 2) and (4, 6): the slope is $m = \\dfrac{6 - 2}{4 - 1} = \\dfrac{4}{3}$, so the two–point form reads $y - 2 = \\dfrac{4}{3}(x - 1)$.',
        'Reduced: $4x - 3y + 2 = 0$ — the same sentence Illustration 3 produced by point–slope, as it must be.',
        'Determinant check on the third witness: with rows $(7, 10, 1)$, $(1, 2, 1)$, $(4, 6, 1)$ the expansion gives $7(2 - 6) - 10(1 - 4) + 1(6 - 8) = -28 + 30 - 2 = 0$.',
        'So (7, 10) is certified collinear — Equation (2.3) admits it, and indeed $4(7) - 3(10) + 2 = 0$ directly.',
        'Counter-witness for contrast: try (2, 3): $4(2) - 3(3) + 2 = 8 - 9 + 2 = 1 \\neq 0$ — one unit off the line, and the determinant refuses. The census detects a near-miss as easily as a hit.',
      ],
      answer: 'The two–point form through (1, 2), (4, 6) reduces to 4x − 3y + 2 = 0; the determinant admits (7, 10) and rejects (2, 3) by the residue 1.',
    },

    /* -------------------------------------------------------------- */
    /* 4. INTERCEPTS AND THE INTERCEPT FORM                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Intercepts and the Intercept Form' },
    {
      kind: 'para',
      text: 'Every non-vertical, non-horizontal line cuts each axis exactly once, and those two cuts deserve formal names because they are the fastest two-point description of a line the plane offers. The x-intercept is the abscissa of the point where the line crosses the x-axis — found by putting y = 0 in the equation; the y-intercept is the ordinate of the crossing point on the y-axis — found by putting x = 0. A line through (a, 0) and (0, b), with both a and b nonzero, is a line whose two points are handed over on a plate: the two–point form applied to that axis pair and simplified produces the most economical equation in this lesson, the intercept form. Its derivation is one breath: slope from (a, 0) to (0, b) is (b − 0)/(0 − a) = −b/a; the point–slope form anchored at (a, 0) reads y − 0 = −(b/a)(x − a); multiply by a, collect, and divide by ab to make both cuts appear as unit fractions — x/a + y/b = 1.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Intercepts and the intercept form',
      text: 'A line is said to have x-intercept a and y-intercept b if it meets X′OX at $(a, 0)$ and Y′OY at $(0, b)$; a line through both intercepts with $a \\neq 0, b \\neq 0$ is said to be in intercept form when written $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$. Thus, $P(x, y)$ lies on the line $\\iff \\dfrac{x}{a} + \\dfrac{y}{b} = 1$ — and the slope reads directly as $-b/a$ off the two cuts. A line through the origin, and a line parallel to an axis, admit NO intercept form: one or both of a, b vanish or fail to exist.',
    },
    {
      kind: 'derivation',
      title: 'The intercept form from the axis pair',
      statement: 'Claim: the line through (a, 0) and (0, b), a·b ≠ 0, has intercept equation x/a + y/b = 1, with slope −b/a.',
      steps: [
        {
          label: 'Slope from the axis pair',
          explanation: 'The census formula (2.1) on (a, 0) and (0, b): the rise is b − 0 and the run is 0 − a, so the slope is the negative ratio of the cuts — slope = −b/a.',
          formula: 'm = \\frac{b - 0}{0 - a} = -\\frac{b}{a}',
        },
        {
          label: 'Anchor the point–slope form at (a, 0)',
          explanation: 'Equation (2.2) at the x-axis cut: y − 0 = −(b/a)(x − a) — the line through the right cut with the right direction.',
          formula: 'y = -\\frac{b}{a}(x - a)',
        },
        {
          label: 'Clear and collect',
          explanation: 'Multiplying by a: ay = −bx + ab; moving the x-term left: bx + ay = ab.',
          formula: 'bx + ay = ab',
        },
        {
          label: 'Normalize by ab',
          explanation: 'Dividing by ab (nonzero by assumption) makes each cut appear as a unit fraction on the left and 1 on the right — the intercept form, with the symmetric reading that x/a alone reproduces the point (a, 0) and y/b alone reproduces (0, b).',
          formula: '\\frac{x}{a} + \\frac{y}{b} = 1',
        },
      ],
      result: 'The intercept form x/a + y/b = 1 — Equation (2.4) — is the two–point form wearing the axis pair, and the slope −b/a is readable before any point is substituted.',
    },
    {
      kind: 'equation',
      latex: '\\frac{x}{a} + \\frac{y}{b} = 1 \\qquad (a \\neq 0, \\; b \\neq 0) \\tag{2.4}',
      note: 'The intercept form. Engine witness: a = 6, b = 4 gives x/6 + y/4 = 1, which multiplies out to 2x + 3y − 12 = 0, cuts the axes at (6, 0) and (0, 4), and reads in slope–intercept style as y = −(2/3)x + 4 — slope −b/a = −4/6 = −2/3.',
    },
    {
      kind: 'figure',
      caption: 'The intercept triangle of the census line 2x + 3y − 12 = 0, true to scale at 52 pixels per unit: the line cuts the x-axis at A(6, 0) and the y-axis at B(0, 4), and the panel triangle with legs a = 6 and b = 4 is exactly the region the line fences off with the axes. The slope is read without any point: m = −b/a = −4/6 = −2/3, the negative ratio of the cuts — the line falls as it runs right, and the triangle’s hypotenuse shows it. Badge 3 records the triangle’s area ab/2 = 12, a quantity the next lesson will reuse when it computes areas from intercept data.',
      svg: cg201F4(
        'The intercept triangle of 2x + 3y − 12 = 0: cuts at (6, 0) and (0, 4), legs 6 and 4, slope −b/a = −2/3',
        'A coordinate frame with the blue line from (0, 4) to (6, 0) extended slightly both ways. The green-stroked panel triangle spans the origin, (6, 0) and (0, 4); the right angle at O is marked. Violet dots mark the two cuts, labels give a = 6 and b = 4, and badges read the slope −b/a = −4/6, the legs and the area 12.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — two intercept lines and their meeting point',
      steps: [
        'First line: intercepts $a = 6$, $b = 4$ — the engine line. Intercept form: $\\dfrac{x}{6} + \\dfrac{y}{4} = 1$; multiplied through by 12: $2x + 3y - 12 = 0$.',
        'Second line: intercepts $a = 3$, $b = 6$. Intercept form: $\\dfrac{x}{3} + \\dfrac{y}{6} = 1$; multiplied through by 6: $2x + y - 6 = 0$.',
        'Their intercept sums differ — $6 + 4 = 10$ against $3 + 6 = 9$ — so they are distinct lines; but each slope is read straight off its cuts: $-4/6 = -2/3$ for the first, $-6/3 = -2$ for the second.',
        'Solve the pair for the meeting point: subtract the second equation from the first: $(2x + 3y) - (2x + y) = 12 - 6$, so $2y = 6$ and $y = 3$; then $2x + 3 = 6$ gives $x = 3/2$.',
        'Verify the meeting point in BOTH intercept forms: $\\dfrac{3/2}{6} + \\dfrac{3}{4} = \\dfrac{1}{4} + \\dfrac{3}{4} = 1$ and $\\dfrac{3/2}{3} + \\dfrac{3}{6} = \\dfrac{1}{2} + \\dfrac{1}{2} = 1$ — both satisfied, so (3/2, 3) belongs to both lines.',
      ],
      answer: 'The lines x/6 + y/4 = 1 (2x + 3y = 12) and x/3 + y/6 = 1 (2x + y = 6) meet at (3/2, 3), verified in both intercept forms.',
    },
    {
      kind: 'para',
      text: 'One reading of the intercept form has earned a name of its own, because it is the form calculators and data plots speak natively. Solving x/a + y/b = 1 for y gives y = −(b/a)x + b: a slope m = −b/a and a constant term equal to the y-intercept c = b. The slope–intercept form y = mx + c is the working form of the whole lesson — it is the point–slope form anchored at (0, c), which is why the anchor is hidden in the constant. Its census reading: put x = 0 and the equation hands back y = c (the y-cut); put y = 0 and it hands back x = −c/m (the x-cut, which exists whenever m ≠ 0). For the engine line 2x + 3y − 12 = 0 the reading is y = −(2/3)x + 4 — slope −2/3, y-intercept 4, and the x-intercept −c/m = −4/(−2/3) = 6, the whole intercept triangle recovered from two numbers. Every conversion in the final census table passes through this form at least once, which is why the next Illustration drills it.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE NORMAL FORM                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Normal Form' },
    {
      kind: 'para',
      text: 'Every form so far described a line by points or slopes chosen on it. The normal form changes the anatomy completely: it describes the line by the ONE perpendicular dropped from the origin — a single segment whose length and direction together pin the line down. Drop the perpendicular from O onto the line, let N be its foot, and write p = |ON| for the length (always nonnegative) and α for the angle the segment ON makes with the positive x-axis. Then the direction of ON is the unit vector (cos α, sin α), the foot N is the point (p cos α, p sin α), and the line is precisely the set of points whose projection onto the ON direction equals p — because ON is perpendicular to the line, the component of any point of the line along ON is constant, equal to the length of ON itself. Unpacking that projection with the dot product gives the normal equation: x cos α + y sin α = p. Two numbers — p and α — and the line is fixed, the way a circle was fixed in Chapter 1 by one centre and one radius.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The normal form',
      text: 'A line is said to be in normal form if it is written as $x\\cos\\alpha + y\\sin\\alpha = p$, where $p$ is the length of the perpendicular from the origin to the line ($p \\geq 0$) and $\\alpha$ is the angle that perpendicular makes with the positive x-axis. Thus, $P(x, y)$ lies on the line $\\iff$ the projection of $(x, y)$ along the unit normal $(\\cos\\alpha, \\sin\\alpha)$ equals $p$. Every line admits a normal form; the normal direction is defined up to a sign, and the sign rule below fixes the choice so that $p$ comes out nonnegative.',
    },
    {
      kind: 'derivation',
      title: 'The conversion machine: general form to normal form',
      statement: 'Claim: any line ax + by + c = 0 (a, b not both zero) can be written in the normal form x cos α + y sin α = p by dividing through by ±√(a² + b²), the sign chosen to make the right side nonnegative.',
      steps: [
        {
          label: 'Move the constant across',
          explanation: 'Write the line as ax + by = −c, so the left side is the dot product of (x, y) with the fixed vector (a, b) — the normal vector, perpendicular to the line.',
          formula: 'a x + b y = -c',
        },
        {
          label: 'Measure the normal vector',
          explanation: 'The length of (a, b) is √(a² + b²). Dividing the equation by this length turns the normal vector into a UNIT vector — the only change allowed to an equation, multiplying by a nonzero constant.',
          formula: '\\frac{a}{\\pm\\sqrt{a^2+b^2}} x + \\frac{b}{\\pm\\sqrt{a^2+b^2}} y = \\frac{-c}{\\pm\\sqrt{a^2+b^2}}',
        },
        {
          label: 'Choose the sign by the sign rule',
          explanation: 'Choose the sign of the divisor so the right-hand side is nonnegative: if −c > 0 divide by +√(a² + b²); if −c < 0 divide by −√(a² + b²). Then the right side is p = |c|/√(a² + b²) ≥ 0, and the left coefficients are cos α and sin α — automatically a unit vector, since cos²α + sin²α = (a² + b²)/(a² + b²) = 1.',
          formula: '\\cos\\alpha = \\frac{a}{\\pm\\sqrt{a^2+b^2}}, \\quad \\sin\\alpha = \\frac{b}{\\pm\\sqrt{a^2+b^2}}, \\quad p = \\frac{|c|}{\\sqrt{a^2+b^2}}',
        },
        {
          label: 'Verify on the spine line L',
          explanation: 'For L: 3x + 4y − 12 = 0: √(3² + 4²) = 5 (the 3-4-5 triangle), and −c = 12 > 0, so divide by +5: cos α = 3/5 = 0.6, sin α = 4/5 = 0.8, p = 12/5 = 2.4000000 — the foot N = (2.4·0.6, 2.4·0.8) = (1.44, 1.92), exactly the triangle Figure F5 draws.',
          formula: '\\frac{3}{5}x + \\frac{4}{5}y = \\frac{12}{5}',
        },
      ],
      result: 'The conversion machine delivers x cos α + y sin α = p with p = |c|/√(a² + b²) — Equation (2.5) — and the sign rule guarantees p ≥ 0 every time; forgetting the sign choice is the classic error this form examines.',
    },
    {
      kind: 'equation',
      latex: 'x\\cos\\alpha + y\\sin\\alpha = p \\qquad \\left(p = \\frac{|c|}{\\sqrt{a^2+b^2}}\\right) \\tag{2.5}',
      note: 'The normal form. Two pinned witnesses: L: 3x + 4y − 12 = 0 gives cos α = 3/5, sin α = 4/5, p = 12/5 = 2.4000000; the census line 2x + 3y = 12 gives cos α = 2/√13 = 0.5547002, sin α = 3/√13 = 0.8320503, p = 12/√13 = 3.3282012.',
    },
    {
      kind: 'figure',
      caption: 'The normal form of the spine line L: 3x + 4y − 12 = 0, true to scale at 64 pixels per unit. The amber segment ON is the perpendicular from the origin to the line, with foot N at (1.44, 1.92): its length is p = 12/5 = 2.4000000 and its direction makes the angle α with the x-axis, cos α = 3/5 = 0.6 and sin α = 4/5 = 0.8. The green panel triangle is the 3-4-5 triangle scaled by 2.4/5 — legs 1.44 = p·cos α and 1.92 = p·sin α, hypotenuse 2.4 — and the red square at the base marks the right angle that makes ON a perpendicular drop. The intercept witnesses (4, 0) and (0, 3) of L sit on the blue line exactly as the intercept form predicts.',
      svg: cg201F5(
        'The normal form of L: 3x + 4y − 12 = 0 — the perpendicular ON of length p = 2.4 at angle α, cos α = 3/5, sin α = 4/5, foot N(1.44, 1.92)',
        'A coordinate frame with the blue line L through (4, 0) and (0, 3). The amber perpendicular runs from the origin to the foot N(1.44, 1.92), with the angle α marked at the origin. A green dashed triangle shows legs 1.44 and 1.92 and hypotenuse 2.4, right angle marked. Badges list cos α = 0.6, sin α = 0.8 and p = 12/5 = 2.4000000.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the normal form of the spine line L',
      steps: [
        'Write $L$ as $3x + 4y = 12$ and measure the normal vector: $\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$ — the 3-4-5 triangle.',
        'Since $-c = 12 > 0$, the sign rule says divide by $+5$: $\\dfrac{3}{5}x + \\dfrac{4}{5}y = \\dfrac{12}{5}$.',
        'Read the census: $\\cos\\alpha = 3/5 = 0.6$, $\\sin\\alpha = 4/5 = 0.8$, $p = 12/5 = 2.4000000$.',
        'Locate the foot: $N = (p\\cos\\alpha, p\\sin\\alpha) = (2.4 \\times 0.6, \\; 2.4 \\times 0.8) = (1.44, 1.92)$.',
        'Verify N on L: $3(1.44) + 4(1.92) = 4.32 + 7.68 = 12$ — and the segment ON has length $\\sqrt{1.44^2 + 1.92^2} = \\sqrt{2.0736 + 3.6864} = \\sqrt{5.76} = 2.4$ exactly.',
        'Cross-check with the distance idea: p is the distance of the origin from L, which the next lesson computes as $|c|/\\sqrt{a^2+b^2} = 12/5$ — the same number by a second road.',
      ],
      answer: 'L in normal form: (3/5)x + (4/5)y = 12/5, with cos α = 0.6, sin α = 0.8, p = 12/5 = 2.4000000 and foot N(1.44, 1.92).',
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the normal form of 2x + 3y = 12 and the sign rule at work',
      steps: [
        'The census line: $2x + 3y = 12$; the normal vector $(2, 3)$ has length $\\sqrt{13} = 3.6055513$.',
        'Here $c = -12$ (writing the line as $2x + 3y - 12 = 0$), so $-c = 12 > 0$: divide by $+\\sqrt{13}$.',
        'Normal form: $\\dfrac{2}{\\sqrt{13}}x + \\dfrac{3}{\\sqrt{13}}y = \\dfrac{12}{\\sqrt{13}}$, so $\\cos\\alpha = 2/\\sqrt{13} = 0.5547002$, $\\sin\\alpha = 3/\\sqrt{13} = 0.8320503$, $p = 12/\\sqrt{13} = 3.3282012$.',
        'Check the unit condition: $0.5547002^2 + 0.8320503^2 = 0.3076923 + 0.6923077 = 1$ — the divisor really did normalize the vector.',
        'Now flip the line to $-2x - 3y + 12 = 0$ — the SAME line, different signs. Here $-c = -12 < 0$, so the sign rule says divide by $-\\sqrt{13}$: the coefficients become $+2/\\sqrt{13}$ and $+3/\\sqrt{13}$ again and $p = 3.3282012$ again.',
        'That is the sign rule earning its keep: without it, dividing the flipped equation by $+\\sqrt{13}$ would give cos α = −0.5547002 and p = −3.3282012 — a NEGATIVE p, which the definition forbids. Same line, wrong sign, wrong form.',
      ],
      answer: '2x + 3y = 12 in normal form: cos α = 0.5547002, sin α = 0.8320503, p = 12/√13 = 3.3282012; the sign rule survives the sign-flip of the whole equation.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The sign rule is not optional',
      text: 'In the conversion to normal form, the divisor ±√(a² + b²) must be chosen so that the right side is NONNEGATIVE. A negative p is a formal contradiction — p is a length — and a p computed with the wrong sign pairs with a reflected angle (α + 180°), so both readings come out wrong together. Check by the shortcut: sign of the divisor = sign of −c.',
    },
    {
      kind: 'para',
      text: 'Why bother with a form that needs a square root and an angle, when the general form is cheaper to write? Because the normal form is the one that carries the distance in plain sight: p IS the distance of the origin from the line, and in the next lesson the distance of ANY point from ANY line will be computed by shifting this idea — move the point to the origin in your head and the same machine reads the answer. The normal form is also the form in which two parallel lines confess the gap between them: the parallel family 3x + 4y + k = 0 has every member at normal distance |k|/5 from the origin (the √(3² + 4²) = 5 denominator never changes), so the distance between 3x + 4y = 12 and 3x + 4y = 3 will be |12 − 3|/5 — arithmetic the family section below sets up. Chapter 2.2 will run this form hard; the conversion machine must be cold by then.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE SYMMETRIC (PARAMETRIC) FORM                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Symmetric (Parametric) Form' },
    {
      kind: 'para',
      text: 'The last form changes the variable itself. Instead of asking “which pairs (x, y) satisfy this equation?”, it asks “where do we stand after walking distance r along the line?” — and answers with a formula. Fix a point P₁(x₁, y₁) on the line and a direction angle θ, with direction cosines cos θ and sin θ (a unit vector in the direction of travel). A displacement of signed length r along that direction lands at the point whose coordinates add r·cos θ to the abscissa and r·sin θ to the ordinate: x = x₁ + r cos θ, y = y₁ + r sin θ. Eliminating r between the two gives the symmetric form (x − x₁)/cos θ = (y − y₁)/sin θ = r — two quotients equal to one parameter, which is why the form is called symmetric: x and y enter it identically. The parameter r is SIGNED: r > 0 lands forward along the θ-direction, r < 0 lands backward along the opposite ray, r = 0 stays at P₁. One number, the whole line.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The symmetric (parametric) form',
      text: 'A line through P₁(x₁, y₁) making angle θ with the positive x-axis is said to be in symmetric (or parametric) form when written $\\dfrac{x - x_1}{\\cos\\theta} = \\dfrac{y - y_1}{\\sin\\theta} = r$, equivalently $x = x_1 + r\\cos\\theta$, $y = y_1 + r\\sin\\theta$. Thus, every real $r$ names exactly one point of the line, the signed distance r from P₁ along the θ-direction — positive forward, negative backward — and two parametric points are |r₁ − r₂| apart along the line.',
    },
    {
      kind: 'equation',
      latex: '\\frac{x - x_1}{\\cos\\theta} = \\frac{y - y_1}{\\sin\\theta} = r, \\qquad x = x_1 + r\\cos\\theta, \\;\\; y = y_1 + r\\sin\\theta \\tag{2.6}',
      note: 'The symmetric (parametric) form. Engine witness: from (2, 3) at θ = 60°, r = 5 lands at (2 + 2.5, 3 + 5·0.8660254) = (4.5, 7.3301270) and r = −5 lands at (−0.5, −1.3301270) — the two ±r witnesses, 10 apart.',
    },
    {
      kind: 'figure',
      caption: 'The parametric machine, true to scale at 40 pixels per unit: the fixed point P₁(2, 3) with the horizontal reference dashed in, the angle θ = 60° marked from it, and the violet arrow running r = +5 forward to (4.5, 7.3301270) while the amber arrow runs r = −5 backward to (−0.5, −1.3301270). The forward step adds 5·cos 60° = 2.5 to the abscissa and 5·sin 60° = 4.3301270 to the ordinate; the backward step subtracts exactly the same pair — which is why the two witnesses are 10 apart and why the distance between two parametric points is the difference of their r values. One signed number r sweeps the entire line: that is the census power the form buys.',
      svg: cg201F6(
        'The parametric ray from (2, 3) at 60°: r = +5 lands at (4.5, 7.3301270), r = −5 at (−0.5, −1.3301270)',
        'A coordinate frame with the blue line through (2, 3) at inclination 60°. The violet arrow from P₁(2, 3) runs forward to Q(4.5, 7.3301270); the amber arrow runs backward to P(−0.5, −1.3301270). The 60° angle is marked from a dashed horizontal reference, and badges restate the coordinate updates x = 2 + r·cos θ and y = 3 + r·sin θ with the sign rule for r.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 8 — the ±r witnesses on the 60° ray',
      steps: [
        'Fix the machine: $P_1 = (2, 3)$ and $\\theta = 60^\\circ$, so $\\cos\\theta = 1/2$ and $\\sin\\theta = \\sqrt{3}/2 = 0.8660254$.',
        'Forward landing: $r = 5$ gives $x = 2 + 5 \\times \\tfrac{1}{2} = 4.5$ and $y = 3 + 5 \\times 0.8660254 = 3 + 4.3301270 = 7.3301270$.',
        'Backward landing: $r = -5$ flips BOTH steps: $x = 2 - 2.5 = -0.5$ and $y = 3 - 4.3301270 = -1.3301270$.',
        'So the pinned witness pair is $(4.5, 7.3301270)$ and $(-0.5, -1.3301270)$ — symmetric about $P_1$ in the parameter, not in the coordinates: their midpoint is $\\left(\\tfrac{4.5 - 0.5}{2}, \\tfrac{7.3301270 - 1.3301270}{2}\\right) = (2, 3) = P_1$, as it must be.',
        'Distance along the line: the two landings are $|5 - (-5)| = 10$ apart — and the direct distance check agrees: $\\sqrt{(4.5 + 0.5)^2 + (7.3301270 + 1.3301270)^2} = \\sqrt{25 + 75} = \\sqrt{100} = 10$.',
        'Direction cosines survive the sign: the displacement $(4.5 - 2, \\; 7.3301270 - 3) = (2.5, 4.3301270)$ is exactly $5 \\times (\\tfrac{1}{2}, \\tfrac{\\sqrt{3}}{2})$ — the parameter carries both the length and the direction at once.',
      ],
      answer: 'r = 5 lands at (4.5, 7.3301270), r = −5 at (−0.5, −1.3301270); the pair is 10 apart and symmetric about (2, 3) in the parameter.',
    },
    {
      kind: 'para',
      text: 'The parametric view reorganizes every earlier form as a special case of one machine. The direction cosines of the line can be taken as (−b, a)/√(a² + b²) from the general form ax + by + c = 0 — the normal vector (a, b) rotated a quarter turn, which is why the perpendicular member of a family swaps coefficients below. For the census line 2x + 3y = 12 the direction is (−3, 2)/√13, so cos θ = −0.8320503 and sin θ = 0.5547002: a direction cosines census on the same line the normal form dressed differently. And the form earns its keep in problems that walk along walls — reflections, shortest paths, ladder problems — because “walk r units along the line” is exactly what the parameter does. The final exercise set turns this crank on a reflection-ray problem and checks the turn geometrically.',
    },

    /* -------------------------------------------------------------- */
    /* 7. PARALLEL AND PERPENDICULAR MEMBERS                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Parallel and Perpendicular Members' },
    {
      kind: 'para',
      text: 'Everything in this lesson now converges on one question: given a line, produce the OTHER lines the problem wants — the parallel one through a given point, the perpendicular one through the same point. The answer is a coefficient census. In the general form ax + by + c = 0 the direction of the line is carried entirely by the ratio a : b; the constant c merely slides the line along its own direction. So holding (a, b) fixed and varying the constant produces the parallel family ax + by + k = 0 — infinitely many parallel members, one for each k, all with slope −a/b. And to turn a quarter-circle, rotate the normal vector (a, b) by 90°: the rotated normal is (b, −a), so the perpendicular family is bx − ay + k = 0, all members with slope b/a = −1/(−a/b) — the product law from the direction census, visible in the coefficients themselves. No slopes need be computed; the coefficients tell the whole story.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The two families of a line',
      text: 'Every line ax + by + c = 0 owns two infinite families: the parallel family $ax + by + k = 0$ (one member per constant k, each with slope $-a/b$) and the perpendicular family $bx - ay + k = 0$ (each with slope $b/a$, so $(-a/b) \\times (b/a) = -1$). Thus, a member through a given point $(x_1, y_1)$ is fixed by substituting the point to find $k$: for L: 3x + 4y − 12 = 0 the parallel member through (1, 2) is 3x + 4y − 11 = 0 and the perpendicular member is 4x − 3y + 2 = 0.',
    },
    {
      kind: 'example',
      title: 'Illustration 9 — the pencil through (1, 2), built twice',
      steps: [
        'Parallel member: keep the coefficients of $L$: $3x + 4y + k = 0$ and substitute $(1, 2)$: $3(1) + 4(2) + k = 0$, so $k = -11$ and the member is $3x + 4y - 11 = 0$.',
        'Check it: its slope is $-3/4$ — equal to the slope of $L$ — and it contains (1, 2), so it is exactly the parallel through (1, 2), parallel to $L$ and distinct from it (constants 11 against 12).',
        'Perpendicular member: swap and negate — $4x - 3y + k = 0$ — and substitute $(1, 2)$: $4(1) - 3(2) + k = 0$, so $k = 2$ and the member is $4x - 3y + 2 = 0$.',
        'Now the chapter’s small miracle: Illustration 3 built the line through (1, 2) with slope 4/3 by the point–slope form and got the SAME $4x - 3y + 2 = 0$.',
        'Why they must agree: the slope of $L$ is $-3/4$, so the perpendicular slope is $-1/(-3/4) = 4/3$ — the swap-and-negate machine and the product law are the same fact written in coefficients and in slopes respectively.',
        'The product check closes it: $(-3/4) \\times (4/3) = -1$ — perpendicularity certified both ways, and the witness (4, 6) sits on the perpendicular member too: $4(4) - 3(6) + 2 = 0$.',
      ],
      answer: 'Parallel member 3x + 4y − 11 = 0 and perpendicular member 4x − 3y + 2 = 0 through (1, 2); the latter coincides with the point–slope construction of slope 4/3.',
    },
    {
      kind: 'figure',
      caption: 'The family pencil through (1, 2), true to scale at 46 pixels per unit: the spine line L (blue), its parallel member 3x + 4y − 11 = 0 through (1, 2) (green), and its perpendicular member 4x − 3y + 2 = 0 through the same point (amber), with the right angle between the last two marked red at (1, 2). The parallel member keeps the coefficients (3, 4) and changes only the constant (12 to 11); the perpendicular member swaps them to (4, −3) — the coefficient census of the theorem box, drawn. Note how the perpendicular member also passes through (4, 6): the staircase witness of Figure F1 was a point of it all along.',
      svg: cg201F7(
        'The pencil through (1, 2): L (blue), the parallel member 3x + 4y − 11 = 0 (green) and the perpendicular member 4x − 3y + 2 = 0 (amber), right angle marked',
        'A coordinate frame with three lines: the blue spine line L: 3x + 4y − 12 = 0, the green parallel member through (1, 2), and the amber perpendicular member through (1, 2) rising steeply. The hinge point (1, 2) is a violet dot and the right angle between the parallel and perpendicular members is marked in red. Badges restate the family recipes and the slope product −1.',
      ),
    },
    {
      kind: 'para',
      text: 'One more property of the parallel family is worth parking here because the next lesson prices it: the members 3x + 4y + k = 0 are EQUIDISTANT in pairs with equal k-gaps. In normal form each member reads (3/5)x + (4/5)y = −k/5 after the sign rule, so the distance of the member with constant k from the origin is |k|/5 — the √(3² + 4²) = 5 in the denominator is the same for the whole family. The distance between 3x + 4y = 12 and 3x + 4y = 3 is therefore |12 − 3|/5 = 9/5 = 1.8, a one-line computation Chapter 2.2 will derive properly from the distance formula. This is the practical dividend of the normal form: parallel distance becomes subtraction of constants over a shared denominator.',
    },

    /* -------------------------------------------------------------- */
    /* 8. THE CONVERSION CENSUS                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Conversion Census' },
    {
      kind: 'para',
      text: 'The six forms are not six topics; they are one line wearing six outfits, and the exam asks you to change outfits at speed. The comparison table below states what each form NEEDS and what each form GIVES — the need and the guarantee — with the chapter’s own witnesses in the last column. Study the shape of the table rather than the rows: every form is a reparametrization of the same degree-one equation, so every conversion is algebra — multiply, divide, substitute, solve — and no conversion ever needs new geometry. The census line chosen for the second table and for Figure F8 is 2x + 3y − 12 = 0: a cousin of the spine line L with the same machinery but fresh coefficients, so the readings cannot be confused with L’s.',
    },
    {
      kind: 'table',
      caption: 'The six forms of the equation of a straight line — need, guarantee, and the chapter witness each carries',
      head: ['Form', 'Equation', 'Needs', 'Guarantees', 'Chapter witness'],
      rows: [
        ['Slope–intercept', 'y = mx + c', 'slope m and y-intercept c', 'instant slope and y-cut', '2x + 3y = 12 → y = −(2/3)x + 4'],
        ['Point–slope', 'y − y₁ = m(x − x₁)', 'one point and the slope', 'the line through the anchor', '(1, 2) with m = 4/3 → 4x − 3y + 2 = 0'],
        ['Two–point', 'determinant (2.3) = 0', 'two distinct points', 'the line plus the collinearity test', '(1, 2), (4, 6), (7, 10) collinear'],
        ['Intercept', 'x/a + y/b = 1', 'the two axis cuts', 'both intercepts, slope −b/a', 'x/6 + y/4 = 1 → 2x + 3y − 12 = 0'],
        ['Normal', 'x cos α + y sin α = p', 'length p and direction α of the perpendicular from O', 'distance p of the origin from the line', 'L: p = 12/5 = 2.4000000, cos α = 3/5, sin α = 4/5'],
        ['Symmetric (parametric)', '(x − x₁)/cos θ = (y − y₁)/sin θ = r', 'one point and direction angle θ', 'position by signed distance r', '(2, 3) at 60°: r = 5 → (4.5, 7.3301270)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The conversion census in one picture, true to scale at 48 pixels per unit: the line 2x + 3y − 12 = 0 drawn once, with all five non-general readings pinned to it in place. Badge 1 is the general sentence itself; badge 2 the slope–intercept reading y = −(2/3)x + 4; badge 3 the intercept reading x/6 + y/4 = 1 with the cuts (6, 0) and (0, 4) dotted in violet; badge 4 the normal reading with the perpendicular ON drawn to the foot N₂ at (1.8461538, 2.7692308), length p = 3.3282012, right angle marked; badge 5 the parametric reading from (6, 0) along the direction (−3, 2)/√13, arrowed toward (3, 2). One picture, five sentences — the census is the lesson.',
      svg: cg201F8(
        'The conversion census: the line 2x + 3y − 12 = 0 with its intercepts, normal foot N₂ and parametric direction all marked, five badges',
        'A coordinate frame with the blue line 2x + 3y − 12 = 0 through (6, 0) and (0, 4). The amber perpendicular from the origin meets the line at the foot N₂(1.8461538, 2.7692308) with the right angle marked; a violet dashed arrow from (6, 0) points along the direction (−3, 2)/√13. Five badges on the right list the general, slope–intercept, intercept, normal and parametric readings.',
      ),
    },
    {
      kind: 'table',
      caption: 'The conversion census of 2x + 3y − 12 = 0 — one line read six ways, every number engine-checked',
      head: ['Reading', 'Sentence', 'Pinned numbers'],
      rows: [
        ['General', '2x + 3y − 12 = 0', 'slope m = −a/b = −2/3 = −0.6666667'],
        ['Slope–intercept', 'y = −(2/3)x + 4', 'm = −2/3, c = 4'],
        ['Intercept', 'x/6 + y/4 = 1', 'cuts (6, 0) and (0, 4); triangle area 12'],
        ['Point–slope (anchored at (6, 0))', 'y − 0 = −(2/3)(x − 6)', 'reduces to 2x + 3y − 12 = 0'],
        ['Normal', '(2/√13)x + (3/√13)y = 12/√13', 'p = 3.3282012, cos α = 0.5547002, sin α = 0.8320503; foot N₂ (1.8461538, 2.7692308)'],
        ['Parametric (from (6, 0))', 'x = 6 − (3/√13) r, y = (2/√13) r', 'r = √13 = 3.6055513 lands at (3, 2), on the line'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 10 — one line, all six readings, one direction-cosines check',
      steps: [
        'General to slope–intercept: solve $2x + 3y = 12$ for $y$: $y = -\\dfrac{2}{3}x + 4$ — slope $-2/3 = -0.6666667$, y-intercept 4.',
        'Slope–intercept to intercept: put $y = 0$ for the x-cut: $x = 6$; put $x = 0$ for the y-cut: $y = 4$. So $\\dfrac{x}{6} + \\dfrac{y}{4} = 1$.',
        'To point–slope: anchor at the x-cut: $y - 0 = -\\dfrac{2}{3}(x - 6)$ — expand: $y = -\\dfrac{2}{3}x + 4$, the same sentence back again.',
        'To normal form: $\\sqrt{2^2 + 3^2} = \\sqrt{13}$ and $-c = 12 > 0$, so divide by $+\\sqrt{13}$: $p = 12/\\sqrt{13} = 3.3282012$, $\\cos\\alpha = 0.5547002$, $\\sin\\alpha = 0.8320503$.',
        'To parametric: the direction is $(-b, a)/\\sqrt{a^2+b^2} = (-3, 2)/\\sqrt{13}$ from the x-cut $(6, 0)$: $x = 6 - \\dfrac{3}{\\sqrt{13}} r$, $y = \\dfrac{2}{\\sqrt{13}} r$.',
        'Check the parametric census at $r = \\sqrt{13}$: $x = 6 - 3 = 3$, $y = 2$ — and $2(3) + 3(2) - 12 = 0$ certifies the landing point (3, 2) on the line.',
      ],
      answer: 'All six readings of 2x + 3y − 12 = 0 produced and cross-checked; the parametric machine lands on (3, 2) at r = √13 = 3.6055513.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The general form ax + by + c = 0 is the common envelope — every other form converts to it by expansion and to it from it by the census table.',
        'The slope–intercept form y = mx + c is the working form: read m = −a/b and c = −(c/a)… carefully — c here is the y-cut of the SOLVED form, not the constant of the general form.',
        'The point–slope and two–point forms are the constructors: they BUILD the equation from data, and the two–point determinant doubles as the collinearity test.',
        'The intercept form x/a + y/b = 1 is the axis-cuts specialist: triangle areas ab/2 and intercept sums come free.',
        'The normal form x cos α + y sin α = p is the distance specialist: p is the origin’s distance from the line, computed by the sign-ruled division by ±√(a² + b²).',
        'The symmetric (parametric) form is the motion specialist: one signed parameter r walks the line, and |r₁ − r₂| is distance along it.',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. THE VOCABULARY REGISTER                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Slope (gradient)', def: 'The pair-independent rise-over-run ratio m = Δy/Δx of a non-vertical line, equal to tan θ for inclination θ; the identity card of the line’s direction.' },
        { term: 'Inclination', def: 'The angle θ, measured counterclockwise from the positive x-axis to the line, in [0°, 180°); its tangent is the slope whenever the tangent exists.' },
        { term: 'Rise and run', def: 'The signed vertical change Δy and horizontal change Δx between two points of the line; the right-triangle legs every slope reading decomposes into.' },
        { term: 'Point–slope form', def: 'The sentence y − y₁ = m(x − x₁): a line named by one fixed point and its slope — the slope census with the denominator cleared.' },
        { term: 'Two–point form', def: 'The line equation built from two distinct points, equivalently the determinant condition of Equation (2.3), whose vanishing certifies collinearity of three points.' },
        { term: 'x-intercept / y-intercept', def: 'The abscissa of the crossing with the x-axis (found at y = 0) and the ordinate of the crossing with the y-axis (found at x = 0); a line through the origin has both zero and admits no intercept form.' },
        { term: 'Intercept form', def: 'x/a + y/b = 1 for a line cutting the axes at (a, 0) and (0, b), a·b ≠ 0; its slope reads −b/a before any point is substituted.' },
        { term: 'Slope–intercept form', def: 'y = mx + c: the line named by its slope and y-cut; the point–slope form anchored at (0, c).' },
        { term: 'Normal (from the origin)', def: 'The perpendicular segment from the origin to the line; its foot N has coordinates (p cos α, p sin α) when the line is in normal form.' },
        { term: 'Normal form', def: 'x cos α + y sin α = p with p ≥ 0 the length of the origin-perpendicular and α its direction angle; produced from ax + by + c = 0 by the sign-ruled division by ±√(a² + b²).' },
        { term: 'Direction cosines', def: 'The pair (cos θ, sin θ) — a unit vector in the line’s direction; from the general form they may be taken as (−b, a)/√(a² + b²).' },
        { term: 'Symmetric (parametric) form', def: '(x − x₁)/cos θ = (y − y₁)/sin θ = r: the line walked by one signed parameter r, with distance between points read as |r₁ − r₂|.' },
        { term: 'Parallel family', def: 'The infinite set ax + by + k = 0 sharing the line’s coefficients (a, b) and varying only the constant; all members have slope −a/b and paired distances differing by |Δk|/√(a² + b²).' },
        { term: 'Perpendicular member', def: 'A member of the family bx − ay + k = 0, obtained by swapping and negating the normal vector; its slope b/a makes the product with −a/b equal −1.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE EXAM REGISTER AND THE CHAPTER ARC                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Register and the Chapter Arc' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this sits in the examination',
      text: 'Straight Lines is the workhorse unit of JEE Main’s Coordinate Geometry block, and lesson 2.1 is its grammar: converting a line between forms, reading slopes, intercepts and normal distances from coefficients, and testing collinearity by determinant are all single-step scoring techniques. Expect the sign rule of the normal form, the −b/a intercept-slope reading, the |r₁ − r₂| parametric distance, and “find the parallel/perpendicular member through a point” as quick-fire items; the chapter’s later lessons build the distance, angle and family machinery on exactly this foundation.',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named: this lesson opened the Straight Lines arc by making the line itself the object — six forms, one census, all interconvertible. The arc now runs uphill through the measurement machinery: Angles, Distances and Concurrency (2.2) computes what these forms merely promise — the angle between two lines, the distance from a point to a line via the normal-form idea, the foot of a perpendicular and the concurrency test; The Family of Lines (2.3) promotes the pencil of Figure F7 from three lines to the general family L₁ + λL₂ = 0 and extracts fixed points from it; Shifting the Axes (2.4) and Rotation of Axes and the Invariants (2.5) move the frame itself and ask what survives the motion — closing the chapter where this lesson began, with forms that transform lawfully. Every one of those lessons will speak this lesson’s language without re-teaching it: the slope census, the sign rule, the two families, and the conversion table are now shared currency for the rest of Coordinate Geometry.',
    },

    /* -------------------------------------------------------------- */
    /* 11. THE QUIZ                                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The spine line L: 3x + 4y − 12 = 0 cuts the coordinate axes at which pair of points?',
          options: ['(12, 0) and (0, 12)', '(3, 0) and (0, 4)', '(4, 4) and (3, 3)', '(4, 0) and (0, 3)', '(0, 4) and (0, 3)'],
          answer: 3,
          explain: 'Put y = 0: 3x = 12 so x = 4, giving (4, 0); put x = 0: 4y = 12 so y = 3, giving (0, 3). Option 1 mistakes the constant for both cuts, option 2 reads the coefficients themselves, option 3 invents equal cuts, option 5 stacks both cuts on the y-axis — none of them satisfies 3x + 4y = 12 on both axes at once.',
        },
        {
          q: 'In the normal form of L: 3x + 4y − 12 = 0, the distance p of the origin from the line is',
          options: ['12/13 = 0.9230769', '5/12 = 0.4166667', '12/5 = 2.4000000', '12/25 = 0.48', '13/5 = 2.6'],
          answer: 2,
          explain: 'The conversion machine gives p = |c|/√(a² + b²) = 12/√(9 + 16) = 12/5 — the 3-4-5 triangle doing the work. Options 1 and 5 use 13 or 13/5 as if the coefficients were (2, 3) or inverted the ratio; option 4 squares the denominator; option 2 inverts p. Only 12/5 pairs with cos α = 3/5, sin α = 4/5.',
        },
        {
          q: 'A line is parametrised from (2, 3) at θ = 60°. The point at signed distance r = 5 along the forward ray is',
          options: ['(4.5, 7.3301270)', '(4.5, 6.3301270)', '(5.0, 7.3301270)', '(4.5, 7.5000000)', '(4.3301270, 7.5)'],
          answer: 0,
          explain: 'x = 2 + 5·cos 60° = 2 + 2.5 = 4.5 and y = 3 + 5·sin 60° = 3 + 4.3301270 = 7.3301270, exactly the engine value. Option 2 uses 1 for sin 60°, option 3 adds the whole r to x, option 4 rounds sin 60° to 0.9, option 5 swaps the cosine step into x and misplaces the offset into y.',
        },
        {
          q: 'The member of the family perpendicular to L: 3x + 4y − 12 = 0 that passes through (1, 2) is',
          options: ['3x + 4y − 11 = 0', '4x − 3y − 2 = 0', '3x − 4y + 5 = 0', '4x + 3y − 10 = 0', '4x − 3y + 2 = 0'],
          answer: 4,
          explain: 'The perpendicular family swaps and negates the normal vector: 4x − 3y + k = 0. Substituting (1, 2): 4 − 6 + k = 0, so k = 2 and the member is 4x − 3y + 2 = 0 — the same line the point–slope form built with slope 4/3. Option 1 is the parallel member (k = −11), option 2 flips the sign of k, options 3 and 4 rotate the normal vector incorrectly.',
        },
        {
          q: 'The slope of the spine line L: 3x + 4y − 12 = 0 is',
          options: ['3/4', '−4/3', '−3/4', '4/3', '−1'],
          answer: 2,
          explain: 'Solving for y: 4y = −3x + 12 gives y = −(3/4)x + 3, so m = −3/4 = −0.75 — negative because L falls to the right (its x-intercept 4 sits to the right of its y-intercept 3). The value 4/3 is the perpendicular slope, 3/4 drops the sign, −4/3 inverts the ratio, and −1 is no line’s slope here.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 12. THE EXERCISES — the ladder L1 to L6                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — fifteen questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Compute the slope of the line through (1, 2) and (4, 6), and the slope of the line through (−2, 3) and (4, −1). State for each whether the line rises or falls to the right.',
              solution: [
                'Take the first pair: rise $6 - 2 = 4$, run $4 - 1 = 3$.',
                'So $m_1 = 4/3 = 1.3333$ — positive, hence rising.',
                'Take the second pair: rise $-1 - 3 = -4$, run $4 - (-2) = 6$.',
                'So $m_2 = -4/6 = -2/3 = -0.6666667$ — negative, hence falling.',
                'Check the tangent reading: $\\arctan(4/3) \\approx 53.13^\\circ$ and $\\arctan(-2/3) \\approx -33.69^\\circ$, both consistent with the signs.',
              ],
              answer: 'm = 4/3 = 1.3333 (rising) and m = −2/3 = −0.6666667 (falling).',
            },
            {
              q: 'Write 2x + 3y − 12 = 0 in slope–intercept form, and read off the slope, the y-intercept and both axis cuts.',
              solution: [
                'Solve for $y$: $3y = -2x + 12$, so $y = -\\dfrac{2}{3}x + 4$.',
                'So the slope is $m = -2/3 = -0.6666667$ and the y-intercept is $c = 4$.',
                'For the x-cut put $y = 0$: $2x = 12$, so $x = 6$ — the cut $(6, 0)$.',
                'Cross-check the y-cut from the formula $-c/m = -4/(-2/3) = 6$ — consistent.',
                'So the intercept triangle has legs 6 and 4, area $\\dfrac{1}{2} \\times 6 \\times 4 = 12$.',
              ],
              answer: 'y = −(2/3)x + 4; slope −2/3 = −0.6666667, y-intercept 4, cuts (6, 0) and (0, 4).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the equation of the line through (1, 2) with slope 4/3, reduce it to the general form ax + by + c = 0, and verify the reduced equation on the point (4, 6).',
              solution: [
                'Point–slope form: $y - 2 = \\dfrac{4}{3}(x - 1)$.',
                'Multiply by 3: $3y - 6 = 4x - 4$.',
                'Collect: $4x - 3y + 2 = 0$ — general form with $a = 4$, $b = -3$, $c = 2$.',
                'Verify at (4, 6): $4(4) - 3(6) + 2 = 16 - 18 + 2 = 0$ — admitted.',
                'Read the slope back: $-a/b = -4/(-3) = 4/3$, the slope we started with.',
              ],
              answer: 'y − 2 = (4/3)(x − 1), reduced to 4x − 3y + 2 = 0; (4, 6) satisfies it exactly.',
            },
            {
              q: 'Show by TWO different methods that the points (1, 2), (4, 6) and (7, 10) are collinear.',
              solution: [
                'Method 1, slopes: $m_{AB} = \\dfrac{6 - 2}{4 - 1} = \\dfrac{4}{3}$ and $m_{BC} = \\dfrac{10 - 6}{7 - 4} = \\dfrac{4}{3}$.',
                'Equal slopes through the shared point B mean the same line — collinear.',
                'Method 2, determinant: $\\Delta = \\begin{vmatrix} 7 & 10 & 1 \\\\ 1 & 2 & 1 \\\\ 4 & 6 & 1 \\end{vmatrix} = 7(2 - 6) - 10(1 - 4) + 1(6 - 8) = -28 + 30 - 2 = 0$.',
                'A vanishing determinant is the collinearity certificate — certified twice.',
                'Consistency check: $4(7) - 3(10) + 2 = 0$ on the reduced line $4x - 3y + 2 = 0$.',
              ],
              answer: 'Both slopes equal 4/3 and the determinant is 0 — the three points are collinear on 4x − 3y + 2 = 0.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Two lines cut the axes with intercept sums a + b = 9: the first with intercepts 4 and 5, the second with intercepts 3 and 6. Write both in intercept form and reduce both to general form.',
              solution: [
                'First line: $a = 4$, $b = 5$, sum $9$. Intercept form: $\\dfrac{x}{4} + \\dfrac{y}{5} = 1$.',
                'Multiply by 20: $5x + 4y = 20$, i.e. $5x + 4y - 20 = 0$.',
                'Second line: $a = 3$, $b = 6$, sum $9$. Intercept form: $\\dfrac{x}{3} + \\dfrac{y}{6} = 1$.',
                'Multiply by 6: $2x + y = 6$, i.e. $2x + y - 6 = 0$.',
                'Their slopes read off the cuts: $-5/4 = -1.25$ and $-6/3 = -2$ — same intercept sum, different directions: the sum alone never fixes a line.',
              ],
              answer: 'x/4 + y/5 = 1 → 5x + 4y − 20 = 0, and x/3 + y/6 = 1 → 2x + y − 6 = 0; slopes −1.25 and −2.',
            },
            {
              q: 'Write the equations of the horizontal and vertical lines through (2, 3), give the slope of each, and explain why the slope product −1 test is silent on their perpendicularity.',
              solution: [
                'Horizontal member: every point has ordinate 3, so the line is $y = 3$.',
                'Its slope: on $(2, 3)$ and $(7, 3)$ the rise is 0 and the run 5, so $m = 0$.',
                'Vertical member: every point has abscissa 2, so the line is $x = 2$.',
                'Its slope: on $(2, 3)$ and $(2, 9)$ the run is 0 — the ratio $6/0$ is undefined.',
                'The product law needs BOTH slopes to exist; here one does not. The perpendicularity is geometric — the axes are perpendicular — and the silence of the product law is exactly the vertical honesty of the census.',
              ],
              answer: 'y = 3 (slope 0) and x = 2 (slope undefined); the product −1 test does not apply because one slope does not exist.',
            },
            {
              q: 'Show that L: 3x + 4y − 12 = 0 and the line 4x − 3y + 2 = 0 are perpendicular, using slopes; then verify that (1, 2) lies on the second line.',
              solution: [
                'Slope of $L$: $y = -\\dfrac{3}{4}x + 3$, so $m_1 = -3/4 = -0.75$.',
                'Slope of the second: $3y = 4x + 2$, so $y = \\dfrac{4}{3}x + \\dfrac{2}{3}$, giving $m_2 = 4/3 = 1.3333$.',
                'Product: $m_1 m_2 = (-3/4)(4/3) = -1$ exactly — perpendicular by the product law.',
                'Verify (1, 2) on the second line: $4(1) - 3(2) + 2 = 4 - 6 + 2 = 0$.',
                'So $4x - 3y + 2 = 0$ is the perpendicular member of $L$ through $(1, 2)$ — the product law and the substitution agree.',
              ],
              answer: '(−3/4)·(4/3) = −1, so the lines are perpendicular; and (1, 2) lies on 4x − 3y + 2 = 0.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Convert L: 3x + 4y − 12 = 0 to normal form, giving cos α, sin α and p; locate the foot N of the perpendicular from the origin and verify it lies on L.',
              solution: [
                'Measure the normal vector: $\\sqrt{3^2 + 4^2} = 5$ — the 3-4-5 triangle.',
                'Here $-c = 12 > 0$, so divide by $+5$: $\\dfrac{3}{5}x + \\dfrac{4}{5}y = \\dfrac{12}{5}$.',
                'Read: $\\cos\\alpha = 3/5 = 0.6$, $\\sin\\alpha = 4/5 = 0.8$, $p = 12/5 = 2.4000000$.',
                'Foot: $N = (p\\cos\\alpha, p\\sin\\alpha) = (1.44, 1.92)$.',
                'Verify on $L$: $3(1.44) + 4(1.92) = 4.32 + 7.68 = 12$ — N is on the line, and $|ON| = \\sqrt{1.44^2 + 1.92^2} = 2.4 = p$.',
              ],
              answer: '(3/5)x + (4/5)y = 12/5; cos α = 0.6, sin α = 0.8, p = 2.4000000, foot N(1.44, 1.92) verified on L.',
            },
            {
              q: 'Convert 2x + 3y = 12 to normal form, giving p and the direction to seven decimal places. Then convert the sign-flipped equation −2x − 3y + 12 = 0 and confirm the SAME normal form results.',
              solution: [
                'Normal length: $\\sqrt{2^2 + 3^2} = \\sqrt{13} = 3.6055513$.',
                'For $2x + 3y - 12 = 0$: $-c = 12 > 0$, divide by $+\\sqrt{13}$.',
                'So $\\cos\\alpha = 2/\\sqrt{13} = 0.5547002$, $\\sin\\alpha = 3/\\sqrt{13} = 0.8320503$, $p = 12/\\sqrt{13} = 3.3282012$.',
                'Unit check: $0.5547002^2 + 0.8320503^2 = 0.3076923 + 0.6923077 = 1$.',
                'For the flipped equation $-2x - 3y + 12 = 0$: $-c = -12 < 0$, so divide by $-\\sqrt{13}$ — the coefficients re-emerge as $+0.5547002$ and $+0.8320503$, and $p = 3.3282012$ again.',
                'The sign rule is what makes the two writings of one line share one normal form.',
              ],
              answer: 'cos α = 0.5547002, sin α = 0.8320503, p = 12/√13 = 3.3282012; the sign rule reproduces it from the sign-flipped equation.',
            },
            {
              q: 'Using the family machines, find the parallel and the perpendicular members of L: 3x + 4y − 12 = 0 that pass through (1, 2); then confirm the perpendicular member has slope 4/3.',
              solution: [
                'Parallel member: keep $(a, b) = (3, 4)$: $3x + 4y + k = 0$. Substituting $(1, 2)$: $3 + 8 + k = 0$, so $k = -11$ — the member $3x + 4y - 11 = 0$.',
                'Perpendicular member: swap and negate: $(4, -3)$: $4x - 3y + k = 0$. Substituting $(1, 2)$: $4 - 6 + k = 0$, so $k = 2$ — the member $4x - 3y + 2 = 0$.',
                'Slope check: $3y = 4x + 2$ gives $y = \\dfrac{4}{3}x + \\dfrac{2}{3}$ — slope $4/3$ as promised.',
                'Product check: $(-3/4) \\times (4/3) = -1$ — perpendicularity certified.',
                'The perpendicular member is exactly the point–slope construction through $(1, 2)$ with slope $4/3$: two machines, one line.',
              ],
              answer: 'Parallel member 3x + 4y − 11 = 0; perpendicular member 4x − 3y + 2 = 0 with slope 4/3, product −1 with L.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A line is parametrised from P₁(2, 3) at θ = 60°. Find the points at r = +5 and r = −5, and compute the distance between them two ways: by the parameter and by the distance formula.',
              figures: [
                {
                  caption: 'The ±r census on the 60° ray from (2, 3): Q(4.5, 7.3301270) forward, P(−0.5, −1.3301270) backward, PQ = 10.',
                  svg: cg201S1(
                    'Solution diagram: the points at r = 5 and r = −5 on the 60° line through (2, 3), ten units apart',
                    'A coordinate frame with the blue 60° line through P₁(2, 3). The violet arrow runs forward to Q(4.5, 7.3301270) and the amber arrow backward to P(−0.5, −1.3301270), with the 60° angle marked from a dashed horizontal.',
                  ),
                },
              ],
              solution: [
                'Direction cosines: $\\cos 60^\\circ = 1/2$, $\\sin 60^\\circ = \\sqrt{3}/2 = 0.8660254$.',
                'At $r = 5$: $x = 2 + 5(1/2) = 4.5$, $y = 3 + 5(0.8660254) = 7.3301270$ — the point $(4.5, 7.3301270)$.',
                'At $r = -5$: $x = 2 - 2.5 = -0.5$, $y = 3 - 4.3301270 = -1.3301270$ — the point $(-0.5, -1.3301270)$.',
                'By the parameter: the distance is $|r_1 - r_2| = |5 - (-5)| = 10$.',
                'By the formula: $\\sqrt{(4.5 + 0.5)^2 + (7.3301270 + 1.3301270)^2} = \\sqrt{25 + 75} = \\sqrt{100} = 10$ — the two roads agree.',
              ],
              answer: '(4.5, 7.3301270) and (−0.5, −1.3301270); the distance is 10 by the parameter and by the distance formula.',
            },
            {
              q: 'Find the equation of the perpendicular bisector of the segment joining A(2, 3) and B(6, −5), and verify that the midpoint M of AB lies on it.',
              figures: [
                {
                  caption: 'The perpendicular bisector of A(2, 3) and B(6, −5): midpoint M(4, −1), bisector x − 2y − 6 = 0 at right angles to AB.',
                  svg: cg201S2(
                    'Solution diagram: segment AB with midpoint M(4, −1) and the perpendicular bisector x − 2y − 6 = 0',
                    'A coordinate frame with the violet segment from A(2, 3) to B(6, −5), the green midpoint M(4, −1), and the blue bisector line x − 2y − 6 = 0 crossing AB at right angles, marked in red.',
                  ),
                },
              ],
              solution: [
                'Midpoint: $M = \\left(\\dfrac{2 + 6}{2}, \\dfrac{3 + (-5)}{2}\\right) = (4, -1)$.',
                'Slope of $AB$: $\\dfrac{-5 - 3}{6 - 2} = \\dfrac{-8}{4} = -2$.',
                'Perpendicular slope: $-1/(-2) = 1/2$ — the product $(-2)(1/2) = -1$.',
                'Bisector through $M$: $y + 1 = \\dfrac{1}{2}(x - 4)$; multiply by 2: $2y + 2 = x - 4$.',
                'Collect: $x - 2y - 6 = 0$ — the bisector.',
                'Verify $M$: $4 - 2(-1) - 6 = 4 + 2 - 6 = 0$ — the midpoint sits on its own bisector, as it must.',
                'Equidistance check: $MA = \\sqrt{4 + 16} = \\sqrt{20} = 4.4721359 = MB$.',
              ],
              answer: 'x − 2y − 6 = 0, through M(4, −1) with slope 1/2 against AB’s −2; MA = MB = √20 = 4.4721359.',
            },
            {
              q: 'In the triangle with vertices A(1, 2), B(4, 6), C(−2, 3), find the equation of the altitude from A to BC and the coordinates of its foot.',
              figures: [
                {
                  caption: 'The altitude from A(1, 2) to BC: slope −2 against BC’s 1/2, meeting at the foot H(0, 4).',
                  svg: cg201S3(
                    'Solution diagram: triangle ABC with the altitude from A meeting BC at the foot H(0, 4)',
                    'A coordinate frame with the triangle A(1, 2), B(4, 6), C(−2, 3) shaded lightly, the blue side BC extended, and the green dashed altitude 2x + y − 4 = 0 from A meeting BC at the amber foot H(0, 4), right angle marked.',
                  ),
                },
              ],
              solution: [
                'Slope of $BC$: $\\dfrac{3 - 6}{-2 - 4} = \\dfrac{-3}{-6} = \\dfrac{1}{2}$.',
                'Altitude slope: $-1/(1/2) = -2$ — the product $(1/2)(-2) = -1$.',
                'Altitude through $A(1, 2)$: $y - 2 = -2(x - 1)$, i.e. $2x + y - 4 = 0$.',
                'Side $BC$: through $B(4, 6)$ with slope $1/2$: $y = \\dfrac{1}{2}x + 4$, i.e. $x - 2y + 8 = 0$.',
                'Solve the pair $2x + y = 4$ and $x - 2y = -8$: from the first $y = 4 - 2x$; substitute: $x - 2(4 - 2x) = -8$, so $5x = 0$ and $x = 0$, $y = 4$.',
                'So the foot is $H(0, 4)$ — on the y-axis, and $2(0) + 4 - 4 = 0$ plus $0 - 8 + 8 = 0$ verify it on both lines.',
              ],
              answer: 'Altitude 2x + y − 4 = 0; the foot is H(0, 4), the y-axis cut of BC.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A ray leaves P(2, 3) travelling in the direction θ = −60° and reflects in the x-axis. Find where it strikes the x-axis, how far it has travelled to there, and the direction angle of the reflected ray.',
              figures: [
                {
                  caption: 'The reflection turn at H(3.7320508, 0): incoming θ = −60°, equal 30° angles about the normal, reflected θ = +60°.',
                  svg: cg201S4(
                    'Solution diagram: the ray from P(2, 3) at −60° striking the x-axis at H(3.7320508, 0) and reflecting at +60°',
                    'A coordinate frame with the violet incident arrow from P(2, 3) down to H(3.7320508, 0) on the x-axis, a dashed vertical normal at H with equal 30° arcs marked, and the green reflected arrow leaving at 60° above the axis.',
                  ),
                },
              ],
              solution: [
                'Parametrise the ray: $x = 2 + r\\cos(-60^\\circ) = 2 + \\dfrac{r}{2}$, $y = 3 + r\\sin(-60^\\circ) = 3 - \\dfrac{\\sqrt{3}}{2}r$.',
                'Strike the x-axis: $y = 0$ gives $r = \\dfrac{6}{\\sqrt{3}} = 2\\sqrt{3} = 3.4641016$.',
                'Landing point: $x = 2 + \\dfrac{3.4641016}{2} = 3.7320508$ — so $H = (3.7320508, 0)$, that is $(2 + \\sqrt{3}, 0)$.',
                'Travelled distance: $r = 2\\sqrt{3} = 3.4641016$.',
                'Reflection in the x-axis flips the signed vertical component: $\\sin(-60^\\circ) = -0.8660254$ becomes $+0.8660254$, while $\\cos = 0.5$ survives.',
                'So the reflected ray travels in the direction $\\theta = +60^\\circ$ — the angle of incidence equals the angle of reflection, $30^\\circ$ each about the vertical normal.',
              ],
              answer: 'It strikes H(3.7320508, 0) = (2 + √3, 0) after travelling 2√3 = 3.4641016, and leaves at θ = +60°.',
            },
            {
              q: 'Among the members of the parallel family 3x + 4y + k = 0, find all members whose intercept triangle with the axes has area 24, and write each in intercept form.',
              solution: [
                'Intercepts of the member: put $y = 0$: $x = -k/3$; put $x = 0$: $y = -k/4$.',
                'Triangle legs: $|-k/3|$ and $|-k/4|$, so the area is $\\dfrac{1}{2} \\cdot \\dfrac{|k|}{3} \\cdot \\dfrac{|k|}{4} = \\dfrac{k^2}{24}$.',
                'Set the area to 24: $\\dfrac{k^2}{24} = 24$, so $k^2 = 576$ and $k = \\pm 24$.',
                'For $k = -24$: the member $3x + 4y - 24 = 0$, intercepts $8$ and $6$, intercept form $\\dfrac{x}{8} + \\dfrac{y}{6} = 1$; area $\\dfrac{1}{2}(8)(6) = 24$ — checked.',
                'For $k = +24$: the member $3x + 4y + 24 = 0$, intercepts $-8$ and $-6$, intercept form $\\dfrac{x}{-8} + \\dfrac{y}{-6} = 1$; area again 24 — the mirror member through the third quadrant.',
                'Both are parallel to the spine line $L$ (same coefficients), at family distances $24/5 = 4.8$ from the origin on either side.',
              ],
              answer: 'k = ±24: 3x + 4y − 24 = 0 (cuts 8, 6) and 3x + 4y + 24 = 0 (cuts −8, −6), each with intercept-triangle area 24.',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 13. THE FORMULA CARDS                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'Slope of a line (the census)',
      latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1} = \\tan\\theta',
      note: 'The same value for every pair of distinct points of a non-vertical line; undefined when x₂ = x₁ (vertical), zero when y₂ = y₁ (horizontal).',
    },
    {
      kind: 'formula',
      name: 'Point–slope and slope–intercept',
      latex: 'y - y_1 = m(x - x_1) \\;\\Longleftrightarrow\\; y = mx + c',
      note: 'The constructor and the working form; c is the y-cut, and the intercepts read x = −c/m (x-cut, m ≠ 0) and y = c (y-cut).',
    },
    {
      kind: 'formula',
      name: 'Two–point determinant (collinearity)',
      latex: '\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0',
      note: 'The line through (x₁, y₁), (x₂, y₂) with the running point (x, y) on top; the condition vanishes exactly when the three points are collinear.',
    },
    {
      kind: 'formula',
      name: 'Intercept form',
      latex: '\\frac{x}{a} + \\frac{y}{b} = 1, \\qquad m = -\\frac{b}{a}',
      note: 'Cuts (a, 0) and (0, b), a·b ≠ 0; the intercept triangle has area ab/2; fails for lines through the origin and axis-parallel lines.',
    },
    {
      kind: 'formula',
      name: 'Normal form and the conversion machine',
      latex: 'x\\cos\\alpha + y\\sin\\alpha = p, \\qquad p = \\frac{|c|}{\\sqrt{a^2 + b^2}}',
      note: 'Divide ax + by + c = 0 by ±√(a² + b²), the sign chosen so the right side is nonnegative; the foot of the perpendicular is (p cos α, p sin α).',
    },
    {
      kind: 'formula',
      name: 'Symmetric (parametric) form',
      latex: '\\frac{x - x_1}{\\cos\\theta} = \\frac{y - y_1}{\\sin\\theta} = r',
      note: 'The signed distance r along the direction θ lands at (x₁ + r cos θ, y₁ + r sin θ); two parametric points are |r₁ − r₂| apart along the line.',
    },

    /* >>> TAIL-KEEPER — later blocks append above this line; keep the file closed <<< */
  ],
}
