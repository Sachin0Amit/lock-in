/* SEAT 4.1 STAGE A — cg401 helpers + figure builders (parallel-swarm RUN 157,
 * per the ladder law: helpers first, body second; the assembler stitches
 * helpers + body into ch-04.ts). Pure SVG code — the body file
 * part-cg401-body.ts carries the Lesson object and references these builders.
 * Palette = the slate family of the cg301/cg302/cg303 precedent; every builder
 * takes (ariaLabel, description) and embeds them as aria-label + <title>/<desc>;
 * every string is caret-free (Unicode superscripts x², y², ⁻ only) and
 * dollar-free. */

const cg401C = {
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
  teal: '#0d9488',
  white: '#ffffff',
}
const cg401Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg401Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg401C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg401Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg401Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg401C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg401Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg401C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg401Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg401C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg401Dot = (x: number, y: number, color = cg401C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg401Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg401Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg401Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg401Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg401C.violet, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg401Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg401Head(x2, y2, ux, uy, color)
}

const cg401Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const cg401Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg401Line(40, OY, W - 40, OY, cg401C.sec, 2.4))
  p.push(cg401Head(W - 36, OY, 1, 0, cg401C.sec))
  p.push(cg401Line(OX, H - 40, OX, 40, cg401C.sec, 2.4))
  p.push(cg401Head(OX, 36, 0, -1, cg401C.sec))
  p.push(cg401Txt(W - 34, OY + 5, 'X', 12.5, cg401C.mid, 'start', '700'))
  p.push(cg401Txt(46, OY + 20, 'X′', 12.5, cg401C.mid, 'start', '700'))
  p.push(cg401Txt(OX + 10, 44, 'Y', 12.5, cg401C.mid, 'start', '700'))
  p.push(cg401Txt(OX + 10, H - 36, 'Y′', 12.5, cg401C.mid, 'start', '700'))
  p.push(cg401Dot(OX, OY, cg401C.mid, 4))
  p.push(cg401Txt(OX - 10, OY + 18, 'O', 12.5, cg401C.mid, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 50 || X > W - 44) continue
    p.push(cg401Line(X, OY - 5, X, OY + 5, cg401C.light, 1.5))
    p.push(cg401Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg401C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 44) continue
    p.push(cg401Line(OX - 5, Y, OX + 5, Y, cg401C.light, 1.5))
    p.push(cg401Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg401C.sec, 'end'))
  }
}

const cg401Badge = (x: number, y: number, label: string, color = cg401C.amber): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg401C.white}" stroke="${color}" stroke-width="2"/>` +
  cg401Txt(x, y + 4, label, 10.5, cg401C.ink, 'middle', '700')

const X41 = (OX: number, u: number, x: number): number => OX + x * u
const Y41 = (OY: number, u: number, y: number): number => OY - y * u

/* small square marking a right angle, corner at (x, y), opening towards
 * (ux, uy) × (vx, vy) unit directions, arm length s */
const cg401Right = (
  x: number, y: number, ux: number, uy: number, vx: number, vy: number,
  s: number, color = cg401C.red,
): string => {
  const ax = x + s * ux, ay = y + s * uy
  const bx = x + s * vx, by = y + s * vy
  const cx = x + s * (ux + vx), cy = y + s * (uy + vy)
  return `<path d="M ${ax.toFixed(1)} ${ay.toFixed(1)} L ${cx.toFixed(1)} ${cy.toFixed(1)} L ${bx.toFixed(1)} ${by.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2"/>`
}

/* BODY F1 — the centre–radius anatomy: W1 circle, centre (3, −2), r = 5,
 * with witness points (−1, 1), (7, 1) (the horizontal chord at y = 1),
 * (3, 3) (the top point) and (−2, −2) (the left point). u = 36. */
