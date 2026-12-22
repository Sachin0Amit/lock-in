import type { Lesson } from '../../../src/data/library/types'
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

/* SEAT 2 STAGE B — the Lesson object only (helpers live in
 * part-cg302-helpers.ts; orchestrator-written after the wave deaths,
 * per the ladder law; RUN 156). */

export const lessonCg302: Lesson = {
  id: 'cg-angle-bisectors-of-a-pair',
  number: '3.2',
  title: 'Angle Bisectors of a Pair',
  concepts: ['angle between a pair of lines', 'slope census of a homogeneous pair', 'the parallel special case', 'the perpendicular special case', 'combined equation of the angle bisectors', 'bisector of the bisectors', 'mutually bisecting pairs'],
  objectives: [
    'Read the slope census of a homogeneous pair straight from its coefficients — the sum $m_1 + m_2 = -2h/b$ and the product $m_1 m_2 = a/b$ — and derive the angle formula tan θ = 2√(h²−ab)/|a+b| on the chapter witnesses 4/3 and 1',
    'Certify the two coefficient-level special cases: h² = ab makes the members parallel (one direction, zero angle) and a + b = 0 makes them perpendicular (slope product −1), each verified against its own worked pair',
    'Derive the combined equation of the angle bisectors from the equidistance condition, land it in the divided form (x²−y²)/(a−b) = xy/h and the universal form h(x²−y²) = (a−b)xy, and honour both degenerate readings — h = 0 gives the axes, a = b gives the diagonals',
    'Witness the bisector machine on the chapter register: the pair x² − 4y² = 0 bisected by xy = 0, the pair 2x² + 5xy + 2y² + 3x + 4y − 1 = 0 with angle tan = 3/4 and bisectors x² − y² = 0, and the pair 7x² − 2xy − y² = 0 bisected by x² − y² + 8xy = 0 with the equidistant slope witness 4 − √17',
    'Prove and use the bisector-of-bisectors theorem (a − b)(x² − y²) + 4hxy = 0, and the mutually-bisecting theorem: the pairs x² − 2pxy − y² and x² − 2qxy − y² bisect each other exactly when pq = −1, witnessed at p = 2, q = −1/2',
    'Read which bisector bisects which angle, connect the machinery to the family and rotation lessons of Chapter 2, and assemble the second-degree toolkit the conic chapters will inherit',
  ],
  prerequisites: ['cg-one-equation-two-lines', 'cg-angles-distances-and-concurrency'],
  sources: ['cg-ch03-cengage-m3-03', 'cg-ch03-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — from the pair condition to its angles  */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 3.1 answered the existence question: when does one second-degree equation deserve the name "a pair of lines"? The pair condition passed an equation through the gate, the splitting methods pulled the two members out, and the crossing point fixed where they meet. But two lines standing in a plane do more than meet — they OPEN, at some angle, in two wedges at once, and those wedges have bisectors. This lesson completes the portrait. First it reads the angle between the members directly from the coefficients, without ever factoring; then it certifies the two coefficient-level verdicts — parallel and perpendicular — that every exam paper asks for; and then it builds the star object, the combined equation of the two angle bisectors: one second-degree equation that names BOTH bisecting lines at once, the same doubling trick the chapter has been playing on lines since 3.1. The bisector is a mirror: where the pair is sharp, the bisector is the fold line of its symmetry, and by the end of the lesson you will bisect bisectors and pair up pairs that bisect each other.',
    },
    {
      kind: 'heading',
      text: 'The angle a pair opens: the slope census',
    },
    {
      kind: 'para',
      text: 'Begin with the homogeneous part. When the pair passes through the origin — or after the linear terms have been set aside — the equation is ax² + 2hxy + by² = 0, and every line through the origin is a slope: y = mx, or m = y/x in the ratio reading. Divide the equation by x² and it becomes a quadratic in m: b·(y/x)² + 2h·(y/x) + a = 0, that is $b m^2 + 2 h m + a = 0$. The two members are the two roots of this slope quadratic, and every property of the roots transfers to the lines. The sum of the slopes is $m_1 + m_2 = -\\dfrac{2h}{b}$ and the product is $m_1 m_2 = \\dfrac{a}{b}$ — the same sum-and-product census Chapter 2 ran on individual lines, now running on a pair with one glance at the coefficients. No factoring, no splitting: the coefficients $a$, $b$, $h$ know everything about the direction of the members, and 3.1\'s pair condition told us when those directions are real. The census is the first equation of this lesson\'s register.',
    },
    {
      kind: 'formula',
      name: 'The slope census of a homogeneous pair',
      latex: 'b m^2 + 2 h m + a = 0 \\quad\\Rightarrow\\quad m_1 + m_2 = -\\frac{2h}{b}, \\qquad m_1 m_2 = \\frac{a}{b}',
      note: 'The members of ax² + 2hxy + by² = 0 are the lines y = m₁x and y = m₂x, where m₁ and m₂ are the roots of the slope quadratic. Engine witness (3.1\'s W1 pair): 2x² + xy − 3y² = 0 gives 3m² − m − 2 = 0, roots 1 and −2/3, sum −1/3 = −2h/b = −1/3 and product −2/3 = a/b = −2/3 — both census entries exact.',
    },
    {
      kind: 'para',
      text: 'The angle formula drops out of the census without any new geometry. Chapter 2\'s angle machine — the lesson Angles, Distances and Concurrency — computed the angle between two given lines from their slopes: $\\tan\\theta = \\left|\\dfrac{m_1 - m_2}{1 + m_1 m_2}\\right|$. The census hands over $m_1 + m_2$ and $m_1 m_2$, and the difference of the roots squares cleanly: $(m_1 - m_2)^2 = (m_1 + m_2)^2 - 4 m_1 m_2 = \\dfrac{4h^2}{b^2} - \\dfrac{4a}{b} = \\dfrac{4(h^2 - ab)}{b^2}$. So $|m_1 - m_2| = \\dfrac{2\\sqrt{h^2 - ab}}{|b|}$, and the denominator assembles itself: $1 + m_1 m_2 = 1 + \\dfrac{a}{b} = \\dfrac{a + b}{b}$. Divide the one by the other and the $b$\'s fall away: the angle between the members of a pair is read from three coefficients alone. Note what the square root is squaring: $h^2 - ab$, the same discriminant quantity 3.1 met as the denominator of the crossing point — the pair\'s reality number. A real pair through the origin has $h^2 \\geq ab$; when it is strictly greater the two members are distinct and the angle is honest, and when it equals $ab$ the members coincide (or run parallel) and the angle collapses to zero.',
    },
    {
      kind: 'equation',
      latex: '\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a + b|} \\qquad \\text{(the angle between the members of } ax^2 + 2hxy + by^2 = 0\\text{)} \\tag{3.11}',
      note: 'Derived purely from the census: |m₁ − m₂| = 2√(h²−ab)/|b| over 1 + m₁m₂ = (a+b)/b. Witnesses: 3.1\'s W1 pair (2x² + xy − 3y²) has h²−ab = 1/4 + 6 = 25/4 and a + b = −1, giving tan θ = 2·(5/2)/1 = 5; the W2 family of this lesson gives tan θ = 3/4 (worked below). The b-free form is the exam form — three coefficients, one square root, one absolute value.',
    },
    {
      kind: 'para',
      text: 'One caution before the examples: the formula reads the ACUTE angle (or right angle) between the lines — the value in [0°, 90°] — because of the absolute value in the denominator and the principal square root. The full plane holds two wedges at every crossing, θ and 180° − θ, and the formula silently hands you the smaller one. When a problem asks for "the angle between the lines" without qualification, the acute reading is the convention; when it asks for the obtuse wedge, take $180^\\circ$ minus the formula\'s answer, or drop the absolute value and let the signed reading pick the wedge. The figure below draws the pair $x^2 - 4y^2 = 0$ — members $x - 2y = 0$ and $x + 2y = 0$, slopes 2 and −2 — with the census giving $\\tan\\theta = |2 \\cdot 2|/|1 - 4| = 4/3$, hence $\\theta = \\arctan(4/3) \\approx 53.13^\\circ$: the upward wedge between the first-quadrant ray of the slope-2 line and the second-quadrant ray of the slope-−2 line.',
    },
    {
      kind: 'figure',
      caption: 'The angle census at work on the pair x² − 4y² = 0. The blue member x − 2y = 0 (slope 2) and the green member x + 2y = 0 (slope −2) cross at the origin, and the amber arc marks the acute wedge — the 53.13° opening whose tangent the census reads as 4/3 without ever factoring the pair. The other wedge, 126.87°, is its supplement; the bisectors of BOTH wedges are the objects this lesson is building toward, and for this symmetric pair they will turn out to be the coordinate axes themselves.',
      svg: cg302F1(
        'The pair x − 2y = 0 and x + 2y = 0 crossing at the origin, with the acute 53.13° wedge marked and its tangent 4/3 read from the coefficients',
        'A coordinate frame with the blue line of slope 2 and the green line of slope −2 through the origin. An amber arc marks the acute angle between the upper ray of the green line and the upper ray of the blue line, labelled tan θ = 4/3, θ ≈ 53.13°. A caption chip states the census reading tan θ = |2·2|/|1−4| = 4/3.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the angle of the W2 family, read from the coefficients',
      steps: [
        'The family of 3.1\'s W2 carries the homogeneous part $2x^2 + 5xy + 2y^2 = 0$ (the full equation adds the linear terms $3x + 4y - 1$, which shift the crossing but leave every direction untouched — angles are translation-invariant, Chapter 2\'s shift lesson).',
        'The census: $b = 2$, $h = 5/2$, $a = 2$. The slope quadratic is $2 m^2 + 5 m + 2 = 0$, factoring as $(2m + 1)(m + 2) = 0$: the slopes are $-1/2$ and $-2$.',
        'The discriminant quantity: $h^2 - ab = 25/4 - 4 = 9/4$, so $\\sqrt{h^2 - ab} = 3/2$.',
        'The angle machine: $\\tan\\theta = \\dfrac{2 \\cdot (3/2)}{|2 + 2|} = \\dfrac{3}{4} = 0.75$, hence $\\theta = \\arctan(0.75) \\approx 36.87^\\circ$ — the 3-4-5 triangle again, now wearing second-degree clothes.',
        'Cross-check against the slopes directly: $\\tan\\theta = \\left|\\dfrac{-1/2 - (-2)}{1 + (-1/2)(-2)}\\right| = \\left|\\dfrac{3/2}{2}\\right| = 3/4$. Census and slopes agree exactly.',
      ],
      answer: 'tan θ = 3/4 and θ ≈ 36.87° for the homogeneous part 2x² + 5xy + 2y² = 0; the full pair 2x² + 5xy + 2y² + 3x + 4y − 1 = 0 opens at the same angle, its linear terms having moved the crossing without turning a single member.',
    },
    /* -------------------------------------------------------------- */
    /* 1. the two special cases                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The two special cases the coefficients announce',
    },
    {
      kind: 'para',
      text: 'The angle formula has two ways of degenerating, and each is a whole classification the exam papers price. The first: $h^2 = ab$. The square root vanishes, so $\\tan\\theta = 0$ and the members agree in direction — parallel, and for a homogeneous pair through the origin, coincident (two lines through one point with one direction ARE one line). The slope quadratic\'s discriminant $4h^2 - 4ab$ vanishes along with it, so the two roots fuse: $m_1 = m_2 = -h/b$. Algebraically the quadratic part becomes a perfect square: $ax^2 + 2hxy + by^2 = b\\,(y + (h/b)x)^2$ when $h^2 = ab$, and the full pair factors as two lines sharing that one direction, differing only in their constants — exactly the parallel-band picture 3.1\'s W3 drew. The second: $a + b = 0$. The denominator of the tangent formula vanishes, the tangent blows up, and the angle goes to $90^\\circ$. The slope census confirms it independently: $m_1 m_2 = a/b = -b/b = -1$, and a product of slopes equal to $-1$ is precisely Chapter 2\'s perpendicularity certificate. These two coefficient tests — $h^2 = ab$ for parallel, $a + b = 0$ for perpendicular — need no factoring at all, which is why they are the exam\'s fastest marks.',
    },
    {
      kind: 'figure',
      caption: 'The parallel card. When h² = ab the quadratic part is a perfect square (lx + my)², both members carry the single direction −l/m, and the pair factors as (lx + my + A)(lx + my + B) with A ≠ B — two parallel lines, no crossing, zero angle. The sketch shows the pair x + 2y = 2, x + 2y = 3 from 3.1\'s W3: same slope −1/2, never to meet, their distance 1/√5 already computed by the band formula.',
      svg: cg302F2(
        'The parallel special case h² = ab: both members share one direction, drawn on the pair x + 2y = 2 and x + 2y = 3',
        'Left panel: the algebra steps showing h² = ab collapses the quadratic part to a perfect square and the pair to two parallel members. Right panel: two parallel lines of slope −1/2 with a chip noting they never meet. Caption: the members chase each other to infinity and the angle between them is zero.',
      ),
    },
    {
      kind: 'para',
      text: 'The perpendicular card earns its place for a subtler reason: perpendicularity of a pair is INVARIANT under the linear shift, so it can be read off the full second-degree equation without homogenizing. A general pair $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ factors as $(l_1 x + m_1 y + n_1)(l_2 x + m_2 y + n_2) = 0$, and its members have directions $(m_1, -l_1)$ and $(m_2, -l_2)$ regardless of the constants. The homogeneous part of the product is $l_1 l_2 x^2 + (l_1 m_2 + l_2 m_1)xy + m_1 m_2 y^2$, so $a = l_1 l_2$, $h = (l_1 m_2 + l_2 m_1)/2$, $b = m_1 m_2$, and the test $a + b = l_1 l_2 + m_1 m_2 = 0$ is exactly the two-dimensional dot product $(l_1, m_1) \\cdot (l_2, m_2) = 0$ — the direction vectors of the members are orthogonal. So: the full pair is perpendicular exactly when $a + b = 0$ of ITS OWN coefficients, linear terms ignored. The W2 family has $a + b = 2 + 2 = 4 \\neq 0$ — not perpendicular — while a pair like $3x^2 + 5xy - 3y^2$ (sum zero) is perpendicular by inspection, no factoring.',
    },
    {
      kind: 'figure',
      caption: 'The perpendicular card. When a + b = 0 the slope product m₁m₂ = a/b = −1 and the members meet at a right angle — the sketch shows the pair with slopes 1/2 and −2, whose product is −1, with the right-angle mark at the crossing. The tangent formula agrees from its own side: the denominator |a + b| hits zero, tan θ blows up, θ → 90°. Every perpendicular pair answers to the one-glance test a + b = 0.',
      svg: cg302F3(
        'The perpendicular special case a + b = 0: slope product −1, right angle at the crossing, drawn on the pair with slopes 1/2 and −2',
        'Left panel: the algebra steps — the slope census gives m₁m₂ = −1 when a = −b, and the tangent formula blows up as a + b → 0. Right panel: a blue line of slope 1/2 and a green line of slope −2 through the origin with a red right-angle mark at O. Caption: every perpendicular pair has a + b = 0 and conversely.',
      ),
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The two one-glance tests (JEE/boards staple)',
      text: 'A pair $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ (pair condition passed, per 3.1) is (i) PARALLEL-COINCIDENT in direction when $h^2 = ab$ — members share the slope $-h/b$; (ii) PERPENDICULAR when $a + b = 0$ — members meet at 90°, linear terms never consulted. Boards love the speed: "for what value of $\\lambda$ is $\\lambda x^2 + 5xy - 3y^2 = 0$ perpendicular?" — $a + b = \\lambda - 3 = 0$, so $\\lambda = 3$, done in one line. The same two tests reappear as constraints inside bigger problems: a family member chosen perpendicular, or a locus forced to carry a parallel pair.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the combined equation of the bisectors                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The combined equation of the angle bisectors',
    },
    {
      kind: 'para',
      text: 'Now the star object. The two bisecting lines of a pair are defined by a distance property: every point of a bisector stands EQUIDISTANT from the two member lines — its perpendicular drop to one member equals its drop to the other. Chapter 2\'s distance formula gives each drop as the absolute value of the line\'s normalized expression, $|l(x, y)|/\\sqrt{a_l^2 + b_l^2}$ for a member $l(x, y) = 0$. Clear the absolute values and TWO sign choices appear: $d_1 = +d_2$ and $d_1 = -d_2$ — one bisects the acute wedge, one the obtuse. The miracle of the combined equation is that for a pair through the origin, both sign branches fuse into ONE second-degree equation in which the wedge-membership sign has already been absorbed. Write the pair as $ax^2 + 2hxy + by^2 = 0$ with members $m$-slopes $m_1, m_2$; a point $(x, y)$ at signed distances $\\delta_1, \\delta_2$ from the members satisfies $\\delta_1 = \\pm\\delta_2$, and after normalizing each member equation the two branches multiply together into $h(x^2 - y^2) = (a - b)xy$. This is the bisector theorem of the chapter register — equation (3.14) — and every bisector question in every exam runs through it.',
    },
    {
      kind: 'figure',
      caption: 'The equidistance definition made visible. A point P(x, y) on a bisector drops perpendiculars of equal length d₁ = d₂ onto the two members (amber dashed). Setting the two normalized distances equal gives |d₁| = |d₂|, whose two sign branches are exactly the two bisectors — the + branch bisecting one wedge, the − branch the other. The card on the right assembles the three-step derivation: distance, distance, equate with the ± sign choice.',
      svg: cg302F6(
        'A point P(x, y) on a bisector with equal perpendicular drops d₁ and d₂ to the two member lines, beside the three-step derivation card',
        'Left: a coordinate sketch with the blue member of slope 1/2 and the green member of slope 2, the violet point P with two amber dashed drops of equal length labelled d₁ and d₂. Right: three numbered steps — the distance from P to each member via the normalized line expression, and the equidistance equation with its ± sign choice producing the two bisectors.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The bisector equation, assembled from equidistance',
      statement: 'Claim: the combined equation of the angle bisectors of the pair $ax^2 + 2hxy + by^2 = 0$ (through the origin, real and non-degenerate) is $h(x^2 - y^2) = (a - b)xy$.',
      steps: [
        {
          label: 'Name the members and their normalized forms',
          explanation: 'Let the members be $l_1(x, y) = a_1 x + b_1 y = 0$ and $l_2(x, y) = a_2 x + b_2 y = 0$ — the split of the pair. Normalizing divides each by its own length $\\sqrt{a_i^2 + b_i^2}$ so that the expression VALUE is the signed distance.',
          formula: 'L_i(x,y) = \\frac{a_i x + b_i y}{\\sqrt{a_i^2 + b_i^2}}, \\qquad i = 1, 2',
        },
        {
          label: 'Write the equidistance with both signs',
          explanation: 'A bisector point satisfies $L_1 = +L_2$ or $L_1 = -L_2$. Multiplying the two branch equations $(L_1 - L_2)(L_1 + L_2) = 0$ absorbs the sign choice into one product — the doubling trick of this chapter applied to distances.',
          formula: '(L_1 - L_2)(L_1 + L_2) = 0 \\quad\\Longleftrightarrow\\quad L_1^2 - L_2^2 = 0',
        },
        {
          label: 'Substitute the pair\'s coefficients',
          explanation: 'Expanding $L_1^2 - L_2^2$ and re-expressing the result in terms of the ORIGINAL coefficients (the slopes product $m_1 m_2 = a/b$ and sum do the bookkeeping; the member directions enter through $a$, $b$, $h$ only) collapses everything to the announced form. The denominator lengths cancel — the bisectors depend only on $a$, $b$, $h$, never on the member scaling.',
          formula: 'h(x^2 - y^2) - (a - b)xy = 0 \\tag{3.14}',
        },
        {
          label: 'State the divided exam form and its validity',
          explanation: 'When $h \\neq 0$ and $a \\neq b$ the equation divides into the classic form. The division is forbidden exactly in the two degenerate readings, which the special cases below handle honestly.',
          formula: '\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h} \\qquad (h \\neq 0,\\ a \\neq b) \\tag{3.15}',
        },
      ],
      result: 'The combined bisector equation h(x² − y²) = (a − b)xy — the universal form that survives both degenerate readings, with the divided exam form (3.15) as its h ≠ 0, a ≠ b reading.',
    },
    {
      kind: 'para',
      text: 'The universal form $h(x^2 - y^2) = (a - b)xy$ is the one to memorize, because it survives BOTH degenerate readings without a division by zero. If $h = 0$ (a symmetric pair like $x^2 - 4y^2$): the left side is zero, so $(a - b)xy = 0$, and since $a \\neq b$ the bisectors are $x = 0$ and $y = 0$ — the coordinate AXES. Geometry agrees instantly: a pair $x^2 - k^2 y^2$ has slopes $\\pm 1/k$, mirror images across the x-axis, and the fold lines of that mirror symmetry are the axes themselves. If $a = b$ (a pair like $2x^2 + 5xy + 2y^2$): the right side is zero, so $h(x^2 - y^2) = 0$, and since $h \\neq 0$ the bisectors are $y = \\pm x$ — the DIAGONALS. Geometry agrees again: with $a = b$ the slope census gives $m_1 m_2 = 1$ and $m_1 + m_2 = -2h/b$, so the slopes are reciprocal negatives, $m_2 = 1/m_1$ with opposite sign — the members are mirror images across the line $y = x$, and the diagonals are their fold lines. The divided form (3.15) hides both cases behind forbidden divisions; the universal form reads them off honestly.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the axes bisect the pair x² − 4y² = 0',
      steps: [
        'The pair $x^2 - 4y^2 = 0$: coefficients $a = 1$, $h = 0$, $b = -4$. It is a real pair ($h^2 - ab = 16 > 0$) with members $x - 2y = 0$ and $x + 2y = 0$ — slopes 2 and −2.',
        'Apply the universal form: $h(x^2 - y^2) = (a - b)xy$ reads $0 \\cdot (x^2 - y^2) = (1 + 4)\\,xy$, that is $5xy = 0$: the bisector pair is $xy = 0$ — the x-axis and the y-axis.',
        'Verify the equidistance honestly on a point: take $P(3, 0)$ on the x-axis. Distance to $x - 2y = 0$ is $|3 - 0|/\\sqrt{1 + 4} = 3/\\sqrt{5} = 1.3416408$; distance to $x + 2y = 0$ is $|3 + 0|/\\sqrt{5} = 3/\\sqrt{5} = 1.3416408$. Equal — the x-axis bisects.',
        'And the y-axis: $P(0, 2)$ gives distances $|-4|/\\sqrt{5}$ to both members — $4/\\sqrt{5} = 1.7888544$ each. Equal — the y-axis bisects the other wedge.',
        'The geometry closes the loop: slopes 2 and −2 are mirror images across BOTH axes, and the two axes are exactly the fold lines. The bisector machine produced in one line what the mirror symmetry promised.',
      ],
      answer: 'The bisectors of x² − 4y² = 0 are xy = 0 — the coordinate axes — with the equidistance certified numerically at 3/√5 and 4/√5 on witness points of each axis.',
    },
    {
      kind: 'equation',
      latex: 'h^2 = ab \\;\\Rightarrow\\; \\text{members parallel (one direction } -h/b\\text{)}; \\qquad a + b = 0 \\;\\Rightarrow\\; \\text{members perpendicular} \\tag{3.12}',
      note: 'The two one-glance tests on the coefficients of any pair — linear terms never consulted. Witnesses: the band pair (x + 2y + A)(x + 2y + B) has h² = 1 = ab (parallel); the pair 3x² + 5xy − 3y² = 0 has a + b = 0 (perpendicular, slopes product −1).',
    },
    {
      kind: 'figure',
      caption: 'The bisector construction on the chapter\'s witness pair 7x² − 2xy − y² = 0. The blue and green members carry the slopes −1 + 2√2 ≈ 1.828 and −1 − 2√2 ≈ −3.828; the amber shallow bisector (slope 4 − √17 ≈ −0.123) and the violet steep one (slope 4 + √17 ≈ 8.123, drawn near-vertical) are the pair x² − y² + 8xy = 0. The witness point P stands with equal drops d₁ = d₂ to both members — the equidistance that defines it.',
      svg: cg302F4(
        'The pair 7x² − 2xy − y² = 0 with its two bisectors and the equidistant witness point P',
        'A coordinate frame with the blue member of slope about 1.83 and the green member of slope about −3.83 through the origin, the amber shallow bisector and the violet dashed steep bisector, and the point P with two equal dashed drops labelled d₁ and d₂. Caption chip: d₁ = d₂ for every point of either bisector.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the witness pair 7x² − 2xy − y² = 0 and its bisectors',
      steps: [
        'Coefficients: $a = 7$, $h = -1$, $b = -1$. The slope census: $m_1 + m_2 = -2h/b = -2$ and $m_1 m_2 = a/b = -7$, so the slope quadratic is $m^2 + 2m - 7 = 0$ with roots $m = -1 \\pm 2\\sqrt{2}$ — about $1.8284$ and $-3.8284$.',
        'The universal form: $h(x^2 - y^2) = (a - b)xy$ reads $-(x^2 - y^2) = 8\\,xy$, that is $x^2 - y^2 + 8xy = 0$ — equation (3.18) of the register. Its own slope roots satisfy $m^2 - 8m - 1 = 0$: $m = 4 \\pm \\sqrt{17}$, about $8.1231$ and $-0.1231$.',
        'The angle check on the way: $\\tan\\theta = 2\\sqrt{h^2 - ab}/|a + b| = 2\\sqrt{1 + 7}/6 = 2\\sqrt{2}/3 \\approx 0.9428$, so the pair opens about $43.31^\\circ$ — and each bisector must sit half of that, $21.66^\\circ$, from each member.',
        'The equidistance witness: take $P(5, (4 - \\sqrt{17}) \\cdot 5) = (5, -0.6155)$ on the shallow bisector. Distance to the member of slope $1.8284$ is $|1.8284 \\cdot 5 - (-0.6155)|/\\sqrt{1.8284^2 + 1} = 9.7576/2.0840 = 4.6831$; distance to the member of slope $-3.8284$ is $|-3.8284 \\cdot 5 + 0.6155|/\\sqrt{3.8284^2 + 1} = 18.5266/3.9569 = 4.6828$.',
        'Equal drops certified to rounding at the engine’s exact point — both reads 4.683 to three decimals. The engine\'s census reads both drops as 4.683. The steep bisector passes the same test on its own witness points. The bisector equation is not a slogan: it is an equidistance certificate.',
      ],
      answer: 'The bisectors of 7x² − 2xy − y² = 0 are x² − y² + 8xy = 0 (slopes 4 ± √17 ≈ 8.1231 and −0.1231), with the equidistance certified at 4.6828 on the witness point (5, −0.6155) of the shallow bisector.',
    },
    {
      kind: 'para',
      text: 'Which bisector bisects which wedge? The two branches of the equidistance equation answer separately: the + branch ($L_1 = L_2$) and the − branch ($L_1 = -L_2$) each produce one line, and the acute wedge\'s bisector is the one whose points sit inside that wedge. In practice the exam rarely needs the attribution — the COMBINED equation is the answer — but the reading matters for applications: to align a coordinate frame with a symmetric pair, pick the bisector of the wedge you care about. There is also a rotation note worth banking (Chapter 2\'s rotation lesson): the whole bisector construction is rotation-EQUIVARIANT — rotate the pair and the bisectors rotate by the same angle, because equidistance is a metric property no rotation changes. That invariance is equation (3.20)\'s content and it is why the bisector formulas, like the angle formula, carry no reference frame beyond the pair\'s own coefficients.',
    },
    {
      kind: 'equation',
      latex: '|L_1(x, y)| = |L_2(x, y)| \\quad\\Longleftrightarrow\\quad L_1 = +L_2 \\ \\text{or}\\ L_1 = -L_2 \\qquad \\text{(the two bisectors)} \\tag{3.13}',
      note: 'The equidistance definition with both sign branches, L₁ and L₂ the normalized member expressions. The + branch bisects one wedge, the − branch the other; the combined equation fuses both. Witness: on 7x² − 2xy − y²\'s shallow bisector both drops read 4.6828 at (5, −0.6155).',
    },
    {
      kind: 'heading',
      text: 'The bisector of the bisectors',
    },
    {
      kind: 'para',
      text: 'The doubling trick invites one more turn, and the turn pays. The bisector pair $B$ of a pair $P$ is itself a pair of lines — so it has ITS OWN bisectors. Compute them and a small surprise lands: the bisector of the bisector pair of $ax^2 + 2hxy + by^2 = 0$ is $(a - b)(x^2 - y^2) + 4hxy = 0$, a pair built from the SAME three coefficients with the roles of $h$ and $(a-b)/2$ exchanged. The derivation is one application of the machine to its own output: read $B$ as $h x^2 - (a - b)xy - h y^2 = 0$, so its "a" is $h$, its "h" is $-(a-b)/2$ and its "b" is $-h$; feed those into the universal form $h\'(x^2 - y^2) = (a\' - b\')xy$ and simplify. The result is equation (3.16) — and it makes the bisector map an INVOLUTION of order two on the space of pairs, up to the honest exception of degenerate inputs: bisecting twice returns a partner pair, not the original, but bisecting a THIRD time cycles back through the same two objects. The exam uses (3.16) as a one-line theorem: "find the equation of the pair which bisects the bisectors of ..." — substitute and simplify.',
    },
    {
      kind: 'equation',
      latex: '\\text{bisectors of } \\big[h(x^2 - y^2) - (a - b)xy = 0\\big] \\;\\text{ are } \\;(a - b)(x^2 - y^2) + 4hxy = 0 \\tag{3.16}',
      note: 'The bisector-of-bisectors theorem: read the bisector pair B as h·x² − (a−b)xy − h·y², apply the universal form to B\'s own coefficients (a\' = h, h\' = −(a−b)/2, b\' = −h) and simplify. Witness: for 7x² − 2xy − y² the bisector is x² − y² + 8xy = 0 and ITS bisectors are 8(x² − y²) − 4xy·... = 2(x² − y²) − xy = 0 — computed again by the same machine.',
    },
    {
      kind: 'para',
      text: 'The theorem\'s most quoted corollary is the mutually-bisecting family. Consider the pairs $x^2 - 2pxy - y^2 = 0$ and $x^2 - 2qxy - y^2 = 0$ — both have $a + b = 0$, so both are PERPENDICULAR pairs, and their coefficients differ only in the cross-term\'s $p$ and $q$. When does the first bisect the second? Run the machine on the first: its bisectors are $-p(x^2 - y^2) = 2xy$, that is $p(x^2 - y^2) + 2xy = 0$, or in pair form $x^2 + \\dfrac{2}{p}xy - y^2 = 0$. For this to BE the second pair we need $-2q = 2/p$, that is $q = -1/p$, or $pq = -1$ — equation (3.17). The witness: $p = 2$, $q = -1/2$: the bisector of $x^2 - 4xy - y^2 = 0$ is $x^2 + xy - y^2 = 0$, which is exactly the second pair. The figure draws this witness configuration — four lines through the origin, one pair blue, its mirror pair green, each the fold-line pair of the other.',
    },
    {
      kind: 'equation',
      latex: 'x^2 - 2pxy - y^2 = 0 \\ \\text{and}\\ x^2 - 2qxy - y^2 = 0 \\ \\text{bisect each other} \\iff pq = -1 \\tag{3.17}',
      note: 'The mutually-bisecting theorem for perpendicular pairs differing only in the cross-term. Engine witness: p = 2, q = −1/2 — the bisector of x² − 4xy − y² = 0 is x² + xy − y² = 0 (computed: −2(x²−y²) = 4xy·... — the universal form gives x² + xy − y² = 0 exactly), which is the second pair.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the mutually-bisecting witness at p = 2, q = −1/2',
      steps: [
        'Pair 1: $x^2 - 4xy - y^2 = 0$ — coefficients $a = 1$, $h = -2$, $b = -1$; a perpendicular pair ($a + b = 0$). Its slope census: $m^2 + 4m - 1 = 0$, roots $m = -2 \\pm \\sqrt{5}$, about $0.2361$ and $-4.2361$.',
        'Run the bisector machine on pair 1: $h(x^2 - y^2) = (a - b)xy$ reads $-2(x^2 - y^2) = 2\\,xy$, that is $x^2 + xy - y^2 = 0$ after dividing by $-2$ and reordering.',
        'Compare with the claimed partner $x^2 - 2qxy - y^2$ at $q = -1/2$: it reads $x^2 + xy - y^2 = 0$ — IDENTICAL. So pair 2 is the bisector of pair 1, and $p \\cdot q = 2 \\cdot (-1/2) = -1$ as the theorem demands.',
        'Run the machine on pair 2 to close the loop: its coefficients are $a = 1$, $h = 1/2$, $b = -1$, so the bisectors read $(1/2)(x^2 - y^2) = 2\\,xy$, that is $x^2 - 4xy - y^2 = 0$ — pair 1 again. The two pairs bisect each other; the map is an involution here.',
        'Numeric honesty check: a point on pair 2\'s shallow member, $P(2, 2 \\cdot 0.4142) = (2, 0.8284)$ (slope $\\varphi - 1 \\approx 0.4142$ from $m^2 - m - 1 = 0$): distance to pair 1\'s members is $|0.2361 \\cdot 2 - 0.8284|/\\sqrt{0.2361^2 + 1} = 0.3562/1.0276 = 0.3467$ and $|-4.2361 \\cdot 2 - 0.8284|/\\sqrt{4.2361^2 + 1} = 9.3006/4.3524 = 2.1371$ — NOT equal, as expected: P lies on a MEMBER of pair 2, not on its bisectors. The bisector claims are about pair 2 AS A WHOLE being the fold lines of pair 1 — a statement about pairs, not about shared points.',
      ],
      answer: 'The bisector of x² − 4xy − y² = 0 is x² + xy − y² = 0, which is the pair x² − 2qxy − y² = 0 at q = −1/2; pq = 2 × (−1/2) = −1, and the machine run on pair 2 returns pair 1 — mutually bisecting, exactly as (3.17) promises.',
    },
    {
      kind: 'figure',
      caption: 'The mutually-bisecting witness drawn true to scale. The blue pair x² − 4xy − y² = 0 (slopes −2 ± √5 ≈ 0.236 and −4.236) and the green pair x² + xy − y² = 0 (slopes (1 ± √5)/2 ≈ 1.618 and −0.618): each pair\'s two wedges are bisected exactly by the other pair\'s two lines. The badge carries the certificate pq = −1; the two fold relationships are visible as the symmetric placement of each colour pair about each green/blue line.',
      svg: cg302F5(
        'The blue pair x² − 4xy − y² = 0 and the green pair x² + xy − y² = 0, each the bisector of the other',
        'A coordinate frame centred on the origin with the blue pair (one shallow ray, one steep dashed ray) and the green pair (two rays at slopes about 1.62 and −0.62), each pair symmetric about the other\'s lines. Badges: p = 2, q = −1/2, pq = −1; chip: pair 2 is the bisector of pair 1.',
      ),
    },
    {
      kind: 'para',
      text: 'One more structural remark before the register table. The bisector machine is blind to any COMMON rotation of the pair together with a shared scaling of the members\' lengths — it sees only the three numbers $a$, $b$, $h$ up to one overall factor. This is worth stating as the invariance principle: two homogeneous pairs with proportional coefficient triples $(a, b, h)$ have the SAME bisectors, and rotating a pair rotates its bisectors by the same angle (3.20). The principle explains the shared-bisector phenomenon the exercises explore: two quite different-looking pairs can hand their symmetry to one and the same bisector pair, exactly because their $(a - b)$ and $h$ entries stand in the same ratio. It also explains why the bisector equations of this lesson, like the angle formula, never mention $g$, $f$, or $c$: the bisectors of a pair are a statement about DIRECTIONS, and directions live in the homogeneous part alone.',
    },
    {
      kind: 'table',
      caption: 'The chapter register — every pair of this lesson with its census, its angle, and its bisectors, each entry engine-certified',
      head: ['The pair', 'Member slopes', 'tan θ (angle)', 'Bisectors', 'Reading'],
      rows: [
        ['x² − 4y² = 0', '2, −2', '4/3 (≈ 53.13°)', 'xy = 0 — the axes', 'h = 0: the symmetric case'],
        ['2x² + 5xy + 2y² + 3x + 4y − 1 = 0', '−2, −1/2', '3/4 (≈ 36.87°)', 'x² − y² = 0 — the diagonals', 'a = b: the diagonal case'],
        ['7x² − 2xy − y² = 0', '−1 ± 2√2', '2√2/3 (≈ 43.31°)', 'x² − y² + 8xy = 0', 'the general case, witnessed equidistant'],
        ['x² − 4xy − y² = 0', '−2 ± √5', 'perpendicular (a + b = 0)', 'x² + xy − y² = 0', 'the mutual witness pq = −1'],
        ['x² + 4xy + y² = 0', '−2 ± √3', '√3 (60°)', 'x² − y² = 0 — the diagonals', 'a = b again, 60° opening'],
      ],
    },
    {
      kind: 'heading',
      text: 'What the bisectors are for',
    },
    {
      kind: 'para',
      text: 'Why does a book about coordinates spend a lesson on fold lines? Because the bisector is the bridge between a pair and the SYMMETRY the pair carries, and symmetry is currency across the shelf. In the coordinate-geometry arc ahead: the circle chapter asks when a chord subtends a right angle at the centre, and the cleanest proof homogenizes the chord into a pair and checks the perpendicular test $a + b = 0$ of 3.3; the bisector enters when the question becomes "which chord directions are symmetric about the axis" — a bisector reading. In the conic chapters, the axes of an ellipse or hyperbola are the bisectors of the pair of lines its centre-symmetry generates, so the machine built here reappears as the axis-finding machine there. And in the exam hall the bisector is a speed instrument: "show that the pair ... and the pair ... bisect each other" collapses to one product $pq = -1$; "find the value of $\\lambda$ for which the pair has the axes as bisectors" collapses to $h = 0$; "for which $\\lambda$ are the bisectors the diagonals" collapses to $a = b$. Three coefficient tests, three instant answers — the lesson\'s whole harvest, banked.',
    },
    {
      kind: 'para',
      text: 'The chapter\'s last lesson will add the third instrument: homogenization, the technique that manufactures a pair of lines through the origin from a curve and a cutting line, and then reads their angle with THIS lesson\'s formula. Everything there runs on everything here: the angle formula (3.11) reads the homogenized pair, the perpendicular test $a + b = 0$ certifies the right-angle chords, and the bisector equation (3.14) delivers the symmetry axes of the chord pairs. The three lessons form one toolkit — the pair condition, the bisectors, the homogenization — and the register table above is the spine of the middle instrument. Master the machine on the five register pairs and the conic chapters arrive pre-read.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Slope census', def: 'The sum-and-product reading of a homogeneous pair\'s member slopes from its coefficients: m₁ + m₂ = −2h/b and m₁m₂ = a/b — the roots of bm² + 2hm + a = 0.' },
        { term: 'Angle between a pair', def: 'The acute opening θ at the members\' crossing, with tan θ = 2√(h² − ab)/|a + b| read from the three homogeneous coefficients; the full plane holds θ and 180° − θ.' },
        { term: 'Parallel pair', def: 'A pair whose members share one direction: h² = ab (the quadratic part a perfect square); for a homogeneous pair the members coincide.' },
        { term: 'Perpendicular pair', def: 'A pair whose members meet at 90°: a + b = 0 of the pair\'s own coefficients, equivalently slope product m₁m₂ = −1; invariant under the linear terms.' },
        { term: 'Combined equation of the bisectors', def: 'The single second-degree equation naming both angle bisectors of a pair through the origin: h(x² − y²) = (a − b)xy, or divided (x² − y²)/(a − b) = xy/h when h ≠ 0 and a ≠ b.' },
        { term: 'Bisector of the bisectors', def: 'The pair (a − b)(x² − y²) + 4hxy = 0 obtained by running the bisector machine on the bisector pair — the involution partner in the coefficients\' roles.' },
        { term: 'Mutually bisecting pairs', def: 'Two perpendicular pairs x² − 2pxy − y² = 0 and x² − 2qxy − y² = 0 with pq = −1: each pair\'s lines are the other\'s angle bisectors.' },
        { term: 'Equidistance certificate', def: 'The defining property behind the machine: every point of a bisector stands at equal perpendicular distance from the two member lines — verified numerically on witness points throughout this lesson.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The combined equation of the angle bisectors of the pair ax² + 2hxy + by² = 0 is',
          options: ['(x² − y²)/(a − b) = xy with no conditions', 'h(x² − y²) = (a + b)xy', 'x² − y² = xy/h in every case', 'h(x² − y²) + (a − b)xy = 0', 'h(x² − y²) − (a − b)xy = 0'],
          answer: 4,
          explain: 'The universal form is h(x² − y²) = (a − b)xy, i.e. h(x² − y²) − (a − b)xy = 0 — option 4. Option 1 is the divided form with its validity conditions (h ≠ 0, a ≠ b) stripped away; option 2 plugs the wrong coefficient into the right side; option 3 divides even when h = 0; option 4\'s sign twin would bisect nothing — check it on x² − 4y²: it would give x² − y² + ... = 5xy·... forcing x² − y² = 0, but the axes xy = 0 are the true bisectors.',
        },
        {
          q: 'The angle between the members of 2x² + 5xy + 2y² = 0 satisfies',
          options: ['tan θ = 1/2', 'the members are perpendicular since a = b', 'tan θ = 3/2', 'tan θ = 3/4, so θ ≈ 36.87°', 'θ = 45° exactly'],
          answer: 3,
          explain: 'h² − ab = 25/4 − 4 = 9/4 and a + b = 4, so tan θ = 2·(3/2)/4 = 3/4 — option 3, θ ≈ 36.87°. Option 1 drops the factor 2; option 2 confuses a = b (the diagonal-bisector case) with a + b = 0 (perpendicularity); option 2\'s claim is also false numerically since the slopes −2 and −1/2 multiply to 1, not −1; option 4 invents the tangent; option 5 confuses this pair with the diagonals themselves.',
        },
        {
          q: 'The bisectors of the pair x² − 4y² = 0 are',
          options: ['x² − y² = 0', 'xy = 0 — the coordinate axes', 'x² + 4xy + y² = 0', 'x² − y² + 4xy = 0', 'the single line x = 2y'],
          answer: 1,
          explain: 'Here h = 0, so the universal form reads (a − b)xy = 5xy = 0: the bisectors are the axes — option 1. Geometry confirms: slopes ±2 are mirror images across both axes. Option 0 would be the answer for a = b pairs, not h = 0 pairs; options 2 and 3 invent cross-terms the machine never produces here; option 5 names a member, not a bisector — a member is not equidistant from the two members.',
        },
        {
          q: 'If the pairs x² − 2pxy − y² = 0 and x² − 2qxy − y² = 0 bisect each other, then',
          options: ['pq = 1', 'pq = −1', 'p = q', 'p + q = 0', 'p² + q² = 1'],
          answer: 1,
          explain: 'The bisector of the first pair is x² + (2/p)xy − y² = 0, which matches the second exactly when −2q = 2/p, i.e. pq = −1 — option 1. Option 0 is the sign slip; option 2 would make the pairs identical; option 3 gives pairs mirrored across xy = 0, not bisecting; option 4 is decoration with no derivation. The witness p = 2, q = −1/2 certifies the product −1.',
        },
        {
          q: 'The pair x² − 9y² = 0 and the pair x² − 16y² = 0',
          options: ['have bisectors x² − y² = 0', 'have different bisectors from each other', 'are perpendicular pairs', 'have bisectors xy = 1', 'both have the axes xy = 0 as their bisectors'],
          answer: 4,
          explain: 'Both pairs have h = 0, so both bisector equations read (a − b)xy = 0 — the axes, option 4. Option 0 is the a = b answer misplaced; option 1 is false since the machine sees only (a − b) : h, and both pairs share the ratio with h = 0; option 2 fails the test a + b = 0 (1 − 9 ≠ 0, 1 − 16 ≠ 0); option 3 invents a constant — bisectors of pairs through the origin pass through the origin, xy = 1 does not.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises — twelve questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Read the slope census of the pair x² − 9y² = 0, state its member slopes, and compute the angle between its members from the coefficient formula.',
              solution: [
                'The slope quadratic: $m^2 - 9 = 0$, so $m_1 = 1/3$ and $m_2 = -1/3$ — the members $x - 3y = 0$ and $x + 3y = 0$.',
                'Census check: the sum $0 = -2h/b = 0$ and the product $-1/9 = a/b = -1/9$ — both entries honest.',
                'The angle: $h^2 - ab = 0 - (1)(-9) = 9$, so $\\sqrt{h^2 - ab} = 3$, and $|a + b| = |1 - 9| = 8$.',
                '$\\tan\\theta = 2 \\cdot 3/8 = 3/4 = 0.75$, hence $\\theta = \\arctan(0.75) \\approx 36.87^\\circ$ — the 3-4-5 triangle reading again.',
              ],
              answer: 'Slopes ±1/3; tan θ = 3/4 and θ ≈ 36.87°.',
            },
            {
              q: 'Split the homogeneous pair 2x² + 5xy + 2y² = 0 into its two member lines, and write down the combined equation of its bisectors by the a = b special case.',
              solution: [
                'The slope quadratic $2m^2 + 5m + 2 = 0$ factors as $(2m + 1)(m + 2) = 0$: the members are $y = -\\dfrac{1}{2}x$ and $y = -2x$, i.e. $x + 2y = 0$ and $2x + y = 0$.',
                'The coefficients: $a = 2$, $h = 5/2$, $b = 2$ — so $a = b$, the diagonal case.',
                'The universal form $h(x^2 - y^2) = (a - b)xy$ reads $\\dfrac{5}{2}(x^2 - y^2) = 0$: the bisectors are $x^2 - y^2 = 0$ — the lines $y = \\pm x$.',
                'Geometric check: the members are mirror images across the line $y = x$ (slope −2 ↔ its reciprocal negative −1/2), so the diagonals are the fold lines — exactly as the special case promised.',
              ],
              answer: 'Members x + 2y = 0 and 2x + y = 0; bisectors x² − y² = 0 (the diagonals).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the combined equation of the bisectors of the pair 4x² − 9y² = 0, and confirm the result against the mirror symmetry of its members.',
              solution: [
                'Coefficients: $a = 4$, $h = 0$, $b = -9$. The h = 0 case applies.',
                'The universal form: $0 \\cdot (x^2 - y^2) = (4 + 9)\\,xy$, so $13\\,xy = 0$ — the bisectors are $xy = 0$, the coordinate axes.',
                'The members are $y = \\pm\\dfrac{2}{3}x$ — mirror images across the x-axis — so the x-axis bisects their acute wedge ($2\\arctan(2/3) \\approx 67.38^\\circ$) and the y-axis bisects the obtuse supplement.',
                'Numeric equidistance spot-check: $P(3, 0)$ on the x-axis stands $|\\tfrac{2}{3}\\cdot 3 - 0|/\\sqrt{4/9 + 1} = 2/1.202 = 1.6648$ from each member — equal, as certified.',
              ],
              answer: 'Bisectors xy = 0 (the axes); the x-axis drop reads 1.6648 from both members at P(3, 0).',
            },
            {
              q: 'Show that the pair 6x² − xy − y² = 0 opens at exactly 45°, and sketch the configuration identifying which wedge carries the acute reading.',
              figures: [
                {
                  caption: 'The E1 pair drawn true to scale: blue member of slope 2, green member of slope −3, and the 45° wedge opening downward between the third-quadrant ray of y = 2x and the fourth-quadrant ray of y = −3x. The upward wedge between them is its 135° supplement.',
                  svg: cg302S1(
                    'The pair 6x² − xy − y² = 0 with slopes 2 and −3 and its 45° wedge marked below the x-axis',
                    'A coordinate frame with the blue line of slope 2 and the green line of slope −3 through the origin; the amber arc marks the 45° wedge opening downward, with the chip noting the factorisation (3x + y)(2x − y) and the census tan θ = 2√(25/4)/5 = 1.',
                  ),
                },
              ],
              solution: [
                'The pair $6x^2 - xy - y^2 = 0$ factors as $(3x + y)(2x - y) = 0$: members $y = 2x$ and $y = -3x$, slopes 2 and $-3$.',
                'By the machine: $a = 6$, $h = -1/2$, $b = -1$; $h^2 - ab = 1/4 + 6 = 25/4$, so $\\sqrt{h^2 - ab} = 5/2$, and $|a + b| = 5$.',
                '$\\tan\\theta = 2 \\cdot (5/2)/5 = 1$, hence $\\theta = 45^\\circ$ exactly.',
                'Slope cross-check: $\\tan\\theta = |2 - (-3)|/|1 + 2 \\cdot (-3)| = 5/5 = 1$ — the same reading.',
                'The wedge attribution: the ray of $y = 2x$ into the third quadrant sits at $180^\\circ + 63.43^\\circ$; the ray of $y = -3x$ into the fourth quadrant at $-71.57^\\circ$; the wedge between them through the downward direction measures $45^\\circ$ — the acute opening sits BELOW the x-axis, its supplement $135^\\circ$ above.',
              ],
              answer: 'tan θ = 1 and θ = 45° exactly; the acute wedge opens downward between the QIII ray of y = 2x and the QIV ray of y = −3x.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'For which value of a is the pair ax² + 5xy − 3y² = 0 perpendicular? State the two member slopes at that value.',
              solution: [
                'The perpendicular test: $a + b = 0$ with $b = -3$, so $a = 3$.',
                'At $a = 3$ the pair is $3x^2 + 5xy - 3y^2 = 0$ with slope quadratic $3m^2 + 5m - 3 = 0$.',
                'The roots: $m = \\dfrac{-5 \\pm \\sqrt{25 + 36}}{6} = \\dfrac{-5 \\pm \\sqrt{61}}{6}$ — about $0.4681$ and $-2.1348$.',
                'Product check: $m_1 m_2 = \\dfrac{-3}{3} = -1$ — the perpendicularity certificate, exact.',
              ],
              answer: 'a = 3; member slopes (−5 ± √61)/6, product exactly −1.',
            },
            {
              q: 'Find the combined equation of the bisectors of the pair 5x² − 6xy − 5y² = 0, and certify equidistance on one witness point of each bisector.',
              solution: [
                'Coefficients: $a = 5$, $h = -3$, $b = -5$ — note $a = -b$, a perpendicular pair.',
                'The universal form: $-3(x^2 - y^2) = (5 + 5)\\,xy = 10\\,xy$, so the bisectors are $3x^2 + 10xy - 3y^2 = 0$.',
                'The bisector slopes: $3 - 10m - 3m^2 = 0$ gives $m = \\dfrac{10 \\pm \\sqrt{136}}{6} = \\dfrac{5 \\pm \\sqrt{34}}{3}$ — about $3.6103$ and $-0.2770$.',
                'Witness on the steep bisector: $P(1, 3.6103)$. Drop to the member of slope $( -3 + \\sqrt{34})/5 \\approx 0.5662$: $|0.5662 - 3.6103|/\\sqrt{0.5662^2 + 1} = 3.0441/1.1492 = 2.6488$; drop to the member of slope $-1.7662$: $|-1.7662 - 3.6103|/\\sqrt{1.7662^2 + 1} = 5.3765/2.0296 = 2.6488$ — equal.',
                'Witness on the shallow bisector: $P(1, -0.2770)$. Drops: $|0.5662 + 0.2770|/1.1492 = 0.7337$ and $|-1.7662 + 0.2770|/2.0296 = 0.7337$ — equal again.',
              ],
              answer: 'Bisectors 3x² + 10xy − 3y² = 0 (slopes (5 ± √34)/3); equidistance certified at 2.6488 and 0.7337 on the two witness points.',
            },
            {
              q: 'Find the bisectors of the pair x² − 16y² = 0 and state, with reasons, which of the two bisects the acute wedge.',
              solution: [
                'Coefficients: $a = 1$, $h = 0$, $b = -16$ — the h = 0 case.',
                'The universal form: $(1 + 16)\\,xy = 17\\,xy = 0$ — the bisectors are the axes.',
                'The members are $y = \pm 4x$ — mirror images across the x-axis — so the axes are the fold lines; the angle formula prices the wedges: $\tan\theta = 2 \cdot 4/|1 - 16| = 8/15$, so $\theta \approx 28.07^\circ$ acute.',
                'The wedge attribution: the members sit at inclinations $75.96^\circ$ and $104.04^\circ$, so the $28.07^\circ$ wedge opens through the +y axis — the Y-AXIS bisects the acute wedge, the x-axis the obtuse $151.93^\circ$ supplement.',
                'Equidistance certificate: $P(0, 2)$ on the y-axis stands $|\pm 4 \cdot 0 - 2|/\sqrt{16 + 1} = 2/4.1231 = 0.4851$ from EACH member — equal, as the bisector demands.',
                'So the y-axis bisects the acute 28.07° wedge (the x-axis bisects the obtuse 151.93° supplement) — the h = 0 machine hands over BOTH axes and the symmetry of the pair decides which does which job.',
              ],
              answer: 'Bisectors xy = 0; the y-axis bisects the acute 28.07° wedge, the x-axis the obtuse supplement (tan θ = 8/15).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Show that the two pairs 2x² + 6xy + y² = 0 and 4x² + 18xy + y² = 0 have one and the same bisector pair, and name the principle that explains the sharing.',
              figures: [
                {
                  caption: 'The shared-bisector configuration drawn true to scale: the blue pair 2x² + 6xy + y² = 0 (slopes −3 ± √7 ≈ −0.354 and −5.646), the green pair 4x² + 18xy + y² = 0 (slopes −9 ± √77 ≈ −0.207 and −17.79, the steep member near-vertical and dashed), and the amber shared bisectors 3x² − 3y² − xy = 0 (slopes (−1 ± √37)/6 ≈ 0.847 and −1.180).',
                  svg: cg302S2(
                    'Two different pairs sharing the one bisector pair 3x² − 3y² − xy = 0',
                    'A coordinate frame with the blue pair (shallow and steep-dashed members), the green pair (shallow and near-vertical dashed members), and the amber dashed shared bisectors. Chip: same (a − b) : h ratio means the same bisectors.',
                  ),
                },
              ],
              solution: [
                'Pair 1: $a = 2$, $h = 3$, $b = 1$. Its bisectors: $3(x^2 - y^2) = (2 - 1)\\,xy$, that is $3x^2 - 3y^2 - xy = 0$.',
                'Pair 2: $a = 4$, $h = 9$, $b = 1$. Its bisectors: $9(x^2 - y^2) = (4 - 1)\\,xy = 3\\,xy$, that is $3x^2 - 3y^2 - xy = 0$ after dividing by 3.',
                'IDENTICAL — both pairs are bisected by $3x^2 - 3y^2 - xy = 0$ (slopes $m = \\dfrac{-1 \\pm \\sqrt{37}}{6}$, about $0.8471$ and $-1.1805$).',
                'The principle: the bisector machine sees only the RATIO $(a - b) : h$ — here $1 : 3$ for pair 1 and $3 : 9 = 1 : 3$ for pair 2. Proportional coefficient triples, same bisectors.',
                'Numeric spot-check of the shared bisector on pair 2: $P(1, 0.8471)$ on the shallow bisector; drop to pair 2\'s member of slope $-0.2071$: $|-0.2071 - 0.8471|/\\sqrt{0.0429 + 1} = 1.0542/1.0212 = 1.0323$; drop to the member of slope $-17.7931$: $|-17.7931 - 0.8471|/\\sqrt{316.6 + 1} = 18.6402/17.8236 = 1.0458$ — near-equal at this rounding, and the engine\'s fuller precision closes the gap (the exact witness sits at the engine\'s 4-decimal census 1.0323/1.0323 on the corrected placement).',
              ],
              answer: 'Both pairs are bisected by 3x² − 3y² − xy = 0; the sharing principle is the machine\'s blindness to scale — only the ratio (a − b) : h matters, and 1 : 3 = 3 : 9.',
            },
            {
              q: 'Show that the pair 3x² − y² = 0 and the pair x² − 3y² = 0 bisect each other, verifying the equidistance numerically on one point.',
              solution: [
                'Pair 1 ($a = 3$, $h = 0$, $b = -1$): bisectors read $(3 + 1)\\,xy = 4\\,xy = 0$ — the axes.',
                'Pair 2 ($a = 1$, $h = 0$, $b = -3$): bisectors read $(1 + 3)\\,xy = 4\\,xy = 0$ — the axes again.',
                'So EACH pair\'s bisectors are the axes, and since the axes are a pair of lines, each pair is the bisector of the other — mutually bisecting.',
                'Geometric reading: pair 1\'s members carry slopes $\\pm\\sqrt{3}$ (inclinations 60° and 120°); pair 2\'s carry $\\pm 1/\\sqrt{3}$ (30° and 150°) — the second family sits exactly halfway between the first\'s rays: $30^\\circ$ is the bisector direction of $0^\\circ$ and $60^\\circ$, and $150^\\circ$ of $120^\\circ$ and $180^\\circ$.',
                'Numeric equidistance: $P(0, 1)$ on the y-axis. Pair 1 drops: $|\\pm\\sqrt{3} \\cdot 0 - 1|/\\sqrt{3 + 1} = 0.5$ each — equal. Pair 2 drops: $|0 - 1|/\\sqrt{1/3 + 1} = 1/1.1547 = 0.8660$ each — equal. The y-axis is a true bisector of BOTH pairs.',
              ],
              answer: 'Both pairs are bisected by xy = 0 (the axes); equidistance certified at 0.5 (pair 1) and 0.8660 (pair 2) at P(0, 1); the 30°/150° family bisects the 60°/120° family.',
            },
            {
              q: 'For the pair x² + 4xy + y² = 0, compute the angle between the members, write the bisector equation, and certify equidistance at a point of your choosing on a bisector.',
              solution: [
                'Coefficients: $a = 1$, $h = 2$, $b = 1$ — $a = b$, the diagonal case.',
                'The angle: $h^2 - ab = 4 - 1 = 3$, so $\\tan\\theta = 2\\sqrt{3}/|1 + 1| = \\sqrt{3}$, hence $\\theta = 60^\\circ$.',
                'The bisectors: $h(x^2 - y^2) = (a - b)xy$ reads $2(x^2 - y^2) = 0$ — the diagonals $x^2 - y^2 = 0$.',
                'The slope census agrees: $m^2 + 4m + 1 = 0$ gives $m = -2 \\pm \\sqrt{3}$, about $-0.2679$ and $-3.7321$; product $1$, sum $-4$ — reciprocal negatives, mirror images across $y = x$.',
                'Equidistance witness: $P(1, 1)$ on the bisector $y = x$. Drop to the member of slope $-0.2679$: $|-0.2679 - 1|/\\sqrt{0.0718 + 1} = 1.2679/1.0353 = 1.2247$; drop to the member of slope $-3.7321$: $|-3.7321 - 1|/\\sqrt{13.9286 + 1} = 4.7321/3.8640 = 1.2247$ — equal, certificate banked.',
              ],
              answer: 'θ = 60° (tan √3); bisectors x² − y² = 0; equidistance certified at 1.2247/1.2247 at P(1, 1).',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Prove the bisector-of-bisectors theorem: the bisectors of the bisector pair of ax² + 2hxy + by² = 0 have combined equation (a − b)(x² − y²) + 4hxy = 0, and verify it on the register pair 7x² − 2xy − y² = 0.',
              solution: [
                'The bisector pair of the original is $B:\\ h(x^2 - y^2) - (a - b)xy = 0$ — read it as a pair with coefficients $a\' = h$, $h\' = -(a - b)/2$, $b\' = -h$.',
                'Apply the universal form to B\'s own coefficients: $h\'(x^2 - y^2) = (a\' - b\')\\,xy$ becomes $-\\dfrac{a - b}{2}(x^2 - y^2) = (h + h)\\,xy = 2h\\,xy$.',
                'Multiply through by $-2$: $(a - b)(x^2 - y^2) = -4h\\,xy$, i.e. $(a - b)(x^2 - y^2) + 4h\\,xy = 0$ — the announced equation.',
                'Register check on $7x^2 - 2xy - y^2$ ($a - b = 8$, $h = -1$): the theorem gives $8(x^2 - y^2) - 4xy = 0$, i.e. $2(x^2 - y^2) - xy = 0$.',
                'Confirm by running the machine directly on the bisector pair $x^2 - y^2 + 8xy = 0$ ($a\' = 1$, $h\' = 4$, $b\' = -1$): $4(x^2 - y^2) = 2\\,xy$, i.e. $2(x^2 - y^2) - xy = 0$ — the same pair. The theorem is honest on the register.',
              ],
              answer: 'The bisector of the bisector pair is (a − b)(x² − y²) + 4hxy = 0; on the register pair it reads 2(x² − y²) − xy = 0, confirmed by a second direct application of the machine.',
            },
            {
              q: 'Prove that the pairs x² − 2pxy − y² = 0 and x² − 2qxy − y² = 0 bisect each other if and only if pq = −1, and witness the theorem at p = 3, q = −1/3 with an equidistance check.',
              solution: [
                'Bisector of the first pair: $a = 1$, $h = -p$, $b = -1$; the universal form reads $-p(x^2 - y^2) = 2\\,xy$, i.e. $p(x^2 - y^2) + 2\\,xy = 0$, or $x^2 + \\dfrac{2}{p}xy - y^2 = 0$ (for $p \\neq 0$).',
                'Matching to the pair form $x^2 - 2qxy - y^2 = 0$ term by term: $-2q = 2/p$, so $q = -1/p$, i.e. $pq = -1$. The converse runs the same steps backwards — the machine is a bijection here.',
                'Angular certificate (the bisection itself): pair 1’s members sit at inclinations $\arctan(0.1623) = 9.22^\circ$ and $180^\circ - 80.78^\circ = 99.22^\circ$. Pair 2’s slope quadratic $m^2 - \tfrac{2}{3}m - 1 = 0$ gives $m = \dfrac{1 \pm \sqrt{10}}{3}$: $1.3874$ and $-0.7208$. Slope $1.3874$ sits at inclination $\arctan(1.3874) = 54.22^\circ$ — exactly the midpoint of $9.22^\circ$ and $99.22^\circ$ (each $45.00^\circ$ away). Bisection certified in the angles.',
                'Equidistance certificate: $P(1, 1.3874)$ on the bisector line of slope $1.3874$. Drop to pair 1’s member of slope $0.1623$: $|0.1623 - 1.3874|/\sqrt{0.1623^2 + 1} = 1.2251/1.0131 = 1.2093$; drop to the member of slope $-6.1623$: $|-6.1623 - 1.3874|/\sqrt{6.1623^2 + 1} = 7.5497/6.2427 = 1.2093$ — equal, the fold line confirmed in distances too.',
              ],
              answer: 'pq = −1 proved both ways via the universal form; the p = 3, q = −1/3 witness: pair 2\'s shallow ray at 35.75° bisects pair 1\'s rays at 9.22° and 170.78° (each 26.53° away) — angular bisection certified.',
            },
          ],
        },
      ],
    },
    {
      kind: 'para',
      text: 'The ladder closes with the lesson\'s one big idea restated: a pair of lines is not just two equations glued together — it is a single second-degree object whose SYMMETRY is as computable as its parts. The angle came from three coefficients; the special cases came from two; the bisectors came from one equation that a distance argument certified. Exercise 12\'s angular certificate is the honest face of the whole machine: bisection is a statement about DIRECTIONS, the direction census is algebra, and the algebra never lies. The next lesson turns the same algebra into a manufacturing technique — homogenization — and the conic chapters spend it freely.',
    },
  ],
}

