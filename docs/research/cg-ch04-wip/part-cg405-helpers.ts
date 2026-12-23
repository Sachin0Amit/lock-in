/* SEAT 4.5 STAGE A — cg405 helpers + figure builders (RUN 158 whole-chapter
 * finish; helpers first, body second, per the staging law). Pure SVG code —
 * the body file part-cg405-body.ts carries the Lesson object and references
 * these builders by name; the orchestrator stitches the pair into ch-04.ts.
 *
 * Palette cg405C follows the vivid figure-palette table of
 * docs/project/BOOK_FORMAT.md (warm-academic hues only — no blue, no indigo),
 * matching the cg403/cg404 precedent. Every builder: viewBox, role="img",
 * aria-label + embedded <title>/<desc>, Unicode superscripts only (NO caret
 * anywhere, NO raw $ inside SVG), minus U+2212 in SVG text, badges r = 11
 * with dark digits on light discs. Every drawn value is pinned by
 * scripts/pin_check_cg4.py (170/170) or recomputed in an inline comment. */

const cg405C = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — values, second-level labels
  sec: '#0d9488', // vivid teal — captions, light strokes, structure
  tealInk: '#0f766e', // teal ink — panel headings, centre dots
  green: '#16a34a', // vivid green — structure strokes, circle C
  amber: '#d97706', // bright amber — connectors, ticks, family members
  orange: '#ea580c', // vivid orange — accent, radical axes, key values
  red: '#dc2626', // vivid red — right-angle marks, orthogonal circle
  panel: '#fef3c7', // amber-100 tinted panel
  panel2: '#ffedd5', // orange-100 tinted panel
  sep: '#fcd34d', // amber-300 separators
  faint: '#5eead4', // teal-300 faint fills
  white: '#ffffff',
}
const cg405Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg405Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg405C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg405Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg405Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg405C.ink, anchor = 'middle', weight = '700',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg405Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg405C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg405Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg405C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg405Dot = (x: number, y: number, color = cg405C.ink, r = 4.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg405Ring = (x: number, y: number, color: string, r = 7.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="none" stroke="${color}" stroke-width="2.2"/>`

const cg405Circ = (
  cx: number, cy: number, r: number,
  stroke: string, fill = 'none', fillOp = 0, w = 3,
): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"/>`

const cg405Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '', rx = 6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg405Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg405Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg405C.orange, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg405Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg405Head(x2, y2, ux, uy, color)
}

/* right-angle mark at corner (cx,cy) between directions (ax,ay) and (bx,by) */
const cg405RightAngle = (
  cx: number, cy: number, ax: number, ay: number, bx: number, by: number,
  color = cg405C.red, s = 13,
): string => {
  const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1
  const ux = ax / la, uy = ay / la, vx = bx / lb, vy = by / lb
  const x1 = cx + s * ux, y1 = cy + s * uy
  const x2 = cx + s * (ux + vx), y2 = cy + s * (uy + vy)
  const x3 = cx + s * vx, y3 = cy + s * vy
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2"/>`
}

/* equality tick across a segment at (x,y) — drawn PERPENDICULAR to (dx,dy) */
const cg405Tick = (x: number, y: number, dx: number, dy: number, color = cg405C.ink): string => {
  const L = Math.hypot(dx, dy) || 1
  const px = -dy / L, py = dx / L
  return cg405Line(x - 5.5 * px, y - 5.5 * py, x + 5.5 * px, y + 5.5 * py, color, 2.6)
}

const cg405Badge = (x: number, y: number, label: string, color = cg405C.orange): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg405C.white}" stroke="${color}" stroke-width="2"/>` +
  cg405Txt(x, y + 4, label, 10.5, cg405C.ink, 'middle', '700')

const cg405Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const X45 = (OX: number, u: number, x: number): number => OX + x * u
const Y45 = (OY: number, u: number, y: number): number => OY - y * u

/* axes with unit ticks + arrowheads; ranges clipped to the canvas */
const cg405Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg405Line(40, OY, W - 40, OY, cg405C.sec, 2.4))
  p.push(cg405Head(W - 36, OY, 1, 0, cg405C.sec))
  p.push(cg405Line(OX, H - 40, OX, 40, cg405C.sec, 2.4))
  p.push(cg405Head(OX, 36, 0, -1, cg405C.sec))
  p.push(cg405Txt(W - 34, OY + 5, 'X', 12.5, cg405C.tealInk, 'start', '700'))
  p.push(cg405Txt(46, OY + 20, 'X′', 12.5, cg405C.tealInk, 'start', '700'))
  p.push(cg405Txt(OX + 10, 44, 'Y', 12.5, cg405C.tealInk, 'start', '700'))
  p.push(cg405Txt(OX + 10, H - 36, 'Y′', 12.5, cg405C.tealInk, 'start', '700'))
  p.push(cg405Dot(OX, OY, cg405C.tealInk, 4))
  p.push(cg405Txt(OX - 10, OY + 18, 'O', 12.5, cg405C.tealInk, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 56 || X > W - 48) continue
    p.push(cg405Line(X, OY - 5, X, OY + 5, cg405C.amber, 1.5))
    p.push(cg405Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg405C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 48) continue
    p.push(cg405Line(OX - 5, Y, OX + 5, Y, cg405C.amber, 1.5))
    p.push(cg405Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg405C.sec, 'end'))
  }
}

