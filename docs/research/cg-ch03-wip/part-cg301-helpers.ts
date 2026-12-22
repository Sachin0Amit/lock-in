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
