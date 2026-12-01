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
  parts.push(geo103Txt(280, 458, 'edge 6', 11, c103.teal))
  parts.push(geo103Txt(320, 440, 'each pyramid: square base 36, height 6 — V = (1/3) · 36 · 6 = 72', 12, c103.teal))
  parts.push(geo103Txt(320, 470, 'the cube is tiled EXACTLY: three congruent pyramids, one third each — the special case, proved', 11.5, c103.ink))
  return geo103Svg(640, 484, aria, parts)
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
  parts.push(geo103Txt(348, 88, 'R = 2 (the rim)', 11, c103.amber, 'start'))
  parts.push(geo103Txt(300, 330, 'r = 1 (the base)', 11, c103.amber, 'start'))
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
  parts.push(geo103Txt(320, 368, 'a tall slim glass: 98π/3 ≈ 102.6253600 ml — just over the classic 100 ml shot, priced by one formula and certified by another', 11.5, c103.teal))
  return geo103Svg(640, 386, aria, parts)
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
      text: 'How the exam dresses this one: it gives you the cone and a depth (or a radius of the water surface — the same triangle run backwards), and it asks for the water volume, the empty volume, or the depth at which the cone is half full. Half full by volume is the sneaky variant: it wants (1/2)^(1/3) of the height, an irrational fraction no integer depth will give — which is exactly why honest exams ask for the depth 4 of our witness instead. When you see a partial fill, draw the mini cone inside the big one, mark the shared angle, and run similar triangles once: everything else is the machines of Sections 4 and 5.',
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
