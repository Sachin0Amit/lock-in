/* part-mech503 — seat 5.3 'Moments of Inertia and the Parallel-Axis Theorem'
 * (ENG RUN 9, orchestrator-written per the pointer's launch law after the wave
 * seat died empty — the mech402/404 detector pattern). Every number rides the
 * 167 GREEN pins of scripts/pin_check_mech5.py; 6-dp strings copied verbatim.
 * Staged saves: helpers + figures + opening first, then sec1-sec7 prose, then
 * terms + formula + quiz + exercises + the lesson export. */
import type { Lesson, Block } from '../../../src/data/library/types'

/* DLD slate palette — the ONLY hexes allowed in this file */
const c53 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f53 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ---------- the 53-stem SVG helper family (no 5A/5B collisions) ---------- */
const mech5CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech5CTxt = (x: number, y: number, s: string, size = 13, color = c53.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f53}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech5CLine = (x1: number, y1: number, x2: number, y2: number, color = c53.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5CRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech5CCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech5CPoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech5CDot = (x: number, y: number, color = c53.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech5CArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c53.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech5CArrow = (x1: number, y1: number, x2: number, y2: number, color = c53.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
/* axis-aligned dimension line with end ticks and a clear label */
const mech5CDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c53.mid, size = 10.5): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech5CTxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : mech5CTxt(x1 + 8, (y1 + y2) / 2 + 4, label, size, color, 'start')
  return line + ticks + txt
}
/* amendment-16 badge: light disc, dark ink, the colour on the ring (r = 11 >= 10.5) */
const mech5CBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c53.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f53}" font-size="11.5" fill="${c53.ink}" text-anchor="middle" font-weight="700">${n}</text>`
/* chip label: computed pill width, text never smaller than 10.5 (P17 floor 9.5) */
const mech5CPill = (x: number, y: number, s: string, ring: string, ink = c53.ink, fill = c53.panel, size = 10.5): string => {
  const w = s.length * size * 0.58 + 16
  return `<rect x="${x}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>` +
    `<text x="${x + 8}" y="${y + 3.5}" font-family="${f53}" font-size="${size}" fill="${ink}" text-anchor="start" font-weight="600">${s}</text>`
}
/* hatching strip between two x bounds (the integration strip marker) */
const mech5CHatch = (x1: number, y1: number, x2: number, y2: number, color = c53.mid, n = 6): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 8).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.3"/>`)
  }
  return out.join('')
}

/* ==== STAGE 1 FIGURES ==== */

