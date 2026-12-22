import type { Lesson } from '../../../src/data/library/types'
/* SEAT 1 STAGE A — cg301 helpers + figure builders (orchestrator-written
 * after the wave deaths, per the ladder law; RUN 156). Pure SVG code — the
 * body file part-cg301-body.ts carries the Lesson object. */

const cg301C = {
  ink: '#1e293b',
  mid: '#334155',
  sec: '#64748b',
  light: '#94a3b8',
  panel: '#e2e8f0',
  blue: '#2563eb',
  green: '#059669',
  violet: '#7c3aed',
  amber: '#d97706',
  red: '#dc2626',
  white: '#ffffff',
}
const cg301Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg301Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg301C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg301Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg301Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg301C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg301Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg301C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg301Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg301C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg301Dot = (x: number, y: number, color = cg301C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg301Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg301Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg301Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg301Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg301C.violet, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg301Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg301Head(x2, y2, ux, uy, color)
}

const cg301Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const cg301Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg301Line(40, OY, W - 40, OY, cg301C.sec, 2.4))
  p.push(cg301Head(W - 36, OY, 1, 0, cg301C.sec))
  p.push(cg301Line(OX, H - 40, OX, 40, cg301C.sec, 2.4))
  p.push(cg301Head(OX, 36, 0, -1, cg301C.sec))
  p.push(cg301Txt(W - 34, OY + 5, 'X', 12.5, cg301C.mid, 'start', '700'))
  p.push(cg301Txt(46, OY + 20, 'X′', 12.5, cg301C.mid, 'start', '700'))
  p.push(cg301Txt(OX + 10, 44, 'Y', 12.5, cg301C.mid, 'start', '700'))
  p.push(cg301Txt(OX + 10, H - 36, 'Y′', 12.5, cg301C.mid, 'start', '700'))
  p.push(cg301Dot(OX, OY, cg301C.mid, 4))
  p.push(cg301Txt(OX - 10, OY + 18, 'O', 12.5, cg301C.mid, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 50 || X > W - 44) continue
    p.push(cg301Line(X, OY - 5, X, OY + 5, cg301C.light, 1.5))
    p.push(cg301Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg301C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 44) continue
    p.push(cg301Line(OX - 5, Y, OX + 5, Y, cg301C.light, 1.5))
    p.push(cg301Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg301C.sec, 'end'))
  }
}

const cg301Badge = (x: number, y: number, label: string, color = cg301C.amber): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg301C.white}" stroke="${color}" stroke-width="2"/>` +
  cg301Txt(x, y + 4, label, 10.5, cg301C.ink, 'middle', '700')

/* BODY F1 — the product of two lines: (2x+3y+1)(x−y+2)=0, members and
 * their crossing (−7/5, 3/5). u = 44, origin (240, 300). */
const cg301F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 240, OY = 300, u = 44
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Txt(380, 20, 'THE JOINT EQUATION NAMES BOTH LINES AT ONCE', 13, cg301C.ink, 'middle', '700'))
  cg301Axes(p, OX, OY, u, 760, 520, -4, 6, -3, 4)
  // blue member 2x+3y+1=0 through (−3.5, 2) and (2, −5/3)
  p.push(cg301Line(X(-3.5), Y(2), X(2), Y(-5 / 3), cg301C.blue, 3))
  p.push(cg301Txt(X(-3.5) + 8, Y(2) - 12, '2x + 3y + 1 = 0', 12.5, cg301C.blue, 'start', '700'))
  // green member x−y+2=0 through (−4, −2) and (3, 5)
  p.push(cg301Line(X(-4), Y(-2), X(3), Y(5), cg301C.green, 3))
  p.push(cg301Txt(X(3) - 10, Y(5) - 12, 'x − y + 2 = 0', 12.5, cg301C.green, 'end', '700'))
  // crossing (−7/5, 3/5)
  p.push(cg301Dot(X(-7 / 5), Y(3 / 5), cg301C.violet, 5.5))
  p.push(cg301Halo(X(-7 / 5) + 12, Y(3 / 5) + 20, 'P(−7/5, 3/5)', 11.5, cg301C.violet, 'start', '700'))
  p.push(cg301Rect(180, 462, 400, 34, cg301C.panel, 0.75, cg301C.amber, 1.8))
  p.push(cg301Txt(380, 484, '(2x + 3y + 1)(x − y + 2) = 0 — one equation, two lines', 12.5, cg301C.ink, 'middle', '700'))
  return cg301Svg(760, 520, title, desc, p)
}

/* BODY F2 — the two splitting methods card. */
const cg301F2 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg301Txt(380, 22, 'TWO ROADS TO THE MEMBER LINES', 13, cg301C.ink, 'middle', '700'))
  // left panel: quadratic in x
  p.push(cg301Rect(40, 52, 330, 340, cg301C.panel, 0.6, cg301C.blue, 2.2))
  p.push(cg301Txt(205, 84, 'METHOD 1 — QUADRATIC IN x', 12.5, cg301C.blue, 'middle', '700'))
  const steps1 = [
    'Read the pair as ax² + (2hy + 2g)x',
    '      + (by² + 2fy + c) = 0 — a',
    'quadratic in x with y as parameter.',
    'Solve by the discriminant rule:',
    'the discriminant must be a perfect',
    'square in y for a real pair.',
    'The ± branches give x = m₁y + c₁',
    'and x = m₂y + c₂ — the members.',
  ]
  steps1.forEach((s, i) => p.push(cg301Txt(64, 116 + i * 28, s, 11.5, cg301C.mid, 'start')))
  p.push(cg301Badge(66, 116, '1', cg301C.blue))
  // right panel: match constants
  p.push(cg301Rect(390, 52, 330, 340, cg301C.panel, 0.6, cg301C.green, 2.2))
  p.push(cg301Txt(555, 84, 'METHOD 2 — MATCH CONSTANTS', 12.5, cg301C.green, 'middle', '700'))
  const steps2 = [
    'Factor the homogeneous part:',
    'ax² + 2hxy + by² = (l₁x + m₁y)',
    '      (l₂x + m₂y) — the slopes first.',
    'Write (l₁x + m₁y + A)(l₂x + m₂y + B)',
    'with unknown constants A, B.',
    'Expand; match x, y and constant',
    'against the given equation.',
    'A and B fall out — the members too.',
  ]
  steps2.forEach((s, i) => p.push(cg301Txt(414, 116 + i * 28, s, 11.5, cg301C.mid, 'start')))
  p.push(cg301Badge(416, 116, '2', cg301C.green))
  p.push(cg301Txt(380, 424, 'Both roads arrive at the same two first-degree factors — pick the faster one per example', 11.5, cg301C.sec, 'middle'))
  return cg301Svg(760, 460, title, desc, p)
}

/* BODY F3 — the point of intersection: the W2 pair (x+2y−1)(2x+y+3)=0
 * and the two partial-derivative lines, all meeting at (−7/3, 5/3).
 * u = 40, origin (280, 260). */
const cg301F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 280, OY = 260, u = 40
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Txt(380, 20, 'THE PARTIAL-DERIVATIVE PAIR MEETS AT THE CROSSING', 13, cg301C.ink, 'middle', '700'))
  cg301Axes(p, OX, OY, u, 760, 520, -5, 5, -5, 4)
  p.push(cg301Line(X(-3), Y(2), X(5), Y(-2), cg301C.blue, 3)) // x+2y−1=0
  p.push(cg301Txt(X(5) - 6, Y(-2) - 12, 'x + 2y − 1 = 0 (member)', 12, cg301C.blue, 'end', '700'))
  p.push(cg301Line(X(-4), Y(5), X(1.5), Y(-6), cg301C.green, 3)) // 2x+y+3=0
  p.push(cg301Txt(X(-4) + 8, Y(5) - 10, '2x + y + 3 = 0 (member)', 12, cg301C.green, 'start', '700'))
  p.push(cg301Line(X(-3.75), Y(2), X(4.75), Y(-4), cg301C.amber, 2.2, '7 5')) // 4x+5y+1=0
  p.push(cg301Txt(X(4.75) - 8, Y(-4) - 12, 'ax + hy + g = 0 (dashed)', 11.5, cg301C.amber, 'end', '700'))
  p.push(cg301Line(X(-4.2), Y(4), X(2.8), Y(-5.5), cg301C.violet, 2.2, '2 4')) // 5x+4y+5=0
  p.push(cg301Txt(X(2.8) + 8, Y(-5.5) + 16, 'hx + by + f = 0 (dash-dot)', 11.5, cg301C.violet, 'start', '700'))
  p.push(cg301Dot(X(-7 / 3), Y(5 / 3), cg301C.ink, 5.5))
  p.push(cg301Halo(X(-7 / 3) - 14, Y(5 / 3) + 24, 'all four lines meet at P(−7/3, 5/3)', 11.5, cg301C.ink, 'end', '700'))
  p.push(cg301Rect(170, 470, 420, 34, cg301C.panel, 0.75, cg301C.amber, 1.8))
  p.push(cg301Txt(380, 492, 'the derivative pair locates P — neither dashed line is a member', 12, cg301C.ink, 'middle', '700'))
  return cg301Svg(760, 520, title, desc, p)
}

/* BODY F4 — the parallel band: x+2y=2 and x+2y=3, distance 1/√5.
 * u = 40, origin (240, 280). */
const cg301F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 240, OY = 280, u = 40
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Txt(380, 20, 'PARALLEL MEMBERS AND THE TRUE DISTANCE BETWEEN THEM', 13, cg301C.ink, 'middle', '700'))
  cg301Axes(p, OX, OY, u, 760, 460, -4, 8, -2, 4)
  p.push(cg301Line(X(-4), Y(3), X(6), Y(-2), cg301C.blue, 3)) // x+2y=2: (−4,3),(6,−2)
  p.push(cg301Txt(X(6) - 8, Y(-2) - 12, 'x + 2y = 2', 12, cg301C.blue, 'end', '700'))
  p.push(cg301Line(X(-4.5), Y(3.75), X(7.5), Y(-2.25), cg301C.green, 3)) // x+2y=3
  p.push(cg301Txt(X(7.5) - 8, Y(-2.25) - 12, 'x + 2y = 3', 12, cg301C.green, 'end', '700'))
  // perpendicular drop from (0, 1.5) to (−0.2, 1.1) — both on the axes of the pair
  p.push(cg301Line(X(0), Y(1.5), X(-0.2), Y(1.1), cg301C.amber, 3.2))
  p.push(cg301Dot(X(0), Y(1.5), cg301C.green, 4.5))
  p.push(cg301Dot(X(-0.2), Y(1.1), cg301C.blue, 4.5))
  p.push(cg301Halo(X(0.4), Y(1.3), 'd = 1/√5 ≈ 0.4472', 11.5, cg301C.amber, 'start', '700'))
  p.push(cg301Rect(150, 402, 460, 34, cg301C.panel, 0.75, cg301C.amber, 1.8))
  p.push(cg301Txt(380, 424, 'd = |c₂ − c₁|/√(a² + b²) = 1/√5 — the band width, not a member length', 12, cg301C.ink, 'middle', '700'))
  return cg301Svg(760, 460, title, desc, p)
}

/* BODY F5 — the pair-condition flowchart. */
const cg301F5 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg301Txt(380, 24, 'THE PAIR-CONDITION GATE', 13, cg301C.ink, 'middle', '700'))
  p.push(cg301Rect(180, 46, 400, 78, cg301C.panel, 0.7, cg301C.ink, 2.2))
  p.push(cg301Txt(380, 76, 'GENERAL SECOND-DEGREE EQUATION', 12.5, cg301C.ink, 'middle', '700'))
  p.push(cg301Txt(380, 100, 'ax² + 2hxy + by² + 2gx + 2fy + c = 0', 12.5, cg301C.mid, 'middle'))
  p.push(cg301Arrow(380, 124, 380, 168, cg301C.ink, 2.4))
  p.push(cg301Poly([[380, 168], [470, 226], [380, 284], [290, 226]], cg301C.panel, 0.7, cg301C.amber, 2.4))
  p.push(cg301Txt(380, 214, 'abc + 2fgh − af² − bg² − ch²', 11.5, cg301C.mid, 'middle', '700'))
  p.push(cg301Txt(380, 238, '= 0 ?', 13, cg301C.ink, 'middle', '700'))
  p.push(cg301Arrow(290, 226, 150, 310, cg301C.green, 2.6))
  p.push(cg301Txt(196, 262, 'YES', 12, cg301C.green, 'middle', '700'))
  p.push(cg301Rect(30, 312, 250, 110, cg301C.panel, 0.6, cg301C.green, 2.2))
  p.push(cg301Txt(155, 342, 'A PAIR OF LINES', 12.5, cg301C.green, 'middle', '700'))
  p.push(cg301Txt(155, 366, 'split into the two members', 11.5, cg301C.mid, 'middle'))
  p.push(cg301Txt(155, 390, 'and read angle, crossing, band', 11.5, cg301C.mid, 'middle'))
  p.push(cg301Txt(155, 410, 'necessary — still check factoring', 10.8, cg301C.amber, 'middle', '700'))
  p.push(cg301Arrow(470, 226, 610, 310, cg301C.red, 2.6))
  p.push(cg301Txt(556, 262, 'NO', 12, cg301C.red, 'middle', '700'))
  p.push(cg301Rect(480, 312, 250, 110, cg301C.panel, 0.6, cg301C.red, 2.2))
  p.push(cg301Txt(605, 342, 'NOT A PAIR', 12.5, cg301C.red, 'middle', '700'))
  p.push(cg301Txt(605, 366, 'a point, a real curve, or', 11.5, cg301C.mid, 'middle'))
  p.push(cg301Txt(605, 390, 'nothing real at all', 11.5, cg301C.mid, 'middle'))
  p.push(cg301Txt(605, 410, 'the degenerate cases live here', 10.8, cg301C.amber, 'middle', '700'))
  return cg301Svg(760, 470, title, desc, p)
}

/* BODY F6 — the degenerate point caution card: x²+2y²−2√3x−4y+5=0
 * = (x−√3)² + 2(y−1)², the single point (√3, 1). */
