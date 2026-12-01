import type { Lesson } from '../../../src/data/library/types'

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
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${f112}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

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
  parts.push(geo112Txt(160, 262, 'a line entering a triangle leaves a side; never stated', 10, c112.ink, 'middle'))
  parts.push(geo112Rect(40, 280, 240, 40, c112.panel2, 0.95, c112.red, 2))
  parts.push(geo112Txt(160, 296, 'SILENT MOVE — superposition:', 10.5, c112.red, 'middle', '700'))
  parts.push(geo112Txt(160, 310, 'slide a figure, coincide it (common notion 4); never licensed', 10, c112.ink, 'middle'))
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
  parts.push(geo112Txt(480, 258, 'census: 7 + 5 + 1 + 6 + 1 = 20 numbered axioms', 11.5, c112.amber, 'middle', '700'))
  parts.push(geo112Txt(480, 276, '+ the completeness remark (added via the French translation)', 10, c112.ink, 'middle'))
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
  parts.push(geo112Txt(56, 132, 'plane α', 11, c112.faint, 'start'))
  const ax = 80, ay = 246, bx = 310, by = 148
  const px = (ax + bx) / 2, py = (ay + by) / 2 // exact midpoint (195, 197)
  parts.push(geo112Line(ax, ay, bx, by, c112.mid, 3))
  parts.push(geo112Dot(ax, ay, c112.ink, 4.5), geo112Dot(px, py, c112.orange, 4.5), geo112Dot(bx, by, c112.ink, 4.5))
  parts.push(geo112Txt(ax - 6, ay + 18, 'A', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(px + 2, py - 12, 'P', 12, c112.orange, 'start', '700'))
  parts.push(geo112Txt(bx + 8, by - 6, 'B', 12, c112.ink, 'middle', '700'))
  parts.push(geo112Txt(330, 118, 'line a', 11.5, c112.mid, 'end', '700'))
  parts.push(geo112Txt(190, 292, 'P lies BETWEEN A and B (order axiom II.3: exactly one does)', 10.5, c112.orange))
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
  parts.push(geo112Txt(470, 306, '(same drawn lengths: both offsets are (130, −60))', 10, c112.teal))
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
    ['I · incidence (connection)', 7, c112.teal, 'who lies on what'],
    ['II · order (betweenness)', 5, c112.green, 'order on the line'],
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
  parts.push(geo112Txt(320, 406, 'Euclid stepped across triangle interiors a hundred times; Pasch (1882) named the rule; Hilbert postulated it as II.5', 11.5, c112.ink))
  return geo112Svg(640, 426, title, desc, parts)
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
  parts.push(geo112Txt(196, 122, 'the silent slide (common notion 4)', 10.5, c112.red, 'start'))
  parts.push(geo112Txt(196, 136, '— used by I.4, licensed by nothing', 10.5, c112.red, 'start'))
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
  parts.push(geo112Txt(200, 216, 'AC ≅ A′C′ (same axiom, other side)', 10.5, c112.orange, 'middle'))
  // included angles at A and A′
  parts.push(geo112Arc(A[0], A[1], 34, -Math.PI / 2, 0, c112.red, 2.4))
  parts.push(geo112Arc(A2[0], A2[1], 34, (-115 * Math.PI) / 180, (-25 * Math.PI) / 180, c112.red, 2.4))
  parts.push(geo112Txt(140, 262, '∠A ≅ ∠A′ (IV.4 lays it off, IV.6 reads the consequences)', 10.5, c112.red, 'middle'))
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
  parts.push(geo112Txt(296, 128, 'the parallel — never meets a', 10.5, c112.amber, 'end', '700'))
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
  parts.push(geo112Txt(320, 358, 'Euclid’s own fifth postulate is the only one-member group — a fact exams quiz and 11.3 exploits', 11.5, c112.ink))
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
  parts.push(geo112Txt(x0 + 8 * k, y0 + 64, '8·s = 8 > 7.3 — past', 11, c112.green, 'middle', '700'))
  // witnesses table
  parts.push(geo112Line(50, 300, 590, 300, c112.sep, 1.6))
  parts.push(geo112Txt(320, 322, 'minimal n with n·s > B:  s = 1, B = 7.3 → n = 8   ·   s = 0.5, B = 7.3 → n = 15 (7.5 > 7.3)   ·   s = 2, B = 7.3 → n = 4 (8 > 7.3)', 11.5, c112.amber, 'middle', '700'))
  parts.push(geo112Txt(320, 340, 'no bound is safe, no step size too small — that is the whole of axiom V in the 1902 edition', 11.5, c112.ink))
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
    ['arithmetic model Ω (Hilbert’s §9)', [['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✗', c112.red]]],
    ['the real plane ℝ² (full rulebook)', [['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✓', c112.green], ['✓', c112.green]]],
    ['deny-the-fifth geometry (11.3)', [['✓', c112.green], ['✓', c112.green], ['✗', c112.red], ['✓', c112.green], ['✓', c112.green], ['·', c112.teal]]],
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
  parts.push(geo112Txt(320, 358, 'independence: ONE model satisfying all BUT one (Ω misses π, so completeness is not provable; 11.3 tours deny-the-fifth)', 11, c112.ink))
  parts.push(geo112Txt(320, 376, 'stated here, toured in 11.3 — the door is one axiom away', 10.5, c112.teal))
  return geo112Svg(640, 396, title, desc, parts)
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
      text: 'None of that made the Elements wrong, and none of it is a fair charge against Euclid the geometer: he was proving theorems, not auditing his own logic. But it does mean the Elements is not a complete rulebook. A rulebook must list every move the game allows, and the Elements uses at least three kinds of move it never legislates: the definitions that define nothing, the betweenness relations the diagrams supply for free, and the superposition arguments that treat motion as innocent. In 1899, David Hilbert — whose work on the axioms of geometry MacTutor ranks as the greatest influence in the area after Euclid himself — published the Grundlagen der Geometrie (The Foundations of Geometry) and closed the gap: a list of axioms in five groups, enough in principle to justify every one of those silent moves without looking at a single picture.',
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
          explanation: 'Modern editions split the old I.3 into two incidence axioms (8 total) and delete the old II.4 — E. H. Moore proved in 1902 that the four-point arrangement follows from II.1–II.3 with II.5 — promoting Pasch from II.5 to II.4 (4 total). The incidence gain cancels the order loss: 7 + 5 = 12 = 8 + 4, and with the completeness axiom the modern census is 8 + 4 + 6 + 1 + 2 = 21.',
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

    /* -------------------------------------------------------------- */
    /* 5. what the rulebook buys                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'What the rulebook buys: consistency, independence, the end of self-evidence' },
    {
      kind: 'para',
      text: 'A complete rulebook is not just tidy; it changes what geometry can promise. The first promise is consistency — the guarantee that the axioms cannot contradict one another. Hilbert’s own Chapter 2 (§9 of the 1902 translation, Compatibility of the Axioms) demonstrates it by building a geometry in which all five groups are fulfilled at once: the arithmetic model. Take the domain Ω of numbers arising from the number 1 by applying, finitely many times, the four arithmetical operations — addition, subtraction, multiplication, division — and the irrational operation √ω, where ω is itself already built. Call a pair (x, y) of Ω-numbers a point and a ratio u : v : w of Ω-numbers (with u, v not both zero) a line; say the point lies on the line exactly when ux + vy + w = 0. Coordinates built from arithmetic: the rulebook’s geometry is satisfied by plain calculation, and no contradiction can live in a system that holds in at least one world.',
    },
    {
      kind: 'equation',
      latex: '\\Omega = \\{\\, x : x \\text{ arises from } 1 \\text{ by } +,\\, -,\\, \\times,\\, \\div,\\, \\sqrt{\\cdot} \\text{ finitely often} \\,\\\\}, \\quad \\text{points } (x, y) \\in \\Omega^{2} \\tag{11.4}',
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

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
