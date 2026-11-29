import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — slate family,       */
/* the triangle-centre chapter of the circle book)                     */
/* ------------------------------------------------------------------ */
const c78 = {
  ink: '#0f172a', // primary text — deep slate ink
  mid: '#334155', // mid slate — triangle edges, structure
  teal: '#475569', // captions, Euler line, secondary structure
  amber: '#d97706', // medians, centroid, incircle
  orange: '#ea580c', // accent — radii, highlights, excircles
  red: '#dc2626', // orthocentre, altitudes, marked points
  green: '#16a34a', // circumcentre, bisectors, the nine-point circle
  panel: '#e2e8f0', // slate tinted fill
  panel2: '#fef3c7', // amber tinted fill (inset)
  sep: '#cbd5e1', // light separators (panel frames)
  faint: '#94a3b8', // faint grids, ghost circles
  white: '#ffffff',
  paper: '#f8fafc',
}
const f78 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo78 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo78Txt = (
  x: number, y: number, s: string,
  size = 13, color = c78.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f78}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo78Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c78.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo78Dot = (x: number, y: number, color = c78.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo78Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo78RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c78.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo78Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const geo78Arrow = (
  x1: number, y1: number, x2: number, y2: number, color = c78.amber, w = 2,
  dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return geo78Line(x1, y1, x2, y2, color, w, dash) + geo78Head(x2, y2, a, color, 8)
}

const geo78Circ = (cx: number, cy: number, r: number, color = c78.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo78Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** equal-length tick marks across a point, drawn at angle ang (deg) */
const geo78Tick = (x: number, y: number, ang: number, color: string, n = 1, half = 5, gap = 6): string => {
  const a = (ang * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  let s = ''
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * gap
    s += geo78Line(x + ux * o - uy * half, y + uy * o + ux * half, x + ux * o + uy * half, y + uy * o - ux * half, color, 2.2)
  }
  return s
}

const geo78Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g78num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/* the shared witness window: math (x, y) sits at pixel (66 + 62x, 386 − 62y) */
const wpx = (x: number): number => 66 + 62 * x
const wpy = (y: number): number => 386 - 62 * y
/** faint integer grid over the witness window */
const geo78Grid = (): string => {
  let s = ''
  for (let x = 0; x <= 7; x++) s += geo78Line(wpx(x), wpy(0), wpx(x), wpy(4), c78.faint, 1.2)
  for (let y = 0; y <= 4; y++) s += geo78Line(wpx(0), wpy(y), wpx(7), wpy(y), c78.faint, 1.2)
  return s
}
/** the witness triangle edges */
const geo78Tri = (w = 3): string =>
  geo78Poly([[wpx(0), wpy(0)], [wpx(6), wpy(0)], [wpx(2), wpy(4)]], c78.paper, 0.5, c78.mid, w)
const A78: [number, number] = [wpx(0), wpy(0)], B78: [number, number] = [wpx(6), wpy(0)], C78: [number, number] = [wpx(2), wpy(4)]
const H78: [number, number] = [wpx(2), wpy(2)], O78: [number, number] = [wpx(3), wpy(1)], G78: [number, number] = [wpx(8 / 3), wpy(4 / 3)], N78: [number, number] = [wpx(2.5), wpy(1.5)]

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — three centres, one triangle (the assembly)         */
/* ------------------------------------------------------------------ */
const geo78ThreeCentres = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE WITNESS TRIANGLE: THREE CENTRES, ONE FIGURE', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Tri())
  // two altitudes (red dashed), two medians (amber dashed), two bisectors (green dashed)
  parts.push(geo78Line(B78[0], B78[1], wpx(1.2), wpy(2.4), c78.red, 2, '7 5'))
  parts.push(geo78Line(C78[0], C78[1], wpx(2), wpy(0), c78.red, 2, '7 5'))
  parts.push(geo78Line(B78[0], B78[1], wpx(1), wpy(2), c78.amber, 2, '7 5'))
  parts.push(geo78Line(C78[0], C78[1], wpx(3), wpy(0), c78.amber, 2, '7 5'))
  parts.push(geo78Line(wpx(3), wpy(0), wpx(3), 120, c78.green, 2, '7 5'))
  parts.push(geo78Line(wpx(0), wpy(3), wpx(5), wpy(0.5), c78.green, 2, '7 5'))
  // side-midpoint anchors (small ink dots)
  parts.push(geo78Dot(wpx(3), wpy(0), c78.mid, 3))
  parts.push(geo78Dot(wpx(4), wpy(2), c78.mid, 3))
  parts.push(geo78Dot(wpx(1), wpy(2), c78.mid, 3))
  // vertices + centres
  parts.push(geo78Dot(A78[0], A78[1], c78.ink, 4.5))
  parts.push(geo78Dot(B78[0], B78[1], c78.ink, 4.5))
  parts.push(geo78Dot(C78[0], C78[1], c78.ink, 4.5))
  parts.push(geo78Dot(H78[0], H78[1], c78.red, 5))
  parts.push(geo78Dot(G78[0], G78[1], c78.amber, 5))
  parts.push(geo78Dot(O78[0], O78[1], c78.green, 5))
  parts.push(geo78Txt(A78[0], 407, 'A', 12.5, c78.ink))
  parts.push(geo78Txt(B78[0], 407, 'B', 12.5, c78.ink))
  parts.push(geo78Txt(C78[0], 122, 'C', 12.5, c78.ink))
  parts.push(geo78Txt(200, 256, 'H', 12.5, c78.red, 'start', '700'))
  parts.push(geo78Txt(222, 308, 'G', 12.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(256, 334, 'O', 12.5, c78.green, 'start', '700'))
  // legend (one row under the grid — nothing strokes it)
  parts.push(geo78Txt(130, 436, 'altitudes: H (2, 2)', 11.5, c78.red, 'start'))
  parts.push(geo78Txt(300, 436, 'medians: G (8/3, 4/3)', 11.5, c78.amber, 'start'))
  parts.push(geo78Txt(470, 436, 'bisectors: O (3, 1)', 11.5, c78.green, 'start'))
  parts.push(geo78Txt(320, 458, 'two lines per family locate the centre; the third is forced to follow', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the altitude computation: slopes, feet, H          */
/* ------------------------------------------------------------------ */
const geo78Altitudes = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE ALTITUDE MACHINE: TWO SLOPES, ONE INTERSECTION', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Tri())
  parts.push(geo78Line(B78[0], B78[1], wpx(1.2), wpy(2.4), c78.red, 2.2, '7 5'))
  parts.push(geo78Line(C78[0], C78[1], wpx(2), wpy(0), c78.red, 2.2, '7 5'))
  parts.push(geo78Dot(wpx(1.2), wpy(2.4), c78.amber, 4))
  parts.push(geo78Dot(wpx(2), wpy(0), c78.amber, 4))
  parts.push(geo78Dot(H78[0], H78[1], c78.red, 5))
  // right-angle marks: at the foot on AB, at the foot on AC, at H
  parts.push(geo78RA(wpx(2), wpy(0), 1, 0, 0, -1, 13, c78.red))
  parts.push(geo78RA(wpx(1.2), wpy(2.4), 0.8944, 0.4472, -0.4472, 0.8944, 13, c78.red))
  parts.push(geo78RA(H78[0], H78[1], 0, 1, 0.8944, 0.4472, 13, c78.red))
  parts.push(geo78Txt(A78[0], 407, 'A (0, 0)', 12, c78.ink))
  parts.push(geo78Txt(B78[0], 407, 'B (6, 0)', 12, c78.ink))
  parts.push(geo78Txt(C78[0], 122, 'C (2, 4)', 12, c78.ink))
  parts.push(geo78Txt(110, 218, 'AC: slope 2', 11.5, c78.amber, 'end'))
  parts.push(geo78Txt(128, 252, 'foot (1.2, 2.4)', 11.5, c78.amber, 'end'))
  parts.push(geo78Txt(340, 352, 'slope −1/2', 11.5, c78.red, 'end'))
  parts.push(geo78Txt(184, 300, 'x = 2', 11.5, c78.red, 'end'))
  parts.push(geo78Txt(186, 338, 'from C', 11.5, c78.red, 'end'))
  parts.push(geo78Txt(200, 256, 'H (2, 2)', 11.5, c78.red, 'start', '700'))
  parts.push(geo78Txt(320, 456, 'AC has slope 2 so the altitude from B has slope −1/2;', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'AB is horizontal so the altitude from C is x = 2; they meet at H (2, 2)', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the circumcentre: bisectors and R = √10            */
/* ------------------------------------------------------------------ */
const geo78Circum = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE CIRCUMCENTRE: THE BISECTORS MEET WHERE THE DISTANCES AGREE', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Tri())
  // the circumcircle through A, B, C (top arc drawn; radius √10 × 62 = 196.1)
  parts.push(geo78Arc(O78[0], O78[1], Math.sqrt(10) * 62, 2.8198, 6.6042, c78.faint, 2))
  parts.push(geo78Line(wpx(3), wpy(0), wpx(3), 120, c78.green, 2.2, '7 5'))
  parts.push(geo78Line(wpx(0), wpy(3), wpx(5), wpy(0.5), c78.green, 2.2, '7 5'))
  parts.push(geo78RA(wpx(3), wpy(0), 1, 0, 0, -1, 12, c78.green))
  parts.push(geo78RA(wpx(1), wpy(2), 0.4472, -0.8944, 0.8944, 0.4472, 12, c78.green))
  // the three radii
  parts.push(geo78Line(O78[0], O78[1], A78[0], A78[1], c78.orange, 2))
  parts.push(geo78Line(O78[0], O78[1], B78[0], B78[1], c78.orange, 2))
  parts.push(geo78Line(O78[0], O78[1], C78[0], C78[1], c78.orange, 2))
  parts.push(geo78Dot(A78[0], A78[1], c78.ink, 4.5))
  parts.push(geo78Dot(B78[0], B78[1], c78.ink, 4.5))
  parts.push(geo78Dot(C78[0], C78[1], c78.ink, 4.5))
  parts.push(geo78Dot(O78[0], O78[1], c78.green, 5))
  parts.push(geo78Txt(A78[0], 407, 'A', 12.5, c78.ink))
  parts.push(geo78Txt(B78[0], 407, 'B', 12.5, c78.ink))
  parts.push(geo78Txt(C78[0], 122, 'C', 12.5, c78.ink))
  parts.push(geo78Txt(240, 314, 'O (3, 1)', 11.5, c78.green, 'end', '700'))
  parts.push(geo78Txt(146, 346, '√10', 11.5, c78.orange, 'end'))
  parts.push(geo78Txt(340, 372, '√10', 11.5, c78.orange, 'middle'))
  parts.push(geo78Txt(208, 224, '√10', 11.5, c78.orange, 'end'))
  parts.push(geo78Txt(320, 456, 'the bisector of AB (x = 3) and of AC (through (1, 2), slope −1/2)', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'meet at O (3, 1); OA = OB = OC = √10 ≈ 3.1622777', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — Euler's line: collinear, ratio 1 : 2               */
/* ------------------------------------------------------------------ */
const geo78EulerLine = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'EULER\u2019S LINE: O, G, H ON ONE LINE, THE RATIO 1 : 2', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Poly([A78, B78, C78], c78.paper, 0.4, c78.faint, 2))
  // the Euler line y = −x + 4, from (−0.6, 4.6) to (5, −1)
  parts.push(geo78Line(wpx(-0.6), wpy(4.6), wpx(5), wpy(-1), c78.teal, 2.5))
  // the two vectors and the ratio ticks
  parts.push(geo78Arrow(O78[0], O78[1], G78[0], G78[1], c78.amber, 2.2))
  parts.push(geo78Arrow(G78[0], G78[1], H78[0], H78[1], c78.red, 2.2))
  parts.push(geo78Tick(241.7, 313.7, 135, c78.amber, 1, 5, 6))
  parts.push(geo78Tick(210.7, 282.7, 135, c78.red, 2, 5, 6))
  parts.push(geo78Dot(H78[0], H78[1], c78.red, 5))
  parts.push(geo78Dot(G78[0], G78[1], c78.amber, 5))
  parts.push(geo78Dot(O78[0], O78[1], c78.green, 5))
  parts.push(geo78Dot(N78[0], N78[1], c78.ink, 3.5))
  parts.push(geo78Txt(262, 330, 'O', 12.5, c78.green, 'start', '700'))
  parts.push(geo78Txt(218, 306, 'G', 12.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(200, 256, 'H', 12.5, c78.red, 'start', '700'))
  parts.push(geo78Txt(232, 292, 'N', 12, c78.ink, 'start', '700'))
  parts.push(geo78Txt(268, 358, 'OG = (−1/3, 1/3)', 11.5, c78.amber, 'end'))
  parts.push(geo78Txt(196, 240, 'GH = (−2/3, 2/3) = 2 × OG', 11.5, c78.red, 'start'))
  parts.push(geo78Txt(248, 310, '1', 11.5, c78.amber, 'start'))
  parts.push(geo78Txt(216, 278, '2', 11.5, c78.red, 'start'))
  parts.push(geo78Txt(320, 458, 'OG = (−1/3, 1/3), GH = (−2/3, 2/3) = 2 × OG — the ratio 1 : 2, with N waiting', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the vector identity H = 3G − 2O                    */
/* ------------------------------------------------------------------ */
const geo78Vector = (aria: string): string => {
  const parts: string[] = []
  const u = 52, ox = 58, oy = 420
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'THE VECTOR IDENTITY: H = 3G − 2O', 13, c78.ink, 'middle', '700'))
  for (let x = 0; x <= 8; x++) parts.push(geo78Line(px(x), py(0), px(x), py(4.5), c78.faint, 1.2))
  for (let y = 0; y <= 4; y++) parts.push(geo78Line(px(0), py(y), px(8.5), py(y), c78.faint, 1.2))
  parts.push(geo78Arrow(px(0), py(0), px(3), py(1), c78.green, 2.4))
  parts.push(geo78Arrow(px(0), py(0), px(8), py(4), c78.amber, 2, '6 4'))
  parts.push(geo78Arrow(px(0), py(0), px(2), py(2), c78.red, 2.4))
  parts.push(geo78Arrow(px(8), py(4), px(2), py(2), c78.red, 2, '6 4'))
  parts.push(geo78Dot(px(3), py(1), c78.green, 5))
  parts.push(geo78Dot(px(8 / 3), py(4 / 3), c78.amber, 5))
  parts.push(geo78Dot(px(2), py(2), c78.red, 5))
  parts.push(geo78Dot(px(6), py(2), c78.teal, 4))
  parts.push(geo78Dot(px(8), py(4), c78.amber, 4))
  parts.push(geo78Txt(222, 372, 'O', 12.5, c78.green, 'start', '700'))
  parts.push(geo78Txt(188, 344, 'G', 12.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(160, 306, 'H', 12.5, c78.red, 'end', '700'))
  parts.push(geo78Txt(214, 392, 'O (3, 1)', 11.5, c78.green))
  parts.push(geo78Txt(376, 312, '2O (6, 2)', 11.5, c78.teal, 'start'))
  parts.push(geo78Txt(480, 200, '3G (8, 4)', 11.5, c78.amber, 'start'))
  parts.push(geo78Txt(306, 250, '−2o', 11.5, c78.red))
  parts.push(geo78Txt(486, 244, 'o = (3, 1)', 11.5, c78.green, 'start'))
  parts.push(geo78Txt(486, 264, 'g = (8/3, 4/3)', 11.5, c78.amber, 'start'))
  parts.push(geo78Txt(486, 284, 'h = (2, 2)', 11.5, c78.red, 'start'))
  parts.push(geo78Txt(486, 304, '3g − 2o = h', 11.5, c78.ink, 'start', '700'))
  parts.push(geo78Txt(320, 458, '3g = (8, 4); subtract 2o = (6, 2) and you land on h = (2, 2): H = 3G − 2O', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the nine points, three families                    */
/* ------------------------------------------------------------------ */
const geo78NinePoints = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE NINE POINTS: THREE FAMILIES, ONE TRIANGLE', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Tri())
  // the nine-point circle preview (dashed green)
  parts.push(geo78Circ(N78[0], N78[1], (Math.sqrt(10) / 2) * 62, c78.green, 2, '5 5'))
  // side midpoints (red)
  parts.push(geo78Dot(wpx(3), wpy(0), c78.red, 4.5))
  parts.push(geo78Dot(wpx(4), wpy(2), c78.red, 4.5))
  parts.push(geo78Dot(wpx(1), wpy(2), c78.red, 4.5))
  // altitude feet (amber)
  parts.push(geo78Dot(wpx(2), wpy(0), c78.amber, 4.5))
  parts.push(geo78Dot(wpx(1.2), wpy(2.4), c78.amber, 4.5))
  parts.push(geo78Dot(wpx(3), wpy(3), c78.amber, 4.5))
  // Euler midpoints (green)
  parts.push(geo78Dot(wpx(1), wpy(1), c78.green, 4.5))
  parts.push(geo78Dot(wpx(4), wpy(1), c78.green, 4.5))
  parts.push(geo78Dot(wpx(2), wpy(3), c78.green, 4.5))
  parts.push(geo78Dot(A78[0], A78[1], c78.ink, 4.5))
  parts.push(geo78Dot(B78[0], B78[1], c78.ink, 4.5))
  parts.push(geo78Dot(C78[0], C78[1], c78.ink, 4.5))
  parts.push(geo78Txt(A78[0], 407, 'A', 12.5, c78.ink))
  parts.push(geo78Txt(B78[0], 407, 'B', 12.5, c78.ink))
  parts.push(geo78Txt(C78[0], 122, 'C', 12.5, c78.ink))
  parts.push(geo78Txt(258, 404, 'S (3, 0)', 11, c78.red, 'start'))
  parts.push(geo78Txt(322, 254, 'S (4, 2)', 11, c78.red, 'start'))
  parts.push(geo78Txt(120, 254, 'S (1, 2)', 11, c78.red, 'end'))
  parts.push(geo78Txt(184, 404, 'F (2, 0)', 11, c78.amber, 'end'))
  parts.push(geo78Txt(132, 228, 'F (1.2, 2.4)', 11, c78.amber, 'end'))
  parts.push(geo78Txt(258, 192, 'F (3, 3)', 11, c78.amber, 'start'))
  parts.push(geo78Txt(140, 306, 'E (1, 1)', 11, c78.green))
  parts.push(geo78Txt(318, 346, 'E (4, 1)', 11, c78.green, 'start'))
  parts.push(geo78Txt(200, 186, 'E (2, 3)', 11, c78.green))
  // legend
  parts.push(geo78Dot(472, 136, c78.red, 4))
  parts.push(geo78Txt(486, 140, 'side midpoints', 11.5, c78.red, 'start'))
  parts.push(geo78Dot(472, 160, c78.amber, 4))
  parts.push(geo78Txt(486, 164, 'altitude feet', 11.5, c78.amber, 'start'))
  parts.push(geo78Dot(472, 184, c78.green, 4))
  parts.push(geo78Txt(486, 188, 'Euler midpoints', 11.5, c78.green, 'start'))
  parts.push(geo78Txt(486, 208, '(midpoints to H)', 11, c78.teal, 'start'))
  parts.push(geo78Txt(320, 456, 'all nine points in place — the dashed circle they share', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'is the nine-point circle: centre N (2.5, 1.5), radius √10/2 ≈ 1.5811388', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the nine-point circle: R/2 vs R                    */
/* ------------------------------------------------------------------ */
const geo78NPCircle = (aria: string): string => {
  const parts: string[] = []
  const u = 58, ox = 60, oy = 295
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'THE NINE-POINT CIRCLE: RADIUS R/2, CENTRE THE MIDPOINT OF OH', 13, c78.ink, 'middle', '700'))
  for (let x = 0; x <= 6; x++) parts.push(geo78Line(px(x), py(-2.2), px(x), py(4.2), c78.faint, 1.2))
  for (let y = -2; y <= 4; y++) parts.push(geo78Line(px(0), py(y), px(6), py(y), c78.faint, 1.2))
  parts.push(geo78Poly([[px(0), py(0)], [px(6), py(0)], [px(2), py(4)]], c78.paper, 0.4, c78.mid, 2.5))
  parts.push(geo78Circ(px(3), py(1), Math.sqrt(10) * u, c78.faint, 2, '6 5'))
  parts.push(geo78Circ(px(2.5), py(1.5), (Math.sqrt(10) / 2) * u, c78.green, 2.6))
  parts.push(geo78Line(px(3), py(1), px(6), py(0), c78.orange, 2))
  parts.push(geo78Line(px(2.5), py(1.5), px(4), py(2), c78.green, 2))
  // the nine points
  const S: Array<[number, number]> = [[3, 0], [4, 2], [1, 2]]
  const F: Array<[number, number]> = [[2, 0], [1.2, 2.4], [3, 3]]
  const E: Array<[number, number]> = [[1, 1], [4, 1], [2, 3]]
  S.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.red, 4)))
  F.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.amber, 4)))
  E.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.green, 4)))
  parts.push(geo78Dot(px(0), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(6), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(2), py(4), c78.ink, 4.5))
  parts.push(geo78Dot(px(2), py(2), c78.red, 5))
  parts.push(geo78Dot(px(3), py(1), c78.green, 5))
  parts.push(geo78Dot(px(2.5), py(1.5), c78.ink, 5))
  parts.push(geo78Txt(px(0), py(0) + 18, 'A', 12, c78.ink))
  parts.push(geo78Txt(px(6), py(0) + 18, 'B', 12, c78.ink))
  parts.push(geo78Txt(px(2), py(4) - 14, 'C', 12, c78.ink))
  parts.push(geo78Txt(164, 174, 'H', 12.5, c78.red, 'end', '700'))
  parts.push(geo78Txt(244, 250, 'O', 12.5, c78.green, 'start', '700'))
  parts.push(geo78Txt(196, 202, 'N', 12.5, c78.ink, 'end', '700'))
  parts.push(geo78Txt(320, 246, 'R = √10', 11.5, c78.orange, 'start'))
  parts.push(geo78Txt(246, 170, 'R/2 = √10/2', 11.5, c78.green, 'start'))
  parts.push(geo78Txt(320, 458, 'centre N (2.5, 1.5), the midpoint of OH; radius √10/2 ≈ 1.5811388 = R/2', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the homothety proof: two images, one circle        */
/* ------------------------------------------------------------------ */
const geo78Homothety = (aria: string): string => {
  const parts: string[] = []
  const u = 58, ox = 60, oy = 295
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'THE HOMOTHETY PROOF: TWO SCALED COPIES, ONE CIRCLE', 13, c78.ink, 'middle', '700'))
  for (let x = 0; x <= 6; x++) parts.push(geo78Line(px(x), py(-2.2), px(x), py(4.2), c78.faint, 1.2))
  for (let y = -2; y <= 4; y++) parts.push(geo78Line(px(0), py(y), px(6), py(y), c78.faint, 1.2))
  parts.push(geo78Poly([[px(0), py(0)], [px(6), py(0)], [px(2), py(4)]], c78.paper, 0.4, c78.mid, 2.5))
  parts.push(geo78Circ(px(3), py(1), Math.sqrt(10) * u, c78.faint, 2, '6 5'))
  parts.push(geo78Circ(px(2.5), py(1.5), (Math.sqrt(10) / 2) * u, c78.green, 2.6))
  // rays from H to the vertices, with the Euler midpoints as images
  parts.push(geo78Line(px(2), py(2), px(0), py(0), c78.red, 1.8, '5 4'))
  parts.push(geo78Line(px(2), py(2), px(6), py(0), c78.red, 1.8, '5 4'))
  parts.push(geo78Line(px(2), py(2), px(2), py(4), c78.red, 1.8, '5 4'))
  parts.push(geo78Dot(px(1), py(1), c78.green, 4))
  parts.push(geo78Dot(px(4), py(1), c78.green, 4))
  parts.push(geo78Dot(px(2), py(3), c78.green, 4))
  // one G-homothety representative: A lands on the midpoint of BC
  parts.push(geo78Arrow(px(2.5), py(1.5), px(4), py(2), c78.amber, 2))
  parts.push(geo78Dot(px(4), py(2), c78.red, 4))
  parts.push(geo78Dot(px(0), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(6), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(2), py(4), c78.ink, 4.5))
  parts.push(geo78Dot(px(2), py(2), c78.red, 5))
  parts.push(geo78Dot(px(2.5), py(1.5), c78.amber, 5))
  parts.push(geo78Txt(164, 174, 'H', 12.5, c78.red, 'end', '700'))
  parts.push(geo78Txt(196, 204, 'G', 12.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(184, 116, 'image of C', 11, c78.green, 'start'))
  parts.push(geo78Txt(98, 254, 'image of A', 11, c78.green, 'end'))
  parts.push(geo78Txt(324, 236, 'image of B', 11, c78.green, 'start'))
  parts.push(geo78Txt(184, 172, 'H, scale 1/2', 11, c78.red, 'start'))
  parts.push(geo78Txt(250, 186, 'scale −1/2', 11, c78.amber, 'start'))
  parts.push(geo78Txt(320, 456, 'homothety H scale 1/2 → the Euler-midpoint circle; homothety G scale −1/2 →', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'the side-midpoint circle — 3G = H + 2O makes the two images ONE circle', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the generalization register: three panels          */
/* ------------------------------------------------------------------ */
const geo78Panels = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE GENERALIZATION REGISTER: THE SAME MACHINE, RERUN', 13, c78.ink, 'middle', '700'))
  const frame = (x: number): string =>
    `<rect x="${x}" y="58" width="186" height="346" fill="${c78.paper}" stroke="${c78.sep}" stroke-width="1.5"/>`
  parts.push(frame(16), frame(226), frame(436))
  parts.push(geo78Txt(109, 48, '1. ANOTHER TRIANGLE', 11.5, c78.ink, 'middle', '700'))
  parts.push(geo78Txt(319, 48, '2. THE EQUILATERAL', 11.5, c78.ink, 'middle', '700'))
  parts.push(geo78Txt(529, 48, '3. THE RIGHT TRIANGLE', 11.5, c78.ink, 'middle', '700'))
  // panel 1: A(0,0), B(4,0), C(1,3) — u = 34, ox = 36, oy = 330
  {
    const px = (x: number): number => 36 + x * 34
    const py = (y: number): number => 330 - y * 34
    parts.push(geo78Poly([[px(0), py(0)], [px(4), py(0)], [px(1), py(3)]], c78.panel, 0.5, c78.mid, 2))
    parts.push(geo78Line(19, py(1), 196, py(1), c78.teal, 2))
    parts.push(geo78Circ(px(1.5), py(1), (Math.sqrt(5) / 2) * 34, c78.green, 2))
    const S: Array<[number, number]> = [[2, 0], [2.5, 1.5], [0.5, 1.5]]
    const F: Array<[number, number]> = [[1, 0], [0.4, 1.2], [2, 2]]
    const E: Array<[number, number]> = [[0.5, 0.5], [2.5, 0.5], [1, 2]]
    S.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.red, 2.8)))
    F.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.amber, 2.8)))
    E.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.green, 2.8)))
    parts.push(geo78Dot(px(1), py(1), c78.red, 3.5))
    parts.push(geo78Dot(px(1.5), py(1), c78.ink, 3.5))
    parts.push(geo78Dot(px(2), py(1), c78.green, 3.5))
    parts.push(geo78Tick(px(5 / 3), py(1), 90, c78.amber, 1, 5, 6))
    parts.push(geo78Txt(62, 288, 'H', 11.5, c78.red, 'end', '700'))
    parts.push(geo78Txt(84, 284, 'N', 11.5, c78.ink, 'end', '700'))
    parts.push(geo78Txt(108, 314, 'O', 11.5, c78.green, 'start', '700'))
    parts.push(geo78Txt(109, 414, 'A(0,0), B(4,0), C(1,3)', 11.5, c78.ink))
    parts.push(geo78Txt(109, 430, 'R = √5, nine-point R/2', 11.5, c78.teal))
  }
  // panel 2: the equilateral collapse A(0,0), B(2,0), C(1,√3) — u = 62, ox = 257, oy = 320
  {
    const px = (x: number): number => 257 + x * 62
    const py = (y: number): number => 320 - y * 62
    const s3 = Math.sqrt(3)
    parts.push(geo78Poly([[px(0), py(0)], [px(2), py(0)], [px(1), py(s3)]], c78.panel, 0.5, c78.mid, 2))
    parts.push(geo78Circ(px(1), py(s3 / 3), (1 / s3) * 62, c78.green, 2))
    // feet coincide with side midpoints: amber under red
    const SA: Array<[number, number]> = [[1, 0], [1.5, s3 / 2], [0.5, s3 / 2]]
    SA.forEach((p) => {
      parts.push(geo78Dot(px(p[0]), py(p[1]), c78.amber, 4))
      parts.push(geo78Dot(px(p[0]), py(p[1]), c78.red, 2.5))
    })
    const E: Array<[number, number]> = [[0.5, s3 / 6], [1.5, s3 / 6], [1, 2 * s3 / 3]]
    E.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.green, 3)))
    parts.push(geo78Dot(px(1), py(s3 / 3), c78.red, 4))
    parts.push(geo78Txt(319, 338, 'O = G = H', 11, c78.red, 'middle', '700'))
    parts.push(geo78Txt(319, 414, 'equilateral: O = G = H', 11.5, c78.ink))
    parts.push(geo78Txt(319, 430, 'the Euler line shrinks', 11.5, c78.teal))
  }
  // panel 3: the right triangle A(0,0), B(4,0), C(0,3) — u = 34, ox = 446, oy = 330
  {
    const px = (x: number): number => 446 + x * 34
    const py = (y: number): number => 330 - y * 34
    parts.push(geo78Poly([[px(0), py(0)], [px(4), py(0)], [px(0), py(3)]], c78.panel, 0.5, c78.mid, 2))
    parts.push(geo78RA(px(0), py(0), 1, 0, 0, -1, 12, c78.ink))
    parts.push(geo78Line(px(0), py(0), 580, 229.5, c78.teal, 2))
    parts.push(geo78Circ(px(1), py(0.75), 1.25 * 34, c78.green, 2))
    parts.push(geo78Dot(px(2), py(0), c78.red, 2.8))
    parts.push(geo78Dot(px(2), py(1.5), c78.green, 4))
    parts.push(geo78Dot(px(2), py(1.5), c78.red, 2.5))
    parts.push(geo78Dot(px(0), py(1.5), c78.green, 4))
    parts.push(geo78Dot(px(0), py(1.5), c78.red, 2.5))
    parts.push(geo78Dot(px(1.44), py(1.92), c78.amber, 2.8))
    parts.push(geo78Dot(px(0), py(0), c78.red, 4))
    parts.push(geo78Dot(px(0), py(0), c78.green, 2.5))
    parts.push(geo78Dot(px(4 / 3), py(1), c78.amber, 3))
    parts.push(geo78Dot(px(1), py(0.75), c78.ink, 3.5))
    parts.push(geo78Txt(440, 344, 'H = A', 11.5, c78.red, 'end', '700'))
    parts.push(geo78Txt(472, 300, 'N', 11.5, c78.ink, 'end', '700'))
    parts.push(geo78Txt(524, 274, 'O', 11.5, c78.green, 'start', '700'))
    parts.push(geo78Txt(529, 414, 'right angle at A: H = A', 11.5, c78.ink))
    parts.push(geo78Txt(529, 430, 'five distinct nine points', 11.5, c78.teal))
  }
  parts.push(geo78Txt(320, 448, 'nothing was special about the witness:', 12, c78.teal))
  parts.push(geo78Txt(320, 462, 'every triangle owns its Euler line and its nine-point circle', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F10 — Feuerbach: stated, witnessed, deferred            */
/* ------------------------------------------------------------------ */
const geo78Feuerbach = (aria: string): string => {
  const parts: string[] = []
  const u = 27, ox = 170, oy = 310
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'FEUERBACH\u2019S THEOREM: STATED HERE, WITNESSED HERE, PROVED LATER', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Poly([[px(0), py(0)], [px(6), py(0)], [px(2), py(4)]], c78.paper, 0.5, c78.mid, 2))
  // incircle, nine-point circle, three excircles
  parts.push(geo78Circ(px(8.0645), py(4.9841), 4.9841 * u, c78.orange, 2, '6 5'))
  parts.push(geo78Circ(px(-2.0645), py(3.3404), 3.3404 * u, c78.orange, 2, '6 5'))
  parts.push(geo78Circ(px(3.5924), py(-5.8126), 5.8126 * u, c78.orange, 2, '6 5'))
  parts.push(geo78Circ(px(2.4076), py(1.4880), 1.4880 * u, c78.amber, 2.2))
  parts.push(geo78Circ(px(2.5), py(1.5), (Math.sqrt(10) / 2) * u, c78.green, 2.6))
  // tangency points
  parts.push(geo78Dot(px(0.932), py(1.296), c78.red, 3.5))
  parts.push(geo78Dot(px(3.8401), py(2.3391), c78.red, 3))
  parts.push(geo78Dot(px(1.0336), py(2.0913), c78.red, 3))
  parts.push(geo78Dot(px(2.7336), py(-0.0638), c78.red, 3))
  parts.push(geo78Dot(px(2.5), py(1.5), c78.ink, 4))
  parts.push(geo78Txt(162, 326, 'A', 12, c78.ink))
  parts.push(geo78Txt(340, 326, 'B', 12, c78.ink))
  parts.push(geo78Txt(224, 188, 'C', 12, c78.ink))
  parts.push(geo78Txt(280, 226, 'nine-point circle', 11.5, c78.green, 'start'))
  parts.push(geo78Txt(204, 304, 'incircle', 11.5, c78.amber, 'start'))
  parts.push(geo78Txt(420, 140, 'A-excircle', 11.5, c78.orange, 'start'))
  parts.push(geo78Txt(30, 150, 'B-excircle', 11.5, c78.orange, 'start'))
  parts.push(geo78Txt(300, 440, 'C-excircle', 11.5, c78.orange, 'start'))
  parts.push(geo78Txt(188, 268, 'F', 12, c78.red, 'end', '700'))
  parts.push(geo78Txt(244, 262, 'N', 12, c78.ink, 'start', '700'))
  // the ×8 zoom inset on the tangency
  parts.push(`<rect x="470" y="150" width="160" height="130" fill="${c78.panel2}" stroke="${c78.sep}" stroke-width="1.5"/>`)
  parts.push(geo78Txt(550, 166, '×8 zoom at F', 11, c78.ink, 'middle', '700'))
  parts.push(geo78Arc(722.5, 192.6, 173.9, 3.06, 4.79, c78.green, 2.2))
  parts.push(geo78Arc(712.3, 193.9, 163.7, 3.05, 4.8, c78.amber, 2))
  parts.push(geo78Dot(550, 215, c78.red, 3.5))
  parts.push(geo78Txt(478, 186, 'nine-point', 11, c78.green, 'start'))
  parts.push(geo78Txt(478, 200, 'circle', 11, c78.green, 'start'))
  parts.push(geo78Txt(478, 262, 'incircle', 11, c78.amber, 'start'))
  parts.push(geo78Txt(544, 240, 'the Feuerbach point', 11, c78.ink, 'end'))
  parts.push(geo78Txt(320, 452, 'Feuerbach (stated, proved in the trigonometry book): the nine-point circle', 12, c78.teal))
  parts.push(geo78Txt(320, 466, 'touches the incircle at F and all three excircles: |NI| = R/2 − r, witnessed', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the find-the-centres drill (right triangle)    */
/* ------------------------------------------------------------------ */
const geo78SolCentres = (aria: string): string => {
  const parts: string[] = []
  const u = 58, ox = 60, oy = 415
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'THE DRILL: FOUR CENTRES ON THE RIGHT TRIANGLE A(0,0), B(6,0), C(0,4)', 13, c78.ink, 'middle', '700'))
  for (let x = 0; x <= 6; x++) parts.push(geo78Line(px(x), py(-0.8), px(x), py(4.5), c78.faint, 1.2))
  for (let y = -0.5; y <= 4; y++) parts.push(geo78Line(px(0), py(y), px(6), py(y), c78.faint, 1.2))
  parts.push(geo78Poly([[px(0), py(0)], [px(6), py(0)], [px(0), py(4)]], c78.paper, 0.5, c78.mid, 2.6))
  parts.push(geo78RA(px(0), py(0), 1, 0, 0, -1, 14, c78.ink))
  parts.push(geo78Line(px(0), py(0), px(3), py(2), c78.amber, 2, '7 5'))
  parts.push(geo78Line(px(0), py(0), px(24 / 13), py(36 / 13), c78.red, 2, '7 5'))
  parts.push(geo78Circ(px(1.5), py(1), (Math.sqrt(13) / 2) * u, c78.green, 2.4))
  parts.push(geo78Dot(px(3), py(0), c78.red, 4))
  parts.push(geo78Dot(px(0), py(2), c78.red, 4))
  parts.push(geo78Dot(px(24 / 13), py(36 / 13), c78.amber, 4))
  parts.push(geo78Dot(px(0), py(0), c78.red, 5))
  parts.push(geo78Dot(px(3), py(2), c78.green, 5))
  parts.push(geo78Dot(px(2), py(4 / 3), c78.amber, 5))
  parts.push(geo78Dot(px(1.5), py(1), c78.ink, 5))
  parts.push(geo78Txt(66, 437, 'A = H (0, 0)', 11.5, c78.red, 'start', '700'))
  parts.push(geo78Txt(408, 437, 'B (6, 0)', 12, c78.ink))
  parts.push(geo78Txt(68, 176, 'C (0, 4)', 12, c78.ink, 'start'))
  parts.push(geo78Txt(244, 258, 'O (3, 2)', 11.5, c78.green, 'start', '700'))
  parts.push(geo78Txt(168, 354, 'G (2, 4/3)', 11.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(120, 380, 'N (1.5, 1)', 11.5, c78.ink, 'middle', '700'))
  parts.push(geo78Txt(174, 204, '(24/13, 36/13)', 11, c78.amber, 'start'))
  parts.push(geo78Txt(320, 452, 'H at the right angle, O the hypotenuse midpoint (3, 2), G the average (2, 4/3),', 12, c78.teal))
  parts.push(geo78Txt(320, 466, 'N = (1.5, 1); the circle of radius √13/2 ≈ 1.8027756 carries the nine points', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the Euler-ratio chase                          */
/* ------------------------------------------------------------------ */
const geo78SolEuler = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo78Txt(320, 22, 'THE RATIO CHASE ON THE WITNESS: FOUR DISTANCES, ONE LINE', 13, c78.ink, 'middle', '700'))
  parts.push(geo78Grid())
  parts.push(geo78Line(wpx(-0.6), wpy(4.6), wpx(5), wpy(-1), c78.teal, 2.5))
  parts.push(geo78Arrow(O78[0], O78[1], G78[0], G78[1], c78.amber, 2.2))
  parts.push(geo78Arrow(G78[0], G78[1], H78[0], H78[1], c78.red, 2.2))
  parts.push(geo78Tick(241.7, 313.7, 135, c78.amber, 1, 5, 6))
  parts.push(geo78Tick(210.7, 282.7, 135, c78.red, 2, 5, 6))
  parts.push(geo78Dot(H78[0], H78[1], c78.red, 5))
  parts.push(geo78Dot(G78[0], G78[1], c78.amber, 5))
  parts.push(geo78Dot(O78[0], O78[1], c78.green, 5))
  parts.push(geo78Dot(N78[0], N78[1], c78.ink, 3.5))
  parts.push(geo78Txt(262, 330, 'O', 12.5, c78.green, 'start', '700'))
  parts.push(geo78Txt(218, 306, 'G', 12.5, c78.amber, 'end', '700'))
  parts.push(geo78Txt(200, 256, 'H', 12.5, c78.red, 'start', '700'))
  parts.push(geo78Txt(232, 292, 'N', 12, c78.ink, 'start', '700'))
  parts.push(geo78Txt(268, 358, '|OG| = √2/3', 11.5, c78.amber, 'end'))
  parts.push(geo78Txt(196, 240, '|GH| = 2√2/3', 11.5, c78.red, 'start'))
  parts.push(geo78Txt(312, 420, '|OH| = √2 ≈ 1.4142', 11.5, c78.ink, 'end'))
  parts.push(geo78Txt(150, 300, '|GN| = √2/6', 11.5, c78.ink, 'end'))
  parts.push(geo78Txt(320, 456, 'the ratio chase: |OG| = √2/3 ≈ 0.4714045 and |GH| = 2√2/3 ≈ 0.9428090 —', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'exactly 1 : 2; |OH| = √2 ≈ 1.4142136 = 3|OG| and |GN| = √2/6 ≈ 0.2357023', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the second-triangle census                     */
/* ------------------------------------------------------------------ */
const geo78SolSecond = (aria: string): string => {
  const parts: string[] = []
  const u = 72, ox = 60, oy = 408
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo78Txt(320, 22, 'THE SECOND TRIANGLE, FULLY SOLVED: A(0,0), B(4,0), C(1,3)', 13, c78.ink, 'middle', '700'))
  for (let x = 0; x <= 4; x++) parts.push(geo78Line(px(x), py(-0.8), px(x), py(3.5), c78.faint, 1.2))
  for (let y = -0.5; y <= 3; y++) parts.push(geo78Line(px(0), py(y), px(4.5), py(y), c78.faint, 1.2))
  parts.push(geo78Poly([[px(0), py(0)], [px(4), py(0)], [px(1), py(3)]], c78.paper, 0.5, c78.mid, 2.5))
  parts.push(geo78Line(24, py(1), 398, py(1), c78.teal, 2, '7 5'))
  parts.push(geo78Circ(px(1.5), py(1), (Math.sqrt(5) / 2) * u, c78.green, 2.4))
  const S: Array<[number, number]> = [[2, 0], [2.5, 1.5], [0.5, 1.5]]
  const F: Array<[number, number]> = [[1, 0], [0.4, 1.2], [2, 2]]
  const E: Array<[number, number]> = [[0.5, 0.5], [2.5, 0.5], [1, 2]]
  S.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.red, 3.5)))
  F.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.amber, 3.5)))
  E.forEach((p) => parts.push(geo78Dot(px(p[0]), py(p[1]), c78.green, 3.5)))
  parts.push(geo78Dot(px(1), py(1), c78.red, 4))
  parts.push(geo78Dot(px(5 / 3), py(1), c78.amber, 3))
  parts.push(geo78Dot(px(1.5), py(1), c78.ink, 3))
  parts.push(geo78Dot(px(2), py(1), c78.green, 4))
  parts.push(geo78Dot(px(0), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(4), py(0), c78.ink, 4.5))
  parts.push(geo78Dot(px(1), py(3), c78.ink, 4.5))
  parts.push(geo78Txt(60, 428, 'A (0, 0)', 11.5, c78.ink))
  parts.push(geo78Txt(348, 428, 'B (4, 0)', 11.5, c78.ink))
  parts.push(geo78Txt(132, 176, 'C (1, 3)', 11.5, c78.ink))
  parts.push(geo78Txt(138, 326, 'H (1, 1)', 11, c78.red, 'start', '700'))
  parts.push(geo78Txt(188, 350, 'O (2, 1)', 11, c78.green, 'start', '700'))
  parts.push(geo78Txt(168, 372, 'N (1.5, 1)', 11, c78.ink, 'middle', '700'))
  parts.push(geo78Txt(214, 426, '(2, 0)', 11, c78.red))
  parts.push(geo78Txt(248, 296, '(2.5, 1.5)', 11, c78.red, 'start'))
  parts.push(geo78Txt(88, 296, '(0.5, 1.5)', 11, c78.red, 'end'))
  parts.push(geo78Txt(320, 456, 'O (2, 1), G (5/3, 1), H (1, 1), N (1.5, 1) — one line, the Euler line rerun', 12, c78.teal))
  parts.push(geo78Txt(320, 469, 'R = √5 ≈ 2.2360680; all nine points at distance² 1.25 = 5/4 from N', 12, c78.teal))
  return geo78Svg(640, 470, aria, parts)
}

