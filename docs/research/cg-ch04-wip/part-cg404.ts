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

/* SEAT 4.4 STAGE B — cg404 body: the Lesson object (RUN 158 whole-chapter
 * finish). References the builders of part-cg404-helpers.ts by name; the
 * orchestrator stitches helpers + body into ch-04.ts. Every number quoted is
 * engine-pinned by scripts/pin_check_cg4.py (170/170 GREEN) or re-verified
 * against the same arithmetic at authoring time. KaTeX only inside
 * dollar-delimited spans; Unicode superscripts in all plain-text fields; no
 * caret and no raw dollar outside KaTeX spans; no dollar or caret characters
 * inside SVG strings. */


export const lessonCg404: Lesson = {
  id: 'cg-two-circles-radical-axis-contact',
  number: '4.4',
  title: 'Two Circles: the Radical Axis and Contact Cases',
  concepts: ['the radical axis S − S₂ = 0', 'perpendicularity to the line of centres', 'the five contact cases priced', 'the radical centre of three circles', 'common tangents: direct and transverse', 'equal radii and the midpoint read'],
  objectives: [
    'Derive the radical axis as the subtracted equation $S - S_2 = 0$ — the quadratic terms cancel and a straight line survives — write its general avatar, and land the chapter witness: the workhorse circle $C$ and $C_2(6,7)$ with $r_2 = 3$ give $8x + 16y - 96 = 0$, i.e. $x + 2y - 12 = 0$ (W1)',
    'Prove the radical axis perpendicular to the line of centres by comparing direction vectors — the axis normal $(1,2)$ is exactly the centres direction $(4,8)$ scaled — and locate the foot of the perpendicular from $C(2,-1)$ at $(22/5, 19/5) = (4.4, 3.8)$ (W1)',
    'Price all five contact cases from the two comparisons $d$ against $r_1 + r_2$ and $d$ against $|r_1 - r_2|$: disjoint $C$–$C_2$ ($d = 4\\sqrt{5} \\approx 8.9443 > 8$, four common tangents), external touch $C$–$C_4$ ($d = 8 = 5 + 3$, touch $(7,-1)$, three tangents), internal touch $C$–$C_5$ ($d = 4 = |9 - 5|$, touch $(-3,-1)$, one tangent), intersecting $C$–$C_6$ ($d = \\sqrt{18} \\approx 4.2426 \\in (1,9)$, two tangents), contained $C$–$C_7$ ($d = \\sqrt{5} \\approx 2.2361 < 4$, zero tangents) (W3, W4, W5, W6)',
    'Construct the common tangents of a disjoint pair through the homothety centres and price them: the transverse length $\\sqrt{d^2 - (r_1+r_2)^2} = \\sqrt{80 - 64} = 4$ and the direct length $\\sqrt{d^2 - (r_1-r_2)^2} = \\sqrt{80 - 4} = 2\\sqrt{19} \\approx 8.7178$ (W1)',
    'Assemble the radical centre of three circles from their radical axes taken in pairs — $C$, $C_2$, $C_3(4,1)$ with $r_3 = \\sqrt{5}$ meet at $(4,4)$ with power $4$ to all three — and verify the orthogonal circle $x^2 + y^2 - 8x - 8y + 28 = 0$ centred there cuts all three orthogonally by the census $2g_1g_2 + 2f_1f_2$ against $c_1 + c_2$: $8 = -20 + 28$, $104 = 76 + 28$, $40 = 12 + 28$ (W2, W2b)',
    'Read the equal-radius case as a midpoint theorem — the radical axis bisects the line of centres — and carry the honest negatives: the contained pair admits no common tangent at all, and the intersecting pair $C$–$C_6$ cuts on $2x + 2y - 11 = 0$ with chord $2\\sqrt{119/8} \\approx 7.7139$ (W5, and the QF2 pair $x^2+y^2=25$ with $x^2+y^2-8x-6y=0$ at $CM = 2.5$, chord $5\\sqrt{3} \\approx 8.6603$)',
  ],
  prerequisites: ['cg-circle-equation-all-forms', 'cg-position-intersection-tangent-length', 'cg-tangents-normals-chord-of-contact'],
  sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 4.3 ended with one circle fully instrumented: tangents written three ways, the chord of contact assembled, the director circle drawn. This lesson changes the question. Instead of asking what lines and points belong to ONE circle, we put TWO circles on the stage and ask what belongs to the PAIR — and the answer is a single straight line, the radical axis, from which every contact case, every common tangent and every three-circle meeting point can be priced.',
    },
    {
      kind: 'para',
      text: 'The cast of carriers is the chapter’s shared one, now with its partners named. The workhorse circle $C$ keeps its costume: $x^2 + y^2 - 4x + 2y - 20 = 0$, centre $C(2, -1)$, radius $r = 5$, census $g = -2$, $f = 1$, $c = -20$. Around it stand five partner circles, one per contact case: $C_2$ at $(6,7)$ with $r_2 = 3$ (disjoint), $C_3$ at $(4,1)$ with $r_3 = \\sqrt{5}$ (intersecting both), $C_4$ at $(10,-1)$ with $r_4 = 3$ (external touch), $C_5$ at $(6,-1)$ with $r_5 = 9$ (internal touch), $C_6$ at $(5,2)$ with $r_6 = 4$ (intersecting), and $C_7$ at $(3,1)$ with $r_7 = 1$ (contained). Six partners, five fates — and one subtraction that sorts them all.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE RADICAL AXIS: S − S₂ = 0 IS A LINE                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Radical Axis: the Subtraction That Cancels the Quadratics' },
    {
      kind: 'para',
      text: 'Give the two circles their equations, $S = 0$ and $S_2 = 0$, and do the one thing algebra does best: subtract. Every point $(x, y)$ with $S(x,y) = S_2(x,y)$ has equal POWER with respect to the two circles — recall from lesson 4.2 that $S_1 = PC^2 - r^2$ measures how far a point sits from a circle, positive outside, negative inside. The locus of equal power is the set of points that stand at the same distance-budget from both circles: the RADICAL AXIS. And because both equations open with the same quadratic head $x^2 + y^2$, the subtraction annihilates it exactly — what survives is linear.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The radical axis machine',
      text: 'For circles $S \\equiv x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0$ and $S_2 \\equiv x^2 + y^2 + 2g_2x + 2f_2y + c_2 = 0$, the radical axis is the line $S - S_2 = 0$, i.e. $2(g_1 - g_2)x + 2(f_1 - f_2)y + (c_1 - c_2) = 0$. Points on it satisfy $S_1 = S_{12}$: equal power, so equal tangent lengths where tangents exist. The line exists for EVERY pair of non-concentric circles — even when the circles do not meet.',
    },
    {
      kind: 'equation',
      latex: 'S - S_2 = 0: \\quad 2(g_1 - g_2)x + 2(f_1 - f_2)y + (c_1 - c_2) = 0 \\tag{4.31}',
      note: 'The radical axis in general form — equation (4.31). W1: C minus C₂ reads (−4x + 2y − 20) − (−12x − 14y + 76) = 8x + 16y − 96 = 0, i.e. x + 2y − 12 = 0 — a real line for a DISJOINT pair that never meets.',
    },
    {
      kind: 'para',
      text: 'Run the machine on the chapter’s carriers and watch the cancellation happen. The workhorse $C$ has $(g_1, f_1, c_1) = (-2, 1, -20)$; the disjoint partner $C_2 = x^2 + y^2 - 12x - 14y + 76 = 0$ has $(-6, -7, 76)$. Subtracting: $8x + 16y - 96 = 0$, which standardises to the witness line $x + 2y - 12 = 0$. Notice what the subtraction threw away: both quadratic heads, without a trace. Notice also what it preserved: a point $(6, 3)$ of the axis has $S_1 = 36 + 9 - 24 + 6 - 20 = 7$ and $S_{12} = 36 + 9 - 72 - 42 + 76 = 7$ — equal power $7$ to both circles, so equal tangent lengths $\sqrt{7} \approx 2.6458$ to each, exactly as lesson 4.2 promised.',
    },
    {
      kind: 'derivation',
      title: 'Why the locus is exactly a line, not something curved',
      statement: 'Claim: the locus of points with equal power to the two circles is exactly the line 2(g₁ − g₂)x + 2(f₁ − f₂)y + (c₁ − c₂) = 0 — and nothing curved.',
      steps: [
        {
          label: 'Write the equality of powers',
          explanation: 'A point of the locus satisfies both circle equations with the SAME left-hand value — equality of power, the definition the radical axis trades on.',
          formula: 'x^2 + y^2 + 2g_1x + 2f_1y + c_1 = x^2 + y^2 + 2g_2x + 2f_2y + c_2',
        },
        {
          label: 'Cancel the quadratic heads',
          explanation: 'The heads x^2 + y^2 carry the same coefficient 1 on both sides and annihilate identically — the cancellation that makes the whole construction a LINE.',
          formula: 'x^2 + y^2 - x^2 - y^2 = 0',
        },
        {
          label: 'Read what survives',
          explanation: 'What remains is linear in x and y — the radical axis itself, with normal direction given by the coefficient differences.',
          formula: '2(g_1 - g_2)x + 2(f_1 - f_2)y + (c_1 - c_2) = 0',
        },
        {
          label: 'Name the degenerate case',
          explanation: 'The line degenerates only when g_1 = g_2 AND f_1 = f_2 — concentric circles — where no finite point of equal power exists (or every point does, for identical circles).',
          formula: 'g_1 = g_2 \\wedge f_1 = f_2 \\Rightarrow \\text{degenerate}',
        },
      ],
      result: 'The radical axis is the LINE 2(g₁ − g₂)x + 2(f₁ − f₂)y + (c₁ − c₂) = 0 — quadratic heads cancelled, degenerate only for concentric circles — equation (4.31).',
    },
      {
        kind: 'equation',
        latex: '\\text{RA normal } (g_1 - g_2,\\; f_1 - f_2) \\;\\|\\; \\text{the centres direction} \\quad \\Longrightarrow \\quad \\text{RA} \\perp \\text{line of centres} \\tag{4.33}',
        note: 'The perpendicularity law. W1: the axis x + 2y − 12 = 0 has normal (1, 2); the centres direction from (2, −1) to (6, 7) is (4, 8) = 4(1, 2) — parallel, so the axis stands at right angles to the line of centres, and the perpendicular foot from (2, −1) lands at (4.4, 3.8).',
      },
      {
        kind: 'equation',
        latex: 't_{\\text{transverse}}^2 + (r_1 + r_2)^2 = d^2, \\qquad t_{\\text{direct}}^2 + (r_1 - r_2)^2 = d^2 \\tag{4.36}',
        note: 'The two common-tangent right triangles of a disjoint pair, stated before their solve in section 4 — the Pythagorean read twice, with d the shared hypotenuse.',
      },
      {
        kind: 'equation',
        latex: 'M = C + \\lambda (C_2 - C) \\quad (\\lambda \\text{ constant on every coefficient}) \\tag{4.37}',
        note: 'The radical-centre construction: the three axes of a non-collinear trio meet at one point — W2 lands it at (4, 4) with power 4 to all of C, C₂, C₃, and the orthogonal circle W2b is centred there.',
      },
      {
        kind: 'equation',
        latex: 'r_1 = r_2 \\; \\Longrightarrow \\; \\text{the RA bisects the line of centres} \\tag{4.39}',
        note: 'The equal-radius midpoint read, proved in section 7 and priced on the pair x² + y² = 25 and x² + y² − 8x − 6y = 0: CM = 2.5 from both centres, chord 5√3 ≈ 8.6603.',
      },
    {
      kind: 'para',
      text: 'One caution earns its keep here. The radical axis is a locus of equal power, NOT a locus of contact — the disjoint pair $C$–$C_2$ never touches anywhere, yet its radical axis is as real as the circles themselves. The line behaves identically whether the pair meets, touches or misses; the contact geometry only decides where the line sits relative to the disks. That independence is the quiet miracle of the construction, and it is why one subtraction can price five different contact fates with the same stroke.',
    },

    /* -------------------------------------------------------------- */
    /* 2. PERPENDICULAR TO THE LINE OF CENTRES                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Radical Axis Stands Perpendicular to the Line of Centres' },
    {
      kind: 'para',
      text: 'There is a hidden symmetry in equation (4.31): its normal vector $(2(g_1 - g_2),\\ 2(f_1 - f_2))$ is exactly TWICE the vector from one centre to the other, $(g_2 - g_1,\\ f_2 - f_1)$ up to sign — the line of centres. A line whose normal is parallel to a given direction is perpendicular to that direction, so the radical axis always stands at right angles to the line joining the two centres. The witness makes it visible: the axis $x + 2y - 12 = 0$ has normal $(1, 2)$, and the centres direction from $C(2,-1)$ to $C_2(6,7)$ is $(4, 8) = 4(1, 2)$ — the same vector, scaled.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Where the axis sits: the power balance',
      text: 'Perpendicularity fixes the axis DIRECTION; the position along the line of centres comes from the power balance. If $r_1 > r_2$ the axis sits closer to the smaller circle’s centre — a point of the axis has equal power, and the bigger radius needs more centre-distance to compensate. In the limit $r_2 \\to 0$ (a point circle) the axis passes through the limiting point at distance $d^2 = r_1^2$ readings — and for equal radii it sits exactly at the midpoint, the isosceles read of section 7.',
    },
    {
      kind: 'para',
      text: 'Compute the foot of the perpendicular for the witness pair and keep it — lesson 4.5 will need it. The perpendicular from $C(2,-1)$ onto $x + 2y - 12 = 0$ travels along the normal $(1,2)$: the signed distance is $(2 + 2(-1) - 12)/\\sqrt{5} = -12/\\sqrt{5}$, so the foot is $(2,-1) + (12/5)(1,2) = (22/5, 19/5) = (4.4, 3.8)$. Check: $4.4 + 2 \\cdot 3.8 = 12$ — on the axis — and the vector from $(2,-1)$ to the foot is $(2.4, 4.8) = 2.4(1,2)$, purely along the normal. The figure below draws the whole configuration: both circles, the axis, and the perpendicular foot.',
    },
    {
      kind: 'figure',
      svg: cg404F1(
        'The radical axis x + 2y − 12 = 0 of the workhorse C (centre (2,−1), r = 5) and C₂ (centre (6,7), r = 3), standing perpendicular to the line of centres, with the perpendicular foot (4.4, 3.8) marked',
        'A coordinate frame with the green circle C centred (2,−1) radius 5 and the amber circle C₂ centred (6,7) radius 3 — a disjoint pair. The orange radical axis x + 2y − 12 = 0 runs perpendicular to the dashed line of centres; the foot of the perpendicular from (2,−1) lands at (4.4, 3.8) with a red right-angle mark. The base panel records the subtraction S − S₂ = 8x + 16y − 96 = 0.',
      ),
      caption: 'Witness W1 drawn whole: the disjoint pair C and C₂ with the radical axis x + 2y − 12 = 0 cutting across neither circle, perpendicular to the line of centres, its normal (1, 2) parallel to the centres direction (4, 8). The dashed perpendicular from (2, −1) meets the axis at (4.4, 3.8) — the foot lesson 4.5 will minimise on.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE FIVE CONTACT CASES, PRICED                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Five Contact Cases: One Distance Comparison Sorts Them All' },
    {
      kind: 'para',
      text: 'Two circles of radii $r_1, r_2$ with centre distance $d$ can relate in exactly five ways, and the trichotomy of section 2 of lesson 4.2 — inside, on, outside — applied twice sorts them with no case analysis at all. Compare $d$ with $r_1 + r_2$ (the sum) and with $|r_1 - r_2|$ (the gap): $d > r_1 + r_2$ is DISJOINT, $d = r_1 + r_2$ is EXTERNAL TOUCH, $|r_1 - r_2| < d < r_1 + r_2$ is INTERSECTING, $d = |r_1 - r_2|$ is INTERNAL TOUCH, and $d < |r_1 - r_2|$ is CONTAINED. Five fates, two comparisons — and each fate prices its own common-tangent census: 4, 3, 2, 1, 0.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The contact trichotomy (4.34)',
      text: 'For non-concentric circles: disjoint iff $d > r_1 + r_2$ (four common tangents); external touch iff $d = r_1 + r_2$ (three — two direct, one at the touch); intersecting iff $|r_1 - r_2| < d < r_1 + r_2$ (two direct); internal touch iff $d = |r_1 - r_2|$ (one, at the touch); contained iff $d < |r_1 - r_2|$ (none). The touch cases are the BOUNDARIES of the intersecting band — that is why their tangent counts drop by one.',
    },
    {
      kind: 'para',
      text: 'Price the carriers. $C$–$C_2$: $d = \\sqrt{(6-2)^2 + (7+1)^2} = \\sqrt{80} = 4\\sqrt{5} \\approx 8.9443 > 8 = 5 + 3$ — disjoint, four common tangents. $C$–$C_4$: the partner is $C_4 = x^2 + y^2 - 20x + 2y + 92 = 0$ (centre $(10,-1)$, $r = 3$, since $c_4 = 100 + 1 - 9 = 92$), so $d = |10 - 2| = 8 = 5 + 3$ — external touch. The touch point divides the segment internally in the ratio $5 : 3$, landing at $(2 + 5, -1) = (7, -1)$. Certified on both circles: $C$ at $(7,-1)$ reads $49 + 1 - 28 - 2 - 20 = 0$, and $C_4$ reads $49 + 1 - 140 - 2 + 92 = 0$. The touch stands, certified twice.certified twice.',
    },
    {
      kind: 'para',
      text: 'Continue the census. $C$–$C_5$: the partner is $C_5 = x^2 + y^2 - 12x + 2y - 44 = 0$ (centre $(6,-1)$, $r = 9$, since $c_5 = 36 + 1 - 81 = -44$), so $d = 4 = |9 - 5|$ — internal touch, with $C$ wholly inside $C_5$. The touch point sits on the centres line at distance $r_5 = 9$ from $(6,-1)$ in the direction TOWARD $(2,-1)$: $(6,-1) - 9(1,0) = (-3,-1)$, which is distance $5 = r$ from $C$’s centre — the unique point where the inner circle reaches its shell. Certified on both: $C$ at $(-3,-1)$ reads $9 + 1 + 12 - 2 - 20 = 0$, and $C_5$ reads $9 + 1 + 36 - 2 - 44 = 0$. The touch stands, certified twice. The radical axis of the pair is the subtraction $(−4x + 2y − 20) − (−12x + 2y − 44) = 8x − 66 = 0$, i.e. the vertical x = −3 — the single common tangent at the touch (−3, −1), the internal-touch twin of Illustration 2’s x = 9.',
    },
    {
      kind: 'para',
      text: 'Finish the census. $C$–$C_6$: $C_6 = x^2 + y^2 - 10x - 4y + 13 = 0$ (centre $(5,2)$, $r = 4$), $d = \\sqrt{9 + 9} = \\sqrt{18} \\approx 4.2426$, and $|5 - 4| = 1 < 4.2426 < 9$ — intersecting, two common tangents. $C$–$C_7$: $C_7 = x^2 + y^2 - 6x - 2y + 9 = 0$ (centre $(3,1)$, $r = 1$), $d = \\sqrt{1 + 4} = \\sqrt{5} \\approx 2.2361 < 4 = 5 - 1$ — contained, and the honest count is ZERO common tangents: no line can touch the inner circle without entering the outer one. The figure below lays all five fates side by side — one picture, one comparison, five verdicts.',
    },
    {
      kind: 'figure',
      svg: cg404F2(
        'The five contact cases of two circles — disjoint, external touch, internal touch, intersecting, contained — each priced by comparing d with r₁ + r₂ and with |r₁ − r₂|',
        'A five-panel strip. DISJOINT: two separated circles, d > r₁ + r₂, four common tangents. EXTERNAL TOUCH: circles meeting at one outer point, d = r₁ + r₂, three tangents. INTERNAL TOUCH: one circle inside the other touching, d = |r₁ − r₂|, one tangent. INTERSECTING: two overlapping circles, |r₁ − r₂| < d < r₁ + r₂, two tangents. CONTAINED: one circle strictly inside the other, d < |r₁ − r₂|, zero tangents.',
      ),
      caption: 'The contact census at a glance: the two comparisons d versus r₁ + r₂ and d versus |r₁ − r₂| partition every two-circle fate into five cases, with the common-tangent count 4, 3, 2, 1, 0 running down the strip. The touch cases are the band edges — that is why each loses one tangent.',
    },

    /* -------------------------------------------------------------- */
    /* 4. COMMON TANGENTS OF A DISJOINT PAIR                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Common Tangents: Direct and Transverse, Priced by Right Triangles' },
    {
      kind: 'para',
      text: 'A common tangent of two circles is a line tangent to BOTH. For a disjoint pair, four exist: two DIRECT common tangents that leave both circles on the same side, and two TRANSVERSE common tangents that cross between them. Each tangent, together with the two radii it touches and a cleverly placed parallel, builds a right triangle whose hypotenuse is the centre distance $d$ — the same power-triangle craft lesson 4.2 sharpened, now aimed at a pair.',
    },
    {
      kind: 'para',
      text: 'The transverse construction: slide one radius parallel to itself until the two radii sit end to end; the leg left over is $r_1 + r_2$, the hypotenuse is $d$, so the tangent segment between the touch points has length $\\sqrt{d^2 - (r_1 + r_2)^2}$. For the witness pair: $\\sqrt{80 - 64} = \\sqrt{16} = 4$. The direct construction slides the radii the other way, leaving the leg $r_1 - r_2$ and length $\\sqrt{d^2 - (r_1 - r_2)^2} = \\sqrt{80 - 4} = \\sqrt{76} = 2\\sqrt{19} \\approx 8.7178$. Both lengths are pinned — and both are honest square roots of differences, the Pythagorean read twice.',
    },
    {
      kind: 'equation',
      latex: 't_{\\text{transverse}} = \\sqrt{d^2 - (r_1 + r_2)^2}, \\qquad t_{\\text{direct}} = \\sqrt{d^2 - (r_1 - r_2)^2} \\tag{4.35}',
      note: 'The common-tangent lengths of a disjoint pair — equation (4.35). W1: transverse √(80 − 64) = 4; direct √(80 − 4) = 2√19 ≈ 8.7178. The tangents meet pairwise at the external and internal homothety centres on the line of centres.',
    },
    {
      kind: 'para',
      text: 'The two direct tangents meet at the EXTERNAL homothety centre, which divides the line of centres externally in the ratio $r_1 : r_2$; the two transverse tangents meet at the INTERNAL homothety centre, dividing internally. For the witness pair the external centre is $T = \tfrac{5 C_2 - 3 C}{5 - 3} = (12, 19)$ — check the ratio: $TC = \sqrt{500} = 10\sqrt{5}$ against $TC_2 = \sqrt{180} = 6\sqrt{5}$, exactly $5 : 3$. The internal centre is $D = \tfrac{3 C + 5 C_2}{8} = (4.5, 4)$. Both are pinned constructions on the line of centres, and the figure below draws the full four-tangent web.the figure below draws the full four-tangent web.',
    },
    {
      kind: 'figure',
      svg: cg404F4(
        'Four common tangents for the disjoint pair C and C₂ — two direct meeting at the external homothety centre T, two transverse meeting at the internal centre D, with the tangent lengths 2√19 and 4',
        'A coordinate frame with the green circle C centred (2,−1) radius 5 and the amber circle C₂ centred (6,7) radius 3. Four solid tangent lines wrap the pair: two direct tangents meeting at the external homothety centre T on the line of centres, two transverse tangents crossing between the circles and meeting at the internal centre D. The base panel records the transverse length √(80 − 64) = 4 and the direct length √(80 − 4) = 2√19 ≈ 8.7178.',
      ),
      caption: 'The four-tangent web of the disjoint pair: the direct pair meeting at the external homothety centre and the transverse pair meeting at the internal centre, both on the line of centres. The right-triangle prices — transverse 4, direct 2√19 ≈ 8.7178 — hang off the hypotenuse d = 4√5 ≈ 8.9443.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE RADICAL CENTRE AND THE ORTHOGONAL CIRCLE                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Three Circles, Three Axes, One Point: the Radical Centre' },
    {
      kind: 'para',
      text: 'Take THREE circles whose centres are not collinear. Their radical axes, taken in pairs, are three lines — and they MEET at one point, the radical centre. The proof is one line of power arithmetic: if a point has equal power to $C$ and $C_2$ (on axis one) and equal power to $C$ and $C_3$ (on axis two), then by transitiveness it has equal power to $C_2$ and $C_3$ — it lies on axis three as well. No third computation is needed; the point arrives by subtraction twice.',
    },
    {
      kind: 'para',
      text: 'Build it for the carriers. The axis of $C$ and $C_2$ is $x + 2y - 12 = 0$ (W1). The axis of $C$ and $C_3$: $C_3 = x^2 + y^2 - 8x - 2y + 12 = 0$ (centre $(4,1)$, $r = \\sqrt{5}$), so $S - S_3 = 4x + 4y - 32 = 0$, i.e. $x + y = 8$. Solving the pair: $x + 2y = 12$ with $x + y = 8$ gives $y = 4$, $x = 4$ — the radical centre $(4, 4)$. The power there is $S_1 = 16 + 16 - 16 + 8 - 20 = 4$; check it against $C_2$: $16 + 16 - 48 - 56 + 76 = 4$; against $C_3$: $16 + 16 - 32 - 8 + 12 = 4$. Power $4$ to all three — the transitiveness certified numerically.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'W2b — the circle that cuts all three orthogonally',
      text: 'The radical centre $(4,4)$ hosts a bonus: the circle $x^2 + y^2 - 8x - 8y + 28 = 0$, centre $(4,4)$, radius $\\sqrt{16 + 16 - 28} = 2$, cuts $C$, $C_2$ and $C_3$ ALL orthogonally — its tangents at each crossing meet the hosts’ tangents at right angles. The certificate is the orthogonality census via $2g_1g_2 + 2f_1f_2 = c_1 + c_2$: against $C$, $2(-2)(-4) + 2(1)(-4) = 8 = -20 + 28$; against $C_2$, $2(-6)(-4) + 2(-7)(-4) = 104 = 76 + 28$; against $C_3$, $2(-4)(-4) + 2(-2)(-4) = 40 = 12 + 28$. Three for three — and lesson 4.5 turns this one verified circle into a whole theory.',
    },
    {
      kind: 'equation',
      latex: '2g_1 g_2 + 2f_1 f_2 = c_1 + c_2 \\tag{4.38}',
      note: 'The orthogonality condition in coefficient form — derived in full in lesson 4.5, applied here to certify W2b: the three checks 8 = −20 + 28, 104 = 76 + 28, 40 = 12 + 28 all close.',
    },
    {
      kind: 'figure',
      svg: cg404F3(
        'The three circles C, C₂, C₃ with their radical axes meeting at the radical centre (4,4), and the orthogonal circle x² + y² − 8x − 8y + 28 = 0 (centre (4,4), r = 2) cutting all three',
        'A coordinate frame with the green circle C centred (2,−1) radius 5, the amber circle C₂ centred (6,7) radius 3 and the violet circle C₃ centred (4,1) radius √5. Two orange radical axes x + 2y − 12 = 0 and x + y − 8 = 0 cross at the ringed radical centre (4,4). The red orthogonal circle centred there with radius 2 cuts all three host circles, with right-angle marks at the crossings. The base panel records the orthogonality census 8 = −20 + 28, 104 = 76 + 28, 40 = 12 + 28.',
      ),
      caption: 'Witness W2 and W2b drawn whole: three circles, two radical axes crossing at the radical centre (4, 4), and the small orthogonal circle centred there cutting all three hosts — the census 8, 104, 40 against −20 + 28, 76 + 28, 12 + 28 certifying every crossing.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE INTERSECTING CASE: THE AXIS IS THE COMMON CHORD          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'When the Pair Meets: the Radical Axis IS the Common Chord' },
    {
      kind: 'para',
      text: 'For an intersecting pair the radical axis stops being an abstraction: it passes through the two intersection points — it IS their common chord. The proof is immediate. An intersection point lies on both circles, so its power to each is ZERO — equal, hence on the radical axis. Two intersection points, two memberships, one line through both. This upgrades the axis from a power-locus to a visible chord, and it makes the chord’s length computable from the distance census alone.',
    },
    {
      kind: 'para',
      text: 'Witness it on $C$–$C_6$. The axis reads $S - S_6 = 6x + 6y - 33 = 0$, i.e. $2x + 2y - 11 = 0$ (pinned). The distance from $C$’s centre $(2,-1)$ to the axis is $|4 - 2 - 11|/\\sqrt{8} = 9/(2\\sqrt{2}) = 4.5/\\sqrt{2} \\approx 3.1820$; the half-chord is $\\sqrt{r^2 - CM^2} = \\sqrt{25 - 81/8} = \\sqrt{119/8}$, so the common chord measures $2\\sqrt{119/8} \\approx 7.7139$. Solving the pair confirms the abscissae: $8x^2 - 68x + 85 = 0$ gives $x = (17 \\pm \\sqrt{119})/4 \\approx 6.978$ and $1.522$ — the two crossings the chord joins. Every number double-sourced: geometry from the distance census, algebra from the substituted quadratic.',
    },
    {
      kind: 'figure',
      svg: cg404F5(
        'The intersecting pair C and C₆: the radical axis 2x + 2y − 11 = 0 is the common chord through the crossings x = (17 ± √119)/4, length 2√(119/8) ≈ 7.7139',
        'A coordinate frame with the green circle C centred (2,−1) radius 5 and the amber circle C₆ centred (5,2) radius 4, overlapping. The orange radical axis 2x + 2y − 11 = 0 runs through both ringed intersection points, drawn bold as the common chord; the dashed perpendicular from (2,−1) to the chord marks CM = 4.5/√2 ≈ 3.1820. The base panel records the chord 2√(119/8) ≈ 7.7139 and the crossings x = (17 ± √119)/4.',
      ),
      caption: 'Witness W5 drawn whole: the intersecting pair C and C₆ with the radical axis promoted to the common chord 2x + 2y − 11 = 0 through both crossings, CM = 4.5/√2 from the centre, chord 2√(119/8) ≈ 7.7139 — the distance census and the substituted quadratic agreeing to the last digit.',
    },

    /* -------------------------------------------------------------- */
    /* 7. EQUAL RADII: THE MIDPOINT READ                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Equal Radii: the Radical Axis Bisects the Line of Centres' },
    {
      kind: 'para',
      text: 'Set $r_1 = r_2$ in the power balance and the axis snaps to the midpoint. The reason is the isosceles triangle: a point of equal power sits at equal $PC^2 - r^2$ and $PC_2^2 - r^2$, hence equal $PC^2$ and $PC_2^2$ — the perpendicular bisector of the centres segment. Algebra agrees: with $r_1 = r_2$ the constant difference $c_1 - c_2$ lands exactly so that the axis crosses the line of centres at its midpoint.',
    },
    {
      kind: 'para',
      text: 'The illustration pair makes it concrete: $x^2 + y^2 = 25$ (centre $(0,0)$, $r = 5$) and $x^2 + y^2 - 8x - 6y = 0$ (centre $(4,3)$, $r = 5$ — check $16 + 9 - 0 = 25$). The radical axis reads $8x + 6y - 25 = 0$; the distance from either centre is $|25|/10 = 2.5 = CM$ — HALF the centre distance $5$, from BOTH sides. The common chord measures $2\\sqrt{25 - 6.25} = 5\\sqrt{3} \\approx 8.6603$, and its midpoint is the centres’ midpoint $(2, 1.5)$ — the perpendicular feet from the two centres COINCIDE there. Equal radii plant the chord where symmetry says it must sit.',
    },

    /* -------------------------------------------------------------- */
    /* 8. ILLUSTRATIONS AND THE SYNTHESIS                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Illustrations, a Zoom at the Touch, and the Chapter So Far' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Illustration 1 (pinned E1) — a radical axis with no meeting point',
      text: 'The circles $x^2 + y^2 - 9 = 0$ (centre $(0,0)$, $r = 3$) and $x^2 + y^2 - 6x + 8y - 24 = 0$ (centre $(3,-4)$, $r^2 = 9 + 16 - 24 = 1$, $r = 1$) sit at $d = 5 > 4$ — disjoint. Their radical axis: $6x - 8y + 15 = 0$. The equal-power witness $(-0.5, 1.5)$: power to the first is $0.25 + 2.25 - 9 = -6.5$; to the second, $0.25 + 2.25 + 3 + 12 - 24 = -6.5$. Equal powers $-6.5$ — both NEGATIVE, the witness standing INSIDE both circles, on an axis that belongs to no visible chord. The radical axis never needed the circles to meet.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Illustration 2 (pinned E2) — the external touch, priced twice',
      text: 'The pair $(4,3)$ with $r = 5$ — $x^2 + y^2 - 8x - 6y = 0$ — and $(13,3)$ with $r = 4$ — $x^2 + y^2 - 26x - 6y + 162 = 0$ — sit at $d = 9 = 5 + 4$: external touch. The touch point divides the segment internally $5 : 4$: $(4,3) + \\tfrac{5}{9}(9, 0) = (9, 3)$. Certified on both: the first circle at $(9,3)$ reads $81 + 9 - 72 - 18 = 0$; the second, $81 + 9 - 234 - 18 + 162 = 0$. At an external touch the radical axis IS the common tangent at the touch point — here $x = 9$, the perpendicular to the horizontal line of centres.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Illustration 3 (pinned E5) — the intersecting band, entered honestly',
      text: 'The circle $x^2 + y^2 + 2x - 6y + 5 = 0$ has centre $(-1,3)$ and $r^2 = 1 + 9 - 5 = 5$, so $r = \\sqrt{5} \\approx 2.2361$. Against the workhorse: $d = \\sqrt{9 + 16} = 5$, and the band reads $|5 - \\sqrt{5}| \\approx 2.7639 < 5 < 7.2361$ — INTERSECTING. The radical axis: $S - S_5 = -6x + 8y - 25 = 0$. The equal-power witness $(3, 43/8)$: power to $C$ is $9 + 1849/64 - 12 + 86/8 - 20 = 1065/64$; to the partner, $9 + 1849/64 + 6 - 258/8 + 5 = 1065/64$. Equal — and the band entry, not a guess, is what licensed the chord reading.',
    },
    {
      kind: 'para',
      text: 'One last zoom closes the touch cases honestly. At the external touch $C$–$C_4$ the radical axis is $x = 7$ (subtract: $(−4x + 2y − 20) − (−20x + 2y + 92) = 16x − 112 = 0$), and $x = 7$ is EXACTLY the common tangent at the touch point $(7,-1)$ — the vertical line through it, perpendicular to the horizontal line of centres. At the internal touch $C$–$C_5$ the axis reads $x = -3$ by the same stroke, and it is the single common tangent at $(-3,-1)$. The figure below magnifies the touch: two circles kissing, one line doing triple duty — radical axis, common tangent, and the boundary between the five fates.',
    },
    {
      kind: 'figure',
      svg: cg404F6(
        'Zoom at the touch point (7,−1) of the external-touch pair C and C₄: the radical axis x = 7 doing triple duty as radical axis, common tangent, and fate boundary',
        'A zoomed coordinate frame around the touch point (7,−1): the green circle C centred (2,−1) radius 5 and the amber circle C₄ centred (10,−1) radius 3 kissing at the ringed point (7,−1), the vertical orange line x = 7 tangent to both at the touch, and the horizontal dashed line of centres running through both centres and the touch. The base panel records d = 8 = 5 + 3 and the triple duty of x = 7.',
      ),
      caption: 'The touch zoom: at an external touch the radical axis x = 7, the common tangent at (7, −1), and the case boundary are ONE line — the algebra of the subtraction and the geometry of the kiss agreeing without translation.',
    },
    {
      kind: 'para',
      text: 'The chapter now stands four lessons tall. One circle gave its forms (4.1); a point and a line were priced against it (4.2); the tangent, the normal and the contact machinery followed (4.3); and this lesson taught two circles to talk — by subtraction, the cheapest operation in algebra, which cancelled the quadratics and left a line that knows where every equal-power point lives. One question is left hanging, and it is the deepest: when do two circle-families stand in a PERMANENT right-angle relationship, and what systems of circles share one radical axis forever? Lesson 4.5 answers both — orthogonality gets its coefficient test, and the coaxal systems get their limiting points.',
    },
    {
      kind: 'equation',
      latex: 'S + \lambda (C_2 - C) = 0 \;\; \text{— every circle through the two intersection points, and more: the whole pencil the pair owns} \tag{4.40}',
      note: 'The pencil preview that hands off to lesson 4.5 — equation (4.40): the family generated by C and C₂ contains every circle through their two crossings — the algebraic seed of the coaxal systems, where one shared radical axis binds infinitely many circles.',
    },

    /* -------------------------------------------------------------- */
    /* 9. THE SELF-CHECK QUIZ                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The radical axis of the workhorse circle x² + y² − 4x + 2y − 20 = 0 and the circle x² + y² − 12x − 14y + 76 = 0 is',
          options: ['2x + 2y − 11 = 0', 'x + y = 8', '8x + 16y − 96 = 0, i.e. x + 2y − 12 = 0', 'x − 2y = 0', '6x + 6y − 33 = 0'],
          answer: 4,
          explain: 'Subtract the left-hand sides: (−4x + 2y − 20) − (−12x − 14y + 76) = 8x + 16y − 96 = 0, which standardises to x + 2y − 12 = 0 — witness W1, engine-pinned. Option 1 is the C–C₆ radical axis 2x + 2y − 11 = 0: it belongs to the intersecting partner with centre (5, 2), not to C₂ at (6, 7). Option 2 is the C–C₃ axis x + y = 8: subtracting C₃ = x² + y² − 8x − 2y + 12 would be needed for it, and its witness crossing with the true axis is the radical centre (4, 4), not an axis swap. Option 3 stops one step short: 8x + 16y − 96 = 0 IS the subtraction output, but the option truncates before the honest standard form — the equations are the same line, so the option is half-right and the quiz demands the standardised line. Option 4 manufactures a sign slip: x − 2y = 0 has normal (1, −2), which is NOT parallel to the centres direction (4, 8) = 4(1, 2) — it fails the perpendicularity law (4.33) outright.',
        },
        {
          q: 'The pair C (centre (2, −1), r = 5) and C₄ (centre (10, −1), r = 3) admits how many common tangents, and which line is their radical axis?',
          options: ['4 tangents; x = 7', '2 tangents; y = −1', '1 tangent; x = 7', '3 tangents; x = 7', '3 tangents; y = −1'],
          answer: 3,
          explain: 'The centre distance is d = |10 − 2| = 8 = 5 + 3 — exactly the external-touch case of the trichotomy (4.34), so the count is THREE: two direct tangents plus the fused tangent at the touch point (7, −1). The radical axis is the subtraction (−4x + 2y − 20) − (−20x + 2y + 92) = 16x − 112 = 0, i.e. x = 7 — the vertical through the touch. Option 1 awards four tangents: that is the DISJOINT count, and it forgets that at d = r₁ + r₂ the two transverse tangents fuse into one at the touch. Option 2 drops to two AND names the wrong line: the intersecting count needs |5 − 3| < d < 8, while y = −1 is the LINE OF CENTRES (both centres sit on it), not a tangent at all. Option 3 gives the internal-touch count, one tangent: that fate belongs to C–C₅ at d = 4 = |9 − 5|, a different pair entirely. Option 5 keeps the right count but names the wrong line: y = −1 is the centres line — the tangent at (7, −1) is perpendicular to it, the vertical x = 7.',
        },
        {
          q: 'The radical centre of the three circles C, C₂ and C₃ (centre (4, 1), r = √5) is',
          options: ['(2, −1)', '(4.4, 3.8)', '(6, 7)', '(4, 4), with power 4 to all three', '(4, 4), with power 21 to all three'],
          answer: 3,
          explain: 'The axis of C and C₂ is x + 2y − 12 = 0 (W1); the axis of C and C₃ is (−4x + 2y − 20) − (−8x − 2y + 12) = 4x + 4y − 32 = 0, i.e. x + y = 8. Solving the pair gives (4, 4) — witness W2 — and the power there is 16 + 16 − 16 + 8 − 20 = 4 to C, 16 + 16 − 48 − 56 + 76 = 4 to C₂, 16 + 16 − 32 − 8 + 12 = 4 to C₃: power 4 to all three, the transitiveness certified numerically. Option 1 is the centre of C itself: the radical centre is a point of equal POWER, not a centre of any circle. Option 2 is the perpendicular foot (4.4, 3.8) — it lies ON one axis but not on the other (4.4 + 3.8 = 8.2 ≠ 8), so it is not even a candidate. Option 3 is the centre of C₂: same confusion as option 1, one circle further. Option 5 plants the right point with the wrong power: 21 is the pinned power of the E3 trio at (3, 4) — the equal-radius census r = 2 — not of this trio at (4, 4).',
        },
        {
          q: 'For the disjoint pair C and C₂ (d = 4√5), the length of a transverse common tangent is',
          options: ['√19', '4', '8', '4√5', '2√19'],
          answer: 1,
          explain: 'The transverse right triangle has hypotenuse d² = 80 and one leg r₁ + r₂ = 8, so the tangent length is √(80 − 64) = √16 = 4 — the pinned W1 census. Option 1 quotes √19 without squaring: 19 is half of 76, the direct-tangent difference d² − (r₁ − r₂)² = 80 − 4, and even that belongs to the DIRECT family, not the transverse. Option 3 quotes the sum r₁ + r₂ = 8: that is the LEG of the triangle, the piece that cancels against the hypotenuse — the tangent length is what remains under the root. Option 4 is the centre distance d = 4√5 ≈ 8.9443: the hypotenuse is never the tangent segment, which must be shorter than it. Option 5 is the DIRECT length √76 = 2√19 ≈ 8.7178 — the correct answer to the wrong question: it uses the radius GAP r₁ − r₂ = 2 where the transverse triangle uses the SUM.',
        },
        {
          q: 'Two circles of EQUAL radius r are non-concentric. Their radical axis',
          options: ['bisects the line of centres', 'passes through the centre of the larger circle', 'coincides with the line of centres', 'does not exist, since equal powers force equal circles', 'is tangent to both circles at one shared point'],
          answer: 0,
          explain: 'Equal power reads PC² − r² = PC₂² − r², and the equal radii cancel: PC² = PC₂² — the locus is the perpendicular bisector of the centres segment, which meets the line of centres at its MIDPOINT (4.39). The pinned pair x² + y² = 25 and x² + y² − 8x − 6y = 0 (both r = 5) shows it: the axis 8x + 6y − 25 = 0 sits at distance 2.5 = CM from BOTH centres, half the centre distance 5. Option 2 invents a larger circle — equal radii leave no larger one, and the axis never passes through either centre (a centre has power −r² to its own circle and a different value to the other unless the circles coincide). Option 3 confuses the axis with the line of CENTRES: the two are perpendicular, not identical — the axis normal (1, 2)-style runs along the centres direction, the axis itself crosses it. Option 4 overgeneralises the degenerate case: equal powers force equal CIRCLES only when the centres also coincide; non-concentric equal-radius pairs own a perfectly real bisecting axis. Option 5 describes a touch — but equal-radius non-concentric circles either miss or intersect in two points; a shared tangent point would force d = 0 or d = 2r, and d = 2r is an external touch of UNEQUAL-fate geometry the trichotomy assigns three tangents, not a bisecting axis.',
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
              q: 'Write the radical axis of the pair x² + y² − 9 = 0 and x² + y² − 16y + 55 = 0, and give the power of each centre to the other circle.',
              solution: [
                'The second circle: centre (0, 8), r² = 64 − 55 = 9, r = 3 — concentric-lead read first: centres (0, 0) and (0, 8) are both on the y-axis, so the pair is non-concentric and the axis exists.',
                'Subtract: (x² + y² − 9) − (x² + y² − 16y + 55) = 16y − 64 = 0, i.e. y = 4 — a horizontal line, as the perpendicularity law demands for a vertical line of centres.',
                'Check the midpoint read: equal radii 3 and 3, so the axis must bisect the segment from (0, 0) to (0, 8) — the midpoint (0, 4) lies on y = 4 ✓.',
                'Power at the midpoint (0, 4): to circle one, 16 − 9 = 7; to circle two, 16 − 64 + 55 = 7 — equal POSITIVE power 7, the witness on the axis.',
                'Power of each centre to the other circle: (0, 0) to circle two reads 0 + 0 + 55 = 55 (the origin sits outside the partner, which spans y from 5 to 11); (0, 8) to circle one reads 64 − 9 = 55 — equal positives 55, the symmetry the equal-radii pair owes. The fate: d = 8 > 3 + 3 = 6, disjoint — the axis y = 4 belongs to no chord, yet stands as real as ever.',
              ],
              answer: 'The radical axis is y = 4 (the midpoint read for equal radii); the witness (0, 4) carries equal positive power 7 to both; the centres carry equal power 55 to each other’s circles — and the pair is disjoint at d = 8 > 6.',
            },
            {
              q: 'Two circles of radii 4 and 2 have their centres 7 apart. How many common tangents do they own, and what are the two tangent lengths?',
              solution: [
                'Compare: r₁ + r₂ = 6 and |r₁ − r₂| = 2; the distance 7 satisfies 7 > 6 — the pair is DISJOINT.',
                'Disjoint pairs own FOUR common tangents: two direct and two transverse.',
                'Transverse length: √(d² − (r₁ + r₂)²) = √(49 − 36) = √13 ≈ 3.6056.',
                'Direct length: √(d² − (r₁ − r₂)²) = √(49 − 4) = √45 = 3√5 ≈ 6.7082.',
                'Both lengths clear their triangles: 3.6056² + 6² = 49 ✓ and 6.7082² + 2² = 49 ✓ — the Pythagorean census closes.',
              ],
              answer: 'Four common tangents; transverse √13 ≈ 3.6056, direct 3√5 ≈ 6.7082.',
            },
            {
              q: 'Find the radical axis of x² + y² = 16 and x² + y² − 10x + 9 = 0, and give one point on it with equal positive power to both.',
              solution: [
                'The second circle: centre (5, 0), r² = 25 − 9 = 16, r = 4 — equal radii, centres (0, 0) and (5, 0).',
                'Subtract: (x² + y² − 16) − (x² + y² − 10x + 9) = 10x − 25 = 0, i.e. x = 2.5.',
                'Equal radii plant the axis at the midpoint of the centres: 2.5 = 5/2 ✓ — the (4.39) read confirmed.',
                'Pick (2.5, 3): power to circle one is 6.25 + 9 − 16 = −0.75 — negative; slide to (2.5, 4.5): 6.25 + 20.25 − 16 = 10.5 > 0.',
                'Power to circle two at (2.5, 4.5): 6.25 + 20.25 − 25 + 9 = 10.5 — equal POSITIVE power 10.5 to both ✓.',
              ],
              answer: 'The radical axis is x = 2.5 (the midpoint read for equal radii); the point (2.5, 4.5) carries equal positive power 10.5 to both circles.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The pair x² + y² − 8x − 6y = 0 (centre (4, 3), r = 5) and x² + y² − 26x − 6y + 162 = 0 (centre (13, 3), r = 4): find the radical axis and the touch point, and name the fate.',
              solution: [
                'Centre distance: d = |13 − 4| = 9, with r₁ = 5 and r₂ = 4: d = 9 = 5 + 4 — the EXTERNAL-touch case of the trichotomy (4.34).',
                'Subtract the equations: (−8x − 6y) − (−26x − 6y + 162) = 18x − 162 = 0, i.e. x = 9 — the radical axis.',
                'The touch point divides the segment (4, 3) → (13, 3) internally in the ratio 5 : 4: (4, 3) + (5/9)(9, 0) = (9, 3).',
                'Certify on both circles: the first reads 81 + 9 − 72 − 18 = 0 ✓; the second reads 81 + 9 − 234 − 18 + 162 = 0 ✓.',
                'At an external touch the radical axis IS the common tangent at the touch point — here x = 9, perpendicular to the horizontal line of centres — so the tangent census is three: two direct plus the fused one.',
              ],
              answer: 'Radical axis x = 9; touch point (9, 3) certified on both circles; the fate is external touch (three common tangents, one fused at the touch).',
            },
            {
              q: 'Show that the workhorse C: x² + y² − 4x + 2y − 20 = 0 and the partner x² + y² + 2x − 6y + 5 = 0 intersect, and compute their radical axis and the pinned equal-power witness on it.',
              solution: [
                'The workhorse: centre (2, −1), r = 5. The partner: centre (−1, 3), r² = 1 + 9 − 5 = 5, r = √5 ≈ 2.2361.',
                'Centre distance: d = √(9 + 16) = 5; the band reads |5 − √5| ≈ 2.7639 < 5 < 5 + √5 ≈ 7.2361 — INTERSECTING (pinned E5).',
                'Subtract: (−4x + 2y − 20) − (2x − 6y + 5) = −6x + 8y − 25 = 0 — the radical axis, here also the common chord.',
                'The pinned witness (3, 43/8) sits on the axis: −6(3) + 8(43/8) − 25 = −18 + 43 − 25 = 0 ✓.',
                'Powers: to C, 9 + 1849/64 − 12 + 86/8 − 20 = 1065/64 ≈ 16.6406; to the partner, 9 + 1849/64 + 6 − 258/8 + 5 = 1065/64 — equal power to both, the witness certified (pinned E5).',
              ],
              answer: 'The band entry |5 − √5| < 5 < 5 + √5 licenses INTERSECTING; the radical axis is −6x + 8y − 25 = 0; the pinned equal-power witness (3, 43/8) carries 1065/64 to the workhorse C and to the partner alike.',
            },
            {
              q: 'A disjoint pair has centre distance d = 13 and radii 3 and 6. Compute both common-tangent lengths and the position of the two homothety centres along the line of centres.',
              solution: [
                'Sum and gap: r₁ + r₂ = 9, |r₁ − r₂| = 3; d = 13 > 9 — disjoint, four tangents.',
                'Transverse: √(169 − 81) = √88 = 2√22 ≈ 9.3808.',
                'Direct: √(169 − 9) = √160 = 4√10 ≈ 12.6491.',
                'External homothety centre: divides externally in the ratio 3 : 6 = 1 : 2, so it sits at distance d·r₁/(r₁ − r₂) = 13·3/3 = 13 from the smaller-radius centre, on the far side — 13 units out.',
                'Internal homothety centre: divides internally 3 : 6, sitting d·r₁/(r₁ + r₂) = 13·3/9 = 13/3 ≈ 4.3333 from the radius-3 centre — between the circles.',
              ],
              answer: 'Transverse 2√22 ≈ 9.3808; direct 4√10 ≈ 12.6491; the external homothety centre 13 units from the radius-3 centre (external 1 : 2 division), the internal one 13/3 ≈ 4.3333 units in.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The trio A: x² + y² − 9 = 0, B: x² + y² − 12x + 15 = 0, C: x² + y² − 12y + 27 = 0. Find their radical centre and the circle centred there that cuts all three orthogonally.',
              figures: [
                {
                  svg: cg404QF1(
                    'Solution diagram: the trio x² + y² − 9 = 0, x² + y² − 12x + 15 = 0, x² + y² − 12y + 27 = 0 with radical axes x = 2 and y = 3 meeting at (2, 3), and the orthogonal circle x² + y² − 4x − 6y + 9 = 0',
                    'A coordinate frame with the green circle A centred (0,0) radius 3, the amber circle B centred (6,0) radius √21 ≈ 4.5826 and the violet circle C centred (0,6) radius 3. The orange radical axes x = 2 and y = 3 cross at the ringed radical centre (2,3). The red orthogonal circle centred (2,3) with radius 2 cuts all three, with the base panel recording the orthogonality census 0 = −9 + 9, 24 = 15 + 9, 36 = 27 + 9.',
                  ),
                  caption: 'The QF1 trio drawn whole: three circles, two radical axes crossing at (2, 3), and the orthogonal circle of radius 2 cutting all three hosts — the census 0 = −9 + 9, 24 = 15 + 9, 36 = 27 + 9 via 2g₁g₂ + 2f₁f₂ = c₁ + c₂.',
                },
              ],
              solution: [
                'Axis of A and B: (−9) − (−12x + 15) = 12x − 24 = 0, i.e. x = 2.',
                'Axis of A and C: (−9) − (−12y + 27) = 12y − 36 = 0, i.e. y = 3.',
                'Radical centre: (2, 3). Power to A: 4 + 9 − 9 = 4; to B: 4 + 9 − 24 + 15 = 4; to C: 4 + 9 − 36 + 27 = 4 — power 4 to all three (the transitiveness read).',
                'The orthogonal circle centred (2, 3) with radius ρ must satisfy ρ² = power = 4: ρ = 2, giving x² + y² − 4x − 6y + 9 = 0.',
                'Orthogonality census via 2g₁g₂ + 2f₁f₂ = c₁ + c₂: against A, 0 + 0 = −9 + 9 = 0 ✓; against B, 2(−6)(−2) + 0 = 24 = 15 + 9 ✓; against C, 0 + 2(−6)(−3) = 36 = 27 + 9 ✓ — three for three.',
              ],
              answer: 'Radical centre (2, 3) with power 4 to all three; the orthogonal circle x² + y² − 4x − 6y + 9 = 0 of radius 2, certified by the census 0 = −9 + 9, 24 = 15 + 9, 36 = 27 + 9.',
            },
            {
              q: 'The circles x² + y² − 9 = 0 and x² + y² − 6x + 8y − 24 = 0 never meet. Prove it, write their radical axis, and exhibit the pinned point of equal NEGATIVE power on it.',
              solution: [
                'The second circle: centre (3, −4), r² = 9 + 16 − 24 = 1, r = 1.',
                'Centre distance: d = √(9 + 16) = 5 > 3 + 1 = 4 — disjoint, so no meeting point exists (pinned E1).',
                'Subtract: (−9) − (−6x + 8y − 24) = 6x − 8y + 15 = 0 — the radical axis, a real line for a pair that never touches.',
                'The pinned witness (−0.5, 1.5) sits on it: 6(−0.5) − 8(1.5) + 15 = −3 − 12 + 15 = 0 ✓.',
                'Powers there: to the first, 0.25 + 2.25 − 9 = −6.5; to the second, 0.25 + 2.25 + 3 + 12 − 24 = −6.5 — equal NEGATIVE power −6.5: the witness stands inside BOTH circles, on an axis that belongs to no visible chord.',
              ],
              answer: 'd = 5 > 4 proves the pair disjoint; the radical axis is 6x − 8y + 15 = 0; the witness (−0.5, 1.5) carries equal negative power −6.5 to both — the axis is real whether or not the circles meet.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The equal-radii pair x² + y² = 25 and x² + y² − 8x − 6y = 0 intersects. Compute the radical axis, the distance CM from each centre, the chord length, and locate the chord’s midpoint.',
              figures: [
                {
                  svg: cg404QF2(
                    'Solution diagram: the equal-radii intersecting pair x² + y² = 25 and x² + y² − 8x − 6y = 0 with radical axis 8x + 6y − 25 = 0, chord 5√3 ≈ 8.6603 and midpoint (2, 1.5)',
                    'A coordinate frame with the green circle x² + y² = 25 centred (0,0) and the amber circle x² + y² − 8x − 6y = 0 centred (4,3), both radius 5, overlapping. The dashed orange radical axis 8x + 6y − 25 = 0 and the bold orange common chord P₁P₂ of length 5√3 ≈ 8.6603 with ringed endpoints; the coinciding perpendicular feet from both centres meet at the ringed midpoint (2, 1.5), CM = 2.5 from either centre. The base panel records chord = 2√(25 − 6.25) and the isosceles read.',
                  ),
                  caption: 'The QF2 pair drawn whole: equal radii plant the chord’s midpoint at the centres’ midpoint (2, 1.5), the perpendicular feet from both centres coincide there, and the chord measures 5√3 ≈ 8.6603 = 2√(25 − 6.25).',
                },
              ],
              solution: [
                'Subtract: (−25) − (−8x − 6y) = 8x + 6y − 25 = 0 — the radical axis, also the common chord’s line.',
                'Equal radii r = 5 force the midpoint read (4.39): the axis crosses the line of centres at the midpoint (2, 1.5), so CM = 2.5 from BOTH centres.',
                'Distance check from the origin: |25|/√(64 + 36) = 25/10 = 2.5 ✓ — the algebra and the midpoint read agree.',
                'Half-chord: √(r² − CM²) = √(25 − 6.25) = √18.75 = 2.5√3, so the chord measures 5√3 ≈ 8.6603.',
                'The perpendicular feet from (0, 0) and (4, 3) onto the axis coincide at (2, 1.5) — the isosceles geometry the equal radii demanded, and the two crossings P₁, P₂ sit 2.5√3 either side of it along the chord.',
              ],
              answer: 'Radical axis 8x + 6y − 25 = 0; CM = 2.5 from each centre; chord 5√3 ≈ 8.6603 with midpoint (2, 1.5) — the perpendicular feet from the two centres coincide there.',
            },
            {
              q: 'The pair x² + y² = 25 and x² + y² − 14x − 8y + 40 = 0 intersects. Write the radical axis and compute the chord length two ways: by the distance census and by solving the substituted quadratic.',
              solution: [
                'The partner: centre (7, 4), r² = 49 + 16 − 40 = 25, r = 5 — equal radii again.',
                'Subtract: (−25) − (−14x − 8y + 40) = 14x + 8y − 65 = 0 — the radical axis (pinned E4).',
                'Distance census: CM from the origin is 65/√(196 + 64) = 65/√260 = √65/2 ≈ 4.0311 (the midpoint read agrees: the axis crosses the centres line at (3.5, 2), distance √(12.25 + 4) = √16.25 ≈ 4.0311 ✓).',
                'Chord by the census: 2√(25 − 65/4) = 2√(35/4) = √35 ≈ 5.9161.',
                'Chord by algebra: substituting y = (65 − 14x)/8 into x² + y² = 25 gives 260x² − 1820x + 2625 = 0, i.e. 52x² − 364x + 525 = 0, with roots x = (91 ± 4√91)/26 ≈ 4.968 and 2.036; the crossings sit at (4.968, −0.569) and (2.036, 4.563), and their distance is √(2.932² + 5.132²) ≈ 5.91 — the two roads land on √35 ≈ 5.9161 together.',
              ],
              answer: 'Radical axis 14x + 8y − 65 = 0; CM = √65/2 ≈ 4.0311; chord √35 ≈ 5.9161 by the distance census, confirmed by the substituted quadratic’s crossing pair.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Find the circle of SMALLEST radius that cuts both the workhorse C (centre (2, −1), r = 5) and C₂ (centre (6, 7), r = 3) orthogonally, and certify it against both hosts.',
              figures: [
                {
                  svg: cg404QF3(
                    'Solution diagram: the smallest orthogonal circle centred (4.4, 3.8) on the radical axis x + 2y − 12 = 0, cutting the workhorse C and C₂ orthogonally, r² = 19/5',
                    'A coordinate frame with the green circle C centred (2,−1) radius 5 and the amber circle C₂ centred (6,7) radius 3. The orange radical axis x + 2y − 12 = 0 runs across; the dashed green perpendicular from (2,−1) lands at the ringed foot (4.4, 3.8); the red circle centred there with radius √(19/5) ≈ 1.9494 cuts both hosts. The base panel records d² = 1.6² + 3.2² = 12.8 = 9 + 3.8 = r₂² + r² for the C₂ check.',
                  ),
                  caption: 'The QF3 minimizer drawn whole: the smallest orthogonal circle lives at the foot of the perpendicular from (2, −1) onto x + 2y − 12 = 0 — centre (4.4, 3.8), r² = 19/5 — with both orthogonality certificates shown.',
                },
              ],
              solution: [
                'An orthogonal circle centred (h, k) must satisfy ρ² = power of (h, k) to each host — and its centre must lie on the radical axis x + 2y − 12 = 0, the locus where the two powers are EQUAL.',
                'Minimising ρ² means minimising the power along the axis: the power to C reads (h − 2)² + (k + 1)² − 25, a parabola in the axis parameter — minimised where the derivative vanishes, i.e. where (h, k) is the FOOT of the perpendicular from (2, −1).',
                'The foot: distance (2 + 2(−1) − 12)/√5 = −12/√5, foot = (2, −1) + (12/5)(1, 2) = (22/5, 19/5) = (4.4, 3.8) (pinned).',
                'Radius: ρ² = (4.4 − 2)² + (3.8 + 1)² − 25 = 5.76 + 23.04 − 25 = 3.8 = 19/5, ρ = √(19/5) ≈ 1.9494.',
                'In general form the minimiser is x² + y² − (44/5)x − (38/5)y + 30 = 0 — check r² = (22/5)² + (19/5)² − 30 = 484/25 + 361/25 − 30 = 33.8 − 30 = 3.8 = 19/5 ✓. Certify against C₂: d² from (4.4, 3.8) to (6, 7) is 1.6² + 3.2² = 12.8, and r₂² + ρ² = 9 + 3.8 = 12.8 ✓ — orthogonal to C₂ as well; against C the census ran in step 4.',
              ],
              answer: 'The minimiser is the circle centred (22/5, 19/5) = (4.4, 3.8) — the foot of the perpendicular from (2, −1) onto x + 2y − 12 = 0 — with ρ² = 19/5, ρ ≈ 1.9494; orthogonal to C (ρ² = power 3.8) and to C₂ (12.8 = 9 + 3.8).',
            },
          ],
        },
      ],
    },
  ],
}
