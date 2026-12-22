/* SEAT 2 STAGE A — cg302 helpers + figure builders (orchestrator-written
 * after the wave deaths, per the ladder law; RUN 156). Pure SVG code — the
 * body file part-cg302-body.ts carries the Lesson object. */

const cg302C = {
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
const cg302Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg302Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg302C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg302Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg302Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg302C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg302Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg302C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg302Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg302C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg302Dot = (x: number, y: number, color = cg302C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg302Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg302Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg302Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg302Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg302C.violet, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg302Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg302Head(x2, y2, ux, uy, color)
}

const cg302Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const cg302Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg302Line(40, OY, W - 40, OY, cg302C.sec, 2.4))
  p.push(cg302Head(W - 36, OY, 1, 0, cg302C.sec))
  p.push(cg302Line(OX, H - 40, OX, 40, cg302C.sec, 2.4))
  p.push(cg302Head(OX, 36, 0, -1, cg302C.sec))
  p.push(cg302Txt(W - 34, OY + 5, 'X', 12.5, cg302C.mid, 'start', '700'))
  p.push(cg302Txt(46, OY + 20, 'X′', 12.5, cg302C.mid, 'start', '700'))
  p.push(cg302Txt(OX + 10, 44, 'Y', 12.5, cg302C.mid, 'start', '700'))
  p.push(cg302Txt(OX + 10, H - 36, 'Y′', 12.5, cg302C.mid, 'start', '700'))
  p.push(cg302Dot(OX, OY, cg302C.mid, 4))
  p.push(cg302Txt(OX - 10, OY + 18, 'O', 12.5, cg302C.mid, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 50 || X > W - 44) continue
    p.push(cg302Line(X, OY - 5, X, OY + 5, cg302C.light, 1.5))
    p.push(cg302Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg302C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 44) continue
    p.push(cg302Line(OX - 5, Y, OX + 5, Y, cg302C.light, 1.5))
    p.push(cg302Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg302C.sec, 'end'))
  }
}

const cg302Badge = (x: number, y: number, label: string, color = cg302C.amber): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg302C.white}" stroke="${color}" stroke-width="2"/>` +
  cg302Txt(x, y + 4, label, 10.5, cg302C.ink, 'middle', '700')

/** a ray from the origin along slope m, drawn to the canvas edge */
const cg302Ray = (
  p: string[], OX: number, OY: number, u: number,
  m: number, color: string, w: number, dash: string, xlo: number, xhi: number,
): void => {
  p.push(cg302Line(OX + xlo * u, OY - m * xlo * u, OX + xhi * u, OY - m * xhi * u, color, w, dash))
}

/* BODY F1 — the angle between the pair x²−4y²=0 (slopes ±2), tan θ = 4/3.
 * u = 44, origin (180, 300). */
const cg302F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 180, OY = 300, u = 44
  p.push(cg302Txt(380, 20, 'THE ANGLE A PAIR OPENS AT ITS CROSSING', 13, cg302C.ink, 'middle', '700'))
  cg302Axes(p, OX, OY, u, 760, 520, -3, 10, -5, 5)
  cg302Ray(p, OX, OY, u, 2, cg302C.blue, 3, '', -3, 9)
  cg302Ray(p, OX, OY, u, -2, cg302C.green, 3, '', -3, 9)
  p.push(cg302Txt(X0(OX, u, 9) - 10, Y0(OY, u, 2 * 9) - 10, 'x − 2y = 0  (slope 2)', 12, cg302C.blue, 'end', '700'))
  p.push(cg302Txt(X0(OX, u, 9) - 10, Y0(OY, u, -2 * 9) + 24, 'x + 2y = 0  (slope −2)', 12, cg302C.green, 'end', '700'))
  const aEnd = Math.atan2(-2, -1) // screen angle of the QII ray of x + 2y = 0
  const aStart = Math.atan2(-2, 1) // screen angle of the QI ray of x − 2y = 0
  const r = 62
  p.push(`<path d="M ${(OX + r * Math.cos(aStart)).toFixed(1)} ${(OY + r * Math.sin(aStart)).toFixed(1)} A ${r} ${r} 0 0 0 ${(OX + r * Math.cos(aEnd)).toFixed(1)} ${(OY + r * Math.sin(aEnd)).toFixed(1)}" fill="none" stroke="${cg302C.amber}" stroke-width="2.2"/>`)
  p.push(cg302Halo(OX + 92, OY - 46, 'tan θ = |2·2|/|1−4| = 4/3', 11.5, cg302C.amber, 'start', '700'))
  p.push(cg302Rect(150, 470, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 492, 'θ = arctan(4/3) ≈ 53.13° — read straight from the coefficients a, b, h', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 520, title, desc, p)
}
const X0 = (OX: number, u: number, x: number): number => OX + x * u
const Y0 = (OY: number, u: number, y: number): number => OY - y * u