/* F1 — the rectangle integration strip: 120 × 180, strip dA = b·dy at height y */
const mech5CF1 = (): string => {
  const b: string[] = []
  /* scale 1.2 px/mm; rect x 180..324 (120 mm), y 100..316 (180 mm) */
  b.push(mech5CRect(180, 100, 144, 216, c53.panel, c53.ink, 2))
  /* the integration strip at y = 220 (mm-height 80 above the base): 14 px tall */
  b.push(mech5CRect(180, 208, 144, 14, c53.white, c53.teal, 1.6))
  b.push(mech5CHatch(184, 209, 320, 209, c53.teal, 9))
  b.push(mech5CTxt(252, 219, 'dA = b·dy', 11.5, c53.tealInk))
  /* the lever arm y from the base axis */
  b.push(mech5CLine(120, 316, 400, 316, c53.ink, 2.5))
  b.push(mech5CArrow(140, 316, 140, 215, c53.amber))
  b.push(mech5CTxt(148, 268, 'y', 13, c53.amber, 'start', '700'))
  b.push(mech5CDot(140, 316, c53.ink, 3))
  b.push(mech5CBadge(252, 132, '1', c53.amber))
  b.push(mech5CPill(272, 136, 'every strip votes y²', c53.amber))
  b.push(mech5CDim(324, 84, 468, 84, 'b = 120 mm'))
  b.push(mech5CDim(488, 100, 488, 316, 'h = 180 mm'))
  b.push(mech5CTxt(370, 360, 'Ix = ∫ y² dA — the strip at height y contributes y²·b·dy; integrate y from 0 to h', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 396, 'A rectangle 120 by 180 millimetres sliced into horizontal strips: the strip at height y carries area b times dy and contributes y squared times b times dy to the second moment of area about the base', b.join(''))
}

/* F2 — the PA bridge: base axis and centroidal axis, d = 90, the identity I = Ī + A·d² */
const mech5CF2 = (): string => {
  const b: string[] = []
  /* scale 1.2 px/mm; rect x 180..324, y 100..316; base axis at 316, centroidal at 208 */
  b.push(mech5CRect(180, 100, 144, 216, c53.panel, c53.ink, 2))
  b.push(mech5CLine(120, 316, 420, 316, c53.ink, 2.5))
  b.push(mech5CTxt(430, 320, 'x (base)', 12, c53.ink, 'start', '700'))
  b.push(mech5CLine(120, 208, 420, 208, c53.teal, 2.5, '8 5'))
  b.push(mech5CTxt(430, 212, 'x̄ (centroid)', 12, c53.tealInk, 'start', '700'))
  b.push(mech5CDot(252, 208, c53.teal, 5))
  b.push(mech5CArrow(200, 316, 200, 212, c53.amber))
  b.push(mech5CArrow(200, 208, 200, 312, c53.amber))
  b.push(mech5CPill(96, 264, 'd = 90 mm', c53.amber, c53.tealInk))
  b.push(mech5CBadge(360, 150, '1', c53.amber))
  b.push(mech5CPill(380, 154, 'Ī from the centroidal axis', c53.amber))
  b.push(mech5CBadge(360, 268, '2', c53.teal))
  b.push(mech5CPill(380, 272, '+ A·d² = the whole shift', c53.teal))
  b.push(mech5CTxt(370, 356, 'Ix = Īx + A·d² — every area element carries the SAME offset d, so the shift is the whole area times d², once and for all', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 392, 'The parallel-axis bridge for the 120 by 180 rectangle: the centroidal axis sits 90 millimetres above the base axis, and the second moment about the base equals the centroidal value plus area times 90 squared', b.join(''))
}

/* F3 — the T-section part-sum anatomy: both rows' Ic + shift, Ix_base = 254,930,000 */
const mech5CF3 = (): string => {
  const b: string[] = []
  /* scale 1.6 px/mm; origin bottom-centre (370, 380): web 30×170, flange 200×30 */
  b.push(mech5CRect(346, 108, 48, 272, c53.panel, c53.ink, 2))
  b.push(mech5CRect(210, 60, 320, 48, c53.panel, c53.ink, 2))
  b.push(mech5CBadge(370, 84, '1', c53.amber))
  b.push(mech5CPill(396, 88, 'flange: 450,000 + 12,666,179.693207', c53.amber))
  b.push(mech5CBadge(370, 244, '2', c53.amber))
  b.push(mech5CPill(398, 250, 'web: 12,282,500 + 14,901,387.874361', c53.amber))
  /* the centroidal axis at 380 − 139.054054×1.6 = 157.5 */
  b.push(mech5CLine(150, 157.5, 330, 157.5, c53.teal, 2, '7 5'))
  b.push(mech5CDot(370, 157.5, c53.teal, 5))
  b.push(mech5CPill(64, 162, 'ȳ = 139.054054 mm', c53.teal, c53.tealInk))
  /* the base axis */
  b.push(mech5CLine(150, 380, 330, 380, c53.ink, 2.5))
  b.push(mech5CTxt(120, 384, 'base', 11.5, c53.ink, 'middle', '700'))
  b.push(mech5CDim(210, 44, 530, 44, '200 mm'))
  b.push(mech5CDim(556, 60, 556, 108, '30 mm'))
  b.push(mech5CDim(322, 108, 322, 380, '170 mm'))
  b.push(mech5CTxt(370, 418, 'row sums about the base: 205,800,000 + 49,130,000 = 254,930,000 mm⁴ — exact, no rounding anywhere', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 440, 'The chapter T-section with each part inertia row annotated: the flange row 450000 plus 12666179.693207 and the web row 12282500 plus 14901387.874361, summing about the base to 254930000 mm to the fourth', b.join(''))
}

/* F4 — the circle and the polar moment: r = 70, Ix = Iy = πr⁴/4, J = πr⁴/2 */
const mech5CF4 = (): string => {
  const b: string[] = []
  /* scale 1.7 px/mm; centre (370, 205), r = 119 */
  b.push(mech5CCirc(370, 205, 119, c53.panel, c53.ink, 2))
  b.push(mech5CLine(180, 205, 560, 205, c53.ink, 2))
  b.push(mech5CTxt(572, 209, 'x', 12.5, c53.ink, 'start', '700'))
  b.push(mech5CLine(370, 30, 370, 380, c53.ink, 2))
  b.push(mech5CTxt(370, 22, 'y', 12.5, c53.ink, 'middle', '700'))
  b.push(mech5CDot(370, 205, c53.teal, 5))
  b.push(mech5CBadge(452, 130, '1', c53.amber))
  b.push(mech5CPill(472, 134, 'Ix = Iy = πr⁴/4', c53.amber))
  b.push(mech5CBadge(452, 282, '2', c53.teal))
  b.push(mech5CPill(472, 286, 'J = Ix + Iy = πr⁴/2', c53.teal))
  b.push(mech5CDim(370, 205, 489, 205, 'r = 70 mm', c53.mid))
  /* the semicircle inset: about its diameter */
  b.push(mech5CArc(220, 330, 62, Math.PI, 2 * Math.PI, c53.ink, 2))
  b.push(mech5CLine(158, 330, 282, 330, c53.ink, 2.5))
  b.push(mech5CPill(150, 356, 'semi: πr⁴/8', c53.orange, c53.tealInk))
  b.push(mech5CTxt(370, 410, 'by the mirror law every diameter is a centroidal axis of equal standing: Ix = Iy, and the polar moment J sums them — J = π·70⁴/2 = 37,714,819.806345 mm⁴', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 436, 'A circle of radius 70 millimetres: by symmetry the second moment is the same about every diameter, Ix equals Iy equals pi r to the fourth over 4, and the polar moment J equals their sum, pi r to the fourth over 2; inset shows the semicircle about its diameter at pi r to the fourth over 8', b.join(''))
}

/* F5 — the quarter-circle shift: r = 90 about the edge, then PA to the centroidal axis */
const mech5CF5 = (): string => {
  const b: string[] = []
  /* scale 1.8 px/mm; corner at (240, 356); arc r = 162 */
  b.push(mech5CPoly([[240, 356], [402, 356]], c53.white, ''))
  b.push(mech5CArc(240, 356, 162, 0, Math.PI / 2, c53.ink, 2))
  b.push(mech5CPoly([[240, 356], [240, 194]], c53.white, ''))
  b.push(`<path d="M 240 356 L 402 356 A 162 162 0 0 0 240 194 Z" fill="${c53.panel}" stroke="none"/>`)
  b.push(mech5CArc(240, 356, 162, 0, Math.PI / 2, c53.ink, 2))
  b.push(mech5CLine(180, 356, 470, 356, c53.ink, 2.5))
  b.push(mech5CTxt(482, 360, 'x (edge)', 12, c53.ink, 'start', '700'))
  b.push(mech5CLine(240, 380, 240, 150, c53.ink, 2.5))
  b.push(mech5CTxt(240, 140, 'y (edge)', 12, c53.ink, 'middle', '700'))
  /* the centroid at (4r/3π, 4r/3π) = (38.197186, 38.197186) mm → px (240+68.75, 356−68.75) */
  b.push(mech5CDot(308.8, 287.2, c53.teal, 5))
  b.push(mech5CArrow(308.8, 356, 308.8, 292, c53.amber))
  b.push(mech5CPill(196, 322, 'x̄ = 4r/3π = 38.197186 mm', c53.amber, c53.tealInk))
  b.push(mech5CBadge(360, 230, '1', c53.amber))
  b.push(mech5CPill(380, 234, 'edge: πr⁴/16 = 12,882,493.375127', c53.amber))
  b.push(mech5CBadge(360, 262, '2', c53.teal))
  b.push(mech5CPill(380, 266, 'shift A·x̄² = 9,281,916.281119', c53.teal))
  b.push(mech5CBadge(360, 294, '3', c53.orange))
  b.push(mech5CPill(380, 298, 'centroidal = 3,600,577.094007', c53.orange))
  b.push(mech5CTxt(370, 412, 'the edge-axis value splits into the centroidal part-sum plus the whole shift: subtract A·x̄² and 3,600,577.094007 mm⁴ remains', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 436, 'A quarter circle of radius 90 millimetres sitting in the corner of two edge axes: its edge-axis second moment pi r to the fourth over 16 minus the shift term area times x-bar squared leaves the centroidal value 3600577.094007 mm to the fourth', b.join(''))
}

/* F6 — the hollow box subtraction: 160×120 outer − 120×80 inner = 17,920,000 */
const mech5CF6 = (): string => {
  const b: string[] = []
  /* scale 1.6 px/mm; outer 256×192 centred at (370, 218): x 242..498, y 122..314 */
  b.push(mech5CRect(242, 122, 256, 192, c53.panel, c53.ink, 2))
  /* inner 192×128: x 274..466, y 154..282 */
  b.push(mech5CRect(274, 154, 192, 128, c53.white, c53.red, 2, 0))
  b.push(mech5CLine(180, 218, 560, 218, c53.teal, 2, '7 5'))
  b.push(mech5CTxt(572, 222, 'x̄', 12.5, c53.tealInk, 'start', '700'))
  b.push(mech5CDot(370, 218, c53.teal, 5))
  b.push(mech5CBadge(260, 142, '1', c53.amber))
  b.push(mech5CPill(280, 146, 'outer: 160·120³/12 = 23,040,000', c53.amber))
  b.push(mech5CBadge(288, 270, '2', c53.red))
  b.push(mech5CPill(308, 274, 'inner: 120·80³/12 = 5,120,000', c53.red))
  b.push(mech5CBadge(452, 218, '3', c53.teal))
  b.push(mech5CPill(472, 222, '= 17,920,000', c53.teal))
  b.push(mech5CDim(242, 100, 498, 100, '160 mm'))
  b.push(mech5CDim(520, 122, 520, 314, '120 mm'))
  b.push(mech5CDim(274, 300, 466, 300, '120 mm'))
  b.push(mech5CDim(262, 154, 262, 282, '80 mm'))
  b.push(mech5CTxt(370, 346, 'the subtraction law: same centroidal axes, so the hole row leaves WHOLE — subtract its full bh³/12, no shift terms anywhere', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(740, 382, 'A hollow rectangular box: the outer 160 by 120 rectangle minus the inner 120 by 80 rectangle about their shared centroidal axes, 23040000 minus 5120000 equals 17920000 mm to the fourth, no shift terms because the axes coincide', b.join(''))
}

/* ================= OPENING ================= */
const openingBlocks: Block[] = [
  { kind: 'para', text: 'The centroid told you WHERE an area balances; the second moment of area tells you how stubbornly that area refuses to bend or twist about an axis. The definition is one integral — slice the shape into strips, weight every strip by the SQUARE of its distance from the axis, and sum: $I_x = \\int y^2\\,dA$, units of mm⁴. Squaring is what makes the register brutal on far-away area: a patch twice as far from the axis votes four times as hard, which is exactly the weighting a bending beam needs, because the fibres farthest from the neutral axis carry the stress. Every beam section property, every column buckling load and every rotating-shaft stiffness in the rest of the library stands on this one integral.' },
  { kind: 'para', text: 'The plan of the lesson is a ladder of five moves. First the definition itself, integrated once for the rectangle — the register $bh^3/12$ that anchors everything. Second the parallel-axis theorem, the bridge that carries any centroidal value to any parallel axis for the price of one term $A d^2$ — and the walk is run both directions on the 120 × 180 rectangle, the shift priced at exactly 174,960,000 mm⁴. Third the chapter T-section assembled part by part: about the base the part-sum lands on 254,930,000 mm⁴ exact, and about the centroidal axis 40,300,067.568 mm⁴, cross-checked by a second route that agrees to one part in a billion. Fourth the radius of gyration $k$, the area\u2019s self-distance, at 151.547572 and 60.254765 mm. Fifth the circular family and the subtraction law: the disc\u2019s πr⁴/4 and polar πr⁴/2, the quarter-circle\u2019s shift worth 9,281,916.281119 mm⁴, and the hollow box\u2019s clean outer-minus-inner 17,920,000 mm⁴.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Beer & Johnston\u2019s chapter 9 and Hibbeler\u2019s appendix both carry this material as the bridge between centroids (lesson 5.1) and the beam tables, and the GATE 2026 ME syllabus prices moments of inertia explicitly under engineering mechanics. The recurring forms: integrate to find I for a plain rectangle or triangle; apply the parallel-axis theorem to a composite (the T-section here); quote a radius of gyration; produce the polar moment of a circular shaft; and handle a cutout by subtraction. The classic trap is the shift term riding the wrong distance — 185 instead of the true 170-vs-185 distinction the T-section\u2019s caution box prices below — and the second classic is quoting bh³/3 where bh³/12 was wanted, because both registers describe the same rectangle about different axes.' },
  { kind: 'figure', caption: 'The rectangle integration strip — dA = b·dy at height y votes y²·b·dy into Ix; integrate y from 0 to h and the register bh³/12 (about the centroid) and bh³/3 (about the base) both fall out', svg: mech5CF1() },
]

/* ================= SECTION 1 — the definition and the rectangle ================= */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'Second moment of area: the definition that prices bending' },
  { kind: 'para', text: 'Slice an area into strips $dA$, multiply each strip by the SQUARE of its distance $y$ from the axis, and sum: $I_x = \\int y^2\\,dA$. The units are mm⁴ — an area times a length squared — and the squaring is the whole personality of the quantity. Where the first moment of lesson 5.1 weighted strips linearly (so a patch twice as far voted twice as hard), the second moment weights them quadratically: a patch twice as far votes FOUR times as hard, ten times as far votes a hundred times as hard. That is precisely the weighting beam bending demands, because bending stress in a fibre grows linearly with its distance from the neutral axis while the moment that stress must balance grows with distance times stress — distance squared in total. The second moment of area is the census the beam\u2019s cross-section takes of its own bending strength.' },
  { kind: 'derivation', title: 'The rectangle register bh³/12, proved by strips', statement: 'A rectangle b = 120 mm wide and h = 180 mm tall. Find its second moment of area about the horizontal axis through its centroid.', steps: [
    { label: 'Place the axes', explanation: 'Put the origin at the rectangle\u2019s centre, so the centroidal axis $x$ runs through the middle and the rectangle spans y from −h/2 to +h/2.', formula: 'I_x = \\int_{-h/2}^{h/2} y^2 \\, b\\,dy' },
    { label: 'Integrate', explanation: 'The strip width never changes — that is the rectangle\u2019s gift — so the integral is pure polynomial work: $b \\left[ y^3/3 \\right]_{-h/2}^{h/2} = b\\left( h^3/24 + h^3/24 \\right)$.', formula: 'I_x = \\frac{b\\,h^3}{12}' },
    { label: 'Price the witness', explanation: 'With b = 120, h = 180: $I_x = 120 \\times 180^3/12 = 120 \\times 5,832,000/12$ — the engine\u2019s 58,320,000 mm⁴, exact.', formula: 'I_x = \\frac{120 \\times 5{,}832{,}000}{12} = 58{,}320{,}000\\ \\text{mm}^4' },
    { label: 'The base register', explanation: 'About the bottom edge instead, the strips run y from 0 to h and the integral lands on $b\\left[h^3/3\\right]$: the SAME rectangle about its base reads 120 × 5,832,000/3 = 233,280,000 mm⁴ — four times as big, because every strip now sits 90 mm farther out on average and the squaring punishes distance.', formula: 'I_{\\text{base}} = \\frac{b\\,h^3}{3} = 233{,}280{,}000\\ \\text{mm}^4' },
  ], result: 'the two rectangle registers: bh³/12 about the centroidal axis (58,320,000 mm⁴ here) and bh³/3 about the base edge (233,280,000 mm⁴) — memorise the pair as ONE rectangle wearing two axes.' },
  { kind: 'para', text: 'Two honesty notes before the theorem. First, the base register is NOT a new fact to memorise — it is the centroidal register plus a shift, and section 2 prices that shift exactly. Second, the h in bh³/12 is the dimension PERPENDICULAR to the axis: about the horizontal axis the rectangle\u2019s 180 mm is h, about the vertical axis its 120 mm would be. Examiners flip the axis precisely to catch candidates who quote the register without asking which dimension carries the cube. The 120 × 180 rectangle about its vertical centroidal axis reads 120³ × 180/12 = 25,920,000 mm⁴ — less than half the horizontal reading, because more of its area lives close to the vertical centreline.' },
]

/* ================= SECTION 2 — the parallel-axis theorem ================= */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'The parallel-axis theorem: one shift term, priced once' },
  { kind: 'para', text: 'Every composite section forces you to relate second moments about DIFFERENT parallel axes — each part\u2019s own centroidal axis versus the composite\u2019s datum axis. The parallel-axis theorem is the bridge, and it is worth deriving once because the derivation shows exactly where the shift term comes from. Take any axis $x$ and the centroidal axis $x_c$ parallel to it, a distance $d$ away. Every area element\u2019s distance from $x$ is its distance from $x_c$ plus the same constant $d$: $y = y_c + d$. Square it, integrate, and watch the algebra split into three terms.' },
  { kind: 'derivation', title: 'The bridge derived — and the middle term\u2019s vanishing', statement: 'Show that Ix about any axis equals the centroidal value Īx plus A·d², with d the axis separation.', steps: [
    { label: 'Substitute the offset', explanation: '$I_x = \\int (y_c + d)^2\\,dA = \\int y_c^2\\,dA + 2d \\int y_c\\,dA + d^2 \\int dA$.', formula: 'I_x = \\int y_c^2\\,dA + 2d\\int y_c\\,dA + d^2 A' },
    { label: 'The first term is Ī', explanation: '$\\int y_c^2\\,dA$ is by definition the centroidal second moment $\\bar{I}_x$ — the value about the part\u2019s own balance axis.', formula: '\\int y_c^2\\,dA = \\bar{I}_x' },
    { label: 'The middle term vanishes', explanation: '$\\int y_c\\,dA$ is the FIRST moment about the centroidal axis — and it is zero there, because that is what the centroid MEANS (lesson 5.1\u2019s definition). The cross-term dies exactly because the reference axis passes through the balance point.', formula: '\\int y_c\\,dA = 0' },
    { label: 'The bridge', explanation: 'What survives is the theorem: $I = \\bar{I} + A d^2$. The shift is the WHOLE area carried once through the square of the separation — it never depends on the shape\u2019s internal layout, only on its area and how far the axes sit apart.', formula: 'I = \\bar{I} + A d^2' },
  ], result: 'I = Ī + A·d² — the cheapest theorem in the chapter, and the one every composite table leans on.' },
  { kind: 'para', text: 'Run the bridge BOTH directions on the 120 × 180 rectangle and watch the registers reconcile. Upward: $I_{\\text{base}} - \\bar{I} = 233,280,000 - 58,320,000 = 174,960,000$ mm⁴, and the theorem demands that gap equal $A d^2$ with A = 21,600 mm² and d = 90 mm: $21{,}600 \\times 90^2 = 174{,}960{,}000$ — exact to the last digit. Downward, the same identity prices the shift from the centroid UP to the base. The theorem also carries its own warning: it holds only when one of the two axes is CENTROIDAL. Chain it axis-to-axis between two non-centroidal parallels and you double-count the shift — the classic composite-table corruption, and the reason every honest table anchors each part first at its own centroid before bridging to the datum.' },
  { kind: 'figure', caption: 'The parallel-axis bridge — the rectangle\u2019s centroidal axis sits d = 90 mm above the base; Ī + A·d² carries the centroidal 58,320,000 to the base\u2019s 233,280,000, the shift 174,960,000 = 21,600 × 90² exact', svg: mech5CF2() },
]

/* ================= SECTION 3 — the T-section part-sum ================= */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'The T-section by parts: 254,930,000 exact, then 40,300,067.568' },
  { kind: 'para', text: 'Now assemble the chapter T-section — flange 200 × 30 riding a web 30 × 170, the same plate lesson 5.1 centred at ȳ = 139.054054 mm — and price its second moment about the BASE axis by parts. Each part contributes $b h^3/12$ about its own centroidal axis plus the shift $A_i d_i^2$ down to the base. The flange: $\\bar{I} = 200 \\times 30^3/12 = 450{,}000$ mm⁴ with its centroid 185 mm up, so the shift is $6{,}000 \\times 185^2 = 205{,}350{,}000$ and the row totals 205,800,000. The web: $\\bar{I} = 30 \\times 170^3/12 = 12{,}282{,}500$ mm⁴ with its centroid 85 mm up, shift $5{,}100 \\times 85^2 = 36{,}847{,}500$, row 49,130,000. The base-axis sum: $205{,}800{,}000 + 49{,}130{,}000 = 254{,}930{,}000$ mm⁴ — EXACT, integer arithmetic all the way.' },
  { kind: 'example', title: 'The centroidal part-sum, and the cross-route audit', steps: [
    'Bridging each row down to the composite\u2019s own centroidal axis splits every part\u2019s contribution into Ī plus the shift to ȳ = 139.054054.',
    'The flange row: Ī = 450,000 plus the shift $A (185 - \\bar{y})^2 = 6{,}000 \\times (1700/37)^2 = 12{,}666{,}179.693207$ — the engine\u2019s exact fraction squared, quoted at full 6-dp precision.',
    'The web row: Ī = 12,282,500 plus the shift $5{,}100 \\times (85 - \\bar{y})^2 = 5{,}100 \\times (2000/37)^2 = 14{,}901{,}387.874361$ — the web\u2019s centroid sits BELOW the composite centroid, and the squared distance does not care.',
    'Summing: $450{,}000 + 12{,}666{,}179.693207 + 12{,}282{,}500 + 14{,}901{,}387.874361 = 40{,}300{,}067.568$ mm⁴ — the T-section\u2019s centroidal second moment.',
    'The cross-route audit: about the base the sum was 254,930,000; carrying the WHOLE area down once more, $I_{\\text{base}} - A \\bar{y}^2 = 254{,}930{,}000 - 11{,}100 \\times (5145/37)^2 = 40{,}300{,}067.568$ — the two independent routes agree to 1e-9, the verify-first engine\u2019s own standard.',
  ], answer: 'Īx(T) = 40,300,067.568 mm⁴ by both routes — the part-sum and the single-shift audit agree to one part in a billion' },
  { kind: 'callout', tone: 'caution', title: 'The double-count the engine caught', text: 'In an early draft of this chapter\u2019s pin register the flange\u2019s shift term rode d = 170 — the distance from the flange\u2019s BOTTOM edge to the base — instead of d = 185, the distance from the flange\u2019s own CENTROID. The shift in the parallel-axis theorem always measures from the part\u2019s centroid, because Ī is taken about the centroidal axis; quoting the edge distance under-prices the flange row by 6,000 × (185² − 170²) = 3,450,000 mm⁴ and the sum lands on 251,480,000 — wrong by more than one per cent, and wrong silently. The rule that survives every composite: each row\u2019s d is CENTROID-to-axis, never edge-to-axis, and the between-ness sanity check (the composite centroid must lie between the parts\u2019 centroids, here 85 ≤ 139.054054 ≤ 185) is free to run and catches the slip before it ships.' },
  { kind: 'figure', caption: 'The T-section part-sum anatomy — flange row 450,000 + 12,666,179.693207, web row 12,282,500 + 14,901,387.874361; about the base the integer rows sum to 254,930,000 mm⁴, about the centroid 40,300,067.568 mm⁴', svg: mech5CF3() },
]

/* ================= SECTION 4 — radius of gyration ================= */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'The radius of gyration: the area\u2019s self-distance' },
  { kind: 'para', text: 'Divide a second moment by its area and the units collapse from mm⁴ to mm² — the square of a length. That length is the RADIUS OF GYRATION, $k = \\sqrt{I/A}$, and it reads as the area\u2019s self-distance: the distance from the axis at which the whole area would have to be concentrated to produce the same I. Squeeze the whole 11,100 mm² of T-section onto a thin line 151.547572 mm above the base and the concentrated line\u2019s $A k^2$ reproduces the real section\u2019s 254,930,000 mm⁴ exactly; squeeze it onto a line 60.254765 mm from the composite centroid and you reproduce 40,300,067.568. The identity $k^2 = I/A$ runs both ways: tables quote k, exams hand you k and ask for I by $I = A k^2$, and column design lives on the slenderness ratio L/k that this definition feeds.' },
  { kind: 'para', text: 'The number earns its keep as a comparator. A section whose area spreads FAR from the axis carries a large k and resists bending well for its weight; a section that crowds area near the axis wastes material. The T-section\u2019s two radii — 151.547572 mm about the base against 60.254765 mm about its own centroid — differ by more than a factor of two on the SAME shape, which is the cleanest demonstration that k is a property of the SHAPE-AXIS PAIR, never of the shape alone. Quote k without naming its axis and the number means nothing; every honest table labels it, and every exam answer should too. Watch also that k² is exactly the mean-square distance the parallel-axis theorem charges per unit area: $k_{\\text{base}}^2 = I_{\\text{base}}/A = 254{,}930{,}000/11{,}100 = 22{,}966.667$ mm², and 151.547572 is its square root quoted at 6-dp — while the centroidal reading gives $40{,}300{,}067.568/11{,}100 = 3{,}630.637$ mm², whose root is 60.254765. Same shape, same identity, two axes, two self-distances.' },
]

