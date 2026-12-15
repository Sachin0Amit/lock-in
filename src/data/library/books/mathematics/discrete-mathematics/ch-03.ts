import type { Chapter, Lesson } from '../../../types'

/**
 * Discrete Mathematics — chapter 3 "Recursion and Induction at Work" (CLOSED
 * COMPLETE by the MATHS LANE DM RUN 3, 2026-12-14 — the owner's whole-book
 * directive; the three-seat swarm: two launched, then one).
 *
 * The three seats: 3.1 'Recursive Definitions' (dm301 — 16,237 words, the
 * self-referential contract with base + clause, the factorial 5! = 120
 * unpacked to 0! = 1, the Fibonacci register 1, 1, 2, 3, 5, 8, 13, 21, 34,
 * 55, 89, 144 with the ratio 55/34 = 1.6176471 tending to phi, the Towers
 * of Hanoi 7 / 1023 = 2¹⁰ − 1 / 1,048,575 = 2²⁰ − 1, the recursive sum
 * S(100) = 5050 meeting Gauss, the set recursion generating the odds, the
 * Collatz honesty, key 00213); 3.2 'Strong Induction, Well-Ordering and
 * the Proof Census' (dm302 — 15,019 words, the strong form against the
 * weak, the postage register with the Frobenius number 11 and the base
 * block 12 = 4+4+4 through 15 = 5+5+5, the first-n-odds law 25 = 5² and
 * 100 = 10², the FTA witnesses 30/60/360/97 by strong induction,
 * well-ordering and the minimal counterexample, the triangulation n − 2
 * with 540° and 1440°, the √2 descent, the proof census table, key
 * 00324); 3.3 'Recursive Algorithms and Their Correctness' (dm303 —
 * 16,471 words, the recursive machine with six algorithm blocks, the
 * three-part certificate precondition + invariant + variant, the search
 * family certified with the probe census 16 → 5, 100 → 7, 1,000,000 → 20
 * now PROVED, merge sort's comparison law T(n) = 2T(n/2) + (n−1) with the
 * six witnesses 1/5/17/49/129/321 and the closed form n·log₂ n − n + 1
 * derived, program verification named, the chapter synthesis census, key
 * 00341).
 *
 * Chapter total 47,727 words; 33 code-computed SVGs XML-audited clean; 45
 * exercises in the pinned ladder; the eaten-latex audit swept clean; pins
 * engine scripts/pins_dm3.py 51/51 ALL GREEN (the verify-first law); the
 * chapter harness v-dm301.ts 97/97 ALL GREEN. Lesson ids verified unused.
 * Chapter 4 'Advanced Counting' planned next per the cadence.
 */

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
  parts.push(dm301Txt(380, 432, 'the Collatz odd step x → 3x+1 fails exactly this way — it reads a later value, so Collatz is a process, not a recursive definition; 2.1 drew its path of 6 in 8 steps', 9.97, dm301c.ink, 'middle'))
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
  parts.push(dm301Txt(380, 468, 'the unpack reads the definition top-down; the rebuild computes bottom-up — the same six values 120, 24, 6, 2, 1, 1 either way, the recursion run in two directions', 9.72, dm301c.tealInk, 'middle'))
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
  parts.push(dm301Txt(380, 444, 'the bars are drawn TRUE TO SCALE — 144 is twice 72, so the last bars dominate: the register bends toward the doubling habit, the ratio story of the next figure', 9.84, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 460, 'F10 = 55 and F12 = 144 are the exam register’s two quoted values — the tenth and twelfth chips, drawn orange', 10.5, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 476, 'ten additions built the ten clause applications F3 through F12 — one pass, no repetition; the naive call-tree version repeats work, and 3.3 prices that census', 10.05, dm301c.tealInk, 'middle'))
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
  parts.push(dm301Txt(380, 364, 'the ratios ALTERNATE — below φ, above φ, below — and CLOSE IN: the pinned pair 55/34 = 1.6176471 lands below; 89/55 lands above; 144/89 below again', 10.14, dm301c.ink, 'middle', '700'))
  // footnotes
  parts.push(dm301Txt(380, 388.1, 'the convergence is CHECKED here — seven decimals deep at the pinned pair — and the derivation shows φ is the only possible limit; the machinery that certifies the limit EXISTS is Real Analysis’s, named at the door', 7.0, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 397.3, 'the alternation itself is provable — each ratio sits on the opposite side of φ from its predecessor, a consequence of Cassini’s identity, the ground Advanced Algebra’s recurring-series lessons own and 3.2 re-proves', 7.0, dm301c.tealInk, 'middle'))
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
  parts.push(dm301Txt(380, 526.1, 'read the trace as the recursion: moves 1–3 shift the two-disk tower A→B (itself a miniature Hanoi), move 4 walks the great disk, moves 5–7 rebuild B→C — the definition and the run agree move for move', 7.0, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 535.3, 'and the shape generalizes: four disks = the 7-move trace onto B, cross the fourth, redo it onto C — 15 moves; the doubling', 7.0, dm301c.tealInk, 'middle'),
  dm301Txt(380, 544.5, 'has begun, and the law 2ⁿ − 1 with 10 disks = 1023 and 20 disks = 1,048,575 is the next figure’s business', 7.0, dm301c.tealInk, 'middle'))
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
  parts.push(dm301Txt(380, 452, 'each added disk doubles the work: past a thousand at ten disks, past a million at twenty — the exponential wall lesson 2.2 built around 2ⁿ, met again in a physical game you can hold in one hand', 8.09, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 468, 'the exam register’s trap lives here: the counts are 2ⁿ − 1, and the engineered distractors are 2ⁿ (1024, 1,048,576 — the shifted register) and 2ⁿ⁻¹ (one doubling short)', 9.59, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 484, 'at one move per second: 7 seconds for 3 disks, about 17 minutes for 10, about 12 days for 20 — and the temple’s 64 disks about 585 billion years, the legend priced honestly', 9.06, dm301c.tealInk, 'middle'))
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
  parts.push(dm301Txt(380, 328.1, 'why 4 can never join: to enter, 4 would need 2 ∈ S (the clause only ever adds 2); 2 would need 0 ∈ S; the descent', 8.0, dm301c.ink, 'middle'),
  dm301Txt(380, 338.6, '4 → 2 → 0 never meets the base 1 — and the oddness invariant (1 is odd; k odd ⇒ k+2 odd) bars every even at once', 8.0, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 356, 'membership is certifiable by a FINITE certificate — a chain of clause applications ending at the base: 11 is in S because 9 is, because 7 is, … because 1 is, because the base says so', 8.67, dm301c.tealInk, 'middle'))
  return dm301Svg(760, 364, title, desc, parts)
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
  parts.push(dm301Txt(380, 390, 'the seed census equals the clause’s reach: pin as many base values as the clause reads back — the Fibonacci clause reads two, so two seeds; the factorial reads one, so one', 9.0, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 406, 'the CALL census is the cost story: a clause that calls itself twice doubles the work every level — Hanoi’s 2ⁿ − 1 — while a clause that merely READS back runs in one pass', 9.19, dm301c.ink, 'middle'))
  parts.push(dm301Txt(380, 422, 'the set species trades values for elements: one base element, one closure clause, the smallest-set law as the reading — the odds 1, 3, 5, 7, 9, 11 its pinned register', 9.63, dm301c.tealInk, 'middle'))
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
  parts.push(dm301Txt(380, 306, 'check the unpack against the tree: T(4)’s box holds one root, its two T(3) children hold the two subcalls, and the eight T(1) leaves are the base cases — the box count and the node count agree at 15', 8.0, dm301c.tealInk, 'middle'))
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
  parts.push(dm301Txt(380, 266, 'two independent routes to one value is the house audit habit — the recursion’s answer cross-checked by a different machine, exactly as 2.1 audited the AP total by the pairing', 8.99, dm301c.tealInk, 'middle'))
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

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm302 seat:     */
/* green-ink / teal / amber family, the induction-census hues; every   */
/* hex pinned by the spec, the cross-seat collision law honored —      */
/* dm302c, never a bare dm)                                            */
/* ------------------------------------------------------------------ */
const dm302c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, payable dots, the axes
  teal: '#0d9488', // vivid teal — primes, dominoes, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, 5-stamps, key pinned values
  orange: '#ea580c', // vivid orange — accent, the next domino, witnesses
  red: '#dc2626', // vivid red — the wall, warnings, unpayable dots
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, 4-stamp fills
  white: '#ffffff',
  paper: '#fffdf5',
}
const f302 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm302 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the XML law holds: inside these strings, < is &lt; and      */
/* & is &amp;, never raw; the halo variant strokes white BEHIND the    */
/* glyph via paint-order)                                              */
/* ------------------------------------------------------------------ */
const dm302Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm302c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f302}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm302Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm302c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f302}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm302c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm302Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm302c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm302Dot = (x: number, y: number, color = dm302c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm302Circ = (cx: number, cy: number, r: number, color = dm302c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm302Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm302Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm302Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm302c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm302Line(sx, sy, ex, ey, color, w, dash) + dm302Head(x2, y2, ux, uy, color) +
    (both ? dm302Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — disc r = 17, digit ≥ 10.5, dark digit, colour in the ring */
const dm302Badge = (x: number, y: number, s: string, ring = dm302c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm302c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f302}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** filled polygon through points — the triangulation fills */
const dm302Poly = (pts: Array<[number, number]>, fill: string, fillOp: number): string => {
  const s = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  return `<polygon points="${s}" fill="${fill}" fill-opacity="${fillOp}" stroke="none"/>`
}

/** code-computed smooth curve through sample points (Catmull-Rom       */
/** converted to cubic Bézier segments)                                 */
const dm302Smooth = (pts: Array<[number, number]>, color: string, w: number, dash = ''): string => {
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
const dm302Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the two domino machines: weak induction above      */
/* (one domino — the last fallen — tips the next), strong induction    */
/* below (every fallen domino behind, pooled, tips the next)           */
/* ------------------------------------------------------------------ */
const dm302F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE TWO DOMINO MACHINES — WEAK ABOVE, STRONG BELOW', 13, dm302c.ink, 'middle', '700'))
  const domino = (cx: number, g: number, fallen: boolean, color: string): string =>
    fallen
      ? `<rect x="${(cx - 26).toFixed(1)}" y="${(g - 11).toFixed(1)}" width="52" height="11" rx="3" fill="${dm302c.panel2}" stroke="${color}" stroke-width="2.2"/>`
      : `<rect x="${(cx - 8).toFixed(1)}" y="${(g - 54).toFixed(1)}" width="16" height="54" rx="3" fill="${dm302c.white}" stroke="${color}" stroke-width="2.6"/>`
  const xs = [126, 236, 346, 456, 566]
  const names = ['P(1)', 'P(2)', 'P(3)', 'P(k)', 'P(k+1)']
  /* machine A — the weak principle */
  parts.push(dm302Txt(380, 46, 'MACHINE A — THE WEAK PRINCIPLE: THE LAST DOMINO ALONE TIPS THE NEXT', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Line(56, 204, 704, 204, dm302c.green, 3))
  for (let i = 0; i < 5; i++) {
    parts.push(domino(xs[i], 204, i < 4, i === 4 ? dm302c.orange : dm302c.teal))
    parts.push(dm302Txt(xs[i], 226, names[i], 11, i === 4 ? dm302c.orange : dm302c.ink, 'middle', '700'))
  }
  parts.push(dm302Badge(126, 108, '1', dm302c.amber))
  parts.push(dm302Arrow(126, 128, 126, 144, dm302c.amber, 2))
  parts.push(dm302Txt(198, 104, 'the base case: the hand pushes P(1)', 10.5, dm302c.amber, 'start', '700'))
  parts.push(dm302Arrow(468, 178, 548, 178, dm302c.red, 2.4))
  parts.push(dm302Halo(584, 166, 'the step: P(k) alone tips P(k+1)', 8.0, dm302c.red, 'start', '700'))
  parts.push(dm302Txt(380, 250, 'the hypothesis clause carries ONE case: P(k) → P(k+1)', 10.5, dm302c.tealInk, 'middle'))
  /* machine B — the strong principle */
  parts.push(dm302Txt(380, 288, 'MACHINE B — THE STRONG PRINCIPLE: EVERY FALLEN DOMINO TIPS THE NEXT', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Line(56, 444, 704, 444, dm302c.green, 3))
  for (let i = 0; i < 5; i++) {
    parts.push(domino(xs[i], 444, i < 4, i === 4 ? dm302c.orange : dm302c.teal))
    parts.push(dm302Txt(xs[i], 466, names[i], 11, i === 4 ? dm302c.orange : dm302c.ink, 'middle', '700'))
  }
  parts.push(dm302Rect(96, 372, 390, 24, dm302c.faint, 0.4, dm302c.teal, 1.6))
  parts.push(dm302Txt(291, 389, 'the strong hypothesis: P(1) ∧ P(2) ∧ ⋯ ∧ P(k) — the whole fallen run, pooled', 10, dm302c.tealInk, 'middle', '700'))
  for (let i = 0; i < 4; i++) parts.push(dm302Line(xs[i], 396, xs[i], 412, dm302c.teal, 1.4, '4 3'))
  parts.push(dm302Arrow(490, 384, 548, 404, dm302c.red, 2.6))
  parts.push(dm302Halo(512, 370, 'ALL of them tip P(k+1)', 10.5, dm302c.red, 'start', '700'))
  parts.push(dm302Txt(380, 490, 'the hypothesis clause carries EVERY case: (P(1) ∧ ⋯ ∧ P(k)) → P(k+1)', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Txt(380, 512, 'both machines deliver the same verdict — P(n) for every n — machine B simply carries more fuel in its hypothesis', 10.5, dm302c.ink, 'middle'))
  return dm302Svg(760, 530, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the postage base block (12, 13, 14, 15 paid in 4s  */
/* and 5s) plus the step n = (n − 4) + one more 4, drawn as stamps    */
/* ------------------------------------------------------------------ */
const dm302F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE BASE BLOCK AND THE STEP — THE 4/5 POSTAGE PROOF', 13, dm302c.ink, 'middle', '700'))
  const stamp = (x: number, y: number, v: number): string => {
    const ring = v === 4 ? dm302c.teal : dm302c.amber
    const fill = v === 4 ? dm302c.faint : dm302c.panel
    return (
      `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="34" height="42" rx="4" fill="${fill}" fill-opacity="0.85" stroke="${ring}" stroke-width="2.2"/>` +
      `<text x="${(x + 17).toFixed(1)}" y="${(y + 28).toFixed(1)}" font-family="${f302}" font-size="17" fill="${dm302c.ink}" text-anchor="middle" font-weight="700">${v}</text>`
    )
  }
  const blocks = [
    { n: 12, s: [4, 4, 4] },
    { n: 13, s: [4, 4, 5] },
    { n: 14, s: [4, 5, 5] },
    { n: 15, s: [5, 5, 5] },
  ]
  for (let i = 0; i < 4; i++) {
    const px = 18 + i * 186
    parts.push(dm302Rect(px, 32, 174, 138, dm302c.white, 0.9, dm302c.sep, 1.8))
    parts.push(dm302Txt(px + 87, 54, `n = ${blocks[i].n}`, 12.5, dm302c.tealInk, 'middle', '700'))
    const sx = px + 24
    for (let j = 0; j < 3; j++) parts.push(stamp(sx + j * 46, 66, blocks[i].s[j]))
    parts.push(dm302Txt(px + 87, 136, `${blocks[i].s.join('+')} = ${blocks[i].n}`, 12.5, dm302c.ink, 'middle', '700'))
    parts.push(dm302Txt(px + 87, 156, 'paid — a base case', 10, dm302c.green, 'middle', '700'))
  }
  parts.push(dm302Line(18, 184, 742, 184, dm302c.red, 2))
  parts.push(dm302Line(18, 184, 18, 192, dm302c.red, 2))
  parts.push(dm302Line(742, 184, 742, 192, dm302c.red, 2))
  parts.push(dm302Txt(380, 206, 'THE BASE BLOCK — FOUR WIDE, AS WIDE AS THE STEP’S REACH-BACK', 11, dm302c.red, 'middle', '700'))
  parts.push(dm302Txt(380, 234, 'THE STEP, FOR EVERY n ≥ 16: PAY n − 4 FIRST, THEN ADD ONE MORE 4', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Rect(30, 250, 262, 84, dm302c.panel, 0.6, dm302c.sep, 1.6))
  parts.push(dm302Txt(161, 278, 'pay n − 4 first', 12.5, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(161, 298, 'n − 4 ≥ 12, so the strong', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(161, 314, 'hypothesis has already paid it', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(309, 296, '+', 20, dm302c.orange, 'middle', '700'))
  parts.push(stamp(330, 262, 4))
  parts.push(dm302Txt(392, 296, '=', 20, dm302c.orange, 'middle', '700'))
  parts.push(dm302Rect(414, 250, 200, 84, dm302c.faint, 0.45, dm302c.green, 1.8))
  parts.push(dm302Txt(514, 278, 'n — payable', 13, dm302c.green, 'middle', '700'))
  parts.push(dm302Txt(514, 298, 'the old payment plus one', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Txt(514, 314, 'more 4-cent stamp', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Arrow(624, 292, 702, 292, dm302c.green, 2.4))
  parts.push(dm302Txt(663, 278, 'and on', 10, dm302c.green, 'middle', '700'))
  parts.push(dm302Txt(663, 312, 'forever', 10, dm302c.green, 'middle', '700'))
  parts.push(dm302Txt(380, 358, 'check the first four landings: 16 = 12+4, 17 = 13+4, 18 = 14+4, 19 = 15+4 — each lands exactly on a base', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 378, 'the reach-back law: the step spends n − 4, four seats back — so the block must cover four consecutive values before it starts', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 398, 'the promise: every n ≥ 12 payable — and the wall stands at 11, the largest value the pair 4 and 5 cannot pay', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the not-payable number line: 1, 2, 3, 6, 7, 11 in  */
/* red, the payable green with payments shown, the Frobenius wall      */
/* standing between 11 and 12, and the green band from 12 onward      */
/* ------------------------------------------------------------------ */
const dm302F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE NOT-PAYABLE LINE — THE FROBENIUS WALL AT 11', 13, dm302c.ink, 'middle', '700'))
  const gx = (n: number): number => 60 + n * 40
  const lineY = 176
  const pay: Record<number, string> = { 4: '4', 5: '5', 8: '4+4', 9: '4+5', 10: '5+5', 12: '4+4+4', 13: '4+4+5', 14: '4+5+5', 15: '5+5+5', 16: '12+4' }
  const reds = [1, 2, 3, 6, 7, 11]
  parts.push(dm302Line(40, lineY, 716, lineY, dm302c.green, 3))
  for (let n = 0; n <= 16; n++) {
    parts.push(dm302Line(gx(n), lineY, gx(n), lineY + 7, dm302c.ink, 1.6))
    parts.push(dm302Txt(gx(n), lineY + 26, `${n}`, 10, dm302c.mid, 'middle', '700'))
    if (n === 0) parts.push(dm302Circ(gx(n), lineY - 12, 5.5, dm302c.mid, 2))
    else if (reds.includes(n)) parts.push(dm302Dot(gx(n), lineY - 12, dm302c.red, 6))
    else {
      parts.push(dm302Dot(gx(n), lineY - 12, dm302c.green, 6))
      parts.push(dm302Halo(gx(n), lineY - 30, pay[n], 9.5, dm302c.tealInk, 'middle', '700'))
    }
  }
  parts.push(dm302Txt(60, 96, 'not payable: {1, 2, 3, 6, 7, 11}', 11.5, dm302c.red, 'start', '700'))
  parts.push(dm302Txt(60, 116, 'green = payable, payment shown; 0 = the empty payment', 10.5, dm302c.tealInk, 'start'))
  parts.push(dm302Rect(534, 84, 182, 20, dm302c.green, 0.18, dm302c.green, 1.4))
  parts.push(dm302Txt(625, 98, 'every n ≥ 12 — payable', 10, dm302c.tealInk, 'middle', '700'))
  const wx = gx(11) + 20
  parts.push(`<rect x="${(wx - 3).toFixed(1)}" y="108" width="6" height="130" rx="2" fill="${dm302c.red}" fill-opacity="0.9"/>`)
  parts.push(dm302Txt(wx - 10, 226, 'the Frobenius wall: 11 = 4·5 − 4 − 5', 8.0, dm302c.red, 'end', '700'))
  parts.push(dm302Txt(wx - 10, 242, 'the largest unpayable value', 8.0, dm302c.red, 'end'))
  parts.push(dm302Txt(380, 274, 'below the wall the register is honest: 6 of the 16 values shown are unpayable — three below both stamps (1, 2, 3), two middle failures (6, 7), and the wall itself (11)', 9.7, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 294, 'Sylvester’s count: (4−1)(5−1)/2 = 6 unpayable values in all — and the Frobenius formula ab − a − b prices the top of them at 11', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 314, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the first-n-odds staircase: 1+3+5+7+9 = 25 = 5²  */
/* as nested L-shapes, with the running ledger and the telescoping    */
/* identity (n+1)² − n² = 2n+1 spelt out                              */
/* ------------------------------------------------------------------ */
const dm302F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE FIRST-n-ODDS STAIRCASE — 1+3+5+7+9 = 25 = 5²', 13, dm302c.ink, 'middle', '700'))
  const ox = 88, oy = 48, c = 30
  const bandFill = [dm302c.faint, dm302c.teal, dm302c.green, dm302c.amber, dm302c.orange]
  for (let j = 0; j < 5; j++) {
    for (let i = 0; i < 5; i++) {
      const b = Math.max(i, j)
      parts.push(dm302Rect(ox + i * c, oy + j * c, c, c, bandFill[b], 0.55, dm302c.ink, 1.2))
    }
  }
  const legend = [
    { t: '+1 — the first cell', c: dm302c.faint },
    { t: '+3 — the L to 2×2 = 4', c: dm302c.teal },
    { t: '+5 — the L to 3×3 = 9', c: dm302c.green },
    { t: '+7 — the L to 4×4 = 16', c: dm302c.amber },
    { t: '+9 — the L to 5×5 = 25', c: dm302c.orange },
  ]
  for (let k = 0; k < 5; k++) {
    parts.push(dm302Rect(252, 62 + k * 28, 16, 16, legend[k].c, 0.8, dm302c.ink, 1.2))
    parts.push(dm302Txt(276, 75 + k * 28, legend[k].t, 10.5, dm302c.ink, 'start', '600'))
  }
  const ledger = [
    '1 = 1²',
    '1+3 = 4 = 2²',
    '1+3+5 = 9 = 3²',
    '1+3+5+7 = 16 = 4²',
    '1+3+5+7+9 = 25 = 5² — the witness',
    'the next L adds 11 → 36 = 6²',
  ]
  for (let k = 0; k < 6; k++) parts.push(dm302Txt(500, 68 + k * 26, ledger[k], 11, k === 4 ? dm302c.tealInk : dm302c.ink, 'start', k === 4 ? '700' : '600'))
  parts.push(dm302Rect(88, 218, 672, 60, dm302c.panel, 0.5, dm302c.sep, 1.6))
  parts.push(dm302Txt(424, 242, 'THE TELESCOPING IDENTITY: (n+1)² − n² = 2n+1 — EACH L-SHAPE IS THE NEXT ODD', 11, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(424, 262, '25 − 16 = 9,  16 − 9 = 7,  9 − 4 = 5,  4 − 1 = 3,  1 − 0 = 1 — the differences ARE the odds, read downward', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Txt(380, 300, 'the stations: at n = 5 the square is 25 = 5²; at n = 10 the tenth L adds 19 and the square is 100 = 10²', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 318, 'the weak costume wins this law: each ledger row is the row above it plus one L — the predecessor alone, telescoping', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 334, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the FTA decomposition tree: 30 = 2·15 → 15 = 3·5, */
/* with the sibling witnesses 60 = 2²·3·5, 360 = 2³·3²·5 and 97 prime */
/* ------------------------------------------------------------------ */
const dm302F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE FTA DECOMPOSITION TREE — 30 = 2·15 → 15 = 3·5', 13, dm302c.ink, 'middle', '700'))
  const node = (cx: number, cy: number, s: string, prime: boolean): string => {
    const ring = prime ? dm302c.teal : dm302c.orange
    const fill = prime ? dm302c.faint : dm302c.panel2
    return (
      dm302Rect(cx - 27, cy - 17, 54, 34, fill, 0.55, ring, 2.4) +
      dm302Txt(cx, cy + 5, s, 14, dm302c.ink, 'middle', '700')
    )
  }
  parts.push(dm302Line(180, 89, 100, 140, dm302c.ink, 2))
  parts.push(dm302Line(180, 89, 264, 140, dm302c.ink, 2))
  parts.push(dm302Line(264, 177, 206, 224, dm302c.ink, 2))
  parts.push(dm302Line(264, 177, 326, 224, dm302c.ink, 2))
  parts.push(node(180, 72, '30', false))
  parts.push(node(100, 158, '2', true))
  parts.push(node(264, 158, '15', false))
  parts.push(node(206, 242, '3', true))
  parts.push(node(326, 242, '5', true))
  parts.push(dm302Txt(88, 118, 'step 1: 30 = 2 · 15', 10.5, dm302c.mid, 'start', '700'))
  parts.push(dm302Txt(284, 206, 'step 2: 15 = 3 · 5', 10.5, dm302c.mid, 'start', '700'))
  parts.push(dm302Txt(180, 292, 'the leaves multiply: 30 = 2·3·5', 12, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(180, 312, 'two steps, three prime leaves — the strong step made visible', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Rect(430, 40, 310, 96, dm302c.white, 0.9, dm302c.sep, 1.6))
  parts.push(dm302Txt(585, 62, '60 = 2²·3·5', 13, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(585, 84, 'the tree: 60 → 2·30 → 2·2·15 → 2·2·3·5', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(585, 104, 'four leaves, collected into 2²·3·5', 10, dm302c.mid, 'middle'))
  parts.push(dm302Rect(430, 144, 310, 108, dm302c.white, 0.9, dm302c.sep, 1.6))
  parts.push(dm302Txt(585, 166, '360 = 2³·3²·5', 13, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(585, 188, 'the tree: 360 → 2·180 → 2·2·90 → 2·2·2·45', 10, dm302c.ink, 'middle'))
  parts.push(dm302Txt(585, 206, '→ 2·2·2·3·15 → 2·2·2·3·3·5', 10, dm302c.ink, 'middle'))
  parts.push(dm302Txt(585, 240, 'six leaves, collected into 2³·3²·5', 10, dm302c.mid, 'middle'))
  parts.push(dm302Rect(430, 260, 310, 88, dm302c.white, 0.9, dm302c.sep, 1.6))
  parts.push(dm302Txt(585, 284, '97 — prime', 13, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(585, 306, 'no divisor from 2 to 96', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(585, 326, 'its own one-leaf factorization', 10, dm302c.mid, 'middle'))
  parts.push(dm302Txt(380, 372, 'every split lands on strictly smaller nodes — from 30 the proof reaches back to 2 and to 15, not to 29 — and that is why the costume is strong', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 392, 'well-foundedness guarantees every branch terminates at prime leaves: there is no infinite descending chain of factors — the anchor again', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 408, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the fan triangulation: the pentagon in 3          */
/* triangles (2 diagonals), the decagon in 8 (7 diagonals), the       */
/* interior-angle law (n−2)·180° spelt out                            */
/* ------------------------------------------------------------------ */
const dm302F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE FAN TRIANGULATION — n − 2 TRIANGLES FROM ONE VERTEX', 13, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(380, 44, 'n − 3 diagonals from a single vertex; each new diagonal opens one triangle; the count is n − 2', 10.5, dm302c.mid, 'middle'))
  const poly = (cx: number, cy: number, n: number, r: number): Array<[number, number]> => {
    const pts: Array<[number, number]> = []
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)])
    }
    return pts
  }
  const fills = [dm302c.faint, dm302c.teal, dm302c.green, dm302c.amber, dm302c.orange]
  /* the pentagon: 2 diagonals, 3 triangles */
  const P = poly(170, 210, 5, 104)
  for (let i = 1; i <= 3; i++) parts.push(dm302Poly([P[0], P[i], P[i + 1]], fills[i - 1], 0.35))
  for (let i = 0; i < 5; i++) parts.push(dm302Line(P[i][0], P[i][1], P[(i + 1) % 5][0], P[(i + 1) % 5][1], dm302c.ink, 2.6))
  parts.push(dm302Line(P[0][0], P[0][1], P[2][0], P[2][1], dm302c.red, 2))
  parts.push(dm302Line(P[0][0], P[0][1], P[3][0], P[3][1], dm302c.red, 2))
  for (let i = 0; i < 5; i++) parts.push(dm302Dot(P[i][0], P[i][1], dm302c.ink, 4.5))
  parts.push(dm302Txt(170, 352, 'the pentagon: 5 − 2 = 3 triangles', 12, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(170, 372, 'interior: 3·180° = 540°', 11, dm302c.ink, 'middle', '700'))
  /* the decagon: 7 diagonals, 8 triangles */
  const D = poly(560, 210, 10, 104)
  for (let i = 1; i <= 8; i++) parts.push(dm302Poly([D[0], D[i], D[i + 1]], fills[(i - 1) % 5], 0.3))
  for (let i = 0; i < 10; i++) parts.push(dm302Line(D[i][0], D[i][1], D[(i + 1) % 10][0], D[(i + 1) % 10][1], dm302c.ink, 2.2))
  for (let i = 2; i <= 8; i++) parts.push(dm302Line(D[0][0], D[0][1], D[i][0], D[i][1], dm302c.red, 1.6))
  for (let i = 0; i < 10; i++) parts.push(dm302Dot(D[i][0], D[i][1], dm302c.ink, 3.6))
  parts.push(dm302Txt(560, 352, 'the decagon: 10 − 2 = 8 triangles', 12, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(560, 372, 'interior: 8·180° = 1440°', 11, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(380, 398, 'the regular pentagon’s angles run 108° each (5 × 108° = 540°); the regular decagon’s run 144° each (10 × 144° = 1440°) — the fan dissects the same totals', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 418, 'the direct costume: the fan builds all n − 2 triangles in one chain from one vertex — no induction needed for existence; counting the ways is Combinatorics’s street', 9.59, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 436, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the descent ladder: √2’s least-denominator        */
/* machine, rung after shrinking rung, landing on the well-ordering  */
/* floor                                                              */
/* ------------------------------------------------------------------ */
const dm302F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE DESCENT LADDER — √2’s LEAST-DENOMINATOR MACHINE', 13, dm302c.ink, 'middle', '700'))
  parts.push(dm302Rect(24, 40, 330, 330, dm302c.panel, 0.5, dm302c.sep, 1.6))
  parts.push(dm302Txt(189, 64, 'the assumption', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(189, 86, '√2 = a/b — with b ≥ 1', 13, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(189, 116, 'the bounds', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(189, 138, 'b &lt; a &lt; 2b, since 1 &lt; √2 &lt; 2', 12, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(189, 168, 'the machine', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(189, 190, '√2 = (2b − a)/(a − b)', 13, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(189, 212, 'checked: b(2b − a) = a(a − b)', 10.5, dm302c.mid, 'middle'))
  parts.push(dm302Txt(189, 228, 'rearranges to 2b² = a²', 10.5, dm302c.mid, 'middle'))
  parts.push(dm302Txt(189, 258, 'the shrink', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(189, 280, '0 &lt; a − b &lt; b — the new denominator', 11.5, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(189, 298, 'is a smaller positive integer, every rung', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(189, 328, '√2 = 1.4142136 (7dp)', 12, dm302c.red, 'middle', '700'))
  parts.push(dm302Txt(189, 348, 'between 7/5 = 1.4 and 3/2 = 1.5 — 1.4’s register', 10, dm302c.mid, 'middle'))
  /* the ladder */
  const rungs = [
    '(a, b) — denominator b',
    '(2b − a, a − b) — denominator a − b, smaller',
    'the machine runs again — smaller still',
    'and again: b > b₁ > b₂ > ⋯, forever',
  ]
  for (let i = 0; i < 4; i++) {
    const y = 74 + i * 62
    parts.push(dm302Rect(392, y, 320, 40, dm302c.faint, 0.45, dm302c.teal, 1.8))
    parts.push(dm302Txt(552, y + 25, rungs[i], 11, dm302c.ink, 'middle', i === 3 ? '700' : '600'))
    if (i < 3) parts.push(dm302Arrow(552, y + 40, 552, y + 60, dm302c.red, 2.4))
  }
  parts.push(dm302Line(388, 330, 732, 330, dm302c.green, 4))
  parts.push(dm302Txt(560, 352, 'WELL-ORDERING — no infinite descending chain', 11, dm302c.green, 'middle', '700'))
  parts.push(dm302Txt(560, 370, 'of positive integers: the ladder cannot continue', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Txt(560, 388, '— so no representation ever started', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Txt(380, 420, 'the echo, run on the honest 7/5 = 1.4: the machine returns 3/2, then 1/1 — denominators 5, 2, 1 — and then demands a rung below 1, which the floor forbids', 10.1, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 440, 'had 7/5 equalled √2, every rung would have to equal √2 as well — and the ladder would never stop descending: contradiction', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the proof-census table-figure: six methods ×      */
/* when each wins, with this chapter’s own witnesses in the third     */
/* column                                                             */
/* ------------------------------------------------------------------ */
const dm302F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE PROOF CENSUS — SIX METHODS, SIX WINNING CONDITIONS', 13, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(96, 48, 'the method', 11, dm302c.mid, 'middle', '700'))
  parts.push(dm302Txt(330, 48, 'when it wins', 11, dm302c.mid, 'middle', '700'))
  parts.push(dm302Txt(614, 48, 'this chapter’s witness', 11, dm302c.mid, 'middle', '700'))
  parts.push(dm302Line(22, 56, 738, 56, dm302c.ink, 2))
  const rows = [
    { m: 'direct', c: dm302c.teal, w: ['the object builds in', 'one forward chain'], x: ['the fan triangulation:', 'n − 2 triangles in a pass'] },
    { m: 'contrapositive', c: dm302c.green, w: ['P → Q resists;', 'not-Q → not-P flows'], x: ['1.4: if n² is even,', 'then n is even'] },
    { m: 'contradiction', c: dm302c.mid, w: ['the negation is concrete', 'and short-lived'], x: ['√2 irrational — the both-even', 'pair dies at lowest terms (1.4)'] },
    { m: 'weak induction', c: dm302c.amber, w: ['the step needs only', 'the previous case'], x: ['the odds law:', 'k² + 2k + 1 = (k+1)²'] },
    { m: 'strong induction', c: dm302c.orange, w: ['the step decomposes n', 'into smaller pieces'], x: ['the postage register: n = (n−4) + 4;', 'the FTA existence'] },
    { m: 'minimal counterexample', c: dm302c.red, w: ['the least offender breaks', 'its own minimality'], x: ['the √2 descent ladder;', 'the FTA by least offender (L6)'] },
  ]
  for (let i = 0; i < 6; i++) {
    const y = 64 + i * 62
    parts.push(dm302Rect(22, y, 148, 50, rows[i].c, 0.16, rows[i].c, 1.6))
    parts.push(dm302Txt(96, y + 30, rows[i].m, 11, dm302c.ink, 'middle', '700'))
    parts.push(dm302Txt(186, y + 21, rows[i].w[0], 10.5, dm302c.ink, 'start'))
    parts.push(dm302Txt(186, y + 39, rows[i].w[1], 10.5, dm302c.ink, 'start'))
    parts.push(dm302Txt(458, y + 21, rows[i].x[0], 10.5, dm302c.tealInk, 'start'))
    parts.push(dm302Txt(458, y + 39, rows[i].x[1], 10.5, dm302c.tealInk, 'start'))
  }
  parts.push(dm302Txt(380, 456, 'the census law: THE STEP CHOOSES THE COSTUME — ask what the step spends before writing line one', 11, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(380, 476, 'predecessor only (weak) · smaller pieces at any distance (strong) · the leastness of the least offender (descent) · one forward chain (direct)', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 494, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a postage value paid two ways: 20 as five 4s  */
/* and again as four 5s                                               */
/* ------------------------------------------------------------------ */
const dm302S1 = (): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'S1 — TWENTY CENTS, PAID TWO WAYS', 13, dm302c.ink, 'middle', '700'))
  const stamp = (x: number, y: number, v: number): string => {
    const ring = v === 4 ? dm302c.teal : dm302c.amber
    const fill = v === 4 ? dm302c.faint : dm302c.panel
    return (
      `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="30" height="36" rx="4" fill="${fill}" fill-opacity="0.85" stroke="${ring}" stroke-width="2"/>` +
      `<text x="${(x + 15).toFixed(1)}" y="${(y + 24).toFixed(1)}" font-family="${f302}" font-size="15" fill="${dm302c.ink}" text-anchor="middle" font-weight="700">${v}</text>`
    )
  }
  for (let i = 0; i < 5; i++) parts.push(stamp(150 + i * 40, 46, 4))
  parts.push(dm302Txt(150, 104, '4+4+4+4+4 = 20', 12.5, dm302c.ink, 'start', '700'))
  parts.push(dm302Txt(150, 122, 'five 4s — 20 cents, paid one way', 10.5, dm302c.mid, 'start'))
  for (let i = 0; i < 4; i++) parts.push(stamp(150 + i * 40, 140, 5))
  parts.push(dm302Txt(150, 198, '5+5+5+5 = 20', 12.5, dm302c.ink, 'start', '700'))
  parts.push(dm302Txt(150, 216, 'four 5s — the same value, paid again', 10.5, dm302c.mid, 'start'))
  parts.push(dm302Rect(410, 40, 330, 196, dm302c.panel, 0.5, dm302c.sep, 1.6))
  parts.push(dm302Txt(575, 66, 'the lesson of the two payments:', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(575, 92, 'payments are NOT unique — the register', 11, dm302c.ink, 'middle'))
  parts.push(dm302Txt(575, 110, 'records payable-or-not, never WHICH', 11, dm302c.ink, 'middle'))
  parts.push(dm302Txt(575, 138, 'the theorem builds ONE payment (the', 11, dm302c.ink, 'middle'))
  parts.push(dm302Txt(575, 156, 'step adds a 4 to an earlier one); any', 11, dm302c.ink, 'middle'))
  parts.push(dm302Txt(575, 174, 'other payment is equally legal', 11, dm302c.ink, 'middle'))
  parts.push(dm302Txt(575, 204, 'another: 24 = 4+4+4+4+4+4 = 4+5+5+5+5', 10.5, dm302c.mid, 'middle', '700'))
  return dm302Svg(760, 260, 'Twenty cents paid two ways: five 4-cent stamps and four 5-cent stamps, both summing to 20', 'Two rows of stamps. The first row shows five teal 4-stamps with the sum 4+4+4+4+4 = 20; the second shows four amber 5-stamps with the sum 5+5+5+5 = 20. A side panel states that payments are not unique, that the register records payable or not rather than which payment, that the theorem’s step builds one payment by adding a 4 to an earlier one, and that 24 is likewise paid both as six 4s and as one 4 plus four 5s.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the base block verified in stamps:            */
/* 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5, each checked       */
/* ------------------------------------------------------------------ */
const dm302S2 = (): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'S2 — THE BASE BLOCK, VERIFIED IN STAMPS', 13, dm302c.ink, 'middle', '700'))
  const stamp = (x: number, y: number, v: number): string => {
    const ring = v === 4 ? dm302c.teal : dm302c.amber
    const fill = v === 4 ? dm302c.faint : dm302c.panel
    return (
      `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="26" height="32" rx="4" fill="${fill}" fill-opacity="0.85" stroke="${ring}" stroke-width="2"/>` +
      `<text x="${(x + 13).toFixed(1)}" y="${(y + 21).toFixed(1)}" font-family="${f302}" font-size="13" fill="${dm302c.ink}" text-anchor="middle" font-weight="700">${v}</text>`
    )
  }
  const blocks = [
    { n: 12, s: [4, 4, 4] },
    { n: 13, s: [4, 4, 5] },
    { n: 14, s: [4, 5, 5] },
    { n: 15, s: [5, 5, 5] },
  ]
  for (let i = 0; i < 4; i++) {
    const px = 20 + i * 186
    parts.push(dm302Rect(px, 34, 174, 124, dm302c.white, 0.9, dm302c.sep, 1.6))
    parts.push(dm302Txt(px + 87, 54, `n = ${blocks[i].n}`, 12, dm302c.tealInk, 'middle', '700'))
    for (let j = 0; j < 3; j++) parts.push(stamp(px + 27 + j * 40, 64, blocks[i].s[j]))
    parts.push(dm302Txt(px + 87, 124, `${blocks[i].s.join('+')} = ${blocks[i].n}`, 12, dm302c.ink, 'middle', '700'))
    parts.push(dm302Txt(px + 87, 146, 'verified — a base', 10, dm302c.green, 'middle', '700'))
  }
  parts.push(dm302Txt(380, 186, 'four wide — the width of the step’s reach-back: the first four landings are 16 → 12, 17 → 13, 18 → 14, 19 → 15', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 206, 'narrower blocks stall: one base leaves 13 unproved (n = 17 needs it); three leave 15 unproved (n = 19 needs it)', 10.5, dm302c.red, 'middle'))
  return dm302Svg(760, 226, 'The base block verified in stamps: 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5 and 15 = 5+5+5, four panels wide', 'Four stamp panels: 12 as three 4-stamps, 13 as 4-4-5, 14 as 4-5-5, 15 as three 5-stamps, each with its sum verified. Footnotes state that the block is four wide because the step reaches back four, and that narrower blocks stall — one base leaves 13 unproved, three leave 15 unproved.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the odds square, drawn: the 5×5 with its L    */
/* sizes, and the 10×10 with the tenth L of 19 cells highlighted       */
/* ------------------------------------------------------------------ */
const dm302S3 = (): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'S3 — THE ODDS SQUARE, DRAWN: 25 = 5² AND 100 = 10²', 13, dm302c.ink, 'middle', '700'))
  const bandFill = [dm302c.faint, dm302c.teal, dm302c.green, dm302c.amber, dm302c.orange]
  const ox = 70, oy = 52, c = 30
  for (let j = 0; j < 5; j++) {
    for (let i = 0; i < 5; i++) {
      parts.push(dm302Rect(ox + i * c, oy + j * c, c, c, bandFill[Math.max(i, j)], 0.5, dm302c.ink, 1.1))
    }
  }
  parts.push(dm302Txt(232, 46, 'the Ls:', 10, dm302c.tealInk, 'start', '700'))
  for (let b = 0; b < 5; b++) parts.push(dm302Txt(232, oy + b * c + 20, `${2 * b + 1}`, 11, dm302c.tealInk, 'start', '700'))
  parts.push(dm302Txt(145, 228, '1+3+5+7+9 = 25 = 5² — n = 5', 11.5, dm302c.ink, 'middle', '700'))
  const qx = 320, qy = 44, q = 13
  for (let j = 0; j < 10; j++) {
    for (let i = 0; i < 10; i++) {
      parts.push(dm302Rect(qx + i * q, qy + j * q, q, q, bandFill[Math.max(i, j) % 5], 0.5, dm302c.ink, 0.7))
    }
  }
  parts.push(dm302Txt(385, 198, 'at n = 10: 100 = 10² — ten Ls, 100 cells', 11.5, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(500, 74, 'the tenth L adds 19 cells —', 10.5, dm302c.red, 'start', '700'))
  parts.push(dm302Txt(500, 92, 'the outer band of the 10×10 square', 10.5, dm302c.red, 'start'))
  parts.push(dm302Arrow(494, 84, 452, 96, dm302c.red, 1.8))
  parts.push(dm302Txt(500, 132, 'the stations, both engine-pinned:', 10.5, dm302c.ink, 'start', '700'))
  parts.push(dm302Txt(500, 152, '25 = 5² at n = 5; 100 = 10² at n = 10', 10.5, dm302c.ink, 'start'))
  parts.push(dm302Txt(500, 184, 'the weak step at n = 10:', 10.5, dm302c.tealInk, 'start', '700'))
  parts.push(dm302Txt(500, 204, '81 + 19 = 100 — the ninth square', 10.5, dm302c.tealInk, 'start'))
  parts.push(dm302Txt(500, 224, 'plus the tenth L', 10.5, dm302c.tealInk, 'start'))
  parts.push(dm302Txt(380, 252, 'one law, two squares: the count of odds IS the root — and every L is the telescoping identity (n+1)² − n² = 2n+1 made of cells', 10.5, dm302c.ink, 'middle'))
  return dm302Svg(760, 268, 'The odds square drawn twice: the 5×5 grid with its L-bands of 1, 3, 5, 7 and 9 cells, and the 10×10 grid with the tenth L of 19 cells', 'Left, a five by five grid with nested L-bands and the band sizes 1, 3, 5, 7, 9 listed at the side, captioned 1+3+5+7+9 = 25 = 5² at n = 5. Middle, a ten by ten grid of smaller cells captioned 100 = 10² at n = 10. Right, notes: the tenth L adds 19 cells — the outer band of the ten by ten square; the stations 25 = 5² and 100 = 10²; and the weak step at n = 10 reading 81 + 19 = 100, the ninth square plus the tenth L. A footnote states that the count of odds is the root and every L is the telescoping identity made of cells.', parts)
}

/* -- MORE dm302 FIGURES ABOVE THIS ANCHOR -- */

/* ------------------------------------------------------------------ */
/* THE LESSON                                                           */
/* ------------------------------------------------------------------ */
export const lessonDm302: Lesson = {
  id: 'dm-strong-induction-well-ordering-and-the-proof-census',
  number: '3.2',
  title: 'Strong Induction, Well-Ordering and the Proof Census',
  concepts: [
    'strong induction',
    'well-ordering',
    'the minimal counterexample',
    'the postage register',
    'the first-n-odds law',
    'infinite descent',
  ],
  objectives: [
    'Distinguish the two domino machines — weak induction tips each domino with its predecessor alone, strong induction tips it with every fallen domino behind it — and choose between them by asking what the step actually spends.',
    'Run the postage register in full: prove that 4- and 5-cent stamps pay every value n ≥ 12, through the base block 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5 and the step that pays n by paying n − 4 first.',
    'State the well-ordering principle — every nonempty set of nonnegative integers has a least element — and use it as the anchor for strong induction, naming the minimal-counterexample method and its infinite descent.',
    'Prove the first-n-odds law 1+3+5+⋯+(2n−1) = n² twice — by weak induction on the telescoping step, and directly by the Gauss-style pairing — with the stations 25 = 5² at n = 5 and 100 = 10² at n = 10.',
    'Prove the existence half of the Fundamental Theorem of Arithmetic by strong induction — the two-step decomposition 30 = 2·15, then 15 = 3·5 — and triangulate the n-gon into n − 2 triangles with interior angles (n−2)·180°.',
    'Read the proof census — direct, contrapositive, contradiction, weak induction, strong induction, minimal counterexample — and select the winning method for postage, Frobenius and base-block questions in the GATE CS register.',
  ],
  prerequisites: ['dm-recursive-definitions'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from 3.1 and the plan                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 3.1 built the recursive machines: the factorial with its base 0! = 1 and its climb to 5! = 120; the Fibonacci register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144; the Towers of Hanoi paying 7 moves for 3 disks and 1023 = 2¹⁰ − 1 for 10; the set recursion that generates the odds 1, 3, 5, 7, 9, 11; and the Collatz recursion, kept with its honest note that no proof of termination is known. Every one of those machines DEFINED something — what 5! is, which numbers the odd set contains — and definition is not proof. This lesson is the proof engine that closes the gap: recursion says what each member of a sequence IS, and induction is the method that turns a definition into a theorem, a statement holding for EVERY n at once. The chapter’s question — "does this hold for all n?" — receives its full toolkit here, and the toolkit has a register of its own.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and the engine pinned every number before a word of this prose was written. First, from weak to strong: the domino principle of Advanced Algebra, recalled with respect and then widened — the strong form licenses every fallen domino, not just the last, to tip the next. Second, the postage register: 4- and 5-cent stamps, the base block 12 through 15, the step that pays n by paying n − 4 first, and the Frobenius wall at 11 — the largest value the pair cannot pay. Third, the anchor: the well-ordering principle, the two-way bridge to strong induction, and the minimal-counterexample method with its descent. Fourth, the classic witnesses: the first-n-odds law proved two ways, the existence half of the Fundamental Theorem of Arithmetic, the triangulation of polygons, and the √2 descent re-run from lesson 1.4. Fifth, the proof census — the six-method table this book uses to choose its weapons. Sixth, the exam shape: the GATE CS register and the handoff to lesson 3.3, where the census proves ALGORITHMS correct.',
    },

    /* -------------------------------------------------------------- */
    /* 1. from weak to strong                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Weak to Strong' },
    {
      kind: 'para',
      text: 'Advanced Algebra owns the domino principle, and this lesson begins by bowing to it. In its weak form the principle runs two clauses: a BASE case P(1), and a STEP clause — for every k, if P(k) holds then P(k+1) holds. Line up the dominoes: the hand pushes the first (the base), each domino tips the next (the step), and the whole run falls — hence P(n) for every n ≥ 1. The Logic Toolkit, Assembled (lesson 1.2) reads the verdict precisely: the two clauses together prove the universal statement, the quantifier ranging over all positive integers. Equation (3.1) fixes the schema in symbols.',
    },
    {
      kind: 'equation',
      latex: 'P(1) \\;\\wedge\\; \\Big( \\forall k \\ge 1: \\; P(k) \\implies P(k{+}1) \\Big) \\;\\Longrightarrow\\; \\forall n \\ge 1: \\; P(n) \\tag{3.1}',
      note: 'The weak schema, read as a machine: prove the base P(1); prove the step for every k; the conclusion is universal. The hypothesis of the step clause carries ONE case only — the immediately previous domino.',
    },
    {
      kind: 'para',
      text: 'The weak machine is honest, and for many theorems it is enough. But certain chains refuse to tip from the predecessor alone, and the postage problem of the next section is the canonical refuser. To pay 16 cents with 4- and 5-cent stamps, the natural move is to pay 12 first — three seats back — and then add one more 4. The weak hypothesis, which certifies only the single previous case, is silent about 12 when it stands at 15: the domino the proof needs is not the one it just tipped. The strong form of the principle repairs exactly this, by widening the hypothesis: at the moment you must prove P(k+1), you are licensed to use EVERY case already fallen — P(1) and P(2) and so on up to P(k).',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Strong induction',
      text: 'To prove that P(n) holds for every n ≥ n₀ by strong induction: (1) the base block — prove P(n₀), P(n₀+1), …, P(n₀+r−1), a block r wide; and (2) the strong step — prove that for every k ≥ n₀+r−1, if P(t) holds for ALL t with n₀ ≤ t ≤ k, then P(k+1) holds. Thus the hypothesis is the whole fallen run of dominoes, not the last one: whenever every value from the block up to k satisfies P, the next value must too. The conclusion is again universal — P(n) for every n ≥ n₀ — and the block width r is dictated by the step, as the postage proof will price.',
    },
    {
      kind: 'equation',
      latex: 'P(1) \\;\\wedge\\; \\Big( \\forall k \\ge 1: \\; \\big( P(1) \\wedge P(2) \\wedge \\cdots \\wedge P(k) \\big) \\implies P(k{+}1) \\Big) \\;\\Longrightarrow\\; \\forall n \\ge 1: \\; P(n) \\tag{3.2}',
      note: 'The strong schema: the hypothesis clause is the conjunction of every earlier case. If the step needs only P(k), the weak costume suffices; if it needs any case further back, the strong costume is the one that fits.',
    },
    {
      kind: 'para',
      text: 'Set the two machines side by side and the difference is exactly one clause wide — the table below runs the comparison. The practical instrument is the reach-back column: ask how far back the step reaches, and the costume chooses itself. One seat of reach-back is the weak machine’s home ground — telescoping chains, where each case builds on the previous case alone. Any further reach is the strong machine’s: decompositions, where the case at hand splits into smaller pieces at unpredictable distances.',
    },
    {
      kind: 'table',
      caption: 'The two domino machines, compared clause by clause. The costumes differ only in the hypothesis: weak carries the last fallen domino, strong carries the whole fallen run. The reach-back column is the practical instrument — the postage step of the next section reaches back four seats, and that single number decides the costume, the base block and the block width all at once.',
      head: ['the machine', 'the hypothesis clause', 'the reach-back', 'when it wins', 'the witness'],
      rows: [
        ['weak induction', 'P(k) alone — the last fallen domino', 'one seat: k → k+1', 'telescoping one-step chains', 'the first-n-odds law (section iv)'],
        ['strong induction', 'P(1) ∧ ⋯ ∧ P(k) — every fallen domino', 'any finite distance', 'decompositions into smaller cases', 'the postage register (section ii); the FTA existence (section iv)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The two domino machines, drawn side by side. Machine A is the weak principle of Advanced Algebra’s domino lessons: the hand pushes P(1) (the amber badge — the base case), each fallen domino tips only its immediate neighbour (the single red arrow from P(k) to P(k+1)), and the hypothesis clause carries exactly one case. Machine B is the strong principle: the whole fallen run — P(1) through P(k), pooled in the teal band — jointly tips the next domino (the bold red arrow), because the strong hypothesis licenses every earlier case at once. Both machines deliver the same verdict, P(n) for every n; the difference is only how much fuel the hypothesis carries — and the postage proof of the next section will need every ounce of it.',
      svg: dm302F1(
        'The two domino machines: weak induction tips each domino with its predecessor alone; strong induction tips it with every fallen domino behind it',
        'Two machine panels. Machine A shows five dominoes, the first four fallen and the fifth standing, with an amber badge pushing the first domino as the base case and a single red arrow from the fourth domino to the fifth — the last fallen domino alone tips the next. Machine B shows the same five dominoes with a teal band pooling the four fallen ones, small ticks connecting the band to each, and a bold red arrow from the band to the standing domino — all fallen dominoes together tip the next. Footnotes state that the weak hypothesis clause carries one case and the strong carries every case, and that both machines prove the same universal verdict.',
      ),
    },
    {
      kind: 'para',
      text: 'Two quiet remarks keep the machinery honest. First, the strong form is not a stronger AXIOM — it is a derivable costume of the weak one. Given a target P, define the auxiliary statement Q(k): "P(1) and P(2) and ⋯ and P(k) all hold"; then weak induction on Q delivers strong induction on P, because Q(k) carries inside it everything the strong step wants to spend. Advanced Algebra runs that derivation in its domino-principle lessons; this book cites it and moves on. Second, both forms — weak and strong — rest on one deeper principle: every nonempty set of nonnegative integers has a least element. That anchor, the well-ordering principle, is section three’s subject, and the bridge between it and induction runs both ways.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census question',
      text: 'The metaphor this book uses for proof methods is a census: a register of residents, each with a street they own. Direct proof lives on the forward chain; contrapositive on the reversed implication; contradiction on the assumed negation — lesson 1.4, Implication, Contrapositive and Contradiction, drew those first three streets. This chapter adds the three inductive residents: weak induction, strong induction, and the minimal-counterexample method. The census question, asked before every proof is written: WHAT DOES THE STEP NEED? If the step builds the next case from the previous one alone, weak wins. If it decomposes the case into smaller pieces at any distance, strong wins. If the assumed least offender manufactures a smaller offender, the descent wins. Choosing the costume before checking the step is how examination answers die.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The base block must be as wide as the reach-back',
      text: 'The priced mistake, once: a step that spends P(n − 4) cannot launch from a single base. The first four applications of such a step — n = 16, 17, 18, 19 — reach back to 12, 13, 14, 15, so all four must be proved before the step can run; the base block is FOUR wide because the reach-back is four. A block too narrow leaves the proof standing at a value the step cannot reach; a block too wide is legal but unlean. The law: count the distance the step travels back, and lay exactly that many bases, starting where the truth starts. The examination prices this as base-block identification — one of this chapter’s three costumes, run in section six.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the postage register                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Postage Register' },
    {
      kind: 'para',
      text: 'Here is the problem that pays for the whole lesson. A post office sells stamps in exactly two denominations: 4 cents and 5 cents. A postage value n is PAYABLE if it can be met exactly — a sum of 4s and 5s, no change given. Which values are payable? The engine has already taken the census: every value n ≥ 12 is payable, and below that exactly six values are not — the set {1, 2, 3, 6, 7, 11}, whose largest member, 11, is the FROBENIUS NUMBER of the pair (4, 5). The register idiom is the book’s own: payable or not, value by value, a census — and then a proof that the census is complete. The proof is the archetype of strong induction, its base block pinned and its step pinned too: 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5, and then n = (n − 4) + one more 4 for every n ≥ 16.',
    },
    {
      kind: 'derivation',
      title: 'The postage theorem, worked in full',
      statement: 'Claim: with 4-cent and 5-cent stamps, every postage n ≥ 12 is payable. The proof is strong induction on n, with a base block four wide and a step that reaches back four.',
      steps: [
        {
          label: 'Lay the base block',
          formula: '12 = 4{+}4{+}4, \\quad 13 = 4{+}4{+}5, \\quad 14 = 4{+}5{+}5, \\quad 15 = 5{+}5{+}5',
          explanation: 'Four consecutive values, each paid explicitly: three 4s; the 4-4-5 blend; the 4-5-5 blend; three 5s. Every base is an exhibited payment — no reasoning, just stamps.',
        },
        {
          label: 'State the strong hypothesis',
          formula: '12 \\le t \\le k \\;\\Longrightarrow\\; t \\text{ payable}',
          explanation: 'Standing at k, we assume payability for every value t from 12 up to k — the whole fallen run of dominoes, not just the last one.',
        },
        {
          label: 'Run the step for n ≥ 16',
          formula: 'n \\;=\\; (n - 4) \\;{+}\\; 4',
          explanation: 'For n ≥ 16 the reach-back n − 4 satisfies 12 ≤ n − 4 < n, so the strong hypothesis pays n − 4 exactly. Add one more 4-cent stamp: a payment of n − 4 plus a single 4 is a payment of n.',
        },
        {
          label: 'Check the first four landings',
          formula: '16 = 12 + 4, \\;\\; 17 = 13 + 4, \\;\\; 18 = 14 + 4, \\;\\; 19 = 15 + 4',
          explanation: 'The step’s first four applications land exactly on the four bases — which is why the block had to be four wide. From 16 on, every new value is an earlier payable plus a 4.',
        },
        {
          label: 'Conclude by strong induction',
          formula: '\\forall\\, n \\ge 12: \\; n \\;\\text{payable}',
          explanation: 'Base block plus strong step: the fallen run grows by one at a time, and no value from 12 upward can escape it. The census is proved complete.',
        },
      ],
      result: 'Every postage n ≥ 12 is payable with 4s and 5s: the block 12–15 paid in stamps, then n = (n − 4) + 4 for every n ≥ 16 — strong induction, reach-back four, block four wide.',
    },
    {
      kind: 'figure',
      caption: 'The postage proof, drawn from its own arithmetic. Top, the base block: four panels, each an exhibited payment — 12 = 4+4+4 (three teal 4-stamps), 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5 (three amber 5-stamps) — four consecutive values, because the step reaches back exactly four seats. Below, the step itself for every n ≥ 16: pay n − 4 first (it is at least 12, so the strong hypothesis has already paid it), then add one more 4-cent stamp — the old payment plus one stamp is a payment of n, and the arrow runs on forever. The check line runs the first four landings — 16 = 12+4, 17 = 13+4, 18 = 14+4, 19 = 15+4 — every one landing on a base, which is precisely why the block had to be four wide.',
      svg: dm302F2(
        'The postage base block 12, 13, 14 and 15 paid in 4- and 5-cent stamps, and the step that pays n by paying n minus 4 first and adding one more 4',
        'Four stamp panels: 12 as three 4-stamps, 13 as 4-4-5, 14 as 4-5-5, 15 as three 5-stamps, each with its sum verified. A red bracket marks the base block as four wide, as wide as the step’s reach-back. Below, the step diagram: pay n minus 4 first — at least 12, so already payable by the strong hypothesis — then add one more 4-cent stamp to reach n. A check line lists the first four landings 16 = 12+4, 17 = 13+4, 18 = 14+4, 19 = 15+4, and footnotes state the reach-back law and the promise that every value from 12 upward is payable.',
      ),
    },
    {
      kind: 'para',
      text: 'Pause on the two design decisions, because the examination prices both. WHY STRONG: at n = 16 the proof spends P(12) — the value four seats back, not the one just behind. A weak step that knows only P(15) is stuck: payability of 15 (which is 5+5+5) says nothing about 16, because the move that works reaches back to 12, and nothing else does. The strong hypothesis — everything from 12 up — hands the proof exactly the domino it needs. WHY FOUR WIDE: the step travels back exactly four seats, so the first four landings (16 → 12, 17 → 13, 18 → 14, 19 → 15) must be guaranteed before the machine starts. Four of reach-back, four bases: the warning callout’s law, now paid for in stamps. Figure F2 drew both decisions; the number line below shows what they buy.',
    },
    {
      kind: 'figure',
      caption: 'The not-payable census on the number line. Each value from 0 to 16 is a dot: green with its payment written above when payable, red when not — and the six red dots are exactly {1, 2, 3, 6, 7, 11}: the values below both stamps (1, 2, 3), the middle failures (6, 7), and the wall itself (11, whose subtractions 11 − 4 = 7 and 11 − 5 = 6 both land on red). The bold red wall between 11 and 12 is the Frobenius number — 11 = 4·5 − 4 − 5, the largest unpayable value — and the green band from 12 onward carries the theorem’s promise: every n ≥ 12 payable, the block 12–15 plus the step n = (n − 4) + 4. Sylvester’s count closes the register: (4−1)(5−1)/2 = 6 unpayable values, and six there are.',
      svg: dm302F3(
        'The not-payable number line: 1, 2, 3, 6, 7 and 11 in red, the payable values in green with their payments shown, and the Frobenius wall standing between 11 and 12',
        'A number line from 0 to 16. Green dots at 4, 5, 8, 9, 10, 12, 13, 14, 15 and 16 carry their payments written above: 4, 5, 4+4, 4+5, 5+5, 4+4+4, 4+4+5, 4+5+5, 5+5+5 and 12+4. Red dots sit at 1, 2, 3, 6, 7 and 11, labelled as the unpayable set. A bold red wall stands between 11 and 12, labelled the Frobenius wall at 11 = 4·5 − 4 − 5, the largest unpayable value. A green band above 12 and beyond reads every n at least 12 payable. Footnotes give the register reading and Sylvester’s count of six unpayable values.',
      ),
    },
    {
      kind: 'para',
      text: 'Below the wall, the census runs value by value, and every rejection has a reason. The values 1, 2 and 3 sit below both stamps — no sum of 4s and 5s can reach them. Then 4 and 5 are paid by the stamps themselves, and 6, 7 fail the subtraction test: 6 − 4 = 2 and 6 − 5 = 1, both unpayable; 7 − 4 = 3 and 7 − 5 = 2, both unpayable — no earlier payable to build on, so no payment. The run 8 = 4+4, 9 = 4+5, 10 = 5+5 clears the middle, and then 11 fails the same test: 11 − 4 = 7 and 11 − 5 = 6, both unpayable. That is the wall — and the table registers all of it, the payable with their payments, the unpayable with their failing subtractions.',
    },
    {
      kind: 'table',
      caption: 'The postage register, value by value from 1 to 16 — the payable with their exhibited payments, the unpayable with the subtraction test that fails them. The wall stands at 11: it is the LARGEST unpayable value, because the base block 12–15 and the step n = (n − 4) + 4 cover every value beyond it. Six rejections in all — {1, 2, 3, 6, 7, 11} — the set whose count the Sylvester formula prices at (4−1)(5−1)/2 = 6.',
      head: ['n', 'payable?', 'the payment, or the reason it fails'],
      rows: [
        ['1', 'no', 'below both stamps — the smallest stamp is 4'],
        ['2', 'no', 'below both stamps'],
        ['3', 'no', 'below both stamps'],
        ['4', 'yes', '4'],
        ['5', 'yes', '5'],
        ['6', 'no', '6 − 4 = 2 and 6 − 5 = 1 — both unpayable'],
        ['7', 'no', '7 − 4 = 3 and 7 − 5 = 2 — both unpayable'],
        ['8', 'yes', '4 + 4'],
        ['9', 'yes', '4 + 5'],
        ['10', 'yes', '5 + 5'],
        ['11', 'no', '11 − 4 = 7 and 11 − 5 = 6 — both unpayable: the wall'],
        ['12', 'yes', '4 + 4 + 4 — the base block begins'],
        ['13', 'yes', '4 + 4 + 5'],
        ['14', 'yes', '4 + 5 + 5'],
        ['15', 'yes', '5 + 5 + 5 — the base block ends'],
        ['16', 'yes', '12 + 4 — the step’s first rung'],
      ],
    },
    {
      kind: 'para',
      text: 'The wall at 11 has a name and a formula. For two stamps of coprime values a and b — sharing no common factor, as 4 and 5 do not — the largest unpayable value is the FROBENIUS NUMBER of the pair, and the two-stamp formula is classical: g(a, b) = ab − a − b. The witnesses: g(4, 5) = 20 − 9 = 11, and for the pair (3, 5), g(3, 5) = 15 − 8 = 7 — with 3s and 5s the unpayable register is {1, 2, 4, 7} and the wall stands at 7, as the L6 exercises verify case by case. Even the COUNT of unpayable values has a closed form, Sylvester’s: (a−1)(b−1)/2 of them — for (4, 5) that is 3·4/2 = 6, and the register indeed lists six: 1, 2, 3, 6, 7, 11.',
    },
    {
      kind: 'equation',
      latex: 'g(a, b) \\;=\\; ab - a - b \\qquad (\\gcd(a, b) = 1) \\tag{3.3}',
      note: 'The two-stamp Frobenius formula, on coprime denominations. Witnesses: g(4, 5) = 4·5 − 4 − 5 = 11, and g(3, 5) = 3·5 − 3 − 5 = 7. Every value ABOVE g is payable — for (4, 5) that is the theorem just proved; the L6 exercises build the general argument on the small cases.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Frobenius, Sylvester, and the coin problem',
      text: 'Ferdinand Georg Frobenius posed the general question in the late nineteenth century — given denominations with no common factor, which totals can be met exactly? — and his name stuck to the largest impossible total. The two-denomination answer, ab − a − b, was pinned by James Joseph Sylvester in 1884, along with the count (a−1)(b−1)/2 of impossible totals. The postage costume is younger: stamp problems entered the literature in the twentieth century, and the register this lesson keeps — payable, unpayable, wall — is the book’s own idiom for it. For three or more denominations no closed formula is known: the general problem is genuinely hard, a research register, and NP-hard in its full generality — a fact the CS shelf’s algorithms books treat with respect.',
    },
    /* -------------------------------------------------------------- */
    /* 3. well-ordering, the anchor                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Well-Ordering, the Anchor' },
    {
      kind: 'para',
      text: 'Under every induction, quietly, stands an order principle. THE WELL-ORDERING PRINCIPLE: every nonempty set of nonnegative integers has a least element. Not “an infimum” and not “a lower bound” — a MEMBER, sitting inside the set, smaller than every other member of the set. The contrast is the whole content. The integers have no least element — subtract 1 forever. The rationals between 0 and 1 have no least element — halve forever. The reals are ordered and complete, but Real Analysis’s least-upper-bound property anchors suprema, not minima of arbitrary subsets; the open interval from 0 to 1 has an infimum, 0, that it does not contain. The nonnegative integers are different: any nonempty collection of them, however scattered, must contain its own floor. That is the anchor.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The well-ordering principle',
      text: 'Every nonempty set S of nonnegative integers has a least element: ∅ ≠ S ⊆ ℕ₀ implies there exists m ∈ S with m ≤ s for every s ∈ S. Thus the integers fail the principle (no least integer), and so do the rationals in (0, 1) (no least positive rational); the nonnegatives obey it. From this principle — and not from any property of the reals — induction draws its force: a proof that climbs from small to large is quietly spending the guarantee that IF anything fails, something fails FIRST.',
    },
    {
      kind: 'equation',
      latex: '\\varnothing \\ne S \\subseteq \\mathbb{N}_0 \\;\\Longrightarrow\\; \\exists\\, m \\in S: \\; m \\le s \\;\\; \\text{for all } s \\in S \\tag{3.4}',
      note: 'Read it as a machine for finding floors: any nonempty set of nonnegative integers — the set of counterexamples, the set of unpayable values, the set of denominators — has a least member. The minimal-counterexample method is this machine aimed at a proof.',
    },
    {
      kind: 'para',
      text: 'The bridge to induction runs both ways, and both directions deserve a walk. Read downward: if a strong-induction proof could fail, the failures would form a nonempty set, and the set would have a least member — but the least member is exactly the case the strong step most easily handles, since everything below it is already true. Read upward is subtler: strong induction can prove well-ordering itself, by an argument whose shape you should meet once in full. The derivation runs both directions; its result is the chapter’s quiet theorem — the two principles are one engine in two costumes.',
    },
    {
      kind: 'derivation',
      title: 'The two-way bridge: strong induction if and only if well-ordering',
      statement: 'Claim: over the nonnegative integers, the strong-induction principle and the well-ordering principle are equivalent — each derives the other.',
      steps: [
        {
          label: 'Well-ordering gives strong induction',
          formula: 'S = \\{\\, n \\ge 1 : \\neg P(n) \\,\\} \\text{ nonempty} \\;\\Longrightarrow\\; \\text{a least } m \\in S',
          explanation: 'Suppose the base block and the strong step both hold, yet some value fails P. The set S of failures is a nonempty set of positive integers, so by well-ordering it has a least element m. The base block proves P on its values, so m lies past the block — which means every value t below m, from the block upward, satisfies P. That is exactly the strong hypothesis standing at m − 1; the strong step forces P(m), contradicting m ∈ S. So S is empty: P holds everywhere.',
        },
        {
          label: 'Strong induction gives well-ordering',
          formula: 'Q(n):\\; n \\in S \\implies S \\text{ has a least element}',
          explanation: 'Let S be any set of nonnegative integers; prove Q(n) by strong induction. Base Q(0): if 0 lies in S, then 0 is least, for nothing nonnegative is smaller. Step: assume Q(t) for all t below n. If n is not in S, Q(n) holds with nothing to prove. If n lies in S, then either some t below n lies in S — and Q(t) supplies a least element of S — or none does, and n itself is least. So Q(n) holds for every n.',
        },
        {
          label: 'Close the argument',
          formula: 'S \\ne \\varnothing \\;\\Longrightarrow\\; \\text{take } n_0 \\in S: \\; Q(n_0) \\text{ returns a least element}',
          explanation: 'Since S is nonempty, pick any member; the statement Q, now proved for every n, hands back a least element of S. Well-ordering holds.',
        },
      ],
      result: 'Strong induction and well-ordering are equivalent: induction is the principle run forward (build up from the block), the descent is the principle run downward (no least offender can stand) — one engine, two costumes.',
    },
    {
      kind: 'para',
      text: 'The downward costume deserves its own name, because it is the method the examinations least expect and the research register most uses. THE MINIMAL-COUNTEREXAMPLE METHOD: to prove that every n satisfies P, assume the contrary — that some n fails. The set of failures is a nonempty set of nonnegative integers, so by well-ordering it has a LEAST member m. Everything below m satisfies P. Now build: either the same reasoning that powers the step produces P(m) after all — contradicting m’s membership — or it produces a failure STRICTLY SMALLER than m, contradicting m’s minimality. Either way the assumption dies, and no counterexample exists. The method is the strong-induction step re-cast, with the least offender in the leading role; the next section’s √2 proof runs it in its purest form, and the L6 exercise runs it on the Fundamental Theorem of Arithmetic.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The anchor, named',
      text: 'This lesson’s title calls well-ordering the ANCHOR, and the metaphor is exact: induction climbs, but something must hold the ladder at the bottom. The base block is the visible anchor of a proof; well-ordering is the invisible one — the guarantee that IF anything fails, something fails FIRST, and the first failure is the most exposed offender, with every smaller case already true. The census of section five lists the minimal-counterexample method as its sixth row for this reason: it wins exactly when the least offender is easier to corner than the general case. It is also, quietly, the mathematics behind every termination argument ever written — the guarantee that a strictly decreasing chain of sizes cannot run forever.',
    },
    {
      kind: 'para',
      text: 'The descent has a classical name: INFINITE DESCENT, Fermat’s method. Prove that any solution spawns a strictly smaller one; conclude that an infinite strictly descending chain of positive integers would exist; observe that well-ordering forbids it. The register idiom: the ladder cannot go down forever. Two honest notes belong here, both carried forward from earlier lessons. Lesson 3.1 kept the Collatz recursion with its no-termination-proof note: to prove that every starting value reaches 1 would be to exhibit, for every run, a measure that strictly decreases — and no such measure is known; the Collatz ladder is the most famous unsolved descent in mathematics. And the CS shelf’s verification books run the same engine on programs: a termination argument is a well-founded measure that no execution can decrease forever, and lesson 3.3 will use exactly that — the interval length in binary search — to prove that the search halts. The anchor is not decoration; it is what turns “this loop stops” into a theorem.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the classic witnesses                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Classic Witnesses' },
    {
      kind: 'para',
      text: 'Four witnesses take the stand in this section, one for each costume the census cares about. The first-n-odds law appears twice — in the weak costume and by direct pairing — because a theorem proved two ways is understood two ways. The Fundamental Theorem of Arithmetic’s existence half is the strong costume’s classic. The polygon triangulation is the direct count, dressed as a law. And the √2 descent is the sixth costume, Fermat’s own. Every number was pinned by the engine before the prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },
    {
      kind: 'para',
      text: 'The law: the sum of the first n odd numbers is n². In symbols, 1 + 3 + 5 + ⋯ + (2n−1) = n². The odd numbers themselves are old friends: lesson 3.1 generated them with the set recursion “1 ∈ S; if k ∈ S then k+2 ∈ S”, producing the register 1, 3, 5, 7, 9, 11 — a structural definition, defining WHAT each member is. This law is the proving engine’s reply: a statement about the SUM of the first n members of that structurally defined set, holding for every n at once. The stations: at n = 5 the sum is 1+3+5+7+9 = 25 = 5², and at n = 10 it is 1+3+5+⋯+19 = 100 = 10² — both engine-checked, both worth carrying as witnesses.',
    },
    {
      kind: 'equation',
      latex: '1 + 3 + 5 + \\cdots + (2n - 1) \\;=\\; n^2 \\tag{3.5}',
      note: 'The first-n-odds law. Stations: n = 5 gives 25 = 5², n = 10 gives 100 = 10². The picture: each new L-shape of 2n+1 cells grows an n×n square into an (n+1)×(n+1) square — Figure F4.',
    },
    {
      kind: 'derivation',
      title: 'The odds law, first costume: weak induction',
      statement: 'Claim: 1 + 3 + 5 + ⋯ + (2n−1) = n² for every n ≥ 1. The step adds one odd and moves one index — the telescoping shape — so the weak costume fits.',
      steps: [
        {
          label: 'Prove the base',
          formula: 'n = 1: \\;\\; 1 = 1^2',
          explanation: 'The first odd is 1 and the first square is 1: the run begins. The station n = 5 will read 1+3+5+7+9 = 25 = 5²; the base is where the ladder is bolted, not where the view is best.',
        },
        {
          label: 'Assume the single predecessor',
          formula: '1 + 3 + \\cdots + (2k-1) = k^2',
          explanation: 'The weak hypothesis: only the k-th case is carried. Nothing about k − 1, nothing about k − 2 — the telescoping shape promises that the previous case is all the step will spend.',
        },
        {
          label: 'Add the next odd',
          formula: 'k^2 + (2k + 1) = (k + 1)^2',
          explanation: 'The next odd after 2k−1 is 2k+1. Adding it to the assumed sum gives k² + 2k + 1, which factors as the next square. This identity IS the telescoping step — and it is also the L-shape of Figure F4: 2k+1 new cells grow a k×k square into a (k+1)×(k+1) one.',
        },
        {
          label: 'Conclude by weak induction',
          formula: '\\forall n \\ge 1: \\; 1 + 3 + \\cdots + (2n-1) = n^2',
          explanation: 'Base plus single-reach step: the whole register falls. Check the stations: n = 5 gives 25 = 5², n = 10 gives 100 = 10².',
        },
      ],
      result: '1+3+5+⋯+(2n−1) = n² for all n ≥ 1 — weak induction suffices: the step spends only the predecessor, and k² + 2k + 1 = (k+1)² is the whole engine.',
    },
    {
      kind: 'equation',
      latex: 'k^2 + (2k + 1) \\;=\\; (k+1)^2 \\tag{3.6}',
      note: 'The telescoping step itself: add the odd 2k+1 to k² and the next square arrives. As a picture, the added cells form the L-shape of side 2k+1 — every square is the previous square plus an L. This identity is why the weak costume wins here.',
    },
    {
      kind: 'figure',
      caption: 'The odds staircase, drawn cell by cell. The 5×5 grid is banded: the first cell is the 1; each L-shaped band around it adds the next odd — +3 grows the square to 2×2, +5 to 3×3, +7 to 4×4, +9 to 5×5 — and the running ledger reads the same story in symbols: 1 = 1², 1+3 = 4 = 2², 1+3+5 = 9 = 3², 1+3+5+7 = 16 = 4², 1+3+5+7+9 = 25 = 5² — the engine-pinned witness. The panel beneath is the telescoping identity in the flesh: (n+1)² − n² = 2n+1, the differences 25 − 16 = 9, 16 − 9 = 7, 9 − 4 = 5, 4 − 1 = 3, 1 − 0 = 1 being the odds themselves, read downward — exactly the step k² + 2k + 1 = (k+1)² that the weak induction runs.',
      svg: dm302F4(
        'The first-n-odds staircase: the nested L-shapes 1, 3, 5, 7 and 9 build the 5×5 square, so 1+3+5+7+9 = 25 = 5²',
        'A five by five grid with nested L-shaped bands colored faint, teal, green, amber and orange from the inner corner outward, with a legend reading plus 1 the first cell, plus 3 the L to 2 by 2, plus 5 the L to 3 by 3, plus 7 the L to 4 by 4, plus 9 the L to 5 by 5. A ledger column lists the running sums 1 = 1 squared, 1+3 = 4, 1+3+5 = 9, 1+3+5+7 = 16 and 1+3+5+7+9 = 25, then notes the next L adds 11 to reach 36. A panel states the telescoping identity (n+1)² − n² = 2n+1 with the differences 9, 7, 5, 3, 1 listed. Footnotes give the stations 25 = 5² and 100 = 10² and note that the weak costume wins because each row is the previous row plus one L.',
      ),
    },
    {
      kind: 'para',
      text: 'The second costume is direct — no induction at all — and it is the move attributed to the schoolboy Gauss (the cousin of the Gauss formula 1+2+⋯+n = n(n+1)/2 that Algorithms as Objects priced on S(100) = 5050 and lesson 3.1 met again in the recursive sum). Write the sum twice, once forward and once backward: S = 1 + 3 + ⋯ + (2n−1), and beneath it S = (2n−1) + (2n−3) + ⋯ + 1. Add the two lines column by column: the first column gives 1 + (2n−1) = 2n; the second gives 3 + (2n−3) = 2n; and every column does the same, because the i-th odd from the front plus the i-th odd from the back is (2i−1) + (2n−2i+1) = 2n — a constant. n columns of 2n each: 2S = n·2n = 2n², so S = n². The pairing is the direct costume at its best — symmetric, calculator-free, three lines. The census registers BOTH proofs, because the telescoping step teaches the induction engine, the pairing teaches the algebra engine, and the examination has been known to ask for either by name.',
    },
    /* ------------------------------------------------------------ */
    /* 4a. the FTA existence — the strong costume’s classic          */
    /* ------------------------------------------------------------ */
    {
      kind: 'para',
      text: 'The second witness is the existence half of the Fundamental Theorem of Arithmetic: every integer n ≥ 2 is a product of primes. (The FULL theorem adds uniqueness — up to order, the factorization is THE factorization — which needs the divisibility machinery of the next chapter; this lesson proves existence, honestly labelled.) The strong costume is forced here, and the reason is structural: when n is composite it decomposes as n = a·b with BOTH factors smaller — but at unpredictable distances. The tree for 30 runs 30 = 2·15 and then 15 = 3·5: from 30 the proof jumps to 2 (twenty-eight seats back) and to 15 (fifteen seats back), not to 29. A step that can reach back ANY distance needs the strong hypothesis — every smaller case available — or, equivalently, the least-counterexample descent of the L6 exercise.',
    },
    {
      kind: 'derivation',
      title: 'The FTA existence, strong costume',
      statement: 'Claim: every integer n ≥ 2 factors into primes. Strong induction on n, with the step splitting composites into smaller factors and the strong hypothesis covering wherever they land.',
      steps: [
        {
          label: 'Prove the base',
          formula: 'n = 2: \\;\\; 2 \\text{ is prime}',
          explanation: 'A prime is its own one-factor factorization. The ladder bolts at 2 — the least integer in scope.',
        },
        {
          label: 'State the strong hypothesis',
          formula: '2 \\le t < n \\implies t = p_1 p_2 \\cdots p_r \\;\\; \\text{(all prime)}',
          explanation: 'Standing at n, assume every integer from 2 up to n − 1 factors into primes — the whole fallen run, because the decomposition about to happen lands at unpredictable distances.',
        },
        {
          label: 'Split n',
          formula: 'n \\text{ prime, or } n = a \\cdot b, \\;\\; 1 < a, b < n',
          explanation: 'If n is prime, it is its own factorization. Otherwise n is composite, and there are integers a, b with n = a·b and 1 < a, b < n — both at least 2 (so in scope) and less than n (so covered by the hypothesis).',
        },
        {
          label: 'Factor both pieces and multiply',
          formula: 'a = p_1 \\cdots p_r, \\; b = q_1 \\cdots q_s \\;\\Longrightarrow\\; n = p_1 \\cdots p_r\\, q_1 \\cdots q_s',
          explanation: 'The hypothesis factors a and b; concatenating the two lists factors n. The two-step witness: 30 = 2·15 (2 prime, 15 composite), then 15 = 3·5 — so 30 = 2·3·5.',
        },
        {
          label: 'Conclude by strong induction',
          formula: '\\forall\\, n \\ge 2: \\; n \\text{ factors into primes}',
          explanation: 'Base 2 plus a step that reaches back as far as the split sends it: the theorem holds for every n ≥ 2. The sibling witnesses: 60 = 2²·3·5, 360 = 2³·3²·5, and 97 — prime, no divisor from 2 to 96, its own factorization.',
        },
      ],
      result: 'Every n ≥ 2 is a product of primes — witnessed 30 = 2·15 → 15 = 3·5 → 30 = 2·3·5; 60 = 2²·3·5; 360 = 2³·3²·5; 97 prime, its own one-leaf factorization.',
    },
    {
      kind: 'figure',
      caption: 'The FTA decomposition tree, drawn from the two-step witness. The composite root 30 (orange panel) splits as 30 = 2·15 — step one — and 15 splits again as 15 = 3·5 — step two; the prime leaves 2, 3 and 5 carry teal rings, and multiplying the leaves returns 30 = 2·3·5. Beside it, the sibling witnesses: 60 = 2²·3·5, the tree 60 → 2·30 → 2·2·15 → 2·2·3·5 with four leaves collected; 360 = 2³·3²·5, six leaves; and 97, tested against every divisor from 2 to 96 and divisible by none — prime, its own one-leaf factorization. Every split lands on strictly smaller nodes — from 30 the proof reaches back to 2 and to 15, not to 29 — and that is precisely why the costume is strong.',
      svg: dm302F5(
        'The FTA decomposition tree: 30 = 2·15 then 15 = 3·5, with the witnesses 60 = 2²·3·5, 360 = 2³·3²·5 and 97 prime',
        'Left, a tree: the root 30 splits into the prime leaf 2 and the composite 15; 15 splits into the prime leaves 3 and 5; the leaves multiply to 30 = 2·3·5. Right, three panels: 60 = 2²·3·5 with its tree 60 to 2·30 to 2·2·15 to 2·2·3·5; 360 = 2³·3²·5 with its six-leaf tree; and 97, prime with no divisor from 2 to 96, its own one-leaf factorization. Footnotes state that every split lands on strictly smaller nodes and that well-foundedness guarantees every branch terminates at prime leaves.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Why the FTA step cannot wear the weak costume',
      text: 'The priced temptation: “induction is induction — assume P(n−1) and push.” The FTA step cannot push from n − 1, because factorization has no use for it. Decomposing 30 uses 2 and 15; the predecessor 29 is prime and contributes nothing. The step’s reach-back is dictated by the DECOMPOSITION, and decompositions land where they land — two seats back, fifteen, twenty-eight. Strong induction exists precisely for proofs whose steps reach back unpredictably far; the weak costume fits only the telescoping chains, like the odds law, whose every step spends exactly the predecessor. The census question — what does the step spend? — answers itself here: everything below.',
    },

    /* ------------------------------------------------------------ */
    /* 4b. the polygon triangulation — the direct count               */
    /* ------------------------------------------------------------ */
    {
      kind: 'para',
      text: 'The third witness is geometric, and it arrives with a law the examination loves. A convex n-gon — pentagon at n = 5, decagon at n = 10 — can be cut into triangles by diagonals drawn from a single vertex, and the count of those triangles is n − 2: from one vertex draw the n − 3 diagonals to every non-adjacent vertex, and each diagonal opens one more triangle. The pentagon: 5 − 3 = 2 diagonals, 5 − 2 = 3 triangles. The decagon: 10 − 3 = 7 diagonals, 10 − 2 = 8 triangles. Once the dissection is drawn, the interior angles add triangle by triangle — each triangle contributes 180°, none overlaps, nothing is left over — so the interior-angle law reads (n − 2)·180°: the pentagon 3·180° = 540°, the decagon 8·180° = 1440°. (An induction proves the same law by ear-clipping — remove a triangle, note that an (n−1)-gon remains, repeat — a weak reach-back of one; the fan is the direct costume, and the census prefers to exhibit it.)',
    },
    {
      kind: 'equation',
      latex: '(n - 2) \\cdot 180^\\circ \\tag{3.7}',
      note: 'The interior-angle law, read off the fan: n − 2 triangles, 180° each. The pentagon: 3·180° = 540°; the decagon: 8·180° = 1440°. A regular pentagon’s angles run 108° each; a regular decagon’s, 144° — the same totals, shared evenly.',
    },
    {
      kind: 'figure',
      caption: 'The fan triangulation, drawn from computed vertices. Left, the pentagon: the 2 red diagonals from the top vertex open 3 triangles (tinted faint, teal and amber), and the interior sum is 3·180° = 540°. Right, the decagon: 7 red diagonals from the top vertex open 8 triangles, interior sum 8·180° = 1440°. The fan is the direct costume’s exhibit — all n − 2 triangles built in one chain from one vertex, n − 3 diagonals each opening one triangle — and the footnote registers the even division: a regular pentagon’s angles run 108° each, a regular decagon’s 144°, the same totals shared round the polygon.',
      svg: dm302F6(
        'The fan triangulation: the pentagon cut into 3 triangles by 2 diagonals from one vertex, the decagon into 8 by 7',
        'Two regular polygons drawn from computed vertices. A pentagon with two red diagonals from the top vertex, cutting it into three tinted triangles, labelled the pentagon: 5 minus 2 equals 3 triangles, interior 3 times 180 equals 540 degrees. A decagon with seven red diagonals from the top vertex, cutting it into eight tinted triangles, labelled the decagon: 10 minus 2 equals 8 triangles, interior 8 times 180 equals 1440 degrees. Footnotes give the regular per-vertex angles 108 and 144 degrees and note that the fan is the direct costume while counting triangulations belongs to Combinatorics.',
      ),
    },
    {
      kind: 'para',
      text: 'A research-flavoured aside, registered for later: the fan is one way to triangulate, but not the only one. A pentagon triangulates in exactly 5 ways; a decagon in 1430; and the number of triangulations of a convex n-gon is the Catalan number C(n−2) — the Combinatorics shelf’s favourite register. This lesson needs only existence, and the fan exhibits it in one chain; but the counting question is a whole street over, and the curious reader now knows its address.',
    },

    /* ------------------------------------------------------------ */
    /* 4c. the √2 descent — the sixth costume, Fermat’s own           */
    /* ------------------------------------------------------------ */
    {
      kind: 'para',
      text: 'The fourth witness is lesson 1.4’s own proof, re-run in the descent costume. In Implication, Contrapositive and Contradiction, √2 was proved irrational by contradiction: assume √2 = a/b in lowest terms, deduce that both a and b are even, and the fraction was never in lowest terms at all. The value was located between honest fractions — 1.4² = 1.96 below 2 and 1.5² = 2.25 above it, so 1.4 < √2 < 1.5 — and to seven decimal places √2 = 1.4142136. The descent costume reorganizes the same theorem: instead of halving the pair once, it exhibits a MACHINE that, from any representation, manufactures a strictly smaller one — and must do so forever. Well-ordering forbids forever.',
    },
    {
      kind: 'derivation',
      title: 'The √2 descent, sixth costume',
      statement: 'Claim: √2 is not a ratio of integers. Suppose √2 = a/b with b ≥ 1; the descent builds an endless chain of representations with strictly shrinking positive denominators — which well-ordering forbids.',
      steps: [
        {
          label: 'Fix the bounds',
          formula: 'b < a < 2b',
          explanation: 'From 1 < √2 < 2 (since 1 < 2 < 4): dividing a/b through, the numerator sits strictly between the denominator and its double. These bounds are what keep the new pair positive.',
        },
        {
          label: 'Build the smaller pair',
          formula: '\\sqrt{2} = \\frac{2b - a}{a - b}',
          explanation: 'Cross-multiply to check: b(2b − a) = a(a − b) rearranges to 2b² = a², which is exactly the assumption √2 = a/b, squared. The new numerator 2b − a is positive (a < 2b); the new denominator a − b is positive (a > b).',
        },
        {
          label: 'Watch the denominator shrink',
          formula: '0 \\;<\\; a - b \\;<\\; b',
          explanation: 'The new denominator is a positive integer strictly smaller than b. Run the machine again on the new pair and the denominator shrinks again: b > b₁ > b₂ > ⋯ — an infinite strictly descending chain of positive integers.',
        },
        {
          label: 'Land on the anchor',
          formula: '\\{\\, b, b_1, b_2, \\ldots \\,\\} \\text{ nonempty} \\implies \\text{a least denominator exists}',
          explanation: 'By well-ordering the set of denominators in the chain has a least member — but the machine always produces a smaller one. The chain cannot exist, and neither can the original representation. Contradiction: √2 is irrational.',
        },
        {
          label: 'Echo the 1.4 register',
          formula: '\\tfrac{7}{5} \\to \\tfrac{3}{2} \\to \\tfrac{1}{1}',
          explanation: 'Run the machine on the honest approximation 7/5 = 1.4 — the very 1.4 of lesson 1.4: the new pair is (2·5 − 7)/(7 − 5) = 3/2 = 1.5, then (2·2 − 3)/(3 − 2) = 1/1 — denominators 5, 2, 1, and the machine demands a rung below 1. Had 7/5 equalled √2, every rung would have to equal √2 as well, and the ladder could never stop descending.',
        },
      ],
      result: '√2 is irrational — any representation spawns one with a strictly smaller denominator, forever; well-ordering forbids the forever. And √2 = 1.4142136 to seven decimals, living between 1.4 and 1.5.',
    },
    {
      kind: 'equation',
      latex: '\\sqrt{2} = \\frac{a}{b} \\;\\Longrightarrow\\; \\sqrt{2} = \\frac{2b - a}{a - b}, \\qquad 0 < a - b < b \\tag{3.8}',
      note: 'The descent step: a valid representation spawns another with a strictly smaller positive denominator — cross-multiplying returns 2b² = a², the assumption squared. Iterated, the denominators form b > b₁ > b₂ > ⋯, an infinite strictly descending chain of positive integers, which well-ordering forbids.',
    },
    {
      kind: 'figure',
      caption: 'The descent ladder. Left, the machine in four lines: the assumption √2 = a/b; the bounds b < a < 2b (from 1 < √2 < 2); the new pair (2b − a)/(a − b), verified by cross-multiplication; and the shrink 0 < a − b < b — every rung lands on a strictly smaller positive denominator. Right, the ladder itself: rung after rung the machine must run, the chain of denominators descending b > b₁ > b₂ > ⋯ — until it meets the green floor, well-ordering, which forbids any infinite descending chain of positive integers. The hunted value: √2 = 1.4142136 to seven decimals, living between 7/5 = 1.4 and 3/2 = 1.5 — the very pair of lesson 1.4’s register — and the echo runs it cold: on 7/5 the machine returns 3/2, then 1/1, then demands a rung below 1, which the floor forbids.',
      svg: dm302F7(
        'The descent ladder: the √2 least-denominator machine, each rung a smaller positive denominator, landing on the well-ordering floor',
        'Left, a panel with the assumption root 2 = a over b, the bounds b below a below 2b from 1 below root 2 below 2, the machine formula root 2 = (2b − a)/(a − b) with its cross-multiplication check, and the shrink 0 below a − b below b; at the bottom, root 2 = 1.4142136 to seven decimals, between 7/5 = 1.4 and 3/2 = 1.5. Right, a ladder of four rungs labelled with the pairs and their shrinking denominators, red arrows between rungs, ending on a bold green floor labelled well-ordering: no infinite descending chain of positive integers. Footnotes run the echo on 7/5 = 1.4: the machine returns 3/2 then 1/1, denominators 5, 2, 1, then demands a rung below 1.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Fermat’s ladder',
      text: 'Pierre de Fermat prized the method of infinite descent above nearly all his tools, and the √2 argument is its oldest ancestor — the Pythagoreans knew the shape of it twenty-four centuries ago (the tradition credits Hippasus, unhappily). The reorganization matters more than the age: 1.4’s contradiction costume corners the fraction ONCE (“both even — but lowest terms”), while the descent costume exhibits the machine that would have to run forever. Same theorem, two census rows — contradiction (row three) and minimal counterexample (row six) — and a proof that runs in both is understood twice.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the proof census                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Proof Census' },
    {
      kind: 'para',
      text: 'The census assembles. Six residents, six streets, and — this is the examinable point — a deterministic way to choose between them. The table below is the lesson’s centre of gravity: each row a method, each row’s second column the winning condition, each row’s third column this chapter’s own witness. Lesson 1.4 built the first three streets; this chapter built the last three; the census is where the whole register is read at once.',
    },
    {
      kind: 'table',
      caption: 'The proof census — the lesson’s centre of gravity. Read a row by its winning condition: the method earns its place when the shape of the step matches the condition, and the witness column proves the match is real — every witness in this chapter’s register was proved in the costume the table assigns it. The census is not a ranking; no row outranks another. It is a street directory, and the examiner’s favourite question — “which method?” — is answered by the second column alone.',
      head: ['the method', 'when it wins', 'this chapter’s witness'],
      rows: [
        ['direct', 'the object builds in one forward chain', 'the fan triangulation: n − 2 triangles, counted in a pass (section iv)'],
        ['contrapositive', 'the implication resists forward and flows reversed', 'if n² is even then n is even — 1.4’s register'],
        ['contradiction', 'the negation is concrete and short-lived', '√2 irrational: the both-even pair dies at lowest terms (1.4)'],
        ['weak induction', 'the step spends only the previous case', 'the first-n-odds law: k² + 2k + 1 = (k+1)²'],
        ['strong induction', 'the step decomposes into smaller cases, at any distance', 'the postage register n = (n − 4) + 4; the FTA existence 30 = 2·15'],
        ['minimal counterexample', 'the least offender breaks its own minimality', 'the √2 descent ladder; the FTA by least offender (L6)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The proof census as a table-figure: six method rows, each carrying its winning condition and its witness from this chapter’s register. Direct wins when the object builds in one forward chain — the fan triangulation is the exhibit. Contrapositive wins when the implication resists forward and flows reversed — 1.4’s even-square register. Contradiction wins when the negation is concrete and short-lived — the both-even pair dying at lowest terms. Weak induction wins when the step spends only the previous case — the odds law’s telescoping. Strong induction wins when the step decomposes n into smaller pieces — the postage step and the FTA split. The minimal counterexample wins when the least offender breaks its own minimality — the √2 ladder and the L6 descent. The footnote is the census law itself: THE STEP CHOOSES THE COSTUME.',
      svg: dm302F8(
        'The proof census: six methods — direct, contrapositive, contradiction, weak induction, strong induction, minimal counterexample — with when each wins and this chapter’s witness',
        'A table of six colored rows. Direct: the object builds in one forward chain; witness the fan triangulation, n minus 2 triangles in a pass. Contrapositive: P implies Q resists, not-Q implies not-P flows; witness 1.4’s if n² is even then n is even. Contradiction: the negation is concrete and short-lived; witness root 2 irrational, the both-even pair dying at lowest terms. Weak induction: the step needs only the previous case; witness the odds law k² + 2k + 1 = (k+1)². Strong induction: the step decomposes n into smaller pieces; witness the postage register n = (n−4) + 4 and the FTA existence. Minimal counterexample: the least offender breaks its own minimality; witness the root 2 descent ladder and the FTA by least offender. A footnote states the census law: the step chooses the costume.',
      ),
    },
    {
      kind: 'para',
      text: 'How to choose, in census order. Ask first: does the statement BUILD forward, each piece from the last, with no negation needed? Direct wins — the fan count, the Gauss pairing. Is it an implication whose forward direction resists but whose reversal flows? Contrapositive — 1.4’s “if n² is even then n is even” runs backward as “if n is odd then n² is odd”, and the backward run is easy. Is the negation concrete and short-lived — a single object to corner? Contradiction — √2’s assumed fraction dies in three lines. Does the universal statement come with a step that spends only the predecessor? Weak induction — the odds law’s k² + 2k + 1 = (k+1)². Does the step DECOMPOSE its case into smaller ones at unpredictable distances? Strong induction — the postage register, the FTA existence. And is there a measure that any counterexample would have to shrink forever? The minimal counterexample and its descent — √2 again, the FTA by least offender. The method is never a matter of taste: the step’s shape chooses the costume.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census law',
      text: 'THE STEP CHOOSES THE COSTUME. Before writing line one of a proof, interrogate the step: what does it spend? If the answer is “the previous case only”, the weak schema; if “smaller cases at any distance”, the strong schema; if “the leastness of the least offender”, the descent; if “nothing — the object builds in one chain”, go direct. Examination distractors are wrong-costume answers — a strong-induction proof launched from one base, a weak step that quietly reaches back four, a descent that never exhibits the smaller offender. The census is the antidote: name what the step spends, and the method names itself.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'para',
      text: 'The register this lesson trains for is the chapter’s standard two-voiced one. The university discrete-mathematics course — the Rosen scope — asks for working fluency: state the strong schema, run the postage proof, prove the odds law both ways, exhibit factorization trees, read the census table. GATE CS asks the same mathematics in multiple-choice costume, and its distractors are engineered from exactly the errors this lesson has priced: the wall confused with the block, the reach-back miscounted, the costume mismatched to the step. The callout registers the three costumes; the illustrations run them; the exercises drill them at six levels — the L4 and L5 rows labelled exam-style in that register, never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) THE FROBENIUS ITEMS: with 4- and 5-cent stamps, the largest unpayable value is 11 = 4·5 − 4 − 5, and the complete unpayable register is {1, 2, 3, 6, 7, 11}; the distractors swap in 7 (unpayable but not largest), 10 (= 5+5, payable), 12 (= 4+4+4, payable) or 15 (= 5+5+5, payable). (2) THE BASE-BLOCK ITEMS: a step that pays n by paying n − 4 first needs a base block four wide — 12, 13, 14, 15 — because the first four applications land there; the distractors offer one base (too narrow: the rung at 17 needs 13), two, three (still narrow), or eight (legal but not the narrowest — and the examiner asked for narrowest). (3) THE METHOD-SELECTION ITEMS: match the statement to its winning costume — the odds law (telescoping: weak), the postage theorem (decomposition: strong), √2 (least offender: descent), the fan count (one chain: direct); the distractors are the mismatches. In all three costumes, the census question decides: what does the step spend?',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the Frobenius item, run cold',
      steps: [
        'State the item: with 4- and 5-cent stamps, the largest unpayable value — candidates 7, 10, 11, 12, 15.',
        'Run the register: 7 is unpayable (7 − 4 = 3 and 7 − 5 = 2, both unpayable); but 10 = 5+5, 12 = 4+4+4 and 15 = 5+5+5 are all paid; and 11 fails the test (11 − 4 = 7 and 11 − 5 = 6, both unpayable).',
        'Name the winner: 11 — and the formula confirms it, 4·5 − 4 − 5 = 20 − 9 = 11.',
        'Check the completeness: the unpayable register is {1, 2, 3, 6, 7, 11} — six values, exactly Sylvester’s count (4−1)(5−1)/2 = 6, and every value from 12 upward is paid by the block plus the step.',
      ],
      answer: '11 — the Frobenius number of the pair (4, 5): 4·5 − 4 − 5 = 11; the unpayable register {1, 2, 3, 6, 7, 11} tops out there, and every n ≥ 12 is paid.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the base-block item',
      steps: [
        'State the item: the step pays n as (n − 4) + one 4; find the narrowest launching block.',
        'Run the landings: 16 lands on 12, 17 on 13, 18 on 14, 19 on 15 — the step’s first four applications.',
        'Name the law: block width = reach-back = 4, so the block is {12, 13, 14, 15}, paid by 4+4+4, 4+4+5, 4+5+5, 5+5+5.',
        'Refute the distractors: one base stalls at n = 17 (it needs 13, which nothing proves); two stall at n = 18; three stall at n = 19; and a block through 19 is legal but not the narrowest — 16 through 19 are the step’s own deliveries, not bases.',
      ],
      answer: '{12, 13, 14, 15} — four wide, exactly the reach-back; the first four landings demand all four bases, and no more.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the method-selection item',
      steps: [
        'State the four statements: the odds law; the postage theorem; √2’s irrationality; the fan triangulation.',
        'Interrogate each step: the odds step spends only the predecessor (k² + 2k + 1 = (k+1)²) — weak; the postage step spends n − 4, a four-seat decomposition — strong; √2’s assumed fraction manufactures a strictly smaller one forever — the descent; the fan counts n − 2 triangles in one chain — direct.',
        'Refute the habit-answer: "all four by weak induction" is the distractor built for habit — it cannot fund the postage step (16 needs 12, not 15) and it has nothing to say to √2, which is no induction statement at all.',
        'Conclude the census law: the step’s expenditure chooses the costume — predecessor (weak), decomposition (strong), least offender (descent), forward chain (direct).',
      ],
      answer: 'weak (the odds law: telescoping), strong (the postage theorem: reach-back four), descent (√2: the shrinking denominator), direct (the fan: one chain) — the census reading.',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named once so the destination is no surprise. Lesson 3.3, Recursive Algorithms and Their Correctness, puts the census to work on ALGORITHMS: merge sort’s comparison law T(n) = 2T(n/2) + (n−1) proved by strong induction at the powers of two; the binary-search probe count ⌊log₂ n⌋ + 1 — pinned as data in lesson 2.3, The Complexity Census, and now PROVED as a theorem; and the three-part correctness pattern — precondition, invariant, variant — where the variant is a descent measure, the anchor of this lesson, doing termination duty for programs. The CS shelf’s verification books call the pattern a proof of partial correctness plus a termination argument; the mathematics is entirely this chapter’s. The census is complete; the methods go to work.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 3, 2, 4] — PINNED, exact 00324)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The schema itself. Strong induction proves P(n) for every n ≥ 1 from which pair of clauses?',
          options: [
            'P(1), and for every k ≥ 1: if P(1) and P(2) and ⋯ and P(k) all hold, then P(k+1) holds — every fallen domino together tips the next',
            'P(1), and for every k ≥ 1: if P(k) holds, then P(k+1) holds — the previous domino alone tips the next',
            'P(1) and P(2), and for every k ≥ 2: if P(k) and P(k−1) hold, then P(k+1) holds — two bases for a two-step recursion',
            'P(1), and for every k ≥ 1: if P(k+1) holds, then P(1) and P(2) and ⋯ and P(k) all hold — the conclusion strengthens as k grows',
            'P(1), and for every k ≥ 1: if P(1) or P(2) or ⋯ or P(k) holds, then P(k+1) holds — any one fallen domino suffices to tip the next',
          ],
          answer: 0,
          explain: 'Option (a) is the strong schema: the hypothesis is the conjunction of ALL earlier cases — precisely the licence the postage step spends (16 needs 12, four seats back). Option (b) is the WEAK schema — Advanced Algebra’s domino principle, one seat of reach-back; it fits telescoping chains like the odds law but cannot pay for a step that reaches back four. Option (c) is the two-base costume that linear recurrences wear (the Fibonacci machine of 3.1) — a legitimate schema, but not the strong one, and it still spends only two seats of reach-back. Option (d) runs the implication backwards: the conclusion would have to be the conjunction, and the schema would prove nothing about any value not already assumed. Option (e) weakens the hypothesis to a disjunction: one fallen domino is easier to satisfy than all of them, so the schema proves LESS, not more — the strong form’s power comes from the AND.',
        },
        {
          q: 'The step, examined. In the proof that 4- and 5-cent stamps pay every n ≥ 12, the inductive step for n ≥ 16 reads:',
          options: [
            'pay n − 4 first — it is at least 12, hence payable by the strong hypothesis — then add one more 4-cent stamp',
            'pay n − 1 first, then add one more 1-cent stamp — the standard weak-induction move, one seat of reach-back',
            'pay n − 5 first — it is at least 11 — then add one more 5-cent stamp',
            'pay 12 first — payable for every n ≥ 12 — then add the difference n − 12 in 4s and 5s',
            'pay 15 first — the top of the base block — then add the difference n − 15, which the base block also covers',
          ],
          answer: 0,
          explain: 'Option (a) is the engine-pinned step: for n ≥ 16, n − 4 is at least 12 and below n, so the strong hypothesis pays it; one more 4 pays n. Option (b) reaches back one seat — but there is no 1-cent stamp: the register sells 4s and 5s and nothing else, so "add one 1-cent stamp" is a move the problem forbids. Option (c) fails at the first rung: at n = 16 it would need 16 − 5 = 11 — the Frobenius number itself, the one value above 10 that the pair cannot pay. Option (d) is the difference trap: n − 12 need not be payable — at n = 13 the difference is 1 and at n = 14 it is 2 — the step cannot spend what it has not proved. Option (e) repeats the trap one base up: n − 15 is 1 at n = 16 and 2 at n = 17. Only the four-seat reach-back lands on proved ground at every rung.',
        },
        {
          q: 'The register, complete. With 4- and 5-cent stamps only, the exact set of unpayable positive values, and the Frobenius number, are:',
          options: [
            'unpayable: {1, 2, 3, 6, 7, 10, 11} — Frobenius number 10',
            'unpayable: {1, 2, 3, 6, 7, 8, 11} — Frobenius number 11',
            'unpayable: {1, 2, 3, 6, 7} — Frobenius number 7',
            'unpayable: {1, 2, 3, 6, 7, 11} — Frobenius number 11, which equals 4·5 − 4 − 5',
            'unpayable: {1, 2, 3, 6, 7, 11, 12} — Frobenius number 12',
          ],
          answer: 3,
          explain: 'Option (d) is the engine’s census: six unpayable values, the largest 11 — the two-stamp formula ab − a − b = 20 − 9 = 11 confirming the wall. Option (a) counts 10 as unpayable, but 10 = 5+5 is paid by two 5s — and its proposed Frobenius number 10 would then itself be payable, which the number by definition can never be. Option (b) includes 8, but 8 = 4+4. Option (c) forgets the wall itself: 11 is unpayable (11 − 4 = 7 and 11 − 5 = 6, both unpayable), so the register cannot stop at 7 — the wall is the whole point of the Frobenius number. Option (e) includes 12, but 12 = 4+4+4 is the base block’s first rung — the theorem’s entire promise is that every value from 12 upward is paid.',
        },
        {
          q: 'The odds law at two stations. Evaluate 1 + 3 + 5 + ⋯ + 19 and 1 + 3 + 5 + ⋯ + 39:',
          options: [
            '99 and 399 — the law reads 1+3+⋯+(2n−1) = n² − 1, always one short of the square',
            '100 = 10² and 800 — the law holds at n = 10 but fails at n = 20, where the sum runs to n·(n+1)',
            '100 = 10² at n = 10, and 400 = 20² at n = 20 — the first-n-odds law at two stations',
            '121 = 11² and 441 = 21² — the root is one more than the count of odds',
            '90 and 380 — each sum is the count times the last-but-one odd, 10·9 and 20·19',
          ],
          answer: 2,
          explain: 'Option (c) is the law: the count of odds IS the root — ten odds summing to 10², twenty to 20², both engine-checked alongside the pinned witness 1+3+5+7+9 = 25 = 5². Option (a) is the off-by-one costume: the telescoping step k² + 2k + 1 = (k+1)² lands exactly ON the square — nothing is left over, at either station. Option (b) imports a different law: n·(n+1) is the sum 1+2+⋯+n of the first n INTEGERS (Gauss’s 5050 at n = 100), not the sum of the first n odds — at n = 20 the integers sum to 420, and neither 800 nor 420 is in play. Option (d) misprices the root: the last odd is 2n−1 (19 at n = 10), and the root is the count, not the count plus one. Option (e) half-remembers a real tool — an arithmetic sum is the count times the average term — but botches the average: the first ten odds average (1+19)/2 = 10, giving 10·10 = 100, the square itself; 10·9 uses the wrong term.',
        },
        {
          q: 'The method, opened. To prove by the minimal-counterexample method that every integer n ≥ 2 factors into primes, the FIRST move is:',
          options: [
            'exhibit the factorization of 2 — the prime base case — and climb from it',
            'assume some integer fails to factor, let m be the smallest failing witness, and factor m directly by trial division — the least offender is the easiest to factor',
            'assume every integer n ≥ 2 fails to factor, and derive a contradiction from the infinitude of failures',
            'prove the contrapositive: if n does not factor into primes, then n is below 2',
            'assume the set of counterexamples is nonempty; by well-ordering it has a least element m; then m is either prime — already a factorization — or m = a·b with 1 below both a and b and both below m, and both factor by MINIMALITY, so m factors after all: contradiction',
          ],
          answer: 4,
          explain: 'Option (e) is the method’s opening: well-ordering names the least offender, and minimality factors everything below m — that is exactly the descent’s fuel, and the contradiction is that m factors after all. Option (a) is the strong-induction costume — a legal proof of the same theorem (the L6 exercise runs it), but it is not the minimal-counterexample method; the descent never climbs from a base. Option (b) stops before the proof: factoring m "directly" is not on offer — m may be enormous; the method’s power is that MINIMALITY does the factoring of the pieces, and no trial division is ever run. Option (c) over-assumes: the method assumes SOME counterexample exists (a nonempty set), not that all do — the infinitude of failures is neither established nor needed. Option (d) mangles the costume: "every n ≥ 2 factors" is a universal statement, not an implication in n; its negation is "some n ≥ 2 fails", and the contrapositive costume does not even fit the sentence.',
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
            q: 'State the strong-induction schema in full — both clauses — and name the one place it differs from the weak schema of Advanced Algebra’s domino principle.',
            solution: [
              'Recall the weak schema first: prove the base P(1); then prove, for every k ≥ 1, that P(k) implies P(k+1) — the last fallen domino tips the next.',
              'Run the strong schema beside it: prove the base P(1); then prove, for every k ≥ 1, that the conjunction P(1) and P(2) and ⋯ and P(k) implies P(k+1) — every fallen domino together tips the next.',
              'Name the difference: only the hypothesis clause changes — the strong step is licensed to spend ALL cases already proved, the weak step only the single predecessor.',
              'Conclude: both schemas deliver the same verdict, P(n) for every n ≥ 1 — the strong form simply carries more fuel, at the same two-clause price.',
            ],
            answer: 'Strong induction: base P(1), and for every k ≥ 1, (P(1) ∧ P(2) ∧ ⋯ ∧ P(k)) → P(k+1); the difference from weak is the hypothesis clause alone — the whole fallen run instead of the last domino.',
          },
          {
            q: 'Write out the postage base block in stamps — 12, 13, 14, 15 — and then pay 16, 17, 18 and 19 by the step, exhibiting the actual sums.',
            solution: [
              'Take 12: three 4s — 12 = 4+4+4.',
              'Take 13: 13 = 4+4+5; take 14: 14 = 4+5+5; take 15: 15 = 5+5+5 — the block, four wide, complete.',
              'Run the step: 16 = (16 − 4) + 4 = 12 + 4, that is 16 = 4+4+4+4.',
              'Run it on: 17 = 13 + 4 = 4+4+5+4; 18 = 14 + 4 = 4+5+5+4; 19 = 15 + 4 = 5+5+5+4.',
              'Hence every value from 12 through 19 is paid — the block launches the machine, and each rung lands on a value already paid.',
            ],
            answer: '12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5; then 16 = 4+4+4+4, 17 = 4+4+5+4, 18 = 4+5+5+4, 19 = 5+5+5+4 — the block, then the added 4 at every rung.',
            figures: [
              {
                caption: 'Solved on the figure: the base block verified in stamps — four panels, each an exhibited payment with its sum checked, the width law footnoted (four wide, the step’s reach-back) and the stall cases named (one base leaves 13 unproved; three leave 15 unproved).',
                svg: dm302S2(),
              },
            ],
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Run the payable census from 1 to 11 with reasons: for each value, payable or not, the payment or the failing subtraction test; then name the complete unpayable set and the Frobenius number.',
            solution: [
              'Check 1, 2, 3: each is below both stamps — no sum of 4s and 5s can reach them. Not payable.',
              'Check 4 and 5: paid by the stamps themselves — 4 and 5. Payable.',
              'Check 6: 6 − 4 = 2 and 6 − 5 = 1, both unpayable, so 6 is not payable. Check 7: 7 − 4 = 3 and 7 − 5 = 2, both unpayable, so 7 is not payable.',
              'Check 8, 9, 10: 8 = 4+4, 9 = 4+5, 10 = 5+5. Payable.',
              'Check 11: 11 − 4 = 7 and 11 − 5 = 6, both unpayable — not payable: the wall.',
              'Name the census: unpayable exactly {1, 2, 3, 6, 7, 11}; the Frobenius number — the largest unpayable value — is 11 = 4·5 − 4 − 5.',
            ],
            answer: 'Unpayable: {1, 2, 3, 6, 7, 11}; the Frobenius number is 11 — and since the theorem pays every n ≥ 12, the register below 12 is complete.',
          },
          {
            q: 'The odds law at its stations: compute 1+3+5+7+9, 1+3+5+⋯+19 and 1+3+5+⋯+39; name n each time; and state the law all three illustrate.',
            solution: [
              'Run the first: 1+3+5+7+9 = 25 = 5² — five odds, n = 5, the engine-pinned witness.',
              'Run the second: the last odd 19 = 2n − 1 gives n = 10; the sum is 100 = 10².',
              'Run the third: the last odd 39 = 2n − 1 gives n = 20; the sum is 400 = 20².',
              'Recall the law: 1+3+5+⋯+(2n−1) = n² — the count of odds IS the root of the square.',
              'Hence the three stations — 25 = 5², 100 = 10², 400 = 20² — are one law read at three widths, and the next odd 2n+1 always grows the square by exactly one L-shape.',
            ],
            answer: '25 = 5² at n = 5; 100 = 10² at n = 10; 400 = 20² at n = 20 — the first-n-odds law 1+3+⋯+(2n−1) = n².',
            figures: [
              {
                caption: 'Solved on the figure: the odds square drawn twice — the 5×5 grid with its L-bands of 1, 3, 5, 7 and 9 cells totalling 25 = 5², and the 10×10 grid with the tenth L of 19 cells bringing the count to 100 = 10² (the weak step there reading 81 + 19 = 100).',
                svg: dm302S3(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Prove the postage theorem in full — every n ≥ 12 payable with 4s and 5s — naming the base block, the step, the reach-back and the block width; then show that payments, once they exist, need not be unique, by paying one value two ways.',
            solution: [
              'Recall the schema: strong induction on n, the hypothesis being "every value t from 12 up to k is payable".',
              'Take the base block: 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5 — four bases, exhibited in stamps.',
              'Run the step: for n ≥ 16, the reach-back n − 4 satisfies 12 ≤ n − 4 < n, so the hypothesis pays it; add one 4 and n is paid.',
              'Check the width: the step reaches back exactly four seats, and its first four landings are 16 → 12, 17 → 13, 18 → 14, 19 → 15 — so the block must be four wide; a narrower one leaves a landing unproved.',
              'Conclude: by strong induction every n ≥ 12 is payable, and the census below is exactly {1, 2, 3, 6, 7, 11} unpayable, with the Frobenius number 11.',
              'Take non-uniqueness: 20 = 4+4+4+4+4 (five 4s) and equally 20 = 5+5+5+5 (four 5s) — one value, two payments; the register records payable-or-not, never WHICH payment.',
            ],
            answer: 'Base block 12–15 (four wide), step n = (n − 4) + 4 for n ≥ 16 — hence every n ≥ 12 is payable; and 20 is paid both as 4+4+4+4+4 and as 5+5+5+5: payments are not unique, and the register does not care.',
            figures: [
              {
                caption: 'Solved on the figure: twenty cents paid two ways — five teal 4-stamps against four amber 5-stamps, both rows summing to 20, with the register’s honesty noted (payable-or-not, never the payment) and the cousin 24 = 4+4+4+4+4+4 = 4+5+5+5+5.',
                svg: dm302S1(),
              },
            ],
          },
          {
            q: 'Prove the first-n-odds law by weak induction in full — base, hypothesis, step — and then say exactly why the weak costume suffices here while the postage theorem needed the strong one.',
            solution: [
              'Take the base: n = 1 — the sum is 1 and the square is 1², so 1 = 1.',
              'Take the hypothesis: assume 1+3+⋯+(2k−1) = k² — the single predecessor, nothing more.',
              'Run the step: add the next odd 2k+1: k² + 2k + 1 = (k+1)² — the identity that grows the square by one L-shape.',
              'Conclude: base plus step give 1+3+⋯+(2n−1) = n² for every n ≥ 1; check the stations 25 = 5² and 100 = 10².',
              'Name the costume: the step spends ONLY the predecessor — the sum to k+1 is built from the sum to k and nothing else — a telescoping one-step chain, the weak schema’s home ground; the postage step, by contrast, spends n − 4, four seats back, and no predecessor-only hypothesis can fund that.',
            ],
            answer: 'Base 1 = 1²; step k² + 2k + 1 = (k+1)²; hence 1+3+⋯+(2n−1) = n² for all n ≥ 1. Weak suffices because the chain telescopes one seat at a time; postage reaches back four, so it wears the strong costume.',
          },
          {
            q: 'The triangulation register: prove that a convex n-gon admits a fan of n − 2 triangles from one vertex; verify the pentagon (3 triangles, 540°) and the decagon (8 triangles, 1440°); and derive the interior-angle law (n−2)·180°.',
            solution: [
              'Take the fan: from vertex v₁ draw every diagonal to a non-adjacent vertex — v₃, v₄, …, v(n−1) — which is n − 3 diagonals.',
              'Run the count: the diagonals cut the polygon into the triangles (v₁, v₂, v₃), (v₁, v₃, v₄), …, (v₁, v(n−1), vₙ) — one per adjacent vertex pair after v₁, and there are n − 2 such pairs.',
              'Check the pentagon: n = 5 — two diagonals, 5 − 2 = 3 triangles; the interior angles sum to 3·180° = 540°.',
              'Check the decagon: n = 10 — seven diagonals, 10 − 2 = 8 triangles; the angles sum to 8·180° = 1440°.',
              'Conclude the angle law: the fan dissects the interior into n − 2 triangles whose angle sums partition the polygon’s interior angles exactly, so the total is (n−2)·180°.',
            ],
            answer: 'n − 3 diagonals from one vertex give n − 2 triangles; the pentagon 3 and 540°, the decagon 8 and 1440°; the interior-angle law (n−2)·180° follows because the dissection partitions the interior angles without overlap or remainder.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). With only 4-cent and 5-cent stamps, the largest postage that cannot be paid exactly is: (a) 7 (b) 10 (c) 11 (d) 12 (e) 15. Choose, and refute the four rejects.',
            solution: [
              'Run the census: the unpayable register is {1, 2, 3, 6, 7, 11} and every n ≥ 12 is payable — the largest unpayable is 11: option (c).',
              'Refute (a) 7: unpayable indeed (7 − 4 = 3 and 7 − 5 = 2, both unpayable) — but not the LARGEST; 11 stands above it, and "largest" is what the Frobenius number means.',
              'Refute (b) 10: 10 = 5+5 is payable — two 5s; a payable value cannot head the unpayable register.',
              'Refute (d) 12: 12 = 4+4+4 — the base block’s first rung; the theorem’s whole point is that 12 upward is paid.',
              'Refute (e) 15: 15 = 5+5+5 — the block’s top rung, payable.',
              'Conclude with the formula: 11 = ab − a − b = 4·5 − 4 − 5 — the two-stamp Frobenius formula, built from the ground in the L6 exercise.',
            ],
            answer: '(c) 11 — the unpayable register {1, 2, 3, 6, 7, 11} tops out at 11 = 4·5 − 4 − 5, the Frobenius number; refuted: 7 (unpayable but not largest), 10 = 5+5, 12 = 4+4+4, 15 = 5+5+5 (all payable).',
          },
          {
            q: 'Exam-style (GATE CS register). A strong-induction proof pays postage n by first paying n − 4 and then adding one 4-cent stamp. The NARROWEST base block that launches the step for all n ≥ 16 is: (a) {12} (b) {12, 13} (c) {12, 13, 14} (d) {12, 13, 14, 15} (e) {12, 13, 14, 15, 16, 17, 18, 19}. Choose, and refute the four rejects.',
            solution: [
              'Run the reach-back: the step spends n − 4, so the applications at n = 16, 17, 18, 19 land on 12, 13, 14, 15 — all four must be bases before the machine starts: option (d).',
              'Refute (a): one base covers 12 only; the rung at n = 17 needs 13, which nothing proves — the machine stalls one step in.',
              'Refute (b): covers 12 and 13; the rung at n = 18 needs 14 — stall.',
              'Refute (c): covers 12, 13, 14; the rung at n = 19 needs 15 — stall at the fourth step.',
              'Refute (e): the block through 19 is legal but not the NARROWEST — 16 through 19 are delivered by the step itself, not needed as bases; the examiner asked for narrowest, and every unnecessary base is an unlean proof, not a false one.',
              'Conclude the law: block width = reach-back — the step travels four seats, so the block is four wide.',
            ],
            answer: '(d) {12, 13, 14, 15} — the first four landings of the step; a block as wide as the reach-back, no wider, when narrowest is asked.',
          },
          {
            q: 'Exam-style (GATE CS register). Match each statement to its winning costume: (i) 1+3+⋯+(2n−1) = n²; (ii) every n ≥ 12 is payable in 4s and 5s; (iii) √2 is irrational; (iv) a convex n-gon has a triangulation with n − 2 triangles. The register is: (a) i weak, ii strong, iii descent, iv direct (b) i strong, ii weak, iii direct, iv contradiction (c) i direct, ii descent, iii weak, iv strong (d) i contradiction, ii direct, iii strong, iv weak (e) all four by weak induction. Choose, and refute the four rejects.',
            solution: [
              'Name (i): the step adds one odd to one square — k² + 2k + 1 = (k+1)² spends only the predecessor: the telescoping chain, WEAK (and the Gauss pairing gives a direct second proof).',
              'Name (ii): the step pays n by paying n − 4 — a decomposition reaching back four seats: STRONG.',
              'Name (iii): the assumed fraction spawns a strictly smaller one forever — the least-offender machine, the DESCENT (contradiction’s sharpened form).',
              'Name (iv): the fan exhibits the n − 2 triangles in one forward chain — DIRECT (an ear-clipping induction exists too, but the fan is the census’s exhibit).',
              'Refute (b) through (d): each mismatches at least one row — (b) swaps the first two and misses the descent; (c) hands the postage theorem a costume it does not need; (d) is costume soup, with a triangulation "proved" by contradiction.',
              'Refute (e): the habit-answer — "all by weak induction" cannot fund the postage step (16 needs 12, not 15) and has nothing to say to √2, which is no induction statement at all.',
            ],
            answer: '(a) — i weak (telescoping), ii strong (decomposition, reach-back four), iii descent (the shrinking denominator), iv direct (the fan); the census law: interrogate the step, not the habit.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register, extended). Prove the first-n-odds law BOTH ways, in full: (A) weak induction — base, hypothesis, telescoping step, conclusion with both stations checked; (B) the Gauss-style pairing — the sum written forward and backward, the column pairs, the division by two.',
            solution: [
              'Run (A) base: n = 1 — the sum 1 and the square 1² agree.',
              'Run (A) step: assume 1+3+⋯+(2k−1) = k²; add the next odd 2k+1 to get k² + 2k + 1 = (k+1)²; conclude by weak induction, checking 1+3+5+7+9 = 25 = 5² and 1+3+5+⋯+19 = 100 = 10².',
              'Take (B) setup: write S = 1 + 3 + ⋯ + (2n−1) and, beneath it, S = (2n−1) + (2n−3) + ⋯ + 1 — the same sum, reversed.',
              'Run (B) the columns: the i-th odd from the front is 2i−1; the i-th from the back is 2n−2i+1; each column sums to (2i−1) + (2n−2i+1) = 2n, a constant.',
              'Run (B) the count: n columns, each 2n, so 2S = n·2n = 2n² — hence S = n².',
              'Conclude the census point: two costumes, one theorem — the telescoping proof trains the induction engine, the pairing trains the algebra engine, and the examination may ask for either by name.',
            ],
            answer: '(A) base 1 = 1², step k² + 2k + 1 = (k+1)² — weak induction, stations 25 = 5² and 100 = 10²; (B) forward plus backward, every column summing to 2n, so 2S = 2n² and S = n² — the direct pairing.',
          },
          {
            q: 'Exam-style (GATE CS register, extended). Run the FTA existence proof on the witnesses: decompose 30 in two steps (30 = 2·15, then 15 = 3·5), then 60 and 360 in the same costume, and explain why 97 needs no decomposition at all — and why the reach-back here forbids the weak costume.',
            solution: [
              'Take 30: composite, so 30 = a·b with 1 below both a and b and both below 30 — the split 30 = 2·15; 2 is prime (its own factorization); 15 is composite, so split again: 15 = 3·5, both prime. Multiply the leaves: 30 = 2·3·5.',
              'Take 60: 60 = 2·30 → 2·2·15 → 2·2·3·5 — collected, 60 = 2²·3·5; the tree has four leaves, every intermediate node covered by the strong hypothesis on its way down.',
              'Take 360: 360 = 2·180 → 2·2·90 → 2·2·2·45 → 2·2·2·3·15 → 2·2·2·3·3·5 — collected, 360 = 2³·3²·5; six leaves, all prime.',
              'Take 97: test every divisor d from 2 to 96 — none divides 97 — so 97 is prime and IS its own factorization, a one-leaf tree: the induction’s base clause, crowned.',
              'Run the costume question: from 30 the proof reaches back to 2 (twenty-eight seats) and to 15 (fifteen seats), never to 29 — a decomposition lands at unpredictable distances, so only the strong hypothesis (all smaller cases) can fund every split; hence the weak costume is refused.',
            ],
            answer: '30 = 2·15 → 15 = 3·5 → 30 = 2·3·5; 60 = 2²·3·5 (tree 2·30 → 2·2·15 → 2·2·3·5); 360 = 2³·3²·5 (six leaves); 97 — prime, no divisor from 2 to 96, its own one-leaf factorization; the reach-back is unpredictable (2 and 15, not 29), so the strong costume is forced.',
          },
          {
            q: 'Exam-style (GATE CS register, extended). Re-run lesson 1.4’s √2 proof in the descent costume, in full: from an assumed √2 = a/b, derive the new representation √2 = (2b − a)/(a − b), prove the new denominator is a positive integer strictly smaller than b, and land the contradiction on well-ordering; close by contrasting the two costumes.',
            solution: [
              'Recall the bounds: from 1 < √2 < 2 (since 1 < 2 < 4) and √2 = a/b, get b < a < 2b — the numerator sits strictly between the denominator and its double.',
              'Take the new pair: verify by cross-multiplication — b(2b − a) = a(a − b) rearranges to 2b² = a², which is the assumption squared; so (2b − a)/(a − b) also equals √2.',
              'Check positivity: 2b − a is positive (a < 2b) and a − b is positive (a > b) — the new pair is a pair of positive integers.',
              'Run the shrink: a − b < b because a < 2b — the new denominator is strictly smaller; the machine runs again on the new pair, and again: b > b₁ > b₂ > ⋯ forever.',
              'Hence the contradiction: the denominators form an infinite strictly descending chain of positive integers — the set of them would be a nonempty set with no least member, which well-ordering forbids. No representation exists: √2 = 1.4142136 to seven decimals, and no fraction lands on it.',
              'Conclude the contrast: 1.4’s costume corners the pair once (both a and b even — lowest terms violated); the descent costume exhibits the machine that must run forever — same theorem, rows three and six of the census.',
            ],
            answer: '√2 = a/b forces √2 = (2b − a)/(a − b) with 0 < a − b < b — denominators descending forever, and well-ordering forbids forever; hence √2 is irrational (√2 = 1.4142136 to 7dp), 1.4’s contradiction re-run as Fermat’s descent.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research register: the Frobenius formula for two coprime stamps. (A) Verify the unpayable half on the pinned pairs — g(4, 5) = 11 and g(3, 5) = 7 are both unpayable, by the subtraction test. (B) Verify the payable half on (3, 5): exhibit a base block and a step proving every n ≥ 8 payable. (C) Prove the unpayable half in general: ab − a − b cannot be written xa + yb with x, y ≥ 0. (D) Check Sylvester’s count (a−1)(b−1)/2 on both pairs.',
            solution: [
              'Take (A), the pair (4, 5): 11 − 4 = 7 and 11 − 5 = 6 — both members of the unpayable register {1, 2, 3, 6, 7, 11}, so no subtraction helps and 11 is unpayable; the census closed everything below.',
              'Take (A), the pair (3, 5): 7 − 3 = 4 and 7 − 5 = 2 — with 3s and 5s the unpayable register is {1, 2, 4, 7}, so both subtractions fail and 7 = 3·5 − 3 − 5 is unpayable.',
              'Run (B): the block 8 = 3+5, 9 = 3+3+3, 10 = 5+5 — three wide, as wide as the 3-reach; the step: for n ≥ 11, n − 3 is at least 8 and payable by the strong hypothesis, so n = (n − 3) + 3 is payable — every n ≥ 8, strong induction, reach-back three.',
              'Run (C) in general: suppose ab − a − b = xa + yb with x, y ≥ 0. Reduce modulo a: yb ≡ −b (mod a); since gcd(a, b) = 1, b is invertible mod a, so y ≡ −1 (mod a) — and y nonnegative forces y ≥ a − 1.',
              'Run (C) the finish: then yb ≥ (a − 1)b = ab − b, which exceeds ab − a − b whenever a > 0 — the b-stamps alone would overrun the total, a contradiction; so no x, y exist and g = ab − a − b is unpayable.',
              'Check (D): (4−1)(5−1)/2 = 6 unpayable values — the register {1, 2, 3, 6, 7, 11} has exactly six members; (3−1)(5−1)/2 = 4 — the register {1, 2, 4, 7} has exactly four. Sylvester’s count, verified twice.',
              'Hence the formula stands on the small cases with the general unpayable half proved: g(a, b) = ab − a − b, the wall of the register.',
            ],
            answer: 'g(4,5) = 11 and g(3,5) = 7 unpayable by the subtraction test; with 3s and 5s every n ≥ 8 is payable (block 8–10, step n = (n−3) + 3); in general ab − a − b = xa + yb forces y ≥ a − 1 mod a, so yb ≥ ab − b exceeds the total — impossible; Sylvester’s count verified: 6 and 4 unpayable values, matching (a−1)(b−1)/2.',
          },
          {
            q: 'Research register: prove that every integer n ≥ 2 factors into primes TWICE — (A) by strong induction, the forward costume; (B) by the least-counterexample descent, well-ordering’s costume — and then name precisely what the two proofs share.',
            solution: [
              'Run (A) base: 2 is prime — its own factorization; the ladder bolts at 2.',
              'Run (A) step: for n ≥ 3, either n is prime (done) or n = a·b with 1 below both a and b and both below n; both a and b lie from 2 up to n − 1, so the strong hypothesis factors each; multiplying the factorizations factors n. Conclude: every n ≥ 2 factors — the forward costume.',
              'Run (B) the assumption: suppose some n ≥ 2 fails to factor; the set of failures is a nonempty set of integers, so by well-ordering it has a least element m.',
              'Run (B) the corner: m is not 2 (2 is prime); m is not prime (a prime factors itself); so m = a·b with 1 below both a and b and both below m — and a, b are at least 2 and below m, so neither is a failure (m was least), so both factor; multiplying factors m — contradicting m’s membership in the failure set. The set is empty.',
              'Name the shared engine: both proofs spend "every smaller case already true" — the strong hypothesis assembles it going UP, minimality certifies it going DOWN; the descent is the strong induction, read backwards off the anchor.',
              'Conclude: same theorem, two census rows (five and six), one anchor — well-ordering; the census’s deepest entry.',
            ],
            answer: '(A) strong induction: base 2, split composites, factor both smaller pieces by the hypothesis; (B) least counterexample: the least failure m is neither 2 nor prime, so m = a·b with both smaller pieces factoring by minimality — m factors after all, contradiction; the shared engine: "all smaller cases true", assembled upward or certified downward.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The strong-induction schema',
      latex: 'P(1) \\;\\wedge\\; \\Big( \\forall k \\ge 1: \\; (P(1) \\wedge \\cdots \\wedge P(k)) \\implies P(k{+}1) \\Big) \\;\\Longrightarrow\\; \\forall n \\ge 1: \\; P(n)',
      note: 'The hypothesis clause carries every earlier case. The postage witness: base block 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5, then the step n = (n − 4) + 4 for every n ≥ 16 — the block as wide as the reach-back, four.',
    },
    {
      kind: 'formula',
      name: 'The well-ordering principle',
      latex: '\\varnothing \\ne S \\subseteq \\mathbb{N}_0 \\;\\Longrightarrow\\; \\exists\\, m \\in S: \\; m \\le s \\;\\text{ for all } s \\in S',
      note: 'The anchor under every induction: any nonempty set of nonnegative integers has a least element. Equivalent to strong induction by the two-way bridge of section iii; the minimal-counterexample method and the √2 descent both land on it.',
    },
    {
      kind: 'formula',
      name: 'The first-n-odds law',
      latex: '1 + 3 + 5 + \\cdots + (2n - 1) = n^2',
      note: 'Stations: 25 = 5² at n = 5, 100 = 10² at n = 10. The telescoping step k² + 2k + 1 = (k+1)² is the weak-induction engine, and each L-shape of 2n+1 cells IS the identity (n+1)² − n² made of cells — the Gauss pairing (each forward-plus-backward column sums to 2n) is the direct second proof.',
    },
    {
      kind: 'formula',
      name: 'The Frobenius number (two coprime stamps)',
      latex: 'g(a, b) = ab - a - b \\quad (\\gcd(a, b) = 1); \\qquad g(4, 5) = 4 \\cdot 5 - 4 - 5 = 11',
      note: 'The largest value not payable with stamps a and b. Witnesses: g(4, 5) = 11 — the wall of the register {1, 2, 3, 6, 7, 11} — and g(3, 5) = 7. Sylvester’s count of unpayable values: (a−1)(b−1)/2, which is 6 for (4, 5) and 4 for (3, 5). Every value above g is payable — the L6 exercise builds the argument.',
    },
    {
      kind: 'formula',
      name: 'The triangulation law',
      latex: '\\text{an } n\\text{-gon fans into } n - 2 \\text{ triangles from one vertex}',
      note: 'n − 3 diagonals from a single vertex, each opening one triangle. The pentagon: 5 − 2 = 3 triangles; the decagon: 10 − 2 = 8. Counting the WAYS to triangulate is the Catalan number C(n−2) — Combinatorics’s street: 5 ways for the pentagon, 1430 for the decagon.',
    },
    {
      kind: 'formula',
      name: 'The interior-angle law',
      latex: '(n - 2) \\cdot 180^\\circ',
      note: 'Read off the fan: n − 2 triangles, 180° each, partitioning the interior angles without overlap or remainder. The pentagon: 3·180° = 540°; the decagon: 8·180° = 1440°. Shared evenly in the regular case: 108° per vertex for the pentagon, 144° for the decagon.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'strong induction', def: 'The induction principle whose hypothesis carries EVERY earlier case: to prove P(n) for all n ≥ n₀, prove a base block P(n₀), …, P(n₀+r−1) and prove that (P(n₀) ∧ ⋯ ∧ P(k)) → P(k+1) for every k past the block. Worn by decompositions — the postage register (n = (n − 4) + 4) and the FTA existence (30 = 2·15 → 15 = 3·5). Not a stronger axiom: it derives from weak induction via the pooled statement, and it is equivalent to well-ordering.' },
        { term: 'well-ordering', def: 'The anchor: every nonempty set of nonnegative integers has a least element — ∅ ≠ S ⊆ ℕ₀ yields an m ∈ S with m ≤ s for all s ∈ S. The integers fail it (no least integer), and so do the rationals in (0, 1); the nonnegatives obey it. Equivalent to strong induction by the two-way bridge, and the principle behind every termination argument ever written.' },
        { term: 'the minimal counterexample', def: 'The well-ordering principle aimed at a proof: assume the set of failures is nonempty, take its least element m — the least offender — and corner it, since everything below m satisfies P: either the step’s reasoning produces P(m) after all, or it produces a smaller failure, and either way the assumption dies. The census’s sixth row; the √2 descent and the L6 FTA proof wear it.' },
        { term: 'the Frobenius number', def: 'For two coprime denominations a and b, the largest value not payable by nonnegative combinations of them: g(a, b) = ab − a − b. Witnesses: g(4, 5) = 11, the top of the unpayable register {1, 2, 3, 6, 7, 11}, and g(3, 5) = 7 over {1, 2, 4, 7}. Named for Frobenius, who popularized the general problem; the two-stamp answer and the count (a−1)(b−1)/2 are Sylvester’s (1884). For three or more denominations no closed formula is known.' },
        { term: 'the postage register', def: 'The book’s running exhibit for strong induction: which postage values 4- and 5-cent stamps can pay exactly. The register reads — unpayable {1, 2, 3, 6, 7, 11}, the wall at 11, the base block 12–15 paid in stamps (12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5), then every n ≥ 16 by (n − 4) + one more 4. The idiom generalizes: any coprime pair keeps the shape, with the block width equal to the reach-back.' },
        { term: 'infinite descent', def: 'Fermat’s method: prove that any solution spawns a strictly smaller one — of a positive measure that cannot decrease forever — so an infinite strictly descending chain would exist, which well-ordering forbids. The √2 ladder is the classic: √2 = a/b forces √2 = (2b − a)/(a − b) with 0 < a − b < b, the denominators shrinking rung after rung until the floor says stop (√2 = 1.4142136 to 7dp, and no fraction lands on it).' },
        { term: 'the base block', def: 'The launching rung of an induction: the consecutive values proved outright before the step takes over. The width law: the block must be as wide as the step’s reach-back — the postage step spends n − 4, so the block is 12, 13, 14, 15, four wide. Too narrow and the first landings have nowhere to land; too wide is legal but unlean. Base-block identification is a standing GATE CS costume.' },
        { term: 'structural definition', def: 'Cross-referenced from lesson 3.1, Recursive Definitions: a definition that generates a set or sequence from a base clause plus production clauses — the odds: 1 ∈ S; if k ∈ S then k+2 ∈ S, yielding the register 1, 3, 5, 7, 9, 11. A structural definition says WHAT each member is; this lesson’s proof census supplies the theorems ABOUT the defined objects — the first-n-odds law is the pair of that definition.' },
        { term: 'the first-n-odds law', def: '1 + 3 + 5 + ⋯ + (2n−1) = n² — the sum of the first n odd numbers is the n-th square. Stations: 25 = 5² at n = 5, 100 = 10² at n = 10. Proved twice in this lesson: by weak induction on the telescoping step k² + 2k + 1 = (k+1)², and directly by the Gauss-style pairing, every forward-plus-backward column summing to 2n.' },
        { term: 'the proof census', def: 'This book’s register of proof methods, six rows: direct, contrapositive, contradiction (lesson 1.4’s streets), weak induction, strong induction, minimal counterexample (this chapter’s). Each row is read by its winning condition — what the step spends — and the census law is THE STEP CHOOSES THE COSTUME. The examination’s method-selection items are census questions in multiple-choice costume.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one widened the domino principle: the weak schema P(1) plus (P(k) → P(k+1)) became the strong schema P(1) plus ((P(1) ∧ ⋯ ∧ P(k)) → P(k+1)) — every fallen domino licensed to tip the next. Section two ran the postage register: the base block 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5; the step n = (n − 4) + 4 for n ≥ 16; the unpayable set {1, 2, 3, 6, 7, 11} with the Frobenius wall at 11 = 4·5 − 4 − 5. Section three anchored everything: every nonempty set of nonnegative integers has a least element; the bridge runs both ways to strong induction; the minimal counterexample got its name. Section four heard the witnesses: the odds law 1+3+5+⋯+(2n−1) = n² twice (25 = 5², 100 = 10²), the FTA existence (30 = 2·15 → 15 = 3·5; 60 = 2²·3·5; 360 = 2³·3²·5; 97 prime), the triangulation n − 2 (the pentagon 3 and 540°, the decagon 8 and 1440°), and the √2 descent (√2 = 1.4142136, denominators shrinking forever, forbidden by the floor). Section five assembled the census — six methods, six winning conditions, one law. Section six read the exam register. The ladder is anchored; lesson 3.3 climbs it.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm303 chapter-close hues per the master plan;    */
/* consts named dm303c / f303 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm303c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the descent
  teal: '#0d9488', // vivid teal — secondary structure, recursive frames
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, base cases, verdicts
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f303 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm303 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm303Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm303c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f303}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm303Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm303c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f303}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm303c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm303Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm303c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm303Dot = (x: number, y: number, color = dm303c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm303Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm303Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm303RRect = (
  x: number, y: number, w: number, h: number, r: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${r}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm303Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const p1x = x - 11 * ux + 4.5 * uy, p1y = y - 11 * uy - 4.5 * ux
  const p2x = x - 11 * ux - 4.5 * uy, p2y = y - 11 * uy + 4.5 * ux
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm303Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm303c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm303Line(sx, sy, ex, ey, color, w, dash) + dm303Head(x2, y2, ux, uy, color) +
    (both ? dm303Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm303Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the recursive factorial's call tree: the descent   */
/* of 5 nested calls fact(5) → fact(0) = 0! = 1, the returns          */
/* multiplying back up to 120                                          */
/* ------------------------------------------------------------------ */
const dm303F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE CALL TREE OF fact(5) — FIVE NESTED CALLS DOWN TO THE BASE 0! = 1', 12.5, dm303c.ink, 'middle', '700'))
  const frames = ['fact(5)', 'fact(4)', 'fact(3)', 'fact(2)', 'fact(1)', 'fact(0)']
  const clause = ['awaits 5 × fact(4)', 'awaits 4 × fact(3)', 'awaits 3 × fact(2)', 'awaits 2 × fact(1)', 'awaits 1 × fact(0)', 'the base — no call']
  const rets = ['returns 5 × 24 = 120', 'returns 4 × 6 = 24', 'returns 3 × 2 = 6', 'returns 2 × 1 = 2', 'returns 1 × 1 = 1', 'returns 1 at once']
  frames.forEach((f, i) => {
    const y = 44 + i * 60
    const base = i === 5
    parts.push(dm303RRect(300, y, 120, 38, 9, base ? dm303c.panel2 : dm303c.panel, 0.95, base ? dm303c.orange : dm303c.teal, base ? 2.6 : 2))
    parts.push(dm303Txt(360, y + 24.5, f, 13, base ? dm303c.orange : dm303c.tealInk, 'middle', '700'))
    parts.push(dm303Txt(284, y + 24, clause[i], 10, dm303c.ink, 'end'))
    parts.push(dm303Txt(434, y + 24, rets[i], 10.5, base ? dm303c.orange : dm303c.amber, 'start', '700'))
    if (i < 5) {
      parts.push(dm303Arrow(360, y + 38, 360, y + 60, dm303c.green, 2.2))
      parts.push(dm303Halo(340, y + 54, `call ${i + 1}`, 10, dm303c.green, 'end', '700'))
    }
  })
  // left rail: the descent
  parts.push(dm303Arrow(88, 58, 88, 348, dm303c.green, 2.4))
  parts.push(dm303Txt(88, 42, 'THE DESCENT', 11, dm303c.green, 'middle', '700'))
  parts.push(dm303Txt(88, 374, 'each frame suspends', 10, dm303c.mid, 'middle'))
  parts.push(dm303Txt(88, 390, 'and calls the next', 10, dm303c.mid, 'middle'))
  // right rail: the return
  parts.push(dm303Arrow(648, 348, 648, 58, dm303c.amber, 2.4))
  parts.push(dm303Txt(648, 42, 'THE RETURN', 11, dm303c.amber, 'middle', '700'))
  parts.push(dm303Txt(648, 374, 'each answer multiplies', 10, dm303c.mid, 'middle'))
  parts.push(dm303Txt(648, 390, 'on its way back up', 10, dm303c.mid, 'middle'))
  // the value register at the far right: 120 arrives
  parts.push(dm303Txt(712, 64, '120', 15, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(712, 82, 'arrives', 10, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(380, 424, 'the descent makes 5 nested calls — fact(4), fact(3), fact(2), fact(1), fact(0) — beneath the initial call fact(5)', 10.5, dm303c.ink, 'middle'))
  parts.push(dm303Txt(380, 442, 'the returns multiply back up: 1 → 1 → 2 → 6 → 24 → 120 — the answer assembled on the way out of the recursion', 10.5, dm303c.tealInk, 'middle'))
  parts.push(dm303Txt(380, 460, 'the base 0! = 1 anchors everything (3.1); the stack cost is the five suspended frames — priced in Figure F2', 10.5, dm303c.ink, 'middle'))
  return dm303Svg(760, 478, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the stack price: the iterative factorial's 4       */
/* multiplications (no stack) against the recursive machine's         */
/* 5-frame stack of suspended calls                                    */
/* ------------------------------------------------------------------ */
const dm303F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE STACK PRICE — 4 MULTIPLICATIONS AND NO STACK, OR 5 NESTED CALLS', 12.5, dm303c.ink, 'middle', '700'))
  // left panel: the iterative twin
  parts.push(dm303RRect(36, 40, 324, 238, 10, dm303c.panel, 0.6, dm303c.green, 2.2))
  parts.push(dm303Txt(198, 62, 'THE ITERATIVE TWIN — no stack', 11.5, dm303c.green, 'middle', '700'))
  parts.push(dm303RRect(96, 76, 204, 24, 6, dm303c.white, 1, dm303c.green, 1.4))
  parts.push(dm303Txt(198, 93, 'result ← 1, k ← 2', 11.5, dm303c.ink, 'middle', '700'))
  const loop: Array<[string, string]> = [
    ['pass 1: result × 2 → 2', 'k = 2'],
    ['pass 2: result × 3 → 6', 'k = 3'],
    ['pass 3: result × 4 → 24', 'k = 4'],
    ['pass 4: result × 5 → 120', 'k = 5'],
  ]
  loop.forEach((r, i) => {
    const y = 110 + i * 30
    parts.push(dm303RRect(56, y, 284, 24, 6, dm303c.white, 1, dm303c.teal, 1.4))
    parts.push(dm303Txt(198, y + 17, r[0], 11, dm303c.ink, 'middle', '700'))
    parts.push(dm303Txt(336, y + 17, r[1], 9.5, dm303c.mid, 'start'))
  })
  parts.push(dm303Txt(198, 236, 'one accumulator, one counter — nothing is suspended', 10, dm303c.tealInk, 'middle'))
  parts.push(dm303Txt(198, 260, 'total: 4 multiplications, 0 frames', 12, dm303c.green, 'middle', '700'))
  // right panel: the recursive machine and its stack
  parts.push(dm303RRect(396, 40, 328, 238, 10, dm303c.panel2, 0.65, dm303c.orange, 2.2))
  parts.push(dm303Txt(560, 62, 'THE RECURSIVE MACHINE — the stack', 11.5, dm303c.orange, 'middle', '700'))
  parts.push(dm303RRect(476, 76, 168, 22, 6, dm303c.panel2, 1, dm303c.amber, 2))
  parts.push(dm303Txt(560, 91, 'fact(0): returns 1 at once', 10.5, dm303c.orange, 'middle', '700'))
  const stack = ['fact(1) — awaits 1 × ?', 'fact(2) — awaits 2 × ?', 'fact(3) — awaits 3 × ?', 'fact(4) — awaits 4 × ?', 'fact(5) — awaits 5 × ?']
  stack.forEach((s, i) => {
    const y = 104 + i * 26
    parts.push(dm303RRect(446, y, 228, 22, 5, dm303c.white, 1, dm303c.teal, 1.5))
    parts.push(dm303Txt(560, y + 15.5, s, 10.5, dm303c.tealInk, 'middle', '700'))
  })
  parts.push(dm303Txt(560, 250, 'five frames suspended while the base computes', 10, dm303c.tealInk, 'middle'))
  parts.push(dm303Txt(560, 270, 'the pops: 1 → 1 → 2 → 6 → 24 → 120', 11, dm303c.amber, 'middle', '700'))
  parts.push(dm303Arrow(424, 228, 424, 108, dm303c.orange, 2.2))
  parts.push(dm303Txt(410, 168, 'push', 10.5, dm303c.orange, 'end', '700'))
  parts.push(dm303Txt(380, 302, 'the pin: the iterative factorial builds 5! = 120 in 4 multiplications (no stack); the recursive factorial makes 5 nested calls for the same 120 — the stack cost', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 320, 'both machines are Θ(n) — the census of 2.3 is unchanged; what the recursion buys is the 3.1 definition verbatim, what it pays is the frames', 10.5, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 334, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the three-part proof picture: the precondition     */
/* gate → the invariant carried at every frame → the variant measure   */
/* falling to the base                                                 */
/* ------------------------------------------------------------------ */
const dm303F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE THREE-PART PROOF — PRECONDITION, INVARIANT, VARIANT', 13, dm303c.ink, 'middle', '700'))
  // station 1: the precondition gate
  parts.push(dm303Line(52, 96, 212, 96, dm303c.green, 3.2))
  parts.push(dm303Line(52, 96, 52, 160, dm303c.green, 3.2))
  parts.push(dm303Line(212, 96, 212, 160, dm303c.green, 3.2))
  parts.push(dm303Txt(132, 74, 'STATION 1 — THE PRECONDITION', 11, dm303c.green, 'middle', '700'))
  parts.push(dm303Txt(132, 124, 'n ≥ 0', 17, dm303c.green, 'middle', '700'))
  parts.push(dm303Txt(132, 148, 'the gate', 10.5, dm303c.mid, 'middle'))
  parts.push(dm303Txt(132, 182, 'the promise the caller must', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(132, 198, 'keep: fact(−1) would fall', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(132, 214, 'forever — no base below 0', 10, dm303c.ink, 'middle'))
  parts.push(dm303Arrow(226, 130, 266, 130, dm303c.amber, 2.4))
  parts.push(dm303Txt(246, 118, 'admitted', 9.5, dm303c.amber, 'middle', '700'))
  // station 2: the invariant
  parts.push(dm303RRect(272, 96, 216, 64, 10, dm303c.panel, 0.85, dm303c.amber, 2.2))
  parts.push(dm303Txt(380, 74, 'STATION 2 — THE INVARIANT', 11, dm303c.amber, 'middle', '700'))
  parts.push(dm303Txt(380, 118, 'if the call returns k!,', 11.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 138, 'the caller returns (k+1)·k! = (k+1)!', 11, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 182, 'the inductive clause of 3.1', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(380, 198, 'wearing code — true at every', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(380, 214, 'frame of the descent', 10, dm303c.ink, 'middle'))
  parts.push(dm303Arrow(496, 130, 536, 130, dm303c.amber, 2.4))
  parts.push(dm303Txt(516, 118, 'carried', 9.5, dm303c.amber, 'middle', '700'))
  // station 3: the variant
  parts.push(dm303Txt(632, 74, 'STATION 3 — THE VARIANT', 11, dm303c.tealInk, 'middle', '700'))
  const bars: number[] = [5, 4, 3, 2, 1, 0]
  bars.forEach((v, i) => {
    const x = 556 + i * 28
    const h = v === 0 ? 3 : v * 13
    parts.push(dm303Rect(x, 236 - h, 20, h, v === 0 ? dm303c.panel2 : dm303c.panel, 1, v === 0 ? dm303c.orange : dm303c.teal, 1.6))
    parts.push(dm303Txt(x + 10, 230 - h, `${v}`, 10, dm303c.tealInk, 'middle', '700'))
  })
  parts.push(dm303Txt(632, 252, 'n falls by 1 each call', 10, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(632, 268, 'to the base at 0 — well-', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(632, 284, 'ordering forbids the', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(632, 300, 'endless fall (3.2)', 10, dm303c.ink, 'middle'))
  // the certificate banner
  parts.push(dm303RRect(60, 326, 640, 44, 10, dm303c.panel2, 0.8, dm303c.orange, 2.2))
  parts.push(dm303Txt(380, 344, 'ALL THREE TOGETHER = THE CORRECTNESS CERTIFICATE', 12.5, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(380, 362, 'precondition + invariant + variant — total correctness: the right answer, and the answer arrives', 10.5, dm303c.ink, 'middle'))
  return dm303Svg(760, 382, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the recursive linear search traced on ch.2's      */
/* register [17, 23, 8, 41, 15, 29]: the head test, the recursive     */
/* rest, the worst case 6 comparisons hunting 29                       */
/* ------------------------------------------------------------------ */
const dm303F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE RECURSIVE SEARCH ON [17, 23, 8, 41, 15, 29] — HUNTING 29, THE WORST PATH', 12.5, dm303c.ink, 'middle', '700'))
  const rows: Array<{ arr: number[]; verdict: string; count: string; hit: boolean }> = [
    { arr: [17, 23, 8, 41, 15, 29], verdict: '17 = 29? no — recurse on the rest', count: '1 head test', hit: false },
    { arr: [23, 8, 41, 15, 29], verdict: '23 = 29? no — recurse on the rest', count: '2 head tests', hit: false },
    { arr: [8, 41, 15, 29], verdict: '8 = 29? no — recurse on the rest', count: '3 head tests', hit: false },
    { arr: [41, 15, 29], verdict: '41 = 29? no — recurse on the rest', count: '4 head tests', hit: false },
    { arr: [15, 29], verdict: '15 = 29? no — recurse on the rest', count: '5 head tests', hit: false },
    { arr: [29], verdict: '29 = 29? YES — found at seat 6', count: '6 head tests — the worst', hit: true },
  ]
  rows.forEach((r, i) => {
    const y = 40 + i * 46
    parts.push(dm303Txt(126, y + 21, `call ${i + 1}`, 11, dm303c.tealInk, 'end', '700'))
    r.arr.forEach((v, j) => {
      const x = 150 + j * 50
      const isHead = j === 0
      parts.push(dm303Rect(x, y, 44, 32, isHead ? (r.hit ? dm303c.panel2 : dm303c.panel) : dm303c.white, 1, isHead ? (r.hit ? dm303c.orange : dm303c.amber) : dm303c.teal, isHead ? 2.4 : 1.4))
      parts.push(dm303Txt(x + 22, y + 21, `${v}`, 12.5, isHead ? dm303c.orange : dm303c.ink, 'middle', '700'))
    })
    parts.push(dm303Txt(476, y + 21, r.verdict, 10.5, r.hit ? dm303c.orange : dm303c.ink, 'start'))
    parts.push(dm303Txt(716, r.hit ? y + 40 : y + 21, r.count, 10.5, r.hit ? dm303c.orange : dm303c.amber, 'end', '700'))
    if (i < 5) parts.push(dm303Arrow(140, y + 32, 140, y + 46, dm303c.green, 2))
  })
  parts.push(dm303Txt(140, 330, 'the head tested,', 9.5, dm303c.green, 'middle'))
  parts.push(dm303Txt(140, 344, 'the rest recurses', 9.5, dm303c.green, 'middle'))
  parts.push(dm303Txt(380, 356, 'the worst case tests every head: the target sits last — or is absent — so all n = 6 comparisons are paid, the Θ(n) census of 2.3 unchanged', 10.5, dm303c.ink, 'middle'))
  parts.push(dm303Txt(380, 374, 'hunting 41 would stop at the 4th head test — 2.1\u2019s witness; the recursion pays the linear scan\u2019s bill exactly, one head test per call', 10.5, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 392, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — binary search's interval halving: the invariant   */
/* intervals [1,16] → [9,16] → [13,16] → [15,16] → [16,16] shrinking  */
/* with the variant high − low + 1 at least halving each probe         */
/* ------------------------------------------------------------------ */
const dm303F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'BINARY SEARCH — THE INTERVAL INVARIANT, THE HALVING VARIANT (n = 16, WORST PATH)', 12, dm303c.ink, 'middle', '700'))
  const bars: Array<{ low: number; high: number; mid: number; note: string }> = [
    { low: 1, high: 16, mid: 8, note: 'probe 1 tests a[8] = 8 — under 16, so t lives right: keep [9, 16]' },
    { low: 9, high: 16, mid: 12, note: 'probe 2 tests a[12] = 12 — under 16: keep [13, 16]' },
    { low: 13, high: 16, mid: 14, note: 'probe 3 tests a[14] = 14 — under 16: keep [15, 16]' },
    { low: 15, high: 16, mid: 15, note: 'probe 4 tests a[15] = 15 — under 16: keep [16, 16]' },
    { low: 16, high: 16, mid: 16, note: 'probe 5 tests a[16] = 16 — found; an absent target empties the interval here' },
  ]
  bars.forEach((b, i) => {
    const y = 42 + i * 64
    for (let j = 1; j <= 16; j++) {
      const x = 76 + (j - 1) * 38
      const live = j >= b.low && j <= b.high
      const isMid = j === b.mid
      parts.push(dm303Rect(x, y, 36, 26, isMid ? dm303c.panel2 : live ? dm303c.panel : dm303c.white, 1, isMid ? dm303c.orange : live ? dm303c.teal : dm303c.faint, isMid ? 2.4 : 1.3))
      parts.push(dm303Txt(x + 18, y + 17.5, `${j}`, 10, live ? dm303c.ink : dm303c.mid, 'middle', live ? '700' : '500'))
    }
    const m = b.high - b.low + 1
    parts.push(dm303Txt(66, y + 16, `[${b.low}, ${b.high}]`, 11, dm303c.tealInk, 'end', '700'))
    parts.push(dm303Txt(66, y + 32, `m = ${m}`, 10.5, dm303c.amber, 'end', '700'))
    parts.push(dm303Txt(380, y + 40, b.note, 10.5, i === 4 ? dm303c.orange : dm303c.ink, 'middle'))
  })
  parts.push(dm303Txt(380, 378, 'the invariant: t, if present, lives in [low, high] — sortedness certifies every discard, and the empty interval certifies absence', 10.5, dm303c.tealInk, 'middle'))
  parts.push(dm303Txt(380, 396, 'the variant: high − low + 1 at least halves each probe — 16 → 8 → 4 → 2 → 1 — so at most ⌊log₂ 16⌋ + 1 = 5 probes, the census of 2.3 now PROVED', 10.5, dm303c.ink, 'middle', '700'))
  return dm303Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the divide-and-conquer machine: split → two       */
/* recursive solves → merge, with the per-level comparison bill at    */
/* n = 8                                                              */
/* ------------------------------------------------------------------ */
const dm303F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(244, 18, 'THE DIVIDE-AND-CONQUER MACHINE — SPLIT, SOLVE, MERGE (n = 8)', 12, dm303c.ink, 'middle', '700'))
  const box = (cx: number, y: number, w: number, h: number, label: string, stroke: string, fill: string): void => {
    parts.push(dm303RRect(cx - w / 2, y, w, h, 7, fill, 1, stroke, 1.8))
    parts.push(dm303Txt(cx, y + h / 2 + 4, label, 10.5, stroke, 'middle', '700'))
  }
  const L3: number[] = [52, 104, 156, 208, 260, 312, 364, 416]
  const L2: number[] = [78, 182, 286, 390]
  const L1: number[] = [130, 338]
  const y0 = 42, y1 = 108, y2 = 174, y3 = 240
  const h0 = 26, h1 = 24, h2 = 24, h3 = 22
  // split edges (down)
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) parts.push(dm303Line(L1[i], y0 + h0, L2[i * 2 + j], y2, dm303c.faint, 1.6))
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) parts.push(dm303Line(L2[i], y1 + h1, L3[i * 2 + j], y3, dm303c.faint, 1.6))
  parts.push(dm303Line(234, y1 + h1, 130, y0 + h0, dm303c.faint, 1.6))
  parts.push(dm303Line(234, y1 + h1, 338, y0 + h0, dm303c.faint, 1.6))
  box(234, y1, 104, h0, 'n = 8', dm303c.tealInk, dm303c.panel)
  L1.forEach((cx) => box(cx, y2, 76, h1, 'n = 4', dm303c.teal, dm303c.panel))
  L2.forEach((cx) => box(cx, y3 - 0, 56, h2, 'n = 2', dm303c.teal, dm303c.panel))
  L3.forEach((cx) => box(cx, 306, 38, h3, '1', dm303c.orange, dm303c.panel2))
  // the level rails
  parts.push(dm303Arrow(430, 300, 430, 118, dm303c.orange, 2.2))
  parts.push(dm303Txt(448, 300, 'merge: the bill', 10, dm303c.orange, 'start', '700'))
  parts.push(dm303Txt(30, 44, 'SPLIT — free', 10, dm303c.mid, 'start', '700'))
  parts.push(dm303Txt(30, 340, 'T(1) = 0: a single item is sorted', 8.0, dm303c.orange, 'start', '700'))
  // right panel: pattern + law + bill
  parts.push(dm303RRect(470, 44, 254, 118, 10, dm303c.panel, 0.85, dm303c.green, 2))
  parts.push(dm303Txt(597, 64, 'THE PATTERN', 11.5, dm303c.green, 'middle', '700'))
  parts.push(dm303Txt(484, 86, '1 SPLIT — halve the register (no comparisons)', 10, dm303c.ink, 'start'))
  parts.push(dm303Txt(484, 106, '2 SOLVE — sort each half by the same machine', 10, dm303c.ink, 'start'))
  parts.push(dm303Txt(484, 126, '3 COMBINE — merge the two sorted runs', 10, dm303c.ink, 'start'))
  parts.push(dm303Txt(484, 146, 'the call tree BRANCHES: two children per frame', 10, dm303c.tealInk, 'start', '700'))
  parts.push(dm303RRect(470, 178, 254, 84, 10, dm303c.panel2, 0.8, dm303c.orange, 2))
  parts.push(dm303Txt(597, 198, 'THE COMPARISON LAW', 11.5, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(597, 220, 'T(n) = 2T(n/2) + (n−1),  T(1) = 0', 11.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(597, 240, 'the merge is the only bill — the split is arithmetic', 9.5, dm303c.ink, 'middle'))
  parts.push(dm303RRect(470, 278, 254, 128, 10, dm303c.panel, 0.85, dm303c.teal, 2))
  parts.push(dm303Txt(597, 298, 'THE MERGE BILL AT n = 8', 11, dm303c.tealInk, 'middle', '700'))
  parts.push(dm303Txt(597, 320, 'bottom: 4 merges of 2 — ≤ 1 each = 4', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(597, 340, 'middle: 2 merges of 4 — ≤ 3 each = 6', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(597, 360, 'top: 1 merge of 8 — ≤ 7', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(597, 386, 'T(8) = 4 + 6 + 7 = 17', 12.5, dm303c.tealInk, 'middle', '700'))
  return dm303Svg(760, 422, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the merge-sort law: the six pinned values          */
/* 1, 5, 17, 49, 129, 321 against the closed form n·log₂ n − n + 1,    */
/* with bubble's quadratic bill for scale                              */
/* ------------------------------------------------------------------ */
const dm303F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE MERGE-SORT LAW — SIX PINNED VALUES ON THE CLOSED FORM, BUBBLE FOR SCALE', 12, dm303c.ink, 'middle', '700'))
  const base = 340, top = 64
  const y = (p: number) => base - p * 0.1333
  for (const p of [0, 500, 1000, 1500, 2000]) {
    parts.push(dm303Line(96, y(p), 706, y(p), dm303c.faint, 1.4))
    parts.push(dm303Txt(84, y(p) + 4, `${p.toLocaleString('en-US')}`, 10, dm303c.mid, 'end'))
  }
  parts.push(dm303Line(96, base, 716, base, dm303c.green, 2.6))
  parts.push(dm303Head(722, base, 1, 0, dm303c.green))
  parts.push(dm303Line(96, base, 96, top, dm303c.green, 2.6))
  parts.push(dm303Head(96, top - 6, 0, -1, dm303c.green))
  parts.push(dm303Txt(96, 50, 'worst-case comparisons', 10, dm303c.ink, 'middle', '700'))
  const X = [128, 236, 344, 452, 560, 668]
  const N = ['n = 2', 'n = 4', 'n = 8', 'n = 16', 'n = 32', 'n = 64']
  const Tm = [1, 5, 17, 49, 129, 321]
  const Tb = [1, 6, 28, 120, 496, 2016]
  parts.push(dm303Poly(X.map((x, i) => [x, y(Tb[i])]), 'none', 0, dm303c.red, 2.6))
  parts.push(dm303Poly(X.map((x, i) => [x, y(Tm[i])]), 'none', 0, dm303c.teal, 3.2))
  X.forEach((x, i) => {
    parts.push(dm303Dot(x, y(Tb[i]), dm303c.red, 4.5))
    parts.push(dm303Dot(x, y(Tm[i]), dm303c.teal, 5.5))
    parts.push(dm303Txt(x, base + 22, N[i], 10.5, dm303c.ink, 'middle', '700'))
    parts.push(dm303Halo(x, y(Tm[i]) - 13, `${Tm[i]}`, 11.5, dm303c.tealInk, 'middle', '700'))
  })
  parts.push(dm303Halo(452, y(120) - 13, '120', 10.5, dm303c.red, 'middle', '700'))
  parts.push(dm303Halo(560, y(496) - 13, '496', 10.5, dm303c.red, 'middle', '700'))
  parts.push(dm303Halo(668, y(2016) - 13, '2,016', 11.5, dm303c.red, 'middle', '700'))
  parts.push(dm303Line(118, 46, 146, 46, dm303c.teal, 3))
  parts.push(dm303Txt(152, 50, 'merge sort: n·log₂ n − n + 1 at the powers of two', 10.5, dm303c.tealInk, 'start', '700'))
  parts.push(dm303Line(480, 46, 508, 46, dm303c.red, 2.6))
  parts.push(dm303Txt(514, 50, 'bubble sort: n(n−1)/2', 10.5, dm303c.red, 'start', '700'))
  parts.push(dm303Txt(380, 374, 'every merge-sort station sits on the closed form: 2·1−2+1 = 1, 4·2−4+1 = 5, 8·3−8+1 = 17, 16·4−16+1 = 49, 32·5−32+1 = 129, 64·6−64+1 = 321', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(380, 392, 'both curves start equal at n = 2 — then part: at n = 64 merge sort pays 321 against bubble\u2019s 2,016, and the gap grows without bound', 10, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 408, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the chapter synthesis map: 3.1 the objects →       */
/* 3.2 the certificates → 3.3 the machines certified, and the book    */
/* ahead                                                               */
/* ------------------------------------------------------------------ */
const dm303F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'THE CHAPTER IN ONE MAP — 3.1 THE OBJECTS, 3.2 THE CERTIFICATES, 3.3 THE MACHINES', 12, dm303c.ink, 'middle', '700'))
  const station = (x: number, num: string, name: string, role: string, stroke: string, fill: string, lines: string[]): void => {
    parts.push(dm303RRect(x, 44, 210, 216, 10, fill, 0.9, stroke, 2.2))
    parts.push(dm303Txt(x + 105, 66, num, 11, stroke, 'middle', '700'))
    parts.push(dm303Txt(x + 105, 86, name, 10, dm303c.ink, 'middle', '700'))
    parts.push(dm303RRect(x + 28, 98, 154, 24, 6, dm303c.white, 1, stroke, 1.6))
    parts.push(dm303Txt(x + 105, 115, role, 11, stroke, 'middle', '700'))
    lines.forEach((s, i) => parts.push(dm303Txt(x + 105, 144 + i * 22, s, 9.5, dm303c.ink, 'middle')))
  }
  station(30, 'STATION 3.1', 'Recursive Definitions', 'THE OBJECTS', dm303c.green, dm303c.panel, [
    '0! = 1 → 5! = 120',
    'Fibonacci 1, 1, 2, …, 144',
    'Hanoi 1023 = 2¹⁰ − 1',
    'the odds 1, 3, 5, 7, 9, 11',
    'Collatz — no proof of ending',
  ])
  station(275, 'STATION 3.2', 'Strong Induction &amp; the Proof Census', 'THE CERTIFICATES', dm303c.amber, dm303c.panel, [
    'postage n ≥ 12; Frobenius 11',
    'odds law 1+3+⋯+(2n−1) = n²',
    'FTA: 30 = 2·3·5 exists',
    'well-ordering — the anchor',
    'the descent of √2 from 1.4',
  ])
  station(520, 'STATION 3.3', 'Recursive Algorithms &amp; Correctness', 'THE MACHINES, CERTIFIED', dm303c.tealInk, dm303c.panel2, [
    '5 nested calls vs 4 multiplies',
    'worst 6 on the register; n − 1 = 4',
    'probes 16 → 5, 100 → 7, 10⁶ → 20',
    'T(8) = 17 … T(64) = 321',
    'precondition + invariant + variant',
  ])
  parts.push(dm303Arrow(242, 152, 273, 152, dm303c.orange, 2.4))
  parts.push(dm303Txt(258, 278, 'defines', 10, dm303c.orange, 'middle', '700'))
  parts.push(dm303Arrow(487, 152, 518, 152, dm303c.orange, 2.4))
  parts.push(dm303Txt(503, 278, 'certifies', 10, dm303c.orange, 'middle', '700'))
  // the book ahead
  parts.push(dm303RRect(30, 290, 700, 148, 10, dm303c.panel2, 0.75, dm303c.orange, 2.2))
  parts.push(dm303Txt(380, 314, 'THE BOOK AHEAD', 12.5, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(214, 338, 'CHAPTER 4 — Advanced Counting, at depth:', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(214, 358, 'the 2ⁿ and n! rungs of 2.3\u2019s tractability wall,', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(214, 378, 'pinned there as growth, owned here as counts —', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(214, 398, 'subsets, permutations, and their censuses', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(214, 420, '— the counting theorems this book owes the wall', 10, dm303c.ink, 'middle'))
  parts.push(dm303Line(430, 330, 430, 424, dm303c.faint, 1.6))
  parts.push(dm303Txt(575, 338, 'THE CS SHELF, by book:', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(575, 358, 'Algorithms — the master theorem;', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(575, 378, 'Data Structures — the implementations;', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(575, 398, 'Theory of Computation — the classes;', 10, dm303c.ink, 'middle'))
  parts.push(dm303Txt(575, 418, 'Mathematical Logic — the halting problem', 10, dm303c.ink, 'middle'))
  return dm303Svg(760, 456, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the probe count verified by halving: the      */
/* n = 16 survivor chain 16 → 8 → 4 → 2 → 1 → 0, five probes, the     */
/* rung check ⌊log₂ 16⌋ + 1 = 5                                        */
/* ------------------------------------------------------------------ */
const dm303S1 = (): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'S1 — THE PROBE COUNT VERIFIED BY HALVING: n = 16 IN 5 PROBES', 12.5, dm303c.ink, 'middle', '700'))
  const chain = [16, 8, 4, 2, 1, 0]
  chain.forEach((v, i) => {
    const x = 66 + i * 112
    const empty = v === 0
    parts.push(dm303RRect(x, 64, 84, 40, 9, empty ? dm303c.panel2 : dm303c.panel, 1, empty ? dm303c.amber : dm303c.teal, 2.2))
    parts.push(dm303Txt(x + 42, 90, empty ? 'empty' : `${v}`, 13, empty ? dm303c.orange : dm303c.tealInk, 'middle', '700'))
    if (i < 5) {
      parts.push(dm303Arrow(x + 84, 84, x + 112, 84, dm303c.orange, 2.2))
      parts.push(dm303Halo(x + 98, 50, `probe ${i + 1}`, 9.5, dm303c.orange, 'middle', '700'))
      parts.push(dm303Txt(x + 98, 122, i === 4 ? 'the last seat tested — gone' : `${v} → at most ${v / 2}`, 9.5, dm303c.mid, 'middle'))
    }
  })
  parts.push(dm303Txt(380, 160, 'the variant ledger: the interval size high − low + 1 runs 16 → 8 → 4 → 2 → 1 → 0 — each surviving probe at least halves it', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 180, 'the rung check: 16 = 2⁴, so ⌊log₂ 16⌋ = 4 and the census reads 4 + 1 = 5 probes worst case — tight for both verdicts', 10.5, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 200, 'The probe count verified by halving: the interval size chain sixteen, eight, four, two, one, empty, five orange probes, with the rung check four plus one equals five', 'One row of six rounded boxes holding sixteen, eight, four, two, one and an amber empty, joined left to right by five orange arrows each labelled probe one through probe five. Beneath each arrow the halving annotation such as sixteen to at most eight, with the last reading the last seat tested, gone. Footnotes: the variant ledger — the interval size high minus low plus one at least halves each probe — and the rung check, sixteen equals two to the fourth, so the census reads five probes worst case.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a call count computed: fact(5) and its five   */
/* nested calls, with the return values multiplying back up           */
/* ------------------------------------------------------------------ */
const dm303S2 = (): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'S2 — A CALL COUNT COMPUTED: fact(5) MAKES 5 NESTED CALLS', 12.5, dm303c.ink, 'middle', '700'))
  const frames = ['fact(5)', 'fact(4)', 'fact(3)', 'fact(2)', 'fact(1)', 'fact(0)']
  const rets = ['120', '24', '6', '2', '1', '1']
  frames.forEach((f, i) => {
    const x = 58 + i * 108
    const base = i === 5
    parts.push(dm303RRect(x, 60, 90, 40, 8, base ? dm303c.panel2 : dm303c.panel, 1, base ? dm303c.orange : dm303c.teal, 2))
    parts.push(dm303Txt(x + 45, 85, f, 12, base ? dm303c.orange : dm303c.tealInk, 'middle', '700'))
    parts.push(dm303Halo(x + 45, 126, rets[i], 12, dm303c.amber, 'middle', '700'))
    if (i < 5) {
      parts.push(dm303Arrow(x + 90, 80, x + 108, 80, dm303c.green, 2))
      parts.push(dm303Halo(x + 99, 48, `call ${i + 1}`, 9.5, dm303c.green, 'middle', '700'))
    }
  })
  parts.push(dm303Txt(380, 158, 'the calls beneath fact(5): fact(4), fact(3), fact(2), fact(1), fact(0) — FIVE nested calls; the law is n nested calls for n!', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 178, 'the returns multiply up: 1 → 1 → 2 → 6 → 24 → 120 — five multiplications on the way up, against the iterative loop\u2019s four', 10.5, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 198, 'A call count computed: the chain fact of five down to fact of zero, five green call arrows, and the return values one hundred twenty, twenty-four, six, two, one, one beneath the frames', 'One row of six rounded frames from fact of five to fact of zero, the base frame orange, joined by five green arrows labelled call one through call five. Beneath each frame its return value in amber: one hundred twenty, twenty-four, six, two, one, one. Footnotes: five nested calls beneath the initial call, the law being n nested calls for n factorial; and the returns multiply up through one, one, two, six, twenty-four, one hundred twenty — five multiplications against the loop\u2019s four.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the closed form checked at n = 8: the merge   */
/* bill 4 + 6 + 7 = 17, verified by the recurrence and by             */
/* 8·log₂ 8 − 8 + 1 = 17                                              */
/* ------------------------------------------------------------------ */
const dm303S3 = (): string => {
  const parts: string[] = []
  parts.push(dm303Txt(380, 18, 'S3 — THE CLOSED FORM CHECKED AT n = 8: T(8) = 17 BOTH WAYS', 12.5, dm303c.ink, 'middle', '700'))
  const rows: Array<{ label: string; cost: number; note: string }> = [
    { label: 'the bottom merges: 4 × (2 − 1) = 4', cost: 4, note: 'four merges of two singles, at most 1 comparison each' },
    { label: 'the middle merges: 2 × (4 − 1) = 6', cost: 6, note: 'two merges of sorted pairs, at most 3 each' },
    { label: 'the top merge: 1 × (8 − 1) = 7', cost: 7, note: 'one merge of the sorted halves, at most 7' },
  ]
  rows.forEach((r, i) => {
    const y = 42 + i * 58
    parts.push(dm303RRect(60, y, r.cost * 30, 38, 8, dm303c.panel, 1, dm303c.teal, 2))
    parts.push(dm303Txt(60 + r.cost * 30 + 14, y + 25, `${r.cost}`, 14, dm303c.tealInk, 'start', '700'))
    parts.push(dm303Txt(60, y + 50, r.label, 10.5, dm303c.ink, 'start', '700'))
    parts.push(dm303Txt(300, y + 50, r.note, 10, dm303c.tealInk, 'start'))
  })
  parts.push(dm303RRect(60, 222, 336, 40, 8, dm303c.panel2, 1, dm303c.amber, 2.2))
  parts.push(dm303Txt(228, 247, 'T(8) = 4 + 6 + 7 = 17', 14, dm303c.orange, 'middle', '700'))
  parts.push(dm303Txt(430, 236, 'check 1 — the recurrence:', 10.5, dm303c.ink, 'start', '700'))
  parts.push(dm303Txt(430, 254, 'T(8) = 2T(4) + 7 = 2 × 5 + 7 = 17 ✓', 10.5, dm303c.tealInk, 'start'))
  parts.push(dm303Txt(380, 288, 'check 2 — the closed form: 8·log₂ 8 − 8 + 1 = 24 − 8 + 1 = 17 ✓ — the law and the closed form agree at every power of two', 10.5, dm303c.ink, 'middle', '700'))
  parts.push(dm303Txt(380, 308, 'the level law behind it: level j of the merge pays n − 2ʲ comparisons in total — 7, 6, 4 for j = 0, 1, 2 at n = 8, summing to n·log₂ n − n + 1', 10, dm303c.tealInk, 'middle'))
  return dm303Svg(760, 326, 'The closed form checked at eight: three teal bars of widths four, six and seven for the merge levels, total seventeen, with the recurrence check two times five plus seven and the closed form check twenty-four minus eight plus one', 'Three horizontal teal bars with widths proportional to four, six and seven, labelled the bottom merges four times one, the middle merges two times three, and the top merge one times seven, with per-level notes. An amber banner totals T of eight equals four plus six plus seven equals seventeen. Checks follow: the recurrence reading two times T of four plus seven equals seventeen, and the closed form reading eight times log base two of eight minus eight plus one equals seventeen. A footnote gives the level law: level j pays n minus two to the j comparisons, summing to n log n minus n plus one.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 3.3 — the chapter synthesis close        */
/* ------------------------------------------------------------------ */
export const lessonDm303: Lesson = {
  id: 'dm-recursive-algorithms-and-their-correctness',
  number: '3.3',
  title: 'Recursive Algorithms and Their Correctness',
  concepts: [
    'recursive algorithm',
    'correctness proof',
    'the invariant',
    'the variant (termination)',
    'divide and conquer',
    'program verification',
  ],
  objectives: [
    'Define the recursive algorithm — a function that calls itself on a strictly smaller input, anchored at a base case — and trace fact(5) down its 5 nested calls to the base 0! = 1 and back up the multiplications to 120.',
    'Price the stack honestly: set the iterative factorial\u2019s 4 multiplications for 5! = 120 — no stack, one accumulator — against the recursive machine\u2019s 5 nested calls, and read the call tree as the recursion\u2019s bookkeeping bill.',
    'Certify a recursive algorithm with the three-part pattern — precondition, invariant, variant — run all three on the factorial, and state the chapter thesis: a correctness proof is an induction proof wearing code.',
    'Prove the recursive linear search correct by induction on the register length — worst case 6 comparisons on [17, 23, 8, 41, 15, 29] — and the recursive maximum\u2019s n − 1 = 4 comparisons on [7, 12, 3, 19, 8].',
    'Prove binary search\u2019s interval invariant and its halving variant high − low + 1, closing 2.3\u2019s probe census — 16 → 5, 100 → 7, 1,000,000 → 20 — as a theorem with the sorted precondition stated.',
    'Run merge sort\u2019s comparison law T(n) = 2T(n/2) + (n−1) through T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321 to the closed form n·log₂ n − n + 1, and name partial against total correctness.',
  ],
  prerequisites: ['dm-recursive-definitions', 'dm-strong-induction-well-ordering-and-the-proof-census'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter closes with certificates               */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A chapter that began with a definition ends with a certificate. Lesson 3.1, Recursive Definitions, built the objects — the factorial anchored at 0! = 1 and climbing to 5! = 120, the Fibonacci register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, the Towers of Hanoi paying 7 moves for 3 disks and 1023 = 2¹⁰ − 1 for 10, the set recursion generating the odds 1, 3, 5, 7, 9, 11 — and it kept the Collatz recursion with its honest note: no proof of termination is known. Lesson 3.2, Strong Induction, Well-Ordering and the Proof Census, built the certificates — weak induction, strong induction, and the minimal-counterexample descent, all anchored on well-ordering, the principle that every nonempty set of nonnegative integers has a least element. This lesson welds the two halves of the chapter together: the definitions become ALGORITHMS — code that calls itself — and the proof methods become CORRECTNESS CERTIFICATES, machines for showing that the code returns the right answer, and that it returns at all. The chapter\u2019s thesis, stated once here and then earned six ways before the page closes: a correctness proof is an induction proof wearing code.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the recursive machine itself: the factorial compiled from its 3.1 definition, traced through its 5 nested calls down to the base and back up to 120, with the stack priced honestly against the iterative twin\u2019s 4 multiplications. Second, the three-part proof — precondition, invariant, variant — the pattern that certifies every machine in this lesson, run in full on the factorial. Third, the search family certified: the recursive linear search paying its worst 6 comparisons on chapter 2\u2019s register [17, 23, 8, 41, 15, 29], and the recursive binary search whose halving variant finally PROVES the probe census of 2.3 — 16 → 5, 100 → 7, 1,000,000 → 20 — closing that lesson\u2019s data as a theorem. Fourth, divide and conquer: merge sort, the pattern\u2019s canonical case, whose comparison law T(n) = 2T(n/2) + (n−1) climbs through T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321 to the closed form n·log₂ n − n + 1. Fifth, the discipline named: program verification, partial correctness against total correctness, and the halting question of 2.1 revisited — for these machines termination is a theorem, while the general halting problem stays undecidable, a door the Mathematical Logic book owns. Sixth, the chapter in one page: the synthesis census that reads 3.1\u2019s objects, 3.2\u2019s certificates and 3.3\u2019s machines off a single table, and the book\u2019s map re-issued.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE RECURSIVE MACHINE                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Recursive Machine' },
    {
      kind: 'para',
      text: 'Lesson 3.1 asked what a recursive DEFINITION is and answered with a two-clause contract: a base clause that fixes the anchor, and a recursive clause that builds every later member from earlier ones. A recursive ALGORITHM is the same contract compiled into a procedure — a function that calls itself on a strictly smaller input, with a base case that answers without calling. The five properties of an algorithm from lesson 2.1, Algorithms as Objects — input, output, definiteness, finiteness, effectiveness — still govern, and finiteness is the property recursion endangers most: a loop that never ends was 2.1\u2019s trap, and a recursion that never reaches its base is the same trap wearing a smarter coat. That is why this lesson certifies every machine it builds: definition alone says what the code MEANS, and only the proof census of 3.2 says what it DOES — for every input the precondition admits.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Recursive algorithm',
      text: 'A recursive algorithm is an algorithm whose body invokes itself on an argument strictly closer to a base case, together with at least one base case that returns without any self-invocation. Thus, every call either hits the base and answers at once, or reduces the input by the recursion\u2019s measure and hands a strictly smaller problem to the next call. The two clauses are exactly 3.1\u2019s contract — base plus recursive clause — compiled into code, and the strictly-smaller condition is what 3.2\u2019s well-ordering will convert into a termination proof: a measure that cannot fall forever.',
    },
    {
      kind: 'algorithm',
      title: 'The recursive factorial — the 3.1 definition compiled (precondition: n ≥ 0)',
      lines: [
        { code: 'GIVEN an integer n with n ≥ 0', note: 'the precondition is part of the contract — the machine is only promised nonnegative inputs' },
        { code: 'FUNCTION fact(n):' },
        { code: '    IF n = 0: RETURN 1                // the base case: 0! = 1, the 3.1 anchor' },
        { code: '    ELSE: RETURN n × fact(n − 1)      // the recursive clause: (k+1)! = (k+1)·k!' },
      ],
      note: 'Two clauses, one call. The base answers without calling; the clause hands fact a strictly smaller argument — n − 1 — so every descent from n ≥ 0 reaches 0.',
    },
    {
      kind: 'para',
      text: 'Run it on n = 5 and watch the shape of the work. fact(5) cannot answer yet: its answer is 5 × fact(4), and fact(4) has not run. So fact(5) suspends itself and calls fact(4); fact(4) suspends and calls fact(3); fact(3) calls fact(2); fact(2) calls fact(1); fact(1) calls fact(0) — and fact(0), the base, answers 1 at once, no call, no suspension. That descent is 5 nested calls — fact(4), fact(3), fact(2), fact(1), fact(0) — stacked beneath the initial call fact(5), and Figure F1 draws the whole tree. Then the returns walk back up the same tree, one multiplication per frame: fact(1) returns 1 × 1 = 1, fact(2) returns 2 × 1 = 2, fact(3) returns 3 × 2 = 6, fact(4) returns 4 × 6 = 24, and fact(5) finally returns 5 × 24 = 120. The register of intermediate answers reads 1 → 1 → 2 → 6 → 24 → 120: the recursion spends its whole budget on the way DOWN, and assembles the answer on the way UP.',
    },
    {
      kind: 'figure',
      caption: 'The call tree of the recursive factorial on n = 5: the descent makes 5 nested calls — fact(4), fact(3), fact(2), fact(1), fact(0) — down to the base 0! = 1, and the returns multiply back up through 1 → 1 → 2 → 6 → 24 → 120. Each frame on the left awaits one multiplication; the amber column on the right is the register of returns, one per frame, with the base answering at once. The call tree of a single-self-call recursion is a chain — one call per level; divide and conquer, in Figure F6, will branch it.',
      svg: dm303F1(
        'The call tree of the recursive factorial on five: five nested calls descend to the base case zero factorial equals one, and the returns multiply back up to one hundred twenty',
        'A vertical chain of six rounded frames, teal with amber base, from fact of five at the top down to fact of zero at the bottom, joined by green arrows labelled call one through call five. Left of each frame is its pending clause such as awaits five times fact of four; right of each frame in amber is its return such as returns five times twenty-four equals one hundred twenty, with the base frame returning one at once. Side rails mark the descent on the left and the return on the right, and footnotes state that the base anchors everything, that the returns assemble the answer on the way out, and that the stack cost is the five suspended frames.',
      ),
    },
    {
      kind: 'para',
      text: 'Now build the same 120 with a machine that never calls itself. An accumulator and a counter are all the iterative factorial needs: hold the running product in one register, walk a counter from 2 to n, multiply once per pass. It is the accumulator of 2.1 in its natural habitat — the same machine that summed 1 + 2 + ⋯ + 100 in 99 additions — and its trace on 5! is fully visible in four lines of arithmetic: 1 × 2 = 2, then 2 × 3 = 6, then 6 × 4 = 24, then 24 × 5 = 120. The engine\u2019s pin, worth reciting cold: the iterative factorial builds 5! = 120 in 4 multiplications — no stack. The count is exact, not estimated: the counter takes the values 2, 3, 4, 5, and each pass buys exactly one multiplication, so n! costs n − 1 of them.',
    },
    {
      kind: 'algorithm',
      title: 'The iterative factorial — an accumulator and a counter (no stack)',
      lines: [
        { code: 'GIVEN an integer n with n ≥ 0' },
        { code: 'SET result ← 1' },
        { code: 'FOR k = 2 TO n:' },
        { code: '    SET result ← result × k      // one multiplication per pass' },
        { code: 'RETURN result' },
      ],
      note: 'The loop runs n − 1 passes for n ≥ 2 — 4 multiplications at n = 5 — and the machine\u2019s entire memory is one accumulator and one counter. Nothing is ever suspended.',
    },
    {
      kind: 'para',
      text: 'Set the two machines side by side and price the difference honestly, because recursion\u2019s cost is invisible until you ask where the intermediate work LIVES. While fact(0) computes its 1, five frames — fact(5), fact(4), fact(3), fact(2), fact(1) — sit suspended, each holding its own value of n and its place in the multiplication line; the run-time stack is precisely that shelf of suspended frames, and Figure F2 draws it against the iterative machine\u2019s flat memory. The pin, priced: the recursive factorial makes 5 nested calls for the same 120 — the stack cost. The recursion also multiplies five times on the way up — once per returning frame — where the loop multiplies four times, because the frame fact(1) must still compute 1 × fact(0) = 1 × 1, a multiplication the loop skips by starting its accumulator at 1 and counting from k = 2. Both machines are Θ(n) on the census of 2.3: the class is unchanged, and what changes is the constant and the kind of bookkeeping. The loop pays in a counter; the recursion pays in frames — and the frames are exactly the suspended promises "multiply by me once the answer below arrives."',
    },
    {
      kind: 'figure',
      caption: 'The stack price, drawn: the iterative factorial\u2019s four passes — 1 × 2 = 2, × 3 = 6, × 4 = 24, × 5 = 120 — against the recursive machine\u2019s five suspended frames fact(5) down to fact(1), each awaiting one multiplication, with the base frame fact(0) answering 1 at once and the pops multiplying back up 1 → 1 → 2 → 6 → 24 → 120. The pin reads: 4 multiplications and no stack, or 5 nested calls and the five-frame stack — the same 120, the same Θ(n) class, different bookkeeping.',
      svg: dm303F2(
        'The stack price: the iterative factorial computes one hundred twenty in four multiplications with no stack, while the recursive factorial suspends five frames on the run-time stack for the same answer',
        'Two panels. The left, emerald, is the iterative twin: result set to one, then four passes labelled result times two equals two, times three equals six, times four equals twenty-four, times five equals one hundred twenty — one accumulator, one counter, nothing suspended, total four multiplications and zero frames. The right, orange, is the recursive machine: a stack of five white frames, fact of one through fact of five, each awaiting one multiplication, with the amber base frame fact of zero returning one at once above them; a push arrow climbs the stack and the pops multiply back up through one, one, two, six, twenty-four, one hundred twenty. Footnotes restate the pin — four multiplications with no stack against five nested calls — and that both machines are Θ(n), the census unchanged.',
      ),
    },
    {
      kind: 'para',
      text: 'The factorial is the chapter\u2019s opening example, not its whole story, because the two-clause contract compiles far more than arithmetic. The same shape — test the head, recurse on the rest — runs the entire scan family that lesson 2.1 built loop by loop: the search, the maximum, and, in this lesson\u2019s fourth section, the sorter. Here is the recursive maximum, the machine 2.1 traced as the running scan 7 → 12 → 12 → 19 → 19, now written as a function that calls itself on a register one seat shorter:',
    },
    {
      kind: 'algorithm',
      title: 'The recursive maximum — head against the maximum of the rest',
      lines: [
        { code: 'GIVEN a nonempty register a₁, a₂, …, aₙ' },
        { code: 'FUNCTION maxReg(a₁, …, aₙ):' },
        { code: '    IF n = 1: RETURN a₁                     // the base: one item is its own maximum' },
        { code: '    SET m ← maxReg(a₂, …, aₙ)               // the recursive rest — n − 1 seats' },
        { code: '    IF a₁ ≥ m: RETURN a₁                    // one comparison per frame' },
        { code: '    ELSE: RETURN m' },
      ],
      note: 'The measure is the register length: each call drops the head and recurses on n − 1 seats, so every descent from n ≥ 1 reaches the singleton base — the variant that section two will name.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the recursive maximum on [7, 12, 3, 19, 8]',
      steps: [
        'Run the descent: maxReg([7, 12, 3, 19, 8]) needs maxReg([12, 3, 19, 8]), which needs maxReg([3, 19, 8]), which needs maxReg([19, 8]), which needs maxReg([8]) — the singleton base returns 8 at once. Four nested calls beneath the initial one, one seat dropped per call.',
        'Climb the returns: maxReg([19, 8]) compares 19 ≥ 8 and returns 19; maxReg([3, 19, 8]) compares 3 ≥ 19 and returns 19; maxReg([12, 3, 19, 8]) compares 12 ≥ 19 and returns 19; maxReg([7, 12, 3, 19, 8]) compares 7 ≥ 19 and returns 19.',
        'Count the work: one comparison per returning frame, four frames returning — n − 1 = 4 comparisons, exactly the bill 2.1\u2019s iterative scan paid when it traced 7 → 12 → 12 → 19 → 19 on the same register.',
        'Conclude: the answer is 19, the worst case is n − 1 comparisons whatever the register\u2019s order, and the class is Θ(n) — the recursion changes the SHAPE of the bookkeeping (frames instead of seats), never the census.',
      ],
      answer: '19 — found in n − 1 = 4 comparisons: the recursive maximum pays the same linear bill as 2.1\u2019s scan, one comparison per returning frame instead of one per seat.',
    },
    /* -------------------------------------------------------------- */
    /* 2. CORRECTNESS: THE THREE-PART PROOF                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Correctness: The Three-Part Proof' },
    {
      kind: 'para',
      text: 'Section one built machines; this section builds the certificates that make them trustworthy, and the pattern is small enough to carry in one breath: PRECONDITION, INVARIANT, VARIANT. The precondition is the promise — what must hold before the machine is allowed to start. The invariant is the property that survives — what holds at every frame of the descent, granted that it held for the frame below. The variant is the falling measure — a quantity that strictly decreases with every call and cannot decrease forever, which is what converts "the recursion seems to close in on its base" into "the recursion terminates." Three clauses, three duties: the gate keeps illegitimate inputs out, the carried property delivers the right answer, and the arrival guarantee delivers an answer at all. The CS shelf owns the formal discipline — its Mathematical Logic and Theory of Computation books industrialize it — but the mathematics of every certificate in this lesson is entirely this chapter\u2019s.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The three-part correctness pattern',
      text: 'To certify a recursive algorithm, prove three clauses. (1) The PRECONDITION: state precisely what the caller must guarantee — the machine is certified only on those inputs. (2) The INVARIANT: prove that if every recursive call on the smaller input returns its correct answer, then the current call returns its correct answer — the inductive clause of the definition, restated as a fact about code. (3) The VARIANT: exhibit a measure taking values in the nonnegative integers that strictly falls at each recursive call — 3.2\u2019s well-ordering then forbids the endless fall, and the recursion terminates. Thus precondition + invariant + variant is total correctness: on every admitted input, the machine halts and returns the right answer.',
    },
    {
      kind: 'para',
      text: 'Run the pattern on the factorial, station by station. The PRECONDITION is n ≥ 0: the factorial of 3.1 is defined on exactly the nonnegative integers, and the machine inherits the domain. The gate is load-bearing, not decoration — call fact(−1) and the machine dutifully computes −1 × fact(−2), which calls fact(−3), which calls fact(−4, −5, −6, …): the argument falls forever away from the base 0, and finiteness — 2.1\u2019s fourth property — fails. Nothing about the code "looks wrong"; the certificate is simply silent about inputs the precondition excludes. The INVARIANT is the inductive clause wearing code: if the recursive call fact(k) returns k!, then the caller returns (k+1)·k! = (k+1)!, which is exactly what the recursive clause of 3.1 says the next factorial is. The VARIANT is n itself: each call receives exactly one less — 5 → 4 → 3 → 2 → 1 → 0 — and a measure that falls by 1 through the nonnegative integers must hit 0, where the base answers 1 without calling. Figure F3 draws the three stations and the certificate they compose.',
    },
    {
      kind: 'figure',
      caption: 'The three-part proof picture: the precondition gate (n ≥ 0 — the promise the caller must keep, with fact(−1) falling forever below the base), the invariant carried at every frame (if the call returns k!, the caller returns (k+1)·k! = (k+1)! — the inductive clause of 3.1 wearing code), and the variant measure falling (n drops 5 → 4 → 3 → 2 → 1 → 0, and well-ordering forbids the endless fall). All three together compose the correctness certificate: total correctness — the right answer, and the answer arrives.',
      svg: dm303F3(
        'The three-part proof picture: a precondition gate, the invariant carried at every frame, and the variant measure falling to the base, together composing the correctness certificate',
        'Three stations left to right. Station one is a gate of two green posts and a crossbar labelled n greater than or equal to zero, the promise the caller must keep, with a note that fact of minus one would fall forever since no base lies below zero. Station two is an amber panel: the invariant — if the call returns k factorial, the caller returns k plus one times k factorial, the inductive clause of lesson 3.1 wearing code, true at every frame. Station three shows teal bars of heights five, four, three, two, one and zero: the variant, n falling by one each call to the base, with well-ordering forbidding the endless fall. A banner beneath gathers all three into the correctness certificate: precondition plus invariant plus variant equals total correctness.',
      ),
    },
    {
      kind: 'equation',
      latex: 'R(0): \\; \\text{fact}(0) = 1; \\qquad \\forall k \\ge 0: \\; R(k) \\Rightarrow R(k{+}1) \\quad \\Longrightarrow \\quad \\forall n \\ge 0: \\; R(n) \\tag{3.9}',
      note: 'The factorial\u2019s certificate as a schema, with R(k) reading "on input k, fact returns k!": the base R(0) is the anchor, and the implication is the invariant — the inductive clause of 3.1, word for word. This is 3.2\u2019s weak induction schema with a program in the predicate: the correctness proof IS an induction proof wearing code.',
    },
    {
      kind: 'para',
      text: 'Read that display slowly, because it is the chapter\u2019s thesis in one line. The statement proved is not about numbers; it is about a MACHINE — "on input n, fact returns n!" — and yet the proof structure is 3.2\u2019s induction verbatim. The dictionary runs item by item: the base case R(0) is the anchor of 3.1; the inductive step is the invariant carried frame by frame up the call chain; the variant is the falling measure that 3.2\u2019s well-ordering converts into a termination guarantee; and the universal conclusion "for every n ≥ 0" is exactly what a correctness proof must deliver — not "it worked on the inputs I tried" but every admitted input, at once, by one schema. 3.1 defined recursive objects, 3.2 industrialized the proof methods, and 3.3\u2019s discovery is that the same engine certifies programs: an induction proof, wearing code, is a correctness proof.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Partial and total correctness, named now and owned in section five',
      text: 'The invariant and the variant pay different halves of the certificate, and the distinction has names. PARTIAL CORRECTNESS is the invariant\u2019s half: IF the machine halts, its answer is right — nothing is claimed about arrival. TOTAL CORRECTNESS adds the variant\u2019s half: the machine DOES halt, so partial correctness becomes an unconditional guarantee. The difference is not academic — the Collatz recursion of 2.1 and 3.1 is plausibly partially correct for the question "does the path reach 1?" on every tested input, but after a century no one owns a variant for it, so no one owns total correctness, and the halting question stays open. Every machine in this lesson carries a proved variant, which is precisely what separates our factorial, searches, maximum and merge sort from the Collatz recursion\u2019s honest blank.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the certificate for the recursive maximum',
      steps: [
        'Recall the machine of Illustration 1: maxReg drops the head, recurses on the n − 1 seats of the rest, then compares the head against the recursive answer.',
        'Name the precondition: the register is NONEMPTY — maxReg on an empty register has no answer to give, and the singleton base n = 1 is where the descent anchors.',
        'Run the invariant: if the recursive call maxReg(a₂, …, aₙ) returns m, the maximum of the rest, then the frame returns a₁ if a₁ ≥ m and m otherwise — which is the maximum of the whole register by the very definition of maximum. One frame, one clause, proved.',
        'Run the variant: the register length falls from n to n − 1 at every call and cannot fall below 1 without hitting the base — well-ordering again, arrival guaranteed.',
        'Conclude: precondition (nonempty) + invariant (the head test decides the maximum) + variant (length falls) — the recursive maximum is totally correct, and it costs n − 1 = 4 comparisons on [7, 12, 3, 19, 8], the bill Illustration 1 counted.',
      ],
      answer: 'Total correctness of maxReg: on every nonempty register it halts and returns the maximum, in n − 1 comparisons — the three-part certificate, run in full on the second machine of the lesson.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE SEARCH FAMILY, CERTIFIED                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Search Family, Certified' },
    {
      kind: 'para',
      text: 'Chapter 2\u2019s register returns for its certificate. Lesson 2.1 walked the linear search down [17, 23, 8, 41, 15, 29] and found 41 in four comparisons, one seat at a time; here is the same machine with the loop compiled into a self-call — test the head, then search the rest:',
    },
    {
      kind: 'algorithm',
      title: 'The recursive linear search — the head test, the recursive rest',
      lines: [
        { code: 'GIVEN a register a₁, a₂, …, aₙ (any order) and a target t' },
        { code: 'FUNCTION search(a₁, …, aₙ, t):' },
        { code: '    IF n = 0: RETURN not-found               // the base: nothing left to test' },
        { code: '    IF a₁ = t: RETURN found — the head       // one comparison per call' },
        { code: '    ELSE: RETURN search(a₂, …, aₙ, t)        // the recursive rest — one seat shorter' },
      ],
      note: 'To report the seat number, carry an offset down the recursion (or count the heads consumed); the verdicts — found or not-found — are what the correctness proof needs, and they need no offset at all.',
    },
    {
      kind: 'para',
      text: 'Trace the worst case, the hunt for 29 — the last of six seats. Call 1 tests the head 17 (no) and recurses on [23, 8, 41, 15, 29]; call 2 tests 23 (no); call 3 tests 8 (no); call 4 tests 41 (no); call 5 tests 15 (no); call 6 receives the one-seat register [29], tests the head 29 — yes — and returns found. The engine\u2019s pin reads: the recursive search on ch.2\u2019s register [17, 23, 8, 41, 15, 29] costs, worst case, 6 comparisons — the target last or absent, every head tested. Figure F4 draws the descent, one seat shorter per call, and the pattern is the factorial\u2019s shape exactly: the register plays the role of n, one head test per frame where the factorial paid one multiplication.',
    },
    {
      kind: 'figure',
      caption: 'The recursive search traced on chapter 2\u2019s register [17, 23, 8, 41, 15, 29], hunting 29 — the worst path. Each call tests the head (amber cell), fails, and recurses on a register one seat shorter; the sixth call\u2019s head test succeeds: found at seat 6, after all n = 6 comparisons. Hunting 41 instead would stop at the 4th head test — lesson 2.1\u2019s witness — because the recursion pays the linear scan\u2019s bill exactly: one head test per call, Θ(n), the census of 2.3 unchanged.',
      svg: dm303F4(
        'The recursive linear search traced on the register seventeen, twenty-three, eight, forty-one, fifteen, twenty-nine, hunting twenty-nine: six calls, each testing the head and recursing on the rest, the worst case of six comparisons',
        'Six rows of shrinking register boxes. Each row is labelled call one through call six at the left; the head seat is tinted amber, the remaining seats white with teal borders. At the right of each row the head test is written — seventeen equals twenty-nine, no, recurse on the rest — and so on down to the final row where the single seat twenty-nine tests yes and returns found at seat six. A green arrow between rows marks the recursive rest, one seat shorter. Footnotes: the worst case tests every head, all six comparisons, theta of n unchanged; hunting forty-one would stop at the fourth test.',
      ),
    },
    {
      kind: 'para',
      text: 'The certificate runs by induction on the register length, and the schema is 3.9\u2019s with a search in the predicate. Let P(n) read: "on every register of n seats, search returns found if t occupies some seat, and not-found if t occupies none." The base P(0) is the empty register: nothing can occupy it, and the machine returns not-found at once — correct, and it is the only correct verdict. The step: on n seats, the machine tests the head. If the head is t, it returns found — correct. If the head is not t, then t, if present at all, occupies one of the n − 1 seats of the rest — the discarded head was TESTED and failed, which is the whole content of the invariant "t is not among the discarded heads" — so the recursive call answers correctly by P(n − 1), and the frame passes that verdict up unchanged. The variant is the register length, falling by exactly 1 per call, so the descent reaches the empty register in at most n calls. Precondition — any order at all, unlike the binary machine below — invariant, variant: total correctness, and the worst case is n comparisons because a last-seat or absent target survives every discard.',
    },
    {
      kind: 'para',
      text: 'Now the family\u2019s second branch, the one that made lesson 2.3\u2019s headline: binary search, the halving machine. Its recursive costume carries the live interval [low, high] in place of the shrinking register — the recursion\u2019s measure is not "drop the head" but "keep the half where t must live," and that change of measure is what moves the census from Θ(n) to Θ(log n). The precondition is chapter-old and strict: the register is SORTED. 2.3\u2019s warning stands verbatim — on an unsorted register this machine is not slow, it is WRONG, because every discard below is certified by order, not by testing.',
    },
    {
      kind: 'algorithm',
      title: 'The recursive binary search — the probe, the half where t must live (precondition: SORTED)',
      lines: [
        { code: 'GIVEN a sorted register a₁ ≤ a₂ ≤ ⋯ ≤ aₙ and a target t' },
        { code: 'FUNCTION bsearch(t, low, high):      // initial call: bsearch(t, 1, n)' },
        { code: '    IF low > high: RETURN not-found            // the base: the interval is empty' },
        { code: '    SET mid ← ⌊(low + high)/2⌋                // the probe: test a[mid]' },
        { code: '    IF a[mid] = t: RETURN found at mid' },
        { code: '    ELSE IF a[mid] < t: RETURN bsearch(t, mid + 1, high)   // t, if present, lives right' },
        { code: '    ELSE: RETURN bsearch(t, low, mid − 1)                   // t, if present, lives left' },
      ],
      note: 'The interval [low, high] is the live register — the seats t could still occupy. Each probe either finds t, or halves the interval by an ORDER argument: if a[mid] < t then so is everything at or left of mid, and those seats are discarded untested.',
    },
    {
      kind: 'para',
      text: 'State the two clauses that certify it. The INTERVAL INVARIANT: if t is present in the register at all, then t lives in a[low..high]. It holds at the initial call — the interval is the whole register — and it survives every probe by the sortedness precondition: if a[mid] < t, then every seat from low through mid holds a value less than t, so a present t must live in [mid+1, high]; if a[mid] > t, symmetrically, a present t lives in [low, mid−1]; and if the interval ever empties — low passing high — the invariant certifies absence itself: t lives in an empty set of seats, so t is not in the register, and not-found is correct. The HALVING VARIANT: the measure m = high − low + 1, the interval\u2019s size, at least halves at every probe — with mid = ⌊(low + high)/2⌋, both successor intervals have size at most ⌊m/2⌋ — so the measure runs 16 → 8 → 4 → 2 → 1 on a sixteen-seat register and reaches the empty interval after at most ⌊log₂ n⌋ + 1 probes. Figure F5 draws both: the shrinking live intervals above, the falling measure beside them.',
    },
    {
      kind: 'figure',
      caption: 'Binary search\u2019s two clauses drawn on n = 16, the worst path hunting 16. Each row is the register with its live interval [low, high] tinted and the probe seat mid in orange: the intervals shrink [1,16] → [9,16] → [13,16] → [15,16] → [16,16] as probes 1 through 5 test seats 8, 12, 14, 15 and 16. The invariant — t, if present, lives in [low, high] — survives every discard because sortedness certifies it; the variant — high − low + 1 — at least halves each probe, 16 → 8 → 4 → 2 → 1, which is why ⌊log₂ 16⌋ + 1 = 5 probes finish the worst case.',
      svg: dm303F5(
        'Binary search on sixteen sorted seats, worst path: five rows of sixteen cells with the live interval tinted teal, the probe seat orange, shrinking from one through sixteen to sixteen through sixteen, the variant measure halving from sixteen to one',
        'Five rows of sixteen numbered cells. In each row the cells outside the live interval are white with faint borders, the live interval is tinted, and the probed middle seat is orange: intervals one through sixteen, nine through sixteen, thirteen through sixteen, fifteen through sixteen, and sixteen through sixteen, with probes at seats eight, twelve, fourteen, fifteen and sixteen. Left of each row are the live bounds and the measure m equals sixteen, eight, four, two, one in amber; below each row the probe verdict, such as probe one tests seat eight, under sixteen, so t lives right. Footnotes state the invariant — t, if present, lives in low through high, with sortedness certifying every discard — and the variant — high minus low plus one at least halves each probe, so at most five probes, the census of lesson 2.3 now proved.',
      ),
    },
    {
      kind: 'equation',
      latex: 'm = \\text{high} - \\text{low} + 1 \\;\\; \\xrightarrow{\\;\\text{one probe}\\;} \\;\\; m\u2019 \u003c m, \\;\\; m\u2019 \\le \\lfloor m/2 \\rfloor \\quad \\Longrightarrow \\quad \\text{probes} \\le \\lfloor \\log_2 n \\rfloor + 1 \\tag{3.10}',
      note: 'The halving variant as arithmetic: every surviving probe at least halves the interval\u2019s size — the successor intervals [low, mid−1] and [mid+1, high] both carry at most ⌊m/2⌋ seats — so after k probes at most n/2ᵏ seats remain, and the interval is empty once 2ᵏ exceeds n. The least k with 2ᵏ greater than n is exactly ⌊log₂ n⌋ + 1: the census, derived rather than observed.',
    },
    {
      kind: 'para',
      text: 'And with (3.10) the chapter closes a debt it has carried since chapter 2. Lesson 2.3, The Complexity Census, pinned the probe census as DATA — the four engine-computed witnesses 16 → 5, 100 → 7, 1000 → 10 and 1,000,000 → 20 — and called the count ⌊log₂ n⌋ + 1 without yet owning the machinery to prove it. The machinery is now in hand, and the census is a theorem: sufficiency is the halving variant itself, run above; the pinned witnesses check seat by seat — 16 = 2⁴ gives ⌊log₂ 16⌋ + 1 = 5; 64 ≤ 100 < 128 gives ⌊log₂ 100⌋ + 1 = 7; and 2¹⁹ = 524,288 ≤ 1,000,000 < 1,048,576 = 2²⁰ gives ⌊log₂ 1,000,000⌋ + 1 = 20. The probe census from 2.3 is now PROVED: 16 → 5, 100 → 7, 1,000,000 → 20. (That the count cannot be beaten by ANY comparison-based search is the level-six exercise\u2019s pigeonhole — the other half of the theorem, and 2.3\u2019s halving pigeonhole in its final home.)',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the worst path on sixteen seats, both verdicts',
      steps: [
        'Run the hunt for 16 on the sorted register [1, 2, …, 16]: probe 1 tests a[8] = 8, and 8 < 16 sends the search right to [9, 16]; probe 2 tests a[12] = 12, under again, keep [13, 16]; probe 3 tests a[14] = 14, keep [15, 16]; probe 4 tests a[15] = 15, keep [16, 16]; probe 5 tests a[16] = 16 — found, at the fifth probe, ⌊log₂ 16⌋ + 1.',
        'Run the hunt for 17, an absent target, on the same register: the identical path — 8, 12, 14, 15, 16 — because every probe reads "under t," and after probe 5 the interval would be [17, 16], which is empty; the machine returns not-found, also at the fifth probe.',
        'Check the variant ledger: the measure runs 16 → 8 → 4 → 2 → 1 over the five probes — at least halving every time — and the empty interval after the fifth probe is the variant\u2019s arrival.',
        'Conclude: found and not-found share the same worst path on a power of two, both cost 5 probes, and the census ⌊log₂ n⌋ + 1 is tight at n = 16 — the smallest register where the +1 earns its keep in both directions.',
      ],
      answer: '5 probes either way: hunting 16 finds it at seat 16 on the fifth probe; hunting 17 empties the interval on the fifth probe and correctly reports not-found — the worst path costs exactly ⌊log₂ 16⌋ + 1 = 5.',
    },
    /* -------------------------------------------------------------- */
    /* 4. DIVIDE AND CONQUER                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Divide and Conquer' },
    {
      kind: 'para',
      text: 'Every machine so far recursed on ONE instance: fact calls itself once per level, the search drops one head per level, the maximum keeps one rest — and Figure F1\u2019s call tree is accordingly a chain, one frame wide. Divide and conquer generalizes the shape: SPLIT the input into several strictly smaller subproblems, SOLVE each by the same machine, COMBINE the answers. The call tree branches — two children per frame for the machines below — and with the branching comes a change of proof costume: a chain recursion is certified one frame at a time, while a branching recursion naturally reaches down several levels at once, which is exactly the reach that 3.2 said demands the strong hypothesis. The three-part pattern survives the change intact: the precondition, the invariant and the variant each reappear, with the variant now reading "every recursive call handles a strictly smaller problem" and the combine step carrying its own piece of the invariant.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Divide and conquer',
      text: 'A divide-and-conquer algorithm solves a problem of size n in three moves: (1) SPLIT — divide the input into subproblems of sizes n₁, n₂, …, n_k, each strictly smaller than n (usually equal or near-equal halves); (2) SOLVE — solve each subproblem by the same algorithm, with a base case that answers at once; (3) COMBINE — merge the sub-answers into the answer for n. Thus the factorial and the searches are the degenerate k = 1 case, their call trees chains; merge sort splits k = 2 and its call tree is a full binary tree. The cost law has the same shape as the recursion: T(n) = T(n₁) + ⋯ + T(n_k) + (the combine bill), and the pattern earns its keep precisely when the combine bill is small.',
    },
    {
      kind: 'para',
      text: 'Merge sort is the canonical case, and this chapter\u2019s last machine. A register is sorted by three moves: split it into a left half and a right half; sort each half by merge sort itself; merge the two sorted halves into one sorted register. The base answers at once — a register of one item is already sorted, and the base pays nothing: T(1) = 0. The split is pure arithmetic — counting out the first half of the seats — and costs no comparisons. Every comparison in the entire computation is paid inside the merge, the combine step:',
    },
    {
      kind: 'algorithm',
      title: 'Merge sort — split, solve, combine (T(1) = 0; the merge is the only bill)',
      lines: [
        { code: 'GIVEN a register a₁, a₂, …, aₙ' },
        { code: 'FUNCTION mergeSort(a₁, …, aₙ):' },
        { code: '    IF n ≤ 1: RETURN the register            // the base: one item is sorted, T(1) = 0' },
        { code: '    SPLIT into left = a₁, …, a⌈n/2⌉ and right = the rest    // no comparisons' },
        { code: '    SET L ← mergeSort(left)                // the first recursive solve' },
        { code: '    SET R ← mergeSort(right)               // the second recursive solve' },
        { code: '    RETURN merge(L, R)                     // the combine: at most n − 1 comparisons' },
      ],
      note: 'The variant: every recursive call handles a register of at most ⌈n/2⌉ seats — strictly smaller than n — so the descent reaches the singles and terminates. The invariant: if both recursive calls return sorted runs, the merge returns a sorted register containing every item exactly once.',
    },
    {
      kind: 'para',
      text: 'The merge deserves its own sentence of code-free analysis, because it carries the whole cost. Two sorted runs, L and R, merge into one sorted register: compare the fronts of the two runs, output the smaller, advance that run, repeat until one run is exhausted; the remainder of the other run walks free. Each comparison outputs at least one item, and the final item of all never needs one — so merging two runs that total m items costs at most m − 1 comparisons. The MERGE INVARIANT runs alongside: at every moment the output so far is sorted, and the output is a rearrangement — a permutation, in the functions language of lesson 1.3, Sets, Functions and Sequences at Work — of exactly the items that entered: nothing lost, nothing duplicated. Figure F6 draws the machine: the split cascade down to singles, the merge climb back up, and the per-level bill at n = 8.',
    },
    {
      kind: 'figure',
      caption: 'The divide-and-conquer machine at n = 8: the register splits into two runs of 4, then four of 2, then eight singles (T(1) = 0 — a single item is sorted, the base paying nothing); the split edges pay no comparisons. The return climb is where every comparison lives — the merge bill reads 4 merges of 2 at ≤ 1 each, 2 merges of 4 at ≤ 3 each, and 1 merge of 8 at ≤ 7, totalling T(8) = 4 + 6 + 7 = 17. The pattern box names the three moves — split, solve, combine — and the law: T(n) = 2T(n/2) + (n−1), the merge the only bill.',
      svg: dm303F6(
        'The divide-and-conquer machine at eight items: a split tree from one register of eight down to four of four, eight of two and eight singles, with the merge bill climbing back up',
        'Left, a binary tree of rounded boxes: one teal box labelled n equals eight at the top, two labelled n equals four below it, four labelled n equals two, and eight orange singles at the bottom, joined by faint split edges; side notes read split is free, T of one equals zero, and an orange arrow climbs the right of the tree labelled merge, the bill. Right, three panels: the pattern — one split, two solve, three combine, with the call tree branching; the comparison law, T of n equals two T of n over two plus n minus one, with T of one equal to zero; and the merge bill at n equals eight — four merges of two at most one each, two merges of four at most three each, one merge of eight at most seven, totalling T of eight equals four plus six plus seven equals seventeen.',
      ),
    },
    {
      kind: 'para',
      text: 'Now count, and the comparison law falls out of the structure. Sorting n items costs the two half-sorts plus the top merge\u2019s at most n − 1 comparisons — and the base pays nothing. That is the law the engine pinned, and it deserves to be recited in register form: T(n) = 2T(n/2) + (n−1), T(1) = 0, with T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129 and T(64) = 321. Run the recurrence by hand and watch the register grow: T(2) = 2T(1) + 1 = 1; T(4) = 2T(2) + 3 = 2·1 + 3 = 5; T(8) = 2T(4) + 7 = 2·5 + 7 = 17; T(16) = 2·17 + 15 = 49; T(32) = 2·49 + 31 = 129; T(64) = 2·129 + 63 = 321. And each station sits exactly on the closed form n·log₂ n − n + 1: at n = 2, 2·1 − 2 + 1 = 1; at n = 4, 4·2 − 4 + 1 = 5; at n = 8, 8·3 − 8 + 1 = 17; at n = 16, 16·4 − 16 + 1 = 49; at n = 32, 32·5 − 32 + 1 = 129; at n = 64, 64·6 − 64 + 1 = 321 — the closed form matches at every power of two, and proving that match by induction is the level-six exercise. Figure F7 plots the six stations against the curve, with bubble sort\u2019s quadratic bill drawn for scale.',
    },
    {
      kind: 'equation',
      latex: 'T(n) = 2\\,T(n/2) + (n - 1), \\quad T(1) = 0; \\qquad T(n) = n \\log_2 n - n + 1 \\text{ at every power of two} \\tag{3.11}',
      note: 'The merge-sort comparison law and its closed form at the powers of two. The level law behind the closed form: level j of the merge climb (from the singles upward) performs 2ʲ merges of size n/2ʱ, each at most n/2ʱ − 1 comparisons, for a level total of n − 2ʲ; summing j = 0 through log₂ n − 1 gives n·log₂ n − (n − 1) — the closed form. The six pinned witnesses: T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321.',
    },
    {
      kind: 'derivation',
      title: 'The closed form, derived from the level law',
      statement: 'Claim: the merge-sort comparison law T(n) = 2T(n/2) + (n − 1), T(1) = 0, solves to T(n) = n·log₂ n − n + 1 at every power of two — witnessed at n = 8 by 4 + 3 + 3 + 7 = 17 = 8·3 − 8 + 1.',
      steps: [
        {
          label: 'Count by levels, not by calls',
          formula: '\\text{level } j \\text{ performs } 2^{j} \\text{ merges of size } n/2^{j} \\text{, each at most } n/2^{j} - 1',
          explanation: 'Unpack the recursion geometrically: at n = 2ᵐ the merge climb has m + 1 levels — the singles at level 0, the pairs at level 1, up to the final merge of two halves at level m − 1. Level j runs 2ʲ merges, each merging two runs of size n/2ʲ⁺¹ into a run of size n/2ʲ, paying at most n/2ʲ − 1 comparisons.',
        },
        {
          label: 'Price each level',
          formula: '2^{j} \\cdot (n/2^{j} - 1) = n - 2^{j}',
          explanation: 'The level total: 2ʲ merges times at most n/2ʲ − 1 each — the n pays itself out evenly, the penalties pool. At n = 8 the three merge levels run j = 0, 1, 2 and pay 8 − 1 = 7, 8 − 2 = 6, 8 − 4 = 4 — exactly the 7 + 6 + 4 = 17 the eight-item register counted, the level census behind Illustration 4’s 4 + 3 + 3 + 7.',
        },
        {
          label: 'Sum the levels',
          formula: '\\sum_{j=0}^{m-1} (n - 2^{j}) = m\\,n - (2^{m} - 1) = n \\log_2 n - n + 1',
          explanation: 'The telescoping sum: m levels each paying n, against the geometric penalty sum 1 + 2 + 4 + ⋯ + 2ᵐ⁻¹ = 2ᵐ − 1 = n − 1 — the Gauss pairing again in powers of two. With m = log₂ n the law lands: T(n) = n·log₂ n − n + 1, checked at every pinned station — 1, 5, 17, 49, 129, 321.',
        },
      ],
      result: 'T(n) = n·log₂ n − n + 1 at every power of two — the level law n − 2ʲ summed over log₂ n levels, the geometric penalties collapsing to n − 1; hence merge sort is Θ(n log n), the rung 2.3 named now earned.',
    },
    {
      kind: 'figure',
      caption: 'The merge-sort law, charted: the six pinned stations n = 2, 4, 8, 16, 32, 64 carrying the comparison counts 1, 5, 17, 49, 129, 321 — every station sitting exactly on the closed form n·log₂ n − n + 1 — with bubble sort\u2019s census n(n−1)/2 drawn in red for scale. The two curves start level at n = 2, where both pay 1 comparison; by n = 64 merge sort pays 321 against bubble\u2019s 2,016, and the gap grows without bound: Θ(n log n) against Θ(n²), the linearithmic rung that 2.3 named for merge sort now earned by the law (3.11).',
      svg: dm303F7(
        'The merge-sort law charted: six pinned stations from n equals two to n equals sixty-four with comparison counts one, five, seventeen, forty-nine, one hundred twenty-nine and three hundred twenty-one on the closed form curve, bubble sort\u2019s quadratic curve climbing past two thousand',
        'A chart with the horizontal axis at n equals two, four, eight, sixteen, thirty-two and sixty-four, and the vertical axis worst-case comparisons gridded at zero, five hundred, one thousand, fifteen hundred and two thousand. A teal polyline rises gently through the six merge-sort stations, each labelled with its value — one, five, seventeen, forty-nine, one hundred twenty-nine, three hundred twenty-one — while a red bubble-sort polyline hugs it briefly then climbs steeply to two thousand sixteen at n equals sixty-four, with intermediate labels one hundred twenty and four hundred ninety-six. Footnotes list the closed form checked at every station and note that both curves start equal at n equals two before parting without bound.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — merge sort on [30, 17, 25, 8, 41, 12, 29, 5], counted',
      steps: [
        'Split to the singles: [30, 17, 25, 8, 41, 12, 29, 5] halves into [30, 17, 25, 8] and [41, 12, 29, 5], then into [30, 17], [25, 8], [41, 12], [29, 5], then into eight singles — the split pays no comparisons, and T(1) = 0 eight times over.',
        'Merge the pairs: [30, 17] → [17, 30] in 1 comparison; [25, 8] → [8, 25] in 1; [41, 12] → [12, 41] in 1; [29, 5] → [5, 29] in 1. Running total 4 — four merges of size 2 at ≤ 1 each, the level law\u2019s 8 − 4.',
        'Merge the fours: [17, 30] with [8, 25] compares 17 vs 8 (output 8), 17 vs 25 (17), 30 vs 25 (25), and 30 walks free → [8, 17, 25, 30], 3 comparisons; [12, 41] with [5, 29] compares 12 vs 5, 12 vs 29, 41 vs 29, 41 free → [5, 12, 29, 41], 3 more. Running total 4 + 3 + 3 = 10.',
        'Merge the eights: [8, 17, 25, 30] with [5, 12, 29, 41] compares 8 vs 5, 8 vs 12, 17 vs 12, 17 vs 29, 25 vs 29, 30 vs 29, 30 vs 41 — seven comparisons, 41 walks free — and returns [5, 8, 12, 17, 25, 29, 30, 41]. Total 4 + 3 + 3 + 7 = 17.',
        'Check against the law: T(8) = 17, and the closed form agrees — 8·log₂ 8 − 8 + 1 = 24 − 8 + 1 = 17. This register hits the worst case exactly: every merge ended with one item walking free, so every level paid its full n − 2ʲ bill.',
      ],
      answer: '[5, 8, 12, 17, 25, 29, 30, 41] in 4 + 3 + 3 + 7 = 17 comparisons — T(8) = 17 = 8·log₂ 8 − 8 + 1, the law and the closed form landing on the same count.',
    },
    {
      kind: 'para',
      text: 'Two doors open from the law, and the chapter walks through both honestly. The first is the census door: 2.3 named the n log n rung "for merge sort" while leaving the code to the CS shelf, and this lesson has now earned the name — the law (3.11) puts merge sort on the linearithmic rung Θ(n log n), against bubble sort\u2019s Θ(n²) census n(n−1)/2. The comparison is brutal at scale: at n = 64 merge sort pays 321 comparisons against bubble\u2019s 2,016, a factor of about 6.3; at n = 1024, merge sort pays 1024·10 − 1024 + 1 = 9,217 against bubble\u2019s 1024·1023/2 = 523,776 — a factor of about 56.8, and widening with every doubling: the linearithmic response to doubling is ×2 and a little, the quadratic\u2019s is ×4. The second is the machinery door: the law T(n) = 2T(n/2) + (n−1) is one instance of a whole family of recurrences T(n) = aT(n/b) + f(n), priced in general by the master theorem — a result this book deliberately does not prove, because the Algorithms book on the CS shelf owns it, just as the Data Structures book owns the implementations of every machine in this lesson. The discrete-mathematics register — the GATE syllabus included — expects exactly what this chapter built: the recursion, the three-part certificate, and the count at small n.',
    },
    /* -------------------------------------------------------------- */
    /* 5. PROGRAM VERIFICATION, NAMED                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Program Verification, Named' },
    {
      kind: 'para',
      text: 'What this chapter has been doing for five sections has a name, and the name opens a shelf. PROGRAM VERIFICATION is the discipline of proving — by mathematical argument, not by testing — that a program meets its specification on every input it admits. The contrast with testing is the universal quantifier: a test run witnesses success on the inputs tried, the way 2.1\u2019s accumulator summed one register correctly; a proof covers the entire domain at once, the way (3.9) covers every n ≥ 0 in one schema. The formal theory — logics of programs, assertion languages, the machinery of Hoare-style reasoning — belongs to the CS shelf, and this book bows to it by name: the Algorithms book carries the analysis of algorithms, the Theory of Computation book carries what can be computed at all, and the Mathematical Logic book carries the proofs-about-proofs. What this chapter owns, completely, is the pattern at the core: a specification\u2019s demand stated as a precondition, the demanded behavior carried by an invariant, and the arrival guaranteed by a variant.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Program verification',
      text: 'Program verification is the discipline of establishing, by mathematical proof, that a program satisfies its specification on every admitted input. A verification of a recursive program is the three-part pattern of this lesson: the PRECONDITION states what the specification demands of the caller; the INVARIANT proves that correct sub-answers combine into correct answers — partial correctness; the VARIANT proves the computation arrives — termination. Thus total correctness = partial correctness + termination, and the whole is an induction proof wearing code. The pattern is not recursive-only: iterative programs carry the same pair as a LOOP invariant and a LOOP variant, as the next paragraph runs in full.',
    },
    {
      kind: 'para',
      text: 'Run the pattern on the ITERATIVE factorial, because it deserves its certificate too and it shows the pattern is about programs, not about recursion. The loop invariant: before the pass that multiplies by k, the accumulator holds (k − 1)! — true when the loop starts, since result = 1 = 1! before the pass that multiplies by 2 — and preserved by every pass: multiplying (k − 1)! by k gives k!, which is exactly what the next pass expects. When the counter passes n the accumulator holds n! — the specification met, by induction up the passes this time instead of down the frames. The loop variant: the remaining pass count n − k, a nonnegative integer falling by 1 per pass, so the loop runs exactly n − 1 times — the 4 multiplications of 5! are the variant\u2019s ledger, not an accident. One pattern, two costumes: the recursion certifies down the call chain, the loop certifies up the counter — and both are 3.2\u2019s induction in program clothing.',
    },
    {
      kind: 'para',
      text: 'The discipline\u2019s two halves have names worth owning cold. PARTIAL CORRECTNESS is the invariant\u2019s claim: IF the machine halts, its answer is right — for the factorial, "whatever returns from fact is the true factorial of the input." TOTAL CORRECTNESS is the conjunction: the machine halts AND the answer is right. The distinction matters because the halves are proved by different mathematics: partial correctness by the invariant (an induction on the computation\u2019s structure), termination by the variant (a well-ordering argument on the falling measure). A machine can have one half without the other, and the Collatz recursion is the canonical orphan: it has a natural partial-correctness reading — IF a Collatz path reaches 1, the register of steps is right — but after a century nobody owns a variant for it, so nobody owns termination, and 2.1\u2019s halting question stays open there. Five machines of this lesson own both halves; the register below reads them off.',
    },
    {
      kind: 'table',
      caption: 'The machines, certified — this chapter\u2019s whole register on one card. Each machine carries its exact worst-case count, its census class, and its three-part certificate: the invariant that delivers the answer, the variant that guarantees arrival. Read one row at a time and notice what is constant: the pattern. The counts differ — n, n − 1, ⌊log₂ n⌋ + 1, n·log₂ n − n + 1 — but every certificate is precondition + invariant + variant, and every proof is 3.2\u2019s induction wearing the code at hand.',
      head: ['the machine', 'worst-case count', 'the class', 'the certificate (invariant + variant)'],
      rows: [
        ['the recursive factorial', 'n nested calls; n multiplications', 'Θ(n)', 'invariant: if fact(k) returns k!, the caller returns (k+1)·k! = (k+1)!; variant: n falls by 1 each call to the base 0'],
        ['the iterative factorial', 'n − 1 multiplications (4 at n = 5)', 'Θ(n)', 'loop invariant: before the pass multiplying by k, result = (k−1)!; loop variant: the remaining passes n − k fall to 0'],
        ['the recursive linear search', 'n head tests (6 on the ch.2 register)', 'Θ(n)', 'invariant: every discarded head was tested and failed, so t, if present, lives in the rest; variant: the length falls by 1'],
        ['the recursive maximum', 'n − 1 comparisons (4 on [7, 12, 3, 19, 8])', 'Θ(n)', 'invariant: if the rest\u2019s maximum is m, the head test returns the max of head and rest; variant: the length falls by 1'],
        ['the recursive binary search', '⌊log₂ n⌋ + 1 probes (16 → 5, 100 → 7, 10⁶ → 20)', 'Θ(log n)', 'invariant: t, if present, lives in [low, high]; variant: high − low + 1 at least halves each probe'],
        ['merge sort', 'T(n) = 2T(n/2) + (n−1); n·log₂ n − n + 1 at the powers of two', 'Θ(n log n)', 'invariant: the merge returns a sorted permutation of its two sorted inputs; variant: every recursive call sorts at most half the seats'],
      ],
    },
    {
      kind: 'para',
      text: 'Now revisit the question 2.1 raised and could not settle: DOES IT RETURN? Lesson 2.1, Algorithms as Objects, met the Collatz process — precise, effective, and unproven — and named the halting question honestly: a fragment that cannot halt has no output to report at all. The scoreboard after this chapter is more interesting than a yes or a no. For THESE machines, the question is closed: termination is a theorem, five times over, each proof a falling measure that well-ordering forbids to fall forever. For the Collatz recursion, the question remains open — the honest blank 3.1 carried through the whole chapter. And for the GENERAL question — given arbitrary code and an arbitrary input, decide whether it halts — the answer is a theorem in the other direction: NO algorithm decides it for all programs. The halting problem is undecidable, proved by a diagonal argument this book does not reproduce because the Mathematical Logic book owns it, and the Theory of Computation book owns its consequences. The scope of this lesson\u2019s success should be read exactly: verification succeeded here because the variants were cheap to find — n falling by one, a register shortening, an interval halving — not because variants are always cheap. There is no universal variant-finder, and that is not a shortcoming of effort; it is a theorem.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest limit — and what it does NOT say',
      text: 'The undecidability of the halting problem says: no SINGLE algorithm can correctly decide halting for EVERY program–input pair. It does NOT say any particular program is unprovable — this chapter proved six of them, and industry verification proves far larger ones daily. Undecidability is a ceiling on uniformity, not a ban on craft: for any one machine you may find its invariant and variant and own its total correctness, exactly as we did; what no machine can do is find such proofs for all programs automatically. The register\u2019s way of holding both truths: verification is a craft with an unbounded ceiling — and the ceiling is proved, not assumed.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE CHAPTER IN ONE PAGE                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter in One Page' },
    {
      kind: 'para',
      text: 'Walk the chapter once, at reading speed, with every witness named. Lesson 3.1, Recursive Definitions, built the OBJECTS: the factorial anchored at 0! = 1 and climbing to 5! = 120; the Fibonacci register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144; the Towers of Hanoi paying 7 moves for 3 disks and 1023 = 2¹⁰ − 1 for 10; the set recursion generating the odds 1, 3, 5, 7, 9, 11; and the Collatz recursion, kept with its honest note that no proof of termination is known. Lesson 3.2, Strong Induction, Well-Ordering and the Proof Census, built the CERTIFICATES: the postage register proving every n ≥ 12 payable with 4- and 5-cent stamps (base block 12 through 15, the Frobenius wall at 11); the first-n-odds law 1+3+5+⋯+(2n−1) = n²; the existence half of the Fundamental Theorem of Arithmetic by strong induction (30 = 2·15, then 15 = 3·5); polygon triangulation into n − 2 triangles; and well-ordering — every nonempty set of nonnegative integers has a least element — as the anchor under all of it. This lesson compiled the objects into MACHINES and spent the certificates on them: the factorial\u2019s 5 nested calls priced against the loop\u2019s 4 multiplications; the linear search\u2019s worst 6 on [17, 23, 8, 41, 15, 29] and the maximum\u2019s n − 1 = 4 on [7, 12, 3, 19, 8]; the probe census 16 → 5, 100 → 7, 1,000,000 → 20 finally PROVED by the halving variant; and merge sort\u2019s law climbing T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321 to the closed form n·log₂ n − n + 1. The synthesis census reads the three lessons off one card:',
    },
    {
      kind: 'table',
      caption: 'The chapter\u2019s synthesis census — the required one-page card. Read it by rows: 3.1 built the objects, 3.2 built the proof methods, 3.3 built the machines and spent the methods on them; read it by columns: each station\u2019s witnesses were engine-pinned before prose existed, and each station\u2019s certificate is the one the next station consumes. The chapter\u2019s shape is the table\u2019s shape: definition without proof is 3.1, proof without application is 3.2, and the two together are 3.3 — the machines certified.',
      head: ['the station', 'what it built', 'this chapter\u2019s witnesses', 'the certificate it now carries'],
      rows: [
        ['3.1 — Recursive Definitions', 'the objects: recursive definitions — base clause plus recursive clause', '0! = 1 → 5! = 120; Fibonacci 1, 1, 2, …, 144; Hanoi 1023 = 2¹⁰ − 1; the odds 1, 3, 5, 7, 9, 11; Collatz with no termination proof', 'a definition fixes each member — and 3.3 compiles it into code'],
        ['3.2 — Strong Induction & the Proof Census', 'the proof methods: the certificates', 'postage n ≥ 12 payable, Frobenius 11; the odds law n²; FTA existence 30 = 2·3·5; triangulation n − 2; well-ordering the anchor', 'weak and strong induction, the minimal counterexample — the census that certifies'],
        ['3.3 — Recursive Algorithms & Their Correctness', 'the machines: recursive algorithms, certified correct', '5 nested calls vs 4 multiplications; worst 6 on the register, n − 1 = 4; probes 16 → 5, 100 → 7, 1,000,000 → 20 PROVED; T(8) = 17 … T(64) = 321 = 64·6 − 64 + 1', 'precondition + invariant + variant — the three-part correctness certificate'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The chapter synthesis map: 3.1\u2019s station builds the objects (the factorial, Fibonacci, Hanoi, the odds set, Collatz with its honest blank), 3.2\u2019s station builds the certificates (the postage register, the odds law, the FTA split, well-ordering the anchor), and 3.3\u2019s station builds the machines the certificates certify — the call counts, the probe census proved, the merge-sort law, and the three-part pattern. Beneath, the book ahead: chapter 4 takes counting to depth and owns the tractability wall\u2019s 2ⁿ and n! rungs as counting theorems; the CS shelf receives the reader by book — Algorithms with the master theorem, Data Structures with the implementations, Theory of Computation with the classes, Mathematical Logic with the halting problem.',
      svg: dm303F8(
        'The chapter synthesis map: three stations — lesson 3.1 the objects, lesson 3.2 the certificates, lesson 3.3 the machines certified — joined by define and certify arrows, above a book-ahead banner naming chapter 4 counting and the CS shelf',
        'Three station panels left to right. The green station 3.1, Recursive Definitions, labelled THE OBJECTS, lists the witnesses zero factorial one to five factorial one hundred twenty, Fibonacci through one hundred forty-four, Hanoi one thousand twenty-three, the odd numbers, and Collatz with no proof of ending. The amber station 3.2, Strong Induction and the Proof Census, labelled THE CERTIFICATES, lists postage payable from twelve with Frobenius eleven, the odds law n squared, the factorization of thirty, well-ordering the anchor, and the square root of two descent. The teal station 3.3, Recursive Algorithms and Correctness, labelled THE MACHINES CERTIFIED, lists five nested calls against four multiplications, worst six and n minus one equals four, the probe census five, seven and twenty, T of eight through T of sixty-four, and precondition plus invariant plus variant. Orange arrows join the stations, labelled defines and certifies. A lower banner names chapter 4 advanced counting and the CS shelf books with their subjects.',
      ),
    },
    {
      kind: 'para',
      text: 'And the book\u2019s map, re-issued from the chapter\u2019s opening station. CHAPTER 4, Advanced Counting, takes the censuses to depth: the subset census 2ⁿ and the permutation census n! — the two top rungs of 2.3\u2019s tractability wall, pinned there as growth and owed as counts — become theorems about choosing, arranging and distributing, and the pigeonhole principle arrives to finish what 2.3\u2019s halving pigeonhole began. Beyond the mathematics shelf, the CS shelf waits with this chapter\u2019s name tags attached: the Algorithms book for the master theorem and the general theory of recurrence pricing; the Data Structures book for the implementations of every machine certified here; the Theory of Computation book for the classes P and NP behind the tractability wall; and the Mathematical Logic book for the halting problem this lesson met honestly and left in its care. The reader who has walked all three stations of this chapter can define a set recursively, prove a claim by weak or strong induction or by the minimal counterexample, and — the new skill — certify a machine with the three-part pattern. That third skill is the one the industry calls verification, the examiner calls correctness reasoning, and this book calls the chapter\u2019s close: an induction proof wearing code.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chapter\u2019s creed',
      text: 'Definition says what a thing IS; proof says what is TRUE of it; and a program is a definition with behavior, so its truth — its correctness — is proved exactly the way 3.2 proved the odds law and the postage register: base case, carried clause, falling measure. The census taker\u2019s register from 3.2 gains one row here: alongside direct, contrapositive, contradiction, weak, strong and minimal-counterexample stands the correctness proof — induction, wearing code, answering for a machine. Six proof costumes, one engine. That is the chapter.',
    },
    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 3, 4, 1] — PINNED 00341)                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The three-part correctness pattern, cold: what three clauses certify a recursive algorithm?',
          options: [
            'Precondition, invariant, variant',
            'Precondition, loop counter, exit test',
            'Base case, inductive step, universal conclusion',
            'Split, solve, combine',
            'Input, output, definiteness, finiteness, effectiveness',
          ],
          answer: 0,
          explain: 'Run the register: (a) is the pattern — the gate (n ≥ 0 for fact), the carried clause (if fact(k) returns k!, the caller returns (k+1)·k! = (k+1)!), the falling measure (n drops by 1 each call, and well-ordering forbids the endless fall). Refute (b): a counter and an exit test are implementation detail, not certificate — the iterative factorial carries a loop invariant and a loop variant of its own, but "counter, exit test" names neither. Refute (c): that is 3.2\u2019s induction schema — the pattern\u2019s underlying mathematics, but the question asks the clauses a program\u2019s certificate states, and the precondition is missing from it. Refute (d): split–solve–combine is DIVIDE AND CONQUER — the recursion\u2019s shape, merge sort\u2019s three moves, not its certificate. Refute (e): those are 2.1\u2019s five properties every algorithm needs — necessary for anything to be an algorithm at all, silent about whether this one is correct.',
        },
        {
          q: 'Price both factorial machines on n = 5, cold: how many multiplications does the iterative twin pay, and how many nested calls does the recursive machine make?',
          options: [
            '4 multiplications; 5 nested calls',
            '5 multiplications; 4 nested calls',
            '5 multiplications; 5 nested calls',
            '4 multiplications; 4 nested calls',
            '6 multiplications; 5 nested calls',
          ],
          answer: 0,
          explain: 'Run both machines: the loop\u2019s counter takes the values 2, 3, 4, 5 — four passes, four multiplications (1×2 = 2, then 6, then 24, then 120), no stack; the recursion\u2019s descent is fact(5) → fact(4) → fact(3) → fact(2) → fact(1) → fact(0) — five nested calls beneath the initial one, five suspended frames while the base computes. Refute (b): the swap confuses the ledgers — the loop pays n − 1 = 4 multiplications, the recursion nests n = 5 calls. Refute (c): the recursion does perform five multiplications on the way up, one per returning frame — but its pinned cost headline is the 5 nested calls of stack bookkeeping, and the loop\u2019s four multiplications are the comparison the census draws. Refute (d): 4 and 4 forgets that the recursion must reach fact(0) — the base 0! = 1 sits one call deeper than the loop\u2019s k = 2 start, which is precisely why the recursion multiplies five times where the loop manages four. Refute (e): six multiplications is a bill neither machine pays — the loop pays 4, the recursion 5.',
        },
        {
          q: 'The recursive linear search hunts the ABSENT target 99 on chapter 2\u2019s register [17, 23, 8, 41, 15, 29]. In the worst case it makes how many head tests?',
          options: [
            '1',
            '3',
            '5',
            '6',
            '7',
          ],
          answer: 3,
          explain: 'Run the trace: an absent target never matches a head, so every call tests its head, fails, and recurses on the rest — 17, 23, 8, 41, 15, 29: six heads, six tests — and the seventh call receives the empty register, where the base answers not-found without any test at all. Refute (a): 1 is the BEST case, the target sitting at the first seat. Refute (b): 3 is half the register — the machine has no second test and no way to stop halfway; the head test is the only test there is. Refute (c): 5 forgets the last seat: hunting the last-placed 29, or an absent target, survives five discards and must still test the sixth head. Refute (e): 7 exceeds the register — the seventh call\u2019s only work is the emptiness check of the base case, which compares nothing.',
        },
        {
          q: 'Merge sort\u2019s comparison law reads T(n) = 2T(n/2) + (n−1) with T(1) = 0. At n = 8, the worst-case comparison count is:',
          options: [
            '16',
            '24',
            '15',
            '14',
            '17',
          ],
          answer: 4,
          explain: 'Run the recurrence: T(8) = 2T(4) + 7 = 2 × 5 + 7 = 17 — and the closed form agrees: 8·log₂ 8 − 8 + 1 = 24 − 8 + 1 = 17, the value the engine pinned. Refute (a): 16 is the closed form with the +1 dropped — off by exactly the one item of the final merge that walks free of comparison. Refute (b): 24 is n·log₂ n alone, the leading term without its −n + 1 correction — the census prices the whole bill, never just its largest line. Refute (c): 15 is the closed form with the +1 turned into a −1 — no level law produces this number. Refute (d): 14 is the top merge\u2019s 7 counted twice (the two half-merges mis-billed) while forgetting the top merge itself — the law charges n − 1 = 7 at every level of the climb: 4 + 6 + 7 = 17.',
        },
        {
          q: 'The probe census, closed as a theorem this lesson: binary search on 1,000,000 SORTED items makes, in the worst case:',
          options: [
            '19 probes',
            '20 probes',
            '1000 probes',
            '2²⁰ probes',
            '1,000,000 probes',
          ],
          answer: 1,
          explain: 'Run the halving variant: 2¹⁹ = 524,288 ≤ 1,000,000 < 1,048,576 = 2²⁰, so ⌊log₂ 1,000,000⌋ = 19 and the census reads 19 + 1 = 20 — the count 2.3 pinned as data and this lesson closed as a theorem. Refute (a): 19 counts the halvings and forgets the probe that tests the last survivor — the +1 that earns its keep at every power of two and everywhere else besides. Refute (c): 1000 is the ITEM COUNT of 2.3\u2019s third witness — 1000 items cost 10 probes; a million items is a thousandfold more items but only twice the probes of 1024. Refute (d): 2²⁰ = 1,048,576 is the rung that brackets the register — a number comparable to the input, not the logarithm of it; the census is logarithmic precisely because the rung\u2019s exponent, 20, is the answer. Refute (e): 1,000,000 is the LINEAR scan\u2019s worst case, the whole register walked — and the census\u2019s headline is the factor of 50,000 between the two bills.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Certificate Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Recite the three-part correctness pattern, then run it on fact(3): name all three clauses for the factorial and trace the calls and returns down to 3! = 6.',
            solution: [
              'Recall the pattern: PRECONDITION — what the caller must promise; INVARIANT — if the recursive call returns its right answer, the caller returns its right answer; VARIANT — a nonnegative measure that strictly falls with every call.',
              'Name the factorial\u2019s three: the precondition n ≥ 0; the invariant "if fact(k) returns k!, the caller returns (k+1)·k! = (k+1)!"; the variant "n falls by 1 each call, reaching the base 0".',
              'Run fact(3): the descent fact(3) → fact(2) → fact(1) → fact(0) — three nested calls beneath the initial one, with the base fact(0) = 1 answering at once.',
              'Run the returns: fact(1) = 1 × 1 = 1, fact(2) = 2 × 1 = 2, fact(3) = 3 × 2 = 6 — and check against the definition: 3! = 3·2·1 = 6 ✓.',
              'Conclude: total correctness — the variant guarantees the machine halts on every n ≥ 0, and the invariant guarantees the answer is n!.',
            ],
            answer: 'precondition n ≥ 0, invariant (k+1)! = (k+1)·k!, variant n → n−1 → ⋯ → 0 — and fact(3) = 6 through three nested calls with returns 1 → 1 → 2 → 6.',
          },
          {
            q: 'Count both factorial machines at n = 5: name every nested call of the recursive version, count its multiplications on the way up, count the iterative version\u2019s multiplications, and say which machine suspends work and why.',
            solution: [
              'Run the descent: fact(5) opens fact(4), which opens fact(3), which opens fact(2), which opens fact(1), which opens fact(0) — FIVE nested calls beneath the initial call, and fact(0) = 1 answers without calling.',
              'Run the returns: 1 → 1 × 1 = 1 → 2 × 1 = 2 → 3 × 2 = 6 → 4 × 6 = 24 → 5 × 24 = 120 — five multiplications on the way up, one per returning frame.',
              'Run the iterative twin: result ← 1, then the passes k = 2, 3, 4, 5 read 1 × 2 = 2, × 3 = 6, × 4 = 24, × 5 = 120 — FOUR multiplications in all.',
              'Take stock of the memory: while fact(0) computes, five frames — fact(5) through fact(1) — sit suspended on the stack, each holding its n and its pending multiplication; the loop suspends nothing, holding one accumulator and one counter.',
              'Conclude: the same 120 both ways — the recursion pays 5 nested calls of bookkeeping (and its five returning multiplications), the loop pays 4 multiplications and no stack.',
            ],
            answer: 'the recursive machine: 5 nested calls (fact(4) through fact(0)) and 5 multiplications on the returns; the iterative machine: 4 multiplications and nothing suspended — the same 120, different bookkeeping.',
            figures: [
              {
                caption: 'Solved on the figure: the call count computed — the chain fact(5) → fact(0) with its five green call arrows, the return values 120, 24, 6, 2, 1, 1 beneath the frames, and the two ledgers (five nested calls against the loop\u2019s four multiplications).',
                svg: dm303S2(),
              },
            ],
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Work the recursive maximum on [7, 12, 3, 19, 8] in full: list every nested call, every comparison, and the answer — then state its three-part certificate and its worst-case count in terms of n.',
            solution: [
              'Run the descent: maxReg([7, 12, 3, 19, 8]) needs maxReg([12, 3, 19, 8]), which needs maxReg([3, 19, 8]), which needs maxReg([19, 8]), which needs maxReg([8]) — four nested calls, and the singleton base returns 8.',
              'Run the climb: 19 ≥ 8 returns 19; 3 ≥ 19 fails, return 19; 12 ≥ 19 fails, return 19; 7 ≥ 19 fails, return 19 — one comparison per returning frame, four comparisons in all.',
              'Count: n − 1 = 4 comparisons, the engine\u2019s pin — the same bill 2.1\u2019s iterative scan paid tracing 7 → 12 → 12 → 19 → 19 on the same register.',
              'Name the certificate: precondition — the register is nonempty; invariant — if the rest\u2019s maximum is m, the head test returns the maximum of head and rest together; variant — the length falls from n to n − 1 at every call, anchoring at 1.',
              'Conclude: total correctness at n − 1 comparisons worst case — the class Θ(n), the recursion paying the scan\u2019s linear bill exactly.',
            ],
            answer: '19, in n − 1 = 4 comparisons; certificate: nonempty precondition, the head-test invariant, the falling length — Θ(n), the same census as the iterative scan.',
          },
          {
            q: 'Run the recursive linear search on [17, 23, 8, 41, 15, 29] three times — hunting 41, hunting 29, and hunting the absent 99 — count the head tests each time, and state and justify the worst-case law.',
            solution: [
              'Run 41: the heads 17, 23, 8 fail, then 41 matches — found at seat 4 in 4 head tests, 2.1\u2019s witness unchanged.',
              'Run 29: the heads 17, 23, 8, 41, 15 fail, then the one-seat register [29] matches — 6 head tests, the target sitting last.',
              'Run 99: the same six heads all fail, and the seventh call receives the empty register, where the base answers not-found without a test — 6 head tests again, the absent worst case.',
              'Name the law: the worst case is n head tests, because the machine has exactly one test — the head — and a last-seat or absent target survives every discard; the empty-register base costs nothing.',
              'Conclude: Θ(n), the linear census of 2.3, now carried by a certificate: every discarded head was tested and failed (the invariant), the length falls by 1 per call (the variant), and any register order is admitted (the precondition).',
            ],
            answer: '41 in 4 tests; 29 in 6; 99 in 6 with the base answering not-found — the worst case is n = 6 head tests, Θ(n), held up by the tested-heads invariant and the falling length.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Run the recursive binary search on the sorted register [1, 2, …, 16] twice — hunting 15 and hunting 16: name every probe, the live interval after each, and the variant\u2019s ledger; then verify the worst-case census at n = 16 both ways.',
            solution: [
              'Run the hunt for 15: probe 1 tests a[8] = 8, under, keep [9, 16]; probe 2 tests a[12] = 12, under, keep [13, 16]; probe 3 tests a[14] = 14, under, keep [15, 16]; probe 4 tests a[15] = 15 — found at seat 15, in 4 probes.',
              'Run the hunt for 16: the same three probes, then probe 4 tests a[15] = 15, under, keep [16, 16]; probe 5 tests a[16] = 16 — found at seat 16, in 5 probes, the worst path.',
              'Check the ledger: the interval size high − low + 1 runs 16 → 8 → 4 → 2 → 1, at least halving at every probe — the variant doing its duty, one halving per surviving probe.',
              'Check the census two ways: the rungs give ⌊log₂ 16⌋ + 1 = 4 + 1 = 5; and the survivor chain 16 → 8 → 4 → 2 → 1 → 0 carries five arrows — five probes, capping the hunt for 15 at 4 and the worst hunt at 5.',
              'Conclude: the worst case at n = 16 is exactly 5 probes, tight for both verdicts — the census that 2.3 pinned as data is now a theorem with a witness-by-witness proof.',
            ],
            answer: 'hunting 15 costs 4 probes (seats 8, 12, 14, 15 — found); hunting 16 costs 5 (seats 8, 12, 14, 15, 16) — the worst case ⌊log₂ 16⌋ + 1 = 5, with the halving ledger 16 → 8 → 4 → 2 → 1 in agreement.',
            figures: [
              {
                caption: 'Solved on the figure: the probe count verified by halving — the survivor chain 16 → 8 → 4 → 2 → 1 → empty, five orange probes, each arrow annotated "m → at most m/2", with the rung check ⌊log₂ 16⌋ + 1 = 5.',
                svg: dm303S1(),
              },
            ],
          },
          {
            q: 'Prove the recursive linear search totally correct: state the precondition, prove the invariant by induction on the register length, exhibit the variant, and read off the worst-case count.',
            solution: [
              'State the precondition: none beyond possession of a register — any order at all is admitted, because the machine tests heads rather than inferring from order; the target may be any value.',
              'Set the predicate: P(n) reads "on every register of n seats, search(t) returns found if t occupies a seat, and not-found if t occupies none."',
              'Prove the base P(0): the empty register holds no target, and the machine answers not-found at once — the only correct verdict, delivered by the base case without a test.',
              'Prove the step P(n−1) ⇒ P(n): on n seats the machine tests the head — if the head is t, it returns found, correct; if not, then t, if present at all, occupies a seat of the rest, and P(n−1) certifies that the recursive call answers correctly; the frame returns that verdict unchanged. The discarded head was tested and failed: that is the whole invariant.',
              'Exhibit the variant: the register length, falling from n to n − 1 at every call — a nonnegative measure that cannot fall forever, so well-ordering delivers termination in at most n calls.',
              'Conclude: partial correctness by the induction, termination by the variant — total correctness; and the worst case is n head tests, because a last-seat or absent target survives every discard.',
            ],
            answer: 'total correctness: correct verdicts on every register (the head-test induction) and guaranteed halting (the falling length); worst case n head tests — Θ(n), 6 on the chapter\u2019s register.',
          },
          {
            q: 'Compute merge sort\u2019s comparison law from T(1) = 0 up to T(64), showing every recurrence step, and check each value against the closed form n·log₂ n − n + 1.',
            solution: [
              'Run the small stations: T(2) = 2T(1) + 1 = 1; T(4) = 2T(2) + 3 = 2·1 + 3 = 5; T(8) = 2T(4) + 7 = 2·5 + 7 = 17.',
              'Run the large stations: T(16) = 2T(8) + 15 = 2·17 + 15 = 49; T(32) = 2T(16) + 31 = 2·49 + 31 = 129; T(64) = 2T(32) + 63 = 2·129 + 63 = 321.',
              'Check the closed form station by station: 2·1−2+1 = 1 ✓; 4·2−4+1 = 5 ✓; 8·3−8+1 = 17 ✓; 16·4−16+1 = 49 ✓; 32·5−32+1 = 129 ✓; 64·6−64+1 = 321 ✓ — six matches, no exceptions.',
              'Take the level view at n = 8 as the reason: the merge climb pays n − 2ʲ at level j — 7, 6, 4 for the three levels — and summing those levels gives n·log₂ n − (n − 1), the closed form.',
              'Conclude: the register reads 1, 5, 17, 49, 129, 321 — the six engine-pinned values, computed here by hand and sitting on the closed form at every power of two.',
            ],
            answer: 'T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321 — each station matching n·log₂ n − n + 1 exactly.',
            figures: [
              {
                caption: 'Solved on the figure: the closed form checked at n = 8 — the three merge levels billed 4, 6 and 7, the total T(8) = 17, the recurrence check 2 × 5 + 7 = 17 and the closed-form check 24 − 8 + 1 = 17.',
                svg: dm303S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The recursive factorial computing 4! makes n nested calls, and the iterative twin pays n − 1 multiplications: on input 4 the pair reads (a) 4 nested calls and 3 multiplications (b) 3 nested calls and 4 multiplications (c) 4 nested calls and 4 multiplications (d) 5 nested calls and 3 multiplications (e) 3 nested calls and 3 multiplications. Choose, and refute the four you reject.',
            solution: [
              'Run the recursive machine: fact(4) opens fact(3), fact(3) opens fact(2), fact(2) opens fact(1), fact(1) opens fact(0) = 1 — FOUR nested calls beneath the initial one, and the returns multiply back 1 → 1 → 2 → 6 → 24.',
              'Run the iterative machine: result ← 1, then the passes k = 2, 3, 4 — 1 × 2 = 2, × 3 = 6, × 4 = 24 — THREE multiplications, no stack. Option (a).',
              'Refute (b): the swap is the classic — the recursion nests n calls (it must reach fact(0)), the loop multiplies n − 1 times (it starts its counter at 2); (b) reverses both.',
              'Refute (c): the "4 and 4" reading charges the loop n multiplications — but the loop\u2019s first pass already reads result = 1 = 1!, so it needs only the passes from k = 2 up: n − 1.',
              'Refute (d): 5 nested calls is the n = 5 count — at n = 4 the descent fact(4) → fact(0) is four calls deep, and the value would be 24 in five calls only if the input were 5.',
              'Refute (e): 3 and 3 undercounts both — the recursion cannot stop at fact(1) (the base is 0! = 1), and the loop cannot skip k = 4.',
            ],
            answer: '(a) 4 nested calls and 3 multiplications — the recursion nests n calls down to fact(0), the loop multiplies n − 1 times from k = 2; refuted: the swap (b), the n-multiplies misread (c), the n = 5 count (d), the double undercount (e).',
          },
          {
            q: 'Exam-style (GATE CS register). The merge-sort law reads T(n) = 2T(n/2) + (n−1) with T(1) = 0. The value of T(16) is: (a) 49 (b) 48 (c) 64 (d) 80 (e) 65,535. Choose, and refute the four you reject.',
            solution: [
              'Run the recurrence up: T(2) = 1, T(4) = 5, T(8) = 17, and T(16) = 2T(8) + 15 = 2 × 17 + 15 = 49 — option (a), matching the closed form 16·4 − 16 + 1 = 49.',
              'Refute (b): 48 is the closed form with the +1 dropped — the error is exactly the one free item of the final merge, the item that never needs a comparison.',
              'Refute (c): 64 is n·log₂ n alone, 16 × 4 — the leading term without its −n + 1 correction; the census prices the whole bill.',
              'Refute (d): 80 is 16 × 5, the closed form with log₂ n mis-read as 5 — one level too many: a 16-item register climbs only four merge levels (16 → 8 → 4 → 2 → 1).',
              'Refute (e): 65,535 = 2¹⁶ − 1 is the TOWERS OF HANOI bill at n = 16 — the wrong recursion entirely: Hanoi\u2019s T(n) = 2T(n−1) + 1 steps down by ONE, merge sort\u2019s halves; the same "2" in the law, entirely different growth.',
            ],
            answer: '(a) T(16) = 49 — by the recurrence 2 × 17 + 15 and by the closed form 16·4 − 16 + 1; refuted: 48 (the dropped +1), 64 (n log n alone), 80 (one level too many), 65,535 (the Hanoi law, the wrong recursion).',
          },
          {
            q: 'Exam-style (GATE CS register). Which of the following is the VARIANT — the termination measure — for the recursive binary search on a sorted register? (a) the value a[mid] of the last probe (b) the interval size high − low + 1, which at least halves at each probe (c) the number of comparisons made so far (d) the bound ⌊log₂ n⌋ + 1 (e) the target t. Choose, and refute the four you reject.',
            solution: [
              'Run the definition: a variant is a measure over a well-founded set that strictly falls at every recursive call — and for binary search the measure is the interval size high − low + 1, which at least halves at each surviving probe: 16 → 8 → 4 → 2 → 1 → 0. Option (b).',
              'Refute (a): the probed value does not fall in any controlled way — a sorted register may hold arbitrary values, and a probe\u2019s value can rise, fall, or repeat; it measures nothing about progress.',
              'Refute (c): the comparison count RISES as the search proceeds — a variant must strictly fall; an increasing quantity proves nothing about arrival.',
              'Refute (d): ⌊log₂ n⌋ + 1 is the BOUND the variant delivers — the number of probes the halving guarantees — it is a consequence of the measure, not the measure itself, and it does not change from probe to probe.',
              'Refute (e): the target t is an input — fixed for the whole computation; a variant must fall as the computation proceeds, and t never moves at all.',
            ],
            answer: '(b) high − low + 1, at least halving each probe — a strictly falling nonnegative measure, which is what a variant must be; refuted: the probe value (uncontrolled), the comparison count (rising), the bound (a consequence, not the measure), the target (an input, unmoving).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'University register. Define partial correctness and total correctness, state which half of the three-part pattern pays for each, and classify all six machines of the lesson\u2019s register — plus the Collatz recursion — under your definitions.',
            solution: [
              'Define partial correctness: IF the machine halts, its answer is correct — the invariant\u2019s half, proved by induction on the computation\u2019s structure (for fact: if fact(k) returns k!, the caller returns (k+1)!).',
              'Define total correctness: the machine halts AND the answer is correct — partial correctness plus termination, the variant\u2019s half, proved by well-ordering on the falling measure.',
              'Classify the register: all six machines — recursive factorial, iterative factorial, recursive linear search, recursive maximum, recursive binary search, merge sort — are TOTALLY correct: each carries an invariant (the carried clause, the loop clause, the head-test clause, the interval clause, the merge clause) and a variant (n falling, passes remaining, length falling, length falling, interval halving, subproblem size halving).',
              'Classify the Collatz recursion: it has a partial-correctness reading — IF a path reaches 1, the reported step count is right — but no variant is known after a century, so termination is unproved and total correctness is unowned; 2.1\u2019s halting question stays open exactly there.',
              'Conclude: the pattern\u2019s two halves are proved by different mathematics — an induction for the invariant, a well-ordering for the variant — and a certificate that omits either half is honestly incomplete.',
            ],
            answer: 'partial = invariant only ("if it halts, it is right"); total = invariant + variant ("it halts, and it is right"); the six machines of the register are total; the Collatz recursion is, at best, partial — its variant is the century-old blank.',
          },
          {
            q: 'University register. Derive the closed form T(n) = n·log₂ n − n + 1 from the law T(n) = 2T(n/2) + (n−1) at the powers of two, by summing the levels of the merge climb; then check the derivation against three pinned stations.',
            solution: [
              'Set the levels: for n = 2ᵏ, the merge climb has k levels — level j holds 2ʲ merges, each merging two sorted runs totalling n/2ʲ items, each merge costing at most n/2ʲ − 1 comparisons.',
              'Bill one level: 2ʲ × (n/2ʲ − 1) = n − 2ʲ comparisons at level j — the whole register\u2019s worth minus the free items.',
              'Sum the levels: Σ over j = 0 to k − 1 of (n − 2ʲ) = kn − (2ᵏ − 1) = n·log₂ n − (n − 1), since 2ᵏ = n and k = log₂ n.',
              'Write the closed form: T(n) = n·log₂ n − n + 1 at every power of two — the −(2ᵏ − 1) is the sum of the free items, one per merge, and it is what pulls the leading term n·log₂ n down to the true bill.',
              'Check three stations: n = 8 gives 8·3 − 8 + 1 = 17 ✓ (levels 7 + 6 + 4); n = 32 gives 32·5 − 32 + 1 = 129 ✓ (31 + 30 + 28 + 24 + 16); n = 64 gives 64·6 − 64 + 1 = 321 ✓ (63 + 62 + 60 + 56 + 48 + 32) — the derivation reproduces the engine\u2019s pins.',
            ],
            answer: 'level j bills n − 2ʲ; summing j = 0 … log₂ n − 1 gives Σ(kn − (2ᵏ − 1)) = n·log₂ n − n + 1 — checked: 17 at n = 8, 129 at n = 32, 321 at n = 64.',
          },
          {
            q: 'University register. Price the sorting trade at n = 1024: merge sort\u2019s closed form against bubble sort\u2019s census n(n−1)/2, both computed exactly; then state the doubling response of each and the census rung each sits on.',
            solution: [
              'Run merge sort: T(1024) = 1024·log₂ 1024 − 1024 + 1 = 1024 × 10 − 1024 + 1 = 10,240 − 1024 + 1 = 9,217 comparisons.',
              'Run bubble sort: 1024 × 1023 ÷ 2 = 523,776 comparisons — the quadratic census from 2.3.',
              'Form the quotient: 523,776 ÷ 9,217 ≈ 56.8 — the quadratic bill is nearly fifty-seven times the linearithmic bill at a thousand seats, against a factor of 6.3 at n = 64 (2,016 against 321): the gap widens without bound.',
              'Take the doubling response: doubling n takes merge sort\u2019s count from n·log₂ n − n + 1 to 2n·(log₂ n + 1) − 2n + 1 ≈ double plus 2n — ×2 and a little; bubble\u2019s (2n)(2n−1)/2 = 4 × n(n−1)/2 roughly — ×4.',
              'Conclude: merge sort sits on the Θ(n log n) rung — the rung 2.3 named for it and this chapter earned by law (3.11) — and bubble on Θ(n²); the master theorem that prices the whole family belongs to the Algorithms book on the CS shelf.',
            ],
            answer: 'merge sort 9,217 against bubble 523,776 at n = 1024 — a factor of ≈ 56.8 (≈ 6.3 at n = 64), widening per doubling: ×2-and-a-little against ×4; the linearithmic rung against the quadratic.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research register. Prove, by induction on the exponent k, that merge sort\u2019s comparison law T(n) = 2T(n/2) + (n−1) with T(1) = 0 satisfies T(2ᵏ) = 2ᵏ·k − 2ᵏ + 1 for every k ≥ 0 — the closed form n·log₂ n − n + 1 at every power of two — and check the proof against all six pinned stations.',
            solution: [
              'Set the predicate: Q(k) reads "T(2ᵏ) = 2ᵏ·k − 2ᵏ + 1" — equivalently, with n = 2ᵏ, T(n) = n·log₂ n − n + 1.',
              'Prove the base Q(0): T(2⁰) = T(1) = 0, and 2⁰·0 − 2⁰ + 1 = 0 − 1 + 1 = 0 ✓ — the anchor is the law\u2019s own base case, a single item sorted for free.',
              'Prove the step Q(k−1) ⇒ Q(k): T(2ᵏ) = 2T(2ᵏ⁻¹) + (2ᵏ − 1) by the law; by Q(k−1), T(2ᵏ⁻¹) = 2ᵏ⁻¹(k−1) − 2ᵏ⁻¹ + 1; hence T(2ᵏ) = 2(2ᵏ⁻¹(k−1) − 2ᵏ⁻¹ + 1) + 2ᵏ − 1 = 2ᵏ(k−1) − 2ᵏ + 2 + 2ᵏ − 1 = 2ᵏ·k − 2ᵏ + 1 ✓.',
              'Note the costume: the step spends only the previous rung n/2 — a WEAK step suffices at the powers of two, exactly as 3.2\u2019s census predicts for a step that builds from the predecessor alone; the full total-correctness proof for merge sort on all n is where the strong costume earns its keep, because a frame\u2019s two subproblems sit at arbitrary smaller sizes.',
              'Check all six stations: k = 1: 2·1 − 2 + 1 = 1 = T(2) ✓; k = 2: 4·2 − 4 + 1 = 5 = T(4) ✓; k = 3: 8·3 − 8 + 1 = 17 = T(8) ✓; k = 4: 16·4 − 16 + 1 = 49 = T(16) ✓; k = 5: 32·5 − 32 + 1 = 129 = T(32) ✓; k = 6: 64·6 − 64 + 1 = 321 = T(64) ✓ — six stations, six matches, the proof and the engine in exact agreement.',
              'Conclude: by induction on k, the closed form n·log₂ n − n + 1 holds at every power of two — the law the engine pinned is now a theorem, and the level-sum derivation of the L5 exercise is its arithmetic shadow.',
            ],
            answer: 'Q(0): T(1) = 0 = 1·0 − 1 + 1; step: T(2ᵏ) = 2(2ᵏ⁻¹(k−1) − 2ᵏ⁻¹ + 1) + 2ᵏ − 1 = 2ᵏ·k − 2ᵏ + 1 — hence T(n) = n·log₂ n − n + 1 at every n = 2ᵏ, verified at all six stations 1, 5, 17, 49, 129, 321.',
          },
          {
            q: 'Research register. Prove the recursive binary search TOTALLY correct: state the sortedness precondition, prove the interval invariant (both branches), prove termination by the halving variant, and derive the exact worst-case census ⌊log₂ n⌋ + 1 — closing 2.3\u2019s data as a theorem.',
            solution: [
              'State the precondition: the register is SORTED, a₁ ≤ a₂ ≤ ⋯ ≤ aₙ — on an unsorted register the machine is not slow, it is WRONG, because every discard is certified by order, not by testing.',
              'Prove the invariant I: "if t is present in the register, t occupies a seat in [low, high]." It holds at the initial call (the interval is the whole register). Suppose it holds before a probe at mid = ⌊(low+high)/2⌋: if a[mid] = t the search returns found — correct, and the invariant is discharged; if a[mid] < t, then by SORTEDNESS every seat low through mid holds a value ≤ a[mid] < t, so a present t cannot sit there and must live in [mid+1, high] — I holds for the recursive call; the branch a[mid] > t is symmetric. By induction on the probe count, I holds at every call.',
              'Read the empty interval: if low > high the machine answers not-found — and I certifies it, for "t present ⇒ t lives in an empty interval" is a contradiction; so t is absent. Both verdicts are correct.',
              'Prove termination by the variant: the measure m = high − low + 1 is a nonnegative integer, and each surviving probe at least halves it — the successor intervals [low, mid−1] and [mid+1, high] both hold at most ⌊m/2⌋ seats. A nonnegative integer that at least halves at every step reaches 0 in finitely many steps: after k probes at most n/2ᵏ seats remain, and the interval is empty once 2ᵏ > n.',
              'Derive the census: the least k with 2ᵏ > n is k = ⌊log₂ n⌋ + 1 — so at most ⌊log₂ n⌋ + 1 probes, and the worst paths (a power of two, the target at the final seat or absent) attain exactly that. Check the pinned witnesses: n = 16 gives 2⁴, census 5; n = 100: 2⁶ = 64 ≤ 100 < 128, census 7; n = 1,000,000: 2¹⁹ ≤ 10⁶ < 2²⁰, census 20.',
              'Conclude: partial correctness by the interval invariant, termination by the halving variant — total correctness, and the probe census 16 → 5, 100 → 7, 1,000,000 → 20 is now a theorem. (That no comparison-based search can do better is the pigeonhole floor of 2.3\u2019s L6 — the theorem\u2019s other half.)',
            ],
            answer: 'total correctness of binary search: the interval invariant holds at every call (sortedness certifies each discard, the empty interval certifies absence), and the variant high − low + 1 at least halves per probe — so the search halts within ⌊log₂ n⌋ + 1 probes, exactly the worst-case census: 5 at 16, 7 at 100, 20 at 1,000,000. 2.3\u2019s data, closed as a theorem.',
          },
        ] },
      ],
    },

    {
      kind: 'formula',
      name: 'The factorial recursion as an algorithm',
      latex: '\\text{fact}(0) = 1; \\qquad \\text{fact}(n) = n \\cdot \\text{fact}(n - 1) \\quad (n \\ge 0)',
      note: 'The 3.1 definition compiled into code, precondition and all: the base 0! = 1 answers without calling; the clause hands down n − 1. On n = 5 the recursion makes 5 nested calls — fact(4) through fact(0) — and multiplies five times on the return climb 1 → 1 → 2 → 6 → 24 → 120; the iterative twin pays n − 1 = 4 multiplications and no stack. Both Θ(n): the census unchanged, the bookkeeping different — the recursion pays in frames, the loop in counters.',
    },
    {
      kind: 'formula',
      name: 'The merge-sort law and its closed form',
      latex: 'T(n) = 2\\,T(n/2) + (n - 1), \\quad T(1) = 0; \\qquad T(n) = n \\log_2 n - n + 1 \\text{ at the powers of two}',
      note: 'Sorting n items costs the two half-sorts plus the top merge\u2019s at most n − 1 comparisons — the merge is the only bill, the split is free, the base T(1) = 0. The register: T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321, every station on the closed form (level j bills n − 2ʲ; the levels sum to n·log₂ n − n + 1). Class Θ(n log n) against bubble\u2019s Θ(n²) census n(n−1)/2: 321 against 2,016 at n = 64. The general recurrence machinery — the master theorem — belongs to the Algorithms book on the CS shelf.',
    },
    {
      kind: 'formula',
      name: 'The three-part correctness pattern',
      latex: '\\underbrace{\\text{precondition}}_{\\text{the gate}} \\;\\wedge\\; \\underbrace{\\text{invariant}}_{\\text{the carried clause}} \\;\\wedge\\; \\underbrace{\\text{variant}}_{\\text{the falling measure}} \\;\\Longrightarrow\\; \\text{total correctness}',
      note: 'The certificate every machine of this lesson carries: the precondition gates the inputs (n ≥ 0 for fact; SORTED for binary search; nonempty for the maximum); the invariant carries the answer (if the sub-calls return right answers, the caller returns its right answer — the inductive clause wearing code); the variant guarantees arrival (a nonnegative measure strictly falling each call — well-ordering forbids the endless fall). The invariant alone is partial correctness; with the variant, total. A correctness proof IS an induction proof wearing code.',
    },
    {
      kind: 'formula',
      name: 'The probe census, proved',
      latex: '\\lfloor \\log_2 n \\rfloor + 1 \\quad \\text{probes, worst case} \\qquad (n \\ge 1)',
      note: 'The exact worst-case probe count of binary search — 2.3\u2019s pinned data, now a theorem of this lesson. The witnesses: 16 → 5 (16 = 2⁴), 100 → 7 (64 ≤ 100 < 128), 1000 → 10 (2⁹ ≤ 1000 < 2¹⁰), 1,000,000 → 20 (2¹⁹ = 524,288 ≤ 10⁶ < 2²⁰). Sufficiency is the halving variant; necessity is the pigeonhole floor of 2.3\u2019s level six. Precondition: the register is SORTED — unsorted means wrong, not slow.',
    },
    {
      kind: 'formula',
      name: 'The halving variant',
      latex: 'm = \\text{high} - \\text{low} + 1 \\quad \\xrightarrow{\\;\\text{one probe}\\;} \\quad \\text{new } m \\le \\lfloor m/2 \\rfloor',
      note: 'The recursive binary search\u2019s termination measure: the interval\u2019s size, at least halving at every surviving probe — both successor intervals [low, mid−1] and [mid+1, high] hold at most ⌊m/2⌋ seats. After k probes at most n/2ᵏ seats remain, so the interval empties within ⌊log₂ n⌋ + 1 probes: the ledger 16 → 8 → 4 → 2 → 1 → 0 at n = 16. The general law the variant teaches: the speed of a recursion is the speed of its variant\u2019s fall — fall by 1 and you are linear (the factorial, the scans); at least halve and you are logarithmic.',
    },
    {
      kind: 'formula',
      name: 'The recursive scan family\u2019s census',
      latex: 'n \\;\\; (\\text{linear search}), \\qquad n - 1 \\;\\; (\\text{the maximum}), \\qquad \\lfloor \\log_2 n \\rfloor + 1 \\;\\; (\\text{binary search})',
      note: 'The search-and-scan family\u2019s exact worst-case counts, each with its certificate: the linear search tests one head per call — worst n, the 6 on [17, 23, 8, 41, 15, 29]; the maximum compares head against the rest\u2019s max once per frame — n − 1, the 4 on [7, 12, 3, 19, 8]; the binary search halves its interval each probe — ⌊log₂ n⌋ + 1, the 5 at n = 16. The first two sit on Θ(n), the third on Θ(log n): the measure\u2019s fall names the class.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'recursive algorithm', def: 'An algorithm whose body invokes itself on an argument strictly closer to a base case, with at least one base case that returns without self-invocation. Every call either answers at the base or hands a strictly smaller problem downward: the factorial (base 0! = 1, clause n·fact(n−1)), the searches (drop the head, or halve the interval), the maximum (keep the rest), merge sort (halve the register). 2.1\u2019s five properties still govern, and finiteness is the property the variant must prove.' },
        { term: 'correctness proof', def: 'A mathematical proof that a program meets its specification on every admitted input — an induction proof wearing code. Its three parts: the precondition gates the inputs; the invariant carries the answer (if the sub-calls return right answers, the caller returns its right answer); the variant guarantees arrival. The universal conclusion — every admitted input at once, by one schema — is what no battery of tests can deliver: a test witnesses, a proof covers.' },
        { term: 'the invariant', def: 'The property that survives every step of a computation, granted it held before: for the factorial, "if fact(k) returns k!, the caller returns (k+1)·k! = (k+1)!"; for binary search, "t, if present, lives in [low, high]"; for the merge, "the output is a sorted permutation of the inputs". Proving the invariant is an induction on the computation\u2019s structure, and it delivers partial correctness: if the machine halts, the answer is right.' },
        { term: 'the variant (termination)', def: 'A measure over a well-founded set — in this chapter, a nonnegative integer — that strictly falls at every recursive call: n falling by 1 for the factorial, the register length falling by 1 for the scans, high − low + 1 at least halving for binary search, the subproblem size halving for merge sort. 3.2\u2019s well-ordering forbids the endless fall, so every descent reaches its base — termination, proved; with the invariant, total correctness.' },
        { term: 'divide and conquer', def: 'The algorithmic pattern that solves a problem of size n by SPLITTING it into several strictly smaller subproblems, SOLVING each by the same algorithm, and COMBINING the answers. Merge sort is the canonical case — halve, sort each half, merge — with cost law T(n) = 2T(n/2) + (n−1): the combine step carries the whole bill. The factorial and the searches are the degenerate k = 1 case, their call trees chains; the pattern earns its keep precisely when the combine bill is small.' },
        { term: 'program verification', def: 'The discipline of proving — by mathematical argument, not by testing — that a program meets its specification on every admitted input. This chapter\u2019s three-part pattern is its core at textbook scale; the formal theory belongs to the CS shelf, and the general halting question to the Mathematical Logic book. The honest boundary: no algorithm finds variants for every program — verification is a craft with an unbounded ceiling, and the ceiling is proved, not assumed.' },
        { term: 'partial and total correctness', def: 'Partial correctness is the invariant\u2019s half: IF the machine halts, its answer is right. Total correctness adds the variant\u2019s half: the machine halts AND the answer is right. The Collatz recursion is the canonical orphan — plausibly partially correct, with no variant known after a century, total correctness unowned. The halves are proved by different mathematics, an induction for the invariant and a well-ordering for the variant, and a certificate missing either half is honestly incomplete.' },
        { term: 'the call tree', def: 'The tree whose nodes are calls and whose edges are invocations: fact(5) → fact(4) → ⋯ → fact(0) is a chain one frame wide and 5 nested calls deep; merge sort\u2019s call tree is a full binary tree, two children per frame; binary search\u2019s is a single path through halving intervals. Reading the tree downward is the descent — the stack grows; reading it upward is the return — the answers combine. The tree\u2019s shape names the recursion: a chain for one self-call, a branching tree for divide and conquer.' },
        { term: 'the stack price', def: 'The recursion\u2019s bookkeeping bill: while the base computes, every suspended frame above it holds its own arguments and its pending work — for fact(5), five frames, fact(5) through fact(1), each awaiting one multiplication. The pin: the iterative factorial builds 5! = 120 in 4 multiplications with no stack; the recursive factorial makes 5 nested calls for the same 120 — the stack cost. Both are Θ(n): the census unchanged, and the recursion buys the 3.1 definition verbatim at the price of the frames.' },
        { term: 'the interval invariant', def: 'Binary search\u2019s carried clause: if the target t is present in the register at all, t occupies a seat in the live interval [low, high]. It holds at the initial call — the interval is the whole register — and survives every probe by the sortedness precondition: a probe reading a[mid] < t certifies every seat at or left of mid as wrong for t, so a present t must live in [mid+1, high]. The emptied interval certifies absence: not-found is the invariant\u2019s own verdict.' },
        { term: 'the halving variant', def: 'The recursive binary search\u2019s termination measure: m = high − low + 1, the interval\u2019s size, which at least halves at every surviving probe — both successor intervals hold at most ⌊m/2⌋ seats, so after k probes at most n/2ᵏ remain and the interval empties within ⌊log₂ n⌋ + 1 probes. The census 16 → 5, 100 → 7, 1,000,000 → 20 is this variant\u2019s ledger — and the general law it teaches: the speed of a recursion is the speed of its variant\u2019s fall.' },
        { term: 'the comparison law (merge sort)', def: 'T(n) = 2T(n/2) + (n−1) with T(1) = 0: sorting n items costs the two half-sorts plus the top merge\u2019s at most n − 1 comparisons — the merge is the only bill. The register reads T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321, every station on the closed form n·log₂ n − n + 1 (level j bills n − 2ʲ, and the levels sum to the form). Class Θ(n log n), against bubble sort\u2019s Θ(n²) census n(n−1)/2 — 321 against 2,016 at n = 64, and the gap unbounded.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one built the recursive machine: the factorial compiled from its 3.1 definition and traced through 5 nested calls down to the base 0! = 1, the returns multiplying back up to 120 — priced honestly against the iterative twin\u2019s 4 multiplications and no stack — with the recursive maximum paying n − 1 = 4 comparisons on [7, 12, 3, 19, 8]. Section two named the three-part proof — precondition n ≥ 0, the invariant (k+1)! = (k+1)·k!, the variant n falling by 1 — and stated the chapter\u2019s thesis once: a correctness proof is an induction proof wearing code. Section three certified the search family: the recursive linear search\u2019s worst 6 on [17, 23, 8, 41, 15, 29], the binary search\u2019s interval invariant and halving variant, and the probe census 16 → 5, 100 → 7, 1,000,000 → 20 — 2.3\u2019s data closed as a theorem. Section four ran divide and conquer: merge sort\u2019s law T(n) = 2T(n/2) + (n−1) climbing 1, 5, 17, 49, 129, 321 to the closed form n·log₂ n − n + 1 at every power of two, Θ(n log n) against bubble\u2019s Θ(n²), the master theorem named forward to the Algorithms book. Section five named the discipline — program verification — separated partial from total correctness, and revisited 2.1\u2019s halting question honestly: termination a theorem for these machines, undecidable in general, the Mathematical Logic book holding the proof. Section six read the chapter off one page — 3.1\u2019s objects, 3.2\u2019s certificates, 3.3\u2019s machines certified — and re-issued the book\u2019s map: chapter 4 takes counting to depth. The headline rides home with the reader: definition, proof, and program are one engine in three costumes, and the next program you write can carry what this chapter taught you to write for it — a precondition, an invariant, a variant: the certificate that the machine is right, and that the answer arrives.',
    },
  ],
}

export const chapter3: Chapter = {
  number: 3,
  slug: 'recursion-and-induction',
  title: 'Recursion and Induction at Work',
  summary:
    'Advanced Algebra’s domino principle, industrialized: recursive definitions (including structural induction on recursively-defined sets), strong induction and the well-ordering connection, recursive algorithms with their correctness proofs (program verification named), and the divide-and-conquer pattern met early. The proof method and the computation method revealed as the same idea read twice.',
  status: 'complete',
  lessons: [lessonDm301, lessonDm302, lessonDm303],
}
