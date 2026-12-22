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
