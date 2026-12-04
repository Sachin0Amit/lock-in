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
  parts.push('<text x="200.0" y="216.0" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="10.5" fill="#c2410c" text-anchor="middle" font-weight="600" stroke="#ffffff" stroke-width="3.5" paint-order="stroke">AC ≅ A′C′ (same axiom, other side)</text>')
  // included angles at A and A′
  parts.push(geo112Arc(A[0], A[1], 34, -Math.PI / 2, 0, c112.red, 2.4))
  parts.push(geo112Arc(A2[0], A2[1], 34, (-115 * Math.PI) / 180, (-25 * Math.PI) / 180, c112.red, 2.4))
  parts.push('<text x="140.0" y="256.0" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="10.5" fill="#b91c1c" text-anchor="middle" font-weight="600" stroke="#ffffff" stroke-width="3.5" paint-order="stroke">∠A ≅ ∠A′ (IV.4 lays it off,</text>')
  parts.push('<text x="140.0" y="271.0" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="10.5" fill="#b91c1c" text-anchor="middle" font-weight="600" stroke="#ffffff" stroke-width="3.5" paint-order="stroke">IV.6 reads the consequences)</text>')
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
