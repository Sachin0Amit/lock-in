import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — teal family,        */
/* hue-shifted to the prisms-and-cylinders chapter)                    */
/* ------------------------------------------------------------------ */
const c102 = {
  ink: '#4c1d95', // primary text — deep violet ink
  mid: '#0f766e', // mid teal — axes, shapes, structure
  teal: '#0e7490', // captions, secondary structure, slice shading
  amber: '#b45309', // sums, push arrows, key values
  orange: '#c2410c', // ticks, highlights, diagonals
  red: '#b91c1c', // right angles, warnings, the impossible ✗
  green: '#15803d', // verdicts, equal-volume stamps
  panel: '#ccfbf1', // teal tinted fill
  panel2: '#fef9c3', // amber tinted fill
  sep: '#99f6e4', // light separators (bar fills)
  faint: '#5eead4', // faint arcs, dashed copies
  white: '#ffffff',
  paper: '#f0fdfa',
}
const f102 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* geo102 SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const geo102Txt = (
  x: number, y: number, s: string,
  size = 13, color = c102.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo102Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c102.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo102Dot = (x: number, y: number, color = c102.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo102Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo102Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo102Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill = 'none', fillOp = 0, stroke = c102.mid, sw = 2.4, dash = '',
): string =>
  `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo102Circ = (cx: number, cy: number, r: number, color = c102.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo102RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c102.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead at (x, y) pointing along deg (screen degrees, 0 = east) */
const geo102Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** svg wrapper: role="img" + <title> + <desc>, plain text only, minus = U+2212 */
const geo102Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — the prism push (base + translated copies → solid,  */
/* right vs oblique pair). Same trapezoid base in both panels.         */
/* ------------------------------------------------------------------ */
const geo102FigB1 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(330, 20, 'THE PUSH: ONE FLAT BASE, TWO SOLIDS', 13, c102.ink, 'middle', '700'))
  // divider
  parts.push(geo102Line(330, 36, 330, 258, c102.sep, 1.6, '4 5'))
  // panel A: the right push (straight up)
  parts.push(geo102Txt(148, 46, 'A. the perpendicular push', 12, c102.mid, 'middle', '700'))
  const bA: Array<[number, number]> = [[70, 228], [180, 228], [215, 196], [105, 196]]
  const up = 88
  const tA: Array<[number, number]> = bA.map((p) => [p[0], p[1] - up] as [number, number])
  for (const p of bA) parts.push(geo102Line(p[0], p[1], p[0], p[1] - up, c102.amber, 2.2))
  parts.push(geo102Poly(tA, c102.white, 0.65, c102.teal, 2.2, '5 4'))
  parts.push(geo102Poly(bA, c102.panel, 0.95, c102.mid, 2.6))
  parts.push(geo102Txt(142, 250, 'the base region', 11.5, c102.ink))
  parts.push(geo102Txt(142, 122, 'copies at every height', 10.5, c102.teal))
  parts.push(geo102Line(238, 228, 238, 140, c102.amber, 1.8))
  parts.push(geo102Head(238, 140, -90, c102.amber, 7), geo102Head(238, 228, 90, c102.amber, 7))
  parts.push(geo102Txt(248, 188, 'height h', 11, c102.amber, 'start'))
  parts.push(geo102Txt(148, 267, 'right prism: every copy sits', 11.5, c102.mid))
  parts.push(geo102Txt(148, 282, 'directly above the base', 11.5, c102.mid))
  // panel B: the oblique push (tilted)
  parts.push(geo102Txt(502, 46, 'B. the tilted push', 12, c102.mid, 'middle', '700'))
  const bB: Array<[number, number]> = [[410, 228], [520, 228], [555, 196], [445, 196]]
  const dx = 46, dy = 78
  const tB: Array<[number, number]> = bB.map((p) => [p[0] + dx, p[1] - dy] as [number, number])
  for (const p of bB) parts.push(geo102Line(p[0], p[1], p[0] + dx, p[1] - dy, c102.amber, 2.2))
  parts.push(geo102Poly(tB, c102.white, 0.65, c102.teal, 2.2, '5 4'))
  parts.push(geo102Poly(bB, c102.panel, 0.95, c102.mid, 2.6))
  parts.push(geo102Txt(492, 250, 'the same base region', 11.5, c102.ink))
  // perpendicular height marker: vertical from A up to the top plane
  parts.push(geo102Line(410, 228, 410, 150, c102.teal, 1.8, '4 4'))
  parts.push(geo102RA(410, 228, -1, 0, 0, -1, 9, c102.red))
  parts.push(geo102Txt(402, 194, 'h', 11, c102.teal, 'end'))
  parts.push(geo102Txt(546, 106, 'the push (slant)', 10.5, c102.amber, 'middle'))
  parts.push(geo102Txt(502, 267, 'oblique prism: copies slide sideways', 11.5, c102.mid))
  parts.push(geo102Txt(502, 282, 'same base, same height', 11.5, c102.mid))
  return geo102Svg(660, 288, 'The push that builds a prism: perpendicular versus tilted', 'One trapezoid base is pushed along a line. Pushed straight up it builds a right prism; pushed at a tilt it builds an oblique prism with the same base and the same perpendicular height.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — the triangular prism net: rectangles 3×10, 4×10,   */
/* 5×10 plus two 3-4-5 caps. True to scale: u = 13 px per cm.          */
/* ------------------------------------------------------------------ */
const geo102FigB2 = (): string => {
  const parts: string[] = []
  const u = 13
  const w3 = 3 * u, w4 = 4 * u, w5 = 5 * u // 39, 52, 65
  const hh = 10 * u // 130
  const x0 = 95, yT = 100, yB = yT + hh // row top 100, bottom 230
  parts.push(geo102Txt(200, 20, 'THE 3-4-5 PRISM, UNFOLDED', 13, c102.ink, 'middle', '700'))
  // the three lateral rectangles
  parts.push(geo102Rect(x0, yT, w3, hh, c102.panel, 0.55, c102.mid, 2.4))
  parts.push(geo102Rect(x0 + w3, yT, w4, hh, c102.panel, 0.55, c102.mid, 2.4))
  parts.push(geo102Rect(x0 + w3 + w4, yT, w5, hh, c102.panel2, 0.75, c102.orange, 2.4))
  // fold lines
  parts.push(geo102Line(x0 + w3, yT, x0 + w3, yB, c102.sep, 1.6, '4 4'))
  parts.push(geo102Line(x0 + w3 + w4, yT, x0 + w3 + w4, yB, c102.sep, 1.6, '4 4'))
  // top cap on rect 3: right angle at (x0, yT), legs 39 (along edge) and 52 (up)
  const capT: Array<[number, number]> = [[x0, yT], [x0 + w3, yT], [x0, yT - w4]]
  parts.push(geo102Poly(capT, c102.white, 0.9, c102.teal, 2.4))
  parts.push(geo102RA(x0, yT, 1, 0, 0, -1, 9, c102.red))
  // bottom cap on rect 4: attached along its 52-wide bottom edge, right angle at (186, 230)
  const x4r = x0 + w3 + w4
  const capB: Array<[number, number]> = [[x0 + w3, yB], [x4r, yB], [x4r, yB + w3]]
  parts.push(geo102Poly(capB, c102.white, 0.9, c102.teal, 2.4))
  parts.push(geo102RA(x4r, yB, -1, 0, 0, 1, 9, c102.red))
  // width labels on free edges
  parts.push(geo102Txt(x0 + w3 / 2, yB + 16, '3 cm', 11, c102.ink))
  parts.push(geo102Txt(x0 + w3 + w4 / 2, yT - 8, '4 cm', 11, c102.ink))
  parts.push(geo102Txt(x0 + w3 + w4 + w5 / 2, yT - 8, '5 cm', 11, c102.ink))
  // cap area labels
  parts.push(geo102Txt(84, 74, '6 cm²', 9.5, c102.teal, 'end'))
  parts.push(geo102Txt(210, 252, '6 cm²', 9.5, c102.teal, 'start'))
  // face areas inside the rectangles
  parts.push(geo102Txt(x0 + w3 / 2, 172, '30', 13, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(x0 + w3 / 2, 187, 'cm²', 9.5, c102.ink))
  parts.push(geo102Txt(x0 + w3 + w4 / 2, 172, '40', 13, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(x0 + w3 + w4 / 2, 187, 'cm²', 9.5, c102.ink))
  parts.push(geo102Txt(x0 + w3 + w4 + w5 / 2, 172, '50', 13, c102.orange, 'middle', '700'))
  parts.push(geo102Txt(x0 + w3 + w4 + w5 / 2, 187, 'cm²', 9.5, c102.orange))
  // height arrow
  parts.push(geo102Line(259, yT, 259, yB, c102.amber, 1.8))
  parts.push(geo102Head(259, yT, -90, c102.amber, 7), geo102Head(259, yB, 90, c102.amber, 7))
  parts.push(geo102Txt(267, 168, 'h = 10 cm', 11, c102.amber, 'start'))
  // the census lines
  parts.push(geo102Txt(175, 302, 'lateral band: 30 + 40 + 50 = 120 cm²', 11.5, c102.mid, 'middle', '700'))
  parts.push(geo102Txt(175, 322, 'two caps: 6 + 6 = 12 cm², so TSA = 120 + 12 = 132 cm²', 11.5, c102.ink))
  parts.push(geo102Txt(175, 342, 'volume: cap area 6 × 10 = 60 cm³', 11.5, c102.teal))
  return geo102Svg(400, 356, 'The net of the 3-4-5 triangular prism, true to scale', 'Three rectangles 3 by 10, 4 by 10 and 5 by 10 form the lateral band; the two 3-4-5 caps carry 6 square cm each. The census reads volume 60, lateral area 120, total area 132.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the unrolled label: rectangle 2πr × h wrapping a   */
/* r = 7 circle, true to scale: s = 9 px/unit → r = 63 px, wrap 395.8. */
/* ------------------------------------------------------------------ */
const geo102FigB3 = (): string => {
  const parts: string[] = []
  const s = 9
  const R = 7 * s // 63
  const W = 14 * Math.PI * s // 395.84
  const H = 10 * s // 90
  const rx0 = 250, ry0 = 55
  parts.push(geo102Txt(340, 18, 'THE UNROLLED LABEL — TRUE TO SCALE', 13, c102.ink, 'middle', '700'))
  // left: the cylinder r = 7, h = 10
  parts.push(geo102Ell(105, 60, R, 17, c102.panel, 0.5, c102.orange, 2.6))
  parts.push(geo102Ell(105, 150, R, 17, '', 0, c102.mid, 2.2, '5 4'))
  parts.push(geo102Line(105 - R, 60, 105 - R, 150, c102.mid, 2.4))
  parts.push(geo102Line(105 + R, 60, 105 + R, 150, c102.mid, 2.4))
  parts.push(geo102Line(105, 60, 105 + R, 60, c102.orange, 2))
  parts.push(geo102Dot(105, 60, c102.orange, 3.5))
  parts.push(geo102Txt(136, 26, 'r = 7', 11.5, c102.orange))
  parts.push(geo102Line(190, 60, 190, 150, c102.amber, 1.8))
  parts.push(geo102Head(190, 60, -90, c102.amber, 7), geo102Head(190, 150, 90, c102.amber, 7))
  parts.push(geo102Txt(198, 108, 'h = 10', 11, c102.amber, 'start'))
  parts.push(geo102Txt(105, 184, 'the rim: 2πr = 14π ≈ 43.98', 10.5, c102.orange))
  parts.push(geo102Txt(105, 200, 'wraps once, exactly', 10.5, c102.teal))
  // arrow to the flat label
  parts.push(geo102Line(216, 110, 244, 110, c102.amber, 2))
  parts.push(geo102Head(244, 110, 0, c102.amber, 8))
  // right: the flat label rectangle 395.8 × 90
  parts.push(geo102Rect(rx0, ry0, W, H, c102.panel, 0.75, c102.mid, 2.4))
  parts.push(geo102Line(rx0 + 2, ry0 - 8, rx0 + 2, ry0 + 8, c102.ink, 1.6))
  parts.push(geo102Line(rx0 + W - 2, ry0 - 8, rx0 + W - 2, ry0 + 8, c102.ink, 1.6))
  parts.push(geo102Txt(rx0 + W / 2, 40, '2πr = 14π ≈ 43.98  (one full wrap)', 11.5, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(rx0 + W / 2, 106, 'CSA = 2πr × h = 2πrh', 12.5, c102.mid, 'middle', '700'))
  parts.push(geo102Txt(rx0 + W - 8, 132, 'h = 10', 11, c102.amber, 'end'))
  // width bracket below
  parts.push(geo102Line(rx0, 160, rx0 + W, 160, c102.amber, 1.8))
  parts.push(geo102Head(rx0, 160, 180, c102.amber, 7), geo102Head(rx0 + W, 160, 0, c102.amber, 7))
  parts.push(geo102Txt(rx0 + W / 2, 178, 'width 43.98 units at the same 9 px/unit as the radius above', 10.5, c102.amber))
  parts.push(geo102Txt(340, 214, 'one sheet of paper, two shapes: rolled it is the curved band, flat it is a rectangle', 11.5, c102.teal))
  return geo102Svg(680, 232, 'The cylinder label unrolled, true to scale', 'A r = 7 cylinder of height 10 with its rim marked; the same rim flattened is a rectangle of width 14π ≈ 43.98 and height 10, drawn at the same 9 px per unit scale as the radius 63 px.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the two-Pythagoras diagonal machine on the         */
/* 12 × 9 × 8 room: floor diagonal 15, then vertical 15-8-17.          */
/* Projection: width 12 → 108 px along x; depth 9 → (−48, −36);        */
/* height 8 → 72 px up.                                                */
/* ------------------------------------------------------------------ */
const geo102FigB4 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(250, 18, 'THE DIAGONAL MACHINE: PYTHAGORAS, TWICE', 13, c102.ink, 'middle', '700'))
  const A: [number, number] = [160, 218]
  const B: [number, number] = [268, 218]
  const C: [number, number] = [220, 182]
  const D: [number, number] = [112, 182]
  const up = 72
  const A2: [number, number] = [A[0], A[1] - up]
  const B2: [number, number] = [B[0], B[1] - up]
  const C2: [number, number] = [C[0], C[1] - up]
  const D2: [number, number] = [D[0], D[1] - up]
  // hidden edges (through the back corner D)
  parts.push(geo102Line(A[0], A[1], D[0], D[1], c102.mid, 1.8, '4 4'))
  parts.push(geo102Line(D[0], D[1], C[0], C[1], c102.mid, 1.8, '4 4'))
  parts.push(geo102Line(D[0], D[1], D2[0], D2[1], c102.mid, 1.8, '4 4'))
  // visible edges
  parts.push(geo102Line(A[0], A[1], B[0], B[1], c102.mid, 2.4))
  parts.push(geo102Line(B[0], B[1], C[0], C[1], c102.mid, 2.4))
  parts.push(geo102Line(C[0], C[1], C2[0], C2[1], c102.mid, 2.4))
  parts.push(geo102Line(B[0], B[1], B2[0], B2[1], c102.mid, 2.4))
  parts.push(geo102Line(A[0], A[1], A2[0], A2[1], c102.mid, 2.4))
  parts.push(geo102Line(A2[0], A2[1], B2[0], B2[1], c102.mid, 2.4))
  parts.push(geo102Line(B2[0], B2[1], C2[0], C2[1], c102.mid, 2.4))
  parts.push(geo102Line(C2[0], C2[1], D2[0], D2[1], c102.mid, 2.4))
  parts.push(geo102Line(D2[0], D2[1], A2[0], A2[1], c102.mid, 2.4))
  // featured segments: floor diagonal, then body diagonal
  parts.push(geo102Line(A[0], A[1], C[0], C[1], c102.amber, 3.2))
  parts.push(geo102Line(A[0], A[1], C2[0], C2[1], c102.orange, 3.2))
  // right angles: at B (floor triangle), at C (vertical triangle)
  parts.push(geo102RA(B[0], B[1], -0.8, -0.6, -1, 0, 10, c102.red))
  parts.push(geo102RA(C[0], C[1], -0.857, 0.514, 0, -1, 10, c102.red))
  parts.push(geo102Dot(A[0], A[1], c102.ink, 4), geo102Dot(C[0], C[1], c102.ink, 4), geo102Dot(C2[0], C2[1], c102.ink, 4))
  // labels
  parts.push(geo102Txt(214, 234, '12', 11, c102.ink))
  parts.push(geo102Txt(254, 196, '9', 11, c102.ink, 'start'))
  parts.push(geo102Txt(206, 150, '8', 11, c102.ink, 'end'))
  parts.push(geo102Txt(196, 210, '15', 11.5, c102.amber, 'start', '700'))
  parts.push(geo102Txt(202, 158, '17', 12, c102.orange, 'start', '700'))
  parts.push(geo102Txt(250, 258, 'floor: 12² + 9² = 225 = 15²   →   body: 15² + 8² = 289 = 17²', 11.5, c102.ink, 'middle', '700'))
  return geo102Svg(500, 272, 'Two Pythagoras applications prove the 12-9-8 room diagonal 17', 'A cuboid room 12 by 9 by 8: the amber floor diagonal is 15 by the first Pythagoras, and the orange body diagonal is 17 by the second, closing the vertical triangle with legs 15 and 8.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — the cube a = 4 with its body diagonal a√3.         */
/* Front square 80 px (u = 20), depth offset (−36, −30).               */
/* ------------------------------------------------------------------ */
const geo102FigB5 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(200, 18, 'THE CUBE AND ITS BODY DIAGONAL (a = 4)', 13, c102.ink, 'middle', '700'))
  const A: [number, number] = [150, 212]
  const B: [number, number] = [230, 212]
  const C: [number, number] = [230, 132]
  const D: [number, number] = [150, 132]
  const dd: [number, number] = [-36, -30]
  const A2: [number, number] = [A[0] + dd[0], A[1] + dd[1]]
  const B2: [number, number] = [B[0] + dd[0], B[1] + dd[1]]
  const C2: [number, number] = [C[0] + dd[0], C[1] + dd[1]]
  const D2: [number, number] = [D[0] + dd[0], D[1] + dd[1]]
  // hidden edges at the back-bottom-left corner A2
  parts.push(geo102Line(A[0], A[1], A2[0], A2[1], c102.mid, 1.8, '4 4'))
  parts.push(geo102Line(A2[0], A2[1], B2[0], B2[1], c102.mid, 1.8, '4 4'))
  parts.push(geo102Line(A2[0], A2[1], D2[0], D2[1], c102.mid, 1.8, '4 4'))
  // visible edges
  parts.push(geo102Line(A[0], A[1], B[0], B[1], c102.mid, 2.4))
  parts.push(geo102Line(B[0], B[1], C[0], C[1], c102.mid, 2.4))
  parts.push(geo102Line(C[0], C[1], D[0], D[1], c102.mid, 2.4))
  parts.push(geo102Line(D[0], D[1], A[0], A[1], c102.mid, 2.4))
  parts.push(geo102Line(B[0], B[1], B2[0], B2[1], c102.mid, 2.4))
  parts.push(geo102Line(B2[0], B2[1], C2[0], C2[1], c102.mid, 2.4))
  parts.push(geo102Line(C[0], C[1], C2[0], C2[1], c102.mid, 2.4))
  parts.push(geo102Line(D[0], D[1], D2[0], D2[1], c102.mid, 2.4))
  parts.push(geo102Line(D2[0], D2[1], C2[0], C2[1], c102.mid, 2.4))
  // floor diagonal then body diagonal
  parts.push(geo102Line(A[0], A[1], B2[0], B2[1], c102.teal, 2.4, '6 4'))
  parts.push(geo102Line(A[0], A[1], C2[0], C2[1], c102.orange, 3.2))
  parts.push(geo102Dot(A[0], A[1], c102.ink, 4), geo102Dot(C2[0], C2[1], c102.ink, 4))
  parts.push(geo102Txt(190, 230, 'a = 4', 11, c102.ink))
  parts.push(geo102Txt(180, 205, 'a√2', 10, c102.teal, 'start'))
  parts.push(geo102Txt(204, 148, 'a', 10, c102.ink, 'start'))
  parts.push(geo102Txt(146, 152, 'd = 4√3 ≈ 6.93', 11, c102.orange, 'end', '700'))
  parts.push(geo102Txt(200, 250, 'floor diagonal a√2 first, then body = √(2a² + a²) = a√3, so d² = 3a²', 11, c102.ink))
  return geo102Svg(400, 262, 'The cube a = 4 and its body diagonal 4√3', 'A cube of side 4 drawn in projection: the dashed teal floor diagonal is a√2, and the orange body diagonal closes the vertical triangle to a√3 ≈ 6.93, with d² = 3a².', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the capacity tank: outer 50×40, walls 1 → inner    */
/* 48×38 (top view, u = 6 px/cm) plus a corner zoom at 14 px/cm.       */
/* ------------------------------------------------------------------ */
const geo102FigB6 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(300, 18, 'WHY CAPACITY SUBTRACTS THE WALLS (TOP VIEW)', 13, c102.ink, 'middle', '700'))
  // main tank, u = 6: outer 300 × 240, wall 6 px
  parts.push(geo102Rect(40, 64, 300, 240, c102.panel2, 0.9, c102.ink, 2.4))
  parts.push(geo102Rect(46, 70, 288, 228, c102.white, 1, c102.mid, 2.2))
  parts.push(geo102Txt(190, 56, '50 cm', 11.5, c102.ink, 'middle', '700'))
  parts.push(`<text x="26" y="184" font-family="${f102}" font-size="11.5" fill="${c102.ink}" text-anchor="middle" font-weight="700" transform="rotate(-90 26 184)">40 cm</text>`)
  parts.push(geo102Txt(190, 180, 'inner cavity: 48 × 38', 12, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(190, 198, 'the water only ever touches this', 10, c102.teal))
  parts.push(geo102Line(337, 80, 392, 60, c102.amber, 1.4))
  parts.push(geo102Txt(398, 58, 'wall = 1 cm', 11, c102.amber, 'start', '700'))
  // corner zoom, u = 14 (1 cm = 14 px)
  parts.push(geo102Txt(505, 96, 'the corner, zoomed', 11, c102.teal, 'middle', '700'))
  parts.push(geo102Rect(410, 104, 200, 14, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(596, 118, 14, 122, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(410, 118, 186, 122, c102.panel, 0.6, 'none', 1.2))
  parts.push(geo102Line(410, 104, 610, 104, c102.ink, 2.2))
  parts.push(geo102Line(610, 104, 610, 240, c102.ink, 2.2))
  parts.push(geo102Line(410, 118, 596, 118, c102.mid, 2))
  parts.push(geo102Line(596, 118, 596, 240, c102.mid, 2))
  parts.push(geo102Line(596, 196, 610, 196, c102.red, 2))
  parts.push(geo102Head(596, 196, 180, c102.red, 6), geo102Head(610, 196, 0, c102.red, 6))
  parts.push(geo102Txt(588, 200, '1 cm', 10, c102.red, 'end', '700'))
  parts.push(geo102Txt(505, 180, 'cavity', 11, c102.teal))
  parts.push(geo102Txt(505, 258, '(zoomed: 1 cm = 14 px here, 6 px in the main view)', 10, c102.teal))
  // the three numbers
  parts.push(geo102Txt(320, 332, 'outer volume 60,000 cm³ · cavity 51,072 cm³ ≈ 51.07 L · brick 8,928 cm³', 11.5, c102.ink, 'middle', '700'))
  return geo102Svg(640, 350, 'The tank with walls: outer 50 by 40, inner 48 by 38, top view', 'A tank with outer measure 50 by 40 and 1 cm walls: the inner cavity is 48 by 38, and a zoomed corner shows the 1 cm band. The census: outer 60,000 cubic cm, cavity 51,072, brick 8,928.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — the ratio-law visual: equal radii (2:3) and the    */
/* equal-volume pair (6,2) vs (3,8), both 72π.                         */
/* ------------------------------------------------------------------ */
const geo102FigB7 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(330, 18, 'TWO RATIO LAWS AT A GLANCE', 13, c102.ink, 'middle', '700'))
  parts.push(geo102Line(330, 34, 330, 296, c102.sep, 1.6, '4 5'))
  // panel A: equal radii, heights 4 vs 6 (u = 13)
  parts.push(geo102Txt(165, 42, 'equal radii: V grows as h', 12, c102.mid, 'middle', '700'))
  parts.push(geo102Ell(100, 158, 39, 10, c102.panel, 0.85, c102.mid, 2.2))
  parts.push(geo102Ell(100, 210, 39, 10, '', 0, c102.mid, 2, '5 4'))
  parts.push(geo102Line(61, 158, 61, 210, c102.mid, 2.2))
  parts.push(geo102Line(139, 158, 139, 210, c102.mid, 2.2))
  parts.push(geo102Ell(230, 132, 39, 10, c102.panel, 0.85, c102.mid, 2.2))
  parts.push(geo102Ell(230, 210, 39, 10, '', 0, c102.mid, 2, '5 4'))
  parts.push(geo102Line(191, 132, 191, 210, c102.mid, 2.2))
  parts.push(geo102Line(269, 132, 269, 210, c102.mid, 2.2))
  parts.push(geo102Txt(100, 238, 'r = 3, h = 4', 11, c102.ink))
  parts.push(geo102Txt(100, 254, 'V = 36π ≈ 113.10', 11, c102.amber, 'middle', '700'))
  parts.push(geo102Txt(230, 238, 'r = 3, h = 6', 11, c102.ink))
  parts.push(geo102Txt(230, 254, 'V = 54π ≈ 169.65', 11, c102.amber, 'middle', '700'))
  parts.push(geo102Txt(165, 288, '36π : 54π = 2 : 3 — exactly the height ratio 4 : 6', 11.5, c102.mid, 'middle', '700'))
  // panel B: equal volumes, (6,2) vs (3,8) (u = 10)
  parts.push(geo102Txt(495, 42, 'equal volumes: r²h fixed', 12, c102.mid, 'middle', '700'))
  parts.push(geo102Ell(430, 190, 60, 12, c102.panel, 0.85, c102.teal, 2.2))
  parts.push(geo102Ell(430, 210, 60, 12, '', 0, c102.teal, 2, '5 4'))
  parts.push(geo102Line(370, 190, 370, 210, c102.teal, 2.2))
  parts.push(geo102Line(490, 190, 490, 210, c102.teal, 2.2))
  parts.push(geo102Ell(575, 130, 30, 8, c102.panel, 0.85, c102.teal, 2.2))
  parts.push(geo102Ell(575, 210, 30, 8, '', 0, c102.teal, 2, '5 4'))
  parts.push(geo102Line(545, 130, 545, 210, c102.teal, 2.2))
  parts.push(geo102Line(605, 130, 605, 210, c102.teal, 2.2))
  parts.push(geo102Txt(430, 238, 'r = 6, h = 2', 11, c102.ink))
  parts.push(geo102Txt(430, 254, 'V = 72π ≈ 226.19', 11, c102.amber, 'middle', '700'))
  parts.push(geo102Txt(575, 238, 'r = 3, h = 8', 11, c102.ink))
  parts.push(geo102Txt(575, 254, 'V = 72π ≈ 226.19', 11, c102.amber, 'middle', '700'))
  parts.push(geo102Txt(495, 288, 'same volume: 72π each — h × 4 forces r ÷ 2', 11.5, c102.green, 'middle', '700'))
  parts.push(geo102Txt(330, 318, 'volume law: r²h fixed → r ∝ 1/√h  ·  CSA law: rh fixed → r ∝ 1/h', 10.5, c102.ink))
  return geo102Svg(660, 332, 'Equal-radius cylinders and equal-volume cylinders side by side', 'Left: two cylinders of radius 3 with heights 4 and 6 hold 36π and 54π — ratio 2:3. Right: r = 6 h = 2 and r = 3 h = 8 hold the same 72π, since the product r²h is fixed at 72.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B8 — the pipe annulus cross-section (outer 5, inner 4)  */
/* plus the side view: ring 9π pushed through length 20.               */
/* ------------------------------------------------------------------ */
const geo102FigB8 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(320, 18, 'THE PIPE: A RING PUSHED THROUGH A LENGTH', 13, c102.ink, 'middle', '700'))
  // annulus, u = 16: outer 80, inner 64
  parts.push(`<circle cx="170" cy="170" r="80" fill="${c102.panel2}" fill-opacity="0.9"/>`)
  parts.push(`<circle cx="170" cy="170" r="64" fill="${c102.white}"/>`)
  parts.push(geo102Circ(170, 170, 80, c102.ink, 2.6))
  parts.push(geo102Circ(170, 170, 64, c102.orange, 2.2))
  parts.push(geo102Dot(170, 170, c102.ink, 3.5))
  parts.push(geo102Line(170, 170, 250, 170, c102.ink, 2))
  parts.push(geo102Txt(216, 188, 'R = 5', 11, c102.ink))
  parts.push(geo102Line(170, 170, 215.3, 124.7, c102.orange, 2))
  parts.push(geo102Txt(204, 112, 'r = 4', 11, c102.orange))
  parts.push(geo102Txt(170, 292, 'ring: π(R² − r²) = π(25 − 16) = 9π ≈ 28.27', 11.5, c102.teal, 'middle', '700'))
  // arrow across
  parts.push(geo102Line(292, 170, 356, 170, c102.amber, 2))
  parts.push(geo102Head(356, 170, 0, c102.amber, 8))
  parts.push(geo102Txt(324, 156, 'push the ring', 10, c102.teal))
  // side view, u = 9: outer 90 wide, 180 tall; walls 36 px
  parts.push(geo102Rect(430, 80, 36, 180, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(484, 80, 36, 180, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(430, 80, 90, 180, 'none', 0, c102.ink, 2.4))
  parts.push(geo102Line(466, 80, 466, 260, c102.orange, 1.8, '4 4'))
  parts.push(geo102Line(484, 80, 484, 260, c102.orange, 1.8, '4 4'))
  parts.push(geo102Line(530, 80, 530, 260, c102.amber, 1.8))
  parts.push(geo102Head(530, 80, -90, c102.amber, 7), geo102Head(530, 260, 90, c102.amber, 7))
  parts.push(geo102Txt(538, 170, 'h = 20', 11, c102.amber, 'start'))
  parts.push(geo102Txt(475, 292, 'metal = ring × length = 9π × 20 = 180π ≈ 565.49', 11.5, c102.teal, 'middle', '700'))
  parts.push(geo102Txt(320, 322, 'a pipe question is an annulus question pushed through a length', 10.5, c102.ink))
  return geo102Svg(640, 340, 'The pipe: annulus cross-section and side view', 'Left: the ring between outer radius 5 and inner radius 4 has area 9π. Right: pushed through a length of 20, the metal volume is 9π × 20 = 180π ≈ 565.49 cubic cm.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the diagonal machine as the exercise sees it:  */
/* the two right triangles drawn flat and true to scale (8 px per      */
/* unit): floor 12-9 closes at 15, then vertical 15-8 closes at 17.    */
/* ------------------------------------------------------------------ */
const geo102FigS1 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(330, 20, 'THE TWO TRIANGLES OF THE 12-9-8 ROOM, TRUE TO SCALE', 13, c102.ink, 'middle', '700'))
  // panel A: the floor triangle — legs 12 and 9 at 8 px per unit
  parts.push(geo102Txt(138, 96, 'A. the floor triangle: legs 12 and 9', 11.5, c102.mid, 'middle', '700'))
  parts.push(geo102Poly([[90, 190], [186, 190], [90, 118]], c102.panel, 0.75, c102.mid, 2.4))
  parts.push(geo102Line(186, 190, 90, 118, c102.amber, 3.2))
  parts.push(geo102RA(90, 190, 1, 0, 0, -1, 9, c102.red))
  parts.push(geo102Dot(186, 190, c102.ink, 4), geo102Dot(90, 118, c102.ink, 4))
  parts.push(geo102Txt(138, 206, '12 m', 11, c102.ink))
  parts.push(geo102Txt(80, 158, '9 m', 11, c102.ink, 'end'))
  parts.push(geo102Txt(148, 148, '15 m', 11.5, c102.amber, 'start', '700'))
  // arrow between panels
  parts.push(geo102Line(215, 156, 368, 156, c102.amber, 2))
  parts.push(geo102Head(368, 156, 0, c102.amber, 8))
  parts.push(geo102Txt(292, 142, 'the floor diagonal is one leg of the vertical triangle', 10.5, c102.teal))
  // panel B: the vertical triangle — legs 15 and 8 at 8 px per unit
  parts.push(geo102Txt(460, 96, 'B. the vertical triangle: legs 15 and 8', 11.5, c102.mid, 'middle', '700'))
  parts.push(geo102Poly([[400, 200], [520, 200], [400, 136]], c102.panel2, 0.6, c102.teal, 2.4))
  parts.push(geo102Line(520, 200, 400, 136, c102.orange, 3.2))
  parts.push(geo102RA(400, 200, 1, 0, 0, -1, 9, c102.red))
  parts.push(geo102Dot(520, 200, c102.ink, 4), geo102Dot(400, 136, c102.ink, 4))
  parts.push(geo102Txt(460, 216, '15 m', 11, c102.ink))
  parts.push(geo102Txt(390, 172, '8 m', 11, c102.ink, 'end'))
  parts.push(geo102Txt(467, 158, '17 m', 11.5, c102.orange, 'start', '700'))
  // census
  parts.push(geo102Txt(330, 240, 'floor: 12² + 9² = 225 = 15²   ·   body: 15² + 8² = 289 = 17²', 11.5, c102.ink, 'middle', '700'))
  return geo102Svg(660, 254, 'Solved on the figure: the floor triangle and the vertical triangle of the room', 'The 12-9-8 room run as two flat right triangles at 8 px per metre: the amber floor triangle closes at 15, and the orange vertical triangle takes that 15 as one leg and closes at 17 — the longest pole the room admits.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the unrolled label priced for the exercise:    */
/* band rectangle 14π × 10 and the two caps, all at 4.5 px per unit.   */
/* ------------------------------------------------------------------ */
const geo102FigS2 = (): string => {
  const parts: string[] = []
  const s = 4.5
  const R = 7 * s // 31.5
  const W = 14 * Math.PI * s // 197.9
  const H = 10 * s // 45
  parts.push(geo102Txt(340, 18, 'LABEL, BAND AND CAPS AT ONE SCALE (4.5 px PER UNIT)', 13, c102.ink, 'middle', '700'))
  // the witness cylinder, small
  parts.push(geo102Ell(80, 70, R, 7, c102.panel, 0.85, c102.orange, 2.4))
  parts.push(geo102Ell(80, 115, R, 7, '', 0, c102.mid, 2.2, '5 4'))
  parts.push(geo102Line(48.5, 70, 48.5, 115, c102.mid, 2.4))
  parts.push(geo102Line(111.5, 70, 111.5, 115, c102.mid, 2.4))
  parts.push(geo102Line(80, 70, 111.5, 70, c102.orange, 2))
  parts.push(geo102Dot(80, 70, c102.orange, 3.5))
  parts.push(geo102Txt(80, 50, 'r = 7', 11, c102.orange))
  parts.push(geo102Line(126, 70, 126, 115, c102.amber, 1.8))
  parts.push(geo102Head(126, 70, -90, c102.amber, 7), geo102Head(126, 115, 90, c102.amber, 7))
  parts.push(geo102Txt(134, 96, 'h = 10', 11, c102.amber, 'start'))
  parts.push(geo102Line(185, 92, 225, 92, c102.amber, 2))
  parts.push(geo102Head(225, 92, 0, c102.amber, 8))
  // the flat band, true to scale
  parts.push(geo102Rect(240, 62, W, H, c102.panel, 0.75, c102.mid, 2.4))
  parts.push(geo102Txt(240 + W / 2, 52, '2πr = 14π ≈ 43.98  (one full wrap)', 11.5, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(240 + W / 2, 88, '140π ≈ 439.82', 12, c102.mid, 'middle', '700'))
  parts.push(geo102Line(240 + W + 10, 62, 240 + W + 10, 107, c102.amber, 1.8))
  parts.push(geo102Head(240 + W + 10, 62, -90, c102.amber, 7), geo102Head(240 + W + 10, 107, 90, c102.amber, 7))
  parts.push(geo102Txt(240 + W + 18, 88, '10', 11, c102.amber, 'start'))
  // the two caps, same scale
  parts.push(geo102Circ(515, 85, R, c102.mid, 2.4))
  parts.push(geo102Circ(600, 85, R, c102.mid, 2.4))
  parts.push(geo102Line(515, 85, 546.5, 85, c102.orange, 2))
  parts.push(geo102Txt(515, 130, 'cap πr² = 49π', 10.5, c102.ink))
  parts.push(geo102Txt(600, 130, 'cap πr² = 49π', 10.5, c102.ink))
  parts.push(geo102Txt(557, 148, 'two caps: 98π ≈ 307.88', 11, c102.teal, 'middle', '700'))
  parts.push(geo102Txt(319, 130, 'CSA = 14π × 10 = 140π ≈ 439.82', 11, c102.teal, 'middle', '700'))
  // census
  parts.push(geo102Txt(340, 174, 'TSA = 140π + 98π = 238π ≈ 747.70 — and 2πr(h + r) = 2π · 7 · 17 = 238π agrees', 11.5, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(340, 194, 'the rectangle width is the rim at this scale, the discs are the caps at the same scale', 10.5, c102.teal))
  return geo102Svg(680, 208, 'Solved on the figure: the label rectangle and the two caps of the witness cylinder', 'The r = 7, h = 10 cylinder unrolled at 4.5 px per unit: the band rectangle is 14π ≈ 43.98 wide and 10 tall, area 140π ≈ 439.82, and the two cap discs are 49π each, so the closed cylinder prices 140π + 98π = 238π ≈ 747.70 in total.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the pipe exercise solved on its cross-section: */
/* annulus outer 5 inner 4 at 16 px per unit, side view at 9 px per    */
/* unit; metal = ring × length = 9π × 20 = 180π.                       */
/* ------------------------------------------------------------------ */
const geo102FigS3 = (): string => {
  const parts: string[] = []
  parts.push(geo102Txt(340, 18, 'THE PIPE EXERCISE ON ITS CROSS-SECTION: RING × LENGTH', 13, c102.ink, 'middle', '700'))
  // cross-section, 16 px per unit: outer 80, inner 64, wall 16
  parts.push(geo102Txt(150, 44, 'the cross-section (16 px per unit)', 11, c102.teal, 'middle', '700'))
  parts.push(`<circle cx="150" cy="140" r="80" fill="${c102.panel2}" fill-opacity="0.9"/>`)
  parts.push(`<circle cx="150" cy="140" r="64" fill="${c102.white}"/>`)
  parts.push(geo102Circ(150, 140, 80, c102.ink, 2.6))
  parts.push(geo102Circ(150, 140, 64, c102.orange, 2.2))
  parts.push(geo102Dot(150, 140, c102.ink, 3.5))
  parts.push(geo102Line(150, 140, 230, 140, c102.ink, 2))
  parts.push(geo102Txt(190, 132, 'R = 5', 11, c102.ink))
  parts.push(geo102Line(150, 140, 195.3, 94.7, c102.orange, 2))
  parts.push(geo102Txt(206, 90, 'r = 4', 11, c102.orange))
  parts.push(geo102Line(214, 140, 230, 140, c102.red, 2.4))
  parts.push(geo102Head(214, 140, 180, c102.red, 6), geo102Head(230, 140, 0, c102.red, 6))
  parts.push(geo102Txt(222, 158, '1', 10.5, c102.red, 'middle', '700'))
  // arrow
  parts.push(geo102Line(250, 140, 300, 140, c102.amber, 2))
  parts.push(geo102Head(300, 140, 0, c102.amber, 8))
  parts.push(geo102Txt(275, 126, 'push the ring', 10, c102.teal))
  // side view, 9 px per unit: outer 90 wide, bore 72, length 180
  parts.push(geo102Txt(375, 44, 'the pipe from the side (9 px per unit)', 11, c102.teal, 'middle', '700'))
  parts.push(geo102Rect(330, 50, 9, 180, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(411, 50, 9, 180, c102.panel2, 0.9, 'none', 1.2))
  parts.push(geo102Rect(330, 50, 90, 180, 'none', 0, c102.ink, 2.4))
  parts.push(geo102Line(339, 50, 339, 230, c102.orange, 1.8, '4 4'))
  parts.push(geo102Line(411, 50, 411, 230, c102.orange, 1.8, '4 4'))
  parts.push(geo102Line(430, 50, 430, 230, c102.amber, 1.8))
  parts.push(geo102Head(430, 50, -90, c102.amber, 7), geo102Head(430, 230, 90, c102.amber, 7))
  parts.push(geo102Txt(438, 144, 'length 20', 11, c102.amber, 'start'))
  // census
  parts.push(geo102Txt(340, 256, 'ring π(R² − r²) = π(25 − 16) = 9π ≈ 28.27 cm²   ·   metal = 9π × 20 = 180π ≈ 565.49 cm³', 11.5, c102.ink, 'middle', '700'))
  parts.push(geo102Txt(340, 274, 'difference route: outer 500π − inner 320π = 180π — the same metal by equation 10.3 twice', 10.5, c102.teal))
  return geo102Svg(680, 282, 'Solved on the figure: the pipe ring and its pushed length', 'The cross-section at 16 px per cm: the ring between outer radius 5 and inner radius 4 is 9π ≈ 28.27 square cm, with the 1 cm wall marked. Pushed through a length of 20 (side view at 9 px per cm), the metal is 9π × 20 = 180π ≈ 565.49 cubic cm.', parts)
}

/* -- FIGURE APPEND MARKER (figures land above this line) -- */

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo102: Lesson = {
  id: 'geo-prisms-and-cylinders',
  number: '10.2',
  title: 'Prisms and Cylinders',
  concepts: [
    'prism',
    'uniform cross-section',
    'right vs oblique',
    'lateral surface',
    'cylinder',
    'unrolled label',
    'capacity',
    'body diagonal',
  ],
  objectives: [
    'Recognise the uniform cross-section family: a flat base pushed along a line, and state why base × height prices every member of it',
    'Distinguish right from oblique prisms, and explain why the perpendicular height (never the slant) enters the volume, with Cavalieri signing the oblique entries',
    'Derive the lateral and total surface laws for a right prism — LSA = perimeter × height, TSA = LSA + 2 bases — and run the 3-4-5 prism census (60 / 120 / 132)',
    'Derive the cylinder laws from the unrolled label — CSA = 2πrh, TSA = 2πr(h+r) — and price the witness cylinder r = 7, h = 10 exactly',
    'Prove the cuboid body diagonal by two Pythagoras applications (the 12-9-8 room: floor 15, body 17) and read the cube census a³, 6a², √3·a',
    'Convert capacity and volume along the litre ladder and subtract wall thickness honestly (outer 50×40×30, walls 1 → inner 48×38×28)',
    'Derive the cylinder ratio laws from the formulas — equal radii, equal heights, equal volumes, equal CSA — and price pipes by the annulus × length',
  ],
  prerequisites: ['geo-cross-sections-and-solids-of-revolution', 'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-pythagoras-proved-the-theorem-earned'],
  sources: ['geo-ch10-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the uniform cross-section family                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The uniform cross-section family: a shape pushed along a line' },
    {
      kind: 'para',
      text: 'Lesson 10.1 taught you to look inside a solid with a knife, and the census it produced had one headline finding: for two solids — the prism and the cylinder — every horizontal slice came back identical. The knife found the same disc, or the same polygon, at the bottom, in the middle, and at the top. This lesson turns that finding inside out. Instead of cutting an existing solid open, we build one: take a flat region — a triangle, a trapezoid, a disc — and push it along a straight line. The region sweeps out a solid as it travels, and every intermediate position of the region is one slice of the finished solid. The pushed region is called the base, the line of travel fixes the axis, and the distance the base plane rises is the height. Because every slice is a congruent copy of the base, such solids are said to have a uniform cross-section, and they form a family with exactly two named members: the prisms, whose base is a polygon, and the cylinders, whose base is a region bounded by curves — for this lesson, a disc.',
    },
    {
      kind: 'para',
      text: 'The picture is worth stating in everyday language, because it is the mental machine behind everything that follows. A tall building is its floor plan pushed upward; a loaf of bread is its slice face pushed along the length of the pan; a coin is the disc of the minting die pushed through a thickness of metal; a pipe is an annulus — a ring — pushed along its length. In each case the solid is nothing but a two-dimensional area that has been given a history of straight-line motion. That is why these solids are the friendliest in the zoo: to know everything about the inside of one, you only need to know the flat region and how far it travelled. No slice ever surprises you, which is precisely what Lesson 10.1 verified knife-plane by knife-plane.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Uniform cross-section solids: prisms and cylinders',
      text: 'A solid has a uniform cross-section if there is a direction (the axis) such that every plane perpendicular to the axis meets the solid in a region congruent to a fixed flat region, the base. The perpendicular distance between the two end planes is the height $h$. If the base is a polygon, the solid is a prism; if the base is bounded by curves — for us, a disc — it is a cylinder. Every member of the family satisfies volume = (base area) × (height); the two families differ only in what the base looks like.',
    },
    {
      kind: 'para',
      text: 'Why does base times height price the whole family? For the right rectangular box, you proved it yourself long ago: count unit cubes, and the counting collapses to length × breadth × height. For every other member — a triangular prism, a hexagonal prism, an oblique sheared box, a cylinder — the honest route runs through Lesson 10.1. The slice census showed that a prism or cylinder has the same cross-section area $A$ at every level, and Cavalieri’s principle (stated there exactly, verified there by experiment, and honestly flagged: its full proof belongs to Integral Calculus) says that solids with equal heights and equal cross-section areas at every level have equal volumes. So compare any member of the family against a rectangular box of the same base area and the same height: the box has volume $A \\times h$, and therefore so does the member. One comparison, and the entire family is priced.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The first volume machine — and the only one geometry fully proves',
      text: 'Base × height is the first volume formula this course has met, and it is the only one that planar geometry proves outright: no limits, no third-argument mysteries — just the slice census and one Cavalieri comparison. When the pointed family arrives in Lesson 10.3 (pyramids and cones), the factor of one third will demand genuinely new machinery, and the sphere in Lesson 10.4 will demand more still. The uniform cross-section family is the flat, honest base camp: every later volume formula is checked against it, because every later solid is sliced or revolved into pieces that this machine can price.',
    },
    {
      kind: 'figure',
      caption: 'The push that builds the family, with the same trapezoid base used twice: pushed perpendicular to its plane the base sweeps a right prism; pushed at a tilt it sweeps an oblique prism whose copies slide sideways. The perpendicular height $h$ is marked in both panels — in the oblique case the push itself is longer than the height, and that distinction is about to matter.',
      svg: geo102FigB1(),
    },
    {
      kind: 'para',
      text: 'Read the two panels of the figure closely, because the pair is the family portrait. In the right push, every copy of the base sits directly above the base, the lateral edges are perpendicular to the base planes, and the lateral faces are rectangles. In the tilted push, the copies slide sideways: the lateral edges lean, the lateral faces become parallelograms, and the solid looks as if it has been shoved — but the base has not changed, the perpendicular height has not changed, and the slice record (the same base area at every level, by 10.1’s census) has not changed. What changed is only the dress: the shape of the side walls. That is the whole content of the words right and oblique, and it is the reason the volume law, when it comes, will refuse to notice the difference.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) The prism family: right and oblique, the two surface laws for the right prism, and the product law for cuboids — Section 2.',
        '(ii) The cylinder as the circular prism: the unrolled label proved, and the witness census at $r = 7$, $h = 10$ — Section 3.',
        '(iii) The diagonal machine: Pythagoras applied twice inside a room, and the cube census — Section 4.',
        '(iv) Capacity versus volume: the litre ladder, and why capacity questions subtract the walls — Section 5.',
        '(v) The ratio laws derived from the formulas, with witnesses for each — Section 6.',
        '(vi) The exam shape of it all, with two full Illustrations: the painted tank and the metal pipe — Section 7.',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 2. the prism family: right, oblique, and the two surface laws  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The prism family: right, oblique, and the two surface laws' },
    {
      kind: 'para',
      text: 'Now the definitions, made exact. A prism is the solid swept when a polygonal region (the base) is translated along a straight line. The translated copy at the far end is the second base, and the two are congruent, parallel polygons. Every lateral face connects a side of one base to the corresponding side of the other: it is a parallelogram, because the motion was a translation. The lateral edges — the segments joining corresponding vertices — are all parallel and all equal. When the translation direction is perpendicular to the base planes, the prism is right: the lateral faces stand up straight and are rectangles, and the lateral edge length equals the perpendicular height $h$. When the translation is tilted, the prism is oblique: the lateral faces are genuine parallelograms, the lateral edges are longer than the perpendicular height, and the solid leans. Both kinds are members of the uniform cross-section family — a horizontal knife meets either one in a congruent copy of the base, as 10.1’s slice census verified.',
    },
    {
      kind: 'para',
      text: 'The volume law treats the two kinds identically. Whatever the base polygon, whatever the lean, $V = A \\times h$ with $A$ the base area and $h$ the perpendicular height — Cavalieri signs the oblique entries, exactly as flagged in Section 1 and verified in the 10.1 experiment: an oblique prism and a right prism with the same $6 \\times 4$ base and the same height 8 both came out at $24 \\times 8 = 192$. The lean changes the dress, not the contents. The trap the exam loves is precisely here: an oblique prism advertises its long slanting lateral edge, and the unwary multiply the base by that slant. The slant is not the height. The height is measured perpendicular to the base planes, and only the perpendicular measurement enters the machine.',
    },
    {
      kind: 'para',
      text: 'It is worth running the oblique witness once in full, because it is the theorem’s strangest-looking consequence and the honest centrepiece of the 10.1 experiment. Take a stack of paper reams, each $6 \\times 4$ at the face and stacked to a height of $8$: a right box of volume $24 \\times 8 = 192$. Now slide every layer the same distance sideways: the stack leans, its lateral faces shear into parallelograms, its lateral edges grow longer than 8 — and its volume does not move, because no layer was added or removed and every horizontal slice is still the $6 \\times 4$ rectangle of area 24. The sheared stack and the upright stack have equal height and equal cross-sections at every level, so Cavalieri’s principle forces equal volumes: $24 \\times 8 = 192$ both, exactly as the experiment in Lesson 10.1 verified. The flag stays planted where 10.1 planted it: geometry states Cavalieri exactly and verifies it by experiment; the full proof is Integral Calculus’s, and this lesson borrows the theorem honestly, never pretending the shear argument was ours to finish.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Slant is not height — the oblique prism earns nothing extra',
      text: 'In an oblique prism the lateral edge has length $\\ell = \\sqrt{h^2 + d^2}$, where $d$ is how far the top copy slid sideways: the slant grows as the lean grows, while the perpendicular height stays fixed. The volume is $A \\times h$ — never $A \\times \\ell$. A sheared stack of paper reams holds exactly as much paper as the upright stack; sliding the cards does not create space. If a question gives you the slant and the sideways slide, recover $h$ with Pythagoras first, then multiply.',
    },
    {
      kind: 'para',
      text: 'Surface area needs more care, because here the dress does matter. Wrap the lateral faces of a right prism with paper and slice the paper band along one lateral edge: the band unrolls flat into a rectangle. Its height is the prism height $h$. Its width is the length of one trip around the base — the perimeter $p$ of the base polygon — because each lateral face contributes a strip whose length is its base side. So the lateral surface area of a right prism is $\\mathrm{LSA} = p \\times h$: the perimeter counted once per unit of height, the flat-band law. The total surface adds the two caps: $\\mathrm{TSA} = \\mathrm{LSA} + 2A$. For an oblique prism the band does not unroll to a rectangle — each lateral face is a parallelogram and must be priced with its own altitude — so the clean $p \\times h$ law is stated for right prisms, and every examination question about lateral surface means a right prism. With that flag planted, the two laws are the workhorses of the section.',
    },
    {
      kind: 'equation',
      latex: 'V \\; = \\; A_{\\text{base}} \\times h \\qquad \\text{(right and oblique prisms alike; Cavalieri signs the oblique entries)} \\tag{10.3}',
      note: 'equation 10.3 — the uniform cross-section machine; witness from 10.1: base $6 \\times 4 = 24$, height 8, right or oblique → $V = 192$; the 3-4-5 prism below: $V = 6 \\times 10 = 60$',
    },
    {
      kind: 'para',
      text: 'Before the worked prism, one special member deserves its own law, because aptitude papers adore it. In a cuboid with side lengths $a$, $b$, $c$, the three mutually perpendicular faces have areas $ab$, $bc$ and $ca$ — think of them as the areas painted if you brushed the floor and two walls. Suppose you know only those three face areas. Can the volume be recovered? It can, exactly, and the derivation is two lines. The product law is the kind of result that looks like a trick until you see it is just algebra wearing geometry’s coat.',
    },
    {
      kind: 'derivation',
      title: 'The product law: V = √(A₁ · A₂ · A₃) for a cuboid',
      statement: 'Claim: if the three mutually perpendicular face areas of a cuboid are $A_1$, $A_2$, $A_3$, then the volume is $V = \\sqrt{A_1 A_2 A_3}$. No new geometry is needed — only the fact that the faces are products of pairs of the side lengths.',
      steps: [
        {
          label: 'Name the sides',
          formula: 'A_1 = ab, \\quad A_2 = bc, \\quad A_3 = ca',
          explanation: 'Let the cuboid have side lengths $a$, $b$, $c$. Each face area is the product of the two sides that span it; the three faces named are the three distinct pairs.',
        },
        {
          label: 'Multiply the three areas',
          formula: 'A_1 A_2 A_3 = (ab)(bc)(ca) = a^2 b^2 c^2 = (abc)^2',
          explanation: 'Each side length appears exactly twice in the product — once from each of the two faces that contain it — so the product is a perfect square.',
        },
        {
          label: 'Take the square root',
          formula: 'V = abc = \\sqrt{A_1 A_2 A_3}',
          explanation: 'The volume is $abc$, and $abc$ is the positive square root of $(abc)^2$. The law is proved, not guessed.',
        },
      ],
      result: 'Witness, ours and honest: face areas $60$, $32$, $15$ give $V = \\sqrt{60 \\cdot 32 \\cdot 15} = \\sqrt{28800} \\approx 169.7056275$. The three face areas can never belong to a cuboid of any other volume — the square root is forced.',
    },
    {
      kind: 'para',
      text: 'A quick census of an ordinary cuboid keeps the two earlier laws warm. Take sides $25 \\times 10 \\times 2$: the volume is $25 \\cdot 10 \\cdot 2 = 500$, and the total surface is $2(25 \\cdot 10 + 10 \\cdot 2 + 25 \\cdot 2) = 2(250 + 20 + 50) = 640$ — perimeter-times-height and cap-doubling all at once, since a cuboid is the right prism whose base is a rectangle. Notice how the surface formula asks for the three distinct face areas and nothing else: the box has only three shapes of face, each appearing twice. Both numbers, 500 and 640, are worth carrying as sanity anchors for everything that follows.',
    },
    {
      kind: 'figure',
      caption: 'The 3-4-5 triangular prism unfolded into its net, true to scale at 13 px per cm: the lateral band is three rectangles — $3 \\times 10$ (30), $4 \\times 10$ (40) and $5 \\times 10$ (50) — and the two caps are the $3$-$4$-$5$ right triangles, $6$ each. Folding the net back up gives a prism of volume $6 \\times 10 = 60$, lateral area $120$ and total area $132$.',
      svg: geo102FigB2(),
    },
    {
      kind: 'para',
      text: 'Now the worked prism, run through slowly because every examination question about prisms is this census wearing a costume. Take a right triangular prism whose base is the $3$-$4$-$5$ right triangle and whose height is $10$. The base area is $\\tfrac{1}{2} \\cdot 3 \\cdot 4 = 6$, so the volume is $6 \\times 10 = 60$ by the machine of equation 10.3 — the caps are triangles instead of rectangles, and the machine does not care. The lateral band unrolls to a rectangle of width equal to the perimeter, $3 + 4 + 5 = 12$, and height $10$: lateral area $12 \\times 10 = 120$. The two caps add $2 \\times 6 = 12$, so the total surface is $120 + 12 = 132$. Three numbers — $60$, $120$, $132$ — and each came from a law that was proved, not illustrated.',
    },
    {
      kind: 'table',
      caption: 'The full census of the 3-4-5 triangular prism at height 10 — every row is one of this lesson’s laws wearing a number.',
      head: ['quantity', 'law used', 'computation', 'value'],
      rows: [
        ['base area A', 'triangle area', '½ · 3 · 4', '6'],
        ['volume V', 'A × h (equation 10.3)', '6 × 10', '60'],
        ['perimeter p', 'sum the sides', '3 + 4 + 5', '12'],
        ['lateral area LSA', 'p × h (the unrolled band)', '12 × 10', '120'],
        ['cap total', '2 × A', '2 × 6', '12'],
        ['total surface TSA', 'LSA + 2A', '120 + 12', '132'],
      ],
    },
    {
      kind: 'para',
      text: 'One habit to carry out of this section: read every prism question as three separate questions hiding in one — how much does it hold (base × height), how much wallpaper do the walls need (perimeter × height), and how much paint does everything take (that plus the two caps). The base can be any polygon; the machine never looks inside it. The only place the base shape matters is in computing $A$ and $p$, and for that you own the whole earlier arsenal — rectangles, parallelograms, triangles. The next section changes exactly one thing: the base stops being a polygon and becomes a disc, and the perimeter $p$ becomes the circumference $2\\pi r$.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the cylinder: the circular prism and the unrolled label     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The cylinder: the circular prism and the unrolled label' },
    {
      kind: 'para',
      text: 'Change one thing about the prism and you have the cylinder: let the base be a disc instead of a polygon. Push the disc perpendicular to its own plane through a height $h$ and the swept solid is the right circular cylinder — the same slice census applies, every horizontal slice is the base disc again, and equation 10.3 prices it the moment you feed it the disc’s area: $V = \\pi r^2 h$. The two caps are discs of radius $r$. The side wall is new in one respect only: it is curved — a single continuous band wrapping once around the axis, with no corners, no lateral edges, no vertices. The word lateral comes from the Latin latus, side, and names that band; the word curved describes its shape. For the cylinder the two words mean the same object: the lateral surface is the curved surface, and both are the band you could wrap a paper label around. (Oblique cylinders exist — push the disc along a tilt — and Cavalieri still prices their volumes; but every surface question in every examination means the right cylinder, so the band we prove is the band that stands straight.)',
    },
    {
      kind: 'para',
      text: 'The band is curved, but its area is not a mystery, because the band can be flattened without being distorted. This is the same move that priced the prism’s walls — unroll the side band into a flat rectangle — and the cylinder version deserves a full proof, since unlike the prism’s it deals with a curved edge. The claim has two parts: the curved band has area $2\\pi r h$, and the total surface with its two caps is $2\\pi r(h + r)$. Both fall out of one derivation, and the figure that follows is drawn true to scale so you can check the wrapping claim with your own eye.',
    },
    {
      kind: 'derivation',
      title: 'The unrolled label: CSA = 2πrh and TSA = 2πr(h + r)',
      statement: 'Claim: for a right circular cylinder of radius $r$ and height $h$, the curved band has area $2\\pi r h$, and adding the two caps gives $2\\pi r(h + r)$. The proof is one bending argument plus bookkeeping.',
      steps: [
        {
          label: 'Describe the band',
          formula: '\\text{band} = \\{(\\text{circle of radius } r) \\text{ at every height } 0 \\le y \\le h\\}',
          explanation: 'Every horizontal plane between the caps meets the cylinder in a circle of radius $r$ and length $2\\pi r$ — the rim, reproduced at every height (10.1’s census).',
        },
        {
          label: 'Cut and unroll',
          formula: '2\\pi r \\; \\longrightarrow \\; \\text{width of the flat rectangle}, \\qquad h \\; \\longrightarrow \\; \\text{height of the flat rectangle}',
          explanation: 'Slice the band along one vertical fibre and flatten it. Bending neither stretches nor tears: each horizontal circle of length $2\\pi r$ becomes a horizontal line of the same length, and each vertical fibre keeps its length $h$. The band is exactly the rectangle $2\\pi r \\times h$.',
        },
        {
          label: 'Price the band',
          formula: '\\mathrm{CSA} = 2\\pi r \\times h = 2\\pi r h',
          explanation: 'The curved surface area is the rectangle’s area: circumference times height. This is the label law.',
        },
        {
          label: 'Add the two caps',
          formula: '\\mathrm{TSA} = 2\\pi r h + 2 \\pi r^2 = 2\\pi r(h + r)',
          explanation: 'Each cap is a disc of area $\\pi r^2$; two of them add $2\\pi r^2$, and the sum factors neatly as $2\\pi r(h + r)$ — one circumference bracket multiplied by (height plus radius).',
        },
      ],
      result: 'Witness, ours: at $r = 7$, $h = 10$ the band is $2\\pi \\cdot 7 \\cdot 10 = 140\\pi \\approx 439.8229715$ and the total is $238\\pi \\approx 747.6990518$ — both recomputed by the harness engine before this lesson shipped.',
    },
    {
      kind: 'equation',
      latex: '\\mathrm{CSA} \\; = \\; 2\\pi r h \\qquad \\mathrm{TSA} \\; = \\; 2\\pi r\\,(h + r) \\tag{10.4}',
      note: 'equation 10.4 — the unrolled label laws; the rectangle is $2\\pi r$ wide (one full wrap) and $h$ tall; witness $r = 7$, $h = 10$: CSA $140\\pi \\approx 439.8229715$, TSA $238\\pi \\approx 747.6990518$',
    },
    {
      kind: 'figure',
      caption: 'The unrolled label, drawn at one scale throughout (9 px per unit): the $r = 7$ rim on the left wraps exactly once around the cylinder, and the same rim, flattened, is the $2\\pi r = 14\\pi \\approx 43.9822972$-wide, $10$-tall rectangle on the right — area $2\\pi r h = 140\\pi \\approx 439.8229715$, which is why the curved band and the label are the same object.',
      svg: geo102FigB3(),
    },
    {
      kind: 'para',
      text: 'Run the full census on the witness cylinder, $r = 7$, $h = 10$, keeping everything in exact multiples of $\\pi$ and converting only at the end. The base area is $\\pi r^2 = 49\\pi$, so the volume is $49\\pi \\times 10 = 490\\pi \\approx 1539.3804003$ — equation 10.3 with a disc base. The band is $2\\pi r h = 140\\pi \\approx 439.8229715$. The caps add $2 \\times 49\\pi = 98\\pi$, so the total surface is $140\\pi + 98\\pi = 238\\pi \\approx 747.6990518$, which the factored form reproduces at once: $2\\pi r(h + r) = 2\\pi \\cdot 7 \\cdot 17 = 238\\pi$. And the unrolled label itself is the rectangle $14\\pi \\approx 43.9822972$ wide by $10$ tall. Four numbers and one rectangle: the whole cylinder, priced.',
    },
    {
      kind: 'table',
      caption: 'The witness census at $r = 7$, $h = 10$ — exact values first, decimals only at the last step.',
      head: ['quantity', 'exact', 'decimal'],
      rows: [
        ['base area πr²', '49π', '153.9380400'],
        ['volume V = πr²h', '490π', '1539.3804003'],
        ['curved band CSA = 2πrh', '140π', '439.8229715'],
        ['two caps 2πr²', '98π', '307.8760801'],
        ['total surface TSA = 2πr(h+r)', '238π', '747.6990518'],
        ['unrolled label width 2πr', '14π', '43.9822972'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The four classic cylinder slips',
      text: 'First: feeding the diameter where the radius belongs — the formulas eat $r$, so a diameter of 7 must be halved before anything else happens. Second: dropping a cap — total surface needs both discs; $\\mathrm{TSA} = \\mathrm{CSA} + \\pi r^2$ is the half-open tank, not the closed one. Third: unrolling only half way — the label width is one full wrap $2\\pi r$, not $\\pi r$. Fourth: factoring wrongly, as $2\\pi r(h - r)$; the caps grow the bracket, $(h + r)$, never shrink it. The census table above is the antidote: compute exact multiples of $\\pi$, then convert once.',
    },
    {
      kind: 'para',
      text: 'One honest look forward. The rectangle unroll is a privilege of the cylinder: the band has no slant, so flattening it loses nothing. When the cone arrives in Lesson 10.3, its lateral surface is a slanted band that unrolls into a sector of a circle, not a rectangle — a different shape, priced by a different move. And when the sphere arrives in Lesson 10.4, its surface will not unroll at all without distortion, which is why the sphere needs its own machinery. The cylinder is the last solid whose surface hands itself over for free; enjoy the unroll while it lasts.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the diagonal machine: Pythagoras applied twice              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The diagonal machine: Pythagoras applied twice' },
    {
      kind: 'para',
      text: 'Volume and surface are not the only questions a box must answer. The oldest aptitude question in the solid book is this: what is the longest straight pole that fits inside a room? Not along a wall — a wall only admits the face diagonal — but from one corner to the farthest corner, through the open air of the middle. The answer is the body diagonal, and the delightful part is that no new formula is needed: the theorem you earned in the Pythagoras lesson, applied twice in succession, lands it exactly. We will prove it on the $12 \\times 9 \\times 8$ room — twelve long, nine deep, eight high — and the proof itself is the general formula; nothing is memorized that the two right triangles have not already computed.',
    },
    {
      kind: 'derivation',
      title: 'The diagonal machine: two Pythagoras applications prove the body diagonal',
      statement: 'Claim: the body diagonal of an $l \\times b \\times h$ cuboid has length $\\sqrt{l^2 + b^2 + h^2}$. Proof plan: Pythagoras on the floor, then Pythagoras again on the vertical triangle that the floor diagonal and the height make.',
      steps: [
        {
          label: 'First Pythagoras — on the floor',
          formula: '12^2 + 9^2 = 144 + 81 = 225 = 15^2',
          explanation: 'The floor is a $12 \\times 9$ rectangle, and its diagonal from the near corner to the far floor corner forms a right triangle with the two floor edges (right angle at the near corner). The floor diagonal is $\\sqrt{144 + 81} = 15$.',
        },
        {
          label: 'Why the second triangle is right',
          formula: '\\text{vertical edge} \\perp \\text{floor plane} \\implies \\text{vertical edge} \\perp \\text{floor diagonal}',
          explanation: 'The vertical edge of the room stands perpendicular to the entire floor plane, and a line perpendicular to a plane is perpendicular to every line in that plane through the foot — including the floor diagonal that starts at that foot. This is the licence for the second Pythagoras, and it is where a memorized formula usually hides its only real idea.',
        },
        {
          label: 'Second Pythagoras — up the vertical',
          formula: '15^2 + 8^2 = 225 + 64 = 289 = 17^2',
          explanation: 'The body diagonal from the near floor corner to the far top corner closes a right triangle whose legs are the floor diagonal 15 and the height 8. Its length is $\\sqrt{225 + 64} = 17$.',
        },
      ],
      result: 'The $12 \\times 9 \\times 8$ room admits a straight pole of length $17$ from corner to opposite corner: floor diagonal $15$ first, body diagonal $17$ second — proved, in two Pythagoras moves, with no formula recited.',
    },
    {
      kind: 'figure',
      caption: 'The diagonal machine on the $12 \\times 9 \\times 8$ room: the amber floor diagonal runs $12^2 + 9^2 = 15$, and the orange body diagonal closes the vertical triangle $15$-$8$-$17$, the right angle at the floor foot licensed by the perpendicularity of the vertical edge to the whole floor plane.',
      svg: geo102FigB4(),
    },
    {
      kind: 'para',
      text: 'Read the general law off the machine rather than off a card. If the room is $l \\times b \\times h$, the floor diagonal is $\\sqrt{l^2 + b^2}$, and the body diagonal squares to $\\left(\\sqrt{l^2+b^2}\\right)^2 + h^2 = l^2 + b^2 + h^2$: the body diagonal is $d = \\sqrt{l^2 + b^2 + h^2}$, the three-squares law. On our room that is $\\sqrt{144 + 81 + 64} = \\sqrt{289} = 17$ — the same 17, now visible as one shot. The machine view is the one to keep, because it tells you what to do when a question bends the setup: a diagonal that must stay on the floor is one Pythagoras; a diagonal that climbs is two; a question about the diagonal of the floor of a different room is still just the first application. The three-squares law is the shadow the machine casts, not a substitute for it.',
    },
    {
      kind: 'figure',
      caption: 'The same machine on the cube $a = 4$: the floor diagonal runs $a\\sqrt{2}$ by the first Pythagoras, the body diagonal closes $\\sqrt{2a^2 + a^2} = a\\sqrt{3}$ by the second — here $d = 4\\sqrt{3} \\approx 6.9282032$, with $d^2 = 3a^2 = 48$.',
      svg: geo102FigB5(),
    },
    {
      kind: 'para',
      text: 'The cube is the machine’s tidiest witness, so give it its census. Side $a = 4$: volume $a^3 = 64$; total surface $6a^2 = 96$ — six identical square faces; floor diagonal $a\\sqrt{2} = 4\\sqrt{2} \\approx 5.6568542$; body diagonal $a\\sqrt{3} = 4\\sqrt{3} \\approx 6.9282032$, with $d^2 = 3a^2 = 48$. Notice what the cube’s symmetry buys: every face diagonal is $a\\sqrt{2}$ and every body diagonal is $a\\sqrt{3}$ — no case analysis, because all faces and all corner pairs are congruent. And notice the persistent pecking order: side $a$, then face diagonal $a\\sqrt{2} \\approx 1.414a$, then body diagonal $a\\sqrt{3} \\approx 1.732a$ — the body diagonal is about $73\\%$ longer than the edge, which is exactly why the longest-pole question always has the body diagonal as its answer.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The longest pole in the room — the archetype',
      text: 'Whenever a question asks for the greatest straight distance inside a box — the longest rod that fits, the farthest two flies can be apart in a cubical cage, the largest straight line a room can host — the answer is the body diagonal, and the route is the machine: floor diagonal first, vertical Pythagoras second. Two checks come free: $d^2$ must exceed each single square ($17^2 > 12^2$ on our room), and $d$ must exceed every face diagonal ($17 > 15$). If your answer fails either check, a square root was dropped somewhere — go back to the two triangles.',
    },

    /* -------------------------------------------------------------- */
    /* 5. capacity versus volume: the litre ladder and the walls      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Capacity versus volume: the litre ladder and the walls' },
    {
      kind: 'para',
      text: 'Volume and capacity are twins that examinations deliberately keep apart. Volume is the measure of the solid itself — the number of unit cubes the region of space occupies, in $\\mathrm{cm}^3$, $\\mathrm{m}^3$ and their kin. Capacity is the measure of what a container can hold — the volume of the cavity inside, quoted in litres and millilitres because those are the units of pouring. For a solid block of metal the two questions coincide, since there is no cavity; for every tank, bottle and pipe, they differ by exactly the walls. The bridge between the two unit families is the litre ladder, and it is worth anchoring with pictures rather than memorising: a sugar cube of water is about $1\\ \\mathrm{cm}^3$, which is $1\\ \\mathrm{mL}$; the familiar $10 \\times 10 \\times 10$ cube holds $1000\\ \\mathrm{cm}^3$, which is $1\\ \\mathrm{L}$; and a cubic metre — the space a tall person could almost stand in — holds a million cubic centimetres, which is $1000\\ \\mathrm{L}$, a thousand one-litre bottles.',
    },
    {
      kind: 'table',
      caption: 'The litre ladder, each rung anchored to something you can picture.',
      head: ['rung', 'equivalence', 'the picture'],
      rows: [
        ['1 cm³ = 1 mL', 'one cubic centimetre', 'a sugar cube of water'],
        ['1000 cm³ = 1 L', 'a 10 × 10 × 10 cube', 'the carton of milk'],
        ['1 m³ = 1,000,000 cm³ = 1000 L', 'a cube of edge one metre', 'a thousand one-litre bottles'],
      ],
    },
    {
      kind: 'para',
      text: 'The ladder makes tank questions three-step and calm. Take the witness tank, outer measure $50 \\times 40 \\times 30$, in centimetres. Multiply: $50 \\cdot 40 = 2000$, and $2000 \\cdot 30 = 60{,}000$, so the tank’s outer volume is $60{,}000\\ \\mathrm{cm}^3$. Convert: $60{,}000\\ \\mathrm{cm}^3 = 60\\ \\mathrm{L}$. Sanity-check: sixty litres is a medium household tank — plausible for a box you could hug. Every capacity question is this rhythm — multiply in cubic centimetres, convert along the ladder, check the answer against physical sense — and the rhythm is the same for cylinders, because the machine of equation 10.3 never asked what shape the base was.',
    },
    {
      kind: 'para',
      text: 'Now the subtlety that examinations adore: the walls. The water in a tank can only reach the cavity — it presses against the inner faces, and the walls themselves hold no water. So the capacity of a walled tank is the volume of the inner box, not the outer one, and any honest capacity computation must subtract the wall thickness on every side. Witness, ours: take the $50 \\times 40 \\times 30$ tank and give it walls $1\\ \\mathrm{cm}$ thick on all six sides. The cavity then measures $50 - 2 = 48$ by $40 - 2 = 38$ by $30 - 2 = 28$ — each dimension loses two wall thicknesses, one per face. Its volume is $48 \\cdot 38 \\cdot 28 = 51{,}072\\ \\mathrm{cm}^3$, which is $51.072\\ \\mathrm{L} \\approx 51.07\\ \\mathrm{L}$ — nearly nine litres short of the naive sixty. The material the walls themselves use up is the difference: $60{,}000 - 51{,}072 = 8{,}928\\ \\mathrm{cm}^3$ of brick. And that difference can be checked by decomposing the shell: bottom and top, $2 \\times (50 \\times 40 \\times 1) = 4000$; front and back, $2 \\times (50 \\times 28 \\times 1) = 2800$; left and right, $2 \\times (38 \\times 28 \\times 1) = 2128$; and $4000 + 2800 + 2128 = 8928$ — the same 8,928 by two independent routes, which is what a proof feels like.',
    },
    {
      kind: 'figure',
      caption: 'The walled tank from above: the outer measure $50 \\times 40$ carries a $1\\ \\mathrm{cm}$ band of wall all round, so the cavity is $48 \\times 38$ — and the zoomed corner makes the one-centimetre band visible. In three dimensions the same subtraction applies to the height: the cavity is $48 \\times 38 \\times 28$, not $50 \\times 40 \\times 30$.',
      svg: geo102FigB6(),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three numbers, three different questions',
      text: 'A walled tank carries three honest numbers: the outer volume ($60{,}000\\ \\mathrm{cm}^3$ here — the space the tank occupies), the cavity volume ($51{,}072\\ \\mathrm{cm}^3$ — what it holds, the capacity), and the difference ($8{,}928\\ \\mathrm{cm}^3$ — the brick, the material). The examination names which one it wants: how much water = cavity; how much material = the difference; how much space does it occupy = outer. Two traps ride along: forgetting to subtract the wall from BOTH ends of every dimension ($-2t$, not $-t$), and mixing units — a wall of $1\\ \\mathrm{mm}$ with a tank of centimetres must be converted before anything is subtracted.',
    },
    {
      kind: 'para',
      text: 'Run the conversions both ways once, as a habit. The cavity holds $51{,}072\\ \\mathrm{cm}^3$, which the ladder reads as $51.072\\ \\mathrm{L}$ — and if a report wants two decimals, $51.07\\ \\mathrm{L}$, with the honest knowledge that the third decimal was cut, not corrected. The brick displaces $8928\\ \\mathrm{cm}^3 = 8.928\\ \\mathrm{L}$ of water if it is ever sunk. And the ratio of the two tells its own story: the walls ate away nearly a seventh of the naive capacity — which is precisely why examination problems keep the walls thin (1 cm on a 50 cm tank) and why the subtraction must be exact, not eyeballed.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the ratio laws, derived                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The ratio laws, derived: how cylinder questions are really asked' },
    {
      kind: 'para',
      text: 'Aptitude papers rarely ask for a volume outright; they ask how a volume changes when a dimension changes, or how two cylinders compare. The discipline that never fails: write the formula, mark what is fixed, and read the proportionality straight off the symbols — then confirm on a witness. Nothing below is a memorised rule; each law is the formula $V = \\pi r^2 h$ (or the band $\\mathrm{CSA} = 2\\pi r h$) wearing one fixed quantity. We run all four cases, each with its own witness pair, and the witnesses are chosen so small that you can check every product in your head.',
    },
    {
      kind: 'para',
      text: 'Equal radii: $V = \\pi r^2 h$ with $r$ fixed is $V = (\\text{constant}) \\times h$, so the volume grows exactly as the height grows — linear, no surprises. Witness: two cylinders of radius $3$, heights $4$ and $6$: $\\pi \\cdot 9 \\cdot 4 = 36\\pi \\approx 113.0973355$ and $\\pi \\cdot 9 \\cdot 6 = 54\\pi \\approx 169.6460033$; the ratio $36\\pi : 54\\pi = 2:3$, which is exactly $4:6$, the height ratio. The same reading prices the band: with $r$ fixed, $\\mathrm{CSA} = 2\\pi r h$ grows as $h$ too. One factor, one proportionality — the honest baseline against which the next case’s squaring will stand out.',
    },
    {
      kind: 'para',
      text: 'Equal heights: $V = \\pi r^2 h$ with $h$ fixed is $V = (\\text{constant}) \\times r^2$, so the volume grows as the SQUARE of the radius — and this is the classic trap in the whole topic. Witness: two cylinders of height $5$, radii $3$ and $6$: $\\pi \\cdot 9 \\cdot 5 = 45\\pi \\approx 141.3716694$ and $\\pi \\cdot 36 \\cdot 5 = 180\\pi \\approx 565.4866776$. The radius only doubled, but $45\\pi : 180\\pi = 1:4$ — the volume quadrupled, because the radius enters squared. Whenever a question says the radius is doubled, tripled, halved, your first reflex must be to square the factor before comparing anything.',
    },
    {
      kind: 'para',
      text: 'Equal volumes: fix the product $r^2 h$. Then $r^2 h = k$ forces $r = \\sqrt{k/h}$, so the radius is proportional to $1/\\sqrt{h}$ — to quadruple the height you must halve the radius, not quarter it, because the radius enters through its square. Witness, ours: $6 \\cdot 6 \\cdot 2 = 72$ and $3 \\cdot 3 \\cdot 8 = 72$, so the cylinders $r = 6, h = 2$ and $r = 3, h = 8$ both hold $\\pi \\cdot 72 = 72\\pi \\approx 226.1946711$. The tall thin one and the short fat one are the same cylinder wearing different clothes — this is also the melting-and-recasting question, where metal is reshaped but its volume is preserved.',
    },
    {
      kind: 'para',
      text: 'Equal curved surfaces: fix the product $r h$. The band $\\mathrm{CSA} = 2\\pi r h = k$ forces $r = k/h$, so the radius is proportional to $1/h$ — a clean inverse, with no square root. Witness: $6 \\cdot 2 = 12$ and $3 \\cdot 4 = 12$, so $r = 6, h = 2$ and $r = 3, h = 4$ both have band area $2\\pi \\cdot 12 = 24\\pi \\approx 75.3982237$. Now set the two laws side by side, because their contrast is the discriminator examiners use: equal volumes put $r^2 h$ on trial ($r \\propto 1/\\sqrt{h}$: height × 4 → radius ÷ 2), while equal bands put $rh$ on trial ($r \\propto 1/h$: height × 2 → radius ÷ 2). If a question doubles a height and asks for the radius change, the square root versus linear distinction decides between two very different answers — and only writing the correct formula first gets it right.',
    },
    {
      kind: 'figure',
      caption: 'The two headline laws drawn to scale: on the left, equal radii $r = 3$ with heights 4 and 6 give volumes $36\\pi$ and $54\\pi$ — the 2 : 3 that mirrors 4 : 6; on the right, the equal-volume pair $r = 6, h = 2$ and $r = 3, h = 8$, both $72\\pi \\approx 226.1946711$, where quadrupling the height halves the radius.',
      svg: geo102FigB7(),
    },
    {
      kind: 'table',
      caption: 'The four ratio laws with their witness pairs — every product computable in the head, every ratio read off the formula.',
      head: ['what is fixed', 'formula reading', 'witness pair', 'consequence'],
      rows: [
        ['equal radii', 'V ∝ h', 'r = 3: (h 4) vs (h 6) → 36π : 54π', '2 : 3 = the height ratio'],
        ['equal heights', 'V ∝ r²', 'h = 5: (r 3) vs (r 6) → 45π : 180π', '1 : 4 — radius doubled, volume quadrupled'],
        ['equal volumes', 'r²h fixed → r ∝ 1/√h', '(6, 2) and (3, 8): 36·2 = 9·8 = 72 → 72π each', 'h × 4 → r ÷ 2'],
        ['equal CSA', 'rh fixed → r ∝ 1/h', '(6, 2) and (3, 4): 6·2 = 3·4 = 12 → 24π each', 'h × 2 → r ÷ 2 (no square root)'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Derive, never assert',
      text: 'The ratio laws are two-line derivations, and the derivation is the memory: $V = \\pi r^2 h$ fixes $r^2 h$; the band fixes $rh$; equal radii leaves $h$; equal heights leave $r^2$. Any ratio question is one of these four wearing different words, and the witnesses above ($36\\pi$ vs $54\\pi$, $45\\pi$ vs $180\\pi$, $72\\pi$, $24\\pi$) are small enough to recompute on the spot. If you ever catch yourself quoting “radius goes as one over root height” without writing $r^2 h = k$ first, stop — the square root and its absence are exactly where the marks are won and lost.',
    },
    {
      kind: 'para',
      text: 'The aptitude register, collected in one place. “Two cylinders have equal radii and heights in ratio 2 : 3 — find the volume ratio” is the equal-radii law. “The radius is doubled and the height halved” is a two-factor product question: $r^2$ × 4 against $h$ × ½ nets $\\times 2$ — read it off the formula, factor by factor. “A cylinder is melted and recast” preserves volume, so $r^2 h$ is fixed. “Two cylinders have equal curved surface but heights $2$ and $8$ — compare radii” fixes $rh$: $r_1 \\cdot 2 = r_2 \\cdot 8$, so $r_1 : r_2 = 4 : 1$ — witness radii $8$ and $2$, whose products $8 \\cdot 2 = 2 \\cdot 8 = 16$ tie the bands equal. Whatever the costume, the move is identical: write the formula, fix the fixed thing, read the symbols.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the exam shape and two Illustrations                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape: two Illustrations' },
    {
      kind: 'para',
      text: 'Everything in this lesson was proved so that nothing in an examination has to be trusted on faith. The questions come in a small number of costumes, and each costume maps onto one proved law: surface questions map onto the unrolled band, capacity questions map onto the ladder plus the wall subtraction, diagonal questions map onto the two-Pythagoras machine, ratio questions map onto the four derivations of Section 6, and pipes — the favourite composite — map onto the annulus pushed through a length. The callout below collects the register; the two Illustrations that follow then run the two richest costumes end to end, at examination wording, with every number recomputed and every cross-check shown.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of prisms and cylinders',
      text: 'Six costumes, six proved tools. (1) Prism census: $V = A \\times h$ (equation 10.3), $\\mathrm{LSA} = p \\times h$, $\\mathrm{TSA} = \\mathrm{LSA} + 2A$ — the 3-4-5 prism’s 60 / 120 / 132 is the template. (2) Cylinder census: $V = \\pi r^2 h$, band $2\\pi r h$, total $2\\pi r(h+r)$ (equation 10.4) — keep exact multiples of $\\pi$ to the last step. (3) Capacity: multiply, convert along the litre ladder ($1000\\ \\mathrm{cm}^3 = 1\\ \\mathrm{L}$), and subtract walls from BOTH ends of each dimension when the tank has them. (4) The diagonal machine: two Pythagoras applications, $d^2 = l^2 + b^2 + h^2$ — floor first, then vertical; the longest-pole question is this machine. (5) Ratio laws: fix $r^2 h$ or $rh$ and read $r \\propto 1/\\sqrt{h}$ or $1/h$ — square-root versus linear is the discriminator. (6) Pipes and composites: ring $\\pi(R^2 - r^2)$ times the length for metal; outer and inner bands for surface. Cost questions wrap a rate around any of these — divide by the rate’s unit before multiplying.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the water-tank painting contract',
      steps: [
        'Set-up: a closed rectangular tank measures $50 \\times 40 \\times 30$ (centimetres, outer). Two questions arrive together: what is its capacity in litres, and what will it cost to paint all six outside faces at ₹2 per $100\\ \\mathrm{cm}^2$?',
        'Capacity: the tank is closed, so for the capacity-vs-outer question on a thin wall we read the ask carefully — the examination here says outer measure and a painting bill, so capacity first the plain way: $V = 50 \\cdot 40 \\cdot 30 = 60{,}000\\ \\mathrm{cm}^3$.',
        'Convert along the ladder: $60{,}000\\ \\mathrm{cm}^3 = 60\\ \\mathrm{L}$. Sanity check: a huggable box, sixty litres — plausible.',
        'Painting: the three distinct face areas are $50 \\cdot 40 = 2000$, $40 \\cdot 30 = 1200$ and $50 \\cdot 30 = 1500$; each appears twice, so $\\mathrm{TSA} = 2(2000 + 1200 + 1500) = 2 \\cdot 4700 = 9400\\ \\mathrm{cm}^2$.',
        'Cost: $9400\\ \\mathrm{cm}^2$ is $94$ hundreds of square centimetres, and $94 \\times 2 = 188$ — the bill is ₹188.',
        'Cross-check: the product law of Section 2 agrees the box is consistent — faces $2000, 1200, 1500$ would force $V = \\sqrt{2000 \\cdot 1200 \\cdot 1500} = \\sqrt{3.6 \\times 10^9} = 60{,}000$ — exactly the volume computed, two routes, one answer.',
      ],
      answer: 'capacity 60,000 cm³ = 60 L; painting bill 9400 cm² × ₹2/100 = ₹188',
    },
    {
      kind: 'figure',
      caption: 'The pipe as the exam draws it: the metal is the ring between outer radius 5 and inner radius 4 — area $\\pi(R^2 - r^2) = 9\\pi \\approx 28.2743339$ — pushed through a length of 20, giving $9\\pi \\times 20 = 180\\pi \\approx 565.4866776$ of metal, with the side view showing the two dashed wall lines.',
      svg: geo102FigB8(),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the metal in the pipe',
      steps: [
        'Set-up: a hollow metal pipe is $20\\ \\mathrm{cm}$ long; its outer radius is $5\\ \\mathrm{cm}$ and its inner radius is $4\\ \\mathrm{cm}$. Find the volume of metal, and the total surface area of the pipe.',
        'The cross-section: the metal is the annulus between the two circles. Ring area $= \\pi(R^2 - r^2) = \\pi(25 - 16) = 9\\pi \\approx 28.2743339\\ \\mathrm{cm}^2$ — the difference of two discs, inner taken from outer.',
        'Metal volume: the ring pushed through the length — $9\\pi \\times 20 = 180\\pi \\approx 565.4866776\\ \\mathrm{cm}^3$. This is equation 10.3 twice: outer cylinder minus inner cylinder, $\\pi \\cdot 25 \\cdot 20 - \\pi \\cdot 16 \\cdot 20 = 500\\pi - 320\\pi = 180\\pi$.',
        'Outer band: $\\mathrm{CSA}_{outer} = 2\\pi R h = 2\\pi \\cdot 5 \\cdot 20 = 200\\pi \\approx 628.3185307\\ \\mathrm{cm}^2$.',
        'Inner band: the water-side wall — $\\mathrm{CSA}_{inner} = 2\\pi r h = 2\\pi \\cdot 4 \\cdot 20 = 160\\pi \\approx 502.6548246\\ \\mathrm{cm}^2$.',
        'The two end rings: each is the annulus $9\\pi$, so together $18\\pi \\approx 56.5486678\\ \\mathrm{cm}^2$.',
        'Total surface: $200\\pi + 160\\pi + 18\\pi = 378\\pi \\approx 1187.5220231\\ \\mathrm{cm}^2$ — every term an exact multiple of $\\pi$ until the final conversion.',
        'Cross-check: metal by the difference route, $500\\pi - 320\\pi = 180\\pi$, matches the ring route — the annulus and the subtracted cylinders are the same computation wearing two costumes.',
      ],
      answer: 'metal 180π ≈ 565.4866776 cm³; total surface 378π ≈ 1187.5220231 cm²',
    },
    {
      kind: 'para',
      text: 'The toolkit is now complete, and everything from here is these laws wearing new numbers. The self-check quiz and the practice ladder that follow run each costume in turn — a census, an unroll, a walled tank, a diagonal, a ratio, a pipe — and every solution keeps the discipline this body established: write the proved law, keep exact multiples of $\\pi$ to the last step, convert once, and cross-check any number that a second route can reach. If a result ever disagrees with one of the witnesses priced above — the 60 / 120 / 132 prism, the $490\\pi$ cylinder, the 17 pole, the 51.07-litre cavity — the error is yours, not the mathematics’s.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [4,2,0,3,1] — PINNED, exact 42031)                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A right triangular prism has the 3-4-5 right triangle as its base and stands 10 units tall. What is its total surface area?',
          options: [
            '60 — the caps are triangles, so area and volume trade places',
            '120 — the lateral band is the whole surface',
            '126 — the band plus one cap',
            '144 — the band plus the two caps priced at 12 each',
            '132 — band 12 × 10 = 120 plus two caps 2 × 6 = 12',
          ],
          answer: 4,
          explain: 'The census runs: base area $\\tfrac{1}{2} \\cdot 3 \\cdot 4 = 6$; perimeter $3 + 4 + 5 = 12$; band $p \\times h = 12 \\times 10 = 120$; caps $2 \\times 6 = 12$; total $120 + 12 = 132$. Option (a) is the VOLUME ($6 \\times 10 = 60$) answering a different question — volume and surface are the twins the examination deliberately keeps apart. Option (b) prices only the unrolled band and forgets that both caps are still exposed. Option (c) adds one cap, but a prism has two congruent bases, top and bottom. Option (d) doubles the pair again: each cap is $6$, the pair is $12$, not $24$. The three census numbers 60 / 120 / 132 — volume, lateral, total — are exactly the trio the lesson pinned.',
        },
        {
          q: 'The closed cylinder $r = 7$, $h = 10$ is wrapped and lidded. Its total surface area is:',
          options: [
            '140π ≈ 439.8229715 — the unrolled band alone',
            '490π ≈ 1539.3804003 — the census number the lesson pinned',
            '238π ≈ 747.6990518 — the band 140π plus both caps 98π',
            '189π ≈ 593.7610115 — the band plus one cap',
            '154π ≈ 483.8052687 — the caps priced as rims, 2πr each, not discs',
          ],
          answer: 2,
          explain: 'Total = band + two caps: $2\\pi r h + 2\\pi r^2 = 140\\pi + 98\\pi = 238\\pi \\approx 747.6990518$, and the factored law agrees at once: $2\\pi r(h + r) = 2\\pi \\cdot 7 \\cdot 17 = 238\\pi$. Option (a) is the curved band only — the two lids are still missing. Option (b) is the VOLUME ($\\pi r^2 h = 490\\pi$): a genuinely pinned number, but the answer to a different question. Option (c) drops one cap, and a closed cylinder has two. Option (d) prices each cap by its rim length $2\\pi r = 14\\pi$ instead of its area $\\pi r^2 = 49\\pi$ — a rim is a length, a cap is a disc, and the census table exists to keep that distinction loud.',
        },
        {
          q: 'A room is 12 long, 9 deep and 8 high. The longest straight pole it admits, corner to corner through the open air, is:',
          options: [
            '17 — floor diagonal 15 first ($12^2 + 9^2 = 225$), then $15^2 + 8^2 = 289$',
            '15 — the floor diagonal already reaches the farthest point',
            '29 — the pole travels 12 + 9 + 8 along the walls',
            '8 — the height limits every direction',
            '≈ 17.49 — Pythagoras run with the depth 9 again as the vertical leg ($15^2 + 9^2 = 306$)',
          ],
          answer: 0,
          explain: 'The machine, applied twice: the floor diagonal is $\\sqrt{144 + 81} = \\sqrt{225} = 15$; the vertical edge stands perpendicular to the whole floor plane, hence to that diagonal, and the body diagonal closes $15^2 + 8^2 = 225 + 64 = 289 = 17^2$. Option (b) stops at the floor — the farthest corner sits 8 above the far floor corner, and $17 > 15$ is the pecking order check. Option (c) adds the edges, which is the distance a bug walks along the walls; a straight pole cuts through the air, and the saving from 29 to 17 is precisely what the diagonal measures. Option (d) prices the shortest direction, not the longest. Option (e) re-uses the depth as the vertical leg; the vertical leg is the height 8, and only $15^2 + 8^2$ lands on the perfect square $289 = 17^2$.',
        },
        {
          q: 'A closed tank measures $50 \\times 40 \\times 30$ outside, with walls 1 cm thick on all six sides. Its capacity — what the cavity actually holds — is:',
          options: [
            '60 L — capacity and outer volume are the same number',
            '59.241 L — each dimension loses one wall: 49 × 39 × 31',
            '54.72 L — 48 × 38 × 30: the base and sides subtracted, top forgotten',
            '51.072 L — 48 × 38 × 28 = 51,072 cm³, every dimension losing two walls',
            '43.056 L — 46 × 36 × 26, the walls subtracted twice over',
          ],
          answer: 3,
          explain: 'Each dimension is spanned by two faces, so each loses two wall thicknesses: $(50 - 2)(40 - 2)(30 - 2) = 48 \\cdot 38 \\cdot 28 = 51{,}072\\ \\mathrm{cm}^3 = 51.072\\ \\mathrm{L}$. The brick the walls use up is $60{,}000 - 51{,}072 = 8{,}928\\ \\mathrm{cm}^3$, confirmed by the shell decomposition $4000 + 2800 + 2128$. Option (a) prices the OUTER volume — the space the tank occupies, not what it holds; the water only ever touches the cavity. Option (b) subtracts the wall once per dimension ($-t$), but every dimension meets two walls, so the honest subtraction is $-2t$. Option (c) forgets the top: the height also loses a base and a lid, giving 28, not 30. Option (e) over-corrects, subtracting four thicknesses per dimension; the walls sit exactly $2t$ in from each outer measure, no more.',
        },
        {
          q: 'A cylinder of radius 6 and height 2 is melted and recast as a cylinder four times as tall. The new radius is:',
          options: [
            '24 — losing height, the radius must grow to compensate',
            '3 — volume fixed means $r^2 h$ fixed: $6 \\cdot 6 \\cdot 2 = 72 = 3 \\cdot 3 \\cdot 8$',
            '6 — melting preserves the volume, so it preserves the radius too',
            '1.5 — the radius falls by the same factor as the height rose: $r \\propto 1/h$',
            '12 — a taller cylinder must be wider to hold the same amount',
          ],
          answer: 1,
          explain: 'Melting preserves volume, so $r^2 h$ is fixed: $6 \\cdot 6 \\cdot 2 = 72$ before, so $3 \\cdot 3 \\cdot h = 72$ after and $h = 8$ — both cylinders hold $\\pi \\cdot 72 = 72\\pi \\approx 226.1946711$. Because the radius enters SQUARED, the compensation takes its square root: height × 4 forces radius ÷ 2, the law $r \\propto 1/\\sqrt{h}$. Option (a) inverts the direction — taller AND wider together would grow the volume. Option (c) confuses preserving the volume with preserving the shape. Option (d) imports the band law: equal CSA fixes $rh$ and gives the linear $r \\propto 1/h$, but the question fixes the VOLUME, $r^2 h$ — square root versus linear is exactly the discriminator the lesson derived. Option (e) contradicts the fixed product: widening while heightening multiplies both factors.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — L1..L6, every one solved (key: numbers are pinned)  */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Censuses, Unrolls, Walls, Poles and Ratios',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'A closed cuboid measures $25 \\times 10 \\times 2$ (centimetres). Price its volume and its total surface area, and cross-check the volume by the product law of Section 2.',
            solution: [
              'Split the census: the volume is the machine of equation 10.3; the surface doubles the three distinct face areas.',
              'Volume: $V = 25 \\cdot 10 \\cdot 2 = 500\\ \\mathrm{cm}^3$ — the base region pushed through the height.',
              'Face areas: $25 \\cdot 10 = 250$, $10 \\cdot 2 = 20$, $25 \\cdot 2 = 50$ — the three distinct pairs.',
              'Total surface: $2(250 + 20 + 50) = 2 \\cdot 320 = 640\\ \\mathrm{cm}^2$.',
              'Check by the product law: $\\sqrt{250 \\cdot 20 \\cdot 50} = \\sqrt{250000} = 500$ — the three faces force exactly this volume.',
              'Hence V = 500 cm³ and TSA = 640 cm², cross-checked two routes.',
            ],
            answer: 'V = 500 cm³; TSA = 640 cm²; product law √(250·20·50) = 500 agrees.',
          },
          {
            q: 'The cube $a = 4$. Give its volume, its total surface, and the full pecking order edge < face diagonal < body diagonal, each with its value.',
            solution: [
              'Volume: $a^3 = 64$.',
              'Surface: six identical squares, $6a^2 = 6 \\cdot 16 = 96$.',
              'Face diagonal (first Pythagoras): $a\\sqrt{2} = 4\\sqrt{2} \\approx 5.6568542$.',
              'Body diagonal (second Pythagoras): $a\\sqrt{3} = 4\\sqrt{3} \\approx 6.9282032$, with $d^2 = 3a^2 = 48$.',
              'Pecking order: $4 < 5.6568542 < 6.9282032$ — edge, face diagonal, body diagonal.',
              'Hence V = 64, TSA = 96, face diagonal $4\\sqrt{2} \\approx 5.6568542$, body diagonal $4\\sqrt{3} \\approx 6.9282032$.',
            ],
            answer: 'V = 64; TSA = 96; face diagonal 4√2 ≈ 5.6568542 < body diagonal 4√3 ≈ 6.9282032.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'A right triangular prism has the 3-4-5 right triangle as its base and stands 10 tall. Run the full census: volume, lateral area, total surface.',
            solution: [
              'Take the base first: the 3-4-5 triangle is right with legs 3 and 4, so its area is $\\tfrac{1}{2} \\cdot 3 \\cdot 4 = 6$.',
              'Volume: $6 \\times 10 = 60$ — equation 10.3, which never looks inside the base.',
              'Now the band: perimeter $3 + 4 + 5 = 12$, so the unrolled rectangle is $12 \\times 10$.',
              'Lateral area: $12 \\times 10 = 120$.',
              'Caps: $2 \\times 6 = 12$; total surface $120 + 12 = 132$.',
              'Hence V = 60, LSA = 120, TSA = 132 — the pinned trio.',
            ],
            answer: 'V = 60; LSA = 120; TSA = 132.',
          },
          {
            q: 'The witness cylinder $r = 7$, $h = 10$. Price the volume, and unroll the label: give its width and its area, keeping exact multiples of $\\pi$ to the last step.',
            solution: [
              'Base disc: $\\pi r^2 = 49\\pi$.',
              'Volume: $49\\pi \\times 10 = 490\\pi \\approx 1539.3804003$.',
              'Unroll the band: the rectangle is one full wrap wide, $2\\pi r = 14\\pi \\approx 43.9822972$, and $h = 10$ tall.',
              'Band area: $14\\pi \\times 10 = 140\\pi \\approx 439.8229715$.',
              'Sense check: the band is a rectangle whose width at this radius exceeds four diameters — $14\\pi > 4 \\cdot 7$ — the wrap is generous, as a rim should be.',
              'Hence V = 490π ≈ 1539.3804003; label width 14π ≈ 43.9822972, band 140π ≈ 439.8229715.',
            ],
            answer: 'V = 490π ≈ 1539.3804003; width 14π ≈ 43.9822972; band 140π ≈ 439.8229715.',
          },
          {
            q: 'A stack of paper reams, each face $6 \\times 4$, stands 8 high. The whole stack is sheared sideways so it leans. Price both stacks, and name the principle that forces the agreement.',
            solution: [
              'Upright stack: base $6 \\times 4 = 24$, height 8 — $V = 24 \\times 8 = 192$.',
              'Sheared stack: no layer is added or removed, and every horizontal slice is still the $6 \\times 4$ rectangle of area 24 — the shear translates, never stretches.',
              'So check the Cavalieri conditions: equal heights (8) and equal slice areas (24) at every level.',
              'Volume: $24 \\times 8 = 192$ — the same, right or oblique.',
              'The honest flag: the principle is stated exactly and verified by the 10.1 experiment; its full proof belongs to Integral Calculus.',
              'Hence both stacks price 192, by Cavalieri’s principle.',
            ],
            answer: 'both 192; Cavalieri’s principle forces the agreement (proof flagged to calculus).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A cuboid has three mutually perpendicular face areas 60, 32 and 15. Recover its volume, and verify by recovering the side lengths and recomputing every face.',
            solution: [
              'Take the product law: $A_1A_2A_3 = (abc)^2$, because each side length appears twice in the product.',
              'Compute: $60 \\cdot 32 = 1920$, and $1920 \\cdot 15 = 28800$.',
              'So $V = \\sqrt{28800} = 120\\sqrt{2} \\approx 169.7056275$.',
              'Now recover the sides: $a = V/A_2 = 120\\sqrt{2}/32 = 15\\sqrt{2}/4 \\approx 5.3033009$; $b = V/A_3 = 120\\sqrt{2}/15 = 8\\sqrt{2} \\approx 11.3137085$; $c = V/A_1 = 120\\sqrt{2}/60 = 2\\sqrt{2} \\approx 2.8284271$.',
              'Check every face: $ab = 5.3033009 \\times 11.3137085 = 60$; $bc = 11.3137085 \\times 2.8284271 = 32$; $ca = 2.8284271 \\times 5.3033009 = 15$ — all three reproduce.',
              'Hence $V = \\sqrt{28800} = 120\\sqrt{2} \\approx 169.7056275$, from sides $15\\sqrt{2}/4$, $8\\sqrt{2}$, $2\\sqrt{2}$.',
            ],
            answer: 'V = √(60·32·15) = √28800 = 120√2 ≈ 169.7056275.',
          },
          {
            q: 'A room is 12 m long, 9 m deep and 8 m high. Prove the longest straight pole it admits measures 17 m, running the two Pythagoras applications in order, and check the answer beats the floor diagonal.',
            solution: [
              'Floor first: the floor diagonal closes the right triangle with legs 12 and 9 (right angle at the near corner).',
              'Compute: $12^2 + 9^2 = 144 + 81 = 225 = 15^2$, so the floor diagonal is 15.',
              'Licence for the second step: the vertical edge stands perpendicular to the whole floor plane, hence to every floor line through its foot — including that diagonal.',
              'Body: $15^2 + 8^2 = 225 + 64 = 289 = 17^2$.',
              'Check the pecking order: $17 > 15$ (beats the floor diagonal) and $17^2 = 289 > 144$ (beats every single edge squared).',
              'Hence the pole is 17 m — floor 15 first, body 17 second.',
            ],
            answer: 'floor diagonal 15; body diagonal 17 — the pole is 17 m.',
            figures: [
              {
                caption: 'Solved on the figure: the two right triangles drawn flat and true to scale (8 px per metre) — the amber floor triangle closes $12^2 + 9^2 = 225 = 15^2$, and the orange vertical triangle takes that 15 as a leg and closes $15^2 + 8^2 = 289 = 17^2$.',
                svg: geo102FigS1(),
              },
            ],
          },
          {
            q: 'A closed tank measures $50 \\times 40 \\times 30$ centimetres. Run the capacity rhythm — multiply, convert, sanity-check — and state the litres.',
            solution: [
              'Multiply in cubic centimetres: $50 \\cdot 40 = 2000$, and $2000 \\cdot 30 = 60{,}000\\ \\mathrm{cm}^3$.',
              'Convert along the ladder: $1000\\ \\mathrm{cm}^3 = 1\\ \\mathrm{L}$, so $60{,}000\\ \\mathrm{cm}^3 = 60\\ \\mathrm{L}$.',
              'Sanity-check: sixty litres is a huggable household tank — plausible for a box of this size.',
              'Hence 60 L, by the multiply-convert-check rhythm.',
            ],
            answer: '60,000 cm³ = 60 L.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'The $50 \\times 40 \\times 30$ tank is built with walls 1 cm thick on all six sides. Compute the capacity of the cavity and the volume of the brick, and check the brick by decomposing the shell.',
            solution: [
              'Subtract two wall thicknesses from each dimension, one per face: $50 - 2 = 48$, $40 - 2 = 38$, $30 - 2 = 28$.',
              'Cavity: $48 \\cdot 38 = 1824$, and $1824 \\cdot 28 = 51{,}072\\ \\mathrm{cm}^3$ — the ladder reads $51.072\\ \\mathrm{L} \\approx 51.07\\ \\mathrm{L}$.',
              'Brick: $60{,}000 - 51{,}072 = 8{,}928\\ \\mathrm{cm}^3$.',
              'Now decompose the shell: bottom and top, $2 \\times (50 \\times 40 \\times 1) = 4000$; front and back, $2 \\times (50 \\times 28 \\times 1) = 2800$; left and right, $2 \\times (38 \\times 28 \\times 1) = 2128$.',
              'Sum: $4000 + 2800 + 2128 = 8928$ — the same 8,928 by a second, independent route.',
              'Hence capacity 51.072 L ≈ 51.07 L; brick 8,928 cm³, verified both ways.',
            ],
            answer: 'cavity 48×38×28 = 51,072 cm³ ≈ 51.07 L; brick 8,928 cm³ (two routes).',
          },
          {
            q: 'The witness cylinder $r = 7$, $h = 10$ is closed with two lids. Unroll its label to price the band, add the caps, and verify the total surface by the factored law $2\\pi r(h + r)$.',
            solution: [
              'Unroll: the band flattens to the rectangle of width one full wrap, $2\\pi r = 14\\pi \\approx 43.9822972$, and height 10.',
              'Band: $14\\pi \\times 10 = 140\\pi \\approx 439.8229715$.',
              'Caps: two discs of $49\\pi$, together $98\\pi \\approx 307.8760801$.',
              'Total: $140\\pi + 98\\pi = 238\\pi \\approx 747.6990518$.',
              'Check by the factored law: $2\\pi r(h + r) = 2\\pi \\cdot 7 \\cdot 17 = 238\\pi$ — addition and factoring agree.',
              'Hence band 140π ≈ 439.8229715, caps 98π ≈ 307.8760801, TSA 238π ≈ 747.6990518.',
            ],
            answer: 'width 14π ≈ 43.9822972; band 140π ≈ 439.8229715; TSA 238π ≈ 747.6990518.',
            figures: [
              {
                caption: 'Solved on the figure: band and caps at one scale (4.5 px per unit) — the rectangle $14\\pi \\times 10$ carries $140\\pi \\approx 439.82$, each cap disc carries $49\\pi$, and the closed cylinder prices $140\\pi + 98\\pi = 238\\pi \\approx 747.70$, confirmed by $2\\pi r(h + r) = 2\\pi \\cdot 7 \\cdot 17$.',
                svg: geo102FigS2(),
              },
            ],
          },
          {
            q: 'A metal pipe is 20 cm long; its outer radius is 5 cm and its inner radius is 4 cm. How much metal does it contain? Solve on the cross-section, then cross-check by subtracting cylinders.',
            solution: [
              'Split the solid at its cross-section: the metal is the annulus between the two circles.',
              'Ring area: $\\pi(R^2 - r^2) = \\pi(25 - 16) = 9\\pi \\approx 28.2743339\\ \\mathrm{cm}^2$ — the wall is 1 cm thick all round.',
              'The pipe is that ring pushed through the length: $V = 9\\pi \\times 20 = 180\\pi \\approx 565.4866776\\ \\mathrm{cm}^3$.',
              'Cross-check by the difference route: outer cylinder $\\pi \\cdot 25 \\cdot 20 = 500\\pi$ minus inner $\\pi \\cdot 16 \\cdot 20 = 320\\pi$.',
              'Compare: $500\\pi - 320\\pi = 180\\pi$ — the annulus and the subtracted cylinders are one computation in two costumes.',
              'Hence the metal is 180π ≈ 565.4866776 cm³.',
            ],
            answer: 'ring 9π ≈ 28.2743339 cm²; metal 9π × 20 = 180π ≈ 565.4866776 cm³.',
            figures: [
              {
                caption: 'Solved on the figure: the cross-section at 16 px per cm — the ring between outer radius 5 and inner radius 4 carries $9\\pi \\approx 28.27$, wall 1 cm marked — pushed through the length-20 side view (9 px per cm) to give $9\\pi \\times 20 = 180\\pi \\approx 565.49$ of metal.',
                svg: geo102FigS3(),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Two cylinders share radius 3; their heights are 4 and 6. Derive the volume ratio from the formula first, then confirm it on the witness volumes.',
            solution: [
              'Fix the radius: $V = \\pi r^2 h = \\pi \\cdot 9 \\cdot h$ — with $r$ fixed, the volume grows linearly in $h$.',
              'Witnesses: $\\pi \\cdot 9 \\cdot 4 = 36\\pi \\approx 113.0973355$ and $\\pi \\cdot 9 \\cdot 6 = 54\\pi \\approx 169.6460033$.',
              'Ratio: $36\\pi : 54\\pi = 2 : 3$ — exactly the height ratio $4 : 6$.',
              'The same reading prices the bands: with $r$ fixed, $\\mathrm{CSA} = 2\\pi r h$ grows as $h$ too.',
              'Hence 2 : 3, derived from $V = \\pi r^2 h$ and confirmed on 36π against 54π.',
            ],
            answer: '36π : 54π = 2 : 3, exactly the height ratio 4 : 6.',
          },
          {
            q: 'A cylinder of radius 6 and height 2 is melted and recast with radius 3. Find the new height, price both volumes, and state the proportionality the computation instantiates.',
            solution: [
              'Take the preserved quantity: melting keeps the volume, so $r^2 h$ is fixed.',
              'Old product: $6 \\cdot 6 \\cdot 2 = 72$; new requirement: $3 \\cdot 3 \\cdot h = 72$.',
              'So $9h = 72$ and $h = 8$.',
              'Price both: $\\pi \\cdot 36 \\cdot 2 = 72\\pi$ and $\\pi \\cdot 9 \\cdot 8 = 72\\pi$ — both $72\\pi \\approx 226.1946711$.',
              'Read the law: equal volumes force $r \\propto 1/\\sqrt{h}$ — height × 4 halved the radius, because the radius enters squared.',
              'Hence h = 8, both volumes 72π ≈ 226.1946711, the recast instantiating $r^2 h$ fixed.',
            ],
            answer: 'h = 8; both cylinders hold 72π ≈ 226.1946711 (r²h fixed at 72).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Produce the full census table of the witness cylinder $r = 7$, $h = 10$ — base area, volume, band, caps, total surface, label width — exact multiples of $\\pi$ first and decimals last, and verify the total surface by two independent routes.',
            solution: [
              'Split the census by law, one row per law.',
              'Base area: $\\pi r^2 = 49\\pi \\approx 153.9380400$.',
              'Volume: $49\\pi \\times 10 = 490\\pi \\approx 1539.3804003$.',
              'Band: $2\\pi r h = 140\\pi \\approx 439.8229715$; caps: $2\\pi r^2 = 98\\pi \\approx 307.8760801$.',
              'Total surface, route one — add: $140\\pi + 98\\pi = 238\\pi \\approx 747.6990518$.',
              'Total surface, route two — factor: $2\\pi r(h + r) = 2\\pi \\cdot 7 \\cdot 17 = 238\\pi$ — the routes agree exactly.',
              'Label width: $2\\pi r = 14\\pi \\approx 43.9822972$.',
              'Hence the six-row census: 49π, 490π ≈ 1539.3804003, 140π ≈ 439.8229715, 98π ≈ 307.8760801, 238π ≈ 747.6990518, width 14π ≈ 43.9822972 — TSA verified twice.',
            ],
            answer: '49π; 490π ≈ 1539.3804003; 140π ≈ 439.8229715; 98π ≈ 307.8760801; 238π ≈ 747.6990518; width 14π ≈ 43.9822972.',
          },
          {
            q: 'Audit the Illustration-2 pipe completely: metal volume, outer band, inner band, the two end rings, and total surface — as a witness table in exact multiples of $\\pi$, with the metal cross-checked by the difference route.',
            solution: [
              'Row one — metal: ring $\\pi(25 - 16) = 9\\pi$, pushed through 20: $9\\pi \\times 20 = 180\\pi \\approx 565.4866776$.',
              'Row two — outer band: $2\\pi R h = 2\\pi \\cdot 5 \\cdot 20 = 200\\pi \\approx 628.3185307$.',
              'Row three — inner band: $2\\pi r h = 2\\pi \\cdot 4 \\cdot 20 = 160\\pi \\approx 502.6548246$.',
              'Row four — end rings: $2 \\times 9\\pi = 18\\pi \\approx 56.5486678$.',
              'Total surface: $200\\pi + 160\\pi + 18\\pi = 378\\pi \\approx 1187.5220231$.',
              'Cross-check the metal: outer cylinder minus inner, $500\\pi - 320\\pi = 180\\pi$ — agrees with the ring route to the last multiple of $\\pi$.',
              'Hence the audit: metal 180π ≈ 565.4866776 cm³; surface 378π ≈ 1187.5220231 cm².',
            ],
            answer: 'metal 180π ≈ 565.4866776 cm³; outer 200π; inner 160π; rings 18π; total 378π ≈ 1187.5220231 cm².',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The uniform cross-section machine (equation 10.3)',
      latex: 'V \\; = \\; A_{\\text{base}} \\times h',
      note: 'prisms and cylinders, right or oblique alike; witnesses: 3-4-5 prism $6 \\times 10 = 60$; cylinder $49\\pi \\times 10 = 490\\pi \\approx 1539.3804003$; oblique = right: $24 \\times 8 = 192$',
    },
    {
      kind: 'formula',
      name: 'Right prism: the unrolled band and the two caps',
      latex: '\\mathrm{LSA} \\; = \\; p \\times h, \\qquad \\mathrm{TSA} \\; = \\; \\mathrm{LSA} + 2A',
      note: 'witness: the 3-4-5 prism at height 10 — perimeter $12$, band $120$, caps $12$, total $132$',
    },
    {
      kind: 'formula',
      name: 'Cylinder: the unrolled label (equation 10.4)',
      latex: '\\mathrm{CSA} \\; = \\; 2\\pi r h, \\qquad \\mathrm{TSA} \\; = \\; 2\\pi r\\,(h + r)',
      note: 'witness $r = 7$, $h = 10$: band $140\\pi \\approx 439.8229715$, total $238\\pi \\approx 747.6990518$, label width $14\\pi \\approx 43.9822972$',
    },
    {
      kind: 'formula',
      name: 'The cuboid product law',
      latex: 'V \\; = \\; \\sqrt{A_1 A_2 A_3}',
      note: 'three mutually perpendicular face areas force the volume, since each side appears twice in the product; witness $\\sqrt{60 \\cdot 32 \\cdot 15} = \\sqrt{28800} = 120\\sqrt{2} \\approx 169.7056275$',
    },
    {
      kind: 'formula',
      name: 'The body diagonal (three-squares law)',
      latex: 'd \\; = \\; \\sqrt{l^2 + b^2 + h^2}, \\qquad d_{\\text{cube}} \\; = \\; a\\sqrt{3}',
      note: 'proved by two Pythagoras applications, floor first: room $12 \\times 9 \\times 8$ gives $15$ then $17$; cube $a = 4$: $d^2 = 3a^2 = 48$, $d = 4\\sqrt{3} \\approx 6.9282032$',
    },
    {
      kind: 'formula',
      name: 'Capacity: the litre ladder and the walled cavity',
      latex: '1000\\ \\mathrm{cm}^3 \\; = \\; 1\\ \\mathrm{L}, \\qquad V_{\\text{cavity}} \\; = \\; (L - 2t)(B - 2t)(H - 2t)',
      note: 'witness: outer $50 \\times 40 \\times 30 = 60{,}000\\ \\mathrm{cm}^3 = 60\\ \\mathrm{L}$; walls 1 give cavity $48 \\cdot 38 \\cdot 28 = 51{,}072\\ \\mathrm{cm}^3 \\approx 51.07\\ \\mathrm{L}$ and brick $8{,}928\\ \\mathrm{cm}^3$',
    },
    {
      kind: 'formula',
      name: 'The cylinder ratio laws and the pipe',
      latex: 'r^2 h \\text{ fixed} \\; \\Rightarrow \\; r \\propto 1/\\sqrt{h}, \\qquad rh \\text{ fixed} \\; \\Rightarrow \\; r \\propto 1/h, \\qquad V_{\\text{pipe}} \\; = \\; \\pi(R^2 - r^2)\\, h',
      note: 'equal radii: $V \\propto h$ (witness $36\\pi : 54\\pi = 2 : 3$); equal heights: $V \\propto r^2$; equal volumes: witness $6 \\cdot 6 \\cdot 2 = 3 \\cdot 3 \\cdot 8 = 72$; pipe outer 5 inner 4 length 20: $9\\pi \\times 20 = 180\\pi \\approx 565.4866776$',
    },
    {
      kind: 'terms',
      items: [
        { term: 'prism', def: 'A solid swept by translating a polygonal base along a straight line: two congruent parallel bases joined by parallelogram lateral faces, and the same cross-section at every level. Volume $A \\times h$ by equation 10.3; witness the 3-4-5 prism at height 10, $V = 60$.' },
        { term: 'right prism', def: 'A prism pushed perpendicular to its base planes: the lateral faces are rectangles and the lateral edge length equals the perpendicular height $h$. Every examination surface question means this member: $\\mathrm{LSA} = p \\times h$.' },
        { term: 'oblique prism', def: 'A prism pushed along a tilt: the lateral faces shear into parallelograms and the lateral edges outgrow the height, but the volume does not move — Cavalieri prices it at the same $A \\times h$. Witness: base $6 \\times 4$, height 8, right or oblique, both $192$.' },
        { term: 'lateral surface', def: 'The band of side walls between the two bases — the part a label could wrap. A right prism’s band unrolls to the rectangle $p \\times h$; a cylinder’s to $2\\pi r h$; on a cylinder the words lateral and curved name the same band.' },
        { term: 'cylinder', def: 'The circular member of the uniform cross-section family: a disc pushed through a height $h$. Volume $\\pi r^2 h$; witness $r = 7$, $h = 10$: $V = 490\\pi \\approx 1539.3804003$, total surface $238\\pi \\approx 747.6990518$.' },
        { term: 'unrolled label', def: 'The cylinder’s curved band flattened without distortion: a rectangle of width one full wrap $2\\pi r$ and height $h$, area $2\\pi r h$. At $r = 7$ the width is $14\\pi \\approx 43.9822972$ and the band is $140\\pi \\approx 439.8229715$.' },
        { term: 'body diagonal', def: 'The segment joining opposite corners of a cuboid through its interior — the longest straight distance the box hosts, and the aptitude archetype of the longest pole. Priced by two Pythagoras applications; the 12-9-8 room admits a pole of 17.' },
        { term: 'three-squares law', def: 'The machine’s one-shot shadow: $d^2 = l^2 + b^2 + h^2$. On the cube it reads $d^2 = 3a^2$ — at $a = 4$, $d = 4\\sqrt{3} \\approx 6.9282032$, about 73% longer than the edge.' },
        { term: 'capacity', def: 'The volume a container’s cavity can hold, quoted in litres: for a walled tank it is the inner volume, not the outer one. Witness: outer $50 \\times 40 \\times 30$ with 1 cm walls holds $48 \\cdot 38 \\cdot 28 = 51{,}072\\ \\mathrm{cm}^3 \\approx 51.07\\ \\mathrm{L}$.' },
        { term: 'litre ladder', def: 'The bridge between cubic and poured units: $1\\ \\mathrm{cm}^3 = 1\\ \\mathrm{mL}$, $1000\\ \\mathrm{cm}^3 = 1\\ \\mathrm{L}$, $1\\ \\mathrm{m}^3 = 1000\\ \\mathrm{L}$. The $50 \\times 40 \\times 30$ tank holds $60{,}000\\ \\mathrm{cm}^3 = 60\\ \\mathrm{L}$.' },
        { term: 'annulus', def: 'The ring between two concentric circles, area $\\pi(R^2 - r^2)$ — a pipe’s cross-section. Outer 5, inner 4: ring $9\\pi \\approx 28.2743339$; pushed through length 20: metal $180\\pi \\approx 565.4866776$.' },
        { term: 'product law', def: 'A cuboid’s volume from its three mutually perpendicular face areas: $V = \\sqrt{A_1 A_2 A_3}$, because each side length appears twice in the product. Witness faces 60, 32, 15: $\\sqrt{28800} = 120\\sqrt{2} \\approx 169.7056275$.' },
      ],
    },
    {
      kind: 'para',
      text: 'The chapter’s spine is now visible. Lesson 10.1 looked inside solids with a knife; this lesson built the family the knife found: push a flat base along a line, every slice is the base again, and base × height prices prisms and cylinders alike — right or oblique, polygon or disc. Around that one machine the lesson hung everything an examination asks: the unrolled band for surface, the two-Pythagoras machine for the pole in the room, the litre ladder and the wall subtraction for capacity, the ratio laws read off $r^2 h$ and $rh$, and the annulus pushed through a length for pipes. What comes next breaks the pattern on purpose. Lesson 10.3 takes up the pointed family — pyramids and cones — whose slices shrink as the solid rises toward the apex, so the base × height machine overcounts by exactly a factor of three. How that factor is earned, and why it survives every shape of point, is the next lesson’s work; this lesson’s machine will remain the base camp it is checked against.',
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
