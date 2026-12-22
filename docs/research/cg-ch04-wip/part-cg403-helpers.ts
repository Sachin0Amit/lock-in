/* SEAT 4.3 STAGE A — cg403 helpers + figure builders (RUN 157 whole-chapter
 * swarm; helpers first, body second, per the staging law). Pure SVG code —
 * the body file part-cg403-body.ts carries the Lesson object and references
 * these builders by name; the orchestrator stitches the pair into ch-04.ts.
 *
 * Palette cg403C = the slate family of the cg301/cg302/cg303 precedent
 * (dark-mode safe: every hue reads on both light and dark plates). Every
 * builder takes (ariaLabel, description) and returns a full <svg> string
 * with viewBox, role="img", aria-label and embedded <title>/<desc>. Every
 * output string is caret-free (Unicode superscripts ² ₁ and signs − ± ⊥
 * √ ° only) and dollar-free; labels are ≥ 10.5 units; halo text never
 * carries its own colour as the stroke (white stroke, coloured fill). */

const cg403C = {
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
const cg403Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg403Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg403C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg403Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg403Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg403C.ink, anchor = 'middle', weight = '700',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg403Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg403C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg403Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg403C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg403Dot = (x: number, y: number, color = cg403C.ink, r = 4.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg403Ring = (x: number, y: number, color: string, r = 8): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="none" stroke="${color}" stroke-width="2.2"/>`

const cg403Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg403Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg403Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg403C.amber, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg403Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg403Head(x2, y2, ux, uy, color)
}

/* right-angle mark at corner (cx, cy) between directions (ax, ay) and (bx, by) */
const cg403RightAngle = (
  cx: number, cy: number, ax: number, ay: number, bx: number, by: number,
  color = cg403C.red, s = 12,
): string => {
  const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1
  const ux = ax / la, uy = ay / la, vx = bx / lb, vy = by / lb
  const x1 = cx + s * ux, y1 = cy + s * uy
  const x2 = cx + s * (ux + vx), y2 = cy + s * (uy + vy)
  const x3 = cx + s * vx, y3 = cy + s * vy
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2"/>`
}

const cg403Badge = (x: number, y: number, label: string, color = cg403C.amber): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg403C.white}" stroke="${color}" stroke-width="2"/>` +
  cg403Txt(x, y + 4, label, 10.5, cg403C.ink, 'middle', '700')

const cg403Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const X43 = (OX: number, u: number, x: number): number => OX + x * u
const Y43 = (OY: number, u: number, y: number): number => OY - y * u

/* axes with unit ticks + arrowheads; tick labels clipped to the canvas */
const cg403Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg403Line(40, OY, W - 40, OY, cg403C.sec, 2.4))
  p.push(cg403Head(W - 36, OY, 1, 0, cg403C.sec))
  p.push(cg403Line(OX, H - 40, OX, 40, cg403C.sec, 2.4))
  p.push(cg403Head(OX, 36, 0, -1, cg403C.sec))
  p.push(cg403Txt(W - 34, OY + 5, 'X', 12.5, cg403C.mid, 'start', '700'))
  p.push(cg403Txt(46, OY + 20, 'X′', 12.5, cg403C.mid, 'start', '700'))
  p.push(cg403Txt(OX + 10, 44, 'Y', 12.5, cg403C.mid, 'start', '700'))
  p.push(cg403Txt(OX + 10, H - 36, 'Y′', 12.5, cg403C.mid, 'start', '700'))
  p.push(cg403Dot(OX, OY, cg403C.mid, 4))
  p.push(cg403Txt(OX - 10, OY + 18, 'O', 12.5, cg403C.mid, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 56 || X > W - 48) continue
    p.push(cg403Line(X, OY - 5, X, OY + 5, cg403C.light, 1.5))
    p.push(cg403Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg403C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 48) continue
    p.push(cg403Line(OX - 5, Y, OX + 5, Y, cg403C.light, 1.5))
    p.push(cg403Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg403C.sec, 'end'))
  }
}