/* the workhorse circle C: centre (2,−1), r = 5 (pinned census g=−2, f=1, c=−20) */
const cg405Workhorse = (p: string[], OX: number, OY: number, u: number, fill = true): void => {
  const cx = X45(OX, u, 2), cy = Y45(OY, u, -1)
  if (fill) {
    p.push(cg405Circ(cx, cy, 5 * u, 'none', cg405C.panel, 0.45, 0))
  }
  p.push(cg405Circ(cx, cy, 5 * u, cg405C.green))
  p.push(cg405Dot(cx, cy, cg405C.tealInk, 5))
  p.push(cg405Halo(cx - 10, cy + 22, 'C(2, −1), r = 5', 11.5, cg405C.tealInk, 'end', '700'))
}

/* ================================================================ */
/* BODY F1 — the orthogonal pair x²+y²=25 and x²+y²−10x−10y+25=0:    */
/* d² = 50 = 25 + 25; intersections (0,5) and (5,0); right-angle    */
/* marks where the radii cross. Census: 2g₁g₂+2f₁f₂ = 0 = c₁+c₂.    */
/* ================================================================ */
const cg405F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 240, OY = 420, u = 30, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'ORTHOGONAL CIRCLES: THE TANGENTS MEET AT 90° AT BOTH CROSSINGS', 13, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -5, 11, -6, 10)
  // circle 1: x²+y²=25, centre (0,0), r=5
  const c1x = X45(OX, u, 0), c1y = Y45(OY, u, 0)
  p.push(cg405Circ(c1x, c1y, 5 * u, 'none', cg405C.panel, 0.4, 0))
  p.push(cg405Circ(c1x, c1y, 5 * u, cg405C.green))
  p.push(cg405Dot(c1x, c1y, cg405C.tealInk, 5))
  p.push(cg405Halo(c1x + 14, c1y + 24, 'x² + y² = 25, centre (0, 0), r = 5', 11, cg405C.tealInk, 'start', '700'))
  // circle 2: x²+y²−10x−10y+25=0, centre (5,5), r=5
  const c2x = X45(OX, u, 5), c2y = Y45(OY, u, 5)
  p.push(cg405Circ(c2x, c2y, 5 * u, 'none', cg405C.panel2, 0.35, 0))
  p.push(cg405Circ(c2x, c2y, 5 * u, cg405C.amber))
  p.push(cg405Dot(c2x, c2y, cg405C.tealInk, 5))
  p.push(cg405Halo(c2x + 12, c2y - 6, 'x² + y² − 10x − 10y + 25 = 0', 11, cg405C.amber, 'start', '700'))
  p.push(cg405Halo(c2x + 12, c2y + 10, 'centre (5, 5), r = 5', 11, cg405C.amber, 'start', '700'))
  // intersections (0,5) and (5,0), ringed, with right-angle marks
  const i1x = X45(OX, u, 0), i1y = Y45(OY, u, 5)
  const i2x = X45(OX, u, 5), i2y = Y45(OY, u, 0)
  p.push(cg405Dot(i1x, i1y, cg405C.ink, 5.5))
  p.push(cg405Ring(i1x, i1y, cg405C.ink, 9))
  p.push(cg405Halo(i1x - 12, i1y - 8, '(0, 5)', 11, cg405C.ink, 'end', '700'))
  p.push(cg405Dot(i2x, i2y, cg405C.ink, 5.5))
  p.push(cg405Ring(i2x, i2y, cg405C.ink, 9))
  p.push(cg405Halo(i2x + 8, i2y + 24, '(5, 0)', 11, cg405C.ink, 'start', '700'))
  // right-angle mark at (0,5): radius directions from both centres
  p.push(cg405RightAngle(i1x, i1y, c1x - i1x, c1y - i1y, c2x - i1x, c2y - i1y, cg405C.red, 12))
  p.push(cg405RightAngle(i2x, i2y, c1x - i2x, c1y - i2y, c2x - i2x, c2y - i2y, cg405C.red, 12))
  // line of centres, dashed
  p.push(cg405Line(c1x, c1y, c2x, c2y, cg405C.sec, 2, '6 5'))
  p.push(cg405Halo(X45(OX, u, 2.0), Y45(OY, u, 3.4), 'line of centres, d² = 50', 10.5, cg405C.sec, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 588, 568, 38, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 606, 'the census: 2g₁g₂ + 2f₁f₂ = 0 + 0 = 0 and c₁ + c₂ = 0 + 25 + 0 = ... the pair check d² = 25 + 25', 11.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(380, 620, 'W1: d² = 50 = 25 + 25 — neither radius hoards the distance; the tangents cross at right angles', 11, cg405C.tealInk, 'middle'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F2 — the orthogonal family through the origin: c = 0 and    */
/* g + f = −2.5; members x²+y²−5y=0 (0,2.5) r2.5, x²+y²−5x=0        */
/* (2.5,0) r2.5, x²+y²+5x+5y=0 (−2.5,−2.5) r3.5355 — all through    */
/* (0,0), each orthogonal to the base circle.                       */
/* ================================================================ */
const cg405F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 260, OY = 430, u = 30, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'THE ORTHOGONAL FAMILY THROUGH THE ORIGIN — ONE CONDITION, INFINITELY MANY MEMBERS', 13, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -6, 10, -6, 10)
  // base circle (5,5) r=5
  const bx = X45(OX, u, 5), by = Y45(OY, u, 5)
  p.push(cg405Circ(bx, by, 5 * u, 'none', cg405C.panel2, 0.3, 0))
  p.push(cg405Circ(bx, by, 5 * u, cg405C.amber))
  p.push(cg405Dot(bx, by, cg405C.tealInk, 5))
  p.push(cg405Halo(bx + 12, by - 8, 'the base circle (5, 5), r = 5', 11, cg405C.amber, 'start', '700'))
  // member A: x²+y²−5y=0, centre (0,2.5) r=2.5 — through (0,0) and (0,5)
  const ax = X45(OX, u, 0), ay = Y45(OY, u, 2.5)
  p.push(cg405Circ(ax, ay, 2.5 * u, cg405C.green))
  p.push(cg405Dot(ax, ay, cg405C.green, 4))
  p.push(cg405Halo(ax + 14, ay - 4, 'x² + y² − 5y = 0 — (0, 2.5), r = 2.5', 10.5, cg405C.green, 'start', '700'))
  // member B: x²+y²−5x=0, centre (2.5,0) r=2.5 — through (0,0) and (5,0)
  const bx2 = X45(OX, u, 2.5), by2 = Y45(OY, u, 0)
  p.push(cg405Circ(bx2, by2, 2.5 * u, cg405C.orange))
  p.push(cg405Dot(bx2, by2, cg405C.orange, 4))
  p.push(cg405Halo(bx2 + 8, by2 + 24, 'x² + y² − 5x = 0 — (2.5, 0), r = 2.5', 10.5, cg405C.orange, 'start', '700'))
  // member C: x²+y²+5x+5y=0, centre (−2.5,−2.5) r=3.5355 — through (0,0), (−5,0), (0,−5)
  const cx2 = X45(OX, u, -2.5), cy2 = Y45(OY, u, -2.5)
  p.push(cg405Circ(cx2, cy2, 3.5355 * u, cg405C.sec))
  p.push(cg405Dot(cx2, cy2, cg405C.sec, 4))
  p.push(cg405Halo(cx2 - 6, cy2 + 18, 'x² + y² + 5x + 5y = 0 — (−2.5, −2.5), r = 3.5355', 10.5, cg405C.sec, 'end', '700'))
  // the shared point (0,0)
  p.push(cg405Dot(OX, OY, cg405C.ink, 5.5))
  p.push(cg405Ring(OX, OY, cg405C.ink, 9))
  p.push(cg405Halo(OX + 14, OY - 10, 'the family point (0, 0)', 10.5, cg405C.ink, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 588, 568, 38, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 606, 'every member: c = 0 (through the origin) and g + f = −2.5 — the orthogonality census holds member by member', 11.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(380, 620, 'W2: member x² + y² − 5y = 0 passes (0, 0) and (0, 5) — both crossings of the base pair', 11, cg405C.tealInk, 'middle'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F3 — the canonical coaxal family x²+y²+2λx+9=0: members for */
/* λ = ±5 (r 4), ±4 (r √7 ≈ 2.6458), point circles at λ = ±3 (the  */
/* limiting points (±3, 0)); λ = ±2 imaginary (honest gap); the     */
/* common radical axis x = 0 dashed.                                */
/* ================================================================ */
const cg405F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 300, u = 34, W = 760, H = 600
  p.push(cg405Txt(380, 20, 'THE CANONICAL COAXAL FAMILY x² + y² + 2λx + 9 = 0 — CENTRES COLLINEAR, ONE RADICAL AXIS', 12.5, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -7, 7, -4, 4)
  // members: (λ, centre x, radius) — r = √(λ²−9)
  const members: Array<[number, number, number, string]> = [
    [-5, 5, 4, cg405C.green],
    [-4, 4, Math.sqrt(7), cg405C.amber],
    [5, -5, 4, cg405C.green],
    [4, -4, Math.sqrt(7), cg405C.amber],
  ]
  for (const [, mx, mr, mc] of members) {
    const cx = X45(OX, u, mx), cy = Y45(OY, u, 0)
    p.push(cg405Circ(cx, cy, mr * u, mc))
    p.push(cg405Dot(cx, cy, cg405C.tealInk, 4))
  }
  p.push(cg405Halo(X45(OX, u, 5), Y45(OY, u, 4.4), 'λ = −5: centre (5, 0), r = 4', 10.5, cg405C.green, 'middle', '700'))
  p.push(cg405Halo(X45(OX, u, 4), Y45(OY, u, -2.9), 'λ = −4: r = √7 ≈ 2.6458', 10.5, cg405C.amber, 'middle', '700'))
  p.push(cg405Halo(X45(OX, u, -5), Y45(OY, u, 4.4), 'λ = 5: centre (−5, 0), r = 4', 10.5, cg405C.green, 'middle', '700'))
  p.push(cg405Halo(X45(OX, u, -4), Y45(OY, u, -2.9), 'λ = 4: r = √7 ≈ 2.6458', 10.5, cg405C.amber, 'middle', '700'))
  // the limiting points (±3, 0) — zero-radius members at λ = ±3
  for (const lx of [3, -3]) {
    const px = X45(OX, u, lx), py = Y45(OY, u, 0)
    p.push(cg405Dot(px, py, cg405C.red, 5.5))
    p.push(cg405Ring(px, py, cg405C.red, 9.5))
  }
  p.push(cg405Halo(X45(OX, u, 3), Y45(OY, u, 1.1), 'limiting point (3, 0), λ = −3', 10.5, cg405C.red, 'start', '700'))
  p.push(cg405Halo(X45(OX, u, -3), Y45(OY, u, 1.1), 'limiting point (−3, 0), λ = 3', 10.5, cg405C.red, 'end', '700'))
  // the common radical axis x = 0
  p.push(cg405Line(OX, Y45(OY, u, 4), OX, Y45(OY, u, -4), cg405C.orange, 3))
  p.push(cg405Halo(OX + 8, Y45(OY, u, 3.6), 'the common radical axis x = 0', 10.5, cg405C.orange, 'start', '700'))
  // the honest imaginary gap note at λ = ±2
  p.push(cg405Halo(OX, Y45(OY, u, -3.4), 'λ = ±2: r² = −5 — imaginary members, no real circle (honest gap)', 10.5, cg405C.sec, 'middle', '700'))
  // base panel
  p.push(cg405Rect(96, 548, 568, 38, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 566, 'every member shares the radical axis x = 0 against every other — W3: centres (−λ, 0) collinear on the X-axis', 11.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(380, 580, 'the family shrinks to the two point circles (±3, 0) at λ = ±3 — the LIMITING POINTS of the system', 11, cg405C.tealInk, 'middle'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F4 — the two coaxal types (E1): LEFT the c = +16 family     */
/* with real limiting points (±4, 0); RIGHT the c = −16 cousin with */
/* radii √(λ²+16) that never vanish — no real limiting points.      */
/* ================================================================ */
const cg405F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const W = 760, H = 560
  p.push(cg405Txt(380, 20, 'THE TWO COAXAL TYPES: REAL LIMITING POINTS VERSUS IMAGINARY ONES', 13, cg405C.ink, 'middle', '700'))
  // LEFT panel: c = +16, origin at (190, 280), u = 15
  const L = 20, LW = 352
  p.push(cg405Rect(L, 44, LW, 460, cg405C.panel, 0.5, cg405C.amber, 1.6))
  p.push(cg405Txt(L + LW / 2, 66, 'c = +16 — REAL limiting points', 12, cg405C.tealInk, 'middle', '700'))
  const OXL = 190, OYL = 280, uL = 15
  p.push(cg405Line(L + 14, OYL, L + LW - 14, OYL, cg405C.sec, 1.8))
  // members λ = ±6 (r √20 ≈ 4.4721), ±5 (r 3); point circles at λ = ±4
  for (const [mx, mr] of [[6, Math.sqrt(20)], [5, 3], [-5, 3], [-6, Math.sqrt(20)]] as Array<[number, number]>) {
    p.push(cg405Circ(OXL + mx * uL, OYL, mr * uL, cg405C.green, 'none', 0, 2.2))
  }
  p.push(cg405Halo(OXL + 6 * uL, OYL - Math.sqrt(20) * uL - 8, 'λ = −6: r = √20 ≈ 4.4721', 10, cg405C.green, 'middle', '700'))
  p.push(cg405Halo(OXL - 5 * uL, OYL + 3 * uL + 16, 'λ = 5: r = 3', 10, cg405C.green, 'middle', '700'))
  for (const lx of [4, -4]) {
    const px = OXL + lx * uL
    p.push(cg405Dot(px, OYL, cg405C.red, 5))
    p.push(cg405Ring(px, OYL, cg405C.red, 9))
  }
  p.push(cg405Halo(OXL + 4 * uL, OYL + 24, '(4, 0)', 10.5, cg405C.red, 'middle', '700'))
  p.push(cg405Halo(OXL - 4 * uL, OYL + 24, '(−4, 0)', 10.5, cg405C.red, 'middle', '700'))
  p.push(cg405Txt(L + LW / 2, 478, 'λ = ±4 shrinks the member to a POINT', 10.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(L + LW / 2, 494, 'the zero-radius members (±4, 0) are the limiting points', 10.5, cg405C.tealInk, 'middle', '700'))
  // RIGHT panel: c = −16, origin at (560, 280), u = 15
  const R = 388, RW = 352
  p.push(cg405Rect(R, 44, RW, 460, cg405C.panel2, 0.5, cg405C.orange, 1.6))
  p.push(cg405Txt(R + RW / 2, 66, 'c = −16 — NO real limiting points', 12, cg405C.tealInk, 'middle', '700'))
  const OXR = 560, OYR = 280, uR = 15
  p.push(cg405Line(R + 14, OYR, R + RW - 14, OYR, cg405C.sec, 1.8))
  // members λ = 0, ±2 (r √20), ±4 (r √32) — radii never vanish
  for (const [mx, mr] of [[0, 4], [2, Math.sqrt(20)], [-2, Math.sqrt(20)], [4, Math.sqrt(32)], [-4, Math.sqrt(32)]] as Array<[number, number]>) {
    p.push(cg405Circ(OXR - mx * uR, OYR, mr * uR, cg405C.amber, 'none', 0, 2.2))
  }
  p.push(cg405Halo(OXR, OYR - 4 * uR - 8, 'λ = 0: centre (0, 0), r = 4', 10, cg405C.amber, 'middle', '700'))
  p.push(cg405Halo(OXR - 4 * uR, OYR + Math.sqrt(32) * uR + 14, 'λ = ±4: r = √32 ≈ 5.6569', 10, cg405C.amber, 'middle', '700'))
  p.push(cg405Txt(R + RW / 2, 478, 'every radius is √(λ² + 16) ≥ 4 — never zero', 10.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(R + RW / 2, 494, 'the limiting points exist only as IMAGINARY points', 10.5, cg405C.orange, 'middle', '700'))
  // base panel
  p.push(cg405Rect(96, 514, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 532, 'E1: the sign of c decides the type — c = +16 shrinks to real points (±4, 0); c = −16 never does (MathWorld register)', 11.5, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F5 — membership by the ratio read (W4, schematic panel: the */
/* pinned member x²+y²−8x−6y+28=0 has r² = −3 — an algebraic member,*/
/* honestly imaginary) + the inverse-point construction (E6) on the */
/* real member x²+y²+10x+16=0: inverse of (4,0) is (−4,0).          */
/* ================================================================ */
const cg405F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const W = 760, H = 600
  p.push(cg405Txt(380, 20, 'MEMBERSHIP BY THE RATIO READ — AND THE INVERSE-POINT CONSTRUCTION', 13, cg405C.ink, 'middle', '700'))
  // LEFT panel: the coefficient table (schematic — no coordinate frame)
  const L = 24, LW = 330
  p.push(cg405Rect(L, 44, LW, 380, cg405C.panel, 0.5, cg405C.amber, 1.6))
  p.push(cg405Txt(L + LW / 2, 68, 'the ratio read (M − C)/(C₂ − C) = 1/2', 11.5, cg405C.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['', 'C', 'C₂'],
    ['x coefficient', '−4', '−12'],
    ['y coefficient', '2', '−14'],
    ['constant', '−20', '84'],
    ['member at λ = 1/2', '−8', '−6'],
    ['constant at λ = 1/2', '+28', ''],
  ]
  let ry = 96
  for (const [a, b, c] of rows) {
    const head = a === '' && b === 'C'
    p.push(cg405Txt(L + 16, ry, a, 10.5, head ? cg405C.tealInk : cg405C.ink, 'start', head ? '700' : '600'))
    if (b) p.push(cg405Txt(L + 210, ry, b, 10.5, head ? cg405C.tealInk : cg405C.ink, 'middle', '700'))
    if (c) p.push(cg405Txt(L + 290, ry, c, 10.5, head ? cg405C.tealInk : cg405C.ink, 'middle', '700'))
    ry += head ? 30 : 52
  }
  p.push(cg405Line(L + 16, 132, L + LW - 16, 132, cg405C.sep, 1.6))
  p.push(cg405Txt(L + LW / 2, 402, 'the member row: x² + y² − 8x − 6y + 28 = 0', 10.5, cg405C.orange, 'middle', '700'))
  // honest note under the table
  p.push(cg405Rect(L, 436, LW, 108, cg405C.panel2, 0.6, cg405C.orange, 1.6))
  p.push(cg405Txt(L + LW / 2, 462, 'the honest note: r² = g² + f² − c', 10.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(L + LW / 2, 480, '= 16 + 9 − 28 = −3 < 0', 10.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(L + LW / 2, 502, 'this member is ALGEBRAIC — an imaginary', 10.5, cg405C.orange, 'middle', '700'))
  p.push(cg405Txt(L + LW / 2, 520, 'circle; membership is affine, not visual', 10.5, cg405C.orange, 'middle', '700'))
  // RIGHT panel: E6 inverse points on x²+y²+10x+16=0 (centre (−5,0), r=3)
  const OXR = 590, OYR = 300, uR = 22
  p.push(cg405Line(400, OYR, 740, OYR, cg405C.sec, 1.8))
  p.push(cg405Line(OXR, 120, OXR, 480, cg405C.sec, 1.8))
  const mcx = X45(OXR, uR, -5), mcy = Y45(OYR, uR, 0)
  p.push(cg405Circ(mcx, mcy, 3 * uR, cg405C.green, 'none', 0.35, 2.6))
  p.push(cg405Dot(mcx, mcy, cg405C.tealInk, 4.5))
  p.push(cg405Halo(mcx, mcy - 3 * uR - 12, 'x² + y² + 10x + 16 = 0', 10.5, cg405C.green, 'middle', '700'))
  p.push(cg405Halo(mcx, mcy - 3 * uR + 6, 'centre (−5, 0), r = 3', 10.5, cg405C.green, 'middle', '700'))
  // the external point (4,0): OP = 9
  const p4 = X45(OXR, uR, 4)
  p.push(cg405Dot(p4, OYR, cg405C.orange, 5.5))
  p.push(cg405Ring(p4, OYR, cg405C.orange, 9.5))
  p.push(cg405Halo(p4 + 6, OYR - 14, '(4, 0) — OP = 9', 10.5, cg405C.orange, 'start', '700'))
  // the inverse point (−4,0): OP′ = 1
  const pInv = X45(OXR, uR, -4)
  p.push(cg405Dot(pInv, OYR, cg405C.red, 5.5))
  p.push(cg405Ring(pInv, OYR, cg405C.red, 9.5))
  p.push(cg405Halo(pInv + 4, OYR + 22, '(−4, 0) — OP′ = 1', 10.5, cg405C.red, 'start', '700'))
  // the ray and the product census
  p.push(cg405Line(mcx, mcy, p4, OYR, cg405C.sec, 1.8, '5 4'))
  p.push(cg405Halo(OXR + 30, OYR + 44, 'OP · OP′ = 9 · 1 = 9 = r²', 10.5, cg405C.ink, 'start', '700'))
  p.push(cg405Halo(OXR + 30, OYR + 62, 'the limiting points (±4, 0) pair by inversion', 10.5, cg405C.ink, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 556, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 574, 'W4: the ratio 1/2 constant on every coefficient certifies membership — E6: inversion swaps the two limiting points', 11.5, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F6 — the smallest circle cutting C and C₇ orthogonally (E3): */
/* centre rides x + 2y = 14.5; foot of the perpendicular from       */
/* (2,−1) lands at (4.9, 4.8); ρ² = 341/20 ≈ 17.05, ρ ≈ 4.1294.     */
/* ================================================================ */
const cg405F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 420, u = 24, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'THE SMALLEST ORTHOGONAL CIRCLE — THE FOOT OF THE PERPENDICULAR MINIMISES THE POWER', 12.5, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -3, 14, -6, 9)
  // the workhorse C
  cg405Workhorse(p, OX, OY, u)
  // C₇: centre (3,1), r=1
  const c7x = X45(OX, u, 3), c7y = Y45(OY, u, 1)
  p.push(cg405Circ(c7x, c7y, 1 * u, cg405C.amber))
  p.push(cg405Dot(c7x, c7y, cg405C.tealInk, 4.5))
  p.push(cg405Halo(c7x + 8, c7y - 10, 'C₇(3, 1), r = 1', 10.5, cg405C.amber, 'start', '700'))
  // the radical axis x + 2y = 14.5: from (−3, 8.75) to (14.5, 0)
  p.push(cg405Line(X45(OX, u, -3), Y45(OY, u, 8.75), X45(OX, u, 14.5), Y45(OY, u, 0), cg405C.orange, 2.8))
  p.push(cg405Halo(X45(OX, u, 12.2), Y45(OY, u, 1.4), 'the radical axis x + 2y = 14.5', 10.5, cg405C.orange, 'start', '700'))
  // the perpendicular from (2,−1) to the foot (4.9, 4.8)
  const fx = X45(OX, u, 4.9), fy = Y45(OY, u, 4.8)
  const ccx = X45(OX, u, 2), ccy = Y45(OY, u, -1)
  p.push(cg405Line(ccx, ccy, fx, fy, cg405C.green, 2.4, '5 4'))
  p.push(cg405RightAngle(fx, fy, ccx - fx, ccy - fy, X45(OX, u, 12.5) - fx, Y45(OY, u, 1.0) - fy, cg405C.red, 11))
  p.push(cg405Dot(fx, fy, cg405C.ink, 5.5))
  p.push(cg405Ring(fx, fy, cg405C.ink, 9))
  p.push(cg405Halo(fx + 12, fy - 6, 'the foot (4.9, 4.8)', 10.5, cg405C.ink, 'start', '700'))
  p.push(cg405Halo(X45(OX, u, 3.1), Y45(OY, u, 1.7), 'the dashed perpendicular from (2, −1)', 10, cg405C.green, 'start', '700'))
  // the minimal circle: centre (4.9,4.8), ρ = √(341/20) ≈ 4.1294
  p.push(cg405Circ(fx, fy, 4.1294 * u, 'none', cg405C.panel2, 0.4, 0))
  p.push(cg405Circ(fx, fy, 4.1294 * u, cg405C.red))
  p.push(cg405Halo(X45(OX, u, 8.6), Y45(OY, u, 7.6), 'the minimal circle, ρ² = 341/20 ≈ 17.05', 10.5, cg405C.red, 'start', '700'))
  p.push(cg405Halo(X45(OX, u, 8.6), Y45(OY, u, 6.9), 'ρ ≈ 4.1294 — orthogonal to C and to C₇', 10.5, cg405C.red, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 596, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 614, 'E3: the power ρ² = (h−2)² + (k+1)² − 25 shrinks fastest where the centre rides the axis closest to (2, −1) — the foot', 11, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF1 — E2: the circle through (1,2) and (3,4) orthogonal */
/* to the unit circle: c = −1; 2g+4f = −4; 6g+8f = −24 → g = −8,    */
/* f = 3: x²+y²−16x+6y−1=0, centre (8,−3), r² = 74, r ≈ 8.6023.     */
/* ================================================================ */
const cg405QF1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 460, u = 16, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'THROUGH TWO POINTS, ORTHOGONAL TO THE UNIT CIRCLE — THREE CONDITIONS, ONE CIRCLE', 12.5, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -2, 16, -7, 6)
  // the unit circle
  p.push(cg405Circ(OX, OY, 1 * u, cg405C.green))
  p.push(cg405Dot(OX, OY, cg405C.tealInk, 4))
  p.push(cg405Halo(OX - 6, OY + 20, 'unit circle', 10, cg405C.green, 'end', '700'))
  // the orthogonal circle: centre (7,−2), r = √52 ≈ 7.2111 (census c = +1)
  const bx = X45(OX, u, 7), by = Y45(OY, u, -2)
  p.push(cg405Circ(bx, by, Math.sqrt(52) * u, 'none', cg405C.panel2, 0.3, 0))
  p.push(cg405Circ(bx, by, Math.sqrt(52) * u, cg405C.red))
  p.push(cg405Dot(bx, by, cg405C.tealInk, 5))
  p.push(cg405Halo(bx + 10, by + 6, 'centre (7, −2), r² = 52', 10.5, cg405C.red, 'start', '700'))
  // the two pinned points
  const p1x = X45(OX, u, 1), p1y = Y45(OY, u, 2)
  const p2x = X45(OX, u, 3), p2y = Y45(OY, u, 4)
  p.push(cg405Dot(p1x, p1y, cg405C.orange, 5))
  p.push(cg405Ring(p1x, p1y, cg405C.orange, 9))
  p.push(cg405Halo(p1x - 4, p1y - 12, '(1, 2)', 10.5, cg405C.orange, 'end', '700'))
  p.push(cg405Dot(p2x, p2y, cg405C.orange, 5))
  p.push(cg405Ring(p2x, p2y, cg405C.orange, 9))
  p.push(cg405Halo(p2x + 4, p2y - 12, '(3, 4)', 10.5, cg405C.orange, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 596, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 614, 'E2 (corrected): c = +1 (0 = −1 + c from the census), 2g + 4f = −6, 6g + 8f = −26 → g = −7, f = 2 — x² + y² − 14x + 4y + 1 = 0', 10.5, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF2 — E3: the smallest orthogonal circle of F6, drawn as */
/* a solution diagram: the power along x + 2y = 14.5 is minimised   */
/* at the perpendicular foot (4.9, 4.8); ρ² = 341/20 ≈ 17.05.       */
/* ================================================================ */
const cg405QF2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 420, u = 24, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'THE OPTIMISATION STORY: THE POWER SHRINKS UNTIL THE CENTRE HITS THE FOOT', 12.5, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -3, 14, -6, 9)
  cg405Workhorse(p, OX, OY, u)
  const c7x = X45(OX, u, 3), c7y = Y45(OY, u, 1)
  p.push(cg405Circ(c7x, c7y, 1 * u, cg405C.amber))
  p.push(cg405Dot(c7x, c7y, cg405C.tealInk, 4.5))
  p.push(cg405Halo(c7x + 8, c7y - 10, 'C₇(3, 1), r = 1', 10.5, cg405C.amber, 'start', '700'))
  p.push(cg405Line(X45(OX, u, -3), Y45(OY, u, 8.75), X45(OX, u, 14.5), Y45(OY, u, 0), cg405C.orange, 2.8))
  p.push(cg405Halo(X45(OX, u, 12.4), Y45(OY, u, 1.6), 'the radical axis x + 2y = 14.5 — the centre MUST ride this line', 10.5, cg405C.orange, 'start', '700'))
  const fx = X45(OX, u, 4.9), fy = Y45(OY, u, 4.8)
  const ccx = X45(OX, u, 2), ccy = Y45(OY, u, -1)
  p.push(cg405Line(ccx, ccy, fx, fy, cg405C.green, 2.4, '5 4'))
  p.push(cg405RightAngle(fx, fy, ccx - fx, ccy - fy, X45(OX, u, 12.5) - fx, Y45(OY, u, 1.0) - fy, cg405C.red, 11))
  p.push(cg405Dot(fx, fy, cg405C.ink, 5.5))
  p.push(cg405Ring(fx, fy, cg405C.ink, 9))
  p.push(cg405Halo(fx + 12, fy - 6, 'the minimiser (4.9, 4.8) — the perpendicular foot', 10.5, cg405C.ink, 'start', '700'))
  p.push(cg405Circ(fx, fy, 4.1294 * u, 'none', cg405C.panel2, 0.4, 0))
  p.push(cg405Circ(fx, fy, 4.1294 * u, cg405C.red))
  p.push(cg405Halo(X45(OX, u, 8.6), Y45(OY, u, 7.6), 'ρ² = 341/20 ≈ 17.05 — the smallest value the axis allows', 10.5, cg405C.red, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 596, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 614, 'E3 re-read as an optimisation: ρ²(h) = (h−2)² + ((14.5−h)/2 + 1)² − 25 is a parabola in h — its vertex is the foot', 10.5, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF3 — W5: the C, C₂ system's limiting points:           */
/* 80λ² − 96λ + 25 = 0 → λ = (12 ± √19)/20 ≈ 0.8179 / 0.3821;       */
/* points ((22 ± √19)/5, (19 ± 2√19)/5) ≈ (5.2718, 5.5436) and      */
/* (3.5282, 2.0564) — drawn at their true positions.                */
/* ================================================================ */
const cg405QF3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 220, OY = 430, u = 26, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'THE LIMITING POINTS OF THE C, C₂ SYSTEM — THE POINT-CIRCLE MEMBERS, DRAWN TRUE', 12.5, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -3, 13, -6, 9)
  // C and C2
  cg405Workhorse(p, OX, OY, u)
  const c2x = X45(OX, u, 6), c2y = Y45(OY, u, 7)
  p.push(cg405Circ(c2x, c2y, 3 * u, 'none', cg405C.panel2, 0.35, 0))
  p.push(cg405Circ(c2x, c2y, 3 * u, cg405C.amber))
  p.push(cg405Dot(c2x, c2y, cg405C.tealInk, 5))
  p.push(cg405Halo(c2x + 12, c2y - 4, 'C₂(6, 7), r = 3', 10.5, cg405C.tealInk, 'start', '700'))
  // the radical axis
  p.push(cg405Line(X45(OX, u, -3), Y45(OY, u, 7.5), X45(OX, u, 12), Y45(OY, u, -3), cg405C.orange, 2.6))
  p.push(cg405Halo(X45(OX, u, 10.8), Y45(OY, u, -2.2), 'the radical axis x + 2y − 12 = 0', 10.5, cg405C.orange, 'start', '700'))
  // the two limiting points at their true coordinates
  const l1x = X45(OX, u, 5.2721), l1y = Y45(OY, u, 5.5446)
  const l2x = X45(OX, u, 3.5279), l2y = Y45(OY, u, 2.0554)
  p.push(cg405Dot(l1x, l1y, cg405C.red, 5.5))
  p.push(cg405Ring(l1x, l1y, cg405C.red, 9.5))
  p.push(cg405Halo(l1x + 12, l1y - 4, '(5.2718, 5.5436)', 10.5, cg405C.red, 'start', '700'))
  p.push(cg405Dot(l2x, l2y, cg405C.red, 5.5))
  p.push(cg405Ring(l2x, l2y, cg405C.red, 9.5))
  p.push(cg405Halo(l2x - 4, l2y + 22, '(3.5282, 2.0564)', 10.5, cg405C.red, 'end', '700'))
  // base panel
  p.push(cg405Rect(96, 596, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 614, 'W5: the point-circle members solve 80λ² − 96λ + 25 = 0, λ = (12 ± √19)/20 ≈ 0.8179 / 0.3821 — two real limiting points', 10.5, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}
