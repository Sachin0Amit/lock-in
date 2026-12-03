import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — violet family,      */
/* hue-shifted to the pointed-solid chapter; seat C of RUN 141)        */
/* ------------------------------------------------------------------ */
const c103 = {
  ink: '#4c1d95', // primary text — deep violet ink
  mid: '#b45309', // mid amber — axes, shapes, structure
  teal: '#0f766e', // captions, water, secondary structure
  amber: '#d97706', // heights, connectors, key values
  orange: '#ea580c', // slants, ticks, witness values
  red: '#b91c1c', // centres, right angles, the flagged
  green: '#15803d', // verdicts, agreements
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ede9fe', // violet tinted fill
  sep: '#fde68a', // light separators
  faint: '#fbbf24', // faint arcs, grids
  white: '#ffffff',
  paper: '#fffbeb',
}
const f103 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo103 SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const geo103Txt = (
  x: number, y: number, s: string,
  size = 13, color = c103.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo103Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c103.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo103Dot = (x: number, y: number, color = c103.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo103Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo103Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill: string, fillOp: number, stroke: string, w = 2.2, dash = '',
): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo103RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c103.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo103Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo103Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo103Circ = (cx: number, cy: number, r: number, color = c103.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** filled sector: math angles m0..m1 in degrees, anticlockwise positive */
const geo103Sector = (
  cx: number, cy: number, r: number, m0: number, m1: number,
  fill: string, fillOp: number,
): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fill}" fill-opacity="${fillOp}"/>`
}

/** equal-length tick marks across a segment at (x, y), segment direction ang (deg) */
const geo103Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 4.5, gap = 5.5): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const vx = -uy, vy = ux
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo103Line(x + ux * o - vx * half, y + uy * o - vy * half, x + ux * o + vx * half, y + uy * o + vy * half, color, 2.2)
  }
  return s
}

/** vertical dimension line with end ticks and a horizontal label */
const geo103DimV = (x: number, yTop: number, yBot: number, label: string, color: string, anchor: 'start' | 'end' = 'end', off = 12, dash = ''): string => {
  const t = 6
  return geo103Line(x, yTop, x, yBot, color, 1.6, dash) +
    geo103Line(x - t, yTop, x + t, yTop, color, 1.6) +
    geo103Line(x - t, yBot, x + t, yBot, color, 1.6) +
    geo103Txt(x + (anchor === 'start' ? off : -off), (yTop + yBot) / 2 + 4, label, 11.5, color, anchor)
}