/* BODY F1 — W1: the tangent 3x + 4y = 25 and the normal 4x − 3y = 0 at
 * (3, 4) on x² + y² = 25; the right-angle mark where radius meets tangent.
 * u = 40, origin (380, 260). */
const cg403F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 40
  p.push(cg403Txt(380, 20, 'TANGENT AND NORMAL AT (3, 4) ON x² + y² = 25', 13, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 520, -6, 6, -5, 6)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${5 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  p.push(cg403Halo(592, 250, 'x² + y² = 25', 11.5, cg403C.blue, 'start', '700'))
  // the normal = the radius produced: the full line 4x − 3y = 0 through O and (3, 4)
  p.push(cg403Line(X43(OX, u, -3.1), Y43(OY, u, -4.133), X43(OX, u, 3.75), Y43(OY, u, 5), cg403C.violet, 2.6))
  p.push(cg403Halo(262, 440, 'normal 4x − 3y = 0 (the radius produced)', 11, cg403C.violet, 'end', '700'))
  // the tangent 3x + 4y = 25 through (3, 4), slope −3/4
  p.push(cg403Line(X43(OX, u, 1.2), Y43(OY, u, (25 - 3 * 1.2) / 4), X43(OX, u, 7.8), Y43(OY, u, (25 - 3 * 7.8) / 4), cg403C.green, 3))
  p.push(cg403Halo(724, 296, 'tangent 3x + 4y = 25', 11.5, cg403C.green, 'end', '700'))
  // radius O(3, 4), the contact point
  p.push(cg403Dot(X43(OX, u, 3), Y43(OY, u, 4), cg403C.violet, 6))
  p.push(cg403Halo(510, 88, '(3, 4)', 12, cg403C.violet, 'start', '700'))
  p.push(cg403Halo(448, 172, 'r = 5', 11, cg403C.amber, 'start', '700'))
  p.push(cg403RightAngle(X43(OX, u, 3), Y43(OY, u, 4), -3, -4, 4, -3, cg403C.red, 13))
  p.push(cg403Halo(560, 118, 'right angle at the contact', 11, cg403C.red, 'start', '700'))
  p.push(cg403Badge(70, 84, 'W1'))
  p.push(cg403Rect(120, 468, 520, 34, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 490, 'radius direction (3, 4) ⊥ tangent direction (4, −3): 12 − 12 = 0', 12, cg403C.ink, 'middle', '700'))
  return cg403Svg(760, 520, title, desc, p)
}

/* BODY F2 — W2: the slope-m = 3/4 family on x² + y² = 25 — the two tangents
 * 3x − 4y ± 25 = 0 with contacts (−3, 4) and (3, −4), the diameter through
 * the contacts (slope −4/3), and the mid-family secant 3x − 4y = 0.
 * u = 30, origin (380, 260). */
const cg403F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 30
  p.push(cg403Txt(380, 20, 'THE SLOPE-FAMILY SWEEP AT m = 3/4 ON x² + y² = 25', 13, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 520, -7, 7, -7, 7)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${5 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  // mid-family member 3x − 4y = 0 through the origin: a secant of the sweep
  p.push(cg403Line(X43(OX, u, -6.9), Y43(OY, u, -5.175), X43(OX, u, 6.9), Y43(OY, u, 5.175), cg403C.sec, 2, '3 4'))
  p.push(cg403Halo(594, 100, '3x − 4y = 0 (a secant of the family)', 10.5, cg403C.sec, 'start', '700'))
  // the diameter through the two contacts: y = −(4/3)x
  p.push(cg403Line(X43(OX, u, -4.5), Y43(OY, u, 6), X43(OX, u, 4.5), Y43(OY, u, -6), cg403C.amber, 2.4, '5 5'))
  p.push(cg403Halo(238, 74, 'contacts lie on y = −(4/3)x', 11, cg403C.amber, 'end', '700'))
  // tangent 3x − 4y + 25 = 0, contact (−3, 4)
  p.push(cg403Line(X43(OX, u, -7.3), Y43(OY, u, 0.775), X43(OX, u, 1.267), Y43(OY, u, 7.2), cg403C.green, 3))
  p.push(cg403Halo(424, 38, '3x − 4y + 25 = 0', 11.5, cg403C.green, 'start', '700'))
  // tangent 3x − 4y − 25 = 0, contact (3, −4)
  p.push(cg403Line(X43(OX, u, -1.267), Y43(OY, u, -7.2), X43(OX, u, 7.3), Y43(OY, u, -0.775), cg403C.green, 3))
  p.push(cg403Halo(605, 277, '3x − 4y − 25 = 0', 11.5, cg403C.green, 'start', '700'))
  p.push(cg403Dot(X43(OX, u, -3), Y43(OY, u, 4), cg403C.violet, 6))
  p.push(cg403Halo(276, 132, '(−3, 4)', 11.5, cg403C.violet, 'end', '700'))
  p.push(cg403Dot(X43(OX, u, 3), Y43(OY, u, -4), cg403C.violet, 6))
  p.push(cg403Halo(484, 394, '(3, −4)', 11.5, cg403C.violet, 'start', '700'))
  p.push(cg403Badge(70, 84, 'W2'))
  p.push(cg403Rect(110, 470, 540, 34, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 492, 'touch condition: c₀² = 625/16 = 25 · (1 + 9/16) — the family has exactly two tangents', 12, cg403C.ink, 'middle', '700'))
  return cg403Svg(760, 520, title, desc, p)
}

/* BODY F3 — W3: the pair of tangents from P(7, 1) to x² + y² = 9, the two
 * contacts, the dashed PC, and the angle arc θ ≈ 50.21° at P.
 * u = 30, origin (310, 270). */
const cg403F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 310, OY = 270, u = 30
  p.push(cg403Txt(380, 20, 'TWO TANGENTS FROM (7, 1) TO x² + y² = 9, AND THE ANGLE BETWEEN THEM', 12.5, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 500, -2, 10, -4, 6)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${3 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  // PC dashed
  const Px = X43(OX, u, 7), Py = Y43(OY, u, 1)
  p.push(cg403Line(OX, OY, Px, Py, cg403C.violet, 2.2, '6 5'))
  p.push(cg403Halo(418, 250, 'PC = √50 ≈ 7.0711', 11, cg403C.violet, 'middle', '700'))
  // tangent 1 (slope ≈ 0.6552) through P and contact (1.645, −2.509), extended
  p.push(cg403Line(X43(OX, u, 8.1), Y43(OY, u, 1.7207), X43(OX, u, 0.56), Y43(OY, u, -3.22), cg403C.green, 2.6))
  p.push(cg403Halo(X43(OX, u, 8.1) + 8, Y43(OY, u, 1.7207) + 20, 'tangent, slope (7 + 3√41)/40', 10.5, cg403C.green, 'start', '700'))
  // tangent 2 (slope ≈ −0.3052) through P and contact (0.876, 2.869), extended
  p.push(cg403Line(X43(OX, u, 8.0), Y43(OY, u, 0.6948), X43(OX, u, -0.37), Y43(OY, u, 3.249), cg403C.green, 2.6))
  p.push(cg403Halo(X43(OX, u, -0.37) - 8, Y43(OY, u, 3.249) - 10, 'tangent, slope (7 − 3√41)/40', 10.5, cg403C.green, 'end', '700'))
  // contacts
  p.push(cg403Dot(X43(OX, u, 1.645), Y43(OY, u, -2.509), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 1.645) + 8, Y43(OY, u, -2.509) + 20, '(1.645, −2.509)', 10.5, cg403C.violet, 'start', '700'))
  p.push(cg403Dot(X43(OX, u, 0.876), Y43(OY, u, 2.869), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 0.876) - 10, Y43(OY, u, 2.869) - 8, '(0.876, 2.869)', 10.5, cg403C.violet, 'end', '700'))
  // external point
  p.push(cg403Dot(Px, Py, cg403C.amber, 6))
  p.push(cg403Ring(Px, Py, cg403C.amber, 9))
  p.push(cg403Halo(Px + 12, Py - 6, 'P(7, 1)', 12, cg403C.amber, 'start', '700'))
  // the angle arc θ at P between the two tangent rays
  const a1 = Math.atan2(Y43(OY, u, -2.509) - Py, X43(OX, u, 1.645) - Px)
  const a2 = Math.atan2(Y43(OY, u, 2.869) - Py, X43(OX, u, 0.876) - Px)
  const r = 52
  p.push(`<path d="M ${(Px + r * Math.cos(a1)).toFixed(1)} ${(Py + r * Math.sin(a1)).toFixed(1)} A ${r} ${r} 0 0 1 ${(Px + r * Math.cos(a2)).toFixed(1)} ${(Py + r * Math.sin(a2)).toFixed(1)}" fill="none" stroke="${cg403C.red}" stroke-width="2.2"/>`)
  p.push(cg403Halo(430, 264, 'θ ≈ 50.21°', 11.5, cg403C.red, 'middle', '700'))
  p.push(cg403Badge(70, 84, 'W3'))
  p.push(cg403Rect(100, 440, 560, 44, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 458, 'S₁ = 49 + 1 − 9 = 41; sin(θ/2) = r/PC = 3/√50 → θ/2 ≈ 25.10°, θ ≈ 50.21°', 12, cg403C.ink, 'middle', '700'))
  p.push(cg403Txt(380, 476, 'each tangent from P has length √41 ≈ 6.4031 — the equal-tangents fact', 11, cg403C.mid, 'middle'))
  return cg403Svg(760, 500, title, desc, p)
}

/* BODY F4 — W4: the chord of contact 7x + y = 9 from P(7, 1) to x² + y² = 9;
 * the two contacts, the dashed perpendicular from O, distance 9/√50 ≈ 1.2728.
 * u = 30, origin (310, 270). */
const cg403F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 310, OY = 270, u = 30
  p.push(cg403Txt(380, 20, 'THE CHORD OF CONTACT 7x + y = 9 FROM (7, 1)', 13, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 500, -2, 10, -4, 6)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${3 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  // faint tangents from P to the two contacts
  p.push(cg403Line(X43(OX, u, 8.1), Y43(OY, u, 1.7207), X43(OX, u, 0.56), Y43(OY, u, -3.22), cg403C.green, 2, '6 5'))
  p.push(cg403Line(X43(OX, u, 8.0), Y43(OY, u, 0.6948), X43(OX, u, -0.37), Y43(OY, u, 3.249), cg403C.green, 2, '6 5'))
  p.push(cg403Halo(X43(OX, u, 8.1) + 8, Y43(OY, u, 1.7207) + 20, 'the two tangents (faint)', 10.5, cg403C.green, 'start', '700'))
  // the chord of contact 7x + y = 9, extended
  p.push(cg403Line(X43(OX, u, 0.64), Y43(OY, u, 4.52), X43(OX, u, 1.9), Y43(OY, u, -4.3), cg403C.amber, 3))
  p.push(cg403Halo(X43(OX, u, 1.9) + 8, Y43(OY, u, -4.3) + 4, '7x + y = 9', 11.5, cg403C.amber, 'start', '700'))
  // contacts
  p.push(cg403Dot(X43(OX, u, 0.876), Y43(OY, u, 2.869), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 0.876) - 10, Y43(OY, u, 2.869) - 8, '(0.876, 2.869)', 10.5, cg403C.violet, 'end', '700'))
  p.push(cg403Dot(X43(OX, u, 1.645), Y43(OY, u, -2.509), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 1.645) + 8, Y43(OY, u, -2.509) + 20, '(1.645, −2.509)', 10.5, cg403C.violet, 'start', '700'))
  // dashed perpendicular from O to the chord, foot (1.26, 0.18)
  p.push(cg403Line(OX, OY, X43(OX, u, 1.26), Y43(OY, u, 0.18), cg403C.violet, 2.2, '5 4'))
  p.push(cg403Dot(X43(OX, u, 1.26), Y43(OY, u, 0.18), cg403C.violet, 4))
  p.push(cg403RightAngle(X43(OX, u, 1.26), Y43(OY, u, 0.18), -1.26, -0.18, 1, -7, cg403C.red, 10))
  p.push(cg403Halo(X43(OX, u, 1.26) + 10, Y43(OY, u, 0.18) + 24, 'd = 9/√50 ≈ 1.2728 < 3', 11, cg403C.violet, 'start', '700'))
  // external point
  const Px = X43(OX, u, 7), Py = Y43(OY, u, 1)
  p.push(cg403Dot(Px, Py, cg403C.amber, 6))
  p.push(cg403Ring(Px, Py, cg403C.amber, 9))
  p.push(cg403Halo(Px + 12, Py - 6, 'P(7, 1)', 12, cg403C.amber, 'start', '700'))
  p.push(cg403Badge(70, 84, 'W4'))
  p.push(cg403Rect(90, 440, 580, 44, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 458, 'the chord of contact is T = 0: 7x + y = 9, at distance 9/√50 ≈ 1.2728 from O — a true chord', 12, cg403C.ink, 'middle', '700'))
  p.push(cg403Txt(380, 476, 'contact abscissae x = (63 ± 3√41)/50, ordinates y = 9 − 7x — engine-pinned on the circle', 11, cg403C.mid, 'middle'))
  return cg403Svg(760, 500, title, desc, p)
}