const cg301F6 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg301Txt(380, 22, 'NECESSARY, NOT SUFFICIENT — THE COLLAPSE TO A POINT', 13, cg301C.ink, 'middle', '700'))
  p.push(cg301Rect(40, 50, 330, 330, cg301C.panel, 0.6, cg301C.amber, 2.2))
  p.push(cg301Txt(205, 82, 'THE ALGEBRA', 12.5, cg301C.amber, 'middle', '700'))
  const steps = [
    'x² + 2y² − 2√3 x − 4y + 5 = 0',
    'satisfies the pair condition —',
    'compute it: exactly zero.',
    'But complete the squares:',
    '(x − √3)² + 2 (y − 1)² = 0.',
    'A sum of squares is zero only',
    'when BOTH squares are zero:',
    'x = √3 and y = 1 — one point.',
  ]
  steps.forEach((s, i) => p.push(cg301Txt(64, 116 + i * 30, s, 11.8, cg301C.mid, 'start')))
  // right: the tiny plane with the single point
  const OX = 560, OY = 240, u = 60
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Rect(400, 50, 320, 330, cg301C.panel, 0.35, cg301C.sec, 1.8))
  cg301Axes(p, OX, OY, u, 720, 380, -3, 3, -2, 2)
  p.push(cg301Dot(X(Math.sqrt(3)), Y(1), cg301C.violet, 7))
  p.push(cg301Halo(X(Math.sqrt(3)) + 12, Y(1) - 12, '(√3, 1) — the whole locus', 11.5, cg301C.violet, 'start', '700'))
  p.push(cg301Txt(560, 356, 'no pair of lines survives — the equation', 11, cg301C.red, 'middle', '700'))
  p.push(cg301Txt(560, 374, 'collapses to a single isolated point', 11, cg301C.red, 'middle', '700'))
  p.push(cg301Txt(380, 412, 'the condition is a gate you pass, not a certificate you receive', 11.5, cg301C.sec, 'middle'))
  return cg301Svg(760, 440, title, desc, p)
}

/* SOLUTION S1 — E1's pair (2x−y+3)(3x+4y−1)=0, crossing (−1, 1),
 * tan θ = 11/2. u = 44, origin (280, 260). */
const cg301S1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 280, OY = 260, u = 44
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Txt(380, 20, 'E1: THE SPLIT PAIR AND ITS 79.70° OPENING', 13, cg301C.ink, 'middle', '700'))
  cg301Axes(p, OX, OY, u, 760, 520, -5, 6, -4, 4)
  p.push(cg301Line(X(-4), Y(-5), X(3), Y(9), cg301C.blue, 3)) // 2x−y+3=0: (−4,−5),(3,9)
  p.push(cg301Txt(X(3) - 10, Y(9) - 10, '2x − y + 3 = 0', 12, cg301C.blue, 'end', '700'))
  p.push(cg301Line(X(-4.5), Y(3.875), X(5.5), Y(-3.875), cg301C.green, 3)) // 3x+4y−1=0
  p.push(cg301Txt(X(5.5) - 10, Y(-3.875) - 10, '3x + 4y − 1 = 0', 12, cg301C.green, 'end', '700'))
  p.push(cg301Dot(X(-1), Y(1), cg301C.violet, 5.5))
  p.push(cg301Halo(X(-1) + 12, Y(1) + 20, 'crossing (−1, 1)', 11.5, cg301C.violet, 'start', '700'))
  // angle arc between the rays into the first quadrant wedge
  const ang1 = Math.atan2(Y(2) - Y(1), X(1.5) - X(-1))
  const ang2 = Math.atan2(Y(0.5) - Y(1), X(0.5) - X(-1))
  const r = 52
  p.push(`<path d="M ${(X(-1) + r * Math.cos(ang2)).toFixed(1)} ${(Y(1) + r * Math.sin(ang2)).toFixed(1)} A ${r} ${r} 0 0 1 ${(X(-1) + r * Math.cos(ang1)).toFixed(1)} ${(Y(1) + r * Math.sin(ang1)).toFixed(1)}" fill="none" stroke="${cg301C.amber}" stroke-width="2"/>`)
  p.push(cg301Halo(X(-1) + 76, Y(1) - 44, 'tan θ = 11/2', 11.5, cg301C.amber, 'start', '700'))
  p.push(cg301Rect(170, 470, 420, 34, cg301C.panel, 0.75, cg301C.amber, 1.8))
  p.push(cg301Txt(380, 492, 'the split (2x−y+3)(3x+4y−1) multiplies back to the given pair exactly', 12, cg301C.ink, 'middle', '700'))
  return cg301Svg(760, 520, title, desc, p)
}

/* SOLUTION S2 — E5's parallel pair (3x−4y+2)(3x−4y−6)=0, the 8/5 drop.
 * u = 44, origin (300, 280). */
const cg301S2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 280, u = 44
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Txt(380, 20, 'E5: THE SLOPE-3/4 BAND AND ITS 8/5 WIDTH', 13, cg301C.ink, 'middle', '700'))
  cg301Axes(p, OX, OY, u, 760, 460, -5, 7, -3, 4)
  p.push(cg301Line(X(-4), Y(-2.5), X(4), Y(3.5), cg301C.blue, 3)) // 3x−4y+2=0
  p.push(cg301Txt(X(4) - 8, Y(3.5) - 12, '3x − 4y + 2 = 0', 12, cg301C.blue, 'end', '700'))
  p.push(cg301Line(X(-4), Y(-4.5), X(2.5), Y(0.375), cg301C.green, 3)) // 3x−4y−6=0
  p.push(cg301Txt(X(2.5) - 8, Y(0.375) + 22, '3x − 4y − 6 = 0', 12, cg301C.green, 'end', '700'))
  p.push(cg301Line(X(0), Y(0.5), X(0.96), Y(-0.78), cg301C.amber, 3.2))
  p.push(cg301Dot(X(0), Y(0.5), cg301C.blue, 4.5))
  p.push(cg301Dot(X(0.96), Y(-0.78), cg301C.green, 4.5))
  p.push(cg301Halo(X(1.4), Y(-0.1), 'd = 8/5 = 1.6', 11.5, cg301C.amber, 'start', '700'))
  p.push(cg301Rect(150, 402, 460, 34, cg301C.panel, 0.75, cg301C.amber, 1.8))
  p.push(cg301Txt(380, 424, 'd = |c₂ − c₁|/√(a² + b²) = 8/√25 = 8/5 — read it off the constants', 12, cg301C.ink, 'middle', '700'))
  return cg301Svg(760, 460, title, desc, p)
}