/* ================= SECTION 5 — the circular family ================= */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'The circular family: πr⁴/4, the polar moment, and the quarter\u2019s shift' },
  { kind: 'para', text: 'The disc is the one shape where the squaring costs nothing extra, because symmetry does the work. Every diameter of a circle is a centroidal axis of equal standing — the mirror law of lesson 5.1 applied to infinitely many mirrors at once — so $I_x = I_y$ by symmetry, and the POLAR moment $J$, defined as the second moment about the axis perpendicular to the plate through the centroid, splits as $J = I_x + I_y$ (distance from the polar axis squared = x² + y², and the two integrals separate). Integrating in polar coordinates hands over the registers: $I_x = I_y = \\pi r^4/4$ and $J = \\pi r^4/2$ for a solid disc of radius r. At r = 70 the engine prices $I_x = 18{,}857{,}409.903173$ mm⁴ and $J = 37{,}714{,}819.806345$ mm⁴ — the polar is exactly double, no rounding, because J is the sum of two equal halves. The register is the shaft engineer\u2019s daily bread: torsional stiffness of a round shaft scales with J, and every rotating member the library will meet in Theory of Machines quotes it.' },
  { kind: 'para', text: 'The SEMIcircle about its diameter is the family\u2019s honest half: cut the disc\u2019s register in two and the semicircle reads $\\pi r^4/8 = 9{,}428{,}704.951586$ mm⁴ at r = 70 — the diameter axis is still the flat\u2019s edge axis, and no shift has yet been paid. But ask for the semicircle about ITS OWN centroidal axis and the parallel-axis theorem must run, because the centroid sits 4r/3π above the flat. The quarter-circle makes the move explicit: about its two EDGE axes the register is $\\pi r^4/16$ — half the semicircle\u2019s again — so at r = 90 the edge value reads $12{,}882{,}493.375127$ mm⁴. The quarter\u2019s centroid sits at $\\bar{x} = \\bar{y} = 4r/3\\pi = 38.197186$ mm from the corner edges, its area is $\\pi r^2/4 = 6{,}361.725...$ mm², and the shift term prices $A \\bar{x}^2 = (29{,}160{,}000/\\pi) = 9{,}281{,}916.281119$ mm⁴. Subtract it from the edge register and the centroidal value lands on $3{,}600{,}577.094008$ mm⁴ — more than seventy per cent of the edge reading was pure shift, which is exactly how far the quarter\u2019s area crowds toward its corner.' },
  { kind: 'example', title: 'The quarter-circle\u2019s shift, end to end', steps: [
    'Edge register first: $I_{\\text{edge}} = \\pi r^4/16$ with r = 90 — the engine\u2019s 12,882,493.375127 mm⁴, quoted at full precision.',
    'The shift: the centroid\u2019s distance from the edge axis is $\\bar{x} = 4r/3\\pi = 120/\\pi = 38.197186$ mm, and the area is $\\pi r^2/4 = 2025\\pi$ mm².',
    'Multiply: $A \\bar{x}^2 = 2025\\pi \\times (120/\\pi)^2 = 2025 \\times 14{,}400/\\pi = 29{,}160{,}000/\\pi = 9{,}281{,}916.281119$ mm⁴ — the π cancels between the area and the squared distance, a cancellation worth watching for in every circular shift.',
    'Subtract: $12{,}882{,}493.375127 - 9{,}281{,}916.281119 = 3{,}600{,}577.094008$ mm⁴ about the quarter\u2019s own centroidal axis.',
  ], answer: 'Ī(quarter, r = 90) = 3,600,577.094007 mm⁴ — the edge register minus the 9,281,916.281119 shift' },
  { kind: 'figure', caption: 'The quarter-circle\u2019s shift priced — edge πr⁴/16 = 12,882,493.375127, shift A·x̄² = 29,160,000/π = 9,281,916.281119, centroidal remainder 3,600,577.094007 mm⁴; the disc inset carries Ix = Iy = πr⁴/4 and J = πr⁴/2', svg: mech5CF5() },
]

