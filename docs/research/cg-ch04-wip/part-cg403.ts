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

/* SEAT 4.3 STAGE B — cg403 body: the Lesson object (RUN 157 whole-chapter
 * swarm). References the builders of part-cg403-helpers.ts by name; the
 * orchestrator stitches helpers + body into ch-04.ts. Every number quoted is
 * engine-pinned by scripts/pin_check_cg4.py (170/170 GREEN) or re-verified
 * against the same arithmetic at authoring time. KaTeX only inside
 * dollar-delimited spans; Unicode superscripts in all plain-text fields; no
 * caret and no raw dollar outside KaTeX spans; no dollar or caret characters
 * inside SVG strings. */


export const lessonCg403: Lesson = {
  id: 'cg-tangents-normals-chord-of-contact',
  number: '4.3',
  title: 'Tangents, Normals, Chord of Contact',
  concepts: ['the tangent at a point: T = 0', 'the normal at a point', 'the slope form and the touch condition', 'the pair of tangents SS₁ = T²', 'the chord of contact T = 0', 'the director circle'],
  objectives: [
    'Write the tangent at any point of any circle through the T = 0 machine — $x x_1 + y y_1 = a^2$ on the canonical circle and $x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0$ in general form — justify it by the double-root limiting-secant argument, and produce the witnesses 3x + 4y = 25 at (3, 4) on x² + y² = 25 (W1) and 3x + 4y − 27 = 0 at (5, 3) on the workhorse C (W5)',
    'Construct the normal at a point as the radius produced — the line through the contact point and the centre, always — landing the witnesses 4x − 3y = 0 at (3, 4) through the origin (W1) and 4x − 3y − 11 = 0 at (5, 3) through (2, −1) on C (W5), and certify each tangent–normal pair perpendicular by the dot product, as in (3, 4)·(4, −3) = 0',
    'Deploy the slope form y = mx ± a√(1+m²) together with the touch condition c₀² = a²(1+m²): sweep the m = 3/4 family on x² + y² = 25 down to exactly the twin tangents 3x − 4y ± 25 = 0 touching at (−3, 4) and (3, −4) (W2), and read the horizontal special case y = 5 as the m = 0 tangent with contact (0, 5), the condition faithfully reporting 25 = 25(1 + 0) (E4)',
    'Hunt the tangents from an external point twice over — by the slope quadratic (x₁² − a²)m² − 2x₁y₁m + (y₁² − a²) = 0, which for (7, 1) against x² + y² = 9 reads 20m² − 7m − 4 = 0 with roots (7 ± 3√41)/40 ≈ 0.6552 and −0.3052 (W3), and by the angle formula sin(θ/2) = r/PC giving θ ≈ 50.21° there and the clean θ = 60° for the tangents from (6, 0) with slopes ±1/√3 (E2)',
    'Assemble the pair of tangents SS₁ = T² and the chord of contact T = 0 from the same T machinery: expand the witness 41(x² + y² − 9) = (7x + y − 9)² into 4x² + 7xy − 20y² − 63x − 9y + 225 = 0 (W3), write the chord of contact 7x + y = 9 with distance 9/√50 ≈ 1.2728 < 3 and contact abscissae x = (63 ± 3√41)/50 (W4), and its cousin 5x + 12y = 25 from (5, 12) with tangent length 12 and OP = 13 (E3)',
    'Derive the director circle x² + y² = 2a² and its general avatar (x + g)² + (y + f)² = 2(g² + f² − c) — x² + y² = 18 of radius 3√2 ≈ 4.2426 with the witness (3, 3) whose tangents x = 3 and y = 3 meet at 90° (W6), and (x − 2)² + (y + 1)² = 50 for the workhorse C — while keeping the honest negative: (4, 2) lies inside C with S₁ = −12, and no real tangents exist there (E5)',
  ],
  prerequisites: ['cg-circle-equation-all-forms', 'cg-position-intersection-tangent-length', 'cg-line-slope-and-the-forms-of-its-equation'],
  sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 4.2 ended with the tangent as a promise: a length √S₁ waiting at the end of a right triangle, drawn from any external point. This lesson cashes the promise in full. A tangent is now an EQUATION, not just a segment — the line that meets the circle twice at one and the same point — and we shall write it down three different ways: pinned to a known contact point, swept through a known slope, and paired up from a known external point. Each way ends in a formula that the T-machine of the previous lesson makes almost mechanical, and every formula in this lesson is proved, not just displayed.',
    },
    {
      kind: 'para',
      text: 'The cast of carriers is the chapter’s shared one. The workhorse circle $C$ keeps its costume from lessons 4.1 and 4.2: $x^2 + y^2 - 4x + 2y - 20 = 0$, centre $C(2, -1)$, radius $r = 5$, census $g = -2$, $f = 1$, $c = -20$; alongside it the canonical circles x² + y² = 25 and x² + y² = 9 keep the arithmetic clean. The lesson climbs six rungs — tangent at a point, normal at a point, the slope form, the pair of tangents from an external point, the chord of contact, the director circle — and then does the most important thing a rigorous text can do: it exhibits a point from which NO tangent can be drawn at all, and refuses to fake one.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE TANGENT AT A POINT: T = 0                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Tangent at a Point: T = 0' },
    {
      kind: 'para',
      text: 'Take a point $(x_1, y_1)$ lying ON a circle and ask for the line that touches the circle there and nowhere else. Lesson 4.2 already met the answer from the distance side: the tangent is the line through $(x_1, y_1)$ whose gap from the centre equals the radius, and its direction is perpendicular to the radius. What is new here is an algebraic machine that writes the tangent down without computing any distance at all. Build the expression $T$ from the circle’s own left-hand side by the doubling rule: replace $x^2$ by $x x_1$, $y^2$ by $y y_1$, $2gx$ by $g(x + x_1)$, $2fy$ by $f(y + y_1)$, and leave $c$ alone. Then the tangent at the point is exactly the line $T = 0$ — one substitution, no case analysis, works on every circle we own.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The T-machine and the tangent it writes',
      text: 'For the circle $S \\equiv x^2 + y^2 + 2gx + 2fy + c = 0$ and a point $(x_1, y_1)$ of it, define $T = x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c$. The tangent at the point is the line $T = 0$. On the canonical circle $x^2 + y^2 = a^2$ this collapses to the memorable $x x_1 + y y_1 = a^2$: the product form every examination wants. The same $T$ will later serve twice more — as the chord of contact (the same equation read from an EXTERNAL point) and inside the pair of tangents $S S_1 = T^2$ — so the investment made here pays three times.',
    },
    {
      kind: 'equation',
      latex: 'x x_1 + y y_1 = a^2 \\quad \\text{on } x^2 + y^2 = a^2; \\qquad x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0 \\quad \\text{in general — the tangent at } (x_1, y_1): \\; T = 0 \\tag{4.21}',
      note: 'The tangent machine. W1: at (3, 4) on x² + y² = 25 the tangent is 3x + 4y = 25 (check: 3·3 + 4·4 = 25). W5: at (5, 3) on the workhorse C the tangent is 3x + 4y − 27 = 0 (check: 15 + 12 − 27 = 0).',
    },
    {
      kind: 'derivation',
      title: 'Why T = 0 is the tangent and not something weaker',
      statement: 'Claim: on the canonical circle $x^2 + y^2 = a^2$, the line $x x_1 + y y_1 = a^2$ passes through the contact point, meets the circle there with multiplicity two, and meets it nowhere else.',
      steps: [
        {
          label: 'It passes through the point',
          explanation: 'Substituting $x = x_1$, $y = y_1$ into the left side gives $x_1^2 + y_1^2$, which equals $a^2$ precisely because the point lies on the circle. So the contact point satisfies the line — the line is anchored where it must be.',
          formula: 'x_1 x_1 + y_1 y_1 = x_1^2 + y_1^2 = a^2',
        },
        {
          label: 'Solve the meeting honestly',
          explanation: 'A point $(x, y)$ of both the line and the circle satisfies $y = (a^2 - x x_1)/y_1$ (for $y_1 \neq 0$) and $x^2 + y^2 = a^2$; substituting and clearing denominators yields a quadratic in $x$ one of whose roots is $x_1$.',
          formula: 'y_1^2 x^2 + (a^2 - x x_1)^2 = a^2 y_1^2',
        },
        {
          label: 'Factor and count roots',
          explanation: 'The quadratic factors as $(x - x_1)^2 (x_1^2 + y_1^2) = 0$ — the algebra is honest enough to say DOUBLE ROOT in its own hand. Multiplicity two at $(x_1, y_1)$ and no other root: the defining property of a tangent, obtained without drawing anything.',
          formula: '(x - x_1)^2\\,(x_1^2 + y_1^2) = 0',
        },
        {
          label: 'Lift to the general circle',
          explanation: 'Translating the canonical result by the centre $(-g, -f)$ — or equivalently running the same double-root computation on $x^2 + y^2 + 2gx + 2fy + c = 0$ — produces the general tangent $x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0$ of Equation (4.21). The machine is a theorem, not a mnemonic.',
          formula: 'T \\equiv x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0',
        },
      ],
      result: 'T = 0 meets the circle at (x₁, y₁) with multiplicity exactly two — the tangent, proved by root-counting rather than asserted by memory.',
    },
    {
      kind: 'para',
      text: 'Run the machine on witness W1 and watch how little work remains. On x² + y² = 25 at the point (3, 4): the product form $x x_1 + y y_1 = 25$ becomes $3x + 4y = 25$, and the checks are one line each — the point lies on the circle since $9 + 16 = 25$, and the line passes through the point since $3 \\cdot 3 + 4 \\cdot 4 = 25$. The slope of this tangent is $-3/4$, and the radius from the origin to (3, 4) has slope $4/3$; the product of the slopes is $-1$, the perpendicularity the geometry demanded. The figure below fixes the whole configuration: circle, contact, tangent running down to the right, and the normal — the radius produced — shooting through the origin on the same straight line.',
    },
    {
      kind: 'figure',
      caption: 'Witness W1 drawn whole: the circle x² + y² = 25, the contact point (3, 4), the tangent 3x + 4y = 25 falling to the right with slope −3/4, and the normal 4x − 3y = 0 — the radius produced through the origin. The right-angle mark at the contact certifies that the radius direction (3, 4) and the tangent direction (4, −3) annihilate each other in the dot product: 12 − 12 = 0. Every tangent–normal pair in this lesson passes the same one-line test.',
      svg: cg403F1(
        'The tangent 3x + 4y = 25 and the normal 4x − 3y = 0 at the point (3, 4) on the circle x² + y² = 25, with the right angle between radius and tangent marked at the contact',
        'A coordinate frame with the blue circle x² + y² = 25 centred at the origin. The green tangent line 3x + 4y = 25 passes through the violet contact point (3, 4) and falls to the right with slope −3/4. The violet normal 4x − 3y = 0 runs through the origin and the contact point as the radius produced, labelled r = 5. A red right-angle mark sits at the contact between the radius direction (3, 4) and the tangent direction (4, −3), and a badge records the witness W1 with the dot-product check 12 − 12 = 0 in the base panel.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 2. THE NORMAL AT A POINT                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Normal at a Point: the Radius Produced' },
    {
      kind: 'para',
      text: 'The normal is the tangent’s silent partner: the line through the contact point PERPENDICULAR to the tangent there. For a circle the partner has no independent life — the perpendicular to the tangent at the contact is the radius itself, so the normal at any point of a circle is simply the line joining that point to the centre. This is the great simplification circles enjoy over every other conic: parabola normals need calculus, ellipse normals need eccentric anomaly, but circle normals need only two points and a ruler. Write the normal through $(x_1, y_1)$ and the centre $(-g, -f)$ in two-point form, or on the canonical circle read it directly as $y_1 x - x_1 y = 0$, the line through the origin and the contact.',
    },
    {
      kind: 'equation',
      latex: '\\text{the normal at } (x_1, y_1) \\text{ is the line through } (x_1, y_1) \\text{ and the centre } (-g, -f); \\qquad x^2 + y^2 = a^2 \\; \\Rightarrow \\; y_1 x - x_1 y = 0 \\tag{4.22}',
      note: 'The normal rule: always through the centre, never computed from scratch. W1: at (3, 4) the normal is 4x − 3y = 0, straight through the origin. W5: at (5, 3) on C it is 4x − 3y − 11 = 0, through (2, −1) — perpendicular to its tangent, since (3, 4)·(4, −3) = 0.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Tangent and normal: do not swap the directions',
      text: 'The classic slip is to compute one direction vector and hand it to the other line. The tangent direction at $(x_1, y_1)$ on $x^2 + y^2 = a^2$ is $(y_1, -x_1)$ (perpendicular to the radius); the normal direction is the radius itself $(x_1, y_1)$. Test any candidate line by the dot product BEFORE trusting it: the tangent–normal pair at (3, 4) passes because (3, 4)·(4, −3) = 12 − 12 = 0, and a swapped pair such as (3, 4)·(3, 4) = 25 would expose the error instantly. Second slip: writing the normal only from the canonical template and forgetting that on a SHIFTED circle it must pass through the shifted centre — the normal at (5, 3) on C runs through (2, −1), not through the origin.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 (pinned E1) — tangent and normal at (−2, 2) on the workhorse C',
      steps: [
        'The point test first: $S_1$ at $(-2, 2)$ is $4 + 4 + 8 + 4 - 20 = 0$ — the point lies exactly on C, so a tangent exists and the T-machine is licensed.',
        'Build $T$ with $(x_1, y_1) = (-2, 2)$: $-2x + 2y - 2(x - 2) + (y + 2) - 20 = -4x + 3y - 14$.',
        'The tangent is $T = 0$: $-4x + 3y - 14 = 0$, written in forward sign as $4x - 3y + 14 = 0$ — and the engine check reads $4(-2) - 3(2) + 14 = 0$ ✓.',
        'The normal is the line through $(-2, 2)$ and the centre $(2, -1)$: direction $(4, -3)$, slope $-3/4$, equation $3x + 4y - 2 = 0$ — it passes both points: $3(2) + 4(-1) - 2 = 0$ ✓ and $3(-2) + 4(2) - 2 = 0$ ✓.',
        'Perpendicularity by dot product: tangent direction $(4, -3)$ against normal direction $(3, 4)$: $12 - 12 = 0$ ✓ — the pair is certified.',
      ],
      answer: 'Tangent 4x − 3y + 14 = 0; normal 3x + 4y − 2 = 0 through the centre (2, −1); perpendicularity certified by (4, −3)·(3, 4) = 0.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE SLOPE FORM AND THE TOUCH CONDITION                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Slope Form and the Touch Condition' },
    {
      kind: 'para',
      text: 'The tangent at a point needs the point; often the POINT is the unknown and the SLOPE is given — every tangent of gradient m to x² + y² = a², please. The distance machine of lesson 4.2 answers at once. A line of slope m and intercept c₀ has distance $|c_0|/\\sqrt{1 + m^2}$ from the origin, and it touches the circle exactly when that distance equals the radius a. Squaring gives the touch condition $c_0^2 = a^2(1 + m^2)$, so the intercept is forced to $c_0 = \\pm a\\sqrt{1 + m^2}$: for every slope there are exactly TWO tangents, symmetric about the origin, and no third. Substituting back produces the slope form of Equation (4.23) — the only formula in coordinate geometry that wears its perpendicular distance on its sleeve.',
    },
    {
      kind: 'equation',
      latex: 'y = m x \\pm a\\sqrt{1 + m^2}; \\qquad y = m x + c_0 \\text{ touches } x^2 + y^2 = a^2 \\; \\Longleftrightarrow \\; c_0^2 = a^2 (1 + m^2) \\tag{4.23}',
      note: 'The slope form and its touch condition. W2: m = 3/4 on x² + y² = 25 gives y = (3/4)x ± 25/4, i.e. 3x − 4y ± 25 = 0, touching at (−3, 4) and (3, −4); the condition reads (25/4)² = 625/16 = 25 · (25/16). E4: y = 5 is the m = 0 tangent with contact (0, 5), the condition faithfully reporting 25 = 25(1 + 0).',
    },
    {
      kind: 'para',
      text: 'Witness W2 runs the sweep at $m = 3/4$ on x² + y² = 25. The condition demands $c_0^2 = 25(1 + 9/16) = 25 \\cdot 25/16 = 625/16$, so $c_0 = \\pm 25/4$ — and out come the twin lines $y = \\tfrac{3}{4}x \\pm \\tfrac{25}{4}$, or with signs standardised, $3x - 4y \\pm 25 = 0$. The contact of $y = mx + c_0$ is the foot of the perpendicular from the origin, $\\left(-\\tfrac{m c_0}{1 + m^2}, \\; \\tfrac{c_0}{1 + m^2}\\right)$: for $c_0 = 25/4$ that is $(-3, 4)$ and for $c_0 = -25/4$ it is $(3, -4)$, both on the circle ($9 + 16 = 25$) and each on its own line ($3(-3) - 4(4) + 25 = 0$; $3(3) - 4(-4) - 25 = 0$). The two contacts are diametrically opposite, and the diameter through them has slope $-4/3$ — perpendicular, as it must be, to the whole family it terminates.',
    },
    {
      kind: 'figure',
      caption: 'The slope-family sweep at m = 3/4 on x² + y² = 25. The faint grey member 3x − 4y = 0 through the centre is an ordinary secant — a whole one-parameter family of parallels slides across the circle, most of them cutting twice. Exactly two members of the family sit at distance 5 from the origin: the green tangents 3x − 4y + 25 = 0 and 3x − 4y − 25 = 0, touching at (−3, 4) and (3, −4). The amber dashed diameter of slope −4/3 carries both contacts, perpendicular to every line of the family — the picture behind the touch condition c₀² = 625/16.',
      svg: cg403F2(
        'The slope-m = 3/4 family on x² + y² = 25: the two tangent members 3x − 4y ± 25 = 0 with contact points (−3, 4) and (3, −4), the diameter through the contacts, and a secant member of the same family',
        'A coordinate frame with the blue circle x² + y² = 25 centred at the origin. Two solid green parallel lines of slope 3/4 — 3x − 4y + 25 = 0 above and 3x − 4y − 25 = 0 below — touch the circle at the violet points (−3, 4) and (3, −4). A dashed amber diameter of slope −4/3 runs through both contact points and the origin, and a faint grey dashed line 3x − 4y = 0 shows a secant member of the same parallel family. The base panel states the touch condition c₀² = 625/16 = 25 · (1 + 9/16), certifying that the family has exactly two tangents.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 2 (pinned E4) — the horizontal special case: y = 5 on x² + y² = 25',
      steps: [
        'Read the line in slope form: $y = 5$ is $y = 0 \\cdot x + 5$ — slope $m = 0$, intercept $c_0 = 5$.',
        'The touch condition: $c_0^2 = 25$ on the right and $a^2(1 + m^2) = 25(1 + 0) = 25$ on the left — $25 = 25$ ✓, the condition holds with nothing to spare and nothing missing.',
        'The contact is the foot of the perpendicular from the origin: $\\left(-\\tfrac{m c_0}{1 + m^2}, \\tfrac{c_0}{1 + m^2}\\right) = (0, 5)$ — directly above the centre, as geometry expects for a horizontal tangent.',
        'The twin $y = -5$ satisfies the same condition ($25 = 25$), touching at $(0, -5)$: a circle owns its horizontal tangents in pairs, one above and one below.',
        'Moral: the slope form does not fear special cases — feeding it m = 0 is not cheating the formula but confirming it at the boundary where the square root shrinks to 1.',
      ],
      answer: 'y = 5 touches x² + y² = 25 at (0, 5); the touch condition reads 25 = 25(1 + 0), and the twin y = −5 touches at (0, −5).',
    },

    /* -------------------------------------------------------------- */
    /* 4. TANGENTS FROM AN EXTERNAL POINT                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Tangents from an External Point: the Slope Quadratic and the Angle' },
    {
      kind: 'para',
      text: 'Now stand OUTSIDE the circle at $P(x_1, y_1)$ with $S_1 > 0$ and draw both tangents by hand of algebra. Let a candidate line through P have slope m; its intercept is forced by the passage through P: $c_0 = y_1 - m x_1$. The touch condition $c_0^2 = a^2(1 + m^2)$ then becomes a QUADRATIC EQUATION in m alone — $(x_1^2 - a^2) m^2 - 2 x_1 y_1 m + (y_1^2 - a^2) = 0$ — whose two roots are precisely the slopes of the two tangents. The quadratic is the external-point engine: two real roots when $S_1 > 0$ (outside), a repeated root when $S_1 = 0$ (on the circle, the two tangents fused), and no real roots when $S_1 < 0$ (inside — the honest negative this lesson ends on).',
    },
    {
      kind: 'equation',
      latex: '(x_1^2 - a^2)\\, m^2 - 2 x_1 y_1\\, m + (y_1^2 - a^2) = 0 \\qquad \\text{(the slopes of the tangents from } (x_1, y_1) \\text{ to } x^2 + y^2 = a^2\\text{)} \\tag{4.24}',
      note: 'The slope quadratic. W3: from (7, 1) to x² + y² = 9 it reads 40m² − 14m − 8 = 0, i.e. 20m² − 7m − 4 = 0, with roots m = (7 ± 3√41)/40 ≈ 0.6552 and −0.3052; S₁ = 41 > 0 certifies the point is outside. E2: from (6, 0) it reads 27m² − 9 = 0, so m = ±1/√3 ≈ ±0.5774.',
    },
    {
      kind: 'para',
      text: 'Witness W3 works the quadratic on $P(7, 1)$ against x² + y² = 9. Eligibility first: $S_1 = 49 + 1 - 9 = 41 > 0$, so P is outside (indeed $PC = \\sqrt{50} \\approx 7.0711 > 3$) and two real tangents owe us their existence. The quadratic: $(49 - 9) m^2 - 14 m + (1 - 9) = 0$, that is $20 m^2 - 7 m - 4 = 0$, with roots $m = \\tfrac{7 \\pm \\sqrt{49 + 320}}{40} = \\tfrac{7 \\pm 3\\sqrt{41}}{40}$, numerically $0.6552$ and $-0.3052$. The tangents are $y - 1 = m(x - 7)$, and the distance check $|1 - 7m|/\\sqrt{1 + m^2} = 3$ holds for each root — which is exactly the statement $(1 - 7m)^2 = 9(1 + m^2)$, the very equation the quadratic encodes. Each tangent also has length $\\sqrt{41} \\approx 6.4031$ by the right triangle of lesson 4.2.',
    },
    {
      kind: 'para',
      text: 'The ANGLE between the two tangents comes without solving anything. In the right triangle P–A–C (A the contact), the angle at P between PA and PC is $\\theta/2$ where $\\theta$ is the full angle between the tangents, and $\\sin(\\theta/2) = CA/PC = r/PC$ — the radius over the centre-distance. For W3: $\\sin(\\theta/2) = 3/\\sqrt{50} \\approx 0.4243$, so $\\theta/2 \\approx 25.10°$ and $\\theta \\approx 50.21°$, all before either slope is computed. The formula also explains the director circle before we formally meet it: as P retreats, PC grows and $\\theta$ narrows; as P approaches the circle, PC → r and $\\theta/2 \\to 90°$; and exactly when $PC = r\\sqrt{2}$ we get $\\sin(\\theta/2) = 1/\\sqrt{2}$, a right angle between tangents — the locus of such points is the director circle of the next section.',
    },
    {
      kind: 'equation',
      latex: '\\sin\\tfrac{\\theta}{2} = \\tfrac{r}{PC} \\qquad \\text{(the angle between the two tangents drawn from an external point P)} \\tag{4.25}',
      note: 'The angle formula, from the contact triangle alone. W3: sin(θ/2) = 3/√50 → θ/2 ≈ 25.10°, θ ≈ 50.21°. E2: sin(θ/2) = 3/6 = 1/2 → θ = 60° from (6, 0). On the director circle r/PC = 1/√2 → θ = 90° — the property the director circle is named for.',
    },
    {
      kind: 'figure',
      caption: 'Witness W3 drawn whole: the two tangents from P(7, 1) to x² + y² = 9, with slopes (7 ± 3√41)/40 ≈ 0.6552 and −0.3052, touching at (1.645, −2.509) and (0.876, 2.869). The dashed violet segment is PC = √50 ≈ 7.0711, and the red arc at P spans the angle θ ≈ 50.21° between the tangent rays — the angle delivered by sin(θ/2) = 3/√50 without solving the slope quadratic at all. Each tangent segment measures √41 ≈ 6.4031, the equal-tangents fact of lesson 4.2 made visible.',
      svg: cg403F3(
        'The two tangents from the external point (7, 1) to the circle x² + y² = 9, their contact points, the dashed centre-distance √50, and the angle θ ≈ 50.21° between the tangent rays',
        'A coordinate frame with the blue circle x² + y² = 9 centred at the origin and the ringed amber external point P(7, 1). Two solid green tangent lines with slopes ≈ 0.6552 and −0.3052 run from P through the violet contact points (1.645, −2.509) and (0.876, 2.869). A dashed violet segment joins P to the origin, labelled PC = √50 ≈ 7.0711, and a red arc at P spans the angle θ ≈ 50.21° between the two tangent rays. The base panel records S₁ = 41, sin(θ/2) = 3/√50, θ/2 ≈ 25.10° and the tangent length √41 ≈ 6.4031.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 (pinned E2) — the clean pair: tangents from (6, 0) to x² + y² = 9',
      steps: [
        'Eligibility: $S_1 = 36 - 9 = 27 > 0$ — outside, with $PC = 6$ along the x-axis; two real tangents exist.',
        'The slope quadratic (4.24): $(36 - 9) m^2 - 2 \\cdot 6 \\cdot 0 \\cdot m + (0 - 9) = 27 m^2 - 9 = 0$, so $m^2 = 1/3$ and $m = \\pm 1/\\sqrt{3} \\approx \\pm 0.5774$.',
        'The tangents: $y = \\pm \\tfrac{x}{\\sqrt{3}} \\mp 2\\sqrt{3}$ (intercepts $c_0 = \\mp 2\\sqrt{3} \\approx \\mp 3.4641$); the distance check $|c_0|/\\sqrt{1 + m^2} = 2\\sqrt{3} \\cdot \\tfrac{\\sqrt{3}}{2} = 3 = r$ ✓ for each.',
        'Contacts: the feet of the perpendiculars from the origin are $(1.5, -\\tfrac{3\\sqrt{3}}{2}) \\approx (1.5, -2.5981)$ and $(1.5, \\tfrac{3\\sqrt{3}}{2})$ — symmetric about the line OP, as they must be for a point on the x-axis.',
        'The angle, with no quadratic in sight: $\\sin(\\theta/2) = r/PC = 3/6 = 1/2$, so $\\theta/2 = 30°$ and $\\theta = 60°$ — the cleanest pair in the lesson.',
      ],
      answer: 'm = ±1/√3 ≈ ±0.5774; tangents y = ±x/√3 ∓ 2√3; contacts (1.5, ±3√3/2); the angle between the tangents is exactly 60°.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE PAIR OF TANGENTS: SS₁ = T²                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Pair of Tangents: SS₁ = T²' },
    {
      kind: 'para',
      text: 'Two tangent LINES from one external point deserve ONE joint equation — the same economy lesson 3.3 enjoyed with chord pairs through the origin. The result is the most compact formula of the circle chapter: the pair of tangents from $(x_1, y_1)$ to the circle $S = 0$ is $S S_1 = T^2$, where $S$ is the circle’s own expression, $S_1$ its value at P, and $T$ the machine value at a running point $(x, y)$. Nothing new to memorise: every ingredient is already on the bench. The joint equation is a second-degree curve that degenerates into exactly the two tangent lines, passes through P (where $T = S_1$ makes the equation read $S_1 \\cdot S_1 = S_1^2$), and touches the circle at the two contact points.',
    },
    {
      kind: 'equation',
      latex: 'S S_1 = T^2 \\qquad \\text{(the joint equation of the pair of tangents from } (x_1, y_1)\\text{)} \\tag{4.26}',
      note: 'The pair machine. W3: 41(x² + y² − 9) = (7x + y − 9)² — the pair from (7, 1) to x² + y² = 9, which expands and simplifies to 4x² + 7xy − 20y² − 63x − 9y + 225 = 0. At (3, 3) on x² + y² = 9 the same machine gives (x − 3)(y − 3) = 0 — the perpendicular pair x = 3, y = 3, exactly as the director circle promises.',
    },
    {
      kind: 'derivation',
      title: 'Why the pair of tangents is SS₁ = T²',
      statement: 'Claim: a point $(x, y)$ lies on a tangent from $P(x_1, y_1)$ to $x^2 + y^2 = a^2$ if and only if it satisfies $S S_1 = T^2$.',
      steps: [
        {
          label: 'Parametrise the line through P',
          explanation: 'Any line through P carries the points $P + t(l, m) = (x_1 + l t,\\, y_1 + m t)$. Substituting into the circle gives a quadratic in the parameter t whose roots locate the meetings.',
          formula: '(l^2 + m^2)\\, t^2 + 2(x_1 l + y_1 m)\\, t + S_1 = 0',
        },
        {
          label: 'Impose the double root',
          explanation: 'The line is a tangent exactly when that quadratic has a repeated root, i.e. zero discriminant: $(x_1 l + y_1 m)^2 = S_1 (l^2 + m^2)$. This is the pair of tangent DIRECTIONS written as one equation in $(l : m)$ — the two roots of the slope quadratic of (4.24) in direction clothing.',
          formula: '(x_1 l + y_1 m)^2 = S_1 (l^2 + m^2)',
        },
        {
          label: 'Convert directions back to points',
          explanation: 'A running point $(x, y)$ lies on one of the two lines exactly when its direction from P, namely $(l, m) = (x - x_1, y - y_1)$, satisfies the direction condition. Substituting and cleaning: $x_1(x - x_1) + y_1(y - y_1) = T - S_1$, while $(x - x_1)^2 + (y - y_1)^2 = S - 2T + S_1$ (both identities are pure bookkeeping).',
          formula: '(T - S_1)^2 = S_1\\,(S - 2T + S_1)',
        },
        {
          label: 'Cancel down to the compact form',
          explanation: 'Expanding both sides, the terms $-2 T S_1$ and $S_1^2$ cancel, leaving exactly $T^2 = S_1 S$. The heavy joint equation and the three-letter formula are the same curve — and on the workhorse witnesses the formula reads $41(x^2 + y^2 - 9) = (7x + y - 9)^2$ at a glance.',
          formula: 'T^2 = S_1 S \\qquad \\text{i.e.} \\qquad S S_1 = T^2',
        },
      ],
      result: 'SS₁ = T² is proved: the pair of tangents from an external point is one second-degree equation assembled entirely from ingredients the lesson already owns.',
    },
    {
      kind: 'para',
      text: 'Expand witness W3 to see the pair as raw material. The equation $41(x^2 + y^2 - 9) = (7x + y - 9)^2$ spreads to $41 x^2 + 41 y^2 - 369 = 49 x^2 + y^2 + 81 + 14 x y - 126 x - 18 y$, and collecting everything left gives $-8 x^2 + 40 y^2 - 14 x y + 126 x + 18 y - 450 = 0$ — divide by $-2$: the joint equation $4 x^2 + 7 x y - 20 y^2 - 63 x - 9 y + 225 = 0$. It passes through P (substituting (7, 1): $196 + 49 - 20 - 441 - 9 + 225 = 0$ ✓) and factorises along the two slopes $(7 \\pm 3\\sqrt{41})/40$ already delivered by the slope quadratic — the two routes agree to the last coefficient. And when P happens to sit on the director circle, the pair degenerates into perpendicular lines, the cross-check the next section turns into a definition.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE CHORD OF CONTACT: T = 0 AGAIN                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chord of Contact: T = 0, Read from Outside' },
    {
      kind: 'para',
      text: 'Draw both tangents from an external point P and join their two contact points: the joining line is the CHORD OF CONTACT. The beautiful fact is that its equation is the tangent machine AGAIN — the very same $T = 0$ of Equation (4.21), now read with $(x_1, y_1)$ an EXTERNAL point. On x² + y² = a² the chord of contact from $(x_1, y_1)$ is $x x_1 + y y_1 = a^2$. One equation, two duties: on the circle it is the tangent at a known contact; from outside it is the polar line carrying both unknown contacts at once. The same T that tangent-ised a point on the circle now chord-ises a point off it — the machine does not care where the point sits, only the reading changes.',
    },
    {
      kind: 'equation',
      latex: 'x x_1 + y y_1 = a^2; \\quad x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0 \\qquad \\text{(the chord of contact from } (x_1, y_1)\\text{)} \\tag{4.27}',
      note: 'The chord-of-contact machine: T = 0 read from an external point. W4: from (7, 1) to x² + y² = 9 it is 7x + y = 9. E3: from (5, 12) to x² + y² = 25 it is 5x + 12y = 25. The chord of contact is the polar of P — and the tangency points of the pair SS₁ = T² are exactly its meetings with the circle.',
    },
    {
      kind: 'para',
      text: 'Witness W4: from $P(7, 1)$ to x² + y² = 9 the chord of contact is $7x + y = 9$. Is it a REAL chord? Its distance from the origin is $9/\\sqrt{49 + 1} = 9/\\sqrt{50} \\approx 1.2728$, comfortably under the radius 3 — so yes, it cuts the circle at two honest points. Solving $7x + y = 9$ against $x^2 + y^2 = 9$ gives $50 x^2 - 126 x + 72 = 0$, i.e. $25 x^2 - 63 x + 36 = 0$, with roots $x = \\tfrac{63 \\pm \\sqrt{3969 - 3600}}{50} = \\tfrac{63 \\pm 3\\sqrt{41}}{50}$ — numerically $1.6442$ and $0.8758$, the abscissae of the two contacts already met in figure W3, with ordinates $y = 9 - 7x$ landing at $-2.509$ and $2.869$. Every number here is engine-pinned, and every number was available two ways: from the chord line directly, or as the contact pair of the pair-of-tangents equation.',
    },
    {
      kind: 'equation',
      latex: 'd\\left(O, \\, x x_1 + y y_1 = a^2\\right) = \\frac{a^2}{\\sqrt{x_1^2 + y_1^2}} \\qquad \\text{(a true chord exactly when } a^2 / \\sqrt{x_1^2 + y_1^2} < a\\text{, i.e. when } \\sqrt{x_1^2 + y_1^2} > a\\text{)} \\tag{4.28}',
      note: 'The reality test for the chord of contact. W4: 9/√50 ≈ 1.2728 < 3 — the chord of contact really cuts x² + y² = 9, contacts at x = (63 ± 3√41)/50, y = 9 − 7x. E3: from (5, 12) to x² + y² = 25 the distance is 25/13 ≈ 1.9231 < 5 — again a true chord.',
    },
    {
      kind: 'figure',
      caption: 'Witness W4 drawn whole: from the external point P(7, 1) the two faint green tangents reach the circle at the contacts (0.876, 2.869) and (1.645, −2.509), and the amber chord of contact 7x + y = 9 joins them and runs on. The dashed violet perpendicular drops from the origin to the foot (1.26, 0.18), measuring d = 9/√50 ≈ 1.2728 < 3 — the reality certificate that the chord genuinely cuts the circle. The contact abscissae x = (63 ± 3√41)/50 are engine-pinned on both the chord and the circle.',
      svg: cg403F4(
        'The chord of contact 7x + y = 9 drawn from the external point (7, 1) to the circle x² + y² = 9, with both contacts, the dashed perpendicular from the origin, and the distance 9/√50 ≈ 1.2728',
        'A coordinate frame with the blue circle x² + y² = 9 centred at the origin and the ringed amber external point P(7, 1). Two faint dashed green tangents run from P to the violet contact points (0.876, 2.869) and (1.645, −2.509). The solid amber chord of contact 7x + y = 9 joins the contacts and extends beyond them. A dashed violet perpendicular from the origin meets the chord at the foot (1.26, 0.18) with a small red right-angle mark, labelled d = 9/√50 ≈ 1.2728 < 3. The base panel repeats the chord equation and the contact abscissae (63 ± 3√41)/50.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 (pinned E3) — the chord of contact from (5, 12) to x² + y² = 25',
      steps: [
        'Eligibility: $S_1 = 25 + 144 - 25 = 144 > 0$ — outside, with $PC = \\sqrt{25 + 144} = 13$; the tangent length is $\\sqrt{144} = 12$, and $5^2 + 12^2 = 13^2$ makes the contact triangle the 5-12-13 triple.',
        'The chord of contact: $x x_1 + y y_1 = 25$ with $(x_1, y_1) = (5, 12)$ reads $5x + 12y = 25$ — one line carrying both contacts.',
        'Reality test by (4.28): the distance from the origin is $25/\\sqrt{25 + 144} = 25/13 \\approx 1.9231 < 5$ — a true chord, cutting the circle twice.',
        'The contacts: one is $A(5, 0)$ (the vertical tangent $x = 5$ from P touches there), the other is $B \\approx (-3.52, 3.55)$; both satisfy $5x + 12y = 25$ ✓ and $x^2 + y^2 = 25$ ✓.',
        'Cross-check by the pair machine: $S S_1 = T^2$ reads $144(x^2 + y^2 - 25) = (5x + 12y - 25)^2$, whose contact points are the same $A$ and $B$ — three routes, one chord.',
      ],
      answer: 'Chord of contact 5x + 12y = 25 at distance 25/13 ≈ 1.9231 < 5 from the origin; tangent length 12, PC = 13 — the 5-12-13 triangle.',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE DIRECTOR CIRCLE                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Director Circle: Where Tangents Meet at Right Angles' },
    {
      kind: 'para',
      text: 'Among all external points, one locus deserves a name of its own: the points from which the two tangents meet at a RIGHT ANGLE. The angle formula $\\sin(\\theta/2) = r/PC$ hands over the locus immediately — $\\theta = 90°$ demands $\\sin 45° = 1/\\sqrt{2} = r/PC$, so $PC = r\\sqrt{2}$: the points sit on the same circle concentric with the original, radius multiplied by $\\sqrt{2}$. On x² + y² = a² the director circle is $x^2 + y^2 = 2a^2$ — same centre, squared radius doubled. The name is the draughtsman’s: it is the circle on which a director of the conic stands to survey the curve under a square angle, and for the circle it costs one line to prove and one line to use.',
    },
    {
      kind: 'equation',
      latex: 'x^2 + y^2 = 2 a^2 \\qquad \\text{(the director circle of } x^2 + y^2 = a^2 \\text{ — locus of points whose tangents meet at } 90^\\circ\\text{)} \\tag{4.29}',
      note: 'The director circle. W6: the director circle of x² + y² = 9 is x² + y² = 18, radius 3√2 ≈ 4.2426, and the witness (3, 3) sits on it — 9 + 9 = 18 — its tangents x = 3 and y = 3 touching at (3, 0) and (0, 3) and meeting at 90°.',
    },
    {
      kind: 'para',
      text: 'Witness W6 is the whole story in one point. The director circle of x² + y² = 9 is $x^2 + y^2 = 18$, radius $3\\sqrt{2} \\approx 4.2426$; the point $(3, 3)$ lies on it since $9 + 9 = 18$. The slope quadratic from $(3, 3)$ degenerates — $x_1^2 - a^2 = 0$ kills the $m^2$ term — because one tangent is VERTICAL and the slope form cannot see it; the pair machine has no such blindness. There $S_1 = 9$, $T = 3x + 3y - 9$, and $9(x^2 + y^2 - 9) = (3x + 3y - 9)^2$ simplifies to $xy - 3x - 3y + 9 = 0$, which factorises as $(x - 3)(y - 3) = 0$: the pair $x = 3$ and $y = 3$, one touching at $(3, 0)$, the other at $(0, 3)$, meeting at P itself in a perfect right angle. Perpendicular by construction, perpendicular by dot product $(1, 0) \\cdot (0, 1) = 0$, perpendicular by the angle formula $\\sin(\\theta/2) = 3/\\sqrt{18} = 1/\\sqrt{2}$ — three certificates for one cross.',
    },
    {
      kind: 'para',
      text: 'For the general circle $x^2 + y^2 + 2gx + 2fy + c = 0$ the director circle keeps the shape and doubles the squared radius: it is the concentric circle $(x + g)^2 + (y + f)^2 = 2(g^2 + f^2 - c) = 2r^2$ — Equation (4.30). On the workhorse C (census $g = -2$, $f = 1$, $c = -20$) this is $(x - 2)^2 + (y + 1)^2 = 50$, or expanded $x^2 + y^2 - 4x + 2y - 45 = 0$, radius $\\sqrt{50} \\approx 7.0711$. A working witness: the point $(2 + 5\\sqrt{2}, -1)$ sits on it ($25 + 0 = 50 \\div 2$ ✓... more honestly $(5\\sqrt{2})^2 = 50$), and from it $\\sin(\\theta/2) = 5/\\sqrt{50} = 1/\\sqrt{2}$ forces $\\theta = 90°$, with tangent length $\\sqrt{50 - 25} = 5$ — the director circle delivers perpendicularity and a Pythagorean-clean tangent length in the same breath.',
    },
    {
      kind: 'equation',
      latex: '(x + g)^2 + (y + f)^2 = 2\\left(g^2 + f^2 - c\\right) \\qquad \\text{(the director circle of the general circle — concentric, squared radius doubled)} \\tag{4.30}',
      note: 'The general director circle. For the workhorse C (g = −2, f = 1, c = −20): (x − 2)² + (y + 1)² = 50, i.e. x² + y² − 4x + 2y − 45 = 0, radius √50 ≈ 7.0711. From (2 + 5√2, −1) on it: sin(θ/2) = 5/√50 = 1/√2 → θ = 90°, tangent length 5.',
    },
    {
      kind: 'figure',
      caption: 'Witness W6 drawn whole: the blue circle x² + y² = 9 inside its dashed violet director circle x² + y² = 18 of radius 3√2 ≈ 4.2426 — concentric, squared radius doubled. The witness point P(3, 3) sits exactly on the director circle, and its two tangents are the green lines x = 3 and y = 3, touching at (3, 0) and (0, 3) with radii drawn along the axes. The red right-angle mark at P certifies the meeting angle: from ANY point of the director circle, the tangents meet at 90°.',
      svg: cg403F5(
        'The director circle x² + y² = 18 of the circle x² + y² = 9, with the witness point (3, 3) on it and the perpendicular tangents x = 3 and y = 3 meeting there at a right angle',
        'A coordinate frame showing the solid blue circle x² + y² = 9 centred at the origin, surrounded by the dashed violet director circle x² + y² = 18 of radius 3√2 ≈ 4.2426. The ringed amber witness point P(3, 3) lies on the director circle since 9 + 9 = 18. The green tangent x = 3 drops from P to its touch point (3, 0) and the green tangent y = 3 runs left to its touch point (0, 3), with amber radii along the axes and a red right-angle mark at P. The base panel states the director-circle property: tangents from any point of x² + y² = 18 meet at 90°.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 8. THE TANGENT–NORMAL CROSS, CONSOLIDATED ON C                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Tangent–Normal Cross, Consolidated on the Workhorse' },
    {
      kind: 'para',
      text: 'Everything the first two sections built — tangent by T = 0, normal through the centre — is worth seeing once on the SHIFTED circle, where the centre is not the origin and lazy habits die. Witness W5: at the point (5, 3) on the workhorse $C$ (on the circle: $25 + 9 - 20 + 6 - 20 = 0$ ✓), the T-machine gives $5x + 3y - 2(x + 5) + (y + 3) - 20 = 3x + 4y - 27$, so the tangent is $3x + 4y - 27 = 0$ — engine-checked at the point, $15 + 12 - 27 = 0$ ✓. The normal is the line through (5, 3) and the centre (2, −1): direction $(3, 4)$, slope $4/3$, equation $4x - 3y - 11 = 0$ — through the centre ($8 + 3 - 11 = 0$ ✓) and through the point ($20 - 9 - 11 = 0$ ✓).',
    },
    {
      kind: 'para',
      text: 'The perpendicularity census closes the case in one dot product: the radius direction from C to the contact is $(3, 4)$, the tangent direction is $(4, -3)$, and $(3, 4) \\cdot (4, -3) = 12 - 12 = 0$ — W5 pinned. Notice what the shifted centre changed and what it did not: the tangent formula needed no adjustment at all (the machine absorbs g and f automatically), while the normal, which on a centred circle was a line through the origin, now runs through (2, −1) and looks entirely different. The figure below draws the full cross — tangent and normal crossing at the contact, the centre sitting quietly on the normal’s line — the configuration every later circle lesson will reuse without comment.',
    },
    {
      kind: 'figure',
      caption: 'Witness W5 drawn whole: the workhorse circle C centred at (2, −1) with radius 5, the contact point (5, 3), the green tangent 3x + 4y − 27 = 0 of slope −3/4, and the violet normal 4x − 3y − 11 = 0 of slope 4/3 passing straight through the centre. The red right-angle mark at (5, 3) and the dot-product panel — radius direction (3, 4) against tangent direction (4, −3), 12 − 12 = 0 — certify the cross. This is the master figure of the lesson: tangent, normal, contact and centre in one honest frame.',
      svg: cg403F6(
        'The tangent 3x + 4y − 27 = 0 and the normal 4x − 3y − 11 = 0 crossing at the point (5, 3) on the workhorse circle C, with the centre (2, −1) on the normal’s line',
        'A coordinate frame with the blue workhorse circle x² + y² − 4x + 2y − 20 = 0 centred at the teal point C(2, −1) with radius 5. The green tangent 3x + 4y − 27 = 0 passes through the violet contact point (5, 3) falling to the right, and the violet normal 4x − 3y − 11 = 0 passes through both the contact and the centre as the radius produced. A red right-angle mark and the 90° label sit at the contact, and the base panel certifies the dot product (3, 4)·(4, −3) = 12 − 12 = 0 for witness W5.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 9. THE HONEST NEGATIVE                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'When There Are No Tangents at All: the Honest Negative' },
    {
      kind: 'para',
      text: 'Every formula of this lesson has an eligibility clause, and the clause deserves its own section. From a point INSIDE the circle no tangent exists — not because our machines break, but because the geometry genuinely refuses. Take the point (4, 2) against the workhorse C: the census reads $S_1 = 16 + 4 - 16 + 4 - 20 = -12 < 0$, so the point is inside ($PC^2 = S_1 + r^2 = 13$, $PC = \\sqrt{13} \\approx 3.6056 < 5$). Chase the tangent anyway and watch the algebra agree with the geometry: a slope-m line through (4, 2) has equation $mx - y + (2 - 4m) = 0$, the tangency demand $|3 - 2m|/\\sqrt{1 + m^2} = 5$ squares to $21 m^2 + 12 m + 16 = 0$, and the discriminant is $144 - 1344 = -1200 < 0$ — no real slope, no real tangent, from the quadratic all the way down.',
    },
    {
      kind: 'example',
      title: 'Illustration 5 (pinned E5) — the inside point (4, 2) on C: no real tangents, reported honestly',
      steps: [
        'Position first: $S_1 = 16 + 4 - 16 + 4 - 20 = -12 < 0$ — the point (4, 2) is inside C; $PC^2 = 13$ and $PC = \\sqrt{13} \\approx 3.6056 < 5 = r$ agree.',
        'Force the slope quadratic: the tangency demand $(3 - 2m)^2 = 25(1 + m^2)$ expands to $21 m^2 + 12 m + 16 = 0$, discriminant $12^2 - 4 \\cdot 21 \\cdot 16 = -1200 < 0$ — the roots are complex, and no real line of any slope qualifies.',
        'Ask the pair machine anyway: $S S_1 = T^2$ with $S_1 = -12$ and $T = 2x + 3y - 26$ gives $(2x + 3y - 26)^2 + 12(x^2 + y^2 - 4x + 2y - 20) = 0$, i.e. $16 x^2 + 12 x y + 21 y^2 - 152 x - 132 y + 436 = 0$.',
        'Read the verdict off the quadratic part: $h^2 - ab = 36 - 336 = -300 < 0$ — NOT a real pair of lines (the lesson 3.3 trichotomy, faithfully echoed). The “pair” is an imaginary pair: algebra’s way of saying the tangents do not exist.',
        'The honest report: from (4, 2) no real tangent can be drawn; every machine returns the same refusal, in its own notation — negative S₁, negative discriminant, negative h² − ab.',
      ],
      answer: '(4, 2) lies inside C with S₁ = −12; the slope quadratic 21m² + 12m + 16 = 0 has discriminant −1200 < 0 — no real tangents exist, and every machine refuses in agreement.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One machine, six outputs — the lesson in one breath',
      text: 'Everything in this lesson is the T-machine wearing different hats. Read $T = 0$ with the point ON the circle: tangent (4.21). Attach it to the radius: normal (4.22). Sweep it by slope with the distance $= r$: slope form and touch condition (4.23). Force it through an external point: the slope quadratic (4.24) and the angle $\\sin(\\theta/2) = r/PC$ (4.25). Square it against $S S_1$: the pair of tangents (4.26). Read it from outside without the square: the chord of contact (4.27) with its reality test (4.28). Push the angle to 90°: the director circles (4.29), (4.30). And when the point sneaks inside, every hat returns the same honest refusal — no real tangents — which is not a failure of the machine but its most valuable verdict.',
    },

    /* -------------------------------------------------------------- */
    /* 10. THE SELF-CHECK QUIZ                                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The tangent to the circle x² + y² = 25 at the point (3, 4) has equation',
          options: ['3x + 4y = 0', '4x + 3y = 25', '3x − 4y = 25', '4x − 3y = 0', '3x + 4y = 25'],
          answer: 4,
          explain: 'The T-machine on x² + y² = 25 at (3, 4) reads 3x + 4y = 25, and the checks close: the point is on the circle (9 + 16 = 25) and on the line (9 + 16 = 25). Option 1 keeps the normal-direction coefficients but drops the constant — it is the line through the origin perpendicular to nothing in particular, and it fails the contact test 3·3 + 4·4 = 25 ≠ 0. Option 2 swaps the coefficients: 4x + 3y = 25 is a genuine secant through (4, 3) and (1, 7) — check 16 + 9 = 25 — but not through (3, 4), where it reads 24 ≠ 25. Option 3 changes the sign of the y-term, producing a line of slope 3/4 that misses (3, 4) entirely (9 − 16 = −7 ≠ 25). Option 4 is the NORMAL 4x − 3y = 0 through the origin and the contact — perpendicular to the answer, not equal to it.',
        },
        {
          q: 'The tangents of slope m = 3/4 to the circle x² + y² = 25 are',
          options: ['3x − 4y ± 25 = 0', '3x + 4y ± 25 = 0', '3x − 4y ± 5 = 0', '4x − 3y ± 25 = 0', '3x − 4y = 625/16 only'],
          answer: 0,
          explain: 'The touch condition gives c₀² = 25(1 + 9/16) = 625/16, so c₀ = ±25/4 and the lines y = (3/4)x ± 25/4 standardise to 3x − 4y ± 25 = 0, touching at (−3, 4) and (3, −4) — engine-pinned W2. Option 1 is the slope −3/4 family: those lines pass at distance 25/5 = 5 from the origin but their contacts (3, 4)-style points belong to m = −3/4, not to the asked family — and the sign pattern breaks the contact check 3(−3) − 4(4) + 25 = 0. Option 2 quotes the radius instead of the intercept: 3x − 4y ± 5 = 0 sits at distance 1 from the origin, deep inside the circle — two secants, not tangents. Option 3 swaps the coefficients, silently changing the slope to 4/3, a different family altogether. Option 4 stops at one sign: a tangency condition is quadratic in c₀ and owns BOTH roots ±25/4; keeping half the family loses the twin tangent at (3, −4).',
        },
        {
          q: 'From the external point (7, 1), the tangents to x² + y² = 9 have S₁ and angle θ between them equal to',
          options: ['S₁ = 50 — the squared centre-distance PC²', 'S₁ = 41 and θ = 60°', 'S₁ = 41 and θ = 45°', 'S₁ = 41 and θ = 30°', 'S₁ = 41 and θ ≈ 50.21°'],
          answer: 4,
          explain: 'Both pinned numbers: S₁ = 49 + 1 − 9 = 41 (outside, PC = √50 ≈ 7.0711), and the angle formula gives sin(θ/2) = r/PC = 3/√50 ≈ 0.4243, so θ/2 ≈ 25.10° and θ ≈ 50.21° — witness W3 to the decimal. Option 1 confuses S₁ with PC²: the identity is S₁ = PC² − r², and stopping one subtraction short inflates 41 to 50. Option 2 borrows the clean 60° of Illustration 3 — that angle belongs to the point (6, 0), where sin(θ/2) = 3/6 = 1/2, not to (7, 1). Option 3 plants 45°, the angle you would get only from sin(θ/2) = 1/√2, i.e. from a point on the director circle PC = 3√2 ≈ 4.2426 — but here PC ≈ 7.0711, far beyond it. Option 4 halves without doubling: θ/2 ≈ 25.10° is half the angle, and reporting the half as the whole loses the factor of 2 that the formula’s name demands.',
        },
        {
          q: 'The chord of contact of the tangents drawn from (5, 12) to the circle x² + y² = 25 has equation',
          options: ['5x − 12y = 25', '5x + 12y = 25', '5x + 12y = 169', '12x + 5y = 25', '5x + 12y = 144'],
          answer: 1,
          explain: 'The chord-of-contact machine xx₁ + yy₁ = a² with (x₁, y₁) = (5, 12) reads 5x + 12y = 25 — pinned witness E3, at distance 25/13 ≈ 1.9231 < 5 from the origin, a true chord. Option 1 flips the sign of the y-coefficient: 5x − 12y = 25 fails the through-test at every genuine contact — at A(5, 0) it reads 25 ✓ but at B ≈ (−3.52, 3.55) it reads −60.2, so it carries one contact and misses the other; a chord of contact must carry both. Option 2 writes 169 = PC² on the right: the machine demands a² = 25, the SQUARED RADIUS, not the squared distance of the external point. Option 3 swaps the coefficients — that is the direction of OP itself, not the polar line; 12x + 5y = 25 misses A(5, 0) outright (60 ≠ 25). Option 4 sets the chord equal to S₁ = 144, confusing the tangent-length squared with the constant of the line — the through-test at (5, 0) reads 25 ≠ 144 and kills it at once.',
        },
        {
          q: 'The director circle of x² + y² = 9 is',
          options: ['x² + y² = 9', 'x² + y² = 81', 'x² + y² = 18', 'x² + y² = 3√2', 'x² + y² = 4.5'],
          answer: 2,
          explain: 'The director circle doubles the squared radius: x² + y² = 2a² = 18, radius 3√2 ≈ 4.2426 — and the witness (3, 3) sits on it (9 + 9 = 18) with tangents x = 3 and y = 3 meeting at 90°, the defining property delivered (W6). Option 1 repeats the original circle: from points OF a circle only the fused tangent exists, and no angle between two tangents can be read there. Option 2 squares the radius twice: 81 = 3⁴ comes from doubling the RADIUS (6) and squaring, a double-counting slip — the rule doubles a², not a, and certainly not twice. Option 4 writes the radius 3√2 as if it were an equation: x² + y² = 3√2 mixes a radius with an equation — the correct statement is x² + y² = (3√2)² = 18. Option 5 halves instead of doubles: 4.5 = 9/2 shrinks the circle inside the original, where every point is interior and no tangents exist at all — the exact opposite of a locus of perpendicular tangent pairs.',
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
              q: 'Write the tangent and the normal to the circle x² + y² = 9 at the point (0, 3), and verify each line passes every test the lesson demands.',
              solution: [
                'Point test: $0^2 + 3^2 = 9$ — the point lies on the circle, so both lines exist.',
                'Tangent by $T = 0$: $x \\cdot 0 + y \\cdot 3 = 9$, i.e. $y = 3$ — horizontal, at distance $3$ from the origin, exactly $r$ ✓.',
                'Normal by (4.22): the line through $(0, 3)$ and the centre $(0, 0)$ — the y-axis itself, $x = 0$.',
                'Perpendicularity: the tangent direction $(1, 0)$ against the normal direction $(0, 1)$: $1 \\cdot 0 + 0 \\cdot 1 = 0$ ✓.',
                'Contact check: $(0, 3)$ satisfies $y = 3$ ✓ and $x = 0$ ✓ — both lines anchored at the contact.',
              ],
              answer: 'Tangent y = 3; normal x = 0 (the y-axis); perpendicular by (1, 0)·(0, 1) = 0.',
            },
            {
              q: 'Find the tangent and the normal to x² + y² = 25 at the point (−3, 4), and confirm the normal passes through the origin.',
              solution: [
                'Point test: $9 + 16 = 25$ — on the circle ✓.',
                'Tangent by $T = 0$: $-3x + 4y = 25$; at the point it reads $9 + 16 = 25$ ✓.',
                'Normal by (4.22): through $(-3, 4)$ and the centre $(0, 0)$: slope $-4/3$, equation $y = -\\tfrac{4}{3}x$, i.e. $4x + 3y = 0$.',
                'Engine check: $4(-3) + 3(4) = 0$ ✓ — the pinned witness E6.',
                'Perpendicularity: tangent direction $(4, 3)$ against normal direction $(3, -4)$: $12 - 12 = 0$ ✓.',
              ],
              answer: 'Tangent −3x + 4y = 25; normal 4x + 3y = 0 through the origin; perpendicular by (4, 3)·(3, −4) = 0.',
            },
            {
              q: 'Determine every tangent of slope 2 to the circle x² + y² = 9, and give the contact point of each.',
              solution: [
                'Touch condition (4.23): $c_0^2 = 9(1 + 4) = 45$, so $c_0 = \\pm 3\\sqrt{5} \\approx \\pm 6.7082$.',
                'The tangents: $y = 2x + 3\\sqrt{5}$ and $y = 2x - 3\\sqrt{5}$, i.e. $2x - y \\pm 3\\sqrt{5} = 0$.',
                'Distance check: $|c_0|/\\sqrt{1 + m^2} = 3\\sqrt{5}/\\sqrt{5} = 3 = r$ ✓ for each.',
                'Contacts are the feet of the perpendiculars from the origin: $\\left(-\\tfrac{m c_0}{1 + m^2}, \\tfrac{c_0}{1 + m^2}\\right)$ — for $c_0 = 3\\sqrt{5}$: $\\left(-\\tfrac{6\\sqrt{5}}{5}, \\tfrac{3\\sqrt{5}}{5}\\right) \\approx (-2.6833, 1.3416)$; for $c_0 = -3\\sqrt{5}$: $\\left(\\tfrac{6\\sqrt{5}}{5}, -\\tfrac{3\\sqrt{5}}{5}\\right) \\approx (2.6833, -1.3416)$.',
                'Contact check: $\\tfrac{36 \\cdot 5}{25} + \\tfrac{9 \\cdot 5}{25} = \\tfrac{225}{25} = 9$ ✓ — both feet on the circle, diametrically opposite.',
              ],
              answer: 'y = 2x ± 3√5, i.e. 2x − y ± 3√5 = 0; contacts ≈ (−2.6833, 1.3416) and (2.6833, −1.3416).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the slopes and equations of the two tangents drawn from (5, 0) to x² + y² = 9, and compute the angle between them.',
              solution: [
                'Eligibility: $S_1 = 25 - 9 = 16 > 0$ — outside, $PC = 5$, tangent length $\\sqrt{16} = 4$.',
                'Slope quadratic (4.24): $(25 - 9) m^2 - 2 \\cdot 5 \\cdot 0 \\cdot m + (0 - 9) = 16 m^2 - 9 = 0$, so $m = \\pm 3/4$.',
                'Tangents through $(5, 0)$: $y = \\tfrac{3}{4}(x - 5)$ → $3x - 4y - 15 = 0$, and $y = -\\tfrac{3}{4}(x - 5)$ → $3x + 4y - 15 = 0$.',
                'Distance check: $15/\\sqrt{9 + 16} = 15/5 = 3 = r$ ✓ for each — both are genuine tangents.',
                'Angle: $\\sin(\\theta/2) = r/PC = 3/5 = 0.6$, so $\\theta/2 \\approx 36.87°$ and $\\theta \\approx 73.74°$.',
                'Contacts: $(1.8, -2.4)$ and $(1.8, 2.4)$ — on the circle ($3.24 + 5.76 = 9$ ✓) and symmetric about the x-axis.',
              ],
              answer: 'm = ±3/4; tangents 3x − 4y − 15 = 0 and 3x + 4y − 15 = 0; angle θ ≈ 73.74°.',
            },
            {
              q: 'From P(5, 12), tangents are drawn to x² + y² = 25. Compute S₁, the tangent length and PC, name the right triangle they form, and exhibit both contact points and the chord of contact.',
              figures: [
                {
                  caption: 'The 5-12-13 tangent triangle from P(5, 12) to x² + y² = 25: the vertical tangent x = 5 drops 12 units to its contact A(5, 0), the second tangent reaches B ≈ (−3.52, 3.55), the dashed hypotenuse OP measures 13 and the radius leg 5 — right-angled at A. The dashed amber chord of contact 5x + 12y = 25 joins A and B and sits at distance 25/13 ≈ 1.9231 from the origin.',
                  svg: cg403QF1(
                    'Solution diagram: the 5-12-13 tangent triangle from the point (5, 12) to the circle x² + y² = 25, with both contact points and the chord of contact 5x + 12y = 25',
                    'A coordinate frame with the blue circle x² + y² = 25 centred at the origin and the ringed amber external point P(5, 12). The solid green vertical tangent x = 5 drops from P through the violet contact A(5, 0), labelled PA = 12; the second solid green tangent runs from P to the violet contact B ≈ (−3.52, 3.55). The dashed violet hypotenuse OP is labelled 13 and the amber radius OA is labelled r = 5, with a red right-angle mark at A. The dashed amber chord of contact 5x + 12y = 25 joins the two contacts, and the base panel records S₁ = 144, tangent length 12 and the 5-12-13 read.',
                  ),
                },
              ],
              solution: [
                'Census: $S_1 = 25 + 144 - 25 = 144 > 0$ — outside.',
                'Distance and length: $PC = \\sqrt{25 + 144} = 13$, tangent length $\\sqrt{S_1} = \\sqrt{144} = 12$ — and $5^2 + 12^2 = 13^2$: the contact triangle P–A–O is the 5-12-13 triple, right-angled at the contact.',
                'Chord of contact (4.27): $5x + 12y = 25$ — one line through both contacts.',
                'Contacts: the vertical tangent $x = 5$ from P touches at $A(5, 0)$ (check: $25 + 0 = 25$ ✓, and $5 \\cdot 5 + 12 \\cdot 0 = 25$ ✓); the second contact is $B \\approx (-3.52, 3.55)$, satisfying both $5x + 12y = 25$ and $x^2 + y^2 = 25$ ✓.',
                'Reality test (4.28): the chord sits at distance $25/\\sqrt{169} = 25/13 \\approx 1.9231 < 5$ from the origin — a true chord, cutting the circle at exactly A and B.',
              ],
              answer: 'S₁ = 144, tangent length 12, PC = 13 — the 5-12-13 triangle; chord of contact 5x + 12y = 25 with contacts A(5, 0) and B ≈ (−3.52, 3.55).',
            },
            {
              q: 'Write the chord of contact of the tangents from (1, 7) to x² + y² = 9, verify it really cuts the circle, and find both contact points.',
              solution: [
                'Chord of contact (4.27): $x + 7y = 9$.',
                'Eligibility for the POINT: $S_1 = 1 + 49 - 9 = 41 > 0$ — outside, tangent length $\\sqrt{41} \\approx 6.4031$.',
                'Reality test for the CHORD: distance from the origin $= 9/\\sqrt{1 + 49} = 9/\\sqrt{50} \\approx 1.2728 < 3$ — it cuts ✓.',
                'Contacts: substitute $x = 9 - 7y$ into $x^2 + y^2 = 9$: $50 y^2 - 126 y + 72 = 0$, i.e. $25 y^2 - 63 y + 36 = 0$, so $y = \\tfrac{63 \\pm 3\\sqrt{41}}{50} \\approx 1.6442, 0.8758$.',
                'Then $x = 9 - 7y$ gives the contacts $(-2.509, 1.644)$ and $(2.869, 0.876)$ — on the chord ✓ and on the circle ✓ (the mirror image of witness W4, with the roles of x and y exchanged).',
              ],
              answer: 'Chord of contact x + 7y = 9, distance 9/√50 ≈ 1.2728 < 3; contacts ≈ (−2.509, 1.644) and (2.869, 0.876).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'For the slope m = 3/4, find both tangents to x² + y² = 25, verify the touch condition, identify both contact points, and show each contact radius is perpendicular to its tangent.',
              figures: [
                {
                  caption: 'The two slope-3/4 tangents 3x − 4y + 25 = 0 and 3x − 4y − 25 = 0 on x² + y² = 25, each with its radius drawn from the origin and a red right-angle mark at its contact — (−3, 4) above, (3, −4) below. The faint dashed diameter of slope −4/3 runs through both contacts and the origin, and the panel restates the touch condition (25/4)² = 625/16 = 25 · (25/16): two roots, two tangents, two perpendicular radii.',
                  svg: cg403QF2(
                    'Solution diagram: both slope-m = 3/4 tangents to x² + y² = 25 with right-angle marks at the contacts (−3, 4) and (3, −4) and the touch-condition census',
                    'A coordinate frame with the blue circle x² + y² = 25 centred at the origin. Two solid green parallel tangents of slope 3/4 — 3x − 4y + 25 = 0 and 3x − 4y − 25 = 0 — touch at the violet points (−3, 4) and (3, −4), each with its amber radius from the origin and a red right-angle mark where radius meets tangent. A faint dashed grey diameter of slope −4/3 passes through both contacts and the origin. The base panel states the touch condition c₀² = a²(1 + m²) with the census (25/4)² = 625/16 = 25 · (25/16).',
                  ),
                },
              ],
              solution: [
                'Touch condition (4.23): $c_0^2 = 25(1 + 9/16) = 25 \\cdot \\tfrac{25}{16} = \\tfrac{625}{16}$, so $c_0 = \\pm \\tfrac{25}{4}$.',
                'Tangents: $y = \\tfrac{3}{4} x \\pm \\tfrac{25}{4}$, standardising to $3x - 4y \\pm 25 = 0$.',
                'Distance check: $|c_0|/\\sqrt{1 + 9/16} = \\tfrac{25}{4} \\cdot \\tfrac{4}{5} = 5 = r$ ✓ for each.',
                'Contacts: the feet of the perpendiculars from the origin are $(-3, 4)$ for $3x - 4y + 25 = 0$ and $(3, -4)$ for $3x - 4y - 25 = 0$ — both on the circle ($9 + 16 = 25$ ✓) and each on its own line ✓.',
                'Perpendicularity: the radius to $(-3, 4)$ has direction $(-3, 4)$, the tangent direction is $(4, 3)$: $-12 + 12 = 0$ ✓; the same census at $(3, -4)$ gives $(3, -4) \\cdot (4, 3) = 12 - 12 = 0$ ✓.',
                'Structure: the two contacts are diametrically opposite on the diameter $y = -\\tfrac{4}{3} x$ of slope $-4/3$ — perpendicular to the whole tangent family, exactly as the figure shows.',
              ],
              answer: 'Tangents 3x − 4y ± 25 = 0 with contacts (−3, 4) and (3, −4); the touch condition reads 625/16 = 625/16, and both contact radii are perpendicular to their tangents.',
            },
            {
              q: 'Show that the tangents from (3, 3) to x² + y² = 9 are perpendicular, by the pair machine SS₁ = T², by the angle formula, and by the director circle.',
              solution: [
                'The pair machine: $S_1 = 9 + 9 - 9 = 9$, $T = 3x + 3y - 9$; the pair is $9(x^2 + y^2 - 9) = (3x + 3y - 9)^2$, which simplifies to $xy - 3x - 3y + 9 = 0$, i.e. $(x - 3)(y - 3) = 0$.',
                'The pair is therefore $x = 3$ and $y = 3$ — one vertical, one horizontal: perpendicular by inspection, touching at $(3, 0)$ and $(0, 3)$ respectively.',
                'The angle formula: $\\sin(\\theta/2) = r/PC = 3/\\sqrt{18} = 1/\\sqrt{2}$, so $\\theta/2 = 45°$ and $\\theta = 90°$ ✓.',
                'The director circle: $9 + 9 = 18$, so $(3, 3)$ sits on $x^2 + y^2 = 2 \\cdot 9$ — the locus of perpendicular-tangent points (witness W6), which GUARANTEES the right angle before any line is computed.',
                'Note the slope form’s blind spot here: $x_1^2 - a^2 = 0$ collapses the quadratic to $-18m = 0$, catching only $m = 0$ — the vertical member $x = 3$ is invisible to slopes and needs the pair machine or the two-point form.',
              ],
              answer: 'The pair is (x − 3)(y − 3) = 0, i.e. x = 3 and y = 3 — perpendicular; sin(θ/2) = 1/√2 gives θ = 90°, and (3, 3) lies on the director circle x² + y² = 18.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Build the joint equation of the pair of tangents from (7, 1) to x² + y² = 9 by SS₁ = T², expand it, and read back the two tangent lines with their slopes.',
              solution: [
                'Ingredients: $S = x^2 + y^2 - 9$, $S_1 = 49 + 1 - 9 = 41$, $T = 7x + y - 9$.',
                'The pair: $41(x^2 + y^2 - 9) = (7x + y - 9)^2$ — witness W3 verbatim.',
                'Expand: $41 x^2 + 41 y^2 - 369 = 49 x^2 + y^2 + 81 + 14xy - 126x - 18y$; collecting and dividing by $-2$: $4x^2 + 7xy - 20y^2 - 63x - 9y + 225 = 0$.',
                'Through-test: at $(7, 1)$ the joint equation reads $196 + 49 - 20 - 441 - 9 + 225 = 0$ ✓ — P lies on its own pair.',
                'Read back the slopes: each tangent is $y - 1 = m(x - 7)$, and the touch condition $(1 - 7m)^2 = 9(1 + m^2)$ reproduces $20m^2 - 7m - 4 = 0$, so $m = \\tfrac{7 \\pm 3\\sqrt{41}}{40} \\approx 0.6552, -0.3052$ — the same two lines the slope quadratic delivered.',
                'Touch check for one root: $|1 - 7(0.6552)|/\\sqrt{1 + 0.6552^2} = 3.5864/1.1955 \\approx 3.000 = r$ ✓ (the tiny excess is rounding; exactly $(1 - 7m)^2 = 9(1 + m^2)$ holds).',
              ],
              answer: '41(x² + y² − 9) = (7x + y − 9)², expanding to 4x² + 7xy − 20y² − 63x − 9y + 225 = 0; the tangents have slopes (7 ± 3√41)/40 ≈ 0.6552 and −0.3052 through (7, 1).',
            },
            {
              q: 'Find the director circle of the workhorse C: x² + y² − 4x + 2y − 20 = 0 in both compact and expanded form, exhibit a point on it, and verify the perpendicularity property there.',
              solution: [
                'Census of C: centre $(2, -1)$, $r = 5$, $g = -2$, $f = 1$, $c = -20$.',
                'Director circle by (4.30): $(x - 2)^2 + (y + 1)^2 = 2(g^2 + f^2 - c) = 2(4 + 1 + 20) = 50$.',
                'Expanded: $x^2 + y^2 - 4x + 2y + 5 = 50$, i.e. $x^2 + y^2 - 4x + 2y - 45 = 0$ — concentric with C, radius $\\sqrt{50} \\approx 7.0711 = 5\\sqrt{2}$.',
                'A point on it: $(2 + 5\\sqrt{2}, -1)$ — the compact form reads $(5\\sqrt{2})^2 + 0 = 50$ ✓.',
                'Perpendicularity there: $PC = \\sqrt{50}$, so $\\sin(\\theta/2) = 5/\\sqrt{50} = 1/\\sqrt{2}$, giving $\\theta/2 = 45°$ and $\\theta = 90°$ ✓ — the defining property.',
                'Bonus read: the tangent length from that point is $\\sqrt{S_1} = \\sqrt{50 - 25} = 5$ — on the director circle the tangent length always equals the original radius.',
              ],
              answer: 'Director circle (x − 2)² + (y + 1)² = 50, i.e. x² + y² − 4x + 2y − 45 = 0; at (2 + 5√2, −1) the tangents meet at 90° and each has length 5.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Investigate the point (4, 2) against the workhorse C: x² + y² − 4x + 2y − 20 = 0. Compute S₁ and PC, force the slope quadratic and its discriminant, run the pair machine, and deliver the final honest verdict on tangents from this point.',
              solution: [
                'Position: $S_1 = 16 + 4 - 16 + 4 - 20 = -12 < 0$ — inside; $PC^2 = S_1 + r^2 = 13$, $PC = \\sqrt{13} \\approx 3.6056 < 5$ ✓.',
                'Force the slope quadratic: a line of slope $m$ through $(4, 2)$ is $mx - y + (2 - 4m) = 0$; tangency demands $\\tfrac{|2m + 1 + 2 - 4m|}{\\sqrt{1 + m^2}} = 5$, i.e. $(3 - 2m)^2 = 25(1 + m^2)$.',
                'Expand: $9 - 12m + 4m^2 = 25 + 25m^2$ → $21m^2 + 12m + 16 = 0$; discriminant $144 - 4 \\cdot 21 \\cdot 16 = -1200 < 0$ — no real slope exists.',
                'Run the pair machine anyway: $S S_1 = T^2$ with $S_1 = -12$, $T = 2x + 3y - 26$ gives $(2x + 3y - 26)^2 + 12(x^2 + y^2 - 4x + 2y - 20) = 0$, i.e. $16x^2 + 12xy + 21y^2 - 152x - 132y + 436 = 0$.',
                'Verdict on the pair: the quadratic part has $h^2 - ab = 36 - 336 = -300 < 0$ — an IMAGINARY pair (the lesson 3.3 trichotomy), not two real lines.',
                'Final honest report: from (4, 2) no real tangent can be drawn — negative $S_1$, negative discriminant, negative $h^2 - ab$; three machines, one refusal, no exceptions.',
              ],
              answer: 'S₁ = −12 (inside, PC = √13 ≈ 3.6056); the slope quadratic 21m² + 12m + 16 = 0 has discriminant −1200 < 0 and the pair machine yields an imaginary pair (h² − ab = −300 < 0) — no real tangents exist.',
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
      name: 'The tangent at a point (T = 0)',
      latex: 'x x_1 + y y_1 = a^2; \\quad x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0',
      note: 'Witnesses: 3x + 4y = 25 at (3, 4) on x² + y² = 25 (W1); 3x + 4y − 27 = 0 at (5, 3) on C (W5); 4x − 3y + 14 = 0 at (−2, 2) on C (E1).',
    },
    {
      kind: 'formula',
      name: 'The normal at a point',
      latex: '\\text{the line through } (x_1, y_1) \\text{ and } (-g, -f); \\quad x^2 + y^2 = a^2 \\Rightarrow y_1 x - x_1 y = 0',
      note: 'Always the radius produced, always through the centre: 4x − 3y = 0 at (3, 4) (W1); 4x − 3y − 11 = 0 at (5, 3) on C (W5); 3x + 4y − 2 = 0 at (−2, 2) on C (E1).',
    },
    {
      kind: 'formula',
      name: 'The slope form and the touch condition',
      latex: 'y = m x \\pm a\\sqrt{1 + m^2}; \\qquad c_0^2 = a^2 (1 + m^2)',
      note: 'Exactly two tangents per slope. Witness: m = 3/4 on x² + y² = 25 gives 3x − 4y ± 25 = 0 with contacts (−3, 4), (3, −4) (W2); y = 5 is the m = 0 tangent, contact (0, 5) (E4).',
    },
    {
      kind: 'formula',
      name: 'Tangents from an external point',
      latex: '(x_1^2 - a^2) m^2 - 2 x_1 y_1 m + (y_1^2 - a^2) = 0; \\qquad \\sin\\tfrac{\\theta}{2} = \\tfrac{r}{PC}; \\qquad S S_1 = T^2',
      note: 'Witnesses: from (7, 1) to x² + y² = 9 — slopes (7 ± 3√41)/40, θ ≈ 50.21°, pair 41(x² + y² − 9) = (7x + y − 9)² (W3); from (6, 0) — m = ±1/√3, θ = 60° (E2).',
    },
    {
      kind: 'formula',
      name: 'The chord of contact and the director circle',
      latex: 'x x_1 + y y_1 = a^2 \\;(T = 0); \\qquad d = \\tfrac{a^2}{\\sqrt{x_1^2 + y_1^2}}; \\qquad x^2 + y^2 = 2a^2; \\quad (x + g)^2 + (y + f)^2 = 2(g^2 + f^2 - c)',
      note: 'Witnesses: 7x + y = 9 at distance 9/√50 ≈ 1.2728 < 3, contacts x = (63 ± 3√41)/50 (W4); 5x + 12y = 25 at distance 25/13 ≈ 1.9231 (E3); director of x² + y² = 9 is x² + y² = 18 with witness (3, 3) (W6); director of C is (x − 2)² + (y + 1)² = 50.',
    },
  ],
}
