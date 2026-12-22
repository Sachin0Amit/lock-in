/* SEAT 4.2 STAGE A — cg402 helpers + figure builders (RUN 157 whole-chapter
 * swarm; helpers first, body second, per the staging law). Pure SVG code —
 * the body file part-cg402-body.ts carries the Lesson object and references
 * these builders by name; the orchestrator stitches the pair into ch-04.ts.
 *
 * Palette cg402C follows the vivid figure-palette table of
 * docs/project/BOOK_FORMAT.md (warm-academic hues only — no blue, no indigo).
 * Every builder: viewBox, role="img", aria-label + embedded <title>/<desc>,
 * Unicode superscripts only (NO caret anywhere, NO raw $ inside SVG). */

const cg402C = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — values, second-level labels
  sec: '#0d9488', // vivid teal — captions, light strokes, structure
  tealInk: '#0f766e', // teal ink — panel headings
  green: '#16a34a', // vivid green — structure strokes, circle
  amber: '#d97706', // bright amber — connectors, ticks
  orange: '#ea580c', // vivid orange — accent, key values, arrows
  red: '#dc2626', // vivid red — refusal / miss verdict
  panel: '#fef3c7', // amber-100 tinted panel
  panel2: '#ffedd5', // orange-100 tinted panel
  sep: '#fcd34d', // amber-300 separators
  faint: '#5eead4', // teal-300 faint dots / grids
  white: '#ffffff',
}
const cg402Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg402Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg402C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg402Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg402Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg402C.ink, anchor = 'middle', weight = '700',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg402Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg402C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg402Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg402C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg402Dot = (x: number, y: number, color = cg402C.ink, r = 4.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg402Ring = (x: number, y: number, color: string, r = 7.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="none" stroke="${color}" stroke-width="2.2"/>`

const cg402Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '', rx = 6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg402Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg402Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg402C.orange, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg402Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg402Head(x2, y2, ux, uy, color)
}

/* right-angle mark at corner (cx,cy) between directions (ax,ay) and (bx,by), unit length s */
const cg402RightAngle = (
  cx: number, cy: number, ax: number, ay: number, bx: number, by: number,
  color = cg402C.red, s = 13,
): string => {
  const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1
  const ux = ax / la, uy = ay / la, vx = bx / lb, vy = by / lb
  const x1 = cx + s * ux, y1 = cy + s * uy
  const x2 = cx + s * (ux + vx), y2 = cy + s * (uy + vy)
  const x3 = cx + s * vx, y3 = cy + s * vy
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2"/>`
}

const cg402Badge = (x: number, y: number, label: string, color = cg402C.orange): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg402C.white}" stroke="${color}" stroke-width="2"/>` +
  cg402Txt(x, y + 4, label, 10.5, cg402C.ink, 'middle', '700')

const cg402Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const X42 = (OX: number, u: number, x: number): number => OX + x * u
const Y42 = (OY: number, u: number, y: number): number => OY - y * u

/* axes with unit ticks + arrowheads; ranges clipped to the canvas */
const cg402Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg402Line(40, OY, W - 40, OY, cg402C.sec, 2.4))
  p.push(cg402Head(W - 36, OY, 1, 0, cg402C.sec))
  p.push(cg402Line(OX, H - 40, OX, 40, cg402C.sec, 2.4))
  p.push(cg402Head(OX, 36, 0, -1, cg402C.sec))
  p.push(cg402Txt(W - 34, OY + 5, 'X', 12.5, cg402C.tealInk, 'start', '700'))
  p.push(cg402Txt(46, OY + 20, 'X′', 12.5, cg402C.tealInk, 'start', '700'))
  p.push(cg402Txt(OX + 10, 44, 'Y', 12.5, cg402C.tealInk, 'start', '700'))
  p.push(cg402Txt(OX + 10, H - 36, 'Y′', 12.5, cg402C.tealInk, 'start', '700'))
  p.push(cg402Dot(OX, OY, cg402C.tealInk, 4))
  p.push(cg402Txt(OX - 10, OY + 18, 'O', 12.5, cg402C.tealInk, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 56 || X > W - 48) continue
    p.push(cg402Line(X, OY - 5, X, OY + 5, cg402C.amber, 1.5))
    p.push(cg402Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg402C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 48) continue
    p.push(cg402Line(OX - 5, Y, OX + 5, Y, cg402C.amber, 1.5))
    p.push(cg402Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg402C.sec, 'end'))
  }
}