/* ================= SECTION 6 — subtraction and composites again ================= */
const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'Holes leave whole: the subtraction law' },
  { kind: 'para', text: 'Lesson 5.1 taught cutouts as negative areas; the second moment repeats the move with one simplification worth stopping for. When a hole is concentric with its host — the hollow box, the drilled plate, the annulus — the hole\u2019s centroidal axis COINCIDES with the host\u2019s, so the parallel-axis shift is zero on both rows and the subtraction is whole: $I = I_{\\text{outer}} - I_{\\text{inner}}$, each quoted at the SAME shared axis. The hollow box 160 × 120 outside, 120 × 80 inside, prices $160 \\times 120^3/12 - 120 \\times 80^3/12 = 23{,}040{,}000 - 5{,}120{,}000 = 17{,}920{,}000$ mm⁴ — exact, no 6-dp anywhere, because subtraction of registered shapes on a shared axis is integer work. The same law scales to the annulus, the shaft with a bore: $I = \\pi (R^4 - r^4)/4$, which at R = 90, r = 50 the engine prices at $46{,}621{,}234.979273$ mm⁴ — the π survives because the radii do not cancel, only the arithmetic tightens.' },
  { kind: 'para', text: 'When the hole is NOT concentric — the off-centre drilled plate — the shift returns and the ledger must run honestly: the hole\u2019s row carries minus its own $\\bar{I}$ AND minus its shift $A d^2$ measured from the hole\u2019s centroid to the section\u2019s. Forgetting the hole\u2019s shift is the subtraction-law\u2019s classic corruption, the exact twin of lesson 5.1\u2019s negative-area slip where the first moment left but the lever arm was quoted raw. The audit is cheap and always available: compute the composite\u2019s I by parts WITH the hole as a negative row, then recompute as outer-minus-inner-with-shifts; the two must agree to the last quoted digit. And when the shape will not decompose into registered pieces at all, the grid fallback stands: overlay a fine square mesh, count cells, and sum $y^2$ per cell — the L-section\u2019s 7,830,000 mm⁴ base value below was grid-verified exactly that way before any part-sum was trusted.' },
  { kind: 'figure', caption: 'The subtraction law — outer 160 × 120 prices 23,040,000, inner 120 × 80 prices 5,120,000, and because the axes coincide the hole leaves whole: 17,920,000 mm⁴ with no shift terms anywhere', svg: mech5CF6() },
]