export const lessonCg301: Lesson = {
  id: 'cg-one-equation-two-lines',
  number: '3.1',
  title: 'One Equation, Two Lines',
  concepts: ['joint equation of two lines', 'general second-degree equation', 'the pair condition and its determinant', 'necessary versus sufficient conditions', 'splitting a pair into its components', 'point of intersection of a pair', 'parallel pair and the distance between its lines'],
  objectives: [
    'Assemble the joint equation of two lines as the product (a₁x + b₁y + c₁)(a₂x + b₂y + c₂) = 0, prove the product-zero logic that makes the product the union of the two lines, and expand products to read off the six coefficients a, b, 2h, 2g, 2f, c on the witnesses 2x² + xy − 3y² + 5x + 5y + 2 and 6x² + 5xy − 4y² + 7x + 13y − 3',
    'State the general second-degree equation ax² + 2hxy + by² + 2gx + 2fy + c = 0, explain the half-coefficients h, g, f that the 2s hide, and certify the pair condition abc + 2fgh − af² − bg² − ch² = 0 both algebraically (through the quadratic in x) and structurally (the 3×3 determinant), watching it land exactly 0 on 2x² + 5xy + 2y² + x + 5y − 3',
    'Honour the necessary-not-sufficient honesty: complete squares on x² + 2y² − 2√3x − 4y + 5 = 0 to expose (x − √3)² + 2(y − 1)², the single point (√3, 1) that satisfies the condition without being a pair of lines',
    'Split a general pair by both methods — the quadratic in x with its perfect-square discriminant, and the matching-constants method through the homogeneous part — on the witnesses (2x + 3y + 1)(x − y + 2) and (3x + y − 4)(x − 2y + 1), and borrow the angle table tan θ = 2√(h² − ab)/|a + b| to certify tan θ = 5 on the first',
    'Derive and operate the point of intersection ((bg − hf)/(h² − ab), (af − gh)/(h² − ab)) and the partial-derivative shortcut ax + hy + g = 0, hx + by + f = 0, honouring the NOT-the-component-lines caution, on the witnesses (−7/3, 5/3), (−32/23, 17/23) and (−7/5, 3/5)',
    'Handle the parallel case h² = ab: read the shared direction from the homogeneous part, split (x + 2y)² − 5(x + 2y) + 6 = 0 into x + 2y − 2 = 0 and x + 2y − 3 = 0, and compute the band distance |n₁ − n₂|/√(l² + m²) on the witnesses 1/√5 = 0.4472136 and 8/5 = 1.6000000',
  ],
  prerequisites: ['cg-line-slope-and-the-forms-of-its-equation', 'cg-the-family-of-lines'],
  sources: ['cg-ch03-cengage-m3-03', 'cg-ch03-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — from one line to two lines at once     */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Chapter 2 gave you the grammar of the single line: six interchangeable forms built on the slope census, a distance and an angle machinery, and a family algebra that could pass a pencil of lines through a chosen point. Every sentence in that chapter named ONE line. This chapter widens the lens: a single algebraic sentence will now name TWO lines at once, and the whole chapter is about learning to hear both voices in the one equation. The object is called the joint equation of a pair of straight lines, and it is not a curiosity — it is the natural habitat in which the angle between two lines, their bisectors, and their relation to a cutting curve all become one-line computations. The next lesson computes the angle bisectors of a pair; the lesson after that joins the origin to the points where a line cuts a curve, and the pair it builds there is written in exactly the language this lesson installs.',
    },
    {
      kind: 'para',
      text: 'The plan runs in seven moves. First, the product machine: multiplying the two linear sentences produces one second-degree sentence whose solution set is the union of the two lines. Second, the general second-degree equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 — the envelope in which every joint equation lives, with its six coefficients and its half-coefficients h, g, f explained once and for all. Third, the pair condition abc + 2fgh − af² − bg² − ch² = 0 with its 3×3 determinant certificate: the test that decides which second-degree equations really are pairs. Fourth, the necessary-not-sufficient honesty — a condition-satisfying equation that collapses to a single point, so the condition is never trusted without a follow-up check. Fifth, the two splitting methods that recover the component lines. Sixth, the point of intersection, with the partial-derivative shortcut and the caution that the shortcut lines are not the components. Seventh, the parallel case, where the pair wears a repeated bracket and the distance between the two lines falls out as one subtraction. A closing toolkit table, the vocabulary register, a self-check quiz and a twelve-question exercise ladder drill every move.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE JOINT EQUATION: THE PRODUCT MACHINE                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Joint Equation: the Product Machine' },
    {
      kind: 'para',
      text: 'The construction that starts the whole chapter takes two finished line equations and multiplies them. Suppose L₁(x, y) = 0 is the sentence of one line — say x + 2y − 1 = 0 — and L₂(x, y) = 0 is the sentence of another — say 2x + 3y + 1 = 0. Form the product S(x, y) = L₁(x, y) · L₂(x, y). At any point of the plane, a product of two numbers is zero exactly when at least one of the factors is zero: this is the zero-product law, the same one that factors quadratic equations in Algebra. So S vanishes precisely at the points where L₁ vanishes (the first line), together with the points where L₂ vanishes (the second line). The single second-degree equation S = 0 therefore describes the UNION of the two lines — both of them at once, no preference given to either. One equation, two lines: that is the entire trick, and everything else in this lesson is bookkeeping done honestly.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Joint equation of two lines',
      text: 'If two straight lines have equations $L_1(x, y) = a_1x + b_1y + c_1 = 0$ and $L_2(x, y) = a_2x + b_2y + c_2 = 0$, then their joint equation (also called the combined equation or the equation of the pair) is $L_1(x, y) \\cdot L_2(x, y) = 0$ — a second-degree equation whose solution set is the union of the two lines. The two lines are called the component lines (or components) of the pair. The product-zero logic is the licence: $S = L_1 L_2$ vanishes exactly where $L_1 = 0$ or $L_2 = 0$, so the pair carries both lines and nothing else.',
    },
    {
      kind: 'equation',
      latex: '(a_1x + b_1y + c_1)(a_2x + b_2y + c_2) = 0 \\tag{3.1}',
      note: 'The product machine. Engine witness: (x + 2y − 1)(2x + y + 3) expands to 2x² + 5xy + 2y² + x + 5y − 3, so that second-degree sentence names the two lines x + 2y − 1 = 0 and 2x + y + 3 = 0 jointly — the same equation Illustration 4 will test, split and intersect.',
    },
    {
      kind: 'figure',
      caption: 'The product machine drawn on the witness pair of Equation (3.1): the blue line L₁: x + 2y − 1 = 0 and the green line L₂: 2x + y + 3 = 0 cross at the violet point (−7/3, 5/3). Every point off the two lines sits strictly inside one of four sign regions of the product L₁·L₂, and the product vanishes on exactly the union — the two lines together. One sentence, two lines, one crossing point: this single picture holds the whole lesson, because the condition, the split and the intersection are all ways of recovering its ingredients from the expanded product.',
      svg: cg301F1(
        'The joint equation (x + 2y − 1)(2x + y + 3) = 0: two component lines crossing at (−7/3, 5/3), the product vanishing on their union',
        'A coordinate frame with the blue component line x + 2y − 1 = 0 and the green component line 2x + y + 3 = 0 crossing at the violet point (−7/3, 5/3). Faint shaded sign regions of the product L₁·L₂ surround the lines, the joint second-degree equation 2x² + 5xy + 2y² + x + 5y − 3 = 0 is badged, and a note marks that the product is zero exactly on the two lines together.',
      ),
    },
    {
      kind: 'para',
      text: 'Expand the product and count degrees. Each factor is first-degree; a term from the first factor times a term from the second is therefore second-degree at most, and the x², xy and y² terms genuinely appear unless the geometry degenerates. Collecting the nine products into one polynomial gives the coefficients a cheap census. Multiplying (a₁x + b₁y + c₁)(a₂x + b₂y + c₂) out, the x² coefficient is a₁a₂, the y² coefficient is b₁b₂, the constant is c₁c₂, the xy coefficient is a₁b₂ + a₂b₁, the x coefficient is a₁c₂ + a₂c₁, and the y coefficient is b₁c₂ + b₂c₁. Notice the pattern: each coefficient of the expanded pair is a sum over the ways one index comes from each factor — exactly the convolution structure you already know from multiplying polynomials in one variable. These six relations let you read a joint equation BACKWARD: given the expanded second-degree sentence, the matching relations are the equations any genuine split must satisfy.',
    },
    {
      kind: 'equation',
      latex: 'a = a_1a_2, \\quad b = b_1b_2, \\quad c = c_1c_2, \\quad 2h = a_1b_2 + a_2b_1, \\quad 2g = a_1c_2 + a_2c_1, \\quad 2f = b_1c_2 + b_2c_1 \\tag{3.2}',
      note: 'The coefficient-matching relations between a product (3.1) and its expansion. Engine witness: (2x + 3y + 1)(x − y + 2) gives a = 2, 2h = 1, b = −3, 2g = 5, 2f = 5, c = 2 — so 2x² + xy − 3y² + 5x + 5y + 2 is the joint equation of 2x + 3y + 1 = 0 and x − y + 2 = 0, the pair Illustration 2 splits.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the product machine powers the whole chapter',
      text: 'Every structural question about two lines — the angle between them, their bisectors, their behaviour under a translation, the lines joining the origin to two points of a curve — becomes a question about the COEFFICIENTS of one second-degree equation, because the product machine converts geometry into coefficients and Equation (3.2) is the conversion table. This is why the chapter invents the half-coefficients h, g, f immediately: the matching sums a₁b₂ + a₂b₁ and friends are symmetric in the two factors, and the 2s let the notation carry that symmetry without fractions in every formula that follows.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE GENERAL SECOND-DEGREE EQUATION                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The General Second-Degree Equation' },
    {
      kind: 'para',
      text: 'The most general polynomial of total degree two in x and y has six terms: ax², 2hxy, by², 2gx, 2fy and c. The letters a, b, c take the pure quadratic and constant slots; the letters h, g, f take HALF of the mixed and linear slots, because the classical notation writes 2hxy rather than hxy — and likewise 2gx rather than gx. The reason is the convolution symmetry you have just seen: the xy coefficient of a product is the SUM a₁b₂ + a₂b₁ of two equal-partner terms, so it is cleaner to call that sum 2h and keep h itself as the half-sum. Every formula in this chapter — the pair condition, the intersection point, the angle table — is written so that h, g, f appear without stray factors of 2, and the price of that elegance is simply that you must remember the 2s live in the EQUATION, not in the coefficient names. When an examination paper writes ax² + 2hxy + by² + 2gx + 2fy + c = 0 and then refers to h, the reference is to half the coefficient of xy sitting in front of you.',
    },
    {
      kind: 'equation',
      latex: 'ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0 \\tag{3.3}',
      note: 'The general second-degree equation — the envelope of every joint equation. Engine witness: the expansion in (3.2) has a = 2, h = 1/2, b = −3, g = 5/2, f = 5/2, c = 2, and the shorthand h² − ab = 1/4 + 6 = 25/4 is the number the angle table will consume in Illustration 2.',
    },
    {
      kind: 'para',
      text: 'Two structural readings of (3.3) will be used again and again, so fix them now. The first is the homogeneous part: the degree-two piece ax² + 2hxy + by², the equation with g = f = c = 0. Because a product of two lines through the origin has vanishing linear and constant coefficients, the homogeneous equation ax² + 2hxy + by² = 0 is precisely the joint equation of a pair of lines THROUGH THE ORIGIN — and, crucially, the homogeneous part of ANY pair is the pair through the origin PARALLEL to its components, since parallel lines differ only in their constant terms. The second reading is the shorthand h² − ab, the discriminant-flavoured combination that decides whether the two directions of the homogeneous part are real and distinct (h² > ab), real and coincident (h² = ab), or non-real conjugate (h² < ab) — the same trichotomy a quadratic discriminant b² − 4ac gives in one variable, and the number the angle table and the parallel test will both consume. A pair of REAL straight lines therefore needs h² ≥ ab before any other test is even worth running.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Homogeneous part and the shorthand h² − ab',
      text: 'For the general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$, the homogeneous part is $ax^2 + 2hxy + by^2$ — the degree-two piece left when $g = f = c = 0$. For a genuine pair, the homogeneous part is the joint equation of the pair of lines through the origin parallel to the components. The combination $h^2 - ab$ decides the directions: $h^2 > ab$ gives two real distinct directions, $h^2 = ab$ one repeated direction (a parallel pair), and $h^2 < ab$ two non-real conjugate directions — no real pair at all.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE CONDITION FOR A PAIR                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Condition for a Pair' },
    {
      kind: 'para',
      text: 'The product machine runs one way without effort: two lines produce a second-degree equation. The central question of the chapter runs the machine backward: GIVEN a second-degree equation, how do you decide whether it is the product of two linear factors — a genuine pair — or something else entirely (a circle, a parabola, a hyperbola, an irreducible quadratic)? The answer is a single equation among the six coefficients, and it is the most examined line of this chapter: abc + 2fgh − af² − bg² − ch² = 0. We derive it honestly rather than announce it, by regarding the second-degree equation as a quadratic in x whose coefficients happen to involve y — the same trick that powered the two-point determinant in Chapter 2, and one that turns a two-variable problem into a one-variable problem you already know how to solve.',
    },
    {
      kind: 'derivation',
      title: 'The pair condition, mined from the quadratic in x',
      statement: 'Claim: if a ≠ 0 and the equation (3.3) is a genuine pair of straight lines, then its coefficients satisfy abc + 2fgh − af² − bg² − ch² = 0.',
      steps: [
        {
          label: 'Regard the equation as a quadratic in x',
          explanation: 'Collect the powers of x, treating y as a parameter: the equation becomes a quadratic in the single unknown x, whose two roots are the two x-values in which the horizontal line at height y cuts the pair (one root for each component the slice meets).',
          formula: 'a x^2 + (2hy + 2g)x + (by^2 + 2fy + c) = 0',
        },
        {
          label: 'Write the roots by the quadratic formula',
          explanation: 'The quadratic formula applies verbatim, with y-dependent coefficients. The two roots are the x-coordinates of the two points where the slice at height y meets the two component lines.',
          formula: 'x = \\frac{-(hy+g) \\pm \\sqrt{(h^2-ab)y^2 + 2(gh-af)y + (g^2-ac)}}{a}',
        },
        {
          label: 'Demand a perfect square under the root',
          explanation: 'For the pair to split into two LINEAR factors, each branch of the root formula must be linear in y — which happens exactly when the expression under the square root is the square of a linear expression in y. That expression is itself a quadratic in y, with leading coefficient h² − ab, middle coefficient 2(gh − af), and constant g² − ac.',
          formula: '(h^2-ab)y^2 + 2(gh-af)y + (g^2-ac)',
        },
        {
          label: 'Impose the perfect-square condition',
          explanation: 'A quadratic in y is a perfect square exactly when its own discriminant vanishes. Computing that discriminant and expanding: the y² terms g²h² and −h²g² cancel, and what remains factors as a times a four-letter combination of the six coefficients.',
          formula: '4(gh-af)^2 - 4(h^2-ab)(g^2-ac) = 4a\\left(af^2 + bg^2 + ch^2 - abc - 2fgh\\right)',
        },
        {
          label: 'State the condition symmetrically',
          explanation: 'The bracket must vanish, i.e. af² + bg² + ch² = abc + 2fgh. Moving everything to one side gives the classical form below — Equation (3.4) — and the same statement packed as a 3×3 determinant is Equation (3.5): expand the determinant along its first row and compare.',
          formula: 'abc + 2fgh - af^2 - bg^2 - ch^2 = 0',
        },
      ],
      result: 'The condition (3.4) is NECESSARY for a genuine pair; the determinant form (3.5) is its compact certificate. Sufficiency needs one more honest check — the next section exhibits a condition-satisfying equation that collapses to a single point.',
    },
    {
      kind: 'equation',
      latex: 'abc + 2fgh - af^2 - bg^2 - ch^2 = 0 \\tag{3.4}',
      note: 'The pair condition (necessary for any pair). Engine witness: on 2x² + 5xy + 2y² + x + 5y − 3 the sextet is (a, b, h, g, f, c) = (2, 2, 5/2, 1/2, 5/2, −3) and the left side evaluates as −12 + 25/4 − 25/2 − 1/2 + 75/4 = 0 EXACTLY — Illustration 4 re-runs this arithmetic in full.',
    },
    {
      kind: 'equation',
      latex: '\\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = 0 \\tag{3.5}',
      note: 'The same condition as a 3×3 determinant. Expanding along the first row gives a(bc − f²) − h(hc − fg) + g(hf − bg) = abc − af² − h²c + fgh + ghf − bg², and the two fgh terms collect to 2fgh — exactly (3.4). One memory, two shapes: the cubic for computation, the determinant for elegance.',
    },
    {
      kind: 'para',
      text: 'The determinant form deserves a paragraph of its own because it explains WHERE the cubic comes from. The 3×3 array of (3.5) is the symmetric matrix of the quadratic form: its diagonal carries the pure coefficients a, b, c, and the off-diagonal entries h, g, f sit symmetrically because the mixed term 2hxy splits as hxy + hyx. Vanishing of that determinant is the classical algebraic signature of a degenerate quadratic — the same role the vanishing of the two-point determinant (2.3) played for collinearity in Chapter 2. In practice you should be bilingual: for numerical sextets with small integers the determinant expands in three lines; for parameter problems (find k so that the equation is a pair) the cubic form organises the algebra as a linear equation in the unknown constant. If a = 0 the derivation above needs the transpose trick — regard the equation as a quadratic in y — but the CONDITION itself is unchanged, which is why the determinant form, blind to which variable led the derivation, is the honest general statement.',
    },
    {
      kind: 'figure',
      caption: 'The decision flowchart for any second-degree sentence S = 0, laid out left to right. Gate 1 computes h² − ab: below zero, the directions are non-real and the sentence is no real pair — stop. Gate 2 evaluates the condition (3.4) (or its determinant (3.5)): non-zero, not a pair — stop. Gate 3 demands the split: attempt to factor, and if the factorisation collapses to a repeated bracket or to a single point, honour the degeneracy honestly. Only exits at the far right are genuine pairs, and each gate is a tool this lesson builds in its own section.',
      svg: cg301F2(
        'The pair decision flowchart: h² − ab reality gate, then the condition (3.4)/(3.5) gate, then the split gate, with the degenerate exits marked',
        'A horizontal flowchart with three labelled gates. Gate 1 diamond reads h² − ab ≥ ab? (reality); Gate 2 diamond reads abc + 2fgh − af² − bg² − ch² = 0? (the condition); Gate 3 box reads split and check. The pass lane runs left to right to a green badge reading genuine pair; fail lanes drop to red badges reading not a real pair and degenerate — point or doubled line. The equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 sits above the flow.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The pair condition (stated with its limits)',
      text: 'The general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ represents a pair of straight lines only if $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$ — equivalently only if the determinant $\\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = 0$. The converse direction has a refinement the next section makes precise: the condition alone guarantees a factorisation into two linear factors over the COMPLEX numbers, but over the real plane the factorisation may collapse to a single point or to two imaginary lines meeting at a real point. Hence the working discipline: condition first, split second, reality check third.',
    },

    /* -------------------------------------------------------------- */
    /* 4. NECESSARY, NOT SUFFICIENT: THE POINT THAT PRETENDS           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Necessary, Not Sufficient: the Point That Pretends' },
    {
      kind: 'para',
      text: 'The logical vocabulary here is worth one minute of care, because examination papers test it and textbooks state it carelessly. A condition is NECESSARY for a property when the property cannot hold without it; it is SUFFICIENT when the condition guarantees the property. The derivation of the last section proves necessity only: IF the equation is a product of two linear factors, THEN the condition holds. It does not prove the converse, and the converse is genuinely false over the real plane. The perfect-square step hides the gap: the expression under the root must be a perfect square for the roots to be linear in y, but a perfect square can be the square of a CONSTANT — zero width — and then the two branches of the root formula coincide. Geometry says the same thing another way: the two component lines can be pushed together until they merge, and at the moment of merging the pair stops being two lines and becomes one line doubled — or, in the case below, the two imaginary lines meet in a single real point. The condition survives all these collapses; the PAIR does not.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the point that pretends to be a pair',
      steps: [
        'Take the pinned caution sentence $x^2 + 2y^2 - 2\\sqrt{3}x - 4y + 5 = 0$ and read the sextet: $a = 1$, $b = 2$, $h = 0$, $g = -\\sqrt{3}$, $f = -2$, $c = 5$.',
        'Run the condition: $abc = 10$, $2fgh = 0$ (h is zero), $af^2 = 4$, $bg^2 = 6$ (since $g^2 = 3$), $ch^2 = 0$. Sum: $10 + 0 - 4 - 6 - 0 = 0$ — the condition holds EXACTLY.',
        'Run the reality gate too: $h^2 - ab = 0 - 2 = -2 < 0$ — the directions are non-real. The flowchart of Figure 2 has already flagged trouble before the split.',
        'Complete the squares anyway, to see what the sentence really is: $x^2 - 2\\sqrt{3}x = (x - \\sqrt{3})^2 - 3$ and $2y^2 - 4y = 2(y - 1)^2 - 2$.',
        'So the whole equation reads $(x - \\sqrt{3})^2 + 2(y - 1)^2 - 3 - 2 + 5 = 0$, that is $(x - \\sqrt{3})^2 + 2(y - 1)^2 = 0$ — a sum of two nonnegative terms equal to zero.',
        'A sum of nonnegative terms vanishes only when BOTH vanish: $x = \\sqrt{3}$ and $y = 1$ simultaneously — the single point $(\\sqrt{3}, 1)$. Check it: $3 + 2 - 6 - 4 + 5 = 0$. Every other point of the plane leaves one square positive.',
        'Over the complex numbers the sentence DOES split: $(x - \\sqrt{3} + i\\sqrt{2}(y-1))(x - \\sqrt{3} - i\\sqrt{2}(y-1)) = 0$ — two imaginary lines meeting at the real point. The condition was necessary and is satisfied; the real PAIR never existed.',
      ],
      answer: 'The sentence satisfies the condition exactly (10 − 4 − 6 = 0) yet is the single point (√3, 1) — over the reals a collapsed ellipse, over the complex numbers two imaginary lines. The condition is necessary, not sufficient.',
    },
    {
      kind: 'figure',
      caption: 'The degenerate witness drawn honestly: the sentence x² + 2y² − 2√3x − 4y + 5 = 0 would be an ellipse for a slightly larger constant, and the figure shows that ghost ellipse shrinking onto its centre (√3, 1) ≈ (1.73, 1.00) as the constant closes to zero. The violet dot is the entire solution set: one point, with the two ghost component lines of the complex factorisation shown dashed to make the pretence visible. When an examination offers the condition as THE test for a pair, this picture is the counterexample to keep in mind.',
      svg: cg301F3(
        'The degenerate caution: x² + 2y² − 2√3x − 4y + 5 = 0 is the single point (√3, 1) — a collapsed ellipse, not a pair of real lines',
        'A coordinate frame with a faint shrinking ghost ellipse collapsing onto the violet point (√3, 1), which is the full solution set of the given equation. Two dashed ghost lines through the point represent the imaginary components of the complex factorisation, and badges read the condition sum 10 − 4 − 6 = 0 and the reality flag h² − ab = −2 less than zero.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The examination trap: condition satisfied is not pair certified',
      text: 'A condition that reads 0 certifies at most that the sentence FACTORISES into two linear factors over the complex numbers; it does not certify two real, distinct lines. The honest drill is three-step: (1) reality — check $h^2 \\geq ab$; (2) condition — evaluate (3.4) or (3.5); (3) split — actually factor, and read what you got. The collapse modes to name on sight: a single point (Illustration 1), a doubled line such as $(x + 2y)^2 = 0$, and imaginary pairs. Marks are lost every season by writing “represents a pair of straight lines” the moment the cubic lands on zero — the flowchart of Figure 2 exists so you never join them.',
    },

    /* -------------------------------------------------------------- */
    /* 5. SPLITTING THE PAIR: TWO METHODS                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Splitting the Pair: Two Methods' },
    {
      kind: 'para',
      text: 'Once the three gates pass, the practical task remains: recover the two component lines from the expanded second-degree sentence. The need is constant — almost every downstream question (slopes, intercepts, the angle between the lines, their intersection, distances) is asked about the LINES, and the coefficients only answer it indirectly. The algebra offers two standard methods, and they deserve equal shelf space because different equations favour different ones. Method A, the quadratic in x, is the derivation of Section 3 turned into a tool: solve (3.6) with y as parameter, watch the discriminant come out a perfect square in y, and read one line from each branch of the ±. Method B, the matching constants, starts from the homogeneous part: factor ax² + 2hxy + by² into two linear forms in x and y (a one-variable-style factoring in disguise), append unknown constants λ and μ to the two factors, expand, and match the x, y and constant coefficients against the given equation to solve for λ and μ.',
    },
    {
      kind: 'para',
      text: 'Choose by the shape of the homogeneous part and the time budget. If the degree-two piece factors at sight — 2x² + xy − 3y² is (2x + 3y)(x − y) the moment you look for two numbers whose product is 2 and whose cross-sum pattern gives 1 — Method B finishes in four lines. If the homogeneous part resists quick factoring, or the coefficients are awkward, Method A is mechanical: the quadratic formula does the work, and the perfect-square discriminant is guaranteed by the condition you have already checked. In both methods the final discipline is the same and non-negotiable: MULTIPLY YOUR TWO FACTORS BACK and compare with the given equation — a thirty-second arithmetic that has saved more examination marks than any shortcut in this book. The two worked illustrations below run the two methods on two different pairs, and both close with the multiplication check.',
    },
    {
      kind: 'equation',
      latex: 'x = \\frac{-(hy+g) \\pm \\sqrt{(h^2-ab)y^2 + 2(gh-af)y + (g^2-ac)}}{a} \\tag{3.6}',
      note: 'The quadratic-in-x roots (Method A). When the pair condition holds, the expression under the root is a perfect square of a linear form in y, each branch collapses to a line, and the ± delivers the two components. The transpose reading (quadratic in y) is identical with x and y exchanged and a replaced by b.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — splitting by matching constants, and the angle the pair makes',
      steps: [
        'The pinned pair: $2x^2 + xy - 3y^2 + 5x + 5y + 2 = 0$. Homogeneous part: $2x^2 + xy - 3y^2 = (2x + 3y)(x - y)$ — check: $2x \\cdot x = 2x^2$, $-2xy + 3xy = xy$, $3y \\cdot (-y) = -3y^2$.',
        'Method B, set up: the components must be $(2x + 3y + \\lambda)(x - y + \\mu) = 0$, since each component is parallel to one homogeneous factor.',
        'Match the linear coefficients: the x coefficient gives $2\\mu + \\lambda = 5$; the y coefficient gives $3\\mu - \\lambda = 5$; the constant gives $\\lambda\\mu = 2$.',
        'Add the first two: $5\\mu = 10$, so $\\mu = 2$ and then $\\lambda = 5 - 2\\mu = 1$. The constant matches: $\\lambda\\mu = 2$. So the pair is $(2x + 3y + 1)(x - y + 2) = 0$.',
        'MULTIPLY BACK: $(2x + 3y + 1)(x - y + 2) = 2x^2 - 2xy + 4x + 3xy - 3y^2 + 6y + x - y + 2 = 2x^2 + xy - 3y^2 + 5x + 5y + 2$ — the given equation, term by term.',
        'Borrow the angle table of the theorem box below: $a = 2$, $b = -3$, $h = 1/2$, so $h^2 - ab = 1/4 + 6 = 25/4$ and $|a + b| = 1$. Hence $\\tan\\theta = \\dfrac{2\\sqrt{25/4}}{1} = 5$ exactly — the angle between the lines is $\\arctan 5 \\approx 78.69^\\circ$, a steep, narrow wedge.',
        'Sanity note: the slopes of the components are $-2/3$ (from $2x + 3y + 1 = 0$) and $1$ (from $x - y + 2 = 0$), and the tangent subtraction formula of Chapter 2 gives $\\tan\\theta = \\left|\\dfrac{1 - (-2/3)}{1 + (-2/3) \\cdot 1}\\right| = \\dfrac{5/3}{1/3} = 5$ — the coefficient table and the slope census agree.',
      ],
      answer: '2x² + xy − 3y² + 5x + 5y + 2 = (2x + 3y + 1)(x − y + 2); the multiplication check returns the given equation term by term, and the angle table gives tan θ = 5 exactly (θ ≈ 78.69°), cross-checked against the component slopes −2/3 and 1.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The angle between the lines of a pair (forward reference)',
      text: 'For the pair $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ with $h^2 > ab$, the acute angle $\\theta$ between the component lines satisfies $\\tan\\theta = \\dfrac{2\\sqrt{h^2 - ab}}{|a + b|}$. The derivation belongs to Lesson 3.2, where the bisectors live too; this lesson borrows the finished table for its worked examples. The special cases are the fingerprint checks: $h^2 = ab$ makes $\\tan\\theta = 0$ (a parallel or coincident pair — the subject of Section 7), and $a + b = 0$ makes the pair perpendicular whatever the other coefficients do.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — splitting by the quadratic in x',
      steps: [
        'The pair: $3x^2 - 5xy - 2y^2 - x + 9y - 4 = 0$. Gates first: $h = -5/2$, $a = 3$, $b = -2$, so $h^2 - ab = 25/4 + 6 = 49/4 > 0$ (real directions), and the condition reads $abc + 2fgh - af^2 - bg^2 - ch^2 = (3)(-2)(-4) + 2(9/2)(-1/2)(-5/2) - 3(81/4) - (-2)(1/4) - (-4)(25/4) = 24 + 45/4 - 243/4 + 1/2 + 25 = 0$ exactly.',
        'Method A: treat as a quadratic in $x$ with $y$ as parameter: $3x^2 + (-5y - 1)x + (-2y^2 + 9y - 4) = 0$.',
        'Discriminant: $(-5y-1)^2 - 12(-2y^2 + 9y - 4) = 25y^2 + 10y + 1 + 24y^2 - 108y + 48 = 49y^2 - 98y + 49 = 49(y-1)^2$ — a perfect square in $y$, exactly as the condition promised.',
        'Roots: $x = \\dfrac{(5y+1) \\pm 7(y-1)}{6}$. Plus branch: $x = \\dfrac{12y - 6}{6} = 2y - 1$, i.e. $x - 2y + 1 = 0$. Minus branch: $x = \\dfrac{-2y + 8}{6} = \\dfrac{4 - y}{3}$, i.e. $3x + y - 4 = 0$.',
        'MULTIPLY BACK: $(x - 2y + 1)(3x + y - 4) = 3x^2 + xy - 4x - 6xy - 2y^2 + 8y + 3x + y - 4 = 3x^2 - 5xy - 2y^2 - x + 9y - 4$ — the given equation, term by term.',
        'Bonus read-off: the components meet where $x = 2y - 1$ and $3x + y - 4$ hold together: substituting gives $3(2y-1) + y - 4 = 0$, so $7y = 7$, $y = 1$, $x = 1$ — the intersection $(1, 1)$, which Section 6 will reach without ever splitting.',
      ],
      answer: '3x² − 5xy − 2y² − x + 9y − 4 = (x − 2y + 1)(3x + y − 4); the discriminant came out 49(y − 1)², the multiplication check passed, and the components meet at (1, 1).',
    },
    {
      kind: 'figure',
      caption: 'The two splitting methods as a side-by-side card, with the same discipline at the bottom of each column. Method A runs the quadratic formula on x with y as a parameter and lives off the perfect-square discriminant; Method B factors the homogeneous part at sight and hunts two constants λ, μ by matching coefficients. Both columns end at the same violet banner: multiply the factors back and compare — the verification step this chapter treats as law. The card also records when each method wins: sight-factorable homogeneous part favours B, awkward coefficients favour A.',
      svg: cg301F4(
        'The two splitting methods side by side: quadratic-in-x with its perfect-square discriminant, and matching constants through the homogeneous part, both closing on the multiply-back check',
        'A two-column card. Left column headed Method A: quadratic in x, listing the collected quadratic, the discriminant 49(y − 1)² turning into the two branches, ending at the lines x − 2y + 1 = 0 and 3x + y − 4 = 0. Right column headed Method B: matching constants, listing the homogeneous factorisation (2x + 3y)(x − y), the constants λ = 1 and μ = 2, ending at 2x + 3y + 1 = 0 and x − y + 2 = 0. A shared violet banner across both columns reads: MULTIPLY BACK AND COMPARE.',
      ),
    },
    {
      kind: 'para',
      text: 'A closing word on failure modes, because the methods are also diagnostic instruments. If the discriminant in Method A comes out a perfect square TIMES A NEGATIVE CONSTANT, the components are imaginary — the sentence satisfies the condition but no real split exists, and Illustration 1 is exactly this in disguise. If the two branches of (3.6) coincide for every y, the pair is a doubled line and the second-degree sentence is the square of one linear form. If Method B produces λ and μ that fail the constant match λμ = c, stop and re-check the condition — that mismatch is the algebra telling you the sentence was never a pair at all. These are not separate traps to memorise; they are the same three gates of Figure 2 seen from inside the splitting machinery.',

    },

    /* -------------------------------------------------------------- */
    /* 6. THE POINT OF INTERSECTION                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Point of Intersection' },
    {
      kind: 'para',
      text: 'Two distinct non-parallel lines meet in exactly one point, and for a pair written in the expanded form (3.3) that point is needed constantly — it anchors translation arguments, it is where the angle of the Section-7 wedge opens, and it is the vertex of triangles whose sides are pairs. There are two roads to it. The direct road: split the pair into its components and solve the two linear equations simultaneously, exactly as Chapter 2 solved line pairs. The formula road: evaluate a closed expression in the six coefficients without splitting at all. We derive the formula road honestly, by shifting the origin to the unknown intersection — the translation machinery of Chapter 2.4 doing honest work — and the derivation will hand over a second, shorter road (the partial-derivative shortcut) as a free bonus.',
    },
    {
      kind: 'derivation',
      title: 'The intersection from a shift of origin',
      statement: 'Claim: the two lines of the pair (3.3) meet at the point with coordinates ((bg − hf)/(h² − ab), (af − gh)/(h² − ab)), and the same point solves the two linear equations ax + hy + g = 0 and hx + by + f = 0.',
      steps: [
        {
          label: 'Translate to the unknown meeting point',
          explanation: 'Let the intersection be P = (α, β) and write x = X + α, y = Y + β. A shift of origin does not disturb degree-two terms (second differences kill constants), so the quadratic part ax² + 2hxy + by² survives in (X, Y) unchanged, the linear terms reorganise, and the constant term becomes S(α, β) — the value of the whole polynomial at the shift point.',
          formula: 'aX^2 + 2hXY + bY^2 + (2a\\alpha + 2h\\beta + 2g)X + (2h\\alpha + 2b\\beta + 2f)Y + S(\\alpha, \\beta) = 0',
        },
        {
          label: 'Recognise the translated pair',
          explanation: 'In the shifted frame the two lines pass through the NEW origin — the intersection is where the axes now sit. But a pair of lines through the origin has a homogeneous joint equation: its linear terms and constant are all zero. So the coefficients of X and of Y must both vanish.',
          formula: 'a\\alpha + h\\beta + g = 0, \\qquad h\\alpha + b\\beta + f = 0',
        },
        {
          label: 'Solve the two linear equations',
          explanation: 'Two linear equations in α, β with determinant ab − h² (nonzero for a non-parallel pair). Cramer: α = [(−g)b − h(−f)]/(ab − h²) = (bg − hf)/(h² − ab), and β = [a(−f) − (−g)h]/(ab − h²) = (af − gh)/(h² − ab).',
          formula: '\\alpha = \\frac{bg - hf}{h^2 - ab}, \\qquad \\beta = \\frac{af - gh}{h^2 - ab}',
        },
        {
          label: 'Recognise the shortcut',
          explanation: 'The two linear equations of step 2 are exactly the partial derivatives of S set to zero: ∂S/∂x = 2(ax + hy + g) and ∂S/∂y = 2(hx + by + f). Differentiating the joint equation and demanding both derivatives vanish hands over the intersection — no formula to memorise, since the differentiation is mechanical.',
          formula: '\\frac{\\partial S}{\\partial x} = 0: \\; ax + hy + g = 0, \\qquad \\frac{\\partial S}{\\partial y} = 0: \\; hx + by + f = 0',
        },
      ],
      result: 'The intersection formula (3.7) and the partial-derivative pair (3.8) are the same computation in two clothes; the denominator h² − ab is the parallel fingerprint — it vanishes exactly when the pair has no finite meeting point.',
    },
    {
      kind: 'equation',
      latex: '(x, y) = \\left(\\frac{bg - hf}{h^2 - ab}, \\; \\frac{af - gh}{h^2 - ab}\\right) \\tag{3.7}',
      note: 'The point of intersection of the pair. Engine witnesses: the W2 pair 2x² + 5xy + 2y² + x + 5y − 3 = 0 gives ((2·1/2 − (5/2)(5/2))/(9/4), (2·5/2 − (5/2)(1/2))/(9/4)) = (−7/3, 5/3) = (−2.3333333, 1.6666667); the E4 pair gives (−32/23, 17/23) = (−1.3913043, 0.7391304) — Exercise 9 works both roads in full.',
    },
    {
      kind: 'para',
      text: 'The shortcut deserves its own paragraph because it is the twenty-second method the examination rewards. Differentiate S = ax² + 2hxy + by² + 2gx + 2fy + c partially with respect to x, treating y as a constant: the derivative is 2ax + 2hy + 2g, and dividing by 2 leaves ax + hy + g = 0. Differentiate with respect to y: 2hx + 2by + 2f, leaving hx + by + f = 0. Solve these two LINEAR equations — linear, note, whatever the pair was — and you are standing on the intersection. The derivation above explains why the trick is lawful: at the intersection the translated pair is homogeneous, and homogeneity is exactly the vanishing of both first partials. The shortcut also gives the intersection of the pair without ever splitting it — a genuine saving when the split is messy and only the crossing point is asked for.',
    },
    {
      kind: 'equation',
      latex: 'ax + hy + g = 0, \\qquad hx + by + f = 0 \\tag{3.8}',
      note: 'The partial-derivative shortcut. Their solution is the intersection (3.7) — and nothing more. Engine witness on the W2 sextet: 2x + (5/2)y + 1/2 = 0 and (5/2)x + 2y + 5/2 = 0 solve to (−7/3, 5/3), but their slopes −4/5 and −5/4 are NOT the component slopes −1/2 and −2 — see the caution box.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The shortcut lines are NOT the component lines',
      text: 'The commonest error of this chapter: solving ax + hy + g = 0 and hx + by + f = 0 and then reporting those two lines as “the pair”. They are auxiliary lines through the intersection — no more. Witness on the W2 pair: the shortcut lines 2x + (5/2)y + 1/2 = 0 (slope −4/5) and (5/2)x + 2y + 5/2 = 0 (slope −5/4) share the point (−7/3, 5/3) with the component lines x + 2y − 1 = 0 (slope −1/2) and 2x + y + 3 = 0 (slope −2), but the four lines are four DIFFERENT lines — the shortcut pair is the component pair rotated about the intersection point. Any question about slopes, angles or bisectors must go back to the actual split; only the intersection itself may be taken from (3.8).',
    },
    {
      kind: 'figure',
      caption: 'The four-lines-one-point picture that the caution box describes: the blue and green component lines of the W2 pair crossing at the violet intersection (−7/3, 5/3), and the amber dashed shortcut lines ax + hy + g = 0 and hx + by + f = 0 passing through the same point at different inclinations. The shortcut pair is the component pair rotated about the crossing — which is precisely why it can deliver the intersection but not the slopes. Keep this picture next to Equation (3.8) whenever an examination offers the shortcut lines as the answer.',
      svg: cg301F5(
        'The point of intersection construction: the component pair x + 2y − 1 = 0 and 2x + y + 3 = 0 meeting at (−7/3, 5/3), with the two shortcut lines through the same point drawn dashed',
        'A coordinate frame with the blue component line x + 2y − 1 = 0 and the green component line 2x + y + 3 = 0 crossing at the violet point (−7/3, 5/3). Two amber dashed auxiliary lines, 2x + (5/2)y + 1/2 = 0 and (5/2)x + 2y + 5/2 = 0, also pass through the same point at visibly different slopes. A badge reads: same point, different lines — the shortcut gives the intersection, not the components.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — condition, split and intersection together',
      steps: [
        'The pinned sentence: $2x^2 + 5xy + 2y^2 + x + 5y - 3 = 0$, with sextet $(a, b, h, g, f, c) = (2, 2, 5/2, 1/2, 5/2, -3)$.',
        'Condition, in full arithmetic: $abc = 2 \\cdot 2 \\cdot (-3) = -12$; $2fgh = 2 \\cdot (5/2)(1/2)(5/2) = 25/4$; $af^2 = 2 \\cdot 25/4 = 25/2$; $bg^2 = 2 \\cdot 1/4 = 1/2$; $ch^2 = -3 \\cdot 25/4 = -75/4$.',
        'Sum with denominator 4: $\\dfrac{-48 + 25 - 50 - 2 + 75}{4} = \\dfrac{0}{4} = 0$ — EXACTLY zero, no rounding, as the pin demands.',
        'Reality gate: $h^2 - ab = 25/4 - 4 = 9/4 > 0$ — real, distinct directions; the pair will be genuine.',
        'Split (Method B): homogeneous part $2x^2 + 5xy + 2y^2 = (x + 2y)(2x + y)$ — cross-terms $xy + 4xy = 5xy$. Components $(x + 2y + \\lambda)(2x + y + \\mu)$ with $2\\lambda + \\mu = 1$, $\\lambda + 2\\mu = 5$, $\\lambda\\mu = -3$: doubling the first and subtracting gives $3\\lambda = -3$, so $\\lambda = -1$, $\\mu = 3$, and $\\lambda\\mu = -3$ matches.',
        'So the pair is $(x + 2y - 1)(2x + y + 3) = 0$. Multiply back: $2x^2 + xy + 3x + 4xy + 2y^2 + 6y - 2x - y - 3 = 2x^2 + 5xy + 2y^2 + x + 5y - 3$ — the given equation, term by term.',
        'Intersection by (3.7): $h^2 - ab = 9/4$; $bg - hf = (2)(1/2) - (5/2)(5/2) = 1 - 25/4 = -21/4$, so $x = (-21/4)/(9/4) = -21/9 = -7/3$; $af - gh = (2)(5/2) - (5/2)(1/2) = 5 - 5/4 = 15/4$, so $y = (15/4)/(9/4) = 15/9 = 5/3$.',
        'Cross-check by solving the components: $x + 2y = 1$ and $2x + y = -3$ give $y = 5/3$, $x = -7/3$; and indeed $x + 2y - 1 = -7/3 + 10/3 - 1 = 0$, $2x + y + 3 = -14/3 + 5/3 + 3 = 0$ — the point is certified on both component lines.',
      ],
      answer: 'The condition reads exactly 0 (−48 + 25 − 50 − 2 + 75 over 4); the split is (x + 2y − 1)(2x + y + 3) = 0; the intersection is (−7/3, 5/3) = (−2.3333333, 1.6666667), certified by formula, by component-solving, and on both lines.',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE PARALLEL CASE AND THE DISTANCE BETWEEN THE LINES         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Parallel Case and the Distance Between the Lines' },
    {
      kind: 'para',
      text: 'When the direction discriminant collapses — h² = ab — the homogeneous part ax² + 2hxy + by² becomes a perfect square of one linear form, its two directions merge into one, and the pair, if it is a pair at all, consists of two PARALLEL lines (or, in the limiting case, one line doubled). This is the case where Equation (3.7) has no meaning — its denominator h² − ab is zero, faithfully reporting that parallel lines never meet — and it is also the case where the pair is kindest to handle: both components share one bracket lx + my, differing only in their constants, so the whole pair is a quadratic in that bracket. The technique is a substitution: set u = lx + my, solve the resulting ordinary quadratic in u, and the two roots u = n₁, n₂ are the two component lines lx + my + n₁ = 0 and lx + my + n₂ = 0. Because the components are parallel, the distance between them is a one-line computation — the constant gap divided by the length of the direction vector — and that distance is the quantity the examinations ask for.',
    },
    {
      kind: 'derivation',
      title: 'The parallel band and its distance',
      statement: 'Claim: when h² = ab and the pair is real and non-degenerate, the pair (3.3) splits as (lx + my + n₁)(lx + my + n₂) = 0 with both components of direction (l, m), and the perpendicular distance between the two lines is |n₁ − n₂|/√(l² + m²).',
      steps: [
        {
          label: 'Read the shared direction',
          explanation: 'h² = ab makes the direction quadratic a perfect square, so the homogeneous part is the square of one linear form (up to a constant factor): both components are parallel to the single direction that form carries.',
          formula: 'ax^2 + 2hxy + by^2 = k\\,(lx + my)^2',
        },
        {
          label: 'Factor with the shared bracket',
          explanation: 'Every component must then be of the form lx + my + constant; rescaling so the bracket is exactly lx + my, the pair reads as the product of two such brackets — the quadratic part contributes k, absorbed into the constants.',
          formula: '(lx + my + n_1)(lx + my + n_2) = 0',
        },
        {
          label: 'Measure the gap',
          explanation: 'Take any point (x₀, y₀) on the first line, so lx₀ + my₀ + n₁ = 0. Its signed distance to the second line is |lx₀ + my₀ + n₂|/√(l² + m²) — the Chapter 2.2 distance formula — and the numerator collapses to |n₂ − n₁| because the point already satisfies the first bracket.',
          formula: 'd = \\frac{|n_1 - n_2|}{\\sqrt{l^2 + m^2}}',
        },
        {
          label: 'Witness the machine',
          explanation: 'Two engine witnesses close the derivation: the bracket pair (x + 2y − 2)(x + 2y − 3) has d = |−3 − (−2)|/√(1 + 4) = 1/√5 = 0.4472136, and the pinned exercise pair (3x − 4y + 2)(3x − 4y − 6) has d = |−6 − 2|/√(9 + 16) = 8/5 = 1.6000000.',
          formula: 'd = \\frac{1}{\\sqrt{5}} = 0.4472136 \\quad \\text{and} \\quad d = \\frac{8}{5} = 1.6000000',
        },
      ],
      result: 'For parallel pairs the whole story is one normalised constant gap — Equation (3.10) — and the fingerprint h² = ab is the signal to reach for the bracket substitution instead of the general splitting methods.',
    },
    {
      kind: 'equation',
      latex: '(lx + my + n_1)(lx + my + n_2) = 0 \\qquad (h^2 = ab) \\tag{3.9}',
      note: 'The parallel-pair template: one direction, two constants. Reading back from (3.3), the direction bracket can be taken as (a, h) or equivalently (h, b) — they are proportional when h² = ab — and the constants n₁, n₂ solve a quadratic whose roots the substitution u = lx + my exposes.',
    },
    {
      kind: 'equation',
      latex: 'd = \\frac{|n_1 - n_2|}{\\sqrt{l^2 + m^2}} \\tag{3.10}',
      note: 'Distance between the two lines of a parallel pair: the constant gap normalised by the direction norm. The same number answers “find the distance between the lines of the pair” without any splitting beyond the bracket roots — and it is the quantity the boards love to examine.',
    },
    {
      kind: 'figure',
      caption: 'The parallel band of Illustration 5, true to scale: the two components x + 2y − 2 = 0 and x + 2y − 3 = 0 run as a strip of slope −1/2, and the amber perpendicular between them has length d = |−3 − (−2)|/√(1² + 2²) = 1/√5 = 0.4472136. The norm √5 divides the raw constant gap 1 — the raw gap along the y-axis is NOT the distance, and the figure shows why: the strip is oblique to the axis, so the perpendicular is shorter than any axis-parallel cut. Every parallel-pair distance question is this picture with different numbers.',
      svg: cg301F6(
        'The parallel band: the pair (x + 2y − 2)(x + 2y − 3) = 0 as a strip of slope −1/2 with perpendicular distance 1/√5 = 0.4472136 between its lines',
        'A coordinate frame with two parallel blue lines of slope −1/2, labelled x + 2y − 2 = 0 and x + 2y − 3 = 0, forming an oblique band. The amber perpendicular segment between them carries the badge d = |−3 − (−2)|/√(1² + 2²) = 1/√5 = 0.4472136, with the right angle marked where it meets both lines. A badge records the fingerprint h² = ab (4 = 4) and the substitution u = x + 2y that split the pair.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the parallel band, split and measured',
      steps: [
        'The pinned sentence: $(x + 2y)^2 - 5(x + 2y) + 6 = 0$. Expanding: $x^2 + 4xy + 4y^2 - 5x - 10y + 6 = 0$, so $(a, b, h, g, f, c) = (1, 4, 2, -5/2, -5, 6)$.',
        'Fingerprint: $h^2 = 4$ and $ab = 1 \\cdot 4 = 4$ — equal, so the pair is parallel (and Equation (3.7) would divide by zero: parallel lines have no finite intersection).',
        'Condition, for completeness: $abc = 24$; $2fgh = 2(-5)(-5/2)(2) = 50$; $af^2 = 25$; $bg^2 = 4 \\cdot 25/4 = 25$; $ch^2 = 6 \\cdot 4 = 24$. Sum: $24 + 50 - 25 - 25 - 24 = 0$ — a genuine pair, not a degenerate point.',
        'Bracket substitution: with $u = x + 2y$ the sentence is $u^2 - 5u + 6 = 0 = (u - 2)(u - 3)$, so $u = 2$ or $u = 3$.',
        'Components: $x + 2y - 2 = 0$ and $x + 2y - 3 = 0$ — both of slope $-1/2$, confirming the parallel reading. Multiply back: $(x + 2y - 2)(x + 2y - 3) = (x + 2y)^2 - 5(x + 2y) + 6$, the given sentence by construction.',
        'Distance by (3.10): $d = \\dfrac{|{-3} - ({-2})|}{\\sqrt{1^2 + 2^2}} = \\dfrac{1}{\\sqrt{5}} = 0.4472136$.',
        'Cross-check with a point: $(2, 0)$ lies on the first component ($2 + 0 - 2 = 0$); its distance to the second is $|2 + 0 - 3|/\\sqrt{5} = 1/\\sqrt{5}$ — the same number by the Chapter 2.2 distance formula, two roads one answer.',
      ],
      answer: '(x + 2y)² − 5(x + 2y) + 6 = 0 splits as (x + 2y − 2)(x + 2y − 3); both lines have slope −1/2 and the band distance is 1/√5 = 0.4472136, certified by formula and by point-substitution.',
    },
    {
      kind: 'para',
      text: 'Two boundary remarks keep this section honest. First, the doubled line: if the bracket quadratic has a repeated root — say (x + 2y − 1)² = 0 — the pair degenerates to one line counted twice, the distance collapses to zero, and any answer bigger than zero is a reading error; the condition (3.4) still holds, which is why the split, not the condition alone, is the final arbiter. Second, the boards ask this distance question in both directions: given the pair, find the distance (Illustration 5); or given the direction and the distance, rebuild the constants (the same algebra run backward — pick n₂ − n₂ = d·√(l² + m²)... more precisely set |n₁ − n₂| = d·√(l² + m²) and choose the constant offset freely, since a parallel pair may slide as a unit). JEE papers prefer the first direction with an ugly-looking sextet whose fingerprint h² = ab is buried — check the fingerprint before you split, and half the work evaporates.',
    },

    /* -------------------------------------------------------------- */
    /* 8. THE TOOLKIT ASSEMBLED                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Toolkit Assembled' },
    {
      kind: 'para',
      text: 'The lesson has built four tools on one foundation, and the examination uses them chained, not in isolation. The chain runs: reality gate (h² − ab ≥ 0), then the pair condition (3.4) or its determinant (3.5), then the split (Methods A or B), then whatever the question actually wants — the angle table borrowed from Lesson 3.2, the intersection (3.7) or its shortcut (3.8), or the parallel distance (3.10). The table below lines the tools up against the questions they answer, each with an engine-certified witness from this lesson. Read it as a routing diagram: identify what is asked, jump to the matching tool, and let the chain fill whatever the tool needs from the steps before it.',
    },
    {
      kind: 'table',
      caption: 'The second-degree toolkit of Lesson 3.1 — question, tool, and an engine-certified witness for each',
      head: ['Question', 'Tool', 'Engine witness'],
      rows: [
        ['Is this second-degree sentence a pair?', 'Reality gate h² ≥ ab, then the condition abc + 2fgh − af² − bg² − ch² = 0 or the determinant (3.5)', 'W2 sextet: −48 + 25 − 50 − 2 + 75 over 4 = 0 exactly'],
        ['Which lines exactly?', 'Method A: quadratic in x (3.6); Method B: matching constants through the homogeneous part; always multiply back', '2x² + xy − 3y² + 5x + 5y + 2 = (2x + 3y + 1)(x − y + 2)'],
        ['Where do the lines meet?', 'Formula (3.7) or the shortcut pair (3.8) — the latter not for slopes', 'W2 pair: (−7/3, 5/3); E4 pair: (−32/23, 17/23)'],
        ['Are the lines parallel, and how far apart?', 'Fingerprint h² = ab; bracket substitution; distance |n₁ − n₂|/√(l² + m²) (3.10)', '(x + 2y − 2)(x + 2y − 3): d = 1/√5 = 0.4472136'],
        ['What angle do the lines make?', 'tan θ = 2√(h² − ab)/|a + b| — full derivation in Lesson 3.2', 'W1 pair: tan θ = 5; E1 pair: tan θ = 11/2'],
      ],
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The product machine (3.1) builds pairs from lines, and the matching relations (3.2) read the expansion backward — the conversion table the whole chapter runs on.',
        'The condition (3.4) is necessary, the determinant (3.5) is its symmetric certificate, and neither is sufficient over the reals: the point (√3, 1) of Illustration 1 satisfies the condition without being a pair.',
        'Splitting has two standard roads — the quadratic in x with its guaranteed perfect-square discriminant, and the matching-constants march through the homogeneous part — and both end at the multiply-back check.',
        'The intersection formula (3.7) and the partial-derivative shortcut (3.8) are one computation in two clothes; the shortcut lines share only the crossing point with the components.',
        'The parallel fingerprint h² = ab switches the machinery to the bracket substitution (3.9) and the band distance (3.10) — one normalised constant gap.',
        'Every answer in this lesson closes with explicit arithmetic: multiply back, substitute the point, re-measure the distance. Verification is not decoration; it is the method.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this sits in the examination',
      text: 'In JEE Main’s Coordinate Geometry block this lesson is a scoring engine: the condition check on a parameter (Exercise 2’s k = 3 pattern), the bracket-split of a parallel pair, and the intersection shortcut are each one-minute items, and the necessary-not-sufficient trap is a favourite assertion-reason question — remember that the condition can be satisfied by a single point. Board examinations ask the derivation of the condition from the quadratic in x and the intersection formula from the shift of origin, both of which this lesson carries in full. Lesson 3.2 builds the angle and bisector tables on the same coefficients, and Lesson 3.3 homogenizes curves through the origin — every one of those computations will call the condition, the split or the intersection of THIS lesson as its first move, so the twelve exercises below are not optional drill; they are the shared vocabulary of the rest of the chapter.',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named: this lesson made the second-degree sentence speak with two voices — one equation, two lines, with the condition, the split, the intersection and the parallel distance as the four tools for hearing each voice separately. Lesson 3.2, Angle Bisectors of a Pair, works the ANGLE machinery the borrowed table of this lesson only invoked: the slope identities m₁ + m₂ = −2h/b and m₁m₂ = a/b, the angle table tan θ = 2√(h² − ab)/|a + b| in full dress, and the bisector equation built from equal distances to the two components. Lesson 3.3, Homogenization: Curves through the Origin, takes the pair condition and the split to the curve-and-line setting: the lines joining the origin to the points where a line cuts a curve form a pair whose equation is read off by homogenizing, and the angle between them decides perpendicularity questions about chords and tangents. Both lessons will use the vocabulary register below without re-teaching it — the register is the chapter’s contract with its readers.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Joint equation (pair)', def: 'The single second-degree equation S = L₁·L₂ = 0 that names two lines at once; its solution set is the union of the two component lines, by the zero-product law.' },
        { term: 'Component lines', def: 'The two straight lines whose product is the joint equation; recovering them from the expanded sentence is called splitting the pair.' },
        { term: 'General second-degree equation', def: 'ax² + 2hxy + by² + 2gx + 2fy + c = 0 — the six-coefficient envelope of every pair; the 2s price the symmetry of the cross and linear coefficients.' },
        { term: 'Half-coefficients h, g, f', def: 'Half the xy, x and y coefficients respectively: 2h, 2g, 2f sit in the equation while h, g, f appear in the formulas, keeping the condition and the intersection formula free of stray factors of 2.' },
        { term: 'Homogeneous part', def: 'The degree-two piece ax² + 2hxy + by²; for a genuine pair it is the joint equation of the pair of lines through the origin parallel to the components.' },
        { term: 'Direction discriminant h² − ab', def: 'The combination deciding the component directions: h² > ab real and distinct, h² = ab one repeated direction (parallel pair), h² < ab non-real — no real pair.' },
        { term: 'Pair condition', def: 'abc + 2fgh − af² − bg² − ch² = 0: the necessary algebraic gate every pair of lines passes; equivalent to the vanishing of the 3×3 determinant of (3.5).' },
        { term: 'Necessary versus sufficient', def: 'A necessary condition must hold whenever the property holds; a sufficient condition guarantees the property. The pair condition is necessary only — Illustration 1’s point (√3, 1) satisfies it without being a pair.' },
        { term: 'Degenerate pair', def: 'A condition-satisfying second-degree sentence that is not two real lines: a single point (a collapsed ellipse), a doubled line, or two imaginary lines meeting at a real point.' },
        { term: 'Quadratic-in-x method (Method A)', def: 'Splitting by regarding the equation as a quadratic in x with y as a parameter; the discriminant (h² − ab)y² + 2(gh − af)y + (g² − ac) is a perfect square in y exactly when the pair condition holds, and the two roots give the two lines.' },
        { term: 'Matching-constants method (Method B)', def: 'Splitting by factoring the homogeneous part into (l₁x + m₁y)(l₂x + m₂y), appending constants λ and μ, and matching the x, y and constant coefficients to solve for them.' },
        { term: 'Point of intersection', def: 'The common zero of both components: ((bg − hf)/(h² − ab), (af − gh)/(h² − ab)); the denominator h² − ab vanishing faithfully reports that parallel lines have no finite meeting point.' },
        { term: 'Partial-derivative shortcut', def: 'The pair of linear equations ax + hy + g = 0 and hx + by + f = 0 obtained by setting ∂S/∂x and ∂S/∂y to zero; their solution is the intersection — but the two shortcut lines are NOT the component lines.' },
        { term: 'Parallel pair and band distance', def: 'When h² = ab the pair splits as (lx + my + n₁)(lx + my + n₂); the perpendicular distance between the lines is the normalised constant gap |n₁ − n₂|/√(l² + m²).' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. THE QUIZ                                                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The general second-degree equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 represents a pair of straight lines only if',
          options: ['h² − ab > 0', 'h² = ab', 'abc + 2fgh − af² − bg² − ch² = 0', 'a + b = 0', 'abc − 2fgh + af² + bg² + ch² = 0'],
          answer: 2,
          explain: 'The pair condition (3.4) is the necessary gate every genuine pair passes, and it is the line the chapter derives from the quadratic in x. Option 1 (h² = ab) is the parallel-pair fingerprint — a special case, not the general test. Option 0 (h² − ab > 0) is only the reality gate: it certifies real distinct directions, and it fails to be the answer both because a pair may be parallel and because reality alone never produced a pair (Illustration 1 has non-real directions AND satisfies the condition). Option 3 (a + b = 0) is the perpendicularity signature belonging to Lesson 3.2. Option 4 flips every sign — on the W2 sextet it reads −12 − 25/4 − 25/2 − 1/2 + 75/4, which is not zero, while the correct order is.',
        },
        {
          q: 'The point of intersection of the pair ax² + 2hxy + by² + 2gx + 2fy + c = 0 is',
          options: ['((bg − hf)/(h² − ab), (af − gh)/(h² − ab))', '((af − gh)/(h² − ab), (bg − hf)/(h² − ab))', '((bg + hf)/(h² − ab), (af + gh)/(h² − ab))', '((hf − bg)/(h² − ab), (gh − af)/(h² − ab))', '((bg − hf)/(h² + ab), (af − gh)/(h² + ab))'],
          answer: 0,
          explain: 'Test every option on the W2 sextet (a, b, h, g, f, c) = (2, 2, 5/2, 1/2, 5/2, −3), where h² − ab = 9/4 and the true point is (−7/3, 5/3). Option 0 delivers it: (1 − 25/4)/(9/4) = −7/3 and (5 − 5/4)/(9/4) = 5/3. Option 1 swaps the two numerators and lands at (5/3, −7/3) — a different point of the plane. Option 2 flips both minus signs to pluses and drifts to (29/9, 25/9) ≈ (3.2222, 2.7778). Option 3 negates both numerators, giving the origin-reflected point (7/3, −5/3). Option 4 replaces the denominator h² − ab = 9/4 by h² + ab = 41/4, shrinking the point to (−21/41, 15/41) ≈ (−0.5122, 0.3659). None of the wrong options satisfies both component equations x + 2y − 1 = 0 and 2x + y + 3 = 0.',
        },
        {
          q: 'The equation x² + 2y² − 2√3x − 4y + 5 = 0 represents',
          options: ['a pair of real intersecting lines', 'a pair of parallel real lines', 'a circle with centre (√3, 1)', 'the empty set — no real points at all', 'a single point, namely (√3, 1)'],
          answer: 4,
          explain: 'Completing squares gives (x − √3)² + 2(y − 1)² = 0 — a sum of two nonnegative terms, which vanishes only when both vanish, i.e. at x = √3, y = 1. Option 5 is the honest verdict. Options 0 and 1 trust the condition abc + 2fgh − af² − bg² − ch² = 10 − 4 − 6 = 0, which IS satisfied — the necessary-not-sufficient trap in the flesh; option 0 also ignores h² − ab = −2, which forbids real directions outright. Option 2 misreads a completed square as a circle, but the two square coefficients differ (1 against 2), and a circle needs them equal with the linear halves matching. Option 3 overshoots: the point (√3, 1) does satisfy the equation (3 + 2 − 6 − 4 + 5 = 0), so the solution set is exactly one point — nonempty, and a pair of imaginary lines over the complex numbers.',
        },
        {
          q: 'The distance between the two lines of the pair (x + 2y)² − 5(x + 2y) + 6 = 0 is',
          options: ['1/5 = 0.2000000', '1/√2 = 0.7071068', '√5 = 2.2360680', '1 = 1.0000000', '1/√5 = 0.4472136'],
          answer: 4,
          explain: 'The bracket substitution u = x + 2y splits the pair into x + 2y − 2 = 0 and x + 2y − 3 = 0, and Equation (3.10) gives d = |−3 − (−2)|/√(1² + 2²) = 1/√5 = 0.4472136. Option 0 squares the norm, dividing by 5² instead of 5. Option 1 uses the wrong direction norm √(1² + 1²), as if the bracket were x + y. Option 2 inverts the answer — √5 is the direction norm, not the distance. Option 3 reports the raw constant gap |3 − 2| = 1 without the normalisation, forgetting that the strip is oblique to the axes. The cross-check settles it: the point (2, 0) lies on the first line, and its distance to the second is |2 + 0 − 3|/√5 = 1/√5.',
        },
        {
          q: 'For the pair S = ax² + 2hxy + by² + 2gx + 2fy + c = 0, the two lines ax + hy + g = 0 and hx + by + f = 0 obtained from the partial derivatives are',
          options: ['the two component lines of the pair', 'two auxiliary lines that meet at the point of intersection of the components — but are not the components', 'the angle bisectors of the pair', 'a pair of lines parallel to the components', 'the lines joining the origin to the two components'],
          answer: 1,
          explain: 'Both shortcut lines pass through the intersection ((bg − hf)/(h² − ab), (af − gh)/(h² − ab)) — substituting kills both — but their slopes come from their own coefficients. Witness on the W2 pair: the shortcut lines 2x + (5/2)y + 1/2 = 0 and (5/2)x + 2y + 5/2 = 0 have slopes −4/5 and −5/4, while the component lines x + 2y − 1 = 0 and 2x + y + 3 = 0 have slopes −1/2 and −2 — four different lines sharing one point, which is option 1’s verdict. Option 0 is the classic trap; reporting the shortcut lines as the components forfeits every slope, angle and bisector mark that follows. Option 2 confuses the shortcut with the bisector machinery of Lesson 3.2, which needs the (x² − y²)/(a − b) = xy/h construction. Option 3 would require equal slopes — but −4/5 ≠ −5/4. Option 4 describes the homogeneous part ax² + 2hxy + by² = 0, whose lines pass through the ORIGIN, not through the intersection.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE EXERCISES — the ladder L1 to L5                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — twelve questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Expand the product (x + y + 1)(2x − y + 3) = 0 into a single second-degree equation, and read off the six coefficients a, b, 2h, 2g, 2f, c of the general form (3.3).',
              solution: [
                'Multiply term by term: $x(2x - y + 3) + y(2x - y + 3) + 1 \\cdot (2x - y + 3)$.',
                'Collect: $2x^2 - xy + 3x + 2xy - y^2 + 3y + 2x - y + 3 = 2x^2 + xy - y^2 + 5x + 2y + 3$.',
                'So the joint equation is $2x^2 + xy - y^2 + 5x + 2y + 3 = 0$ with $a = 2$, $2h = 1$, $b = -1$, $2g = 5$, $2f = 2$, $c = 3$ — hence $h = 1/2$, $g = 5/2$, $f = 1$.',
                'Check against the matching relations (3.2): $a = 1 \\cdot 2 = 2$; $b = 1 \\cdot (-1) = -1$; $c = 1 \\cdot 3 = 3$; $2h = 1(-1) + 2(1) = 1$; $2g = 1 \\cdot 3 + 2 \\cdot 1 = 5$; $2f = 1 \\cdot 3 + (-1)(1) = 2$ — all consistent.',
                'Note the register: the 2s live in the EQUATION; the names h, g, f carry the halves.',
              ],
              answer: '2x² + xy − y² + 5x + 2y + 3 = 0; a = 2, b = −1, 2h = 1 (h = 1/2), 2g = 5 (g = 5/2), 2f = 2 (f = 1), c = 3.',
            },
            {
              q: 'Split the homogeneous pair 2x² − 5xy + 3y² = 0 into its two component lines and state the slope of each.',
              solution: [
                'Factor at sight: $2x^2 - 5xy + 3y^2 = (2x - 3y)(x - y)$.',
                'Check the cross-terms: $-2xy - 3xy = -5xy$, and the squares $2x^2$, $3y^2$ both return — the product is the given pair.',
                'So the components are $2x - 3y = 0$ and $x - y = 0$, both through the origin — as every homogeneous pair must be.',
                'Slopes: $2x - 3y = 0$ gives $y = \\dfrac{2}{3}x$, slope $\\dfrac{2}{3}$; $x - y = 0$ gives $y = x$, slope $1$.',
                'Identity check: $m_1 m_2 = \\dfrac{2}{3} \\cdot 1 = \\dfrac{2}{3} = \\dfrac{a}{b}$ and $m_1 + m_2 = \\dfrac{5}{3} = -\\dfrac{2h}{b}$ — the slope identities Lesson 3.2 derives in full.',
              ],
              answer: '(2x − 3y)(x − y) = 0; slopes 2/3 and 1, both lines through the origin.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find all values of the constant k for which 3x² + 10xy + 3y² + 6x + 10y + k = 0 represents a pair of straight lines, and split the pair at your value.',
              solution: [
                'Read the sextet: $a = 3$, $b = 3$, $h = 5$, $g = 3$, $f = 5$, $c = k$.',
                'Apply the condition (3.4): $abc + 2fgh - af^2 - bg^2 - ch^2 = 9k + 2 \\cdot 5 \\cdot 3 \\cdot 5 - 3 \\cdot 25 - 3 \\cdot 9 - 25k = -16k + 48$.',
                'Set it to zero: $-16k + 48 = 0$, so $k = 3$ — the unique value, since the condition is necessary and no other k can pass.',
                'Reality gate: $h^2 - ab = 25 - 9 = 16 > 0$ — real, distinct directions.',
                'Split by Method B: homogeneous part $3x^2 + 10xy + 3y^2 = (x + 3y)(3x + y)$; components $(x + 3y + \\lambda)(3x + y + \\mu)$ with $\\lambda + 3\\mu = 6$, $3\\lambda + \\mu = 10$, $\\lambda\\mu = 3$.',
                'Solve the first two: doubling the first gives $2\\lambda + 6\\mu = 12$; subtract the second: $5\\mu = 2$... take instead $\\lambda = 6 - 3\\mu$ from the first and substitute: $3(6 - 3\\mu) + \\mu = 10$, so $18 - 8\\mu = 10$, $\\mu = 1$, $\\lambda = 3$ — and $\\lambda\\mu = 3$ matches.',
                'So the pair is $(x + 3y + 1)(3x + y + 3) = 0$. Multiply back: $3x^2 + xy + 3x + 9xy + 3y^2 + 9y + x + 3y + 3 = 3x^2 + 10xy + 3y^2 + 6x + 10y + 3$ — the given equation at $k = 3$, term by term.',
              ],
              answer: 'k = 3 (condition −16k + 48 = 0); the pair splits as (x + 3y + 1)(3x + y + 3) = 0.',
            },
            {
              q: 'Use the pair condition to decide whether 4x² − 4xy + y² − 6x + 3y + 2 = 0 represents a pair of straight lines; then split it and name the geometry of the pair.',
              solution: [
                'Sextet: $a = 4$, $b = 1$, $h = -2$, $g = -3$, $f = 3/2$, $c = 2$.',
                'Condition (3.4): $abc = 8$; $2fgh = 2 \\cdot (3/2)(-3)(-2) = 18$; $af^2 = 4 \\cdot 9/4 = 9$; $bg^2 = 1 \\cdot 9 = 9$; $ch^2 = 2 \\cdot 4 = 8$. Sum: $8 + 18 - 9 - 9 - 8 = 0$ — the condition holds exactly.',
                'Parallel fingerprint: $h^2 = 4$ and $ab = 4$ — equal. The two directions coincide; expect parallel lines (this is Section 7’s case arriving early).',
                'Bracket substitution: the quadratic part is $(2x - y)^2$ and the linear part is $-3(2x - y)$; write $u = 2x - y$: the sentence is $u^2 - 3u + 2 = (u - 1)(u - 2)$.',
                'So the pair is $(2x - y - 1)(2x - y - 2) = 0$ — two parallel lines of slope 2.',
                'Multiply back: $(2x - y)^2 - 3(2x - y) + 2 = 4x^2 - 4xy + y^2 - 6x + 3y + 2$ — matches term by term.',
                'Band distance by (3.10): $d = |{-2} - ({-1})|/\\sqrt{2^2 + (-1)^2} = 1/\\sqrt{5} = 0.4472136$.',
              ],
              answer: 'The condition reads 8 + 18 − 9 − 9 − 8 = 0, so it is a pair: (2x − y − 1)(2x − y − 2) = 0, parallel lines of slope 2, band distance 1/√5 = 0.4472136.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Split 6x² + 5xy − 4y² + 7x + 13y − 3 = 0 into its component lines, and find the tangent of the angle between them.',
              solution: [
                'Homogeneous part: $6x^2 + 5xy - 4y^2 = (2x - y)(3x + 4y)$ — check: $8xy - 3xy = 5xy$ across the middle.',
                'Matching constants: components $(2x - y + \\lambda)(3x + 4y + \\mu)$ with $2\\mu + 3\\lambda = 7$, $4\\lambda - \\mu = 13$, $\\lambda\\mu = -3$.',
                'From the second, $\\mu = 4\\lambda - 13$; substitute into the first: $8\\lambda - 26 + 3\\lambda = 7$, so $11\\lambda = 33$, $\\lambda = 3$, $\\mu = -1$. Constant check: $\\lambda\\mu = -3$.',
                'So the pair is $(2x - y + 3)(3x + 4y - 1) = 0$.',
                'Multiply back: $6x^2 + 8xy - 2x - 3xy - 4y^2 + y + 9x + 12y - 3 = 6x^2 + 5xy - 4y^2 + 7x + 13y - 3$ — matches.',
                'Angle table: $a = 6$, $b = -4$, $h = 5/2$; $h^2 - ab = 25/4 + 24 = 121/4$; $|a + b| = 2$. So $\\tan\\theta = \\dfrac{2\\sqrt{121/4}}{2} = \\dfrac{11}{2} = 5.5$ (acute angle $\\approx 79.70^\\circ$).',
                'Slope cross-check: slopes $2$ and $-3/4$; the tangent subtraction formula gives $\\left|\\dfrac{2 - (-3/4)}{1 + 2 \\cdot (-3/4)}\\right| = \\left|\\dfrac{11/4}{-1/2}\\right| = \\dfrac{11}{2}$ — the sign discarded belongs to the obtuse angle, as the table stipulates.',
              ],
              answer: '(2x − y + 3)(3x + 4y − 1) = 0; tan θ = 11/2 (θ ≈ 79.70°).',
            },
            {
              q: 'Split 6x² − xy − 2y² + 5x + 6y − 4 = 0 by the quadratic-in-x method, and find its point of intersection.',
              solution: [
                'Gates: $h = -1/2$, $a = 6$, $b = -2$, so $h^2 - ab = 1/4 + 12 = 49/4 > 0$; condition: $abc + 2fgh - af^2 - bg^2 - ch^2 = 48 - 15/2 - 54 + 25/2 + 1 = 0$ exactly (here $f = 3$, $g = 5/2$, $c = -4$).',
                'Quadratic in $x$: $6x^2 + (5 - y)x + (-2y^2 + 6y - 4) = 0$.',
                'Discriminant: $(5 - y)^2 - 24(-2y^2 + 6y - 4) = y^2 - 10y + 25 + 48y^2 - 144y + 96 = 49y^2 - 154y + 121 = (7y - 11)^2$ — the perfect square the condition promised.',
                'Roots: $x = \\dfrac{(y - 5) \\pm (7y - 11)}{12}$. Plus branch: $x = \\dfrac{8y - 16}{12} = \\dfrac{2y - 4}{3}$, i.e. $3x - 2y + 4 = 0$. Minus branch: $x = \\dfrac{6 - 6y}{12} = \\dfrac{1 - y}{2}$, i.e. $2x + y - 1 = 0$.',
                'Multiply back: $(3x - 2y + 4)(2x + y - 1) = 6x^2 + 3xy - 3x - 4xy - 2y^2 + 2y + 8x + 4y - 4 = 6x^2 - xy - 2y^2 + 5x + 6y - 4$ — matches term by term.',
                'Intersection: solve $3x - 2y = -4$ and $2x + y = 1$ together: from the second $y = 1 - 2x$; substitute: $3x - 2 + 4x = -4$, so $7x = -2$, $x = -2/7 = -0.2857143$, $y = 1 + 4/7 = 11/7 = 1.5714286$.',
                'Verify on both components: $2(-2/7) + 11/7 - 1 = (-4 + 11)/7 - 1 = 0$ and $3(-2/7) - 2(11/7) + 4 = (-6 - 22)/7 + 4 = 0$.',
              ],
              answer: '6x² − xy − 2y² + 5x + 6y − 4 = (2x + y − 1)(3x − 2y + 4); intersection (−2/7, 11/7) = (−0.2857143, 1.5714286), verified on both components.',
            },
            {
              q: 'The pair 2x² − 6y² + xy − 2x + 17y − 12 = 0 is cut by the vertical line x = 1. Find the two points where the slice meets the pair, and check each in the full equation.',
              solution: [
                'Substitute $x = 1$ into the joint equation: $2(1)^2 - 6y^2 + y - 2(1) + 17y - 12 = -6y^2 + 18y - 12$.',
                'Factor: $-6y^2 + 18y - 12 = -6(y^2 - 3y + 2) = -6(y - 1)(y - 2)$.',
                'Roots: $y = 1$ and $y = 2$ — the slice meets the pair at $(1, 1)$ and $(1, 2)$.',
                'Check $(1, 1)$ in the full equation: $2 - 6 + 1 - 2 + 17 - 12 = 0$. Check $(1, 2)$: $2 - 24 + 2 - 2 + 34 - 12 = 0$. Both admitted.',
                'Why exactly two points: a vertical slice crosses each non-vertical component once, and no component here is the slice itself — so the sliced quadratic in y has exactly two roots.',
                'Full split for reference: the pair is $(2x - 3y + 4)(x + 2y - 3) = 0$ — check: $4xy - 3xy = xy$, $-6x + 4x = -2x$, $9y + 8y = 17y$, $c = -12$. Indeed $x + 2y - 3$ vanishes at $(1, 1)$ and $2x - 3y + 4$ vanishes at $(1, 2)$: each crossing belongs to one component.',
              ],
              answer: '(1, 1) and (1, 2); both satisfy the full equation, and they are the crossings of the slice with x + 2y − 3 = 0 and 2x − 3y + 4 = 0 respectively.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Find the joint equation of the pair of lines through (2, 3) that is parallel to the pair (2x − 5y)(x − y) = 0, and verify that (2, 3) lies on both of your components.',
              solution: [
                'Parallel components keep the homogeneous parts and change only the constants: the new pair must be $(2x - 5y + \\lambda)(x - y + \\mu) = 0$.',
                'Demand the point on BOTH components (it will then be their intersection): $2(2) - 5(3) + \\lambda = 0$ gives $\\lambda = 11$; $2 - 3 + \\mu = 0$ gives $\\mu = 1$.',
                'So the pair is $(2x - 5y + 11)(x - y + 1) = 0$.',
                'Expand: $2x^2 - 2xy + 2x - 5xy + 5y^2 - 5y + 11x - 11y + 11 = 2x^2 - 7xy + 5y^2 + 13x - 16y + 11$.',
                'Verification on both components: $2(2) - 5(3) + 11 = 4 - 15 + 11 = 0$ and $2 - 3 + 1 = 0$ — the point is on both lines at once.',
                'Structural note: the original pair $(2x - 5y)(x - y)$ meets at the origin; the new pair meets at $(2, 3)$ (solve $2x - 5y = -11$, $x - y = -1$: subtract to get $-3x = -6$... more directly, $x = y - 1$ gives $2y - 2 - 5y = -11$, so $y = 3$, $x = 2$). The homogeneous part $2x^2 - 7xy + 5y^2$ is unchanged — parallelism is exactly the survival of the degree-two coefficients under translation.',
              ],
              answer: '(2x − 5y + 11)(x − y + 1) = 2x² − 7xy + 5y² + 13x − 16y + 11; (2, 3) satisfies both components, so it is the new pair’s intersection.',
            },
            {
              q: 'Find the point of intersection of the pair 6x² + 5xy − 21y² + 13x + 38y − 5 = 0 by splitting it, and confirm the same point with the formula (3.7). (The source book prints the y-coordinate as 17/32; compute honestly and comment.)',
              figures: [
                {
                  caption: 'The split pair 6x² + 5xy − 21y² + 13x + 38y − 5 = 0 = (3x + 7y − 1)(2x − 3y + 5): the two components meet at (−32/23, 17/23), certified by component-solving and by formula (3.7) — the book’s printed 17/32 is a typo for 17/23.',
                  svg: cg301S1(
                    'Solution diagram: the pair (3x + 7y − 1)(2x − 3y + 5) = 0 with its two component lines meeting at the intersection (−32/23, 17/23)',
                    'A coordinate frame with the blue line 3x + 7y − 1 = 0 (slope −3/7) and the green line 2x − 3y + 5 = 0 (slope 2/3) crossing at the violet point (−32/23, 17/23), labelled also as (−1.3913, 0.7391). A badge records h² − ab = 529/4 = 23²/4 and the formula readings x = (bg − hf)/(h² − ab) = −736/529 = −32/23 and y = (af − gh)/(h² − ab) = 391/529 = 17/23, with a note that 529 = 23² and 391 = 17 × 23.',
                  ),
                },
              ],
              solution: [
                'Gates: $h = 5/2$, $a = 6$, $b = -21$: $h^2 - ab = 25/4 + 126 = 529/4 > 0$. Condition: $abc = 630$; $2fgh = 2(19)(13/2)(5/2) = 1235/2$; $af^2 = 2166$; $bg^2 = -3549/4$; $ch^2 = -125/4$. Over 4: $\\dfrac{2520 + 2470 - 8664 + 3549 + 125}{4} = \\dfrac{0}{4} = 0$ exactly.',
                'Split: homogeneous part $6x^2 + 5xy - 21y^2 = (3x + 7y)(2x - 3y)$ — cross-terms $-9xy + 14xy = 5xy$. Components $(3x + 7y + \\lambda)(2x - 3y + \\mu)$ with $3\\mu + 2\\lambda = 13$, $-3\\lambda + 7\\mu = 38$, $\\lambda\\mu = -5$.',
                'From the first, $\\lambda = (13 - 3\\mu)/2$; substitute into the second: $-39/2 + 9\\mu/2 + 7\\mu = 38$, so $(-39 + 9\\mu + 14\\mu)/2 = 38$, $23\\mu = 115$, $\\mu = 5$, $\\lambda = -1$. Constant check: $\\lambda\\mu = -5$. Pair: $(3x + 7y - 1)(2x - 3y + 5) = 0$.',
                'Intersection by solving the components: $3x + 7y = 1$ and $2x - 3y = -5$. Multiply the first by 3 and the second by 7: $9x + 21y = 3$, $14x - 21y = -35$; add: $23x = -32$, so $x = -32/23$; then $7y = 1 - 3(-32/23) = 1 + 96/23 = 119/23$, so $y = 17/23$.',
                'Formula (3.7): $h^2 - ab = 529/4$; $bg - hf = (-21)(13/2) - (5/2)(19) = -273/2 - 95/2 = -184$, so $x = -184/(529/4) = -736/529 = -32/23$ (since $529 = 23^2$ and $736 = 32 \\cdot 23$); $af - gh = 6 \\cdot 19 - (5/2)(13/2) = 114 - 65/4 = 391/4$, so $y = 391/529 = 17/23$ (since $391 = 17 \\cdot 23$).',
                'Verify on both components: $3(-32/23) + 7(17/23) - 1 = (-96 + 119)/23 - 1 = 0$ and $2(-32/23) - 3(17/23) + 5 = (-64 - 51)/23 + 5 = -5 + 5 = 0$.',
                'On the printed answer: the algebra that produces $23$ as the controlling denominator ($529 = 23^2$) also produces $17$ as the numerator ($391 = 17 \\cdot 23$); $32$ appears nowhere in the computation. The book’s $17/32$ is a transcription slip — we ship $(-32/23, 17/23) = (-1.3913043, 0.7391304)$.',
              ],
              answer: 'Intersection (−32/23, 17/23) ≈ (−1.3913043, 0.7391304), confirmed by component-solving and by formula (3.7); the book’s printed 17/32 is a typo for 17/23.',
            },
            {
              q: 'Use the partial-derivative shortcut (3.8) to find the point of intersection of the pair 2x² + xy − 3y² + 5x + 5y + 2 = 0, and confirm the point lies on both component lines.',
              solution: [
                'Sextet: $a = 2$, $b = -3$, $h = 1/2$, $g = 5/2$, $f = 5/2$, $c = 2$ — the pair Illustration 2 split as $(2x + 3y + 1)(x - y + 2)$.',
                'Shortcut lines: $ax + hy + g = 0$ reads $2x + \\tfrac{1}{2}y + \\tfrac{5}{2} = 0$, i.e. $4x + y + 5 = 0$ after doubling; $hx + by + f = 0$ reads $\\tfrac{1}{2}x - 3y + \\tfrac{5}{2} = 0$, i.e. $x - 6y + 5 = 0$.',
                'Solve: from the second, $x = 6y - 5$; substitute into the first: $24y - 20 + y + 5 = 0$, so $25y = 15$, $y = 3/5$, $x = 18/5 - 5 = -7/5$.',
                'Formula (3.7) agrees: $h^2 - ab = 1/4 + 6 = 25/4$; $bg - hf = (-3)(5/2) - (1/2)(5/2) = -35/4$, so $x = (-35/4)/(25/4) = -7/5$; $af - gh = (2)(5/2) - (1/2)(5/2) = 5 - 5/4 = 15/4$, so $y = (15/4)/(25/4) = 3/5$.',
                'Confirm on the components: $2(-7/5) + 3(3/5) + 1 = (-14 + 9)/5 + 1 = 0$ and $(-7/5) - (3/5) + 2 = -2 + 2 = 0$ — the point is on both lines.',
                'Caution honoured: the shortcut lines $4x + y + 5 = 0$ (slope $-4$) and $x - 6y + 5 = 0$ (slope $1/6$) are NOT the components, whose slopes are $-2/3$ and $1$ — four different lines share the point $(-7/5, 3/5) = (-1.4, 0.6)$.',
              ],
              answer: 'Intersection (−7/5, 3/5) = (−1.4, 0.6), by the shortcut and by formula (3.7); the shortcut lines are auxiliary, not the components.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Show that 9x² − 24xy + 16y² − 12x + 16y − 12 = 0 is a parallel pair, split it, and find the distance between its lines.',
              figures: [
                {
                  caption: 'The parallel band of the pinned exercise pair: components 3x − 4y + 2 = 0 and 3x − 4y − 6 = 0 of slope 3/4, with the perpendicular gap marked; the norm √(3² + 4²) = 5 divides the constant gap 8 to give d = 8/5 = 1.6000000.',
                  svg: cg301S2(
                    'Solution diagram: the parallel pair (3x − 4y + 2)(3x − 4y − 6) = 0 with band distance 8/5 between its two lines of slope 3/4',
                    'A coordinate frame with two parallel blue lines of slope 3/4, labelled 3x − 4y + 2 = 0 and 3x − 4y − 6 = 0, forming a band. The amber perpendicular segment between them carries the badge d = |−6 − 2|/√(9 + 16) = 8/5 = 1.6000000, the right angles marked where it meets both lines. A second badge records the fingerprint h² = ab (144 = 144) and the substitution u = 3x − 4y that split the pair.',
                  ),
                },
              ],
              solution: [
                'Fingerprint: $h = -12$, $a = 9$, $b = 16$ — $h^2 = 144 = ab$. The directions coincide: a parallel pair, and Equation (3.7) would divide by zero, faithfully reporting no finite intersection.',
                'Condition for completeness: $abc = 9 \\cdot 16 \\cdot (-12) = -1728$; $2fgh = 2(8)(-6)(-12) = 1152$; $af^2 = 9 \\cdot 64 = 576$; $bg^2 = 16 \\cdot 36 = 576$; $ch^2 = -12 \\cdot 144 = -1728$. Sum: $-1728 + 1152 - 576 - 576 + 1728 = 0$ — a genuine pair, not a degenerate point.',
                'Split by the bracket substitution: the quadratic part is $(3x - 4y)^2$ and the linear part is $-4(3x - 4y)$; write $u = 3x - 4y$: the sentence is $u^2 - 4u - 12 = (u + 2)(u - 6)$.',
                'So the components are $3x - 4y + 2 = 0$ and $3x - 4y - 6 = 0$ — the split $(3x - 4y + 2)(3x - 4y - 6)$.',
                'Multiply back: $(3x - 4y + 2)(3x - 4y - 6) = 9x^2 - 12xy - 18x - 12xy + 16y^2 + 24y + 6x - 8y - 12 = 9x^2 - 24xy + 16y^2 - 12x + 16y - 12$ — matches term by term.',
                'Distance by (3.10): $d = |{-6} - 2|/\\sqrt{3^2 + (-4)^2} = 8/5 = 1.6000000$.',
                'Cross-check with a point: $(-2/3, 0)$ lies on the first component ($-2 + 2 = 0$); its distance to the second is $|3(-2/3) - 0 - 6|/5 = |-8|/5 = 8/5$ — the same number by the Chapter 2.2 distance formula.',
              ],
              answer: '(3x − 4y + 2)(3x − 4y − 6) = 0; parallel lines of slope 3/4 with band distance 8/5 = 1.6000000.',
            },
            {
              q: 'Carry the full discipline on 8x² + 14xy − 15y² − 8x + 19y − 6 = 0: verify the condition, split the pair, and find the point of intersection.',
              solution: [
                'Sextet: $a = 8$, $b = -15$, $h = 7$, $g = -4$, $f = 19/2$, $c = -6$.',
                'Condition (3.4): $abc = 8(-15)(-6) = 720$; $2fgh = 2(19/2)(-4)(7) = -532$; $af^2 = 8 \\cdot 361/4 = 722$; $bg^2 = (-15)(16) = -240$; $ch^2 = -6 \\cdot 49 = -294$. Sum: $720 - 532 - 722 + 240 + 294 = 0$ exactly.',
                'Reality: $h^2 - ab = 49 + 120 = 169 = 13^2 > 0$ — real, distinct directions.',
                'Split (Method B): homogeneous part $8x^2 + 14xy - 15y^2 = (4x - 3y)(2x + 5y)$ — cross-terms $20xy - 6xy = 14xy$. Components $(4x - 3y + \\lambda)(2x + 5y + \\mu)$ with $4\\mu + 2\\lambda = -8$, $-3\\mu + 5\\lambda = 19$, $\\lambda\\mu = -6$.',
                'From the first, $\\lambda = -4 - 2\\mu$; substitute into the second: $-3\\mu - 20 - 10\\mu = 19$, so $-13\\mu = 39$, $\\mu = -3$, $\\lambda = 2$. Constant check: $\\lambda\\mu = -6$. Pair: $(4x - 3y + 2)(2x + 5y - 3) = 0$.',
                'Multiply back: $8x^2 + 20xy - 12x - 6xy - 15y^2 + 9y + 4x + 10y - 6 = 8x^2 + 14xy - 15y^2 - 8x + 19y - 6$ — matches term by term.',
                'Intersection: $4x - 3y = -2$ and $2x + 5y = 3$. Multiply the first by 5 and the second by 3: $20x - 15y = -10$, $6x + 15y = 9$; add: $26x = -1$, so $x = -1/26$; then $5y = 3 - 2(-1/26) = 3 + 1/13 = 40/13$, so $y = 8/13$.',
                'Shortcut agreement (3.8): $8x + 7y - 4 = 0$ and $7x - 15y + 19/2 = 0$ — at $(-1/26, 8/13)$: $-4/13 + 56/13 - 52/13 = 0$ and $-7/26 - 240/26 + 247/26 = 0$.',
                'Verify on the components: $4(-1/26) - 3(8/13) + 2 = -2/13 - 24/13 + 26/13 = 0$ and $2(-1/26) + 5(8/13) - 3 = -1/13 + 40/13 - 39/13 = 0$.',
              ],
              answer: 'Condition 720 − 532 − 722 + 240 + 294 = 0; the pair is (4x − 3y + 2)(2x + 5y − 3); intersection (−1/26, 8/13) = (−0.0384615, 0.6153846), verified on both components and both shortcut lines.',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. THE FORMULA CARDS                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The product machine and the matching relations',
      latex: '(a_1x + b_1y + c_1)(a_2x + b_2y + c_2) = 0; \\quad a = a_1a_2, \\; b = b_1b_2, \\; c = c_1c_2, \\; 2h = a_1b_2 + a_2b_1, \\; 2g = a_1c_2 + a_2c_1, \\; 2f = b_1c_2 + b_2c_1',
      note: 'Two lines in one sentence, and the six matching relations that read the expansion backward. The half-coefficients h, g, f carry the symmetry of the cross and linear sums.',
    },
    {
      kind: 'formula',
      name: 'The pair condition (two shapes)',
      latex: 'abc + 2fgh - af^2 - bg^2 - ch^2 = 0 \\;\\Longleftrightarrow\\; \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = 0',
      note: 'Necessary for any pair; over the reals pair it with the reality gate h² ≥ ab and an actual split — the caution point (√3, 1) satisfies the condition without being a pair.',
    },
    {
      kind: 'formula',
      name: 'Splitting: the quadratic in x (Method A)',
      latex: 'x = \\frac{-(hy+g) \\pm \\sqrt{(h^2-ab)y^2 + 2(gh-af)y + (g^2-ac)}}{a}',
      note: 'The expression under the root is a perfect square in y exactly when the pair condition holds; one line per branch. Exchange x and y (and a with b) for the quadratic in y.',
    },
    {
      kind: 'formula',
      name: 'Splitting: matching constants (Method B)',
      latex: '(l_1x + m_1y + \\lambda)(l_2x + m_2y + \\mu), \\qquad (l_1x + m_1y)(l_2x + m_2y) = ax^2 + 2hxy + by^2',
      note: 'Factor the homogeneous part at sight, append the constants λ and μ, match 2g, 2f and c to solve for them — then multiply the factors back as the final check.',
    },
    {
      kind: 'formula',
      name: 'Point of intersection and the shortcut',
      latex: '(x, y) = \\left(\\frac{bg - hf}{h^2 - ab}, \\; \\frac{af - gh}{h^2 - ab}\\right), \\qquad ax + hy + g = 0, \\;\\; hx + by + f = 0',
      note: 'Solving the shortcut pair reproduces the formula — but the shortcut lines are NOT the component lines; they share only the intersection point with them.',
    },
    {
      kind: 'formula',
      name: 'Parallel pair and the band distance',
      latex: 'h^2 = ab: \\quad (lx + my + n_1)(lx + my + n_2) = 0, \\qquad d = \\frac{|n_1 - n_2|}{\\sqrt{l^2 + m^2}}',
      note: 'The fingerprint h² = ab (one repeated direction) switches the machinery to the bracket substitution u = lx + my; the distance is the constant gap over the direction norm. Witnesses: 1/√5 = 0.4472136 and 8/5 = 1.6000000.',
    },
  ],
}

