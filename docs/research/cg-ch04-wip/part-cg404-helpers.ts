/* SEAT 4.4 STAGE A — cg404 helpers + figure builders (RUN 157 whole-chapter
 * swarm; helpers first, body second, per the staging law). Pure SVG code —
 * the body file part-cg404-body.ts carries the Lesson object and references
 * these builders by name; the orchestrator stitches the pair into ch-04.ts.
 *
 * Palette cg404C follows the vivid figure-palette table of
 * docs/project/BOOK_FORMAT.md (warm-academic hues only — no blue, no indigo),
 * matching the cg402 precedent. Every builder: viewBox, role="img",
 * aria-label + embedded <title>/<desc>, Unicode superscripts only (NO caret
 * anywhere, NO raw $ inside SVG), minus U+2212 in SVG text, badges r = 11
 * with dark digits on light discs. */

const cg404C = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — values, second-level labels
  sec: '#0d9488', // vivid teal — captions, light strokes, structure
  tealInk: '#0f766e', // teal ink — panel headings, centre dots
  green: '#16a34a', // vivid green — structure strokes, circle C
  amber: '#d97706', // bright amber — connectors, ticks, tangent lines
  orange: '#ea580c', // vivid orange — accent, radical axes, key values
  red: '#dc2626', // vivid red — right-angle marks, orthogonal circle
  panel: '#fef3c7', // amber-100 tinted panel
  panel2: '#ffedd5', // orange-100 tinted panel
  sep: '#fcd34d', // amber-300 separators
  faint: '#5eead4', // teal-300 faint fills
  white: '#ffffff',
}
const cg404Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg404Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg404C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg404Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg404Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg404C.ink, anchor = 'middle', weight = '700',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg404Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg404C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg404Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg404C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg404Dot = (x: number, y: number, color = cg404C.ink, r = 4.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg404Ring = (x: number, y: number, color: string, r = 7.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="none" stroke="${color}" stroke-width="2.2"/>`

const cg404Circ = (
  cx: number, cy: number, r: number,
  stroke: string, fill = 'none', fillOp = 0, w = 3,
): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"/>`

const cg404Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '', rx = 6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg404Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg404Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg404C.orange, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg404Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg404Head(x2, y2, ux, uy, color)
}

/* right-angle mark at corner (cx,cy) between directions (ax,ay) and (bx,by) */
const cg404RightAngle = (
  cx: number, cy: number, ax: number, ay: number, bx: number, by: number,
  color = cg404C.red, s = 13,
): string => {
  const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1
  const ux = ax / la, uy = ay / la, vx = bx / lb, vy = by / lb
  const x1 = cx + s * ux, y1 = cy + s * uy
  const x2 = cx + s * (ux + vx), y2 = cy + s * (uy + vy)
  const x3 = cx + s * vx, y3 = cy + s * vy
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2"/>`
}

/* equality tick across a segment at (x,y) — drawn PERPENDICULAR to (dx,dy) */
const cg404Tick = (x: number, y: number, dx: number, dy: number, color = cg404C.ink): string => {
  const L = Math.hypot(dx, dy) || 1
  const px = -dy / L, py = dx / L
  return cg404Line(x - 5.5 * px, y - 5.5 * py, x + 5.5 * px, y + 5.5 * py, color, 2.6)
}

/* the two contact points of the tangents from external point (px,py) to the
 * circle of centre (cx,cy), radius r — all in already-scaled pixel space */
const cg404Contact = (
  cx: number, cy: number, r: number, px: number, py: number,
): Array<[number, number]> => {
  const dx = px - cx, dy = py - cy
  const d = Math.hypot(dx, dy) || 1
  const a = Math.acos(Math.min(1, r / d))
  const b = Math.atan2(dy, dx)
  return [
    [cx + r * Math.cos(b + a), cy + r * Math.sin(b + a)],
    [cx + r * Math.cos(b - a), cy + r * Math.sin(b - a)],
  ]
}

const cg404Badge = (x: number, y: number, label: string, color = cg404C.orange): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg404C.white}" stroke="${color}" stroke-width="2"/>` +
  cg404Txt(x, y + 4, label, 10.5, cg404C.ink, 'middle', '700')

const cg404Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const X44 = (OX: number, u: number, x: number): number => OX + x * u
const Y44 = (OY: number, u: number, y: number): number => OY - y * u

/* axes with unit ticks + arrowheads; ranges clipped to the canvas */
const cg404Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg404Line(40, OY, W - 40, OY, cg404C.sec, 2.4))
  p.push(cg404Head(W - 36, OY, 1, 0, cg404C.sec))
  p.push(cg404Line(OX, H - 40, OX, 40, cg404C.sec, 2.4))
  p.push(cg404Head(OX, 36, 0, -1, cg404C.sec))
  p.push(cg404Txt(W - 34, OY + 5, 'X', 12.5, cg404C.tealInk, 'start', '700'))
  p.push(cg404Txt(46, OY + 20, 'X′', 12.5, cg404C.tealInk, 'start', '700'))
  p.push(cg404Txt(OX + 10, 44, 'Y', 12.5, cg404C.tealInk, 'start', '700'))
  p.push(cg404Txt(OX + 10, H - 36, 'Y′', 12.5, cg404C.tealInk, 'start', '700'))
  p.push(cg404Dot(OX, OY, cg404C.tealInk, 4))
  p.push(cg404Txt(OX - 10, OY + 18, 'O', 12.5, cg404C.tealInk, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 56 || X > W - 48) continue
    p.push(cg404Line(X, OY - 5, X, OY + 5, cg404C.amber, 1.5))
    p.push(cg404Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg404C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 48) continue
    p.push(cg404Line(OX - 5, Y, OX + 5, Y, cg404C.amber, 1.5))
    p.push(cg404Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg404C.sec, 'end'))
  }
}

/* the workhorse circle C itself: centre (2,−1), r = 5, drawn on the plate */
const cg404Workhorse = (p: string[], OX: number, OY: number, u: number, fill = true): void => {
  const cx = X44(OX, u, 2), cy = Y44(OY, u, -1)
  if (fill) {
    p.push(cg404Circ(cx, cy, 5 * u, 'none', cg404C.panel, 0.45, 0))
  }
  p.push(cg404Circ(cx, cy, 5 * u, cg404C.green))
  p.push(cg404Dot(cx, cy, cg404C.tealInk, 5))
  p.push(cg404Halo(cx - 10, cy + 22, 'C₁(2, −1), r₁ = 5', 11.5, cg404C.tealInk, 'end', '700'))
}

