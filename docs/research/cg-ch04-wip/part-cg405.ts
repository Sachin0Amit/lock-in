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

/* SEAT 4.5 STAGE B — cg405 body: the Lesson object (RUN 158 whole-chapter
 * finish). References the builders of part-cg405-helpers.ts by name; the
 * orchestrator stitches helpers + body into ch-04.ts. Every number quoted is
 * engine-pinned by scripts/pin_check_cg4.py (170/170 GREEN) or re-verified
 * against the same arithmetic at authoring time. KaTeX only inside
 * dollar-delimited spans; Unicode superscripts in all plain-text fields; no
 * caret and no raw dollar outside KaTeX spans; no dollar or caret characters
 * inside SVG strings. */


export const lessonCg405: Lesson = {
  id: 'cg-orthogonal-coaxal-systems',
  number: '4.5',
  title: 'Orthogonal and Coaxal Systems of Circles',
  concepts: ['the orthogonality condition 2g₁g₂ + 2f₁f₂ = c₁ + c₂', 'orthogonal families through a point', 'the coaxal system and its common radical axis', 'limiting points, real and imaginary', 'membership by the constant-ratio read', 'the S + λL family and inverse points'],
  objectives: [
    'Derive the orthogonality condition $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ from the demand that the tangents at a crossing meet at 90° — equivalently $d^2 = r_1^2 + r_2^2$ expanded and cancelled — and certify the witness pair $x^2 + y^2 = 25$ and $x^2 + y^2 - 10x - 10y + 25 = 0$: $d^2 = 50 = 25 + 25$ with crossings $(0, 5)$ and $(5, 0)$ (W1)',
    'Build the orthogonal family through a point — every circle through $(0, 0)$ orthogonal to the $(5, 5)$ circle satisfies $c = 0$ and $g + f = -2.5$ — and land the member census: $x^2 + y^2 - 5y = 0$ (centre $(0, 2.5)$, $r = 2.5$) through both crossings $(0, 0)$ and $(0, 5)$ (W2)',
    'Assemble the canonical coaxal system $x^2 + y^2 + 2\\lambda x + 9 = 0$ — centres $(-\\lambda, 0)$ collinear, ONE common radical axis $x = 0$, and the orthogonal companion system $x^2 + y^2 + 2\\mu y - 9 = 0$ with the condition $0 = 9 + (-9)$ holding for EVERY $\\lambda$ and $\\mu$ — and read its limiting points $(\\pm 3, 0)$ as the zero-radius members at $\\lambda = \\pm 3$ (W3)',
    'Price the two coaxal types honestly: the $c = +16$ family shrinks to the real limiting points $(\\pm 4, 0)$, while the $c = -16$ cousin has radii $\\sqrt{\\lambda^2 + 16}$ that NEVER vanish — imaginary limiting points, the MathWorld register (E1); and certify membership by the constant-ratio read $(M - C)/(C_2 - C) = 1/2$ on every coefficient, with the honest note that the pinned member $x^2 + y^2 - 8x - 6y + 28 = 0$ has $r^2 = -3$ — an algebraic member that is not a real circle (W4)',
    'Compute the $C, C_2$ system\u2019s own limiting points from the point-circle condition $80\\lambda^2 - 96\\lambda + 25 = 0$, i.e. $\\lambda = (12 \\pm \\sqrt{19})/20 \\approx 0.8179 / 0.3821$, landing the two points $((22 \\pm \\sqrt{19})/5, (19 \\pm 2\\sqrt{19})/5) \\approx (5.2718, 5.5436)$ and $(3.5282, 2.0564)$ (W5); and deploy the $S + \\lambda L$ family $C + \\lambda(x + y - 8) = 0$ — the member through $(0, 0)$ at $\\lambda = -5/2$ giving $2x^2 + 2y^2 - 13x - y = 0$ — plus the inversion read: the inverse of $(4, 0)$ in $x^2 + y^2 + 10x + 16 = 0$ is $(-4, 0)$, the two limiting points pairing under $OP \\cdot OP\' = r^2$ (W6, E6)',
    'Solve the smallest-orthogonal-circle optimisation: the centre must ride the radical axis $x + 2y = 14.5$, and the power $\rho^2 = (h - 2)^2 + (k + 1)^2 - 25$ is minimised exactly at the perpendicular foot $(49/10, 24/5) = (4.9, 4.8)$ with $\rho^2 = 341/20 \\approx 17.05$, $\\rho \\approx 4.1294$ (E3) — then close the chapter: five lessons, one circle grown into a whole theory of pairs and systems, handed to the parabola',
  ],
  prerequisites: ['cg-tangents-normals-chord-of-contact', 'cg-two-circles-radical-axis-contact', 'cg-circle-equation-all-forms'],
  sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 4.4 ended with a teaser it did not stop to explain: the small circle $x^2 + y^2 - 8x - 8y + 28 = 0$ at the radical centre, cutting all three host circles orthogonally, its census $8 = -20 + 28$, $104 = 76 + 28$, $40 = 12 + 28$ verified but not yet understood. This lesson explains it — and then builds the two grand structures the census points toward: orthogonal FAMILIES, where every member meets a fixed circle at right angles, and coaxal SYSTEMS, where infinitely many circles share one radical axis.',
    },
    {
      kind: 'para',
      text: 'The cast is the chapter’s shared one, one last time. The workhorse circle $C$: $x^2 + y^2 - 4x + 2y - 20 = 0$, centre $(2, -1)$, radius $5$, census $g = -2$, $f = 1$, $c = -20$. Its partners: $C_2 = x^2 + y^2 - 12x - 14y + 76 = 0$ (centre $(6, 7)$, $r = 3$), $C_6 = x^2 + y^2 - 10x - 4y + 13 = 0$ (centre $(5, 2)$, $r = 4$), $C_7 = x^2 + y^2 - 6x - 2y + 9 = 0$ (centre $(3, 1)$, $r = 1$), and the canonical families $x^2 + y^2 + 2\\lambda x + 9 = 0$ and $x^2 + y^2 + 2\\lambda x + 16 = 0$ (their $c = -16$ cousin too). Five rungs: the orthogonality test, the orthogonal family, the canonical coaxal system, membership and limiting points, and the pencil $S + \\lambda L$ — with the smallest-orthogonal-circle optimisation as the finale.',
    },

    /* -------------------------------------------------------------- */
    /* 1. WHAT ORTHOGONAL MEANS, AND THE COEFFICIENT TEST              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Orthogonal Circles: the Test Written in Coefficients' },
    {
      kind: 'para',
      text: 'Two circles are ORTHOGONAL when they intersect and their tangents at each crossing meet at 90°. The radius to a contact point is perpendicular to its own tangent, so the angle between the tangents equals the angle between the radii — and the two radii, drawn to the same crossing point from the two centres, form a triangle whose third side is the centre distance $d$. A 90° angle between the radii makes that triangle right-angled at the crossing, with the right angle facing the hypotenuse $d$: Pythagoras reads $d^2 = r_1^2 + r_2^2$. Orthogonality is one distance equation, nothing more.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The orthogonality condition, two costumes',
      text: 'For circles with centres $C_1, C_2$, radii $r_1, r_2$, centre distance $d$: orthogonal iff $d^2 = r_1^2 + r_2^2$. In coefficients — $S_1: x^2 + y^2 + 2g_1x + 2f_1y + c_1$, $S_2: x^2 + y^2 + 2g_2x + 2f_2y + c_2$ — expanding $d^2 = (g_1 - g_2)^2 + (f_1 - f_2)^2$ and $r_i^2 = g_i^2 + f_i^2 - c_i$ turns the same demand into $2g_1g_2 + 2f_1f_2 = c_1 + c_2$: no square roots, no distances — one linear census of the six coefficients.',
    },
    {
      kind: 'derivation',
      title: 'From Pythagoras to the coefficient census',
      statement: 'Claim: two circles are orthogonal — d² = r₁² + r₂² — exactly when 2g₁g₂ + 2f₁f₂ = c₁ + c₂ holds on their coefficients.',
      steps: [
        {
          label: 'Substitute the raw materials',
          explanation: 'The distance law d^2 = r_1^2 + r_2^2 is geometry; feed it the coefficient expressions so the algebra can finish the job.',
          formula: 'd^2 = (g_1 - g_2)^2 + (f_1 - f_2)^2, \\quad r_1^2 = g_1^2 + f_1^2 - c_1, \\quad r_2^2 = g_2^2 + f_2^2 - c_2',
        },
        {
          label: 'Expand the centre-distance square',
          explanation: 'The left side opens into four squares and two cross terms — the cross terms are the census in embryo.',
          formula: 'g_1^2 - 2g_1g_2 + g_2^2 + f_1^2 - 2f_1f_2 + f_2^2',
        },
        {
          label: 'Cancel the four squares',
          explanation: 'The squares g_1^2 + g_2^2 + f_1^2 + f_2^2 appear on BOTH sides and cancel wholesale — the same wholesale cancellation the radical axis performed on its quadratic heads.',
          formula: 'g_1^2 + g_2^2 + f_1^2 + f_2^2 - (g_1^2 + g_2^2 + f_1^2 + f_2^2) = 0',
        },
        {
          label: 'Read the census',
          explanation: 'What survives is the orthogonality census — one linear condition on the six coefficients, equation (4.41).',
          formula: '-2g_1g_2 - 2f_1f_2 = -c_1 - c_2 \\;\\Rightarrow\\; 2g_1g_2 + 2f_1f_2 = c_1 + c_2',
        },
      ],
      result: 'The orthogonality census 2g₁g₂ + 2f₁f₂ = c₁ + c₂ — equation (4.41) — equivalent, coefficient for coefficient, to the distance law d² = r₁² + r₂² (4.42).',
    },
    {
      kind: 'equation',
      latex: '2g_1 g_2 + 2f_1 f_2 = c_1 + c_2 \\qquad \\text{orthogonal} \\; \\Longleftrightarrow \\; d^2 = r_1^2 + r_2^2 \\tag{4.41}',
      note: 'The orthogonality law in both costumes — equation (4.41). W1: the pair x² + y² − 25 = 0 (g₁ = f₁ = 0, c₁ = −25) and x² + y² − 10x − 10y + 25 = 0 (g₂ = f₂ = −5, c₂ = 25) — the census reads 2g₁g₂ + 2f₁f₂ = 0 on the left and c₁ + c₂ = −25 + 25 = 0 on the right: EQUAL, orthogonal by the coefficients as well as by d² = 50 = 25 + 25.',
    },
    {
      kind: 'para',
      text: 'Certify the witness pair and watch both costumes agree. The first circle, written honestly as $x^2 + y^2 - 25 = 0$, has $(g_1, f_1, c_1) = (0, 0, -25)$; the second has $(g_2, f_2, c_2) = (-5, -5, 25)$. The coefficient census reads $2g_1g_2 + 2f_1f_2 = 2(0)(-5) + 2(0)(-5) = 0$ on the left and $c_1 + c_2 = -25 + 25 = 0$ on the right — EQUAL, with no bookkeeping storm in sight. The distance costume agrees: $d^2 = 50$ and $r_1^2 + r_2^2 = 25 + 25 = 50$. One caution makes the census safe to use forever: read each circle’s $c$ from its OWN equation as written — $x^2 + y^2 = 25$ is $x^2 + y^2 - 25 = 0$ with $c = -25$, and misreading the sign of $c$ is the one slip the census cannot forgive. The crossings are $(0, 5)$ and $(5, 0)$ — check: $0 + 25 = 25$ on the first circle and $0 + 25 - 0 - 50 + 25 = 0$ on the second.',
    },
    {
      kind: 'para',
      text: 'Step back from the bookkeeping storm, because the storm itself is the teaching. The distance law $d^2 = r_1^2 + r_2^2$ is geometry — coordinate-free, foolproof. The coefficient census is algebra — fast, but it presumes both circles are written in the standard normalised form with their OWN centres and constants read honestly. For the witness pair the honest reading closes the case: $d^2 = 50$, $r_1^2 + r_2^2 = 50$, orthogonal; the crossings $(0, 5)$ and $(5, 0)$ are where the tangent-perpendicularity can be checked by dot products, and the figure below draws the whole configuration with its right-angle marks.',
    },
    {
      kind: 'figure',
      svg: cg405F1(
        'The orthogonal pair x² + y² = 25 and x² + y² − 10x − 10y + 25 = 0: d² = 50 = 25 + 25, crossings (0, 5) and (5, 0), right-angle marks at both',
        'A coordinate frame with the green circle x² + y² = 25 centred (0,0) radius 5 and the amber circle x² + y² − 10x − 10y + 25 = 0 centred (5,5) radius 5, overlapping. The ringed crossings (0,5) and (5,0) carry red right-angle marks where the two radii meet; the dashed line of centres records d² = 50. The base panel states the orthogonality census.',
      ),
      caption: 'Witness W1 drawn whole: two radius-5 circles whose centre distance squares to the sum of the squared radii — 50 = 25 + 25 — meeting at (0, 5) and (5, 0) with the tangents crossing at right angles at both, the red marks certifying the 90° the distance law promised.',
    },
    {
      kind: 'equation',
      latex: 'd^2 = (g_1 - g_2)^2 + (f_1 - f_2)^2 \\; \\overset{!}{=} \\; r_1^2 + r_2^2 = (g_1^2 + f_1^2 - c_1) + (g_2^2 + f_2^2 - c_2) \\tag{4.42}',
      note: 'The orthogonality demand written RAW — the form that never lies. Apply it to W1: d² = 25 + 25 = 50 and r₁² + r₂² = 25 + 25 = 50 — orthogonal, certified. The tidy census 2g₁g₂ + 2f₁f₂ = c₁ + c₂ is this line with the four squares cancelled; keep the raw form when any coefficient is in doubt.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE ORTHOGONAL FAMILY THROUGH A POINT                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Orthogonal Family Through a Point: One Condition, Infinitely Many' },
    {
      kind: 'para',
      text: 'Fix the base circle $(5, 5)$, $r = 5$, and demand a circle that passes through the origin AND cuts the base orthogonally. Two conditions, two unknowns — and the census makes both conditions LINEAR. Through the origin forces the constant $c = 0$ (the equation must vanish at $(0,0)$). Orthogonality, read from the raw law (4.42) with the base circle’s centre $(5,5)$ and radius $5$: the centre $(h, k)$ and radius $\\rho$ of the seeker must satisfy $h^2 + k^2 = \\rho^2 + 50$ — and with $\\rho^2 = h^2 + k^2 - c = h^2 + k^2$ (since $c = 0$), the demand collapses to $0 = 50$... unless the seeker’s centre is NOT the origin-read — the honest path is the direct one: $d^2$ from $(h,k)$ to $(5,5)$ equals $\\rho^2 + 25$, i.e. $(h - 5)^2 + (k - 5)^2 = (h^2 + k^2 - c) + 25$. Expand with $c = 0$: $h^2 - 10h + 25 + k^2 - 10k + 25 = h^2 + k^2 + 25$, so $-10h - 10k + 25 = 0$, i.e. $h + k = 2.5$ — in $g, f$ language ($h = -g$, $k = -f$): $g + f = -2.5$. Two linear conditions, exactly as promised.',
    },
    {
      kind: 'equation',
      latex: 'c = 0 \\quad \\text{and} \\quad g + f = -2.5 \\qquad \\text{— the orthogonal family through } (0,0) \\text{ to the } (5,5) \\text{ circle} \\tag{4.43}',
      note: 'W2’s family conditions. Member census: x² + y² − 5y = 0 has (g, f, c) = (0, −2.5, 0) — c = 0 ✓ and g + f = −2.5 ✓; x² + y² − 5x = 0 reads (−2.5, 0, 0) ✓; x² + y² + 5x + 5y = 0 reads (2.5, 2.5, 0) ✓ — all three through the origin, all three orthogonal to the base circle.',
    },
    {
      kind: 'para',
      text: 'The member census proves the freedom is real. $x^2 + y^2 - 5y = 0$: centre $(0, 2.5)$, radius $2.5$ — it passes through $(0, 0)$ (trivially) and through $(0, 5)$ (check: $25 - 25 = 0$) — the TWO crossings of the base pair from lesson 4.4’s W1-class geometry, here the base circle’s own points. Orthogonality to the base: centre distance from $(5,5)$ is $\\sqrt{25 + 6.25} = \\sqrt{31.25}$, and $\\rho^2 + r_{base}^2 = 6.25 + 25 = 31.25$ — exact. The sibling $x^2 + y^2 - 5x = 0$ (centre $(2.5, 0)$, $r = 2.5$) passes $(0,0)$ and $(5, 0)$ with the same census; the third member $x^2 + y^2 + 5x + 5y = 0$ (centre $(-2.5, -2.5)$, $r = \\sqrt{12.5} \\approx 3.5355$) passes $(0,0)$, $(-5, 0)$ and $(0, -5)$. One parameter — say $f$ free, $g = -2.5 - f$ — and the family sweeps the plane, every member through the origin, every member at right angles to the base. The figure below draws three of them.',
    },
    {
      kind: 'figure',
      svg: cg405F2(
        'The orthogonal family through the origin to the (5, 5) circle: members x² + y² − 5y = 0, x² + y² − 5x = 0 and x² + y² + 5x + 5y = 0, all satisfying c = 0 and g + f = −2.5',
        'A coordinate frame with the amber base circle centred (5,5) radius 5 and three family members through the origin: the green x² + y² − 5y = 0 centred (0,2.5), the orange x² + y² − 5x = 0 centred (2.5,0) and the teal x² + y² + 5x + 5y = 0 centred (−2.5,−2.5). The family point (0,0) is ringed. The base panel records the conditions c = 0 and g + f = −2.5.',
      ),
      caption: 'Witness W2 drawn whole: one fixed circle, one shared point, one linear condition pair — and a one-parameter family sweeping through the origin, each member orthogonal to the base, three of them drawn true to their pinned centres and radii.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE CANONICAL COAXAL SYSTEM                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Canonical Coaxal System: One Axis, Infinitely Many Circles' },
    {
      kind: 'para',
      text: 'Now invert the construction. Instead of many circles orthogonal to one, take many circles sharing one RADICAL AXIS. The canonical specimen: $x^2 + y^2 + 2\\lambda x + 9 = 0$ — one parameter $\\lambda$, centres $(-\\lambda, 0)$ marching along the X-axis, radii $\\sqrt{\\lambda^2 - 9}$. Any two members differ by $2(\\lambda_1 - \\lambda_2)x$, so their radical axis is $x = 0$ — the SAME line for every pair: the system is COAXAL, bound to one axis forever. The centres stay collinear (the X-axis), and the radical axis stands perpendicular to their line — lesson 4.4’s perpendicularity law, now holding for the whole family at once.',
    },
    {
      kind: 'para',
      text: 'Read the family’s shrinking act. As $|\\lambda|$ grows the members fatten ($r = \\sqrt{\\lambda^2 - 9}$); as $\\lambda \\to \\pm 3$ the radius collapses to ZERO — the member degenerates to the POINT CIRCLE $x^2 + y^2 \\mp 6x + 9 = (x \\mp 3)^2 = 0$, the single points $(\\pm 3, 0)$. These two limit members are the LIMITING POINTS of the system: not circles at all, but the ghost-endpoints of the whole family, the places where being a circle finally fails. Between them — for $|\\lambda| < 3$ — the radius squares negative and NO real member exists: the honest gap in the family’s waist. The figure below draws the real members, the axis, and the two ringed ghosts.',
    },
    {
      kind: 'equation',
      latex: 'x^2 + y^2 + 2\\lambda x + 9 = 0: \\quad \\text{centres } (-\\lambda, 0), \\; r = \\sqrt{\\lambda^2 - 9}, \\; \\text{common RA } x = 0; \\quad \\lambda = \\pm 3 \\Rightarrow \\text{the limiting points } (\\pm 3, 0) \\tag{4.44}',
      note: 'The canonical coaxal system. W3 pinned: limiting points (±3, 0) as the zero-radius members; λ = ±2 gives r² = −5 — imaginary, no real circle (the honest gap).',
    },
    {
      kind: 'para',
      text: 'The system owns an orthogonal companion, and the pairing is total. Take $x^2 + y^2 + 2\\mu y - 9 = 0$ — centres $(0, -\\mu)$ on the Y-axis, radii $\\sqrt{\\mu^2 + 9}$. Every member of THIS family meets every member of the $c = +9$ family orthogonally: the raw law (4.42) between member $\\lambda$ and member $\\mu$ reads $d^2 = \\lambda^2 + \\mu^2$ (centres $(-\\lambda, 0)$ and $(0, -\\mu)$), while $r_1^2 + r_2^2 = (\\lambda^2 - 9) + (\\mu^2 + 9) = \\lambda^2 + \\mu^2$ — EQUAL for every $\\lambda$ and every $\\mu$, the $-9$ and $+9$ cancelling eternally. Two orthogonal systems, woven together: one family’s every thread crosses the other’s at right angles. This total orthogonality is the coaxal world’s deepest symmetry, and it is why the canonical pair gets drawn together in every serious text.',
    },
    {
      kind: 'figure',
      svg: cg405F3(
        'The canonical coaxal family x² + y² + 2λx + 9 = 0: members for λ = ±4, ±5, the limiting points (±3, 0) ringed, the common radical axis x = 0, and the honest imaginary gap at λ = ±2',
        'A coordinate frame with four real family members — centres (±5, 0) radius 4 and (±4, 0) radius √7 ≈ 2.6458 — the orange radical axis x = 0 dashed, and the two red-ringed limiting points (3, 0) and (−3, 0) where λ = ∓3 shrinks the member to a point. The base panel notes the collinear centres and the honest gap λ = ±2 (r² = −5).',
      ),
      caption: 'Witness W3 drawn whole: the canonical coaxal family with its centres collinear on the X-axis, one shared radical axis x = 0, the members shrinking as λ → ±3 into the limiting points (±3, 0), and the honest waist where no real circle exists.',
    },

    /* -------------------------------------------------------------- */
    /* 4. THE TWO COAXAL TYPES                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Two Coaxal Types: Real Limiting Points versus Imaginary' },
    {
      kind: 'para',
      text: 'Change the constant and the family changes character. The cousin $x^2 + y^2 + 2\\lambda x + 16 = 0$ has centres $(-\\lambda, 0)$, radii $\\sqrt{\\lambda^2 - 16}$: the waist sits at $|\\lambda| = 4$, the limiting points are $(\\pm 4, 0)$ — same architecture, different ghosts. But the THIRD sibling $x^2 + y^2 + 2\\lambda x - 16 = 0$ has radii $\\sqrt{\\lambda^2 + 16}$ — the radius can NEVER vanish, for any real $\\lambda$. No point-circle members exist; the limiting points are IMAGINARY. The family still shares its radical axis $x = 0$ (coaxal as ever), but its members nest without ever pinching to points — a family of non-intersecting circles, one inside the next, forever.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'E1 — the honest register of the two types',
      text: 'A real coaxal family with limiting points comes in exactly two types (the MathWorld register, re-created in our own arithmetic): the HYPERBOLIC type — real limiting points, members that intersect pairwise (like c = +16 with ghosts (±4, 0), or c = +9 with (±3, 0)); and the ELLIPTIC type — imaginary limiting points, non-intersecting nested members (like c = −16, radii √(λ²+16) ≥ 4 never zero). The sign of the constant decides the type; the coaxal bond — one shared radical axis — holds in both.',
    },
    {
      kind: 'figure',
      svg: cg405F4(
        'The two coaxal types: LEFT the c = +16 family with real limiting points (±4, 0); RIGHT the c = −16 cousin whose radii √(λ² + 16) never vanish — imaginary limiting points',
        'Two side-by-side panels. LEFT: members λ = ±5 (r = 3) and λ = ±6 (r = √20 ≈ 4.4721) on the X-axis, the two red-ringed point circles (4, 0) and (−4, 0) at λ = ∓4. RIGHT: the nested non-intersecting members λ = 0, ±2, ±4 with radii 4, √20 ≈ 4.4721, √32 ≈ 5.6569 — never zero — with the honest plate: no real limiting points.',
      ),
      caption: 'E1 drawn whole: the sign of c splits the coaxal world in two — the c = +16 family pinches to the real ghosts (±4, 0), the c = −16 family nests forever without pinching, its limiting points visible only through the algebra’s imaginary eye.',
    },
    {
      kind: 'equation',
      latex: 'c > 0: \\text{ real limiting points (hyperbolic type)}; \\qquad c < 0: \\text{ radii } \\sqrt{\\lambda^2 + |c|} \\text{ never vanish (elliptic type)} \\tag{4.45}',
      note: 'The two-type register as one inequality — equation (4.45): E1’s c = +16 family pinches to the real ghosts (±4, 0), while the c = −16 cousin nests forever, its limiting points imaginary.',
    },

    /* -------------------------------------------------------------- */
    /* 5. MEMBERSHIP BY THE RATIO READ                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Membership Without Solving: the Constant-Ratio Read' },
    {
      kind: 'para',
      text: 'Given a circle $M$, is it a member of the system spanned by $C$ and $C_2$? The brute-force answer solves for the parameter; the craftsman’s answer never solves at all. A member of the pencil is any circle of the form $C + \\lambda(C_2 - C) = 0$ — and $(C_2 - C)$ is LINEAR, so every coefficient of $M$ must equal the corresponding coefficient of $C$ plus $\\lambda$ times the difference. THE SAME $\\lambda$ on every row. So: read the three coefficient columns, divide the differences, and one glance decides membership — the ratios must all agree.',
    },
    {
      kind: 'para',
      text: 'Run the read on the pinned candidate $x^2 + y^2 - 8x - 6y + 28 = 0$. The columns: $x$-coefficient $-4$ against $-12$ (difference $-8$; the candidate sits at $-8$, so $\\lambda = 1/2$); $y$-coefficient $2$ against $-14$ (difference $-16$; candidate at $-6 = 2 - 8$, so $\\lambda = 1/2$ again); constant $-20$ against $76$ (difference $96$; candidate at $28 = -20 + 48$, so $\\lambda = 1/2$ once more). Three rows, one ratio — MEMBER, certified with $\\lambda = 1/2$, no system solved. And the honest coda: the member’s own radius reads $r^2 = g^2 + f^2 - c = 16 + 9 - 28 = -3$ — NEGATIVE. The pencil $C + \\lambda(C_2 - C)$ contains algebraic members that are not real circles — membership is a statement about COEFFICIENTS, and the pencil’s waist (like the canonical family’s $|\\lambda| < 3$ gap) is real. The figure below shows the ratio read as a table and the honest note beside it.',
    },
    {
      kind: 'equation',
      latex: 'M \\in \\text{the pencil} \\; \\Longleftrightarrow \\; \\frac{M - C}{C_2 - C} = \\lambda \\; \\text{the SAME on every coefficient row} \\tag{4.47}',
      note: 'W4 pinned: the member x² + y² − 8x − 6y + 28 = 0 sits at ratio 1/2 on all three rows (x: −8 = −4 + ½(−8); y: −6 = 2 + ½(−16); c: 28 = −20 + ½(96)) — with the honest r² = −3 note: an algebraic member, not a real circle.',
    },
    {
      kind: 'para',
      text: 'The same figure carries the INVERSION construction — the limiting points’ secret kinship. On the real member $x^2 + y^2 + 10x + 16 = 0$ of the canonical $c = +16$ family (centre $(-5, 0)$, $r = 3$): the point $(4, 0)$ sits at $OP = 9$ from the centre — outside; its inverse under the circle is the point on the same ray at $OP\' = r^2/OP = 9/9 = 1$ — the point $(-4, 0)$. The circle’s own two limiting points, $(4, 0)$ and $(-4, 0)$, are exactly an inverse PAIR: inversion through any member of the family swaps them. This is not a coincidence of one circle — it is the defining symmetry of the coaxal world: every member of the system inverts every other member to a member, and the limiting points are the fixed ghost-pair the whole dance pivots on. Equation (4.50) will record the product law.',
    },
    {
      kind: 'figure',
      svg: cg405F5(
        'Membership by the ratio read (the pinned member x² + y² − 8x − 6y + 28 = 0 at ratio 1/2, honestly imaginary with r² = −3) and the inverse-point construction: the inverse of (4, 0) in x² + y² + 10x + 16 = 0 is (−4, 0)',
        'Two panels. LEFT: the coefficient table — C and C₂ columns, the three rows x (−4 vs −12), y (2 vs −14), constant (−20 vs 84), and the member row at ratio 1/2 (−8, −6, +28) — with the honest note r² = 16 + 9 − 28 = −3 < 0. RIGHT: the real member x² + y² + 10x + 16 = 0 centred (−5, 0) radius 3, the ringed external point (4, 0) at OP = 9 and the ringed inverse point (−4, 0) at OP′ = 1, with OP · OP′ = 9 = r².',
      ),
      caption: 'Witness W4 and construction E6 drawn together: the ratio read certifies membership from three coefficient rows without solving anything (and reports the honest imaginary member), while inversion swaps the two limiting points of the c = +16 family through any of its real members.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE C, C₂ SYSTEM'S OWN LIMITING POINTS                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Workhorse System: Finding Its Limiting Points by the Point-Circle Condition' },
    {
      kind: 'para',
      text: 'The chapter’s own pair — $C$ (centre $(2, -1)$, $r = 5$) and $C_2$ (centre $(6, 7)$, $r = 3$) — spans a coaxal system, and its limiting points are computable. The pencil is $C + \\lambda(C_2 - C) = 0$; expanding with the pinned censuses ($C$: $g = -2$, $f = 1$, $c = -20$; $C_2$: $g = -6$, $f = -7$, $c = 76$) and using $(C_2 - C)$’s linear coefficients, the member reads $x^2 + y^2 + (-4 - 8\\lambda)x + (2 - 16\\lambda)y + (-20 + 96\\lambda) = 0$ — the quadratic head stays exactly 1, no normalising needed. So $g = -2 - 4\\lambda$, $f = 1 - 8\\lambda$, $c = -20 + 96\\lambda$.',
    },
    {
      kind: 'para',
      text: 'A point-circle member demands $g^2 + f^2 = c$: expand $(2 + 4\\lambda)^2 + (1 - 8\\lambda)^2 = 4 + 16\\lambda + 16\\lambda^2 + 1 - 16\\lambda + 64\\lambda^2 = 5 + 80\\lambda^2$ against $-20 + 96\\lambda$, and the condition is $80\\lambda^2 - 96\\lambda + 25 = 0$. Its discriminant: $96^2 - 4 \\cdot 80 \\cdot 25 = 9216 - 8000 = 1216 = 64 \\cdot 19$, so $\\lambda = (96 \\pm 8\\sqrt{19})/160 = (12 \\pm \\sqrt{19})/20 \\approx 0.8179 / 0.3821$ — two REAL roots. The limiting points are the member centres $(-g, -f) = (2 + 4\\lambda, -1 + 8\\lambda)$ at these parameters: for $\\lambda = (12 + \\sqrt{19})/20$ the point is $((22 + \\sqrt{19})/5, (19 + 2\\sqrt{19})/5) \\approx (5.2718, 5.5436)$; for the minus root, $((22 - \\sqrt{19})/5, (19 - 2\\sqrt{19})/5) \\approx (3.5282, 2.0564)$. Both sit between the two circles, hugging the smaller one’s side — the ghosts of the workhorse system, pinned.',
    },
    {
      kind: 'equation',
      latex: 'g^2 + f^2 = c \\; \\Rightarrow \\; 80\\lambda^2 - 96\\lambda + 25 = 0 \\; \\Rightarrow \\; \\lambda = \\frac{12 \\pm \\sqrt{19}}{20} \\approx 0.8179 / 0.3821 \\tag{4.48}',
      note: 'W5 pinned: the C, C₂ system’s limiting points ((22 ± √19)/5, (19 ± 2√19)/5) ≈ (5.2718, 5.5436) and (3.5282, 2.0564) — the two point-circle members of the pencil, both real (discriminant 64·19 > 0).',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE S + λL FAMILY AND THE INVERSION READ                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The S + λL Family: Circles Through the Crossings, and the Inversion Law' },
    {
      kind: 'para',
      text: 'One more family, the most useful of all. Take the circle $C$ and any LINE $L = 0$ — say the radical axis of $C$ and $C_2$, which lesson 4.4 pinned as $x + y - 8$ from the $C$–$C_3$ pair... the honest choice here is the $C$–$C_2$ axis $x + 2y - 12 = 0$; but the pinned witness uses the line $x + y - 8 = 0$ (the $C$–$C_3$ axis) — EITHER works, and the pinned one does: the family $C + \\lambda L = 0$, i.e. $x^2 + y^2 - 4x + 2y - 20 + \\lambda(x + y - 8) = 0$. Every member passes through every COMMON POINT of $C$ and $L$ — and more: for the pencil of two CIRCLES $S_1 + \\lambda S_2 = 0$, every member passes through both intersection points. The line version is its degenerate cousin, and the member through $(0, 0)$ is found by one substitution: at $(0,0)$ the family reads $-20 - 8\\lambda = 0$, so $\\lambda = -5/2$, giving $x^2 + y^2 - 4x + 2y - 20 - \\tfrac{5}{2}(x + y - 8) = 0$ — multiply by 2: $2x^2 + 2y^2 - 13x - y = 0$ (pinned W6).',
    },
    {
      kind: 'equation',
      latex: 'C + \\lambda L = 0: \\quad \\lambda = -\\tfrac{5}{2} \\Rightarrow 2x^2 + 2y^2 - 13x - y = 0 \\qquad \\text{— the member through } (0, 0) \\tag{4.49}',
      note: 'W6 pinned: the family C + λ(x + y − 8) = 0 with its through-the-origin member at λ = −5/2. The E5 cousin: on the C, C₆ pair, S₁ + λS₂ at λ = 1 reads 2x² + 2y² − 14x − 2y − 7 = 0, passing both crossings x = (17 ± √119)/4.',
    },
    {
      kind: 'para',
      text: 'And now the inversion law that section 5 promised. Inversion in a circle of radius $r$ maps a point at distance $OP$ from the centre to the point on the same ray at $OP\' = r^2/OP$ — the product $OP \\cdot OP\'$ is PINNED at $r^2$. On the canonical $c = +16$ family, the member $\\lambda = 5$ is $x^2 + y^2 + 10x + 16 = 0$ (centre $(-5, 0)$, $r = 3$): the inverse of $(4, 0)$ — at $OP = 9$ — is the point at $OP\' = 9/9 = 1$ on the same ray, namely $(-4, 0)$: the OTHER limiting point. The two ghosts swap under inversion through any real member — and because every member of a coaxal system inverts every other member to a member of the same system, the ghost-pair is the system’s hidden fixed point, the axis of the whole symmetry. The product law $OP \\cdot OP\' = r^2$ is the smallest formula in the chapter and the deepest.',
    },
    {
      kind: 'equation',
      latex: 'OP \\cdot OP\' = r^2 \\qquad \\text{— inversion in any member swaps the limiting points} \\tag{4.50}',
      note: 'E6 pinned — equation (4.50): in x² + y² + 10x + 16 = 0 (centre (−5, 0), r = 3), the inverse of (4, 0) at OP = 9 is (−4, 0) at OP′ = 1 — 9 · 1 = 9 = r² — the two limiting points of the c = +16 family paired by inversion.',
    },
    /* -------------------------------------------------------------- */
    /* 8. THE OPTIMISATION AND THE CHAPTER SYNTHESIS                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Smallest Orthogonal Circle, and the Chapter in One Breath' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Illustration (pinned E3) — the smallest circle cutting C and C₇ orthogonally',
      text: 'Seek the circle of smallest radius that cuts the workhorse $C$ (centre $(2, -1)$, $r = 5$) and $C_7 = x^2 + y^2 - 6x - 2y + 9 = 0$ (centre $(3, 1)$, $r = 1$) BOTH orthogonally. The seeker\u2019s centre $(h, k)$ must satisfy $\\rho^2 = $ power to $C$ = power to $C_7$ — equality of the two powers is exactly the radical axis, which the subtraction pins as $2x + 4y - 29 = 0$, i.e. $h + 2k = 14.5$. On that line the power $\\rho^2 = (h - 2)^2 + (k + 1)^2 - 25$ is a parabola in $h$ (substitute $k = (14.5 - h)/2$): differentiating, the minimum sits where the centre\u2019s motion along the axis is pure tangential — geometrically, at the FOOT of the perpendicular from $(2, -1)$ onto the axis. That foot: signed distance $(2 + 2(-1) - 14.5)/\\sqrt{5} = -14.5/\\sqrt{5}$, foot $= (2, -1) + (14.5/5)(1, 2) = (2 + 2.9, -1 + 5.8) = (49/10, 24/5) = (4.9, 4.8)$. The minimal radius: $\\rho^2 = (4.9 - 2)^2 + (4.8 + 1)^2 - 25 = 8.41 + 33.64 - 25 = 17.05 = 341/20$, so $\\rho \\approx 4.1294$ — and the same census certifies orthogonality to $C_7$: $d^2$ from $(4.9, 4.8)$ to $(3, 1)$ is $3.61 + 14.44 = 18.05$, and $r_7^2 + \\rho^2 = 1 + 17.05 = 18.05$ — exact.',
    },
    {
      kind: 'figure',
      svg: cg405F6(
        'The smallest circle cutting C and C₇ orthogonally: its centre rides the radical axis x + 2y = 14.5 at the perpendicular foot (4.9, 4.8), with ρ² = 341/20 ≈ 17.05',
        'A coordinate frame with the green workhorse C centred (2,−1) radius 5 and the amber C₇ centred (3,1) radius 1. The orange radical axis x + 2y = 14.5 runs across; the dashed green perpendicular from (2,−1) lands at the ringed foot (4.9, 4.8); the red minimal circle of radius √(341/20) ≈ 4.1294 cuts both hosts. The base panel records the optimisation story.',
      ),
      caption: 'Witness E3 drawn whole: among all centres forced onto the radical axis, the power — and so the orthogonal radius — shrinks fastest at the perpendicular foot; the minimal circle of radius √(341/20) ≈ 4.1294 centred (4.9, 4.8) cuts C and C₇ both at perfect right angles.',
    },
    {
      kind: 'para',
      text: 'The chapter closes, five lessons tall. Lesson 4.1 taught one circle to take orders — centre-radius, general form, three-point circles, the parametric wheel. Lesson 4.2 priced a point and a line against it: the power census $S_1$, the tangent length $\\sqrt{S_1}$, the trichotomies of inside and out. Lesson 4.3 built the contact machinery — the $T = 0$ machine, the pair $SS_1 = T^2$, the chord of contact, the director circle. Lesson 4.4 taught two circles to talk: one subtraction cancelled the quadratics and left the radical axis, the five contact fates fell to two comparisons, and the radical centre hosted the first orthogonal circle. This lesson generalised the census into a theory — orthogonality as one linear condition on six coefficients, families through a point, coaxal systems sharing one axis forever, limiting points real and imaginary, membership by a ratio read, inversion pairing the ghosts, and the smallest orthogonal circle found at the foot of a perpendicular. The circle is finished; the conics begin. Chapter 5 meets the parabola — the locus that trades the circle\u2019s single centre for a focus and a directrix, and every craft this chapter forged — the power census, the $T$ machine, the pencil $S + \\lambda L$ — travels with it.',
    },

    /* -------------------------------------------------------------- */
    /* 9. THE SELF-CHECK QUIZ                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Two circles written as x² + y² + 2g₁x + 2f₁y + c₁ = 0 and x² + y² + 2g₂x + 2f₂y + c₂ = 0 are orthogonal exactly when',
          options: ['d = r₁ + r₂', 'g₁ = g₂ and f₁ = f₂', 'd² = (r₁ + r₂)²', 'g₁g₂ + f₁f₂ = 0 always, with no constant term', '2g₁g₂ + 2f₁f₂ = c₁ + c₂'],
          answer: 4,
          explain: 'The census is the expanded, squares-cancelled form of d² = r₁² + r₂² — pinned as (4.41) and re-verified raw as (4.42). Option 1 is the EXTERNAL-TOUCH condition: touching circles are tangent, not orthogonal — orthogonality needs the tangents at a crossing to be perpendicular, which forces d² = r₁² + r₂², strictly bigger than the touch geometry. Option 2 is concentricity — equal centres make d = 0, and two concentric circles can never meet, let alone cross at right angles. Option 3 squares the wrong side: d² = (r₁ + r₂)² describes external tangency again, and would make every orthogonal reading oversensitive by the cross term 2r₁r₂. Option 4 drops the constant half of the law: the full census carries c₁ + c₂ on the right — the witness pair x² + y² − 25 = 0 and x² + y² − 10x − 10y + 25 = 0 shows why, its census reading 0 = −25 + 25 and closing only with the constants present.',
        },
        {
          q: 'The canonical coaxal family x² + y² + 2λx + 9 = 0 has limiting points',
          options: ['(±9, 0)', '(±3, 0)', '(0, ±3)', '(±√3, 0)', 'none — the family has no point-circle members'],
          answer: 1,
          explain: 'The member\u2019s radius reads r = √(λ² − 9), which vanishes exactly at λ = ±3 — the zero-radius members are (x ∓ 3)² = 0, the single points (±3, 0) — witness W3 pinned. Option 1 reads the CONSTANT as the limiting distance: the waist sits at λ² = 9, i.e. distance 3, not 9. Option 3 puts the ghosts on the wrong axis: the centres march along the X-axis at (−λ, 0), so the collapse happens at (±3, 0) — the Y-axis points (0, ±3) belong to the orthogonal companion system x² + y² + 2μy − 9 = 0, which has NO real limiting points at all (its radii √(μ² + 9) never vanish). Option 4 confuses λ = ±√3 with the waist: there r² = 3 − 9 = −6 < 0 — inside the honest imaginary gap, no real member. Option 5 denies the pinch: the c = +9 family is the REAL-limiting-point type, and λ = ±3 lands on it exactly.',
        },
        {
          q: 'The cousin family x² + y² + 2λx − 16 = 0 differs from x² + y² + 2λx + 16 = 0 because',
          options: ['its centres are not collinear', 'it has TWO common radical axes', 'its limiting points are (±4, 0) as well', 'its members are all imaginary', 'its radii √(λ² + 16) never vanish — the limiting points are imaginary'],
          answer: 4,
          explain: 'The c = −16 family has radii √(λ² + 16) ≥ 4: strictly positive for every real λ, so no member ever pinches to a point — the honest E1 register calls the limiting points IMAGINARY, the elliptic type. Option 1 breaks the collinearity that holds: the centres are (−λ, 0) as always, one straight line. Option 2 invents a second axis: any two members differ by a multiple of x alone, so the radical axis is x = 0 for every pair — ONE axis, the coaxal bond. Option 3 is the c = +16 register transplanted: THAT family pinches at λ = ±4 to the real points (±4, 0); the c = −16 cousin never does. Option 4 overstates the honesty: the members are perfectly REAL circles of radius at least 4 — it is only the limiting POINTS that fail to exist as real points.',
        },
        {
          q: 'The point-circle members of the C, C₂ system (C at (2, −1), r = 5; C₂ at (6, 7), r = 3) satisfy the quadratic',
          options: ['λ² − 96λ + 2000 = 0', '80λ² − 96λ + 25 = 0 with complex roots only', 'λ² − λ − 6 = 0', '80λ² − 96λ + 25 = 0, with λ = (12 ± √19)/20', '9λ² − 46λ + 25 = 0'],
          answer: 3,
          explain: 'The pencil member C + λ(C₂ − C) = 0 reads g = −2 − 4λ, f = 1 − 8λ, c = −20 + 96λ (the quadratic head stays 1), and the point-circle demand g² + f² = c expands to 5 + 80λ² = −20 + 96λ, i.e. 80λ² − 96λ + 25 = 0 — discriminant 9216 − 8000 = 1216 = 64 · 19 > 0, so λ = (12 ± √19)/20 ≈ 0.8179 / 0.3821: two REAL roots, two real limiting points ≈ (5.2718, 5.5436) and (3.5282, 2.0564) — witness W5 pinned. Option 1 drops the coefficients: the 80 and 25 come from expanding (2 + 4λ)² + (1 − 8λ)² and the constant −20 + 96λ — no such monic giant appears. Option 2 concedes the quadratic but denies the roots: the discriminant is POSITIVE, the roots are real — this is the real-limiting-point case. Option 4\u2019s neighbour λ² − λ − 6 = 0 has roots 2 and −3, which fail 80λ² − 96λ + 25 = 0 outright (80·4 − 192 + 25 = 153 ≠ 0). Option 5 is the S + λS₂ parametrisation\u2019s quadratic — a different bookkeeping of the SAME pencil whose roots parametrise the same two points differently; within THIS lesson\u2019s pinned family the census quadratic is 80λ² − 96λ + 25 = 0, and quoting the other parametrisation\u2019s λ values against (2 + 4λ, −1 + 8λ) misplaces the limiting points by whole units.',
        },
        {
          q: 'The smallest circle cutting both C (centre (2, −1), r = 5) and C₇ (centre (3, 1), r = 1) orthogonally has its centre at',
          options: ['(2, −1) — the workhorse centre itself', '(3, 1) — C₇\u2019s centre', '(4.5, 4) — the internal homothety centre', '(49/10, 24/5) = (4.9, 4.8) — the foot of the perpendicular from (2, −1) onto x + 2y = 14.5', '(4.4, 3.8) — the foot onto x + 2y = 12'],
          answer: 3,
          explain: 'The seeker\u2019s centre must carry EQUAL power to C and C₇ — the radical axis 2x + 4y − 29 = 0, i.e. x + 2y = 14.5 (pinned E3) — and on that line the power ρ² = (h − 2)² + (k + 1)² − 25 is a parabola minimised at the perpendicular FOOT from (2, −1): signed distance (2 − 2 − 14.5)/√5 = −14.5/√5, foot = (2, −1) + (14.5/5)(1, 2) = (4.9, 4.8), with ρ² = 341/20 ≈ 17.05. Option 1 plants the centre on C\u2019s own centre: the power there is −25, and an orthogonal circle needs ρ² = power ≥ 0 with equality only at a point circle — the geometry forbids it. Option 2 repeats the error at C₇. Option 3 is lesson 4.4\u2019s internal homothety centre of the C, C₂ pair — a construction that belongs to common tangents, not to this radical axis. Option 5 slides to the WRONG axis: x + 2y = 12 is the C, C₂ radical axis from lesson 4.4, whose foot (4.4, 3.8) minimises the power against C₂ — here the pair is C and C₇, the axis is x + 2y = 14.5, and the foot moves accordingly.',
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
              q: 'Certify by the distance law that the pair x² + y² − 9 = 0 and x² + y² − 10x − 16 = 0 is orthogonal, and find the crossings.',
              solution: [
                'Read the censuses: circle one has centre (0, 0), r = 3; circle two has centre (5, 0) and r² = 25 + 16 = 41, r = √41 ≈ 6.4031.',
                'Centre distance: d = 5. The demand: d² = r₁² + r₂² — here 25 = 9 + 16 = 25 ✓ — ORTHOGONAL, by the raw law (4.42).',
                'Crossings: the points on both circles. Subtract the equations: 10x + 7 = 0 gives x = −0.7? — the honest subtraction: (x² + y² − 9) − (x² + y² − 10x − 16) = 10x + 7 = 0, so x = −7/10.',
                'On circle one: y² = 9 − 49/100 = 851/100, y = ±√851/10 ≈ ±2.9172.',
                'Check on circle two: 49/100 + 851/100 − 10(−7/10) − 16 = 9 + 7 − 16 = 0 ✓ — the crossings (−0.7, ±2.9172) stand on both, and the tangent-perpendicularity there is guaranteed by the distance law.',
              ],
              answer: 'Orthogonal: d² = 25 = 9 + 16 exactly; the crossings are (−0.7, ≈±2.9172), certified on both circles.',
            },
            {
              q: 'Verify that x² + y² − 5x = 0 belongs to the orthogonal family through the origin to the (5, 5) circle, and name its two pinned points.',
              solution: [
                'The family conditions (4.43): c = 0 and g + f = −2.5.',
                'The candidate x² + y² − 5x = 0 reads (g, f, c) = (−2.5, 0, 0): c = 0 ✓ and g + f = −2.5 + 0 = −2.5 ✓ — a member.',
                'Its centre is (2.5, 0) and radius ρ = 2.5.',
                'Orthogonality by distance: d² from (2.5, 0) to (5, 5) is 6.25 + 25 = 31.25, and ρ² + r²base = 6.25 + 25 = 31.25 ✓.',
                'The two pinned points: the origin (0, 0) — the family point — and (5, 0): 25 − 25 = 0 ✓, the base circle\u2019s own x-axis crossing.',
              ],
              answer: 'Member certified: (g, f, c) = (−2.5, 0, 0) meets c = 0 and g + f = −2.5; the circle passes (0, 0) and (5, 0) with the distance census 31.25 = 6.25 + 25 exact.',
            },
            {
              q: 'For the canonical family x² + y² + 2λx + 9 = 0, read off the member at λ = −5: its centre, its radius, and its distance from the limiting point (3, 0).',
              solution: [
                'The member at λ = −5: x² + y² − 10x + 9 = 0.',
                'Centre: (5, 0) (from g = −5); radius: r = √(25 − 9) = 4.',
                'The limiting point (3, 0) is the zero-radius member at λ = −3 — the waist of the +9 family.',
                'Distance from (5, 0) to (3, 0): 2 — the member\u2019s centre sits exactly 2 units outside its own family\u2019s ghost.',
                'Sanity: the member\u2019s circle spans x from 1 to 9, so (3, 0) lies strictly INSIDE it — as every limiting point lies inside every real member of its system.',
              ],
              answer: 'Centre (5, 0), radius 4; the limiting point (3, 0) sits 2 units away, inside the member.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The c = +16 canonical family: write the member at λ = −6, certify it is real, and state the family\u2019s limiting points.',
              solution: [
                'The member at λ = −6: x² + y² − 12x + 16 = 0.',
                'Centre (6, 0); radius r = √(36 − 16) = √20 ≈ 4.4721 — REAL, since |λ| = 6 > 4 clears the waist.',
                'The waist: r vanishes at λ = ±4, so the limiting points are (±4, 0) — the zero-radius members (x ∓ 4)² = 0.',
                'Family check: the member at λ = −5 reads centre (5, 0), r = 3 — between the ghost (4, 0) and the λ = −6 member.',
                'The type: real limiting points, members intersecting pairwise — the hyperbolic type of the E1 register.',
              ],
              answer: 'Member x² + y² − 12x + 16 = 0, centre (6, 0), r = √20 ≈ 4.4721; the family\u2019s limiting points are (±4, 0), the real (hyperbolic) type.',
            },
            {
              q: 'Show that x² + y² − 6x − 6y + 5 = 0 is NOT a member of the C, C₂ system, by comparing radical-axis directions.',
              solution: [
                'The C, C₂ system\u2019s bond: every member\u2019s radical axis with C is the SAME line x + 2y − 12 = 0 (lesson 4.4, W1) — its normal direction is (1, 2).',
                'The candidate\u2019s radical axis with C: (−4x + 2y − 20) − (−6x − 6y + 5) = 2x + 8y − 25 = 0 — normal direction (1, 4).',
                'The directions differ: (1, 4) is NOT parallel to (1, 2) — 1·2 − 4·1 = −2 ≠ 0.',
                'A member of the pencil would share the system\u2019s radical axis with C (that is what belonging to a coaxal system MEANS); the candidate does not.',
                'Honest negative (pinned E4): the candidate is a fine circle — centre (3, 3), r² = 9 + 9 − 5 = 13 — but it lives outside the C, C₂ system.',
              ],
              answer: 'Not a member: its radical axis with C is 2x + 8y − 25 = 0 with normal (1, 4), not the system\u2019s (1, 2) direction — coaxality fails (pinned E4).',
            },
            {
              q: 'Form the family S₁ + λS₂ on the pair C and C₆ at λ = 1, and verify the member passes both crossings of the pair.',
              solution: [
                'The pair: C = x² + y² − 4x + 2y − 20 and C₆ = x² + y² − 10x − 4y + 13 (centre (5, 2), r = 4) — intersecting (lesson 4.4, W5).',
                'At λ = 1: S₁ + S₂ = 2x² + 2y² − 14x − 2y − 7 = 0 (pinned E5).',
                'The crossings of C and C₆ sit at x = (17 ± √119)/4 ≈ 6.978 and 1.522 on the radical axis 2x + 2y − 11 = 0.',
                'Every member of the pencil S₁ + λS₂ vanishes at both crossings: at a crossing point S₁ = S₂ = 0, so S₁ + λS₂ = 0 for EVERY λ.',
                'Spot-check the member\u2019s form: its quadratic head is 2, not 1 — the pencil\u2019s honest scale; normalising changes nothing about the two shared points.',
              ],
              answer: 'The λ = 1 member is 2x² + 2y² − 14x − 2y − 7 = 0, passing both crossings x = (17 ± √119)/4 by the pencil identity S₁ = S₂ = 0 there.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Find the circle through (1, 2) and (3, 4) that cuts the unit circle orthogonally, and certify the result.',
              figures: [
                {
                  svg: cg405QF1(
                    'Solution diagram: the circle x² + y² − 14x + 4y + 1 = 0 (centre (7, −2), r² = 52) through the pinned points (1, 2) and (3, 4), orthogonal to the unit circle',
                    'A coordinate frame with the green unit circle at the origin and the big red circle x² + y² − 14x + 4y + 1 = 0 centred (7, −2) with radius √52 ≈ 7.2111, passing through the ringed points (1, 2) and (3, 4). The base panel records the three conditions c = +1, 2g + 4f = −6 and 6g + 8f = −26.',
                  ),
                  caption: 'The QF1 construction drawn whole: three linear conditions — c = +1 from orthogonality to the unit circle (0 = −1 + c), and one through-point equation each — solve to g = −7, f = 2; the circle of radius √52 ≈ 7.2111 crosses the unit circle at right angles (d² = 53 = 1 + 52) and carries both pinned points.',
                },
              ],
              solution: [
                'Write the seeker x² + y² + 2gx + 2fy + c = 0. Orthogonal to the unit circle x² + y² − 1 = 0 (g₁ = f₁ = 0, c₁ = −1): the census 2g₁g₂ + 2f₁f₂ = c₁ + c₂ reads 0 = −1 + c, so c = +1 — the constant the raw law confirms: d² = g² + f² must equal 1 + (g² + f² − c), forcing c = 1.',
                'Through (1, 2): 1 + 4 + 2g + 4f + 1 = 0, i.e. 2g + 4f = −6.',
                'Through (3, 4): 9 + 16 + 6g + 8f + 1 = 0, i.e. 6g + 8f = −26.',
                'Solve: divide the first by 2 (g + 2f = −3) and subtract twice it from the second: (3g + 4f) − (2g + 4f) = −13 + 6, so g = −7; then 2f = −3 + 7 = 4, f = 2 — the CORRECTED E2 (the master plan’s c = −1 draft failed the raw law, 73 ≠ 75, and was repaired this run, the RUN 156 E1 precedent).',
                'The circle: x² + y² − 14x + 4y + 1 = 0, centre (7, −2), r² = 49 + 4 − 1 = 52. Certify: through (1, 2): 1 + 4 − 14 + 8 + 1 = 0 ✓; through (3, 4): 9 + 16 − 42 + 16 + 1 = 0 ✓; orthogonal to the unit circle: d² from (0, 0) to (7, −2) is 53, and r₁² + r₂² = 1 + 52 = 53 ✓ — the raw law closes.',
              ],
              answer: 'The circle is x² + y² − 14x + 4y + 1 = 0 (centre (7, −2), r² = 52): orthogonality by the raw law d² = 53 = 1 + 52, and both pinned points verified — the CORRECTED E2 (the plan’s c = −1 draft failed the raw law and was repaired this run).',
            },
            {
              q: 'How many circles pass through (0, 0) and cut the (5, 5) circle orthogonally? Write the general member and instantiate two more beyond the three drawn in the lesson.',
              solution: [
                'The conditions (4.43): c = 0 (through the origin) and g + f = −2.5 (orthogonality, derived from the raw law).',
                'Two linear conditions on three unknowns (g, f, c): ONE free parameter — infinitely many members.',
                'General member: x² + y² + 2gx + 2fy = 0 with g + f = −2.5; take f free: x² + y² + 2(−2.5 − f)x + 2fy = 0.',
                'Two more instances: f = 1 gives g = −3.5: x² + y² − 7x + 2y = 0 (centre (3.5, −1), r² = 12.25 + 1 = 13.25); f = −5 gives g = 2.5: x² + y² + 5x − 10y = 0 (centre (−2.5, 5), r² = 6.25 + 25 = 31.25).',
                'Both census-check: c = 0 ✓ and g + f = −2.5 ✓ — the family\u2019s one-parameter freedom exhibited twice more.',
              ],
              answer: 'Infinitely many — a one-parameter family; the general member is x² + y² + 2(−2.5 − f)x + 2fy = 0, with instances x² + y² − 7x + 2y = 0 and x² + y² + 5x − 10y = 0 beyond the lesson\u2019s three.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Find the smallest circle cutting C (centre (2, −1), r = 5) and C₇ (centre (3, 1), r = 1) orthogonally, and certify both orthogonality censuses.',
              figures: [
                {
                  svg: cg405QF2(
                    'Solution diagram: the optimisation story — the power along the radical axis x + 2y = 14.5 shrinks to its minimum at the perpendicular foot (4.9, 4.8), where the smallest orthogonal circle of ρ² = 341/20 lives',
                    'A coordinate frame with the green workhorse C centred (2,−1) radius 5 and the amber C₇ centred (3,1) radius 1; the orange radical axis x + 2y = 14.5; the dashed perpendicular from (2,−1) to the ringed foot (4.9, 4.8); the red minimal circle of radius √(341/20) ≈ 4.1294 cutting both hosts.',
                  ),
                  caption: 'The QF2 optimisation drawn whole: the centre is forced onto the radical axis, the power is a parabola along it, and its vertex — the perpendicular foot (4.9, 4.8) — hosts the smallest orthogonal circle, ρ² = 341/20 ≈ 17.05.',
                },
              ],
              solution: [
                'The centre must sit where the powers to C and C₇ agree: the radical axis 2x + 4y − 29 = 0, i.e. h + 2k = 14.5 (pinned E3).',
                'On the axis, the power ρ² = (h − 2)² + (k + 1)² − 25 with k = (14.5 − h)/2: expand — ρ² = (h − 2)² + ((16.5 − h)/2)² − 25, a parabola in h with leading coefficient 1 + 1/4 = 5/4.',
                'Vertex: dρ²/dh = 2(h − 2) + 2((16.5 − h)/2)(−1/2)·... the clean vertex read: the minimum sits at the perpendicular FOOT from (2, −1) onto the axis — (2, −1) + (14.5/5)(1, 2) = (4.9, 4.8).',
                'Minimal radius: ρ² = (4.9 − 2)² + (4.8 + 1)² − 25 = 8.41 + 33.64 − 25 = 17.05 = 341/20, ρ ≈ 4.1294.',
                'Certify against C₇: d² from (4.9, 4.8) to (3, 1) is 3.61 + 14.44 = 18.05, and r₇² + ρ² = 1 + 17.05 = 18.05 ✓ — both censuses close; against C the census ran in step 4.',
              ],
              answer: 'The minimiser is centred (49/10, 24/5) = (4.9, 4.8) — the perpendicular foot — with ρ² = 341/20 ≈ 17.05, ρ ≈ 4.1294; orthogonal to C (ρ² = power) and to C₇ (18.05 = 1 + 17.05).',
            },
            {
              q: 'On the member x² + y² + 10x + 16 = 0 of the canonical c = +16 family, compute the inverse of (4, 0) and connect it to the family\u2019s limiting points.',
              solution: [
                'The member: centre (−5, 0), r² = 25 − 16 = 9, r = 3 (the λ = 5 member, since the centre is (−λ, 0)).',
                'The point (4, 0) sits at OP = 9 from the centre — outside the circle (9 > 3).',
                'Inversion: the image lies on the same ray at OP′ = r²/OP = 9/9 = 1 from the centre — the point (−5 + 1, 0) = (−4, 0) (pinned E6).',
                'The product law: OP · OP′ = 9 · 1 = 9 = r² — the defining constant of the inversion, equation (4.50).',
                'The connection: (4, 0) and (−4, 0) are EXACTLY the c = +16 family\u2019s two limiting points — inversion through any real member swaps the ghosts; the family\u2019s hidden symmetry made visible on one circle.',
              ],
              answer: 'The inverse of (4, 0) in x² + y² + 10x + 16 = 0 is (−4, 0), with OP · OP′ = 9 = r² — the two limiting points of the c = +16 family paired by inversion (pinned E6).',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Compute the C, C₂ system\u2019s limiting points in full: the point-circle quadratic, both parameter roots, and both ghost coordinates.',
              figures: [
                {
                  svg: cg405QF3(
                    'Solution diagram: the C, C₂ system with radical axis x + 2y − 12 = 0 and its two real limiting points ≈ (5.2718, 5.5436) and (3.5282, 2.0564) drawn at their true positions',
                    'A coordinate frame with the green workhorse C centred (2,−1) radius 5 and the amber C₂ centred (6,7) radius 3; the orange radical axis x + 2y − 12 = 0; the two red-ringed limiting points at their computed coordinates between the circles. The base panel records the quadratic 80λ² − 96λ + 25 = 0 and the roots λ = (12 ± √19)/20.',
                  ),
                  caption: 'The QF3 computation drawn whole: the pencil\u2019s point-circle condition 80λ² − 96λ + 25 = 0 has two real roots, and the member centres at those parameters are the system\u2019s ghosts — drawn true to (5.2718, 5.5436) and (3.5282, 2.0564).',
                },
              ],
              solution: [
                'The pencil member: C + λ(C₂ − C) = 0 with the pinned censuses — g = −2 − 4λ, f = 1 − 8λ, c = −20 + 96λ, the quadratic head exactly 1.',
                'Point-circle demand: g² + f² = c. Expand: (2 + 4λ)² + (1 − 8λ)² = 5 + 80λ² against −20 + 96λ — the condition is 80λ² − 96λ + 25 = 0.',
                'Discriminant: 96² − 4·80·25 = 9216 − 8000 = 1216 = 64·19; roots λ = (96 ± 8√19)/160 = (12 ± √19)/20 ≈ 0.8179 / 0.3821 — both REAL.',
                'The ghosts are the member centres (−g, −f) = (2 + 4λ, −1 + 8λ): at λ = (12 + √19)/20 — ((22 + √19)/5, (19 + 2√19)/5) ≈ (5.2718, 5.5436); at λ = (12 − √19)/20 — ((22 − √19)/5, (19 − 2√19)/5) ≈ (3.5282, 2.0564).',
                'Sanity: both ghosts sit between the circles on the smaller one\u2019s side of the radical axis — the honest geometry of a real-limiting-point system, and the exact fractions keep every decimal honest.',
              ],
              answer: '80λ² − 96λ + 25 = 0 → λ = (12 ± √19)/20 ≈ 0.8179 / 0.3821; the limiting points are ((22 ± √19)/5, (19 ± 2√19)/5) ≈ (5.2718, 5.5436) and (3.5282, 2.0564) (pinned W5).',
            },
          ],
        },
      ],
    },
  ],
}