/* BODY F2 — the parallel card h² = ab. */
const cg302F2 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg302Txt(380, 22, 'WHEN h² = ab — THE PARALLEL PAIR', 13, cg302C.ink, 'middle', '700'))
  p.push(cg302Rect(40, 52, 330, 320, cg302C.panel, 0.6, cg302C.blue, 2.2))
  p.push(cg302Txt(205, 84, 'THE ALGEBRA', 12.5, cg302C.blue, 'middle', '700'))
  const steps = [
    'h² = ab ⇒ both members share',
    'one direction: the quadratic part',
    'is a perfect square (lx + my)².',
    'The pair reads (lx + my)² plus',
    'linear terms — after a shift it',
    'factors as (lx + my + A)',
    '(lx + my + B) with A ≠ B:',
    'two PARALLEL lines, no crossing.',
  ]
  steps.forEach((s, i) => p.push(cg302Txt(64, 116 + i * 28, s, 11.5, cg302C.mid, 'start')))
  const OX = 560, OY = 250, u = 44
  cg302Axes(p, OX, OY, u, 720, 372, -4, 4, -3, 3)
  cg302Ray(p, OX, OY, u, -0.5, cg302C.blue, 3, '', -4, 4)
  cg302Ray(p, OX, OY, u, -0.5, cg302C.green, 3, '', -4, 4)
  p.push(cg302Line(OX + (-4) * u, OY - (-0.5 * -4 + 0.9) * u, OX + 4 * u, OY - (-0.5 * 4 + 0.9) * u, cg302C.green, 3))
  p.push(cg302Halo(OX - 60, OY - 2.1 * u, 'two directions, one slope — they never meet', 11, cg302C.sec, 'start', '600'))
  p.push(cg302Txt(380, 404, 'the members chase each other to infinity — the angle between them is 0', 11.5, cg302C.sec, 'middle'))
  return cg302Svg(760, 430, title, desc, p)
}

/* BODY F3 — the perpendicular card a + b = 0. */
const cg302F3 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg302Txt(380, 22, 'WHEN a + b = 0 — THE PERPENDICULAR PAIR', 13, cg302C.ink, 'middle', '700'))
  p.push(cg302Rect(40, 52, 330, 320, cg302C.panel, 0.6, cg302C.red, 2.2))
  p.push(cg302Txt(205, 84, 'THE ALGEBRA', 12.5, cg302C.red, 'middle', '700'))
  const steps = [
    'a + b = 0 ⇒ the slope census',
    'm₁ + m₂ = −2h/b and m₁ m₂ = a/b',
    'multiply to −1 when a = −b:',
    'the product of slopes is −1 —',
    'the definition of perpendicular.',
    'The tangent formula agrees:',
    'tan θ = 2√(h²−ab)/|a+b| blows',
    'up as a + b → 0: θ → 90°.',
  ]
  steps.forEach((s, i) => p.push(cg302Txt(64, 116 + i * 28, s, 11.5, cg302C.mid, 'start')))
  const OX = 560, OY = 240, u = 44
  cg302Axes(p, OX, OY, u, 720, 372, -4, 4, -3, 3)
  cg302Ray(p, OX, OY, u, 0.5, cg302C.blue, 3, '', -4, 4)
  cg302Ray(p, OX, OY, u, -2, cg302C.green, 3, '', -4, 4)
  // right-angle mark at O between directions (16, −8) and (16, 32) scaled to 16
  const n1 = Math.hypot(16, -8), n2 = Math.hypot(16, 32)
  const u1x = 16 / n1, u1y = -8 / n1, u2x = 16 / n2, u2y = 32 / n2
  const s = 16
  p.push(`<path d="M ${(OX + s * u1x).toFixed(1)} ${(OY + s * u1y).toFixed(1)} L ${(OX + s * (u1x + u2x)).toFixed(1)} ${(OY + s * (u1y + u2y)).toFixed(1)} L ${(OX + s * u2x).toFixed(1)} ${(OY + s * u2y).toFixed(1)}" fill="none" stroke="${cg302C.red}" stroke-width="1.8"/>`)
  p.push(cg302Halo(OX + 40, OY - 90, '0.5 · (−2) = −1 — perpendicular', 11, cg302C.red, 'start', '700'))
  p.push(cg302Txt(380, 404, 'every perpendicular pair has a + b = 0, and every a + b = 0 pair is perpendicular', 11.5, cg302C.sec, 'middle'))
  return cg302Svg(760, 430, title, desc, p)
}

