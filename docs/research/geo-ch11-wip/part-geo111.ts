import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — violet family,      */
/* hue-shifted to the proofs-and-postulates chapter)                   */
/* ------------------------------------------------------------------ */
const c111 = {
  ink: '#4c1d95', // primary text — deep violet ink
  mid: '#9333ea', // mid purple — parallel strips, structure
  teal: '#0e7490', // transversals, computed witnesses, secondary structure
  amber: '#b45309', // key angles, pinned values, highlights
  orange: '#c2410c', // would-be parallels, leaning lines, ticks
  red: '#b91c1c', // right angles, meeting points, warnings
  green: '#15803d', // verdicts, the ONE parallel, stamps
  panel: '#f3e8ff', // violet tinted fill
  panel2: '#fef9c3', // amber tinted fill
  sep: '#e9d5ff', // light separators, box fills
  faint: '#d8b4fe', // faint arcs, dashed guides
  white: '#ffffff',
  paper: '#faf5ff',
}
const f111 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* geo111 SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const geo111Txt = (
  x: number, y: number, s: string,
  size = 13, color = c111.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f111}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo111Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c111.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo111Dot = (x: number, y: number, color = c111.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo111Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo111Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo111Circ = (cx: number, cy: number, r: number, color = c111.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo111Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill = 'none', fillOp = 0, stroke = c111.mid, sw = 2.4, dash = '',
): string =>
  `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo111RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c111.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arc from screen-angle a1 to a2 degrees (clockwise, y-down screen coords) */
const geo111Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = c111.amber, w = 1.8,
): string => {
  const p = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const geo111Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const geo111Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c111.mid, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return geo111Line(sx, sy, ex, ey, color, w, dash) + geo111Head(x2, y2, ux, uy, color) +
    (both ? geo111Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + <title> + <desc>, plain text only, minus = U+2212 */
const geo111Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — Euclid's fifth postulate, drawn true to scale      */
/* transversal t at x=220; upper crossing U=(220,150) with the line    */
/* descending right at 15 deg, lower crossing L=(220,300) with the     */
/* line ascending right at 5 deg: interior angles 75 + 85 = 160 < 180  */
/* so the lines meet on the right — computed: s = 150/(tan15 + tan5)   */
/* = 422.0147 px from t, meeting point M = (642.0, 263.1)              */
/* ------------------------------------------------------------------ */
const geo111B1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const tan15 = Math.tan((15 * Math.PI) / 180), tan5 = Math.tan((5 * Math.PI) / 180)
  const s = 150 / (tan15 + tan5)
  const Mx = 220 + s, My = 150 + s * tan15
  const yL1 = 150 - 180 * tan15, yL2 = 300 + 180 * tan5
  parts.push(geo111Txt(380, 16, 'THE FIFTH POSTULATE AS A PICTURE — TRUE TO SCALE', 13, c111.ink, 'middle', '700'))
  // the transversal
  parts.push(geo111Line(220, 40, 220, 330, c111.teal, 2.6))
  parts.push(geo111Txt(232, 46, 't (the transversal)', 11, c111.teal, 'start'))
  // the two lines, meeting at M on the right
  parts.push(geo111Line(40, yL1, Mx, My, c111.mid, 2.8))
  parts.push(geo111Line(40, yL2, Mx, My, c111.mid, 2.8))
  parts.push(geo111Txt(48, 94, 'two straight lines', 11, c111.mid, 'start'))
  parts.push(geo111Txt(48, 334, '(produced indefinitely)', 11, c111.mid, 'start'))
  // interior angle arcs, right side
  parts.push(geo111Arc(220, 150, 30, 15, 90, c111.amber, 2))
  parts.push(geo111Arc(220, 300, 30, 270, 355, c111.amber, 2))
  parts.push(geo111Txt(247, 185, '75°', 12, c111.amber, 'middle', '700'))
  parts.push(geo111Txt(249, 267, '85°', 12, c111.amber, 'middle', '700'))
  // faint supplementary arcs, left side
  parts.push(geo111Arc(220, 150, 20, 90, 195, c111.faint, 1.4))
  parts.push(geo111Arc(220, 300, 20, 175, 270, c111.faint, 1.4))
  parts.push(geo111Txt(195, 170, '105°', 10.5, c111.faint, 'middle'))
  parts.push(geo111Txt(196, 279, '95°', 10.5, c111.faint, 'middle'))
  // crossing points and the meeting point
  parts.push(geo111Dot(220, 150, c111.amber, 4), geo111Dot(220, 300, c111.amber, 4))
  parts.push(geo111Txt(206, 146, 'U', 12, c111.ink, 'end', '700'))
  parts.push(geo111Txt(206, 305, 'L', 12, c111.ink, 'end', '700'))
  parts.push(geo111Dot(Mx, My, c111.red, 5))
  parts.push(geo111Txt(Mx + 10, My - 8, 'M — they meet here', 11.5, c111.red, 'start', '700'))
  // side notes
  parts.push(geo111Txt(40, 60, 'the LEFT side: 105° + 95° = 200° > 180° —', 11, c111.mid, 'start'))
  parts.push(geo111Txt(40, 74, 'the postulate is silent here', 11, c111.faint, 'start'))
  parts.push(geo111Txt(452, 320, 'the RIGHT side: 75° + 85° = 160° < 180°', 11.5, c111.ink, 'start', '700'))
  parts.push(geo111Txt(452, 338, '→ produced indefinitely, they meet HERE', 11.5, c111.red, 'start', '700'))
  parts.push(geo111Txt(380, 352, 'crossings U and L sit 150 px apart on t; the lines lean 15° and 5° off their perpendiculars,', 10.5, c111.teal, 'middle'))
  parts.push(geo111Txt(380, 366, 'and the meeting point lands 422.0147 px right of t — drawn, not staged', 10.5, c111.teal, 'middle'))
  return geo111Svg(
    760, 372,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the equivalence map: five forms around one hub     */
/* hub ellipse centre (380,215) rx=125 ry=52; five statement boxes;    */
/* every connector is a computed double arrow from box edge to hub     */
/* ------------------------------------------------------------------ */
const geo111B3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const HX = 380, HY = 215, HRX = 125, HRY = 52
  // point on a box rectangle boundary nearest the hub centre
  const edgeTo = (bx: number, by: number, bw: number, bh: number): [number, number] => {
    const cx = bx + bw / 2, cy = by + bh / 2
    const dx = HX - cx, dy = HY - cy
    const sxx = dx !== 0 ? bw / 2 / Math.abs(dx) : Infinity
    const syy = dy !== 0 ? bh / 2 / Math.abs(dy) : Infinity
    const s = Math.min(sxx, syy)
    return [cx + dx * s, cy + dy * s]
  }
  // point on the hub ellipse boundary toward a given point
  const hubPt = (px: number, py: number): [number, number] => {
    const dx = px - HX, dy = py - HY
    const s = 1 / Math.sqrt((dx * dx) / (HRX * HRX) + (dy * dy) / (HRY * HRY))
    return [HX + dx * s, HY + dy * s]
  }
  const boxes: Array<{ x: number; y: number; w: number; h: number; lines: string[]; lab: [number, number] }> = [
    { x: 40, y: 25, w: 225, h: 76, lines: ['(i) Euclid\u2019s fifth postulate — P5', 'two lines cut by a transversal:', 'interior angles on one side sum to', 'LESS than two right angles ⇒ they meet'], lab: [250, 128] },
    { x: 495, y: 25, w: 225, h: 76, lines: ['(ii) Playfair\u2019s axiom (1795)', 'given a line and a point NOT on it,', 'EXACTLY ONE parallel to the line', 'passes through the point'], lab: [510, 128] },
    { x: 565, y: 177, w: 170, h: 76, lines: ['(iii) the angle-sum form', 'every triangle: the three', 'angles sum to two right', 'angles — 180° exactly'], lab: [535, 205] },
    { x: 495, y: 330, w: 225, h: 76, lines: ['(iv) Saccheri\u2019s form (1733)', 'the summit angles of every', 'Saccheri quadrilateral are', 'RIGHT angles (the rectangle case)'], lab: [510, 305] },
    { x: 40, y: 330, w: 225, h: 76, lines: ['(v) the equidistant-line form', 'the points at a fixed distance d', 'from a line form a line —', 'the parallel at distance d'], lab: [250, 305] },
  ]
  parts.push(geo111Txt(380, 16, 'THE EQUIVALENCE MAP — FIVE FORMS, ONE HUB', 13, c111.ink, 'middle', '700'))
  for (const b of boxes) {
    parts.push(geo111Rect(b.x, b.y, b.w, b.h, c111.panel, 0.85, c111.mid, 2.2))
    const cx = b.x + b.w / 2
    const y0 = b.y + 20
    b.lines.forEach((ln, i) => parts.push(geo111Txt(cx, y0 + i * 15, ln, 10.8, c111.ink, 'middle', i === 0 ? '700' : '500')))
    const [ex, ey] = edgeTo(b.x, b.y, b.w, b.h)
    const [hx, hy] = hubPt(ex, ey)
    parts.push(geo111Arrow(ex, ey, hx, hy, c111.teal, 2.2, '', true))
    parts.push(geo111Txt(b.lab[0], b.lab[1], '⇔', 14, c111.teal, 'middle', '700'))
  }
  parts.push(geo111Ell(HX, HY, HRX, HRY, c111.panel2, 0.9, c111.amber, 2.6))
  parts.push(geo111Txt(HX, 190, 'THE HUB — everything here is P5-free', 11, c111.amber, 'middle', '700'))
  parts.push(geo111Txt(HX, 208, 'the other four postulates + common notions', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(HX, 226, '+ the absolute machinery of Book I:', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(HX, 244, 'congruence, exterior angle, uniqueness', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 424, 'any two of the five are equivalent RELATIVE TO the hub — swap any one for P5 and the provable theorems do not change', 11, c111.ink, 'middle', '600'))
  return geo111Svg(
    760, 436,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — Playfair at the machine: the ONE parallel plus     */
/* three dashed would-be rivals. d = PF = 3 units at u = 60 px;        */
/* lean ψ from the vertical meets ℓ at FM = d·tanψ = 1.7320508,        */
/* 3.0000000, 5.1961524 units (103.9230, 180.0000, 311.7691 px)        */
/* ------------------------------------------------------------------ */
const geo111B2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const tan = (a: number): number => Math.tan((a * Math.PI) / 180)
  const d = 180
  const m1 = 300 + d * tan(30), m2 = 300 - d * tan(45), m3 = 300 + d * tan(60)
  parts.push(geo111Txt(380, 16, 'PLAYFAIR AT THE MACHINE — d = 3, TRUE TO SCALE', 13, c111.ink, 'middle', '700'))
  // the given line
  parts.push(geo111Line(60, 300, 700, 300, c111.ink, 2.8))
  parts.push(geo111Txt(68, 292, 'the given line ℓ', 11, c111.ink, 'start', '700'))
  // the transversal PF and the ONE parallel m
  parts.push(geo111Line(300, 120, 300, 300, c111.teal, 2.6))
  parts.push(geo111Line(60, 120, 700, 120, c111.green, 2.8))
  parts.push(geo111Txt(90, 108, 'm — the ONE parallel: interior sum 90° + 90° = 180°, the postulate is silent', 11, c111.green, 'start', '700'))
  // three dashed would-be parallels
  parts.push(geo111Line(300, 120, m1, 300, c111.orange, 2.2, '6 5'))
  parts.push(geo111Line(300, 120, m2, 300, c111.orange, 2.2, '6 5'))
  parts.push(geo111Line(300, 120, m3, 300, c111.orange, 2.2, '6 5'))
  parts.push(geo111Txt(383, 246, 'ψ = 30°', 10.5, c111.orange, 'start'))
  parts.push(geo111Txt(262, 246, 'ψ = 45°', 10.5, c111.orange, 'end'))
  parts.push(geo111Txt(533, 246, 'ψ = 60°', 10.5, c111.orange, 'start'))
  // right angles at P and F
  parts.push(geo111RA(300, 120, -1, 0, 0, 1, 10, c111.green))
  parts.push(geo111RA(300, 300, 0, -1, 1, 0, 10, c111.red))
  // lean arcs at P
  parts.push(geo111Arc(300, 120, 26, 60, 90, c111.amber, 1.8))
  parts.push(geo111Arc(300, 120, 17, 90, 135, c111.amber, 1.8))
  parts.push(geo111Arc(300, 120, 35, 30, 90, c111.faint, 1.6))
  parts.push(geo111Txt(310, 155, '30°', 11, c111.amber, 'start', '700'))
  parts.push(geo111Txt(289, 145, '45°', 11, c111.amber, 'end', '700'))
  parts.push(geo111Txt(323, 159, '60°', 11, c111.faint, 'start', '700'))
  // meeting points on ℓ
  parts.push(geo111Dot(m1, 300, c111.orange, 4), geo111Dot(m2, 300, c111.orange, 4), geo111Dot(m3, 300, c111.orange, 4))
  parts.push(geo111Txt(m1, 318, 'FM = 1.7320508', 10.5, c111.orange, 'middle', '700'))
  parts.push(geo111Txt(m2, 318, 'FM = 3.0000000', 10.5, c111.orange, 'middle', '700'))
  parts.push(geo111Txt(m3, 318, 'FM = 5.1961524', 10.5, c111.orange, 'middle', '700'))
  // the points
  parts.push(geo111Dot(300, 120, c111.ink, 4.5), geo111Dot(300, 300, c111.teal, 4.5))
  parts.push(geo111Txt(288, 116, 'P', 12, c111.ink, 'end', '700'))
  parts.push(geo111Txt(290, 316, 'F', 12, c111.teal, 'end', '700'))
  parts.push(geo111Txt(60, 344, 'every lean ψ < 90° fires the postulate: interior sum 90° + ψ < 180° — every dashed line MEETS ℓ', 11, c111.ink, 'start', '600'))
  parts.push(geo111Txt(60, 360, 'only ψ = 90° — the perpendicular to PF at P — escapes: Playfair\u2019s EXACTLY ONE', 11, c111.green, 'start', '700'))
  return geo111Svg(
    760, 374,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the angle-sum census: three witness triangles      */
/* true to scale. u = 13 (3-4-5: 39, 52, 65), u = 30 (2-2-2: 60),      */
/* u = 8 (13-14-15: 104, 112, 120); vertex coords from the law of      */
/* cosines — the 13-14-15 apex sits at xC = 8.4u, height 11.2u         */
/* ------------------------------------------------------------------ */
const geo111B4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const tri = (A: [number, number], B: [number, number], C: [number, number], label: [string, string, string]) => {
    parts.push(geo111Poly([A, B, C], c111.panel, 0.6, c111.mid, 2.6))
    parts.push(geo111Dot(A[0], A[1], c111.ink, 3.5), geo111Dot(B[0], B[1], c111.ink, 3.5), geo111Dot(C[0], C[1], c111.ink, 3.5))
    parts.push(geo111Txt(A[0] - 11, A[1] + 4, label[0], 11, c111.ink, 'middle', '700'))
    parts.push(geo111Txt(B[0] + 11, B[1] + 4, label[1], 11, c111.ink, 'middle', '700'))
    parts.push(geo111Txt(C[0], C[1] - 9, label[2], 11, c111.ink, 'middle', '700'))
  }
  parts.push(geo111Txt(380, 16, 'THE ANGLE-SUM CENSUS — THREE WITNESSES, COMPUTED BY THE LAW OF COSINES', 13, c111.ink, 'middle', '700'))
  // panel 1: 3-4-5
  parts.push(geo111Txt(130, 64, 'the 3-4-5 right triangle', 12, c111.mid, 'middle', '700'))
  parts.push(geo111Txt(130, 80, 'u = 13 px — sides 39, 52, 65', 10.5, c111.teal, 'middle'))
  tri([104, 230], [156, 230], [104, 191], ['A', 'B', 'C'])
  parts.push(geo111RA(104, 230, 1, 0, 0, -1, 9, c111.red))
  parts.push(geo111Txt(130, 280, '∠ opposite 3: 36.8698976°', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(130, 296, '∠ opposite 4: 53.1301024°', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(130, 312, '∠ opposite 5: 90.0000000°', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(130, 332, 'sum = 180.0000000°', 11.5, c111.amber, 'middle', '700'))
  parts.push(geo111Line(255, 50, 255, 345, c111.faint, 1.4, '3 4'))
  // panel 2: 2-2-2
  parts.push(geo111Txt(380, 64, 'the 2-2-2 equilateral', 12, c111.mid, 'middle', '700'))
  parts.push(geo111Txt(380, 80, 'u = 30 px — sides 60, 60, 60', 10.5, c111.teal, 'middle'))
  tri([350, 230], [410, 230], [380, 178], ['A', 'B', 'C'])
  parts.push(geo111Txt(380, 280, '∠ = 60.0000000° at every vertex', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 296, 'law of cosines: cos = (4+4−4)/8 = 0.5', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 312, 'Heron area = √3 ≈ 1.7320508', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 332, 'sum = 180.0000000°', 11.5, c111.amber, 'middle', '700'))
  parts.push(geo111Line(505, 50, 505, 345, c111.faint, 1.4, '3 4'))
  // panel 3: 13-14-15
  parts.push(geo111Txt(630, 64, 'the 13-14-15 scalene', 12, c111.mid, 'middle', '700'))
  parts.push(geo111Txt(630, 80, 'u = 8 px — sides 104, 112, 120', 10.5, c111.teal, 'middle'))
  tri([560, 230], [680, 230], [627, 140], ['A', 'B', 'C'])
  parts.push(geo111Txt(630, 280, 'cos = 3/5 → 53.1301024° (at A)', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(630, 296, 'cos = 33/65 → 59.4897626° (at B)', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(630, 312, 'cos = 5/13 → 67.3801351° (at C)', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(630, 332, 'sum = 180.0000000° (error < 1e-9)', 11.5, c111.amber, 'middle', '700'))
  parts.push(geo111Txt(380, 350, 'every angle computed from the sides alone — cos A = (b² + c² − a²)/2bc — no diagram trust,', 10.5, c111.teal, 'middle'))
  parts.push(geo111Txt(380, 364, 'and every sum pinned at 180 within 1e-9 by the engine', 10.5, c111.teal, 'middle'))
  return geo111Svg(
    760, 372,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — the Saccheri quadrilateral, rectangle case,        */
/* true to scale: base 6, legs 4, u = 22 px (base 132, legs 88);       */
/* diagonals √52 × 22 = 158.6443 px; summit angles 90.0000000°         */
/* ------------------------------------------------------------------ */
const geo111B5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const A: [number, number] = [240, 260], B: [number, number] = [372, 260], C: [number, number] = [240, 172], D: [number, number] = [372, 172]
  parts.push(geo111Txt(380, 16, 'THE SACCHERI QUADRILATERAL — RECTANGLE CASE, TRUE TO SCALE (u = 22 px)', 13, c111.ink, 'middle', '700'))
  parts.push(geo111Poly([A, B, D, C], c111.panel, 0.7, c111.mid, 2.8))
  // diagonals
  parts.push(geo111Line(A[0], A[1], D[0], D[1], c111.faint, 1.6, '5 4'))
  parts.push(geo111Line(B[0], B[1], C[0], C[1], c111.faint, 1.6, '5 4'))
  parts.push(geo111Txt(306, 248, 'AD = BC = √52 = 7.2111026', 10.5, c111.teal, 'middle', '700'))
  // right angles at the base
  parts.push(geo111RA(A[0], A[1], 1, 0, 0, -1, 11, c111.red))
  parts.push(geo111RA(B[0], B[1], -1, 0, 0, -1, 11, c111.red))
  // summit angles
  parts.push(geo111Arc(C[0], C[1], 16, 0, 90, c111.amber, 2))
  parts.push(geo111Arc(D[0], D[1], 16, 90, 180, c111.amber, 2))
  parts.push(geo111Txt(226, 220, '∠C =', 10.5, c111.amber, 'end', '700'))
  parts.push(geo111Txt(226, 234, '90.0000000°', 10.5, c111.amber, 'end', '700'))
  parts.push(geo111Txt(386, 220, '∠D =', 10.5, c111.amber, 'start', '700'))
  parts.push(geo111Txt(386, 234, '90.0000000°', 10.5, c111.amber, 'start', '700'))
  // equality ticks on the legs
  parts.push(geo111Line(234, 216, 246, 216, c111.teal, 2.2))
  parts.push(geo111Line(366, 216, 378, 216, c111.teal, 2.2))
  // vertex labels
  parts.push(geo111Dot(A[0], A[1], c111.ink, 3.5), geo111Dot(B[0], B[1], c111.ink, 3.5), geo111Dot(C[0], C[1], c111.ink, 3.5), geo111Dot(D[0], D[1], c111.ink, 3.5))
  parts.push(geo111Txt(228, 276, 'A', 11.5, c111.ink, 'end', '700'))
  parts.push(geo111Txt(384, 276, 'B', 11.5, c111.ink, 'start', '700'))
  parts.push(geo111Txt(228, 170, 'C', 11.5, c111.ink, 'end', '700'))
  parts.push(geo111Txt(384, 170, 'D', 11.5, c111.ink, 'start', '700'))
  parts.push(geo111Txt(306, 158, 'CD — the summit', 11, c111.amber, 'middle', '700'))
  parts.push(geo111Txt(306, 280, 'AB = 6 — the base', 11, c111.ink, 'middle', '700'))
  parts.push(geo111Txt(214, 200, 'AC', 10.5, c111.teal, 'end', '700'))
  parts.push(geo111Txt(398, 200, 'BD', 10.5, c111.teal, 'start', '700'))
  parts.push(geo111Txt(380, 330, 'given: legs AC = BD = 4, both ⊥ the base AB (red right angles at A and B) — nothing else assumed', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 344, 'SSS with no postulate: ∠C = ∠D always; the law of cosines finishes the rectangle case:', 10.5, c111.teal, 'middle'))
  parts.push(geo111Txt(380, 358, 'cos = (16 + 36 − 52)/48 = 0 → both summit angles 90.0000000°', 10.5, c111.teal, 'middle'))
  return geo111Svg(
    760, 364,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the three hypotheses census as summit-angle        */
/* mini-panels. H I is the true rectangle; H II and H III are          */
/* symmetric glyphs with equal legs, summit angles drawn at 110° and   */
/* 70° (chosen, labelled as drawings — Euclidean paper cannot carry    */
/* the non-Euclidean cases true in both angle and summit length)       */
/* ------------------------------------------------------------------ */
const geo111B6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const glyph = (A: [number, number], B: [number, number], D: [number, number], C: [number, number], arcTo: number, lab: string, labAngle: number) => {
    parts.push(geo111Poly([A, B, D, C], c111.panel, 0.55, c111.mid, 2.4))
    parts.push(geo111Arc(C[0], C[1], 12, 0, arcTo, c111.amber, 2))
    parts.push(geo111Txt(C[0] + 20 * Math.cos((labAngle * Math.PI) / 180), C[1] + 20 * Math.sin((labAngle * Math.PI) / 180), lab, 11, c111.amber, 'middle', '700'))
    parts.push(geo111Dot(A[0], A[1], c111.ink, 3), geo111Dot(B[0], B[1], c111.ink, 3), geo111Dot(C[0], C[1], c111.ink, 3), geo111Dot(D[0], D[1], c111.ink, 3))
  }
  parts.push(geo111Txt(380, 16, 'THE THREE HYPOTHESES — A CENSUS OF SUMMIT ANGLES', 13, c111.ink, 'middle', '700'))
  // H I: the true rectangle
  parts.push(geo111Txt(130, 64, 'H I — summit angles RIGHT', 12, c111.green, 'middle', '700'))
  parts.push(geo111Txt(130, 80, 'the rectangle case — true to scale', 10.5, c111.teal, 'middle'))
  glyph([106, 236], [154, 236], [154, 204], [106, 204], 90, '90°', 45)
  parts.push(geo111Txt(130, 300, 'summit = base; diagonals equal', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(130, 316, 'equivalent to the fifth postulate', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(130, 332, 'verdict: EUCLIDEAN geometry', 11.5, c111.green, 'middle', '700'))
  parts.push(geo111Line(255, 50, 255, 340, c111.faint, 1.4, '3 4'))
  // H II: obtuse glyph — summit drawn narrower, angle 110°
  parts.push(geo111Txt(380, 64, 'H II — summit angles OBTUSE', 12, c111.orange, 'middle', '700'))
  parts.push(geo111Txt(380, 80, 'schematic glyph — the angle is the claim', 10.5, c111.teal, 'middle'))
  glyph([352.6, 242.3], [407.4, 242.3], [392, 200], [368, 200], 110, '110°', 55)
  parts.push(geo111Txt(380, 300, 'Saccheri DID kill this case (1733):', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 316, 'genuine contradiction with the hub', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 332, 'survives only in elliptic geometry,', 11, c111.orange, 'middle', '700'))
  parts.push(geo111Txt(380, 348, 'which must also modify the other postulates', 10.5, c111.orange, 'middle'))
  parts.push(geo111Line(505, 50, 505, 340, c111.faint, 1.4, '3 4'))
  // H III: acute glyph — summit drawn wider, angle 70°
  parts.push(geo111Txt(630, 64, 'H III — summit angles ACUTE', 12, c111.green, 'middle', '700'))
  parts.push(geo111Txt(630, 80, 'schematic glyph — the angle is the claim', 10.5, c111.teal, 'middle'))
  glyph([607.4, 242.3], [652.6, 242.3], [668, 200], [592, 200], 70, '70°', 35)
  parts.push(geo111Txt(630, 300, 'Saccheri could NOT kill this case —', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(630, 316, 'every attempted contradiction', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(630, 332, 'was a theorem of the hyperbolic world', 11, c111.green, 'middle', '700'))
  parts.push(geo111Txt(630, 348, '— the door 11.3 opens', 10.5, c111.green, 'middle'))
  parts.push(geo111Txt(380, 362, 'honest flag: Euclidean paper cannot carry H II or H III true in both summit angle', 10, c111.teal, 'middle'))
  parts.push(geo111Txt(380, 376, 'and summit length — the paper assumes the postulate under test. H I is true to scale; the arcs are the claim.', 10, c111.teal, 'middle'))
  return geo111Svg(
    760, 384,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — the equidistant-line form: d = 3 at u = 24 px;     */
/* the equidistant set IS the parallel m; a contrast point off the     */
/* set at height 2.0833333 units marks what does not belong            */
/* ------------------------------------------------------------------ */
const geo111B7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const yl = 290, ym = 218
  const xs = [212, 300, 388]
  parts.push(geo111Txt(380, 16, 'THE EQUIDISTANT-LINE FORM — d = 3, TRUE TO SCALE', 13, c111.ink, 'middle', '700'))
  parts.push(geo111Line(80, yl, 680, yl, c111.ink, 2.8))
  parts.push(geo111Txt(88, 282, 'the line ℓ', 11, c111.ink, 'start', '700'))
  parts.push(geo111Line(80, ym, 680, ym, c111.green, 2.8))
  parts.push(geo111Txt(88, 210, 'the set of points at distance d = 3 — the line m, parallel to ℓ', 11, c111.green, 'start', '700'))
  for (const x of xs) {
    parts.push(geo111Line(x, ym, x, yl, c111.teal, 1.8, '4 3'))
    parts.push(geo111RA(x, yl, 0, -1, 1, 0, 8, c111.red))
    parts.push(geo111Dot(x, ym, c111.green, 4.5))
    parts.push(geo111Txt(x + 8, (ym + yl) / 2 + 4, 'd = 3', 10.5, c111.teal, 'start', '700'))
  }
  parts.push(geo111Txt(xs[0] - 8, ym - 10, 'P₁', 10.5, c111.green, 'end', '700'))
  parts.push(geo111Txt(xs[2] + 8, ym - 10, 'P₃', 10.5, c111.green, 'start', '700'))
  // the contrast point: at height 50 px = 2.0833333 units — off the set
  parts.push(geo111Dot(470, 240, c111.orange, 5))
  parts.push(geo111Line(470, 240, 470, yl, c111.orange, 1.6, '4 3'))
  parts.push(geo111Txt(480, 236, 'height 2.0833333 — NOT at distance 3: off the set', 10.5, c111.orange, 'start', '600'))
  parts.push(geo111Txt(380, 316, 'every point of m sits exactly 3 above ℓ (three drops drawn, all d = 3) —', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 330, 'and in the EUCLIDEAN world the converse holds: the whole equidistant set is exactly this line.', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 344, 'The two facts are the two directions of one map edge — and the edge is the postulate.', 10.5, c111.teal, 'middle'))
  return geo111Svg(
    760, 352,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B8 — where the form fails: the hyperbolic equidistant   */
/* curve (the hypercycle) versus the flat Euclidean equidistant line.  */
/* SCHEMATIC — shape only, no metric claimed; the arc is a quadratic   */
/* Bezier from (120,272) via control (380,140) to (640,272)            */
/* ------------------------------------------------------------------ */
const geo111B8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo111Txt(380, 16, 'WHERE THE FORM FAILS — THE HYPERCYCLE (SCHEMATIC)', 13, c111.ink, 'middle', '700'))
  parts.push(geo111Line(100, 290, 660, 290, c111.ink, 2.8))
  parts.push(geo111Txt(108, 282, 'the axis line ℓ', 11, c111.ink, 'start', '700'))
  // the Euclidean equidistant set: flat, straight
  parts.push(geo111Line(100, 218, 660, 218, c111.green, 2.4, '7 5'))
  parts.push(geo111Txt(150, 196, 'Euclidean equidistant set:', 10.5, c111.green, 'start', '700'))
  parts.push(geo111Txt(150, 210, 'a straight line — the parallel at distance d', 10, c111.green, 'start'))
  // the hyperbolic equidistant curve: bowed away from the axis
  parts.push(`<path d="M 120 272 Q 380 140 640 272" fill="none" stroke="${c111.orange}" stroke-width="2.6" stroke-dasharray="7 5"/>`)
  parts.push(geo111Txt(380, 96, 'the hyperbolic equidistant curve — the hypercycle', 11.5, c111.orange, 'middle', '700'))
  parts.push(geo111Txt(380, 112, 'points at CONSTANT hyperbolic distance d from ℓ — bowed, NOT a line', 10.5, c111.orange, 'middle', '700'))
  // distance ticks (schematic)
  parts.push(geo111Line(250, 226, 250, 262, c111.faint, 1.6, '3 3'))
  parts.push(geo111Line(510, 226, 510, 262, c111.faint, 1.6, '3 3'))
  parts.push(geo111Txt(380, 314, 'schematic sketch — shape only, no metric claimed: in the hyperbolic world every point of', 10.5, c111.teal, 'middle'))
  parts.push(geo111Txt(380, 328, 'the curve keeps the same hyperbolic distance from ℓ, yet the set is NOT straight —', 10.5, c111.teal, 'middle'))
  parts.push(geo111Txt(380, 342, 'and that failure is precisely the form\u2019s equivalence to P5.', 10.5, c111.teal, 'middle'))
  return geo111Svg(
    760, 348,
    title,
    desc,
    parts,
  )
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the lean census drawn (d = 3, u = 60): four    */
/* dashed leans at 15/30/45/60 deg meeting ℓ at 3·tanψ = 0.8038476,    */
/* 1.7320508, 3.0000000, 5.1961524 units (48.2309, 103.9230, 180.0000, */
/* 311.7691 px right of the foot F)                                    */
/* ------------------------------------------------------------------ */
const geo111S1 = (): string => {
  const parts: string[] = []
  const tan = (a: number): number => Math.tan((a * Math.PI) / 180)
  const d = 180
  const meets = [15, 30, 45, 60].map((a) => 300 + d * tan(a))
  parts.push(geo111Txt(380, 16, 'S1 — THE LEAN CENSUS, DRAWN (d = 3, u = 60 px)', 13, c111.ink, 'middle', '700'))
  parts.push(geo111Line(60, 300, 700, 300, c111.ink, 2.8))
  parts.push(geo111Line(60, 120, 700, 120, c111.green, 2.8))
  parts.push(geo111Line(300, 120, 300, 300, c111.teal, 2.6))
  parts.push(geo111RA(300, 120, -1, 0, 0, 1, 9, c111.green))
  parts.push(geo111RA(300, 300, 0, -1, 1, 0, 9, c111.red))
  parts.push(geo111Txt(90, 108, 'm — the ONE parallel (the ψ = 90° escape)', 11, c111.green, 'start', '700'))
  for (const a of [15, 30, 45, 60]) parts.push(geo111Line(300, 120, 300 + d * tan(a), 300, c111.orange, 2.2, '6 5'))
  const labs: Array<[number, number, string]> = [[328, 190, '15°'], [361, 212, '30°'], [420, 234, '45°'], [538, 256, '60°']]
  for (const [x, y, s] of labs) parts.push(geo111Txt(x, y, s, 10.5, c111.orange, 'start', '700'))
  for (const x of meets) parts.push(geo111Dot(x, 300, c111.orange, 4))
  parts.push(geo111Dot(300, 120, c111.ink, 4.5), geo111Dot(300, 300, c111.teal, 4.5))
  parts.push(geo111Txt(288, 116, 'P', 12, c111.ink, 'end', '700'))
  parts.push(geo111Txt(290, 316, 'F', 12, c111.teal, 'end', '700'))
  parts.push(geo111Txt(380, 336, 'ψ = 15° → sum 105.0000000°, FM = 0.8038476 · ψ = 30° → 120.0000000°, FM = 1.7320508', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 352, 'ψ = 45° → 135.0000000°, FM = 3.0000000 · ψ = 60° → 150.0000000°, FM = 5.1961524 · ψ = 90°: the ONE escape', 10.5, c111.ink, 'middle'))
  return geo111Svg(760, 368, 'The lean census drawn true to scale: four dashed leaning lines through P meeting the given line at engine-computed distances', 'A horizontal line with the point P three units above it, the teal perpendicular to the foot F, the green single parallel, and four dashed orange lines leaning 15, 30, 45 and 60 degrees off the vertical. Each dashed line really meets the line, with orange dots at the computed meeting distances 0.8038476, 1.7320508, 3.0000000 and 5.1961524 units from F; the census rows are listed underneath with interior sums 105, 120, 135 and 150 degrees.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the Saccheri SSS census (base 6, legs 4,       */
/* u = 22): the two triangles ACD and BCD shaded, side triples         */
/* (4, 6, √52) twice, summit angles equal — 90.0000000° here           */
/* ------------------------------------------------------------------ */
const geo111S2 = (): string => {
  const parts: string[] = []
  const A: [number, number] = [240, 260], B: [number, number] = [372, 260], C: [number, number] = [240, 172], D: [number, number] = [372, 172]
  parts.push(geo111Txt(380, 16, 'S2 — THE SSS CENSUS ON THE SACCHERI QUADRILATERAL (u = 22 px)', 13, c111.ink, 'middle', '700'))
  parts.push(geo111Poly([A, C, D], c111.panel, 0.8, c111.mid, 2.6))
  parts.push(geo111Poly([B, C, D], c111.panel2, 0.55, c111.amber, 2.6))
  parts.push(geo111Line(A[0], A[1], D[0], D[1], c111.teal, 2.2))
  parts.push(geo111Line(B[0], B[1], C[0], C[1], c111.orange, 2.2))
  parts.push(geo111RA(A[0], A[1], 1, 0, 0, -1, 10, c111.red))
  parts.push(geo111RA(B[0], B[1], -1, 0, 0, -1, 10, c111.red))
  parts.push(geo111Arc(C[0], C[1], 15, 0, 90, c111.amber, 2))
  parts.push(geo111Arc(D[0], D[1], 15, 90, 180, c111.amber, 2))
  parts.push(geo111Txt(226, 218, '90.0000000°', 10.5, c111.amber, 'end', '700'))
  parts.push(geo111Txt(386, 218, '90.0000000°', 10.5, c111.amber, 'start', '700'))
  parts.push(geo111Txt(262, 240, 'AD = √52', 10.5, c111.teal, 'end', '700'))
  parts.push(geo111Txt(350, 240, 'BC = √52', 10.5, c111.orange, 'start', '700'))
  parts.push(geo111Txt(228, 276, 'A', 11.5, c111.ink, 'end', '700'))
  parts.push(geo111Txt(384, 276, 'B', 11.5, c111.ink, 'start', '700'))
  parts.push(geo111Txt(228, 170, 'C', 11.5, c111.ink, 'end', '700'))
  parts.push(geo111Txt(384, 170, 'D', 11.5, c111.ink, 'start', '700'))
  parts.push(geo111Txt(306, 160, 'CD = 6 (summit)', 11, c111.ink, 'middle', '700'))
  parts.push(geo111Txt(306, 292, 'AB = 6 (base)', 11, c111.ink, 'middle', '700'))
  parts.push(geo111Txt(212, 200, 'AC = 4', 10.5, c111.teal, 'end', '700'))
  parts.push(geo111Txt(400, 200, 'BD = 4', 10.5, c111.orange, 'start', '700'))
  parts.push(geo111Txt(380, 328, '△ACD has sides 4, 6, √52 = 7.2111026 — and △BCD has the SAME three: congruent by SSS (I.8, no postulate)', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 344, '⟹ ∠ACD = ∠BDC: the summit angles are EQUAL always — 90.0000000° in the rectangle case (cos = 0)', 10.5, c111.amber, 'middle', '700'))
  return geo111Svg(760, 360, 'The SSS census: the Saccheri quadrilateral split into triangles ACD and BCD with the same three sides, forcing equal summit angles', 'The quadrilateral on base AB equals 6 with legs 4 shaded as two triangles: violet triangle ACD and amber triangle BCD, separated by the solid diagonals AD and BC, each labelled with the equal value √52. Red right angles mark the base vertices, amber arcs mark the two summit angles labelled 90.0000000 degrees, and notes below state that both triangles have sides 4, 6 and √52 about 7.2111026, so they are congruent by SSS with no postulate, forcing the summit angles to be equal always.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the equidistant census: three drops all 3      */
/* plus the contrast point Q at height 2.0833333 (u = 24 px)           */
/* ------------------------------------------------------------------ */
const geo111S3 = (): string => {
  const parts: string[] = []
  const yl = 270, ym = 198
  const xs = [204, 300, 396]
  parts.push(geo111Txt(380, 16, 'S3 — THE EQUIDISTANT CENSUS (d = 3, u = 24 px)', 13, c111.ink, 'middle', '700'))
  parts.push(geo111Line(80, yl, 680, yl, c111.ink, 2.8))
  parts.push(geo111Line(80, ym, 680, ym, c111.green, 2.8))
  parts.push(geo111Txt(88, 190, 'the equidistant set: the line y = 3', 11, c111.green, 'start', '700'))
  for (const x of xs) {
    parts.push(geo111Line(x, ym, x, yl, c111.teal, 1.8, '4 3'))
    parts.push(geo111RA(x, yl, 0, -1, 1, 0, 8, c111.red))
    parts.push(geo111Dot(x, ym, c111.green, 4.5))
    parts.push(geo111Txt(x + 7, (ym + yl) / 2 + 4, 'd = 3', 10.5, c111.teal, 'start', '700'))
  }
  parts.push(geo111Txt(xs[0] - 8, ym - 8, '(−4, 3)', 10.5, c111.green, 'end', '700'))
  parts.push(geo111Txt(xs[1], ym - 8, '(0, 3)', 10.5, c111.green, 'middle', '700'))
  parts.push(geo111Txt(xs[2] + 8, ym - 8, '(4, 3)', 10.5, c111.green, 'start', '700'))
  parts.push(geo111Txt(xs[0], yl + 16, '(−4, 0)', 10, c111.ink, 'middle'))
  parts.push(geo111Txt(xs[1], yl + 16, '(0, 0)', 10, c111.ink, 'middle'))
  parts.push(geo111Txt(xs[2], yl + 16, '(4, 0)', 10, c111.ink, 'middle'))
  parts.push(geo111Dot(444, 220, c111.orange, 5))
  parts.push(geo111Line(444, 220, 444, yl, c111.orange, 1.6, '4 3'))
  parts.push(geo111Txt(452, 216, 'Q = (6, 2.0833333) — fails the test', 10, c111.orange, 'start', '600'))
  parts.push(geo111Txt(380, 304, 'three drops, each exactly 3 (engine-checked); every point at distance 3', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 318, 'lies on the line y = 3 — the Euclidean guarantee', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 332, 'and Q shows the test is pointwise: at height 2.0833333 it is NOT in the set, and nothing off m ever is', 10.5, c111.teal, 'middle'))
  return geo111Svg(760, 338, 'The equidistant census: three perpendicular drops of exactly 3 units from the parallel line, and a contrast point failing the membership test', 'A horizontal ink line and the green parallel three units above it. Three teal dashed perpendiculars carry the labels d = 3 from the points with coordinates minus 4, 0 and 4 down to the feet at height 0, each with a red right angle. An orange point Q at height about 2.08 with its own dashed drop is labelled as failing the distance test. Notes below state all three drops equal 3 exactly and that in the Euclidean world every point at distance 3 lies on the green line.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the 13-14-15 census (u = 13): apex at 8.4      */
/* along the base and 11.2 high (Heron\u2019s exact 84), angles            */
/* 53.1301024 / 59.4897626 / 67.3801351, sum 180.0000000               */
/* ------------------------------------------------------------------ */
const geo111S4 = (): string => {
  const parts: string[] = []
  const A: [number, number] = [260, 280], B: [number, number] = [455, 280], C: [number, number] = [369.2, 134.4]
  parts.push(geo111Txt(380, 16, 'S4 — THE 13-14-15 CENSUS, TRUE TO SCALE (u = 13 px)', 13, c111.ink, 'middle', '700'))
  parts.push(geo111Poly([A, B, C], c111.panel, 0.6, c111.mid, 2.6))
  parts.push(geo111Line(C[0], C[1], C[0], 280, c111.faint, 1.6, '4 3'))
  parts.push(geo111Dot(A[0], A[1], c111.ink, 3.5), geo111Dot(B[0], B[1], c111.ink, 3.5), geo111Dot(C[0], C[1], c111.ink, 3.5))
  parts.push(geo111Txt(248, 284, 'A', 11.5, c111.ink, 'end', '700'))
  parts.push(geo111Txt(467, 284, 'B', 11.5, c111.ink, 'start', '700'))
  parts.push(geo111Txt(369, 126, 'C', 11.5, c111.ink, 'middle', '700'))
  parts.push(geo111Txt(292, 268, '53.1301024°', 10.5, c111.amber, 'start', '700'))
  parts.push(geo111Txt(423, 268, '59.4897626°', 10.5, c111.amber, 'end', '700'))
  parts.push(geo111Txt(369, 168, '67.3801351°', 10.5, c111.amber, 'middle', '700'))
  parts.push(geo111Txt(357, 298, 'c = 15 (195 px)', 10.5, c111.ink, 'middle', '700'))
  parts.push(geo111Txt(300, 202, 'b = 14', 10.5, c111.teal, 'end', '700'))
  parts.push(geo111Txt(428, 202, 'a = 13', 10.5, c111.orange, 'start', '700'))
  parts.push(geo111Txt(314, 294, '8.4', 10, c111.teal, 'middle'))
  parts.push(geo111Txt(377, 212, 'h = 11.2', 10, c111.teal, 'start', '700'))
  parts.push(geo111Txt(380, 324, 'cos A = 3/5 → 53.1301024° · cos B = 33/65 → 59.4897626° · cos C = 5/13 → 67.3801351°', 10.5, c111.ink, 'middle'))
  parts.push(geo111Txt(380, 340, 'sum = 180.0000000° (error < 1e-9) · Heron: √(21·8·7·6) = 84 exactly · height = 2·84/15 = 11.2', 10.5, c111.amber, 'middle', '700'))
  return geo111Svg(760, 356, 'The 13-14-15 triangle drawn true to scale with its law-of-cosines angles at the vertices and the Heron-certified apex position', 'A shaded scalene triangle with base 195 pixels and sides 182 and 169 pixels. The apex C leans left of centre, its dashed height dropping 11.2 units to the base at 8.4 units from A. Amber angle labels inside the vertices read 53.1301024, 59.4897626 and 67.3801351 degrees. Side labels name a equals 13, b equals 14, c equals 15, and census lines below give the cosines 3/5, 33/65 and 5/13, the sum 180.0000000 degrees within 1e-9, Heron\u2019s area exactly 84 and the height 11.2.', parts)
}

/* -- FIGURE BUILDERS LAND ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* GEOMETRY lesson 11.1                                                */
/* ------------------------------------------------------------------ */
export const lessonGeo111: Lesson = {
  id: 'geo-equivalent-forms-of-the-parallel-postulate',
  number: '11.1',
  title: 'Equivalent Forms of the Parallel Postulate',
  concepts: ['parallel postulate', 'Playfair\u2019s axiom', 'equivalence', 'angle-sum form', 'Saccheri quadrilateral', 'Lambert quadrilateral', 'equidistant line'],
  objectives: [
    'Read Euclid\u2019s fifth postulate slowly and in our own words: the transversal picture, the same-side interior angles, the less-than-two-right-angles condition, and the side discipline — witnessed on a true-to-scale drawing whose meeting point is computed, not guessed',
    'Define equivalence RELATIVE TO a base system: P implies Q and Q implies P with the first four postulates and the P5-free machinery doing the work — and walk the equivalence map of five forms (P5, Playfair, angle-sum, Saccheri-right, equidistant line)',
    'Derive Playfair\u2019s uniqueness direction honestly: the perpendicular escapes (interior sum exactly 180°) while every lean ψ < 90° fires the postulate (interior sum 90° + ψ < 180°), with the lean census FM = d·tanψ computed at ψ = 15°, 30°, 45°, 60°',
    'Verify the angle-sum form numerically on three pinned triangles — 3-4-5, 2-2-2 and 13-14-15 — each angle computed by the law of cosines, each sum landing on 180 within 1e-9',
    'Assemble the Saccheri quadrilateral census: the three hypotheses (right, obtuse, acute summit angles), the SSS symmetry census that forces the summit angles EQUAL without any postulate, and the computed 6-by-4 rectangle witness (diagonals √52, summit angles 90°)',
    'Trace the equidistant-line form both ways on the map, and mark where it fails: in the hyperbolic world the constant-distance set is the bowed hypercycle, not a line — named, flagged, and left for 11.3',
  ],
  prerequisites: ['geo-parallel-lines-and-the-fifth-postulate', 'geo-angle-sum-of-a-triangle-and-its-consequences', 'geo-axioms-theorems-and-the-shape-of-a-proof'],
  sources: ['geo-ch11-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening — the postulate that reads like a theorem            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The postulate that reads like a theorem' },
    {
      kind: 'para',
      text: 'Open the Elements at Book I and count. Four postulates, one breath each: draw a straight line between two points; extend a finite line; draw a circle of any centre and radius; all right angles are equal. Then the fifth — five clauses, a conditional, an inequality, and a verdict about what happens infinitely far away. In our own words: two straight lines are cut by a third line (the transversal); if the interior angles on ONE side of the transversal add up to LESS than two right angles — less than 180° — then the two lines, produced indefinitely, meet on THAT side. Every clause earns its keep: the transversal sets the stage, the same-side interior angles are the test quantity, the less-than is the trigger, and the side discipline ties the meeting to the side with the deficit. No other postulate in the Elements looks like this; no other postulate in the Elements needed two thousand years of apologia.',
    },
    {
      kind: 'para',
      text: 'Put the picture on the page and read it slowly. A transversal t crosses the first line at U and the second at L. On the right side of t, the interior angles are α at U and β at L; on the left side they are the supplements, 180° − α and 180° − β. The postulate fires exactly when α + β < 180°, and then it guarantees a meeting on the right — and it guarantees nothing about the left, where α + β > 180° and the lines simply drift apart. It is a one-sided trigger with a one-sided verdict. Figure B1 draws the trigger true to scale: the drawn lines lean 15° and 5° off the transversal, the interior angles on the right are 75° and 85°, the sum is 160° — a deficit of 20° against two right angles — and the lines really do meet, at a computed 422.0147 pixels right of the transversal in the drawing. The deficit drove the meeting; nothing was staged.',
    },
    {
      kind: 'figure',
      caption: 'The fifth postulate as a picture, drawn true to scale. The transversal t (teal) crosses the two lines at U and L; the interior angles on the right side are α = 75° and β = 85° (amber arcs), summing to 160° — less than two right angles — so the postulate guarantees the meeting on the right, and the drawn lines really meet at M, 422.0147 pixels right of t. On the left the supplements make 105° + 95° = 200° > 180°, the postulate is silent, and the lines diverge there. The drawn lean angles 15° and 5° fix every pixel; nothing in the figure is decorative.',
      svg: geo111B1(
        'The fifth postulate as a true-to-scale picture: two lines cut by a transversal, interior angles 75 and 85 degrees on the right, meeting at M',
        'A vertical teal transversal crosses two purple lines; the upper crossing U and lower crossing L carry amber interior-angle arcs of 75 degrees and 85 degrees on the right side and faint 105 and 95 degree supplements on the left; the two lines converge to a red meeting point M on the right at 422.0147 pixels from the transversal, with notes that the right side sums to 160 degrees, below two right angles, and the left side sums to 200 degrees where the postulate is silent.',
      ),
    },
    {
      kind: 'equation',
      latex: '\\alpha + \\beta < 180^{\\circ} \\;\\Longrightarrow\\; \\text{the two lines meet on that side, when produced indefinitely} \\tag{11.1}',
      note: 'Euclid\u2019s fifth postulate in the transversal register: α and β are the interior angles on ONE side of the transversal. The trigger is an inequality — at α + β = 180° exactly the postulate says nothing (and Book I, Proposition 28 already proves the lines parallel there). The whole drama lives in the deficit 180° − (α + β).',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The two-thousand-year suspicion',
      text: 'The readers of the Elements noticed at once that the fifth postulate reads like a theorem — a claim one might PROVE from the other four. Proclus (5th century, commenting on Book I) complains that it should be struck from the postulates altogether; medieval and Renaissance editors tried to soften it; Saccheri (1733) and Lambert (1766, published 1786) attacked it with the full machinery of congruence; and the nineteenth century finally learned the truth: the postulate cannot be proved from its four siblings, and the failure of every attempted proof was the discovery of the non-Euclidean geometries. The suspicion was reasonable, honorable — and productive. It just took two thousand years to learn what the suspicion was worth. This chapter walks the hall outside that door; 11.3 opens it.',
    },
    {
      kind: 'para',
      text: 'Why does it read like a theorem? Three honest reasons. First, it is a conditional with a conclusion — theorems are conditionals; postulates are licenses, and the other four are pure licenses (draw, extend, describe, equate). Second, its neighbours ARE proved: Book I proves parallel existence without it (Propositions 27 and 28 — equal alternate angles make two lines parallel, and so on), and only reaches for the postulate at Proposition 29, the first intersection-flavored claim. Euclid himself treated it like radioactive material: twenty-eight propositions before the first use. Third, the first four postulates are local and finite — draw a segment, extend it, swing an arc, compare right angles — while the fifth speaks of production INDEFINITELY and a meeting that may happen arbitrarily far out. It is the one global postulate in a local rulebook; no wonder it felt like it should follow.',
    },
    {
      kind: 'para',
      text: 'Keep the deficit in view: 180° − (α + β) — the amount by which the interior angles fall short of two right angles. At deficit zero the postulate is silent and the lines are parallel by I.28. At any positive deficit the postulate fires and the meeting is guaranteed — but notice what the postulate does NOT say: it does not say where the meeting happens, how far away, or what the meeting angle is. It is an existence claim with a side sign. Geometry will spend the next two lessons upgrading it — Playfair\u2019s form upgrades the parallel side, the angle-sum form upgrades the triangle side — and the upgrades are the subject of this lesson. But the upgrades are not derivations of the postulate; they are translatio­ns of it, proved equivalent relative to the rest of the rulebook. That word — equivalent — is the next section\u2019s business.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the equivalence idea — relative to what?                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Equivalence: relative to what?' },
    {
      kind: 'para',
      text: 'The roster of statements that turned out to do the fifth postulate\u2019s job is astonishingly long. Through a point not on a line there is EXACTLY ONE parallel (Playfair). Every triangle\u2019s angles sum to two right angles. There exists a rectangle. Two lines parallel to the same line are parallel to each other. The points at a fixed distance from a line form a line. Pythagoras\u2019s theorem. Some of these do not even mention parallelism — which is exactly why they cannot be dismissed as restatements. The right question is not whether the roster is long but what the membership claim MEANS: what does it take for two such different-sounding sentences to count as the same postulate in different clothes?',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Equivalence, relative to a base system',
      text: 'Statements P and Q are equivalent RELATIVE TO a base system B when B together with P proves Q, AND B together with Q proves P. Neither sentence is more obvious, more true, or more sacred than the other; the base system does the hauling in both directions. For this lesson the base system B is the first four postulates, the common notions, and every bit of Book I machinery that never touches the fifth postulate — the congruence criteria, the exterior-angle inequality, the constructions of Propositions 1 through 28, the uniqueness of the perpendicular. A form equivalent to P5 relative to this base can be SWAPPED for P5 with no change in what the geometry can prove: every theorem downstream survives the swap untouched. Equivalence is not sameness of wording; it is sameness of consequence.',
    },
    {
      kind: 'para',
      text: 'Two directions, both required. The arrow P → Q says: assuming P, the base proves Q. The arrow Q → P says: assuming Q, the base proves P. Drop either arrow and the swap fails — a one-way street is not equivalence, it is implication, and the two are different currencies. The power move is chaining: if the base proves P5 → Playfair, Playfair → angle-sum, and angle-sum → P5, then ALL of the five statements on the chain are mutually equivalent, because each link is proved once and serves every pair that travels through it. That is why this lesson walks a MAP rather than a list: the map\u2019s edges are the hard-won implications, and every pair of forms connects through them. Figure B3 lays the map out — five forms around one hub — and the rest of the lesson walks its edges.',
    },
    {
      kind: 'figure',
      caption: 'The equivalence map: five forms of the parallel postulate around one hub. Each double arrow (⇔) is an implication proved in BOTH directions, with the hub — the other four postulates and the P5-free machinery of Book I — doing the work on both sides. Swap any box for P5 as the fifth postulate and the provable theorems of the geometry do not change: equivalence is sameness of consequence, not sameness of wording. The numbered forms are walked in the sections that follow; the map, not the full proofs of every edge, is this lesson\u2019s spine.',
      svg: geo111B3(
        'The equivalence map: five forms of the parallel postulate (Euclid\u2019s fifth, Playfair\u2019s axiom, the angle-sum form, Saccheri\u2019s form, the equidistant-line form) connected by double arrows through a central hub of postulate-free machinery',
        'Five labelled boxes around a central amber ellipse: Euclid\u2019s fifth postulate (interior angles less than two right angles, so the lines meet), Playfair\u2019s axiom (exactly one parallel through a point not on a line), the angle-sum form (every triangle\u2019s angles sum to 180 degrees), Saccheri\u2019s form (right summit angles on every Saccheri quadrilateral), and the equidistant-line form (the points at fixed distance from a line form a line). Teal double-headed arrows run from each box to the hub ellipse, each marked with the two-way arrow symbol, and the hub is labelled as containing only the other four postulates, the common notions and the absolute machinery — congruence, the exterior angle, uniqueness.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'We walk the MAP, not every step',
      text: 'Honest flag, on the record: full proofs of every implication edge belong to advanced treatments — Greenberg\u2019s Euclidean and Non-Euclidean Geometries runs the whole chain with complete rigor across its neutral-geometry chapters, and Hilbert\u2019s Foundations (1899) rebuilds the base system that makes the edges exact. This lesson does NOT wave at the proofs; it does something more useful at this altitude. It proves the two most instructive edges honestly — P5 to Playfair\u2019s uniqueness (Section 3, where the deficit does visible work) and the Saccheri symmetry census (Section 5, where SSS congruence forces the summit angles equal with no postulate at all) — and for the remaining edges it says precisely what is claimed, why it is credible, and where the full argument lives. Every number in every figure is computed by code before it is drawn. Nothing is faked; the unproved is NAMED as unproved.',
    },
    {
      kind: 'para',
      text: 'The swap experiment makes equivalence tangible. Trade P5 out of the rulebook and Playfair in: every theorem the old book proved by quoting the postulate — the transversal relations at I.29, the angle sum at I.32, the Pythagorean theorem further downstream — is re-proved in the new book by quoting the axiom and walking the map\u2019s edges. Nothing provable is lost and nothing unprovable is smuggled in; the theorem stock survives the swap untouched. But honesty cuts one level deeper: the swap says nothing about CONSISTENCY. Whether the swapped rulebook is contradiction-free is a question about the whole system, not about the theorem stock, and it is exactly the question Saccheri\u2019s reductio raised and 11.3\u2019s models answer. Equivalence is sameness of consequence; consistency is a different currency again. This lesson trades in the first; the door of 11.3 opens on the second.',
    },
    {
      kind: 'para',
      text: 'Reading the map also means knowing what is NOT on it. Statements strictly weaker than P5 — for instance, bare parallel EXISTENCE through an external point, with no uniqueness — do not earn a box: existence alone follows from Book I\u2019s Proposition 27-28 machinery without any postulate, so it cannot be equivalent to P5 (it is already proved). Statements strictly stronger would over-determine the geometry. And the map has a far edge: cross it — deny P5 while keeping the hub — and the boxes stop being true. In that world a triangle\u2019s angles sum to LESS than 180°, the Saccheri summit angles go acute, the constant-distance set bows away from its line, and Playfair\u2019s EXACTLY ONE becomes INFINITELY MANY. That far edge is 11.3\u2019s territory; this lesson walks up to it, reads the signs, and plants the honest flags. One form on the map deserves its own slow walk first, because it is the one your exam will quote: Playfair\u2019s.',
    },

    /* -------------------------------------------------------------- */
    /* 3. Playfair's form — exactly one parallel                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Playfair\u2019s form: exactly one parallel' },
    {
      kind: 'para',
      text: 'State the form that carries a Scottish mathematician\u2019s name: in a plane, given a line ℓ and a point P not on it, EXACTLY ONE line through P is parallel to ℓ. Two clauses, both load-bearing. The clause AT LEAST ONE is Book I\u2019s own — Propositions 27 and 28 manufacture a parallel through P from equal alternate angles without touching the fifth postulate. The clause AT MOST ONE is the fifth postulate in a cleaner coat. The phrasing has a long pedigree: Proclus states it in his fifth-century commentary on Proposition I.31; William Ludlam compressed it in 1785 (two straight lines meeting at a point cannot both be parallel to a third); John Playfair adopted it for his 1795 textbook Elements of Geometry, and the later tradition folded it to the through-a-point form every modern syllabus quotes. The axiom is older than its name — and the name is what the exam knows.',
    },
    {
      kind: 'para',
      text: 'Why the form earns its fame: it converts the postulate\u2019s inequality into a COUNT. Euclid\u2019s wording talks of angles and deficits; Playfair\u2019s talks of how many lines escape. The bridge between the two is the transversal machine of Section 1, run at its cleanest setting — the perpendicular transversal PF — where the interior angles are 90° at F and whatever the candidate line makes at P. The machine\u2019s output is brutally simple: escape needs the interior sum to avoid falling below 180°, and only the perpendicular candidate manages it. The derivation below walks the machine; the census table after it pins every lean angle\u2019s fate.',
    },
    {
      kind: 'derivation',
      title: 'From the fifth postulate to Playfair\u2019s uniqueness',
      statement: 'Claim (one direction of the map): P5 together with the base system implies Playfair\u2019s axiom — through a point P not on a line ℓ there is EXACTLY ONE parallel to ℓ.',
      steps: [
        {
          label: 'Existence — banked before the postulate',
          formula: 'PF \\perp \\ell \\ (\\text{I.12}), \\quad m \\perp PF \\text{ at } P, \\quad 90^{\\circ} + 90^{\\circ} = 180^{\\circ}',
          explanation: 'Drop the perpendicular from P to ℓ: Proposition I.12 needs no fifth postulate. Raise the perpendicular m to PF at P. On each side the interior angles sum to 90° + 90° = 180° exactly — no deficit, no trigger. Equal alternate angles make m parallel to ℓ by I.27–28. Existence is ours for free.',
        },
        {
          label: 'Any rival must lean',
          formula: 'n \\neq m \\text{ through } P \\Rightarrow \\text{lean } \\psi,\\ 0^{\\circ} < \\psi < 90^{\\circ}',
          explanation: 'Let n be any other line through P. The perpendicular to PF at P is unique — the angles on one side of PF at a point sum to exactly two right angles, absolute machinery again — so n cannot also stand perpendicular; it leans off the vertical by some angle ψ strictly between 0° and 90°, toward ℓ on one side.',
        },
        {
          label: 'The deficit fires the postulate',
          formula: '90^{\\circ} + \\psi < 180^{\\circ}, \\quad \\text{deficit} = 90^{\\circ} - \\psi > 0',
          explanation: 'The interior angles on that side are ψ at P and 90° at F. Their sum falls short of two right angles by exactly the lean. Equation (11.1) fires: produced indefinitely, n meets ℓ on that side. The bigger the lean, the sooner the meeting — Figure B2 prices three of them.',
        },
        {
          label: 'Verdict',
          formula: '\\text{EXACTLY ONE parallel} = m',
          explanation: 'Every line through P other than m meets ℓ; only the perpendicular m escapes. Existence came from I.12 and I.27–28; the fifth postulate\u2019s only job was the kill. Uniqueness is the postulate at work — and that is precisely why the uniqueness clause is equivalent to it.',
        },
      ],
      result: 'P5 ⟹ Playfair: through P not on ℓ there is exactly one parallel — the perpendicular to PF at P. The reverse edge (Playfair ⟹ P5) runs the same machine backwards — a transversal with interior sum below 180° forces the would-be parallel to lean, and the uniqueness clause forces the meeting — and is proved in full in the advanced treatments; here it is walked on the map, not re-proved.',
    },
    {
      kind: 'figure',
      caption: 'Playfair at the machine, true to scale with d = PF = 3 units (u = 60 px). The green line m is the ONE parallel: its interior sums are 90° + 90° = 180°, the postulate stays silent, and it never meets ℓ. Three dashed rivals lean ψ = 30°, 45° and 60° off the vertical; each fires the postulate (interior sums 120°, 135°, 150°) and each really meets ℓ — at computed distances FM = 3·tanψ = 1.7320508, 3.0000000 and 5.1961524 units, exactly where the orange dots sit. The right angles at P and F are marked; the lean arcs at P are true to the drawn angles.',
      svg: geo111B2(
        'Playfair\u2019s axiom at the machine: the point P, the transversal PF of 3 units, the single green parallel, and three dashed leaning rivals meeting the line at computed distances',
        'A horizontal line with a point P three units above it and a teal perpendicular down to the foot F. A green horizontal line through P is the one parallel, with right-angle marks at P and F. Three dashed orange lines lean 30, 45 and 60 degrees off the vertical and meet the line at distances 1.7320508, 3.0000000 and 5.1961524 units from F, each meeting point dotted and labelled; amber arcs mark the lean angles at P, and notes state that every lean below 90 degrees fires the postulate while only the perpendicular escapes.',
      ),
    },
    {
      kind: 'table',
      caption: 'The lean census at d = 3: every candidate line through P, priced. The interior sum is 90° + ψ by the machine; the deficit is what Equation (11.1) eats; FM = d·tanψ is where the meeting lands (engine-computed, and drawn in Figure B2). The last row is Playfair\u2019s whole content: the escape ψ = 90° happens once.',
      head: ['lean ψ from the vertical', 'interior sum 90° + ψ', 'deficit 90° − ψ', 'FM = 3·tanψ', 'what the postulate says'],
      rows: [
        ['0° (the transversal itself)', '90.0000000°', '90.0000000°', '0 — meets at F at once', 'fires: n IS the transversal'],
        ['15°', '105.0000000°', '75.0000000°', '0.8038476', 'fires: meets on that side'],
        ['30°', '120.0000000°', '60.0000000°', '1.7320508', 'fires: meets on that side'],
        ['45°', '135.0000000°', '45.0000000°', '3.0000000', 'fires: meets on that side'],
        ['60°', '150.0000000°', '30.0000000°', '5.1961524', 'fires: meets on that side'],
        ['90° (the perpendicular)', '180.0000000°', '0.0000000°', '— never lands', 'SILENT: the ONE parallel'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the census column by column and Playfair stops being an axiom and becomes an observation. The interior sum climbs with the lean; the deficit falls; the meeting distance FM = 3·tanψ runs 0.8038476, 1.7320508, 3.0000000, 5.1961524 — heading for infinity exactly as ψ heads for 90°. The escape is not one option among many; it is the SINGLE boundary case where the deficit dies. That is the honest content of AT MOST ONE: infinity is reachable exactly once. And notice what the machine did NOT need — it never measured how far the meeting is, because the postulate itself never says. The FM column is Euclidean arithmetic (tangent ratios live in the Euclidean world); the postulate\u2019s own contribution is the binary verdict in the last column, and the census just makes its one-sidedness visible.',
    },
    {
      kind: 'para',
      text: 'The census is the special case of a wider engine, and the wider engine deserves one worked visit — because the fifth postulate\u2019s trigger prices ANY pair of leans, not just the perpendicular\u2019s. Take Figure B1\u2019s own drawing: the crossings U and L sit 150 pixels apart on the transversal, the upper line leans 15° off its perpendicular, the lower leans 5°. The interior angles are 75° and 85°, sum 160°, deficit 20° — and the meeting machine prices the address: s = 150/(tan15° + tan5°) = 150/0.3554379 = 422.0147 pixels right of the transversal, the meeting point landing at (642.0, 263.1) in the drawing\u2019s own coordinates. The lower crossing verifies the address independently — 300 − 422.0147·tan5° returns 263.1 too — two routes, one meeting: the figure is computed, not staged. Run the same engine on a symmetric witness, crossings 100 apart with both lines leaning 10°: the interior sums are 80° + 80° = 160° and the machine returns s = 100/(2·tan10°) = 283.5640910 — symmetric leans, symmetric meeting, the same deficit arithmetic. And on an asymmetric pair, crossings 2 units apart with leans 30° and 15°: interior angles 60° and 75° (sum 135°, deficit 45°), meeting at s = 2/(tan30° + tan15°) = 2.3660254. One engine, three witnesses, every meeting an output of the deficit. The machine even reads backwards: a meeting price FM = 3.0000000 at d = 3 returns the lean ψ = 45°, and FM = 5.1961524 returns ψ = 60° — the census run in reverse, the lean recovered from the price. That reversibility is worth a sentence in any exam answer: the machine is a genuine function, one-to-one on leans below 90°, and its inverse is as honest as the machine itself.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The perpendicular escapes; the lean meets',
      text: 'Pin the slogan to the wall: through P, drop the perpendicular PF to ℓ and raise the perpendicular m to PF at P — m is parallel (interior sums exactly 180°, no deficit, nothing fires). Every other line through P leans by some ψ with 0° < ψ < 90°, hands the machine the interior sum 90° + ψ < 180°, and meets ℓ. Existence without the postulate; uniqueness BY the postulate; Playfair\u2019s EXACTLY ONE is the union of the two. In exam language: the parallel through an external point is the unique perpendicular to the perpendicular — a characterization worth memorizing, because it converts every how-many-parallels question into an angle-machine question.',
    },
    {
      kind: 'equation',
      latex: '\\text{P5} \\;\\Leftrightarrow\\; \\text{Playfair} \\;\\Leftrightarrow\\; \\text{angle-sum} \\;\\Leftrightarrow\\; \\text{Saccheri-right} \\;\\Leftrightarrow\\; \\text{equidistant line} \\tag{11.2}',
      note: 'The equivalence chain (Equation (11.2)), read RELATIVE TO the hub of Figure B3: the other four postulates plus the absolute machinery. Each ⇔ is a two-way edge — proved once here (P5 ⟹ Playfair), sketched or delegated for the rest — and every edge serves all ten pairs at once. Swap any form for P5 as the fifth postulate and the provable theorems of geometry do not change.',
    },
    {
      kind: 'para',
      text: 'One more honesty pass on this edge, because it is the lesson\u2019s model edge. The forward direction is fully ours (the derivation above). The backward direction — Playfair alone, with the hub, forces Equation (11.1) — runs roughly like this: hand the machine a transversal with α + β < 180° on one side; through the point where the transversal meets the first line, the alternate-angle parallel exists (I.27–28, hub-only); the angle condition forces the second line to lean away from that parallel\u2019s direction; and now TWO distinct lines through different points both claim to be the unique parallel of each other\u2019s world — the uniqueness clause converts the lean into a meeting. Every step is hub-flavored; none is longer than a paragraph; and the assembled chain is exactly the kind of argument the advanced treatment does with full ε-discipline. We certify the MAP; the full proofs live in Greenberg\u2019s neutral-geometry chapters. That is what walking the map means, and it is enough to answer every exam question this lesson\u2019s register asks.',
    },

    {
      kind: 'para',
      text: 'The ladder deserves to be climbed rung by rung, because the boundary is the whole point. Push the lean past the census\u2019s four rows and the meeting distances stop being domestic. ψ = 75°: interior sum 165.0000000°, deficit 15.0000000°, meeting at FM = 3·tan75° = 11.1961524 — tan75° is 3.7320508, nearly four units out for every unit of height. ψ = 89°: interior sum 179.0000000°, deficit 1.0000000°, FM = 3·tan89° = 171.8698849 — the meeting a hundred and seventy units away, the deficit a single degree. ψ = 89.9°: FM = 1718.8716401. The full ladder 0.8038476 < 1.7320508 < 3.0000000 < 5.1961524 < 11.1961524 < 171.8698849 < 1718.8716401 is strictly increasing: every lean below 90° fires, and the later the meeting, the nearer the candidate stands to the perpendicular. Then the boundary itself. ψ = 90° makes the interior sum 180.0000000° exactly and the deficit 0.0000000° — the postulate is silent for the first time in the whole census, and the meeting distance has run off to infinity. The escape happens ONCE. That singularity is Playfair\u2019s uniqueness in machine language: infinity is reachable exactly once, through exactly one line, and every other line through P — every lean however slight — meets ℓ. When the exam asks WHY at most one parallel exists, this is the paragraph to reproduce: the deficit 90° − ψ is strictly positive at every ψ below 90°, zero at exactly one angle, and the postulate fires precisely when the deficit is positive.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the angle-sum form — 180° pinned three ways                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The angle-sum form: 180° pinned three ways' },
    {
      kind: 'para',
      text: 'The next box on the map is the one every syllable of school geometry leans on: a triangle\u2019s angles sum to two right angles — 180°. As an EQUIVALENCE claim it has two directions, and they have different histories. The forward direction (P5 ⟹ angle-sum) is Euclid\u2019s own: the postulate delivers the angle relations on a transversal at Proposition I.29, and the exterior-angle construction of I.32 converts them into the sum — which is why the proposition sits at I.32, after the postulate\u2019s first use at I.29, and why twenty-eight propositions of Book I live without it. The backward direction (angle-sum ⟹ P5) runs through Saccheri: if EVERY triangle sums to 180°, the summit angles of a Saccheri quadrilateral are forced right — each one is shared with triangles whose sums the hypothesis controls — so rectangles exist, and Section 5\u2019s census hands back Playfair, hence P5. The full chain is the advanced treatment\u2019s; the edge on the map is real, and both of its ends are visible from here.',
    },
    {
      kind: 'para',
      text: 'What makes this form special on the roster is that it is CHECKABLE BY ARITHMETIC. An angle-sum claim, in the Euclidean world, can be put to the numbers: the law of cosines prices every angle of a triangle from its sides alone — cos A = (b² + c² − a²)/(2bc) — and code can add the three angles and compare against 180 to nine decimal places. No diagram trust, no hidden parallel-line assumption in the drawing: sides in, angles out, sum tested. We pin three witnesses — the 3-4-5 right triangle, the 2-2-2 equilateral, and the 13-14-15 scalene — chosen so that the census covers a right triangle, a maximally symmetric one, and a scalene with no special structure at all. If the form were an accident of nice triangles, the scalene would betray it; it does not.',
    },
    {
      kind: 'derivation',
      title: 'The 13-14-15 census by the law of cosines',
      statement: 'Claim: the triangle with sides 13, 14 and 15 has angles summing to 180.0000000° — engine-verified to within 1e-9, with Heron\u2019s formula certifying the drawn figure\u2019s pixels.',
      steps: [
        {
          label: 'Angle at A (opposite 13)',
          formula: '\\cos A = \\tfrac{14^{2} + 15^{2} - 13^{2}}{2 \\cdot 14 \\cdot 15} = \\tfrac{252}{420} = 0.6 \\Rightarrow A = 53.1301024^{\\circ}',
          explanation: 'The law of cosines with a = 13, b = 14, c = 15. The cosine 0.6 is exact — the fraction 252/420 reduces to 3/5 — and arccos(0.6) is the familiar 53.1301024°, the same angle the 3-4-5 triangle shows opposite its side 4.',
        },
        {
          label: 'Angle at B (opposite 14)',
          formula: '\\cos B = \\tfrac{13^{2} + 15^{2} - 14^{2}}{2 \\cdot 13 \\cdot 15} = \\tfrac{198}{390} = \\tfrac{33}{65} = 0.5076923 \\Rightarrow B = 59.4897626^{\\circ}',
          explanation: 'The second application. The cosine 33/65 = 0.5076923 is exact; the engine\u2019s arccos lands on 59.4897626°. No special structure — this is the scalene\u2019s own angle, priced from the sides alone.',
        },
        {
          label: 'Angle at C (opposite 15)',
          formula: '\\cos C = \\tfrac{13^{2} + 14^{2} - 15^{2}}{2 \\cdot 13 \\cdot 14} = \\tfrac{140}{364} = \\tfrac{5}{13} = 0.3846154 \\Rightarrow C = 67.3801351^{\\circ}',
          explanation: 'The largest side faces the largest angle, as it must: cosine 5/13 = 0.3846154, arccos 67.3801351° — and 67.3801351 is exactly 90° − 22.6198649, the complement of the 5-12-13 half angle this book met in the solids chapter. The census whispers old friends.',
        },
        {
          label: 'The sum, engine-pinned',
          formula: '53.1301024^{\\circ} + 59.4897626^{\\circ} + 67.3801351^{\\circ} = 180.0000000^{\\circ}',
          explanation: 'The engine adds the three angles in full floating precision: the sum is 180 to within 1e-9 — the computed error is smaller than 1e-13, and the seven-decimal displays round independently. The displayed decimals sum to 180.0000001 by their own rounding; the true sum is the engine\u2019s, and the engine\u2019s is 180.',
        },
        {
          label: 'Heron certifies the drawing',
          formula: 's = 21,\\ \\text{area} = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = \\sqrt{7056} = 84,\\ \\text{height} = \\tfrac{2 \\cdot 84}{15} = 11.2',
          explanation: 'Heron\u2019s formula gives area exactly 84 — so the height on the 15-side is exactly 11.2, and the apex in the drawn figure sits at 8.4 units along the base and 11.2 up: the pixels ARE the theorem\u2019s arithmetic. Every drawn value below is this paragraph\u2019s, scaled at 8 px per unit.',
        },
      ],
      result: 'The 13-14-15 triangle\u2019s angles are 53.1301024°, 59.4897626° and 67.3801351°; their sum is 180.0000000° to the engine\u2019s 1e-9 gate. Together with the 3-4-5 and 2-2-2 rows, the angle-sum form is pinned on a right, a maximally symmetric, and a fully scalene witness.',
    },
    {
      kind: 'figure',
      caption: 'The angle-sum census, all three witnesses true to scale. Left: the 3-4-5 right triangle at 13 px per unit — sides 39, 52, 65 pixels, the red right angle at A, angles 36.8698976° + 53.1301024° + 90.0000000°. Middle: the 2-2-2 equilateral at 30 px per unit — every angle 60.0000000°, cosine 0.5 at every vertex, Heron area √3 ≈ 1.7320508. Right: the 13-14-15 scalene at 8 px per unit — apex at exactly 8.4 units along the base and 11.2 high (Heron\u2019s exact 84 at work), angles 53.1301024° + 59.4897626° + 67.3801351°. Every sum lands on 180 within 1e-9 by the engine.',
      svg: geo111B4(
        'Three witness triangles drawn true to scale — the 3-4-5 right triangle, the 2-2-2 equilateral and the 13-14-15 scalene — with their law-of-cosines angles and 180-degree sums listed',
        'Three panels separated by faint rules. The first panel holds a shaded right triangle with sides 39, 52 and 65 pixels and a red right-angle mark at A. The second holds an equilateral triangle of side 60 pixels. The third holds a scalene triangle with sides 104, 112 and 120 pixels, its apex leaning left of centre. Under each triangle its three computed angles are listed with the cosines used, and an amber line states the sum 180.0000000 degrees, the third panel noting the engine error is below 1e-9.',
      ),
    },
    {
      kind: 'table',
      caption: 'The triangle census table: three witnesses, every angle computed by the law of cosines from the sides alone, every sum engine-pinned at 180 within 1e-9. The Heron column certifies the drawn figures\u2019 pixel coordinates. The 2-2-2 row\u2019s area is √3 ≈ 1.7320508; the 3-4-5 row\u2019s is exactly 6; the 13-14-15 row\u2019s is exactly 84.',
      head: ['triangle', 'sides', 'angles (7 d.p.)', 'sum', 'Heron area'],
      rows: [
        ['3-4-5 (right)', '3, 4, 5', '36.8698976° / 53.1301024° / 90.0000000°', '180.0000000°', 'exactly 6'],
        ['2-2-2 (equilateral)', '2, 2, 2', '60.0000000° / 60.0000000° / 60.0000000°', '180.0000000°', '√3 ≈ 1.7320508'],
        ['13-14-15 (scalene)', '13, 14, 15', '53.1301024° / 59.4897626° / 67.3801351°', '180.0000000°', 'exactly 84'],
      ],
    },
    {
      kind: 'para',
      text: 'Two honesty notes before the census is praised too loudly. First: the numerics VERIFY, they do not PROVE. Three computed sums — however scalene the third witness — cannot establish a statement about EVERY triangle; that generality is what the map edge buys, and the map edge rides the postulate. What the computation buys is freedom from a subtler worry: that the angle-sum form is true only of triangles drawn in convenient positions. The 13-14-15 has no symmetry to lean on, no right angle to organize it, no Pythagorean relation among its sides beyond Heron\u2019s bookkeeping — and its sum is still 180 to the gate. Second: the census gems are real but they are arithmetic, not magic. cos A = 3/5 appearing in BOTH the 3-4-5 and the 13-14-15 means those two triangles share an angle (53.1301024°); cos C = 5/13 in the 13-14-15 means its angle at C is the complement of the 5-12-13 cone\u2019s half angle. The plane\u2019s angle stock is more interconnected than the syllabus admits — and the equivalence map is the deepest of those interconnections.',
    },
    {
      kind: 'para',
      text: 'The census extends past its three headline witnesses, and the extensions are cheap — the same law of cosines, new triples. The 5-12-13 triangle prices at 22.6198649° + 67.3801351° + 90.0000000°: the largest angle is right, and the middle angle 67.3801351° is EXACTLY the 13-14-15\u2019s angle at C — one angle shared across two supposedly unrelated triangles, the plane\u2019s angle stock showing through. The 8-15-17 prices at 28.0724869° + 61.9275131° + 90.0000000° — another right triangle, its two acute angles summing to 90° as complements must, each complement chain closing at 180.0000000°. And a witness with nothing special anywhere: 4-5-6 gives 41.4096221° + 55.7711337° + 82.8192442° — no zero cosines, no repeated fractions, no right angle — and the sum is still 180.0000000° to the engine\u2019s gate, with Heron certifying the area at √98.4375 = 9.9215674. One more honesty check while the law is in hand: 13² + 14² = 365, which is not 15² = 225 — the 13-14-15 is NOT a right triangle in disguise, so its 67.3801351° is a genuine scalene angle, not a 90° wearing a costume. And the rounding discipline once more, because exams mark it: the three displayed decimals 53.1301024 + 59.4897626 + 67.3801351 add to 180.0000001, while the engine\u2019s full-precision sum sits within 1e-9 of 180 — the extra 0.0000001 belongs to the DISPLAY, not to the plane. Report the engine\u2019s verdict; footnote the display\u2019s. Both numbers are honest; only one is the theorem.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Legendre\u2019s theorems — the French census',
      text: 'Adrien-Marie Legendre (1752\u20131833) attacked the postulate across successive editions of his \u00c9l\u00e9ments de g\u00e9om\u00e9trie (first published 1794) — the textbook that carried Euclid\u2019s material to a century of French students — and every attempt leaked some \u201cobvious\u201d equivalent back in, the same species of circularity Proclus had catalogued in ancient commentators. What survived the attempts is a pair of theorems proved WITHOUT the postulate, now called the Saccheri\u2013Legendre theorems (Saccheri\u2019s 1733 book contained the first; Legendre\u2019s rediscovery made them famous as Legendre\u2019s). First: the angle sum of EVERY triangle is at most 180° — the sum can never exceed two right angles, whatever the world. Second: if even ONE triangle sums to exactly 180°, then every triangle does — and with it the fifth postulate is forced, by the census\u2019s own machinery. John Wallis had earlier tried to derive the postulate from similarity — shapes that scale — which merely assumed an equivalent in turn. Legendre\u2019s pair explains this lesson\u2019s census shape: the 180.0000000° sums of our three witnesses are not three separate accidents; the first theorem caps every triangle, and the second makes one landing at exactly 180° collapse the whole plane into the Euclidean world.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the Saccheri quadrilateral — the three hypotheses            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Saccheri quadrilateral: the three hypotheses' },
    {
      kind: 'para',
      text: 'The machine Saccheri built in 1733 is the lesson\u2019s most elegant instrument, and its construction is two moves: take a base AB; at A and B raise two EQUAL perpendiculars AC and BD; join the tops C and D — the summit CD. By construction the base angles at A and B are right. Nothing else is assumed: no parallel statement, no angle-sum claim, nothing from the fifth postulate. The summit angles at C and D are the free question — and Saccheri\u2019s opening theorem (proved below by SSS, with no postulate anywhere) is that they are EQUAL to each other, always. So the entire parallel-postulate question collapses into a single number: what are the summit angles? Three mutually exclusive answers — right, obtuse, acute — the three hypotheses. Name them H I, H II, H III and the geometry of the plane becomes a census.',
    },
    {
      kind: 'derivation',
      title: 'The summit-angle census by SSS — with the 6-by-4 witness',
      statement: 'Claim: in every Saccheri quadrilateral the summit angles are equal — provable with no postulate; and in the rectangle case (base 6, legs 4) they are exactly 90.0000000°, engine-computed.',
      steps: [
        {
          label: 'Build the witness',
          formula: 'AB = 6, \\quad AC = BD = 4, \\quad \\angle A = \\angle B = 90^{\\circ}',
          explanation: 'The rectangle case, drawn true to scale at 22 px per unit in Figure B5: base 132 pixels, legs 88 pixels. The red right angles at A and B are given by construction; nothing about C and D is assumed beyond AC = BD.',
        },
        {
          label: 'Compute the diagonals',
          formula: 'AD = \\sqrt{6^{2} + 4^{2}} = \\sqrt{52} = 7.2111026 = BC',
          explanation: 'Pythagoras on triangle ABD (legs 6 and 4) and on triangle ABC (legs 4 and 6) — the same two legs in the same two roles, so the diagonals are equal by the computation itself: √52 ≈ 7.2111026, engine-checked to seven decimals.',
        },
        {
          label: 'SSS closes the symmetry',
          formula: '\\triangle ACD: \\ 4,\\ 6,\\ \\sqrt{52} \\quad = \\quad \\triangle BCD: \\ 4,\\ 6,\\ \\sqrt{52}',
          explanation: 'Triangle ACD has sides AC = 4, CD = 6, AD = √52; triangle BCD has sides BD = 4, CD = 6, BC = √52. The same three sides: congruent by SSS — Proposition I.8, absolute machinery, no fifth postulate anywhere in it.',
        },
        {
          label: 'The census collapses to one number',
          formula: '\\angle ACD = \\angle BDC \\quad \\text{(summit angles EQUAL, always)}',
          explanation: 'Congruence maps the summit angle at C onto the summit angle at D. This holds in EVERY Saccheri quadrilateral, whatever the world: the summit angles cannot disagree. The only question left is what the shared value is — right, obtuse, or acute. That trichotomy IS the parallel postulate question.',
        },
        {
          label: 'The rectangle case finishes H I',
          formula: '\\cos \\angle ACD = \\tfrac{AC^{2} + CD^{2} - AD^{2}}{2 \\cdot AC \\cdot CD} = \\tfrac{16 + 36 - 52}{48} = 0 \\Rightarrow \\angle ACD = 90.0000000^{\\circ}',
          explanation: 'In the Euclidean world the summit is parallel to the base and equals it: CD = 6, and the law of cosines gives cosine exactly 0 — summit angles 90.0000000° at both C and D. The engine pins it; Figure B5 marks it; and the census question becomes: could the summit angles be anything ELSE? Saccheri spent a book on that question.',
        },
      ],
      result: 'Summit angles equal always (SSS, no postulate); right (90.0000000°, cosine 0) in the rectangle case with base 6 and legs 4, diagonals √52 = 7.2111026. The three hypotheses — right, obtuse, acute — are now the whole census of the plane\u2019s parallel behavior.',
    },
    {
      kind: 'figure',
      caption: 'The Saccheri quadrilateral in the rectangle case, true to scale at 22 px per unit: base AB = 6, equal legs AC = BD = 4 with red right angles at A and B (given by construction), summit CD. The dashed diagonals AD and BC both measure √52 = 7.2111026 — equal by Pythagoras, engine-checked — and the amber summit angles at C and D both read 90.0000000° by the law of cosines with cosine exactly 0. The equality ticks on the two legs carry the construction\u2019s only assumption beyond the base.',
      svg: geo111B5(
        'A Saccheri quadrilateral with base 6, equal perpendicular legs 4, summit CD, dashed equal diagonals of √52, and summit angles of 90 degrees marked at C and D',
        'A shaded quadrilateral standing on a horizontal base: violet outline, teal legs of equal length carrying equality ticks, amber summit across the top. Red right-angle squares sit at the two base vertices. Dashed diagonals cross inside, labelled with the equal value √52 about 7.2111026. Amber arcs at the two summit vertices mark the summit angles, each labelled 90.0000000 degrees. Notes below state the givens and the SSS-then-law-of-cosines census.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Saccheri 1733 — the reductio that refused to reduce',
      text: 'Girolamo Saccheri, a Jesuit professor at Pavia, published Euclides ab omni naevo vindicatus — Euclid freed of every flaw — in 1733, the year he died. The plan was pure reductio ad absurdum: deny the fifth postulate, derive a contradiction, restore Euclid forever. He felled the obtuse hypothesis (H II) — a genuine contradiction with the hub. The acute hypothesis (H III) fought back: proposition after proposition, no contradiction arrived — and Saccheri, whose loyalty to Euclid never wavered, finally judged the surviving case repugnant to the nature of the straight line and declared it destroyed. It was not destroyed; it was DISCOVERED. Nearly every proposition he proved toward his contradiction is read today as a theorem of hyperbolic geometry — almost a century before Bolyai and Lobachevsky opened the door he was trying to lock. (Omar Khayyam had worked with the same quadrilateral in the eleventh century; the object is sometimes called the Khayyam–Saccheri quadrilateral.)',
    },
    {
      kind: 'table',
      caption: 'The three-hypotheses census — Saccheri\u2019s trichotomy. H I is the world this book lives in; H II is dead within the base system (Saccheri\u2019s genuine kill); H III survived every blow in 1733 and is the hyperbolic world 11.3 walks into. The summit-versus-base column carries each case\u2019s length verdict — witnessed by the engine in both non-Euclidean worlds (elliptic: summit arc 51.3178125° < base 60°; hyperbolic: summit 12.6094195 > base 6).',
      head: ['hypothesis', 'summit angles', 'summit vs base', 'fate under the hub', 'the world it describes'],
      rows: [
        ['H I', 'right (90°)', 'summit = base', 'consistent — equivalent to the fifth postulate', 'Euclidean geometry (this book)'],
        ['H II', 'obtuse (> 90°)', 'summit < base', 'contradiction — Saccheri killed it (1733)', 'none within the base system; elliptic needs deeper changes'],
        ['H III', 'acute (< 90°)', 'summit > base', 'no contradiction found — the reductio failed', 'hyperbolic geometry (the door of 11.3)'],
      ],
    },
    {
      kind: 'para',
      text: 'The summit-versus-base column is not decoration — it is the census\u2019s second dial, and the engine turns it in both non-Euclidean worlds. In the elliptic census-taker, the unit sphere, build the quadrilateral with base arc 60° and legs 30°: the spherical law of cosines prices the summit arc at arccos(sin\u00b230° + cos\u00b230°\u00b7cos60°) = arccos(0.625) = 51.3178125° — SHORT of the base — while the polar-triangle census prices the summit angles at 120.0000000°, obtuse. In the hyperbolic world the engine\u2019s summit machine, sinh(s/2) = sinh(b/2)\u00b7cosh l, takes base 6 and legs 4 to s = 2\u00b7arcsinh(sinh 3\u00b7cosh 4) = 12.6094195 — LONG beyond the base 6, with the summit angles acute; a second instrument, cosh s = cosh\u00b2l\u00b7cosh b \u2212 sinh\u00b2l, lands on the same 12.6094195. The pattern is the table\u2019s: the obtuse world shrinks the summit, the acute world stretches it. Both derivations are 11.3\u2019s proper country — the formulas are named here as certified instruments, not proved — but the DIRECTION of the comparison is already the trichotomy made visible: summit versus base says what the summit angle says, in the language of length.',
    },
    {
      kind: 'figure',
      caption: 'The three hypotheses as summit-angle mini-panels. H I is the rectangle, fully true to scale, summit angles marked 90°. H II and H III are schematic glyphs with equal legs and equal summit angles — drawn at 110° and 70° respectively, the arcs being the claim. The honest flag at the foot of the figure matters as much as the census: Euclidean paper cannot carry H II or H III true in BOTH summit angle and summit length, because the paper\u2019s own rules already assume the postulate under test — draw the legs truly perpendicular to the base and the Euclidean case is forced outright.',
      svg: geo111B6(
        'Three summit-angle panels: the right-angle rectangle case true to scale, a schematic obtuse glyph drawn at 110 degrees, and a schematic acute glyph drawn at 70 degrees, with each case\u2019s fate noted',
        'Three panels separated by faint rules. The first holds a small true-to-scale rectangle with an amber right-angle arc at its upper left summit vertex, labelled 90 degrees, and the verdict Euclidean geometry. The second holds a symmetric four-sided glyph with equal legs leaning inward, an amber arc labelled 110 degrees, notes that Saccheri killed this case by contradiction, and the remark that it survives only in elliptic geometry. The third holds a glyph with legs leaning outward, an amber arc labelled 70 degrees, and notes that Saccheri could not kill this case — the door to the hyperbolic world. A bottom strip states the honest flag that Euclidean paper cannot draw the non-Euclidean cases true in both angle and summit length.',
      ),
    },
    {
      kind: 'para',
      text: 'The census\u2019s deepest player is Lambert\u2019s quadrilateral — three right angles, the fourth free — which is the same census in half-scale. Join the midpoints of the Saccheri base and summit: the joining segment is perpendicular to both (the symmetry argument is SSS again, no postulate), and either half of the Saccheri quadrilateral is a Lambert quadrilateral. The fourth angle inherits the trichotomy — right in the Euclidean world, obtuse in the elliptic, acute in the hyperbolic — which is why the object is sometimes credited to Ibn al-Haytham as well as to Lambert. Lambert\u2019s own manuscript (written 1766, published only after his death) ran the same reductio with a census of its own: in the acute case, the angle deficit would fix an ABSOLUTE unit of length — a length every triangle agrees on with no convention needed, a result Saccheri\u2019s book already contained and Lambert\u2019s census made central. Neither man declared the acute case consistent; consistency had to wait for the nineteenth century, and the absolute length that troubled them is exactly what the hyperbolic world now wears with pride. Both the quadrilateral and the flag are named here, proved nowhere — 11.3 owns their proofs.',
    },

    {
      kind: 'para',
      text: 'The rectangle case rewards a walk through its whole gallery, because every witness repeats the same two moves — Pythagoras for the diagonals, the law of cosines for the summit angle — on new dimensions. The 6-by-4: diagonals √(6² + 4²) = √52 = 7.2111026 twice, and cos ∠ACD = (16 + 36 − 52)/48 = 0 — summit angles 90.0000000°. The 8-by-3: diagonals √(64 + 9) = √73 = 8.5440037, and the same census — (9 + 64 − 73)/48 = 0 — lands on 90.0000000° again. The 6-by-8: diagonals √(36 + 64) = 10 EXACTLY — the 6-8-10 triangle of the solids chapter reappearing as a quadrilateral\u2019s diagonal, an old friend confirming that Pythagorean triples do not care which solid they live in. And Lambert\u2019s half-scale: the 6-by-4 splits into two 3-by-4 Lambert quadrilaterals whose diagonals run √(9 + 16) = 5 exactly — the 3-4-5 triple again — with the fourth angle right in the rectangle case, cosine (9 + 16 − 25)/24 = 0 → 90.0000000°. Four witnesses, one verdict, zero surprises: at every scale the rectangle case lands on H I, and the arithmetic that lands it is the same two moves. That uniformity is the point — a hypothesis about EVERY quadrilateral is being checked on witnesses of many shapes and sizes, and every check returns the same 90.0000000°. A census is only as strong as its witnesses are varied; this gallery is the argument\u2019s muscles.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the equidistant-line form — and where it fails               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The equidistant-line form — and where it fails' },
    {
      kind: 'para',
      text: 'The map\u2019s last box is the form intuition trusts most and checks least: the points at a fixed distance d from a line ℓ — all on one side — form a straight line, namely the parallel to ℓ at distance d. In the Euclidean world this is verifiable point by point: Figure B7 drops perpendiculars of length exactly 3 from three points of the line m to ℓ, all landing at d = 3, and adds a contrast point at height 2.0833333 units to mark what does NOT belong to the set. The form has two directions on the map, and both are real edges. One direction says: if constant-distance sets are lines, then through any external point the parallel is unique (the equidistant line through that point is the ONE parallel — the census machinery finishes it), so the form hands back Playfair. The other says: P5 forces the equidistant set to be straight. Neither direction is walked in full here — but both are honest edges, and the form\u2019s place on the map is earned, not assumed.',
    },
    {
      kind: 'figure',
      caption: 'The equidistant-line form, true to scale with d = 3 (u = 24 px). Three points of the green line m drop perpendiculars (teal, right angles marked at the feet) of exactly 3 units onto ℓ — the distances are equal by construction, and the orange contrast point at height 2.0833333 units shows what fails the membership test. In the Euclidean world the equidistant set is exactly the line m: every point at distance 3 lies on it, and every point of it sits at distance 3. Both halves of that sentence are the postulate wearing an equidistance coat.',
      svg: geo111B7(
        'The equidistant-line form: a line ℓ, the parallel m at distance 3 with three perpendicular drops of exactly 3 units, and a contrast point off the equidistant set',
        'A horizontal ink line and a parallel green line 3 units above it. Three teal dashed perpendiculars run from green points down to the ink line, each labelled d = 3 with a red right-angle mark at the foot. An orange point between the lines at height about 2.08 is labelled as not at distance 3, with its own dashed drop. Notes below state that every point of the green line sits exactly 3 above the ink line and that in the Euclidean world the whole equidistant set is exactly that line.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the form\u2019s shadow — the place where it FAILS, and why the failure is the best evidence that the form belongs on the map at all. In the hyperbolic world (the base system plus the denial of P5 — 11.3\u2019s country), the set of points at a constant distance from a line is NOT a line. It is a curve with a name: the hypercycle, or equidistant curve — every point of it keeps the same hyperbolic distance from its axis, yet the whole collection bends. Figure B8 sketches the shape honestly: a dashed arc bowing away from the axis, drawn shape-only because no flat Euclidean drawing can carry hyperbolic distances faithfully. The logical point is beautiful: if the equidistant set were a line in EVERY world, the equidistant-line form would be true in the hyperbolic world too — and then it could NOT be equivalent to P5, because there P5 is false. The form\u2019s Euclidean truth and the hypercycle\u2019s existence are two faces of one coin. We name the hypercycle and flag the failure; the proof lives in 11.3, where the hyperbolic world is actually entered.',
    },
    {
      kind: 'figure',
      caption: 'Where the equidistant-line form fails — a schematic sketch, shape only, no metric claimed. The axis ℓ below; the Euclidean equidistant set above it, flat and straight (the parallel at distance d); and the hyperbolic equidistant curve — the hypercycle — a dashed arc bowing away from the axis whose points all keep the same hyperbolic distance from ℓ yet do not form a line. This failure is not a curiosity: it is precisely what makes the equidistant-line form EQUIVALENT to the fifth postulate rather than a theorem of the base system.',
      svg: geo111B8(
        'A schematic sketch of the hyperbolic equidistant curve (the hypercycle) bowing away from its axis, contrasted with the flat straight Euclidean equidistant line',
        'A horizontal ink axis line at the bottom. Above it a dashed green straight line labelled as the Euclidean equidistant set. Above that an orange dashed arc from left to right bowing upward away from the axis, labelled as the hyperbolic equidistant curve, the hypercycle, whose points keep constant hyperbolic distance from the axis but do not form a line. Two faint vertical tick pairs suggest distances, and a bottom strip states the sketch is shape-only with no metric claimed.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The equidistance trap — the oldest circular proof in the book',
      text: 'Memorize the trap as well as the theorem: parallel lines are everywhere equidistant FEELS self-evident, and for two thousand years it was smuggled into supposed proofs of the fifth postulate — Proclus catalogued the species; Ptolemy and others committed it by name. Every such proof is circular, because the equidistance property is EQUIVALENT to the postulate being proved: assume it and you have assumed P5 in an equidistance coat. The base-system world (hub only) contains parallel lines that drift apart, and equidistant sets that bend. Rule for this chapter: before using equidistance anywhere, check which postulate coins have already been spent. In this book\u2019s Euclidean register the coin is legal — because P5 is in the purse — but a proof OF P5 may not touch it.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the exam shape of this lesson + Illustrations                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape of this lesson' },
    {
      kind: 'para',
      text: 'No board paper asks for a theory of equivalence; it asks costumed questions, and every costume here is one of the five forms in different clothes. The first costume is the Playfair restatement: count the parallels through an external point, or identify which sentence says EXACTLY ONE — with distractors offering none, two, infinitely many, or the existence-without-uniqueness half. The second is the which-statement-is-equivalent multiple choice: a roster of angle-sum 180°, rectangle existence, equidistant line, Saccheri\u2019s right summit — against distractors like bare parallel existence (true of the hub alone, so NOT equivalent) or the obtuse hypothesis (dead). The third is the angle-machine numerical: a lean ψ and a distance d, asking for the interior sum 90° + ψ and the meeting distance d·tanψ. The fourth is the triangle census: two angles given, third demanded; or sides given and all three angles computed by the law of cosines. The fifth is the Saccheri identification: summit-angle data in, hypothesis name out — with the Lambert fourth angle as the two-step version. The exercises drill all five at six levels; the two Illustrations below work the machine and the census at full length.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the transversal-angle machine prices the uniqueness',
      steps: [
        'Set-up: a line ℓ, a point P at distance d = 3 above it, the perpendicular PF down to the foot F, and the candidate lines through P. The perpendicular m to PF at P is Playfair\u2019s ONE parallel (interior sums 90° + 90° = 180°, nothing fires). Every number below is engine-recomputed.',
        'Price the rival at lean ψ = 45°: the interior angles on the leaning side are 45° at P and 90° at F — sum 135.0000000° < 180°. The deficit is 45.0000000°, Equation (11.1) fires, and the rival meets ℓ on that side.',
        'The Euclidean price of the meeting: FM = d·tanψ = 3·tan45° = 3.0000000 units from F. The postulate guaranteed the meeting; the Euclidean world prices it. Both halves are worth stating in an answer.',
        'Run the census: ψ = 15° → interior sum 105.0000000°, FM = 0.8038476; ψ = 30° → 120.0000000°, FM = 1.7320508; ψ = 60° → 150.0000000°, FM = 5.1961524. The trend is monotone: bigger lean, later meeting, and FM runs to infinity exactly as ψ runs to 90°.',
        'Answer: four leans, four meetings, one escape. The count of parallels through P is exactly 1 — and the census shows WHERE the uniqueness lives: the escape ψ = 90° happens once, because the deficit 90° − ψ dies exactly there.',
      ],
      answer: 'interior sums 105.0000000°, 120.0000000°, 135.0000000°, 150.0000000° for ψ = 15°, 30°, 45°, 60° — all fire, meetings at FM = 0.8038476, 1.7320508, 3.0000000, 5.1961524; the only escape is ψ = 90°: exactly ONE parallel.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the Saccheri census table walk',
      steps: [
        'Set-up: base AB = 6, legs AC = BD = 4, both perpendicular to the base (the only givens); summit CD. The question Saccheri taught us to ask: what are the summit angles at C and D?',
        'The diagonals first: AD = √(6² + 4²) = √52 = 7.2111026 and BC = √(4² + 6²) = √52 = 7.2111026 — equal by the computation itself, engine-checked to seven decimals.',
        'SSS closes the symmetry: triangle ACD has sides 4, 6, √52; triangle BCD has sides 4, 6, √52 — congruent by Proposition I.8 with NO fifth postulate anywhere. Hence the summit angles at C and D are EQUAL — in every Saccheri quadrilateral, whatever the world.',
        'The rectangle case finishes the census: in the Euclidean world CD = 6, and the law of cosines gives cos(∠ACD) = (16 + 36 − 52)/48 = 0 exactly, so both summit angles are 90.0000000° — hypothesis H I, the world this book lives in.',
        'The walk completes: had the shared summit angle come out obtuse, the census lands in H II — killed by genuine contradiction (Saccheri 1733). Had it come out acute, H III — the case the reductio could not kill, the hyperbolic world of 11.3. One quadrilateral, three worlds, one survivor inside the base system.',
      ],
      answer: 'diagonals AD = BC = √52 = 7.2111026; summit angles EQUAL by SSS with no postulate; rectangle case 90.0000000° at C and D — hypothesis H I, the Euclidean world.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, with the pinned numbers',
      text: '(1) Playfair restatement: “through a point not on a line, how many parallels?” — EXACTLY ONE; the useful restatement is the unique perpendicular to the perpendicular. Distractors to refuse: none, two, infinitely many, and “at least one” (that half needs no postulate — it is not equivalent). (2) Which-statement-is-equivalent: the safe roster — every triangle\u2019s angles sum to 180°; a rectangle exists; the constant-distance set of a line is a line; a Saccheri quadrilateral\u2019s summit angles are right. The classic wrong option: “a parallel EXISTS through an external point” — already proved by I.27–28, so it cannot be equivalent. (3) Angle-machine numerical: d = 3, ψ = 60° → interior sum 150.0000000° < 180° fires the postulate, meeting at FM = 3·tan60° = 5.1961524. (4) Triangle census: two angles 53.1301024° and 59.4897626° force the third at 67.3801351° (sum 180.0000000°); sides 13-14-15 price all three by the law of cosines. (5) Saccheri identification: summit angles acute → H III (hyperbolic); obtuse → H II (dead); right → H I (Euclidean). The recurring traps: using equidistance to “prove” the postulate (circular); trusting drawn summit lengths of H II/H III sketches (Euclidean paper cannot carry them); and reporting the displayed decimals\u2019 sum 180.0000001 where the engine\u2019s 180-within-1e-9 is the truth. Before trusting any keystroke, run the witness: arccos(0.6) must return 53.1301024°.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [4,0,2,1,3] — PINNED, exact 40213)                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'In the Euclidean plane, a line ℓ and a point P not on it: how many lines through P are parallel to ℓ?',
          options: [
            'none — even existence needs the fifth postulate',
            'exactly two — one on each side of the perpendicular through P',
            'infinitely many — any line through P can be slid into parallelism',
            'at least one, but uniqueness cannot be established from the postulates',
            'exactly one — the perpendicular to the perpendicular: the line m ⊥ PF at P, where PF ⊥ ℓ',
          ],
          answer: 4,
          explain: 'Existence costs nothing: I.27–28 build a parallel through P from equal alternate angles without touching the fifth postulate, so option (a) is wrong and option (d) is TRUE BUT NOT EQUIVALENT — at-least-one is a theorem of the hub alone. For the count, run the machine: the perpendicular m to PF at P has interior sums 90° + 90° = 180° on both sides, the postulate is silent, and m never meets ℓ. Any rival n through P leans off the vertical by some ψ with 0° < ψ < 90°, hands the machine the interior sum 90° + ψ < 180° with deficit 90° − ψ > 0, and Equation (11.1) fires: n meets ℓ. The census at d = 3 prices the meetings at FM = 3·tanψ = 0.8038476, 1.7320508, 3.0000000, 5.1961524 for ψ = 15°, 30°, 45°, 60° — every lean lands somewhere, none escapes. So options (b) and (c) are wrong: the rivals are not parallel, they meet. Exactly ONE — and the one is characterized as the unique perpendicular to the perpendicular, the form the exam quotes.',
        },
        {
          q: 'Which statement is equivalent to the fifth postulate RELATIVE TO the hub (the other four postulates plus the P5-free machinery of Book I)?',
          options: [
            'every triangle\u2019s angles sum to two right angles — 180.0000000° exactly',
            'a parallel to a given line exists through any external point',
            'the summit angles of every Saccheri quadrilateral are obtuse',
            'the diagonals of every Saccheri quadrilateral are equal',
            'the angle sum of every triangle is at most 180°',
          ],
          answer: 0,
          explain: 'Option (a) is the angle-sum form: if every triangle sums to 180°, the Saccheri summit angles are forced right, rectangles exist, and the map\u2019s edges hand back Playfair and then P5 — a genuine two-way edge, provable relative to the hub. The other four fail for instructive reasons. Option (b) is bare existence: I.27–28 prove it WITHOUT the postulate, so it is already a theorem of the hub and cannot be equivalent to anything — equivalence needs a statement the hub cannot reach. Option (c) is H II, the obtuse hypothesis: Saccheri killed it in 1733 by genuine contradiction WITHIN the hub, so it is not even consistent there. Option (d) is hub-true: SAS on triangles DAB and CBA — equal legs, common base, right included angles at A and B — proves the diagonals equal with no postulate at all; again already proved, so not equivalent. Option (e) is the Saccheri–Legendre theorem: the angle sum can never EXCEED 180°, proved without the postulate — hub-true, not equivalent. The lesson of the distractors: to be equivalent, a statement must be unprovable from the hub AND strong enough to force P5 back.',
        },
        {
          q: 'Playfair\u2019s machine at d = PF = 3: a candidate line through P leans ψ = 60° off the perpendicular. What does the machine report?',
          options: [
            'interior sum 150.0000000° — the postulate fires, but where the meeting happens can never be computed',
            'interior sum 120.0000000° — the deficit is 60° and the candidate is parallel',
            'interior sum 150.0000000° < 180°, deficit 30.0000000°: the postulate fires and the candidate meets ℓ',
            'interior sum 180.0000000° exactly — this candidate is THE parallel',
            'interior sum 150.0000000° — the postulate is silent here; the meeting is permitted but never guaranteed',
          ],
          answer: 2,
          explain: 'The interior angles on the leaning side are ψ = 60° at P and 90° at F: the sum is 90° + 60° = 150.0000000°, short of two right angles by the deficit 90° − 60° = 30.0000000°. Equation (11.1) fires: produced indefinitely, the candidate meets ℓ on that side — option (c). Option (a) gets the sum right but draws the wrong moral: the POSTULATE says only that the meeting happens, while the EUCLIDEAN world prices it — FM = 3·tan60° = 5.1961524 units from F. The postulate\u2019s silence about where is not uncomputability; it is a narrower claim. Option (b) misprices the sum — 120.0000000° belongs to ψ = 30° — and then misreads firing as parallelism: a deficit, not a balance, means a meeting. Option (d) describes the escape ψ = 90°, not 60°: only the perpendicular to PF at P balances the machine at exactly 180.0000000° and earns parallelism. Option (e) misuses silence: the postulate is silent exactly at interior sum 180°, never below it — below 180° it speaks, and its verdict is a meeting on the deficit\u2019s side.',
        },
        {
          q: 'A Saccheri quadrilateral has base AB = 6 and legs AC = BD = 4, both perpendicular to the base. Compute the diagonals and the summit angles.',
          options: [
            'AD = √52 = 7.2111026 but BC = √73 = 8.5440037 — unequal diagonals, unequal summit angles',
            'AD = BC = √52 = 7.2111026; triangles ACD and BCD carry the same three sides, so SSS makes the summit angles equal — and in the rectangle case cos ∠ACD = (16 + 36 − 52)/48 = 0, both 90.0000000°',
            'AD = BC = 10 exactly — the 6-8-10 triangle — and the summit angles are 60.0000000°',
            'the summit angles are equal by SSS, but their common value cannot be computed without assuming the fifth postulate',
            'the summit angles are equal because SSS congruence itself requires the fifth postulate',
          ],
          answer: 1,
          explain: 'Pythagoras on the two leg-base triangles: AD = √(6² + 4²) = √52 = 7.2111026 and BC = √(4² + 6²) = √52 = 7.2111026 — equal by the computation itself; option (a) misprices one diagonal, and √73 = 8.5440037 belongs to the base-8 legs-3 witness, not this one. Triangle ACD has sides 4, 6, √52; triangle BCD has sides 4, 6, √52 — the SAME three sides — so Proposition I.8 (SSS, absolute machinery, no postulate anywhere) makes them congruent and maps the summit angle at C onto the summit angle at D: equal, always. In the rectangle case the summit is parallel to the base and equals it, CD = 6, and the law of cosines gives cos ∠ACD = (AC² + CD² − AD²)/(2·AC·CD) = (16 + 36 − 52)/48 = 0 exactly — summit angles 90.0000000°, option (b). Option (c) confuses the 6-8-10 triple — whose hypotenuse 10 is the diagonal of the base-6 legs-8 witness — with this census. Option (d) stops one step early: in the rectangle case the common value IS computable, cosine 0. Option (e) reverses the logic: SSS is Proposition I.8, proved long before any postulate use — the summit equality comes free, not postulate-bought.',
        },
        {
          q: 'The equidistant-line form — the points at fixed distance d from a line form a line. Where does it sit on the equivalence map, and where does it fail?',
          options: [
            'it is a theorem of the hub — true in every geometry, so no equivalence is needed',
            'it is false even in the Euclidean world — constant-distance sets are always curves',
            'it is equivalent to P5 and holds in the hyperbolic world as well',
            'it is equivalent to P5 relative to the hub, and it fails exactly in the hyperbolic world — where the constant-distance set is the hypercycle, not a line',
            'it is nothing but Playfair\u2019s axiom translated into distance language',
          ],
          answer: 3,
          explain: 'In the Euclidean world the form is true and checkable pointwise: the drops from the line at distance d = 3 all measure exactly 3, while a contrast point at height 2.0833333 fails the test by the gap 3 − 2.0833333 = 0.9166667 — membership is pointwise, drop by drop. So option (b) is wrong about the Euclidean world. But the form is NOT a hub theorem: in the hyperbolic world — the hub plus the denial of P5 — the points at constant hyperbolic distance from a line form the hypercycle, a bowed curve, not a line. That failure is the logical engine: if the form held in EVERY world it would hold where P5 is false, and then it could NOT be equivalent to P5 — option (c) is self-contradictory. The form earns its map edge both ways: P5 forces the equidistant set straight, and the straight equidistant line through an external point is the ONE parallel, handing back Playfair — option (a) mistakes a postulate-backed truth for a free one. And option (d) overstates the connection: the form IMPLIES Playfair (one edge of the map) but is not a translation of it — the two statements prove each other only relative to the hub, which is what equivalence here means.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Trigger, Machine, Census',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Two straight lines are cut by a transversal t; on the right side the interior angles are 75° and 85°. Decide whether the fifth postulate fires, compute the deficit, and state exactly what the postulate guarantees — including what it does NOT say.',
            solution: [
              'Step 1 — read the trigger: the interior angles on ONE side of the transversal are 75° and 85°, so their sum is 75 + 85 = 160°.',
              'Step 2 — price the deficit: two right angles are 180°, so the deficit is 180 − 160 = 20° — a positive shortfall.',
              'Step 3 — apply Equation (11.1): the sum is less than 180°, so the postulate fires — produced indefinitely, the two lines meet on THAT side (the right).',
              'Step 4 — check the other side for honesty: the supplements are 105° and 95°, and 105 + 95 = 200° > 180° — the postulate is silent there and guarantees nothing; the verdict is one-sided.',
              'Step 5 — say what is NOT said: the postulate never tells where or how far the meeting happens; the deficit drives the existence, not the address. Figure B1\u2019s drawn witness meets at 422.0147 px from t, but that address is Euclidean arithmetic, not postulate.',
            ],
            answer: 'sum 160°, deficit 20° — the postulate fires: the lines meet on the right side; the left side sums 200° and the postulate is silent there; no meeting address is given.',
          },
          {
            q: 'From the lean census at d = 3 (Figure B2\u2019s machine), read off the interior sum, the deficit and the meeting distance FM for ψ = 15° and ψ = 60°, and name the one lean that escapes.',
            solution: [
              'Step 1 — the machine\u2019s sum: a candidate leaning ψ off the perpendicular PF makes interior angles ψ at P and 90° at F, so the sum on the leaning side is 90° + ψ.',
              'Step 2 — ψ = 15°: interior sum 105.0000000°, deficit 90° − 15° = 75.0000000°, and FM = 3·tan15° = 0.8038476 — the postulate fires and the meeting lands less than one unit from F.',
              'Step 3 — ψ = 60°: interior sum 150.0000000°, deficit 30.0000000°, and FM = 3·tan60° = 5.1961524 — fires again, the meeting five-plus units out.',
              'Step 4 — the escape: ψ = 90° gives interior sums 90° + 90° = 180° exactly and deficit 0 — the postulate is silent, and this ONE line, the perpendicular to PF at P, is the parallel.',
            ],
            answer: 'ψ = 15°: sum 105.0000000°, deficit 75.0000000°, FM = 0.8038476; ψ = 60°: sum 150.0000000°, deficit 30.0000000°, FM = 5.1961524; the escape is ψ = 90° — the ONE parallel.',
          },
          {
            q: 'Two lines cross a pair of transversals 2 units apart; the first line leans 30° off its perpendicular and the second leans 15° off its perpendicular. Verify by the interior angles that the lines must meet, and compute where.',
            solution: [
              'Step 1 — interior angles: leaning 30° off the perpendicular leaves an interior angle of 90° − 30° = 60°; leaning 15° leaves 90° − 15° = 75°.',
              'Step 2 — the trigger test: 60° + 75° = 135° < 180°, a deficit of 45°, so Equation (11.1) fires — the lines meet on that side.',
              'Step 3 — the meeting machine: the generalized engine for two leans is s = d/(tanψ₁ + tanψ₂), here s = 2/(tan30° + tan15°).',
              'Step 4 — compute: tan30° = 0.5773503 and tan15° = 0.2679492 sum to 0.8452995, so s = 2/0.8452995 = 2.3660254 — the meeting lands 2.3660254 units along from the first transversal.',
              'Step 5 — census honesty: the interior angles 60° and 75° sum to 135.0000000° exactly, and the meeting is computed, not staged — the same discipline as Figure B1\u2019s 422.0147.',
            ],
            answer: 'interior angles 60° + 75° = 135° (deficit 45°) — they meet; the meeting machine gives s = 2/(tan30° + tan15°) = 2.3660254 units.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'The 3-4-5 triangle: compute all three angles by the law of cosines, verify the angle-sum form, and certify the witness by Heron.',
            solution: [
              'Step 1 — cosine opposite 3: (4² + 5² − 3²)/(2·4·5) = (16 + 25 − 9)/40 = 32/40 = 0.8, so the angle is arccos(0.8) = 36.8698976°.',
              'Step 2 — cosine opposite 4: (9 + 25 − 16)/30 = 18/30 = 0.6, so the angle is arccos(0.6) = 53.1301024°.',
              'Step 3 — cosine opposite 5: (9 + 16 − 25)/24 = 0/24 = 0, so the angle is arccos(0) = 90.0000000° — the right angle, as the triple promised.',
              'Step 4 — the sum: 36.8698976° + 53.1301024° + 90.0000000° = 180.0000000° — the angle-sum form verified on a right-triangle witness.',
              'Step 5 — Heron bookkeeping: s = 6 and the area is √(6·3·2·1) = 6 exactly — the witness is certified end to end.',
            ],
            answer: 'angles 36.8698976°, 53.1301024°, 90.0000000° (cosines 0.8, 0.6, 0); sum 180.0000000°; Heron area exactly 6.',
          },
          {
            q: 'A point P sits at distance d = 3 above a line ℓ, foot F. A candidate through P leans ψ = 30° off the perpendicular PF. Decide its fate, compute the meeting distance, and confirm the perpendicular\u2019s escape.',
            solution: [
              'Step 1 — interior sum: 90° + 30° = 120.0000000° on the leaning side — below two right angles.',
              'Step 2 — deficit: 90° − 30° = 60.0000000° — a wide-open trigger; Equation (11.1) fires and the candidate meets ℓ on that side.',
              'Step 3 — the Euclidean price: FM = d·tanψ = 3·tan30° = 1.7320508 units from F.',
              'Step 4 — the escape check: the perpendicular to PF at P leans 90°, its interior sums are 90° + 90° = 180° exactly, the deficit is 0, and the postulate is silent — this and only this line is the parallel.',
              'Step 5 — read the pair together: 120.0000000° meets at 1.7320508; 180.0000000° never meets — the machine sorts every candidate into met or parallel, no third box.',
            ],
            answer: 'interior sum 120.0000000°, deficit 60.0000000° — fires; meeting at FM = 1.7320508; the perpendicular (sum exactly 180°) is the ONE escape.',
          },
          {
            q: 'A Saccheri quadrilateral has base 8 and legs 3, both perpendicular to the base. Compute the diagonals and, in the rectangle case, the summit angles.',
            solution: [
              'Step 1 — diagonals: AD = √(8² + 3²) = √(64 + 9) = √73 = 8.5440037, and BC = √(3² + 8²) = √73 = 8.5440037 — equal by the computation itself.',
              'Step 2 — SSS: triangles ACD and BCD each carry sides 3, 8, √73 — the same three sides — so the summit angles are equal by Proposition I.8, no postulate anywhere.',
              'Step 3 — rectangle case: the summit is parallel to the base and equals it, CD = 8.',
              'Step 4 — law of cosines: cos ∠ACD = (AC² + CD² − AD²)/(2·AC·CD) = (9 + 64 − 73)/48 = 0/48 = 0 exactly — the summit angles are 90.0000000°.',
              'Step 5 — witness honesty: √73 = 8.5440037 to seven decimals and cosine exactly 0 — the 8-by-3 rectangle joins the 6-by-4 in hypothesis H I.',
            ],
            answer: 'diagonals both √73 = 8.5440037; summit angles equal by SSS; rectangle case cos = (9 + 64 − 73)/48 = 0 → both 90.0000000°.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'The 13-14-15 scalene: price all three angles by the law of cosines, verify the sum, and certify the drawn figure with Heron — area, height and apex foot.',
            solution: [
              'Step 1 — angle at A (opposite 13): cos A = (14² + 15² − 13²)/(2·14·15) = 252/420 = 3/5 = 0.6, so A = 53.1301024° — the 3-4-5 twin angle.',
              'Step 2 — angle at B (opposite 14): cos B = (13² + 15² − 14²)/(2·13·15) = 198/390 = 33/65 = 0.5076923, so B = 59.4897626°.',
              'Step 3 — angle at C (opposite 15): cos C = (13² + 14² − 15²)/(2·13·14) = 140/364 = 5/13 = 0.3846154, so C = 67.3801351° — the complement of the 5-12-13 half angle 22.6198649°.',
              'Step 4 — the sum: the displayed decimals give 53.1301024 + 59.4897626 + 67.3801351 = 180.0000001, while the engine\u2019s full-precision sum is 180 within 1e-9 — rounding of the display, not error of the plane.',
              'Step 5 — Heron certification: s = 21, area = √(21·8·7·6) = √7056 = 84 exactly; height on the 15-side = 2·84/15 = 11.2, apex foot at (15² + 14² − 13²)/30 = 8.4 — Figure S4\u2019s pixels are this arithmetic.',
            ],
            answer: 'angles 53.1301024°, 59.4897626°, 67.3801351°; sum 180.0000000° (engine, within 1e-9; displayed decimals round to 180.0000001°); Heron area 84 exactly, height 11.2, apex foot 8.4.',
            figures: [
              {
                caption: 'Solved on the figure: the 13-14-15 triangle drawn true to scale at 13 px per unit — apex at 8.4 units along the 15-side and 11.2 high, the three law-of-cosines angles 53.1301024°, 59.4897626° and 67.3801351° marked at the vertices, and the Heron certification √(21·8·7·6) = 84 with height 2·84/15 = 11.2 listed beneath.',
                svg: geo111S4(),
              },
            ],
          },
          {
            q: 'The equidistant census at d = 3: verify that three points of the line y = 3 pass the distance test to ℓ (the line y = 0), exhibit a point that fails, and state the two directions the equivalence map needs.',
            solution: [
              'Step 1 — three members: the points (−4, 3), (0, 3) and (4, 3) each sit exactly 3 above ℓ — the distance |3 − 0| = 3 at every one of them.',
              'Step 2 — the contrast point: Q = (6, 2.0833333) sits at height 50/24 = 2.0833333 units, short of 3 by the gap 3 − 2.0833333 = 0.9166667 — Q fails the test and is off the set.',
              'Step 3 — pointwise discipline: the test is passed or failed point by point; no single drop certifies the whole set.',
              'Step 4 — the Euclidean direction: in this world EVERY point at distance 3 lies on the line y = 3 — the equidistant set is exactly the parallel at distance 3.',
              'Step 5 — the map\u2019s two edges: P5 forces the set straight; and the straight equidistant line through an external point is the ONE parallel, handing back Playfair. In the hyperbolic world the set bows into the hypercycle — the failure that proves the equivalence.',
            ],
            answer: 'drops exactly 3 at (−4, 3), (0, 3), (4, 3); Q at height 2.0833333 fails by the gap 0.9166667; the equidistant set is the line y = 3 (Euclidean) and the hypercycle (hyperbolic).',
            figures: [
              {
                caption: 'Solved on the figure: the equidistant census at d = 3 and 24 px per unit — three perpendicular drops of exactly 3 from the points (−4, 3), (0, 3) and (4, 3) with right angles at the feet, and the orange contrast point Q = (6, 2.0833333) failing the membership test by the gap 0.9166667.',
                svg: geo111S3(),
              },
            ],
          },
          {
            q: 'Run the full lean census at d = 3: for ψ = 15°, 30°, 45° and 60° give the interior sum, the deficit and the meeting distance FM = 3·tanψ; verify the census is monotone; and locate the single escape.',
            solution: [
              'Step 1 — ψ = 15°: interior sum 105.0000000°, deficit 75.0000000°, FM = 3·tan15° = 0.8038476 — fires.',
              'Step 2 — ψ = 30°: interior sum 120.0000000°, deficit 60.0000000°, FM = 3·tan30° = 1.7320508 — fires.',
              'Step 3 — ψ = 45°: interior sum 135.0000000°, deficit 45.0000000°, FM = 3·tan45° = 3.0000000 — fires.',
              'Step 4 — ψ = 60°: interior sum 150.0000000°, deficit 30.0000000°, FM = 3·tan60° = 5.1961524 — fires.',
              'Step 5 — monotone check: 0.8038476 < 1.7320508 < 3.0000000 < 5.1961524 — bigger lean, later meeting, as the tangent climbs.',
              'Step 6 — the escape: ψ = 90° sums to 180° exactly, deficit 0 — the ONE parallel; the census shows why it happens once, because the deficit 90° − ψ dies exactly there.',
            ],
            answer: 'sums 105.0000000°, 120.0000000°, 135.0000000°, 150.0000000°; FM = 0.8038476, 1.7320508, 3.0000000, 5.1961524 — monotone; the single escape is ψ = 90°.',
            figures: [
              {
                caption: 'Solved on the figure: the lean census drawn true to scale at d = 3 and 60 px per unit — four dashed leans at 15°, 30°, 45° and 60° meeting ℓ at the computed distances 0.8038476, 1.7320508, 3.0000000 and 5.1961524, with the green single parallel above and the census rows listed beneath.',
                svg: geo111S1(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Prove the Saccheri symmetry census with no postulate — the summit angles are equal in EVERY Saccheri quadrilateral — then finish the 6-by-4 rectangle witness: diagonals and summit angles.',
            solution: [
              'Step 1 — the givens only: base AB, equal legs AC = BD, right angles at A and B — nothing about the summit CD is assumed.',
              'Step 2 — the diagonals (rectangle case, base 6 legs 4): Pythagoras gives AD = √(6² + 4²) = √52 = 7.2111026 and BC = √(4² + 6²) = √52 = 7.2111026 — equal by the computation itself.',
              'Step 3 — SSS closes it: triangle ACD has sides 4, 6, √52; triangle BCD has sides 4, 6, √52 — the same three sides — so Proposition I.8 (absolute machinery) makes them congruent.',
              'Step 4 — the census: congruence maps ∠ACD onto ∠BDC — the summit angles are EQUAL in every Saccheri quadrilateral, whatever the world; the only free question is their common value.',
              'Step 5 — the rectangle case finishes H I: CD = 6 and cos ∠ACD = (16 + 36 − 52)/48 = 0 exactly — summit angles 90.0000000° at C and D.',
              'Step 6 — the trichotomy: right (H I), obtuse (H II, killed by genuine contradiction), acute (H III, the hyperbolic survivor) — one quadrilateral, three worlds.',
            ],
            answer: 'summit angles equal always by SSS (I.8, no postulate); 6-by-4: diagonals √52 = 7.2111026, rectangle case 90.0000000° at C and D — hypothesis H I.',
            figures: [
              {
                caption: 'Solved on the figure: the Saccheri quadrilateral base 6 legs 4 at 22 px per unit, split into violet triangle ACD and amber triangle BCD — both with sides 4, 6 and √52 = 7.2111026 — separated by the solid equal diagonals, with the SSS conclusion and the rectangle-case summit angles 90.0000000° recorded beneath.',
                svg: geo111S2(),
              },
            ],
          },
          {
            q: 'Lambert\u2019s half-scale: show that the 6-by-4 Saccheri quadrilateral splits into two 3-by-4 Lambert quadrilaterals, compute the Lambert diagonal, and evaluate the fourth angle in the rectangle case.',
            solution: [
              'Step 1 — the split: join the midpoint of the base AB to the midpoint of the summit CD; the joining segment is perpendicular to both by the SSS symmetry argument — no postulate.',
              'Step 2 — the halves: each half has base 3, legs 4 and right angles at three vertices (two inherited, one at the new foot) — a 3-by-4 Lambert quadrilateral.',
              'Step 3 — the diagonal: each half\u2019s diagonal runs √(3² + 4²) = √(9 + 16) = 5 exactly — the 3-4-5 triangle wearing quadrilateral clothes.',
              'Step 4 — the fourth angle: the only free angle of a Lambert quadrilateral inherits the trichotomy — right, obtuse or acute as H I, H II or H III holds.',
              'Step 5 — rectangle case: the fourth angle is right, and the law of cosines agrees — cos = (9 + 16 − 25)/24 = 0/24 = 0, the angle 90.0000000°.',
              'Step 6 — scale honesty: two halves reassemble the witness, 3 × 2 = 6, and the census at half scale says what the census at full scale says.',
            ],
            answer: 'two 3-by-4 Lambert halves; diagonal √(9 + 16) = 5 exactly; fourth angle right in the rectangle case (cos = 0 → 90.0000000°).',
          },
          {
            q: 'The 4-5-6 scalene has no special structure at all. Compute its three angles by the law of cosines, verify the sum, and certify the area by Heron.',
            solution: [
              'Step 1 — angle opposite 4: cos = (5² + 6² − 4²)/(2·5·6) = (25 + 36 − 16)/60 = 45/60 = 0.75 → 41.4096221°.',
              'Step 2 — angle opposite 5: cos = (16 + 36 − 25)/(2·4·6) = 27/48 = 0.5625 → 55.7711337°.',
              'Step 3 — angle opposite 6: cos = (16 + 25 − 36)/(2·4·5) = 5/40 = 0.125 → 82.8192442°.',
              'Step 4 — the sum: 41.4096221° + 55.7711337° + 82.8192442° = 180.0000000° — the angle-sum form holds on a triangle with no right angle, no equal sides, no Pythagorean triple.',
              'Step 5 — Heron: s = 7.5 and the area is √(7.5·3.5·2.5·1.5) = √98.4375 = 9.9215674 — the scalene certified end to end.',
            ],
            answer: 'angles 41.4096221°, 55.7711337°, 82.8192442°; sum 180.0000000°; Heron area √98.4375 = 9.9215674.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'The elliptic witness: on the unit sphere build a Saccheri quadrilateral with base arc 60° and legs 30°. Compute the summit arc and the summit angles, and say which hypothesis the sphere realizes.',
            solution: [
              'Step 1 — the summit machine (named, not proved — 11.3\u2019s country): cos s = sin²l + cos²l·cos b, with legs l = 30° and base b = 60°.',
              'Step 2 — compute: sin²30° + cos²30°·cos60° = 0.25 + 0.75 × 0.5 = 0.625 exactly.',
              'Step 3 — invert: s = arccos(0.625) = 51.3178125° — the summit arc is SHORT of the base: summit < base.',
              'Step 4 — the summit angles: the polar-triangle census prices them at 120.0000000° — OBTUSE, beyond two right angles.',
              'Step 5 — the pattern: obtuse summit angles came with summit < base — the H II direction of the census\u2019s second dial; the sphere realizes the hypothesis the hub kills, which is why elliptic geometry must also change the other postulates.',
              'Step 6 — the lesson: Saccheri\u2019s trichotomy is not idle — each row of the census is a world, and the engine can price each world\u2019s witness before 11.3 proves anything.',
            ],
            answer: 'cos summit = 0.625 exactly → summit arc 51.3178125° < base 60°; summit angles 120.0000000° obtuse — the sphere realizes H II\u2019s direction (summit < base).',
          },
          {
            q: 'The hyperbolic witness: base 6, legs 4. Compute the summit by two independent machines, verify they agree, and read the direction of the comparison against the base.',
            solution: [
              'Step 1 — machine one: sinh(s/2) = sinh(b/2)·cosh l, so s = 2·arcsinh(sinh 3 · cosh 4).',
              'Step 2 — compute: s = 12.6094195 — the summit is LONG beyond the base 6: summit > base.',
              'Step 3 — machine two (independent): cosh s = cosh²l·cosh b − sinh²l = cosh²4·cosh 6 − sinh²4, and the arccosh of that product is again 12.6094195 — two formulas, one answer.',
              'Step 4 — the summit angles: acute, below 90° — the H III direction.',
              'Step 5 — the census closes: obtuse ⟺ summit < base (the sphere\u2019s witness); acute ⟺ summit > base (this witness); right ⟺ summit = base (the rectangle case, 6-by-4, diagonals √52 = 7.2111026, angles 90.0000000°).',
              'Step 6 — honesty: both hyperbolic formulas are certified instruments here, proved in 11.3; the DIRECTION of summit versus base is already visible arithmetic.',
            ],
            answer: 's = 12.6094195 > base 6 by both machines (arcsinh and arccosh agree); summit angles acute — H III\u2019s direction: summit > base.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'The near-escape census: compute the interior sum, deficit and FM = 3·tanψ for ψ = 75° and ψ = 89°; add the ψ = 89.9° witness; arrange the FM ladder in order; and conclude precisely what Playfair\u2019s uniqueness says about the boundary.',
            solution: [
              'Step 1 — ψ = 75°: interior sum 165.0000000°, deficit 15.0000000°, FM = 3·tan75° = 11.1961524 (tan75° = 3.7320508) — fires, the meeting eleven-plus units out.',
              'Step 2 — ψ = 89°: interior sum 179.0000000°, deficit 1.0000000°, FM = 3·tan89° = 171.8698849 — fires, the meeting far away but finite.',
              'Step 3 — ψ = 89.9°: FM = 3·tan89.9° = 1718.8716401 — the ladder doubles down as ψ closes on 90°; the tangent blows up only at 90°.',
              'Step 4 — the ordered ladder: 0.8038476 < 1.7320508 < 3.0000000 < 5.1961524 < 11.1961524 < 171.8698849 < 1718.8716401 — strictly increasing, never arriving.',
              'Step 5 — the boundary: ψ = 90° makes the interior sum 180° exactly and the deficit 0 — the postulate is silent for the first and only time, and the meeting distance has run to infinity.',
              'Step 6 — the conclusion: through P there is EXACTLY ONE parallel — the perpendicular to the perpendicular — because the escape ψ = 90° happens once and every lean ψ < 90° fires. Infinity is reachable exactly once.',
            ],
            answer: 'ψ = 75°: 165.0000000°, deficit 15.0000000°, FM = 11.1961524; ψ = 89°: 179.0000000°, deficit 1.0000000°, FM = 171.8698849; ψ = 89.9°: FM = 1718.8716401; the ladder is monotone and the single escape ψ = 90° gives Playfair\u2019s EXACTLY ONE.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The fifth-postulate trigger',
      latex: '\\alpha + \\beta < 180^{\\circ} \\;\\Longrightarrow\\; \\text{the two lines meet on that side, produced indefinitely}',
      note: 'Equation (11.1): the interior angles α and β on ONE side of a transversal; the deficit 180° − (α + β) is the trigger\u2019s depth; silent at exactly 180° (I.28 proves parallelism there); witness: 75° + 85° = 160°, deficit 20°, Figure B1\u2019s meeting computed at 422.0147 px',
    },
    {
      kind: 'formula',
      name: 'The two-lean meeting machine',
      latex: 's = \\tfrac{d}{\\tan\\psi_{1} + \\tan\\psi_{2}}',
      note: 'where two leaning lines meet, given crossings d apart on the transversal and leans ψ₁, ψ₂ off their perpendiculars; witnesses: d = 150, ψ = 15°/5° → 422.0147 px (M = (642.0, 263.1)); d = 2, ψ = 30°/15° → 2.3660254; symmetric d = 100, ψ = 10°/10° → 283.5640910',
    },
    {
      kind: 'formula',
      name: 'The Playfair lean machine',
      latex: '90^{\\circ} + \\psi < 180^{\\circ}, \\quad \\text{deficit} = 90^{\\circ} - \\psi, \\quad FM = d\\,\\tan\\psi',
      note: 'a candidate at distance d leaning ψ off the perpendicular: interior sum, deficit and Euclidean meeting price in one line; witnesses at d = 3: ψ = 15° → 105.0000000°, FM = 0.8038476; 30° → 120.0000000°, 1.7320508; 45° → 135.0000000°, 3.0000000; 60° → 150.0000000°, 5.1961524; ψ = 90° → sum exactly 180°, the ONE escape',
    },
    {
      kind: 'formula',
      name: 'The law of cosines (the angle-sum census)',
      latex: '\\cos A = \\tfrac{b^{2} + c^{2} - a^{2}}{2bc}',
      note: 'every angle priced from the sides alone; witnesses: 3-4-5 → 36.8698976° + 53.1301024° + 90.0000000°; 2-2-2 → 60.0000000° ×3, Heron area √3 ≈ 1.7320508; 13-14-15 → 53.1301024° + 59.4897626° + 67.3801351°, sum 180.0000000° within 1e-9 (displayed decimals round to 180.0000001); 4-5-6 → 41.4096221° + 55.7711337° + 82.8192442°, area √98.4375 = 9.9215674',
    },
    {
      kind: 'formula',
      name: 'The Saccheri rectangle machine',
      latex: 'AD = \\sqrt{b^{2} + l^{2}}, \\quad \\cos \\angle ACD = \\tfrac{l^{2} + s^{2} - AD^{2}}{2\\,l\\,s}',
      note: 'diagonals by Pythagoras, summit angles by the law of cosines — but the summit angles are EQUAL first, by SSS (I.8) with no postulate; witnesses: 6-by-4 → √52 = 7.2111026, cos 0 → 90.0000000°; 8-by-3 → √73 = 8.5440037; 6-by-8 → 10 exactly (the 6-8-10); Lambert half-scale 3-by-4 → diagonal 5 exactly, fourth angle cos = (9 + 16 − 25)/24 = 0 → 90.0000000°',
    },
    {
      kind: 'formula',
      name: 'The summit-versus-base dial',
      latex: '\\cos s = \\sin^{2} l + \\cos^{2} l \\cdot \\cos b \\;\\; (\\text{elliptic}), \\qquad \\sinh \\tfrac{s}{2} = \\sinh \\tfrac{b}{2} \\cdot \\cosh l \\;\\; (\\text{hyperbolic})',
      note: 'the census\u2019s second instrument — named here as certified, proved in 11.3; elliptic witness base 60° legs 30°: cos s = 0.625 exactly → summit 51.3178125° < base, summit angles 120.0000000°; hyperbolic witness base 6 legs 4: s = 12.6094195 > base, cross-checked by cosh s = cosh²l·cosh b − sinh²l; obtuse ⟺ summit < base, acute ⟺ summit > base, right ⟺ summit = base',
    },
    {
      kind: 'terms',
      items: [
        { term: 'equivalence relative to a base system', def: 'P and Q are equivalent when the base system B plus P proves Q AND B plus Q proves P — both arrows required. Here B is the first four postulates, the common notions and every bit of Book I that never touches the fifth postulate: congruence, the exterior angle, uniqueness of the perpendicular. Equivalence licenses the SWAP: trade P5 for any equivalent form and the provable theorems do not change — sameness of consequence, not sameness of wording.' },
        { term: 'Playfair\u2019s axiom', def: 'Through a point P not on a line ℓ there is EXACTLY ONE parallel to ℓ. The existence half is Book I\u2019s own (I.27–28, no postulate); the uniqueness half is the fifth postulate in cleaner clothes. Useful restatement: the parallel through P is the unique perpendicular to the perpendicular — the line m with m ⊥ PF at P, where PF ⊥ ℓ. Stated by Proclus, compressed by Ludlam (1785), adopted by Playfair (1795).' },
        { term: 'the deficit', def: 'The amount 180° − (α + β) by which the same-side interior angles fall short of two right angles: the depth of the fifth postulate\u2019s trigger. Zero deficit means silence and parallelism (I.28); positive deficit means a guaranteed meeting on that side. In the Playfair machine the deficit is 90° − ψ — it dies exactly once, at ψ = 90°, which is why exactly one parallel escapes.' },
        { term: 'the angle-sum form', def: 'Every triangle\u2019s angles sum to two right angles — 180.0000000°. Forward: P5 delivers I.29\u2019s transversal relations and I.32 converts them into the sum. Backward: universal 180° sums force Saccheri\u2019s summit angles right, hence rectangles, hence Playfair, hence P5. Checkable by arithmetic: the law of cosines pins 3-4-5, 2-2-2 and 13-14-15 all at 180 within 1e-9; the Saccheri–Legendre theorems cap every sum at 180° and make one exact landing collapse the whole plane into the Euclidean world.' },
        { term: 'Saccheri quadrilateral', def: 'Base AB, two equal perpendicular legs AC = BD, summit CD — built with no parallel statement at all. Its summit angles are EQUAL in every world (SSS, I.8, no postulate), so the whole parallel question collapses into their common value: right, obtuse or acute. In the rectangle case (base 6, legs 4) the diagonals are √52 = 7.2111026 and the summit angles are 90.0000000°. Omar Khayyam worked with the same quadrilateral in the eleventh century; Saccheri\u2019s 1733 reductio killed the obtuse case and accidentally discovered the acute one.' },
        { term: 'the three hypotheses', def: 'Saccheri\u2019s trichotomy for the summit angles: H I right (summit = base, Euclidean), H II obtuse (summit < base, killed by genuine contradiction with the hub), H III acute (summit > base, unkillable in 1733 — the hyperbolic world of 11.3). The second dial agrees: obtuse summit angles come with summit SHORTER than the base (elliptic witness: 51.3178125° < 60°, angles 120.0000000°), acute with summit LONGER (hyperbolic witness: 12.6094195 > 6).' },
        { term: 'Lambert quadrilateral', def: 'Three right angles, the fourth free — half of a Saccheri quadrilateral cut through the midpoints of base and summit. The fourth angle inherits the trichotomy (right, obtuse, acute); in the rectangle case the 3-by-4 half of the 6-by-4 witness has diagonal √(9 + 16) = 5 exactly and fourth angle 90.0000000° (cos = 0). Lambert\u2019s 1766 manuscript ran the census further: in the acute case the angle deficit would fix an ABSOLUTE unit of length — named here, proved nowhere.' },
        { term: 'equidistant line and the hypercycle', def: 'The claim that the points at fixed distance d from a line form a line. Euclidean truth: the drops all measure exactly d (three witnesses at d = 3; the contrast point at height 2.0833333 fails by the gap 0.9166667 — membership is pointwise). Hyperbolic failure: the constant-distance set is the hypercycle, a bowed curve — and that failure is precisely what makes the form EQUIVALENT to P5 rather than a hub theorem. The oldest circular proof in the book smuggles this form to prove the very postulate it is equivalent to.' },
      ],
    },
    {
      kind: 'para',
      text: 'The map, walked one last time. Five forms of one postulate — the transversal trigger with its deficit, Playfair\u2019s exactly-one, the angle-sum 180°, Saccheri\u2019s right summit angles, the equidistant line — hang on one hub of P5-free machinery, and the edges between them are proved implications, not vibes. Proved here in full: the fifth postulate forces Playfair\u2019s uniqueness (the perpendicular escapes at interior sum exactly 180°; every lean ψ < 90° fires with deficit 90° − ψ and meets at FM = d·tanψ — 0.8038476, 1.7320508, 3.0000000, 5.1961524 at d = 3 — and the escape ψ = 90° happens once); and the Saccheri symmetry census (summit angles EQUAL by SSS with no postulate, 90.0000000° in the rectangle case on diagonals √52 = 7.2111026). Verified here by computation: three triangle witnesses at 180.0000000°, the rectangle gallery at 90.0000000°, the non-Euclidean summit dial (51.3178125° against 60° on the sphere; 12.6094195 against 6 in the hyperbolic world). Named and flagged, proofs owed to later lessons: the full equivalence chain, Lambert\u2019s absolute length, the hypercycle. What the lesson buys is a discipline, not just a roster: when a sentence claims to be the parallel postulate in other clothes, ask which edges on the map carry it — both directions — and refuse the impostors the hub already proves or already kills. 11.2 rebuilds the rulebook the map is drawn on; 11.3 opens the door the acute hypothesis was trying to hold shut. The map travels with you; the door is next.',
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
