import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm301 seat:     */
/* green-ink / teal / amber family, the recursion-ground hues; every   */
/* hex pinned by the spec, the cross-seat collision law honored —      */
/* dm301c, never a bare dm)                                            */
/* ------------------------------------------------------------------ */
const dm301c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the rails
  teal: '#0d9488', // vivid teal — registers, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, probes, moving points
  red: '#dc2626', // vivid red — warnings, verdicts, traps
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f301 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm301 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text;      */
/* inside every string, < is &lt; and & is &amp; — the XML law)        */
/* ------------------------------------------------------------------ */
const dm301Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm301c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f301}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm301Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm301c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f301}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm301c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm301Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm301c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm301Dot = (x: number, y: number, color = dm301c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm301Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrow with its own head at the far end (both = a head at the near end too) */
const dm301Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm301c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const head = (x: number, y: number, dx: number, dy: number): string => {
    const bx = x - 9 * dx, by = y - 9 * dy
    const px = -dy, py = dx
    return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${(bx + 3.4 * px).toFixed(1)},${(by + 3.4 * py).toFixed(1)} ${(bx - 3.4 * px).toFixed(1)},${(by - 3.4 * py).toFixed(1)}" fill="${color}"/>`
  }
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm301Line(sx, sy, ex, ey, color, w, dash) + head(x2, y2, ux, uy) +
    (both ? head(x1, y1, -ux, -uy) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                        */
const dm301Badge = (x: number, y: number, s: string, ring = dm301c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm301c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f301}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** smooth curve through points — Catmull-Rom rendered as cubic beziers */
const dm301Smooth = (
  pts: Array<[number, number]>, color = dm301c.teal, w = 2.2, dash = '',
): string => {
  if (pts.length < 2) return ''
  const f = (n: number): string => n.toFixed(1)
  let d = `M ${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(p2[0])} ${f(p2[1])}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm301Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the two-part contract: the base anchor (0! = 1)    */
/* on the left, the recursive clause ((k+1)! = (k+1)·k!) as the       */
/* arrow chain 0! → 1! → 2! → 3! → 4! → 5! on the right, every         */
/* arrow carrying its multiplier — the statute drawn as a contract     */
/* ------------------------------------------------------------------ */
const dm301F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm301Txt(380, 18, 'THE TWO-PART CONTRACT — BASE ANCHOR, RECURSIVE CLAUSE', 13, dm301c.ink, 'middle', '700'))
  // the base-case panel
  parts.push(dm301Rect(36, 52, 212, 172, dm301c.panel, 0.55, dm301c.sep, 1.4))
  parts.push(dm301Txt(142, 76, 'CLAUSE 1 — THE BASE CASE', 11.5, dm301c.tealInk, 'middle', '700'))
  parts.push(dm301Txt(142, 94, 'the anchor', 10, dm301c.mid, 'middle', '600'))
  parts.push(dm301Rect(82, 106, 120, 34, dm301c.panel2, 0.9, dm301c.amber, 2.6))
  parts.push(dm301Txt(142, 129, '0! = 1', 15, dm301c.ink, 'middle', '700'))
  parts.push(dm301Txt(142, 160, 'explicit — non-circular', 9.5, dm301c.tealInk, 'middle'))
  parts.push(dm301Txt(142, 176, 'given outright, not defined', 9.5, dm301c.tealInk, 'middle'))
  parts.push(dm301Txt(142, 194, 'the floor the descent lands on', 9.5, dm301c.tealInk, 'middle'))
  // the recursive-clause machine
  parts.push(dm301Rect(276, 44, 448, 236, dm301c.white, 1, dm301c.green, 2.4))
  parts.push(dm301Txt(500, 66, 'CLAUSE 2 — THE RECURSIVE CLAUSE', 11.5, dm301c.tealInk, 'middle', '700'))
  parts.push(dm301Txt(500, 84, 'each later value defined from EARLIER ones', 10, dm301c.mid, 'middle', '600'))
  parts.push(dm301Rect(388, 94, 224, 28, dm301c.panel, 0.7, dm301c.teal, 1.6))
  parts.push(dm301Txt(500, 113, '(k+1)! = (k+1) · k!', 13.5, dm301c.ink, 'middle', '700'))
  // the chain 0! .. 5!
  const vals = ['1', '1', '2', '6', '24', '120']
  const mult = ['×1', '×2', '×3', '×4', '×5']
  const bx = (i: number): number => 300 + i * 70
  for (let i = 0; i < 6; i++) {
    const base = i === 0
    const last = i === 5
    parts.push(dm301Rect(bx(i), 148, 52, 40, base ? dm301c.amber : dm301c.white, base ? 0.3 : 1, base ? dm301c.amber : dm301c.tealInk, base ? 2.6 : 1.8))
    parts.push(dm301Txt(bx(i) + 26, 166, `${i}!`, 12, dm301c.ink, 'middle', '700'))
    parts.push(dm301Txt(bx(i) + 26, 182, vals[i], 11, last ? dm301c.orange : dm301c.mid, 'middle', '700'))
    if (i < 5) {
      parts.push(dm301Arrow(bx(i) + 53, 168, bx(i + 1) - 1, 168, dm301c.orange, 2))
      parts.push(dm301Txt(bx(i) + 61, 156, mult[i], 8.5, dm301c.orange, 'middle', '700'))
    }
  }
  parts.push(dm301Txt(500, 212, 'every arrow multiplies by the next integer — the value climbs, the argument falls', 9.5, dm301c.tealInk, 'middle'))
  parts.push(dm301Txt(500, 230, '5! = 5·4·3·2·1 = 120 — the chain bottoms out at 0! = 1 in five steps', 9.5, dm301c.ink, 'middle', '700'))
  parts.push(dm301Txt(500, 248, 'no arrow points backwards: k! reads k−1 — strictly earlier — so the descent is forced', 9.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(500, 266, 'the seeds are a clause census: the clause reads one value back, so one seed suffices', 9.5, dm301c.tealInk, 'middle'))
  // contract arrow between panels
  parts.push(dm301Arrow(248, 138, 276, 138, dm301c.orange, 2.6))
  // the contract verdict
  parts.push(dm301Rect(140, 296, 480, 40, dm301c.panel, 0.8, dm301c.amber, 2))
  parts.push(dm301Txt(380, 314, 'THE CONTRACT: THE BASE ANCHORS, THE CLAUSE BUILDS', 12, dm301c.ink, 'middle', '700'))
  parts.push(dm301Txt(380, 330, 'every value bottoms out at the anchor in finitely many steps', 10, dm301c.tealInk, 'middle', '600'))
  // the two failure modes
  parts.push(dm301Rect(36, 352, 350, 62, dm301c.red, 0.08, dm301c.red, 1.4))
  parts.push(dm301Txt(211, 370, 'FAILURE 1 — NO BASE: never starts', 10.5, dm301c.red, 'middle', '700'))
  parts.push(dm301Txt(211, 386, 'S(n) = S(n−1) + n with S(1) never pinned:', 9.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(211, 400, 'S(5) demands S(4) demands ⋯ — a ladder with no floor', 9.5, dm301c.ink, 'middle'))
  parts.push(dm301Rect(394, 352, 350, 62, dm301c.red, 0.08, dm301c.red, 1.4))
  parts.push(dm301Txt(569, 370, 'FAILURE 2 — CIRCULARITY: never lands', 10.5, dm301c.red, 'middle', '700'))
  parts.push(dm301Txt(569, 386, 'g(n) = g(n+1) − n reads a LATER value:', 9.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(569, 400, 'the descent climbs forever — no argument ever lands', 9.5, dm301c.ink, 'middle'))
  // footnotes
  parts.push(dm301Txt(380, 432, 'the Collatz odd step x → 3x+1 fails exactly this way — it reads a later value, so Collatz is a process, not a recursive definition; 2.1 drew its path of 6 in 8 steps', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 448, 'the contract is what 3.2 certifies: the induction that proves every reading lands is the domino principle Advanced Algebra banked, industrialized', 10.5, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the factorial unpacking: the cascade 5! = 5·4!     */
/* down to the base 0! = 1 on the left (teal descent), the value       */
/* ladder with its multipliers in the middle, the rebuild              */
/* 120 ← 24 ← 6 ← 2 ← 1 ← 1 on the right (orange ascent), the          */
/* verdict 5! = 120 = 5·4·3·2·1 beneath                                 */
/* ------------------------------------------------------------------ */
const dm301F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm301Txt(380, 18, 'THE FACTORIAL UNPACKING — 5! CASCADES TO 0! = 1, THEN REBUILDS TO 120', 12.5, dm301c.ink, 'middle', '700'))
  const unpack = ['5! = 5 · 4!', '4! = 4 · 3!', '3! = 3 · 2!', '2! = 2 · 1!', '1! = 1 · 0!', '0! = 1 — THE BASE']
  const mids = ['120', '24', '6', '2', '1', '1']
  const mults = ['×5', '×4', '×3', '×2', '×1']
  const rebuild = ['5! = 5 × 24 = 120', '4! = 4 × 6 = 24', '3! = 3 × 2 = 6', '2! = 2 × 1 = 2', '1! = 1 × 1 = 1', '0! = 1 — THE BASE']
  const ry = (k: number): number => 54 + k * 52
  parts.push(dm301Txt(36, 44, 'UNPACK — read down', 10.5, dm301c.tealInk, 'start', '700'))
  parts.push(dm301Txt(724, 44, 'REBUILD — build up', 10.5, dm301c.orange, 'end', '700'))
  for (let k = 0; k < 6; k++) {
    const y = ry(k)
    const base = k === 5
    parts.push(dm301Rect(36, y, 216, 34, base ? dm301c.panel2 : dm301c.white, base ? 0.85 : 1, base ? dm301c.amber : dm301c.tealInk, base ? 2.6 : 1.8))
    parts.push(dm301Txt(144, y + 22, unpack[k], 12, dm301c.ink, 'middle', '700'))
    if (k < 5) parts.push(dm301Arrow(144, y + 35, 144, y + 51, dm301c.teal, 2))
    // the middle value chips
    parts.push(dm301Rect(262, y, 64, 34, base ? dm301c.panel2 : dm301c.panel, base ? 0.85 : 0.75, base ? dm301c.amber : dm301c.sep, base ? 2.6 : 1.6))
    parts.push(dm301Txt(294, y + 22, mids[k], 12, dm301c.ink, 'middle', '700'))
    if (k > 0) {
      parts.push(dm301Arrow(294, y + 1, 294, y - 15, dm301c.orange, 2))
      parts.push(dm301Txt(312, y - 8, mults[k - 1], 9, dm301c.orange, 'start', '700'))
    }
    // the right rebuild column
    const last = k === 0
    parts.push(dm301Rect(400, y, 324, 34, last ? dm301c.panel : dm301c.white, last ? 0.85 : 1, last ? dm301c.amber : dm301c.tealInk, last ? 2.6 : 1.8))
    parts.push(dm301Txt(562, y + 22, rebuild[k], 12, dm301c.ink, 'middle', '700'))
    if (k > 0) parts.push(dm301Arrow(562, y + 1, 562, y - 15, dm301c.orange, 2))
    // the dashed level link
    parts.push(dm301Line(336, y + 17, 396, y + 17, dm301c.faint, 1.3, '4 4'))
  }
  // the verdict panel
  parts.push(dm301Rect(140, 384, 480, 46, dm301c.panel, 0.8, dm301c.amber, 2))
  parts.push(dm301Txt(380, 403, '5! = 120 = 5·4·3·2·1', 13, dm301c.ink, 'middle', '700'))
  parts.push(dm301Txt(380, 421, 'six values, five unfoldings, one anchor — 0! = 1 prices the empty start', 10, dm301c.tealInk, 'middle', '600'))
  // footnotes
  parts.push(dm301Txt(380, 452, 'why 0! = 1: a product of zero factors is the multiplicative identity 1, exactly as a sum of zero terms is 0 — and the clause needs 1! = 1·0! = 1 to hold', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 468, 'the unpack reads the definition top-down; the rebuild computes bottom-up — the same six values 120, 24, 6, 2, 1, 1 either way, the recursion run in two directions', 10.5, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 484, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the Fibonacci register: the twelve chips           */
/* 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 with the seed pair        */
/* highlighted, above a true-scaled bar chart of the same register     */
/* with the smooth curve through the bar tops                          */
/* ------------------------------------------------------------------ */
const dm301F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm301Txt(380, 16, 'THE FIBONACCI REGISTER — TWELVE VALUES FROM THE DOUBLE SEED', 13, dm301c.ink, 'middle', '700'))
  const F = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144]
  const bx = (i: number): number => 34 + i * 58
  // the seed bracket
  parts.push(dm301Txt(210, 36, 'the double seed — the clause reads two back, so two values are pinned', 10, dm301c.amber, 'middle', '700'))
  parts.push(dm301Line(bx(0) + 26, 41, bx(1) + 26, 41, dm301c.amber, 2))
  parts.push(dm301Line(bx(0) + 26, 41, bx(0) + 26, 44, dm301c.amber, 2))
  parts.push(dm301Line(bx(1) + 26, 41, bx(1) + 26, 44, dm301c.amber, 2))
  // the register rail
  for (let i = 0; i < 12; i++) {
    const seed = i < 2
    const hot = i === 9 || i === 11
    parts.push(dm301Rect(bx(i), 44, 52, 34, seed ? dm301c.amber : dm301c.white, seed ? 0.3 : 1, seed ? dm301c.amber : dm301c.tealInk, seed ? 2.6 : 1.8))
    parts.push(dm301Txt(bx(i) + 26, 66, `${F[i]}`, 12.5, dm301c.ink, 'middle', '700'))
    parts.push(dm301Txt(bx(i) + 26, 96, `F${i + 1}`, 9.5, hot ? dm301c.orange : dm301c.mid, 'middle', '700'))
    if (i < 11) parts.push(dm301Arrow(bx(i) + 53, 61, bx(i + 1) - 1, 61, dm301c.teal, 1.6))
  }
  parts.push(dm301Txt(380, 120, 'the clause: F12 = F11 + F10 = 89 + 55 = 144 — every chip after the seeds is the sum of the two before it', 10.5, dm301c.ink, 'middle', '700'))
  // the true-scaled bar chart
  const base = 400
  parts.push(dm301Line(46, base, 726, base, dm301c.green, 2.4))
  const pts: Array<[number, number]> = []
  for (let i = 0; i < 12; i++) {
    const h = (F[i] / 144) * 240
    const hot = i === 9 || i === 11
    pts.push([bx(i) + 26, base - h])
    parts.push(dm301Rect(bx(i) + 3, base - h, 46, h, hot ? dm301c.orange : dm301c.teal, 0.8, dm301c.tealInk, 1))
    parts.push(dm301Txt(bx(i) + 26, base - h - 6, `${F[i]}`, 9.5, hot ? dm301c.orange : dm301c.ink, 'middle', '700'))
    parts.push(dm301Txt(bx(i) + 26, base + 18, `${i + 1}`, 9.5, dm301c.mid, 'middle'))
  }
  parts.push(dm301Smooth(pts, dm301c.amber, 2.2))
  parts.push(dm301Txt(64, base + 18, 'index', 9.5, dm301c.mid, 'start'))
  // footnotes
  parts.push(dm301Txt(380, 444, 'the bars are drawn TRUE TO SCALE — 144 is twice 72, so the last bars dominate: the register bends toward the doubling habit, the ratio story of the next figure', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 460, 'F10 = 55 and F12 = 144 are the exam register’s two quoted values — the tenth and twelfth chips, drawn orange', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 476, 'ten additions built the ten clause applications F3 through F12 — one pass, no repetition; the naive call-tree version repeats work, and 3.3 prices that census', 10.5, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 490, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the ratio convergence: the eleven successive        */
/* ratios F2/F1 .. F12/F11 as dots against the dashed φ line at        */
/* 1.6180339887, the pinned pair 55/34 = 1.6176471 ringed in orange,   */
/* the alternation above and below the limit visible in the zigzag    */
/* ------------------------------------------------------------------ */
const dm301F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm301Txt(380, 16, 'THE RATIO CONVERGENCE — 55/34 = 1.6176471 AGAINST φ = 1.6180339887', 12.5, dm301c.ink, 'middle', '700'))
  parts.push(dm301Txt(380, 36, 'the ratios of consecutive register values, plotted — the vertical window 0.95 to 2.05, chosen so the approach is visible', 10, dm301c.tealInk, 'middle'))
  const R = [1, 2, 1.5, 5 / 3, 1.6, 1.625, 21 / 13, 34 / 21, 55 / 34, 89 / 55, 144 / 89]
  const px = (i: number): number => 100 + i * 57
  const py = (r: number): number => 320 - ((r - 0.95) / 1.1) * 240
  // the grid
  const grid = [1, 1.5, 2]
  for (const g of grid) {
    parts.push(dm301Line(66, py(g), 704, py(g), dm301c.faint, 1.1, '4 5'))
    parts.push(dm301Txt(60, py(g) + 3.5, g.toFixed(1), 9.5, dm301c.mid, 'end'))
  }
  // the φ line
  const phiY = py(1.6180339887)
  parts.push(dm301Line(66, phiY, 704, phiY, dm301c.amber, 2, '7 5'))
  parts.push(dm301Txt(72, phiY - 10, 'φ = 1.6180339887 — the golden ratio, (1+√5)/2', 10.5, dm301c.amber, 'start', '700'))
  // the zigzag through the dots
  for (let i = 0; i < 10; i++) parts.push(dm301Line(px(i), py(R[i]), px(i + 1), py(R[i + 1]), dm301c.teal, 1.2))
  // the dots
  for (let i = 0; i < 11; i++) {
    const hot = i === 8
    parts.push(dm301Dot(px(i), py(R[i]), hot ? dm301c.orange : dm301c.teal, hot ? 7 : 4.5))
  }
  // the labels
  parts.push(dm301Txt(px(1), py(2) - 12, '2', 10, dm301c.ink, 'middle', '700'))
  parts.push(dm301Txt(px(2), py(1.5) + 20, '3/2 = 1.5', 9.5, dm301c.ink, 'middle', '700'))
  parts.push(dm301Halo(px(8), py(55 / 34) - 16, '55/34 = 1.6176471', 10.5, dm301c.orange, 'middle', '700'))
  parts.push(dm301Halo(px(10) - 6, py(144 / 89) + 24, '144/89 = 1.6179775', 9.5, dm301c.ink, 'end', '700'))
  parts.push(dm301Halo(px(9) + 14, py(89 / 55) - 13, '89/55 = 1.6181818', 9.5, dm301c.ink, 'start', '700'))
  // the index axis
  parts.push(dm301Line(66, 320, 704, 320, dm301c.green, 2))
  for (let i = 0; i < 11; i++) parts.push(dm301Txt(px(i), 338, `${i + 1}`, 9, dm301c.mid, 'middle'))
  parts.push(dm301Txt(64, 338, 'F(k+1)/Fk', 9, dm301c.mid, 'end'))
  // the verdict strip
  parts.push(dm301Txt(380, 364, 'the ratios ALTERNATE — below φ, above φ, below — and CLOSE IN: the pinned pair 55/34 = 1.6176471 lands below; 89/55 lands above; 144/89 below again', 10.5, dm301c.ink, 'middle', '700'))
  // footnotes
  parts.push(dm301Txt(380, 388, 'the convergence is CHECKED here — seven decimals deep at the pinned pair — and the derivation shows φ is the only possible limit; the machinery that certifies the limit EXISTS is Real Analysis’s, named at the door', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 404, 'the alternation itself is provable — each ratio sits on the opposite side of φ from its predecessor, a consequence of Cassini’s identity, the ground Advanced Algebra’s recurring-series lessons own and 3.2 re-proves', 10.5, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 420, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the Hanoi 3-disk trace as a state ladder: eight    */
/* rows (start plus seven moves), three pegs per row, disks drawn to  */
/* scale (1 teal, 2 amber, 3 orange), the three phase brackets on the  */
/* right spelling 2T(2) + 1 = 7                                        */
/* ------------------------------------------------------------------ */
const dm301F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm301Txt(380, 16, 'THE 3-DISK TRACE — SEVEN MOVES AS A STATE LADDER', 13, dm301c.ink, 'middle', '700'))
  parts.push(dm301Txt(380, 36, 'the rules: one disk at a time, never a larger upon a smaller — the target is peg C · disks drawn to scale: 1 teal, 2 amber, 3 orange', 10, dm301c.tealInk, 'middle'))
  const pegX = [232, 402, 572]
  const pegName = ['A', 'B', 'C']
  const S: number[][][] = [
    [[3, 2, 1], [], []],
    [[3, 2], [], [1]],
    [[3], [2], [1]],
    [[3], [2, 1], []],
    [[], [2, 1], [3]],
    [[1], [2], [3]],
    [[1], [], [3, 2]],
    [[], [], [3, 2, 1]],
  ]
  const moveLbl = [
    'start', '1 · disk 1: A→C', '2 · disk 2: A→B', '3 · disk 1: C→B',
    '4 · disk 3: A→C', '5 · disk 1: B→A', '6 · disk 2: B→C', '7 · disk 1: A→C',
  ]
  const dw = [36, 50, 64]
  const dc = [dm301c.teal, dm301c.amber, dm301c.orange]
  const baseY = (r: number): number => 82 + r * 56
  for (let r = 0; r < 8; r++) {
    const bY = baseY(r)
    parts.push(dm301Txt(30, bY - 12, moveLbl[r], 9.5, r === 0 ? dm301c.tealInk : dm301c.ink, 'start', '700'))
    for (let p = 0; p < 3; p++) {
      parts.push(dm301Line(pegX[p], bY - 40, pegX[p], bY, dm301c.green, 2))
      parts.push(dm301Line(pegX[p] - 34, bY, pegX[p] + 34, bY, dm301c.sep, 1.6))
      const stack = S[r][p]
      for (let j = 0; j < stack.length; j++) {
        const disk = stack[j]
        parts.push(dm301Rect(pegX[p] - dw[disk - 1] / 2, bY - 10 - j * 12, dw[disk - 1], 10, dc[disk - 1], 0.85, dm301c.tealInk, 1.1))
      }
    }
    parts.push(dm301Txt(pegX[0], bY + 12, pegName[0], 9, dm301c.mid, 'middle', '700'))
    parts.push(dm301Txt(pegX[1], bY + 12, pegName[1], 9, dm301c.mid, 'middle', '700'))
    parts.push(dm301Txt(pegX[2], bY + 12, pegName[2], 9, dm301c.mid, 'middle', '700'))
  }
  // the phase brackets on the right
  const bracket = (r1: number, r2: number, l1: string, l2: string): void => {
    const y1 = baseY(r1) - 38, y2 = baseY(r2) + 4
    parts.push(dm301Line(642, y1, 642, y2, dm301c.amber, 1.8))
    parts.push(dm301Line(642, y1, 648, y1, dm301c.amber, 1.8))
    parts.push(dm301Line(642, y2, 648, y2, dm301c.amber, 1.8))
    parts.push(dm301Txt(654, (y1 + y2) / 2 - 4, l1, 9, dm301c.ink, 'start', '700'))
    parts.push(dm301Txt(654, (y1 + y2) / 2 + 10, l2, 9, dm301c.tealInk, 'start'))
  }
  bracket(1, 3, '2-disk shift A→B', 'T(2) = 3 moves')
  bracket(4, 4, 'great disk A→C', '1 move — only it')
  bracket(5, 7, '2-disk shift B→C', 'T(2) = 3 moves')
  // the verdict
  parts.push(dm301Halo(380, 500, 'T(3) = 3 + 1 + 3 = 2·T(2) + 1 = 7 — the recursion drawn as a run', 11.5, dm301c.amber, 'middle', '700'))
  // footnotes
  parts.push(dm301Txt(380, 526, 'read the trace as the recursion: moves 1–3 shift the two-disk tower A→B (itself a miniature Hanoi), move 4 walks the great disk, moves 5–7 rebuild B→C — the definition and the run agree move for move', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 542, 'and the shape generalizes: four disks = the 7-move trace onto B, cross the fourth, redo it onto C — 15 moves; the doubling has begun, and the law 2ⁿ − 1 with 10 disks = 1023 and 20 disks = 1,048,575 is the next figure’s business', 10.5, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 556, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the Hanoi law: bars for 3, 10 and 20 disks on the  */
/* honest log₂ scale (heights ∝ disk counts), the pinned values       */
/* 7, 1023 = 2¹⁰ − 1 and 1,048,575 = 2²⁰ − 1, the doubling register   */
/* 1..1023 as a chip strip beneath                                     */
/* ------------------------------------------------------------------ */
const dm301F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm301Txt(380, 16, 'THE HANOI LAW — 2ⁿ − 1: SEVEN MOVES, 1023, 1,048,575', 13, dm301c.ink, 'middle', '700'))
  parts.push(dm301Txt(380, 42, 'bar heights drawn on the log₂ scale — each bar stands as tall as its disk count; at true scale the 20-disk bar would tower 149,796 times the 3-disk bar', 10, dm301c.tealInk, 'middle'))
  const bars: Array<{ n: number; sub: string; disk: string; time: string }> = [
    { n: 3, sub: '7 moves', disk: '3 disks', time: '7 seconds' },
    { n: 10, sub: '1023 = 2¹⁰ − 1 moves', disk: '10 disks', time: 'about 17 minutes' },
    { n: 20, sub: '1,048,575 = 2²⁰ − 1 moves', disk: '20 disks', time: 'about 12 days' },
  ]
  const x = [150, 380, 610]
  const base = 282
  for (let i = 0; i < 3; i++) {
    const h = (bars[i].n / 20) * 190
    parts.push(dm301Rect(x[i] - 46, base - h, 92, h, i === 2 ? dm301c.orange : dm301c.teal, 0.8, dm301c.tealInk, 1.6))
    parts.push(dm301Txt(x[i], base - h - 22, bars[i].sub, 11.5, i === 2 ? dm301c.orange : dm301c.ink, 'middle', '700'))
    parts.push(dm301Badge(x[i], base + 26, `${bars[i].n}`, i === 2 ? dm301c.orange : dm301c.amber))
    parts.push(dm301Txt(x[i], base + 58, `${bars[i].disk}`, 10.5, dm301c.ink, 'middle', '700'))
    parts.push(dm301Txt(x[i], base + 74, bars[i].time, 9.5, dm301c.tealInk, 'middle'))
  }
  parts.push(dm301Line(60, base, 726, base, dm301c.green, 2.4))
  // the doubling register strip
  parts.push(dm301Txt(36, 380, 'the doubling register — every added disk doubles the count and adds one:', 10.5, dm301c.tealInk, 'start', '700'))
  const T = [1, 3, 7, 15, 31, 63, 127, 255, 511, 1023]
  for (let k = 0; k < 10; k++) {
    const cx = 36 + k * 70.6
    const last = k === 9
    parts.push(dm301Rect(cx, 392, 60, 26, last ? dm301c.panel : dm301c.white, last ? 0.8 : 1, last ? dm301c.amber : dm301c.tealInk, last ? 2.2 : 1.4))
    parts.push(dm301Txt(cx + 30, 409.5, `${T[k]}`, 11, dm301c.ink, 'middle', '700'))
    parts.push(dm301Txt(cx + 30, 430, `n = ${k + 1}`, 8.5, dm301c.mid, 'middle'))
  }
  // footnotes
  parts.push(dm301Txt(380, 452, 'each added disk doubles the work: past a thousand at ten disks, past a million at twenty — the exponential wall lesson 2.2 built around 2ⁿ, met again in a physical game you can hold in one hand', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 468, 'the exam register’s trap lives here: the counts are 2ⁿ − 1, and the engineered distractors are 2ⁿ (1024, 1,048,576 — the shifted register) and 2ⁿ⁻¹ (one doubling short)', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 484, 'at one move per second: 7 seconds for 3 disks, about 17 minutes for 10, about 12 days for 20 — and the temple’s 64 disks about 585 billion years, the legend priced honestly', 10.5, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 498, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the set recursion ladder: the base anchor 1 ∈ S    */
/* and the +2 clause stepping through the odds 3, 5, 7, 9, 11 as a     */
/* rising staircase, every element carrying its membership             */
/* certificate, the smallest-set law panel beneath                     */
/* ------------------------------------------------------------------ */
const dm301F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm301Txt(380, 16, 'THE SET RECURSION LADDER — THE ODDS GENERATED FROM 1', 13, dm301c.ink, 'middle', '700'))
  const vals = ['1', '3', '5', '7', '9', '11']
  const certs = [
    'the base clause', '1 ∈ S ⇒ 3 ∈ S', '3 ∈ S ⇒ 5 ∈ S', '5 ∈ S ⇒ 7 ∈ S', '7 ∈ S ⇒ 9 ∈ S', '9 ∈ S ⇒ 11 ∈ S',
  ]
  const bx = (k: number): number => 40 + k * 118
  const by = (k: number): number => 132 - k * 14
  for (let k = 0; k < 6; k++) {
    const base = k === 0
    parts.push(dm301Rect(bx(k), by(k), 92, 34, base ? dm301c.panel2 : dm301c.white, base ? 0.9 : 1, base ? dm301c.amber : dm301c.tealInk, base ? 2.6 : 1.8))
    parts.push(dm301Txt(bx(k) + 46, by(k) + 22, vals[k], 13.5, dm301c.ink, 'middle', '700'))
    if (base) parts.push(dm301Txt(bx(k) + 46, by(k) - 8, '1 ∈ S — the base', 9, dm301c.amber, 'middle', '700'))
    parts.push(dm301Txt(bx(k) + 46, by(k) + 52, certs[k], 8.5, dm301c.tealInk, 'middle'))
    if (k < 5) {
      parts.push(dm301Arrow(bx(k) + 94, by(k) + 14, bx(k + 1) - 2, by(k + 1) + 20, dm301c.orange, 2.2))
      parts.push(dm301Txt((bx(k) + bx(k + 1)) / 2 + 46, (by(k) + by(k + 1)) / 2 + 2, '+2', 10.5, dm301c.orange, 'middle', '700'))
    }
  }
  parts.push(dm301Txt(380, 200, 'the clause runs forever: k ∈ S → k + 2 ∈ S — the register 1, 3, 5, 7, 9, 11, … with every element certified', 10.5, dm301c.ink, 'middle', '700'))
  // the smallest-set law panel
  parts.push(dm301Rect(36, 216, 688, 92, dm301c.panel, 0.55, dm301c.sep, 1.6))
  parts.push(dm301Txt(380, 238, 'THE SMALLEST-SET LAW', 11.5, dm301c.tealInk, 'middle', '700'))
  parts.push(dm301Txt(380, 258, 'S is the SMALLEST set containing 1 and closed under k → k+2 — the intersection of every closed set', 10, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 276, 'all of ℕ is closed too (1 ∈ ℕ, k ∈ ℕ → k+2 ∈ ℕ) — but it is NOT the smallest: the evens were never forced in', 10, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 294, 'so the definition names the odds — no evens, no exceptions, no visitors', 10, dm301c.tealInk, 'middle', '600'))
  // footnotes
  parts.push(dm301Txt(380, 328, 'why 4 can never join: to enter, 4 would need 2 ∈ S (the clause only ever adds 2); 2 would need 0 ∈ S; the descent 4 → 2 → 0 never meets the base 1 — and the oddness invariant (1 is odd; k odd ⇒ k+2 odd) bars every even at once', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 344, 'membership is certifiable by a FINITE certificate — a chain of clause applications ending at the base: 11 is in S because 9 is, because 7 is, … because 1 is, because the base says so', 10.5, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 358, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the recursion census table-figure: four panels     */
/* (the factorial 1 seed, the Fibonacci register 2 seeds, the         */
/* Towers of Hanoi 1 seed + 2 subcalls, the set recursion 1 base        */
/* element), the census chips beneath                                 */
/* ------------------------------------------------------------------ */
const dm301F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm301Txt(380, 16, 'THE RECURSION CENSUS — SEEDS, READS AND CALLS PER DEFINITION', 13, dm301c.ink, 'middle', '700'))
  const px = [30, 218, 406, 594]
  const head = ['THE FACTORIAL', 'THE FIBONACCI', 'THE TOWERS OF HANOI', 'THE SET RECURSION']
  const badgeN = ['1', '2', '2', '1']
  const badgeRing = [dm301c.amber, dm301c.teal, dm301c.orange, dm301c.green]
  const badgeLbl = ['SEED', 'SEEDS', 'SUBCALLS', 'BASE ELEMENT']
  const baseLn = ['base: 0! = 1', 'base: F1 = F2 = 1', 'base: T(1) = 1', 'base: 1 ∈ S']
  const readLn = ['clause reads 1 back: k!', 'clause reads 2 back:', 'clause makes 2 subcalls:', 'closure: k ∈ S → k+2 ∈ S']
  const readLn2 = ['', 'Fn−1, Fn−2', 'T(n−1), T(n−1)', '']
  const runLn = ['5! = 120 in 5 unfoldings', 'to F12 = 144 in 10 adds', 'T(3) = 7; T(10) = 1023', 'the odds 1, 3, 5, 7, 9, 11']
  const shapeLn = ['a chain — one call per level', 'a chain with memory — one pass', 'a doubling tree — the wall', 'read by the smallest-set law']
  for (let i = 0; i < 4; i++) {
    const cx = px[i] + 88
    parts.push(dm301Rect(px[i], 44, 176, 262, i === 2 ? dm301c.panel2 : dm301c.panel, 0.45, dm301c.sep, 1.4))
    parts.push(dm301Txt(cx, 64, head[i], 10.5, dm301c.tealInk, 'middle', '700'))
    parts.push(dm301Badge(cx, 100, badgeN[i], badgeRing[i]))
    parts.push(dm301Txt(cx, 128, badgeLbl[i], 9.5, dm301c.ink, 'middle', '700'))
    parts.push(dm301Txt(cx, 150, baseLn[i], 9.5, dm301c.mid, 'middle'))
    parts.push(dm301Txt(cx, 174, readLn[i], 9, dm301c.tealInk, 'middle', '600'))
    if (readLn2[i]) parts.push(dm301Txt(cx, 188, readLn2[i], 9, dm301c.tealInk, 'middle', '700'))
    parts.push(dm301Line(px[i] + 18, 202, px[i] + 158, 202, dm301c.sep, 1.2))
    parts.push(dm301Txt(cx, 220, runLn[i], 9.5, dm301c.ink, 'middle', '700'))
    parts.push(dm301Txt(cx, 248, shapeLn[i], 8.5, dm301c.mid, 'middle'))
    parts.push(dm301Txt(cx, 288, i === 2 ? 'the cost: 2ⁿ − 1' : i === 1 ? 'the cost: one pass' : i === 0 ? 'the cost: n unfoldings' : 'the register: forced only', 9.5, i === 2 ? dm301c.red : dm301c.tealInk, 'middle', '700'))
  }
  // the census chips
  parts.push(dm301Txt(380, 330, 'the census read as one line per definition', 10, dm301c.mid, 'middle', '700'))
  const chip = (x: number, w: number, s: string): void => {
    parts.push(dm301Rect(x, 340, w, 26, dm301c.teal, 0.12, dm301c.teal, 1.4))
    parts.push(dm301Txt(x + w / 2, 357.5, s, 9.5, dm301c.tealInk, 'middle', '700'))
  }
  chip(44, 156, '1 seed · reads 1 back')
  chip(232, 156, '2 seeds · reads 2 back')
  chip(420, 156, '1 seed · calls itself twice')
  chip(608, 152, '1 base · one closure')
  // footnotes
  parts.push(dm301Txt(380, 390, 'the seed census equals the clause’s reach: pin as many base values as the clause reads back — the Fibonacci clause reads two, so two seeds; the factorial reads one, so one', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 406, 'the CALL census is the cost story: a clause that calls itself twice doubles the work every level — Hanoi’s 2ⁿ − 1 — while a clause that merely READS back runs in one pass', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 422, 'the set species trades values for elements: one base element, one closure clause, the smallest-set law as the reading — the odds 1, 3, 5, 7, 9, 11 its pinned register', 10.5, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 436, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a recursion traced to its base: T(4) unpacked  */
/* to T(1) = 1 on the left, the call tree on the right with its       */
/* 1 + 2 + 4 + 8 = 15 nodes, the verdict T(4) = 15 = 2⁴ − 1            */
/* ------------------------------------------------------------------ */
const dm301S1 = (): string => {
  const parts: string[] = []
  parts.push(dm301Txt(380, 16, 'S1 — A RECURSION TRACED TO ITS BASE: T(4) = 15', 13, dm301c.ink, 'middle', '700'))
  // the unpack chain
  parts.push(dm301Txt(134, 40, 'unpack down · values up', 9.5, dm301c.mid, 'middle', '700'))
  const rows = ['T(4) = 2T(3) + 1', 'T(3) = 2T(2) + 1', 'T(2) = 2T(1) + 1', 'T(1) = 1 — THE BASE']
  const vals = ['= 15', '= 7', '= 3', '= 1']
  for (let k = 0; k < 4; k++) {
    const y = 50 + k * 54
    const base = k === 3
    parts.push(dm301Rect(36, y, 196, 34, base ? dm301c.panel2 : dm301c.white, base ? 0.85 : 1, base ? dm301c.amber : dm301c.tealInk, base ? 2.6 : 1.8))
    parts.push(dm301Txt(134, y + 22, rows[k], 11.5, dm301c.ink, 'middle', '700'))
    parts.push(dm301Txt(252, y + 22, vals[k], 11, base ? dm301c.amber : dm301c.orange, 'start', '700'))
    if (k < 3) parts.push(dm301Arrow(134, y + 35, 134, y + 53, dm301c.teal, 2))
    if (k > 0) parts.push(dm301Arrow(252, y - 1, 252, y - 19, dm301c.orange, 2))
  }
  // the call tree
  const node = (x: number, y: number, s: string, leaf: boolean): void => {
    parts.push(dm301Dot(x, y, leaf ? dm301c.teal : dm301c.ink, leaf ? 4 : 5.5))
    parts.push(dm301Txt(x, y - 9, s, 8, dm301c.ink, 'middle', '700'))
  }
  const edge = (x1: number, y1: number, x2: number, y2: number): void => {
    parts.push(dm301Line(x1, y1 + 2, x2, y2 - 2, dm301c.green, 1.2))
  }
  // level 4 leaves: 8 nodes
  const leafX: number[] = []
  for (let j = 0; j < 8; j++) leafX.push(436 + j * 38.5)
  // level 3: 4 nodes
  const l3X = [464, 540, 616, 692]
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 2; j++) edge(l3X[i], 152, leafX[2 * i + j], 212)
  }
  for (let i = 0; i < 4; i++) node(l3X[i], 152, 'T(2)', false)
  // level 2: 2 nodes
  const l2X = [502, 654]
  for (let i = 0; i < 2; i++) {
    edge(l2X[i], 96, l3X[2 * i], 152)
    edge(l2X[i], 96, l3X[2 * i + 1], 152)
  }
  for (let i = 0; i < 2; i++) node(l2X[i], 96, 'T(3)', false)
  // root
  edge(578, 44, 502, 96)
  edge(578, 44, 654, 96)
  node(578, 44, 'T(4)', false)
  // leaves (drawn last, on top)
  for (let j = 0; j < 8; j++) node(leafX[j], 212, 'T(1)', true)
  // level badges
  parts.push(dm301Badge(734, 44, '1', dm301c.amber))
  parts.push(dm301Badge(734, 96, '2', dm301c.amber))
  parts.push(dm301Badge(734, 152, '4', dm301c.amber))
  parts.push(dm301Badge(734, 212, '8', dm301c.amber))
  // the verdict
  parts.push(dm301Halo(380, 258, 'the tree’s census: 1 + 2 + 4 + 8 = 15 nodes — T(4) = 2⁴ − 1 — every level doubles', 11.5, dm301c.amber, 'middle', '700'))
  // footnotes
  parts.push(dm301Txt(380, 290, 'each call at level n spawns two at level n−1 — the doubling that 2.2’s wall prices; the move count and the call count share this register', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 306, 'check the unpack against the tree: T(4)’s box holds one root, its two T(3) children hold the two subcalls, and the eight T(1) leaves are the base cases — the box count and the node count agree at 15', 10.5, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 324, 'A recursion traced to its base: T(4) = 15 unpacked on the left as T(4) = 2T(3) + 1 down to T(1) = 1, and drawn on the right as a call tree with 1 + 2 + 4 + 8 = 15 nodes', 'Two halves. On the left, four stacked boxes unpack the Hanoi recursion: T(4) = 2T(3) + 1, T(3) = 2T(2) + 1, T(2) = 2T(1) + 1 and the amber base T(1) = 1, with teal down arrows for the unpacking and orange up arrows returning the values 1, 3, 7 and 15. On the right, a binary call tree: a root T(4) with two children T(3), four grandchildren T(2) and eight leaves T(1), level badges reading 1, 2, 4 and 8. A halo verdict reads the tree census 1 + 2 + 4 + 8 = 15 nodes, T(4) = 2 to the 4 minus 1, every level doubles.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the call count for 5!: the chain                 */
/* 5! → 4! → 3! → 2! → 1! → 0! with the multipliers ×5 … ×1, the        */
/* base chip amber, the values 120 … 1 beneath, the verdict: six       */
/* values, five unfoldings; a program stopping at 1! makes 5 calls     */
/* ------------------------------------------------------------------ */
const dm301S2 = (): string => {
  const parts: string[] = []
  parts.push(dm301Txt(380, 16, 'S2 — THE CALL COUNT FOR 5!: FIVE UNFOLDINGS TO THE BASE', 13, dm301c.ink, 'middle', '700'))
  const labels = ['5!', '4!', '3!', '2!', '1!', '0!']
  const vals = ['120', '24', '6', '2', '1', '1']
  const mults = ['×5', '×4', '×3', '×2', '×1']
  const bx = (k: number): number => 44 + k * 118
  for (let k = 0; k < 6; k++) {
    const base = k === 5
    parts.push(dm301Rect(bx(k), 48, 100, 36, base ? dm301c.panel2 : dm301c.white, base ? 0.9 : 1, base ? dm301c.amber : dm301c.tealInk, base ? 2.6 : 1.8))
    parts.push(dm301Txt(bx(k) + 50, 71, labels[k], 13, dm301c.ink, 'middle', '700'))
    if (k < 5) {
      parts.push(dm301Arrow(bx(k) + 101, 66, bx(k + 1) - 1, 66, dm301c.orange, 2))
      parts.push(dm301Txt(bx(k) + 104, 54, mults[k], 9, dm301c.orange, 'start', '700'))
    }
    parts.push(dm301Txt(bx(k) + 50, 106, vals[k], 10.5, k === 0 ? dm301c.orange : dm301c.mid, 'middle', '700'))
  }
  parts.push(dm301Txt(36, 106, 'values', 9.5, dm301c.mid, 'end'))
  // the verdict panel
  parts.push(dm301Rect(90, 128, 580, 50, dm301c.panel, 0.8, dm301c.amber, 2))
  parts.push(dm301Txt(380, 148, 'six values, five unfoldings — the definition bottoms out at 0! = 1', 11.5, dm301c.ink, 'middle', '700'))
  parts.push(dm301Txt(380, 167, 'a program with stopping case 1! makes 5 nested calls — 3.3’s census pin', 10, dm301c.tealInk, 'middle', '600'))
  // footnotes
  parts.push(dm301Txt(380, 202, 'the call chain is a PATH, not a tree: the clause reads one value back, so each call makes at most one subcall — depth 5, no branching', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 218, 'Hanoi’s clause calls itself twice — its tree doubles; the factorial’s chain merely lengthens. The census difference is the growth story of 2.2 in miniature', 10.5, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 234, 'The call count for 5 factorial: the chain from 5! through 4!, 3!, 2! and 1! to the amber base 0!, with multipliers times 5 through times 1 and the values 120 down to 1', 'Six chips joined by orange arrows. The chips read 5 factorial, 4 factorial, 3 factorial, 2 factorial, 1 factorial and 0 factorial, the last one amber, with arrows labelled times 5, times 4, times 3, times 2 and times 1, and the values 120, 24, 6, 2, 1 and 1 written beneath. A verdict panel reads six values, five unfoldings, the definition bottoms out at 0! = 1, and that a program with stopping case 1 factorial makes 5 nested calls. Footnotes contrast the path-shaped call chain with Hanoi’s doubling tree.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — a register value verified two ways: F12 = 144   */
/* above by the register ladder (89 + 55), below by the column sum     */
/* 1 + 1 + 2 + ⋯ + 55 = 143 with + 1 = 144                             */
/* ------------------------------------------------------------------ */
const dm301S3 = (): string => {
  const parts: string[] = []
  parts.push(dm301Txt(380, 16, 'S3 — A REGISTER VALUE VERIFIED TWO WAYS: F12 = 144', 13, dm301c.ink, 'middle', '700'))
  const F = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144]
  // way 1: the register ladder
  parts.push(dm301Txt(36, 40, 'WAY 1 — the register iterated:', 10.5, dm301c.tealInk, 'start', '700'))
  const bx = (i: number): number => 34 + i * 58
  for (let i = 0; i < 12; i++) {
    const hot = i === 11
    parts.push(dm301Rect(bx(i), 50, 52, 26, hot ? dm301c.panel2 : dm301c.white, hot ? 0.9 : 1, hot ? dm301c.amber : dm301c.tealInk, hot ? 2.6 : 1.4))
    parts.push(dm301Txt(bx(i) + 26, 67.5, `${F[i]}`, 10.5, dm301c.ink, 'middle', '700'))
  }
  parts.push(dm301Txt(620, 100, 'F12 = F11 + F10 = 89 + 55 = 144', 11, dm301c.amber, 'middle', '700'))
  // way 2: the column sum
  parts.push(dm301Txt(36, 128, 'WAY 2 — the sum pattern:', 10.5, dm301c.tealInk, 'start', '700'))
  const run = [1, 2, 4, 7, 12, 20, 33, 54, 88, 143]
  for (let k = 0; k < 10; k++) {
    const cx = 34 + k * 63
    parts.push(dm301Rect(cx, 138, 50, 26, k === 9 ? dm301c.panel : dm301c.white, k === 9 ? 0.8 : 1, k === 9 ? dm301c.amber : dm301c.tealInk, k === 9 ? 2.4 : 1.4))
    parts.push(dm301Txt(cx + 25, 155.5, `${F[k]}`, 10.5, dm301c.ink, 'middle', '700'))
    parts.push(dm301Txt(cx + 25, 180, `${run[k]}`, 8.5, dm301c.mid, 'middle'))
    if (k < 9) parts.push(dm301Txt(cx + 56.5, 155.5, '+', 10, dm301c.mid, 'middle', '700'))
  }
  parts.push(dm301Txt(30, 180, 'running', 8.5, dm301c.mid, 'end'))
  parts.push(dm301Txt(666, 155.5, '+ 1 = 144', 11, dm301c.amber, 'start', '700'))
  // the verdict
  parts.push(dm301Halo(380, 222, 'F12 = 144 both ways — the clause summed (89 + 55) and the register totaled (F1 + ⋯ + F10 = 143, then + 1)', 11, dm301c.amber, 'middle', '700'))
  // footnotes
  parts.push(dm301Txt(380, 250, 'the sum pattern F1 + F2 + ⋯ + F10 = F12 − 1 is the identity 3.2 proves by induction — checked here by direct addition: 1+1+2+3+5+8+13+21+34+55 = 143', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 266, 'two independent routes to one value is the house audit habit — the recursion’s answer cross-checked by a different machine, exactly as 2.1 audited the AP total by the pairing', 10.5, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 282, 'A register value verified two ways: F12 = 144 by the register ladder above (89 + 55) and by the column sum of the first ten values below, 143 plus 1', 'Two rows. The upper row shows twelve chips holding the Fibonacci values 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89 and 144, the last chip amber, with the clause spelled out as F12 = F11 + F10 = 89 + 55 = 144. The lower row shows ten chips holding 1, 1, 2, 3, 5, 8, 13, 21, 34 and 55 joined by plus signs, with running totals 1, 2, 4, 7, 12, 20, 33, 54, 88 and 143 beneath, and the note plus 1 = 144. A verdict reads F12 = 144 both ways, and footnotes name the identity lesson 3.2 proves and the audit habit of two independent routes.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 3.1 — recursive definitions: the        */
/* self-referential contract, written, run, traced and counted         */
/* ------------------------------------------------------------------ */
export const lessonDm301: Lesson = {
  id: 'dm-recursive-definitions',
  number: '3.1',
  title: 'Recursive Definitions',
  concepts: [
    'recursion',
    'base case and recursive clause',
    'the factorial',
    'the Fibonacci register',
    'the Towers of Hanoi',
    'structural definition',
  ],
  objectives: [
    'Define recursion precisely — the base case anchoring explicit values and the recursive clause building each later value from strictly earlier ones — and diagnose the two failure modes: the definition with no base and the circular clause reading later values',
    'Unpack the factorial by hand — 0! = 1 the base, (k+1)! = (k+1)·k! the clause, 5! = 120 = 5·4·3·2·1 — and price the empty product honestly, watching the recursion meet the closed forms it foreshadows: S(100) = 5050 and the bit-string census 1024',
    'Run the Fibonacci register — the double seed F1 = F2 = 1, the clause Fn = Fn−1 + Fn−2 — through its twelve values to F10 = 55 and F12 = 144, watching the ratio 55/34 = 1.6176471 tend to φ = 1.6180339887',
    'Trace the Towers of Hanoi on three disks — T(n) = 2T(n−1) + 1 from T(1) = 1 to 7 moves — and extend the law 2ⁿ − 1 to 10 disks = 1023 and 20 disks = 1,048,575, meeting 2.2’s exponential wall again',
    'Generate recursively defined sets by structural definition — the odds 1, 3, 5, 7, 9, 11 from 1 ∈ S and k ∈ S → k+2 ∈ S, the balanced parenthesis strings — and apply the smallest-set law to pin exactly which set the clauses name',
    'Answer the exam register in both its voices — trace recursive fragments, count the calls a definition makes, price Hanoi towers — and place the chapter arc: 3.2 proves the recurrences, 3.3 verifies the recursive algorithms',
  ],
  prerequisites: ['dm-sets-functions-and-sequences-at-work', 'dm-the-growth-of-functions-big-o-and-its-kin'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter turns to the self-referential          */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Two chapters of this book have taught you to count and to compute. Chapter 1 built the counting ground — Sets, Functions and Sequences at Work with the logic toolkit standing behind it — and Continuous versus Discrete opened the very first register with the doubling census: one added bit doubles the patterns, and ten bits give 1024. Chapter 2 turned the machine itself into the object: Algorithms as Objects wrote the machines down, traced them by hand and counted their steps; The Growth of Functions: Big-O and Its Kin priced what those counts become as the input grows; The Complexity Census hung every machine on one wall and named the wall’s two unclimbable steps. This chapter makes its own decisive move, and it looks at first like a scandal: we let a definition USE THE VERY THING IT DEFINES. The factorial of five will be defined using the factorial of four. The twelfth Fibonacci value will be defined using the eleventh and the tenth together. The cost of moving twenty golden disks will be defined using the cost of moving nineteen. Used carelessly, such a definition is a cheat — a dictionary that defines recursion as “see recursion”. Used lawfully, it is the most powerful definitional engine mathematics owns, and this lesson is its statute book: what the two clauses of the contract must say, why the descent is forced to land, and how to read, trace and count the definitions the exam register loves best.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the self-referential contract itself: a recursive definition is a base case — explicit, non-circular, the anchor — plus a recursive clause that defines each later value from strictly earlier ones; we price the two failure modes (no base, and circularity that reads later values) and meet the Collatz process as the honest contrast. Second, the first recursions: the factorial 0! = 1 with (k+1)! = (k+1)·k!, unpacked all the way to 5! = 120 = 5·4·3·2·1; the recursive sum S(n) = S(n−1) + n with S(1) = 1, run to S(100) = 5050, where it meets the Gauss formula 100·101/2; and the bit-string recursion b(n) = 2·b(n−1) with b(0) = 1, giving 1024 at n = 10 — chapter 1’s census reborn. Third, the Fibonacci register: the double seed F1 = F2 = 1, the twelve values to F12 = 144 with F10 = 55, and the ratio 55/34 = 1.6176471 crowding the golden ratio φ = 1.6180339887. Fourth, the Towers of Hanoi: T(n) = 2T(n−1) + 1 from T(1) = 1, traced on three disks for 7 moves and extended to 10 disks = 1023 = 2¹⁰ − 1 and 20 disks = 1,048,575 = 2²⁰ − 1 — the exponential wall of 2.2 met again. Fifth, recursively defined sets: the odds 1, 3, 5, 7, 9, 11 generated by 1 ∈ S and k ∈ S → k+2 ∈ S, the smallest-set law, and structural induction named forward. Sixth, the exam shape: the GATE CS register and the chapter arc. Every number in this lesson was computed and verified by the chapter’s pin engine before a word of this prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the self-referential contract                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Self-Referential Contract' },
    {
      kind: 'para',
      text: 'Open a dictionary at the R’s and look up recursion, and some editions will offer you a joke: “recursion — see recursion.” The joke works because it fails: a definition that refers to itself, with nothing else said, defines nothing at all — you could look the word up every day for the rest of your life and never learn what it means. Mathematics runs the same risk every time it tries to define a function by using the function’s own values, and the risk is real: define the factorial by “n! is n times (n−1)!” and a skeptic asks the obvious question — how do I know what (n−1)! is? The cure is the whole subject of this lesson, and it is a contract with exactly two clauses. FIRST, the base case: a starting value or two, given explicitly, with no self-reference anywhere in it. SECOND, the recursive clause: every later value defined in terms of strictly earlier ones. The self-reference survives — the definition still mentions the thing it defines — but it is disciplined: each use points strictly downward, and the descent cannot avoid landing on the base.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Recursive definition (the two-part contract)',
      text: 'A recursive definition of a function $f$ on the nonnegative integers (or on any domain where “earlier” is decided) consists of two clauses. The BASE CASE names one or more starting arguments explicitly, non-circularly: $f(0) = 1$, or $F_1 = F_2 = 1$. The RECURSIVE CLAUSE defines $f$ at every other argument in terms of values of $f$ at strictly earlier arguments: $(k+1)! = (k+1)\\cdot k!$, or $F_n = F_{n-1} + F_{n-2}$ for $n \\geq 3$. Thus every value of $f$ is pinned by finitely many clause applications ending at the base — the descent $n$, then earlier, then earlier still is forced downward, so it must land — and the definition is well-founded: a value for every argument, computed by unrolling. The proof costume that certifies this for every $n$ at once is mathematical induction — the domino principle Advanced Algebra banked, industrialized by lesson 3.2.',
    },
    {
      kind: 'figure',
      caption: 'The two-part contract, computed and drawn on the factorial. On the left, CLAUSE 1 — THE BASE CASE: 0! = 1 in its amber anchor box, explicit and non-circular, “the floor the descent lands on”. On the right, CLAUSE 2 — THE RECURSIVE CLAUSE: the formula (k+1)! = (k+1)·k! driving the arrow chain 0! → 1! → 2! → 3! → 4! → 5!, every arrow carrying its multiplier (×1, ×2, ×3, ×4, ×5), the values climbing 1, 1, 2, 6, 24, 120 while the arguments strictly fall. The contract strip runs beneath — THE BASE ANCHORS, THE CLAUSE BUILDS — flanked by the two failure modes in red: no base (S(n) = S(n−1) + n with S(1) never pinned: never starts) and circularity (g(n) = g(n+1) − n reading a later value: never lands). This figure is the lesson’s statute made visible — every definition this chapter meets will be asked to walk through it.',
      svg: dm301F1(
        'The two-part contract: the base anchor 0! = 1 on the left feeding the recursive clause (k+1)! = (k+1)·k! as an arrow chain from 0! to 5! = 120, with the two failure modes priced beneath',
        'A two-panel contract. The left panel, clause 1, the base case, holds an amber anchor box reading 0! = 1 with notes explicit and non-circular, the floor the descent lands on. The right panel, clause 2, the recursive clause, holds the formula (k+1)! = (k+1) times k! above a chain of six chips labelled 0! through 5!, joined by orange arrows each carrying its multiplier times 1 through times 5, the values reading 1, 1, 2, 6, 24 and 120. A verdict strip reads the base anchors, the clause builds, and two red failure panels describe the no-base ladder that never starts and the circular clause g of n equals g of n plus 1 minus n that never lands. Footnotes name the Collatz contrast and the induction that certifies the contract.',
      ),
    },
    {
      kind: 'para',
      text: 'The contract is easiest to read through its breaches, and there are exactly two ways to breach it. BREACH ONE — NO BASE. Write the recursive sum as S(n) = S(n−1) + n and nothing else, then ask for S(5): the clause answers “S(4) plus 5”, and S(4) answers “S(3) plus 4”, and the demand marches downward forever because no floor was ever installed — the definition never starts. BREACH TWO — CIRCULARITY. Write g(n) = g(n) + 1 and the “definition” is worse than useless: every value would have to equal itself plus one, so no value exists at all. The subtler circularity points upward: h(n) = h(n+1) − n defines h(n) from a LATER value, so the descent is a climb — h(5) demands h(6) demands h(7) — and again nothing lands. The Collatz process of lesson 2.1 is the honest contrast: its even step x → x/2 points downward, but its odd step x → 3x + 1 points UP, to a later value — so Collatz is not a recursive definition of any function; it is a process, and whether every Collatz run lands at 1 (the path of 6 does, in 8 steps: 6, 3, 10, 5, 16, 8, 4, 2, 1) is precisely what nobody has proved. Downward descent is not a style preference; it is what makes the definition mean anything.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two failure modes, priced once',
      text: 'A recursive definition fails in exactly two ways, and the exam register prices both. NO BASE: the clause without its anchor — S(n) = S(n−1) + n with S(1) never given — a ladder with no floor; every computation demands another, and no value is ever produced. CIRCULARITY: the clause that reads itself (g(n) = g(n) + 1 — no value can satisfy it) or reads LATER arguments (h(n) = h(n+1) − n — the descent climbs). A working instinct: follow the ARGUMENTS, not the values. Ask of any clause “do the arguments strictly decrease until a base case is reached?” — the factorial’s k+1 → k does; the Collatz odd step’s x → 3x + 1 does not, which is why the Collatz question is open rather than settled. And when you WRITE a recursion, count your seeds against the clause’s reach: a clause that reads two values back needs two base values, or it breaches breach one the moment it starts — the Fibonacci register’s double seed exists for exactly that reason.',
    },
    {
      kind: 'para',
      text: 'Why is the contract legal at all — what licenses a definition to mention its own subject? The honest answer has two floors. The first is the descent itself: to compute 5! you need 4!; to compute 4! you need 3!; and after five unfoldings you need 0!, which the base gives outright — so any single computation is a finite chain, not an infinite regress, and the value is forced at every link. The second floor is the proof that this happens for EVERY argument, not just the ones we unrolled — and that is a theorem about all the nonnegative integers at once, which is exactly what mathematical induction is for. This lesson will trust the contract, run it, trace it and count it; lesson 3.2 proves the readings correct, with the well-ordering principle as the anchor under the whole method. Notice also what the contract buys: recursive definitions are usually the EASIEST definitions to write and the most EXPENSIVE computations to run, while closed formulas are the reverse — and the meeting of the two, S(100) = 5050 by ninety-nine additions and by the one-shot formula 100·101/2, is the drama this chapter stages again and again.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the first recursions                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The First Recursions' },
    {
      kind: 'para',
      text: 'The oldest recursive definition in the counting business measures the number of ways to put $n$ things in order. Five books on a shelf: five choices for the first position, then four for the second, then three, two, one — $5\\cdot 4\\cdot 3\\cdot 2\\cdot 1 = 120$ arrangements, and the register of arrangements of $n$ things deserves its own name: the factorial $n!$. The recursive clause is already hiding inside the counting: arrange $n$ books by choosing the first one ($n$ ways) and then arranging the remaining $n-1$ (which is $(n-1)!$ ways) — so $n! = n\\cdot(n-1)!$, exactly the definition the register wants. Written in the house clause form, with the argument shift that keeps the algebra clean, it reads $(k+1)! = (k+1)\\cdot k!$ — define the next value from the one before it, never the same one twice. And the base: the descent $5! \\to 4! \\to 3! \\to 2! \\to 1! \\to 0!$ asks at its last step for the factorial of NOTHING, so the definition must price the empty arrangement — and it prices it at one.',
    },
    {
      kind: 'para',
      text: 'Run the contract. The base: 0! = 1. The clause, five times: 1! = 1·0! = 1·1 = 1; 2! = 2·1! = 2; 3! = 3·2! = 6; 4! = 4·3! = 24; 5! = 5·4! = 120. Read the run as an unpacking and you can watch the product unroll: 5! = 5·4! = 5·4·3! = 5·4·3·2! = 5·4·3·2·1! = 5·4·3·2·1·0! — and since 0! = 1, the whole cascade collapses to 5! = 5·4·3·2·1 = 120. Figure F2 draws both directions of the same run: the unpacking descent that reads the definition top-down, and the rebuild ascent that computes the values bottom-up, meeting at every level — the same six values 120, 24, 6, 2, 1, 1 whichever direction you travel. The recursion is the definition; the arithmetic is just its execution.',
    },
    {
      kind: 'figure',
      caption: 'The factorial unpacking, computed and drawn in both directions. Left, the UNPACK descent — five teal arrows walking the equations 5! = 5·4! down through 4! = 4·3!, 3! = 3·2!, 2! = 2·1!, 1! = 1·0! to the amber base 0! = 1. Middle, the value ladder 120, 24, 6, 2, 1, 1 with the orange up-arrows carrying the multipliers ×5, ×4, ×3, ×2, ×1 — the rebuild read as multiplications. Right, the REBUILD ascent — 5! = 5 × 24 = 120 on top down to the base — computing bottom-up what the unpack read top-down, the dashed level links showing the two columns agree at every height. The verdict panel: 5! = 120 = 5·4·3·2·1 — six values, five unfoldings, one anchor.',
      svg: dm301F2(
        'The factorial unpacking: 5! cascading through 4!, 3!, 2! and 1! down to the base 0! = 1, then rebuilding through multiplications to 120',
        'Three columns of six rows. The left column unpacks 5! = 5 times 4! down to the amber base row 0! = 1, joined by teal down arrows. The middle column holds value chips 120, 24, 6, 2, 1 and 1 joined by orange up arrows labelled times 5, times 4, times 3, times 2 and times 1. The right column rebuilds: 5! = 5 times 24 = 120 at the top down to the base, joined by orange up arrows, with dashed links showing the levels agree. A verdict panel reads 5! = 120 = 5 times 4 times 3 times 2 times 1, six values, five unfoldings, one anchor, and footnotes price the empty product and the two reading directions.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The factorial unpacking — five unfoldings from 5! to the base',
      statement: 'Claim: unrolling the definition 0! = 1 with $(k+1)! = (k+1)\\cdot k!$ five times gives $5! = 120$, with the descending product $5\\cdot 4\\cdot 3\\cdot 2\\cdot 1$ as the unrolled shape.',
      steps: [
        {
          label: 'State the contract',
          formula: '0! = 1 \\quad \\text{(base)}, \\qquad (k+1)! = (k+1)\\cdot k! \\quad \\text{(clause)}',
          explanation: 'Two clauses and nothing else: the anchor prices the empty arrangement, and every later factorial is the previous one times the next integer.',
        },
        {
          label: 'Unfold at 5',
          formula: '5! = 5 \\cdot 4!',
          explanation: 'The clause at k + 1 = 5: the value 5! is pinned to the earlier value 4! — one unfold, one multiplication owed.',
        },
        {
          label: 'Keep unfolding',
          formula: '5! = 5\\cdot 4\\cdot 3! = 5\\cdot 4\\cdot 3\\cdot 2! = 5\\cdot 4\\cdot 3\\cdot 2\\cdot 1!',
          explanation: 'Each unfold replaces the factorial of an argument by the factorial of a strictly smaller one — the descent is forced, and after four unfolds only 1! remains.',
        },
        {
          label: 'Land on the base',
          formula: '1! = 1 \\cdot 0! = 1 \\cdot 1 = 1',
          explanation: 'The last unfold reaches the anchor: 0! = 1 is given outright, so 1! = 1 — and the chain of owed multiplications is now a closed product.',
        },
        {
          label: 'Collapse the product',
          formula: '5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120',
          explanation: 'Multiply left to right: 5·4 = 20, 20·3 = 60, 60·2 = 120 — and the trailing ·1 changes nothing, which is the empty product’s signature.',
        },
      ],
      result: 'Thus 5! = 120 = 5·4·3·2·1: the definition unrolls into the descending product, and the base 0! = 1 is the price of the empty start — one, not zero.',
    },
    {
      kind: 'para',
      text: 'Why is 0! = 1 and not 0? The question deserves an honest answer, because the number looks invented. Three independent votes agree. FIRST, the recursion’s own needs: the clause must hold at its smallest use, and 1! = 1·0! = 1 is true only if 0! = 1 — the anchor is priced so that the very first unfold closes. SECOND, the empty product: a product of no factors at all is the multiplicative identity 1, for exactly the reason a sum of no terms is the additive identity 0 — multiply nothing into 120 and you still have 120, so a product that starts from nowhere must start at 1. THIRD, the count itself: the number of ways to arrange an empty register of things is one — the single, empty arrangement. There is exactly one way to do nothing, and the factorial of zero counts it. Three votes, one verdict: 0! = 1 — and the honest note that the recursion would break under any other anchor is the strongest of the three, because a base case is not decoration; it is the value that makes the first step of the clause true.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — three contracts, run side by side',
      steps: [
        'Take the factorial: base 0! = 1, clause (k+1)! = (k+1)·k! — five unfoldings build 1! = 1, 2! = 2, 3! = 6, 4! = 24 and 5! = 120 = 5·4·3·2·1.',
        'Take the recursive sum: base S(1) = 1, clause S(n) = S(n−1) + n — nine additions build S(10) = 55, and ninety-nine build S(100) = 5050.',
        'Take the bit-string census: base b(0) = 1, clause b(n) = 2·b(n−1) — ten doublings build 1024, the ladder chapter 1 drew as a tree.',
        'Check the census of the runs: five unfoldings, ninety-nine additions, ten doublings — the count of clause applications is a function of the target, and the growth question is 2.2’s to ask.',
      ],
      answer: '120 in five unfoldings; 5050 in ninety-nine additions (or one formula); 1024 in ten doublings — three contracts, three runs, one pattern: the clause applied as many times as the distance from base to target.',
    },
    {
      kind: 'para',
      text: 'The second first recursion defines the oldest sum in mathematics. The recursive sum: S(1) = 1 the base, S(n) = S(n−1) + n the clause — the total of the first n whole numbers, built one number at a time. Run it and the register reads 1, 3, 6, 10, 15, 21, 28, 36, 45, 55 — the triangular numbers, each one the previous plus its own index. The recursion is the accumulator machine of lesson 2.1 wearing a definition’s clothes: S(10) = 55 in nine additions, exactly the nine the accumulator spent on the same register. But the sum has something the accumulator did not invite: a CLOSED FORMULA, the one the schoolboy Gauss is credited with — n(n+1)/2 — and at n = 100 the two machines meet on the same number: the recursion grinds ninety-nine additions to S(100) = 5050, and the formula reads 100·101/2 = 5050 at once. That meeting is the single most important event in this chapter’s drama, and it deserves a name: a recursive definition POSES the sequence, a closed form ANSWERS it in one breath, and mathematical induction CERTIFIES that the two agree at every n — which is lesson 3.2’s entire business.',
    },
    {
      kind: 'derivation',
      title: 'The meeting at 100 — S(100) = 5050 by recursion and by Gauss',
      statement: 'Claim: the recursive sum with S(1) = 1 and S(n) = S(n−1) + n, and the Gauss formula n(n+1)/2, give the same value at n = 100 — namely 5050.',
      steps: [
        {
          label: 'Unpack the recursion',
          formula: 'S(100) = S(99) + 100 = S(98) + 99 + 100 = \\cdots = S(1) + (2 + 3 + \\cdots + 100)',
          explanation: 'Ninety-nine unfolds replace each earlier sum by the clause — the descent lands at S(1) = 1, with the additions from 2 through 100 stacked in order behind it.',
        },
        {
          label: 'Read the landed form',
          formula: 'S(100) = 1 + (2 + 3 + \\cdots + 100)',
          explanation: 'The recursion has unrolled into the literal sum of the first 100 whole numbers — the definition and the sum are the same object, viewed from two directions.',
        },
        {
          label: 'Apply the Gauss formula',
          formula: '\\frac{100 \\times 101}{2} = \\frac{10100}{2} = 5050',
          explanation: 'Read n, add one, multiply, halve — the fixed handful of operations lesson 2.1 priced, producing the total without a single running addition.',
        },
        {
          label: 'Cross-check the arithmetic',
          formula: '2 + 3 + \\cdots + 100 = 5050 - 1 = 5049',
          explanation: 'The unrolled form says the additions from 2 through 100 sum to 5049, and the base contributes the remaining 1 — 5049 + 1 = 5050, the recursion’s own audit of the formula.',
        },
      ],
      result: 'Thus S(100) = 5050 both ways: ninety-nine additions by the recursion, one fixed handful by the formula — and the theorem that they agree for EVERY n is the induction 3.2 runs on this very sequence.',
    },
    {
      kind: 'para',
      text: 'The third first recursion is chapter 1 reborn. The opening census of Continuous versus Discrete counted bit strings: one bit gives two patterns, two bits four, three bits eight — and ten bits 1024, the doubling drawn as a tree whose every level holds twice the level before. Here is the same census as a RECURSIVE DEFINITION: b(0) = 1 — the empty string, exactly one pattern — and b(n) = 2·b(n−1): every string of length n − 1 extends to length n in exactly two ways, one per new bit, so each added bit doubles the census. Run it: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — the pinned ladder, arriving at 1024 when n = 10. The closed form is b(n) = 2ⁿ, and this time the meeting is easy to SEE: the recursion is the doubling itself, so unrolling it n times multiplies by 2 exactly n times over. File this recursion away carefully — it returns later in this lesson wearing a disguise, as the engine under the Towers of Hanoi, and the exponential wall that lesson 2.2 built around the 2ⁿ family is the wall Hanoi’s counts will hit.',
    },
    {
      kind: 'table',
      caption: 'The first recursions — three definitions, every number engine-pinned. Read each row as a complete two-part contract: the base that anchors, the clause that builds, the pinned run, and the closed form the run meets. The factorial row is the honest exception that makes the pattern visible: it has NO simple closed form — the recursion is not a convenience for computing factorials, it IS the definition — while the sum and bit-string rows each meet a formula this chapter will certify. The seed count is the clause census of Figure F8: each definition pins exactly as many base values as its clause reads back.',
      head: ['definition', 'the base', 'the clause', 'the pinned run', 'the closed form it meets'],
      rows: [
        ['the factorial', '0! = 1', '(k+1)! = (k+1)·k!', '5! = 120 = 5·4·3·2·1', 'none — the recursion IS the definition'],
        ['the recursive sum', 'S(1) = 1', 'S(n) = S(n−1) + n', 'S(10) = 55; S(100) = 5050', 'n(n+1)/2 — the Gauss formula'],
        ['the bit-string census', 'b(0) = 1', 'b(n) = 2·b(n−1)', '1, 2, 4, ⋯, 1024 at n = 10', '2ⁿ — chapter 1’s doubling law'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chapter drama — poses, answers, certifies',
      text: 'A recursive definition POSES a sequence: easy to write, honest to run, expensive to evaluate at depth. A closed form ANSWERS it: hard to guess, cheap to evaluate, silent about why it works. Mathematical induction CERTIFIES the agreement — the proof that the recursion’s value and the formula’s value coincide at every n, which neither machine can say about the other on its own. This lesson stages the first two acts (poses and answers: 5050 by both machines, 1024 by both, 120 by recursion alone); lesson 3.2 runs the third act (the certification, by strong induction with well-ordering as the anchor); and the whole arc is the reason this book teaches recursion BEFORE it teaches induction — you cannot certify what you have not yet learned to state.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the Fibonacci register                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Fibonacci Register' },
    {
      kind: 'para',
      text: 'The third recursive definition in the mathematical canon needs TWO base values, and the reason teaches the contract’s finest clause. Define the register by $F_1 = F_2 = 1$ and, for $n \\geq 3$, $F_n = F_{n-1} + F_{n-2}$: each value the sum of the two before it. Why two seeds? Because the clause READS TWO VALUES BACK. At its smallest legitimate use, $n = 3$, it needs $F_2$ AND $F_1$ — both — so both must be given outright, or the very first step of the run has nothing to stand on. Compare the factorial: its clause reads one value back, so one seed suffices. The census generalizes: a clause that reaches k arguments back needs k base values, and the count of seeds is a fact about the CLAUSE, not a choice of taste. This is the same observation that makes strong induction the honest proof method for such definitions (lesson 3.2 names the method; Advanced Algebra’s domino-principle lesson met it as the second domino form) — and it is the first question the exam register asks about any Fibonacci-style definition: HOW MANY SEEDS, AND WHAT ARE THEY?',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The register’s road — prosody, rabbits, 1202',
      text: 'The sequence’s European road runs through Leonardo of Pisa’s 1202 Liber Abaci, where Fibonacci posed an idealized rabbit register: a newborn pair matures for one month, then begets a new pair every month thereafter, immortal and endlessly fertile — a mathematical fiction, and the register it generates is real: the pairs, month by month, run 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144. The pattern was known centuries earlier to Sanskrit prosodists, who counted the patterns of long and short syllables in verse and met the same sums — the mathematics of rhythm arrived before the rabbits. What survives every retelling is the structure: a double seed and a clause reading two back — the definition this section runs, and the shape the exam register quotes.',
    },
    {
      kind: 'para',
      text: 'Run the register from its seeds, one clause application at a time: F3 = F2 + F1 = 1 + 1 = 2; F4 = F3 + F2 = 2 + 1 = 3; F5 = F4 + F3 = 3 + 2 = 5; and on — F6 = 8, F7 = 13, F8 = 21, F9 = 34, F10 = 55, F11 = 89, F12 = 144. The twelve values to F12 read 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 — the register this book’s house name honours — with F10 = 55 and F12 = 144 the two values the exam register loves to quote. Ten additions built the ten clause applications F3 through F12: the run is one pass, cheap, no repetition — keep the last two values, add, shift, repeat. Figure F3 draws the register twice: as a rail of chips with the seed pair highlighted, and as a bar chart at TRUE scale, where the last four bars dwarf the first eight and the register’s bend toward the doubling habit becomes visible — the ratio story this section now tells.',
    },
    {
      kind: 'figure',
      caption: 'The Fibonacci register, computed and drawn twice. Above: the twelve chips 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 on a teal rail, the seed pair F1 = F2 = 1 highlighted amber under its bracket — the double base, because the clause reads two back — with the exam values F10 = 55 and F12 = 144 flagged in orange and the clause spelled out beneath: F12 = F11 + F10 = 89 + 55 = 144. Below: the same twelve values as a bar chart drawn TRUE TO SCALE (144 is the full height), the smooth amber curve through the bar tops showing the register’s bend toward the doubling habit. The footnotes carry the cost census: ten additions for the ten clause applications, one pass, no repetition.',
      svg: dm301F3(
        'The Fibonacci register: twelve chips from the double seed 1, 1 through 2, 3, 5, 8, 13, 21, 34, 55, 89 to 144, above a true-scaled bar chart of the same values with a smooth curve through the bar tops',
        'A two-part figure. The upper part shows twelve chips labelled 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89 and 144 joined left to right by teal arrows, the first two chips amber under a bracket reading the double seed, with index labels F1 through F12 and the values 55 and 144 flagged orange. The lower part shows a bar chart of the same twelve values drawn true to scale, the last bars dominating, with a smooth amber curve through the bar tops bending upward. Footnotes state that the bars are true to scale, that F10 = 55 and F12 = 144 are the exam values, and that ten additions built the ten clause applications.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the register’s most famous property. Take the ratio of consecutive values: F2/F1 = 1; F3/F2 = 2; F4/F3 = 3/2 = 1.5; F5/F4 = 5/3 = 1.6666667; F6/F5 = 8/5 = 1.6; F7/F6 = 13/8 = 1.625; F8/F7 = 21/13 = 1.6153846; F9/F8 = 34/21 = 1.6190476; F10/F9 = 55/34 = 1.6176471 — the pinned pair, seven decimals deep — then F11/F10 = 89/55 = 1.6181818 and F12/F11 = 144/89 = 1.6179775. Two things are happening, and both are honest. The ratios are ALTERNATING: below φ, above φ, below, above — each one landing on the opposite side of the golden ratio from its predecessor, and closer. And they are CONVERGING: the swings shrink — 1.5, then 1.6666667, then 1.6, then 1.625 — closing on φ = 1.6180339887, the golden ratio, (1+√5)/2. This lesson’s honest boundary: the convergence is CHECKED here to seven decimals, and the derivation below shows φ is the only POSSIBLE limit; but the machinery that certifies a limit EXISTS at all — ε, N, the whole limit court — belongs to Real Analysis, and the closed form that expresses F12 exactly (the Binet route through the golden pair) belongs to Advanced Algebra’s recurring-series lessons. This book runs the register and watches; the certification is named, referenced and left at the door.',
    },
    {
      kind: 'figure',
      caption: 'The ratio convergence, plotted: the eleven successive ratios F2/F1 through F12/F11 as teal dots joined by the zigzag that makes the alternation visible, against the dashed amber φ-line at 1.6180339887. The vertical window 0.95 to 2.05 is chosen so the approach is visible, with faint gridlines at 1.0, 1.5 and 2.0. The pinned pair is ringed in orange — 55/34 = 1.6176471, seven decimals deep, landing BELOW φ as the alternation predicts — with its neighbours labelled (89/55 = 1.6181818 above, 144/89 = 1.6179775 below again) and the early swings 2 and 3/2 = 1.5 marked. The footnotes carry the honest boundary: the limit’s existence is Real Analysis’s to certify, and the alternation itself is Cassini’s identity ground — Advanced Algebra’s recurring-series lessons, re-proved by 3.2.',
      svg: dm301F4(
        'The ratio convergence: the successive Fibonacci ratios as dots zigzagging above and below the dashed golden-ratio line at 1.6180339887, with the pinned pair 55/34 = 1.6176471 ringed in orange',
        'A line plot. A dashed amber horizontal line at 1.6180339887 is labelled phi, the golden ratio, one plus the square root of five over two. Eleven teal dots at heights 1, 2, 1.5, 1.6666667, 1.6, 1.625, 1.6153846, 1.6190476, 1.6176471, 1.6181818 and 1.6179775 are joined by a thin teal zigzag that alternates above and below the phi line, closing in. The eighth dot, 55/34 = 1.6176471, is a larger orange dot with a halo label, and its neighbours carry labels for 89/55 and 144/89. A verdict line states the alternation in bold, and footnotes name Real Analysis as the owner of the limit’s existence and Cassini’s identity as the alternation’s ground.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The only possible limit — why φ',
      statement: 'Claim: if the ratios of consecutive Fibonacci values settle to a limit r at all, then r must be $\\varphi = (1+\\sqrt{5})/2 = 1.6180339887$ — the derivation prices the CANDIDATE, and the existence is Real Analysis’s to certify.',
      steps: [
        {
          label: 'Name the ratio',
          formula: 'r = \\frac{F_{n+1}}{F_n} \\quad \\text{(if the ratios settle)}',
          explanation: 'Assume, for the sake of the candidate, that the sequence of ratios approaches a single value r — the assumption is on loan, and it will be labelled honestly.',
        },
        {
          label: 'Divide the clause by its lead',
          formula: 'F_{n+2} = F_{n+1} + F_n \\;\\Rightarrow\\; \\frac{F_{n+2}}{F_{n+1}} = 1 + \\frac{F_n}{F_{n+1}}',
          explanation: 'Every clause application, divided by its leading value: the next ratio equals one plus the reciprocal of the current one.',
        },
        {
          label: 'Pass to the limit',
          formula: 'r = 1 + \\frac{1}{r}',
          explanation: 'If the ratios on both sides approach r, the equation the recursion enforces at every step becomes an equation for the limit itself.',
        },
        {
          label: 'Solve the quadratic',
          formula: 'r^2 - r - 1 = 0 \\;\\Rightarrow\\; r = \\frac{1+\\sqrt{5}}{2} = 1.6180339887\\ldots',
          explanation: 'Multiply through by r: the second root is −0.6180339887 — a ratio of positive values cannot settle at a negative number — so the only possible limit is the golden ratio.',
        },
        {
          label: 'Check against the register',
          formula: '\\frac{55}{34} = 1.6176471, \\qquad \\frac{144}{89} = 1.6179775',
          explanation: 'The pinned pair brackets φ to within two units in the fourth decimal — the register crowds the candidate from both sides, exactly as the alternation predicts.',
        },
      ],
      result: 'Thus the only possible limit is φ = 1.6180339887 — candidate derived, convergence checked to seven decimals at 55/34 = 1.6176471; existence certified by Real Analysis, exact forms by Advanced Algebra, and the alternation itself provable by the induction of 3.2.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — reading the register for the exam',
      steps: [
        'Recall the seeds and the clause: F1 = F2 = 1, and Fn = Fn−1 + Fn−2 for n ≥ 3 — two seeds, because the clause reads two back.',
        'Run to the quoted values: F10 = 55 and F12 = 144 — the tenth and twelfth entries of the register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144.',
        'Read the ratio: F10/F9 = 55/34 = 1.6176471 to seven decimals — BELOW φ = 1.6180339887, as the alternation predicts — with the next ratio 89/55 = 1.6181818 landing above.',
        'Check the census: computing F12 from the seeds costs ten additions, one per clause application — a single pass, no repetition; the naive call-tree version repeats work, and 3.3 prices that census.',
      ],
      answer: 'F10 = 55, F12 = 144, 55/34 = 1.6176471 below φ = 1.6180339887 with 89/55 = 1.6181818 above — and ten additions build the register to F12.',
    },
    {
      kind: 'para',
      text: 'Close the section with the census habit, because the Fibonacci register is where the definitional census gets interesting. How many earlier values does each definition read? The factorial’s clause reads ONE back — one seed. The Fibonacci clause reads TWO back — two seeds. Hanoi’s clause, coming next, reads one argument back but makes TWO subcalls — and that difference, reads versus calls, is the whole cost story: a clause that reads two back can still run in one pass (keep the last two values, add, shift — ten additions to F12), but a definition that CALLS itself twice re-does its work exponentially, the trap lesson 3.3 prices on this very register. The exam register’s version of the question is blunt: how many base values does the definition need, and how many earlier values does the clause use? A Fibonacci-style clause with ONE seed is broken at its first step; a factorial-style definition with TWO seeds is over-anchored but harmless — the seeds are a floor, not a ceiling — and the smallest correct seed count is exactly the clause’s reach. That census, run over every definition in this lesson, is Figure F8’s business at the chapter-definitional arc’s end.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the Towers of Hanoi                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Towers of Hanoi' },
    {
      kind: 'para',
      text: 'The fourth recursion arrives wearing a costume, and the costume is a legend. The Towers of Hanoi: three pegs stand in a row; n disks of graded sizes sit on the first peg, largest at the bottom; the task is to move the whole tower to the third peg under two rules — one disk moves at a time, and never a larger disk upon a smaller. The puzzle’s 1883 marketer, the French mathematician Édouard Lucas, wrapped it in the temple legend: priests in a shrine move a tower of 64 golden disks, one move per second, and when the tower stands rebuilt on the far needle the world ends. The legend is a marketing fiction; the arithmetic underneath it is real, and it is this section’s pinned conclusion: 64 disks need 2⁶⁴ − 1 moves — about 585 billion years at one move per second, more than forty times the age of the universe. The world is safe, and the recursion that says so is one of the most elegant in the book. But first the honest small case: three disks, seven moves, every one drawn.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Lucas, 1883 — the legend and the arithmetic',
      text: 'Édouard Lucas marketed the puzzle in 1883 as a board game, then wrapped it in the temple story: 64 disks of gold on three diamond needles, priests moving one disk per second since the beginning of time. Two honest notes belong with the legend. The arithmetic: 2⁶⁴ − 1 = 18,446,744,073,709,551,615 moves; at one move per second that is about 585 billion years — the universe has been running about 13.8 billion. The origin: the tower is in no ancient scripture; it is Lucas’s own composition, in the tradition of mathematical puzzles that dress exponential horror in myth — a tradition this book honours by pricing the costume. What IS ancient is the recursion’s shape: solve the big problem by solving smaller copies of itself, the move this whole chapter makes.',
    },
    {
      kind: 'para',
      text: 'The recursive insight is the kind that looks obvious the moment it lands. To move n disks from peg A to peg C: FIRST move the top n − 1 disks from A to B — which is the same puzzle, one disk smaller, and which can pretend the great disk does not exist (it sits at the bottom of A, under everything, touching nothing that moves above it). SECOND, move the great disk n from A to C — one move, legal because B now holds the entire small tower and C stands empty. THIRD, move the n − 1 tower from B to C — the same puzzle again, smaller. Count the cost: T(n) = T(n−1) + 1 + T(n−1) = 2T(n−1) + 1, with the base T(1) = 1 (one disk moves in one move — no smaller problem exists). Unpack the small end: T(2) = 2·1 + 1 = 3; T(3) = 2·3 + 1 = 7. Three disks, seven moves — and the seven are not an abstraction: Figure F5 draws every state of the run, and the trace is worth reading move by move, because the exam register asks for exactly such traces.',
    },
    {
      kind: 'figure',
      caption: 'The 3-disk trace, drawn as a state ladder: eight rows — the start plus the seven moves — each showing all three pegs A, B, C with the disks drawn to scale (disk 1 teal and smallest, disk 2 amber, disk 3 orange and largest), the move label on the left of every row. The three phase brackets on the right spell the recursion in runs: moves 1–3, the 2-disk shift A→B, T(2) = 3; move 4, the great disk A→C, one move — only it can make it; moves 5–7, the 2-disk shift B→C, T(2) = 3 again. The verdict: T(3) = 3 + 1 + 3 = 2·T(2) + 1 = 7 — the recursion drawn as a run, the definition and the trace agreeing move for move.',
      svg: dm301F5(
        'The Towers of Hanoi 3-disk trace as a state ladder: the start plus seven moves, disks drawn to scale on three pegs, with the three phase brackets spelling T(3) = 2T(2) + 1 = 7',
        'Eight stacked rows, each holding three pegs labelled A, B and C with disks drawn to scale: teal smallest, amber middle, orange largest. The start row shows all three disks on A; move 1 walks the teal disk A to C; move 2 the amber disk A to B; move 3 the teal disk C to B; move 4 the orange great disk A to C; move 5 the teal disk B to A; move 6 the amber disk B to C; move 7 the teal disk A to C, ending with the full tower rebuilt on C. Amber brackets on the right group moves 1 to 3 as the 2-disk shift A to B, move 4 as the great disk, and moves 5 to 7 as the 2-disk shift B to C, and a verdict reads T(3) = 3 + 1 + 3 = 2 times T(2) plus 1 = 7. Footnotes generalize the shape to four disks and name the 2 to the n minus 1 law.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the trace as the recursion runs it. Moves 1–3 shift the two-disk tower A→B — itself a miniature Hanoi: the small disk to C (move 1), the middle disk to B (move 2), the small disk onto it (move 3), three moves = T(2). Move 4 walks the great disk A→C, the one move no other disk can ever make — the largest disk crosses exactly once, in the middle of the run. Moves 5–7 shift the two-disk tower B→C — small disk to A (move 5), middle disk to C (move 6), small disk on top (move 7), three moves = T(2) again. The trace IS the recursion: 3 + 1 + 3 = 2T(2) + 1 = 7 = T(3), the definition and the run agreeing move for move. And the shape generalizes without effort: to move four disks, do the whole 3-disk trace (7 moves) onto peg B, walk the fourth disk across, and redo the 3-disk trace (7 moves) onto peg C — 15 moves, and the doubling has begun: 1, 3, 7, 15, 31, and on to the law the derivation now earns.',
    },
    {
      kind: 'algorithm',
      title: 'The Hanoi solver — the recursion made executable',
      lines: [
        { code: 'GIVEN n disks on peg A, with pegs A (start), B (spare), C (target)', note: 'the inputs: the tower and the three named pegs' },
        { code: 'PROCEDURE hanoi(n, from, to, spare):', note: 'one procedure, called on smaller towers — the self-reference, disciplined' },
        { code: '    IF n = 1: move disk 1 from → to; RETURN', note: 'the base case: one disk crosses in one move — T(1) = 1' },
        { code: '    hanoi(n−1, from, spare, to)', note: 'phase 1: park the n−1 tower on the spare — a smaller instance of the same problem' },
        { code: '    move disk n from → to', note: 'phase 2: the great disk crosses once — the +1 of the recursion' },
        { code: '    hanoi(n−1, spare, to, from)', note: 'phase 3: rebuild the n−1 tower on the target — the second subcall' },
      ],
      note: 'The cost census: each call at level n spawns two calls at level n−1 plus one move — T(n) = 2T(n−1) + 1, T(1) = 1 — so T(3) = 7 and T(10) = 1023 = 2¹⁰ − 1. The general theory of recursive algorithms, and the correctness proof that this solver really solves the puzzle, is lesson 3.3’s ground; this block is its preview.',
    },
    {
      kind: 'derivation',
      title: 'The closed form — 2ⁿ − 1 by the +1 shift',
      statement: 'Claim: the Hanoi recursion T(1) = 1 with T(n) = 2T(n−1) + 1 has the closed form $T(n) = 2^n - 1$ — witnessed at 3 disks (7), 10 disks (1023) and 20 disks (1,048,575).',
      steps: [
        {
          label: 'Add one to both sides',
          formula: 'T(n) + 1 = 2T(n-1) + 2 = 2\\,\\bigl(T(n-1) + 1\\bigr)',
          explanation: 'The shift that makes the clause clean: the added one on the left absorbs the recursion’s +1 into a factor of two on the right.',
        },
        {
          label: 'Shift the register',
          formula: 'U(n) = T(n) + 1 \\;\\Rightarrow\\; U(n) = 2U(n-1), \\qquad U(1) = 2',
          explanation: 'In the shifted register the recursion is pure doubling — the bit-string recursion b(n) = 2·b(n−1) wearing Hanoi’s costume, seeded at 2.',
        },
        {
          label: 'Unroll the doubling',
          formula: 'U(n) = 2^{n}',
          explanation: 'n − 1 doublings from the seed 2 = 2¹ leave 2ⁿ — the same unrolling that built chapter 1’s ladder to 1024.',
        },
        {
          label: 'Shift back',
          formula: 'T(n) = 2^{n} - 1',
          explanation: 'Subtract the shift: the −1 is the recursion’s accounting — T(0) = 0, a zero-disk tower needs no moves, and 2⁰ − 1 = 0 agrees.',
        },
        {
          label: 'Witness the pinned sizes',
          formula: 'T(3) = 7, \\quad T(10) = 1023 = 2^{10} - 1, \\quad T(20) = 1{,}048{,}575 = 2^{20} - 1',
          explanation: 'Three disks, seven moves — the drawn trace; ten disks, 1023; twenty disks, over a million — and the temple’s sixty-four, 2⁶⁴ − 1, priced in the callout above.',
        },
      ],
      result: 'Thus T(n) = 2ⁿ − 1: the Hanoi recursion is the bit-string recursion in disguise, and the disguise is one shift deep — the proof for every n at once is the induction lesson 3.2 owes this chapter.',
    },
    {
      kind: 'table',
      caption: 'The Hanoi move register — engine-pinned at every row. Read the doubling column slowly: each added disk DOUBLES the count and adds one, which is what 2T(n−1) + 1 says in arithmetic. The jump from 5 disks to 10 is a factor of 33 (31 to 1023); from 10 to 20 it is a factor of 1024 — the exponential wall of lesson 2.2, met again in a physical game. The honest times at one move per second run the register into legend: 7 seconds, about 17 minutes, about 12 days — and 585 billion years for the temple.',
      head: ['disks n', 'T(n) by the recursion', 'the law 2ⁿ − 1', 'at one move per second'],
      rows: [
        ['1', 'T(1) = 1', '2¹ − 1 = 1', '1 second'],
        ['2', 'T(2) = 2·1 + 1 = 3', '2² − 1 = 3', '3 seconds'],
        ['3', 'T(3) = 2·3 + 1 = 7', '2³ − 1 = 7', '7 seconds'],
        ['4', 'T(4) = 2·7 + 1 = 15', '2⁴ − 1 = 15', '15 seconds'],
        ['5', 'T(5) = 2·15 + 1 = 31', '2⁵ − 1 = 31', 'about half a minute'],
        ['10', 'T(10) = 1023', '2¹⁰ − 1 = 1023', 'about 17 minutes'],
        ['20', 'T(20) = 1,048,575', '2²⁰ − 1 = 1,048,575', 'about 12 days'],
        ['64', 'the temple’s tower', '2⁶⁴ − 1 ≈ 1.8 × 10¹⁹', 'about 585 billion years'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The Hanoi law, drawn: three bars for 3, 10 and 20 disks, carrying the pinned counts 7 moves, 1023 = 2¹⁰ − 1 and 1,048,575 = 2²⁰ − 1, with the disk-count badges beneath and the honest times at one move per second (7 seconds, about 17 minutes, about 12 days). The bar heights are drawn on the log₂ scale — each bar stands as tall as its disk count — because at true scale the 20-disk bar would tower 149,796 times the 3-disk bar: the exponential wall cannot be drawn honestly at true scale, only named. Beneath, the doubling register 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023 as chips — every added disk doubles the count and adds one.',
      svg: dm301F6(
        'The Hanoi law 2ⁿ − 1 as three bars: 7 moves for 3 disks, 1023 for 10, 1,048,575 for 20, drawn on the log scale with the doubling register 1 through 1023 beneath',
        'Three tall teal and orange bars above a baseline, carrying the labels 7 moves, 1023 = 2 to the 10 minus 1 moves and 1,048,575 = 2 to the 20 minus 1 moves, with badges reading 3, 10 and 20 disks beneath and time labels 7 seconds, about 17 minutes and about 12 days. A note states the bar heights are drawn on the log base 2 scale, each bar as tall as its disk count, and that at true scale the 20-disk bar would tower 149,796 times the 3-disk bar. Below, ten chips read 1, 3, 7, 15, 31, 63, 127, 255, 511 and 1023 labelled n = 1 through n = 10. Footnotes name the exponential wall of lesson 2.2, the exam trap of 2 to the n versus 2 to the n minus 1, and the temple’s 585 billion years.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why −1 — the shift’s arithmetic',
      text: 'The −1 in 2ⁿ − 1 is not decoration; it is the difference between counting MOVES and counting DOUBLINGS. The shifted register U(n) = T(n) + 1 counts doublings: pure 2ⁿ, the bit-string census, seeded at U(1) = 2. The move count is one less because T(0) = 0 — a tower of no disks needs no moves — while the doubling register starts at 2⁰ = 1 for the empty pattern. The recursion’s +1 (the great disk’s own crossing) is exactly what keeps T from being pure doubling: pay it at every level, n levels deep, and the arithmetic telescopes to 2ⁿ − 1. Two sanity checks worth memorizing: T(1) = 1 = 2¹ − 1 (the base obeys the law) and T(2) = 3 = 2² − 1 (the smallest composite case obeys it) — a closed form that fails its own smallest cases is a guess, not a law.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the seven moves, written as a candidate writes them',
      steps: [
        'State the recursion and the base: T(1) = 1; T(n) = 2T(n−1) + 1 — so the 3-disk cost is T(3) = 2T(2) + 1, and T(2) = 2T(1) + 1 = 3.',
        'Compute the count first: T(3) = 2·3 + 1 = 7 — then trace, knowing what to count to.',
        'Trace the moves: disk 1 A→C; disk 2 A→B; disk 1 C→B; disk 3 A→C; disk 1 B→A; disk 2 B→C; disk 1 A→C — seven moves, never a larger upon a smaller.',
        'Check the structure: moves 1–3 = the 2-disk shift A→B; move 4 = the great disk; moves 5–7 = the 2-disk shift B→C — so the trace itself verifies 7 = 3 + 1 + 3 = 2T(2) + 1.',
      ],
      answer: 'T(3) = 7 = 2·3 + 1, and the seven moves are d1 A→C, d2 A→B, d1 C→B, d3 A→C, d1 B→A, d2 B→C, d1 A→C — the recursion drawn as a run.',
    },

    /* -------------------------------------------------------------- */
    /* 5. recursively defined sets                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Recursively Defined Sets' },
    {
      kind: 'para',
      text: 'Everything so far has been a FUNCTION defined on earlier arguments. The second species of recursion defines a SET, and the idiom is different enough to deserve its own name: a STRUCTURAL DEFINITION. Instead of pinning values from earlier values, we pin ELEMENTS from elements already in — closure instead of descent. The running example is the simplest one that teaches everything: the positive odd numbers. The definition has the two familiar clauses. BASE: 1 ∈ S. RECURSIVE: if k ∈ S, then k + 2 ∈ S. Run it the way you would run a recursion: the base installs 1; the clause applied to 1 installs 3; applied to 3, installs 5; then 7, then 9, then 11 — the register reads 1, 3, 5, 7, 9, 11, and on forever. Every element carries a MEMBERSHIP CERTIFICATE: a finite chain of clause applications ending at the base — 11 is in S because 9 is, because 7 is, because 5 is, because 3 is, because 1 is, because the base says so. Figure F7 draws the ladder with every certificate attached.',
    },
    {
      kind: 'figure',
      caption: 'The set recursion ladder, drawn: the base anchor 1 ∈ S in its amber box — the base clause — stepping by +2 through the odds 3, 5, 7, 9, 11 as a rising staircase of teal boxes, every arrow labelled +2 and every element carrying its membership certificate beneath (1 ∈ S ⇒ 3 ∈ S, 3 ∈ S ⇒ 5 ∈ S, and so on to 9 ∈ S ⇒ 11 ∈ S). The panel beneath spells THE SMALLEST-SET LAW: S is the smallest set containing 1 and closed under k → k+2 — the intersection of every closed set; all of ℕ is closed too, but it is not the smallest, for the evens were never forced in. The footnotes price the exclusion — why 4 can never join (the descent 4 → 2 → 0 never meets the base 1, and the oddness invariant bars every even at once) — and name the finite certificate as the membership proof.',
      svg: dm301F7(
        'The set recursion ladder: the base 1 ∈ S stepping by +2 through the odds 3, 5, 7, 9 and 11, each carrying its membership certificate, with the smallest-set law panel beneath',
        'A rising staircase of six boxes reading 1, 3, 5, 7, 9 and 11 from lower left to upper right, joined by orange arrows each labelled plus 2, the first box amber and labelled 1 in S, the base. Beneath each box a certificate reads, for example, 3 in S because 1 in S, up to 11 in S because 9 in S. A panel below titled the smallest-set law states that S is the smallest set containing 1 and closed under adding 2, the intersection of every closed set, that the natural numbers are closed too but not smallest since the evens were never forced in. Footnotes explain why 4 can never join and describe the finite membership certificate.',
      ),
    },
    {
      kind: 'para',
      text: 'But there is a gap in the definition as stated, and closing it is the section’s real lesson. Which set, exactly, is S? The odds satisfy the clauses — 1 is odd, and odd + 2 is odd. So does the full set of positive integers: 1 ∈ ℕ, and k + 2 ∈ ℕ whenever k ∈ ℕ. So does ℕ with 2 thrown out: 1 is in it, and k + 2 never lands on 2, so the closure holds. The clauses are satisfied by MANY sets — the evens are barred (1 is not even), but every set between the odds and ℕ is fair game. A definition that names many things names nothing, and the repair is a reading rule with the force of law: the structural definition means the SMALLEST set satisfying its clauses — the intersection of every set that satisfies them. Under that reading, S is the odds: the odds are closed, and any closed set must contain everything the clauses force (all of 1, 3, 5, 7, 9, 11, and on), so the intersection contains exactly the odds and nothing the clauses never forced in — no evens, no exceptions, no visitors. The smallest-set law is what turns a list of rules into the name of one set.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The smallest-set law',
      text: 'A structural definition — base clauses putting explicit elements into S, closure clauses forcing new elements from old — names the SMALLEST set S satisfying every clause: the intersection of all sets that do. Thus an element belongs to S exactly when it is forced in by finitely many clause applications starting from the base — membership is always certifiable by a finite certificate — and nothing else belongs: what the clauses do not force, the definition does not mean. The intersection is itself closed (a one-line check: every closure clause that holds in each of the sets holds in their intersection), so the smallest set exists and is unique — the set the definition names, and the ground structural induction stands on.',
    },
    {
      kind: 'para',
      text: 'The classic structural definition — the one the computer scientists own — builds the balanced parenthesis strings. BASE: the empty string ε belongs to B. CLOSURE: if x ∈ B then (x) ∈ B — wrap any balanced string in one pair; and if x, y ∈ B then xy ∈ B — set two balanced strings side by side. Run it: ε; wrap to get (); concatenate to get ()(); wrap that to get (()()); set (()) beside () to get (())(). Every string the clauses generate has equal numbers of lefts and rights — and more: every prefix has at least as many lefts as rights, which is what balance means operationally. The full grammars that power programming languages are structural definitions of exactly this shape — the CS shelf’s books on formal languages own that theory, and this book names it at the door. What makes B a RECURSION rather than a table is the same pair of clauses as ever: an anchor (ε) and builders (wrap, concatenate) that construct every element from earlier ones. And the property “equal lefts and rights” is provable about the whole infinite set by structural induction — base: ε has 0 = 0; wrap: adds one of each; concatenate: adds the two counts — the method 3.2 formalizes.',
    },
    {
      kind: 'para',
      text: 'Three more specimens, one line each, to fix the shape. THE POWERS OF TWO: 1 ∈ P; k ∈ P → 2k ∈ P — the register 1, 2, 4, 8, 16, 32, meeting the bit-string census b(n) = 2ⁿ from the other side (the set of values the doubling recursion visits). THE EVEN POSITIVES: 2 ∈ E; k ∈ E → k+2 ∈ E — 2, 4, 6, 8, 10, 12. THE CANONICAL ONE: 0 ∈ ℕ; k ∈ ℕ → k+1 ∈ ℕ — the natural numbers themselves, the structural definition every other register in this book silently stands on, and the set whose induction principle is the domino principle of Advanced Algebra in set costume. Notice what varies across the specimens: the BASE element and the CLOSURE STEP — and nothing else. Swap the base 1 for 2 and keep the step +2: evens instead of odds. Keep the base 1 and swap the step +2 for doubling: powers of two instead of odds. The smallest-set law reads them all the same way, and Table 3 runs the census.',
    },
    {
      kind: 'table',
      caption: 'The set-recursion census — four structural definitions, every generated register engine-checked. The odds row is the lesson’s running example; the powers row meets the bit-string census of chapter 1 from the set side; the naturals row is the canonical definition under every other one; the balanced-strings row is the CS shelf’s specimen, with two closure clauses where the others carry one. Read the closure column as each definition’s ENGINE — the clause applied forever to whatever the base installed.',
      head: ['definition', 'base', 'closure clause', 'the generated register'],
      rows: [
        ['the positive odds', '1 ∈ S', 'k ∈ S → k+2 ∈ S', '1, 3, 5, 7, 9, 11, …'],
        ['the powers of two', '1 ∈ P', 'k ∈ P → 2k ∈ P', '1, 2, 4, 8, 16, 32, …'],
        ['the natural numbers', '0 ∈ ℕ', 'k ∈ ℕ → k+1 ∈ ℕ', '0, 1, 2, 3, 4, 5, …'],
        ['the balanced strings', 'ε ∈ B', 'x ∈ B → (x) ∈ B; x, y ∈ B → xy ∈ B', 'ε, (), ()(), (()), (()()), (())(), …'],
      ],
    },
    {
      kind: 'para',
      text: 'The proof method that owns structural definitions is STRUCTURAL INDUCTION, and this lesson names it forward because it is 3.2’s cousin method — the same strong induction wearing a set’s clothes. The pattern: to prove that every element of a recursively defined set has a property, show the BASE elements have it and every CLOSURE clause preserves it. Then the set must be full of the property: by the smallest-set law, the property-holding elements form a closed set containing the base, so they include the intersection — which is S itself. The balanced strings are the exhibit: ε has equal counts (0 = 0); wrapping adds one left and one right, preserving equality; concatenation adds the two counts, preserving equality again — so every balanced string has equal counts, the whole infinite set certified by three finite observations. Compare the function species: there, induction runs on the ARGUMENT (from n to n+1); here it runs on the ELEMENT’s certificate (finite chains of clause applications). Same engine, two costumes — and lesson 3.2 runs both at full power, with well-ordering as the anchor underneath.',
    },
    {
      kind: 'figure',
      caption: 'The recursion census, drawn as a table-figure: four panels, one per definition family. THE FACTORIAL — badge 1 SEED, base 0! = 1, the clause reading one value back (k!), the run 5! = 120 in five unfoldings, a chain with one call per level. THE FIBONACCI — badge 2 SEEDS, base F1 = F2 = 1, the clause reading two back (Fn−1, Fn−2), the run to F12 = 144 in ten additions, a chain with memory that still runs in one pass. THE TOWERS OF HANOI — badge 2 SUBCALLS, base T(1) = 1, the clause making two subcalls (T(n−1), T(n−1)), the run T(3) = 7 and T(10) = 1023, a doubling tree — the cost 2ⁿ − 1 flagged red. THE SET RECURSION — badge 1 BASE ELEMENT, base 1 ∈ S, closure k ∈ S → k+2 ∈ S, the run the odds 1, 3, 5, 7, 9, 11, read by the smallest-set law. The census chips beneath compress each panel to one line: 1 seed · reads 1 back; 2 seeds · reads 2 back; 1 seed · calls itself twice; 1 base · one closure.',
      svg: dm301F8(
        'The recursion census: four panels for the factorial, the Fibonacci register, the Towers of Hanoi and the set recursion, each with its seed badge, base, clause shape and run, with census chips beneath',
        'Four tinted panels in a row. The factorial panel shows a badge reading 1, base 0! = 1, clause reads 1 back, run 5! = 120 in 5 unfoldings, a chain with one call per level. The Fibonacci panel shows a badge reading 2, base F1 = F2 = 1, clause reads 2 back, run to F12 = 144 in 10 additions, a chain with memory. The Hanoi panel, tinted orange, shows a badge reading 2 labelled subcalls, base T(1) = 1, clause makes 2 subcalls, run T(3) = 7 and T(10) = 1023, a doubling tree with the cost 2 to the n minus 1 flagged red. The set recursion panel shows a badge reading 1 labelled base element, base 1 in S, closure k to k plus 2, run the odds 1, 3, 5, 7, 9, 11. Chips beneath compress each panel, and footnotes state that the seed census equals the clause’s reach and that the call census is the cost story.',
      ),
    },
    /* -------------------------------------------------------------- */
    /* 6. the exam shape — the register and the arc                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'para',
      text: 'The register this book trains you for is two-voiced, and recursion is one of its favourite subjects. The UNIVERSITY COURSE — the first discrete mathematics course of a computer science degree, taught worldwide on the Rosen scope — asks for the definitions themselves: state the two clauses, compute values by hand, prove the closed forms (3.2’s work, prepared here). GATE CS — the graduate examination for computer science, the most examined discrete syllabus there is — asks the same material in multiple-choice costume, and its three question species are exactly this lesson’s three skills: TRACE a recursively defined function through its first values; COUNT the calls or steps a recursion makes (the call census — how many multiplications for 5!, how many nodes in Hanoi’s call tree); GENERATE a recursively defined set (which register do the clauses build, and which of these elements belong). The trap options are engineered from the priced errors: the index shift on the Fibonacci register, the 2ⁿ versus 2ⁿ − 1 confusion on Hanoi, the forgotten second seed, the evens smuggled into the odds. The callout lists the five costumes; the illustrations run two of them at full length; the ladder drills all of them, the L4 and L5 rows labelled exam-style in that register — never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, every number engine-pinned',
      text: '(1) THE UNPACKING TRACE: 0! = 1 with (k+1)! = (k+1)·k! gives 5! = 120 = 5·4·3·2·1 — the distractors price the empty product at 0, swap multiplication for addition, or start the product one factor early (720 = 6!). (2) THE REGISTER READ: F1 = F2 = 1 with Fn = Fn−1 + Fn−2 gives F10 = 55 and F12 = 144, and the ratio 55/34 = 1.6176471 crowds φ = 1.6180339887 — the distractors shift the index (seeds 0 and 1 give F12 = 89), drop the second seed, or quote the wrong limit. (3) THE HANOI COUNT: T(1) = 1 with T(n) = 2T(n−1) + 1 gives 3 disks = 7, 10 disks = 1023 = 2¹⁰ − 1, 20 disks = 1,048,575 = 2²⁰ − 1 — the distractors quote 2ⁿ (1024, 1,048,576) or 2ⁿ⁻¹, or borrow T(4) = 15 for three disks. (4) THE CALL CENSUS: the recursive factorial makes 5 nested calls for 5! with stopping case 1! (the definition’s own unpacking visits six values, 5! down to 0!, in five unfoldings); Hanoi’s call tree at 4 disks holds 1 + 2 + 4 + 8 = 15 nodes — the distractors count values instead of calls or forget the base call. (5) THE SET GENERATION: 1 ∈ S with k ∈ S → k+2 ∈ S generates the odds 1, 3, 5, 7, 9, 11 — the distractors read the clauses WITHOUT the smallest-set law and answer all of ℕ, or forget the base and answer the evens.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the GATE trace, run value by value',
      steps: [
        'Take the definition: g(1) = 1, g(2) = 2, and g(n) = g(n−1) + g(n−2) for n ≥ 3 — a double seed and a clause reading two back.',
        'Run the register: g(3) = g(2) + g(1) = 2 + 1 = 3; g(4) = g(3) + g(2) = 3 + 2 = 5; g(5) = g(4) + g(3) = 5 + 3 = 8; g(6) = g(5) + g(4) = 8 + 5 = 13.',
        'Check the seed count: the clause reads two back, so two seeds were required — and the register runs 1, 2, 3, 5, 8, 13, a Fibonacci-type register with the question’s own second seed.',
        'Price the census: computing g(6) from the seeds costs four clause applications (g(3) through g(6)), four additions — the same one-pass census as the house register.',
      ],
      answer: 'g(6) = 13 — the register 1, 2, 3, 5, 8, 13 built in four additions from the double seed; the clause is Fibonacci’s, the seeds are the question’s own.',
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the call-count dossier',
      steps: [
        'Count the factorial calls: fact(5) calls fact(4) calls ⋯ calls fact(1) — five nested calls when the stopping case is 1! (fact(1) returns 1 without calling); the definition’s own unpacking 5! → 4! → 3! → 2! → 1! → 0! visits six values in five unfoldings.',
        'Count the multiplications: each return multiplies once — 2·1, 3·2, 4·6, 5·24 — four multiplications for 5!, one per unfolding that computes.',
        'Count Hanoi’s call tree: the solver at n = 4 spawns two solvers at n = 3, each spawns two at n = 2, each spawns two at n = 1 — 1 + 2 + 4 + 8 = 15 nodes, and T(4) = 15 = 2⁴ − 1: the tree’s node count IS the move count.',
        'Check the pattern: a chain recursion calls once per level (the factorial — depth, not branching); a doubling recursion calls twice per level (Hanoi — the tree), and the census difference is the growth story of 2.2 in miniature.',
      ],
      answer: '5 nested calls and 4 multiplications for 5! (six values 5! to 0! by the definition’s base); Hanoi at 4 disks: 1 + 2 + 4 + 8 = 15 nodes = 15 moves = 2⁴ − 1 — chains cost depth, doubling trees cost everything.',
    },
    {
      kind: 'para',
      text: 'The chapter’s arc, named once so it is never a surprise. Lesson 3.2, Strong Induction, Well-Ordering and the Proof Census, owns the CERTIFICATION: every closed form this lesson met by unpacking — S(n) = n(n+1)/2 at 5050, T(n) = 2ⁿ − 1 at 7, 1023 and 1,048,575, the Fibonacci sum pattern F1 + ⋯ + F10 = F12 − 1 — gets its proof for every n at once, by strong induction where clauses read two back, with the well-ordering principle as the anchor under the whole method and the proof census as its discipline. Lesson 3.3, Recursive Algorithms and Their Correctness, owns the EXECUTION: the recursive factorial’s five nested calls against the iterative’s four multiplications, binary search’s proved probe census, merge sort’s comparison law, and the three-part correctness pattern — precondition, invariant, variant — that certifies a recursive algorithm does what it claims. Beyond the chapter, the bookshelf stands ready by name: Advanced Algebra banked the domino principle and the recurring-series machinery (the Binet route to exact Fibonacci values); Real Analysis owns the limit court that certifies φ; Mathematical Logic owns computability and the halting questions the Collatz honesty gestures at; the CS shelf’s books own the data structures that implement recursion and the formal languages that structural definitions grow into. This lesson’s own work is complete: the contract, the first recursions, the register, the towers, the sets — written, run, traced and counted.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 2, 1, 3] — PINNED, exact 00213)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Which statement is the statute — what a recursive definition is, and what its two clauses must do?',
          options: [
            'a base case — explicit, non-circular values, given outright — plus a recursive clause defining every other value from strictly earlier arguments, so each computation descends to the base in finitely many steps',
            'any definition that mentions the object it defines somewhere — the self-reference is the whole point, and where it points does not matter',
            'a recursive clause alone suffices: the base case is a convenience, since every value can in principle be read off the clause by persistence',
            'a base case plus a clause that may read equal or later arguments, provided the chain of readings eventually returns to the base',
            'a lookup table of values — recursion is another name for any finite register of precomputed answers',
          ],
          answer: 0,
          explain: 'The statute is the two-part contract, option (a): the base anchors explicit values with no self-reference anywhere, and the clause builds every other value from strictly earlier arguments, so the descent is forced to land — Figure F1 draws it on the factorial, and the definition callout states it with the Thus-line. Option (b) lets the self-reference point anywhere: a clause reading itself or later values never lands — g(n) = g(n+1) − n climbs forever — and the dictionary that says “see recursion” defines nothing. Option (c) drops the anchor: without S(1) = 1 the sum S(n) = S(n−1) + n is a ladder with no floor — S(5) demands S(4) demands S(3) without end, so no value is ever produced. Option (d) licenses the upward readings (b) barred: “eventually returns” is not a property a clause can promise from inside — the Collatz odd step x → 3x + 1 reads a later value, and whether every Collatz run returns to 1 is exactly the open question, not a clause. Option (e) mistakes the register the definition PRODUCES for the definition itself: the table is finite where the definition is a law for every n — the factorial’s twelve-row table does not define 13!.',
        },
        {
          q: 'The factorial: which pair of clauses pins the definition, and what do they give for 5!?',
          options: [
            'the base 0! = 1 with the clause (k+1)! = (k+1)·k! — so 5! = 120 = 5·4·3·2·1',
            'the base 0! = 0, the empty product priced at zero, with the same clause — so every factorial collapses to 0',
            'the base 1! = 1 with the clause (k+1)! = (k+1) + k! — addition in place of multiplication, so 5! = 15',
            'the base 0! = 1 with the same clause — but the product starts one factor early, so 5! = 6·5·4·3·2 = 720',
            'no base needed — 5! is five multiplied by itself five times, 5·5·5·5·5 = 3125',
          ],
          answer: 0,
          explain: 'Option (a) is the pinned pair: 0! = 1 anchors, (k+1)! = (k+1)·k! builds, and five unfoldings give 5! = 5·4·3·2·1·0! = 5·4·3·2·1 = 120 — the cascade of Figure F2. Option (b) prices the empty product at zero: but a product of no factors is the multiplicative identity 1, exactly as a sum of no terms is 0 — and the anchor must make 1! = 1·0! = 1 true, which only 0! = 1 does. Option (c) swaps the operation: the clause (k+1)! = (k+1) + k! gives 2! = 2 + 1 = 3 and 5! = 15 — that is a sum-clause, the recursive sum wearing a factorial’s costume, and 15 is 1 + 2 + 3 + 4 + 5. Option (d) has the right clauses and the wrong product: 6·5·4·3·2 = 720 = 6! — starting the product one factor early is the classic off-by-one, and the descent stops at 1, never at 6. Option (e) confuses the factorial with the power: the clause multiplies by the NEXT SMALLER integer each unfold — 5, then 4, then 3, then 2, then 1 — never by five repeatedly; 3125 is 5⁵.',
        },
        {
          q: 'The Fibonacci register: which row gives the seeds, F10, F12 and the ratio honestly?',
          options: [
            'the seeds are F1 = 0 and F2 = 1 — so F10 = 34 and F12 = 89, and the ratios tend to φ',
            'the seeds are F1 = F2 = 1, giving F10 = 55 and F12 = 144 — and the ratio 55/34 = 1.6176471 tends to 1.5',
            'the seeds are F1 = F2 = 1, giving F10 = 55 and F12 = 144 — and the ratio 55/34 = 1.6176471 tends to φ = 1.6180339887',
            'the seeds are F1 = F2 = 1, giving F10 = 55 and F12 = 143',
            'the register runs 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 — one seed, and F12 = 144',
          ],
          answer: 2,
          explain: 'Run the register from the double seed: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 — F10 = 55, F12 = 144 — and the ratio of the pinned pair F10/F9 = 55/34 = 1.6176471 to seven decimals, crowding φ = 1.6180339887: option (c). Option (a) reindexes: with seeds 0 and 1 the register runs 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89 — the values are right but the labels shift, so F10 = 34 and F12 = 89 under that seeding; the index-shift is the classic trap the exam register engineers. Option (b) has every number right but the limit wrong: 1.5 is the early ratio 3/2; the ratios alternate ABOVE and BELOW φ, closing on 1.6180339887, never on 1.5. Option (d) is off by one on the value: the twelfth value is 144, arrived at as F11 + F10 = 89 + 55 — the clause certifies it, and Figure F3 draws it. Option (e) drops the double seed: without the first 1 the clause cannot even start (F3 needs F2 AND F1), and eleven values are one short of the twelve-chip register — the seed census is part of the definition, priced in Figure F8.',
        },
        {
          q: 'The Towers of Hanoi obey T(1) = 1 and T(n) = 2T(n−1) + 1. Which row of move counts is right for 3, 10 and 20 disks?',
          options: [
            '6, 1022 and 1,048,574 — one less at every size',
            '7, 1023 = 2¹⁰ − 1 and 1,048,575 = 2²⁰ − 1',
            '7, 1024 and 1,048,576 — the powers of two themselves',
            '15, 1023 and 1,048,575 — the 3-disk tower costs 15 moves',
            '7, 1023 and 1,048,574 — the −1 forgotten only at the top',
          ],
          answer: 1,
          explain: 'Unpack the recursion: T(2) = 2·1 + 1 = 3, T(3) = 2·3 + 1 = 7 — and the +1 shift U(n) = T(n) + 1 turns the clause into U(n) = 2U(n−1) with U(1) = 2, so U(n) = 2ⁿ and T(n) = 2ⁿ − 1: 7, 1023 = 2¹⁰ − 1, 1,048,575 = 2²⁰ − 1 — option (b), the engine-pinned row. Option (a) subtracts one everywhere including the trace: T(3) = 7, not 6 — the seven moves are drawn state by state in Figure F5, and each is forced. Option (c) quotes the SHIFTED register U(n) = T(n) + 1 — the pure powers of two — forgetting that the move count is one less: T(0) = 0 for the empty tower, and the −1 is the shift’s arithmetic, priced in the insight callout. Option (d) borrows T(4) = 15 for three disks — one level too deep: 15 is the four-disk count, the 1 + 2 + 4 + 8 call tree of Figure S1. Option (e) is right twice and wrong once — the engineered half-remembered option: the law 2ⁿ − 1 holds at every size alike, and at 20 disks, 2²⁰ − 1 = 1,048,575, not 1,048,574.',
        },
        {
          q: 'The set recursion: 1 ∈ S, and k ∈ S forces k+2 ∈ S. Which set does the smallest-set law pin as S, with its first six members?',
          options: [
            'all the positive integers — 1, 2, 3, 4, 5, 6 — since the clause never mentions the evens',
            'the positive even integers — 2, 4, 6, 8, 10, 12 — the step +2 generating the evens',
            'the primes — 2, 3, 5, 7, 11, 13 — the clause k → k+2 skipping the composites',
            'the positive odd integers — 1, 3, 5, 7, 9, 11 — the smallest set containing 1 and closed under the clause',
            'the perfect squares — 1, 4, 9, 16, 25, 36 — the step k → k+2 landing on the next square',
          ],
          answer: 3,
          explain: 'Run the clauses: the base installs 1; the clause forces 3, then 5, then 7, then 9, then 11 — and the smallest-set law reads the definition as the intersection of every closed set, which is exactly the positive odds: option (d). Option (a) is a closed set containing 1 — true — but it is NOT the smallest: the evens were never forced in, and a definition that names many sets names nothing until the smallest-set law picks the intersection. Option (b) fails the base outright: 1 is not even, so the base clause never fires — the evens are what you get from the base 2 with the same step, a different definition. Option (c) fails the clause: 7 ∈ S would force 9 ∈ S, but 9 is not prime — a closure law cannot skip what it generates; the set must contain everything the clause forces, prime or not. Option (e) misprices the step: from 1 the clause gives 3, not 4 — the gaps between squares grow (3, 5, 7, …), they are not the constant +2; and from 9 the clause would force 11, which is no square.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Recursion Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Unpack 5! by the definition itself — base 0! = 1, clause (k+1)! = (k+1)·k! — showing every unfold, and confirm the descending product 5! = 5·4·3·2·1.',
            solution: [
              'Recall the two clauses: the base 0! = 1, given outright, and the clause (k+1)! = (k+1)·k!, which defines each later value from the one before it.',
              'Run the unfolds: 5! = 5·4!; then 4! = 4·3!; then 3! = 3·2!; then 2! = 2·1!; then 1! = 1·0! — five unfoldings, each replacing a factorial by the factorial of a strictly smaller argument.',
              'Take the base: 0! = 1 is given outright — the empty product is the multiplicative identity, and the anchor makes 1! = 1·0! = 1 true.',
              'Conclude the collapse: 5! = 5·4·3·2·1·0! = 5·4·3·2·1 = 120 — six values, five unfoldings, one anchor.',
            ],
            answer: '5! = 5·4·3·2·1·0! = 5·4·3·2·1 = 120 — the recursion unrolls into the descending product and lands on the base 0! = 1.',
          },
          {
            q: 'Run the recursive sum S(n) = S(n−1) + n with S(1) = 1 as far as S(10), listing every running value, and check the register against the Gauss formula 10·11/2.',
            solution: [
              'Recall the contract: base S(1) = 1; clause S(n) = S(n−1) + n — the total of the first n whole numbers, one addition per step.',
              'Run the register: S(1) = 1; S(2) = 3; S(3) = 6; S(4) = 10; S(5) = 15; S(6) = 21; S(7) = 28; S(8) = 36; S(9) = 45; S(10) = 55 — nine additions, the triangular numbers.',
              'Check against the formula: 10·11/2 = 110/2 = 55 — the recursion and the Gauss formula agree at n = 10.',
              'Hence the meeting generalizes: at n = 100 the recursion takes 99 additions to S(100) = 5050, and the formula reads 100·101/2 = 5050 at once — 3.2 proves the agreement for every n.',
            ],
            answer: 'The register runs 1, 3, 6, 10, 15, 21, 28, 36, 45, 55 — S(10) = 55 = 10·11/2, the recursion meeting the Gauss formula; S(100) = 5050 the same way.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'The bit-string recursion: b(0) = 1 and b(n) = 2·b(n−1). Explain WHY the clause counts twice, run it to n = 10, and name the closed law it meets.',
            solution: [
              'Recall the objects: b(n) counts the bit strings of length n — patterns of 0s and 1s.',
              'Take the clause apart: a string of length n is a string of length n−1 with one new bit appended, and the new bit is 0 or 1 — exactly two choices — so every parent string spawns exactly two children, and b(n) = 2·b(n−1).',
              'Run the ladder: b(0) = 1 (the empty string); b(1) = 2; b(2) = 4; b(3) = 8; b(4) = 16; b(5) = 32; b(6) = 64; b(7) = 128; b(8) = 256; b(9) = 512; b(10) = 1024.',
              'Name the closed law: b(n) = 2ⁿ — ten doublings from 1 give 1024, chapter 1’s doubling census reborn as a recursion, the same law that prices Hanoi’s shifted counts.',
            ],
            answer: 'Each added bit doubles the census — two choices per parent string — so b(n) = 2·b(n−1) from b(0) = 1 runs 1, 2, 4, 8, ⋯ to b(10) = 1024 = 2¹⁰, the closed law b(n) = 2ⁿ.',
          },
          {
            q: 'The set recursion: 1 ∈ S, and k ∈ S forces k+2 ∈ S. Generate the first six elements with each element’s membership certificate, and explain why 4 can never join.',
            solution: [
              'Run the base: 1 ∈ S because the base clause says so — the anchor, no clause application needed.',
              'Run the clause: 3 ∈ S because 1 ∈ S and k → k+2; 5 ∈ S because 3 ∈ S; 7 ∈ S because 5 ∈ S; 9 ∈ S because 7 ∈ S; 11 ∈ S because 9 ∈ S — five certificates, each a one-step chain ending at the base.',
              'Refute 4’s membership: to enter, 4 must be the base (no — the base is 1) or be forced from 4 − 2 = 2 ∈ S; but 2 could only enter from 0 ∈ S, and 0 could only enter from −2 ∈ S — the descent 4 → 2 → 0 → −2 never meets the base, so the certificate never closes.',
              'Conclude by the invariant: 1 is odd and k odd forces k+2 odd, so every element of S is odd — 4, being even, is barred at once; by the smallest-set law S is exactly the positive odds.',
            ],
            answer: 'The register 1, 3, 5, 7, 9, 11, each certified by a finite chain of clause applications ending at the base 1; 4 can never join — its descent 4 → 2 → 0 never meets the base, and the oddness invariant bars every even — so S is exactly the positive odds.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Verify F12 = 144 two ways: (a) run the register forward from the double seed F1 = F2 = 1; (b) sum the first ten values and use the pattern F1 + F2 + ⋯ + F10 = F12 − 1, checking the sum by direct addition.',
            solution: [
              'Recall the definition: F1 = F2 = 1, and Fn = Fn−1 + Fn−2 for n ≥ 3 — two seeds because the clause reads two back.',
              'Run way (a): the register iterates 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 — and the last clause application reads F12 = F11 + F10 = 89 + 55 = 144.',
              'Run way (b): add the first ten values directly — 1 + 1 + 2 + 3 + 5 + 8 + 13 + 21 + 34 + 55 = 143 — and the pattern F1 + ⋯ + F10 = F12 − 1 then gives 143 + 1 = 144.',
              'Check the agreement: two independent routes, one value — the register iterated and the column summed — the audit habit the house runs on every pinned answer (the pattern’s proof is 3.2’s induction).',
            ],
            answer: 'F12 = 144 both ways: iterated, F12 = F11 + F10 = 89 + 55; summed, F1 + ⋯ + F10 = 143 so F12 = 143 + 1 — two routes, one value, the identity 3.2 certifies.',
            figures: [
              {
                caption: 'Solved on the figure: F12 = 144 verified two ways — the twelve-chip register ladder above with the clause F12 = F11 + F10 = 89 + 55, and the column sum of the first ten values below (running totals 1, 2, 4, 7, 12, 20, 33, 54, 88, 143) with + 1 = 144.',
                svg: dm301S3(),
              },
            ],
          },
          {
            q: 'Unpack T(4) fully to the base T(1) = 1 under the Hanoi recursion T(n) = 2T(n−1) + 1, verify T(4) = 15 = 2⁴ − 1, and exhibit the call-tree count 1 + 2 + 4 + 8.',
            solution: [
              'Recall the recursion: T(1) = 1, T(n) = 2T(n−1) + 1 — each added disk doubles the count and adds one.',
              'Run the unpack: T(4) = 2T(3) + 1; T(3) = 2T(2) + 1; T(2) = 2T(1) + 1; T(1) = 1 — the base, given outright.',
              'Check the rebuild: T(2) = 2·1 + 1 = 3; T(3) = 2·3 + 1 = 7; T(4) = 2·7 + 1 = 15 — and 15 = 2⁴ − 1, the law holding at the fourth level.',
              'Take the call tree: the solver at 4 disks spawns two at 3, four at 2, eight at 1 — 1 + 2 + 4 + 8 = 15 nodes, so the tree’s node count IS the move count, every level doubling.',
              'Conclude: the recursion traced to its base and the tree census agree — T(4) = 15, one more doubling from the drawn T(3) = 7.',
            ],
            answer: 'T(4) = 2(2(2·1 + 1) + 1) + 1 = 15 = 2⁴ − 1, with the call tree holding 1 + 2 + 4 + 8 = 15 nodes — the unpack, the closed law and the tree census all agreeing.',
            figures: [
              {
                caption: 'Solved on the figure: the recursion traced to its base — the unpack chain T(4) = 2T(3) + 1 down to T(1) = 1 with the values 1, 3, 7, 15 bubbling back up, beside the call tree whose four levels hold 1, 2, 4 and 8 nodes.',
                svg: dm301S1(),
              },
            ],
          },
          {
            q: 'Show that the smallest set S containing 1 and closed under k → k+2 is exactly the positive odd numbers: argue that every element of S is odd, that every positive odd is forced in, and read the conclusion by the smallest-set law.',
            solution: [
              'Take the oddness invariant first: 1 is odd, and if k is odd then k + 2 is odd — so by induction along the certificates, every element the clauses force into S is odd; hence S contains no even number.',
              'Run the reverse containment: every positive odd number is 1 + 2j for some j ≥ 0, and j applications of the closure clause to the base 1 force 1 + 2j into S — so every positive odd number belongs to S.',
              'Check both directions: S ⊆ odds (the invariant) and odds ⊆ S (the iteration) — so S equals the positive odds exactly.',
              'Conclude by the law: the positive odds form one closed set containing 1, and every closed set containing 1 must contain all the odds (the clause forces them), so the intersection of all closed sets is exactly the odds — the smallest-set law pins S = {1, 3, 5, 7, 9, 11, …}.',
            ],
            answer: 'S is exactly the positive odds: the oddness invariant bars every even, and j closure steps force 1 + 2j in for every j — so the intersection of all closed sets is {1, 3, 5, 7, 9, 11, …}, the smallest-set law’s verdict.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). A function is defined by f(1) = 1 and f(n) = 2f(n−1) + 1 for n ≥ 2. What is f(4)? (a) 8 (b) 15 (c) 16 (d) 31 (e) 11.',
            solution: [
              'Run the register from the seed: f(2) = 2·1 + 1 = 3; f(3) = 2·3 + 1 = 7; f(4) = 2·7 + 1 = 15 — option (b).',
              'Check the recognition: this is the Hanoi recursion T(1) = 1, T(n) = 2T(n−1) + 1 in plain clothes, so f(4) = T(4) = 2⁴ − 1 = 15.',
              'Refute (a): 8 = 2³ counts one level short — the miscount that stops at f(3)’s ingredients instead of f(4).',
              'Refute (c): 16 = 2⁴ is the SHIFTED register f(n) + 1 — the pure power, forgetting the −1 the recursion’s +1 accounting owes.',
              'Refute (d): 31 = 2⁵ − 1 is f(5), one unfold too deep; and (e): 11 mis-adds the middle steps (2·3 + 1 is 7, not 5).',
            ],
            answer: '(b) 15 — f(4) = 2·7 + 1 = 15 = 2⁴ − 1, the Hanoi register in disguise; refuted: 8 (one level short), 16 (the shifted 2⁴, forgetting the −1), 31 (f(5), one unfold too deep), 11 (an addition error).',
          },
          {
            q: 'Exam-style (GATE CS register). A recursive program computes fact(n) by: IF n = 1, RETURN 1; ELSE RETURN n·fact(n−1). How many calls and how many multiplications does computing fact(5) cost? (a) 4 calls, 4 multiplications (b) 5 calls, 5 multiplications (c) 5 calls, 4 multiplications (d) 6 calls, 5 multiplications (e) 6 calls, 6 multiplications.',
            solution: [
              'Trace the call chain: fact(5) calls fact(4) calls fact(3) calls fact(2) calls fact(1) — and fact(1) returns 1 without calling — so the run makes 5 nested calls.',
              'Count the multiplications: each return except the base multiplies once — 2·1, 3·2, 4·6, 5·24 — four multiplications, one per unfolding that computes.',
              'Conclude: 5 calls, 4 multiplications — option (c).',
              'Refute (a): 4 calls would stop the chain at fact(2) — the base call fact(1) is itself a call, even though it multiplies nothing. Refute (b): it charges the base call a multiplication it never performs — the base returns 1 outright. Refute (d) and (e): 6 calls prices the DEFINITION’s descent — the clause chain 5! → 4! → 3! → 2! → 1! → 0! visits six values — but the program’s stopping case is 1!, so its chain holds five calls; the distinction is exactly 3.3’s census pin (the recursive factorial’s 5 nested calls).',
            ],
            answer: '(c) 5 nested calls and 4 multiplications — the base call returns without multiplying; the six-value chain (5! down to 0!) belongs to the definition’s base 0! = 1, not to this program’s stopping case.',
            figures: [
              {
                caption: 'Solved on the figure: the call count for 5! — the chain 5! → 4! → 3! → 2! → 1! → 0! with the multipliers ×5 … ×1, six values and five unfoldings, and the verdict: a program stopping at 1! makes 5 nested calls.',
                svg: dm301S2(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). With T(1) = 1 and T(n) = 2T(n−1) + 1 for the Towers of Hanoi, which row is right for 3, 5, 10 and 20 disks? (a) 7, 31, 1023, 1,048,575 (b) 7, 32, 1024, 1,048,576 (c) 6, 30, 1022, 1,048,574 (d) 8, 31, 1023, 1,048,575 (e) 7, 31, 1024, 1,048,575.',
            solution: [
              'Run the small end: T(2) = 3, T(3) = 2·3 + 1 = 7 — the drawn trace; T(4) = 15; T(5) = 2·15 + 1 = 31.',
              'Run the law: the +1 shift gives T(n) = 2ⁿ − 1, so T(10) = 2¹⁰ − 1 = 1023 and T(20) = 2²⁰ − 1 = 1,048,575.',
              'Conclude: the row 7, 31, 1023, 1,048,575 — option (a).',
              'Refute (b): the pure powers 32, 1024, 1,048,576 are the SHIFTED register T(n) + 1 — the −1 forgotten at every composite size. Refute (c): the “minus one everywhere” error misprices even the drawn trace (T(3) = 7, not 6). Refute (d): 8 for three disks counts states or charges the +1 twice — the trace has seven arrows. Refute (e): right thrice, wrong once — the 1024 for ten disks is the 2ⁿ trap, and the law 2ⁿ − 1 holds at every size alike.',
            ],
            answer: '(a) 7, 31, 1023, 1,048,575 — T(n) = 2ⁿ − 1 at every size: the −1 owed at each of 3, 5, 10 and 20 disks alike; the distractors quote 2ⁿ or miscount the trace.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). Price the recursion census of the chapter’s three definitions: for each, state how many base values are pinned, how many earlier values the clause reads, and the number of arithmetic operations needed to build the quoted run (the factorial to 5!, the Fibonacci register to F12, the Hanoi register to T(10)).',
            solution: [
              'Take the factorial: 1 seed (0! = 1); the clause reads 1 value back; building 5! costs five unfoldings — five multiplications (1! = 1·0!, 2! = 2·1!, 3! = 3·2!, 4! = 4·3!, 5! = 5·4!) to 120.',
              'Take the Fibonacci register: 2 seeds (F1 = F2 = 1); the clause reads 2 values back; building F12 costs ten clause applications — ten additions (F3 through F12) to 144.',
              'Take the Towers of Hanoi: 1 seed (T(1) = 1); the clause reads 1 argument back but makes 2 subcalls; building T(10) costs nine clause applications — nine doublings-plus-one to 1023.',
              'Check the pattern: the seed census equals the read-back depth (1→1, 2→2, 1→1), and the cost census splits by SHAPE — chains cost one operation per level, while Hanoi’s two subcalls double the work per level: the exponential wall of 2.2 in three lines.',
            ],
            answer: 'Factorial: 1 seed, reads 1 back, 5 multiplications to 120; Fibonacci: 2 seeds, reads 2 back, 10 additions to 144; Hanoi: 1 seed, reads 1 back but calls twice, 9 clause applications to 1023 — seeds follow the read-back, costs follow the call shape.',
          },
          {
            q: 'Exam-style (university register). Show S(100) = 5050 by unpacking the recursion S(n) = S(n−1) + n, S(1) = 1 all the way to the base, and by the Gauss formula n(n+1)/2 — then price both routes.',
            solution: [
              'Run the unpack: S(100) = S(99) + 100 = S(98) + 99 + 100 = ⋯ = S(1) + (2 + 3 + ⋯ + 100) — ninety-nine unfolds, the descent landing at the base S(1) = 1.',
              'Take the formula: 100·101/2 = 10100/2 = 5050 — read n, add one, multiply, halve: a fixed handful of operations.',
              'Check the audit: the unrolled form says 2 + 3 + ⋯ + 100 = 5050 − 1 = 5049, and the base contributes the remaining 1 — 5049 + 1 = 5050, the recursion auditing the formula.',
              'Conclude the pricing: ninety-nine additions by the recursion against the formula’s fixed handful — 2.1’s three summing machines reconciled, and the proof that the two agree for every n is the induction 3.2 runs on this sequence.',
            ],
            answer: 'S(100) = 1 + (2 + 3 + ⋯ + 100) = 5050 = 100·101/2 both ways — ninety-nine additions for the recursion, a fixed handful for the formula; the agreement for every n is 3.2’s theorem.',
          },
          {
            q: 'Exam-style (university register). Price the temple: compute the number of moves 2⁶⁴ − 1 for the 64-disk tower, and show that at one move per second the run needs about 585 billion years — comparing honestly with the universe’s roughly 13.8 billion.',
            solution: [
              'Take the law: T(64) = 2⁶⁴ − 1 = 18,446,744,073,709,551,615 moves — the doubling register run to its temple-sized depth.',
              'Run the clock: one move per second, and a year holds about 3.156 × 10⁷ seconds (60·60·24·365.25) — so the run needs 1.8446744 × 10¹⁹ ÷ 3.156 × 10⁷ ≈ 5.85 × 10¹¹ seconds-to-years.',
              'Check the comparison: 5.85 × 10¹¹ years against the universe’s 1.38 × 10¹⁰ — about 42 times the age of the universe, an honest approximation with every rounding labelled.',
              'Conclude: the legend’s priests would need about 585 billion years at one move per second — the world is safe, and the exponential wall of 2.2 is what the costume dresses.',
            ],
            answer: '2⁶⁴ − 1 = 18,446,744,073,709,551,615 moves; at one move per second that is about 585 billion years (1.8446744 × 10¹⁹ s ÷ 3.156 × 10⁷ s/yr ≈ 5.85 × 10¹¹ yr) — about 42 times the age of the universe.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Argue that the Hanoi count is exactly 2ⁿ − 1: (a) unpack the recursion via the +1 shift to exhibit the closed form; (b) argue the LOWER bound — any legal solution needs at least 2T(n−1) + 1 moves — so the recursive strategy is optimal.',
            solution: [
              'Take the upper bound first: the strategy of the algorithm block solves n disks in T(n) = 2T(n−1) + 1 moves with T(1) = 1; add one to both sides to shift: T(n) + 1 = 2(T(n−1) + 1).',
              'Run the shifted register: U(n) = T(n) + 1 obeys U(n) = 2U(n−1) with U(1) = 2 — pure doubling, the bit-string recursion — so U(n) = 2ⁿ and T(n) = 2ⁿ − 1: 7 at three disks, 1023 at ten, 1,048,575 at twenty.',
              'Now the lower bound: consider any legal solution, and watch the moment the great disk n first moves from A. Nothing may sit on top of it on A, and nothing may sit on the target peg C (a larger disk would land on a smaller) — so at that moment all n−1 smaller disks stand parked on the third peg.',
              'Check what that parking costs: reaching that configuration IS moving the n−1 tower from A to the third peg — at least T(n−1) moves; after the great disk crosses, the n−1 tower must be rebuilt on C — at least T(n−1) more; and the great disk’s own crossing is one move.',
              'Conclude the squeeze: T(n) ≥ 2T(n−1) + 1 for every solution, with T(1) ≥ 1 — unpacking the same shift gives T(n) ≥ 2ⁿ − 1 — and the strategy attains it, so the count is EXACTLY 2ⁿ − 1; the argument is the recursion unrolled as a proof, and 3.2 formalizes it as induction.',
            ],
            answer: 'Upper bound: T(n) + 1 = 2(T(n−1) + 1) unrolls to T(n) = 2ⁿ − 1; lower bound: the great disk cannot move until all n−1 smaller disks are parked on the third peg (at least T(n−1) moves) and they must be rebuilt after (at least T(n−1) more), plus the crossing — so T(n) ≥ 2T(n−1) + 1, and the count is exactly 2ⁿ − 1.',
          },
          {
            q: 'Argue that every Collatz path which reaches a power of two must halt: show the tail from 2ᵏ is forced, apply the argument to the pinned path of 6, and state precisely what the argument does not cover.',
            solution: [
              'Take a path that has just reached 2ᵏ for some k ≥ 1 — a power of two.',
              'Run the tail: 2ᵏ is even, so the rule halves it to 2ᵏ⁻¹; that is even too, so the halvings cascade 2ᵏ → 2ᵏ⁻¹ → ⋯ → 2 → 1 with no odd value ever appearing — the rule never switches to the 3x + 1 branch, so the descent is forced and takes exactly k further steps.',
              'Apply to the pinned path: the path of 6 runs 6 → 3 → 10 → 5 → 16, reaching 16 = 2⁴ after 4 steps, and the forced tail 16 → 8 → 4 → 2 → 1 takes 4 more — halting at 1 in 8 steps, exactly the count lesson 2.1 pinned.',
              'Refute the overclaim: the argument does NOT show that every start reaches a power of two — that is the open Collatz question, and this argument is silent on it.',
              'Conclude with the definition’s lens: the Collatz odd step x → 3x + 1 reads a LATER value, so Collatz is a process, not a recursive definition — and whether every process run halts is undecidable in general, the halting problem Mathematical Logic owns; the power-of-two tail is the certified exit this lesson can honestly offer.',
            ],
            answer: 'From 2ᵏ the tail is forced — k exact halvings 2ᵏ → 2ᵏ⁻¹ → ⋯ → 2 → 1, all even until 1 — so any path meeting a power of two halts; 6 reaches 16 = 2⁴ after 4 steps and halts 4 steps later, 8 in all; uncovered: whether every start ever reaches a power of two — the open question, with the general halting problem Mathematical Logic’s undecidability ground.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + the closing walk                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The factorial recursion',
      latex: '0! = 1, \\qquad (k+1)! = (k+1)\\cdot k!, \\qquad 5! = 120 = 5\\cdot 4\\cdot 3\\cdot 2\\cdot 1',
      note: 'The base is the empty product — the multiplicative identity — and the clause multiplies by the next integer at every unfold. Six values from 5! down to 0!, five unfoldings, one anchor: the recursion IS the definition, for no simpler closed form exists.',
    },
    {
      kind: 'formula',
      name: 'The Fibonacci recursion',
      latex: 'F_1 = F_2 = 1, \\qquad F_n = F_{n-1} + F_{n-2}, \\qquad F_{10} = 55,\\; F_{12} = 144',
      note: 'The double seed: the clause reads two values back, so the base must pin two. The register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144; the ratios crowd φ = 1.6180339887, with the pinned pair 55/34 = 1.6176471 seven decimals deep.',
    },
    {
      kind: 'formula',
      name: 'The Towers of Hanoi — recursion and closed form',
      latex: 'T(1) = 1, \\quad T(n) = 2T(n-1) + 1 \\;\\Longrightarrow\\; T(n) = 2^{n} - 1',
      note: 'The +1 shift U(n) = T(n) + 1 turns the clause into the bit-string recursion U(n) = 2U(n−1). Witnessed: 3 disks = 7 moves, 10 disks = 1023 = 2¹⁰ − 1, 20 disks = 1,048,575 = 2²⁰ − 1, and the temple’s 64 disks about 585 billion years.',
    },
    {
      kind: 'formula',
      name: 'The recursive sum',
      latex: 'S(n) = S(n-1) + n, \\;\\; S(1) = 1 \\;\\Longrightarrow\\; S(n) = \\frac{n(n+1)}{2}, \\qquad S(100) = 5050',
      note: 'The recursion meets the Gauss formula: ninety-nine additions against 100·101/2 read at once — 2.1’s three summing machines reconciled, and the agreement for every n the induction 3.2 runs.',
    },
    {
      kind: 'formula',
      name: 'The bit-string recursion',
      latex: 'b(n) = 2\\cdot b(n-1), \\quad b(0) = 1 \\;\\Longrightarrow\\; b(n) = 2^{n}, \\qquad b(10) = 1024',
      note: 'Each added bit doubles the census — chapter 1’s tree read as a recursion, ten bits giving 1024 patterns. The same clause in disguise prices Hanoi’s shifted counts U(n) = T(n) + 1.',
    },
    {
      kind: 'formula',
      name: 'The set recursion for the odds',
      latex: '1 \\in S, \\qquad k \\in S \\Rightarrow k+2 \\in S \\;\\Longrightarrow\\; S = \\{1,\\, 3,\\, 5,\\, 7,\\, 9,\\, 11,\\, \\ldots\\}',
      note: 'The structural definition read by the smallest-set law: S is the intersection of every closed set — the evens were never forced in. The same shape generates the powers of two (k → 2k), the naturals (k → k+1) and the balanced-parenthesis strings.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'recursion', def: 'The definitional engine that lets a definition use the thing it defines, lawfully: each later value is pinned from strictly earlier ones, so every computation descends to the explicitly given base in finitely many steps. The chapter’s ground — 3.2 proves what it promises, 3.3 runs it as code.' },
        { term: 'base case', def: 'The anchor clause of a recursive definition: explicit values given outright — 0! = 1 for the factorial, F1 = F2 = 1 for the Fibonacci register, T(1) = 1 for Hanoi — non-circular, the floor the descent lands on. No base, no definition: the ladder never starts.' },
        { term: 'recursive clause', def: 'The building clause: for every other argument, the value defined from strictly earlier arguments — (k+1)! = (k+1)·k! reads one back; Fn = Fn−1 + Fn−2 reads two back; T(n) = 2T(n−1) + 1 reads one back but makes two subcalls. The clause must point DOWNWARD: a clause reading itself or later values defines nothing.' },
        { term: 'the factorial', def: 'The register of arrangements: n! the number of ways to order n things, defined by 0! = 1 and (k+1)! = (k+1)·k!. Five unfoldings give 5! = 120 = 5·4·3·2·1; the empty product 0! = 1 is the anchor priced three ways — by the recursion’s own needs, by the empty-product law, and by the count of arrangements of nothing.' },
        { term: 'the Fibonacci register', def: 'The two-seed recursion F1 = F2 = 1 with Fn = Fn−1 + Fn−2, running 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 — F10 = 55, F12 = 144. The ratio of consecutive values crowds φ = 1.6180339887: the pinned pair 55/34 = 1.6176471, seven decimals deep, alternating above and below the limit.' },
        { term: 'the Towers of Hanoi', def: 'The 1883 Lucas puzzle: move n disks from one peg to another, one disk at a time, never a larger upon a smaller. The count obeys T(1) = 1 with T(n) = 2T(n−1) + 1, so T(n) = 2ⁿ − 1: 3 disks = 7 moves, 10 disks = 1023, 20 disks = 1,048,575 — and the temple’s 64 disks about 585 billion years, the legend priced honestly.' },
        { term: 'structural definition', def: 'The set species of recursion: a base clause putting explicit elements in (1 ∈ S; ε ∈ B), plus closure clauses (k ∈ S → k+2 ∈ S; wrap and concatenate). The definition generates a register of elements the way the function species generates values — the CS shelf’s grammars are structural definitions grown large.' },
        { term: 'the smallest-set law', def: 'The reading rule that makes a structural definition single-valued: the set named is the SMALLEST set satisfying the clauses — the intersection of every closed set — so it contains exactly what the clauses force. Without it, the odds’ clauses would equally name all of ℕ; with it, the evens are barred.' },
        { term: 'the recursive sum', def: 'The first recursion to meet its closed form: S(n) = S(n−1) + n with S(1) = 1 — S(10) = 55 and S(100) = 5050, agreeing with the Gauss formula n(n+1)/2 at every step. The meeting is the chapter’s drama: the definition builds step by step, the formula reads at once, 3.2 proves the agreement.' },
        { term: 'the bit-string recursion', def: 'b(n) = 2·b(n−1) with b(0) = 1: each added bit doubles the census, so b(n) = 2ⁿ and ten bits give 1024 — chapter 1’s doubling census reborn as a recursion. In disguise it prices Hanoi: the shifted count U(n) = T(n) + 1 obeys exactly this clause.' },
        { term: 'circularity', def: 'The failure mode the statute bars: a clause reading itself or later values — g(n) = g(n) + 1, or h(n) = h(n+1) − n — a descent that climbs instead of landing. The Collatz odd step x → 3x + 1 points upward, which is why Collatz is a process, not a recursive definition, and why its halting on every start is open.' },
        { term: 'the call tree', def: 'The picture of a recursive computation: one node per call, children per subcall. The factorial chain is a path (six values 5! to 0!, five unfoldings; a program stopping at 1! makes five nested calls); the Hanoi tree doubles at every level — 1 + 2 + 4 + 8 = 15 nodes for T(4) = 2⁴ − 1 — the census 3.3 prices as the stack cost.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one wrote the statute: a recursive definition is a two-part contract — a base case, explicit and non-circular, and a recursive clause building each later value from strictly earlier ones — with the two failure modes priced (no base: never starts; circularity: never lands) and the Collatz process standing outside the statute as the honest contrast, its odd step pointing up. Section two ran the first recursions: the factorial from 0! = 1 and (k+1)! = (k+1)·k! to 5! = 120 = 5·4·3·2·1, the empty product’s anchor priced three ways; the recursive sum to S(100) = 5050, meeting the Gauss formula 100·101/2; the bit-string recursion to 1024 at n = 10, chapter 1’s census reborn. Section three ran the Fibonacci register from its double seed through 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 — F10 = 55, F12 = 144 — and watched the ratio 55/34 = 1.6176471 crowd φ = 1.6180339887, the only possible limit derived and the existence honestly left to Real Analysis. Section four traced the Towers of Hanoi: T(n) = 2T(n−1) + 1 from T(1) = 1 through the seven drawn moves of the 3-disk run to 10 disks = 1023 = 2¹⁰ − 1 and 20 disks = 1,048,575 = 2²⁰ − 1 — the exponential wall of 2.2 met again, the +1 shift exposing the bit-string recursion underneath. Section five defined sets by structure: the odds 1, 3, 5, 7, 9, 11 from 1 ∈ S and k ∈ S → k+2 ∈ S, the smallest-set law pinning the name, the balanced strings named, structural induction named forward. Section six read the exam register — traces, call counts, set generations — and named the arc: 3.2 the proofs, 3.3 the algorithms. The definitions are yours now — written, run, traced and counted; the proofs that make them lawful are the next lesson’s toll.',
    },
  ],
}