/* BODY F4 — the bisector construction: pair 7x²−2xy−y²=0 (slopes
 * −1±2√2 ≈ 1.828 / −3.828), bisector x²−y²+8xy=0 (slopes 4±√17 ≈
 * 8.123 / −0.123), a point P with equal drops. u = 40, origin (200, 280). */
const cg302F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 280, u = 40
  p.push(cg302Txt(380, 20, 'EVERY BISECTOR POINT STANDS EQUIDISTANT FROM BOTH MEMBERS', 13, cg302C.ink, 'middle', '700'))
  cg302Axes(p, OX, OY, u, 760, 520, -4, 12, -8, 6)
  cg302Ray(p, OX, OY, u, 1.828, cg302C.blue, 3, '', -4, 11)
  cg302Ray(p, OX, OY, u, -3.828, cg302C.green, 3, '', -3, 6)
  p.push(cg302Txt(X0(OX, u, 11) - 8, Y0(OY, u, 1.828 * 11) - 10, 'slope 4 − ... members −1 ± 2√2', 11, cg302C.sec, 'end'))
  cg302Ray(p, OX, OY, u, -0.123, cg302C.amber, 2.6, '', -4, 12)
  p.push(cg302Txt(X0(OX, u, 12) - 8, Y0(OY, u, -0.123 * 12) + 24, 'bisector slope 4 − √17 ≈ −0.123', 11, cg302C.amber, 'end', '700'))
  cg302Ray(p, OX, OY, u, 8.123, cg302C.violet, 2.4, '6 5', -0.9, 1.6)
  p.push(cg302Halo(X0(OX, u, 1.6) + 10, Y0(OY, u, 8.123 * 1.6) + 4, 'bisector slope 4 + √17 ≈ 8.123', 11, cg302C.violet, 'start', '700'))
  // P on the shallow bisector at x = 5: y = −0.615
  const px = 5, py = (4 - Math.sqrt(17)) * 5
  p.push(cg302Dot(X0(OX, u, px), Y0(OY, u, py), cg302C.ink, 5.5))
  p.push(cg302Halo(X0(OX, u, px) + 10, Y0(OY, u, py) + 22, 'P(5, −0.615)', 11.5, cg302C.ink, 'start', '700'))
  // equal dashed drops (schematic equal lengths marked with tick text)
  p.push(cg302Line(X0(OX, u, px), Y0(OY, u, py), X0(OX, u, px) - 14, Y0(OY, u, py) - 34, cg302C.sec, 1.8, '4 4'))
  p.push(cg302Line(X0(OX, u, px), Y0(OY, u, py), X0(OX, u, px) + 14, Y0(OY, u, py) + 34, cg302C.sec, 1.8, '4 4'))
  p.push(cg302Txt(X0(OX, u, px) - 22, Y0(OY, u, py) - 34, 'd₁', 11, cg302C.mid, 'end', '700'))
  p.push(cg302Txt(X0(OX, u, px) + 24, Y0(OY, u, py) + 40, 'd₂', 11, cg302C.mid, 'start', '700'))
  p.push(cg302Rect(150, 470, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 492, 'd₁ = d₂ for every point of either bisector — that equidistance IS the bisector', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 520, title, desc, p)
}