/* the circle/polar figure rides sec5 */
const sec5FigBlocks: Block[] = [
  { kind: 'figure', caption: 'The circular family at r = 70 — Ix = Iy = πr⁴/4 = 18,857,409.903173 mm⁴ by the mirror law, J = πr⁴/2 = 37,714,819.806345 exactly double, and the semicircle about its diameter at πr⁴/8 = 9,428,704.951586 mm⁴', svg: mech5CF4() },
]

/* ================= SECTION 7 — the working set ================= */
const sec7Blocks: Block[] = [
  { kind: 'heading', text: 'The working set: what the examiners actually hand you' },
  { kind: 'para', text: 'Six shapes cover nearly every exam table ever set on this material, and the chapter has now priced five. The triangle\u2019s registers come last and complete the set: about its BASE edge $I = bh^3/12$ (yes — the same fraction as the rectangle, a coincidence worth a second look: the triangle\u2019s narrowing width exactly cancels its shifting centroid), and about its own centroidal axis $I = bh^3/36$. The engine\u2019s witness pair at b = 150, h = 120: $21{,}600{,}000$ about the base and $7{,}200{,}000$ centroidal — and the parallel-axis closure ties them: $A d^2 = 9{,}000 \\times 40^2 = 14{,}400{,}000$, with d = h/3 exactly the centroid\u2019s height above the base. The annulus\u2019s $\\pi(R^4 - r^4)/4$ at 46,621,234.979273 mm⁴ and the hollow box\u2019s integer 17,920,000 close the subtraction family; the L-section\u2019s base value $810{,}000 + 7{,}020{,}000 = 7{,}830{,}000$ mm⁴ shows the part-sum with the foot\u2019s overlap handled honestly.' },
  { kind: 'para', text: 'The I-beam shows the whole method assembled. Split it into two flanges 120 × 20 and a web 20 × 160; about the horizontal centroidal axis the flanges contribute $120 \\times 20^3/12 + 2{,}400 \\times 90^2$ each (own inertia 80,000, shift 19,440,000 — the shift DOMINATES by two hundred to one, which is the whole point of putting the flanges far out), the web contributes its naked $20 \\times 160^3/12 = 6{,}826{,}666.666667$, and the section totals $45{,}866{,}666.666667$ mm⁴. Compare that with the solid 120 × 200 rectangle\u2019s $80{,}000{,}000$: the I-shape carries 57 per cent of the stiffness on one third of the area — and its k reads $\\sqrt{45{,}866{,}666.666667/8{,}000} = 75.719$ mm against the solid block\u2019s $\\sqrt{80{,}000{,}000/24{,}000} = 57.735$ mm. Same story every time: spread the area, raise the radius of gyration, buy bending stiffness with less metal. The polar moment of the round shaft ($J = \\pi r^4/2$, the r = 70 disc\u2019s 37,714,819.806345 mm⁴) completes the working set — six registers, one theorem, one subtraction law, and every beam, column and shaft in the library\u2019s future standing on them.' },
]


/* ==== STAGE 3 — SOLUTION FIGURES, TERMS, FORMULA, QUIZ, EXERCISES ==== */

