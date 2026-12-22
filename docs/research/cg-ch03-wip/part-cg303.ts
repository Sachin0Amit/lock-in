import type { Lesson } from '../../../src/data/library/types'
/* SEAT 3 STAGE A — cg303 helpers + figure builders (orchestrator-written
 * after the wave deaths, per the ladder law; RUN 156). Pure SVG code — the
 * body file part-cg303-body.ts carries the Lesson object. */

const cg303C = {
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
const cg303Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg303Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg303C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg303Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg303Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg303C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg303Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg303C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg303Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg303C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg303Dot = (x: number, y: number, color = cg303C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg303Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg303Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg303Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg303Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg303C.violet, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg303Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg303Head(x2, y2, ux, uy, color)
}

const cg303Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const cg303Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg303Line(40, OY, W - 40, OY, cg303C.sec, 2.4))
  p.push(cg303Head(W - 36, OY, 1, 0, cg303C.sec))
  p.push(cg303Line(OX, H - 40, OX, 40, cg303C.sec, 2.4))
  p.push(cg303Head(OX, 36, 0, -1, cg303C.sec))
  p.push(cg303Txt(W - 34, OY + 5, 'X', 12.5, cg303C.mid, 'start', '700'))
  p.push(cg303Txt(46, OY + 20, 'X′', 12.5, cg303C.mid, 'start', '700'))
  p.push(cg303Txt(OX + 10, 44, 'Y', 12.5, cg303C.mid, 'start', '700'))
  p.push(cg303Txt(OX + 10, H - 36, 'Y′', 12.5, cg303C.mid, 'start', '700'))
  p.push(cg303Dot(OX, OY, cg303C.mid, 4))
  p.push(cg303Txt(OX - 10, OY + 18, 'O', 12.5, cg303C.mid, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 50 || X > W - 44) continue
    p.push(cg303Line(X, OY - 5, X, OY + 5, cg303C.light, 1.5))
    p.push(cg303Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg303C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 44) continue
    p.push(cg303Line(OX - 5, Y, OX + 5, Y, cg303C.light, 1.5))
    p.push(cg303Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg303C.sec, 'end'))
  }
}

const cg303Badge = (x: number, y: number, label: string, color = cg303C.amber): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg303C.white}" stroke="${color}" stroke-width="2"/>` +
  cg303Txt(x, y + 4, label, 10.5, cg303C.ink, 'middle', '700')

const X03 = (OX: number, u: number, x: number): number => OX + x * u
const Y03 = (OY: number, u: number, y: number): number => OY - y * u

const cg303Ray = (
  p: string[], OX: number, OY: number, u: number,
  m: number, color: string, w: number, dash: string, xlo: number, xhi: number,
): void => {
  p.push(cg303Line(OX + xlo * u, OY - m * xlo * u, OX + xhi * u, OY - m * xhi * u, color, w, dash))
}


/* BODY F1 — the OA-OB construction: a curve, a secant, two origin rays. */
const cg303F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 420, u = 48
  p.push(cg303Txt(380, 20, 'THE PAIR OF LINES THROUGH O DIRECTED AT A AND B', 13, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 520, -3, 11, -2, 7)
  // the curve: a smooth arc through A(2.2, 1.9) and B(8.4, 4.9) — a stand-in conic
  p.push(`<path d="M ${X03(OX, u, 0.4)} ${Y03(OY, u, 0.1)} C ${X03(OX, u, 2)} ${Y03(OY, u, 1.5)}, ${X03(OX, u, 5)} ${Y03(OY, u, 3.4)}, ${X03(OX, u, 10.4)} ${Y03(OY, u, 6.4)}" fill="none" stroke="${cg303C.violet}" stroke-width="3"/>`)
  p.push(cg303Halo(X03(OX, u, 10.4) - 12, Y03(OY, u, 6.4) - 12, 'the curve', 11.5, cg303C.violet, 'end', '700'))
  // secant line through A(2.2, 1.9) and B(8.4, 4.9)
  const mA = (4.9 - 1.9) / (8.4 - 2.2)
  p.push(cg303Line(X03(OX, u, 0.5), Y03(OY, u, 1.9 + mA * (0.5 - 2.2)), X03(OX, u, 11.4), Y03(OY, u, 1.9 + mA * (11.4 - 2.2)), cg303C.blue, 3))
  p.push(cg303Halo(X03(OX, u, 11.4) - 6, Y03(OY, u, 1.9 + mA * (11.4 - 2.2)) - 12, 'the line lx + my + n = 0', 11.5, cg303C.blue, 'end', '700'))
  p.push(cg303Dot(X03(OX, u, 2.2), Y03(OY, u, 1.9), cg303C.violet, 6))
  p.push(cg303Dot(X03(OX, u, 8.4), Y03(OY, u, 4.9), cg303C.violet, 6))
  p.push(cg303Halo(X03(OX, u, 2.2) - 8, Y03(OY, u, 1.9) + 24, 'A', 12.5, cg303C.violet, 'end', '700'))
  p.push(cg303Halo(X03(OX, u, 8.4) + 8, Y03(OY, u, 4.9) - 12, 'B', 12.5, cg303C.violet, 'start', '700'))
  p.push(cg303Line(OX, OY, X03(OX, u, 2.2), Y03(OY, u, 1.9), cg303C.amber, 2.6))
  p.push(cg303Line(OX, OY, X03(OX, u, 8.4), Y03(OY, u, 4.9), cg303C.amber, 2.6))
  p.push(cg303Halo(OX + 118, OY - 64, 'OA', 11.5, cg303C.amber, 'start', '700'))
  p.push(cg303Halo(OX + 240, OY - 158, 'OB', 11.5, cg303C.amber, 'start', '700'))
  p.push(cg303Txt(380, 496, 'homogenization reads the pair OA ∪ OB straight off the curve and the line', 12, cg303C.ink, 'middle', '700'))
  return cg303Svg(760, 520, title, desc, p)
}

/* BODY F2 — the substitution machine card. */
const cg303F2 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg303Txt(380, 22, 'THE SUBSTITUTION MACHINE — THREE MOVES', 13, cg303C.ink, 'middle', '700'))
  const boxes: Array<[number, string, string[]]> = [
    [46, 'MOVE 1', ['write the line as', 'lx + my + n = 0']],
    [288, 'MOVE 2', ['solve for the constant:', '1 = (lx + my)/(−n)']],
    [520, 'MOVE 3', ['substitute into the linear', '+ constant parts of the curve —', 'it turns HOMOGENEOUS', 'second-degree in x, y']],
  ]
  boxes.forEach(([bx, head, lines]) => {
    p.push(cg303Rect(bx, 60, 194, 170, cg303C.panel, 0.6, cg303C.blue, 2.2))
    p.push(cg303Txt(bx + 97, 88, head, 12, cg303C.blue, 'middle', '700'))
    lines.forEach((s, i) => p.push(cg303Txt(bx + 97, 122 + i * 24, s, 10.8, cg303C.mid, 'middle')))
  })
  p.push(cg303Badge(66, 84, '1'))
  p.push(cg303Badge(308, 84, '2'))
  p.push(cg303Badge(540, 84, '3'))
  p.push(cg303Arrow(240, 145, 288, 145, cg303C.amber, 2.6))
  p.push(cg303Arrow(482, 145, 520, 145, cg303C.amber, 2.6))
  p.push(cg303Rect(150, 268, 460, 60, cg303C.panel, 0.75, cg303C.amber, 1.8))
  p.push(cg303Txt(380, 292, 'why it works: every meeting point (x, y) of line and curve satisfies the line,', 11.2, cg303C.ink, 'middle'))
  p.push(cg303Txt(380, 312, 'so there 1 = (lx + my)/(−n) is a true identity — the homogenized curve passes through A and B', 11.2, cg303C.ink, 'middle'))
  p.push(cg303Txt(380, 366, 'and, being a pair of lines through the origin, it IS the pair OA ∪ OB', 11.5, cg303C.amber, 'middle', '700'))
  return cg303Svg(760, 430, title, desc, p)
}

/* BODY F3 — the W1 homogenized pair: line y=3x+2, rays of
 * 7x²−2xy−y²=0 (slopes −1±2√2), meetings A(−(2+√2)/2, −(2+3√2)/2)
 * ≈ (−1.707, −3.121) and B((2−√2)/2, (2+3√2·...)≈(0.293, 2.879)).
 * u = 30, origin (300, 300). */
const cg303F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 300, u = 30
  p.push(cg303Txt(380, 20, 'THE LINE, THE RAYS, AND THEIR HOMOGENIZED PAIR', 13, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 520, -8, 8, -6, 8)
  const m1 = -1 + 2 * Math.sqrt(2)
  const m2 = -1 - 2 * Math.sqrt(2)
  p.push(cg303Line(X03(OX, u, -2.4), Y03(OY, u, 3 * -2.4 + 2), X03(OX, u, 2.6), Y03(OY, u, 3 * 2.6 + 2), cg303C.blue, 3))
  p.push(cg303Halo(X03(OX, u, 2.6) - 8, Y03(OY, u, 3 * 2.6 + 2) - 12, 'y = 3x + 2', 11.5, cg303C.blue, 'end', '700'))
  cg303Ray(p, OX, OY, u, m1, cg303C.green, 2.6, '7 5', -8, 8)
  cg303Ray(p, OX, OY, u, m2, cg303C.green, 2.6, '7 5', -8, 8)
  const ax = -(2 + Math.sqrt(2)) / 2, ay = 3 * ax + 2
  const bx = (2 - Math.sqrt(2)) / 2, by = 3 * bx + 2
  p.push(cg303Dot(X03(OX, u, ax), Y03(OY, u, ay), cg303C.violet, 6))
  p.push(cg303Dot(X03(OX, u, bx), Y03(OY, u, by), cg303C.violet, 6))
  p.push(cg303Halo(X03(OX, u, ax) - 10, Y03(OY, u, ay) - 10, 'A', 12, cg303C.violet, 'end', '700'))
  p.push(cg303Halo(X03(OX, u, bx) + 10, Y03(OY, u, by) + 20, 'B', 12, cg303C.violet, 'start', '700'))
  p.push(cg303Rect(90, 468, 580, 34, cg303C.panel, 0.75, cg303C.amber, 1.8))
  p.push(cg303Txt(380, 490, '119x² − 34xy − 17y² = 0 = 17(7x² − 2xy − y²) — the pair through O, A and B', 12, cg303C.ink, 'middle', '700'))
  return cg303Svg(760, 520, title, desc, p)
}
/* BODY F4 — the perpendicular condition: circle x²+y²=25, line x+y=5,
 * rays = the axes, right angle at O. u = 40, centre (380, 260). */
const cg303F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 40
  p.push(cg303Txt(380, 20, 'WHEN A CHORD SUBTENDS A RIGHT ANGLE AT THE CENTRE', 13, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 520, -6, 6, -6, 6)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${5 * u}" fill="none" stroke="${cg303C.blue}" stroke-width="3"/>`)
  p.push(cg303Halo(OX + 5 * u - 6, OY - 12, 'r = 5', 11.5, cg303C.blue, 'end', '700'))
  p.push(cg303Line(X03(OX, u, -1.2), Y03(OY, u, 6.2), X03(OX, u, 6.2), Y03(OY, u, -1.2), cg303C.green, 3))
  p.push(cg303Halo(X03(OX, u, 6.2) - 8, Y03(OY, u, -1.2) + 22, 'x + y = 5', 11.5, cg303C.green, 'end', '700'))
  p.push(cg303Line(OX, OY, X03(OX, u, 5), OY, cg303C.amber, 2.8))
  p.push(cg303Line(OX, OY, OX, Y03(OY, u, 5), cg303C.amber, 2.8))
  p.push(cg303Dot(X03(OX, u, 5), OY, cg303C.violet, 6))
  p.push(cg303Dot(OX, Y03(OY, u, 5), cg303C.violet, 6))
  p.push(cg303Halo(X03(OX, u, 5) + 4, OY + 22, '(5, 0)', 11, cg303C.violet, 'start', '700'))
  p.push(cg303Halo(OX + 10, Y03(OY, u, 5) - 8, '(0, 5)', 11, cg303C.violet, 'start', '700'))
  const s = 14
  p.push(`<path d="M ${OX + s} ${OY} L ${OX + s} ${OY - s} L ${OX} ${OY - s}" fill="none" stroke="${cg303C.red}" stroke-width="2"/>`)
  p.push(cg303Halo(OX + 92, OY - 66, 'r²(l²+m²) = 2n² ⇒ rays ⊥', 11.5, cg303C.red, 'start', '700'))
  p.push(cg303Rect(120, 470, 520, 34, cg303C.panel, 0.75, cg303C.amber, 1.8))
  p.push(cg303Txt(380, 492, 'here l = m = 1, n = −5: 25·2 = 2·25 — the axes pair is exactly perpendicular', 12, cg303C.ink, 'middle', '700'))
  return cg303Svg(760, 520, title, desc, p)
}

/* BODY F5 — the miss case, the corrected E1: circle 5x²+5y²+10x+10y−8=0,
 * centre (−1, −1), r = 3√10/5 ≈ 1.897; line x+y=2 misses it entirely;
 * the homogenized pair 8x²+6xy+8y²=0 has h²−ab = −55/4 < 0. u = 70. */