const cg401F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 320, OY = 330, u = 36
  p.push(cg401Txt(380, 20, 'THE CENTRE–RADIUS ANATOMY OF A CIRCLE', 13, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 600, -4, 9, -7, 5)
  const CX = X41(OX, u, 3), CY = Y41(OY, u, -2)
  p.push(`<circle cx="${CX.toFixed(1)}" cy="${CY.toFixed(1)}" r="${5 * u}" fill="none" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Halo(CX + 62, CY - 132, 'x² + y² − 6x + 4y − 12 = 0', 11.5, cg401C.green, 'start', '700'))
  p.push(cg401Rect(452, 36, 288, 36, cg401C.panel, 0.75, cg401C.green, 1.8))
  p.push(cg401Txt(596, 59, '(x − 3)² + (y + 2)² = 25', 12.5, cg401C.ink, 'middle', '700'))
  // the horizontal chord through (−1, 1) and (7, 1)
  p.push(cg401Line(X41(OX, u, -1), Y41(OY, u, 1), X41(OX, u, 7), Y41(OY, u, 1), cg401C.teal, 2.2, '6 5'))
  // radius spoke to (7, 1)
  p.push(cg401Line(CX, CY, X41(OX, u, 7), Y41(OY, u, 1), cg401C.amber, 2.8))
  p.push(cg401Halo(CX + 52, CY - 44, 'r = 5', 11.5, cg401C.amber, 'start', '700'))
  p.push(cg401Dot(CX, CY, cg401C.violet, 6))
  p.push(cg401Halo(CX + 10, CY + 18, 'C (3, −2)', 11.5, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, -1), Y41(OY, u, 1), cg401C.violet, 5.5))
  p.push(cg401Halo(X41(OX, u, -1) - 10, Y41(OY, u, 1) - 10, '(−1, 1)', 11, cg401C.violet, 'end', '700'))
  p.push(cg401Dot(X41(OX, u, 7), Y41(OY, u, 1), cg401C.violet, 5.5))
  p.push(cg401Halo(X41(OX, u, 7) + 8, Y41(OY, u, 1) + 20, '(7, 1)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, 3), Y41(OY, u, 3), cg401C.violet, 5.5))
  p.push(cg401Halo(X41(OX, u, 3) + 10, Y41(OY, u, 3) - 6, '(3, 3)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, -2), Y41(OY, u, -2), cg401C.violet, 5.5))
  p.push(cg401Halo(X41(OX, u, -2) - 10, Y41(OY, u, -2) - 10, '(−2, −2)', 11, cg401C.violet, 'end', '700'))
  p.push(cg401Txt(380, 592, 'every witness point is exactly 5 units from C — the equation and the curve say the same thing', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 600, title, desc, p)
}

/* BODY F2 — the axis-touching family: left panel both axes, centre (4, 4),
 * r = 4, touches (0, 4) and (4, 0); right panel x-axis only, centre (5, 3),
 * r = 3, touch (5, 0). */
const cg401F2 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg401Txt(380, 20, 'CIRCLES TOUCHING THE AXES — RADIUS = DISTANCE FROM CENTRE TO AXIS', 12.5, cg401C.ink, 'middle', '700'))
  /* left panel: both axes */
  const O1X = 150, O1Y = 320, u1 = 32
  cg401Axes(p, O1X, O1Y, u1, 400, 400, -1, 7, -1, 6)
  const c1x = X41(O1X, u1, 4), c1y = Y41(O1Y, u1, 4), r1 = 4 * u1
  p.push(`<circle cx="${c1x.toFixed(1)}" cy="${c1y.toFixed(1)}" r="${r1}" fill="${cg401C.panel}" fill-opacity="0.45" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(c1x, c1y, O1X, c1y, cg401C.amber, 2.4))
  p.push(cg401Line(c1x, c1y, c1x, O1Y, cg401C.amber, 2.4))
  p.push(cg401Halo(c1x - 34, c1y - 12, 'r = 4', 11, cg401C.amber, 'middle', '700'))
  p.push(cg401Halo(c1x + 8, c1y - 12, 'r = 4', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Right(O1X, c1y, 1, 0, 0, -1, 10))
  p.push(cg401Right(c1x, O1Y, -1, 0, 0, -1, 10))
  p.push(cg401Dot(c1x, c1y, cg401C.violet, 6))
  p.push(cg401Halo(c1x + 10, c1y - 16, 'centre (4, 4) = (a, a)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(O1X, c1y, cg401C.blue, 5.5))
  p.push(cg401Halo(O1X + 12, c1y + 18, 'touches (0, 4)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Dot(c1x, O1Y, cg401C.blue, 5.5))
  p.push(cg401Halo(c1x + 12, O1Y - 12, 'touches (4, 0)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Rect(30, 418, 356, 36, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(208, 441, 'x² + y² − 8x − 8y + 16 = 0', 12, cg401C.ink, 'middle', '700'))
  /* right panel: x-axis only */
  const O2X = 520, O2Y = 320, u2 = 28
  cg401Axes(p, O2X, O2Y, u2, 760, 400, -1, 8, -1, 5)
  const c2x = X41(O2X, u2, 5), c2y = Y41(O2Y, u2, 3), r2 = 3 * u2
  p.push(`<circle cx="${c2x.toFixed(1)}" cy="${c2y.toFixed(1)}" r="${r2}" fill="${cg401C.panel}" fill-opacity="0.45" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(c2x, c2y, c2x, O2Y, cg401C.amber, 2.4))
  p.push(cg401Halo(c2x + 10, c2y + 44, 'r = 3', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Right(c2x, O2Y, -1, 0, 0, -1, 10))
  p.push(cg401Dot(c2x, c2y, cg401C.violet, 6))
  p.push(cg401Halo(c2x + 8, c2y - 14, 'centre (5, 3)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(c2x, O2Y, cg401C.blue, 5.5))
  p.push(cg401Halo(c2x + 10, O2Y - 12, 'touches (5, 0)', 11, cg401C.blue, 'start', '700'))
  /* the clear gap to the y-axis */
  p.push(cg401Line(O2X, c2y, c2x - r2, c2y, cg401C.red, 2, '5 4'))
  p.push(cg401Halo(O2X + 66, c2y - 12, 'gap 2 > 0: clears the y-axis', 10.5, cg401C.red, 'start', '700'))
  p.push(cg401Rect(414, 418, 322, 36, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(575, 441, 'x² + y² − 10x − 6y + 25 = 0', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 470, title, desc, p)
}

/* BODY F3 — the reality trichotomy strip: real circle (centre (1, 1), r² = 6),
 * the pinned point circle x²+y²−4x+6y+13=0 at (2, −3), and the pinned
 * imaginary x²+y²+2x−2y+8=0 with r² = −6. */
const cg401F3 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg401Txt(380, 20, 'THE REALITY TRICHOTOMY — ONE NUMBER, r² = g² + f² − c, THREE VERDICTS', 12.5, cg401C.ink, 'middle', '700'))
  const cards: Array<[number, string, string]> = [
    [20, 'REAL CIRCLE', 'r² > 0'],
    [264, 'POINT CIRCLE', 'r² = 0'],
    [508, 'IMAGINARY', 'r² < 0'],
  ]
  cards.forEach(([cx, head, verdict]) => {
    p.push(cg401Rect(cx, 42, 232, 344, cg401C.panel, 0.5, cg401C.sec, 1.6))
    p.push(cg401Txt(cx + 116, 68, head, 12.5, cg401C.ink, 'middle', '700'))
    p.push(cg401Badge(cx + 30, 64, verdict, cg401C.amber))
  })
  /* card 1: a real circle, centre (1, 1), r² = 6 */
  const o1x = 136, o1y = 258, u1 = 28
  cg401Axes(p, o1x, o1y, u1, 252, 386, -2, 4, -3, 3)
  const r1 = Math.sqrt(6) * u1
  p.push(`<circle cx="${(o1x + u1).toFixed(1)}" cy="${(o1y - u1).toFixed(1)}" r="${r1.toFixed(1)}" fill="${cg401C.panel}" fill-opacity="0.5" stroke="${cg401C.green}" stroke-width="2.8"/>`)
  p.push(cg401Dot(o1x + u1, o1y - u1, cg401C.violet, 5))
  p.push(cg401Halo(o1x + u1 + 8, o1y - u1 + 4, '(1, 1)', 10.5, cg401C.violet, 'start', '700'))
  p.push(cg401Txt(136, 356, 'x² + y² − 2x − 2y − 4 = 0', 11, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(136, 374, 'r² = 1 + 1 + 4 = 6 > 0', 10.5, cg401C.mid, 'middle'))
  /* card 2: the pinned point circle at (2, −3) */
  const o2x = 380, o2y = 210, u2 = 28
  cg401Axes(p, o2x, o2y, u2, 496, 386, -2, 4, -5, 3)
  const p2x = o2x + 2 * u2, p2y = o2y + 3 * u2
  p.push(`<circle cx="${p2x.toFixed(1)}" cy="${p2y.toFixed(1)}" r="4.5" fill="${cg401C.violet}"/>`)
  p.push(`<circle cx="${p2x.toFixed(1)}" cy="${p2y.toFixed(1)}" r="11" fill="none" stroke="${cg401C.violet}" stroke-width="1.6" stroke-dasharray="3 3"/>`)
  p.push(cg401Halo(p2x + 16, p2y + 4, 'the single point (2, −3)', 10.5, cg401C.violet, 'start', '700'))
  p.push(cg401Txt(380, 356, 'x² + y² − 4x + 6y + 13 = 0', 11, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(380, 374, 'r² = 4 + 9 − 13 = 0', 10.5, cg401C.mid, 'middle'))
  /* card 3: the pinned imaginary circle, centre (−1, 1) */
  const o3x = 624, o3y = 258, u3 = 28
  cg401Axes(p, o3x, o3y, u3, 740, 386, -3, 3, -3, 3)
  const c3x = o3x - u3, c3y = o3y - u3
  p.push(`<circle cx="${c3x.toFixed(1)}" cy="${c3y.toFixed(1)}" r="52" fill="none" stroke="${cg401C.red}" stroke-width="2" stroke-dasharray="6 5"/>`)
  p.push(cg401Line(c3x - 40, c3y - 40, c3x + 40, c3y + 40, cg401C.red, 2.2))
  p.push(cg401Line(c3x - 40, c3y + 40, c3x + 40, c3y - 40, cg401C.red, 2.2))
  p.push(cg401Dot(c3x, c3y, cg401C.violet, 5))
  p.push(cg401Halo(c3x + 8, c3y - 10, 'centre (−1, 1)', 10.5, cg401C.violet, 'start', '700'))
  p.push(cg401Txt(624, 356, 'x² + y² + 2x − 2y + 8 = 0', 11, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(624, 374, 'r² = 1 + 1 − 8 = −6 < 0', 10.5, cg401C.red, 'middle', '700'))
  p.push(cg401Txt(380, 416, 'positive: a genuine curve · zero: the curve shrinks to one point · negative: no real circle at all', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 430, title, desc, p)
}

/* BODY F4 — the three-point circle build: W4 points (0, 0), (4, 0), (0, 3);
 * circle x²+y²−4x−3y=0, centre (2, 3/2), r = 5/2, right angle at the origin,
 * hypotenuse AB as diameter. u = 70. */
const cg401F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 260, OY = 430, u = 70
  p.push(cg401Txt(380, 20, 'THREE POINTS DETERMINE ONE CIRCLE — THE RIGHT-ANGLE READ', 13, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 560, -2, 6, -2, 5)
  const O = [X41(OX, u, 0), Y41(OY, u, 0)]
  const A = [X41(OX, u, 4), Y41(OY, u, 0)]
  const B = [X41(OX, u, 0), Y41(OY, u, 3)]
  const C = [X41(OX, u, 2), Y41(OY, u, 1.5)]
  p.push(`<circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="${2.5 * u}" fill="none" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Poly([O as [number, number], A as [number, number], B as [number, number]], cg401C.panel, 0.55, cg401C.blue, 2.2))
  p.push(cg401Right(O[0], O[1], 1, 0, 0, -1, 14))
  p.push(cg401Line(A[0], A[1], B[0], B[1], cg401C.amber, 2.6, '7 5'))
  p.push(cg401Halo(430, 300, 'hypotenuse AB = diameter 5', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Line(C[0], C[1], B[0], B[1], cg401C.violet, 2.2, '4 4'))
  p.push(cg401Halo(330, 246, 'r = 5/2', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(C[0], C[1], cg401C.violet, 6))
  p.push(cg401Halo(C[0] + 12, C[1] + 18, 'C (2, 3/2)', 11.5, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(O[0], O[1], cg401C.blue, 5.5))
  p.push(cg401Halo(O[0] - 12, O[1] + 20, 'O (0, 0)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Dot(A[0], A[1], cg401C.blue, 5.5))
  p.push(cg401Halo(A[0] + 10, A[1] + 20, 'A (4, 0)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Dot(B[0], B[1], cg401C.blue, 5.5))
  p.push(cg401Halo(B[0] - 10, B[1] - 10, 'B (0, 3)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Rect(440, 36, 300, 36, cg401C.panel, 0.75, cg401C.green, 1.8))
  p.push(cg401Txt(590, 59, 'x² + y² − 4x − 3y = 0', 12.5, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(380, 548, 'the angle at O is 90°, so AB — the side opposite it — is a diameter: centre = midpoint (2, 3/2), r = 5/2', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 560, title, desc, p)
}

/* BODY F5 — the diameter form: W5 endpoints A(1, 2), B(5, 6); circle
 * x²+y²−6x−8y+17=0, centre (3, 4), r² = 8; witness P(5, 2) with PA ⊥ PB.
 * u = 52. */
const cg401F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 230, OY = 380, u = 52
  p.push(cg401Txt(380, 20, 'THE DIAMETER FORM — THE RIGHT ANGLE RIDES ON THE CIRCUMFERENCE', 13, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 460, -2, 8, -2, 8)
  const A = [X41(OX, u, 1), Y41(OY, u, 2)]
  const B = [X41(OX, u, 5), Y41(OY, u, 6)]
  const P = [X41(OX, u, 5), Y41(OY, u, 2)]
  const C = [X41(OX, u, 3), Y41(OY, u, 4)]
  p.push(`<circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="${(Math.sqrt(8) * u).toFixed(1)}" fill="none" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(A[0], A[1], B[0], B[1], cg401C.violet, 3.4))
  p.push(cg401Line(A[0], A[1], P[0], P[1], cg401C.blue, 2.6))
  p.push(cg401Line(P[0], P[1], B[0], B[1], cg401C.blue, 2.6))
  p.push(cg401Right(P[0], P[1], -1, 0, 0, -1, 12))
  p.push(cg401Dot(C[0], C[1], cg401C.amber, 6))
  p.push(cg401Halo(C[0] + 12, C[1] - 8, 'C (3, 4) — the midpoint', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Dot(A[0], A[1], cg401C.violet, 6))
  p.push(cg401Halo(A[0] - 10, A[1] + 20, 'A (1, 2)', 11, cg401C.violet, 'end', '700'))
  p.push(cg401Dot(B[0], B[1], cg401C.violet, 6))
  p.push(cg401Halo(B[0] + 10, B[1] - 8, 'B (5, 6)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(P[0], P[1], cg401C.blue, 6))
  p.push(cg401Halo(P[0] + 12, P[1] + 18, 'P (5, 2)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Halo(300, 96, 'diameter AB = 4√2', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Rect(60, 402, 640, 36, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(380, 425, '(x − 1)(x − 5) + (y − 2)(y − 6) = 0, i.e. x² + y² − 6x − 8y + 17 = 0, r² = 8', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 460, title, desc, p)
}

/* BODY F6 — the parametric wheel: W7 on the W1 circle, centre (3, −2), r = 5;
 * spokes at θ = π/2 → (3, 3), θ = π → (−2, −2), θ = 60° → (11/2, −2 + 5√3/2).
 * u = 40. */
const cg401F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40
  p.push(cg401Txt(380, 20, 'THE PARAMETRIC WHEEL — θ IS THE ANGLE AT THE CENTRE', 13, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 620, -4, 9, -7, 5)
  const CX = X41(OX, u, 3), CY = Y41(OY, u, -2)
  p.push(`<circle cx="${CX.toFixed(1)}" cy="${CY.toFixed(1)}" r="${5 * u}" fill="none" stroke="${cg401C.green}" stroke-width="3"/>`)
  /* the reference direction: the positive x-direction from the centre */
  p.push(cg401Line(CX, CY, CX + 5 * u, CY, cg401C.sec, 2, '6 5'))
  p.push(cg401Halo(CX + 5 * u - 8, CY + 20, 'θ measured from this reference', 10.5, cg401C.sec, 'end', '700'))
  /* spokes */
  const spoke = (th: number): Array<[number, number]> => {
    const px = CX + 5 * u * Math.cos(th)
    const py = CY - 5 * u * Math.sin(th)
    return [[px, py] as [number, number]]
  }
  const s60 = spoke(Math.PI / 3)[0]
  const s90 = spoke(Math.PI / 2)[0]
  const s180 = spoke(Math.PI)[0]
  p.push(cg401Line(CX, CY, s60[0], s60[1], cg401C.amber, 2.8))
  p.push(cg401Line(CX, CY, s90[0], s90[1], cg401C.amber, 2.8))
  p.push(cg401Line(CX, CY, s180[0], s180[1], cg401C.amber, 2.8))
  /* angle arcs from the reference */
  p.push(`<path d="M ${(CX + 44).toFixed(1)} ${CY} A 44 44 0 0 0 ${(CX + 22).toFixed(1)} ${(CY - 38.1).toFixed(1)}" fill="none" stroke="${cg401C.red}" stroke-width="2"/>`)
  p.push(`<path d="M ${(CX + 56).toFixed(1)} ${CY} A 56 56 0 0 0 ${CX} ${(CY - 56).toFixed(1)}" fill="none" stroke="${cg401C.red}" stroke-width="2"/>`)
  p.push(`<path d="M ${(CX + 68).toFixed(1)} ${CY} A 68 68 0 0 0 ${(CX - 68).toFixed(1)} ${CY}" fill="none" stroke="${cg401C.red}" stroke-width="2"/>`)
  p.push(cg401Halo(CX + 62, CY - 30, '60°', 10.5, cg401C.red, 'start', '700'))
  p.push(cg401Halo(CX - 30, CY - 62, '90°', 10.5, cg401C.red, 'middle', '700'))
  p.push(cg401Halo(CX - 74, CY - 12, '180°', 10.5, cg401C.red, 'end', '700'))
  /* points */
  p.push(cg401Dot(CX, CY, cg401C.violet, 6))
  p.push(cg401Halo(CX + 10, CY + 20, 'centre (3, −2)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(s90[0], s90[1], cg401C.blue, 6))
  p.push(cg401Halo(s90[0] + 12, s90[1] + 4, 'P(π/2) = (3, 3)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Dot(s180[0], s180[1], cg401C.blue, 6))
  p.push(cg401Halo(s180[0] - 10, s180[1] + 20, 'P(π) = (−2, −2)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Dot(s60[0], s60[1], cg401C.blue, 6))
  p.push(cg401Line(s60[0], s60[1], 596, 158, cg401C.light, 1.4, '3 3'))
  p.push(cg401Halo(596, 150, 'P(60°) = (11/2, −2 + 5√3/2)', 11, cg401C.blue, 'middle', '700'))
  p.push(cg401Rect(30, 36, 330, 36, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(195, 59, 'x = 3 + 5cosθ,  y = −2 + 5sinθ', 12.5, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(380, 608, 'offsets 5cos60° = 5/2 and 5sin60° = 5√3/2: (5/2)² + (5√3/2)² = 25 — every θ lands exactly on the circle', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 620, title, desc, p)
}

/* SOLUTION QF1 — L3 construction: circle touching the y-axis with centre on
 * y = 2 through (3, 4): centre (13/6, 2), r = 13/6, touch (0, 2). u = 70. */
const cg401QF1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 360, u = 70
  p.push(cg401Txt(380, 20, 'SOLUTION DIAGRAM: ONE Y-AXIS TOUCH, ONE GIVEN POINT, CENTRE ON y = 2', 12.5, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 480, -1, 6, -1, 4)
  const a = 13 / 6
  const CX = X41(OX, u, a), CY = Y41(OY, u, 2), R = a * u
  p.push(`<circle cx="${CX.toFixed(1)}" cy="${CY.toFixed(1)}" r="${R.toFixed(1)}" fill="${cg401C.panel}" fill-opacity="0.45" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(OX - 60, CY, X41(OX, u, 5.2), CY, cg401C.light, 1.6, '5 4'))
  p.push(cg401Line(CX, CY, OX, CY, cg401C.amber, 2.6))
  p.push(cg401Halo(CX - 60, CY - 12, 'r = 13/6', 11, cg401C.amber, 'middle', '700'))
  p.push(cg401Right(OX, CY, 1, 0, 0, -1, 10))
  p.push(cg401Line(CX, CY, X41(OX, u, 3), Y41(OY, u, 4), cg401C.amber, 2.6))
  p.push(cg401Halo(400, 128, 'also r = 13/6', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Dot(CX, CY, cg401C.violet, 6))
  p.push(cg401Halo(CX + 10, CY + 20, 'centre (13/6, 2)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(OX, CY, cg401C.blue, 5.5))
  p.push(cg401Halo(OX + 12, CY + 18, 'touches (0, 2)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, 3), Y41(OY, u, 4), cg401C.blue, 5.5))
  p.push(cg401Halo(X41(OX, u, 3) - 4, Y41(OY, u, 4) - 10, '(3, 4)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Rect(60, 420, 640, 36, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(380, 443, 'x² + y² − (13/3)x − 4y + 4 = 0 — the y-axis is tangent, since x = 0 leaves (y − 2)² = 0', 11.5, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 480, title, desc, p)
}

/* SOLUTION QF2 — L4 graph: x²+y²−8x−4y+12=0, centre (4, 2), r = 2√2,
 * x-intercepts (2, 0) and (6, 0), no y-intercepts. u = 56. */
const cg401QF2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 140, OY = 330, u = 56
  p.push(cg401Txt(380, 20, 'SOLUTION DIAGRAM: THE CIRCLE THAT CUTS ONE AXIS AND MISSES THE OTHER', 12.5, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 470, -1, 10, -1, 4)
  const CX = X41(OX, u, 4), CY = Y41(OY, u, 2), R = Math.sqrt(8) * u
  p.push(`<circle cx="${CX.toFixed(1)}" cy="${CY.toFixed(1)}" r="${R.toFixed(1)}" fill="${cg401C.panel}" fill-opacity="0.45" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(CX, CY, X41(OX, u, 2), OY, cg401C.amber, 2.2))
  p.push(cg401Line(CX, CY, X41(OX, u, 6), OY, cg401C.amber, 2.2))
  p.push(cg401Line(X41(OX, u, 2), OY, X41(OX, u, 6), OY, cg401C.blue, 2.6, '7 5'))
  p.push(cg401Halo(X41(OX, u, 4), OY - 12, 'length 4 = 2√(g² − c)', 11, cg401C.blue, 'middle', '700'))
  p.push(cg401Dot(CX, CY, cg401C.violet, 6))
  p.push(cg401Halo(CX + 10, CY - 10, 'centre (4, 2)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, 2), OY, cg401C.blue, 5.5))
  p.push(cg401Halo(X41(OX, u, 2) - 8, OY + 22, '(2, 0)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Dot(X41(OX, u, 6), OY, cg401C.blue, 5.5))
  p.push(cg401Halo(X41(OX, u, 6) + 8, OY + 22, '(6, 0)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Line(OX, CY, CX - R, CY, cg401C.red, 2, '5 4'))
  p.push(cg401Halo(OX + 8, CY - 12, 'gap 4 > 2√2', 10.5, cg401C.red, 'start', '700'))
  p.push(cg401Rect(60, 404, 640, 42, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(380, 421, 'r² = 16 + 4 − 12 = 8, r = 2√2 ≈ 2.83: it cuts the x-axis (distance 2 < 2.83)', 11.5, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(380, 439, 'but f² − c = 4 − 12 < 0 — it never reaches the y-axis', 11, cg401C.mid, 'middle'))
  return cg401Svg(760, 470, title, desc, p)
}

/* SOLUTION QF3 — L5 graph: the unique circle through (2, 3), (6, 7) centred
 * on the x-axis: centre (9, 0), r = √58, x²+y²−18x+23=0; the perpendicular
 * bisector y = −x + 9 meets the x-axis exactly at the centre. u = 30. */
const cg401QF3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 110, OY = 310, u = 30
  p.push(cg401Txt(380, 20, 'SOLUTION DIAGRAM: CENTRE ON THE x-AXIS, PINNED BY THE PERPENDICULAR BISECTOR', 12.5, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 600, -2, 21, -8, 9)
  const CX = X41(OX, u, 9), CY = Y41(OY, u, 0), R = Math.sqrt(58) * u
  p.push(`<circle cx="${CX.toFixed(1)}" cy="${CY.toFixed(1)}" r="${R.toFixed(1)}" fill="none" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(X41(OX, u, 2), Y41(OY, u, 7), X41(OX, u, 11), Y41(OY, u, -2), cg401C.teal, 2.2, '6 5'))
  p.push(cg401Halo(X41(OX, u, 2) + 6, Y41(OY, u, 7) - 10, 'perpendicular bisector y = −x + 9', 10.5, cg401C.teal, 'start', '700'))
  p.push(cg401Line(CX, CY, X41(OX, u, 2), Y41(OY, u, 3), cg401C.amber, 2.6))
  p.push(cg401Line(CX, CY, X41(OX, u, 6), Y41(OY, u, 7), cg401C.amber, 2.6))
  p.push(cg401Halo(490, 220, 'r = √58 — both spokes equal', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Dot(CX, CY, cg401C.violet, 6))
  p.push(cg401Halo(CX + 12, CY + 20, 'centre (9, 0)', 11.5, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, 2), Y41(OY, u, 3), cg401C.blue, 5.5))
  p.push(cg401Halo(X41(OX, u, 2) - 10, Y41(OY, u, 3) + 6, '(2, 3)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Dot(X41(OX, u, 6), Y41(OY, u, 7), cg401C.blue, 5.5))
  p.push(cg401Halo(X41(OX, u, 6) + 10, Y41(OY, u, 7) - 8, '(6, 7)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Rect(80, 556, 600, 34, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(380, 578, 'x² + y² − 18x + 23 = 0 — bisector meets the x-axis once, so the circle is unique', 11.5, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 600, title, desc, p)
}