/* BODY F5 — W6: the director circle x² + y² = 18 (radius 3√2 ≈ 4.2426) of
 * x² + y² = 9, the witness P(3, 3) on it, and the perpendicular tangents
 * x = 3 and y = 3. u = 38, origin (380, 260). */
const cg403F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 38
  p.push(cg403Txt(380, 20, 'THE DIRECTOR CIRCLE x² + y² = 18 OF x² + y² = 9', 13, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 520, -6, 6, -6, 6)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${(3 * Math.sqrt(2) * u).toFixed(1)}" fill="none" stroke="${cg403C.violet}" stroke-width="2.6" stroke-dasharray="7 5"/>`)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${3 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  p.push(cg403Halo(502, 388, 'x² + y² = 18 (radius 3√2 ≈ 4.2426)', 11, cg403C.violet, 'start', '700'))
  p.push(cg403Halo(380, 356, 'x² + y² = 9', 11.5, cg403C.blue, 'middle', '700'))
  // witness P(3, 3) on the director circle
  const Px = X43(OX, u, 3), Py = Y43(OY, u, 3)
  p.push(cg403Dot(Px, Py, cg403C.amber, 6))
  p.push(cg403Ring(Px, Py, cg403C.amber, 9.5))
  p.push(cg403Halo(Px + 12, Py - 8, 'P(3, 3): 9 + 9 = 18', 11.5, cg403C.amber, 'start', '700'))
  // the two tangents from P: x = 3 (down) and y = 3 (left)
  p.push(cg403Line(Px, Py, X43(OX, u, 3), Y43(OY, u, -0.9), cg403C.green, 2.8))
  p.push(cg403Line(Px, Py, X43(OX, u, -0.9), Y43(OY, u, 3), cg403C.green, 2.8))
  p.push(cg403Halo(Px + 14, Py + 78, 'x = 3', 11, cg403C.green, 'start', '700'))
  p.push(cg403Halo(Px - 92, Py - 10, 'y = 3', 11, cg403C.green, 'end', '700'))
  // contacts and radii
  p.push(cg403Dot(X43(OX, u, 3), OY, cg403C.violet, 5.5))
  p.push(cg403Halo(X43(OX, u, 3) + 12, OY + 16, '(3, 0)', 10.5, cg403C.violet, 'start', '700'))
  p.push(cg403Dot(OX, Py, cg403C.violet, 5.5))
  p.push(cg403Halo(OX, Py - 12, '(0, 3)', 10.5, cg403C.violet, 'middle', '700'))
  p.push(cg403Line(OX, OY, X43(OX, u, 3), OY, cg403C.amber, 2.2))
  p.push(cg403Line(OX, OY, OX, Py, cg403C.amber, 2.2))
  p.push(cg403Halo(440, 248, 'r = 3', 11, cg403C.amber, 'start', '700'))
  p.push(cg403RightAngle(Px, Py, 0, 1, -1, 0, cg403C.red, 12))
  p.push(cg403Badge(70, 84, 'W6'))
  p.push(cg403Rect(100, 470, 560, 34, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 492, 'from any point on the director circle the two tangents meet at 90° — at P(3, 3) they are x = 3 and y = 3', 12, cg403C.ink, 'middle', '700'))
  return cg403Svg(760, 520, title, desc, p)
}

