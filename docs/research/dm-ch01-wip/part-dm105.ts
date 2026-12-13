import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm105 seat:     */
/* green-ink / teal / amber family, the machine-census hues; every    */
/* hex pinned by the spec, the cross-seat collision law honored —     */
/* dm105c, never a bare dm; the font is f105)                          */
/* ------------------------------------------------------------------ */
const dm105c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the number lines
  teal: '#0d9488', // vivid teal — dots, secondary structure, wiring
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
const f105 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm105 SVG helpers (plain text only — no $, no carets, minus is     */
/* U+2212; the halo variant strokes white BEHIND the glyph via        */
/* paint-order, never white fill + white stroke on the same text)     */
/* ------------------------------------------------------------------ */
const dm105Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm105c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f105}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm105Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm105c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f105}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm105c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm105Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm105c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm105Dot = (x: number, y: number, color = dm105c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm105Circ = (cx: number, cy: number, r: number, color = dm105c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm105Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** rounded chip with centered label — the value-box of the series machine */
const dm105Chip = (
  x: number, y: number, w: number, h: number, s: string,
  fill: string, fillOp: number, stroke: string, size = 13, tcolor = dm105c.ink,
): string =>
  `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="8" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="2"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + size * 0.36).toFixed(1)}" font-family="${f105}" font-size="${size}" fill="${tcolor}" text-anchor="middle" font-weight="700">${s}</text>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm105Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm105Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm105c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm105Line(sx, sy, ex, ey, color, w, dash) + dm105Head(x2, y2, ux, uy, color) +
    (both ? dm105Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const dm105Badge = (x: number, y: number, s: string, ring = dm105c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm105c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f105}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm105Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the arrow census, four panels: injective-not-       */
/* surjective (a target unwired), surjective-not-injective (a          */
/* collision), bijective (the perfect pairing), neither (both faults)   */
/* ------------------------------------------------------------------ */
const dm105F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE ARROW CENSUS — FOUR MACHINES, FOUR VERDICTS', 13, dm105c.ink, 'middle', '700'))
  const PW = 352, PH = 192
  const px = (col: number): number => 24 + col * (PW + 8)
  const py = (row: number): number => 32 + row * (PH + 14)
  const panel = (
    col: number, row: number, name: string, dom: string[], cod: string[],
    map: Array<[number, number]>, missed: number[], verdict: string, vc: string,
  ): void => {
    const bx = px(col), by = py(row)
    parts.push(dm105Rect(bx, by, PW, PH, dm105c.white, 1, dm105c.sep, 1.5))
    parts.push(dm105Txt(bx + PW / 2, by + 20, name, 11, dm105c.tealInk, 'middle', '700'))
    const dy = (i: number): number => by + 54 + i * 34
    const off = ((4 - cod.length) / 2) * 34
    const cy = (j: number): number => by + 54 + off + j * 34
    for (let i = 0; i < dom.length; i++) {
      parts.push(dm105Dot(bx + 58, dy(i), dm105c.teal, 5))
      parts.push(dm105Txt(bx + 46, dy(i) + 4, dom[i], 11, dm105c.ink, 'end', '700'))
    }
    for (let j = 0; j < cod.length; j++) {
      if (missed.includes(j)) {
        parts.push(dm105Circ(bx + 294, cy(j), 11, dm105c.red, 2.2, '5 4'))
      } else {
        parts.push(dm105Circ(bx + 294, cy(j), 11, dm105c.green, 1.8))
      }
      parts.push(dm105Txt(bx + 312, cy(j) + 4, cod[j], 11, missed.includes(j) ? dm105c.red : dm105c.ink, 'start', '700'))
    }
    for (const pair of map) {
      parts.push(dm105Arrow(bx + 66, dy(pair[0]), bx + 283, cy(pair[1]), dm105c.orange, 1.7))
    }
    for (let j = 0; j < cod.length; j++) {
      const inbound = map.filter((pair) => pair[1] === j).length
      if (inbound >= 2) parts.push(dm105Txt(bx + 274, cy(j) - 11, '×' + inbound, 10.5, dm105c.red, 'end', '700'))
    }
    parts.push(dm105Txt(bx + PW / 2, by + PH - 10, verdict, 10.5, vc, 'middle', '700'))
  }
  panel(0, 0, 'INJECTIVE — NOT SURJECTIVE', ['a', 'b', 'c'], ['1', '2', '3', '4'], [[0, 0], [1, 1], [2, 2]], [3], 'distinct targets — but target 4 is unwired', dm105c.red)
  panel(1, 0, 'SURJECTIVE — NOT INJECTIVE', ['a', 'b', 'c', 'd'], ['0', '1'], [[0, 0], [1, 1], [2, 0], [3, 1]], [], 'every target hit — but inputs collide', dm105c.red)
  panel(0, 1, 'BIJECTIVE', ['a', 'b', 'c'], ['1', '2', '3'], [[0, 0], [1, 1], [2, 2]], [], 'every target exactly one arrow — the pairing', dm105c.green)
  panel(1, 1, 'NEITHER', ['a', 'b', 'c', 'd'], ['1', '2', '3'], [[0, 0], [1, 0], [2, 2], [3, 2]], [1], 'a collision AND a missed target together', dm105c.red)
  // footnotes
  parts.push(dm105Txt(380, 452, 'the arrow readings: INJECTIVE — no two arrows may land on the same target; SURJECTIVE — every target must receive at least one arrow', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 468, 'BIJECTIVE — every target exactly one arrow: the perfect pairing, the machine the inverse of section four can undo', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 484, 'the fourth panel is the honest default: a machine may fail both clauses at once — a fold and a miss, neither verdict exclusive', 10.5, dm105c.tealInk, 'middle'))
  return dm105Svg(760, 498, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the doubling machine f(x) = 2x on a five-input     */
/* window of ℤ: the evens hit, every odd target ringed as missed,     */
/* the witness 3 annotated                                             */
/* ------------------------------------------------------------------ */
const dm105F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE DOUBLING MACHINE ON ℤ — INJECTIVE, THE ODDS ALL MISSED', 13, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(380, 40, 'f(x) = 2x — each input lands on its double', 11, dm105c.tealInk, 'middle', '700'))
  const X = (v: number): number => 380 + v * 56
  // the input line
  parts.push(dm105Txt(380, 66, 'INPUTS — a five-integer window of the domain ℤ', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Line(60, 118, 700, 118, dm105c.green, 2))
  parts.push(dm105Head(704, 118, 1, 0, dm105c.green))
  for (const v of [-2, -1, 0, 1, 2]) {
    parts.push(dm105Dot(X(v), 118, dm105c.teal, 5.5))
    parts.push(dm105Txt(X(v), 102, `${v}`.replace('-', '−'), 11, dm105c.ink, 'middle', '700'))
  }
  // the arrows down to the outputs
  for (const v of [-2, -1, 0, 1, 2]) {
    parts.push(dm105Arrow(X(v), 126, X(2 * v), 234, dm105c.orange, 1.7))
  }
  // the output line
  parts.push(dm105Txt(380, 226, 'OUTPUTS — the codomain ℤ, evens and odds alike', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Line(60, 242, 700, 242, dm105c.green, 2))
  parts.push(dm105Head(704, 242, 1, 0, dm105c.green))
  for (const v of [-4, -3, -2, -1, 0, 1, 2, 3, 4]) {
    const even = v % 2 === 0
    if (even) {
      parts.push(dm105Dot(X(v), 242, dm105c.orange, 5.5))
      parts.push(dm105Txt(X(v), 266, `${v}`.replace('-', '−'), 11, dm105c.ink, 'middle', '700'))
    } else {
      parts.push(dm105Circ(X(v), 242, 10, dm105c.red, 2.2, '5 4'))
      parts.push(dm105Txt(X(v), 266, `${v}`.replace('-', '−'), 11, dm105c.red, 'middle', '700'))
    }
  }
  // the witness annotation at 3
  parts.push(dm105Line(X(3), 254, X(3), 278, dm105c.red, 1.6, '4 3'))
  parts.push(dm105Txt(X(3), 294, '3 is odd — no integer x solves 2x = 3', 11, dm105c.red, 'middle', '700'))
  // the verdicts
  parts.push(dm105Txt(380, 322, 'INJECTIVE — 2a = 2b cancels to a = b: distinct inputs, distinct even outputs, the machine never folds', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(380, 340, 'NOT SURJECTIVE — the odd targets −3, −1, 1, 3 receive no arrow: the image is the even integers alone', 11, dm105c.red, 'middle', '700'))
  // footnotes
  parts.push(dm105Txt(380, 366, 'the arrow pattern never folds: five inputs, five distinct outputs — but the codomain has nine elements and only five are hit', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 382, 'one missed target is a witness: surjectivity fails at 3, hence at every odd integer — the image is the evens, a proper subset of ℤ', 10.5, dm105c.tealInk, 'middle'))
  return dm105Svg(760, 398, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the composition pipeline at x = 3: both orders    */
/* wired, f then g against g then f, the badges 16 and 10             */
/* ------------------------------------------------------------------ */
const dm105F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE SERIES MACHINE AT x = 3 — BOTH ORDERS, TWO ANSWERS', 13, dm105c.ink, 'middle', '700'))
  const chip = (x: number, y: number, s: string, hot: boolean): void => {
    parts.push(dm105Chip(x, y, 64, 34, s, hot ? dm105c.amber : dm105c.teal, hot ? 0.3 : 0.16, hot ? dm105c.amber : dm105c.tealInk, 14))
  }
  // order one: g∘f — f first
  parts.push(dm105Txt(380, 54, 'ORDER ONE — g∘f : f runs FIRST (read the symbol right to left), its output feeds g', 11, dm105c.tealInk, 'middle', '700'))
  chip(140, 96, '3', false)
  chip(380, 96, '4', false)
  chip(616, 96, '16', true)
  parts.push(dm105Arrow(176, 96, 344, 96, dm105c.orange, 2.2))
  parts.push(dm105Txt(258, 82, 'f : +1', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Arrow(414, 96, 580, 96, dm105c.orange, 2.2))
  parts.push(dm105Txt(498, 82, 'g : square', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Txt(380, 140, '(g∘f)(3) = g(3 + 1) = g(4) = 4² = 16', 12.5, dm105c.ink, 'middle', '700'))
  // order two: f∘g — g first
  parts.push(dm105Txt(380, 178, 'ORDER TWO — f∘g : g runs FIRST, its output feeds f', 11, dm105c.tealInk, 'middle', '700'))
  chip(140, 218, '3', false)
  chip(380, 218, '9', false)
  chip(616, 218, '10', true)
  parts.push(dm105Arrow(176, 218, 344, 218, dm105c.teal, 2.2))
  parts.push(dm105Txt(258, 204, 'g : square', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Arrow(414, 218, 580, 218, dm105c.teal, 2.2))
  parts.push(dm105Txt(498, 204, 'f : +1', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(380, 262, '(f∘g)(3) = f(3²) = f(9) = 9 + 1 = 10', 12.5, dm105c.ink, 'middle', '700'))
  // the badges and the verdict
  parts.push(dm105Badge(700, 96, '16', dm105c.amber))
  parts.push(dm105Badge(700, 218, '10', dm105c.red))
  parts.push(dm105Txt(380, 300, '16 ≠ 10 — THE ORDER IS PART OF THE MACHINE: COMPOSITION IS NOT COMMUTATIVE', 12.5, dm105c.red, 'middle', '700'))
  parts.push(dm105Txt(380, 324, 'the same two machines and the same input, differing only in wiring order — the 16-versus-10 register is the priced examination trap', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 340, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — associativity: the chain 2 → 3 → 9 → 27 under     */
/* both bracketings, (h∘g)∘f and h∘(g∘f), both landing at 27          */
/* ------------------------------------------------------------------ */
const dm105F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'ASSOCIATIVITY — ONE CHAIN, BOTH BRACKETINGS, 27 = 27', 13, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(380, 40, 'f(x) = x + 1, g(x) = x², h(x) = 3x — the input 2 runs the chain f, then g, then h', 11, dm105c.tealInk, 'middle', '700'))
  const chip = (x: number, y: number, s: string, hot: boolean): void => {
    parts.push(dm105Chip(x, y, 56, 34, s, hot ? dm105c.amber : dm105c.teal, hot ? 0.3 : 0.16, hot ? dm105c.amber : dm105c.tealInk, 14))
  }
  chip(104, 96, '2', false)
  chip(290, 96, '3', false)
  chip(476, 96, '9', false)
  chip(648, 96, '27', true)
  parts.push(dm105Arrow(136, 96, 258, 96, dm105c.orange, 2.2))
  parts.push(dm105Halo(196, 80, 'f : +1', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Arrow(322, 96, 444, 96, dm105c.orange, 2.2))
  parts.push(dm105Halo(382, 80, 'g : square', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Arrow(508, 96, 616, 96, dm105c.orange, 2.2))
  parts.push(dm105Halo(566, 80, 'h : ×3', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Badge(700, 96, '27', dm105c.amber))
  // brackets below the chain
  const bracket = (x1: number, x2: number, y: number, color: string): void => {
    parts.push(dm105Line(x1, y - 9, x1, y, color, 2))
    parts.push(dm105Line(x1, y, x2, y, color, 2))
    parts.push(dm105Line(x2, y, x2, y - 9, color, 2))
  }
  bracket(322, 616, 136, dm105c.teal)
  parts.push(dm105Txt(380, 156, '(h∘g)∘f — bracket the LAST two: (h∘g)(f(2)) = (h∘g)(3) = h(9) = 27', 11, dm105c.tealInk, 'middle', '700'))
  bracket(136, 444, 196, dm105c.teal)
  parts.push(dm105Txt(380, 216, 'h∘(g∘f) — bracket the FIRST two: h((g∘f)(2)) = h(g(3)) = h(9) = 27', 11, dm105c.tealInk, 'middle', '700'))
  // verdict
  parts.push(dm105Txt(380, 252, 'both bracketings land at 27 — the bracket may move, the chain cannot tell', 12, dm105c.amber, 'middle', '700'))
  // footnote
  parts.push(dm105Txt(380, 280, 'composition is associative: (h∘g)∘f = h∘(g∘f) — brackets are commentary, the chain is the machine', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 296, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the inverse undo: x + 3 against x − 3 as          */
/* opposing arrows on a number line; the register 5x + 15 against     */
/* (x − 15)/5 crossing at 55 ↔ 8                                      */
/* ------------------------------------------------------------------ */
const dm105F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE UNDO — ROUND TRIPS CLOSED IN BOTH DIRECTIONS', 13, dm105c.ink, 'middle', '700'))
  // left panel: the shift machine undone on a number line
  parts.push(dm105Rect(24, 34, 352, 252, dm105c.panel, 0.45, dm105c.sep, 1.5))
  parts.push(dm105Txt(200, 56, 'the shift undone: f(x) = x + 3, f⁻¹(x) = x − 3', 11, dm105c.tealInk, 'middle', '700'))
  const LX = (v: number): number => 68 + (v - 4) * 76
  parts.push(dm105Line(52, 150, 340, 150, dm105c.green, 2))
  parts.push(dm105Head(344, 150, 1, 0, dm105c.green))
  for (const v of [4, 5, 6, 7]) {
    parts.push(dm105Line(LX(v), 150, LX(v), 156, dm105c.faint, 1.5))
    parts.push(dm105Txt(LX(v), 172, `${v}`, 10.5, dm105c.mid, 'middle'))
  }
  parts.push(dm105Dot(LX(4), 150, dm105c.orange, 6))
  parts.push(dm105Dot(LX(7), 150, dm105c.orange, 6))
  parts.push(dm105Arrow(78, 126, 286, 126, dm105c.orange, 2))
  parts.push(dm105Halo(182, 114, 'f : +3', 11, dm105c.orange, 'middle', '700'))
  parts.push(dm105Arrow(286, 194, 78, 194, dm105c.teal, 2))
  parts.push(dm105Halo(182, 214, 'f⁻¹ : −3', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(200, 244, 'the round trip 4 ↦ 7 ↦ 4 returns the input', 10.5, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(200, 264, '— the undo closes', 10.5, dm105c.ink, 'middle', '700'))
  // right panel: the socks-and-shoes register undone
  parts.push(dm105Rect(384, 34, 352, 252, dm105c.panel2, 0.45, dm105c.sep, 1.5))
  parts.push(dm105Txt(560, 56, 'the register undone: g∘f = 5x + 15, (g∘f)⁻¹ = (x − 15)/5', 10.5, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Chip(448, 150, 64, 36, '8', dm105c.teal, 0.16, dm105c.tealInk, 15))
  parts.push(dm105Chip(668, 150, 64, 36, '55', dm105c.amber, 0.3, dm105c.amber, 15))
  parts.push(dm105Arrow(484, 122, 632, 122, dm105c.orange, 2))
  parts.push(dm105Halo(558, 110, 'g∘f : 5x + 15', 11, dm105c.orange, 'middle', '700'))
  parts.push(dm105Arrow(632, 178, 484, 178, dm105c.teal, 2))
  parts.push(dm105Halo(558, 198, '(g∘f)⁻¹ : (x − 15)/5', 10.5, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(560, 232, 'at 55: 55/5 − 3 = 8 — the undo returns 8', 11, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(560, 254, 'and forward again: 5·8 + 15 = 55 — the loop closes', 10.5, dm105c.tealInk, 'middle', '700'))
  // footnotes
  parts.push(dm105Txt(380, 312, 'an inverse must close the loop in BOTH directions — f⁻¹(f(x)) = x and f(f⁻¹(y)) = y — one direction alone is not enough', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 328, 'only bijections can be undone — the existence law of section four, drawn here as the closed loop', 10.5, dm105c.tealInk, 'middle'))
  return dm105Svg(760, 344, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — socks and shoes: forward f then g, backward g⁻¹   */
/* then f⁻¹ — the order of the undo reverses                          */
/* ------------------------------------------------------------------ */
const dm105F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'SOCKS AND SHOES — THE UNDO REVERSES THE ORDER', 13, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(380, 40, 'dress: socks f(x) = x + 3 first, then shoes g(x) = 5x — undress: shoes off first', 11, dm105c.tealInk, 'middle', '700'))
  // forward row
  parts.push(dm105Txt(380, 68, 'FORWARD — g∘f : the machine 5x + 15', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Chip(150, 104, 64, 34, '8', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Chip(380, 104, 64, 34, '11', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Chip(610, 104, 64, 34, '55', dm105c.amber, 0.3, dm105c.amber, 14))
  parts.push(dm105Arrow(186, 104, 344, 104, dm105c.orange, 2.2))
  parts.push(dm105Halo(265, 90, 'f : +3 — socks on', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Arrow(416, 104, 574, 104, dm105c.orange, 2.2))
  parts.push(dm105Halo(495, 90, 'g : ×5 — shoes on', 10.5, dm105c.mid, 'middle', '700'))
  // the reversal annotation
  parts.push(dm105Txt(380, 152, 'the order REVERSES — the last machine on is the first machine off', 11.5, dm105c.red, 'middle', '700'))
  parts.push(dm105Arrow(380, 164, 380, 194, dm105c.red, 2, '6 4'))
  // backward row
  parts.push(dm105Txt(380, 220, 'BACKWARD — (g∘f)⁻¹ = f⁻¹∘g⁻¹ : the machine (x − 15)/5', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Chip(150, 256, 64, 34, '55', dm105c.amber, 0.3, dm105c.amber, 14))
  parts.push(dm105Chip(380, 256, 64, 34, '11', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Chip(610, 256, 64, 34, '8', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Arrow(344, 256, 186, 256, dm105c.teal, 2.2))
  parts.push(dm105Halo(265, 242, 'g⁻¹ : ÷5 — shoes off FIRST', 10.5, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Arrow(574, 256, 416, 256, dm105c.teal, 2.2))
  parts.push(dm105Halo(495, 242, 'f⁻¹ : −3 — socks off LAST', 10.5, dm105c.tealInk, 'middle', '700'))
  // register lines
  parts.push(dm105Txt(380, 296, '55/5 − 3 = 8 — shoes off (55/5 = 11), then socks off (11 − 3 = 8)', 11, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(380, 316, 'the round trip 8 ↦ 55 ↦ 8 — and forward: 5·8 + 15 = 55', 11, dm105c.tealInk, 'middle', '700'))
  // footnote
  parts.push(dm105Txt(380, 344, 'the wrong order prices itself: (55 − 3)/5 = 10.4 — not even an integer; the right order gives 55/5 − 3 = 8', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 360, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the bijection check on f(x) = x + 1: both     */
/* clauses run in panels, then the undo as opposing arrows            */
/* ------------------------------------------------------------------ */
const dm105S1 = (): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'S1 — THE BIJECTION CHECK ON f(x) = x + 1, BOTH CLAUSES RUN', 13, dm105c.ink, 'middle', '700'))
  parts.push(dm105Rect(30, 34, 700, 104, dm105c.panel, 0.5, dm105c.sep, 1.5))
  parts.push(dm105Txt(380, 56, 'THE INJECTIVITY CHECK — no two inputs share an output', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(380, 80, 'assume f(a) = f(b) — that is, a + 1 = b + 1 — and cancel the 1 on both sides: a = b', 11, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 104, 'the fold is impossible: INJECTIVE', 11.5, dm105c.green, 'middle', '700'))
  parts.push(dm105Rect(30, 152, 700, 104, dm105c.panel2, 0.5, dm105c.sep, 1.5))
  parts.push(dm105Txt(380, 174, 'THE SURJECTIVITY CHECK — every target is hit, by exhibit', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(380, 198, 'take any target y in ℤ — the input x = y − 1 reaches it: f(y − 1) = (y − 1) + 1 = y', 11, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 222, 'the equation was solvable in ℤ: SURJECTIVE', 11.5, dm105c.green, 'middle', '700'))
  // the undo strip: opposing arrows between 3 and 4
  parts.push(dm105Chip(300, 306, 56, 34, '3', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Chip(460, 306, 56, 34, '4', dm105c.amber, 0.3, dm105c.amber, 14))
  parts.push(dm105Arrow(332, 290, 428, 290, dm105c.orange, 2))
  parts.push(dm105Halo(380, 280, 'f : +1', 10.5, dm105c.orange, 'middle', '700'))
  parts.push(dm105Arrow(428, 322, 332, 322, dm105c.teal, 2))
  parts.push(dm105Halo(380, 342, 'f⁻¹ : −1', 10.5, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(380, 372, 'f⁻¹(x) = x − 1 — the loop closes at every integer: (x + 1) − 1 = x and (y − 1) + 1 = y', 11.5, dm105c.amber, 'middle', '700'))
  parts.push(dm105Txt(380, 396, 'bijective = both clauses — injectivity makes the undo single-valued, surjectivity makes it total: a function, read backwards', 10.5, dm105c.tealInk, 'middle'))
  return dm105Svg(760, 410, 'The bijection check on f of x equals x plus one: injectivity by cancellation, surjectivity by exhibit, and the undo x minus one drawn as opposing arrows', 'Two panels and a strip. The amber panel runs the injectivity check: a plus one equals b plus one cancels to a equals b. The orange panel runs the surjectivity check: the input y minus one reaches any target y. Below, chips 3 and 4 are joined by an orange forward arrow labelled plus one and a teal backward arrow labelled minus one, with the verdict that the inverse is x minus one and that bijective means both clauses.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the counting census as register cards: the 64, the  */
/* 60 and the 6, each drawn as one dot per machine                    */
/* ------------------------------------------------------------------ */
const dm105F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE COUNTING CENSUS — THREE REGISTERS, THREE LAWS', 13, dm105c.ink, 'middle', '700'))
  const card = (
    bx: number, name: string, sub: string, formula: string, value: string,
    cols: number, rows: number, note: string,
  ): void => {
    parts.push(dm105Rect(bx, 34, 216, 314, dm105c.white, 1, dm105c.sep, 1.5))
    parts.push(dm105Txt(bx + 108, 56, name, 11.5, dm105c.tealInk, 'middle', '700'))
    parts.push(dm105Txt(bx + 108, 74, sub, 10.5, dm105c.mid, 'middle', '700'))
    parts.push(dm105Txt(bx + 108, 96, formula, 11.5, dm105c.ink, 'middle', '700'))
    parts.push(dm105Badge(bx + 108, 134, value, dm105c.amber))
    const gx = bx + 108 - ((cols - 1) * 13) / 2
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        parts.push(dm105Dot(gx + c * 13, 176 + r * 13, dm105c.teal, 2.6))
      }
    }
    parts.push(dm105Txt(bx + 108, 176 + (rows - 1) * 13 + 36, note, 10, dm105c.tealInk, 'middle'))
  }
  card(24, 'ALL FUNCTIONS', '3-set → 4-set', 'the law: nᵐ = 4³', '64', 8, 8, 'each of 3 inputs picks among 4 targets')
  card(272, 'INJECTIONS', '3-set → 5-set', 'the law: 5·4·3 = 5!/2!', '60', 10, 6, 'targets burn as they are used')
  card(520, 'BIJECTIONS', 'of a 3-set', 'the law: n! = 3!', '6', 6, 1, 'the six permutations — Figure F8')
  // footnotes
  parts.push(dm105Txt(380, 372, 'three censuses, one shape — choices that MULTIPLY: nᵐ every machine, the falling chain the no-reuse ones, n! the perfect pairings', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 388, 'the registers: 4³ = 64 machines 3-set → 4-set; 5·4·3 = 60 = 5!/2! injections 3-set → 5-set; 3! = 6 bijections of a 3-set', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 404, 'every dot is a machine — drawn by code from the arithmetic, never the other way round', 10.5, dm105c.tealInk, 'middle'))
  return dm105Svg(760, 420, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the permutation lattice: the six bijections of    */
/* {1, 2, 3} as swap-coloured edges down from the identity 123         */
/* ------------------------------------------------------------------ */
const dm105F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE PERMUTATION LATTICE — THE SIX BIJECTIONS OF {1, 2, 3}', 13, dm105c.ink, 'middle', '700'))
  const node = (x: number, y: number, s: string, hot: boolean): void => {
    parts.push(dm105Chip(x, y, 52, 28, s, hot ? dm105c.amber : dm105c.teal, hot ? 0.3 : 0.16, hot ? dm105c.amber : dm105c.tealInk, 12.5))
  }
  // level labels
  parts.push(dm105Txt(44, 68, 'level 0 — the identity', 9.5, dm105c.mid, 'start', '700'))
  parts.push(dm105Txt(44, 164, 'level 1 — one swap away', 9.5, dm105c.mid, 'start', '700'))
  parts.push(dm105Txt(44, 272, 'level 2 — two swaps away', 9.5, dm105c.mid, 'start', '700'))
  // nodes
  node(380, 64, '123', true)
  node(170, 160, '132', false)
  node(380, 160, '213', false)
  node(590, 160, '321', false)
  node(275, 268, '312', false)
  node(485, 268, '231', false)
  // edges, coloured by the swap they perform
  parts.push(dm105Line(356, 76, 182, 144, dm105c.orange, 2)) // 123 -> 132 : swap 2,3
  parts.push(dm105Line(380, 78, 380, 146, dm105c.teal, 2)) // 123 -> 213 : swap 1,2
  parts.push(dm105Line(404, 76, 578, 144, dm105c.red, 2)) // 123 -> 321 : swap 1,3
  parts.push(dm105Line(182, 174, 252, 254, dm105c.teal, 2)) // 132 -> 312 : swap 1,2
  parts.push(dm105Line(392, 174, 470, 254, dm105c.orange, 2)) // 213 -> 231 : swap 2,3
  parts.push(dm105Line(566, 174, 312, 250, dm105c.orange, 2)) // 321 -> 312 : swap 2,3
  parts.push(dm105Line(578, 174, 498, 254, dm105c.teal, 2)) // 321 -> 231 : swap 1,2
  // legend
  parts.push(dm105Line(140, 316, 168, 316, dm105c.teal, 2.5))
  parts.push(dm105Txt(176, 320, 'swap 1,2', 10, dm105c.tealInk, 'start', '700'))
  parts.push(dm105Line(250, 316, 278, 316, dm105c.orange, 2.5))
  parts.push(dm105Txt(286, 320, 'swap 2,3', 10, dm105c.ink, 'start', '700'))
  parts.push(dm105Line(360, 316, 388, 316, dm105c.red, 2.5))
  parts.push(dm105Txt(396, 320, 'swap 1,3', 10, dm105c.red, 'start', '700'))
  // verdict
  parts.push(dm105Txt(360, 350, '3·2·1 = 3! = 6 bijections — 123, 132, 213, 231, 312, 321, each exactly once', 11.5, dm105c.amber, 'middle', '700'))
  parts.push(dm105Badge(692, 348, '6', dm105c.amber))
  // footnote
  parts.push(dm105Txt(380, 378, 'each edge swaps two positions; the identity at the top, two swaps reach the bottom — the census 3! = 6 made a lattice', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 392, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the injection census 5·4·3 = 60 as three     */
/* choice stages, the burned targets ringed                           */
/* ------------------------------------------------------------------ */
const dm105S2 = (): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'S2 — THE INJECTION CENSUS 5·4·3 = 60, STAGE BY STAGE', 13, dm105c.ink, 'middle', '700'))
  const stage = (bx: number, name: string, burned: number, ways: string): void => {
    parts.push(dm105Rect(bx, 36, 213, 224, dm105c.white, 1, dm105c.sep, 1.5))
    parts.push(dm105Txt(bx + 106, 56, name, 11, dm105c.tealInk, 'middle', '700'))
    for (let t = 0; t < 5; t++) {
      const yy = 84 + t * 30
      if (t < burned) {
        parts.push(dm105Circ(bx + 88, yy, 10, dm105c.red, 2, '5 4'))
        parts.push(dm105Txt(bx + 116, yy + 4, `target ${t + 1} — burned`, 10, dm105c.red, 'start', '700'))
      } else {
        parts.push(dm105Dot(bx + 88, yy, dm105c.teal, 5.5))
        parts.push(dm105Txt(bx + 116, yy + 4, `target ${t + 1} — open`, 10, dm105c.ink, 'start', '700'))
      }
    }
    parts.push(dm105Txt(bx + 106, 244, ways, 13, dm105c.amber, 'middle', '700'))
  }
  stage(24, 'INPUT a — picks first', 0, '5 ways')
  stage(273, 'INPUT b — picks second', 1, '4 ways — one target burned')
  stage(523, 'INPUT c — picks third', 2, '3 ways — two burned')
  // the product strip
  parts.push(dm105Chip(230, 300, 44, 32, '5', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Txt(266, 305, '×', 14, dm105c.ink, 'middle', '700'))
  parts.push(dm105Chip(302, 300, 44, 32, '4', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Txt(338, 305, '×', 14, dm105c.ink, 'middle', '700'))
  parts.push(dm105Chip(374, 300, 44, 32, '3', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Txt(410, 305, '=', 14, dm105c.ink, 'middle', '700'))
  parts.push(dm105Badge(456, 300, '60', dm105c.amber))
  parts.push(dm105Txt(560, 305, '= 5!/2! = 120/2', 13, dm105c.ink, 'middle', '700'))
  // footnote
  parts.push(dm105Txt(380, 348, 'the falling chain: each choice burns a target (shown worst case); the product 5·4·3 = 60 counts the injective machines into a 5-set', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 368, 'The injection census 5 times 4 times 3 equals 60 drawn as three choice stages, each burned target ringed, with the product strip and the factorial form 5! over 2! below', 'Three panels, one per input. Each panel lists five targets as dots; the second panel rings the first target in red as burned, the third rings the first two. Counts read 5 ways, 4 ways and 3 ways. Below, chips 5, 4 and 3 multiply to an amber badge 60, with the factorial form 5! over 2! equals 120 over 2 beside it, and a footnote on the falling chain.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the bijection census 3! = 6 as a choice      */
/* table: first element 3 ways, second 2, third 1, the six registers   */
/* ------------------------------------------------------------------ */
const dm105S3 = (): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'S3 — THE BIJECTION CENSUS 3! = 6, AS A CHOICE TABLE', 13, dm105c.ink, 'middle', '700'))
  const ROWS: number[][] = [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
  parts.push(dm105Txt(150, 52, 'FIRST — 3 ways', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Txt(310, 52, 'SECOND — 2 ways', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Txt(470, 52, 'THIRD — 1 way', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Txt(640, 52, 'the bijection', 10.5, dm105c.mid, 'middle', '700'))
  for (let i = 0; i < ROWS.length; i++) {
    const y = 78 + i * 34
    for (let j = 0; j < 3; j++) {
      parts.push(dm105Chip(150 + j * 160, y, 44, 26, `${ROWS[i][j]}`, dm105c.teal, 0.16, dm105c.tealInk, 12))
      parts.push(dm105Txt(150 + j * 160 + 22, y, '·', 12, dm105c.mid, 'middle', '700'))
    }
    parts.push(dm105Txt(555, y + 4, '↦', 12, dm105c.orange, 'middle', '700'))
    parts.push(dm105Chip(640, y, 64, 26, `${ROWS[i][0]}${ROWS[i][1]}${ROWS[i][2]}`, dm105c.amber, 0.3, dm105c.amber, 12))
  }
  // verdict
  parts.push(dm105Txt(356, 296, '3 × 2 × 1 = 3! = 6 — every arrangement exactly once', 12, dm105c.amber, 'middle', '700'))
  parts.push(dm105Badge(700, 294, '6', dm105c.amber))
  // footnote
  parts.push(dm105Txt(380, 326, 'the falling chain runs to the floor when the sizes match: 3·2·1 = 3!; the six registers are the permutations of Figure F8', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 346, 'The bijection census 3 factorial equals 6 as a choice table: three columns for the three positions, six rows listing the permutations 123 through 321', 'A table figure with headers first three ways, second two ways, third one way. Six rows show choice chips reading 1 then 2 then 3, 1 then 3 then 2, 2 then 1 then 3, 2 then 3 then 1, 3 then 1 then 2, and 3 then 2 then 1, each row ending in an amber chip naming the permutation 123, 132, 213, 231, 312 or 321. An amber badge 6 and a verdict state 3 times 2 times 1 equals 3 factorial equals 6.', parts)
}

/* -- APPEND FIGURE BUILDERS ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 1.5 — the machine census, counted      */
/* ------------------------------------------------------------------ */
export const lessonDm105: Lesson = {
  id: 'dm-surjections-injections-inverses-and-composition',
  number: '1.5',
  title: 'Surjections, Injections, Inverses and Composition',
  concepts: [
    'injective functions',
    'surjective functions',
    'bijections',
    'composition of functions',
    'inverse functions',
    'the counting census of functions',
    'the pigeonhole counting law',
  ],
  objectives: [
    'Define injective, surjective and bijective functions from the formal clauses and the arrow readings, and classify the pinned machines: f(x) = 2x on ℤ, the parity map on {1, …, 6}, and f(x) = x + 1',
    'Argue the three finite cardinality laws from the pigeonhole counting law, running the pinned bounds ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4, and state same size by bijection as the honest definition of equal size',
    'Compose functions in series, evaluate the pinned witnesses g∘f(3) = 16 against f∘g(3) = 10, verify associativity on the chain 2 → 3 → 9 → 27, and price the order trap',
    'State and prove the inverse existence law in both directions, verify the undo witnesses, and run the socks-and-shoes law (g∘f)⁻¹ = f⁻¹∘g⁻¹ on the register 5x + 15 at 55 ↔ 8',
    'Count the machine census — nᵐ functions, the falling chain n(n−1)⋯(n−m+1) injections, n! bijections — at the pinned registers 64, 60 and 6, and enumerate a full census by algorithm',
    'Read the computer-science doorstep: mod as the surjection machine at 17 mod 5 = 2, hashing and the pigeonhole bound as census facts, and the GATE CS register this lesson trains',
  ],
  prerequisites: [
    'dm-sets-functions-and-sequences-at-work',
    'aa-one-one-and-onto-classifying-the-machines',
    'aa-composition-machines-in-series',
    'aa-inverse-functions-the-machine-undone',
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the fold and the counting grid                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Advanced Algebra taught you the words already. One-to-One and Onto: Classifying the Machines installed the classification — some machines fold two inputs onto one output, some leave targets unwired, some do neither wrong; Composition Machines in Series wired machines output-to-input and ran the chain; Inverse Functions: The Machine Undone asked when a machine can be run backwards, and answered with the undo. This lesson folds that vocabulary in — recalled by lesson name, never re-taught — and puts it on the counting grid, where discrete mathematics makes it earn its keep. The questions change register: from IS THIS MACHINE INJECTIVE? to HOW MANY INJECTIVE MACHINES ARE THERE?, from CAN THIS MACHINE BE UNDONE? to WHICH PAIRS OF SETS ADMIT AN UNDOABLE MACHINE AT ALL? The answers are censuses — 64, 60, 6 — computed by the chapter pin engine before a word of this prose existed, and every figure below is drawn by code from that arithmetic, never the other way round.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the machine census recalled and sharpened: the formal clauses for injective, surjective and bijective, the arrow readings, and the three pinned witnesses — f(x) = 2x on ℤ injective but not surjective, the parity map {1, …, 6} → {0, 1} surjective but not injective, and f(x) = x + 1 on ℤ bijective. Second, the finite cardinality laws: an injection from an m-set to an n-set needs m ≤ n, a surjection needs m ≥ n, a bijection needs m = n — all three argued from the pigeonhole counting law, at ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4. Third, composition: the series machine formal, the 16-versus-10 witness priced, associativity checked at 27 = 27. Fourth, inverses: the existence law — an inverse exists if and only if the machine is bijective, both directions argued — and the socks-and-shoes register 5x + 15 undone by (x − 15)/5, checked at 55 and 8. Fifth, the counting census: nᵐ functions, the falling chain for injections, n! bijections, the six permutations listed, and an algorithm that enumerates a whole census. Sixth, the computer-science doorstep: mod as the surjection machine at 17 mod 5 = 2, hashing as the census in costume, and the examination register this lesson trains.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the machine census, recalled and sharpened                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Machine Census, Recalled and Sharpened' },
    {
      kind: 'para',
      text: 'Recall the machine from Sets, Functions and Sequences at Work: a function f : A → B is a machine that accepts each element of the domain A and returns exactly one element of the codomain B — total on its inputs, single-valued in its outputs, no exceptions in either direction. What 1.3 never asked is what the arrows DO to the sets on either side, and that question is the whole of this lesson. Every input throws exactly one arrow into the codomain; two questions about the arrow cloud classify the machine. May two arrows land on the same target? Must every target receive one? The Advanced Algebra classification named the four answers; discrete mathematics counts them — and to count honestly, the definitions must be statute-grade first. Three clauses, then the witnesses.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Injective functions',
      text: 'A function f : A → B is said to be injective if f(a) = f(a′) always forces a = a′ — that is, if no two distinct inputs of A are ever sent to the same output in B. Thus an injective machine never folds: distinct inputs always receive distinct outputs, and each element of B is used AT MOST once as a value. The arrow reading: no two arrows may land on the same target. The working test: assume f(a) = f(a′), cancel everything cancellable, and check that a = a′ follows — the equation must have no solutions with a ≠ a′.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Surjective functions',
      text: 'A function f : A → B is said to be surjective if for every b in B there exists an a in A with f(a) = b — that is, if every element of the codomain actually occurs as an output. Thus a surjective machine covers its declared target: nothing in B is left unwired, and each element of B is used AT LEAST once as a value. The arrow reading: every target receives at least one arrow. The working test: take an arbitrary b in B and exhibit an a that maps to it — solve f(a) = b and watch whether the solution stays inside the domain.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Bijections',
      text: 'A function f : A → B is said to be bijective if it is injective and surjective at once. Thus a bijective machine PAIRS the two sets: each element of B is used EXACTLY once as a value, so the arrows constitute a one-to-one correspondence — every input wired to its own target, every target wired from its own input. The arrow reading: every target receives exactly one arrow. A bijection from a set to itself is called a permutation of that set — a word the counting census of section five will put numbers on, six of them for a three-element set.',
    },
    {
      kind: 'figure',
      caption: 'The arrow census, four machines drawn and four verdicts forced. Each panel wires a domain (left, teal dots) into a codomain (right, ringed targets) with orange arrows. Top left: three inputs into four targets, arrows landing one per target — injective — but target 4 wears the dashed red ring of the unwired: not surjective. Top right: four inputs into two targets, both targets hit — surjective — with ×2 collision marks stamped above each: not injective. Bottom left: three into three, every target exactly one arrow: bijective, the perfect pairing. Bottom right: four into three with a collision and a miss together: neither. The footnotes carry the arrow readings: injective forbids arrows landing together, surjective forbids targets left unwired, bijective demands exactly one arrow per target — and the fourth panel is the honest default, both faults at once.',
      svg: dm105F1(
        'The arrow census: four function machines drawn as arrow panels — injective not surjective, surjective not injective, bijective, and neither',
        'Four panels in a two by two grid. Each panel shows input dots on the left wired by orange arrows to ringed targets on the right. Top left: three inputs each on their own target among four, target 4 dashed in red as unwired. Top right: four inputs into two targets, both hit, with red collision marks times two on each target. Bottom left: three inputs into three targets, one arrow each — the perfect pairing. Bottom right: four inputs into three targets with two arrows on target 1, two on target 3, and target 2 unwired. Footnotes state the three arrow readings and that the fourth panel fails both clauses at once.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the pinned dissection — three machines, each passing or failing its clauses, every number computed before the prose. Take f : ℤ → ℤ, f(x) = 2x, the doubling machine. INJECTIVE: assume f(a) = f(b) — that is, 2a = 2b — and cancel the 2 to conclude a = b; distinct inputs always land on distinct outputs, so the machine never folds. NOT SURJECTIVE: the target 3 is odd, and no integer x satisfies 2x = 3 — the equation’s solution x = 3/2 is rational, not integer, so it lives outside the domain and the target is unreachable. One unwired target is a witness, and the witness generalizes: −3, −1, 1, 3 — every odd integer — is missed, because the image of the doubling machine is the set of even integers alone, a proper subset of the declared codomain ℤ. Figure F2 draws the machine on a five-input window with every missed odd ringed.',
    },
    {
      kind: 'figure',
      caption: 'The doubling machine on a five-integer window, drawn input line to output line. Five inputs −2, −1, 0, 1, 2 (teal dots on the top line) throw their five arrows onto the even outputs −4, −2, 0, 2, 4 (orange dots on the bottom line) — distinct inputs onto distinct outputs, the injective shape made visible. The odd targets −3, −1, 1, 3 wear dashed red rings: no arrow lands on any of them, and the target 3 carries the witness sentence beneath — 3 is odd, and no integer x solves 2x = 3. The verdict lines stamp both clauses, and the footnotes price the asymmetry: five of nine codomain elements are hit, the image is the evens alone, and a single missed target suffices to fail the whole clause.',
      svg: dm105F2(
        'The doubling machine f of x equals 2x on a five-integer window: inputs on the top line, even outputs hit and odd targets missed on the bottom line',
        'Two horizontal green number lines. The top line has teal dots at −2, −1, 0, 1 and 2; orange arrows descend from each to the bottom line, landing on orange dots at −4, −2, 0, 2 and 4. The odd positions −3, −1, 1 and 3 on the bottom line carry dashed red rings with red labels, and a red annotation under the 3 states that no integer x solves 2x = 3. Verdict lines state that the machine is injective by cancellation but not surjective, the image being the even integers alone.',
      ),
    },
    {
      kind: 'para',
      text: 'Take the parity map p : {1, …, 6} → {0, 1}, p(x) = x mod 2 — the remainder when x is divided by 2, division with rest as Arithmetic and Number Systems built it. The roster runs p(1) = 1, p(2) = 0, p(3) = 1, p(4) = 0, p(5) = 1, p(6) = 0. SURJECTIVE: both targets occur as values — p(1) = 1 and p(2) = 0 — so nothing in the codomain is unwired. NOT INJECTIVE: p(1) = p(3) = 1 while 1 ≠ 3, and six arrows into two targets must double up somewhere — the collision is not bad luck but arithmetic, the pigeonhole counting law of the next section arriving one section early. The parity map is also the first computer-science machine of the lesson, the mod machine in its smallest costume; section six meets its bigger sibling at 17 mod 5 = 2 and finds hashing on the doorstep.',
    },
    {
      kind: 'para',
      text: 'Take f : ℤ → ℤ, f(x) = x + 1, the shift machine. INJECTIVE: f(a) = f(b) says a + 1 = b + 1, and cancelling the 1 gives a = b. SURJECTIVE: take any target y in ℤ and exhibit the input that reaches it — x = y − 1, since f(y − 1) = (y − 1) + 1 = y. Both clauses pass, so the machine is BIJECTIVE — and notice what the surjectivity check did that the doubling machine’s check could not: it SOLVED for the input, and the solution stayed inside ℤ because subtraction by 1 is as available in ℤ as addition by 1. That solvability is the undo in embryo — shift by 1 forward, shift by 1 back, f⁻¹(x) = x − 1 — and section four turns the embryo into a theorem proved in both directions.',
    },
    {
      kind: 'table',
      caption: 'The four-way classification census — every machine is exactly one of four things, and the four witnesses cover all four verdicts. Read the middle columns as the two arrow questions: may two arrows land together (injective says no), must every target be hit (surjective says yes). The fourth row, the squaring machine, fails both clauses at once — the fold 2² = (−2)² = 4 kills injectivity, the missed target 3 kills surjectivity — the NEITHER verdict that the fourth panel of Figure F1 draws.',
      head: ['machine', 'injective — arrows never land together?', 'surjective — every target hit?', 'verdict'],
      rows: [
        ['f(x) = 2x on ℤ', 'yes — 2a = 2b cancels to a = b', 'no — the odd target 3 is missed: 2x = 3 has no integer solution', 'injective, not surjective'],
        ['parity {1, …, 6} → {0, 1}', 'no — p(1) = p(3) = 1 with 1 ≠ 3', 'yes — p(1) = 1 and p(2) = 0, both values occur', 'surjective, not injective'],
        ['f(x) = x + 1 on ℤ', 'yes — cancel the 1', 'yes — x = y − 1 always solves', 'bijective — the perfect pairing'],
        ['f(x) = x² on ℤ', 'no — 2² = (−2)² = 4, a fold', 'no — 3 is nobody’s square', 'neither — a fold and a miss'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The codomain is part of the verdict',
      text: 'The doubling machine f(x) = 2x from ℤ to ℤ is not surjective — the target 3 is missed. The SAME formula, from ℤ to the set of even integers, IS bijective — every even target is hit, exactly once. Nothing about the arrows changed; the declared codomain changed, and with it the verdict. Surjectivity is a question about the machine AND its declared target asked together — is every element of THIS B a value? — and the examination register engineers exactly this: options that silently shrink or grow the codomain and hope you will not notice. Injectivity wears no such dependence: it asks only that arrows not land together, whatever the codomain happens to be. Price the asymmetry once, here: INJECTIVE is about the arrows alone; SURJECTIVE is about the arrows and the target together.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the three witnesses, classified by clause',
      steps: [
        'Machine f(x) = 2x on ℤ: injective — assume 2a = 2b and cancel the 2, forcing a = b, so no two inputs share an output. Not surjective — the target 3 is odd, and 2x = 3 has no integer solution (x = 3/2 is not in the domain), so the arrow census leaves 3 unwired.',
        'Machine p : {1, …, 6} → {0, 1}, p(x) = x mod 2: surjective — p(1) = 1 and p(2) = 0, so both elements of the codomain occur as values. Not injective — p(1) = p(3) = 1 with 1 ≠ 3, a collision the sizes force: six inputs, two targets.',
        'Machine f(x) = x + 1 on ℤ: bijective — injective because a + 1 = b + 1 cancels to a = b, and surjective because every target y is reached at x = y − 1, which is an integer whenever y is.',
        'Stamp the census: the three machines realize three different verdicts, and the fourth verdict (neither) already has its witness in the table — the squaring machine f(x) = x² on ℤ, which folds 2 and −2 onto 4 and misses the target 3.',
      ],
      answer: '2x on ℤ is injective but not surjective (the missed 3); the parity map is surjective but not injective (1 and 3 collide); x + 1 is bijective (both clauses pass); x² on ℤ is neither — the four-way census in four machines.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the finite cardinality laws                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Finite Cardinality Laws' },
    {
      kind: 'para',
      text: 'Fix two finite sets, |A| = m and |B| = n, and ask not WHICH machines join them but WHETHER ANY CAN. Three laws answer, and all three are consequences of a single counting principle so useful that chapter 4 devotes real ground to its depth — the pigeonhole principle proper, with its existence questions and its applications. This lesson needs only the counting law itself, the census form, stated here as a theorem and used three times in one derivation: once per law.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The pigeonhole counting law',
      text: 'If p pigeons roost in q holes, where q is at least 1, then some hole holds at least ⌈p/q⌉ pigeons — where ⌈x⌉ is the ceiling of x, the least integer at or above x, met in 1.1 at ⌈2.7⌉ = 3. Thus 4 pigeons in 3 holes force some hole to hold at least ⌈4/3⌉ = 2 pigeons, and 10 pigeons in 3 holes force some hole to hold at least ⌈10/3⌉ = 4. The counting idea: if every hole held strictly fewer than the bound — at most ⌈p/q⌉ − 1 each — the whole flock would fall short of p, a contradiction with the census. The deeper forms are chapter 4’s ground, named forward; this lesson runs the census form only.',
    },
    {
      kind: 'derivation',
      title: 'The three size laws, argued from the pigeonhole counting law',
      statement: 'Claim: for finite sets with |A| = m and |B| = n — an injection A → B can exist only if m ≤ n; a surjection A → B can exist only if m ≥ n; a bijection A ↔ B can exist only if m = n.',
      steps: [
        {
          label: 'Injections need m ≤ n',
          formula: 'm > n \\;\\Longrightarrow\\; \\left\\lceil \\frac{m}{n} \\right\\rceil \\ge 2',
          explanation: 'An injective f sends its m inputs as m arrows into the n targets of B, no two arrows on one target. But if m > n then ⌈m/n⌉ ≥ 2 — some target receives at least two arrows, the pinned miniature being 4 pigeons in 3 holes with ⌈4/3⌉ = 2 — and two arrows on one target are exactly the collision that injectivity forbids. So m ≤ n is forced. Witness of failure: no injection from {1, 2, 3, 4} to {1, 2, 3} exists — 4 inputs, 3 targets, a collision guaranteed by the census.',
        },
        {
          label: 'Surjections need m ≥ n',
          formula: 'm \\text{ arrows} \\;\\text{must cover}\\; n \\text{ targets, one arrow per input}',
          explanation: 'A surjective f must land at least one arrow on EACH of the n targets. But a function sends each input to exactly one target, so the m inputs supply exactly m arrows — and one arrow cannot cover two targets. Covering n targets with m arrows forces m ≥ n. Witness: the parity map of section one is legal because 6 ≥ 2; a map {0, 1} → {1, …, 6} can never be surjective — 2 arrows cannot cover 6 targets.',
        },
        {
          label: 'Bijections need m = n',
          formula: 'm \\le n \\;\\text{ and }\\; m \\ge n \\;\\Longrightarrow\\; m = n',
          explanation: 'A bijection is injective AND surjective, so both laws bind at once, and together they clamp m = n. The converse — that m = n makes bijections POSSIBLE — is a different and deeper statement, a counting statement: section five exhibits n! of them for every n, the permutations of the set.',
        },
        {
          label: 'Run the pinned bounds',
          formula: '\\left\\lceil \\frac{4}{3} \\right\\rceil = 2, \\qquad \\left\\lceil \\frac{10}{3} \\right\\rceil = 4',
          explanation: 'The two engine-pinned registers of the law: four pigeons in three holes — some hole holds at least 2; ten pigeons in three holes — some hole holds at least 4. The first is the classic pigeonhole principle in its smallest costume; the second shows the guaranteed load GROW with crowding — the bound tracks the census, not the mere existence of a collision.',
        },
      ],
      result: 'Injections A → B exist only for m ≤ n; surjections only for m ≥ n; bijections only for m = n — all three laws forced by the pigeonhole counting law at the pinned registers ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4.',
    },
    {
      kind: 'table',
      caption: 'The size laws — what each machine demands of the sets it joins. Read the last column as the census refusing the machine, not the machine misbehaving: when the law is broken, the arithmetic itself guarantees a fault — a forced collision for the injection, an uncoverable target for the surjection. The bijection row is the pivot of the whole chapter: m = n is the gate through which every same-size argument must pass, and section five will say how many machines pass it — n!, six for a three-set.',
      head: ['the machine', 'needs', 'forced by', 'the witness that fails'],
      rows: [
        ['an injection A → B', 'm ≤ n', '⌈m/n⌉ ≥ 2 once m > n — a forced collision', '4 inputs into 3 targets: ⌈4/3⌉ = 2 arrows must meet'],
        ['a surjection A → B', 'm ≥ n', 'each of the n targets must receive an arrow', '2 inputs cannot cover 6 targets'],
        ['a bijection A ↔ B', 'm = n', 'both laws at once clamp the sizes equal', 'the 3-set ↔ 3-set pairing — and 3! = 6 of them exist'],
      ],
    },
    {
      kind: 'para',
      text: 'The bijection row earns the honest definition it has been waiting for. Two sets are said to have the SAME SIZE if some bijection joins them — finite or infinite. For finite sets the definition agrees with ordinary counting, because the size laws clamp m = n; but the definition itself never mentions counting, and that is Cantor’s door. Behind it: the even integers carry a bijection from ℤ itself — match every integer n with its double 2n, a matching that is injective (2a = 2b cancels to a = b) and, read onto the evens, surjective (every even integer is somebody’s double) — so ℤ and its proper subset of evens are the SAME SIZE, a thing no finite set can ever do with a proper subset. The rationals turn out countable, the reals strictly bigger than the integers, and the whole corridor of facts belongs to Set Theory, named forward and not entered here. What this lesson keeps is the finite discipline: same size means a bijection exists, and the counting census of section five says how many.',
    },

    /* -------------------------------------------------------------- */
    /* 3. composition                                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Composition' },
    {
      kind: 'para',
      text: 'Advanced Algebra wired machines output-to-input — Composition Machines in Series ran the chain and taught the reading. This section makes the wiring statutory and prices its two governing facts. Composition is HOW machines combine; the two facts are that the combination is associative but NOT commutative — the bracket may move, the order may not — and both facts carry engine-pinned witnesses, one at 27 = 27 and one at 16 against 10.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Composition of functions',
      text: 'Let f : A → B and g : B → C be functions whose socket fits — the codomain of f inside the domain of g, so that every output of f is a legal input of g. The composition g∘f is the function from A to C defined by (g∘f)(x) = g(f(x)) for every x in A. Thus g∘f is the series machine: x enters f, the value f(x) feeds g, and g(f(x)) comes out the far end. Read the symbol RIGHT TO LEFT — the machine written nearest the input runs first: g∘f means f first, then g.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chaining law',
      text: 'The composition g∘f is defined exactly when the outputs of f fit the inputs of g — the domain of g must contain the declared codomain of f. When the chain is legal, dom(g∘f) = dom(f) and the codomain of g∘f is the codomain of g: the series machine forgets the middle set. Thus f : ℤ → ℤ and g(x) = x² chain into g∘f : ℤ → ℤ without ceremony; but a machine h whose inputs are words cannot accept f’s integer outputs at all — the socket must fit, and the examination register tests the fit as often as the arithmetic. The chaining law is why typed pipelines work: each machine declares what it accepts, and the declarations do the compatibility check before any value flows.',
    },
    {
      kind: 'figure',
      caption: 'The series machine at x = 3, both orders wired and priced. Order one, g∘f — read the symbol right to left, so f runs first: the input 3 becomes f(3) = 3 + 1 = 4, then g squares the value, g(4) = 4² = 16, the amber badge on the top row. Order two, f∘g — g runs first: g(3) = 3² = 9, then f adds 1, f(9) = 9 + 1 = 10, the red badge on the bottom row. The same two machines, the same input, two different answers: 16 against 10 — the priced witness that composition is not commutative, and the register the examination reuses as its most reliable trap.',
      svg: dm105F3(
        'The series machine at x equals 3: g after f gives 16 while f after g gives 10, two orders, two answers',
        'Two chip rows. The top row runs the value 3 through f plus one to 4, then g square to 16, with an amber badge 16 and the formula g of 3 equals 16. The bottom row runs 3 through g square to 9, then f plus one to 10, with a red badge 10 and the formula f of 3 equals 10. A red verdict states that the order is part of the machine and composition is not commutative.',
      ),
    },
    {
      kind: 'para',
      text: 'Pin the non-commutativity at once, because it is the fact most often priced in examinations. Take f(x) = x + 1 and g(x) = x² on ℤ and feed both orders the same input 3. Order one, g∘f: f runs first — f(3) = 3 + 1 = 4 — and g squares the value: g(4) = 4² = 16. Order two, f∘g: g runs first — g(3) = 3² = 9 — and f adds 1: f(9) = 9 + 1 = 10. One line each: g∘f(3) = (3 + 1)² = 16, while f∘g(3) = 3² + 1 = 10. The same two machines, the same input, two answers: 16 against 10. Composition is NOT commutative — g∘f and f∘g are simply different machines in general — and the 16-versus-10 register is the priced witness this lesson reuses in the quiz, the exercises and the exam callout alike. What IS true is subtler and more useful: the bracket may move.',
    },
    {
      kind: 'derivation',
      title: 'Associativity — the bracket may move',
      statement: 'Claim: for composable machines, (h∘g)∘f = h∘(g∘f) — the bracketing may move, and the chain runs the same. Pinned on f(x) = x + 1, g(x) = x², h(x) = 3x at the input 2: both bracketings land at 27.',
      steps: [
        {
          label: 'Run the chain 2 → 3 → 9 → 27',
          formula: 'f(2) = 3, \\qquad g(3) = 9, \\qquad h(9) = 27',
          explanation: 'f adds 1, so 2 becomes 3; g squares, so 3 becomes 9; h triples, so 9 becomes 27. The chain itself is unambiguous — one input, three machines in series, one output.',
        },
        {
          label: 'Bracket the last two',
          formula: '((h \\circ g) \\circ f)(2) = (h \\circ g)(f(2)) = (h \\circ g)(3) = h(g(3)) = h(9) = 27',
          explanation: 'Bracketing (h∘g) treats the pair g-then-h as one composite machine and runs f before it: 2 enters, f delivers 3, the composite squares then triples: 3 → 9 → 27.',
        },
        {
          label: 'Bracket the first two',
          formula: '(h \\circ (g \\circ f))(2) = h((g \\circ f)(2)) = h(g(f(2))) = h(g(3)) = h(9) = 27',
          explanation: 'Bracketing (g∘f) treats the pair f-then-g as one composite machine and runs h after it: the composite takes 2 to 9, then h triples: 9 → 27.',
        },
        {
          label: 'Agree, always',
          formula: 'h(g(f(x))) \\;\\text{ both ways, every } x',
          explanation: 'Both bracketings unwind to the same nested evaluation h(g(f(x))) — there is only one chain, and brackets only say where you point at it. The argument never used the input 2, so it holds everywhere: 27 = 27 is the pinned witness of a universal law.',
        },
      ],
      result: '(h∘g)∘f = h∘(g∘f), pinned at 27 = 27 on the chain 2 → 3 → 9 → 27 — composition is associative, and brackets may be dropped from any chain.',
    },
    {
      kind: 'figure',
      caption: 'Associativity drawn as one chain under two brackets. The chips run 2 → 3 → 9 → 27: f adds 1 (2 becomes 3), g squares (3 becomes 9), h triples (9 becomes 27), the amber badge stamping the output 27. Below the chain, two brackets: the first spans the LAST two machines — (h∘g)∘f, evaluating (h∘g)(3) = h(9) = 27; the second spans the FIRST two — h∘(g∘f), evaluating h((g∘f)(2)) = h(9) = 27. Both bracketings land at 27, and the verdict is the law: the bracket may move, the chain cannot tell — associativity lets the working mathematician write h∘g∘f with no brackets at all.',
      svg: dm105F4(
        'Associativity: the chain 2 to 3 to 9 to 27 under both bracketings, each landing at 27',
        'A chip chain 2, 3, 9, 27 joined by orange arrows labelled f plus one, g square and h times three, with an amber badge 27. Two brackets below: one spanning the last two machines labelled h after g after f, one spanning the first two labelled h after g after f the other bracketing. Both evaluation lines end at 27, and a verdict states that both bracketings land at 27 and the bracket may move.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The order is not decoration',
      text: 'The examination’s most reliable machine on this material quotes the right arithmetic in the wrong order: it offers 10 for (g∘f)(3) or 16 for (f∘g)(3), and both numbers are honest outputs of the WRONG machine. Discipline: read the composition symbol RIGHT TO LEFT — the machine nearest the input runs first — and evaluate at the input before touching any formula. (g∘f)(3) = g(f(3)) = g(3 + 1) = g(4) = 4² = 16, while (f∘g)(3) = f(g(3)) = f(3²) = f(9) = 9 + 1 = 10. No property of the individual machines rescues the wrong order — 16 ≠ 10 is the register, and the register is the answer.',
    },
    {
      kind: 'para',
      text: 'Together the two facts give series machines their algebra: FREE BRACKETS, PRICED ORDER. Associativity means the unbracketed chain h∘g∘f is meaningful — Figure F4’s chain is one machine whichever bracket you point at. Non-commutativity means the order in that chain is load-bearing — swap two machines and you have built a different machine, 16 versus 10. The next section asks the question composition sets up: when can a chain be run BACKWARDS — and the answer will price the order a second time, because running a chain backwards reverses it.',
    },

    /* -------------------------------------------------------------- */
    /* 4. inverses                                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Inverses' },
    {
      kind: 'para',
      text: 'Inverse Functions: The Machine Undone asked when a machine can be run backwards, and the answer arrived as a fact about the arrow census. This section states that fact as a theorem and proves it in BOTH directions — the only kind of proof an if-and-only-if deserves — then runs the undo on the pinned registers, including the one law every working scientist uses weekly: undoing a chain means reversing it, the socks-and-shoes law. The vocabulary first, one clause and one law.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Inverse functions',
      text: 'Let f : A → B. A function g : B → A is said to be an inverse of f if g(f(x)) = x for every x in A AND f(g(y)) = y for every y in B. Thus an inverse undoes f in both directions: run f then g and the input returns; run g then f and the target returns. When an inverse exists it is unique — two machines cannot both undo f — and it is written f⁻¹, with the round-trip laws f⁻¹∘f = id_A and f∘f⁻¹ = id_B, where id is the identity machine that changes nothing. The superscript in f⁻¹ is a label, never an exponent: it names a different machine, the undo.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The existence law',
      text: 'A function f : A → B has an inverse f⁻¹ : B → A if and only if f is bijective. Both directions carry their own argument. DIRECTION ONE — an inverse forces bijective. Suppose g = f⁻¹ exists. Injective: if f(a) = f(a′), apply f⁻¹ to both sides; the round-trip laws give f⁻¹(f(a)) = a and f⁻¹(f(a′)) = a′, and equal arguments give equal values, so a = a′ — no fold. Surjective: given any b in B, the input a = f⁻¹(b) maps onto it, since f(a) = f(f⁻¹(b)) = b — every target hit. DIRECTION TWO — bijective forces an inverse. Define the candidate undo by the pairing itself: for each b in B, let g(b) be THE a with f(a) = b. Surjectivity of f guarantees such an a EXISTS (every b is a value); injectivity guarantees it is UNIQUE (no two candidates) — and existence plus uniqueness is exactly the definition of a function, so g is a function, and it is f⁻¹. Thus the bijection IS the pairing read backwards.',
    },
    {
      kind: 'equation',
      latex: 'f^{-1} : B \\to A \\text{ exists} \\;\\Longleftrightarrow\\; f \\text{ is bijective} \\tag{1.1}',
      note: 'The existence law. Both halves are needed and each clause of bijectivity supplies one: surjectivity makes the undo total (every target has something to return to), injectivity makes it single-valued (no target has two candidates). Half a bijection gives half an undo — the two failure witnesses of section one price exactly this: the missed 3 kills totality, the parity collision kills single-valuedness.',
    },
    {
      kind: 'para',
      text: 'Run the law on the three machines of section one. The shift x + 1 on ℤ is undone by x − 1, both round trips closing: (x + 1) − 1 = x and (y − 1) + 1 = y — bijective, so an inverse exists, and the surjectivity exhibit x = y − 1 already WAS the inverse in disguise. The doubling machine 2x on ℤ cannot be undone: the missed target 3 has no pre-image, so any would-be f⁻¹ has nothing to return at 3 — the undo fails TOTALITY, exactly as the existence law predicts, because the machine is not surjective. The parity map fails the other way: the collision p(1) = p(3) = 1 means an undo would have to return TWO answers at the value 1 — the undo fails SINGLE-VALUEDNESS, because the machine is not injective. The symmetry is now visible on the arrows: surjectivity IS totality of the undo, injectivity IS single-valuedness of the undo — the definition of a function, read on the reversed arrows.',
    },
    {
      kind: 'figure',
      caption: 'The undo drawn as opposing arrows, both panels closing their loops. Left: the shift machine on a number line — f : x + 3 carries 4 to 7 (orange arrow above the line), and f⁻¹ : x − 3 carries 7 back to 4 (teal arrow below), the round trip 4 ↦ 7 ↦ 4 returning the input. Right: the socks-and-shoes register — the forward machine g∘f = 5x + 15 carries 8 to 55 (orange, above), and the undo (g∘f)⁻¹ = (x − 15)/5 carries 55 back to 8 (teal, below), with both checks written in: 55/5 − 3 = 8 and 5·8 + 15 = 55. The footnotes carry the law: the loop must close in BOTH directions, and only bijections can be undone at all.',
      svg: dm105F5(
        'The inverse undo: the shift x plus 3 against x minus 3 as opposing arrows on a number line, and the register 5x plus 15 against x minus 15 over 5 crossing between 55 and 8',
        'Two panels. The left panel shows a green number line with dots at 4 and 7; an orange arrow above the line labelled f plus 3 goes from 4 to 7, and a teal arrow below labelled f inverse minus 3 returns from 7 to 4, with a note that the round trip returns the input. The right panel shows chips 8 and 55 joined by an orange arrow above labelled g after f is 5x plus 15 and a teal arrow below labelled the inverse is x minus 15 over 5, with the checks 55 over 5 minus 3 equals 8 and 5 times 8 plus 15 equals 55. Footnotes state that the loop must close in both directions and only bijections can be undone.',
      ),
    },
    {
      kind: 'para',
      text: 'SOCKS AND SHOES. Dress the feet: socks first, then shoes — f(x) = x + 3 then g(x) = 5x, the series machine computed as (g∘f)(x) = g(x + 3) = 5(x + 3) = 5x + 15. Undress: the shoes must come off first — the last machine on is the first machine off — so the undo of g∘f is f⁻¹∘g⁻¹: divide by 5 BEFORE subtracting 3, giving (x − 15)/5. The derivation runs the law on the pinned register and checks it twice, once at 55 and once around.',
    },
    {
      kind: 'derivation',
      title: 'The socks-and-shoes law',
      statement: 'Claim: (g∘f)⁻¹ = f⁻¹∘g⁻¹ whenever g∘f and both individual inverses exist — the order of the undo reverses. Pinned on f(x) = x + 3, g(x) = 5x: g∘f is 5x + 15, its inverse is (x − 15)/5, and at 55 the undo returns 8.',
      steps: [
        {
          label: 'Compose forward',
          formula: '(g \\circ f)(x) = g(x + 3) = 5(x + 3) = 5x + 15',
          explanation: 'Socks then shoes: add 3, then multiply by 5 — distributing gives 5(x + 3) = 5x + 15, the pinned forward machine of the register.',
        },
        {
          label: 'Undo in reverse order',
          formula: '((g \\circ f)^{-1})(x) = f^{-1}(g^{-1}(x)) = \\frac{x}{5} - 3 = \\frac{x - 15}{5}',
          explanation: 'Shoes off first: g⁻¹ divides by 5, giving x/5; then socks off: f⁻¹ subtracts 3, giving x/5 − 3 — which is (x − 15)/5 written in one fraction. The undo reads its machines in the OPPOSITE order to the forward chain.',
        },
        {
          label: 'Check at the register 55',
          formula: 'g^{-1}(55) = \\frac{55}{5} = 11, \\qquad f^{-1}(11) = 11 - 3 = 8',
          explanation: 'Run the undo at 55: divide by 5 — 55/5 = 11 — then subtract 3 — 11 − 3 = 8. The undo machine returns 8, exactly the pinned register 55/5 − 3 = 8.',
        },
        {
          label: 'Close the loop forward',
          formula: '(g \\circ f)(8) = 5 \\cdot 8 + 15 = 55',
          explanation: 'And forward again: 5·8 + 15 = 55 — the round trip closes, 8 ↦ 55 ↦ 8, both directions verified on the same numbers.',
        },
        {
          label: 'Why the order must reverse',
          formula: '(f^{-1} \\circ g^{-1}) \\circ (g \\circ f) = f^{-1} \\circ (g^{-1} \\circ g) \\circ f = f^{-1} \\circ \\mathrm{id} \\circ f = \\mathrm{id}',
          explanation: 'A one-line chase using associativity: the undo wired in reverse cancels the forward chain machine by machine from the inside out — the algebra behind the dresser’s rule that the last thing on is the first thing off.',
        },
      ],
      result: '(g∘f)⁻¹ = f⁻¹∘g⁻¹ — the socks-and-shoes law, pinned on the register 5x + 15 undone by (x − 15)/5, with 55 ↦ 8 and back 8 ↦ 55 by 5·8 + 15 = 55.',
    },
    {
      kind: 'figure',
      caption: 'The socks-and-shoes order swap, forward against backward. Forward row: the input 8 takes socks f : +3 to 11, then shoes g : ×5 to 55 — the machine 5x + 15. Backward row: the undo starts at 55, takes the shoes off FIRST — g⁻¹ : ÷5, giving 55/5 = 11 — then the socks off LAST — f⁻¹ : −3, giving 11 − 3 = 8 — the machine (x − 15)/5. The red annotation between the rows names the law — the order REVERSES, the last machine on is the first machine off — and the footnote prices the wrong order: subtracting 3 before dividing by 5 gives (55 − 3)/5 = 10.4, not even an integer, against the right order’s 8.',
      svg: dm105F6(
        'Socks and shoes: the forward chain 8 to 11 to 55 by plus three then times five, and the backward chain 55 to 11 to 8 by divide five then minus three — the undo reverses the order',
        'Two chip rows. The forward row runs 8 through f plus three labelled socks on to 11, then g times five labelled shoes on to 55, the machine 5x plus 15. A red annotation between the rows states that the order reverses, the last machine on being the first machine off. The backward row runs 55 through g inverse divide five labelled shoes off first to 11, then f inverse minus three labelled socks off last to 8, the machine x minus 15 over 5. Register lines give 55 over 5 minus 3 equals 8 and 5 times 8 plus 15 equals 55, and a footnote prices the wrong order at 10.4.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — which machines can be undone?',
      steps: [
        'Machine f(x) = 2x on ℤ: NO inverse — the target 3 is missed (no integer x with 2x = 3), so any undo fails totality at 3. The existence law refuses it: not surjective, hence not bijective.',
        'Machine p : {1, …, 6} → {0, 1}, p(x) = x mod 2: NO inverse — the collision p(1) = p(3) = 1 forces an undo to return two answers at the value 1, failing single-valuedness. The law refuses it: not injective.',
        'Machine f(x) = x + 1 on ℤ: YES — bijective, so f⁻¹(x) = x − 1 exists, both round trips closing: (x + 1) − 1 = x and (y − 1) + 1 = y.',
        'Read the refusals through the law: the missed 3 kills totality of the undo; the parity collision kills single-valuedness — injective and surjective are exactly the two clauses an undo needs to be a function.',
      ],
      answer: '2x on ℤ — no inverse (the missed 3); the parity map — no inverse (the collision); x + 1 — inverse f⁻¹(x) = x − 1, both round trips closing: the existence law decides all three.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the counting census                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Counting Census' },
    {
      kind: 'para',
      text: 'Now the questions this lesson was built for. Given |A| = m and |B| = n — HOW MANY machines A → B exist? How many injective ones? How many bijective? The first answer was already banked in 1.3 at the smallest honest witness: the functions from {a, b, c} to {0, 1} were counted by the chain of choices 2·2·2 = 2³ = 8, each machine a bit string — the census this book keeps meeting, and will meet once more in 1.6. The general law is one symbol, and its argument is the count-by-construction craft that 1.3 named: build one machine choice by choice and multiply.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The function census',
      text: 'For finite sets with |A| = m and |B| = n, the number of functions from A to B is nᵐ. The argument: build a machine input by input — each of the m inputs independently picks its target among the n elements of B, and independent choices MULTIPLY. Thus a 3-set into a 4-set admits 4³ = 64 machines — four ways, three times, 4·4·4 — and into a 2-set, 2³ = 8, the bit-string census of 1.3 recalled. Note what the census does NOT require: no size condition at all — functions A → B exist for every m and n, the constant machines among them, so the function census never vanishes.',
    },
    {
      kind: 'para',
      text: 'Forbid reuse and the census falls. An INJECTIVE machine must spend a fresh target on every input: the first input chooses among all n targets; the second arrives with one target burned — n − 1 remain; the third with two burned — n − 2; the m-th input arrives with m − 1 targets burned and n − m + 1 open. The falling chain n(n−1)(n−2)⋯(n−m+1) is the count, and it equals the factorial quotient n!/(n−m)! because the tail of the factorial cancels. Pinned: injections from a 3-set into a 5-set number 5·4·3 = 60 = 5!/2! — five choices, then four, then three, and 120/2 = 60 in factorial dress. The falling chain also prices the size law: once m exceeds n, the chain reaches a zero factor and the census itself declares the count zero — no injection exists, exactly as section two argued by pigeonhole. The algebra and the census audit each other.',
    },
    {
      kind: 'para',
      text: 'Match the sizes and the falling chain runs all the way to the floor: bijections between two n-sets number n(n−1)⋯2·1 = n!, and a bijection from a set to ITSELF is called a permutation. Pinned: a 3-set carries 3! = 6 bijections — the six arrangements 123, 132, 213, 231, 312, 321, every one a perfect pairing, all six listed, none repeated. The factorial ladder starts 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120 — and 5!/2! = 120/2 = 60 already met above as the injection register. Figure F7 sets the three registers side by side, one dot per machine; Figure F8 draws the six permutations as a lattice of swaps down from the identity 123.',
    },
    {
      kind: 'figure',
      caption: 'The counting census as three register cards, every dot a machine, drawn by code from the arithmetic. Card one: ALL FUNCTIONS from a 3-set to a 4-set — the law nᵐ, the register 4³ = 64, an 8-by-8 grid of dots. Card two: INJECTIONS from a 3-set to a 5-set — the falling chain law 5·4·3 = 5!/2!, the register 60, a 10-by-6 grid. Card three: BIJECTIONS of a 3-set — the law n!, the register 3! = 6, six dots for the six permutations. The footnotes carry the shape common to all three: choices that multiply, with the falling chain the no-reuse version and nᵐ and the factorial its run to the floor.',
      svg: dm105F7(
        'The counting census as register cards: 64 functions from a 3-set to a 4-set, 60 injections from a 3-set to a 5-set, and 6 bijections of a 3-set, each drawn as one dot per machine',
        'Three white cards side by side. The first, labelled all functions, 3-set to 4-set, law n to the m equals 4 cubed, carries an amber badge 64 and an eight by eight grid of teal dots. The second, injections, 3-set to 5-set, law 5 times 4 times 3 equals 5 factorial over 2 factorial, carries a badge 60 and a ten by six grid. The third, bijections of a 3-set, law n factorial equals 3 factorial, carries a badge 6 and six dots in a row. Footnotes state that the three censuses share one shape, choices that multiply, and that every dot is a machine.',
      ),
    },
    {
      kind: 'figure',
      caption: 'The permutation lattice: the six bijections of {1, 2, 3} wired by swaps down from the identity. The identity 123 sits at the top (amber); one swap away (level 1) sit 132, 213 and 321; two swaps away (level 2) sit 312 and 231. Every edge is coloured by the swap it performs — teal for swapping positions 1 and 2, orange for 2 and 3, red for 1 and 3 — and the legend decodes the colours. The verdict line stamps the census: 3·2·1 = 3! = 6 bijections, the arrangements 123, 132, 213, 231, 312, 321, each exactly once — the falling chain of the injection census run to the floor.',
      svg: dm105F8(
        'The permutation lattice: the six bijections of the set 1, 2, 3 as swap-coloured edges down from the identity 123 — 132, 213 and 321 at one swap, 312 and 231 at two',
        'A lattice of chips. At the top the amber chip 123, labelled level zero the identity. Below it at level one, chips 132, 213 and 321; below those at level two, chips 312 and 231. Edges are coloured by the swap they perform: teal for swapping positions one and two, orange for two and three, red for one and three, decoded by a legend. A verdict line states 3 times 2 times 1 equals 3 factorial equals 6 bijections, listing 123, 132, 213, 231, 312 and 321, with an amber badge 6.',
      ),
    },
    {
      kind: 'para',
      text: 'And the SURJECTIONS? The honest answer: no one-line closed form at this stage of the book. The count is computed by inclusion–exclusion — the subtraction craft 1.3 previewed on the 40-student census, 22 + 18 − 9 = 31 — and chapter 4 builds that machinery properly; named forward, not ducked. What this lesson can already do is the smallest honest case, a 2-set onto a 2-set, and the algorithm below does it by brute force: of the four functions, the two constant maps each miss a target, so the surjection count is 4 − 2 = 2 — and both of those are the bijections, since 2 = 2 leaves no room for a surjection that is not also an injection. The full surjection register, like the generalized pigeonhole, is chapter 4’s ground.',
    },
    {
      kind: 'algorithm',
      title: 'ENUMERATE-MACHINES — the full census of a 2-set → 2-set',
      lines: [
        { code: 'ENUMERATE-MACHINES(A = {a₁, a₂}, B = {0, 1}):', note: 'the smallest honest census: every function A → B, printed, classified, counted' },
        { code: '  count ← 0', note: 'the census register starts at zero' },
        { code: '  for t₁ in B do', note: 'CHOICE 1 — the input a₁ picks its target t₁, two ways' },
        { code: '    for t₂ in B do', note: 'CHOICE 2 — the input a₂ picks independently, the same two ways' },
        { code: '      count ← count + 1', note: 'a machine is born: the pair (t₁, t₂) IS a function, total and single-valued by construction' },
        { code: '      print [a₁ ↦ t₁, a₂ ↦ t₂]', note: 'the roster, in bit-string dress: 00, 01, 10, 11 — the 2² = 4 machines' },
        { code: '      if t₁ = t₂ then print “collision — not injective”', note: 'both inputs on one target: the fold that kills injectivity' },
        { code: '      if t₁ ≠ t₂ then print “injective — and surjective, hence bijective”', note: 'distinct targets cover all of B when both sets have size 2: the perfect pairing' },
        { code: '  print count', note: 'the census closes: 2 × 2 = 2² = 4 machines — 2 bijections, 2 that are neither' },
      ],
      note: 'Termination: two nested loops over a two-element set — 2·2 = 4 iterations, then it stops. The run confirms the law nᵐ at m = n = 2 and exhibits the four machines as bit strings, the same strings that named the subsets in 1.3 and return in 1.6 as the power set of a two-element set. Brute force is honest at this size; the falling chain and the factorial are what keep the counting honest at every size, because enumeration dies of crowding while the laws do not.',
    },
    {
      kind: 'table',
      caption: 'The counting census registers, all engine-pinned. Read the rows as one law sharpening into the next: the free census nᵐ, the no-reuse falling chain, the perfect pairing n!, and — named forward, not derived here — the onto count that needs chapter 4’s inclusion–exclusion. The registers column carries the numbers every examination quotes; the read column carries the argument in one line each.',
      head: ['the census', 'the law', 'the pinned register', 'the read'],
      rows: [
        ['all functions, 3-set → 4-set', 'nᵐ', '4³ = 64', 'each of 3 inputs picks among 4 targets, independently'],
        ['injections, 3-set → 5-set', 'n(n−1)⋯(n−m+1) = n!/(n−m)!', '5·4·3 = 60 = 5!/2!', 'targets burn as they are used — the chain falls'],
        ['bijections of a 3-set', 'n!', '3! = 6', '123, 132, 213, 231, 312, 321 — the permutations'],
        ['surjections, m-set onto an n-set', 'inclusion–exclusion — chapter 4', '2 onto 2: 4 − 2 = 2', 'named forward; the smallest case enumerated by the algorithm'],
      ],
    },
    {
      kind: 'para',
      text: 'The census and the size laws now audit each other, and the audit closes. The function census nᵐ never vanishes — machines always exist, the constant ones need no size condition. The injection census n!/(n−m)! vanishes exactly when m > n, because the falling chain reaches a zero factor — the algebra agreeing with the pigeonhole, section two’s law re-derived by arithmetic. The bijection census n! lives exactly when the sizes match — m = n, the counting shadow of the size law. Every function is now a census object, counted before it is built — and the next section walks the whole census out the computer-science door.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the CS doorstep                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The CS Doorstep: Mod, Hashing and the Register' },
    {
      kind: 'para',
      text: 'The machine vocabulary of this lesson is the working vocabulary of computer science, and one machine above all earns its keep daily: the remainder machine. Define x mod n — read x modulo n — as the remainder when x is divided by n: division with rest, the craft Arithmetic and Number Systems built in Division with Rest: The Division Algorithm, writes x = qn + r with 0 ≤ r < n, and x mod n names the rest r. As a function, mod n : ℤ → {0, 1, …, n − 1} is the canonical SURJECTION machine: surjective, because every remainder r occurs as a value — the input r itself maps to r — and never injective on any interesting domain, because 12 and 17 both map to 2 once n = 5. Pinned at n = 5: 17 mod 5 = 2. The machine compresses the infinite integer line onto five targets — a many-to-one covering, the surjective shape drawn in the second panel of Figure F1 — and the compression is not loss but ADDRESSING: every integer is filed under its rest.',
    },
    {
      kind: 'equation',
      latex: '17 \\bmod 5 = 2, \\qquad (17 + 8) \\bmod 5 = 25 \\bmod 5 = 0 = (2 + 3) \\bmod 5 \\tag{1.2}',
      note: 'The addition law: (a + b) mod n = ((a mod n) + (b mod n)) mod n — reduce first, add the residues, reduce again. 17 mod 5 = 2 and 8 mod 5 = 3, so (17 + 8) mod 5 = (2 + 3) mod 5 = 5 mod 5 = 0: the same answer arrives without ever forming 25. The law lets remainder arithmetic run piecewise — the ground of modular arithmetic, chapter 5’s bridge, named forward.',
    },
    {
      kind: 'para',
      text: 'Hashing is the surjection machine at work. A hash table with n buckets files each key k under the address h(k) = k mod n — five buckets, say, so the key 17 files under 17 mod 5 = 2, its home forever; and the addition law guarantees the address arithmetic can be run piecewise on a key’s parts. The pigeonhole counting law guarantees the collisions: six keys into five buckets force some bucket to hold at least ⌈6/5⌉ = 2 keys — no hash function can be injective when the keys outnumber the buckets, because an injection needs m ≤ n and 6 > 5. Collisions are not a bug; they are a census fact, known before any code is written, and the data-structures course builds chaining and open addressing precisely because the counting law forbids the collision-free hash. This is the discrete viewpoint earning its keep: the census question HOW MANY answered first, shaping the design of every hash table ever shipped. The full theory of remainders — the congruence relation, the arithmetic of residues — is chapter 5’s bridge, number theory’s ground, named forward and not entered.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The register: GATE CS and the university course',
      text: '(1) COMPOSITION EVALUATION: given f(x) = x + 1 and g(x) = x², the register asks for (g∘f)(3) and (f∘g)(3) — 16 and 10 — and engineers its distractors by quoting each machine’s honest output for the wrong order: read right to left or lose the number. (2) INVERSE EXISTENCE: the answer is the if-and-only-if law — an inverse exists exactly when f is bijective; options offering injective-only (the missed 3 kills 2x) or surjective-only (the collision kills the parity map) quote half a law. (3) THE COUNTING REGISTERS: functions 3-set → 4-set 4³ = 64, injections 3-set → 5-set 5·4·3 = 60 = 5!/2!, bijections of a 3-set 3! = 6 — the distractors swap registers (6 for the function count, 64 for the injections) or run the census upside down (3⁴ = 81, choosing per target instead of per input). The university course asks the same mathematics with working shown; GATE CS asks it in multiple-choice costume; the exam-style items in the ladder below are engineered illustrations in that register, never real past-paper questions.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the register run, three questions',
      steps: [
        'Question one (composition evaluation): f(x) = x + 1, g(x) = x², h(x) = 3x; evaluate h(g(f(2))). Read right to left: f(2) = 3, g(3) = 9, h(9) = 27 — the chain 2 → 3 → 9 → 27, answer 27.',
        'Question two (inverse existence): which of 2x, x + 1, x² on ℤ has an inverse ℤ → ℤ? Only x + 1, by the existence law — bijective; 2x misses the 3 (the undo would not be total), x² folds 2 and −2 (the undo would not be single-valued): the answer is f⁻¹(x) = x − 1.',
        'Question three (the counting registers): functions from a 3-set to a 4-set — 4³ = 64; injections from a 3-set to a 5-set — 5·4·3 = 60; bijections of a 3-set — 3! = 6; each census by its own law, the registers never interchangeable.',
      ],
      answer: 'h(g(f(2))) = 27 on the chain 2 → 3 → 9 → 27; only x + 1, with f⁻¹(x) = x − 1; and the registers 64, 60, 6 — three laws, three numbers.',
    },
    {
      kind: 'para',
      text: 'And the arc, named once so the chapter’s shape is never a surprise: lesson 1.6 closes it with the product and power-set machines — the Cartesian product, where ordered pairs multiply |A × B| = |A|·|B|, and the power set, whose census |P(S)| = 2ⁿ pairs off with the bit strings of 1.1 and the 2³ = 8 machine census recalled here: the same eight objects wearing their third costume — functions, bit strings, subsets — with bijections doing the pairing. The toolkit is now assembled — sets from 1.3, logic from 1.2, proof from 1.4, machines from here — and 1.6 spends it on the last two structures before the counting chapters begin. The toll below is this lesson’s: five quiz questions, fifteen exercises, six levels, every number engine-pinned.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [4, 0, 3, 1, 4] — PINNED, exact 40314)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Classify f : ℤ → ℤ, f(x) = 2x, on both clauses of the machine census.',
          options: [
            'bijective — every integer is somebody’s double, and no two integers share a double',
            'surjective but not injective — the doubling folds pairs of inputs onto one output',
            'neither injective nor surjective — it folds inputs and misses targets alike',
            'injective and surjective on the evens, and therefore bijective on ℤ as well',
            'injective but not surjective — 2a = 2b forces a = b, yet the odd target 3 is missed: no integer x has 2x = 3',
          ],
          answer: 4,
          explain: 'Run both clauses. Injective: 2a = 2b cancels to a = b — no fold, so options (b) and (c) die on the cancellation. Surjective: the target 3 is odd and 2x = 3 has no integer solution — x = 3/2 is rational, outside ℤ — so one missed target fails the clause and option (a) dies on the missed 3. Option (d) is the codomain trap priced in section one: 2x is bijective from ℤ ONTO THE EVENS, but the declared codomain here is ℤ, whose odds are all unwired — surjectivity is about the machine and its declared target together. Verdict: (e), injective but not surjective, with the missed 3 as the standing witness.',
        },
        {
          q: 'Let f(x) = x + 1 and g(x) = x² on ℤ. Then (g∘f)(3) and (f∘g)(3) are:',
          options: [
            '16 and 10 — g(f(3)) = g(4) = 4², while f(g(3)) = f(9) = 9 + 1: the two orders disagree',
            '10 and 16 — the answers swap, because g∘f means g runs first',
            '16 and 16 — composition of integer machines is commutative in the end',
            '12 and 12 — compose the formulas first: (x + 1)² and x² + 1 agree at x = 3',
            '8 and 4 — the census doubles the input and squares the rest',
          ],
          answer: 0,
          explain: 'Read the symbol right to left. In g∘f, f runs first — f(3) = 3 + 1 = 4 — then g squares: g(4) = 4² = 16. In f∘g, g runs first — g(3) = 3² = 9 — then f adds 1: f(9) = 9 + 1 = 10. So 16 and 10, option (a). Option (b) evaluates each machine honestly but reads the order backwards — exactly the trap the register exists to price. Option (c) asserts a commutativity the 16-versus-10 witness refutes: the same two machines, the same input, different answers. Option (d) tries to compose the formulas before evaluating — and (x + 1)² is not x² + 1 anyway; spliced at x = 3 they give 16 and 10, not 12 and 12. Option (e) borrows numbers from the wrong census. The register decides: 16 ≠ 10.',
        },
        {
          q: 'A function f : A → B has an inverse function f⁻¹ : B → A exactly when:',
          options: [
            'f is injective — a fold is the only obstacle to undoing',
            'f is surjective — an unwired target is the only obstacle to undoing',
            'f is any function at all — every machine can be undone on its own image',
            'f is bijective — surjectivity supplies each undo’s existence, injectivity its uniqueness: both clauses of functionhood, read backwards',
            'f is injective or surjective — one clause suffices whenever the sets are finite',
          ],
          answer: 3,
          explain: 'The existence law, and it is an if-and-only-if. An inverse is itself a function, so it needs totality — every b in B gets an answer — and single-valuedness — exactly one answer each. Surjectivity of f IS totality of the undo: the missed 3 leaves 2x with nothing to return at 3, which refutes option (a). Injectivity IS single-valuedness: the parity collision p(1) = p(3) = 1 would force two answers at the value 1, which refutes option (b). Option (d) states the whole law — and the converse holds too, because a bijection read backwards IS a function, the pairing itself. Option (c) is the image trap: an inverse defined only on the image of f is a different, weaker object; the lesson’s inverse lives on all of B. Option (e) invents a finite-case amnesty that does not exist — the parity map is finite and still cannot be undone.',
        },
        {
          q: 'The number of injective functions from a 3-set into a 5-set is:',
          options: [
            '125 = 5³ — every machine, the free census',
            '60 = 5·4·3 — the falling chain: 5 targets, then 4, then 3, the used ones burned',
            '6 = 3! — the bijection register, the permutations of the domain',
            '10 = C(5,3) — choose which 3 targets the image uses, and stop there',
            '120 = 5! — all arrangements of the codomain’s elements',
          ],
          answer: 1,
          explain: 'Count by construction: the first input picks among 5 targets, the second among the 4 unburned, the third among the 3 left — 5·4·3 = 60, option (b), which is 5!/2! = 120/2 in factorial dress. Option (a) is the free census nᵐ — ALL 125 machines 3-set → 5-set, with reuse allowed; the injection census forbids reuse. Option (c) swaps in the bijection register 3! = 6 — but bijections need m = n and 3 ≠ 5: the 60 and 6 registers belong to different machines and are never interchangeable. Option (d) counts the possible IMAGES — C(5,3) = 10 — but forgets that each chosen image supports 3! = 6 arrangements; 10 × 6 = 60 is this same census by another road, and stopping at 10 is stopping halfway. Option (e) arranges all five targets — 5! is the census of bijections of a 5-set, a different question altogether.',
        },
        {
          q: 'Let f(x) = x + 3 and g(x) = 5x on ℤ, so (g∘f)(x) = 5x + 15. The inverse (g∘f)⁻¹, and its value at 55, are:',
          options: [
            '5x − 15 — at 55 it gives 260',
            '(x + 15)/5 — at 55 it gives 14',
            '5(x − 15) — at 55 it gives 200',
            '(x − 3)/5 — at 55 it gives 10.4, not even an integer',
            '(x − 15)/5 — the shoes come off first: at 55, 55/5 − 3 = 8, and forward 5·8 + 15 = 55 checks',
          ],
          answer: 4,
          explain: 'Socks and shoes: the undo of g∘f is f⁻¹∘g⁻¹ — divide by 5 first, then subtract 3 — which is (x − 15)/5, option (e), verified on the pinned register: 55/5 − 3 = 11 − 3 = 8, and the loop closes forward at 5·8 + 15 = 55. Option (a) flips the sign of the constant but keeps the multiplication — sign-flipping is not undoing. Option (b) adds 15 where the machine subtracts it. Option (c) subtracts 15 and then multiplies by 5 — the machines in the wrong order twice over, the reverse of an undo. Option (d) is the wrong-order undo priced in Figure F6: subtracting 3 BEFORE dividing gives (55 − 3)/5 = 10.4, and a non-integer answer from an integer machine is the register’s tell that the order was wrong — the true undo returns the integer 8.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder (first half)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Machine Census Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Classify each machine on both clauses, naming the witness for every failed clause: (i) f : ℤ → ℤ, f(x) = 2x; (ii) the parity map p : {1, …, 6} → {0, 1}, p(x) = x mod 2; (iii) f : ℤ → ℤ, f(x) = x + 1.',
            solution: [
              'Run the injectivity test on (i): assume 2a = 2b and cancel the 2 — a = b follows, so the doubling machine never folds: injective.',
              'Run the surjectivity test on (i): the target 3 is odd and 2x = 3 has no integer solution — not surjective, the missed 3 the witness.',
              'Run both tests on (ii): both values occur, p(1) = 1 and p(2) = 0 — surjective; but p(1) = p(3) = 1 with 1 ≠ 3 — not injective, the collision the witness.',
              'Run both tests on (iii): a + 1 = b + 1 cancels to a = b — injective; and every target y is reached at x = y − 1 — surjective: bijective.',
            ],
            answer: '(i) injective, not surjective (the missed 3); (ii) surjective, not injective (1 and 3 collide); (iii) bijective — both clauses pass.',
          },
          {
            q: 'For f(x) = x + 1, g(x) = x² and h(x) = 3x on ℤ, evaluate (g∘f)(3), (f∘g)(3) and h(g(f(2))), naming the machine that runs first in each.',
            solution: [
              'Evaluate (g∘f)(3): read right to left — f runs first, f(3) = 4 — then g squares, g(4) = 4² = 16.',
              'Evaluate (f∘g)(3): g runs first, g(3) = 3² = 9 — then f adds 1, f(9) = 10.',
              'Compare: 16 against 10 — the same machines, the same input, different answers: composition is not commutative.',
              'Evaluate h(g(f(2))): the chain runs f, then g, then h — f(2) = 3, g(3) = 9, h(9) = 27.',
            ],
            answer: '(g∘f)(3) = 16 and (f∘g)(3) = 10 — the order is part of the machine; h(g(f(2))) = 27 on the chain 2 → 3 → 9 → 27.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Show that f : ℤ → ℤ, f(x) = x + 1 is bijective by running BOTH clauses, verify that f⁻¹(x) = x − 1 undoes it in both directions, and check the register at 3 and 4.',
            solution: [
              'Injectivity: assume f(a) = f(b) — that is, a + 1 = b + 1 — and cancel the 1: a = b. No two inputs share an output.',
              'Surjectivity: take any target y in ℤ and exhibit the input that reaches it — x = y − 1, since f(y − 1) = (y − 1) + 1 = y. The exhibit is the inverse in disguise.',
              'Verify the undo both ways: (x + 1) − 1 = x for every x, and (y − 1) + 1 = y for every y — both round trips close.',
              'Check the register: f(3) = 4 and f⁻¹(4) = 4 − 1 = 3 — the loop 3 ↦ 4 ↦ 3 closes on integers.',
            ],
            answer: 'Bijective — a + 1 = b + 1 cancels (injective) and x = y − 1 always solves (surjective); f⁻¹(x) = x − 1 with both round trips closing; at the register, 3 ↦ 4 ↦ 3.',
            figures: [
              {
                caption: 'Solved on the figure: the two clause panels — injectivity by cancellation (a + 1 = b + 1 forces a = b) and surjectivity by exhibit (x = y − 1 reaches every target y) — with the undo drawn as opposing arrows between 3 and 4, f : +1 up and f⁻¹ : −1 back, the loop closed.',
                svg: dm105S1(),
              },
            ],
          },
          {
            q: 'Run the pigeonhole counting law at both pinned registers — (i) 4 pigeons, 3 holes; (ii) 10 pigeons, 3 holes — computing the ceiling and stating the guaranteed load in each case.',
            solution: [
              'State the law: p pigeons in q holes force some hole to hold at least ⌈p/q⌉ pigeons.',
              'Run (i): ⌈4/3⌉ = 2 — some hole holds at least 2 pigeons; keeping every hole at 1 would house only 3 < 4, so a doubling is forced somewhere.',
              'Run (ii): ⌈10/3⌉ = 4 — some hole holds at least 4; keeping every hole at 3 would house only 9 < 10, so the tenth pigeon crowds a hole into its fourth seat.',
              'Read the pattern: the guaranteed load GROWS with crowding — the bound tracks the census, not the mere existence of a collision; the deeper forms are chapter 4’s ground.',
            ],
            answer: '(i) some hole holds at least ⌈4/3⌉ = 2; (ii) some hole holds at least ⌈10/3⌉ = 4 — the counting law at both pinned registers.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Argue from the pigeonhole counting law that an injection from a 4-set into a 3-set cannot exist and that a surjection from a 2-set onto a 6-set cannot exist; state all three size laws with their inequalities.',
            solution: [
              'Injection law: an injection m → n needs m ≤ n, because m > n forces ⌈m/n⌉ ≥ 2 — some target receives two arrows, a collision.',
              'Apply: 4 inputs into 3 targets — ⌈4/3⌉ = 2, so two arrows must meet and injectivity dies: no injection {1, 2, 3, 4} → {1, 2, 3} exists.',
              'Surjection law: a surjection m → n needs m ≥ n, because the m inputs supply only m arrows and each of the n targets must receive one — one arrow cannot cover two targets.',
              'Apply: 2 inputs supply 2 arrows, which cannot cover 6 targets: no surjection {0, 1} → {1, …, 6} exists.',
              'Assemble: injection m ≤ n, surjection m ≥ n, bijection m = n — both laws at once — which is why the bijection census 3! = 6 lives on a 3-set paired with a 3-set.',
            ],
            answer: 'No injection 4 → 3 (⌈4/3⌉ = 2 forces a collision); no surjection 2 → 6 (2 arrows cannot cover 6 targets); the laws — injection m ≤ n, surjection m ≥ n, bijection m = n.',
          },
          {
            q: 'Count the injections from {a, b, c} into a 5-set by the choice-stage argument, verify the register in both forms 5·4·3 = 60 and 5!/2!, and exhibit one injection together with one non-injection from the same domain.',
            solution: [
              'Stage the choices: input a picks among 5 targets; input b arrives with one target burned — 4 remain; input c with two burned — 3 remain.',
              'Multiply the independent stages: 5·4·3 = 60 injective machines.',
              'Factorial dress: 5·4·3 = 5!/(5 − 3)! = 5!/2! = 120/2 = 60 — the tail 2! = 2·1 cancels from the full 5! = 120.',
              'Exhibit an injection: a ↦ 1, b ↦ 2, c ↦ 3 — a fresh target for every input. A non-injection: a ↦ 1, b ↦ 1, c ↦ 2 — the fold kills it; this machine sits among the 5³ = 125 of the free census but not among the 60.',
            ],
            answer: '5·4·3 = 60 = 5!/2! = 120/2 injections; witness injection a ↦ 1, b ↦ 2, c ↦ 3 against the folded a ↦ 1, b ↦ 1, c ↦ 2 (free census 125, injection census 60).',
            figures: [
              {
                caption: 'Solved on the figure: the three choice stages drawn — 5 open targets for a, one burned when b picks, two burned when c picks — and the product strip 5 × 4 × 3 with the badge 60 and the factorial form 5!/2! = 120/2 beside it.',
                svg: dm105S2(),
              },
            ],
          },
          {
            q: 'List the six bijections of {1, 2, 3} in register notation, verify one of them by the clause test, and confirm the census 3! = 6 by the choice chain.',
            solution: [
              'List the arrangements: 123, 132, 213, 231, 312, 321 — six strings, each naming the machine 1 ↦ first digit, 2 ↦ second, 3 ↦ third.',
              'Verify one by clause: 132 sends 1 ↦ 1, 2 ↦ 3, 3 ↦ 2 — three targets, each hit exactly once: injective (no fold) and surjective (no miss), hence bijective. The same check runs on each of the six.',
              'Count by the chain: the image of 1 — 3 ways; of 2 — 2 ways, one target used; of 3 — 1 way, the last target open: 3·2·1 = 3! = 6.',
              'Cross-check with the size law: bijections need m = n — 3 = 3 opens the gate, and exactly six machines pass through it.',
            ],
            answer: 'The six bijections 123, 132, 213, 231, 312, 321; the census 3·2·1 = 3! = 6 by the choice chain, each arrangement passing the clause test.',
            figures: [
              {
                caption: 'Solved on the figure: the choice table — first position 3 ways, second 2, third 1 — with the six rows 1·2·3, 1·3·2, 2·1·3, 2·3·1, 3·1·2, 3·2·1 and their registers 123 through 321, the badge 6 stamping the census.',
                svg: dm105S3(),
              },
            ],
          },
        ] },

        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). With f(x) = x + 1, g(x) = x² and h(x) = 3x on ℤ, the value of h(g(f(2))) is: (a) 13 (b) 81 (c) 10 (d) 27 (e) 16. Choose, and refute the four you reject.',
            solution: [
              'Run the chain right to left: f(2) = 3, then g(3) = 9, then h(9) = 27 — option (d), the chain 2 → 3 → 9 → 27.',
              'Refute (a): 13 = f(h(g(2))) — g(2) = 4, h(4) = 12, f(12) = 13: the right machines in the wrong order.',
              'Refute (b): 81 = g(h(f(2))) — f(2) = 3, h(3) = 9, g(9) = 81: squaring moved to the end of the chain.',
              'Refute (c) and (e): 10 = f(g(3)) and 16 = g(f(3)) are the 16-versus-10 composition register at the input 3 — honest numbers from the wrong machine and the wrong input.',
            ],
            answer: '(d) 27, the chain 2 → 3 → 9 → 27; refuted — 13 (f∘h∘g at 2), 81 (g∘h∘f at 2), 10 and 16 (the two-order register at the input 3).',
          },
          {
            q: 'Exam-style (GATE CS register). Which of the following functions ℤ → ℤ has an inverse function ℤ → ℤ? (a) f(x) = 2x (b) g(x) = x + 1 (c) h(x) = x² (d) q(x) = x mod 2 (e) none — inverses exist only between finite sets. Choose, and refute the four you reject.',
            solution: [
              'Apply the existence law: an inverse exists if and only if the machine is bijective.',
              'Test (b): a + 1 = b + 1 cancels — injective; x = y − 1 always solves — surjective. Bijective, so g⁻¹(x) = x − 1 exists: option (b).',
              'Refute (a): injective, but the target 3 is missed — 2x = 3 has no integer solution — so not surjective, and the undo would have nothing to return at 3.',
              'Refute (c): 2² = (−2)² = 4 — a fold, not injective; and 3 is nobody’s square — not surjective either: refused twice over. Refute (d): the parity machine collides, q(1) = q(3) = 1, so an undo would need two answers at 1.',
              'Refute (e): the law is about bijectivity, not finiteness — x + 1 on ℤ is the living counterexample.',
            ],
            answer: '(b) g(x) = x + 1, with g⁻¹(x) = x − 1; refuted — 2x (the missed 3), x² (the fold and the miss), x mod 2 (collisions), none (finiteness is not the issue).',
          },
          {
            q: 'Exam-style (GATE CS register). The number of functions from a 3-set to a 4-set is: (a) 12 (b) 60 (c) 64 (d) 6 (e) 81. Choose, and refute the four you reject.',
            solution: [
              'Run the free census: each of 3 inputs picks among 4 targets, independently — 4³ = 64: option (c).',
              'Refute (a): 12 = 4·3 is a falling chain abandoned halfway — the third input’s choices are dropped.',
              'Refute (b): 60 = 5·4·3 is the injection register for a 3-set into a 5-set — the right law on the wrong pair of sets.',
              'Refute (d): 6 = 3! is the bijection register — bijections need m = n, and 3 ≠ 4.',
              'Refute (e): 81 = 3⁴ runs the census upside down — a function gives every INPUT a choice, never every target.',
            ],
            answer: '(c) 64 = 4³; refuted — 12 (the chain abandoned), 60 (the injection register, wrong sets), 6 (the bijection register, m ≠ n), 81 (the census inverted).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register, working shown). Let f(x) = x + 3 and g(x) = 5x on ℤ. Compute (g∘f)(x), find (g∘f)⁻¹, verify it at the register 55 in both directions, and state the general law the computation instantiates.',
            solution: [
              'Compose forward, socks then shoes: (g∘f)(x) = g(x + 3) = 5(x + 3) = 5x + 15.',
              'Undo in reverse order by the socks-and-shoes law: (g∘f)⁻¹ = f⁻¹∘g⁻¹ — divide by 5 first, then subtract 3 — so ((g∘f)⁻¹)(x) = x/5 − 3 = (x − 15)/5.',
              'Verify at 55: (g∘f)⁻¹(55) = 55/5 − 3 = 11 − 3 = 8.',
              'Close the loop: (g∘f)(8) = 5·8 + 15 = 55 — both directions check on the same register.',
              'State the law: (g∘f)⁻¹ = f⁻¹∘g⁻¹ — the last machine on is the first machine off.',
            ],
            answer: '(g∘f)(x) = 5x + 15; (g∘f)⁻¹(x) = (x − 15)/5; at 55 the undo returns 8 and 5·8 + 15 = 55 closes the loop — the socks-and-shoes law (g∘f)⁻¹ = f⁻¹∘g⁻¹.',
          },
          {
            q: 'Exam-style (university register, working shown). Enumerate all four functions from {1, 2} to {a, b} — as ENUMERATE-MACHINES does — classify each on both clauses, and read off the surjection count and the bijection count for a 2-set onto a 2-set.',
            solution: [
              'Enumerate by choices: input 1 picks a or b, input 2 picks independently — four machines: [1 ↦ a, 2 ↦ a], [1 ↦ a, 2 ↦ b], [1 ↦ b, 2 ↦ a], [1 ↦ b, 2 ↦ b].',
              'Classify the constants: [a, a] and [b, b] each fold both inputs onto one target — not injective — and each misses the other target — not surjective: neither clause.',
              'Classify the cross machines: [a, b] and [b, a] each use both targets exactly once — bijective.',
              'Read the census: 2² = 4 functions, of which 2 are surjective — both of them the bijections, since with m = n an onto map is automatically one-to-one — so the surjection register at 2 onto 2 is 4 − 2 = 2.',
            ],
            answer: 'Four machines — two constant (neither injective nor surjective), two cross (bijective); surjections 2, bijections 2, functions 4 = 2²: the smallest honest census, algorithm-verified.',
          },
          {
            q: 'Exam-style (GATE CS register, working shown). A hash table has 5 buckets with hash h(k) = k mod 5. Compute h(17); verify the addition law at (17 + 8); show that 17 and 32 collide; and state the pigeonhole guarantee for 6 keys in these 5 buckets.',
            solution: [
              'Compute the address: h(17) = 17 mod 5 = 2 — division with rest: 17 = 3·5 + 2.',
              'Run the addition law: (17 + 8) mod 5 = 25 mod 5 = 0; reducing first, 17 mod 5 = 2 and 8 mod 5 = 3, so (2 + 3) mod 5 = 5 mod 5 = 0 — the same address computed without ever forming 25.',
              'Collide: h(32) = 32 mod 5 = 2 = h(17) — both keys file under bucket 2: the mod machine is surjective and never injective, and hashing lives with it.',
              'State the guarantee: 6 keys into 5 buckets force some bucket to hold at least ⌈6/5⌉ = 2 keys — an injection needs m ≤ n and 6 > 5, so the collision-free hash is forbidden by the census before any code exists.',
            ],
            answer: 'h(17) = 2; (17 + 8) mod 5 = 0 = (2 + 3) mod 5; 17 and 32 share bucket 2; some bucket holds at least ⌈6/5⌉ = 2 of any 6 keys — collisions are a census fact, not a bug.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research-flavoured. Prove the pigeonhole ceiling law — if p pigeons roost in q holes (q at least 1), some hole holds at least ⌈p/q⌉ pigeons — from division with remainder, p = qk + r with 0 ≤ r < q, and verify the law at both pinned registers.',
            solution: [
              'Divide with rest: write p = qk + r with 0 ≤ r < q — the division algorithm, as Arithmetic and Number Systems built it in Division with Rest: The Division Algorithm.',
              'Case r = 0: then q divides p and ⌈p/q⌉ = p/q = k. If every hole held at most k − 1, the total would be at most q(k − 1) = qk − q = p − q < p — the flock is unaccounted for. So some hole holds at least k = ⌈p/q⌉.',
              'Case r ≥ 1: then k < p/q < k + 1 (since 0 < r/q < 1), so ⌈p/q⌉ = k + 1. If every hole held at most k, the total would be at most qk = p − r < p — again a contradiction. So some hole holds at least k + 1 = ⌈p/q⌉.',
              'Verify the registers: p = 4, q = 3 — 4 = 3·1 + 1, r = 1 ≥ 1, bound ⌈4/3⌉ = 2 ✓. p = 10, q = 3 — 10 = 3·3 + 1, r = 1 again, bound ⌈10/3⌉ = 4 ✓.',
              'Note the proof’s shape: both cases contradict a CENSUS — the pigeon count is the whole hypothesis; the generalized forms and applications are chapter 4’s ground.',
            ],
            answer: 'Some hole holds at least ⌈p/q⌉: with p = qk + r, r = 0 gives the bound k (else the total is at most p − q < p) and r ≥ 1 gives k + 1 (else at most p − r < p) — verified at ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4.',
          },
          {
            q: 'Research-flavoured (the Cantor door). Show that n ↦ 2n is a bijection from ℕ onto the even naturals 2ℕ, explain why the finite cardinality laws forbid any bijection between a finite set and a proper subset, and state honestly what this proves about infinite sets and which book owns the corridor.',
            solution: [
              'Injectivity: 2a = 2b cancels to a = b — the same cancellation that made 2x on ℤ injective in section one.',
              'Surjectivity onto the evens: any even natural 2m is the image of m — every declared target is somebody’s double. Read with the codomain 2ℕ (not ℕ), the machine is bijective: the codomain is part of the verdict, the warn callout of section one.',
              'The finite refusal: a proper subset of a finite set is strictly smaller, so no bijection exists — bijections need m = n, and the subset has fewer elements; for finite sets, same size by bijection agrees with counting.',
              'The infinite door: ℕ and 2ℕ are the same size by the honest definition — a bijection joins them — even though 2ℕ is a proper subset of ℕ. For infinite sets this is possible; it marks the difference between the finite and the infinite. The doubling machine on ℤ is injective-not-surjective only because its DECLARED codomain ℤ is larger than the image needs.',
              'State the ownership: the full corridor — countability of ℚ, uncountability of ℝ, Cantor’s theorem that every set is strictly smaller than its power set — belongs to Set Theory, named forward; this exercise stands at the door and reads the inscription.',
            ],
            answer: 'n ↦ 2n is a bijection ℕ → 2ℕ (injective by cancellation, surjective onto the evens); a finite set never bijects with a proper subset (it is strictly smaller), so ℕ ↔ 2ℕ marks the infinite — same size by bijection, Cantor’s door — and Set Theory owns the corridor.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The function census',
      latex: '\\bigl|\\{f : A \\to B\\}\\bigr| = n^{m}, \\qquad |A| = m, \\;\\; |B| = n',
      note: 'Every machine, counted: each of the m inputs independently picks among n targets, and the choices multiply — 4³ = 64 machines from a 3-set to a 4-set, and 2³ = 8 from {a, b, c} to {0, 1}, the bit-string census of 1.3 recalled. No size condition: the constant machines always exist.',
    },
    {
      kind: 'formula',
      name: 'The injection census',
      latex: 'n(n-1)(n-2)\\cdots(n-m+1) = \\frac{n!}{(n-m)!}',
      note: 'The falling chain: targets burn as they are used — 5·4·3 = 60 = 5!/2! = 120/2 injections from a 3-set into a 5-set. Once m exceeds n a zero factor appears and the census itself declares the count zero — the algebra echoing the pigeonhole size law m ≤ n.',
    },
    {
      kind: 'formula',
      name: 'The bijection census',
      latex: 'n! = n(n-1)\\cdots 2 \\cdot 1, \\qquad 3! = 6',
      note: 'The perfect pairings of two n-sets — and a bijection from a set to itself is a permutation: the six of a 3-set are 123, 132, 213, 231, 312, 321. Ladder: 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120.',
    },
    {
      kind: 'formula',
      name: 'The inverse-of-composition law',
      latex: '(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}',
      note: 'Socks and shoes — the last machine on is the first machine off. Pinned register: (g∘f)(x) = 5(x + 3) = 5x + 15 undone by (x − 15)/5, with 55/5 − 3 = 8 and 5·8 + 15 = 55 closing the loop both ways.',
    },
    {
      kind: 'formula',
      name: 'The existence law',
      latex: 'f^{-1} : B \\to A \\;\\text{exists} \\;\\Longleftrightarrow\\; f \\;\\text{is bijective}',
      note: 'Both directions: an inverse forces injectivity (apply it to f(a) = f(a′)) and surjectivity (f(f⁻¹(b)) = b); and a bijection read backwards IS a function — surjectivity makes the undo total, injectivity single-valued. The missed 3 and the parity collision are the two half-law refusers.',
    },
    {
      kind: 'formula',
      name: 'The pigeonhole ceiling bound',
      latex: 'p \\text{ pigeons in } q \\text{ holes} \\;\\Longrightarrow\\; \\text{some hole holds at least } \\left\\lceil \\frac{p}{q} \\right\\rceil',
      note: 'q at least 1: the pinned registers are ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4. Proof by division with remainder, p = qk + r — r = 0 gives the bound k, r ≥ 1 gives k + 1, each case contradicting the census. The generalized principle is chapter 4’s ground.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'injective function', def: 'A function f : A → B is said to be injective if f(a) = f(a′) always forces a = a′ — no two distinct inputs share an output, each element of B used AT MOST once as a value. Arrow reading: no two arrows land together. Witness: f(x) = 2x on ℤ, where 2a = 2b cancels to a = b. The working test: assume f(a) = f(a′), cancel, conclude a = a′.' },
        { term: 'surjective function', def: 'A function f : A → B is said to be surjective if for every b in B there exists an a in A with f(a) = b — every element of the codomain occurs as a value, each used AT LEAST once. Arrow reading: every target receives an arrow. Witness: the parity map {1, …, 6} → {0, 1}, both values hit; anti-witness: 2x on ℤ, the odd target 3 missed. The clause is about the machine AND its declared codomain together.' },
        { term: 'bijection', def: 'A function that is injective and surjective at once — a perfect pairing, every target used EXACTLY once: the machine an inverse needs. Witness: x + 1 on ℤ; the six bijections of a 3-set are its permutations. Two sets are said to have the same size when a bijection joins them — the honest definition that opens Cantor’s door, behind which Set Theory owns the corridor.' },
        { term: 'composition of functions', def: 'The series machine: (g∘f)(x) = g(f(x)), read right to left — the machine nearest the input runs first. Legal exactly when the outputs of f fit the inputs of g (the chaining law), and then dom(g∘f) = dom(f), the chain forgetting the middle set. Associative but NOT commutative: (h∘g)∘f = h∘(g∘f) at 27 = 27 on the chain 2 → 3 → 9 → 27, while g∘f(3) = 16 against f∘g(3) = 10 — the bracket may move, the order may not.' },
        { term: 'inverse function', def: 'The undo: g = f⁻¹ satisfies f⁻¹(f(x)) = x and f(f⁻¹(y)) = y — both round trips closed. Exists if and only if f is bijective: surjectivity makes the undo total (the missed 3 would starve it), injectivity single-valued (the collision would double it). Witness: f⁻¹(x) = x − 1 for the shift machine; on chains the socks-and-shoes law (g∘f)⁻¹ = f⁻¹∘g⁻¹ runs it in reverse: 5x + 15 undone by (x − 15)/5 at 55 ↔ 8.' },
        { term: 'permutation', def: 'A bijection from a set to itself — a rearrangement of the elements. A 3-set carries 3! = 6 of them: 123, 132, 213, 231, 312, 321; the census n! is the falling chain run to the floor, each position choosing from what remains: 3·2·1 = 6. The word returns wherever order is the whole message — sequences, sorting, arrangements.' },
        { term: 'pigeonhole principle', def: 'The counting law: if p pigeons roost in q holes (q at least 1), some hole holds at least ⌈p/q⌉ pigeons — 4 pigeons in 3 holes force ⌈4/3⌉ = 2 together, 10 in 3 force ⌈10/3⌉ = 4. Proof by division with remainder, p = qk + r. The generalized forms and applications are chapter 4’s ground; the census form powers the cardinality laws and every hashing collision.' },
        { term: 'the cardinality laws', def: 'The three size laws, all forced by the pigeonhole counting law: an injection from an m-set to an n-set needs m ≤ n (else a forced collision); a surjection needs m ≥ n (else an uncoverable target); a bijection needs m = n (both laws at once). For finite sets, same size by bijection agrees with counting; the definition extends to infinite sets — ℤ same size as the evens — and that corridor belongs to Set Theory.' },
        { term: 'the counting census of functions', def: 'How many machines A → B? All of them: nᵐ — 4³ = 64 for a 3-set into a 4-set, 2³ = 8 bit-string machines of 1.3 recalled. Injections: the falling chain n!/(n−m)! — 5·4·3 = 60 = 5!/2!. Bijections: n! — 3! = 6, the permutations. Surjections: inclusion–exclusion, chapter 4 forward; the smallest case, 2 onto 2, is 4 − 2 = 2 by enumeration. Count by construction: build one machine choice by choice and multiply.' },
        { term: 'the mod machine (x mod n)', def: 'The remainder machine: division with rest writes x = qn + r with 0 ≤ r < n, and x mod n = r. As a function ℤ → {0, …, n − 1} it is the canonical surjection machine — surjective (r ↦ r), never injective (17 mod 5 = 2 = 32 mod 5). Hashing addresses keys by it; the addition law (17 + 8) mod 5 = 0 = (2 + 3) mod 5 lets the arithmetic run piecewise; chapter 5 builds the full theory.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one recalled the machine vocabulary by its Advanced Algebra lesson names — One-to-One and Onto: Classifying the Machines, Composition Machines in Series, Inverse Functions: The Machine Undone — and sharpened it into clauses: f(x) = 2x on ℤ injective but not surjective (the missed 3), the parity map surjective but not injective (the collision), x + 1 bijective. Section two argued the three cardinality laws from the pigeonhole counting law at ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4, and installed same size by bijection as the honest definition, with Cantor’s door named to Set Theory. Section three made composition statutory — the 16-versus-10 register pricing the order, 27 = 27 certifying the bracket. Section four proved the existence law in both directions and ran the socks-and-shoes law on 5x + 15 at 55 ↔ 8. Section five counted the census — 64, 60, 6 — with the six permutations listed and an algorithm enumerating the smallest register whole. Section six walked the census out the computer-science door: mod as the surjection machine at 17 mod 5 = 2, the addition law (17 + 8) mod 5 = 0 = (2 + 3) mod 5, hashing and the pigeonhole guarantee ⌈6/5⌉ = 2. Lesson 1.6 closes the chapter with the product and power-set machines, where the eight = 2³ census of this lesson returns as the subsets. The quiz and the ladder above are the toll; the viewpoint — structures counted before they are built — is yours.',
    },

    /* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}