/* ================================================================ */
/* BODY F1 — the radical axis x + 2y − 12 = 0 of the disjoint pair   */
/* C, C₂: perpendicular to the line of centres, with the sample      */
/* point P(2, 5) carrying EQUAL tangent segments (√11 ≈ 3.3166) to   */
/* both circles, ticked. Right angle at the foot (4.4, 3.8).         */
/* ================================================================ */
const cg404F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 400, u = 26, W = 760, H = 640
  p.push(cg404Txt(380, 20, 'THE RADICAL AXIS STANDS PERPENDICULAR TO THE LINE OF CENTRES', 13, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -4, 12, -7, 11)
  cg404Workhorse(p, OX, OY, u, true)
  // C2 (6,7) r=3
  const c2x = X44(OX, u, 6), c2y = Y44(OY, u, 7)
  p.push(cg404Circ(c2x, c2y, 3 * u, 'none', cg404C.panel2, 0.35, 0))
  p.push(cg404Circ(c2x, c2y, 3 * u, cg404C.amber))
  p.push(cg404Dot(c2x, c2y, cg404C.tealInk, 5))
  p.push(cg404Halo(c2x - 12, c2y + 24, 'C₂(6, 7), r₂ = 3', 11.5, cg404C.tealInk, 'end', '700'))
  // line of centres, extended a little both ways
  p.push(cg404Line(X44(OX, u, 1), Y44(OY, u, -3), X44(OX, u, 6.75), Y44(OY, u, 9.5), cg404C.green, 2.4, '7 5'))
  p.push(cg404Halo(X44(OX, u, 1.4), Y44(OY, u, -3.4), 'line of centres', 10.5, cg404C.green, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 6.0), Y44(OY, u, 9.9), 'd = 4√5 ≈ 8.9443', 10.5, cg404C.green, 'start', '700'))
  // the radical axis x + 2y − 12 = 0
  p.push(cg404Line(X44(OX, u, -4), Y44(OY, u, 8), X44(OX, u, 13), Y44(OY, u, -0.5), cg404C.orange, 3.2))
  p.push(cg404Halo(X44(OX, u, 9.6), Y44(OY, u, -1.6), 'the radical axis x + 2y − 12 = 0', 11.5, cg404C.orange, 'start', '700'))
  // right angle where the axis meets the line of centres: (4.4, 3.8)
  const mx = X44(OX, u, 4.4), my = Y44(OY, u, 3.8)
  p.push(cg404RightAngle(mx, my, 2 * u, u, -u, -2 * u, cg404C.red, 12))
  p.push(cg404Halo(X44(OX, u, 8.9), Y44(OY, u, 2.2), 'RA ⊥ line of centres', 11, cg404C.red, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 4.4), Y44(OY, u, 2.6), 'foot (4.4, 3.8)', 10.5, cg404C.red, 'start', '700'))
  // sample point P(2,5) with its two EQUAL tangent segments
  const px = X44(OX, u, 2), py = Y44(OY, u, 5)
  const tC = cg404Contact(X44(OX, u, 2), Y44(OY, u, -1), 5 * u, px, py)
  const tD = cg404Contact(c2x, c2y, 3 * u, px, py)
  const t1 = tC[0][0] > tC[1][0] ? tC[0] : tC[1]
  const t2 = tD[0][0] > tD[1][0] ? tD[0] : tD[1]
  p.push(cg404Line(px, py, t1[0], t1[1], cg404C.orange, 2.6))
  p.push(cg404Line(px, py, t2[0], t2[1], cg404C.orange, 2.6))
  p.push(cg404Tick((px + t1[0]) / 2, (py + t1[1]) / 2, t1[0] - px, t1[1] - py, cg404C.ink))
  p.push(cg404Tick((px + t2[0]) / 2, (py + t2[1]) / 2, t2[0] - px, t2[1] - py, cg404C.ink))
  p.push(cg404Dot(t1[0], t1[1], cg404C.orange, 5))
  p.push(cg404Dot(t2[0], t2[1], cg404C.orange, 5))
  p.push(cg404Dot(px, py, cg404C.orange, 6))
  p.push(cg404Ring(px, py, cg404C.orange, 8.5))
  p.push(cg404Halo(px - 12, py - 8, 'P(2, 5)', 11.5, cg404C.orange, 'end', '700'))
  p.push(cg404Halo(t1[0] + 10, t1[1] + 6, 'T₁ on C₁', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(t2[0] + 10, t2[1] - 8, 'T₂ on C₂', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, -3.2), Y44(OY, u, 6.6), 'PT₁ = PT₂ = √11 ≈ 3.3166', 11, cg404C.ink, 'start', '700'))
  p.push(cg404Rect(96, 596, 568, 34, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 618, 'equal signed powers on the whole line: S₁(P) = S₂(P) ⇔ the tangent lengths agree where they exist', 12, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F2 — the FIVE contact cases as one composite panel: distance */
/* condition, common-tangent count, and where the radical axis sits  */
/* in each (dashed between / solid on the tangent / chord / outside). */
/* ================================================================ */
const cg404F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const W = 760, H = 470
  p.push(cg404Txt(380, 20, 'THE FIVE CONTACT CASES — ONE DISTANCE COMPARISON SORTS THEM ALL', 13, cg404C.ink, 'middle', '700'))
  const heads = ['DISJOINT', 'EXTERNAL TOUCH', 'INTERNAL TOUCH', 'INTERSECTING', 'CONTAINED']
  const conds = ['d > r₁ + r₂', 'd = r₁ + r₂', 'd = |r₁ − r₂|', '|r₁ − r₂| &lt; d &lt; r₁ + r₂', 'd &lt; |r₁ − r₂|']
  const counts = ['4 common tangents', '3 common tangents', '1 common tangent', '2 common tangents', '0 common tangents']
  const raSits = [
    'axis misses both circles',
    'axis IS the shared tangent',
    'axis IS the single tangent',
    'axis IS the common chord',
    'axis misses both circles',
  ]
  for (let i = 0; i < 5; i++) {
    const x0 = 18 + i * 148, y0 = 46, cy = y0 + 150
    const col = i === 4 ? cg404C.red : cg404C.sep
    p.push(cg404Rect(x0, y0, 136, 300, i === 4 ? cg404C.panel2 : cg404C.panel, 0.5, col, 2))
    p.push(cg404Badge(x0 + 20, y0 + 20, `${i + 1}`))
    p.push(cg404Txt(x0 + 78, y0 + 24, heads[i], 11, cg404C.ink, 'middle', '700'))
    p.push(cg404Txt(x0 + 68, y0 + 46, conds[i], 10.5, cg404C.tealInk, 'middle', '700'))
    const c1 = cg404C.green, c2 = cg404C.amber
    if (i === 0) {
      // disjoint: two circles apart, 4 tangents, dashed axis between
      p.push(cg404Circ(x0 + 40, cy, 24, c1, cg404C.panel, 0.35))
      p.push(cg404Circ(x0 + 96, cy, 16, c2, cg404C.panel2, 0.35))
      p.push(cg404Line(x0 + 16, cy - 34, x0 + 120, cy - 27, cg404C.amber, 2))
      p.push(cg404Line(x0 + 16, cy + 34, x0 + 120, cy + 27, cg404C.amber, 2))
      p.push(cg404Line(x0 + 16, cy - 24, x0 + 120, cy + 24, cg404C.amber, 2))
      p.push(cg404Line(x0 + 16, cy + 24, x0 + 120, cy - 24, cg404C.amber, 2))
      p.push(cg404Line(x0 + 68, cy - 46, x0 + 68, cy + 46, cg404C.orange, 2.4, '5 4'))
    } else if (i === 1) {
      // external touch: kiss at x0+62; axis = the shared tangent (solid)
      p.push(cg404Circ(x0 + 38, cy, 24, c1, cg404C.panel, 0.35))
      p.push(cg404Circ(x0 + 76, cy, 14, c2, cg404C.panel2, 0.35))
      p.push(cg404Line(x0 + 10, cy - 33, x0 + 124, cy - 21, cg404C.amber, 2))
      p.push(cg404Line(x0 + 10, cy + 33, x0 + 124, cy + 21, cg404C.amber, 2))
      p.push(cg404Line(x0 + 62, cy - 44, x0 + 62, cy + 44, cg404C.orange, 3))
      p.push(cg404Dot(x0 + 62, cy, cg404C.orange, 4.5))
    } else if (i === 2) {
      // internal touch: small inside big, kiss at left; axis = that tangent
      p.push(cg404Circ(x0 + 68, cy, 30, c1, cg404C.panel, 0.35))
      p.push(cg404Circ(x0 + 44, cy, 10, c2, cg404C.panel2, 0.5))
      p.push(cg404Line(x0 + 38, cy - 32, x0 + 38, cy + 32, cg404C.orange, 3))
      p.push(cg404Dot(x0 + 38, cy, cg404C.orange, 4.5))
    } else if (i === 3) {
      // intersecting: overlapping, axis = common chord, 2 direct tangents
      p.push(cg404Circ(x0 + 44, cy, 24, c1, cg404C.panel, 0.35))
      p.push(cg404Circ(x0 + 82, cy, 18, c2, cg404C.panel2, 0.35))
      p.push(cg404Line(x0 + 12, cy - 30, x0 + 118, cy - 22, cg404C.amber, 2))
      p.push(cg404Line(x0 + 12, cy + 30, x0 + 118, cy + 22, cg404C.amber, 2))
      p.push(cg404Line(x0 + 66, cy - 10, x0 + 66, cy + 10, cg404C.orange, 3))
      p.push(cg404Dot(x0 + 66, cy - 9, cg404C.orange, 4))
      p.push(cg404Dot(x0 + 66, cy + 9, cg404C.orange, 4))
    } else {
      // contained: small deep inside big, no tangents, dashed axis outside
      p.push(cg404Circ(x0 + 66, cy, 34, c1, cg404C.panel, 0.35))
      p.push(cg404Circ(x0 + 78, cy - 8, 9, c2, cg404C.panel2, 0.5))
      p.push(cg404Line(x0 + 12, cy - 40, x0 + 12, cy + 40, cg404C.orange, 2.4, '5 4'))
    }
    p.push(cg404Txt(x0 + 68, y0 + 254, counts[i], 10.5, cg404C.ink, 'middle', '700'))
    p.push(cg404Txt(x0 + 68, y0 + 274, raSits[i], 9.8, cg404C.orange, 'middle', '700'))
  }
  p.push(cg404Rect(96, 386, 568, 64, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 410, 'compare d = C₁C₂ with r₁ + r₂ and with |r₁ − r₂| — the two critical values sort every pair', 12, cg404C.ink, 'middle', '700'))
  p.push(cg404Txt(380, 432, 'the orange line in each card is the radical axis: it changes status case by case, but never stops existing', 11, cg404C.tealInk, 'middle'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F3 — the radical centre of C, C₂, C₃ at (4, 4): the two      */
/* drawn axes x + 2y − 12 = 0 and x + y − 8 = 0, the third through   */
/* the same point, and the orthogonal circle x² + y² − 8x − 8y +     */
/* 28 = 0 (r = 2) cutting all three; common power 4 everywhere.      */
/* ================================================================ */
const cg404F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 400, u = 26, W = 760, H = 640
  p.push(cg404Txt(380, 20, 'THREE AXES MEET AT THE RADICAL CENTRE — A CIRCLE CUTS ALL THREE ORTHOGONALLY', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -4, 12, -7, 11)
  cg404Workhorse(p, OX, OY, u, true)
  const c2x = X44(OX, u, 6), c2y = Y44(OY, u, 7)
  p.push(cg404Circ(c2x, c2y, 3 * u, 'none', cg404C.panel2, 0.35, 0))
  p.push(cg404Circ(c2x, c2y, 3 * u, cg404C.amber))
  p.push(cg404Dot(c2x, c2y, cg404C.tealInk, 5))
  p.push(cg404Halo(c2x + 12, c2y - 6, 'C₂(6, 7), r₂ = 3', 11.5, cg404C.tealInk, 'start', '700'))
  const c3x = X44(OX, u, 4), c3y = Y44(OY, u, 1)
  p.push(cg404Circ(c3x, c3y, Math.sqrt(5) * u, 'none', cg404C.faint, 0.25, 0))
  p.push(cg404Circ(c3x, c3y, Math.sqrt(5) * u, cg404C.sec))
  p.push(cg404Dot(c3x, c3y, cg404C.tealInk, 5))
  p.push(cg404Halo(c3x + 14, c3y + 20, 'C₃(4, 1), r₃ = √5', 11.5, cg404C.tealInk, 'start', '700'))
  // the two drawn radical axes
  p.push(cg404Line(X44(OX, u, -4), Y44(OY, u, 8), X44(OX, u, 13), Y44(OY, u, -0.5), cg404C.orange, 3.2))
  p.push(cg404Halo(X44(OX, u, 10.2), Y44(OY, u, -2.2), 'C₁ vs C₂: x + 2y = 12', 11, cg404C.orange, 'start', '700'))
  p.push(cg404Line(X44(OX, u, 0), Y44(OY, u, 8), X44(OX, u, 12), Y44(OY, u, -4), cg404C.red, 3))
  p.push(cg404Halo(X44(OX, u, 8.6), Y44(OY, u, -4.9), 'C₁ vs C₃: x + y = 8', 11, cg404C.red, 'start', '700'))
  // the orthogonal circle at the radical centre (4,4), r = 2
  const rx = X44(OX, u, 4), ry = Y44(OY, u, 4)
  p.push(cg404Circ(rx, ry, 2 * u, 'none', cg404C.panel2, 0.5, 0))
  p.push(cg404Circ(rx, ry, 2 * u, cg404C.red))
  p.push(cg404Dot(rx, ry, cg404C.ink, 6))
  p.push(cg404Ring(rx, ry, cg404C.ink, 9.5))
  p.push(cg404Halo(rx + 66, ry - 40, 'the orthogonal circle', 11, cg404C.red, 'start', '700'))
  p.push(cg404Halo(rx + 66, ry - 22, 'x² + y² − 8x − 8y + 28 = 0', 11, cg404C.red, 'start', '700'))
  p.push(cg404Halo(rx - 12, ry + 26, 'the radical centre (4, 4)', 11, cg404C.ink, 'end', '700'))
  p.push(cg404Halo(X44(OX, u, 8.3), Y44(OY, u, 5.4), 'power at (4, 4) is 4', 11, cg404C.ink, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 8.3), Y44(OY, u, 4.6), 'for ALL THREE circles', 11, cg404C.ink, 'start', '700'))
  p.push(cg404Rect(96, 596, 568, 34, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 618, '2g₁g₂ + 2f₁f₂ = c₁ + c₂, checked pairwise: 8 = −20 + 28, 104 = 76 + 28, 40 = 12 + 28', 12, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F4 — the four common tangents of the disjoint pair C, C₂:    */
/* transverse y = 4 and 4x + 3y = 30 crossing at T(4.5, 4); direct   */
/* pair aimed at D(12, 19) beyond the frame; the contact-segment     */
/* midpoints (4, 4), (4.8, 3.6) on the radical axis; side card with  */
/* the two shifted-radius right triangles.                           */
/* ================================================================ */
const cg404F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 210, OY = 400, u = 24, W = 760, H = 620
  p.push(cg404Txt(260, 20, 'FOUR COMMON TANGENTS FOR A DISJOINT PAIR — MEETING AT T AND D', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, 560, H, -5, 14, -6, 11)
  // C (2,-1) r5 and C2 (6,7) r3
  const c1x = X44(OX, u, 2), c1y = Y44(OY, u, -1)
  p.push(cg404Circ(c1x, c1y, 5 * u, 'none', cg404C.panel, 0.4, 0))
  p.push(cg404Circ(c1x, c1y, 5 * u, cg404C.green))
  p.push(cg404Dot(c1x, c1y, cg404C.tealInk, 5))
  p.push(cg404Halo(c1x - 10, c1y + 22, 'C₁(2, −1), r₁ = 5', 11, cg404C.tealInk, 'end', '700'))
  const c2x = X44(OX, u, 6), c2y = Y44(OY, u, 7)
  p.push(cg404Circ(c2x, c2y, 3 * u, 'none', cg404C.panel2, 0.4, 0))
  p.push(cg404Circ(c2x, c2y, 3 * u, cg404C.amber))
  p.push(cg404Dot(c2x, c2y, cg404C.tealInk, 5))
  p.push(cg404Halo(c2x + 12, c2y - 4, 'C₂(6, 7), r₂ = 3', 11, cg404C.tealInk, 'start', '700'))
  // line of centres with an arrow toward D(12,19), off the frame
  p.push(cg404Line(X44(OX, u, 1.4), Y44(OY, u, -2.2), X44(OX, u, 8), Y44(OY, u, 11), cg404C.green, 2.4, '7 5'))
  p.push(cg404Arrow(X44(OX, u, 6.6), Y44(OY, u, 8.2), X44(OX, u, 8), Y44(OY, u, 11), cg404C.orange, 2.6))
  p.push(cg404Halo(X44(OX, u, 8.2), Y44(OY, u, 10.3), 'toward D(12, 19)', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 8.2), Y44(OY, u, 9.4), 'external division 5 : 3', 10.5, cg404C.orange, 'start', '700'))
  // the radical axis, dashed, with the two contact-segment midpoints on it
  p.push(cg404Line(X44(OX, u, -4), Y44(OY, u, 8), X44(OX, u, 13), Y44(OY, u, -0.5), cg404C.orange, 2.4, '6 5'))
  p.push(cg404Halo(X44(OX, u, 11.6), Y44(OY, u, -1.4), 'the radical axis', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Dot(X44(OX, u, 4), Y44(OY, u, 4), cg404C.orange, 4.5))
  p.push(cg404Dot(X44(OX, u, 4.8), Y44(OY, u, 3.6), cg404C.orange, 4.5))
  p.push(cg404Halo(X44(OX, u, 5.6), Y44(OY, u, 1.9), 'midpoints (4, 4), (4.8, 3.6) ride the axis', 10, cg404C.orange, 'start', '700'))
  // transverse tangents y = 4 and 4x + 3y = 30, crossing at T(4.5, 4)
  p.push(cg404Line(X44(OX, u, -1), Y44(OY, u, 4), X44(OX, u, 9.5), Y44(OY, u, 4), cg404C.amber, 3))
  p.push(cg404Halo(X44(OX, u, 9.3), Y44(OY, u, 4.6), 'y = 4', 10.5, cg404C.amber, 'start', '700'))
  p.push(cg404Line(X44(OX, u, 2.4), Y44(OY, u, -1.8), X44(OX, u, 4.3), Y44(OY, u, 10.6), cg404C.amber, 3))
  p.push(cg404Halo(X44(OX, u, 4.5), Y44(OY, u, 10.9), '4x + 3y = 30', 10.5, cg404C.amber, 'start', '700'))
  // their four contact points
  p.push(cg404Dot(X44(OX, u, 2), Y44(OY, u, 4), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 6), Y44(OY, u, 4), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 6), Y44(OY, u, 2), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 3.6), Y44(OY, u, 5.2), cg404C.amber, 4.5))
  // T(4.5, 4) — internal division 5 : 3
  const tx = X44(OX, u, 4.5), ty = Y44(OY, u, 4)
  p.push(cg404Dot(tx, ty, cg404C.ink, 6))
  p.push(cg404Ring(tx, ty, cg404C.ink, 9))
  p.push(cg404Halo(tx - 14, ty + 22, 'T(4.5, 4) — internal division 5 : 3', 10.5, cg404C.ink, 'end', '700'))
  // side card: the two shifted-radius right triangles
  p.push(cg404Rect(566, 60, 186, 500, cg404C.panel2, 0.55, cg404C.sep, 2))
  p.push(cg404Txt(659, 86, 'THE SHIFTED-RADIUS', 11, cg404C.tealInk, 'middle', '700'))
  p.push(cg404Txt(659, 102, 'RIGHT TRIANGLES', 11, cg404C.tealInk, 'middle', '700'))
  // triangle A (direct): legs r1 − r2 = 2 (vertical, 30 px) and tangent 2√19 (horizontal, 130.8 px); hyp d
  const ax0 = 590, ay0 = 240
  p.push(cg404Line(ax0, ay0, ax0 + 131, ay0, cg404C.amber, 2.6))
  p.push(cg404Line(ax0, ay0, ax0, ay0 - 30, cg404C.green, 2.6))
  p.push(cg404Line(ax0, ay0 - 30, ax0 + 131, ay0, cg404C.orange, 2.6))
  p.push(cg404RightAngle(ax0, ay0, 131, 0, 0, -30, cg404C.red, 9))
  p.push(cg404Halo(ax0 + 68, ay0 + 16, 'direct: 2√19 ≈ 8.7178', 9.5, cg404C.amber, 'middle', '700'))
  p.push(cg404Halo(ax0 - 6, ay0 - 22, 'r₁ − r₂ = 2', 9.5, cg404C.green, 'end', '700'))
  p.push(cg404Halo(ax0 + 78, ay0 - 26, 'hyp d = 4√5', 9.5, cg404C.orange, 'middle', '700'))
  p.push(cg404Txt(659, 282, '√(d² − (r₁ − r₂)²)', 10, cg404C.ink, 'middle', '700'))
  // triangle B (transverse): legs r1 + r2 = 8 (vertical, 120 px) and tangent 4 (horizontal, 60 px); hyp d
  const bx0 = 590, by0 = 500
  p.push(cg404Line(bx0, by0, bx0 + 60, by0, cg404C.amber, 2.6))
  p.push(cg404Line(bx0, by0, bx0, by0 - 120, cg404C.green, 2.6))
  p.push(cg404Line(bx0, by0 - 120, bx0 + 60, by0, cg404C.orange, 2.6))
  p.push(cg404RightAngle(bx0, by0, 60, 0, 0, -120, cg404C.red, 9))
  p.push(cg404Halo(bx0 + 34, by0 + 16, 'transverse: 4', 9.5, cg404C.amber, 'middle', '700'))
  p.push(cg404Halo(bx0 - 6, by0 - 64, 'r₁ + r₂ = 8', 9.5, cg404C.green, 'end', '700'))
  p.push(cg404Halo(bx0 + 46, by0 - 70, 'hyp d = 4√5', 9.5, cg404C.orange, 'middle', '700'))
  p.push(cg404Txt(659, 542, '√(d² − (r₁ + r₂)²)', 10, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F5 — the intersecting pair C, C₆: the radical axis           */
/* 2x + 2y − 11 = 0 IS the common chord, ends x = (17 ± √119)/4,     */
/* length 2√(119/8) ≈ 7.7139; both centre-perpendiculars land on     */
/* the same midpoint M(4.25, 1.25) on the line of centres.           */
/* ================================================================ */
const cg404F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 420, u = 30, W = 760, H = 640
  p.push(cg404Txt(380, 20, 'THE INTERSECTING CASE: THE RADICAL AXIS IS THE COMMON CHORD', 13, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -5, 13, -6, 9)
  cg404Workhorse(p, OX, OY, u, true)
  const c6x = X44(OX, u, 5), c6y = Y44(OY, u, 2)
  p.push(cg404Circ(c6x, c6y, 4 * u, 'none', cg404C.panel2, 0.4, 0))
  p.push(cg404Circ(c6x, c6y, 4 * u, cg404C.amber))
  p.push(cg404Dot(c6x, c6y, cg404C.tealInk, 5))
  p.push(cg404Halo(c6x + 12, c6y - 8, 'C₆(5, 2), r₆ = 4', 11.5, cg404C.tealInk, 'start', '700'))
  // the radical axis / common chord line
  p.push(cg404Line(X44(OX, u, -4), Y44(OY, u, 9.5), X44(OX, u, 11.5), Y44(OY, u, -6), cg404C.orange, 2.4, '7 6'))
  p.push(cg404Halo(X44(OX, u, 9.4), Y44(OY, u, -4.6), 'the radical axis 2x + 2y − 11 = 0', 11, cg404C.orange, 'start', '700'))
  // chord endpoints
  const e1x = X44(OX, u, (17 + Math.sqrt(119)) / 4), e1y = Y44(OY, u, 5.5 - (17 + Math.sqrt(119)) / 4)
  const e2x = X44(OX, u, (17 - Math.sqrt(119)) / 4), e2y = Y44(OY, u, 5.5 - (17 - Math.sqrt(119)) / 4)
  p.push(cg404Line(e1x, e1y, e2x, e2y, cg404C.orange, 4.2))
  p.push(cg404Dot(e1x, e1y, cg404C.orange, 6))
  p.push(cg404Dot(e2x, e2y, cg404C.orange, 6))
  p.push(cg404Halo(e1x + 12, e1y + 18, 'x = (17 + √119)⁄4', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(e2x - 10, e2y - 12, 'x = (17 − √119)⁄4', 10.5, cg404C.orange, 'end', '700'))
  // the shared foot M(4.25, 1.25) and the two perpendiculars
  const mfx = X44(OX, u, 4.25), mfy = Y44(OY, u, 1.25)
  const c1x = X44(OX, u, 2), c1y = Y44(OY, u, -1)
  p.push(cg404Line(c1x, c1y, mfx, mfy, cg404C.green, 2.6, '5 4'))
  p.push(cg404Line(c6x, c6y, mfx, mfy, cg404C.amber, 2.6, '5 4'))
  p.push(cg404RightAngle(mfx, mfy, c1x - mfx, c1y - mfy, e1x - mfx, e1y - mfy, cg404C.red, 11))
  p.push(cg404Dot(mfx, mfy, cg404C.ink, 5.5))
  p.push(cg404Ring(mfx, mfy, cg404C.ink, 8.5))
  p.push(cg404Halo(mfx + 10, mfy + 22, 'M(4.25, 1.25)', 10.5, cg404C.ink, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 2.6), Y44(OY, u, 0.0), 'C₁M = 4.5⁄√2 ≈ 3.1820', 10.5, cg404C.green, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 5.1), Y44(OY, u, 1.9), 'MC₆ = 3⁄(2√2) ≈ 1.0607', 10.5, cg404C.amber, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 3.1), Y44(OY, u, 2.9), 'half-chord √(119⁄8) ≈ 3.8569', 10.5, cg404C.orange, 'end', '700'))
  p.push(cg404Rect(96, 596, 568, 34, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 618, 'chord = 2√(119⁄8) ≈ 7.7139 from either centre: 2√(25 − 10.125) = 2√(16 − 1.125)', 12, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F6 — the external-touch zoom at (7, −1) on the pair C, C₄:   */
/* the radical axis x = 7 IS the shared tangent; the two direct      */
/* tangents graze past toward D(22, −1); 3 common tangents in all.   */
/* ================================================================ */
const cg404F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 170, OY = 300, u = 42, W = 760, H = 620
  p.push(cg404Txt(380, 20, 'ZOOM AT (7, −1): THE TOUCH POINT WHERE THE AXIS BECOMES THE TANGENT', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -2, 12, -6, 4)
  const c1x = X44(OX, u, 2), c1y = Y44(OY, u, -1)
  p.push(cg404Circ(c1x, c1y, 5 * u, 'none', cg404C.panel, 0.4, 0))
  p.push(cg404Circ(c1x, c1y, 5 * u, cg404C.green))
  p.push(cg404Dot(c1x, c1y, cg404C.tealInk, 5))
  p.push(cg404Halo(c1x - 12, c1y + 24, 'C₁(2, −1), r₁ = 5', 11.5, cg404C.tealInk, 'end', '700'))
  const c4x = X44(OX, u, 10), c4y = Y44(OY, u, -1)
  p.push(cg404Circ(c4x, c4y, 3 * u, 'none', cg404C.panel2, 0.4, 0))
  p.push(cg404Circ(c4x, c4y, 3 * u, cg404C.amber))
  p.push(cg404Dot(c4x, c4y, cg404C.tealInk, 5))
  p.push(cg404Halo(c4x + 10, c4y - 12, 'C₄(10, −1), r₄ = 3', 11.5, cg404C.tealInk, 'start', '700'))
  // the shared tangent x = 7 = the radical axis
  p.push(cg404Line(X44(OX, u, 7), Y44(OY, u, 3.4), X44(OX, u, 7), Y44(OY, u, -5.4), cg404C.orange, 3.5))
  p.push(cg404Halo(X44(OX, u, 7.2), Y44(OY, u, 3.0), 'the common tangent x = 7', 11, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 7.2), Y44(OY, u, 2.2), '(= the radical axis)', 10.5, cg404C.orange, 'start', '700'))
  // the two direct common tangents, aimed at D(22, −1)
  p.push(cg404Line(X44(OX, u, -2), Y44(OY, u, 5.2), X44(OX, u, 12), Y44(OY, u, 1.58), cg404C.amber, 2.6))
  p.push(cg404Line(X44(OX, u, 2.64), Y44(OY, u, -6), X44(OX, u, 12), Y44(OY, u, -3.58), cg404C.amber, 2.6))
  p.push(cg404Halo(X44(OX, u, -1.6), Y44(OY, u, 5.0), 'a direct tangent', 10.5, cg404C.amber, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 3.0), Y44(OY, u, -5.4), 'the other direct tangent', 10.5, cg404C.amber, 'start', '700'))
  // direct contact points
  p.push(cg404Dot(X44(OX, u, 3.25), Y44(OY, u, 3.84), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 10.75), Y44(OY, u, 1.9), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 3.25), Y44(OY, u, -5.84), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 10.75), Y44(OY, u, -3.9), cg404C.amber, 4.5))
  // arrow toward D(22, −1)
  p.push(cg404Arrow(X44(OX, u, 11.2), Y44(OY, u, -1), X44(OX, u, 12), Y44(OY, u, -1), cg404C.orange, 2.6))
  p.push(cg404Halo(X44(OX, u, 9.4), Y44(OY, u, 0.6), 'toward D(22, −1)', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 9.4), Y44(OY, u, -0.2), 'external division 5 : 3', 10.5, cg404C.orange, 'start', '700'))
  // the touch point
  const s1x = X44(OX, u, 7), s1y = Y44(OY, u, -1)
  p.push(cg404Dot(s1x, s1y, cg404C.orange, 7))
  p.push(cg404Ring(s1x, s1y, cg404C.orange, 10.5))
  p.push(cg404Halo(s1x - 14, s1y + 30, 'touch (7, −1) — internal division 5 : 3', 11, cg404C.orange, 'end', '700'))
  p.push(cg404Rect(96, 560, 568, 44, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 580, 'd = 8 = r₁ + r₄ = 5 + 3: the circles touch externally — the radical axis x = 7 kisses BOTH circles', 12, cg404C.ink, 'middle', '700'))
  p.push(cg404Txt(380, 598, 'at one point and serves as their shared tangent: 3 common tangents in all', 11, cg404C.tealInk, 'middle'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF1 — the exercise trio x² + y² − 9 = 0, x² + y² − 12x   */
/* + 15 = 0, x² + y² − 12y + 27 = 0: axes x = 2 and y = 3 meet at    */
/* the radical centre (2, 3) with common power 4, where the          */
/* orthogonal circle x² + y² − 4x − 6y + 9 = 0 (r = 2) is erected.   */
/* ================================================================ */
const cg404QF1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 210, OY = 430, u = 30, W = 760, H = 620
  p.push(cg404Txt(380, 20, 'A TRIO, ITS RADICAL CENTRE (2, 3), AND THE CIRCLE THAT CUTS ALL THREE', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -5, 11, -5, 11)
  // A(0,0) r3 ; B(6,0) r=√21 ; Cc(0,6) r3
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 0), 3 * u, 'none', cg404C.panel, 0.4, 0))
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 0), 3 * u, cg404C.green))
  p.push(cg404Dot(X44(OX, u, 0), Y44(OY, u, 0), cg404C.tealInk, 5))
  p.push(cg404Halo(X44(OX, u, 0) - 12, Y44(OY, u, 0) + 24, 'A: x² + y² − 9 = 0', 10.5, cg404C.tealInk, 'end', '700'))
  p.push(cg404Circ(X44(OX, u, 6), Y44(OY, u, 0), Math.sqrt(21) * u, 'none', cg404C.panel2, 0.35, 0))
  p.push(cg404Circ(X44(OX, u, 6), Y44(OY, u, 0), Math.sqrt(21) * u, cg404C.amber))
  p.push(cg404Dot(X44(OX, u, 6), Y44(OY, u, 0), cg404C.tealInk, 5))
  p.push(cg404Halo(X44(OX, u, 6) + 10, Y44(OY, u, 0) + 22, 'B: x² + y² − 12x + 15 = 0', 10.5, cg404C.tealInk, 'start', '700'))
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 6), 3 * u, 'none', cg404C.faint, 0.25, 0))
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 6), 3 * u, cg404C.sec))
  p.push(cg404Dot(X44(OX, u, 0), Y44(OY, u, 6), cg404C.tealInk, 5))
  p.push(cg404Halo(X44(OX, u, 0) - 12, Y44(OY, u, 6) - 10, 'C: x² + y² − 12y + 27 = 0', 10.5, cg404C.tealInk, 'end', '700'))
  // the two radical axes x = 2 and y = 3
  p.push(cg404Line(X44(OX, u, 2), Y44(OY, u, -4.2), X44(OX, u, 2), Y44(OY, u, 10.6), cg404C.orange, 3))
  p.push(cg404Line(X44(OX, u, -4.2), Y44(OY, u, 3), X44(OX, u, 11), Y44(OY, u, 3), cg404C.orange, 3))
  p.push(cg404Halo(X44(OX, u, 2.3), Y44(OY, u, 10.2), 'A vs B: x = 2', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 10.6), Y44(OY, u, 3.4), 'A vs C: y = 3', 10.5, cg404C.orange, 'start', '700'))
  // the orthogonal circle at (2,3), r = 2
  const rx = X44(OX, u, 2), ry = Y44(OY, u, 3)
  p.push(cg404Circ(rx, ry, 2 * u, 'none', cg404C.panel2, 0.5, 0))
  p.push(cg404Circ(rx, ry, 2 * u, cg404C.red))
  p.push(cg404Dot(rx, ry, cg404C.ink, 6))
  p.push(cg404Ring(rx, ry, cg404C.ink, 9.5))
  p.push(cg404Halo(rx + 14, ry - 12, 'the radical centre (2, 3)', 10.5, cg404C.ink, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 6.4), Y44(OY, u, 8.2), 'the orthogonal circle', 10.5, cg404C.red, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 6.4), Y44(OY, u, 7.4), 'x² + y² − 4x − 6y + 9 = 0', 10.5, cg404C.red, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 6.4), Y44(OY, u, 9.0), 'power 4 to all three — radius 2', 10.5, cg404C.ink, 'start', '700'))
  p.push(cg404Rect(96, 576, 568, 34, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 598, 'pairwise orthogonality: 0 = −9 + 9, 24 = 15 + 9, 36 = 27 + 9 — every check via 2g₁g₂ + 2f₁f₂ = c₁ + c₂', 11.5, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF2 — the equal-radii intersecting pair x² + y² = 25     */
/* and x² + y² − 8x − 6y = 0: common chord on 8x + 6y − 25 = 0,      */
/* length 5√3 ≈ 8.6603, feet coinciding at the centres' midpoint.    */
/* ================================================================ */
const cg404QF2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 380, u = 32, W = 760, H = 560
  p.push(cg404Txt(380, 20, 'EQUAL RADII: THE COMMON CHORD BISECTS THE LINE OF CENTRES', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -6, 10, -4, 10)
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 0), 5 * u, 'none', cg404C.panel, 0.35, 0))
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 0), 5 * u, cg404C.green))
  p.push(cg404Dot(X44(OX, u, 0), Y44(OY, u, 0), cg404C.tealInk, 5))
  p.push(cg404Halo(X44(OX, u, 0) - 12, Y44(OY, u, 0) + 24, '(0, 0), r = 5', 11, cg404C.tealInk, 'end', '700'))
  p.push(cg404Circ(X44(OX, u, 4), Y44(OY, u, 3), 5 * u, 'none', cg404C.panel2, 0.35, 0))
  p.push(cg404Circ(X44(OX, u, 4), Y44(OY, u, 3), 5 * u, cg404C.amber))
  p.push(cg404Dot(X44(OX, u, 4), Y44(OY, u, 3), cg404C.tealInk, 5))
  p.push(cg404Halo(X44(OX, u, 4) + 12, Y44(OY, u, 3) - 10, '(4, 3), r = 5', 11, cg404C.tealInk, 'start', '700'))
  // the radical axis / common chord
  p.push(cg404Line(X44(OX, u, -4.4), Y44(OY, u, 10), X44(OX, u, 6.2), Y44(OY, u, -4), cg404C.orange, 2.4, '7 6'))
  p.push(cg404Halo(X44(OX, u, 6.0), Y44(OY, u, -3.4), 'the radical axis 8x + 6y − 25 = 0', 10.5, cg404C.orange, 'start', '700'))
  const e1x = X44(OX, u, 2 + 3 * Math.sqrt(3) / 2), e1y = Y44(OY, u, 1.5 - 2 * Math.sqrt(3))
  const e2x = X44(OX, u, 2 - 3 * Math.sqrt(3) / 2), e2y = Y44(OY, u, 1.5 + 2 * Math.sqrt(3))
  p.push(cg404Line(e1x, e1y, e2x, e2y, cg404C.orange, 4.2))
  p.push(cg404Dot(e1x, e1y, cg404C.orange, 6))
  p.push(cg404Dot(e2x, e2y, cg404C.orange, 6))
  p.push(cg404Halo(e1x + 12, e1y + 14, 'P₁', 11, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(e2x - 12, e2y - 8, 'P₂', 11, cg404C.orange, 'end', '700'))
  // the shared foot (2, 1.5): perpendiculars from both centres coincide there
  const mfx = X44(OX, u, 2), mfy = Y44(OY, u, 1.5)
  p.push(cg404Line(X44(OX, u, 0), Y44(OY, u, 0), mfx, mfy, cg404C.green, 2.6, '5 4'))
  p.push(cg404Line(X44(OX, u, 4), Y44(OY, u, 3), mfx, mfy, cg404C.amber, 2.6, '5 4'))
  p.push(cg404RightAngle(mfx, mfy, e1x - mfx, e1y - mfy, X44(OX, u, 4) - mfx, Y44(OY, u, 3) - mfy, cg404C.red, 11))
  p.push(cg404Dot(mfx, mfy, cg404C.ink, 5.5))
  p.push(cg404Ring(mfx, mfy, cg404C.ink, 8.5))
  p.push(cg404Halo(mfx - 12, mfy + 24, 'midpoint (2, 1.5)', 10.5, cg404C.ink, 'end', '700'))
  p.push(cg404Halo(X44(OX, u, 0.7), Y44(OY, u, 1.0), 'CM = 2.5 both ways', 10.5, cg404C.green, 'start', '700'))
  p.push(cg404Rect(96, 500, 568, 44, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 520, 'chord P₁P₂ = 5√3 ≈ 8.6603 = 2√(25 − 6.25), with CM = 2.5 = 25⁄10 from either centre', 12, cg404C.ink, 'middle', '700'))
  p.push(cg404Txt(380, 538, 'equal radii plant the chord’s midpoint at the centres’ midpoint (2, 1.5) — the isosceles read', 11, cg404C.tealInk, 'middle'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF3 — the smallest circle cutting C and C₂ orthogonally: */
/* its centre rides the radical axis x + 2y − 12 = 0; the foot of    */
/* the perpendicular from (2, −1), (22/5, 19/5) = (4.4, 3.8),        */
/* minimises the power; r² = 19/5, r ≈ 1.9494.                       */
/* ================================================================ */
const cg404QF3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 400, u = 26, W = 760, H = 640
  p.push(cg404Txt(380, 20, 'THE SMALLEST ORTHOGONAL CIRCLE LIVES AT THE FOOT OF THE PERPENDICULAR', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -4, 12, -7, 11)
  cg404Workhorse(p, OX, OY, u, true)
  const c2x = X44(OX, u, 6), c2y = Y44(OY, u, 7)
  p.push(cg404Circ(c2x, c2y, 3 * u, 'none', cg404C.panel2, 0.35, 0))
  p.push(cg404Circ(c2x, c2y, 3 * u, cg404C.amber))
  p.push(cg404Dot(c2x, c2y, cg404C.tealInk, 5))
  p.push(cg404Halo(c2x + 12, c2y - 4, 'C₂(6, 7), r₂ = 3', 11, cg404C.tealInk, 'start', '700'))
  // the radical axis
  p.push(cg404Line(X44(OX, u, -4), Y44(OY, u, 8), X44(OX, u, 13), Y44(OY, u, -0.5), cg404C.orange, 3))
  p.push(cg404Halo(X44(OX, u, 10.6), Y44(OY, u, -1.8), 'the radical axis x + 2y − 12 = 0', 11, cg404C.orange, 'start', '700'))
  // foot of the perpendicular from C1
  const mfx = X44(OX, u, 4.4), mfy = Y44(OY, u, 3.8)
  const c1x = X44(OX, u, 2), c1y = Y44(OY, u, -1)
  p.push(cg404Line(c1x, c1y, mfx, mfy, cg404C.green, 2.6, '5 4'))
  p.push(cg404RightAngle(mfx, mfy, c1x - mfx, c1y - mfy, u, -u, cg404C.red, 11))
  p.push(cg404Dot(mfx, mfy, cg404C.ink, 5.5))
  p.push(cg404Ring(mfx, mfy, cg404C.ink, 8.5))
  p.push(cg404Halo(mfx + 12, mfy + 22, 'centre (22⁄5, 19⁄5) = (4.4, 3.8)', 10.5, cg404C.ink, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 2.9), Y44(OY, u, 1.2), 'the perpendicular from (2, −1)', 10.5, cg404C.green, 'start', '700'))
  // the smallest orthogonal circle
  p.push(cg404Circ(mfx, mfy, Math.sqrt(19 / 5) * u, 'none', cg404C.panel2, 0.5, 0))
  p.push(cg404Circ(mfx, mfy, Math.sqrt(19 / 5) * u, cg404C.red))
  p.push(cg404Halo(X44(OX, u, 8.0), Y44(OY, u, 5.6), 'the smallest orthogonal circle', 10.5, cg404C.red, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 8.0), Y44(OY, u, 4.8), 'r² = 19⁄5 ≈ 3.8, r ≈ 1.9494', 10.5, cg404C.red, 'start', '700'))
  p.push(cg404Rect(96, 596, 568, 34, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 618, 'orthogonal to C₂ too: d² = 1.6² + 3.2² = 12.8 = 9 + 3.8 = r₂² + r² — and the centre rides the axis', 12, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}