const geo103Svg = (w: number, h: number, aria: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${aria}" xmlns="http://www.w3.org/2000/svg"><title>${aria}</title><desc>Lesson 10.3 diagram: ${aria}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g103num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the square pyramid, anatomy of a point             */
/* ------------------------------------------------------------------ */
const geo103Fig1 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE SQUARE PYRAMID — ANATOMY OF A POINT', 13, c103.ink, 'middle', '700'))
  // left: the solid in oblique projection (base 10, height 12, schematic depth)
  const V: [number, number] = [255, 80]
  const A: [number, number] = [135, 390], B: [number, number] = [375, 390], C: [number, number] = [455, 340], D: [number, number] = [215, 340]
  const M: [number, number] = [255, 390] // front side midpoint
  const O: [number, number] = [295, 365] // base centre
  parts.push(geo103Poly([A, B, C, D], c103.panel2, 0.45, 'none', 0))
  parts.push(geo103Line(A[0], A[1], C[0], C[1], c103.faint, 1.4, '3 4'))
  parts.push(geo103Line(B[0], B[1], D[0], D[1], c103.faint, 1.4, '3 4'))
  parts.push(geo103Poly([V, A, B], c103.panel, 0.4, 'none', 0))
  parts.push(geo103Line(V[0], V[1], C[0], C[1], c103.ink, 2.2))
  parts.push(geo103Line(V[0], V[1], D[0], D[1], c103.ink, 2.2))
  parts.push(geo103Poly([A, B, C, D], c103.panel2, 0, c103.ink, 2.2))
  parts.push(geo103Poly([V, A, B], c103.panel, 0, c103.ink, 2.4))
  parts.push(geo103Line(V[0], V[1], O[0], O[1], c103.amber, 2.2, '5 4'))
  parts.push(geo103Line(O[0], O[1], M[0], M[1], c103.amber, 2.2, '5 4'))
  parts.push(geo103Line(V[0], V[1], M[0], M[1], c103.orange, 3.2))
  parts.push(geo103RA(O[0], O[1], -0.14, -0.99, -0.85, 0.53, 12, c103.amber))
  parts.push(geo103Dot(V[0], V[1], c103.red, 4.5))
  parts.push(geo103Dot(O[0], O[1], c103.amber, 3.5), geo103Dot(M[0], M[1], c103.orange, 3.5))
  parts.push(geo103Txt(V[0] + 14, V[1] + 2, 'V (apex)', 12, c103.red, 'start'))
  parts.push(geo103Txt(255, 410, 'a = 10', 11.5, c103.ink))
  parts.push(geo103Txt(287, 226, 'h = 12', 11.5, c103.amber, 'start'))
  parts.push(geo103Txt(236, 248, 's = 13', 11.5, c103.orange, 'end'))
  parts.push(geo103Txt(305, 362, 'O', 11, c103.amber, 'start'))
  parts.push(geo103Txt(266, 383, 'M', 10.5, c103.orange, 'start'))
  parts.push(geo103Txt(368, 200, 'lateral edge', 10.5, c103.teal, 'start'))
  // right: the hidden right triangle, true to scale (17 px per unit)
  const O2: [number, number] = [490, 390], M2: [number, number] = [575, 390], V2: [number, number] = [490, 186]
  parts.push(geo103Txt(532, 152, 'the face-slant machine', 12, c103.teal, 'middle', '700'))
  parts.push(geo103Line(O2[0], O2[1], V2[0], V2[1], c103.amber, 2.6))
  parts.push(geo103Line(O2[0], O2[1], M2[0], M2[1], c103.amber, 2.6))
  parts.push(geo103Line(V2[0], V2[1], M2[0], M2[1], c103.orange, 3))
  parts.push(geo103RA(O2[0], O2[1], 1, 0, 0, -1, 11, c103.red))
  parts.push(geo103Dot(V2[0], V2[1], c103.red, 4), geo103Dot(M2[0], M2[1], c103.orange, 3.5), geo103Dot(O2[0], O2[1], c103.amber, 3.5))
  parts.push(geo103Txt(532, 410, 'a/2 = 5', 11, c103.amber))
  parts.push(geo103Txt(478, 292, 'h = 12', 11, c103.amber, 'end'))
  parts.push(geo103Txt(540, 282, 's = 13', 11.5, c103.orange, 'start', '700'))
  parts.push(geo103Txt(320, 438, 'the face slant s = 13 ends at a side midpoint — the hidden 5-12-13 inside the pyramid', 11.5, c103.teal))
  parts.push(geo103Txt(320, 456, 'the lateral edge e = √(h² + (a√2/2)²) = √194 ≈ 13.9283883 ends at a corner — never confuse the two', 11.5, c103.ink))
  return geo103Svg(640, 474, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the three-pyramids dissection (edge 6)             */
/* ------------------------------------------------------------------ */
const geo103Fig2 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE THREE-PYRAMIDS DISSECTION — 216 = 72 + 72 + 72', 13, c103.ink, 'middle', '700'))
  const FBL: [number, number] = [160, 438], FBR: [number, number] = [400, 438], FTR: [number, number] = [400, 198], FTL: [number, number] = [160, 198]
  const BBL: [number, number] = [292, 330], BBR: [number, number] = [532, 330], BTR: [number, number] = [532, 92], BTL: [number, number] = [292, 92]
  // the three pyramid bases, tinted
  parts.push(geo103Poly([FBL, FBR, BBR, BBL], c103.teal, 0.13, 'none', 0)) // bottom base
  parts.push(geo103Poly([FBL, FTL, BTL, BBL], c103.panel2, 0.6, 'none', 0)) // left base
  parts.push(geo103Poly([FBL, FBR, FTR, FTL], c103.panel, 0.5, 'none', 0)) // front base
  // hidden cube edges
  parts.push(geo103Line(FBL[0], FBL[1], BBL[0], BBL[1], c103.sep, 1.8, '5 4'))
  parts.push(geo103Line(BBL[0], BBL[1], BBR[0], BBR[1], c103.sep, 1.8, '5 4'))
  parts.push(geo103Line(BBL[0], BBL[1], BTL[0], BTL[1], c103.sep, 1.8, '5 4'))
  // visible cube wireframe
  parts.push(geo103Line(FBL[0], FBL[1], FBR[0], FBR[1], c103.ink, 2.2))
  parts.push(geo103Line(FBR[0], FBR[1], FTR[0], FTR[1], c103.ink, 2.2))
  parts.push(geo103Line(FTR[0], FTR[1], FTL[0], FTL[1], c103.ink, 2.2))
  parts.push(geo103Line(FTL[0], FTL[1], FBL[0], FBL[1], c103.ink, 2.2))
  parts.push(geo103Line(FTL[0], FTL[1], BTL[0], BTL[1], c103.ink, 2))
  parts.push(geo103Line(BTL[0], BTL[1], BTR[0], BTR[1], c103.ink, 2))
  parts.push(geo103Line(BTR[0], BTR[1], FTR[0], FTR[1], c103.ink, 2))
  parts.push(geo103Line(BTR[0], BTR[1], BBR[0], BBR[1], c103.ink, 2))
  parts.push(geo103Line(BBR[0], BBR[1], FBR[0], FBR[1], c103.ink, 2))
  // the pyramid fan from the common apex
  parts.push(geo103Line(BTR[0], BTR[1], FBL[0], FBL[1], c103.red, 3))
  parts.push(geo103Line(BTR[0], BTR[1], FTL[0], FTL[1], c103.amber, 1.7, '4 3'))
  parts.push(geo103Line(BTR[0], BTR[1], FBR[0], FBR[1], c103.amber, 1.7, '4 3'))
  parts.push(geo103Line(BTR[0], BTR[1], BBL[0], BBL[1], c103.amber, 1.7, '4 3'))
  parts.push(geo103Dot(BTR[0], BTR[1], c103.red, 5))
  parts.push(geo103Txt(BTR[0] - 6, BTR[1] - 12, 'common apex', 10.5, c103.red, 'end'))
  // the three volumes
  parts.push(geo103Txt(280, 322, 'V = 72', 13, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(226, 266, 'V = 72', 13, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(452, 378, 'V = 72', 13, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(150, 428, 'edge 6', 11, c103.teal, 'end'))
  parts.push(geo103Txt(320, 462, 'each pyramid: square base 36, height 6 — V = (1/3) · 36 · 6 = 72', 12, c103.teal))
  parts.push(geo103Txt(320, 480, 'the cube is tiled EXACTLY: three congruent pyramids,', 11.5, c103.ink))
  parts.push(geo103Txt(320, 496, 'one third each — the special case, proved', 11.5, c103.ink))
  return geo103Svg(640, 504, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — face slant vs edge slant, true to scale            */
/* ------------------------------------------------------------------ */
const geo103Fig3 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'TWO SLANTS, ONE PYRAMID — FACE SLANT 13, EDGE SLANT √194 ≈ 13.9283883', 13, c103.ink, 'middle', '700'))
  // left: the face-slant triangle (5-12-13), 16 px per unit
  const O: [number, number] = [150, 290], M: [number, number] = [230, 290], V: [number, number] = [150, 98]
  parts.push(geo103Poly([O, M, V], c103.panel, 0.4, 'none', 0))
  parts.push(geo103Line(O[0], O[1], V[0], V[1], c103.amber, 2.6))
  parts.push(geo103Line(O[0], O[1], M[0], M[1], c103.amber, 2.6))
  parts.push(geo103Line(V[0], V[1], M[0], M[1], c103.orange, 3.2))
  parts.push(geo103RA(O[0], O[1], 1, 0, 0, -1, 11, c103.red))
  parts.push(geo103Dot(V[0], V[1], c103.red, 4), geo103Dot(M[0], M[1], c103.orange, 3.5), geo103Dot(O[0], O[1], c103.amber, 3.5))
  parts.push(geo103Txt(190, 312, 'a/2 = 5', 11, c103.amber))
  parts.push(geo103Txt(138, 198, 'h = 12', 11, c103.amber, 'end'))
  parts.push(geo103Txt(200, 190, 's = 13', 11.5, c103.orange, 'start', '700'))
  parts.push(geo103Txt(190, 334, 'the FACE slant: to the side midpoint', 11, c103.teal))
  // right: the edge-slant triangle (12, 5√2, √194), same vertical scale
  const O2: [number, number] = [400, 290], M2: [number, number] = [513, 290], V2: [number, number] = [400, 98]
  parts.push(geo103Poly([O2, M2, V2], c103.panel2, 0.4, 'none', 0))
  parts.push(geo103Line(O2[0], O2[1], V2[0], V2[1], c103.amber, 2, '5 4'))
  parts.push(geo103Line(O2[0], O2[1], M2[0], M2[1], c103.amber, 2, '5 4'))
  parts.push(geo103Line(V2[0], V2[1], M2[0], M2[1], c103.orange, 2.6, '6 4'))
  parts.push(geo103RA(O2[0], O2[1], 1, 0, 0, -1, 11, c103.red))
  parts.push(geo103Dot(V2[0], V2[1], c103.red, 4), geo103Dot(M2[0], M2[1], c103.orange, 3.5), geo103Dot(O2[0], O2[1], c103.amber, 3.5))
  parts.push(geo103Txt(456, 312, 'a√2/2 ≈ 7.0710678', 10.5, c103.amber))
  parts.push(geo103Txt(388, 198, 'h = 12', 11, c103.amber, 'end'))
  parts.push(geo103Txt(468, 182, 'e = √194 ≈ 13.9283883', 11, c103.orange, 'start', '700'))
  parts.push(geo103Txt(456, 334, 'the EDGE slant: to a corner', 11, c103.teal))
  parts.push(geo103Txt(320, 356, 'both triangles stand at the same scale — the exam bait is asking for one while printing the other', 11.5, c103.ink))
  return geo103Svg(640, 370, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the cone: Pythagoras in the elevation (6-8-10)     */
/* ------------------------------------------------------------------ */
const geo103Fig4 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE RIGHT CONE — PYTHAGORAS IN THE ELEVATION (6-8-10)', 13, c103.ink, 'middle', '700'))
  const V: [number, number] = [250, 74], O: [number, number] = [250, 218]
  parts.push(geo103Poly([V, [142, 218], [358, 218]], c103.panel, 0.35, 'none', 0))
  parts.push(geo103Ell(O[0], O[1], 108, 22, c103.white, 0.55, c103.mid, 2.4))
  parts.push(geo103Line(V[0], V[1], 142, 218, c103.ink, 2.6))
  parts.push(geo103Line(V[0], V[1], 358, 218, c103.ink, 2.6))
  parts.push(geo103Arc(250, 218, 108, Math.PI, 2 * Math.PI, c103.sep, 1.6, '4 4'))
  parts.push(geo103Line(V[0], V[1], O[0], O[1], c103.amber, 2.2, '5 4'))
  parts.push(geo103Line(O[0], O[1], 358, 218, c103.amber, 2.6))
  parts.push(geo103RA(250, 218, 0, -1, 1, 0, 11, c103.red))
  parts.push(geo103Dot(V[0], V[1], c103.red, 4.5), geo103Dot(O[0], O[1], c103.amber, 3.5))
  parts.push(geo103Txt(300, 238, 'r = 6', 11.5, c103.amber))
  parts.push(geo103Txt(238, 150, 'h = 8', 11.5, c103.amber, 'end'))
  parts.push(geo103Txt(316, 132, 'l = 10', 11.5, c103.orange, 'start', '700'))
  parts.push(geo103Txt(320, 302, 'l² = h² + r², proved: 10² = 8² + 6² — the elevation IS the right triangle', 12, c103.teal))
  parts.push(geo103Txt(320, 322, 'the axis drops perpendicular to the base (the revolution of Lesson 10.1 guarantees it)', 11.5, c103.ink))
  return geo103Svg(640, 342, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the unroll certificate (216° sector, radius 10)    */
/* ------------------------------------------------------------------ */
const geo103Fig5 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE UNROLL CERTIFICATE — THE CURVED SIDE BECOMES A SECTOR', 13, c103.ink, 'middle', '700'))
  const C: [number, number] = [230, 245]
  parts.push(geo103Sector(C[0], C[1], 130, -18, 198, c103.panel, 0.45))
  parts.push(geo103Line(C[0], C[1], C[0] + 130 * Math.cos((-18 * Math.PI) / 180), C[1] - 130 * Math.sin((-18 * Math.PI) / 180), c103.mid, 2.4))
  parts.push(geo103Line(C[0], C[1], C[0] + 130 * Math.cos((198 * Math.PI) / 180), C[1] - 130 * Math.sin((198 * Math.PI) / 180), c103.mid, 2.4))
  parts.push(geo103Arc(C[0], C[1], 130, (18 * Math.PI) / 180, (-198 * Math.PI) / 180, c103.mid, 2.8))
  parts.push(geo103Arc(C[0], C[1], 42, (18 * Math.PI) / 180, (-198 * Math.PI) / 180, c103.orange, 2))
  parts.push(geo103Dot(C[0], C[1], c103.red, 4.5))
  parts.push(geo103Txt(C[0] + 5, C[1] + 18, 'apex', 10.5, c103.red, 'start'))
  parts.push(geo103Txt(230, 178, '216°', 12.5, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(299, 262, 'l = 10', 11.5, c103.mid, 'start', '700'))
  parts.push(geo103Txt(230, 98, 'arc = 2πr = 12π ≈ 37.6991118', 11.5, c103.mid))
  parts.push(geo103Txt(482, 130, 'the certificate', 12, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(482, 154, 'sector area = π · l² · (216/360)', 11.5, c103.ink))
  parts.push(geo103Txt(482, 174, '= π · 100 · 0.6 = 60π', 11.5, c103.ink))
  parts.push(geo103Txt(482, 194, '≈ 188.4955592', 12.5, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(482, 214, '= CSA = π r l ✓', 12.5, c103.green, 'middle', '700'))
  parts.push(geo103Circ(490, 330, 72, c103.teal, 2.2))
  parts.push(geo103Line(490, 330, 562, 330, c103.teal, 2))
  parts.push(geo103Txt(534, 326, 'r = 6', 10.5, c103.teal))
  parts.push(geo103Txt(490, 416, 'the base circle: 2π · 6 = 12π', 11, c103.teal))
  parts.push(geo103Txt(320, 442, 'the glue law: sector arc = base circumference — 12π = 12π — and the sector closes onto the cone exactly', 11.5, c103.teal))
  return geo103Svg(640, 458, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the completion machine (frustum 4/2/6)             */
/* ------------------------------------------------------------------ */
const geo103Fig6 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE COMPLETION MACHINE — FINISH THE CONE, SUBTRACT THE TOP', 13, c103.ink, 'middle', '700'))
  const APEX: [number, number] = [280, 230]
  parts.push(geo103Poly([APEX, [250, 318], [310, 318]], c103.panel, 0.35, 'none', 0))
  parts.push(geo103Poly([[220, 408], [340, 408], [310, 318], [250, 318]], c103.panel2, 0.45, 'none', 0))
  parts.push(geo103Line(APEX[0], APEX[1], 220, 408, c103.faint, 1.8, '5 4'))
  parts.push(geo103Line(APEX[0], APEX[1], 340, 408, c103.faint, 1.8, '5 4'))
  parts.push(geo103Line(APEX[0], APEX[1], 250, 318, c103.orange, 1.8, '5 4'))
  parts.push(geo103Line(APEX[0], APEX[1], 310, 318, c103.orange, 1.8, '5 4'))
  parts.push(geo103Line(220, 408, 250, 318, c103.ink, 2.8))
  parts.push(geo103Line(340, 408, 310, 318, c103.ink, 2.8))
  parts.push(geo103Ell(280, 408, 60, 12, c103.panel2, 0.5, c103.mid, 2.2))
  parts.push(geo103Ell(280, 318, 30, 7, c103.panel, 0.6, c103.orange, 2))
  parts.push(geo103Line(APEX[0], APEX[1], 280, 408, c103.teal, 1.8, '4 4'))
  parts.push(geo103Line(280, 408, 340, 408, c103.amber, 2.4))
  parts.push(geo103Line(280, 318, 310, 318, c103.amber, 2))
  parts.push(geo103Dot(APEX[0], APEX[1], c103.red, 4.5))
  parts.push(geo103Txt(280, 218, 'apex (completed)', 10.5, c103.red))
  parts.push(geo103Txt(316, 428, 'R = 4', 11.5, c103.amber, 'start'))
  parts.push(geo103Txt(296, 312, 'r = 2', 11, c103.amber, 'start'))
  parts.push(geo103DimV(392, 230, 408, 'H = 12', c103.mid, 'start', 10))
  parts.push(geo103DimV(446, 318, 408, 'h = 6', c103.teal, 'start', 10))
  parts.push(geo103DimV(446, 230, 318, 'H − h = 6', c103.orange, 'start', 10))
  parts.push(geo103Txt(178, 330, 'the cut plane', 10.5, c103.teal))
  parts.push(geo103Txt(178, 344, '(parallel to base)', 10, c103.teal))
  parts.push(geo103Txt(320, 452, 'similar triangles: 2/6 = 4/12 = 1/2 — the small cone is the big cone at exactly half scale', 11.5, c103.teal))
  parts.push(geo103Txt(320, 470, 'H = h · R/(R − r) = 6 · 4/2 = 12, so V = 64π − 8π = 56π ≈ 175.9291886', 12, c103.orange, 'middle', '700'))
  return geo103Svg(640, 484, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the reservoir witness (4/2/6) and its slant        */
/* ------------------------------------------------------------------ */
const geo103Fig7 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE RESERVOIR WITNESS — A FRUSTUM AND ITS HIDDEN SLANT TRIANGLE', 13, c103.ink, 'middle', '700'))
  // frustum, scale 22 px per unit: R=4 (rx 88), r=2 (rx 44), h=6 (132)
  parts.push(geo103Poly([[142, 372], [318, 372], [297.3, 310], [162.7, 310]], c103.teal, 0.35, 'none', 0))
  parts.push(geo103Ell(230, 310, 67.3, 13, c103.teal, 0.4, c103.teal, 1.8))
  parts.push(geo103Ell(230, 372, 88, 18, c103.panel2, 0.45, c103.mid, 2.2))
  parts.push(geo103Line(142, 372, 186, 240, c103.ink, 2.6))
  parts.push(geo103Line(318, 372, 274, 240, c103.ink, 2.6))
  parts.push(geo103Ell(230, 240, 44, 10, c103.panel, 0.55, c103.mid, 2))
  parts.push(geo103Line(230, 240, 230, 372, c103.amber, 1.8, '4 4'))
  parts.push(geo103Txt(230, 350, 'water (level drawn, not full)', 10, c103.teal))
  parts.push(geo103Txt(230, 404, 'R = 4', 11.5, c103.amber))
  parts.push(geo103Txt(230, 230, 'r = 2', 11, c103.amber))
  parts.push(geo103DimV(120, 240, 372, 'h = 6', c103.teal, 'end', 10))
  parts.push(geo103Txt(314, 300, 'l = 2√10 ≈ 6.3245553', 11, c103.orange, 'start', '700'))
  // the slant triangle, true to scale, 20 px per unit
  const O2: [number, number] = [480, 372], M2: [number, number] = [520, 372], V2: [number, number] = [480, 252]
  parts.push(geo103Txt(500, 218, 'the wall\u2019s right triangle', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Line(O2[0], O2[1], V2[0], V2[1], c103.teal, 2))
  parts.push(geo103Line(O2[0], O2[1], M2[0], M2[1], c103.amber, 2))
  parts.push(geo103Line(V2[0], V2[1], M2[0], M2[1], c103.orange, 2.8))
  parts.push(geo103RA(O2[0], O2[1], 1, 0, 0, -1, 10, c103.red))
  parts.push(geo103Dot(V2[0], V2[1], c103.red, 3.5), geo103Dot(M2[0], M2[1], c103.orange, 3), geo103Dot(O2[0], O2[1], c103.amber, 3))
  parts.push(geo103Txt(468, 316, 'h = 6', 10.5, c103.teal, 'end'))
  parts.push(geo103Txt(500, 392, 'R − r = 2', 10.5, c103.amber))
  parts.push(geo103Txt(528, 300, 'l', 11.5, c103.orange, 'start', '700'))
  parts.push(geo103Txt(320, 420, 'l² = h² + (R − r)² = 36 + 4 = 40, so l = √40 = 2√10 ≈ 6.3245553 — the slant never lies, and never equals the depth', 11.5, c103.teal))
  return geo103Svg(640, 436, aria, parts)
}

/* ------------------------------------------------------------------ */
/* ILLUSTRATION FIGURE 1 — the tent (canvas + air + the honest floor)  */
/* ------------------------------------------------------------------ */
const geo103Ill1 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE TENT — CANVAS AND AIR ON THE 6-8-10 CONE', 13, c103.ink, 'middle', '700'))
  const V: [number, number] = [210, 66], O: [number, number] = [210, 210]
  parts.push(geo103Line(70, 236, 376, 236, c103.ink, 2))
  parts.push(geo103Poly([V, [102, 210], [318, 210]], c103.panel, 0.45, 'none', 0))
  parts.push(geo103Ell(210, 210, 108, 22, c103.white, 0.6, c103.mid, 2.2))
  parts.push(geo103Poly([V, [102, 210], [318, 210]], c103.panel, 0, c103.mid, 2.4))
  parts.push(geo103Poly([V, [186, 210], [234, 210]], c103.white, 0.85, c103.teal, 1.6))
  parts.push(geo103Line(V[0], V[1], O[0], O[1], c103.amber, 2, '5 4'))
  parts.push(geo103Line(O[0], O[1], 318, 210, c103.amber, 2.4))
  parts.push(geo103RA(210, 210, 0, -1, 1, 0, 11, c103.red))
  parts.push(geo103Dot(V[0], V[1], c103.red, 4), geo103Dot(O[0], O[1], c103.amber, 3.5))
  parts.push(geo103Txt(266, 228, 'r = 6', 11, c103.amber))
  parts.push(geo103Txt(198, 142, 'h = 8', 11, c103.amber, 'end'))
  parts.push(geo103Txt(274, 124, 'l = 10', 11, c103.orange, 'start', '700'))
  parts.push(geo103Txt(210, 272, 'canvas = CSA = π r l = 60π ≈ 188.4955592 m²', 11.5, c103.ink))
  parts.push(geo103Txt(210, 292, 'floor = π r² = 36π ≈ 113.0973355 m² (usually not bought)', 11, c103.teal))
  // the air-and-persons panel
  parts.push(`<rect x="428" y="66" width="188" height="196" rx="8" fill="${c103.panel}" stroke="${c103.mid}" stroke-width="1.8"/>`)
  parts.push(geo103Txt(522, 92, 'the air inside', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(522, 116, 'V = 96π', 12, c103.ink, 'middle'))
  parts.push(geo103Txt(522, 136, '≈ 301.5928947 m³', 11.5, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(522, 166, '18 m³ per person:', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(522, 186, '96π / 18 ≈ 16.7551608', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(522, 214, '→ 16 whole persons', 12.5, c103.green, 'middle', '700'))
  parts.push(geo103Txt(522, 236, '17 × 18 = 306 > 301.59:', 10, c103.red, 'middle'))
  parts.push(geo103Txt(522, 252, 'the 17th does not fit', 10, c103.red, 'middle'))
  return geo103Svg(640, 320, aria, parts)
}

/* ------------------------------------------------------------------ */
/* ILLUSTRATION FIGURE 2 — the drinking glass (98π/3 certified)        */
/* ------------------------------------------------------------------ */
const geo103Ill2 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE DRINKING GLASS — THE DIRECT FORMULA, CERTIFIED', 13, c103.ink, 'middle', '700'))
  parts.push(geo103Poly([[192, 90], [288, 90], [264, 308], [216, 308]], c103.panel2, 0.5, 'none', 0))
  parts.push(geo103Ell(240, 90, 48, 10, c103.white, 0.6, c103.mid, 2.2))
  parts.push(geo103Ell(240, 308, 24, 8, c103.panel2, 0.6, c103.mid, 2))
  parts.push(geo103Line(192, 90, 216, 308, c103.ink, 2.6))
  parts.push(geo103Line(288, 90, 264, 308, c103.ink, 2.6))
  parts.push(geo103DimV(150, 90, 308, 'h = 14', c103.teal, 'end', 10))
  parts.push(geo103Txt(240, 68, 'R = 2 (the rim)', 11, c103.amber, 'middle'))
  parts.push(geo103Txt(240, 332, 'r = 1 (the base)', 11, c103.amber, 'middle'))
  // the certificate panel
  parts.push(`<rect x="408" y="60" width="204" height="230" rx="8" fill="${c103.paper}" stroke="${c103.sep}" stroke-width="1.6"/>`)
  parts.push(geo103Txt(510, 88, 'the direct machine', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(510, 112, 'V = π·14/3·(4 + 1 + 2)', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(510, 132, '= 98π/3 ≈ 102.6253600 ml', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(510, 166, 'the completion check', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(510, 190, 'H = 14·2/1 = 28', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(510, 210, 'big: 112π/3 ≈ 117.2861257', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(510, 230, 'small: 14π/3 ≈ 14.6607657', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(510, 258, 'difference = 98π/3 ✓', 12.5, c103.green, 'middle', '700'))
  parts.push(geo103Txt(320, 360, 'a tall slim glass: 98π/3 ≈ 102.6253600 ml', 11.5, c103.teal))
  parts.push(geo103Txt(320, 377, 'just over the classic 100 ml shot,', 11.5, c103.teal))
  parts.push(geo103Txt(320, 394, 'priced by one formula and certified by another', 11.5, c103.teal))
  return geo103Svg(640, 402, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the dissection at edge 12                      */
/* ------------------------------------------------------------------ */
const geo103Sol1 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 22, 'SOLVED ON THE FIGURE — THE DISSECTION AT EDGE 12', 13, c103.ink, 'middle', '700'))
  const FBL: [number, number] = [150, 444], FBR: [number, number] = [414, 444], FTR: [number, number] = [414, 180], FTL: [number, number] = [150, 180]
  const BBL: [number, number] = [294, 324], BBR: [number, number] = [558, 324], BTR: [number, number] = [558, 60], BTL: [number, number] = [294, 60]
  parts.push(geo103Poly([FBL, FBR, BBR, BBL], c103.teal, 0.12, 'none', 0))
  parts.push(geo103Poly([FBL, FTL, BTL, BBL], c103.panel2, 0.55, 'none', 0))
  parts.push(geo103Poly([FBL, FBR, FTR, FTL], c103.panel, 0.45, 'none', 0))
  parts.push(geo103Line(FBL[0], FBL[1], BBL[0], BBL[1], c103.sep, 1.6, '5 4'))
  parts.push(geo103Line(BBL[0], BBL[1], BBR[0], BBR[1], c103.sep, 1.6, '5 4'))
  parts.push(geo103Line(BBL[0], BBL[1], BTL[0], BTL[1], c103.sep, 1.6, '5 4'))
  parts.push(geo103Line(FBL[0], FBL[1], FBR[0], FBR[1], c103.ink, 2))
  parts.push(geo103Line(FBR[0], FBR[1], FTR[0], FTR[1], c103.ink, 2))
  parts.push(geo103Line(FTR[0], FTR[1], FTL[0], FTL[1], c103.ink, 2))
  parts.push(geo103Line(FTL[0], FTL[1], FBL[0], FBL[1], c103.ink, 2))
  parts.push(geo103Line(FTL[0], FTL[1], BTL[0], BTL[1], c103.ink, 1.8))
  parts.push(geo103Line(BTL[0], BTL[1], BTR[0], BTR[1], c103.ink, 1.8))
  parts.push(geo103Line(BTR[0], BTR[1], FTR[0], FTR[1], c103.ink, 1.8))
  parts.push(geo103Line(BTR[0], BTR[1], BBR[0], BBR[1], c103.ink, 1.8))
  parts.push(geo103Line(BBR[0], BBR[1], FBR[0], FBR[1], c103.ink, 1.8))
  parts.push(geo103Line(BTR[0], BTR[1], FBL[0], FBL[1], c103.red, 2.8))
  parts.push(geo103Line(BTR[0], BTR[1], FTL[0], FTL[1], c103.amber, 1.6, '4 3'))
  parts.push(geo103Line(BTR[0], BTR[1], FBR[0], FBR[1], c103.amber, 1.6, '4 3'))
  parts.push(geo103Line(BTR[0], BTR[1], BBL[0], BBL[1], c103.amber, 1.6, '4 3'))
  parts.push(geo103Dot(BTR[0], BTR[1], c103.red, 5))
  parts.push(geo103Txt(548, 48, 'common apex', 10.5, c103.red, 'end'))
  parts.push(geo103Txt(282, 312, 'V = 576', 12.5, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(212, 258, 'V = 576', 12.5, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(486, 374, 'V = 576', 12.5, c103.ink, 'middle', '700'))
  parts.push(geo103Txt(282, 462, 'edge 12', 10.5, c103.teal))
  parts.push(geo103Txt(320, 446, '12³ = 1728 = 576 + 576 + 576 — each pyramid: ⅓ · 144 · 12 = 576', 12, c103.teal))
  return geo103Svg(640, 476, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the unroll, solved (216° sector)               */
/* ------------------------------------------------------------------ */
const geo103Sol2 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 22, 'SOLVED ON THE FIGURE — THE UNROLL AT r = 6, l = 10', 13, c103.ink, 'middle', '700'))
  const C: [number, number] = [240, 230]
  parts.push(geo103Sector(C[0], C[1], 122, -18, 198, c103.panel, 0.45))
  parts.push(geo103Line(C[0], C[1], C[0] + 122 * Math.cos((-18 * Math.PI) / 180), C[1] - 122 * Math.sin((-18 * Math.PI) / 180), c103.mid, 2.2))
  parts.push(geo103Line(C[0], C[1], C[0] + 122 * Math.cos((198 * Math.PI) / 180), C[1] - 122 * Math.sin((198 * Math.PI) / 180), c103.mid, 2.2))
  parts.push(geo103Arc(C[0], C[1], 122, (18 * Math.PI) / 180, (-198 * Math.PI) / 180, c103.mid, 2.6))
  parts.push(geo103Arc(C[0], C[1], 40, (18 * Math.PI) / 180, (-198 * Math.PI) / 180, c103.orange, 2))
  parts.push(geo103Dot(C[0], C[1], c103.red, 4.5))
  parts.push(geo103Txt(C[0] + 5, C[1] + 17, 'apex', 10, c103.red, 'start'))
  parts.push(geo103Txt(240, 172, 'θ = 216°', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(306, 246, 'l = 10', 11, c103.mid, 'start', '700'))
  parts.push(geo103Txt(240, 92, 'arc = 2π·6 = 12π ≈ 37.6991118', 11, c103.mid))
  parts.push(geo103Txt(500, 118, 'θ = (r/l) · 360°', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 140, '= (6/10) · 360° = 216°', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 178, 'area = π · 100 · 0.6', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 198, '= 60π ≈ 188.4955592', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(500, 218, '= CSA ✓', 12.5, c103.green, 'middle', '700'))
  parts.push(geo103Txt(320, 402, 'the glue law closes it: arc = base circumference, 12π = 12π — roll it back and the sector IS the cone', 11.5, c103.teal))
  return geo103Svg(640, 420, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the slice machine returns: water in the cone       */
/* ------------------------------------------------------------------ */
const geo103Fig8 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 24, 'THE SLICE MACHINE RETURNS — WATER IN THE INVERTED CONE', 13, c103.ink, 'middle', '700'))
  const APEX: [number, number] = [240, 408]
  parts.push(geo103Poly([APEX, [144, 216], [336, 216]], c103.panel, 0.35, 'none', 0))
  parts.push(geo103Ell(240, 216, 96, 20, c103.white, 0.55, c103.mid, 2.2))
  parts.push(geo103Line(APEX[0], APEX[1], 144, 216, c103.ink, 2.6))
  parts.push(geo103Line(APEX[0], APEX[1], 336, 216, c103.ink, 2.6))
  parts.push(`<path d="M 240 408 L 208 344 A 32 7 0 0 1 272 344 Z" fill="${c103.teal}" fill-opacity="0.45"/>`)
  parts.push(geo103Ell(240, 344, 32, 7, c103.teal, 0.5, c103.teal, 1.8))
  parts.push(geo103Line(240, 344, 272, 344, c103.amber, 2.2))
  parts.push(geo103Line(240, 216, 336, 216, c103.amber, 2.2))
  parts.push(geo103Line(240, 216, 240, 408, c103.teal, 1.6, '4 4'))
  parts.push(geo103Dot(APEX[0], APEX[1], c103.red, 4.5))
  parts.push(geo103Txt(240, 426, 'apex', 10.5, c103.red))
  parts.push(geo103Txt(290, 212, 'r = 6', 11.5, c103.amber))
  parts.push(geo103Txt(230, 300, 'h = 12', 11.5, c103.teal, 'end'))
  parts.push(geo103Txt(280, 350, 'r_w = 2', 11, c103.amber, 'start', '700'))
  parts.push(geo103DimV(300, 344, 408, 'depth 4', c103.teal, 'start', 10))
  parts.push(geo103DimV(372, 216, 408, 'h = 12', c103.mid, 'start', 10))
  parts.push(geo103Txt(480, 130, 'similar triangles:', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(480, 152, 'r_w / 4 = 6 / 12', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(480, 174, 'r_w = 2', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(480, 212, 'V_water = π · 2² · 4/3', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(480, 232, '= 16π/3 ≈ 16.7551608', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(480, 260, '(4/12)³ = 1/27 of the cone', 11, c103.teal, 'middle'))
  parts.push(geo103Txt(320, 438, 'depth 4 of height 12: the water cone is the whole cone at scale 1/3 — radius 2, volume 16π/3 ≈ 16.7551608', 11.5, c103.teal))
  return geo103Svg(640, 454, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the frustum 6/3/4 by completion                */
/* ------------------------------------------------------------------ */
const geo103Sol3 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 22, 'SOLVED ON THE FIGURE — THE FRUSTUM R = 6, r = 3, h = 4 BY COMPLETION', 12.5, c103.ink, 'middle', '700'))
  // true to scale at 26 px per unit: base centre (230, 410), H = 8 → apex (230, 202), h = 4 → rim (230, 306)
  const APEX: [number, number] = [230, 202]
  parts.push(geo103Poly([[74, 410], [386, 410], [308, 306], [152, 306]], c103.panel2, 0.5, 'none', 0))
  parts.push(geo103Ell(230, 410, 156, 26, c103.white, 0.6, c103.mid, 2.4))
  parts.push(geo103Ell(230, 306, 78, 13, c103.panel, 0.5, c103.ink, 2.2))
  parts.push(geo103Line(230, 202, 74, 410, c103.amber, 2, '6 4'))
  parts.push(geo103Line(230, 202, 386, 410, c103.amber, 2, '6 4'))
  parts.push(geo103Line(230, 202, 152, 306, c103.orange, 1.8, '4 3'))
  parts.push(geo103Line(230, 202, 308, 306, c103.orange, 1.8, '4 3'))
  parts.push(geo103Line(74, 410, 152, 306, c103.ink, 2.6))
  parts.push(geo103Line(386, 410, 308, 306, c103.ink, 2.6))
  parts.push(geo103Line(230, 410, 230, 202, c103.teal, 1.6, '4 4'))
  parts.push(geo103Dot(APEX[0], APEX[1], c103.red, 4.5))
  parts.push(geo103Txt(244, 196, 'shared apex', 10, c103.red, 'start'))
  parts.push(geo103Txt(230, 444, 'R = 6', 11, c103.mid))
  parts.push(geo103Txt(318, 302, 'r = 3', 11, c103.ink, 'start'))
  parts.push(geo103DimV(60, 306, 410, 'h = 4', c103.ink, 'start', 6))
  parts.push(geo103DimV(408, 202, 410, 'H = 8', c103.amber, 'start', 6))
  parts.push(geo103Txt(200, 260, 'H − h = 4', 10, c103.orange, 'end'))
  parts.push(geo103Txt(486, 96, 'completion:', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(486, 118, 'H = h·R/(R − r) = 4·6/3 = 8', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 152, 'big cone ⅓π·36·8', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 172, '= 96π ≈ 301.5928947', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 206, 'small cone ⅓π·9·4', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 226, '= 12π ≈ 37.6991118', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 260, '96π − 12π = 84π', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(486, 282, '≈ 263.8937829 ✓', 12, c103.green, 'middle', '700'))
  parts.push(geo103Txt(486, 312, 'l = √(4² + 3²) = 5', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 332, 'CSA = π·9·5 = 45π ≈ 141.3716694', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(486, 352, 'TSA = 45π + 36π + 9π = 90π', 11, c103.ink, 'middle'))
  parts.push(geo103Txt(320, 470, 'the dashed completion cone carries the rim on its sides: the similarity ratio 3/6 = 4/8 = 1/2 is the picture, and the algebra agrees', 11, c103.teal))
  return geo103Svg(640, 486, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — water at depth 6 in the inverted cone          */
/* ------------------------------------------------------------------ */
const geo103Sol4 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo103Txt(320, 22, 'SOLVED ON THE FIGURE — WATER AT DEPTH 6, CONE r = 6, h = 12', 12.5, c103.ink, 'middle', '700'))
  // true to scale at 22 px per unit: apex (240, 420), rim y = 420 − 12·22 = 156 half-width 132, water y = 288 half-width 66
  const APEX: [number, number] = [240, 420]
  parts.push(geo103Poly([APEX, [108, 156], [372, 156]], c103.panel, 0.3, 'none', 0))
  parts.push(`<path d="M 240 420 L 174 288 A 66 12 0 0 1 306 288 Z" fill="${c103.teal}" fill-opacity="0.45"/>`)
  parts.push(geo103Ell(240, 288, 66, 12, c103.teal, 0.55, c103.teal, 2))
  parts.push(geo103Ell(240, 156, 132, 24, c103.white, 0.55, c103.mid, 2.4))
  parts.push(geo103Line(240, 420, 108, 156, c103.ink, 2.6))
  parts.push(geo103Line(240, 420, 372, 156, c103.ink, 2.6))
  parts.push(geo103Line(240, 288, 306, 288, c103.amber, 2.2))
  parts.push(geo103Line(240, 156, 372, 156, c103.amber, 2.2))
  parts.push(geo103Line(240, 156, 240, 420, c103.teal, 1.6, '4 4'))
  parts.push(geo103Dot(APEX[0], APEX[1], c103.red, 4.5))
  parts.push(geo103Txt(240, 438, 'apex', 10.5, c103.red))
  parts.push(geo103Txt(320, 150, 'r = 6', 11.5, c103.amber, 'start'))
  parts.push(geo103Txt(310, 284, 'r_w = 3', 11.5, c103.amber, 'start', '700'))
  parts.push(geo103DimV(390, 156, 420, 'h = 12', c103.mid, 'start', 8))
  parts.push(geo103DimV(330, 288, 420, 'depth 6', c103.teal, 'start', 8))
  parts.push(geo103Txt(500, 108, 'similar triangles:', 11.5, c103.teal, 'middle', '700'))
  parts.push(geo103Txt(500, 130, 'r_w / 6 = 6 / 12', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 152, 'r_w = 3', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(500, 190, 'V = ⅓π·3²·6 = 18π', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 210, '≈ 56.5486678', 12, c103.orange, 'middle', '700'))
  parts.push(geo103Txt(500, 246, '(6/12)³ = 1/8 of 144π', 11.5, c103.teal, 'middle'))
  parts.push(geo103Txt(500, 266, '= 18π ✓', 12, c103.green, 'middle', '700'))
  parts.push(geo103Txt(500, 304, 'empty frustum:', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 324, '144π − 18π = 126π', 11.5, c103.ink, 'middle'))
  parts.push(geo103Txt(500, 344, '≈ 395.8406744 ✓', 12, c103.green, 'middle', '700'))
  parts.push(geo103Txt(320, 462, 'depth 6 of height 12: the water cone is the whole cone at scale 1/2 — radius 3, volume 18π ≈ 56.5486678', 11.5, c103.teal))
  return geo103Svg(640, 478, aria, parts)
}

/* -- FIGURE APPEND (figure builders land above this line) -- */

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo103: Lesson = {
  id: 'geo-pyramids-cones-and-frustums',
  number: '10.3',
  title: 'Pyramids, Cones and Frustums',
  concepts: ['pyramid', 'cone', 'slant height', 'unrolled sector', 'frustum', 'similar-triangle completion', 'three-pyramids dissection'],
  objectives: [
    'Dissect a cube into three congruent square-base pyramids and verify each carries exactly one third of the volume — edge 6: 216 into 72, 72, 72 — and state honestly what the general one-third law still owes to calculus',
    'Run the pyramid census at base 10, height 12: V = ⅓·100·12 = 400, the face slant 13 through the hidden 5-12-13 triangle, LSA = 260 and TSA = 360, with the face-slant versus edge-slant distinction owned (e = √194 ≈ 13.9283883, never used for LSA)',
    'Prove l² = h² + r² for the right cone from the elevation triangle, and derive CSA = πrl by the unroll: sector radius l = 10, sector angle (r/l)·360° = 216°, sector area 60π ≈ 188.4955592 = CSA — the certificate checked both ways',
    'Price the frustum twice — by completion (similar triangles force H = 12, then 64π − 8π = 56π) and by the direct formula πh/3·(R² + r² + Rr) — and DERIVE the direct formula from the completion algebra via the difference of cubes',
    'Work the aptitude register: the tent (canvas 60π ≈ 188.4955592 m², air 96π ≈ 301.5928947 m³, the honest 16-person floor), the reservoir witness (4/2/6), the drinking glass (98π/3 ≈ 102.6253600 ml), and the water-level slice machine returning from Lesson 10.1',
    'State and verify the cone ratio laws — V ∝ h at equal radii, V ∝ r² at equal heights, r ∝ 1/√h at equal volume — with the 24π witness (r = 6, h = 2 versus r = 3, h = 8), and sit every exam costume of the family in its machine',
  ],
  prerequisites: ['geo-cross-sections-and-solids-of-revolution', 'geo-prisms-and-cylinders', 'geo-pythagoras-proved-the-theorem-earned', 'geo-sectors-segments-and-combinations-of-figures'],
  sources: ['geo-ch10-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the pointed family                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The pointed family: solids that come to a point' },
    {
      kind: 'para',
      text: 'Lesson 10.2 left you with the uniform family: prisms and cylinders, solids that keep the same cross-section from floor to ceiling so that the volume machine stays a plain multiplication, base area times height. This lesson opens the other family — the pointed solids. A pyramid takes a polygon base and tapers it, triangular face by triangular face, to a single point called the apex. A cone takes a circular base and tapers it, along a smooth curved side, to the same kind of apex. The base survives the journey; the top does not: instead of a second copy of the base, the solid collapses to a point (or, for wedges and roofs, to an edge). Everything that made 10.2 easy is now gone — the cross-section SHRINKS with height — and everything interesting in this chapter lives in exactly how it shrinks.',
    },
    {
      kind: 'para',
      text: 'The vocabulary is the prism family\u2019s, pointed. A pyramid is named by its base: a square pyramid has a square base with four triangular faces, a hexagonal pyramid a hexagonal base with six. The apex is the common meeting point of the faces. A right circular cone is its round sibling: a circular base, an apex directly above the base centre, and a curved side unrolled flat like the sector you studied when circles were cut open. In both, the HEIGHT h is the perpendicular distance from the apex down to the base plane — not the length of any slanted edge — and this is the same base-versus-height discipline Lesson 9.1 taught for triangles, now wearing three dimensions. We work with right solids throughout (apex over the base centre), exactly as 10.2 worked with right prisms and cylinders.',
    },
    {
      kind: 'para',
      text: 'And here is the headline, the fact this whole chapter is built to earn: every pyramid holds exactly ONE THIRD of the prism that shares its base and height, and every cone holds exactly one third of its cylinder. Not approximately one third — exactly, and the fraction does not care what the base shape is. Square base, triangular base, circle, it matters not: V = ⅓ · (base area) · h. This is the deepest fact of the chapter, deeper than any surface-area recipe, and we will treat it with the respect deep facts deserve: a real proof in the special case (Section 2\u2019s dissection), a numerically verified experiment everywhere else, and an honest flag about who owns the fully general proof (Integral Calculus — we will not pretend otherwise).',
    },
    {
      kind: 'figure',
      caption: 'The square pyramid\u2019s anatomy: on the left, the solid with its apex V, its height h = 12 dropping to the base centre O, its apothem OM = 5 running to the side midpoint M, and the face slant s = 13 rising from M back to the apex; on the right, the hidden right triangle pulled out of the solid at true scale — legs 5 and 12, hypotenuse 13, the 5-12-13 triple living inside an ordinary pyramid.',
      svg: geo103Fig1('The square pyramid anatomy: on the left an oblique drawing of the pyramid with apex V, dashed amber height and apothem meeting at the base centre, solid orange face slant to the side midpoint, base edge labelled a = 10; on the right the extracted right triangle with legs a/2 = 5 and h = 12 and hypotenuse s = 13, right angle marked; a footnote distinguishes the lateral edge 13.9283883.'),
    },
    {
      kind: 'para',
      text: 'One distinction before the machines, because every exam in this territory hunts for it. A pyramid (or cone) has THREE lengths that all lean: the height h, straight down the axis; the SLANT height, along a face from apex to the midpoint of a base side (for the cone, along the curved side); and the lateral EDGE, from apex to a base CORNER. These are different numbers with different formulas, and Figure F3 will show them side by side at true scale. The route from here: Section 2 proves the one-third law in its special case with the three-pyramids dissection. Section 3 runs the full pyramid census — volume, slant, surface areas. Section 4 does the cone, where the unrolled sector converts the curved side into an ordinary sector you can price. Section 5 builds the frustum by completing the cut-away cone. Section 6 works the aptitude register — tents, reservoirs, glasses. Section 7 brings the slice machine of Lesson 10.1 back for water levels, and Sections 8 and 9 drill and card everything.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the three-pyramids dissection                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The three-pyramids dissection: the one-third law, proved in the special case' },
    {
      kind: 'para',
      text: 'Take the friendliest possible pyramid question: how much of a cube does a pyramid eat? More precisely — take a cube of edge 6, so its volume is 6 × 6 × 6 = 216, and cut it with three planes into pyramids. The recipe: pick a main diagonal of the cube, the long diagonal that runs from one corner clean through the centre to the opposite corner. The three square FACES that meet at the starting corner become the bases of three pyramids; the far end of the diagonal becomes their COMMON apex. Every face of the cube belongs to exactly one of the three pyramids, every pyramid has a square base of 6 × 6 = 36 and a height of 6, and between them the three pyramids account for the whole cube. Figure F2 draws the cut: three tinted bases, one red apex, and the main diagonal as the spine of the dissection.',
    },
    {
      kind: 'figure',
      caption: 'The three-pyramids dissection of the edge-6 cube: the front, left and bottom faces (tinted) are the three square bases; the opposite corner of the main diagonal (red) is the common apex; the amber dashed lines are the interior pyramid edges, and the red spine is the main diagonal itself. Each pyramid claims exactly one third of the 216: volume 72 apiece.',
      svg: geo103Fig2('A cube of edge 6 in oblique projection dissected into three square-base pyramids sharing the main diagonal as a red spine: front, left and bottom faces tinted as the three bases, dashed amber edges running to the common apex at the far corner, each region labelled V = 72, with the caption 216 = 72 + 72 + 72.'),
    },
    {
      kind: 'derivation',
      title: 'Why the three pyramids tile the cube exactly',
      statement: 'Claim: a cube of edge 6 splits into exactly three congruent square-base pyramids of volume 72 each — so each carries precisely one third of 216, and for the special case where the pyramid\u2019s height equals the prism\u2019s height, V = ⅓ · (base area) · h is proved outright.',
      steps: [
        {
          label: 'The three pyramids, named',
          formula: '\\text{bases: front, left, bottom faces} \\quad \\text{apex: the far corner}',
          explanation: 'Pyr-front has the front face (6 × 6 = 36) as base and the far corner as apex; Pyr-left and Pyr-bottom are built the same way on the left and bottom faces. All three share the far corner, and each contains the main diagonal from the shared corner to the apex as an edge.',
        },
        {
          label: 'They tile: every point belongs to exactly one',
          formula: 'z \\le \\min(x, y), \\;\\; y \\le \\min(x, z), \\;\\; x \\le \\min(y, z)',
          explanation: 'Run coordinates along the cube\u2019s three edges from the shared corner. A point sits in Pyr-bottom exactly when its height coordinate z is no larger than its other two coordinates — the bottom-base pyramid is the set of points "closest to the floor". Likewise for the other two. Every point of the cube has SOME coordinate that is the smallest, so every point lands in exactly one pyramid; the ties (two coordinates equal) are the shared wall faces, which have area but no volume. Nothing is double-counted, nothing is missed.',
        },
        {
          label: 'They are congruent',
          formula: '\\text{rotation by } 120^{\\circ} \\text{ about the main diagonal}',
          explanation: 'Spin the cube one third of a turn about the main diagonal: the front face rotates onto the bottom face, the bottom onto the left, the left onto the front — and each pyramid rotates exactly onto the next. Congruent solids have equal volumes (the same principle that priced Cavalieri\u2019s equal slices in Lesson 10.1), so the three volumes are equal.',
        },
        {
          label: 'Read the one-third law off the tiling',
          formula: '3V = 216 = 36 \\times 6 \\;\\Rightarrow\\; V = \\tfrac{1}{3} \\cdot 36 \\cdot 6 = 72',
          explanation: 'The three equal volumes sum to the cube: 3V = 216, so V = 72. But notice what else is true: base area times height, 36 × 6, is itself 216 — the pyramid\u2019s base and height are exactly the cube\u2019s face and edge. So V = ⅓ · (base area) · h, with the one-third now PROVED rather than announced. Each pyramid is priced honestly: ⅓ · 36 · 6 = 72.',
        },
      ],
      result: 'Each pyramid: base 36, height 6, volume 72 = ⅓ · 36 · 6 — and 72 + 72 + 72 = 216. The one-third law holds in the special case (square base, height equal to the prism\u2019s), proved by tiling and congruence alone.',
    },
    {
      kind: 'table',
      caption: 'The dissection experiment, run and re-run: every row is recomputed by the harness before the prose ships. The final row is the general edge-b cube — the same argument word for word.',
      head: ['the cube', 'the three pyramids', 'each pyramid', 'the check'],
      rows: [
        ['edge 6: 6³ = 216', 'congruent, base 36, height 6', '⅓ · 36 · 6 = 72', '72 + 72 + 72 = 216 ✓'],
        ['edge 9: 9³ = 729', 'congruent, base 81, height 9', '⅓ · 81 · 9 = 243', '243 × 3 = 729 ✓'],
        ['edge 12: 12³ = 1728', 'congruent, base 144, height 12', '⅓ · 144 · 12 = 576', '576 × 3 = 1728 ✓'],
        ['edge b: b³', 'congruent, base b², height b', 'b³/3', '3 · b³/3 = b³ ✓'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest flag: what the dissection does NOT prove',
      text: 'The dissection nails the special case — square base, apex at a corner, pyramid height equal to the prism height. The GENERAL one-third law claims more: any polygonal base, apex anywhere above it at perpendicular height h, one third of the prism with the same base and height. That general statement is true, but its proof needs the calculus idea of summing infinitely many shrinking slices — Lesson 10.1\u2019s slice machine (cross-sections shrink as the square of the distance from the apex) finished by Integral Calculus. This book\u2019s position is deliberate: we PROVE the special case by dissection, we VERIFY the general law numerically on every witness in this lesson (the harness recomputes each one before the prose is allowed to stand), and we flag the general proof as owed to calculus. We do not fake the general argument, and you should not either — knowing exactly which part is proved, which is verified, and which is borrowed is what separates a theorem from a slogan.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the pyramid census                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The pyramid census: base 10, height 12, every number earned' },
    {
      kind: 'para',
      text: 'Now the machines, run on a single witness pyramid so every number shares one figure: a square pyramid with base side a = 10 and height h = 12. The volume is immediate from the one-third law: the circumscribing prism would hold 100 × 12 = 1200 cubic units, so the pyramid holds ⅓ · 100 · 12 = 400. Volume was the easy part. The interesting question is the SURFACE — the four triangular faces — and for that we need the height of each face triangle, which is a new length: the slant height. The face is an isosceles triangle of base 10, and its own height runs from the apex V down to the midpoint M of a base side. That length, called s, is not the pyramid\u2019s height and not its edge; it hides a right triangle inside the solid, and pulling that triangle out is the whole trick.',
    },
    {
      kind: 'figure',
      caption: 'The census pyramid\u2019s two slants at true scale: left, the face-slant triangle (legs a/2 = 5 and h = 12, hypotenuse s = 13 — the 5-12-13 triple); right, the edge-slant triangle (legs a√2/2 ≈ 7.0710678 and h = 12, hypotenuse e = √194 ≈ 13.9283883), drawn dashed because it plays no role in the surface areas. Same vertical scale, genuinely different hypotenuses.',
      svg: geo103Fig3('Two right triangles at the same scale from a square pyramid: the solid amber one with legs 5 and 12 and hypotenuse 13 (the face slant to the side midpoint), and the dashed one with legs 7.0710678 and 12 and hypotenuse 13.9283883 (the edge slant to a corner), with a note that exams hunt for the confusion.'),
    },
    {
      kind: 'derivation',
      title: 'The slant machine: s² = h² + (a/2)²',
      statement: 'Claim: in a regular pyramid with square base of side a and height h, the face slant satisfies s² = h² + (a/2)² — and at a = 10, h = 12 the hidden right triangle is exactly 5-12-13, so s = 13.',
      steps: [
        {
          label: 'Locate the two legs inside the solid',
          formula: 'OM = \\tfrac{a}{2} = 5, \\qquad OV = h = 12',
          explanation: 'Let O be the centre of the square base and M the midpoint of the front side. The segment OM is the apothem of the square — half the side, 5 — and it meets the side at a right angle (the perpendicular from the centre of a square to its side bisects that side). The segment OV is the pyramid\u2019s height, 12, perpendicular to the whole base plane by the meaning of height.',
        },
        {
          label: 'The right angle is earned, not drawn',
          formula: 'OV \\perp OM \\Rightarrow \\triangle VOM \\text{ right at } O',
          explanation: 'A line perpendicular to a plane is perpendicular to EVERY line in that plane through the foot — the same three-dimensional right angle we certified for cylinders in 10.2. Since OV is perpendicular to the base plane and OM lies in it, the triangle VOM is genuinely right-angled at O, in the solid, not just in the drawing.',
        },
        {
          label: 'Pythagoras finishes it',
          formula: 's^2 = 12^2 + 5^2 = 169 \\Rightarrow s = 13',
          explanation: 'The face slant VM is the hypotenuse: s² = 144 + 25 = 169, so s = 13 — the 5-12-13 triple, hiding inside an ordinary pyramid. This is not numerology: the triple appears because half-the-base 5 and the height 12 were chosen to complete it, exactly as 6-8-10 will appear in the cone census.',
        },
        {
          label: 'Surface areas, all four faces at once',
          formula: '\\text{LSA} = 4 \\cdot \\tfrac{1}{2} \\cdot 10 \\cdot 13 = 260, \\quad \\text{TSA} = 260 + 100 = 360',
          explanation: 'Each of the four triangular faces has base 10 and height s = 13 (the face slant is the face\u2019s own height — that is its whole job), so each face has area ½ · 10 · 13 = 65 and the lateral surface area is 4 × 65 = 260. Adding the square base, 100, gives the total surface area 360. Both numbers will be recomputed by the harness before this paragraph is allowed to ship.',
        },
      ],
      result: 's = 13 (the hidden 5-12-13), LSA = 260, TSA = 360, V = 400 — the full census of the base-10, height-12 pyramid, every number a consequence of one right triangle.',
    },
    {
      kind: 'table',
      caption: 'The census card for the witness pyramid (a = 10, h = 12): five quantities, five machines, one hidden 5-12-13 triple. The last row is the distinction Figure F3 draws — a different triangle, not a different face.',
      head: ['quantity', 'the machine', 'the value'],
      rows: [
        ['volume V', '⅓ · base area · h = ⅓ · 100 · 12', '400'],
        ['face slant s', '√(h² + (a/2)²) = √(144 + 25)', '13 (5-12-13)'],
        ['lateral surface area', '½ · perimeter · s = ½ · 40 · 13', '260'],
        ['total surface area', 'LSA + base = 260 + 100', '360'],
        ['lateral edge e (for contrast)', '√(h² + (a√2/2)²) = √(144 + 50) = √194', '≈ 13.9283883'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 's versus e — the classic pyramid trap',
      text: 'Lateral surface area needs the FACE slant s, the perpendicular from apex to side midpoint — never the lateral edge e. Run the trap deliberately: ½ · perimeter · e = ½ · 40 · 13.9283883 = 278.5677655, which overshoots the true LSA of 260 by 18.5677655. The error is not small, and it is not random — it comes from pricing four slanted triangles with the wrong height. The geometry is the tell: s ends at a side midpoint (where the face\u2019s own altitude must land), e ends at a corner. When an exam prints a pyramid with a base side and an edge length but no slant, it is testing whether you can build the right triangle yourself — Figure F3 is that test, answered.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the cone                                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The cone: Pythagoras proved, and the curved side unrolled' },
    {
      kind: 'para',
      text: 'The right circular cone is the pointed family\u2019s round citizen — a solid of revolution, born when Lesson 10.1 spun a right triangle about one of its legs. That birth certificate settles its geometry before we compute anything: the axis drops PERPENDICULAR to the base (it was the spin axis), every point of the rim is the same distance r from the centre, and one look at the elevation — the flat triangle you see when you slice the cone through its axis — shows the whole slant story at once. The elevation of our witness cone is an isosceles triangle with apex angle at the top, base 2r = 12, and two equal sides running from apex to rim. Cut that elevation in half with the axis and you are looking at a genuine right triangle: one leg is the height h = 8, one leg is the radius r = 6, and the hypotenuse is the slant height l, the distance from apex to rim along the curved side.',
    },
    {
      kind: 'figure',
      caption: 'The cone\u2019s elevation at true scale (r = 6, h = 8, l = 10): the dashed amber axis drops perpendicular to the base, the solid amber radius runs to the rim, and the right angle at the base centre is marked. The slant l is the elevation triangle\u2019s hypotenuse — Pythagoras in the solid, not borrowed from a formula sheet.',
      svg: geo103Fig4('The elevation of a right cone with apex at top, dashed axis of height 8, base radius 6 to the rim, slant 10 marked on the right side, right angle marked at the base centre, and the verdict 10 squared equals 8 squared plus 6 squared.'),
    },
    {
      kind: 'derivation',
      title: 'l² = h² + r², proved — not borrowed',
      statement: 'Claim: for a right circular cone of height h and base radius r, the slant height satisfies l² = h² + r²; at r = 6, h = 8 the slant is exactly 10 (the 6-8-10 triple).',
      steps: [
        {
          label: 'The right angle is structural',
          formula: '\\text{axis} \\perp \\text{base plane}',
          explanation: 'A right cone is the revolution of a right triangle about its height leg (Lesson 10.1\u2019s generating-curve story). Revolution guarantees the axis meets the base plane at a right angle, and the radius drawn at the foot of the axis lies IN the base plane — so axis and radius are perpendicular in the solid.',
        },
        {
          label: 'Name the triangle',
          formula: '\\text{legs } h = 8, r = 6; \\quad \\text{hypotenuse } l',
          explanation: 'Take the apex V, the base centre O, and a rim point R. The triangle VOR is right-angled at O: leg VO is the height 8, leg OR is the radius 6, and VR is the slant l — the same segment the curved side slides along.',
        },
        {
          label: 'Pythagoras, the earned theorem',
          formula: 'l^2 = h^2 + r^2 = 64 + 36 = 100 \\Rightarrow l = 10',
          explanation: 'The Pythagorean theorem was proved in its own lesson; here it is applied inside a solid. The hypotenuse 10 is the slant — and the 6-8-10 triple returns, the same triple that priced the lateral surface of pyramids, now wearing round clothes.',
        },
        {
          label: 'Why this matters beyond the witness',
          formula: 'l = \\sqrt{h^2 + r^2}',
          explanation: 'Every slant question about a cone reduces to this triangle. Given any two of r, h, l, the third follows — and the exercises will run all three directions. The elevation triangle is the cone\u2019s passport control: nothing about its surfaces can be computed without showing this triangle first.',
        },
      ],
      result: 'l² = h² + r² with the right angle structurally guaranteed by revolution; witness 6-8-10 gives l = 10 exactly.',
    },
    {
      kind: 'para',
      text: 'Volume first, while the one-third law is warm. The cone\u2019s circumscribing cylinder (same base r = 6, same height h = 8) holds π · 36 · 8 = 288π ≈ 904.7786842 cubic units; the cone\u2019s volume is exactly one third of that, V = ⅓ π r² h = ⅓ · 36 · 8 · π = 96π ≈ 301.5928947. The fraction is the same one third the dissection proved for pyramids — the round sibling inherits the law, verified here to the seventh decimal, its general proof flagged to calculus exactly as before. (The engine checks that 288π/3 lands on 96π precisely; the cylinder is the ceiling the cone fills a third of.)',
    },
    {
      kind: 'equation',
      latex: 'V_{\\text{cone}} = \\tfrac{1}{3}\\pi r^2 h, \\qquad l^2 = h^2 + r^2, \\qquad \\text{CSA} = \\pi r l, \\qquad \\text{TSA} = \\pi r (r + l) \\tag{10.3}',
      note: 'the cone\u2019s four machines; the volume inherits the one-third law (flagged), the slant is Pythagoras (proved above), and the curved-surface machine is the unroll certificate derived below',
    },
    {
      kind: 'para',
      text: 'Now the curved surface — and here the cone repays a debt to Lesson 9.2\u2019s sector machinery. Cut the curved side along one slant line and flatten it: the skin opens into a SECTOR of a circle, exactly as a lampshade flattens into a paper wedge. Three facts pin the sector down completely. Its radius is the slant l = 10 (the seam you cut along). Its arc length must equal the base circumference 2π r = 12π (the rim was glued to the rim). And therefore its angle is forced: a sector of radius 10 with arc 12π spans (12π / 2π) · 360° = 216° — three fifths of a full turn, more than half. Figure F5 draws that sector at true scale, and its area is the certificate: the curved surface area, computed two independent ways.',
    },
    {
      kind: 'figure',
      caption: 'The unroll certificate at true scale: the curved side of the 6-8-10 cone opens into a sector of radius l = 10 and angle 216°, with arc 2πr = 12π ≈ 37.6991118 equal to the base circumference (mini circle at right, r = 6). The sector\u2019s area works out to π · 100 · 0.6 = 60π ≈ 188.4955592 — exactly πrl, the curved-surface machine.',
      svg: geo103Fig5('A filled sector of radius 10 and angle 216 degrees with its arc labelled 12 pi, the apex at the sector centre, an angle mark of 216 degrees, and beside it the base circle of radius 6 with circumference 12 pi; a certificate column equates the sector area to 60 pi and the curved surface area.'),
    },
    {
      kind: 'derivation',
      title: 'The unroll certificate: CSA = π r l, derived',
      statement: 'Claim: the curved surface of a right cone unrolls to a sector of radius l and angle (r/l) · 360°, whose area is π r l — and at r = 6, h = 8 the certificate reads 60π ≈ 188.4955592 both ways.',
      steps: [
        {
          label: 'The glue law fixes the arc',
          formula: '\\text{arc} = 2\\pi r = 12\\pi',
          explanation: 'The rim of the sector was the rim of the cone: cutting along one slant opens the skin but does not stretch it, so the sector\u2019s arc must be exactly the base circle\u2019s circumference. This is the one input the unroll is not free to choose.',
        },
        {
          label: 'The arc fixes the angle',
          formula: '\\theta = \\frac{\\text{arc}}{2\\pi l} \\cdot 360^{\\circ} = \\frac{r}{l} \\cdot 360^{\\circ} = 216^{\\circ}',
          explanation: 'A full circle of radius l would have circumference 2π l = 20π; our arc is 12π of those 20π, a fraction r/l = 6/10 = 0.6 of the full turn — 216°. The sector is three fifths of a circle of radius 10, which is what Figure F5 draws.',
        },
        {
          label: 'The sector area, by the 9.2 machine',
          formula: '\\text{area} = \\pi l^2 \\cdot \\frac{\\theta}{360^{\\circ}} = \\pi \\cdot 100 \\cdot 0.6 = 60\\pi',
          explanation: 'The sector-area machine from the circle lesson: the sector owns the same fraction of the circle\u2019s area as of its circumference. One hundred π is the full circle of radius 10; three fifths of it is 60π ≈ 188.4955592.',
        },
        {
          label: 'The certificate closes both ways',
          formula: '\\pi r l = \\pi \\cdot 6 \\cdot 10 = 60\\pi ✓',
          explanation: 'Now compute the same area by the formula everyone memorises: π r l. It lands on 60π to every digit — and the algebra shows this is no accident of the witness: π l² · (r/l) = π r l identically. The unroll DERIVES the formula; the witness confirms it; the harness recomputes both before the prose ships.',
        },
      ],
      result: 'CSA = π r l, earned: sector radius l, sector angle (r/l) · 360° = 216°, sector area 60π ≈ 188.4955592 = π r l — the curved surface priced by an argument, not a decree.',
    },
    {
      kind: 'para',
      text: 'The total surface area is now bookkeeping: the cone wears its curved skin (60π) over a flat base (π r² = 36π), so TSA = 60π + 36π = 96π ≈ 301.5928947 — which factors neatly as π r (r + l) = π · 6 · 16. And here the 6-8-10 census delivers its party trick: the volume was also 96π. Volume and total surface area land on the SAME number, 301.5928947, to every printed digit. Treat it with full honesty, as the next callout does: it is a verified witness, not a law.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The V = TSA witness — verified, named, not over-explained',
      text: 'For the 6-8-10 cone: V = ⅓ π · 36 · 8 = 96π ≈ 301.5928947 and TSA = π r (r + l) = π · 6 · 16 = 96π ≈ 301.5928947. Equal to every digit — because ⅓ · 36 · 8 = 96 and 6 · 16 = 96, both machines landing on 96 before π even enters. What would have to hold generally? V = TSA asks ⅓ r h = r + l, i.e. r h = 3 r + 3 l; the triple (6, 8, 10) satisfies it (48 = 48), but the sibling cone (r = 3, h = 4, l = 5) does not: its V is 12π ≈ 37.6991118 while its TSA is 24π ≈ 75.3982237 — not equal, off by a factor of exactly 2. So the witness is a coincidence of the 6-8-10 family, verified numerically, named honestly, and forced into no false generality. The engine checks the equality AND the counter-example; you should quote both.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the frustum                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The frustum: the completion machine and the derived formula' },
    {
      kind: 'para',
      text: 'Slice a cone with a plane parallel to its base, lift the small cone off, and what remains is a frustum — the bucket, the reservoir, the drinking glass, the lampshade. A frustum carries THREE measurements: the bottom radius R, the top radius r, and the perpendicular height h, the gap between the two parallel circles. Its curved wall is a slanted band whose slant length l is another derived quantity, never given for free. The frustum is the exam\u2019s favourite pointed-solid because it combines every machine of this lesson: Pythagoras for the slant, similar triangles for the completion, and the one-third law twice — once for the big cone, once for the small one it removes. Our witness: a reservoir frustum with R = 4, r = 2, h = 6.',
    },
    {
      kind: 'figure',
      caption: 'The completion machine at true scale: the frustum (R = 4, r = 2, h = 6, solid violet) completed by the dashed cone above it — apex 12 units above the base, of which the top 6 are the removed small cone (amber). The dimension braces read H = 12, h = 6 and H − h = 6; the similar-triangle ratio 2/6 = 4/12 = 1/2 is the completion\u2019s engine.',
      svg: geo103Fig6('A frustum with bottom radius 4 and top radius 2 and height 6, completed by a dashed cone whose apex sits 12 units above the base; the small cone on top is dashed amber; braces label H = 12, h = 6 and H minus h = 6; a note states the similar triangle ratio and the volumes 64 pi minus 8 pi equals 56 pi.'),
    },
    {
      kind: 'derivation',
      title: 'The completion derivation: the direct formula, earned from the difference of cubes',
      statement: 'Claim: for a frustum with radii R, r and height h, V = π h/3 · (R² + r² + R r) — derived by completing the cone and subtracting, not asserted from a formula sheet; the witness (4, 2, 6) gives 56π ≈ 175.9291886 on both routes.',
      steps: [
        {
          label: 'Complete the cone; similar triangles find H',
          formula: 'H = \\frac{h\\,R}{R - r} = \\frac{6 \\cdot 4}{2} = 12',
          explanation: 'Extend the wall lines until they meet: the completed big cone has base radius R and total height H, and the removed small cone has radius r and height H − h. The wall makes the two cones SIMILAR, so r/H-small = R/H: algebra on r(H) = R(H − h) gives H = h R/(R − r). At the witness: H = 6 · 4/2 = 12, so the small cone reaches 12 − 6 = 6 above the cut — exactly half scale, as Figure F6 shows.',
        },
        {
          label: 'Price the big cone and the small cone',
          formula: '\\tfrac{1}{3}\\pi \\cdot 16 \\cdot 12 = 64\\pi, \\qquad \\tfrac{1}{3}\\pi \\cdot 4 \\cdot 6 = 8\\pi',
          explanation: 'Both cones pay the one-third law: big cone ⅓ π R² H = ⅓ π · 16 · 12 = 64π ≈ 201.0619298; small cone ⅓ π r² (H − h) = ⅓ π · 4 · 6 = 8π ≈ 25.1327412. Every input came from similar triangles — nothing was assumed.',
        },
        {
          label: 'Subtract, and tidy with the difference of cubes',
          formula: '\\tfrac{\\pi h}{3(R - r)}\\,(R^3 - r^3) = \\frac{\\pi h}{3}\\,(R^2 + R r + r^2)',
          explanation: 'In general, V = ⅓ π R² H − ⅓ π r² (H − h) with H = hR/(R − r) and H − h = h r/(R − r): factor out πh/3(R − r) and the bracket is R³ − r³. The difference-of-cubes identity R³ − r³ = (R − r)(R² + R r + r²) cancels the denominator exactly, leaving the direct formula — no approximation anywhere in the chain.',
        },
        {
          label: 'The witness lands on both routes',
          formula: '64\\pi - 8\\pi = 56\\pi \\approx 175.9291886',
          explanation: 'Direct route: π · 6/3 · (16 + 4 + 8) = π · 2 · 28 = 56π ≈ 175.9291886. Completion route: 64π − 8π = 56π. The two roads agree to the last digit, as the harness verifies — and the agreement is forced, not lucky, because the algebra above shows the formula IS the subtraction.',
        },
      ],
      result: 'V = π h/3 · (R² + r² + R r), derived from completion plus the difference of cubes; witness 56π ≈ 175.9291886 both ways — the derivation rendered honest.',
    },
    {
      kind: 'para',
      text: 'The slant comes from its own hidden right triangle, drawn in the wall itself: one leg is the height h = 6, the other leg is the horizontal step between the two radii, R − r = 2, and the hypotenuse is the slant l. So l² = h² + (R − r)² = 36 + 4 = 40 and l = √40 = 2√10 ≈ 6.3245553 — Figure F7 shows the triangle beside the reservoir at true scale. The curved wall\u2019s area then has two roads. The direct band-unroll — flatten the slanted band into an annulus sector and price it — is flagged honestly in the callout below: it needs sector machinery this lesson routes around. The road we HAVE earned is subtraction, and it is a derivation, not a slogan: the band\u2019s area is the big cone\u2019s curved skin minus the small cone\u2019s.',
    },
    {
      kind: 'derivation',
      title: 'The curved band by subtraction — and the flag kept honest',
      statement: 'Claim: CSA = π (R + r) l for every frustum; at the witness, CSA = 12√10 π ≈ 119.2150592. The direct band-unroll (an annulus sector) is flagged; the subtraction route below is fully earned by the cone unroll of Section 4.',
      steps: [
        {
          label: 'Similar triangles share out the slant',
          formula: 'L_{\\text{big}} = \\sqrt{160} = 4\\sqrt{10} \\approx 12.6491106, \\quad L_{\\text{small}} = 2\\sqrt{10} \\approx 6.3245553',
          explanation: 'The completed big cone has slant √(H² + R²) = √(144 + 16) = √160 = 4√10; the small cone has slant √(6² + 2²) = √40 = 2√10. Their difference is the band\u2019s slant l: 4√10 − 2√10 = 2√10 ✓ — the similarity ratio 1/2 splits the big slant cleanly, and the harness checks every one of these surds.',
        },
        {
          label: 'Subtract the two curved skins',
          formula: '16\\sqrt{10}\\,\\pi - 4\\sqrt{10}\\,\\pi = 12\\sqrt{10}\\,\\pi \\approx 119.2150592',
          explanation: 'Big cone CSA = π R L-big = π · 4 · 4√10 = 16√10 π ≈ 158.9534123; small cone CSA = π r L-small = π · 2 · 2√10 = 4√10 π ≈ 39.7383531. The difference is the band: 12√10 π ≈ 119.2150592 — both cones\u2019 skins were certified by the unroll, so this subtraction inherits two proofs.',
        },
        {
          label: 'The general algebra closes',
          formula: '\\pi l\\,\\frac{R^2 - r^2}{R - r} = \\pi (R + r)\\,l',
          explanation: 'In general, CSA = π R · l R/(R − r) − π r · l r/(R − r) = π l (R² − r²)/(R − r) — and (R² − r²) = (R − r)(R + r) cancels, leaving π (R + r) l. The formula is the subtraction, proved; the witness agrees: π · 6 · 2√10 = 12√10 π.',
        },
        {
          label: 'What we did NOT do — the flag',
          formula: '\\text{band} \\to \\text{annulus sector (flagged)}',
          explanation: 'The tempting road — flatten the band directly into a ring-sector and compute its area as a big sector minus a small one — is a real argument, but it needs the annulus-sector machinery run carefully (two radii, one angle, two arcs), and this lesson routes around it by subtraction instead. The result is the same formula either way; the honest bookkeeping is that our proof is the subtraction, the band-unroll is flagged, and both land on 119.2150592 at the witness.',
        },
      ],
      result: 'CSA = π (R + r) l, derived by subtraction of two earned unroll certificates; witness 12√10 π ≈ 119.2150592; the direct band-unroll flagged, not faked.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The band-unroll flag — and the TSA bookkeeping',
      text: 'Two honest notes before the reservoir is priced. First, the flag: the frustum\u2019s curved band would unroll into an annulus sector, and although the final formula π (R + r) l is correct, this lesson derives it by subtraction (Section 4\u2019s certificates) rather than by flattening the ring — the full annulus-sector argument is flagged, and pretending otherwise would be exactly the fake-proof move this book refuses. Second, the TSA: the frustum wears TWO flat circles plus the band, so TSA = CSA + π R² + π r² = 119.2150592 + 16π + 4π = π (20 + 12√10) ≈ 182.0469123. Examine the reservoir story before you add both circles: an OPEN reservoir (or an open glass) has no top lid — then TSA = CSA + π R² = π (16 + 12√10) ≈ 169.4805416 only. Closed or open is a reading-comprehension question, and it changes the answer by π r².',
    },
    {
      kind: 'figure',
      caption: 'The reservoir witness (R = 4, r = 2, h = 6) drawn with a schematic water level, and — at right, true to scale — the wall\u2019s hidden right triangle: legs h = 6 and R − r = 2, hypotenuse l = √40 = 2√10 ≈ 6.3245553. The slant runs on the outside of the solid and never equals the depth.',
      svg: geo103Fig7('A reservoir frustum of bottom radius 4, top radius 2 and depth 6 with teal water partially filling it, height brace h = 6, slant labelled 2 root 10 about 6.3245553; beside it the true-scale right triangle with legs 6 and 2 and hypotenuse l, right angle marked; the caption computes l squared equals 40.'),
    },
    {
      kind: 'table',
      caption: 'The reservoir witness card (R = 4, r = 2, h = 6): every quantity priced on every route this lesson earned. The two-route agreements are the point — they are forced by the algebra, not lucky.',
      head: ['quantity', 'the completion route', 'the direct route', 'the value'],
      rows: [
        ['total height H', 'h R/(R − r) = 6 · 4/2', '—', '12'],
        ['slant l', '4√10 − 2√10 (slants shared out)', '√(h² + (R − r)²) = √40', '2√10 ≈ 6.3245553'],
        ['volume V', '64π − 8π', 'π · 6/3 · (16 + 4 + 8)', '56π ≈ 175.9291886'],
        ['curved area CSA', '16√10 π − 4√10 π', 'π (R + r) l = π · 6 · 2√10', '12√10 π ≈ 119.2150592'],
        ['total area TSA (closed)', 'CSA + 16π + 4π', 'π (20 + 12√10)', '≈ 182.0469123'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 6. the aptitude register                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The aptitude register: tents, reservoirs and glasses' },
    {
      kind: 'para',
      text: 'Examiners rarely print the word cone or the word frustum. They print a tent, a reservoir, a drinking glass, a silo, a heap of grain, a burst water pipe — and the job of this register is to translate the story back into the machines before any arithmetic happens. The translation is always the same three moves. Name the solid (a conical tent is a cone; a bucket is a frustum; a grain heap coned on a circular plot is a cone). Name the machine the question wants — canvas, cloth, tarpaulin and paint on the curved side are CSA questions; capacity, air, water and grain are V questions; metal sheet for the whole vessel is a TSA question, with the open-top reading checked against the story. Track the units to the end: square metres for canvas, cubic metres for air, litres from cubic metres at a thousand to one, and millilitres from cubic centimetres one to one — so the 98π/3 of a glass in centimetres is already a reading in millilitres. Illustrations 1 and 2 run the two classic costumes end to end.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the conical tent: canvas, air and the honest floor',
      steps: [
        'Translate the story: a conical tent of base radius 6 m and height 8 m. The elevation triangle is 6-8-10, so the slant l = 10 m — computed, not guessed, because canvas is sold along the slant.',
        'The canvas covers the curved side only: CSA = π r l = π · 6 · 10 = 60π ≈ 188.4955592 square metres. The floor is usually the ground itself: π r² = 36π ≈ 113.0973355 m² of earth, not canvas — unless the question says water-proof groundsheet, this stays unbought.',
        'The air is the volume: V = ⅓ π r² h = ⅓ π · 36 · 8 = 96π ≈ 301.5928947 cubic metres.',
        'Persons at 18 m³ of air each: 96π / 18 ≈ 16.7551608 — and the honest answer is 16 whole persons. The 17th would demand 17 × 18 = 306 cubic metres, more than the 301.5928947 the tent holds: rounding UP sells a tent that suffocates someone.',
        'Hence: canvas 60π ≈ 188.4955592 m², capacity 16 persons, and both answers carry their units and their honesty.',
      ],
      answer: 'canvas 60π ≈ 188.4955592 m²; air 96π ≈ 301.5928947 m³; 16 whole persons (the floor, stated honestly).',
      figures: [
        {
          caption: 'Illustration 1, on the figure: the tent cone at true scale (r = 6, h = 8, l = 10) with its door, the canvas line priced at 60π ≈ 188.4955592 m², the floor noted as unbought earth, and the air panel running 96π ≈ 301.5928947 m³ down to the honest 16-person floor (17 × 18 = 306 does not fit).',
          svg: geo103Ill1('A conical tent with slant 10, height 8 and radius 6 standing on a ground line, with a white door triangle on the front, labels pricing the canvas at 60 pi square metres and the floor at 36 pi, and a side panel computing the air volume 96 pi cubic metres and the sixteen-person floor with the note that seventeen times eighteen exceeds it.'),
        },
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the drinking glass: the direct formula, certified by completion',
      steps: [
        'Translate the story: a slim glass shaped like a frustum — rim radius R = 2 cm, base radius r = 1 cm, height h = 14 cm. Capacity means volume, in cubic centimetres, which read directly as millilitres.',
        'Run the direct machine: V = π h/3 · (R² + r² + R r) = π · 14/3 · (4 + 1 + 2) = π · 14/3 · 7 = 98π/3 ≈ 102.6253600 ml.',
        'Certify it by completion: the completed cone has height H = h R/(R − r) = 14 · 2/1 = 28 cm, so the big cone holds ⅓ π · 4 · 28 = 112π/3 ≈ 117.2861257 and the removed small cone (radius 1, height 14) holds ⅓ π · 1 · 14 = 14π/3 ≈ 14.6607657.',
        'Subtract: 112π/3 − 14π/3 = 98π/3 ≈ 102.6253600 — the two roads agree to the last digit, exactly as the difference-of-cubes algebra forces.',
        'Hence the glass holds 98π/3 ≈ 102.6253600 ml — a long slim drink, just over the classic 100 ml shot, priced and certified.',
      ],
      answer: 'V = 98π/3 ≈ 102.6253600 ml, certified by completion (112π/3 − 14π/3 = 98π/3).',
      figures: [
        {
          caption: 'Illustration 2, on the figure: the glass at scale (rim radius 2, base radius 1, height 14) beside its certificate panel — the direct machine\u2019s 98π/3 ≈ 102.6253600 ml and the completion check H = 28, 112π/3 − 14π/3 = 98π/3.',
          svg: geo103Ill2('A tall slim frustum glass with rim radius 2, base radius 1 and height 14 drawn to scale, beside a certificate panel showing the direct volume computation 98 pi over 3 about 102.6253600 millilitres and the completion check with big cone 117.2861257 and small cone 14.6607657.'),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of this lesson — six costumes, six machines',
      text: 'One: the CANVAS question (tent, tarpaulin, lampshade) — CSA = π r l for the cone, π (R + r) l for the frustum, with the slant earned from Pythagoras first. Two: the CAPACITY question (air, water, grain) — the one-third law, ⅓ π r² h or π h/3 (R² + r² + R r), with a whole-person or whole-bucket floor applied honestly. Three: the SHEET-METAL question (closed vessel versus open reservoir) — TSA with the top circle kept or dropped by the story, a swing of π r². Four: the PYRAMID question (monument, roof, wedge) — the census machine with LSA = ½ · perimeter · s, and the s-versus-e trap for the unwary. Five: the SLANT BAIT — an exam prints the edge and asks the face price (or the depth and asks the wall length 2√10 ≈ 6.3245553): build the right triangle, never guess. Six: the UNIT QUESTION — cubic metres to litres (× 1000), cubic centimetres to millilitres (× 1), square metres to square centimetres (× 10 000). Every exercise below wears at least one of these six costumes; name the costume before computing.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the slice machine returns                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The slice machine returns: water in the inverted cone' },
    {
      kind: 'para',
      text: 'One more costume deserves its own section, because it is the exam\u2019s cleverest mash-up of this chapter with Lesson 10.1: the PARTIALLY FILLED cone. Stand a cone on its apex (an inverted cone, the shape of a filter funnel or a water cooler\u2019s bottom) and pour water in to a depth of 4 in a cone of radius 6 and height 12. The water is not a frustum of the original — it is a CONE of its own: a scaled copy of the whole cone, similar by construction, because the water surface is a circle parallel to the base. The slice machine of Lesson 10.1 (the cross-section radius shrinks linearly from apex to rim) plus similar triangles prices the water exactly: the water cone has the whole cone\u2019s shape at scale 4/12 = 1/3, so its radius is 6 · 4/12 = 2 and its volume is ⅓ π · 2² · 4 = 16π/3 ≈ 16.7551608. Figure F8 draws the witness at true scale, similar triangles marked.',
    },
    {
      kind: 'figure',
      caption: 'The water witness at true scale: an inverted cone (r = 6, h = 12) standing on its apex, filled with water to depth 4; the similar triangles force the water radius r_w = 6 · 4/12 = 2, and the water volume is ⅓ π · 2² · 4 = 16π/3 ≈ 16.7551608 — one twenty-seventh of the whole cone, because volume scales as the CUBE of the linear scale.',
      svg: geo103Fig8('An inverted cone standing on its apex with base radius 6 at top and height 12, teal water filled to depth 4 from the apex with water surface radius 2 marked, dimension braces for depth 4 and height 12, and a right column deriving the water radius 2 and volume 16 pi over 3 about 16.7551608, one twenty-seventh of the cone.'),
    },
    {
      kind: 'para',
      text: 'Two honest footnotes to the witness. First, the cube law: the water occupies depth fraction 4/12 = 1/3 of the cone, but only (1/3)³ = 1/27 of the volume — 16π/3 out of the whole cone\u2019s ⅓ π · 36 · 12 = 144π ≈ 452.3893421. Volume scales as the cube of the linear scale, the same lesson the slice machine taught in 10.1’s area ratios, one dimension up. The empty part above the water is a frustum (R = 6, r = 2, h = 8) holding 144π − 16π/3 = 416π/3 ≈ 435.6341813 — and the frustum formula prices it identically: π · 8/3 · (36 + 4 + 12) = 416π/3, a two-machine agreement the harness verifies. Second, a coincidence to admire and not to over-read: the water volume 16π/3 ≈ 16.7551608 is the SAME seven-decimal number as the tent\u2019s per-person quotient 96π/18 — different machines, identical value (both are exactly 16π/3). It is a witness of arithmetic, not a theorem of geometry; the engine checks the equality, and you may smile at it.',
    },
    {
      kind: 'para',
      text: 'How the exam dresses this one: it gives you the cone and a depth (or a radius of the water surface — the same triangle run backwards), and it asks for the water volume, the empty volume, or the depth at which the cone is half full. Half full by volume is the sneaky variant: it wants $(1/2)^{1/3}$ of the height, an irrational fraction no integer depth will give — which is exactly why honest exams ask for the depth 4 of our witness instead. When you see a partial fill, draw the mini cone inside the big one, mark the shared angle, and run similar triangles once: everything else is the machines of Sections 4 and 5.',
    },

    /* -------------------------------------------------------------- */
    /* 8. the ratio laws of the cone                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The ratio laws of the cone: how volume answers to radius and height' },
    {
      kind: 'para',
      text: 'Every volume formula in this lesson is V = ⅓ π r² h or a cousin of it, and the constants ⅓ and π have a wonderful property: they do not care about ratios. Strip them out and what remains is the pure skeleton r² h — radius SQUARED, height LINEAR — and the three ratio laws of the family read straight off the skeleton, the same derive-don\u2019t-assert move that priced the prisms in Lesson 10.2. First law: at equal radii, V ∝ h. Double the height of a cone and you double the volume; the radius never enters the comparison. Second law: at equal heights, V ∝ r². Double the radius and the volume QUADRUPLES, because the radius is squared before anything else touches it — the one-third law inherits the cylinder\u2019s square and then divides by 3, so a cone is four times itself when its rim is twice as wide. Third law, the converse the first two force jointly: at equal volumes, r² h is constant, so r ∝ 1/√h — halve the radius and the height must QUADRUPLE to hold the same air, because √2 squared gives back the factor 2 that the halving lost.',
    },
    {
      kind: 'para',
      text: 'Laws asserted are worth little; laws witnessed are worth everything, and the pinned witness pair is a small miracle of bookkeeping. Cone A: r = 6, h = 2 — V = ⅓ π · 36 · 2 = 24π ≈ 75.3982237. Cone B: r = 3, h = 8 — V = ⅓ π · 9 · 8 = 24π ≈ 75.3982237. Identical volumes to the last digit, with the radius HALVED (6 to 3) and the height QUADRUPLED (2 to 8) — the third law standing on the table in person. And the pair double-checks the other two laws in passing: grow cone A along its axis to h = 4 and the volume runs ⅓ π · 36 · 4 = 48π ≈ 150.7964474, exactly double — the linear law; widen cone B at its height to r = 6 and the volume runs ⅓ π · 36 · 8, exactly four times its 24π — the squared law. Three checks, one witness table, zero new assumptions: the harness recomputes every one of these products before this lesson ships.',
    },
    {
      kind: 'table',
      caption: 'The ratio-law witness card: one pair of cones (24π each) and two verification cones, every cell a direct product of the machines. The equal-volume column is the third law made visible — radius halved, height quadrupled, nothing gained.',
      head: ['cone (r, h)', 'the product ⅓ π r² h', 'the value', 'what it witnesses'],
      rows: [
        ['A (6, 2)', '⅓ π · 36 · 2', '24π ≈ 75.3982237', 'the base of the witness pair'],
        ['B (3, 8)', '⅓ π · 9 · 8', '24π ≈ 75.3982237', 'equal V with r halved, h ×4 — r ∝ 1/√h'],
        ['A\u2032 (6, 4)', '⅓ π · 36 · 4', '48π ≈ 150.7964474', 'equal r: h ×2 doubled V — V ∝ h'],
        ['B\u2032 (6, 8)', '⅓ π · 36 · 8', '96π ≈ 301.5928947', 'equal h: r ×2 quadrupled V — V ∝ r²'],
      ],
    },
    {
      kind: 'para',
      text: 'How the exam dresses the laws. It never says state the third law; it asks HOW MANY TIMES must the height grow to double the volume at fixed radius — and the linear law answers ×2 — or by what FACTOR must the radius grow for the same doubling at fixed height — and the squared law answers ×√2, an irrational the exam leaves as √2 because no honest decimal finishes it. It asks whether a cone of radius 3 and height 8 holds more, less, or the same as a cone of radius 6 and height 2 — and the witness pair answers the SAME, before any arithmetic, if you have the skeleton r² h in your hand. It runs the pyramid versions identically, because B = a² wears the same exponents: at a fixed square base the volume is linear in h, at a fixed height it is quadratic in a, and equal volumes force a ∝ 1/√h — so the dissection pyramids of Section 2 obey every law this section earned for the cone, with the base edge standing in for the radius.',
    },
    {
      kind: 'para',
      text: 'Two honest footnotes. First, the laws are family traits: the cylinder\u2019s π r² h has the same skeleton r² h, so EVERY ratio law of this section holds for cylinders too — the ⅓ and π drop out of any ratio because they divide out. What the constants do NOT drop out of is comparisons ACROSS the family: the cylinder on the same base and height always holds exactly three times the cone (96π against 32π at r = 4, h = 6, say), the one-third law as a ratio, not a tendency. Second, the laws are silent about slants and areas: doubling the height doubles the volume but does NOT double the surface — the CSA of a cone depends on the slant l = √(h² + r²), which grows by less than the height grows. Volume answers to the skeleton r² h; area answers to Pythagoras; an exam that swaps the two is the trap this chapter has been training you to catch since the s-versus-e callout.',
    },

    /* -------------------------------------------------------------- */
    /* 9. self-check quiz (key [0,1,4,2,3] — PINNED, exact 01423)      */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A cube of edge 9 is dissected into three congruent square-base pyramids, exactly as the edge-6 cube was in Figure F2. What volume does each pyramid carry?',
          options: [
            '243 — each carries exactly one third of 9³',
            '729 — each pyramid carries the whole cube\u2019s volume',
            '216 — the volume of the edge-6 cube\u2019s pyramids',
            '81 — the edge squared and then divided by nothing',
            '486 — each carries two thirds of the cube',
          ],
          answer: 0,
          explain: 'The dissection splits the cube into THREE congruent pyramids of equal volume, so each carries 9³/3 = 729/3 = 243 — and 3 × 243 = 729 closes the census. Option (b) forgets the division: 729 is the WHOLE cube, not one of its three pyramids. Option (c) is the edge-6 witness (216 into 72, 72, 72) dragged to the wrong cube — the one-third LAW carries over, the NUMBERS do not. Option (d) squares the edge (9² = 81) and stops: a pyramid\u2019s volume is built on the base AREA (9² = 81) times the height (9) times one third — 81 · 9/3 = 243, so 81 is only the base plate. Option (e) applies a two-thirds law that no machine in this lesson supports; 729 · 2/3 = 486 would leave the three pyramids summing to 1458, more than the cube they tile — an impossible census, which is itself the refutation.',
        },
        {
          q: 'The square pyramid has base edge 10 and height 12. What is its FACE slant s (apex to the midpoint of a base side), and what is the right triangle that earns it?',
          options: [
            '12 — the face slant is the height itself',
            '13 — √(12² + 5²), the hidden 5-12-13 triangle to a side midpoint',
            '13.9283883 — √(12² + (5√2)²), the slant to a base corner',
            '15.6204994 — √(12² + 10²), Pythagoras with the full edge as a leg',
            '17 — the legs 12 and 5 added linearly',
          ],
          answer: 1,
          explain: 'The face slant runs from the apex to the midpoint M of a base side, and the height drops to the base centre O: the triangle VOM has legs h = 12 and a/2 = 5 and hypotenuse s, so s² = 144 + 25 = 169 and s = 13 — the 5-12-13 triple hiding inside the pyramid. Option (a) confuses the vertical height with the slanted face measure; the height ends at the base CENTRE, the slant at a side MIDPOINT, and only a degenerate pyramid would make them equal. Option (c) is the true EDGE slant e = √(12² + (5√2)²) = √194 ≈ 13.9283883 — a genuine length of this pyramid, but it ends at a CORNER, not a side midpoint, and using it for LSA gives ½ · 40 · 13.9283883 ≈ 278.5677655 instead of the true 260, an overshoot of 18.5677655. Option (d) feeds the FULL edge 10 into the leg: the right angle sits at the base centre, so the horizontal leg is the half-edge 5, not the whole edge. Option (e) adds the legs linearly (12 + 5 = 17); Pythagoras adds their SQUARES, and √169 = 13, not 17.',
        },
        {
          q: 'A conical tent stands on a base of radius 6 m with height 8 m, and canvas covers the curved side only. How many square metres of canvas does the tent need?',
          options: [
            '96π ≈ 301.5928947 — the total surface area of the tent',
            '36π ≈ 113.0973355 — the area of the floor',
            '48π ≈ 150.7964474 — π r h, the height used for the side',
            '120π ≈ 376.9911184 — the cylinder\u2019s lateral formula 2π r h',
            '60π ≈ 188.4955592 — π r l with the slant l = √(8² + 6²) = 10',
          ],
          answer: 4,
          explain: 'Canvas covers the curved side, so this is a CSA question and the machine is CSA = π r l — with the slant EARNED first: the elevation triangle is 6-8-10, so l = √(36 + 64) = 10 and CSA = π · 6 · 10 = 60π ≈ 188.4955592 m². Option (a) prices TSA = π r (r + l) = π · 6 · 16 = 96π ≈ 301.5928947 — a true number of this tent, but it buys the floor too, and the floor is the ground. Option (b) prices only the floor π r² = 36π ≈ 113.0973355 — the exact piece the story does NOT want. Option (c) runs π r h = π · 6 · 8 = 48π: the height is the VERTICAL leg, and canvas lies along the SLANT — substituting h for l is the classic unslantered mistake, and here it undersells the canvas by 12π ≈ 37.6991118. Option (d) borrows the cylinder\u2019s lateral formula 2π r h; a cone is not a cylinder, and its unroll is a SECTOR of angle 216°, not a full rectangle. The witness bonus: this tent\u2019s V = 96π EQUALS its TSA — a coincidence of the 6-8-10 family, verified and named, never generalised.',
        },
        {
          q: 'A reservoir has the shape of a frustum: bottom radius R = 4, top radius r = 2, depth h = 6. What volume of water does it hold?',
          options: [
            '64π ≈ 201.0619298 — the completed big cone\u2019s volume',
            '8π ≈ 25.1327412 — the removed small cone\u2019s volume',
            '56π ≈ 175.9291886 — π · 6/3 · (16 + 4 + 8)',
            '96π — the circumscribing cylinder π R² h',
            '54π ≈ 169.6460033 — π · 3² · 6, the mean-radius cylinder',
          ],
          answer: 2,
          explain: 'The frustum is a frustum: run the direct machine V = π h/3 · (R² + r² + R r) = π · 6/3 · (16 + 4 + 8) = 2π · 28 = 56π ≈ 175.9291886 — and the completion certifies it: similar triangles force the completed height H = h R/(R − r) = 6 · 4/2 = 12, the big cone holds ⅓ π · 16 · 12 = 64π ≈ 201.0619298, the removed small cone (r = 2, h = 6) holds ⅓ π · 4 · 6 = 8π ≈ 25.1327412, and 64π − 8π = 56π ✓. Option (a) prices the whole completed cone and never subtracts the top. Option (b) subtracts the WRONG SIDE — it reports the small cone itself. Option (d) is the circumscribing cylinder π R² h = 96π: the frustum fills one third of what that cylinder holds only for a cone; here the honest share is 56π/96π = 7/12, between one third and one. Option (e) squares the MEAN of the radii, π · 3² · 6 = 54π — close (within 2π ≈ 6.2831853 of the truth) and therefore dangerous: the machine demands R² + r² + R r = 28, not the mean-radius 9; the average-of-squares 10 exceeds the square-of-the-average 9.',
        },
        {
          q: 'An inverted cone (r = 6, h = 12) stands on its apex and water is poured in to a depth of 4. What volume of water is in the cone?',
          options: [
            '48π ≈ 150.7964474 — one third of the whole cone\u2019s volume',
            '16π ≈ 50.2654825 — one ninth of the whole cone\u2019s volume',
            '8π/3 ≈ 8.3775804 — ⅓ π · 2 · 4',
            '16π/3 ≈ 16.7551608 — ⅓ π · 2² · 4',
            '144π ≈ 452.3893421 — the whole cone\u2019s volume',
          ],
          answer: 3,
          explain: 'The water cone is the whole cone at linear scale 4/12 = 1/3: similar triangles price the water radius at 6 · 4/12 = 2, and V = ⅓ π · 2² · 4 = 16π/3 ≈ 16.7551608 — one twenty-seventh of the whole cone, because volume scales as the CUBE of the linear scale: (1/3)³ · 144π = 144π/27 = 16π/3 ✓. Option (a) scales the volume LINEARLY with depth (144π/3 = 48π); depth is one dimension, volume three — the linear law is exactly the trap the cube law exists to kill. Option (b) applies the AREA exponent (1/3)²: 144π/9 = 16π — which is also the price of the CYLINDER π · 2² · 4 standing on the water\u2019s disc; the cone holds one third of that cylinder, 16π/3. Option (c) forgets to square the radius: ⅓ π · 2 · 4 = 8π/3 treats the radius linearly inside the product; the machine is ⅓ π r² h, and the squaring is not optional. Option (e) reports the WHOLE cone 144π ≈ 452.3893421 — the water surface at depth 4 is not the rim; the empty frustum above the water holds the other 416π/3 ≈ 435.6341813.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. exercises                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Points, Slants and Completions',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'A square pyramid has base edge $a = 6$ and height $h = 10$. Compute its volume, and state what fraction of the circumscribing box (base $6 \\times 6$, height 10) it fills.',
            solution: [
              'The one-third law: $V = \\tfrac{1}{3} B h$ with base area $B = a^2 = 36$.',
              'So $V = \\tfrac{1}{3} \\cdot 36 \\cdot 10 = 120$ — no rounding, an exact integer.',
              'The circumscribing box holds $36 \\cdot 10 = 360$.',
              'Fraction: $120/360 = 1/3$ — the one-third law seen from the box\u2019s side, the same witness the dissection proved on the cube.',
              'Hence volume 120, exactly one third of its box.',
            ],
            answer: 'V = ⅓ · 36 · 10 = 120; exactly 1/3 of the box\u2019s 360.',
          },
          {
            q: 'A right circular cone has $r = 3$, $h = 4$. Earn the slant, then price the volume, the curved surface area and the total surface area.',
            solution: [
              'Pythagoras in the elevation triangle: $l = \\sqrt{h^2 + r^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5$ — the 3-4-5 triple, proved not borrowed.',
              'Volume: $V = \\tfrac{1}{3} \\pi r^2 h = \\tfrac{1}{3} \\pi \\cdot 9 \\cdot 4 = 12\\pi \\approx 37.6991118$.',
              'Curved surface: $\\text{CSA} = \\pi r l = \\pi \\cdot 3 \\cdot 5 = 15\\pi \\approx 47.1238898$.',
              'Base disc: $\\pi r^2 = 9\\pi \\approx 28.2743339$.',
              'Total: $\\text{TSA} = 15\\pi + 9\\pi = 24\\pi \\approx 75.3982237$.',
              'Hence $l = 5$, $V = 12\\pi \\approx 37.6991118$, $\\text{CSA} = 15\\pi \\approx 47.1238898$, $\\text{TSA} = 24\\pi \\approx 75.3982237$ — and note $V \\ne \\text{TSA}$ here, unlike the 6-8-10 witness.',
            ],
            answer: 'l = 5; V = 12π ≈ 37.6991118; CSA = 15π ≈ 47.1238898; TSA = 24π ≈ 75.3982237.',
          },
          {
            q: 'A square pyramid has base edge $a = 12$ and height $h = 8$. Find the face slant, the lateral surface area and the total surface area.',
            solution: [
              'Face-slant machine: $s = \\sqrt{h^2 + (a/2)^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10$ — the 6-8-10 triple with the legs swapped roles.',
              'Lateral area: $\\text{LSA} = 4 \\cdot \\tfrac{1}{2} a s = 4 \\cdot \\tfrac{1}{2} \\cdot 12 \\cdot 10 = 240$.',
              'Base: $a^2 = 144$.',
              'Total: $\\text{TSA} = 240 + 144 = 384$.',
              'Sanity check on the route: the leg $(a/2) = 6$ is the half-edge, not the edge 12 — running Pythagoras with 12 would give $\\sqrt{208} \\approx 14.4222051$, a slant that belongs to no triangle in this pyramid.',
              'Hence $s = 10$, $\\text{LSA} = 240$, $\\text{TSA} = 384$.',
            ],
            answer: 's = 10 (6-8-10); LSA = 240; TSA = 384.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'A cube of edge 9 is dissected into three congruent square-base pyramids sharing one main diagonal as spine (the edge-6 construction of Section 2, scaled). Give each pyramid\u2019s volume and close the census.',
            solution: [
              'Cube volume: $9^3 = 729$.',
              'The dissection theorem, special case: three congruent pyramids tile the cube, each with a cube face as base and the far corner as apex.',
              'Each pyramid: $V = 729/3 = 243$.',
              'Cross-check by the one-third law directly: base $= 9^2 = 81$, height $= 9$, so $V = \\tfrac{1}{3} \\cdot 81 \\cdot 9 = \\tfrac{1}{3} \\cdot 729 = 243$ ✓ — the two routes agree, as they must.',
              'Census closes: $243 + 243 + 243 = 729$ — nothing lost, nothing invented.',
              'Hence 243 per pyramid, verified both ways.',
            ],
            answer: 'each pyramid V = 729/3 = 243; census 243 + 243 + 243 = 729.',
          },
          {
            q: 'A right circular cone has $r = 5$, $h = 12$. Earn the slant, then price CSA, TSA and V.',
            solution: [
              'Pythagoras: $l = \\sqrt{h^2 + r^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13$ — the 5-12-13 triple.',
              'CSA: $\\pi r l = \\pi \\cdot 5 \\cdot 13 = 65\\pi \\approx 204.2035225$.',
              'Base disc: $\\pi r^2 = 25\\pi \\approx 78.5398163$.',
              'TSA: $65\\pi + 25\\pi = 90\\pi \\approx 282.7433388$.',
              'V: $\\tfrac{1}{3} \\pi r^2 h = \\tfrac{1}{3} \\pi \\cdot 25 \\cdot 12 = 100\\pi \\approx 314.1592654$.',
              'Hence $l = 13$, $\\text{CSA} = 65\\pi \\approx 204.2035225$, $\\text{TSA} = 90\\pi \\approx 282.7433388$, $V = 100\\pi \\approx 314.1592654$ — here V exceeds TSA, the other side of the witness lesson: the 6-8-10 equality is a coincidence, not a law.',
            ],
            answer: 'l = 13; CSA = 65π ≈ 204.2035225; TSA = 90π ≈ 282.7433388; V = 100π ≈ 314.1592654.',
          },
          {
            q: 'The cone $r = 6$, $l = 10$ is unrolled into a sector. Compute the sector\u2019s arc, its angle and its area, and verify the area equals the cone\u2019s CSA.',
            solution: [
              'Glue law: the sector\u2019s arc must wrap the base circle exactly — arc $= 2\\pi r = 12\\pi \\approx 37.6991118$.',
              'Sector angle: $\\theta = (r/l) \\cdot 360^\\circ = (6/10) \\cdot 360^\\circ = 216^\\circ$ — the rim fraction of the full turn.',
              'Sector area by the fraction law: $\\pi l^2 \\cdot (216/360) = \\pi \\cdot 100 \\cdot 0.6 = 60\\pi \\approx 188.4955592$.',
              'Certificate: the cone\u2019s CSA by the direct machine is $\\pi r l = \\pi \\cdot 6 \\cdot 10 = 60\\pi$ — identical, because the unroll IS the curved side.',
              'Hence arc $12\\pi \\approx 37.6991118$, angle $216^\\circ$, area $60\\pi \\approx 188.4955592 = \\text{CSA}$ ✓ — the unroll certificate closes both ways.',
            ],
            answer: 'arc 12π ≈ 37.6991118; angle 216°; sector area 60π ≈ 188.4955592 = CSA.',
            figures: [
              {
                caption: 'Solved on the figure: the unroll of the $r = 6$, $l = 10$ cone as the $216^\\circ$ sector of radius 10 — arc $12\\pi \\approx 37.6991118$ wrapping the base circle of circumference $12\\pi$, and the certificate column closing the area at $60\\pi \\approx 188.4955592$, equal to the CSA by both routes.',
                svg: geo103Sol2('The solved unroll: a filled sector of radius 10 and angle 216 degrees with its arc labelled 12 pi about 37.6991118, the apex at the sector centre, and a certificate column equating the sector area 60 pi to the curved surface area, checked both ways.'),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A cube of edge 12 is dissected into three congruent square-base pyramids. Compute each pyramid\u2019s volume by BOTH routes (dissection and one-third law), verify the general pattern across edges 6, 9, 12, and state precisely what the dissection proves and what it leaves to calculus.',
            solution: [
              'Cube volume: $12^3 = 1728$; the dissection gives each pyramid $1728/3 = 576$.',
              'One-third law on one pyramid: base $= 12^2 = 144$, height $= 12$, so $V = \\tfrac{1}{3} \\cdot 144 \\cdot 12 = 576$ ✓ — the routes agree.',
              'Pattern across the family: edge 6 gives $216 \\to 72$ each, edge 9 gives $729 \\to 243$ each, edge 12 gives $1728 \\to 576$ each — in symbols $3 \\cdot (b^3/3) = b^3$ at every edge tested.',
              'What is PROVED: the special case — a cube tilable by three congruent right square pyramids, so the one-third law holds there exactly, with no limits taken.',
              'What is owed to calculus: the GENERAL pyramid (any base, apex anywhere over it) — the experiment suggests one third universally, and Integral Calculus owns that proof; this lesson flags it honestly and never fakes it.',
              'Hence 576 per pyramid at edge 12, the pattern $3 \\cdot (b^3/3) = b^3$ verified at 6, 9, 12, and the general case flagged, not faked.',
            ],
            answer: 'each V = 576 by both routes; 216→72, 729→243, 1728→576 across edges 6, 9, 12; special case proved, general case flagged to calculus.',
            figures: [
              {
                caption: 'Solved on the figure: the edge-12 cube in oblique projection dissected by its main diagonal spine into three congruent square-base pyramids, each priced $\\tfrac{1}{3} \\cdot 144 \\cdot 12 = 576$; the census $1728 = 576 + 576 + 576$ closes on the drawing itself.',
                svg: geo103Sol1('A cube of edge 12 in oblique projection dissected into three square-base pyramids sharing the main diagonal as a red spine, each region labelled V = 576, with dashed amber edges running to the common apex and the caption 1728 equals 576 plus 576 plus 576.'),
              },
            ],
          },
          {
            q: 'The census pyramid ($a = 10$, $h = 12$) needs its four faces sheeted. Compute the face slant, the LSA and the TSA; then compute the edge slant $e$ and the WRONG LSA an exam hopes you produce with it.',
            solution: [
              'Face slant: $s = \\sqrt{h^2 + (a/2)^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13$ — the hidden 5-12-13.',
              'LSA: $4 \\cdot \\tfrac{1}{2} \\cdot 10 \\cdot 13 = 260$.',
              'TSA: $260 + 100 = 360$.',
              'Edge slant (apex to a corner): the horizontal leg is the HALF-DIAGONAL $a\\sqrt{2}/2 = 5\\sqrt{2} \\approx 7.0710678$, so $e = \\sqrt{144 + 50} = \\sqrt{194} \\approx 13.9283883$.',
              'The trap LSA: $\\tfrac{1}{2} \\cdot 40 \\cdot 13.9283883 = 278.5677655$ — overshooting the true 260 by 18.5677655.',
              'The distinction, stated: the slant to a side MIDPOINT prices the triangular faces; the slant to a CORNER prices only the lateral edges — sheeting follows the faces.',
              'Hence $s = 13$, $\\text{LSA} = 260$, $\\text{TSA} = 360$, and the trap value 278.5677655 named for what it is.',
            ],
            answer: 's = 13; LSA = 260; TSA = 360; e = √194 ≈ 13.9283883; trap LSA 278.5677655 (overshoot 18.5677655).',
          },
          {
            q: 'A frustum has bottom radius $R = 6$, top radius $r = 3$, height $h = 4$. Earn the slant, then price CSA and V by the direct formula.',
            solution: [
              'Slant machine: $l = \\sqrt{h^2 + (R - r)^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5$ — another 3-4-5, this time from the wall\u2019s own right triangle (legs 4 and 3).',
              'CSA: $\\pi (R + r) l = \\pi \\cdot 9 \\cdot 5 = 45\\pi \\approx 141.3716694$.',
              'Direct volume machine: $V = \\pi h/3 \\cdot (R^2 + r^2 + R r) = \\pi \\cdot 4/3 \\cdot (36 + 9 + 18) = \\pi \\cdot 4/3 \\cdot 63 = 84\\pi \\approx 263.8937829$.',
              'The bracket, read honestly: $R^2 + r^2 + Rr = 63$ is NOT the mean-radius square ($4.5^2 = 20.25$) nor the sum of squares (45) — the cross term $Rr = 18$ is the frustum\u2019s own signature.',
              'Hence $l = 5$, $\\text{CSA} = 45\\pi \\approx 141.3716694$, $V = 84\\pi \\approx 263.8937829$ — the direct route; the completion route certifies it in the next exercise.',
            ],
            answer: 'l = 5; CSA = 45π ≈ 141.3716694; V = 84π ≈ 263.8937829.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Certify the frustum $R = 6$, $r = 3$, $h = 4$ of the previous exercise BY COMPLETION: find the completed height $H$, price the big and small cones, subtract, and confirm the direct formula\u2019s $84\\pi$. Then finish the vessel: TSA (closed).',
            solution: [
              'Similar triangles in the completion: $H = h R/(R - r) = 4 \\cdot 6/3 = 8$, with the removed small cone of height $H - h = 4$ above the rim.',
              'Big cone: $V = \\tfrac{1}{3} \\pi R^2 H = \\tfrac{1}{3} \\pi \\cdot 36 \\cdot 8 = 96\\pi \\approx 301.5928947$.',
              'Small cone: $V = \\tfrac{1}{3} \\pi r^2 (H - h) = \\tfrac{1}{3} \\pi \\cdot 9 \\cdot 4 = 12\\pi \\approx 37.6991118$.',
              'Subtract: $96\\pi - 12\\pi = 84\\pi \\approx 263.8937829$ — equal to the direct machine\u2019s $\\pi \\cdot 4/3 \\cdot 63 = 84\\pi$ ✓, the difference-of-cubes algebra $(64 - 8)/2 = 16 + 8 + 4 = 28$ standing behind the agreement.',
              'Slants agree too: big $\\sqrt{64 + 36} = 10$, small $\\sqrt{16 + 9} = 5$, and $10 - 5 = 5 = l$ ✓ (the similarity ratio $3/6 = 4/8 = 1/2$ halves the big slant exactly).',
              'TSA (closed): $\\text{CSA} + \\pi R^2 + \\pi r^2 = 45\\pi + 36\\pi + 9\\pi = 90\\pi \\approx 282.7433388$.',
              'Hence $H = 8$, completion gives $96\\pi - 12\\pi = 84\\pi$ = direct ✓, and closed TSA $= 90\\pi \\approx 282.7433388$.',
            ],
            answer: 'H = 8; big 96π − small 12π = 84π ≈ 263.8937829 = direct ✓; TSA = 90π ≈ 282.7433388.',
            figures: [
              {
                caption: 'Solved on the figure: the frustum ($R = 6$, $r = 3$, $h = 4$) completed by the dashed cone — apex 8 units above the base, of which the top 4 are the removed small cone — with the certificate column running $H = 8$, $96\\pi - 12\\pi = 84\\pi \\approx 263.8937829$, and the slant check $10 - 5 = 5$.',
                svg: geo103Sol3('The solved completion: a frustum with bottom radius 6, top radius 3 and height 4 completed by a dashed cone whose apex sits 8 units above the base, the small dashed cone above the rim, dimension braces for H = 8 and h = 4, and a certificate column showing the big cone 96 pi minus the small cone 12 pi equals 84 pi about 263.8937829, checked against the direct formula.'),
              },
            ],
          },
          {
            q: 'Cone A has $r = 6$, $h = 2$; cone B has $r = 3$, $h = 8$. Show they hold the same volume, name the law the pair witnesses, and then answer the two exam questions: at fixed radius, how many times must the height grow to double the volume; at fixed height, by what factor must the radius grow to double the volume?',
            solution: [
              'Cone A: $V = \\tfrac{1}{3} \\pi \\cdot 36 \\cdot 2 = 24\\pi \\approx 75.3982237$.',
              'Cone B: $V = \\tfrac{1}{3} \\pi \\cdot 9 \\cdot 8 = 24\\pi \\approx 75.3982237$ — identical.',
              'The law witnessed: equal volumes force $r^2 h$ constant, so $r \\propto 1/\\sqrt{h}$ — the radius HALVED (6 to 3) demands the height QUADRUPLED (2 to 8), since $\\sqrt{4} = 2$.',
              'Doubling at fixed radius: the skeleton is $r^2 h$ with $r$ frozen, so $V \\propto h$ linearly — the height must grow $\\times 2$. Witness: cone A grown to $h = 4$ gives $\\tfrac{1}{3} \\pi \\cdot 36 \\cdot 4 = 48\\pi = 2 \\cdot 24\\pi$ ✓.',
              'Doubling at fixed height: $V \\propto r^2$, so the radius must grow by $\\sqrt{2}$ — an irrational the exam leaves as $\\sqrt{2}$, because $r^2$ then grows by $(\\sqrt{2})^2 = 2$ exactly. Witness: cone B widened to $r = 6$ gives $\\tfrac{1}{3} \\pi \\cdot 36 \\cdot 8 = 96\\pi = 4 \\cdot 24\\pi$ — four times, so halving BACK to $r = 3$ divides by 4, and the $\\sqrt{2}$ step is the square root of that factor.',
              'Hence equal volumes ($24\\pi$ each, $r \\propto 1/\\sqrt{h}$), $\\times 2$ height for a doubling at fixed radius, $\\sqrt{2}$ radius for a doubling at fixed height.',
            ],
            answer: 'both 24π ≈ 75.3982237 (r ∝ 1/√h); fixed r: height × 2; fixed h: radius × √2.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'An inverted cone ($r = 6$, $h = 12$) stands on its apex with water poured in to depth 6. Find the water radius, the water volume, the fraction of the cone the water occupies, and the volume of the empty frustum above it — each number verified by a second machine where one exists.',
            solution: [
              'Similar triangles: the water surface at depth 6 is a circle parallel to the rim, so $r_w / 6 = 6/12$ and $r_w = 3$.',
              'Water volume: $V = \\tfrac{1}{3} \\pi r_w^2 \\cdot 6 = \\tfrac{1}{3} \\pi \\cdot 9 \\cdot 6 = 18\\pi \\approx 56.5486678$.',
              'Fraction of the cone: the water cone is the whole cone at linear scale $6/12 = 1/2$, so the volume fraction is $(1/2)^3 = 1/8$ — cross-check: $18\\pi / 144\\pi = 1/8$ ✓, where the whole cone is $\\tfrac{1}{3} \\pi \\cdot 36 \\cdot 12 = 144\\pi \\approx 452.3893421$.',
              'Empty part: $144\\pi - 18\\pi = 126\\pi \\approx 395.8406744$.',
              'Second machine on the empty part: it is a frustum ($R = 6$, $r = 3$, $h = 6$), so $V = \\pi \\cdot 6/3 \\cdot (36 + 9 + 18) = 2\\pi \\cdot 63 = 126\\pi$ ✓ — the two machines agree to the digit.',
              'Hence water radius 3, water $18\\pi \\approx 56.5486678$, fraction $1/8$, empty frustum $126\\pi \\approx 395.8406744$ — every claim double-checked.',
            ],
            answer: 'r_w = 3; V_water = 18π ≈ 56.5486678; fraction (1/2)³ = 1/8; empty frustum 126π ≈ 395.8406744.',
            figures: [
              {
                caption: 'Solved on the figure: the inverted cone ($r = 6$, $h = 12$) with water to depth 6 — the similar triangles $r_w/6 = 6/12$ force $r_w = 3$, the water cone holds $\\tfrac{1}{3}\\pi \\cdot 9 \\cdot 6 = 18\\pi \\approx 56.5486678$, one eighth of $144\\pi$, and the empty frustum holds $126\\pi \\approx 395.8406744$, verified by the direct frustum machine.',
                svg: geo103Sol4('The solved water fill: an inverted cone standing on its apex with base radius 6 and height 12, teal water filled to depth 6 with water surface radius 3 marked, similar triangles labelled, and a certificate column showing the water volume 18 pi about 56.5486678, the one-eighth fraction, and the empty frustum 126 pi about 395.8406744.'),
              },
            ],
          },
          {
            q: 'The conical tent of Illustration 1 ($r = 6$ m, $h = 8$ m) is quoted by a vendor: canvas for the curved side, floor left to the ground, air at 18 m³ per person. Price all three claims honestly, including the largest whole number of persons the tent honestly holds.',
            solution: [
              'Slant first: $l = \\sqrt{6^2 + 8^2} = 10$ — the 6-8-10 elevation triangle, proved by Pythagoras.',
              'Canvas (curved side only): $\\text{CSA} = \\pi r l = \\pi \\cdot 6 \\cdot 10 = 60\\pi \\approx 188.4955592$ m².',
              'Floor: $\\pi r^2 = 36\\pi \\approx 113.0973355$ m² of earth — NOT canvas; the vendor who bills it is billing the ground.',
              'Air: $V = \\tfrac{1}{3} \\pi r^2 h = \\tfrac{1}{3} \\pi \\cdot 36 \\cdot 8 = 96\\pi \\approx 301.5928947$ m³.',
              'Persons: $96\\pi / 18 \\approx 16.7551608$ — the honest floor is 16 whole persons.',
              'The floor\u2019s proof by contradiction: 16 persons demand $16 \\cdot 18 = 288 \\le 301.5928947$ ✓, but 17 demand $17 \\cdot 18 = 306 > 301.5928947$ — the seventeenth person suffocates by 4.4071053 m³; rounding UP sells a tent that does not exist.',
              'Hence canvas $60\\pi \\approx 188.4955592$ m², unbought floor $36\\pi$, capacity 16 persons — every claim carrying its unit and its honesty.',
            ],
            answer: 'canvas 60π ≈ 188.4955592 m²; floor 36π (not canvas); air 96π ≈ 301.5928947 m³; 16 whole persons (16·18 = 288 fits, 17·18 = 306 does not).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'The drinking glass of Illustration 2: rim radius $R = 2$ cm, base radius $r = 1$ cm, height $h = 14$ cm. Price its capacity by the direct frustum machine AND by completion, present the two-route agreement as a witness table, and state the capacity in millilitres with the unit chain made explicit.',
            solution: [
              'Direct machine: $V = \\pi h/3 \\cdot (R^2 + r^2 + R r) = \\pi \\cdot 14/3 \\cdot (4 + 1 + 2) = \\pi \\cdot 14/3 \\cdot 7 = 98\\pi/3 \\approx 102.6253600$ cm³.',
              'Completion height: $H = h R/(R - r) = 14 \\cdot 2/1 = 28$ cm.',
              'Big cone: $\\tfrac{1}{3} \\pi \\cdot 4 \\cdot 28 = 112\\pi/3 \\approx 117.2861257$ cm³.',
              'Small cone removed (radius 1, height 14): $\\tfrac{1}{3} \\pi \\cdot 1 \\cdot 14 = 14\\pi/3 \\approx 14.6607657$ cm³.',
              'Subtract: $112\\pi/3 - 14\\pi/3 = 98\\pi/3 \\approx 102.6253600$ ✓ — the two routes land on the same digit.',
              'Witness table of the glass: direct $98\\pi/3$; completion $112\\pi/3 - 14\\pi/3 = 98\\pi/3$; agreement exact because the algebra forces it, not because the arithmetic was lucky.',
              'Unit chain: 1 cm³ of water reads as 1 ml, so the capacity is $98\\pi/3 \\approx 102.6253600$ ml — just over the classic 100 ml shot.',
              'Hence $V = 98\\pi/3 \\approx 102.6253600$ ml, certified two ways.',
            ],
            answer: 'direct 98π/3 ≈ 102.6253600 cm³; completion 112π/3 − 14π/3 = 98π/3 ✓; capacity ≈ 102.6253600 ml.',
          },
          {
            q: 'The reservoir witness ($R = 4$, $r = 2$, $h = 6$) must be reported to the water authority: wall length, wetted curved surface, capacity, sheet metal for a CLOSED lid and for an OPEN top. Price all five, with the slant earned and the closed-versus-open swing stated as an exact multiple of $\\pi$.',
            solution: [
              'Wall\u2019s right triangle: legs $h = 6$ and $R - r = 2$, so $l = \\sqrt{36 + 4} = \\sqrt{40} = 2\\sqrt{10} \\approx 6.3245553$ m.',
              'Wetted curved surface: $\\text{CSA} = \\pi (R + r) l = \\pi \\cdot 6 \\cdot 2\\sqrt{10} = 12\\sqrt{10}\\,\\pi \\approx 119.2150592$ m².',
              'Capacity: $V = \\pi h/3 \\cdot (R^2 + r^2 + R r) = \\pi \\cdot 6/3 \\cdot (16 + 4 + 8) = 2\\pi \\cdot 28 = 56\\pi \\approx 175.9291886$ m³ — the completion route ($H = 12$, $64\\pi - 8\\pi$) certifies the same digit.',
              'CLOSED lid: $\\text{TSA} = \\text{CSA} + \\pi R^2 + \\pi r^2 = 12\\sqrt{10}\\,\\pi + 16\\pi + 4\\pi = \\pi (20 + 12\\sqrt{10}) \\approx 182.0469123$ m².',
              'OPEN top: $\\text{TSA} = \\text{CSA} + \\pi R^2 = \\pi (16 + 12\\sqrt{10}) \\approx 169.4805416$ m².',
              'The swing: closed minus open $= \\pi r^2 = 4\\pi \\approx 12.5663706$ m² — the top disc alone; reading comprehension (is the reservoir lidded?) is worth exactly $4\\pi$ of sheet metal.',
              'Hence $l = 2\\sqrt{10} \\approx 6.3245553$ m, CSA $12\\sqrt{10}\\,\\pi \\approx 119.2150592$ m², capacity $56\\pi \\approx 175.9291886$ m³, closed $\\approx 182.0469123$ m², open $\\approx 169.4805416$ m², swing $4\\pi \\approx 12.5663706$ m².',
            ],
            answer: 'l = 2√10 ≈ 6.3245553 m; CSA 12√10 π ≈ 119.2150592 m²; V = 56π ≈ 175.9291886 m³; closed π(20+12√10) ≈ 182.0469123 m²; open π(16+12√10) ≈ 169.4805416 m²; swing 4π ≈ 12.5663706 m².',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. formula cards + terms + closing                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The one-third law (pyramid and cone)',
      latex: 'V = \\tfrac{1}{3} \\, B \\, h',
      note: 'witnesses: edge-6 cube dissection $216 \\to 72 + 72 + 72$; edge 9: $729 \\to 243$ each; edge 12: $1728 \\to 576$ each; the general case flagged honestly to Integral Calculus — the special case is proved, never faked',
    },
    {
      kind: 'formula',
      name: 'The square-pyramid census machine',
      latex: 'V = \\tfrac{1}{3} a^2 h, \\quad s = \\sqrt{h^2 + (a/2)^2}, \\quad \\text{LSA} = \\tfrac{1}{2} P s',
      note: 'census witness $a = 10$, $h = 12$: V = 400, $s = 13$ (5-12-13), LSA = 260, TSA = 360; the edge slant $e = \\sqrt{194} \\approx 13.9283883$ prices edges, never faces (trap LSA 278.5677655)',
    },
    {
      kind: 'formula',
      name: 'The right circular cone',
      latex: 'l^2 = h^2 + r^2, \\quad V = \\tfrac{1}{3} \\pi r^2 h, \\quad \\text{CSA} = \\pi r l, \\quad \\text{TSA} = \\pi r (r + l)',
      note: '6-8-10 witness: $l = 10$, V = $96\\pi \\approx 301.5928947$, CSA = $60\\pi \\approx 188.4955592$, TSA = $96\\pi$ — the V = TSA equality is a coincidence of the family, verified and named',
    },
    {
      kind: 'formula',
      name: 'The unroll certificate (cone CSA)',
      latex: '\\text{arc} = 2\\pi r, \\quad \\theta = \\tfrac{r}{l} \\cdot 360^{\\circ}, \\quad \\text{sector area} = \\pi l^2 \\cdot \\tfrac{\\theta}{360^{\\circ}} = \\pi r l',
      note: 'witness: $r = 6$, $l = 10$ — arc $12\\pi \\approx 37.6991118$, angle $216^{\\circ}$, sector area $60\\pi \\approx 188.4955592$ = CSA, closing both ways',
    },
    {
      kind: 'formula',
      name: 'The frustum (direct machine and completion)',
      latex: 'V = \\tfrac{\\pi h}{3} (R^2 + r^2 + R r), \\quad l = \\sqrt{h^2 + (R - r)^2}, \\quad \\text{CSA} = \\pi (R + r) \\, l',
      note: 'witness $R = 4$, $r = 2$, $h = 6$: $l = 2\\sqrt{10} \\approx 6.3245553$, CSA $12\\sqrt{10}\\,\\pi \\approx 119.2150592$, V = $56\\pi \\approx 175.9291886$; completion: $H = hR/(R - r) = 12$, $64\\pi - 8\\pi$ agrees; TSA closed $\\pi (20 + 12\\sqrt{10}) \\approx 182.0469123$, open $\\pi (16 + 12\\sqrt{10}) \\approx 169.4805416$',
    },
    {
      kind: 'formula',
      name: 'The cone ratio laws (and the slice machine)',
      latex: 'r \\text{ fixed}: V \\propto h; \\quad h \\text{ fixed}: V \\propto r^2; \\quad V \\text{ fixed}: r \\propto 1/\\sqrt{h}; \\quad \\text{fill at depth } d: \\; r_w = \\tfrac{d}{h} r, \\; V_w = \\left(\\tfrac{d}{h}\\right)^3 V',
      note: 'witnesses: $r = 6, h = 2$ and $r = 3, h = 8$ both $24\\pi \\approx 75.3982237$; water at depth 4 of the $r = 6$, $h = 12$ cone: $16\\pi/3 \\approx 16.7551608$, exactly $1/27$ of $144\\pi$',
    },
    {
      kind: 'terms',
      items: [
        { term: 'pyramid', def: 'The prism\u2019s pointed sibling: a base polygon with triangular faces rising to one apex. Its volume is $\\tfrac{1}{3} B h$ — the one-third law — proved exactly for the cube\u2019s three-pyramid dissection (edge 6: 72 each; edge 9: 243 each; edge 12: 576 each) and flagged to calculus in general.' },
        { term: 'apex', def: 'The point where every face of a pointed solid meets: the pyramid\u2019s vertex over the base centre, the cone\u2019s tip on the axis. The completion machine reconstructs a frustum\u2019s apex (at height $H = hR/(R - r)$ above the base) and the dissection\u2019s three pyramids share one at a cube corner.' },
        { term: 'slant height', def: 'A length measured ALONG a sloped face, never vertically. Two distinct slants wear one word: the face slant $s$ (apex to side midpoint, $s = \\sqrt{h^2 + (a/2)^2}$) prices lateral area; the edge slant $e$ (apex to corner, $e = \\sqrt{h^2 + (a\\sqrt{2}/2)^2} = \\sqrt{194} \\approx 13.9283883$ in the census) prices edges only. The cone\u2019s slant $l = \\sqrt{h^2 + r^2}$ unrolls into the sector\u2019s radius.' },
        { term: 'unrolled sector', def: 'The cone\u2019s curved side flattened: a sector of radius $l$ whose arc wraps the base ($2\\pi r$), whose angle is $\\theta = (r/l) \\cdot 360^{\\circ}$ (216° in the census), and whose area $\\pi l^2 (\\theta/360^{\\circ})$ equals $\\pi r l$ — the certificate that derives CSA instead of asserting it.' },
        { term: 'frustum', def: 'What remains when a plane parallel to the base slices off a cone\u2019s or pyramid\u2019s top: two parallel faces, similar shapes, a trapezoid profile. Volume $\\tfrac{\\pi h}{3}(R^2 + r^2 + Rr)$; the cross term $Rr$ is its signature — the mean-radius shortcut $54\\pi$ misses the reservoir\u2019s true $56\\pi$.' },
        { term: 'similar-triangle completion', def: 'The frustum\u2019s second route: extend the walls to rebuild the removed cone. The similarity ratio $r/R$ splits everything in half for the 4/2/6 reservoir ($H = 12$, slants $4\\sqrt{10}$ and $2\\sqrt{10}$, volumes $64\\pi$ and $8\\pi$), and the subtraction certifies the direct formula by the difference of cubes $(64 - 8)/2 = 16 + 8 + 4$.' },
        { term: 'three-pyramids dissection', def: 'The special-case proof of the one-third law: a cube splits along its main diagonal spine into three congruent square-base pyramids, so each carries exactly $b^3/3$ ($216 \\to 72$, $729 \\to 243$, $1728 \\to 576$). What it proves is the special case; the general pyramid\u2019s one-third law belongs to Integral Calculus, and this lesson flags the debt honestly.' },
        { term: 'one-third law', def: 'Pyramid and cone hold exactly one third of the circumscribing prism and cylinder on the same base and height: $\\tfrac{1}{3} B h$ and $\\tfrac{1}{3} \\pi r^2 h$. Dissection proves it for the cube\u2019s pyramids; the cylinder comparison (tent air $96\\pi$ against $288\\pi$) makes it a ratio; Cavalieri and the slice machine carry it to the whole family.' },
        { term: 'glue law', def: 'The edge-matching clause of every unroll: when a curved side is flattened, its boundary arc must re-wrap the rim exactly — the cone\u2019s sector arc equals the base circumference ($12\\pi = 12\\pi$). It is what turns the sector\u2019s arbitrary angle into the pinned $\\theta = (r/l) \\cdot 360^{\\circ}$ and makes the certificate close both ways.' },
        { term: 'witness', def: 'A worked example whose every digit is recomputed by two independent machines, so agreement certifies the method rather than the arithmetic: the tent\u2019s V = TSA ($96\\pi$ both), the reservoir\u2019s $56\\pi$ by completion and direct formula, the water\u2019s $126\\pi$ frustum priced by subtraction and direct machine, the ratio pair\u2019s $24\\pi$ twice.' },
        { term: 'aptitude register', def: 'The exam-translation table of Section 6: a story names a solid (tent = cone, bucket = frustum, heap = cone), a machine (canvas = CSA, capacity = V, sheet metal = TSA with the open-top check), and a unit chain (cubic metres to litres at 1000 : 1, cubic centimetres to millilitres at 1 : 1) — name all three before any arithmetic.' },
        { term: 'slice machine', def: 'Lesson 10.1\u2019s linear radius law returning for partial fills: a horizontal cut of an inverted cone at depth $d$ has radius $r_w = (d/h) \\, r$, and the water cone holds $((d/h))^3$ of the volume — depth 4 of the $r = 6$, $h = 12$ cone: radius 2, $16\\pi/3 \\approx 16.7551608$, one twenty-seventh of the cone; depth 6: radius 3, $18\\pi$, one eighth.' },
      ],
    },
    {
      kind: 'para',
      text: 'The pointed family\u2019s ledger, balanced one last time. Proved here, from planar geometry only: the cone\u2019s elevation Pythagoras $l^2 = h^2 + r^2$, the unroll certificate CSA = πrl (arc = circumference, angle 216°, sector area 60π closing both ways), the ratio laws from the skeleton r² h with the 24π pair standing on the table, and the three-pyramids dissection 216 = 72 + 72 + 72 — the one-third law in the special case, with the general case flagged to calculus and never faked. Derived, not asserted: the frustum\u2019s direct formula, earned from the completion algebra by the difference of cubes, and certified at 56π by two routes on the reservoir. Priced and worn: the tent\u2019s canvas 60π ≈ 188.4955592 m² with its honest 16-person floor, the glass\u2019s 98π/3 ≈ 102.6253600 ml, the water\u2019s 16π/3 ≈ 16.7551608 at one twenty-seventh of its cone. What carries forward is the family\u2019s remaining member: the sphere, the round family\u2019s crown — no apex, no edges, every slice a circle, every cross-section a disc or a point, the only solid whose shadow is a great circle from every direction. Lesson 10.4 gives it the census it deserves: the slice law ρ² = R² − d², the volume ⁴⁄₃πR³ that the cone\u2019s one-third arithmetic only hints at, and the hemisphere balances that finish the solid round of the chapter\u2019s portrait.',
    },
  ],
}
