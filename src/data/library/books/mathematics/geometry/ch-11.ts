import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 11 "Proof, the Postulates and the Non-Euclidean
 * Door" (CLOSED COMPLETE by RUN 145, 2026-12-04 — the maths lane,
 * whole-chapter cadence across the run-143/144/145 arc — three seats).
 *
 * The three seats: 11.1 'Equivalent Forms of the Parallel Postulate'
 * (geo111 — the RUN 143 staged stray, validated ALL GREEN at RUN 144:
 * v-geo111 117/0, 14,538 words, quiz 40213); 11.2 "Hilbert's Axioms:
 * the Full Rulebook" (geo112 — the RUN 143 stray completed at
 * RUN 144/145: v-geo112 120/0, quiz 12043, the Townsend-1902 census
 * 7+5+1+6+1 = 20 byte-pinned against the book's own CONTENTS); 11.3
 * 'The Non-Euclidean Door: when Parallel Lines Misbehave' (geo113 —
 * validated RUN 144: v-geo113 114/0, 13,782 words, quiz 34102, the
 * witness-triangle chain 0.4899573 rad = π/2 − 2·arctan(3/5) exact).
 * The reference-scan-first pass (v9.2 amendment 9, the RUN 143 debt
 * paid at RUN 145) is banked in docs/research/GEO_CH11_MASTER_PLAN.md
 * + SOURCE_LOG: the Townsend 1902 census verified verbatim (Group III
 * = Axiom of Parallels, IV = congruence — the English printing's own
 * order), the completeness axiom's French-translation provenance and
 * Hilbert's "no use will be made" sentence, Moore 1902's redundancy
 * proof + the Pasch II.5→II.4 renumbering, the Poincaré disk machine
 * cosh d = 1 + 2|z−w|²/((1−|z|²)(1−|w|²)), Girard's excess law, and
 * the Saccheri/Playfair/Legendre/Gauss/Bolyai/Lobachevsky/Beltrami/
 * Klein record. STUDY-NEVER-REPRODUCE absolute: every roster, witness,
 * figure, exercise and quiz item below is OUR OWN, engine-pinned in
 * scripts/verify-book5-ch11.ts (which re-runs the verify-first
 * harnesses against THIS file and closes with the CLOSED chapter
 * census).
 */
/* ================================================================== */
/* lesson 11.1 — from docs/research/geo-ch11-wip/part-geo111.ts            */
/* ================================================================== */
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
  `<text x="${x}" y="${y}" font-family="${f111}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
  parts.push(geo111Txt(90, 96, 'm — the ONE parallel: interior sum 90° + 90° = 180°, the postulate is silent', 11, c111.green, 'start', '700'))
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
  parts.push(geo111Txt(343, 174, '60°', 11, c111.faint, 'start', '700'))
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
  parts.push(geo111Txt(306, 236, 'AD = BC = √52 = 7.2111026', 10.5, c111.teal, 'middle', '700'))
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
  for (const x of xs) {
    parts.push(geo111Line(x, ym, x, yl, c111.teal, 1.8, '4 3'))
    parts.push(geo111RA(x, yl, 0, -1, 1, 0, 8, c111.red))
    parts.push(geo111Dot(x, ym, c111.green, 4.5))
    parts.push(geo111Txt(x + 8, (ym + yl) / 2 + 4, 'd = 3', 10.5, c111.teal, 'start', '700'))
  }
  // annotation drawn AFTER the dots/drops so its halo interrupts them
  parts.push(geo111Txt(88, 232, 'the set of points at distance d = 3 — the line m, parallel to ℓ', 11, c111.green, 'start', '700'))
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
  parts.push(geo111Txt(60, 306, 'the axis line ℓ', 11, c111.ink, 'start', '700'))
  // the Euclidean equidistant set: flat, straight
  parts.push(geo111Line(100, 218, 660, 218, c111.green, 2.4, '7 5'))
  parts.push(geo111Txt(150, 190, 'Euclidean equidistant set:', 10.5, c111.green, 'start', '700'))
  parts.push(geo111Txt(150, 204, 'a straight line — the parallel at distance d', 10, c111.green, 'start'))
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

/* ================================================================== */
/* lesson 11.2 — from docs/research/geo-ch11-wip/part-geo112.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — violet family,      */
/* hue-shifted to the axioms-and-proof chapter)                        */
/* ------------------------------------------------------------------ */
const c112 = {
  ink: '#4c1d95', // primary text — deep violet ink
  mid: '#7c3aed', // mid violet — groups, shapes, structure
  teal: '#0f766e', // primitives, secondary structure
  amber: '#b45309', // counts, key values, the census
  orange: '#c2410c', // highlights, forced crossings
  red: '#b91c1c', // gaps, silent moves, warnings
  green: '#15803d', // patches, verdicts, the honest yes
  panel: '#ede9fe', // violet tinted fill
  panel2: '#fce7f3', // pink tinted fill
  sep: '#ddd6fe', // light separators
  faint: '#c4b5fd', // faint guides, dashed sweeps
  white: '#ffffff',
  paper: '#f5f3ff',
} // mid violet — axiom groups, structure
const f112 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo112 SVG helpers (plain text only — no $, minus is U+2212;        */
/* every figure ships role="img" + <title> + <desc>)                   */
/* ------------------------------------------------------------------ */
const geo112Txt = (
  x: number, y: number, s: string,
  size = 13, color = c112.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${f112}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo112Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c112.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo112Dot = (x: number, y: number, color = c112.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo112Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo112Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo112Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill = 'none', fillOp = 0, stroke = c112.mid, sw = 2.4, dash = '',
): string =>
  `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo112Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo112Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const geo112Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — the Euclid-gap census: the Elements’ five          */