/* ------------------------------------------------------------------ */
/* lesson object                                                       */
/* ------------------------------------------------------------------ */
export const lessonGeo708: Lesson = {
  id: 'geo-the-nine-point-circle-and-euler-s-line',
  number: '7.8',
  title: 'The Nine-Point Circle and Euler\u2019s Line',
  concepts: ['orthocentre', 'circumcentre', 'centroid', 'Euler line', 'nine-point circle', 'nine-point centre', 'altitude foot', 'Feuerbach\u2019s theorem'],
  objectives: [
    'Compute the three centres of a triangle from its coordinates: the orthocentre H from the altitudes, the circumcentre O from the perpendicular bisectors, the centroid G from the vertex average',
    'Prove and use Euler\u2019s line: O, G, H are collinear with OG : GH = 1 : 2, packed into the vector identity H = 3G − 2O',
    'Construct the nine-point circle: the three side midpoints, the three altitude feet and the three Euler midpoints, all at distance R/2 from N = (O + H)/2',
    'Witness the theorem numerically and know its limits: the homothety proof, the special-case collapses, and Feuerbach\u2019s theorem stated with its proof honestly deferred',
    'Run the whole machine on any triangle from coordinates — the general drill that exams examine',
  ],
  prerequisites: ['geo-the-cevian-theorems-ceva-and-menelaus', 'geo-chords-and-arcs-the-first-circle-theorems'],
  sources: ['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. three centres, one triangle                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Three centres, one triangle: the promise paid' },
    {
      kind: 'para',
      text: 'A triangle carries three famous centres, and this book has earned them one at a time. Chapter 3 built the centroid: the medians concur, and the concurrence point divides each median in the ratio $2 : 1$ counted from the vertex. Chapter 3 built the orthocentre too: the three altitudes meet in a single point. And Lesson 7.1 promised the circumcentre: the perpendicular bisectors of the three sides concur at a point equidistant from all three vertices — though that lesson, honest about what it had proved, showed THAT the bisectors meet without computing WHERE. This lesson pays that debt in full. One witness triangle, honest coordinates, and all three centres computed to the last decimal. Then the lesson discovers something none of the three separate chapters could see: the three centres are not independent facts about a triangle. They are chained together on one line, in a fixed ratio, and the chain drags a remarkable circle behind it.',
    },
    {
      kind: 'para',
      text: 'The witness is the triangle with vertices $A = (0, 0)$, $B = (6, 0)$, $C = (2, 4)$, and the choice is deliberate. The vertices are integers, so every slope, midpoint and distance in the lesson is checkable by hand with the distance and slope machines of the coordinate chapters. The triangle is scalene and not right-angled, so nothing collapses and no special case flatters the result. And the numbers that fall out are small enough to hold in mind at once: the orthocentre lands on $H = (2, 2)$, the circumcentre on $O = (3, 1)$, the centroid on $G = (8/3, 4/3)$. Every pinned number in this lesson was recomputed by the verification engine before the prose you are reading was allowed to stand — and at the end of the lesson the whole machine is rerun on a second triangle, precisely to prove that nothing above was special about the first.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The three centres of a triangle',
      text: 'The circumcentre $O$ is the common point of the three perpendicular bisectors of the sides; it satisfies $|OA| = |OB| = |OC| = R$, the circumradius, so the circle centred at $O$ with radius $R$ passes through all three vertices (the circumcircle of Lesson 7.1). The centroid $G$ is the common point of the three medians; it is the average of the vertices, $G = \\tfrac{1}{3}(A + B + C)$, and it divides each median in the ratio $2 : 1$ from the vertex (Chapter 3). The orthocentre $H$ is the common point of the three altitudes, one altitude dropped from each vertex perpendicular to the opposite side. Chapter 3 proved each concurrence as a theorem; this lesson computes all three on one triangle and then reads the relations between them.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the three centres re-assembled on the witness triangle A(0, 0), B(6, 0), C(2, 4). Two altitudes (red dashed) meet at H (2, 2); two medians (amber dashed) meet at G (8/3, 4/3); two perpendicular bisectors (green dashed) meet at O (3, 1). Two lines of each family locate the centre; the third line of each family is forced through the same point — the concurrences of Chapter 3 and Lesson 7.1, now with addresses.',
      svg: geo78ThreeCentres('Coordinate figure of the witness triangle with vertices A (0, 0), B (6, 0), C (2, 4): red dashed altitudes meeting at the orthocentre H (2, 2), amber dashed medians meeting at the centroid G (8/3, 4/3), and green dashed perpendicular bisectors meeting at the circumcentre O (3, 1), with a colour legend.'),
    },
    {
      kind: 'para',
      text: 'Figure F1 deserves a slow read, because it is the whole lesson in miniature. The red altitudes drop from $B$ and from $C$ and cross at $H$; the amber medians from $B$ and $C$ cross at $G$; the green perpendicular bisectors of $AB$ and $AC$ cross at $O$. In each family two lines already fix the point — and the theorem of the earlier chapters says the third line of each family has no choice but to run through the same point. That is what concurrence means, and here it is not a diagram\u2019s promise but a computation\u2019s fact: the altitudes from $B$ and $C$ meet at exactly $(2, 2)$, and the third altitude, from $A$, will be verified to pass through exactly that point in Section 2. Definitions have become addresses.',
    },
    {
      kind: 'para',
      text: 'Here is the route. Section 2 runs the full witness computation: the altitudes and their intersection $H$, the perpendicular bisectors and their intersection $O$ with the circumradius $R = \\sqrt{10}$, the medians and their intersection $G$. Section 3 discovers Euler\u2019s line: the three centres are collinear, with $G$ dividing the segment from $O$ to $H$ in the ratio $1 : 2$, a fact packed into the vector identity $H = 3G - 2O$ and proved by a homothety you already own. Section 4 assembles the nine points: three side midpoints, three altitude feet, three vertex-to-orthocentre midpoints. Section 5 draws the nine-point circle through all of them — centre the midpoint of $OH$, radius exactly $R/2$ — and proves it with two homotheties. Section 6 reruns everything on a second triangle and walks the special cases: the equilateral collapse and the right-triangle degeneracy. Section 7 states Feuerbach\u2019s theorem, witnesses it numerically, defers its proof honestly, and opens the doors out of the circle book.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the witness computation                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The witness computation: finding H, O and G' },
    {
      kind: 'para',
      text: 'Start with the altitudes, because the orthocentre is the centre the coordinates give up most willingly. The side $AC$ runs from $(0, 0)$ to $(2, 4)$, so its slope is $\\tfrac{4-0}{2-0} = 2$. An altitude must be perpendicular to its side, and perpendicular slopes multiply to $-1$: the altitude from $B$ therefore has slope $-\\tfrac{1}{2}$, and since it passes through $B = (6, 0)$ its equation is $y = -\\tfrac{1}{2}(x - 6)$. The side $AB$ is horizontal — both endpoints sit at height $0$ — so the altitude from $C$ is vertical: the line $x = 2$. Two lines, two equations, one intersection: substitute $x = 2$ into the first altitude and read $y = -\\tfrac{1}{2}(2 - 6) = -\\tfrac{1}{2}(-4) = 2$. The orthocentre is $H = (2, 2)$. Figure F2 shows both altitudes, both right angles at the feet, and the right angle the altitudes make with each other at $H$ itself.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the altitude computation. AC has slope 2, so the altitude from B (dashed red) has slope −1/2; AB is horizontal, so the altitude from C is the vertical x = 2. The right-angle marks sit at the feet (2, 0) and (1.2, 2.4) and at H (2, 2), where the two altitudes meet each other at 90°.',
      svg: geo78Altitudes('Coordinate figure showing the altitude machine on the witness triangle: the side AC with slope 2, the altitude from B with slope minus one half, the vertical altitude x = 2 from C, right-angle marks at the feet (2, 0) and (1.2, 2.4), and the orthocentre H (2, 2).'),
    },
    {
      kind: 'para',
      text: 'The concurrence theorem now earns its keep as a check rather than a surprise. The third altitude runs from $A$ perpendicular to $BC$. The side $BC$ drops from $(6, 0)$ to $(2, 4)$ with slope $\\tfrac{4 - 0}{2 - 6} = -1$, so the altitude from $A$ has slope $+1$: the line $y = x$. Does it pass through $H = (2, 2)$? The point satisfies $2 = 2$ — yes. Three altitudes, computed independently, arriving at one point to the last decimal. The dot-product audit says the same thing in the machine\u2019s language: the vector from $H$ to $A$ is $(-2, -2)$ and the vector from $B$ to $C$ is $(-4, 4)$, and their dot product is $(-2)(-4) + (-2)(4) = 8 - 8 = 0$; the same test reads $0$ for the other two altitudes. The orthocentre of the witness triangle is $(2, 2)$, witnessed three ways.',
    },
    {
      kind: 'para',
      text: 'The circumcentre is the bisectors\u2019 meeting, exactly as Lesson 7.1 defined it. The perpendicular bisector of $AB$: the side runs horizontally from $(0, 0)$ to $(6, 0)$, its midpoint is $(3, 0)$, and the bisector is the vertical line $x = 3$. The perpendicular bisector of $AC$: the side has slope $2$, the midpoint is $(1, 2)$, and the bisector has slope $-\\tfrac{1}{2}$, running $y - 2 = -\\tfrac{1}{2}(x - 1)$. Substitute $x = 3$: the bisector gives $y = 2 - \\tfrac{1}{2}(2) = 1$. The circumcentre is $O = (3, 1)$. And now the distance machine runs the verification that makes the name honest: $|OA| = \\sqrt{3^2 + 1^2} = \\sqrt{10}$, $|OB| = \\sqrt{(6-3)^2 + (0-1)^2} = \\sqrt{9 + 1} = \\sqrt{10}$, $|OC| = \\sqrt{(2-3)^2 + (4-1)^2} = \\sqrt{1 + 9} = \\sqrt{10}$. Three computations, one answer: $R = \\sqrt{10} \\approx 3.1622777$. The circumradius is earned, not asserted. Figure F3 draws both bisectors, both right angles at the midpoints, the circumcircle arc, and the three equal radii.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the circumcentre computed. The perpendicular bisector of AB (x = 3) and of AC (through (1, 2) with slope −1/2) meet at O (3, 1); the three orange radii all measure √10 ≈ 3.1622777, and the faint arc is the circumcircle they generate.',
      svg: geo78Circum('Coordinate figure showing the circumcentre construction: the perpendicular bisector x = 3 of AB and the bisector of AC through (1, 2) with slope minus one half meeting at O (3, 1), with three equal orange radii of length square root of 10 to A, B and C and the faint circumcircle arc.'),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the circumcentre, computed end to end',
      steps: [
        'The task: find the point equidistant from $A = (0, 0)$, $B = (6, 0)$, $C = (2, 4)$, using the perpendicular-bisector definition.',
        'Bisector of $AB$: midpoint $\\bigl(\\tfrac{0+6}{2}, \\tfrac{0+0}{2}\\bigr) = (3, 0)$; the side is horizontal, so the bisector is the vertical line $x = 3$.',
        'Bisector of $AC$: midpoint $\\bigl(\\tfrac{0+2}{2}, \\tfrac{0+4}{2}\\bigr) = (1, 2)$; the side has slope $2$, so the bisector has slope $-\\tfrac{1}{2}$: $y - 2 = -\\tfrac{1}{2}(x - 1)$.',
        'Intersect: $x = 3$ forces $y - 2 = -\\tfrac{1}{2}(3 - 1) = -1$, so $y = 1$: the candidate is $O = (3, 1)$.',
        'Distance machine, three ways: $|OA| = \\sqrt{9 + 1} = \\sqrt{10}$; $|OB| = \\sqrt{(6-3)^2 + (-1)^2} = \\sqrt{10}$; $|OC| = \\sqrt{(-1)^2 + 3^2} = \\sqrt{10}$ — equal, so $O$ is the circumcentre and $R = \\sqrt{10} \\approx 3.1622777$.',
      ],
      answer: 'the circumcentre is O (3, 1) with circumradius R = √10 ≈ 3.1622777, equal to all three vertices',
    },
    {
      kind: 'para',
      text: 'The centroid is the easiest of the three and the Chapter 3 machinery makes it a one-liner: the medians meet at the average of the vertices. $G = \\bigl(\\tfrac{0 + 6 + 2}{3}, \\tfrac{0 + 0 + 4}{3}\\bigr) = (\\tfrac{8}{3}, \\tfrac{4}{3}) = (2.6667, 1.3333)$ to four decimals. The average formula is worth one verification, because the $2 : 1$ median fact is the engine of Section 3\u2019s proof. The median from $A$ runs to the midpoint of $BC$, which is $\\bigl(\\tfrac{6+2}{2}, \\tfrac{0+4}{2}\\bigr) = (4, 2)$. Parametrise: points on the median look like $(4t, 2t)$ as $t$ runs from $0$ at $A$ to $1$ at the midpoint. The centroid satisfies $\\tfrac{8}{3} = 4t$, so $t = \\tfrac{2}{3}$: the centroid sits two-thirds of the way along each median from its vertex, which is precisely the ratio $2 : 1$ of Chapter 3 (the piece from vertex to centroid is twice the piece from centroid to midpoint). The same $t = \\tfrac{2}{3}$ reads off the medians from $B$ and from $C$. The three centres now stand computed: $H = (2, 2)$, $O = (3, 1)$, $G = (\\tfrac{8}{3}, \\tfrac{4}{3})$. Hold them; the next section reveals they were never three independent facts.',
    },

    /* -------------------------------------------------------------- */
    /* 3. Euler's line                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Euler\u2019s line: the collinearity and the ratio 1 : 2' },
    {
      kind: 'para',
      text: 'Set the three computed centres side by side and subtract. The vector from $O$ to $G$ is $G - O = (\\tfrac{8}{3} - 3, \\tfrac{4}{3} - 1) = (-\\tfrac{1}{3}, \\tfrac{1}{3})$. The vector from $G$ to $H$ is $H - G = (2 - \\tfrac{8}{3}, 2 - \\tfrac{4}{3}) = (-\\tfrac{2}{3}, \\tfrac{2}{3})$. Now look at the pair: $(-\\tfrac{2}{3}, \\tfrac{2}{3}) = 2 \\times (-\\tfrac{1}{3}, \\tfrac{1}{3})$. The second vector is exactly twice the first — same direction, double length. Two vectors from the same starting point that are multiples of each other point along one line, so $O$, $G$ and $H$ are collinear, and the ratio is fixed: $OG : GH = 1 : 2$. This line has a name — Euler\u2019s line — and the name is deserved, because the collinearity is not an accident of the witness triangle. It holds for every triangle, and Section 6 will run the check on a second one. Figure F4 draws the line, the two vectors, and the ratio ticks: one tick on $OG$, two on $GH$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — Euler\u2019s line on the witness triangle. The vector OG = (−1/3, 1/3) and the vector GH = (−2/3, 2/3) = 2 × OG: same direction, double length, so O, G, H are collinear with OG : GH = 1 : 2. The single tick on OG and the double tick on GH mark the ratio; N (2.5, 1.5), the midpoint of OH, is already on the line.',
      svg: geo78EulerLine('Coordinate figure of Euler line on the witness triangle: the line through O (3, 1), G (8/3, 4/3) and H (2, 2), with the amber vector OG and the double-length red vector GH, ratio ticks one and two, and the nine-point centre N marked on the line.'),
    },
    {
      kind: 'derivation',
      title: 'Euler\u2019s line from the median homothety',
      statement: 'Claim: for every triangle, the orthocentre $H$, the centroid $G$ and the circumcentre $O$ are collinear, with $G$ dividing the segment from $O$ to $H$ in the ratio $1 : 2$. The engine witnessed the claim on the witness triangle; the argument below shows it had to happen, using only the homothety machine and the two facts this lesson has already earned.',
      steps: [
        {
          label: 'Recall the two facts',
          formula: 'G = \\tfrac{1}{3}(A + B + C), \\quad AG : GM_{BC} = 2 : 1',
          explanation: 'The centroid is the vertex average, and it sits two-thirds of the way along each median — the Chapter 3 facts, here verified numerically on the witness in Section 2.',
        },
        {
          label: 'Apply the homothety centre G, scale −1/2',
          formula: 'A \\mapsto G - \\tfrac{1}{2}(A - G) = \\tfrac{3}{2}G - \\tfrac{1}{2}A = \\tfrac{1}{2}(B + C)',
          explanation: 'Because $3G = A + B + C$, the image of $A$ is exactly the midpoint of $BC$ — and by the same computation the images of $B$ and $C$ are the other two side midpoints. The homothety carries the whole triangle onto its medial triangle, flipped and halved.',
        },
        {
          label: 'Follow the altitudes',
          explanation: 'A homothety maps a line to a parallel line through the image of any of its points. The altitude from $A$ is perpendicular to $BC$; its image is the line through the midpoint of $BC$ perpendicular to $BC$ — which is precisely the perpendicular bisector of $BC$. The same reading maps all three altitudes to all three perpendicular bisectors.',
        },
        {
          label: 'Follow the intersection',
          explanation: 'The altitudes meet at $H$; their images meet at the image of $H$, which is $G - \\tfrac{1}{2}(H - G)$. But the images of the altitudes are the perpendicular bisectors, and those meet at $O$. So the image of $H$ IS $O$.',
        },
        {
          label: 'Read the vector equation',
          formula: 'G - \\tfrac{1}{2}(H - G) = O \\iff 3G - H = 2O \\iff H = 3G - 2O',
          explanation: 'One line of algebra converts the homothety statement into the Euler vector identity. The engine checks it on the witness: $3(\\tfrac{8}{3}, \\tfrac{4}{3}) - 2(3, 1) = (8 - 6, 4 - 2) = (2, 2) = H$ exactly.',
        },
        {
          label: 'Collinearity and ratio fall out',
          formula: 'H - G = 2(G - O)',
          explanation: 'Rearranged, $H = 3G - 2O$ says the vector from $G$ to $H$ is twice the vector from $O$ to $G$: the three points are collinear and $OG : GH = 1 : 2$ — for EVERY triangle, not just the witness.',
        },
      ],
      result: 'Euler\u2019s line: $H = 3G - 2O$ for every triangle, so $O$, $G$, $H$ are collinear with $OG : GH = 1 : 2$ — proved from the median homothety and the centroid\u2019s $2 : 1$ fact alone.',
    },
    {
      kind: 'para',
      text: 'The identity $H = 3G - 2O$ repays being read as vector arithmetic, because it turns the relation into a computation you can run in either direction. Given the vertices, you can find all three centres and check the identity; given any two of the centres, the third is forced — $G = \\tfrac{1}{3}(H + 2O)$, so the centroid is a weighted average of the other two, sitting one-third of the way from $O$ to $H$. Figure F5 stages the witness arithmetic as a picture: the position vector $g$ trebled to $3g = (8, 4)$, the position vector $o$ doubled to $2o = (6, 2)$, and the difference landing exactly on $h = (2, 2)$. Nothing in the picture is special to the witness — treble any triangle\u2019s centroid vector, subtract twice its circumcentre vector, and the orthocentre is waiting at the end of the arrow.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the vector identity as arithmetic. From the origin, 3g = (8, 4) (dashed amber); the dashed red arrow labelled −2o subtracts 2o = (6, 2) and lands on h = (2, 2) = H. The solid arrows are o = (3, 1), g = (8/3, 4/3) and h itself.',
      svg: geo78Vector('Vector diagram on the coordinate grid: the position vectors o (3, 1) in green, g (8/3, 4/3) in amber and h (2, 2) in red from the origin, with the dashed arrow 3g to (8, 4) and the dashed red arrow minus 2o landing on H (2, 2), plus a small legend.'),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the Euler ratio, verified to the decimals',
      steps: [
        'The claim under test: on the witness triangle, $OG : GH = 1 : 2$ and $|OH| = 3\\,|OG|$.',
        'Compute the vectors: $OG = (\\tfrac{8}{3} - 3, \\tfrac{4}{3} - 1) = (-\\tfrac{1}{3}, \\tfrac{1}{3})$; $GH = (2 - \\tfrac{8}{3}, 2 - \\tfrac{4}{3}) = (-\\tfrac{2}{3}, \\tfrac{2}{3}) = 2\\,OG$. Same direction, double components.',
        'Compute the lengths: $|OG| = \\sqrt{\\tfrac{1}{9} + \\tfrac{1}{9}} = \\tfrac{\\sqrt{2}}{3} \\approx 0.4714045$; $|GH| = \\tfrac{2\\sqrt{2}}{3} \\approx 0.9428090$; the ratio is $0.4714045 : 0.9428090 = 1 : 2$ exactly.',
        'The whole segment: $|OH| = \\sqrt{(3-2)^2 + (1-2)^2} = \\sqrt{2} \\approx 1.4142136$, and indeed $\\sqrt{2} = 3 \\times \\tfrac{\\sqrt{2}}{3}$: the line is split in the ratio $1 : 2$ at $G$.',
        'A preview that Section 5 will spend: the midpoint $N$ of $OH$ is $(2.5, 1.5)$, and $|GN| = \\sqrt{(\\tfrac{8}{3} - \\tfrac{5}{2})^2 + (\\tfrac{4}{3} - \\tfrac{3}{2})^2} = \\tfrac{\\sqrt{2}}{6} \\approx 0.2357023 = |OH|/6$ — the centroid sits one-sixth of the Euler segment from its midpoint.',
      ],
      answer: 'OG : GH = 1 : 2 exactly, with |OG| = √2/3 ≈ 0.4714045, |GH| = 2√2/3 ≈ 0.9428090, |OH| = √2 ≈ 1.4142136, |GN| = √2/6 ≈ 0.2357023',
    },

    /* -------------------------------------------------------------- */
    /* 4. the nine points                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The nine points: three families of three' },
    {
      kind: 'para',
      text: 'Euler\u2019s line hands us a midpoint for free: $N$, the midpoint of the segment from the circumcentre to the orthocentre. On the witness triangle $N = \\bigl(\\tfrac{3 + 2}{2}, \\tfrac{1 + 2}{2}\\bigr) = (2.5, 1.5)$. This section builds a crowd around $N$ — nine points in three families of three — and the next section shows that all nine stand at one single distance from it. Each family is cheap to compute, and each is defined by a phrase worth memorising: the side midpoints, the altitude feet, and the Euler midpoints (the midpoints of the three segments from each vertex to the orthocentre).',
    },
    {
      kind: 'para',
      text: 'Family one, the side midpoints — the vertices of the medial triangle from Chapter 3. Average the vertex pairs: midpoint of $AB$ is $(3, 0)$; of $BC$ is $\\bigl(\\tfrac{6+2}{2}, \\tfrac{0+4}{2}\\bigr) = (4, 2)$; of $CA$ is $(1, 2)$. Family two, the altitude feet — the points where the altitudes land on (or beyond) the sides. The altitude from $C$ is the vertical $x = 2$ and $AB$ is the x-axis, so the foot is $(2, 0)$. The foot from $B$ onto the line $AC$ ($y = 2x$): a point of the line looks like $(t, 2t)$, and the segment to $B(6, 0)$ must be perpendicular to $(1, 2)$, so $(6 - t) \\cdot 1 + (0 - 2t) \\cdot 2 = 0$, giving $6 - 5t = 0$ and $t = \\tfrac{6}{5}$: the foot is $(1.2, 2.4)$. The foot from $A$ onto the line $BC$ ($y = 6 - x$): the perpendicular through $A$ is $y = x$, and $x = 6 - x$ gives the foot $(3, 3)$. Family three, the Euler midpoints: midpoint of $AH$ is $\\bigl(\\tfrac{0+2}{2}, \\tfrac{0+2}{2}\\bigr) = (1, 1)$; of $BH$ is $(4, 1)$; of $CH$ is $(2, 3)$. Nine points, three red, three amber, three green in Figure F6.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the nine points in their three families: the side midpoints (3, 0), (4, 2), (1, 2) in red; the altitude feet (2, 0), (1.2, 2.4), (3, 3) in amber; the Euler midpoints (1, 1), (4, 1), (2, 3) in green. The dashed green circle is the nine-point circle they all share — centre N (2.5, 1.5), radius √10/2 ≈ 1.5811388, proved in Section 5.',
      svg: geo78NinePoints('Coordinate figure of the witness triangle carrying all nine points in three colour families: red side midpoints (3, 0), (4, 2), (1, 2); amber altitude feet (2, 0), (1.2, 2.4), (3, 3); green Euler midpoints (1, 1), (4, 1), (2, 3); with the dashed nine-point circle through them and a legend.'),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two confusions the families punish',
      text: 'First: the Euler midpoints are NOT the altitude feet. The midpoint of $CH$ is $(2, 3)$, but the foot of the altitude from $C$ is $(2, 0)$ — both lie on the altitude line $x = 2$, and exam papers love the swap. The Euler midpoint is the midpoint of the whole segment from vertex to orthocentre; the foot is where that segment\u2019s LINE meets the side, generally far from the middle. Second: the centroid is not on the nine-point circle. Here $G = (\\tfrac{8}{3}, \\tfrac{4}{3})$ sits at distance $\\tfrac{\\sqrt{2}}{6} \\approx 0.2357023$ from $N$, while the circle\u2019s radius is $\\tfrac{\\sqrt{10}}{2} \\approx 1.5811388$ — the centroid floats well INSIDE the circle, on Euler\u2019s line between $N$ and $O$. Counting $G$ among the nine is a classic lost mark.',
    },
    {
      kind: 'para',
      text: 'Two structural facts about the families are worth stating before the circle appears, because both become proof-fuel in Section 5. First, each altitude foot is collinear with its vertex and the orthocentre: $B$, $H$ and the foot $(1.2, 2.4)$ all lie on the altitude from $B$ (the engine checks the collinearity cross-products are zero). Second, the Euler midpoints are homothety images: the homothety centred at $H$ with scale $\\tfrac{1}{2}$ carries each vertex $X$ to the midpoint of $HX$ — exactly the Euler-midpoint family. So the map $X \\mapsto \\tfrac{1}{2}(X + H)$ carries the triangle\u2019s vertices onto family three, and — the next section\u2019s opening move — it carries the whole circumcircle somewhere too.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the nine-point circle                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The nine-point circle: N, the radius R/2, and the machine check' },
    {
      kind: 'para',
      text: 'The claim of the section is the theorem the lesson is named for: the nine points of Figure F6 all lie on one circle, its centre is $N$, the midpoint of the Euler segment $OH$, and its radius is exactly half the circumradius. On the witness triangle: centre $N = (2.5, 1.5)$, radius $\\tfrac{R}{2} = \\tfrac{\\sqrt{10}}{2} \\approx 1.5811388$. Before any proof, the engine runs the honest check — the same distance machine that verified $O$ in Section 2, applied nine times. The distance squared from $N$ to each point should be $\\tfrac{10}{4} = 2.5$, and the census in Illustration 3 shows all nine readings: $2.5$ every time, to the last digit the machine carries. Figure F7 draws the picture: the faint circumcircle of radius $R$, the green nine-point circle of radius $R/2$, and the nine points riding the smaller one.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the nine-point circle (green, radius R/2 = √10/2 ≈ 1.5811388, centre N (2.5, 1.5), the midpoint of OH) inside the faint circumcircle (radius R = √10 ≈ 3.1622777, centre O (3, 1)). All nine points of Figure F6 lie on the green circle; the drawn R/2 is exactly half the drawn R.',
      svg: geo78NPCircle('Coordinate figure comparing the faint circumcircle of radius square root of 10 about O (3, 1) with the green nine-point circle of radius square root of 10 over 2 about N (2.5, 1.5), the nine points drawn on the smaller circle, one radius of each length marked.'),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the nine-fold census, every distance printed',
      steps: [
        'The test: each of the nine points must satisfy $|PN|^2 = 2.5$ exactly, where $N = (2.5, 1.5)$.',
        'Side midpoints: $(3, 0)$ gives $0.5^2 + 1.5^2 = 0.25 + 2.25 = 2.5$; $(4, 2)$ gives $1.5^2 + 0.5^2 = 2.5$; $(1, 2)$ gives $1.5^2 + 0.5^2 = 2.5$.',
        'Altitude feet: $(2, 0)$ gives $0.5^2 + 1.5^2 = 2.5$; $(1.2, 2.4)$ gives $1.3^2 + 0.9^2 = 1.69 + 0.81 = 2.5$; $(3, 3)$ gives $0.5^2 + 1.5^2 = 2.5$.',
        'Euler midpoints: $(1, 1)$ gives $1.5^2 + 0.5^2 = 2.5$; $(4, 1)$ gives $1.5^2 + 0.5^2 = 2.5$; $(2, 3)$ gives $0.5^2 + 1.5^2 = 2.5$.',
        'Verdict: nine readings, all exactly $2.5 = \\tfrac{10}{4}$, so all nine distances equal $\\sqrt{2.5} = \\tfrac{\\sqrt{10}}{2} \\approx 1.5811388 = R/2$ — the census the engine ran before this prose was trusted.',
      ],
      answer: 'all nine points at distance² 2.5 = 10/4 from N (2.5, 1.5): the nine-point radius is √10/2 ≈ 1.5811388 = R/2',
    },
    {
      kind: 'table',
      caption: 'The nine-point census — every point of Figure F6, its family, and its squared distance from N (2.5, 1.5)',
      head: ['Family', 'Point', 'Coordinates', 'Distance² from N'],
      rows: [
        ['side midpoint', 'of AB', '(3, 0)', '2.5'],
        ['side midpoint', 'of BC', '(4, 2)', '2.5'],
        ['side midpoint', 'of CA', '(1, 2)', '2.5'],
        ['altitude foot', 'from C onto AB', '(2, 0)', '2.5'],
        ['altitude foot', 'from B onto AC', '(1.2, 2.4)', '2.5'],
        ['altitude foot', 'from A onto BC', '(3, 3)', '2.5'],
        ['Euler midpoint', 'of AH', '(1, 1)', '2.5'],
        ['Euler midpoint', 'of BH', '(4, 1)', '2.5'],
        ['Euler midpoint', 'of CH', '(2, 3)', '2.5'],
      ],
    },
    {
      kind: 'derivation',
      title: 'One circle from two homotheties',
      statement: 'Claim: the side midpoints, the altitude feet and the Euler midpoints all lie on the circle of radius $R/2$ centred at $N = \\tfrac{1}{2}(O + H)$. The census verified the claim numerically; the two-homothety argument shows why it had to be true.',
      steps: [
        {
          label: 'The H-homothety',
          formula: 'X \\mapsto H + \\tfrac{1}{2}(X - H)',
          explanation: 'A homothety of scale $\\tfrac{1}{2}$ centred at $H$ shrinks every distance by half and maps circles to circles. Applied to the circumcircle — centre $O$, radius $R$ — it produces a circle of radius $R/2$ whose centre is the image of $O$, namely $N = H + \\tfrac{1}{2}(O - H) = \\tfrac{1}{2}(O + H)$.',
        },
        {
          label: 'The vertices map to the Euler midpoints',
          formula: 'A \\mapsto \\tfrac{1}{2}(A + H), \\quad B \\mapsto \\tfrac{1}{2}(B + H), \\quad C \\mapsto \\tfrac{1}{2}(C + H)',
          explanation: 'On the witness: $(1, 1)$, $(4, 1)$, $(2, 3)$ — family three. So the Euler-midpoint circle has centre $N$ and radius $R/2$.',
        },
        {
          label: 'The altitude feet ride the same map',
          explanation: 'Let $P_B$ be the point where the altitude from $B$ meets the circumcircle a second time. The engine computes $P_B = (0.4, 2.8)$ — which is the reflection of $H$ in the side $AC$, since $AC$ cuts $HP_B$ perpendicularly in half at the foot. The foot $(1.2, 2.4)$ is exactly the midpoint of $H$ and $P_B$: the image of $P_B$ under the H-homothety. The same holds at the other two altitudes ($P_C = (2, -2)$, $P_A = (4, 4)$). Feet are images of circumcircle points, so they lie on the image circle too.',
        },
        {
          label: 'The G-homothety',
          formula: 'X \\mapsto G - \\tfrac{1}{2}(X - G)',
          explanation: 'The scale $-\\tfrac{1}{2}$ homothety centred at $G$ maps each vertex to the OPPOSITE side\u2019s midpoint (Section 3\u2019s derivation): on the witness, $A \\mapsto (4, 2)$, $B \\mapsto (1, 2)$, $C \\mapsto (3, 0)$ — family one. It maps the circumcircle to a circle of radius $R/2$ centred at the image of $O$, namely $\\tfrac{3}{2}G - \\tfrac{1}{2}O = \\tfrac{1}{2}(3G - O)$.',
        },
        {
          label: 'The two centres agree',
          formula: '\\tfrac{1}{2}(3G - O) = \\tfrac{1}{2}(H + 2O - O) = \\tfrac{1}{2}(H + O) = N',
          explanation: 'This is where Euler\u2019s identity $3G = H + 2O$ cashes in: the side-midpoint circle and the Euler-midpoint circle have the SAME centre and the SAME radius $R/2$ — they are one circle.',
        },
        {
          label: 'The count',
          explanation: 'One circle, centre $N = \\tfrac{1}{2}(O + H)$, radius $R/2$, carrying three Euler midpoints, three side midpoints (from the G-homothety) and three altitude feet (from the reflections) — nine points, three families, one circle. The theorem is proved, and the witness census confirms every coordinate of it.',
        },
      ],
      result: 'The nine-point circle exists for every triangle: centre $N = \\tfrac{1}{2}(O + H)$, radius $R/2$, through the three side midpoints, the three altitude feet and the three Euler midpoints.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the homothety proof drawn. The faint circumcircle; the green nine-point circle. The red rays from H carry the vertices to their images (the Euler midpoints) under scale 1/2; the amber arrow from G shows the scale −1/2 map carrying A to the opposite side\u2019s midpoint. Euler\u2019s identity 3G = H + 2O makes both images land on the same circle.',
      svg: geo78Homothety('Coordinate figure of the homothety proof: the faint circumcircle and the green nine-point circle, dashed red rays from H to the vertices with the image Euler midpoints marked, and the amber arrow from G to the side midpoint image, labelled with the two scales.'),
    },
    {
      kind: 'para',
      text: 'The radius law $r_9 = R/2$ is the theorem\u2019s most exam-friendly face, and it doubles as a construction tool: once you know any triangle\u2019s circumcircle, the nine-point circle needs no new machinery — halve the radius, take the midpoint of $OH$ for the centre. The proof also explains WHY the centre is the midpoint of $OH$ rather than some more exotic point: $N$ is simply where the two homotheties put the image of $O$. And the theorem restates Euler\u2019s line as a relation between circles: the nine-point circle is the image of the circumcircle under the half-turn-homotheties anchored at $H$ and $G$, so as the triangle flexes, the small circle follows the line, always the same half-size echo of the big one.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The nine-point circle theorem',
      text: 'In any triangle, the three side midpoints, the three altitude feet and the three midpoints of the segments from the vertices to the orthocentre lie on one circle — the nine-point circle — whose centre is the midpoint $N$ of the Euler segment $OH$ and whose radius is $R/2$, half the circumradius. Witness on the lesson\u2019s triangle: $N = (2.5, 1.5)$, nine-point radius $\\tfrac{\\sqrt{10}}{2} \\approx 1.5811388$, all nine squared distances $2.5$. The proof is the two homotheties: centre $H$ scale $\\tfrac{1}{2}$ (vertices to Euler midpoints, altitude-second-points to feet) and centre $G$ scale $-\\tfrac{1}{2}$ (vertices to side midpoints), reconciled by Euler\u2019s identity $3G = H + 2O$.',
    },

    {
      kind: 'para',
      text: 'There is a second reading of the theorem that repays a moment, because it shows the nine-point circle wearing two other hats at once. The medial triangle — the triangle whose vertices are the side midpoints $(3, 0)$, $(4, 2)$, $(1, 2)$ — is a genuine triangle, and its circumcircle is the circle through those three points: centre $(2.5, 1.5)$, radius $\\tfrac{\\sqrt{10}}{2}$. The orthic triangle — the triangle whose vertices are the three altitude feet $(2, 0)$, $(1.2, 2.4)$, $(3, 3)$ — is another genuine triangle, and its circumcircle is centred at $(2.5, 1.5)$ with radius $\\tfrac{\\sqrt{10}}{2}$ as well. The nine-point circle is thus three circumcircles in one: of the original triangle (halved by the homotheties), of its medial triangle, and of its orthic triangle. That triple identity is why the theorem is robust — each reading independently pins the centre at $N$ and the radius at $R/2$ — and it is the fact Chapter 9\u2019s area work will pick up: the orthic triangle\u2019s area chains to the original\u2019s, and the circle that carries it is the one this lesson built.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the generalization register                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The generalization register: another triangle, the collapses' },
    {
      kind: 'para',
      text: 'Every number so far came from one triangle, and the honest question is whether the witness was chosen to flatter the theorem. So the engine reran the entire machine on a second triangle with no relationship to the first: $A = (0, 0)$, $B = (4, 0)$, $C = (1, 3)$. The altitudes: from $C$, the vertical $x = 1$ (since $AB$ is horizontal); from $B$, slope $-\\tfrac{1}{3}$ (since $AC$ has slope $3$); they meet at $H = (1, 1)$. The bisectors: of $AB$, the vertical $x = 2$; of $AC$, through the midpoint $(0.5, 1.5)$ with slope $-\\tfrac{1}{3}$; they meet at $O = (2, 1)$. The centroid: $G = (\\tfrac{5}{3}, 1) = (1.6667, 1)$. And Euler\u2019s line reruns: $OG = (-\\tfrac{1}{3}, 0)$, $GH = (-\\tfrac{2}{3}, 0) = 2\\,OG$ — all four points $H$, $N$, $G$, $O$ on the horizontal line $y = 1$, with $N = (1.5, 1)$ and circumradius $R = \\sqrt{5} \\approx 2.2360680$. The nine-point census: all nine points at distance squared $1.25 = \\tfrac{5}{4}$ from $N$, i.e. radius $\\tfrac{\\sqrt{5}}{2} \\approx 1.1180340 = R/2$. Figure F9 (panel 1) draws it; the second-triangle exercise below runs the full census line by line.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the generalization register in three panels. Panel 1: the second triangle A(0,0), B(4,0), C(1,3) with its Euler line y = 1 and its own nine-point circle (R = √5, radius R/2 ≈ 1.1180340). Panel 2: the equilateral collapse — O = G = H at one point, the Euler line shrunk to nothing, the nine points collapsed to six. Panel 3: the right triangle A(0,0), B(4,0), C(0,3) — H = A, and only five distinct nine points.',
      svg: geo78Panels('Three-panel figure: panel one, another triangle with Euler line and nine-point circle; panel two, the equilateral triangle where all three centres coincide and the Euler line shrinks to a point; panel three, the right triangle where the orthocentre sits at the right-angle vertex and the nine points reduce to five distinct ones.'),
    },
    {
      kind: 'table',
      caption: 'The generalization register — the machine\u2019s output on four triangles (coordinates as computed by the engine)',
      head: ['Triangle', 'O', 'G', 'H', 'N', 'R', 'Nine-point radius'],
      rows: [
        ['witness A(0,0), B(6,0), C(2,4)', '(3, 1)', '(8/3, 4/3)', '(2, 2)', '(2.5, 1.5)', '√10 ≈ 3.1622777', '√10/2 ≈ 1.5811388'],
        ['second A(0,0), B(4,0), C(1,3)', '(2, 1)', '(5/3, 1)', '(1, 1)', '(1.5, 1)', '√5 ≈ 2.2360680', '√5/2 ≈ 1.1180340'],
        ['Equilateral, side 2', '(1, 0.5773503)', '(1, 0.5773503)', '(1, 0.5773503)', '(1, 0.5773503)', '2/√3 ≈ 1.1547005', '1/√3 ≈ 0.5773503'],
        ['Right 3-4-5 at A', '(2, 1.5)', '(4/3, 1)', '(0, 0) = A', '(1, 0.75)', '2.5', '1.25'],
      ],
    },
    {
      kind: 'para',
      text: 'Panel 2 of Figure F9 records the first collapse. An equilateral triangle\u2019s altitudes, medians and perpendicular bisectors are the same three lines, so all three centres coincide: $O = G = H$, and Euler\u2019s line — a line determined by two distinct points — shrinks to a single point. The theorem does not fail; it degenerates gracefully. The nine-point centre is the midpoint of a zero-length segment, so $N$ sits on the shared centre, and the nine-point radius is still $R/2$: with side $2$, $R = \\tfrac{2}{\\sqrt{3}} \\approx 1.1547005$ and the radius is $\\tfrac{1}{\\sqrt{3}} \\approx 0.5773503$. What does change is the count: each altitude foot coincides with its side midpoint, so the nine points collapse to six distinct positions (the engine\u2019s census: six points, each at squared distance $\\tfrac{1}{3}$ from the shared centre). Degeneracy is information: the nine-point theorem survives even where Euler\u2019s line loses its geometry.',
    },
    {
      kind: 'para',
      text: 'Panel 3 records the second collapse, and it is the one exams exploit. In a right triangle the two legs are themselves altitudes, so the orthocentre IS the right-angle vertex: for $A(0,0)$, $B(4,0)$, $C(0,3)$, $H = A = (0, 0)$. The circumcentre is the midpoint of the hypotenuse, $O = (2, 1.5)$; the centroid is $(\\tfrac{4}{3}, 1)$; the nine-point centre is $N = (1, 0.75)$. Now count the nine points honestly. The side midpoints are $(2, 0)$, $(2, 1.5)$ and $(0, 1.5)$; the feet from $B$ and $C$ are both the right-angle vertex itself; the Euler midpoints coincide with the side midpoints (midpoint of $BH$ is $(2, 0)$, midpoint of $CH$ is $(0, 1.5)$, midpoint of $AH$ is $A$). Distinct survivors: five — $(2, 0)$, $(2, 1.5)$, $(0, 1.5)$, $(0, 0)$ and the foot $(1.44, 1.92)$ from the right angle onto the hypotenuse — all at squared distance $1.5625 = \\tfrac{25}{16}$ from $N$. And one beautiful bonus fact falls out: since $|OH| = 2.5 = R$, both $O$ and $H$ themselves lie on the nine-point circle, which therefore has the Euler segment as a diameter.',
    },

    {
      kind: 'para',
      text: 'Why run a register at all? Because a theorem proved on one triangle is a hypothesis until a second triangle agrees, and because the special cases are where understanding actually lives. The witness method has a logic worth naming: choose a triangle whose arithmetic is honest (integers in, surds and decimals out), compute every object from its definition rather than from a formula quoted on faith, and then rerun the whole machine on a structurally different input to prove nothing was hidden in the choice. The two collapses play the same role from the other side: they stress the theorem where its objects degenerate, and the fact that the nine-point circle survives both — with six points in the equilateral case, five in the right case, Euler\u2019s line a point in the first and a proper segment in the second — tells you exactly which parts of the statement are essential and which are incident. A student who can narrate all four rows of the register table owns the theorem, not just its picture.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the outer register: Feuerbach and the doors                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The outer register: Feuerbach stated, and the doors out' },
    {
      kind: 'para',
      text: 'One theorem stands at the border of what this book\u2019s machines can reach, and honest teaching means stating it precisely at the border rather than pretending to cross it. In the 1820s Karl Wilhelm Feuerbach proved: the nine-point circle of a triangle is TANGENT to all four of its touching circles — internally tangent to the incircle, externally tangent to each of the three excircles. The incircle you know from the drive chapter: the circle inscribed in the triangle, tangent to all three sides. An excircle is its mirror sibling: tangent to one side and to the extensions of the other two, centred where two external angle bisectors and one internal one meet. Feuerbach\u2019s theorem says the little circle built from midpoints kisses all four.',
    },
    {
      kind: 'figure',
      caption: 'Figure F10 — Feuerbach\u2019s theorem on the witness triangle, stated and witnessed. The green nine-point circle; the amber incircle (centre I (2.4076, 1.4880), radius 1.4880039), touching it internally at the Feuerbach point F (0.9320, 1.2963); the three orange excircles, each touching it externally. The ×8 inset zooms the tangency at F. The proof is deferred to the trigonometry book — the tangency itself is witnessed to seven decimals.',
      svg: geo78Feuerbach('Coordinate figure of Feuerbach theorem on the witness triangle: the green nine-point circle, the amber incircle touching it internally at the marked Feuerbach point F, three dashed orange excircles each touching externally, an inset box zooming the tangency eight times, and the vertices labelled.'),
    },
    {
      kind: 'para',
      text: 'What this lesson\u2019s machine CAN do is witness the theorem numerically, and the witness is worth printing because it shows how tight the claim is. For the witness triangle the sides measure $a = 4\\sqrt{2} \\approx 5.6568542$, $b = 2\\sqrt{5} \\approx 4.4721360$, $c = 6$, so the semiperimeter is $s = 8.0644951$ and the inradius is $r = \\tfrac{12}{s} = 1.4880039$ (the area is $12$ by the base-height formula). The incentre lands at $I = (2.4076, 1.4880)$ — its height over the side $AB$ is the inradius itself, as it must be for a circle tangent to $y = 0$. Now measure: $|NI| = 0.0931350$, and $R/2 - r = 1.5811388 - 1.4880039 = 0.0931350$. The distance between the centres is EXACTLY the difference of the radii — the definition of internal tangency, holding to all seven printed decimals. The excircles repeat the trick on the other side of the ledger: the A-excircle (centre $(8.0645, 4.9841)$, radius $4.9841321$) satisfies $|NI_A| = 6.5652709 = R/2 + r_A$; likewise $|NI_B| = 4.9215621$ and $|NI_C| = 7.3936980$, each the sum the external-tangency definition demands. Four circles, four tangencies, one small circle — witnessed. Why the PROOF waits: the clean arguments run through Euler\u2019s formula for the distance between the circumcentre and incentre, $|OI|^2 = R^2 - 2Rr$, and that formula needs the trigonometric identities of the trigonometry book. The door is marked; it opens next year.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Feuerbach\u2019s theorem (stated; proof deferred)',
      text: 'The nine-point circle of a triangle is internally tangent to the incircle and externally tangent to all three excircles. Witness on the lesson\u2019s triangle: inradius $r = 1.4880039$, incentre $(2.4076, 1.4880)$, and $|NI| = 0.0931350 = R/2 - r$ to seven decimals; the excircle tangencies read $|N - I_A| = 6.5652709 = R/2 + r_A$, $|N - I_B| = 4.9215621 = R/2 + r_B$, $|N - I_C| = 7.3936980 = R/2 + r_C$. The point of tangency with the incircle is called the Feuerbach point — $(0.9320, 1.2963)$ here. The standard proof runs on Euler\u2019s $|OI|^2 = R^2 - 2Rr$ and the half-angle formulas, which live in the trigonometry book.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: how this topic is examined',
      text: 'The exam drills come in three shapes, and every one is a machine run. FIRST, find-the-centres: given three vertices, compute $H$, $O$, $G$ and $N$ — state the altitude equations (perpendicular slopes), the bisector equations, the average formula, and the midpoint $N = \\tfrac{1}{2}(O + H)$; the drill triangle $(0,0), (6,0), (0,4)$ in the exercises is the canonical practice. Method marks attach to stated rules, arithmetic marks to the intersections. SECOND, the ratio chase: given two of $O$, $G$, $H$, produce the third via $H = 3G - 2O$, and quote $OG : GH = 1 : 2$ with the length audit ($|OH| = 3|OG|$, $|GN| = |OH|/6$). THIRD, the nine-point census: list the three families, compute the radius as $R/2$, and verify one distance — never all nine by hand when one will do, but never zero. The classic traps: swapping altitude feet with Euler midpoints (both live on the altitudes), putting the centroid ON the nine-point circle (it is inside, at $|OH|/6$ from $N$), halving the wrong radius (nine-point radius is $R/2$, not $R/\\sqrt{2}$ and not $R/3$), and asserting Euler\u2019s line for the equilateral triangle (there it is a point — say so and say why). A full-mark answer states the rule, computes, and closes with one machine check.',
    },
    {
      kind: 'para',
      text: 'Three doors open out of this lesson. The first leads to Chapter 9, the areas book: the orthic triangle — the triangle formed by the three altitude feet — has an area that chains to the original by factors the area machinery will compute, and the nine-point circle is its circumcircle, a fact that restarts the whole lesson on new ground. The second leads to the trigonometry book, where the vector proof of Euler\u2019s line generalises and Feuerbach\u2019s proof finally runs: the lesson has banked the coordinates; trigonometry will bank the identities. The third door is the shelf-level close of the circle book itself. This chapter began with chords and promised that circles and triangles speak to each other; it ends with a circle defined entirely BY a triangle\u2019s centres — a circle that would not exist without the concurrence theorems of Chapter 3. The circle book ends where the triangle-centre story began, and the two books of geometry are one conversation.',
    },
    {
      kind: 'list',
      items: [
        'Find-the-centres drill: from three vertices, compute H (altitudes), O (bisectors), G (average), then N = (O + H)/2 and the nine-point radius R/2.',
        'Euler-ratio chase: two centres given, the third forced by H = 3G − 2O; the ratio 1 : 2 audited with lengths |OH| = 3|OG| and |GN| = |OH|/6.',
        'Nine-point census: three families (side midpoints, altitude feet, Euler midpoints), one circle, radius R/2, one distance check closes the proof.',
        'Special-case honesty: equilateral — all centres coincide, line shrinks to a point, six distinct nine points; right triangle — H at the right angle, five distinct nine points, OH a diameter of the nine-point circle.',
        'Feuerbach witnessed: |NI| = R/2 − r and |N − I_ex| = R/2 + r_ex, seven-decimal tangencies; proof deferred to the trigonometry book.',
      ],
    },

    {
      kind: 'para',
      text: 'One last look at the ledger before the cards collect it. The lesson promised to pay 7.1\u2019s debt, and the payment was exact: the circumcentre computed, not merely proved to exist. It borrowed the centroid\u2019s $2 : 1$ fact from Chapter 3 and repaid it with interest, turning that ratio into Euler\u2019s line and the line into a circle. It kept every promise about honesty: each centre verified by a machine check, the theorem witnessed on a second triangle, the degenerate cases counted rather than waved away, and Feuerbach\u2019s theorem stated at the border with its proof honestly routed to the book that owns the machinery. The remaining cards compress all of it into five lines and ten terms; the quiz and the fifteen exercises then put the machine in your hands. Run every drill the long way at least once — altitudes written, bisectors written, averages taken — and the shortcuts will be safe forever, because you will know precisely which computations they abbreviate.',
    },

    /* -------------------------------------------------------------- */
    /* 8. collected law: formula cards                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Five cards collect the lesson in the form the revision sheet wants: the ratio that defines Euler\u2019s line, the vector identity that packs it, the centre and radius of the nine-point circle, and the homothety pair that proves both. Each card carries its witness from the lesson\u2019s triangle — the same numbers the engine recomputed before a word of prose was trusted.',
    },
    {
      kind: 'formula',
      name: 'Euler\u2019s line ratio',
      latex: 'OG : GH = 1 : 2, \\quad |OH| = 3\\,|OG|, \\quad |GN| = \\tfrac{1}{6}|OH|',
      note: 'the centroid divides the segment from the circumcentre to the orthocentre in the ratio 1 : 2 from O — witness: |OG| = √2/3 ≈ 0.4714045, |GH| = 2√2/3 ≈ 0.9428090, |OH| = √2 ≈ 1.4142136, |GN| = √2/6 ≈ 0.2357023',
    },
    {
      kind: 'formula',
      name: 'The vector identity (Euler\u2019s line, packed)',
      latex: 'H = 3G - 2O, \\qquad G = \\tfrac{1}{3}(H + 2O)',
      note: 'given any two of the three centres the third is forced — witness: 3(8/3, 4/3) − 2(3, 1) = (8 − 6, 4 − 2) = (2, 2) = H; rerun on A(0,0), B(4,0), C(1,3): 3(5/3, 1) − 2(2, 1) = (1, 1) = H',
    },
    {
      kind: 'formula',
      name: 'The nine-point centre',
      latex: 'N = \\tfrac{1}{2}(O + H)',
      note: 'the midpoint of the Euler segment — witness: N = ((3+2)/2, (1+2)/2) = (2.5, 1.5); it lies on Euler\u2019s line, at |GN| = |OH|/6 from G',
    },
    {
      kind: 'formula',
      name: 'The nine-point radius',
      latex: 'r_9 = \\tfrac{R}{2}',
      note: 'exactly half the circumradius — witness: R = √10 ≈ 3.1622777 gives r₉ = √10/2 ≈ 1.5811388; all nine points at squared distance 2.5 from N; second triangle: R = √5 ≈ 2.2360680 gives √5/2 ≈ 1.1180340',
    },
    {
      kind: 'formula',
      name: 'The two homotheties (the proof, packed)',
      latex: 'H,\\ \\tfrac{1}{2}: X \\mapsto \\tfrac{1}{2}(X + H); \\qquad G,\\ -\\tfrac{1}{2}: X \\mapsto \\tfrac{3}{2}G - \\tfrac{1}{2}X',
      note: 'centre H scale 1/2 maps the circumcircle to the Euler-midpoint circle (vertices to (1,1), (4,1), (2,3); O to N); centre G scale −1/2 maps it to the side-midpoint circle (A to (4,2), B to (1,2), C to (3,0)); Euler\u2019s identity 3G = H + 2O makes the images one circle',
    },

    /* -------------------------------------------------------------- */
    /* 9. terms                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Orthocentre', def: 'The common point $H$ of the three altitudes of a triangle. Witness: $H = (2, 2)$ for the lesson\u2019s triangle — found by intersecting the altitude $x = 2$ from $C$ with the altitude of slope $-\\tfrac{1}{2}$ from $B$. In a right triangle it is the right-angle vertex itself.' },
        { term: 'Circumcentre', def: 'The common point $O$ of the three perpendicular bisectors, equidistant from all vertices: $|OA| = |OB| = |OC| = R$. Witness: $O = (3, 1)$ with $R = \\sqrt{10} \\approx 3.1622777$; the circle it centres passes through all three vertices (the circumcircle of Lesson 7.1).' },
        { term: 'Centroid', def: 'The common point $G$ of the three medians: the average of the vertices, $G = \\tfrac{1}{3}(A + B + C)$, dividing each median $2 : 1$ from the vertex. Witness: $G = (\\tfrac{8}{3}, \\tfrac{4}{3}) = (2.6667, 1.3333)$, sitting at $t = \\tfrac{2}{3}$ of each median from its vertex.' },
        { term: 'Euler line', def: 'The line through $O$, $G$ and $H$ — collinear for every triangle, with $OG : GH = 1 : 2$, packed as $H = 3G - 2O$. Witness: the line $y = -x + 4$ through $(3, 1)$, $(\\tfrac{8}{3}, \\tfrac{4}{3})$, $(2, 2)$. In the equilateral case it degenerates to a single point.' },
        { term: 'Altitude foot', def: 'The point where an altitude meets its side\u2019s line. Witness feet: $(2, 0)$ from $C$ onto $AB$, $(1.2, 2.4)$ from $B$ onto $AC$, $(3, 3)$ from $A$ onto $BC$. Each foot is collinear with its vertex and the orthocentre, and is the midpoint of $H$ and the altitude\u2019s second crossing of the circumcircle.' },
        { term: 'Euler midpoint', def: 'The midpoint of a segment from a vertex to the orthocentre: the image of the vertex under the homothety centre $H$ scale $\\tfrac{1}{2}$. Witness: $(1, 1)$, $(4, 1)$, $(2, 3)$. Not to be confused with the altitude feet — the two families both live on the altitudes but do not coincide (except in special triangles).' },
        { term: 'Nine-point circle', def: 'The circle through the three side midpoints, the three altitude feet and the three Euler midpoints — the image of the circumcircle under both homotheties (centre $H$ scale $\\tfrac{1}{2}$, centre $G$ scale $-\\tfrac{1}{2}$). Centre $N = \\tfrac{1}{2}(O + H)$, radius $R/2$. In a right triangle it has the Euler segment as a diameter.' },
        { term: 'Nine-point centre', def: 'The point $N$, midpoint of the Euler segment from $O$ to $H$. Witness: $N = (2.5, 1.5)$, at squared distance $2.5$ from all nine points, and $\\tfrac{\\sqrt{2}}{6} \\approx 0.2357023$ from the centroid — the centroid lies INSIDE the circle, never on it.' },
        { term: 'Feuerbach\u2019s theorem', def: 'The nine-point circle is internally tangent to the incircle and externally tangent to all three excircles. Witnessed here to seven decimals: $|NI| = 0.0931350 = R/2 - r$ with $r = 1.4880039$; proof deferred to the trigonometry book (it runs on Euler\u2019s $|OI|^2 = R^2 - 2Rr$).' },
        { term: 'Homothety', def: 'A map $X \\mapsto C + k(X - C)$: every segment scaled by $k$ about a centre $C$; circles map to circles of radius $|k|$ times as big. The nine-point proof runs on two of them: centre $H$ scale $\\tfrac{1}{2}$ and centre $G$ scale $-\\tfrac{1}{2}$, reconciled by $3G = H + 2O$.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. quiz (key [4,2,1,0,3] — PINNED)                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'On the witness triangle A(0, 0), B(6, 0), C(2, 4), the orthocentre is —',
          options: [
            '(3, 1) — where the perpendicular bisectors meet',
            '(8/3, 4/3) — the average of the vertices',
            '(2.5, 1.5) — the midpoint of the Euler segment',
            '(2, 4) — the tallest vertex',
            '(2, 2) — where the altitudes x = 2 and y = −(x − 6)/2 cross',
          ],
          answer: 4,
          explain: 'The orthocentre is the altitudes\u2019 meeting point: the altitude from C is the vertical $x = 2$ (AB is horizontal) and the altitude from B has slope $-\\tfrac{1}{2}$ (AC has slope 2), and at $x = 2$ the second gives $y = 2$. Option (a) is the circumcentre — bisectors, not altitudes. Option (b) is the centroid, the vertex average. Option (c) is the nine-point centre N, the midpoint of OH. Option (d) is the vertex C itself, a point no centre generally occupies. Only (e) names the altitude intersection (2, 2), and the third altitude $y = x$ passes through it as the concurrence check.',
        },
        {
          q: 'On each median of a triangle, the centroid divides it in the ratio —',
          options: [
            '1 : 2 counted from the vertex (the vertex gets the short piece)',
            '1 : 1 — the midpoint of the median',
            '2 : 1 from the vertex (AG : GM = 2 : 1)',
            '3 : 1 from the vertex',
            'it depends on the triangle\u2019s shape',
          ],
          answer: 2,
          explain: 'The Chapter 3 median fact, verified in this lesson\u2019s Section 2: the centroid sits at $t = \\tfrac{2}{3}$ along each median from its vertex, so the piece from vertex to centroid is TWICE the piece from centroid to midpoint — witness: $A = (0,0)$ to the midpoint $(4, 2)$ passes through $G = (\\tfrac{8}{3}, \\tfrac{4}{3})$ at exactly $t = \\tfrac{2}{3}$. Option (a) reads the ratio backwards. Option (b) confuses the centroid with the midpoint. Option (d) invents a ratio no median carries. Option (e) is the classic dodge — the ratio is universal, which is precisely why the homothety proof of Euler\u2019s line works for every triangle.',
        },
        {
          q: 'Euler\u2019s line carries the circumcentre O, the centroid G and the orthocentre H. On that line —',
          options: [
            'OG : GH = 2 : 1 — G sits two-thirds of the way from O to H',
            'OG : GH = 1 : 2 — G sits one-third of the way from O to H',
            'OG = GH — G is the midpoint of OH',
            'the three points make a right angle at G',
            'the three points are collinear only for acute triangles',
          ],
          answer: 1,
          explain: 'Euler\u2019s identity $H = 3G - 2O$ rearranges to $H - G = 2(G - O)$: the vector from $G$ to $H$ is twice the vector from $O$ to $G$, so $OG : GH = 1 : 2$ and $G$ is one-third of the way from $O$ to $H$. Witness: $OG = (-\\tfrac{1}{3}, \\tfrac{1}{3})$, $GH = (-\\tfrac{2}{3}, \\tfrac{2}{3}) = 2\\,OG$, with $|OG| = \\tfrac{\\sqrt{2}}{3} \\approx 0.4714045$ and $|GH| = \\tfrac{2\\sqrt{2}}{3} \\approx 0.9428090$. Option (a) flips the ratio. Option (c) is the nine-point centre N\u2019s job — N, not G, is the midpoint of OH. Option (d) invents an angle; the three points are collinear. Option (e) is false: the collinearity holds for every triangle, acute, right or obtuse.',
        },
        {
          q: 'The nine-point circle\u2019s radius is always —',
          options: [
            'R/2 — exactly half the circumradius',
            'R — the same as the circumradius',
            '2R — twice the circumradius',
            'R/√2 — the circumradius shrunk by the diagonal factor',
            'R/3 — one-third of the circumradius',
          ],
          answer: 0,
          explain: 'The homothety proof settles it in one line: the maps that produce the nine points are homotheties of scale $\\tfrac{1}{2}$ (centre H) and $-\\tfrac{1}{2}$ (centre G), and a homothety of scale $k$ scales every radius by $|k|$ — so the image circles have radius $R/2$, and Euler\u2019s identity $3G = H + 2O$ makes them ONE circle of radius $R/2$. Witness: $R = \\sqrt{10} \\approx 3.1622777$ gives nine-point radius $\\tfrac{\\sqrt{10}}{2} \\approx 1.5811388$, and all nine squared distances from $N$ read $2.5 = R^2/4$. Option (b) forgets the shrinking. Option (c) would be an ENLARGEMENT, the opposite of what happens. Option (d) is the diagonal-shrink factor from turns, imported from a different chapter. Option (e) confuses the centroid\u2019s distance from N ($|OH|/6$, a length along the line) with the radius.',
        },
        {
          q: 'On the witness triangle, the nine-point centre N is —',
          options: [
            '(2, 2) — the orthocentre itself',
            '(3, 1) — the circumcentre itself',
            '(8/3, 4/3) — the centroid, which sits inside the circle',
            '(2.5, 1.5) — the midpoint of OH',
            '(1.5, 2.5) — the midpoint of OH with the coordinates swapped',
          ],
          answer: 3,
          explain: 'The nine-point centre is the midpoint of the Euler segment: $N = \\tfrac{1}{2}(O + H) = \\tfrac{1}{2}\\bigl((3, 1) + (2, 2)\\bigr) = (2.5, 1.5)$, and the census shows every one of the nine points at squared distance $2.5$ from it. Option (a) is H — H lies on the nine-point circle only in a RIGHT triangle (there $|OH| = R$ makes OH a diameter), never in general. Option (b) is O — same story: the circumcentre rides the nine-point circle only in the right-triangle collapse. Option (c) is G, which sits INSIDE the circle at distance $\\tfrac{\\sqrt{2}}{6} \\approx 0.2357023$ from N — a classic trap. Option (e) is the coordinate-swap slip; the x-coordinate is the average of 3 and 2, not of 1 and 2.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1-L6, full step solutions)           */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the centres, the line and the circle',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the centroid of the witness triangle $A = (0, 0)$, $B = (6, 0)$, $C = (2, 4)$ by the average formula, and verify the $2 : 1$ median fact on the median from $A$.',
              solution: [
                'Sol. The medians meet at the average of the vertices: $G = \\bigl(\\tfrac{0 + 6 + 2}{3}, \\tfrac{0 + 0 + 4}{3}\\bigr) = (\\tfrac{8}{3}, \\tfrac{4}{3}) = (2.6667, 1.3333)$.',
                'The median from $A$ runs to the midpoint of $BC$: $\\bigl(\\tfrac{6+2}{2}, \\tfrac{0+4}{2}\\bigr) = (4, 2)$.',
                'Parametrise the median: $(4t, 2t)$ runs from $A$ at $t = 0$ to $(4, 2)$ at $t = 1$.',
                'Set $\\tfrac{8}{3} = 4t$: $t = \\tfrac{2}{3}$ — the centroid sits two-thirds of the way from the vertex, so $AG : GM = 2 : 1$.',
                'Check the second coordinate: $\\tfrac{2}{3} \\times 2 = \\tfrac{4}{3}$ — the same $t$ fits both coordinates, as it must.',
                'Hence $G = (\\tfrac{8}{3}, \\tfrac{4}{3}) = (2.6667, 1.3333)$, at $t = \\tfrac{2}{3}$ along each median from its vertex.',
              ],
              answer: 'G = (8/3, 4/3) = (2.6667, 1.3333), at t = 2/3 of the way along each median',
            },
            {
              q: 'Given that the circumcentre of the witness triangle is $O = (3, 1)$, verify with the distance machine that $O$ is equidistant from all three vertices, and state the circumradius.',
              solution: [
                'Sol. Run the distance machine three times, one per vertex.',
                'To $A = (0, 0)$: $|OA| = \\sqrt{(3-0)^2 + (1-0)^2} = \\sqrt{9 + 1} = \\sqrt{10}$.',
                'To $B = (6, 0)$: $|OB| = \\sqrt{(3-6)^2 + (1-0)^2} = \\sqrt{9 + 1} = \\sqrt{10}$.',
                'To $C = (2, 4)$: $|OC| = \\sqrt{(3-2)^2 + (1-4)^2} = \\sqrt{1 + 9} = \\sqrt{10}$.',
                'All three read $\\sqrt{10} \\approx 3.1622777$ — equal, so $O$ is the circumcentre by definition and $R = \\sqrt{10} \\approx 3.1622777$.',
                'Hence $OA = OB = OC = \\sqrt{10} \\approx 3.1622777$: one centre, three equal radii.',
              ],
              answer: 'OA = OB = OC = √10 ≈ 3.1622777, so R = √10 ≈ 3.1622777',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the orthocentre of the witness triangle $A = (0, 0)$, $B = (6, 0)$, $C = (2, 4)$ from the altitude equations, and verify that the third altitude passes through it.',
              solution: [
                'Sol. Side $AC$ has slope $\\tfrac{4 - 0}{2 - 0} = 2$, so the altitude from $B$ has slope $-\\tfrac{1}{2}$: $y = -\\tfrac{1}{2}(x - 6)$.',
                'Side $AB$ is horizontal, so the altitude from $C$ is the vertical line $x = 2$.',
                'Substitute $x = 2$ into the first altitude: $y = -\\tfrac{1}{2}(2 - 6) = -\\tfrac{1}{2}(-4) = 2$. So $H = (2, 2)$.',
                'Third altitude: side $BC$ has slope $\\tfrac{4 - 0}{2 - 6} = -1$, so the altitude from $A$ has slope $+1$: the line $y = x$.',
                'Check: $H = (2, 2)$ satisfies $2 = 2$ — the third altitude passes through it, and the dot product of $(-2, -2)$ (from $H$ to $A$) with $(-4, 4)$ (from $B$ to $C$) is $8 - 8 = 0$.',
                'Hence $H = (2, 2)$, witnessed by all three altitudes.',
              ],
              answer: 'H = (2, 2), and the third altitude y = x passes through it',
            },
            {
              q: 'For the witness triangle, $O = (3, 1)$ and $H = (2, 2)$. Find the nine-point centre $N$ and the nine-point radius, as a surd and a decimal.',
              solution: [
                'Sol. The nine-point centre is the midpoint of the Euler segment: $N = \\tfrac{1}{2}(O + H) = \\bigl(\\tfrac{3 + 2}{2}, \\tfrac{1 + 2}{2}\\bigr) = (2.5, 1.5)$.',
                'The circumradius is $R = \\sqrt{10} \\approx 3.1622777$ (verified on $A$, $B$, $C$ in the L1 drill).',
                'The nine-point radius is half the circumradius: $r_9 = \\tfrac{R}{2} = \\tfrac{\\sqrt{10}}{2} \\approx 1.5811388$.',
                'Spot-check the radius machine on one nine-point point, the side midpoint $(3, 0)$: $|N(3,0)|^2 = 0.5^2 + 1.5^2 = 2.5 = (\\tfrac{\\sqrt{10}}{2})^2$ — the radius is honest.',
                'Hence $N = (2.5, 1.5)$ with nine-point radius $\\sqrt{10}/2 \\approx 1.5811388$.',
              ],
              answer: 'N = (2.5, 1.5), radius √10/2 ≈ 1.5811388',
            },
            {
              q: 'Compute the three Euler midpoints of the witness triangle (the midpoints of $AH$, $BH$, $CH$ with $H = (2, 2)$), and verify that each lies at squared distance $2.5$ from $N = (2.5, 1.5)$.',
              solution: [
                'Sol. Midpoint of $AH$: $A = (0, 0)$, $H = (2, 2)$, so $\\bigl(\\tfrac{0+2}{2}, \\tfrac{0+2}{2}\\bigr) = (1, 1)$.',
                'Midpoint of $BH$: $B = (6, 0)$, so $\\bigl(\\tfrac{6+2}{2}, \\tfrac{0+2}{2}\\bigr) = (4, 1)$.',
                'Midpoint of $CH$: $C = (2, 4)$, so $\\bigl(\\tfrac{2+2}{2}, \\tfrac{4+2}{2}\\bigr) = (2, 3)$.',
                'Distance audit from $N = (2.5, 1.5)$: $(1, 1)$ gives $1.5^2 + 0.5^2 = 2.5$; $(4, 1)$ gives $1.5^2 + 0.5^2 = 2.5$; $(2, 3)$ gives $0.5^2 + 1.5^2 = 2.5$.',
                'Hence the Euler midpoints are $(1, 1)$, $(4, 1)$, $(2, 3)$, each at distance² 2.5 from N — the third family on the nine-point circle.',
              ],
              answer: '(1, 1), (4, 1), (2, 3) — each at distance² 2.5 from N',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Compute the three altitude feet of the witness triangle, and verify that each lies at squared distance $2.5$ from $N = (2.5, 1.5)$.',
              solution: [
                'Sol. Foot from $C$ onto $AB$: the altitude is the vertical $x = 2$ and $AB$ is the x-axis, so the foot is $(2, 0)$.',
                'Foot from $B$ onto $AC$: points of $AC$ ($y = 2x$) look like $(t, 2t)$; perpendicularity to $(1, 2)$ gives $(6 - t) - 4t = 0$, so $t = \\tfrac{6}{5}$ and the foot is $(1.2, 2.4)$.',
                'Foot from $A$ onto $BC$: the line $BC$ is $y = 6 - x$; the perpendicular through $A$ is $y = x$; intersect: $x = 3$, so the foot is $(3, 3)$.',
                'Distance audit from $N$: $(2, 0)$ gives $0.5^2 + 1.5^2 = 2.5$; $(1.2, 2.4)$ gives $1.3^2 + 0.9^2 = 1.69 + 0.81 = 2.5$; $(3, 3)$ gives $0.5^2 + 1.5^2 = 2.5$.',
                'Hence the feet are (2, 0), (1.2, 2.4), (3, 3), each at distance² 2.5 from N — the second family on the nine-point circle.',
              ],
              answer: 'feet (2, 0), (1.2, 2.4), (3, 3), each at distance² 2.5 from N',
            },
            {
              q: 'The second-triangle drill. For $A = (0, 0)$, $B = (4, 0)$, $C = (1, 3)$, find $H$, $O$, $G$ and $N$, state the Euler line, and verify the nine-point census.',
              solution: [
                'Sol. $AB$ is horizontal, so the altitude from $C$ is $x = 1$; $AC$ has slope $3$, so the altitude from $B$ has slope $-\\tfrac{1}{3}$: $y = -\\tfrac{1}{3}(x - 4)$. At $x = 1$: $y = 1$. So $H = (1, 1)$.',
                'Bisector of $AB$: the vertical $x = 2$. Bisector of $AC$: through the midpoint $(0.5, 1.5)$ with slope $-\\tfrac{1}{3}$: at $x = 2$, $y = 1.5 - \\tfrac{1}{2} = 1$. So $O = (2, 1)$, and $R = |OA| = \\sqrt{5} \\approx 2.2360680$.',
                'Centroid: $G = (\\tfrac{0+4+1}{3}, \\tfrac{0+0+3}{3}) = (\\tfrac{5}{3}, 1) = (1.6667, 1)$.',
                'Euler audit: $OG = (-\\tfrac{1}{3}, 0)$ and $GH = (-\\tfrac{2}{3}, 0) = 2\\,OG$ — the line is $y = 1$, ratio $1 : 2$. Nine-point centre: $N = \\tfrac{1}{2}(O + H) = (1.5, 1)$.',
                'Census: the nine points are the side midpoints $(2, 0)$, $(2.5, 1.5)$, $(0.5, 1.5)$; the feet $(1, 0)$, $(0.4, 1.2)$, $(2, 2)$; the Euler midpoints $(0.5, 0.5)$, $(2.5, 0.5)$, $(1, 2)$ — and each sits at squared distance $1.25 = \\tfrac{5}{4}$ from $N$ (e.g. $(0.4, 1.2)$: $1.1^2 + 0.2^2 = 1.21 + 0.04 = 1.25$).',
                'Hence O = (2, 1), G = (5/3, 1), H = (1, 1), N = (1.5, 1) on the line y = 1; all nine points at distance² 1.25 = 5/4 from N — the machine reruns unchanged.',
              ],
              answer: 'O = (2, 1), G = (5/3, 1), H = (1, 1), N = (1.5, 1); all nine at distance² 1.25 = 5/4 from N',
              figures: [
                {
                  caption: 'The second-triangle census for the L3 drill: A(0,0), B(4,0), C(1,3) with its Euler line y = 1 carrying H (1,1), N (1.5,1), G (5/3,1), O (2,1), and the nine-point circle of radius √5/2 ≈ 1.1180340 through all nine labelled points.',
                  svg: geo78SolSecond('Solution diagram: the second triangle A (0, 0), B (4, 0), C (1, 3) with Euler line y = 1 through H, N, G and O, and the nine-point circle of radius square root of 5 over 2 through the nine points in three colour families.'),
                },
              ],
            },
            {
              q: 'Compute the three side midpoints of the witness triangle and verify that each lies at squared distance $2.5$ from $N = (2.5, 1.5)$. Which family of the nine is this, and which homothety produces it?',
              solution: [
                'Sol. Midpoint of $AB$: $\\bigl(\\tfrac{0+6}{2}, \\tfrac{0+0}{2}\\bigr) = (3, 0)$.',
                'Midpoint of $BC$: $\\bigl(\\tfrac{6+2}{2}, \\tfrac{0+4}{2}\\bigr) = (4, 2)$.',
                'Midpoint of $CA$: $\\bigl(\\tfrac{2+0}{2}, \\tfrac{4+0}{2}\\bigr) = (1, 2)$.',
                'Distance audit from $N$: $(3, 0)$ gives $0.5^2 + 1.5^2 = 2.5$; $(4, 2)$ gives $1.5^2 + 0.5^2 = 2.5$; $(1, 2)$ gives $1.5^2 + 0.5^2 = 2.5$.',
                'Family: the side midpoints — the medial triangle\u2019s vertices, produced by the homothety centred at $G$ with scale $-\\tfrac{1}{2}$, which carries $A$ to $(4, 2)$, $B$ to $(1, 2)$, $C$ to $(3, 0)$.',
                'Hence the side midpoints (3, 0), (4, 2), (1, 2), each at distance² 2.5 from N.',
              ],
              answer: '(3, 0), (4, 2), (1, 2) — each at distance² 2.5 from N',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The find-the-centres drill. For the right triangle $A = (0, 0)$, $B = (6, 0)$, $C = (0, 4)$, find $H$, $O$, $G$ and $N$, the circumradius and the nine-point radius, the altitude foot from $A$, and count the distinct nine points.',
              solution: [
                'Sol. The right angle is at $A$, and the legs $AB$, $AC$ are themselves altitudes — so $H = A = (0, 0)$.',
                'The circumcentre of a right triangle is the hypotenuse midpoint: $O = \\bigl(\\tfrac{6+0}{2}, \\tfrac{0+4}{2}\\bigr) = (3, 2)$, and $R = |OB| = \\sqrt{13} \\approx 3.6055513$.',
                'Centroid: $G = (\\tfrac{0+6+0}{3}, \\tfrac{0+0+4}{3}) = (2, \\tfrac{4}{3}) = (2, 1.3333)$.',
                'Nine-point centre: $N = \\tfrac{1}{2}(O + H) = (1.5, 1)$; nine-point radius $\\tfrac{\\sqrt{13}}{2} \\approx 1.8027756$.',
                'Foot from $A$ onto $BC$ (the line $2x + 3y = 12$): the perpendicular from $A$ has direction $(2, 3)$, so the foot is $t(2, 3)$ with $2(2t) + 3(3t) = 12$: $t = \\tfrac{12}{13}$, foot $(\\tfrac{24}{13}, \\tfrac{36}{13}) = (1.8462, 2.7692)$.',
                'Count the nine: side midpoints $(3, 0)$, $(3, 2)$, $(0, 2)$; feet $(0, 0)$, $(0, 0)$, $(1.8462, 2.7692)$; Euler midpoints $(0, 0)$, $(3, 0)$, $(0, 2)$ — five DISTINCT points, all at squared distance $\\tfrac{13}{4} = 3.25$ from $N$ (e.g. $(3, 0)$: $1.5^2 + 1^2 = 3.25$).',
                'Hence H = (0, 0), O = (3, 2), G = (2, 4/3), N = (1.5, 1); R = √13 ≈ 3.6055513, nine-point radius √13/2 ≈ 1.8027756, foot (1.8462, 2.7692), five distinct nine points.',
              ],
              answer: 'H = (0, 0), O = (3, 2), G = (2, 4/3), N = (1.5, 1); R = √13 ≈ 3.6055513, nine-point radius √13/2 ≈ 1.8027756',
              figures: [
                {
                  caption: 'The find-the-centres drill: the right triangle A(0,0), B(6,0), C(0,4) with H = A, the median from A to O (3, 2), the centroid G (2, 4/3), the nine-point centre N (1.5, 1) with its circle of radius √13/2 ≈ 1.8027756, and the altitude foot (24/13, 36/13) on the hypotenuse.',
                  svg: geo78SolCentres('Solution diagram: the right triangle A (0, 0), B (6, 0), C (0, 4) with the right-angle mark at A, the orthocentre at A, the circumcentre O (3, 2) as hypotenuse midpoint, the centroid G (2, 4/3), the nine-point centre N (1.5, 1) with its circle, and the altitude foot on the hypotenuse.'),
                },
              ],
            },
            {
              q: 'Run both homotheties on the witness triangle: centre $H = (2, 2)$ with scale $\\tfrac{1}{2}$ applied to $A$, $B$, $C$, $O$; and centre $G = (\\tfrac{8}{3}, \\tfrac{4}{3})$ with scale $-\\tfrac{1}{2}$ applied to the same four points. Identify every image.',
              solution: [
                'Sol. The H-homothety maps $X$ to $H + \\tfrac{1}{2}(X - H) = \\tfrac{1}{2}(X + H)$.',
                'Images: $A \\mapsto \\tfrac{1}{2}(0 + 2, 0 + 2) = (1, 1)$; $B \\mapsto (4, 1)$; $C \\mapsto (2, 3)$ — the three Euler midpoints; $O \\mapsto \\tfrac{1}{2}(3 + 2, 1 + 2) = (2.5, 1.5) = N$.',
                'The G-homothety maps $X$ to $G - \\tfrac{1}{2}(X - G) = \\tfrac{3}{2}G - \\tfrac{1}{2}X$.',
                'Images: $A \\mapsto (4, 2)$; $B \\mapsto (1, 2)$; $C \\mapsto (3, 0)$ — the three side midpoints; $O \\mapsto \\tfrac{1}{2}(3G - O) = \\tfrac{1}{2}(8 - 3, 4 - 1) = (2.5, 1.5) = N$ again.',
                'Both images of the circumcircle are circles of radius $R/2$ centred at $N$ — one circle, because $3G = H + 2O$ makes the two image centres agree.',
                'Hence H, 1/2: (1, 1), (4, 1), (2, 3) and O ↦ N = (2.5, 1.5); G, −1/2: (4, 2), (1, 2), (3, 0) and O ↦ N again.',
              ],
              answer: 'H, 1/2: (1, 1), (4, 1), (2, 3) and O ↦ N = (2.5, 1.5); G, −1/2: (4, 2), (1, 2), (3, 0) and O ↦ N again',
            },
            {
              q: 'The equilateral collapse. For the equilateral triangle $A = (0, 0)$, $B = (2, 0)$, $C = (1, \\sqrt{3})$, show that $O = G = H$, find the nine-point centre and radius, and count the distinct nine points.',
              solution: [
                'Sol. The centroid: $G = (\\tfrac{0 + 2 + 1}{3}, \\tfrac{0 + 0 + \\sqrt{3}}{3}) = (1, \\tfrac{\\sqrt{3}}{3}) = (1, 0.5773503)$.',
                'By symmetry the circumcentre and orthocentre sit on the axis $x = 1$; the circumcentre is equidistant from all vertices: $|O A|^2 = 1 + y^2$ and $|OC|^2 = (\\sqrt{3} - y)^2$ give $1 + y^2 = 3 - 2\\sqrt{3}y + y^2$, so $y = \\tfrac{\\sqrt{3}}{3}$: $O = (1, 0.5773503) = G$.',
                'The orthocentre lies on all three altitudes; the altitude from $C$ is the vertical $x = 1$ and the altitude from $A$ has slope $\\tfrac{1}{\\sqrt{3}}$... through $(1, \\tfrac{\\sqrt{3}}{3})$ it passes: $H = (1, 0.5773503) = O = G$ — all three centres coincide.',
                'Euler\u2019s line degenerates to a point; $N = \\tfrac{1}{2}(O + H) = (1, 0.5773503)$ — the same point. Circumradius $R = \\tfrac{2}{\\sqrt{3}} \\approx 1.1547005$, nine-point radius $\\tfrac{1}{\\sqrt{3}} \\approx 0.5773503 = R/2$.',
                'Count the nine: the three altitude feet coincide with the three side midpoints $(1, 0)$, $(1.5, 0.8660)$, $(0.5, 0.8660)$; the Euler midpoints are $(0.5, 0.2887)$, $(1.5, 0.2887)$, $(1, 1.1547)$ — SIX distinct points, each at squared distance $\\tfrac{1}{3} = 0.3333333$ from the shared centre.',
                'Hence O = G = H = (1, 0.5773503); nine-point radius 1/√3 ≈ 0.5773503; six distinct points at distance² 1/3 from it.',
              ],
              answer: 'O = G = H = (1, 0.5773503); nine-point radius 1/√3 ≈ 0.5773503; six distinct points at distance² 1/3',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The Euler-ratio chase. A triangle has circumcentre $O = (1, 2)$ and orthocentre $H = (5, 8)$. Find $G$ and $N$, and verify the full ratio audit: $OG : GH = 1 : 2$, $|OH| = 3|OG|$, $|GN| = |OH|/6$.',
              solution: [
                'Sol. Euler\u2019s identity runs in reverse: $G = \\tfrac{1}{3}(H + 2O) = \\tfrac{1}{3}\\bigl((5, 8) + (2, 4)\\bigr) = (\\tfrac{7}{3}, 4) = (2.3333, 4)$.',
                'The nine-point centre: $N = \\tfrac{1}{2}(O + H) = (3, 5)$.',
                'Vectors: $OG = (\\tfrac{7}{3} - 1, 4 - 2) = (\\tfrac{4}{3}, 2)$ and $GH = (5 - \\tfrac{7}{3}, 8 - 4) = (\\tfrac{8}{3}, 4) = 2\\,OG$ — ratio $1 : 2$.',
                'Lengths: $|OH| = \\sqrt{16 + 36} = \\sqrt{52} = 2\\sqrt{13} \\approx 7.2111026$; $|OG| = \\tfrac{2\\sqrt{13}}{3} \\approx 2.4037009$; $|GH| = \\tfrac{4\\sqrt{13}}{3} \\approx 4.8074017$ — and indeed $2.4037009 : 4.8074017 = 1 : 2$ with $3|OG| = |OH|$.',
                'Midpoint audit: $|GN| = \\sqrt{(3 - \\tfrac{7}{3})^2 + 1^2} = \\tfrac{\\sqrt{13}}{3} \\approx 1.2018504 = \\tfrac{2\\sqrt{13}}{6} = |OH|/6$.',
                'Hence G = (7/3, 4) = (2.3333, 4), N = (3, 5); |OG| = 2√13/3 ≈ 2.4037009, |GH| = 4√13/3 ≈ 4.8074017 in ratio 1 : 2, |GN| = √13/3 ≈ 1.2018504 = |OH|/6 with |OH| = 2√13 ≈ 7.2111026.',
              ],
              answer: 'G = (7/3, 4) = (2.3333, 4), N = (3, 5); |OG| = 2√13/3 ≈ 2.4037009, |GH| = 4√13/3 ≈ 4.8074017 (1 : 2), |GN| = √13/3 ≈ 1.2018504 = |OH|/6 with |OH| = 2√13 ≈ 7.2111026',
              figures: [
                {
                  caption: 'The Euler-ratio chase on the witness line: O (3, 1), G (8/3, 4/3), N (2.5, 1.5) and H (2, 2) with the vector arrows, the 1 : 2 ratio ticks, and the four audited lengths |OG| = √2/3 ≈ 0.4714045, |GH| = 2√2/3 ≈ 0.9428090, |OH| = √2 ≈ 1.4142136, |GN| = √2/6 ≈ 0.2357023.',
                  svg: geo78SolEuler('Solution diagram: Euler line through O, G, N and H with the amber vector OG and red vector GH, ratio ticks one and two, and the four lengths OG, GH, OH and GN labelled with their surd and decimal values.'),
                },
              ],
            },
            {
              q: 'The reflection engine. For the witness triangle, verify that the reflection of $H = (2, 2)$ in the side $AC$ (the line $y = 2x$) is $P_B = (0.4, 2.8)$, that $P_B$ lies on the circumcircle, and that the foot of the altitude from $B$ is the midpoint of $H$ and $P_B$. State the corresponding points $P_C$ and $P_A$ for the other two sides.',
              solution: [
                'Sol. Reflect $H$ in the line $y = 2x$ through the origin with direction $(1, 2)$: the foot of the perpendicular from $H$ is $\\bigl(\\tfrac{H \\cdot (1,2)}{5}\\bigr)(1, 2) = \\tfrac{6}{5}(1, 2) = (1.2, 2.4)$ — the altitude foot itself.',
                'The reflection is $2 \\times (1.2, 2.4) - (2, 2) = (0.4, 2.8) = P_B$.',
                'Circumcircle check: $|P_B O|^2 = (0.4 - 3)^2 + (2.8 - 1)^2 = 6.76 + 3.24 = 10 = R^2$ — $P_B$ lies on the circumcircle.',
                'The foot is the midpoint of $H$ and $P_B$: $\\tfrac{1}{2}\\bigl((2, 2) + (0.4, 2.8)\\bigr) = (1.2, 2.4)$ — so the foot is the image of $P_B$ under the homothety centre $H$ scale $\\tfrac{1}{2}$.',
                'The same run on the other sides: reflecting $H$ in $AB$ gives $P_C = (2, -2)$ (midpoint $(2, 0)$, the foot from $C$); reflecting in $BC$ gives $P_A = (4, 4)$ (midpoint $(3, 3)$, the foot from $A$) — both verified on the circumcircle.',
                'Hence P_B = (0.4, 2.8), P_C = (2, −2), P_A = (4, 4), all on the circumcircle, with the feet as the midpoints of H with each P.',
              ],
              answer: 'P_B = (0.4, 2.8), P_C = (2, −2), P_A = (4, 4), all on the circumcircle; the feet are the midpoints of H with P_B, P_C, P_A',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove $H = 3G - 2O$ from the median homothety (the derivation of Section 3, written out in full), then witness the identity on the second triangle $A = (0, 0)$, $B = (4, 0)$, $C = (1, 3)$ by computing both sides.',
              solution: [
                'Sol. The homothety centred at $G$ with scale $-\\tfrac{1}{2}$ maps each vertex to the opposite side\u2019s midpoint: the image of $A$ is $G - \\tfrac{1}{2}(A - G) = \\tfrac{3}{2}G - \\tfrac{1}{2}A = \\tfrac{1}{2}(3G - A) = \\tfrac{1}{2}(B + C)$, because $3G = A + B + C$.',
                'A homothety maps lines to parallel lines: the altitude from $A$ (perpendicular to $BC$) maps to the line through the midpoint of $BC$ perpendicular to $BC$ — the perpendicular bisector of $BC$. All three altitudes map to all three perpendicular bisectors.',
                'So the image of the altitudes\u2019 intersection $H$ is the bisectors\u2019 intersection $O$: $G - \\tfrac{1}{2}(H - G) = O$.',
                'Rearrange: $\\tfrac{3}{2}G - \\tfrac{1}{2}H = O$, so $3G - H = 2O$, i.e. $H = 3G - 2O$ — and $H - G = 2(G - O)$ gives the collinearity and the ratio $OG : GH = 1 : 2$ at once.',
                'Witness on the second triangle: $G = (\\tfrac{5}{3}, 1)$, $O = (2, 1)$, so $3G - 2O = (5 - 4, 3 - 2) = (1, 1)$ — and the altitude computation gave $H = (1, 1)$. Both sides agree exactly.',
                'Hence H = 3G − 2O is proved and witnessed; on A(0,0), B(4,0), C(1,3): OG = (−1/3, 0), GH = (−2/3, 0) = 2 × OG.',
              ],
              answer: 'H = 3G − 2O holds; on A(0,0), B(4,0), C(1,3): OG = (−1/3, 0), GH = (−2/3, 0) = 2 × OG',
            },
            {
              q: 'The Feuerbach witness. Compute the incentre and inradius of the witness triangle (sides $a = 4\\sqrt{2}$, $b = 2\\sqrt{5}$, $c = 6$, area $12$), then verify $|NI| = R/2 - r$ to seven decimals, and state what this witnesses and why the proof is deferred.',
              solution: [
                'Sol. Semiperimeter: $s = \\tfrac{4\\sqrt{2} + 2\\sqrt{5} + 6}{2} = 8.0644951$. Inradius: $r = \\tfrac{\\text{area}}{s} = \\tfrac{12}{8.0644951} = 1.4880039$.',
                'Incentre by side-length weights: $I = \\tfrac{aA + bB + cC}{a + b + c} = \\bigl(\\tfrac{4.4721360 \\times 6 + 6 \\times 2}{16.1289902}, \\tfrac{6 \\times 4}{16.1289902}\\bigr) = (2.4076, 1.4880)$.',
                'The height of $I$ over $AB$ equals $r$ — the incircle touches $y = 0$, as it must.',
                'Measure: $|NI| = \\sqrt{(2.5 - 2.4076)^2 + (1.5 - 1.4880)^2} = 0.0931350$, and $R/2 - r = 1.5811388 - 1.4880039 = 0.0931350$ — equal to all printed decimals.',
                'Centre distance = difference of radii: that is internal tangency, witnessed. The excircles repeat it with sums: $|N I_A| = 6.5652709 = R/2 + r_A$, $|N I_B| = 4.9215621$, $|N I_C| = 7.3936980$ — Feuerbach\u2019s theorem witnessed on all four circles.',
                'Hence I = (2.4076, 1.4880), r = 1.4880039, |NI| = 0.0931350 = R/2 − r with R/2 = 1.5811388: internal tangency witnessed; the proof waits for Euler\u2019s $|OI|^2 = R^2 - 2Rr$ in the trigonometry book.',
              ],
              answer: 'I = (2.4076, 1.4880), r = 1.4880039, |NI| = 0.0931350 = R/2 − r (with R/2 = 1.5811388): internal tangency',
            },
          ],
        },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
