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

/* SEAT 4.2 STAGE B — cg402 body: the Lesson object (RUN 157 whole-chapter
 * swarm). References the builders of part-cg402-helpers.ts by name; the
 * orchestrator stitches helpers + body into ch-04.ts. Every number quoted is
 * engine-pinned by scripts/pin_check_cg4.py (170/170 GREEN) or re-verified
 * against the same arithmetic at authoring time. KaTeX only inside $...$;
 * Unicode superscripts in all plain-text fields; no caret, no raw $ outside
 * KaTeX spans, no $ or ^ inside SVG strings. */


export const lessonCg402: Lesson = {
  id: 'cg-position-intersection-tangent-length',
  number: '4.2',
  title: 'Position, Intersection and the Length of a Tangent',
  concepts: ['the S₁ sign trichotomy', 'maximum and minimum distance PC ± r', 'the line–circle trichotomy', 'the tangent length √S₁', 'the power of a point', 'the chord bisected at a point: T = S₁'],
  objectives: [
    'Evaluate S₁ = x₁² + y₁² + 2gx₁ + 2fy₁ + c at any point against any circle, prove the identity S₁ = PC² − r² that makes the sign a position verdict, and certify the trichotomy on the workhorse circle C at (7, 3) with S₁ = 16 > 0, at (7, −1) with S₁ = 0 and at (3, −1) with S₁ = −24 < 0',
    'Compute the greatest and least distances from a point to a circle as PC + r and |PC − r| along the line CP, land the witnesses √41 + 5 ≈ 11.4031 and √41 − 5 ≈ 1.4031 for the external point (7, 3) and 6 and 4 for the interior point (3, −1), and exhibit the nearest and farthest points on CP',
    'Classify every line–circle meeting twice over — by the distance d(C, line) against r and by the discriminant of the substituted quadratic — certify the secant witness y = x + 1 on C (d = 2√2 ≈ 2.828 < 5, substitution 2x² − 17 = 0, chord 2√17 ≈ 8.2462), and report the honest miss 4x − 3y + 25 = 0 with d = 7.2 > 5',
    'Solve tangency hunts by the boundary condition distance = radius, as in 3x + 4y + k = 0 touching x² + y² = 25 for k = ±25 and x − y + c₀ = 0 touching C for c₀ = −3 ± 5√2, and locate the contact point as the foot of the perpendicular from the centre',
    'Derive the tangent length √S₁ from the right triangle PCA, weld it to the power of a point PA·PB = S₁ through the product-of-roots argument, verify the pinned identity (√41 − 5)(√41 + 5) = 41 − 25 = 16 at (7, 3), and recognise the 5-12-13 triangle in the witness PC = 13 giving S₁ = 144 and tangent length 12',
    'Write the chord bisected at a point M as T = S₁, produce the witness chord 2x + 3y = 14 for M(4, 2) on C with S₁ = −12 and CM² = 13 and length 4√3 ≈ 6.9282, verify the perpendicularity CM ⊥ chord through (2, 3)·(3, −2) = 0, and prove this chord is the shortest through M',
  ],
  prerequisites: ['cg-circle-equation-all-forms', 'cg-angles-distances-and-concurrency'],
  sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — one circle, three questions            */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 4.1 taught the circle to wear every costume at once: the centre-radius form $(x-h)^2 + (y-k)^2 = r^2$, the general form $x^2 + y^2 + 2gx + 2fy + c = 0$ with its census $g$, $f$, $c$, the diameter form, the three-point build. Every future lesson of this chapter will now lean on ONE shared example circle — call it $C$ — defined once and for all by $x^2 + y^2 - 4x + 2y - 20 = 0$. Completing the squares gives $(x-2)^2 + (y+1)^2 = 25$, so the centre is $C(2, -1)$, the radius is $r = 5$, and the general-form census reads $g = -2$, $f = 1$, $c = -20$. Lessons 4.3, 4.4 and 4.5 will reuse this same circle for tangents, normals, radical axes and coaxal families, so every habit formed here pays interest for three lessons to come.',
    },
    {
      kind: 'para',
      text: 'This lesson asks the three questions that come before any tangent construction. First, WHERE does a given point sit relative to the circle — outside, on it, or inside? Second, HOW MANY times does a given line meet the circle — twice, once, or never? Third, HOW LONG is the tangent drawn from an external point? The remarkable fact of the lesson is that a single number answers all three questions in three different voices: the value $S_1$ of the circle’s own left-hand side at the point in question. Its sign positions the point, its comparison with the radius classifies every line through the neighbourhood, and its square root measures the tangent. The lesson climbs that ladder one rung at a time, and each rung is proved, not asserted.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE S₁ SIGN TRICHOTOMY                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Value of S at a Point and the Sign Trichotomy' },
    {
      kind: 'para',
      text: 'Fix the notation. For the general circle $S \\equiv x^2 + y^2 + 2gx + 2fy + c = 0$, write $S_1$ (read “S-one”) for the value of the left-hand side at a given point $P(x_1, y_1)$: substitute $x_1$ for $x$ and $y_1$ for $y$ and evaluate. Nothing more exotic than plugging in — but the number that comes out carries the whole geometry of the point’s position, and the reason is the identity proved below: $S_1$ equals $PC^2 - r^2$, the squared distance from P to the centre MINUS the squared radius. A point outside has $PC > r$, so $S_1$ is positive; a point on the circle has $PC = r$, so $S_1$ vanishes; a point inside has $PC < r$, so $S_1$ is negative. One sign, three verdicts — the first trichotomy of the lesson.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The value S₁ and the position it certifies',
      text: 'For the circle $S \\equiv x^2 + y^2 + 2gx + 2fy + c = 0$ with centre $C(-g, -f)$ and radius $r$, the value of S at $P(x_1, y_1)$ is $S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$. It satisfies the identity $S_1 = PC^2 - r^2$, and therefore: $S_1 > 0$ if and only if P is outside the circle; $S_1 = 0$ if and only if P lies on the circle; $S_1 < 0$ if and only if P lies inside. The interior of the circle is exactly the region $S(x, y) < 0$ and the exterior the region $S(x, y) > 0$ — a circle is a sign boundary for its own equation.',
    },
    {
      kind: 'equation',
      latex: 'S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c = PC^2 - r^2; \\quad S_1 > 0 \\text{ outside}, \\; S_1 = 0 \\text{ on}, \\; S_1 < 0 \\text{ inside} \\tag{4.11}',
      note: 'The position machine. Workhorse witnesses: at (7, 3), S₁ = 16 > 0 (outside, PC = √41 ≈ 6.4031); at (7, −1), S₁ = 0 (on C); at (3, −1), S₁ = −24 < 0 (inside, PC = 1).',
    },
    {
      kind: 'derivation',
      title: 'Why the sign of S₁ positions the point',
      statement: 'Claim: for every point P, the value S₁ satisfies S₁ = PC² − r², and the sign trichotomy of Equation (4.11) follows at once.',
      steps: [
        {
          label: 'Complete the squares',
          explanation: 'Regroup the general form: $x^2 + 2gx$ completes to $(x+g)^2 - g^2$ and $y^2 + 2fy$ to $(y+f)^2 - f^2$, so the circle’s equation reads $(x+g)^2 + (y+f)^2 = g^2 + f^2 - c = r^2$. The centre is $C(-g, -f)$, as lesson 4.1 established.',
          formula: 'S \\equiv (x+g)^2 + (y+f)^2 - \\big(g^2 + f^2 - c\\big)',
        },
        {
          label: 'Evaluate at P',
          explanation: 'Substituting $x_1, y_1$: $S_1 = (x_1+g)^2 + (y_1+f)^2 - r^2$. But the two squared terms are exactly $PC^2$, the squared distance from P to the centre. The identity is bookkeeping, not luck.',
          formula: 'S_1 = (x_1+g)^2 + (y_1+f)^2 - r^2 = PC^2 - r^2',
        },
        {
          label: 'Read the sign',
          explanation: 'Since $r^2 > 0$, the sign of $S_1$ is the sign of $PC^2 - r^2$, which is positive, zero or negative according as $PC$ exceeds, equals or falls short of $r$ — the three positions of a point relative to a circle, with no fourth case possible.',
          formula: '\\operatorname{sign}(S_1) = \\operatorname{sign}(PC - r)',
        },
        {
          label: 'Extend to regions',
          explanation: 'The identity holds at EVERY point of the plane, not just at the three witnesses: the function $S(x, y)$ is a continuous quadratic whose zero set is the circle, negative on the concave side (the interior) and positive outside. Interrogating a region is therefore a one-line census: test any single point of the region and read $S$’s sign there.',
          formula: '\\text{interior} = \\{(x, y) : S(x, y) < 0\\}, \\quad \\text{exterior} = \\{(x, y) : S(x, y) > 0\\}',
        },
      ],
      result: 'S₁ = PC² − r² is an identity, so the sign trichotomy of (4.11) is a theorem, not an observation: the equation of the circle positions every point of the plane by one evaluation.',
    },
    {
      kind: 'para',
      text: 'Run the machine on the workhorse circle at its three witnesses, and watch the two routes — direct substitution and the distance identity — agree point for point. At $(7, 3)$: $49 + 9 - 28 + 6 - 20 = 16$, while $PC^2 = (7-2)^2 + (3+1)^2 = 41$ and $41 - 25 = 16$; the point is outside, and the distance $PC = \\sqrt{41} \\approx 6.4031$ clears the radius 5. At $(7, -1)$: $49 + 1 - 28 - 2 - 20 = 0$, and indeed $PC = 5 = r$ exactly — the point lies ON the circle, the boundary case to which we shall return when tangents arrive. At $(3, -1)$: $9 + 1 - 12 - 2 - 20 = -24$, while $PC = 1$ and $1 - 25 = -24$; the point is deep inside. Three evaluations, three positions, zero ambiguity — and the figure below parks all three verdicts on one plate, interior tinted, boundary marked, with each sample point carrying its census in its own label.',
    },
    {
      kind: 'figure',
      caption: 'The three regions the sign of S₁ rules, drawn on the workhorse circle C. The interior tint is the region S < 0, the exterior the region S > 0, and the circle itself the level S = 0. The three sample points carry their census: P(7, 3) outside with S₁ = 16, Q(7, −1) on the circle with S₁ = 0, and R(3, −1) inside with S₁ = −24 — one evaluation each, one verdict each.',
      svg: cg402F1(
        'The S₁ sign regions of the workhorse circle C, with the sample points (7, 3), (7, −1) and (3, −1) labelled by their S₁ values',
        'A coordinate frame with the workhorse circle x² + y² − 4x + 2y − 20 = 0 centred at (2, −1) with radius 5, its interior tinted. The orange point (7, 3) sits outside with S₁ = 16 and the dashed segment to the centre is labelled PC = √41 ≈ 6.4031. The green point (7, −1) lies on the circle with S₁ = 0, and the red point (3, −1) lies inside with S₁ = −24 and PC = 1. A badge states the position machine S₁ = x₁² + y₁² − 4x₁ + 2y₁ − 20.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'S₁ is a squared quantity, not a distance',
      text: 'The units of S₁ are length squared, and the number itself is a DIFFERENCE of squared lengths: S₁ = PC² − r². Writing S₁ = 16 as “the point is 16 away” is a category error — the actual distance is PC = √41 ≈ 6.4031, and the 16 will only re-enter geometry later in the lesson, under a square root, as a tangent length. Equally: a negative S₁ is not a malfunction. S₁ = −24 at (3, −1) is a perfectly healthy inside-verdict; it simply has no square root to offer, and the tangent construction (which needs a real length √S₁) is exactly what dies inside. Read the sign for position, keep the magnitude for later.',
    },

    /* -------------------------------------------------------------- */
    /* 2. MAXIMUM AND MINIMUM DISTANCE: PC ± r                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Maximum and Minimum Distance: PC ± r' },
    {
      kind: 'para',
      text: 'The sign of $S_1$ settles WHERE the point sits; the next question is HOW FAR — the greatest and least distances from a fixed point P to the points of the circle. The answer has a one-line geometry. Walk the line CP: it pierces the circle at two points, the nearest N between P and C at radius distance from C, and the farthest F beyond C. Every other point X of the circle sits off this line, and the triangle inequality does the rest: $PX \\le PC + CX = PC + r$, with equality only when X lies on the ray from P through C — that is, only at F. Likewise $PX \\ge |PC - r|$, with equality only at N. Both extremes are therefore pinned to the single line CP, and their values are the two numbers $PC + r$ and $|PC - r|$.',
    },
    {
      kind: 'equation',
      latex: 'd_{\\max} = PC + r, \\qquad d_{\\min} = \\left| PC - r \\right| \\qquad \\text{(extreme distances from P to the circle, attained on the line CP)} \\tag{4.12}',
      note: 'The max–min machine. Workhorse witnesses: from (7, 3) outside, √41 + 5 ≈ 11.4031 and √41 − 5 ≈ 1.4031; from (3, −1) inside, PC = 1 gives 6 and 4 — note the absolute value keeps the minimum honest.',
    },
    {
      kind: 'para',
      text: 'Locating the two extreme points is one step of section geometry: the unit vector from C towards P is $\\frac{P - C}{PC}$, so the nearest point is $N = C + r \\cdot \\frac{P-C}{PC}$ and the farthest is $F = C - r \\cdot \\frac{P-C}{PC}$. On the workhorse circle for $P(7, 3)$ this gives $N \\approx (5.9039, 2.1233)$ at distance $\\sqrt{41} - 5 \\approx 1.4031$, and $F \\approx (-1.9039, -4.1233)$ at distance $\\sqrt{41} + 5 \\approx 11.4031$. For the interior point $(3, -1)$, whose $PC = 1$, the same formulas give nearest $(7, -1)$ — the very point where $S_1 = 0$ that opened the lesson — and farthest $(-3, -1)$, with distances $r - PC = 4$ and $PC + r = 6$. Notice the inside case carefully: there $PC - r$ is negative, and the honest minimum is $r - PC$, which is exactly why Equation (4.12) carries an absolute value. The two witnesses below draw the whole picture.',
    },
    {
      kind: 'figure',
      caption: 'The greatest and shortest reaches from the external point P(7, 3) both live on the line CP. The orange arrow to F marks the maximum PC + r = √41 + 5 ≈ 11.4031, the red arrow to N the minimum PC − r = √41 − 5 ≈ 1.4031, and the two green radii CN = CF = 5 make the bookkeeping visible: the extremes are the radius read forwards and backwards along the same line.',
      svg: cg402F2(
        'The maximum and minimum distances from P(7, 3) to the workhorse circle, attained on the line CP at the points F and N',
        'A coordinate frame with the workhorse circle centred at (2, −1) with radius 5, the external orange point P(7, 3), and the dashed line CP extended through the circle. The red arrow from P to the nearest point N on the circle carries the label min = PC − r = √41 − 5 ≈ 1.4031; the long orange arrow through the centre to the farthest point F carries max = PC + r = √41 + 5 ≈ 11.4031; the two green radii of length 5 are marked, and a badge notes that no off-axis point of the circle can beat either extreme.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The tangent length is hiding in the minimum',
      text: 'For an external point P, the minimum distance $PC - r$ and the tangent length are different animals — the shortest distance is measured to the nearest point N along CP, while the tangent reaches a contact point off to the side. Yet the two numbers are twins under Pythagoras: the right triangle PCA (A the contact) has hypotenuse PC and one leg r, so the other leg — the tangent — satisfies $PA^2 = PC^2 - r^2 = S_1$. Keep the trio PC, r, tangent in one breath; the section after next cashes it.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE LINE–CIRCLE TRICHOTOMY                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Line–Circle Trichotomy: Distance and Discriminant' },
    {
      kind: 'para',
      text: 'From points to lines. A fixed line and a fixed circle can coexist in exactly three ways: the line cuts through (a secant, meeting the circle at two points), the line grazes (a tangent, one double meeting), or the line passes clear (no meeting at all). The distance route decides the case with one computation: drop the perpendicular from the centre C to the line, measure its length $d$, and compare with the radius $r$. If $d < r$ the line reaches inside the circle and must leave again — two meetings. If $d = r$ the line just grazes the boundary — one meeting, and a very special one. If $d > r$ the line never arrives — no meeting, and an honest verdict of none is the only correct answer.',
    },
    {
      kind: 'equation',
      latex: 'd(C,\\, lx + my + n = 0) = \\frac{\\left| l(-g) + m(-f) + n \\right|}{\\sqrt{l^2 + m^2}} \\;\\; \\text{compared with } r: \\quad d < r \\text{ secant}, \\; d = r \\text{ tangent}, \\; d > r \\text{ miss} \\tag{4.13}',
      note: 'The distance route. Workhorse witnesses: y = x + 1 gives d = 4⁄√2 = 2√2 ≈ 2.828 < 5, a secant; 4x − 3y + 25 = 0 gives d = 36⁄5 = 7.2 > 5, an honest miss; x = 7 gives d = 5 = r, the tangent at (7, −1).',
    },
    {
      kind: 'para',
      text: 'The algebra route reaches the same trichotomy from the other end. Solve the line for one variable — say the line gives $y$ in terms of $x$ — substitute into the circle’s equation, and collect the result: a quadratic $Ax^2 + Bx + C = 0$ in one variable whose real roots are the meeting abscissae. The discriminant now speaks for the geometry: $B^2 - 4AC > 0$ means two real roots, two meetings — the secant; $B^2 - 4AC = 0$ means one repeated root, one double meeting — the tangent; $B^2 - 4AC < 0$ means no real roots and no meeting — the miss. Two languages, one truth: the discriminant and the distance comparison are the same fact dressed differently, and the disciplined solver runs BOTH when the stakes are high, because each route catches errors the other might smuggle through.',
    },
    {
      kind: 'equation',
      latex: '\\text{substitute the line into } S = 0 \\Longrightarrow Ax^2 + Bx + C = 0: \\quad B^2 - 4AC > 0 \\text{ secant}, \\; = 0 \\text{ tangent}, \\; < 0 \\text{ miss} \\tag{4.14}',
      note: 'The discriminant route — the same trichotomy in the language of quadratics. Witness: y = x + 1 into C gives 2x² − 17 = 0 with discriminant 136 > 0, the secant confirmed in algebra.',
    },
    {
      kind: 'para',
      text: 'Work the secant witness in full. The line $y = x + 1$ against the workhorse circle: the centre is $(2, -1)$, so $d = \\frac{|2 - (-1) + 1|}{\\sqrt{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2} \\approx 2.8284$, comfortably under the radius 5 — a secant, with room to spare. The substitution agrees: putting $y = x + 1$ into $x^2 + y^2 - 4x + 2y - 20 = 0$ and collecting gives $x^2 + (x+1)^2 - 4x + 2x + 2 - 20 = 2x^2 - 17 = 0$, discriminant $0 - 4 \\cdot 2 \\cdot (-17) = 136 > 0$. The roots are $x = \\pm\\sqrt{17/2} = \\pm\\frac{\\sqrt{34}}{2} \\approx \\pm 2.9155$, and the chord joining the two meeting points measures $2\\sqrt{17} \\approx 8.2462$ — a number the derivation below earns from the distance alone, with no root-finding at all; the three-panel card after it parks the whole trichotomy on one plate.',
    },
    {
      kind: 'derivation',
      title: 'The length of the chord cut by a line: 2√(r² − d²)',
      statement: 'Claim: a line at perpendicular distance d from the centre of a circle of radius r cuts a chord of length 2√(r² − d²), whenever d ≤ r.',
      steps: [
        {
          label: 'Drop the perpendicular',
          explanation: 'Let F be the foot of the perpendicular from the centre C to the line, so $CF = d$. The two radii to the chord’s endpoints A and B are equal ($CA = CB = r$), so triangle CAB is isosceles — and in an isosceles triangle the altitude from the apex bisects the base. Hence F is the MIDPOINT of the chord, the fact that will return with a vengeance at the end of the lesson.',
          formula: 'CA = CB = r \\;\\Longrightarrow\\; FA = FB = \\tfrac{1}{2}\\, AB',
        },
        {
          label: 'Pythagoras in the half-chord triangle',
          explanation: 'Triangle CFA is right-angled at F with hypotenuse $CA = r$ and one leg $CF = d$. The other leg is the half-chord: $FA^2 = r^2 - d^2$, so $FA = \\sqrt{r^2 - d^2}$ — real exactly when $d \\le r$, which is the existence guard of the trichotomy.',
          formula: 'FA = \\sqrt{r^2 - d^2}',
        },
        {
          label: 'Double it',
          explanation: 'The chord is twice the half-chord: $AB = 2\\sqrt{r^2 - d^2}$. On the witness line $y = x + 1$ this reads $2\\sqrt{25 - 8} = 2\\sqrt{17} \\approx 8.2462$, agreeing with the root-to-root measurement of the substitution route.',
          formula: 'AB = 2\\sqrt{r^2 - d^2}',
        },
      ],
      result: 'Chord length = 2√(r² − d²): the entire chord bookkeeping of the circle is one Pythagoras away from the distance census — and the foot F is always the chord’s midpoint.',
    },
    {
      kind: 'equation',
      latex: 'AB = 2\\sqrt{\\,r^2 - d^2\\,} \\qquad \\text{(chord cut by a line at distance } d \\text{ from the centre)} \\tag{4.15}',
      note: 'The chord-length machine. Witnesses: y = x + 1 on C gives 2√(25 − 8) = 2√17 ≈ 8.2462; the line x + y = 5 on C sits at the same distance 2√2 and cuts the same chord 2√17 — equal distances, equal chords.',
    },
    {
      kind: 'figure',
      caption: 'The three verdicts of one line against one circle, drawn side by side. Left: the secant, d < r, two meeting points, the discriminant positive. Middle: the tangent, d = r, one double meeting, the discriminant zero. Right: the miss, d > r, no meeting at all, the discriminant negative — and the honest answer is that no chord exists. The bottom strip reminds that the algebra route (substitute, then read the discriminant) always repeats the distance route’s verdict.',
      svg: cg402F3(
        'The line–circle trichotomy in three panels: secant, tangent and miss, each decided by distance and by discriminant',
        'A three-panel card. Each panel holds a green circle with teal centre C, an amber line, and a dashed perpendicular from the centre of length d against a marked radius r. The left panel shows the line crossing at two orange points with the badge d < r and verdict secant. The middle panel shows the line touching at one orange double point with the badge d = r and verdict tangent. The right panel shows the line passing clear with the badge d > r and the red verdict miss. A bottom strip states the discriminant companions B² − 4AC greater than, equal to, and less than zero.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 1 (pinned E5) — the honest miss: 4x − 3y + 25 = 0 against C',
      steps: [
        'Centre $C(2, -1)$, radius 5. The distance from C to the line: $d = \\frac{|4 \\cdot 2 - 3 \\cdot (-1) + 25|}{\\sqrt{16 + 9}} = \\frac{|8 + 3 + 25|}{5} = \\frac{36}{5} = 7.2$.',
        'Compare: $7.2 > 5 = r$ — Equation (4.13) fires on its third prong: the line misses the circle; no chord, no contact point, no tangent from this line.',
        'Confirm by the discriminant route: the line gives $y = \\frac{4x + 25}{3}$; substituting and multiplying by 9: $9x^2 + (4x+25)^2 - 36x + 6(4x + 25) - 180 = 0$, which collects to $25x^2 + 188x + 595 = 0$.',
        'Discriminant: $188^2 - 4 \\cdot 25 \\cdot 595 = 35344 - 59500 = -24156 < 0$ — no real roots, the miss confirmed in a second language.',
        'The verdict written honestly: there is nothing to compute on the far side — no endpoints to exhibit, no chord length to quote. Reporting that the meeting does not exist IS the answer, and dressing up complex roots as if they were points would be the classic lost mark.',
      ],
      answer: 'd = 36⁄5 = 7.2 > 5 and the substituted quadratic has discriminant −24156 < 0: the line 4x − 3y + 25 = 0 never meets C — the miss verdict, reported honestly.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 (pinned E6) — the chord of x + y = 5 on C, and the isosceles symmetry read',
      steps: [
        'Distance: $d = \\frac{|2 + (-1) - 5|}{\\sqrt{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2} \\approx 2.8284 < 5$ — a secant.',
        'Chord by Equation (4.15): $2\\sqrt{25 - 8} = 2\\sqrt{17} \\approx 8.2462$ — exactly the length of the chord cut by $y = x + 1$ from the previous witness.',
        'Why equal: both lines sit at the SAME distance $2\\sqrt{2}$ from the centre, and equal distances force equal chords by Equation (4.15) — no computation with endpoints needed.',
        'The symmetry behind it: reflection in the vertical line $x = 2$ through the centre maps $(x, y) \\mapsto (4 - x, y)$, and it maps the line $x - y + 1 = 0$ to $(4 - x) - y + 1 = 0$, i.e. $x + y = 5$. The two chords are mirror images — the configuration is isosceles about the diameter $x = 2$.',
        'Endpoint honesty check: substituting $y = 5 - x$ into the circle gives $2x^2 - 16x + 15 = 0$, discriminant $256 - 120 = 136$ — the same discriminant as the $y = x + 1$ cut, as equal chords must — with roots $x = \\frac{8 \\pm \\sqrt{34}}{2}$, giving endpoints $\\approx (6.9155, -1.9155)$ and $(1.0845, 3.9155)$; each satisfies the circle, and the distance between them is $\\sqrt{2} \\cdot \\sqrt{34} \\approx 8.2462$ ✓.',
      ],
      answer: 'The line x + y = 5 cuts C in a chord of length 2√17 ≈ 8.2462 — identical to the y = x + 1 chord, because both lines sit at distance 2√2 from the centre, mirror images in the diameter x = 2.',
    },
    {
      kind: 'table',
      caption: 'The line–circle trichotomy in both languages: every verdict is decidable by distance, by discriminant, or by both together — and the two routes never disagree',
      head: ['Verdict', 'Distance route', 'Discriminant route', 'What you see on the plate'],
      rows: [
        ['SECANT', 'd < r', 'B² − 4AC > 0', 'two meeting points; chord length 2√(r² − d²); the witness y = x + 1 with d = 2√2, chord 2√17'],
        ['TANGENT', 'd = r', 'B² − 4AC = 0', 'one double meeting; the contact point is the foot of the perpendicular; witness x = 7 touching at (7, −1)'],
        ['MISS', 'd > r', 'B² − 4AC < 0', 'no meeting; the honest verdict is that no chord and no contact exist; witness 4x − 3y + 25 = 0 with d = 7.2'],
      ],
    },
    {
      kind: 'para',
      text: 'The two routes invite a craft question: which one, when? The distance route is the sprinter — one evaluation of the absolute fraction decides secant, tangent or miss for any line in fifteen seconds, and it is the only route that answers tangency HUNTS cleanly, because the condition $d = r$ is a single equation in the free parameter. The discriminant route is the digger — slower to set up, but it pays in endpoints: the roots of the substituted quadratic ARE the abscissae of the meeting points, so any question about where the chord sits, how long it is, or what its midpoint might be must pass through that quadratic anyway. The disciplined examination strategy is therefore: classify by distance, compute by discriminant — and when a verdict is load-bearing (a miss especially), spend the extra thirty seconds to confirm it in the other language, because the two proofs fail in different places, and a candidate who has run both has bought the answer twice.',
    },

    /* -------------------------------------------------------------- */
    /* 4. THE TANGENT AS THE BOUNDARY CASE                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Tangent as the Boundary Case' },
    {
      kind: 'para',
      text: 'The middle verdict deserves its own section, because it is the doorway to the whole of lesson 4.3. A tangent is a line whose distance from the centre EQUALS the radius — the boundary between cutting and missing, the case where the two meeting points have coalesced into one. Tangency problems are therefore distance equations in disguise: write the family of lines, impose $d = r$, solve for the free parameter. The pinned witness runs the pattern on the origin-centred circle $x^2 + y^2 = 25$: the line $3x + 4y + k = 0$ has distance $\\frac{|k|}{5}$ from the origin, so tangency demands $\\frac{|k|}{5} = 5$, giving $|k| = 25$ and the TWO tangents $k = 25$ and $k = -25$ — the parallel pair $3x + 4y = \\pm 25$, touching at the feet of the perpendiculars $(3, 4)$ and $(-3, -4)$ respectively, the two ends of the diameter perpendicular to their common direction.',
    },
    {
      kind: 'equation',
      latex: '\\text{the line touches the circle} \\;\\Longleftrightarrow\\; d(C, \\text{ line}) = r \\qquad \\text{(the boundary case of (4.13), the tangency condition)} \\tag{4.16}',
      note: 'The tangency machine. Witness: 3x + 4y + k = 0 against x² + y² = 25 reads |k|⁄5 = 5, so |k| = 25 and k = ±25 — two parallel tangents, contacts (3, 4) and (−3, −4).',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The tangency condition and its contact point',
      text: 'A line $lx + my + n = 0$ is tangent to a circle of centre C and radius r if and only if $d(C, \\text{ line}) = r$ — equivalently, the substituted quadratic has discriminant zero. The contact point is the foot of the perpendicular from the centre to the line, and the radius to the contact point is perpendicular to the tangent line there. A tangency condition on a one-parameter family of lines yields a quadratic in the parameter: two solutions in general, the two parallel tangents at the ends of the diameter perpendicular to the family’s direction.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 (pinned E3) — the two offsets: x − y + c₀ = 0 tangent to C',
      steps: [
        'Centre $C(2, -1)$, radius 5. The distance from C to $x - y + c_0 = 0$ is $d = \\frac{|2 - (-1) + c_0|}{\\sqrt{2}} = \\frac{|3 + c_0|}{\\sqrt{2}}$.',
        'Tangency: $\\frac{|3 + c_0|}{\\sqrt{2}} = 5$, so $|3 + c_0| = 5\\sqrt{2}$ and $c_0 = -3 \\pm 5\\sqrt{2} \\approx 4.0711$ or $-10.0711$ — the two tangent offsets, one on each side of the circle.',
        'Contact points are the feet of the perpendiculars. For $c_0 = -3 + 5\\sqrt{2}$ the line’s value at C is $3 + c_0 = 5\\sqrt{2}$, so the foot is $(2, -1) - \\frac{5\\sqrt{2}}{2}(1, -1) \\approx (-1.5355, 2.5355)$; for $c_0 = -3 - 5\\sqrt{2}$ it is $(2, -1) + \\frac{5\\sqrt{2}}{2}(1, -1) \\approx (5.5355, -4.5355)$.',
        'Both feet lie on the circle: each contributes $\\left(\\tfrac{5\\sqrt{2}}{2}\\right)^2 \\times 2 = 25$ of squared distance from the centre ✓ — and the two contacts are diametrically opposite, their midpoint being $(2, -1) = C$ exactly.',
        'The trichotomy reading: $|c_0 + 3| < 5\\sqrt{2}$ puts the line inside-secant territory, $= 5\\sqrt{2}$ is the tangent boundary just found, and $> 5\\sqrt{2}$ is the miss — the same ladder the parameter $k$ climbed on the origin-centred circle.',
      ],
      answer: 'c₀ = −3 ± 5√2 ≈ 4.0711, −10.0711; the two parallel tangents touch at ≈ (−1.5355, 2.5355) and ≈ (5.5355, −4.5355), the ends of a diameter of slope −1 through C.',
    },
    {
      kind: 'para',
      text: 'Notice how the parameter ladder climbs, because the picture explains half the tangency questions ever set. As $c_0$ sweeps from $-\\infty$ to $+\\infty$, the distance $\\frac{|3 + c_0|}{\\sqrt{2}}$ sweeps from large, down through zero — the line $x - y - 3 = 0$ passes through the centre itself, a diameter with the longest possible chord of 10 — and back up to large again. So the configurations must run miss, then secant, then diameter, then secant, then miss, with the two tangent values $c_0 = -3 \\pm 5\\sqrt{2}$ as the exact doorposts where secant and miss meet. Continuity guarantees the doors exist; the tangency condition finds them; nothing between the doorposts can fail to cut. The sweep picture also explains why tangency problems come up quadratic in the parameter (two doorposts), why the answers arrive in $\\pm$ pairs (one doorpost on each side of the circle), and why the contacts of a parallel tangent pair are always diametrically opposite (the doorposts stand on the same diameter, at its two ends).',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE LENGTH OF A TANGENT                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Length of a Tangent: the Right-Triangle Read' },
    {
      kind: 'para',
      text: 'Now the third question of the opening: from an external point P, how long is the tangent to the circle? The geometry is a single right triangle. Let A be a contact point of a tangent from P. The radius CA is perpendicular to the tangent line at A — the tangency condition of the last section said exactly this — so triangle PCA is right-angled at A, with hypotenuse PC and one leg $r$. The tangent segment PA is the other leg, and Pythagoras hands it over: $PA^2 = PC^2 - r^2$. The punchline is that this expression is not merely similar to $S_1$ — it IS $S_1$, term for term, by the identity of Equation (4.11). The value of the circle’s equation at P, square-rooted, is the tangent length. The figure below draws the triangle at the friendliest contact point the workhorse circle owns: radius horizontal, tangent vertical, right angle sitting on the axis.',
    },
    {
      kind: 'derivation',
      title: 'The tangent length is √S₁',
      statement: 'Claim: from an external point P(x₁, y₁), every tangent segment to the circle S = 0 has length √S₁, where S₁ is the value of the circle’s left side at P.',
      steps: [
        {
          label: 'The right angle at the contact',
          explanation: 'By the tangency condition, the radius CA is perpendicular to the tangent line at the contact A. The segment PA lies along the tangent line, so $CA \\perp PA$: triangle PCA is right-angled at A with hypotenuse PC.',
          formula: '\\angle PAC = 90^\\circ, \\quad PC^2 = PA^2 + CA^2',
        },
        {
          label: 'Pythagoras isolates the tangent',
          explanation: 'With $CA = r$: $PA^2 = PC^2 - r^2$. This is a statement about three lengths; the next step converts it into a statement about the equation.',
          formula: 'PA^2 = PC^2 - r^2',
        },
        {
          label: 'Recognise S₁',
          explanation: 'Write P as $(x_1, y_1)$ and the centre as $(-g, -f)$: $PC^2 = (x_1 + g)^2 + (y_1 + f)^2$. Subtracting $r^2 = g^2 + f^2 - c$ and expanding cancels the $g^2$ and $f^2$ terms, leaving exactly $x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c = S_1$ — the same identity as Equation (4.11), now read in reverse.',
          formula: 'PC^2 - r^2 = S_1 \\;\\Longrightarrow\\; PA^2 = S_1',
        },
        {
          label: 'Take the square root',
          explanation: 'P external means $S_1 > 0$, so the square root is real and the tangent length is $\\sqrt{S_1}$. On the circle itself $S_1 = 0$: the “tangent” from a point of the circle is the degenerate segment of length zero — the point touching itself, the boundary made visible.',
          formula: 'PA = \\sqrt{S_1}',
        },
      ],
      result: 'Tangent length from P = √S₁ — Equation (4.17). The witnesses: from (7, 3) on C, √16 = 4; from (9, −3), √28 = 2√7 ≈ 5.2915; from (7, −1) ON the circle, √0 = 0.',
    },
    {
      kind: 'equation',
      latex: 'PA = \\sqrt{S_1} = \\sqrt{PC^2 - r^2} \\qquad \\text{(length of each tangent from an external point P)} \\tag{4.17}',
      note: 'The tangent-length machine. Witnesses: at (7, 3): √16 = 4; at (9, −3): √28 = 2√7 ≈ 5.2915; at (7, −1) on C: √0 = 0 — the degenerate tangent of a point already touching.',
    },
    {
      kind: 'figure',
      caption: 'The tangent as one leg of a right triangle, drawn on the workhorse circle at the most cooperative contact point in the plane. The radius CA = 5 runs horizontally, the tangent PA = √S₁ = 4 runs vertically, the right angle sits at A(7, −1), and the hypotenuse PC = √41 ≈ 6.4031 closes the triangle: 5² + 4² = 41. The second tangent from P, drawn faint, touches elsewhere but has the same length 4 — equality of tangents from one point.',
      svg: cg402F4(
        'The tangent-length right triangle PA = √S₁ = 4, CA = r = 5, PC = √41 on the workhorse circle',
        'A coordinate frame with the workhorse circle centred at (2, −1) with radius 5, the external orange point P(7, 3) with S₁ = 16, the contact point A(7, −1) at the bottom of the circle, the green horizontal radius CA of length 5, the orange vertical tangent PA of length 4 with a red right-angle mark at A, and the dashed amber hypotenuse PC = √41 ≈ 6.4031. A faint second tangent from P touches the upper-left of the circle at equal length, and a badge states PA² = PC² − r² = 41 − 25 = 16 = S₁.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 (pinned E1) — the tangent length from (9, −3) to C',
      steps: [
        'Evaluate $S_1$ at $P(9, -3)$: $81 + 9 - 36 - 6 - 20 = 28 > 0$ — outside, two real tangents exist, each of length $\\sqrt{28}$.',
        'Simplify: $\\sqrt{28} = \\sqrt{4 \\cdot 7} = 2\\sqrt{7} \\approx 5.2915$ — the length of EACH tangent segment from P.',
        'Verify through the right triangle: $PC^2 = (9-2)^2 + (-3+1)^2 = 49 + 4 = 53$, and $PC^2 - r^2 = 53 - 25 = 28 = S_1$ ✓ — the hypotenuse and the leg r = 5 force the leg $\\sqrt{28}$.',
        'Note the triangle inequality in the background: $PC \\approx 7.2801$ exceeds $r = 5$, so the point is external and the construction is possible; had $S_1$ come out negative, the honest report would be no real tangent.',
        'The census tie-in: $S_1 = 28$ also equals $PA \\cdot PB$ on any secant through P — a promise the power section keeps next.',
      ],
      answer: 'S₁ = 28 at (9, −3); each tangent has length √28 = 2√7 ≈ 5.2915, confirmed by PC² − r² = 53 − 25 = 28.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE POWER OF A POINT                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Power of a Point: PA · PB = S₁' },
    {
      kind: 'para',
      text: 'The tangent length was a property of ONE special line through P — the two that graze. The power of a point promotes the story to EVERY line through P. Draw any secant through P meeting the circle at A and B; the product $PA \\cdot PB$ of the two segment lengths turns out to be the same number for every secant in the pencil — and that number is $S_1$. The tangent is then the limiting case where A and B coalesce at the contact and the product becomes $PA^2 = S_1$, which is Equation (4.17) reborn as a limit. The invariance is the reason the quantity deserves a name of its own: the power of P with respect to the circle. Inside the circle the product survives as a SIGNED quantity — the two segments run in opposite directions, so the sign flips and matches the negative $S_1$ an interior point must have.',
    },
    {
      kind: 'derivation',
      title: 'The secant product is S₁, on every secant',
      statement: 'Claim: for any line through P meeting the circle S = 0 at A and B, the signed product PA · PB equals S₁ — independent of the secant’s direction.',
      steps: [
        {
          label: 'Parametrise the secant',
          explanation: 'Give the secant a unit direction vector $u$ and write its points as $X(t) = P + t\\,u$, where the parameter $t$ is the SIGNED distance from P (unit speed makes $t$ a length). The meetings with the circle are the values of $t$ where $S(X(t)) = 0$.',
          formula: 'X(t) = P + t\\,u, \\quad |u| = 1',
        },
        {
          label: 'Substitute and collect',
          explanation: 'With the centre-shift form, $S(X(t)) = |P + tu - C|^2 - r^2 = t^2 + 2t\\, u \\cdot (P - C) + \\big(|P - C|^2 - r^2\\big)$. The constant term is $PC^2 - r^2$, which is $S_1$ by the identity (4.11); the coefficient of $t^2$ is 1 because the direction is a unit vector.',
          formula: 't^2 + 2t\\, u \\cdot (P - C) + S_1 = 0',
        },
        {
          label: 'Read the product of roots',
          explanation: 'The two roots $t_1, t_2$ are the signed distances PA and PB. Vieta’s formula on a monic quadratic gives $t_1 t_2 = S_1$ directly — the constant term. No direction appears in the answer: every secant of the pencil delivers the same product.',
          formula: 'PA \\cdot PB = t_1 t_2 = S_1',
        },
        {
          label: 'Recover the tangent as the limit',
          explanation: 'Slide the secant towards tangency: the two roots merge, $t_1 = t_2 = \\pm PA$, and the product becomes $PA^2 = S_1$ — the tangent length of Equation (4.17), now seen as the equal-roots case of the secant census.',
          formula: 'PA^2 = S_1 \\;\\Longleftrightarrow\\; PA = \\sqrt{S_1}',
        },
      ],
      result: 'PA · PB = S₁ on every secant through P — the power of the point. The tangent-secant theorem PA² = S₁ is its equal-roots limit, and the sign of S₁ tells whether the products are positive (outside) or signed-negative (inside).',
    },
    {
      kind: 'equation',
      latex: 'PA \\cdot PB = S_1 \\qquad \\text{(the power of P with respect to the circle, on every secant through P)} \\tag{4.18}',
      note: 'The power machine. Witness at (7, 3): the pinned identity (√41 − 5)(√41 + 5) = 41 − 25 = 16 = S₁; the secant y = 3 through the same point meets C at (5, 3) and (−1, 3), giving 2 · 8 = 16 again.',
    },
    {
      kind: 'para',
      text: 'The same invariance has a classical synthetic route that examinations occasionally request by name, and it deserves one paragraph. For two chords AC and BD crossing at an interior point P, the triangles APC and DPB carry the vertical angle at P and the pair of inscribed angles $\\angle ACP$, $\\angle DBP$ standing on the same arc AD — so the triangles are similar, and one ratio chase delivers $PA \\cdot PB = PC \\cdot PD$. The exterior version is the tangent–secant theorem: the angle between the tangent PA and the chord AB equals the inscribed angle in the alternate segment, triangles PAB and PDA are similar, and $PA^2 = PB \\cdot PD$ drops out — the power identity with the two secant segments merged. Both proofs are the machine of Equation (4.18) run without a single coordinate; the algebraic route above is preferred for computation, the synthetic one when the question says “prove that” instead of “find”.',
    },
    {
      kind: 'para',
      text: 'Two readings of one number repay the effort. First, the factorisation: for the external point $(7, 3)$ the two extreme reaches along CP were $PC - r = \\sqrt{41} - 5$ and $PC + r = \\sqrt{41} + 5$, and the secant through C has exactly these segments — so the power identity reads $(\\sqrt{41} - 5)(\\sqrt{41} + 5) = 41 - 25 = 16$, a difference of squares in full costume, agreeing with $S_1 = 16$ to the last unit. The tangent length $\\sqrt{S_1} = 4$ is the geometric mean of the two secant segments $PA$ and $PB$, which is the tangent-secant theorem in one line. Second, the 5-12-13 triangle: place P at distance 13 from the centre — on the workhorse circle’s horizontal, say $P(15, -1)$ — and the power gives $S_1 = 169 - 25 = 144$, so the tangent length is 12, and the three numbers $5, 12, 13$ form the most famous Pythagorean triple in the examination hall. The figure below captures that triangle; the Illustration after it runs the full census.',
    },
    {
      kind: 'figure',
      caption: 'The 5-12-13 power triangle in the abstract: the right angle sits at the contact point A, the radius leg is r = 5, the tangent leg is √S₁ = 12, and the hypotenuse PC = 13 closes it because 5² + 12² = 13². The power identity is Pythagoras wearing algebra: S₁ = PC² − r² = 169 − 25 = 144 = 12².',
      svg: cg402F5(
        'The 5-12-13 triangle hiding in the power identity: r = 5, tangent 12, PC = 13, S₁ = 144',
        'An abstract right triangle with the right-angle mark at the contact point A, the green radius leg labelled r = 5 running from the centre C to A, the orange tangent leg labelled tangent = √S₁ = 12 running from A down to the external point P, and the dashed amber hypotenuse labelled PC = 13. The circle of radius 5 is drawn about C through A, and a badge states S₁ = 13² − 5² = 169 − 25 = 144 = 12².',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 (pinned E7) — the point at PC = 13: a 5-12-13 census on C',
      steps: [
        'Take $P = (15, -1)$ on the horizontal through the centre $(2, -1)$: then $PC = 13$ exactly, as required.',
        'Power first: $S_1 = PC^2 - r^2 = 169 - 25 = 144$; by direct substitution $225 + 1 - 60 - 2 - 20 = 144$ ✓ — the identity (4.11) verified on a fresh point.',
        'Tangent length: $\\sqrt{144} = 12$ — each of the two tangents from P has length 12, and $5^2 + 12^2 = 13^2$ makes the contact triangle the 5-12-13 triple.',
        'Extremes: the greatest distance is $PC + r = 18$ and the least is $PC - r = 8$; the nearest point is $(7, -1)$ — the boundary point of the opening census — and the farthest is $(-3, -1)$.',
        'Power on a secant: the horizontal line $y = -1$ through P meets the circle where $x^2 + 1 - 4x - 2 - 20 = 0$, i.e. $(x-7)(x+3) = 0$ — the meetings $(7, -1)$ and $(-3, -1)$.',
        'The product: $PA \\cdot PB = |15 - 7| \\cdot |15 - (-3)| = 8 \\cdot 18 = 144 = S_1$ ✓ — the power identity closes the census, and the tangent length 12 is the geometric mean $\\sqrt{8 \\cdot 18}$.',
      ],
      answer: 'At PC = 13: S₁ = 144, tangent length 12 (the 5-12-13 triangle), extreme distances 18 and 8, and the secant y = −1 certifies 8 · 18 = 144 = S₁.',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE CHORD BISECTED AT A POINT                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chord Bisected at a Point: T = S₁' },
    {
      kind: 'para',
      text: 'The last machine of the lesson builds a chord from its MIDDLE. Given a point M inside the circle, among all the chords passing through M there is exactly one that has M as its MIDPOINT — and the lesson’s algebra names it without ever solving for its endpoints. The naming device is a bilinear expression called T: obtained from the circle’s equation by the replacements $x^2 \\to x x_1$, $y^2 \\to y y_1$, $2x \\to x + x_1$, $2y \\to y + y_1$, where $(x_1, y_1)$ is the given point. T is a linear expression in $x$ and $y$ — a line’s left side — and evaluating T at the point itself always returns $S_1$, since the substitutions collapse to the original evaluation. The chord bisected at the point is then the disarmingly simple sentence $T = S_1$.',
    },
    {
      kind: 'equation',
      latex: 'T = x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c \\qquad \\text{(the bilinear expression T of the point } (x_1, y_1)\\text{)} \\tag{4.19}',
      note: 'The T machine: built from S by x² → xx₁, y² → yy₁, 2x → x + x₁, 2y → y + y₁. Workhorse witness: at M(4, 2) on C, T = 4x + 2y − 2(x + 4) + (y + 2) − 20 = 2x + 3y − 26.',
    },
    {
      kind: 'derivation',
      title: 'The chord bisected at M is T = S₁',
      statement: 'Claim: for a point M(x₁, y₁) inside the circle S = 0, the unique chord having M as its midpoint is the line T = S₁, where T is the bilinear expression of Equation (4.19).',
      steps: [
        {
          label: 'The midpoint lies on the perpendicular from the centre',
          explanation: 'The radii to the two ends of any chord are equal, so the triangle is isosceles and the altitude from the centre bisects the chord — the argument of the chord-length derivation, run in reverse. Hence the chord bisected at M is exactly the chord through M PERPENDICULAR to CM: perpendicularity pins the direction.',
          formula: '\\text{chord bisected at } M \\;\\Longleftrightarrow\\; \\text{chord} \\perp CM \\text{ and passes through } M',
        },
        {
          label: 'Write that chord directly',
          explanation: 'The chord is the line through $(x_1, y_1)$ whose normal is the vector $CM = (x_1 + g,\\, y_1 + f)$: its equation is $(x - x_1)(x_1 + g) + (y - y_1)(y_1 + f) = 0$ — point–normal form, nothing more.',
          formula: '(x - x_1)(x_1 + g) + (y - y_1)(y_1 + f) = 0',
        },
        {
          label: 'Reshuffle into the T = S₁ form',
          explanation: 'Expand: $x(x_1 + g) + y(y_1 + f) = x_1(x_1 + g) + y_1(y_1 + f)$. Add $g x_1 + f y_1 + c$ to BOTH sides: the left becomes $x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = T$, and the right becomes $x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c = S_1$. The chord’s equation is exactly $T = S_1$.',
          formula: 'T = S_1',
        },
        {
          label: 'Uniqueness and the shortest-chord corollary',
          explanation: 'Perpendicularity chose the direction, so no other chord through M has M as midpoint — the line is unique. Moreover every chord through M sits at distance from the centre at most CM (its perpendicular foot cannot be farther than the point M on it), and chord length shrinks as that distance grows; the maximum distance CM is attained only when the foot IS M. So the bisected chord is also the SHORTEST chord through M.',
          formula: 'd(C, \\text{ chord through } M) \\le CM, \\text{ equality iff the chord is bisected at } M',
        },
      ],
      result: 'The chord bisected at M(x₁, y₁) is T = S₁ — Equation (4.20) — unique, perpendicular to CM, and the shortest chord of the pencil through M.',
    },
    {
      kind: 'equation',
      latex: 'T = S_1 \\qquad \\text{(the chord of } S = 0 \\text{ bisected at } (x_1, y_1)\\text{)} \\tag{4.20}',
      note: 'The midpoint-chord machine. Witness: M(4, 2) on C has S₁ = −12 and T = 2x + 3y − 26, so the chord is 2x + 3y = 14, of length 4√3 ≈ 6.9282, with CM² = 13 and CM ⊥ chord since (2, 3)·(3, −2) = 0.',
    },
    {
      kind: 'para',
      text: 'Run the witness end to end. The point $M(4, 2)$: first the census, $S_1 = 16 + 4 - 16 + 4 - 20 = -12 < 0$ — inside, as every chord midpoint must be, and the negative value is exactly what makes the machinery honest here. Next the T expression: $4x + 2y - 2(x + 4) + (y + 2) - 20 = 2x + 3y - 26$. The sentence $T = S_1$ reads $2x + 3y - 26 = -12$, and the chord emerges as $2x + 3y = 14$ — passing through $M$ since $2 \\cdot 4 + 3 \\cdot 2 = 14$ ✓. The perpendicularity is a two-second dot product: $CM = (2, 3)$, the chord’s direction vector is $(3, -2)$ (perpendicular to the normal $(2, 3)$), and $(2, 3) \\cdot (3, -2) = 6 - 6 = 0$. The length comes from Equation (4.15) with $d^2 = CM^2 = 13$: the chord measures $2\\sqrt{25 - 13} = 2\\sqrt{12} = 4\\sqrt{3} \\approx 6.9282$. Every number in that chain is pinned, and the figure below assembles them into one picture.',
    },
    {
      kind: 'figure',
      caption: 'The chord of C bisected at M(4, 2), built by T = S₁. The chord 2x + 3y = 14 crosses the circle with M ringed at its middle, the green segment CM carries the census CM² = 2² + 3² = 13, the red right-angle mark certifies CM ⊥ chord, and the badge repeats the dot product (2, 3)·(3, −2) = 0. The chord measures 4√3 ≈ 6.9282 — the shortest of all chords through M.',
      svg: cg402F6(
        'The chord 2x + 3y = 14 of the workhorse circle, bisected at M(4, 2) and perpendicular to CM',
        'A coordinate frame with the workhorse circle centred at (2, −1) with radius 5, the solid orange chord 2x + 3y = 14 meeting the circle at two orange endpoint dots, the ringed ink point M(4, 2) at its middle with the census S₁ = −12, the green segment CM with label CM: (2, 3), CM² = 13, and a red right-angle mark at M between CM and the chord. A badge repeats the perpendicularity check (2, 3)·(3, −2) = 0 and the chord length 4√3 ≈ 6.9282.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The shortest chord through a point',
      text: 'Among all chords of a circle that pass through a fixed interior point M, the chord BISECTED at M — the line T = S₁ — is the shortest. The reason is pure monotony in the best sense: a chord through M sits at distance $d \\le CM$ from the centre, chord length is the decreasing function $2\\sqrt{r^2 - d^2}$ of that distance, and the largest available distance $d = CM$ is achieved exactly when M is the foot of the perpendicular — that is, by the bisected chord. The two faint competitor chords in the solution diagram of the exercise ladder make the shrinkage visible: lengths 8 and 2√21 ≈ 9.1651 against the champion 4√3 ≈ 6.9282.',
    },
    {
      kind: 'para',
      text: 'One special case of the machine deserves a paragraph of its own, because the next lesson is built on it. Suppose the point $(x_1, y_1)$ is not inside but ON the circle, so that $S_1 = 0$. The sentence $T = S_1$ then collapses to $T = 0$ — and the “chord” it names is the degenerate one whose two ends have coalesced at the point itself, which is precisely the TANGENT to the circle at $(x_1, y_1)$. The bilinear expression T is therefore two machines in one: for an interior point it builds the midpoint chord, and for a boundary point it builds the tangent. The same letters, one equation, two verdicts — and a reader who has wired $T = S_1$ and $T = 0$ together in this lesson will find that the tangent-at-a-point formula, the chord of contact and the pair-of-tangents identity of lesson 4.3 are all reruns of tonight’s cast.',
    },

    /* -------------------------------------------------------------- */
    /* 8. THE LADDER ASSEMBLED                                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Look back down the ladder and notice how short it is. One function — the circle’s own left-hand side, evaluated at a point — answered every question of the lesson. Its sign said where the point sits (outside, on, inside); its companion $PC \\pm r$ measured the longest and shortest reaches; the distance of a LINE from the centre, against the same radius, ruled the three-way meeting census and, at equality, produced every tangent; the square root of the very same $S_1$ measured tangents; the product $PA \\cdot PB = S_1$ made that measurement secant-independent; and the bilinear reshuffle $T = S_1$ built chords from their midpoints. Nothing in the ladder required factorising a conic, differentiating, or anything beyond linear algebra, one quadratic’s discriminant, and Pythagoras — which is exactly why examiners prize these questions: they are quick to ask and merciless to the unprepared.',
    },
    {
      kind: 'para',
      text: 'The next lesson spends this ladder immediately. Lesson 4.3 builds the tangent at a point of the circle by the sentence $T = 0$ — our bilinear machine with the right side zeroed, valid precisely because a point ON the circle has $S_1 = 0$ — and then assembles the PAIR of tangents from an external point into the single second-degree equation $SS_1 = T^2$, whose coefficients are the very $S$, $S_1$ and $T$ this lesson has been exercising. The chord of contact, the normal, and the director circle all follow. A reader who can fire the six rungs below without hesitation will find lesson 4.3 a construction site with the materials already delivered.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this sits in the examination',
      text: 'The ladder is a catalogue of examination items, each worth its minutes. Expect: “show that the point … lies outside/inside” by one $S_1$ evaluation; “greatest and least distance” by $PC \\pm r$ with the nearest/farthest points named; “find k if the line … touches the circle” by the tangency condition (the $|k| = 25$ pattern); “find the length of the tangent from …” by $\\sqrt{S_1}$; and “find the chord bisected at …” by $T = S_1$. The classic lost marks, all rehearsed to refusal in this lesson: reading $S_1$ as a distance instead of a squared difference; forgetting the absolute value in the inside minimum $r - PC$; declaring a miss to be a tangent because the arithmetic nearly matched; dropping the square root in the tangent length; and writing $T = 0$ where the midpoint chord demands $T = S_1$. Run both routes — distance and discriminant — whenever a verdict matters.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'S₁ sign trichotomy: S₁ > 0 outside, S₁ = 0 on, S₁ < 0 inside — because S₁ = PC² − r² is an identity; the interior region is exactly S < 0.',
        'Maximum and minimum distance: PC + r and |PC − r|, both attained on the line CP; the witnesses √41 ± 5 ≈ 11.4031, 1.4031 from outside and 6, 4 from inside.',
        'Line–circle trichotomy: d < r secant, d = r tangent, d > r miss — decidable equally by the discriminant of the substituted quadratic; chord length 2√(r² − d²).',
        'Tangency condition: distance equals radius; the contact is the foot of the perpendicular from the centre; witnesses |k| = 25 and c₀ = −3 ± 5√2.',
        'Tangent length and power: PA = √S₁ on each tangent, and PA · PB = S₁ on every secant — the power of the point; witnesses 4, 2√7 ≈ 5.2915, 12, and the identity (√41 − 5)(√41 + 5) = 16.',
        'Chord bisected at M: the line T = S₁ — unique, perpendicular to CM, and the shortest chord through M; witness 2x + 3y = 14 of length 4√3 ≈ 6.9282.',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. THE VOCABULARY REGISTER                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'S₁ (the value of S at a point)', def: 'The circle’s left-hand side evaluated at P(x₁, y₁): x₁² + y₁² + 2gx₁ + 2fy₁ + c. Identically S₁ = PC² − r²; its sign positions the point and its square root (when non-negative) measures the tangent from it.' },
        { term: 'The sign trichotomy', def: 'S₁ > 0 outside, S₁ = 0 on the circle, S₁ < 0 inside — the whole position question settled by one evaluation.' },
        { term: 'Region reading', def: 'The interior of a circle is the solution set S(x, y) < 0 and the exterior S(x, y) > 0; interrogating a region is testing one sample point.' },
        { term: 'Greatest and least distance (PC ± r)', def: 'The extremes of the distance from P to the circle, attained at the two points where the line CP pierces the circle; the absolute value guards the inside case.' },
        { term: 'Nearest and farthest points', def: 'N = C + r·(P − C)⁄PC and F = C − r·(P − C)⁄PC — the intersections of the circle with the line CP; on C from (3, −1) they are (7, −1) and (−3, −1).' },
        { term: 'The line–circle trichotomy', def: 'Secant (d < r, two meetings), tangent (d = r, one double meeting), miss (d > r, none); equivalently the sign of the discriminant of the substituted quadratic.' },
        { term: 'Chord length 2√(r² − d²)', def: 'The length of the chord cut by a line at distance d from the centre — twice the Pythagorean half-chord; the foot of the perpendicular from the centre is always the chord’s midpoint.' },
        { term: 'Tangency condition', def: 'A line touches a circle exactly when its distance from the centre equals the radius; the contact point is the foot of the perpendicular, and the radius there is perpendicular to the line.' },
        { term: 'Tangent length √S₁', def: 'Each tangent segment from an external point P has length √S₁ — the right-triangle read PA² = PC² − r² = S₁; zero on the circle, unreal inside.' },
        { term: 'Power of a point', def: 'The invariant product PA · PB = S₁ over all secants through P; the tangent-secant theorem PA² = S₁ is its equal-roots limit; signed negative inside.' },
        { term: 'T (the bilinear expression)', def: 'The linear expression obtained from S by x² → xx₁, y² → yy₁, 2x → x + x₁, 2y → y + y₁; T evaluated at the point returns S₁, and T = 0 will be the tangent at a point of the circle in lesson 4.3.' },
        { term: 'T = S₁ (the midpoint chord)', def: 'The unique chord of the circle bisected at the interior point (x₁, y₁); perpendicular to CM, hence the shortest chord through the point; witness 2x + 3y = 14 at M(4, 2) on C.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE QUIZ                                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'On the circle x² + y² − 4x + 2y − 20 = 0, the value of S₁ at the point P(7, 3), and the position it certifies, are',
          options: ['S₁ = 41 — outside, since PC² = 41', 'S₁ = 0 — the point lies on the circle', 'S₁ = −16 — inside the circle', 'S₁ = 25 — outside, exactly one radius clear', 'S₁ = 16 — outside the circle'],
          answer: 4,
          explain: 'Direct census: 49 + 9 − 28 + 6 − 20 = 16, and the identity agrees since PC² = (7−2)² + (3+1)² = 41 while 41 − 25 = 16 — outside, with PC = √41 ≈ 6.4031 clearing r = 5. Option 1 computes PC² = 41 and stops one subtraction short: S₁ = PC² − r², not PC². Option 2 evaluates at the wrong witness — it is (7, −1) whose S₁ vanishes on this circle, not (7, 3). Option 3 flips the sign of the difference (16 would have to be negative for an inside verdict, and PC > 5 forbids that outright). Option 4 quotes the radius squared, a number that belongs to no point in particular. Only 16, positive, matches both the substitution and the distance identity.',
        },
        {
          q: 'From the interior point R(3, −1), the LEAST distance to the circle x² + y² − 4x + 2y − 20 = 0 is',
          options: ['1 — the distance PC itself', '4 — r − PC = 5 − 1', '5 — the radius, which is always the minimum reach', '6 — r + PC, the greatest distance', '24 — the size of S₁ at the point'],
          answer: 1,
          explain: 'Here PC = 1 (the point sits directly left of the centre), and for an interior point the least distance is r − PC = 5 − 1 = 4, attained at (7, −1) — the boundary point of the opening census. Option 1 quotes PC, which measures the distance to the CENTRE, not to the circle. Option 3 names the radius, which is the reach from the centre, not from R — the distances from R to the circle actually range between 4 and 6. Option 4 is the GREATEST distance, the classic max–min swap that the absolute value in Equation (4.12) exists to prevent. Option 5 treats |S₁| = 24 as a distance, but S₁ is a squared difference (PC² − r² = 1 − 25 = −24); its magnitude is not a length, and no square root was taken.',
        },
        {
          q: 'The line 3x + 4y + k = 0 touches the circle x² + y² = 25 exactly when',
          options: ['k = 25 only', 'k = −25 only', 'k = ±25', 'k = 0', 'k = ±125'],
          answer: 2,
          explain: 'The distance from the origin to the line is |k|⁄√(3² + 4²) = |k|⁄5, and tangency demands |k|⁄5 = 5, so |k| = 25: two parallel tangents, 3x + 4y = ±25, touching at (3, 4) and (−3, −4). Option 1 and Option 2 each keep half the family — one sign only — forgetting that a tangency condition on a parameter is a quadratic equation with two roots. Option 4 gives the line through the centre (distance 0), the configuration as far from tangency as a line can get. Option 5 comes from equating the distance to r² = 25 instead of r = 5, squaring the right side by slip. Only |k| = 25 satisfies the boundary condition d = r.',
        },
        {
          q: 'From the external point (9, −3), the length of each tangent drawn to the circle x² + y² − 4x + 2y − 20 = 0 is',
          options: ['28 — the value of S₁ itself', '√53 ≈ 7.2801 — the distance PC', '2√7 ≈ 5.2915', '√7 ≈ 2.6458', '√78 ≈ 8.8318'],
          answer: 2,
          explain: 'The census: S₁ = 81 + 9 − 36 − 6 − 20 = 28 > 0, so each tangent has length √S₁ = √28 = √(4 · 7) = 2√7 ≈ 5.2915, verified by the right triangle PC² − r² = (49 + 4) − 25 = 28. Option 1 forgets the square root: S₁ is a squared length, and handing up 28 as a length is a category error. Option 2 quotes PC = √53, the HYPOTENUSE of the contact triangle, not the tangent leg. Option 4 drops the factor 2 inside the radical, simplifying √28 as if it were √7. Option 5 adds the squares (53 + 25 = 78) where the tangent construction subtracts them (53 − 25 = 28) — Pythagoras run backwards.',
        },
        {
          q: 'The chord of the circle x² + y² − 4x + 2y − 20 = 0 that is bisected at M(4, 2) has equation',
          options: ['2x + 3y = −12', '2x + 3y = 14', '2x + 3y = 26', '2x + 3y = 38', '3x + 2y = 14'],
          answer: 1,
          explain: 'Build T at M: 4x + 2y − 2(x + 4) + (y + 2) − 20 = 2x + 3y − 26, and S₁ at M is 16 + 4 − 16 + 4 − 20 = −12; the chord is T = S₁, i.e. 2x + 3y − 26 = −12, i.e. 2x + 3y = 14 — through M since 2 · 4 + 3 · 2 = 14, perpendicular to CM since (2, 3)·(3, −2) = 0. Option 1 writes the raw value S₁ = −12 as the right side without carrying the constant: the equation would not even pass through M. Option 3 solves T = 0, giving 2x + 3y = 26 — the line before the midpoint move; it fails the through-test 2 · 4 + 3 · 2 = 14 ≠ 26. Option 4 flips the sign of S₁ (using +12), landing at 38. Option 5 swaps the coefficients: the normal must be CM = (2, 3), the direction from C(2, −1) to M(4, 2), not (3, 2).',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. THE EXERCISES — the ladder L1 to L5                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — eleven questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Evaluate S₁ for the circle x² + y² − 4x + 2y − 20 = 0 at each of the four points (7, 3), (7, −1), (3, −1) and (9, −3), and state in each case whether the point lies outside, on, or inside the circle.',
              solution: [
                'For C the value is $S_1 = x_1^2 + y_1^2 - 4x_1 + 2y_1 - 20$ — substitute each point in turn.',
                'At $(7, 3)$: $49 + 9 - 28 + 6 - 20 = 16 > 0$ — outside.',
                'At $(7, -1)$: $49 + 1 - 28 - 2 - 20 = 0$ — exactly on the circle.',
                'At $(3, -1)$: $9 + 1 - 12 - 2 - 20 = -24 < 0$ — inside.',
                'At $(9, -3)$: $81 + 9 - 36 - 6 - 20 = 28 > 0$ — outside.',
                'Distance cross-check: centre $(2, -1)$, $r = 5$; the four PC values are $\\sqrt{41} \\approx 6.4031$, $5$, $1$ and $\\sqrt{53} \\approx 7.2801$ — outside, on, inside, outside, agreeing with every sign.',
              ],
              answer: 'S₁ = 16, 0, −24, 28 — outside, on the circle, inside, outside.',
            },
            {
              q: 'Find the greatest and least distances from the point (7, 3) to the circle x² + y² − 4x + 2y − 20 = 0, and name the two points of the circle where the extremes are attained.',
              solution: [
                'Centre $C(2, -1)$, $r = 5$, and $PC = \\sqrt{(7-2)^2 + (3+1)^2} = \\sqrt{41} \\approx 6.4031$ — external.',
                'Greatest distance: $PC + r = \\sqrt{41} + 5 \\approx 11.4031$.',
                'Least distance: $PC - r = \\sqrt{41} - 5 \\approx 1.4031$.',
                'Unit direction from C towards P is $\\frac{1}{\\sqrt{41}}(5, 4)$, so the nearest point is $\\left(2 + \\frac{25}{\\sqrt{41}},\\, -1 + \\frac{20}{\\sqrt{41}}\\right) \\approx (5.9039, 2.1233)$ and the farthest is $\\left(2 - \\frac{25}{\\sqrt{41}},\\, -1 - \\frac{20}{\\sqrt{41}}\\right) \\approx (-1.9039, -4.1233)$.',
                'Both extremes sit on the line CP — the triangle inequality $PX \\le PC + CX$ and its reverse forbid any off-axis point from competing.',
              ],
              answer: 'Greatest √41 + 5 ≈ 11.4031 at ≈ (−1.9039, −4.1233); least √41 − 5 ≈ 1.4031 at ≈ (5.9039, 2.1233) — both on the line CP.',
            },
            {
              q: 'Classify each meeting by computing d(C, line) and comparing with r = 5, for the circle x² + y² − 4x + 2y − 20 = 0 against: (i) x + y = 5, (ii) 4x − 3y + 25 = 0, (iii) x = 7.',
              solution: [
                'The centre is $(2, -1)$ throughout.',
                '(i) $d = \\frac{|2 + (-1) - 5|}{\\sqrt{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2} \\approx 2.8284 < 5$ — secant.',
                '(ii) $d = \\frac{|4 \\cdot 2 - 3(-1) + 25|}{5} = \\frac{36}{5} = 7.2 > 5$ — the line misses the circle; no chord exists.',
                '(iii) $d = |7 - 2| = 5 = r$ — the boundary case: tangent, touching at $(7, -1)$, the point where $S_1 = 0$.',
                'Verdicts: secant, miss, tangent — the full trichotomy of Equation (4.13) exercised in one trio.',
              ],
              answer: '(i) 2√2 < 5, secant; (ii) 7.2 > 5, miss; (iii) d = 5 = r, tangent at (7, −1).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Determine every value of k for which the line 3x + 4y + k = 0 touches the circle x² + y² = 25, and write down the contact point of each tangent.',
              solution: [
                'Distance from the origin to the line: $d = \\frac{|k|}{\\sqrt{9 + 16}} = \\frac{|k|}{5}$.',
                'Tangency is the boundary case: $\\frac{|k|}{5} = 5$, so $|k| = 25$ and $k = \\pm 25$.',
                'Contacts are the feet of the perpendiculars from the origin: for $ax + by + c = 0$ the foot from $(0, 0)$ is $\\left(-\\frac{ac}{a^2+b^2},\\, -\\frac{bc}{a^2+b^2}\\right)$, i.e. $\\left(-\\frac{3k}{25}, -\\frac{4k}{25}\\right)$ here.',
                'For $k = -25$ the foot is $(3, 4)$; for $k = 25$ it is $(-3, -4)$.',
                'Check both: $3 \\cdot 3 + 4 \\cdot 4 - 25 = 0$ ✓ and $3(-3) + 4(-4) + 25 = 0$ ✓; each foot satisfies $x^2 + y^2 = 25$ ✓. The two contacts are the ends of the diameter $y = \\tfrac{4}{3}x$, perpendicular to the tangent pair.',
              ],
              answer: 'k = ±25; the tangents 3x + 4y − 25 = 0 and 3x + 4y + 25 = 0 touch at (3, 4) and (−3, −4).',
            },
            {
              q: 'Compute the length of each tangent drawn from P(−2, 4) to the circle x² + y² − 4x + 2y − 20 = 0, and verify your answer through the right triangle P–A–C.',
              solution: [
                'Census first: $S_1 = 4 + 16 + 8 + 8 - 20 = 16 > 0$ — P is outside, so two real tangents exist.',
                'Tangent length: $PA = \\sqrt{S_1} = \\sqrt{16} = 4$ — and both tangents from one external point are equal, so EACH has length 4.',
                'Right-triangle verification: $PC^2 = (-2 - 2)^2 + (4 + 1)^2 = 16 + 25 = 41$, and $PC^2 - r^2 = 41 - 25 = 16 = S_1$ ✓ — hypotenuse and radius leg force the tangent leg.',
                'The sign census and the distance route agree: $PC = \\sqrt{41} \\approx 6.4031 > 5 = r$, external, as $S_1 > 0$ already testified.',
                'Bonus read: 16 is also the power of P — on any secant through P, the product of the two segment lengths must again be 16.',
              ],
              answer: 'Each tangent has length √16 = 4; the verification reads PC² − r² = 41 − 25 = 16 = S₁.',
            },
            {
              q: 'The line y = x + 1 cuts the circle x² + y² − 4x + 2y − 20 = 0. Confirm the cut by the distance route, find the chord length by Pythagoras AND by direct substitution, and exhibit both endpoints.',
              figures: [
                {
                  caption: 'The secant y = x + 1 on C: the foot of the perpendicular from the centre is (0, 1) at distance 2√2, the chord measures 2√17 ≈ 8.2462, and the substituted quadratic 2x² − 17 = 0 tells the same story in algebra — discriminant 136, two real roots.',
                  svg: cg402QF1(
                    'Solution diagram: the secant y = x + 1 cutting the workhorse circle C, with chord 2√17 and foot (0, 1)',
                    'A coordinate frame with the workhorse circle centred at (2, −1) with radius 5 and the amber line y = x + 1 meeting it at two orange points with abscissae ±√34⁄2 ≈ ±2.9155. The dashed green perpendicular from the centre to the foot (0, 1) is labelled CF = 2√2 ≈ 2.828 < 5, a red right-angle mark sits at the foot, and badges record the chord length 2√17 ≈ 8.2462 and the pair of verdicts: distance route 2√2 < 5 and discriminant route 2x² − 17 = 0 with discriminant 136.',
                  ),
                },
              ],
              solution: [
                'Distance route: $d = \\frac{|2 - (-1) + 1|}{\\sqrt{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2} \\approx 2.8284 < 5$ — secant, two real meetings.',
                'Chord by Pythagoras: $2\\sqrt{r^2 - d^2} = 2\\sqrt{25 - 8} = 2\\sqrt{17} \\approx 8.2462$.',
                'Substitution route: put $y = x + 1$ into the circle: $x^2 + (x+1)^2 - 4x + 2(x+1) - 20 = 2x^2 - 17 = 0$, discriminant $0 - 4 \\cdot 2 \\cdot (-17) = 136 > 0$ — the same verdict in algebra.',
                'Roots: $x = \\pm\\sqrt{\\tfrac{17}{2}} = \\pm\\tfrac{\\sqrt{34}}{2} \\approx \\pm 2.9155$; the endpoints are $\\left(\\tfrac{\\sqrt{34}}{2},\\, \\tfrac{\\sqrt{34}}{2} + 1\\right) \\approx (2.9155, 3.9155)$ and $\\left(-\\tfrac{\\sqrt{34}}{2},\\, -\\tfrac{\\sqrt{34}}{2} + 1\\right) \\approx (-2.9155, -1.9155)$.',
                'Direct length: the roots differ by $\\sqrt{34} \\approx 5.8310$ in $x$ and equally in $y$ (slope 1), so the chord measures $\\sqrt{34} \\cdot \\sqrt{2} = \\sqrt{68} = 2\\sqrt{17}$ ✓ — both routes land on the same number.',
                'Midpoint check: the foot of the perpendicular is $(0, 1)$, on the line, at distance $\\sqrt{(0-2)^2 + (1+1)^2} = \\sqrt{8} = 2\\sqrt{2}$ ✓ — and it is exactly the midpoint of the two endpoints.',
              ],
              answer: 'Secant (2√2 < 5); chord 2√17 ≈ 8.2462 by both routes; endpoints (±√34⁄2, ±√34⁄2 + 1) with midpoint (0, 1).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Find the chord of the circle x² + y² − 4x + 2y − 20 = 0 that is bisected at M(4, 2); verify that CM is perpendicular to it, compute its length, and justify that it is the shortest chord through M.',
              figures: [
                {
                  caption: 'Three chords through M(4, 2) on the workhorse circle: the horizontal y = 2 of length 8, the vertical x = 4 of length 2√21 ≈ 9.1651, and the T = S₁ chord 2x + 3y = 14 of length 4√3 ≈ 6.9282 — the bisected chord is the shortest of the family, exactly as the distance-monotony argument promises.',
                  svg: cg402QF2(
                    'Solution diagram: three chords through M(4, 2) on the workhorse circle, the T = S₁ chord being the shortest',
                    'A coordinate frame with the workhorse circle centred at (2, −1) with radius 5 and the ringed ink point M(4, 2). Two faint amber chords pass through M — the horizontal of length 8 and the vertical of length 2√21 ≈ 9.1651 — while the solid orange chord 2x + 3y = 14 of length 4√3 ≈ 6.9282 crosses the circle through M, with the dashed green segment CM of squared length 13. A badge states that the bisected chord is the shortest through M.',
                  ),
                },
              ],
              solution: [
                'Census: $S_1$ at $(4, 2)$ is $16 + 4 - 16 + 4 - 20 = -12 < 0$ — inside, as every chord midpoint must be.',
                'Build T: $4x + 2y - 2(x + 4) + (y + 2) - 20 = 2x + 3y - 26$.',
                'The bisected chord is $T = S_1$: $2x + 3y - 26 = -12$, i.e. $2x + 3y = 14$ — through M since $2 \\cdot 4 + 3 \\cdot 2 = 14$ ✓.',
                'Perpendicularity: $CM = (2, 3)$; the chord’s direction vector is $(3, -2)$; the dot product $(2, 3) \\cdot (3, -2) = 6 - 6 = 0$ ✓.',
                'Length: $CM^2 = 4 + 9 = 13$, so the chord measures $2\\sqrt{25 - 13} = 2\\sqrt{12} = 4\\sqrt{3} \\approx 6.9282$.',
                'Shortest: any chord through M sits at distance at most $CM$ from the centre, and chord length $2\\sqrt{r^2 - d^2}$ decreases as $d$ grows; the maximum $d = CM = \\sqrt{13}$ is attained only when the foot IS M — by this chord alone. The diagram’s competitors measure 8 and $2\\sqrt{21} \\approx 9.1651$, both longer ✓.',
              ],
              answer: 'The chord is 2x + 3y = 14, with CM ⊥ chord verified by (2, 3)·(3, −2) = 0, length 4√3 ≈ 6.9282 — the shortest chord through M(4, 2).',
            },
            {
              q: 'The vertical line x = 7 meets the circle x² + y² − 4x + 2y − 20 = 0. Classify the meeting by BOTH routes — distance and discriminant — and give the meeting point.',
              solution: [
                'Distance route: $d = |7 - 2| = 5 = r$ — the boundary case of the trichotomy: tangent.',
                'Substitution route: put $x = 7$ into the circle: $49 + y^2 - 28 + 2y - 20 = y^2 + 2y + 1 = (y + 1)^2 = 0$ — a perfect square, discriminant $4 - 4 = 0$ ✓.',
                'The double root $y = -1$ names the single meeting point $(7, -1)$ — counted twice, the tangent verdict written in algebra’s own hand.',
                'Geometry check: the radius from $(2, -1)$ to $(7, -1)$ is horizontal, the line $x = 7$ is vertical — perpendicular at the contact ✓; and the opening census gave $S_1 = 0$ at $(7, -1)$, the point sitting exactly on the circle.',
                'Chord bookkeeping, for contrast: Equation (4.15) with $d = r$ gives $2\\sqrt{25 - 25} = 0$ — the “chord” of a tangent has length zero, the degenerate case that keeps the formula honest.',
              ],
              answer: 'Tangent at (7, −1): the distance route gives d = 5 = r and the substitution gives (y + 1)² = 0 — one double meeting.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Find every value of c₀ for which the line x + y + c₀ = 0 is tangent to the circle x² + y² − 4x + 2y − 20 = 0, and give the contact point of each tangent.',
              solution: [
                'Centre $(2, -1)$, $r = 5$; the distance is $d = \\frac{|2 + (-1) + c_0|}{\\sqrt{2}} = \\frac{|1 + c_0|}{\\sqrt{2}}$.',
                'Tangency: $\\frac{|1 + c_0|}{\\sqrt{2}} = 5$, so $|1 + c_0| = 5\\sqrt{2}$ and $c_0 = -1 \\pm 5\\sqrt{2} \\approx 6.0711$ or $-8.0711$.',
                'Contacts are the feet of the perpendiculars from C. For $c_0 = -1 + 5\\sqrt{2}$ the line’s value at C is $1 + c_0 = 5\\sqrt{2}$, so the foot is $(2, -1) - \\frac{5\\sqrt{2}}{2}(1, 1) \\approx (-1.5355, -4.5355)$.',
                'For $c_0 = -1 - 5\\sqrt{2}$ the foot is $(2, -1) + \\frac{5\\sqrt{2}}{2}(1, 1) \\approx (5.5355, 2.5355)$.',
                'Both feet satisfy the circle: each is at squared distance $\\left(\\tfrac{5\\sqrt{2}}{2}\\right)^2 + \\left(\\tfrac{5\\sqrt{2}}{2}\\right)^2 = 25$ from the centre ✓, and their midpoint is $(2, -1) = C$ — the contacts are diametrically opposite, as the two parallel tangents of a circle always are.',
              ],
              answer: 'c₀ = −1 ± 5√2 ≈ 6.0711, −8.0711; contacts ≈ (−1.5355, −4.5355) and ≈ (5.5355, 2.5355), the ends of a diameter of slope 1.',
            },
            {
              q: 'The horizontal secant y = 3 passes through P(7, 3) and cuts the circle x² + y² − 4x + 2y − 20 = 0 at A and B. Find A and B, verify that PA · PB = S₁, and deduce the tangent length from P without drawing any tangent.',
              solution: [
                'Substitute $y = 3$ into the circle: $x^2 + 9 - 4x + 6 - 20 = x^2 - 4x - 5 = 0$, i.e. $(x - 5)(x + 1) = 0$.',
                'The meetings are $A(5, 3)$ and $B(-1, 3)$ — both on the circle ✓ (e.g. $25 + 9 - 20 + 6 - 20 = 0$ at A).',
                'Segments from $P(7, 3)$: $PA = |7 - 5| = 2$ and $PB = |7 - (-1)| = 8$.',
                'Product: $PA \\cdot PB = 2 \\cdot 8 = 16$; independently, $S_1$ at $(7, 3)$ is $49 + 9 - 28 + 6 - 20 = 16$ — the power identity $PA \\cdot PB = S_1$ holds to the last unit.',
                'Tangent length without a tangent: $PA_{\\text{tangent}} = \\sqrt{PA \\cdot PB} = \\sqrt{16} = 4$ — the tangent is the geometric mean of the two secant segments, the tangent-secant theorem in one line.',
                'The same 16 appears factorised as $(\\sqrt{41} - 5)(\\sqrt{41} + 5) = 41 - 25$: secant product, tangent square and the value of S at P are one number wearing three costumes.',
              ],
              answer: 'A(5, 3), B(−1, 3); PA · PB = 2 · 8 = 16 = S₁; the tangent from P has length √16 = 4.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A point P lies at distance 13 from the centre of the circle x² + y² − 4x + 2y − 20 = 0 — take P = (15, −1) on the horizontal through the centre. Compute S₁, the tangent length, the greatest and least distances from P to the circle, and verify the power identity on the secant y = −1.',
              solution: [
                'Confirm the premise: $PC = |15 - 2| = 13$ along the horizontal through $(2, -1)$ ✓.',
                'Power first: $S_1 = PC^2 - r^2 = 169 - 25 = 144$; direct substitution agrees: $225 + 1 - 60 - 2 - 20 = 144$ ✓.',
                'Tangent length: $\\sqrt{144} = 12$ — and $5^2 + 12^2 = 13^2$ makes the contact triangle the 5-12-13 triple, the hypotenuse PC and the legs r and tangent.',
                'Extremes: greatest $PC + r = 18$, least $PC - r = 8$; the nearest point is $(7, -1)$ and the farthest $(-3, -1)$, both on the horizontal through C.',
                'Secant $y = -1$ through P: $x^2 + 1 - 4x - 2 - 20 = x^2 - 4x - 21 = (x - 7)(x + 3) = 0$ — the meetings $(7, -1)$ and $(-3, -1)$, precisely the nearest and farthest points.',
                'Power check: $PA \\cdot PB = |15 - 7| \\cdot |15 - (-3)| = 8 \\cdot 18 = 144 = S_1$ ✓ — the identity survives on this secant too, and the tangent length 12 is the geometric mean $\\sqrt{8 \\cdot 18}$.',
              ],
              answer: 'S₁ = 144; tangent length 12 (the 5-12-13 triangle); greatest and least distances 18 and 8; the secant y = −1 certifies 8 · 18 = 144 = S₁.',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 12. THE FORMULA CARDS                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The value of S at a point',
      latex: 'S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c = PC^2 - r^2',
      note: 'An identity, not a coincidence: the sign of S₁ positions the point (positive outside, zero on, negative inside), and the interior region is exactly S < 0. Witnesses on C: 16, 0, −24 at (7, 3), (7, −1), (3, −1).',
    },
    {
      kind: 'formula',
      name: 'Greatest and least distance from P',
      latex: 'd_{\\max} = PC + r, \\qquad d_{\\min} = |PC - r|',
      note: 'Both extremes attained on the line CP; witnesses √41 + 5 ≈ 11.4031 and √41 − 5 ≈ 1.4031 from (7, 3), and 6, 4 from the interior point (3, −1).',
    },
    {
      kind: 'formula',
      name: 'The line–circle trichotomy',
      latex: 'd < r:\\ \\text{secant}; \\qquad d = r:\\ \\text{tangent}; \\qquad d > r:\\ \\text{miss}',
      note: 'Decided equally by the discriminant of the substituted quadratic (> 0, = 0, < 0); witnesses 2√2 < 5 for y = x + 1, 7.2 > 5 for 4x − 3y + 25 = 0, and d = r for x = 7.',
    },
    {
      kind: 'formula',
      name: 'Chord cut by a line',
      latex: 'AB = 2\\sqrt{\\,r^2 - d^2\\,}',
      note: 'Twice the Pythagorean half-chord; the foot of the perpendicular from the centre is the chord’s midpoint. Witness: 2√(25 − 8) = 2√17 ≈ 8.2462 on both y = x + 1 and x + y = 5.',
    },
    {
      kind: 'formula',
      name: 'The tangency condition',
      latex: 'd(C,\\ lx + my + n = 0) = r',
      note: 'The boundary case of the trichotomy; the contact point is the foot of the perpendicular from the centre. Witnesses: |k| = 25 on x² + y² = 25, and c₀ = −3 ± 5√2 on C.',
    },
    {
      kind: 'formula',
      name: 'Length of the tangent from P',
      latex: 'PA = \\sqrt{S_1} = \\sqrt{PC^2 - r^2}',
      note: 'The right-triangle read at the contact; both tangents from one external point are equal. Witnesses: 4 from (7, 3), 2√7 ≈ 5.2915 from (9, −3), 12 at PC = 13, and 0 on the circle.',
    },
    {
      kind: 'formula',
      name: 'The power of a point',
      latex: 'PA \\cdot PB = S_1',
      note: 'Invariant over every secant through P; the tangent-secant theorem PA² = S₁ is the equal-roots limit. Witness: (√41 − 5)(√41 + 5) = 41 − 25 = 16, and 2 · 8 = 16 on the secant y = 3.',
    },
    {
      kind: 'formula',
      name: 'The chord bisected at a point',
      latex: 'T = S_1, \\qquad T = x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c',
      note: 'The unique chord with midpoint (x₁, y₁); perpendicular to CM, hence the shortest chord through the point. Witness: T = 2x + 3y − 26 with S₁ = −12 at M(4, 2) gives 2x + 3y = 14, length 4√3 ≈ 6.9282.',
    },
  ],
}
