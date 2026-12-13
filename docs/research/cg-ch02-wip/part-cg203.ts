import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* DLD slate palette — the locked lesson palette, nothing outside it   */
/* ------------------------------------------------------------------ */
const cg203C = {
  ink: '#1e293b', // primary text, dark badge digits
  mid: '#334155', // second-level labels, computed values
  sec: '#64748b', // secondary labels, quiet axes
  light: '#94a3b8', // faint unit ticks, guides
  panel: '#e2e8f0', // tinted fills, fan bands
  blue: '#2563eb', // structure strokes, axes, parent L1
  green: '#059669', // members, verified distances, nearest member
  violet: '#7c3aed', // accent: the farthest member, pencil highlights
  amber: '#d97706', // key pinned values, the pivot I, sweep arrows
  red: '#dc2626', // right angles, verdicts, warnings
  white: '#ffffff', // badge discs and paint-order halos only
}
const cg203F = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg203 SVG helpers (plain text only — no $, minus is U+2212, no      */
/* carets; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)      */
/* ------------------------------------------------------------------ */
const cg203Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg203C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg203F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg203Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg203C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg203F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg203C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg203Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg203C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg203Dot = (x: number, y: number, color = cg203C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg203Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg203Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg203Circ = (cx: number, cy: number, r: number, color = cg203C.blue, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen; ccw = true flips to counterclockwise  */
const cg203Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = cg203C.amber, w = 1.8, ccw = false,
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
const cg203Badge = (x: number, y: number, s: string, ring = cg203C.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${cg203C.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${cg203F}" font-size="11.5" fill="${cg203C.ink}" text-anchor="middle" font-weight="700" stroke="${cg203C.white}" stroke-width="3" paint-order="stroke">${s}</text>`

/** tag — the badge law for multi-character verdicts: pill h 30,         */
/** dark digit >= 10.5, colour carried by the 3px ring, white fill       */
const cg203Tag = (x: number, y: number, s: string, ring = cg203C.amber, size = 11.5): string => {
  const w = 16 + s.length * (size * 0.62)
  return `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - 15).toFixed(1)}" width="${w.toFixed(1)}" height="30" rx="15" fill="${cg203C.white}" stroke="${ring}" stroke-width="3"/>` +
    `<text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}" font-family="${cg203F}" font-size="${size}" fill="${cg203C.ink}" text-anchor="middle" font-weight="700">${s}</text>`
}

const cg203RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = cg203C.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg203Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg203Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg203C.amber, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg203Line(sx, sy, ex, ey, color, w, dash) + cg203Head(x2, y2, ux, uy, color) +
    (both ? cg203Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg203Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the pencil fan: six members of F(λ) through        */
/* I(3/5, 8/5), each badged with its λ; the dashed λ→∞ limit L2;       */
/* O (230, 380), u = 90, true to scale                                 */
/* ------------------------------------------------------------------ */
const cg203F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 230, OY = 380, u = 90
  p.push(cg203Txt(380, 16, 'THE PENCIL FAN — SIX MEMBERS THROUGH I(3/5, 8/5), EACH BADGED WITH ITS λ', 13, cg203C.ink, 'middle', '700'))
  // axes
  p.push(cg203Line(40, OY, 720, OY, cg203C.blue, 2.8))
  p.push(cg203Head(720, OY, 1, 0, cg203C.blue))
  p.push(cg203Line(OX, 460, OX, 60, cg203C.blue, 2.8))
  p.push(cg203Head(OX, 56, 0, -1, cg203C.blue))
  p.push(cg203Txt(728, OY + 5, 'X', 12.5, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(216, 68, 'Y', 12.5, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4.5))
  p.push(cg203Txt(216, OY + 18, 'O', 12.5, cg203C.ink, 'end', '700'))
  // the six members (screen segments clipped at the 40..720 x 40..460 window)
  p.push(cg203Line(40, 236, 720, 236, cg203C.green, 2.6)) // λ = −2: y = 8/5
  p.push(cg203Line(40, 175, 720, 345, cg203C.sec, 2.4)) // λ = −1: x + 4y − 7 = 0
  p.push(cg203Line(40, 73.3, 620, 460, cg203C.blue, 2.8)) // λ = 0: parent L1
  p.push(cg203Line(153.3, 40, 433.3, 460, cg203C.violet, 2.4)) // λ = 1: 3x + 2y − 5 = 0
  p.push(cg203Line(235, 40, 340, 460, cg203C.mid, 2.4)) // λ = 2: 4x + y − 4 = 0
  p.push(cg203Line(284, 40, 284, 460, cg203C.ink, 2.4)) // λ = 3: x = 3/5 vertical
  p.push(cg203Line(220, 460, 480, 40, cg203C.light, 2.2, '7 5')) // L2, the λ → ∞ limit
  // dashed drops from I to the axes
  p.push(cg203Line(284, 236, 284, OY, cg203C.light, 1.6, '4 4'))
  p.push(cg203Line(284, 236, OX, 236, cg203C.light, 1.6, '4 4'))
  // the pivot I
  p.push(cg203Dot(284, 236, cg203C.amber, 6))
  p.push(cg203Circ(284, 236, 11, cg203C.amber, 2))
  p.push(cg203Halo(318, 258, 'I (3/5, 8/5)', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Halo(300, 375, '0.6', 10.5, cg203C.sec, 'start'))
  p.push(cg203Halo(216, 228, '1.6', 10.5, cg203C.sec, 'end'))
  // λ badges on the members
  p.push(cg203Badge(600, 236, 'λ=−2', cg203C.green))
  p.push(cg203Badge(660, 330, 'λ=−1', cg203C.sec))
  p.push(cg203Badge(100, 113, 'λ=0', cg203C.blue))
  p.push(cg203Badge(187, 90, 'λ=1', cg203C.violet))
  p.push(cg203Badge(239, 55, 'λ=2', cg203C.mid))
  p.push(cg203Badge(284, 400, 'λ=3', cg203C.ink))
  p.push(cg203Halo(500, 78, 'x − y + 1 = 0 — the λ → ∞ limit (dashed)', 11, cg203C.sec, 'start'))
  // footnotes
  p.push(cg203Txt(380, 448, 'F(λ) = (2x + 3y − 6) + λ(x − y + 1) = 0 — every member passes I(3/5, 8/5) = (0.6, 1.6): substitute and both parents vanish', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'slopes m(λ) = −(2+λ)/(3−λ): λ=−2 → 0 (horizontal), λ=0 → −2/3, λ=1 → −3/2, λ=2 → −4, λ=3 → ∞ (the vertical x = 3/5)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'the second parent x − y + 1 = 0 (dashed) is the λ → ∞ LIMIT, not a member — divide F(λ) by λ and let λ grow', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the fixed-point family a(x+1)+b(y+1)=0: four       */
/* members through the heart H(−1,−1), each badged with its (a, b);    */
/* O (330, 250), u = 60, true to scale                                 */
/* ------------------------------------------------------------------ */
const cg203F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 330, OY = 250, u = 60
  p.push(cg203Txt(380, 16, 'THE FIXED-POINT EXTRACTION — ONE HEART FOR EVERY (a, b)', 13, cg203C.ink, 'middle', '700'))
  // axes
  p.push(cg203Line(40, OY, 720, OY, cg203C.blue, 2.8))
  p.push(cg203Head(720, OY, 1, 0, cg203C.blue))
  p.push(cg203Line(OX, 460, OX, 60, cg203C.blue, 2.8))
  p.push(cg203Head(OX, 56, 0, -1, cg203C.blue))
  p.push(cg203Txt(728, OY + 5, 'X', 12.5, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(316, 68, 'Y', 12.5, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4.5))
  p.push(cg203Txt(316, OY + 18, 'O', 12.5, cg203C.ink, 'end', '700'))
  // the four members
  p.push(cg203Line(40, 80, 420, 460, cg203C.green, 2.6)) // (1, 1): x + y + 2 = 0
  p.push(cg203Line(40, 156.7, 495, 460, cg203C.blue, 2.6)) // (2, 3): 2x + 3y + 5 = 0
  p.push(cg203Line(40, 367.5, 720, 197.5, cg203C.violet, 2.6)) // (−1, 4): −x + 4y + 3 = 0
  p.push(cg203Line(220, 460, 360, 40, cg203C.mid, 2.6)) // (3, −1): 3x − y + 2 = 0
  // dashed drops from H to the axes
  p.push(cg203Line(270, 310, 270, OY, cg203C.light, 1.6, '4 4'))
  p.push(cg203Line(270, 310, OX, 310, cg203C.light, 1.6, '4 4'))
  // the heart H(−1, −1)
  p.push(cg203Dot(270, 310, cg203C.amber, 6))
  p.push(cg203Circ(270, 310, 16, cg203C.amber, 2.2))
  p.push(cg203Halo(238, 342, 'H (−1, −1)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Halo(256, 242, '−1', 10.5, cg203C.sec, 'end'))
  p.push(cg203Halo(338, 306, '−1', 10.5, cg203C.sec, 'start'))
  // (a, b) badges on the members
  p.push(cg203Badge(100, 140, '(1,1)', cg203C.green))
  p.push(cg203Badge(390, 390, '(2,3)', cg203C.blue))
  p.push(cg203Badge(600, 228, '(−1,4)', cg203C.violet))
  p.push(cg203Badge(300, 220, '(3,−1)', cg203C.mid))
  // member labels
  p.push(cg203Halo(120, 95, 'x + y + 2 = 0', 11, cg203C.green, 'start'))
  p.push(cg203Halo(520, 415, '2x + 3y + 5 = 0', 11, cg203C.blue, 'start'))
  p.push(cg203Halo(640, 240, '−x + 4y + 3 = 0', 11, cg203C.violet, 'start'))
  p.push(cg203Halo(180, 300, '3x − y + 2 = 0', 11, cg203C.mid, 'end'))
  // footnotes
  p.push(cg203Txt(380, 448, 'a(x + 1) + b(y + 1) = 0 expands to ax + by + (a + b) = 0 — collect by a and by b: x + 1 = 0 AND y + 1 = 0 force H(−1, −1)', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'four members drawn: (1, 1) → x + y + 2 = 0; (2, 3) → 2x + 3y + 5 = 0; (−1, 4) → −x + 4y + 3 = 0; (3, −1) → 3x − y + 2 = 0', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'two free parameters (a, b), yet every member vanishes at ONE point — the fixed point is the family’s heart: Equation (2.14)', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the centroid identity: triangle A(1,1) B(4,2)      */
/* C(3,5), G(8/3, 8/3), and the sum-zero member 16x−31y+40 = 0 through */
/* G; signed values +25/+42/−67 balance to zero; O (160,400), u = 70   */
/* ------------------------------------------------------------------ */
const cg203F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 160, OY = 400, u = 70
  p.push(cg203Txt(380, 16, 'THE CENTROID IDENTITY — THE SIGNED SUM OVER A, B, C BALANCES AT THE LINE THROUGH G', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(146, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(146, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the triangle
  p.push(cg203Poly([[230, 330], [440, 260], [370, 50]], cg203C.panel, 0.55, cg203C.blue, 2.4))
  // the sum-zero member through G
  p.push(cg203Line(40, 371.6, 682.5, 40, cg203C.amber, 2.8))
  // vertices
  p.push(cg203Dot(230, 330, cg203C.ink, 5.5))
  p.push(cg203Halo(218, 348, 'A (1, 1)', 11.5, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(440, 260, cg203C.ink, 5.5))
  p.push(cg203Halo(454, 262, 'B (4, 2)', 11.5, cg203C.ink, 'start', '700'))
  p.push(cg203Dot(370, 50, cg203C.ink, 5.5))
  p.push(cg203Halo(370, 38, 'C (3, 5)', 11.5, cg203C.ink, 'middle', '700'))
  // the centroid
  p.push(cg203Dot(346.7, 213.3, cg203C.amber, 6))
  p.push(cg203Circ(346.7, 213.3, 11, cg203C.amber, 2))
  p.push(cg203Halo(380, 232, 'G (8/3, 8/3)', 12, cg203C.ink, 'start', '700'))
  // signed-value tags
  p.push(cg203Tag(150, 290, 'L(A) = +25', cg203C.green))
  p.push(cg203Tag(490, 300, 'L(B) = +42', cg203C.green))
  p.push(cg203Tag(330, 90, 'L(C) = −67', cg203C.red))
  p.push(cg203Halo(560, 130, '16x − 31y + 40 = 0 — through G', 11, cg203C.amber, 'start'))
  // footnotes
  p.push(cg203Txt(380, 448, 'the identity L(A) + L(B) + L(C) = 3·L(G) on this member: +25 + 42 + (−67) = 0 = 3·L(G) with L(G) = 0 — Equation (2.15)', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'the zero-sum reading: a line passes through G exactly when its signed census values at the vertices ADD TO ZERO — the algebraic balance', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'G = ((1+4+3)/3, (1+2+5)/3) = (8/3, 8/3) = (2.6666667, 2.6666667) — the mean of the vertices, the balance point of the census', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the farthest-member geometry: I(3/5, 8/5),         */
/* Q(4, 3), the segment IQ, and the member 85x+35y−107 = 0 ⊥ to IQ     */
/* at I; the max distance IS |IQ| = 13√2/5; O (140,350), u = 85        */
/* ------------------------------------------------------------------ */
const cg203F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 140, OY = 350, u = 85
  p.push(cg203Txt(380, 16, 'THE FARTHEST MEMBER — PERPENDICULAR TO IQ AT I, DISTANCE EXACTLY |IQ|', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(108, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(126, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // context: the λ=0 parent faint, the dashed λ→∞ limit
  p.push(cg203Line(40, 113.3, 560, 460, cg203C.light, 1.6))
  p.push(cg203Line(40, 365, 365, 40, cg203C.light, 1.6, '7 5'))
  // the farthest member
  p.push(cg203Line(119.4, 40, 292.3, 460, cg203C.violet, 3))
  // the segment IQ (the perpendicular IS the distance)
  p.push(cg203Arrow(191, 214, 480, 95, cg203C.amber, 2.6, '', true))
  // right angle at I between the member and IQ
  p.push(cg203RA(191, 214, 0.3808, 0.9246, 0.9246, -0.3808, 13, cg203C.red))
  // points
  p.push(cg203Dot(191, 214, cg203C.amber, 6))
  p.push(cg203Circ(191, 214, 11, cg203C.amber, 2))
  p.push(cg203Halo(158, 238, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(480, 95, cg203C.ink, 6))
  p.push(cg203Halo(494, 92, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  // distance label along IQ
  p.push(cg203Halo(350, 140, 'IQ = 13√2/5 = 3.6769553 — the farthest distance', 11.5, cg203C.amber, 'middle', '700'))
  p.push(cg203Halo(340, 415, '85x + 35y − 107 = 0 — the farthest member (λ = 37/24)', 11, cg203C.violet, 'start'))
  p.push(cg203Halo(90, 130, 'λ = 0 parent (faint)', 10.5, cg203C.sec, 'start'))
  // footnotes
  p.push(cg203Txt(380, 448, 'd(Q, member) = |IQ|·|sin θ| — maximized at θ = 90°: the member ⊥ to IQ at I; the perpendicular FROM Q lands AT I, so the max distance IS |IQ|', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'λ = 37/24 from −(2+λ)/(3−λ) = −17/7: member 85x + 35y − 107 = 0 with slope −17/7 — the exact negative reciprocal of IQ’s slope 7/17', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'check: |85·4 + 35·3 − 107|/√(85² + 35²) = 338/(5√338) = √338/5 = 13√2/5 = 3.6769553 = |IQ| — Equation (2.16) certified', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the λ-slider map: three snapshots of ONE member    */
/* (λ = −2 horizontal, λ = 0 parent, λ = 3 vertical) pivoting about I; */
/* O (230, 380), u = 90, true to scale                                 */
/* ------------------------------------------------------------------ */
const cg203F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 230, OY = 380, u = 90
  p.push(cg203Txt(380, 16, 'THE λ-SLIDER — ONE MEMBER SWEEPING ABOUT THE PIVOT I AS λ GROWS', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(216, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(216, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the faint intermediate member λ = 1
  p.push(cg203Line(153.3, 40, 433.3, 460, cg203C.light, 1.6, '7 5'))
  // the three snapshots
  p.push(cg203Line(40, 236, 720, 236, cg203C.green, 2.8)) // λ = −2
  p.push(cg203Line(40, 73.3, 620, 460, cg203C.blue, 2.8)) // λ = 0
  p.push(cg203Line(284, 40, 284, 460, cg203C.ink, 2.8)) // λ = 3
  // the sweep arcs at I (0° → 33.69° → 90°, screen clockwise)
  p.push(cg203Arc(284, 236, 80, 0, 33.69, cg203C.amber, 2.2))
  p.push(cg203Arc(284, 236, 120, 33.69, 90, cg203C.amber, 2.2))
  p.push(cg203Arrow(430, 250, 340, 300, cg203C.amber, 2))
  p.push(cg203Halo(446, 258, 'λ grows', 11, cg203C.amber, 'start', '700'))
  // the pivot
  p.push(cg203Dot(284, 236, cg203C.amber, 6))
  p.push(cg203Circ(284, 236, 11, cg203C.amber, 2))
  p.push(cg203Halo(246, 262, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  // snapshot labels
  p.push(cg203Halo(640, 222, 'λ = −2: y = 8/5 (horizontal)', 11, cg203C.green, 'middle', '700'))
  p.push(cg203Halo(540, 420, 'λ = 0: 2x + 3y − 6 = 0 (the parent)', 11, cg203C.blue, 'middle', '700'))
  p.push(cg203Halo(302, 80, 'λ = 3: x = 3/5 (vertical)', 11, cg203C.ink, 'start', '700'))
  p.push(cg203Halo(240, 120, 'λ = 1 (faint)', 10.5, cg203C.sec, 'end'))
  // footnotes
  p.push(cg203Halo(380, 448, 'one pencil, three snapshots: λ = −2 (horizontal y = 8/5), λ = 0 (the parent 2x + 3y − 6 = 0), λ = 3 (the vertical x = 3/5)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Halo(380, 464, 'as λ grows from −2 to 3 the member sweeps a quarter turn — horizontal → steepening → vertical — pivoting about I throughout', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'λ is ANY real: the pencil is not a parametrized ray — the sweep continues past both snapshots (λ = 1/2, 8, −11/2, 37/24 all live here)', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the intercept-sum family 1/a + 1/b = 1/2: five     */
/* members converging on the fixed point K(2, 2), badged with (a, b);  */
/* O (170, 400), u = 70, true to scale                                 */
/* ------------------------------------------------------------------ */
const cg203F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 170, OY = 400, u = 70
  p.push(cg203Txt(380, 16, 'THE INTERCEPT-SUM FAMILY — FIVE MEMBERS, ONE FIXED POINT K(2, 2)', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(156, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(156, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the five members
  p.push(cg203Line(200, 40, 410, 460, cg203C.green, 2.4)) // (3, 6): 2x + y = 6
  p.push(cg203Line(90, 40, 510, 460, cg203C.blue, 2.4)) // (4, 4): x + y = 4
  p.push(cg203Line(40, 125, 710, 460, cg203C.violet, 2.4)) // (6, 3): x + 2y = 6
  p.push(cg203Line(40, 206, 720, 342, cg203C.mid, 2.4)) // (12, 12/5): x + 5y = 12
  p.push(cg203Line(266, 40, 350, 460, cg203C.sec, 2.4)) // (12/5, 12): 5x + y = 12
  // dashed drops from K to the axes
  p.push(cg203Line(310, 260, 310, OY, cg203C.light, 1.6, '4 4'))
  p.push(cg203Line(310, 260, OX, 260, cg203C.light, 1.6, '4 4'))
  // the fixed point K(2, 2)
  p.push(cg203Dot(310, 260, cg203C.amber, 6))
  p.push(cg203Circ(310, 260, 14, cg203C.amber, 2.2))
  p.push(cg203Halo(342, 282, 'K (2, 2)', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Halo(298, 246, '2', 10.5, cg203C.sec, 'end'))
  p.push(cg203Halo(322, 256, '2', 10.5, cg203C.sec, 'start'))
  // (a, b) badges
  p.push(cg203Badge(240, 120, '(3,6)', cg203C.green))
  p.push(cg203Badge(150, 100, '(4,4)', cg203C.blue))
  p.push(cg203Badge(600, 405, '(6,3)', cg203C.violet))
  p.push(cg203Badge(660, 330, '(12,2.4)', cg203C.mid))
  p.push(cg203Badge(290, 160, '(2.4,12)', cg203C.sec))
  // member labels
  p.push(cg203Halo(238, 88, '2x + y = 6', 11, cg203C.green, 'end'))
  p.push(cg203Halo(128, 68, 'x + y = 4', 11, cg203C.blue, 'end'))
  p.push(cg203Halo(480, 372, 'x + 2y = 6', 11, cg203C.violet, 'middle'))
  p.push(cg203Halo(540, 298, 'x + 5y = 12', 11, cg203C.mid, 'middle'))
  p.push(cg203Halo(330, 92, '5x + y = 12', 11, cg203C.sec, 'start'))
  // footnotes
  p.push(cg203Txt(380, 448, '1/a + 1/b = 1/2 with intercepts (a, b): x/a + y/b = 1 → bx + ay = ab = 2(a + b) → b(x − 2) + a(y − 2) = 0 — every member passes K(2, 2)', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'five members: (3, 6) → 2x + y = 6; (4, 4) → x + y = 4; (6, 3) → x + 2y = 6; (12, 12/5) → x + 5y = 12; (12/5, 12) → 5x + y = 12', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'two parameters under ONE constraint = a one-parameter family — and its fixed point (2, 2) survives every (a, b) choice', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the near/far pair: the nearest member (through Q,  */
/* d = 0) and the farthest member (⊥ to IQ at I, d = |IQ| = 13√2/5);   */
/* O (150, 345), u = 100, true to scale                                */
/* ------------------------------------------------------------------ */
const cg203F7 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 345, u = 100
  p.push(cg203Txt(380, 16, 'THE NEAR/FAR PAIR — THE SWEEP FROM d = 0 TO d = |IQ| = 13√2/5', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(136, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(136, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the two extremal members
  p.push(cg203Line(40, 255, 562.1, 40, cg203C.green, 2.8)) // nearest: 7x − 17y + 23 = 0
  p.push(cg203Line(150.3, 40, 311.8, 432, cg203C.violet, 2.8)) // farthest: 85x + 35y − 107 = 0
  // the segment IQ
  p.push(cg203Arrow(210, 185, 550, 45, cg203C.amber, 2.6, '', true))
  // right angle at I
  p.push(cg203RA(210, 185, 0.3808, 0.9246, 0.9246, -0.3808, 13, cg203C.red))
  // points
  p.push(cg203Dot(210, 185, cg203C.amber, 6))
  p.push(cg203Circ(210, 185, 11, cg203C.amber, 2))
  p.push(cg203Halo(180, 210, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(550, 45, cg203C.ink, 6))
  p.push(cg203Halo(562, 52, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  // labels
  p.push(cg203Halo(390, 100, 'IQ = 13√2/5 = 3.6769553', 11.5, cg203C.amber, 'middle', '700'))
  p.push(cg203Halo(430, 150, '7x − 17y + 23 = 0 — the NEAREST (d = 0)', 11, cg203C.green, 'middle', '700'))
  p.push(cg203Halo(300, 430, '85x + 35y − 107 = 0 — the FARTHEST (d = 13√2/5)', 11, cg203C.violet, 'middle', '700'))
  // footnotes
  p.push(cg203Halo(380, 448, 'the sweep: every member sits at d = |IQ|·|sin θ| from Q — the distances fill exactly [0, 13√2/5] = [0, 3.6769553] — Equation (2.16)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Halo(380, 464, 'nearest member: λ = −L₁(Q)/L₂(Q) = −11/2 — it passes THROUGH Q (d = 0); farthest: λ = 37/24, ⊥ to IQ at I (d = |IQ|)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'the extremes are unique — one nearest, one farthest — and they are members of the SAME pencil through I', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the pencil census: three pinned members of ONE     */
/* pencil through I — the nearest (through Q), the farthest (⊥ IQ),    */
/* the sum-zero member (through G); O (150, 345), u = 100              */
/* ------------------------------------------------------------------ */
const cg203F8 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 345, u = 100
  p.push(cg203Txt(380, 16, 'THE PENCIL CENSUS — THREE DEMANDS, THREE λ VALUES, ONE COMMON POINT', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(136, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(136, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the three pinned members
  p.push(cg203Line(40, 255, 562.1, 40, cg203C.green, 2.6)) // nearest λ = −11/2
  p.push(cg203Line(150.3, 40, 323.2, 460, cg203C.violet, 2.6)) // farthest λ = 37/24
  p.push(cg203Line(40, 272.7, 490.9, 40, cg203C.amber, 2.6)) // sum-zero λ = −22/3
  // the pivot and the two demand points
  p.push(cg203Dot(210, 185, cg203C.amber, 6))
  p.push(cg203Circ(210, 185, 11, cg203C.amber, 2))
  p.push(cg203Halo(180, 212, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(550, 45, cg203C.green, 6))
  p.push(cg203Halo(562, 52, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Dot(416.7, 78.3, cg203C.ink, 6))
  p.push(cg203Halo(404, 66, 'G (8/3, 8/3)', 12, cg203C.ink, 'end', '700'))
  // member labels
  p.push(cg203Halo(430, 150, 'nearest (λ = −11/2): through Q, d = 0', 11, cg203C.green, 'middle', '700'))
  p.push(cg203Halo(300, 430, 'farthest (λ = 37/24): ⊥ IQ at I, d = 13√2/5', 11, cg203C.violet, 'middle', '700'))
  p.push(cg203Halo(170, 240, 'sum-zero (λ = −22/3): through G, +25 + 42 − 67 = 0', 11, cg203C.amber, 'middle', '700'))
  // footnotes
  p.push(cg203Txt(380, 448, 'the pencil census — three pinned properties, three members, ONE common point I(3/5, 8/5): every demand is one equation in λ', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'nearest member λ = −11/2 (through Q); farthest member λ = 37/24 (⊥ to IQ at I); sum-zero member λ = −22/3 (through G — the centroid identity)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'the λ-solver for a point demand: λ = −L₁(P)/L₂(P) — Equation (2.17); slope and distance demands convert the same way', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — for Exercise L5.1: the farthest member from    */
/* Q(4,3) end-to-end; O (200, 360), u = 75, true to scale              */
/* ------------------------------------------------------------------ */
const cg203S1 = (): string => {
  const p: string[] = []
  const OX = 200, OY = 360, u = 75
  p.push(cg203Txt(380, 16, 'SOLVED — THE FARTHEST MEMBER: λ = 37/24, 85x + 35y − 107 = 0, d = 13√2/5 (u = 75 px)', 12.5, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(186, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(186, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // context
  p.push(cg203Line(40, 103.3, 575, 460, cg203C.light, 1.6))
  // the farthest member
  p.push(cg203Line(162.6, 40, 335.6, 460, cg203C.violet, 3))
  // the segment IQ
  p.push(cg203Arrow(245, 240, 500, 135, cg203C.amber, 2.6, '', true))
  p.push(cg203RA(245, 240, 0.3808, 0.9246, 0.9246, -0.3808, 12, cg203C.red))
  // points
  p.push(cg203Dot(245, 240, cg203C.amber, 6))
  p.push(cg203Circ(245, 240, 11, cg203C.amber, 2))
  p.push(cg203Halo(212, 262, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(500, 135, cg203C.ink, 6))
  p.push(cg203Halo(512, 132, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Halo(390, 168, 'IQ = √338/5 = 13√2/5 = 3.6769553', 11.5, cg203C.amber, 'middle', '700'))
  p.push(cg203Halo(360, 430, '(λ = 37/24): 85x + 35y − 107 = 0, slope −17/7', 11, cg203C.violet, 'middle', '700'))
  // footnotes
  p.push(cg203Halo(380, 448, 'λ from −(2+λ)/(3−λ) = −17/7 → 24λ = 37 → λ = 37/24; member (85/24)x + (35/24)y − (107/24) = 0, i.e. 85x + 35y − 107 = 0', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Halo(380, 464, 'distance: |85·4 + 35·3 − 107|/√(85² + 35²) = 338/(5√338) = √338/5 = 13√2/5 = 3.6769553 — |IQ| = √((17/5)² + (7/5)²) exactly', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'why equal: the farthest member is ⊥ to IQ at I, so the perpendicular from Q travels the WHOLE segment IQ — no longer route exists', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, 'The farthest-member construction solved on the figure', 'Quiet axes, the faint parent, the violet farthest member through I perpendicular to the amber segment IQ, the right angle marked at I, the distance priced at 13 root 2 over 5, and three notes carrying the lambda computation, the distance arithmetic and the equality argument.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — for Exercise L5.3: BOTH members at unit        */
/* distance from O, tangent to the unit circle; O (190, 330), u = 120  */
/* ------------------------------------------------------------------ */
const cg203S2 = (): string => {
  const p: string[] = []
  const OX = 190, OY = 330, u = 120
  p.push(cg203Txt(380, 16, 'SOLVED — TWO MEMBERS AT UNIT DISTANCE FROM O: λ = −5 ± 4√3 (u = 120 px)', 12.5, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(176, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(176, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the unit circle — the distance dial
  p.push(cg203Circ(OX, OY, 120, cg203C.violet, 2.4, ''))
  // the two members
  p.push(cg203Line(235.3, 40, 349.9, 460, cg203C.green, 2.8)) // λ = −5 + 4√3
  p.push(cg203Line(40, 285.7, 409.5, 40, cg203C.blue, 2.8)) // λ = −5 − 4√3
  // radius segments to the tangent points
  p.push(cg203Line(OX, OY, 305.8, 298.4, cg203C.light, 1.8, '5 4'))
  p.push(cg203Line(OX, OY, 123.5, 230.1, cg203C.light, 1.8, '5 4'))
  p.push(cg203RA(305.8, 298.4, 0.966, 0.258, 0.258, -0.966, 11, cg203C.red))
  p.push(cg203RA(123.5, 230.1, -0.554, 0.833, 0.833, 0.554, 11, cg203C.red))
  // points
  p.push(cg203Dot(262, 138, cg203C.amber, 6))
  p.push(cg203Circ(262, 138, 11, cg203C.amber, 2))
  p.push(cg203Halo(232, 130, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(305.8, 298.4, cg203C.green, 5))
  p.push(cg203Halo(318, 306, 'T₁', 11, cg203C.green, 'start', '700'))
  p.push(cg203Dot(123.5, 230.1, cg203C.blue, 5))
  p.push(cg203Halo(110, 222, 'T₂', 11, cg203C.blue, 'end', '700'))
  // labels
  p.push(cg203Halo(258, 66, 'λ = −5 + 4√3 = 1.9282032', 11, cg203C.green, 'start', '700'))
  p.push(cg203Halo(96, 268, 'λ = −5 − 4√3 = −11.9282032', 11, cg203C.blue, 'start', '700'))
  p.push(cg203Halo(252, 326, 'r = 1 — the unit circle is the d = 1 dial', 11, cg203C.violet, 'middle', '700'))
  // footnotes
  p.push(cg203Halo(380, 448, 'demand: d(O, member) = 1 → |λ−6|/√((2+λ)² + (3−λ)²) = 1 → (λ−6)² = (2+λ)² + (3−λ)² → λ² + 10λ − 23 = 0 → λ = −5 ± 4√3', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Halo(380, 464, 'both members pass I (all members do) and both sit at distance EXACTLY 1 from O — each tangent to the unit circle, radius ⊥ member at T₁, T₂', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'the surd identity: (11 ∓ 4√3)² = 169 ∓ 88√3 = (−3 ± 4√3)² + (8 ∓ 4√3)² — numerator squared EQUALS the coefficient square, so d = 1', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, 'The two unit-distance members tangent to the unit circle', 'Quiet axes, the violet unit circle centred at the origin, two lines through I tangent to it at T1 and T2 with right angles marked, dashed radius segments, and notes carrying the lambda quadratic, the tangency reading and the surd identity.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — for Exercise L6.1: the distance sweep, six     */
/* faint members + the two extremes; O (150, 345), u = 100             */
/* ------------------------------------------------------------------ */
const cg203S3 = (): string => {
  const p: string[] = []
  const OX = 150, OY = 345, u = 100
  p.push(cg203Txt(380, 16, 'SOLVED — THE SWEEP FILLS [0, 13√2/5] EXACTLY: SIX FAINT MEMBERS + THE TWO EXTREMES', 12.5, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(136, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(136, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // six faint members λ = −3..2
  p.push(cg203Line(40, 213.3, 720, 100, cg203C.light, 1.4))
  p.push(cg203Line(40, 185, 720, 185, cg203C.light, 1.4))
  p.push(cg203Line(40, 142.5, 720, 312.5, cg203C.light, 1.4))
  p.push(cg203Line(40, 71.7, 622.5, 460, cg203C.light, 1.4))
  p.push(cg203Line(113.3, 40, 393.3, 460, cg203C.light, 1.4))
  p.push(cg203Line(173.8, 40, 278.8, 460, cg203C.light, 1.4))
  // the extremes
  p.push(cg203Line(40, 255, 562.1, 40, cg203C.green, 2.8))
  p.push(cg203Line(150.3, 40, 323.2, 460, cg203C.violet, 2.8))
  // the segment IQ
  p.push(cg203Arrow(210, 185, 550, 45, cg203C.amber, 2.6, '', true))
  // points
  p.push(cg203Dot(210, 185, cg203C.amber, 6))
  p.push(cg203Circ(210, 185, 11, cg203C.amber, 2))
  p.push(cg203Halo(180, 212, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(550, 45, cg203C.ink, 6))
  p.push(cg203Halo(562, 52, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  // labels
  p.push(cg203Halo(660, 124, 'λ = −3', 10.5, cg203C.sec, 'middle'))
  p.push(cg203Halo(660, 176, 'λ = −2', 10.5, cg203C.sec, 'middle'))
  p.push(cg203Halo(200, 76, 'λ = 2', 10.5, cg203C.sec, 'start'))
  p.push(cg203Halo(390, 100, 'IQ = 13√2/5 — the sweep’s ceiling', 11.5, cg203C.amber, 'middle', '700'))
  p.push(cg203Halo(420, 140, 'λ = −11/2: d = 0 (the floor)', 11, cg203C.green, 'middle', '700'))
  p.push(cg203Halo(330, 430, 'λ = 37/24: d = 13√2/5 (the ceiling)', 11, cg203C.violet, 'middle', '700'))
  // footnotes
  p.push(cg203Txt(380, 448, 'for any member M(λ), d(Q, M(λ)) = |IQ|·|sin θ(λ)| where θ(λ) is the angle at I between IQ and the member — sin θ sweeps [0, 1] as the member turns', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'd = 0 exactly when the member contains Q (θ = 0: λ = −11/2); d = |IQ| exactly when the member is ⊥ to IQ (θ = 90°: λ = 37/24) — both UNIQUE', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'every intermediate distance is attained TWICE (two symmetric members about IQ) — the interval [0, 13√2/5] is filled exactly, never exceeded', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, 'The distance sweep from d = 0 to d = 13 root 2 over 5', 'Quiet axes, six faint pencil members fanning through I, the green nearest member through Q and the violet farthest member perpendicular to the amber segment IQ, and notes carrying the sine-sweep argument and the uniqueness of both extremes.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — for Exercise L4.3: the member through Q        */
/* (λ = −11/2), the nearest member; O (170, 360), u = 95               */
/* ------------------------------------------------------------------ */
const cg203S4 = (): string => {
  const p: string[] = []
  const OX = 170, OY = 360, u = 95
  p.push(cg203Txt(380, 16, 'SOLVED — THE MEMBER THROUGH Q: λ = −11/2, 7x − 17y + 23 = 0, d = 0 (u = 95 px)', 12.5, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(156, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(156, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // context + the member
  p.push(cg203Line(40, 83.3, 605, 460, cg203C.light, 1.6))
  p.push(cg203Line(40, 285, 635, 40, cg203C.green, 2.8))
  // the segment IQ
  p.push(cg203Arrow(227, 208, 550, 75, cg203C.amber, 2.4, '', true))
  // points
  p.push(cg203Dot(227, 208, cg203C.amber, 6))
  p.push(cg203Circ(227, 208, 11, cg203C.amber, 2))
  p.push(cg203Halo(196, 232, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(550, 75, cg203C.ink, 6))
  p.push(cg203Halo(562, 80, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  // labels
  p.push(cg203Halo(330, 112, '7x − 17y + 23 = 0 (λ = −11/2) passes Q', 11, cg203C.green, 'middle', '700'))
  p.push(cg203Halo(400, 168, 'λ = −L₁(Q)/L₂(Q) = −11/2', 11, cg203C.amber, 'middle', '700'))
  p.push(cg203Tag(550, 112, 'd(Q, M) = 0 — Q is ON the member', cg203C.green, 11))
  // footnotes
  p.push(cg203Txt(380, 448, 'the point demand: F(Q) = (2·4 + 3·3 − 6) + λ(4 − 3 + 1) = 11 + 2λ = 0 → λ = −11/2 — Equation (2.17) at work', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'member: (2 − 11/2)x + (3 + 11/2)y + (−11/2 − 6) = 0 → −7x/2 + 17y/2 − 23/2 = 0 → 7x − 17y + 23 = 0 (multiplied by −2)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'verify: 7·4 − 17·3 + 23 = 28 − 51 + 23 = 0 — Q lies ON the member; the pencil’s distance sweep therefore bottoms at 0', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, 'The member through Q solved on the figure', 'Quiet axes, the faint parent, the green member through I and Q with the lambda computation tagged, the amber segment IQ, and notes carrying the point-demand equation, the coefficient arithmetic and the on-line verification.', p)
}

export const lessonCg203: Lesson = {
  id: 'cg-the-family-of-lines',
  number: '2.3',
  title: 'The Family of Lines',
  concepts: ['family of lines through an intersection', 'the L₁ + λL₂ pencil', 'fixed point of a family', 'the centroid property', 'farthest member of a pencil', 'linear combination of lines'],
  objectives: [
    'Construct the pencil L₁ + λL₂ = 0 of all lines through the intersection of two given lines, prove the every-member-passes-I certificate by substitution, and operate the λ = 0 and λ → ∞ readings that recover the two parents honestly.',
    'Extract the fixed point of any one- or two-parameter line family by collecting the equation by its parameters and solving the forced system, and verify the extraction on the a(x+1) + b(y+1) family at (−1, −1) and the intercept-sum family at (2, 2).',
    'Prove the centroid identity L(A) + L(B) + L(C) = 3·L(G) for an arbitrary line and an arbitrary triangle, and operate its zero-sum reading: the lines through G are exactly the lines whose signed-value sum over the vertices vanishes.',
    'Derive the sweep principle d(Q, member) = |IQ|·|sin θ| for a pencil through I, conclude the distance interval [0, |IQ|], and identify the nearest member (through Q) and the farthest member (perpendicular to IQ at I) with their pinned λ values.',
    'Run the λ-solver as the workhorse: convert a pinned slope, point, perpendicularity or distance demand into one equation in λ, solve it, and verify each returned member against both its demand and its pencil membership.',
    'Read the family census honestly: λ is any real (the pencil is not a parametrized ray), the vertical and horizontal members arrive at interior λ values, and the two parents are recovered at λ = 0 and as the λ → ∞ limit — never silently.',
  ],
  prerequisites: ['cg-angles-distances-and-concurrency'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from the machines                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From One Line to a Whole Family' },
    {
      kind: 'para',
      text: 'Lesson 2.2 ended with a pointed hint: at a concurrency point, the third line’s census value behaved like a linear combination of the other two — and the promise was made that lesson 2.3 would generalize that remark to whole families. The promise is kept here. Lesson 2.1 dressed one line in six forms; lesson 2.2 taught the questions a fixed line can be asked — angles, distances, feet, images, sides, concurrency. This lesson lets the line MOVE. Hold two lines fixed — call them the parents $L_1: \\; 2x + 3y - 6 = 0$ and $L_2: \\; x - y + 1 = 0$, meeting at $I = (3/5,\\; 8/5) = (0.6,\\; 1.6)$ — and then form the combination $L_1 + \\lambda L_2$ with λ a free real parameter. Every value of λ produces a new line, and every one of those lines passes through I. The whole collection is a pencil of lines: a fan of straight members pivoting about one shared point, one member per real number.',
    },
    {
      kind: 'para',
      text: 'Four machines run the lesson. First, the pencil construction itself: the family $L_1 + \\lambda L_2 = 0$ — Equation (2.13) — derived and certified by substitution, with the λ = 0 and λ → ∞ honesty clauses that recover the two parents. Second, the fixed-point extraction: given ANY family written with its parameters collected, the point every member shares is forced out by solving the parameter-weighted system — Equation (2.14) — run on the pencil’s own heart I, on the two-parameter heart family at (−1, −1), and on the intercept-sum family at (2, 2). Third, the centroid identity: for any triangle and any line, the signed census values at the vertices add to three times the value at the centroid — Equation (2.15) — which hands back the lines through G as exactly the balanced lines. Fourth, the sweep principle: the distance from a fixed point Q to the members of a pencil is $|IQ|\\,|\\sin\\theta|$ — Equation (2.16) — so the distances fill exactly $[0,\\; |IQ|]$, the nearest member passes through Q, and the farthest member sits perpendicular to IQ at I. Every number below was computed by the chapter’s pin engine before this prose existed — the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. (i) the pencil through an intersection                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Pencil Through an Intersection' },
    {
      kind: 'para',
      text: 'Take two non-parallel lines $L_1: \\; a_1x + b_1y + c_1 = 0$ and $L_2: \\; a_2x + b_2y + c_2 = 0$ meeting at I. The family of lines passing through the intersection of L₁ and L₂ is said to be the collection of every line that vanishes at I — and the astonishing economy of coordinates is that this infinite collection is captured by ONE expression with ONE parameter: $L_1 + \\lambda L_2 = 0$, the left sides added with real weight λ. Formally: if L₁ and L₂ are non-parallel lines, the equation $(a_1x + b_1y + c_1) + \\lambda(a_2x + b_2y + c_2) = 0$ is said to define the pencil (family) of lines through their intersection, λ ranging over ALL real values — Equation (2.13). For each fixed λ the expression is a genuine line equation (the coefficient pair (a₁ + λa₂, b₁ + λb₂) cannot vanish identically when the parents are non-parallel), and as λ slides the line pivots about I — Figure F1 draws six members of our pinned pencil through I(3/5, 8/5), each badged with its λ.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The pencil of lines through an intersection',
      text: 'If two non-parallel lines $L_1: \\; a_1x + b_1y + c_1 = 0$ and $L_2: \\; a_2x + b_2y + c_2 = 0$ meet at I, the family of lines through their intersection is said to be the set of all lines $(a_1x + b_1y + c_1) + \\lambda(a_2x + b_2y + c_2) = 0$ as λ runs over the reals — Equation (2.13). Thus, every member vanishes at I, and conversely every line through I is a member for exactly one λ: the pencil and the set of lines through I are the same object, parameterized once and for all by λ.',
    },
    {
      kind: 'equation',
      latex: '(a_1x + b_1y + c_1) + \\lambda\\,(a_2x + b_2y + c_2) = 0 \\tag{2.13}',
      note: 'The pencil machine: one parameter λ buys every line through the parents’ crossing. Witness: (2x + 3y − 6) + λ(x − y + 1) = 0 expands to (2+λ)x + (3−λ)y + (λ−6) = 0, and every member passes I = (3/5, 8/5) = (0.6, 1.6) — substitute and both parents vanish at once.',
    },
    {
      kind: 'derivation',
      title: 'Why every member passes I — the substitution certificate',
      statement: 'Claim: for every real λ, the line $(a_1x + b_1y + c_1) + \\lambda(a_2x + b_2y + c_2) = 0$ passes through the intersection I of the two parents; and every line through I arises this way.',
      steps: [
        {
          label: 'The parents vanish at I',
          formula: 'L_1(I) = 0, \\qquad L_2(I) = 0',
          explanation: 'I is the intersection: by definition both parent equations read zero there. This is the entire certificate — everything else is bookkeeping.',
        },
        {
          label: 'Substitute into the member',
          formula: 'L_1(I) + \\lambda\\, L_2(I) = 0 + \\lambda \\cdot 0 = 0',
          explanation: 'The member’s census value at I is the sum of the parents’ census values with weights 1 and λ. Both vanish, so the sum vanishes for EVERY λ — no exception, no edge case, no division anywhere in the argument.',
        },
        {
          label: 'Conversely, any line through I is a member',
          formula: 'M: \\; \\alpha x + \\beta y + \\gamma = 0, \\; M(I) = 0 \\;\\Longrightarrow\\; M = \\alpha L_1 + \\lambda L_2 \\text{ after scaling}',
          explanation: 'The parents’ coefficient vectors (a₁, b₁) and (a₂, b₂) are not proportional (the lines are non-parallel), so they span the plane of coefficient pairs: (α, γ-scaled) can be written as α₁(a₁, b₁) + α₂(a₂, b₂). The constants then combine too because the values at I force γ = α₁c₁ + α₂c₂. So M is a combination α₁L₁ + α₂L₂ — divide by α₁ (if α₁ = 0, M IS L₂, the limit case below) and read λ = α₂/α₁.',
        },
        {
          label: 'One parameter, one pencil',
          formula: '\\#\\{\\text{lines through } I\\} = \\#\\{\\lambda \\in \\mathbb{R}\\}',
          explanation: 'The correspondence λ ↔ member is one-to-one up to scaling: λ and the line it builds are locked together because two members with the same λ are identical. This is why the pencil is the natural parameterization of the intersection — not a list, not a locus, a single formula.',
        },
      ],
      result: 'Equation (2.13) stands: the pencil L₁ + λL₂ = 0 is exactly the set of lines through I, certified by substitution (no member can miss I) and by dimension (no line through I can escape the pencil). The pinned witness carries both halves: every member of (2x + 3y − 6) + λ(x − y + 1) = 0 passes I = (3/5, 8/5), and the member through any pinned point P is found by solving one linear equation in λ.',
    },
    {
      kind: 'para',
      text: 'Two honesty clauses before the figures, because both are exam-grade traps. First, the λ = 0 reading: λ = 0 gives $L_1 = 0$ itself — the first parent IS a member, the zeroth one. Second, the λ → ∞ reading: the second parent $L_2 = 0$ is NOT a member for any finite λ — dividing the member equation by λ gives $L_1/\\lambda + L_2 = 0$, and as λ grows without bound the first term fades to zero, leaving exactly $L_2 = 0$. So L₂ is the LIMIT of the pencil, not a member — the honest bookkeeping that a careless writer blurs and the exam punishes. Figure F1 draws the second parent dashed precisely because of this clause: it frames the fan without belonging to it.',
    },
    {
      kind: 'figure',
      caption: 'The pencil fan, true to scale at 90 pixels per unit: six members of F(λ) = (2x + 3y − 6) + λ(x − y + 1) = 0 through the amber pivot I(3/5, 8/5) = (0.6, 1.6), each badged with its λ — the horizontal y = 8/5 at λ = −2, x + 4y − 7 = 0 at λ = −1, the parent 2x + 3y − 6 = 0 at λ = 0, 3x + 2y − 5 = 0 at λ = 1, 4x + y − 4 = 0 at λ = 2, and the vertical x = 3/5 at λ = 3. The dashed line x − y + 1 = 0 is the second parent — the λ → ∞ limit, drawn as a frame but not a member. Substituting I into any member kills both parents at once: 2(0.6) + 3(1.6) − 6 = 0 and 0.6 − 1.6 + 1 = 0.',
      svg: cg203F1(
        'The pencil fan: six members through I(3/5, 8/5) badged with their lambda values, with the second parent dashed as the lambda-to-infinity limit',
        'Blue axes with six lines fanning through one ringed amber point: a horizontal line, three lines of increasing steepness including the blue parent, a steep violet line and a vertical line, each carrying a white badge with its lambda value from minus two to three. A dashed grey line marks the second parent as the limit, and notes below carry the pencil formula, the slope census and the limit honesty.',
      ),
    },
    {
      kind: 'para',
      text: 'The slope census makes the sweep quantitative. Expanding the member, $(2+\\lambda)x + (3-\\lambda)y + (\\lambda - 6) = 0$, its slope is $m(\\lambda) = -\\dfrac{2+\\lambda}{3-\\lambda}$ — Equation (2.13) read through 2.1’s slope machine. At λ = −2 the numerator vanishes: slope 0, the horizontal member y = 8/5. At λ = 3 the denominator vanishes: slope infinite, the vertical member x = 3/5. Between them the slope runs through −2/3 (λ = 0), −3/2 (λ = 1), −4 (λ = 2) — a continuous quarter-turn from horizontal to vertical, pivoting about I the whole way. Note what the census already settles: the pencil contains exactly one horizontal and exactly one vertical member (the slope equation has at most one solution for each demand), and it contains NO member of slope +1 — setting $-(2+\\lambda)/(3-\\lambda) = 1$ gives −2 − λ = 3 − λ, the contradiction −2 = 3. The pencil is a quarter-turn, not a full circle; its members’ slopes live in the projective line minus the single forbidden value +1, which belongs to the λ → ∞ limit direction and is unreachable by any finite weight. A full circle of directions needs two pencils — a fact the pair-of-lines chapter will exploit.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the substitution certificate run on four members',
      steps: [
        'Member λ = 0: 2x + 3y − 6 = 0 at I(3/5, 8/5): 2(3/5) + 3(8/5) − 6 = (6 + 24)/5 − 6 = 30/5 − 6 = 0 — the parent, certified.',
        'Member λ = 2: 4x + y − 4 = 0 at I: 4(3/5) + 8/5 − 4 = (12 + 8)/5 − 4 = 20/5 − 4 = 0 — certified.',
        'Member λ = 3: x = 3/5 — the vertical member’s equation IS the x-coordinate of I; it passes I by construction, the cleanest certificate of the set.',
        'Member λ = −2: y = 8/5 — likewise the horizontal member’s equation IS the y-coordinate of I.',
        'The dashed limit: x − y + 1 = 0 at I: 3/5 − 8/5 + 1 = (3 − 8 + 5)/5 = 0 — the second parent vanishes at I too, but it is the λ → ∞ limit, not a member: divide the member equation by λ and watch the L₁ term die.',
      ],
      answer: 'All four pinned members and the dashed limit vanish at I(3/5, 8/5) — the substitution certificate, run on the fan of Figure F1.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — recovering the parents honestly: λ = 0 and the divide-by-λ trick',
      steps: [
        'The first parent costs nothing: set λ = 0 in (2x + 3y − 6) + λ(x − y + 1) = 0 and read 2x + 3y − 6 = 0 — L₁ is a full member, the zeroth one.',
        'The second parent resists: no finite λ kills the L₁ term inside L₁ + λL₂ — setting the member equal to L₂ would need L₁ to vanish identically, which it does not.',
        'The honest move: divide by λ — (2x + 3y − 6)/λ + (x − y + 1) = 0 — and let λ grow: the first term shrinks to 0, leaving x − y + 1 = 0.',
        'So L₂ is the λ → ∞ LIMIT of the pencil — approached, never reached: the fan pivots toward L₂ forever without ever landing on it for finite weight.',
        'The exam-grade bookkeeping: when a solution “takes λ = ∞”, it is quoting this limit — write the divide-by-λ step explicitly, because the justification is one line and its absence is a visible gap.',
      ],
      answer: 'λ = 0 returns L₁ as a member; L₂ is recovered only as the λ → ∞ limit after dividing by λ — the two parents sit asymmetrically in the pencil, and the asymmetry is real.',
    },

    /* -------------------------------------------------------------- */
    /* 2. (ii) the fixed point of a family                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Fixed Point of a Family' },
    {
      kind: 'para',
      text: 'The pencil’s members share I because the pencil was BUILT from two lines that share I — but the deeper question runs the other way. Given any family of lines written with parameters — one λ, or two free coefficients a and b — is there a point every member passes through, without the family having been designed around it? Such a point, when it exists, is the fixed point of the family, and coordinates extract it with one sweep of bookkeeping: write the family so its parameters appear LINEARLY, collect the equation by each parameter, and demand that the member vanish for ALL parameter values at once. The only way the sum can vanish for every choice of the free weights is for each weight’s bracket to vanish separately — and that forced system names the fixed point. Formally: a point H is said to be a fixed point of a family of lines if every member of the family passes through H; for a family $A(x, y) + \\lambda\\,B(x, y) = 0$ with parameter λ, H is a fixed point exactly when $A(H) = 0$ AND $B(H) = 0$ — Equation (2.14).',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Fixed point and the collect-by-parameter extraction',
      text: 'A point H is said to be a fixed point of a family of lines if H lies on EVERY member. For a family written $A(x, y) + \\lambda\\,B(x, y) = 0$ (or, with two free parameters, $a\\,P(x, y) + b\\,Q(x, y) + R(x, y)$ rearranged as $a\\,P_1(x, y) + b\\,Q_1(x, y)$), the fixed points are exactly the solutions of the forced system $A(x, y) = 0, \\; B(x, y) = 0$ — Equation (2.14). Thus, the extraction is: collect by parameter, set each parameter’s coefficient to zero, solve the resulting system — no member list, no plotting, pure algebra.',
    },
    {
      kind: 'equation',
      latex: 'A(x, y) + \\lambda\\,B(x, y) = 0 \\;\\; \\text{for all } \\lambda \\;\\Longleftrightarrow\\; A(x, y) = 0 \\;\\text{ and }\\; B(x, y) = 0 \\tag{2.14}',
      note: 'The fixed-point extraction: vanishing for all λ forces both brackets to zero, because λ is free — a sum a + λb that vanishes for every λ must have a = 0 and b = 0 (take λ = 0, then any other λ). Witness: the pinned pencil (2+λ)x + (3−λ)y + (λ−6) = 0 collects as λ(x − y + 1) + (2x + 3y − 6), forcing x − y + 1 = 0 AND 2x + 3y − 6 = 0 — whose solution is I(3/5, 8/5).',
    },
    {
      kind: 'derivation',
      title: 'The extraction, derived at the two-parameter family',
      statement: 'Claim: the family $ax + by + (a + b) = 0$ — a and b free, not both zero — has the fixed point (−1, −1), and it is the unique one.',
      steps: [
        {
          label: 'Expand and collect by parameter',
          formula: 'ax + by + (a + b) = a(x + 1) + b(y + 1) = 0',
          explanation: 'The constant (a + b) splits: one a into the x-bracket, one b into the y-bracket. The family is now visibly a weighted sum — a times (x + 1) plus b times (y + 1) — with the weights a and b free.',
        },
        {
          label: 'Demand vanishing for ALL (a, b)',
          formula: 'a(x + 1) + b(y + 1) = 0 \\;\\; \\forall\\,(a, b) \\;\\Longrightarrow\\; x + 1 = 0, \\;\\; y + 1 = 0',
          explanation: 'Two free weights, so two independent demands: take (a, b) = (1, 0) to force x + 1 = 0; take (0, 1) to force y + 1 = 0. Every other pair (a, b) is then a weighted sum of these two tests, so the two conditions are exactly sufficient.',
        },
        {
          label: 'Solve the forced system',
          formula: 'x = -1, \\qquad y = -1 \\;\\Longrightarrow\\; H = (-1, -1)',
          explanation: 'The unique candidate. The family was never designed around H — it emerged from the arithmetic — which is precisely why the extraction feels like discovery rather than construction.',
        },
        {
          label: 'Verify on spot members',
          formula: '(1, 1): \\; x + y + 2 = 0 \\text{ at } (-1, -1): \\; -1 - 1 + 2 = 0; \\qquad (2, 3): \\; 2x + 3y + 5 = 0: \\; -2 - 3 + 5 = 0',
          explanation: 'Two members, two substitutions, both exact. The verification is cheap and non-negotiable: an extraction that cannot survive its own spot checks was an arithmetic slip, not a theorem.',
        },
      ],
      result: 'The family ax + by + (a + b) = 0 has the unique fixed point (−1, −1): two free parameters bought a whole two-parameter fan of lines — members x + y + 2 = 0, 2x + 3y + 5 = 0, −x + 4y + 3 = 0, 3x − y + 2 = 0 and infinitely many more — and every one of them passes through one heart, Figure F2 drawing four of them badged with their (a, b) pairs.',
    },
    {
      kind: 'figure',
      caption: 'The fixed-point extraction, true to scale at 60 pixels per unit: four members of the family a(x + 1) + b(y + 1) = 0 through the amber heart H(−1, −1), badged with their (a, b) — (1, 1) gives x + y + 2 = 0, (2, 3) gives 2x + 3y + 5 = 0, (−1, 4) gives −x + 4y + 3 = 0, (3, −1) gives 3x − y + 2 = 0. Two free parameters, infinitely many members, ONE shared point: collecting by a and by b forces x + 1 = 0 and y + 1 = 0 simultaneously, and the forced system hands over H(−1, −1) — every substitution checks: −1 − 1 + 2 = 0, −2 − 3 + 5 = 0, 1 − 4 + 3 = 0, −3 + 1 + 2 = 0.',
      svg: cg203F2(
        'The fixed-point family: four lines through the heart H(−1, −1), badged with their (a, b) parameter pairs',
        'Blue axes with four lines of different steepness all passing through one ringed amber point left of centre, each badged with its parameter pair, dashed drops reading minus one on both axes, and notes below carrying the collection step, the four member equations and the forced-system extraction.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — two extractions side by side: the pencil’s I and the heart family’s (−1, −1)',
      steps: [
        'Extraction one, the pencil itself: collect (2+λ)x + (3−λ)y + (λ−6) = 0 by λ — λ(x − y + 1) + (2x + 3y − 6) = 0.',
        'Force both brackets: x − y + 1 = 0 and 2x + 3y − 6 = 0. Solve: from the first, y = x + 1; substitute: 2x + 3x + 3 = 6, so x = 3/5 and y = 8/5 — the fixed point is I itself, as the construction promised.',
        'Extraction two, the heart family: a(x + 1) + b(y + 1) = 0 forces x + 1 = 0, y + 1 = 0 — the fixed point (−1, −1), computed above.',
        'Spot-check the heart family twice more: (−1, 4) gives −x + 4y + 3 = 0, which reads 1 − 4 + 3 = 0 at (−1, −1); (3, −1) gives 3x − y + 2 = 0, which reads −3 + 1 + 2 = 0.',
        'The contrast worth keeping: the pencil’s fixed point was VISIBLE in its construction (two parents meeting at I), while the heart family’s fixed point was HIDDEN inside the form ax + by + (a + b) = 0 until the collect-by-parameter sweep exposed it — the method works identically on both.',
      ],
      answer: 'The pencil’s fixed point is I(3/5, 8/5); the family ax + by + (a + b) = 0 has fixed point (−1, −1) — both by the same two-step extraction, collect and force.',
    },
    {
      kind: 'para',
      text: 'The method’s reach shows best on a family that looks nothing like a pencil. Take the lines that cut the axes at intercepts a and b satisfying $\\dfrac{1}{a} + \\dfrac{1}{b} = \\dfrac{1}{2}$ — a constraint on the intercepts, no pencil in sight. The member equation is the intercept form of 2.1: $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$, i.e. $bx + ay = ab$. The constraint multiplies through by ab into $a + b = \\dfrac{ab}{2}$, so $ab = 2(a + b)$ — and the member equation becomes $bx + ay = 2a + 2b$, which rearranges as $b(x - 2) + a(y - 2) = 0$. Collect by the free weights: b times (x − 2) plus a times (y − 2) — vanishing for ALL (a, b) forces x = 2 and y = 2. Every line whose intercepts satisfy the constraint passes through K(2, 2): Figure F6 draws five members — 2x + y = 6 from (a, b) = (3, 6), x + y = 4 from (4, 4), x + 2y = 6 from (6, 3), x + 5y = 12 from (12, 12/5), 5x + y = 12 from (12/5, 12) — five different slopes converging on one point no member mentions.',
    },
    {
      kind: 'figure',
      caption: 'The intercept-sum family, true to scale at 70 pixels per unit: five members of x/a + y/b = 1 with 1/a + 1/b = 1/2 through the amber fixed point K(2, 2), badged with their (a, b) — (3, 6) gives 2x + y = 6, (4, 4) gives x + y = 4, (6, 3) gives x + 2y = 6, (12, 12/5) gives x + 5y = 12, (12/5, 12) gives 5x + y = 12. The constraint ab = 2(a + b) rewrites the member as b(x − 2) + a(y − 2) = 0, and two free weights force x = 2, y = 2 — five slopes, one convergence point, no member individually aware of K.',
      svg: cg203F6(
        'The intercept-sum family: five members through the fixed point K(2, 2), badged with their intercept pairs',
        'Quiet axes with five lines of different slopes crossing at one ringed amber point right of centre, each badged with its intercept pair, dashed drops reading two on both axes, and notes below carrying the constraint algebra, the five member equations and the forced-system conclusion.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the intercept-sum family verified and extracted',
      steps: [
        'Verify the constraint on three pairs: 1/3 + 1/6 = 1/2; 1/4 + 1/4 = 1/2; 1/6 + 1/3 = 1/2 — all three qualify, with the first and third differing only by an axis swap.',
        'Verify membership at K(2, 2): 2x + y = 6 reads 4 + 2 = 6; x + y = 4 reads 2 + 2 = 4; x + 2y = 6 reads 2 + 4 = 6 — three exact zeros.',
        'Extract: bx + ay = ab with ab = 2(a + b) gives bx + ay = 2a + 2b, i.e. b(x − 2) + a(y − 2) = 0; the free weights a and b force x − 2 = 0 and y − 2 = 0.',
        'Fixed point: (2, 2) — and the extraction explains the verification: the three zeros above were forced, not lucky.',
        'The lesson-level reading: any “lines with intercept constraint” problem is secretly a fixed-point problem — extract K first, then demand the member with the extra property through K.',
      ],
      answer: 'All intercept-sum members pass K(2, 2): the constraint ab = 2(a + b) rewrites every member as b(x − 2) + a(y − 2) = 0, and the forced system (x − 2 = 0, y − 2 = 0) extracts the heart.',
    },
    {
      kind: 'table',
      caption: 'The fixed-point method table — four families, one machine. Each row collects the family by its free parameters, writes the forced system, and names the heart. The last column is the worked witness every member satisfies.',
      head: ['family', 'member form', 'forced system', 'fixed point', 'witness'],
      rows: [
        ['the pinned pencil', '(2+λ)x + (3−λ)y + (λ−6) = 0', 'x − y + 1 = 0 and 2x + 3y − 6 = 0', 'I(3/5, 8/5)', '4x + y − 4 = 0 reads 0 at I'],
        ['the heart family', 'a(x + 1) + b(y + 1) = 0', 'x + 1 = 0 and y + 1 = 0', '(−1, −1)', '2x + 3y + 5 = 0 reads 0 at H'],
        ['the shifted heart', 'a(x − 3) + b(y + 2) = 0', 'x − 3 = 0 and y + 2 = 0', '(3, −2)', '2x + 3y = 0 reads 0 at (3, −2)'],
        ['the intercept-sum family', 'b(x − 2) + a(y − 2) = 0', 'x − 2 = 0 and y − 2 = 0', '(2, 2)', '2x + y = 6 reads 0 at K'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 3. (iii) the centroid property                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Centroid Property' },
    {
      kind: 'para',
      text: 'The fixed-point extraction answers where a family’s heart is. The centroid property answers a subtler question: what does an arbitrary line see when it looks at a triangle? Give the triangle vertices A, B, C and the centroid G — the mean of the vertices, the balance point every geometry book defines and few exploit algebraically. Now substitute all four points into ANY line’s left side: the census values at the vertices, added, equal three times the census value at the centroid. The identity is exact for every line and every triangle — no perpendicularity, no parallelism, no specialness — and it converts questions about sums of values into questions about one point. Formally: for any line L and any triangle with vertices A, B, C and centroid G, the identity $L(A) + L(B) + L(C) = 3\\,L(G)$ is said to be the centroid property of the line’s census values — Equation (2.15). The pinned triangle is A(1, 1), B(4, 2), C(3, 5) with $G = (8/3,\\; 8/3) = (2.6666667,\\; 2.6666667)$, and Figure F3 runs the identity on the member of our pencil that passes G.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The centroid identity',
      text: 'For every line $L: \\; ax + by + c = 0$ and every triangle with vertices A, B, C and centroid $G = \\left(\\dfrac{x_A + x_B + x_C}{3},\\; \\dfrac{y_A + y_B + y_C}{3}\\right)$, the census values satisfy $L(A) + L(B) + L(C) = 3\\,L(G)$ — Equation (2.15). Thus, a line passes through G exactly when the signed census sum at the vertices vanishes: the lines through G are precisely the balanced lines, the ones whose signed values over the triangle’s corners add to zero.',
    },
    {
      kind: 'equation',
      latex: 'L(A) + L(B) + L(C) = 3\\,L(G) \\tag{2.15}',
      note: 'The centroid identity — proved by summing and dividing by three, below. Witness: L: 2x − y + 3 = 0 gives L(A) = 4, L(B) = 9, L(C) = 4, sum 17; and L(G) = 2·(8/3) − 8/3 + 3 = 17/3, so 3·L(G) = 17 exactly.',
    },
    {
      kind: 'derivation',
      title: 'The identity, derived by summing the census values',
      statement: 'Claim: for every line L: ax + by + c = 0 and every triangle A, B, C with centroid G, the signed census values obey L(A) + L(B) + L(C) = 3·L(G) — Equation (2.15).',
      steps: [
        {
          label: 'Sum the three census values',
          formula: 'L(A) + L(B) + L(C) = a(x_A + x_B + x_C) + b(y_A + y_B + y_C) + 3c',
          explanation: 'The line’s left side is linear in (x, y), so the sum of three substitutions factors: a collects the three x-coordinates, b the three y-coordinates, and the constant c is paid three times.',
        },
        {
          label: 'Factor the coordinate sums',
          formula: 'x_A + x_B + x_C = 3\\,x_G, \\qquad y_A + y_B + y_C = 3\\,y_G',
          explanation: 'This is the centroid’s definition — G is the mean of the vertices. The factoring is not a trick but the definition read backwards: three times the mean is the sum.',
        },
        {
          label: 'Assemble the right side',
          formula: 'L(A) + L(B) + L(C) = 3\\,a\\,x_G + 3\\,b\\,y_G + 3c = 3\\,(a\\,x_G + b\\,y_G + c) = 3\\,L(G)',
          explanation: 'Substitute the factored sums and pull out the 3: what remains inside the bracket is exactly the census value at G. The identity holds for every a, b, c — no condition on the line at all.',
        },
        {
          label: 'The zero-sum corollary, both directions',
          formula: 'L \\text{ passes } G \\;\\Longleftrightarrow\\; L(G) = 0 \\;\\Longleftrightarrow\\; L(A) + L(B) + L(C) = 0',
          explanation: 'The identity converts the membership test at G into a balance test at the vertices: a line through G has its signed vertex values cancel in pairs of opposite sign — and conversely, any line whose vertex values sum to zero cannot help but pass through the centroid. The census values of 2.2 return as the balance beam of the triangle.',
        },
      ],
      result: 'Equation (2.15) stands as pure linearity: sum, divide by three, compare with the mean. The engine pins it five ways — for (a, b, c) = (2, −1, 3), (1, 1, −2), (3, −4, 5), (16, −31, 40) and (−2, 5, 1), the vertex sums 17, 0, 12, 0 and 10 all equal three times the value at G(8/3, 8/3). Two of those five lines pass G (the ones with sum 0), three do not — the identity prices them all.',
    },
    {
      kind: 'figure',
      caption: 'The centroid identity, true to scale at 70 pixels per unit: the pinned triangle A(1, 1), B(4, 2), C(3, 5) with the amber centroid G(8/3, 8/3) ringed, and the sum-zero member 16x − 31y + 40 = 0 of our pencil (λ = −22/3) drawn through G. The green tags price the positive census values L(A) = +25 and L(B) = +42, the red tag prices the negative L(C) = −67, and the balance +25 + 42 − 67 = 0 = 3·L(G) certifies the zero-sum reading — the line passes G exactly because the signed values cancel.',
      svg: cg203F3(
        'The centroid identity: the triangle with G ringed and the sum-zero member through it, signed values +25, +42, −67 balancing to zero',
        'Quiet axes with the tinted triangle, its vertices labelled, the amber centroid inside ringed, the amber member line crossing the triangle through G, three tags pricing the signed census values at the vertices, and notes below carrying the identity, the zero-sum reading and the centroid arithmetic.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the identity on two lines: one balanced, one not',
      steps: [
        'Line one: L: 2x − y + 3 = 0. Values: L(A) = 2 − 1 + 3 = 4; L(B) = 8 − 2 + 3 = 9; L(C) = 6 − 5 + 3 = 4. Sum: 4 + 9 + 4 = 17.',
        'The centroid reading: L(G) = 2(8/3) − 8/3 + 3 = 16/3 − 8/3 + 9/3 = 17/3; three times it is 17 — the identity holds, and the nonzero sum certifies this line misses G.',
        'Line two: the pencil member 16x − 31y + 40 = 0 (found in Illustration 9 as the member through G). Values: L(A) = 16 − 31 + 40 = 25; L(B) = 64 − 62 + 40 = 42; L(C) = 48 − 155 + 40 = −67.',
        'The balance: 25 + 42 − 67 = 0 exactly — and L(G) = 16(8/3) − 31(8/3) + 40 = (128 − 248)/3 + 40 = −40 + 40 = 0: the line passes G, and the vertex values cancel to certify it.',
        'The working rule: to test whether a line passes a triangle’s centroid, do NOT compute G and substitute — instead add the three vertex values; zero means through G, and the sum’s nonzero value 3·L(G) even prices how far G sits from the line.',
      ],
      answer: 'L: 2x − y + 3 = 0 gives sum 17 = 3·(17/3), missing G; the member 16x − 31y + 40 = 0 gives +25 + 42 − 67 = 0, passing G — the identity reads both verdicts off the vertex arithmetic alone.',
    },
    {
      kind: 'para',
      text: 'The identity earns its exam keep on the family side. The lines through G form a pencil too — anchored at G instead of at an intersection of two given parents — and Equation (2.15) parameterizes them by balance: to find the member of ANY pencil through I that also passes G, impose the balance condition. Illustration 9 runs that construction on our pinned pencil and lands on 16x − 31y + 40 = 0 with λ = −22/3 — the amber member of Figure F3 — and the zero-sum reading then verifies it without ever substituting G again. The same identity prices distances from the centroid to any line: $d(G, L) = \\left|L(A) + L(B) + L(C)\\right|\\big/\\left(3\\sqrt{a^2 + b^2}\\right)$ — the vertex-sum reading of 2.2’s distance machine, divided by three. A line equidistant in census from the three vertices (L(A) = L(B) = L(C)) must pass G with all three values equal — and if the common value is 0, the line contains all three vertices, which no honest line does; the contradiction is the proof that a census-equalizing line must have its common value nonzero, a small point with a satisfying resolution.',
    },

    /* -------------------------------------------------------------- */
    /* 4. (iv) the farthest and nearest members                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Farthest and Nearest Members' },
    {
      kind: 'para',
      text: 'Fix a point Q off the pencil and ask the sweep question: as the member pivots about I, how far does Q sit from it, and where are the extremes? Every member passes I, so the geometry is a triangle in motion — the segment IQ of fixed length $|IQ|$ leaning against a line that turns. The distance from Q to a line through I depends only on the angle the line makes with IQ: drop the perpendicular from Q to the member and read the right triangle with hypotenuse IQ — the distance is $|IQ|$ times the sine of the angle θ between IQ and the member. As the member turns, sin θ sweeps its full range: θ = 0 puts the member ALONG IQ, so it contains Q and the distance bottoms at 0; θ = 90° stands the member PERPENDICULAR to IQ, and the sine peaks at 1, so the distance tops out at exactly $|IQ|$. Formally: the distance from Q to the member of a pencil through I making angle θ with IQ is $d = |IQ|\\,|\\sin\\theta|$ — Equation (2.16) — so the distances from Q to the members fill exactly the interval $[0,\\; |IQ|]$, attained at the member through Q (nearest, unique) and the member perpendicular to IQ at I (farthest, unique). Figure F4 draws the farthest geometry on the pinned witnesses I(3/5, 8/5) and Q(4, 3).',
    },
    {
      kind: 'equation',
      latex: 'd\\big(Q,\\; M(\\lambda)\\big) = |IQ| \\cdot |\\sin\\theta(\\lambda)| \\;\\in\\; \\big[0,\\; |IQ|\\big] \\tag{2.16}',
      note: 'The sweep principle: the extremes are θ = 0 (the member through Q, distance 0) and θ = 90° (the member ⊥ to IQ at I, distance |IQ|). Witness: |IQ| = √((17/5)² + (7/5)²) = √338/5 = 13√2/5 = 3.6769553 — the farthest member 85x + 35y − 107 = 0 delivers exactly this, and the nearest member 7x − 17y + 23 = 0 delivers 0.',
    },
    {
      kind: 'derivation',
      title: 'The sweep principle, derived at the moving right triangle',
      statement: 'Claim: for a pencil through I and a point Q with $|IQ| = D$, the distance from Q to the member making angle θ with IQ equals D·|sin θ|; hence the distances fill [0, D] with unique extremes.',
      steps: [
        {
          label: 'The moving right triangle',
          formula: 'd = D\\,|\\sin\\theta|',
          explanation: 'Drop the perpendicular from Q to the member, meeting it at the foot F. The triangle QIF is right-angled at F with hypotenuse IQ of length D, and the angle at I between IQ and the member (which contains IF) is θ. The opposite side to θ is QF itself — the distance being chased — so the elementary sine definition reads QF = D sin θ directly.',
        },
        {
          label: 'The sine sweep',
          formula: '\\theta \\in [0^{\\circ}, 180^{\\circ}] \\;\\Longrightarrow\\; |\\sin\\theta| \\in [0, 1]',
          explanation: 'The unoriented angle between two lines lives in [0°, 90°], but as the member pivots through a half-turn the angle with IQ runs the whole range — and the absolute sine collapses the outer half onto the inner one, because sin(180° − θ) = sin θ. Every value of |sin θ| in [0, 1] is attained — continuity of the sweep guarantees no gaps.',
        },
        {
          label: 'The nearest extreme',
          formula: '\\theta = 0 \\;\\Longrightarrow\\; d = 0 \\;\\Longleftrightarrow\\; Q \\text{ lies on the member}',
          explanation: 'Zero distance means Q is ON the member. The member through I and Q is the member whose direction is IQ itself — unique because two distinct members through I cannot both contain Q (they would share two points and coincide). Its λ comes from the point-demand machine of section (v).',
        },
        {
          label: 'The farthest extreme',
          formula: '\\theta = 90^{\\circ} \\;\\Longrightarrow\\; d = D = |IQ|',
          explanation: 'The sine peaks when the member stands perpendicular to IQ — and the perpendicular from Q to THAT member slides along IQ itself, landing at I: the segment IQ is the perpendicular, the foot IS the pivot, and the distance is the whole segment. Uniqueness: only one member through I is perpendicular to a given direction.',
        },
      ],
      result: 'Equation (2.16) stands with both extremes named and unique: the nearest member contains Q (distance 0), the farthest member is perpendicular to IQ at I (distance |IQ|), and every intermediate distance is attained exactly twice — two members symmetric about IQ, whose sines agree. For the pinned witnesses: D = |IQ| = √338/5 = 13√2/5 = 3.6769553, the nearest member is 7x − 17y + 23 = 0, and the farthest is 85x + 35y − 107 = 0.',
    },
    {
      kind: 'figure',
      caption: 'The farthest-member geometry, true to scale at 85 pixels per unit: the pivot I(3/5, 8/5), the demand point Q(4, 3), the amber segment IQ of length √338/5 = 13√2/5 = 3.6769553, and the violet farthest member 85x + 35y − 107 = 0 (λ = 37/24) through I, perpendicular to IQ — the right-angle mark sits at I. The perpendicular from Q to that member IS the segment IQ (it lands at the pivot), which is why the maximum distance equals |IQ| exactly: |85·4 + 35·3 − 107|/√(85² + 35²) = 338/(5√338) = √338/5. The faint λ = 0 parent and the dashed λ → ∞ limit frame the pencil.',
      svg: cg203F4(
        'The farthest member: the violet line through I perpendicular to the amber segment IQ, with the maximum distance priced at 13 root 2 over 5',
        'Quiet axes with the faint parent and the dashed limit framing the pencil, the violet member through the ringed amber pivot standing at right angles to the amber segment running to the demand point Q, the right angle marked at the pivot, and notes below carrying the sweep principle, the lambda computation and the distance check.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the farthest member computed end-to-end',
      steps: [
        'The demand: among all members of (2x + 3y − 6) + λ(x − y + 1) = 0, find the one farthest from Q(4, 3) — Equation (2.16) says it is the member ⊥ to IQ at I.',
        'The joining slope: from I(3/5, 8/5) to Q(4, 3): Δx = 17/5, Δy = 7/5, so IQ has slope (7/5)/(17/5) = 7/17.',
        'The perpendicular demand: the member’s slope must be −17/7 — set −(2+λ)/(3−λ) = −17/7, clear the signs into (2+λ)/(3−λ) = 17/7, and cross-multiply: 7(2+λ) = 17(3−λ).',
        'Solve: 14 + 7λ = 51 − 17λ → 24λ = 37 → λ = 37/24 = 1.5416667. The member: (2 + 37/24)x + (3 − 37/24)y + (37/24 − 6) = 0, i.e. (85/24)x + (35/24)y − (107/24) = 0 — multiply by 24: 85x + 35y − 107 = 0.',
        'The distance check: d(Q, member) = |85·4 + 35·3 − 107|/√(85² + 35²) = |340 + 105 − 107|/√(7225 + 1225) = 338/√8450 = 338/(5√338) = √338/5 = 13√2/5 = 3.6769553 — equal to |IQ| = √((17/5)² + (7/5)²) = √338/5 exactly, the sweep principle certified numerically.',
      ],
      answer: 'λ = 37/24 gives the farthest member 85x + 35y − 107 = 0 at distance 13√2/5 = 3.6769553 = |IQ| from Q(4, 3) — the perpendicular-to-IQ principle, computed and verified.',
    },
    {
      kind: 'para',
      text: 'The nearest member is the same machine pointed the other way: the member containing Q. The point-demand solver of section (v) delivers it here in one line — $\\lambda = -L_1(Q)/L_2(Q) = -11/2$ giving $7x - 17y + 23 = 0$ — and its distance from Q is 0 by construction, the floor of the sweep. Figure F7 draws the near/far pair together: the green nearest member through Q, the violet farthest member perpendicular to IQ at I, the amber segment IQ shared by both stories. Two remarks complete the picture. First, the extremes are UNIQUE — one member through Q (two distinct members through I cannot both contain Q), one member perpendicular to IQ — while every intermediate distance is attained TWICE, by the pair of members symmetric about IQ. Second, the sweep gives an honest interval, not just two numbers: the distances from Q to the members of the pencil fill exactly $[0,\\; 13\\sqrt{2}/5]$, never exceeding the ceiling — a claim Exercise L6.1 proves in full and Figure S3 illustrates with six faint members plus the pair.',
    },
    {
      kind: 'figure',
      caption: 'The near/far pair, true to scale at 100 pixels per unit: the green nearest member 7x − 17y + 23 = 0 (λ = −11/2) passing through Q(4, 3) — distance 0, the floor of the sweep — and the violet farthest member 85x + 35y − 107 = 0 (λ = 37/24) perpendicular to the amber segment IQ at the pivot I(3/5, 8/5) — distance |IQ| = 13√2/5 = 3.6769553, the ceiling. Both extremes are members of the SAME pencil through I; the right-angle mark sits at I; the distances fill [0, 13√2/5] exactly.',
      svg: cg203F7(
        'The near and far members together: the green member through Q at distance zero and the violet member perpendicular to IQ at the maximum distance',
        'Quiet axes with the green member running through the demand point Q and the violet member through the ringed pivot standing perpendicular to the amber segment IQ with the right angle marked, both extremes labelled with their lambda values and distances, and notes below carrying the sweep interval, the nearest-member lambda and the uniqueness remark.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The sweep is the distance machine run over a whole family at once',
      text: 'Lesson 2.2 measured ONE point against ONE line. Equation (2.16) runs that machine for every member simultaneously and reads the range off the sine sweep: substitute Q into the member (F(Q) = 11 + 2λ for our pencil), divide by the member’s coefficient length √((2+λ)² + (3−λ)²), and the resulting function of λ has its maximum and minimum forced by geometry — no calculus, no graphing, the perpendicularity argument does all the work. The exam shortcut register prices the farthest distance instantly: it is always |IQ|, needing only the two points and a square root.',
    },

    /* -------------------------------------------------------------- */
    /* 5. (v) the λ-solver                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The λ-Solver: Members with a Given Property' },
    {
      kind: 'para',
      text: 'Everything so far reads the pencil; the workhorse direction builds into it. The exam’s standard demand is: find the member of the family with a GIVEN property — through this point, of this slope, perpendicular to that line, at this distance. Because the pencil parameterizes all candidates by one real number, each demand converts into ONE equation in λ: solve it, substitute back, and the member stands there with its property provable in two substitutions. The master key is the point demand. Substituting a pinned point P into the member equation gives $L_1(P) + \\lambda\\,L_2(P) = 0$, so — when $L_2(P) \\neq 0$ — $\\lambda = -L_1(P)/L_2(P)$ — Equation (2.17). A slope demand instead sets $m(\\lambda) = m_0$ (one rational equation); a perpendicularity demand sets the member’s slope to the negative reciprocal of the target’s; a distance demand prices $|L(P) + \\lambda M(P)|/\\|(a_1 + \\lambda a_2,\\; b_1 + \\lambda b_2)\\|$ and solves the resulting equation. Figure F5 shows the slider itself — one member morphing through its three snapshot positions as λ grows.',
    },
    {
      kind: 'equation',
      latex: 'L_1(P) + \\lambda\\,L_2(P) = 0 \\;\\Longrightarrow\\; \\lambda = -\\frac{L_1(P)}{L_2(P)} \\qquad \\big(L_2(P) \\neq 0\\big) \\tag{2.17}',
      note: 'The point-demand λ-solver: the member through P exists and is unique unless P happens to make L₂(P) = 0 — in which case P lies on L₂, and if P is not I the demand is impossible for this pencil (no member through I and P exists), while P = I is satisfied by every member. Witness: P = Q(4, 3) gives L₁(Q) = 11, L₂(Q) = 2, λ = −11/2 — the nearest member of section (iv).',
    },
    {
      kind: 'figure',
      caption: 'The λ-slider map, true to scale at 90 pixels per unit: one member of the pencil captured at three values — the horizontal y = 8/5 at λ = −2 (green), the parent 2x + 3y − 6 = 0 at λ = 0 (blue), and the vertical x = 3/5 at λ = 3 (ink) — pivoting about the ringed amber point I(3/5, 8/5), with the faint dashed λ = 1 member hinting the continuity between snapshots and the amber arcs pricing the sweep from 0° through 33.69° to 90°. As λ grows the member turns a quarter-turn about I; λ is any real, so the slider never stops at the frame’s edge.',
      svg: cg203F5(
        'The lambda slider: one member captured at three positions as lambda grows, pivoting about I with the sweep arcs marked',
        'Quiet axes with the horizontal green member, the blue parent and the vertical ink member all crossing at the ringed amber pivot, a faint dashed member between them, amber sweep arcs and a growth arrow, and notes below carrying the three snapshot equations, the quarter-turn reading and the any-real honesty.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the slope demand: the member of slope 2',
      steps: [
        'The demand: m(λ) = 2 — set −(2+λ)/(3−λ) = 2 and clear the fraction: −(2+λ) = 2(3−λ).',
        'Solve: −2 − λ = 6 − 2λ → λ = 8. One linear equation, one answer — the slope census of section (i) guarantees uniqueness.',
        'The member: (2+8)x + (3−8)y + (8−6) = 0, i.e. 10x − 5y + 2 = 0 — or divided by 5, 2x − y + 2/5 = 0 in slope-intercept costume y = 2x + 2/5.',
        'Verify the slope: −10/(−5) = 2 exactly — the demand is met.',
        'Verify the membership: 10(3/5) − 5(8/5) + 2 = 6 − 8 + 2 = 0 — the member passes I, so it is genuinely a pencil member, not an impostor line of the right slope.',
      ],
      answer: 'λ = 8 builds 10x − 5y + 2 = 0: slope 2, through I(3/5, 8/5) — both halves verified.',
    },
    {
      kind: 'example',
      title: 'Illustration 8 — the point demand: the member through Q(4, 3)',
      steps: [
        'The demand: find the member through Q(4, 3) — Equation (2.17) applies with L₁(Q) = 2·4 + 3·3 − 6 = 11 and L₂(Q) = 4 − 3 + 1 = 2.',
        'Solve: λ = −11/2 = −5.5 — one division, the master key at full power.',
        'The member: (2 − 11/2)x + (3 + 11/2)y + (−11/2 − 6) = 0 → (−7/2)x + (17/2)y − 23/2 = 0 → multiply by −2: 7x − 17y + 23 = 0.',
        'Verify the demand: 7·4 − 17·3 + 23 = 28 − 51 + 23 = 0 — Q lies ON the member, Figure S4 drawing the whole construction.',
        'Name the role: this is the NEAREST member of section (iv) — the sweep’s floor d = 0 — and its slope 7/17 equals IQ’s own slope, as the θ = 0 geometry demands.',
      ],
      answer: 'λ = −11/2 builds 7x − 17y + 23 = 0 through Q(4, 3) — the nearest member, verified on the point and consistent with the sweep.',
    },
    {
      kind: 'example',
      title: 'Illustration 9 — the perpendicularity demand: the member ⊥ to the parent x − y + 1 = 0, and the member through G',
      steps: [
        'The parent x − y + 1 = 0 has slope 1, so the demanded member needs slope −1: set −(2+λ)/(3−λ) = −1.',
        'Solve: 2 + λ = 3 − λ → λ = 1/2. The member: (2 + 1/2)x + (3 − 1/2)y + (1/2 − 6) = 0 → (5/2)x + (5/2)y − (11/2) = 0 → multiply by 2: 5x + 5y − 11 = 0.',
        'Verify perpendicularity: 5x + 5y − 11 = 0 has slope −1, and (−1)·1 = −1 — the product certifies the right angle.',
        'Verify membership: 5(3/5) + 5(8/5) − 11 = 3 + 8 − 11 = 0 — through I as required.',
        'The balance demand: the member through the pinned centroid G(8/3, 8/3) needs L₁(G) + λL₂(G) = 0 with L₁(G) = 22/3 and L₂(G) = 1 — λ = −22/3. The member: (2 − 22/3)x + (3 + 22/3)y + (−22/3 − 6) = 0 → (−16/3)x + (31/3)y − (40/3) = 0 → 16x − 31y + 40 = 0 — the sum-zero member of section (iii), whose vertex values +25 + 42 − 67 = 0 the centroid identity then certifies without another substitution.',
      ],
      answer: 'λ = 1/2 builds 5x + 5y − 11 = 0 (⊥ to the second parent); λ = −22/3 builds 16x − 31y + 40 = 0 (through G, the balanced member) — two more demands, two more one-line solves.',
    },
    {
      kind: 'example',
      title: 'Illustration 10 — the distance demand: BOTH members at unit distance from the origin',
      steps: [
        'The demand: d(O, member) = 1. The member’s census at O is just its constant λ − 6, and its coefficient length is √((2+λ)² + (3−λ)²) — so the demand reads |λ − 6|/√((2+λ)² + (3−λ)²) = 1.',
        'Square it: (λ − 6)² = (2+λ)² + (3−λ)². Expand: λ² − 12λ + 36 = (λ² + 4λ + 4) + (λ² − 6λ + 9) = 2λ² − 2λ + 13.',
        'Collect: λ² + 10λ − 23 = 0 — a quadratic, hence TWO members, the honest answer the point demand never produces.',
        'Solve: λ = −5 ± 4√3, i.e. λ₁ = 1.9282032 and λ₂ = −11.9282032. The members: (−3 + 4√3)x + (8 − 4√3)y − (11 − 4√3) = 0 and −(3 + 4√3)x + (8 + 4√3)y − (11 + 4√3) = 0.',
        'The surd identity that certifies the distance: (11 ∓ 4√3)² = 169 ∓ 88√3, and (−3 ± 4√3)² + (8 ∓ 4√3)² = (57 ± 24√3) + (112 ∓ 64√3) = 169 ∓ 88√3 — numerator squared EQUALS coefficient square, so the distance is exactly 1 for both. Geometrically, Figure S2 shows both members tangent to the unit circle: a line at distance 1 from O touches the circle r = 1, and both tangents pass through I.',
      ],
      answer: 'λ = −5 ± 4√3 build the two members at unit distance from O — the distance demand is the one that can double back, and the surd identity (11 ∓ 4√3)² = (−3 ± 4√3)² + (8 ∓ 4√3)² certifies both distances exactly.',
    },
    {
      kind: 'figure',
      caption: 'The pencil census, true to scale at 100 pixels per unit: three pinned members of the ONE pencil through I(3/5, 8/5) — the green nearest member 7x − 17y + 23 = 0 (λ = −11/2) through Q(4, 3), the violet farthest member 85x + 35y − 107 = 0 (λ = 37/24) perpendicular to IQ, and the amber sum-zero member 16x − 31y + 40 = 0 (λ = −22/3) through the pinned centroid G(8/3, 8/3). Three different demands — a point, a perpendicularity, a balance — all answered by one equation in λ each, all members converging on the same amber pivot.',
      svg: cg203F8(
        'The pencil census: the nearest member through Q, the farthest member perpendicular to IQ, and the balanced member through G, all through one pivot',
        'Quiet axes with three coloured members fanning through the ringed amber pivot, the demand point Q and the centroid G marked where their members pass, each member labelled with its lambda value and its property, and notes below carrying the census summary, the three lambdas and the solver equation.',
      ),
    },
    {
      kind: 'para',
      text: 'The census table closes the machine room. Every member the lesson has touched — the six fan lines, the two parents, the three demand answers, the surd pair — sits in one register with its λ, its equation and its slope, and the slopes read top to bottom tell the sweep’s story: 0 to −∞ down the left branch, +∞ crashing to small positives after the vertical member, the demand answers slotted where their λ values place them. The register is also the cross-check: any λ quoted anywhere in the lesson can be re-expanded and re-substituted at I in seconds, and every row passes.',
    },
    {
      kind: 'table',
      caption: 'The pencil census table — the members of F(λ) = (2x + 3y − 6) + λ(x − y + 1) = 0 touched in this lesson, each with its λ, its equation, its slope and its pinned role. Every row vanishes at I(3/5, 8/5); the two parents sit at λ = 0 and at the λ → ∞ limit; the demand rows carry their sections.',
      head: ['λ', 'member equation', 'slope', 'pinned role'],
      rows: [
        ['−5 − 4√3 (−11.9282032)', '−(3+4√3)x + (8+4√3)y − (11+4√3) = 0', '≈ +0.6651650', 'unit distance from O (Illustration 10)'],
        ['−11/2 (−5.5)', '7x − 17y + 23 = 0', '7/17', 'nearest member — through Q, d = 0'],
        ['−22/3 (−7.3333333)', '16x − 31y + 40 = 0', '16/31', 'sum-zero member — through G'],
        ['−2', 'y = 8/5 (horizontal)', '0', 'the horizontal member'],
        ['−1', 'x + 4y − 7 = 0', '−1/4', 'fan member (Figure F1)'],
        ['0', '2x + 3y − 6 = 0', '−2/3', 'the first parent L₁'],
        ['1/2', '5x + 5y − 11 = 0', '−1', '⊥ to the second parent (Illustration 9)'],
        ['1', '3x + 2y − 5 = 0', '−3/2', 'fan member (Figure F1)'],
        ['2', '4x + y − 4 = 0', '−4', 'fan member (Figure F1)'],
        ['−5 + 4√3 (1.9282032)', '(−3+4√3)x + (8−4√3)y − (11−4√3) = 0', '≈ −3.6643966', 'unit distance from O (Illustration 10)'],
        ['37/24 (1.5416667)', '85x + 35y − 107 = 0', '−17/7', 'farthest member — ⊥ to IQ, d = 13√2/5'],
        ['3', 'x = 3/5 (vertical)', '∞', 'the vertical member'],
        ['8', '10x − 5y + 2 = 0', '2', 'slope demand (Illustration 7)'],
        ['λ → ∞ (limit)', 'x − y + 1 = 0 (dashed)', '1', 'the second parent L₂ — limit, not member'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of this lesson, with the pinned numbers',
      text: 'Five machines, each engine-pinned. (1) The pencil: (2x + 3y − 6) + λ(x − y + 1) = 0 — every member through I(3/5, 8/5) = (0.6, 1.6); λ = 0 recovers the first parent, the second parent is the λ → ∞ limit after dividing by λ. (2) The fixed point: collect by parameter and force — the pencil’s heart is I; the family ax + by + (a + b) = 0 hides (−1, −1); the intercept-sum family 1/a + 1/b = 1/2 hides (2, 2). (3) The centroid identity: L(A) + L(B) + L(C) = 3·L(G) on the pinned triangle A(1, 1), B(4, 2), C(3, 5), G(8/3, 8/3) — witness sums 17 and 0; the lines through G are the balanced lines. (4) The sweep: d(Q, member) = |IQ|·|sin θ| filling [0, 13√2/5] = [0, 3.6769553] — nearest member 7x − 17y + 23 = 0 (λ = −11/2, through Q), farthest 85x + 35y − 107 = 0 (λ = 37/24, ⊥ to IQ). (5) The λ-solver: λ = −L₁(P)/L₂(P) for points; slope 2 at λ = 8; ⊥ to L₂ at λ = 1/2; unit distance from O at λ = −5 ± 4√3. One equation in λ per demand; verify each member twice — property and membership.',
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The opening let the line move: the pencil L₁ + λL₂ = 0 through I(3/5, 8/5), certified by substitution in both directions, with the λ = 0 and λ → ∞ clauses recovering the parents honestly. The fixed-point extraction ran collect-and-force on three families — the pencil’s own heart I, the hidden heart (−1, −1) of a(x + 1) + b(y + 1) = 0, and the intercept-sum family’s convergence at (2, 2) — proving the method works on families that never mention their hearts. The centroid identity turned the census values into a balance beam: L(A) + L(B) + L(C) = 3·L(G), zero exactly for the lines through G, witnessed by 17 and by +25 + 42 − 67. The sweep principle measured a whole family at once — |IQ|·|sin θ| filling [0, 13√2/5] with the unique nearest member through Q and the unique farthest member perpendicular to IQ. The λ-solver closed the loop: point, slope, perpendicularity and distance demands each collapsed to one equation in λ, returning members 7x − 17y + 23 = 0, 10x − 5y + 2 = 0, 5x + 5y − 11 = 0 and the surd pair at λ = −5 ± 4√3. Next lesson the frame itself moves: 2.4 shifts the axes to a new origin, and the family idea meets the transformation idea — a line through I is also a line through I in every shifted frame, and the fixed points of translation are waiting.',
    },
    {
      kind: 'para',
      text: 'One final honesty note, because the parameter invites abuse. λ is ANY real — the pencil is not a parametrized ray, and no ordering of λ is an ordering of lines: λ = −22/3 and λ = 37/24 are neighbours in the fan despite their distance on the number line, and the vertical member at λ = 3 sits between slope −4 (λ = 2) and slope 2 (λ = 8) in direction while its parameter sits nowhere sensibly between 2 and 8 in magnitude. When a solution says “as λ varies continuously the line turns continuously”, the statement is true — the λ ↔ member correspondence is a homeomorphism onto the projective line minus one point — but its carelessness has cost marks: λ = 0 and λ = ∞ are special (they recover the parents), λ = 3 and λ = −2 are special for OUR pencil (vertical and horizontal), and no other value is anything but ordinary. Treat every λ answer as a claim to verify, and the family serves without surprising you.',
    },

    /* -------------------------------------------------------------- */
    /* 6. terms + formula cards                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'family (pencil) of lines', def: 'The set of all lines through one fixed point, written as the single expression L₁ + λL₂ = 0 from two non-parallel parents meeting there — Equation (2.13). One real parameter λ buys every member; the fan pivots about the common point I. Pinned witness: (2x + 3y − 6) + λ(x − y + 1) = 0 through I(3/5, 8/5) = (0.6, 1.6), six members drawn in Figure F1.' },
        { term: 'the member M(λ)', def: 'The single line produced by one fixed λ: expanding (2x + 3y − 6) + λ(x − y + 1) = 0 gives (2+λ)x + (3−λ)y + (λ−6) = 0, with slope m(λ) = −(2+λ)/(3−λ). Slope 0 arrives at λ = −2 (y = 8/5), slope ∞ at λ = 3 (x = 3/5), and NO finite λ gives slope +1 — the contradiction −2 = 3. The full census sits in the pencil table.' },
        { term: 'the λ honesty clauses', def: 'λ = 0 returns the first parent L₁ as a genuine member; the second parent L₂ is recovered only as the λ → ∞ LIMIT — divide the member equation by λ and let λ grow, never write “λ = ∞ is a member”. λ is any real: the pencil is not a parametrized ray, and no ordering of λ is an ordering of lines.' },
        { term: 'fixed point of a family', def: 'A point lying on EVERY member of a parameterized family. For A(x, y) + λB(x, y) = 0 the fixed points are exactly the solutions of A = 0 and B = 0 — Equation (2.14), the collect-by-parameter extraction. Witnesses: the pencil’s heart I(3/5, 8/5); (−1, −1) for ax + by + (a + b) = 0; (2, 2) for the intercept-sum family (Figure F2, Figure F6).' },
        { term: 'the collect-by-parameter extraction', def: 'The two-step machine: rewrite the family so each free parameter multiplies its own bracket, then demand vanishing for ALL parameter values — each bracket must vanish separately, and the forced system names the heart. Two free weights (a, b) give two conditions; one weight λ gives one. Works identically on families that never mention their fixed point in their definition.' },
        { term: 'the centroid identity (algebraic balance)', def: 'For any line L and any triangle with vertices A, B, C and centroid G: L(A) + L(B) + L(C) = 3·L(G) — Equation (2.15), proved by summing and factoring the mean. The zero-sum reading: the lines through G are exactly those whose signed vertex values cancel. Witnesses: sum 17 = 3·(17/3) for 2x − y + 3 = 0 (misses G); +25 + 42 − 67 = 0 for 16x − 31y + 40 = 0 (passes G) — Figure F3.' },
        { term: 'the sum-zero member', def: 'The member of the pinned pencil that passes the pinned centroid G(8/3, 8/3): λ = −L₁(G)/L₂(G) = −(22/3)/1 = −22/3, building 16x − 31y + 40 = 0. Its vertex census values +25, +42, −67 balance to zero — the centroid identity certifying the membership without substituting G again (Illustration 9, Illustration 5).' },
        { term: 'the sweep principle', def: 'For a pencil through I and a point Q: the distance from Q to the member making angle θ with IQ is d = |IQ|·|sin θ| — Equation (2.16) — so the distances fill exactly [0, |IQ|]. The extremes are unique: the member through Q (θ = 0, d = 0) and the member ⊥ to IQ at I (θ = 90°, d = |IQ|); every intermediate distance arrives twice, on members symmetric about IQ. Witness: |IQ| = √338/5 = 13√2/5 = 3.6769553 (Figure F4, Figure F7).' },
        { term: 'the nearest and farthest members', def: 'The sweep’s two extremes for Q(4, 3): nearest 7x − 17y + 23 = 0 (λ = −11/2, through Q — its slope 7/17 equals IQ’s own); farthest 85x + 35y − 107 = 0 (λ = 37/24, slope −17/7 = the negative reciprocal of 7/17, at distance 13√2/5 = 3.6769553 = |IQ| exactly, because the perpendicular from Q lands AT the pivot — Figure S1, Figure S4).' },
        { term: 'the λ-solver', def: 'The demand machine: each requested property converts to one equation in λ. Point demand: λ = −L₁(P)/L₂(P) — Equation (2.17), unique unless L₂(P) = 0. Slope demand: −(2+λ)/(3−λ) = m₀. Perpendicularity: set m(λ) to the negative reciprocal. Distance demand: |λ − 6|/√((2+λ)² + (3−λ)²) = d — the one that can return TWO members. Every answer verified twice: property and membership at I.' },
        { term: 'the intercept-sum family', def: 'The lines cutting the axes at intercepts a, b with 1/a + 1/b = 1/2: x/a + y/b = 1 → bx + ay = ab = 2(a + b) → b(x − 2) + a(y − 2) = 0 — every member through the fixed point (2, 2). Members: 2x + y = 6 from (3, 6), x + y = 4 from (4, 4), x + 2y = 6 from (6, 3), x + 5y = 12 from (12, 12/5), 5x + y = 12 from (12/5, 12) — Figure F6. The archetype of a family whose heart is hidden in a constraint.' },
        { term: 'linear combination of lines', def: 'What the pencil’s left side really is: αL₁ + βL₂ with α, β real — the raw material of the whole lesson. Any nontrivial combination αL₁ + βL₂ (not both weights zero) is a line through I; scaling a combination does not change its line; and every line through I is such a combination — the 2.2 concurrency remark promoted to a family, with β/α = λ as the single effective parameter.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The pencil machine',
      latex: '(a_1x + b_1y + c_1) + \\lambda\\,(a_2x + b_2y + c_2) = 0 \\qquad \\text{(every member passes the parents’ crossing)}',
      note: 'Equation (2.13). Witness: (2+λ)x + (3−λ)y + (λ−6) = 0 through I(3/5, 8/5). Slope m(λ) = −(2+λ)/(3−λ): 0 at λ = −2, ∞ at λ = 3, +1 unreachable. λ = 0 recovers L₁; L₂ is the λ → ∞ limit after dividing by λ.',
    },
    {
      kind: 'formula',
      name: 'The fixed-point extraction',
      latex: 'A(x, y) + \\lambda\\,B(x, y) = 0 \\;\\; \\forall \\lambda \\;\\Longleftrightarrow\\; A = 0 \\;\\text{ and }\\; B = 0',
      note: 'Equation (2.14). Collect by parameter, force each bracket. Witnesses: the pencil → I(3/5, 8/5); a(x+1) + b(y+1) = 0 → (−1, −1); a(x−3) + b(y+2) = 0 → (3, −2); b(x−2) + a(y−2) = 0 → (2, 2).',
    },
    {
      kind: 'formula',
      name: 'The centroid identity',
      latex: 'L(A) + L(B) + L(C) = 3\\,L(G) \\qquad \\text{(zero sum} \\;\\Longleftrightarrow\\; \\text{the line passes G)}',
      note: 'Equation (2.15), proved by summing the three substitutions and factoring the mean. Witness: 2x − y + 3 = 0 gives 4 + 9 + 4 = 17 = 3·(17/3); 16x − 31y + 40 = 0 gives +25 + 42 − 67 = 0 — through G. The vertex sum also prices d(G, L) = |sum|/(3√(a² + b²)).',
    },
    {
      kind: 'formula',
      name: 'The sweep principle',
      latex: 'd\\big(Q,\\; M(\\lambda)\\big) = |IQ| \\cdot |\\sin\\theta| \\;\\in\\; [0,\\; |IQ|]',
      note: 'Equation (2.16): the right triangle with hypotenuse IQ against the turning member. Nearest member (θ = 0): through Q, d = 0 — λ = −11/2, 7x − 17y + 23 = 0. Farthest (θ = 90°): ⊥ to IQ at I, d = |IQ| = √338/5 = 13√2/5 = 3.6769553 — λ = 37/24, 85x + 35y − 107 = 0.',
    },
    {
      kind: 'formula',
      name: 'The λ-solver',
      latex: '\\lambda = -\\frac{L_1(P)}{L_2(P)} \\;\\; \\text{(point demand)}, \\qquad -\\frac{2+\\lambda}{3-\\lambda} = m_0 \\;\\; \\text{(slope demand)}',
      note: 'Equation (2.17) plus its siblings. Witnesses: through Q(4, 3): λ = −11/2; slope 2: λ = 8 → 10x − 5y + 2 = 0; ⊥ to x − y + 1 = 0: λ = 1/2 → 5x + 5y − 11 = 0; distance 1 from O: λ² + 10λ − 23 = 0 → λ = −5 ± 4√3 (two members). Verify every member twice: property and membership at I.',
    },

    /* -------------------------------------------------------------- */
    /* 7. quiz — key [4, 0, 1, 1, 3], PINNED (40113, the RUN 151 re-key) */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Every member of the family (2x + 3y − 6) + λ(x − y + 1) = 0 passes through the point',
          options: [
            'the origin (0, 0) — the constant term vanishes for every λ',
            '(2, 3) — the coefficient vector of the first parent, read as a point',
            '(−1, −1) — the heart of every one-parameter family',
            '(6, 0) — the x-intercept of the first parent, shared by the family',
            '(3/5, 8/5) — the intersection of the two parents, where both census values vanish',
          ],
          answer: 4,
          explain: 'The substitution certificate: F(I) = L₁(I) + λL₂(I) = 0 + λ·0 = 0 for every λ, and I is exactly the parents’ crossing — solving 2x + 3y = 6 and x − y = −1 gives x = 3/5, y = 8/5 — option (e). Option (a) fails immediately: F(0, 0) = −6 + λ·1, zero only at λ = 6. Option (b) mistakes the parent’s coefficients for coordinates — (2, 3) satisfies neither parent: 2·2 + 3·3 − 6 = 7. Option (c) is the fixed point of the OTHER family, ax + by + (a + b) = 0 — a different lesson, a different heart. Option (d) prices one intercept of one parent; the member 3x + 2y − 5 = 0 misses (6, 0) entirely: 18 − 5 = 13.',
        },
        {
          q: 'The fixed point of the two-parameter family ax + by + (a + b) = 0 (a and b free, not both zero) is',
          options: [
            '(−1, −1) — collecting gives a(x + 1) + b(y + 1) = 0, forcing x = −1 and y = −1',
            '(1, 1) — the spot-check pair (a, b) = (1, 1) passes through it',
            '(0, 0) — the constant a + b vanishes when a = b = 0',
            '(2, 2) — the intercept-sum family’s heart, transplanted here',
            'none — two free parameters make a fixed point impossible',
          ],
          answer: 0,
          explain: 'Collect by the free weights: ax + by + (a + b) = a(x + 1) + b(y + 1), and vanishing for ALL (a, b) forces both brackets to zero — x + 1 = 0 and y + 1 = 0, so the heart is (−1, −1) — option (a), verified on members: (1, 1) gives x + y + 2 = 0, reading −1 − 1 + 2 = 0; (2, 3) gives 2x + 3y + 5 = 0, reading −2 − 3 + 5 = 0. Option (b) confuses a member’s parameter pair with a point. Option (c) is doubly wrong: a and b are NOT both zero (that kills the line), and F(0, 0) = a + b ≠ 0 in general. Option (d) belongs to the intercept-sum family — the extraction, not the label, decides. Option (e) reverses the truth: MORE parameters still pin ONE point when the brackets separate.',
        },
        {
          q: 'For any line L and any triangle with vertices A, B, C and centroid G, the identity that always holds is',
          options: [
            'L(A) + L(B) + L(C) = 0 — the vertex values always cancel',
            'L(A) + L(B) + L(C) = 3·L(G) — the vertex sum is three times the value at the centroid',
            'L(A)·L(B)·L(C) = L(G)³ — the product relationship',
            'L(G) = L(A) + L(B) + L(C) — the centroid carries the full sum',
            'L(A)² + L(B)² + L(C)² = 3·L(G)² — the sum-of-squares version',
          ],
          answer: 1,
          explain: 'The centroid identity is pure linearity: the vertex sum factors as a(Σx) + b(Σy) + 3c, and Σx = 3x_G, Σy = 3y_G by the centroid’s definition — so the sum is exactly 3·L(G) — option (b). Witness: L: 2x − y + 3 = 0 on A(1, 1), B(4, 2), C(3, 5) gives 4 + 9 + 4 = 17, and L(G) = 17/3 with G = (8/3, 8/3). Option (a) holds only for the balanced lines THROUGH G — the zero-sum reading, a corollary, not the identity. Options (c) and (e) invent multiplicative and quadratic structures that linear substitution cannot support. Option (d) drops the factor of 3 — the same slip as forgetting the mean in Σx = 3x_G.',
        },
        {
          q: 'The member of the pencil (2x + 3y − 6) + λ(x − y + 1) = 0 that is FARTHEST from Q(4, 3) is',
          options: [
            '2x + 3y − 6 = 0 — the first parent is automatically the farthest',
            '85x + 35y − 107 = 0 — the member perpendicular to IQ at I, built at λ = 37/24',
            'x − y + 1 = 0 — the second parent, the λ → ∞ limit',
            '7x − 17y + 23 = 0 — the member that passes through Q itself',
            'x = 3/5 — the vertical member at λ = 3',
          ],
          answer: 1,
          explain: 'Equation (2.16) names the farthest member: the one ⊥ to IQ at I. IQ has slope (7/5)/(17/5) = 7/17, so the member needs slope −17/7: −(2+λ)/(3−λ) = −17/7 → 24λ = 37 → λ = 37/24, building (85/24)x + (35/24)y − (107/24) = 0, i.e. 85x + 35y − 107 = 0 — option (b), and its distance from Q is |338|/(5√338) = √338/5 = |IQ| exactly. Option (a) confuses membership with extremality — the parent is at distance |11|/√13 = 3.0508511, not the maximum. Option (c) is not even a member (the limit clause). Option (d) is the NEAREST member, distance 0. Option (e) is a single member’s distance — the vertical x = 3/5 sits |4 − 3/5| = 17/5 = 3.4 from Q(4, 3) — a real value of the sweep but not its maximum: the ceiling 3.6769553 exceeds it, which is exactly why the vertical member is not the farthest.',
        },
        {
          q: 'The farthest distance from Q(4, 3) to the members of the pencil equals',
          options: [
            '0 — because the nearest member passes through Q',
            '√338 = 18.3847763 — the raw length of five times IQ',
            '13/5 = 2.6 — the horizontal leg of the joining triangle',
            '13√2/5 = 3.6769553 — the length |IQ| of the joining segment itself',
            '17/5 = 3.4 — the vertical member’s distance from Q',
          ],
          answer: 3,
          explain: 'The sweep principle tops out at |IQ|: |IQ| = √((17/5)² + (7/5)²) = √(289 + 49)/5 = √338/5 = 13√2/5 = 3.6769553 — option (d), certified by the farthest member 85x + 35y − 107 = 0 at |340 + 105 − 107|/√(7225 + 1225) = 338/(5√338) = √338/5. Option (a) is the MINIMUM, the floor of the sweep — the question asked for the ceiling. Option (b) forgets to divide by 5: √338 = 5·|IQ|. Option (c) quotes one leg of the joining triangle, not the hypotenuse. Option (e) is a single member’s distance — 17/5 = 3.4 for the vertical x = 3/5 — a real value of the sweep but not its maximum: the ceiling 3.6769553 exceeds it, which is exactly why the vertical member is not the farthest.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 8. exercises — 15 on the L1..L6 ladder                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Pencil, Fixed Points, Centroid Balance, Extremes, Demands',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Verify that 4x + y − 4 = 0 is a member of the pencil (2x + 3y − 6) + λ(x − y + 1) = 0, name its λ, and check that it passes the pencil’s common point.',
            solution: [
              'Match coefficients: (2x + 3y − 6) + λ(x − y + 1) = (2+λ)x + (3−λ)y + (λ−6). Demand 2+λ = 4, 3−λ = 1, λ−6 = −4.',
              'All three give the same λ: 4 − 2 = 2, 3 − 1 = 2, −4 + 6 = 2 — λ = 2 consistently, so the line IS the member at λ = 2.',
              'Certificate: (2x + 3y − 6) + 2(x − y + 1) = 2x + 3y − 6 + 2x − 2y + 2 = 4x + y − 4 — the combination reproduces the line exactly.',
              'Membership: 4(3/5) + 8/5 − 4 = 12/5 + 8/5 − 4 = 20/5 − 4 = 0 — the line passes I(3/5, 8/5), as every member must.',
              'The lesson: a candidate line is a member iff its coefficients fit the two-parameter pattern — three coefficient demands, one consistency check on λ.',
            ],
            answer: 'λ = 2: (2x + 3y − 6) + 2(x − y + 1) = 4x + y − 4, and 4(3/5) + 8/5 − 4 = 0 — the member passes I(3/5, 8/5).',
          },
          {
            q: 'Show that each of the lines x + y + 2 = 0, 2x + 3y + 5 = 0 and −x + 4y + 3 = 0 passes through one common point, and name the two-parameter family all three belong to.',
            solution: [
              'Substitute (−1, −1) into the first: −1 − 1 + 2 = 0 — exact.',
              'Substitute into the second: −2 − 3 + 5 = 0 — exact.',
              'Substitute into the third: 1 − 4 + 3 = 0 — exact. Three members, one heart.',
              'Name the family: each line has the form ax + by + (a + b) = 0 — (a, b) = (1, 1), (2, 3) and (−1, 4) respectively.',
              'Extract: ax + by + (a + b) = a(x + 1) + b(y + 1) = 0; vanishing for all (a, b) forces x = −1, y = −1 — the family’s fixed point, Equation (2.14).',
            ],
            answer: 'All three pass (−1, −1); they are members (a, b) = (1, 1), (2, 3), (−1, 4) of the family ax + by + (a + b) = 0 = a(x + 1) + b(y + 1) = 0, whose fixed point is (−1, −1).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Write the members of the pinned pencil at λ = −1, 0, 1, compute each slope, and verify each passes I(3/5, 8/5).',
            solution: [
              'λ = −1: (2−1)x + (3+1)y + (−1−6) = x + 4y − 7 = 0. Slope −1/4. Membership: 3/5 + 32/5 − 7 = 35/5 − 7 = 0.',
              'λ = 0: 2x + 3y − 6 = 0 — the first parent. Slope −2/3. Membership: 6/5 + 24/5 − 6 = 30/5 − 6 = 0.',
              'λ = 1: 3x + 2y − 5 = 0. Slope −3/2. Membership: 9/5 + 16/5 − 5 = 25/5 − 5 = 0.',
              'The slope census −1/4, −2/3, −3/2 descends as λ climbs — m(λ) = −(2+λ)/(3−λ) running 0.25, 0.6666667, 1.5 in magnitude.',
              'All three substitutions exact: the substitution certificate is cheap insurance — three lines, three zeros, one pivot.',
            ],
            answer: 'λ = −1: x + 4y − 7 = 0 (slope −1/4); λ = 0: 2x + 3y − 6 = 0 (slope −2/3); λ = 1: 3x + 2y − 5 = 0 (slope −3/2) — each reads exactly 0 at I(3/5, 8/5).',
          },
          {
            q: 'Extract the fixed point of the family a(x − 3) + b(y + 2) = 0 by the collect-by-parameter method, and verify it lies on the members (a, b) = (1, 0), (0, 1) and (2, 3).',
            solution: [
              'The family is already collected: a multiplies (x − 3), b multiplies (y + 2) — the weights sit on separate brackets.',
              'Vanishing for ALL (a, b) forces each bracket: x − 3 = 0 and y + 2 = 0 — the fixed point is (3, −2).',
              'Verify (1, 0): the member is x − 3 = 0 — the vertical line through (3, −2): 3 − 3 = 0.',
              'Verify (0, 1): the member is y + 2 = 0 — the horizontal line: −2 + 2 = 0.',
              'Verify (2, 3): the member is 2(x − 3) + 3(y + 2) = 2x + 3y = 0 — at (3, −2): 6 − 6 = 0. The axis-parallel members (a, b) = (1, 0) and (0, 1) are the family’s honest verticals and horizontals, and the diagonal (2, 3) passes the same heart.',
            ],
            answer: 'Fixed point (3, −2), forced by x − 3 = 0 and y + 2 = 0; verified on x − 3 = 0, y + 2 = 0 and 2x + 3y = 0.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Extract the fixed point of the pinned pencil (2x + 3y − 6) + λ(x − y + 1) = 0 itself by collecting by λ, and explain why the answer must coincide with the intersection of the two parents.',
            solution: [
              'Expand: (2+λ)x + (3−λ)y + (λ−6) = 0, then collect by λ: λ(x − y + 1) + (2x + 3y − 6) = 0.',
              'Force the brackets: x − y + 1 = 0 and 2x + 3y − 6 = 0.',
              'Solve: from the first, y = x + 1; substitute into the second: 2x + 3x + 3 = 6 → 5x = 3 → x = 3/5, y = 8/5.',
              'Fixed point: (3/5, 8/5) = (0.6, 1.6) — I.',
              'Why it must coincide: the pencil’s fixed point is the unique point on EVERY member; the parents’ intersection lies on every member by the substitution certificate; and two distinct members share only I — so the extraction cannot return anything else. The method recovers the construction, which is exactly what makes it trustworthy on families whose construction hid no such point.',
            ],
            answer: 'λ(x − y + 1) + (2x + 3y − 6) = 0 forces x − y + 1 = 0 and 2x + 3y − 6 = 0 — fixed point (3/5, 8/5) = I, the parents’ crossing as the certificate demands.',
          },
          {
            q: 'The intercept-sum family: the lines with intercepts a, b on the axes satisfying 1/a + 1/b = 1/2. Verify the three members 2x + y = 6, x + y = 4 and x + 2y = 6 all pass through one point, then extract that point by the collect method.',
            solution: [
              'Name the (a, b) pairs: 2x + y = 6 is x/3 + y/6 = 1 — (3, 6) with 1/3 + 1/6 = 1/2; x + y = 4 is x/4 + y/4 = 1 — (4, 4); x + 2y = 6 is x/6 + y/3 = 1 — (6, 3).',
              'Test (2, 2): 2·2 + 2 = 6; 2 + 2 = 4; 2 + 4 = 6 — three exact zeros, one common point.',
              'Extract in general: bx + ay = ab with ab = 2(a + b) gives bx + ay = 2a + 2b, i.e. b(x − 2) + a(y − 2) = 0.',
              'Force: the free weights a and b demand x − 2 = 0 and y − 2 = 0 — the fixed point is (2, 2).',
              'The reading: the constraint turned a two-parameter family into a one-parameter one, and its heart was never visible in the intercept form — the collect sweep exposed it.',
            ],
            answer: 'The three members pass (2, 2); in general b(x − 2) + a(y − 2) = 0 forces (2, 2) — the intercept-sum family’s fixed point.',
          },
          {
            q: 'For the triangle A(1, 1), B(4, 2), C(3, 5) and the line L: 2x − y + 3 = 0, compute L(A), L(B), L(C) and verify the centroid identity L(A) + L(B) + L(C) = 3·L(G).',
            solution: [
              'L(A) = 2·1 − 1 + 3 = 4. L(B) = 2·4 − 2 + 3 = 9. L(C) = 2·3 − 5 + 3 = 4.',
              'The sum: 4 + 9 + 4 = 17.',
              'The centroid: G = ((1+4+3)/3, (1+2+5)/3) = (8/3, 8/3) = (2.6666667, 2.6666667).',
              'L(G) = 2(8/3) − 8/3 + 3 = 16/3 − 8/3 + 9/3 = 17/3.',
              'Three times it: 3·(17/3) = 17 — equal to the vertex sum exactly. The nonzero sum also certifies the line misses G: only a zero sum would put it through the centroid.',
            ],
            answer: 'L(A) = 4, L(B) = 9, L(C) = 4, sum 17; L(G) = 17/3 and 3·L(G) = 17 — Equation (2.15) verified, and the line misses G.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Find the member of the pinned pencil whose slope is 2; verify both the slope and the membership at I.',
            solution: [
              'The slope machine: m(λ) = −(2+λ)/(3−λ). Demand −(2+λ)/(3−λ) = 2.',
              'Clear the fraction: −(2+λ) = 2(3−λ) → −2 − λ = 6 − 2λ → λ = 8.',
              'Build the member: (2+8)x + (3−8)y + (8−6) = 10x − 5y + 2 = 0.',
              'Verify the slope: −10/(−5) = 2 exactly — the demand is met.',
              'Verify the membership: 10(3/5) − 5(8/5) + 2 = 6 − 8 + 2 = 0 — through I, a genuine pencil member. (The uniqueness is the slope census: m(λ) = 2 has exactly one solution because the demand is linear in λ after clearing.)',
            ],
            answer: 'λ = 8 builds 10x − 5y + 2 = 0: slope −10/(−5) = 2 and 10(3/5) − 5(8/5) + 2 = 0 — both verified.',
          },
          {
            q: 'Find the member of the pinned pencil perpendicular to the parent x − y + 1 = 0; verify the perpendicularity by the slope product and the membership at I.',
            solution: [
              'The parent x − y + 1 = 0 has slope 1, so the demanded member needs slope −1 (the product must be −1).',
              'The demand: −(2+λ)/(3−λ) = −1 → 2 + λ = 3 − λ → λ = 1/2.',
              'Build the member: (2 + 1/2)x + (3 − 1/2)y + (1/2 − 6) = (5/2)x + (5/2)y − (11/2) = 0 — multiply by 2: 5x + 5y − 11 = 0.',
              'Verify the perpendicularity: the member’s slope is −5/5 = −1, and (−1)·1 = −1 — the right angle is certified.',
              'Verify the membership: 5(3/5) + 5(8/5) − 11 = 3 + 8 − 11 = 0 — through I. The member is 5x + 5y = 11 in friendly costume: slope −1, intercepts 11/5 on both axes.',
            ],
            answer: 'λ = 1/2 builds 5x + 5y − 11 = 0: slope −1 times the parent’s 1 gives −1, and 5(3/5) + 5(8/5) − 11 = 0.',
          },
          {
            q: 'Find the member of the pinned pencil that passes Q(4, 3), state its distance from Q, and name the role this member plays in the distance sweep.',
            solution: [
              'The point demand (Equation 2.17): L₁(Q) = 2·4 + 3·3 − 6 = 11 and L₂(Q) = 4 − 3 + 1 = 2.',
              'Solve: λ = −L₁(Q)/L₂(Q) = −11/2 = −5.5.',
              'Build the member: (2 − 11/2)x + (3 + 11/2)y + (−11/2 − 6) = (−7/2)x + (17/2)y − (23/2) = 0 — multiply by −2: 7x − 17y + 23 = 0.',
              'Verify the demand: 7·4 − 17·3 + 23 = 28 − 51 + 23 = 0 — Q lies ON the member, so the distance is 0. Figure S4 draws the construction: the member through I and Q, its slope 7/17 matching IQ.',
              'Name the role: this is the NEAREST member — the sweep principle’s floor d = 0, attained uniquely by the member whose direction is IQ itself.',
            ],
            answer: 'λ = −11/2 builds 7x − 17y + 23 = 0 through Q(4, 3): distance 0 — the nearest member, the sweep’s floor.',
            figures: [
              {
                caption: 'Solved on the figure: the member through Q at λ = −11/2 — the green line 7x − 17y + 23 = 0 through I(3/5, 8/5) and Q(4, 3), the amber segment IQ, the λ-solver tagged λ = −L₁(Q)/L₂(Q) = −11/2, and the on-line verification 7·4 − 17·3 + 23 = 0 — drawn true to scale at 95 pixels per unit.',
                svg: cg203S4(),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Find the member of the pinned pencil farthest from Q(4, 3) end-to-end: the slope equation, the λ, the member’s equation, its distance from Q, and the identity that closes the argument.',
            solution: [
              'The sweep principle names the target: the member ⊥ to IQ at I. IQ’s slope: (3 − 8/5)/(4 − 3/5) = (7/5)/(17/5) = 7/17.',
              'The demand: member slope −17/7 → −(2+λ)/(3−λ) = −17/7 → (2+λ)/(3−λ) = 17/7 → 7(2+λ) = 17(3−λ) → 24λ = 37 → λ = 37/24 = 1.5416667.',
              'Build: (2 + 37/24)x + (3 − 37/24)y + (37/24 − 6) = (85/24)x + (35/24)y − (107/24) = 0 — times 24: 85x + 35y − 107 = 0.',
              'The distance: |85·4 + 35·3 − 107|/√(85² + 35²) = 338/√8450 = 338/(5√338) = √338/5 = 13√2/5 = 3.6769553.',
              'The closing identity: |IQ| = √((17/5)² + (7/5)²) = √(289 + 49)/5 = √338/5 — the same number, because the perpendicular from Q to the farthest member IS the segment IQ (it lands at the pivot). Figure S1 draws the whole construction.',
            ],
            answer: 'λ = 37/24 builds 85x + 35y − 107 = 0 at distance 13√2/5 = 3.6769553 = |IQ| from Q(4, 3) — the farthest member, the sweep’s ceiling.',
            figures: [
              {
                caption: 'Solved on the figure: the farthest-member construction — the violet member 85x + 35y − 107 = 0 through I perpendicular to the amber segment IQ, the right angle at I, the distance 13√2/5 = 3.6769553 priced along IQ, and the λ = 37/24 computation — drawn true to scale at 75 pixels per unit.',
                svg: cg203S1(),
              },
            ],
          },
          {
            q: 'Find the member of the pinned pencil that passes the centroid G(8/3, 8/3) of the pinned triangle A(1, 1), B(4, 2), C(3, 5), then verify the centroid identity’s zero-sum reading on it: the signed values at A, B, C must add to 0.',
            solution: [
              'The point demand at G: L₁(G) = 2(8/3) + 3(8/3) − 6 = 16/3 + 8 − 6 = 22/3, and L₂(G) = 8/3 − 8/3 + 1 = 1.',
              'Solve: λ = −L₁(G)/L₂(G) = −22/3 = −7.3333333.',
              'Build: (2 − 22/3)x + (3 + 22/3)y + (−22/3 − 6) = (−16/3)x + (31/3)y − (40/3) = 0 — times 3, signs cleared: 16x − 31y + 40 = 0.',
              'Verify the demand: 16(8/3) − 31(8/3) + 40 = (128 − 248)/3 + 40 = −40 + 40 = 0 — G lies on the member.',
              'The zero-sum reading: L(A) = 16 − 31 + 40 = 25, L(B) = 64 − 62 + 40 = 42, L(C) = 48 − 155 + 40 = −67 — and +25 + 42 − 67 = 0 exactly. The centroid identity certifies the membership a second way, no substitution at G needed.',
            ],
            answer: 'λ = −22/3 builds 16x − 31y + 40 = 0 through G(8/3, 8/3); the vertex values +25, +42, −67 sum to 0 — the balance beam confirms the centroid passage.',
          },
          {
            q: 'Find BOTH members of the pinned pencil at perpendicular distance exactly 1 from the origin. Report the λ equation, the surd roots, and verify the distance on one member.',
            solution: [
              'The distance demand: d(O, member) = |λ − 6|/√((2+λ)² + (3−λ)²) = 1 — the member’s constant is its census at O.',
              'Square and expand: (λ − 6)² = (2+λ)² + (3−λ)² → λ² − 12λ + 36 = 2λ² − 2λ + 13 → λ² + 10λ − 23 = 0.',
              'Solve: λ = (−10 ± √(100 + 92))/2 = −5 ± 4√3 — λ₁ = 1.9282032 and λ₂ = −11.9282032. TWO members: a distance demand is not a point demand.',
              'Verify on λ₁: the member is (−3 + 4√3)x + (8 − 4√3)y − (11 − 4√3) = 0 with constant −(11 − 4√3); the surd identity (11 − 4√3)² = 169 − 88√3 and (−3 + 4√3)² + (8 − 4√3)² = (57 + 24√3) + (112 − 64√3) = 169 − 88√3 — numerator squared EQUALS coefficient square, so the distance is exactly 1.',
              'The geometry: a line at distance 1 from O is tangent to the unit circle — both members pass I and both touch the circle r = 1, Figure S2 drawing the tangency at T₁ and T₂ with the radii perpendicular.',
            ],
            answer: 'λ = −5 ± 4√3 (1.9282032 and −11.9282032) build the two members at unit distance from O; the identity (11 ∓ 4√3)² = (−3 ± 4√3)² + (8 ∓ 4√3)² certifies both distances exactly.',
            figures: [
              {
                caption: 'Solved on the figure: the two unit-distance members — the green member at λ = −5 + 4√3 = 1.9282032 and the blue member at λ = −5 − 4√3 = −11.9282032 — both through I(3/5, 8/5), both tangent to the violet unit circle at T₁ and T₂ with right angles marked, drawn true to scale at 120 pixels per unit.',
                svg: cg203S2(),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove that the distances from Q(4, 3) to the members of the pinned pencil fill exactly the interval [0, 13√2/5], and identify the members attaining both ends.',
            solution: [
              'The sweep principle: every member passes I, so the distance from Q to any member is |IQ|·|sin θ| with θ the angle at I between IQ and the member — Equation (2.16), the right triangle with hypotenuse IQ.',
              'The sine sweep: as the member pivots through a half-turn, θ runs over [0°, 180°] and |sin θ| fills [0, 1] continuously — so d fills [0, |IQ|] with no gaps.',
              'The ceiling: |IQ| = √((17/5)² + (7/5)²) = √338/5 = 13√2/5 = 3.6769553, attained uniquely at θ = 90° — the member 85x + 35y − 107 = 0 (λ = 37/24), ⊥ to IQ at I.',
              'The floor: d = 0 exactly when the member contains Q — unique, the member 7x − 17y + 23 = 0 (λ = −11/2), whose direction is IQ itself.',
              'Every intermediate value twice: the two members making angles θ and 180° − θ with IQ share the same |sin θ| — symmetric about IQ, they deliver each intermediate distance as a pair. Figure S3 illustrates the sweep with six faint members between the two extremes.',
            ],
            answer: 'd(Q, member) = |IQ|·|sin θ| fills [0, 13√2/5] = [0, 3.6769553] exactly: floor 0 at 7x − 17y + 23 = 0 (through Q), ceiling 13√2/5 at 85x + 35y − 107 = 0 (⊥ to IQ) — both unique, intermediates in pairs.',
            figures: [
              {
                caption: 'Solved on the figure: the distance sweep — six faint members fanning through I(3/5, 8/5) between the green floor member through Q(4, 3) and the violet ceiling member perpendicular to the amber segment IQ, the sweep’s ceiling priced at 13√2/5 — drawn true to scale at 100 pixels per unit.',
                svg: cg203S3(),
              },
            ],
          },
          {
            q: 'A member of the pinned pencil cuts the axes at A(a, 0) and B(0, b). Derive the relation 8a + 3b = 5ab, verify it for the members 4x + y − 4 = 0 and x + 4y − 7 = 0, and read the two limit members (the vertical and the horizontal) off the relation.',
            solution: [
              'The intercept form: a member cutting the axes at (a, 0) and (0, b) is x/a + y/b = 1, i.e. bx + ay = ab.',
              'Impose the pivot: the member passes I(3/5, 8/5), so b(3/5) + a(8/5) = ab — multiply by 5: 3b + 8a = 5ab. The relation is forced.',
              'Verify on 4x + y − 4 = 0: intercepts a = 1 (x-axis at y = 0: 4x = 4) and b = 4 (y-axis: y = 4). The relation: 8·1 + 3·4 = 20 and 5·1·4 = 20 — exact.',
              'Verify on x + 4y − 7 = 0: intercepts a = 7 and b = 7/4. The relation: 8·7 + 3·(7/4) = 56 + 21/4 = 245/4 and 5·7·(7/4) = 245/4 — exact.',
              'The limits: let b → ∞ (the line flattens toward horizontal): 3b ≈ 5ab forces a = 3/5 — the vertical member x = 3/5 is the b → ∞ limit, its x-intercept 3/5 surviving while the y-intercept runs off the page. Let a → ∞: 8a ≈ 5ab forces b = 8/5 — the horizontal member y = 8/5. The relation remembers the whole pencil, extremes included.',
            ],
            answer: '8a + 3b = 5ab, verified at (a, b) = (1, 4) and (7, 7/4); the b → ∞ limit gives a = 3/5 (the vertical x = 3/5) and the a → ∞ limit gives b = 8/5 (the horizontal y = 8/5).',
          },
        ] },
/* >>> EXERCISE SETS APPEND ABOVE THIS LINE — KEEP CLOSED <<< */
      ],
    },

/* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}
