import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* DLD slate palette — the locked lesson palette, nothing outside it   */
/* ------------------------------------------------------------------ */
const cg202C = {
  ink: '#1e293b', // primary text, dark badge digits
  mid: '#334155', // second-level labels, computed values
  sec: '#64748b', // secondary labels, quiet axes
  light: '#94a3b8', // faint unit ticks, guides
  panel: '#e2e8f0', // tinted fills, the strip bands
  blue: '#2563eb', // structure strokes, the axes, the spine line
  green: '#059669', // drops, feet, verified distances
  violet: '#7c3aed', // accent: images, the parallel partner, concurrency
  amber: '#d97706', // key pinned values, gap arrows, boundaries
  red: '#dc2626', // right angles, verdicts, warnings
  white: '#ffffff', // badge discs and paint-order halos only
}
const cg202F = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg202 SVG helpers (plain text only — no $, minus is U+2212, no      */
/* carets; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)      */
/* ------------------------------------------------------------------ */
const cg202Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg202C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg202F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg202Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg202C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg202F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg202C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg202Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg202C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg202Dot = (x: number, y: number, color = cg202C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg202Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg202Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg202Circ = (cx: number, cy: number, r: number, color = cg202C.blue, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen; ccw = true flips to counterclockwise  */
const cg202Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = cg202C.amber, w = 1.8, ccw = false,
): string => {
  const pt = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = pt(a1)
  const [x2, y2] = pt(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const cg202Badge = (x: number, y: number, s: string, ring = cg202C.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${cg202C.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${cg202F}" font-size="11.5" fill="${cg202C.ink}" text-anchor="middle" font-weight="700">${s}</text>`

/** tag — the badge law for multi-character verdicts: pill h 30,         */
/** dark digit >= 10.5, colour carried by the 3px ring, white fill       */
const cg202Tag = (x: number, y: number, s: string, ring = cg202C.amber, size = 11.5): string => {
  const w = 16 + s.length * (size * 0.62)
  return `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - 15).toFixed(1)}" width="${w.toFixed(1)}" height="30" rx="15" fill="${cg202C.white}" stroke="${ring}" stroke-width="3"/>` +
    `<text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}" font-family="${cg202F}" font-size="${size}" fill="${cg202C.ink}" text-anchor="middle" font-weight="700" stroke="${cg202C.white}" stroke-width="3" paint-order="stroke">${s}</text>`
}

const cg202RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = cg202C.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg202Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg202Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg202C.amber, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg202Line(sx, sy, ex, ey, color, w, dash) + cg202Head(x2, y2, ux, uy, color) +
    (both ? cg202Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg202Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the angle fan: y = 2x and y = −3x meet at O;       */
/* arcs for both inclinations, the 45° acute angle and the 135°        */
/* supplement; O (250, 320), u = 50, true to scale                     */
/* ------------------------------------------------------------------ */
const cg202F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 320, u = 50
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE ANGLE FAN — SLOPES 2 AND −3 MEET AT 45° (AND ITS SUPPLEMENT 135°)', 13, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(40, OY, 700, OY, cg202C.blue, 2.8))
  p.push(cg202Head(704, OY, 1, 0, cg202C.blue))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.blue, 2.8))
  p.push(cg202Head(OX, 56, 0, -1, cg202C.blue))
  p.push(cg202Txt(712, OY + 5, 'X', 12.5, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(236, 68, 'Y', 12.5, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4.5))
  p.push(cg202Txt(238, OY + 18, 'O', 12.5, cg202C.ink, 'end', '700'))
  // the two lines through O: ℓ₁ slope 2, ℓ₂ slope −3
  p.push(cg202Line(X(-1.1), Y(-2.2), X(2.6), Y(5.2), cg202C.green, 2.8))
  p.push(cg202Txt(392, 66, 'ℓ₁: y = 2x  (m₁ = 2)', 12, cg202C.green, 'start', '700'))
  p.push(cg202Line(X(-1.733), Y(5.2), X(0.733), Y(-2.2), cg202C.violet, 2.8))
  p.push(cg202Txt(56, 96, 'ℓ₂: y = −3x  (m₂ = −3)', 12, cg202C.violet, 'start', '700'))
  // witness points on each line
  p.push(cg202Dot(X(1), Y(2), cg202C.green, 4.5))
  p.push(cg202Txt(X(1) + 12, Y(2) - 4, 'A (1, 2)', 11.5, cg202C.ink, 'start', '700'))
  p.push(cg202Dot(X(-1), Y(3), cg202C.violet, 4.5))
  p.push(cg202Txt(X(-1) - 12, Y(3) - 4, 'B (−1, 3)', 11.5, cg202C.ink, 'end', '700'))
  // inclination arcs from the +x direction
  p.push(cg202Arc(OX, OY, 34, 0, -63.4349, cg202C.green, 1.8, true))
  p.push(cg202Txt(296, 296, '63.4349°', 10.5, cg202C.green, 'start'))
  p.push(cg202Arc(OX, OY, 34, 0, 71.5651, cg202C.violet, 1.8))
  p.push(cg202Txt(292, 356, '71.5651°', 10.5, cg202C.violet, 'start'))
  // the acute angle 45° between ℓ₁'s right ray and ℓ₂'s left ray
  p.push(cg202Arc(OX, OY, 70, -63.4349, -108.4349, cg202C.amber, 2.4, true))
  p.push(cg202Halo(258, 224, 'θ = 45°', 12, cg202C.ink, 'middle', '700'))
  // the supplementary 135° between the two rightward rays
  p.push(cg202Arc(OX, OY, 98, -63.4349, 71.5651, cg202C.sec, 1.8))
  p.push(cg202Halo(366, 330, '135°', 11.5, cg202C.mid, 'middle', '700'))
  // footnotes
  p.push(cg202Txt(380, 448, 'tan θ = |(m₁ − m₂)/(1 + m₁m₂)| = |(2 − (−3))/(1 + 2·(−3))| = |5/(−5)| = 1 → θ = 45° — Equation (2.7)', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 464, 'the formula returns the ACUTE angle: the four angles at the crossing are 45°, 135°, 45°, 135° — same two lines, other ray', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 480, 'the denominator 1 + m₁m₂ = 1 − 6 = −5 is not zero, so the pair is neither parallel (m₁ = m₂) nor perpendicular (m₁m₂ = −1)', 10.5, cg202C.green, 'middle'))
  return cg202Svg(760, 492, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the distance drop: P(1,2) against L: 3x+4y=12;     */
/* triangle ABP with intercepts A(4,0), B(0,3), foot M(1.12, 2.16);    */
/* the two-area decomposition priced on the figure; O (150,350),       */
/* u = 60, true to scale                                               */
/* ------------------------------------------------------------------ */
const cg202F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 350, u = 60
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  const A: [number, number] = [X(4), Y(0)]
  const B: [number, number] = [X(0), Y(3)]
  const P: [number, number] = [X(1), Y(2)]
  const M: [number, number] = [X(1.12), Y(2.16)]
  p.push(cg202Txt(380, 16, 'THE DISTANCE DROP — ONE TRIANGLE, TWO AREA COMPUTATIONS, d = 1/5', 13, cg202C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg202Line(50, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 420, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(140, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(138, OY + 18, 'O', 12, cg202C.ink, 'end', '700'))
  // the intercept triangle ABP
  p.push(cg202Poly([A, B, P], cg202C.panel, 0.7, cg202C.blue, 2.2))
  // the spine line L through A and B
  p.push(cg202Line(X(-0.8), Y(3.6), X(5.0), Y(-0.75), cg202C.blue, 2.8))
  p.push(cg202Halo(126, 122, 'L: 3x + 4y = 12', 12, cg202C.blue, 'start', '700'))
  // the perpendicular drop PM (the distance d)
  p.push(cg202Line(P[0], P[1], M[0], M[1], cg202C.green, 3.4))
  const ux = 0.8, uy = 0.6 // L's screen direction (math direction (4,-3))
  const vx = -0.6, vy = 0.8 // M -> P unit direction
  p.push(cg202RA(M[0], M[1], ux, uy, vx, vy, 8, cg202C.red))
  // points and labels
  p.push(cg202Dot(A[0], A[1], cg202C.blue, 4.5))
  p.push(cg202Txt(A[0] + 10, A[1] + 18, 'A (4, 0)', 11.5, cg202C.ink, 'start', '700'))
  p.push(cg202Dot(B[0], B[1], cg202C.blue, 4.5))
  p.push(cg202Txt(B[0] - 10, B[1] - 8, 'B (0, 3)', 11.5, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(P[0], P[1], cg202C.ink, 5.5))
  p.push(cg202Txt(P[0] - 14, P[1] + 8, 'P (1, 2)', 12.5, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(M[0], M[1], cg202C.green, 5))
  p.push(cg202Halo(M[0] + 40, M[1] - 12, 'M (1.12, 2.16) — the foot', 11, cg202C.green, 'start', '700'))
  // the two area readings
  p.push(cg202Halo(300, 262, 'AB = 5 — the 3-4-5 hypotenuse', 11.5, cg202C.mid, 'middle', '700'))
  p.push(cg202Halo(330, 288, 'Area = ½ · AB · PM = ½ · 5 · d', 11.5, cg202C.green, 'middle', '700'))
  p.push(cg202Halo(330, 306, 'shoelace Area = ½ |−4 + 3 + 0| = 0.5', 11.5, cg202C.violet, 'middle', '700'))
  p.push(cg202Halo(430, 180, 'PM = d = 1/5 = 0.2', 11.5, cg202C.amber, 'middle', '700'))
  p.push(cg202Line(400, 186, 390, 200, cg202C.light, 1.4, '3 3'))
  p.push(cg202Halo(196, 196, 'L(P) = −1 < 0', 10.5, cg202C.red, 'middle', '700'))
  // footnotes
  p.push(cg202Txt(380, 432, 'the two area expressions of the SAME triangle ABP: ½·AB·d = ½·5·d and the shoelace 0.5 → ½·5·d = 0.5 → d = 1/5 = 0.2000000', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 448, 'the 3-4-5 fingerprint: AB = √((4−0)² + (0−3)²) = √(16 + 9) = 5 — the coefficients (3, 4) of L hide the hypotenuse', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 464, 'L(P) = 3·1 + 4·2 − 12 = −1 < 0: P sits on the origin side of L, and the formula strips the sign — |−1|/√(3² + 4²)', 10.5, cg202C.red, 'middle'))
  return cg202Svg(760, 476, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the parallel strip: L: 3x+4y=12 vs L′: 3x+4y=3;    */
/* the origin perpendicular splits into 0.6 + 1.8; gap arrow 9/5;      */
/* O (150,350), u = 62, true to scale                                  */
/* ------------------------------------------------------------------ */
const cg202F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 350, u = 62
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE PARALLEL GAP — |c′ − c|/√(a² + b²) = 9/5 = 1.8, TRUE TO SCALE', 13, cg202C.ink, 'middle', '700'))
  // the strip band between the two parallels
  p.push(cg202Poly([[57, 94.3], [531.3, 450], [358.7, 460], [57, 233.8]], cg202C.panel, 0.85, 'none', 0))
  // axes (quiet)
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(140, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(138, OY + 18, 'O', 12, cg202C.ink, 'end', '700'))
  // the two parallels
  p.push(cg202Line(57, 94.3, 531.3, 450, cg202C.blue, 2.8))
  p.push(cg202Line(57, 233.8, 358.7, 460, cg202C.violet, 2.6))
  p.push(cg202Halo(430, 396, 'L: 3x + 4y = 12', 12, cg202C.blue, 'start', '700'))
  p.push(cg202Halo(60, 430, 'L′: 3x + 4y = 3', 12, cg202C.violet, 'start', '700'))
  // the origin perpendicular to L (length 2.4) and to L′ (length 0.6)
  const FOOT_L: [number, number] = [X(1.44), Y(1.92)]
  const FOOT_P: [number, number] = [X(0.36), Y(0.48)]
  p.push(cg202Line(OX, OY, FOOT_L[0], FOOT_L[1], cg202C.green, 2.6))
  p.push(cg202Line(OX, OY, FOOT_P[0], FOOT_P[1], cg202C.green, 2))
  p.push(cg202Dot(FOOT_L[0], FOOT_L[1], cg202C.green, 5))
  p.push(cg202Dot(FOOT_P[0], FOOT_P[1], cg202C.violet, 5))
  // the gap arrow between the two feet
  p.push(cg202Arrow(FOOT_P[0], FOOT_P[1], FOOT_L[0], FOOT_L[1], cg202C.amber, 2.6, '', true))
  // labels
  p.push(cg202Halo(255, 300, 'd(O, L) = 12/5 = 2.4', 11, cg202C.green, 'start', '700'))
  p.push(cg202Halo(178, 340, 'd(O, L′) = 3/5 = 0.6', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Halo(250, 262, 'gap = 9/5 = 1.8', 11.5, cg202C.amber, 'start', '700'))
  p.push(cg202Halo(100, 394, 'the strip 3 ≤ 3x + 4y ≤ 12', 11, cg202C.mid, 'start', '700'))
  // unit ticks
  for (const k of [1, 2, 3, 4, 5, 6]) {
    p.push(cg202Line(OX + k * u, OY - 4, OX + k * u, OY + 4, cg202C.light, 1.5))
    p.push(cg202Txt(OX + k * u, OY + 20, `${k}`, 10.5, cg202C.light, 'middle'))
  }
  // footnotes
  p.push(cg202Halo(380, 452, 'the c′ − c machine: same a and b on both lines, so the gap is |12 − 3|/√(3² + 4²) = 9/5 = 1.8000000 — Equation (2.9)', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Halo(380, 468, 'the ray check: d(O, L) = 2.4 and d(O, L′) = 0.6 along the SAME normal, and 2.4 − 0.6 = 1.8 — the machine agrees with the picture', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 484, 'the band between the parallels is where 3 ≤ 3x + 4y ≤ 12; every perpendicular walk across it costs exactly 9/5', 10.5, cg202C.green, 'middle'))
  return cg202Svg(760, 496, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the foot + image construction: P(1,2), M the foot, */
/* Q the image, mirror-symmetric about L; LOCAL VIEW at 460 px per     */
/* unit, window x ∈ [0.60, 2.25], y ∈ [1.80, 2.80], true to scale      */
/* ------------------------------------------------------------------ */
const cg202F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const u = 460
  const X = (x: number): number => (x - 0.6) * u
  const Y = (y: number): number => (2.8 - y) * u
  const P: [number, number] = [X(1), Y(2)]
  const M: [number, number] = [X(1.12), Y(2.16)]
  const Q: [number, number] = [X(1.24), Y(2.32)]
  p.push(cg202Txt(380, 16, 'THE FOOT AND THE IMAGE — P, M, Q IN MIRROR SYMMETRY ABOUT L (460 px PER UNIT)', 13, cg202C.ink, 'middle', '700'))
  // faint orientation guides
  p.push(cg202Line(0, Y(2), P[0], Y(2), cg202C.light, 1.4, '4 4'))
  p.push(cg202Line(P[0], Y(2), P[0], 48, cg202C.light, 1.4, '4 4'))
  p.push(cg202Txt(24, Y(2) - 6, 'y = 2', 10.5, cg202C.light, 'start'))
  p.push(cg202Txt(P[0], 40, 'x = 1', 10.5, cg202C.light, 'middle'))
  // the spine line L
  p.push(cg202Line(X(0.6), Y(2.55), X(1.6), Y(1.8), cg202C.blue, 3))
  p.push(cg202Halo(20, 96, 'L: 3x + 4y = 12', 12.5, cg202C.blue, 'start', '700'))
  // the double step P -> M -> Q
  p.push(cg202Arrow(P[0], P[1], M[0], M[1], cg202C.green, 2.6))
  p.push(cg202Arrow(M[0], M[1], Q[0], Q[1], cg202C.violet, 2.6))
  // right angle at M between L and the step
  p.push(cg202RA(M[0], M[1], 0.8, 0.6, 0.6, -0.8, 10, cg202C.red))
  // points and labels
  p.push(cg202Dot(P[0], P[1], cg202C.ink, 6))
  p.push(cg202Txt(P[0] - 12, P[1] + 16, 'P (1, 2)', 12.5, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(M[0], M[1], cg202C.green, 5.5))
  p.push(cg202Txt(M[0] + 20, M[1] - 2, 'M (28/25, 54/25)', 11.5, cg202C.green, 'start', '700'))
  p.push(cg202Txt(M[0] + 20, M[1] + 14, 'the foot = (1.12, 2.16)', 10.5, cg202C.green, 'start', '600'))
  p.push(cg202Dot(Q[0], Q[1], cg202C.violet, 6))
  p.push(cg202Txt(Q[0] + 16, Q[1] - 4, 'Q (31/25, 58/25)', 11.5, cg202C.violet, 'start', '700'))
  p.push(cg202Txt(Q[0] + 16, Q[1] + 12, 'the image = (1.24, 2.32)', 10.5, cg202C.violet, 'start', '600'))
  // step labels
  p.push(cg202Halo(150, 320, 'PM = 0.2', 11, cg202C.green, 'end', '700'))
  p.push(cg202Halo(252, 246, 'MQ = 0.2', 11, cg202C.violet, 'end', '700'))
  p.push(cg202Line(560, 158, 330, 250, cg202C.light, 1.4, '3 3'))
  p.push(cg202Tag(590, 150, 'λ = 1/25 = 0.04', cg202C.amber))
  // footnotes
  p.push(cg202Txt(380, 420, 'λ = −(3·1 + 4·2 − 12)/(3² + 4²) = −(−1)/25 = 1/25 = 0.04; the foot walk is λ(a, b) = (3/25, 4/25) = (0.12, 0.16) — Equation (2.10)', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 436, 'the image doubles the step: Q = P + 2λ(a, b); the midpoint of P and Q is M — the mirror symmetry certificate', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 452, 'the mirror flips the sign: L(P) = −1, L(Q) = +1 — same magnitude, opposite sides; PM = MQ = 1/5 = 0.2, true to scale', 10.5, cg202C.green, 'middle'))
  return cg202Svg(760, 464, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the side-sign map: 3x−4y−8=0 divides the plane;    */
/* L(3,4) = −15 (with O) vs L(2,−6) = +22; tinted half-planes, tags;   */
/* O (400,250), u = 34, true to scale                                  */
/* ------------------------------------------------------------------ */
const cg202F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 400, OY = 250, u = 34
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE SIDE-SIGN MAP — L(x, y) = 3x − 4y − 8 SPLITS THE PLANE IN TWO', 13, cg202C.ink, 'middle', '700'))
  // half-plane tints (line crosses bottom at (197,470) and right edge at (760,47.75))
  p.push(cg202Poly([[0, 0], [760, 0], [760, 47.8], [197, 470], [0, 470]], cg202C.blue, 0.08, 'none', 0))
  p.push(cg202Poly([[197, 470], [760, 47.8], [760, 470]], cg202C.amber, 0.12, 'none', 0))
  // axes (quiet)
  p.push(cg202Line(40, OY, 720, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 440, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(728, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(392, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(388, OY + 18, 'O (L = −8)', 11, cg202C.ink, 'end', '700'))
  // the line
  p.push(cg202Line(197, 470, 760, 47.8, cg202C.blue, 2.8))
  p.push(cg202Halo(548, 196, 'L: 3x − 4y − 8 = 0', 12, cg202C.blue, 'start', '700'))
  // witness points and tags
  p.push(cg202Dot(X(3), Y(4), cg202C.ink, 5.5))
  p.push(cg202Txt(X(3) + 12, Y(4) - 4, 'P₁ (3, 4)', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Tag(580, 150, 'L(3, 4) = −15', cg202C.blue))
  p.push(cg202Line(560, 160, 522, 128, cg202C.light, 1.4, '3 3'))
  p.push(cg202Dot(X(2), Y(-6), cg202C.ink, 5.5))
  p.push(cg202Txt(X(2) + 12, Y(-6) - 18, 'P₂ (2, −6)', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Line(576, 428, 546, 448, cg202C.light, 1.4, '3 3'))
  p.push(cg202Tag(600, 420, 'L(2, −6) = +22', cg202C.amber))
  // region titles
  p.push(cg202Halo(160, 120, 'the L < 0 side — with O and P₁', 11.5, cg202C.blue, 'middle', '700'))
  p.push(cg202Halo(620, 396, 'the L > 0 side', 11.5, cg202C.amber, 'middle', '700'))
  // footnotes
  p.push(cg202Halo(380, 452, 'the census: L(3, 4) = 9 − 16 − 8 = −15 and L(2, −6) = 6 + 24 − 8 = +22 — signs disagree, so P₁ and P₂ are on OPPOSITE sides (Equation (2.11))', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Halo(380, 468, 'the origin shares P₁’s side: L(0, 0) = −8 — every point off the line is on exactly one side, and the line itself is L = 0', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 484, 'the above/below shortcut needs b > 0: for ax + by + c = 0 with b > 0, L > 0 means above; here b = −4 < 0 flips it — L > 0 is the BELOW side', 10.5, cg202C.amber, 'middle'))
  return cg202Svg(760, 496, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the strip region |3x+4y−12| < 2.5 between          */
/* 3x+4y=9.5 and 3x+4y=14.5; witnesses in / on / out; O (150,360),     */
/* u = 62, true to scale                                               */
/* ------------------------------------------------------------------ */
const cg202F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 360, u = 62
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE STRIP — |3x + 4y − 12| < 2.5 IS THE BAND BETWEEN 3x + 4y = 9.5 AND 14.5', 13, cg202C.ink, 'middle', '700'))
  // the strip band
  p.push(cg202Poly([[57, 65.5], [583.1, 460], [479.6, 460], [57, 143]], cg202C.panel, 0.9, 'none', 0))
  // axes (quiet)
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(140, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(138, OY + 18, 'O', 12, cg202C.ink, 'end', '700'))
  // boundary lines (dashed) and the midline L (solid)
  p.push(cg202Line(57, 65.5, 583.1, 460, cg202C.amber, 2.4, '7 5'))
  p.push(cg202Line(57, 143, 479.6, 460, cg202C.amber, 2.4, '7 5'))
  p.push(cg202Line(57, 104.3, 603.2, 460, cg202C.blue, 2.8))
  p.push(cg202Halo(60, 56, '3x + 4y = 14.5', 11, cg202C.amber, 'start', '700'))
  p.push(cg202Halo(64, 168, '3x + 4y = 9.5', 11, cg202C.amber, 'start', '700'))
  p.push(cg202Halo(498, 392, 'L: 3x + 4y = 12 (the midline)', 11, cg202C.blue, 'start', '700'))
  // the true perpendicular width arrow between the boundaries
  p.push(cg202Arrow(X(3), Y(0.125), X(3.6), Y(0.925), cg202C.amber, 2.4, '', true))
  p.push(cg202Halo(390, 318, 'width 5/5 = 1.0 (0.5 each side)', 10.5, cg202C.amber, 'start', '700'))
  // witnesses
  p.push(cg202Dot(X(1), Y(2), cg202C.green, 5))
  p.push(cg202Halo(214, 232, 'P (1, 2): |L| = 1 < 2.5 — in', 11, cg202C.green, 'start', '700'))
  p.push(cg202Dot(X(2), Y(1), cg202C.green, 4.5))
  p.push(cg202Halo(286, 300, '(2, 1): |L| = 2 < 2.5 — in', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Dot(X(4), Y(0), cg202C.blue, 5))
  p.push(cg202Halo(410, 364, '(4, 0): |L| = 0 — ON the midline', 10.5, cg202C.blue, 'start', '700'))
  p.push(cg202Dot(OX, OY, cg202C.red, 5))
  p.push(cg202Halo(140, 402, 'O: |L| = 12 > 2.5 — out', 10.5, cg202C.red, 'end', '700'))
  p.push(cg202Dot(X(5), Y(5), cg202C.red, 5))
  p.push(cg202Halo(472, 54, '(5, 5): |L| = 23 — out', 10.5, cg202C.red, 'start', '700'))
  // footnotes
  p.push(cg202Halo(380, 448, 'membership is one substitution: |3·1 + 4·2 − 12| = 1 < 2.5 puts P inside; the origin reads 12 and is thrown out; (4, 0) reads 0 — ON the line itself', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Halo(380, 464, 'each boundary sits 2.5/√(3² + 4²) = 0.5 from the midline, so the band is 1.0 wide end to end', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 480, 'the engine pins this exact strip: |3x + 4y − 12| < 2.5 spans 3x + 4y = 9.5 to 3x + 4y = 14.5 — the boundaries are the midline constant plus and minus 2.5', 10.5, cg202C.amber, 'middle'))
  return cg202Svg(760, 492, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the concurrency map: 2x+3y=6, x−y=−1, 3x+2y=5      */
/* all through I(3/5, 8/5); the determinant census on the right;       */
/* O (150,330), u = 64, true to scale                                  */
/* ------------------------------------------------------------------ */
const cg202F7 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 330, u = 64
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE CONCURRENCY MAP — THREE LINES, ONE POINT: I (3/5, 8/5) = (0.6, 1.6)', 13, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(140, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(138, OY + 18, 'O', 12, cg202C.ink, 'end', '700'))
  for (const k of [1, 2, 3, 4, 5]) {
    p.push(cg202Line(OX + k * u, OY - 4, OX + k * u, OY + 4, cg202C.light, 1.5))
    p.push(cg202Txt(OX + k * u, OY + 20, `${k}`, 10.5, cg202C.light, 'middle'))
  }
  // the three lines
  p.push(cg202Line(73.2, 150.8, 495, 432, cg202C.blue, 2.8))
  p.push(cg202Line(12.4, 403.6, 376, 40, cg202C.green, 2.8))
  p.push(cg202Line(92.4, 83.6, 324.9, 432, cg202C.violet, 2.8))
  p.push(cg202Halo(452, 434, 'L₁: 2x + 3y = 6', 11.5, cg202C.blue, 'start', '700'))
  p.push(cg202Halo(330, 58, 'L₂: x − y = −1', 11.5, cg202C.green, 'start', '700'))
  p.push(cg202Halo(268, 386, 'L₃: 3x + 2y = 5', 11.5, cg202C.violet, 'start', '700'))
  // drops from I to the axes
  p.push(cg202Line(X(0.6), Y(1.6), X(0.6), OY, cg202C.light, 1.4, '4 3'))
  p.push(cg202Line(X(0.6), Y(1.6), OX, Y(1.6), cg202C.light, 1.4, '4 3'))
  p.push(cg202Txt(X(0.6), OY + 34, '0.6', 10.5, cg202C.light, 'middle'))
  p.push(cg202Txt(OX - 20, Y(1.6) + 4, '1.6', 10.5, cg202C.light, 'end'))
  // the concurrency point
  p.push(cg202Dot(X(0.6), Y(1.6), cg202C.ink, 6))
  p.push(cg202Circ(X(0.6), Y(1.6), 12, cg202C.red, 2.2, '4 3'))
  p.push(cg202Halo(X(0.6) + 20, Y(1.6) - 10, 'I (3/5, 8/5)', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Tag(450, 200, 'L₃(I) = 0 — concurrent', cg202C.violet))
  // the determinant census, on the right
  p.push(cg202Txt(620, 108, 'the determinant census', 11.5, cg202C.mid, 'middle', '700'))
  p.push(cg202Txt(620, 130, '| 2   3   −6 |', 12, cg202C.ink, 'middle', '700'))
  p.push(cg202Txt(620, 148, '| 1  −1    1 |  =  0', 12, cg202C.ink, 'middle', '700'))
  p.push(cg202Txt(620, 166, '| 3   2   −5 |', 12, cg202C.ink, 'middle', '700'))
  p.push(cg202Txt(620, 190, '= 2(5 − 2) − 3(−5 − 3)', 10.5, cg202C.mid, 'middle'))
  p.push(cg202Txt(620, 206, '− 6(2 + 3) = 6 + 24 − 30 = 0', 10.5, cg202C.mid, 'middle'))
  // footnotes
  p.push(cg202Halo(380, 448, 'solve L₁ and L₂: (2x + 3y − 6) − 2(x − y + 1) = 5y − 8 = 0 → y = 8/5, then x = 3/5 — Equation (2.12)’s witness', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Halo(380, 464, 'substitute in L₃: 3·(3/5) + 2·(8/5) − 5 = (9 + 16 − 25)/5 = 0 — the third line passes through I, and the trio is concurrent', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 480, 'the determinant says the same at a glance: 6 + 24 − 30 = 0 — concurrency (or all-parallel) declared algebraically', 10.5, cg202C.violet, 'middle'))
  return cg202Svg(760, 492, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the min/max distance wheel: unit circle x²+y²=1    */
/* against L: 3x+4y−12=0; the normal ray through O with near/far       */
/* points (±3/5, ±4/5); band [7/5, 17/5]; O (300,260), u = 90          */
/* ------------------------------------------------------------------ */
const cg202F8 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 260, u = 90
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE MIN/MAX WHEEL — UNIT CIRCLE VS L: DISTANCES FILL [7/5, 17/5] = [1.4, 3.4]', 13, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(60, OY, 720, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(728, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(292, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4.5))
  p.push(cg202Txt(286, OY + 20, 'O', 12, cg202C.ink, 'end', '700'))
  // the spine line L (enters top at (313,0), exits right at (760,335))
  p.push(cg202Line(313, 0, 760, 335, cg202C.blue, 2.8))
  p.push(cg202Halo(600, 292, 'L: 3x + 4y = 12', 12, cg202C.blue, 'start', '700'))
  // the unit circle
  p.push(cg202Circ(OX, OY, u, cg202C.violet, 2.8))
  p.push(cg202Halo(300, 146, 'x² + y² = 1', 11.5, cg202C.violet, 'middle', '700'))
  // the normal ray: far point -> O -> near point -> foot
  const FAR: [number, number] = [X(-0.6), Y(-0.8)]
  const NEAR: [number, number] = [X(0.6), Y(0.8)]
  const FOOT: [number, number] = [X(1.44), Y(1.92)]
  p.push(cg202Line(FAR[0], FAR[1], FOOT[0], FOOT[1], cg202C.green, 2.2, '6 4'))
  // the min and max perpendiculars
  p.push(cg202Line(NEAR[0], NEAR[1], FOOT[0], FOOT[1], cg202C.amber, 2.6))
  p.push(cg202Line(FAR[0], FAR[1], NEAR[0], NEAR[1], cg202C.sec, 1.6, '3 3'))
  // points
  p.push(cg202Dot(NEAR[0], NEAR[1], cg202C.green, 5.5))
  p.push(cg202Halo(NEAR[0] + 14, NEAR[1] + 22, '(3/5, 4/5) — near point, min 7/5 = 1.4', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Dot(FAR[0], FAR[1], cg202C.violet, 5.5))
  p.push(cg202Halo(FAR[0] - 14, FAR[1] + 22, '(−3/5, −4/5) — far point, max 17/5 = 3.4', 10.5, cg202C.violet, 'end', '700'))
  p.push(cg202Dot(FOOT[0], FOOT[1], cg202C.blue, 5))
  p.push(cg202Halo(FOOT[0] + 12, FOOT[1] - 8, 'foot (1.44, 1.92), d(O, L) = 12/5 = 2.4', 10.5, cg202C.blue, 'start', '700'))
  // the band annotation
  p.push(cg202Tag(620, 400, '3cos t + 4sin t ∈ [−5, 5]', cg202C.amber))
  // footnotes
  p.push(cg202Halo(380, 448, 'the distance from (cos t, sin t) to L is |3cos t + 4sin t − 12|/5; writing 3cos t + 4sin t = 5cos(t − 53.13°) pins the range [−5, 5] — amplitude 5', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 464, 'hence the distance band: |s − 12|/5 for s ∈ [−5, 5] runs over [7/5, 17/5] = [1.4, 3.4] — min at s = 5 (the near point), max at s = −5 (the far point)', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 480, 'the wheel agrees by geometry: 2.4 − 1 = 1.4 on the near side and 2.4 + 1 = 3.4 on the far side — the circle subtracting and adding its own radius', 10.5, cg202C.green, 'middle'))
  return cg202Svg(760, 492, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — for Exercise L2.1: the λ-walk from (3,4) to    */
/* 3x−4y−8=0; foot (4.8, 1.6), PM = 3; O (120,350), u = 36, true scale */
/* ------------------------------------------------------------------ */
const cg202S1 = (): string => {
  const p: string[] = []
  const OX = 120, OY = 350, u = 36
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  const P: [number, number] = [X(3), Y(4)]
  const M: [number, number] = [X(4.8), Y(1.6)]
  p.push(cg202Txt(380, 16, 'SOLVED — d((3, 4), 3x − 4y − 8 = 0) = 3 VIA THE λ-WALK (u = 36 px)', 12.5, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(110, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(106, OY + 18, 'O', 11.5, cg202C.ink, 'end', '700'))
  for (const k of [2, 4, 6, 8, 10, 12, 14]) {
    p.push(cg202Line(OX + k * u, OY - 4, OX + k * u, OY + 4, cg202C.light, 1.4))
    p.push(cg202Txt(OX + k * u, OY + 18, `${k}`, 10.5, cg202C.light, 'middle'))
  }
  // the line and the walk
  p.push(cg202Line(69.3, 460, 660, 17, cg202C.blue, 2.6))
  p.push(cg202Arrow(P[0], P[1], M[0], M[1], cg202C.green, 2.6))
  p.push(cg202RA(M[0], M[1], 0.8, -0.6, -0.6, 0.8, 9, cg202C.red))
  // points and labels
  p.push(cg202Dot(P[0], P[1], cg202C.ink, 5.5))
  p.push(cg202Txt(P[0] - 12, P[1] - 6, 'P (3, 4)', 11.5, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(M[0], M[1], cg202C.green, 5))
  p.push(cg202Txt(M[0] + 12, M[1] + 14, 'M (4.8, 1.6) — the foot', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Halo(248, 246, 'PM = d = 3', 11, cg202C.amber, 'end', '700'))
  p.push(cg202Halo(214, 222, 'L(P) = −15 < 0', 10.5, cg202C.red, 'end', '700'))
  p.push(cg202Halo(500, 80, 'L: 3x − 4y − 8 = 0', 11, cg202C.blue, 'start', '700'))
  // footnotes
  p.push(cg202Txt(380, 424, 'λ = −(9 − 16 − 8)/25 = 15/25 = 0.6; the walk is λ(a, b) = (1.8, −2.4) from P(3, 4) to the foot M(4.8, 1.6) — on the line exactly', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 440, 'PM = |λ|·√(3² + (−4)²) = 0.6·5 = 3 = |−15|/5 — the walk prices the same distance the formula returns', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 456, 'L(P) = −15 < 0: P is on the origin side; substitute, strip the sign, divide — |−15|/5 = 3', 10.5, cg202C.red, 'middle'))
  return cg202Svg(760, 470, 'The solved distance drop from (3, 4) to 3x − 4y − 8 = 0', 'A blue diagonal line, the point P(3, 4), the green perpendicular walk of length 3 to the foot M(4.8, 1.6) with the right angle marked, the census value L(P) = −15 tagged, and notes carrying the λ computation and the division by the coefficient length.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — for Exercise L4.3: the pinned trio concurrent  */
/* at I(3/5, 8/5); O (170,340), u = 62, true to scale                  */
/* ------------------------------------------------------------------ */
const cg202S2 = (): string => {
  const p: string[] = []
  const OX = 170, OY = 340, u = 62
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'SOLVED — THE PINNED TRIO MEETS AT I (3/5, 8/5) = (0.6, 1.6)', 12.5, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(160, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(156, OY + 18, 'O', 11.5, cg202C.ink, 'end', '700'))
  for (const k of [1, 2, 3, 4, 5]) {
    p.push(cg202Line(OX + k * u, OY - 4, OX + k * u, OY + 4, cg202C.light, 1.4))
    p.push(cg202Txt(OX + k * u, OY + 18, `${k}`, 10.5, cg202C.light, 'middle'))
  }
  // the three lines
  p.push(cg202Line(89.4, 162.3, 493.9, 432, cg202C.blue, 2.6))
  p.push(cg202Line(27.4, 420.6, 408, 40, cg202C.green, 2.6))
  p.push(cg202Line(108, 92, 334.6, 432, cg202C.violet, 2.6))
  p.push(cg202Halo(452, 438, 'L₁: 2x + 3y − 6 = 0', 10.5, cg202C.blue, 'start', '700'))
  p.push(cg202Halo(350, 70, 'L₂: x − y + 1 = 0', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Halo(292, 392, 'L₃: 3x + 2y − 5 = 0', 10.5, cg202C.violet, 'start', '700'))
  // drops from I
  p.push(cg202Line(X(0.6), Y(1.6), X(0.6), OY, cg202C.light, 1.4, '4 3'))
  p.push(cg202Line(X(0.6), Y(1.6), OX, Y(1.6), cg202C.light, 1.4, '4 3'))
  p.push(cg202Txt(X(0.6), OY + 34, '0.6', 10.5, cg202C.light, 'middle'))
  p.push(cg202Txt(OX - 18, Y(1.6) + 4, '1.6', 10.5, cg202C.light, 'end'))
  // the concurrency point
  p.push(cg202Dot(X(0.6), Y(1.6), cg202C.ink, 6))
  p.push(cg202Circ(X(0.6), Y(1.6), 12, cg202C.red, 2.2, '4 3'))
  p.push(cg202Halo(X(0.6) + 18, Y(1.6) - 12, 'I (3/5, 8/5)', 11.5, cg202C.ink, 'start', '700'))
  p.push(cg202Tag(500, 190, 'L₃(I) = 0 — concurrent', cg202C.violet))
  p.push(cg202Line(468, 198, 226, 236, cg202C.light, 1.4, '3 3'))
  // footnotes
  p.push(cg202Halo(380, 448, 'solving L₁ and L₂: (2x + 3y − 6) − 2(x − y + 1) = 5y − 8 = 0 → y = 8/5; then 2x = 6 − 24/5 = 6/5 → x = 3/5', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Halo(380, 464, 'substituting in L₃: 3(3/5) + 2(8/5) − 5 = (9 + 16 − 25)/5 = 0 — concurrent at I(0.6, 1.6)', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 480, 'determinant |2 3 −6; 1 −1 1; 3 2 −5| = 2(5 − 2) − 3(−5 − 3) − 6(2 + 3) = 6 + 24 − 30 = 0 — the certificate', 10.5, cg202C.violet, 'middle'))
  return cg202Svg(760, 492, 'The solved concurrency of the pinned trio', 'Three coloured lines meeting at the ringed point I(0.6, 1.6), dashed drops reading 0.6 and 1.6, a violet tag certifying the third line vanishes at I, and notes carrying the elimination, the substitution and the determinant.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — for Exercise L5.1: foot + image from (3,1) to  */
/* 2x+5y−10=0; LOCAL VIEW, u = 460, window x ∈ [2.30, 3.95],           */
/* y ∈ [0.35, 1.15], true to scale                                     */
/* ------------------------------------------------------------------ */
const cg202S3 = (): string => {
  const p: string[] = []
  const u = 460
  const X = (x: number): number => (x - 2.3) * u
  const Y = (y: number): number => (1.15 - y) * u
  const P: [number, number] = [X(3), Y(1)]
  const M: [number, number] = [X(85 / 29), Y(24 / 29)]
  const Q: [number, number] = [X(83 / 29), Y(19 / 29)]
  p.push(cg202Txt(380, 16, 'SOLVED — FOOT AND IMAGE OF (3, 1) IN L′: 2x + 5y − 10 = 0 (LOCAL VIEW, 460 px PER UNIT)', 12.5, cg202C.ink, 'middle', '700'))
  // the line
  p.push(cg202Line(0, Y(1.08), 758.6, Y(0.42), cg202C.blue, 2.8))
  p.push(cg202Halo(560, 300, 'L′: 2x + 5y = 10', 11.5, cg202C.blue, 'start', '700'))
  // the double walk
  p.push(cg202Arrow(P[0], P[1], M[0], M[1], cg202C.green, 2.6))
  p.push(cg202Arrow(M[0], M[1], Q[0], Q[1], cg202C.violet, 2.6))
  p.push(cg202RA(M[0], M[1], 0.9285, 0.3714, 0.371, -0.9285, 9, cg202C.red))
  // points and labels
  p.push(cg202Dot(P[0], P[1], cg202C.ink, 6))
  p.push(cg202Txt(P[0] + 14, P[1] - 4, 'P (3, 1)', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Dot(M[0], M[1], cg202C.green, 5.5))
  p.push(cg202Txt(M[0] + 14, M[1] - 18, 'M (85/29, 24/29)', 11, cg202C.green, 'start', '700'))
  p.push(cg202Txt(M[0] + 14, M[1] - 4, '(2.9310, 0.8276) — the foot', 10, cg202C.green, 'start', '600'))
  p.push(cg202Dot(Q[0], Q[1], cg202C.violet, 6))
  p.push(cg202Txt(Q[0] - 14, Q[1] + 26, 'Q (83/29, 19/29) = (2.8621, 0.6552)', 10.5, cg202C.violet, 'end', '700'))
  p.push(cg202Halo(150, 190, 'PM = MQ = 1/√29 = 0.1856953', 10.5, cg202C.green, 'end', '700'))
  p.push(cg202Tag(180, 60, 'λ = −1/29', cg202C.violet))
  // footnotes
  p.push(cg202Txt(380, 372, 'L′(3, 1) = 6 + 5 − 10 = +1, so λ = −1/29: the walk goes AGAINST (a, b) = (2, 5), by (−2/29, −5/29) = (−0.0690, −0.1724)', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 388, 'the image doubles: Q = (83/29, 19/29) = (2.8621, 0.6552); the midpoint of P and Q is the foot M — mirror certified', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 404, 'local view at 460 pixels per unit: PM = MQ = 1/√29 = 0.1856953, true to scale', 10.5, cg202C.green, 'middle'))
  return cg202Svg(760, 420, 'The solved foot and image of (3, 1) in 2x + 5y − 10 = 0', 'A local view of the blue line with the ink point P above it, the green foot M on it and the violet image Q below it, joined by two equal perpendicular arrows, right angle marked, a tag carrying λ = −1/29, and notes carrying the census value, the doubling, and the walk length.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — for Exercise L6.2: the origin’s image in L,    */
/* triangle ABQ with area 6; O (150,360), u = 62, true to scale        */
/* ------------------------------------------------------------------ */
const cg202S4 = (): string => {
  const p: string[] = []
  const OX = 150, OY = 360, u = 62
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  const A: [number, number] = [X(4), Y(0)]
  const B: [number, number] = [X(0), Y(3)]
  const Q: [number, number] = [X(2.88), Y(3.84)]
  const F: [number, number] = [X(1.44), Y(1.92)]
  p.push(cg202Txt(380, 16, 'SOLVED — THE ORIGIN’S IMAGE Q AND THE TRIANGLE AQB OF AREA 6', 12.5, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(140, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(138, OY + 18, 'O', 11.5, cg202C.ink, 'end', '700'))
  // the line
  p.push(cg202Line(57, 104.3, 531.3, 460, cg202C.blue, 2.8))
  p.push(cg202Halo(420, 420, 'L: 3x + 4y = 12', 11.5, cg202C.blue, 'start', '700'))
  // the triangle AQB
  p.push(cg202Poly([A, Q, B], cg202C.amber, 0.12, cg202C.amber, 2.2))
  p.push(cg202Halo(300, 220, 'area = 6', 12, cg202C.amber, 'middle', '700'))
  // the normal walk O -> F -> Q
  p.push(cg202Line(OX, OY, Q[0], Q[1], cg202C.violet, 2.2, '6 4'))
  // points
  p.push(cg202Dot(F[0], F[1], cg202C.green, 5))
  p.push(cg202Halo(F[0] + 14, F[1] + 20, 'F (36/25, 48/25) — the foot', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Dot(Q[0], Q[1], cg202C.violet, 6))
  p.push(cg202Txt(Q[0] + 12, Q[1] - 6, 'Q (72/25, 96/25) — the image', 11, cg202C.violet, 'start', '700'))
  p.push(cg202Dot(A[0], A[1], cg202C.ink, 4.5))
  p.push(cg202Txt(A[0] + 8, A[1] + 16, 'A (4, 0)', 11, cg202C.ink, 'start', '700'))
  p.push(cg202Dot(B[0], B[1], cg202C.ink, 4.5))
  p.push(cg202Txt(B[0] - 10, B[1] - 8, 'B (0, 3)', 11, cg202C.ink, 'end', '700'))
  p.push(cg202Halo(180, 302, 'OF = 12/5 = 2.4', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Halo(298, 186, 'FQ = 2.4', 10.5, cg202C.violet, 'start', '700'))
  p.push(cg202Halo(170, 330, 'OQ = 24/5 = 4.8 = 2 × 2.4', 10.5, cg202C.violet, 'start', '700'))
  // footnotes
  p.push(cg202Txt(380, 452, 'λ = 12/25 for the origin: the foot is (36/25, 48/25) = (1.44, 1.92) and the image doubles the walk — Q = (72/25, 96/25) = (2.88, 3.84)', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Halo(380, 468, 'the mirror law in distances: OQ = 2·d(O, L) = 24/5 = 4.8, with O, F, Q collinear along the normal (3, 4)/5', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 484, 'the shoelace on A(4, 0), Q(72/25, 96/25), B(0, 3): ½|4·(96/25 − 3) + (72/25)·3| = ½·(84 + 216)/25 = ½·12 = 6', 10.5, cg202C.amber, 'middle'))
  return cg202Svg(760, 496, 'The solved image of the origin and the triangle AQB of area 6', 'The blue spine line with intercepts A and B, the amber tinted triangle AQB, the violet dashed normal walk from the origin through the green foot F to the violet image Q, and notes carrying the λ computation, the doubled distance, and the shoelace area.', p)
}

/* >>> FIGURE + SOLUTION BUILDERS APPEND ABOVE THIS LINE — KEEP THE FILE CLOSED <<< */

/* ------------------------------------------------------------------ */
/* LESSON 2.2 — Angles, Distances and Concurrency                      */
/* ------------------------------------------------------------------ */
export const lessonCg202: Lesson = {
  id: 'cg-angles-distances-and-concurrency',
  number: '2.2',
  title: 'Angles, Distances and Concurrency',
  concepts: ['angle between two lines', 'distance of a point from a line', 'distance between parallel lines', 'foot of the perpendicular', 'image of a point in a line', 'sides of a line', 'concurrency of three lines'],
  objectives: [
    'Compute the acute angle between two lines from their slopes with the tangent machine tan θ = |(m₁ − m₂)/(1 + m₁m₂)|, derive it from tan(A − B), and operate its two corollaries: the denominator test for perpendicularity and the numerator test for parallelism.',
    'Derive the perpendicular-distance formula d = |ax₁ + by₁ + c|/√(a² + b²) by computing one triangle’s area two ways, and run it on the pinned witnesses d = 1/5, d = 3 and d = 12/5 without losing the sign story.',
    'Measure the gap between parallel lines with the |c′ − c| machine on the 9/5 witness pair, and explain why the coefficients must be made to match before the machine is legal.',
    'Construct the foot of the perpendicular from a point to a line with the λ-machinery, verify the foot on the line, and double the step to reach the mirror image — reading both as one certificate of symmetry.',
    'Run the sign census L(x, y) = ax + by + c to sort points into same-side and opposite-side verdicts, locate the origin side, and describe the strip between two parallels as one inequality.',
    'Test three lines for concurrency by solving two and substituting in the third, connect the verdict to the vanishing 3 × 3 determinant, and read the min-max distance band [7/5, 17/5] off the amplitude machine.',
  ],
  prerequisites: ['cg-line-slope-and-the-forms-of-its-equation', 'cg-distance-section-and-the-area-of-a-polygon'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from the forms                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Questions a Line Can Now Answer' },
    {
      kind: 'para',
      text: 'Lesson 2.1 handed over the line itself, fully dressed: six interconvertible forms — point–slope, slope–intercept, two-point, intercept, normal, symmetric — every one of them read off the same census of slopes and the same 3-4-5 spine line $L:\\; 3x + 4y - 12 = 0$. The forms tell you what a line IS. This lesson teaches you what a line can be ASKED. Once two lines are on the table, the first question is angular: they cross somewhere, and the crossing has a size — how steep is the meeting, and is it a right angle? Once a point is on the table with a line, the second question is metric: how far does the point sit from the line, measured the only way geometry trusts, perpendicular? Once two parallels are on the table, the gap between them has one honest number. And once three lines are on the table, the structural question arrives: do they all pass through ONE point — are they concurrent — or does the third line shame the other two by missing the meeting?',
    },
    {
      kind: 'para',
      text: 'Six moves, in order. First, the angle machine: the tangent of the angle between two lines from their two slopes, derived from the subtraction law for tangents, with the perpendicularity and parallelism corollaries read straight off its numerator and denominator. Second, the distance machine: the perpendicular distance of a point from a line, derived the classical way by computing one triangle’s area twice, and pinned on three witnesses — $1/5 = 0.2000000$, $3$, and $12/5 = 2.4000000$. Third, the parallel-gap machine, a corollary that costs one line of algebra. Fourth, the foot-and-image construction: the λ-machinery that walks from any point to its perpendicular foot and then doubles the walk to reach the mirror image. Fifth, the sign census: which side of a line is a point on, what the strip between two parallels is, and how one substitution decides membership. Sixth, concurrency: the solve-two-substitute-in-the-third test and its determinant form, closing with the amplitude machine that bounds the distance from a whole unit circle to the spine line. Every number below was computed by the chapter’s pin engine before this prose existed — the figures are drawn from the arithmetic, never the other way round.',    },

    /* -------------------------------------------------------------- */
    /* 1. (i) the angle between two lines                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Angle Between Two Lines' },
    {
      kind: 'para',
      text: 'Two non-parallel lines in the plane cross at a point, and the crossing carries four angles: two equal acute ones and two equal obtuse ones, adding to 360 degrees in pairs. When a book says THE angle between two lines, it means the acute one — and this lesson’s first machine computes its tangent from nothing but the two slopes. The derivation is one line of trigonometry wearing coordinate clothes: a slope IS a tangent, the tangent of the line’s inclination. Give the two lines their inclinations A and B, measured from the positive x-direction; their slopes are $m_1 = \\tan A$ and $m_2 = \\tan B$. The angle between the lines is A − B or its supplement, whichever is acute — and the subtraction law for tangents hands the answer over directly. The engine pins the witness: lines of slopes 2 and −3 give tan θ = 1, hence θ = 45° exactly — Figure F1 draws the fan true to scale, with both inclinations and the supplement priced.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The angle between two lines',
      text: 'If two non-vertical, non-perpendicular lines have inclinations A and B and slopes $m_1 = \\tan A$, $m_2 = \\tan B$, the angle θ between the lines is said to be the ACUTE angle they make at their crossing, and it is determined by the tangent machine: thus, $\\tan\\theta = \\left|\\dfrac{m_1 - m_2}{1 + m_1 m_2}\\right|$ — Equation (2.7). The absolute value is the acute-angle clause: it guarantees tan θ ≥ 0, so θ lands in [0°, 90°). If 1 + m₁m₂ = 0 the tangent is undefined and the lines are perpendicular (θ = 90°); if m₁ = m₂ the numerator vanishes and the lines are parallel (θ = 0°).',
    },
    {
      kind: 'equation',
      latex: '\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right| \\tag{2.7}',
      note: 'The angle machine, derived below from tan(A − B) with m₁ = tan A, m₂ = tan B. Witness: slopes 2 and −3 give tan θ = |5/(−5)| = 1, so θ = 45°. Numerator zero: parallel. Denominator zero: perpendicular — the two corollaries every exam reuses.',
    },
    {
      kind: 'figure',
      caption: 'The angle fan, true to scale at 50 pixels per unit: the green line ℓ₁: y = 2x inclines at 63.4349°, the violet line ℓ₂: y = −3x declines at 71.5651° below the axis, and at their crossing the amber arc marks the acute angle θ = 45° while the grey arc prices the supplement 135°. The tangent machine needs only the slopes: tan θ = |(2 − (−3))/(1 + 2·(−3))| = |5/(−5)| = 1, hence 45° exactly. The witness points A(1, 2) on ℓ₁ and B(−1, 3) on ℓ₂ are pinned so the slopes can be checked by the rise-over-run census of 2.1.',
      svg: cg202F1(
        'The angle fan: lines y = 2x and y = −3x crossing with inclination arcs, the acute angle 45° and its supplement 135° marked',
        'Blue axes with the two lines through the origin: a green line of slope 2 rising at 63.4349 degrees and a violet line of slope minus 3 falling at 71.5651 degrees. An amber arc marks the acute angle of 45 degrees between them and a grey arc marks the supplement of 135 degrees. Witness points A(1, 2) and B(−1, 3) are pinned on the lines, and notes below carry the tangent computation tan θ = 1 giving 45 degrees.',
      ),
    },

    {
      kind: 'derivation',
      title: 'The angle machine, derived at the inclinations',
      statement: 'Claim: if two non-vertical lines have slopes $m_1$ and $m_2$ and meet at the acute angle θ, then $\\tan\\theta = \\left|\\dfrac{m_1 - m_2}{1 + m_1 m_2}\\right|$, with the two degenerate readings — parallel and perpendicular — carried by the numerator and the denominator.',
      steps: [
        {
          label: 'A slope is a tangent',
          formula: 'm_1 = \\tan A, \\qquad m_2 = \\tan B',
          explanation: 'By the definition of slope from 2.1, the slope of a non-vertical line is the tangent of its inclination — the angle the line makes with the positive x-direction, measured counterclockwise. So the two lines carry inclinations A and B with the slopes above.',
        },
        {
          label: 'The crossing angle is a difference',
          formula: '\\theta \\equiv \\pm(A - B) \\pmod{180^{\\circ}}',
          explanation: 'Translate the picture: the angle between the two lines is the angle between their directions, which is A − B or that angle’s supplement — and supplements have opposite tangents, so the tangent alone cannot tell them apart. That ambiguity is exactly what the absolute value will legislate away.',
        },
        {
          label: 'The subtraction law for tangents',
          formula: '\\tan(A - B) = \\frac{\\tan A - \\tan B}{1 + \\tan A \\tan B} = \\frac{m_1 - m_2}{1 + m_1 m_2}',
          explanation: 'The identity is elementary trigonometry, but the substitution does all the coordinate work: two slopes in, the tangent of the crossing angle out. No point of either line is ever needed — the machine runs on coefficients alone.',
        },
        {
          label: 'The acute-angle clause',
          formula: '\\tan\\theta = \\left|\\tan(A - B)\\right| = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|',
          explanation: 'Taking the absolute value forces tan θ ≥ 0, and an angle in [0°, 90°) with a nonnegative tangent is unique — so the machine always returns the ACUTE angle between the lines, never its supplement. The sign information the difference of inclinations carried is deliberately thrown away.',
        },
      ],
      result: 'Equation (2.7) stands: the acute angle between two lines is a pure function of their slopes. Its two degenerate readings are worth naming now, because they are the most-reused corollaries in the whole chapter: the numerator vanishing gives parallelism, the denominator vanishing gives perpendicularity — both corollaries below.',
    },
    {
      kind: 'para',
      text: 'The two corollaries fall out of the machine like change from a pocket, and both are worth their own sentences because the exam runs them weekly. Perpendicularity: if 1 + m₁m₂ = 0 — that is, if $m_1 m_2 = -1$ — the denominator of Equation (2.7) vanishes, the tangent is undefined, and the angle is exactly 90°. Equivalently, each slope is the negative reciprocal of the other: $m_2 = -1/m_1$. The engine’s witness is the spine pair: the spine line L: 3x + 4y − 12 = 0 has slope −3/4, and the perpendicular member through (1, 2) built in 2.1 — 4x − 3y + 2 = 0 — has slope 4/3; the product $(-3/4) \\cdot (4/3) = -1$ certifies the right angle with no picture at all. Parallelism: if the numerator vanishes — $m_1 = m_2$ — the machine reads tan θ = 0 and the angle collapses to 0°: equal slopes, one direction, no crossing. This is why 2.1’s parallel family 3x + 4y + k = 0 keeps its coefficients: same a and b, same slope, and now the same statement in angle language — the angle between a line and itself is zero.',
    },
    {
      kind: 'para',
      text: 'One honesty clause before the illustrations, because it saves marks: the machine returns the acute angle, but a drawing of two crossing lines always shows BOTH — the acute pair and the obtuse pair. If a question asks for “the obtuse angle between the lines”, compute the acute one and take its supplement: obtuse = 180° − θ. The supplement shares the tangent’s size but not its sign — tan(180° − θ) = −tan θ — which is precisely why the absolute value in Equation (2.7) had to be there. A related trap: for slopes of OPPOSITE signs the denominator 1 + m₁m₂ can be negative (the pinned witness has 1 + 2·(−3) = −5), and a student who forgets the absolute value reports a negative tangent and then an angle past 90° — reporting the supplement as if it were the answer. The machine’s contract is exact: tan θ ≥ 0, θ in [0°, 90°), supplement on request.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — our own angle census: slopes 3 and 1/3',
      steps: [
        'Name the pair: ℓ₁: y = 3x − 1 with $m_1 = 3$, and ℓ₂: y = x/3 + 4 with $m_2 = 1/3$ — two lines of our own, both crossing the y-axis away from the origin.',
        'Run the machine: tan θ = |(3 − 1/3)/(1 + 3·(1/3))| = |(8/3)/2| = 4/3.',
        'Land the angle: θ = arctan(4/3) = 53.1301024° — and the value is a fingerprint: 4/3 is the 3-4-5 triangle’s long-leg ratio, so the crossing angle here is the same 53.13° the spine line’s own geometry carries.',
        'Price the supplement: the obtuse angle at the same crossing is 180° − 53.1301024° = 126.8698976° — same lines, other ray.',
        'Check the corollaries against the pair: 1 + m₁m₂ = 1 + 1 = 2 ≠ 0 (not perpendicular) and m₁ ≠ m₂ (not parallel) — a plain ordinary crossing, machine-certified.',
      ],
      answer: 'tan θ = 4/3, so the acute angle is 53.1301024° and the obtuse supplement is 126.8698976° — the 3-4-5 fingerprint in angle form.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the pinned 45° pair, and the perpendicularity witness',
      steps: [
        'Name the pinned pair: ℓ₁: y = 2x + 1 and ℓ₂: y = −3x + 7 — slopes 2 and −3, the engine’s own witness.',
        'Run the machine: tan θ = |(2 − (−3))/(1 + 2·(−3))| = |5/(−5)| = 1 — note the denominator came out NEGATIVE, and the absolute value absorbed it.',
        'Land the angle: θ = arctan 1 = 45° exactly — no decimals, the cleanest witness the machine ever returns.',
        'Read the crossing honestly: the four angles at the meeting are 45°, 135°, 45°, 135° — the formula was asked for THE angle and returned the acute one.',
        'Run the perpendicularity witness beside it: slopes 4/3 and −3/4 multiply to −1, so the angle between 4x − 3y + 2 = 0 and the spine line L is 90° — the denominator 1 + (4/3)(−3/4) = 0 vanishing on cue.',
      ],
      answer: 'Slopes 2 and −3: tan θ = 1, θ = 45° (supplement 135°). Slopes 4/3 and −3/4: product −1, angle 90° — both corollaries and the acute clause demonstrated.',
    },

    /* -------------------------------------------------------------- */
    /* 2. (ii) the distance of a point from a line                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Distance of a Point from a Line' },
    {
      kind: 'para',
      text: 'Ask a line how far away a point is, and geometry insists on the answer being a PERPENDICULAR distance — the shortest one, the only one every geometer already trusted for heights and radii before coordinates existed. Formally: the distance of a point P from a line L is the length of the perpendicular segment from P to L, and the point where that segment lands on L is the foot of the perpendicular — a construction this lesson will promote to full machinery in its fourth section. What the forms of 2.1 now buy is an algebraic answer: given L: ax + by + c = 0 in ANY of its six costumes and P(x₁, y₁) in coefficients alone, the distance is one formula deep, and the classical derivation is a small masterpiece of bookkeeping — compute ONE triangle’s area TWO ways and equate the two readings. Figure F2 runs the derivation on the pinned triangle: A(4, 0) and B(0, 3) are L’s intercepts, P(1, 2) is the witness point, and the same area reads as ½·5·d by the base–height route and as 0.5 by the shoelace — forcing d = 1/5 = 0.2000000.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Distance of a point from a line',
      text: 'A point P(x₁, y₁) is said to be at distance d from the line L: ax + by + c = 0 if d is the length of the perpendicular from P to L; the point M of L where that perpendicular lands is the foot of the perpendicular from P. Thus, $d = \\dfrac{|a x_1 + b y_1 + c|}{\\sqrt{a^2 + b^2}}$ — Equation (2.8) — the numerator being the line’s own census value L(P) with its sign stripped, the denominator being the length of the coefficient vector (a, b). For the origin the machine collapses to $d = |c|/\\sqrt{a^2 + b^2}$, the normal-form reading p of 2.1.',
    },
    {
      kind: 'equation',
      latex: 'd = \\frac{|a x_1 + b y_1 + c|}{\\sqrt{a^2 + b^2}} \\tag{2.8}',
      note: 'The distance machine: substitute the point into the line’s own left side, strip the sign, divide by the coefficient length √(a² + b²). Pinned witnesses: d((1, 2), L) = |−1|/5 = 1/5 = 0.2000000; d((3, 4), 3x − 4y − 8 = 0) = |−15|/5 = 3; d(origin, L) = 12/5 = 2.4000000.',
    },
    {
      kind: 'figure',
      caption: 'The distance drop on the pinned triangle, true to scale at 60 pixels per unit: the spine line L: 3x + 4y = 12 cuts the axes at A(4, 0) and B(0, 3), the witness P(1, 2) sits on the origin side (L(P) = −1), and the green drop PM of length d meets L at the foot M(1.12, 2.16) with the right angle marked. The triangle ABP is then measured twice: the base–height route gives Area = ½·AB·PM = ½·5·d with AB = 5 the 3-4-5 hypotenuse, and the shoelace route of 2.1 gives exactly 0.5 — equating the two forces d = 1/5 = 0.2000000. This figure IS the derivation; the general machine below merely repeats it with letters.',
      svg: cg202F2(
        'The distance drop: P(1, 2) against L: 3x + 4y = 12, the foot M(1.12, 2.16), and the triangle ABP whose area is computed two ways to force d = 1/5',
        'Quiet axes, the blue spine line through intercepts A(4, 0) and B(0, 3), the tinted triangle ABP carrying the witness P(1, 2), and the green perpendicular drop from P to the foot M on the line with a red right-angle mark. Labels price AB as 5, the base-height area as half of 5 times d, the shoelace area as 0.5, and the drop as d = 1/5 = 0.2, with notes below stating the 3-4-5 fingerprint and the sign census L(P) = −1.',
      ),
    },

    {
      kind: 'derivation',
      title: 'The distance machine, derived by computing one area twice',
      statement: 'Claim: for every line L: ax + by + c = 0 (a, b not both zero) and every point P(x₁, y₁), the perpendicular distance from P to L is d = |ax₁ + by₁ + c|/√(a² + b²) — Equation (2.8). The derivation computes one triangle’s area two ways, exactly as Figure F2 did with numbers.',
      steps: [
        {
          label: 'The intercept triangle, in letters',
          formula: 'A\\left(-\\tfrac{c}{a},\\, 0\\right), \\qquad B\\left(0,\\, -\\tfrac{c}{b}\\right) \\quad (ab \\neq 0)',
          explanation: 'Put y = 0 and x = 0 in turn: the line meets the x-axis at A and the y-axis at B, building triangle OAB with the origin. The case a = 0 or b = 0 (an axis-parallel line) is handled directly by the same final formula, so nothing is lost by assuming ab ≠ 0 here.',
        },
        {
          label: 'First area reading: base times height',
          formula: '\\text{Area}(OAB) = \\tfrac{1}{2}\\,|AB|\\cdot d(O, L), \\qquad |AB| = \\sqrt{\\tfrac{c^2}{a^2} + \\tfrac{c^2}{b^2}} = \\frac{|c|\\,\\sqrt{a^2 + b^2}}{|ab|}',
          explanation: 'The base is the intercept segment AB, the height is exactly the quantity we are chasing — the origin’s perpendicular distance to L. The length of AB collects the two intercepts under one square root and factors into the coefficient length times |c| over |ab|.',
        },
        {
          label: 'Second area reading: the shoelace',
          formula: '\\text{Area}(OAB) = \\tfrac{1}{2}\\left|x_A y_B - x_B y_A\\right| = \\tfrac{1}{2}\\left|\\left(-\\tfrac{c}{a}\\right)\\left(-\\tfrac{c}{b}\\right)\\right| = \\frac{c^2}{2|ab|}',
          explanation: 'With the origin as a vertex, the shoelace census of 2.1 collapses to half the absolute cross-product of the two intercept points — one clean term. The same triangle now has two numerical expressions for its area, and they must agree.',
        },
        {
          label: 'Equate the two readings and solve',
          formula: '\\tfrac{1}{2} \\cdot \\frac{|c|\\sqrt{a^2+b^2}}{|ab|} \\cdot d(O, L) = \\frac{c^2}{2|ab|} \\;\\Longrightarrow\\; d(O, L) = \\frac{|c|}{\\sqrt{a^2 + b^2}}',
          explanation: 'Cancel ½|c|/|ab| from both sides and the origin distance drops out: |c| over the coefficient length — which is exactly the normal-form distance p that 2.1 read from x cos α + y sin α = p. The two lessons agree without being told to.',
        },
        {
          label: 'Slide the origin to P',
          formula: 'a(x_1 + X) + b(y_1 + Y) + c = 0 \\;\\Longleftrightarrow\\; aX + bY + (a x_1 + b y_1 + c) = 0',
          explanation: 'Shift the axes so the new origin sits at P: a point (X, Y) in the new frame is (x₁ + X, y₁ + Y) in the old. The line keeps its coefficients a, b and its constant becomes ax₁ + by₁ + c — the census value of P. The origin-distance machine, applied in the new frame, returns the general formula; the denominator never changed.',
        },
      ],
      result: 'Equation (2.8) stands, and its engine-pinned numeric check is Figure F2’s triangle: for P(1, 2) on the spine line, ½·5·d = 0.5 forces d = 1/5 = 0.2000000, matching the machine’s |3·1 + 4·2 − 12|/5 = 1/5 exactly — derivation and formula certified on the same witness.',
    },
    {
      kind: 'para',
      text: 'Run the machine on its three pinned witnesses and watch the three personalities the formula can show. First witness, the lesson’s own: P(1, 2) against the spine line L — the numerator is L(P) = 3·1 + 4·2 − 12 = −1, negative because P sits on the origin side, and the distance is |−1|/√(3² + 4²) = 1/5 = 0.2000000. Second witness: the point (3, 4) against 3x − 4y − 8 = 0 — the numerator is 9 − 16 − 8 = −15, and the distance is |−15|/5 = 3 exactly; this line has the same coefficient length 5 as L but different signs inside, and its census value at (3, 4) will return in the side-census section carrying that same −15. Third witness: the origin against L — the numerator is just |c| = 12, and the distance is 12/5 = 2.4000000, the normal-form p of 2.1 read again from the new machine. Three substitutions, three values, one formula — and note the discipline: ALWAYS substitute first, take the absolute value second, divide third; a student who divides before substituting invites arithmetic slips the exam punishes.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the three witnesses, substitution by substitution',
      steps: [
        'Witness one: d((1, 2), 3x + 4y − 12 = 0) = |3·1 + 4·2 − 12|/√(9 + 16) = |−1|/5 = 1/5 = 0.2000000 — P is a tenth of the coefficient length from its line.',
        'Witness two: d((3, 4), 3x − 4y − 8 = 0) = |9 − 16 − 8|/√(9 + 16) = |−15|/5 = 3 — a whole number, because the numerator happens to be a multiple of the coefficient length.',
        'Witness three: d((0, 0), 3x + 4y − 12 = 0) = |−12|/5 = 12/5 = 2.4000000 — the origin case where the numerator is just |c|, the 2.1 normal-form reading re-derived.',
        'Cross-check the third against the foot of the normal: 2.1’s foot of the perpendicular from O was (12/25)·(3, 4) = (1.44, 1.92), and √(1.44² + 1.92²) = √(2.0736 + 3.6864) = √5.76 = 2.4 — Pythagoras confirming the machine.',
        'Hence the family portrait: one formula, three personalities — a small fraction, a clean integer, and the normal-form p — all delivered by substitute, strip, divide.',
      ],
      answer: 'd((1, 2), L) = 1/5 = 0.2000000; d((3, 4), 3x − 4y − 8 = 0) = 3; d(O, L) = 12/5 = 2.4000000 — all three engine-pinned, all three from one machine.',
    },

    /* -------------------------------------------------------------- */
    /* 3. (iii) distance between parallel lines                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Distance Between Parallel Lines' },
    {
      kind: 'para',
      text: 'Two parallel lines never meet, so no triangle of intercepts serves as common ground — but the gap between them is still a perpendicular distance, and Equation (2.8) already knows how to measure it. The trick is to let one line do all the work: pick ANY point of one parallel and measure its distance to the other; the answer cannot depend on the choice, because every point of a parallel sits at one fixed perpendicular distance from its partner. Choose the point that makes the algebra collapse: on L′: ax + by + c′ = 0, the foot of the perpendicular from the origin — but an even cleaner route is to subtract the two origin distances. The origin’s distance to L: ax + by + c = 0 is |c|/√(a² + b²) and to L′ is |c′|/√(a² + b²), measured along the SAME normal direction (a, b) — so when the two lines sit on opposite sides of the origin, or when one reads the signed normals, the gap is the difference of the two constants over the shared coefficient length: |c′ − c|/√(a² + b²). The engine pins the witness: L: 3x + 4y = 12 against L′: 3x + 4y = 3 — same coefficients, constants 12 and 3 — gives 9/5 = 1.8000000, and Figure F3 draws the split of the origin ray that certifies it.',
    },
    {
      kind: 'equation',
      latex: 'd(L,\\, L\\prime) = \\frac{|c\\prime - c|}{\\sqrt{a^2 + b^2}} \\tag{2.9}',
      note: 'The parallel-gap machine — legal ONLY after the two equations share their a and b (divide each equation by its own √(a² + b²) first if they do not). Witness: 3x + 4y = 12 and 3x + 4y = 3 give |12 − 3|/5 = 9/5 = 1.8000000; the same pair in normal form reads p = 12/5 = 2.4 and p′ = 3/5 = 0.6 along one normal, and 2.4 − 0.6 = 1.8.',
    },
    {
      kind: 'figure',
      caption: 'The parallel gap, true to scale at 62 pixels per unit: the tinted band between L: 3x + 4y = 12 (blue) and its parallel partner L′: 3x + 4y = 3 (violet), with the origin’s perpendicular ray (direction (3, 4)/5) drawn once to both lines. Along that single normal the origin reads 2.4 to L and 0.6 to L′, and the amber double arrow between the two feet carries the difference: 2.4 − 0.6 = 9/5 = 1.8000000, exactly what the c′ − c machine returns. The band between the parallels is the strip 3 ≤ 3x + 4y ≤ 12 — the region the census section will describe by an inequality.',
      svg: cg202F3(
        'The parallel gap: L: 3x + 4y = 12 against L′: 3x + 4y = 3, the origin normal split into 0.6 and 1.8, gap = 9/5 = 1.8',
        'Quiet axes with a tinted band between a blue line and a violet parallel line. The green perpendicular from the origin runs to both lines, meeting them at two feet; the amber double arrow between the feet is labelled gap = 9/5 = 1.8, with the two origin distances 2.4 and 0.6 labelled along the ray. Notes below state the c-prime machine, the ray check, and the strip inequality.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The coefficients must match — normalize before you subtract',
      text: 'The c′ − c machine divides by ONE coefficient length, so it silently assumes both equations carry the same a and b. Feed it 3x + 4y = 12 and 6x + 8y = 6 — the same two GEOMETRIC lines as the witness pair, but with the second written in doubled coefficients — and the naive reading |12 − 6|/√(3² + 4²) = 6/5 reports a gap that is not even wrong. Normalize first: 6x + 8y = 6 divides by 2 into 3x + 4y = 3, and only then does |12 − 3|/5 = 9/5 = 1.8000000 come out. The exam’s favourite trap is a parallel pair dressed in mismatched scalings; the two-second defence is to make the coefficient vectors identical before subtracting constants.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the 9/5 witness and two parallel pairs of our own',
      steps: [
        'The pinned pair: L: 3x + 4y = 12 and L′: 3x + 4y = 3 — coefficients already matched — give d = |12 − 3|/√(3² + 4²) = 9/5 = 1.8000000.',
        'Ray check on the same pair: the origin distances are 12/5 = 2.4 and 3/5 = 0.6, both along the normal (3, 4)/5, and 2.4 − 0.6 = 1.8 — the machine and the picture agree exactly.',
        'Our own scaled pair: 6x − 8y + 15 = 0 and 6x − 8y − 35 = 0 — matched coefficients, coefficient length √(36 + 64) = 10 — give |15 − (−35)|/10 = 50/10 = 5 exactly.',
        'Our own diagonal pair: x + y − 2 = 0 and x + y − 7 = 0 give |−2 − (−7)|/√2 = 5/√2 = 3.5355339 — an irrational gap reported without embarrassment, as always.',
        'The trap drilled: 6x + 8y = 6 must be divided by 2 BEFORE pairing with 3x + 4y = 12 — normalize, then subtract; never subtract mismatched scalings.',
      ],
      answer: '9/5 = 1.8000000 (pinned), 5 (our own 6x − 8y pair), 5/√2 = 3.5355339 (our own diagonal pair) — and the normalize-first warning priced on the 6x + 8y = 6 trap.',
    },

    /* -------------------------------------------------------------- */
    /* 4. (iv) the foot of the perpendicular and the image              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Foot of the Perpendicular and the Image' },
    {
      kind: 'para',
      text: 'The distance formula returns a NUMBER; this section returns the POINT — the foot where the perpendicular lands, and then the mirror image of the whole construction. The insight that turns the problem into arithmetic is a direction fact: the coefficient vector (a, b) of L: ax + by + c = 0 points along L’s normal, because L’s own direction is (b, −a) and the dot product a·b + b·(−a) = 0 kills it. So to walk from any point P perpendicular to L, walk along (a, b) — the λ-machinery below makes the walk length exact by demanding that the walker LAND on L. One unknown λ, one linear equation, one clean answer; the image then costs nothing, because a reflection is the same walk taken twice. The engine pins the spine witness: from P(1, 2) the foot is (28/25, 54/25) = (1.1200, 2.1600) and the image is (31/25, 58/25) = (1.2400, 2.3200) — Figure F4 draws the local view at 460 pixels per unit, where the tiny 0.2-unit separation of the pinned witness becomes a full construction.',
    },
    {
      kind: 'derivation',
      title: 'The λ-machinery, derived from the walk that must land',
      statement: 'Claim: the foot of the perpendicular from P(x₁, y₁) to L: ax + by + c = 0 is M = (x₁ + λa, y₁ + λb) with λ = −(ax₁ + by₁ + c)/(a² + b²), and the image of P in L is Q = (x₁ + 2λa, y₁ + 2λb) — Equation (2.10).',
      steps: [
        {
          label: 'The normal direction',
          formula: '(a, b) \\cdot (b, -a) = ab - ba = 0',
          explanation: 'L’s own direction is (b, −a) — read it off two points of L, or from the slope −a/b — and the coefficient vector (a, b) is perpendicular to it. So the perpendicular walk from P must run parallel to (a, b): P + t(a, b) for some scalar t.',
        },
        {
          label: 'Impose the landing condition',
          formula: 'a(x_1 + ta) + b(y_1 + tb) + c = (a x_1 + b y_1 + c) + t(a^2 + b^2)',
          explanation: 'Substitute the walking point into L and collect: the constant part is exactly L(P), the census value, and the t-part carries a² + b², the square of the walk’s step length per unit t. The equation to solve is now one linear equation in one unknown.',
        },
        {
          label: 'Solve for the parameter',
          formula: 'L(P) + t(a^2 + b^2) = 0 \\;\\Longrightarrow\\; \\lambda = -\\frac{a x_1 + b y_1 + c}{a^2 + b^2}',
          explanation: 'The landing t is named λ and carries a minus sign: when L(P) is negative — P on the origin side, like the pinned witness — λ comes out positive and the walk moves AGAINST the census sign, toward the line. The sign of λ always points home.',
        },
        {
          label: 'The foot, and the verification on L',
          formula: 'M = (x_1 + \\lambda a, \\; y_1 + \\lambda b); \\qquad L(M) = L(P) + \\lambda(a^2 + b^2) = 0',
          explanation: 'The foot is the walked point, and the second formula is the built-in verification: substituting M into L returns zero BY CONSTRUCTION — the engine’s own check, 3(28/25) + 4(54/25) − 12 = (84 + 216 − 300)/25 = 0 for the pinned foot.',
        },
        {
          label: 'Double the step for the image',
          formula: 'Q = P + 2\\lambda(a, b), \\qquad \\text{midpoint of } P, Q \\;=\\; P + \\lambda(a, b) = M',
          explanation: 'A reflection in L walks from P to L and then the SAME distance again on the far side — the mirror’s defining symmetry. Doubling λ does exactly that: M is the midpoint of P and Q, and L(Q) = −L(P): the census value flips sign, keeping its magnitude.',
        },
        {
          label: 'The distance falls out for free',
          formula: 'PM = |\\lambda|\\,\\sqrt{a^2 + b^2} = \\frac{|a x_1 + b y_1 + c|}{\\sqrt{a^2 + b^2}} = d',
          explanation: 'The walk’s length is |λ| steps of size √(a² + b²) — and the result is Equation (2.8) again. The two machines are one machine seen twice: the distance formula prices the walk, the λ-machinery performs it. Witness: |1/25|·5 = 1/5.',
        },
      ],
      result: 'Equation (2.10) stands: foot (x₁ + λa, y₁ + λb), image (x₁ + 2λa, y₁ + 2λb), with λ = −(ax₁ + by₁ + c)/(a² + b²). Pinned witness: λ = 1/25 = 0.04 from P(1, 2) to the spine line — foot (1.1200, 2.1600), image (1.2400, 2.3200), midpoint certified, sign flipped, distance 1/5 recovered.',
    },
    {
      kind: 'equation',
      latex: 'M = (x_1 + \\lambda a, \\; y_1 + \\lambda b), \\quad \\lambda = -\\frac{a x_1 + b y_1 + c}{a^2 + b^2}; \\qquad Q = (x_1 + 2\\lambda a, \\; y_1 + 2\\lambda b) \\tag{2.10}',
      note: 'The foot-and-image machine: λ prices the perpendicular walk, the foot is one walk, the image is two. Witnesses: λ = 1/25 = 0.04, foot (28/25, 54/25) = (1.1200, 2.1600) verified on L, image (31/25, 58/25) = (1.2400, 2.3200) with the foot as midpoint; PM = |λ|√(a² + b²) = 1/5, the distance formula re-derived.',
    },
    {
      kind: 'figure',
      caption: 'The foot-and-image construction in local view, true to scale at 460 pixels per unit — the pinned witness separates P(1, 2), the foot M(1.12, 2.16) and the image Q(1.24, 2.32) into a readable ladder. The green arrow walks P → M by λ(a, b) = (0.12, 0.16), the violet arrow walks M → Q by the same step again, the red right angle certifies the walk is perpendicular to L, and the mirror reading is exact: PM = MQ = 1/5 = 0.2, L(P) = −1 flips to L(Q) = +1, and M is the midpoint of P and Q. The dashed guides at x = 1 and y = 2 anchor the local window to the full plane.',
      svg: cg202F4(
        'The foot and image of P(1, 2) in the spine line: the double step P → M → Q along the normal, with M the midpoint and the right angle at M',
        'A local view of the blue spine line with the ink point P, the green foot M and the violet image Q arranged along the perpendicular direction, joined by a green arrow and a violet arrow of equal length, right angle marked at M, dashed guides at x = 1 and y = 2, a tag carrying λ = 1/25 = 0.04, and notes below stating the walk, the doubling, and the sign flip.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the pinned foot and image, step by step',
      steps: [
        'Compute the census value: L(1, 2) = 3·1 + 4·2 − 12 = −1, and the coefficient square: a² + b² = 9 + 16 = 25.',
        'Price the walk: λ = −(−1)/25 = 1/25 = 0.04 — positive, because P sits on the origin side and must walk forward along (a, b) = (3, 4).',
        'Land the foot: M = (1 + 3/25, 2 + 4/25) = (28/25, 54/25) = (1.1200, 2.1600).',
        'Verify on the line: 3(28/25) + 4(54/25) − 12 = (84 + 216 − 300)/25 = 0 — the foot satisfies L exactly, as the machinery guarantees.',
        'Double for the image: Q = (1 + 6/25, 2 + 8/25) = (31/25, 58/25) = (1.2400, 2.3200); the midpoint ((1 + 31/25)/2, (2 + 58/25)/2) = (28/25, 54/25) is the foot — mirror symmetry certified.',
        'Read the signs: L(Q) = 3(31/25) + 4(58/25) − 12 = +1 — the image carries the opposite census sign with the same magnitude, the algebraic fingerprint of reflection.',
      ],
      answer: 'λ = 1/25 = 0.04; foot M = (28/25, 54/25) = (1.1200, 2.1600), verified on L; image Q = (31/25, 58/25) = (1.2400, 2.3200), midpoint M, sign flipped — all engine-pinned.',
    },
    {
      kind: 'example',
      title: 'Illustration 6 — foot and image on a line of our own coefficients',
      steps: [
        'Name our own pair: the line L′: 2x + 5y − 10 = 0 and the point P(3, 1) — coefficients (2, 5) with square 29, nothing like the 3-4-5 spine.',
        'Compute the census: L′(3, 1) = 6 + 5 − 10 = +1, so P sits on the far side this time, and λ = −1/29 — negative: the walk goes AGAINST (2, 5), down toward the line.',
        'Land the foot: M = (3 − 2/29, 1 − 5/29) = (85/29, 24/29) = (2.9310345, 0.8275862).',
        'Verify on the line: 2(85/29) + 5(24/29) − 10 = (170 + 120 − 290)/29 = 0 — our own foot certified.',
        'Double for the image: Q = (3 − 4/29, 1 − 10/29) = (83/29, 19/29) = (2.8620690, 0.6551724); midpoint ((3 + 83/29)/2, (1 + 19/29)/2) = (85/29, 24/29) = M again.',
        'Price the walk: PM = |λ|√(2² + 5²) = (1/29)·√29 = 1/√29 = 0.1856953 — and indeed L′(Q) = −1, the sign flipped as the mirror demands.',
      ],
      answer: 'λ = −1/29; foot (85/29, 24/29) = (2.9310345, 0.8275862), verified on L′; image (83/29, 19/29) = (2.8620690, 0.6551724); PM = 1/√29 = 0.1856953 — the machinery transfers to any coefficients unchanged.',
    },

    /* -------------------------------------------------------------- */
    /* 5. (v) which side? the sign census                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Which Side? The Sign Census' },
    {
      kind: 'para',
      text: 'A line does more than separate nearby from far — it divides the ENTIRE plane into two half-planes, and the division is what the distance formula has been quietly using all along: its numerator ax₁ + by₁ + c is not just raw material for an absolute value, it is a SIGNED certificate. Give the line’s left side a name, L(x, y) = ax + by + c, and evaluate it at any point: the value is zero exactly on the line, positive on one side, negative on the other — and which side is which depends only on the coefficients, so the same line always sorts points consistently. This is the second great census of the chapter after the quadrant passport of 2.1: turn a looking problem (which side of the line is the point on?) into a reading problem (what sign does the substitution return?). The engine pins the witness pair: for 3x − 4y − 8 = 0, the point (3, 4) returns −15 and the point (2, −6) returns +22 — disagreeing signs, hence opposite sides; and on x + y − 2 = 0 the points (1, 2) and (2, 3) return 1 and 3, agreeing signs, hence the same side. Figure F5 maps the whole division true to scale.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Sides of a line — the sign census',
      text: 'For the line L: ax + by + c = 0, two points P₁ and P₂ (neither on L) are said to be on the SAME side of L if L(P₁) and L(P₂) carry the same sign, and on OPPOSITE sides if the signs disagree. Thus, $L(P_1) \\cdot L(P_2) > 0 \\Longleftrightarrow$ same side, and $L(P_1) \\cdot L(P_2) < 0 \\Longleftrightarrow$ opposite sides — Equation (2.11) — the product test needing no arithmetic beyond two substitutions and one multiplication. A point ON the line returns L = 0 and belongs to neither side.',
    },
    {
      kind: 'equation',
      latex: 'L(P_1) \\cdot L(P_2) > 0 \\;\\Longleftrightarrow\\; \\text{same side}; \\qquad L(P_1) \\cdot L(P_2) < 0 \\;\\Longleftrightarrow\\; \\text{opposite sides} \\tag{2.11}',
      note: 'The side census in one product. Witnesses: (3, 4) and (2, −6) against 3x − 4y − 8 = 0 give (−15)(+22) = −330 < 0 — opposite sides; (1, 2) and (2, 3) against x + y − 2 = 0 give 1·3 = 3 > 0 — same side; the origin joins (3, 4) since L(0, 0) = −8 shares the sign.',
    },
    {
      kind: 'figure',
      caption: 'The side-sign map of 3x − 4y − 8 = 0, true to scale at 34 pixels per unit: the blue-tinted L < 0 side carries the origin (L = −8) and the witness P₁(3, 4) with its tag L = −15; the amber-tinted L > 0 side carries P₂(2, −6) with its tag L = +22. The two witnesses sit on opposite sides — the product (−15)(+22) = −330 is negative — while the origin’s −8 keeps it on P₁’s side. The footnote prices the above/below convention: with b = −4 negative, the L > 0 side is the BELOW side, the flip a b > 0 habit must never assume away.',
      svg: cg202F5(
        'The side-sign map: the two half-planes of 3x − 4y − 8 = 0 with L(3, 4) = −15 and L(2, −6) = +22 pinned as tags',
        'A blue line divides a lightly tinted plane: the upper-left side tinted blue carrying the origin and the witness (3, 4) with a blue tag reading minus 15, the lower-right side tinted amber carrying the witness (2, −6) with an amber tag reading plus 22. Region titles, the line label, and notes below state the two substitutions, the product verdict of opposite sides, and the b-negative flip of the above-below convention.',
      ),
    },

    {
      kind: 'para',
      text: 'The census grows one more clause when the two sides belong to PARALLEL lines, because then the plane has three regions: two outer half-planes and the band between — the strip. For the parallels L: ax + by + c = 0 and L′: ax + by + c′ = 0 with matched coefficients, a point P sits between them exactly when its census value lies between the two constants; rearranged, the strip is the set of points whose unnormalized census value is smaller in size than the gap between the constants: |ax + by + c| < |c′ − c|. Dividing everything by √(a² + b²) converts the condition into honest distances: P is inside the strip exactly when its distance to the midline ax + by + (c + c′)/2 = 0 is less than half the gap. The engine pins the example: |3x + 4y − 12| < 2.5 is the strip between 3x + 4y = 9.5 and 3x + 4y = 14.5 — the midline L with its constant shifted ±2.5 — each boundary sitting 2.5/5 = 0.5 from the midline in true distance, so the band is 1.0 wide end to end. Membership is one substitution, no picture needed: (1, 2) reads |−1| = 1 < 2.5 and is IN; the origin reads 12 and is OUT; (4, 0) reads 0 and stands ON the midline itself. Figure F6 draws the band with all five witnesses.',
    },
    {
      kind: 'figure',
      caption: 'The strip region, true to scale at 62 pixels per unit: the tinted band |3x + 4y − 12| < 2.5 between the dashed amber boundaries 3x + 4y = 9.5 and 3x + 4y = 14.5, with the spine line L as the solid blue midline. Inside: P(1, 2) with |L| = 1 and (2, 1) with |L| = 2; on the midline: (4, 0) with |L| = 0; outside: the origin with |L| = 12 and (5, 5) with |L| = 23. The true perpendicular width arrow between the boundaries reads 5/5 = 1.0, each boundary sitting 0.5 from the midline — the unnormalized slack divided by the coefficient length. Every verdict on this figure came from one substitution each.',
      svg: cg202F6(
        'The strip |3x + 4y − 12| < 2.5 between 3x + 4y = 9.5 and 3x + 4y = 14.5, with in/on/out witnesses pinned',
        'A tinted diagonal band between two dashed amber parallel boundary lines, the solid blue midline through them, a small double arrow pricing the true width 1.0, and five witness points: two green inside, one blue on the midline, two red outside, each with its substitution reading. Notes below carry the membership rule, the width conversion, and the engine pin.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the side census and the strip, run as one routine',
      steps: [
        'Opposite sides first: against 3x − 4y − 8 = 0, L(3, 4) = 9 − 16 − 8 = −15 and L(2, −6) = 6 + 24 − 8 = +22 — signs disagree, so the points are on opposite sides (the product −330 is negative).',
        'Same side next: against x + y − 2 = 0, L(1, 2) = 1 and L(2, 3) = 3 — signs agree, same side; and the origin L(0, 0) = −8 joins (3, 4) on its side of the first line.',
        'The strip after the sides: |3x + 4y − 12| < 2.5 — test (1, 2): |−1| = 1 < 2.5, inside; test (2, 1): |−2| = 2 < 2.5, inside and hugging the 9.5 boundary; test (0, 0): 12 > 2.5, outside.',
        'Boundary honesty: (4, 0) reads |0| = 0 — it IS on the midline L, and a point on a boundary belongs to the strip only if the inequality is not strict.',
        'Width reading: each boundary sits 2.5/√(3² + 4²) = 0.5 from the midline, so the strip’s full perpendicular width is 1.0 — census slack divided by the coefficient length, twice.',
      ],
      answer: '(3, 4) and (2, −6): opposite sides; (1, 2) and (2, 3): same side; (1, 2) and (2, 1) inside the strip, (0, 0) and (5, 5) outside, (4, 0) on the midline; width 1.0, half on each side.',
    },

    /* -------------------------------------------------------------- */
    /* 6. (vi) concurrency of three lines                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Concurrency of Three Lines' },
    {
      kind: 'para',
      text: 'Two distinct non-parallel lines ALWAYS meet — that is the chapter’s standing theorem, and 2.1’s two-point machinery finds the meeting. Three lines are another story: the third line may pass through the first two’s meeting point, or it may drift past it, and the difference is the difference between a pencil and a near-miss. Three lines are said to be CONCURRENT when all three pass through one common point; the test is as direct as geometry allows — solve two of the equations for their intersection, substitute the result into the third, and read the verdict off whether the census value vanishes. The engine pins the witness trio: L₁: 2x + 3y − 6 = 0 and L₂: x − y + 1 = 0 meet at I = (3/5, 8/5) = (0.6, 1.6), and L₃: 3x + 2y − 5 = 0 evaluated at I reads exactly 0 — three lines, one point, certified. Behind the direct test stands a one-line algebraic shadow: the 3 × 3 determinant of the six coefficients and three constants vanishing — Equation (2.12) — and Figure F7 draws the meeting with the determinant census priced alongside it.',
    },

    {
      kind: 'derivation',
      title: 'The concurrency test, derived from solve-then-substitute',
      statement: 'Claim: three lines aᵢx + bᵢy + cᵢ = 0 (i = 1, 2, 3) are concurrent or mutually parallel if and only if the coefficient determinant vanishes — Equation (2.12) — and the honest working test is: solve two equations, substitute in the third.',
      steps: [
        {
          label: 'Solve the first two',
          formula: 'I = (x_I, y_I), \\qquad L_1(I) = 0, \\quad L_2(I) = 0',
          explanation: 'Two distinct non-parallel lines meet in exactly one point I; the chapter’s 2.1 machinery — elimination or Cramer’s rule — produces it. For the pinned trio, doubling L₂ and subtracting kills x: 5y − 8 = 0 gives y = 8/5, and back-substitution gives x = 3/5.',
        },
        {
          label: 'Substitute in the third',
          formula: 'L_3(I) = a_3 x_I + b_3 y_I + c_3',
          explanation: 'The verdict is one number: zero means I lies on the third line and the trio is concurrent at I; nonzero means the third line misses the meeting by |L₃(I)|/√(a₃² + b₃²) — the distance formula pricing the near-miss.',
        },
        {
          label: 'The determinant shadow',
          formula: '\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = 0',
          explanation: 'Substituting the Cramer values of I into L₃ and multiplying through by the nonzero denominator (a₁b₂ − a₂b₁) yields exactly the 3 × 3 determinant of the coefficient table — so the vanishing determinant is the substitution test with the fractions already cleared. The pinned table |2 3 −6; 1 −1 1; 3 2 −5| collapses to 6 + 24 − 30 = 0.',
        },
        {
          label: 'The parallel honesty clause',
          formula: 'a_1 b_2 - a_2 b_1 = 0 \\;\\Longrightarrow\\; \\text{no } I \\text{ from } L_1, L_2',
          explanation: 'If the first two lines are parallel there is no intersection to substitute, and a vanishing determinant now certifies the OTHER degenerate way three lines can fail to triangulate: all three mutually parallel. Zero determinant means concurrent OR all-parallel — the substitution test distinguishes them, which is why the working method stays the master.',
        },
        {
          label: 'The linear-combination form, named honestly',
          formula: 'L_3 = \\alpha L_1 + \\beta L_2 \\;\\text{ at } I',
          explanation: 'At the common point all three census values vanish, so the third line’s value is a linear combination of the other two AT I — this is the honest reading of the pencil idea that lesson 2.3 will generalize to whole families L₁ + λL₂ = 0. What is being named here is the value combination at the meeting point, not a claim that the third EQUATION is a combination of the first two everywhere; that stronger statement holds only for special trios and is not assumed.',
        },
      ],
      result: 'Equation (2.12) stands with its working protocol: solve two, substitute in the third, and quote the determinant as the certificate. Pinned witness: L₁: 2x + 3y − 6 = 0, L₂: x − y + 1 = 0, L₃: 3x + 2y − 5 = 0 meet at I = (3/5, 8/5) = (0.6, 1.6), with the determinant 6 + 24 − 30 = 0 sealing the verdict.',
    },
    {
      kind: 'equation',
      latex: '\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = 0 \\tag{2.12}',
      note: 'The concurrency certificate: three lines are concurrent (or mutually parallel) exactly when their coefficient determinant vanishes; the substitution test decides which. Witness: |2 3 −6; 1 −1 1; 3 2 −5| = 2(5 − 2) − 3(−5 − 3) − 6(2 + 3) = 6 + 24 − 30 = 0, with I = (3/5, 8/5) = (0.6, 1.6) and L₃(I) = 0.',
    },
    {
      kind: 'figure',
      caption: 'The concurrency map, true to scale at 64 pixels per unit: L₁: 2x + 3y = 6 (blue), L₂: x − y = −1 (green) and L₃: 3x + 2y = 5 (violet) all pass through the ringed point I(3/5, 8/5) = (0.6, 1.6), whose dashed drops to the axes read 0.6 and 1.6. The violet tag certifies L₃(I) = 0 — the substitution verdict — and the determinant census sits alongside: |2 3 −6; 1 −1 1; 3 2 −5| expanded as 2(5 − 2) − 3(−5 − 3) − 6(2 + 3) = 6 + 24 − 30 = 0. Solve two, substitute in the third; the determinant repeats the answer in one line.',
      svg: cg202F7(
        'The concurrency map: three lines through I(3/5, 8/5), with the substitution tag and the vanishing determinant census',
        'Quiet axes with three coloured lines meeting at one ringed point, dashed drops reading 0.6 and 1.6 on the axes, a violet tag reading L-sub-3 at I equals zero, and the 3-by-3 determinant table with its expansion 6 plus 24 minus 30 equal to zero. Notes below carry the elimination, the substitution, and the parallel-honesty clause.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 8 — a concurrency check on a trio of our own, and the amplitude bound',
      steps: [
        'Name our own trio: x − 2y + 4 = 0, 3x + y − 9 = 0, x + y − 5 = 0 — three fresh lines, nothing borrowed from the spine.',
        'Solve the first two: from the first, x = 2y − 4; substitute into the second: 3(2y − 4) + y − 9 = 0 gives 7y = 21, so y = 3 and x = 2 — the candidate meeting is (2, 3).',
        'Substitute in the third: 2 + 3 − 5 = 0 exactly — the third line passes through (2, 3), and our trio is concurrent there.',
        'Run the determinant: |1 −2 4; 3 1 −9; 1 1 −5| = 1(−5 + 9) + 2(−15 + 9) + 4(3 − 1) = 4 − 12 + 8 = 0 — the certificate agrees with the substitution.',
        'The amplitude bound, on the spine line: the distance from any point (cos t, sin t) of the unit circle to L: 3x + 4y − 12 = 0 is |3cos t + 4sin t − 12|/5.',
        'Price the range: 3cos t + 4sin t = 5cos(t − 53.1301024°) swings in [−5, 5] — amplitude √(3² + 4²) = 5 — so the distance runs over [7/5, 17/5] = [1.4, 3.4]: minimum 1.4 at the near point (3/5, 4/5), maximum 3.4 at the far point (−3/5, −4/5).',
      ],
      answer: 'Our trio is concurrent at (2, 3), determinant 4 − 12 + 8 = 0; the unit circle’s distances to L fill exactly [7/5, 17/5] = [1.4, 3.4], attained at (3/5, 4/5) and (−3/5, −4/5).',
    },

    /* -------------------------------------------------------------- */
    /* 7. the amplitude close — the min/max distance band               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Amplitude Close: a Whole Circle Meets the Line' },
    {
      kind: 'para',
      text: 'One closing reading shows how much the distance machine can do when the point is allowed to MOVE. Let the point be (cos t, sin t) — any point of the unit circle centred at the origin — and ask for its distance to the spine line L. Substitution gives |3cos t + 4sin t − 12|/5, and the expression 3cos t + 4sin t is a single sinusoid in disguise: 3cos t + 4sin t = 5cos(t − α) with α = arctan(4/3) = 53.1301024°, the amplitude √(3² + 4²) = 5 being the coefficient length itself. So the numerator’s moving part swings over exactly [−5, 5], and the distance |s − 12|/5 with s in [−5, 5] fills the band [7/5, 17/5] = [1.4, 3.4] — the minimum when the moving part peaks at 5, the maximum when it bottoms at −5. Geometry confirms the arithmetic without breaking stride: the origin sits 12/5 = 2.4 from L, the unit circle subtracts its radius on the near side and adds it on the far side, and 2.4 − 1 = 1.4, 2.4 + 1 = 3.4 — the same band read off the wheel. Figure F8 draws it true to scale: the circle, the line, the normal ray, and the two extremal points (3/5, 4/5) and (−3/5, −4/5).',
    },
    {
      kind: 'figure',
      caption: 'The min/max distance wheel, true to scale at 90 pixels per unit: the violet unit circle x² + y² = 1 centred at the origin, the blue spine line L: 3x + 4y = 12, and the dashed green normal ray from the far point (−3/5, −4/5) through the origin and the near point (3/5, 4/5) to the foot (1.44, 1.92). The amber perpendicular prices the minimum 7/5 = 1.4 from the near point to the line; the violet far point prices the maximum 17/5 = 3.4. The amplitude tag reads 3cos t + 4sin t ∈ [−5, 5] — the sinusoid in disguise whose amplitude is the coefficient length 5 itself.',
      svg: cg202F8(
        'The min/max distance wheel: the unit circle against L, the normal ray through the near and far points, the band [7/5, 17/5]',
        'Quiet axes with a violet unit circle, a blue diagonal line in the upper right, and a dashed green normal ray running from the far point through the origin and the near point to the foot on the line. The amber segment from the near point to the foot carries the minimum 1.4, the far point carries the maximum 3.4, and an amber tag states the amplitude range. Notes below carry the sinusoid, the band, and the radius arithmetic.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Every machine in this lesson is one idea: substitute, then read',
      text: 'Look back across the six sections and the pattern is almost embarrassing: the angle between two lines substitutes slopes into a tangent identity; the distance of a point substitutes coordinates into the line’s own census value; the parallel gap subtracts two constants; the foot and image walk along (a, b) until the substitution lands; the side census multiplies two substitution values; the concurrency test substitutes a meeting point into a third equation. Six exam costumes, ONE habit — write the census value, substitute the point, read the sign, the size, or the zero. Even the amplitude close is the same habit run over a whole moving family of points at once. When a new line question appears in an exam hall, the first move is always the same: form L(P) and let the substitution testify.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of this lesson, with the pinned numbers',
      text: 'Six costumes, each engine-pinned. (1) The angle: slopes 2 and −3 give tan θ = 1, θ = 45°, supplement on request; perpendicularity is the denominator 1 + m₁m₂ vanishing (the 4/3 × −3/4 = −1 witness), parallelism the numerator m₁ − m₂ vanishing. (2) The distance: d((1, 2), L) = |−1|/5 = 1/5 = 0.2000000, d((3, 4), 3x − 4y − 8 = 0) = |−15|/5 = 3, d(origin, L) = 12/5 = 2.4000000 — substitute, strip the sign, divide by √(a² + b²). (3) The parallel gap: 3x + 4y = 12 vs 3x + 4y = 3 gives 9/5 = 1.8000000 — normalize mismatched scalings first. (4) The foot and image: λ = 1/25 = 0.04, foot (28/25, 54/25) = (1.1200, 2.1600) verified on L, image (31/25, 58/25) = (1.2400, 2.3200) with the foot as midpoint. (5) The sides: L(3, 4) = −15 vs L(2, −6) = +22 — opposite; (1, 2) and (2, 3) against x + y − 2 = 0 — same side; the strip |3x + 4y − 12| < 2.5 membership is one substitution. (6) Concurrency: the pinned trio meets at I = (3/5, 8/5) = (0.6, 1.6) with determinant 6 + 24 − 30 = 0, and the amplitude band [7/5, 17/5] = [1.4, 3.4] closes the reading. Run each pinned witness before trusting any keystroke.',
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The opening took delivery of 2.1’s forms and turned them into six questions a line can now answer. The angle machine derived tan θ = |(m₁ − m₂)/(1 + m₁m₂)| from tan(A − B), pinned the 45° witness on slopes 2 and −3, and paid out the perpendicularity and parallelism corollaries from its denominator and numerator. The distance machine computed one triangle’s area twice — ½·5·d against the shoelace 0.5 — to force d = |ax₁ + by₁ + c|/√(a² + b²), pinned on 1/5, 3 and 12/5. The parallel-gap machine read 9/5 = 1.8000000 off the c′ − c difference after the normalize-first warning. The λ-machinery walked from P(1, 2) to the foot (1.1200, 2.1600) and doubled to the image (1.2400, 2.3200), the mirror certificate in two equal steps. The sign census sorted (3, 4) and (2, −6) onto opposite sides, (1, 2) and (2, 3) onto the same side, and described the strip |3x + 4y − 12| < 2.5. The concurrency test met three lines at I(3/5, 8/5) and closed with the amplitude band [1.4, 3.4]. Next lesson the pencil behind that concurrency point becomes the object itself: the family of lines L₁ + λL₂ = 0, fixed points, and the farthest member — 2.3 will run this lesson’s machines on whole families at once.',
    },

    /* -------------------------------------------------------------- */
    /* 8. terms + formula cards + tables                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'angle between two lines', def: 'The ACUTE angle θ at the crossing of two non-parallel lines, computed from the slopes alone by tan θ = |(m₁ − m₂)/(1 + m₁m₂)| — Equation (2.7). The absolute value is the acute-angle clause; the obtuse angle is the supplement 180° − θ. Pinned witness: slopes 2 and −3 give tan θ = 1, θ = 45° (Figure F1).' },
        { term: 'perpendicularity test', def: 'Two lines are perpendicular exactly when the machine’s denominator vanishes: 1 + m₁m₂ = 0, that is m₁m₂ = −1 — each slope the negative reciprocal of the other. Engine witness: (4/3)(−3/4) = −1 for the spine line L and its perpendicular member 4x − 3y + 2 = 0 through (1, 2).' },
        { term: 'parallel lines (angle reading)', def: 'Two lines are parallel exactly when the machine’s numerator vanishes: m₁ = m₂, so the angle between them collapses to 0°. The parallel family 3x + 4y + k = 0 keeps its coefficients because slope lives in −a/b, and the gap between two such lines is measured by Equation (2.9).' },
        { term: 'distance of a point from a line', def: 'The length of the perpendicular segment from P(x₁, y₁) to L: ax + by + c = 0: d = |ax₁ + by₁ + c|/√(a² + b²) — Equation (2.8), derived by computing one triangle’s area two ways (Figure F2: ½·5·d = 0.5 forcing d = 1/5). Witnesses: 1/5 = 0.2000000, 3, and 12/5 = 2.4000000.' },
        { term: 'distance between parallel lines', def: 'The perpendicular gap between ax + by + c = 0 and ax + by + c′ = 0 with MATCHED coefficients: |c′ − c|/√(a² + b²) — Equation (2.9). Pinned witness: 3x + 4y = 12 vs 3x + 4y = 3 gives 9/5 = 1.8000000, the origin ray split into 2.4 and 0.6 (Figure F3). Normalize mismatched scalings before subtracting.' },
        { term: 'foot of the perpendicular', def: 'The point M where the perpendicular from P(x₁, y₁) lands on L: M = (x₁ + λa, y₁ + λb) with λ = −(ax₁ + by₁ + c)/(a² + b²) — the first half of Equation (2.10). It satisfies L(M) = 0 by construction and PM = |λ|√(a² + b²) equals the distance. Witness: λ = 1/25 = 0.04, M = (1.1200, 2.1600).' },
        { term: 'image of a point in a line', def: 'The mirror reflection Q of P in L: the same perpendicular walk taken twice, Q = (x₁ + 2λa, y₁ + 2λb) — the second half of Equation (2.10). The foot M is the midpoint of P and Q, and the census value flips sign: L(Q) = −L(P). Witness: (31/25, 58/25) = (1.2400, 2.3200), sign flipped from −1 to +1 (Figure F4).' },
        { term: 'sides of a line (the sign census)', def: 'L(x, y) = ax + by + c divides the plane into the half-planes L > 0 and L < 0; two points are on the same side iff their census values share a sign, on opposite sides iff the product L(P₁)·L(P₂) < 0 — Equation (2.11). The origin’s side is read from the sign of c. Witnesses: −15 vs +22 opposite; 1 and 3 same side (Figure F5).' },
        { term: 'strip between parallels', def: 'The band between two parallel lines with matched coefficients: |ax + by + c| < |c′ − c|, each boundary the midline constant shifted by ±|c′ − c|. In true distance each boundary sits |c′ − c|/√(a² + b²) from the midline. Engine pin: |3x + 4y − 12| < 2.5 is the band between 3x + 4y = 9.5 and 14.5, width 1.0, membership one substitution (Figure F6).' },
        { term: 'concurrency of three lines', def: 'Three lines passing through ONE common point. The working test: solve two equations, substitute the meeting into the third, require the census value to vanish; the certificate is the vanishing 3 × 3 coefficient determinant — Equation (2.12), which also covers the all-parallel degenerate case. Witness: the trio of Figure F7 meets at I = (3/5, 8/5) = (0.6, 1.6), determinant 6 + 24 − 30 = 0.' },
        { term: 'amplitude bound', def: 'The distance from every point (cos t, sin t) of the unit circle to L: 3x + 4y − 12 = 0 is |3cos t + 4sin t − 12|/5, and since 3cos t + 4sin t = 5cos(t − 53.1301024°) swings in [−5, 5] — amplitude √(3² + 4²) — the distances fill [7/5, 17/5] = [1.4, 3.4], attained at (3/5, 4/5) and (−3/5, −4/5). The radius arithmetic 2.4 ± 1 confirms it (Figure F8).' },
        { term: 'the census value L(P)', def: 'The number ax₁ + by₁ + c produced by substituting P into the line’s own left side — the raw material of the whole lesson: its absolute value over √(a² + b²) is the distance, its sign names the side, its zero certifies membership, its flip certifies reflection, and its vanishing at a meeting point certifies concurrency. One substitution, six machines.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The angle machine',
      latex: '\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right| \\qquad \\text{(acute angle; supplement } 180^{\\circ} - \\theta \\text{ on request)}',
      note: 'Equation (2.7), derived from tan(A − B) with m = tan(inclination). Numerator zero: parallel. Denominator zero: perpendicular (m₁m₂ = −1). Witness: slopes 2, −3 → tan θ = 1 → θ = 45°; our own pair 3, 1/3 → tan θ = 4/3 → 53.1301024°, supplement 126.8698976°.',
    },
    {
      kind: 'formula',
      name: 'The distance drop',
      latex: 'd = \\frac{|a x_1 + b y_1 + c|}{\\sqrt{a^2 + b^2}} \\qquad \\text{(origin: } d = |c|/\\sqrt{a^2 + b^2}\\text{)}',
      note: 'Equation (2.8), derived by computing the intercept triangle’s area two ways (Figure F2: ½·5·d = 0.5). Witnesses: d((1, 2), L) = 1/5 = 0.2000000; d((3, 4), 3x − 4y − 8 = 0) = 3; d(O, L) = 12/5 = 2.4000000. Substitute first, strip the sign second, divide third.',
    },
    {
      kind: 'formula',
      name: 'The parallel gap',
      latex: 'd = \\frac{|c\\prime - c|}{\\sqrt{a^2 + b^2}} \\qquad \\text{(matched } a, b \\text{ required)}',
      note: 'Equation (2.9). Normalize mismatched scalings first (6x + 8y = 6 → 3x + 4y = 3). Witness: |12 − 3|/5 = 9/5 = 1.8000000, cross-checked by the origin ray: 2.4 − 0.6 = 1.8. Own witnesses: |15 − (−35)|/10 = 5 and 5/√2 = 3.5355339.',
    },
    {
      kind: 'formula',
      name: 'The foot and image machine',
      latex: 'M = (x_1 + \\lambda a, \\; y_1 + \\lambda b), \\quad \\lambda = -\\frac{a x_1 + b y_1 + c}{a^2 + b^2}; \\qquad Q = (x_1 + 2\\lambda a, \\; y_1 + 2\\lambda b)',
      note: 'Equation (2.10): one walk to the foot, two walks to the image; L(M) = 0 by construction, M the midpoint of P and Q, L(Q) = −L(P), PM = |λ|√(a² + b²) = the distance. Witness: λ = 1/25 = 0.04, foot (1.1200, 2.1600), image (1.2400, 2.3200); own line 2x + 5y − 10 = 0 from (3, 1): λ = −1/29, foot (85/29, 24/29).',
    },
    {
      kind: 'formula',
      name: 'The concurrency certificate',
      latex: '\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = 0 \\qquad \\text{(concurrent or all-parallel)}',
      note: 'Equation (2.12), the substitution test with fractions cleared: solve two, substitute in the third. Witness: |2 3 −6; 1 −1 1; 3 2 −5| = 6 + 24 − 30 = 0 with I = (3/5, 8/5) = (0.6, 1.6) on 3x + 2y − 5 = 0; our own trio through (2, 3) with determinant 4 − 12 + 8 = 0.',
    },
    {
      kind: 'table',
      caption: 'The side-census table — Equation (2.11) as a field register. Two substitutions per row, one multiplication per verdict: the sign of each census value names the side, and the product of two signs settles every same-side or opposite-side question without any picture.',
      head: ['point', 'line', 'census value L(P)', 'sign', 'verdict'],
      rows: [
        ['(3, 4)', '3x − 4y − 8 = 0', '9 − 16 − 8 = −15', 'negative', 'origin side of L'],
        ['(2, −6)', '3x − 4y − 8 = 0', '6 + 24 − 8 = +22', 'positive', 'opposite side from (3, 4)'],
        ['(0, 0)', '3x − 4y − 8 = 0', '−8', 'negative', 'same side as (3, 4)'],
        ['(1, 2)', 'x + y − 2 = 0', '1 + 2 − 2 = +1', 'positive', 'same side as (2, 3)'],
        ['(2, 3)', 'x + y − 2 = 0', '2 + 3 − 2 = +3', 'positive', 'same side as (1, 2)'],
        ['(4, 0)', '3x + 4y − 12 = 0', '0', 'zero', 'ON the line — no side at all'],
      ],
    },
    {
      kind: 'table',
      caption: 'The distance-family table — every measuring machine of this lesson in one register, each with its pinned witness. The denominator is always the coefficient length √(a² + b²); the numerator is always a census value or a difference of census values — the six machines of the lesson differ only in what they substitute.',
      head: ['quantity', 'machine', 'witness', 'value'],
      rows: [
        ['point to line', 'd = |ax₁ + by₁ + c|/√(a² + b²)', '(1, 2) vs 3x + 4y − 12 = 0', '1/5 = 0.2000000'],
        ['origin to line', 'd = |c|/√(a² + b²)', 'O vs 3x + 4y − 12 = 0', '12/5 = 2.4000000'],
        ['point to line (integer)', 'same machine, clean numerator', '(3, 4) vs 3x − 4y − 8 = 0', '3'],
        ['parallel gap', 'd = |c′ − c|/√(a² + b²)', '3x + 4y = 12 vs 3x + 4y = 3', '9/5 = 1.8000000'],
        ['foot step', 'λ = −(ax₁ + by₁ + c)/(a² + b²)', '(1, 2) to L', 'λ = 1/25 = 0.04, foot (1.12, 2.16)'],
        ['image step', 'double λ: Q = P + 2λ(a, b)', '(1, 2) in L', 'image (1.24, 2.32), midpoint M'],
        ['strip half-width', '|c′ − c|/√(a² + b²) each side of the midline', 'band 9.5 to 14.5 about 12', '0.5 each side, 1.0 full'],
        ['amplitude band', '|s − 12|/5, s ∈ [−5, 5]', 'unit circle vs L', '[7/5, 17/5] = [1.4, 3.4]'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. quiz — key [4, 2, 3, 1, 0], PINNED (42310)                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The acute angle between the lines y = 2x + 1 and y = −3x + 7 is',
          options: [
            '60° — the tangent machine averaged with the inclination of the steeper line',
            '135° — the angle the picture shows between the two rightward rays',
            '30° — half of the 60° the slopes seem to suggest',
            '90° — opposite signs of the slopes force a right angle',
            '45° — tan θ = |(2 − (−3))/(1 + 2·(−3))| = |5/(−5)| = 1',
          ],
          answer: 4,
          explain: 'Run Equation (2.7) on the slopes alone: tan θ = |(m₁ − m₂)/(1 + m₁m₂)| = |(2 − (−3))/(1 + 2·(−3))| = |5/(−5)| = 1, and arctan 1 = 45° — option (e), the engine’s pinned witness. Option (a) invents an averaging rule that no machine performs. Option (b) is the SUPPLEMENT — the angle between the rightward rays is indeed 135°, but the formula and the convention return the acute angle, and the question asks for it. Option (c) halves nothing that exists. Option (d) is the classic sign-panic error: opposite slope signs only make the denominator negative — here 1 − 6 = −5 — and the absolute value absorbs it; perpendicularity needs the product m₁m₂ = −1, and 2·(−3) = −6 is not −1.',
        },
        {
          q: 'The distance of the point (1, 2) from the line 3x + 4y − 12 = 0 is',
          options: [
            '1/25 = 0.04 — the value of λ, the walk parameter',
            '1 — the census value 3·1 + 4·2 − 12, taken as the distance itself',
            '1/5 = 0.2000000 — |−1| divided by the coefficient length 5',
            '12/5 = 2.4000000 — the origin’s distance, reused for the point',
            '5 — the coefficient length itself',
          ],
          answer: 2,
          explain: 'The machine substitutes, strips the sign, then divides by √(a² + b²): the census value is 3·1 + 4·2 − 12 = −1, the coefficient length is √(9 + 16) = 5, so d = |−1|/5 = 1/5 = 0.2000000 — option (c), the engine’s pinned witness. Option (a) quotes λ = 1/25, the foot-walk parameter, whose LENGTH-step |λ|·5 = 1/5 is the distance — λ itself is not it. Option (b) forgets the division by the coefficient length: the census value measures in unnormalized units. Option (d) is the origin’s distance, a different point entirely. Option (e) divides in the wrong direction — 5 is what you divide BY.',
        },
        {
          q: 'The foot of the perpendicular from (1, 2) to 3x + 4y − 12 = 0 is',
          options: [
            '(1.12, 2.32) — the abscissa of the foot with the ordinate of the image',
            '(28/25, 58/25) — the foot’s abscissa with the image’s ordinate',
            '(31/25, 54/25) — the image’s abscissa with the foot’s ordinate',
            '(28/25, 54/25) = (1.12, 2.16) — P + λ(a, b) with λ = 1/25',
            '(1.24, 2.32) = (31/25, 58/25) — that IS the foot',
          ],
          answer: 3,
          explain: 'The machinery: λ = −(3·1 + 4·2 − 12)/25 = 1/25 = 0.04, so the foot is (1 + 3/25, 2 + 4/25) = (28/25, 54/25) = (1.1200, 2.1600) — option (d), the engine’s pinned witness, verifiable on the line: 3(28/25) + 4(54/25) = (84 + 216)/25 = 12 exactly. Options (a), (b) and (c) are frankenstein points mixing the foot’s entries with the image’s (1.24, 2.32); each fails the on-line check. Option (e) quotes the IMAGE — the doubled walk P + 2λ(a, b) — which lies on the far side of L, not on it: its census value is +1, not 0.',
        },
        {
          q: 'In the image machinery, the image Q of P(x₁, y₁) in L: ax + by + c = 0 is',
          options: [
            'P + λ(a, b) — one walk of the foot step',
            'P + (λ/2)(a, b) — half the foot step',
            'P + 2λ(a, b) — the walk doubled, M the midpoint of P and Q',
            'P − λ(a, b) — the walk reversed',
            'P + λ(a² + b²)(a, b) — the walk scaled by the coefficient square',
          ],
          answer: 2,
          explain: 'A reflection walks from P to the mirror and then the same distance again: the foot M = P + λ(a, b) is reached by ONE step, and the image by TWO — Q = P + 2λ(a, b), with M exactly the midpoint of P and Q — option (c). The pinned witness doubles 1/25: (1, 2) + (6/25, 8/25) = (31/25, 58/25) = (1.2400, 2.3200). Option (a) is the FOOT, not the image. Option (b) stops halfway. Option (d) walks AWAY from the line back toward the census side P came from. Option (e) confuses the step count λ with the step length |λ|√(a² + b²): the walk is λ steps of vector (a, b), and multiplying by a² + b² again would overshoot by a factor of 25 here.',
        },
        {
          q: 'For the line 3x − 4y − 8 = 0, the points (3, 4) and (2, −6) satisfy L(3, 4) = −15 and L(2, −6) = +22. Which verdict is correct?',
          options: [
            'same side — both magnitudes exceed the coefficient length 5',
            'opposite sides — the census signs disagree (product −330 < 0)',
            'same side — the product (−15)(+22) is positive',
            '(3, 4) lies on the line, since its distance is 3',
            '(2, −6) lies on the line, since its value is +22',
          ],
          answer: 1,
          explain: 'Equation (2.11) decides by signs alone: −15 and +22 disagree, so the product (−15)(+22) = −330 is negative and the points are on OPPOSITE sides — option (b), the engine’s pinned census. Option (a) invents a magnitude rule: distances compare points to the LINE, not sides to each other. Option (c) botches the arithmetic — a negative times a positive is negative. Options (d) and (e) confuse nonzero census values with membership: a point on the line reads exactly 0, and neither witness does; (3, 4) is at distance |−15|/5 = 3 from the line and (2, −6) at |22|/5 = 4.4 — both off the line, on opposite sides.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. exercises — 15 on the L1..L6 ladder                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Angle, Distance, Foot, Image, Side, Concurrency',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Compute the acute angle between the lines y = 3x − 1 and y = x/3 + 4, and state the obtuse angle at the same crossing.',
            solution: [
              'Read the slopes: m₁ = 3 and m₂ = 1/3 — the lines are non-vertical, and 1 + m₁m₂ = 1 + 1 = 2 ≠ 0, so the machine is legal.',
              'Run Equation (2.7): tan θ = |(3 − 1/3)/(1 + 3·(1/3))| = |(8/3)/2| = 4/3.',
              'Land the angle: θ = arctan(4/3) = 53.1301024° — the 3-4-5 fingerprint in angle form.',
              'Take the supplement for the obtuse reading: 180° − 53.1301024° = 126.8698976° — same two lines, the other pair of rays.',
              'Check the corollaries: m₁m₂ = 1 ≠ −1 (not perpendicular) and m₁ ≠ m₂ (not parallel) — an ordinary crossing, machine-certified.',
            ],
            answer: 'tan θ = 4/3; acute angle 53.1301024°; obtuse angle 126.8698976°.',
          },
          {
            q: 'Find the distance of the origin from 3x + 4y − 12 = 0, and then from 6x + 8y − 24 = 0. Explain why the two answers must agree.',
            solution: [
              'Run the origin case of Equation (2.8): the numerator is just |c|.',
              'First line: d = |−12|/√(3² + 4²) = 12/5 = 2.4000000 — the normal-form reading p of 2.1.',
              'Second line: d = |−24|/√(6² + 8²) = 24/10 = 2.4000000 — the same number.',
              'Why they must agree: 6x + 8y − 24 = 0 is the first equation multiplied by 2 — the SAME geometric line, so the distance cannot change.',
              'The machine respects the scaling because numerator and denominator both doubled: |−24|/10 = 12/5 — the census value is scale-aware, which is why Equation (2.8) never needs the line pre-normalized.',
            ],
            answer: '12/5 = 2.4000000 from both equations — scaling an equation scales numerator and denominator alike, leaving the distance unchanged.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Compute the distance of (3, 4) from 3x − 4y − 8 = 0, state which side of the line the point sits on, and verify your distance by the λ-walk.',
            solution: [
              'Substitute: L(3, 4) = 9 − 16 − 8 = −15 — negative, so the point is on the origin side (L(0, 0) = −8 shares the sign).',
              'Divide: d = |−15|/√(9 + 16) = 15/5 = 3 exactly.',
              'Price the walk: λ = −L(P)/(a² + b²) = 15/25 = 0.6.',
              'Walk: P + λ(a, b) = (3 + 1.8, 4 − 2.4) = (4.8, 1.6) — check it on the line: 3(4.8) − 4(1.6) − 8 = 14.4 − 6.4 − 8 = 0 exactly.',
              'Measure the walk: PM = |λ|·√(a² + b²) = 0.6·5 = 3 — the same distance from a second route, figure S1 drawing the whole construction true to scale.',
            ],
            answer: 'd = 3; (3, 4) is on the origin side (L = −15); the λ-walk lands on the foot (4.8, 1.6) and prices PM = 0.6·5 = 3.',
            figures: [
              {
                caption: 'Solved on the figure: the λ-walk from P(3, 4) to the foot M(4.8, 1.6) on 3x − 4y − 8 = 0, drawn true to scale at 36 pixels per unit — λ = 0.6, PM = 3, right angle at M, and the census value L(P) = −15 pinned.',
                svg: cg202S1(),
              },
            ],
          },
          {
            q: 'Show that the lines y = 2x + 3 and y = −x/2 + 1 are perpendicular, and explain what the angle machine reports in this case.',
            solution: [
              'Compute the product of the slopes: m₁m₂ = 2·(−1/2) = −1 — the perpendicularity clause fires.',
              'Watch the machine: 1 + m₁m₂ = 1 − 1 = 0, so tan θ = |(m₁ − m₂)/0| — division by zero, the tangent undefined.',
              'The report: θ = 90° exactly — the machine’s degenerate reading, not a failure.',
              'Geometric check: slope 2 inclines at arctan 2 = 63.4349487°; slope −1/2 inclines at −26.5650512°; the difference is 90.0000000° — the inclinations themselves confirm it.',
              'Hence the habit: whenever 1 + m₁m₂ = 0, declare perpendicularity directly — never attempt to divide by zero.',
            ],
            answer: 'm₁m₂ = −1, the denominator 1 + m₁m₂ = 0 vanishes, and the machine reports θ = 90° — perpendicularity as the degenerate reading of Equation (2.7).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Compute the distance of the point (5, −2) from the line 2x − 5y + 9 = 0, reporting the exact value and its 7-decimal form.',
            solution: [
              'Substitute: L(5, −2) = 10 + 10 + 9 = 29 — positive, and the origin’s own value L(0, 0) = +9 shares the sign, so the point is on the origin’s side of the line.',
              'Coefficient length: √(2² + (−5)²) = √(4 + 25) = √29.',
              'Divide: d = 29/√29 = √29 — the numerator is exactly the coefficient length squared, a designed collapse.',
              'Report honestly: d = √29 = 5.3851648 to seven decimals — irrational, and stated without embarrassment.',
              'Check the scale: the distance came out EQUAL to the coefficient length, because the numerator 29 was (√29)² — a witness worth remembering: when |L(P)| = a² + b², the distance is √(a² + b²) itself.',
            ],
            answer: 'd = 29/√29 = √29 = 5.3851648 — the numerator engineered to be the coefficient length’s own square.',
          },
          {
            q: 'For the line 2x − y + 3 = 0, decide whether (1, 1) and (−3, 0) are on the same side or opposite sides, and whether (1, 1) and (−2, −2) are.',
            solution: [
              'Substitute for (1, 1): L = 2 − 1 + 3 = +4.',
              'Substitute for (−3, 0): L = −6 + 0 + 3 = −3 — the sign disagrees with +4, so (1, 1) and (−3, 0) are on OPPOSITE sides (product −12 < 0).',
              'Substitute for (−2, −2): L = −4 + 2 + 3 = +1 — the sign agrees with +4, so (1, 1) and (−2, −2) are on the SAME side (product 4 > 0).',
              'Locate the origin: L(0, 0) = +3 — the origin shares the +4/+1 side with (1, 1) and (−2, −2), and opposes (−3, 0).',
              'Hence the routine: two substitutions and one sign comparison per pair — no plotting, no distances, Equation (2.11) throughout.',
            ],
            answer: '(1, 1) vs (−3, 0): opposite sides; (1, 1) vs (−2, −2): same side; the origin sits with (1, 1) and (−2, −2).',
          },
          {
            q: 'Find the distance between the parallel lines 6x − 8y + 15 = 0 and 6x − 8y − 35 = 0, and between x + y − 2 = 0 and x + y − 7 = 0.',
            solution: [
              'First pair — coefficients already matched: the coefficient length is √(36 + 64) = 10.',
              'Gap: d = |15 − (−35)|/10 = 50/10 = 5 exactly.',
              'Second pair — matched again: coefficient length √(1 + 1) = √2.',
              'Gap: d = |−2 − (−7)|/√2 = 5/√2 = 3.5355339 — irrational, reported to seven decimals.',
              'Cross-check the first pair by the origin ray: the origin distances are 15/10 = 1.5 and 35/10 = 3.5, both along the SAME normal (6, −8)/10; the constants 15 and −35 carry opposite signs, so the origin lies BETWEEN the lines and the gap is the sum 1.5 + 3.5 = 5 — the machine’s |15 − (−35)|/10 delivers the sum with no case-splitting.',
            ],
            answer: '5 exactly for the 6x − 8y pair; 5/√2 = 3.5355339 for the x + y pair — both with matched coefficients throughout.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Find the foot of the perpendicular from (1, 2) to 3x + 4y − 12 = 0 and the image of (1, 2) in the same line; verify the foot on the line and the midpoint claim.',
            solution: [
              'Census and square: L(1, 2) = −1 and a² + b² = 25.',
              'Price the walk: λ = −(−1)/25 = 1/25 = 0.04.',
              'Foot: M = (1 + 3/25, 2 + 4/25) = (28/25, 54/25) = (1.1200, 2.1600).',
              'Verify on the line: 3(28/25) + 4(54/25) − 12 = (84 + 216 − 300)/25 = 0 — the foot satisfies L exactly.',
              'Image: Q = (1 + 6/25, 2 + 8/25) = (31/25, 58/25) = (1.2400, 2.3200).',
              'Midpoint check: ((1 + 31/25)/2, (2 + 58/25)/2) = (28/25, 54/25) = M — the mirror certificate, with L(Q) = +1 the sign flipped as reflection demands.',
            ],
            answer: 'λ = 1/25; foot (28/25, 54/25) = (1.1200, 2.1600), on the line; image (31/25, 58/25) = (1.2400, 2.3200), midpoint the foot, sign flipped.',
          },
          {
            q: 'Decide the membership of (1, 2), (2, 1), (0, 0), (5, 5) and (4, 0) in the strip |3x + 4y − 12| < 2.5, and state the strip’s full perpendicular width.',
            solution: [
              'Membership is one substitution per point into |3x + 4y − 12|.',
              '(1, 2): |3 + 8 − 12| = 1 < 2.5 — inside.',
              '(2, 1): |6 + 4 − 12| = 2 < 2.5 — inside, closer to the 9.5 boundary.',
              '(0, 0): |−12| = 12 > 2.5 — outside; (5, 5): |15 + 20 − 12| = 23 > 2.5 — outside.',
              '(4, 0): |0| = 0 — the point is ON the midline 3x + 4y = 12 itself, hence inside for any width.',
              'Width: the boundaries are 3x + 4y = 9.5 and 14.5, each 2.5/5 = 0.5 from the midline — full perpendicular width 1.0.',
            ],
            answer: '(1, 2) and (2, 1) inside; (0, 0) and (5, 5) outside; (4, 0) on the midline; the strip is 1.0 wide (0.5 each side of L).',
          },
          {
            q: 'Show that the three lines 2x + 3y − 6 = 0, x − y + 1 = 0 and 3x + 2y − 5 = 0 are concurrent, and give the determinant certificate.',
            solution: [
              'Solve the first two: doubling the second and subtracting from the first kills x — (2x + 3y − 6) − 2(x − y + 1) = 5y − 8 = 0, so y = 8/5.',
              'Back-substitute: 2x = 6 − 3(8/5) = 6/5, so x = 3/5 — the candidate meeting is I = (3/5, 8/5) = (0.6, 1.6).',
              'Substitute in the third: 3(3/5) + 2(8/5) − 5 = (9 + 16 − 25)/5 = 0 exactly — I lies on the third line, the trio is concurrent.',
              'Certificate: |2 3 −6; 1 −1 1; 3 2 −5| = 2(5 − 2) − 3(−5 − 3) − 6(2 + 3) = 6 + 24 − 30 = 0 — the vanishing determinant, concurrent rather than all-parallel because the first two lines meet.',
              'Figure S2 draws the meeting true to scale with the substitution tag pinned at I.',
            ],
            answer: 'Concurrent at I = (3/5, 8/5) = (0.6, 1.6); the determinant 6 + 24 − 30 = 0 seals it.',
            figures: [
              {
                caption: 'Solved on the figure: the pinned trio through I(3/5, 8/5), true to scale at 62 pixels per unit — elimination giving y = 8/5 and x = 3/5, the substitution tag L₃(I) = 0, and the determinant expansion 6 + 24 − 30 = 0.',
                svg: cg202S2(),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Find the foot of the perpendicular from P(3, 1) to the line 2x + 5y − 10 = 0, then the image of P in the line; verify the foot on the line and the midpoint claim.',
            solution: [
              'Census first: L′(3, 1) = 6 + 5 − 10 = +1 — P is on the far side from the origin, so λ will come out negative.',
              'Price the walk: λ = −1/(2² + 5²) = −1/29.',
              'Foot: M = (3 + 2·(−1/29), 1 + 5·(−1/29)) = (3 − 2/29, 1 − 5/29) = (85/29, 24/29) = (2.9310345, 0.8275862).',
              'Verify on the line: 2(85/29) + 5(24/29) − 10 = (170 + 120 − 290)/29 = 0 exactly — the foot is certified.',
              'Image: Q = (3 − 4/29, 1 − 10/29) = (83/29, 19/29) = (2.8620690, 0.6551724).',
              'Midpoint check: ((3 + 83/29)/2, (1 + 19/29)/2) = (85/29, 24/29) = M; the walk length PM = |λ|√29 = √29/29 = 1/√29 = 0.1856953 — figure S3 draws the whole construction in local view.',
            ],
            answer: 'λ = −1/29; foot (85/29, 24/29) = (2.9310345, 0.8275862), on the line; image (83/29, 19/29) = (2.8620690, 0.6551724), midpoint the foot; PM = 0.1856953.',
            figures: [
              {
                caption: 'Solved on the figure: the double perpendicular walk from P(3, 1) across L′: 2x + 5y = 10 — foot M(85/29, 24/29), image Q(83/29, 19/29), λ = −1/29, PM = MQ = 1/√29 — drawn true to scale at 460 pixels per unit.',
                svg: cg202S3(),
              },
            ],
          },
          {
            q: 'A point moves on the unit circle x² + y² = 1. Show that its distance from L: 3x + 4y − 12 = 0 always lies between 7/5 and 17/5, and identify where each extreme is attained.',
            solution: [
              'Parametrise: the moving point is (cos t, sin t), and the distance machine gives d(t) = |3cos t + 4sin t − 12|/5.',
              'Collapse the sinusoid: 3cos t + 4sin t = 5cos(t − α) with α = arctan(4/3) = 53.1301024° — the amplitude √(3² + 4²) = 5 is the coefficient length itself.',
              'Bound the moving part: 3cos t + 4sin t ∈ [−5, 5] for every t.',
              'Price the band: |s − 12|/5 for s ∈ [−5, 5] is largest when s = −5: |−17|/5 = 17/5 = 3.4; smallest when s = 5: |−7|/5 = 7/5 = 1.4.',
              'Identify the extremes: s = 5 at t = α — the point (3/5, 4/5), the near point; s = −5 at t = α + 180° — the point (−3/5, −4/5), the far point.',
              'Geometric cross-check: d(O, L) = 2.4, and the circle subtracts or adds its radius along the normal — 2.4 − 1 = 1.4 and 2.4 + 1 = 3.4, the same band, no calculus spent.',
            ],
            answer: 'The distances fill [7/5, 17/5] = [1.4, 3.4]: minimum 1.4 at (3/5, 4/5), maximum 3.4 at (−3/5, −4/5) — amplitude √(3² + 4²) = 5 doing the work.',
          },
          {
            q: 'For which value of k are the lines x + 2y − 4 = 0, 3x − y + 1 = 0 and kx + y − 7 = 0 concurrent? Verify your answer twice.',
            solution: [
              'Solve the first two: from the second, y = 3x + 1; substitute into the first: x + 2(3x + 1) − 4 = 0 gives 7x − 2 = 0, so x = 2/7.',
              'Then y = 3(2/7) + 1 = 13/7 — the first two lines meet at (2/7, 13/7).',
              'Impose concurrency: k(2/7) + 13/7 − 7 = 0 → 2k/7 = 36/7 → k = 18.',
              'Verify once: 18·(2/7) + 13/7 = (36 + 13)/7 = 49/7 = 7 — the third equation reads exactly 0 at (2/7, 13/7).',
              'Verify twice — the determinant: |1 2 −4; 3 −1 1; 18 1 −7| = 1(7 − 1) − 2(−21 − 18) − 4(3 + 18) = 6 + 78 − 84 = 0 — the certificate agrees, and k = 18 is the unique value.',
            ],
            answer: 'k = 18: the trio meets at (2/7, 13/7), confirmed by direct substitution and by the vanishing determinant 6 + 78 − 84 = 0.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'A point moves on the circle x² + y² = 4. Find the minimum and maximum of its distance from L: 3x + 4y − 12 = 0, and name the points where both extremes are attained.',
            solution: [
              'Scale the moving census: for (2cos t, 2sin t), the moving part is 3(2cos t) + 4(2sin t) = 2(3cos t + 4sin t) ∈ 2·[−5, 5] = [−10, 10] — the radius multiplies the amplitude.',
              'Price the band: d = |s − 12|/5 with s ∈ [−10, 10]; the maximum is at s = −10: |−22|/5 = 22/5 = 4.4.',
              'The minimum needs care: |s − 12| is smallest at the largest s, namely s = 10, giving |10 − 12|/5 = 2/5 = 0.4 — the interval [−10, 10] does NOT reach 12, so the distance never vanishes: the circle does not touch the line.',
              'Identify the extremes: s = 10 at (2cos α, 2sin α) with α = 53.1301024° — the point (6/5, 8/5); s = −10 at (−6/5, −8/5).',
              'Geometric cross-check: d(O, L) = 2.4 with radius 2 gives 2.4 − 2 = 0.4 and 2.4 + 2 = 4.4 — the same pair, the radius arithmetic again.',
              'Hence the insight: min 2/5 = 0.4 at (6/5, 8/5), max 22/5 = 4.4 at (−6/5, −8/5) — and the positive minimum certifies the circle misses the line.',
            ],
            answer: 'Minimum 2/5 = 0.4 at (6/5, 8/5); maximum 22/5 = 4.4 at (−6/5, −8/5) — the circle approaches but never touches L.',
          },
          {
            q: 'Let Q be the image of the origin in the line L: 3x + 4y − 12 = 0. Find Q, verify d(O, Q) = 2·d(O, L), and compute the area of the triangle formed by Q and the two intercepts of L.',
            solution: [
              'Walk from the origin: L(O) = −12 and a² + b² = 25, so λ = 12/25 = 0.48.',
              'Foot first: F = (0, 0) + λ(3, 4) = (36/25, 48/25) = (1.44, 1.92) — check on the line: 3(36/25) + 4(48/25) = (108 + 192)/25 = 12 exactly.',
              'Image: Q = (0, 0) + 2λ(3, 4) = (72/25, 96/25) = (2.88, 3.84).',
              'Mirror law in distances: OQ = |2λ|·√(a² + b²) = (24/25)·5 = 24/5 = 4.8 = 2 × 2.4 — twice the origin distance, with F the midpoint of O and Q and all three collinear along the normal (3, 4)/5.',
              'The triangle: the intercepts are A(4, 0) and B(0, 3); the shoelace on A, Q, B gives ½|4(96/25 − 3) + (72/25)(3 − 0) + 0(0 − 96/25)| = ½|(84 + 216)/25| = ½·12 = 6.',
              'Figure S4 draws the whole construction true to scale — the amber triangle AQB of area 6 with the normal walk through it.',
            ],
            answer: 'Q = (72/25, 96/25) = (2.88, 3.84); OQ = 24/5 = 4.8 = 2 × d(O, L); the triangle with intercepts A(4, 0), B(0, 3) has area 6 exactly.',
            figures: [
              {
                caption: 'Solved on the figure: the origin’s normal walk through the foot F(1.44, 1.92) to the image Q(2.88, 3.84), with the amber triangle AQB over the intercepts A(4, 0), B(0, 3) — shoelace area 6, OQ = 4.8 = 2 × 2.4, true to scale at 62 pixels per unit.',
                svg: cg202S4(),
              },
            ],
          },
        ] },
/* >>> EXERCISE SETS APPEND ABOVE THIS LINE — KEEP CLOSED <<< */
      ],
    },

/* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}
