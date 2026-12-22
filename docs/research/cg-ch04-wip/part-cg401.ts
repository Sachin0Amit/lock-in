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

/* SEAT 4.1 STAGE B — the Lesson object. Tags (4.1)-(4.10) partitioned to this
 * seat; quiz key 42123 (probed FREE vs the whole library); every number is a
 * pinned witness of scripts/pin_check_cg4.py (170/170 GREEN). */

export const lessonCg401: Lesson = {
  id: 'cg-circle-equation-all-forms',
  number: '4.1',
  title: 'The Equation of a Circle in All Its Forms',
  concepts: ['the centre–radius form', 'circles touching the axes', 'the general form and its reality trichotomy', 'the diameter form', 'three-point circles', 'the parametric form'],
  objectives: [
    'Derive the centre–radius form $(x-h)^2 + (y-k)^2 = r^2$ from the locus definition, expand it fluently into the general form, and certify the pinned W1 circle — centre (3, −2), r = 5 — as x² + y² − 6x + 4y − 12 = 0 by verifying all four witness points (−1, 1), (7, 1), (3, 3) and (−2, −2) on it by direct substitution',
    'Build circles touching the axes from the single geometric fact that the radius equals the distance from the centre to the axis: the both-axes costume of W2 (centre (4, 4), r = 4, x² + y² − 8x − 8y + 16 = 0, contacts (0, 4) and (4, 0)), the one-axis costume of W3 (centre (5, 3), r = 3, x² + y² − 10x − 6y + 25 = 0), and the touching-both-axes-plus-a-point quadratic a² − 6a + 5 = 0 that answers twice with r = 1 and r = 5',
    'Convert any circle to the general form x² + y² + 2gx + 2fy + c = 0, recover the centre (−g, −f) and r² = g² + f² − c by completing the square, apply the axis-intercept lengths 2√(g² − c) and 2√(f² − c), and enforce the reality trichotomy honestly on the pinned W6 pair: the point circle x² + y² − 4x + 6y + 13 = 0 collapsed to (2, −3), and the imaginary x² + y² + 2x − 2y + 8 = 0 with r² = −6, where the only truthful verdict is that no real circle exists',
    'Produce the diameter form (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0 from Thales’ right-angle theorem, verify the pinned W5 circle through (1, 2) and (5, 6) — x² + y² − 6x − 8y + 17 = 0, centre (3, 4), r² = 8 — and deploy it to construct smallest circles, as in the engine witness through (2, 3) and (6, 7): x² + y² − 8x − 10y + 33 = 0, centre (4, 5), r² = 8, with the gap 4√2 as diameter',
    'Determine a circle through three non-collinear points by undetermined coefficients — three linear equations in g, f, c — landing the pinned W4 circle through (0, 0), (4, 0), (0, 3): x² + y² − 4x − 3y = 0, centre (2, 3/2), r = 5/2, and read the same circle instantly from the right-angle shortcut that makes the hypotenuse a diameter',
    'Parametrize any circle as P(θ) = (h + r cos θ, k + r sin θ) — on the W1 circle, P(θ) = (3 + 5cos θ, −2 + 5sin θ) with the pinned values P(π/2) = (3, 3), P(π) = (−2, −2) and P(60°) = (11/2, −2 + 5√3/2), whose offsets satisfy (5/2)² + (5√3/2)² = 25 — recover the Cartesian equation by square-and-add, and keep θ anchored at the centre, never at the origin',
  ],
  prerequisites: ['cg-rotation-of-axes-and-the-invariants', 'cg-the-family-of-lines'],
  sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — closing ch.3, opening the circle      */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Chapter 3 closed with an assembly: lesson 3.1 taught one second-degree equation to speak for two lines, lesson 3.2 taught the pair to be measured — angles, bisectors, the perpendicularity test $a + b = 0$ — and lesson 3.3 taught the pair to be manufactured by homogenization. That toolkit now meets its first customer. The circle is the gentlest conic in existence: its general equation carries equal coefficients on $x^2$ and $y^2$ and no $xy$ term at all, so the pair-of-lines machinery is never needed in anger. What replaces it is something better — symmetry. The circle is geometry’s most symmetric figure, and this chapter’s promise is that the symmetry is not just visible but COMPUTABLE: every question about a circle — where is its centre, how large is it, does it touch an axis, does it pass through given points, where exactly is the point at angle 60° — collapses to arithmetic you can execute in lines.',
    },
    {
      kind: 'para',
      text: 'This first lesson answers the founding question: what is the EQUATION of a circle? The answer arrives in six costumes, and the lesson’s plan is to fit you for all of them. The centre–radius form starts from the definition itself. The axis-touching forms exploit the moment a circle leans on a coordinate axis. The general form packs everything into three numbers $g$, $f$, $c$ and hands back the centre, the radius and — when that radius squared goes zero or negative — the honest trichotomy of real, point and imaginary circles. The diameter form builds a circle from two points and a right angle. Three given points pin a circle down by three linear equations. And the parametric form sets the whole curve in motion with a single angle. Ten numbered equations ((4.1) through (4.10)) carry the forms; five worked illustrations and an eleven-question ladder rehearse them. By the end, a circle in any costume should convert to any other costume in under a minute.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE DEFINITION AND THE CENTRE–RADIUS FORM                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Definition and the Centre–Radius Form' },
    {
      kind: 'para',
      text: 'Begin where geometry begins: with the definition. A circle is the set of all points in a plane whose distance from a fixed point is a fixed positive number. The fixed point is the centre; the fixed distance is the radius; the plane is our familiar coordinate plane from chapter 1, so “distance” means the distance formula $\\\sqrt{(x_1-x_2)^2 + (y_1-y_2)^2}$ that every locus question in this book has consumed. The whole derivation of the circle’s equation is therefore one sentence long: a variable point $P(x, y)$ belongs to the circle with centre $C(h, k)$ and radius $r$ exactly when the distance $CP$ equals $r$ — and the distance formula turns that sentence into an equation. What is remarkable is not the difficulty but the outcome: the locus of the most symmetric curve in the plane is a quadratic equation of the very same shape chapter 3 taught us to read, minus the cross term.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The circle and its centre–radius equation',
      text: 'A circle is said to be the locus of a point $P(x, y)$ which moves in a plane so that its distance from a fixed point $C(h, k)$ remains equal to a positive constant $r$. The fixed point is called the centre and the constant length the radius of the circle. Thus $P(x, y)$ lies on the circle if and only if $CP = r$, which squares to the centre–radius form $(x-h)^2 + (y-k)^2 = r^2$ — Equation (4.1) below.',
    },
    {
      kind: 'derivation',
      title: 'The centre–radius equation from the locus definition',
      statement: 'Claim: the set of points $P(x, y)$ whose distance from the fixed point $C(h, k)$ equals the positive constant $r$ is exactly the curve $(x - h)^2 + (y - k)^2 = r^2$.',
      steps: [
        {
          label: 'State the locus condition',
          explanation: 'The definition says: distance from $C$ equals $r$. Write it with the distance formula — every locus in this book starts by translating its defining sentence into coordinates.',
          formula: 'CP = \\sqrt{(x - h)^2 + (y - k)^2} = r',
        },
        {
          label: 'Square both sides',
          explanation: 'Both sides are non-negative, so squaring is reversible: no point enters or leaves the locus. What remains is the simplest quadratic in the book.',
          formula: '(x - h)^2 + (y - k)^2 = r^2',
        },
        {
          label: 'Expand and inspect the signature',
          explanation: 'Expanding shows equal unit coefficients on $x^2$ and $y^2$ and no $xy$ term — the algebraic signature that will identify a circle inside any second-degree equation for the rest of the chapter.',
          formula: 'x^2 + y^2 - 2hx - 2ky + (h^2 + k^2 - r^2) = 0',
        },
      ],
      result: 'Equation (4.1) is the centre–radius form. On the pinned witness: centre (3, −2) with r = 5 reads $(x-3)^2 + (y+2)^2 = 25$, which expands to x² + y² − 6x + 4y − 12 = 0 — and all four witness points of the figure below satisfy that equation exactly.',
    },
    {
      kind: 'equation',
      latex: '(x - h)^2 + (y - k)^2 = r^2 \\qquad \\text{centre } C(h, k), \\text{ radius } r > 0 \\tag{4.1}',
      note: 'The centre–radius form — the definition turned into algebra. Engine witness W1: centre (3, −2), r = 5 gives (x − 3)² + (y + 2)² = 25, which expands to x² + y² − 6x + 4y − 12 = 0.',
    },
    {
      kind: 'para',
      text: 'Two special cases deserve names before we move on. When the centre sits at the origin — $h = k = 0$ — Equation (4.1) collapses to the shortest circle equation in existence, and it is worth memorizing as a reflex. And when two circles share a centre but differ in radius they are called concentric: for a fixed centre $(h, k)$ the equations $(x-h)^2 + (y-k)^2 = r_1^2$ and $(x-h)^2 + (y-k)^2 = r_2^2$ describe nested rings, a picture the later sections of this chapter (families, coaxal systems) will mine deliberately. Notice what the centre–radius form optimizes for: it wears the geometry on its sleeve. Given the form, you can READ the centre and radius without any computation; the other costumes of this lesson trade away that immediacy to gain something else — solvability from data.',
    },
    {
      kind: 'equation',
      latex: 'x^2 + y^2 = r^2 \\qquad \\text{the origin-centred circle} \\tag{4.2}',
      note: 'The origin-centred special case h = k = 0. Engine witness: x² + y² = 25 is the circle of radius 5 about the origin — the same curve chapter 3 homogenized against x + y = 5 to get the pair xy = 0.',
    },
    {
      kind: 'para',
      text: 'Now the pinned witness in full, because the habit it rehearses — verify the curve on its points — is the honesty test this whole chapter runs. Take centre $(3, -2)$ and $r = 5$. Equation (4.1) reads $(x-3)^2 + (y+2)^2 = 25$; expanding, $x^2 - 6x + 9 + y^2 + 4y + 4 = 25$ collects to $x^2 + y^2 - 6x + 4y - 12 = 0$. Four points are pinned on this circle: $(-1, 1)$, $(7, 1)$, $(3, 3)$ and $(-2, -2)$. Substituting each: $(-1, 1)$ gives $1 + 1 + 6 + 4 - 12 = 0$; $(7, 1)$ gives $49 + 1 - 42 + 4 - 12 = 0$; $(3, 3)$ gives $9 + 9 - 18 + 12 - 12 = 0$; $(-2, -2)$ gives $4 + 4 + 12 - 8 - 12 = 0$. All four vanish exactly. Notice also what the four points reveal structurally: the first two share $y = 1$ and are the endpoints of a horizontal chord — the circle cuts the line $y = 1$ in exactly those two points — while $(3, 3)$ is the topmost point (directly above the centre by the radius) and $(-2, -2)$ is the leftmost (directly left of the centre by the radius).',
    },
    {
      kind: 'figure',
      caption: 'The W1 circle, centre (3, −2), r = 5, in its centre–radius costume: the badge carries (x − 3)² + (y + 2)² = 25, and all four pinned witness points are marked — the horizontal chord through (−1, 1) and (7, 1), the top point (3, 3), the leftmost point (−2, −2). One radius spoke is drawn to (7, 1); every witness sits exactly 5 units from C, so any of them could have worn the spoke. The substitution checks in the text are this picture done in arithmetic.',
      svg: cg401F1(
        'The centre–radius anatomy of the W1 circle: centre (3, −2), radius 5, and its four witness points',
        'A coordinate frame with the circle of radius 5 centred at C(3, −2); the equation badge (x − 3)² + (y + 2)² = 25; an amber radius spoke from C to the witness point (7, 1); a dashed teal chord joining (−1, 1) and (7, 1); and violet dots with labels at the four witness points (−1, 1), (7, 1), (3, 3) and (−2, −2), each exactly five units from the centre.',
      ),
    },
    {
      kind: 'para',
      text: 'The figure above is worth a second look for the reading habit it teaches. A circle equation and its curve say the same thing twice, in two different languages: a point lies on the curve exactly when its coordinates satisfy the equation. That biconditional runs both ways, and each direction is a different skill. Forward: given the equation, produce points — pick any $x$, solve for $y$, or (much faster) use the parametric costume of the last section. Backward: given a point, test it — substitute, and the two-second arithmetic either lands the point on the curve or exiles it. The four witnesses above were chosen to exercise the backward direction, and every exercise in this lesson’s ladder ends the same way: with a verification, because an answer that cannot survive substitution was never an answer.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why squaring the locus condition loses nothing',
      text: 'A cautious reader asks: when CP = r is squared to (x − h)² + (y − k)² = r², could stray solutions creep in? No — both sides are non-negative real numbers, and squaring is a one-to-one move on such numbers: a² = b² with a, b ≥ 0 forces a = b. Contrast the classic caution elsewhere in algebra, where squaring an equation like x = −2 under a square root can manufacture impostor solutions. Here the geometry guards itself: distance is never negative, radius is defined positive, and the squared equation’s solution set is exactly the defined locus. This is why the circle is the cleanest locus in the book.',
    },

    /* -------------------------------------------------------------- */
    /* 2. CIRCLES TOUCHING THE AXES                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Circles Touching the Axes' },
    {
      kind: 'para',
      text: 'The centre–radius form earns its keep the moment a circle is forced to lean on a coordinate axis, because touching an axis pins one coordinate of the centre to the radius itself. The governing fact is one line of geometry: the distance from a point $(\\alpha, \\beta)$ to the x-axis is $|\\beta|$ and to the y-axis is $|\\alpha|$ — perpendicular distances, measured along the dropped perpendicular. A circle touches a line exactly when that distance equals the radius: close enough to reach, too disciplined to cross. So a circle touching the x-axis with centre $(\\alpha, \\beta)$ must have $r = |\\beta|$, and touching the y-axis must have $r = |\\alpha|$. Every “circle touching the axis” problem in this book — and there are many, in examinations and in engineering alike — is this single sentence wearing different clothes. The two pinned witnesses below exercise the two most examined versions.',
    },
    {
      kind: 'equation',
      latex: '(x - a)^2 + (y - a)^2 = a^2 \\qquad \\text{touches both axes, centre } (a, a), \\text{ radius } |a| \\tag{4.3}',
      note: 'The both-axes costume (first-quadrant sign pattern). Engine witness W2: centre (4, 4), r = 4 gives x² + y² − 8x − 8y + 16 = 0 — check g² + f² − c = 16 + 16 − 16 = 16 = r²; contacts (0, 4) and (4, 0).',
    },
    {
      kind: 'para',
      text: 'Touching BOTH axes at once is the strongest demand, and it spends all its freedom on one number. The centre must sit at distance $r$ from each axis, so in the first quadrant it is forced to $(a, a)$ with radius $a$ — Equation (4.3), whose expansion $x^2 + y^2 - 2ax - 2ay + a^2 = 0$ shows the charming feature that the linear coefficients are equal and the constant is their half-square. Run the pinned witness: centre $(4, 4)$, $r = 4$ gives $(x-4)^2 + (y-4)^2 = 16$, expanding to $x^2 + y^2 - 8x - 8y + 16 = 0$. The contacts are where the dropped perpendiculars land: on the x-axis at $(4, 0)$ — directly below the centre — and on the y-axis at $(0, 4)$ — directly left. Verify both by substitution: $(4, 0)$ gives $16 + 0 - 32 - 0 + 16 = 0$ and $(0, 4)$ gives $0 + 16 - 0 - 32 + 16 = 0$. And cross-check through the general form’s lens: $g = f = -4$, $c = 16$, so $r^2 = g^2 + f^2 - c = 16 + 16 - 16 = 16$ — the geometry and the algebra agree to the last digit.',
    },
    {
      kind: 'para',
      text: 'Touching just ONE axis is looser, and the looseness is informative. A circle touching the x-axis keeps its radius equal to the y-coordinate of its centre while the x-coordinate roams free: centre $(5, 3)$ with radius 3 is the pinned witness W3, $(x-5)^2 + (y-3)^2 = 9$, expanding to $x^2 + y^2 - 10x - 6y + 25 = 0$. The contact is $(5, 0)$ — verify: $25 + 0 - 50 - 0 + 25 = 0$ — and the algebraic cross-check gives $r^2 = 25 + 9 - 25 = 9$ as it must. What has the circle NOT promised? Nothing about the y-axis: here the centre sits 5 units from it while the radius is only 3, so the circle misses the y-axis by a visible gap of $5 - 3 = 2$. That asymmetry — one axis kissed, one axis cleared — is exactly the situation the intercept formula of the next section will measure with a square root, and the honest negative $f^2 - c < 0$ there is this section’s geometric gap wearing algebra.',
    },
    {
      kind: 'equation',
      latex: '(x - \\alpha)^2 + (y - \\beta)^2 = \\beta^2 \\qquad \\text{touches the x-axis (y-axis twin: radius } |\\alpha|\\text{)} \\tag{4.4}',
      note: 'The one-axis costume: the touched axis fixes the radius through the dropped perpendicular. Engine witness W3: centre (5, 3), r = 3 gives x² + y² − 10x − 6y + 25 = 0, touching the x-axis at (5, 0).',
    },
    {
      kind: 'figure',
      caption: 'The axis-touching family side by side. Left: the both-axes costume — centre (4, 4) = (a, a), radius 4, touching the x-axis at (4, 0) and the y-axis at (0, 4), with red right-angle marks showing each dropped perpendicular meeting its axis squarely. Right: the x-axis-only costume — centre (5, 3), radius 3 fixed by the y-coordinate alone, touching at (5, 0) while clearing the y-axis by the visible gap of 2. The badges give both pinned equations; the text verifies every contact by substitution.',
      svg: cg401F2(
        'The axis-touching family: both-axes circle centre (4, 4) r = 4, and x-axis-only circle centre (5, 3) r = 3',
        'Two side-by-side coordinate panels. The left panel shows the circle centred (4, 4) with radius 4, amber radius lines to the contacts (0, 4) on the y-axis and (4, 0) on the x-axis, right-angle marks at both contacts, and the badge x² + y² − 8x − 8y + 16 = 0. The right panel shows the circle centred (5, 3) with radius 3, its radius line down to the contact (5, 0), a red dashed segment marking the gap of 2 to the y-axis, and the badge x² + y² − 10x − 6y + 25 = 0.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — a circle touching both axes and passing through (2, 1): the quadratic that answers twice',
      steps: [
        'Costume: Equation (4.3) — centre $(a, a)$, radius $a$. The extra condition is the point $(2, 1)$, which must satisfy $(2-a)^2 + (1-a)^2 = a^2$.',
        'Expand: $4 - 4a + a^2 + 1 - 2a + a^2 = a^2$, which collapses to $a^2 - 6a + 5 = 0$.',
        'Factor: $(a - 1)(a - 5) = 0$, so $a = 1$ or $a = 5$ — the quadratic answers TWICE.',
        'Both circles: $a = 1$ gives $(x-1)^2 + (y-1)^2 = 1$, i.e. $x^2 + y^2 - 2x - 2y + 1 = 0$; $a = 5$ gives $(x-5)^2 + (y-5)^2 = 25$, i.e. $x^2 + y^2 - 10x - 10y + 25 = 0$.',
        'Verify the point on each: on the first, $(2-1)^2 + (1-1)^2 = 1$ ✓; on the second, $(2-5)^2 + (1-5)^2 = 9 + 16 = 25$ ✓.',
        'Verify the touches: the first touches the x-axis at $(1, 0)$ and the y-axis at $(0, 1)$; the second touches at $(5, 0)$ and $(0, 5)$ — in each case the radius equals the centre coordinate, as Equation (4.3) promises.',
      ],
      answer: 'Two circles: x² + y² − 2x − 2y + 1 = 0 (centre (1, 1), r = 1) and x² + y² − 10x − 10y + 25 = 0 (centre (5, 5), r = 5); the discriminant 36 − 20 = 16 > 0 announced both.',
    },
    {
      kind: 'para',
      text: 'Illustration 1 deserves its own paragraph of reflection, because the TWICE is the point. A circle touching both axes has spent two of its three degrees of freedom (the centre is chained to the diagonal $(a, a)$ and the radius to the same $a$), leaving exactly one unknown — so one more condition, such as passing through a point, should determine it. But the condition is quadratic in $a$, not linear, and a quadratic is entitled to two roots. Geometrically, the point $(2, 1)$ lies between the two tangent families: close enough to the origin to be caught by the small circle $(1, 1)$ of radius 1, and far enough out to sit on the rim of the large one $(5, 5)$ of radius 5. The discriminant $36 - 20 = 16 > 0$ certifies that both are genuine; had it been zero, the point would have been tangent-positioned with a single answer, and negative would have meant no such circle at all. Whenever an examination asks for “the” circle touching both axes through a point, answer honestly with every root — graders explicitly look for the second circle.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'First quadrant, centre (a, a): x² + y² − 2ax − 2ay + a² = 0, touching the x-axis at (a, 0) and the y-axis at (0, a).',
        'Second quadrant, centre (−a, a): x² + y² + 2ax − 2ay + a² = 0, touching the x-axis at (−a, 0) and the y-axis at (0, a).',
        'Fourth quadrant, centre (a, −a): x² + y² − 2ax + 2ay + a² = 0, touching the x-axis at (a, 0) and the y-axis at (0, −a).',
        'Third quadrant, centre (−a, −a): x² + y² + 2ax + 2ay + a² = 0, touching the x-axis at (−a, 0) and the y-axis at (0, −a).',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 3. THE GENERAL FORM AND THE REALITY TRICHOTOMY                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The General Form and the Reality Trichotomy' },
    {
      kind: 'para',
      text: 'Every costume so far has been a dressed-up version of one algebraic object. Expand $(x-h)^2 + (y-k)^2 = r^2$ and what emerges is a second-degree equation with equal unit coefficients on $x^2$ and $y^2$, no $xy$ term, and three honest numbers left over — two linear coefficients and a constant. Those three numbers DESERVE names, because they are the coordinates in which every “determine the circle from data” problem lives. Writing the general form with the factors of 2 placed deliberately — $2g$ on $x$ and $2f$ on $y$ — costs nothing now and repays immediately: completing the square will produce half-linear terms $g$ and $f$ directly, so the centre reads off without a division. This is the same notational courtesy the pair-of-lines chapter extended when it wrote $2hxy$, and it marks the general circle as the line-pair chapter’s peaceful cousin: the matrix story is the same except that the quadratic part has already been diagonalized by the circle’s symmetry.',
    },
    {
      kind: 'equation',
      latex: 'x^2 + y^2 + 2gx + 2fy + c = 0 \\qquad \\text{the general form of the circle} \\tag{4.5}',
      note: 'The general form: equal unit coefficients on x² and y², no xy term, three free numbers g, f, c. Engine witness W1 expanded: x² + y² − 6x + 4y − 12 = 0 has g = −3, f = 2, c = −12.',
    },
    {
      kind: 'derivation',
      title: 'Centre and radius from the general form: completing the square',
      statement: 'Claim: every equation $x^2 + y^2 + 2gx + 2fy + c = 0$ with $g^2 + f^2 - c > 0$ is the circle with centre $(-g, -f)$ and radius $\\sqrt{g^2 + f^2 - c}$.',
      steps: [
        {
          label: 'Group the squares',
          explanation: 'Collect the $x$-terms and the $y$-terms so each pair can absorb its linear part into a perfect square — the oldest trick in the quadratic toolkit, run twice in parallel.',
          formula: '(x^2 + 2gx + g^2) + (y^2 + 2fy + f^2) = g^2 + f^2 - c',
        },
        {
          label: 'Complete both squares',
          explanation: 'Each bracket is now a perfect square: adding $g^2$ and $f^2$ to the left side moved them to the right side, where they join $-c$ with a sign flip. The equation is a centre–radius form in disguise.',
          formula: '(x + g)^2 + (y + f)^2 = g^2 + f^2 - c',
        },
        {
          label: 'Read the geometry and guard it',
          explanation: 'Centre $(-g, -f)$, squared radius $g^2 + f^2 - c$ — but only if that number is POSITIVE. If it is zero the “circle” is one point; if negative, no real point satisfies the equation at all. The guard is the trichotomy of Equation (4.8) below, and it is part of the result, not a footnote.',
          formula: 'C = (-g, -f), \\qquad r^2 = g^2 + f^2 - c',
        },
      ],
      result: 'Centre (−g, −f), r² = g² + f² − c. Witness: x² + y² − 6x + 4y − 12 = 0 gives centre (3, −2) and r² = 9 + 4 + 12 = 25, exactly the W1 circle rebuilt from its own coefficients.',
    },
    {
      kind: 'equation',
      latex: 'C(-g, -f), \\qquad r^2 = g^2 + f^2 - c \\qquad \\text{the centre and radius reads} \\tag{4.6}',
      note: 'The two reads every circle problem eventually runs. Engine witnesses: W1 gives centre (3, −2), r² = 25; W2’s x² + y² − 8x − 8y + 16 = 0 gives g² + f² − c = 16 + 16 − 16 = 16 = r², consistent with r = 4.',
    },
    {
      kind: 'para',
      text: 'Before the trichotomy, one more practical read that the general form hands over for free: where the circle meets the coordinate axes. To find the x-axis meeting, put $y = 0$: the circle’s equation collapses to the quadratic $x^2 + 2gx + c = 0$, whose roots $-g \\pm \\sqrt{g^2 - c}$ are the two intercept abscissae. Their difference — the length of the intercept chord — is $2\\sqrt{g^2 - c}$; the twin computation on the y-axis gives $2\\sqrt{f^2 - c}$. The radicands are worth a moment of respect: $g^2 - c$ positive means a genuine two-point chord on the x-axis; zero means the two roots coincide, which is precisely this lesson’s earlier geometry of a circle TOUCHING the x-axis; negative means the circle never reaches the axis at all. The witness to carry forward is Illustration 2’s circle, where both intercepts run at full length because the origin sits on the curve and forces $c = 0$. Notice the consistency with W3 there: for $x^2 + y^2 - 10x - 6y + 25 = 0$ the x-intercept length is $2\\sqrt{25 - 25} = 0$ beyond the single touch point — the formula saying “tangent” in its own language.',
    },
    {
      kind: 'equation',
      latex: '\\text{x-axis intercept length } 2\\sqrt{g^2 - c}, \\qquad \\text{y-axis intercept length } 2\\sqrt{f^2 - c} \\tag{4.7}',
      note: 'The intercept reads: put y = 0 (or x = 0) and take the root difference. Engine witness E4: on x² + y² − 6x − 8y = 0, 2√(9 − 0) = 6 and 2√(16 − 0) = 8 — the circle meets the axes at (0, 0), (6, 0) and (0, 8).',
    },
    {
      kind: 'para',
      text: 'Now the sentence that separates careful candidates from careless ones. Equation (4.6) computes a number, $g^2 + f^2 - c$, and that number’s SIGN decides what the equation actually represents. Positive: a real circle, centre $(-g, -f)$, positive radius — the ordinary case. Zero: the equation becomes $(x+g)^2 + (y+f)^2 = 0$, and a sum of two squares vanishes only when both vanish — the “circle” has shrunk to its own centre, a single point called a POINT CIRCLE, radius zero. Negative: the left side is a sum of two squares minus a positive number, strictly negative everywhere — NO real point satisfies the equation, and the honest verdict is that no real circle exists. The equation is not “wrong”; it is the algebra correctly reporting that the demanded curve has shrunk past its own centre into impossibility. Two pinned witnesses make the trichotomy concrete: $x^2 + y^2 - 4x + 6y + 13 = 0$ has centre $(2, -3)$ and $r^2 = 4 + 9 - 13 = 0$ — a point circle at $(2, -3)$; $x^2 + y^2 + 2x - 2y + 8 = 0$ has centre $(-1, 1)$ and $r^2 = 1 + 1 - 8 = -6$ — imaginary, nothing to draw.',
    },
    {
      kind: 'equation',
      latex: 'g^2 + f^2 - c > 0:\\; \\text{real circle}; \\qquad g^2 + f^2 - c = 0:\\; \\text{point circle}; \\qquad g^2 + f^2 - c < 0:\\; \\text{no real circle} \\tag{4.8}',
      note: 'The reality trichotomy — one sign, three verdicts. Engine witnesses W6: x² + y² − 4x + 6y + 13 = 0 is the point circle (2, −3) with r² = 0; x² + y² + 2x − 2y + 8 = 0 is imaginary with r² = 1 + 1 − 8 = −6.',
    },
    {
      kind: 'figure',
      caption: 'The reality trichotomy as three panels driven by one number. Left: r² = 6 > 0 — a genuine circle through many points. Middle: the pinned point circle x² + y² − 4x + 6y + 13 = 0, whose r² = 0 shrinks the whole curve to the single point (2, −3), drawn as a solid dot inside its own dotted halo. Right: the pinned imaginary x² + y² + 2x − 2y + 8 = 0 with r² = −6 — a crossed-out dashed outline where no curve can live, because a sum of two squares cannot cancel −6. The figure is the chapter’s visual rule: compute r² first, then speak.',
      svg: cg401F3(
        'The reality trichotomy strip: a real circle, the pinned point circle at (2, −3), and the pinned imaginary circle with r² = −6',
        'Three panel cards under one headline. Card one draws a real circle of centre (1, 1) with r² = 6 and its equation badge. Card two shows coordinate axes with a single solid violet dot at (2, −3) wrapped in a small dotted halo, labelled as the point circle x² + y² − 4x + 6y + 13 = 0 with r² = 0. Card three shows the centre (−1, 1) with a dashed red circle crossed out by two red strokes, labelled x² + y² + 2x − 2y + 8 = 0 with r² = −6: no real circle exists.',
      ),
    },
    {
      kind: 'para',
      text: 'The figure above compresses a rule of examination conduct that this chapter will enforce without mercy: compute $r^2 = g^2 + f^2 - c$ BEFORE promising any geometry. A careless candidate who “finds the centre and radius” of $x^2 + y^2 + 2x - 2y + 8 = 0$ as $(-1, 1)$ and $\\sqrt{6}$ has produced two true-looking numbers and one false sentence — the radius never existed. A careless candidate who meets a point circle and calls it “degenerate, ignore it” throws away marks too, because point circles are legitimate members of families of circles later in this chapter: the limiting-point theory of the final section is BUILT on radius-zero members. The imaginary case is not an error message either; it is a faithful answer to a demand that exceeded reality, and in parameter-hunting problems (Illustration 2’s companion question in the exercise ladder: for which $k$ is $x^2 + y^2 - 4x + 6y + k = 0$ real?) the boundary $k = 13$ is exactly where the trichotomy flips. Say what the algebra says, no more and no less.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the circle with centre (3, 4) through the origin, read through its intercepts',
      steps: [
        'Radius first: the centre is $(3, 4)$ and the origin lies on the circle, so $r^2 = 3^2 + 4^2 = 25$ — the centre–radius form (4.1) with a Pythagorean flavour.',
        'Expand: $(x-3)^2 + (y-4)^2 = 25$ becomes $x^2 + y^2 - 6x - 8y + 25 - 25 = 0$, i.e. $x^2 + y^2 - 6x - 8y = 0$ — the constant vanished because the origin sits on the curve.',
        'x-axis intercepts: put $y = 0$: $x^2 - 6x = 0$, so $x = 0$ or $x = 6$ — the circle meets the x-axis at $(0, 0)$ and $(6, 0)$.',
        'The intercept formula (4.7) agrees: $2\\sqrt{g^2 - c} = 2\\sqrt{9 - 0} = 6$ — the nonzero root, since the zero root is the origin itself.',
        'y-axis intercepts: put $x = 0$: $y^2 - 8y = 0$, so $y = 0$ or $y = 8$; and $2\\sqrt{f^2 - c} = 2\\sqrt{16} = 8$ ✓.',
        'The moral of the vanished constant: $c = 0$ is the algebraic signature of a circle through the origin, and it is why BOTH intercept formulas ran at full length — the origin is the shared root of both axis quadratics.',
      ],
      answer: 'x² + y² − 6x − 8y = 0, centre (3, 4), r = 5; intercepts 6 and 8 confirmed by 2√(g² − c) = 6 and 2√(f² − c) = 8.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The radius formula needs its guard: r² = g² + f² − c, then check the sign',
      text: 'The read r = √(g² + f² − c) is lawful only when the radicand is positive, and the examination loves to test the boundary. Two classic lost marks: quoting √6 as a “radius” for x² + y² + 2x − 2y + 8 = 0 (the radicand is 1 + 1 − 8 = −6; the true verdict is imaginary, no real circle), and calling a point circle “no circle at all” (it is a radius-zero circle, a legitimate member of every family where it appears). Compute r², read its sign against the trichotomy (4.8), and only then name the object. The five-second check has saved more marks in this chapter than any other single habit.',
    },

    /* -------------------------------------------------------------- */
    /* 4. THE DIAMETER FORM                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Diameter Form' },
    {
      kind: 'para',
      text: 'Two fixed points do not determine a circle — infinitely many circles pass through any pair — but among them all there is one that needs no further data: the one for which the given segment is a diameter. Its claim to fame is the oldest theorem in the book, Thales’ theorem: the angle in a semicircle is a right angle, so EVERY point on this particular circle sees the segment AB at $90°$. Thales’ theorem reverses, too, and the reversal is what makes an equation possible: the locus of all points $P$ from which the segment $AB$ is seen at a right angle is exactly the circle with $AB$ as diameter. Encode the right angle algebraically — two segments are perpendicular exactly when their dot product vanishes — and the circle writes itself with no unknowns at all: $(P - A) \\cdot (P - B) = 0$ is already the equation, one line from sentence to symbols. No centre to find first, no radius to solve for; the two given points ARE the data.',
    },
    {
      kind: 'derivation',
      title: 'The diameter form from Thales’ theorem',
      statement: 'Claim: for fixed points $A(x_1, y_1)$ and $B(x_2, y_2)$, the locus of points $P(x, y)$ with $\\angle APB = 90°$ is the circle $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$, whose diameter is the segment AB.',
      steps: [
        {
          label: 'Encode the right angle',
          explanation: 'The angle at $P$ is $90°$ exactly when the segments $PA$ and $PB$ are perpendicular — and perpendicularity of two segments from $P$ is the vanishing of their dot product. Write $P - A = (x - x_1, y - y_1)$ and $P - B = (x - x_2, y - y_2)$.',
          formula: '(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0',
        },
        {
          label: 'Recognize the circle',
          explanation: 'Expand: the result has unit coefficients on $x^2$ and $y^2$ and no $xy$ term — the circle signature from the derivation of (4.1). It is a circle, whatever else it is.',
          formula: 'x^2 + y^2 - (x_1 + x_2)x - (y_1 + y_2)y + (x_1x_2 + y_1y_2) = 0',
        },
        {
          label: 'Read centre and radius',
          explanation: 'The linear coefficients sum the given coordinates, so the centre is the MIDPOINT of AB; the radius works out to half the distance AB — Thales’ theorem stated algebraically: AB is a diameter.',
          formula: 'C = \\left(\\tfrac{x_1 + x_2}{2}, \\tfrac{y_1 + y_2}{2}\\right), \\qquad r^2 = \\tfrac{(x_1 - x_2)^2 + (y_1 - y_2)^2}{4}',
        },
        {
          label: 'Confirm on the pinned witness',
          explanation: 'A(1, 2), B(5, 6): the form expands to $x^2 + y^2 - 6x - 8y + 17 = 0$ with centre (3, 4) and $r^2 = (16 + 16)/4 = 8$ — the pinned W5 numbers, reproduced.',
          formula: 'x^2 + y^2 - 6x - 8y + 17 = 0, \\qquad r^2 = 8',
        },
      ],
      result: 'Equation (4.9) is the diameter form — and a corollary rides along: it is the SMALLEST circle through A and B, since any circle through both points has its centre on the perpendicular bisector of AB and therefore radius at least AB/2, with equality only here.',
    },
    {
      kind: 'equation',
      latex: '(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0 \\qquad \\text{AB as diameter} \\tag{4.9}',
      note: 'The diameter form: no unknowns, the two given points are the whole input. Engine witness W5: endpoints (1, 2) and (5, 6) give x² + y² − 6x − 8y + 17 = 0, centre (3, 4), r² = 8.',
    },
    {
      kind: 'para',
      text: 'Verify the W5 witness point by point, because the diameter form invites a check the other forms cannot offer: any point of the circle should see AB at a right angle, and the pinned witness $P(5, 2)$ makes the test vivid. First the equation: expanding $(x-1)(x-5) + (y-2)(y-6) = 0$ gives $x^2 - 6x + 5 + y^2 - 8y + 12 = 0$, i.e. $x^2 + y^2 - 6x - 8y + 17 = 0$; the general-form reads give centre $(-g, -f) = (3, 4)$ — the midpoint of $(1, 2)$ and $(5, 6)$, as promised — and $r^2 = 9 + 16 - 17 = 8$, which is exactly $(4\\sqrt{2})^2/4$: the radius is half the diameter $AB = \\sqrt{16 + 16} = 4\\sqrt{2}$. Now the right angle: at $P(5, 2)$ the segment to $A(1, 2)$ runs horizontally and the segment to $B(5, 6)$ vertically — perpendicular by inspection, and $P$ satisfies the equation since $25 + 4 - 30 - 16 + 17 = 0$. The figure below draws the whole construction; the right-angle mark sits ON the circumference, which is precisely Thales’ claim.',
    },
    {
      kind: 'figure',
      caption: 'The diameter form on the pinned W5 endpoints A(1, 2), B(5, 6). The violet segment AB is the diameter of length 4√2, C(3, 4) is its midpoint and the centre, and the witness point P(5, 2) displays Thales’ theorem live: PA runs horizontal, PB runs vertical, and the red right-angle mark sits on the circumference. Expanding (x − 1)(x − 5) + (y − 2)(y − 6) = 0 gives the badge equation x² + y² − 6x − 8y + 17 = 0 with r² = 8 — the same circle the general-form reads recover from the coefficients.',
      svg: cg401F5(
        'The diameter form: A(1, 2) and B(5, 6) as diameter endpoints, centre (3, 4), and the right angle at P(5, 2)',
        'A coordinate frame with the circle through A(1, 2) and B(5, 6) centred at C(3, 4); the thick violet diameter AB; the blue segments from the witness point P(5, 2) to A and to B meeting at a red right-angle mark on the circumference; the label recording diameter AB = 4√2; and the badge (x − 1)(x − 5) + (y − 2)(y − 6) = 0, i.e. x² + y² − 6x − 8y + 17 = 0, r² = 8.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the smallest circle through (2, 3) and (6, 7): the diameter costume at work',
      steps: [
        'Minimality first: among all circles through two fixed points, the smallest has the segment joining them as a diameter — any other centre sits off the segment on the perpendicular bisector and pays extra radius, so the diameter circle is the floor, not a guess.',
        'Centre and radius directly: midpoint $\\left(\\tfrac{2+6}{2}, \\tfrac{3+7}{2}\\right) = (4, 5)$; radius half the distance $\\tfrac{1}{2}\\sqrt{16 + 16} = 2\\sqrt{2}$, so $r^2 = 8$.',
        'Write the diameter form (4.9): $(x-2)(x-6) + (y-3)(y-7) = 0$.',
        'Expand: $x^2 - 8x + 12 + y^2 - 10y + 21 = 0$, i.e. $x^2 + y^2 - 8x - 10y + 33 = 0$.',
        'Cross-check through the general form: $g = -4$, $f = -5$, $c = 33$ give $r^2 = 16 + 25 - 33 = 8$ ✓ — the same 8 as the diameter route.',
        'The gap between the points is $\\sqrt{(6-2)^2 + (7-3)^2} = 4\\sqrt{2}$, and that gap IS the diameter: no smaller radius can span both points, no larger one is forced.',
      ],
      answer: 'x² + y² − 8x − 10y + 33 = 0, centre (4, 5), r² = 8, diameter 4√2 — the smallest circle through (2, 3) and (6, 7).',
    },
    {
      kind: 'para',
      text: 'Keep the counting honest, because it explains when the diameter form is the RIGHT costume. Two given points leave one degree of freedom: the centres of all circles through $A$ and $B$ slide along the perpendicular bisector of $AB$, an entire line of candidates. The diameter circle is the member of that line closest to the chord — the minimizer — and Illustration 3 exploited exactly that. The moment a THIRD condition arrives (a third point, a tangent axis, a specified centre line), the family collapses and other costumes take over: three points hand the problem to the next section, and a centre condition turns the perpendicular-bisector slide into a single linear solve, as the ladder’s final question rehearses. Costume choice is the real skill this lesson teaches: the forms are not rivals but tools hung on one wall, and the expert’s first move is always to count degrees of freedom.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THREE-POINT CIRCLES                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Three-Point Circles: Undetermined Coefficients' },
    {
      kind: 'para',
      text: 'Three non-collinear points determine exactly one circle, and the reason is bookkeeping, not mystery: the general form (4.5) has three unknowns $g$, $f$, $c$, and each point planted on the circle donates one linear equation $x^2 + y^2 + 2gx + 2fy + c = -x^2 - y^2$ in those three unknowns. Three points, three linear equations, one solution — provided the points are not collinear, in which case the “circle” degenerates to the line through them (the system’s solution set collapses to a line-pair reading; chapter 3’s pair condition explains why). The method is called undetermined coefficients, and its discipline is worth stating once: SUBSTITUTE FIRST, SIMPLIFY SECOND. Each point produces its equation before any algebra is attempted; the equations are then solved as a linear system — subtract early to kill the constant, back-substitute to finish — and the answer is verified on all three points, always. No determinants are needed; a three-by-three solve by elimination is faster by hand and far less error-prone.',
    },
    {
      kind: 'figure',
      caption: 'The three-point build on the pinned W4 points (0, 0), (4, 0), (0, 3). The triangle is right-angled at O — the coordinate axes are its legs — so the hypotenuse AB from (4, 0) to (0, 3) is a diameter of the circumcircle: the centre C is the midpoint (2, 3/2) and the radius is 5/2, half the hypotenuse length 5. The dashed violet spoke marks the radius, and the badge carries the finished equation x² + y² − 4x − 3y = 0 — the same verdict the undetermined-coefficients computation reaches in Illustration 4’s companion witness below.',
      svg: cg401F4(
        'The three-point circle through (0, 0), (4, 0), (0, 3): right angle at O, hypotenuse AB as diameter, centre (2, 3/2), r = 5/2',
        'A coordinate frame with the triangle O(0, 0), A(4, 0), B(0, 3) shaded lightly, the right-angle mark at O, the circumscribed green circle centred at C(2, 3/2), the dashed amber hypotenuse AB labelled as the diameter of length 5, a dashed violet radius spoke to B labelled r = 5/2, and the badge x² + y² − 4x − 3y = 0.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the circle through (1, 0), (3, 0) and (4, 1): three linear equations, three unknowns',
      steps: [
        'Costume: the general form $x^2 + y^2 + 2gx + 2fy + c = 0$ — three unknowns, and the three points supply three linear conditions (the coefficients of $x^2$ and $y^2$ are already 1, so nothing to scale).',
        'Point (1, 0): $1 + 2g + c = 0$; point (3, 0): $9 + 6g + c = 0$; point (4, 1): $16 + 1 + 8g + 2f + c = 0$.',
        'Subtract the first from the second: $8 + 4g = 0$, so $g = -2$; back-substitute into the first: $c = -1 - 2g = 3$.',
        'The third condition: $17 - 16 + 2f + 3 = 0$, so $2f = -4$ and $f = -2$.',
        'The circle: $x^2 + y^2 - 4x - 4y + 3 = 0$, centre $(-g, -f) = (2, 2)$, $r^2 = g^2 + f^2 - c = 4 + 4 - 3 = 5$, radius $\\sqrt{5}$.',
        'Verify all three points on the finished circle: $(1, 0)$: $1 - 4 + 3 = 0$ ✓; $(3, 0)$: $9 - 12 + 3 = 0$ ✓; $(4, 1)$: $16 + 1 - 16 - 4 + 3 = 0$ ✓ — machine-exact on every witness.',
      ],
      answer: 'x² + y² − 4x − 4y + 3 = 0, centre (2, 2), r² = 5 — determined by three linear equations in g, f, c and verified on all three points.',
    },
    {
      kind: 'para',
      text: 'The pinned W4 witness shows the method’s shortcut twin, and the two roads deserve to be run side by side once. Determine the circle through $(0, 0)$, $(4, 0)$, $(0, 3)$ by undetermined coefficients: the origin forces $c = 0$ instantly; $(4, 0)$ gives $16 + 8g = 0$, so $g = -2$; $(0, 3)$ gives $9 + 6f = 0$, so $f = -3/2$. The circle is $x^2 + y^2 - 4x - 3y = 0$, centre $(2, 3/2)$, $r^2 = 4 + 9/4 = 25/4$, radius $5/2$. Now the shortcut: the triangle’s legs lie ON the axes, so the angle at the origin is $90°$; the angle in a semicircle being right, the hypotenuse from $(4, 0)$ to $(0, 3)$ is a diameter; its midpoint $(2, 3/2)$ is the centre and half its length — the hypotenuse is $\\sqrt{16 + 9} = 5$ by the three-four-five triangle — gives radius $5/2$. Both roads land on the same circle, of course, but the right-angle read took four seconds. Whenever three given points form a right triangle — look for it before computing anything — the hypotenuse is the diameter and the whole determination is two midpoint divisions.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE PARAMETRIC FORM                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Parametric Form' },
    {
      kind: 'para',
      text: 'Every costume so far describes the circle as a SET — all points satisfying one equation. The last costume describes it as a JOURNEY: one moving point $P(\\theta)$, powered by a single angle, sweeping the whole curve as $\\theta$ runs from $0$ to $2\\pi$. The idea is the trigonometric handcuff, and its logic is worth admiring before use. A point of the circle with centre $C(h, k)$ and radius $r$ is at distance exactly $r$ from $C$; the direction from $C$ to the point is some angle $\\theta$; and “distance $r$ in direction $\\theta$” is precisely the vector $(r\\cos\\theta, r\\sin\\theta)$ — cosine and sine were DEFINED as the coordinates of the unit direction, so scaling them by $r$ builds the displacement directly. Boundedness comes free: cosine and sine never leave $[-1, 1]$, so the moving point can never escape the circle, and the Pythagorean identity guarantees it can never fall inside either. One angle, one point, no equation to satisfy.',
    },
    {
      kind: 'derivation',
      title: 'Square-and-add: from the parametric costume back to the Cartesian',
      statement: 'Claim: the parametric equations $x = h + r\\cos\\theta$, $y = k + r\\sin\\theta$ satisfy $(x - h)^2 + (y - k)^2 = r^2$ for every $\\theta$ — and conversely every point of that circle arises from exactly one $\\theta$ in $[0, 2\\pi)$.',
      steps: [
        {
          label: 'Isolate the offsets',
          explanation: 'Subtract the centre coordinates: the offsets from the centre are the radius scaled by cosine and by sine — this is the handcuff written the other way round.',
          formula: 'x - h = r\\cos\\theta, \\qquad y - k = r\\sin\\theta',
        },
        {
          label: 'Square and add',
          explanation: 'The Pythagorean identity $\\cos^2\\theta + \\sin^2\\theta = 1$ collapses the sum — this single move is why the parametrization works, and why eliminating $\\theta$ from ANY circle parametrization starts with square-and-add.',
          formula: '(x - h)^2 + (y - k)^2 = r^2(\\cos^2\\theta + \\sin^2\\theta) = r^2',
        },
        {
          label: 'Check the converse',
          explanation: 'Any point $(x, y)$ of the circle determines its angle through $\\cos\\theta = (x-h)/r$ and $\\sin\\theta = (y-k)/r$, and the two values agree on exactly one $\\theta$ in $[0, 2\\pi)$: the parametrization visits every point exactly once — a journey, not an overcount.',
          formula: '\\cos\\theta = \\tfrac{x - h}{r}, \\quad \\sin\\theta = \\tfrac{y - k}{r}, \\quad \\theta \\in [0, 2\\pi)',
        },
      ],
      result: 'Equation (4.10) parametrizes any circle. On the pinned W1 circle it reads P(θ) = (3 + 5cos θ, −2 + 5sin θ), with P(π/2) = (3, 3) — the top point — and P(π) = (−2, −2) — the leftmost point — matching the witnesses of the anatomy figure exactly.',
    },
    {
      kind: 'equation',
      latex: 'x = h + r\\cos\\theta, \\quad y = k + r\\sin\\theta \\qquad \\text{(general circle: } x = -g + r\\cos\\theta, \\; y = -f + r\\sin\\theta\\text{)} \\tag{4.10}',
      note: 'The parametric form: θ is the angle at the CENTRE from the positive x-direction. Engine witnesses W7: on the W1 circle, P(π/2) = (3, 3), P(π) = (−2, −2), P(60°) = (11/2, −2 + 5√3/2) with (5/2)² + (5√3/2)² = 25.',
    },
    {
      kind: 'para',
      text: 'Now the pinned witness, evaluated with the care the costume deserves. On the W1 circle, $P(\\theta) = (3 + 5\\cos\\theta, -2 + 5\\sin\\theta)$. At $\\theta = \\pi/2$: cosine vanishes and sine is $1$, so $P = (3, -2 + 5) = (3, 3)$ — the top point, already familiar from the anatomy figure. At $\\theta = \\pi$: cosine is $-1$, sine vanishes, so $P = (3 - 5, -2) = (-2, -2)$ — the leftmost point, the third familiar witness. At $\\theta = 60°$: $5\\cos 60° = 5/2$ and $5\\sin 60° = 5\\sqrt{3}/2$, so $P = (11/2, -2 + 5\\sqrt{3}/2)$. The distance check is the Pythagorean identity in numbers: the offsets are $(5/2, 5\\sqrt{3}/2)$ and their squared length is $(5/2)^2 + (5\\sqrt{3}/2)^2 = 25/4 + 75/4 = 100/4 = 25 = r^2$ — the point sits exactly on the rim. Notice the honest division of labour: the centre’s coordinates ride along unchanged, and the trigonometry happens entirely in the offsets. That structure is what the figure below draws, and it is the picture to keep in your head whenever a parametric point must be plotted by hand.',
    },
    {
      kind: 'figure',
      caption: 'The parametric wheel on the W1 circle: P(θ) = (3 + 5cos θ, −2 + 5sin θ), with θ measured at the centre from the dashed reference direction. Three pinned spokes are drawn with their angle arcs — θ = 60° to (11/2, −2 + 5√3/2), θ = π/2 to the top point (3, 3), θ = π to the leftmost point (−2, −2) — and the bottom strip verifies the 60° spoke by Pythagoras: (5/2)² + (5√3/2)² = 25. The figure anchors the costume’s most persistent warning: θ lives at the centre, never at the origin.',
      svg: cg401F6(
        'The parametric wheel: three spokes at 60°, 90° and 180° from the centre (3, −2) of the W1 circle',
        'A coordinate frame with the W1 circle centred (3, −2) of radius 5; a dashed grey reference ray from the centre along the positive x-direction; three amber spokes at 60, 90 and 180 degrees with red angle arcs between each spoke and the reference; blue dots and labels at P(60°) = (11/2, −2 + 5√3/2), P(π/2) = (3, 3) and P(π) = (−2, −2); the parametric badge x = 3 + 5cosθ, y = −2 + 5sinθ; and a bottom strip recording (5/2)² + (5√3/2)² = 25.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the 60° point on x² + y² − 6x − 8y = 0: the parametric costume on a new circle',
      steps: [
        'Read the circle first: $x^2 + y^2 - 6x - 8y = 0$ has centre $(3, 4)$ and $r = \\sqrt{9 + 16} = 5$ by Equation (4.6) — Illustration 2’s circle, met again in a new costume.',
        'Write the parametrization (4.10): $P(\\theta) = (3 + 5\\cos\\theta, \\; 4 + 5\\sin\\theta)$.',
        'At $\\theta = 60°$: $5\\cos 60° = 5/2$ and $5\\sin 60° = 5\\sqrt{3}/2$, so $P(60°) = \\left(\\tfrac{11}{2}, \\; 4 + \\tfrac{5\\sqrt{3}}{2}\\right)$.',
        'Distance check from the centre: $\\left(\\tfrac{5}{2}\\right)^2 + \\left(\\tfrac{5\\sqrt{3}}{2}\\right)^2 = \\tfrac{25}{4} + \\tfrac{75}{4} = \\tfrac{100}{4} = 25 = r^2$ — exactly on the rim.',
        'Cartesian check: substituting into $x^2 + y^2 - 6x - 8y$ leaves $65 + 20\\sqrt{3} - 33 - 32 - 20\\sqrt{3} = 0$ ✓ — the radical part and the rational part cancel separately, machine-exact.',
        'One machine, many circles: the same computation on the W1 circle delivered the pinned $P(60°) = \\left(\\tfrac{11}{2}, -2 + \\tfrac{5\\sqrt{3}}{2}\\right)$ — only the centre’s coordinates changed hands.',
      ],
      answer: 'P(60°) = (11/2, 4 + 5√3/2) on x² + y² − 6x − 8y = 0, sitting exactly 5 units from the centre (3, 4) and satisfying the Cartesian equation exactly.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'θ is the angle at the CENTRE, not at the origin',
      text: 'The single most common parametric error is measuring θ from the origin — the habit of the unit circle x² + y² = r², where centre and origin coincide and the distinction dissolves. The moment the centre moves off the origin (W1’s is at (3, −2); Illustration 5’s is at (3, 4)), θ is measured at THAT point, from the positive x-direction through it. Check with the pinned values: P(π/2) on the W1 circle is (3, 3), which is NOT on the y-axis ray from the origin at 90° — it is on the vertical ray from (3, −2). When a question supplies “the point at angle θ”, draw the centre first, the reference ray second, and only then the spoke; when a question asks for the angle of a given point, subtract the centre’s coordinates before reaching for arctangent. Every wheel in this chapter turns about its own hub.',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE FORMS REGISTER                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Forms Register: One Circle, Six Costumes' },
    {
      kind: 'para',
      text: 'The lesson’s six forms are one object in six costumes, and the closing duty — the chapter-3 habit — is assembly: put them on one wall, with the conditions that summon each. The register below is the lesson in a table. Read its last column as a decision procedure: identify what the problem GIVES and what it ASKS, count the degrees of freedom, and the correct costume selects itself. Two conversions deserve special fluency because every later section of this chapter runs them silently: centre–radius to general (expand; the constant is $h^2 + k^2 - r^2$) and general to centre–radius (complete the square, Equation (4.6)). A circle problem that feels stuck is almost always a circle wearing the wrong costume for the question being asked.',
    },
    {
      kind: 'table',
      caption: 'The forms register — six costumes of the circle, what each reads off, and when to reach for it',
      head: ['Costume', 'Equation', 'Reads off directly', 'Reach for it when'],
      rows: [
        ['centre–radius', '(x − h)² + (y − k)² = r²', 'centre and radius, visibly', 'the centre or radius is given or asked (W1: (3, −2), r = 5)'],
        ['origin-centred', 'x² + y² = r²', 'a clean constant radius', 'the centre is the origin; homogenization and symmetry work'],
        ['touching both axes', '(x − a)² + (y − a)² = a²', 'one unknown a runs everything', 'the circle touches both axes (W2: (4, 4), r = 4)'],
        ['touching one axis', '(x − α)² + (y − β)² = β²', 'radius = |β| (or |α|)', 'one axis is touched (W3: centre (5, 3), r = 3)'],
        ['general form', 'x² + y² + 2gx + 2fy + c = 0', 'centre (−g, −f), r² = g² + f² − c', 'data must be solved linearly: three points, conditions, parameter hunts'],
        ['diameter form', '(x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0', 'AB as diameter, centre = midpoint', 'two points and the smallest radius (W5; Illustration 3)'],
        ['parametric', 'x = h + r cos θ, y = k + r sin θ', 'a moving point P(θ)', 'loci, motion, trigonometric points (W7; Illustration 5)'],
      ],
    },
    {
      kind: 'para',
      text: 'Where the chapter goes next, and what this lesson stockpiles for it. Section 4.2 interrogates POSITION: for a point and a circle it computes the value $S_1$ of the general form at the point, whose sign places the point inside, on or outside the curve — the trichotomy of this lesson, transplanted from the equation as a whole to a single point — and from it the length of a tangent, the maximum and minimum distances, and the chord lengths of cutting lines. Section 4.3 builds tangents and normals on top of the point-forms; 4.4 sets two circles side by side, where the general form’s three-number costume makes the radical axis a subtraction; 4.5 closes with orthogonal and coaxal systems, where the point circles of this lesson’s trichotomy return as limiting points. Every one of those sections opens by converting its data INTO one of today’s costumes — usually the general form, because three honest numbers are the easiest things to subtract, equate and solve. The costume fluency you built here is not lesson-local; it is the chapter’s operating system.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this sits in the examination',
      text: 'This lesson is the chapter’s formula engine, and the examinations test it three ways. Direct construction: “find the circle passing through…”, “touching the axes…”, “with centre on the line…” — the undetermined-coefficients solve and the touching-axis geometry of Illustrations 1 and 4. Reading and classification: given an equation, extract centre, radius and the reality verdict — the trichotomy witnesses (point circle at (2, −3); r² = −6 imaginary) are the exact shape of multiple-choice traps, where one option is √6 quoted as a radius. Conversion fluency: parametric to Cartesian by square-and-add, Cartesian to parametric by centre-plus-offsets, and the intercept reads 2√(g² − c), 2√(f² − c). The classic lost marks, all rehearsed to refusal above and in the ladder below: forgetting the second root of the touching-both-axes quadratic; quoting a radius from a negative radicand; measuring the parametric angle at the origin; and skipping the final verification of the finished circle on its given points.',
    },

    /* -------------------------------------------------------------- */
    /* 8. THE VOCABULARY REGISTER                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Circle', def: 'The locus of a point whose distance from a fixed centre remains equal to a positive constant, the radius; its defining sentence CP = r squares to the centre–radius form.' },
        { term: 'Centre–radius form', def: 'The equation (x − h)² + (y − k)² = r²: the definition turned into algebra, with the centre and radius visible on its face.' },
        { term: 'Concentric circles', def: 'Circles sharing a centre and differing in radius; the nested family (x − h)² + (y − k)² = constant for varying constants.' },
        { term: 'Touching a coordinate axis', def: 'Meeting it at exactly one point: the radius equals the perpendicular distance from the centre to that axis — |β| for the x-axis, |α| for the y-axis.' },
        { term: 'Both-axes circle', def: 'A circle touching both axes: centre (a, a) up to sign, radius |a|, equation (x − a)² + (y − a)² = a² with one unknown running everything.' },
        { term: 'The general form', def: 'x² + y² + 2gx + 2fy + c = 0 — equal unit coefficients on x² and y², no xy term, three free numbers g, f, c in which all determination problems are linear.' },
        { term: 'Point circle', def: 'The case r² = g² + f² − c = 0: the equation collapses to (x + g)² + (y + f)² = 0 and represents the single point (−g, −f) — a radius-zero circle, legitimate in every family.' },
        { term: 'Imaginary circle', def: 'The case r² < 0: a sum of two squares minus a positive constant is never zero, so no real point satisfies the equation and no real circle exists — the honest verdict, not an error.' },
        { term: 'The reality trichotomy', def: 'One sign, three verdicts: g² + f² − c positive, zero or negative according as the equation is a real circle, a point circle, or nothing real at all.' },
        { term: 'Axis intercepts', def: 'The lengths cut on the axes: 2√(g² − c) on the x-axis and 2√(f² − c) on the y-axis; a zero value reports tangency, a negative radicand reports the axis is missed.' },
        { term: 'The diameter form', def: '(x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0: the circle with AB as diameter, from Thales’ theorem via the vanishing dot product; the smallest circle through A and B.' },
        { term: 'Undetermined coefficients', def: 'The three-point method: plant each point in the general form to get three linear equations in g, f, c; solve by elimination; verify on all three points.' },
        { term: 'The parametric form', def: 'x = h + r cos θ, y = k + r sin θ: one moving point P(θ), the angle θ measured at the centre from the positive x-direction; square-and-add recovers the Cartesian equation.' },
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
          q: 'The circle x² + y² − 6x + 4y − 12 = 0 has centre and radius',
          options: ['centre (−3, 2), radius 5', 'centre (3, −2), radius 13', 'centre (3, −2), radius 25', 'centre (6, −4), radius 5', 'centre (3, −2), radius 5'],
          answer: 4,
          explain: 'From the general form: 2g = −6 so g = −3, 2f = 4 so f = 2, c = −12; the centre is (−g, −f) = (3, −2) and r² = g² + f² − c = 9 + 4 + 12 = 25, so r = 5. Option 0 reads (g, f) directly instead of negating — the centre is (−g, −f). Option 1 drops the constant: 9 + 4 = 13 forgets that c = −12 ADDS 12 to the radicand. Option 2 quotes r² = 25 as if it were the radius. Option 3 reads the linear coefficients 6 and 4 (doubled) as the centre’s coordinates. Only option 4 negates g and f and takes the square root of the full radicand — and the witness point (7, 1) confirms it: 49 + 1 − 42 + 4 − 12 = 0.',
        },
        {
          q: 'A circle in the first quadrant touches both coordinate axes and passes through (2, 1). Its possible radii are',
          options: ['1 only — the smaller circle, centre (1, 1)', '5 only — the larger circle, centre (5, 5)', '1 or 5 — two such circles exist', '2 only, with centre (2, 2)', 'no such circle exists'],
          answer: 2,
          explain: 'The both-axes costume (x − a)² + (y − a)² = a² with the point (2, 1) gives (2 − a)² + (1 − a)² = a², which collapses to a² − 6a + 5 = 0, i.e. (a − 1)(a − 5) = 0: two roots, radii 1 and 5, and both verify — (2 − 1)² + (1 − 1)² = 1 and (2 − 5)² + (1 − 5)² = 25. Option 0 and option 1 each stop at one root: the quadratic is entitled to both, and the discriminant 36 − 20 = 16 > 0 certifies two genuine circles. Option 3 invents the centre (2, 2), whose circle does not pass through (2, 1) — (2 − 2)² + (1 − 2)² = 1 ≠ 4. Option 4 denies what the two verifications just proved. Only option 2 reports the whole root set.',
        },
        {
          q: 'The equation x² + y² + 2x − 2y + 8 = 0 represents',
          options: ['a real circle, centre (−1, 1), radius 8', 'an imaginary circle: r² = 1 + 1 − 8 = −6, so no real circle exists', 'a point circle at (−1, 1)', 'a real circle, centre (1, −1), radius √6', 'a pair of straight lines'],
          answer: 1,
          explain: 'Here g = 1, f = −1, c = 8, so r² = g² + f² − c = 1 + 1 − 8 = −6 < 0: a sum of two squares minus 6 is never zero, and the honest verdict is that no real circle exists. Option 0 quotes c = 8 as if it were r² and ignores the sign test entirely. Option 2 claims the point-circle case, but r² = 0 fails here — the radicand is −6, not 0. Option 3 commits two errors at once: the centre is (−g, −f) = (−1, 1), not (1, −1), and √6 would be the radius of a circle whose radicand is +6, not −6. Option 4 misreads degeneracy: a pair of lines needs the pair condition of chapter 3, and this equation has no real points at all, let alone lines of them. Only option 1 runs the trichotomy before speaking.',
        },
        {
          q: 'The circle having the segment from A(1, 2) to B(5, 6) as a diameter is',
          options: ['x² + y² − 6x − 8y = 0', 'x² + y² − 6x − 8y + 25 = 0', 'x² + y² − 6x − 8y + 17 = 0', 'x² + y² + 6x + 8y + 17 = 0', 'x² + y² − 4x − 8y + 17 = 0'],
          answer: 2,
          explain: 'The diameter form (x − 1)(x − 5) + (y − 2)(y − 6) = 0 expands to x² − 6x + 5 + y² − 8y + 12 = 0, i.e. x² + y² − 6x − 8y + 17 = 0, with centre the midpoint (3, 4) and r² = 9 + 16 − 17 = 8 — half of AB² = 32. Option 0 forgets the constant: it is the circle of radius 5 through the origin (Illustration 2’s circle), not this one. Option 1 uses r² = 25 as if the diameter were 10; the true diameter is AB = 4√2. Option 3 flips the signs of the linear terms, placing the centre at (−3, −4) — the midpoint neither of A nor of B. Option 4 halves the x-coefficient: the centre’s x-coordinate must be (1 + 5)/2 = 3, not 2. Only option 2 keeps the midpoint centre, the full linear sums and the constant 5 + 12 = 17.',
        },
        {
          q: 'On the circle x² + y² − 6x − 8y = 0, the parametric point at θ = 60° is',
          options: ['(8, 9)', '(11/2, 5√3/2)', '(11/2, 4 − 5√3/2)', '(11/2, 4 + 5√3/2)', '(1/2, 4 + 5√3/2)'],
          answer: 3,
          explain: 'The circle has centre (3, 4) and r = 5, so P(θ) = (3 + 5cos θ, 4 + 5sin θ); at 60° the offsets are 5cos 60° = 5/2 and 5sin 60° = 5√3/2, giving (11/2, 4 + 5√3/2) — and the Pythagorean check (5/2)² + (5√3/2)² = 25 confirms the point sits on the rim. Option 0 adds the radius to each coordinate instead of adding r·cos θ and r·sin θ. Option 1 drops the centre’s y-offset 4 — the trigonometry happens in the offsets, the centre rides along. Option 2 flips the sign of the sine term, which is the point at θ = 300°, not 60°. Option 4 subtracts the x-offset (3 − 5/2) — cosine is positive at 60°. Only option 3 keeps both offsets positive and both centre coordinates in place.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE EXERCISES — the ladder L1 to L5                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — eleven questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write the centre–radius equation of the circle with centre (2, −1) and radius 3; expand it into the general form x² + y² + 2gx + 2fy + c = 0; and state its g, f, c and r².',
              solution: [
                'The centre–radius form (4.1) reads directly: $(x - 2)^2 + (y + 1)^2 = 9$ — the centre (2, −1) enters with opposite signs, the radius squares on the right.',
                'Expand: $x^2 - 4x + 4 + y^2 + 2y + 1 = 9$ collects to $x^2 + y^2 - 4x + 2y - 4 = 0$.',
                'Read the coefficients: $2g = -4$ so $g = -2$; $2f = 2$ so $f = 1$; $c = -4$.',
                'Consistency check: $r^2 = g^2 + f^2 - c = 4 + 1 + 4 = 9$ — exactly the given $3^2$, so the two costumes agree.',
              ],
              answer: '(x − 2)² + (y + 1)² = 9, i.e. x² + y² − 4x + 2y − 4 = 0 with g = −2, f = 1, c = −4, r² = 9.',
            },
            {
              q: 'Read the centre and radius of x² + y² + 8x − 6y = 0 from the general form, then verify that the point (1, 3) lies on the circle.',
              solution: [
                'Coefficients: $2g = 8$ so $g = -4$; $2f = -6$ so $f = -3$; $c = 0$.',
                'The reads (4.6): centre $(-g, -f) = (-4, 3)$ and $r^2 = g^2 + f^2 - c = 16 + 9 - 0 = 25$, so $r = 5$.',
                'Completed-square confirmation: $(x + 4)^2 + (y - 3)^2 = 25$ — the same circle in the centre–radius costume.',
                'Verify the point: at $(1, 3)$ the equation gives $1 + 9 + 8 - 18 - 0 = 0$ ✓ — the point lies on the circle, and indeed on its horizontal diameter through the centre $(-4, 3)$.',
              ],
              answer: 'Centre (−4, 3), radius 5; the point (1, 3) satisfies the equation exactly.',
            },
            {
              q: 'Classify each equation as a real circle, a point circle or imaginary, computing r² = g² + f² − c in each case: (i) x² + y² − 2x + 4y − 4 = 0, (ii) x² + y² − 2x + 4y + 5 = 0, (iii) x² + y² − 2x + 4y + 9 = 0.',
              solution: [
                'All three share $g = -1$, $f = 2$ — centre $(1, -2)$ throughout; only the constant moves.',
                '(i): $r^2 = 1 + 4 - (-4) = 9 > 0$ — a real circle, centre $(1, -2)$, radius 3.',
                '(ii): $r^2 = 1 + 4 - 5 = 0$ — a point circle at $(1, -2)$, the equation collapsing to $(x - 1)^2 + (y + 2)^2 = 0$.',
                '(iii): $r^2 = 1 + 4 - 9 = -4 < 0$ — imaginary: no real point satisfies it.',
                'The lesson of the triple: the same centre supports all three verdicts — the constant $c$ slides the trichotomy, exactly as the parameter hunt of the L2 rung below exploits.',
              ],
              answer: '(i) real, r = 3; (ii) point circle at (1, −2); (iii) imaginary, r² = −4 — same centre (1, −2) in all three.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A circle in the first quadrant touches both coordinate axes and has radius 7. Write its equation, name its points of contact with the axes, and verify each contact by substitution.',
              solution: [
                'The both-axes costume (4.3): centre $(7, 7)$, radius 7 — $(x - 7)^2 + (y - 7)^2 = 49$.',
                'Expand: $x^2 - 14x + 49 + y^2 - 14y + 49 = 49$, i.e. $x^2 + y^2 - 14x - 14y + 49 = 0$.',
                'Contacts: the dropped perpendiculars land at $(7, 0)$ on the x-axis and $(0, 7)$ on the y-axis — the radius equals the centre coordinate.',
                'Verify $(7, 0)$: $49 + 0 - 98 - 0 + 49 = 0$ ✓; verify $(0, 7)$: $0 + 49 - 0 - 98 + 49 = 0$ ✓.',
                'General-form cross-check: $g = f = -7$, $c = 49$, so $r^2 = 49 + 49 - 49 = 49$ ✓ — the reads agree with the construction.',
              ],
              answer: 'x² + y² − 14x − 14y + 49 = 0, centre (7, 7), r = 7, touching at (7, 0) and (0, 7).',
            },
            {
              q: 'Determine every value of k for which x² + y² − 4x + 6y + k = 0 represents (i) a real circle, (ii) a point circle, (iii) no real circle; for the point-circle case, name the point.',
              solution: [
                'Coefficients: $g = -2$, $f = 3$, constant $k$ — centre $(-g, -f) = (2, -3)$ for every $k$.',
                'The radicand: $r^2 = g^2 + f^2 - c = 4 + 9 - k = 13 - k$ — one linear function of $k$ runs the whole trichotomy.',
                '(i) real: $13 - k > 0$, i.e. $k < 13$.',
                '(ii) point circle: $13 - k = 0$, i.e. $k = 13$ — and the point is the centre itself, $(2, -3)$.',
                '(iii) imaginary: $13 - k < 0$, i.e. $k > 13$ — no real circle.',
                'Sanity check at the boundary: at $k = 13$ the equation reads $(x - 2)^2 + (y + 3)^2 = 0$, whose only solution is $(2, -3)$ ✓.',
              ],
              answer: 'Real for k < 13; point circle (2, −3) at k = 13; imaginary for k > 13.',
            },
            {
              q: 'A circle passes through (0, 0), (5, 0) and (0, 12). Determine it by undetermined coefficients, compute its centre and radius, and confirm both axis intercepts against the intercept formula.',
              solution: [
                'Costume: $x^2 + y^2 + 2gx + 2fy + c = 0$. The origin forces $c = 0$ instantly.',
                'Point (5, 0): $25 + 10g = 0$, so $g = -5/2$; point (0, 12): $144 + 24f = 0$, so $f = -6$.',
                'The circle: $x^2 + y^2 - 5x - 12y = 0$, centre $(5/2, 6)$, $r^2 = 25/4 + 36 = 169/4$, radius $13/2$ — the five-twelve-thirteen triangle half-scaled.',
                'x-intercepts: $y = 0$ gives $x^2 - 5x = 0$, roots $0$ and $5$ — meeting points $(0, 0)$ and $(5, 0)$; the formula agrees: $2\\sqrt{g^2 - c} = 2\\sqrt{25/4} = 5$ ✓.',
                'y-intercepts: $x = 0$ gives $y^2 - 12y = 0$, roots $0$ and $12$; and $2\\sqrt{f^2 - c} = 2\\sqrt{36} = 12$ ✓.',
                'The right-angle shortcut also saw this coming: the triangle at the origin is right-angled, so the hypotenuse from $(5, 0)$ to $(0, 12)$ — length 13 — is a diameter, centre its midpoint $(5/2, 6)$, radius $13/2$ ✓.',
              ],
              answer: 'x² + y² − 5x − 12y = 0, centre (5/2, 6), r = 13/2; intercepts 5 and 12, both confirmed by the intercept formula.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A circle touches the y-axis and its centre lies on the line y = 2. It passes through the point (3, 4). Determine the circle completely, name its point of contact with the y-axis, and verify the tangency by substitution.',
              figures: [
                {
                  caption: 'The construction of the L3 question: the centre rides on y = 2, the radius equals the centre’s x-coordinate a because the y-axis is touched, and the point (3, 4) fixes a = 13/6. The two amber spokes show both distances equal to the radius 13/6, and the double root (y − 2)² = 0 at x = 0 confirms the tangency at (0, 2).',
                  svg: cg401QF1(
                    'Solution diagram: the circle touching the y-axis with centre on y = 2 through (3, 4), contact (0, 2)',
                    'A coordinate frame with the circle of radius 13/6 centred at (13/6, 2); a dashed light centre-line y = 2; an amber radius from the centre to the contact (0, 2) with a right-angle mark against the y-axis; a second amber radius to the point (3, 4); and the badge x² + y² − (13/3)x − 4y + 4 = 0 recording the finished circle.',
                  ),
                },
              ],
              solution: [
                'Costume: centre $(a, 2)$ on the line $y = 2$; touching the y-axis forces the radius to equal the centre’s x-coordinate: $r = a$ (the first-quadrant sign pattern, since the point $(3, 4)$ sits to the right).',
                'The point condition: $(3 - a)^2 + (4 - 2)^2 = a^2$, i.e. $a^2 - 6a + 9 + 4 = a^2$.',
                'Solve: $-6a + 13 = 0$, so $a = 13/6$ — a single root this time, because the $a^2$ terms cancelled: the point sits at the same height as no tangency ambiguity.',
                'The circle: $(x - 13/6)^2 + (y - 2)^2 = (13/6)^2$, expanding to $x^2 + y^2 - \\tfrac{13}{3}x - 4y + 4 = 0$.',
                'Contact and tangency check: at $x = 0$ the equation leaves $y^2 - 4y + 4 = (y - 2)^2 = 0$ — a DOUBLE root at $(0, 2)$: the y-axis touches, exactly as demanded.',
                'Verify the point: $(3, 4)$ gives $9 + 16 - 13 - 16 + 4 = 0$ ✓; and the reads: $g = -13/6$, $f = -2$, $c = 4$ give $r^2 = 169/36 + 4 - 4 = 169/36 = (13/6)^2$ ✓.',
              ],
              answer: 'x² + y² − (13/3)x − 4y + 4 = 0, centre (13/6, 2), radius 13/6, touching the y-axis at (0, 2).',
            },
            {
              q: 'Find the circle through (0, 0), (4, 2) and (2, 4), and compute its centre and radius.',
              solution: [
                'Costume: $x^2 + y^2 + 2gx + 2fy + c = 0$; the origin forces $c = 0$.',
                'Point (4, 2): $16 + 4 + 8g + 4f = 0$, i.e. $2g + f = -5$; point (2, 4): $4 + 16 + 4g + 8f = 0$, i.e. $g + 2f = -5$.',
                'Subtract the two: $g - f = 0$, so $g = f$ by the symmetry of the data — the third point is the mirror of the second across $y = x$.',
                'Then $3g = -5$, so $g = f = -5/3$: the circle is $x^2 + y^2 - \\tfrac{10}{3}x - \\tfrac{10}{3}y = 0$.',
                'Reads: centre $(5/3, 5/3)$ — on the mirror line $y = x$, as the symmetry promised — and $r^2 = 25/9 + 25/9 = 50/9$, radius $\\tfrac{5\\sqrt{2}}{3}$.',
                'Verify: $(4, 2)$ gives $20 - \\tfrac{40}{3} - \\tfrac{20}{3} = 20 - 20 = 0$ ✓, and $(2, 4)$ by the same symmetry ✓.',
              ],
              answer: 'x² + y² − (10/3)x − (10/3)y = 0, centre (5/3, 5/3), r = 5√2⁄3.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Find the circle of smallest radius that passes through (1, 5) and (5, −1); justify the minimality, and verify both points on your circle.',
              solution: [
                'Minimality: any circle through two fixed points has its centre on the perpendicular bisector of the joining segment, and its radius squared is $(AB/2)^2 + d^2$ where $d$ is the centre’s distance from the segment’s midpoint — minimized at $d = 0$, the diameter circle.',
                'Centre: the midpoint $\\left(\\tfrac{1+5}{2}, \\tfrac{5-1}{2}\\right) = (3, 2)$.',
                'Radius: half the distance $\\tfrac{1}{2}\\sqrt{16 + 36} = \\tfrac{\\sqrt{52}}{2} = \\sqrt{13}$, so $r^2 = 13$.',
                'The diameter form (4.9): $(x - 1)(x - 5) + (y - 5)(y + 1) = 0$, expanding to $x^2 - 6x + 5 + y^2 - 4y - 5 = 0$, i.e. $x^2 + y^2 - 6x - 4y = 0$.',
                'Verify $(1, 5)$: $1 + 25 - 6 - 20 = 0$ ✓; verify $(5, -1)$: $25 + 1 - 30 + 4 = 0$ ✓.',
                'General-form cross-check: $g = -3$, $f = -2$, $c = 0$ give $r^2 = 9 + 4 = 13$ ✓ — the same 13 as the diameter route.',
              ],
              answer: 'x² + y² − 6x − 4y = 0, centre (3, 2), r = √13 — the diameter circle, hence the smallest.',
            },
            {
              q: 'For the circle x² + y² − 8x − 4y + 12 = 0: compute the centre and radius, find its x-intercepts and their length, and investigate its y-intercepts honestly.',
              figures: [
                {
                  caption: 'The graph of the L4 question: the circle cuts the x-axis at (2, 0) and (6, 0) — chord length 4, which is 2√(g² − c) = 2√4 — and misses the y-axis entirely, the horizontal gap of 4 from centre (4, 2) exceeding the radius 2√2 ≈ 2.83. The negative radicand f² − c = 4 − 12 is this picture in algebra.',
                  svg: cg401QF2(
                    'Solution diagram: the circle x² + y² − 8x − 4y + 12 = 0 cutting the x-axis at (2, 0) and (6, 0) and missing the y-axis',
                    'A coordinate frame with the circle centred (4, 2) of radius 2√2; amber radius spokes from the centre to both x-axis contacts; a dashed blue chord on the x-axis labelled length 4 = 2√(g² − c); a red dashed segment marking the gap between the y-axis and the circle’s left edge; and a bottom strip recording r² = 8 and f² − c < 0.',
                  ),
                },
              ],
              solution: [
                'Reads first: $g = -4$, $f = -2$, $c = 12$ — centre $(4, 2)$, $r^2 = 16 + 4 - 12 = 8$, radius $2\\sqrt{2} \\approx 2.83$.',
                'x-intercepts: put $y = 0$: $x^2 - 8x + 12 = 0$, i.e. $(x - 2)(x - 6) = 0$ — the circle meets the x-axis at $(2, 0)$ and $(6, 0)$.',
                'The intercept formula (4.7): $2\\sqrt{g^2 - c} = 2\\sqrt{16 - 12} = 4$ — the distance from $(2, 0)$ to $(6, 0)$ ✓.',
                'y-intercepts, honestly: put $x = 0$: $y^2 - 4y + 12 = 0$ has discriminant $16 - 48 = -32 < 0$ — no real roots, no y-intercepts.',
                'The formula agrees: $f^2 - c = 4 - 12 = -8 < 0$, so $2\\sqrt{f^2 - c}$ is imaginary — the circle never reaches the y-axis.',
                'Geometry confirms: the centre $(4, 2)$ sits 4 units from the y-axis while the radius is only $2\\sqrt{2} \\approx 2.83$ — a gap of $4 - 2.83 > 0$, the same miss reported three ways.',
              ],
              answer: 'Centre (4, 2), r = 2√2; x-intercepts (2, 0) and (6, 0) of length 4; no y-intercepts (f² − c < 0).',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Determine every circle passing through (2, 3) and (6, 7) whose centre lies on the x-axis; verify both points on your circle, state its radius, and explain why exactly one such circle exists.',
              figures: [
                {
                  caption: 'The uniqueness picture for the L5 question: the centre of any circle through (2, 3) and (6, 7) lies on the perpendicular bisector y = −x + 9 (dashed); demanding the x-axis selects the single meeting point (9, 0). Both amber spokes have length √58, and the finished equation is x² + y² − 18x + 23 = 0.',
                  svg: cg401QF3(
                    'Solution diagram: the unique circle through (2, 3) and (6, 7) centred on the x-axis at (9, 0)',
                    'A coordinate frame with the large circle centred (9, 0) of radius √58; the dashed perpendicular bisector y = −x + 9 passing through the chord midpoint (4, 5) and meeting the x-axis exactly at the centre; amber radius spokes from (9, 0) to both given points; blue dots at (2, 3) and (6, 7); and the badge x² + y² − 18x + 23 = 0.',
                  ),
                },
              ],
              solution: [
                'Set the centre $(h, 0)$ on the x-axis and equate the two squared distances: $(h - 2)^2 + 9 = (h - 6)^2 + 49$.',
                'Expand: $h^2 - 4h + 4 + 9 = h^2 - 12h + 36 + 49$ — the $h^2$ terms cancel, leaving $8h = 72$, so $h = 9$. One root: the circle is unique.',
                'Radius: $r^2 = (9 - 2)^2 + 9 = 58$, so $r = \\sqrt{58}$.',
                'The equation: $(x - 9)^2 + y^2 = 58$, expanding to $x^2 + y^2 - 18x + 81 - 58 = 0$, i.e. $x^2 + y^2 - 18x + 23 = 0$.',
                'Verify $(2, 3)$: $4 + 9 - 36 + 23 = 0$ ✓; verify $(6, 7)$: $36 + 49 - 108 + 23 = 0$ ✓.',
                'Why unique, geometrically: the centre must lie on the perpendicular bisector of the chord from $(2, 3)$ to $(6, 7)$ — the line $y = -x + 9$ through the midpoint $(4, 5)$ — and on the x-axis; two non-parallel lines meet exactly once, at $(9, 0)$. The algebra’s cancelled $h^2$ and the geometry’s single intersection are the same fact.',
              ],
              answer: 'x² + y² − 18x + 23 = 0, centre (9, 0), r = √58 — unique, because the perpendicular bisector y = −x + 9 meets the x-axis exactly once.',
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
      name: 'The centre–radius form',
      latex: '(x - h)^2 + (y - k)^2 = r^2',
      note: 'The definition turned into algebra; expands to x² + y² − 2hx − 2ky + h² + k² − r² = 0. Witness: centre (3, −2), r = 5 gives x² + y² − 6x + 4y − 12 = 0.',
    },
    {
      kind: 'formula',
      name: 'The general form and its reads',
      latex: 'x^2 + y^2 + 2gx + 2fy + c = 0: \\quad C(-g, -f), \\;\\; r^2 = g^2 + f^2 - c',
      note: 'Equal unit coefficients on x² and y², no xy term. Complete the square to (x + g)² + (y + f)² = g² + f² − c; check the sign of the radicand before naming the radius.',
    },
    {
      kind: 'formula',
      name: 'The reality trichotomy',
      latex: 'g^2 + f^2 - c > 0:\\; \\text{real}; \\quad = 0:\\; \\text{point circle}; \\quad < 0:\\; \\text{no real circle}',
      note: 'Witnesses: x² + y² − 4x + 6y + 13 = 0 is the point circle (2, −3); x² + y² + 2x − 2y + 8 = 0 is imaginary with r² = −6.',
    },
    {
      kind: 'formula',
      name: 'Axis intercepts',
      latex: '\\text{x-axis: } 2\\sqrt{g^2 - c}, \\qquad \\text{y-axis: } 2\\sqrt{f^2 - c}',
      note: 'Root difference after putting y = 0 (or x = 0); zero means the axis is touched, a negative radicand means it is missed. Witness: 6 and 8 on x² + y² − 6x − 8y = 0.',
    },
    {
      kind: 'formula',
      name: 'The diameter form',
      latex: '(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0',
      note: 'Thales’ theorem as an equation: AB as diameter, centre the midpoint, radius AB/2 — the smallest circle through A and B. Witness: (1, 2), (5, 6) give x² + y² − 6x − 8y + 17 = 0, r² = 8.',
    },
    {
      kind: 'formula',
      name: 'The parametric form',
      latex: 'x = h + r\\cos\\theta, \\qquad y = k + r\\sin\\theta',
      note: 'θ measured at the CENTRE from the positive x-direction; square-and-add returns the Cartesian equation. Witness: P(60°) on the W1 circle is (11/2, −2 + 5√3/2) with offsets (5/2)² + (5√3/2)² = 25.',
    },
  ],
}