/* S1 — Ex4 solution figure: the T-section rows about the base, 254,930,000 */
const mech5CEx4Fig = (): string => {
  const b: string[] = []
  /* scale 1.3 px/mm; origin bottom-centre (300, 320): web 30×170 → x 280.5..319.5, y 99..320; flange 200×30 → x 170..430, y 81..99 */
  b.push(mech5CRect(280, 99, 40, 221, c53.panel, c53.ink, 2))
  b.push(mech5CRect(170, 81, 260, 18, c53.panel, c53.ink, 2))
  b.push(mech5CBadge(300, 90, '1', c53.amber))
  b.push(mech5CPill(324, 94, 'flange: 450,000 + 6,000·185²', c53.amber))
  b.push(mech5CBadge(300, 210, '2', c53.amber))
  b.push(mech5CPill(326, 216, 'web: 30·170³/3 = 49,130,000', c53.amber))
  b.push(mech5CLine(120, 320, 470, 320, c53.ink, 2.5))
  b.push(mech5CTxt(482, 324, 'base', 12, c53.ink, 'start', '700'))
  b.push(mech5CDim(170, 64, 430, 64, '200 mm'))
  b.push(mech5CDim(452, 81, 452, 99, '30 mm'))
  b.push(mech5CDim(262, 99, 262, 320, '170 mm'))
  b.push(mech5CTxt(300, 356, 'flange row 205,800,000 + web row 49,130,000 = 254,930,000 mm⁴ about the base — exact', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(620, 384, 'Exercise 4 solution: the T-section drawn true to scale with the flange row 450000 plus 6000 times 185 squared and the web row 49130000, summing to 254930000 mm to the fourth about the base axis', b.join(''))
}

/* S2 — Ex3 solution figure: the hollow box subtraction, 17,920,000 */
const mech5CEx3Fig = (): string => {
  const b: string[] = []
  /* scale 1.4 px/mm; outer 224×168 centred (300, 190): x 188..412, y 106..274; inner 168×112: x 216..384, y 134..246 */
  b.push(mech5CRect(188, 106, 224, 168, c53.panel, c53.ink, 2))
  b.push(mech5CRect(216, 134, 168, 112, c53.white, c53.red, 2, 0))
  b.push(mech5CBadge(200, 120, '1', c53.amber))
  b.push(mech5CPill(220, 124, 'outer: 160·120³/12 = 23,040,000', c53.amber))
  b.push(mech5CBadge(226, 238, '2', c53.red))
  b.push(mech5CPill(246, 242, 'inner: 120·80³/12 = 5,120,000', c53.red))
  b.push(mech5CBadge(392, 190, '3', c53.teal))
  b.push(mech5CPill(412, 194, '= 17,920,000', c53.teal))
  b.push(mech5CDim(188, 88, 412, 88, '160 mm'))
  b.push(mech5CDim(432, 106, 432, 274, '120 mm'))
  b.push(mech5CDim(216, 262, 384, 262, '120 mm'))
  b.push(mech5CDim(206, 134, 206, 246, '80 mm'))
  b.push(mech5CTxt(300, 306, 'shared centroidal axes → the hole leaves whole: 23,040,000 − 5,120,000 = 17,920,000 mm⁴', 11.5, c53.ink, 'middle', '600'))
  return mech5CSvg(620, 336, 'Exercise 3 solution: the hollow rectangular box with outer 160 by 120 and inner 120 by 80, both about the same centroidal axes, 23040000 minus 5120000 equals 17920000 mm to the fourth', b.join(''))
}

/* ================= TERMS ================= */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'second moment of area', def: 'the integral $\\int y^2\\,dA$ of area weighted by the SQUARE of its distance from an axis — units mm⁴, the census a cross-section takes of its own bending stiffness.' },
    { term: 'centroidal axis', def: 'the axis through the section\u2019s balance point; the only axis about which the first moment vanishes — and therefore the only anchor the parallel-axis theorem bridges from.' },
    { term: 'parallel-axis theorem', def: '$I = \\bar{I} + A d^2$ between any axis and a parallel centroidal one: the whole area carried once through the squared separation, the middle term dead because $\\int y_c\\,dA = 0$ on the centroid.' },
    { term: 'shift term', def: 'the $A d^2$ payment of the theorem — always measured CENTROID-to-axis (the T-section\u2019s 185, never the flange\u2019s bottom-edge 170); chaining two non-centroidal axes double-counts it.' },
    { term: 'radius of gyration', def: '$k = \\sqrt{I/A}$, the area\u2019s self-distance: the offset at which the whole area concentrated would reproduce the same I; a property of the shape-AXIS pair, never of the shape alone.' },
    { term: 'polar moment of inertia', def: '$J = I_x + I_y$, the second moment about the axis perpendicular to the plate through the centroid; $\\pi r^4/2$ for a solid disc — the torsional stiffness register of the round shaft.' },
    { term: 'subtraction law', def: 'a concentric hole leaves WHOLE: with the axes coinciding the shift is zero on both rows, so $I = I_{\\text{outer}} - I_{\\text{inner}}$ (17,920,000 for the hollow box); an off-centre hole carries minus its shift too.' },
    { term: 'standard inertia register', def: 'a pre-derived second moment: rectangle bh³/12 and bh³/3, triangle bh³/12 and bh³/36, disc πr⁴/4, semicircle about the diameter πr⁴/8, quarter-circle about the edge πr⁴/16, annulus π(R⁴−r⁴)/4.' },
    { term: 'between-ness check', def: 'the free audit on every composite: the composite centroid must lie between the parts\u2019 centroids (85 ≤ 139.054054 ≤ 185 for the T) — and the cross-route I, computed two independent ways, must agree to the last quoted digit.' },
    { term: 'grid fallback', def: 'for shapes that will not decompose: overlay a fine square mesh and sum $y^2$ per cell — how the L-section\u2019s 7,830,000 mm⁴ base value was verified before the part-sum was trusted.' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the rectangle register', latex: 'I_x = \\frac{b h^3}{12} \\quad \\text{(centroidal)}, \\qquad I_{\\text{base}} = \\frac{b h^3}{3}', note: 'one rectangle, two axes: 58,320,000 and 233,280,000 mm⁴ at b = 120, h = 180 — the h is always the dimension PERPENDICULAR to the axis.' },
  { kind: 'formula', name: 'the parallel-axis theorem', latex: 'I = \\bar{I} + A d^2', note: 'the bridge from any centroidal value to any parallel axis; the shift for the 120 × 180 walk is 21,600 × 90² = 174,960,000 mm⁴, exact.' },
  { kind: 'formula', name: 'the radius of gyration', latex: 'k = \\sqrt{I/A}, \\qquad I = A k^2', note: 'the T-section reads k = 151.547572 mm about the base (k² = 22,966.667 mm²) and 60.254765 mm about its centroid (k² = 3,630.637 mm²).' },
  { kind: 'formula', name: 'the circular family', latex: 'I_x = I_y = \\frac{\\pi r^4}{4}, \\qquad J = \\frac{\\pi r^4}{2}', note: 'at r = 70: 18,857,409.903173 and 37,714,819.806345 mm⁴; the semicircle about its diameter is the honest half, πr⁴/8 = 9,428,704.951586 mm⁴.' },
  { kind: 'formula', name: 'the quarter-circle and its shift', latex: 'I_{\\text{edge}} = \\frac{\\pi r^4}{16}, \\qquad A \\bar{x}^2 = \\frac{4 r^4}{9 \\pi}', note: 'r = 90: edge 12,882,493.375127 minus shift 9,281,916.281119 (29,160,000/π) leaves the centroidal 3,600,577.094007 mm⁴.' },
  { kind: 'formula', name: 'the subtraction law', latex: 'I = \\frac{\\pi (R^4 - r^4)}{4} \\quad \\text{(annulus)}, \\qquad I = I_{\\text{outer}} - I_{\\text{inner}}', note: 'concentric holes leave whole: the hollow box 23,040,000 − 5,120,000 = 17,920,000; the annulus R = 90, r = 50 prices 46,621,234.979273 mm⁴.' },
  { kind: 'formula', name: 'the triangle pair', latex: 'I_{\\text{base}} = \\frac{b h^3}{12}, \\qquad \\bar{I} = \\frac{b h^3}{36}', note: 'b = 150, h = 120: 21,600,000 about the base, 7,200,000 centroidal, PA closure 9,000 × 40² = 14,400,000 with d = h/3.' },
  { kind: 'formula', name: 'the composite part-sum', latex: 'I = \\sum_i \\left( \\bar{I}_i + A_i d_i^2 \\right)', note: 'every row anchored at its own centroid first: the T-section about the base sums 205,800,000 + 49,130,000 = 254,930,000 mm⁴ exact.' },
]

/* ================= QUIZ ================= */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check the register', items: [
    { q: 'A patch of area is moved twice as far from the axis. Its vote in the second moment grows by —',
      options: [
        'a factor of 2 — distance enters linearly, as in the first moment',
        'a factor of 4 — the weighting is the SQUARE of the distance, so doubling the distance quadruples the vote',
        'a factor of 8 — area and distance both double',
        'nothing — the vote depends only on the patch\u2019s area',
      ], answer: 1,
      explain: 'The definition $I = \\int y^2\\,dA$ weights every strip by the square of its distance: at twice the distance the patch votes 2² = 4 times as hard, and ten times as far votes a hundred times as hard. The linear first-moment weighting of lesson 5.1 is exactly what changed between the two lessons, and the squaring is precisely what beam bending demands, since bending moment scales with distance times stress — distance squared all told.' },
    { q: 'In the derivation of $I = \\bar{I} + A d^2$, the middle term $2d \\int y_c\\,dA$ vanishes because —',
      options: [
        'd is zero for centroidal axes',
        'the area A is symmetric about every axis',
        'the integral of y² over a closed shape is always zero',
        '$\\int y_c\\,dA$ is the first moment about the centroidal axis, and it is zero there by the very definition of the centroid',
      ], answer: 3,
      explain: 'The cross-term dies on the defining property of lesson 5.1: the first moment of area about the axis through the balance point is zero. That is why the theorem demands ONE of the two axes be centroidal — bridge between two non-centroidal parallels and the middle term refuses to die, the shift double-counts, and the composite table corrupts. The other options confuse the axis separation d with the vanishing integral, and symmetry is neither assumed nor needed.' },
    { q: 'The T-section\u2019s flange row needs its shift to the base. The honest d is —',
      options: [
        '170 mm — the flange\u2019s bottom edge to the base, since the metal starts there',
        '200 mm — the flange\u2019s top edge, the farthest fibre',
        '185 mm — the flange\u2019s own CENTROID to the base, because Ī is taken about the centroidal axis',
        '139.054054 mm — the composite centroid, quoted raw',
      ], answer: 2,
      explain: 'The parallel-axis shift always measures centroid-to-axis: the row\u2019s Ī = 450,000 lives on the flange\u2019s own centroidal axis at 185 mm, so the bridge carries 6,000 × 185² = 205,350,000. The edge distance 170 under-prices the row by 3,450,000 mm⁴ — the classic double-count this chapter\u2019s engine caught in its own first draft — and the between-ness check (85 ≤ 139.054054 ≤ 185) is the free audit that catches the slip before it ships.' },
    { q: 'A table quotes k = 151.547572 mm for the T-section about its base. The reading is —',
      options: [
        'the self-distance: $k^2 = I/A = 22{,}966.667$ mm², the offset at which all 11,100 mm² concentrated would reproduce the same I',
        'the section\u2019s radius, quoted to 6 decimals',
        'the distance from the base to the composite centroid — that is ȳ\u2019s job',
        'the distance from the base to the farthest fibre',
      ], answer: 0,
      explain: 'k = √(I/A) is the area\u2019s self-distance: squeeze 11,100 mm² onto a line 151.547572 mm above the base and A k² reproduces 254,930,000 mm⁴ exactly. The centroid\u2019s height is 139.054054 mm — a different number with a different meaning, and confusing the two is precisely why honest tables label the AXIS with every k: about the centroid the same shape reads k = 60.254765 mm, a factor of two and a half smaller on identical metal.' },
    { q: 'The hollow box (160 × 120 outer, 120 × 80 inner) prices 17,920,000 mm⁴ with NO shift terms because —',
      options: [
        'rectangles never need shift terms',
        'the hole\u2019s area is small enough to ignore its offset',
        'the shift terms were already inside bh³/12',
        'the hole is concentric — its centroidal axis COINCIDES with the host\u2019s, so the subtraction is whole: 23,040,000 − 5,120,000, each quoted on the SAME shared axis',
      ], answer: 3,
      explain: 'The subtraction law needs coincident axes, not rectangles: with the hole concentric, both rows ride the same centroidal axis and every shift is zero, so the hole leaves whole. An OFF-centre drilled plate must carry minus the hole\u2019s OWN Ī AND minus its shift A d² from the hole\u2019s centroid to the section\u2019s — forget that shift and the subtraction-law corruption is exact, the twin of lesson 5.1\u2019s negative-area slip. Rectangles need shifts like everyone else (the T-section\u2019s rows are shifted rectangles).' },
  ] },
]