const cg303F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 70
  p.push(cg303Txt(380, 20, 'THE MISS CASE, TAUGHT HONESTLY', 13, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 460, -4, 4, -3, 3)
  p.push(`<circle cx="${X03(OX, u, -1)}" cy="${Y03(OY, u, -1)}" r="${(3 * Math.sqrt(10) / 5) * u}" fill="${cg303C.panel}" fill-opacity="0.5" stroke="${cg303C.violet}" stroke-width="3"/>`)
  p.push(cg303Halo(X03(OX, u, -1), Y03(OY, u, -1) + 4, 'centre (−1, −1)', 10.5, cg303C.violet, 'middle', '700'))
  p.push(cg303Line(X03(OX, u, -0.6), Y03(OY, u, 2.6), X03(OX, u, 3.4), Y03(OY, u, -1.4), cg303C.blue, 3))
  p.push(cg303Halo(X03(OX, u, 3.4) - 8, Y03(OY, u, -1.4) + 22, 'x + y = 2', 11.5, cg303C.blue, 'end', '700'))
  // the perpendicular gap from centre to line: 2√2 ≈ 2.828 units
  p.push(cg303Line(X03(OX, u, -1), Y03(OY, u, -1), X03(OX, u, 0.414), Y03(OY, u, 1.586), cg303C.amber, 2.4, '5 4'))
  p.push(cg303Halo(X03(OX, u, 0.5), Y03(OY, u, 1.0) - 6, 'gap 2√2 > r ≈ 1.897', 11, cg303C.amber, 'start', '700'))
  p.push(cg303Rect(60, 398, 640, 40, cg303C.panel, 0.75, cg303C.red, 1.8))
  p.push(cg303Txt(380, 414, 'homogenized pair 8x² + 6xy + 8y² = 0: h² − ab = 9 − 64 < 0 ⇒ NOT a real pair', 11.5, cg303C.red, 'middle', '700'))
  p.push(cg303Txt(380, 432, 'no real chord exists — the line never meets the curve, and honesty demands we say so', 11, cg303C.mid, 'middle'))
  return cg303Svg(760, 460, title, desc, p)
}

/* BODY F6 — the chapter synthesis map. */
const cg303F6 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg303Txt(380, 24, 'THE SECOND-DEGREE TOOLKIT — AND WHAT INHERITS IT', 13, cg303C.ink, 'middle', '700'))
  const cards: Array<[number, number, string, string]> = [
    [40, 70, '3.1 THE PAIR CONDITION', 'when one equation IS two lines'],
    [40, 200, '3.2 THE BISECTORS', 'the pair\'s mirror pair'],
    [40, 330, '3.3 HOMOGENIZATION', 'a line\'s chord pair through O'],
  ]
  cards.forEach(([cx, cy, head, sub]) => {
    p.push(cg303Rect(cx, cy, 300, 84, cg303C.panel, 0.6, cg303C.green, 2.2))
    p.push(cg303Txt(cx + 150, cy + 34, head, 12.5, cg303C.green, 'middle', '700'))
    p.push(cg303Txt(cx + 150, cy + 60, sub, 11, cg303C.mid, 'middle'))
    p.push(cg303Arrow(cx + 300, cy + 42, 470, 225, cg303C.amber, 2.6))
  })
  p.push(cg303Rect(470, 178, 240, 96, cg303C.panel, 0.75, cg303C.amber, 2.6))
  p.push(cg303Txt(590, 216, 'THE SECOND-DEGREE', 12.5, cg303C.amber, 'middle', '700'))
  p.push(cg303Txt(590, 240, 'TOOLKIT', 12.5, cg303C.amber, 'middle', '700'))
  p.push(cg303Arrow(590, 274, 590, 330, cg303C.ink, 2.6))
  p.push(cg303Rect(440, 334, 300, 70, cg303C.panel, 0.6, cg303C.blue, 2.2))
  p.push(cg303Txt(590, 364, 'ch.4 THE CIRCLE', 12.5, cg303C.blue, 'middle', '700'))
  p.push(cg303Txt(590, 388, 'inherits the whole toolkit', 11, cg303C.mid, 'middle'))
  return cg303Svg(760, 470, title, desc, p)
}

/* SOLUTION S1 — E2: circle x²+y²=2, line y=x+1, pair x²−4xy+y²=0 at 60°. */
const cg303S1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 240, u = 90
  p.push(cg303Txt(380, 20, 'E2: THE 60° PAIR ON ITS CIRCLE', 13, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 500, -3, 3, -3, 3)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${Math.sqrt(2) * u}" fill="none" stroke="${cg303C.blue}" stroke-width="3"/>`)
  p.push(cg303Line(X03(OX, u, -1.4), Y03(OY, u, -0.4), X03(OX, u, 1.6), Y03(OY, u, 2.6), cg303C.green, 3))
  p.push(cg303Halo(X03(OX, u, 1.6) - 6, Y03(OY, u, 2.6) - 10, 'y = x + 1', 11.5, cg303C.green, 'end', '700'))
  const x1 = (-1 + Math.sqrt(3)) / 2, y1 = x1 + 1
  const x2 = (-1 - Math.sqrt(3)) / 2, y2 = x2 + 1
  p.push(cg303Dot(X03(OX, u, x1), Y03(OY, u, y1), cg303C.violet, 6))
  p.push(cg303Dot(X03(OX, u, x2), Y03(OY, u, y2), cg303C.violet, 6))
  p.push(cg303Line(OX, OY, X03(OX, u, x1), Y03(OY, u, y1), cg303C.amber, 2.6, '7 5'))
  p.push(cg303Line(OX, OY, X03(OX, u, x2), Y03(OY, u, y2), cg303C.amber, 2.6, '7 5'))
  const a1 = Math.atan2(-(y1 * u), x1 * u), a2 = Math.atan2(-(y2 * u), x2 * u)
  const r = 58
  p.push(`<path d="M ${(OX + r * Math.cos(a1)).toFixed(1)} ${(OY + r * Math.sin(a1)).toFixed(1)} A ${r} ${r} 0 0 1 ${(OX + r * Math.cos(a2)).toFixed(1)} ${(OY + r * Math.sin(a2)).toFixed(1)}" fill="none" stroke="${cg303C.red}" stroke-width="2.2"/>`)
  p.push(cg303Halo(OX + 66, OY + 6, 'θ = 60°', 11.5, cg303C.red, 'start', '700'))
  p.push(cg303Rect(130, 442, 500, 40, cg303C.panel, 0.75, cg303C.amber, 1.8))
  p.push(cg303Txt(380, 458, 'homogenized pair x² − 4xy + y² = 0: tan θ = 2√3/2 = √3 ⇒ θ = 60°', 11.5, cg303C.ink, 'middle', '700'))
  p.push(cg303Txt(380, 476, 'its bisectors x² − y² = 0 are the 45° diagonals', 11, cg303C.mid, 'middle'))
  return cg303Svg(760, 500, title, desc, p)
}

/* SOLUTION S2 — E4: rays y=3x and y=6x cross-cut by y=6; triangle
 * O(0,0), (1,6), (2,6); area 3. u = 34, origin (140, 300). */
const cg303S2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 140, OY = 300, u = 34
  p.push(cg303Txt(380, 20, 'E4: A PAIR OF RAYS, A CROSS-CUT, AND THE AREA THEY FENCE', 12.5, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 470, -3, 17, -2, 9)
  cg303Ray(p, OX, OY, u, 3, cg303C.green, 3, '', -1, 16)
  cg303Ray(p, OX, OY, u, 6, cg303C.blue, 3, '', -0.6, 10)
  p.push(cg303Halo(X03(OX, u, 16) - 6, Y03(OY, u, 48) + 24, 'y = 3x (slope 3)', 11.5, cg303C.green, 'end', '700'))
  p.push(cg303Halo(X03(OX, u, 10) - 6, Y03(OY, u, 60) - 10, 'y = 6x (slope 6)', 11.5, cg303C.blue, 'end', '700'))
  p.push(cg303Line(X03(OX, u, -0.5), Y03(OY, u, 6), X03(OX, u, 16.5), Y03(OY, u, 6), cg303C.amber, 3))
  p.push(cg303Halo(X03(OX, u, 16.5) - 6, Y03(OY, u, 6) - 10, 'y = 6', 11.5, cg303C.amber, 'end', '700'))
  p.push(cg303Poly([[OX, OY], [X03(OX, u, 1), Y03(OY, u, 6)], [X03(OX, u, 2), Y03(OY, u, 6)]], cg303C.panel, 0.7, cg303C.violet, 2.4))
  p.push(cg303Dot(X03(OX, u, 1), Y03(OY, u, 6), cg303C.violet, 5.5))
  p.push(cg303Dot(X03(OX, u, 2), Y03(OY, u, 6), cg303C.violet, 5.5))
  p.push(cg303Halo(X03(OX, u, 1) - 8, Y03(OY, u, 6) - 10, '(1, 6)', 11, cg303C.violet, 'end', '700'))
  p.push(cg303Halo(X03(OX, u, 2) + 8, Y03(OY, u, 6) - 10, '(2, 6)', 11, cg303C.violet, 'start', '700'))
  p.push(cg303Rect(120, 402, 520, 34, cg303C.panel, 0.75, cg303C.amber, 1.8))
  p.push(cg303Txt(380, 424, 'the y=6 cross-cut fences a triangle with base 1 and height 6: area = 3', 12, cg303C.ink, 'middle', '700'))
  return cg303Svg(760, 470, title, desc, p)
}