/* BODY F5 — the bisector of the bisectors (W4): pair 1 x²−4xy−y²=0
 * (slopes −2±√5), its bisectors = pair 2 x²+xy−y²=0 (slopes (1±√5)/2). */
const cg302F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 42
  p.push(cg302Txt(380, 20, 'PAIR 2 IS THE BISECTOR OF PAIR 1 (p = 2, q = −1/2, pq = −1)', 12.5, cg302C.ink, 'middle', '700'))
  cg302Axes(p, OX, OY, u, 760, 470, -8, 8, -5, 5)
  cg302Ray(p, OX, OY, u, -2 + Math.sqrt(5), cg302C.blue, 3, '', -8, 8)
  cg302Ray(p, OX, OY, u, -2 - Math.sqrt(5), cg302C.blue, 2.2, '8 6', -2, 2)
  cg302Ray(p, OX, OY, u, (1 + Math.sqrt(5)) / 2, cg302C.green, 3, '', -8, 8)
  cg302Ray(p, OX, OY, u, (1 - Math.sqrt(5)) / 2, cg302C.green, 3, '', -8, 8)
  p.push(cg302Halo(96, 66, 'blue: x² − 4xy − y² = 0 (slopes −2 ± √5)', 11.5, cg302C.blue, 'start', '700'))
  p.push(cg302Halo(96, 90, 'green: x² + xy − y² = 0 — its bisectors', 11.5, cg302C.green, 'start', '700'))
  p.push(cg302Rect(150, 420, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 442, 'the bisector of x² − 2pxy − y² is x² + (1/p)·... here exactly the second pair', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 470, title, desc, p)
}

/* BODY F6 — the equidistance derivation card. */
const cg302F6 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg302Txt(380, 22, 'FROM EQUIDISTANCE TO THE BISECTOR EQUATION', 13, cg302C.ink, 'middle', '700'))
  // left schematic: P with two drops
  const OX = 210, OY = 250, u = 44
  cg302Axes(p, OX, OY, u, 420, 350, -3, 5, -3, 3)
  cg302Ray(p, OX, OY, u, 0.5, cg302C.blue, 3, '', -3, 5)
  cg302Ray(p, OX, OY, u, 2, cg302C.green, 3, '', -3, 4)
  const px = 3.4, py = 1.35
  p.push(cg302Dot(X0(OX, u, px), Y0(OY, u, py), cg302C.violet, 5.5))
  p.push(cg302Halo(X0(OX, u, px) + 10, Y0(OY, u, py) - 10, 'P(x, y)', 11.5, cg302C.violet, 'start', '700'))
  p.push(cg302Line(X0(OX, u, px), Y0(OY, u, py), X0(OX, u, 2.2), Y0(OY, u, 1.1), cg302C.amber, 2.4, '5 4'))
  p.push(cg302Line(X0(OX, u, px), Y0(OY, u, py), X0(OX, u, 2.0), Y0(OY, u, 3.4), cg302C.amber, 2.4, '5 4'))
  p.push(cg302Txt(X0(OX, u, 2.2) - 12, Y0(OY, u, 1.1) + 18, 'd₁', 11, cg302C.amber, 'end', '700'))
  p.push(cg302Txt(X0(OX, u, 2.0) + 14, Y0(OY, u, 3.4) - 4, 'd₂', 11, cg302C.amber, 'start', '700'))
  // right: the three steps
  const steps = [
    ['1', 'distance of P from L₁: |a₁x + b₁y + c₁|/√(a₁² + b₁²)'],
    ['2', 'distance of P from L₂: |a₂x + b₂y + c₂|/√(a₂² + b₂²)'],
    ['3', 'set them equal, clear the modulus: L₁/√(a₁²+b₁²) = ± L₂/√(a₂²+b₂²)'],
  ]
  steps.forEach((s, i) => {
    p.push(cg302Badge(452, 120 + i * 74, s[0], cg302C.amber))
    p.push(cg302Txt(478, 116 + i * 74, s[1], 10.8, cg302C.mid, 'start'))
  })
  p.push(cg302Txt(478, 356, 'the + branch and the − branch are the TWO bisectors —', 11.2, cg302C.ink, 'start'))
  p.push(cg302Txt(478, 378, 'for a pair through the origin they fuse into one combined equation', 11.2, cg302C.ink, 'start'))
  p.push(cg302Rect(150, 402, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 424, 'equidistance is the definition; the combined equation is its algebra', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 460, title, desc, p)
}