/* ================= EXERCISES ================= */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Work the register', sets: [
    { level: 'L1', questions: [
      { q: 'Ex1 — the rectangle R1: 120 mm wide, 180 mm tall. Price its Ix about the horizontal centroidal axis by the register, then confirm it by carrying the integration yourself.', solution: [
        'Sol. The register first, the strips second — they must agree.',
        'Now, the register: I = bh³/12 = 120 × 180³/12 = 120 × 5,832,000/12 = 58,320,000 mm⁴.',
        'Then, the strips: $I = \\int_{-90}^{90} y^2 \\times 120\\,dy = 120 \\left[ y^3/3 \\right]_{-90}^{90} = 120 \\times (243{,}000 + 243{,}000)/3 = 58{,}320{,}000$ mm⁴.',
        'So, register and integration agree to the last digit — the rectangle\u2019s uniform width makes the integral pure polynomial work.',
        'Hence, Ix = 58,320,000 mm⁴, and the vertical-axis reading for contrast is 120³ × 180/12 = 25,920,000 mm⁴ — the h is the dimension perpendicular to the axis.',
      ], answer: 'Ix = 58,320,000 mm⁴ about the horizontal centroidal axis (25,920,000 about the vertical)' },
      { q: 'Ex2 — the same rectangle about its BASE edge. Price I by the register, then close the parallel-axis walk: what is A·d²?', solution: [
        'Sol. Two axes, one rectangle, one bridge.',
        'Now, the base register: I = bh³/3 = 120 × 5,832,000/3 = 233,280,000 mm⁴.',
        'Then, the walk: I_base − Ī = 233,280,000 − 58,320,000 = 174,960,000 mm⁴.',
        'So, the theorem demands that gap equal A d² with A = 120 × 180 = 21,600 mm² and d = 90 mm: 21,600 × 8,100 = 174,960,000 mm⁴ — exact.',
        'Hence, the shift is the whole area carried once through d²: 174,960,000 mm⁴, and the two registers reconcile with no rounding anywhere.',
      ], answer: 'I_base = 233,280,000 mm⁴; the shift A·d² = 174,960,000 mm⁴ exact' },
      { q: 'Ex3 — the hollow box: 160 × 120 outside, 120 × 80 inside, holes concentric. Price Ix about the common centroidal axis.', solution: [
        'Sol. The subtraction law: concentric holes leave whole.',
        'Now, the outer register: 160 × 120³/12 = 160 × 1,728,000/12 = 23,040,000 mm⁴.',
        'Then, the inner register: 120 × 80³/12 = 120 × 512,000/12 = 5,120,000 mm⁴.',
        'So, with the axes coincident no shift is paid on either row: I = 23,040,000 − 5,120,000 = 17,920,000 mm⁴.',
        'Hence, Ix = 17,920,000 mm⁴ — integer arithmetic end to end, the cleanest number in the register.',
        'The figure prices both rows and the subtraction:',
      ].concat([]).slice(0, 5).concat([
        'The figure prices both rows and the subtraction:',
      ]), answer: 'Ix = 17,920,000 mm⁴ by whole subtraction on shared axes',
        figures: [{ caption: 'the Ex3 hollow box — outer 23,040,000 minus inner 5,120,000 on shared centroidal axes leaves 17,920,000 mm⁴', svg: mech5CEx3Fig() }] },
    ] },
    { level: 'L2', questions: [
      { q: 'Ex4 — the chapter T-section (flange 200 × 30 on web 30 × 170). Price Ix about the BASE axis by parts.', solution: [
        'Sol. Each part: its own register plus the shift down to the base.',
        'Now, the flange row: Ī = 200 × 30³/12 = 450,000; shift 6,000 × 185² = 205,350,000; row 205,800,000 mm⁴.',
        'Then, the web row: the web stands on the base (y = 0 to 170), so bh³/3 applies directly: 30 × 170³/3 = 49,130,000 mm⁴.',
        'So, the base-axis sum: 205,800,000 + 49,130,000 = 254,930,000 mm⁴ — EXACT, integer rows.',
        'Hence, Ix(base) = 254,930,000 mm⁴; the figure lays out both rows.',
      ], answer: 'Ix(base) = 254,930,000 mm⁴ exact (flange 205,800,000 + web 49,130,000)',
        figures: [{ caption: 'the Ex4 T-section rows about the base — flange 450,000 + 6,000·185², web 30·170³/3, the integer sum 254,930,000 mm⁴', svg: mech5CEx4Fig() }] },
      { q: 'Ex5 — the same T-section about its own centroidal axis (ȳ = 139.054054 mm). Run the part-sum AND the cross-route audit.', solution: [
        'Sol. Two routes, one truth, one part in a billion.',
        'Now, the part-sum rows: flange Ī 450,000 plus shift 6,000 × (1700/37)² = 12,666,179.693207; web Ī 12,282,500 plus shift 5,100 × (2000/37)² = 14,901,387.874361.',
        'Then, the sum: 450,000 + 12,666,179.693207 + 12,282,500 + 14,901,387.874361 = 40,300,067.568 mm⁴.',
        'So, the cross-route: I_base − A ȳ² = 254,930,000 − 11,100 × (5145/37)² = 40,300,067.568 mm⁴ — the two independent routes agree to 1e-9.',
        'Hence, Īx(T) = 40,300,067.568 mm⁴, audited; note the web\u2019s centroid sits BELOW the composite centroid and the squared distance does not care.',
      ], answer: 'Īx(T) = 40,300,067.568 mm⁴ by both routes (agreement 1e-9)' },
      { q: 'Ex6 — the T-section\u2019s radii of gyration about BOTH axes, and the k² readings.', solution: [
        'Sol. k = √(I/A), twice — once per axis.',
        'Now, about the base: k² = I/A = 254,930,000/11,100 = 22,966.667 mm², so k = 151.547572 mm.',
        'Then, about the centroid: k² = 40,300,067.568/11,100 = 3,630.637 mm², so k = 60.254765 mm.',
        'So, the back-solve check: I = A k² = 11,100 × 22,966.667 = 254,930,000 mm⁴ — the identity runs both ways.',
        'Hence, the two self-distances 151.547572 and 60.254765 mm differ by a factor of two and a half on the SAME metal — k is a property of the shape-AXIS pair.',
      ], answer: 'k(base) = 151.547572 mm, k(centroid) = 60.254765 mm; I = A k² closes exactly' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex7 — the disc r = 70. Price Ix about a diameter, the polar moment J, and the semicircle\u2019s I about its flat diameter.', solution: [
        'Sol. The circular family, three registers one radius.',
        'Now, the diameter register: Ix = πr⁴/4 = π × 24,010,000/4 = 18,857,409.903173 mm⁴.',
        'Then, the polar: J = πr⁴/2 = 37,714,819.806345 mm⁴ — exactly double, because J = Ix + Iy and the mirror law makes Ix = Iy.',
        'So, the semicircle about its flat: cut the disc register in half — πr⁴/8 = 9,428,704.951586 mm⁴, the diameter still an edge axis with no shift paid.',
        'Hence, 18,857,409.903173 / 37,714,819.806345 / 9,428,704.951586 mm⁴ — the shaft\u2019s torsional stiffness lives in the middle one.',
      ], answer: 'Ix = 18,857,409.903173 mm⁴; J = 37,714,819.806345 mm⁴; semicircle 9,428,704.951586 mm⁴' },
      { q: 'Ex8 — the quarter-circle r = 90 about its edge axes, then about its own centroid. Price both, with the shift named.', solution: [
        'Sol. Edge register, shift, remainder — the full parallel-axis walk.',
        'Now, the edge register: I = πr⁴/16 = π × 65,610,000/16 = 12,882,493.375127 mm⁴.',
        'Then, the shift: the centroid sits 4r/3π = 38.197186 mm from each edge, A = 2,025π mm², so A x̄² = 29,160,000/π = 9,281,916.281119 mm⁴ — the π cancels.',
        'So, the centroidal value: 12,882,493.375127 − 9,281,916.281119 = 3,600,577.094007 mm⁴.',
        'Hence, more than seventy per cent of the edge reading was pure shift — the quarter\u2019s area crowds its corner, and the walk prices that crowding exactly.',
      ], answer: 'edge 12,882,493.375127; shift 9,281,916.281119; centroidal 3,600,577.094007 mm⁴' },
    ] },
    { level: 'L4', questions: [
      { q: 'Ex9 — three plates on one base line: two uprights 40 × 120 (y = 0 to 120) and a plank 160 × 30 standing between them on the same datum (y = 0 to 30). Price Ix about the base by the all-parts bh³/3 register.', solution: [
        'Sol. Every part\u2019s own bottom edge sits ON the axis — the register bh³/3 applies to all three, no shifts anywhere.',
        'Now, each upright: 40 × 120³/3 = 40 × 1,728,000/3 = 23,040,000 mm⁴.',
        'Then, the plank: 160 × 30³/3 = 160 × 27,000/3 = 1,440,000 mm⁴.',
        'So, the sum: 2 × 23,040,000 + 1,440,000 = 47,520,000 mm⁴.',
        'Hence, Ix(base) = 47,520,000 mm⁴ — the exam-standard drill where the common-axis register retires every shift term at once.',
      ], answer: 'Ix(base) = 47,520,000 mm⁴ exact (two uprights 23,040,000 each + plank 1,440,000)' },
      { q: 'Ex10 — the L-section (5.1\u2019s geometry: foot 90 × 30 along the base, leg 30 wide × 60 standing on the foot\u2019s left). Price Ix about the base, then close the PA walk to its centroidal axis (ȳ = 33 mm).', solution: [
        'Sol. The foot rides the axis; the leg pays its shift through the foot.',
        'Now, the foot: 90 × 30³/3 = 810,000 mm⁴ (bottom edge on the axis).',
        'Then, the leg (y = 30 to 90, width 30): $\\int_{30}^{90} 30 y^2\\,dy = 30 (90^3 - 30^3)/3 = 7{,}020{,}000$ mm⁴ — equivalently its own 30 × 60³/12 = 540,000 plus the shift 1,800 × 60² = 6,480,000.',
        'So, the base value: 810,000 + 7,020,000 = 7,830,000 mm⁴ — grid-verified before the part-sum was trusted.',
        'Hence, the walk closes: I_c = I_base − A ȳ² = 7,830,000 − 4,500 × 33² = 7,830,000 − 4,900,500 = 2,929,500 mm⁴.',
      ], answer: 'Ix(base) = 7,830,000 mm⁴; centroidal 2,929,500 mm⁴ via A·ȳ² = 4,900,500' },
    ] },
    { level: 'L5', questions: [
      { q: 'Ex11 — the annulus R = 90, r = 50 (a bored shaft section). Price Ix about its centroidal axis and state the subtraction law you used.', solution: [
        'Sol. Concentric circles, one subtraction, π survives.',
        'Now, the law: I = π(R⁴ − r⁴)/4 — both circles share the centroidal axis, so the bore leaves whole.',
        'Then, the arithmetic: R⁴ = 65,610,000; r⁴ = 6,250,000; the difference 59,360,000.',
        'So, I = π × 59,360,000/4 = π × 14,840,000 = 46,621,234.979273 mm⁴.',
        'Hence, the annulus registers 46,621,234.979273 mm⁴ — the π survives because the radii do not cancel, and the 6-dp string is the engine\u2019s own.',
      ], answer: 'Ix = 46,621,234.979273 mm⁴ = π(90⁴ − 50⁴)/4' },
      { q: 'Ex12 — the triangle b = 150, h = 120. Price I about its base edge AND about its own centroidal axis, then close the parallel-axis walk.', solution: [
        'Sol. The triangle wears the SAME base fraction as the rectangle — and a different centroidal one.',
        'Now, the base register: I = bh³/12 = 150 × 1,728,000/12 = 21,600,000 mm⁴.',
        'Then, the centroidal register: Ī = bh³/36 = 150 × 1,728,000/36 = 7,200,000 mm⁴.',
        'So, the walk: I_base − Ī = 14,400,000, and the theorem demands A d² with A = 9,000 mm² and d = h/3 = 40 mm: 9,000 × 1,600 = 14,400,000 — exact.',
        'Hence, 21,600,000 and 7,200,000 mm⁴, closed by 14,400,000 — the narrowing width cancels the shifting centroid in the base integral, which is why the fraction matches the rectangle\u2019s.',
      ], answer: 'base 21,600,000; centroidal 7,200,000; closure A·d² = 9,000 × 40² = 14,400,000 mm⁴' },
    ] },
    { level: 'L6', questions: [
      { q: 'Ex13 — the I-beam: two flanges 120 × 20 and a web 20 × 160 (overall depth 200, doubly symmetric). Price Ix about the horizontal centroidal axis, compare against the solid 120 × 200 block, and read both radii of gyration.', solution: [
        'Sol. The whole method in one section: three rows, shifts dominating, one subtraction-free sum.',
        'Now, each flange: own 120 × 20³/12 = 80,000 plus shift 2,400 × 90² = 19,440,000 → row 19,520,000 mm⁴.',
        'Then, the web: naked 20 × 160³/12 = 6,826,666.666667 mm⁴ — no shift, the web\u2019s centroid rides the section\u2019s.',
        'So, the section: 2 × 19,520,000 + 6,826,666.666667 = 45,866,666.666667 mm⁴ against the solid block\u2019s 120 × 200³/12 = 80,000,000.',
        'Hence, the I-shape carries 57 per cent of the stiffness on one third of the area (8,000 against 24,000 mm²): k_I = √(45,866,666.666667/8,000) = 75.719 mm against k_solid = 57.735 mm — spread the area, raise the self-distance, buy bending stiffness with less metal.',
      ], answer: 'Ix = 45,866,666.666667 mm⁴ (57% of the solid block on 33% of the area); k = 75.719 vs 57.735 mm' },
    ] },
  ] },
]