/* postulates + two silent moves vs the 1899 rulebook’s five groups    */
/* (group counts 7, 5, 1, 6, 1 as verified in the 1902 Townsend        */
/* translation’s own page-3 listing)                                   */
/* ------------------------------------------------------------------ */
const geo112B1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo112Txt(320, 22, 'EUCLID’S FIVE POSTULATES — AND THE MOVES THEY NEVER LICENSED', 13, c112.ink, 'middle', '700'))
  // left column: the Elements
  parts.push(geo112Txt(160, 50, 'THE ELEMENTS (c. 300 BC)', 12.5, c112.mid, 'middle', '700'))
  const posts = [
    ['P1 — a straight line through any two points', c112.panel],
    ['P2 — produce a line further, same straight line', c112.panel],
    ['P3 — a circle at any centre, any radius', c112.panel],
    ['P4 — all right angles equal one another', c112.panel],
    ['P5 — the fifth: the two lines meet on that side', c112.panel],
  ]
  posts.forEach(([label, fill], k) => {
    const y = 62 + k * 33
    parts.push(geo112Rect(40, y, 240, 28, String(fill), 0.9, c112.mid, 1.8))
    parts.push(geo112Txt(160, y + 18.5, label, 10.5, c112.ink, 'middle'))
  })
  parts.push(geo112Rect(40, 232, 240, 40, c112.panel2, 0.95, c112.red, 2))
  parts.push(geo112Txt(160, 248, 'SILENT MOVE — betweenness:', 10.5, c112.red, 'middle', '700'))
  parts.push(geo112Txt(160, 262, 'a line entering a triangle leaves a side', 10, c112.ink, 'middle'))
  parts.push(geo112Rect(40, 280, 240, 40, c112.panel2, 0.95, c112.red, 2))
  parts.push(geo112Txt(160, 296, 'SILENT MOVE — superposition:', 10.5, c112.red, 'middle', '700'))
  parts.push(geo112Txt(160, 310, 'slide a figure, coincide it — never licensed', 10, c112.ink, 'middle'))
  parts.push(geo112Txt(160, 340, 'and the definitions define nothing:', 10.5, c112.teal, 'middle'))
  parts.push(geo112Txt(160, 354, '“a point is that which has no part”', 10.5, c112.teal, 'middle', '700'))
  // arrows from the two silent moves to their patching groups
  parts.push(geo112Line(282, 252, 356, 178, c112.orange, 2.4))
  parts.push(geo112Head(356, 178, 12, c112.orange))
  parts.push(geo112Line(282, 300, 356, 208, c112.orange, 2.4))
  parts.push(geo112Head(356, 208, 14, c112.orange))
  // right column: the rulebook
  parts.push(geo112Txt(480, 50, 'THE RULEBOOK (1899) — FIVE GROUPS', 12.5, c112.mid, 'middle', '700'))
  const groups = [
    ['I  ·  incidence — 7 axioms', c112.teal],
    ['II ·  order (betweenness) — 5 axioms', c112.green],
    ['III ·  parallels (Euclid’s own) — 1 axiom', c112.amber],
    ['IV ·  congruence — 6 axioms', c112.orange],
    ['V  ·  continuity (Archimedes) — 1 axiom', c112.red],
  ]
  groups.forEach(([label, col], k) => {
    const y = 62 + k * 33
    parts.push(geo112Rect(360, y, 240, 28, c112.paper, 0.95, String(col), 2.2))
    parts.push(geo112Txt(480, y + 18.5, label, 10.5, String(col), 'middle', '700'))
  })
  parts.push(geo112Txt(360, 232, 'each group patches a silent move', 10, c112.teal, 'start'))
  parts.push(geo112Txt(480, 258, 'census: 7 + 5 + 1 + 6 + 1 = 20 axioms', 11.5, c112.amber, 'middle', '700'))
  parts.push(geo112Txt(480, 276, '+ the completeness remark (French, 1900)', 10, c112.ink, 'middle'))
  parts.push(geo112Line(60, 372, 580, 372, c112.sep, 1.6))
  parts.push(geo112Txt(320, 392, 'the rulebook’s job: nothing gets used that is not either proved or postulated', 12, c112.ink))
  return geo112Svg(640, 412, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — the six primitives: three terms, three relations;  */
/* the drawn between-point is the exact midpoint of the drawn segment  */
/* ------------------------------------------------------------------ */
const geo112B2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo112Txt(320, 22, 'SIX PRIMITIVES — NO DEFINITIONS, ONLY AXIOMS', 13, c112.ink, 'middle', '700'))
  // left scene: incidence + betweenness on a true line
  parts.push(geo112Txt(190, 50, 'lies on  ·  between', 12, c112.teal, 'middle', '700'))
  parts.push(geo112Ell(190, 196, 148, 84, c112.panel, 0.55, c112.faint, 2))
  parts.push(geo112Txt(56, 132, 'plane α', 11, c112.mid, 'start'))
  const ax = 80, ay = 246, bx = 310, by = 148
  const px = (ax + bx) / 2, py = (ay + by) / 2 // exact midpoint (195, 197)
  parts.push(geo112Line(ax, ay, bx, by, c112.mid, 3))
  parts.push(geo112Dot(ax, ay, c112.ink, 4.5), geo112Dot(px, py, c112.orange, 4.5), geo112Dot(bx, by, c112.ink, 4.5))
  parts.push(geo112Txt(ax - 6, ay + 18, 'A', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(px + 2, py - 12, 'P', 12, c112.orange, 'start', '700'))
  parts.push(geo112Txt(bx + 8, by - 6, 'B', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(330, 118, 'line a', 11.5, c112.mid, 'end', '700'))
  parts.push(geo112Txt(190, 292, 'P lies BETWEEN A and B (order axiom II.3)', 10.5, c112.orange))
  // right scene: congruence as a relation, not a motion
  parts.push(geo112Txt(470, 50, 'congruent', 12, c112.teal, 'middle', '700'))
  const sx = 60, sy = 96 // segment offsets (dx, dy) = (130, −60), reused verbatim
  parts.push(geo112Line(sx, sy + 190, sx + 130, sy + 130, c112.ink, 3))
  parts.push(geo112Line(sx + 60, sy + 131, sx + 70, sy + 145, c112.ink, 2.2))
  parts.push(geo112Dot(sx, sy + 190, c112.ink, 4), geo112Dot(sx + 130, sy + 130, c112.ink, 4))
  parts.push(geo112Txt(sx - 8, sy + 206, 'A', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(sx + 138, sy + 126, 'B', 12, c112.ink, 'middle', '700'))
  const tx = 360, ty = 96
  parts.push(geo112Line(tx, ty + 190, tx + 130, ty + 130, c112.ink, 3))
  parts.push(geo112Line(tx + 60, ty + 131, tx + 70, ty + 145, c112.ink, 2.2))
  parts.push(geo112Dot(tx, ty + 190, c112.ink, 4), geo112Dot(tx + 130, ty + 130, c112.ink, 4))
  parts.push(geo112Txt(tx - 8, ty + 206, 'A′', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(tx + 138, ty + 126, 'B′', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(320, 200, '≅', 17, c112.amber, 'middle', '700'))
  parts.push(geo112Txt(470, 292, 'AB ≅ A′B′ — a RELATION the axioms govern', 10.5, c112.amber))
  parts.push(geo112Txt(470, 306, '(both offsets: (130, −60))', 10, c112.teal))
  // bottom strip: the census of primitives
  parts.push(geo112Line(50, 322, 590, 322, c112.sep, 1.6))
  parts.push(geo112Txt(320, 342, 'UNDEFINED TERMS:   point  ·  line  ·  plane', 12.5, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(320, 360, 'UNDEFINED RELATIONS:   lies on  ·  between  ·  congruent', 12.5, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(320, 378, 'nothing is defined — the axioms are their only job description', 11.5, c112.teal))
  return geo112Svg(640, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the five-group census as stacked bars, drawn to    */
/* scale at 26 px per axiom: 7, 5, 1, 6, 1 (the 1902 page-3 census)    */
/* ------------------------------------------------------------------ */
const geo112B3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const u = 26 // px per axiom — the bars are the counts, to scale
  const rows: Array<[string, number, string, string]> = [
    ['I · incidence', 7, c112.teal, 'connection — who lies on what'],
    ['II · order', 5, c112.green, 'betweenness on the line'],
    ['III · parallels', 1, c112.amber, 'the one hinge axiom'],
    ['IV · congruence', 6, c112.orange, 'compare without motion'],
    ['V · continuity', 1, c112.red, 'length and limits'],
  ]
  parts.push(geo112Txt(320, 22, 'THE CENSUS, AS THE 1902 TOWNSEND EDITION LISTS IT', 13, c112.ink, 'middle', '700'))
  rows.forEach(([label, n, col, job], k) => {
    const y = 58 + k * 48
    parts.push(geo112Txt(40, y + 19, label, 11.5, c112.mid, 'start', '700'))
    parts.push(geo112Rect(170, y + 2, n * u, 24, c112.panel, 0.9, String(col), 2.2))
    parts.push(geo112Txt(170 + n * u + 8, y + 19, String(n), 12.5, String(col), 'start', '700'))
    parts.push(geo112Txt(170 + n * u + 42, y + 19, job, 10.5, c112.ink, 'start'))
  })
  parts.push(geo112Line(50, 300, 590, 300, c112.sep, 1.6))
  parts.push(geo112Txt(320, 322, '7 + 5 + 1 + 6 + 1 = 20 numbered axioms — the authorised 1902 translation’s own census', 12, c112.amber, 'middle', '700'))
  parts.push(geo112Txt(320, 340, '+ the completeness remark → 21 counting it; modern regrouping: 8 + 4 + 6 + 1 + 2 = 21', 11.5, c112.ink))
  parts.push(geo112Txt(320, 358, 'one 1899 axiom was later deleted (E. H. Moore, 1902) and Pasch moved from II.5 to II.4', 10.5, c112.teal))
  return geo112Svg(640, 378, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the Pasch scenario, true to scale.                 */
/* A(100,320) B(520,320) C(300,90); line ℓ enters AB at P(210,320),    */
/* exits AC at Q = A + 0.55(C−A) = (210, 193.5); it would meet LINE BC */
/* only at parameter s = 310/220 = 1.409… > 1 — beyond C, so no exit   */
/* through side BC. Line ℓ′ enters AB at P′(380,320) and exits BC at   */
/* its midpoint Q′ = B + 0.5(C−B) = (410, 205); it would meet LINE AC  */
/* only at t = 2 > 1 — beyond C, so no exit through side AC.           */
/* ------------------------------------------------------------------ */
const geo112B4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const A: [number, number] = [100, 320]
  const B: [number, number] = [520, 320]
  const C: [number, number] = [300, 90]
  const qT = 0.55
  const Q: [number, number] = [A[0] + qT * (C[0] - A[0]), A[1] + qT * (C[1] - A[1])]
  const sBC = (B[0] - 210) / (B[0] - C[0]) // 1.4090909… — beyond C
  const Q2: [number, number] = [B[0] - 0.5 * (B[0] - C[0]), B[1] - 0.5 * (B[1] - C[1])]
  parts.push(geo112Txt(320, 22, 'PASCH’S AXIOM II.5 — ENTER ONE SIDE, EXIT ONE OF THE OTHER TWO', 13, c112.ink, 'middle', '700'))
  parts.push(geo112Poly([A, B, C], c112.panel, 0.45, c112.mid, 3))
  // line ℓ (orange): P on AB → Q on AC, extended past Q to (210, 80)
  parts.push(geo112Line(210, 326, 210, 80, c112.orange, 3))
  parts.push(geo112Head(210, 80, -90, c112.orange))
  // line ℓ′ (teal): P′ on AB → Q′ on BC, extended past Q′
  parts.push(geo112Line(380, 326, 380 + 30 * 1.45, 320 - 115 * 1.45, c112.teal, 3))
  parts.push(geo112Head(380 + 30 * 1.45, 320 - 115 * 1.45, Math.atan2(-115, 30) * 180 / Math.PI, c112.teal))
  // vertices and witnesses
  parts.push(geo112Dot(A[0], A[1], c112.ink, 4.5), geo112Dot(B[0], B[1], c112.ink, 4.5), geo112Dot(C[0], C[1], c112.ink, 4.5))
  parts.push(geo112Dot(210, A[1], c112.orange, 5), geo112Dot(Q[0], Q[1], c112.orange, 5))
  parts.push(geo112Dot(380, A[1], c112.teal, 5), geo112Dot(Q2[0], Q2[1], c112.teal, 5))
  parts.push(geo112Txt(A[0] - 10, A[1] + 18, 'A', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(B[0] + 4, B[1] + 18, 'B', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(C[0], C[1] - 12, 'C', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(202, A[1] + 18, 'P enters AB', 10.5, c112.orange, 'end', '700'))
  parts.push(geo112Txt(222, Q[1] - 4, 'Q exits AC', 10.5, c112.orange, 'start', '700'))
  parts.push(geo112Txt(372, A[1] + 18, 'P′ enters AB', 10.5, c112.teal, 'end', '700'))
  parts.push(geo112Txt(424, Q2[1] + 18, 'Q′ exits BC', 10.5, c112.teal, 'start', '700'))
  parts.push(geo112Txt(320, 356, `line ℓ: its meeting with LINE BC sits at s = ${sBC.toFixed(4)} > 1 — beyond C, so side BC is untouched`, 11, c112.orange))
  parts.push(geo112Txt(320, 374, 'line ℓ′: the exit lands ON side BC, at the midpoint Q′ — the axiom’s other allowed door', 11, c112.teal))
  parts.push(geo112Line(60, 388, 580, 388, c112.sep, 1.6))
  parts.push(geo112Txt(320, 404, 'Euclid stepped across triangle interiors a hundred times', 11.5, c112.ink))
  parts.push(geo112Txt(320, 421, 'Pasch (1882) named the rule; Hilbert postulated it as II.5', 11.5, c112.ink))
  return geo112Svg(640, 436, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — superposition replaced by axioms. Two congruent    */
/* triangles drawn with EXACT equal sides: ABC legs 170 and 150 px;    */
/* A′B′C′ the same legs rotated by 25° about A′ (rotation preserves    */
/* lengths). The dashed ghost is the old proof’s silent slide.         */
/* ------------------------------------------------------------------ */
const geo112B5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const A: [number, number] = [90, 300]
  const B: [number, number] = [260, 300]
  const C: [number, number] = [90, 150]
  const A2: [number, number] = [430, 290]
  const rot = (25 * Math.PI) / 180
  const B2: [number, number] = [A2[0] + 170 * Math.cos(-rot), A2[1] + 170 * Math.sin(-rot)]
  const C2: [number, number] = [A2[0] + 150 * Math.cos(-115 * Math.PI / 180), A2[1] + 150 * Math.sin(-115 * Math.PI / 180)]
  const gh: [number, number] = [A[0] + (B2[0] - A2[0]), A[1] + (B2[1] - A2[1])]
  const gc: [number, number] = [A[0] + (C2[0] - A2[0]), A[1] + (C2[1] - A2[1])]
  parts.push(geo112Txt(320, 22, 'SUPERPOSITION, LEGISLATED — THE MOVE BECOMES SIX AXIOMS', 13, c112.ink, 'middle', '700'))
  // the ghost slide first (dashed, under everything)
  parts.push(geo112Poly([A, gh, gc], c112.panel2, 0.35, c112.red, 2, '6 5'))
  parts.push(geo112Txt(196, 108, 'the silent slide (common notion 4)', 10.5, c112.red, 'start'))
  parts.push(geo112Txt(196, 122, '— used by I.4, licensed by nothing', 10.5, c112.red, 'start'))
  // the two triangles
  parts.push(geo112Poly([A, B, C], c112.panel, 0.6, c112.mid, 3))
  parts.push(geo112Poly([A2, B2, C2], c112.panel, 0.6, c112.teal, 3))
  parts.push(geo112Dot(A[0], A[1], c112.ink, 4), geo112Dot(B[0], B[1], c112.ink, 4), geo112Dot(C[0], C[1], c112.ink, 4))
  parts.push(geo112Dot(A2[0], A2[1], c112.ink, 4), geo112Dot(B2[0], B2[1], c112.ink, 4), geo112Dot(C2[0], C2[1], c112.ink, 4))
  parts.push(geo112Txt(76, 316, 'A', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(268, 316, 'B', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(76, 142, 'C', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(424, 300, 'A′', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(B2[0] + 10, B2[1] - 8, 'B′', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(C2[0] - 6, C2[1] - 10, 'C′', 12, c112.ink, 'middle', '700'))
  // congruence arrows between the pairs
  parts.push(geo112Line(175, 340, 505, 262, c112.amber, 2.4))
  parts.push(geo112Head(505, 262, Math.atan2(-78, 330) * 180 / Math.PI, c112.amber))
  parts.push(geo112Txt(340, 348, 'AB ≅ A′B′ (axiom IV.1 lays it off — existence and uniqueness)', 10.5, c112.amber, 'middle'))
  parts.push(geo112Line(52, 226, 350, 226, c112.orange, 2.4))
  parts.push(geo112Head(350, 226, 0, c112.orange))
  parts.push('<text x="200" y="216" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="10.5" fill="#c2410c" text-anchor="middle" font-weight="600" stroke="#ffffff" stroke-width="3.5" paint-order="stroke">AC ≅ A′C′ (same axiom, other side)</text>')
  // included angles at A and A′
  parts.push(geo112Arc(A[0], A[1], 34, -Math.PI / 2, 0, c112.red, 2.4))
  parts.push(geo112Arc(A2[0], A2[1], 34, (-115 * Math.PI) / 180, (-25 * Math.PI) / 180, c112.red, 2.4))
  parts.push('<text x="140" y="256" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="10.5" fill="#b91c1c" text-anchor="middle" font-weight="600" stroke="#ffffff" stroke-width="3.5" paint-order="stroke">∠A ≅ ∠A′ (IV.4 lays it off,</text>')
  parts.push('<text x="140" y="271" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="10.5" fill="#b91c1c" text-anchor="middle" font-weight="600" stroke="#ffffff" stroke-width="3.5" paint-order="stroke">IV.6 reads the consequences)</text>')
  parts.push(geo112Line(60, 362, 580, 362, c112.sep, 1.6))
  parts.push(geo112Txt(320, 382, 'IV.2 and IV.5 say congruence transfers; IV.3 adds segments; IV.6 is SAS without the slide', 11.5, c112.ink))
  return geo112Svg(640, 402, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the parallel axiom’s seat: the one-axiom group.    */
/* Left: the scene through P(170,140) against line a (y = 250): the    */
/* crossing line hits a at (240,250); the parallel is exactly horizontal */
/* Right: the census bars at 14 px/axiom with group III highlighted     */
/* ------------------------------------------------------------------ */
const geo112B6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo112Txt(320, 22, 'ONE AXIOM, WHOLE GROUP III — THE RULEBOOK’S HINGE', 13, c112.ink, 'middle', '700'))
  // left panel: the parallel scene
  parts.push(geo112Txt(165, 50, 'through P, against line a', 12, c112.teal, 'middle', '700'))
  parts.push(geo112Line(60, 250, 300, 250, c112.ink, 3))
  parts.push(geo112Txt(60, 268, 'line a', 11.5, c112.ink, 'start', '700'))
  parts.push(geo112Dot(170, 140, c112.red, 4.5))
  parts.push(geo112Txt(180, 132, 'P', 12, c112.red, 'start', '700'))
  parts.push(geo112Line(170, 140, 252, 250, c112.orange, 2.6))
  parts.push(geo112Dot(252, 250, c112.orange, 4.5))
  parts.push(geo112Txt(258, 262, 'm — crosses a', 10.5, c112.orange, 'start', '700'))
  parts.push(geo112Line(96, 140, 296, 140, c112.amber, 2.6))
  parts.push(geo112Txt(296, 118, 'the parallel — never meets a', 10.5, c112.amber, 'end', '700'))
  parts.push(geo112Txt(165, 300, 'axiom III: exactly one such parallel —', 10.5, c112.ink))
  parts.push(geo112Txt(165, 314, 'a second non-crossing line is forbidden', 10.5, c112.ink))
  // right panel: the census with III highlighted
  parts.push(geo112Txt(475, 50, 'its seat in the census', 12, c112.teal, 'middle', '700'))
  const rows: Array<[string, number, string]> = [
    ['I', 7, c112.faint],
    ['II', 5, c112.faint],
    ['III', 1, c112.amber],
    ['IV', 6, c112.faint],
    ['V', 1, c112.faint],
  ]
  rows.forEach(([label, n, col], k) => {
    const y = 66 + k * 40
    parts.push(geo112Txt(362, y + 16, label, 11.5, String(col) === c112.amber ? c112.amber : c112.sep, 'start', '700'))
    parts.push(geo112Rect(388, y + 2, n * 14, 20, c112.panel, 0.9, String(col), String(col) === c112.amber ? 2.6 : 1.6))
    parts.push(geo112Txt(388 + n * 14 + 8, y + 16, String(n), 11.5, String(col) === c112.amber ? c112.amber : c112.sep, 'start', '700'))
  })
  parts.push(geo112Txt(475, 262, 'the single amber bar: group III in full', 10.5, c112.amber, 'middle', '700'))
  parts.push(geo112Line(350, 282, 600, 282, c112.sep, 1.6))
  parts.push(geo112Txt(475, 302, '7 + 5 + 1 + 6 + 1 = 20; deny the 1 and the world', 11, c112.ink, 'middle'))
  parts.push(geo112Txt(475, 318, 'changes — that denial is Lesson 11.3’s door', 11, c112.ink, 'middle'))
  parts.push(geo112Line(50, 336, 590, 336, c112.sep, 1.6))
  parts.push(geo112Txt(320, 358, 'the only one-member group: Euclid’s own fifth — exams quiz it, 11.3 denies it', 11.5, c112.ink))
  return geo112Svg(640, 378, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — the Archimedes ladder, true to scale: unit steps   */
/* s = 1 at 64 px per unit climbing from origin O(70, 230) against     */
/* bound B = 7.3 (x = 537.2); the 8th rung passes the bound, the 7th   */
/* does not — minimal n = floor(B/s) + 1                               */
/* ------------------------------------------------------------------ */
const geo112B7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const x0 = 70, y0 = 230, k = 64
  const B = 7.3, s = 1
  const nMin = Math.floor(B / s) + 1 // 8
  parts.push(geo112Txt(320, 22, 'AXIOM V (ARCHIMEDES) — UNIT STEPS CLIMB PAST ANY BOUND', 13, c112.ink, 'middle', '700'))
  // the number line and the bound
  parts.push(geo112Line(40, y0, 610, y0, c112.ink, 3))
  parts.push(geo112Head(610, y0, 0, c112.ink))
  parts.push(geo112Line(x0 + B * k, 118, x0 + B * k, y0 + 34, c112.red, 2.4, '5 4'))
  parts.push(geo112Txt(x0 + B * k, 106, 'the bound B = 7.3', 11.5, c112.red, 'middle', '700'))
  // the ladder: 8 unit steps as chained semicircle rungs
  for (let n = 1; n <= nMin; n++) {
    const cx = x0 + (n - 1) * k + k / 2
    parts.push(geo112Arc(cx, y0, k / 2, Math.PI, 0, n < nMin ? c112.amber : c112.green, n < nMin ? 2.4 : 3))
    parts.push(geo112Line(x0 + n * k, y0 - 7, x0 + n * k, y0 + 7, c112.mid, 2))
    parts.push(geo112Dot(x0 + n * k, y0, c112.mid, 3.4))
  }
  parts.push(geo112Dot(x0, y0, c112.ink, 4.5))
  parts.push(geo112Txt(x0, y0 + 24, 'O', 11.5, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(x0 + 7 * k, y0 + 46, '7·s = 7 < 7.3 — short', 11, c112.amber, 'middle', '700'))
  parts.push(geo112Txt(x0 + 8 * k - 26, y0 + 64, '8·s = 8 > 7.3 — past', 11, c112.green, 'middle', '700'))
  // witnesses table
  parts.push(geo112Line(50, 300, 590, 300, c112.sep, 1.6))
  parts.push(geo112Txt(320, 322, 'minimal n with n·s > B: s = 1 → 8 · s = 0.5 → 15 · s = 2 → 4 (always B = 7.3)', 11.5, c112.amber, 'middle', '700'))
  parts.push(geo112Txt(320, 340, 'no bound is safe, no step too small — the whole of axiom V, 1902 edition', 11.5, c112.ink))
  parts.push(geo112Txt(320, 358, 'completeness (V.2, from the French translation of 1900) adds the no-holes clause — see Section 5', 10.5, c112.teal))
  return geo112Svg(640, 378, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B8 — the model map: what a model certifies. Rows are    */
/* models (or the deleted axiom), columns the five groups + the        */
/* completeness seal. ✓ = satisfied, ✗ = denied, · = not applicable    */
/* ------------------------------------------------------------------ */
const geo112B8 = (title: string, desc: string): string => {
  const parts: string[] = []
  const colX = [210, 280, 350, 420, 490, 560]
  const heads = ['I', 'II', 'III', 'IV', 'V', 'compl']
  parts.push(geo112Txt(320, 22, 'THE MODEL MAP — WHAT ONE MODEL CAN CERTIFY', 13, c112.ink, 'middle', '700'))
  heads.forEach((hd, j) => parts.push(geo112Txt(colX[j], 52, hd, 12, c112.mid, 'middle', '700')))
  const rows: Array<[string, Array<[string, string]>]> = [
    ['arithmetic model Ω', [['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✗', c112.red]]],
    ['the real plane ℝ²', [['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✓', c112.green]]],
    ['deny-the-fifth plane', [['✓', c112.green], ['✓', c112.green], ['✗', c112.red], ['✓', c112.green], ['✓', c112.green], ['·', c112.teal]]],
  ]
  rows.forEach(([label, cells], i) => {
    const y = 78 + i * 58
    parts.push(geo112Txt(40, y + 18, label, 10.5, c112.ink, 'start'))
    cells.forEach(([mk, col], j) => {
      parts.push(geo112Rect(colX[j] - 24, y, 48, 34, c112.paper, 0.95, String(col), 1.8))
      parts.push(geo112Txt(colX[j], y + 22, mk, 14, String(col), 'middle', '700'))
    })
  })
  parts.push(geo112Rect(40, 258, 560, 40, c112.panel2, 0.95, c112.orange, 2))
  parts.push(geo112Txt(320, 276, 'the deleted axiom row: 1899’s four-point II.4 — proved redundant by E. H. Moore (1902),', 10.5, c112.orange, 'middle', '700'))
  parts.push(geo112Txt(320, 290, 'deleted from later editions: an axiom that follows from its siblings is not needed as an axiom', 10.5, c112.orange, 'middle'))
  parts.push(geo112Line(50, 318, 590, 318, c112.sep, 1.6))
  parts.push(geo112Txt(320, 340, 'consistency: ONE model satisfying ALL groups (ℝ²; or Ω for groups I–IV + Archimedes)', 11.5, c112.green, 'middle', '700'))
  parts.push(geo112Txt(320, 358, 'independence: ONE model satisfying all BUT one', 11, c112.ink))
  parts.push(geo112Txt(320, 374, '(Ω misses π: completeness unprovable; 11.3 tours deny-the-fifth)', 11, c112.ink))
  parts.push(geo112Txt(320, 392, 'stated here, toured in 11.3 — the door is one axiom away', 10.5, c112.teal))
  return geo112Svg(640, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B9 — the rulebook at a glance: all five groups with     */
/* their axioms as the 1902 edition numbers them (I.1–I.7, II.1–II.5,  */
/* III, IV.1–IV.6, V), one chip per axiom — the whole shelf visible    */
/* at once                                                             */
/* ------------------------------------------------------------------ */
const geo112B9 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo112Txt(320, 22, 'THE RULEBOOK AT A GLANCE — FIVE GROUPS, TWENTY NUMBERED AXIOMS', 13, c112.ink, 'middle', '700'))
  const cols: Array<[string, string, number, string, string[]]> = [
    ['GROUP I', 'incidence', 88, c112.teal, ['I.1', 'I.2', 'I.3', 'I.4', 'I.5', 'I.6', 'I.7']],
    ['GROUP II', 'betweenness', 204, c112.green, ['II.1', 'II.2', 'II.3', 'II.4', 'II.5']],
    ['GROUP III', 'Euclid’s own fifth', 320, c112.amber, ['III']],
    ['GROUP IV', 'congruence', 436, c112.orange, ['IV.1', 'IV.2', 'IV.3', 'IV.4', 'IV.5', 'IV.6']],
    ['GROUP V', 'Archimedes’ axiom', 552, c112.red, ['V']],
  ]
  cols.forEach(([hd, sub, cx, col, chips]) => {
    parts.push(geo112Rect(cx - 52, 44, 104, 46, c112.panel, 0.75, String(col), 2.2))
    parts.push(geo112Txt(cx, 62, hd, 12, String(col), 'middle', '700'))
    parts.push(geo112Txt(cx, 78, sub, 9.5, c112.ink, 'middle'))
    chips.forEach((chip, k) => {
      const y = 100 + k * 23
      parts.push(geo112Rect(cx - 22, y, 44, 18, c112.paper, 0.95, String(col), 1.6))
      parts.push(geo112Txt(cx, y + 13, chip, 10, String(col), 'middle', '700'))
    })
    parts.push(geo112Txt(cx, 278, `${chips.length} axiom${chips.length === 1 ? '' : 's'}`, 10.5, String(col), 'middle', '700'))
  })
  parts.push(geo112Line(50, 300, 590, 300, c112.sep, 1.6))
  parts.push(geo112Txt(320, 322, '7 + 5 + 1 + 6 + 1 = 20 numbered axioms — the 1902 Townsend listing', 11.5, c112.amber, 'middle', '700'))
  parts.push(geo112Txt(320, 342, 'modern regrouping 8 + 4 + 6 + 1 + 2 = 21 — one rulebook, two honest bookkeepings', 11, c112.ink))
  parts.push(geo112Txt(320, 362, 'each group licenses a move the Elements made silently — the patch map of Section 4', 11, c112.ink))
  parts.push(geo112Txt(320, 384, 'group III holds one axiom — Euclid’s own fifth; deny it and 11.3 opens the door', 11, c112.teal))
  return geo112Svg(640, 408, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the L3 exercise’s Pasch witness, doors         */
/* computed fresh: A(80,360) B(560,360) C(320,120); entry P(248,360)   */
/* is genuine betweenness; the vertical line exits AC at t = 168/240   */
/* = 0.7, Q = (248, 192); its meeting with LINE BC sits at parameter   */
/* s = 312/240 = 1.3 — the point (248, 48), above C, so that door is   */
/* shut                                                                */
/* ------------------------------------------------------------------ */
const geo112S1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const A: [number, number] = [80, 360]
  const B: [number, number] = [560, 360]
  const C: [number, number] = [320, 120]
  parts.push(geo112Txt(320, 22, 'SOLVED: WITNESS TRIANGLE — ONE ENTRY, ONE FORCED EXIT', 13, c112.ink, 'middle', '700'))
  parts.push(geo112Poly([A, B, C], c112.panel, 0.45, c112.mid, 3))
  // the LINE BC extension beyond C, dashed, ending at the shut door (248, 48)
  parts.push(geo112Line(C[0], C[1], 248, 48, c112.red, 2, '5 4'))
  parts.push(`<circle cx="248" cy="48" r="4.5" fill="${c112.white}" stroke="${c112.red}" stroke-width="2"/>`)
  // the entering line: vertical at x = 248, through P down to Q and past
  parts.push(geo112Line(248, 366, 248, 44, c112.orange, 3))
  parts.push(geo112Head(248, 44, -90, c112.orange))
  parts.push(geo112Dot(A[0], A[1], c112.ink, 4.5), geo112Dot(B[0], B[1], c112.ink, 4.5), geo112Dot(C[0], C[1], c112.ink, 4.5))
  parts.push(geo112Dot(248, 360, c112.orange, 5), geo112Dot(248, 192, c112.orange, 5))
  parts.push(geo112Txt(66, 378, 'A', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(572, 378, 'B', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(320, 108, 'C', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(238, 352, 'P (248, 360) enters AB', 10.5, c112.orange, 'end', '700'))
  parts.push(geo112Txt(262, 214, 'Q exits AC at t = 0.7', 10.5, c112.orange, 'start', '700'))
  parts.push(geo112Txt(266, 60, 'LINE BC crossing at s = 1.3 — beyond C: door shut', 10, c112.red, 'start'))
  parts.push(geo112Txt(150, 240, 'side AC', 10, c112.teal, 'middle'))
  parts.push(geo112Txt(470, 240, 'side BC', 10, c112.teal, 'middle'))
  parts.push(geo112Txt(430, 378, 'side AB', 10, c112.teal, 'middle'))
  parts.push(geo112Line(60, 386, 580, 386, c112.sep, 1.6))
  parts.push(geo112Txt(320, 404, 'entry 80 &lt; 248 &lt; 560 · exit Q (248, 192) at t = 0.7 · BC door shut: s = 1.3 > 1', 11, c112.amber, 'middle', '700'))
  parts.push(geo112Txt(320, 422, 'Pasch II.5 forced the exit — computed, not sketched', 11, c112.ink))
  return geo112Svg(640, 434, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the L5 exercise’s Pasch witness with the       */
/* doors reversed: A(60,320) B(540,320) C(300,60); entry P(420,320);   */
/* the AC door is shut (t = 360/240 = 1.5, beyond C) and the exit      */
/* lands ON side BC at its midpoint Q(420, 190), s = 120/240 = 0.5     */
/* ------------------------------------------------------------------ */
const geo112S2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const A: [number, number] = [60, 320]
  const B: [number, number] = [540, 320]
  const C: [number, number] = [300, 60]
  parts.push(geo112Txt(320, 22, 'SOLVED: DOORS REVERSED — THE OTHER EXIT IS CHOSEN', 13, c112.ink, 'middle', '700'))
  parts.push(geo112Poly([A, B, C], c112.panel, 0.45, c112.mid, 3))
  // the LINE AC extension beyond C, dashed, to the shut door
  parts.push(geo112Line(C[0], C[1], 324, 34, c112.red, 2, '5 4'))
  parts.push(`<circle cx="324" cy="34" r="4.5" fill="${c112.white}" stroke="${c112.red}" stroke-width="2"/>`)
  parts.push(geo112Txt(334, 40, 't = 1.5', 10, c112.red, 'start', '700'))
  // the entering line: vertical at x = 420, solid to the exit on BC
  parts.push(geo112Line(420, 326, 420, 184, c112.orange, 3))
  parts.push(geo112Head(420, 184, -90, c112.orange))
  parts.push(geo112Dot(A[0], A[1], c112.ink, 4.5), geo112Dot(B[0], B[1], c112.ink, 4.5), geo112Dot(C[0], C[1], c112.ink, 4.5))
  parts.push(geo112Dot(420, 320, c112.orange, 5), geo112Dot(420, 190, c112.teal, 5))
  parts.push(geo112Txt(408, 344, 'P enters AB', 10.5, c112.orange, 'end', '700'))
  parts.push(geo112Txt(430, 186, 'Q exits BC', 10.5, c112.teal, 'start', '700'))
  parts.push(geo112Txt(430, 202, 'at the midpoint (420, 190)', 10.5, c112.teal, 'start'))
  parts.push(geo112Txt(150, 190, 'side AC', 10, c112.teal, 'middle'))
  parts.push(geo112Txt(330, 150, 'side BC', 10, c112.teal, 'middle'))
  parts.push(geo112Line(60, 356, 580, 356, c112.sep, 1.6))
  parts.push(geo112Txt(320, 376, 'witness: A(60, 320) B(540, 320) C(300, 60) — entry 60 &lt; 420 &lt; 540, doors reversed', 11, c112.amber, 'middle', '700'))
  parts.push(geo112Txt(320, 394, 'AC door shut: t = 1.5 > 1, beyond C · the exit lands ON side BC at s = 0.5 — the midpoint', 11, c112.ink))
  parts.push(geo112Txt(320, 412, 'II.5 kept its promise: one entry, one exit — here through the other door', 11, c112.teal))
  return geo112Svg(640, 426, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the L4 exercise’s congruence transport: the    */
/* 120-160-200 right triangle laid off at A′ with a −30° turn. Legs    */
/* exactly 120 and 160 (rotation preserves what IV.1 and IV.4 lay      */
/* off); the right angle is carried by construction; IV.6 reads the    */
/* hypotenuse B′C′ = 200                                               */
/* ------------------------------------------------------------------ */
const geo112S3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const A: [number, number] = [80, 300]
  const B: [number, number] = [200, 300]
  const C: [number, number] = [80, 140]
  const A2: [number, number] = [400, 290]
  const B2: [number, number] = [A2[0] + 120 * Math.cos(-Math.PI / 6), A2[1] + 120 * Math.sin(-Math.PI / 6)]
  const C2: [number, number] = [A2[0] + 160 * Math.cos((-120 * Math.PI) / 180), A2[1] + 160 * Math.sin((-120 * Math.PI) / 180)]
  parts.push(geo112Txt(320, 22, 'SOLVED: LAYING OFF A CONGRUENT COPY WITH IV.1 AND IV.4 — NO SLIDING', 13, c112.ink, 'middle', '700'))
  parts.push(geo112Poly([A, B, C], c112.panel, 0.6, c112.mid, 3))
  parts.push(`<path d="M 80 286 L 94 286 L 94 300" fill="none" stroke="${c112.red}" stroke-width="2"/>`)
  parts.push(geo112Poly([A2, B2, C2], c112.panel, 0.6, c112.teal, 3))
  // rotated right-angle square at A2: 14 px along each leg direction
  const u: [number, number] = [(B2[0] - A2[0]) / 120, (B2[1] - A2[1]) / 120]
  const v: [number, number] = [(C2[0] - A2[0]) / 160, (C2[1] - A2[1]) / 160]
  const m = 14
  const p1: [number, number] = [A2[0] + m * u[0], A2[1] + m * u[1]]
  const p12: [number, number] = [A2[0] + m * u[0] + m * v[0], A2[1] + m * u[1] + m * v[1]]
  const p2: [number, number] = [A2[0] + m * v[0], A2[1] + m * v[1]]
  parts.push(`<path d="M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L ${p12[0].toFixed(1)} ${p12[1].toFixed(1)} L ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" fill="none" stroke="${c112.red}" stroke-width="2"/>`)
  parts.push(geo112Dot(A[0], A[1], c112.ink, 4), geo112Dot(B[0], B[1], c112.ink, 4), geo112Dot(C[0], C[1], c112.ink, 4))
  parts.push(geo112Dot(A2[0], A2[1], c112.ink, 4), geo112Dot(B2[0], B2[1], c112.ink, 4), geo112Dot(C2[0], C2[1], c112.ink, 4))
  parts.push(geo112Txt(66, 316, 'A', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(210, 316, 'B', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(66, 134, 'C', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(140, 320, 'AB = 120', 11, c112.mid, 'middle'))
  parts.push(geo112Txt(72, 222, 'AC = 160', 11, c112.mid, 'end'))
  parts.push(geo112Txt(396, 310, 'A′', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(518, 224, 'B′', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(304, 142, 'C′', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(452, 246, 'A′B′ = 120', 11, c112.teal, 'middle'))
  parts.push(geo112Txt(330, 216, 'A′C′ = 160', 11, c112.teal, 'end'))
  parts.push(geo112Txt(470, 176, 'B′C′ = 200', 11, c112.amber, 'middle', '700'))
  parts.push(geo112Line(60, 352, 580, 352, c112.sep, 1.6))
  parts.push(geo112Txt(320, 372, 'IV.1 lays A′B′ = 120 at −30° (cos 30° = 0.8660254); IV.4 lays the right angle', 11, c112.teal))
  parts.push(geo112Txt(320, 390, 'the legs alone decide nothing about the third side — IV.6 (SAS) reads B′C′ = 200', 11, c112.amber, 'middle', '700'))
  parts.push(geo112Txt(320, 408, 'no motion anywhere — the ghost slide behind Euclid I.4 is retired', 11, c112.ink))
  return geo112Svg(640, 420, title, desc, parts)
}

export const lessonGeo112: Lesson = {
  id: 'geo-hilberts-axioms-the-full-rulebook',
  number: '11.2',
  title: 'Hilbert’s Axioms: the Full Rulebook',
  concepts: ['axiom system', 'incidence', 'betweenness/order', 'congruence', 'continuity', 'completeness', 'independence'],
  objectives: [
    'Name the six primitives of the modern rulebook — point, line, plane, lies on, between, congruent — and state the honest meaning of implicit definition: the axioms, not the dictionary, are the primitives’ only definitions',
    'Recite the five-group census of the 1902 Townsend edition of Hilbert’s Foundations — incidence 7, order 5, parallels 1, congruence 6, continuity 1, totalling 20 numbered axioms — and the modern regrouping 8 + 4 + 6 + 1 + 2 = 21, noting the edition differences honestly (the completeness axiom joined via the French translation; Pasch renumbered; one axiom deleted by Moore in 1902)',
    'Map each hole in Euclid’s Elements to the Hilbert group that patches it: the silent betweenness to Pasch’s order axiom, the silent superposition to the congruence axioms, the fifth postulate to the parallels group, and the length-measurement gap to the continuity group',
    'Walk one patch honestly — the Pasch scenario: a line entering a triangle through one side is forced to exit through one of the other two, with the betweenness verified numerically on the drawn witness',
    'State what the rulebook buys: consistency, demonstrated by the arithmetic model of coordinates built from 1 by +, −, ×, ÷ and square roots; independence, demonstrated by models that satisfy all but one axiom (the model tour itself flagged to Lesson 11.3); and the death of the self-evident ideal',
    'Answer exam-style rulebook questions fluently: which group an axiom belongs to, which gap a group patches, and the census arithmetic that examiners price both with',
  ],
  prerequisites: ['geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-parallel-lines-and-the-fifth-postulate'],
  sources: ['geo-ch11-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening — the rulebook behind the Elements had holes          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The rulebook behind the Elements — and its holes' },
    {
      kind: 'para',
      text: 'Open the Elements at Book I and the architecture looks airtight: twenty-three definitions, five postulates, five common notions, and four hundred and sixty-five propositions that follow from them. Euclid’s five postulates — verified in Lesson 11.1 and in Heath’s translation — state that a straight line can be drawn from any point to any point, that a finite line can be produced further, that a circle can be described at any centre with any radius, that all right angles are equal, and the famous fifth: if a line falling on two lines makes the interior angles on one side less than two right angles, the lines meet on that side when produced. For twenty-two centuries this was the model of rigorous argument. And yet the book runs on fuel it never declares. Its own first definition — a point is that which has no part — defines nothing: it replaces one word with two vaguer ones. Its proofs step across the interiors of triangles, drawing lines that must exit through particular sides, using the word between a hundred times without ever stating what between is. Its congruence arguments slide one triangle onto another and read off the coincidences, licensed only by a common notion — things which coincide with one another equal one another — that quietly assumes sliding cannot change a figure.',
    },
    {
      kind: 'para',
      text: 'None of that made the Elements wrong, and none of it is a fair charge against Euclid the geometer: he was proving theorems, not auditing his own logic. But it does mean the Elements is not a complete rulebook. A rulebook must list every move the game allows, and the Elements uses at least three kinds of move it never legislates: the definitions that define nothing, the betweenness relations the diagrams supply for free, and the superposition arguments that treat motion as innocent. In 1899, David Hilbert — whose work on geometry had, in MacTutor’s words, the greatest influence in that area after Euclid — published the Grundlagen der Geometrie (The Foundations of Geometry) and closed the gap: a list of axioms in five groups, enough in principle to justify every one of those silent moves without looking at a single picture.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The 22-century gap between the Elements and its own rulebook',
      text: 'Euclid compiled the Elements around 300 BC. The first printed edition appeared in 1482; editions multiplied, commentators cleaned the wording, and still nobody had written down the missing rules. Hilbert’s Grundlagen der Geometrie appeared in 1899 — twenty-two centuries later — and did something stricter than repair: it rebuilt the foundation so that nothing needs the picture. The authorised English translation by E. J. Townsend (Open Court, Chicago, 1902) is the edition this lesson audits, and every group count we quote below was read off its own page 3 listing.',
    },
    {
      kind: 'para',
      text: 'This lesson is the audit. We read the rulebook as a rulebook: what its pieces are, how many of them there are, which silent move each one licenses, and what the whole machine then buys you — consistency, independence, and the end of the idea that an axiom must be self-evident to be respectable. The next lesson opens the door the rulebook makes possible: deny one axiom and watch an honest geometry grow on the other side. Lesson 11.1 priced the equivalents of the fifth postulate; this lesson prices the frame that holds all of them.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) The hole of the empty definitions: point as “that which has no part”, line as “breadthless length” — words traded for words, nothing pinned down.',
        '(ii) The hole of the silent betweenness: lines drawn across triangle interiors, exits asserted through particular sides, the word between used everywhere and stated nowhere.',
        '(iii) The hole of silent superposition: congruence proved by sliding figures onto each other under common notion 4, as if motion preserved measure by definition.',
        '(iv) The fix: Hilbert’s five groups — incidence, order, congruence, parallels, continuity — twenty numbered axioms in the 1902 translation, each group a licence for exactly the moves Euclid made without one.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The gap census, drawn as the audit it is. Left: the Elements’ five postulates, followed by the two silent moves the postulates never license — the betweenness move (a line entering a triangle is assumed to leave through a side) and the superposition move (a figure is slid and coincided under common notion 4). Right: the rulebook’s five groups with their counts as the 1902 Townsend translation lists them on its own page 3 — incidence 7, order 5, parallels 1, congruence 6, continuity 1, twenty numbered axioms in all, plus the completeness remark that arrived through the French translation. The orange arrows are this lesson’s patch map: each silent move is licensed by one named group.',
      svg: geo112B1('The Elements’ five postulates beside the two silent moves they never license, and Hilbert’s five axiom groups that patch them', 'Two-column diagram. Left column: the five postulates of Euclid listed as boxes, then two red silent-move boxes for betweenness and superposition, then the empty definition quote, a point is that which has no part. Right column: the five Hilbert groups as boxes with their counts, incidence 7, order 5, parallels 1, congruence 6, continuity 1, summing to 20 numbered axioms plus the completeness remark. Orange arrows run from each silent move to the group that patches it.'),
    },

    /* -------------------------------------------------------------- */
    /* 2. Hilbert’s move — undefined words and a full rulebook          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Hilbert’s move: primitives without definitions, axioms without gaps' },
    {
      kind: 'para',
      text: 'Hilbert’s first move looks like a retreat and is in fact the advance. Where Euclid tried to define point, line and plane — and landed on phrases that define nothing — Hilbert refuses to define them at all. In the Grundlagen the primitives are three systems of things called points, straight lines and planes, together with the relations the axioms will govern: in the 1902 translation’s own words, the relations indicated by such words as “are situated”, “between”, “parallel”, “congruent”, “continuous”. The modern register compresses this to six primitives: three undefined terms — point, line, plane — and three undefined relations — lies on, between, congruent. The parallel relation is not counted separately because it is definable from lies on and between, and continuity is not a relation but a property the last group of axioms forces onto the line. Six words, none of them defined. The axioms then do all the defining: they say what you may do with the primitives, and that — their whole observable behaviour — is what a definition was supposed to deliver.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Undefined terms and implicit definition — the honest one-liner',
      text: 'A primitive (undefined term) is a word the theory never defines; an axiom system defines it implicitly, meaning: the axioms pin down everything the theory will ever say about it, so any object obeying the axioms plays the primitive’s role completely. Nothing mystical hides in the word implicit — it only means the definition is the axiom list itself, read as a job description rather than a dictionary entry.',
    },
    {
      kind: 'para',
      text: 'This is the modern view of what an axiom is, and it is worth stating precisely because exams ask for it. An axiom system does not describe objects; it legislates behaviour. Point, line and plane are not tiny dots, thin threads and flat sheets — they are whatever satisfies the axioms. Hilbert is reported to have put the point bluntly in lectures: one must always be able to say tables, chairs and beer mugs instead of points, lines and planes — the report is a lecture anecdote rather than a line of the Grundlagen, but it states the doctrine exactly: if the axioms hold, the theory holds, whatever the things are called. The geometry has left the diagram and moved into the sentence. A figure can now only illustrate the theory; it can never be the evidence for it — which is precisely the standard Euclid’s diagram-dependent moves could not meet.',
    },
    {
      kind: 'figure',
      caption: 'The six primitives, drawn honestly: nothing is defined, only related. Left panel: the incidence and betweenness primitives at work — points A and B lie on line a, and the orange point P is the exact midpoint of the drawn AB (the same offset on both legs), illustrating order axiom II.3: of any three points on a line, exactly one lies between the other two. Right panel: congruence as a relation rather than a motion — the two drawn segments carry identical offsets (130, −60), so their lengths are equal by construction, and the claim AB ≅ A′B′ is a statement the congruence axioms govern, not a slide performed. The bottom strip is the census: three undefined terms, three undefined relations, and nothing else.',
      svg: geo112B2('The six primitives of the rulebook: undefined terms point, line, plane and undefined relations lies on, between, congruent', 'Left panel: a violet plane ellipse containing a line a through points A and B with an orange midpoint P between them, labelled as the betweenness relation. Right panel: two congruent segments AB and A’B’ with identical tick marks and equal drawn lengths, labelled as the congruence relation. Bottom strip lists the three undefined terms and three undefined relations, noting the axioms are their only definitions.'),
    },
    {
      kind: 'para',
      text: 'One more consequence, and it is the one exams price. If the primitives have no definitions, they can have no properties beyond what the axioms grant. So the rulebook must be FULL: every property the theory uses must be either provable from the axioms or one of the axioms. A move that works in the pictures but appears in neither list is a hole, and the history of the subject after 1899 is largely the history of finding holes and choosing whether to patch or to excise. One of Hilbert’s own twenty was excised within three years of publication — E. H. Moore proved in 1902 that the four-point ordering axiom of group II followed from the rest of its group, and later editions renumbered the group without it. A rulebook that can survive losing an axiom to a proof is a rulebook that is really working: the remaining nineteen carry their own weight, and each one earns its place by licensing a move that nothing else licenses.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the census — five groups, one rulebook                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The census: five groups, twenty axioms — read off the source' },
    {
      kind: 'para',
      text: 'The heart of this lesson is a census, and it must be taken from the source, not from memory. The authorised English translation — The Foundations of Geometry, by David Hilbert, Professor of Mathematics in the University of Göttingen, translated by E. J. Townsend, Open Court Publishing Company, Chicago, 1902 — lists its rulebook on the page where Chapter 1 opens, and the listing reads exactly: I, 1–7, axioms of connection; II, 1–5, axioms of order; III, axiom of parallels (Euclid’s axiom); IV, 1–6, axioms of congruence; V, axiom of continuity (Archimedes’s axiom). That is the whole skeleton: five groups, and the counts run 7, 5, 1, 6, 1 — twenty numbered axioms. Notice what the 1902 ordering already tells you: in this edition the parallels group is group III and the congruence group is group IV; the modern books swap them. We pin the 1902 counts because they are what our source says, and we flag every later renumbering as it happens rather than pretending one edition speaks for all.',
    },
    {
      kind: 'equation',
      latex: '7_{\\mathrm{I}} + 5_{\\mathrm{II}} + 1_{\\mathrm{III}} + 6_{\\mathrm{IV}} + 1_{\\mathrm{V}} = 20 \\tag{11.3}',
      note: 'the rulebook’s census in the 1902 Townsend edition — connection 7, order 5, parallels 1, congruence 6, continuity 1; counting the completeness remark that Hilbert added in the French translation gives 21. Modern editions regroup the same rulebook as 8 + 4 + 6 + 1 + 2 = 21.',
    },
    {
      kind: 'table',
      caption: 'The five groups of the rulebook with the counts of the 1902 edition, each group’s job, and the hole in the Elements that the group patches. The counts are the source’s own; the jobs are ours.',
      head: ['group', '1902 count', 'what the group governs', 'the gap it patches'],
      rows: [
        ['I · connection (incidence)', '7', 'what lies on what: points on lines, lines in planes, enough points to go around', 'the empty definitions — “point is that which has no part” pins nothing; I.1–I.2 do'],
        ['II · order (betweenness)', '5', 'the word between on a line (II.1–II.4) and the plane axiom II.5 — Pasch: a line entering a triangle exits a side', 'the silently-used betweenness: Euclid’s lines cross triangle interiors with no licence'],
        ['III · parallels', '1', 'Euclid’s own fifth postulate, restated through one point and one line', 'nothing new — the fifth postulate joins the rulebook verbatim in spirit'],
        ['IV · congruence', '6', 'laying segments and angles off (IV.1, IV.4), transferring them (IV.2, IV.5), adding segments (IV.3), and SAS consequences (IV.6)', 'the silent superposition behind I.4 — “things which coincide” becomes six stated axioms'],
        ['V · continuity', '1', 'Archimedes’s axiom: enough unit steps climb past any bound', 'the unspoken theory of length: that lines have no gaps a measuring stick can bridge'],
      ],
    },
    {
      kind: 'derivation',
      title: 'Assembling the census from the source page — and reconciling the editions',
      statement: 'Claim: the 1902 Townsend edition carries 20 numbered axioms in five groups; counting the completeness remark gives 21; the modern regrouping gives 8 + 4 + 6 + 1 + 2 = 21 — and all three bookkeepings describe one rulebook.',
      steps: [
        {
          label: 'Read the listing as the source states it',
          formula: '\\text{I, 1–7} \\quad \\text{II, 1–5} \\quad \\text{III} \\quad \\text{IV, 1–6} \\quad \\text{V}',
          explanation: 'The 1902 page lists each group with its axiom numbers, and the numbers are the counts: seven in connection, five in order, one in parallels, six in congruence, one in continuity. No memory, no summary — the edition numbers itself.',
        },
        {
          label: 'Sum the five groups',
          formula: '7 + 5 + 1 + 6 + 1 = 12 + 1 + 6 + 1 = 20',
          explanation: 'Twelve axioms govern points, lines and planes; one governs parallels; six govern congruence; one governs continuity. Twenty numbered axioms — the arithmetic is part of the exam register and appears as Equation (11.3).',
        },
        {
          label: 'Add the completeness remark, honestly flagged',
          formula: '20 + 1 = 21',
          explanation: 'The 1902 text carries the axiom of completeness as a remark after group V, with the translator’s note that Hilbert added it in the French translation of 1900; it entered the German text proper with the second edition of 1903 as V.2. Hilbert himself writes that “in what is to follow, no use will be made of the axiom of completeness” — the rulebook runs on twenty; the twenty-first is a seal, not a working axiom.',
        },
        {
          label: 'Reconcile the modern regrouping',
          formula: '\\text{I: } 7 + 1 = 8, \\quad \\text{II: } 5 - 1 = 4 \\; \\Rightarrow \\; 8 + 4 + 6 + 1 + 2 = 21',
          explanation: 'Modern editions split the old I.7 — three existence clauses on one axiom — into two incidence axioms (modern I.3 and I.8; 8 total) and delete the old II.4 — E. H. Moore proved in 1902 that the four-point arrangement follows from II.1–II.3 with II.5 — promoting Pasch from II.5 to II.4 (4 total). The incidence gain cancels the order loss: 7 + 5 = 12 = 8 + 4, and with the completeness axiom the modern census is 8 + 4 + 6 + 1 + 2 = 21.',
        },
        {
          label: 'Name the group-order swap',
          formula: '\\text{1902: III = parallels, IV = congruence} \\; \\leftrightarrow \\; \\text{modern: III = congruence, IV = parallels}',
          explanation: 'Later editions also swapped groups III and IV. A 1902-style answer sheet saying “parallels is group III” and a modern one saying “parallels is group IV” are both correct — and an examiner using either register expects you to know which census you are quoting. That is the trap the next callout prices.',
        },
      ],
      result: 'census 7 + 5 + 1 + 6 + 1 = 20 numbered axioms (+ completeness = 21); modern regrouping 8 + 4 + 6 + 1 + 2 = 21 — one rulebook, several honest bookkeepings.',
    },
    {
      kind: 'figure',
      caption: 'The census drawn to scale: each bar is exactly 26 pixels per axiom, so the drawn widths are the counts — incidence 7, order 5, parallels 1, congruence 6, continuity 1, exactly as the 1902 translation lists them. The sum line carries the census identity, the completeness addendum, the modern regrouping 8 + 4 + 6 + 1 + 2 = 21, and the footnote of the rulebook’s own history: one axiom deleted by Moore’s proof in 1902 and Pasch’s axiom renumbered from II.5 to II.4.',
      svg: geo112B3('The five axiom groups as bars drawn to scale at 26 pixels per axiom, totalling 20 numbered axioms', 'Bar chart of the five groups: incidence 7, order 5, parallels 1, congruence 6, continuity 1, each bar 26 pixels per axiom with the group’s one-line job beside it. Below the bars, the sum 7+5+1+6+1 = 20, the completeness remark making 21, the modern regrouping 8+4+6+1+2 = 21, and the note on Moore’s 1902 deletion and the Pasch renumbering.'),
    },
    {
      kind: 'para',
      text: 'A census is easier to trust when the whole shelf is visible at once, so the figure below lays the rulebook out flat: one column per group, one chip per numbered axiom, exactly as the 1902 edition numbers them — I.1 through I.7 in the incidence column, II.1 through II.5 in the order column, the single axiom III standing alone in the parallels column, IV.1 through IV.6 in the congruence column, and the lone Archimedean V closing the continuity column. Twenty chips in all, and the eye checks what the prose asserts: the parallels group really is the one-member group; the order group really does carry five numbered statements, one of which (Pasch’s plane axiom, II.5 in this register) is the licence the Elements never owned; and the congruence group really does need six axioms to replace one silent slide. The figure is a picture of the census, not a proof of anything — which is precisely the role the rulebook grants pictures. When an examiner asks how many axioms sit in group IV, the honest answer cites the register (six in 1902, six today) and the habit of counting chips, not memories, is the habit this lesson drills.',
    },
    {
      kind: 'figure',
      caption: 'The rulebook at a glance: five columns, one chip per numbered axiom, exactly the 1902 Townsend listing — I.1–I.7 (incidence), II.1–II.5 (order), III (parallels, the one-member group), IV.1–IV.6 (congruence), V (continuity, Archimedes). The count line under each column is the number of chips above it, and the bottom band carries the census arithmetic both ways: 7 + 5 + 1 + 6 + 1 = 20 in the 1902 register, the modern regrouping 8 + 4 + 6 + 1 + 2 = 21 with the completeness remark counted — one rulebook, two honest bookkeepings. Reading the shelf is the exam habit: count the chips, name the edition.',
      svg: geo112B9('The rulebook at a glance: the five axiom groups as columns of chips, one chip per numbered axiom of the 1902 edition, totalling twenty', 'Five columns headed GROUP I to GROUP V with sub-labels incidence, betweenness, Euclid’s own fifth, congruence and Archimedes’ axiom. Under each head, stacked chips carry the axiom numbers as the 1902 edition prints them: I.1 to I.7, II.1 to II.5, III, IV.1 to IV.6, and V. Each column shows its axiom count, and the bottom band states the census 7+5+1+6+1 = 20, the modern regrouping 8+4+6+1+2 = 21, and that denying the single axiom of group III is the next lesson’s door.'),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The census trap — the counts move between editions, the rulebook does not',
      text: 'Four honest differences, all verifiable, all examinable. (1) Group order: the 1902 translation lists parallels as group III and congruence as group IV; modern editions swap them. (2) Pasch’s number: II.5 in 1902, II.4 today, because Moore’s 1902 proof deleted the old four-point II.4. (3) The completeness axiom: absent from the 1899 first edition, added by Hilbert in the French translation of 1900, German text from the second edition of 1903 — so 20 numbered axioms in the five groups, 21 counting it. (4) Compact course listings compress further: a plane-only shorthand often quoted as 6 + 4 + 6 + 1 + 2 = 19 splits the groups differently again. When a question says “how many axioms”, the correct first move is to state WHICH edition you are counting — the rulebook does not change; the bookkeeping does.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the patch map — which hole each group fills                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The patch map: which hole each group fills' },
    {
      kind: 'para',
      text: 'A census alone is a shelf of numbers; the rulebook earns its keep by patching holes, and the patch map is the part of this lesson exams love most. Match each silent move of the Elements to the group that licenses it and the question “which gap does this axiom close?” has a one-line answer. The incidence group replaces the empty definitions: Euclid’s “a point is that which has no part” says nothing, but axioms I.1 and I.2 — two distinct points always completely determine a straight line, and any two distinct points of a line determine that line — say everything a proof can use. The order group replaces the diagrams: Euclid stepped lines across triangle interiors a hundred times, and every one of those steps is a use of Pasch’s axiom, which Hilbert states as group II’s plane axiom and which we will walk honestly below. The congruence group replaces the slide: the six axioms IV.1–IV.6 say exactly when segments and angles may be declared congruent, with no figure moved at all. The parallels group is Euclid’s own fifth postulate, restated as one axiom — in this edition, the whole of group III. And the continuity group legislates the measuring stick: without it, nothing in the rulebook forces the line to be long enough or gapless enough for length to behave.',
    },
    {
      kind: 'table',
      caption: 'The patch map: each row is one hole in the Elements, the group that patches it, and the axiom that does the work. Rows two and three are the exam’s favourites.',
      head: ['the hole in the Elements', 'the patching group', 'the axiom that does it', 'status in the Elements'],
      rows: [
        ['definitions that define nothing', 'I · incidence', 'I.1 and I.2 — two points determine one line', 'the definition of point is decorative; the axiom does the work'],
        ['betweenness used silently (lines crossing interiors, exits asserted)', 'II · order', 'II.5 (Pasch): enter one side, exit one of the other two', 'the move appears in proofs like I.16 with no stated licence'],
        ['superposition behind congruence (I.4, sliding figures under common notion 4)', 'IV · congruence', 'IV.1 and IV.4 lay off; IV.6 delivers SAS consequences', 'licensed only by “things which coincide” — motion treated as innocent'],
        ['the fifth postulate itself', 'III · parallels', 'the single axiom III — Euclid’s fifth, one point, one line', 'present and explicit; the question was whether it needed to be an axiom at all'],
        ['length and measurement used without a theory of the line’s fullness', 'V · continuity', 'V (Archimedes): unit steps climb past any bound', 'silently assumed every time a length is cut or compared'],
      ],
    },
    {
      kind: 'derivation',
      title: 'One patch walked honestly: the Pasch scenario, with the betweenness computed',
      statement: 'Claim: in triangle ABC with A(100, 320), B(520, 320), C(300, 90) — the drawn witness of Figure B4 — a line entering through side AB at P(210, 320) must exit through side AC or side BC, and in the drawn case it exits through AC exactly at t = 0.55 of the way from A to C, while its crossing with LINE BC sits beyond C.',
      steps: [
        {
          label: 'The entry is genuine betweenness, not a guess',
          formula: 'A_x = 100 < P_x = 210 < B_x = 520',
          explanation: 'The drawn entry point P sits strictly between A and B on side AB — the kind of statement order axioms II.1–II.3 govern, and the kind of statement Euclid never had to justify because his diagrams did it for free. Here it is checked, not assumed.',
        },
        {
          label: 'Pasch forces the dichotomy',
          formula: '\\text{line \\ell enters } AB \\Rightarrow \\text{it exits through } AC \\text{ or through } BC',
          explanation: 'Pasch’s axiom II.5 says exactly this: a line in the plane of a triangle, passing through none of its vertices, that meets one side of the triangle must also meet one of the other two sides. There is no third option and no permission to slide through a vertex — the exit is forced, which is what “axiom” means here: the licence is granted, not proved.',
        },
        {
          label: 'The drawn exit, computed',
          formula: 'Q = A + 0.55\\,(C - A) = (210,\\; 193.5), \\quad 0 < 0.55 < 1',
          explanation: 'Line ℓ runs vertically at x = 210 and meets side AC at the point Q = (210, 193.5), which is 55% of the way from A to C — strictly inside the side, so the exit is genuine. The figure draws ℓ through exactly this computed Q; nothing in the picture is decorative.',
        },
        {
          label: 'The other door is checked shut',
          formula: 'x = 210 \\text{ on LINE } BC \\Rightarrow B + s(C - B), \\; s = \\tfrac{520 - 210}{520 - 300} = 1.4090909 > 1',
          explanation: 'The crossing of line BC that would give ℓ its other exit sits at parameter s = 1.4090909 — beyond C, outside side BC. So the axiom’s dichotomy resolves one way: exit through AC, and side BC is untouched. The dashed-and-forced alternative is not an option here; when a different entry is chosen, as with line ℓ′ in the figure, the exit lands ON side BC at its midpoint Q′ — and the same style of check (its crossing with line AC sits at parameter 2, beyond C) certifies that too.',
        },
        {
          label: 'What Euclid could and could not say',
          formula: '\\text{Euclid: the figure says so} \\quad \\text{Hilbert: II.5 says so}',
          explanation: 'Euclid’s rules contain no statement about betweenness in the plane; the Elements steps across triangle interiors on the strength of the drawing. Hilbert’s rulebook turns that step into a named, quotable, examinable axiom — and the honest cost is paid up front: it is postulated, not proved, and the next lesson shows what happens when a different axiom of the rulebook is denied instead.',
        },
      ],
      result: 'entry at P(210, 320) between A and B; forced exit at Q = (210, 193.5), t = 0.55 on AC; the BC crossing parameter 1.4090909 > 1 rules the other door out — Pasch’s II.5 is the licence Euclid used without owning.',
    },
    {
      kind: 'figure',
      caption: 'The Pasch scenario, true to scale, both doors drawn. Triangle ABC with A(100, 320), B(520, 320), C(300, 90); the orange line ℓ enters through side AB at P(210, 320) and is forced to exit — it crosses side AC at exactly Q = (210, 193.5), 55% of the way up, while its crossing with LINE BC sits at parameter s = 1.4090909, beyond C, so side BC is untouched. The teal line ℓ′ makes the opposite choice: entering at P′(380, 320), it exits ON side BC at the midpoint Q′(410, 205), with its crossing of LINE AC beyond C as well. One entry, one exit — the axiom admits no other ending, and both drawn endings are computed, not sketched.',
      svg: geo112B4('The Pasch scenario drawn true to scale: triangle ABC with one line entering side AB and exiting side AC, another entering AB and exiting BC', 'Triangle ABC with vertices labelled. An orange vertical line enters side AB at point P and exits through side AC at point Q, 55 percent of the way from A to C; its extension would cross the line through BC beyond C. A teal line enters at P-prime and exits on side BC at its midpoint Q-prime. Labels give both entry and exit points and the parameter checks that rule out the unused doors.'),
    },
    {
      kind: 'para',
      text: 'The congruence patch deserves its own picture, because it is the patch that most changes how proofs feel. Euclid’s Proposition I.4 — two triangles with two equal sides and the included angle equal have everything else equal — is proved by superposition: pick up one triangle, set it down on the other, and read the coincidences off common notion 4. Hilbert’s group IV makes the same conclusion available with no motion anywhere. Axiom IV.1 says a segment can be laid off from a given point on a given side of a line in one and only one way — that is the legal version of “carrying” a length. Axiom IV.4 says the same for angles. Axiom IV.6, the SAS axiom proper, says that if two triangles agree in two sides and the included angle, then the angles opposite the first side are congruent too — exactly the step I.4 needed, delivered as legislation. The remaining axioms housekeep: IV.2 and IV.5 transfer congruence between pairs, IV.3 adds consecutive segments. The figure shows the old proof’s ghost slide — the move the Elements never licensed — beside the six axioms that make it unnecessary.',
    },
    {
      kind: 'figure',
      caption: 'Superposition, legislated. Left: triangle ABC with legs AB = 170 and AC = 150 pixels. Right: triangle A′B′C′ carrying the same two legs rotated by exactly 25° about A′ — rotation preserves lengths, so the drawn triangles are congruent by construction. The dashed ghost on the left is the old proof’s silent slide (place A′ on A and read the coincidences): licensed in the Elements only by common notion 4, licensed in the rulebook by nothing at all. The arrows are the replacements: axiom IV.1 lays the segment off, axiom IV.4 lays the angle off, axiom IV.6 reads the SAS consequences — the coincidences become consequences of stated axioms instead of outcomes of an unstated motion.',
      svg: geo112B5('Superposition replaced by the congruence axioms: two congruent triangles, the old proof’s silent slide drawn as a ghost, and the IV-group arrows that replace it', 'Left: triangle ABC. Right: the congruent copy A’B’C’ rotated 25 degrees, same side lengths. A dashed ghost triangle shows where the copy would land if slid onto the first — the silent move the Elements never licensed. Amber and orange arrows connect the congruent pairs, and red arcs mark the included angles. The caption lists axioms IV.1, IV.4 and IV.6 as the replacements.'),
    },

    {
      kind: 'para',
      text: 'One patch remains, and it is the quietest: continuity. Every other patch replaces a move Euclid performed in full view — naming a line, stepping across an interior, sliding a triangle. The continuity patch replaces something Euclid never stated because he never had to: the belief that the line is LONG ENOUGH — that measuring sticks can be laid off unit by unit until they pass any bound, and that a length cut out of the line behaves when a proof needs it. The Elements measures lengths constantly and postulates nothing about measurement; the rulebook closes the gap with Archimedes’ axiom, group V in the 1902 census: given any two segments, enough copies of the smaller climb past the larger. The figure below walks the axiom on the drawn number line with the unit step s = 1 against the bound B = 7.3: seven steps land short at 7, the eighth lands at 8, past the bound — and the same walk re-run with a half-unit step needs fifteen steps, with a two-unit step only four. No bound is safe, no step size too small. That is the licence behind every measured length in every proof you have ever written, granted a name one hundred and twenty-odd years after Euclid’s measurers assumed it.',
    },
    {
      kind: 'figure',
      caption: 'The Archimedean ladder, true to scale: unit steps of size s = 1 climb the drawn number line from O against the bound B = 7.3 (the red dashed line sits at x = 70 + 7.3·64 = 537.2). The seventh rung lands at 7 — short; the eighth lands at 8 — past. Re-run with s = 0.5 the same climb needs 15 steps (7.5 > 7.3); with s = 2 it needs 4 (8 > 7.3). The minimal-step pattern is floor(B/s) + 1 in all three cases, and the figure’s witnesses are the ones the exercises re-derive. Axiom V grants this for EVERY bound and EVERY step size — the licence the Elements used silently whenever it measured.',
      svg: geo112B7('The Archimedean ladder: unit steps climbing a number line past the bound 7.3, the eighth rung passing where the seventh fell short', 'A number line from O with eight chained semicircle rungs, each one unit wide at 64 pixels per unit. A red dashed vertical line marks the bound B = 7.3 at 537.2 pixels; the seventh rung at 7 falls short of it, the eighth at 8 passes it and is drawn green. Below, the witness line lists the minimal step counts for step sizes 1, 0.5 and 2 against the same bound: 8, 15 and 4, each equal to floor(B/s) + 1, with the note that no bound is safe and no step too small.'),
    },
    { kind: 'heading', text: 'What the rulebook buys: consistency, independence, the end of self-evidence' },
    {
      kind: 'para',
      text: 'A complete rulebook is not just tidy; it changes what geometry can promise. The first promise is consistency — the guarantee that the axioms cannot contradict one another. Hilbert’s own Chapter 2 (§9 of the 1902 translation, Compatibility of the Axioms) demonstrates it by building a geometry in which all five groups are fulfilled at once: the arithmetic model. Take the domain Ω of numbers arising from the number 1 by applying, finitely many times, the four arithmetical operations — addition, subtraction, multiplication, division — and the irrational operation √ω, where ω is itself already built. Call a pair (x, y) of Ω-numbers a point and a ratio u : v : w of Ω-numbers (with u, v not both zero) a line; say the point lies on the line exactly when ux + vy + w = 0. Coordinates built from arithmetic: the rulebook’s geometry is satisfied by plain calculation, and no contradiction can live in a system that holds in at least one world.',
    },
    {
      kind: 'equation',
      latex: '\\Omega = \\{\\, x : x \\text{ arises from } 1 \\text{ by } +,\\, -,\\, \\times,\\, \\div,\\, \\sqrt{\\cdot} \\text{ finitely often} \\}, \\quad \\text{points } (x, y) \\in \\Omega^{2} \\tag{11.4}',
      note: 'the arithmetic model of the 1902 translation’s §9 — Hilbert’s consistency witness. It satisfies groups I–IV and Archimedes’ axiom; because it is built with square roots alone it is countable and extendable (π is missing), which is precisely why the completeness axiom cannot be proved from the rest.',
    },
    {
      kind: 'derivation',
      title: 'The consistency witness: checking the arithmetic model where it is cheapest',
      statement: 'Claim: the model of Equation (11.4) satisfies the incidence group outright, and the spot-witnesses below certify the idea; the full verification of all five groups is Hilbert’s §9, stated here rather than re-proved.',
      steps: [
        {
          label: 'Ω contains what arithmetic builds',
          formula: '2 = 1 + 1 \\in \\Omega, \\quad \\tfrac{1}{2} \\in \\Omega, \\quad \\sqrt{2} \\in \\Omega, \\quad (\\sqrt{2})^{2} = 2',
          explanation: 'Start at 1 and add, divide, take roots: 2 is 1 + 1, one half is 1 ÷ 2, the square root of 2 is one application of √ω with ω = 2. The last check is the satisfying one: squaring √2 returns exactly 2 — the field is closed under the operations that built it.',
        },
        {
          label: 'Incidence becomes school algebra',
          formula: '(1,\\, 1) \\text{ on } x - y = 0: \\; 1 - 1 = 0 \\; \\checkmark \\qquad (\\sqrt{2},\\, \\sqrt{2}) \\text{ on it too}: \\; \\sqrt{2} - \\sqrt{2} = 0 \\; \\checkmark',
          explanation: 'A point lies on a line exactly when ux + vy + w = 0 — a computation, not a picture. The line x − y = 0 contains (1, 1) and, just as easily, (√2, √2): the irrational coordinates are first-class citizens because Ω is.',
        },
        {
          label: 'Why square roots are exactly enough',
          formula: '\\text{laying off a segment} \\,\\leftrightarrow\\, \\text{line meets circle} \\,\\leftrightarrow\\, \\text{a quadratic} \\,\\leftrightarrow\\, \\sqrt{\\cdot}',
          explanation: 'Copying a length onto a line is the ruler-and-compass move, and ruler-and-compass constructions solve quadratics: intersection points of lines and circles need square roots, never more. That is why Hilbert’s compatibility model is built with the four operations and √ω — the 1902 text says precisely this — and it is why the model carries the congruence group as well as incidence.',
        },
        {
          label: 'The verdict and its honest cost',
          formula: '\\text{all five groups hold in } \\Omega \\; \\Rightarrow \\; \\text{no contradiction is derivable}',
          explanation: 'A contradiction derivable from the axioms would hold in every model; Ω is a model, so none is derivable — that is Hilbert’s compatibility argument. The cost: Ω is countable and extendable (π, being transcendental, is absent), so Ω does NOT satisfy the completeness axiom — which is not a flaw here but the independence proof of that very axiom, and the reason the 1902 book can say it will make no use of completeness.',
        },
        {
          label: 'The meta-honesty, one sentence',
          formula: '\\text{the model’s consistency rests on the arithmetic behind it}',
          explanation: 'Stated, not dodged: §9 shows the geometry is as consistent as the arithmetic of Ω. Proving THAT consistency was the program Hilbert launched afterward — beyond this book’s door, but named on the record so the purchase is honest.',
        },
      ],
      result: 'Ω, built from 1 by +, −, ×, ÷ and square roots, is a world where the groups hold at once — consistency, bought with arithmetic; and π’s absence from Ω proves completeness unprovable from the rest.',
    },
    {
      kind: 'para',
      text: 'The second purchase is independence, and the method is the model again, read in the opposite direction. An axiom that can be PROVED from its siblings is doing no work: Moore’s 1902 proof deleted 1899’s four-point ordering axiom on exactly those grounds. An axiom that cannot be proved from the rest is demonstrated independent by a single exhibit — a model in which every other axiom holds and this one fails. Hilbert’s own chapters on the independence of the axioms work exactly this way, model by model. Two exhibits matter here. The arithmetic model Ω satisfies groups I–IV and Archimedes while missing π: so the completeness axiom is independent of everything it lives with — it cannot be derived, because it fails somewhere they all succeed. And the deny-the-fifth geometries — planes where axiom III holds in every other respect but the unique parallel is replaced by many parallels or by none — show the parallel axiom is independent too. Those deny-the-fifth worlds are the non-Euclidean geometries, and the honest flag of this lesson is that we name them and stop: the model tour is Lesson 11.3’s business, and it deserves a whole lesson.',
    },
    {
      kind: 'figure',
      caption: 'The model map, drawn as a matrix. Row one: Hilbert’s arithmetic model Ω — every group holds (green checks) but the completeness seal fails (red cross, π is missing): that one row certifies consistency for groups I–IV + Archimedes AND independence for completeness. Row two: the real plane ℝ², the only drawn world satisfying the full rulebook including the seal. Row three: a deny-the-fifth geometry — everything holds except the single axiom of group III: the parallel axiom is independent, and that world is 11.3’s destination. The orange band is the model method’s other face: not a model but a proof — Moore’s 1902 deletion of the four-point II.4, an axiom removed because its siblings could prove it.',
      svg: geo112B8('The model map: three model rows against the five groups and the completeness seal, plus the deleted four-point axiom band', 'Matrix with rows, the arithmetic model Omega, the real plane, and a deny-the-fifth geometry, and columns I, II, III, IV, V and completeness. Green checks and red crosses mark which groups each model satisfies: Omega fails only completeness, the real plane fails nothing, the deny-the-fifth world fails only the parallel axiom. An orange band records that the 1899 four-point ordering axiom was proved redundant by Moore in 1902 and deleted. Bottom lines state the consistency and independence rules.'),
    },
    {
      kind: 'figure',
      caption: 'The parallel axiom’s seat in the rulebook. Left: the scene the axiom legislates — point P above line a, the orange line m through P crossing a, and the exactly-one amber parallel through P that never meets a; axiom III forbids any second non-crossing line, which is the entire content of the group. Right: the census bars at 14 pixels per axiom with group III highlighted as the single amber bar of height one — one axiom among twenty in the 1902 census, and the one this course’s next lesson denies. Euclid’s own fifth postulate is the only one-member group of the rulebook; exams quiz the fact, and 11.3 exploits it.',
      svg: geo112B6('The parallel axiom as the rulebook’s one-axiom group: the point, the crossing line, the unique parallel, and its highlighted seat in the census', 'Left panel: line a with point P above it; an orange line through P meets a while the amber horizontal line through P never does, labelled as the unique parallel. Right panel: five small census bars at 14 pixels per axiom with group III highlighted amber as a single bar of one. Notes state the one-parallel law and that denying this one axiom is Lesson 11.3’s door.'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The death of the self-evident ideal',
      text: 'For two thousand years an axiom was supposed to be self-evident — true, and known to be true, by pure inspection. The rulebook kills that ideal quietly. Hilbert keeps the fifth postulate even though no one ever found it obvious; he adds the completeness axiom that nobody intuits at all; and his primitives do not even claim to mean anything beyond what the axioms say. Under the modern view an axiom needs exactly two credentials, and neither is self-evidence: it must be CONSISTENT with its siblings (one model where everything holds) and INDEPENDENT of them (no proof from siblings, shown by a model where the axiom fails and the rest hold). Self-evidence was psychology; consistency and independence are mathematics. That replacement — not any one axiom — is the deepest thing 1899 did to geometry.',
    },
    {
      kind: 'table',
      caption: 'The edition register: the same rulebook through five printings. Read down any column and the census shifts; read across and the groups, their jobs and their patches never move. This table is the honest answer to “which edition did you count?”.',
      head: ['edition', 'group order', 'Pasch sits at', 'completeness axiom', 'census'],
      rows: [
        ['1899 · first German edition (Teubner)', 'I, II, III = parallels, IV = congruence', 'II.5', 'absent', '7 + 5 + 1 + 6 + 1 = 20'],
        ['1900 · French translation', 'as the first edition', 'II.5', 'added by Hilbert (the translator’s note in 1902 says so)', '20 numbered + 1'],
        ['1902 · Townsend English (Open Court) — our audited source', 'I, II, III = parallels, IV = congruence', 'II.5', 'present as the completeness remark after V; the book makes no use of it', '20 numbered (+ 1)'],
        ['1903 · second German edition', 'I, II, III = congruence, IV = parallels', 'renumbering begins', 'V.2 in the text proper', '21'],
        ['modern · 7th–10th German; Unger’s 1971 English', 'III = congruence, IV = parallels', 'II.4 — after Moore’s deletion of the old II.4 (1902)', 'V.2, the line-completeness form (Bernays’s revision)', '8 + 4 + 6 + 1 + 2 = 21'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 6. Illustrations 1 and 2                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'example',
      title: 'Illustration 1 — the Pasch scenario, priced step by step',
      steps: [
        'Set-up: triangle ABC with A(100, 320), B(520, 320), C(300, 90) — the drawn witness — and a line ℓ entering side AB at P(210, 320), crossing no vertex. Every number below is computed, and the figure draws exactly these.',
        'The entry is genuine betweenness: $100 < 210 < 520$ on side AB, so P is inside the side, not a vertex — order axioms II.1–II.3 territory, checked before the axiom is even invoked.',
        'Pasch’s II.5 forces the dichotomy: a line in the plane of ABC, through no vertex, meeting one side must meet one of the other two. No third ending exists; the only freedom is WHICH door.',
        'Door one, computed: ℓ runs vertically at x = 210, and side AC runs from A(100, 320) to C(300, 90); solving $100 + 200t = 210$ gives $t = 0.55$, and then $y = 320 − 230 × 0.55 = 193.5$ — the exit point Q(210, 193.5) sits 55% of the way along AC, strictly inside the side.',
        'Door two, checked shut: on LINE BC, written as B + s(C − B), the x-coordinate hits 210 at $s = (520 − 210)/(520 − 300) = 1.4090909 > 1$ — beyond C, outside the side. The dichotomy resolves: exit through AC, and side BC is untouched.',
      ],
      answer: 'entry P(210, 320) between A and B; forced exit through AC at Q(210, 193.5), t = 0.55; the BC door shut (s = 1.4090909 > 1) — Pasch’s II.5, walked honestly with every betweenness computed.',
      figures: [
        {
          caption: 'Solved on the figure: the drawn triangle is the computed one — the orange line enters AB at P(210, 320) and exits AC at exactly Q(210, 193.5) with t = 0.55; the annotation gives the BC parameter 1.4090909 > 1 that shuts the other door; the teal companion line shows the axiom’s alternative ending, exiting ON side BC at the midpoint Q′.',
          svg: geo112B4('Illustration 1: the Pasch scenario solved on the drawn triangle — one entry through AB, the forced exit through AC, the other door checked shut', 'Triangle ABC with an orange line entering side AB at P and exiting side AC at Q, 55 percent of the way from A to C, plus the parameter note that the meeting with line BC sits beyond C at 1.4090909. A teal line shows the alternative exit on side BC at its midpoint.'),
        },
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the census walk, from the source page to the exam answer',
      steps: [
        'Read the source: the 1902 Townsend edition’s Chapter 1 opens by listing the five groups as I, 1–7 (connection); II, 1–5 (order); III (parallels); IV, 1–6 (congruence); V (continuity). The listing is the census — no memory involved.',
        'Sum the groups: $7 + 5 + 1 + 6 + 1 = 20$ numbered axioms (Equation 11.3). Twelve incidence-and-order axioms, one parallel axiom, six congruence axioms, one continuity axiom.',
        'Handle the completeness remark: the 1902 text carries the axiom of completeness as a remark after group V, added by Hilbert in the French translation of 1900 and German text from the 1903 second edition — so 21 counting it, and the book itself says it will make no use of it.',
        'Regroup to the modern register: split one incidence axiom (7 → 8), delete the four-point II.4 that Moore proved redundant (5 → 4), so $8 + 4 + 6 + 1 + 2 = 21$ — and check the cancellation: $7 + 5 = 12 = 8 + 4$.',
        'Answer both exam forms: “which group holds Pasch?” — group II either way, but II.5 in the 1902 census and II.4 in the modern one after the deletion; “how many axioms?” — state the edition first: 20 numbered in 1902, 21 counting completeness, 21 in the modern regrouping.',
      ],
      answer: 'census 7 + 5 + 1 + 6 + 1 = 20 numbered (+ completeness = 21); modern 8 + 4 + 6 + 1 + 2 = 21; Pasch in group II — II.5 in 1902, II.4 today.',
      figures: [
        {
          caption: 'Solved on the figure: the census bars at 26 pixels per axiom reproduce the source listing — 7, 5, 1, 6, 1 — with the sum, the completeness addendum, the modern regrouping and the Moore deletion all on one panel: the whole Illustration 2 walk in a single picture.',
          svg: geo112B3('Illustration 2: the census walk solved on the bar figure — counts, sum, completeness addendum and modern regrouping together', 'Bar chart of the five groups with counts 7, 5, 1, 6, 1 drawn to scale, the sum 20, the completeness remark making 21, the modern regrouping 8+4+6+1+2 = 21, and the note on the 1902 deletion and Pasch renumbering.'),
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 7. the exam shape of this lesson                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape: how questions ask the rulebook' },
    {
      kind: 'para',
      text: 'Examiners cannot ask you to rebuild the Grundlagen, so they ask the three things this lesson has made checkable: which group an axiom belongs to, which gap a group patches, and what the census arithmetic says. Each has a trap, and each trap is an edition mismatch — the lesson’s honest notes are the defense. The which-group question hands you an axiom in plain words and asks for its group; the winning habit is to locate the RELATION it governs (lies on → incidence; between → order; congruent → congruence; parallel → parallels; enough-steps-or-no-holes → continuity) and to name the edition register you are using, because the group NUMBER moves between 1902 and modern listings while the group CONTENT does not. The name-the-gap question reverses the patch map: it names a silent move from the Elements — a line crossing a triangle interior, a figure slid onto another, an unmeasured length — and asks which group licenses it; the answer is the patch map’s row, quoted as a sentence, not a letter. The census question is pure bookkeeping with an edition flag, and the flag IS part of the answer.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three rulebook questions, with their traps',
      text: '(1) Which group does it belong to? — “a line entering a triangle is forced to exit a side” is group II (order), Pasch’s plane axiom: II.5 in the 1902 census, II.4 in the modern one. The trap: answering “group III” because some modern handout numbers order as III — group CONTENT is stable, group NUMBERS are edition-dependent, so name the register. (2) Which gap does it patch? — “superposition” (slide-and-coincide behind Euclid I.4) is patched by the congruence group IV (1902) via IV.1, IV.4 and IV.6; “the fifth postulate” patches nothing — it IS group III’s one axiom. The trap: matching superposition to parallels because both involve motion language; superposition belongs to congruence, always. (3) Census arithmetic: 1902 → 7 + 5 + 1 + 6 + 1 = 20 numbered (+ completeness = 21); modern → 8 + 4 + 6 + 1 + 2 = 21. The trap: quoting 20 or 21 without naming the edition — the number is only as correct as its census is honest. And the recurring meta-trap: treating “it is an axiom, not a theorem” as a weakness; in this chapter, naming the axiom that licenses a move IS the full-credit answer.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [1,2,0,4,3] — PINNED, exact 12043)                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz — the rulebook in five questions',
      items: [
        {
          q: 'A line enters a triangle through one side, crossing no vertex. Under the 1902 census, which group and axiom force its exit — and what is the trap in the answer?',
          options: [
            'Group I — axiom I.7, the three existence clauses',
            'Group II — Pasch’s plane axiom: II.5 in the 1902 census, II.4 after Moore’s 1902 deletion',
            'Group III — the parallel axiom, by uniqueness of the exit door',
            'Group IV — axiom IV.6, the SAS axiom, which reads the exit off',
            'Group V — Archimedes’s axiom, whose steps climb past the bound',
          ],
          answer: 1,
          explain: 'The statement governs BETWEEN — so the relation it belongs to is order, group II: Pasch’s plane axiom, II.5 in the 1902 Townsend census and II.4 in the modern register after E. H. Moore’s 1902 deletion of the old four-point II.4 forced a renumbering. Option (a) reads the wrong relation: group I is incidence — who lies on what — and its I.7 is the split existence axiom. Option (c) is the classic trap: group III is parallels, and nothing about exits follows from parallel uniqueness. Option (d) reaches for the wrong machinery: IV.6 compares triangles without motion; it cannot force a line’s exit. Option (e) is the continuity group — length and limits, not betweenness. The meta-trap this lesson prices: group NUMBERS move between editions while group CONTENT never does, so the full-credit answer names the register — II.5 in 1902, II.4 today.',
        },
        {
          q: '“How many axioms does Hilbert’s rulebook hold?” What is the honest answer, and what must it cite?',
          options: [
            '20 — the only count; the completeness remark is not an axiom',
            '21 in every register — no edition flag is needed',
            '20 numbered in the 1902 census (7 + 5 + 1 + 6 + 1), 21 counting the completeness remark that arrived through the French translation — state the edition first',
            '19 — the compact plane-only shorthand often quoted in courses',
            '25 — the six primitives plus the twenty numbered axioms',
          ],
          answer: 2,
          explain: 'The census is edition-dependent bookkeeping, and the honest answer carries its register. In the 1902 Townsend edition the groups run 7 + 5 + 1 + 6 + 1 = 20 numbered axioms, with the axiom of completeness present as a remark (added by Hilbert in the French translation of 1900; German text from the 1903 second edition) — 21 counting it. The modern regrouping runs 8 + 4 + 6 + 1 + 2 = 21, the ledger being 20 + 1 (the incidence split) − 1 (Moore’s deletion) + 1 (completeness), with the cancellation 7 + 5 = 12 = 8 + 4 keeping the first two groups’ total fixed. Option (a) drops the remark without a flag; option (b) skips the register — the number is only as correct as its census is honest; option (d) is the compact plane-only shorthand, a different split again; option (e) confuses the six PRIMITIVES (point, line, plane, lies on, between, congruent) with axioms — primitives are not axioms and never enter the census.',
        },
        {
          q: 'Which of these is NOT one of the six primitives of the rulebook?',
          options: [
            'parallel — definable from lies on and between, so it is not counted as a primitive',
            'between — one of the three undefined relations',
            'congruent — one of the three undefined relations',
            'plane — one of the three undefined terms',
            'lies on — the workhorse of the incidence group',
          ],
          answer: 0,
          explain: 'The modern register counts exactly six primitives: three undefined terms — point, line, plane — and three undefined relations — lies on, between, congruent. PARALLEL is deliberately absent: it is definable from lies on and between, so Hilbert’s group III legislates it as one axiom rather than promoting it to a primitive — which is also why the parallels group can be a one-member group. Options (b), (c) and (d) ARE primitives: between and congruent are two of the three relations, plane is one of the three terms. Option (e) is the incidence group’s workhorse relation. Continuity is not a primitive either — it is a property the last group of axioms forces onto the line. And the honest one-liner the exam wants: none of the six is DEFINED — the axioms are their only job description, which is what implicit definition means.',
        },
        {
          q: 'What exactly does the arithmetic model Ω certify in this lesson — and what does it honestly refuse to certify?',
          options: [
            'That all five groups hold in Ω, completeness included',
            'That the parallel axiom can be proved from the other groups',
            'That Euclid’s I.4 superposition was valid all along',
            'That Ω is uncountable, like the real line',
            'That groups I–IV with Archimedes hold together (consistency) while π’s absence from Ω shows completeness cannot be proved from them (independence)',
          ],
          answer: 4,
          explain: 'Ω is built from 1 by finitely many applications of +, −, ×, ÷ and square roots — (√2)² = 2 checks the closure. One model where groups I–IV with Archimedes all hold proves consistency: a contradiction derivable from the axioms would hold in EVERY model, and here is a world where they hold together. The countability structure is finite-depth: Ω₀ = {1}, Ω₁ = {0, 1, 2}, Ω₂ nine values — a countable union of finite sets, and every element is algebraic (√2 is a root of x² − 2). π is transcendental, so π ∉ Ω: the completeness axiom fails in Ω while the other axioms succeed, which is precisely the model-method proof that completeness is independent. Option (a) overclaims — Ω does NOT satisfy completeness. Option (b) reverses the method: models prove independence, never derivability. Option (c) confuses a consistency exhibit with a validity verdict on Euclid’s slide. Option (d) is false — Ω is countable by construction. The meta-honesty: Ω’s own consistency rests on arithmetic, stated and flagged, not dodged.',
        },
        {
          q: 'What became of the 1899 four-point ordering axiom II.4?',
          options: [
            'Hilbert renumbered it V.2 in the 1903 second edition',
            'It split into the two modern incidence axioms I.3 and I.8',
            'Nothing — it survives unrenumbered in modern editions',
            'E. H. Moore proved in 1902 that it follows from II.1–II.3 with II.5 — later editions deleted it, and Pasch’s axiom moved up to II.4',
            'Pasch himself retracted it when he named the plane axiom in 1882',
          ],
          answer: 3,
          explain: 'Moore’s 1902 proof shows the four-point arrangement of the old II.4 is derivable from the linear order axioms II.1–II.3 together with the plane axiom II.5 — so the axiom did no work, and later editions deleted it, promoting Pasch from II.5 to II.4 in the renumbered group. Option (a) misplaces it: V.2 is the completeness axiom’s seat in the German text from 1903. Option (b) describes the OTHER bookkeeping change — the split of old I.7 into I.3 and I.8, which touched incidence, not order. Option (c) is false: the deletion is one of this lesson’s pinned facts. Option (d) confuses the 1882 naming of the plane axiom (Pasch’s own book) with the 1902 deletion. The ledger records both changes honestly: 20 + 1 − 1 + 1 = 21, with the cancellation 7 + 5 = 12 = 8 + 4 — an axiom provable from its siblings is not needed as an axiom.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The exercises climb the same ladder the lesson walked: census first, then the two doors of Pasch computed on fresh witnesses, then the congruence transport laid off without a slide, and finally the arithmetic model and the rulebook’s three purchases. Every witness below is computed, never sketched — the numbers in the solutions are the same ones the figures draw, and each answer carries its edition flag where a flag is due. Work them with the rulebook open: the full-credit sentence cites the group, the relation, and the register.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Three sentences worth memorising verbatim',
      text: '(1) Pasch’s dichotomy: a line in the plane of a triangle, passing through none of its vertices, that meets one side must also meet one of the other two — II.5 in the 1902 census, II.4 in the modern register. (2) The congruence transport: a segment can be laid off from a given point of a given line, on a given side of it, in one and only one way (IV.1), and in every figure an angle can be laid off in one and only one way (IV.4) — with IV.6 reading the SAS consequences. (3) The Archimedean ladder: given any two segments, enough copies of the smaller climb past the larger — minimal n = floor(B/s) + 1; no bound is safe, no step too small. Each sentence names its register; exams quote them and expect them quoted back.',
    },
    {
      kind: 'exercises',
      title: 'Exercises — Census, Doors, Transports',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Read the census off the 1902 listing — I, 1–7; II, 1–5; III; IV, 1–6; V — and give the total number of numbered axioms, showing the addition.',
            solution: [
              'Step 1 — the listing is the census: group I carries I.1 through I.7 (seven), group II carries II.1 through II.5 (five), group III is a single axiom, group IV carries IV.1 through IV.6 (six), and group V is Archimedes’ axiom (one).',
              'Step 2 — add the group counts: 7 + 5 = 12; 12 + 1 = 13; 13 + 6 = 19; 19 + 1 = 20.',
              'Step 3 — flag the register: this is the 1902 Townsend census. The completeness remark (French translation, 1900) would make 21, and the modern regrouping re-counts to 8 + 4 + 6 + 1 + 2 = 21 — but neither touches this question’s register.',
              'Hence 7 + 5 + 1 + 6 + 1 = 20 numbered axioms in the 1902 census.',
            ],
            answer: '20 numbered axioms (7 + 5 + 1 + 6 + 1), in the 1902 Townsend register.',
          },
          {
            q: 'Name the six primitives of the rulebook — the three undefined terms and the three undefined relations — and state in one sentence what defines them.',
            solution: [
              'Step 1 — the undefined terms: point, line, plane.',
              'Step 2 — the undefined relations: lies on, between, congruent.',
              'Step 3 — the one sentence: nothing defines them — the axioms are their only job description, which is exactly what implicit definition means.',
              'Hence the six primitives are point, line, plane, lies on, between, congruent — defined implicitly by the axiom list itself.',
            ],
            answer: 'point, line, plane; lies on, between, congruent — implicitly defined by the axioms.',
          },
          {
            q: 'Match each silent move of the Elements to the group that patches it: (a) lines stepping across triangle interiors; (b) sliding one triangle onto another; (c) measuring a length with unit steps.',
            solution: [
              'Step 1 — (a) is betweenness used silently: patched by group II, the order group — Pasch’s plane axiom, II.5 in 1902 and II.4 today.',
              'Step 2 — (b) is superposition used silently: patched by group IV, the congruence group — IV.1 and IV.4 lay segments and angles off, and IV.6 reads the SAS consequences.',
              'Step 3 — (c) is measurement used without a theory of the line: patched by group V, the continuity group — Archimedes’ axiom lets unit steps climb past any bound.',
              'Hence the matches: interiors → II (order), slides → IV (congruence), measurement → V (continuity).',
            ],
            answer: '(a) group II (order); (b) group IV (congruence); (c) group V (continuity).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'On the Archimedean ladder with step size s = 2 against the bound B = 7.3, find the minimal number of steps that climbs past the bound, and state the general pattern.',
            solution: [
              'Step 1 — walk the ladder: 2, 4, 6 land short of 7.3; the fourth step lands at 8 > 7.3 — so the minimal n is 4.',
              'Step 2 — the pattern: minimal n = floor(B/s) + 1 — here floor(7.3/2) = 3, so n = 3 + 1 = 4, exactly the walk’s verdict.',
              'Step 3 — cross-check the pattern on the sibling witnesses: s = 1 gives floor(7.3) + 1 = 8 and s = 0.5 gives floor(14.6) + 1 = 15 — the same law in all three cases.',
              'Hence n = 4 for s = 2, B = 7.3; the pattern minimal n = floor(B/s) + 1 holds for every bound and every step size.',
            ],
            answer: 'n = 4; the pattern is n = floor(B/s) + 1 (witnesses 8, 15, 4 for s = 1, 0.5, 2 at B = 7.3).',
          },
          {
            q: 'In the drawn witness triangle with A(100, 320) and C(300, 90), a vertical line enters at x = 210. Find the parameter t at which it meets side AC and the exit point, and verify the exit lies inside the side.',
            solution: [
              'Step 1 — write AC as A + t(C − A): the x-coordinate runs 100 + 200t; setting 100 + 200t = 210 gives t = 110/200 = 0.55.',
              'Step 2 — the y-coordinate: 320 − 230·0.55 = 320 − 126.5 = 193.5 — the exit is Q(210, 193.5).',
              'Step 3 — the inside-test: 0 < 0.55 < 1, so Q lies strictly between A and C — a genuine exit through the side, not through a vertex.',
              'Hence t = 0.55 and Q(210, 193.5), inside side AC.',
            ],
            answer: 't = 0.55; Q = (210, 193.5); 0 < t < 1, so the exit is inside the side.',
          },
          {
            q: 'Reconcile the three bookkeepings of one rulebook — 20 numbered axioms in 1902, 21 counting the completeness remark, and the modern 8 + 4 + 6 + 1 + 2 = 21 — with the ledger and the cancellation.',
            solution: [
              'Step 1 — the ledger: 20 + 1 (the split of old I.7 into two incidence axioms) − 1 (Moore’s 1902 deletion of the four-point II.4) + 1 (the completeness remark) = 21.',
              'Step 2 — the cancellation: the split gains one incidence axiom and the deletion loses one order axiom, so 7 + 5 = 12 = 8 + 4 — the first two groups’ total never moves.',
              'Step 3 — the third and fourth groups swap seats between editions (parallels and congruence) but keep their counts 1 and 6; the modern continuity group holds 2 — Archimedes plus the completeness axiom.',
              'Hence 20 + 1 − 1 + 1 = 21 and 8 + 4 + 6 + 1 + 2 = 21 — one rulebook, honest bookkeepings that must cite their edition.',
            ],
            answer: 'ledger 20 + 1 − 1 + 1 = 21; cancellation 7 + 5 = 12 = 8 + 4; modern census 8 + 4 + 6 + 1 + 2 = 21.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'The exercise witness triangle has A(80, 360), B(560, 360), C(320, 120), and a vertical line enters side AB at P(248, 360). Verify the entry is genuine betweenness, find the exit through side AC with its parameter t, and check the LINE BC door — which door opens?',
            solution: [
              'Step 1 — entry: 80 < 248 < 560 on side AB — genuine betweenness (order axioms II.1–II.3 territory), not a vertex.',
              'Step 2 — the AC door: AC runs A + t(C − A) with x = 80 + 240t; 80 + 240t = 248 gives t = 168/240 = 0.7, and y = 360 − 240·0.7 = 192 — the exit Q(248, 192), strictly inside the side since 0 < 0.7 < 1.',
              'Step 3 — the BC door: on LINE BC, written B + s(C − B), the x-coordinate hits 248 at s = 312/240 = 1.3 > 1 — the crossing sits at (248, 48), above C and outside the side: that door is shut.',
              'Hence the forced exit is through AC at Q(248, 192), t = 0.7; the BC door is shut (s = 1.3 > 1) — Pasch’s II.5, computed.',
            ],
            answer: 'entry 80 < 248 < 560; exit Q(248, 192) at t = 0.7 on AC; BC door shut (s = 1.3 > 1, crossing at (248, 48)).',
            figures: [
              {
                caption: 'Solved on the figure: the exercise witness drawn true to scale — the orange line enters AB at P(248, 360), exits AC at Q(248, 192) with t = 168/240 = 0.7, and the dashed LINE BC extension meets it at (248, 48), above C: the shut door at s = 312/240 = 1.3, drawn as an open circle with the door-shut note.',
                svg: geo112S1('Pasch solved true to scale: the orange line enters side AB at P, exits side AC at Q with t = 0.7, and the dashed side-BC extension passes the crossing point beyond C', 'The witness triangle A, B, C with the entering vertical line through P and Q, the shut door marked at the crossing beyond C with an open circle, and the computed entry, exit and shut-door census in the caption band'),
              },
            ],
          },
          {
            q: 'Of any three points on a line, exactly one lies between the other two (axiom II.3). For the collinear triple A(80, 360), P(248, 360), B(560, 360), decide which point lies between, verify the other two betweenness statements fail, and say why exactly-one is the honest strength of the axiom.',
            solution: [
              'Step 1 — the x-coordinates order the triple: 80 < 248 < 560, so P(248, 360) lies between A and B on the line y = 360.',
              'Step 2 — check the other two: A between P and B would need 248 < 80 < 560 — false; B between A and P would need 80 < 560 < 248 — false. Exactly one of the three statements holds, as II.3 grants.',
              'Step 3 — why the axiom is needed: Euclid read such facts off diagrams; the rulebook grants them by II.3 so that proofs never depend on the drawing — and the same x-ordering check works on any drawn witness.',
              'Hence P lies between A and B — and II.3 guarantees it is the ONLY betweenness among the three pairs.',
            ],
            answer: 'P(248, 360) lies between A and B; the other two statements fail; II.3 grants exactly-one — no diagram needed.',
          },
          {
            q: 'Write out the enumerated axiom labels of the 1902 census group by group — I.1 to what, II.1 to what, what stands alone, IV.1 to what — count each group, and name the group and label of Pasch’s plane axiom in BOTH registers.',
            solution: [
              'Step 1 — incidence: I.1, I.2, I.3, I.4, I.5, I.6, I.7 — seven labels.',
              'Step 2 — order: II.1, II.2, II.3, II.4, II.5 — five labels; parallels: the single axiom III; congruence: IV.1 through IV.6 — six labels.',
              'Step 3 — Pasch’s seat: group II in both registers — II.5 in the 1902 census, II.4 after Moore’s 1902 deletion removed the old four-point II.4 and the group renumbered.',
              'Hence 7 + 5 + 1 + 6 (+ 1 for Archimedes’ V) = 20 numbered axioms; Pasch is II.5 (1902) and II.4 (modern).',
            ],
            answer: 'I.1–I.7 (7), II.1–II.5 (5), III (1), IV.1–IV.6 (6), V (1); Pasch: II.5 in 1902, II.4 today.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Lay off a copy of the right triangle with legs AB = 120 and AC = 160 (right angle at A) at a new point A′, turning the first leg by −30°. Use IV.1 and IV.4 to build the copy, and find the hypotenuse of the copy without measuring it.',
            solution: [
              'Step 1 — IV.1 lays the segment: from A′, on the turned line, lay off A′B′ = 120 in one and only one way — the −30° turn is free, since IV.1 fixes length and side, not direction.',
              'Step 2 — IV.4 lays the angle: at A′ lay off the included right angle on the other side of A′B′; then IV.1 again gives A′C′ = 160. cos 30° = 0.8660254 would fix the copy’s coordinates if a figure were drawn — but nothing is slid.',
              'Step 3 — the third side: the legs alone decide nothing about it — IV.6 (the SAS axiom) reads the hypotenuse off the laid-off parts: 120² + 160² = 14400 + 25600 = 40000 = 200², so B′C′ = 200, congruent to BC.',
              'Hence the copy carries legs 120 and 160 with the right angle laid off by IV.4, and IV.6 returns B′C′ = 200 — the transport complete with no motion anywhere.',
            ],
            answer: 'A′B′ = 120 and A′C′ = 160 laid off by IV.1/IV.4 at −30°; B′C′ = 200 by IV.6 (120² + 160² = 40000 = 200²).',
            figures: [
              {
                caption: 'Solved on the figure: the original 120-160-200 right triangle beside the copy laid off at A′ with the −30° turn — the legs are exactly 120 and 160 (rotation preserves what IV.1 and IV.4 lay off), the rotated right-angle square marks the carried included angle, and the IV.6 verdict B′C′ = 200 is labelled on the copy’s hypotenuse.',
                svg: geo112S3('Congruence transport solved: laying off a segment by compass arcs and reading the circle-line meeting as a quadratic', 'The transport construction with the compass arcs at the two endpoints, the transported segment marked, and the circle meeting the line at the constructed point'),
              },
            ],
          },
          {
            q: 'E. H. Moore (1902) proved the 1899 four-point ordering axiom II.4 redundant. State what follows from what, explain why a redundant axiom is deleted rather than kept, and give the ledger line that records the deletion.',
            solution: [
              'Step 1 — what follows from what: the four-point arrangement of the old II.4 is derivable from the linear order axioms II.1–II.3 together with the plane axiom II.5.',
              'Step 2 — why delete: an axiom that can be PROVED from its siblings does no work — keeping it would let proofs cite it without ever needing it; later editions delete it and renumber Pasch from II.5 to II.4.',
              'Step 3 — the ledger: 20 + 1 (the incidence split) − 1 (Moore’s deletion) + 1 (the completeness remark) = 21, with the cancellation 7 + 5 = 12 = 8 + 4 keeping the first two groups’ total fixed.',
              'Hence the deletion is the model-method run in reverse: one proof, one axiom retired — the ledger records 20 + 1 − 1 + 1 = 21.',
            ],
            answer: 'II.4 follows from II.1–II.3 with II.5; proved axioms are deleted; ledger 20 + 1 − 1 + 1 = 21.',
          },
          {
            q: 'The modern incidence group holds 8 axioms where the 1902 edition held 7. Explain the split that adds one — why old I.7 became I.3 and I.8 — and show the cancellation that keeps the census arithmetic honest.',
            solution: [
              'Step 1 — old I.7 packed three existence clauses into one axiom: that at least one point exists, that at least one line exists, and that enough points lie on lines and in planes for incidence to bite.',
              'Step 2 — modern editions split it: I.3 and I.8 carry the existence clauses separately, so the incidence count runs 7 + 1 = 8.',
              'Step 3 — the cancellation: the split’s +1 in group I cancels Moore’s −1 in group II — 7 + 5 = 12 = 8 + 4 — so the census moves from 20 (+ 1) to 8 + 4 + 6 + 1 + 2 = 21 with no axiom smuggled in or out.',
              'Hence 7 + 1 = 8 in group I, the cancellation 7 + 5 = 12 = 8 + 4, and the modern total 8 + 4 + 6 + 1 + 2 = 21.',
            ],
            answer: 'old I.7 split into I.3 + I.8 (7 + 1 = 8); cancellation 7 + 5 = 12 = 8 + 4; modern census 8 + 4 + 6 + 1 + 2 = 21.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'The doors-reversed witness: triangle A(60, 320), B(540, 320), C(300, 60), entry P(420, 320). Both doors must be checked: find the AC parameter t and the BC parameter s, decide which door opens, and give the exit point.',
            solution: [
              'Step 1 — entry: 60 < 420 < 540 on side AB — genuine betweenness, no vertex touched.',
              'Step 2 — the AC door: on LINE AC, A + t(C − A) with x = 60 + 240t; 60 + 240t = 420 gives t = 360/240 = 1.5 > 1 — the crossing lies beyond C, so the AC door is shut.',
              'Step 3 — the BC door: on LINE BC, B + s(C − B) with x = 540 − 240s; 540 − 240s = 420 gives s = 120/240 = 0.5, strictly inside — and y = 320 − 260·0.5 = 190.',
              'Hence the exit lands ON side BC at the midpoint Q(420, 190), s = 0.5, while the AC door stays shut at t = 1.5 — the axiom’s other allowed ending.',
            ],
            answer: 't = 1.5 (AC door shut); s = 0.5 — exit Q(420, 190), the midpoint of BC.',
            figures: [
              {
                caption: 'Solved on the figure: the doors-reversed witness — the orange line enters AB at P(420, 320) and exits ON side BC at its midpoint Q(420, 190) (s = 120/240 = 0.5), while the dashed LINE AC extension beyond C carries the shut door: t = 360/240 = 1.5, marked with the open circle and the door-shut note.',
                svg: geo112S2('Pasch with the doors reversed: the AC door shut at t = 1.5 beyond C and the exit landing on side BC at its midpoint', 'The triangle A, B, C with the entering line through P on AB, the shut AC door beyond C, and the forced exit Q on BC drawn true to scale'),
              },
            ],
          },
          {
            q: 'The arithmetic model Ω: verify that (√2)² = 2, decide whether (1, 1) and (√2, √2) lie on the line x − y = 0 and whether (1, 2) does, and explain why Ω is countable — then say what all this certifies and what it cannot.',
            solution: [
              'Step 1 — closure: √2 is one application of the root operation to 2, and squaring returns (√2)² = 2 exactly — Ω is closed under the operations that built it.',
              'Step 2 — incidence is algebra: 1 − 1 = 0, so (1, 1) lies on x − y = 0; √2 − √2 = 0, so (√2, √2) lies on it too; 1 − 2 = −1 ≠ 0, so (1, 2) does not — no picture consulted.',
              'Step 3 — countability: build Ω in depths — Ω₀ = {1}; Ω₁ = {0, 1, 2} (one operation each); Ω₂ holds nine values. Each depth is finite and every element has a finite construction depth, so Ω is a countable union of finite sets.',
              'Step 4 — the verdict: one model where groups I–IV with Archimedes hold proves consistency — a contradiction derivable from the axioms would hold in every model, and here is a world where they all hold. Every element of Ω is algebraic (√2 is a root of x² − 2), π is transcendental and absent — so Ω cannot satisfy the completeness axiom, which is exactly the independence proof of that axiom.',
              'Hence Ω certifies consistency for groups I–IV with Archimedes and independence for completeness — and its own consistency is honestly flagged to arithmetic, not dodged.',
            ],
            answer: '(√2)² = 2; (1, 1) and (√2, √2) on x − y = 0, (1, 2) off it; Ω countable (Ω₀ = {1}, Ω₁ = {0, 1, 2}, Ω₂ nine values); consistency for I–IV + Archimedes, independence for completeness (π absent).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Essay with computations. The rulebook’s three purchases in this lesson are consistency, independence, and the death of the self-evident ideal. State what each purchase costs and what certifies it, run the Archimedean ladder for s = 1, 0.5 and 2 against B = 7.3 as the continuity exhibit, and close with the honest flag this lesson leaves for Lesson 11.3.',
            solution: [
              'Step 1 — consistency, certified by ONE model: the arithmetic model Ω, built from 1 by +, −, ×, ÷ and square roots, satisfies groups I–IV with Archimedes at once — so no contradiction is derivable from them, because a contradiction would hold in every model and here is one world where the axioms all hold.',
              'Step 2 — independence, certified by ONE model per axiom: Ω misses π (every element is algebraic; π is transcendental), so the completeness axiom cannot be proved from its siblings; and a deny-the-fifth plane — every group intact except the unique-parallel axiom III — shows the parallel axiom is independent too. Moore’s 1902 deletion of the four-point II.4 is the same method run in reverse: one proof retires one axiom.',
              'Step 3 — the continuity exhibit, computed: with B = 7.3, the minimal step counts are 8 for s = 1 (7 < 7.3 < 8), 15 for s = 0.5 (7.0 ≤ 7.3 < 7.5), and 4 for s = 2 (6 ≤ 7.3 < 8) — each equal to floor(B/s) + 1. No bound is safe and no step size too small: that is the licence group V grants, and it is postulated, not proved.',
              'Step 4 — the death of self-evidence: an axiom now needs two credentials — consistency with its siblings and independence from them — and neither is self-evidence. Hilbert kept the fifth postulate without finding it obvious, added the completeness axiom that nobody intuits, and left the primitives without meanings beyond the axioms. Self-evidence was psychology; the two credentials are mathematics.',
              'Step 5 — the honest flag: this lesson NAMES the deny-the-fifth worlds and stops — the model tour (many parallels, no parallels, and what survives each denial) is Lesson 11.3’s business, one axiom away.',
              'Hence consistency by one model, independence by one model per axiom, self-evidence retired for the two credentials — with the ladder witnesses 8, 15, 4 as group V’s computed exhibit.',
            ],
            answer: 'consistency: Ω satisfies I–IV + Archimedes; independence: Ω misses π (completeness), deny-the-fifth planes (III); ladder n = floor(B/s) + 1 → 8, 15, 4 at B = 7.3; self-evidence replaced by the two credentials; 11.3 tours the denied axiom.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The census equation (1902 register)',
      latex: '7_{\\mathrm{I}} + 5_{\\mathrm{II}} + 1_{\\mathrm{III}} + 6_{\\mathrm{IV}} + 1_{\\mathrm{V}} = 20',
      note: 'Equation (11.3), read off the Townsend edition’s own listing — I, 1–7; II, 1–5; III; IV, 1–6; V. Adding the completeness remark (French translation, 1900) gives 21; the modern regrouping gives 8 + 4 + 6 + 1 + 2 = 21. State the edition whenever the census is quoted — the number is only as correct as its register is honest.',
    },
    {
      kind: 'formula',
      name: 'The edition ledger',
      latex: '20 + 1 - 1 + 1 = 21, \\qquad 7 + 5 = 12 = 8 + 4',
      note: 'the split (old I.7 into modern I.3 and I.8) adds one incidence axiom; Moore’s 1902 proof deletes the four-point II.4 and renumbers Pasch to II.4; the completeness remark adds one. The cancellation 7 + 5 = 12 = 8 + 4 shows the first two groups’ total never moves — no axiom smuggled in or out.',
    },
    {
      kind: 'formula',
      name: 'Pasch’s dichotomy',
      latex: '\\ell \\text{ meets side } AB \\Rightarrow \\ell \\text{ meets } AC \\text{ or } BC',
      note: 'the plane order axiom (II.5 in 1902, II.4 today): one entry, one forced exit, no third ending, no vertex slide. The two doors are computed, never sketched — the lesson’s witnesses: exit at t = 0.55 with the BC door shut at s = 1.4090909; exit at t = 0.7 with s = 1.3; doors reversed with t = 1.5 shut and s = 0.5 open at the midpoint.',
    },
    {
      kind: 'formula',
      name: 'The two doors, parameterised',
      latex: 'Q = A + t\\,(C - A), \\; 0 < t < 1 \\text{ (door open)}; \\qquad s > 1 \\text{ (door shut)}',
      note: 'write each side as a parameter walk from its first endpoint; a parameter strictly between 0 and 1 is an exit through the side, a parameter past 1 marks the door shut. The body witness: entry P(210, 320) between A and B, exit Q(210, 193.5) at t = 0.55, the BC door shut at s = 1.4090909 — and the fresh exercise witnesses: t = 0.7 with s = 1.3, and t = 1.5 shut with s = 0.5 open.',
    },
    {
      kind: 'formula',
      name: 'The Archimedean ladder (group V)',
      latex: 'n_{\\min} = \\lfloor B/s \\rfloor + 1',
      note: 'the minimal number of steps of size s that climbs past any bound B: at B = 7.3 the ladder yields n = 8 for s = 1 (7 < 7.3 < 8), n = 15 for s = 0.5 (7.0 ≤ 7.3 < 7.5) and n = 4 for s = 2 (6 ≤ 7.3 < 8). No bound is safe, no step too small — the licence behind every measured length, and the exhibit the L6 essay re-derives.',
    },
    {
      kind: 'formula',
      name: 'The arithmetic model Ω (the consistency witness)',
      latex: '(\\sqrt{2})^{2} = 2, \\qquad ux + vy + w = 0',
      note: 'Equation (11.4)’s model in its cheapest checks: Ω is closed under the operations that built it (squaring √2 returns 2); incidence is school algebra — (1, 1) and (√2, √2) lie on x − y = 0, (1, 2) does not — and the finite-depth enumeration (Ω₀ = {1}, Ω₁ = {0, 1, 2}, Ω₂ nine values) makes Ω countable with every element algebraic. Hence: consistency for groups I–IV with Archimedes, independence for completeness (π absent), and the honest flag that Ω’s own consistency rests on arithmetic.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'axiom group', def: 'The rulebook’s filing system: five families of axioms, each governing one primitive relation and patching one class of silent moves. The 1902 Townsend census runs 7 + 5 + 1 + 6 + 1 = 20 numbered axioms — incidence 7, order 5, parallels 1, congruence 6, continuity 1 — and the modern regrouping runs 8 + 4 + 6 + 1 + 2 = 21 with the completeness remark counted. Group numbers move between editions; the groups’ contents never do.' },
        { term: 'primitive (undefined term)', def: 'A word the theory never defines: point, line and plane in the modern register, with the relations lies on, between and congruent beside them. Hilbert’s lecture report — tables, chairs and beer mugs — states the doctrine: whatever satisfies the axioms plays the primitive’s role, so nothing mystical hides in the words, and no property beyond the axioms is available to proofs.' },
        { term: 'implicit definition', def: 'The honest meaning of definition by axiom list: the axioms pin down everything the theory will ever say about a primitive, so the axiom list itself is the primitive’s only definition — a job description rather than a dictionary entry. A move that works in pictures but appears in neither the axioms nor the theorems is a hole, and the history after 1899 is the history of finding holes and choosing to patch or to excise.' },
        { term: 'betweenness', def: 'The order relation on a line, governed by group II: of any three points on a line, exactly one lies between the other two (II.3). The relation Euclid used a hundred times without stating it; the rulebook grants it with five axioms in 1902 (four after Moore’s deletion renumbered the group). Its plane extension is Pasch’s axiom — the licence for every line that crosses a triangle interior.' },
        { term: 'Pasch’s axiom (II.5, later II.4)', def: 'The plane order axiom: a line in the plane of a triangle, passing through none of its vertices, that meets one side of the triangle must also meet one of the other two sides. Named by Moritz Pasch in 1882, postulated as II.5 in the 1902 census, renumbered II.4 after Moore’s 1902 deletion. No third ending exists and no vertex slide is permitted — the exit is forced, and both doors can be checked by computation (the lesson’s witnesses: t = 0.55 with the BC door shut at s = 1.4090909; t = 0.7 with s = 1.3; doors reversed, t = 1.5 shut and s = 0.5 open).' },
        { term: 'laying off (IV.1, IV.4)', def: 'The legal replacement for carrying a length or an angle: axiom IV.1 lays a segment off from a given point of a given line, on a given side of it, in one and only one way; IV.4 does the same for an angle in every figure. Together with the transfer and addition axioms IV.2, IV.3 and IV.5 they replace the Elements’ silent superposition — the slide behind Euclid I.4 — with six stated axioms and no motion anywhere; IV.6 reads the SAS consequences off the laid-off parts.' },
        { term: 'Archimedean axiom (V)', def: 'The continuity axiom of the 1902 census: given any two segments, some finite number of copies of the smaller, laid end to end, climbs past the larger. The minimal copy count is floor(B/s) + 1 — at B = 7.3 the ladder gives 8 steps for s = 1, 15 for s = 0.5, 4 for s = 2. No bound is safe and no step size too small: the licence behind every measured length, postulated rather than proved.' },
        { term: 'axiom of completeness (the seal)', def: 'The twenty-first axiom: absent from the 1899 first edition, added by Hilbert in the French translation of 1900, in the German text from the 1903 second edition as V.2 (the line-completeness form in later revisions). The 1902 translation carries it as a remark after group V and states that the book will make no use of it — a seal, not a working axiom. Its independence is exhibited by the arithmetic model Ω: countable, algebraic, π missing — completeness fails there while the other axioms succeed.' },
      ],
    },
    {
      kind: 'para',
      text: 'The chapter’s middle lesson, drawn one last time. Euclid built a cathedral and never audited the scaffolding: definitions that defined nothing, betweenness read off diagrams, superposition licensed by a common notion, measurement assumed. Hilbert’s 1899 rulebook replaced the scaffolding with a named structure — six primitives defined implicitly by five groups of axioms, twenty numbered in the 1902 translation (7 + 5 + 1 + 6 + 1 = 20), twenty-one counting the completeness seal and in the modern regrouping (8 + 4 + 6 + 1 + 2 = 21) — and the audit bought the three things a rulebook can buy: consistency, certified by one model where all the groups hold; independence, certified by one model per denied axiom; and the retirement of self-evidence for the two credentials an axiom actually needs. Proved here: nothing — that is the point of this lesson, stated plainly. Postulated here: twenty numbered axioms, each licensing exactly the move the Elements made silently, from the line that must exit a triangle to the measuring stick that climbs past any bound. And the door the rulebook unlocks stands one axiom away: deny the one-member group III and watch an honest geometry grow on the other side — Lesson 11.3’s tour through the non-Euclidean door, next.',
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

/* ================================================================== */
/* lesson 11.3 — from docs/research/geo-ch11-wip/part-geo113.ts            */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* SOURCE-SCAN (v9.2 amendment — studied, never reproduced):           */
/*  · REAL BOOK: Florian Cajori, A History of Mathematics (1893),      */
/*    'Synthetic Geometry' chapter (pp. 300–306) — full text:          */
/*    https://en.wikisource.org/wiki/A_History_of_Mathematics_(1893)/  */
/*      Recent_Times/Synthetic_Geometry                                */
/*    (Lobachevsky first printed in the Kazan Messenger 1829; Bolyai's */
/*    26-page Appendix 'The Science Absolute of Space' in the Tentamen */
/*    1832–33; Klein 1871 names elliptic/parabolic/hyperbolic;         */
/*    Beltrami's realisation on surfaces of constant curvature.)        */
/*  · Bonola, Non-Euclidean Geometry (1912 Dover reissue of the        */
/*    1912 English translation) — referenced through Wikisource's      */
/*    Lobachevsky author page (archive.org unreachable from this       */
/*    sandbox): https://en.wikisource.org/wiki/Author:Nikolai_Lobachevsky */
/*  · Poincaré disk distance: https://en.wikipedia.org/wiki/           */
/*    Poincar%C3%A9_disk_model (d = arcosh(1+δ), δ = 2|u−v|²/((1−|u|²)  */
/*    (1−|v|²)); geodesics = diameters + arcs orthogonal to boundary;  */
/*    the page cites Berger, Geometry II, ch. 9.6, Springer, p. 339).  */
/*  · Girard's theorem E = A+B+C−π, area = E·R², octant excess π/2:    */
/*    https://en.wikipedia.org/wiki/Spherical_trigonometry             */
/*    + https://mathworld.wolfram.com/SphericalExcess.html ('the value */
/*    of the excess is the solid angle in steradians').                */
/*  · Geodesics of the disk: https://mathworld.wolfram.com/            */
/*    PoincareHyperbolicDisk.html                                      */
/*  · MacTutor (University of St Andrews): /Biographies/Saccheri/,     */
/*    /Biographies/Bolyai/, /Biographies/Lobachevsky/, /Biographies/  */
/*    Gauss/ (Hanover survey from 1818; heliotrope; Gauss's geodesy    */
/*    and the axiom of parallels).                                     */
/*  · History register + Gauss: https://en.wikipedia.org/wiki/         */
/*    Non-Euclidean_geometry and /wiki/Carl_Friedrich_Gauss (survey of */
/*    the Kingdom of Hanover 1820–1844, heliotrope 1821).              */
/*  · Hyperbolic angle sum < π, defect law, ideal triangle bound πR²:  */
/*    https://en.wikipedia.org/wiki/Hyperbolic_geometry                */
/*  · Elliptic no-parallels: https://en.wikipedia.org/wiki/            */
/*    Elliptic_geometry                                                */
/*  Every roster, witness, figure, exercise and quiz item below is     */
/*  OUR OWN; every drawn value is recomputed by the v-geo113 engine.   */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — violet family,      */
/* hue-shifted to the non-Euclidean close of the proof chapter)        */
/* ------------------------------------------------------------------ */
const c113 = {
  ink: '#4c1d95', // primary text — deep violet ink
  mid: '#6d28d9', // mid indigo — model disks, curvature
  teal: '#0e7490', // geodesics, secondary structure, sibling worlds
  amber: '#b45309', // boundary parallels, sums, key values
  orange: '#c2410c', // ticks, highlights, the fan between
  red: '#b91c1c', // centres, right angles, the meeting line
  green: '#15803d', // verdicts, EXACT flags, the honest yes
  panel: '#e0e7ff', // indigo tinted fill
  panel2: '#f3e8ff', // lilac tinted fill
  sep: '#c7d2fe', // light separators (bar fills)
  faint: '#a5b4fc', // faint arcs, dashed sweeps
  white: '#ffffff',
  paper: '#eef2ff',
} // mid indigo — model disks, curvature
const f113 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo113 SVG helpers (plain text only — no $, minus is U+2212;        */
/* every figure ships role="img" + <title> + <desc>)                   */
/* ------------------------------------------------------------------ */
const geo113Txt = (
  x: number, y: number, s: string,
  size = 13, color = c113.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${f113}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo113Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c113.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo113Dot = (x: number, y: number, color = c113.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo113Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo113Circ = (cx: number, cy: number, r: number, color = c113.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc on a screen circle: a0, a1 in radians of SCREEN angle (0 = east,
 *  positive = visually clockwise since y runs down) */
const geo113Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  let d = a1 - a0
  while (d > Math.PI) d -= 2 * Math.PI
  while (d < -Math.PI) d += 2 * Math.PI
  const sweep = d > 0 ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** geodesic arc of the Poincaré disk: the short arc of the circle with
 *  centre (cu,cv) and radius r (disk units), drawn between two disk
 *  points (au,av) → (bu,bv); ox,oy = disk centre on screen, s = px per unit */
const geo113Geo = (
  ox: number, oy: number, s: number,
  cu: number, cv: number, r: number,
  au: number, av: number, bu: number, bv: number,
  color: string, w = 2.6, dash = '',
): string => {
  const cx = ox + cu * s, cy = oy - cv * s, rr = r * s
  const a0 = Math.atan2(oy - av * s - cy, ox + au * s - cx)
  const a1 = Math.atan2(oy - bv * s - cy, ox + bu * s - cx)
  return geo113Arc(cx, cy, rr, a0, a1, color, w, dash)
}

/** filled sector: math angles m0..m1 in degrees, anticlockwise positive */
const geo113Sector = (
  cx: number, cy: number, r: number, m0: number, m1: number,
  fill: string, fillOp: number,
): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fill}" fill-opacity="${fillOp}"/>`
}

/** arc segment on a math-angle circle (degrees), for angle marks */
const geo113Mark = (
  cx: number, cy: number, r: number, m0: number, m1: number, color: string, w = 2,
): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

const geo113RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 12, color = c113.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo113Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — the two doors: the angle-sum census (three mini    */
/* panels, each true to scale).                                        */
/*  · Euclid: equilateral triangle, side 120 px, height 103.923 px     */
/*    (120·√3/2 — the screen triangle is exactly equilateral).         */
/*  · Hyperbolic: the witness triangle O=(0,0), B=(0.5,0), C=(0,0.5)   */
/*    in the unit disk, drawn at s = 72 px/unit; the third side is the */
/*    arc of the circle x²+y²−2.5x−2.5y+1 = 0 (centre (1.25,1.25),     */
/*    r = √2.125 — orthogonal to the boundary, verified by engine).    */
/*    Angles 90°, 30.9637565°, 30.9637565° → sum 151.9275131°.         */
/*  · Elliptic: the octant seen from the pole — a quarter disc, all   */
/*    three angles reading true 90°; sum 270°.                         */
/* ------------------------------------------------------------------ */
const geo113B1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo113Txt(320, 22, 'THE ANGLE-SUM CENSUS — ONE QUESTION, THREE DOORS', 13, c113.ink, 'middle', '700'))
  // ---- panel 1: Euclid (equilateral, true to scale) ----
  const ax = 106, ay = 196, half = 60, hh = 60 * Math.sqrt(3) // 103.923
  parts.push(geo113Txt(106, 52, 'EUCLID’S DOOR', 12.5, c113.teal, 'middle', '700'))
  parts.push(geo113Txt(106, 68, 'the fifth postulate holds', 11, c113.teal))
  parts.push(geo113Poly([[ax - half, ay], [ax + half, ay], [ax, ay - hh]], c113.panel, 0.55, c113.teal, 2.8))
  parts.push(geo113Mark(ax - half, ay, 16, 0, 60, c113.orange, 2))
  parts.push(geo113Mark(ax + half, ay, 16, 120, 180, c113.orange, 2))
  parts.push(geo113Mark(ax, ay - hh, 16, 240, 300, c113.orange, 2))
  parts.push(geo113Txt(ax - 30, ay - 12, '60°', 11, c113.orange))
  parts.push(geo113Txt(ax + 30, ay - 12, '60°', 11, c113.orange))
  parts.push(geo113Txt(ax, ay - hh + 24, '60°', 11, c113.orange))
  parts.push(geo113Txt(106, 232, 'angle sum 180° exactly', 12, c113.ink, 'middle', '700'))
  parts.push(geo113Txt(106, 248, 'two right angles, no more', 11, c113.ink))
  // ---- panel 2: hyperbolic (the witness triangle in the disk) ----
  const cx2 = 320, cy2 = 156, s2 = 72
  parts.push(geo113Txt(cx2, 52, 'THE HYPERBOLIC DOOR', 12.5, c113.mid, 'middle', '700'))
  parts.push(geo113Txt(cx2, 68, 'the fifth denied — too many parallels', 11, c113.mid))
  parts.push(geo113Circ(cx2, cy2, s2, c113.faint, 2.2))
  const O = [cx2, cy2], B = [cx2 + 0.5 * s2, cy2], C = [cx2, cy2 - 0.5 * s2]
  parts.push(geo113Poly([[O[0], O[1]], [B[0], B[1]], [C[0], C[1]]], c113.panel2, 0.6, c113.mid, 2.6))
  parts.push(geo113Geo(cx2, cy2, s2, 1.25, 1.25, Math.sqrt(2.125), 0.5, 0, 0, 0.5, c113.mid, 2.6))
  parts.push(geo113Line(O[0], O[1], B[0], B[1], c113.ink, 2.6))
  parts.push(geo113Line(O[0], O[1], C[0], C[1], c113.ink, 2.6))
  parts.push(geo113RA(O[0], O[1], 1, 0, 0, -1, 11, c113.red))
  parts.push(geo113Txt(O[0] + 22, O[1] - 8, '90°', 11, c113.red))
  parts.push(geo113Txt(B[0] + 26, B[1] + 2, '30.96°', 11, c113.orange, 'start'))
  parts.push(geo113Txt(C[0] - 6, C[1] - 12, '30.96°', 11, c113.orange, 'end'))
  parts.push(geo113Dot(O[0], O[1], c113.red, 3.5), geo113Dot(B[0], B[1], c113.ink, 3.5), geo113Dot(C[0], C[1], c113.ink, 3.5))
  parts.push(geo113Txt(cx2, 258, 'angle sum 151.9275131°', 12, c113.ink, 'middle', '700'))
  parts.push(geo113Txt(cx2, 274, 'the 28.0724869° of defect is its area (in rad)', 11, c113.ink))
  // ---- panel 3: elliptic (octant from the pole, true 90° marks) ----
  const cx3 = 534, cy3 = 156, s3 = 72
  parts.push(geo113Txt(cx3, 52, 'THE ELLIPTIC DOOR', 12.5, c113.amber, 'middle', '700'))
  parts.push(geo113Txt(cx3, 68, 'the fifth: no parallels', 11, c113.amber))
  parts.push(geo113Circ(cx3, cy3, s3, c113.faint, 2.2))
  parts.push(geo113Sector(cx3, cy3, s3, 0, 90, c113.panel2, 0.6))
  parts.push(geo113Line(cx3, cy3, cx3 + s3, cy3, c113.amber, 2.6))
  parts.push(geo113Line(cx3, cy3, cx3, cy3 - s3, c113.amber, 2.6))
  parts.push(geo113Mark(cx3, cy3, s3, 0, 90, c113.amber, 2.6))
  parts.push(geo113RA(cx3, cy3, 1, 0, 0, -1, 11, c113.red))
  parts.push(geo113RA(cx3 + s3, cy3, -1, 0, 0, -1, 11, c113.red))
  parts.push(geo113RA(cx3, cy3 - s3, 0, 1, 1, 0, 11, c113.red))
  parts.push(geo113Txt(cx3 + 22, cy3 - 8, '90°', 11, c113.red))
  parts.push(geo113Txt(cx3 + s3 - 4, cy3 + 18, '90°', 11, c113.red))
  parts.push(geo113Txt(cx3 + 26, cy3 - s3 + 8, '90°', 11, c113.red))
  parts.push(geo113Dot(cx3, cy3, c113.red, 3.5))
  parts.push(geo113Txt(cx3, 258, 'angle sum 270° exactly', 12, c113.ink, 'middle', '700'))
  parts.push(geo113Txt(cx3, 274, 'excess 90° = π/2 rad = area', 11, c113.ink))
  // ---- the census band ----
  parts.push(geo113Line(40, 300, 600, 300, c113.sep, 1.6))
  parts.push(geo113Txt(320, 322, 'THE CENSUS: Euclid = 180° · hyperbolic &lt; 180° · elliptic &gt; 180°', 12, c113.ink))
  parts.push(geo113Txt(320, 342, 'small triangles cheat towards 180° in every world — flatness hides the sign', 11, c113.teal))
  return geo113Svg(640, 366, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — the hyperbolic parallel fan, drawn true to scale   */
/* in the unit disk at s = 190 px/unit, centre (320,230).              */
/* ℓ = the horizontal diameter (ideal points (±1,0)). P = (0,0.55).    */
/* Every geodesic through P is the arc of x²+y²+Dx−2.3681818y+1 = 0:   */
/* the two boundary parallels (D = ±2, centre (±1,1.1840909),          */
/* r = 1.1840909) land on the ideal points of ℓ; D = −1.4, 0, 1.4 give */
/* three of the infinitely many parallels between them; D = 3 meets ℓ  */
/* at x = (√5−3)/2 = −0.3820. All centres verified by engine.          */
/* ------------------------------------------------------------------ */
const geo113B2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const ox = 320, oy = 230, s = 190
  const E0 = (1 + 0.55 * 0.55) / 0.55 // 2.3681818
  parts.push(geo113Txt(320, 24, 'THROUGH P, TOO MANY PARALLELS — THE FAN, TRUE TO SCALE IN THE DISK', 13, c113.ink, 'middle', '700'))
  parts.push(geo113Circ(ox, oy, s, c113.faint, 2.4))
  // ℓ: the horizontal diameter
  parts.push(geo113Line(ox - s, oy, ox + s, oy, c113.ink, 3))
  parts.push(geo113Txt(ox - s + 4, oy + 20, 'ℓ — a geodesic (a diameter of the disk)', 12, c113.ink, 'start'))
  parts.push(geo113Dot(ox - s, oy, c113.ink, 4.5), geo113Dot(ox + s, oy, c113.ink, 4.5))
  parts.push(geo113Txt(ox - s, oy - 12, 'ideal point', 10.5, c113.ink))
  parts.push(geo113Txt(ox + s, oy - 12, 'ideal point', 10.5, c113.ink))
  // three of the infinitely many parallels (D = −1.4, 0, +1.4); endpoints
  // are the exact circle∩boundary intersections (engine-certified)
  const P = [ox, oy - 0.55 * s]
  parts.push(geo113Geo(ox, oy, s, 0.7, E0 / 2, Math.sqrt((1.96 + E0 * E0) / 4 - 1), 0, 0.55, 0.9610464, 0.2763872, c113.faint, 2.2, '7 5'))
  parts.push(geo113Geo(ox, oy, s, -0.7, E0 / 2, Math.sqrt((1.96 + E0 * E0) / 4 - 1), 0, 0.55, -0.9610464, 0.2763872, c113.faint, 2.2, '7 5'))
  parts.push(geo113Geo(ox, oy, s, 0, E0 / 2, Math.sqrt((E0 * E0) / 4 - 1), 0, 0.55, 0.5355086, 0.8445298, c113.faint, 2.2, '7 5'))
  // the two boundary parallels (D = ±2)
  parts.push(geo113Geo(ox, oy, s, 1, E0 / 2, Math.sqrt((4 + E0 * E0) / 4 - 1), 0, 0.55, 1, 0, c113.amber, 3))
  parts.push(geo113Geo(ox, oy, s, -1, E0 / 2, Math.sqrt((4 + E0 * E0) / 4 - 1), 0, 0.55, -1, 0, c113.amber, 3))
  // one line that does meet ℓ (D = 3, dashed red)
  parts.push(geo113Geo(ox, oy, s, -1.5, E0 / 2, Math.sqrt((9 + E0 * E0) / 4 - 1), 0, 0.55, -0.3819660, 0, c113.red, 2.4, '6 5'))
  parts.push(geo113Dot(ox + (-0.3819660) * s, oy, c113.red, 4))
  parts.push(geo113Txt(ox - 0.3819660 * s - 8, oy - 14, 'meets ℓ', 11, c113.red, 'end'))
  // P and the labels
  parts.push(geo113Dot(P[0], P[1], c113.red, 5))
  parts.push(geo113Txt(P[0] + 12, P[1] - 10, 'P (off ℓ)', 12, c113.red, 'start', '700'))
  parts.push(geo113Txt(452, 96, 'the two boundary', 11.5, c113.amber, 'start', '700'))
  parts.push(geo113Txt(452, 112, 'parallels — they only', 11.5, c113.amber, 'start'))
  parts.push(geo113Txt(452, 128, 'reach ℓ at its ideal', 11.5, c113.amber, 'start'))
  parts.push(geo113Txt(452, 144, 'points, never inside', 11.5, c113.amber, 'start'))
  parts.push(geo113Txt(140, 96, 'a fan of parallels', 11.5, c113.mid, 'end', '700'))
  parts.push(geo113Txt(140, 112, 'between them —', 11.5, c113.mid, 'end'))
  parts.push(geo113Txt(140, 128, 'infinitely many,', 11.5, c113.mid, 'end'))
  parts.push(geo113Txt(140, 144, 'none ever meeting ℓ', 11.5, c113.mid, 'end'))
  parts.push(geo113Line(40, 408, 600, 408, c113.sep, 1.6))
  parts.push(geo113Txt(320, 428, 'HYPERBOLIC PARALLEL AXIOM: through P pass INFINITELY many parallels — the fan', 12, c113.ink))
  parts.push(geo113Txt(320, 446, 'every arc through P: x²+y²+Dx−2.3681818y+1 = 0 — D = ±2 give the boundary pair', 11, c113.teal))
  return geo113Svg(640, 468, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the Poincaré disk with two geodesics (true scale,  */
/* s = 160 px/unit, centre (320,200)): the vertical diameter, and the  */
/* arch x²+y²−3.1114477y+1 = 0 (centre (0,1.5557238), r = 1.1917536)   */
/* through the boundary points at 40° and 140°. The arch meets the     */
/* boundary at true right angles — the red squares are drawn with the  */
/* real tangent directions (the model is conformal).                   */
/* ------------------------------------------------------------------ */
const geo113B3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const ox = 320, oy = 200, s = 160
  const c40 = Math.cos((40 * Math.PI) / 180), s40 = Math.sin((40 * Math.PI) / 180)
  const E = 2 / s40 // 3.1114477
  const cy0 = E / 2, r0 = Math.sqrt((E * E) / 4 - 1) // 1.5557238, 1.1917536
  parts.push(geo113Txt(320, 24, 'THE POINCARÉ DISK — WHAT COUNTS AS “STRAIGHT”', 13, c113.ink, 'middle', '700'))
  parts.push(geo113Circ(ox, oy, s, c113.faint, 2.6))
  // geodesic 1: the vertical diameter
  parts.push(geo113Line(ox, oy + s, ox, oy - s, c113.teal, 3))
  parts.push(geo113Txt(ox + 10, oy + s - 16, 'a diameter — geodesic 1', 11.5, c113.teal, 'start', '700'))
  // geodesic 2: the orthogonal arch through 40° and 140°
  parts.push(geo113Geo(ox, oy, s, 0, cy0, r0, c40, s40, -c40, s40, c113.mid, 3))
  parts.push(geo113Txt(ox, oy - s40 * s + 40, 'an arc orthogonal to the boundary — geodesic 2', 11.5, c113.mid, 'middle', '700'))
  // the orthogonal landings: red squares from real tangents
  for (const sgn of [1, -1]) {
    const px = ox + sgn * c40 * s, py = oy - s40 * s
    const bx = -sgn * s40, by = -c40 // boundary tangent (screen, y down)
    const ax = sgn * c40, ay = s40    // arc tangent = boundary radius dir (screen)
    parts.push(geo113RA(px, py, bx, by, ax, ay, 11, c113.red))
    parts.push(geo113Dot(px, py, c113.red, 4))
  }
  parts.push(geo113Txt(ox - c40 * s - 10, oy - s40 * s - 12, 'lands at 90°', 11, c113.red, 'end'))
  parts.push(geo113Txt(ox + c40 * s + 10, oy - s40 * s - 12, 'lands at 90°', 11, c113.red, 'start'))
  parts.push(geo113Txt(ox, oy + s + 22, 'the boundary is NOT part of the world — its points are ideal, at infinite distance', 11.5, c113.ink))
  parts.push(geo113Line(40, 392, 600, 392, c113.sep, 1.6))
  parts.push(geo113Txt(320, 410, 'GEODESICS = diameters + arcs meeting the boundary at 90° — the model is conformal', 11.5, c113.ink))
  parts.push(geo113Txt(320, 428, 'verified: x²+y²−3.1114477y+1 = 0 meets the boundary x²+y² = 1 at right angles', 11.5, c113.teal))
  return geo113Svg(640, 446, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the disk distance census along one radius (true    */
/* scale, s = 175 px/unit, centre (320,210)): ticks at the four pinned */
/* witnesses — 1/√5 = 0.4472136, 0.5, 9/√181 = 0.6689647, 0.9 — with   */
/* the computed hyperbolic distances and their cosh values; labels     */
/* staggered above and below; the Euclidean ruler below for contrast.  */
/* ------------------------------------------------------------------ */
const geo113B4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const ox = 320, oy = 210, s = 175
  const wits: Array<[number, string, string, number]> = [
    [1 / Math.sqrt(5), 'd = arccosh 1.5 = 0.9624237', 'cosh d = 1.5', -44],
    [0.5, 'd = arccosh(5/3) = ln 3 = 1.0986123', 'cosh d = 5/3', 46],
    [9 / Math.sqrt(181), 'd = arccosh 2.62 = 1.6177339', 'cosh d = 2.62', -76],
    [0.9, 'd = arccosh(9.5263158) = ln 19 = 2.9444390', 'cosh d = 9.5263158', 76],
  ]
  parts.push(geo113Txt(320, 24, 'THE DISK DISTANCE CENSUS — THE EDGE STRETCHES, THE MIDDLE LIES', 13, c113.ink, 'middle', '700'))
  parts.push(geo113Circ(ox, oy, s, c113.faint, 2.6))
  parts.push(geo113Line(ox - s, oy, ox + s, oy, c113.sep, 2))
  parts.push(geo113Dot(ox, oy, c113.red, 4.5))
  parts.push(geo113Txt(ox - 10, oy + 18, 'O', 12, c113.red, 'end', '700'))
  for (const [rho, dTxt, cTxt, yy] of wits) {
    const x = ox + rho * s
    const above = yy < 0
    parts.push(geo113Line(x, oy - 8, x, oy + 8, c113.orange, 2.2))
    parts.push(geo113Dot(x, oy, c113.mid, 3.5))
    parts.push(geo113Line(x, oy + (above ? -10 : 10), x, oy + yy + (above ? -8 : 8), c113.sep, 1.4))
    parts.push(geo113Txt(x, oy + yy, dTxt, 11, c113.ink, 'middle', '700'))
    parts.push(geo113Txt(x, oy + yy + (above ? -14 : 14), cTxt, 10.5, c113.teal))
  }
  parts.push(geo113Txt(ox + s - 4, oy - 12, 'boundary (infinite)', 11, c113.amber, 'end', '700'))
  // the Euclidean ruler strip for contrast
  parts.push(geo113Line(ox - s, oy + 110, ox + s, oy + 110, c113.teal, 2))
  for (const t of [0, 0.25, 0.5, 0.75, 1]) {
    const x = ox + t * s
    parts.push(geo113Line(x, oy + 104, x, oy + 116, c113.teal, 2))
    parts.push(geo113Txt(x, oy + 132, `${t}`, 10.5, c113.teal))
  }
  parts.push(geo113Txt(ox - s - 6, oy + 114, 'the Euclidean ruler:', 11, c113.teal, 'end'))
  parts.push(geo113Txt(ox + s + 6, oy + 114, 'equal steps', 11, c113.teal, 'start'))
  parts.push(geo113Line(40, 392, 600, 392, c113.sep, 1.6))
  parts.push(geo113Txt(320, 410, 'the disk’s truth: 0.4472136 → 0.9624237;  0.9 → 2.9444390 — the walk never ends', 11.5, c113.ink))
  parts.push(geo113Txt(320, 428, 'machine: cosh d = 1 + 2|z−w|²/((1−|z|²)(1−|w|²)) — pinned and certified', 11.5, c113.teal))
  parts.push(geo113Txt(320, 446, 'additivity ln 3 + ln(19/3) = ln 19 ✓;  the 0.05 step: 0.1000835 at O, 0.7191227 at 0.9', 11.5, c113.teal))
  return geo113Svg(640, 464, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — the octant triangle on the sphere (two panels).    */
/* LEFT: polar top view — the octant is a true quarter disc (radius    */
/* 96 px), all three angles reading 90°, area = 1/8 of the sphere.     */
/* RIGHT: 3/4 orthographic globe, view direction (1,1,1)/√3, the       */
/* octant arcs sampled at 48 points each and projected — true to scale. */
/* ------------------------------------------------------------------ */
const geo113B5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo113Txt(320, 24, 'THE OCTANT TRIANGLE — THREE RIGHT ANGLES, ONE EXCESS MACHINE', 13, c113.ink, 'middle', '700'))
  // ---- left: polar view (quarter disc, all angles read true) ----
  const cx1 = 160, cy1 = 176, r1 = 88
  parts.push(geo113Txt(cx1, 54, 'seen from the pole:', 12, c113.teal, 'middle', '700'))
  parts.push(geo113Txt(cx1, 70, 'the octant is a quarter disc', 11, c113.teal))
  parts.push(geo113Circ(cx1, cy1, r1, c113.faint, 2.2))
  parts.push(geo113Sector(cx1, cy1, r1, 0, 90, c113.panel2, 0.6))
  parts.push(geo113Line(cx1, cy1, cx1 + r1, cy1, c113.mid, 2.8))
  parts.push(geo113Line(cx1, cy1, cx1, cy1 - r1, c113.mid, 2.8))
  parts.push(geo113Mark(cx1, cy1, r1, 0, 90, c113.mid, 2.8))
  parts.push(geo113RA(cx1, cy1, 1, 0, 0, -1, 12, c113.red))
  parts.push(geo113RA(cx1 + r1, cy1, -1, 0, 0, -1, 12, c113.red))
  parts.push(geo113RA(cx1, cy1 - r1, 0, 1, 1, 0, 12, c113.red))
  parts.push(geo113Txt(cx1 + 24, cy1 - 10, 'N (pole)', 11, c113.red, 'start'))
  parts.push(geo113Txt(cx1 + r1 - 2, cy1 + 18, '90°', 11, c113.red))
  parts.push(geo113Txt(cx1 + 26, cy1 - r1 + 10, '90°', 11, c113.red))
  parts.push(geo113Txt(cx1 - 8, cy1 - 14, '90°', 11, c113.red))
  parts.push(geo113Txt(cx1, 292, 'area = 1/8 of the sphere = πR²/2', 11.5, c113.ink))
  parts.push(geo113Txt(cx1, 308, 'excess E = 270° − 180° = 90° = π/2 rad', 11.5, c113.ink))
  // ---- right: 3/4 orthographic globe, view (1,1,1)/√3 ----
  const cx2 = 470, cy2 = 176, r2 = 96
  const v = [1 / Math.sqrt(3), 1 / Math.sqrt(3), 1 / Math.sqrt(3)]
  const ex = [1 / Math.sqrt(2), -1 / Math.sqrt(2), 0]
  const eyv = [v[2] * ex[1] - v[1] * ex[2], v[0] * ex[2] - v[2] * ex[0], v[1] * ex[0] - v[0] * ex[1]]
  const proj = (p: number[]): [number, number] => [cx2 + r2 * (p[0] * ex[0] + p[1] * ex[1] + p[2] * ex[2]), cy2 - r2 * (p[0] * eyv[0] + p[1] * eyv[1] + p[2] * eyv[2])]
  parts.push(geo113Txt(cx2, 54, 'the same octant in 3/4 view:', 12, c113.teal, 'middle', '700'))
  parts.push(geo113Txt(cx2, 70, 'three right angles, drawn true', 11, c113.teal))
  parts.push(geo113Circ(cx2, cy2, r2, c113.faint, 2.2))
  // equator: sample the great circle z = 0
  const eqPts: Array<[number, number]> = []
  for (let i = 0; i <= 96; i++) {
    const t = (i / 96) * 2 * Math.PI
    eqPts.push(proj([Math.cos(t), Math.sin(t), 0]))
  }
  parts.push(`<path d="M ${eqPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ')}" fill="none" stroke="${c113.faint}" stroke-width="1.8"/>`)
  // the octant arcs: V1→V2 in z=0 plane; V2→V3 in x=0; V3→V1 in y=0
  const arc3 = (which: number): string => {
    const pts: Array<[number, number]> = []
    for (let i = 0; i <= 48; i++) {
      const t = (i / 48) * (Math.PI / 2)
      const c = Math.cos(t), s2 = Math.sin(t)
      let p: number[]
      if (which === 0) p = [c, s2, 0]
      else if (which === 1) p = [0, c, s2]
      else p = [s2, 0, c]
      pts.push(proj(p))
    }
    return `<path d="M ${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ')}" fill="none" stroke="${c113.mid}" stroke-width="2.8" stroke-linecap="round"/>`
  }
  parts.push(arc3(0))
  parts.push(arc3(1))
  parts.push(arc3(2))
  // vertices and labels: V1=(1,0,0), V2=(0,1,0), V3=(0,0,1)
  const V1 = proj([1, 0, 0]), V2 = proj([0, 1, 0]), V3 = proj([0, 0, 1])
  for (const V of [V1, V2, V3]) parts.push(geo113Dot(V[0], V[1], c113.red, 4.5))
  parts.push(geo113Txt(V1[0] + 12, V1[1] + 14, 'A', 12, c113.red, 'start', '700'))
  parts.push(geo113Txt(V2[0] - 12, V2[1] + 14, 'B', 12, c113.red, 'end', '700'))
  parts.push(geo113Txt(V3[0], V3[1] - 12, 'N', 12, c113.red, 'middle', '700'))
  parts.push(geo113Txt(cx2, 296, 'the shaded octant: every angle a right angle', 11.5, c113.ink))
  parts.push(geo113Line(40, 326, 600, 326, c113.sep, 1.6))
  parts.push(geo113Txt(320, 348, 'GIRARD: E = A + B + C − π = π/2 here — the excess IS the area on the unit sphere', 11.5, c113.ink))
  parts.push(geo113Txt(320, 366, 'π/2 = 1.5707963; area = E·R² prices any triangle — the patch’s solid angle in sr', 11.5, c113.teal))
  return geo113Svg(640, 388, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the excess scaling census: the same octant triangle*/
/* on R = 1 (screen radius 64) and R = 2 (screen radius 128 — exactly  */
/* double). The angles and the excess E = π/2 are intrinsic; the area  */
/* follows E·R²: π/2 = 1.5707963 vs 2π = 6.2831853.                    */
/* ------------------------------------------------------------------ */
const geo113B6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo113Txt(320, 24, 'THE SCALING CENSUS — SAME TRIANGLE, BIGGER SPHERE', 13, c113.ink, 'middle', '700'))
  // ---- sphere R = 1 ----
  const cx1 = 200, cy1 = 178, r1 = 64
  parts.push(geo113Txt(cx1, 58, 'R = 1', 13, c113.teal, 'middle', '700'))
  parts.push(geo113Circ(cx1, cy1, r1, c113.faint, 2.2))
  parts.push(geo113Sector(cx1, cy1, r1, 0, 90, c113.panel2, 0.6))
  parts.push(geo113Line(cx1, cy1, cx1 + r1, cy1, c113.mid, 2.6))
  parts.push(geo113Line(cx1, cy1, cx1, cy1 - r1, c113.mid, 2.6))
  parts.push(geo113Mark(cx1, cy1, r1, 0, 90, c113.mid, 2.6))
  parts.push(geo113RA(cx1, cy1, 1, 0, 0, -1, 10, c113.red))
  parts.push(geo113RA(cx1 + r1, cy1, -1, 0, 0, -1, 10, c113.red))
  parts.push(geo113RA(cx1, cy1 - r1, 0, 1, 1, 0, 10, c113.red))
  parts.push(geo113Txt(cx1 + 24, cy1 - r1 + 8, '90°', 10.5, c113.red, 'start'))
  parts.push(geo113Txt(cx1, cy1 + 84, 'area = π/2 ≈ 1.5707963', 12, c113.ink, 'middle', '700'))
  parts.push(geo113Txt(cx1, cy1 + 102, 'excess E = π/2', 11.5, c113.amber))
  // ---- sphere R = 2 ----
  const cx2 = 452, cy2 = 214, r2 = 128
  parts.push(geo113Txt(cx2, 52, 'R = 2  (drawn exactly twice as wide)', 13, c113.teal, 'middle', '700'))
  parts.push(geo113Circ(cx2, cy2, r2, c113.faint, 2.2))
  parts.push(geo113Sector(cx2, cy2, r2, 0, 90, c113.panel2, 0.6))
  parts.push(geo113Line(cx2, cy2, cx2 + r2, cy2, c113.mid, 2.6))
  parts.push(geo113Line(cx2, cy2, cx2, cy2 - r2, c113.mid, 2.6))
  parts.push(geo113Mark(cx2, cy2, r2, 0, 90, c113.mid, 2.6))
  parts.push(geo113RA(cx2, cy2, 1, 0, 0, -1, 12, c113.red))
  parts.push(geo113RA(cx2 + r2, cy2, -1, 0, 0, -1, 12, c113.red))
  parts.push(geo113RA(cx2, cy2 - r2, 0, 1, 1, 0, 12, c113.red))
  parts.push(geo113Txt(cx2 + 28, cy2 - r2 + 12, '90°', 11, c113.red, 'start'))
  parts.push(geo113Txt(cx2, cy2 + 136, 'area = 2π ≈ 6.2831853  —  exactly ×4', 12, c113.ink, 'middle', '700'))
  parts.push(geo113Txt(cx2, cy2 + 152, 'excess E = π/2 — UNCHANGED', 11.5, c113.amber))
  // ---- census band ----
  parts.push(geo113Line(40, 374, 600, 374, c113.sep, 1.6))
  parts.push(geo113Txt(320, 392, 'THE LAW: angles intrinsic (E = π/2 on every sphere) — area = E·R²; census 1 : 4 : 9', 11.5, c113.ink))
  return geo113Svg(640, 410, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — the Gauss–Bolyai–Lobachevsky timeline band.        */
/* Year → x: 60 + (year − 1733)·(520/138): 1733→60.0, 1795→293.6,      */
/* 1829→421.7, 1832→433.0, 1840→463.2, 1868→568.7, 1871→580.0.         */
/* ------------------------------------------------------------------ */
const geo113B7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const X = (yr: number): number => 60 + ((yr - 1733) * 520) / 138
  const band = 190
  parts.push(geo113Txt(320, 24, 'THE TWO-THOUSAND-YEAR HUNT — AND ITS CLOSE', 13, c113.ink, 'middle', '700'))
  parts.push(geo113Line(52, band, 600, band, c113.ink, 3))
  const ev = (
    yr: number, label: string, up: boolean, tier: number,
    lines: string[], anchor: string, anchorX: number,
  ): void => {
    const x = X(yr)
    const ly = up ? band - 22 - 44 * tier : band + 22 + 44 * tier
    const cy = up ? band - 42 - 44 * tier : band + 42 + 44 * tier
    parts.push(geo113Line(x, up ? band - 8 : band + 8, x, up ? ly + 6 : ly - 6, c113.faint, 1.6))
    parts.push(geo113Line(x - 5, band, x + 5, band, c113.mid, 3))
    const lx = anchorX ?? x
    parts.push(geo113Txt(lx, ly, label, 12.5, c113.amber, anchor, '700'))
    lines.forEach((t, i) => {
      parts.push(geo113Txt(lx, cy + i * (up ? -14 : 14), t, 11, c113.ink, anchor))
    })
  }
  ev(1733, '1733', false, 0, ['Saccheri publishes', 'Euclides vindicatus'], 'start', X(1733) + 8)
  ev(1795, '1795', true, 0, ['Gauss at Göttingen —', 'the private decades begin'], 'middle', X(1795))
  ev(1829, '1829', false, 0, ['Lobachevsky: the Kazan', 'Messenger paper — first out'], 'end', X(1829) - 8)
  ev(1832, '1832', true, 0, ['Bolyai’s Appendix:', 'Science Absolute of Space'], 'start', X(1832) + 8)
  ev(1840, '1840', false, 0, ['Lobachevsky’s Berlin', 'summary — the world looks'], 'start', X(1840) - 8)
  ev(1869, '1868–71', true, 2, ['Beltrami & Klein: the models —', 'the hunt closes'], 'end', 560)
  parts.push(geo113Line(52, 316, 600, 316, c113.sep, 1.6))
  parts.push(geo113Txt(320, 338, '138 years from Saccheri’s wrong turn to the locked-open door — opened by MODELS', 11.5, c113.ink))
  parts.push(geo113Txt(320, 356, 'GAUSS–BOLYAI–LOBACHEVSKY: three independent walks, three countries, one honest answer', 11.5, c113.teal))
  return geo113Svg(640, 372, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the witness triangle solved in the disk        */
/* (true scale: unit disk at s = 155 px/unit, centre (250,205)).       */
/* ------------------------------------------------------------------ */
const geo113S1 = (): string => {
  const parts: string[] = []
  const ox = 250, oy = 205, s = 155
  parts.push(geo113Txt(320, 24, 'SOLVED IN THE DISK: THE WITNESS TRIANGLE O, (0.5, 0), (0, 0.5)', 13, c113.ink, 'middle', '700'))
  parts.push(geo113Circ(ox, oy, s, c113.faint, 2.4))
  const O = [ox, oy], B = [ox + 0.5 * s, oy], C = [ox, oy - 0.5 * s]
  parts.push(geo113Poly([[O[0], O[1]], [B[0], B[1]], [C[0], C[1]]], c113.panel2, 0.6, c113.mid, 2.6))
  parts.push(geo113Geo(ox, oy, s, 1.25, 1.25, Math.sqrt(2.125), 0.5, 0, 0, 0.5, c113.mid, 2.8))
  parts.push(geo113Line(O[0], O[1], B[0], B[1], c113.ink, 2.8))
  parts.push(geo113Line(O[0], O[1], C[0], C[1], c113.ink, 2.8))
  parts.push(geo113RA(O[0], O[1], 1, 0, 0, -1, 11, c113.red))
  parts.push(geo113Mark(B[0], B[1], 17, 135, 180, c113.orange, 2.2))
  parts.push(geo113Mark(C[0], C[1], 17, 270, 270 + (Math.atan(3 / 5) * 180) / Math.PI, c113.orange, 2.2))
  parts.push(geo113Dot(O[0], O[1], c113.red, 4), geo113Dot(B[0], B[1], c113.ink, 4), geo113Dot(C[0], C[1], c113.ink, 4))
  parts.push(geo113Txt(O[0] - 10, O[1] + 5, 'O', 12, c113.red, 'end', '700'))
  parts.push(geo113Txt(B[0] + 8, B[1] + 4, 'B (0.5, 0)', 11.5, c113.ink, 'start'))
  parts.push(geo113Txt(C[0] - 10, C[1] - 8, 'C (0, 0.5)', 11.5, c113.ink, 'end'))
  parts.push(geo113Txt(B[0] + 8, B[1] + 20, '30.9637565°', 11, c113.orange, 'start'))
  parts.push(geo113Txt(C[0] - 8, C[1] - 22, '30.9637565°', 11, c113.orange, 'end'))
  // the price column
  const px = 448
  const row = (y: number, s0: string, hot = false): void => {
    parts.push(geo113Txt(px, y, s0, 11.5, hot ? c113.amber : c113.ink, 'start', hot ? '700' : '600'))
  }
  row(64, 'the sides (machine):')
  row(82, 'OB = OC = ln 3')
  row(98, '= 1.0986123 each')
  row(116, 'BC = arccosh(25/9)')
  row(132, '= 1.6806998')
  row(152, 'angles (law of cosines):')
  row(170, 'arctan(3/5) each')
  row(186, '= 30.9637565°')
  row(206, 'the census:', false)
  row(224, 'sum 151.9275131°', true)
  row(242, 'defect 28.0724869°', true)
  row(258, '= area 0.4899573', true)
  parts.push(geo113Line(40, 370, 600, 370, c113.sep, 1.6))
  parts.push(geo113Txt(320, 390, 'SOLVED: the third side is the arc of x²+y²−2.5x−2.5y+1 = 0 — orthogonal, engine-checked', 11.5, c113.ink))
  parts.push(geo113Txt(320, 408, '90° + 2×30.9637565° = 151.9275131° — defect 0.4899573 rad = area (Simpson-certified)', 11.5, c113.teal))
  return geo113Svg(640, 426, 'The hyperbolic witness triangle solved true to scale in the Poincare disk: right angle at O, base angles 30.9637565 degrees, sides ln 3 and arccosh 25 over 9', 'The unit disk with the triangle O, B, C drawn true to scale; the third side is the orthogonal arc of x squared plus y squared minus 2.5x minus 2.5y plus 1 equals 0; a price column lists OB = OC = ln 3 = 1.0986123, BC = arccosh(25/9) = 1.6806998, base angles arctan(3/5) = 30.9637565 degrees, sum 151.9275131 degrees and defect 0.4899573 = area; a solved caption band closes the figure.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the 90-80-70 spherical triangle (true scale,   */
/* orthographic view along (1,1,1)/√3; sides from the spherical law of */
/* cosines: 86.3203556°, 79.3509633°, 69.6779630° — engine round trip). */
/* ------------------------------------------------------------------ */
const geo113S2 = (): string => {
  const parts: string[] = []
  const cx = 250, cy = 205, R = 150
  const v = [1 / Math.sqrt(3), 1 / Math.sqrt(3), 1 / Math.sqrt(3)]
  const ex = [1 / Math.sqrt(2), -1 / Math.sqrt(2), 0]
  const eyv = [v[2] * ex[1] - v[1] * ex[2], v[0] * ex[2] - v[2] * ex[0], v[1] * ex[0] - v[0] * ex[1]]
  const proj = (p: number[]): [number, number] => [cx + R * (p[0] * ex[0] + p[1] * ex[1] + p[2] * ex[2]), cy - R * (p[0] * eyv[0] + p[1] * eyv[1] + p[2] * eyv[2])]
  parts.push(geo113Txt(320, 24, 'SOLVED ON THE SPHERE: THE 90-80-70 TRIANGLE, TRUE TO SCALE', 13, c113.ink, 'middle', '700'))
  parts.push(geo113Circ(cx, cy, R, c113.faint, 2.2))
  const eqPts: Array<[number, number]> = []
  for (let i = 0; i <= 96; i++) {
    const t = (i / 96) * 2 * Math.PI
    eqPts.push(proj([Math.cos(t), Math.sin(t), 0]))
  }
  parts.push(`<path d="M ${eqPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ')}" fill="none" stroke="${c113.faint}" stroke-width="1.6"/>`)
  const cA = (69.677963 * Math.PI) / 180 // side c (AB): colatitude of B
  const cB = (79.3509633 * Math.PI) / 180 // side b (AC): colatitude of C
  const cC = (86.3203556 * Math.PI) / 180 // side a (BC): central angle
  const A3 = [0, 0, 1], B3 = [Math.sin(cA), 0, Math.cos(cA)], C3 = [0, Math.sin(cB), Math.cos(cB)]
  const arcPts = (u: number[], w: number[], ang: number): string => {
    const pts: Array<[number, number]> = []
    for (let i = 0; i <= 48; i++) {
      const t = (i / 48) * ang
      const a = u[0] * Math.cos(t) + w[0] * Math.sin(t), b = u[1] * Math.cos(t) + w[1] * Math.sin(t), c2 = u[2] * Math.cos(t) + w[2] * Math.sin(t)
      pts.push(proj([a, b, c2]))
    }
    return `<path d="M ${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ')}" fill="none" stroke="${c113.mid}" stroke-width="2.8" stroke-linecap="round"/>`
  }
  // the meridian arcs from the pole: A→B in the x–z plane, A→C in the y–z plane
  parts.push(arcPts(A3, [1, 0, 0], cA))
  parts.push(arcPts(A3, [0, 1, 0], cB))
  const cross = [B3[1] * C3[2] - B3[2] * C3[1], B3[2] * C3[0] - B3[0] * C3[2], B3[0] * C3[1] - B3[1] * C3[0]]
  const cn = Math.sqrt(cross[0] * cross[0] + cross[1] * cross[1] + cross[2] * cross[2])
  const W3 = [cross[0] / cn, cross[1] / cn, cross[2] / cn]
  parts.push(arcPts(B3, W3, cC))
  const PA = proj(A3), PB = proj(B3), PC = proj(C3)
  for (const V of [PA, PB, PC]) parts.push(geo113Dot(V[0], V[1], c113.red, 4.5))
  parts.push(geo113Txt(PA[0] + 12, PA[1] + 4, 'A — 90°', 11.5, c113.red, 'start', '700'))
  parts.push(geo113Txt(PB[0] + 10, PB[1] + 14, 'B — 80°', 11.5, c113.red, 'start'))
  parts.push(geo113Txt(PC[0] - 10, PC[1] + 14, 'C — 70°', 11.5, c113.red, 'end'))
  // the price column
  const px = 448
  const row = (y: number, s0: string, hot = false): void => {
    parts.push(geo113Txt(px, y, s0, 11.5, hot ? c113.amber : c113.ink, 'start', hot ? '700' : '600'))
  }
  row(64, 'sides (law of cosines):')
  row(82, 'a = 86.3203556°')
  row(98, 'b = 79.3509633°')
  row(114, 'c = 69.6779630°')
  row(134, 'the census:')
  row(152, 'sum 240°', true)
  row(170, 'excess E = 60° = π/3 rad', true)
  row(188, '= 1.0471976', true)
  row(208, 'area on R = 5 (Girard):')
  row(226, 'E·R² = 26.1799388', true)
  row(244, 'share of the sky: 1/12')
  parts.push(geo113Line(40, 370, 600, 370, c113.sep, 1.6))
  parts.push(geo113Txt(320, 390, 'spherical law of cosines gives the sides — the round trip returns 90°, 80°, 70° (engine)', 11.5, c113.ink))
  parts.push(geo113Txt(320, 408, 'area = E·R² (Girard): π/3 × 25 = 26.1799388 — the excess is the solid angle at centre', 11.5, c113.teal))
  return geo113Svg(640, 426, 'The spherical triangle with angles 90, 80 and 70 degrees drawn true to scale on an orthographic globe', 'A globe in three-quarter view with the equator faint; the triangle is bounded by two meridian quarter-arcs from the pole A and the great-circle side BC; vertices carry the angles 90, 80 and 70 degrees; a price column lists the sides 86.3203556, 79.3509633 and 69.6779630 degrees, the excess 60 degrees = pi over 3 rad and the area 26.1799388 on R = 5; a solved caption band closes the figure.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the angle-sum-vs-area graph: one chart, two    */
/* signs (true linear scale: area 0..π rad on x, sum 0..360° on y).    */
/* ------------------------------------------------------------------ */
const geo113S3 = (): string => {
  const parts: string[] = []
  const x0 = 100, x1 = 560, yTop = 70, yBot = 350
  const X = (a: number): number => x0 + (a / Math.PI) * (x1 - x0)
  const Y = (deg: number): number => yBot - (deg / 360) * (yBot - yTop)
  parts.push(geo113Txt(320, 24, 'ONE CHART, TWO SIGNS: ANGLE SUM AGAINST AREA', 13, c113.ink, 'middle', '700'))
  parts.push(geo113Line(x0, yTop - 10, x0, yBot + 10, c113.ink, 2))
  parts.push(geo113Line(x0 - 10, yBot, x1 + 10, yBot, c113.ink, 2))
  for (const g of [0, 90, 180, 270, 360]) {
    parts.push(geo113Line(x0, Y(g), x1, Y(g), c113.sep, 1.4))
    parts.push(geo113Txt(x0 - 8, Y(g) + 4, `${g}°`, 11, c113.ink, 'end'))
  }
  for (const t of [[0, '0'], [Math.PI / 4, 'π/4'], [Math.PI / 2, 'π/2'], [(3 * Math.PI) / 4, '3π/4'], [Math.PI, 'π']] as Array<[number, string]>) {
    parts.push(geo113Line(X(t[0]), yBot - 5, X(t[0]), yBot + 5, c113.ink, 2))
    parts.push(geo113Txt(X(t[0]), yBot + 22, t[1], 11, c113.ink, 'middle'))
  }
  parts.push(geo113Txt((x0 + x1) / 2, yBot + 42, 'area (radians)', 11.5, c113.ink, 'middle'))
  // the three laws
  parts.push(geo113Line(x0, Y(180), x1, Y(180), c113.teal, 3)) // Euclid
  parts.push(geo113Line(x0, Y(180), x1, Y(360), c113.amber, 3)) // spherical
  parts.push(geo113Line(x0, Y(180), x1, Y(0), c113.mid, 3)) // hyperbolic
  parts.push(geo113Txt(360, 204, 'Euclid: 180° always', 11, c113.teal, 'start'))
  parts.push(geo113Txt(360, 92, 'spherical: 180° + area·(180/π)', 11, c113.amber, 'start'))
  parts.push(geo113Txt(360, 330, 'hyperbolic: 180° − area·(180/π)', 11, c113.mid, 'start'))
  // witnesses
  parts.push(geo113Dot(X(Math.PI / 2), Y(270), c113.amber, 5))
  parts.push(geo113Txt(X(Math.PI / 2) + 8, Y(270) - 8, 'octant: π/2 → 270°', 11, c113.amber, 'start'))
  parts.push(geo113Dot(X(0.4899573), Y(151.9275131), c113.mid, 5))
  parts.push(geo113Txt(X(0.4899573) + 8, Y(151.9275131) + 18, 'witness triangle: 0.4899573 → 151.9275131°', 11, c113.mid, 'start'))
  parts.push(geo113Dot(X(Math.PI), Y(0), c113.mid, 5))
  parts.push(geo113Txt(X(Math.PI) - 8, Y(0) + 18, 'ideal triangle: π → 0°', 11, c113.mid, 'end'))
  parts.push(geo113Line(40, 402, 600, 402, c113.sep, 1.6))
  parts.push(geo113Txt(320, 422, 'SAME CHART, TWO SIGNS: the sign of sum − 180° names the world; the slope prices ground', 11.5, c113.ink))
  parts.push(geo113Txt(320, 440, 'Euclid is the flat line between the doors — slope ±57.2957795° per radian of area', 11.5, c113.teal))
  return geo113Svg(640, 458, 'A true-to-scale chart of triangle angle sum against area with the Euclid line flat at 180 degrees and the spherical and hyperbolic laws rising and falling at slope 180 over pi degrees per radian', 'The chart plots angle sum from 0 to 360 degrees against triangle area from 0 to pi radians; the flat teal line is Euclid, the rising amber line is the spherical law with the octant dot at pi over 2 mapping to 270 degrees, the falling violet line is the hyperbolic law with the witness-triangle dot at 0.4899573 mapping to 151.9275131 degrees and the ideal triangle at pi mapping to 0 degrees; a caption band states that the sign names the world and the slope prices the ground.', parts)
}

export const lessonGeo113: Lesson = {
  id: 'geo-the-non-euclidean-door-when-parallel-lines-misbehave',
  number: '11.3',
  title: 'The Non-Euclidean Door: when Parallel Lines Misbehave',
  concepts: ['hyperbolic geometry', 'elliptic geometry', 'Poincaré disk', 'spherical excess', 'Gauss–Bolyai–Lobachevsky', 'independence', 'model'],
  objectives: [
    'Deny the fifth postulate honestly: recount the two-thousand-year hunt (Ibn al-Haytham to Saccheri’s 1733 Euclides vindicatus) and the moment Gauss, Bolyai and Lobachevsky each walked through the door instead of proving it shut',
    'Census the hyperbolic world: through a point off a line INFINITELY many parallels (the two boundary parallels drawn true to scale in the disk), triangle angle sums BELOW two right angles, the defect growing with area',
    'Compute real Poincaré-disk distances with the machine cosh d = 1 + 2|z−w|²/((1−|z|²)(1−|w|²)): the pinned witnesses ln 3 ≈ 1.0986123, ln 19 ≈ 2.9444390, arccosh 1.5 ≈ 0.9624237, arccosh 2.62 ≈ 1.6177339',
    'Census the elliptic world: no parallels at all (great circles always meet), angle sums ABOVE two right angles, and the Girard excess machine E = A/R² verified on the octant (E = π/2, area π/2 on R = 1, 2π on R = 2)',
    'Explain how a model of the hyperbolic axioms inside the Euclidean disk CLOSES the two-thousand-year hunt: the fifth postulate is independent — never provable from the other four — with consistency stated model-relative',
    'Name the history honestly: Gauss’s private decades, the Hanover geodesy that was too insensitive to decide, Bolyai’s 26-page Appendix (1832), Lobachevsky’s Kazan Messenger paper (1829) and Berlin summary (1840), Beltrami’s and Klein’s models (1868–71)',
    'Answer which-world exam questions at sight: angle-sum sign, parallel count, model recognition — and place the sphere’s geometry and 10.5’s solid-angle machinery on the family shelf',
  ],
  prerequisites: ['geo-parallel-lines-and-the-fifth-postulate', 'geo-cross-sections-and-solids-of-revolution', 'geo-half-angle-and-solid-angle-at-the-vertex'],
  sources: ['geo-ch11-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening — deny the fifth postulate                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The door that swings both ways' },
    {
      kind: 'para',
      text: 'For two thousand years the fifth postulate sat at the back of Euclid’s class like a suspicious relative. The first four postulates are short, punchy, believable — draw the segment, extend the line, swing the circle, call the right angles equal. The fifth is a paragraph: it has to spell out a whole scenario about two lines and a transversal and a sum of interior angles falling short of two right angles, and only then promise that the lines meet on that side. Generations of geometers read it and felt the same itch: this cannot be a POSTULATE, it must be a theorem in disguise — something the first four postulates already force, if only someone found the clever construction. Euclid himself seems to have shared the embarrassment: he avoided the fifth postulate for the first twenty-eight propositions of Book I, and only where forced — the parallel theory of Propositions 29 onward — did he finally call it in. The delay was a confession: everything before it is built on the first four postulates alone, and everything after it inherits the fifth.',
    },
    {
      kind: 'para',
      text: 'So the hunt began, and it was one of the longest sustained projects in the history of mathematics. Ibn al-Haytham in the eleventh century tried proofs through quadrilaterals; Omar Khayyám in the twelfth refined the same figure; Nasīr al-Dīn al-Tūsī in the thirteenth pushed it further; their work travelled to Europe and set up the Renaissance attempts of Wallis and others. The common strategy was proof by contradiction: ASSUME something contrary to the fifth postulate — too many parallels, or none — and grind out consequences until something absurd appears. The most devoted hunter of all was the Jesuit Giovanni Girolamo Saccheri, whose Euclides ab omni naevo vindicatus (‘Euclid freed of every flaw’), published in 1733, the year of his death, organised the whole war plan into three hypotheses. Build a quadrilateral with two equal sides standing at right angles on a base (the figure we now call a Saccheri quadrilateral, after him). What can the two summit angles be? Right angles — Euclid’s world. Obtuse angles — a world with no parallels, where every line eventually meets. Acute angles — a world with too many parallels. Saccheri proved theorem after theorem inside each hypothesis, hunting for the contradiction.',
    },
    {
      kind: 'para',
      text: 'The obtuse hypothesis fell quickly — with the other postulates as they stood, the contradiction was genuine. But the acute hypothesis would not die. Saccheri proved, correctly and in order: the summit angles are acute or right; if they are right, the fifth postulate follows; the farther a line wanders from its mate, the closer two distant points on them approach each other; through a point off a line in the acute world there are infinitely many lines that never meet it. Each of these was a THEOREM of the honest geometry that results from denying the fifth — the geometry we now call hyperbolic — proved inside the enemy camp. Only at the last step, exhausted, did Saccheri declare that the acute hypothesis is ‘repugnant to the nature of the straight line’. That is not a contradiction; that is fatigue. He had walked deep into the new world and documented it, and then refused to believe his own map.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The door swings both ways',
      text: 'Deny the fifth postulate and NOTHING breaks — that is the discovery of this lesson, and it has two doors, not one. Replace ‘exactly one parallel’ with ‘infinitely many’ and you get the hyperbolic world: angle sums below two right angles, an expansive, saddle-curved plane. Replace it with ‘no parallels at all’ and you get the elliptic world: every pair of lines meeting, angle sums above two right angles, the closed curved world of the sphere’s great circles. Both are as consistent as Euclid’s own — and the proof of that claim, by building MODELS, is the intellectual climax of this whole chapter. The fifth postulate is not forced by the other four; it is a choice. Euclid’s choice is the one our rooms are built in; it is not the only coherent one.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) The hyperbolic door: too many parallels — the fan, the two boundary parallels, the angle-sum deficit, and the Poincaré disk where distances are computed and pinned.',
        '(ii) The elliptic door: no parallels — great circles always meet, the octant triangle with three right angles, and the Girard excess machine E = A/R² priced on spheres of radius 1 and 2.',
        '(iii) The models: the disk as a working model of the hyperbolic axioms — the two-thousand-year hunt closed by the independence proof, with the consistency ladder stated honestly.',
        '(iv) The family shelf: where hyperbolic and elliptic sit beside the sphere’s great circles of Lesson 10.3 and the solid angles of Lesson 10.5 — and what is honestly left to later courses.',
        '(v) The exam shape: which-world questions — angle-sum sign, parallel count, model recognition — drilled in the quiz and fifteen exercises.',
      ],
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Saccheri, 1733 — the man who proved too much',
      text: 'Saccheri’s Euclides vindicatus received its approvals in the summer of 1733; he died in Milan that October, two months after his masterwork appeared. The book proves theorems of hyperbolic geometry with complete care — theorems its author believed were steps toward a contradiction that was never there. The manuscript then slept for about a century and a half, until Beltrami’s generation rediscovered what the acute hypothesis really was. Saccheri is the tragic hero of this story: he did the hard, honest, exhausting work of DISCOVERY inside a framework whose conclusion he could not permit himself to keep.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the hyperbolic world                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The hyperbolic world: too many parallels, too little angle' },
    {
      kind: 'para',
      text: 'Take Euclid’s first four postulates and replace the fifth with its opposite in the ‘too many’ direction: through a point P not on a line ℓ, there are MANY lines through P that never meet ℓ — not just one. Nothing collapses. Theorems still prove, constructions still construct, lengths still measure; the geometry is simply different, and the differences are dramatic and measurable. The first difference is the parallel census itself. In the hyperbolic plane, the lines through P split into three families with respect to ℓ: some meet ℓ (a wide cone of directions); two special lines — the boundary parallels — approach ℓ forever without ever reaching it, pinching down to ℓ’s ideal points at infinity; and between those two lies a whole fan of lines that never meet ℓ at all, not even at infinity. The fan is not a technicality: it is INFINITELY many honest parallel lines through one point, where Euclid allows exactly one.',
    },
    {
      kind: 'figure',
      caption: 'The parallel fan, drawn true to scale in the Poincaré disk. The line ℓ is the horizontal diameter; P sits at the disk point (0, 0.55). The two amber boundary parallels are the only lines through P that creep toward ℓ’s ideal points (the endpoints of the diameter); between them run the dashed fan members — three are drawn of the infinitely many; and the red dashed line, outside the fan, is one of the lines that does meet ℓ, at the marked disk point −0.3820. Every arc is the exact arc of its geodesic circle, computed and verified by the engine.',
      svg: geo113B2('The hyperbolic parallel fan drawn true to scale in the Poincaré disk: the line l is the horizontal diameter, the point P at (0, 0.55), two amber boundary parallels reaching toward the ideal points of l, three dashed fan parallels between them that never meet l, and one red dashed line through P that does meet l at disk point minus 0.382', 'A unit circle with a horizontal diameter labelled l and its two ideal points; a red point P above the diameter; two solid amber arcs from P leaning toward the ideal points; three dashed violet arcs from P staying between the amber pair; one dashed red arc from P crossing the diameter at a marked point; captions name the hyperbolic parallel axiom and the geodesic circle equation x squared plus y squared plus D x minus 2.3681818 y plus 1 equals 0.'),
    },
    {
      kind: 'para',
      text: 'The second difference is the angle sum of a triangle. In the hyperbolic plane, every triangle’s angles add to LESS than two right angles — always, for every triangle, no exceptions. The shortfall has a name, the defect, and it is not a rounding error to be apologised for: it is a genuine measurement of the triangle’s size. Small triangles have tiny defects — a triangle you could draw on this page would differ from 180° by far less than the width of the pencil line, which is exactly why twenty centuries of surveyors never tripped over the truth. But as the triangle grows, the defect grows with it, without limit: a triangle covering more and more of the hyperbolic plane has an angle sum sinking further and further below 180°. In fact the defect IS the area (measured in radians, in the unit-curvature plane): the angle sum doesn’t just dip below 180° — it dips by exactly the amount of ground the triangle covers. That law, Gauss’s theorem, is the single most beautiful identity in this lesson: area measured in angles.',
    },
    {
      kind: 'para',
      text: 'To make all of this computable rather than merely sayable, we need a model — a concrete Euclidean object in which the hyperbolic axioms hold, where ‘line’, ‘distance’ and ‘angle’ have exact definitions we can calculate with. Our model is the Poincaré disk: the inside of the unit circle. Its points are the disk’s interior points. Its lines (geodesics) are of two kinds only: diameters of the boundary circle, and arcs of circles that meet the boundary at right angles. Its angles are honest — the model is conformal, meaning the hyperbolic angle between two curves equals the ordinary Euclidean angle you see drawn, which is why our figures can be trusted with a protractor. Its distances are the surprise: every point of the disk carries a stretch factor 2/(1 − r²), where r is the point’s Euclidean distance from the centre, and the distance between two points is the accumulated stretch along the geodesic joining them. At the centre the factor is 2; at r = 0.5 it is 2/0.75 ≈ 2.6666667; at r = 0.9 it is 2/0.19 ≈ 10.5263158; as r approaches 1 it explodes — which is why the boundary circle is not part of the world at all: it is infinitely far from every interior point, the destination of every boundary parallel, never reached.',
    },
    {
      kind: 'figure',
      caption: 'What counts as straight in the Poincaré disk: geodesic 1 is the vertical diameter; geodesic 2 is the arch through the boundary points at 40° and 140°, the arc of the circle x² + y² − 3.1114477y + 1 = 0 — centre (0, 1.5557238), radius 1.1917536, orthogonal to the boundary (verified: centre distance² 2.4202766 = radius² + 1). The red squares at the landings are drawn from the true tangent directions: the arch meets the boundary at exactly 90°, on both sides. The boundary itself is drawn faint — it is the horizon of the world, not part of it.',
      svg: geo113B3('The Poincare disk with two geodesics drawn true to scale: a vertical diameter and an arch arc orthogonal to the boundary circle, landing at right angles at the boundary points at 40 and 140 degrees', 'A unit circle; a solid teal vertical diameter labelled geodesic one; a solid violet arch from boundary point at 40 degrees to boundary point at 140 degrees labelled geodesic two, with red right-angle marks at both landings; captions state the orthogonal circle equation, that the boundary is not part of the world, and that the model is conformal so drawn angles are hyperbolic angles.'),
    },
    {
      kind: 'derivation',
      title: 'The disk distance machine, derived and pinned',
      statement: 'Claim: in the Poincaré disk, the hyperbolic distance d between points z and w satisfies $\\cosh d = 1 + \\tfrac{2\\lvert z-w\\rvert^{2}}{(1-\\lvert z\\rvert^{2})(1-\\lvert w\\rvert^{2})}$. We derive it on the radius lane (one point at the centre), pin the witnesses, and verify the machine’s internal consistency.',
      steps: [
        {
          label: 'The origin lane, from the stretch factor',
          formula: 'd(O, \\rho) = \\ln\\!\\tfrac{1+\\rho}{1-\\rho} = 2\\,\\mathrm{artanh}\\,\\rho',
          explanation: 'Along a radius, the stretch factor 2/(1 − r²) accumulates: integrating it from 0 to ρ (Elementary Calculus will own the integral; here we take the standard result and VERIFY it) gives the logarithm of the cross-ratio (1+ρ)/(1−ρ). The machine 2·artanh(ρ) is the same number, since artanh ρ = ½ln((1+ρ)/(1−ρ)).',
        },
        {
          label: 'Take the hyperbolic cosine of the origin lane',
          formula: '\\cosh d = \\tfrac{e^{d}+e^{-d}}{2} = \\tfrac{1+\\rho^{2}}{1-\\rho^{2}} = 1 + \\tfrac{2\\rho^{2}}{1-\\rho^{2}}',
          explanation: 'With d = ln((1+ρ)/(1−ρ)) we have eᵈ = (1+ρ)/(1−ρ) and e⁻ᵈ = (1−ρ)/(1+ρ); their average is ((1+ρ)² + (1−ρ)²)/(1−ρ²) = (2 + 2ρ²)/(1−ρ²) = (1+ρ²)/(1−ρ²) = 1 + 2ρ²/(1−ρ²). The origin lane is exactly the full machine with |z| = 0 — a genuine special case of the formula, not a separate rule.',
        },
        {
          label: 'Pin witness 1: the pair (O, 0.5)',
          formula: '\\cosh d = 1 + \\tfrac{2 \\cdot 0.25}{0.75} = \\tfrac{5}{3}, \\quad d = \\mathrm{arccosh}\\tfrac{5}{3} = \\ln 3 = 1.0986123',
          explanation: 'For w = 0.5: |z−w|² = 0.25 and (1−0)(1−0.25) = 0.75, so cosh d = 1 + 0.5/0.75 = 5/3 exactly. Inverting: arccosh(5/3) = ln(5/3 + 4/3) = ln 3 — and indeed 2·artanh(0.5) = ln 3. Both forms agree to all digits: 1.0986123.',
        },
        {
          label: 'Pin witness 2: the pair (O, 0.9)',
          formula: '\\cosh d = 1 + \\tfrac{2 \\cdot 0.81}{0.19} = \\tfrac{181}{19}, \\quad d = \\ln 19 = 2.9444390',
          explanation: 'For w = 0.9: (1−0.81) = 0.19, so cosh d = 1 + 1.62/0.19 = 1 + 162/19 = 181/19 = 9.5263158 — which is exactly (19 + 1/19)/2, the hyperbolic cosine of ln 19. And 2·artanh(0.9) = ln(19) again. Euclidean 0.9 looks close to the rim; hyperbolic 2.9444390 is nearly three times the whole walk to 0.5.',
        },
        {
          label: 'The decimal register: cosh d = 1.5 and 2.62',
          formula: '\\rho = \\tfrac{1}{\\sqrt{5}} = 0.4472136,\\; d = 0.9624237; \\qquad \\rho = \\tfrac{9}{\\sqrt{181}} = 0.6689647,\\; d = 1.6177339',
          explanation: 'Solving 2ρ²/(1−ρ²) = 0.5 gives ρ² = 1/5 — the point at 1/√5 sits at hyperbolic distance exactly arccosh 1.5 = 0.9624237 from the centre. Solving 2ρ²/(1−ρ²) = 1.62 gives ρ² = 81/181 — the point 9/√181 costs exactly arccosh 2.62 = 1.6177339. The engine checks both cosh values to machine precision.',
        },
        {
          label: 'The machine is honest about additivity',
          formula: '\\ln 3 + \\ln\\tfrac{19}{3} = \\ln 19',
          explanation: 'Walking O → 0.5 → 0.9 along the diameter must give the same distance as walking O → 0.9 directly: ln 3 + ln(19/3) = ln 19, checked numerically: 1.0986123 + 1.8458267 = 2.9444390. A distance function that failed this test would not be a distance at all.',
        },
      ],
      result: 'cosh d = 1 + 2|z−w|²/((1−|z|²)(1−|w|²)); witnesses pinned: d(O,0.5) = arccosh(5/3) = ln 3 = 1.0986123; d(O,0.9) = arccosh(181/19) = ln 19 = 2.9444390; the decimal register arccosh 1.5 = 0.9624237 at ρ = 1/√5 and arccosh 2.62 = 1.6177339 at ρ = 9/√181; additivity verified.',
    },
    {
      kind: 'equation',
      latex: '\\cosh d = 1 + \\tfrac{2\\,\\lvert z-w\\rvert^{2}}{(1-\\lvert z\\rvert^{2})(1-\\lvert w\\rvert^{2})} \\tag{11.5}',
      note: 'the Poincaré disk distance machine — the Euclidean separation |z−w| is priced through the stretch factors (1−|z|²), (1−|w|²) of both endpoints; on the origin lane it collapses to 1 + 2ρ²/(1−ρ²), the hyperbolic cosine of ln((1+ρ)/(1−ρ))',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Poincaré disk (the model we compute in)',
      text: 'POINTS: the interior of the unit circle. LINES: the diameters, and the arcs of circles meeting the boundary at right angles (both kinds verified orthogonal by the engine). ANGLES: ordinary Euclidean angles as drawn — the model is conformal, so every angle mark in our figures is the true hyperbolic angle. DISTANCES: by Equation (11.5) — each point r from the centre carries the stretch 2/(1−r²), so equal Euclidean steps cost exponentially more near the rim, and the boundary sits at infinite distance from every interior point. The disk is not a picture OF hyperbolic geometry; it IS hyperbolic geometry, translated into Euclidean ink — that is what a model means.',
    },
    {
      kind: 'table',
      caption: 'The disk distance census — the four pinned witness pairs on the origin lane, each cell recomputed by the engine to full double precision. The last two rows are the decimal register: ρ chosen so that cosh d comes out exactly 1.5 and 2.62.',
      head: ['pair (O, ρ)', '|z−w|²', '(1−|z|²)(1−|w|²)', 'cosh d', 'd (hyperbolic)'],
      rows: [
        ['(O, 0.4472136 = 1/√5)', '0.2', '0.8', '1.5', 'arccosh 1.5 = 0.9624237'],
        ['(O, 0.5)', '0.25', '0.75', '5/3 = 1.6666667', 'arccosh(5/3) = ln 3 = 1.0986123'],
        ['(O, 0.6689647 = 9/√181)', '81/181', '100/181', '2.62', 'arccosh 2.62 = 1.6177339'],
        ['(O, 0.9)', '0.81', '0.19', '181/19 = 9.5263158', 'arccosh(181/19) = ln 19 = 2.9444390'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The disk distance census along one radius, true to scale at 175 px per Euclidean unit. The four orange ticks sit at the pinned witnesses 1/√5 = 0.4472136, 0.5, 9/√181 = 0.6689647 and 0.9, each carrying its computed hyperbolic price: 0.9624237, 1.0986123, 1.6177339 and 2.9444390. The teal ruler below is the Euclidean lie — equal steps — against which the disk’s true pricing shows its stretch: the step from 0.5 to 0.9 costs 1.8458267, more than the entire walk from O to 0.5 (1.0986123).',
      svg: geo113B4('The disk distance census along a radius: four witness ticks at 0.4472136, 0.5, 0.6689647 and 0.9 with computed hyperbolic distances 0.9624237, 1.0986123, 1.6177339 and 2.9444390, and a Euclidean ruler strip below for contrast', 'A unit circle with a horizontal radius; four orange tick marks on the right radius with leader lines to their distance labels above and below, each with its cosh value in teal; a teal Euclidean ruler with equal steps below; captions give the distance machine and the additivity check ln 3 plus ln of 19/3 equals ln 19.'),
    },
    {
      kind: 'para',
      text: 'Walk the machine along one radius and watch the price accelerate. The four quarter-stations 0.25, 0.5, 0.75 and 0.9 are equally spaced in Euclidean terms, but the machine prices them ln(5/3) = 0.5108256 (cosh d = 17/15 = 1.1333333), ln 3 = 1.0986123 (cosh d = 5/3), ln 7 = 1.9459101 (cosh d = 25/7 = 3.5714286) and ln 19 = 2.9444390 (cosh d = 181/19) — the leg from 0.5 to 0.75 alone costs 0.8472979 — more than the entire walk from O to 0.25 — and each successive quarter of the radius costs more than the one before. The same acceleration shows at any scale: a Euclidean step of 0.05 costs 0.1000835 when it starts at the centre, but 0.7191227 when it starts at 0.9 — over seven times the price for the same Euclidean inch — and the last step to the rim costs infinitely more, because the rim is infinitely far. And the machine is a genuine distance: the chord across the witness triangle’s base, from −0.5 to 0.5, prices at cosh d = 41/9 = 4.5555556, so d = ln 9 = 2.1972246 — which is exactly ln 3 + ln 3, the two centre legs added. Additivity, checked on a route that does not even pass through the centre lane’s witnesses.',
    },
    {
      kind: 'para',
      text: 'Before the witness triangle, take one breath on the arithmetic itself, because the machine rewards a little technique. To price any pair, compute cosh d first — the stretch factors of both endpoints do all the work — and then invert with the logarithm form arccosh c = ln(c + √(c²−1)), which needs nothing more exotic than a square root. Watch it land in whole numbers on the witness triangle’s chord: from (0.5, 0) to (−0.5, 0) the machine gives cosh d = 1 + 2·1/(0.75·0.75) = 41/9, and (41/9)² − 1 = 1600/81, whose square root is exactly 40/9 — so d = ln(81/9) = ln 9 = 2.1972246, no calculator harmed. The log form is exact whenever cosh d comes out a tidy fraction, and the disk’s unit-radius geometry manufactures tidy fractions on purpose (5/3, 41/9, 25/9 — the same cast of fractions this lesson keeps pricing). Keep the two-step rhythm — cosh first, log second — and every distance question in this lesson’s register prices in three lines.',
    },
    {
      kind: 'para',
      text: 'Now put the whole census together in one computed triangle — the witness triangle of this lesson. Take the three disk points O = (0, 0), B = (0.5, 0) and C = (0, 0.5). The sides OB and OC are diameters, so the angle at O is 90° exactly — the model is conformal, and the drawn right angle is the hyperbolic truth. The third side is the arc of the circle x² + y² − 2.5x − 2.5y + 1 = 0 (centre (1.25, 1.25), radius √2.125 — the engine checks orthogonality: centre distance² = 3.125 = 2.125 + 1). The sides price beautifully: OB = OC = ln 3 = 1.0986123 each, and BC = arccosh(25/9) = 1.6806998. The base angles come out of the hyperbolic law of cosines as arccos(5/√34) = arctan(3/5) = 30.9637565° each — the tangent form is exact, because the law returns cos B = 5/√34 and sin B = 3/√34 (the √34 coming from the hypotenuse’s sinh a = 4√34/9), so tan B is the clean fraction 3/5 — and the two independent computations agree to all digits. The sum: 90° + 30.9637565° + 30.9637565° = 151.9275131° — comfortably below 180°, with defect 28.0724869° = arctan(8/15) = 0.4899573 radians.',
    },
    {
      kind: 'para',
      text: 'And here the defect law earns its keep: that 0.4899573 is not just a deficit — it is the triangle’s AREA, in the unit-curvature disk. We did not take it on faith. Our own engine integrates the disk’s area rule — the area element 4/(1−x²−y²)² of Equation (11.5)’s stretch factor, squared — over the exact geodesic-bounded region (the arc of the 2.5-2.5 circle between B and C, computed point by point), with a 256-panel Simpson pass in each direction. The result: 0.4899573 — the defect, to all printed digits. Small triangles, small defect; this witness triangle covers a visible chunk of the disk and shows it: the angle sum sank by exactly its ground. The same engine, pointed at the limit triangle with all three vertices on the boundary (the ideal triangle), would find angles 0° + 0° + 0° and area π — the whole defect budget spent, the largest triangle the hyperbolic plane can host. Defect is area: remember that identity, because the elliptic door is about to hand you its mirror twin.',
    },
    {
      kind: 'figure',
      caption: 'The angle-sum census — one question, three doors, each panel drawn true to scale. Left: Euclid’s door, an exact equilateral triangle (side 120 px, height 120·√3/2 = 103.9 px), sum 180° exactly. Centre: the hyperbolic door — the witness triangle O, (0.5, 0), (0, 0.5) in the unit disk, with its computed third side, angles 90° + 30.96° + 30.96° and sum 151.9275131°. Right: the elliptic door — the octant seen from the pole, a quarter disc whose three angles all read a true 90°, sum 270° exactly. The census line beneath is the exam’s favourite one-liner.',
      svg: geo113B1('Three-panel plate of the angle-sum census: an exact equilateral triangle with sum 180 degrees; the hyperbolic witness triangle in the unit disk with angles 90, 30.96 and 30.96 degrees summing 151.9275131 degrees; and the elliptic octant quarter disc with three right angles summing 270 degrees', 'Left panel: a shaded equilateral triangle with orange 60 degree marks at all corners. Centre panel: the unit disk with the witness triangle, its third side an orthogonal arc, a red right angle at the centre and the two base angles labelled 30.96 degrees. Right panel: a quarter-disc sector with red right-angle marks at all three corners. A census band below compares the three angle sums.'),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: '“Parallel” means three different counts — never mix worlds',
      text: 'The exam’s sharpest trap in this topic is answering with the WRONG world’s census. Euclid: through P off ℓ, exactly ONE parallel. Hyperbolic: INFINITELY many — a fan bounded by two boundary parallels. Elliptic: NONE — every line through P meets ℓ, because lines are great circles and any two great circles intersect. A question that says ‘the angle sum of a triangle is less than two right angles’ has already told you it is the hyperbolic world; one that says ‘every two lines meet’ has announced the elliptic. Read the census clue before reaching for any number: the parallel count and the angle-sum sign always travel together, and the pair (infinitely many, below 180°), (exactly one, exactly 180°), (none, above 180°) are the three fingerprints you match against. There is no world with ‘two parallels’ and none with angle sum above 180° but some parallels — the fingerprints are the worlds.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the elliptic door                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The elliptic door: no parallels, too much angle' },
    {
      kind: 'para',
      text: 'Now push the fifth postulate the other way: through a point P not on a line ℓ, there are NO lines through P parallel to ℓ — every line through P must eventually meet ℓ. To modern eyes this hypothesis looks absurd; to Saccheri it looked absurd enough to dispose of in a few pages. Yet the world it describes is one you have lived on all your life. Walk out your door and travel what your senses call a straight line — keep walking, forever, past horizon after horizon — and your path is a great circle of the Earth, the shape Lesson 10.3 gave us as the sphere’s most honest cut: the section by a plane through the centre. Two travellers heading ‘straight’ north from distant ports, convinced their paths can never cross because both aim at the pole, meet at the pole. On the sphere, the great circles are the straight lines, and ANY two great circles meet — the equator and a meridian meet at two antipodal points; two meridians meet at both poles. There are no parallel great circles at all. (The honest fine print: on the raw sphere two lines can meet twice — at antipodal points; the strict elliptic plane identifies antipodes so every meeting is a single point. For every census in this lesson the distinction is invisible: the meeting happens either way.)',
    },
    {
      kind: 'para',
      text: 'With the lines settled, the angle sum follows, and it goes the other way from hyperbolic’s. The cleanest witness in all of geometry is the octant triangle: pick three points on the sphere — the north pole, and two points a quarter of the way around the equator from each other — and join them by great-circle arcs. Each side is a quarter of a great circle; each pair of sides meets at a right angle: the equator meets every meridian at 90° (Lesson 10.3’s cross-section geometry, now doing double duty), and the two meridians meet at the pole at 90° because the longitudes differ by a quarter turn. So the octant triangle has THREE right angles: its angle sum is 270°, exceeding two right angles by 90° — and the excess, like the hyperbolic defect, measures the ground: on the unit sphere the octant’s area is π/2 ≈ 1.5707963 — the excess itself. The hyperbolic defect 0.4899573 and this excess π/2 are mirror twins: one idea, |sum − 180°|, measured on opposite sides of the flat line. Note the pleasing bookkeeping: the octant covers exactly one eighth of the sphere, and 4π/8 = π/2 — the face census of Lesson 10.4 and the excess census of this lesson agree without being told about each other.',
    },
    {
      kind: 'figure',
      caption: 'The octant triangle, drawn true to scale in two views. Left: the sphere seen from directly above the pole — the octant is a quarter disc, bounded by two meridian radii and the equator arc, and all three of its angles read a true 90°, marked in red. Right: the same octant in three-quarter orthographic view along the space diagonal (1,1,1)/√3 — the three quarter-circle sides sampled and projected point by point, vertices A, B and N marked. One triangle, three right angles, excess E = 270° − 180° = 90° = π/2 rad, area πR²/2 = one eighth of the sphere.',
      svg: geo113B5('The octant triangle on the sphere in two true-to-scale views: from the pole, where it appears as a quarter disc with three true right angles, and in three-quarter orthographic projection with the three quarter-circle sides drawn and vertices A, B and N marked', 'Left: a circle with a shaded quarter-disc sector between two radii and the arc, red right-angle marks at the centre, the east rim point and the north rim point, labelled N for the pole, with area one eighth of the sphere and excess 90 degrees noted. Right: a sphere outline with the equator ellipse faint and the octant sides drawn as solid arcs between three red vertices, captioned with Girard’s excess machine.'),
    },
    {
      kind: 'derivation',
      title: 'The excess machine, derived on the octant and scaled to every sphere',
      statement: 'Claim (Girard’s machine): a spherical triangle with angles A, B, C on a sphere of radius R has spherical excess E = A + B + C − π and area $\\text{area} = E\\,R^{2}$; equivalently the excess is the ratio E = area/R². We derive it on the octant, where everything can be counted, and then scale it.',
      steps: [
        {
          label: 'Count the octant by symmetry',
          formula: '\\text{area}_{\\text{octant}} = \\tfrac{1}{8} \\cdot 4\\pi R^{2} = \\tfrac{\\pi R^{2}}{2}',
          explanation: 'The three coordinate planes through the centre slice the sphere into 8 congruent wedge-octants (each plane is a mirror; the eight pieces are related by the sign flips of the axes — the same census Lesson 10.4 ran on hemispheres). So one octant owns exactly one eighth of the skin: 4πR²/8 = πR²/2. On the unit sphere: π/2 ≈ 1.5707963.',
        },
        {
          label: 'Read the octant’s angles',
          formula: 'A + B + C = 90^{\\circ} + 90^{\\circ} + 90^{\\circ} = 270^{\\circ}',
          explanation: 'Each side is a quarter great circle; each corner is the meeting of two great circles at a quarter-turn: equator–meridian meetings are right angles by the through-centre cross-section geometry (the meridian plane stands perpendicular to the equatorial plane), and the two meridians meet at the pole at the longitude gap, a quarter turn. Three right angles, no approximations.',
        },
        {
          label: 'Equate and solve for the machine',
          formula: 'E = \\tfrac{\\text{area}}{R^{2}} = \\tfrac{\\pi R^{2}/2}{R^{2}} = \\tfrac{\\pi}{2} \\;\\; (\\text{radius-free})',
          explanation: 'The excess, 270° − 180° = 90° = π/2 rad, equals area/R² on the octant — and the R² cancels: the same triangle’s excess is π/2 on EVERY sphere. That radius-freeness is why the excess deserves to be called an ANGLE: it is the triangle’s solid angle at the sphere’s centre, priced in steradians exactly as Lesson 10.5 priced cones — the octant’s patch owns π/2 sr, one eighth of the 4π sky.',
        },
        {
          label: 'Read the machine forwards and backwards',
          formula: '\\text{area} = E\\,R^{2} \\quad\\text{and}\\quad E = \\tfrac{\\text{area}}{R^{2}}',
          explanation: 'Girard’s theorem (published 1629, with Thomas Harriot’s earlier, unpublished proof of 1603) states it in full generality: excess E = A + B + C − π, area = E·R². On the octant both directions check: E·R² = (π/2)R² = πR²/2 ✓ — the same eighth-of-the-sphere area by two independent routes, on every R.',
        },
        {
          label: 'The scaling census: same triangle, bigger sphere',
          formula: 'R = 1: \\; \\tfrac{\\pi}{2} = 1.5707963; \\quad R = 2: \\; \\tfrac{\\pi}{2} \\cdot 4 = 2\\pi = 6.2831853',
          explanation: 'Keep the SAME angles — angles are intrinsic; the triangle does not know how big its sphere is. So E stays π/2, and the area follows the sphere: on R = 2 the area is (π/2)·4 = 2π ≈ 6.2831853 — QUADRUPLED, because every patch of a doubled sphere carries four times the skin (the same square law Lesson 10.4 ran on full spheres). The census continues: on R = 3 the area is 9π/2 ≈ 14.1371669 — ratios exactly 1 : 4 : 9.',
        },
        {
          label: 'The honest 60-60-60 computation',
          formula: '\\cos A = \\tfrac{\\cos a}{1+\\cos a}: \\; A = 60^{\\circ} \\Rightarrow \\cos a = 1 \\Rightarrow a = 0',
          explanation: 'Folklore says ‘an equilateral spherical triangle has angles bigger than 60°’ — compute, don’t recite. The equilateral case of the spherical law of cosines gives cos A = cos a/(1 + cos a). Demanding A = 60° forces cos a = 1: side zero — the triangle COLLAPSES to a point; the sphere cannot host a 60-60-60 at positive size. The octant (a = 90° gives A = 90° exactly) is the clean witness. At the greedy end, A = 150° forces cos a = 3 − 2√3 = −0.4641016, side a = 117.6520956°, excess 3π/2 rad, area 4.7123890 on the unit sphere — three quarters of a hemisphere, the biggest equilateral triangle we will price.',
        },
      ],
      result: 'Girard’s machine: E = A + B + C − π = area/R², radius-free; octant witness E = π/2, area π/2 on R = 1, 2π on R = 2 (×4), 9π/2 on R = 3 (×9); the 60-60-60 spherical triangle is degenerate (sides 0) — the octant is the honest clean witness, and 150° equilateral angles cost side 117.6520956°.',
    },
    {
      kind: 'equation',
      latex: 'E = A + B + C - \\pi = \\tfrac{\\text{area}}{R^{2}} \\tag{11.6}',
      note: 'the excess machine (Girard) — the spherical excess E is both an angle sum over two right angles and a ratio of areas; read forwards it prices the angle sum from the ground, read backwards it prices the ground from the angle sum; on the unit sphere the excess IS the area, numerically',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Girard’s theorem — and its steradian twin',
      text: 'A spherical triangle with angles A, B, C (radians) on a sphere of radius R has area (A + B + C − π)R². Two readings, one machine. Reading 1 (this lesson): the excess E = A + B + C − π measures how far the angle sum climbs past two right angles, and the area is E·R². Reading 2 (Lesson 10.5’s lens): E is exactly the solid angle the triangle subtends at the sphere’s centre, in steradians — the machine E = A/R² IS the steradian definition ω = A/r² wearing a triangle. The whole spherical excess of a triangle is a patch of sky seen from the middle; the octant sees π/2 sr, one eighth of the 4π sky. When a later course hands you flux and luminosity, this same ratio will be waiting again — geometry’s machines are few and reappear.',
    },
    {
      kind: 'table',
      caption: 'The excess scaling census — the octant triangle (the same three right angles, hence the same intrinsic excess) priced on spheres of growing radius. The excess never moves; the area follows the sphere’s square law; the share stays one eighth.',
      head: ['sphere radius', 'angle sum', 'excess E', 'area = E·R²', 'share of the sphere'],
      rows: [
        ['R = 1', '270°', 'π/2 = 1.5707963 rad', 'π/2 = 1.5707963', '1/8'],
        ['R = 2', '270°', 'π/2 = 1.5707963 rad', '2π = 6.2831853', '1/8'],
        ['R = 3', '270°', 'π/2 = 1.5707963 rad', '9π/2 = 14.1371669', '1/8'],
        ['any R', '270°', 'π/2 — intrinsic', 'πR²/2 — the square law', '1/8'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The scaling census, drawn to a common scale: the same octant triangle on the sphere of radius 1 (left, screen radius 64 px) and radius 2 (right, screen radius 128 px — exactly double). The angles are identical — 90° at all three corners, the red marks confirm — because angles are intrinsic; the excess E = π/2 on both; the area quadruples from π/2 ≈ 1.5707963 to 2π ≈ 6.2831853, the square law of Lesson 10.4 operating triangle by triangle.',
      svg: geo113B6('The excess scaling census: the same octant triangle with identical right angles drawn on a sphere of radius 1 and a sphere of radius 2, areas pi over 2 and 2 pi, excess pi over 2 on both', 'Two sphere outlines to a common scale, each with a shaded quarter-disc octant sector and red right-angle marks; the left labelled R equals 1 with area pi over 2, the right labelled R equals 2 with area 2 pi and the note that the area quadrupled while the angles and the excess stayed the same; a census band below states area equals E times R squared.'),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two traps on the elliptic side',
      text: 'Trap 1: confusing the excess with the angle sum. The excess is the OVERSHOOT — sum minus 180° — not the sum itself. The octant’s sum is 270°; its excess is 90°; its area (unit sphere) is π/2, not 270 anything. When a question says ‘excess’, subtract first. Trap 2: the doubling error. Doubling the sphere’s radius does NOT double the octant’s area — it QUADRUPLES it (area = E·R², and R² jumped by 4), while the ANGLES and the excess stay put. The same trap in reverse: a bigger sphere does not dilute the angle sum — the angles are intrinsic and E = π/2 on every sphere; only the ground under them grows. And keep Girard’s machine fed in radians: 90° of excess is π/2 rad — feeding 90 into a radian-slotting formula would return a nonsense nine times too big.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the models = the independence proof                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The models close the two-thousand-year hunt' },
    {
      kind: 'para',
      text: 'Everything in Section 2’s disk was drawn and priced in ordinary Euclidean ink: circles, right angles, logarithms of ratios. That is the whole point. The Poincaré disk is a MODEL — a complete translation dictionary from hyperbolic vocabulary to Euclidean objects. ‘Point’ translates to: interior point of the unit circle. ‘Line’ translates to: diameter or orthogonal arc. ‘Angle’ translates to: the ordinary angle as drawn. ‘Between’ translates to: along the arc. Under this dictionary, every one of the first four postulates holds — two translated points determine a translated line (with two exceptions on a diameter, where the dictionary’s fine print is managed exactly as Euclid manages it); translated segments extend; translated circles swing; translated right angles are equal. And the fifth postulate FAILS: through the translated point P and off the translated line ℓ run the infinitely many fan members of Figure B2. The dictionary turns one consistent body of mathematics (Euclid’s, with circles and numbers) into a second one — without borrowing anything new from anywhere.',
    },
    {
      kind: 'para',
      text: 'Now run the argument that closes the hunt — the independence proof, three sentences long. Suppose, per impossibile, that some geometer found a proof of the fifth postulate from the first four: a chain of deductions starting only from postulates one to four. Every step of that chain would have to hold in ANY world where postulates one to four hold — that is what a proof means; it cannot distinguish between worlds that agree on all its assumptions. But the Poincaré disk is such a world, and in it the fifth postulate is FALSE: the fan exists. So the supposed proof would prove a true statement false — an impossibility. Conclusion: no such proof exists, none CAN exist; the fifth postulate is independent of the other four. Saccheri’s failure was not a failure of ingenuity; it was the discovery, arriving a century early in a costume he could not wear, that the quarry was never there. Two thousand years of hunters were chasing a theorem that is not a theorem.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Independence — the fifth postulate is a choice',
      text: '‘Independent’ is a precise status, not a polite word for ‘stuck’. A statement is independent of an axiom set when neither it nor its negation can be proved from the set. The disk model proves exactly this for the fifth postulate: it is a world satisfying the other four where the fifth is false, so the fifth is not provable; and Euclid’s own two millennia of correct geometry is a world where it is true, so its negation is not provable either. Both doors stand — the choice between them is not forced by logic. (The elliptic side needs one honest asterisk: the raw sphere satisfies the postulates with small amendments — its ‘lines’ are great circles and meet twice, at antipodes — so the sphere shows the angle-sum law can climb above 180° while geometry stays coherent, but the polished no-parallels axiom set is the elliptic plane, the sphere with antipodes glued. The hyperbolic independence argument is the clean, complete one, and it suffices to close the hunt.)',
    },
    {
      kind: 'para',
      text: 'One more honesty note, because a careful reader deserves it: what exactly did the model prove? Not that hyperbolic geometry is consistent in some absolute, from-nothing sense — nobody has ever delivered that for any serious theory, and the lesson will not pretend otherwise. What it proved is RELATIVE consistency: IF Euclidean geometry is free of contradiction, THEN hyperbolic geometry is too — because a contradiction in the disk world would be a genuine contradiction about circles and numbers inside Euclidean geometry itself. The two geometries stand or fall together; accepting one buys the other. This is the consistency ladder, and it is honest about its bottom rung: Euclidean geometry’s own consistency is modelled in its turn inside arithmetic, and there the ladder rests — on the axioms of number, believed because they have never failed, not because they are self-proving. Beltrami opened this ladder in 1868; Hilbert spent his career climbing it; the rungs below Euclid belong to later courses. What this lesson owns is the first big step: the two doors are as good as each other.',
    },
    {
      kind: 'para',
      text: 'Press the consistency argument once more, because its strength is easy to underestimate. Suppose the disk world harboured a contradiction — two consequences of the hyperbolic axioms that collide. Translate the collision back through the dictionary, term by term, and it becomes a collision inside ordinary Euclidean geometry, about ordinary Euclidean objects: circles, chords, logarithms. So the new world can only break if the old one breaks first — that is the precise content of ‘as consistent as’. Notice, too, what the argument never needs: it does not ask whether the disk’s points are really a plane, whether its arcs are really straight, or whether anyone could live there. A model is a translation table, and tables need no metaphysics — every engine check this lesson ran (orthogonal arcs, distance witnesses, the Simpson census) is a check that the table’s two columns agree, entry by entry. That is why Beltrami’s 1868 construction ended the hunt so abruptly: it replaced a two-thousand-year proof-search with a dictionary anyone could audit.',
    },
    {
      kind: 'para',
      text: 'The disk, it should be said, has a family — and the family tree is worth knowing honestly. The conformal disk we compute in was first sketched in Riemann’s 1854 Göttingen lecture, and built into a working model in Eugenio Beltrami’s 1868 papers: Beltrami, faced with the pseudosphere (the saddle surface of constant negative curvature he had carried to the geometers’ attention), showed that the hyperbolic plane can be translated into circles and chords and logarithms in several ways at once. Klein’s 1871 projective model translates the lines to straight chords of the disk — beautifully simple, but no longer conformal, so angles there need a conversion table. Henri Poincaré, rediscovering the conformal disk in his 1882 work on fuchsian groups, made it the working geometer’s tool, and the model has carried his name ever since — a naming convention history chose, honouring the populariser. The point for this lesson is not who owns the portrait: it is that ONE world admits SEVERAL translations, each faithful to the same axioms — the sign of a mature theory, and the deepest reason the model argument closes the hunt. A dictionary that can be re-written in different alphabets while saying the same things is a dictionary worth trusting.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Gauss’s Hanover survey — history, honestly told',
      text: 'Gauss — who had reached the non-Euclidean door privately decades before the others, and who coined the very term ‘non-Euclidean geometry’ — was also the age’s greatest practical geodesist. From 1818 onward he carried out the survey of the Kingdom of Hanover, inventing the heliotrope in 1821 to bounce sunlight off distant hilltop stations and measure triangles hundreds of kilometres wide. The romantic story says he measured a great triangle between three peaks to test whether the angle sum exceeds 180°. The honest account: the test could not possibly decide. A triangle the size of a whole country, on a sphere the size of the Earth, carries a spherical excess far below any instrument of the day: a triangle of area 393 km² carries an excess of about two arc-seconds (393/6371² rad ≈ 1.9971122″ — one arc-second corresponds to barely 196.7841327 km² of ground). The survey was magnificent, and it decided nothing about the postulate; Gauss knew that, and never claimed a measurement. History remembered the wish; the record keeps the honesty: geometry’s door was opened by PROOF and MODELS, not by instruments.',
    },
    {
      kind: 'figure',
      caption: 'The timeline of the door: 1733, Saccheri publishes the hunt’s greatest near-miss; 1795, the young Gauss arrives at Göttingen and the private decades begin (he would later date his own work on the new geometry to some thirty-five years before 1832); 1829, Lobachevsky prints the first published non-Euclidean geometry in the Kazan Messenger; 1832, Bolyai’s 26-page Appendix, ‘the Science Absolute of Space’, appears with his father’s Tentamen; 1840, Lobachevsky’s Berlin summary gives the outside world its first real look; 1868–71, Beltrami’s pseudosphere and Klein’s projective models close the hunt — the geometry is consistent if Euclid’s is, and the fifth postulate is unprovable.',
      svg: geo113B7('The Gauss-Bolyai-Lobachevsky timeline band from 1733 to 1871: Saccheri 1733, Gauss 1795, Lobachevsky 1829, Bolyai 1832, Lobachevsky 1840, and the Beltrami and Klein models 1868 to 1871, each event on a dated tick with a short caption', 'A horizontal timeline with six ticks and alternating captions above and below: the hunt peaks with Saccheri’s book in 1733; Gauss’s private decades begin around 1795 at Göttingen; Lobachevsky publishes in Kazan in 1829; Bolyai’s Appendix appears in 1832; Lobachevsky’s Berlin summary follows in 1840; Beltrami and Klein close the hunt with models between 1868 and 1871.'),
    },
    {
      kind: 'para',
      text: 'Walk the band once, slowly. Saccheri (1733) proves the new world’s theorems and dies believing he has buried them. Gauss (working privately from his student years; his 1824 letter to Taurinus and his 1832 reply to Farkas Bolyai show how deep the work ran) reaches the same door, opens it, and keeps it shut — not from fear of the Church but from fear of the howl of the Kantians, as his letters confess. Lobachevsky (1829, Kazan Messenger; then the 1840 Berlin summary) walks out first in public and takes the ridicule for it — the ‘Copernicus of geometry’, some called him, meaning it half as an insult. Bolyai (1832) — a Hungarian cavalry officer, twenty-six pages that his father appended to a two-volume textbook — walks out independently, is devastated by Gauss’s letter (‘to praise it would be to praise myself’), and publishes almost nothing again. And then the third act, the one nobody alive in 1832 expected: Beltrami (1868) builds the first models, Klein (1871) builds the projective ones and names the worlds — hyperbolic, elliptic, parabolic — and the door locks open. The chapter’s title concept, the Gauss–Bolyai–Lobachevsky triangle of independent discovery, is one of the great triples of mathematics: three men, three countries, one honest answer.',
    },
    {
      kind: 'para',
      text: 'The afterlives of the trio belong in the ledger too, because courage had costs. Bolyai, whose Appendix ran twenty-six pages inside his father’s Tentamen, published nothing again — he left behind some twenty thousand pages of mathematical manuscripts that scholars are still working through, and died in 1860, his great discovery overshadowed for him by the letter from Göttingen. Lobachevsky served Kazan brilliantly — rector of the university, teacher, builder — but saw his geometry mocked, lost his post in 1846, and in 1855, his sight failing, dictated his last summary of the new world (the Pangéométrie) to his students before dying in 1856; he never learned that Beltrami was a year from vindicating him. Gauss, who wrote privately to Taurinus in 1824 that the new geometry was coherent and to Bessel in 1829 that his conviction had grown only firmer, sent the ideas into the world only through his correspondence — the private decades ended where they began, in letters. Three different relationships to publicity, one shared discovery: the history is as instructive as the geometry.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the family shelf                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Where the family lives on the shelf' },
    {
      kind: 'para',
      text: 'The new worlds are not exiles; they are the chapter’s own family seen from a new angle. The sphere you sliced in Lesson 10.3 IS the elliptic world’s home: every plane through the centre cuts a great circle (that chapter’s most symmetric solid), the great circles are the elliptic lines, and the octant triangle of this lesson is exactly one of those through-centre cross-section wedges grown up and given angles to wear. When Lesson 10.3 said the sphere is the most symmetric of the solids — every central plane giving the same great-circle census — it was quietly announcing that the sphere carries a complete geometry on its skin: distances along great-circle arcs, angles at their crossings, triangles with their angle sums above 180°. Nothing new needed importing; the door was already in the wall.',
    },
    {
      kind: 'para',
      text: 'And the solid-angle machinery of Lesson 10.5 turns out to be the same machine as Equation (11.6), one more time. The steradian definition was ω = A/r²: the cap a cone cuts on the sphere about its apex, divided by the radius squared. Girard’s excess is E = A/R²: the triangle’s area on the sphere about its centre, divided by the radius squared. One ratio, two costumes: the spherical excess of a triangle IS the solid angle it subtends at the centre — a patch of sky priced from the inside. The census numbers line up without being introduced: the full sky 4π sr = 4π of excess spread over the whole sphere; a hemisphere 2π; the octant’s triangle π/2 — one eighth of the sky, exactly the octant’s share of the skin. When physics later asks you for luminosity and flux per steradian, both costumes will be hanging there.',
    },
    {
      kind: 'para',
      text: 'Set the two curved worlds side by side and one law runs the whole shelf: the distance |sum − 180°|, taken in radians on the unit-curvature model, IS the triangle’s area — positive (excess) on the sphere, negative (defect) in the hyperbolic plane, and the SIGN is the only fingerprint distinguishing the doors. Girard prices the sphere: excess = area/R². Gauss’s theorem prices the hyperbolic plane: defect = area. Euclid’s flat plane is the knife-edge between them, the unique world where the angle-sum census comes loose from the area census — a triangle’s angles there tell you nothing about its size, which is why the flat geometry you learned first is the special case, the measure-zero middle child. And in every world the census is continuous at small scales: shrink any curved triangle and its excess or defect shrinks proportionally to its area (Legendre’s theorem on the sphere; the same law mirrored in the disk) — which is exactly why the Earth’s two-arc-second Hanover excesses hid from every surveyor, and why the disk’s witness triangle, a visible chunk of its world, is the honest place to SEE the law at full size.',
    },
    {
      kind: 'table',
      caption: 'The family shelf — where each world’s census lives, and which lesson of this book already owns its tools.',
      head: ['world', 'lines are', 'parallels through P', 'triangle angle sum', 'area law', 'owned by'],
      rows: [
        ['Euclidean plane', 'straight lines', 'exactly one', 'exactly 180°', 'base × height / 2', 'Chapters 1–9'],
        ['hyperbolic plane', 'geodesics (disk: diameters + orthogonal arcs)', 'infinitely many', 'below 180° (defect = area)', 'defect (rad) × R²', 'this lesson, priced in the disk'],
        ['elliptic plane / sphere', 'great circles', 'none', 'above 180° (excess = area/R²)', 'excess × R²', 'this lesson on 10.3’s sphere'],
        ['solid angle (10.5)', 'cones at an apex', '—', '—', 'Ω = A/r² (the same ratio)', 'Lesson 10.5 — the excess in disguise'],
      ],
    },
    {
      kind: 'para',
      text: 'The honest flags, in one place. USED AND VERIFIED here: the disk distance machine and its four witnesses; the witness triangle’s angles, sides, defect and area (our own Simpson integration); the octant census and the 1 : 4 : 9 scaling. USED BUT OWNED ELSEWHERE: the hyperbolic law of cosines (the tool that returned the witness triangle’s base angles) and the general Girard theorem for triangles beyond the octant — both belong to the Trigonometry arc, where hyperbolic functions sinh and cosh get their own chapters, and the spherical law of cosines is derived rather than invoked. OWNED BY CALCULUS: the stretch-factor integral behind Equation (11.5)’s origin lane, the area element 4/(1−r²)², and the general Gauss–Bonnet theorem that makes ‘defect = area’ a theorem rather than an experiment — our numerics certify, the integral calculus will prove. A geometry course that pretends to own everything owns nothing; this one shows you the ledger.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape of this lesson' },
    {
      kind: 'para',
      text: 'No examiner asks you to deny a postulate gracefully; they ask costumed census questions, and every costume in this register is a which-world question wearing different clothes. The first costume is pure recognition: a single census fact — ‘angle sum 151.9275131°’, or ‘through P there are infinitely many parallels’, or ‘every two lines meet’ — and the world must be named and its other fingerprints supplied. The second is the disk distance: a radius ρ given, the machine cosh d = 1 + 2ρ²/(1−ρ²) priced, the arccosh taken — the four pinned witnesses of Table 1 are the whole answer key. The third is the excess machine: angles given (or the triangle named), excess computed, area = E·R² — the octant does most of the work. The fourth is the scaling trap: a radius doubles, and the exam wants to know whether you quadruple the area while leaving the angles — and the excess — exactly where they were. The fifth is model recognition: diameters plus orthogonal arcs name the Poincaré disk; great circles that always meet name the sphere; and ‘which postulate is being denied?’ is the question under all five costumes.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, with the witness numbers',
      text: '(1) Which world: sum below 180° → hyperbolic (defect = area); exactly 180° → Euclid; above 180° → elliptic (excess = area/R²). Parallel counts travel in lockstep: one, infinitely many, none. (2) Disk distances: ρ = 0.5 → cosh d = 5/3 → d = ln 3 = 1.0986123; ρ = 0.9 → cosh d = 9.5263158 → d = ln 19 = 2.9444390; ρ = 1/√5 = 0.4472136 → cosh d = 1.5 → d = 0.9624237; ρ = 9/√181 = 0.6689647 → cosh d = 2.62 → d = 1.6177339. (3) Excess: three right angles → sum 270° → E = π/2 → area π/2 on R = 1, 2π on R = 2, 9π/2 on R = 3. (4) Scaling: R doubles → area ×4, angles unchanged, E unchanged. (5) Models: diameters + orthogonal arcs = the Poincaré disk; great circles = the sphere; ‘the fifth is unprovable’ = the independence theorem. The recurring traps: answering a which-world question with the wrong world’s number; feeding degrees where radians are the food (90° of excess is π/2 rad); quoting the defect or excess when the SUM was asked. Run the witness check before trusting any keystroke: the machine at ρ = 0.5 must return ln 3 = 1.0986123 — if it doesn’t, the keystrokes are in the wrong world.',
    },
    {
      kind: 'para',
      text: 'Run every which-world question through the same four moves, and the costumes stop mattering. Move one: read the census clue — the angle-sum sign, the parallel count, or a model phrase (‘diameters and orthogonal arcs’, ‘great circles that always meet’) — and name the door before touching a number. Move two: pick the machine that belongs to that door — the disk machine cosh d = 1 + 2|z−w|²/((1−|z|²)(1−|w|²)) for hyperbolic distances, Girard’s excess E = A + B + C − π with area = E·R² for spherical ones. Move three: feed a pinned witness as the trust check — ρ = 0.5 must return ln 3 = 1.0986123, three right angles must return π/2 — before trusting any new keystroke. Move four: answer the question that was actually asked — the sum, not the excess; the excess, not the area; the area after the radius squared, not before. The quiz and the fifteen exercises below drill this register to fluency, and every pinned number they use has already been certified by this lesson’s engine.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the disk distance walk, priced with the pinned witnesses',
      steps: [
        'Split the walk into the four pinned stages along the radius: O to 1/√5, O to 0.5, O to 9/√181, O to 0.9.',
        'Take stage 1: ρ = 1/√5 = 0.4472136, so ρ² = 0.2 and cosh d = 1 + 2·0.2/0.8 = 1.5 exactly.',
        'So d = arccosh(1.5) = 0.9624237 — a walk of nearly a unit hyperbolic measure for a Euclidean step of under half a radius.',
        'Now stage 2: ρ = 0.5, ρ² = 0.25, cosh d = 1 + 2·0.25/0.75 = 1 + 2/3 = 5/3.',
        'So d = arccosh(5/3) = ln 3 = 1.0986123 — and the arctanh form agrees: 2·artanh(0.5) = ln 3.',
        'Now stage 3: ρ = 9/√181 = 0.6689647, ρ² = 81/181, and cosh d = 1 + 2·(81/181)/(100/181) = 1 + 162/100 = 2.62.',
        'So d = arccosh(2.62) = 1.6177339 — halfway past two units, with a third of the rim still visibly ahead.',
        'Now stage 4: ρ = 0.9, ρ² = 0.81, cosh d = 1 + 1.62/0.19 = 1 + 162/19 = 181/19 = 9.5263158.',
        'So d = arccosh(181/19) = ln 19 = 2.9444390 — and the arctanh form agrees again: 2·artanh(0.9) = ln 19.',
        'Check the walk is a walk: additivity along the diameter — ln 3 + ln(19/3) = 1.0986123 + 1.8458267 = 2.9444390 = ln 19 ✓.',
        'Hence the census: the Euclidean radius walk 0.4472136 → 0.5 → 0.6689647 → 0.9 is priced 0.9624237, 1.0986123, 1.6177339, 2.9444390 — ratios 1 : 1.14 : 1.68 : 3.06 against the first stage, and the final leg 0.5 → 0.9 alone costs 1.8458267, more than the whole walk to 0.5.',
      ],
      answer: 'The four pinned distances: arccosh 1.5 = 0.9624237, arccosh(5/3) = ln 3 = 1.0986123, arccosh 2.62 = 1.6177339, arccosh(181/19) = ln 19 = 2.9444390, with additivity ln 3 + ln(19/3) = ln 19 verified.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the octant triangle’s excess census',
      steps: [
        'Take the octant triangle: the pole N and two equator points a quarter-turn apart, joined by great-circle arcs.',
        'Take the angles: equator meets meridian at 90° twice (the through-centre cross-sections stand perpendicular), and the meridians meet at N at 90° (a quarter-turn of longitude).',
        'So the angle sum is 90° + 90° + 90° = 270°, and the excess is E = 270° − 180° = 90° = π/2 rad.',
        'Take the area on R = 1: Girard’s machine gives area = E·R² = π/2 ≈ 1.5707963.',
        'Check it against the face census: the octant is one eighth of the sphere, and 4π/8 = π/2 — two routes, one number ✓.',
        'Now scale to R = 2: the angles are intrinsic, so the sum stays 270° and E stays π/2; the area is (π/2)·4 = 2π ≈ 6.2831853 — quadrupled.',
        'Continue the census on R = 3: area = (π/2)·9 = 9π/2 ≈ 14.1371669 — ratios exactly 1 : 4 : 9.',
        'Take the solid-angle reading (Lesson 10.5’s lens): the excess π/2 is also the patch’s solid angle at the centre — π/2 sr, one eighth of the 4π sky.',
        'Hence the census: same triangle, same angles, same excess π/2 on every sphere; the ground runs π/2, 2π, 9π/2 — the square law wearing a triangle.',
      ],
      answer: 'Sum 270°, excess E = π/2 rad; area π/2 ≈ 1.5707963 on R = 1 (one eighth of the sphere, cross-checked), 2π ≈ 6.2831853 on R = 2, 9π/2 ≈ 14.1371669 on R = 3; solid angle at the centre π/2 sr.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [3,4,1,0,2] — PINNED, exact 34102)                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Triangle T has angle sum 151.9275131° and triangle S has angle sum 270°. Name each world, and say what each difference from 180° measures.',
          options: [
            'Both triangles are Euclidean — 151.9275131° is a rounding of 180° and 270° counts exterior angles',
            'T is elliptic (defect 28.0724869°) and S is hyperbolic (excess 90°) — the two signs are swapped',
            'T is hyperbolic, and the 28.0724869° shortfall measures its perimeter; S is impossible in any geometry',
            'T is hyperbolic: the defect 28.0724869° is its area in radians at unit curvature; S is elliptic: the excess 90° = π/2 is its area on the unit sphere',
            'T is spherical with excess 28.0724869°, and S is only a flat drawing — no real triangle ever leaves 180°',
          ],
          answer: 3,
          explain: 'The census does the naming. 151.9275131° sits BELOW 180°: the hyperbolic door, where the shortfall 180° − 151.9275131° = 28.0724869° is the defect — and by Gauss’s law that defect, taken in radians (0.4899573), IS the triangle’s area in the unit-curvature plane. 270° sits ABOVE: the elliptic door, where the overshoot 270° − 180° = 90° = π/2 is the spherical excess — the octant’s area on the unit sphere, one eighth of its skin. Option (a) misreads both signs: no Euclidean triangle rounds to a 28° shortfall, and 270° is the octant’s honest sum, not an exterior-angle count. Option (b) swaps the fingerprints — the sign pattern (below, above) belongs to (hyperbolic, elliptic), never the reverse. Option (c) names T correctly but invents a perimeter law: the defect prices AREA, not perimeter — and S is entirely possible; it is the best-behaved triangle in geometry, the octant. Option (e) is the Saccheri reflex — declaring the inconvenient hypothesis impossible instead of following it; both triangles live in verified worlds. Trust check: (infinitely many parallels, sums below 180°) travels with T, and (no parallels, sums above 180°) travels with S.',
        },
        {
          q: 'In the Poincaré disk, what is the hyperbolic distance from the centre O to the point at Euclidean radius ρ = 0.9?',
          options: [
            '0.9 — inside the disk, the Euclidean radius IS the hyperbolic distance',
            '0.45 — the boundary stretches distances, so the true price is about half the radius',
            'ln 3 = 1.0986123 — the machine prices every radius with the same logarithm',
            '1.8458267 — the cost of the final leg, from 0.5 to 0.9, taken as the whole walk',
            'cosh d = 1 + 2·0.81/0.19 = 181/19 = 9.5263158, so d = arccosh(181/19) = ln 19 = 2.9444390',
          ],
          answer: 4,
          explain: 'The machine reads cosh d = 1 + 2ρ²/(1−ρ²): at ρ = 0.9 that is 1 + 1.62/0.19 = 181/19, and inverting gives d = arccosh(181/19) = ln 19 = 2.9444390 — nearly three times the whole walk to 0.5. Option (a) trusts the Euclidean ruler, exactly what the stretch factor 2/(1−r²) forbids: at r = 0.9 every inch costs 10.5263158 times its centre price. Option (b) half-remembers the stretch and divides where the machine multiplies — distances in the disk exceed their Euclidean looks, never halve them. Option (c) is the ρ = 0.5 witness — 2·artanh(0.5) = ln 3 — pasted onto the wrong radius; the logarithm’s argument changes with ρ: ln((1+ρ)/(1−ρ)). Option (d) prices the leg 0.5 → 0.9 (ln(19/3) = 1.8458267), not the walk from the centre — a real subtotal, but not the question asked. Trust check: run the machine at ρ = 0.5 first; it must return ln 3 = 1.0986123, or the keystrokes are in the wrong world.',
        },
        {
          q: 'The Poincaré disk satisfies the first four postulates but not the fifth. What does the model actually prove about the fifth postulate?',
          options: [
            'That the fifth postulate is false — Euclid’s system has been refuted',
            'That it is independent of the other four: no proof of it from them can exist, and hyperbolic geometry is as consistent as Euclid’s, provided Euclid’s own is',
            'That hyperbolic geometry is absolutely consistent — self-proving from nothing',
            'That Saccheri’s acute hypothesis hides a contradiction the disk finally exposes',
            'That the first four postulates are inconsistent without the fifth to support them',
          ],
          answer: 1,
          explain: 'The three-sentence argument: any proof of the fifth from the first four would hold in EVERY world where the first four hold; the disk is such a world and the fifth is false there; so no such proof can exist — independence. The same dictionary gives relative consistency: a contradiction in the disk world would translate back into a contradiction about circles, chords and logarithms inside Euclidean geometry, so the two worlds stand or fall together. Option (a) confuses ‘false in a model’ with ‘false, full stop’ — Euclid’s system remains consistent; the fifth is simply not forced by the other four. Option (c) overclaims: nobody has delivered absolute consistency for any serious theory; what the disk buys is consistency RELATIVE to Euclid’s, and the honest ladder rests on arithmetic at the bottom. Option (d) is Saccheri’s exhausted wish, not a proof — the disk shows the acute hypothesis is contradiction-free as far as the dictionary reaches. Option (e) inverts the logic: the first four hold happily in the disk; it is the fifth that fails there. And the mirror half matters: Euclid’s own geometry is a world where the fifth HOLDS, so its negation is not provable either — neither it nor its negation follows from the rest.',
        },
        {
          q: 'Who first PUBLISHED a non-Euclidean geometry, and whose MODELS closed the two-thousand-year hunt?',
          options: [
            'Lobachevsky, in the Kazan Messenger of 1829; Beltrami (1868) and Klein (1871) built the models that closed it',
            'Saccheri, whose 1733 Euclides vindicatus proved the acute hypothesis; Gauss published the details in 1829',
            'Bolyai, whose 26-page Appendix appeared in 1829, two years before Lobachevsky’s paper',
            'Gauss, whose 1824 letter to Taurinus counts as the first publication; Poincaré closed the hunt in 1832',
            'Klein named and modelled the worlds in 1829, with Beltrami’s projective model following in 1871',
          ],
          answer: 0,
          explain: 'The timeline band fixes every date. Saccheri (1733) proved theorems INSIDE the acute hypothesis and died believing he had buried them — he proved no hypothesis and published no non-Euclidean geometry. Gauss reached the door privately (his letters to Taurinus in 1824 and Bessel in 1829 confess it) but never published: correspondence is not publication. Bolyai’s Appendix appeared in 1832, in his father’s Tentamen — three years AFTER Lobachevsky’s 1829 Kazan Messenger paper, which is why first publication belongs to Lobachevsky. Beltrami’s 1868 models and Klein’s 1871 projective versions closed the hunt by proving consistency relative to Euclid’s — Beltrami first, Klein three years later, neither in 1829. Poincaré’s role is real but later: 1882, the conformal disk popularised — and 1832 belongs to Bolyai, not Poincaré. The honest triple: Gauss, Bolyai and Lobachevsky walked independently; publication honours Lobachevsky; the models honour Beltrami and Klein.',
        },
        {
          q: 'Gauss’s law ties the hyperbolic defect to area. What does it say exactly, and what certified it in this lesson?',
          options: [
            'Every hyperbolic triangle carries the same defect, 28.0724869° — the witness triangle’s value is universal',
            'The defect equals the triangle’s perimeter, priced in the stretch units 2/(1−r²)',
            'In the unit-curvature plane the defect in radians IS the area: the witness triangle’s 0.4899573 rad of missing angle is exactly its ground — certified by our own Simpson integration, which returns 0.4899574 at n = 64 panels',
            'The defect grows with the square of the perimeter and always stays smaller than the area',
            'The law belongs to the sphere only — Girard’s excess — and in the disk the defect is a rounding error to be apologised for',
          ],
          answer: 2,
          explain: 'The law: defect (in radians) = area, on the unit-curvature hyperbolic plane — the angle sum dips below 180° by exactly the ground covered. The certification was numerical and ours: integrating the disk’s area element 4/(1−x²−y²)² over the exact witness triangle gives 0.4899638 (n = 16), 0.4899578 (n = 32) and 0.4899574 (n = 64), the error falling about sixteenfold per doubling and landing inside 1e-7 of the defect arctan(8/15) = 0.4899573. Option (a) freezes one triangle’s defect into a universal constant — defects run from nearly zero up to π (the ideal triangle), growing with size. Option (b) prices the wrong measure: the law binds defect to AREA, not perimeter — a long thin triangle and a compact one covering equal ground carry equal defects. Option (d) is a sphere-side growth habit misapplied, and nothing keeps the defect smaller than anything — the ideal triangle spends the whole π budget. Option (e) is the mirror-twin confusion: Girard prices the sphere (excess = area/R²) and Gauss prices the hyperbolic plane (defect = area); both are real, the disk’s is no rounding error, and small triangles merely hide it — Legendre’s theorem, the two-arc-second Hanover excesses.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Worlds, Machines, Census',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Use the disk machine $\\cosh d = 1 + \\tfrac{2\\rho^{2}}{1-\\rho^{2}}$ on the origin lane at $\\rho = 0.5$: compute $\\cosh d$ as an exact fraction, then give $d$ both as an $\\arccosh$ and via $2\\,\\mathrm{artanh}(0.5)$.',
            solution: [
              'Split the machine open at the witness: $\\rho = 0.5$ gives $\\rho^{2} = 0.25$, so $\\cosh d = 1 + \\tfrac{2 \\cdot 0.25}{0.75} = 1 + \\tfrac{0.5}{0.75} = \\tfrac{5}{3}$.',
              'Invert with the log form: $d = \\arccosh\\tfrac{5}{3} = \\ln\\left(\\tfrac{5}{3} + \\sqrt{\\tfrac{25}{9} - 1}\\right) = \\ln\\left(\\tfrac{5}{3} + \\tfrac{4}{3}\\right) = \\ln 3 = 1.0986123$.',
              'Check the artanh twin: $2\\,\\mathrm{artanh}(0.5) = \\ln\\tfrac{1 + 0.5}{1 - 0.5} = \\ln 3$ — the same 1.0986123 to all seven decimals.',
              'Hence $\\cosh d = \\tfrac{5}{3}$ and $d = \\arccosh(\\tfrac{5}{3}) = \\ln 3 = 1.0986123$ — the machine’s pinned witness, exactly as Figure B4 prices it.',
            ],
            answer: 'cosh d = 5/3; d = arccosh(5/3) = ln 3 = 1.0986123 — both machine forms agree.',
          },
          {
            q: 'The octant triangle wears three right angles. Give its angle sum, its spherical excess in radians, its area on the unit sphere, and its share of the sphere’s skin.',
            solution: [
              'Take the angles: three right angles give the sum $90^{\\circ} + 90^{\\circ} + 90^{\\circ} = 270^{\\circ}$.',
              'So the excess is $E = 270^{\\circ} - 180^{\\circ} = 90^{\\circ} = \\tfrac{\\pi}{2} \\approx 1.5707963$ rad.',
              'Area on the unit sphere: Girard’s machine $\\text{area} = E\\,R^{2}$ gives $\\tfrac{\\pi}{2} \\cdot 1 = \\tfrac{\\pi}{2} \\approx 1.5707963$.',
              'Share check: $\\tfrac{\\pi/2}{4\\pi} = \\tfrac{1}{8}$ — one eighth of the sphere, exactly the face census of Lesson 10.4 ✓.',
              'Hence sum 270°, excess π/2 ≈ 1.5707963 rad, area π/2 on R = 1, share exactly 1/8.',
            ],
            answer: 'sum 270°; E = 90° = π/2 ≈ 1.5707963 rad; area π/2 on R = 1; share 1/8 of the sphere.',
          },
          {
            q: 'A triangle in some geometry has angle sum 151.9275131°. Name the world, give the parallel count through a point off a line, and state the defect in radians.',
            solution: [
              'Read the census clue first: 151.9275131° sits below 180°, so the world is hyperbolic — the fingerprint pair is (angle sums below two right angles, infinitely many parallels).',
              'Parallel count: through a point P off a line ℓ pass INFINITELY many parallels — a fan of honest lines bounded by the two boundary parallels that creep toward ℓ’s ideal points.',
              'Defect: $180^{\\circ} - 151.9275131^{\\circ} = 28.0724869^{\\circ}$, which in radians is $0.4899573$.',
              'Hence hyperbolic; infinitely many parallels; and by Gauss’s law the defect 0.4899573 rad IS the triangle’s area in the unit-curvature plane.',
            ],
            answer: 'hyperbolic; infinitely many parallels through P; defect 28.0724869° = 0.4899573 rad = its area.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Price the origin lane at $\\rho = 0.25$ and at $\\rho = 0.75$: give $\\cosh d$ as an exact fraction and $d$ as a logarithm, then compare the leg $0.5 \\to 0.75$ with the whole walk from O to 0.25.',
            solution: [
              'At $\\rho = 0.25$: $\\cosh d = 1 + \\tfrac{2 \\cdot 0.0625}{0.9375} = \\tfrac{17}{15} = 1.1333333$, and $d = \\ln\\tfrac{1.25}{0.75} = \\ln\\tfrac{5}{3} = 0.5108256$.',
              'At $\\rho = 0.75$: $\\cosh d = 1 + \\tfrac{2 \\cdot 0.5625}{0.4375} = 1 + \\tfrac{18}{7} = \\tfrac{25}{7} = 3.5714286$, and $d = \\ln\\tfrac{1.75}{0.25} = \\ln 7 = 1.9459101$.',
              'Now the leg $0.5 \\to 0.75$: it costs $\\ln 7 - \\ln 3$, and the engine checks that difference against $\\ln\\tfrac{7}{3} = 0.8472979$ to machine precision.',
              'Compare: 0.8472979 against 0.5108256 — the single leg costs about 1.66 times the ENTIRE walk from the centre to 0.25, for the same Euclidean quarter-radius.',
              'Hence 0.25 prices 17/15 → 0.5108256 and 0.75 prices 25/7 → 1.9459101; the stretch is visible inside one radius.',
            ],
            answer: 'ρ = 0.25: cosh d = 17/15, d = ln(5/3) = 0.5108256; ρ = 0.75: cosh d = 25/7, d = ln 7 = 1.9459101; the leg 0.5 → 0.75 costs ln(7/3) = 0.8472979.',
          },
          {
            q: 'A spherical triangle has angles 90°, 80° and 70°. Give its angle sum, its spherical excess in radians, its area on the sphere of radius 5, and its share of the sky.',
            solution: [
              'Sum first: $90^{\\circ} + 80^{\\circ} + 70^{\\circ} = 240^{\\circ}$ — every corner above Euclid’s flat 180°.',
              'Excess: $E = 240^{\\circ} - 180^{\\circ} = 60^{\\circ} = \\tfrac{\\pi}{3} \\approx 1.0471976$ rad.',
              'Area on $R = 5$: $\\text{area} = E\\,R^{2} = \\tfrac{\\pi}{3} \\cdot 25 = \\tfrac{25\\pi}{3} \\approx 26.1799388$.',
              'Share of the sky: $\\tfrac{\\pi/3}{4\\pi} = \\tfrac{1}{12}$ — one twelfth of the 4π sphere ✓.',
              'Hence sum 240°, excess π/3 ≈ 1.0471976 rad, area 26.1799388 on R = 5, share exactly 1/12.',
            ],
            answer: 'sum 240°; E = 60° = π/3 ≈ 1.0471976 rad; area = 25π/3 ≈ 26.1799388 on R = 5; share 1/12.',
          },
          {
            q: 'The octant triangle is transplanted — the same three right angles — onto spheres of radius 2 and radius 3. Give each sphere’s octant area, verify the ratio census, and state what happens to the angle sum and the excess.',
            solution: [
              'Angles are intrinsic: the transplanted triangle still wears three right angles, so the sum stays 270° and the excess stays $E = \\tfrac{\\pi}{2}$ — on every sphere, whatever its radius.',
              'On $R = 2$: $\\text{area} = \\tfrac{\\pi}{2} \\cdot 2^{2} = 2\\pi \\approx 6.2831853$.',
              'On $R = 3$: $\\text{area} = \\tfrac{\\pi}{2} \\cdot 3^{2} = \\tfrac{9\\pi}{2} \\approx 14.1371669$.',
              'Ratio census: $\\tfrac{\\pi}{2} : 2\\pi : \\tfrac{9\\pi}{2} = 1 : 4 : 9$ — the square law of Lesson 10.4 wearing a triangle.',
              'Hence 2π ≈ 6.2831853 on R = 2 and 9π/2 ≈ 14.1371669 on R = 3; the angle sum and the excess never move — only the ground grows.',
            ],
            answer: 'R = 2: area 2π ≈ 6.2831853; R = 3: area 9π/2 ≈ 14.1371669; ratios 1 : 4 : 9; sum 270° and E = π/2 unchanged.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'In the Poincaré disk, the geodesics through $P = (0, 0.55)$ are the arcs of $x^{2} + y^{2} + Dx - E_{0}y + 1 = 0$. Show that $E_{0} = 2.3681818$, verify $P$ lies on the $D = 0$ arc, and give the two boundary parallels with their centres, radii and ideal landings.',
            solution: [
              'Fit the family constant: every arc through P must satisfy $0.55^{2} - E_{0} \\cdot 0.55 + 1 = 0$, so $E_{0} = \\tfrac{1.3025}{0.55} = 2.3681818$ — one constant shared by the whole fan.',
              'Verify $P$ on the $D = 0$ member: $0 + 0.3025 + 0 - 2.3681818 \\cdot 0.55 + 1 = 0.3025 - 1.3025 + 1 = 0$ ✓.',
              'The boundary parallels are the two family members that also pass through ℓ’s ideal points $(\\pm 1, 0)$: fitting that condition forces $D = \\pm 2$.',
              'Their geometry: centre $(\\mp 1, 1.1840909)$ and radius $1.1840909$, with centre distance² $= 1 + r^{2}$ — the orthogonal fingerprint the engine certifies.',
              'Hence the family constant is 2.3681818; the D = 0 arc is verified through P; the boundary parallels are D = ±2, centred $(\\mp 1, 1.1840909)$ with radius 1.1840909, landing at the ideal points $(\\mp 1, 0)$ — and the infinitely many parallels of the fan run between them.',
            ],
            answer: 'E0 = 2.3681818; P verified on the D = 0 arc; boundary parallels D = ±2: centres (∓1, 1.1840909), radius 1.1840909, ideal landings (∓1, 0).',
          },
          {
            q: 'The spherical wedge triangle has angles 90°, 90° and 30°; a hyperbolic triangle has angle sum 150°. Price both differences from 180° in radians, give each world’s area at unit scale, and name the mirror symmetry.',
            solution: [
              'Spherical side first: sum $90^{\\circ} + 90^{\\circ} + 30^{\\circ} = 210^{\\circ}$, so the excess is $E = 30^{\\circ} = \\tfrac{\\pi}{6} \\approx 0.5235988$ rad.',
              'Its area on the unit sphere: $\\tfrac{\\pi}{6} \\approx 0.5235988$, which is $\\tfrac{\\pi/6}{4\\pi} = \\tfrac{1}{24}$ of the sky.',
              'Hyperbolic side: the sum 150° sits below the flat line, so the defect is $180^{\\circ} - 150^{\\circ} = 30^{\\circ} = \\tfrac{\\pi}{6} \\approx 0.5235988$ rad.',
              'By Gauss’s law that defect IS the area: $0.5235988$ in the unit-curvature plane — no radius, no square, the radian count is the ground.',
              'Hence both worlds price the SAME magnitude, π/6 ≈ 0.5235988 rad, on opposite sides of the flat 180° line — the mirror twin: |sum − 180°| measures ground in both, and only the SIGN names the door.',
            ],
            answer: 'both |sum − 180°| = 30° = π/6 ≈ 0.5235988 rad; spherical area π/6 on R = 1 (1/24 of the sky); hyperbolic area 0.5235988 (defect = area).',
          },
          {
            q: 'Evaluate the disk’s stretch factor $\\tfrac{2}{1-r^{2}}$ at $r = 0$, $0.5$ and $0.9$, give the ratio of the last to the first, and price a Euclidean step of 0.05 starting at the centre versus starting at $r = 0.9$.',
            solution: [
              'At the centre: $\\tfrac{2}{1 - 0} = 2.0000000$.',
              'At $r = 0.5$: $\\tfrac{2}{1 - 0.25} = \\tfrac{2}{0.75} = \\tfrac{8}{3} = 2.6666667$.',
              'At $r = 0.9$: $\\tfrac{2}{1 - 0.81} = \\tfrac{2}{0.19} = \\tfrac{200}{19} = 10.5263158$.',
              'Ratio of the last to the first: $\\tfrac{10.5263158}{2.0000000} = 5.2631579$ — the same inch of ground costs five times more near the rim.',
              'The 0.05 step: starting at the centre it costs $\\ln\\tfrac{1.05}{0.95} = 0.1000835$; starting at $r = 0.9$ it costs $\\ln\\tfrac{0.95}{0.90} = 0.7191227$ — about 7.19 times the price for the same Euclidean inch.',
              'Hence stretch 2.0000000, 2.6666667, 10.5263158 (last over first = 5.2631579); the 0.05 step prices 0.1000835 at O but 0.7191227 at r = 0.9 — the middle lies, the edge stretches.',
            ],
            answer: 'stretch 2.0000000, 2.6666667, 10.5263158 (ratio 5.2631579); a 0.05 step costs 0.1000835 at O vs 0.7191227 at r = 0.9.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Use the full machine $\\cosh d = 1 + \\tfrac{2\\lvert z-w\\rvert^{2}}{(1-\\lvert z\\rvert^{2})(1-\\lvert w\\rvert^{2})}$ on the pair $B = (0.5, 0)$, $C = (0, 0.5)$, and on the chord pair from $(0.5, 0)$ to $(-0.5, 0)$. Give $\\cosh d$ and $d$ for both, and verify the chord price against additivity.',
            solution: [
              'Pair B, C: $\\lvert z-w\\rvert^{2} = 0.25 + 0.25 = 0.5$, and each endpoint carries $(1 - r^{2}) = 0.75$, so $\\cosh d = 1 + \\tfrac{2 \\cdot 0.5}{0.75 \\cdot 0.75} = 1 + \\tfrac{1}{0.5625} = \\tfrac{25}{9} = 2.7777778$.',
              'Invert: $d = \\arccosh\\tfrac{25}{9} = \\ln\\tfrac{25 + 4\\sqrt{34}}{9} = 1.6806998$ — the witness triangle’s third side.',
              'Chord pair: $\\lvert z-w\\rvert^{2} = 1$ over the same $0.75 \\cdot 0.75$, so $\\cosh d = 1 + \\tfrac{2}{0.5625} = \\tfrac{41}{9} = 4.5555556$.',
              'Invert by hand: $\\left(\\tfrac{41}{9}\\right)^{2} - 1 = \\tfrac{1600}{81}$, whose square root is exactly $\\tfrac{40}{9}$, so $d = \\ln\\tfrac{41 + 40}{9} = \\ln 9 = 2.1972246$.',
              'Additivity check: the chord walk is two centre legs — $\\ln 3 + \\ln 3 = 2.1972246$ ✓ — the machine is a genuine distance, not a formula.',
              'Hence BC prices cosh d = 25/9 = 2.7777778 → 1.6806998, and the chord prices 41/9 = 4.5555556 → ln 9 = 2.1972246, confirmed additively.',
            ],
            answer: 'BC: cosh d = 25/9 = 2.7777778 → arccosh(25/9) = 1.6806998; chord: cosh d = 41/9 = 4.5555556 → d = ln 9 = 2.1972246 = ln 3 + ln 3 ✓.',
          },
          {
            q: 'Complete the witness triangle $O = (0,0)$, $B = (0.5, 0)$, $C = (0, 0.5)$: from $\\cosh OB = \\cosh OC = \\tfrac{5}{3}$ and $\\cosh BC = \\tfrac{25}{9}$, run the hyperbolic law of cosines for the base angle, assemble the angle sum, and certify the defect-as-area law on this exact triangle.',
            solution: [
              'Assemble the pieces: $\\cosh a = \\cosh BC = \\tfrac{25}{9}$ and $\\cosh c = \\cosh OC = \\tfrac{5}{3}$ (with $\\cosh b = \\tfrac{5}{3}$ by symmetry).',
              'Sines from cosines: $\\sinh a = \\sqrt{\\tfrac{625}{81} - 1} = \\tfrac{4\\sqrt{34}}{9}$ and $\\sinh c = \\sqrt{\\tfrac{25}{9} - 1} = \\tfrac{4}{3}$.',
              'Hyperbolic law of cosines for the base angle: $\\cos B = \\tfrac{\\cosh a\\,\\cosh c - \\cosh b}{\\sinh a\\,\\sinh c} = \\tfrac{(25/9)(5/3) - 5/3}{(4\\sqrt{34}/9)(4/3)} = \\tfrac{80/27}{16\\sqrt{34}/27} = \\tfrac{5}{\\sqrt{34}} = 0.8574929$.',
              'And $\\sin B = \\tfrac{3}{\\sqrt{34}}$, so $\\tan B = \\tfrac{3}{5}$ exactly: $B = \\arctan\\tfrac{3}{5} = 30.9637565^{\\circ}$ — with $C$ matching by symmetry.',
              'Sum: $90^{\\circ} + 2 \\times 30.9637565^{\\circ} = 151.9275131^{\\circ}$; defect $28.0724869^{\\circ} = \\arctan\\tfrac{8}{15} = 0.4899573$ rad.',
              'Certify the law: Simpson integration of the area element $\\tfrac{4}{(1 - x^{2} - y^{2})^{2}}$ over this exact triangle returns 0.4899638 at n = 16, 0.4899578 at n = 32 and 0.4899574 at n = 64 — closing on 0.4899573. The defect IS the area.',
              'Hence base angles 30.9637565° each, sum 151.9275131°, defect 0.4899573 rad = area, certified to 1e-7 by our own integration.',
            ],
            answer: 'cos B = 5/√34 = 0.8574929, so B = C = arctan(3/5) = 30.9637565°; sum 151.9275131°; defect 28.0724869° = 0.4899573 rad = area (Simpson n = 64: 0.4899574).',
            figures: [
              {
                caption: 'Solved on the figure: the witness triangle O, (0.5, 0), (0, 0.5) in the unit disk, drawn true to scale at 155 px per unit; the third side is the exact orthogonal arc of x² + y² − 2.5x − 2.5y + 1 = 0; the price column lists OB = OC = ln 3 = 1.0986123, BC = arccosh(25/9) = 1.6806998, base angles 30.9637565° each, sum 151.9275131° and defect 0.4899573 rad = area.',
                svg: geo113S1(),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'The two straight laws price angle sum against area: sum $= 180^{\\circ} \\pm \\text{area} \\cdot \\tfrac{180}{\\pi}$. Compute both sums at area $0.25$ rad, state the slope, and read the three pinned witnesses of the chart (octant, witness triangle, ideal triangle).',
            solution: [
              'The slope first: $\\tfrac{180}{\\pi} = 57.2957795$ degrees per radian of area — the exchange rate between ground and angle on both doors.',
              'Spherical at $0.25$ rad: $180^{\\circ} + 0.25 \\times 57.2957795^{\\circ} = 180^{\\circ} + 14.3239449^{\\circ} = 194.3239449^{\\circ}$.',
              'Hyperbolic at the same ground: $180^{\\circ} - 14.3239449^{\\circ} = 165.6760551^{\\circ}$ — the same distance from the flat line, opposite side.',
              'Witness 1 (spherical): the octant, area $\\tfrac{\\pi}{2}$ rad, sum $180^{\\circ} + 90^{\\circ} = 270^{\\circ}$ — the chart’s amber dot sits exactly on the rising line.',
              'Witness 2 (hyperbolic): the witness triangle, area $0.4899573$ rad, sum $180^{\\circ} - 28.0724869^{\\circ} = 151.9275131^{\\circ}$ — on the falling line.',
              'Witness 3 (limit): the ideal triangle, area $\\pi$, sum $180^{\\circ} - 180^{\\circ} = 0^{\\circ}$ — the whole angle budget spent on ground.',
              'Hence 194.3239449° and 165.6760551° at 0.25 rad, slope 57.2957795°/rad, and all three witnesses sit on their lines — one chart, two signs.',
            ],
            answer: 'slope 57.2957795°/rad; at 0.25 rad: 194.3239449° (spherical) and 165.6760551° (hyperbolic); the witnesses π/2 → 270°, 0.4899573 → 151.9275131° and π → 0° all lie on the lines.',
            figures: [
              {
                caption: 'Solved on the figure: the angle-sum chart with both laws drawn true to scale — Euclid flat at 180°, the spherical law rising at 57.2957795° per radian of area, the hyperbolic law falling at the same slope; the pinned witnesses sit exactly on their lines: octant π/2 → 270°, witness triangle 0.4899573 → 151.9275131°, ideal π → 0°.',
                svg: geo113S3(),
              },
            ],
          },
          {
            q: 'Gauss’s Hanover triangle: a survey triangle of area 393 km² on the Earth ($R = 6371$ km). Compute its spherical excess in arc-seconds, the ground one arc-second buys, and explain why the survey could not decide the fifth postulate.',
            solution: [
              'The excess machine in arc-seconds: $E = \\tfrac{\\text{area}}{R^{2}}$ radians, and one radian carries $\\tfrac{648000}{\\pi} \\approx 206264.80625$ arc-seconds.',
              'Feed the triangle: $E = \\tfrac{393}{6371^{2}} \\times 206264.80625 = \\tfrac{393}{40589641} \\times 206264.80625 = 1.9971122$ arc-seconds — about TWO, not one.',
              'The ground one arc-second buys: $R^{2} \\cdot \\tfrac{\\pi}{648000} = 196.7841327$ km² — and 393 km² holds just under two of them (393 ÷ 196.7841327 ≈ 1.997).',
              'Why the survey could not decide: about two arc-seconds sits orders of magnitude below the instrument precision of the 1820s — the excess is real, but no theodolite of the day could see it.',
              'Hence excess ≈ 1.9971122 arc-seconds (about two); one arc-second ↔ 196.7841327 km²; the Hanover survey was magnificent and decided nothing — the door was opened by models, not instruments.',
            ],
            answer: 'excess = 393/6371² × 206264.80625 ≈ 1.9971122 arc-seconds (about two); one arc-second ↔ 196.7841327 km² — far below instrument sensitivity, so the test could not decide the postulate.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'For the 90-80-70 spherical triangle, run the spherical law of cosines to find all three sides, then run the round trip back to the angles. Price the excess and the area on $R = 5$, and verify the share of the sky.',
            solution: [
              'Law of cosines (angles to sides): $\\cos a = \\tfrac{\\cos A + \\cos B\\,\\cos C}{\\sin B\\,\\sin C}$, with its cyclic twins for $b$ and $c$.',
              'Feed $A = 90^{\\circ}$, $B = 80^{\\circ}$, $C = 70^{\\circ}$: $\\cos a = \\tfrac{\\cos 80^{\\circ}\\,\\cos 70^{\\circ}}{\\sin 80^{\\circ}\\,\\sin 70^{\\circ}} = \\tfrac{0.05939}{0.92542} = 0.06418$, so $a = 86.3203556^{\\circ}$.',
              'Now $b$: $\\cos b = \\tfrac{\\cos B + \\cos C\\,\\cos A}{\\sin C\\,\\sin A} = \\tfrac{\\cos 80^{\\circ}}{\\sin 70^{\\circ}} = 0.18479$, so $b = 79.3509633^{\\circ}$.',
              'And $c$: $\\cos c = \\tfrac{\\cos C + \\cos A\\,\\cos B}{\\sin A\\,\\sin B} = \\tfrac{\\cos 70^{\\circ}}{\\sin 80^{\\circ}} = 0.34730$, so $c = 69.6779630^{\\circ}$.',
              'Round trip (sides back to angles) returns 90°, 80°, 70° to $10^{-9}$ — the engine’s certification that the two laws are consistent inverses.',
              'Census: $E = 240^{\\circ} - 180^{\\circ} = 60^{\\circ} = \\tfrac{\\pi}{3} \\approx 1.0471976$ rad; area on $R = 5$: $\\tfrac{\\pi}{3} \\cdot 25 = 26.1799388$; share $\\tfrac{\\pi/3}{4\\pi} = \\tfrac{1}{12}$ ✓.',
              'Hence sides 86.3203556°, 79.3509633°, 69.6779630° (round trip verified), excess π/3, area 26.1799388 on R = 5 — one twelfth of the sky.',
            ],
            answer: 'a = 86.3203556°, b = 79.3509633°, c = 69.6779630°; the round trip returns 90°/80°/70° to 1e-9; E = π/3 ≈ 1.0471976 rad; area 26.1799388 on R = 5; share 1/12.',
            figures: [
              {
                caption: 'Solved on the figure: the 90-80-70 triangle on the orthographic globe, true to scale, bounded by two meridian arcs from the pole A and the great-circle side BC; the price column lists the law-of-cosines sides 86.3203556°, 79.3509633° and 69.6779630°, the excess 60° = π/3 = 1.0471976 rad and the area 26.1799388 on R = 5 (share 1/12).',
                svg: geo113S2(),
              },
            ],
          },
          {
            q: 'Certify the defect-as-area law on the witness triangle by nested Simpson integration of the area element $\\tfrac{4}{(1-x^{2}-y^{2})^{2}}$ over the exact geodesic region: give the estimates at $n = 16$, 32 and 64 panels, the errors against the defect $\\arctan\\tfrac{8}{15}$, the convergence law, and what is certified versus what stays flagged to calculus.',
            solution: [
              'The region: under the third side — the arc of $x^{2} + y^{2} - 2.5x - 2.5y + 1 = 0$ between B and C — with the disk’s area element $\\tfrac{4}{(1 - x^{2} - y^{2})^{2}}$ (the stretch factor, squared).',
              'Panels $n = 16$: area $= 0.4899638$, error $6.5 \\times 10^{-6}$ against the defect $0.4899573$.',
              'Panels $n = 32$: $0.4899578$, error $4.2 \\times 10^{-7}$; panels $n = 64$: $0.4899574$, error $2.7 \\times 10^{-8}$.',
              'Convergence law: each doubling of panels divides the error by about sixteen (6.5e-6 → 4.2e-7 → 2.7e-8) — Simpson’s order-4 signature.',
              'At $n = 64$ the estimate sits inside $10^{-7}$ of the defect: DEFECT IS AREA, certified numerically at the witness.',
              'The census closes exactly, too: $\\arctan\\tfrac{8}{15} + 2\\arctan\\tfrac{3}{5} + \\tfrac{\\pi}{2} = \\pi$ — angle budget, defect and area agree to machine precision.',
              'Certified here: the numerical truth of the law at the witness, by our own integration. Flagged honestly: the EXACT theorem — Gauss–Bonnet — belongs to the calculus arc, named but never claimed.',
              'Hence 0.4899638, 0.4899578, 0.4899574 with the error falling sixteenfold per doubling, landing within 1e-7 of 0.4899573 — the law holds at the witness.',
            ],
            answer: 'n = 16: 0.4899638 (err 6.5e-6); n = 32: 0.4899578 (err 4.2e-7); n = 64: 0.4899574 (err 2.7e-8); error ÷16 per doubling; within 1e-7 of the defect 0.4899573 — defect = area certified at the witness; the exact Gauss–Bonnet proof flagged to calculus.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The Poincaré disk distance machine',
      latex: '\\cosh d = 1 + \\tfrac{2\\,\\lvert z-w\\rvert^{2}}{(1-\\lvert z\\rvert^{2})(1-\\lvert w\\rvert^{2})}',
      note: 'Equation (11.5): the Euclidean separation |z−w| priced through the stretch factors (1−|z|²), (1−|w|²) of both endpoints; witnesses (O, 0.5) → ln 3 = 1.0986123, (O, 0.9) → ln 19 = 2.9444390, (0.5, 0)–(0, 0.5) → arccosh(25/9) = 1.6806998, (±0.5, 0) → ln 9 = 2.1972246',
    },
    {
      kind: 'formula',
      name: 'The origin lane (the machine at the centre)',
      latex: 'd(O, \\rho) = \\ln\\tfrac{1+\\rho}{1-\\rho} = 2\\,\\mathrm{artanh}\\,\\rho',
      note: 'quarter stations price 0.5108256 (ρ = 0.25), 1.0986123 (0.5), 1.9459101 (0.75), 2.9444390 (0.9); additivity ln 3 + ln(19/3) = ln 19 checked to machine precision; the leg 0.5 → 0.9 costs ln(19/3) = 1.8458267',
    },
    {
      kind: 'formula',
      name: 'The defect = area law (Gauss)',
      latex: '\\text{defect} = \\pi - (A + B + C) = \\text{area}',
      note: 'unit-curvature plane, radians on both sides; witness triangle: defect arctan(8/15) = 0.4899573 = area, Simpson-certified (0.4899574 at n = 64, error 2.7e-8); the ideal triangle spends the whole budget: defect π = 3.1415927, area π',
    },
    {
      kind: 'formula',
      name: 'Girard’s excess machine',
      latex: 'E = A + B + C - \\pi = \\tfrac{\\text{area}}{R^{2}}, \\qquad \\text{area} = E\\,R^{2}',
      note: 'Equation (11.6), radius-free; octant witness: E = π/2 = 1.5707963, area π/2 on R = 1, 2π = 6.2831853 on R = 2, 9π/2 = 14.1371669 on R = 3 — ratios 1 : 4 : 9; E is the triangle’s solid angle at the centre in sr (Lesson 10.5’s ω = A/r²)',
    },
    {
      kind: 'formula',
      name: 'The two straight laws (angle sum against area)',
      latex: '\\text{sum} = 180^{\\circ} \\pm \\text{area} \\cdot \\tfrac{180}{\\pi}',
      note: 'slope 180/π = 57.2957795° per radian; at 0.25 rad: 194.3239449° spherical, 165.6760551° hyperbolic; the SIGN of sum − 180° names the world and the slope prices its ground',
    },
    {
      kind: 'formula',
      name: 'The disk’s stretch factor',
      latex: '\\text{stretch}(r) = \\tfrac{2}{1 - r^{2}}',
      note: '2.0000000 at the centre, 2.6666667 at r = 0.5, 10.5263158 at r = 0.9 (5.2631579× the centre); a 0.05 Euclidean step costs 0.1000835 at O but 0.7191227 at r = 0.9 — the boundary is infinitely far',
    },
    {
      kind: 'terms',
      items: [
        { term: 'hyperbolic geometry', def: 'The world built from Euclid’s first four postulates plus ‘through a point off a line pass INFINITELY many parallels’. Triangle angle sums fall below 180°, the shortfall (the defect) grows with area and — in the unit-curvature plane — IS the area. The Poincaré disk is its working model: distances priced by Equation (11.5), witnesses ln 3 = 1.0986123 and ln 19 = 2.9444390 pinned.' },
        { term: 'elliptic geometry', def: 'The world with NO parallels: lines are great circles and every pair meets. Angle sums climb above 180°, the overshoot being the spherical excess E = A + B + C − π, which prices the ground by area = E·R² (Girard). The sphere carries it natively (antipodes glued for the strict plane); the octant triangle with three right angles is the clean witness.' },
        { term: 'Poincaré disk', def: 'The conformal model of the hyperbolic plane inside the unit circle: points are interior points; lines are diameters and arcs meeting the boundary at right angles; angles are the ordinary drawn ones; each point at radius r carries the stretch 2/(1 − r²), so the boundary circle sits at infinite distance and is not part of the world. Sketched by Riemann (1854), built by Beltrami (1868), popularised by Poincaré (1882).' },
        { term: 'geodesic', def: 'A ‘straight line’ of a curved world — the locally shortest, honestly ruled path. In the disk: diameters and boundary-orthogonal arcs, and nothing else. On the sphere: the great circles of Lesson 10.3, the sections by planes through the centre. Conformality is why the disk’s drawn angles can be read with a protractor.' },
        { term: 'ideal point and boundary parallel', def: 'An ideal point is a point of the disk’s boundary circle — infinitely far from every interior point, the horizon of the world rather than a place in it. A boundary parallel is the limiting line through P that reaches toward one ideal point of ℓ without ever meeting it; the two boundary parallels bound the fan of infinitely many honest parallels between them.' },
        { term: 'angle defect', def: 'The hyperbolic shortfall 180° − (A + B + C), quoted in degrees or radians. Gauss’s law: in the unit-curvature plane the defect in radians IS the triangle’s area — the witness triangle’s 28.0724869° = 0.4899573 rad is exactly its ground. Defects grow with size without bound; the ideal triangle’s defect is π, the largest any triangle can carry.' },
        { term: 'spherical excess', def: 'The elliptic overshoot (A + B + C) − 180°, the defect’s mirror twin across the flat line. Girard’s machine makes it work twice: excess = area/R² (so it is radius-free) and excess = the triangle’s solid angle at the sphere’s centre in steradians. The octant’s E = π/2 is one eighth of the 4π sky.' },
        { term: 'model (relative consistency)', def: 'A complete translation dictionary from one geometry’s vocabulary to another’s objects — points to disk points, lines to orthogonal arcs. A model proves RELATIVE consistency: if Euclidean geometry is contradiction-free, so is the world it translates, since a contradiction in the disk would be a contradiction about circles and numbers. That is what closed the 1733–1868 hunt: the fifth postulate is independent of the first four — neither it nor its negation is provable.' },
      ],
    },
    {
      kind: 'para',
      text: 'The chapter’s map, drawn one last time. Lesson 11.1 priced the fifth postulate’s equivalents and found one hub of proofs; Lesson 11.2 handed geometry its modern rulebook — Hilbert’s axioms, primitives defined by their work, consistency and independence made precise; and this lesson walked through the door the rulebook was built to open: the hyperbolic world with its fan of parallels and its defect-as-area ground pricing, the elliptic world with its always-meeting great circles and its Girard excess, and the models that closed the two-thousand-year hunt by proving the fifth postulate independent — as consistent as Euclid, if Euclid is. Proved and pinned here: the disk distance machine with its four witnesses, the witness triangle’s full census, the octant’s excess and the 1 : 4 : 9 scaling. Flagged onward honestly: the hyperbolic law of cosines in full generality, the area element and Gauss–Bonnet — the calculus arc’s chapters to come. The postulates were a choice; the door stands open; and the geometry you build next — whichever door you choose — now knows why it can.',
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

export const chapter11: Chapter = {
  number: 11,
  slug: 'proof-and-the-postulates',
  title: 'Proof, the Postulates and the Non-Euclidean Door',
    summary:
      'The chapter the shelf owes its most curious readers: equivalents of the parallel postulate (Playfair\u2019s form, the angle-sum statement), Hilbert\u2019s repair of Euclid\u2019s gaps, the discovery that the fifth postulate cannot be proved — and that denying it builds honest geometries (spherical/elliptic and hyperbolic, with Gauss, Lobachevsky and B\u00f3lyai named). History verified, not folklore; the door to differential geometry named.',
  status: 'complete',
  lessons: [lessonGeo111, lessonGeo112, lessonGeo113],
  plannedLessons: [],
}