/* the workhorse circle C itself: centre (2,−1), r = 5, drawn on the plate */
const cg402Workhorse = (p: string[], OX: number, OY: number, u: number, fill = true): void => {
  const cx = X42(OX, u, 2), cy = Y42(OY, u, -1)
  if (fill) {
    p.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(5 * u).toFixed(1)}" fill="${cg402C.panel}" fill-opacity="0.45" stroke="none"/>`)
  }
  p.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(5 * u).toFixed(1)}" fill="none" stroke="${cg402C.green}" stroke-width="3"/>`)
  p.push(cg402Dot(cx, cy, cg402C.tealInk, 5))
  p.push(cg402Halo(cx - 10, cy + 22, 'C(2, −1)', 11.5, cg402C.tealInk, 'end', '700'))
}

/* ================================================================ */
/* BODY F1 — the S₁ sign regions of the workhorse circle C, with the  */
/* three sample points (7,3) outside, (7,−1) on, (3,−1) inside.       */
/* ================================================================ */
const cg402F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THE THREE REGIONS THE SIGN OF S₁ RULES ON', 13, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -4, 8, -6, 5)
  cg402Workhorse(p, OX, OY, u, true)
  // region labels
  p.push(cg402Halo(X42(OX, u, 0.4), Y42(OY, u, 2.6), 'inside: S₁ < 0', 12.5, cg402C.tealInk, 'middle', '700'))
  p.push(cg402Halo(X42(OX, u, 6.6), Y42(OY, u, 3.6), 'outside: S₁ > 0', 12.5, cg402C.orange, 'middle', '700'))
  p.push(cg402Halo(X42(OX, u, -2.6), Y42(OY, u, -4.6), 'boundary: S₁ = 0', 11.5, cg402C.green, 'middle', '700'))
  // P(7,3) outside, S1 = 16
  const px = X42(OX, u, 7), py = Y42(OY, u, 3)
  p.push(cg402Dot(px, py, cg402C.orange, 6))
  p.push(cg402Ring(px, py, cg402C.orange, 8.5))
  p.push(cg402Halo(px - 12, py - 14, 'P(7, 3): S₁ = 16 > 0', 11.5, cg402C.orange, 'end', '700'))
  p.push(cg402Line(px, py, X42(OX, u, 2), Y42(OY, u, -1), cg402C.amber, 2.2, '6 5'))
  p.push(cg402Halo(X42(OX, u, 4.7), Y42(OY, u, 1.35), 'PC = √41 ≈ 6.4031', 11, cg402C.amber, 'middle', '700'))
  // Q(7,-1) on, S1 = 0
  const qx = X42(OX, u, 7), qy = Y42(OY, u, -1)
  p.push(cg402Dot(qx, qy, cg402C.green, 6))
  p.push(cg402Halo(qx + 14, qy + 4, 'Q(7, −1): S₁ = 0, on C', 11.5, cg402C.green, 'start', '700'))
  // R(3,-1) inside, S1 = -24
  const rx = X42(OX, u, 3), ry = Y42(OY, u, -1)
  p.push(cg402Dot(rx, ry, cg402C.red, 6))
  p.push(cg402Halo(rx + 4, ry + 24, 'R(3, −1): S₁ = −24 < 0, PC = 1', 11.5, cg402C.red, 'start', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'S₁ = x₁² + y₁² − 4x₁ + 2y₁ − 20 for C; the sign alone positions the point', 12, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F2 — the greatest and least distances PC + r and PC − r       */
/* along the line CP, for the external point P(7,3) on C.             */
/* ================================================================ */
const cg402F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 300, u = 44, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THE LONGEST AND SHORTEST REACHES FROM P LIVE ON THE LINE CP', 13, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -3, 8, -6, 4)
  cg402Workhorse(p, OX, OY, u, true)
  const Px = X42(OX, u, 7), Py = Y42(OY, u, 3)
  const Nx = X42(OX, u, 5.9043440472), Ny = Y42(OY, u, 2.1234752378)
  const Fx = X42(OX, u, -1.9043440472), Fy = Y42(OY, u, -4.1234752378)
  const Cx = X42(OX, u, 2), Cy = Y42(OY, u, -1)
  // the full line CP extended through the circle
  p.push(cg402Line(Fx, Fy, Px, Py, cg402C.amber, 1.8, '3 6'))
  // max bar P→F, min bar P→N, radii C→N and C→F
  p.push(cg402Arrow(Px, Py, Fx, Fy, cg402C.orange, 3))
  p.push(cg402Arrow(Px, Py, Nx, Ny, cg402C.red, 3))
  p.push(cg402Line(Cx, Cy, Nx, Ny, cg402C.green, 2.6))
  p.push(cg402Line(Cx, Cy, Fx, Fy, cg402C.green, 2.6, '5 4'))
  p.push(cg402Dot(Px, Py, cg402C.orange, 6))
  p.push(cg402Ring(Px, Py, cg402C.orange, 8.5))
  p.push(cg402Dot(Nx, Ny, cg402C.red, 6))
  p.push(cg402Dot(Fx, Fy, cg402C.orange, 6))
  p.push(cg402Halo(Px + 8, Py - 10, 'P(7, 3)', 12, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(Nx + 6, Ny - 16, 'N — nearest', 11, cg402C.red, 'start', '700'))
  p.push(cg402Halo(Fx - 6, Fy + 20, 'F — farthest', 11, cg402C.orange, 'end', '700'))
  p.push(cg402Halo(Cx - 12, Cy + 24, 'C(2, −1)', 11.5, cg402C.tealInk, 'end', '700'))
  p.push(cg402Halo((Px + Nx) / 2 + 6, (Py + Ny) / 2 - 8, 'min = PC − r = √41 − 5 ≈ 1.4031', 11, cg402C.red, 'start', '700'))
  p.push(cg402Halo((Px + Fx) / 2 - 6, (Py + Fy) / 2 + 2, 'max = PC + r = √41 + 5 ≈ 11.4031', 11, cg402C.orange, 'end', '700'))
  p.push(cg402Halo(Cx + 34, Cy - 62, 'CN = CF = r = 5', 11, cg402C.green, 'start', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'both extreme points sit on the line CP — no off-axis point of the circle can beat them', 12, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F3 — the line–circle trichotomy: three panels (secant,        */
/* tangent, miss), each read by distance AND by discriminant.         */
/* ================================================================ */
const cg402F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const W = 760, H = 470
  p.push(cg402Txt(380, 20, 'ONE LINE, ONE CIRCLE, THREE VERDICTS', 13, cg402C.ink, 'middle', '700'))
  const panels: Array<{ x: number, head: string, headCol: string, verdict: string, disc: string, off: number, col: string }> = [
    { x: 20, head: 'd < r', headCol: cg402C.green, verdict: 'SECANT — two meetings', disc: 'B² − 4AC > 0', off: 24, col: cg402C.amber },
    { x: 267, head: 'd = r', headCol: cg402C.tealInk, verdict: 'TANGENT — one double meeting', disc: 'B² − 4AC = 0', off: 62, col: cg402C.orange },
    { x: 514, head: 'd > r', headCol: cg402C.red, verdict: 'MISS — no meeting', disc: 'B² − 4AC < 0', off: 112, col: cg402C.red },
  ]
  panels.forEach((pn) => {
    const cx = pn.x + 113, cy = 178, r = 62
    p.push(cg402Rect(pn.x, 40, 226, 300, cg402C.panel2, 0.55, pn.col === cg402C.red ? cg402C.red : cg402C.sep, 2))
    p.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cg402C.panel}" fill-opacity="0.5" stroke="${cg402C.green}" stroke-width="3"/>`)
    p.push(cg402Dot(cx, cy, cg402C.tealInk, 5))
    p.push(cg402Halo(cx - 8, cy - 8, 'C', 11.5, cg402C.tealInk, 'end', '700'))
    const ly = cy + pn.off
    const lx1 = pn.x + 16, lx2 = pn.x + 210
    p.push(cg402Line(lx1, ly, lx2, ly, pn.col, 3))
    p.push(cg402Halo(lx2 - 4, ly - 9, 'the line', 10.5, pn.col, 'end', '700'))
    // dashed perpendicular from centre to line, with d labelled
    p.push(cg402Line(cx, cy, cx, ly, cg402C.ink, 2, '4 4'))
    p.push(cg402Halo(cx + 10, (cy + ly) / 2 + 4, 'd', 11.5, cg402C.ink, 'start', '700'))
    // radius r mark
    p.push(cg402Line(cx, cy, cx + r * 0.7071, cy - r * 0.7071, cg402C.green, 2.4))
    p.push(cg402Halo(cx + r * 0.7071 + 8, cy - r * 0.7071 - 4, 'r', 11.5, cg402C.green, 'start', '700'))
    if (pn.off < r) {
      const hx = Math.sqrt(r * r - pn.off * pn.off)
      p.push(cg402Dot(cx - hx, ly, cg402C.orange, 5.5))
      p.push(cg402Dot(cx + hx, ly, cg402C.orange, 5.5))
    } else if (pn.off === r) {
      p.push(cg402Dot(cx, ly, cg402C.orange, 6))
      p.push(cg402Ring(cx, ly, cg402C.orange, 8))
    }
    p.push(cg402Txt(cx, 370, pn.head, 14, pn.headCol, 'middle', '700'))
    p.push(cg402Txt(cx, 332, pn.verdict, 11, pn.headCol, 'middle', '700'))
  })
  p.push(cg402Rect(96, 396, 568, 52, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 416, 'the same trichotomy from algebra: substitute the line, get Ax² + Bx + C = 0,', 12, cg402C.ink, 'middle', '700'))
  p.push(cg402Txt(380, 436, 'and its discriminant B² − 4AC answers positive, zero or negative — the two routes always agree', 11.2, cg402C.tealInk, 'middle'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F4 — the tangent-length right triangle on C: P(7,3), contact  */
/* A(7,−1), centre C(2,−1): PA = 4 = √S₁, CA = 5, PC = √41.           */
/* ================================================================ */
const cg402F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THE TANGENT IS ONE LEG OF A RIGHT TRIANGLE', 13, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -4, 8, -6, 5)
  cg402Workhorse(p, OX, OY, u, true)
  const Px = X42(OX, u, 7), Py = Y42(OY, u, 3)
  const Ax = X42(OX, u, 7), Ay = Y42(OY, u, -1)
  const Cx = X42(OX, u, 2), Cy = Y42(OY, u, -1)
  // the second contact point A1(3.0976, 3.8780) with its tangent, drawn fainter
  const Bx = X42(OX, u, 3.0975609756), By = Y42(OY, u, 3.8780487805)
  p.push(cg402Line(Px, Py, Bx, By, cg402C.amber, 2, '6 5'))
  p.push(cg402Dot(Bx, By, cg402C.amber, 5))
  p.push(cg402Halo(Bx - 10, By - 12, 'the other contact', 10.5, cg402C.amber, 'end', '700'))
  // main triangle: radius CA, tangent AP, hypotenuse PC
  p.push(cg402Line(Cx, Cy, Ax, Ay, cg402C.green, 3))
  p.push(cg402Line(Ax, Ay, Px, Py, cg402C.orange, 3.2))
  p.push(cg402Line(Cx, Cy, Px, Py, cg402C.amber, 2.6, '7 5'))
  p.push(cg402RightAngle(Ax, Ay, Cx - Ax, Cy - Ay, Px - Ax, Py - Ay, cg402C.red, 13))
  p.push(cg402Dot(Px, Py, cg402C.orange, 6))
  p.push(cg402Ring(Px, Py, cg402C.orange, 8.5))
  p.push(cg402Dot(Ax, Ay, cg402C.orange, 6))
  p.push(cg402Halo(Px + 10, Py - 8, 'P(7, 3): S₁ = 16', 11.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(Ax - 12, Ay + 24, 'A(7, −1) — contact', 11, cg402C.orange, 'end', '700'))
  p.push(cg402Halo((Cx + Ax) / 2, Cy + 22, 'CA = r = 5', 11.5, cg402C.green, 'middle', '700'))
  p.push(cg402Halo(Ax + 10, (Ay + Py) / 2, 'PA = √S₁ = 4', 11.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo((Cx + Px) / 2 - 4, (Cy + Py) / 2 - 6, 'PC = √41 ≈ 6.4031', 11, cg402C.amber, 'end', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'radius ⊥ tangent at A, so PA² = PC² − r² = 41 − 25 = 16 = S₁ — both tangents have length 4', 12, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F5 — the 5-12-13 power triangle: right angle at the contact,  */
/* legs r = 5 and tangent 12, hypotenuse PC = 13, S₁ = 144.           */
/* ================================================================ */
const cg402F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const W = 760, H = 600
  const Ax = 500, Ay = 170, Px = 500, Py = 530, Cx = 350, Cy = 170
  p.push(cg402Txt(380, 24, 'THE 5-12-13 TRIANGLE HIDING IN THE POWER IDENTITY', 13, cg402C.ink, 'middle', '700'))
  // the circle arc (radius 5 = 150 px) centred at C through A
  p.push(`<circle cx="${Cx}" cy="${Cy}" r="150" fill="${cg402C.panel}" fill-opacity="0.45" stroke="${cg402C.green}" stroke-width="3"/>`)
  p.push(cg402Dot(Cx, Cy, cg402C.tealInk, 5))
  p.push(cg402Halo(Cx - 10, Cy - 12, 'C — the centre', 11.5, cg402C.tealInk, 'end', '700'))
  p.push(cg402Halo(Cx + 60, Cy - 130, 'the circle of radius 5', 10.5, cg402C.green, 'middle', '700'))
  // triangle CA (radius), AP (tangent), PC (hypotenuse)
  p.push(cg402Line(Cx, Cy, Ax, Ay, cg402C.green, 3))
  p.push(cg402Line(Ax, Ay, Px, Py, cg402C.orange, 3.2))
  p.push(cg402Line(Cx, Cy, Px, Py, cg402C.amber, 2.8, '7 5'))
  p.push(cg402RightAngle(Ax, Ay, Cx - Ax, Cy - Ay, Px - Ax, Py - Ay, cg402C.red, 15))
  p.push(cg402Dot(Ax, Ay, cg402C.orange, 6))
  p.push(cg402Dot(Px, Py, cg402C.orange, 6))
  p.push(cg402Ring(Px, Py, cg402C.orange, 8.5))
  p.push(cg402Halo(Ax + 14, Ay - 4, 'A — the contact point', 11, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(Px + 12, Py + 4, 'P — PC = 13 away', 11.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo((Cx + Ax) / 2, Cy - 12, 'r = 5', 12.5, cg402C.green, 'middle', '700'))
  p.push(cg402Halo(Ax + 10, (Ay + Py) / 2, 'tangent = √S₁ = 12', 12.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo((Cx + Px) / 2 - 14, (Cy + Py) / 2 + 4, 'PC = 13', 12.5, cg402C.amber, 'end', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'S₁ = PC² − r² = 13² − 5² = 169 − 25 = 144 = 12² — Pythagoras is the power identity in disguise', 12, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F6 — the chord of C bisected at M(4,2): T = S₁ gives          */
/* 2x + 3y = 14; CM ⊥ chord; length 4√3 ≈ 6.9282.                     */
/* ================================================================ */
const cg402F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THE CHORD BISECTED AT M: T = S₁ DRAWS IT DIRECTLY', 13, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -4, 8, -6, 5)
  cg402Workhorse(p, OX, OY, u, true)
  const Mx = X42(OX, u, 4), My = Y42(OY, u, 2)
  const E1x = X42(OX, u, 6.8823067685), E1y = Y42(OY, u, 0.0784621543)
  const E2x = X42(OX, u, 1.1176932315), E2y = Y42(OY, u, 3.9215378457)
  const Cx = X42(OX, u, 2), Cy = Y42(OY, u, -1)
  p.push(cg402Line(E1x, E1y, E2x, E2y, cg402C.orange, 3.2))
  p.push(cg402Line(Cx, Cy, Mx, My, cg402C.green, 2.8))
  p.push(cg402RightAngle(Mx, My, Cx - Mx, Cy - My, E1x - Mx, E1y - My, cg402C.red, 12))
  p.push(cg402Dot(Mx, My, cg402C.ink, 6))
  p.push(cg402Ring(Mx, My, cg402C.ink, 8.5))
  p.push(cg402Dot(E1x, E1y, cg402C.orange, 5.5))
  p.push(cg402Dot(E2x, E2y, cg402C.orange, 5.5))
  p.push(cg402Halo(Mx + 12, My - 6, 'M(4, 2): S₁ = −12', 11.5, cg402C.ink, 'start', '700'))
  p.push(cg402Halo(E1x + 4, E1y + 22, 'one end', 10.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(E2x - 8, E2y - 10, 'the other end', 10.5, cg402C.orange, 'end', '700'))
  p.push(cg402Halo((Cx + Mx) / 2 - 10, (Cy + My) / 2 + 4, 'CM: (2, 3), CM² = 13', 11, cg402C.green, 'end', '700'))
  p.push(cg402Halo(Mx + 66, My + 60, 'chord 2x + 3y = 14', 11.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(X42(OX, u, 6.4), Y42(OY, u, -3.6), 'length 4√3 ≈ 6.9282', 11, cg402C.ink, 'middle', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'T = S₁ at M: 2x + 3y − 26 = −12, so 2x + 3y = 14 — and (2, 3)·(3, −2) = 0 says CM ⊥ chord', 12, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF1 — L2 chord-length question: the secant y = x + 1 on C,*/
/* foot (0,1) at distance 2√2, chord 2√17 ≈ 8.2462.                   */
/* ================================================================ */
const cg402QF1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THE SECANT y = x + 1 ON C — DISTANCE ROUTE MEETS ALGEBRA ROUTE', 12.5, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -4, 8, -6, 5)
  cg402Workhorse(p, OX, OY, u, true)
  // line y = x + 1 through the frame
  p.push(cg402Line(X42(OX, u, -4.5), Y42(OY, u, -3.5), X42(OX, u, 5.5), Y42(OY, u, 6.5), cg402C.amber, 3))
  p.push(cg402Halo(X42(OX, u, 5.2), Y42(OY, u, 6.0), 'y = x + 1', 11.5, cg402C.amber, 'start', '700'))
  // endpoints x = ±√(17/2) ≈ ±2.9155
  const ex = Math.sqrt(17 / 2)
  const P1x = X42(OX, u, ex), P1y = Y42(OY, u, ex + 1)
  const P2x = X42(OX, u, -ex), P2y = Y42(OY, u, -ex + 1)
  const Fx = X42(OX, u, 0), Fy = Y42(OY, u, 1)
  const Cx = X42(OX, u, 2), Cy = Y42(OY, u, -1)
  p.push(cg402Line(Cx, Cy, Fx, Fy, cg402C.green, 2.6, '5 4'))
  p.push(cg402RightAngle(Fx, Fy, Cx - Fx, Cy - Fy, P1x - Fx, P1y - Fy, cg402C.red, 12))
  p.push(cg402Dot(P1x, P1y, cg402C.orange, 6))
  p.push(cg402Dot(P2x, P2y, cg402C.orange, 6))
  p.push(cg402Dot(Fx, Fy, cg402C.ink, 5))
  p.push(cg402Halo(P1x + 8, P1y - 8, 'x = √34⁄2 ≈ 2.9155', 10.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(P2x - 8, P2y + 22, 'x = −√34⁄2 ≈ −2.9155', 10.5, cg402C.orange, 'end', '700'))
  p.push(cg402Halo(Fx - 12, Fy + 4, 'foot (0, 1)', 10.5, cg402C.ink, 'end', '700'))
  p.push(cg402Halo((Cx + Fx) / 2 + 4, (Cy + Fy) / 2 - 10, 'CF = 2√2 ≈ 2.828 < 5', 10.5, cg402C.green, 'start', '700'))
  p.push(cg402Halo(X42(OX, u, -1.6), Y42(OY, u, -4.4), 'chord = 2√17 ≈ 8.2462', 11, cg402C.ink, 'middle', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'substitution gives 2x² − 17 = 0 (discriminant 136 > 0); Pythagoras gives half-chord √(25 − 8) = √17', 11.5, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF2 — L3 T = S₁ question: three chords through M(4,2);    */
/* the T = S₁ chord 2x + 3y = 14 is the SHORTEST (4√3 ≈ 6.9282).      */
/* ================================================================ */
const cg402QF2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THREE CHORDS THROUGH M(4, 2) — THE T = S₁ ONE IS SHORTEST', 12.5, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -4, 8, -6, 5)
  cg402Workhorse(p, OX, OY, u, true)
  const Mx = X42(OX, u, 4), My = Y42(OY, u, 2)
  const Cx = X42(OX, u, 2), Cy = Y42(OY, u, -1)
  // faint competitors through M: horizontal y = 2 (length 8), vertical x = 4 (length 2√21 ≈ 9.1651)
  p.push(cg402Line(X42(OX, u, -2), My, X42(OX, u, 6), My, cg402C.amber, 2, '6 5'))
  p.push(cg402Halo(X42(OX, u, 6.1), My + 16, 'y = 2: length 8', 10.5, cg402C.amber, 'start', '700'))
  p.push(cg402Line(Mx, Y42(OY, u, 3.5826), Mx, Y42(OY, u, -5.5826), cg402C.amber, 2, '6 5'))
  p.push(cg402Halo(Mx + 10, Y42(OY, u, -4.9), 'x = 4: length 2√21 ≈ 9.1651', 10.5, cg402C.amber, 'start', '700'))
  // the T = S1 chord: 2x + 3y = 14
  const E1x = X42(OX, u, 6.8823067685), E1y = Y42(OY, u, 0.0784621543)
  const E2x = X42(OX, u, 1.1176932315), E2y = Y42(OY, u, 3.9215378457)
  p.push(cg402Line(E1x, E1y, E2x, E2y, cg402C.orange, 3.4))
  p.push(cg402Line(Cx, Cy, Mx, My, cg402C.green, 2.6, '5 4'))
  p.push(cg402Dot(Mx, My, cg402C.ink, 6))
  p.push(cg402Ring(Mx, My, cg402C.ink, 8.5))
  p.push(cg402Dot(E1x, E1y, cg402C.orange, 5.5))
  p.push(cg402Dot(E2x, E2y, cg402C.orange, 5.5))
  p.push(cg402Halo(Mx + 12, My - 8, 'M(4, 2)', 11.5, cg402C.ink, 'start', '700'))
  p.push(cg402Halo(E2x - 10, E2y - 8, '2x + 3y = 14', 11, cg402C.orange, 'end', '700'))
  p.push(cg402Halo(X42(OX, u, -2.4), Y42(OY, u, -4.8), 'T = S₁ chord: 4√3 ≈ 6.9282 — the SHORTEST through M', 11, cg402C.orange, 'middle', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'the bisected chord is farthest from C (CM² = 13), and distance from the centre is exactly what shortens a chord', 11.5, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}