export const lessonMech503: Lesson = {
  id: 'mech-moments-of-inertia-parallel-axis',
  number: '5.3',
  title: 'Moments of Inertia and the Parallel-Axis Theorem',
  concepts: [
    'second moment of area',
    'moment of inertia',
    'parallel-axis theorem',
    'radius of gyration',
    'polar moment of inertia',
    'composite section',
    'centroidal axis',
  ],
  objectives: [
    'Define the second moment of area $\\int y^2\\,dA$ (units mm⁴) and prove the rectangle\u2019s two registers by strips: bh³/12 = 58,320,000 mm⁴ centroidal and bh³/3 = 233,280,000 mm⁴ about the base at b = 120, h = 180',
    'Derive the parallel-axis theorem I = Ī + A·d² with the middle term\u2019s vanishing priced honestly, and run the walk both directions on R1: the shift A·d² = 21,600 × 90² = 174,960,000 mm⁴ exact',
    'Assemble the chapter T-section by parts — about the base 205,800,000 + 49,130,000 = 254,930,000 mm⁴ exact; about the centroid 40,300,067.568 mm⁴ with the cross-route audit agreeing to 1e-9 — and survive the double-count caution (d is centroid-to-axis, 185 never 170)',
    'Read the radius of gyration as the area\u2019s self-distance: k = 151.547572 mm about the base and 60.254765 mm about the centroid, with k² = I/A = 22,966.667 and 3,630.637 mm²',
    'Quote the circular family at r = 70 — πr⁴/4 = 18,857,409.903173, J = πr⁴/2 = 37,714,819.806345, semicircle about the diameter 9,428,704.951586 mm⁴ — and the quarter-circle r = 90\u2019s shift walk (12,882,493.375127 − 9,281,916.281119 → 3,600,577.094007)',
    'Apply the subtraction law where it is honest (the hollow box\u2019s 17,920,000 and the annulus\u2019s 46,621,234.979273 mm⁴) and the all-parts bh³/3 drill where every bottom edge rides the axis (47,520,000), closing on the I-beam\u2019s 45,866,666.666667 mm⁴ at one third of the solid block\u2019s area',
  ],
  prerequisites: ['mech-centroids-by-composite-parts', 'mech-moments-couples-and-their-algebra'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    ...openingBlocks,
    ...sec1Blocks,
    ...sec2Blocks,
    ...sec3Blocks,
    ...sec4Blocks,
    ...sec5Blocks,
    ...sec5FigBlocks,
    ...sec6Blocks,
    ...sec7Blocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}
