import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — mid rose family,    */
/* hue-shifted to the sphere-and-combinations chapter)                 */
/* ------------------------------------------------------------------ */
const c104 = {
  ink: '#4c1d95', // primary text — deep violet ink
  mid: '#be123c', // mid rose — axes, shapes, structure
  teal: '#0f766e', // captions, secondary structure, water lines
  amber: '#b45309', // sums, motion arrows, connectors
  orange: '#c2410c', // ticks, highlights, key values
  red: '#b91c1c', // centres, hidden-face deaths, the impossible ✗
  green: '#15803d', // verdicts, EXACT flags, the honest yes
  panel: '#ffe4e6', // rose tinted fill
  panel2: '#fef9c3', // amber tinted fill
  sep: '#fecdd3', // light separators (bar fills, water)
  faint: '#fb7185', // faint arcs, grids
  white: '#ffffff',
  paper: '#fff1f2',
} // mid rose — axes, shapes, structure
const f104 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo104 SVG helpers (plain text only — no $, minus is U+2212;        */
/* every figure ships role="img" + <title> + <desc>)                   */
/* ------------------------------------------------------------------ */
const geo104Txt = (
  x: number, y: number, s: string,
  size = 13, color = c104.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f104}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo104Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c104.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo104Dot = (x: number, y: number, color = c104.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo104Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** ellipse (the 3-D disc: equators, flat faces, tank rims) */
const geo104Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill: string, fillOp: number, stroke: string, w = 2.4, dash = '',
): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo104Circ = (cx: number, cy: number, r: number, color = c104.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo104Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo104Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const geo104RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c104.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** the death mark ×: two short crossing strokes (a hidden face dies here) */
const geo104Cross = (x: number, y: number, s = 7, color = c104.red, w = 2.6): string =>
  geo104Line(x - s, y - s, x + s, y + s, color, w) + geo104Line(x - s, y + s, x + s, y - s, color, w)

const geo104Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — the semicircle-to-sphere sweep (r = 5)             */
/* ------------------------------------------------------------------ */
const geo104B1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE SEMICIRCLE SWEEPS INTO THE SPHERE', 13, c104.ink, 'middle', '700'))
  // left panel: the semicircle of radius 5 about its diameter (u = 26, r_px = 130)
  const cxL = 185, cyL = 240, rL = 130
  parts.push(`<path d="M ${(cxL - rL).toFixed(1)} ${cyL} A ${rL} ${rL} 0 0 1 ${(cxL + rL).toFixed(1)} ${cyL} Z" fill="${c104.panel}" fill-opacity="0.4" stroke="none"/>`)
  parts.push(`<path d="M ${(cxL - rL).toFixed(1)} ${cyL} A ${rL} ${rL} 0 0 1 ${(cxL + rL).toFixed(1)} ${cyL}" fill="none" stroke="${c104.mid}" stroke-width="2.8" stroke-linecap="round"/>`)
  parts.push(geo104Line(cxL - rL - 18, cyL, cxL + rL + 18, cyL, c104.teal, 2.2, '7 5'))
  // rotation hint: dashed ellipse with two arrowheads (computed tangents)
  parts.push(geo104Ell(cxL, cyL, rL + 20, 24, 'none', 0, c104.faint, 1.8, '5 6'))
  const hA = 208 * Math.PI / 180, hB = 332 * Math.PI / 180
  const hxA = cxL + (rL + 20) * Math.cos(hA), hyA = cyL + 24 * Math.sin(hA)
  const hxB = cxL + (rL + 20) * Math.cos(hB), hyB = cyL + 24 * Math.sin(hB)
  const dA = Math.atan2(24 * Math.cos(hA), -(rL + 20) * Math.sin(hA)) * 180 / Math.PI
  const dB = Math.atan2(24 * Math.cos(hB), -(rL + 20) * Math.sin(hB)) * 180 / Math.PI
  parts.push(geo104Head(hxA, hyA, dA, c104.amber, 8), geo104Head(hxB, hyB, dB, c104.amber, 8))
  // radius mark r = 5 to the arc at screen angle −58°
  const rx = cxL + rL * Math.cos((-58 * Math.PI) / 180), ry = cyL + rL * Math.sin((-58 * Math.PI) / 180)
  parts.push(geo104Line(cxL, cyL, rx, ry, c104.ink, 2))
  parts.push(geo104Dot(cxL, cyL, c104.red, 4))
  parts.push(geo104Txt(238, 178, 'r = 5', 12, c104.ink))
  parts.push(geo104Txt(cxL, 274, 'the diameter is the rotation axis', 11.5, c104.teal))
  parts.push(geo104Txt(cxL, 320, 'one half-turn paints every circle of latitude', 11.5, c104.amber))
  parts.push(geo104Txt(cxL, 344, 'LEFT: the generator · RIGHT: the swept solid', 11.5, c104.teal))
  // right panel: the sphere, equator dashed, r = 5 marked
  const cxR = 475, cyR = 240
  parts.push(geo104Circ(cxR, cyR, rL, c104.mid, 2.8))
  parts.push(geo104Ell(cxR, cyR, rL, 34, 'none', 0, c104.teal, 2, '6 5'))
  parts.push(geo104Line(cxR, cyR, cxR - 92, cyR - 92, c104.ink, 2))
  parts.push(geo104Dot(cxR, cyR, c104.red, 4))
  parts.push(geo104Txt(400, 168, 'r = 5', 12, c104.ink))
  parts.push(geo104Txt(cxR, 296, 'the equator: the great circle of 10.1', 11.5, c104.teal))
  parts.push(geo104Txt(cxR, 320, 'no edges · no vertices · no flat face', 11.5, c104.amber))
  parts.push(geo104Txt(320, 404, '10.1 swept the r = 5 semicircle into V = 500π/3 ≈ 523.5987756; this lesson prices the skin', 12, c104.teal))
  return geo104Svg(640, 424, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — the band idea and the four-great-discs identity    */
/* ------------------------------------------------------------------ */
const geo104B2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE BAND IDEA — THE SKIN PRICES BY HEIGHT ALONE', 13, c104.ink, 'middle', '700'))
  const cx = 300, cy = 222, R = 120 // R = 5 at u = 24
  // the projected band: horizontal strip y = 150..198 ∩ the disc (computed)
  const y1 = 198, y2 = 150
  const rx1 = Math.sqrt(R * R - (cy - y1) ** 2), rx2 = Math.sqrt(R * R - (cy - y2) ** 2)
  parts.push(`<path d="M ${(cx - rx2).toFixed(1)} ${y2} L ${(cx + rx2).toFixed(1)} ${y2} A ${R} ${R} 0 0 1 ${(cx + rx1).toFixed(1)} ${y1} L ${(cx - rx1).toFixed(1)} ${y1} A ${R} ${R} 0 0 1 ${(cx - rx2).toFixed(1)} ${y2} Z" fill="${c104.panel}" fill-opacity="0.6" stroke="none"/>`)
  parts.push(geo104Circ(cx, cy, R, c104.mid, 2.8))
  // latitude ellipses (dashed) + equator (solid)
  parts.push(geo104Ell(cx, y2, rx2, rx2 * 0.25, 'none', 0, c104.teal, 2, '6 5'))
  parts.push(geo104Ell(cx, y1, rx1, rx1 * 0.25, 'none', 0, c104.teal, 2, '6 5'))
  parts.push(geo104Ell(cx, cy, R, 30, 'none', 0, c104.amber, 2.2))
  // band height arrow
  parts.push(geo104Line(cx, y2, cx, y1, c104.orange, 2.2))
  parts.push(geo104Head(cx, y1, 90, c104.orange, 7), geo104Head(cx, y2, -90, c104.orange, 7))
  parts.push(geo104Txt(cx + 12, 178, 'h = 2', 12, c104.orange, 'start'))
  // radius mark to lower right
  const rr = (20 * Math.PI) / 180
  parts.push(geo104Line(cx, cy, cx + R * Math.cos(rr), cy + R * Math.sin(rr), c104.ink, 2))
  parts.push(geo104Dot(cx, cy, c104.red, 4))
  parts.push(geo104Txt(cx + 108, cy + 52, 'R = 5', 12, c104.ink, 'start'))
  parts.push(geo104Txt(300, 292, 'the great circle: disc area πR² = 25π ≈ 78.5398163', 11.5, c104.amber))
  parts.push(geo104Txt(300, 316, 'the band of height h = 2: curved area 2πRh = 20π ≈ 62.8318531', 11.5, c104.teal))
  parts.push(geo104Txt(320, 372, 'whole skin = band of height 10: 2π·5·10 = 100π ≈ 314.1592654 = 4 × 25π — four great discs', 12, c104.ink))
  parts.push(geo104Txt(320, 394, 'the band law 2πRh is STATED here and verified at its endpoints; its proof is one line of Integral Calculus', 11.5, c104.teal))
  return geo104Svg(640, 412, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the hemisphere face census (r = 6)                 */
/* ------------------------------------------------------------------ */
const geo104Hemi = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE HEMISPHERE FACE CENSUS — DOME PLUS DISC', 13, c104.ink, 'middle', '700'))
  const cx = 320, cy = 242, r = 96, ry = 22 // r = 6 at u = 16
  parts.push(`<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} A ${r} ${ry} 0 0 1 ${cx - r} ${cy} Z" fill="${c104.panel}" fill-opacity="0.45" stroke="none"/>`)
  parts.push(`<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${c104.mid}" stroke-width="2.8" stroke-linecap="round"/>`)
  parts.push(geo104Ell(cx, cy, r, ry, c104.sep, 0.9, c104.mid, 2.4))
  parts.push(geo104Line(cx, cy, cx + r, cy, c104.ink, 2))
  parts.push(geo104Dot(cx, cy, c104.red, 4))
  parts.push(geo104Txt(cx + r + 8, cy + 4, 'r = 6', 12, c104.ink, 'start'))
  parts.push(geo104Txt(320, 128, 'the dome: half the skin = 2πr² = 72π ≈ 226.1946711', 12.5, c104.mid))
  parts.push(geo104Txt(320, 306, 'the flat disc face: πr² = 36π ≈ 113.0973355', 12.5, c104.teal))
  parts.push(geo104Txt(320, 340, 'closed hemisphere: TSA = 2πr² + πr² = 3πr² = 108π ≈ 339.2920066', 13, c104.ink, 'middle', '700'))
  parts.push(geo104Txt(320, 368, 'V = (2/3)πr³ = 144π ≈ 452.3893421 — exactly half the sphere’s flesh', 12, c104.teal))
  return geo104Svg(640, 388, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the Archimedes certificate at R = 3                */
/* ------------------------------------------------------------------ */
const geo104Arch = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE ARCHIMEDES CERTIFICATE — SPHERE IN ITS CIRCUMSCRIBING CYLINDER (R = 3)', 12.5, c104.ink, 'middle', '700'))
  const cx = 320, top = 150, bot = 306, rx = 78, ry = 18 // R = 3 at u = 26; height 6u = 156
  parts.push(`<path d="M ${cx - rx} ${top} L ${cx + rx} ${top} L ${cx + rx} ${bot} A ${rx} ${ry} 0 0 1 ${cx - rx} ${bot} Z" fill="${c104.panel}" fill-opacity="0.35" stroke="none"/>`)
  parts.push(geo104Line(cx - rx, top, cx - rx, bot, c104.mid, 2.6), geo104Line(cx + rx, top, cx + rx, bot, c104.mid, 2.6))
  parts.push(geo104Ell(cx, top, rx, ry, c104.white, 0.55, c104.mid, 2.4))
  parts.push(`<path d="M ${cx - rx} ${bot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bot}" fill="none" stroke="${c104.mid}" stroke-width="2.6"/>`)
  parts.push(geo104Circ(cx, 228, 78, c104.ink, 2.8))
  parts.push(geo104Ell(cx, 228, 78, 17, 'none', 0, c104.teal, 1.8, '6 5'))
  const ra = ((-35) * Math.PI) / 180
  parts.push(geo104Line(cx, 228, cx + 78 * Math.cos(ra), 228 + 78 * Math.sin(ra), c104.ink, 2))
  parts.push(geo104Dot(cx, 228, c104.red, 4))
  parts.push(geo104Txt(388, 180, 'R = 3', 12, c104.ink, 'start'))
  parts.push(geo104Txt(406, 236, 'h = 6 = 2R', 12, c104.teal, 'start'))
  parts.push(geo104Txt(30, 176, 'V sphere = 36π ≈ 113.0973355', 12, c104.ink, 'start'))
  parts.push(geo104Txt(30, 200, 'V cyl = 54π ≈ 169.6460033', 12, c104.ink, 'start'))
  parts.push(geo104Txt(30, 224, '3 × 36π = 2 × 54π — 2 : 3 EXACT', 12, c104.green, 'start', '700'))
  parts.push(geo104Txt(610, 176, 'SA sphere = 36π ≈ 113.0973355', 12, c104.ink, 'end'))
  parts.push(geo104Txt(610, 200, 'TSA cyl = 54π ≈ 169.6460033', 12, c104.ink, 'end'))
  parts.push(geo104Txt(610, 224, '3 × 36π = 2 × 54π — 2 : 3 EXACT', 12, c104.green, 'end', '700'))
  parts.push(geo104Txt(320, 368, 'both the volume AND the total surface area sit at exactly 2 : 3 — checked to the digit by 3 × 36π = 2 × 54π', 12, c104.ink))
  parts.push(geo104Txt(320, 392, 'Archimedes proved the ratio in On the Sphere and Cylinder (c. 225 BCE); the cylinder-and-sphere figure', 12, c104.teal))
  parts.push(geo104Txt(320, 410, 'was carved on his tomb, as Plutarch records — verified history, no folklore needed', 12, c104.teal))
  parts.push(geo104Txt(320, 440, 'the two formulas stay calculus-owned; the 2 : 3 relation is exact algebra standing on them', 11.5, c104.amber))
  return geo104Svg(640, 458, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — the capsule (r = 3, h = 10), hidden faces marked   */
/* ------------------------------------------------------------------ */
const geo104Capsule = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE CAPSULE — CYLINDER r = 3, h = 10 WITH TWO HEMISPHERICAL CAPS', 12.5, c104.ink, 'middle', '700'))
  const xL = 290, xR = 356, yT = 160, yB = 270, r = 33
  parts.push(`<path d="M ${xL} ${yT} L ${xR} ${yT} A ${r} ${r} 0 0 1 ${xR} ${yB} L ${xL} ${yB} A ${r} ${r} 0 0 1 ${xL} ${yT} Z" fill="${c104.panel}" fill-opacity="0.4" stroke="${c104.mid}" stroke-width="2.6" stroke-linejoin="round"/>`)
  // the two flat faces die (dashed red seams + crosses)
  parts.push(geo104Line(xL, yT, xL, yB, c104.red, 2.2, '5 4'), geo104Line(xR, yT, xR, yB, c104.red, 2.2, '5 4'))
  parts.push(geo104Cross(xL, 215, 8), geo104Cross(xR, 215, 8))
  // dimensions
  parts.push(geo104Line(xL, 140, xR, 140, c104.amber, 2))
  parts.push(geo104Head(xL, 140, 180, c104.amber, 7), geo104Head(xR, 140, 0, c104.amber, 7))
  parts.push(geo104Txt((xL + xR) / 2, 132, 'h = 10', 12, c104.amber))
  parts.push(geo104Line(xR, 215, xR + r, 215, c104.ink, 2))
  parts.push(geo104Dot(xR, 215, c104.red, 3.5))
  parts.push(geo104Txt(xR + r + 8, 219, 'r = 3', 12, c104.ink, 'start'))
  parts.push(geo104Txt(320, 315, 'V = 90π + 36π = 126π ≈ 395.8406744 (volume adds — nothing is lost)', 12.5, c104.ink))
  parts.push(geo104Txt(320, 340, 'TSA = 60π + 36π = 96π ≈ 301.5928947 — both flat faces die (×)', 12.5, c104.ink, 'middle', '700'))
  return geo104Svg(640, 358, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the toy: cone on hemisphere, junction flats marked */
/* ------------------------------------------------------------------ */
const geo104Toy = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE TOY — CONE r = 3, h = 5 ON A HEMISPHERE r = 3', 12.5, c104.ink, 'middle', '700'))
  const ax = 320, yT = 100, yJ = 210, r = 66, ry = 14
  parts.push(geo104Poly([[ax, yT], [ax - r, yJ], [ax + r, yJ]], c104.panel, 0.5, c104.mid, 2.6))
  parts.push(`<path d="M ${ax - r} ${yJ} A ${r} ${r} 0 0 0 ${ax + r} ${yJ} A ${r} ${ry} 0 0 1 ${ax - r} ${yJ} Z" fill="${c104.panel2}" fill-opacity="0.55" stroke="none"/>`)
  parts.push(`<path d="M ${ax - r} ${yJ} A ${r} ${r} 0 0 0 ${ax + r} ${yJ}" fill="none" stroke="${c104.mid}" stroke-width="2.8"/>`)
  parts.push(geo104Ell(ax, yJ, r, ry, 'none', 0, c104.red, 2, '6 4'))
  parts.push(geo104Cross(280, yJ, 8), geo104Cross(360, yJ, 8))
  parts.push(geo104Line(ax, yT, ax, yJ, c104.teal, 1.8, '5 4'))
  parts.push(geo104Txt(330, 160, 'h = 5', 12, c104.teal, 'start'))
  parts.push(geo104Line(ax, yJ, ax + r, yJ, c104.ink, 2))
  parts.push(geo104Txt(398, 224, 'r = 3', 12, c104.ink, 'start'))
  const mx = (ax + ax + r) / 2, my = (yT + yJ) / 2
  parts.push(geo104Dot(mx, my, c104.orange, 3.5))
  parts.push(geo104Txt(398, 152, 'l = √34 ≈ 5.8309519', 12, c104.orange, 'start'))
  parts.push(geo104Txt(320, 330, 'V = 15π + 18π = 33π ≈ 103.6725576 (volume adds)', 12.5, c104.ink))
  parts.push(geo104Txt(320, 354, 'TSA = πrl + 2πr² = π(18 + 3√34) ≈ 111.5040947', 12.5, c104.ink, 'middle', '700'))
  parts.push(geo104Txt(320, 378, 'the cone skin and the dome live; the two junction flats die (×)', 12, c104.teal))
  return geo104Svg(640, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — the tent: cylinder + cone roof (r = 3)             */
/* ------------------------------------------------------------------ */
const geo104Tent = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE TENT — CYLINDER r = 3, h = 5 UNDER A CONE r = 3, h = 4 (l = 5)', 12.5, c104.ink, 'middle', '700'))
  const ax = 320, yC = 110, yJ = 178, yB = 263, r = 51, ry = 13
  parts.push(`<path d="M ${ax - r} ${yJ} L ${ax + r} ${yJ} L ${ax + r} ${yB} A ${r} ${ry} 0 0 1 ${ax - r} ${yB} Z" fill="${c104.panel2}" fill-opacity="0.4" stroke="none"/>`)
  parts.push(geo104Line(ax - r, yJ, ax - r, yB, c104.mid, 2.6), geo104Line(ax + r, yJ, ax + r, yB, c104.mid, 2.6))
  parts.push(`<path d="M ${ax - r} ${yB} A ${r} ${ry} 0 0 0 ${ax + r} ${yB}" fill="none" stroke="${c104.mid}" stroke-width="2.6"/>`)
  parts.push(geo104Poly([[ax, yC], [ax - r, yJ], [ax + r, yJ]], c104.panel, 0.5, c104.mid, 2.6))
  parts.push(geo104Ell(ax, yJ, r, ry, 'none', 0, c104.red, 2, '5 4'))
  parts.push(geo104Cross(300, yJ, 7))
  parts.push(geo104Line(ax, yC, ax, yJ, c104.teal, 1.8, '5 4'))
  parts.push(geo104Txt(328, 148, 'h = 4', 12, c104.teal, 'start'))
  parts.push(geo104Dot((ax + ax + r) / 2, (yC + yJ) / 2, c104.orange, 3.5))
  parts.push(geo104Txt(378, 140, 'l = 5 (3-4-5)', 12, c104.orange, 'start'))
  parts.push(geo104Line(249, yJ, 249, yB, c104.amber, 2))
  parts.push(geo104Head(249, yJ, 90, c104.amber, 7), geo104Head(249, yB, -90, c104.amber, 7))
  parts.push(geo104Txt(242, 224, 'h = 5', 12, c104.amber, 'end'))
  parts.push(geo104Line(ax, yB, ax + r, yB, c104.ink, 2))
  parts.push(geo104Txt(380, 267, 'r = 3', 12, c104.ink, 'start'))
  parts.push(geo104Txt(320, 330, 'V = 45π + 12π = 57π ≈ 179.0707813 (volume adds)', 12.5, c104.ink))
  parts.push(geo104Txt(320, 354, 'canvas = 30π + 15π = 45π ≈ 141.3716694 — curved skins only (no floor; top disc dies, ×)', 12.5, c104.ink, 'middle', '700'))
  return geo104Svg(640, 372, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B8 — the joined-cubes hidden-face census (8 × 4 × 4)    */
/* ------------------------------------------------------------------ */
const geo104Cubes = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'THE JOINED-CUBES TRAP — TWO CUBES OF SIDE 4, END TO END', 12.5, c104.ink, 'middle', '700'))
  const x0 = 70, y0 = 170, w = 176, h = 88, dx = 26, dy = -16, seam = x0 + w / 2
  parts.push(geo104Poly([[x0, y0], [x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + dx, y0 + dy]], c104.panel, 0.3, c104.mid, 2.2))
  parts.push(geo104Poly([[x0 + w, y0], [x0 + w + dx, y0 + dy], [x0 + w + dx, y0 + dy + h], [x0 + w, y0 + h]], c104.panel2, 0.3, c104.mid, 2.2))
  parts.push(geo104Poly([[x0, y0], [seam, y0], [seam, y0 + h], [x0, y0 + h]], c104.panel, 0.5, c104.mid, 2.4))
  parts.push(geo104Poly([[seam, y0], [x0 + w, y0], [x0 + w, y0 + h], [seam, y0 + h]], c104.panel2, 0.5, c104.mid, 2.4))
  // the dead seam face (one 4×4 square, but TWO faces die)
  parts.push(geo104Poly([[seam, y0], [seam + dx, y0 + dy], [seam + dx, y0 + dy + h], [seam, y0 + h]], c104.red, 0.12, c104.red, 2.2, '5 4'))
  parts.push(geo104Cross(seam + 13, y0 + 44, 8), geo104Cross(seam + 13, y0 + 62, 8))
  // dimension labels
  parts.push(geo104Txt((x0 + seam) / 2, y0 - 8, '4', 12, c104.ink))
  parts.push(geo104Txt((seam + x0 + w) / 2, y0 - 8, '4', 12, c104.ink))
  parts.push(geo104Txt(x0 + w / 2, y0 + h + 20, '8', 12, c104.ink))
  parts.push(geo104Txt(x0 - 10, y0 + h / 2, '4', 12, c104.ink, 'end'))
  // the census arithmetic
  parts.push(geo104Txt(420, 170, 'naive: 96 + 96 = 192', 12, c104.ink, 'start'))
  parts.push(geo104Txt(420, 192, 'the seam kills TWO faces: 16 + 16', 12, c104.red, 'start'))
  parts.push(geo104Txt(420, 214, 'TSA = 160 = 2(32 + 32 + 16)', 12, c104.green, 'start', '700'))
  parts.push(geo104Txt(420, 236, 'V = 64 + 64 = 128 — volume adds', 12, c104.ink, 'start'))
  parts.push(geo104Txt(320, 298, 'one 4 × 4 square of seam — but TWO faces die, one from each cube', 12, c104.teal))
  return geo104Svg(640, 316, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B9 — melting: sphere r = 4.2 → cylinder r = 6, h 2.744  */
/* ------------------------------------------------------------------ */
const geo104Melt = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'MELTING IS VOLUME CONSERVATION — SPHERE r = 4.2 RECAST AS CYLINDER r = 6, h = 2.744', 12, c104.ink, 'middle', '700'))
  parts.push(geo104Circ(150, 180, 63, c104.mid, 2.8))
  parts.push(geo104Ell(150, 180, 63, 15, 'none', 0, c104.teal, 1.8, '6 5'))
  parts.push(geo104Line(150, 180, 150 + 63 * Math.cos((-40 * Math.PI) / 180), 180 + 63 * Math.sin((-40 * Math.PI) / 180), c104.ink, 2))
  parts.push(geo104Txt(196, 140, 'r = 4.2', 12, c104.ink))
  parts.push(geo104Txt(150, 282, 'sphere r = 4.2', 12.5, c104.ink))
  parts.push(geo104Txt(150, 304, '(4.2)³ = 74.088 → V = 98.784π ≈ 310.3390887', 12, c104.ink))
  parts.push(geo104Line(240, 180, 330, 180, c104.amber, 3))
  parts.push(geo104Head(330, 180, 0, c104.amber, 9))
  parts.push(geo104Txt(285, 164, 'melt + recast', 12, c104.amber, 'middle', '700'))
  parts.push(geo104Txt(285, 200, 'V unchanged', 11.5, c104.amber))
  const rx = 90, ry = 16, top = 160, bot = 201
  parts.push(`<path d="M 350 ${top} L 530 ${top} L 530 ${bot} A ${rx} ${ry} 0 0 1 350 ${bot} Z" fill="${c104.panel2}" fill-opacity="0.45" stroke="none"/>`)
  parts.push(geo104Line(350, top, 350, bot, c104.mid, 2.6), geo104Line(530, top, 530, bot, c104.mid, 2.6))
  parts.push(geo104Ell(440, top, rx, ry, c104.white, 0.5, c104.mid, 2.4))
  parts.push(`<path d="M 350 ${bot} A ${rx} ${ry} 0 0 0 530 ${bot}" fill="none" stroke="${c104.mid}" stroke-width="2.6"/>`)
  parts.push(geo104Txt(440, 282, 'cylinder r = 6, h = 2.744', 12.5, c104.ink))
  parts.push(geo104Txt(440, 304, '36π × 2.744 = 98.784π ✓ (π cancels)', 12, c104.green))
  parts.push(geo104Txt(320, 332, 'h = 98.784π ÷ 36π = 98.784 ÷ 36 = 2.744 EXACT — decimal arithmetic, no rounding anywhere', 12, c104.teal))
  return geo104Svg(640, 348, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B10 — the water-rise tank (sphere r = 3, 20 × 20 base)  */
/* ------------------------------------------------------------------ */
const geo104Tank = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'DISPLACEMENT — THE RISE MEASURES THE SUBMERGED VOLUME', 12.5, c104.ink, 'middle', '700'))
  const xL = 180, xR = 380, yT = 110, yB = 250, yA = 167.2, yBe = 170
  parts.push(`<rect x="${xL}" y="${yA.toFixed(1)}" width="200" height="${(yB - yA).toFixed(1)}" fill="${c104.sep}" fill-opacity="0.6"/>`)
  parts.push(`<rect x="${xL}" y="${yA.toFixed(1)}" width="200" height="${(yBe - yA).toFixed(1)}" fill="${c104.panel2}" fill-opacity="0.95"/>`)
  parts.push(geo104Circ(280, 220, 30, c104.mid, 2.4))
  parts.push(geo104Ell(280, 220, 30, 7, 'none', 0, c104.teal, 1.4, '5 4'))
  parts.push(geo104Line(280, 220, 310, 220, c104.ink, 2))
  parts.push(geo104Txt(322, 224, 'r = 3', 11.5, c104.ink, 'start'))
  parts.push(geo104Line(xL, yBe, xR, yBe, c104.teal, 2, '6 4'))
  parts.push(geo104Line(xL, yT, xL, yB, c104.ink, 2.6), geo104Line(xR, yT, xR, yB, c104.ink, 2.6), geo104Line(xL, yB, xR, yB, c104.ink, 2.6))
  parts.push(geo104Line(xL, yA, xR, yA, c104.amber, 2.4))
  parts.push(geo104Txt(392, 160, 'after', 11.5, c104.amber, 'start'))
  parts.push(geo104Txt(392, 184, 'before', 11.5, c104.teal, 'start'))
  parts.push(geo104Txt(320, 96, 'the sliver is drawn true to scale: 0.2827433 cm at u = 10 → 2.8 px', 11.5, c104.amber))
  parts.push(geo104Txt(280, 292, 'the sphere pushes out V = 36π ≈ 113.0973355 of water', 12.5, c104.ink))
  parts.push(geo104Txt(280, 314, 'base 20 × 20 → area 400 → rise = 36π/400 = 0.09π ≈ 0.2827433 cm', 12.5, c104.ink, 'middle', '700'))
  return geo104Svg(640, 330, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the seam census (exercise 8)                   */
/* ------------------------------------------------------------------ */
const geo104SolSeam = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'EXERCISE 8, ON THE FIGURE — THE SEAM CENSUS', 12.5, c104.ink, 'middle', '700'))
  parts.push(geo104Poly([[140, 80], [260, 80], [260, 200], [140, 200]], c104.panel, 0.5, c104.mid, 2.4))
  parts.push(geo104Poly([[260, 80], [380, 80], [380, 200], [260, 200]], c104.panel2, 0.5, c104.mid, 2.4))
  parts.push(geo104Line(260, 80, 260, 200, c104.red, 3.4))
  parts.push(geo104Cross(260, 140, 9))
  parts.push(geo104Txt(200, 222, '4', 12, c104.ink))
  parts.push(geo104Txt(320, 222, '4', 12, c104.ink))
  parts.push(geo104Txt(394, 144, '4', 12, c104.ink, 'start'))
  parts.push(geo104Txt(430, 92, 'each cube: 6 × 16 = 96', 12, c104.ink, 'start'))
  parts.push(geo104Txt(430, 116, 'naive sum: 192', 12, c104.ink, 'start'))
  parts.push(geo104Txt(430, 140, 'the seam buries 2 faces: −16 −16', 12, c104.red, 'start'))
  parts.push(geo104Txt(430, 164, 'TSA = 160', 12.5, c104.green, 'start', '700'))
  parts.push(geo104Txt(430, 188, 'V = 128 — volume adds', 12, c104.ink, 'start'))
  return geo104Svg(640, 240, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the certificate at R = 5 (exercise 10)         */
/* ------------------------------------------------------------------ */
const geo104SolArch = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'EXERCISE 10, ON THE FIGURE — THE CERTIFICATE AT R = 5', 12.5, c104.ink, 'middle', '700'))
  const cx = 320, top = 130, bot = 260, rx = 65, ry = 15
  parts.push(`<path d="M ${cx - rx} ${top} L ${cx + rx} ${top} L ${cx + rx} ${bot} A ${rx} ${ry} 0 0 1 ${cx - rx} ${bot} Z" fill="${c104.panel}" fill-opacity="0.35" stroke="none"/>`)
  parts.push(geo104Line(cx - rx, top, cx - rx, bot, c104.mid, 2.4), geo104Line(cx + rx, top, cx + rx, bot, c104.mid, 2.4))
  parts.push(geo104Ell(cx, top, rx, ry, c104.white, 0.55, c104.mid, 2.2))
  parts.push(`<path d="M ${cx - rx} ${bot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${bot}" fill="none" stroke="${c104.mid}" stroke-width="2.4"/>`)
  parts.push(geo104Circ(cx, 195, 65, c104.ink, 2.6))
  parts.push(geo104Ell(cx, 195, 65, 14, 'none', 0, c104.teal, 1.6, '6 5'))
  parts.push(geo104Line(cx, 195, cx + 65 * Math.cos((-40 * Math.PI) / 180), 195 + 65 * Math.sin((-40 * Math.PI) / 180), c104.ink, 2))
  parts.push(geo104Txt(378, 150, 'R = 5', 12, c104.ink, 'start'))
  parts.push(geo104Txt(28, 310, 'V sphere = 500π/3 ≈ 523.5987756', 12, c104.ink, 'start'))
  parts.push(geo104Txt(28, 334, 'V cyl = 250π ≈ 785.3981634', 12, c104.ink, 'start'))
  parts.push(geo104Txt(28, 358, '3 × 500π/3 = 2 × 250π — 2 : 3 EXACT', 12, c104.green, 'start', '700'))
  parts.push(geo104Txt(612, 310, 'SA sphere = 100π ≈ 314.1592654', 12, c104.ink, 'end'))
  parts.push(geo104Txt(612, 334, 'TSA cyl = 150π ≈ 471.2388980', 12, c104.ink, 'end'))
  parts.push(geo104Txt(612, 358, '3 × 100π = 2 × 150π — 2 : 3 EXACT', 12, c104.green, 'end', '700'))
  return geo104Svg(640, 386, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — dome down, water up (exercise 11)              */
/* ------------------------------------------------------------------ */
const geo104SolRise = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'EXERCISE 11, ON THE FIGURE — DOME DOWN, WATER UP', 12.5, c104.ink, 'middle', '700'))
  const xL = 200, xR = 400, yT = 110, yB = 250, yA = 138.7, yBe = 150
  parts.push(`<rect x="${xL}" y="${yA.toFixed(1)}" width="200" height="${(yB - yA).toFixed(1)}" fill="${c104.sep}" fill-opacity="0.6"/>`)
  parts.push(`<rect x="${xL}" y="${yA.toFixed(1)}" width="200" height="${(yBe - yA).toFixed(1)}" fill="${c104.panel2}" fill-opacity="0.95"/>`)
  parts.push(`<path d="M 240 190 A 60 60 0 0 0 360 190 A 60 12 0 0 1 240 190 Z" fill="${c104.panel}" fill-opacity="0.7" stroke="none"/>`)
  parts.push(`<path d="M 240 190 A 60 60 0 0 0 360 190" fill="none" stroke="${c104.mid}" stroke-width="2.6"/>`)
  parts.push(geo104Ell(300, 190, 60, 12, 'none', 0, c104.red, 1.8, '5 4'))
  parts.push(geo104Cross(300, 190, 7))
  parts.push(geo104Line(xL, yBe, xR, yBe, c104.teal, 2, '6 4'))
  parts.push(geo104Line(xL, yT, xL, yB, c104.ink, 2.6), geo104Line(xR, yT, xR, yB, c104.ink, 2.6), geo104Line(xL, yB, xR, yB, c104.ink, 2.6))
  parts.push(geo104Line(xL, yA, xR, yA, c104.amber, 2.4))
  parts.push(geo104Txt(412, 142, 'after', 11.5, c104.amber, 'start'))
  parts.push(geo104Txt(412, 156, 'before', 11.5, c104.teal, 'start'))
  parts.push(geo104Txt(300, 126, 'rise = 144π/400 = 0.36π ≈ 1.1309734 cm', 12, c104.amber, 'middle', '700'))
  parts.push(geo104Txt(300, 292, 'the dome-down hemisphere r = 6 pushes out V = 144π ≈ 452.3893421', 12, c104.ink))
  parts.push(geo104Txt(300, 314, 'base area 400 spreads it: 144π/400 = 0.36π ≈ 1.1309734 cm — orientation is irrelevant to displacement', 12, c104.teal))
  return geo104Svg(640, 330, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the toy censused (exercise 7)                  */
/* ------------------------------------------------------------------ */
const geo104SolToy = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo104Txt(320, 24, 'EXERCISE 7, ON THE FIGURE — THE TOY, CENSUSED', 12.5, c104.ink, 'middle', '700'))
  const ax = 320, yT = 95, yJ = 205, r = 66, ry = 14
  parts.push(geo104Poly([[ax, yT], [ax - r, yJ], [ax + r, yJ]], c104.panel, 0.5, c104.mid, 2.6))
  parts.push(`<path d="M ${ax - r} ${yJ} A ${r} ${r} 0 0 0 ${ax + r} ${yJ} A ${r} ${ry} 0 0 1 ${ax - r} ${yJ} Z" fill="${c104.panel2}" fill-opacity="0.55" stroke="none"/>`)
  parts.push(`<path d="M ${ax - r} ${yJ} A ${r} ${r} 0 0 0 ${ax + r} ${yJ}" fill="none" stroke="${c104.mid}" stroke-width="2.8"/>`)
  parts.push(geo104Ell(ax, yJ, r, ry, 'none', 0, c104.red, 2, '6 4'))
  parts.push(geo104Cross(280, yJ, 8), geo104Cross(360, yJ, 8))
  parts.push(geo104Line(ax, yT, ax, yJ, c104.teal, 1.8, '5 4'))
  parts.push(geo104Txt(330, 155, 'h = 5', 12, c104.teal, 'start'))
  parts.push(geo104Dot(353, 150, c104.orange, 3.5))
  parts.push(geo104Txt(398, 147, 'l = √34 ≈ 5.8309519', 12, c104.orange, 'start'))
  parts.push(geo104Txt(398, 217, 'r = 3', 12, c104.ink, 'start'))
  parts.push(geo104Txt(320, 320, 'V = 15π + 18π = 33π ≈ 103.6725576', 12.5, c104.ink))
  parts.push(geo104Txt(320, 344, 'alive: cone skin 3√34π ≈ 54.9554269 + dome 18π ≈ 56.5486678', 12, c104.teal))
  parts.push(geo104Txt(320, 368, 'dead: the two junction flats, 2 × 9π = 18π ≈ 56.5486678 (×)', 12, c104.red))
  parts.push(geo104Txt(320, 392, 'TSA = π(18 + 3√34) ≈ 111.5040947', 12.5, c104.green, 'middle', '700'))
  return geo104Svg(640, 410, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonGeo104: Lesson = {
  id: 'geo-spheres-hemispheres-and-combinations-of-solids',
  number: '10.4',
  title: 'Spheres, Hemispheres and Combinations of Solids',
  concepts: ['sphere', 'hemisphere', 'circumscribing cylinder', 'Archimedes certificate', 'combination of solids', 'volume conservation', 'displacement'],
  objectives: [
    'State and use the sphere\u2019s two formulas — skin $4\\pi r^{2}$ and flesh $\\tfrac{4}{3}\\pi r^{3}$ — and run the r = 14 census with true-π values (SA = 784π ≈ 2463.0086404, V = 10976π/3 ≈ 11494.0403219), naming the 22/7 quick-check and its known error honestly',
    'Halve the sphere into the hemisphere\u2019s three measures — V = ⅔πr³, CSA = 2πr², TSA = 3πr² — and prove the TSA face census 2πr² + πr² by counting faces',
    'Verify the Archimedes certificate: a sphere and its circumscribing cylinder sit in the exact ratio 2 : 3 in BOTH volume and total surface area (witness R = 3: 36π ≈ 113.0973355 vs 54π ≈ 169.6460033 both ways), and state the tomb theorem as verified history',
    'Apply the ratio laws — surface areas scale as the square of the radius ratio, volumes as the cube — and run the inverse ladder: SA 1 : 2 → radii 1 : √2 → volumes 1 : 2√2 ≈ 1 : 2.8284271',
    'Price combinations of solids by the census discipline — volumes add, hidden faces die — on the capsule (126π ≈ 395.8406744; 96π ≈ 301.5928947), the toy (33π ≈ 103.6725576; π(18 + 3√34) ≈ 111.5040947), the tent (57π ≈ 179.0707813; canvas 45π ≈ 141.3716694), and the joined cubes (160, not 192)',
    'Use volume conservation for melting and recasting (sphere r = 4.2 → cylinder r = 6 gives h = 2.744 EXACT) and displacement for water rise (sphere r = 3 fully submerged in a 20 × 20 tank → rise 0.09π ≈ 0.2827433 cm)',
  ],
  prerequisites: ['geo-prisms-and-cylinders', 'geo-pyramids-cones-and-frustums', 'geo-cross-sections-and-solids-of-revolution'],
  sources: ['geo-ch10-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening — the crown of the round family                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The crown of the round family' },
    {
      kind: 'para',
      text: 'Three lessons of this chapter have been a march around the third dimension. Lesson 10.1 built the slice machine and the revolution sweep; 10.2 priced the uniform family — prisms and cylinders, the same cross-section at every height; 10.3 priced the pointed family — pyramids, cones and frustums, tapering to an apex or to a smaller copy of the base. One solid of the round family has been waiting in the wings since 10.1, where a semicircle of radius 5 swept about its diameter and painted a sphere of volume 500π/3 ≈ 523.5987756. This lesson makes that swept solid a full citizen of mensuration: two formulas of its own, a hemisphere cousin with three measures of its own, the most famous certificate in solid geometry, and a set of rules — the census discipline — for pricing solids built by gluing other solids together.',
    },
    {
      kind: 'para',
      text: 'First the object itself. A sphere of radius r is the solid filled by all points within distance r of a fixed centre (the surface — the points at distance exactly r — is what a soap bubble films). It is the most symmetric solid in existence: every plane through the centre slices it in the same great circle, the radius-r disc that starred in 10.1\u2019s slice machine; its shadow, its silhouettes and its cross-sections are all round. The sweep figure shows its birth certificate: the semicircle of radius 5 about its diameter, one half-turn, and every point of the arc has painted its circle of latitude, the equator being the greatest of them. No edges, no vertices, no flat face anywhere — and that is exactly why its two formulas cannot be assembled from base-times-height the way the prism\u2019s and the cylinder\u2019s were. There is no base. So this lesson states the two formulas, verifies their consequences to the last digit, and is honest about what it does not prove.',
    },
    {
      kind: 'figure',
      caption: 'The semicircle of radius 5 sweeps a half-turn about its diameter (left) and paints the sphere (right): each arc point carries its circle of latitude, the equator being the great circle of radius 5. The 10.1 sweep already gave the volume 500π/3 ≈ 523.5987756; this lesson prices the skin and checks the flesh against the circumscribing cylinder.',
      svg: geo104B1('The semicircle of radius 5 about its diameter sweeps a half-turn into the sphere', 'Left panel: a filled semicircle of radius 5 standing on a dashed diameter axis, with a dashed rotation ellipse and two amber arrowheads showing the half-turn, and the radius marked r equals 5. Right panel: the resulting sphere as a circle of the same radius with a dashed equator ellipse, the great circle of 10.1, and a note that the solid has no edges, vertices or flat faces.'),
    },
    {
      kind: 'para',
      text: 'The honest flag comes before any formula, because the discipline of this book is to say what is proved and what is used. The sphere\u2019s two measures — skin $4\\pi r^{2}$ and flesh $\\tfrac{4}{3}\\pi r^{3}$ — are facts of Integral Calculus; no finite slicing-and-adding argument produces them exactly. What geometry CAN do, and what this lesson does, is verify their consequences to the last digit: the Archimedes certificate of Section 4 pins the sphere against its circumscribing cylinder in the exact ratio 2 : 3 in both volume and total surface area; every census decimal below is machine-recomputed; and the combination rules of Sections 6 and 7 are proved face by face. Call it the verify-and-name discipline: use the flagged formula, verify the relation built on it, name the owner of the deep proof.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two facts on trust, every relation on proof',
      text: 'The sphere\u2019s surface area 4πr² and volume (4/3)πr³ are this chapter\u2019s two honest flags: their proofs belong to Integral Calculus, and we use them without pretending otherwise. Everything built ON them here is proved or machine-verified. The hemisphere\u2019s total-surface census (Section 3) is a count of faces. The Archimedes ratio 2 : 3 (Section 4) is exact algebra on top of the two formulas — and it is the check that makes them trustworthy. The ratio laws (Section 5) are consequences of the powers r² and r³. The combination census (Sections 6–7) is a face audit. Conservation (Section 8) is the definition of melting. The flag sits on the seed formulas; the harvest is proved here.',
    },
    {
      kind: 'para',
      text: 'The route. Section 2 states the census and runs the r = 14 witness with true-π decimals, naming the 22/7 quick-check and its error. Section 3 halves the sphere into the hemisphere and counts its faces. Section 4 draws the circumscribing cylinder and verifies the 2 : 3 certificate at witness R = 3. Section 5 extracts the ratio laws and the aptitude register. Sections 6 and 7 build combinations — capsule, toy, tent, joined cubes — under the census discipline. Section 8 runs volume conservation: melting, recasting, displacement, water rise. Section 9 shapes the examination. The close hands the cone\u2019s apex angle to Lesson 10.5.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the sphere census                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The sphere census: the two formulas' },
    {
      kind: 'para',
      text: 'Here are the two formulas, in full dress: the skin of a sphere of radius r measures $4\\pi r^{2}$, and the flesh it encloses measures $\\tfrac{4}{3}\\pi r^{3}$. Both carry r alone — no base, no height, no slant, because a sphere has no base and no height: one number, r, knows everything about it. The area formula carries a sanity check you can run in one line: a sphere’s skin costs exactly FOUR of its great-circle discs, since $4 \\times \\pi r^{2} = 4\\pi r^{2}$ — and that identity is not a fluke of arithmetic but the boundary case of a genuine structure, the band idea sketched below. The volume formula is the circumscribing cylinder’s flesh with a 2/3 haircut — and that 2/3 is not a coincidence either; Section 4 turns it into a certificate.',
    },
    {
      kind: 'para',
      text: 'The band idea, stated honestly. Cut the sphere between two parallel planes a distance h apart: the strip of curved skin between them is called a band, and — this is the beautiful fact — the band’s area depends only on R and h, NOT on where the band sits. A band near the pole prices the same as a band of equal height around the equator. The law reads: curved area of any band of height h on a sphere of radius R is 2πRh. The full sphere is the band of height 2R, so its skin is 2πR·2R = 4πR²; the hemisphere’s dome is the band of height R, skin 2πR² — the two endpoints agree exactly with the flagged formulas, and the band figure verifies them at R = 5 with h = 2. The law appears in Archimedes’ On the Sphere and Cylinder; its modern proof is one line of Integral Calculus, and we flag that line rather than pretend to it. What geometry contributes is the verification: at every height the numbers land where the formulas say.',
    },
    {
      kind: 'figure',
      caption: 'The band idea on the sphere of radius 5: the strip between two parallel planes of height h = 2 has curved area 2πRh = 20π ≈ 62.8318531 wherever it sits; the whole skin is the band of height 10, area 100π ≈ 314.1592654 — exactly four great-circle discs of 25π each; the dome alone is the band of height 5. The law is stated, verified at its endpoints, and its proof flagged to Calculus.',
      svg: geo104B2('The band idea: a sphere of radius 5 with a shaded band of height 2 between two dashed latitude ellipses', 'A circle of radius 5 with two dashed latitude ellipses bounding a shaded horizontal band of height 2, an orange height arrow labelled h equals 2, the solid equator ellipse labelled as the great circle of area 25 pi, a radius line R equals 5, and captions giving the band area 20 pi, the whole skin 100 pi as four great discs, and the note that the band law is stated with its proof flagged to calculus.'),
    },
    {
      kind: 'equation',
      latex: 'SA = 4\\pi r^{2} \\qquad V = \\tfrac{4}{3}\\pi r^{3} \\tag{10.4}',
      note: 'the two flagged facts — skin and flesh of the sphere; both carry r alone, and every consequence in this lesson is verified on top of them',
    },
    {
      kind: 'para',
      text: 'Now the census, at the chapter’s favourite witness r = 14 — chosen because its 22/7 history is famous and its true-π decimals are honest. Skin: $4\\pi \\times 196 = 784\\pi = 2463.0086404$. Flesh: $\\tfrac{4}{3}\\pi \\times 2744 = \\tfrac{10976\\pi}{3} = 11494.0403219$. Both decimals are machine-recomputed true π to seven places — this book prints the engine’s output, not a rounded folk value. The table also lists the two great-circle quantities, because Section 4 will need the disc and the exam needs the circumference.',
    },
    {
      kind: 'table',
      caption: 'The r = 14 census: true-π values (7 d.p.) against the 22/7 quick-check canon, with the error of the canon named in the last column. The engine recomputed every decimal.',
      head: ['quantity at r = 14', 'formula', 'true π (7 d.p.)', 'the 22/7 quick-check'],
      rows: [
        ['skin SA', '4πr² = 784π', '2463.0086404', '2464 — over by 0.9913596'],
        ['flesh V', '(4/3)πr³ = 10976π/3', '11494.0403219', '11498⅔ ≈ 11498.6666667 — over by 4.6263447'],
        ['great circumference', '2πr = 28π', '87.9645943', '88 — over by 0.0354057'],
        ['great-circle disc', 'πr² = 196π', '615.7521601', '616 — over by 0.2478399'],
      ],
    },
    {
      kind: 'para',
      text: 'The 22/7 column deserves its honesty note in full. Aptitude papers love 22/7 because at r = 14 every 7 cancels: the skin becomes $4 \\times \\tfrac{22}{7} \\times 196 = 2464$ and the flesh $\\tfrac{4}{3} \\times \\tfrac{22}{7} \\times 2744 = \\tfrac{34496}{3} = 11498\\tfrac{2}{3}$, both computable in the head. That canon is a QUICK-CHECK, not the truth: 22/7 exceeds π by about 0.0012645, so the quick-check skin reads 0.9913596 units over and the flesh 4.6263447 units over — small in proportion (about 0.04% in both), but real and predictable. The discipline of this book: print true-π values, name the shortcut where it earns its keep, and if an examination key demands the 22/7 figure, write 2464 or 11498⅔ KNOWINGLY — never accidentally, and never calling it exact.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the hemisphere                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The hemisphere: half the solid, three measures' },
    {
      kind: 'para',
      text: 'Cut the sphere through its centre with any great-circle plane and keep one half: the hemisphere. Everything the cut does is honest halving — the flesh becomes half of $\\tfrac{4}{3}\\pi r^{3}$, namely $\\tfrac{2}{3}\\pi r^{3}$; the curved skin (the dome) becomes half of $4\\pi r^{2}$, namely $2\\pi r^{2}$. But the cut also does something addition cannot half: it CREATES a new face. The plane through the centre leaves behind a full flat disc of area πr² — a great-circle disc, the very disc 10.1 used as the slice-machine witness. So a closed hemisphere shows TWO faces to the world, and its total surface area is a census, not a halving.',
    },
    {
      kind: 'derivation',
      title: 'The hemisphere face census: why TSA = 3πr²',
      statement: 'Claim: a closed hemisphere of radius r has total surface area 3πr² — the dome contributes 2πr² and the flat disc πr². Only the two halvings lean on the flagged sphere formulas; the census itself is a count of faces.',
      steps: [
        {
          label: 'Halve the skin',
          formula: '\\text{dome} = \\tfrac{1}{2} \\times 4\\pi r^{2} = 2\\pi r^{2}',
          explanation: 'The great-circle plane cuts the sphere’s skin into two congruent domes; half of 4πr² is 2πr². This is the curved surface area, CSA.',
        },
        {
          label: 'Price the new face',
          formula: '\\text{flat disc} = \\pi r^{2}',
          explanation: 'The cut passes through the centre, so the face it creates is a full great-circle disc of radius r — not a semicircle, not a half-disc: the FLAT FACE of a hemisphere is a whole circle.',
        },
        {
          label: 'Count the faces',
          formula: '\\text{TSA} = 2\\pi r^{2} + \\pi r^{2} = 3\\pi r^{2}',
          explanation: 'A closed hemisphere shows exactly two faces: the dome and the disc. Both are outside surface; neither hides. The census is the proof.',
        },
        {
          label: 'Open hemispheres (bowls and domes)',
          formula: '\\text{open CSA} = 2\\pi r^{2}',
          explanation: 'A bowl (flat face open) or a dome over a round floor shows only the curved skin: 2πr². Exam language — “closed”, “hollow”, “open” — exists precisely to move this census around; read the word, count the faces.',
        },
      ],
      result: 'Closed hemisphere: V = (2/3)πr³, CSA = 2πr², TSA = 3πr². The face count is proved here; the halves inherit the flag on the sphere’s formulas.',
    },
    {
      kind: 'figure',
      caption: 'The hemisphere face census at r = 6: the dome carries half the sphere’s skin, 2πr² = 72π ≈ 226.1946711; the cut’s flat disc face carries πr² = 36π ≈ 113.0973355; the closed solid’s total surface is the count 3πr² = 108π ≈ 339.2920066. The flesh is exactly half the sphere’s: (2/3)πr³ = 144π ≈ 452.3893421.',
      svg: geo104Hemi('The hemisphere face census at r = 6: dome, flat disc and the 3πr² total', 'A hemisphere of radius 6 drawn as a filled dome above a sep-tinted elliptical flat face, with the radius marked on the face, captions giving the dome area 72 pi, the flat disc 36 pi, the closed total 108 pi and the volume 144 pi.'),
    },
    {
      kind: 'para',
      text: 'Run the census at r = 6, the hemisphere’s favourite witness — chosen because its flat disc, 36π ≈ 113.0973355, will reappear as the Archimedes certificate’s sphere volume in the next section, and because 6³ = 216 keeps the flesh arithmetic transparent. Note how the three measures sit in simple π-multiples of each other: flesh 144π, dome 72π, disc 36π, total 108π — the whole census in one family of multiples of 36π.',
    },
    {
      kind: 'table',
      caption: 'The hemisphere census at r = 6: three measures and the face count, all true-π to seven places. The total 108π = 3πr² is the count dome + disc.',
      head: ['quantity at r = 6', 'formula', 'true π (7 d.p.)'],
      rows: [
        ['flesh V', '(2/3)πr³ = 144π', '452.3893421'],
        ['dome CSA', '2πr² = 72π', '226.1946711'],
        ['flat disc face', 'πr² = 36π', '113.0973355'],
        ['closed TSA', '3πr² = 108π', '339.2920066'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The 2πr² trap: half the sphere is not half a sentence',
      text: '“The surface area of a hemisphere is 2πr²” is the half-true sentence that costs more marks than any other in this chapter. 2πr² is the CURVED surface alone — the dome. A closed hemisphere’s total surface is 3πr²: the flat disc πr² is real outside surface, sitting right there in the plane of the cut. The habit that fixes it permanently is the census question: HOW MANY FACES does this solid show? A bowl or an open dome: one face, 2πr². A closed hemisphere: two faces, 3πr². The word “closed” in a question is not decoration — it is the census instruction.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the Archimedes certificate                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Archimedes certificate: sphere and circumscribing cylinder' },
    {
      kind: 'para',
      text: 'Now the certificate. Take the sphere of radius R and wrap it in the TIGHTEST cylinder that swallows it: the cylinder of the same radius R and height exactly the diameter 2R. The sphere touches that circumscribing cylinder along its equator and at the two pole points; every other point of the sphere’s skin hides inside. Archimedes asked what the two solids share, and the answer — proved in his On the Sphere and Cylinder and regarded by him as his greatest discovery — is the most elegant ratio in solid geometry, and the finest verification tool this chapter owns.',
    },
    {
      kind: 'derivation',
      title: 'The certificate, verified: two clauses of 2 : 3',
      statement: 'Claim: for every R, the sphere of radius R and its circumscribing cylinder (radius R, height 2R) satisfy V_sphere : V_cylinder = 2 : 3 AND SA_sphere : TSA_cylinder = 2 : 3. The algebra below is exact; the witness R = 3 turns it into numbers.',
      steps: [
        {
          label: 'The cylinder’s flesh',
          formula: 'V_{cyl} = \\pi R^{2} \\cdot 2R = 2\\pi R^{3}',
          explanation: 'The 10.2 machine — base disc πR² carried over height 2R. Nothing here is flagged: the cylinder was priced in Lesson 10.2.',
        },
        {
          label: 'The sphere’s flesh (flagged formula)',
          formula: 'V_{sph} = \\tfrac{4}{3}\\pi R^{3}',
          explanation: 'The calculus-owned volume of equation (10.4). We use it and name its owner — that is the discipline.',
        },
        {
          label: 'The volume ratio',
          formula: '\\frac{V_{sph}}{V_{cyl}} = \\frac{\\tfrac{4}{3}\\pi R^{3}}{2\\pi R^{3}} = \\frac{2}{3}',
          explanation: 'R³ and π cancel completely, so the ratio is exact for EVERY radius — which is why one witness certifies the whole law.',
        },
        {
          label: 'The wrap’s total surface',
          formula: 'TSA_{cyl} = 2\\pi R(2R) + 2\\pi R^{2} = 4\\pi R^{2} + 2\\pi R^{2} = 6\\pi R^{2}',
          explanation: 'Lateral skin 2πRh with h = 2R gives 4πR²; the two flat caps add 2πR². The 10.2 census again, no flags.',
        },
        {
          label: 'The surface ratio',
          formula: '\\frac{SA_{sph}}{TSA_{cyl}} = \\frac{4\\pi R^{2}}{6\\pi R^{2}} = \\frac{2}{3}',
          explanation: 'R² and π cancel; the SAME 2/3 returns. Two clauses, one ratio, both exact — the certificate is complete.',
        },
      ],
      result: 'V_sphere : V_cylinder = SA_sphere : TSA_cylinder = 2 : 3, exactly, for every R. Witness R = 3: 36π ≈ 113.0973355 against 54π ≈ 169.6460033 in BOTH volume and surface — and 3 × 36π = 2 × 54π checks the ratio to the digit.',
    },
    {
      kind: 'figure',
      caption: 'The certificate at witness R = 3, true to scale: the cylinder of radius 3 and height 6, with the sphere inscribed — touching at equator and poles. Volume: sphere 36π ≈ 113.0973355, cylinder 54π ≈ 169.6460033. Total surface: sphere 36π ≈ 113.0973355, cylinder 54π ≈ 169.6460033. Both clauses sit at exactly 2 : 3, and Archimedes had this figure carved on his tomb.',
      svg: geo104Arch('The Archimedes certificate at R = 3: the sphere inscribed in its circumscribing cylinder, both ratios 2 to 3', 'A cylinder of radius 3 and height 6 drawn true to scale with an inscribed sphere touching at equator and poles, a dashed equator ellipse, the radius R equals 3 and height 2R marked, left column giving the volumes 36 pi and 54 pi with the exact ratio, right column giving the surface areas 36 pi and 54 pi with the exact ratio, and captions citing Archimedes and the tomb figure.'),
    },
    {
      kind: 'para',
      text: 'Run the witness at R = 3 and watch the numbers double up. Volume: sphere $\\tfrac{4}{3}\\pi \\times 27 = 36\\pi \\approx 113.0973355$, cylinder $\\pi \\times 9 \\times 6 = 54\\pi \\approx 169.6460033$. Surface: sphere $4\\pi \\times 9 = 36\\pi \\approx 113.0973355$, cylinder $6\\pi \\times 9 = 54\\pi \\approx 169.6460033$ — the SAME two numbers serve both clauses. That doubling is a coincidence of the witness, not of the law: volume and area factors agree only when $\\tfrac{4}{3}R^{3} = 4R^{2}$, that is, exactly at R = 3. But the coincidence makes the certificate unforgettable — 36π and 54π, twice each, always in the ratio 2 : 3 — and it is precisely the pair to quote when an exam hands you the cylinder’s volume and asks for the sphere’s, or the cylinder’s wrap and asks for the sphere’s skin.',
    },
    {
      kind: 'para',
      text: 'One sentence of verified history, because the certificate deserves it: Archimedes proved this ratio — together with the sphere’s two formulas — in his treatise On the Sphere and Cylinder (around 225 BCE), and a cylinder circumscribing a sphere was carved on his tomb, as Plutarch records. That is all the folklore the story needs, and none of it is invented: the figure on the tomb is attested, and it is the figure drawn above. The modern addition this book makes is the audit: every decimal in the witness is machine-recomputed, and the exercises re-run the certificate at R = 5, where the sphere’s volume $\\tfrac{500\\pi}{3} \\approx 523.5987756$ is the very number Lesson 10.1 swept out of the semicircle — the chapter’s circle closes.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Archimedes certificate (the chapter’s verification tool)',
      text: 'A sphere of radius R and its circumscribing cylinder — same radius R, height 2R, touching at equator and poles — satisfy V_sphere : V_cylinder = 2 : 3 and SA_sphere : TSA_cylinder = 2 : 3, both EXACT for every R. In this lesson the certificate is the standing check on the two flagged formulas: any error in 4πR² or (4/3)πR³ would break the 2 : 3, and the ratio is re-verified at R = 3 in the text and at R = 5 in Exercise 10. In exam language, every “sphere inscribed in a cylinder” question is a 2/3 split: cylinder 54π → sphere 36π; cylinder wrap 54π → sphere skin 36π.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'What the certificate is NOT',
      text: 'The 2 : 3 ratio is not a definition of π, not a replacement for the two formulas, and not “the sphere is two-thirds of everything”. It compares exactly two solids: the sphere and ITS circumscribing cylinder — same radius, height equal to the diameter. Change the cylinder’s height, or swap in a cone, and the ratio dies: a sphere inscribed in a cone is a different and harder story. When you quote 2 : 3, name the solids — radius R, height 2R, touching at equator and poles — or the sentence is loose. And the ratio certifies RELATIONS, not formulas: it stands on the flagged formulas, it does not prove them.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the ratio laws                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The ratio laws: r² for skin, r³ for flesh' },
    {
      kind: 'para',
      text: 'The two formulas are powers of r — r² and r³ — and powers turn ratios into machines. Scale every length of a sphere by the factor k and the skin scales by k² (area is two-dimensional), the flesh by k³ (volume is three-dimensional). In ratio language: for two spheres of radii $r_{1}$ and $r_{2}$, the skins sit in the ratio $r_{1}^{2} : r_{2}^{2}$ and the flesh in the ratio $r_{1}^{3} : r_{2}^{3}$. The π’s cancel on both sides — the ratios never need a value of π at all, which is why they are EXACT statements even while the underlying quantities carry the transcendental guest.',
    },
    {
      kind: 'para',
      text: 'Run the witness radii 2 : 3. Skin: $16\\pi \\approx 50.2654825$ against $36\\pi \\approx 113.0973355$ — the ratio $4 : 9 = 2^{2} : 3^{2}$. Flesh: $\\tfrac{32\\pi}{3} \\approx 33.5103216$ against $36\\pi \\approx 113.0973355$ — the ratio $8 : 27 = 2^{3} : 3^{3}$. Notice how violently the two laws diverge: the larger ball carries 9/4 of the skin but 27/8 of the flesh. Skin grows slowly, flesh grows fast — the geometric fact behind every “bigger pot, cheaper soup” argument in the kitchen, the warehouse and the biology text.',
    },
    {
      kind: 'table',
      caption: 'The ratio census at radii 1, 2, 3: the skin ratios are the squares 1 : 4 : 9, the flesh ratios the cubes 1 : 8 : 27 — every π cancels in the ratio columns, so the laws are exact.',
      head: ['radius', 'skin SA', 'flesh V', 'skin ratio to r = 1', 'flesh ratio to r = 1'],
      rows: [
        ['1', '4π ≈ 12.5663706', '4π/3 ≈ 4.1887902', '1 : 1', '1 : 1'],
        ['2', '16π ≈ 50.2654825', '32π/3 ≈ 33.5103216', '4 : 1', '8 : 1'],
        ['3', '36π ≈ 113.0973355', '36π ≈ 113.0973355', '9 : 1', '27 : 1'],
      ],
    },
    {
      kind: 'para',
      text: 'The ladder also runs DOWN, and this is the exam’s favourite direction. Suppose sphere A’s skin is HALF of sphere B’s. What follows? Skin ratio 1 : 2 → radius ratio 1 : √2 (the square root undoes the square; √2 = 1.4142136) → flesh ratio 1 : (√2)³ = 1 : 2√2 ≈ 1 : 2.8284271. Each rung applies its own power: halving the skin halves the SQUARE of the radius, so the radius itself shrinks only by the factor √2; and the flesh, being r³, shrinks by $(\\sqrt{2})^{3} = 2\\sqrt{2}$. Half the skin therefore buys only $\\tfrac{1}{2\\sqrt{2}} \\approx 0.3535534$ of the flesh — a bit over a quarter. Witness it concretely: spheres of radii 2 and $2\\sqrt{2} = 2.8284271$ have skins $16\\pi$ and $32\\pi$ (exactly 1 : 2) and flesh $\\tfrac{32\\pi}{3} \\approx 33.5103216$ against $\\tfrac{64\\sqrt{2}\\pi}{3} \\approx 94.7815027$ (exactly 1 : 2√2).',
    },
    {
      kind: 'para',
      text: 'Generalize the ladder once and you own the whole register: SA ratio → radius ratio → volume ratio, taking square roots on the way down (roots undo squares) and cubes on the way across (flesh is r³). Skin 1 : 3 → radii 1 : √3 → flesh 1 : 3√3 ≈ 1 : 5.1961524. Skin 1 : 4 → radii 1 : 2 → flesh 1 : 8, exact. Every rung is an exact algebraic step on exact ratios — π never enters, and the census of witnesses in the table above audits every rung the exercises will ask for.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The aptitude register: ball-cost versus ball-capacity',
      text: 'Two twin questions appear in every aptitude paper, and the ratio laws answer both in one breath. COST of a solid ball (same material, same finish) tracks its SURFACE — the metal you melt, the skin you paint or polish: cost ratio = skin ratio = (radius ratio)². CAPACITY of a hollow ball tracks its VOLUME: capacity ratio = flesh ratio = (radius ratio)³. The classic trap: “a ball of double the diameter costs how much more, and holds how much more?” Double diameter = double radius: cost ×4 (2²), capacity ×8 (2³) — different multipliers, and the option list will offer one where the other belongs. Read the verb: cost, paint, polish → skin → square; hold, fill, capacity → flesh → cube. The inverse ladder covers the “half the radius” and “one-third the cost” variants by the same rungs — and always reduce diameter ratios to radius ratios first, because the formulas know r, not d.',
    },

    /* -------------------------------------------------------------- */
    /* 6. combinations of solids                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Combinations of solids: the census discipline' },
    {
      kind: 'para',
      text: 'A combination of solids is what you get by gluing solids together at congruent faces — a hemisphere capping a cylinder, a cone standing on a hemisphere, a cube carrying another cube. Gluing affects the two measures DIFFERENTLY, and the asymmetry is the whole art of the topic. VOLUME: the glue joins the parts without deleting any of them, so volumes simply ADD — $V_{total} = V_{1} + V_{2} + \\cdots$. SURFACE: the faces that get glued become interior — hidden — and stop being surface at all. So surface area never adds blindly; it is a FACE CENSUS: $S_{total}$ is the sum over EXPOSED faces only. Hidden faces die.',
    },
    {
      kind: 'para',
      text: 'The discipline in one line: volumes add, surfaces subtract. Before pricing any combination’s surface, list its faces, mark which are glued (dead) and which are exposed (alive), and price only the living. Three worked solids follow — the capsule, the toy, the tent — and each exercises a different kind of death: the capsule kills two flat discs at its ends; the toy kills two flats at one junction; the tent kills a disc by roofing it over and never had a floor to begin with.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the capsule, censused face by face',
      steps: [
        'The capsule: a cylinder of radius 3 and length 10, capped at each end by a hemisphere of radius 3 — two solids, glued at two flat discs of area π × 9 = 9π each.',
        'Volume census (nothing dies): the cylinder contributes π × 9 × 10 = 90π ≈ 282.7433388; the two caps together make one whole sphere, 4/3 π × 27 = 36π ≈ 113.0973355.',
        'Total V = 90π + 36π = 126π ≈ 395.8406744 — volume adds, honestly.',
        'Face census: the cylinder shows its curved wall (alive) and two flat discs (both glued — dead); each cap shows its dome (alive) and its flat disc (dead). Living surface = wall + two domes.',
        'Wall CSA = 2π × 3 × 10 = 60π ≈ 188.4955592; two domes = one sphere’s skin = 4π × 9 = 36π ≈ 113.0973355. Total TSA = 60π + 36π = 96π ≈ 301.5928947.',
        'Audit: a naive closed-sum (cylinder TSA 78π ≈ 245.0442274 plus two closed hemispheres 2 × 3π × 9 = 54π ≈ 169.6460033, total 132π ≈ 414.6902301) overcounts exactly the four dead flats: 18π + 18π = 36π ≈ 113.0973355 of phantom surface. And 132π − 36π = 96π — the census is right.',
      ],
      answer: 'V = 126π ≈ 395.8406744; TSA = 96π ≈ 301.5928947 — both end discs and both cap flats die; the naive sum errs by exactly 36π.',
    },
    {
      kind: 'figure',
      caption: 'The capsule at r = 3, h = 10: the cylinder’s wall (60π ≈ 188.4955592) and the two caps’ domes (36π ≈ 113.0973355) are the living surface — total 96π ≈ 301.5928947. The two flat seams are dashed red and crossed: both die. The volume, which adds, is 126π ≈ 395.8406744.',
      svg: geo104Capsule('The capsule: cylinder of radius 3 and height 10 with two hemispherical caps, flat seams crossed out', 'A capsule drawn true to scale: a rectangle body of width 6 and height 10 between two semicircular caps of radius 3, two vertical dashed red seams at the junctions each carrying a red cross, an amber dimension arrow for h equals 10 and a radius line r equals 3, with the volume 126 pi and the total surface 96 pi printed below.'),
    },
    {
      kind: 'para',
      text: 'The toy — a cone of radius 3 and height 5 standing on a hemisphere of radius 3 — kills its faces at ONE junction, and it is the exam’s favourite because the surviving cone skin drags a surd along. Volume first: cone $\\tfrac{1}{3}\\pi \\times 9 \\times 5 = 15\\pi \\approx 47.1238898$, hemisphere $\\tfrac{2}{3}\\pi \\times 27 = 18\\pi \\approx 56.5486678$; total $33\\pi \\approx 103.6725576$. Surface next, by census: the living faces are the cone’s curved skin $\\pi r l$ and the dome $2\\pi r^{2}$; the two flat faces at the junction — the cone’s base disc and the hemisphere’s flat disc — are glued face-to-face and BOTH die. The slant comes from the cone’s right triangle: $l = \\sqrt{3^{2} + 5^{2}} = \\sqrt{34} \\approx 5.8309519$. So TSA $= \\pi r l + 2\\pi r^{2} = 3\\pi\\sqrt{34} + 18\\pi = \\pi(18 + 3\\sqrt{34}) \\approx 111.5040947$. Note the discipline: the surd survives to the last line — the engine computes $\\pi(18 + 3\\sqrt{34})$ in one piece, and the printed decimal is its seven-place output, never a rounded l multiplied in stages.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the toy: one junction, two deaths',
      steps: [
        'Geometry: cone r = 3, h = 5 resting on a hemisphere r = 3; the toy sits on its dome, and the two flat faces meet at the junction plane.',
        'Slant first (never round early): l = √(r² + h²) = √(9 + 25) = √34 ≈ 5.8309519 — an exact surd, kept exact.',
        'Volume adds: cone (1/3)π × 9 × 5 = 15π ≈ 47.1238898; hemisphere (2/3)π × 27 = 18π ≈ 56.5486678; total 33π ≈ 103.6725576.',
        'Face census: alive — the cone’s curved skin πrl = 3√34π ≈ 54.9554269 and the dome 2πr² = 18π ≈ 56.5486678; dead — the cone’s base disc 9π and the hemisphere’s flat disc 9π, glued face to face at the junction.',
        'TSA = 3√34π + 18π = π(18 + 3√34) ≈ 111.5040947 — computed as one expression; the engine prints 111.5040947 to seven places.',
        'Audit: the naive closed-sum π(36 + 3√34) ≈ 168.0527624 overcounts the two dead discs, 2 × 9π = 18π ≈ 56.5486678; 168.0527624 − 56.5486678 = 111.5040947 — the census survives the audit.',
      ],
      answer: 'V = 33π ≈ 103.6725576; TSA = π(18 + 3√34) ≈ 111.5040947 — cone skin and dome live, both junction flats die.',
    },
    {
      kind: 'figure',
      caption: 'The toy at r = 3, h = 5: the cone’s skin πrl = 3√34π ≈ 54.9554269 and the dome 2πr² = 18π ≈ 56.5486678 are the living surface — total π(18 + 3√34) ≈ 111.5040947. The junction ellipse is dashed red and crossed twice: both flat faces die. The volume, which adds, is 33π ≈ 103.6725576.',
      svg: geo104Toy('The toy: a cone of radius 3 and height 5 standing on a hemisphere of radius 3, junction flats crossed', 'A triangle cone with amber-marked slant l equals root 34 about 5.8309519 standing on a filled dome below a dashed red junction ellipse carrying two red crosses, the height h equals 5 dashed in teal, the radius r equals 3 marked on the junction, and the volume 33 pi and total surface pi of 18 plus 3 root 34 printed below.'),
    },

    {
      kind: 'para',
      text: 'The tent — a cylinder of radius 3 and height 5 topped by a cone of radius 3 and height 4 — changes the census question: a tent has NO floor (the ground is free) and its top disc is ROOFED OVER, so the canvas is the two curved skins and nothing else. The cone’s slant is the oldest friend in the book: $l = \\sqrt{3^{2} + 4^{2}} = 5$, the 3-4-5 triangle, exact. Volume adds honestly: cylinder $\\pi \\times 9 \\times 5 = 45\\pi \\approx 141.3716694$, cone $\\tfrac{1}{3}\\pi \\times 9 \\times 4 = 12\\pi \\approx 37.6991118$; total $57\\pi \\approx 179.0707813$. Canvas: cylinder wall $2\\pi \\times 3 \\times 5 = 30\\pi \\approx 94.2477796$ plus cone skin $\\pi \\times 3 \\times 5 = 15\\pi \\approx 47.1238898$ — total $45\\pi \\approx 141.3716694$. Note the twin values: 45π appears TWICE with different meanings — the flesh of the cylinder and the cloth of the tent. It is a coincidence of the numbers 3, 5, 4 that examiners enjoy exploiting: read WHAT is asked (volume inside? canvas outside?) before quoting either.',
    },
    {
      kind: 'figure',
      caption: 'The tent at r = 3: the cylinder wall (30π ≈ 94.2477796) and the cone roof (15π ≈ 47.1238898) are the canvas — total 45π ≈ 141.3716694. The junction disc is dashed red and crossed: it is roofed over, not canvas; the floor is ground. The enclosed volume, which adds, is 57π ≈ 179.0707813.',
      svg: geo104Tent('The tent: a cylinder of radius 3 and height 5 topped by a cone of radius 3, height 4 and slant 5', 'A true-to-scale tent drawing: an amber-filled cylinder body under a rose-filled triangle cone roof, a dashed red junction ellipse with a red cross marking the roofed-over disc, teal dashed cone height h equals 4, amber dimension arrow h equals 5 for the wall, the slant l equals 5 marked on the roof edge, radius r equals 3 on the base, and the volume 57 pi and canvas 45 pi printed below.'),
    },
    {
      kind: 'table',
      caption: 'The combination census: three glued solids and one welded pair. Volumes add everywhere; living surface is the face census — every dead face is named. All π-values are true-π to seven places.',
      head: ['combination', 'volume (parts add)', 'living surface (the census)', 'the dead faces'],
      rows: [
        ['capsule: cylinder r = 3, h = 10 + two hemispheres r = 3', '90π + 36π = 126π ≈ 395.8406744', 'wall 60π + two domes 36π = 96π ≈ 301.5928947', 'two end discs 18π + two cap flats 18π'],
        ['toy: cone r = 3, h = 5 on hemisphere r = 3', '15π + 18π = 33π ≈ 103.6725576', 'cone skin 3√34π + dome 18π = π(18 + 3√34) ≈ 111.5040947', 'cone base 9π + hemisphere flat 9π'],
        ['tent: cylinder r = 3, h = 5 + cone r = 3, h = 4 (l = 5)', '45π + 12π = 57π ≈ 179.0707813', 'canvas 30π + 15π = 45π ≈ 141.3716694', 'top disc roofed over; no floor is sold'],
        ['two cubes of side 4, joined end to end', '64 + 64 = 128', '96 + 96 − 32 = 160', 'the two 4 × 4 seam faces, 16 each'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why volume adds but surface subtracts',
      text: 'Gluing is a VOLUMETRIC union: the parts never overlap — they meet at faces — so every point of every part survives and the flesh sums. Surface is a CENSUS of boundaries: a glued face becomes interior, matter on both sides of it, and the outside world can no longer touch it. So the naive sum overcounts by exactly twice each glued face — once from each side’s bookkeeping — and the correction is always a subtraction. Remember the direction of each error: forget to add a part’s volume and you are SHORT; forget a hidden face and you are OVER. The joined-cubes trap of the next section is the purest specimen of the over-error.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the joined-cubes trap                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The joined-cubes trap: 160, not 192' },
    {
      kind: 'para',
      text: 'The trap is now official, and we spring it in the open. Two cubes of side 4 are joined end to end. The naive answer — surface = 96 + 96 = 192 — is WRONG, and the error is exactly the hidden-face census: the join buries two 4 × 4 faces (16 each), so the honest total is 192 − 32 = 160. The cuboid formula agrees: the joined solid is one cuboid 8 × 4 × 4, and 2(8×4 + 8×4 + 4×4) = 2(32 + 32 + 16) = 160. Three independent doors — naive-minus-dead, cuboid formula, per-cube count — all open onto 160, and the figure draws the seam where the deaths happen.',
    },
    {
      kind: 'figure',
      caption: 'The joined-cubes census: two cubes of side 4 become the cuboid 8 × 4 × 4. The red parallelogram at the seam is one 4 × 4 square seen in perspective — but TWO faces die there, one from each cube. Naive 192 minus 32 = 160; the cuboid formula 2(32 + 32 + 16) agrees; the volume 64 + 64 = 128 adds unchanged.',
      svg: geo104Cubes('The joined-cubes trap: an 8 by 4 by 4 cuboid with the dead seam faces crossed in red', 'An oblique drawing of a cuboid built from two rose- and amber-tinted cubes of side 4, the seam face drawn as a red dashed parallelogram with two red crosses, dimension labels 4, 4, 8 and 4, and the census arithmetic 192 minus 32 equals 160 with the volume 128 printed alongside.'),
    },
    {
      kind: 'derivation',
      title: 'The hidden-face census, proved three ways',
      statement: 'Claim: two cubes of side 4 joined end to end have total surface area 160 — not 192. Proof by census, cross-checked by the cuboid formula and by the per-cube count.',
      steps: [
        {
          label: 'Each cube’s skin',
          formula: '6s^{2} = 6 \\times 16 = 96',
          explanation: 'A cube of side 4 wears six square faces of 16 each. Two separate cubes: 96 + 96 = 192 — the naive sum, correct only while they are apart.',
        },
        {
          label: 'The seam kills two faces',
          formula: '192 - 2 \\times 16 = 160',
          explanation: 'The join hides exactly two 4 × 4 faces — the right face of the left cube and the left face of the right cube. Both become interior; 32 square units of boundary vanish from the world.',
        },
        {
          label: 'Cross-check: the cuboid formula',
          formula: '2(8 \\times 4 + 8 \\times 4 + 4 \\times 4) = 2(32 + 32 + 16) = 160',
          explanation: 'The joined solid is a cuboid 8 × 4 × 4; its three face-pairs price 32, 32 and 16. The 10.2 formula knows nothing about the history of the gluing — and it lands on the same 160.',
        },
        {
          label: 'Per-cube audit',
          formula: '5 \\times 16 + 5 \\times 16 = 80 + 80 = 160',
          explanation: 'After the join each cube shows FIVE faces (96 − 16 = 80). Two wounded cubes, 160. Three doors, one answer: the census is proved.',
        },
      ],
      result: 'TSA = 160 exactly; V = 64 + 64 = 128 (volume adds, untouched). The skill is the census question — which faces die, and how many — and it transfers to every combination question the exam can print.',
    },
    {
      kind: 'para',
      text: 'Notice what did NOT change: the volume. 64 + 64 = 128 either way — gluing conserves flesh, exactly as Section 6 promised. The exam’s phrasing “two cubes joined end to end” is a census instruction in disguise: end to end kills one pair of faces; stacked face-to-face also kills one pair; joined along an edge or at a mere corner is a different and trickier story that boards avoid. And the count scales: three cubes of side 4 in a row kill two pairs, 3 × 96 − 2 × 32 = 224; a 2 × 2 × 2 block of unit cubes kills many more. Every variant is the same question — list the faces, mark the dead, price the living.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: '“Joined” is a census instruction',
      text: 'Whenever a question glues solids, WRITE THE CENSUS before any arithmetic: (1) list each part’s faces; (2) mark the glued pairs — every join kills TWO faces, one from each part; (3) price the survivors. The classic half-step is subtracting only ONE hidden face (192 − 16 = 176): wrong, because the seam buries one face from EACH side. The other half-trap is subtracting from the volume: volume never loses anything to gluing — 128 is 128. And when the exam asks for “the surface area of the combination”, it means the LIVING surface: the answer 160, not 192, is the entire mark.',
    },

    /* -------------------------------------------------------------- */
    /* 8. volume conservation                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Conserved volume: melting, recasting, displacement' },
    {
      kind: 'para',
      text: 'The last machine of the lesson is the oldest idea in mensuration: AMOUNT OF STUFF does not care about SHAPE OF STUFF. Melt a solid and its volume survives the furnace exactly; recast it and the new solid carries the same flesh; submerge it and it pushes out exactly its own volume of water. None of this needs a formula of its own — it needs the discipline of setting volumes equal and cancelling π. The chapter’s flagged formulas supply the flesh; conservation supplies the equation.',
    },
    {
      kind: 'para',
      text: 'The melting witness, in full. A sphere of radius 4.2 is melted and recast as a cylinder of radius 6. Sphere flesh: $\\tfrac{4}{3}\\pi \\times 4.2^{3} = \\tfrac{4}{3}\\pi \\times 74.088 = 98.784\\pi$. Cylinder flesh: $\\pi \\times 36 \\times h$. Set equal and cancel π: $36h = 98.784$, so $h = 2.74$ — and notice the decimal TERMINATES: $98.784 ÷ 36 = 2.744$ exactly, a clean four-significant-figure answer with no π-value ever consulted and no rounding ever taken. That is the signature of a genuine conservation problem: the answer is exact because π cancels, and any decimal in the question was designed to terminate.',
    },
    {
      kind: 'figure',
      caption: 'Melting is volume conservation: the sphere r = 4.2 (V = 98.784π ≈ 310.3390887) is recast as the squat cylinder r = 6, h = 2.744, and 36π × 2.744 = 98.784π checks exactly. π cancels; the height is pure decimal arithmetic — 98.784 ÷ 36 = 2.744, terminating, no rounding.',
      svg: geo104Melt('Melting: the sphere of radius 4.2 is recast as a squat cylinder of radius 6 and height 2.744', 'Left: a rose-filled sphere of radius 4.2 with a dashed equator ellipse and radius mark. Centre: an amber arrow labelled melt plus recast with the note that volume is unchanged. Right: the resulting squat amber-tinted cylinder of radius 6 and height 2.744 with its rim ellipses. Captions give 98.784 pi on the left, the check 36 pi times 2.744 equals 98.784 pi on the right, and the exact division below.'),
    },
    {
      kind: 'derivation',
      title: 'The conservation machine: melt, recast, submerge',
      statement: 'Claim: melting, recasting and submerging are one machine — the volume is invariant, so set volumes equal and let π cancel.',
      steps: [
        {
          label: 'Melt: the flesh persists',
          formula: 'V_{new} = V_{old}',
          explanation: 'Melting changes shape, never amount: the new solid’s volume EQUALS the old. This is definition-level, owned by no calculus.',
        },
        {
          label: 'Recast into a cylinder',
          formula: '\\pi r_{c}^{2} h = V_{old} \\quad\\Rightarrow\\quad h = \\frac{V_{old}}{\\pi r_{c}^{2}}',
          explanation: 'One unknown — the height; divide by the base area. π sits on both sides and cancels: the arithmetic left over is pure decimal work.',
        },
        {
          label: 'The r = 4.2 witness',
          formula: '\\tfrac{4}{3}\\pi(4.2)^{3} = 98.784\\pi = \\pi \\cdot 36 \\cdot h \\quad\\Rightarrow\\quad h = \\frac{98.784}{36} = 2.744',
          explanation: '4.2³ = 74.088; times 4/3 gives 98.784; divided by 36 gives 2.744 exactly — a terminating decimal. No value of π was ever used: the machine’s signature.',
        },
        {
          label: 'Displace: the same machine',
          formula: '\\text{rise} = \\frac{V_{sub}}{A_{base}}',
          explanation: 'A fully submerged object pushes out exactly its own volume of water; spread over the tank’s base area, the level climbs by V/A. Sphere r = 3 into the 20 × 20 tank: 36π/400 = 0.09π ≈ 0.2827433 cm.',
        },
      ],
      result: 'One machine, three costumes: melt-and-set-equal, recast-and-divide, submerge-and-spread. Every answer is EXACT because π cancels; the decimals this lesson prints (2.744, 0.2827433) are engine outputs, not rounded hopes.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the displacement machine, end to end',
      steps: [
        'Set-up: a rectangular tank of base 20 × 20 (base area 400) holds water; a solid sphere of radius 3 is dropped in and sinks — fully submerged.',
        'The invariant: the sphere’s flesh V = (4/3)π × 27 = 36π ≈ 113.0973355 leaves the sphere and enters the water; nothing else changes.',
        'The rise: spread over the base, rise = 36π/400 = 0.09π ≈ 0.2827433 cm — under three millimetres, which is why the arithmetic, not the eye, is the instrument.',
        'The brim variant: if the tank were full to the brim, the SAME machine spills — overflow volume = 36π ≈ 113.0973355, exactly the sphere’s flesh.',
        'Honesty note: the model ignores wetting and surface tension (the exam does too), and the object must be FULLY submerged — a floating ball displaces only its weight’s worth of water, which is different physics.',
      ],
      answer: 'rise = 0.09π ≈ 0.2827433 cm — or overflow = 36π ≈ 113.0973355 if the tank was full: one machine, one cancelled π.',
    },
    {
      kind: 'figure',
      caption: 'The displacement register on the pinned tank: base 20 × 20 (area 400), sphere r = 3 fully submerged. The displaced volume 36π ≈ 113.0973355 spreads over the base as the rise 36π/400 = 0.09π ≈ 0.2827433 cm — drawn here at its true scale of 2.8 pixels; the amber sliver between the before (dashed teal) and after (solid amber) lines is the whole answer.',
      svg: geo104Tank('The water-rise tank: base 20 by 20, a submerged sphere of radius 3, and the amber sliver of rise', 'A rectangle tank outlined in ink with sep-tinted water, a rose sphere of radius 3 resting at the bottom with a dashed equator ellipse, a dashed teal before-line and a solid amber after-line separated by a thin amber-tinted sliver drawn true to scale, labels before and after on the right, and captions giving the displaced volume 36 pi and the rise 0.09 pi about 0.2827433 centimetres.'),
    },

    /* -------------------------------------------------------------- */
    /* 9. the examination shape                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The examination shape of this lesson' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'How the exam asks it — six registers, one pin set',
      text: '(1) Hemisphere census: a “closed hemisphere” prices TSA = 3πr², never the dome-only 2πr² — the flat disc πr² is the mark. (2) The certificate: sphere in cylinder → quote 2 : 3 in BOTH volume and surface; at R = 3 the pair is 36π ≈ 113.0973355 and 54π ≈ 169.6460033. (3) Ratio laws: cost ↔ skin ↔ r²; capacity ↔ flesh ↔ r³; inverse ladders SA 1 : 2 → r 1 : √2 → V 1 : 2√2. (4) Combinations: capsule, toy, tent — volumes add, hidden faces die, and the toy’s surd l = √34 ≈ 5.8309519 survives to the final line. (5) The joined-cubes trap: 160, not 192 — count the dead. (6) Conservation: melting with terminating decimals (2.744), displacement rise and overflow (0.09π ≈ 0.2827433). Board papers quote true π; aptitude papers want the 22/7 quick-check — know which key you are answering, and every number above is machine-verified in this book’s engine.',
    },
    {
      kind: 'para',
      text: 'The close. One family member remains unpriced by a formula of its own — the cone — and Lesson 10.5 turns to its most useful angle: the half-angle at the apex, the geometry that decides how wide a torch beam spreads, how much a CCTV eye sees, and how a view-cone sweeps a room. The combinations of this lesson already hint at it: every cone in a combination — the toy’s cone-on-hemisphere, the tent’s cone-on-cylinder — carries its apex angle silently, and 10.5 will make it speak, ending in the solid angle at a vertex, the face census’s next costume. Bring the discipline with you: volumes add, surfaces subtract, π cancels, and every decimal is checked.',
    },

    /* -------------------------------------------------------------- */
    /* terms + formula cards                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'sphere', def: 'The solid of all points within distance r of a fixed centre — the most symmetric solid there is: every plane through the centre slices it in the same great circle, and it has no base, no height, no slant, no edge and no corner. Its skin 4πr² and flesh (4/3)πr³ are the chapter’s two formulas flagged to Integral Calculus.' },
        { term: 'great circle', def: 'A slice through the centre: a disc of radius r, area πr² — the largest cross-section the sphere owns, and the plane that halves it into hemispheres. The sphere’s skin costs exactly four great discs (4πr² = 4 × πr²), an identity the band idea explains.' },
        { term: 'hemisphere', def: 'Half a sphere cut by a great-circle plane: flesh (2/3)πr³, dome 2πr², and — the census — a flat disc face of πr², so a CLOSED hemisphere’s total surface is 3πr². An open bowl or dome shows only the curved 2πr². Read the word “closed”; count the faces.' },
        { term: 'circumscribing cylinder', def: 'The tightest cylinder that swallows a sphere of radius R: the same radius R, height exactly the diameter 2R, touching at equator and poles. It is the certificate’s partner solid — cylinder flesh 2πR³, wrap 6πR².' },
        { term: 'Archimedes certificate', def: 'The exact relation between a sphere and its circumscribing cylinder: volumes in the ratio 2 : 3 AND total surface areas in the ratio 2 : 3, for every R. Witness R = 3: 36π ≈ 113.0973355 against 54π ≈ 169.6460033, both ways. Proved by Archimedes (c. 225 BCE) in On the Sphere and Cylinder; the figure was carved on his tomb.' },
        { term: 'combination of solids', def: 'Solids glued at congruent faces. Volumes ADD (gluing conserves flesh); surfaces are a FACE CENSUS — glued faces become interior and die, so the naive sum overcounts by twice each glued face. Capsule, toy and tent are the worked specimens.' },
        { term: 'hidden face', def: 'A face buried by gluing (or roofed over, or resting on the ground for free): real material, zero exposure, no surface-area contribution. Every join kills two of them — one from each part. The joined-cubes trap (192 vs 160) is the canonical audit.' },
        { term: 'volume conservation', def: 'The invariance behind melting and recasting: shape changes, amount does not — set volumes equal and cancel π. Sphere r = 4.2 recast as cylinder r = 6 gives h = 98.784/36 = 2.744 EXACT, no π-value ever used.' },
        { term: 'displacement', def: 'The water register of the same invariance: a fully submerged object pushes out exactly its own volume; spread over the tank’s base area A, the level rises by V/A. Sphere r = 3 into the 20 × 20 tank: rise 36π/400 = 0.09π ≈ 0.2827433 cm; full to the brim, the same 36π overflows.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The sphere’s two formulas (flagged)',
      latex: 'SA = 4\\pi r^{2} \\qquad V = \\tfrac{4}{3}\\pi r^{3}',
      note: 'r = 14 → 784π ≈ 2463.0086404 and 10976π/3 ≈ 11494.0403219; proofs owned by Integral Calculus, consequences verified here (the 22/7 quick-check at r = 14: 2464 and 11498⅔ ≈ 11498.6666667, over by 0.9913596 and 4.6263447)',
    },
    {
      kind: 'formula',
      name: 'The hemisphere’s three measures',
      latex: 'V = \\tfrac{2}{3}\\pi r^{3}, \\quad CSA = 2\\pi r^{2}, \\quad TSA = 3\\pi r^{2}',
      note: 'r = 6 → 144π ≈ 452.3893421, 72π ≈ 226.1946711, 108π ≈ 339.2920066; the TSA is the face census — dome 2πr² + disc πr²',
    },
    {
      kind: 'formula',
      name: 'The Archimedes certificate',
      latex: 'V_{sph} : V_{cyl} = SA_{sph} : TSA_{cyl} = 2 : 3',
      note: 'cylinder radius R, height 2R; witness R = 3: 36π ≈ 113.0973355 vs 54π ≈ 169.6460033, in BOTH volume and surface — exact for every R',
    },
    {
      kind: 'formula',
      name: 'The ratio laws and the inverse ladder',
      latex: 'SA_{1} : SA_{2} = r_{1}^{2} : r_{2}^{2}, \\qquad V_{1} : V_{2} = r_{1}^{3} : r_{2}^{3}',
      note: 'witness 2 : 3 → skins 4 : 9, flesh 8 : 27; the inverse ladder: SA 1 : 2 → radii 1 : √2 → flesh 1 : 2√2 ≈ 1 : 2.8284271',
    },
    {
      kind: 'formula',
      name: 'The combination census',
      latex: 'V_{total} = \\sum V_{parts}, \\qquad S_{total} = \\sum S_{exposed}',
      note: 'volumes add, hidden faces die; capsule 126π ≈ 395.8406744 / 96π ≈ 301.5928947; toy 33π ≈ 103.6725576 / π(18 + 3√34) ≈ 111.5040947; tent 57π ≈ 179.0707813 / canvas 45π ≈ 141.3716694; cubes 160, not 192',
    },
    {
      kind: 'formula',
      name: 'The conservation machine (melting and recasting)',
      latex: 'V_{new} = V_{old} \\quad\\Rightarrow\\quad h = \\frac{V_{old}}{\\pi r^{2}}',
      note: 'sphere r = 4.2 → cylinder r = 6: h = 98.784/36 = 2.744 EXACT (4.2³ = 74.088; ×4/3 = 98.784; π cancels, the decimal terminates)',
    },
    {
      kind: 'formula',
      name: 'The displacement machine',
      latex: '\\text{rise} = \\frac{V_{sub}}{A_{base}}',
      note: 'sphere r = 3 in the 20 × 20 tank: 36π/400 = 0.09π ≈ 0.2827433 cm; full to the brim, the same 36π ≈ 113.0973355 overflows',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [2,3,4,1,0] — PINNED 23410)                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A hemisphere is CLOSED (flat face included). Why is its total surface area 3πr² and not 2πr²?',
          options: [
            'because the dome alone measures 3πr² when the radius is cubed instead of squared',
            'because the flat face is a semicircle of area πr²/2, giving 2πr² + πr²/2',
            'because the dome contributes half the sphere’s skin, 2πr², AND the cut leaves a full circular disc of area πr²: 2πr² + πr² = 3πr²',
            'because a hemisphere is half a sphere and half of 4πr² is 2πr² — the flat face is open',
            'because the flat face measures 2πr² and the dome πr², and they add the same way',
          ],
          answer: 2,
          explain: 'The census: a closed hemisphere shows TWO faces. The dome is half the sphere’s skin, 2πr²; the great-circle cut leaves a FULL disc of area πr² (the flat face of a hemisphere is a whole circle, not a semicircle — the cut passes through the centre, so the disc has radius r). Together 3πr². Option (a) is numerology — 3πr² has a structural reason, and r³ belongs to volume, not area. Option (b) is the classic face error: the flat face is πr², not πr²/2. Option (d) is the dome-only trap — it prices an OPEN bowl, not a closed hemisphere. Option (e) swaps the two faces’ areas; the dome is the 2πr² piece. Whenever the word “closed” appears, count the faces.',
        },
        {
          q: 'A sphere sits inside its circumscribing cylinder (same radius, height = diameter). What ratio ties the two solids?',
          options: [
            '1 : 2, the sphere’s volume to the cylinder’s height',
            '3 : 4, the sphere’s surface to the cylinder’s lateral surface',
            '4 : 9, the square of the radius ratio',
            '2 : 3 — in BOTH volume and total surface area, exactly, for every radius',
            '1 : √2, the inverse-ladder radius ratio',
          ],
          answer: 3,
          explain: 'The Archimedes certificate: V_sphere/V_cylinder = (4/3)πR³/(2πR³) = 2/3 and SA_sphere/TSA_cylinder = 4πR²/6πR² = 2/3 — R and π cancel in both, so the ratio is exact at every radius. Witness R = 3: 36π ≈ 113.0973355 against 54π ≈ 169.6460033, both clauses. Option (a) compares a volume to a length — category error. Option (b) invents a lateral-only comparison that is not the certificate (lateral 4πR² vs sphere 4πR² would be 1 : 1, in fact). Option (c) is the two-spheres ratio law wearing the wrong clothes: 4 : 9 compares skins of DIFFERENT spheres, not sphere-to-cylinder. Option (e) is the inverse ladder of Section 5, no cylinder in sight. When you quote 2 : 3, name both clauses — that is what makes it the certificate.',
        },
        {
          q: 'Two spheres have radii 2 and 3. The ratio of their VOLUMES is:',
          options: [
            '2 : 3 — volumes scale with the radius',
            '4 : 9 — volumes scale with the squared radius',
            '6 : 9, the product of radius and 3',
            '4 : 6, the diameters in the same order',
            '8 : 27 — volumes scale with the CUBED radius ratio',
          ],
          answer: 4,
          explain: 'Flesh is r³: (2/3)³ = 8/27. Directly: (4/3)π·8 = 32π/3 ≈ 33.5103216 against (4/3)π·27 = 36π ≈ 113.0973355, and 33.5103216 : 113.0973355 = 8 : 27 exactly (π cancels). Option (a) is the linear guess — only LENGTHS scale like that. Option (b) is the SKIN law (4 : 9) applied to the wrong measure. Option (c) is invented arithmetic. Option (d) is the diameter ratio 4 : 6, which equals the radius ratio 2 : 3 and is still not the volume ratio. The full register: radii 2 : 3 → skins 4 : 9 → flesh 8 : 27; keep the three ratios on three shelves.',
        },
        {
          q: 'A toy is a cone standing on a hemisphere, flat faces glued. Which faces survive into the toy’s total surface area?',
          options: [
            'every face of both solids, added — gluing changes nothing about surface',
            'the cone’s curved skin πrl and the hemisphere’s dome 2πr² — the two glued flat faces are hidden and die',
            'only the cone’s surface; the hemisphere is completely covered by the cone',
            'the cone’s flat base disc πr² and the hemisphere’s dome 2πr²',
            'twice the hemisphere’s TSA, since the toy is half cone, half hemisphere',
          ],
          answer: 1,
          explain: 'The census discipline: volumes add, but glued faces become interior and die. In the toy the cone’s base disc (πr²) and the hemisphere’s flat disc (πr²) are glued face-to-face at the junction — both are hidden, so the living surface is cone skin πrl plus dome 2πr² = π(18 + 3√34) ≈ 111.5040947 at r = 3, h = 5, l = √34 ≈ 5.8309519. Option (a) is the naive closed-sum error (here it would add 18π ≈ 56.5486678 of phantom surface). Option (c) is false — the dome is the toy’s bottom and fully exposed. Option (d) resurrects a dead face (the cone’s base is glued) while pricing the dome correctly. Option (e) has no meaning: “twice the TSA” counts every hidden face twice over. List the faces; mark the dead; price the living.',
        },
        {
          q: 'A solid sphere of radius 3 is dropped into a rectangular tank of base 20 × 20 and sinks, fully submerged. The water level rises by:',
          options: [
            '0.09π ≈ 0.2827433 cm — the rise is V/base area = 36π/400',
            '3 cm, the radius of the ball',
            '4 cm — the displaced volume divided by the sphere’s own cross-section 9π',
            '12π cm — one third of the displaced volume, as if only part of the ball entered',
            '36π ≈ 113.0973355 cm — the displaced volume itself',
          ],
          answer: 0,
          explain: 'The displacement machine: the fully submerged sphere pushes out exactly its flesh, V = (4/3)π·27 = 36π ≈ 113.0973355, and that volume spreads over the base area 400: rise = 36π/400 = 0.09π ≈ 0.2827433 cm — under three millimetres. Option (b) confuses a LENGTH of the ball with the rise. Option (c) divides by the ball’s own great-circle area: the water spreads over the TANK’s base, area 400 — the ball’s cross-section is irrelevant once it is fully under. Option (d) takes a fraction of the displaced volume with no area anywhere — a rise is volume OVER area, and 400 is the only area in the story. Option (e) names the displaced VOLUME as if it were a rise — cm³ masquerading as cm; if the tank were full to the brim, that same 36π would be the OVERFLOW volume, not a height. Same machine, two costumes: rise when there is headroom, overflow when there is none.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises                                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Spheres, Hemispheres, Combinations and Conserved Volume',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'A solid sphere has radius 7. Find its total surface area and its volume (true π, seven places), and state what the 22/7 quick-check gives for each.',
            solution: [
              'Skin: SA = 4πr² = 4π × 49 = 196π ≈ 615.7521601.',
              'Flesh: V = (4/3)πr³ = (4/3)π × 343 = 1372π/3 ≈ 1436.7550402.',
              'Quick-check with 22/7: SA = 4 × 22/7 × 49 = 616, over by 0.2478399.',
              'V = (4/3) × 22/7 × 343 = 4 × 22 × 49/3 = 4312/3 = 1437⅓ ≈ 1437.3333333, over by 0.5782931.',
              'The 7s cancel in the quick-check — that is why 22/7 is the aptitude shortcut — but the canon is over in both measures, because 22/7 exceeds π.',
              'Hence SA = 196π ≈ 615.7521601 and V = 1372π/3 ≈ 1436.7550402; the 22/7 canon answers 616 and 1437⅓.',
            ],
            answer: 'SA = 196π ≈ 615.7521601; V = 1372π/3 ≈ 1436.7550402 (22/7 quick-check: 616 and 4312/3 = 1437⅓, both slightly over).',
          },
          {
            q: 'A closed hemisphere has radius 2. Find its volume, its curved surface area, and its total surface area.',
            solution: [
              'Flesh: V = (2/3)πr³ = (2/3)π × 8 = 16π/3 ≈ 16.7551608.',
              'Dome: CSA = 2πr² = 2π × 4 = 8π ≈ 25.1327412.',
              'Face census: a closed hemisphere shows the dome AND the flat disc πr² = 4π ≈ 12.5663706.',
              'TSA = 8π + 4π = 12π ≈ 37.6991118 — the 3πr² count, dome + disc.',
              'Hence V ≈ 16.7551608, CSA ≈ 25.1327412, TSA ≈ 37.6991118.',
            ],
            answer: 'V = 16π/3 ≈ 16.7551608; CSA = 8π ≈ 25.1327412; TSA = 12π ≈ 37.6991118 (dome 8π + disc 4π).',
          },
          {
            q: 'A sphere has DIAMETER 10. Find its volume and its surface area — and name the trap a diameter question sets.',
            solution: [
              'Halve first: r = d/2 = 5. The formulas know r, not d.',
              'V = (4/3)π × 125 = 500π/3 ≈ 523.5987756 — the very sphere 10.1 swept out of the r = 5 semicircle.',
              'SA = 4π × 25 = 100π ≈ 314.1592654.',
              'The trap: plugging d = 10 straight in gives 4πd² = 400π (four times the true skin) and (4/3)πd³ = 4000π/3 (eight times the true flesh).',
              'Hence V = 500π/3 ≈ 523.5987756 and SA = 100π ≈ 314.1592654, with r = 5 named first.',
            ],
            answer: 'r = 5 → V = 500π/3 ≈ 523.5987756, SA = 100π ≈ 314.1592654; plugging d in directly overstates SA ×4 and V ×8.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Two spheres have radii 2 and 3. Give the ratio of their surface areas and of their volumes, and verify both ratios by computing all four quantities.',
            solution: [
              'Skin law: SA ratio = (r ratio)² = 4 : 9.',
              'Flesh law: V ratio = (r ratio)³ = 8 : 27.',
              'Verify skins: 4π × 4 = 16π ≈ 50.2654825 against 4π × 9 = 36π ≈ 113.0973355 — and 16π : 36π = 4 : 9.',
              'Verify flesh: (4/3)π × 8 = 32π/3 ≈ 33.5103216 against (4/3)π × 27 = 36π ≈ 113.0973355 — and 32π/3 : 36π = 8 : 27.',
              'π cancels in both ratios: the LAWS are exact even though the QUANTITIES carry π.',
              'Hence skins 4 : 9 and flesh 8 : 27 — the r² and r³ laws, witnessed.',
            ],
            answer: 'skins 4 : 9 (16π vs 36π); flesh 8 : 27 (32π/3 vs 36π) — both laws verified by direct computation.',
          },
          {
            q: 'A closed hemispherical bowl of radius 10 is (a) drained of its content and (b) wrapped over its whole outside. Find both quantities.',
            solution: [
              'Content = flesh: V = (2/3)π × 1000 = 2000π/3 ≈ 2094.3951024.',
              'Wrap = TOTAL surface, by census: the dome 2π × 100 = 200π ≈ 628.3185307 plus the flat disc π × 100 = 100π ≈ 314.1592654.',
              'TSA = 200π + 100π = 300π ≈ 942.4777961 — the 3πr² law at r = 10.',
              'The word “closed” is doing census work: without the flat face, the wrap would be 200π only.',
              'Hence drain 2000π/3 ≈ 2094.3951024 and wrap 300π ≈ 942.4777961.',
            ],
            answer: 'V = 2000π/3 ≈ 2094.3951024; TSA = 300π ≈ 942.4777961 (dome 200π + disc 100π).',
          },
          {
            q: 'A marble sphere of radius 2 sinks to the bottom of a rectangular tank of base 10 × 10, fully submerged. How far does the water level rise?',
            solution: [
              'Displaced flesh: V = (4/3)π × 8 = 32π/3 ≈ 33.5103216.',
              'Base area: 10 × 10 = 100.',
              'Rise = V/A = 32π/300 = 8π/75 ≈ 0.3351032 cm.',
              'The machine, not the eye: the whole answer is a volume spread over an area — π cancelled inside the division, and the decimal is the engine’s 7-place output.',
              'Hence the level climbs ≈ 0.3351032 cm.',
            ],
            answer: 'rise = 32π/300 = 8π/75 ≈ 0.3351032 cm.',
          },
        ] },

        { level: 'L3', questions: [
          {
            q: 'A toy is made by standing a cone of radius 3 and height 5 on a hemisphere of radius 3. Find its volume and its total surface area — and say exactly which faces died at the junction.',
            solution: [
              'Volume adds: cone (1/3)π × 9 × 5 = 15π ≈ 47.1238898; hemisphere (2/3)π × 27 = 18π ≈ 56.5486678.',
              'V = 15π + 18π = 33π ≈ 103.6725576.',
              'Slant: l = √(3² + 5²) = √34 ≈ 5.8309519 — kept as a surd to the final line, never rounded early.',
              'Census: alive — the cone’s curved skin πrl = 3√34π ≈ 54.9554269 and the dome 2πr² = 18π ≈ 56.5486678; dead — the cone’s base disc 9π and the hemisphere’s flat disc 9π, glued face to face.',
              'TSA = 3√34π + 18π = π(18 + 3√34) ≈ 111.5040947 — computed in one piece.',
              'Hence V = 33π ≈ 103.6725576 and TSA = π(18 + 3√34) ≈ 111.5040947; the two junction flats died.',
            ],
            answer: 'V = 33π ≈ 103.6725576; TSA = π(18 + 3√34) ≈ 111.5040947 — cone skin and dome live, both junction flats die.',
            figures: [
              {
                caption: 'Exercise 7, solved on the figure: the cone (h = 5, slant l = √34 ≈ 5.8309519) standing on the hemisphere dome (r = 3); the dashed red junction ellipse carries the two death crosses; the arithmetic separates the living πrl + 18π from the dead 18π and lands on TSA = π(18 + 3√34) ≈ 111.5040947.',
                svg: geo104SolToy('The toy censused: cone on hemisphere with the dead junction flats crossed', 'A triangle cone with teal dashed height 5, orange slant dot labelled l equals root 34 about 5.8309519, standing on an amber-tinted dome, a dashed red junction ellipse with two red crosses, and the arithmetic lines: volume 33 pi, living skin 3 root 34 pi plus 18 pi, dead flats 18 pi, total pi of 18 plus 3 root 34 about 111.5040947.'),
              },
            ],
          },
          {
            q: 'Two cubes of side 4 are joined end to end into a cuboid. A student answers “surface area 192”. Give the correct value with the correction, and the cuboid cross-check.',
            solution: [
              'The student summed the closed cubes: 6 × 16 + 6 × 16 = 192 — correct only for two SEPARATE cubes.',
              'The join buries TWO 4 × 4 faces: the right face of the left cube and the left face of the right cube — 32 square units die.',
              'Correct TSA = 192 − 32 = 160.',
              'Cross-check: the solid is the cuboid 8 × 4 × 4, and 2(8×4 + 8×4 + 4×4) = 2(32 + 32 + 16) = 160 — the 10.2 formula agrees with the census.',
              'Volume check: 64 + 64 = 128 — gluing never touches flesh.',
              'Hence TSA = 160, not 192; the mark lives in counting the dead.',
            ],
            answer: 'TSA = 160 (naive 192 minus the two dead 4 × 4 faces, 32); cross-check 2(32 + 32 + 16) = 160; V = 128.',
            figures: [
              {
                caption: 'Exercise 8, solved on the figure: the two squares of side 4 with their shared seam in thick red and one death cross — one seam square, but TWO faces die; the arithmetic column runs 96 + 96 = 192 → −16 −16 → 160, with the volume 128 adding unchanged.',
                svg: geo104SolSeam('The seam census: two squares of side 4 sharing a red seam edge with a death cross', 'Two tinted squares of side 4 side by side sharing a thick red vertical edge carrying a red cross, dimension labels 4, 4 and 4, and the arithmetic column: each cube 96, naive 192, the seam buries 2 faces minus 16 minus 16, total 160, volume 128.'),
              },
            ],
          },
          {
            q: 'A solid metal sphere of radius 4.2 is melted and recast as a cylinder of base radius 6. Find the cylinder’s height, and verify it by re-multiplying.',
            solution: [
              'Conservation: V_cylinder = V_sphere — the furnace changes shape, not amount.',
              'Sphere: (4/3)π × 4.2³; 4.2³ = 74.088, and (4/3) × 74.088 = 98.784 — so V = 98.784π.',
              'Cylinder: π × 6² × h = 36πh.',
              'Cancel π: 36h = 98.784, so h = 98.784/36 = 2.744 — exact, a terminating decimal, no π-value ever consulted.',
              'Verify: 36π × 2.744 = 98.784π ✓ — the flesh round-trips through the division and the multiplication.',
              'Hence h = 2.744 EXACT.',
            ],
            answer: 'h = 2.744 EXACT (98.784/36 with π cancelled), verified by 36π × 2.744 = 98.784π.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'A sphere of radius 5 is inscribed in its circumscribing cylinder. Find both volumes and both total surface areas, and verify the certificate’s ratio in both clauses.',
            solution: [
              'Cylinder (radius 5, height 10): V = π × 25 × 10 = 250π ≈ 785.3981634.',
              'TSA cyl = 2π × 5 × 10 + 2π × 25 = 100π + 50π = 150π ≈ 471.2388980.',
              'Sphere: V = (4/3)π × 125 = 500π/3 ≈ 523.5987756 — the very number 10.1 swept; SA = 4π × 25 = 100π ≈ 314.1592654.',
              'Volume clause: 3 × 500π/3 = 500π = 2 × 250π ✓ — ratio 2 : 3 exact.',
              'Surface clause: 3 × 100π = 300π = 2 × 150π ✓ — ratio 2 : 3 exact again.',
              'Hence the certificate at R = 5: the sphere fills 2/3 of the cylinder’s flesh and wears 2/3 of its wrap.',
            ],
            answer: 'V 500π/3 ≈ 523.5987756 vs 250π ≈ 785.3981634; SA 100π ≈ 314.1592654 vs 150π ≈ 471.2388980 — both clauses 2 : 3 exact.',
            figures: [
              {
                caption: 'Exercise 10, solved on the figure: the R = 5 cylinder with the inscribed sphere touching at equator and poles; the left column certifies the volumes (500π/3 against 250π), the right column the surfaces (100π against 150π), and both green lines verify 3 × small = 2 × large.',
                svg: geo104SolArch('The certificate at R = 5: inscribed sphere in its cylinder with both ratio clauses verified', 'A cylinder of radius 5 and height 10 drawn true to scale with an ink sphere inscribed, dashed teal equator, radius R equals 5 marked, left column giving sphere volume 500 pi over 3 about 523.5987756 and cylinder volume 250 pi about 785.3981634 with the exact 2 to 3 check, right column giving surface areas 100 pi about 314.1592654 and 150 pi about 471.2388980 with the same check.'),
              },
            ],
          },
          {
            q: 'A hemispherical bowl of radius 6 is pushed dome-down into a rectangular tank of base 20 × 20 until fully submerged. How far does the water rise?',
            solution: [
              'Displaced flesh: the closed hemisphere’s V = (2/3)π × 216 = 144π ≈ 452.3893421.',
              'Base area: 20 × 20 = 400.',
              'Rise = V/A = 144π/400 = 0.36π ≈ 1.1309734 cm.',
              'Shape audit: the orientation — dome-down, flat face up — is irrelevant; displacement counts VOLUME only, whatever faces the water sees.',
              'Scale check: this is four times the pinned sphere-r = 3 rise (0.36π vs 0.09π), because 144π = 4 × 36π — the machine is linear in the displaced volume.',
              'Hence the level climbs ≈ 1.1309734 cm.',
            ],
            answer: 'rise = 144π/400 = 0.36π ≈ 1.1309734 cm.',
            figures: [
              {
                caption: 'Exercise 11, solved on the figure: the dome-down hemisphere (radius 6) resting on the tank floor of the 20 × 20 tank, water filled to the amber after-line 11.3 pixels above the dashed teal before-line — the rise 0.36π ≈ 1.1309734 cm drawn true to scale.',
                svg: geo104SolRise('The dome-down hemisphere displacing 144 pi of water in the 20 by 20 tank', 'A tank rectangle with sep-tinted water, a rose hemisphere resting dome-down on the floor with its flat face up outlined by a dashed red ellipse and cross, a dashed teal before-line and a solid amber after-line separated by an amber sliver, labels before and after, and the rise line 144 pi over 400 equals 0.36 pi about 1.1309734 centimetres.'),
              },
            ],
          },
        ] },

        { level: 'L5', questions: [
          {
            q: 'Sphere A’s surface area is exactly half of sphere B’s. Give the ratio of their radii and of their volumes, and witness both ratios with radii 2 and 2√2.',
            solution: [
              'Skin law inverted: SA ratio 1 : 2 → radius ratio 1 : √2 (the square root undoes the square; √2 = 1.4142136).',
              'Flesh: cube the radius ratio — 1 : (√2)³ = 1 : 2√2 ≈ 1 : 2.8284271.',
              'Witness: take r_A = 2 and r_B = 2√2 = 2.8284271.',
              'Skins: 4π × 4 = 16π ≈ 50.2654825 against 4π × 8 = 32π ≈ 100.5309649 — exactly 1 : 2.',
              'Flesh: (4/3)π × 8 = 32π/3 ≈ 33.5103216 against (4/3)π × 16√2 = 64√2π/3 ≈ 94.7815027 — exactly 1 : 2√2.',
              'Hence radii 1 : √2 and volumes 1 : 2√2: half the skin buys only ≈ 0.3535534 of the flesh — a bit over a quarter.',
            ],
            answer: 'radii 1 : √2 (1.4142136); volumes 1 : 2√2 ≈ 1 : 2.8284271; witnessed by r = 2 and r = 2√2 (skins 16π : 32π, flesh 32π/3 : 64√2π/3).',
          },
          {
            q: 'A medicine capsule is a cylinder of radius 3 and length 10 with a hemisphere of radius 3 capping each end. Find its capacity, its surface area, and the cost of polishing the whole surface at ₹2 per cm².',
            solution: [
              'Capacity: cylinder π × 9 × 10 = 90π ≈ 282.7433388; the two caps make one whole sphere, 36π ≈ 113.0973355.',
              'V = 90π + 36π = 126π ≈ 395.8406744 — volume adds, nothing dies.',
              'Census: alive — the wall 2π × 3 × 10 = 60π ≈ 188.4955592 and the two domes together 4π × 9 = 36π ≈ 113.0973355; dead — two end discs and two cap flats.',
              'TSA = 60π + 36π = 96π ≈ 301.5928947.',
              'Polish cost = rate × area = 2 × 96π = 192π ≈ 603.1857895 rupees.',
              'Hence capacity 126π ≈ 395.8406744 cm³, surface 96π ≈ 301.5928947 cm², cost 192π ≈ 603.1857895.',
            ],
            answer: 'V = 126π ≈ 395.8406744; TSA = 96π ≈ 301.5928947; polish cost 192π ≈ 603.1857895.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research register (stated, not proved here): the band law says a band of a sphere of radius R cut by two parallel planes distance h apart has curved area 2πRh, wherever the band sits. Verify the law at its two endpoint cases, use it for a band of height 2 on a sphere of radius 5, and say whose proof is flagged.',
            solution: [
              'Endpoint 1: the whole sphere is the band of height h = 2R — area 2πR · 2R = 4πR², exactly the flagged skin formula.',
              'Endpoint 2: the hemisphere’s dome is the band of height h = R — area 2πR · R = 2πR², exactly the dome census of Section 3.',
              'Both endpoints agree with formulas this lesson already machine-verified; the law is consistent where we can check it exactly.',
              'The in-between case: sphere R = 5, band h = 2 → area 2π × 5 × 2 = 20π ≈ 62.8318531 — the same price whether the band hugs a pole or straddles the equator.',
              'The general “wherever it sits” is the part whose proof is one integral — flagged to Integral Calculus, as the book flags 4πR² itself.',
              'Hence 20π ≈ 62.8318531 for the R = 5, h = 2 band; endpoints verified, proof owned by Calculus.',
            ],
            answer: 'endpoints 4πR² (h = 2R) and 2πR² (h = R) both check; band R = 5, h = 2 → 20π ≈ 62.8318531; the general proof is flagged to Integral Calculus.',
          },
          {
            q: 'A solid sphere of radius 3 is dropped into a tank of base 20 × 20 that is FULL to the brim. The overflow is caught, then melted and recast as a cylinder of base radius 2. Find the overflow volume and the cylinder’s height — one chain, two machines.',
            solution: [
              'Machine 1, displacement at the brim: overflow = displaced flesh = (4/3)π × 27 = 36π ≈ 113.0973355.',
              'Machine 2, conservation: the cylinder holds the same flesh — π × 2² × h = 36π.',
              'Cancel π: 4h = 36, so h = 9 — exact, π gone.',
              'The chain: the ball’s flesh becomes water temporarily, then metal again — volume is the conserved currency at every step, which is why the final answer is exact.',
              'Hence overflow 36π ≈ 113.0973355 cm³ and cylinder height 9 cm EXACT.',
            ],
            answer: 'overflow = 36π ≈ 113.0973355 cm³; cylinder height h = 36π/4π = 9 cm EXACT — displacement feeding conservation.',
          },
        ] },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
