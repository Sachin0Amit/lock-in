import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm101 seat:     */
/* green-ink / teal / amber family, the discrete-census hues; every    */
/* hex pinned by the spec, the cross-seat collision law honored —      */
/* dm101c, never a bare dm)                                            */
/* ------------------------------------------------------------------ */
const dm101c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the number lines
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
const f101 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm101 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)      */
/* ------------------------------------------------------------------ */
const dm101Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm101c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm101Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm101c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm101c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm101Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm101c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm101Dot = (x: number, y: number, color = dm101c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm101Circ = (cx: number, cy: number, r: number, color = dm101c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm101Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm101Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm101Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm101c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm101Line(sx, sy, ex, ey, color, w, dash) + dm101Head(x2, y2, ux, uy, color) +
    (both ? dm101Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const dm101Badge = (x: number, y: number, s: string, ring = dm101c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm101c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f101}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** code-computed smooth curve through sample points (Catmull-Rom      */
/** converted to cubic Bézier segments — the continuous world drawn)    */
const dm101Smooth = (pts: Array<[number, number]>, color: string, w: number): string => {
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
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm101Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the two worlds side by side: the smooth            */
/* thermometer curve (left, the pinned reading 24.7 °C at 10 a.m. plus */
/* our 25.1 °C and the between-witness 24.9 °C) against the class     */
/* census of 31 as a bar of dots (right, the 30.5 line naming nothing) */
/* ------------------------------------------------------------------ */
const dm101F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE TWO WORLDS — MEASURING ON THE LEFT, COUNTING ON THE RIGHT', 13, dm101c.ink, 'middle', '700'))
  // left panel: the continuous morning
  parts.push(dm101Rect(36, 34, 344, 320, dm101c.panel, 0.55, dm101c.sep, 1.4))
  parts.push(dm101Txt(208, 54, 'MEASURING — temperature through a morning', 11.5, dm101c.tealInk, 'middle', '700'))
  const tx = (h: number): number => 62 + (h - 6) * ((354 - 62) / 6)
  const ty = (t: number): number => 320 - (t - 18) * ((320 - 96) / 10)
  parts.push(dm101Line(58, 320, 362, 320, dm101c.green, 2.4))
  parts.push(dm101Head(366, 320, 1, 0, dm101c.green))
  parts.push(dm101Line(62, 324, 62, 92, dm101c.green, 2.4))
  parts.push(dm101Head(62, 88, 0, -1, dm101c.green))
  for (const h of [6, 8, 10, 12]) {
    parts.push(dm101Line(tx(h), 320, tx(h), 326, dm101c.faint, 1.5))
    parts.push(dm101Txt(tx(h), 339, `${h} am`, 10, dm101c.mid, 'middle'))
  }
  for (const t of [20, 24, 28]) {
    parts.push(dm101Txt(54, ty(t) + 4, `${t}°`, 10, dm101c.mid, 'end'))
  }
  const morning: Array<[number, number]> = [
    [tx(6), ty(18.4)], [tx(6.9), ty(19.1)], [tx(8), ty(20.5)],
    [tx(9), ty(22.3)], [tx(10), ty(24.7)], [tx(10.6), ty(25.1)],
    [tx(11.2), ty(25.9)], [tx(12), ty(27.2)],
  ]
  parts.push(dm101Smooth(morning, dm101c.teal, 3))
  // the pinned reading, our second reading, and the between-witness
  parts.push(dm101Dot(tx(10), ty(24.7), dm101c.orange, 5))
  parts.push(dm101Halo(tx(10) - 8, ty(24.7) - 11, '24.7 °C — the pinned reading', 10.5, dm101c.orange, 'end', '700'))
  parts.push(dm101Dot(tx(10.6), ty(25.1), dm101c.orange, 5))
  parts.push(dm101Halo(tx(10.6) + 8, ty(25.1) - 12, '25.1 °C', 10.5, dm101c.orange, 'start', '700'))
  parts.push(dm101Dot(tx(10.3), ty(24.9), dm101c.white, 8))
  parts.push(dm101Circ(tx(10.3), ty(24.9), 8, dm101c.amber, 2))
  parts.push(dm101Txt(tx(10.3) + 2, ty(24.9) + 22, '24.9 °C — between, and the supply never runs out', 10, dm101c.tealInk, 'middle'))
  parts.push(dm101Txt(208, 298, 'between ANY two readings a third exists', 10.5, dm101c.tealInk, 'middle', '700'))
  // right panel: the discrete census
  parts.push(dm101Rect(380, 34, 344, 320, dm101c.panel2, 0.55, dm101c.sep, 1.4))
  parts.push(dm101Txt(552, 54, 'COUNTING — the class census, in steps of 1', 11.5, dm101c.tealInk, 'middle', '700'))
  const cx = 470
  for (let n = 1; n <= 31; n++) {
    parts.push(dm101Dot(cx, 330 - (n - 1) * 8.6, n === 31 ? dm101c.orange : dm101c.teal, 3.4))
  }
  parts.push(dm101Txt(cx - 14, 348 - 30 * 8.6, '31', 10.5, dm101c.orange, 'end', '700'))
  parts.push(dm101Txt(cx - 14, 348 - 29 * 8.6, '30', 10.5, dm101c.ink, 'end', '700'))
  // the 30.5 line: between the 30th and the 31st dot, naming nothing
  parts.push(dm101Line(424, 330 - 29.5 * 8.6, 700, 330 - 29.5 * 8.6, dm101c.red, 1.8, '6 4'))
  parts.push(dm101Txt(700, 330 - 29.5 * 8.6 + 18, 'NO 30.5 STUDENTS — the census', 10.5, dm101c.red, 'end', '700'))
  parts.push(dm101Txt(700, 330 - 29.5 * 8.6 + 33, 'steps 30 → 31 with nothing between', 10.5, dm101c.red, 'end', '700'))
  parts.push(dm101Txt(586, 212, 'the class census — 31 students,', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(586, 228, 'one count, the whole story', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(552, 340, 'a countable census: 1, 2, 3, …, 31 — then it STOPS', 10, dm101c.mid, 'middle'))
  // footnotes
  parts.push(dm101Txt(380, 378, 'the left world is continuous: between 24.7 °C and 25.1 °C lies 24.9 °C — and between that pair another; no instrument exhausts the supply', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 394, 'the right world is discrete: the register steps 30, 31, 32 with NOTHING between — no 30.5 students exist, and the word BETWEEN fails on the census', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 410, 'both are number questions; the referee is the word BETWEEN — this book studies the world where it fails', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 422, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the number-line census: the nested worlds          */
/* ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, with witnesses in every ring and π outside the       */
/* rationals                                                          */
/* ------------------------------------------------------------------ */
const dm101F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE NUMBER-LINE CENSUS — NESTED WORLDS ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ', 13, dm101c.ink, 'middle', '700'))
  // ℝ — the real continuum
  parts.push(dm101Rect(40, 40, 680, 300, dm101c.white, 1, dm101c.mid, 1.6))
  parts.push(dm101Txt(56, 60, 'ℝ — the real continuum', 11.5, dm101c.mid, 'start', '700'))
  // ℚ — the rationals
  parts.push(dm101Rect(66, 66, 628, 248, dm101c.panel, 0.5, dm101c.amber, 2))
  parts.push(dm101Txt(86, 88, 'ℚ — the rationals: every fraction, dense yet countable', 11.5, dm101c.tealInk, 'start', '700'))
  // ℤ — the integers
  parts.push(dm101Rect(96, 96, 568, 188, dm101c.sep, 0.7, dm101c.teal, 2))
  parts.push(dm101Txt(116, 118, 'ℤ — the integers: the negatives added, still in steps of 1', 11.5, dm101c.tealInk, 'start', '700'))
  // ℕ — the counting numbers
  parts.push(dm101Rect(126, 126, 508, 128, dm101c.faint, 0.45, dm101c.green, 2))
  parts.push(dm101Txt(146, 148, 'ℕ — the counting numbers: 0, 1, 2, 3, …', 11.5, dm101c.tealInk, 'start', '700'))
  // witnesses inside ℕ
  for (const [wx, wl] of [[200, '0'], [300, '1'], [400, '2'], [500, '3']] as Array<[number, string]>) {
    parts.push(dm101Dot(wx, 196, dm101c.orange, 5))
    parts.push(dm101Txt(wx, 220, wl, 11.5, dm101c.ink, 'middle', '700'))
  }
  // witnesses in ℤ only (the strip below ℕ)
  for (const [wx, wl] of [[200, '−1'], [300, '−2'], [400, '−3']] as Array<[number, string]>) {
    parts.push(dm101Dot(wx, 266, dm101c.teal, 5))
    parts.push(dm101Txt(wx + 14, 270, wl, 11.5, dm101c.tealInk, 'start', '700'))
  }
  // witnesses in ℚ only (the strip below ℤ)
  for (const [wx, wl] of [[176, '1/2'], [276, '7/12'], [376, '2/3'], [540, '−3/2']] as Array<[number, string]>) {
    parts.push(dm101Dot(wx, 298, dm101c.amber, 5))
    parts.push(dm101Txt(wx + 14, 302, wl, 11.5, dm101c.amber, 'start', '700'))
  }
  // π outside the rationals, inside ℝ
  parts.push(dm101Txt(704, 60, 'π = 3.1415927 — NOT rational', 11.5, dm101c.red, 'end', '700'))
  // the census annotation
  parts.push(dm101Txt(380, 236, 'each inner world is contained in every world that surrounds it —', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 252, 'the census asks: which values exist, what lies between them, and can they be listed?', 10.5, dm101c.ink, 'middle'))
  // footnotes
  parts.push(dm101Txt(380, 362, 'ℕ counts (this book follows the discrete convention 0, 1, 2, 3, …); ℤ adds the negatives in steps of 1 and stays listable: 0, 1, −1, 2, −2, ⋯', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 378, 'ℚ adds every fraction — dense: between 1/2 and 2/3 lies the pinned witness 7/12 = 0.5833333 — yet ℚ is still countable (Set Theory carries the full listing)', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 394, 'π lives outside: the rationals are dense but do not own the line — this book works in the inner worlds, where everything is finite or countable', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the density picture: above, the rationals between  */
/* 1/2 and 2/3 with 7/12 = 0.5833333 marked; below, the integer gap    */
/* 3–4 shown EMPTY                                                    */
/* ------------------------------------------------------------------ */
const dm101F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE DENSITY PICTURE — A WITNESS ABOVE, AN EMPTY GAP BELOW', 13, dm101c.ink, 'middle', '700'))
  // top block: the rationals
  parts.push(dm101Txt(380, 46, 'THE RATIONALS — between 1/2 and 2/3 there is ALWAYS another', 11.5, dm101c.tealInk, 'middle', '700'))
  const rx = (v: number): number => 70 + (v - 0.4) * 1550
  parts.push(dm101Rect(rx(0.5), 104, rx(2 / 3) - rx(0.5), 30, dm101c.panel, 0.65, dm101c.sep, 1.2))
  parts.push(dm101Line(60, 118, 700, 118, dm101c.green, 2.6))
  parts.push(dm101Head(704, 118, 1, 0, dm101c.green))
  for (const v of [0.4, 0.5, 0.6, 0.7, 0.8]) {
    parts.push(dm101Line(rx(v), 118, rx(v), 124, dm101c.faint, 1.6))
    parts.push(dm101Txt(rx(v), 138, v.toFixed(1), 10, dm101c.mid, 'middle'))
  }
  parts.push(dm101Dot(rx(0.5), 118, dm101c.orange, 5.5))
  parts.push(dm101Dot(rx(2 / 3), 118, dm101c.orange, 5.5))
  parts.push(dm101Txt(rx(0.5), 96, '1/2 = 0.5', 11, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(rx(2 / 3) + 4, 96, '2/3 = 0.6666667', 11, dm101c.ink, 'middle', '700'))
  parts.push(dm101Dot(rx(7 / 12), 118, dm101c.white, 10))
  parts.push(dm101Dot(rx(7 / 12), 118, dm101c.amber, 6))
  parts.push(dm101Halo(rx(7 / 12), 78, '7/12 = 0.5833333', 12, dm101c.amber, 'middle', '700'))
  // the average bracket
  parts.push(dm101Line(rx(0.5), 146, rx(0.5), 158, dm101c.amber, 1.8))
  parts.push(dm101Line(rx(2 / 3), 146, rx(2 / 3), 158, dm101c.amber, 1.8))
  parts.push(dm101Line(rx(0.5), 158, rx(2 / 3), 158, dm101c.amber, 1.8))
  parts.push(dm101Txt((rx(0.5) + rx(2 / 3)) / 2, 176, '(1/2 + 2/3) ÷ 2 = 7/12 — the average, strictly between', 10.5, dm101c.tealInk, 'middle', '700'))
  parts.push(dm101Txt((rx(0.5) + rx(2 / 3)) / 2, 192, 'check: 6/12 &lt; 7/12 &lt; 8/12, so the witness is strict', 10, dm101c.ink, 'middle'))
  // separator
  parts.push(dm101Line(40, 210, 720, 210, dm101c.sep, 2.2))
  // bottom block: the integers
  parts.push(dm101Txt(380, 238, 'THE INTEGERS — between 3 and 4 there is NOTHING', 11.5, dm101c.tealInk, 'middle', '700'))
  const ix = (v: number): number => 70 + (v - 2) * 155
  parts.push(dm101Line(60, 300, 700, 300, dm101c.green, 2.6))
  parts.push(dm101Head(704, 300, 1, 0, dm101c.green))
  for (const v of [2, 3, 4, 5]) {
    parts.push(dm101Line(ix(v), 300, ix(v), 306, dm101c.faint, 1.6))
    parts.push(dm101Txt(ix(v), 320, `${v}`, 10, dm101c.mid, 'middle'))
    parts.push(dm101Dot(ix(v), 300, dm101c.teal, 5))
  }
  parts.push(dm101Rect(ix(3), 284, ix(4) - ix(3), 32, dm101c.white, 1, dm101c.red, 2.2, '6 4'))
  parts.push(dm101Txt((ix(3) + ix(4)) / 2, 305, 'EMPTY', 12, dm101c.red, 'middle', '700'))
  parts.push(dm101Txt((ix(3) + ix(4)) / 2, 342, 'no integer strictly between 3 and 4', 10.5, dm101c.red, 'middle', '700'))
  parts.push(dm101Txt(ix(2) - 10, 342, '2', 10.5, dm101c.ink, 'end', '700'))
  parts.push(dm101Txt(ix(5) + 10, 342, '5', 10.5, dm101c.ink, 'start', '700'))
  // footnotes
  parts.push(dm101Txt(380, 366, 'top: the rationals pass the BETWEEN test at every scale — 6/12 &lt; 7/12 &lt; 8/12 pins the witness without decimals at all', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 382, 'bottom: the integers fail it — consecutive integers touch shoulders, and no integer m satisfies 3 &lt; m &lt; 4', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 398, 'density is the rationals’ gift; the gap is the integers’ nature — both worlds live on the same line, and the census tells them apart', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 408, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the staircase: the floor/ceiling quartet on one    */
/* number line; the floor staircase with open and closed ends, the    */
/* diagonal y = x faint, witnesses at 2.7 and −2.7 with guides         */
/* ------------------------------------------------------------------ */
const dm101F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE STAIRCASE — THE FLOOR/CEILING QUARTET ON ONE NUMBER LINE', 13, dm101c.ink, 'middle', '700'))
  const px = (x: number): number => 380 + x * 64
  const py = (f: number): number => 250 - f * 34
  // the diagonal reference y = x
  parts.push(dm101Line(px(-4.5), py(-4.5), px(4.5), py(4.5), dm101c.faint, 2, '7 5'))
  parts.push(dm101Txt(px(4.2), py(4.2) - 12, 'y = x', 10.5, dm101c.mid, 'start', '700'))
  // axes
  parts.push(dm101Line(60, 250, 706, 250, dm101c.green, 2.4))
  parts.push(dm101Head(710, 250, 1, 0, dm101c.green))
  parts.push(dm101Line(380, 414, 380, 66, dm101c.green, 1.4))
  parts.push(dm101Head(380, 62, 0, -1, dm101c.green))
  for (const k of [-4, -3, -2, -1, 0, 1, 2, 3, 4]) {
    parts.push(dm101Line(px(k), 245, px(k), 255, dm101c.faint, 1.6))
    parts.push(dm101Txt(px(k), 268, `${k}`.replace('-', '−'), 10, dm101c.mid, 'middle'))
  }
  for (const f of [-3, -2, 2, 3]) {
    parts.push(dm101Txt(372, py(f) + 4, `${f}`.replace('-', '−'), 10, dm101c.mid, 'end', '700'))
  }
  // the floor staircase: on [k, k+1) the height is k
  for (let k = -4; k <= 3; k++) {
    parts.push(dm101Line(px(k) + 2, py(k), px(k + 1) - 2, py(k), dm101c.teal, 3))
    parts.push(dm101Line(px(k + 1), py(k), px(k + 1), py(k + 1), dm101c.teal, 1.4, '3 3'))
    parts.push(dm101Dot(px(k), py(k), dm101c.ink, 3.4))
    parts.push(dm101Dot(px(k + 1), py(k), dm101c.white, 3.2))
    parts.push(dm101Circ(px(k + 1), py(k), 3.2, dm101c.teal, 1.8))
  }
  // witness column at x = 2.7
  parts.push(dm101Arrow(px(2.7), 250, px(2.7), py(3), dm101c.amber, 1.8, '5 4'))
  parts.push(dm101Dot(px(2.7), py(2), dm101c.orange, 5.5))
  parts.push(dm101Halo(px(2.7) - 12, py(2) + 4, '⌊2.7⌋ = 2', 11.5, dm101c.orange, 'end', '700'))
  parts.push(dm101Halo(px(2.7) + 12, py(3) + 4, '⌈2.7⌉ = 3', 11.5, dm101c.amber, 'start', '700'))
  // witness column at x = −2.7
  parts.push(dm101Arrow(px(-2.7), 250, px(-2.7), py(-3), dm101c.amber, 1.8, '5 4'))
  parts.push(dm101Dot(px(-2.7), py(-3), dm101c.orange, 5.5))
  parts.push(dm101Halo(px(-2.7), py(-3) + 26, '⌊−2.7⌋ = −3', 11.5, dm101c.orange, 'middle', '700'))
  parts.push(dm101Arrow(px(-2.7), py(-3), px(-2.7), py(-2), dm101c.teal, 1.8, '5 4'))
  parts.push(dm101Halo(px(-2.7) + 12, py(-2) + 4, '⌈−2.7⌉ = −2', 11.5, dm101c.tealInk, 'start', '700'))
  // the trap annotation
  parts.push(dm101Txt(px(-2.7) - 14, py(-2) + 20, 'never toward zero', 10.5, dm101c.red, 'end', '700'))
  // footnotes
  parts.push(dm101Txt(380, 400, 'the staircase is the floor: on each interval [k, k+1) it sits at height k — solid dot at the left end (included), open circle at the right (excluded)', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 416, 'the quartet: ⌊2.7⌋ = 2 and ⌈2.7⌉ = 3 — but ⌊−2.7⌋ = −3 and ⌈−2.7⌉ = −2: on the negative side DOWN means AWAY from zero (the trap)', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 432, 'the faint diagonal is the reference: the floor never rises above it and the ceiling never sinks below — ⌊x⌋ ≤ x ≤ ⌈x⌉ always', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 442, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the powers-of-two census: the 11-bar doubling      */
/* chart 1 → 1024, drawn TRUE TO SCALE (the n = 10 bar 290 px, every   */
/* bar its exact share), the amber doubling curve through the tops     */
/* ------------------------------------------------------------------ */
const dm101F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE POWERS-OF-TWO CENSUS — TRUE TO SCALE, n = 0..10', 13, dm101c.ink, 'middle', '700'))
  const POW: number[] = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024]
  const base = 366, maxH = 290
  const bx = (n: number): number => 62 + n * 61.8 + 11.9
  const tops: Array<[number, number]> = []
  for (let n = 0; n <= 10; n++) {
    const h = (POW[n] / 1024) * maxH
    const x = bx(n)
    const bar = n === 10 ? dm101c.orange : n === 8 ? dm101c.amber : dm101c.teal
    parts.push(dm101Rect(x, base - h, 38, Math.max(h, 1.2), bar, 0.85, dm101c.tealInk, 1))
    parts.push(dm101Txt(x + 19, base - h - 7, `${POW[n]}`, 11, dm101c.ink, 'middle', '700'))
    parts.push(dm101Line(x + 19, base, x + 19, base + 5, dm101c.faint, 1.4))
    parts.push(dm101Txt(x + 19, base + 20, `${n}`, 10.5, dm101c.mid, 'middle'))
    tops.push([x + 19, base - h])
  }
  parts.push(dm101Txt(380, base + 40, 'n — the number of bits', 10.5, dm101c.ink, 'middle', '600'))
  let dPath = `M ${tops[0][0].toFixed(1)} ${tops[0][1].toFixed(1)}`
  for (let n = 1; n <= 10; n++) dPath += ` L ${tops[n][0].toFixed(1)} ${tops[n][1].toFixed(1)}`
  parts.push(`<path d="${dPath}" fill="none" stroke="${dm101c.amber}" stroke-width="1.8" stroke-dasharray="6 4"/>`)
  parts.push(dm101Txt((bx(8) + 38 + bx(9)) / 2, 252, '×2', 11, dm101c.red, 'middle', '700'))
  parts.push(dm101Txt((bx(9) + 38 + bx(10)) / 2, 150, '×2', 11, dm101c.red, 'middle', '700'))
  parts.push(dm101Halo(bx(8) + 19, base - 86, 'the byte — 2⁸', 10.5, dm101c.amber, 'middle', '700'))
  parts.push(dm101Halo(bx(10) + 38, 53, '10 bits = 1024 patterns', 11, dm101c.orange, 'end', '700'))
  // footnotes
  parts.push(dm101Txt(380, 430, 'true to scale: each bar is drawn at its exact share of the tallest bar’s height — the first four bars nearly vanish, which is the honest shape of doubling', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 446, 'the census n = 0..10: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — each value double its left neighbour, every one engine-pinned', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 458, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the bit-string census as a branching tree: the     */
/* eight = 2³ three-bit strings 000..111 as leaves, each edge labelled  */
/* 0 (teal) or 1 (orange), the string 101 highlighted                  */
/* ------------------------------------------------------------------ */
const dm101F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE BIT-STRING CENSUS — 8 = 2³ STRINGS OF THREE BITS, AS A TREE', 13, dm101c.ink, 'middle', '700'))
  const RX = 85, L1 = 215, L2 = 355, LF = 495
  const leafY = (i: number): number => 55 + i * 45
  const l2Y = (i: number): number => (leafY(2 * i) + leafY(2 * i + 1)) / 2
  const l1Y = (i: number): number => (l2Y(2 * i) + l2Y(2 * i + 1)) / 2
  const rootY = (l1Y(0) + l1Y(1)) / 2
  parts.push(dm101Txt(RX, 44, 'start — the empty string', 10, dm101c.mid, 'middle', '600'))
  parts.push(dm101Txt(L1, 44, '1 bit: 2 strings', 10, dm101c.mid, 'middle', '600'))
  parts.push(dm101Txt(L2, 44, '2 bits: 4 strings', 10, dm101c.mid, 'middle', '600'))
  parts.push(dm101Txt(LF, 44, '3 bits: 8 = 2³ strings', 10, dm101c.mid, 'middle', '600'))
  const edge = (x1: number, y1: number, x2: number, y2: number, bit: string): void => {
    parts.push(dm101Line(x1, y1, x2, y2, bit === '0' ? dm101c.teal : dm101c.orange, 2.2))
    parts.push(dm101Halo((x1 + x2) / 2, (y1 + y2) / 2 + 4, bit, 9.5, bit === '0' ? dm101c.tealInk : dm101c.orange, 'middle', '700'))
  }
  for (let a = 0; a < 2; a++) {
    edge(RX, rootY, L1, l1Y(a), `${a}`)
    for (let b = 0; b < 2; b++) {
      edge(L1, l1Y(a), L2, l2Y(2 * a + b), `${b}`)
      for (let c = 0; c < 2; c++) {
        edge(L2, l2Y(2 * a + b), LF, leafY(4 * a + 2 * b + c), `${c}`)
      }
    }
  }
  parts.push(dm101Dot(RX, rootY, dm101c.ink, 6))
  for (let a = 0; a < 2; a++) parts.push(dm101Dot(L1, l1Y(a), dm101c.teal, 5))
  for (let i = 0; i < 4; i++) parts.push(dm101Dot(L2, l2Y(i), dm101c.teal, 4.5))
  const strs = ['000', '001', '010', '011', '100', '101', '110', '111']
  for (let i = 0; i < 8; i++) {
    const hot = strs[i] === '101'
    parts.push(dm101Dot(LF, leafY(i), hot ? dm101c.amber : dm101c.orange, hot ? 5.5 : 4))
    parts.push(dm101Txt(LF + 16, leafY(i) + 4, strs[i], 11, hot ? dm101c.amber : dm101c.tealInk, 'start', '700'))
  }
  parts.push(dm101Txt(LF + 58, leafY(5) + 4, '— bits 1 and 3 on: a subset in disguise (1.6)', 9.5, dm101c.amber, 'start', '600'))
  // footnotes
  parts.push(dm101Txt(380, 396, 'each level appends one bit — 0 in teal, 1 in orange — and every string splits into two children, so the census doubles: 2, 4, 8', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 412, 'the eight three-bit strings 000 through 111 are the leaves: 8 = 2³ — the byte 2⁸ = 256 and ten bits 2¹⁰ = 1024 continue the same doubling', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 428, 'the tree is the proof made visible: n levels of splitting give 2ⁿ leaves — the derivation turns this picture into a theorem', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 438, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the pixel grid: the screen census 1920 × 1080 =   */
/* 2,073,600, drawn as 16 × 9 = 144 cells each standing for           */
/* 120 × 120 = 14,400 pixels, with one cell zoomed (the magnifier)    */
/* ------------------------------------------------------------------ */
const dm101F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE PIXEL GRID — THE SCREEN CENSUS, DRAWN HONESTLY', 13, dm101c.ink, 'middle', '700'))
  // the screen: 480 × 270 = 16:9, 16 columns × 9 rows of drawn cells
  parts.push(dm101Rect(56, 64, 480, 270, dm101c.paper, 1, dm101c.green, 2.4))
  for (let i = 1; i <= 15; i++) parts.push(dm101Line(56 + 30 * i, 64, 56 + 30 * i, 334, dm101c.faint, 1.2))
  for (let j = 1; j <= 8; j++) parts.push(dm101Line(56, 64 + 30 * j, 536, 64 + 30 * j, dm101c.faint, 1.2))
  parts.push(dm101Txt(296, 352, '1920 columns', 11, dm101c.mid, 'middle', '700'))
  parts.push(dm101Line(48, 64, 48, 334, dm101c.mid, 2))
  parts.push(dm101Line(44, 64, 52, 64, dm101c.mid, 2))
  parts.push(dm101Line(44, 334, 52, 334, dm101c.mid, 2))
  parts.push(dm101Txt(44, 194, '1080', 11, dm101c.mid, 'end', '700'))
  parts.push(dm101Txt(44, 210, 'rows', 11, dm101c.mid, 'end', '700'))
  // the highlighted drawn cell (column 8, row 4) and the zoom connectors
  parts.push(dm101Rect(296, 184, 30, 30, dm101c.sep, 0.9, dm101c.amber, 2))
  parts.push(dm101Line(296, 184, 575, 108, dm101c.amber, 1.6, '5 4'))
  parts.push(dm101Line(326, 214, 719, 252, dm101c.amber, 1.6, '5 4'))
  // the magnifier: one drawn cell zoomed to a 6 × 6 pixel block
  const cols = [dm101c.teal, dm101c.amber, dm101c.sep, dm101c.panel2]
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 6; j++) {
      parts.push(dm101Rect(575 + 24 * i, 108 + 24 * j, 24, 24, cols[(i + 2 * j) % 4], 0.55, dm101c.tealInk, 0.6))
    }
  }
  parts.push(dm101Rect(575, 108, 144, 144, dm101c.white, 0, dm101c.green, 1.8))
  parts.push(dm101Txt(647, 96, 'one drawn cell, zoomed:', 10.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(647, 276, '120 × 120 = 14,400 pixels', 10.5, dm101c.tealInk, 'middle', '700'))
  // the census callout
  parts.push(dm101Halo(296, 378, '1920 × 1080 = 2,073,600 pixels — the screen is FINITE', 12.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(380, 404, 'the honest arithmetic of the drawing: 16 × 9 = 144 drawn cells, each standing for 120 × 120 = 14,400 real pixels — 144 × 14,400 = 2,073,600 exactly', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 424, 'every image on this screen is a census of finite cells — countable, storable, copyable: a photograph is 2,073,600 counts', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 440, 'the screen is the discrete viewpoint made glass: the smoothest curve you display arrives as a finite list of colored squares', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 452, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the book map: the four continents as stations on  */
/* the chapter spine, with the three rails (structures, algorithms,    */
/* proofs) running underneath                                          */
/* ------------------------------------------------------------------ */
const dm101F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE BOOK MAP — FOUR CONTINENTS ON ONE SPINE, THREE RAILS UNDERNEATH', 13, dm101c.ink, 'middle', '700'))
  const ST: Array<{ x: number; tag: string; ring: string; l1: string; l2: string; above: boolean }> = [
    { x: 105, tag: '1', ring: dm101c.orange, l1: 'THE DISCRETE VIEWPOINT', l2: 'chapter 1 — you are here', above: true },
    { x: 245, tag: '5', ring: dm101c.teal, l1: 'SETS &amp; RELATIONS', l2: 'ch. 5 — with 1.3 and 1.6', above: false },
    { x: 390, tag: '2', ring: dm101c.amber, l1: 'COUNTING &amp; RECURSION', l2: 'chapters 2–4 — algorithms', above: true },
    { x: 535, tag: '6', ring: dm101c.green, l1: 'GRAPHS &amp; TREES', l2: 'chapters 6–7 — connections', above: false },
    { x: 665, tag: '8', ring: dm101c.tealInk, l1: 'BOOLEAN ALGEBRA', l2: '&amp; MACHINES — ch. 8–9', above: true },
  ]
  parts.push(dm101Line(56, 170, 704, 170, dm101c.green, 4))
  parts.push(dm101Head(710, 170, 1, 0, dm101c.green))
  for (const s of ST) {
    parts.push(dm101Badge(s.x, 170, s.tag, s.ring))
    if (s.above) {
      parts.push(dm101Txt(s.x, 128, s.l1, 11, dm101c.ink, 'middle', '700'))
      parts.push(dm101Txt(s.x, 144, s.l2, 10, dm101c.mid, 'middle', '600'))
    } else {
      parts.push(dm101Txt(s.x, 198, s.l1, 11, dm101c.ink, 'middle', '700'))
      parts.push(dm101Txt(s.x, 214, s.l2, 10, dm101c.mid, 'middle', '600'))
    }
  }
  parts.push(dm101Arrow(105, 104, 105, 120, dm101c.red, 1.8))
  parts.push(dm101Txt(105, 96, 'YOU ARE HERE', 10.5, dm101c.red, 'middle', '700'))
  // the three rails
  const rails: Array<{ y: number; color: string; text: string }> = [
    { y: 282, color: dm101c.teal, text: 'THE STRUCTURES RAIL — WHAT is counted: sets, strings, graphs, orders' },
    { y: 312, color: dm101c.amber, text: 'THE ALGORITHMS RAIL — HOW it runs: growth, recursion, complexity' },
    { y: 342, color: dm101c.red, text: 'THE PROOFS RAIL — WHY it holds: logic, induction, contradiction' },
  ]
  for (const r of rails) {
    parts.push(dm101Line(56, r.y, 704, r.y, r.color, 3))
    parts.push(dm101Txt(60, r.y - 8, r.text, 10.5, r.color, 'start', '700'))
  }
  // footnotes
  parts.push(dm101Txt(380, 376, 'four continents: sets and relations; counting and recursion; graphs and trees; Boolean algebra and machines — the table carries their cargoes', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 392, 'the three rails run under every continent: structures (what is counted), algorithms (how it runs), proofs (why it holds)', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 408, 'this lesson is the departure station — the closing walk names the whole map and hands you the ticket', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the density midpoint computation drawn: the    */
/* average machine at 1/2 and 2/3 (7/12 = 0.5833333), then iterated   */
/* once more (13/24 = 0.5416667) on a line scaled to the interval     */
/* ------------------------------------------------------------------ */
const dm101S1 = (): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'S1 — THE DENSITY MIDPOINT COMPUTATION, DRAWN AND ITERATED', 13, dm101c.ink, 'middle', '700'))
  parts.push(dm101Rect(60, 38, 640, 124, dm101c.panel, 0.5, dm101c.sep, 1.4))
  parts.push(dm101Txt(380, 62, 'STEP 1 — common denominator: 1/2 = 3/6 and 2/3 = 4/6', 11.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(380, 86, 'STEP 2 — add: 3/6 + 4/6 = 7/6', 11.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(380, 110, 'STEP 3 — halve: (7/6) ÷ 2 = 7/12', 11.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(380, 134, 'CHECK — 6/12 &lt; 7/12 &lt; 8/12, and 7/12 = 0.5833333', 11.5, dm101c.tealInk, 'middle', '700'))
  // the line, scaled to [0.45, 0.72]
  const wx = (v: number): number => 70 + (v - 0.45) * 2444
  parts.push(dm101Line(60, 234, 700, 234, dm101c.green, 2.6))
  parts.push(dm101Head(704, 234, 1, 0, dm101c.green))
  for (const v of [0.5, 0.55, 0.6, 0.65, 0.7]) {
    parts.push(dm101Line(wx(v), 234, wx(v), 240, dm101c.faint, 1.6))
    parts.push(dm101Txt(wx(v), 254, v.toFixed(2), 10, dm101c.mid, 'middle'))
  }
  parts.push(dm101Dot(wx(0.5), 234, dm101c.orange, 5.5))
  parts.push(dm101Txt(wx(0.5), 216, '1/2', 11, dm101c.ink, 'middle', '700'))
  parts.push(dm101Dot(wx(2 / 3), 234, dm101c.orange, 5.5))
  parts.push(dm101Txt(wx(2 / 3), 216, '2/3', 11, dm101c.ink, 'middle', '700'))
  parts.push(dm101Dot(wx(7 / 12), 234, dm101c.white, 10))
  parts.push(dm101Dot(wx(7 / 12), 234, dm101c.amber, 6))
  parts.push(dm101Halo(wx(7 / 12), 200, '7/12 = 0.5833333', 11.5, dm101c.amber, 'middle', '700'))
  parts.push(dm101Dot(wx(13 / 24), 234, dm101c.white, 8))
  parts.push(dm101Circ(wx(13 / 24), 234, 8, dm101c.teal, 2))
  parts.push(dm101Halo(wx(13 / 24), 276, '13/24 = 0.5416667', 10.5, dm101c.tealInk, 'middle', '700'))
  // brackets: the first average, then the second
  parts.push(dm101Line(wx(0.5), 186, wx(0.5), 178, dm101c.amber, 1.6))
  parts.push(dm101Line(wx(2 / 3), 186, wx(2 / 3), 178, dm101c.amber, 1.6))
  parts.push(dm101Line(wx(0.5), 178, wx(2 / 3), 178, dm101c.amber, 1.6))
  parts.push(dm101Txt((wx(0.5) + wx(2 / 3)) / 2, 168, 'the first average: 7/12', 10, dm101c.ink, 'middle', '600'))
  parts.push(dm101Line(wx(0.5), 296, wx(0.5), 304, dm101c.teal, 1.6))
  parts.push(dm101Line(wx(7 / 12), 296, wx(7 / 12), 304, dm101c.teal, 1.6))
  parts.push(dm101Line(wx(0.5), 304, wx(7 / 12), 304, dm101c.teal, 1.6))
  parts.push(dm101Txt((wx(0.5) + wx(7 / 12)) / 2, 320, 'the second average: 13/24 — closer to 1/2', 10, dm101c.ink, 'middle', '600'))
  // footnotes
  parts.push(dm101Txt(380, 346, 'the supply never runs out: average the left endpoint with the new witness and a further rational appears — 13/24, then 27/48, then …', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 362, 'density is not a search: the average machine produces a strict between-witness at every scale, with zero cleverness', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 374, 'The density midpoint computation drawn: the average of 1/2 and 2/3 computed step by step and marked as 7/12, then iterated to 13/24', 'An amber computation panel with four lines: common denominator, add, halve, check — producing 7/12 = 0.5833333 with the check 6/12 &lt; 7/12 &lt; 8/12. Below, a green number line with orange dots at 1/2 and 2/3, a white-ringed amber dot at 7/12 and a hollow teal dot at 13/24, with brackets marking the first and second averages. Footnotes state that the supply of between-witnesses never runs out and that the average machine needs no cleverness.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the quartet resolved on the negative side:     */
/* the clause test at x = −2.7, the trap candidate −2 refused, the     */
/* positive contrast at 2.7                                            */
/* ------------------------------------------------------------------ */
const dm101S2 = (): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'S2 — THE QUARTET RESOLVED ON THE NEGATIVE SIDE', 13, dm101c.ink, 'middle', '700'))
  // the clause panel
  parts.push(dm101Rect(60, 34, 640, 88, dm101c.panel2, 0.5, dm101c.sep, 1.4))
  parts.push(dm101Txt(380, 56, 'the clause test at x = −2.7, candidate by candidate:', 11, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(380, 78, 'm = −3: −3 ≤ −2.7 &lt; −2 — PASSES on both inequalities, so ⌊−2.7⌋ = −3', 11, dm101c.tealInk, 'middle', '700'))
  parts.push(dm101Txt(380, 100, 'm = −2: −2 ≤ −2.7 is FALSE (−2 lies to the RIGHT of −2.7) — the trap dies', 11, dm101c.red, 'middle', '700'))
  // the number line
  const px = (v: number): number => 380 + v * 90
  parts.push(dm101Line(50, 200, 700, 200, dm101c.green, 2.6))
  parts.push(dm101Head(704, 200, 1, 0, dm101c.green))
  for (const k of [-4, -3, -2, -1, 0, 1, 2, 3]) {
    parts.push(dm101Line(px(k), 200, px(k), 206, dm101c.faint, 1.6))
    parts.push(dm101Txt(px(k), 222, `${k}`.replace('-', '−'), 10, dm101c.mid, 'middle'))
    parts.push(dm101Dot(px(k), 200, dm101c.teal, 4))
  }
  // the negative witness
  parts.push(dm101Dot(px(-2.7), 200, dm101c.orange, 6))
  parts.push(dm101Halo(px(-2.7), 182, 'x = −2.7', 11.5, dm101c.orange, 'middle', '700'))
  parts.push(dm101Line(px(-2.7), 194, px(-2.7), 142, dm101c.amber, 1.8, '5 4'))
  parts.push(dm101Line(px(-3), 142, px(-2), 142, dm101c.amber, 2))
  parts.push(dm101Txt(px(-2.5), 130, 'the stair below: −3 ≤ −2.7 &lt; −2', 10, dm101c.ink, 'middle', '700'))
  parts.push(dm101Line(px(-2), 194, px(-2), 160, dm101c.red, 1.6, '4 3'))
  parts.push(dm101Txt(px(-2), 252, 'NOT the floor', 10, dm101c.red, 'middle', '700'))
  parts.push(dm101Line(px(-2), 240, px(-2), 244, dm101c.red, 1.4))
  // the positive contrast
  parts.push(dm101Dot(px(2.7), 200, dm101c.orange, 6))
  parts.push(dm101Halo(px(2.7), 182, 'x = 2.7', 11.5, dm101c.orange, 'middle', '700'))
  parts.push(dm101Line(px(2.7), 194, px(2.7), 142, dm101c.teal, 1.8, '5 4'))
  parts.push(dm101Line(px(2), 142, px(3), 142, dm101c.teal, 2))
  parts.push(dm101Txt(px(2.5), 130, 'the stair below: 2 ≤ 2.7 &lt; 3', 10, dm101c.ink, 'middle', '700'))
  // the verdicts
  parts.push(dm101Txt(px(-2.7), 276, '⌊−2.7⌋ = −3 (DOWN three, away from zero)', 11, dm101c.amber, 'middle', '700'))
  parts.push(dm101Txt(px(-2.7), 294, '⌈−2.7⌉ = −2 (the stair above)', 11, dm101c.tealInk, 'middle', '700'))
  parts.push(dm101Txt(px(2.7), 276, '⌊2.7⌋ = 2', 11, dm101c.amber, 'middle', '700'))
  parts.push(dm101Txt(px(2.7), 294, '⌈2.7⌉ = 3', 11, dm101c.tealInk, 'middle', '700'))
  // footnotes
  parts.push(dm101Txt(380, 322, 'the sandwich holds on both sides: ⌊x⌋ ≤ x ≤ ⌈x⌉ — here −3 ≤ −2.7 ≤ −2 and 2 ≤ 2.7 ≤ 3; DOWN is away from zero once x &lt; 0', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 338, 'the quartet completes: ⌊2.7⌋ = 2, ⌈2.7⌉ = 3 on the positive side — the same clauses, no trap', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 352, 'The floor and ceiling quartet resolved on the negative side: the clause test at −2.7 passes m = −3, refuses m = −2, and the positive contrast at 2.7', 'A number line from −4 to 3 with an orange witness dot at −2.7 and another at 2.7. A clause panel above states that m = −3 passes −3 ≤ −2.7 &lt; −2 and m = −2 fails because −2 ≤ −2.7 is false. Amber interval bars mark the stair below each witness, a red dashed mark at −2 stamps NOT the floor, and verdict labels give ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2, ⌊2.7⌋ = 2 and ⌈2.7⌉ = 3. Footnotes state the sandwich ⌊x⌋ ≤ x ≤ ⌈x⌉ and that down means away from zero on the negative side.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the 2ⁿ doubling verified: the 8 strings of     */
/* 3 bits spawning 2 children each into the 16 of 4 bits, with the     */
/* ladder 8 → 1024 drawn as a ×2 chain                                 */
/* ------------------------------------------------------------------ */
const dm101S3 = (): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'S3 — THE DOUBLING CENSUS VERIFIED: 8 STRINGS SPAWN 16', 13, dm101c.ink, 'middle', '700'))
  // left panel: the 8 parents
  parts.push(dm101Rect(56, 40, 300, 240, dm101c.panel, 0.5, dm101c.sep, 1.4))
  parts.push(dm101Txt(206, 60, 'the 8 strings of 3 bits (2³)', 11, dm101c.tealInk, 'middle', '700'))
  const strs = ['000', '001', '010', '011', '100', '101', '110', '111']
  for (let i = 0; i < 8; i++) {
    parts.push(dm101Rect(160, 68 + i * 26, 46, 22, dm101c.teal, 0.18, dm101c.teal, 1))
    parts.push(dm101Txt(183, 84 + i * 26, strs[i], 10.5, dm101c.tealInk, 'middle', '700'))
  }
  // right panel: the 16 children
  parts.push(dm101Rect(416, 40, 288, 240, dm101c.panel2, 0.5, dm101c.sep, 1.4))
  parts.push(dm101Txt(560, 60, 'the 16 strings of 4 bits (2⁴)', 11, dm101c.tealInk, 'middle', '700'))
  parts.push(dm101Rect(470, 70, 56, 22, dm101c.amber, 0.25, dm101c.amber, 1))
  parts.push(dm101Txt(498, 86, '0000', 10.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Rect(470, 122, 56, 22, dm101c.amber, 0.25, dm101c.amber, 1))
  parts.push(dm101Txt(498, 138, '0001', 10.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Arrow(208, 79, 466, 81, dm101c.orange, 1.8))
  parts.push(dm101Txt(340, 66, 'append 0', 9.5, dm101c.orange, 'middle', '700'))
  parts.push(dm101Arrow(208, 79, 466, 133, dm101c.teal, 1.8))
  parts.push(dm101Txt(340, 148, 'append 1', 9.5, dm101c.tealInk, 'middle', '700'))
  parts.push(dm101Txt(560, 196, 'the other 14 children: two per', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(560, 214, 'remaining parent — 7 × 2 + 2 = 16', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(560, 240, 'every parent is the child minus its', 10, dm101c.tealInk, 'middle'))
  parts.push(dm101Txt(560, 256, 'last bit — no double counting', 10, dm101c.tealInk, 'middle'))
  // the ladder strip: 8 → 1024, seven doublings
  parts.push(dm101Txt(380, 312, 'from 2³ = 8 to 2¹⁰ = 1024 — seven doublings, every value double its left neighbour', 10.5, dm101c.ink, 'middle', '700'))
  for (let k = 0; k <= 7; k++) {
    const v = 8 * Math.pow(2, k)
    const x = 78 + k * 86.5
    parts.push(dm101Rect(x - 26, 330, 52, 24, dm101c.teal, 0.2, dm101c.tealInk, 1.2))
    parts.push(dm101Txt(x, 347, `${v}`, 11, dm101c.ink, 'middle', '700'))
    if (k < 7) parts.push(dm101Txt(x + 43.25, 324, '×2', 9.5, dm101c.red, 'middle', '700'))
  }
  // footnote
  parts.push(dm101Txt(380, 378, 'each added bit doubles the census: 8, 16, 32, 64, 128, 256, 512, 1024 — the byte 2⁸ = 256, ten bits 2¹⁰ = 1024, all engine-pinned', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 392, 'The doubling census verified: the eight three-bit strings spawn two children each into the sixteen four-bit strings, with the ladder from 8 to 1024 drawn below', 'Two panels. The left lists the eight three-bit strings 000 through 111 as chips; orange and teal arrows from the first parent lead to chips 0000 and 0001 in the right panel, with a note that the other fourteen children follow two per parent, giving 7 × 2 + 2 = 16. Below, a ladder strip shows chips 8, 16, 32, 64, 128, 256, 512 and 1024 joined by red times-two marks. A footnote states that each added bit doubles the census, with the byte at 256 and ten bits at 1024.', parts)
}

/* -- APPEND FIGURE BUILDERS ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 1.1 — the book opener, chapter umbrella */
/* ------------------------------------------------------------------ */
export const lessonDm101: Lesson = {
  id: 'dm-continuous-versus-discrete',
  number: '1.1',
  title: 'Continuous versus Discrete',
  concepts: [
    'the discrete viewpoint',
    'counting versus measuring',
    'density of the rationals',
    'floor and ceiling functions',
    'bits and the powers-of-two census',
    'the discrete structures map',
  ],
  objectives: [
    'Distinguish measuring from counting as mathematical acts: witness the temperature 24.7 °C against the class census of 31, meet the word BETWEEN as the referee, and state precisely why no 30.5 students can exist',
    'Survey the nested worlds ℕ ⊂ ℤ ⊂ ℚ: verify the density witness 7/12 = 0.5833333 strictly between 1/2 and 2/3, prove the integer gap empty between 3 and 4, and list ℤ countably as 0, 1, −1, 2, −2, ⋯',
    'Operate the bridge functions floor and ceiling from their formal definitions, run the pinned quartet ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2, and refuse the classic trap of rounding toward zero',
    'Compute the information census: n bits carry 2ⁿ patterns through the doubling ladder 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, a byte carries 256 = 2⁸, and a screen carries 2,073,600 pixels',
    'Tell the book’s whole map in one breath — structures, algorithms, proofs — price the handshake teaser C(10,2) = 45 and the Gauss sum 1 + 2 + ⋯ + 100 = 5050, and place sampling at 44,100 against π = 3.1415927',
    'Classify quantities as continuous or discrete, cross-reference the continuous shelf Foundation Mathematics through Calculus by book name, and read the exam register this book trains: GATE CS plus the university course',
  ],
  prerequisites: ['fm-numbers-digits-place-value', 'ans-architecture-of-counting-successors-order'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the book opens here                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Every mathematics book you have met so far has measured. Foundation Mathematics set the digits in their places and read them off; Arithmetic and Number Systems built the counting numbers up from the successor walk; Advanced Algebra summed its series, and Coordinate Geometry pinned its points to a plane — and above them all, the shelf from Foundation Mathematics through Calculus owns the continuum: the number line with no gaps, the smooth curve, the limit that squeezes ever closer. This book walks the other way. Discrete mathematics is the mathematics of what can be listed — finite sets, integers, strings of bits, graphs of vertices joined by edges — structures whose elements can be counted one after another, with a place to stop. The word DISCRETE names exactly that: separated, distinct, stepped. The continuous world asks HOW MUCH; the discrete world asks HOW MANY. That single swap of question changes every method, every proof, and every examination question from the first page of this book to the last, and it deserves a first lesson of its own.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the contrast itself: 24.7 °C on one side, a class census of 31 on the other — two number questions that differ only under the word BETWEEN. Second, the number-line census: ℕ ⊂ ℤ ⊂ ℚ, the density witness 7/12 = 0.5833333 between 1/2 and 2/3, the empty integer gap, and the countable listing of the integers. Third, the bridges: floor and ceiling — the quartet ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2 — and sampling at 44,100 samples a second. Fourth, the information census: n bits carry 2ⁿ patterns, a byte 256, ten bits 1024, a screen 2,073,600 pixels. Fifth, the map: the book’s four continents, with the handshake teaser C(10,2) = 45 and the Gauss sum 5050. Sixth, the exam shape and the chapter arc. Every number in this lesson was computed and checked by the chapter’s pin engine before a word of this prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. measuring versus counting                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Measuring versus Counting' },
    {
      kind: 'para',
      text: 'Stand in a classroom at ten in the morning and ask two questions. The thermometer on the wall reads 24.7 °C: how warm is it? The register on the desk counts 31 students: how many are present? Both questions are answered by numbers, both answers are exact, and both use arithmetic you have carried since Foundation Mathematics — and yet the two answers live in different mathematical worlds, and the test that separates them is a single word. Ask BETWEEN. Between 24.7 °C and any other reading the thermometer could possibly have given — 25.1 °C, say — there is always a further reading: 24.9 °C lies between the two, 24.8 °C lies between 24.7 °C and 24.9 °C, and the supply never runs out, because the quantity itself has no steps. But between a class of 31 and a class of 32 there is nothing at all. There is no such thing as 30.5 students — not because a school forbids it, but because students come in units: the register steps from 30 to 31 with the whole gap empty.',
    },
    {
      kind: 'para',
      text: 'Both are number questions; only one survives BETWEEN. That is the entire distinction, and it deserves its formal statement now, because everything in this book — every set, every string, every graph, every algorithm — lives on the side of it that counting lives on. The statement comes in two clauses, one per world, and the word said to be does the defining in each: this book defines its terms the way a statute does, and the statute is worth reading slowly twice.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Continuous and discrete quantities',
      text: 'A quantity is said to be continuous if between any two of its possible values a further possible value always exists; a quantity is said to be discrete if its possible values are separated — listable, one after another, with gaps between consecutive values. Thus temperature is continuous (between 24.7 °C and 24.71 °C lies 24.705 °C, and so on without end), while a class census is discrete (its values step 30, 31, 32, and between 30 and 31 there is no register entry at all). The referee between the two worlds is the word BETWEEN: on a continuous quantity it always succeeds; on a discrete quantity it fails between consecutive values.',
    },
    {
      kind: 'figure',
      caption: 'The two worlds side by side, both computed and drawn from the pinned witnesses. Left, the continuous world: a smooth temperature curve through a morning (drawn by code from its sample points), carrying the pinned reading 24.7 °C at 10 a.m., our own second reading 25.1 °C, and the hollow between-witness 24.9 °C — between any two readings a third exists, and the supply never runs out. Right, the discrete world: the class census of 31 drawn as a bar of dots, one dot per student, stepping 1, 2, 3, …, 31 — with the red 30.5 line cutting between the thirtieth and thirty-first dots and naming nothing. The word BETWEEN succeeds on the left and fails on the right; that failure is where this book lives.',
      svg: dm101F1(
        'The two worlds: a smooth thermometer curve with the reading 24.7 °C on the left, and a bar census of 31 dots with the 30.5 line naming nothing on the right',
        'Two panels. The left panel shows a smooth teal temperature curve rising through a morning from about 18.4 to 27.2 degrees, with orange dots at the pinned reading 24.7 degrees at 10 a.m. and a second reading 25.1 degrees, and a hollow amber ring marking 24.9 degrees between them; notes say that between any two readings a third exists. The right panel shows a vertical bar of 31 teal dots, one per student, the topmost dot orange and labelled 31; a dashed red line labelled 30.5 students cuts between the thirtieth and thirty-first dots, with red stamps saying no 30.5 students — the census steps from 30 to 31 with nothing between. Footnotes state that both are number questions and the referee is the word BETWEEN.',
      ),
    },
    {
      kind: 'para',
      text: 'One honest wrinkle, met now so it never troubles you again. The thermometer reports 24.7 °C — one decimal — and no instrument reports infinitely many decimals: every MEASUREMENT is a finite report about a continuous quantity, rounded to what the instrument resolves. That finiteness is ours, not the quantity’s — the temperatures between 24.7 °C and 24.8 °C do not run out; our patience does. A census is different in kind: a class of 31 is not a rounded report of a crowd of 31.4 — the count is COMPLETE, and that completeness is the first payoff of the discrete viewpoint, the quiet reason a computer can own it exactly. The whole art of digital machinery is the conversion of the first kind of quantity into the second: sampling and rounding, the bridges this lesson builds in its third section.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The 30.5 trap — decimals on a count name nothing',
      text: 'The classic misread, priced once: meeting a decimal on a count and believing in it. Two sections of 31 and 30 students have an average of 30.5 — the average is honest arithmetic, but it names no student and no possible class: 30.5 students cannot exist, because the register has no entry between 30 and 31. The same holds for the familiar 2.4 children per family: a real census number about counts, attached to no real family. Averages of counts are numbers ABOUT counts, never counts themselves. When an examination option offers you 30.5 — or 31.7 — as a class size, it has smuggled a continuous habit into a discrete world: run the BETWEEN test on it and the option dies twice, once for naming nothing between 30 and 31, and once for forgetting that the register is the whole universe of values.',
    },
    {
      kind: 'para',
      text: 'Now census the number line itself, because the two classroom worlds live inside a larger one. The counting numbers 0, 1, 2, 3, … — this book follows the discrete convention that counts 0 in — are already discrete: between 3 and 4 nothing counting lives, the staircase Arithmetic and Number Systems built from the successor walk. The integers ℤ add the negatives and stay stepped. The rationals ℚ — every fraction — look continuous at first glance, and in one precise sense they nearly are: between any two of them, always, a third. That near-continuity is called DENSITY, and it is where the census turns genuinely surprising: the rationals manage to be dense and COUNTABLE at the same time — the paradox this chapter will ask you to hold, set up honestly in the next section.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the number-line census                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Number-Line Census' },
    {
      kind: 'para',
      text: 'Set the worlds inside one another. The counting numbers ℕ = {0, 1, 2, 3, …} sit innermost: the successor staircase, one value per step, nothing between consecutive values. The integers ℤ = {…, −2, −1, 0, 1, 2, …} wrap around ℕ and add the negatives: still stepped, still gapped. The rationals ℚ wrap around ℤ — every fraction p/q of integers (q never zero) belongs, so 1/2, −3/2, 7/12 and 2/3 all live in this ring. The reals ℝ wrap around everything and complete the line; inside ℝ but outside ℚ live the irrational numbers, π = 3.1415927 to seven decimals among them. Figure F2 draws the nesting. Two census questions organize the picture: WHAT LIES BETWEEN the values of a system, and CAN THE SYSTEM BE LISTED — arranged in a sequence indexed by counting numbers, no element missed? The answers are not what a first glance expects: the integers fail the first test and pass the second; the rationals PASS the first and — though the full demonstration belongs to Set Theory — pass the second too. Density and countability are independent gifts, and the rationals hold both at once.',
    },
    {
      kind: 'figure',
      caption: 'The number-line census: the nested worlds ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, drawn as a census diagram with a witness in every ring. Inside ℕ the witnesses 0, 1, 2, 3 (orange); in the ℤ ring but outside ℕ the negatives −1, −2, −3 (teal); in the ℚ ring but outside ℤ the fractions 1/2, 7/12, 2/3, −3/2 (amber) — the density witness 7/12 flagged by name; and outside ℚ but inside ℝ, in red, π = 3.1415927: the rationals are dense yet still do not own the line. The footnotes carry the census facts this lesson pins: ℤ listable by the alternating walk 0, 1, −1, 2, −2, ⋯; ℚ dense by the average; the book’s universe the inner worlds, where everything is finite or countable.',
      svg: dm101F2(
        'The nested number worlds ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ with witness values in every ring and π outside the rationals',
        'Four nested rectangles. The outermost, labelled ℝ the real continuum, holds a red note π = 3.1415927 not rational. The amber-tinted ring labelled ℚ the rationals holds amber fraction dots 1/2, 7/12, 2/3 and −3/2. Inside it a sepia ring labelled ℤ the integers holds teal dots −1, −2, −3. Innermost, a pale teal rectangle labelled ℕ the counting numbers holds orange dots 0, 1, 2 and 3. Notes below record that ℤ is listable as 0, 1, −1, 2, −2 and so on, that between 1/2 and 2/3 lies the pinned witness 7/12 = 0.5833333, and that this book works where everything is finite or countable.',
      ),
    },
    {
      kind: 'para',
      text: 'Take density first, because it is the test the rationals seem born to fail — they look sparse, mere specks scattered between the integers. The claim says otherwise: between any two distinct rationals, however close, a third rational exists. The engine pins the claim on the pair 1/2 and 2/3: between them lies 7/12. The witness is not magic — it is the average, and the average of two rationals is rational because the rationals are closed under addition and under division by 2. The derivation runs the general argument once and then the pinned pair; watch how little machinery it needs.',
    },
    {
      kind: 'derivation',
      title: 'The density witness, proved by the average',
      statement: 'Claim: between any two distinct rationals r and s with r < s there lies a further rational — witnessed at the pinned pair 1/2 and 2/3 by 7/12 = 0.5833333.',
      steps: [
        {
          label: 'Take two distinct rationals',
          formula: 'r < s, \\qquad r, s \\in \\mathbb{Q}',
          explanation: 'Name the two rationals r and s with r strictly below s. The engine’s pinned case is r = 1/2 and s = 2/3; the argument never uses those values, which is what makes it a proof rather than a check.',
        },
        {
          label: 'Form the average',
          formula: 'm = \\frac{r + s}{2}',
          explanation: 'The rationals are closed under addition (a sum of two fractions is a fraction) and under division by any nonzero integer, 2 included — so m is rational. No search, no cleverness: the average is always available.',
        },
        {
          label: 'The average lies strictly between',
          formula: 'r < \\frac{r + s}{2} < s',
          explanation: 'Because r < s, adding r to both sides gives r + r < r + s and adding s gives r + s < s + s; dividing through by 2 preserves the strict inequalities. The midpoint of two distinct points is strictly inside — geometry’s old truth, now arithmetic.',
        },
        {
          label: 'Run the pinned pair',
          formula: '\\frac{1/2 + 2/3}{2} = \\frac{3/6 + 4/6}{2} = \\frac{7/6}{2} = \\frac{7}{12}',
          explanation: 'Common denominator 6: the sum is 3/6 + 4/6 = 7/6, and halving gives 7/12 — the pinned witness, born from the two endpoints by pure fraction arithmetic.',
        },
        {
          label: 'Check the witness strict',
          formula: '\\frac{6}{12} < \\frac{7}{12} < \\frac{8}{12} \\quad (\\tfrac{1}{2} = \\tfrac{6}{12}, \\; \\tfrac{2}{3} = \\tfrac{8}{12})',
          explanation: 'Over the common denominator 12 the check is integer comparison: 6 < 7 < 8, so 1/2 < 7/12 < 2/3 strictly. As a decimal, 7/12 = 0.5833333 to seven places — the engine computed every digit before this prose existed.',
        },
      ],
      result: 'Between any two distinct rationals a third rational always exists: ℚ is dense. The pinned witness stands forever: between 1/2 and 2/3 lies 7/12 = 0.5833333 — and the same average machine, run on 1/2 and 7/12, produces 13/24 = 0.5416667, then 27/48, and so on: the supply never runs out.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Dense (a set on the line)',
      text: 'A set S of numbers is said to be dense if between any two distinct elements of S there is a further element of S. Thus ℚ is dense — the average supplies the between-element at every scale — while ℤ is not, since nothing integer lies strictly between 3 and 4. Density is a BETWEEN-NESS property: it says the set owns no adjacent pair with empty space between them. It is not a statement about size, and it is not the opposite of countable — the rationals manage to be dense and countable at once, the lesson’s central paradox.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The rationals are dense; the integers are not',
      text: 'Two verdicts, both engine-pinned. THE RATIONALS: for any two distinct rationals r < s, the average (r + s)/2 is rational and satisfies r < (r + s)/2 < s — witnessed at 1/2 and 2/3 by 7/12 = 0.5833333, strictness check 6/12 < 7/12 < 8/12. THE INTEGERS: nothing integer lies strictly between 3 and 4 — if an integer m satisfied 3 < m < 4, then m − 3 would be a positive integer smaller than 1, and no such number exists. Same line, different worlds; the referee between them is the word BETWEEN.',
    },
    {
      kind: 'figure',
      caption: 'The density picture, computed and drawn to scale. Above: the rationals pass the BETWEEN test — 1/2 = 0.5 and 2/3 = 0.6666667 marked in orange on a line scaled 1550 pixels per unit, with the pinned witness 7/12 = 0.5833333 set in a white-ringed amber dot between them, the average bracket (1/2 + 2/3) ÷ 2 = 7/12 beneath, and the integer check 6/12 < 7/12 < 8/12 that proves strictness without a single decimal. Below: the integers fail the test — 2, 3, 4, 5 marked in teal with the interval from 3 to 4 drawn as an EMPTY white box with a dashed red border: no integer lives there. Density above, the gap below; the same line, one referee.',
      svg: dm101F3(
        'The density picture: between the rationals 1/2 and 2/3 the witness 7/12 = 0.5833333 is marked on a number line, and below, the gap between the integers 3 and 4 is shown empty',
        'Two number lines stacked and separated by a gold rule. The upper line, scaled 1550 pixels per unit, carries a tinted band from 1/2 to 2/3 with orange dots at both ends and a larger amber dot ringed in white at 7/12 = 0.5833333 between them; a bracket below the line carries the average computation (1/2 + 2/3) ÷ 2 = 7/12 and the strictness check 6/12 &lt; 7/12 &lt; 8/12. The lower line carries teal dots at the integers 2, 3, 4 and 5, with the interval from 3 to 4 drawn as an empty white rectangle with a dashed red border stamped EMPTY. Footnotes state that the rationals pass the between test at every scale while the integers fail it between consecutive values.',
      ),
    },
    {
      kind: 'para',
      text: 'The lower half of the figure is the integers’ answer, and precision matters: nothing integer lies STRICTLY between 3 and 4 — with strictly doing real work, since 3 and 4 themselves lie at the ends. The gap is no accident: between any two CONSECUTIVE integers the space is empty, because the integers come in steps of one. Between non-consecutive integers there is plenty — between 3 and 7 live 4, 5 and 6 — which is why the census question is always asked of neighbours. For ℚ the answer is never nothing; for ℤ it is never anything. And before instinct crowns the rationals: the machine in front of you lives in the gapped world. Density is not a virtue; it is a property — for storing, indexing and transmitting, gaps are not the defect but the point.',
    },
    {
      kind: 'para',
      text: 'Now the second census question: can a system be LISTED? The counting numbers list themselves — the ticket roll is the set. The integers are the first genuine case, and the listing is the alternating walk: 0, 1, −1, 2, −2, 3, −3, … — start at zero and spiral outward, one new positive, then its negative. The engine’s first eleven tickets read 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5 — every integer from −5 to 5 visited exactly once, no ticket skipped, none double-counted. The walk runs forever, and that forever is the definition’s whole point: a countable set is one whose elements can be arranged in a sequence with every element somewhere on the roll. Every finite set is countable the trivial way, by listing and stopping; ℤ is countable the surprising way, by listing forever but completely. The full theory — which listings exist, and the famous proof that some cannot — belongs to Set Theory, and this book credits the lender by name whenever it borrows.',
    },
    {
      kind: 'list',
      marker: 'decimal',
      items: [
        'ticket 1 carries 0 — the walk starts at the middle of the line',
        'ticket 2 carries 1 and ticket 3 carries −1 — the first pair spirals out',
        'ticket 4 carries 2 and ticket 5 carries −2 — the second pair',
        'ticket 6 carries 3 and ticket 7 carries −3 — the third pair',
        'ticket 8 carries 4 and ticket 9 carries −4 — the fourth pair',
        'ticket 10 carries 5 and ticket 11 carries −5 — the engine-pinned eleventh term',
        '…and so on forever: every integer, exactly one ticket each, none left waiting',
      ],
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Countable',
      text: 'A set is said to be countable if its elements can be listed — arranged in a sequence indexed by the counting numbers, with no element missing from the roll. Thus ℤ is countable via the alternating walk 0, 1, −1, 2, −2, ⋯ (eleven engine-pinned terms: 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5), and every finite set is countable by listing it and stopping — the class census of 31 being the smallest case in this lesson. A set that cannot be so listed is called uncountable; the reals are the canonical example, a result Set Theory owns and this book only names.',
    },
    {
      kind: 'para',
      text: 'The book’s universe can now be named in one sentence: discrete mathematics studies structures whose elements are finite or countable in number. A finite set of students; the countably many integers; the strings of bits, each of finite length; the vertices and edges of any graph you will ever draw. And the paradox deserves one more look before it hardens: density makes ℚ FEEL continuous — a between-element at every scale — yet density does not uncount ℚ, which remains listable (Set Theory demonstrates it with a full listing of its own); the outermost ring of Figure F2, the reals, is what a genuinely uncountable world looks like. This book works in the inner rings, and when a continuous quantity must come inside, it crosses by a bridge — the next section’s entire business.',
    },
    {
      kind: 'table',
      caption: 'The number-system census — four worlds, two tests, every verdict engine-pinned. Read the columns as the two census questions of this section: between-ness (what lies between neighbours?) and listability (can the whole system be arranged on a ticket roll?). The rationals are the lesson’s pivot row: they pass both, each in opposite directions — dense like the reals feel, countable like the integers are. The reals fail the second test; that failure is Set Theory’s most famous theorem, named forward and not reproduced here.',
      head: ['system', 'read as', 'between neighbours', 'listable?', 'the pinned witness'],
      rows: [
        ['ℕ', '{0, 1, 2, 3, …}', 'nothing — the successor staircase', 'yes — it is the ticket roll itself', 'between 3 and 4: empty'],
        ['ℤ', '{…, −2, −1, 0, 1, 2, …}', 'nothing — steps of 1', 'yes — 0, 1, −1, 2, −2, ⋯', 'between 3 and 4: still empty'],
        ['ℚ', '{p/q : p, q integers, q ≠ 0}', 'always another — dense', 'yes — Set Theory carries the listing', 'between 1/2 and 2/3: 7/12 = 0.5833333'],
        ['ℝ', 'the whole line', 'always another — dense', 'no — uncountable', 'π = 3.1415927 lives in no smaller ring'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 3. the bridges: floor, ceiling and sampling                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Bridges: Floor, Ceiling and Sampling' },
    {
      kind: 'para',
      text: 'The two worlds trade. A temperature arrives continuous and a thermostat must choose among finitely many steps; a sound wave arrives continuous and an audio file must store a finite census of it; a real number arrives trailing infinitely many decimals and a register must hold finitely many bits. Every such trade needs a bridge — a function accepting a continuous input and returning a discrete output — and the two every discrete course builds first are the FLOOR and the CEILING: functions in the sense Advanced Algebra taught, machines with one input and one output, whose outputs are integers no matter what enters. Both deserve statute-grade definitions, because both carry examination traps in their fine print.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The floor function',
      text: 'The floor of a real number x, written ⌊x⌋, is said to be the integer m if m ≤ x < m + 1 — that is, if x lies on the half-open interval of the number line that begins at m and stops before m + 1. Thus ⌊x⌋ is the greatest integer less than or equal to x: the stair BELOW x on the staircase of Figure F4. The floor never rounds toward zero and never rounds to nearest; it goes DOWN the line, one clause, no exceptions — on the negative side, down means away from zero.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The ceiling function',
      text: 'The ceiling of a real number x, written ⌈x⌉, is said to be the integer n if n − 1 < x ≤ n — that is, if x lies on the half-open interval that stops at n. Thus ⌈x⌉ is the least integer greater than or equal to x: the stair ABOVE x. Where the floor goes down, the ceiling goes up; the two sandwich x between them, ⌊x⌋ ≤ x ≤ ⌈x⌉, with equality on either side exactly when x is itself an integer — an integer is its own floor and its own ceiling.',
    },
    {
      kind: 'equation',
      latex: '\\lfloor x \\rfloor = m \\;\\Longleftrightarrow\\; m \\le x < m + 1, \\qquad \\lceil x \\rceil = n \\;\\Longleftrightarrow\\; n - 1 < x \\le n \\tag{1.2}',
      note: 'The two bridge clauses. Read each as a test the candidate integer must pass on BOTH inequalities: at x = 2.7 the candidate m = 2 passes 2 ≤ 2.7 < 3, so ⌊2.7⌋ = 2; at x = −2.7 the candidate m = −3 passes −3 ≤ −2.7 < −2, so ⌊−2.7⌋ = −3. The half-open interval is the fine print that carries the trap.',
    },
    {
      kind: 'figure',
      caption: 'The staircase, computed and drawn to scale at 64 pixels per unit horizontally and 34 per floor value: the floor staircase over the integers −4 to 4, each tread drawn solid with an ink dot at its closed left end and an open circle at its excluded right end, the dashed teal risers marking the jumps, and the faint diagonal y = x as the reference the floor never rises above. The two witness columns run in amber: at 2.7 the guide drops to the tread at height 2 (⌊2.7⌋ = 2, orange) and continues to the stair above at 3 (⌈2.7⌉ = 3, amber); at −2.7 the guide drops DOWN three floors to the tread at height −3 (⌊−2.7⌋ = −3, orange) and climbs one to −2 (⌈−2.7⌉ = −2, teal) — with the red annotation never toward zero stamping the trap the quartet table prices.',
      svg: dm101F4(
        'The floor staircase with the quartet ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3 and ⌈−2.7⌉ = −2 marked by witness columns on one number line',
        'A teal staircase over a green number line from −4 to 4, each step solid with a filled dot at its left end and an open circle at its right end, with a faint dashed diagonal line y equals x running behind. A dashed amber guide at x = 2.7 rises to the ceiling level 3 and meets the step at height 2, with labels floor of 2.7 equals 2 and ceiling of 2.7 equals 3. A dashed amber guide at x = −2.7 drops to the step at height −3 labelled floor of −2.7 equals −3, with a red note never toward zero, and a teal arrow up to −2 labelled ceiling of −2.7 equals −2. Footnotes state that on the negative side down means away from zero, and that the floor never rises above the diagonal.',
      ),
    },
    {
      kind: 'para',
      text: 'Run the quartet — the engine pinned all four values before this lesson existed, and Figure F4 shows why each is forced. At x = 2.7: the integers m with m ≤ 2.7 run 2, 1, 0, … and the greatest is 2, so ⌊2.7⌋ = 2; the integers n with n ≥ 2.7 run 3, 4, 5, … and the least is 3, so ⌈2.7⌉ = 3. At x = −2.7 the definitions, not intuitions, decide: the integers m with m ≤ −2.7 run −3, −4, −5, … and the greatest is −3, so ⌊−2.7⌋ = −3; the integers n with n ≥ −2.7 run −2, −1, 0, … and the least is −2, so ⌈−2.7⌉ = −2. The quartet reads ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2 — and the negative half is the trap: DOWN on the number line means AWAY from zero once the signs turn. The floor follows the line, never the sign.',
    },
    {
      kind: 'table',
      caption: 'The quartet census — the pinned values with the clause that forces each. The last two rows are the boundary cases the definition’s half-open intervals build: an integer is its own floor and its own ceiling, which is why the staircase’s closed dot sits exactly at every integer. The negative row is the examination row; read its clause aloud once and the trap never lands again.',
      head: ['x', '⌊x⌋ — the stair below', '⌈x⌉ — the stair above', 'the clause that forces it'],
      rows: [
        ['2.7', '2', '3', '2 ≤ 2.7 < 3 holds; 3 − 1 < 2.7 ≤ 3 holds'],
        ['−2.7', '−3', '−2', '−3 ≤ −2.7 < −2 holds — DOWN, away from zero'],
        ['3 (an integer)', '3', '3', '3 ≤ 3 < 4 holds; 2 < 3 ≤ 3 holds — equality both sides'],
        ['−3 (an integer)', '−3', '−3', '−3 ≤ −3 < −2 holds — its own floor and ceiling'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The trap: floor never rounds toward zero',
      text: '⌊−2.7⌋ = −3, NOT −2. The classic error rounds toward zero — the habit schoolroom approximation teaches — and the floor forbids it by clause: the candidate m = −2 must satisfy −2 ≤ −2.7, which is FALSE, because −2 sits to the RIGHT of −2.7 on the number line (between −3 and −2 lies −2.7, and betweenness is the referee again). Test every candidate against the clause m ≤ x < m + 1: for m = −3, −3 ≤ −2.7 < −2 holds and the floor is forced; for m = −2 the first inequality fails and the candidacy dies. Minus signs do not make the floor go up. Between-ness decides — the referee of section one returning in formal dress.',
    },
    {
      kind: 'para',
      text: 'The second bridge is SAMPLING, and it converts the smoothest quantity of all — sound — into a census. A microphone’s voltage varies continuously; a digital recorder stores a LIST of numbers, one per tick of a clock. The compact disc era settled the tick rate at 44.1 kHz — forty-four thousand one hundred ticks every second — so one second of audio becomes 44,100 samples: a finite, countable, listable census of a continuous wave. Two seconds double the census; a full minute runs it to 44,100 × 60 = 2,646,000 — a large finite number, and FINITE is the point: the sample list is a set you can store, index, copy and transmit, which the wave itself never was. Sampling is lossy — the study of exactly what it drops belongs to the signal courses, with the probability of samples to the Probability book — but it is exact about being finite, and finite is what the machine needs. Equation (1.3) states the census: the number of samples is the rate times the duration.',
    },
    {
      kind: 'equation',
      latex: '\\text{samples} = \\text{rate} \\times \\text{duration}, \\qquad 44\\,100 \\times 1 = 44\\,100 \\text{ samples per second} \\tag{1.3}',
      note: 'The sampling census at the compact disc rate: 44.1 kHz means 44,100 ticks each second, each tick yielding one stored number — one second of audio, 44,100 samples; a minute, 2,646,000. The waveform was continuous; the recording is a finite list — the bridge crossed in one multiplication.',
    },
    {
      kind: 'para',
      text: 'The third bridge is the oldest of all: rounding a report. π = 3.1415927 to seven decimal places — a rational number standing in for an irrational one, accurate to the last digit shown and silent about the rest. The fraction 22/7 = 3.1428571 pays the same kind of visit from the other direction: a rational (a dense-world resident, as it happens) approximating π from above, correct to two decimals and no further. Every decimal report is a discrete act — finitely many digits, each one of ten symbols, about a quantity whose digits never stop — and the honest grammar matters: when this book writes π = 3.1415927 it means exactly “π to seven decimal places”, never “π is the rational 3.1415927”. That discipline is worth building now, for two reasons: the examination register pays for it, and the information census of the next section will price what such a report costs in bits — why seven decimals of π are cheap and the whole of π is not for sale at any price a register can pay.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the information census                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Information Census' },
    {
      kind: 'para',
      text: 'The census so far asked what can be listed. This section asks what a list can CARRY — and the answer is the most consequential number in the computer age. Enter the BIT: a single unit of information with exactly two values, written 0 and 1. One bit is the atom of this book’s world — indivisible, and everything else built from copies of it — and the first question to ask an atom is how many arrangements it permits. The question generalizes at once: n bits together, a row of n two-valued units — how many distinct patterns can they hold? The answer, 2ⁿ, is called the information census, and this section derives it, tables it, draws it, and then spends it on bytes, digits and screens.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Bit and byte',
      text: 'A bit is said to be a single two-valued unit of information — one symbol, drawn from the alphabet {0, 1}. A byte is said to be a group of eight bits. Thus a bit is to information what the unit 1 is to counting: the indivisible standard parcel, over which every larger quantity is counted out. The two symbols are the whole alphabet, and every string written over it — 0, 1, 00, 01, 10, 11, and so on — is a pattern a machine can store. The census question of this section — how many patterns do n bits carry? — is answered by Equation (1.4): exactly 2ⁿ.',
    },
    {
      kind: 'para',
      text: 'Why 2ⁿ? Because each bit that joins the row DOUBLES the census, and the tree of Figure F6 is the doubling made visible. Build strings one bit at a time, left to right. Before any bit is chosen there is a single pattern — the empty string, the census of one. Choose the first bit: two ways, 0 in teal or 1 in orange — the census doubles to 2. Choose the second bit: each of the two strings extends in exactly two ways, so four strings of length 2; choose the third: eight strings of length 3 — the leaves of the tree are the eight three-bit strings 000 through 111, and 8 = 2³. The census is forced by structure, never by luck: every string has exactly two children, so each level holds twice the level before, and n levels hold 2ⁿ leaves. The derivation turns the picture into a theorem; the tree IS the proof, drawn.',
    },
    {
      kind: 'figure',
      caption: 'The bit-string census as a branching tree, computed and drawn from the doubling itself. From the start (the empty string, ink dot) each level appends one bit — 0 along a teal edge, 1 along an orange edge, every edge labelled at its midpoint — so the census doubles at every level: 2 strings of one bit, 4 of two, and 8 = 2³ leaves of three, the strings 000 through 111 set out in orange. The string 101 is highlighted in amber with its footnote: bits 1 and 3 switched on, a subset in disguise — a bijection lesson 1.6 will cash when the eight subsets of a three-element set pair off with these very eight strings. The column headers carry the census; the footnotes carry the theorem.',
      svg: dm101F6(
        'The bit-string census: a binary tree whose three levels build the eight three-bit strings 000 through 111, doubling the census at each level',
        'A left-to-right binary tree. An ink root dot labelled start extends through teal edges marked 0 and orange edges marked 1 to two nodes at one bit, four at two bits, and eight orange leaf dots labelled 000, 001, 010, 011, 100, 101, 110 and 111, with 101 highlighted in amber. Column headers read one bit two strings, two bits four strings, three bits eight strings. Footnotes state that each level doubles the census, that the byte 256 and ten bits 1024 continue the same doubling, and that the tree is the proof made visible.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The doubling census, proved by the two children',
      statement: 'Claim: n bits carry exactly 2ⁿ patterns — witnessed by the ladder 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 for n = 0..10, with the byte at 2⁸ = 256 and ten bits at 2¹⁰ = 1024.',
      steps: [
        {
          label: 'Count the empty string',
          formula: 'n = 0: \quad \text{exactly one pattern} \; (= 2^{0} = 1)',
          explanation: 'With no bits chosen there is nothing to vary: the single pattern is the empty string. The census starts at one — the bar of height almost nothing at n = 0 in Figure F5.',
        },
        {
          label: 'Every string has two children',
          formula: 's \;\mapsto\; s0, \quad s \;\mapsto\; s1',
          explanation: 'Append one bit to an existing string s: the new bit is 0 or 1, and nothing else — the alphabet has exactly two symbols, so exactly two children exist, and no two parents share a child (the parent is the child minus its last bit, recoverable).',
        },
        {
          label: 'The census doubles',
          formula: '\text{count}(n + 1) = 2 \times \text{count}(n)',
          explanation: 'Every pattern of length n spawns exactly two of length n + 1, and every pattern of length n + 1 arises from exactly one parent — so the next census is exactly twice the last. Doubling is not a habit the numbers happen to have; it is structural.',
        },
        {
          label: 'Run the ladder',
          formula: '2^{0}, 2^{1}, 2^{2}, \ldots, 2^{10} = 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024',
          explanation: 'Starting at one and doubling ten times gives the engine-pinned census: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — every value verified before this lesson existed, every value double its left neighbour.',
        },
        {
          label: 'The two milestones',
          formula: '2^{8} = 256 \;\text{(the byte)}, \qquad 2^{10} = 1024 \;\text{(ten bits)}',
          explanation: 'The byte, eight bits, carries 256 patterns; ten bits carry 1024. These two are the machine’s favourite numbers, and the examination register’s: they are asked as reflexes, and the ladder is how the reflex is built honestly.',
        },
      ],
      result: 'n bits carry exactly 2ⁿ patterns. The census is structural — each added bit doubles the count — and the pinned ladder stands: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 from n = 0 to n = 10, with 2⁸ = 256 the byte and 2¹⁰ = 1024 the ten-bit census.',
    },
    {
      kind: 'table',
      caption: 'The powers-of-two census — the engine-pinned ladder n = 0..10, every row verified. Read it as the doubling census of the derivation: each row is double the row above, so the table is as much a chain as a list. The two milestone rows are flagged — the byte at n = 8 and the ten-bit census at n = 10 — and the last column names what each census carries, the empty string at the start being the census’s quiet first citizen.',
      head: ['n — bits', '2ⁿ patterns', 'carries'],
      rows: [
        ['0', '1', 'the empty string — one pattern'],
        ['1', '2', '{0, 1}'],
        ['2', '4', '{00, 01, 10, 11}'],
        ['3', '8', '000 through 111 — the leaves of Figure F6'],
        ['4', '16', 'four bits — a hexadecimal digit’s worth'],
        ['5', '32', 'five bits'],
        ['6', '64', 'six bits'],
        ['7', '128', 'seven bits — the ASCII range’s backbone'],
        ['8', '256', 'THE BYTE — the machine’s standard parcel'],
        ['9', '512', 'nine bits'],
        ['10', '1024', 'TEN BITS — the census every syllabus asks'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The powers-of-two census, drawn TRUE TO SCALE at 290 pixels for the tallest bar: eleven bars for n = 0..10 with heights 1, 2, 4, 8, 16, 32, 64, 128, 256, 512 and 1024 at their exact shares — so the first four bars nearly vanish against the last, which is precisely the honest shape of doubling. The amber bar is the byte (n = 8, 256 = 2⁸), the orange bar is ten bits (n = 10, 1024 = 2¹⁰), the dashed amber curve rides the bar tops, and the red ×2 marks the doublings that never stop. This figure is why the last bar of every exponential chart is the lesson.',
      svg: dm101F5(
        'The powers-of-two census as an eleven-bar doubling chart from 1 to 1024, drawn true to scale, with the byte bar amber and the ten-bit bar orange',
        'Eleven bars on a baseline with value labels 1, 2, 4, 8, 16, 32, 64, 128, 256, 512 and 1024 and n labels 0 through 10. The heights are exact shares of the tallest bar, so the first four bars are almost invisible and the last towers. The eighth bar is amber and labelled the byte 2⁸, the tenth is orange and labelled 10 bits = 1024 patterns, a dashed amber curve runs through the bar tops, and red times-two marks sit between the last bars. Footnotes state the census 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 with each value double its left neighbour.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the contrast that fixes the law: base ten. A DECIMAL DIGIT has ten values, so the same census argument — every symbol-place multiplies the count by the size of the alphabet — reads 10ⁿ for n digits. Three decimal digits carry 10³ = 1000 strings: 000 through 999, the combination lock’s whole world. One law, two bases: a digit alphabet of ten gives 1000 strings in three places; a bit alphabet of two gives eight patterns in three places and 1024 in ten. And the comparison prices the machine’s trade honestly: to carry 1000 patterns you need ten bits, because 2⁹ = 512 falls short while 2¹⁰ = 1024 covers the census with room to spare — the binary alphabet pays for its simplicity in places. Both censuses are finite, both are countable, both are listable — and that shared finiteness, not the base, is what makes both of them information.',
    },
    {
      kind: 'para',
      text: 'The screen you are reading on is the census made glass. A full high-definition frame measures 1920 columns by 1080 rows: 1920 × 1080 = 2,073,600 pixels, every one an addressable cell, every one a countable thing. Figure F7 draws the grid honestly — the drawing shows 16 × 9 = 144 cells, and each drawn cell stands for 120 × 120 = 14,400 real pixels, so the arithmetic of the drawing closes exactly: 144 × 14,400 = 2,073,600. The pedagogical point is the phrase EVERY image: the smoothest photograph, the most graceful curve you will ever display, arrives as exactly this finite census of colored squares — discrete at the bottom, however continuous it looks at the top. The screen does not approximate the discrete viewpoint; it is the discrete viewpoint, manufactured.',
    },
    {
      kind: 'figure',
      caption: 'The pixel grid, drawn with its arithmetic honest. The green frame is a 16:9 screen carrying a faint 16 × 9 drawn grid — 144 drawn cells — with the column ruler 1920 below and the row ruler 1080 at the left. One drawn cell (amber, sepia-filled, column 8 row 4) is connected by dashed amber guides to the magnifier: that single cell zoomed into a 6 × 6 pixel block standing for its true cargo of 120 × 120 = 14,400 pixels. The callout carries the census — 1920 × 1080 = 2,073,600 pixels, the screen is FINITE — and the footnote closes the drawing’s own arithmetic: 144 × 14,400 = 2,073,600, computed before the figure was drawn.',
      svg: dm101F7(
        'The pixel grid: a 16-by-9 drawn screen standing for 1920 by 1080 pixels, with one cell zoomed to show its 14,400 pixels and the census callout 2,073,600',
        'A green-bordered 16:9 rectangle over a faint 16-column by 9-row grid, labelled 1920 columns below and 1080 rows at the left. One amber-bordered cell sits at column 8 row 4 with dashed amber guides running to a magnifier block at the right showing a 6 by 6 grid of colored pixel squares standing for 120 by 120 = 14,400 pixels. A bold callout reads 1920 × 1080 = 2,073,600 pixels, the screen is finite, and footnotes close the arithmetic 144 × 14,400 = 2,073,600 and call the screen the discrete viewpoint made glass.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the machine at the bottom of everything you own is discrete',
      text: 'Why two symbols, and not ten? Because a transistor circuit holds two voltage regions — low and high — far more reliably than any exact voltage: noise forgives a wide gap, and a two-valued alphabet survives interference that would corrupt a ten-valued one. But the deeper reason is this lesson’s whole point. A continuous store — a voltage MEANING 24.7 °C itself — would need infinite precision to be read back perfectly, and every reading would be a measurement: partial information about something finer. A discrete store — 24.7 written out as, say, three digits — can be copied a million times without losing a single symbol: the census is complete, so the copy is exact. THAT is the discrete viewpoint’s reward, exactness, and it is why the machine at the bottom of everything you own is this book’s kind of object, not the Calculus shelf’s.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the structures ahead                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Structures Ahead' },
    {
      kind: 'para',
      text: 'Counting and measuring are the two acts; the structures ahead are what gets counted. This book’s cargo arrives on four continents, and the map is worth learning before the journey because every chapter hands its freight to one of them. SETS AND RELATIONS: the working collections — unions, intersections, functions, sequences, then the deeper theory of relations — with the axiomatics credited to Set Theory and never duplicated. COUNTING AND RECURSION: the algorithms — pseudocode, growth, complexity — and the proof machines of induction, then the advanced census: pigeonhole, inclusion-exclusion, recurrences, with Advanced Algebra’s banked first principles as the shared foundation. GRAPHS AND TREES: vertices and edges, connectivity, traversals, spanning trees — the mathematics of connections. BOOLEAN ALGEBRA AND MACHINES: the two-valued algebra wearing silicon — gates, circuits, and the finite-state machines that end the book at the computer-science doorstep. The table carries the cargoes; Figure F8 draws the spine.',
    },
    {
      kind: 'table',
      caption: 'The continents — the book’s whole map in four rows, the chapter-umbrella census this opener is charged with naming. Read each row as a promise: the structures it meets, and the first question it exists to answer. Chapter 1 is the foyer every row starts from; the numbers in the chapters column are this book’s own, from the planned TOC — not lesson ids, which the master plan never references across books.',
      head: ['continent', 'chapters', 'the structures met', 'the first question it asks'],
      rows: [
        ['sets and relations', '1.3, 1.6, ch. 5', 'sets, functions, sequences, Cartesian products, power sets, relations, partitions, orders', 'what belongs to what — and how many belong?'],
        ['counting and recursion', 'ch. 2–4', 'algorithms, growth of functions, induction, pigeonhole, inclusion-exclusion, recurrences', 'how many — and how fast can the count be run?'],
        ['graphs and trees', 'ch. 6–7', 'vertices, edges, paths, connectivity, traversals, spanning trees', 'what is connected to what?'],
        ['Boolean algebra and machines', 'ch. 8–9', 'Boolean expressions, gates, circuits, finite-state machines', 'what can be computed with two values and no more?'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The book map: the four continents as stations on the chapter spine, with the departure station THE DISCRETE VIEWPOINT (chapter 1, orange ring, stamped YOU ARE HERE in red) on the left. Along the spine: sets and relations (ch. 5, teal), counting and recursion (ch. 2–4, amber), graphs and trees (ch. 6–7, green), and Boolean algebra and machines (ch. 8–9, teal ink). Under the spine run the three rails the closing walk names — the structures rail (what is counted, teal), the algorithms rail (how it runs, amber) and the proofs rail (why it holds, red) — the three currencies in which every continent is paid. This figure is the book’s contract, drawn as a metro line.',
      svg: dm101F8(
        'The book map: four continent stations on a green chapter spine with the departure station the discrete viewpoint marked you are here, and three rails — structures, algorithms, proofs — running underneath',
        'A horizontal green spine with five ring-badge stations. The first, orange and stamped you are here in red, reads the discrete viewpoint chapter 1. Then teal sets and relations chapter 5, amber counting and recursion chapters 2 to 4, green graphs and trees chapters 6 to 7, and teal-ink Boolean algebra and machines chapters 8 to 9. Below the spine three colored rails run the full width, labelled the structures rail what is counted, the algorithms rail how it runs, and the proofs rail why it holds. Footnotes call the figure the book’s contract drawn as a metro line.',
      ),
    },
    {
      kind: 'para',
      text: 'Two teasers, priced now as promises of the counting continents. FIRST, the handshake: ten people meet, and each pair shakes hands exactly once — how many handshakes? The ordered count is 10 × 9 = 90: ten choices for the first hand, nine for the second. But each pair was counted twice — A shaking B, then B shaking A — so the census halves: 90 ÷ 2 = 45. The shorthand writes C(10,2) = 45, the engine-pinned answer, and the move that produced it — count the ordered world, then quotient by the symmetry — is the ancestor of everything the counting chapters will industrialize: permutations, combinations, distributions, all of them censuses corrected for overcounting.',
    },
    {
      kind: 'equation',
      latex: 'C(10, 2) = \frac{10 \times 9}{2} = \frac{90}{2} = 45 \text{ handshakes} \tag{1.4}',
      note: 'The handshake teaser: ten people, each unordered pair shaking once. The ordered count is 10 × 9 = 90; each handshake was counted twice (A-then-B and B-then-A), so the unordered census is 90 ÷ 2 = 45 — C(10,2) = 45, engine-pinned. The same move at six people gives 15; the counting chapters grow the general law.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Gauss and 5050, told exactly once',
      text: 'The second teaser is the most famous sum in mathematics, and its story is told here exactly once — as this book’s discipline requires. Brunswick, around 1785: a teacher sets the class the task of adding all the whole numbers from 1 to 100, and the boy Carl Friedrich Gauss — not yet ten, by the story’s telling — answers almost at once: 5050. The method the story credits him with is the pairing you should verify by hand right now: write the sum forwards, write it again underneath in reverse, and read the columns — 1 above 100, 2 above 99, and so on down to 50 above 51: fifty columns, each adding to 101, so the total is 50 × 101 = 5050. The documentary trail of the anecdote is thin — first set down long after the event — but the PAIRING is not a legend: it is a real proof, it generalizes (Equation 1.5), and the habit it names — look for the structure that saves the work — is the whole of mathematics in one move. The general law belongs to the counting chapters; this lesson pins the witness: 1 + 2 + ⋯ + 100 = 5050.',
    },
    {
      kind: 'equation',
      latex: '1 + 2 + \cdots + 100 = \frac{100 \times 101}{2} = 50 \times 101 = 5050, \qquad \text{in general } 1 + 2 + \cdots + n = \frac{n(n+1)}{2} \tag{1.5}',
      note: 'The Gauss pairing: fifty columns each summing to 101 give 50 × 101 = 5050, and the same pairing at general n — n columns each summing to n + 1, halved — gives n(n + 1)/2. Advanced Algebra proved the sum formula as its series ground; the counting chapters will spend it. This lesson pins the witness value and tells the story exactly once.',
    },
    {
      kind: 'para',
      text: 'One honesty note before the map hardens. The handshake count and the Gauss sum are pinned here as TEASERS — worked once at witness scale, not derived in general. The general machinery — combinations in full, the sum formulas in full — belongs to the counting chapters, where Advanced Algebra’s banked first principles get industrialized; when this book returns to them it will not re-derive its teasers but assume you remember that 45 and 5050 were promised and delivered. That is the deal every opener makes with its book: name the destinations once, plainly, and let the chapters cash the cheques. The last section of this lesson names the register in which the cashing is examined.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape and the map                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape and the Map' },
    {
      kind: 'para',
      text: 'The register this book trains you for is two-voiced, and both voices examine this lesson’s numbers. The UNIVERSITY COURSE — the first discrete mathematics course of a computer science degree, taught worldwide on the Rosen scope — asks for working fluency: compute the floor, state the census, classify the quantity, count the small structure, with full working shown. GATE CS — the graduate examination for computer science, the most examined discrete syllabus there is — asks the same material in multiple-choice costume, where the trap options are engineered from exactly the errors this lesson has priced: rounding toward zero, 1000 for 1024, 30.5 students, the ordered 90 standing in for the unordered 45. The callout lists the five costumes; the three illustrations run them at full length; the fifteen exercises drill them at six levels, the L4 and L5 rows labelled exam-style in that register — never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, every number engine-pinned',
      text: '(1) FLOOR/CEILING EVALUATION: the quartet — ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2; the engineered distractor rounds toward zero and dies on the clause m ≤ x < m + 1. (2) THE INFORMATION CENSUS: n bits carry 2ⁿ patterns — ten bits 1024, a byte 256 = 2⁸; the distractors 1000 (the decimal habit carried into binary) and 1023 (the off-by-one that forgets the all-zero pattern) are the two most profitable wrong answers in the register. (3) CLASSIFICATION: 24.7 °C continuous, the class census of 31 discrete — with 30.5 students as the perennial distractor. (4) SMALL CENSUSES: the handshake C(10,2) = 45 against the ordered 90 — divide by 2 exactly when the pair is unordered. (5) THE SAMPLING CENSUS: 44.1 kHz gives 44,100 samples a second, tested as arithmetic and as classification in the same question. In the GATE register all five arrive as multiple choice; in the university course as working problems — the same mathematics wearing two coats.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the full dossier of a reading and a register',
      steps: [
        'Read the thermometer: 24.7 °C — a measurement at one decimal of resolution; the quantity behind it is continuous, so between 24.7 and any other reading a third exists — 24.9 sits between 24.7 and 25.1, and 24.8 between 24.7 and 24.9.',
        'Read the register: 31 students — a census, complete in itself; the quantity is discrete, so nothing lies between 30 and 31: the value 30.5 names no student and no possible class.',
        'Apply the referee: BETWEEN succeeds on the temperature and fails on the register — classify: temperature continuous, class size discrete.',
        'Audit the average trap: two sections of 31 and 30 average 30.5 — honest arithmetic, but no class of 30.5 exists; an average of counts is about counts, never itself a count.',
      ],
      answer: '24.7 °C continuous (between-readings always exist); the census of 31 discrete (nothing between 30 and 31); the average 30.5 names nothing — the word BETWEEN separates the worlds.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the quartet run at both witnesses',
      steps: [
        'State the clauses: ⌊x⌋ = m if and only if m ≤ x < m + 1; ⌈x⌉ = n if and only if n − 1 < x ≤ n.',
        'Run x = 2.7: 2 ≤ 2.7 < 3 holds, so ⌊2.7⌋ = 2; and 2 < 2.7 ≤ 3 holds, so ⌈2.7⌉ = 3.',
        'Run x = −2.7: −3 ≤ −2.7 < −2 holds, so ⌊−2.7⌋ = −3; and −3 < −2.7 ≤ −2 holds, so ⌈−2.7⌉ = −2.',
        'Refuse the trap: ⌊−2.7⌋ cannot be −2, because −2 ≤ −2.7 is false — on the negative side DOWN means away from zero, and the floor goes down.',
        'Sandwich check: ⌊x⌋ ≤ x ≤ ⌈x⌉ at both witnesses — 2 ≤ 2.7 ≤ 3 and −3 ≤ −2.7 ≤ −2 — the staircase bracketing the diagonal.',
      ],
      answer: '⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2 — the pinned quartet, every value forced by its clause, the trap refused by between-ness.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the census run: bits, bytes, digits',
      steps: [
        'Ten bits: the doubling census gives 2¹⁰ = 1024 patterns — the ladder 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 ends here.',
        'A byte: 2⁸ = 256 patterns — eight bits, the machine’s standard parcel.',
        'Three decimal digits: 10³ = 1000 strings, 000 through 999 — the same census law in base ten.',
        'Compare honestly: 1024 patterns carry more than 1000 strings, so ten bits cover the three-digit census with room to spare; nine bits, at 2⁹ = 512, would fall short.',
      ],
      answer: 'Ten bits → 1024 patterns; a byte → 256 = 2⁸; three decimal digits → 1000 strings (000–999); ten bits cover the decimal census, nine would not.',
    },
    {
      kind: 'para',
      text: 'The chapter ahead, named once so the arc is never a surprise: 1.2 assembles the logic toolkit — connectives, truth tables, quantifiers in working form, with the formal theory credited to Mathematical Logic; 1.3 puts sets, functions and sequences to work — the engine has already pinned its inclusion-exclusion witness, 22 + 18 − 9 = 31, a number this lesson’s class census will meet again; 1.4 trains the proof methods — implication, contrapositive, contradiction — on the classic witnesses; 1.5 classifies the machines — injections, surjections, inverses, composition; 1.6 builds the products — Cartesian pairs and power sets, where the eight subsets of a three-element set pair off with the eight three-bit strings of Figure F6, the bijection the chapter ends on. Six lessons, one viewpoint; the quiz and the ladder below are its first toll.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [0, 3, 4, 1, 3] — PINNED, exact 03413)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A thermometer reads 24.7 °C; the register reads 31 students. Which statement is exactly right?',
          options: [
            'the temperature is continuous — between 24.7 °C and 25.1 °C lies 24.9 °C, and the supply never runs out — while the register is discrete: nothing lies between 30 and 31, and 30.5 names no student',
            'both are continuous, because both are written as decimals — 24.7 and 31.0 differ only in resolution',
            'both are discrete, because the thermometer shows only finitely many digits at a time',
            'the temperature is discrete at 24.7 because the reading stopped there, and the class is continuous because a class can grow',
            'no comparison is possible — one value is a physical quantity and the other an administrative count',
          ],
          answer: 0,
          explain: 'Run the referee: BETWEEN. Between the readings 24.7 °C and 25.1 °C a further reading always exists — 24.9 °C — and between that pair another: the temperature is continuous, option (a). The register steps 30, 31, 32 with nothing between: the census of 31 is discrete, and 30.5 students cannot exist — the average of counts is about counts, never a count. Option (b) confuses the report with the quantity: finitely many digits are OUR resolution, not the temperature’s grain. Option (c) reads the decimal point as a category error — 31.0 is still 31, a whole step. Option (d) mistakes measurement for a census and growth for continuity: the class grows by whole students. Option (e) refuses the census question the whole lesson exists to ask.',
        },
        {
          q: 'Evaluate ⌊−2.7⌋ and ⌈−2.7⌉, and name the law you used.',
          options: [
            '⌊−2.7⌋ = −2 and ⌈−2.7⌉ = −3 — the two machines swap roles on the negative side',
            '⌊−2.7⌋ = −2 and ⌈−2.7⌉ = −2 — both round toward zero, the nearest integer',
            '⌊−2.7⌋ = −3 and ⌈−2.7⌉ = −3 — both round to the integer of larger size',
            '⌊−2.7⌋ = −3 and ⌈−2.7⌉ = −2 — floor goes DOWN the number line, away from zero',
            '⌊−2.7⌋ = −2.7 and ⌈−2.7⌉ = −2 — the floor of a non-integer is the value itself',
          ],
          answer: 3,
          explain: 'Test every candidate against the clause m ≤ x < m + 1. For m = −3: −3 ≤ −2.7 < −2 holds, so ⌊−2.7⌋ = −3; for n = −2: −3 < −2.7 ≤ −2 holds, so ⌈−2.7⌉ = −2 — option (d), the pinned quartet’s negative half, and DOWN means away from zero. Option (a) swaps the two machines. Option (b) is the classic toward-zero habit: −2 ≤ −2.7 is FALSE, because −2 lies to the right of −2.7 on the line — between-ness, not the minus sign, decides. Option (c) overcorrects: the ceiling climbs only to −2, since −2 ≥ −2.7 already holds. Option (e) forgets that a floor is an integer by definition — −2.7 can never be one.',
        },
        {
          q: 'How many distinct patterns do 10 bits carry, and how many does a byte carry?',
          options: [
            '10 bits carry 20 patterns and a byte 8 — one pattern per bit',
            '10 bits carry 100 patterns and a byte 10 — the census runs in base ten',
            '10 bits carry 512 patterns and a byte 128 — half the doubling each time',
            '10 bits carry 1000 patterns and a byte 100 — the decimal habit carried into binary',
            '10 bits carry 1024 patterns and a byte 256 = 2⁸ — each added bit doubles the census',
          ],
          answer: 4,
          explain: 'The doubling census: every bit that joins the row doubles the patterns — the ladder 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 for n = 0..10 — so ten bits carry 2¹⁰ = 1024 and a byte 2⁸ = 256: option (e). Option (a) counts the bits, not the patterns — 20 = 2 × 10, the linear habit. Option (b) runs the census in the wrong alphabet: a bit has two values, not ten. Option (c) reads the ladder one step low: 512 = 2⁹ is nine bits and 128 = 2⁷ is seven. Option (d) imports the decimal census wholesale — 1000 is the three-digit string count 000–999, the register’s most profitable wrong answer, but the binary alphabet is smaller and pays in places.',
        },
        {
          q: 'Which listing proves the integers countable?',
          options: [
            '1, 2, 3, 4, 5, ⋯ — the positives alone, the negatives never visited',
            '0, 1, −1, 2, −2, 3, −3, ⋯ — the alternating walk: every integer visited exactly once',
            '0, 1/2, 1, 3/2, 2, ⋯ — the halves, which visit the integers and more besides',
            '1, −1, 2, −2, 3, −3, ⋯ — the alternating walk without zero, the smallest integer missing',
            '0, 1, 2, 3, ⋯ and then −1, −2, −3, ⋯ — all the positives first, then all the negatives',
          ],
          answer: 1,
          explain: 'A listing must give every element a FINITE ticket on the roll. The alternating walk 0, 1, −1, 2, −2, 3, −3, ⋯ — the engine’s first eleven terms read 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5 — does exactly that: zero at the start, every positive m at ticket 2m, every negative −m at ticket 2m + 1, nothing skipped, nothing doubled: option (b). Option (a) leaves every negative unlisted. Option (c) is a genuine listing — of a larger set; listing more than ℤ is not listing ℤ. Option (d) forgets zero, the walk’s own starting point. Option (e) is the famous failure: after the infinitely many positives no finite ticket remains for −1 — the negatives wait forever, and nothing is proved.',
        },
        {
          q: 'One second of audio is sampled at 44.1 kHz. How many samples is that, and what does the number mean?',
          options: [
            '441 samples — the rate counts per hundred seconds',
            '4,410 samples — the decimal point shifts one place left',
            '44,100,000 samples — the rate counts per millisecond',
            '44,100 samples — a finite census: the continuous waveform made discrete, one stored number per tick',
            '2,073,600 samples — the screen census, borrowed for audio',
          ],
          answer: 3,
          explain: 'The sampling census is a multiplication: rate × duration = 44,100 × 1 = 44,100 samples — option (d): a finite, listable census of a continuous wave, one stored number per tick, and a full minute runs it to 2,646,000. Option (a) misreads the kilo: 44.1 kHz means 44,100 ticks per second, not 4.41. Option (b) loses a factor of ten. Option (c) gains three — 44,100,000 would be the census at 44.1 MHz, a rate no ear needs. Option (e) borrows the pixel census 1920 × 1080 = 2,073,600, which belongs to the screen, not the second: two different bridges, two different counts, one census law.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Census Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Classify each quantity as continuous or discrete, naming the referee you used: (i) the classroom temperature 24.7 °C; (ii) the class register reading 31; (iii) a 3-digit combination lock; (iv) a 1920 × 1080 screen.',
            solution: [
              'Run the BETWEEN test on each: continuous if a further possible value always exists between two values, discrete if the values step with gaps.',
              'Take (i): between 24.7 °C and 25.1 °C lies 24.9 °C, and between that pair another — continuous.',
              'Take (ii): the register steps 30, 31, 32; nothing lies between 30 and 31, and 30.5 names no student — discrete.',
              'Take (iii): the lock’s whole world is the 1000 strings 000 through 999 — a finite list of separated values — discrete.',
              'Take (iv): the screen owns exactly 1920 × 1080 = 2,073,600 pixels — a finite census — discrete.',
            ],
            answer: '(i) continuous; (ii) discrete; (iii) discrete — 1000 strings; (iv) discrete — 2,073,600 pixels; the referee is the word BETWEEN throughout.',
          },
          {
            q: 'Run the BETWEEN test on each pair and state what it decides: (i) the temperatures 24.7 °C and 25.1 °C; (ii) the class sizes 31 and 32; (iii) the integers 3 and 4.',
            solution: [
              'Recall the referee: between two values of a continuous quantity a third always exists; on a discrete quantity the test fails between consecutive values.',
              'Run (i): 24.9 °C lies between 24.7 and 25.1 — and 24.8 lies between 24.7 and 24.9: the test succeeds at every scale, so temperature is continuous.',
              'Run (ii): class sizes step in whole students — no 31.5 exists — so nothing lies between 31 and 32: discrete.',
              'Run (iii): no integer m satisfies 3 < m < 4, so the gap between consecutive integers is empty: discrete.',
            ],
            answer: '(i) succeeds at every scale — continuous; (ii) fails, nothing between 31 and 32 — discrete; (iii) fails, nothing strictly between 3 and 4 — discrete.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Produce a rational strictly between 1/2 and 2/3 by the average, verify the strictness without decimals, then produce a second witness closer to 1/2.',
            solution: [
              'Form the average: (1/2 + 2/3)/2 — the rationals are closed under addition and halving, so the result is rational.',
              'Compute: common denominator 6 gives (3/6 + 4/6)/2 = (7/6)/2 = 7/12.',
              'Verify strictness: 1/2 = 6/12 and 2/3 = 8/12, and 6 < 7 < 8 over 12, so 1/2 < 7/12 < 2/3; as a decimal, 7/12 = 0.5833333.',
              'Iterate: average 1/2 with 7/12 — (6/12 + 7/12)/2 = (13/12)/2 = 13/24 = 0.5416667, strictly between 1/2 and 7/12, hence also between 1/2 and 2/3.',
              'Conclude: the supply never runs out — the average machine supplies a strict between-witness at every scale.',
            ],
            answer: 'First witness 7/12 = 0.5833333 (check 6/12 < 7/12 < 8/12); second witness 13/24 = 0.5416667 — both strictly between 1/2 and 2/3.',
            figures: [
              {
                caption: 'Solved on the figure: the average machine at 1/2 and 2/3 — the three-step computation panel (common denominator, add, halve) with the strictness check 6/12 < 7/12 < 8/12, and the iteration to 13/24 = 0.5416667 marked on the scaled line.',
                svg: dm101S1(),
              },
            ],
          },
          {
            q: 'Evaluate ⌊2.7⌋, ⌈2.7⌉, ⌊−2.7⌋ and ⌈−2.7⌉ from the clauses alone, and state which value the toward-zero habit would mislabel.',
            solution: [
              'State the clauses: ⌊x⌋ = m if and only if m ≤ x < m + 1; ⌈x⌉ = n if and only if n − 1 < x ≤ n.',
              'At 2.7: 2 ≤ 2.7 < 3 holds, so ⌊2.7⌋ = 2; and 2 < 2.7 ≤ 3 holds, so ⌈2.7⌉ = 3.',
              'At −2.7: −3 ≤ −2.7 < −2 holds, so ⌊−2.7⌋ = −3; and −3 < −2.7 ≤ −2 holds, so ⌈−2.7⌉ = −2.',
              'Name the mislabel: the toward-zero habit answers −2 for the floor — false, because −2 ≤ −2.7 fails: DOWN on the line means away from zero.',
            ],
            answer: '⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2; the habit mislabels ⌊−2.7⌋ as −2.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Prove that no integer lies strictly between 3 and 4, and state what the proof says about between-ness in ℤ generally.',
            solution: [
              'Suppose, for contradiction, that an integer m satisfied 3 < m < 4.',
              'Subtract: m − 3 is then a positive integer (m > 3) that is smaller than 1 (m < 4).',
              'No such number exists: the counting numbers step by 1 with no value between 0 and 1 — the successor staircase Arithmetic and Number Systems built.',
              'The supposition dies: no integer lies strictly between 3 and 4; the same argument runs at every consecutive pair k, k + 1, so ℤ fails the BETWEEN test at every neighbour gap.',
              'Contrast honestly: between 3 and 7 there are integers (4, 5, 6) — the census question is always asked of NEIGHBOURS.',
            ],
            answer: 'No integer m satisfies 3 < m < 4 (else m − 3 would be a positive integer below 1, which cannot exist); in general nothing integer lies strictly between consecutive integers — ℤ is not dense.',
          },
          {
            q: 'Resolve the quartet on the negative side: show by the clause that ⌊−2.7⌋ = −3 and ⌈−2.7⌉ = −2, refute the candidate −2 for the floor, and write the sandwich.',
            solution: [
              'Test the floor candidate m = −3: −3 ≤ −2.7 < −2 holds on both inequalities, and m is the greatest integer below −2.7.',
              'Refute m = −2: the first inequality −2 ≤ −2.7 is false — −2 lies to the RIGHT of −2.7 on the line — so the toward-zero trap dies on the clause.',
              'Test the ceiling: n = −2 satisfies −3 < −2.7 ≤ −2, and no smaller integer qualifies (−2.7 ≤ −3 is false), so ⌈−2.7⌉ = −2.',
              'Write the sandwich: −3 ≤ −2.7 ≤ −2 — floor below, ceiling above, the value between; DOWN is away from zero on the negative side.',
            ],
            answer: '⌊−2.7⌋ = −3 (clause −3 ≤ −2.7 < −2), ⌈−2.7⌉ = −2 (clause −3 < −2.7 ≤ −2); the candidate −2 for the floor fails −2 ≤ −2.7; the sandwich reads −3 ≤ −2.7 ≤ −2.',
            figures: [
              {
                caption: 'Solved on the figure: the clause test at x = −2.7 drawn — the candidate −3 passing on both inequalities, the trap candidate −2 refused in red, and the positive contrast 2 ≤ 2.7 < 3 completing the quartet.',
                svg: dm101S2(),
              },
            ],
          },
          {
            q: 'Verify the doubling census from 2³ = 8 to 2¹⁰ = 1024: build the 16 four-bit strings from the 8 three-bit strings, then run the ladder to the byte and to ten bits.',
            solution: [
              'List the parents: the 8 three-bit strings 000 through 111 — the leaves of Figure F6.',
              'Spawn the children: each parent s has exactly two children of length 4 — s with 0 appended and s with 1 appended: 000 spawns 0000 and 0001, and so on.',
              'Count: 8 parents × 2 children = 16 = 2⁴ strings of length 4, and no two parents share a child, because the parent is the child minus its last bit.',
              'Run the ladder: doubling from 8 gives 8, 16, 32, 64, 128, 256, 512, 1024 — so the byte is 2⁸ = 256 and ten bits 2¹⁰ = 1024.',
            ],
            answer: '16 = 2 × 8 four-bit strings; the ladder 8, 16, 32, 64, 128, 256, 512, 1024 gives the byte 2⁸ = 256 and ten bits 2¹⁰ = 1024.',
            figures: [
              {
                caption: 'Solved on the figure: the parent–child census — the 8 three-bit strings spawning two children each (000 → 0000, 0001 drawn in full; 7 × 2 + 2 = 16 in total), with the ×2 ladder from 8 to 1024 beneath.',
                svg: dm101S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). A register holds 10 bits. The number of distinct patterns it can store is: (a) 20 (b) 100 (c) 512 (d) 1000 (e) 1024. Choose, and refute the four you reject.',
            solution: [
              'Run the census: each added bit doubles the patterns, so n bits carry 2ⁿ — ten bits carry 2¹⁰ = 1024: option (e).',
              'Refute (a): 20 = 2 × 10 counts the bits — the linear habit; patterns grow by doubling, not adding.',
              'Refute (b): 100 = 10² is a base-ten census — wrong alphabet, the register’s has two symbols.',
              'Refute (d): 1000 = 10³ is the three-decimal-digit census (000–999) — the decimal habit imported into binary; ten bits carry more than 1000 patterns.',
              'Refute (c): 512 = 2⁹ is the nine-bit census — one doubling short of the register.',
            ],
            answer: '(e) 1024 = 2¹⁰ patterns; refuted — 20 (linear), 100 (base-ten), 512 (2⁹, one doubling short), 1000 (the decimal census imported).',
          },
          {
            q: 'Exam-style (GATE CS register). Evaluate S = ⌊2.7⌋ + ⌈2.7⌉ + ⌊−2.7⌋ + ⌈−2.7⌉, then the product ⌊−2.7⌋ × ⌈2.7⌉, and name the mirror identity behind the sum.',
            solution: [
              'Run the pinned quartet: ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2.',
              'Sum: S = 2 + 3 + (−3) + (−2) = 5 − 5 = 0.',
              'Name the identity: for every real x, ⌊x⌋ = −⌈−x⌉ — the floor at x mirrors the ceiling at −x (check: ⌊2.7⌋ = 2 and −⌈−2.7⌉ = −(−2) = 2), so the four terms cancel in pairs.',
              'Product: ⌊−2.7⌋ × ⌈2.7⌉ = (−3) × 3 = −9.',
            ],
            answer: 'S = 2 + 3 − 3 − 2 = 0; ⌊−2.7⌋ × ⌈2.7⌉ = −3 × 3 = −9 — the sum cancels by the mirror identity ⌊x⌋ = −⌈−x⌉.',
          },
          {
            q: 'Exam-style (GATE CS register). Ten delegates meet and each pair shakes hands exactly once. The number of handshakes is: (a) 45 (b) 90 (c) 100 (d) 99 (e) 55. Choose, and refute the four you reject.',
            solution: [
              'Count ordered first: 10 choices for the first hand, 9 for the second — 10 × 9 = 90 ordered pairs.',
              'Correct for symmetry: each unordered pair was counted twice (A-then-B and B-then-A), so divide by 2: 90 ÷ 2 = 45 — option (a), C(10,2) = 45.',
              'Refute (b): 90 is the ordered count — the handshake is mutual, one shake per PAIR.',
              'Refute (c): 100 = 10² would allow a delegate to shake their own hand — the diagonal is empty.',
              'Refute (d) and (e): 99 is an off-by-one without a census behind it, and 55 = (10 × 11)/2 is the Gauss formula — the wrong machine, counting eleven arrivals rather than ten people.',
            ],
            answer: '(a) C(10,2) = 45; refuted — 90 (ordered), 100 (self-shakes allowed), 99 (baseless off-by-one), 55 (the Gauss formula, wrong machine).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'A recorder samples at 44.1 kHz. Compute the census for one second and for one minute, and compare the minute’s census with the pixel census 1920 × 1080 = 2,073,600: which is larger, and by how much?',
            solution: [
              'One second: rate × duration = 44,100 × 1 = 44,100 samples.',
              'One minute: 44,100 × 60 = 2,646,000 samples.',
              'Compare: 2,646,000 samples against 2,073,600 pixels — the minute of audio is larger by 2,646,000 − 2,073,600 = 572,400.',
              'Classify both: each is a finite census of a continuous quantity — the audio of a wave, the screen of an image — listable, storable, copyable for exactly that reason.',
            ],
            answer: 'One second: 44,100 samples; one minute: 2,646,000 — larger than the screen census 2,073,600 by 572,400; both are finite censuses of continuous quantities.',
          },
          {
            q: 'Run the Gauss pairing to verify 1 + 2 + ⋯ + 100 = 5050, then run the handshake count C(10,2) = 45, and explain the exact relation between the two quotients (100 × 101)/2 and (10 × 9)/2.',
            solution: [
              'Gauss pairing: 1 above 100, 2 above 99, …, 50 above 51 — fifty columns each summing to 101, total 50 × 101 = 5050 = (100 × 101)/2.',
              'Handshake: ordered pairs 10 × 9 = 90; each unordered pair twice, so 90 ÷ 2 = 45 = (10 × 9)/2.',
              'Connect the machines: 1 + 2 + ⋯ + 100 also counts handshakes in a room of 101 — each arrival shakes all already present (1 + 2 + ⋯ + 100), so the sum is C(101,2) = (101 × 100)/2 = 5050.',
              'Hence the relation: one machine, two rooms — (n(n + 1))/2 is the arrival census of n arrivals (a room of n + 1), (n(n − 1))/2 the handshake census of a room of n; Gauss at 100 arrivals and the handshake at 10 people are the same law at different inputs.',
            ],
            answer: '5050 = 50 × 101 = (100 × 101)/2 and 45 = (10 × 9)/2; the link: 1 + 2 + ⋯ + 100 = C(101,2) — the Gauss sum is the handshake census of a 101-person room, the same machine as C(10,2) = 45 on a smaller room.',
          },
          {
            q: 'A lock accepts 3 decimal digits (000–999). How many patterns is that, how many bits are needed to carry at least that many patterns, and why does the answer not come out even?',
            solution: [
              'Decimal census: a digit has 10 values, so 3 digits carry 10³ = 1000 strings — 000 through 999.',
              'Bit requirement: find n with 2ⁿ ≥ 1000; the ladder gives 2⁹ = 512 (falls short) and 2¹⁰ = 1024 (covers).',
              'Hence 10 bits — the smallest register that carries the lock’s census, with room to spare.',
              'Why uneven: the lock’s census is a power of ten, the register’s a power of two; 1000 is not a power of two (1024 is), so the register must round up — 24 spare patterns.',
              'Name the trade: the two-symbol alphabet pays in places what the ten-symbol alphabet pays in hardware states.',
            ],
            answer: '1000 strings (000–999); 10 bits, since 2⁹ = 512 < 1000 ≤ 1024 = 2¹⁰; uneven because 1000 is a power of ten and only 1024 a power of two — 24 patterns spare.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Argue from the listing 0, 1, −1, 2, −2, ⋯, 5, −5 (eleven engine-pinned terms) that ℤ is countable: show every integer receives a ticket and exactly one, and state honestly what the listing does not prove.',
            solution: [
              'Define the walk: term 1 carries 0; for m ≥ 1 the positive m arrives at ticket 2m and −m at ticket 2m + 1.',
              'Check the pin: the first eleven tickets carry 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5 — exactly the engine’s eleven terms, ending at 5, −5.',
              'Every integer ticketed: for any integer z — if z = 0, ticket 1; if z > 0, ticket 2z; if z < 0, ticket 2|z| + 1 — a finite ticket always exists, so nothing waits.',
              'Exactly once: the three ticket families (ticket 1, the even tickets, the odd tickets ≥ 3) are disjoint, so no integer is listed twice.',
              'State the limits honestly: the listing proves ℤ countable by explicit witness — it does not prove every set countable (the reals cannot be listed; Set Theory owns the proof), and it does not make ℤ finite: countable is not finite.',
            ],
            answer: 'ℤ is countable: the alternating walk tickets 0 at 1, m at 2m, −m at 2m + 1 — every integer exactly once (eleven pinned terms: 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5); it does not prove all sets countable, and countable is not finite.',
          },
          {
            q: 'Prove the rationals dense in general — for any rationals r < s exhibit a rational strictly between — then state the two honest limits: what density does not say about π, and what it does not say about countability.',
            solution: [
              'Form the average: m = (r + s)/2 — rational, since ℚ is closed under addition and under division by nonzero integers.',
              'Prove strictness: r < s forces r + r < r + s < s + s, and halving preserves order — r < m < s.',
              'Iterate: the same machine on r and m yields a further witness — between any two rationals there are infinitely many (at 1/2 and 2/3: 7/12, then 13/24, then ⋯).',
              'First limit: density does not mean everything is rational — π = 3.1415927 to seven decimals is irrational; no fraction equals π, however dense ℚ is around it. Density speaks only of ℚ’s own elements.',
              'Second limit: density does not uncount — ℚ is dense AND countable (Set Theory carries the full listing); the two properties are independent, and ℚ holds both at once.',
            ],
            answer: 'For r < s rational, (r + s)/2 is rational and strictly between — ℚ is dense; but π (3.1415927 to 7 dp) is irrational, and ℚ remains countable — density supplies between-elements, never everything, and never uncountability.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The density average',
      latex: 'a < \\frac{a + b}{2} < b \\qquad (a, b \\in \\mathbb{Q}, \\; a < b)',
      note: 'Between any two distinct rationals the average supplies a third: witness 7/12 = 0.5833333 between 1/2 and 2/3 (check 6/12 < 7/12 < 8/12), then 13/24 = 0.5416667 between 1/2 and 7/12 — the supply never runs out. ℚ dense; ℤ not: nothing lies strictly between 3 and 4.',
    },
    {
      kind: 'formula',
      name: 'The floor and ceiling clauses',
      latex: '\\lfloor x \\rfloor = m \\iff m \\le x < m + 1, \\qquad \\lceil x \\rceil = n \\iff n - 1 < x \\le n',
      note: 'The pinned quartet: ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2 — floor DOWN, ceiling UP, ⌊x⌋ ≤ x ≤ ⌈x⌉ always; the trap is rounding toward zero, and the clause kills it. Mirror identity: ⌊x⌋ = −⌈−x⌉.',
    },
    {
      kind: 'formula',
      name: 'The information census',
      latex: 'n \\text{ bits} \\;\\Longrightarrow\\; 2^{n} \\text{ patterns}, \\qquad 2^{8} = 256, \\quad 2^{10} = 1024',
      note: 'Each bit doubles the census: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 for n = 0..10; the byte 256 = 2⁸, ten bits 1024 = 2¹⁰; the decimal contrast 10³ = 1000 strings (000–999) — one census law, two alphabets.',
    },
    {
      kind: 'formula',
      name: 'The decimal string census',
      latex: 'n \\text{ digits} \\;\\Longrightarrow\\; 10^{n} \\text{ strings}, \\qquad 10^{3} = 1000 \\;\\; (000 \\ldots 999)',
      note: 'A digit carries ten values, a bit two — the same doubling law in a bigger alphabet. Carrying 1000 patterns takes ten bits (2⁹ = 512 falls short, 2¹⁰ = 1024 covers), 24 patterns spare: the small alphabet pays in places.',
    },
    {
      kind: 'formula',
      name: 'The Gauss sum',
      latex: '1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}, \\qquad 1 + 2 + \\cdots + 100 = 50 \\times 101 = 5050',
      note: 'Fifty columns each summing to 101, told once at the pinned witness 5050; the same machine is the arrival census of a handshake room — 1 + 2 + ⋯ + n = C(n + 1, 2), the sum of the first n arrivals in a room of n + 1.',
    },
    {
      kind: 'formula',
      name: 'The handshake count',
      latex: 'C(n, 2) = \\frac{n(n-1)}{2}, \\qquad C(10, 2) = \\frac{10 \\times 9}{2} = 45',
      note: 'Ordered pairs n(n − 1), halved because each unordered pair was counted twice; witness C(10,2) = 45 handshakes against the ordered 90 — divide by 2 exactly when the pair is unordered. Six people: 15.',
    },
    {
      kind: 'formula',
      name: 'The sampling census',
      latex: '\\text{samples} = \\text{rate} \\times \\text{duration}, \\qquad 44\\,100 \\times 1 = 44\\,100',
      note: '44.1 kHz means 44,100 ticks a second, one stored number per tick: a finite, countable census of a continuous wave; a minute runs it to 2,646,000. The screen census runs in parallel: 1920 × 1080 = 2,073,600 pixels.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'the discrete viewpoint', def: 'The stance that the objects of study are listable — finite or countable — so that the counting question (HOW MANY) replaces the measuring question (HOW MUCH). This lesson installs it against the continuous shelf (Foundation Mathematics through Calculus, named by book), with the word BETWEEN as referee: it is the book’s founding contrast, and every structure ahead — sets, strings, graphs, machines — is a census object because of it.' },
        { term: 'continuous quantity', def: 'A quantity whose possible values have no gaps: between any two, a further possible value always exists — witness the temperature 24.7 °C, with 24.9 °C between 24.7 °C and 25.1 °C, at every scale. Continuous quantities are measured, and every measurement is a finite, rounded report about something finer.' },
        { term: 'discrete quantity', def: 'A quantity whose possible values are separated — listable, with gaps between consecutive values. Witness the class census of 31: the register steps 30, 31, 32 with nothing between, and 30.5 students cannot exist. Discrete quantities are counted, and a count is complete information.' },
        { term: 'density', def: 'The between-ness property of a set on the line: S is dense if between any two distinct elements of S there is a further element of S. The rationals are dense — the average (a + b)/2 supplies the witness, 7/12 = 0.5833333 between 1/2 and 2/3 — while the integers are not: nothing lies strictly between 3 and 4.' },
        { term: 'floor', def: 'The bridge DOWN: ⌊x⌋ is said to be the integer m if m ≤ x < m + 1 — the greatest integer less than or equal to x, the stair below x on the staircase. It never rounds toward zero: ⌊2.7⌋ = 2 but ⌊−2.7⌋ = −3 — down three floors, away from zero on the negative side.' },
        { term: 'ceiling', def: 'The bridge UP: ⌈x⌉ is said to be the integer n if n − 1 < x ≤ n — the least integer greater than or equal to x, the stair above x. With the floor it sandwiches x, ⌊x⌋ ≤ x ≤ ⌈x⌉, with equality on either side exactly at the integers; an integer is its own floor and its own ceiling.' },
        { term: 'bit', def: 'A single two-valued unit of information: one symbol from the alphabet {0, 1}. The atom of the machine’s world — and n bits carry exactly 2ⁿ patterns, because each added bit doubles the census: 8 = 2³ three-bit strings, 1024 = 2¹⁰ in ten. The two-valued alphabet is what noise forgives and what copying preserves exactly.' },
        { term: 'byte', def: 'A group of eight bits: the machine’s standard parcel, carrying 2⁸ = 256 patterns — the reflex every syllabus tests, the width of a colour channel 0–255, and the reason a kilobyte counts 1024 bytes, not 1000.' },
        { term: 'countable', def: 'Listable: a set is countable if its elements can be arranged in a sequence indexed by counting numbers with none missing — ℤ by the alternating walk 0, 1, −1, 2, −2, ⋯ (eleven pinned terms: 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5), every finite set by listing and stopping. The reals are not countable; Set Theory owns that theorem.' },
        { term: 'the information census', def: 'The law that n two-valued units carry 2ⁿ patterns: the doubling ladder 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 (n = 0..10), the byte 256, ten bits 1024, the decimal contrast 10³ = 1000 — applied to the screen (1920 × 1080 = 2,073,600 pixels) and the sampled second (44,100 values): everything finite, countable, listable.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one ran the referee: 24.7 °C against the census of 31, the word BETWEEN succeeding on the temperature and failing on the register, the 30.5 trap priced. Section two took the number-line census: ℕ ⊂ ℤ ⊂ ℚ, the density witness 7/12 = 0.5833333 between 1/2 and 2/3, the empty gap between 3 and 4, and the countable listing 0, 1, −1, 2, −2, ⋯. Section three built the bridges: the quartet ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2 with the toward-zero trap refused, the sampling census at 44,100 samples a second, and π = 3.1415927 as the rounding honesty. Section four ran the information census: n bits carry 2ⁿ patterns, the ladder to 1024, the byte 256, the decimal contrast 1000, the screen 2,073,600. Section five named the continents — sets and relations, counting and recursion, graphs and trees, Boolean algebra and machines — with the handshake 45 and the Gauss 5050 as teasers; section six read the register, GATE CS and the university course. The book ahead is one sentence now: STRUCTURES to be counted, ALGORITHMS to run the counting, PROOFS to certify the count — and at the end of it a machine, discrete at the bottom, exact all the way up. Lesson 1.2 opens the logic toolkit; the viewpoint is yours.',
    },

    /* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}