export const lessonCg303: Lesson = {
  id: 'cg-homogenization-curves-through-origin',
  number: '3.3',
  title: 'Homogenization: Curves through the Origin',
  concepts: ['homogenization of a curve by a line', 'the chord-pair through the origin', 'angle of the homogenized pair', 'perpendicular chord condition for a circle', 'the miss case and the trichotomy', 'chapter synthesis: the second-degree toolkit'],
  objectives: [
    'Read any cutting line lx + my + n = 0 as the substitution machine 1 = −(lx+my)/n, explain why the line must miss the origin for the machine to run, and justify why multiplying only the linear and constant parts of the curve by this 1 produces exactly the joint equation of the two origin-directed rays OA and OB',
    'Homogenize a general curve ax² + 2hxy + by² + 2gx + 2fy + c = 0 against a cutting line into the homogeneous second-degree pair of Equation (3.22), and certify every homogenization on explicit chord endpoints, as in the witness 119x² − 34xy − 17y² = 0 and the parabola witness y² − 4x² − 4xy = 0',
    'Compute the angle between OA and OB from the homogenized pair’s own coefficients through tan θ = 2√(h²−ab)/|a+b|, landing the witnesses 2√2/3, 3 and 2√8/3, and refuse the classic error of reading a, h, b from the curve’s quadratic part instead',
    'Test perpendicularity of the chord-rays from a + b of the homogenized equation, derive the origin-centred circle condition r²(l² + m²) = 2n², verify it on 25·2 = 2·25, and invert it to design lines such as x + y = ±3 on x² + y² = 9 whose chords subtend right angles at the origin',
    'Read the sign of h² − ab as the full trichotomy — two real rays, one doubled ray (tangency), no real pair (the miss) — prove the miss case independently by substitution as in 10(x − 1)² + 22 > 0, and report imaginary pairs honestly instead of forcing real lines',
    'Close the chapter by assembling the 3.1 pair condition, the 3.2 bisector machine and the 3.3 homogenization into one second-degree toolkit, and trace how the conic chapters — beginning with ch. 4, The Circle — spend that toolkit at every turn',
  ],
  prerequisites: ['cg-one-equation-two-lines', 'cg-angle-bisectors-of-a-pair', 'cg-rotation-of-axes-and-the-invariants'],
  sources: ['cg-ch03-cengage-m3-03', 'cg-ch03-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — closing the chapter's arc              */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Two lessons ago this chapter learned to read ONE second-degree equation as TWO lines: lesson 3.1, One Equation, Two Lines, built the joint equation, certified the condition $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$, split pairs into their components and located their intersection. Last lesson, 3.2, Angle Bisectors of a Pair, turned the pair around and asked what measures it: the angle formula $\\tan\\theta = 2\\sqrt{h^2-ab}/|a+b|$ and the bisector construction that splits any pair into its two equal-angle seats. Through both lessons the pair of lines SAT STILL and we inspected it. This final lesson of the chapter reverses the direction of manufacture: the pair is no longer given, it is PRODUCED — manufactured out of two entirely different objects, a curve and a line that cuts it.',
    },
    {
      kind: 'para',
      text: 'The manufacture has a name — homogenization — and a slogan: make every term the same degree. A curve such as $x^2 + 2xy + 3y^2 + 4x + 8y - 11 = 0$ mixes degrees two, one and zero, and that mixture is precisely why it is not a pair of lines through the origin. The cutting line hands us the cure: on the line, a certain fraction of $x$ and $y$ equals 1, so every lower-degree term can be multiplied up to degree two without changing the equation’s truth anywhere on the line. The result is a homogeneous second-degree equation — and lesson 3.1 proved that such an equation is always a pair of lines through the origin. Which lines? The two rays from the origin through the chord’s endpoints. That is the whole lesson in one breath: a chord of a curve, viewed from the origin, IS a pair of lines, and homogenization is the algebra that names the pair.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE CHORD AND ITS TWO RAYS                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chord and Its Two Rays: the OA–OB Object' },
    {
      kind: 'para',
      text: 'Fix the vocabulary first, because every sentence of this lesson leans on it. A chord is the segment joining the two points where a line cuts a curve; here the line will be an ordinary first-degree equation $lx + my + n = 0$ and the curve will be a second-degree equation, so the chord has endpoints A and B — two points, each satisfying BOTH equations at once. A ray is half a line: the set of points reached by starting at the origin O and travelling in one fixed direction without end. The object of this lesson is the PAIR of rays $OA$ and $OB$ — the two half-lines that start at the origin and pass through the chord’s endpoints. Note what has happened to the geometry: the chord lives on the cutting line and belongs to the curve; the rays live at the origin and belong to the pencil of lines through O. The same two points A and B witness both objects, but the objects themselves are different citizens of the plane, and only the second one is a pair of lines of the kind chapter 3 has been studying all along.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The chord-pair object (the rays OA and OB)',
      text: 'Let a curve $S(x, y) = 0$ and a line $L: lx + my + n = 0$ meet at the two points A and B (the endpoints of the chord AB). The pair of origin-directed lines $OA$ and $OB$ — the two rays from the origin through A and through B — is called the chord-pair of the cut. Its joint equation is a homogeneous second-degree equation $ax^2 + 2hxy + by^2 = 0$ whose two lines pass through O and through A and B respectively; a point P lies on the chord-pair exactly when the ray OP is the ray OA or the ray OB.',
    },
    {
      kind: 'para',
      text: 'Why should a chord-pair deserve a whole lesson? Because it answers questions that neither the curve nor the line can answer alone. What angle does the cut make at the origin? Are the two rays perpendicular — does the chord subtend a right angle at O? Through which directions does the origin “see” the curve along this line? None of these is a question about the chord as a segment; each is a question about the two DIRECTIONS from O to A and from O to B, and direction from the origin is exactly what a homogeneous equation $ax^2 + 2hxy + by^2 = 0$ encodes: its two lines have slopes that depend only on the ratio $y : x$, never on distance. The chord-pair is therefore the natural algebraic shelf on which such questions sit, and the entire technique of this lesson is the recipe for baking that shelf.',
    },
    {
      kind: 'figure',
      caption: 'The object this lesson studies, drawn once and for all: a curve, a cutting line, the two meeting points A and B, and the two origin-directed rays OA and OB. The chord AB belongs to the curve-and-line couple; the rays belong to the origin. Homogenization produces the joint equation of those two rays without ever computing A and B — the chapter’s third machine, and the one the conic chapters will run hardest.',
      svg: cg303F1(
        'The chord AB cut from a curve by a line, and the two origin-directed rays OA and OB that the homogenized pair names',
        'A coordinate frame with a curve, a straight cutting line meeting it at the two violet points A and B, and the two green rays drawn from the origin O through A and through B. The angle between the rays is marked at O, and a badge states that the joint equation of the two rays is a homogeneous second-degree equation built from the curve and the line together.',
      ),
    },
    {
      kind: 'para',
      text: 'One recap from lesson 3.1 keeps this section honest. A homogeneous second-degree equation $ax^2 + 2hxy + by^2 = 0$ — every term of total degree two, no $x$, no $y$, no constant — always represents two lines through the origin, real and distinct when $h^2 > ab$, coincident when $h^2 = ab$, and a pair of complex lines when $h^2 < ab$. Lesson 3.1 proved this by dividing by $x^2$ and reading the equation as a quadratic in the slope $m = y/x$: the roots $\\frac{-h \\pm \\sqrt{h^2-ab}}{b}$ are the two slopes. That fact is the entire reason homogenization works as a MANUFACTURING PROCESS: if we can convert the curve-and-line couple into a homogeneous second-degree equation, the pair of lines through the origin comes out automatically, slopes and all, with the 3.1 and 3.2 machinery ready to measure it. The sign of $h^2 - ab$ will even tell us, before we factor anything, whether the cut exists at all — the seed of the miss case at the end of the lesson.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE HOMOGENIZATION MACHINE                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Homogenization Machine' },
    {
      kind: 'para',
      text: 'Now the manufacture itself. Write the curve with its terms sorted by degree: a quadratic part $ax^2 + 2hxy + by^2$ (degree two), a linear part $2gx + 2fy$ (degree one), and a constant $c$ (degree zero). The mixture of degrees is the only obstacle between this equation and a pair of lines through the origin — and the cutting line removes it, because on the line the linear expression $lx + my$ never vanishes (it equals $-n$, a nonzero constant), so the line supplies a fraction that equals exactly 1 at every one of its points. Multiply the linear part of the curve by that fraction once, multiply the constant by the fraction squared, and every term in sight has become degree two. Nothing has been ADDED and nothing has been removed: at every point of the cutting line the fraction equals 1, so each multiplication has multiplied by 1 and the curve’s equation reads exactly as before — only dressed in degree-two clothing.',
    },
    {
      kind: 'equation',
      latex: 'L:\\; lx + my + n = 0, \\; n \\neq 0 \\;\\Longrightarrow\\; 1 = -\\frac{lx+my}{n} \\qquad \\text{at every point of } L \\tag{3.21}',
      note: 'The substitution rule: on the cutting line, the fraction −(lx+my)/n is the number 1, so any term may be multiplied by it (or by its square) without changing the equation’s truth on the line. Engine witness: for x + y = 5 the fraction is (x+y)/5, and at the point (5, 0) it reads 5/5 = 1.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Homogenization',
      text: 'A curve $S \\equiv ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ is said to be homogenized by the line $lx + my + n = 0$ ($n \\neq 0$) when its linear part is multiplied by $1 = -\\frac{lx+my}{n}$ and its constant by $1^2 = \\left(-\\frac{lx+my}{n}\\right)^2$, leaving the quadratic part untouched: $ax^2 + 2hxy + by^2 - \\frac{2(gx+fy)(lx+my)}{n} + \\frac{c(lx+my)^2}{n^2} = 0$. The resulting homogeneous second-degree equation is said to represent the chord-pair: the two lines through the origin directed at the curve–line meeting points A and B.',
    },
    {
      kind: 'derivation',
      title: 'Why the substitution produces exactly the chord-pair',
      statement: 'Claim: the homogenized equation S_h agrees with the curve S at every point of the cutting line L, is homogeneous of degree two, and therefore represents precisely the two rays OA and OB — no other lines, and no other points of those rays.',
      steps: [
        {
          label: 'Agreement on the line',
          explanation: 'At any point P of L, the fraction −(lx+my)/n equals 1 by Equation (3.21). So S_h(P) = quadratic part + linear part × 1 + constant × 1² = S(P). In particular, at the chord endpoints A and B, which lie on both the curve and the line, S_h = S = 0: A and B satisfy the homogenized equation.',
          formula: 'S_h\\big|_L \\equiv S\\big|_L, \\qquad S_h(A) = S_h(B) = 0',
        },
        {
          label: 'Homogeneity forces lines through O',
          explanation: 'Every term of S_h now has total degree two, so S_h(tx, ty) = t² S_h(x, y): if a point satisfies the equation, every point of the FULL line through O and that point does too. A homogeneous second-degree equation therefore has no geometry except lines through the origin — by lesson 3.1 it is a pair of such lines (real, coincident or complex according as h² − ab is positive, zero or negative).',
          formula: 'S_h(tx, ty) = t^2\\, S_h(x, y) \\;\\Longrightarrow\\; S_h = 0 \\text{ is a pair of lines through } O',
        },
        {
          label: 'Count the meetings with L',
          explanation: 'Each of the pair’s two lines passes through O; the cutting line L does not pass through O (n ≠ 0), so each line of the pair meets L in exactly one point. One of those points must be A (the line of the pair through A crosses L only at A, since S_h vanishes at A) and the other must be B. Two lines, two meetings, both accounted for.',
          formula: '\\text{line of pair} \\cap L = \\{A\\} \\text{ or } \\{B\\}',
        },
        {
          label: 'Conclude the identification',
          explanation: 'The homogenized equation is a pair of lines through O that passes through A and through B — that is exactly the pair OA, OB. Conversely the pair OA, OB is a homogeneous second-degree equation vanishing at A and B, so it must be the homogenized equation (both are multiples of the same two linear factors). The manufacture is exact, not approximate.',
          formula: 'S_h(x, y) = 0 \\;\\Longleftrightarrow\\; \\text{the joint equation of } OA \\text{ and } OB',
        },
      ],
      result: 'The homogenized equation (3.22) is the joint equation of the two rays from the origin through the chord’s endpoints — and its coefficients a, h, b inherit every machine of lessons 3.1 and 3.2: splitting, slopes, intersection, angle, bisectors.',
    },
    {
      kind: 'equation',
      latex: 'ax^2 + 2hxy + by^2 - \\frac{2(gx+fy)(lx+my)}{n} + \\frac{c(lx+my)^2}{n^2} = 0 \\tag{3.22}',
      note: 'The homogenized pair: the joint equation of OA and OB. The quadratic part survives untouched; only the linear part (×1) and the constant (×1²) feel the substitution. Engine witness: x² + y² = 4 homogenized by x + y = 2 gives x² + y² − (x+y)² = −2xy = 0, the axes.',
    },
    {
      kind: 'para',
      text: 'Read the machine once more, slowly, because two habits from earlier lessons must be suppressed here. First: the quadratic part $ax^2 + 2hxy + by^2$ of the curve is NEVER touched — no multiplication, no substitution, no simplification; only the linear part $2gx + 2fy$ absorbs one factor of 1 and the constant $c$ absorbs two. Second: the result is not the curve, not the line, and not the chord — it is the pair of rays at the origin, a genuinely new object manufactured from the couple. A student who mixes up “the homogenized equation equals the curve on the line” with “the homogenized equation IS the curve” will next expect its graph to be the curve’s graph, and the graph of a homogeneous quadratic is never a curve in the usual sense at all — it is two straight strokes through the origin. Equation (3.22) is a machine output, and the machine’s label says so.',
    },
    {
      kind: 'figure',
      caption: 'The substitution machine as a three-stage card: write the line as 1 = −(lx+my)/n, multiply the curve’s linear part by 1 and its constant by 1², and collect the homogeneous second-degree result. The quadratic part passes through untouched — only the linear and constant terms feel the substitution. The badge carries the warning that pays marks: the machine needs a line that misses the origin.',
      svg: cg303F2(
        'The substitution machine: write the line as 1 = −(lx+my)/n and replace every linear and constant term',
        'A three-stage card reading left to right: stage one writes the cutting line as 1 = −(lx+my)/n; stage two multiplies the curve’s linear part by 1 and its constant by 1²; stage three collects the result into the homogeneous second-degree pair. Arrows join the stages, and a badge warns that the quadratic part is never touched.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the machine on a tiny circle, x² + y² = 4 cut by x + y = 2',
      steps: [
        'The curve has quadratic part $x^2 + y^2$, no linear part, constant $-4$. The line: $x + y = 2$ gives $1 = \\dfrac{x+y}{2}$.',
        'Homogenize the constant: $-4 \\cdot 1^2 = -4\\left(\\dfrac{x+y}{2}\\right)^2 = -(x+y)^2$.',
        'Collect: $x^2 + y^2 - (x+y)^2 = x^2 + y^2 - x^2 - 2xy - y^2 = -2xy = 0$ — the pair $xy = 0$, the coordinate axes.',
        'Check the chord without the machine: $x + y = 2$ with $x^2 + y^2 = 4$ gives $x^2 + (2-x)^2 = 4$, i.e. $2x^2 - 4x = 0$, so $x = 0$ or $x = 2$ — the points $(2, 0)$ and $(0, 2)$.',
        'The rays through $(2, 0)$ and $(0, 2)$ are the x-axis and the y-axis exactly — the machine named them without ever solving for the points.',
      ],
      answer: 'x² + y² − (x+y)² = −2xy = 0: the chord-pair is xy = 0, the axes, verified on the chord endpoints (2, 0) and (0, 2).',
    },
    {
      kind: 'example',
      title: 'Illustration 2 (pinned W1) — y = 3x + 2 cutting x² + 2xy + 3y² + 4x + 8y − 11 = 0',
      steps: [
        'Write the line in the 1 = form: $y - 3x = 2$, so $1 = \\dfrac{y - 3x}{2}$.',
        'Sort the curve: quadratic part $x^2 + 2xy + 3y^2$ (untouched), linear part $4x + 8y$ (×1), constant $-11$ (×1²).',
        'Linear part under the substitution: $(4x + 8y)\\cdot\\dfrac{y-3x}{2} = (2x + 4y)(y - 3x) = 2xy - 6x^2 + 4y^2 - 12xy = -6x^2 - 10xy + 4y^2$.',
        'Constant under the substitution: $-11\\left(\\dfrac{y-3x}{2}\\right)^2 = -\\dfrac{11}{4}(9x^2 - 6xy + y^2) = -\\dfrac{99}{4}x^2 + \\dfrac{66}{4}xy - \\dfrac{11}{4}y^2$.',
        'Add the quadratic part: $x^2 + 2xy + 3y^2 - 6x^2 - 10xy + 4y^2 - \\dfrac{99}{4}x^2 + \\dfrac{66}{4}xy - \\dfrac{11}{4}y^2 = -\\dfrac{119}{4}x^2 + \\dfrac{34}{4}xy + \\dfrac{17}{4}y^2 = 0$.',
        'Clear the common factor $-\\tfrac{1}{4}$: the pair is $119x^2 - 34xy - 17y^2 = 0 = 17\\,(7x^2 - 2xy - y^2)$. The quadratic $7x^2 - 2xy - y^2$ does not split over the rationals, so the ray slopes come from the census: divide by $x^2$ to read $m^2 + 2m - 7 = 0$, giving $m = \\dfrac{-2 \\pm \\sqrt{32}}{2} = -1 \\pm 2\\sqrt{2}$.',
        'Verify at the true chord endpoints: substituting $y = 3x + 2$ into the curve gives $34x^2 + 68x + 17 = 0$, i.e. $x = -1 \\pm \\dfrac{\\sqrt{2}}{2}$ — the points $\\left(-1 + \\tfrac{\\sqrt{2}}{2},\\; -1 + \\tfrac{3\\sqrt{2}}{2}\\right) \\approx (-0.2929, 1.1213)$ and $\\left(-1 - \\tfrac{\\sqrt{2}}{2},\\; -1 - \\tfrac{3\\sqrt{2}}{2}\\right) \\approx (-1.7071, -3.1213)$. On the line, the pair reduces to $7x^2 - 2xy - y^2 = -4(2x^2 + 4x + 1)$, and each endpoint abscissa is exactly a root of $2x^2 + 4x + 1 = 0$ — so both points satisfy the pair, machine-exact.',
        'Scaling honesty: multiplying an equation by a nonzero constant never changes its zero set, so $119x^2 - 34xy - 17y^2 = 0$ and $7x^2 - 2xy - y^2 = 0$ are the same pair — the factor 17 is baggage, kept or dropped at will.',
      ],
      answer: 'The chord-pair is 119x² − 34xy − 17y² = 0 = 17(7x² − 2xy − y²), with ray slopes −1 ± 2√2; verified exactly at the chord endpoints (−1 ± √2⁄2, −1 ± 3√2⁄2).',
    },
    {
      kind: 'para',
      text: 'Illustration 2 repays a second reading, because it exhibits every habit a careful candidate should form. The 1 = form came first, before any algebra; the quadratic part was never touched; the multiplications were written out in full rather than jumped; the arithmetic was cross-checked against the actual chord endpoints, obtained by an independent substitution. And one small moral hides in the factor 17: equations are representatives of geometry, and any nonzero multiple of a pair’s equation IS the pair’s equation, so the examiner who writes $7x^2 - 2xy - y^2 = 0$ and the one who writes $119x^2 - 34xy - 17y^2 = 0$ have said the same thing. What is NOT negotiable is the degree: the final equation must be homogeneous of degree two, or it is not a pair of lines through the origin at all. The angle between these two rays waits for the next section’s formula — but one glance at the slopes $-1 + 2\\sqrt{2} \\approx 1.83$ and $-1 - 2\\sqrt{2} \\approx -3.83$ already promises a sizeable opening between them.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The machine needs a line that misses the origin',
      text: 'The 1 = form demands n ≠ 0: a line through the origin, lx + my = 0, offers no fraction equal to 1 on its points (the numerator vanishes identically), and homogenization is impossible as posed. This is not an oversight but a truth about the geometry: if the cutting line passes through O, then one “endpoint” of the chord is O itself, the ray OA degenerates to a point, and there is no honest pair of rays to name. When a posed problem hides this case, the correct response is to solve the curve–line system directly — often O is a tangency or the chord shrinks to O. Forgetting to check n ≠ 0 before dividing is the classic lost mark; the check costs five seconds.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE ANGLE OF THE HOMOGENIZED PAIR                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Angle of the Homogenized Pair' },
    {
      kind: 'para',
      text: 'The chord-pair is now a legitimate citizen of chapter 3 — a pair of lines through the origin with coefficients a, h, b — so every machine of lessons 3.1 and 3.2 attaches to it without modification. The most requested measurement in the examination hall is the angle between the two rays: at what angle does the origin see the chord? Lesson 3.2 already built the tool: for a pair $ax^2 + 2hxy + by^2 = 0$ the angle θ between its lines satisfies $\\tan\\theta = 2\\sqrt{h^2-ab}/|a+b|$. The only discipline this lesson adds is which equation the coefficients come from: the HOMOGENIZED pair, not the curve’s own quadratic part. The curve $x^2 + 2xy + 3y^2 + 4x + 8y - 11 = 0$ of Illustration 2 has quadratic coefficients a = 1, h = 1, b = 3 — but those numbers describe the curve’s quadratic portion, not the rays OA, OB; the rays belong to $119x^2 - 34xy - 17y^2 = 0$, and it is 119, −17, −17 (or the reduced 7, −1, −1) that the angle formula consumes.',
    },
    {
      kind: 'equation',
      latex: '\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{\\left|a + b\\right|} \\qquad \\text{(a, h, b of the HOMOGENIZED pair (3.22))} \\tag{3.23}',
      note: 'The angle between the rays OA and OB, measured from the homogenized coefficients. Engine witnesses: W1’s pair 7x² − 2xy − y² gives 2√8/6 = 2√2/3 ≈ 0.9428090, θ ≈ 43.31°; W4’s pair y² − 4x² − 4xy gives 2√8/3 ≈ 1.8856181, θ ≈ 62.06°.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Angle of the chord-pair',
      text: 'If a curve cut by a line yields the homogenized pair $ax^2 + 2hxy + by^2 = 0$, the angle θ between the rays OA and OB is given by $\\tan\\theta = \\frac{2\\sqrt{h^2-ab}}{|a+b|}$, real and distinct rays requiring $h^2 > ab$. The formula is the lesson 3.2 machine unchanged — what changes is the object supplying a, h, b: always the homogenized equation, never the original curve.',
    },
    {
      kind: 'figure',
      caption: 'The angle θ between the rays is read from the homogenized pair’s own coefficients — a, h, b of the new equation, never of the curve’s quadratic part. The formula is the 3.2 machine transplanted: tan θ = 2√(h²−ab)/|a+b|. Worked below on the parabola y² = 4x cut by x + y = 1, where it delivers tan θ = 2√8/3.',
      svg: cg303F3(
        'The angle θ between the rays OA and OB, read from the homogenized coefficients a, h, b',
        'A coordinate frame with the two rays OA and OB rising from the origin at different steepnesses, the angle θ marked between them, and a badge restating tan θ = 2√(h²−ab)/|a+b| with h² − ab and |a + b| taken from the homogenized pair, not from the curve’s own quadratic part.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 (pinned W4) — the parabola y² = 4x cut by the line x + y = 1',
      steps: [
        'The 1 = form: $x + y = 1$ is already a unit fraction: $1 = x + y$.',
        'The parabola: quadratic part $y^2$ (untouched), linear part $-4x$ (×1), no constant.',
        'Homogenize: $y^2 - 4x(x + y) = y^2 - 4x^2 - 4xy = 0$ — the pair, with $a = -4$, $h = -2$, $b = 1$.',
        'Angle: $h^2 - ab = 4 - (-4)(1) = 8$, $|a + b| = |-4 + 1| = 3$, so $\\tan\\theta = \\dfrac{2\\sqrt{8}}{3} \\approx 1.8856181$ — the rays open at about $62.06^\\circ$.',
        'Why the substitution is lawful here: at every point of $x + y = 1$ the factor $(x + y)$ equals 1, so $y^2 - 4x(x+y) \\equiv y^2 - 4x$ on the line — the homogenized equation agrees with the parabola exactly on the chord.',
        'Chord endpoints, for the honesty check: substituting $y = 1 - x$ into $y^2 = 4x$ gives $x^2 - 6x + 1 = 0$, so $x = 3 \\pm 2\\sqrt{2}$ — abscissae $\\approx 0.1716$ and $5.8284$, ordinates $2\\sqrt{2} - 2 \\approx 0.8284$ and $-2 - 2\\sqrt{2} \\approx -4.8284$. Both points satisfy $y^2 - 4x^2 - 4xy = 0$ exactly.',
        'Slope census as a second opinion: the pair as a quadratic in $m = y/x$ reads $m^2 - 4m - 4 = 0$, roots $m = 2 \\pm 2\\sqrt{2}$ — i.e. $\\approx 4.8284$ and $\\approx -0.8284$, precisely the slopes of the two endpoint rays $y/x$. The tangent of the angle between them, $\\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right| = \\frac{4\\sqrt{2}}{3} = \\frac{2\\sqrt{8}}{3}$, agrees with Equation (3.23) to the last digit.',
      ],
      answer: 'The pair is y² − 4x² − 4xy = 0 with tan θ = 2√8/3 ≈ 1.8856181 (θ ≈ 62.06°); the chord endpoints have abscissae 3 ± 2√2, and both the slope census and the coefficient formula give the same angle.',
    },
    {
      kind: 'para',
      text: 'Notice what the parabola example teaches beyond the arithmetic. The curve contributed only the single term $y^2$ to the quadratic part, yet the homogenized pair came out with three nontrivial coefficients $(-4, -2, 1)$ — the substitution FABRICATED the cross term $-4xy$ and the $x^2$ term from the linear part of the parabola. The angle between the rays is therefore not readable from the parabola alone by any shortcut; it is a property of the cut, not of the curve. Equally instructive is the size of the answer: $\\tan\\theta = 2\\sqrt{8}/3$ is not a “nice” rational, and a candidate who forces a tidy fraction has almost certainly read the coefficients from the wrong equation. When the examination offers a multiple-choice list, the wrong-equation distractors are always planted — the curve’s own quadratic part would give, here, the single slope census of $y^2 = 0$, a degenerate reading that no honest angle comes from.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Coefficients of the homogenized pair — never of the curve',
      text: 'Every measurement on the chord-pair — angle, perpendicularity, bisectors, slopes — consumes a, h, b of the HOMOGENIZED equation (3.22). The curve’s quadratic coefficients describe a different object (the curve’s second-degree part) and give different, wrong answers. In the pinned witness 7x² − 2xy − y² = 0 the angle needs a = 7, h = −1, b = −1; the source curve’s a = 1, h = 1, b = 3 would give h² − ab = −2 < 0, an imaginary verdict about a pair that is perfectly real. Wrong equation, wrong verdict — check the source of every coefficient before the formula fires.',
    },

    /* -------------------------------------------------------------- */
    /* 4. PERPENDICULAR CHORD-RAYS AND THE CIRCLE CONDITION            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Perpendicular Chord-Rays and the Circle Condition' },
    {
      kind: 'para',
      text: 'The angle formula collapses to its most famous special case when θ = 90°: perpendicular rays are the condition $a + b = 0$ — lesson 3.2’s perpendicularity law, now applied to the homogenized coefficients. In an examination this is the single most-tested sentence of the lesson, because it converts a geometric question (“does the chord subtend a right angle at the origin?”) into one linear condition on the coefficients of one equation that the candidate can WRITE DOWN without factoring anything. No slopes, no endpoints, no arctangent — just add the coefficients of $x^2$ and $y^2$ in the homogenized pair and check for zero.',
    },
    {
      kind: 'equation',
      latex: 'OA \\perp OB \\;\\Longleftrightarrow\\; a + b = 0 \\qquad \\text{(a, b of the homogenized pair (3.22))} \\tag{3.24}',
      note: 'The universal perpendicularity test for the chord-pair. Engine witness: the pair x² + 3xy = 0 has a + b = 1 ≠ 0 — the rays of Illustration 4 below meet at 71.57°, not 90°.',
    },
    {
      kind: 'derivation',
      title: 'The circle condition r²(l² + m²) = 2n²',
      statement: 'Claim: for the origin-centred circle x² + y² = r² cut by the line lx + my + n = 0 (n ≠ 0), the chord-rays OA, OB are perpendicular if and only if r²(l² + m²) = 2n².',
      steps: [
        {
          label: 'Write the 1 = form',
          explanation: 'The line gives $1 = -\\frac{lx+my}{n}$; the circle has quadratic part $x^2 + y^2$, no linear part, constant $-r^2$.',
          formula: '1 = -\\frac{lx+my}{n}',
        },
        {
          label: 'Homogenize the constant',
          explanation: 'The constant absorbs 1²: $-r^2\\left(-\\frac{lx+my}{n}\\right)^2 = -\\frac{r^2}{n^2}(lx+my)^2$. The pair is Equation (3.25) — one substitution, no other work.',
          formula: 'x^2 + y^2 - \\frac{r^2}{n^2}(lx+my)^2 = 0',
        },
        {
          label: 'Expand and collect',
          explanation: 'Expanding $(lx+my)^2 = l^2x^2 + 2lm\\,xy + m^2y^2$ and collecting: the coefficients of the pair are $a = 1 - \\frac{r^2l^2}{n^2}$, $h = -\\frac{r^2lm}{n^2}$, $b = 1 - \\frac{r^2m^2}{n^2}$.',
          formula: 'a = 1 - \\frac{r^2l^2}{n^2}, \\quad h = -\\frac{r^2lm}{n^2}, \\quad b = 1 - \\frac{r^2m^2}{n^2}',
        },
        {
          label: 'Apply the perpendicularity test',
          explanation: 'Perpendicularity is a + b = 0: that reads $2 - \\frac{r^2(l^2+m^2)}{n^2} = 0$, which is exactly $r^2(l^2+m^2) = 2n^2$ — the pinned condition, and the form in which examiners print it.',
          formula: 'a + b = 2 - \\frac{r^2(l^2+m^2)}{n^2} = 0 \\;\\Longleftrightarrow\\; r^2(l^2+m^2) = 2n^2',
        },
      ],
      result: 'For the origin-centred circle, perpendicular chord-rays ⟺ r²(l² + m²) = 2n² — Equation (3.26). The pinned witness: x + y = 5 on x² + y² = 25 gives 25·2 = 2·25, both sides 50, perpendicular confirmed before any factorization.',
    },
    {
      kind: 'equation',
      latex: 'x^2 + y^2 - \\frac{r^2}{n^2}(lx+my)^2 = 0 \\tag{3.25}',
      note: 'The homogenized pair of the origin-centred circle. Engine witness: x² + y² = 25 with x + y = 5 gives x² + y² − (x+y)² = −2xy = 0 — the axes.',
    },
    {
      kind: 'equation',
      latex: 'r^2(l^2 + m^2) = 2n^2 \\qquad \\text{(perpendicular chord-rays of } x^2 + y^2 = r^2\\text{)} \\tag{3.26}',
      note: 'The circle condition. Engine witnesses: r = 5, l = m = 1, n = −5: 25·2 = 2·25 ✓; r = 3, l = m = 1, n = −3: 9·2 = 2·9 ✓ (the chord joining (3, 0) and (0, 3)).',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Perpendicular chord-rays of a circle',
      text: 'A line $lx + my + n = 0$ cuts the circle $x^2 + y^2 = r^2$ in a chord that subtends a right angle at the origin if and only if $r^2(l^2 + m^2) = 2n^2$. The line must still actually cut the circle — distance $\\frac{|n|}{\\sqrt{l^2+m^2}} < r$ — and it must miss the origin ($n \\neq 0$); both guards are part of the sentence, and both are examined.',
    },
    {
      kind: 'figure',
      caption: 'The two perpendicularity sentences side by side: the universal test a + b = 0 on the homogenized coefficients, and the circle special case r²(l²+m²) = 2n². The right angle at O is the examination’s favourite verdict; the derivation above earns it from the homogenized pair of the origin-centred circle in three lines of algebra.',
      svg: cg303F4(
        'The perpendicularity condition of the homogenized pair, and the circle condition r²(l²+m²) = 2n²',
        'A two-panel card. The left panel marks the right angle between two perpendicular rays from the origin with the badge a + b = 0. The right panel shows the origin-centred circle x² + y² = r², the cutting line lx + my + n = 0 meeting it at A and B, the right angle at O marked, and the badge r²(l² + m²) = 2n².',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 (pinned W2) — 2x + y = 2 cutting the circle x² + y² − 2x − 2y = 0',
      steps: [
        'The circle: quadratic part $x^2 + y^2$, linear part $-2x - 2y$, no constant. The line: $2x + y = 2$ gives $1 = \\dfrac{2x+y}{2}$.',
        'Homogenize the linear part: $-(2x + 2y)\\cdot\\dfrac{2x+y}{2} = -(x + y)(2x + y) = -(2x^2 + 3xy + y^2)$.',
        'Collect with the quadratic part: $x^2 + y^2 - 2x^2 - 3xy - y^2 = -(x^2 + 3xy) = 0$ — the pair $x^2 + 3xy = 0$, i.e. $x(x + 3y) = 0$.',
        'The rays: $x = 0$ (the y-axis) and $x + 3y = 0$ (slope $-\\tfrac{1}{3}$).',
        'Chord endpoints for the honesty check: substituting $y = 2 - 2x$ into the circle gives $5x^2 - 6x = 0$, so $x = 0$ or $\\tfrac{6}{5}$ — the points $(0, 2)$ and $\\left(\\tfrac{6}{5}, -\\tfrac{2}{5}\\right)$; the first lies on $x = 0$, the second satisfies $\\tfrac{6}{5} + 3\\left(-\\tfrac{2}{5}\\right) = 0$ ✓.',
        'Angle: the vertical ray makes 90° with the x-axis and the ray of slope $-\\tfrac{1}{3}$ makes $-\\arctan\\tfrac{1}{3} \\approx -18.4349^\\circ$, so the opening between them is $90^\\circ - \\arctan(1/3) = 71.5650512^\\circ$. Equation (3.23) agrees: $a = 1$, $h = \\tfrac{3}{2}$, $b = 0$ gives $\\tan\\theta = \\frac{2 \\cdot \\tfrac{3}{2}}{1} = 3$, and $\\arctan 3 = 71.5650512^\\circ$ ✓.',
        'Perpendicularity verdict: $a + b = 1 + 0 = 1 \\neq 0$ — NOT perpendicular. Note the circle is not centred at the origin (its centre is $(1, 1)$), so the condition $r^2(l^2+m^2) = 2n^2$ does not apply here at all; the universal test $a + b = 0$ on the homogenized pair is the only lawful route, and it says no.',
      ],
      answer: 'The pair is x(x + 3y) = 0; the rays meet at 71.5650512° (tan θ = 3); a + b = 1 ≠ 0, so the chord does NOT subtend a right angle at the origin.',
    },
    {
      kind: 'example',
      title: 'Illustration 5 (pinned W3) — x + y = 5 cutting the circle x² + y² = 25',
      steps: [
        'The 1 = form: $1 = \\dfrac{x+y}{5}$; the circle has constant $-r^2 = -25$ and no linear part.',
        'Homogenize: $x^2 + y^2 - 25\\left(\\dfrac{x+y}{5}\\right)^2 = x^2 + y^2 - (x+y)^2 = -2xy = 0$ — the pair $xy = 0$, the coordinate axes.',
        'Chord endpoints: $(5, 0)$ and $(0, 5)$ — on the circle, on the line, and on the axes respectively.',
        'Condition check: $r^2(l^2 + m^2) = 25(1 + 1) = 50$ and $2n^2 = 2 \\cdot 25 = 50$ — equal, so Equation (3.26) certifies perpendicularity before any factorization.',
        'Direct verdict: the rays are the axes, perpendicular by inspection — the condition and the geometry agree, as they must.',
      ],
      answer: 'The chord-pair is xy = 0 — the axes; the condition r²(l² + m²) = 2n² reads 25·2 = 2·25, verified.',
    },
    {
      kind: 'para',
      text: 'The two circle examples form a deliberate pair of contrasts. Illustration 5 is the origin-centred case where the printed condition applies and delivers the axes — the cleanest chord-pair in the plane. Illustration 4 is the off-centre case, and its teaching point is precisely that the tidy condition does NOT apply: $x^2 + y^2 - 2x - 2y = 0$ is a circle of radius $\\sqrt{2}$ centred at $(1, 1)$, and a candidate who forces $r^2(l^2+m^2) = 2n^2$ onto it — say by pretending $r^2 = 2$ and $n = -2$ — computes $2 \\cdot 5 = 10$ against $2 \\cdot 4 = 8$, declares the chord non-perpendicular, and reaches the right verdict by an unlawful road that will fail on the next example. The homogenized pair $x^2 + 3xy = 0$ with $a + b = 1$ is the lawful verdict, and it required no knowledge of the circle’s centre at all. The universal machine (3.22) plus the universal test (3.24) never ask where the centre is; the shortcut (3.26) is a privilege of the origin-centred circle alone.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE MISS CASE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Miss Case: When No Real Pair Exists' },
    {
      kind: 'para',
      text: 'Everything so far assumed the cut exists — that the line actually meets the curve in two real points A and B. The homogenized equation, however, will be produced by the machine whether or not the meeting happens, and lesson 3.1’s classification now pays a dividend: the sign of $h^2 - ab$ in the homogenized pair decides the whole story before any factorization is attempted. If $h^2 - ab > 0$, the pair is real and distinct — two rays, a genuine chord. If $h^2 = ab$, the pair collapses to one line counted twice — the ray doubled, which happens exactly when the line TOUCHES the curve instead of cutting it, so that A = B and the two rays coincide. And if $h^2 - ab < 0$, the pair is imaginary: the quadratic has no real slopes, no real rays exist, and the honest reading is that there is no chord at all — the line passes clear of the curve. Three signs, three verdicts, one number computed from one equation: this is the trichotomy of the cut.',
    },
    {
      kind: 'equation',
      latex: 'h^2 - ab < 0 \\;\\Longleftrightarrow\\; \\text{no real pair} \\;\\Longleftrightarrow\\; \\text{the line misses the curve} \\tag{3.27}',
      note: 'The miss verdict. Engine witness: the circle x² + y² = 1 against the line x + y = 3 homogenizes to 8x² − 2xy + 8y² = 0, with h² − ab = 1 − 64 = −63 < 0 — and indeed the line’s distance 3/√2 ≈ 2.1213 exceeds the radius 1.',
    },
    {
      kind: 'equation',
      latex: 'h^2 = ab \\;\\Longleftrightarrow\\; \\text{double line} \\;\\Longleftrightarrow\\; \\text{the line is tangent to the curve} \\tag{3.28}',
      note: 'The tangent verdict. Engine witness: x² + y² = 9 against 3x + 4y = 15 homogenizes to (4x − 3y)² = 0 with h² − ab = 144 − 144 = 0 — the line’s distance 15/5 = 3 equals the radius, tangency at (9/5, 12/5).',
    },
    {
      kind: 'para',
      text: 'The tangent verdict first, because it is the pleasanter of the two degeneracies. When the cutting line only touches the curve, the “two” endpoints coincide — A = B — so the two rays OA and OB are one and the same line, and the homogenized equation must be a perfect square. The algebra confirms it: a perfect square $(px + qy)^2$ has coefficients $a = p^2$, $h = pq$, $b = q^2$, and then $h^2 - ab = p^2q^2 - p^2q^2 = 0$. Conversely, when $h^2 = ab$ the slope quadratic has a repeated root, so the pair is one line doubled. The geometry and the algebra meet in the middle, as they always do in this chapter: tangency IS the double-ray verdict, and the homogenized square hands over the tangent’s equation directly — no calculus, no discriminant of a substituted quadratic, just the machine.',
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the tangent witness: 3x + 4y = 15 against the circle x² + y² = 9',
      steps: [
        'The 1 = form: $1 = \\dfrac{3x+4y}{15}$; the circle has constant $-9$ and no linear part.',
        'Homogenize: $x^2 + y^2 - 9\\left(\\dfrac{3x+4y}{15}\\right)^2 = x^2 + y^2 - \\dfrac{(3x+4y)^2}{25} = 0$; multiply by 25: $25x^2 + 25y^2 - (3x+4y)^2 = 0$.',
        'Expand: $25x^2 + 25y^2 - 9x^2 - 24xy - 16y^2 = 16x^2 - 24xy + 9y^2 = 0$.',
        'Factor: $(4x - 3y)^2 = 0$ — a perfect square, the double line $y = \\tfrac{4}{3}x$. Here $a = 16$, $h = -12$, $b = 9$ and $h^2 - ab = 144 - 144 = 0$: the tangent verdict of Equation (3.28), certified.',
        'Confirm the tangency directly: the distance from the origin to $3x + 4y = 15$ is $\\frac{15}{5} = 3$, exactly the radius — the line touches at the foot of the perpendicular, the point $\\left(\\tfrac{9}{5}, \\tfrac{12}{5}\\right) = (1.8, 2.4)$, which satisfies $4x - 3y = 0$ ✓ and $x^2 + y^2 = 9$ ✓.',
      ],
      answer: 'The homogenized pair is (4x − 3y)² = 0 — the double ray y = 4x⁄3; tangency at (9⁄5, 12⁄5), with h² − ab = 0 and distance = radius = 3.',
    },
    {
      kind: 'para',
      text: 'The miss verdict demands more character, because it is where lazy algebra produces confident nonsense. Run the machine on a line that never meets the curve and the output is still a tidy-looking homogeneous quadratic — but its slope quadratic has no real roots, so the “pair” factors only over the complex numbers. A candidate who presses on regardless will write down two “lines” with imaginary slopes, compute an imaginary angle between them, and hand in a page of arithmetic that answers a question nobody asked. The honest response is threefold: notice the sign $h^2 - ab < 0$, declare that no real chord exists, and then CONFIRM the miss independently — most cleanly by substituting the line into the curve and watching the resulting quadratic in one variable stay strictly positive (or strictly negative), never zero. The double proof matters because it exercises two different muscles: the homogenized discriminant is a global certificate, the substitution is a pointwise one, and an examiner may ask for either.',
    },
    {
      kind: 'figure',
      caption: 'The miss case, honestly drawn: the line passes clear of the curve, no chord exists, and the homogenized equation — though it still looks like a pair — factors over the complex numbers only. The dashed rays fade because no real points A and B direct them. The algebra reports the miss through the sign of h² − ab, and the substitution check below confirms it independently.',
      svg: cg303F5(
        'The miss case: the line passes clear of the curve, the chord never exists, and the homogenized pair is imaginary',
        'A coordinate frame with a circle and a cutting line that passes by without meeting it; no chord and no points A and B. A dashed attempt at the rays fades out, and a badge records the miss verdict, the discriminant of the pair being negative: the homogenized equation has no real factorisation, honestly reporting that no real pair of rays exists.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the honest miss: x + y = 3 against the circle x² + y² = 1',
      steps: [
        'The 1 = form: $1 = \\dfrac{x+y}{3}$; homogenize the constant: $x^2 + y^2 - \\left(\\dfrac{x+y}{3}\\right)^2 = 0$, multiply by 9: $9x^2 + 9y^2 - (x+y)^2 = 0$.',
        'Expand: $9x^2 + 9y^2 - x^2 - 2xy - y^2 = 8x^2 - 2xy + 8y^2 = 0$, i.e. $2(4x^2 - xy + 4y^2) = 0$.',
        'Discriminant: $a = 8$, $h = -1$, $b = 8$ give $h^2 - ab = 1 - 64 = -63 < 0$ — Equation (3.27) fires: no real pair, no chord, no rays.',
        'Confirm by substitution: put $y = 3 - x$ into the circle: $x^2 + (3-x)^2 = 1$ rearranges to $2x^2 - 6x + 8 = 0$, i.e. $2\\left(x - \\tfrac{3}{2}\\right)^2 + \\tfrac{7}{2} = 0$ — a square plus a positive constant, strictly positive for every real x. The line never meets the circle.',
        'Geometry agrees: the distance from the origin to $x + y = 3$ is $\\tfrac{3}{\\sqrt{2}} \\approx 2.1213$, well beyond the radius 1 — the line passes clear.',
        'The verdict written honestly: the homogenized equation exists and is correct, but it represents NO real lines; the cut is empty, and the examination answer is “the line misses the circle”, not a fabricated pair of imaginary slopes.',
      ],
      answer: '8x² − 2xy + 8y² = 0 = 2(4x² − xy + 4y²) with h² − ab = −63 < 0; substitution leaves 2(x − 3⁄2)² + 7⁄2 > 0 — the line misses the circle, and no real chord-pair exists.',
    },
    {
      kind: 'para',
      text: 'A note on examination craft, because the miss case is a favourite trap in both directions. In the forward direction, a problem may hand you a curve and a line and ask whether the chord subtends a right angle at the origin — and the honest first step is always the discriminant $h^2 - ab$ of the homogenized pair, because for an imaginary pair the question has no answer: there is no angle, no perpendicularity, no bisectors. In the reverse direction, a problem may ask for the condition on a parameter that makes the cut REAL, and that condition is exactly $h^2 - ab \\geq 0$ on the homogenized pair — positivity for two rays, zero for tangency, negative for the miss. Both directions reward the same discipline: compute the pair, read the sign, then speak. The trichotomy below is the whole section in three lines, and it is worth memorising in exactly this shape.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'h² − ab > 0: the homogenized pair is real and distinct — the line cuts the curve, the chord exists, and the two rays OA, OB are ready for the angle, perpendicularity and bisector machines.',
        'h² = ab: the homogenized pair is a perfect square — one ray counted twice; the line touches the curve, A = B, and the doubled line IS the tangent’s direction from the origin.',
        'h² − ab < 0: the homogenized pair is imaginary — no real slopes, no real rays; the line misses the curve, and the honest verdict is that no chord and no angle exist.',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 6. THE CHAPTER SYNTHESIS                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter Synthesis: One Toolkit, Three Machines' },
    {
      kind: 'para',
      text: 'This lesson closes the chapter, and the closing duty is assembly: three lessons, three machines, one toolkit. Lesson 3.1 built the FOUNDATION — the discovery that a single second-degree equation can speak for two lines at once, the condition $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$ that certifies a genuine pair, the splitting techniques that factor one into two, and the intersection point that the pair carries in its coefficients. Lesson 3.2 built the MEASUREMENTS — the angle machine $\\tan\\theta = 2\\sqrt{h^2-ab}/|a+b|$ and the bisector construction $\\frac{x^2-y^2}{a-b} = \\frac{xy}{h}$, with the perpendicularity shortcut $a + b = 0$ and the parallel warning $h^2 = ab$. Lesson 3.3 — this lesson — built the MANUFACTURER: homogenization, which takes a curve and a cutting line and outputs a fresh pair of lines through the origin, feeding every earlier machine with new material. Foundation, measurement, manufacture: each lesson assumed the previous one, and none of the three is complete alone.',
    },
    {
      kind: 'equation',
      latex: 'abc + 2fgh - af^2 - bg^2 - ch^2 = 0 \\tag{3.29}',
      note: 'The 3.1 pair condition, the toolkit’s foundation certificate: a general second-degree equation represents a pair of lines exactly when it holds. Engine witness: 2x² + 5xy + 2y² + x + 5y − 3 satisfies it exactly (lesson 3.1, W2).',
    },
    {
      kind: 'equation',
      latex: '\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h} \\tag{3.30}',
      note: 'The 3.2 bisector machine, the toolkit’s measuring arm: the pair of lines bisecting the angles of ax² + 2hxy + by² = 0. Engine witness: the pair 7x² − 2xy − y² = 0 of Illustration 2 has bisectors x² − y² + 8xy = 0.',
    },
    {
      kind: 'para',
      text: 'The reason this toolkit matters beyond the chapter is the company it keeps next. Every conic — circle, parabola, ellipse, hyperbola — is a second-degree equation, and the recurring questions of the conic chapters are precisely the questions this toolkit answers: which lines through a fixed point meet the conic (homogenize the conic against the line through that point and read the pair), when does a chord subtend a right angle (perpendicularity $a + b = 0$ on the homogenized pair), what are the axes of symmetry and the equal-angle directions (bisectors), when does a second-degree equation degenerate into a pair of lines (the condition 3.29), and when is a line tangent (the trichotomy’s middle verdict). The conic chapters do not re-teach these machines; they CONSUME them. A candidate who can fire all three without hesitation converts every conic problem’s outer layer into routine, leaving only the genuinely new geometry to think about.',
    },
    {
      kind: 'table',
      caption: 'The second-degree toolkit of chapter 3 — the three machines, their key sentences, and where the conic chapters spend them',
      head: ['Lesson', 'Machine', 'Key sentence', 'Where the conic chapters spend it'],
      rows: [
        ['3.1 One Equation, Two Lines', 'joint equation, pair condition, splitting, intersection', 'abc + 2fgh − af² − bg² − ch² = 0', 'recognising degenerate conics; tangent and asymptote pairs; the point of contact'],
        ['3.2 Angle Bisectors of a Pair', 'angle formula, bisectors, perpendicular and parallel verdicts', 'tan θ = 2√(h²−ab)/|a+b|; (x²−y²)/(a−b) = xy/h', 'axes of symmetry of a conic; equal-angle directions; the right-angle test a + b = 0'],
        ['3.3 Homogenization (this lesson)', 'curve + cutting line → chord-pair through the origin', '1 = −(lx+my)/n; a + b = 0; r²(l²+m²) = 2n²', 'chords through a point; chords subtending a right angle; director circles; diameters conjugate to a direction'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The chapter in one map: station 3.1 holds the joint equation and its condition, station 3.2 the bisectors and the angle machine, station 3.3 the homogenized pair and the circle condition. Arrows gather all three into the second-degree toolkit — the toolkit the conic chapters inherit, starting with ch. 4, The Circle.',
      svg: cg303F6(
        'The chapter synthesis map: one equation, two lines; angle bisectors; homogenization — the second-degree toolkit inherited by the conic chapters',
        'A three-station map. Station 3.1 holds the joint equation of a pair and its condition abc + 2fgh − af² − bg² − ch² = 0. Station 3.2 holds the bisector equation (x² − y²)/(a − b) = xy/h and the angle formula. Station 3.3 holds the homogenized pair and the circle condition r²(l² + m²) = 2n². Arrows run from all three stations into a node labelled the second-degree toolkit, and one arrow leaves it towards the circle chapters.',
      ),
    },
    {
      kind: 'para',
      text: 'And the first customer is already announced: ch. 4, The Circle. The circle is the gentlest conic — its general equation $x^2 + y^2 + 2gx + 2fy + c = 0$ has no cross term to fear — but its chapter is where this toolkit earns its salary. The tangent-line condition that closes the circle chapter is the trichotomy’s middle verdict applied to a line and a circle; the chord of contact from an external point and the director circle $x^2 + y^2 = 2r^2$ are homogenization arguments in thin disguise; and the length-of-tangent computations are the 3.1 splitting machine run on circles instead of line pairs. Nothing in ch. 4 will re-derive these tools, because chapter 3 has already built them, tested them on engine-verified witnesses, and — in this lesson — assembled them into one registry. The reader’s obligation is correspondingly sharp: before turning the page, be able to homogenize any curve against any non-origin line in under a minute, read the trichotomy from the sign of one discriminant, and state all three key sentences of the table above from memory.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this sits in the examination',
      text: 'Homogenization is one of the highest yield-per-minute techniques in the JEE Main and board examinations: a full chord-pair — its equation, its angle, its perpendicularity verdict — costs three to five lines of algebra once the 1 = substitution is automatic. Expect “find the angle between the lines joining the origin to the intersections of …” as a direct item; “show that the chord … subtends a right angle at the origin” via a + b = 0 or r²(l² + m²) = 2n²; and the miss case as a multiple-choice trap where the honest answer is “no real pair”. The classic lost marks: reading a, h, b from the curve instead of the homogenized pair, forgetting the factor 1² on the constant, and forcing real lines out of h² − ab < 0. All three are rehearsed to refusal below.',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE VOCABULARY REGISTER                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Chord', def: 'The segment joining the two points where a line cuts a curve; here the curve is second-degree and the cutting line is first-degree, with endpoints A and B satisfying both equations.' },
        { term: 'Chord-pair (the rays OA and OB)', def: 'The two origin-directed lines through the chord’s endpoints — the object homogenization names; a homogeneous second-degree equation whose lines pass through O, A and B.' },
        { term: 'Homogenization', def: 'Multiplying the linear part of a curve by 1 = −(lx+my)/n and its constant by 1², leaving the quadratic part untouched; the output is the joint equation of the chord-pair.' },
        { term: 'The 1 = form', def: 'The cutting line lx + my + n = 0 rewritten as 1 = −(lx+my)/n; it exists only when n ≠ 0, i.e. when the line misses the origin.' },
        { term: 'Homogeneous equation', def: 'An equation whose every term has the same total degree; a homogeneous second-degree equation always represents lines through the origin — real, coincident or imaginary by the sign of h² − ab.' },
        { term: 'Quadratic, linear and constant parts', def: 'The degree-two, degree-one and degree-zero portions of the curve’s equation; only the linear part (×1) and the constant (×1²) feel the substitution.' },
        { term: 'Angle of the chord-pair', def: 'tan θ = 2√(h²−ab)/|a+b| computed from the homogenized coefficients — the 3.2 machine applied to the manufactured pair.' },
        { term: 'Perpendicular chord-rays', def: 'The verdict a + b = 0 on the homogenized pair; for the origin-centred circle x² + y² = r² cut by lx + my + n = 0, the equivalent printed condition r²(l² + m²) = 2n².' },
        { term: 'Double line (tangent verdict)', def: 'h² = ab: the homogenized pair is a perfect square, one ray counted twice; geometrically the cutting line touches the curve, so A = B.' },
        { term: 'The miss case', def: 'h² − ab < 0: the homogenized pair has no real slopes, so no real rays and no chord exist — the line passes clear of the curve; confirmed honestly by substitution.' },
        { term: 'Trichotomy of the cut', def: 'The three verdicts ruled by one sign: two rays (h² − ab > 0), one doubled ray (h² = ab), no real pair (h² − ab < 0).' },
        { term: 'The second-degree toolkit', def: 'The chapter’s assembled inheritance — the pair condition (3.29), the bisector machine (3.30) and homogenization (3.22) — consumed wholesale by the conic chapters from ch. 4 onward.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 8. THE QUIZ                                                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Before homogenizing with the line 2x − y + 4 = 0, the line must first be written in the “1 =” form as',
          options: ['1 = (2x − y)/4', '1 = (2x − y + 4)/4', '1 = 4/(2x − y)', '1 = (2x − y)/2', '1 = (y − 2x)/4'],
          answer: 4,
          explain: 'Isolate the line-free part: 2x − y = −4, so 1 = −(2x − y)/4 = (y − 2x)/4. Option 1 forgets the sign: (2x − y)/4 equals −1 at every point of the line, not 1. Option 2 leaves the constant 4 inside the numerator, so the fraction is not the constant-free 1 the machine consumes. Option 3 inverts the structure, putting the line into a denominator. Option 4 divides by the wrong number — the isolated right side is −4, not −2. Only (y − 2x)/4 equals exactly 1 on the whole line.',
        },
        {
          q: 'Homogenizing the circle x² + y² = 9 with the line x + y = 3 gives the pair',
          options: ['xy = 0 — the coordinate axes', 'x² + y² = 0 — a single point', 'x² − 2xy + y² = 0 — the double line x = y', 'x + y = 3 — the cutting line itself', 'xy = 9'],
          answer: 0,
          explain: 'With 1 = (x + y)/3 the constant absorbs 1²: x² + y² − 9(x + y)²/9 = x² + y² − (x + y)² = −2xy = 0, i.e. xy = 0 — the axes, and the chord runs from (3, 0) to (0, 3). Option 2 is the tangent verdict for a different circle and line (x² + y² = 2 with x + y = 2). Option 1 forgets to multiply the constant by 1² and is left staring at the origin. Option 3 merely restates the cutting line, which is not homogeneous and not a pair through the origin. Option 4 keeps two letters but breaks homogeneity — xy = 9 is degree two on the left and degree zero on the right, no pair of lines through O.',
        },
        {
          q: 'The line lx + my + n = 0 cuts the circle x² + y² = 25 in a chord subtending a right angle at the origin exactly when',
          options: ['l² + m² = 2n²', 'r²(l² + m²) = n²', '25(l² + m²) = 2n²', 'l + m = 2n', 'n² = 50'],
          answer: 2,
          explain: 'The circle condition (3.26) is r²(l² + m²) = 2n² with r² = 25 read from the given circle, giving 25(l² + m²) = 2n². Option 1 is right in shape but drops the factor 2. Option 0 forgets the radius entirely. Option 3 linearises a quadratic condition. Option 4 is only the special case l = m = 1 (where l² + m² = 1); the true condition must hold for all l, m. Only option 3 carries both the radius and the factor 2.',
        },
        {
          q: 'A homogenized pair works out to 4x² + 3xy + 4y² = 0. The geometric verdict on the cut is',
          options: ['the rays are perpendicular, since the coefficients are symmetric', 'the rays meet at 60°', 'the line is tangent to the curve', 'no real pair exists: h² − ab < 0, so the line misses the curve', 'the curve itself must be imaginary'],
          answer: 3,
          explain: 'Here a = 4, h = 3/2, b = 4, so h² − ab = 9/4 − 16 = −55/4 < 0: an imaginary pair, hence no real chord — the line never meets the curve. The pinned witness confirms it by substitution: on x + y = 2 the circle 5x² + 5y² + 10x + 10y − 8 = 0 leaves 10(x − 1)² + 22 > 0 for every x. Option 1 confuses symmetry with the perpendicularity test: symmetry of a and b says nothing; a + b = 8 ≠ 0. Option 2 fires the angle formula on an empty discriminant — no real angle exists to quote. Option 3 is the tangent verdict h² = ab, not h² < ab. Option 5 slanders the curve: the circle is perfectly real (centre (−1, −1), radius 3√10⁄5 ≈ 1.8974) — it is the cut that fails, not the curve.',
        },
        {
          q: 'The line x + y = 1 cuts the parabola y² = 4x, giving the pair y² − 4x² − 4xy = 0. The angle between OA and OB satisfies',
          options: ['tan θ = √2/3', 'tan θ = 2√2/3', 'tan θ = √8', 'tan θ = 2√8/3', 'tan θ = 8/3'],
          answer: 3,
          explain: 'From the homogenized pair: a = −4, h = −2, b = 1, so h² − ab = 4 + 4 = 8 and |a + b| = 3, giving tan θ = 2√8/3 ≈ 1.8856181, θ ≈ 62.06°. Option 2 quotes the ellipse witness of Illustration 2 — right formula, wrong example. Option 1 sheds the factor 4 inside the radical. Option 3 drops the division by |a + b| = 3. Option 5 squares what should be square-rooted. The slope census settles it independently: m² − 4m − 4 = 0 has roots 2 ± 2√2, and tan of the angle between them is 4√2/3 = 2√8/3.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. THE EXERCISES — the ladder L1 to L5                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — thirteen questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write each line in the “1 =” form that the homogenization machine consumes: (i) 3x + 4y = 12, (ii) 2x − y + 6 = 0, (iii) x = 3, (iv) y + 2 = 0. Then state in one sentence why a line through the origin admits no such form.',
              solution: [
                '(i) Divide $3x + 4y = 12$ by 12: $1 = \\dfrac{3x+4y}{12}$ — the whole line compressed into one constant-free fraction.',
                '(ii) Isolate first: $2x - y = -6$, then divide by $-6$: $1 = \\dfrac{y-2x}{6}$ — the sign flips because the isolated side is negative.',
                '(iii) $1 = \\dfrac{x}{3}$: the vertical line speaks the language, since its constant 3 is nonzero.',
                '(iv) $1 = -\\dfrac{y}{2}$: the horizontal member, same machine.',
                'A line through the origin reads $lx + my = 0$: the isolated part is 0, and $1 = \\dfrac{lx+my}{0}$ is no fraction at all. The machine needs a nonzero constant because a line through O meets the curve AT the origin, where the ray-pair degenerates.',
              ],
              answer: '1 = (3x + 4y)/12; 1 = (y − 2x)/6; 1 = x/3; 1 = −y/2 — each needs n ≠ 0; a line through the origin offers division by zero.',
            },
            {
              q: 'The line x + y = 4 meets the circle x² + y² = 8. Homogenize, factor the pair, prove by substitution that the “two” rays are one line counted twice, and locate the single meeting point.',
              solution: [
                'The 1 = form: $1 = \\dfrac{x+y}{4}$.',
                'Homogenize the constant: $x^2 + y^2 - 8\\left(\\dfrac{x+y}{4}\\right)^2 = x^2 + y^2 - \\dfrac{(x+y)^2}{2} = 0$.',
                'Multiply by 2 and expand: $2x^2 + 2y^2 - x^2 - 2xy - y^2 = x^2 - 2xy + y^2 = 0$.',
                'Factor: $(x - y)^2 = 0$ — the double line $y = x$. Here $a = 1$, $h = -1$, $b = 1$: $h^2 - ab = 1 - 1 = 0$, the tangent verdict (3.28).',
                'Substitution proof: put $y = 4 - x$ into the circle: $x^2 + (4-x)^2 = 8$ gives $2x^2 - 8x + 8 = 0$, i.e. $2(x-2)^2 = 0$ — discriminant zero, one meeting point only.',
                'The meeting point is $(2, 2)$: it lies on $x + y = 4$, on the circle, and on the double line $y = x$ — the ray doubled is the tangent’s direction from the origin.',
              ],
              answer: '(x − y)² = 0: the double line y = x; the line touches x² + y² = 8 at the single point (2, 2).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Homogenize the circle x² + y² − 5x = 0 against the vertical line x = 1, factor the pair, and verify both rays at the chord endpoints.',
              solution: [
                'The 1 = form of $x = 1$ is simply $1 = x$ — the whole line is the numerator.',
                'The circle: quadratic part $x^2 + y^2$ (untouched), linear part $-5x$ (×1), no constant.',
                'Substitute: $x^2 + y^2 - 5x \\cdot 1 = x^2 + y^2 - 5x^2 = y^2 - 4x^2 = 0$.',
                'Factor: $(y - 2x)(y + 2x) = 0$ — the rays $y = 2x$ and $y = -2x$, slopes $\\pm 2$.',
                'Chord endpoints: on $x = 1$ the circle reads $1 + y^2 - 5 = 0$, so $y^2 = 4$ and the points are $(1, 2)$ and $(1, -2)$.',
                'Verify the rays: slope of the first endpoint ray is $2/1 = 2$ ✓ on $y = 2x$; slope of the second is $-2/1 = -2$ ✓ on $y = -2x$. The machine named both rays without ever solving for the points.',
              ],
              answer: 'y² − 4x² = 0, i.e. y = ±2x; the chord endpoints (1, 2) and (1, −2) sit on the two rays.',
            },
            {
              q: 'The line y = x + 1 cuts the parabola y² = 4x + 4. Homogenize, name the two rays, exhibit both chord endpoints, and compute the tangent of the angle between the rays.',
              solution: [
                'The 1 = form: $y - x = 1$, so $1 = y - x$.',
                'The parabola: quadratic part $y^2$, linear part $-4x$, constant $-4$.',
                'Substitute: $y^2 - 4x(y - x) - 4(y - x)^2 = y^2 - 4xy + 4x^2 - 4y^2 + 8xy - 4x^2 = 4xy - 3y^2 = 0$.',
                'Factor: $y(4x - 3y) = 0$ — the x-axis $y = 0$ and the ray $4x - 3y = 0$ of slope $\\tfrac{4}{3}$.',
                'Endpoints: substitute $y = x + 1$ into $y^2 = 4x + 4$: $(x+1)^2 = 4x + 4$ gives $x^2 - 2x - 3 = 0$, so $(x-3)(x+1) = 0$ — the points $(3, 4)$ and $(-1, 0)$.',
                'Check: $(-1, 0)$ lies on $y = 0$ ✓; $(3, 4)$ has slope $\\tfrac{4}{3}$ and satisfies $4 \\cdot 3 - 3 \\cdot 4 = 0$ ✓.',
                'Angle: slopes $0$ and $\\tfrac{4}{3}$, so $\\tan\\theta = \\left|\\tfrac{4}{3} - 0\\right| = \\tfrac{4}{3}$ — about $53.13^\\circ$.',
              ],
              answer: 'y(4x − 3y) = 0; endpoints (3, 4) and (−1, 0); tan θ = 4⁄3 ≈ 53.13°.',
            },
            {
              q: 'The vertical line x = 2 cuts the parabola y² = 8x. Homogenize, name the rays, and verify at the endpoints.',
              solution: [
                'The 1 = form: $1 = \\dfrac{x}{2}$.',
                'Homogenize: $y^2 - 8x \\cdot \\dfrac{x}{2} = y^2 - 4x^2 = 0$.',
                'Factor: $(y - 2x)(y + 2x) = 0$ — slopes $+2$ and $-2$.',
                'Endpoints: at $x = 2$ the parabola gives $y^2 = 16$, so the points are $(2, 4)$ and $(2, -4)$.',
                'Verify: $4 = 2 \\cdot 2$ ✓ and $-4 = -2 \\cdot 2$ ✓ — both endpoints on their rays, both on the parabola ($16 = 8 \\cdot 2$).',
              ],
              answer: 'y² − 4x² = 0, i.e. y = ±2x; endpoints (2, 4) and (2, −4).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The pair y² − 9xy + 18x² = 0 is cut by the horizontal line y = 6. Split the pair into its two lines, find the chord endpoints, and compute the area of the triangle OAB.',
              figures: [
                {
                  caption: 'The rays of slopes 3 and 6 cut by y = 6: the chord joins (1, 6) and (2, 6), and triangle OAB has base 1, height 6, area 3.',
                  svg: cg303S2(
                    'Solution diagram: the rays of slopes 3 and 6 cut by the line y = 6, giving the triangle of area 3',
                    'A coordinate frame with the two green rays rising from the origin along y = 3x and y = 6x, the horizontal blue line y = 6 cutting them at (2, 6) and (1, 6), and the shaded triangle with vertices the origin, (1, 6) and (2, 6); badges record base 1, height 6 and area 3.',
                  ),
                },
              ],
              solution: [
                'Read the pair as a quadratic in the slope $m = y/x$: $18 - 9m + m^2 = 0$, i.e. $(m - 3)(m - 6) = 0$ — the lines $y = 3x$ and $y = 6x$.',
                'Cut by $y = 6$: on $y = 3x$, $x = 2$, giving $(2, 6)$; on $y = 6x$, $x = 1$, giving $(1, 6)$. So the chord joins $A = (2, 6)$ and $B = (1, 6)$.',
                'The triangle has vertices $O(0, 0)$, $(1, 6)$ and $(2, 6)$: the base is the segment from $(1, 6)$ to $(2, 6)$, of length $1$; the height is the perpendicular distance of O from the line $y = 6$, which is $6$.',
                'Area $= \\tfrac{1}{2} \\cdot 1 \\cdot 6 = 3$.',
                'Cross-check by the shoelace formula: $\\tfrac{1}{2}\\left|0(6 - 6) + 1(6 - 0) + 2(0 - 6)\\right| = \\tfrac{1}{2}\\left|6 - 12\\right| = 3$ ✓.',
              ],
              answer: 'Lines y = 3x and y = 6x; chord endpoints (2, 6) and (1, 6); area of triangle OAB = 3.',
            },
            {
              q: 'The line 3x + 4y = 10 cuts the circle x² + y² = 16. Homogenize, state the pair, and show that the rays OA, OB meet at 60°. Confirm from a + b that the pair is not perpendicular.',
              solution: [
                'The 1 = form: $1 = \\dfrac{3x+4y}{10}$.',
                'Homogenize: $x^2 + y^2 - 16\\left(\\dfrac{3x+4y}{10}\\right)^2 = 0$; multiply by 25: $25x^2 + 25y^2 - 4(3x+4y)^2 = 0$.',
                'Expand: $25x^2 + 25y^2 - 36x^2 - 96xy - 64y^2 = 0$, i.e. $11x^2 + 96xy + 39y^2 = 0$ (multiplying by −1).',
                'So $a = 11$, $h = 48$, $b = 39$: $h^2 - ab = 2304 - 429 = 1875 = 625 \\times 3$, and $\\sqrt{1875} = 25\\sqrt{3}$.',
                '$\\tan\\theta = \\dfrac{2 \\cdot 25\\sqrt{3}}{|11 + 39|} = \\dfrac{50\\sqrt{3}}{50} = \\sqrt{3}$ — the rays meet at $60^\\circ$.',
                'Perpendicularity would need $a + b = 0$; here $a + b = 50 \\neq 0$ — the chord is wide, not right-angled.',
                'Endpoint witness: the chord meets the circle at $\\left(\\tfrac{6 + 8\\sqrt{3}}{5}, \\tfrac{8 - 6\\sqrt{3}}{5}\\right) \\approx (3.9713, -0.4785)$ and $\\left(\\tfrac{6 - 8\\sqrt{3}}{5}, \\tfrac{8 + 6\\sqrt{3}}{5}\\right) \\approx (-1.5713, 3.6785)$; the first satisfies $11x^2 + 96xy + 39y^2 = 0$ to $10^{-9}$.',
              ],
              answer: 'Pair 11x² + 96xy + 39y² = 0; h² − ab = 1875 = 625·3; tan θ = √3, θ = 60°; a + b = 50 ≠ 0, not perpendicular.',
            },
            {
              q: 'Homogenize x² + y² = 25 against the line x + 2y = 5, factor the pair, exhibit both chord endpoints, and compute the angle between the rays.',
              solution: [
                'The 1 = form: $1 = \\dfrac{x+2y}{5}$.',
                'Homogenize: $x^2 + y^2 - 25\\left(\\dfrac{x+2y}{5}\\right)^2 = x^2 + y^2 - (x + 2y)^2 = 0$.',
                'Expand: $x^2 + y^2 - x^2 - 4xy - 4y^2 = -4xy - 3y^2 = 0$, i.e. $y(4x + 3y) = 0$.',
                'The rays: $y = 0$ (the x-axis) and $4x + 3y = 0$ (slope $-\\tfrac{4}{3}$).',
                'Endpoints: substitute $x = 5 - 2y$ into the circle: $(5 - 2y)^2 + y^2 = 25$ gives $5y^2 - 20y = 0$, so $y = 0$ or $y = 4$ — the points $(5, 0)$ and $(-3, 4)$.',
                'Check: $(5, 0)$ lies on $y = 0$ ✓; $(-3, 4)$ has slope $\\tfrac{4}{-3} = -\\tfrac{4}{3}$ and satisfies $4(-3) + 3(4) = 0$ ✓.',
                'Angle two ways: by slopes, $\\tan\\theta = \\left|\\tfrac{-4/3 - 0}{1 + 0}\\right| = \\tfrac{4}{3}$; by coefficients, $a = 0$, $h = 2$, $b = 3$: $h^2 - ab = 4$, so $\\tan\\theta = \\dfrac{2 \\cdot 2}{3} = \\tfrac{4}{3}$ ✓ — about $53.13^\\circ$.',
              ],
              answer: 'y(4x + 3y) = 0; endpoints (5, 0) and (−3, 4); tan θ = 4⁄3, θ ≈ 53.13°.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A circle and a line that never meet: homogenize 5x² + 5y² + 10x + 10y − 8 = 0 against x + y = 2, show that the pair is imaginary, and prove the miss independently by substitution.',
              solution: [
                'The circle completes squares: $5(x+1)^2 + 5(y+1)^2 = 18$ — centre $(-1, -1)$, radius $\\sqrt{\\tfrac{18}{5}} = \\tfrac{3\\sqrt{10}}{5} \\approx 1.8974$. A perfectly real circle.',
                'The 1 = form: $1 = \\dfrac{x+y}{2}$.',
                'Linear part under the substitution: $(10x + 10y)\\cdot\\dfrac{x+y}{2} = 5(x+y)^2$; constant under the substitution: $-8\\left(\\dfrac{x+y}{2}\\right)^2 = -2(x+y)^2$.',
                'Collect: $5x^2 + 5y^2 + 5(x+y)^2 - 2(x+y)^2 = 5x^2 + 5y^2 + 3(x+y)^2 = 8x^2 + 6xy + 8y^2 = 0$, i.e. $2(4x^2 + 3xy + 4y^2) = 0$.',
                'Discriminant: $a = 4$, $h = \\tfrac{3}{2}$, $b = 4$ give $h^2 - ab = \\tfrac{9}{4} - 16 = -\\tfrac{55}{4} < 0$ — Equation (3.27) fires: no real pair, no chord.',
                'Substitution proof: put $y = 2 - x$ into the circle: $5x^2 + 5(2-x)^2 + 10x + 10(2-x) - 8 = 10x^2 - 20x + 32 = 10(x-1)^2 + 22 > 0$ for every real x — the line never meets the circle.',
                'Geometry agrees: the distance from $(-1, -1)$ to $x + y = 2$ is $\\tfrac{4}{\\sqrt{2}} = 2\\sqrt{2} \\approx 2.8284$, strictly more than the radius $1.8974$. Algebra, substitution and distance agree: the miss is honest.',
              ],
              answer: 'Homogenized pair 8x² + 6xy + 8y² = 0 = 2(4x² + 3xy + 4y²); h² − ab = −55⁄4 < 0; substitution leaves 10(x − 1)² + 22 > 0 — the line misses the circle.',
            },
            {
              q: 'For which values of n does the line x + y + n = 0 cut the circle x² + y² = 9 in a chord whose two origin-rays are perpendicular? Verify by exhibiting the chord and the pair.',
              solution: [
                'The condition (3.26): perpendicularity for $x^2 + y^2 = r^2$ cut by $lx + my + n = 0$ needs $r^2(l^2 + m^2) = 2n^2$.',
                'Here $r^2 = 9$ and $l = m = 1$: $9(1 + 1) = 18 = 2n^2$, so $n^2 = 9$ and $n = \\pm 3$.',
                'Take $n = -3$, the line $x + y = 3$, and homogenize with $1 = \\dfrac{x+y}{3}$: $x^2 + y^2 - 9\\left(\\dfrac{x+y}{3}\\right)^2 = x^2 + y^2 - (x+y)^2 = -2xy = 0$.',
                'The pair is $xy = 0$ — the coordinate axes, perpendicular by inspection, so $a + b = 0$ holds as the universal test demands.',
                'Exhibit the chord: $x + y = 3$ with $x^2 + y^2 = 9$ gives $x^2 + (3 - x)^2 = 9$, i.e. $2x^2 - 6x = 0$, so $x = 0$ or $3$: the points $(3, 0)$ and $(0, 3)$ — exactly the axes’ cuts.',
                'For $n = +3$ the line is $x + y = -3$ with chord $(-3, 0)$, $(0, -3)$: the same pair $xy = 0$. Both cuts exist, since the distance $\\tfrac{3}{\\sqrt{2}} \\approx 2.12$ from O is less than the radius 3.',
              ],
              answer: 'n = ±3; for x + y = 3 the chord joins (3, 0) and (0, 3) and the homogenized pair is xy = 0 — perpendicular.',
            },
            {
              q: 'The line y = x + 1 cuts the circle x² + y² = 2. Homogenize, show that tan θ = √3, find the bisectors of the pair, and verify one chord endpoint on both the circle and the pair.',
              figures: [
                {
                  caption: 'The chord y = x + 1 on x² + y² = 2 and the two rays from the origin meeting at 60°, bisected by the lines y = ±x.',
                  svg: cg303S1(
                    'Solution diagram: the circle x² + y² = 2, the chord on y = x + 1, and the 60° pair of rays',
                    'A coordinate frame with the origin-centred circle, the blue chord on the line y = x + 1 meeting the circle at two violet points, and the two green rays from the origin through them; the 60° angle between the rays is marked at O, and the dashed bisectors x² − y² = 0 (the lines y = x and y = −x) pass through O.',
                  ),
                },
              ],
              solution: [
                'The 1 = form: $y - x = 1$, so $1 = y - x$.',
                'Homogenize: $x^2 + y^2 - 2(y - x)^2 = x^2 + y^2 - 2y^2 + 4xy - 2x^2 = -(x^2 - 4xy + y^2) = 0$.',
                'So the pair is $x^2 - 4xy + y^2 = 0$ with $a = 1$, $h = -2$, $b = 1$.',
                'Angle: $h^2 - ab = 4 - 1 = 3$ and $\\tan\\theta = \\dfrac{2\\sqrt{3}}{|1 + 1|} = \\sqrt{3}$ — the rays meet at $60^\\circ$.',
                'Bisectors by Equation (3.30): $\\dfrac{x^2 - y^2}{a - b} = \\dfrac{xy}{h}$ reads $\\dfrac{x^2 - y^2}{0} = \\dfrac{xy}{-2}$, hence $x^2 - y^2 = 0$ — the lines $y = \\pm x$ bisect the pair.',
                'Endpoint: substituting $y = x + 1$ gives $2x^2 + 2x - 1 = 0$, so $x = \\dfrac{-1 + \\sqrt{3}}{2}$, $y = \\dfrac{1 + \\sqrt{3}}{2}$ — exactly $\\left(\\tfrac{\\sqrt{3}-1}{2}, \\tfrac{\\sqrt{3}+1}{2}\\right) \\approx (0.3660, 1.3660)$.',
                'Verify: $x + y = \\sqrt{3}$ and $xy = \\tfrac{1}{2}$, so $x^2 + y^2 = (x+y)^2 - 2xy = 3 - 1 = 2$ ✓ on the circle, and $x^2 - 4xy + y^2 = 2 - 4 \\cdot \\tfrac{1}{2} = 0$ ✓ on the pair — machine-exact.',
                'Ray slope: $\\dfrac{y}{x} = \\dfrac{\\sqrt{3}+1}{\\sqrt{3}-1} = 2 + \\sqrt{3} \\approx 3.7321$, one root of the pair’s census $m^2 - 4m + 1 = 0$.',
              ],
              answer: 'Pair x² − 4xy + y² = 0, tan θ = √3 (60°); bisectors x² − y² = 0; the endpoint ((√3 − 1)⁄2, (√3 + 1)⁄2) satisfies circle and pair exactly.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The line 2x + y = 4 cuts the parabola y² = 4x. Homogenize, split the pair, verify both endpoints, and compute the angle between the rays two independent ways.',
              solution: [
                'The 1 = form: $1 = \\dfrac{2x+y}{4}$.',
                'Homogenize: $y^2 - 4x\\left(\\dfrac{2x+y}{4}\\right) = y^2 - x(2x + y) = y^2 - 2x^2 - xy = 0$, i.e. $2x^2 + xy - y^2 = 0$.',
                'Factor: $(2x - y)(x + y) = 0$ — slopes $2$ and $-1$.',
                'Endpoints: substitute $y = 4 - 2x$ into $y^2 = 4x$: $(4 - 2x)^2 = 4x$ gives $4x^2 - 20x + 16 = 0$, i.e. $x^2 - 5x + 4 = 0$, so $x = 1$ or $4$ — the points $(1, 2)$ and $(4, -4)$.',
                'Verify: $2^2 = 4 \\cdot 1$ ✓ and $(-4)^2 = 4 \\cdot 4$ ✓ on the parabola; $2(1) + 2 = 4$ ✓ and $2(4) - 4 = 4$ ✓ on the line; $2 + 2 - 4 = 0$ and $32 - 16 - 16 = 0$ on the pair — everything machine-exact.',
                'Angle, way one (slopes): $\\tan\\theta = \\left|\\dfrac{-1 - 2}{1 + 2(-1)}\\right| = \\left|\\dfrac{-3}{-1}\\right| = 3$.',
                'Angle, way two (coefficients): $a = 2$, $h = \\tfrac{1}{2}$, $b = -1$: $h^2 - ab = \\tfrac{1}{4} + 2 = \\tfrac{9}{4}$, so $\\tan\\theta = \\dfrac{2 \\cdot \\tfrac{3}{2}}{|2 - 1|} = 3$ ✓ — the two roads agree.',
              ],
              answer: 'Pair 2x² + xy − y² = 0 (slopes 2 and −1); endpoints (1, 2) and (4, −4); tan θ = 3 by slopes and by coefficients.',
            },
            {
              q: 'Find all values of n for which the line x + 2y + n = 0 cuts the circle x² + y² = 25 in a chord whose origin-rays are perpendicular; then verify by homogenizing with your n and by computing the ray slopes.',
              solution: [
                'Condition (3.26): $r^2(l^2 + m^2) = 2n^2$ with $r^2 = 25$, $l = 1$, $m = 2$: $25 \\cdot 5 = 125 = 2n^2$, so $n = \\pm\\dfrac{5\\sqrt{10}}{2} \\approx \\pm 7.9057$.',
                'Existence guard: the distance of the line from O is $\\dfrac{|n|}{\\sqrt{5}} = \\dfrac{5\\sqrt{2}}{2} \\approx 3.5355 < 5$ — the line really cuts.',
                'Homogenize with $1 = -\\dfrac{x + 2y}{n}$ and $n^2 = \\tfrac{125}{2}$: $x^2 + y^2 - \\dfrac{25}{125/2}(x + 2y)^2 = x^2 + y^2 - \\tfrac{2}{5}(x+2y)^2 = 0$.',
                'Multiply by 5: $5x^2 + 5y^2 - 2x^2 - 8xy - 8y^2 = 3x^2 - 8xy - 3y^2 = 0$.',
                'Perpendicularity: $a = 3$, $b = -3$, so $a + b = 0$ ✓ — the universal test certifies it directly.',
                'Slopes: divide by $x^2$ and read $3m^2 + 8m - 3 = 0$, so $m = \\dfrac{-8 \\pm 10}{6}$ — the slopes $\\tfrac{1}{3}$ and $-3$, whose product is $-1$ ✓ perpendicular.',
                'Endpoints (for $n = \\tfrac{5\\sqrt{10}}{2}$): the chord joins $\\left(\\tfrac{3\\sqrt{10}}{2}, \\tfrac{\\sqrt{10}}{2}\\right) \\approx (4.7434, 1.5811)$ and $\\left(-\\tfrac{\\sqrt{10}}{2}, \\tfrac{3\\sqrt{10}}{2}\\right) \\approx (-1.5811, 4.7434)$; both lie on the circle, on the line, and on the pair.',
              ],
              answer: 'n = ±5√10⁄2 ≈ ±7.9057; homogenized pair 3x² − 8xy − 3y² = 0 with a + b = 0; slopes 1⁄3 and −3 multiply to −1.',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE FORMULA CARDS                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The homogenization rule',
      latex: '1 = -\\frac{lx+my}{n} \\;\\Longrightarrow\\; S_2 + S_1 \\cdot 1 + c \\cdot 1^2',
      note: 'On the cutting line the fraction equals 1, so multiplying the linear part by 1 and the constant by 1² changes nothing on the line — but makes every term degree two. The quadratic part S₂ is never touched.',
    },
    {
      kind: 'formula',
      name: 'The homogenized pair (joint equation of OA, OB)',
      latex: 'ax^2 + 2hxy + by^2 - \\frac{2(gx+fy)(lx+my)}{n} + \\frac{c(lx+my)^2}{n^2} = 0',
      note: 'The pair of origin-directed rays through the chord’s endpoints; real, double or imaginary according as h² − ab is positive, zero or negative.',
    },
    {
      kind: 'formula',
      name: 'Angle of the chord-pair',
      latex: '\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{\\left|a + b\\right|}',
      note: 'Read a, h, b from the HOMOGENIZED pair, never from the curve’s quadratic part; witnesses 2√2/3 (43.31°), 3 (71.57°) and 2√8/3 (62.06°).',
    },
    {
      kind: 'formula',
      name: 'Perpendicular chord-rays',
      latex: 'a + b = 0; \\qquad x^2 + y^2 = r^2:\\; r^2(l^2 + m^2) = 2n^2',
      note: 'The universal test on the homogenized pair, and the origin-centred circle special case (witness 25·2 = 2·25). The line must still cut the circle: |n|/√(l² + m²) < r.',
    },
    {
      kind: 'formula',
      name: 'The trichotomy of the cut',
      latex: 'h^2 - ab > 0:\\; \\text{two rays}; \\quad h^2 = ab:\\; \\text{double line}; \\quad h^2 - ab < 0:\\; \\text{no real pair}',
      note: 'One sign, three verdicts: the line cuts, touches or misses the curve — and the homogenized equation reports which before anything is factored.',
    },
    {
      kind: 'formula',
      name: 'The chapter toolkit at a glance',
      latex: 'abc + 2fgh - af^2 - bg^2 - ch^2 = 0, \\qquad \\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}, \\qquad S_h = 0',
      note: 'The 3.1 foundation certificate, the 3.2 bisector machine and the 3.3 homogenized pair — the registry the conic chapters inherit from ch. 4, The Circle, onward.',
    },
  ],
}