/* BODY F6 — W5: the tangent–normal cross at (5, 3) on the workhorse circle
 * C: x² + y² − 4x + 2y − 20 = 0, centre (2, −1), r = 5; tangent
 * 3x + 4y − 27 = 0, normal 4x − 3y − 11 = 0. u = 30, origin (250, 300). */
const cg403F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 300, u = 30
  p.push(cg403Txt(380, 20, 'THE TANGENT–NORMAL CROSS AT (5, 3) ON THE WORKHORSE C', 12.5, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 520, -4, 10, -6, 7)
  p.push(`<circle cx="${X43(OX, u, 2)}" cy="${Y43(OY, u, -1)}" r="${5 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  p.push(cg403Halo(470, 480, 'C: x² + y² − 4x + 2y − 20 = 0', 11, cg403C.blue, 'start', '700'))
  // centre and the normal through it
  p.push(cg403Dot(X43(OX, u, 2), Y43(OY, u, -1), cg403C.teal, 5.5))
  p.push(cg403Halo(X43(OX, u, 2) - 12, Y43(OY, u, -1) + 22, 'C(2, −1)', 11.5, cg403C.teal, 'end', '700'))
  p.push(cg403Line(X43(OX, u, 2), Y43(OY, u, -1), X43(OX, u, 6.1), Y43(OY, u, 4.4667), cg403C.violet, 3))
  p.push(cg403Halo(X43(OX, u, 6.1) + 8, Y43(OY, u, 4.4667) - 6, 'normal 4x − 3y − 11 = 0 (through the centre)', 11, cg403C.violet, 'start', '700'))
  // the tangent at (5, 3)
  p.push(cg403Line(X43(OX, u, 2.9), Y43(OY, u, (27 - 3 * 2.9) / 4), X43(OX, u, 8.4), Y43(OY, u, (27 - 3 * 8.4) / 4), cg403C.green, 3))
  p.push(cg403Halo(X43(OX, u, 8.4) + 6, Y43(OY, u, 0.45) + 18, 'tangent 3x + 4y − 27 = 0', 11.5, cg403C.green, 'start', '700'))
  // the contact point
  p.push(cg403Dot(X43(OX, u, 5), Y43(OY, u, 3), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 5) + 12, Y43(OY, u, 3) - 8, '(5, 3)', 12, cg403C.violet, 'start', '700'))
  p.push(cg403RightAngle(X43(OX, u, 5), Y43(OY, u, 3), -3, -4, 4, -3, cg403C.red, 12))
  p.push(cg403Halo(X43(OX, u, 5) - 14, Y43(OY, u, 3) - 14, '90°', 11, cg403C.red, 'end', '700'))
  p.push(cg403Badge(70, 84, 'W5'))
  p.push(cg403Rect(110, 470, 540, 34, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 492, 'radius direction (3, 4) ⊥ tangent direction (4, −3): 12 − 12 = 0 — W5 pinned on C', 12, cg403C.ink, 'middle', '700'))
  return cg403Svg(760, 520, title, desc, p)
}

/* SOLUTION QF1 — E3: the 5-12-13 tangent triangle from P(5, 12) to
 * x² + y² = 25: tangent length √144 = 12, OP = 13, r = 5; contacts
 * A(5, 0) and B ≈ (−3.52, 3.55); chord of contact 5x + 12y = 25.
 * u = 24, origin (190, 380). */
const cg403QF1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 190, OY = 380, u = 24
  p.push(cg403Txt(380, 20, 'E3 SOLUTION — THE 5-12-13 TANGENT TRIANGLE FROM (5, 12)', 12.5, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 560, -6, 7, -4, 14)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${5 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  p.push(cg403Halo(318, 268, 'x² + y² = 25', 11, cg403C.blue, 'start', '700'))
  // OP dashed, labelled 13
  p.push(cg403Line(OX, OY, X43(OX, u, 5), Y43(OY, u, 12), cg403C.violet, 2.2, '6 5'))
  p.push(cg403Halo(246, 228, 'OP = 13', 11.5, cg403C.violet, 'end', '700'))
  // vertical tangent x = 5 through P down past A(5, 0)
  p.push(cg403Line(X43(OX, u, 5), Y43(OY, u, 12), X43(OX, u, 5), Y43(OY, u, -2), cg403C.green, 3))
  p.push(cg403Halo(X43(OX, u, 5) + 8, Y43(OY, u, -2) - 6, 'x = 5 (one tangent)', 11, cg403C.green, 'start', '700'))
  p.push(cg403Halo(X43(OX, u, 5) - 10, Y43(OY, u, 6), 'PA = 12', 11.5, cg403C.green, 'end', '700'))
  // second tangent from P to B(−3.5216, 3.5507), extended beyond B
  p.push(cg403Line(X43(OX, u, 5), Y43(OY, u, 12), X43(OX, u, -4.41), Y43(OY, u, 5.66), cg403C.green, 3))
  p.push(cg403Halo(188, 198, 'the second tangent', 11, cg403C.green, 'end', '700'))
  // contacts
  p.push(cg403Dot(X43(OX, u, 5), OY, cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 5) + 10, OY + 18, 'A(5, 0)', 11.5, cg403C.violet, 'start', '700'))
  p.push(cg403Dot(X43(OX, u, -3.5216), Y43(OY, u, 3.5507), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, -3.5216) - 8, Y43(OY, u, 3.5507) - 10, 'B ≈ (−3.52, 3.55)', 10.5, cg403C.violet, 'end', '700'))
  // radii
  p.push(cg403Line(OX, OY, X43(OX, u, 5), OY, cg403C.amber, 2.4))
  p.push(cg403Halo(250, 372, 'r = 5', 11, cg403C.amber, 'middle', '700'))
  p.push(cg403Line(OX, OY, X43(OX, u, -3.5216), Y43(OY, u, 3.5507), cg403C.amber, 2.2, '5 4'))
  p.push(cg403RightAngle(X43(OX, u, 5), OY, -1, 0, 0, -1, cg403C.red, 12))
  // chord of contact 5x + 12y = 25, dashed, through A and B
  p.push(cg403Line(X43(OX, u, -5.4), Y43(OY, u, (25 - 5 * -5.4) / 12), X43(OX, u, 6.2), Y43(OY, u, (25 - 5 * 6.2) / 12), cg403C.amber, 2.4, '6 5'))
  p.push(cg403Halo(344, 404, 'chord of contact 5x + 12y = 25', 11, cg403C.amber, 'start', '700'))
  // external point
  const Px = X43(OX, u, 5), Py = Y43(OY, u, 12)
  p.push(cg403Dot(Px, Py, cg403C.amber, 6))
  p.push(cg403Ring(Px, Py, cg403C.amber, 9.5))
  p.push(cg403Halo(Px + 12, Py - 6, 'P(5, 12)', 12, cg403C.amber, 'start', '700'))
  p.push(cg403Rect(100, 500, 560, 44, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 518, 'S₁ = 25 + 144 − 25 = 144 → each tangent has length √144 = 12', 12, cg403C.ink, 'middle', '700'))
  p.push(cg403Txt(380, 536, 'OP = √169 = 13, r = 5, tangent = 12 — the 5-12-13 triangle, right-angled at A', 11, cg403C.mid, 'middle'))
  return cg403Svg(760, 560, title, desc, p)
}

/* SOLUTION QF2 — W2 read as a solution diagram: both m = 3/4 tangents
 * 3x − 4y ± 25 = 0 on x² + y² = 25 with right-angle marks at both contacts
 * (−3, 4) and (3, −4), radii drawn, and the touch-condition census.
 * u = 30, origin (380, 270). */
const cg403QF2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 270, u = 30
  p.push(cg403Txt(380, 20, 'W2 SOLUTION — BOTH m = 3/4 TANGENTS AND THEIR CONTACTS', 12.5, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 540, -7, 7, -7, 7)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${5 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  // faint diameter through O and both contacts: y = −(4/3)x
  p.push(cg403Line(X43(OX, u, -4.5), Y43(OY, u, 6), X43(OX, u, 4.5), Y43(OY, u, -6), cg403C.sec, 2, '3 4'))
  p.push(cg403Halo(522, 452, 'contacts + O collinear', 10.5, cg403C.sec, 'start', '700'))
  // tangent 1 and its contact (−3, 4)
  p.push(cg403Line(X43(OX, u, -7.3), Y43(OY, u, 0.775), X43(OX, u, 1.267), Y43(OY, u, 7.2), cg403C.green, 3))
  p.push(cg403Halo(424, 46, '3x − 4y + 25 = 0', 11.5, cg403C.green, 'start', '700'))
  // tangent 2 and its contact (3, −4)
  p.push(cg403Line(X43(OX, u, -1.267), Y43(OY, u, -7.2), X43(OX, u, 7.3), Y43(OY, u, -0.775), cg403C.green, 3))
  p.push(cg403Halo(605, 288, '3x − 4y − 25 = 0', 11.5, cg403C.green, 'start', '700'))
  // radii to both contacts
  p.push(cg403Line(OX, OY, X43(OX, u, -3), Y43(OY, u, 4), cg403C.amber, 2.2))
  p.push(cg403Line(OX, OY, X43(OX, u, 3), Y43(OY, u, -4), cg403C.amber, 2.2))
  // contacts + right angles
  p.push(cg403Dot(X43(OX, u, -3), Y43(OY, u, 4), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, -3) - 12, Y43(OY, u, 4) - 8, '(−3, 4)', 11.5, cg403C.violet, 'end', '700'))
  p.push(cg403Dot(X43(OX, u, 3), Y43(OY, u, -4), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 3) + 12, Y43(OY, u, -4) + 22, '(3, −4)', 11.5, cg403C.violet, 'start', '700'))
  p.push(cg403RightAngle(X43(OX, u, -3), Y43(OY, u, 4), 3, -4, 4, 3, cg403C.red, 12))
  p.push(cg403RightAngle(X43(OX, u, 3), Y43(OY, u, -4), -3, 4, 4, 3, cg403C.red, 12))
  p.push(cg403Rect(150, 460, 460, 56, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 482, 'touch condition c₀² = a²(1 + m²):', 12, cg403C.ink, 'middle', '700'))
  p.push(cg403Txt(380, 502, '(25/4)² = 625/16 = 25 · (25/16) — two roots, two tangents', 11.5, cg403C.mid, 'middle'))
  return cg403Svg(760, 540, title, desc, p)
}