/* SOLUTION S1 — E1's pair 6x²−xy−y²=0 (slopes 2, −3), 45° opening. */
const cg302S1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 180, OY = 300, u = 44
  p.push(cg302Txt(380, 20, 'E1: SLOPES 2 AND −3 OPEN EXACTLY 45°', 13, cg302C.ink, 'middle', '700'))
  cg302Axes(p, OX, OY, u, 760, 520, -3, 12, -6, 8)
  cg302Ray(p, OX, OY, u, 2, cg302C.blue, 3, '', -2, 12)
  cg302Ray(p, OX, OY, u, -3, cg302C.green, 3, '', -3, 8)
  p.push(cg302Halo(X0(OX, u, 12) - 8, Y0(OY, u, 24) - 10, 'slope 2', 11.5, cg302C.blue, 'end', '700'))
  p.push(cg302Halo(X0(OX, u, 8) - 8, Y0(OY, u, -24) + 24, 'slope −3', 11.5, cg302C.green, 'end', '700'))
  const aStart = Math.atan2(3, 1) // screen angle of the QIV ray of y = −3x
  const aEnd = Math.atan2(2, -1) // screen angle of the QIII ray of y = 2x
  const r = 70
  p.push(`<path d="M ${(OX + r * Math.cos(aStart)).toFixed(1)} ${(OY + r * Math.sin(aStart)).toFixed(1)} A ${r} ${r} 0 0 1 ${(OX + r * Math.cos(aEnd)).toFixed(1)} ${(OY + r * Math.sin(aEnd)).toFixed(1)}" fill="none" stroke="${cg302C.amber}" stroke-width="2.2"/>`)
  p.push(cg302Halo(OX - 10, OY + 92, 'the 45° wedge opens downward', 11.5, cg302C.amber, 'middle', '700'))
  p.push(cg302Rect(150, 470, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 492, '6x² − xy − y² = 0 factors as (3x + y)(2x − y) — the census does the rest', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 520, title, desc, p)
}

/* SOLUTION S2 — E4: two pairs sharing ONE bisector 3x²−3y²−xy=0
 * (bisector slopes (−1±√37)/6 ≈ 0.847 / −1.180). */
const cg302S2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 42
  p.push(cg302Txt(380, 20, 'E4: ONE BISECTOR SERVES TWO DIFFERENT PAIRS', 12.5, cg302C.ink, 'middle', '700'))
  cg302Axes(p, OX, OY, u, 760, 470, -8, 8, -5, 5)
  cg302Ray(p, OX, OY, u, -3 + Math.sqrt(7), cg302C.blue, 3, '', -8, 8)      // ≈ −0.354
  cg302Ray(p, OX, OY, u, -3 - Math.sqrt(7), cg302C.blue, 2.0, '7 5', -1.3, 1.3) // ≈ −5.646
  cg302Ray(p, OX, OY, u, -9 + Math.sqrt(77), cg302C.green, 3, '', -8, 8)    // ≈ −0.207
  cg302Ray(p, OX, OY, u, -9 - Math.sqrt(77), cg302C.green, 1.8, '3 5', -0.45, 0.45) // ≈ −17.79
  cg302Ray(p, OX, OY, u, (-1 + Math.sqrt(37)) / 6, cg302C.amber, 2.6, '', -8, 8) // ≈ 0.847
  cg302Ray(p, OX, OY, u, (-1 - Math.sqrt(37)) / 6, cg302C.amber, 2.6, '6 5', -8, 8) // ≈ −1.180
  p.push(cg302Halo(80, 62, 'blue: 2x² + 6xy + y² = 0 · green: 4x² + 18xy + y² = 0', 11.5, cg302C.sec, 'start', '700'))
  p.push(cg302Halo(80, 86, 'amber dashed: the shared bisector 3x² − 3y² − xy = 0', 11.5, cg302C.amber, 'start', '700'))
  p.push(cg302Rect(150, 420, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 442, 'same a − b : h ratio ⇒ same bisectors — the bisector sees only (a−b) and h', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 470, title, desc, p)
}
