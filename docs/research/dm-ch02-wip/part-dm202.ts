import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm202 seat:     */
/* green-ink / teal / amber family, the growth-census hues; every      */
/* hex pinned by the spec, the cross-seat collision law honored —      */
/* dm202c, never a bare dm)                                            */
/* ------------------------------------------------------------------ */
const dm202c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the axes themselves
  teal: '#0d9488', // vivid teal — curves, census dots, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, witnesses, moving points
  red: '#dc2626', // vivid red — warnings, verdicts, traps
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f202 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm202 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the XML law holds: inside these strings, < is &lt; and      */
/* & is &amp;, never raw; the halo variant strokes white BEHIND the    */
/* glyph via paint-order)                                              */
/* ------------------------------------------------------------------ */
const dm202Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm202c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f202}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm202Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm202c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f202}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm202c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm202Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm202c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm202Dot = (x: number, y: number, color = dm202c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm202Circ = (cx: number, cy: number, r: number, color = dm202c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm202Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm202Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm202Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm202c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm202Line(sx, sy, ex, ey, color, w, dash) + dm202Head(x2, y2, ux, uy, color) +
    (both ? dm202Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — disc r = 17, digit ≥ 10.5, dark digit, colour in the ring */
const dm202Badge = (x: number, y: number, s: string, ring = dm202c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm202c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f202}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** filled polygon through points — the cone and band fills */
const dm202Poly = (pts: Array<[number, number]>, fill: string, fillOp: number): string => {
  const s = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  return `<polygon points="${s}" fill="${fill}" fill-opacity="${fillOp}" stroke="none"/>`
}

/** code-computed smooth curve through sample points (Catmull-Rom      */
/** converted to cubic Bézier segments — the growth curves, drawn;      */
/** optional dash separates the braided pair on the census chart)      */
const dm202Smooth = (pts: Array<[number, number]>, color: string, w: number, dash = ''): string => {
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm202Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the certificate picture: the spine polynomial      */
/* f(x) = 3x² + 7x + 2 drawn against the ceiling 12x² and the floor    */
/* 3x² — the sandwich cone, every point computed from the arithmetic   */
/* ------------------------------------------------------------------ */
const dm202F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE CERTIFICATE PICTURE — THE SPINE INSIDE THE 3x²..12x² CONE', 13, dm202c.ink, 'middle', '700'))
  const px = (x: number): number => 80 + x * 61
  const py = (y: number): number => 350 - y * (290 / 1200)
  // gridlines and axis
  for (const gv of [0, 300, 600, 900, 1200]) {
    parts.push(dm202Line(px(0), py(gv), px(10), py(gv), gv === 0 ? dm202c.green : dm202c.faint, gv === 0 ? 2.4 : 1.3))
    parts.push(dm202Txt(70, py(gv) + 4, `${gv}`, 10, dm202c.mid, 'end'))
  }
  for (const gx of [1, 5, 10]) {
    parts.push(dm202Line(px(gx), py(0), px(gx), py(0) + 6, dm202c.faint, 1.5))
    parts.push(dm202Txt(px(gx), py(0) + 20, `x = ${gx}`, 10, dm202c.mid, 'middle'))
  }
  // the cone fill between 3x² and 12x²
  const cone: Array<[number, number]> = []
  for (let x = 0; x <= 10.001; x += 0.5) cone.push([px(x), py(3 * x * x)])
  for (let x = 10; x >= -0.001; x -= 0.5) cone.push([px(x), py(12 * x * x)])
  parts.push(dm202Poly(cone, dm202c.faint, 0.28))
  // the three curves, code-computed
  const ceil: Array<[number, number]> = []
  const spine: Array<[number, number]> = []
  const floor: Array<[number, number]> = []
  for (let x = 0; x <= 10.001; x += 0.5) {
    ceil.push([px(x), py(12 * x * x)])
    spine.push([px(x), py(3 * x * x + 7 * x + 2)])
    floor.push([px(x), py(3 * x * x)])
  }
  parts.push(dm202Smooth(ceil, dm202c.amber, 3))
  parts.push(dm202Smooth(floor, dm202c.teal, 3))
  parts.push(dm202Smooth(spine, dm202c.green, 3.6))
  // labels
  parts.push(dm202Halo(688, 54, 'the ceiling: 12x² (C = 12)', 11, dm202c.amber, 'end', '700'))
  parts.push(dm202Halo(600, 226, 'f(x) = 3x² + 7x + 2', 11.5, dm202c.green, 'end', '700'))
  parts.push(dm202Halo(688, 298, 'the floor: 3x² (C = 3)', 11, dm202c.teal, 'end', '700'))
  // the spread at x = 10
  parts.push(dm202Line(px(10), py(1200), px(10), py(300), dm202c.red, 1.6, '5 4'))
  parts.push(dm202Halo(672, 168, 'at x = 10: 300 ≤ 372 ≤ 1200', 10.5, dm202c.red, 'end', '700'))
  // the pinned witnesses
  parts.push(dm202Dot(px(1), py(12), dm202c.orange, 5))
  parts.push(dm202Halo(152, 332, 'f(1) = 12 = 12·1² — the k = 1 witness', 10.5, dm202c.orange, 'start', '700'))
  parts.push(dm202Dot(px(10), py(372), dm202c.orange, 5))
  parts.push(dm202Halo(672, 262, 'f(10) = 372', 10.5, dm202c.orange, 'end', '700'))
  // footnotes
  parts.push(dm202Txt(380, 388, 'the O-certificate: 3x² + 7x + 2 ≤ 12x² for all x ≥ 1, since 7x ≤ 7x² and 2 ≤ 2x² — big-O with C = 12, k = 1', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 404, 'the Ω floor: 3x² ≤ 3x² + 7x + 2 for x ≥ 0 (C = 3) — hence Θ(x²) by the sandwich 3x² ≤ f(x) ≤ 12x²', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the definition machine: the C, k gate — small      */
/* inputs exempt, the bound holding for every x beyond the gate,       */
/* with the spine checked at x = 0, x = 1 and x = 10                   */
/* ------------------------------------------------------------------ */
const dm202F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE DEFINITION MACHINE — THE C, k GATE', 13, dm202c.ink, 'middle', '700'))
  // the C dial
  parts.push(dm202Badge(600, 74, 'C', dm202c.amber))
  parts.push(dm202Txt(600, 104, 'the constant C — how many copies of g cover f', 10.5, dm202c.amber, 'middle'))
  // the exempt zone
  parts.push(dm202Rect(60, 144, 180, 52, dm202c.panel2, 0.6, dm202c.sep, 1.4))
  parts.push(dm202Txt(150, 164, 'the small inputs (x ≤ k)', 10.5, dm202c.red, 'middle', '700'))
  parts.push(dm202Txt(150, 181, 'finitely many — EXEMPT', 10, dm202c.red, 'middle', '700'))
  // the promise zone
  parts.push(dm202Rect(250, 144, 450, 52, dm202c.faint, 0.35, dm202c.green, 1.6))
  parts.push(dm202Txt(475, 164, 'beyond the gate (x > k): |f(x)| ≤ C|g(x)| for EVERY x', 11, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Txt(475, 182, 'no exceptions, no gaps — the promise zone', 10, dm202c.tealInk, 'middle'))
  // the belt
  parts.push(dm202Line(60, 222, 700, 222, dm202c.green, 2.6))
  parts.push(dm202Head(706, 222, 1, 0, dm202c.green))
  parts.push(dm202Txt(380, 244, 'the input x grows to the right — the gate stands at k = 1', 10, dm202c.mid, 'middle'))
  // the gate badge
  parts.push(dm202Badge(240, 170, 'k', dm202c.orange))
  parts.push(dm202Txt(240, 132, 'the gate: k = 1', 11, dm202c.orange, 'middle', '700'))
  // the three check columns
  parts.push(dm202Rect(60, 262, 200, 116, dm202c.panel2, 0.5, dm202c.sep, 1.4))
  parts.push(dm202Txt(160, 284, 'x = 0 — inside the exempt zone', 10.5, dm202c.red, 'middle', '700'))
  parts.push(dm202Txt(160, 306, 'f(0) = 2, but 12·0² = 0', 11, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(160, 328, '2 ≤ 0 FALSE — and no problem:', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(160, 348, 'x = 0 ≤ k = 1: no promise was made', 10, dm202c.ink, 'middle'))
  parts.push(dm202Rect(280, 262, 200, 116, dm202c.panel, 0.6, dm202c.sep, 1.4))
  parts.push(dm202Txt(380, 284, 'x = 1 — at the gate itself', 10.5, dm202c.green, 'middle', '700'))
  parts.push(dm202Txt(380, 306, 'f(1) = 3 + 7 + 2 = 12', 11, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(380, 328, '12·1² = 12 — so 12 ≤ 12 TRUE', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 348, 'equality: the TIGHT witness', 10, dm202c.green, 'middle', '700'))
  parts.push(dm202Rect(500, 262, 200, 116, dm202c.faint, 0.4, dm202c.green, 1.4))
  parts.push(dm202Txt(600, 284, 'x = 10 — deep in the zone', 10.5, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Txt(600, 306, 'f(10) = 300 + 70 + 2 = 372', 11, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(600, 328, '12·10² = 1200: 372 ≤ 1200 TRUE', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(600, 348, 'the slack only widens as x grows', 10, dm202c.tealInk, 'middle'))
  // footnotes
  parts.push(dm202Txt(380, 402, 'why the gate must exist: with k = 0 the ratio f(x)/x² = 3 + 7/x + 2/x² blows up as x runs toward 0 — no finite C covers it', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 420, 'the definition asks for SOME pair (C, k): one exhibited witness pair settles the claim — here C = 12, k = 1', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 434, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the log ladder: log₂(1024) = 10 rungs, each rung   */
/* doubling n; the kilo note and the million rung, with fifty living   */
/* between rungs 5 and 6                                               */
/* ------------------------------------------------------------------ */
const dm202F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE LOG LADDER — log₂(1024) = 10 RUNGS TO A THOUSAND', 13, dm202c.ink, 'middle', '700'))
  const railL = 300, railR = 450
  parts.push(dm202Line(railL, 56, railL, 376, dm202c.green, 3))
  parts.push(dm202Line(railR, 56, railR, 376, dm202c.green, 3))
  let n = 1
  for (let i = 0; i <= 10; i++) {
    const y = 370 - i * 30
    const hot = i === 10
    parts.push(dm202Line(railL, y, railR, y, hot ? dm202c.orange : dm202c.teal, hot ? 4 : 2.6))
    parts.push(dm202Dot(railL, y, hot ? dm202c.orange : dm202c.teal, hot ? 5 : 4))
    parts.push(dm202Dot(railR, y, hot ? dm202c.orange : dm202c.teal, hot ? 5 : 4))
    parts.push(dm202Txt(railL - 14, y + 4, `${n}`, 11, hot ? dm202c.orange : dm202c.ink, 'end', '700'))
    parts.push(dm202Txt(railR + 14, y + 4, `${i}`, 11, dm202c.mid, 'start', '700'))
    n *= 2
  }
  parts.push(dm202Txt(railR + 14, 44, 'rung = log₂ n', 10.5, dm202c.mid, 'start', '700'))
  // the ×2 chain
  for (let i = 0; i < 9; i++) {
    parts.push(dm202Arrow(250, 370 - i * 30 - 5, 250, 370 - (i + 1) * 30 + 7, dm202c.faint, 1.6))
  }
  parts.push(dm202Txt(238, 222, '×2 each rung', 10.5, dm202c.tealInk, 'end', '700'))
  // the left law
  parts.push(dm202Txt(96, 96, 'the ladder law:', 11, dm202c.ink, 'start', '700'))
  parts.push(dm202Txt(96, 116, 'each rung DOUBLES n,', 10.5, dm202c.ink, 'start'))
  parts.push(dm202Txt(96, 134, 'so the rung count', 10.5, dm202c.ink, 'start'))
  parts.push(dm202Txt(96, 152, 'IS the logarithm', 10.5, dm202c.tealInk, 'start', '700'))
  // right callouts
  parts.push(dm202Txt(500, 96, 'log₂(1024) = 10 — ten rungs buy a thousand', 10.5, dm202c.orange, 'start', '700'))
  parts.push(dm202Txt(500, 136, 'the kilo note: 2¹⁰ = 1024, within 2.4% of 10³ = 1000', 10.5, dm202c.ink, 'start'))
  parts.push(dm202Txt(500, 176, 'twenty rungs buy a million: log₂(1,048,576) = 20', 10.5, dm202c.tealInk, 'start', '700'))
  parts.push(dm202Txt(500, 216, 'between rungs: log₂(50) = 5.6438562 — fifty', 10.5, dm202c.mid, 'start'))
  parts.push(dm202Txt(500, 234, 'lives between rung 5 (32) and rung 6 (64)', 10.5, dm202c.mid, 'start'))
  parts.push(dm202Txt(500, 274, 'the next station down: log₂(1000) ≈ 9.97 —', 10.5, dm202c.ink, 'start'))
  parts.push(dm202Txt(500, 292, 'just under ten, since 1000 &lt; 1024', 10.5, dm202c.ink, 'start'))
  // footnotes
  parts.push(dm202Txt(380, 400, 'the ladder reads both ways: n = 2 multiplied by itself rung-count times — the rung count IS the logarithm, base 2', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 418, 'the flattening: ten rungs reach 1024, ten more reach 1,048,576 — a thousand times higher for the same ten steps', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 434, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the growth hierarchy chart: the census classes     */
/* as curves on one grid, log-scale honest, with the n = 10 census    */
/* line and the factorial leaving the frame                            */
/* ------------------------------------------------------------------ */
const dm202F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE GROWTH CENSUS ON ONE GRID — LOG SCALE, HONEST', 13, dm202c.ink, 'middle', '700'))
  const px = (n: number): number => 100 + (n - 2) * 20
  const py = (v: number): number => 360 - v * 30
  const pows = ['1', '10', '10²', '10³', '10⁴', '10⁵', '10⁶', '10⁷', '10⁸', '10⁹', '10¹⁰']
  for (let i = 0; i <= 10; i++) {
    parts.push(dm202Line(100, py(i), 712, py(i), i === 0 ? dm202c.green : dm202c.faint, i === 0 ? 2.2 : 1.2))
    parts.push(dm202Txt(92, py(i) + 4, pows[i], 9.5, dm202c.mid, 'end'))
  }
  for (const gx of [2, 10, 20, 30]) {
    parts.push(dm202Line(px(gx), 360, px(gx), 366, dm202c.faint, 1.4))
    parts.push(dm202Txt(px(gx), 380, `n = ${gx}`, 10, dm202c.mid, 'middle'))
  }
  // the n = 10 census line
  parts.push(dm202Line(px(10), 60, px(10), 360, dm202c.amber, 1.6, '6 4'))
  parts.push(dm202Halo(px(10) + 8, 74, 'the n = 10 census line', 10, dm202c.amber, 'start', '700'))
  // the nine curves, code-computed on the log scale
  const lg = (v: number): number => py(Math.log10(v))
  const curve = (fn: (n: number) => number, from: number, to: number): Array<[number, number]> => {
    const pts: Array<[number, number]> = []
    for (let n = from; n <= to + 0.001; n += 0.5) pts.push([px(n), lg(fn(n))])
    return pts
  }
  parts.push(dm202Line(100, py(0), 712, py(0), dm202c.ink, 1.8))
  parts.push(dm202Smooth(curve((n) => Math.log2(n), 2, 32), dm202c.teal, 2.6))
  parts.push(dm202Smooth(curve((n) => Math.sqrt(n), 2, 32), dm202c.green, 2.6, '7 5'))
  parts.push(dm202Smooth(curve((n) => n, 2, 32), dm202c.mid, 2.6))
  parts.push(dm202Smooth(curve((n) => n * Math.log2(n), 2, 32), dm202c.tealInk, 2.6))
  parts.push(dm202Smooth(curve((n) => n * n, 2, 32), dm202c.amber, 2.6))
  parts.push(dm202Smooth(curve((n) => n * n * n, 2, 32), dm202c.orange, 2.6))
  parts.push(dm202Smooth(curve((n) => Math.pow(2, n), 2, 32), dm202c.red, 2.8))
  // the factorial: only while it fits the frame
  const fact: Array<[number, number]> = []
  let acc = 1
  for (let n = 2; n <= 13; n++) {
    acc *= n
    fact.push([px(n), lg(acc)])
  }
  parts.push(dm202Smooth(fact, dm202c.ink, 3.2))
  parts.push(dm202Arrow(px(13), 64, px(13), 48, dm202c.ink, 2.6))
  parts.push(dm202Halo(px(13) - 4, 42, 'n! — leaves the frame (13! ≈ 6.2 × 10⁹)', 10.5, dm202c.ink, 'end', '700'))
  // right-edge labels, staggered
  parts.push(dm202Txt(716, 74, '2ⁿ', 11, dm202c.red, 'start', '700'))
  parts.push(dm202Txt(716, 228, 'n³', 11, dm202c.orange, 'start', '700'))
  parts.push(dm202Txt(716, 273, 'n²', 11, dm202c.amber, 'start', '700'))
  parts.push(dm202Txt(716, 297, 'n log₂ n', 10.5, dm202c.tealInk, 'start', '700'))
  parts.push(dm202Txt(716, 318, 'n', 11, dm202c.mid, 'start', '700'))
  parts.push(dm202Txt(716, 331, '√n', 10.5, dm202c.green, 'start', '700'))
  parts.push(dm202Txt(716, 352, 'log₂ n', 10.5, dm202c.teal, 'start', '700'))
  parts.push(dm202Txt(716, 363, '1', 10.5, dm202c.ink, 'start', '700'))
  // the n = 10 census dots
  const fac10 = 3628800
  const dots10: Array<{ v: number }> = [
    { v: 1 },
    { v: Math.log2(10) },
    { v: Math.sqrt(10) },
    { v: 10 },
    { v: 10 * Math.log2(10) },
    { v: 100 },
    { v: 1000 },
    { v: 1024 },
    { v: fac10 },
  ]
  for (const d of dots10) parts.push(dm202Dot(px(10), lg(d.v), dm202c.orange, 3.6))
  parts.push(dm202Halo(px(10) + 10, lg(fac10) - 4, 'n! = 3,628,800', 10, dm202c.ink, 'start', '700'))
  parts.push(dm202Halo(px(10) + 10, lg(1024) + 12, 'n³ = 1000 and 2ⁿ = 1024 — the 2.4% pair', 10, dm202c.red, 'start', '700'))
  // footnotes
  parts.push(dm202Txt(380, 398, 'log scale, honest: each gridline a factor of ten — the SLOPE of a curve is its class; the flattest (log₂ n) climbs slowest, and n! leaves the frame before n = 14', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 414, 'the braided pair: log₂ n (teal) and √n (dashed green) run within a hair of each other on this scale — they cross at n = 16; the census order between them is an eventual promise', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 426, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the factorial wall: 2²⁰ against 20! as bars on an   */
/* honest log scale, with the pinned quotient callout                  */
/* ------------------------------------------------------------------ */
const dm202F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE FACTORIAL WALL — 2²⁰ AGAINST 20!', 13, dm202c.ink, 'middle', '700'))
  const py = (v: number): number => 370 - v * (310 / 18.38635)
  const pows = ['10⁰', '10³', '10⁶', '10⁹', '10¹²', '10¹⁵', '10¹⁸']
  for (let i = 0; i <= 6; i++) {
    const v = i * 3
    parts.push(dm202Line(60, py(v), 700, py(v), v === 0 ? dm202c.green : dm202c.faint, v === 0 ? 2.4 : 1.3))
    parts.push(dm202Txt(52, py(v) + 4, pows[i], 9.5, dm202c.mid, 'end'))
  }
  const bars: Array<{ x: number; v: number; top: string; label: string; color: string }> = [
    { x: 120, v: Math.log10(1024), top: '1024', label: '2¹⁰', color: dm202c.teal },
    { x: 220, v: Math.log10(3628800), top: '3,628,800', label: '10!', color: dm202c.green },
    { x: 420, v: Math.log10(400), top: '400', label: 'n²', color: dm202c.mid },
    { x: 510, v: Math.log10(1048576), top: '1,048,576', label: '2²⁰', color: dm202c.teal },
    { x: 600, v: Math.log10(2432902008176640000), top: '20!', label: '20!', color: dm202c.red },
  ]
  for (const b of bars) {
    parts.push(dm202Rect(b.x, py(b.v), 70, 370 - py(b.v), b.color, 0.85, dm202c.ink, 1.6))
    if (b.label === '20!') {
      parts.push(dm202Txt(b.x + 35, 40, '20!', 12, dm202c.red, 'middle', '700'))
      parts.push(dm202Txt(b.x + 35, 54, '2,432,902,008,176,640,000', 10.5, dm202c.red, 'middle', '700'))
    } else {
      parts.push(dm202Txt(b.x + 35, py(b.v) - 8, b.top, 10.5, dm202c.ink, 'middle', '700'))
    }
    parts.push(dm202Txt(b.x + 35, 392, b.label, 11, dm202c.tealInk, 'middle', '700'))
  }
  parts.push(dm202Txt(205, 412, 'the n = 10 pair', 11, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Txt(545, 412, 'the n = 20 pair — the wall', 11, dm202c.red, 'middle', '700'))
  // the pinned quotient callout
  parts.push(dm202Rect(290, 120, 282, 76, dm202c.panel2, 0.85, dm202c.sep, 1.6))
  parts.push(dm202Txt(431, 142, 'the quotient callout:', 10.5, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(431, 164, '20! ÷ 2²⁰ = 2,320,196,159,531', 12, dm202c.red, 'middle', '700'))
  parts.push(dm202Txt(431, 184, '≈ 2.32 trillion copies of the exponential', 10, dm202c.ink, 'middle'))
  parts.push(dm202Arrow(574, 158, 596, 158, dm202c.red, 2))
  // footnotes
  parts.push(dm202Txt(380, 434, 'heights on an honest log₁₀ scale — each gridline a factor of ten; drawn linearly, the 20! bar would stand about 2.32 trillion times taller than the 2²⁰ bar and no page could hold it', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 452, 'the quotient is exact integer arithmetic, engine-computed: 20! ÷ 2²⁰ = 2,320,196,159,531 — the factorial dwarfs the exponential by twelve orders of magnitude', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 464, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the sandwich cone zoomed: 3x² below, 12x² above,   */
/* the spine between — the Θ sandwich at reading scale                 */
/* ------------------------------------------------------------------ */
const dm202F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE Θ SANDWICH, ZOOMED — 3x² BELOW, 12x² ABOVE, f BETWEEN', 13, dm202c.ink, 'middle', '700'))
  const px = (x: number): number => 90 + (x - 0.4) * 230.769
  const py = (y: number): number => 340 - y * 2.25
  for (const gv of [0, 30, 60, 90, 120]) {
    parts.push(dm202Line(px(0.4), py(gv), px(3), py(gv), gv === 0 ? dm202c.green : dm202c.faint, gv === 0 ? 2.4 : 1.3))
    parts.push(dm202Txt(82, py(gv) + 4, `${gv}`, 10, dm202c.mid, 'end'))
  }
  for (const gx of [1, 2, 3]) {
    parts.push(dm202Line(px(gx), py(0), px(gx), py(0) + 6, dm202c.faint, 1.5))
    parts.push(dm202Txt(px(gx), py(0) + 20, `x = ${gx}`, 10, dm202c.mid, 'middle'))
  }
  // the cone band
  const band: Array<[number, number]> = []
  for (let x = 0.4; x <= 3.001; x += 0.1) band.push([px(x), py(3 * x * x)])
  for (let x = 3; x >= 0.399; x -= 0.1) band.push([px(x), py(12 * x * x)])
  parts.push(dm202Poly(band, dm202c.faint, 0.3))
  // the three curves
  const ceil: Array<[number, number]> = []
  const spine: Array<[number, number]> = []
  const floor: Array<[number, number]> = []
  for (let x = 0.4; x <= 3.001; x += 0.1) {
    ceil.push([px(x), py(12 * x * x)])
    spine.push([px(x), py(3 * x * x + 7 * x + 2)])
    floor.push([px(x), py(3 * x * x)])
  }
  parts.push(dm202Smooth(ceil, dm202c.amber, 3))
  parts.push(dm202Smooth(floor, dm202c.teal, 3))
  parts.push(dm202Smooth(spine, dm202c.green, 3.6))
  // labels
  parts.push(dm202Halo(704, 96, 'the ceiling: 12x² (C = 12)', 11, dm202c.amber, 'end', '700'))
  parts.push(dm202Halo(704, 226, 'f(x) = 3x² + 7x + 2', 11.5, dm202c.green, 'end', '700'))
  parts.push(dm202Halo(704, 284, 'the floor: 3x² (C = 3)', 11, dm202c.teal, 'end', '700'))
  // the witness columns
  parts.push(dm202Line(px(1), py(12), px(1), py(3), dm202c.orange, 1.6, '4 3'))
  parts.push(dm202Dot(px(1), py(12), dm202c.orange, 5))
  parts.push(dm202Halo(150, 306, 'x = 1: f(1) = 12 = 12·1² — the ceiling TIGHT', 10.5, dm202c.orange, 'start', '700'))
  parts.push(dm202Line(px(2), py(48), px(2), py(12), dm202c.red, 1.6, '4 3'))
  parts.push(dm202Dot(px(2), py(28), dm202c.orange, 5))
  parts.push(dm202Halo(381, 278, 'x = 2: 12 ≤ 28 ≤ 48', 10.5, dm202c.ink, 'start', '700'))
  // footnotes
  parts.push(dm202Txt(380, 372, 'the sandwich live on the zone: 3x² ≤ 3x² + 7x + 2 ≤ 12x² for all x ≥ 1 — Ω below (C = 3), O above (C = 12, k = 1)', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 390, 'hence Θ(x²) by the theorem — Θ is O and Ω together; zoomed here to x ≤ 3, Figure F1 draws the full cone to x = 10', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 402, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the leading-term law: the ratio 7 + 2/n drawn,      */
/* the gap halving at every doubling of n, the limit line at 7         */
/* ------------------------------------------------------------------ */
const dm202F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE LEADING-TERM LAW — 7 + 2/n, THE GAP HALVING AS n DOUBLES', 13, dm202c.ink, 'middle', '700'))
  const px = (n: number): number => 90 + (n - 1) * (610 / 63)
  const py = (v: number): number => 330 - (v - 6.9) * (270 / 2.4)
  for (const gv of [7, 7.5, 8, 8.5, 9]) {
    parts.push(dm202Line(px(1), py(gv), px(64), py(gv), gv === 7 ? dm202c.amber : dm202c.faint, gv === 7 ? 2 : 1.3))
    parts.push(dm202Txt(82, py(gv) + 4, `${gv}`, 10, dm202c.mid, 'end'))
  }
  for (const gx of [1, 2, 4, 8, 16, 32, 64]) {
    parts.push(dm202Line(px(gx), py(6.9), px(gx), py(6.9) + 5, dm202c.faint, 1.3))
  }
  parts.push(dm202Txt(px(64), py(6.9) + 20, 'n = 64', 10, dm202c.mid, 'middle'))
  parts.push(dm202Txt(px(1), py(6.9) + 20, 'n = 1', 10, dm202c.mid, 'middle'))
  // the identity panel
  parts.push(dm202Rect(120, 40, 340, 56, dm202c.panel, 0.6, dm202c.sep, 1.4))
  parts.push(dm202Txt(290, 62, 'the exact ratio: (7n³ + 2n²)/n³ = 7 + 2/n', 11.5, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(290, 84, 'valid for every n — no rounding, no limit taken', 10.5, dm202c.tealInk, 'middle'))
  // the curve
  const pts: Array<[number, number]> = []
  for (let n = 1; n <= 64; n += 1) pts.push([px(n), py(7 + 2 / n)])
  parts.push(dm202Smooth(pts, dm202c.green, 3.4))
  // the limit line at 7, amber dashed, drawn under the gridline at 7
  parts.push(dm202Txt(688, 306, 'the leading term 7n³ — the ratio runs to 7', 10.5, dm202c.amber, 'end', '700'))
  // the doubling dots and gap arrows
  const gaps: Array<{ n: number; g: number }> = [
    { n: 1, g: 2 }, { n: 2, g: 1 }, { n: 4, g: 0.5 }, { n: 8, g: 0.25 },
    { n: 16, g: 0.125 }, { n: 32, g: 0.0625 }, { n: 64, g: 0.03125 },
  ]
  for (const d of gaps) {
    parts.push(dm202Arrow(px(d.n), py(7), px(d.n), py(7 + d.g) + 7, dm202c.red, 1.6))
    parts.push(dm202Dot(px(d.n), py(7 + d.g), dm202c.orange, 4.5))
  }
  parts.push(dm202Halo(100, 100, 'gap 2', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(110, 212, 'gap 1', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(130, 268, 'gap 0.5', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(169, 296, 'gap 0.25', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(246, 310, 'gap 0.125', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(402, 316, 'gap 0.0625', 10.5, dm202c.red, 'start', '700'))
  parts.push(dm202Halo(692, 330, 'gap 0.03125', 10.5, dm202c.red, 'end', '700'))
  // footnotes
  parts.push(dm202Txt(380, 372, 'the cascade: 2, 1, 0.5, 0.25, 0.125, 0.0625, 0.03125 — each doubling of n buys exactly half the remaining distance to 7', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 390, 'the class is decided by the lead: 7n³ ≤ 7n³ + 2n² ≤ 9n³ for n ≥ 1 — Θ(n³); the tail is real arithmetic but asymptotically silent', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the sum-rule machine: two O(x²) inputs merging     */
/* at Σ, the constants adding (C = 24 = 12 + 12), the class unchanged  */
/* ------------------------------------------------------------------ */
const dm202F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'THE SUM-RULE MACHINE — O(x²) + O(x²) = O(x²)', 13, dm202c.ink, 'middle', '700'))
  // input A
  parts.push(dm202Rect(56, 56, 240, 84, dm202c.panel, 0.6, dm202c.sep, 1.6))
  parts.push(dm202Txt(76, 76, 'input A', 10.5, dm202c.mid, 'start', '700'))
  parts.push(dm202Txt(176, 100, 'f(x) = 3x² + 7x + 2', 12, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(176, 124, 'O(x²) with C = 12, k = 1', 10.5, dm202c.amber, 'middle', '700'))
  // input B
  parts.push(dm202Rect(56, 246, 240, 84, dm202c.panel2, 0.6, dm202c.sep, 1.6))
  parts.push(dm202Txt(76, 266, 'input B', 10.5, dm202c.mid, 'start', '700'))
  parts.push(dm202Txt(176, 290, 'x² + x + 1', 12, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(176, 314, 'O(x²) with C = 12, k = 1', 10.5, dm202c.amber, 'middle', '700'))
  // the Σ node
  parts.push(dm202Circ(410, 190, 26, dm202c.teal, 3.5))
  parts.push(dm202Txt(410, 198, 'Σ', 20, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Arrow(298, 98, 386, 172, dm202c.orange, 2.4))
  parts.push(dm202Arrow(298, 288, 386, 208, dm202c.orange, 2.4))
  // the output pipe
  parts.push(dm202Arrow(438, 190, 466, 190, dm202c.orange, 2.4))
  parts.push(dm202Rect(470, 146, 234, 88, dm202c.faint, 0.4, dm202c.green, 1.6))
  parts.push(dm202Txt(587, 168, 'the sum', 10.5, dm202c.mid, 'middle', '700'))
  parts.push(dm202Txt(587, 192, 'f(x) + (x² + x + 1) = 4x² + 8x + 3', 11, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(587, 216, 'O(x²) with C = 24 = 12 + 12', 11, dm202c.red, 'middle', '700'))
  // the law
  parts.push(dm202Txt(380, 262, 'the machine’s law: 4x² + 8x + 3 ≤ 24x² for all x ≥ 1 — the constants ADD, the class stays', 11, dm202c.tealInk, 'middle', '700'))
  // the check panel
  parts.push(dm202Rect(120, 288, 520, 60, dm202c.panel, 0.5, dm202c.sep, 1.4))
  parts.push(dm202Txt(380, 310, 'run it at x = 10: the exact pair sum (f + g)(10) = 372 + 110 = 482 with the partner g(x) = x² + x —', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 330, 'and the engine’s witness polynomial 4x² + 8x + 3 runs 483 there — both inside the allowance 24·10² = 2400', 10.5, dm202c.ink, 'middle'))
  // footnotes
  parts.push(dm202Txt(380, 374, 'the sum rule in one line: f ≤ C₁g and h ≤ C₂g beyond k give f + h ≤ (C₁ + C₂)g — sums add constants, never classes', 10.5, dm202c.ink, 'middle'))
  return dm202Svg(760, 390, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the k = 1 witness verified at x = 1: the      */
/* bound failing (exempt) at x = 0, tight at x = 1, slack at x = 10   */
/* ------------------------------------------------------------------ */
const dm202S1 = (): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'S1 — THE k = 1 WITNESS, VERIFIED AT x = 1', 13, dm202c.ink, 'middle', '700'))
  parts.push(dm202Rect(60, 40, 200, 180, dm202c.panel2, 0.5, dm202c.sep, 1.4))
  parts.push(dm202Txt(160, 62, 'x = 0 — exempt, honestly', 10.5, dm202c.red, 'middle', '700'))
  parts.push(dm202Txt(160, 88, 'f(0) = 3·0 + 7·0 + 2 = 2', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(160, 110, '12·0² = 0', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(160, 132, '2 ≤ 0 FALSE — and fine:', 10.5, dm202c.red, 'middle'))
  parts.push(dm202Txt(160, 154, 'x = 0 sits inside the gate k = 1;', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(160, 172, 'no promise covers it,', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(160, 190, 'and none is needed', 10, dm202c.ink, 'middle'))
  parts.push(dm202Rect(280, 40, 200, 180, dm202c.panel, 0.6, dm202c.sep, 1.4))
  parts.push(dm202Txt(380, 62, 'x = 1 — the witness', 10.5, dm202c.green, 'middle', '700'))
  parts.push(dm202Txt(380, 88, 'f(1) = 3 + 7 + 2 = 12', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 110, '12·1² = 12', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 132, '12 ≤ 12 TRUE — EQUALITY', 10.5, dm202c.green, 'middle', '700'))
  parts.push(dm202Txt(380, 154, 'C = 12 is the smallest constant', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 172, 'the gate k = 1 permits:', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 190, 'f(1)/1² = 12 forces it', 10, dm202c.ink, 'middle'))
  parts.push(dm202Rect(500, 40, 200, 180, dm202c.faint, 0.4, dm202c.green, 1.4))
  parts.push(dm202Txt(600, 62, 'x = 10 — the promise zone', 10.5, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Txt(600, 88, 'f(10) = 300 + 70 + 2 = 372', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(600, 110, '12·10² = 1200', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(600, 132, '372 ≤ 1200 TRUE', 10.5, dm202c.tealInk, 'middle', '700'))
  parts.push(dm202Txt(600, 154, 'slack 828 and widening:', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(600, 172, 'the certificate holds for', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(600, 190, 'every x ≥ 1 by the split', 10, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 250, 'smaller C at this gate? the ratio f(1)/1² = 12 forbids it — C = 11 must move the gate to k = 2 (f(2) = 28 ≤ 11·4 = 44 holds)', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 268, 'witness pairs are not unique: (C, k) = (12, 1), (13, 1), (11, 2) all certify — the definition asks for SOME pair; the leanest tells the tightest story', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 284, 'The k = 1 witness verified at x = 1: the bound fails exempt at x = 0, holds with equality at x = 1, and holds with slack at x = 10', 'Three check panels. At x = 0 the polynomial value 2 exceeds the allowance 0, but x = 0 sits inside the gate k = 1, so the failure is exempt. At x = 1 the value is 12 against the allowance 12 — equality, the tight witness, and C = 12 is the smallest constant this gate permits. At x = 10 the value is 372 against 1200 with slack 828. Footnotes note that C = 11 would need the gate moved to k = 2 and that witness pairs are not unique.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the census row at n = 10, computed class by    */
/* class, with the honest log/√ wrinkle flagged                        */
/* ------------------------------------------------------------------ */
const dm202S2 = (): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'S2 — THE CENSUS ROW AT n = 10, COMPUTED', 13, dm202c.ink, 'middle', '700'))
  const cells: Array<{ c: string; v: string; sub: string; hot: boolean }> = [
    { c: '1', v: '1', sub: 'the floor', hot: false },
    { c: 'log₂ n', v: '≈ 3.32', sub: 'between 2³ and 2⁴', hot: false },
    { c: '√n', v: '≈ 3.16', sub: 'THE WRINKLE', hot: true },
    { c: 'n', v: '10', sub: 'the line', hot: false },
    { c: 'n log₂ n', v: '≈ 33.22', sub: '10 × 3.32', hot: false },
    { c: 'n²', v: '100', sub: '10·10', hot: false },
    { c: 'n³', v: '1000', sub: '10·10·10', hot: false },
    { c: '2ⁿ', v: '1024', sub: 'the tenth doubling', hot: false },
    { c: 'n!', v: '3,628,800', sub: '1·2·⋯·10', hot: true },
  ]
  for (let i = 0; i < cells.length; i++) {
    const x = 24 + i * 80
    const cell = cells[i]
    parts.push(dm202Rect(x, 44, 72, 100, cell.hot ? dm202c.panel2 : dm202c.panel, cell.hot ? 0.7 : 0.55, cell.hot ? dm202c.orange : dm202c.sep, 1.4))
    parts.push(dm202Txt(x + 36, 66, cell.c, 10.5, dm202c.tealInk, 'middle', '700'))
    parts.push(dm202Txt(x + 36, 92, cell.v, 11, cell.hot ? dm202c.red : dm202c.ink, 'middle', '700'))
    parts.push(dm202Txt(x + 36, 114, cell.sub, 8.5, cell.hot ? dm202c.red : dm202c.mid, 'middle', '600'))
  }
  parts.push(dm202Txt(380, 172, 'in census order the row runs 1, 3.32, 3.16, 10, 33.22, 100, 1000, 1024, 3,628,800 — every step rises except ONE:', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 190, '√10 ≈ 3.16 sits BELOW log₂ 10 ≈ 3.32 — the pair swaps for good at n = 16 (4 = 4 there), and the chain is eventual', 10.5, dm202c.red, 'middle', '700'))
  parts.push(dm202Txt(380, 222, 'computations: log₂ 10 = 3.3219281; 10 × log₂ 10 = 33.219281 ≈ 33.22; √10 = 3.1622777; 2¹⁰ by ten doublings; 10! = 3,628,800 by the product', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 240, 'the census chain is an EVENTUAL order — read at a small station it can invert locally, which is exactly how the examination builds its distractors', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 258, 'The hierarchy row at n = 10 computed class by class: 1, about 3.32, about 3.16, 10, about 33.22, 100, 1000, 1024 and 3,628,800, with the log and root wrinkle flagged', 'Nine small panels, one per growth class, each with the class name, its value at n = 10 and a computation note. The square root panel and the factorial panel are highlighted. Text below states that the row rises at every step except the square root, which sits below log base 2 of 10 at this station, swapping for good at n = 16; the computations are listed, and a footnote states that the census chain is an eventual order.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — a bound checked at specific points: the        */
/* sum-rule witness 4x² + 8x + 3 ≤ 24x² at x = 1, 5, 10                */
/* ------------------------------------------------------------------ */
const dm202S3 = (): string => {
  const parts: string[] = []
  parts.push(dm202Txt(380, 18, 'S3 — THE SUM-RULE BOUND, CHECKED AT THREE POINTS', 13, dm202c.ink, 'middle', '700'))
  parts.push(dm202Txt(380, 44, 'the bound: 4x² + 8x + 3 ≤ 24x² for all x ≥ 1 — C = 24 = 12 + 12, the sum rule', 11.5, dm202c.ink, 'middle', '700'))
  const cols: Array<{ x: number; poly: string; allow: string; verdict: string; margin: string }> = [
    { x: 160, poly: '4 + 8 + 3 = 15', allow: '24·1² = 24', verdict: '15 ≤ 24 — HOLDS', margin: 'margin 9' },
    { x: 380, poly: '100 + 40 + 3 = 143', allow: '24·5² = 600', verdict: '143 ≤ 600 — HOLDS', margin: 'margin 457' },
    { x: 600, poly: '400 + 80 + 3 = 483', allow: '24·10² = 2400', verdict: '483 ≤ 2400 — HOLDS', margin: 'margin 1917' },
  ]
  for (let i = 0; i < cols.length; i++) {
    const c = cols[i]
    parts.push(dm202Rect(c.x - 100, 62, 200, 150, i === 2 ? dm202c.panel : dm202c.panel, i === 2 ? 0.65 : 0.5, dm202c.sep, 1.4))
    parts.push(dm202Txt(c.x, 84, `x = ${[1, 5, 10][i]}`, 11, dm202c.tealInk, 'middle', '700'))
    parts.push(dm202Txt(c.x, 108, `4x² + 8x + 3 = ${['15', '143', '483'][i]}`, 10.5, dm202c.ink, 'middle'))
    parts.push(dm202Txt(c.x, 126, `the polynomial: ${c.poly.split('= ')[1]}`, 10.5, dm202c.ink, 'middle'))
    parts.push(dm202Txt(c.x, 148, c.allow, 10.5, dm202c.ink, 'middle'))
    parts.push(dm202Txt(c.x, 172, c.verdict, 10.5, dm202c.green, 'middle', '700'))
    parts.push(dm202Txt(c.x, 196, c.margin, 10, dm202c.mid, 'middle'))
  }
  parts.push(dm202Txt(380, 240, 'and the exact pair-sum at x = 10: (f + g)(10) = 372 + 110 = 482 with g(x) = x² + x — one below the witness polynomial’s 483: the stray constant', 10.5, dm202c.ink, 'middle'))
  parts.push(dm202Txt(380, 268, 'three checks verify three points — the PROOF is the algebra: 8x ≤ 8x² and 3 ≤ 3x² for x ≥ 1, so 4x² + 8x + 3 ≤ 15x² ≤ 24x²', 10.5, dm202c.tealInk, 'middle'))
  return dm202Svg(760, 286, 'The sum-rule bound 4x² + 8x + 3 at most 24x² checked at x = 1, x = 5 and x = 10, each holding with a widening margin', 'Three check panels. At x = 1 the polynomial value is 15 against the allowance 24, margin 9. At x = 5 the value is 143 against 600, margin 457. At x = 10 the value is 483 against 2400, margin 1917. A note gives the exact pair-sum 372 + 110 = 482 with the partner x² + x, one below the witness polynomial value; a footnote states that the proof is the algebra 8x at most 8x² and 3 at most 3x², giving 15x² at most 24x².', parts)
}

/* ------------------------------------------------------------------ */
/* THE LESSON                                                           */
/* ------------------------------------------------------------------ */
export const lessonDm202: Lesson = {
  id: 'dm-the-growth-of-functions-big-o-and-its-kin',
  number: '2.2',
  title: 'The Growth of Functions: Big-O and Its Kin',
  concepts: [
    'big-O',
    'big-Omega',
    'big-Theta',
    'witness constants C and k',
    'the growth hierarchy',
    'the leading-term law',
  ],
  objectives: [
    'Define big-O formally and read it as a certificate carried by the two constants C and k, verifying that 3x² + 7x + 2 ≤ 12x² for all x ≥ 1 because 7x ≤ 7x² and 2 ≤ 2x²',
    'Define big-Ω and big-Θ with matching honesty, certify the sandwich 3x² ≤ 3x² + 7x + 2 ≤ 12x², and apply the theorem that Θ is exactly O together with Ω',
    'Recite the growth census 1 < log₂ n < √n < n < n log₂ n < n² < n³ < 2ⁿ < n!, evaluate it at the stations n = 10 and n = 20, and honour the 2.4% kilo note',
    'Compute the log ladder without a calculator — log₂(1024) = 10, log₂(1,048,576) = 20, log₂(50) = 5.6438562 — and use rung counting to price any power of two',
    'Run the arithmetic of growth: the sum rule with C = 24 = 12 + 12, the product rule x²·x³ = x⁵, and the leading-term law 7 + 2/n with its halving gap',
    'Classify polynomial growth by degree, refuse the O-means-equality trap, and read the GATE CS register: find O, Ω and Θ of a polynomial, order function lists, run the log tricks',
  ],
  prerequisites: ['dm-algorithms-as-objects', 'dm-sets-functions-and-sequences-at-work'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from 2.1 and the plan                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 2.1 closed with a ledger of step counts, and every entry in it was a function of the input size. Searching the register [17, 23, 8, 41, 15, 29] for 41 cost 4 comparisons, because 41 sat in the fourth seat; searching for 29 cost 6, the whole register — the worst case, the count n itself. Finding the maximum of [7, 12, 3, 19, 8] cost exactly n − 1 = 4 comparisons, one per challenger after the first. The halving loop brought 64 down to 1 in 6 steps and 100 down in 7 — counts shaped like log₂ n. In other words: the answer to "how many steps does this algorithm take?" is not a number but a FUNCTION, its graph rising (or flatlining) as n grows. This lesson builds the scale on which those functions get weighed. The question stops being "how many steps?" and becomes "how does the count GROW?" — and the answer, it turns out, does not depend on the machine that runs the algorithm at all.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the case for a scale at all: why raw step counts are incomparable across machines, and what "roughly the same growth" must mean if it is to mean anything. Second, big-O itself, defined honestly — a formal definition with two constants, a certificate worked in full for the chapter’s spine polynomial 3x² + 7x + 2, and the warning that O is a ceiling and never an equality. Third, the kin: big-Ω for lower bounds, big-Θ for the exact class, and the sandwich theorem that welds them. Fourth, the hierarchy — the census 1 < log n < √n < n < n log n < n² < n³ < 2ⁿ < n!, read at the pinned stations n = 10 and n = 20, with the factorial wall at the top of it. Fifth, the arithmetic of growth: the sum rule, the product rule and the leading-term law. Sixth, the examination register — the GATE CS costumes this material wears — and the handoff to lesson 2.3, where the census goes to work on real algorithms. Every number in this lesson was computed and re-checked by the chapter’s pin engine before a word of the prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. why step counts need a scale                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Step Counts Need a Scale' },
    {
      kind: 'para',
      text: 'Begin with an embarrassment. Suppose the linear search of lesson 2.1 is run twice: once on a laptop from 1996, once on one from today. On the old machine each comparison costs, say, a microsecond; on the new one, twenty nanoseconds — the new machine is fifty times faster. The worst-case search over the six-seat register takes 6 microseconds there and 120 nanoseconds here: as MEASURED times, the two runs are not even close. Yet every programmer says the two runs cost "the same thing", and every computer scientist agrees. The reconciliation is that the cost being compared is not the time but the SHAPE of the growth: both searches scan one seat per comparison, so both counts are the identity function c(n) = n; doubling the register doubles both counts; a fiftyfold speedup moves the graph by a constant factor and nothing more. The honest comparison of algorithms therefore ignores constant factors — deliberately, systematically, by statute — and the statute is what this lesson writes down. Machines differ; growth does not.',
    },
    {
      kind: 'para',
      text: 'But "ignore constants" is easier said than defined, and three candidate readings die on inspection. Rounding is no scale: 372 is "about" 400 to an engineer and "about" 500 to an optimist, and no mathematics can live on that. Percentages are no better: they are constants in disguise — a 5% change is a constant factor of 1.05, and we have just agreed to ignore those. And exact equality of formulas is far too strict: is n − 1 the same size as n? Intuitively yes — one seat saved at a stadium — yet the formulas differ. What survives is a relation between functions that ignores, first, constant multiples and, second, the finitely many small inputs where any algorithm may sputter on start-up costs. That relation — "eventually, up to a constant factor, f stays below g" — is big-O, and it is one of the most successful notations ever written down.',
    },
    {
      kind: 'list',
      items: [
        'linear search, worst case: the count is c(n) = n — the hunted value sits in the last seat, or nowhere (lesson 2.1 ran 29 → 6 comparisons on the six-seat register)',
        'finding the maximum: c(n) = n − 1 — one comparison per challenger after the first (4 comparisons on [7, 12, 3, 19, 8])',
        'the halving loop: c(n) ≈ log₂ n — 6 steps for 64, and 7 = ⌈log₂ 100⌉ for 100',
        'the Gauss formula 1 + 2 + ⋯ + 100 = 5050: a fixed handful of operations whatever n is — the constant class, which lesson 2.3 names O(1)',
      ],
    },
    {
      kind: 'para',
      text: 'This lesson needs a polynomial to interrogate, and the chapter has pinned one: the spine f(x) = 3x² + 7x + 2 — a quadratic leading term with a linear tail and a constant start, exactly the shape of a step count that scans pairs, wearing three different coats. The engine has already computed its stations: f(1) = 12 and f(10) = 372. The question this lesson answers is: what is the CLASS of this function? The candidates are easy to state — is it like 3x² (its own leading term), like 12x² (four copies of that), like x³ (a class up), like 7x + 2 (a class down)? The scale must return ONE verdict, and the verdict must be checkable by arithmetic rather than by taste.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census question',
      text: 'The metaphor this book uses for growth classes is a census: not "how heavy is this resident?" (a constant-factor question, machine-dependent, ignorable) but "which street do they live on?" (a class question, machine-independent, decisive). The streets of the growth census are named 1, log₂ n, √n, n, n log₂ n, n², n³, 2ⁿ, n! — nine addresses, one hierarchy, section fou’s whole subject. Big-O, big-Ω and big-Θ are the registra’s instruments: O certifies an upper address, Ω a lower one, and Θ the exact street. When this lesson says the spine is Θ(x²), it is a census verdict: the resident lives on the quadratic street, between three copies and twelve copies of the street itself.',
    },

    /* -------------------------------------------------------------- */
    /* 2. big-O, defined honestly                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Big-O, Defined Honestly' },
    {
      kind: 'para',
      text: 'The definition is a statute, and the statute deserves its exact words. Recall from lesson 1.3, Sets, Functions and Sequences at Work, that a function is a machine with inputs and outputs; big-O is then a RELATION between two such machines, written with a constant C (how many copies of the second machine cover the first) and a gate k (beyond which the covering must hold). Here is the statute, once in words with the quantifiers showing, and once in symbols.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Big-O',
      text: 'A function f is said to be O(g) — "big-O of g", an UPPER bound — if there exist constants C and k such that |f(x)| ≤ C|g(x)| for every x with x > k. Thus 3x² + 7x + 2 is O(x²), witnessed by C = 12 and k = 1: for every x beyond the gate 1, the polynomial stays under twelve copies of x². The two constants are the CERTIFICATE — produce one pair that works and the claim is proved: no limit, no calculus, one exhibited pair. Thus the grammar is always "f is AT WORST of the order of g" — never "f equals g".',
    },
    {
      kind: 'equation',
      latex: 'f(x) \\text{ is } O(g(x)) \\;\\Longleftrightarrow\\; \\exists\\, C, k: \\; |f(x)| \\le C\\,|g(x)| \\;\\text{ for all } x > k \\tag{2.1}',
      note: 'Read the quantifiers in order: there exist (the existential pair — one witness suffices) constants C and k such that for every x beyond k, the size of f is at most C copies of the size of g. The absolute values are honesty for functions that dip negative; on step counts, which are never negative, they are silent.',
    },
    {
      kind: 'para',
      text: 'Three remarks before the machine. First, the gate k is not a loophole but a necessity: it exempts the finitely many small inputs, and it is what lets n − 1 be O(n) and lets a polynomia’s constant start be paid for once x grows. Second, the pair (C, k) is existential: the definition asks for SOME pair, not a best pair — different pairs certify the same claim, and the leanest tells the tightest story. Third, the inequality must hold for EVERY x beyond the gate — infinitely many of them — which is why certificates are proved by algebra (a three-term split, below) and never by test runs, however long: a loop over x can only ever falsify. Figure F2 draws the whole arrangement as a machine with a gate.',
    },
    {
      kind: 'figure',
      caption: 'The definition machine, drawn from the spin’s own arithmetic. The input x rides the belt rightward; the orange gate badge at k = 1 splits the belt into the exempt zone (finitely many small inputs, where the definition promises nothing) and the promise zone (every x beyond the gate, where |f(x)| ≤ C|g(x)| must hold without exception); the amber badge is the constant C — how many copies of g must be stacked to cover f. The three check columns run the spine at x = 0, x = 1 and x = 10: at x = 0 the bound fails (f(0) = 2 against 12·0² = 0) and that is fine, for x = 0 sits inside the gate; at x = 1 the bound holds with equality, f(1) = 12 = 12·1² — the tight witness; at x = 10 it holds with room, 372 ≤ 1200. The footnotes carry the two quiet theorems: no finite C works with k = 0 (the ratio f(x)/x² blows up as x runs to 0), and the definition needs only SOME exhibited pair.',
      svg: dm202F2(
        'The definition machine: the C and k gate, with the spine polynomial checked at x = 0, x = 1 and x = 10',
        'A machine diagram. A belt with an exempt zone for x at most k and a promise zone for x beyond k, separated by an orange gate badge marked k = 1; an amber badge marked C stands above. Three check panels below: at x = 0 the bound fails and is exempt; at x = 1 the bound holds with equality, f(1) = 12 = 12 times 1 squared, the tight witness; at x = 10 it holds, 372 at most 1200. Footnotes state that no finite C works with k = 0 and that one exhibited witness pair settles the claim.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the spin’s certificate, worked in full — every inequality named, checked and tight. The claim is that f(x) = 3x² + 7x + 2 is O(x²) with C = 12 and k = 1; the proof pays each minor term of the polynomial with copies of the square, and the arithmetic at the gate is an equality, f(1) = 12 = 12·1² — the engin’s pinned witness — which is exactly as tight as a certificate can be.',
    },
    {
      kind: 'derivation',
      title: 'The spine certificate, worked in full',
      statement: 'Claim: f(x) = 3x² + 7x + 2 is O(x²). A certificate is a pair (C, k); we exhibit C = 12, k = 1 and prove it by the three-term split.',
      steps: [
        {
          label: 'State the target',
          formula: '3x^2 + 7x + 2 \\;\\le\\; C\\,x^2 \\quad \\text{for all } x \\ge 1',
          explanation: 'We must dominate two minor terms — the linear tail 7x and the constant 2 — using multiples of x² alone. The gate k = 1 is chosen because at x = 1 every term is at most its own square-multiple, as the next two steps show.',
        },
        {
          label: 'Bound the linear tail',
          formula: '7x \\le 7x^2 \\quad (x \\ge 1)',
          explanation: 'Divide by 7: the claim is x ≤ x², that is x² − x = x(x − 1) ≥ 0, which holds for x ≥ 1 (and for x ≤ 0). On the promise zone the linear tail is paid for with seven copies of x².',
        },
        {
          label: 'Bound the constant',
          formula: '2 \\le 2x^2 \\quad (x \\ge 1)',
          explanation: 'Divide by 2: the claim is 1 ≤ x², true whenever |x| ≥ 1 — in particular on the whole promise zone. Even the constant start of the polynomial is paid for with two copies of x².',
        },
        {
          label: 'Add the three bounds',
          formula: '3x^2 + 7x + 2 \\;\\le\\; 3x^2 + 7x^2 + 2x^2 \\;=\\; 12x^2',
          explanation: 'Sum the three inequalities term by term: the polynomial never exceeds twelve copies of x² anywhere on the zone — the certificate closes with C = 12, k = 1.',
        },
        {
          label: 'Check the tightness',
          formula: 'f(1) = 3 + 7 + 2 = 12 = 12 \\cdot 1^2',
          explanation: 'At the gate the bound is an equality — 12 against 12 — so C = 12 is the smallest constant this gate permits: any C below 12 fails at x = 1 itself. And the slack only grows: at x = 10 the polynomial stands at 372 against the allowance 12·10² = 1200.',
        },
      ],
      result: '3x² + 7x + 2 ≤ 12x² for all x ≥ 1 — the spine is O(x²) with C = 12, k = 1, tight at the witness x = 1 where f(1) = 12 = 12·1² exactly.',
    },
    {
      kind: 'equation',
      latex: '3x^2 + 7x + 2 \\;\\le\\; 3x^2 + 7x^2 + 2x^2 \\;=\\; 12x^2 \\qquad (x \\ge 1) \\tag{2.2}',
      note: 'The certificate in one line: the linear tail 7x is paid with seven squares (7x ≤ 7x² for x ≥ 1), the constant 2 with two squares (2 ≤ 2x²), and the leading term pays itself. At the gate, f(1) = 12 = 12·1² — equality, the k = 1 witness; at x = 10, f(10) = 372 against the allowance 1200.',
    },
    {
      kind: 'figure',
      caption: 'The certificate picture, every point computed from the arithmetic. The amber ceiling 12x² and the teal floor 3x² open into a cone (filled faint) that never closes; the green spine f(x) = 3x² + 7x + 2 runs between them for the whole visible range — touching the ceiling exactly once, at x = 1, where f(1) = 12 = 12·1² (the orange witness dot with its halo), and reaching 372 against the ceilin’s 1200 at x = 10. The dashed red spread line at x = 10 reads the sandwich at that station: 300 ≤ 372 ≤ 1200. The footnotes carry both certificates: the O-certificate above (C = 12, k = 1, by the 7x ≤ 7x² and 2 ≤ 2x² split) and the Ω floor below (C = 3), whose union — the sandwich — section three welds into Θ(x²).',
      svg: dm202F1(
        'The certificate picture: f(x) = 3x² + 7x + 2 drawn against the ceiling 12x² and the floor 3x², the sandwich cone',
        'A line chart from x = 0 to 10 and y = 0 to 1200. A faint teal cone opens between the teal floor curve 3x² and the amber ceiling curve 12x²; a thick green curve f(x) = 3x² + 7x + 2 runs between them, with orange witness dots at x = 1 (labelled f(1) = 12 = 12 times 1 squared, the k = 1 witness) and at x = 10 (labelled f(10) = 372). A dashed red line at x = 10 marks the spread 300 at most 372 at most 1200. Footnotes state the O-certificate with C = 12, k = 1, and the Ω floor with C = 3, hence Θ(x²) by the sandwich.',
      ),
    },
    {
      kind: 'algorithm',
      title: 'Certifying O — the witness search',
      lines: [
        { code: 'given f, g: choose the gate k (exempt every x ≤ k)', note: 'the gate is a budget of free small inputs' },
        { code: 'for each minor term of f: bound it by a multiple of the lead term', note: 'on the spine: 7x ≤ 7x², then 2 ≤ 2x² — each tail paid in squares' },
        { code: 'add the multiples: C = the coefficient sum', note: '3 + 7 + 2 = 12 on the spine: C = 12' },
        { code: 'check tightness at the gate: compute f(k) and C·g(k)', note: 'f(1) = 12 = 12·1² — equality: as lean as this gate allows' },
        { code: 'verify by ALGEBRA, never by sampling', note: 'a loop over x can only falsify; the inequality must hold for every x beyond k at once' },
      ],
      note: 'The last line is the machin’s honesty clause: infinitely many x live beyond any gate, so the check is a proof — the three-term split — and not a test run. The engine that pinned this lesson checked the certificate for x = 1 through 199, but the mathematics holds for every x ≥ 1.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'O is an upper bound, never an equality',
      text: 'The classic misread, priced once: treating O as "equals". The spine is O(x²) — and equally O(x³), O(x⁴), O(2ⁿ): every upper address certifies, because a function under twelve copies of x² is surely under twelve copies of anything bigger. Big-O is a CEILING, the grammar is "f is AT WORST of the order of g", and the equals sign in f = O(g) is a hundred-year-old abuse of notation — an arrow, not an equation. The examination traps are built on this: an option that says "f is O(n³), therefore f is not O(n²)" is exactly backwards — the weaker claim (the higher address) is always implied by the stronger. And what O does not promise is any lower bound at all; for the floor of the scale you need the kin of the next section.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Bachmann, Landau, Knuth',
      text: 'The O symbol first appeared in Paul Bachman’s 1894 treatise on analytic number theory, and Edmund Landau popularized it so thoroughly that the whole family is often called Landau notation. The algorithmic senses of Ω and Θ are younger: Donald Knut’s 1976 essay "Big Omicron and big Omega and big Theta" fixed the meanings this lesson uses and argued for their adoption in the analysis of algorithms — which the field duly did. The notation is thus a working mathematicia’s tool, a century old, borrowed whole into computer science: when the CS shel’s books Algorithms and Data Structures classify a sort or a search, they are speaking Landau with Knut’s accent.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the kin: Ω and Θ                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Kin: Ω and Θ' },
    {
      kind: 'para',
      text: 'A ceiling alone is half a scale. If the spine is certified O(x²) — at worst quadratic — the natural complements are the mirror question (at BEST how fast does it grow? what is the floor?) and the combination (is the ceiling honest, or wildly loose?). Big-Omega answers the first, big-Theta the second, and both are defined with exactly the same honesty as big-O: constants, a gate, an inequality — only the direction of the inequality turns.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Big-Omega',
      text: 'A function f is said to be Ω(g) — "big-Omega of g", a LOWER bound — if there exist constants C and k such that |f(x)| ≥ C|g(x)| for every x with x > k. Thus 3x² + 7x + 2 is Ω(x²), witnessed by C = 3 and k = 0: for every non-negative x the polynomial stays above three copies of x², because its tail terms 7x and 2 never go negative there. The reading is "f is AT LEAST of the order of g": Ω certifies that beyond the gate the work never falls below C copies of g — a floor the function never digs through.',
    },
    {
      kind: 'equation',
      latex: 'f(x) \\text{ is } \\Omega(g(x)) \\;\\Longleftrightarrow\\; \\exists\\, C, k: \\; |f(x)| \\ge C\\,|g(x)| \\;\\text{ for all } x > k \\tag{2.3}',
      note: 'The mirror statute: the same existential pair, the same gate, the inequality flipped. On the spine the lower certificate needs no gate at all — 3x² ≤ 3x² + 7x + 2 holds for every x ≥ 0 (C = 3, k = 0), because the leading term is a floor the tail never digs through.',
    },
    {
      kind: 'derivation',
      title: 'The Ω certificate and the sandwich',
      statement: 'Claim: f(x) = 3x² + 7x + 2 is Ω(x²) with C = 3, k = 0 — and hence, with the O-certificate already in hand, Θ(x²).',
      steps: [
        {
          label: 'Read the definition downward',
          formula: '3x^2 \\;\\le\\; 3x^2 + 7x + 2',
          explanation: 'For x ≥ 0 both tail terms are non-negative — 7x ≥ 0 and 2 > 0 — so the leading term never exceeds the whole polynomial: three copies of x² are already below f. No gate is needed: k = 0 serves.',
        },
        {
          label: 'Invoke the theorem',
          formula: 'f = O(x^2) \\;\\wedge\\; f = \\Omega(x^2) \\;\\Longrightarrow\\; f = \\Theta(x^2)',
          explanation: 'The upper certificate of the previous section and the lower certificate just exhibited close the sandwich; the theorem below welds the two into the exact class.',
        },
        {
          label: 'Write the sandwich',
          formula: '3x^2 \\;\\le\\; 3x^2 + 7x + 2 \\;\\le\\; 12x^2 \\qquad (x \\ge 1)',
          explanation: 'Both bounds live on the common zone x ≥ 1: the polynomial is trapped between three copies of x² and twelve copies of it — never below the floor class, never above the ceiling class.',
        },
        {
          label: 'Name the verdict',
          formula: 'f(x) = \\Theta(x^2)',
          explanation: 'Exactly quadratic growth: the class of 3x², of 12x², of every ax² with a > 0 — one class, many constants. That is the Θ-census: same street, house numbers irrelevant.',
        },
      ],
      result: '3x² ≤ f(x) ≤ 12x² for all x ≥ 1, with the Ω side living even at k = 0 — hence f = Θ(x²): the spine is exactly a quadratic.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Big-Theta',
      text: 'A function f is said to be Θ(g) — "big-Theta of g", the EXACT class — if f is both O(g) and Ω(g): there exist constants C₁, C₂ and k such that C₁|g(x)| ≤ |f(x)| ≤ C₂|g(x)| for every x > k. Thus the spine is Θ(x²) by the sandwich 3x² ≤ 3x² + 7x + 2 ≤ 12x², live for x ≥ 1: three copies of the square below, twelve above, the polynomial between them forever. Θ is the census verdict — same street, constants irrelevant — and the strongest of the three claims: it says the ceiling was honest, not merely legal.',
    },
    {
      kind: 'equation',
      latex: 'C_1\\,|g(x)| \\;\\le\\; |f(x)| \\;\\le\\; C_2\\,|g(x)| \\;\\; (x > k) \\qquad\\Longleftrightarrow\\qquad f = \\Theta(g) \\tag{2.4}',
      note: 'The sandwich form of Θ. On the spine: 3x² ≤ 3x² + 7x + 2 ≤ 12x² for x ≥ 1, with C₁ = 3 and C₂ = 12 — the two constants may differ, and here they differ by a factor of four, which bothers nobody and should not: the class is the street, not the house number.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Θ theorem: f = Θ(g) if and only if f = O(g) AND f = Ω(g)',
      text: 'The theorem that welds the kin. If f is both O(g) and Ω(g), then some pair of certificates gives C₁|g| ≤ |f| ≤ C₂|g| beyond a common gate — take k to be the larger of the two gates and the sandwich closes. Conversely, a sandwich is an upper certificate and a lower certificate at once, so Θ immediately yields both. Thus Θ is not a third scale but the MEETING of the two: ceiling and floor at the same address. The spine demonstrates the theorem end to end — the O-certificate (C = 12, k = 1) and the Ω-certificate (C = 3, k = 0) close to 3x² ≤ f(x) ≤ 12x² on x ≥ 1, which is Θ(x²): the exact class, the census verdict.',
    },
    {
      kind: 'figure',
      caption: 'The sandwich, zoomed to where the eye can part the curves (Figure F1 drew the full cone to x = 10; here x runs only to 3, y to 120). The faint cone between the teal floor 3x² and the amber ceiling 12x² opens from the origin; the green spine f(x) = 3x² + 7x + 2 runs inside it — touching the ceiling exactly once, at the witness column x = 1, where f(1) = 12 = 12·1² and the certificate is tight (orange); at the column x = 2 the sandwich reads 12 ≤ 28 ≤ 48 (red dashes). Both walls are the same SHAPE, quadratic, differing only by constants — and constants are the one thing the census forgives; that is what a growth class is: a family, f between C₁g and C₂g, all residents of one street.',
      svg: dm202F8(
        'The sandwich cone zoomed: 3x² below, 12x² above, and the spine polynomial f(x) = 3x² + 7x + 2 between them',
        'A line chart from x = 0.4 to 3 and y = 0 to 120. A faint teal cone opens between the teal floor curve 3x² and the amber ceiling curve 12x²; the thick green spine curve runs between them. At x = 1 an orange witness dot marks f(1) = 12 = 12 times 1 squared, where the ceiling touches the spine; at x = 2 a dashed red column reads 12 at most 28 at most 48. Footnotes state the sandwich 3x² at most f(x) at most 12x² for x at least 1, hence Θ(x²) by the theorem, and that Figure F1 draws the full cone to x = 10.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the sandwich once more as a picture, because Figure F8 is what Θ feels like: the floor rising as 3x², the ceiling rising faster as 12x², and the spine trapped between them — touching the ceiling exactly once, at the gate x = 1, and pulling away from it ever after (at x = 10 the gap between spine and ceiling is 1200 − 372 = 828, and it only widens). The polynomial never escapes the cone because both walls are quadratic, the same shape, differing only by constants. This is the precise sense in which 3x², f and 12x² are THE SAME FUNCTION for census purposes: kin, not clones — and the examination’s phrase for it is "the same order of growth".',
    },

    /* -------------------------------------------------------------- */
    /* 4. the hierarchy                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Hierarchy' },
    {
      kind: 'para',
      text: 'With three instruments — O for ceilings, Ω for floors, Θ for streets — the census can be taken. The standard addresses, in order, are the constant class, the logarithm, the square root, the line, the linearithm n log n, the square, the cube, the exponential, and the factorial. Equation (2.5) is the chain, and it is the single most quoted line in the analysis of algorithms: every inequality in it is a promise about LARGE n, certified by algebra — ratios that run to infinity decide each link, and the engine pinned the stations where the promises come true. The table reads the chain at the two stations this chapter owns, n = 10 and n = 20; the chart draws it; the wall at the top deserves its own figure.',
    },
    {
      kind: 'equation',
      latex: '1 \\;<\\; \\log_2 n \\;<\\; \\sqrt{n} \\;<\\; n \\;<\\; n \\log_2 n \\;<\\; n^2 \\;<\\; n^3 \\;<\\; 2^n \\;<\\; n! \\tag{2.5}',
      note: 'The census chain, read left to right: each class eventually dominates the one before it — nine addresses, from the constant class (work independent of n) to the factorial (work that multiplies as it goes). Every inequality is eventual: the wrinkle at the √n link is priced in the warning below.',
    },
    {
      kind: 'figure',
      caption: 'The growth census on one grid, log-scale honest: no linear page could hold n² and n! on the same axis, so the vertical axis counts powers of ten — each gridline a factor of ten, labelled 1, 10, 10², …, 10¹⁰ — and on such a grid the SLOPE of a curve is its class. All nine classes are drawn as code-computed curves from n = 2 to n = 32: the flat 1, the slow climb of log₂ n, the braided pair log₂ n (teal) and √n (dashed green — they cross at n = 16, the wrinkle priced below), the line n, the linearithm n log₂ n, then n², n³, and the red exponential 2ⁿ already at four billion at n = 32. The factorial does not stay in the frame: the ink curve leaves through the roof at n = 13 (13! ≈ 6.2 × 10⁹), its exit arrow labelled — the undrawability is the lesson. The dashed amber line at n = 10 is the census station, with orange dots marking every class at that station: n³ = 1000 and 2ⁿ = 1024 sit 2.4% apart there, and n! = 3,628,800 stands alone.',
      svg: dm202F4(
        'The growth hierarchy chart: the census classes as curves on one log-scale grid, with the n = 10 census line and the factorial leaving the frame',
        'A line chart with a logarithmic vertical axis from 1 to ten billion, n running from 2 to 32. Nine curves are drawn: the constant 1 flat on the axis; log₂ n in teal and √n in dashed green braided close; n in lime; n log₂ n in teal ink; n² in amber; n³ in orange; 2ⁿ in red; and the factorial in ink, which exits the top of the frame at n = 13 with an arrow. A dashed amber census line at n = 10 carries orange dots on every class, with labels n! = 3,628,800 and the pair n³ = 1000 and 2ⁿ = 1024 within 2.4 percent. Footnotes state that the slope of a curve is its class and that the log and root pair cross at n = 16.',
      ),
    },
    {
      kind: 'table',
      caption: 'The growth census at the two pinned stations — every value engine-computed before this prose was written. Read the columns as stations on the same line: at n = 10 the exponential 2ⁿ edges past the cubic n³ for the first time (1024 against 1000 — the 2.4% echo), while the factorial already stands about 3,543 times taller; at n = 20 the factorial has left every other class twelve orders of magnitude behind. The √n row carries the chain’s one honest wrinkle, priced in the warning after the table.',
      head: ['the class', 'at n = 10', 'at n = 20', 'the reading'],
      rows: [
        ['1', '1', '1', 'the constant class — work independent of n'],
        ['log₂ n', '≈ 3.32', '≈ 4.32', 'ten rungs a thousand, twenty a million'],
        ['√n', '≈ 3.16 — below log₂ 10!', '≈ 4.47', 'crosses log₂ n at n = 4 and n = 16; above for good from n = 17'],
        ['n', '10', '20', 'the linear class — doubling n doubles the work'],
        ['n log₂ n', '≈ 33.22', '≈ 86.44', 'a linear climb priced by a logarithm'],
        ['n²', '100', '400', 'the quadratic census — doubling n quadruples it'],
        ['n³', '1000', '8000', 'the cubic class — ×8 per doubling'],
        ['2ⁿ', '1024', '1,048,576', 'the exponential — doubling n squares it'],
        ['n!', '3,628,800', '2,432,902,008,176,640,000', 'the factorial wall — quotient 20! ÷ 2²⁰ = 2,320,196,159,531'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the n = 10 column as a story. The constant 1 and the logarithm ≈ 3.32 are the cheap seats — a search that halved its way to one item in ten would pay three or four probes. The line costs 10, the linearithm ≈ 33.22, the square 100, the cube 1000. Then the first cliff: 2¹⁰ = 1024 edges past n³ = 1000 for the first time — the census’s closest race, decided by 2.4% (1024 against 1000, the binary kilo against the decimal one). At n = 9 the race still belongs to the cube (729 against 512); at n = 10 the exponential takes a lead it never again loses. And the factorial has already left: 10! = 3,628,800 — three and a half million against the exponential’s thousand, the two top classes a factor of 3,543 apart at this small station.',
    },
    {
      kind: 'para',
      text: 'The n = 20 column tells it again, louder. The square has climbed only to 400 — doubling n quadrupled it, as squares do. The exponential has squared, exactly as exponentials do under doubling: 2²⁰ = 1,048,576, a million. And the factorial has gone to 2,432,902,008,176,640,000 — 2.4 quintillion, twelve orders of magnitude past the exponential. The quotient 20! ÷ 2²⁰ = 2,320,196,159,531 — about 2.32 trillion — is the engine’s pinned callout, and it deserves its slow reading: for every single copy of the exponential you could afford at n = 20, the factorial bill runs to over two trillion copies. Figure F5 draws the wall on an honest log scale — a linear drawing would need a bar about 2.32-trillion times taller than its neighbour, and the impossibility of the honest drawing IS the point.',
    },
    {
      kind: 'figure',
      caption: 'The factorial wall, drawn as bars on an honest log₁₀ scale — each gridline a factor of ten, the true values printed at every bar top. Left, the n = 10 pair: 2¹⁰ = 1024 (teal) against 10! = 3,628,800 (green), already 3,543 apart. Right, the n = 20 pair: the quadratic n² = 400 (lime), the exponential 2²⁰ = 1,048,576 (teal), and the red wall itself — 20! = 2,432,902,008,176,640,000, running the full height of the frame. The callout panel carries the pinned quotient, 20! ÷ 2²⁰ = 2,320,196,159,531 — about 2.32 trillion copies of the exponential stacked inside the factorial — with the arrow pointing at the wall. The footnotes repeat the honesty: on a linear scale no page could hold the pair, and the quotient is exact integer arithmetic.',
      svg: dm202F5(
        'The factorial wall: 2 to the 20th against 20 factorial as bars on a log scale, with the quotient callout 2,320,196,159,531',
        'A bar chart on a logarithmic height scale from 1 to 10 to the 18th. In the n = 10 group, a teal bar 1024 and a green bar 3,628,800. In the n = 20 group, a lime bar 400, a teal bar 1,048,576, and a red bar 20 factorial running the full height, labelled 2,432,902,008,176,640,000 at the top. A callout panel reads 20 factorial divided by 2 to the 20th equals 2,320,196,159,531, about 2.32 trillion copies of the exponential, with an arrow to the wall. Footnotes state that heights are log scale and that a linear drawing would need the 20 factorial bar about 2.32 trillion times taller than the exponential bar.',
      ),
    },
    {
      kind: 'para',
      text: 'Back down the chain, the logarithm deserves its own picture, because its arithmetic is the one the examination drills hardest. The log₂ of n counts DOUBLINGS: how many times must 1 double to reach n? Figure F3 draws the ladder — rungs at 1, 2, 4, 8, …, 1024 — and the count of rungs is the answer: log₂(1024) = 10, ten rungs to a thousand. Ten more rungs buy the next factor of a thousand: log₂(1,048,576) = 20, twenty rungs to a million — the flattening of the ladder is its whole charm, the second thousand as cheap as the first. Between rungs five and six lives fifty: log₂(50) = 5.6438562 to seven decimals, a value the census meets again at the n = 50 station in the exercises; and the root at that same station reads √50 = 7.0710678 to seven decimals — already past the log, as the chain promises past n = 16 where the pair last met at 4 = 4. And the kilo note belongs here too: 2¹⁰ = 1024 sits within 2.4% of 10³ — close enough that "a kilobyte is about a thousand bytes" is everyday speech, and the same 2.4% that decided the 2ⁿ-versus-n³ race at n = 10.',
    },
    {
      kind: 'figure',
      caption: 'The log ladder, rung by engine-pinned rung. Two green rails carry eleven rungs — n = 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — each rung labelled with its n on the left and its rung count on the right (the rung count IS log₂ n); the ×2 arrows between rungs show the ladder law: each rung doubles n. The top rung is hot orange — log₂(1024) = 10, ten rungs to a thousand. The right column carries the pinned callouts: the kilo note (2¹⁰ = 1024, within 2.4% of 10³ = 1000), the million rung (log₂(1,048,576) = 20), the between-rungs reading (log₂(50) = 5.6438562, fifty living between rung 5 at 32 and rung 6 at 64), and the next station down (log₂(1000) ≈ 9.97, just under ten, since 1000 < 1024).',
      svg: dm202F3(
        'The log ladder: ten rungs double 1 to 1024, so log₂(1024) = 10, with the kilo note and the million rung',
        'A ladder with two green rails and eleven rungs labelled 1, 2, 4, 8, 16, 32, 64, 128, 256, 512 and 1024 on the left, and rung counts 0 through 10 on the right; small arrows between rungs are each marked times 2. The top rung is orange. Side notes state that log base 2 of 1024 equals 10, that 2 to the 10th equals 1024 within 2.4 percent of 1000, that log base 2 of 1,048,576 equals 20, that log base 2 of 50 equals 5.6438562 between rungs 5 and 6, and that log base 2 of 1000 is about 9.97. Footnotes state that the rung count is the logarithm and that the ladder flattens as it climbs.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The census is eventual — small-n crossings are real',
      text: 'The chain of equation (2.5) is a promise about LARGE n, and at small stations the promise can read backwards. The pinned example: at n = 10 the square root √10 ≈ 3.16 sits BELOW the logarithm log₂ 10 ≈ 3.32 — the chain says log₂ n < √n, and at n = 10 it is false. The two curves meet twice, at n = 4 (2 = 2) and n = 16 (4 = 4) — the equation $2^t = t^2$ has exactly the solutions $t = 2$ and $t = 4$ — and from n = 17 onward the root leads for good. The same happened between 2ⁿ and n³: below n = 10 the cube wins (729 > 512 at n = 9), from n = 10 the exponential does. The lesson for the examination: NEVER order a list of functions by evaluating them at a favourite small station; order by the census (asymptotic algebra), and expect distractors engineered from the stations where the chain is locally inverted.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the arithmetic of growth                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Arithmetic of Growth' },
    {
      kind: 'para',
      text: 'Real costs combine. An algorithm that runs phase one and then phase two spends the SUM of two counts; one that runs an inner pass for each of n outer steps spends a PRODUCT; a polynomial with several terms is a sum of monomials. If every combination demanded a fresh certificate from scratch, the census would be unusable — the point of this section is that three small rules do almost all the work: the sum rule (classes never climb under addition), the product rule (exponents add under multiplication) and the leading-term law (one term decides a polynomial). Each rule is proved by certificate arithmetic — constants meeting constants — and each is pinned to a witness the engine checked before this prose existed.',
    },
    {
      kind: 'para',
      text: 'The sum rule first, on the spine. Take f(x) = 3x² + 7x + 2 — certified O(x²) with C = 12, k = 1 — and add a second quadratic, the machine partner x² + x + 1, likewise coverable by twelve copies of x² (indeed by three: x² + x + 1 ≤ 3x² for x ≥ 1, so C = 12 is legal cover). The sum f(x) + (x² + x + 1) = 4x² + 8x + 3 is then bounded by the sum of the bounds: 4x² + 8x + 3 ≤ 24x² for all x ≥ 1 — the certificate constants ADD, C = 24 = 12 + 12, and the class does not budge: still O(x²), still Θ(x²). The engine pinned the arithmetic twice over. With the plainer partner g(x) = x² + x the exact sum is f + g = 4x² + 8x + 2, and at x = 10 it runs (f + g)(10) = 372 + 110 = 482; the witness polynomial 4x² + 8x + 3 — that sum plus one stray constant — runs 483 at the same station; both sit comfortably inside the allowance 24·10² = 2400. Figure F7 draws the machine: two pipes, two stamps, one merger, the constants adding at the join.',
    },
    {
      kind: 'equation',
      latex: 'f(x) \\le C_1\\,g(x), \\;\\; h(x) \\le C_2\\,g(x) \\;\\; (x > k) \\;\\;\\Longrightarrow\\;\\; f(x) + h(x) \\;\\le\\; (C_1 + C_2)\\,g(x) \\tag{2.6}',
      note: 'The sum rule: beyond the common gate, the bounds add. Witness: 4x² + 8x + 3 ≤ 24x² for x ≥ 1, with C = 24 = 12 + 12; the exact pair-sum (f + g)(10) = 372 + 110 = 482 against the allowance 2400. Sums add constants — never classes.',
    },
    {
      kind: 'figure',
      caption: 'The sum-rule machine, drawn from the certificates. Two input pipes feed the merger: input A carries the spine f(x) = 3x² + 7x + 2 stamped O(x²) with C = 12, k = 1; input B carries x² + x + 1 stamped with the same C = 12 (three copies would do, but twelve is legal cover); the Σ node merges them, and the output pipe carries the sum 4x² + 8x + 3 stamped O(x²) with C = 24 = 12 + 12 — the constants added at the join, the class unchanged. The check panel beneath runs both arithmetics at x = 10: the exact pair sum with the partner g(x) = x² + x reads (f + g)(10) = 372 + 110 = 482, and the witness polynomial 4x² + 8x + 3 reads 483 — both inside the allowance 24·10² = 2400, the whole point of a certificate being slack.',
      svg: dm202F7(
        'The sum-rule machine: two O(x²) inputs merging at a sigma node, the constants adding to C = 24 = 12 + 12, the class unchanged',
        'A machine diagram. Two input boxes, f(x) = 3x² + 7x + 2 and x² + x + 1, each stamped O(x²) with C = 12, feed arrows into a large sigma node, whose output arrow enters a box labelled the sum, 4x² + 8x + 3, stamped O(x²) with C = 24 = 12 + 12. A law line states 4x² + 8x + 3 at most 24x² for x at least 1 — the constants add, the class stays; a check panel gives the exact pair sum 372 + 110 = 482 with the partner x² + x, and the witness polynomial at 483, both inside the allowance 2400.',
      ),
    },
    {
      kind: 'para',
      text: 'The product rule is a one-line law from Advanced Algebra wearing census clothes: powers multiply by ADDING exponents — x²·x³ = x⁵, five factors of x, because (x·x)·(x·x·x) — and the certificate arithmetic multiplies: if f ≤ C₁x² and h ≤ C₂x³ beyond a gate, then f·h ≤ C₁C₂x⁵ beyond it. Constants multiply, exponents add, the class climbs by exactly the sum of the climbers: O(x²)·O(x³) = O(x⁵), and the engine witness is the monomial identity itself, x²·x³ = x⁵, checked at x = 2 as 4·8 = 32 = 2⁵. This is the rule behind nested loops: an outer n-times loop around an inner n²-times pass costs n·n² = n³ — nesting multiplies work, while stacking passes only adds it, and the census hears the difference.',
    },
    {
      kind: 'equation',
      latex: 'x^2 \\cdot x^3 = x^5 \\qquad (2 + 3 = 5: \\text{ exponents add}) \\tag{2.7}',
      note: 'The product rule at the pinned witness. Certificate constants multiply (C = C₁C₂) while classes climb by addition: $O(x^a) \\cdot O(x^b) = O(x^{a+b})$ — the reason an n-loop around an n²-loop costs n³, and an n-sort inside an n-scan costs n² log n.',
    },
    {
      kind: 'para',
      text: 'The leading-term law is the workhorse. A polynomial class is its degree, and the reason is a division you can run in your head on the spine cubic cousin p(n) = 7n³ + 2n²: divide by the leading term and the ratio is EXACT — (7n³ + 2n²)/n³ = 7 + 2/n for every n ≥ 1, no rounding, no limit taken (Real Analysis will later call the destination of 7 + 2/n a limit; the census gets there with bare algebra). The first part is a positive constant; the second is a gap that shrinks — and not smoothly: DOUBLE n and the gap HALVES, running 2, 1, 0.5, 0.25, 0.125, 0.0625, 0.03125 at n = 1, 2, 4, 8, 16, 32, 64, the engine-pinned cascade. The sandwich closes instantly: 7n³ ≤ 7n³ + 2n² ≤ 9n³ for n ≥ 1, so p = Θ(n³) — the leading term owns the class, and the tail owns nothing that survives a few doublings. Figure F6 draws the halving.',
    },
    {
      kind: 'derivation',
      title: 'The leading-term law, run on 7n³ + 2n²',
      statement: 'Claim: a polynomial class is set by its leading term — witnessed on p(n) = 7n³ + 2n² by the exact ratio 7 + 2/n, whose gap halves as n doubles.',
      steps: [
        {
          label: 'Divide by the leading term',
          formula: '\\frac{7n^3 + 2n^2}{n^3} = \\frac{7n^3}{n^3} + \\frac{2n^2}{n^3} = 7 + \\frac{2}{n}',
          explanation: 'Split the fraction — Advanced Algebra term-by-term division. The identity is EXACT for every n ≥ 1: no limit is taken, no rounding done; the gap 2/n is the whole tail measured in units of the lead.',
        },
        {
          label: 'Watch the gap halve',
          formula: '\\frac{2}{2n} = \\frac{1}{2} \\cdot \\frac{2}{n}',
          explanation: 'Double n and the gap halves: 2, 1, 0.5, 0.25, 0.125, 0.0625, 0.03125 at n = 1, 2, 4, 8, 16, 32, 64 — the engine checked the cascade digit by digit. Each doubling buys exactly half the remaining distance to 7.',
        },
        {
          label: 'Close the sandwich',
          formula: '7n^3 \\;\\le\\; 7n^3 + 2n^2 \\;\\le\\; 9n^3 \\qquad (n \\ge 1)',
          explanation: 'The constant part gives Ω (7n³ ≤ p(n), C = 7, k = 0); the gap gives O: 2n² ≤ 2n³ on n ≥ 1, so p(n) ≤ 9n³ (C = 9, k = 1). Sandwich closed: Θ(n³).',
        },
      ],
      result: 'p(n)/n³ = 7 + 2/n exactly, the gap halving with every doubling of n — so 7n³ + 2n² = Θ(n³): the leading term owns the class, the tail asymptotically silent.',
    },
    {
      kind: 'equation',
      latex: '\\frac{7n^3 + 2n^2}{n^3} = 7 + \\frac{2}{n} \\qquad (n \\ge 1) \\tag{2.8}',
      note: 'The leading-term law in one line: the ratio of polynomial to leading term is a constant plus a gap, and the gap halves with every doubling of n. Hence 7n³ + 2n² = Θ(n³) — degree three, class cubic, tail silent.',
    },
    {
      kind: 'figure',
      caption: 'The leading-term law as a picture: the curve 7 + 2/n (green, code-computed at every integer n from 1 to 64) falling toward the amber level 7 — the leading term 7n³, which owns the horizon. The orange dots mark the doublings n = 1, 2, 4, 8, 16, 32, 64, each carrying a red gap-arrow down to the level 7, labelled with the pinned cascade: gap 2, gap 1, gap 0.5, gap 0.25, gap 0.125, gap 0.0625, gap 0.03125 — each doubling of n buying exactly half the remaining distance. The panel states the exact identity, (7n³ + 2n²)/n³ = 7 + 2/n, valid for every n; the footnotes close the sandwich 7n³ ≤ p(n) ≤ 9n³ — Θ(n³), degree deciding, tail silent.',
      svg: dm202F6(
        'The leading-term law: the ratio 7 + 2/n falling toward 7, the gap halving at every doubling of n',
        'A line chart of the ratio 7 plus 2 over n for n from 1 to 64, falling from 9 toward the level line at 7. Orange dots at n = 1, 2, 4, 8, 16, 32, 64 each carry a red arrow down to the level 7, labelled gap 2, gap 1, gap 0.5, gap 0.25, gap 0.125, gap 0.0625 and gap 0.03125 — each doubling of n halves the gap. A panel states the exact identity (7n³ + 2n²)/n³ = 7 + 2/n. Footnotes state the cascade and the sandwich 7n³ at most p(n) at most 9n³, hence Θ(n³).',
      ),
    },
    {
      kind: 'para',
      text: 'The classification of polynomials follows at once, degree by degree: every polynomial $p(n) = a_d n^d + (\\text{lower terms})$ with $a_d > 0$ is $\\Theta(n^d)$, and the leading-term law is the proof — run the division once against the lead and once with it. The spine quadratic family (3x², 12x², everything between) is ONE class; its cubic cousin is another; a degree-zero polynomial is the constant class itself, the O(1) that lesson 2.3 will pin on the Gauss formula. Beyond the polynomials the census keeps sorting honestly but with finer distinctions: exponentials are touchy — 2ⁿ and 3ⁿ differ by the factor (3/2)ⁿ, which no constant covers, so each base is a class of its own — and at the top the factorial outruns them all, n! against 2ⁿ separated by the trillion-fold quotient of Figure F5. The census is a hierarchy of streets, and the arithmetic of this section is the traffic law.',
    },
    {
      kind: 'para',
      text: 'The classification deserves its own one-page census, and the table below is it: one row per degree, each sandwich an engine-checkable certificate, each class read off the degree alone. Read the middle column as the actual working tool: to certify any polynomial, split its tails into copies of the leading power (each tail k ≤ n·k = the house move of every certificate in this lesson), add the constants, and close the floor with the leading coefficient itself. The pattern is the SAME at every degree — which is exactly the claim the leading-term law makes: degree decides, tail silent.',
    },
    {
      kind: 'table',
      caption: 'The classification census — every polynomial is the class of its degree, and every row is a checkable certificate. The witnesses are engine-pinned: the spine quadratic of this lesson, the cubic cousin of the leading-term derivation, and the quartic dossier of the exam section. The general row is the theorem itself: a polynomial with leading coefficient $a_d$ and degree $d$ is $\\Theta(n^d)$, certified by the sandwich $a_d n^d \\le p(n) \\le B\\,n^d$ (the tail coefficients paid in copies of the leading power) — constants only ever adjust the bread of the sandwich, never the class it names.',
      head: ['degree', 'the polynomial', 'the sandwich (n ≥ 1)', 'the class'],
      rows: [
        ['0', '42 (a constant)', '42 ≤ 42 ≤ 42', 'Θ(1) — the constant class'],
        ['1', '9n + 3', '9n ≤ 9n + 3 ≤ 12n', 'Θ(n) — the line'],
        ['2', '3x² + 7x + 2 (the spine)', '3x² ≤ f(x) ≤ 12x²', 'Θ(x²) — the square'],
        ['3', '7n³ + 2n² (the cousin)', '7n³ ≤ p(n) ≤ 9n³', 'Θ(n³) — the cube'],
        ['4', '5n⁴ + 3n³ + 20n + 7', '5n⁴ ≤ h(n) ≤ 35n⁴', 'Θ(n⁴) — the quartic'],
        ['d (general)', '$a_d n^d$ + (lower terms)', '$a_d n^d \\le p(n) \\le B\\,n^d$ for some B', '$\\Theta(n^d)$ — the degree decides'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Asymptotics ignores constants — on purpose',
      text: 'The honesty note every course owes its readers. The census DELIBERATELY throws away information: it ignores constant factors (a 50× machine speedup, the 3 versus the 12 in the spine sandwich) and small inputs (the gate k), because those are exactly the things that vary with hardware, compilers and implementation cleverness — while the class is the property that survives them all. This is a trade, not an oversight: when the constants DO matter (a 2× improvement worth millions), the census is the wrong instrument and the constants must be measured. But for the scale question — will this algorithm survive a tenfold larger input? — no constant saves the quadratic from the linear, or anything at all from the factorial. Real Analysis makes the same trade with epsilon and limits; the census makes it with C and k, algebraically — the same honesty, and no calculus required.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'para',
      text: 'The register this lesson trains for is the two-voiced one the chapter announced. The university discrete-mathematics course — the Rosen scope — asks for working fluency: state the definition, exhibit certificates, classify polynomials, show the algebra. GATE CS asks the same mathematics in multiple-choice costume, and the distractors are engineered from exactly the errors this lesson has priced: reading O as equality, ordering at a favourite small station, the decimal kilo, the constant mistaken for a class. The callout lists the three costumes; the illustrations run them; the exercises drill them at six levels, the L4 and L5 rows labelled exam-style in that register — never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) FIND THE CLASS OF A POLYNOMIAL: the leading-term law — 5n⁴ + 3n³ + 20n + 7 is Θ(n⁴) via 5n⁴ ≤ p(n) ≤ 35n⁴; the distractors pick the wrong degree or price a constant as a class (Θ(20n) for a polynomial carrying a 20). (2) ORDER THE LIST: the census chain 1 < log₂ n < √n < n < n log₂ n < n² < n³ < 2ⁿ < n!; the distractors are built at the crossing stations — √n below log₂ n (true only up to n = 4, and again only until 16), 2ⁿ below n³ (true up to n = 9), n log₂ n below 1000·n (true until n passes 2¹⁰⁰⁰ — a constant never lifts a class, but it can delay an overtake). (3) THE LOG TRICKS: log₂(1024) = 10, log₂(1,048,576) = 20, the kilo note 2¹⁰ = 1024 within 2.4% of 10³; the distractors swap the rung counts (20 for 10), round the kilo to 1000, or hand log₂(1000) — honestly 9.97 — the value 10. In the GATE register all three arrive as five-option multiple choice; in the university course as working problems — the same mathematics wearing two coats.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the polynomial dossier, examined',
      steps: [
        'State the polynomial: h(n) = 5n⁴ + 3n³ + 20n + 7 — leading term 5n⁴, three tails below it.',
        'Split the tails: for n ≥ 1, 3n³ ≤ 3n⁴, 20n ≤ 20n⁴, 7 ≤ 7n⁴ — each tail paid in fourth powers.',
        'Add: h(n) ≤ (5 + 3 + 20 + 7)n⁴ = 35n⁴ — O(n⁴) with C = 35, k = 1.',
        'Floor it: 5n⁴ ≤ h(n) for n ≥ 0 — Ω(n⁴) with C = 5; the sandwich 5n⁴ ≤ h(n) ≤ 35n⁴ closes: Θ(n⁴).',
      ],
      answer: 'Θ(n⁴): 5n⁴ ≤ 5n⁴ + 3n³ + 20n + 7 ≤ 35n⁴ for n ≥ 1 — the leading term sets the class, the tails are asymptotically silent.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the ordering run',
      steps: [
        'List the candidates: log₂ n, 1000·n, n log₂ n, n², 2ⁿ, n!.',
        'Sort by the census chain: log below every power; 1000·n linear (a constant, however large, never lifts a class); n log₂ n above n and below n²; then the exponential; then the factorial.',
        'Check at the station n = 10: ≈ 3.32, 10,000, ≈ 33.22, 100, 1024, 3,628,800 — the linear giant leads early, but the census is an EVENTUAL promise: once log₂ n passes 1000, n log₂ n overtakes 1000·n forever.',
        'Refuse the small-n trap: at n = 9 the exponential sits BELOW the cube (512 < 729) and only takes the lead at n = 10 (1024 > 1000) — orderings are read at large n, never at a favourite station.',
      ],
      answer: 'log₂ n < 1000·n < n log₂ n < n² < 2ⁿ < n! — eventually; the constant 1000 delays the second overtake past 2¹⁰⁰⁰ but changes no class.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the log tricks, run cold',
      steps: [
        'Count rungs: 1024 = 2¹⁰, so log₂(1024) = 10; 1,048,576 = 2²⁰, so log₂(1,048,576) = 20.',
        'Price the kilo: 2¹⁰ = 1024 sits within 2.4% of 10³ = 1000 — (1024 − 1000)/1000 = 0.024 exactly; close, never equal.',
        'Read between rungs: 50 lives between 32 = 2⁵ and 64 = 2⁶, so log₂(50) = 5.6438562 to seven decimals — between five and six rungs.',
        'Refuse the traps: 1000 is the decimal kilo (the binary one is 1024); the rung count 20 belongs to the million; and log₂(1000) ≈ 9.97 — just under ten, since 1000 < 1024.',
      ],
      answer: 'log₂(1024) = 10, log₂(1,048,576) = 20, log₂(50) = 5.6438562; 2¹⁰ = 1024 within 2.4% of 10³; log₂(1000) ≈ 9.97 — the rungs belong to powers of two, the 2.4% to the kilo note.',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named once so the destination is no surprise. Lesson 2.3, The Complexity Census, takes the classes of this lesson to the algorithms of 2.1: the linear search Θ(n), the maximum Θ(n), the halving loop logarithm made precise as the binary-search probe count ⌊log₂ n⌋ + 1, the quadratic census of the bubble sort at n(n−1)/2, and the Gauss formula constant class O(1) — then adds the doubling law (what each class costs when n doubles: the logarithm adds one probe, the line doubles, the square quadruples, the exponential squares) and the tractability wall (what 2⁵⁰ steps cost in days). The census is not idle bookkeeping: it is the instrument that decides which algorithms survive their inputs. This lesson built the scale; the next one weighs the algorithms on it.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [3, 0, 2, 4, 2] — PINNED, exact 30242)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The definition clause. To say f(x) is O(g(x)) is to say precisely that:',
          options: [
            'f(x) ≤ g(x) for every x — the bound holds bare, with no constants admitted',
            'the ratio f(x)/g(x) tends to 1 — the two functions agree eventually',
            'f grows faster than g beyond some point — O certifies a race win',
            'there exist constants C and k such that |f(x)| ≤ C|g(x)| for all x > k — a ceiling, certified beyond a gate',
            'f(x) and g(x) agree at all sufficiently large inputs — the classes coincide pointwise',
          ],
          answer: 3,
          explain: 'The definition carries TWO constants: a multiplier C (the ceiling’s height) and a gate k (beyond which the promise runs). Option (a) forgets the constant C — f(x) = 3x² + 7x + 2 is O(x²) yet exceeds x² itself by 7x + 2 forever; only 12x² covers it. Option (b) describes asymptotic EQUALITY — a far stronger claim: 3x² + 7x + 2 is O(x²) while its ratio to x² runs to 3, not 1. Option (c) inverts the reading — O is an upper bound on f, a ceiling, never a race win. Option (e) mistakes a bound for an agreement: the two functions never need to meet at all. Option (d) is the clause itself — the certificate (C, k) = (12, 1) witnesses the spine quadratic exactly this way.',
        },
        {
          q: 'The spine certificate, examined. For f(x) = 3x² + 7x + 2, which witness pair certifies f = O(x²)?',
          options: [
            'C = 12, k = 1 — because 7x ≤ 7x² and 2 ≤ 2x² for x ≥ 1, so f(x) ≤ 12x² throughout the promise zone',
            'C = 3, k = 1 — because the leading coefficient alone is enough for a ceiling',
            'C = 1, k = 10 — because by x = 10 the tail has shrunk to nothing',
            'C = 12, k = 0 — the same ceiling, promised from the origin outward',
            'no pair certifies — the 7x term disqualifies every constant ceiling',
          ],
          answer: 0,
          explain: 'The certificate is the pair (C, k) = (12, 1), checked in full: for x ≥ 1 both 7x ≤ 7x² and 2 ≤ 2x² hold, so f(x) = 3x² + 7x + 2 ≤ 3x² + 7x² + 2x² = 12x² — option (a), with equality at the witness x = 1: f(1) = 12 = 12·1² exactly. Option (b) confuses the ceiling with the floor: 3 is the Ω constant (3x² ≤ f(x)), not an O constant — f(10) = 372 runs well past 3·10² = 300. Option (c) misprices the tail: at x = 10 the 7x term still contributes 70, and C = 1 would need f(x) ≤ x², which fails at every x. Option (d) dies at the origin: f(0) = 2 while 12·0² = 0, and no promise covers x = 0 unless k < 0 is paid. Option (e) forgets that constants ABSORB tails: the whole point of the C is to buy the 7x and the 2 their copies of x².',
        },
        {
          q: 'The census station n = 10. Which statement reads the station exactly right?',
          options: [
            'n³ = 1000 still exceeds 2ⁿ = 1024 — the cube leads the exponential at this station',
            '√10 ≈ 3.16 sits above log₂ 10 ≈ 3.32 — the root leads the log, as the chain promises',
            '2¹⁰ = 1024 passes n³ = 1000 for the first time — within 2.4%, the kilo note deciding the race — while 10! = 3,628,800 already stands about 3,543 above 2¹⁰',
            'n² = 100 passes 2ⁿ = 1024 at this station — the square overtakes the exponential at n = 10',
            'all nine census classes sit within a factor of ten of each other at n = 10 — the hierarchy tightens before it spreads',
          ],
          answer: 2,
          explain: 'At n = 10 the exponential takes its first lead over the cube: 2¹⁰ = 1024 against n³ = 1000, a 2.4% margin — the same 2.4% by which the binary kilo 1024 exceeds the decimal kilo 1000 — while the factorial is already 3,628,800 ÷ 1024 ≈ 3,543 times taller than the exponential: option (c). Option (a) reverses the closest race in the census — at n = 9 the cube does lead (729 against 512), but the station is n = 10. Option (b) reads the chain’s one honest wrinkle backwards: at n = 10 the LOG leads the root (3.32 > 3.16); the root takes over for good only past n = 16, where the pair meets at 4 = 4. Option (d) is not even close: the square 100 trails the exponential 1024 by a factor of ten at this station, and the gap only widens. Option (e) forgets the wall: the factorial stands three and a half million tall while the constant class stands at 1 — a factor of 3.6 million across the census at this small station alone.',
        },
        {
          q: 'The leading-term law, run on p(n) = 7n³ + 2n². Which reading is exact?',
          options: [
            'the class is Θ(n²) — the lowest term in the polynomial decides it',
            'the class is Θ(7n³) — the leading coefficient belongs to the class address',
            'the ratio p(n)/n³ equals 7 + 2/n only in the limit — at finite n it is an approximation',
            'the class is Θ(n³ + n²) — a class may be addressed by a sum of terms',
            'p(n)/n³ = 7 + 2/n exactly for every n ≥ 1, and the gap 2/n halves each time n doubles — so p = Θ(n³)',
          ],
          answer: 4,
          explain: 'The division is exact algebra, not a limit: (7n³ + 2n²)/n³ = 7 + 2/n for every n ≥ 1, the gap running 2, 1, 0.5, 0.25, 0.125 at n = 1, 2, 4, 8, 16 — each doubling of n buys exactly half the remaining distance to 7 — and the sandwich 7n³ ≤ p(n) ≤ 9n³ closes the class: option (e). Option (a) lets the tail vote — the tail is asymptotically silent, 2n² ≤ 2n³ on n ≥ 1. Option (b) writes a constant into the address — classes ignore constants by design; the address is n³, and Θ(7n³) names the same street as Θ(n³) by a redundant signpost. Option (c) mistakes bare algebra for analysis: no limit is taken, no rounding done; Real Analysis will later call the destination of the gap a limit, but the identity itself holds at every n. Option (d) is legal but unidiomatic — a class is named by its leanest member, and n³ already covers n³ + n² by the sum rule.',
        },
        {
          q: 'The kin. Which statement about Ω, Θ and the sandwich is the theorem?',
          options: [
            'f = Ω(g) if and only if f = O(g) — the two clauses are mirror readings of the same inequality',
            'f = Θ(g) if and only if f = O(g) OR f = Ω(g) — one bound suffices for exact order',
            'f = Θ(g) if and only if f = O(g) AND f = Ω(g) — a floor and a ceiling together, witnessed by the spine sandwich 3x² ≤ f(x) ≤ 12x²',
            'Θ is a ceiling only — it names upper bounds and never floors',
            'the sandwich theorem requires the same constant above and below — one C must serve both inequalities',
          ],
          answer: 2,
          explain: 'Exact order is a two-sided promise: Θ demands a floor AND a ceiling on the same g — hence the sandwich, witnessed by the spine: 3x² ≤ 3x² + 7x + 2 ≤ 12x² for x ≥ 1, floor constant 3, ceiling constant 12: option (c). Option (a) swaps the clauses: Ω is the lower bound (g at most a constant times f), O the upper (f at most a constant times g) — they coincide only when f and g are within a constant factor of each other, which is precisely Θ. Option (b) is the OR-trap: O alone allows f to be far SMALLER than g (n is O(n²) but not Θ(n²)); Ω alone allows far larger — neither single clause pins the exact order. Option (d) forgets the floor: Θ is the tightest of the three kin, both ceiling and floor. Option (e) invents a constraint the definition never states — the spine sandwich itself uses 3 below and 12 above, two different constants, and certifies Θ(x²) regardless.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Certificate Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the three census clauses in full — big-O, big-Ω, big-Θ — naming the role each constant plays (the ceiling C, the floor C, the gate k), and say which of the three the spine sandwich 3x² ≤ 3x² + 7x + 2 ≤ 12x² certifies.',
            solution: [
              'Recall big-O: f is O(g) when constants C and k exist with |f(x)| ≤ C|g(x)| for all x > k — C is the ceiling’s height, k the gate beyond which the promise runs.',
              'Recall big-Ω: f is Ω(g) when constants C′ and k′ exist with |f(x)| ≥ C′|g(x)| for all x > k′ — C′ a floor’s depth.',
              'Recall big-Θ: f is Θ(g) when BOTH clauses hold on the same g — a floor and a ceiling together, the exact order.',
              'Read the spine sandwich: 3x² ≤ f(x) is the Ω clause with C′ = 3, k′ = 0; f(x) ≤ 12x² is the O clause with C = 12, k = 1 — together they certify Θ(x²).',
            ],
            answer: 'O: |f| ≤ C|g| beyond k (a ceiling); Ω: |f| ≥ C′|g| beyond k′ (a floor); Θ: both on the same g (the exact order). The spine sandwich 3x² ≤ f ≤ 12x² certifies Θ(x²).',
          },
          {
            q: 'Classify by the leading-term law alone, stating the degree each time: (i) 42; (ii) 9n + 3; (iii) 5n⁴ + 3n³ + 20n + 7; (iv) 7n³ + 2n².',
            solution: [
              'Recall the law: a polynomial is the class of its degree — the leading term decides, the tails are asymptotically silent.',
              'Take (i): 42 is degree zero — a constant, Θ(1), work independent of n.',
              'Take (ii): 9n + 3 is degree one — Θ(n), the line; the 3 is silent.',
              'Take (iii): 5n⁴ + 3n³ + 20n + 7 is degree four — Θ(n⁴); the exam dossier certified 5n⁴ ≤ h ≤ 35n⁴.',
              'Take (iv): 7n³ + 2n² is degree three — Θ(n³); the exact ratio 7 + 2/n ran the derivation in full.',
            ],
            answer: '(i) Θ(1) — degree 0; (ii) Θ(n) — degree 1; (iii) Θ(n⁴) — degree 4; (iv) Θ(n³) — degree 3 — degree decides, tail silent.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Compute the full census row at n = 10 — 1, log₂ 10, √10, 10, 10·log₂ 10, 10², 10³, 2¹⁰, 10! — and state exactly where the row fails to rise, naming the station where that pair swaps for good.',
            solution: [
              'Run each class: 1; log₂ 10 ≈ 3.32 (between 2³ = 8 and 2⁴ = 16); √10 ≈ 3.16; 10; 10·log₂ 10 ≈ 33.22; 10² = 100; 10³ = 1000; 2¹⁰ = 1024; 10! = 3,628,800.',
              'Read the row in census order: 1, 3.32, 3.16, 10, 33.22, 100, 1000, 1024, 3,628,800 — it rises at every step except ONE.',
              'Name the failure: √10 ≈ 3.16 sits BELOW log₂ 10 ≈ 3.32 — at this small station the root trails the log, though the chain promises log₂ n < √n.',
              'Name the swap: the pair meets at n = 4 (2 = 2) and again at n = 16 (4 = 4), and from n = 17 the root leads for good — the census chain is an EVENTUAL order.',
            ],
            answer: '1, ≈ 3.32, ≈ 3.16, 10, ≈ 33.22, 100, 1000, 1024, 3,628,800; the row fails to rise only between log₂ 10 ≈ 3.32 and √10 ≈ 3.16 — the pair swaps for good past n = 16.',
            figures: [
              {
                caption: 'Solved on the figure: the census row at n = 10 computed class by class — nine panels with the log and root wrinkle flagged in orange (3.32 above 3.16 at this station), the swap stations named (n = 4 and n = 16), and the computations printed under each value.',
                svg: dm202S2(),
              },
            ],
          },
          {
            q: 'Run the log ladder cold: log₂(1024), log₂(1,048,576), log₂(50) to seven decimals, and log₂(1000) — then price the kilo note as an exact percentage.',
            solution: [
              'Count rungs to 1024: 1 doubling to 2, then ten doublings reach 1024 — 2¹⁰ = 1024, so log₂(1024) = 10.',
              'Count rungs to a million: 2²⁰ = 1,048,576, so log₂(1,048,576) = 20 — the second factor of a thousand costs the same ten rungs again.',
              'Read between rungs: 50 lives between 32 = 2⁵ and 64 = 2⁶, so log₂(50) = 5.6438562 to seven decimals.',
              'Read the decimal kilo: 1000 < 1024, so log₂(1000) ≈ 9.97 — just under ten rungs.',
              'Price the kilo note: (1024 − 1000)/1000 = 0.024 exactly — 2¹⁰ sits within 2.4% of 10³.',
            ],
            answer: 'log₂(1024) = 10; log₂(1,048,576) = 20; log₂(50) = 5.6438562; log₂(1000) ≈ 9.97; the kilo note: 2¹⁰ = 1024 within 2.4% of 10³ — 0.024 exactly.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Verify the spine certificate at the three stations x = 0, x = 1 and x = 10 — showing the exemption at 0, the equality at 1, and the slack at 10 — and then argue that C = 11 is impossible at gate k = 1 but legal at k = 2.',
            solution: [
              'Check x = 0: f(0) = 2 while 12·0² = 0 — the bound FAILS at the origin; but x = 0 sits inside the gate k = 1, so no promise covers it, and none is needed.',
              'Check x = 1: f(1) = 3 + 7 + 2 = 12 and 12·1² = 12 — EQUALITY holds: the witness, and C = 12 is the smallest constant this gate permits, since f(1)/1² = 12 forces it.',
              'Check x = 10: f(10) = 372 against 12·10² = 1200 — the bound holds with slack 828, widening forever.',
              'Argue the gate move: at gate k = 1, C = 11 would need f(x) ≤ 11x² for all x ≥ 1 — but f(1) = 12 > 11 — refused. At gate k = 2 the promise starts later: f(2) = 28 ≤ 11·4 = 44 holds, and the ratio f(x)/x² = 3 + 7/x + 2/x² is decreasing for x ≥ 1, so it only tightens — C = 11, k = 2 is a legal certificate.',
              'Conclude: witness pairs are not unique — (12, 1), (13, 1) and (11, 2) all certify — the definition asks for SOME pair, and the leanest tells the tightest story.',
            ],
            answer: 'x = 0 exempt (inside the gate, f(0) = 2 > 0); x = 1 equality (f(1) = 12 = 12·1², forcing C = 12 at this gate); x = 10 slack (372 ≤ 1200, margin 828); C = 11 impossible at k = 1 (12 > 11), legal at k = 2 (f(2) = 28 ≤ 44, ratio decreasing).',
            figures: [
              {
                caption: 'Solved on the figure: the three-station check of the certificate — the exemption panel at x = 0, the equality panel at x = 1 (12 ≤ 12, the tightest witness), the promise-zone panel at x = 10 (slack 828), with the C = 11 gate-move footnote.',
                svg: dm202S1(),
              },
            ],
          },
          {
            q: 'The sum-rule witness, worked and checked: form f(x) + (x² + x + 1) for the spine f(x) = 3x² + 7x + 2, certify the sum as O(x²) with the additive constant, and check the bound at x = 1, x = 5 and x = 10 — then run the exact pair-sum (f + g)(10) with the plainer partner g(x) = x² + x.',
            solution: [
              'Form the sum: f(x) + (x² + x + 1) = 3x² + 7x + 2 + x² + x + 1 = 4x² + 8x + 3.',
              'Certify each input: the spine carries C = 12 (f ≤ 12x² for x ≥ 1); the partner x² + x + 1 carries C = 12 as well — indeed 3 would do (x² + x + 1 ≤ 3x² for x ≥ 1) — but 12 is legal cover.',
              'Add the bounds: 4x² + 8x + 3 ≤ 24x² for x ≥ 1 — the constants ADD, C = 24 = 12 + 12, and the class does not budge: O(x²), in fact Θ(x²).',
              'Check at the stations: x = 1 gives 15 ≤ 24 (margin 9); x = 5 gives 143 ≤ 600 (margin 457); x = 10 gives 483 ≤ 2400 (margin 1917) — the slack widens forever.',
              'Run the plainer pair: g(x) = x² + x gives the exact sum f + g = 4x² + 8x + 2, and (f + g)(10) = 372 + 110 = 482 — one below the witness polynomial’s 483: the stray constant.',
            ],
            answer: 'The sum is 4x² + 8x + 3 ≤ 24x² for x ≥ 1 — C = 24 = 12 + 12, the constants adding, the class staying O(x²); checks 15 ≤ 24, 143 ≤ 600, 483 ≤ 2400 with margins 9, 457, 1917; the exact pair-sum (f + g)(10) = 372 + 110 = 482.',
            figures: [
              {
                caption: 'Solved on the figure: the sum-rule bound 4x² + 8x + 3 ≤ 24x² checked at the three stations x = 1, 5 and 10 — margins 9, 457 and 1917 printed per panel, the algebra proof footnoted (8x ≤ 8x², 3 ≤ 3x²), and the exact pair-sum 372 + 110 = 482 called out.',
                svg: dm202S3(),
              },
            ],
          },
          {
            q: 'Price the wrinkle in full: solve $2^t = t^2$ over the positive integers, use the solutions to name every station where √n and log₂ n change leadership, and state exactly from where the census chain 1 < log₂ n < √n < n < ⋯ is a true promise.',
            solution: [
              'Set the meeting condition: √n = log₂ n — squaring both sides gives n = (log₂ n)²; substituting t = √n the equation becomes $2^t = t^2$.',
              'Solve over the positive integers: t = 2 gives 4 = 4 ✓; t = 4 gives 16 = 16 ✓ — the only integer solutions (between them t = 3 gives 8 < 9, and past t = 4 the exponential wins the race for good).',
              'Translate to stations: √n = log₂ n at n = 4 (2 = 2) and n = 16 (4 = 4) — the two meetings.',
              'Read the leadership: at n = 2 they tie (1 = 1 at the origin of the race); for 2 < n < 4 the root leads; at n = 4 they tie; for 4 < n < 16 the LOG leads (witness n = 10: 3.32 > 3.16); at n = 16 they tie (4 = 4); for n ≥ 17 the root leads for good.',
              'State the honest promise: the chain link log₂ n < √n holds for all n ≥ 17 — the census chain is a promise about LARGE n, and every crossing below is a real feature of small stations, never a refutation.',
            ],
            answer: '$2^t = t^2$ has the integer solutions t = 2 and t = 4 — meetings at n = 4 (2 = 2) and n = 16 (4 = 4); the log leads on 4 < n < 16, the root for all n ≥ 17; the chain is a promise about large n, true link-by-link eventually.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The polynomial h(n) = 5n⁴ + 3n³ + 20n + 7 is: (a) Θ(n³) (b) Θ(20n) (c) Θ(n⁴) (d) Θ(4ⁿ) (e) Θ(n⁷). Choose, and refute the four you reject.',
            solution: [
              'Run the leading-term law: the leading term is 5n⁴, degree four — Θ(n⁴): option (c).',
              'Certify: 3n³ ≤ 3n⁴, 20n ≤ 20n⁴, 7 ≤ 7n⁴ for n ≥ 1, so h ≤ 35n⁴ (O, C = 35, k = 1); and 5n⁴ ≤ h (Ω, C = 5) — the sandwich 5n⁴ ≤ h ≤ 35n⁴ closes Θ(n⁴).',
              'Refute (a): degree three underreads — the 5n⁴ term outruns every cubic bound, 5n⁴/n³ = 5n → ∞.',
              'Refute (b): a constant coefficient is never a class address — 20n is a TERM of h, and Θ(20n) is Θ(n), the linear class, which h outruns by n³ factors.',
              'Refute (d): 4ⁿ overreads — the exponential dwarfs any polynomial: h(n)/4ⁿ → 0; h is O(4ⁿ) but never Θ(4ⁿ). Refute (e): n⁷ overshoots the ceiling — h/n⁷ → 0, so h is O(n⁷) but not Ω(n⁷); Θ demands both sides.',
            ],
            answer: '(c) Θ(n⁴) via 5n⁴ ≤ h(n) ≤ 35n⁴; refuted — Θ(n³) (wrong degree), Θ(20n) (a constant is not an address), Θ(4ⁿ) (overread, no floor), Θ(n⁷) (overshoot, no floor).',
          },
          {
            q: 'Exam-style (GATE CS register). Order the list by EVENTUAL class — log₂ n, 1000·n, n log₂ n, n², 2ⁿ, n! — and explain why a naive evaluation at n = 10 misorders the first three, naming the station where the delayed overtake finally happens.',
            solution: [
              'Sort by the census chain: the log sits below every power of n; 1000·n is LINEAR (a constant, however large, never lifts a class); n log₂ n sits above n and below n²; then n², then the exponential, then the factorial.',
              'Write the eventual order: log₂ n < 1000·n < n log₂ n < n² < 2ⁿ < n!.',
              'Explain the misordering: at n = 10 the values run ≈ 3.32, 10,000, ≈ 33.22 — the linear giant 1000·n LEADS the linearithm by a factor of 300, and the naive reading reverses the middle pair.',
              'Name the overtake: n log₂ n passes 1000·n exactly when log₂ n passes 1000 — at n = 2¹⁰⁰⁰ — a real, computable, astronomically distant station: the constant delays the overtake but changes no class.',
              'Conclude: orderings are read by the census (asymptotic algebra), never by evaluation at a favourite station — the favourite station is where the distractors are built.',
            ],
            answer: 'log₂ n < 1000·n < n log₂ n < n² < 2ⁿ < n! — eventually; at n = 10 the constant-loaded line (10,000) still leads the linearithm (≈ 33.22), the overtake arriving only at n = 2¹⁰⁰⁰ — a constant delays an overtake, never a class.',
          },
          {
            q: 'Exam-style (GATE CS register). log₂(1,048,576) equals: (a) 10 (b) 20 (c) 100 (d) 1,048,576 (e) approximately 20 but never exactly. Choose, and refute the four you reject — then price the kilo note in the same breath.',
            solution: [
              'Count rungs: 1,048,576 = 2²⁰ — twenty doublings of 1, checked by two blocks of ten (2¹⁰ = 1024, then 1024² = 1,048,576) — so log₂(1,048,576) = 20 exactly: option (b).',
              'Refute (a): 10 rungs reach only 1024 — the first thousand, not the second; the rung count 10 belongs to the binary kilo.',
              'Refute (c): 100 rungs reach 2¹⁰⁰ ≈ 1.27 × 10³⁰ — a number thirty orders of magnitude past the million.',
              'Refute (d): the confusion of value with logarithm — a million is the DESTINATION, 20 the rung count; the log is a count of doublings, never the number itself.',
              'Refute (e): the exactness trap — 1,048,576 is EXACTLY a power of two (2²⁰), so the rung count is exact: 20, no approximation involved. The kilo note prices the near-miss: 2¹⁰ = 1024 within 2.4% of 10³ = 1000 — close, never equal.',
            ],
            answer: '(b) 20 — 1,048,576 = 2²⁰, the rung count exact because the destination is exactly a power of two; refuted — 10 (the kilo’s rungs), 100 (2¹⁰⁰ rungs), 1,048,576 (destination mistaken for count), "approximately" (exactness refused); kilo note: 1024 within 2.4% of 1000.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Certify the spine completely — both clauses, in full algebra: prove 3x² + 7x + 2 = O(x²) with the tightest gate-one constant, prove 3x² + 7x + 2 = Ω(x²), and assemble the Θ sandwich with both constants named.',
            solution: [
              'Upper clause: for x ≥ 1 both 7x ≤ 7x² (divide by x > 0) and 2 ≤ 2x² hold, so f(x) = 3x² + 7x + 2 ≤ 3x² + 7x² + 2x² = 12x² — O(x²) with C = 12, k = 1.',
              'Tightness at the gate: f(1) = 12 = 12·1² — equality — so no smaller C works at k = 1; C = 12 is forced.',
              'Lower clause: for x ≥ 0, 7x + 2 ≥ 0, so f(x) = 3x² + 7x + 2 ≥ 3x² — Ω(x²) with C′ = 3, k′ = 0.',
              'Assemble the sandwich: 3x² ≤ 3x² + 7x + 2 ≤ 12x² for x ≥ 1 — floor 3, ceiling 12, both on the same g(x) = x².',
              'Conclude: Θ(x²) by the iff theorem — O AND Ω on the same g is exactly Θ.',
            ],
            answer: 'O(x²): C = 12, k = 1 via 7x ≤ 7x² and 2 ≤ 2x² (tight — f(1) = 12 = 12·1²); Ω(x²): C′ = 3, k′ = 0 via 3x² ≤ f(x); sandwich 3x² ≤ f(x) ≤ 12x² — hence Θ(x²).',
          },
          {
            q: 'Price the factorial wall at n = 20: compute 2²⁰, n² and 20!, form the exact integer quotient 20!/2²⁰, and read the quotient aloud as a sentence about copies — then say what the quotient does to the claim "factorial and exponential are close cousins".',
            solution: [
              'Compute the square: 20² = 400 — doubling n from 10 quadrupled the quadratic, as squares do.',
              'Compute the exponential: 2²⁰ = 1,048,576 — a million, squared from 2¹⁰ = 1024 exactly as exponentials square under doubling.',
              'Compute the factorial: 20! = 2,432,902,008,176,640,000 — 2.4 quintillion, twelve orders of magnitude past the exponential.',
              'Form the quotient: 20!/2²⁰ = 2,320,196,159,531 — exact integer arithmetic, about 2.32 trillion.',
              'Read it aloud: for every ONE copy of the exponential bill at n = 20, the factorial bill runs to over two TRILLION copies. The claim of close cousinship dies at the arithmetic: the factorial leaves the exponential behind by a factor that itself grows without bound — n!/2ⁿ = (n/2)·((n−1)/2)·⋯·(2/2)·(1/2)·(n/2) — past n = 4 every factor above the fold exceeds 1, and the quotient climbs forever.',
            ],
            answer: '2²⁰ = 1,048,576; n² = 400; 20! = 2,432,902,008,176,640,000; the exact quotient 20!/2²⁰ = 2,320,196,159,531 — about 2.32 trillion exponential copies inside one factorial bill; the cousins diverge without bound.',
          },
          {
            q: 'The census row at n = 20, computed and read: evaluate log₂ 20, 20·log₂ 20, 20², 20³, 2²⁰ and 20! — then write the one-sentence story the row tells about doubling the station from 10 to 20.',
            solution: [
              'Run the log: log₂ 20 = 4.3219281 to seven decimals — 20 lives between 16 = 2⁴ and 32 = 2⁵.',
              'Run the linearithm: 20·log₂ 20 ≈ 86.44 (20 × 4.3219281 = 86.438562).',
              'Run the powers: 20² = 400 and 20³ = 8000 — the square quadrupled (100 → 400) and the cube octupled (1000 → 8000), as the census promises under doubling.',
              'Run the exponential and the factorial: 2²⁰ = 1,048,576 — SQUARED from 1024 — and 20! = 2,432,902,008,176,640,000 — a factor of 670,442,572,800 above its own n = 10 value 3,628,800.',
              'Write the story: doubling the station doubles the line, quadruples the square, octuples the cube, SQUARES the exponential, and multiplies the factorial by every new factor from 11 to 20 — the census’s response to doubling is the fingerprint of the class.',
            ],
            answer: 'log₂ 20 ≈ 4.32; 20 log₂ 20 ≈ 86.44; 20² = 400; 20³ = 8000; 2²⁰ = 1,048,576; 20! = 2,432,902,008,176,640,000 — the row doubles the line, quadruples the square, octuples the cube, squares the exponential: the doubling response IS the class.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove that n! = O(nⁿ) by the pairing argument — each factor of the factorial against the ceiling n — and state the honest bound on the quotient nⁿ/n! that the proof leaves behind.',
            solution: [
              'State the target: exhibit C and k with n! ≤ C·nⁿ for all n > k.',
              'Pair each factor: the factorial n! = 1·2·⋯·n has exactly n factors, and EVERY one of them is at most n — each factor k satisfies 1 ≤ k ≤ n.',
              'Multiply the comparisons: n! = ∏(k) ≤ ∏(n) = n·n·⋯·n = nⁿ — the product of n terms each at most n is at most nⁿ.',
              'Read the certificate: C = 1, k = 1 — the tightest constant there is, and the bound needs no slack at all.',
              'Bound the quotient honestly: nⁿ/n! = ∏(n/k) — every factor n/k ≥ 1, and the factors at k = 1 and k = 2 alone contribute n and n/2, so the quotient is at least n²/2 — the proof leaves the factorial within nⁿ but the gap between them grows at least quadratically: O is an upper bound, never an equality.',
            ],
            answer: 'n! = 1·2·⋯·n ≤ n·n·⋯·n = nⁿ with C = 1, k = 1 — each of the n factors is at most n; the quotient nⁿ/n! ≥ n²/2 grows without bound, so the O-relation is honest containment, never closeness.',
          },
          {
            q: 'Prove honestly that 2ⁿ = O(n!) — exhibiting the constants — and then prove the converse containment is FALSE by exhibiting the pinned quotient at n = 20, stating precisely which clause of Θ fails.',
            solution: [
              'Target the ceiling: exhibit C and k with 2ⁿ ≤ C·n! beyond k.',
              'Underestimate the factorial: in n! = 1·2·3·⋯·n, the last n − 1 factors (2 through n) are each at least 2, so n! ≥ $2^{n-1}$.',
              'Double it: 2ⁿ = 2·$2^{n-1}$ ≤ 2·n! for every n ≥ 1 — C = 2, k = 1, an honest certificate.',
              'Refute the converse: n! = O(2ⁿ) would need C with n! ≤ C·2ⁿ beyond some k — but the pinned quotient at n = 20 reads 20!/2²⁰ = 2,320,196,159,531, already past two trillion, and the ratio n!/2ⁿ only grows (each new factor (n+1)/2 exceeds 1 once n ≥ 2). No constant survives.',
              'State the failed clause: Θ needs O AND Ω — the Ω clause holds (2ⁿ ≤ 2·n!), but the O clause dies at the trillion-fold quotient; hence 2ⁿ = O(n!) is true, n! = O(2ⁿ) is false, and Θ(2ⁿ) = Θ(n!) is refused on the arithmetic.',
            ],
            answer: '2ⁿ = O(n!): n! ≥ 2·2·⋯·2 = $2^{n-1}$ (the last n − 1 factors), so 2ⁿ ≤ 2·n! — C = 2, k = 1. The converse dies: 20!/2²⁰ = 2,320,196,159,531 and growing — the O clause of Θ fails, so no Θ despite the honest one-way bound.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The big-O clause (a ceiling, certified)',
      latex: 'f(x) = O(g(x)) \\iff \\exists\\, C, k > 0: \\; |f(x)| \\le C|g(x)| \\;\\; (x > k)',
      note: 'Two constants carry the certificate: C the ceiling’s height, k the gate beyond which the promise runs. The spine witness: 3x² + 7x + 2 ≤ 12x² for x ≥ 1 (C = 12, k = 1), since 7x ≤ 7x² and 2 ≤ 2x² — with equality at x = 1, f(1) = 12 = 12·1², forcing C = 12 at that gate; C = 11 must move to k = 2 (f(2) = 28 ≤ 44). O is an upper bound, never an equality.',
    },
    {
      kind: 'formula',
      name: 'The big-Ω clause (a floor, certified)',
      latex: 'f(x) = \\Omega(g(x)) \\iff \\exists\\, C, k > 0: \\; |f(x)| \\ge C|g(x)| \\;\\; (x > k)',
      note: 'The mirror kin: g is at most a constant times f beyond a gate. The spine witness: 3x² ≤ 3x² + 7x + 2 for x ≥ 0 — C′ = 3, k′ = 0, the leading term paying the floor. Ω certifies that f does at least this much work — a lower bound on the growth.',
    },
    {
      kind: 'formula',
      name: 'The big-Θ clause and the sandwich theorem',
      latex: 'f = \\Theta(g) \\iff f = O(g) \\;\\text{and}\\; f = \\Omega(g); \\qquad 3x^2 \\le 3x^2 + 7x + 2 \\le 12x^2',
      note: 'Exact order is two-sided: a floor AND a ceiling on the same g — the sandwich. The spine: floor 3 (Ω), ceiling 12 (O), both on x², so 3x² + 7x + 2 = Θ(x²). The constants above and below may differ — the sandwich never demands one C for both jobs.',
    },
    {
      kind: 'formula',
      name: 'The sum rule (constants add, classes do not)',
      latex: 'f \\le C_1 g, \\; h \\le C_2 g \\;\\Longrightarrow\\; f + h \\le (C_1 + C_2)\\, g; \\qquad 4x^2 + 8x + 3 \\le 24x^2',
      note: 'Stacking passes ADDS work, never climbs class: the witness f + (x² + x + 1) = 4x² + 8x + 3 ≤ 24x² for x ≥ 1, C = 24 = 12 + 12. The exact pair-sum with the plainer partner g(x) = x² + x: (f + g)(10) = 372 + 110 = 482, both sums inside the allowance 2400 at x = 10.',
    },
    {
      kind: 'formula',
      name: 'The product rule (exponents add)',
      latex: 'x^a \\cdot x^b = x^{a+b}; \\qquad x^2 \\cdot x^3 = x^5 \\;\\; (2 + 3 = 5), \\quad O(x^a) \\cdot O(x^b) = O(x^{a+b})',
      note: 'NESTING multiplies work: an n-loop around an n²-pass costs n³, checked at the monomial identity x²·x³ = x⁵ (at x = 2: 4·8 = 32 = 2⁵). Certificate constants multiply (C = C₁C₂) while classes climb by addition of exponents — the census’s traffic law for composed costs.',
    },
    {
      kind: 'formula',
      name: 'The leading-term law and the census chain',
      latex: '\\frac{7n^3 + 2n^2}{n^3} = 7 + \\frac{2}{n}; \\qquad 1 < \\log_2 n < \\sqrt{n} < n < n\\log_2 n < n^2 < n^3 < 2^n < n!',
      note: 'A polynomial is the class of its degree: the ratio to the lead is a constant plus a gap, and the gap HALVES at every doubling of n — 2, 1, 0.5, 0.25, 0.125 at n = 1, 2, 4, 8, 16 — closing 7n³ ≤ p ≤ 9n³, so Θ(n³). The chain is the map of streets, read at the stations n = 10 (3.32, 3.16, 10, 33.22, 100, 1000, 1024, 3,628,800) and n = 20 (400, 1,048,576, 20! = 2,432,902,008,176,640,000) — an EVENTUAL order: the √n link inverts below n = 17, and the 2ⁿ link below n = 10.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'big-O', def: 'The ceiling clause: f is O(g) when constants C and k exist with |f(x)| ≤ C|g(x)| for all x > k — f is AT WORST of the order of g, an upper bound certified by a witness pair. The spine: 3x² + 7x + 2 ≤ 12x² for x ≥ 1 (C = 12, k = 1; equality at x = 1 forces the 12). O is read "at worst of the order of", never as equality — n² is O(n³) though the two never run together.' },
        { term: 'big-Ω', def: 'The floor clause: f is Ω(g) when constants C′ and k′ exist with |f(x)| ≥ C′|g(x)| beyond the gate — f does at least this much work. The spine: 3x² ≤ 3x² + 7x + 2 for x ≥ 0 (C′ = 3, k′ = 0), the leading term paying the floor. Together with O on the same g, it welds into Θ — the sandwich theorem.' },
        { term: 'big-Θ', def: 'The exact-order clause: f is Θ(g) when f is O(g) AND Ω(g) on the same g — a floor and a ceiling together, hence the sandwich 3x² ≤ f(x) ≤ 12x². Θ is the class address in the census: Θ(1), Θ(log n), Θ(n), Θ(n²), and so on up the hierarchy; constants never enter the address — Θ(7n³) and Θ(n³) name the same street.' },
        { term: 'witness constants C and k', def: 'The two numbers that CARRY an asymptotic claim: C the multiplier (how many copies of g cover f), k the gate (from where the promise runs). Not unique — (12, 1), (13, 1) and (11, 2) all certify the spine — the definition asks for SOME pair; the leanest tells the tightest story. A proof exhibit, never a computation: certificates are algebra, checked at stations.' },
        { term: 'the growth hierarchy', def: 'The census chain 1 < log₂ n < √n < n < n log₂ n < n² < n³ < 2ⁿ < n! — nine addresses from the constant class to the factorial, each eventually dominating the one before. Read at the stations n = 10 (1024 against 1000 — the 2.4% race) and n = 20 (20! = 2,432,902,008,176,640,000 against 2²⁰ = 1,048,576 — the trillion-fold quotient 2,320,196,159,531). The map on which every algorithm in this book is placed.' },
        { term: 'the leading-term law', def: 'A polynomial is the class of its degree: dividing by the leading power gives a constant plus a gap — (7n³ + 2n²)/n³ = 7 + 2/n exactly — and the gap halves at every doubling of n, so the tail is asymptotically silent and the sandwich closes (7n³ ≤ p ≤ 9n³, Θ(n³)). The workhorse of the census: classify by degree, certify by the split-and-add move.' },
        { term: 'asymptotics', def: 'The deliberate trade of the census: ignoring constant factors and small inputs (the gate k) because they vary with hardware and implementation, while the class is the property that survives them all. Not an oversight — when constants matter (a 2× speedup worth millions) the census is the wrong instrument and the constants must be measured. Real Analysis makes the same trade with epsilon and limits; the census makes it with C and k, algebraically.' },
        { term: 'the sandwich', def: 'The Θ picture: a floor function below, a ceiling function above, f between — 3x² ≤ 3x² + 7x + 2 ≤ 12x². The two constants may differ (3 below, 12 above); what matters is both sides on the SAME g. Closing a sandwich is the standard form of an exact-order proof: certify the ceiling, certify the floor, invoke the iff theorem.' },
        { term: 'eventual order', def: 'The census chain’s honesty clause: every inequality is a promise about LARGE n, and at small stations the promise can read backwards — √10 ≈ 3.16 sits below log₂ 10 ≈ 3.32, the pair meeting at n = 4 (2 = 2) and n = 16 (4 = 4) before the root leads for good from n = 17; likewise 2ⁿ trails n³ until n = 10. Orderings are read by asymptotic algebra, never by evaluation at a favourite station — the favourite station is where exam distractors are built.' },
        { term: 'the kilo note', def: 'The 2.4% echo: 2¹⁰ = 1024 sits within 2.4% of 10³ = 1000 ((1024 − 1000)/1000 = 0.024 exactly) — close enough that "a kilobyte is about a thousand bytes" is everyday speech, and the same 2.4% that decides the census’s closest race, 2¹⁰ against n³ at n = 10. Binary and decimal kilometres differ; the census always names which one it means.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one built the case for a scale: 2.1’s step counts are functions of the input size — 4 comparisons for the 41, 6 for the last-placed 29, n − 1 for the maximum — and machines differ while growth does not. Section two defined big-O honestly: the clause with its two constants, the spine certificate worked in full (7x ≤ 7x² and 2 ≤ 2x², so 3x² + 7x + 2 ≤ 12x² with C = 12, k = 1 — equality at f(1) = 12, slack 828 at f(10) = 372), and the warning that O is a ceiling and never an equality. Section three introduced the kin: Ω with its floor 3x² ≤ f(x), the iff theorem — Θ is O AND Ω — and the sandwich that welds them. Section four took the census at the pinned stations: at n = 10 the row 3.32, 3.16, 10, 33.22, 100, 1000, 1024, 3,628,800 with the 2.4% kilo race and the wrinkle (√10 below log₂ 10, swapping for good past n = 16); at n = 20 the wall — 400, 1,048,576 and 20! = 2,432,902,008,176,640,000, the quotient 2,320,196,159,531. Section five ran the arithmetic of growth: the sum rule with C = 24 = 12 + 12 and the exact pair-sum 372 + 110 = 482, the product rule x²·x³ = x⁵, and the leading-term law with its halving gap 2, 1, 0.5, 0.25, 0.125. Section six read the exam register — the three costumes, the polynomial dossier 5n⁴ ≤ h ≤ 35n⁴, the eventual ordering, the log tricks log₂(1024) = 10 and log₂(1,048,576) = 20. The scale is built; lesson 2.3 weighs the algorithms on it.',
    },
  ],
}
