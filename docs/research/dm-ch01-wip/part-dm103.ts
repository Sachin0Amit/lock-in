import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm103 seat:     */
/* green-ink / teal / amber family, the discrete-census hues; every    */
/* hex pinned by the spec, the cross-seat collision law honored —      */
/* dm103c and dm103f, never a bare dm)                                 */
/* ------------------------------------------------------------------ */
const dm103c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the set circles
  teal: '#0d9488', // vivid teal — curves, census dots, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, witnesses, moving points
  red: '#dc2626', // vivid red — warnings, verdicts, traps
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, region fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const dm103f = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm103 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)       */
/* ------------------------------------------------------------------ */
const dm103Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm103c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${dm103f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm103Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm103c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${dm103f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm103c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm103Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm103c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm103Dot = (x: number, y: number, color = dm103c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm103Circ = (cx: number, cy: number, r: number, color = dm103c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm103Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm103Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** a rounded element chip with its label centred inside */
const dm103Chip = (
  x: number, y: number, s: string,
  fill = dm103c.panel, stroke = dm103c.green, color = dm103c.ink, h = 24,
): string => {
  const w = 20 + s.length * 7.4
  return `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>` +
    `<text x="${x}" y="${(y + 4.4).toFixed(1)}" font-family="${dm103f}" font-size="12.5" fill="${color}" text-anchor="middle" font-weight="700">${s}</text>`
}

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm103Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm103Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm103c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm103Line(sx, sy, ex, ey, color, w, dash) + dm103Head(x2, y2, ux, uy, color) +
    (both ? dm103Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const dm103Badge = (x: number, y: number, s: string, ring = dm103c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm103c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${dm103f}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm103Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the two notations: the roster lists on the left    */
/* (E = {0,2,4,6,8} in braces, membership reads); the builder gates    */
/* on the right (U = {0,…,9} through the predicate P(x): x is even,    */
/* the passers to E, the rejected to U − E = the odds)                 */
/* ------------------------------------------------------------------ */
const dm103F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE TWO NOTATIONS — THE ROSTER LISTS, THE BUILDER GATES', 13, dm103c.ink, 'middle', '700'))
  // ---- left panel: the roster
  parts.push(dm103Rect(20, 34, 350, 300, dm103c.panel, 0.5, dm103c.sep, 1.4))
  parts.push(dm103Txt(195, 58, 'THE ROSTER — EVERY ELEMENT LISTED', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(56, 196, '{', 46, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(334, 196, '}', 46, dm103c.green, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    parts.push(dm103Chip(102 + i * 46, 190, `${2 * i}`, dm103c.panel2, dm103c.orange))
  }
  parts.push(dm103Txt(195, 240, 'E = {0, 2, 4, 6, 8} — five elements', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(195, 262, 'order ignored, repetition ignored:', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(195, 280, '{8, 6, 4, 2, 0} names the same set', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(195, 306, '2 ∈ E — true', 11.5, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(195, 326, '3 ∉ E — 3 fails the even test', 11.5, dm103c.red, 'middle', '700'))
  // ---- right panel: the builder
  parts.push(dm103Rect(390, 34, 350, 300, dm103c.panel2, 0.5, dm103c.sep, 1.4))
  parts.push(dm103Txt(565, 58, 'THE BUILDER — A DOMAIN AND A GATE', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(565, 80, 'U = {0, 1, 2, …, 9} — declared first, honest and local', 10.5, dm103c.tealInk, 'middle', '600'))
  for (let d = 0; d <= 9; d++) {
    parts.push(dm103Chip(424 + d * 31, 108, `${d}`, dm103c.white, d % 2 === 0 ? dm103c.green : dm103c.red))
  }
  parts.push(dm103Rect(404, 134, 322, 30, dm103c.sep, 0.7, dm103c.amber, 1.6))
  parts.push(dm103Txt(565, 154, 'THE GATE — the predicate P(x): x is even', 11.5, dm103c.ink, 'middle', '700'))
  // the two verdict boxes
  parts.push(dm103Rect(404, 196, 150, 92, dm103c.panel, 0.85, dm103c.green, 1.8))
  parts.push(dm103Txt(479, 214, 'PASSES — E', 11, dm103c.green, 'middle', '700'))
  parts.push(dm103Chip(441, 240, '0', dm103c.white, dm103c.green))
  parts.push(dm103Chip(479, 240, '2', dm103c.white, dm103c.green))
  parts.push(dm103Chip(517, 240, '4', dm103c.white, dm103c.green))
  parts.push(dm103Chip(460, 268, '6', dm103c.white, dm103c.green))
  parts.push(dm103Chip(498, 268, '8', dm103c.white, dm103c.green))
  parts.push(dm103Rect(574, 196, 150, 92, dm103c.white, 0.9, dm103c.red, 1.8))
  parts.push(dm103Txt(649, 214, 'REJECTED — U − E', 11, dm103c.red, 'middle', '700'))
  parts.push(dm103Chip(611, 240, '1', dm103c.white, dm103c.red))
  parts.push(dm103Chip(649, 240, '3', dm103c.white, dm103c.red))
  parts.push(dm103Chip(687, 240, '5', dm103c.white, dm103c.red))
  parts.push(dm103Chip(630, 268, '7', dm103c.white, dm103c.red))
  parts.push(dm103Chip(668, 268, '9', dm103c.white, dm103c.red))
  // the arrows: evens pass (teal solid), odds deflect (red dashed)
  for (let d = 0; d <= 9; d++) {
    const x = 424 + d * 31
    if (d % 2 === 0) parts.push(dm103Arrow(x, 122, 479 + (d / 2) * 8, 194, dm103c.teal, 1.6))
    else parts.push(dm103Arrow(x, 122, 649 - ((d - 1) / 2) * 8, 194, dm103c.red, 1.6, '4 3'))
  }
  parts.push(dm103Txt(565, 318, 'x ∈ E exactly when P(x) is TRUE — 1.2\u2019s logic at the gate', 10.5, dm103c.tealInk, 'middle', '600'))
  // ---- footnotes
  parts.push(dm103Txt(380, 356, 'the builder is 1.2\u2019s logic with its sleeves rolled: E = {x ∈ U : x is even} — the domain clause x ∈ U AND the predicate x is even', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 374, 'to ask 2 ∈ E is to evaluate the predicate at 2: TRUE — membership is a truth value, one row of a truth table, computed rather than remembered', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 392, 'the rejected column is the complement: U − E = {1, 3, 5, 7, 9}, the odds — five elements, every one of them a witness that the gate does its work', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 400, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the algebra four-panel: A ∪ B, A ∩ B, A − B,       */
/* A △ B shaded on the pinned rosters A = {1,2,3,4}, B = {3,4,5,6}    */
/* (regions via clipPath; the lens painted back to paper where the     */
/* region excludes it)                                                */
/* ------------------------------------------------------------------ */
const dm103F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE ALGEBRA FOUR-PANEL — THE PINNED PAIR THROUGH THE OPERATIONS', 13, dm103c.ink, 'middle', '700'))
  const panels: Array<{ px: number; py: number; cap: string; mode: 'union' | 'inter' | 'diff' | 'sym'; res1: string; res2: string }> = [
    { px: 16, py: 38, cap: 'A ∪ B — OWNED BY EITHER', mode: 'union', res1: 'A ∪ B = {1, 2, 3, 4, 5, 6}', res2: '|A ∪ B| = 6 = 4 + 4 − 2' },
    { px: 396, py: 38, cap: 'A ∩ B — OWNED BY BOTH', mode: 'inter', res1: 'A ∩ B = {3, 4}', res2: 'the overlap: |A ∩ B| = 2' },
    { px: 16, py: 300, cap: 'A − B — A MINUS THE OVERLAP', mode: 'diff', res1: 'A − B = {1, 2}', res2: 'what A owns and B does not' },
    { px: 396, py: 300, cap: 'A △ B — EXACTLY ONE (SET XOR)', mode: 'sym', res1: 'A △ B = {1, 2, 5, 6}', res2: '|A △ B| = 4 = 4 + 4 − 2·2' },
  ]
  panels.forEach((p, i) => {
    const W = 348, H = 252
    parts.push(dm103Rect(p.px, p.py, W, H, dm103c.paper, 1, dm103c.sep, 1.4))
    parts.push(dm103Txt(p.px + W / 2, p.py + 22, p.cap, 11.5, dm103c.ink, 'middle', '700'))
    const ax = p.px + 122, bx = p.px + 206, cy = p.py + 112, r = 62
    if (p.mode === 'union') {
      parts.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
      parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
    } else if (p.mode === 'inter') {
      parts.push(`<clipPath id="dm103f2c${i}"><circle cx="${ax}" cy="${cy}" r="${r}"/></clipPath>`)
      parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.amber}" fill-opacity="0.45" clip-path="url(#dm103f2c${i})"/>`)
    } else {
      parts.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
      parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
      parts.push(`<clipPath id="dm103f2c${i}"><circle cx="${ax}" cy="${cy}" r="${r}"/></clipPath>`)
      parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.paper}" clip-path="url(#dm103f2c${i})"/>`)
    }
    parts.push(dm103Circ(ax, cy, r, dm103c.green, 2.4))
    parts.push(dm103Circ(bx, cy, r, dm103c.teal, 2.4))
    parts.push(dm103Chip(p.px + 95, cy - 22, '1', dm103c.white, dm103c.green))
    parts.push(dm103Chip(p.px + 95, cy + 22, '2', dm103c.white, dm103c.green))
    parts.push(dm103Chip(p.px + 164, cy - 22, '3', dm103c.white, dm103c.amber))
    parts.push(dm103Chip(p.px + 164, cy + 22, '4', dm103c.white, dm103c.amber))
    parts.push(dm103Chip(p.px + 232, cy - 22, '5', dm103c.white, dm103c.teal))
    parts.push(dm103Chip(p.px + 232, cy + 22, '6', dm103c.white, dm103c.teal))
    parts.push(dm103Txt(p.px + 82, cy + r + 20, 'A', 12.5, dm103c.green, 'middle', '700'))
    parts.push(dm103Txt(p.px + 246, cy + r + 20, 'B', 12.5, dm103c.teal, 'middle', '700'))
    parts.push(dm103Txt(p.px + W / 2, p.py + H - 38, p.res1, 12, dm103c.ink, 'middle', '700'))
    parts.push(dm103Txt(p.px + W / 2, p.py + H - 18, p.res2, 10.5, dm103c.tealInk, 'middle', '600'))
  })
  parts.push(dm103Txt(380, 576, 'the pinned rosters: A = {1, 2, 3, 4}, B = {3, 4, 5, 6} — the overlap {3, 4} is what the + of the counting laws must price, once or twice', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 594, '△ is the set XOR — 1.2\u2019s ⊕ read on sets: exactly one, never both, never neither; the check 4 + 4 − 2 = 6 = |A ∪ B| runs in the lesson\u2019s third section', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 604, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the 40-student Venn: M (22) and C (18) in the      */
/* class of 40; regions 13 maths only / 9 both / 9 CS only / 9 neither */
/* — the census's own double-9 joke; the law's arithmetic at the right  */
/* ------------------------------------------------------------------ */
const dm103F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE 40-STUDENT CENSUS — 22 MATHEMATICS, 18 COMPUTER SCIENCE, 9 BOTH', 13, dm103c.ink, 'middle', '700'))
  // the universe box: the class of 40
  parts.push(dm103Rect(30, 42, 550, 366, dm103c.panel2, 0.35, dm103c.amber, 1.6))
  parts.push(dm103Txt(46, 64, 'U — the class of 40', 11.5, dm103c.ink, 'start', '700'))
  // the two circles
  const Mx = 218, Cx = 364, cy = 226, r = 116
  parts.push(`<circle cx="${Mx}" cy="${cy}" r="${r}" fill="${dm103c.panel}" fill-opacity="0.75"/>`)
  parts.push(`<circle cx="${Cx}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.7"/>`)
  parts.push(dm103Circ(Mx, cy, r, dm103c.green, 2.8))
  parts.push(dm103Circ(Cx, cy, r, dm103c.teal, 2.8))
  parts.push(dm103Txt(150, 118, 'M — mathematics, 22', 11.5, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(432, 118, 'C — computer science, 18', 11.5, dm103c.tealInk, 'middle', '700'))
  // the four region counts
  parts.push(dm103Txt(170, 234, '13', 21, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(170, 258, 'maths only', 10, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Txt(291, 234, '9', 21, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(291, 258, 'both', 10, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Txt(416, 234, '9', 21, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(416, 258, 'CS only', 10, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Txt(528, 300, '9', 21, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(528, 324, 'neither', 10, dm103c.red, 'middle', '600'))
  // the arithmetic panel at the right
  parts.push(dm103Rect(598, 84, 152, 216, dm103c.panel, 0.7, dm103c.sep, 1.4))
  parts.push(dm103Txt(608, 108, '|M| = 22 — maths', 11, dm103c.ink, 'start', '600'))
  parts.push(dm103Txt(608, 134, '|C| = 18 — CS', 11, dm103c.ink, 'start', '600'))
  parts.push(dm103Txt(608, 160, '|M ∩ C| = 9 — both', 11, dm103c.ink, 'start', '600'))
  parts.push(dm103Txt(608, 194, '|M ∪ C| = 22 + 18 − 9', 11.5, dm103c.amber, 'start', '700'))
  parts.push(dm103Txt(608, 216, '= 31 — at least one', 11.5, dm103c.amber, 'start', '700'))
  parts.push(dm103Txt(608, 250, 'neither = 40 − 31', 11.5, dm103c.red, 'start', '700'))
  parts.push(dm103Txt(608, 272, '= 9 — outside both', 11.5, dm103c.red, 'start', '700'))
  // footnotes
  parts.push(dm103Txt(380, 428, 'three of the four regions read 9 — both 9, CS only 9, neither 9: the census\u2019s own double-9 joke, and the both-region 13 = 22 − 9 its straight face', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 446, 'the law at work: |M ∪ C| = |M| + |C| − |M ∩ C| = 22 + 18 − 9 = 31 study at least one; 40 − 31 = 9 study neither — every number engine-pinned before the prose', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 456, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the inclusion-exclusion arithmetic drawn: the  */
/* naive sum 22 + 18 = 40 pays the both-9 twice (hatched); the repair   */
/* −9 gives the union 31 = 13 + 9 + 9; the class of 40 splits 31 + 9   */
/* ------------------------------------------------------------------ */
const dm103S1 = (): string => {
  const parts: string[] = []
  const U = 11 // px per student
  parts.push(dm103Txt(380, 16, 'S1 — THE INCLUSION-EXCLUSION ARITHMETIC — WHY THE PLUS NEEDS THE MINUS', 13, dm103c.ink, 'middle', '700'))
  // the naive sum: the two raw bars
  parts.push(dm103Txt(380, 42, 'THE NAIVE SUM — 22 + 18 = 40 — PAYS THE BOTH-9 TWICE', 11.5, dm103c.red, 'middle', '700'))
  parts.push(dm103Rect(60, 56, 13 * U, 32, dm103c.sep, 0.9, dm103c.green, 1.6))
  parts.push(dm103Rect(60 + 13 * U, 56, 9 * U, 32, dm103c.amber, 0.75, dm103c.green, 1.6))
  parts.push(dm103Txt(52, 76, '|M| = 22', 11.5, dm103c.ink, 'end', '700'))
  parts.push(dm103Txt(60 + 6.5 * U, 76, '13', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(60 + 17.5 * U, 76, '9', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Rect(60, 100, 9 * U, 32, dm103c.amber, 0.75, dm103c.teal, 1.6))
  parts.push(dm103Rect(60 + 9 * U, 100, 9 * U, 32, dm103c.sep, 0.9, dm103c.teal, 1.6))
  parts.push(dm103Txt(52, 120, '|C| = 18', 11.5, dm103c.ink, 'end', '700'))
  parts.push(dm103Txt(60 + 4.5 * U, 120, '9', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(60 + 13.5 * U, 120, '9', 12, dm103c.ink, 'middle', '700'))
  // hatch the both-9 segments — they are the double payment
  for (let t = 60 + 13 * U + 5; t < 60 + 22 * U; t += 9) parts.push(dm103Line(t, 59, t - 10, 85, dm103c.red, 1.3))
  for (let t = 65; t < 60 + 9 * U; t += 9) parts.push(dm103Line(t, 103, t - 10, 129, dm103c.red, 1.3))
  parts.push(dm103Txt(340, 76, 'the both-9 sits in BOTH bars', 11, dm103c.red, 'start', '700'))
  parts.push(dm103Txt(340, 94, '— hatched twice: paid twice by +', 11, dm103c.red, 'start', '600'))
  parts.push(dm103Txt(340, 120, '22 + 18 = 40 overshoots the union by 9', 11, dm103c.ink, 'start', '600'))
  // the repair
  parts.push(dm103Txt(380, 164, 'THE REPAIR — SUBTRACT ONE PAYMENT: − |M ∩ C| = − 9', 11.5, dm103c.green, 'middle', '700'))
  parts.push(dm103Rect(60, 180, 13 * U, 32, dm103c.sep, 0.9, dm103c.green, 1.6))
  parts.push(dm103Rect(60 + 13 * U, 180, 9 * U, 32, dm103c.amber, 0.75, dm103c.green, 1.6))
  parts.push(dm103Rect(60 + 22 * U, 180, 9 * U, 32, dm103c.sep, 0.9, dm103c.teal, 1.6))
  parts.push(dm103Txt(52, 200, '|M ∪ C| = 31', 11.5, dm103c.ink, 'end', '700'))
  parts.push(dm103Txt(60 + 6.5 * U, 200, '13', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(60 + 17.5 * U, 200, '9', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(60 + 26.5 * U, 200, '9', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(440, 200, 'the overlap paid ONCE — every student counted exactly once', 11, dm103c.ink, 'start', '600'))
  // the class of 40
  parts.push(dm103Txt(380, 244, 'THE CLASS OF 40 = 31 AT LEAST ONE + 9 NEITHER', 11.5, dm103c.ink, 'middle', '700'))
  parts.push(dm103Rect(60, 260, 31 * U, 32, dm103c.sep, 0.9, dm103c.green, 1.6))
  parts.push(dm103Rect(60 + 31 * U, 260, 9 * U, 32, dm103c.panel2, 0.95, dm103c.red, 1.8))
  parts.push(dm103Txt(60 + 15.5 * U, 280, '31 — at least one', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(60 + 35.5 * U, 280, '9 neither', 12, dm103c.red, 'middle', '700'))
  parts.push(dm103Txt(530, 280, '40 − 31 = 9 — the regions 13, 9, 9, 9', 11, dm103c.tealInk, 'start', '600'))
  // footnotes
  parts.push(dm103Txt(380, 322, 'the law: |M ∪ C| = |M| + |C| − |M ∩ C| = 22 + 18 − 9 = 31 — the minus sign does not punish the overlap, it restores a double payment to a single one', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 340, 'engine-pinned: at least one 31, neither 9 — and the three 9-regions of Figure F3 (both, CS only, neither) are the census\u2019s own joke', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 352,
    'The inclusion-exclusion arithmetic drawn: the naive sum 22 + 18 double-pays the both-9, the repair subtracts 9 once, and the class of 40 splits into 31 at least one and 9 neither',
    'Three bar rows. The first row shows the bar for mathematics of 22 units split into 13 only and 9 both, and the bar for computer science of 18 units split into 9 both and 9 only, with both 9-segments hatched in red because the naive sum counts them twice. The second row shows the repaired union bar of 31 units as 13 + 9 + 9 after subtracting one payment of 9. The third row shows the class of 40 as 31 at least one plus 9 neither. Notes state the law and the double-count honesty.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the △ computation on the pinned pair: the      */
/* two exclusive regions shaded, the overlap cleared, the counting      */
/* law and its union-law twin check at the right                        */
/* ------------------------------------------------------------------ */
const dm103S2 = (): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'S2 — THE SYMMETRIC DIFFERENCE COMPUTED ON THE PINNED PAIR', 13, dm103c.ink, 'middle', '700'))
  // the universe frame
  parts.push(dm103Rect(30, 44, 530, 268, dm103c.panel2, 0.3, dm103c.amber, 1.4))
  parts.push(dm103Txt(44, 64, 'U', 11.5, dm103c.ink, 'start', '700'))
  // the two circles with the △ region shaded: fill both, clear the lens
  const ax = 225, bx = 330, cy = 182, r = 88
  parts.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
  parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
  parts.push(`<clipPath id="dm103s2a"><circle cx="${ax}" cy="${cy}" r="${r}"/></clipPath>`)
  parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.paper}" clip-path="url(#dm103s2a)"/>`)
  parts.push(dm103Circ(ax, cy, r, dm103c.green, 2.8))
  parts.push(dm103Circ(bx, cy, r, dm103c.teal, 2.8))
  // the elements
  parts.push(dm103Chip(170, cy - 18, '1', dm103c.white, dm103c.green))
  parts.push(dm103Chip(170, cy + 20, '2', dm103c.white, dm103c.green))
  parts.push(dm103Chip(277, cy - 18, '3', dm103c.white, dm103c.red))
  parts.push(dm103Chip(277, cy + 20, '4', dm103c.white, dm103c.red))
  parts.push(dm103Chip(390, cy - 18, '5', dm103c.white, dm103c.teal))
  parts.push(dm103Chip(390, cy + 20, '6', dm103c.white, dm103c.teal))
  parts.push(dm103Txt(170, cy + 52, 'A − B', 10.5, dm103c.tealInk, 'middle', '700'))
  parts.push(dm103Txt(277, cy + 52, 'A ∩ B — excluded', 10, dm103c.red, 'middle', '700'))
  parts.push(dm103Txt(390, cy + 52, 'B − A', 10.5, dm103c.tealInk, 'middle', '700'))
  parts.push(dm103Txt(158, 284, 'A = {1, 2, 3, 4}', 11, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(400, 284, 'B = {3, 4, 5, 6}', 11, dm103c.tealInk, 'middle', '700'))
  // the computation column
  parts.push(dm103Rect(580, 44, 172, 268, dm103c.panel, 0.7, dm103c.sep, 1.4))
  parts.push(dm103Txt(590, 68, 'A − B = {1, 2}', 11.5, dm103c.ink, 'start', '700'))
  parts.push(dm103Txt(590, 94, 'B − A = {5, 6}', 11.5, dm103c.ink, 'start', '700'))
  parts.push(dm103Txt(590, 122, 'A △ B = (A − B) ∪ (B − A)', 10.5, dm103c.ink, 'start', '700'))
  parts.push(dm103Txt(590, 144, '= {1, 2, 5, 6}', 11.5, dm103c.amber, 'start', '700'))
  parts.push(dm103Txt(590, 176, '|A △ B| = 4 + 4 − 2·2', 11, dm103c.ink, 'start', '700'))
  parts.push(dm103Txt(590, 196, '= 4', 11.5, dm103c.amber, 'start', '700'))
  parts.push(dm103Txt(590, 228, 'check: 4 + 4 − 2 = 6', 11, dm103c.ink, 'start', '700'))
  parts.push(dm103Txt(590, 248, '= |A ∪ B| — the twin law', 10.5, dm103c.tealInk, 'start', '700'))
  // footnotes
  parts.push(dm103Txt(380, 330, '△ is the set XOR — 1.2\u2019s ⊕ read on sets: exactly one membership holds; 3 and 4 hold both and are excluded, 1, 2, 5 and 6 hold one and survive', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 348, 'the union law subtracts the overlap ONCE (the union keeps it); the △ law subtracts it TWICE (△ deletes it) — where the overlap goes, the count follows', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 360,
    'The symmetric difference computed on the pinned pair: the two exclusive regions shaded, the overlap cleared, and the counting law 4 + 4 − 2·2 = 4 with its union-law twin check',
    'A Venn diagram of two overlapping circles labelled A equals the set 1, 2, 3, 4 and B equals the set 3, 4, 5, 6. Both exclusive crescents are shaded amber while the lens is cleared back to paper, with element chips 1 and 2 in the A-only crescent, 3 and 4 in the excluded lens and 5 and 6 in the B-only crescent. A side panel lists the computation: A minus B is the set 1, 2, B minus A is the set 5, 6, the symmetric difference is their union, the set 1, 2, 5, 6, of size 4 + 4 − 2·2 = 4, and the twin check 4 + 4 − 2 = 6 equals the size of the union. Notes call the symmetric difference the set XOR and contrast the two counting laws.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the 8-function census: eight mini arrow-panels,     */
/* one per machine from {a,b,c} to {0,1}, each labelled by its bit      */
/* string f(a)f(b)f(c) = 000 … 111 (arrow to 1 orange, to 0 teal)       */
/* ------------------------------------------------------------------ */
const dm103F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE 8-MACHINE CENSUS — {a, b, c} → {0, 1}, LABELLED BY BIT STRING', 13, dm103c.ink, 'middle', '700'))
  for (let i = 0; i < 8; i++) {
    const px = 16 + (i % 4) * 186, py = 40 + Math.floor(i / 4) * 232
    const fa = (i >> 2) & 1, fb = (i >> 1) & 1, fc = i & 1
    parts.push(dm103Rect(px, py, 174, 212, dm103c.paper, 1, dm103c.sep, 1.4))
    parts.push(dm103Txt(px + 87, py + 26, `${fa}${fb}${fc}`, 15, dm103c.amber, 'middle', '700'))
    const inY = [py + 74, py + 118, py + 162]
    const outs: Array<[number, number]> = [[px + 132, py + 96], [px + 132, py + 140]]
    const arrows = [fa, fb, fc]
    arrows.forEach((v, j) => {
      const t = outs[v]
      parts.push(dm103Arrow(px + 46, inY[j], t[0] - 10, t[1], v === 1 ? dm103c.orange : dm103c.teal, 1.7))
    })
    for (let j = 0; j < 3; j++) {
      parts.push(dm103Dot(px + 46, inY[j], dm103c.ink, 4.5))
      parts.push(dm103Txt(px + 30, inY[j] + 4, ['a', 'b', 'c'][j], 11.5, dm103c.ink, 'end', '700'))
    }
    outs.forEach((o, v) => {
      parts.push(dm103Dot(o[0], o[1], v === 1 ? dm103c.orange : dm103c.teal, 5.5))
      parts.push(dm103Txt(o[0] + 16, o[1] + 4, `${v}`, 12.5, v === 1 ? dm103c.orange : dm103c.teal, 'start', '700'))
    })
    parts.push(dm103Txt(px + 87, py + 196, 'f(a)f(b)f(c)', 9.5, dm103c.tealInk, 'middle', '600'))
  }
  parts.push(dm103Txt(380, 504, 'each machine IS its bit string: three independent choices among two targets, so the census is 2·2·2 = 2³ = 8 — every three-bit string exactly one machine', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 522, 'the 1.6 bridge: the same strings name the subsets of {a, b, c} — 101 names {a, c} and the machine with f(a) = 1, f(b) = 0, f(c) = 1 — the characteristic-function pairing, |P(S)| = 2ⁿ named forward', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 536, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the AP ladder: bars 3, 7, 11, …, 39 (terms computed */
/* from a₁ = 3, d = 4) with the Gauss pairing arcs — every pair sums    */
/* 42 — and the two callouts a₁₀ = 39 and S₁₀ = 210                     */
/* ------------------------------------------------------------------ */
const dm103F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE ARITHMETIC LADDER — 3, 7, 11, … , 39, PAIRED TO 210', 13, dm103c.ink, 'middle', '700'))
  const base = 318, u = 6.5
  const cx = (k: number): number => 87 + k * 66
  const sub = ['₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉', '₁₀']
  for (let k = 0; k < 10; k++) {
    const t = 3 + 4 * k, h = t * u
    parts.push(dm103Rect(64 + k * 66, base - h, 46, h, k === 9 ? dm103c.sep : dm103c.panel, 0.95, k === 9 ? dm103c.orange : dm103c.green, k === 9 ? 2.2 : 1.5))
    parts.push(dm103Txt(cx(k), base - h - 8, `${t}`, 11.5, k === 9 ? dm103c.orange : dm103c.ink, 'middle', '700'))
    parts.push(dm103Txt(cx(k), base + 20, `a${sub[k]}`, 10, dm103c.tealInk, 'middle', '600'))
  }
  parts.push(dm103Line(56, base, 716, base, dm103c.green, 2.4))
  // the callouts
  parts.push(dm103Rect(30, 30, 260, 40, dm103c.panel, 0.8, dm103c.orange, 1.6))
  parts.push(dm103Txt(160, 55, 'a₁₀ = 3 + 9·4 = 39', 13, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(160, 84, 'the tenth rung, four above the ninth', 10, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Rect(330, 30, 400, 40, dm103c.panel2, 0.9, dm103c.amber, 1.6))
  parts.push(dm103Txt(530, 55, 'S₁₀ = 10·(3 + 39)/2 = 210', 13, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(530, 84, 'five pairs, every pair 42 — the Gauss pairing banked by 1.1 at 5050', 10, dm103c.tealInk, 'middle', '600'))
  // the pairing arcs below: pair k with 9 − k, all summing 42
  for (let p = 0; p < 5; p++) {
    const y = 348 + p * 13
    parts.push(`<path d="M ${cx(p)} 340 Q 386 ${y + 8} ${cx(9 - p)} 340" fill="none" stroke="${dm103c.teal}" stroke-width="1.6"/>`)
    parts.push(dm103Txt(398, y + 2, '42', 9.5, dm103c.tealInk, 'middle', '700'))
  }
  parts.push(dm103Txt(380, 428, 'the pairing: 3 + 39 = 7 + 35 = 11 + 31 = 15 + 27 = 19 + 23 = 42 — raising one side by d lowers the other by d, so every pair is the first plus the last', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 446, 'the sum: 5 pairs × 42 = 210 = 10 × (3 + 39)/2 — Sₙ = n/2·(first + last), the law the ladder draws', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the geometric doubling bars: 2⁰ … 2¹⁰ drawn to one  */
/* honest scale (the small bars ARE small), the 2047 = 2¹¹ − 1 callout  */
/* ------------------------------------------------------------------ */
const dm103F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE DOUBLING BARS — 1, 2, 4, … , 1024, SUMMING 2047 = 2¹¹ − 1', 13, dm103c.ink, 'middle', '700'))
  const base = 330, u = 0.27
  for (let k = 0; k <= 10; k++) {
    const v = Math.pow(2, k), h = v * u
    parts.push(dm103Rect(58 + k * 62, base - h, 46, h, k === 10 ? dm103c.sep : dm103c.panel, 0.95, k === 10 ? dm103c.orange : dm103c.green, k === 10 ? 2.2 : 1.5))
    parts.push(dm103Txt(81 + k * 62, base - h - 8, `${v}`, 10.5, k === 10 ? dm103c.orange : dm103c.ink, 'middle', '700'))
    parts.push(dm103Txt(81 + k * 62, base + 20, `2${['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹', '¹⁰'][k]}`, 10, dm103c.tealInk, 'middle', '600'))
  }
  parts.push(dm103Line(50, base, 726, base, dm103c.green, 2.4))
  parts.push(dm103Rect(30, 30, 400, 40, dm103c.panel2, 0.9, dm103c.amber, 1.6))
  parts.push(dm103Txt(230, 55, '1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1', 13, dm103c.ink, 'middle', '700'))
  parts.push(dm103Rect(470, 96, 274, 44, dm103c.panel, 0.85, dm103c.orange, 1.6))
  parts.push(dm103Txt(607, 114, 'the last bar alone: 1024', 11.5, dm103c.orange, 'middle', '700'))
  parts.push(dm103Txt(607, 132, '— bigger than the 1023 every bar before it adds to', 10, dm103c.ink, 'middle', '600'))
  parts.push(dm103Txt(380, 372, 'the closed form: (2¹¹ − 1)/(2 − 1) = 2047 — the same law at r = 3 runs the small register 1 + 3 + 9 = 13 = (3³ − 1)/2', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 390, 'honest scale: the first bars are near-invisible because doubling buries its own past — the dm101 ladder drawn to its last rung', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the telescoping collapse: four bands, each term     */
/* split into +1/k and −1/(k+1); the three interior pairs cancel; the   */
/* survivors 1 and −1/5 give 4/5 = 0.8000000                           */
/* ------------------------------------------------------------------ */
const dm103F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE TELESCOPING COLLAPSE — THE MIDDLE CANCELS, THE ENDS SURVIVE', 13, dm103c.ink, 'middle', '700'))
  const terms = ['1/2', '1/6', '1/12', '1/20']
  const pos = ['1', '1/2', '1/3', '1/4']
  const neg = ['1/2', '1/3', '1/4', '1/5']
  for (let k = 0; k < 4; k++) {
    const y = 78 + k * 76
    parts.push(dm103Txt(38, y + 4, `k = ${['1', '2', '3', '4'][k]}`, 10.5, dm103c.tealInk, 'start', '600'))
    parts.push(dm103Chip(120, y, terms[k], dm103c.white, dm103c.green))
    parts.push(dm103Txt(180, y + 4, '=', 12, dm103c.ink, 'middle', '700'))
    parts.push(dm103Chip(258, y, `+ ${pos[k]}`, dm103c.panel, dm103c.teal))
    parts.push(dm103Txt(330, y + 4, '−', 12, dm103c.ink, 'middle', '700'))
    parts.push(dm103Chip(400, y, neg[k], dm103c.panel2, dm103c.red))
    if (k < 3) {
      parts.push(`<path d="M 384 ${y + 12} Q 320 ${y + 42} 282 ${y + 62}" fill="none" stroke="${dm103c.red}" stroke-width="1.8" stroke-dasharray="5 4"/>`)
      parts.push(dm103Head(282, y + 64, -0.42, 0.91, dm103c.red))
      parts.push(dm103Txt(318, y + 44, 'cancel', 9.5, dm103c.red, 'middle', '700'))
    }
  }
  // the survivors ringed
  parts.push(dm103Circ(258, 78, 21, dm103c.green, 2.4, '5 4'))
  parts.push(dm103Circ(400, 306, 21, dm103c.red, 2.4, '5 4'))
  parts.push(dm103Txt(258, 44, 'survives', 10, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(400, 340, 'survives', 10, dm103c.red, 'middle', '700'))
  // the result panel
  parts.push(dm103Rect(556, 96, 188, 168, dm103c.panel2, 0.9, dm103c.amber, 1.8))
  parts.push(dm103Txt(650, 124, 'the survivors only:', 11, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(650, 156, '1 − 1/5', 17, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(650, 190, '= 4/5', 17, dm103c.amber, 'middle', '700'))
  parts.push(dm103Txt(650, 222, '= 0.8000000', 15, dm103c.orange, 'middle', '700'))
  parts.push(dm103Txt(650, 248, 'engine-pinned to 7 dp', 9.5, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Txt(200, 366, 'checked at the engine\u2019s own checkpoint k = 4: 1/20 = 1/4 − 1/5 — the split is not a trick, it is arithmetic', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 386, 'the collapse: (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5) = 1 − 1/5 = 4/5 — three interior pairs cancel, the two ends remain', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the sigma index-shift: the same ten terms 3 … 39    */
/* addressed twice — k = 0…9 under (3 + 4k), k = 1…10 under (4k − 1) —   */
/* both sums 210                                                        */
/* ------------------------------------------------------------------ */
const dm103F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE RE-INDEXING CRAFT — THE SAME TEN TERMS, TWO INDEXINGS', 13, dm103c.ink, 'middle', '700'))
  const chipX = (j: number): number => 168 + j * 56
  // row 1
  parts.push(dm103Txt(56, 62, '10', 11, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(56, 90, '∑', 24, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(56, 112, 'k = 0', 10, dm103c.ink, 'middle', '600'))
  parts.push(dm103Txt(116, 90, '(3 + 4k)', 12.5, dm103c.ink, 'middle', '700'))
  for (let j = 0; j < 10; j++) {
    parts.push(dm103Chip(chipX(j), 90, `${3 + 4 * j}`, dm103c.panel, dm103c.green))
    parts.push(dm103Txt(chipX(j), 122, `k = ${j}`, 9.5, dm103c.tealInk, 'middle', '600'))
  }
  parts.push(dm103Txt(716, 94, '= 210', 13, dm103c.amber, 'middle', '700'))
  // row 2
  parts.push(dm103Txt(56, 196, '10', 11, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(56, 224, '∑', 24, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(56, 246, 'k = 1', 10, dm103c.ink, 'middle', '600'))
  parts.push(dm103Txt(116, 224, '(4k − 1)', 12.5, dm103c.ink, 'middle', '700'))
  for (let j = 0; j < 10; j++) {
    parts.push(dm103Chip(chipX(j), 224, `${3 + 4 * j}`, dm103c.panel2, dm103c.orange))
    parts.push(dm103Txt(chipX(j), 256, `k = ${j + 1}`, 9.5, dm103c.tealInk, 'middle', '600'))
  }
  parts.push(dm103Txt(716, 228, '= 210', 13, dm103c.amber, 'middle', '700'))
  // the slide arrows: sample ticks showing k → k + 1
  for (const j of [0, 3, 6, 9]) {
    parts.push(dm103Arrow(chipX(j), 132, chipX(j), 176, dm103c.faint, 1.5, '4 4'))
  }
  parts.push(dm103Txt(380, 158, 'the index slid by one — every term re-addressed, no term changed', 10.5, dm103c.ink, 'middle', '700'))
  // footnotes
  parts.push(dm103Txt(380, 292, 'shift the index j = k + 1 and re-express the summand: 3 + 4k = 3 + 4(j − 1) = 4j − 1 — the formula rewritten, the ten terms untouched', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 310, 'an index has no meaning of its own, only the terms it addresses — both sums are the AP\u2019s own S₁₀ = 10·(3 + 39)/2 = 210', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 326, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the GP sum checked against 2¹¹ − 1: the running */
/* totals ladder (each one under a power of two) against the closed     */
/* form, the sum stopping exactly one short of the next power           */
/* ------------------------------------------------------------------ */
const dm103S3 = (): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'S3 — THE GEOMETRIC SUM CHECKED AGAINST 2¹¹ − 1', 13, dm103c.ink, 'middle', '700'))
  const sup = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹', '¹⁰']
  let run = 0
  for (let k = 0; k <= 10; k++) {
    const v = Math.pow(2, k)
    run += v
    const y = 50 + k * 26
    parts.push(dm103Txt(52, y + 4, `2${sup[k]}`, 11, dm103c.tealInk, 'start', '600'))
    parts.push(dm103Txt(110, y + 4, `${v}`, 11.5, dm103c.mid, 'start', '700'))
    parts.push(dm103Txt(150, y + 4, '+', 11, dm103c.ink, 'middle', '600'))
    parts.push(dm103Txt(196, y + 4, `${run}`, 11.5, k === 10 ? dm103c.amber : dm103c.ink, 'start', k === 10 ? '700' : '600'))
    if (k === 10) parts.push(dm103Rect(186, y - 14, 70, 24, dm103c.sep, 0.7, dm103c.amber, 1.8))
  }
  parts.push(dm103Txt(110, 350, 'term', 10, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Txt(222, 350, 'running total', 10, dm103c.tealInk, 'middle', '600'))
  // the right panel: the closed form and the one-short check
  parts.push(dm103Rect(430, 40, 314, 250, dm103c.panel, 0.75, dm103c.sep, 1.4))
  parts.push(dm103Txt(587, 68, 'the closed form:', 11.5, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(587, 96, 'S₁₁ = (2¹¹ − 1)/(2 − 1)', 13, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(587, 124, '= 2047', 15, dm103c.amber, 'middle', '700'))
  parts.push(dm103Txt(587, 156, 'the check: 2047 + 1 = 2048 = 2¹¹', 11.5, dm103c.ink, 'middle', '700'))
  // the two bars: the sum 2047 against the next power 2048
  parts.push(dm103Rect(456, 182, 260, 22, dm103c.sep, 0.95, dm103c.green, 1.8))
  parts.push(dm103Txt(452, 197, '2047', 10.5, dm103c.ink, 'end', '700'))
  parts.push(dm103Rect(456, 214, 262, 22, dm103c.white, 1, dm103c.red, 1.8, '6 4'))
  parts.push(dm103Txt(452, 229, '2048', 10.5, dm103c.red, 'end', '700'))
  parts.push(dm103Txt(722, 197, '= 2¹¹', 10.5, dm103c.red, 'start', '700'))
  parts.push(dm103Txt(728, 229, '← +1', 10.5, dm103c.red, 'middle', '700'))
  parts.push(dm103Txt(587, 258, 'the sum stops EXACTLY ONE short of the next power', 10.5, dm103c.tealInk, 'middle', '600'))
  // footnotes
  parts.push(dm103Txt(380, 372, 'the running totals 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047 — each sits exactly one under a power of two: 2¹ − 1, 2² − 1, … , 2¹¹ − 1', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 390, 'the r = 3 register runs the same law small: 1 + 3 + 9 = 13 = (3³ − 1)/2 — engine-checked both ways, ladder and closed form', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 404,
    'The geometric sum checked against 2¹¹ − 1: the ladder of running totals 1, 3, 7, …, 2047 each one under a power of two, against the closed form and the one-short bar check',
    'The left side lists eleven rows, one per power of two from 2 to the power 0 up to 2 to the power 10, each with its term value and the running total 1, 3, 7, 15 and so on up to 2047, the last row highlighted. The right panel states the closed form S equals the quotient of 2 to the power 11 minus 1 over 2 minus 1, equal to 2047, and shows two bars: a solid bar of 2047 and a dashed red bar of 2048 with a plus-one marker, showing the sum stops exactly one short of the next power. Notes list the running totals as each one under a power of two and the r = 3 register 1 + 3 + 9 = 13.', parts)
}

/* -- APPEND FIGURE BUILDERS ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 1.3                                     */
/* ------------------------------------------------------------------ */
export const lessonDm103: Lesson = {
  id: 'dm-sets-functions-and-sequences-at-work',
  number: '1.3',
  title: 'Sets, Functions and Sequences at Work',
  concepts: [
    'roster and set-builder notation',
    'the algebra of sets',
    'cardinality and inclusion-exclusion for two sets',
    'functions as machines',
    'the function census',
    'arithmetic and geometric sequences',
    'sigma notation and telescoping',
  ],
  objectives: [
    'Read and write sets in both notations: the roster that lists and the builder that gates, membership as the honest primitive, the empty set, and the universal set declared locally before any complement is taken',
    'Operate the algebra of sets — union, intersection, difference, complement and symmetric difference — with formal definitions, Thus-lines, De Morgan read back from 1.2, and the identity census checked on witnesses',
    'Derive and apply the first counting law |A ∪ B| = |A| + |B| − |A ∩ B|, run the 40-student census to its 31 and its 9, and extend the count to |A △ B| = |A| + |B| − 2|A ∩ B|',
    'Count functions between finite sets by the chain of choices nᵐ, list all eight machines from {a, b, c} to {0, 1} as the bit-string census, and run the membership-scan algorithm on rosters',
    'Run arithmetic and geometric sequences with their sum laws — the AP to a₁₀ = 39 and S₁₀ = 210, the GP to 2047 = 2¹¹ − 1 — and shift sigma indices without changing the sum',
    'Collapse telescoping sums by the split 1/(k(k+1)) = 1/k − 1/(k+1) to the pinned 4/5, recall the power sums 385 and 100, and place all five summation crafts in the exam register',
  ],
  prerequisites: ['dm-continuous-versus-discrete', 'dm-the-logic-toolkit-assembled', 'aa-sigma-notation-and-the-classical-power-sums'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the workshop opens                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Two lessons ago the viewpoint; one lesson ago the toolkit; now the workshop opens. Lesson 1.1 drew the line between measuring and counting — the register of 31, the empty gap between 30 and 31, the doubling ladder 1, 2, 4, 8, …, 1024 — and Lesson 1.2 assembled the logic: connectives with truth tables, De Morgan\u2019s laws, quantifiers as honest sweeps. This lesson puts both to work on the three structures the whole book runs on. A SET is a collection regarded as a single whole — the object the discrete world stores, sorts and combines. A FUNCTION is the machine that carries one set into another — the object it computes with. A SEQUENCE is its running total — a list with an index, each term in its place. Two honesty notes, told once. First, sets appear here as WORKING objects: the axiomatic ground — membership as the single primitive, the existence axioms, the paradoxes and their repair — belongs to Set Theory, the planned book that builds that foundation, and this lesson pauses for it no more than a driver pauses for metallurgy. Second, the sequence ground was banked by Advanced Algebra chapter 5 — Arithmetic Progressions: the Constant Climb, Geometric Progressions and the Infinite Tail, Sigma Notation and the Classical Power Sums, Special Series and the Method of Differences — and none of it is re-taught here; it is RUN, as the discrete world\u2019s own bookkeeping, with recursion — each term from the ones before — named forward to chapter 3. Every number in this lesson was computed and checked by the chapter\u2019s pin engine before a word of this prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, reading and writing sets: the roster that lists and the builder that gates, membership as the single primitive, the empty set, and the universal set declared honest and local before any complement is taken. Second, the algebra of sets: union, intersection, difference, complement and the symmetric difference — each formally defined, each with its Thus-line, all of them the connectives of 1.2 read again on sets, with De Morgan verified twice on a pinned witness pair. Third, cardinality and the first counting law: the union law derived from the double-count honesty, the 40-student census run to its 31 and its 9, the three-set version named forward to chapter 4, and the symmetric difference\u2019s own counting law. Fourth, functions as machines: the definition recalled from Advanced Algebra, the census nᵐ listed in full at the smallest honest witness — the 2³ = 8 machines from {a, b, c} to {0, 1}, each one a bit string — and the membership scan as this lesson\u2019s one algorithm. Fifth, sequences and summations: the arithmetic ladder to a₁₀ = 39 and S₁₀ = 210, the geometric register to 2047 = 2¹¹ − 1, sigma notation with the re-indexing craft, the telescoping collapse to 4/5, and the power sums 385 and 100. Sixth, the exam shape and the arc ahead. Six moves, one workshop; the toll is a quiz and a fifteen-rung ladder.',
    },

    /* -------------------------------------------------------------- */
    /* 1. reading and writing sets                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading and Writing Sets' },
    {
      kind: 'para',
      text: 'The first skill is literacy. A set is known entirely by its members — what is in, what is out — and everything else about it is negotiable: the order of a listing, the repetitions, the arrangement of the brackets. The two ways of writing a set correspond to the two ways of knowing its members. The ROSTER lists them: A = {1, 2, 3, 4} says, exhaustively, that 1, 2, 3 and 4 are in and everything else is out. The BUILDER gates them: E = {x ∈ U : x is even} says — on a declared universe U — run the even test on each candidate and keep the passers. Neither notation is superior; each is the right tool for a different job. The roster is honest when the set is small and finished; the builder is honest when the set is large, or infinite, or specified by a property rather than an enumeration. This lesson\u2019s running witness universe is the digits U = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9} — ten elements, honest and local — and its running example is the evens census E = {0, 2, 4, 6, 8}, a roster exactly five elements long, whose complement among the digits is the odds U − E = {1, 3, 5, 7, 9}.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Set, element, roster notation',
      text: 'A set is a collection of objects regarded as a single whole; the objects are called its elements (or members), and x is said to be an element of A, written x ∈ A, when x is one of the objects collected. A is said to be written in ROSTER (or tabular) notation when its elements are listed between braces and separated by commas. Thus, A = {1, 2, 3, 4} and B = {3, 4, 5, 6} are rosters, {4, 3, 2, 1} names the same set as A — a set is determined by its MEMBERS, never by their order or their repetition — and 3 ∈ A while 5 ∉ A: membership is the single primitive the whole algebra will run on.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Set-builder notation',
      text: 'A set is said to be written in SET-BUILDER notation when it is specified as {x ∈ U : P(x)}, where U is a declared universe and P is a predicate — a sentence with a slot that becomes true or false once x is named. Thus, on the digit universe U = {0, 1, …, 9}, the builder E = {x ∈ U : x is even} names the roster E = {0, 2, 4, 6, 8}, because the predicate x is even is true at exactly 0, 2, 4, 6 and 8 among the digits: the builder is lesson 1.2\u2019s logic with its sleeves rolled, and x ∈ E says nothing more and nothing less than P(x) is TRUE.',
    },
    {
      kind: 'figure',
      caption: 'The two notations side by side, both drawn from the digit universe U = {0, 1, …, 9}. Left, the roster: the evens census E = {0, 2, 4, 6, 8} listed between braces — order ignored, repetition ignored, membership read off at a glance (2 ∈ E true, 3 ∉ E because 3 fails the even test). Right, the builder as a machine: the ten digit chips run through the gate P(x): x is even, the passers collected into E and the rejected into the complement U − E = {1, 3, 5, 7, 9}, the odds. The builder is the domain clause and the predicate joined by AND — 1.2\u2019s logic deciding membership, one row of a truth table at a time.',
      svg: dm103F1(
        'The two notations: the roster listing the evens E = {0, 2, 4, 6, 8} on the left, and the builder gating the digits U = {0 to 9} through the predicate x is even on the right',
        'Two panels. The left panel shows the roster of the evens as five chips between green braces, with membership reads stating 2 is in E and 3 is not. The right panel shows the ten digits as chips above an amber gate labelled the predicate x is even; teal arrows carry the five even chips down to a box reading PASSES, and dashed red arrows carry the five odd chips to a box reading REJECTED, the odds U minus E. Footnotes explain the builder as a domain clause and predicate joined by AND, membership as a truth value, and the rejected column as the complement.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the builder with 1.2\u2019s eyes and it stops being notation and becomes computation. The expression {x ∈ U : P(x)} is a conjunction of two clauses: the DOMAIN clause x ∈ U, and the PREDICATE P(x). Membership in the built set is then nothing but truth: 2 ∈ E because the predicate x is even is true at 2; 3 ∉ E because it is false at 3. Each membership question is one row of a truth table — the machinery 1.2 built for propositions, now run with a single predicate at a single value. The builder also explains the empty set honestly: when the predicate fails at every element of the universe, the gate keeps nothing, and the result is ∅ — as with {x ∈ U : x > 100} on the digits, or {x ∈ U : x ≠ x} on any universe at all, since no object differs from itself. And it prices the vacuous truth 1.2 proved: EVERY element of ∅ passes any test you like, because there is no element to fail it — which is exactly why ∅ ⊆ A holds for every set A, the fact the subset definition stands on.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The empty set and the universal set',
      text: 'The set with no elements at all, written ∅, is called the EMPTY set; it satisfies |∅| = 0, and no x has x ∈ ∅. In a given discussion, a set U containing every object under discussion is declared as the UNIVERSAL set — honest and local: declared before use, never absolute, and never larger than the discussion needs. Thus, on the digit universe U = {0, 1, …, 9}: the evens census is E = {0, 2, 4, 6, 8} with |E| = 5; the odds are exactly U − E = {1, 3, 5, 7, 9}, also five elements; and nothing outside the ten digits is under discussion at all.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Subset and set equality',
      text: 'A is called a SUBSET of B, written A ⊆ B, when every element of A is also an element of B; A and B are called EQUAL, written A = B, when each is a subset of the other. Thus, {3, 4} ⊆ A for the pinned A = {1, 2, 3, 4}, and A ⊆ A always; B ⊆ A is false, witnessed by 5 ∈ B with 5 ∉ A. The subset clause with an empty left side asks for nothing and is therefore always satisfied — ∅ ⊆ A for every set A, the vacuous truth 1.2 proved on the empty domain. Equality by double inclusion — A = B exactly when A ⊆ B and B ⊆ A — is the standard test this book\u2019s proofs will run from chapter 1.4 onward, and the deep study of it (extensionality) is Set Theory\u2019s own ground, named once and left there.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The complement needs its U',
      text: 'The law priced once, because it fails silently in an examination hall: the complement of A — the elements of the universe outside A, written Aᶜ = U − A — is only defined once U is declared. Change the universe and the complement changes: on the digit universe, the complement of the evens is the odds {1, 3, 5, 7, 9}; on the integers, every odd integer — a different and infinite set. A bare phrase like the complement of the evens names NOTHING until the universe is honest and local. Every complement in this lesson is taken on the declared digit universe, where the running law |Aᶜ| = |U| − |A| prices the pinned example |Aᶜ| = 10 − 4 = 6.',
    },
    {
      kind: 'table',
      caption: 'The notation census — reading and writing sets, one row per way of naming or asking. The witnesses all live on the digit universe. The builder row is the deep one: it hands the set to 1.2\u2019s logic and lets truth values decide membership; every later definition of this lesson is a predicate in disguise.',
      head: ['the object', 'written', 'read as', 'witness on the digit universe'],
      rows: [
        ['a set, by roster', 'A = {1, 2, 3, 4}', 'a finished list — every member named', 'the pinned A; also E = {0, 2, 4, 6, 8}'],
        ['a set, by builder', '{x ∈ U : P(x)}', 'the elements of U that pass P', 'E = {x ∈ U : x is even} = {0, 2, 4, 6, 8}'],
        ['membership', 'x ∈ A', 'the primitive question — true or false', '2 ∈ E true; 3 ∉ E (the even test fails)'],
        ['the empty set', '∅', 'no elements at all; |∅| = 0', '{x ∈ U : x ≠ x} = ∅'],
        ['the universal set', 'U, declared', 'honest and local — everything discussed', 'U = {0, 1, …, 9}, ten digits'],
        ['subset', 'A ⊆ B', 'every element of A is an element of B', '{3, 4} ⊆ A; ∅ ⊆ A vacuously'],
      ],
    },
    {
      kind: 'para',
      text: 'The census so far is literacy: two ways to write, one primitive to ask, one universe declared before any complement is taken. But the discrete world is not content to read its objects — it combines them and then counts the results. The combinations need the operations of the next section; the counts need the laws of the section after. And the whole program runs on one habit this table has already priced: NAME THE UNIVERSE FIRST. Every operation below is defined on subsets of a declared U, exactly as every truth table of 1.2 was defined on a declared set of rows. The algebra of sets is next, and it is 1.2 again — the connectives, wearing braces.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the algebra of sets                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Algebra of Sets' },
    {
      kind: 'para',
      text: 'The operations now — five machines that take subsets of a declared universe and build new subsets. Each is defined the modern way, by a MEMBERSHIP CLAUSE: to know a set is to know, for every x, whether x belongs to it, so a definition of a new set is a rule deciding that question. Each definition closes with a Thus-line running the operation on this lesson\u2019s pinned witness pair, A = {1, 2, 3, 4} and B = {3, 4, 5, 6} on the digit universe — the same pair the figures and the exercises reuse, so that the arithmetic accumulates instead of resetting. And one remark before the first definition, the remark that makes the whole section easy: union is 1.2\u2019s ∨, intersection is its ∧, complement is its ¬ — read on the proposition x ∈ A instead of on a letter p. The algebra of sets is the propositional calculus wearing braces: if you proved a law in 1.2, you own its set reading here.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Union and intersection',
      text: 'For sets A and B: the UNION A ∪ B is the set of elements belonging to A or to B (or both) — x ∈ A ∪ B exactly when x ∈ A or x ∈ B; the INTERSECTION A ∩ B is the set of elements belonging to both — x ∈ A ∩ B exactly when x ∈ A and x ∈ B. Thus, on the pinned pair, A ∪ B = {1, 2, 3, 4, 5, 6} and A ∩ B = {3, 4}: the union has size 6 and the intersection size 2, and the two counts are already related — |A ∪ B| = 4 + 4 − 2 = 6 — the arithmetic the next section derives as a law. The ∪ is 1.2\u2019s inclusive or and the ∩ is its and: the two operations are the same connectives, read on membership instead of on truth.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Difference and complement',
      text: 'For sets A and B: the DIFFERENCE A − B is the set of elements of A that are not elements of B — x ∈ A − B exactly when x ∈ A and x ∉ B. The COMPLEMENT of A, written Aᶜ, is the difference U − A taken against the declared universe — x ∈ Aᶜ exactly when x ∉ A. Thus, on the pinned pair, A − B = {1, 2} (what A owns and B does not) and B − A = {5, 6}; and on the digit universe Aᶜ = U − A = {0, 5, 6, 7, 8, 9}, with the complement\u2019s own counting law |Aᶜ| = |U| − |A| = 10 − 4 = 6: the complement\u2019s census is the universe\u2019s census minus the set\u2019s, nothing deeper, never negotiable.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Symmetric difference — the set XOR',
      text: 'For sets A and B, the SYMMETRIC DIFFERENCE A △ B is the set of elements belonging to exactly one of the two sets: A △ B = (A − B) ∪ (B − A), and x ∈ A △ B exactly when exactly one of x ∈ A, x ∈ B holds. Thus, on the pinned pair, A △ B = {1, 2} ∪ {5, 6} = {1, 2, 5, 6}, of size 4 = 4 + 4 − 2·2 — the counting law |A △ B| = |A| + |B| − 2|A ∩ B|, whose twin check reads 4 + 4 − 2 = 6 = |A ∪ B|. The △ is 1.2\u2019s exclusive or ⊕ read on sets — the bridge the L6 exercises drive to the Boolean door of chapter 8.',
    },
    {
      kind: 'figure',
      caption: 'The algebra four-panel: the pinned pair A = {1, 2, 3, 4} and B = {3, 4, 5, 6} run through the four region-building operations, the elements placed as chips in their regions. Top left, the union A ∪ B = {1, 2, 3, 4, 5, 6}, both circles shaded — everything either set owns, |A ∪ B| = 6 = 4 + 4 − 2. Top right, the intersection A ∩ B = {3, 4}, only the lens shaded — the overlap both sets own. Bottom left, the difference A − B = {1, 2} — A\u2019s circle shaded with the lens cleared, what A owns and B does not. Bottom right, the symmetric difference A △ B = {1, 2, 5, 6}, both exclusive crescents shaded with the lens cleared — exactly one membership, the set XOR, of size 4 = 4 + 4 − 2·2.',
      svg: dm103F2(
        'The algebra four-panel: union, intersection, difference and symmetric difference shaded as Venn regions on the pinned sets A = {1, 2, 3, 4} and B = {3, 4, 5, 6}',
        'Four Venn panels in a two-by-two grid. Each panel shows two overlapping circles, one green labelled A and one teal labelled B, with element chips 1 and 2 in the A-only crescent, 3 and 4 in the lens and 5 and 6 in the B-only crescent. The union panel shades both circles and reads A union B equals the set 1 to 6 of size 6 = 4 + 4 − 2. The intersection panel shades only the lens and reads the overlap {3, 4}. The difference panel shades A\u2019s circle with the lens cleared and reads {1, 2}. The symmetric difference panel shades both crescents with the lens cleared and reads {1, 2, 5, 6} of size 4 = 4 + 4 − 2·2. Notes call the symmetric difference the set XOR of lesson 1.2.',
      ),
    },
    {
      kind: 'para',
      text: 'One law deserves its own box, because it is the one 1.2 proved twice and this lesson now proves again on sets. De Morgan\u2019s laws say that a negation flips the operation it stands over: not (p or q) is not-p and not-q, and not (p and q) is not-p or not-q. On sets the negation becomes the complement and the connectives become the operations — and the laws can be checked element by element on the pinned pair, which is more than a sanity check: it is the census habit of this book, which believes a law after its witnesses have been walked, every element accounted for.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'De Morgan\u2019s laws on sets',
      text: 'For subsets of a declared universe: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ, and (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ — the complement of a union is the intersection of the complements, and vice versa. Verified on the pinned witness at the digit universe: Aᶜ = {0, 5, 6, 7, 8, 9} and Bᶜ = {0, 1, 2, 7, 8, 9}, so Aᶜ ∩ Bᶜ = {0, 7, 8, 9} — and indeed (A ∪ B)ᶜ = U − {1, 2, 3, 4, 5, 6} = {0, 7, 8, 9}: the panels agree, element by element. Likewise (A ∩ B)ᶜ = U − {3, 4} = {0, 1, 2, 5, 6, 7, 8, 9} = Aᶜ ∪ Bᶜ. The negation flips the operation, exactly as 1.2 proved row by row; and the same laws, written again with the bit strings and gates of chapter 8, are the axioms of Boolean algebra. That door is named; this lesson only turns the handle.',
    },
    {
      kind: 'table',
      caption: 'The identity census of the algebra of sets — the laws every manipulation of sets runs on, each checked on the pinned witnesses A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, C = {5, 6, 7} at the digit universe U = {0, 1, …, 9}. Read the check column as the census habit: a law is owned when its witnesses have been walked.',
      head: ['the law', 'the statement', 'the witness check'],
      rows: [
        ['commutativity', 'A ∪ B = B ∪ A, and A ∩ B = B ∩ A', 'both orders read {1, 2, 3, 4, 5, 6} and {3, 4}'],
        ['associativity', '(A ∪ B) ∪ C = A ∪ (B ∪ C)', 'with C = {5, 6, 7}: both sides {1, 2, 3, 4, 5, 6, 7}'],
        ['distributivity', 'A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)', 'left {3, 4}; right {3, 4} ∪ ∅ = {3, 4}'],
        ['identity', 'A ∪ ∅ = A, and A ∩ U = A', '{1, 2, 3, 4} — ∅ adds nothing, U keeps everything'],
        ['complement', 'A ∪ Aᶜ = U, and A ∩ Aᶜ = ∅', 'every digit or none — Aᶜ = {0, 5, 6, 7, 8, 9}'],
        ['double complement', '(Aᶜ)ᶜ = A', '{0, 5, 6, 7, 8, 9}ᶜ = {1, 2, 3, 4} — removal restored'],
        ['De Morgan', '(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ', 'both sides {0, 7, 8, 9} — 1.2\u2019s law read again on sets'],
        ['idempotence', 'A ∪ A = A, and A ∩ A = A', '{1, 2, 3, 4} — no repetition is created'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The algebra is 1.2 in a mirror',
      text: 'Run the translation consciously once and it never needs running again: replace x ∈ A by the letter p, x ∈ B by q, ∪ by ∨, ∩ by ∧, and Aᶜ by ¬p — every row of the identity table becomes a propositional law of 1.2, and every 1.2 tautology becomes a set identity free of charge. This is not a coincidence to admire; it is a program. Chapter 8 builds Boolean algebra: the single structure of which propositions, sets and bit strings are three costumes — one set of laws, three alphabets. The △ of this lesson is the hook the L6 exercises grab: it behaves on sets exactly as ⊕ behaves on propositions, and its algebra is the hinge of that door. This lesson turns the handle; chapter 8 opens it.',
    },
    {
      kind: 'para',
      text: 'An algebra this clean eventually meets the discrete world\u2019s standing question — HOW MANY? — and the meeting produces this book\u2019s first counting law. The algebra says how to build A ∪ B; the census asks how many elements the result has. The naive answer, add the sizes, overshoots by exactly the overlap, because the plus sign pays every element of each roster, and the elements in both rosters collect two payments. The repair is the law; the law is the next section.',
    },

    /* -------------------------------------------------------------- */
    /* 3. cardinality and the first counting law                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Cardinality and the First Counting Law' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Cardinality',
      text: 'For a finite set A, the CARDINALITY of A, written |A|, is the number of elements in A — the census of the roster. Thus |∅| = 0; on the digit universe |U| = 10; and for the pinned pair |A| = 4, |B| = 4, |A ∩ B| = 2 and |A ∪ B| = 6. The naive sum |A| + |B| = 8 overshoots the union by exactly 2 — the elements 3 and 4, each counted once in A\u2019s roster and again in B\u2019s. The first counting law is the repair of exactly this double count, and it deserves to be derived rather than quoted.',
    },
    {
      kind: 'derivation',
      title: 'The two-set inclusion-exclusion law',
      statement: 'Claim: for finite sets A and B, |A ∪ B| = |A| + |B| − |A ∩ B| — the union law, the book\u2019s first counting law, born from the double-count honesty.',
      steps: [
        {
          label: 'Split the union into disjoint pieces',
          formula: 'A \\cup B \\;=\\; (A - B) \\;\\cup\\; (A \\cap B) \\;\\cup\\; (B - A)',
          explanation: 'Three pieces, pairwise disjoint: the part only A owns, the part both own, the part only B owns. Every element of the union lies in exactly one piece — the split is a partition, and partitions are what make counting honest: no element missed, none counted twice within a single pass.',
        },
        {
          label: 'Count each roster through the pieces',
          formula: '|A| = |A - B| + |A \\cap B|, \\qquad |B| = |B - A| + |A \\cap B|',
          explanation: 'A splits along the same seams: its exclusive part plus the overlap. B likewise. Each roster\u2019s census is the sum of its pieces — on the pinned pair, 4 = 2 + 2 twice over.',
        },
        {
          label: 'Add the two censuses',
          formula: '|A| + |B| \\;=\\; |A - B| + |B - A| + 2\\,|A \\cap B|',
          explanation: 'The overlap has now been paid TWICE — once by A\u2019s roster, once by B\u2019s. This is the double-count honesty: a plus sign pays every element of both rosters, so an element in both rosters collects two payments. The naive sum is not wrong arithmetic; it is the right arithmetic applied to the wrong question.',
        },
        {
          label: 'Read the union through the same pieces',
          formula: '|A \\cup B| \\;=\\; |A - B| + |B - A| + |A \\cap B|',
          explanation: 'The same partition, but the overlap is paid ONCE: the union owns each of its elements exactly once, whichever roster it arrived by. This is the number the question actually wants.',
        },
        {
          label: 'Subtract the displayed lines',
          formula: '|A \\cup B| \\;=\\; \\bigl(|A| + |B|\\bigr) \\;-\\; |A \\cap B|',
          explanation: 'The difference of the left sides equals the difference of the right sides, and everything cancels except one refund of the overlap. On the pinned pair: 4 + 4 − 2 = 6 = |A ∪ B| — engine-checked before this prose was written.',
        },
      ],
      result: 'The union law, derived from a partition: the minus sign does not punish the overlap — it restores a double payment to a single one. Every counting formula in this book is an audit of this kind: find what was paid twice, subtract it once. The law\u2019s formal name is INCLUSION-EXCLUSION — include everything, exclude the double-counted — and its three-set career belongs to chapter 4.',
    },
    {
      kind: 'para',
      text: 'Now the law\u2019s flagship witness, worked in full — the census the pin engine banked before this lesson existed. A class of 40 students: 22 study mathematics, 18 study computer science, and 9 study both. The regions first, because a Venn diagram is a partition drawn as a picture: mathematics only = 22 − 9 = 13; both = 9; computer science only = 18 − 9 = 9. Then the law: |M ∪ C| = 22 + 18 − 9 = 31 study at least one of the two — the naive 22 + 18 = 40 would count the 9 both-students twice and declare the whole class enrolled in at least one, erasing the 9 who study neither. And the neither: 40 − 31 = 9 study neither. Walk the audit once more, because examinations are built from exactly these four region counts: 13 + 9 + 9 + 9 = 40 — three of the four regions read 9, the census\u2019s own double-9 joke (both 9, computer science only 9, neither 9), with the mathematics-only 13 as the straight face that keeps the class at 40. Figure F3 draws the census; the law prices it.',
    },
    {
      kind: 'figure',
      caption: 'The 40-student census as a Venn with all four region counts: M (mathematics, 22) and C (computer science, 18) inside the class universe of 40. The regions read 13 mathematics only, 9 both, 9 computer science only, 9 neither — three 9-regions, the census\u2019s own double-9 joke, summing 13 + 9 + 9 + 9 = 40. The side panel carries the law\u2019s arithmetic: |M ∪ C| = 22 + 18 − 9 = 31 at least one, and neither = 40 − 31 = 9. Every number engine-pinned before the figure was drawn.',
      svg: dm103F3(
        'The 40-student census: a Venn diagram of mathematics and computer science with region counts 13, 9, 9 and 9, the law giving 31 at least one and 9 neither',
        'A rounded universe box labelled the class of 40 holds two overlapping circles: a green circle M for mathematics with 22 students and a teal circle C for computer science with 18. The regions carry large counts: 13 mathematics only, 9 both, 9 computer science only, and 9 neither in the corner outside both circles. A side panel lists the arithmetic: M is 22, C is 18, both is 9, the union is 22 + 18 − 9 = 31 at least one, and neither is 40 − 31 = 9. Notes remark that three of the four regions read 9 and that the sum 13 + 9 + 9 + 9 closes to 40.',
      ),
    },
    {
      kind: 'para',
      text: 'The law generalizes, and the generalization is worth naming forward rather than proving here. For three sets: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|. The signs alternate — add the singles, subtract the pairs, add the triple — because the same double-count audit runs one level deeper: an element in exactly two of the sets is paid twice and refunded once; an element in all three is paid three times, refunded three times by the pair terms, and paid once more by the triple term, netting exactly one payment. The full derivation, and the counting career it opens, belong to chapter 4 — the counting chapter — where this two-set law reappears as the first row of the inclusion-exclusion family and the three-set version gets its first real workout.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The symmetric difference\u2019s counting law',
      text: 'For finite sets A and B: |A △ B| = |A| + |B| − 2|A ∩ B|. The law falls out of the union law in one line, because A △ B is the union with the overlap DELETED: |A △ B| = |A ∪ B| − |A ∩ B| = |A| + |B| − 2|A ∩ B|. On the pinned witness: |A △ B| = 4 + 4 − 2·2 = 4 — and the twin check reads 4 + 4 − 2 = 6 = |A ∪ B|. The two laws differ only in how the overlap is priced: the union keeps it (refund once), the symmetric difference deletes it (refund twice). Where the overlap goes, the count follows.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: '\u201cOr\u201d is cheaper than \u201c+\u201d',
      text: 'The union law prices the gap between the English word or and the accountant\u2019s plus: mathematics or computer science does not mean 22 + 18 = 40 students, because or lets a student be counted once while belonging to both. This is the first instalment of the inclusion-exclusion principle — the counting engine chapter 4 industrializes — and the reason the multiple-choice registers love it: the engineered distractor is always the naive sum, the answer that adds before auditing. The audit habit — WHAT WAS PAID TWICE? — is worth more than the formula, because it survives to the three-set law, to the surjection counts of chapter 1.5, and to every counting argument this book will ever run.',
    },

    /* -------------------------------------------------------------- */
    /* 4. functions as machines                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Functions as Machines' },
    {
      kind: 'para',
      text: 'Advanced Algebra\u2019s chapter 1 built the machine from the ground up — Relations: the Set-of-Pairs View is the lesson to recall by name. There, a relation from A to B was any subset of the pairing grid A × B, and a FUNCTION was the special relation that is TOTAL (every input paired) and SINGLE-VALUED (no input paired twice); and there the machine census was counted by the chain of choices — each of the m inputs independently picks one of the n targets, so the machines from an m-element domain to an n-element codomain number n × n × ⋯ × n (m factors), the law nᵐ. This lesson recalls the definition formally, runs the census at the smallest honest witness, and adds the move that makes it discrete mathematics proper: the census is a BIT-STRING census. The machines from {a, b, c} to {0, 1} are not merely eight in number — they ARE the eight three-bit strings, and the roster of machines doubles as a roster of bit patterns: the bridge lesson 1.6 crosses in full when it pairs subsets with strings and builds the power set.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Function, domain, codomain, range',
      text: 'A FUNCTION f from A to B, written f : A → B, is a rule assigning to each element x of A exactly one element f(x) of B. The set A is the DOMAIN, B the CODOMAIN, and the set of values actually taken — {f(x) : x ∈ A} — the RANGE. Thus, with A = {a, b, c} and B = {0, 1}, the rule f(a) = 0, f(b) = 0, f(c) = 1 is a function: three assignments, one per input — no input skipped (totality), no input assigned two values (single-valuedness) — and its value table is the triple f(a)f(b)f(c) = 001.',
    },
    {
      kind: 'para',
      text: 'Now count the machines. Build one function from {a, b, c} to {0, 1} choice by choice: a picks a target — 2 ways; b picks — 2 ways; c picks — 2 ways; and the choices are independent, so the chain multiplies: 2·2·2 = 2³ = 8 machines. And the roster is itself the census: write each machine as the bit string f(a)f(b)f(c) — 000, 001, 010, 011, 100, 101, 110, 111 — and all eight three-bit strings appear, each exactly once. A function into {0, 1} IS a bit string, one bit per input; a bit string IS a function, one output per bit position. The contrast is worth pricing: a relation from {a, b, c} to {0, 1} is any subset of the 3 × 2 = 6 pairing pairs, and there are $2^{6} = 64$ such subsets; the two function demands cut the census from 64 to 8. The bit strings also name the subsets of {a, b, c} — 101 names {a, c} — the characteristic-function pairing, the 1.6 bridge named forward: the eight machines, the eight bit strings and the eight subsets are three costumes of one census, and the power-set law |P(S)| = 2ⁿ is its full career.',
    },
    {
      kind: 'figure',
      caption: 'The 8-machine census in full: every function from {a, b, c} to {0, 1} drawn as an arrow panel and labelled by its bit string f(a)f(b)f(c) — 000, 001, 010, 011, 100, 101, 110, 111. Each panel shows the three inputs a, b, c on the left and the two targets 0, 1 on the right; an orange arrow maps to 1, a teal arrow to 0. The census is the chain of choices 2·2·2 = 2³ = 8, and each machine IS its bit string — the same strings that will name the subsets of {a, b, c} in lesson 1.6, the characteristic-function bridge to the power set.',
      svg: dm103F4(
        'The eight-function census: every function from the set {a, b, c} to the set {0, 1} drawn as an arrow panel labelled by its bit string from 000 to 111',
        'Eight small panels in two rows of four. Each panel has three input dots labelled a, b and c on the left and two target dots labelled 0 and 1 on the right, with three arrows from the inputs to their chosen targets — orange arrows for inputs mapped to 1 and teal arrows for inputs mapped to 0. Each panel is titled by its bit string f of a f of b f of c, running 000, 001, 010, 011, 100, 101, 110 and 111. Notes state that the census is 2·2·2 = 2³ = 8 and that the same strings name the subsets of the domain — the bridge to lesson 1.6.',
      ),
    },
    {
      kind: 'algorithm',
      title: 'MEMBER — the membership scan',
      lines: [
        { code: 'input: a roster A and a candidate x', note: 'A is a finite list of elements; x is the candidate whose membership is in question' },
        { code: 'for each y in A, in order:', note: 'walk the roster one element at a time — no shortcuts, no skipping' },
        { code: '  if y = x then return TRUE', note: 'a single match settles it: x ∈ A, found at the scan\u2019s current step' },
        { code: 'return FALSE', note: 'the roster exhausted with no match: x ∉ A, witnessed by the whole failed walk' },
      ],
      note: 'Termination: A is a finite roster, so the walk runs out. Worst case |A| comparisons — the linear scan; the eye performs it on every small roster of this lesson, and the machine performs it identically. This is the honest working meaning of the symbol ∈ on a roster — and the same walk returns in chapter 3 as the base case of recursive definitions, and in chapter 1.5 as the membership test a machine\u2019s inverse must run.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census nᵐ — count by construction',
      text: 'The law nᵐ deserves its box because it is the template for every counting argument to come: COUNT BY CONSTRUCTION. Do not enumerate the objects and tally; build one object choice by choice and multiply the choices. The chain of choices is the same law that priced 1.1\u2019s powers-of-two ladder and its handshake teaser C(10, 2) = 45, and it is the law the 40-student census audited from the other side. Lesson 1.5 grows this census into a classification — of the nᵐ machines, how many waste no input (injections), how many miss no target (surjections), how many do both (bijections) — each answer a chain of choices with constraints. The unclassified total nᵐ is the floor under all of them: every machine, worthy or not.',
    },

    /* -------------------------------------------------------------- */
    /* 5. sequences and summations                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Sequences and Summations' },
    {
      kind: 'para',
      text: 'A SEQUENCE is a list indexed by the counting numbers — a function whose domain is 1, 2, 3, … (this book counts 0 in wherever it helps) — written a₁, a₂, a₃, … with aₙ the nth TERM. The sequence is the discrete world\u2019s running total: where the continuous world integrates, the discrete world adds, and this section runs the additions. The fold\u2019s honesty holds throughout: the classical families were banked by Advanced Algebra chapter 5, and this lesson names each banked lesson and moves — the arithmetic family is the constant climb of Arithmetic Progressions: the Constant Climb; the geometric family is the doubling register of Geometric Progressions and the Infinite Tail; the power-sum closed forms are Sigma Notation and the Classical Power Sums, this lesson\u2019s direct prerequisite; the cancellation craft is Special Series and the Method of Differences. None of it is re-derived; all of it is RUN, on the engine\u2019s pinned witnesses — the AP 3, 7, 11, …, the GP 1, 2, 4, …, 2¹⁰, and the telescoping split 1/(k(k+1)). The third register — recursion, a sequence defined by each term FROM the ones before — is named forward to chapter 3, where the inductive definitions live.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Arithmetic progression',
      text: 'A sequence a₁, a₂, a₃, … is an ARITHMETIC PROGRESSION (AP) when consecutive terms differ by one fixed constant d, the COMMON DIFFERENCE: aₙ = a₁ + (n − 1)d. Thus the pinned AP 3, 7, 11, … has a₁ = 3 and d = 4; its tenth term is a₁₀ = 3 + 9·4 = 39; and its ten rungs read 3, 7, 11, 15, 19, 23, 27, 31, 35, 39 — each four above the last, a staircase of constant slope.',
    },
    {
      kind: 'equation',
      latex: 'a_n = a_1 + (n - 1)d, \\qquad S_n = \\frac{n}{2}\\,\\bigl(a_1 + a_n\\bigr) = \\frac{n}{2}\\,(\\text{first} + \\text{last}) \\tag{1.1}',
      note: 'The AP laws. The sum law is the Gauss pairing: 3 + 39 = 42, 7 + 35 = 42, 11 + 31 = 42 — every pair the same, because raising one side by d lowers the other by d — so five pairs at 42 give S₁₀ = 5 × 42 = 210 = 10·(3 + 39)/2. The same pairing at a₁ = 1, d = 1, n = 100 is the Gauss sum 1 + 2 + ⋯ + 100 = 5050 banked by lesson 1.1: fifty pairs at 101.',
    },
    {
      kind: 'figure',
      caption: 'The arithmetic ladder, drawn from the arithmetic: bars at heights 3, 7, 11, 15, 19, 23, 27, 31, 35, 39 — the terms computed from a₁ = 3 and d = 4, the tenth bar ringed in orange with its callout a₁₀ = 3 + 9·4 = 39. Below the axis, the Gauss pairing arcs: term k paired with term 11 − k, every pair summing 42 — 3 + 39 = 7 + 35 = 11 + 31 = 15 + 27 = 19 + 23 — and five pairs at 42 give S₁₀ = 10·(3 + 39)/2 = 210. The pairing is the same move that priced 1.1\u2019s Gauss sum 5050.',
      svg: dm103F5(
        'The arithmetic ladder: bars for the terms 3 through 39 of the progression with common difference 4, the Gauss pairing arcs each summing 42, and the sum S₁₀ = 210',
        'A bar chart of ten bars with heights 3, 7, 11, 15, 19, 23, 27, 31, 35 and 39 labelled a sub 1 through a sub 10, the last bar highlighted in orange with a callout reading a sub 10 equals 3 + 9 times 4 = 39. Two callout boxes above state the tenth term and the sum 10 times (3 + 39) over 2 equals 210. Below the axis, five teal arcs pair the first bar with the last, the second with the ninth, and so on, each arc labelled 42; notes explain that raising one side by d lowers the other by d, so every pair sums to the first plus the last, and five pairs give 210.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Geometric progression',
      text: 'A sequence a₁, a₂, a₃, … is a GEOMETRIC PROGRESSION (GP) when consecutive terms differ by one fixed ratio r: aₙ = a₁·rⁿ⁻¹, and for r ≠ 1 the sum of the first n terms is Sₙ = a₁(rⁿ − 1)/(r − 1). Thus the doubling register 1, 2, 4, 8, … has a₁ = 1 and r = 2, and its first eleven terms — 2⁰ through 2¹⁰ — sum to S₁₁ = (2¹¹ − 1)/(2 − 1) = 2047 = 2¹¹ − 1, one short of the next power, always; and the r = 3 witness runs the same law small: 1 + 3 + 9 = 13 = (3³ − 1)/2.',
    },
    {
      kind: 'equation',
      latex: 'a_n = a_1 r^{\\,n-1}, \\qquad S_n = \\frac{a_1\\,(r^{\\,n} - 1)}{r - 1} \\quad (r \\neq 1) \\tag{1.2}',
      note: 'The GP laws. Pinned twice: the doubling register 1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1 — the sum stops exactly one short of the next power — and the r = 3 register 1 + 3 + 9 = 13 = (3³ − 1)/2. The ladder confirms the closed form: every running total 1, 3, 7, 15, …, 2047 sits exactly one under a power of two.',
    },
    {
      kind: 'figure',
      caption: 'The doubling bars, drawn to one honest scale: 2⁰, 2¹, 2², …, 2¹⁰ as bars of true relative height — the first bars nearly invisible against the last, because doubling buries its own past: the last bar alone (1024) is bigger than the 1023 that every bar before it adds to. The callout carries the pinned sum 1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1, and the footnote registers the r = 3 witness of the same law: 1 + 3 + 9 = 13 = (3³ − 1)/2.',
      svg: dm103F6(
        'The doubling bars: the powers of two from 1 to 1024 drawn as bars to one honest scale, with the sum 2047 = 2¹¹ − 1 called out and the last bar dwarfing all before it',
        'Eleven bars of true relative heights for the powers of two from 1 to 1024, the last bar highlighted in orange and labelled 1024, the early bars nearly flat. A callout box reads 1 + 2 + 4 and so on up to 2 to the 10 equals 2047 = 2 to the 11 minus 1, and a note states that the last bar alone is bigger than the 1023 sum of all bars before it. Tick labels run 2 to the 0 through 2 to the 10, and footnotes give the closed form and the r = 3 register 1 + 3 + 9 = 13.',
      ),
    },
    {
      kind: 'para',
      text: 'Sigma notation is the bookkeeping for all of this: ∑ₖ₌₁ⁿ aₖ = a₁ + a₂ + ⋯ + aₙ — the index k runs from the lower bound to the upper, and each value it takes selects one term. The index is a DUMMY, exactly as a bound variable was in 1.2\u2019s quantifiers: ∑ₖ and ∑ⱼ over the same bounds address the same terms. The real craft is RE-INDEXING — the same list of terms addressed from a different starting point — and the pinned AP is the perfect witness: ∑ₖ₌₀⁹ (3 + 4k) with k running 0 to 9, or ∑ₖ₌₁¹⁰ (4k − 1) with k running 1 to 10. The shift j = k + 1 re-expresses the summand — 3 + 4(j − 1) = 4j − 1 — and the ten terms 3, 7, 11, 15, 19, 23, 27, 31, 35, 39 are IDENTICAL under both addressings, so both sums return 210. Examinations test the craft constantly and usually in disguise: a sum stated with bounds 0 to 9 must often be re-addressed to match a formula stated with bounds 1 to n, and the re-indexing move — shift the index, adjust the summand, keep the terms — is the whole of it.',
    },
    {
      kind: 'figure',
      caption: 'The re-indexing craft on the pinned AP: the same ten terms 3, 7, …, 39 addressed twice — under ∑ from k = 0 to 9 of (3 + 4k) on the top row, and under ∑ from k = 1 to 10 of (4k − 1) on the bottom row. The slide arrows show each term re-addressed as k moves to k + 1; the summand is re-expressed (3 + 4(j − 1) = 4j − 1), the terms are untouched, and both sums return 210 — the AP\u2019s own S₁₀ = 10·(3 + 39)/2. An index has no meaning of its own; only the terms it addresses count.',
      svg: dm103F8(
        'The sigma index-shift: the same ten terms 3 through 39 addressed once as the sum of 3 + 4k from k = 0 to 9 and once as the sum of 4k − 1 from k = 1 to 10, both equalling 210',
        'Two rows of ten chips holding the same values 3, 7, 11, 15, 19, 23, 27, 31, 35 and 39. The top row is headed by the sigma notation with k running from 0 to 9 over the summand 3 + 4k, with tick labels k = 0 through k = 9 below its chips; the bottom row is headed by the sigma with k running from 1 to 10 over the summand 4k − 1, with ticks k = 1 through k = 10. Faint dashed arrows connect sample ticks between the rows showing the index sliding by one; both rows equal 210 on the right, and notes state that an index has no meaning of its own, only the terms it addresses.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Telescoping',
      text: 'A sum is said to TELESCOPE when its terms split as differences aₖ = bₖ − bₖ₊₁, so that consecutive terms cancel in pairs and only the ends survive: ∑ₖ₌₁ⁿ (bₖ − bₖ₊₁) = b₁ − bₙ₊₁. The pinned split: 1/(k(k+1)) = 1/k − 1/(k+1) — verified at the engine\u2019s own checkpoint k = 4: 1/20 = 1/4 − 1/5. Thus ∑ₖ₌₁⁴ 1/(k(k+1)) = (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5) = 1 − 1/5 = 4/5 = 0.8000000 — and in general the collapse leaves n/(n+1).',
    },
    {
      kind: 'derivation',
      title: 'The telescoping collapse, run at n = 4',
      statement: 'Claim: ∑ₖ₌₁⁴ 1/(k(k+1)) = 4/5 = 0.8000000, by the split 1/(k(k+1)) = 1/k − 1/(k+1) and pairwise cancellation.',
      steps: [
        {
          label: 'Take the split at each k',
          formula: '\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}',
          explanation: 'Partial fractions, checked at the engine\u2019s own checkpoint k = 4: 1/4 − 1/5 = 1/20 — and in general the right side is ((k + 1) − k)/(k(k+1)) = 1/(k(k+1)), so the split is arithmetic, not a trick.',
        },
        {
          label: 'Write the four terms as differences',
          formula: '\\tfrac{1}{2} = 1 - \\tfrac{1}{2}, \\quad \\tfrac{1}{6} = \\tfrac{1}{2} - \\tfrac{1}{3}, \\quad \\tfrac{1}{12} = \\tfrac{1}{3} - \\tfrac{1}{4}, \\quad \\tfrac{1}{20} = \\tfrac{1}{4} - \\tfrac{1}{5}',
          explanation: 'Each term disassembled: the kth term 1/(k(k+1)) becomes the difference of the two reciprocals that bracket it.',
        },
        {
          label: 'Add and align',
          formula: '\\bigl(1 - \\tfrac{1}{2}\\bigr) + \\bigl(\\tfrac{1}{2} - \\tfrac{1}{3}\\bigr) + \\bigl(\\tfrac{1}{3} - \\tfrac{1}{4}\\bigr) + \\bigl(\\tfrac{1}{4} - \\tfrac{1}{5}\\bigr)',
          explanation: 'The interior reciprocals now appear twice with opposite signs: −1/2 with +1/2, −1/3 with +1/3, −1/4 with +1/4 — three cancelling pairs waiting.',
        },
        {
          label: 'Cancel the pairs',
          formula: '= 1 - \\tfrac{1}{5}',
          explanation: 'Every interior term dies; the survivors are the first positive and the last negative — the telescope collapsed to its two ends.',
        },
        {
          label: 'Evaluate',
          formula: '1 - \\tfrac{1}{5} = \\tfrac{4}{5} = 0.8000000',
          explanation: 'The pinned verdict, and the general law follows the same collapse: ∑ₖ₌₁ⁿ 1/(k(k+1)) = 1 − 1/(n+1) = n/(n+1).',
        },
      ],
      result: 'The collapse: 4/5 = 0.8000000, engine-pinned — three interior pairs cancel, two ends survive. This is Special Series and the Method of Differences\u2019 own craft, named and credited: find the split that cancels, keep the boundary terms, audit the closed form against brute addition.',
    },
    {
      kind: 'figure',
      caption: 'The telescoping collapse drawn as four bands: each term 1/2, 1/6, 1/12, 1/20 splits into its two reciprocal chips (+1/2 and −1/2 for the first band, and so on), and the dashed red cancel-arrows pair each −1/(k+1) with the next band\u2019s +1/(k+1). The interior chips all cancel; the two survivors — 1 and −1/5 — are ringed, and the result panel reads 1 − 1/5 = 4/5 = 0.8000000. The k = 4 checkpoint is flagged: 1/20 = 1/4 − 1/5.',
      svg: dm103F7(
        'The telescoping collapse: four bands splitting the terms 1/2, 1/6, 1/12 and 1/20 into reciprocal differences, interior chips cancelling in pairs, survivors 1 and −1/5, result 4/5',
        'Four horizontal bands, one for each term. Each band shows a term chip (1/2, 1/6, 1/12, 1/20), an equals sign, a teal chip with the positive reciprocal (+1, +1/2, +1/3, +1/4), a minus sign and an orange chip with the negative reciprocal (−1/2, −1/3, −1/4, −1/5). Dashed red arrows labelled cancel link each negative chip to the next band\u2019s positive chip. The top positive chip +1 and the bottom negative chip −1/5 are ringed as survivors, and a result panel reads 1 − 1/5 = 4/5 = 0.8000000, with a note verifying the split at k = 4: 1/20 = 1/4 − 1/5.',
      ),
    },
    {
      kind: 'para',
      text: 'Two closed forms complete the register, both banked by the prerequisite Sigma Notation and the Classical Power Sums and both engine-pinned here as witnesses. The squares: 1² + 2² + ⋯ + 10² = 385 = 10·11·21/6 — the formula n(n+1)(2n+1)/6 at n = 10. The cubes: 1³ + 2³ + 3³ + 4³ = 100 = (4·5/2)² — the cubes sum to the SQUARE of the triangular number, 10², a coincidence that becomes an identity by induction when chapter 3 builds the inductive proofs. Neither formula is re-derived; both are recalled and run, which is exactly the relationship with Advanced Algebra this book maintains throughout: bank once, run forever.',
    },
    {
      kind: 'table',
      caption: 'The summation register — every sum law this lesson runs, with its closed form and its engine-pinned witness. The AP and GP rows carry their lessons\u2019 own witnesses; the telescoping row carries the collapse; the power-sum rows carry the two banked closed forms.',
      head: ['the register', 'the closed form', 'the pinned witness'],
      rows: [
        ['AP, nth term', 'aₙ = a₁ + (n − 1)d', 'a₁₀ = 3 + 9·4 = 39'],
        ['AP, sum', 'Sₙ = n/2·(first + last)', 'S₁₀ = 10·(3 + 39)/2 = 210'],
        ['GP, sum', 'Sₙ = a₁(rⁿ − 1)/(r − 1)', '1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1'],
        ['GP at r = 3', 'the same law, small', '1 + 3 + 9 = 13 = (3³ − 1)/2'],
        ['telescoping', '1/(k(k+1)) = 1/k − 1/(k+1)', 'the k = 1 to 4 collapse: 1 − 1/5 = 4/5 = 0.8000000'],
        ['the squares', '1² + ⋯ + n² = n(n+1)(2n+1)/6', '1² + ⋯ + 10² = 385 = 10·11·21/6'],
        ['the cubes', '1³ + ⋯ + n³ = (n(n+1)/2)²', '1³ + ⋯ + 4³ = 100 = (4·5/2)²'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The sum is the discrete integral',
      text: 'Stand back and the section has a shape. The continuous world asks how much accumulates under a curve and answers with the integral; the discrete world asks how much accumulates along a list and answers with the sum — sigma is the integral of the countable. The AP law is the integral of a linear rule (the count times the average of the ends); the GP law is the integral of an exponential rule, and its infinite tail is Geometric Progressions and the Infinite Tail\u2019s own ground; and telescoping is the difference undone — a discrete antiderivative. Advanced Algebra proved these as formulas for their own sake; the discrete viewpoint runs them as the running totals of structures. Chapter 3 returns the favour: the sequences get recursive definitions, and the sums get inductive proofs.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape and the arc                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape and the Arc' },
    {
      kind: 'para',
      text: 'The register this book trains you for was named in lesson 1.1 — GATE CS, the graduate examination for computer science, and the university course on the Rosen scope — and this lesson supplies the syllabus rows both voices examine hardest in a first chapter: set algebra, two-set counting, and the sequence sums. All three are register favourites for the same structural reason: each is a LAW with a short formula and an engineered wrong answer standing one sign away from the right one. The callout lists the five costumes with every pinned number; the three illustrations run them at full length; the fifteen exercises drill them at six levels, the L4 and L5 rows labelled exam-style in the GATE register. Work them the way the engine worked: compute first, then choose — an option that survives the audit of WHAT WAS PAID TWICE? is the answer, and an option that cannot say where its overlap went is a distractor wearing a correct-looking face.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, every number engine-pinned',
      text: '(1) SET-ALGEBRA EVALUATION: on the pinned pair A = {1, 2, 3, 4} and B = {3, 4, 5, 6} — A ∪ B = {1, 2, 3, 4, 5, 6}, A ∩ B = {3, 4}, A − B = {1, 2} and A △ B = {1, 2, 5, 6} with |A △ B| = 4 = 4 + 4 − 2·2; the engineered distractors are the union wearing △\u2019s name and the intersection wearing the difference\u2019s. (2) TWO-SET COUNTING: the 40-student register — 22 + 18 − 9 = 31 at least one, 9 neither; the distractors are the naive sum that enrols the whole class, the +9 error that claims 49, and the region count 13 posing as the union. (3) THE FUNCTION CENSUS: nᵐ by the chain of choices — 2³ = 8 machines from {a, b, c} to {0, 1}; the distractors are 6 = the pairing grid |A × B| and the bit count read in decimal costume. (4) SEQUENCE SUMS: the AP at a₁₀ = 39 and S₁₀ = 210 — the distractor 43 = 3 + 10·4 uses n where n − 1 belongs — and the GP at 2047 = 2¹¹ − 1 against the off-by-one 2048. (5) TELESCOPING: 4/5 = 0.8000000 — the distractors are 1, with the tail forgotten, and 1/20, the last term alone. In the GATE CS register all five arrive as multiple choice; in the university course as working problems — the same mathematics wearing two coats, and never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the algebra dossier of the pinned pair',
      steps: [
        'Read the rosters once: A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, on the declared digit universe U = {0, 1, …, 9} — every operation below is a membership clause applied element by element.',
        'Run the paired operations: A ∪ B = {1, 2, 3, 4, 5, 6} of size 6, and A ∩ B = {3, 4} of size 2 — or and and, read on membership; already |A ∪ B| = 4 + 4 − 2.',
        'Run the pointed ones: A − B = {1, 2}, B − A = {5, 6}, and the complement Aᶜ = {0, 5, 6, 7, 8, 9} with |Aᶜ| = 10 − 4 = 6.',
        'Assemble the symmetric difference: A △ B = (A − B) ∪ (B − A) = {1, 2, 5, 6}, of size 4 = 4 + 4 − 2·2 — the set XOR, 1.2\u2019s ⊕ read on sets.',
        'Check De Morgan on the same witnesses: (A ∪ B)ᶜ = {0, 7, 8, 9} = Aᶜ ∩ Bᶜ — the negation flipped the operation, as 1.2 promised row by row.',
      ],
      answer: 'A ∪ B = {1, 2, 3, 4, 5, 6}; A ∩ B = {3, 4}; A − B = {1, 2}; B − A = {5, 6}; Aᶜ = {0, 5, 6, 7, 8, 9}; A △ B = {1, 2, 5, 6} with |A △ B| = 4 — and De Morgan agreeing on both panels.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the 40-student census, the full audit',
      steps: [
        'Name the sets: M the mathematics students, C the computer science students, inside the universe U of the 40-student class.',
        'Split into regions first: |M − C| = 22 − 9 = 13, |M ∩ C| = 9, |C − M| = 18 − 9 = 9 — the partition of the at-least-one.',
        'Run the law: |M ∪ C| = 22 + 18 − 9 = 31 — the naive 22 + 18 = 40 double-pays the 9 both-students and erases the 9 who study neither.',
        'Take the neither by the complement\u2019s law: |U| − |M ∪ C| = 40 − 31 = 9.',
        'Audit the partition: 13 + 9 + 9 + 9 = 40 — the class closes exactly, three of the four regions reading 9.',
      ],
      answer: '31 study at least one and 9 study neither; the regions read 13, 9, 9 and 9, summing to the class of 40 — the union law and the complement\u2019s law doing the whole audit.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the sequence dossier, one register in one breath',
      steps: [
        'Run the AP: a₁₀ = 3 + 9·4 = 39 and S₁₀ = 10·(3 + 39)/2 = 5·42 = 210 — the Gauss pairing banked by 1.1 at 5050.',
        'Run the GP: 1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1, one short of the next power; the r = 3 register runs the same law small: 1 + 3 + 9 = 13 = (3³ − 1)/2.',
        'Run the re-indexing: ∑ from k = 0 to 9 of (3 + 4k) = ∑ from k = 1 to 10 of (4k − 1) = 210 — the terms identical, the index a dummy.',
        'Run the telescope: ∑ from k = 1 to 4 of 1/(k(k+1)) = 1 − 1/5 = 4/5 = 0.8000000 — the split checked at k = 4: 1/20 = 1/4 − 1/5.',
        'Run the power sums: 1² + ⋯ + 10² = 385 = 10·11·21/6 and 1³ + ⋯ + 4³ = 100 = (4·5/2)² — the banked closed forms, run as witnesses.',
      ],
      answer: '39 and 210; 2047 = 2¹¹ − 1 with 13 at r = 3; both indexings at 210; 4/5 = 0.8000000; 385 and 100 — the whole summation register in one breath.',
    },
    {
      kind: 'para',
      text: 'The chapter ahead, named once so the arc is never a surprise. Lesson 1.4 moves the proof methods — implication, contrapositive, contradiction — onto exactly the ground this lesson prepared: the subset clause A ⊆ B becomes the implication x ∈ A ⟹ x ∈ B, equality by double inclusion becomes a pair of implications proved separately, and the double-count honesty becomes the raw material of proofs that count. Lesson 1.5 grows the function census: the eight machines of Figure F4 get classified — injections, surjections, inverses, composition — and the census nᵐ forks into finer counts, each still a chain of choices with constraints. Lesson 1.6 crosses the bit-string bridge in full: Cartesian products, the power set and its law |P(S)| = 2ⁿ, and the bijection that pairs the eight subsets of a three-element set with the eight machines this lesson listed. Beyond the chapter: chapter 3 makes the recursion named forward here into inductive definitions and proofs; chapter 4 industrializes the inclusion-exclusion audit into the full counting engine; chapter 8 opens the Boolean door whose handle the △ algebra turned. Six lessons, one viewpoint: everything that matters can be listed, and what can be listed can be counted.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [2, 4, 0, 2, 1] — PINNED, exact 24021)                */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The builder E = {x ∈ U : x is even}, on the declared universe U = {0, 1, 2, …, 9}, names which roster?',
          options: [
            '{1, 3, 5, 7, 9} — the odds, the elements that fail the gate',
            '{0, 1, 2, …, 9} — the builder gates nothing, so all ten digits pass',
            '{0, 2, 4, 6, 8} — the evens, five elements, with the odds as U − E',
            '{2, 4, 6, 8} — zero is not positive, so it cannot be even',
            '{0, 2, 4, 6, 8, 10} — the evens of the counting line, ten included',
          ],
          answer: 2,
          explain: 'The builder is a domain clause and a predicate joined by AND: x ∈ U restricts to the ten digits, and x is even passes 0, 2, 4, 6 and 8 — so E = {0, 2, 4, 6, 8}, option (c), and the odds U − E = {1, 3, 5, 7, 9} are the rejected column of Figure F1. Option (a) is the complement — the gate\u2019s rejects, not its passers. Option (b) forgets the predicate; a builder with no gate is just the universe wearing braces. Option (d) commits the sign-of-zero error: 0 is even (0 = 2·0), and evenness never asked about positivity. Option (e) passes 10 through, but 10 ∉ U — the domain clause kills it; the universe was declared honest and local, and 10 lives outside the discussion.',
        },
        {
          q: 'A class of 40 students: 22 study mathematics, 18 study computer science, and 9 study both. How many study at least one of the two, and how many study neither?',
          options: [
            '40 study at least one and 0 study neither — adding the two censuses fills the class',
            '22 study at least one and 9 study neither — the mathematics census already contains the both-row',
            '13 study at least one and 27 study neither — only the mathematics-only region counts',
            '49 study at least one and −9 study neither — the both-row added instead of refunded',
            '31 study at least one and 9 study neither — 22 + 18 − 9 = 31, and 40 − 31 = 9',
          ],
          answer: 4,
          explain: 'Run the law: |M ∪ C| = |M| + |C| − |M ∩ C| = 22 + 18 − 9 = 31 at least one — option (e) — and the neither follows by the complement\u2019s count: 40 − 31 = 9, engine-pinned. The regions audit it: 13 + 9 + 9 + 9 = 40. Option (a) is the naive sum 22 + 18 = 40: it double-pays the 9 both-students and erases the 9 who study neither. Option (b) reads the mathematics census as the union — it misses the 9 computer-science-only students. Option (c) is 13 = 22 − 9, the mathematics-only region — one of four regions, not their union. Option (d) adds the overlap a third time (22 + 18 + 9 = 49) — the sign error the audit forbids, and a negative neither is the receipt of the crime.',
        },
        {
          q: 'The sum 1 + 2 + 4 + ⋯ + 2¹⁰ equals',
          options: [
            '2047 = 2¹¹ − 1 — the closed form (2¹¹ − 1)/(2 − 1), eleven terms',
            '2048 = 2¹¹ — the next power of two',
            '1024 = 2¹⁰ — the largest term stands for the whole sum',
            '2046 = 2¹¹ − 2 — the closed form with one boundary subtraction forgotten',
            '1023 = 2¹⁰ − 1 — the ladder one term short, stopping at 2⁹',
          ],
          answer: 0,
          explain: 'Run the GP law at a₁ = 1, r = 2, n = 11 terms: S₁₁ = (2¹¹ − 1)/(2 − 1) = 2047 = 2¹¹ − 1 — option (a) — and the ladder audit confirms it: the running totals 1, 3, 7, 15, …, 2047 each sit exactly one under a power of two. Option (b) is the register\u2019s most profitable wrong answer, the off-by-one: 2048 is one MORE than the sum — what the ladder would reach with one more unit of 1. Option (c) is only the last term — big, since 1024 already beats the 1023 before it, but a term is not a sum. Option (d) subtracts 2 where the law subtracts 1: the denominator r − 1 = 1 leaves the numerator\u2019s single −1 untouched. Option (e) stops the ladder at 2⁹ — ten terms, 1023, the census that forgets the 2¹⁰ term entirely.',
        },
        {
          q: 'With A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, the symmetric difference A △ B is',
          options: [
            '{3, 4} — the elements in both sets',
            '{1, 2, 3, 4, 5, 6} — everything either set owns',
            '{1, 2, 5, 6} — in exactly one of the two sets, of size 4 = 4 + 4 − 2·2',
            '{1, 2} — what A owns and B does not',
            '∅ — the two sets agree on their middle',
          ],
          answer: 2,
          explain: '△ is the set XOR — in exactly one, never both, never neither: A △ B = (A − B) ∪ (B − A) = {1, 2} ∪ {5, 6} = {1, 2, 5, 6} — option (c) — of size 4 = 4 + 4 − 2·2, engine-checked. Option (a) is the intersection {3, 4}: the overlap that △ DELETES, not the part it keeps. Option (b) is the union of size 6, and the twin check prices the difference: 4 + 4 − 2 = 6 = |A ∪ B| — the union refunds the overlap once, △ twice. Option (d) is A − B alone, half the story; its twin B − A = {5, 6} supplies the rest. Option (e) would need A = B; the rosters agree only on {3, 4}, so ∅ is impossible for this pair.',
        },
        {
          q: 'The sum of 1/(k(k+1)) from k = 1 to k = 4 equals',
          options: [
            '1/2 — only the first term survives the collapse',
            '4/5 = 0.8000000 — the collapse 1 − 1/5: every interior term cancels',
            '1 — the collapse runs all the way to 1',
            '1/5 = 0.2000000 — the surviving tail without its partner',
            '1/20 — the last term alone, at k = 4',
          ],
          answer: 1,
          explain: 'Take the split 1/(k(k+1)) = 1/k − 1/(k+1) — checked at the engine\u2019s own checkpoint k = 4: 1/20 = 1/4 − 1/5 — and the sum telescopes: (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5) = 1 − 1/5 = 4/5 = 0.8000000 — option (b). Option (a) keeps only the first term 1/2 and forgets the three that follow. Option (c) is the collapse with the tail amputated: the −1/5 is a SURVIVOR, and the general law n/(n+1) reaches 1 only in the limit. Option (d) keeps the tail and drops its partner — half a telescope collapses to nothing honest. Option (e) is the k = 4 term 1/20, one rung of a ladder that sums to 4/5.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Roster, Algebra, Register',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'On the digit universe U = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}: write the evens E = {x ∈ U : x is even} and the odds O = {x ∈ U : x is odd} as rosters, give |E| and |O|, and confirm that O = U − E.',
            solution: [
              'Read each builder as a gate: run the predicate over the declared universe and keep the passers.',
              'Take the evens: 0, 2, 4, 6 and 8 pass the even test — E = {0, 2, 4, 6, 8}, the pinned evens census, |E| = 5.',
              'Take the odds: 1, 3, 5, 7 and 9 pass the odd test — O = {1, 3, 5, 7, 9}, |O| = 5.',
              'Check the complement: U − E removes the five evens from the ten digits and leaves exactly the five odds — O = U − E, and |U| = 10 = 5 + 5.',
            ],
            answer: 'E = {0, 2, 4, 6, 8} and O = {1, 3, 5, 7, 9}, each of size 5; O = U − E exactly, so |U − E| = 10 − 5 = 5.',
          },
          {
            q: 'For the pinned pair A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, decide each question, with a witness wherever the answer is no: (i) 3 ∈ A? (ii) 5 ∈ A? (iii) A ⊆ B? (iv) {3, 4} ⊆ A? (v) ∅ ⊆ A?',
            solution: [
              'Membership is the primitive: (i) 3 is listed in A\u2019s roster — 3 ∈ A.',
              '(ii) 5 is not in A\u2019s roster — 5 ∉ A, though 5 ∈ B: the witness cuts both ways.',
              '(iii) A ⊆ B fails — the witness is 1: 1 ∈ A but 1 ∉ B, and one escapee settles the verdict.',
              '(iv) {3, 4} ⊆ A holds — both 3 and 4 are listed in A; and indeed {3, 4} = A ∩ B, the pinned overlap.',
              '(v) ∅ ⊆ A holds vacuously — there is no element of ∅ to fail the test, 1.2\u2019s empty-domain truth read on sets.',
            ],
            answer: '3 ∈ A; 5 ∉ A; A ⊆ B false (witness 1); {3, 4} ⊆ A true; ∅ ⊆ A vacuously true.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'For the pinned pair A = {1, 2, 3, 4} and B = {3, 4, 5, 6}: compute A ∪ B, A ∩ B, A − B, B − A and A △ B, give each size, and verify |A △ B| = 4 + 4 − 2·2 together with the twin check 4 + 4 − 2 = 6 = |A ∪ B|.',
            solution: [
              'Run each membership clause over the two rosters: or, and, in-A-but-not-B, in-B-but-not-A.',
              'Take the results: A ∪ B = {1, 2, 3, 4, 5, 6} of size 6; A ∩ B = {3, 4} of size 2; A − B = {1, 2}; B − A = {5, 6}.',
              'Assemble the symmetric difference: A △ B = (A − B) ∪ (B − A) = {1, 2} ∪ {5, 6} = {1, 2, 5, 6}.',
              'Verify the law: |A △ B| = 4 + 4 − 2·2 = 4 — the overlap {3, 4} refunded TWICE, because △ contains none of it.',
              'Run the twin check: 4 + 4 − 2 = 6 = |A ∪ B| — the union law on the same witness, the overlap refunded once.',
            ],
            answer: 'A ∪ B = {1, 2, 3, 4, 5, 6} (6); A ∩ B = {3, 4} (2); A − B = {1, 2}; B − A = {5, 6}; A △ B = {1, 2, 5, 6} with |A △ B| = 4 = 4 + 4 − 2·2; the check gives 6 = |A ∪ B|.',
            figures: [
              {
                caption: 'Solved on the figure: the △ computation drawn — both exclusive crescents shaded, the overlap cleared, and the counting law 4 + 4 − 2·2 = 4 set beside its union-law twin 4 + 4 − 2 = 6.',
                svg: dm103S2(),
              },
            ],
          },
          {
            q: 'The arithmetic progression 3, 7, 11, … : state a₁ and d, find the tenth term a₁₀, and compute the sum S₁₀ of the first ten terms.',
            solution: [
              'Read the ladder: a₁ = 3 and d = 7 − 3 = 4 — every rung four above the last.',
              'Take the tenth term by the law: a₁₀ = a₁ + 9·d = 3 + 9·4 = 39.',
              'Take the sum by the pairing: 3 + 39 = 42, 7 + 35 = 42, 11 + 31 = 42 — every pair the same.',
              'So S₁₀ = 10·(3 + 39)/2 = 5·42 = 210 — the Gauss pairing, the move banked at 5050 by 1.1.',
              'Check against the ladder itself: 3 + 7 + 11 + 15 + 19 + 23 + 27 + 31 + 35 + 39 = 210.',
            ],
            answer: 'a₁ = 3, d = 4; a₁₀ = 3 + 9·4 = 39; S₁₀ = 10·(3 + 39)/2 = 210.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A class of 40 students: 22 study mathematics, 18 study computer science, and 9 study both. Give all four region counts, the number studying at least one, and the number studying neither — and name the law that repairs the double count.',
            solution: [
              'Split into regions first: mathematics only = 22 − 9 = 13; both = 9; computer science only = 18 − 9 = 9.',
              'Take the union by the law: |M ∪ C| = 22 + 18 − 9 = 31 — the inclusion-exclusion repair of the double-paid overlap.',
              'Take the neither by the complement\u2019s count: 40 − 31 = 9.',
              'Audit the partition: 13 + 9 + 9 + 9 = 40 — three regions read 9, the census\u2019s own double-9 joke, and the class closes exactly.',
              'Hence the naive sum 22 + 18 = 40 fails by exactly the 9 double-counted both-students — the law refunds it once.',
            ],
            answer: 'Regions 13, 9, 9, 9; at least one 31; neither 9 — by |M ∪ C| = |M| + |C| − |M ∩ C|, the double-count repair.',
            figures: [
              {
                caption: 'Solved on the figure: the inclusion-exclusion arithmetic drawn — the naive sum\u2019s double-paid both-9 hatched, the repair −9, and the class of 40 split into 31 at least one and 9 neither.',
                svg: dm103S1(),
              },
            ],
          },
          {
            q: 'List all eight functions from {a, b, c} to {0, 1} as bit strings f(a)f(b)f(c); explain why the census is 2³ = 8; and say which machine and which subset of {a, b, c} the string 101 names.',
            solution: [
              'Build the census by the chain of choices: a has 2 targets, b has 2, c has 2 — 2·2·2 = 2³ = 8 machines.',
              'List the roster: 000, 001, 010, 011, 100, 101, 110, 111 — every three-bit string exactly once.',
              'Read 101 as a machine: f(a) = 1, f(b) = 0, f(c) = 1 — a and c sent to 1, b sent to 0.',
              'Read 101 as a subset: the elements whose bit reads 1 — {a, c} — the characteristic-function pairing.',
              'Hence the 1.6 bridge: eight machines, eight bit strings, eight subsets — three costumes of one census.',
            ],
            answer: 'The eight strings 000 through 111; the census 2³ = 8 by three independent choices; 101 names the machine f(a) = 1, f(b) = 0, f(c) = 1 and the subset {a, c}.',
          },
          {
            q: 'Write the sum 3 + 7 + 11 + 15 + 19 + 23 + 27 + 31 + 35 + 39 in sigma notation twice — once with the index running k = 0 to 9, once with k = 1 to 10 — and evaluate both to confirm 210.',
            solution: [
              'Take the k = 0 addressing: term k is 3 + 4k — the sum ∑ from k = 0 to 9 of (3 + 4k).',
              'Shift the index: j = k + 1 runs 1 to 10, and 3 + 4(j − 1) = 4j − 1 — the same ten terms as ∑ from j = 1 to 10 of (4j − 1).',
              'Check the endpoints: at j = 1 read 4·1 − 1 = 3; at j = 10 read 4·10 − 1 = 39 — first and last agree, and so does every term between.',
              'Evaluate either sum by the pairing: S₁₀ = 10·(3 + 39)/2 = 210.',
              'Hence both indexings return 210 — the index is a dummy; only the terms count.',
            ],
            answer: '∑ from k = 0 to 9 of (3 + 4k) = ∑ from k = 1 to 10 of (4k − 1) = 210 — the same ten terms, re-addressed.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: '(exam-style) A hostel of 60 students: 35 play cricket, 30 play chess, and 15 play both. How many play at least one game, and how many play neither? The offered options are (a) 65 and 5, (b) 50 and 10, (c) 45 and 15, (d) 60 and 0 — choose, and price the distractor you reject.',
            solution: [
              'Run the union law: |C ∪ H| = 35 + 30 − 15 = 50 play at least one game.',
              'Take the neither by the complement\u2019s count: 60 − 50 = 10.',
              'Choose option (b): 50 and 10.',
              'Price the distractors: (a) 65 = 35 + 30 + 15 ADDS the both-row instead of refunding it — the sign error; (d) 60 and 0 is the naive-sum habit that enrols the whole hostel; (c) 45 would need an overlap of 20, not the given 15.',
            ],
            answer: '50 play at least one and 10 play neither — option (b); the 65 distractor adds the overlap a third time instead of refunding it once.',
          },
          {
            q: '(exam-style) With |A| = 10, |B| = 8 and |A ∩ B| = 5: compute |A ∪ B| and |A △ B|, and state both laws you used.',
            solution: [
              'Run the union law: |A ∪ B| = 10 + 8 − 5 = 13 — the overlap refunded once, because the union keeps it.',
              'Run the △ law: |A △ B| = 10 + 8 − 2·5 = 8 — the overlap refunded twice, because △ deletes it.',
              'Check the twin relation: |A △ B| = |A ∪ B| − |A ∩ B| = 13 − 5 = 8 — consistent.',
              'Hence 13 and 8, from the two-set inclusion-exclusion law and its symmetric-difference twin.',
            ],
            answer: '|A ∪ B| = 13 and |A △ B| = 8 — by |A ∪ B| = |A| + |B| − |A ∩ B| and |A △ B| = |A| + |B| − 2|A ∩ B|.',
          },
          {
            q: '(exam-style) The arithmetic progression 5, 8, 11, … runs to twenty terms. Find a₂₀ and S₂₀.',
            solution: [
              'Read the ladder: a₁ = 5 and d = 8 − 5 = 3.',
              'Take the twentieth term: a₂₀ = a₁ + 19·d = 5 + 19·3 = 62 — the exponent-count trap 5 + 20·3 = 65 is the register\u2019s engineered error: the law uses n − 1.',
              'Take the sum by the pairing: first + last = 5 + 62 = 67, and every pair reads 67 — raising one side by 3 lowers the other by 3.',
              'So S₂₀ = 20·(5 + 62)/2 = 10·67 = 670.',
            ],
            answer: 'a₂₀ = 5 + 19·3 = 62; S₂₀ = 20·(5 + 62)/2 = 670.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: '(exam-style) Derive the law |A △ B| = |A| + |B| − 2|A ∩ B| from the disjoint split A △ B = (A − B) ∪ (B − A); verify it on the pinned pair; and price the engineered distractor that offers |A| + |B| − |A ∩ B| = 6 as |A △ B|.',
            solution: [
              'Take the split: A △ B = (A − B) ∪ (B − A), and the two pieces are disjoint — no element can be in both A − B and B − A.',
              'Count each roster through the pieces: |A| = |A − B| + |A ∩ B| and |B| = |B − A| + |A ∩ B|.',
              'Add and refund: |A − B| + |B − A| = |A| + |B| − 2|A ∩ B| — and the left side is |A △ B|, by disjoint additivity.',
              'Verify on the pinned pair: 4 + 4 − 2·2 = 4 = |{1, 2, 5, 6}| — engine-checked.',
              'Price the distractor: |A| + |B| − |A ∩ B| = 6 is the UNION law wearing △\u2019s name — it refunds the overlap once, but △ contains none of it, so the refund must be double.',
            ],
            answer: '|A △ B| = |A| + |B| − 2|A ∩ B| from the disjoint split; on the pinned pair 4 = 4 + 4 − 2·2; the distractor 6 is the union law in the wrong costume.',
          },
          {
            q: '(exam-style) Compute 1 + 2 + 4 + ⋯ + 2¹⁰ by the closed form and confirm it against the doubling ladder; then run the same two ways on 1 + 3 + 9 + ⋯ + 3⁹; and reconcile the large register with the small one 1 + 3 + 9 = 13 = (3³ − 1)/2.',
            solution: [
              'Run the closed form at a₁ = 1, r = 2, n = 11 terms: S₁₁ = (2¹¹ − 1)/(2 − 1) = 2047 = 2¹¹ − 1.',
              'Confirm by the ladder: the running totals 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047 — each exactly one under a power of two.',
              'Run the r = 3 register, ten terms 3⁰ through 3⁹: S₁₀ = (3¹⁰ − 1)/(3 − 1) = (59049 − 1)/2 = 29524.',
              'Reconcile with the small witness: the same law at three terms gives (3³ − 1)/(3 − 1) = 26/2 = 13 — the pinned register 1 + 3 + 9.',
              'Hence both registers run one law — Sₙ = a₁(rⁿ − 1)/(r − 1) — and the ladder audits it every time.',
            ],
            answer: '1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1; 1 + 3 + 9 + ⋯ + 3⁹ = (3¹⁰ − 1)/2 = 29524; the small register 13 = (3³ − 1)/2 is the same law at three terms.',
            figures: [
              {
                caption: 'Solved on the figure: the GP sum checked against 2¹¹ − 1 — the running-total ladder each one under a power of two, the closed form, and the sum stopping exactly one short of the next power.',
                svg: dm103S3(),
              },
            ],
          },
          {
            q: '(exam-style) Count the functions: (i) from {a, b, c, d} to {0, 1}; (ii) from {a, b, c, d} to {0, 1} with the extra demand f(a) = 0; (iii) from {a, b, c} to {0, 1} with at least one input mapped to 1.',
            solution: [
              'Take (i) by the chain of choices: four inputs, two targets each — 2·2·2·2 = 2⁴ = 16 machines, the bit strings 0000 through 1111.',
              'Take (ii): a\u2019s bit is fixed at 0, so only b, c and d choose — 2³ = 8 machines, exactly the Figure F4 census wearing a leading zero.',
              'Take (iii) by the complement route: of the 2³ = 8 machines from {a, b, c}, exactly one maps every input to 0 — the machine 000.',
              'So at least one 1 means all machines except 000: 8 − 1 = 7.',
              'Check against the roster: 001, 010, 011, 100, 101, 110, 111 — seven strings, and the count agrees.',
            ],
            answer: '(i) 2⁴ = 16; (ii) 2³ = 8 with a\u2019s bit fixed; (iii) 8 − 1 = 7 — the all-zero machine excluded.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the △ algebra on subsets of a universe U: A △ ∅ = A, A △ A = ∅, A △ U = Aᶜ, and the distributivity of ∩ over △ — A ∩ (B △ C) = (A ∩ B) △ (A ∩ C). Then identify each law as the set reading of a 1.2 ⊕ law, and name the door this algebra opens.',
            solution: [
              'Identity: A △ ∅ = (A − ∅) ∪ (∅ − A) = A ∪ ∅ = A — ∅ owns nothing to differ by; it is the neutral element.',
              'Self-inverse: A △ A = (A − A) ∪ (A − A) = ∅ ∪ ∅ = ∅ — every element of A is in both, and exactly-one excludes them all.',
              'Against the universe: A △ U = (A − U) ∪ (U − A) = ∅ ∪ Aᶜ = Aᶜ.',
              'Distributivity, by the membership table: x ∈ A ∩ (B △ C) exactly when x ∈ A and exactly one of x ∈ B, x ∈ C; and x ∈ (A ∩ B) △ (A ∩ C) exactly when exactly one of (x ∈ A and x ∈ B), (x ∈ A and x ∈ C). If x ∉ A both sides are false; if x ∈ A both sides reduce to the same exclusive-or — the two rows of 1.2\u2019s ⊕ table do the whole proof.',
              'Verify on the pinned witnesses: A △ ∅ = {1, 2, 3, 4}; A △ A = ∅; A △ U = Aᶜ = {0, 5, 6, 7, 8, 9} — the ⊕ parallel is exact: ⊕\u2019s identity 0, its self-inverse p ⊕ p = 0, its negation p ⊕ 1 = ¬p.',
              'Name the door: with △ as addition and ∩ as multiplication, the subsets of U carry a ring-like algebra — the Boolean algebra of chapter 8, with propositions, sets and bit strings as its three costumes.',
            ],
            answer: 'A △ ∅ = A, A △ A = ∅, A △ U = Aᶜ, and ∩ distributes over △ — each the set reading of a 1.2 ⊕ law (identity, self-inverse, negation, distributivity); the door is chapter 8\u2019s Boolean algebra.',
          },
          {
            q: 'The characteristic-function census: show that the functions from a set S to {0, 1} correspond exactly to the subsets of S, by the map f ↦ {x ∈ S : f(x) = 1}. Conclude |P(S)| = 2ⁿ for a 3-element set, list the eight subsets of {a, b, c} against their bit strings, and read the bridge this builds to lesson 1.6.',
            solution: [
              'Define the map: to each machine f : S → {0, 1} assign the subset of the inputs it maps to 1 — the characteristic subset of f.',
              'Injective: if f ≠ g, some input x has f(x) ≠ g(x), so x belongs to exactly one of the two subsets — different machines, different subsets.',
              'Surjective: to any subset T ⊆ S assign its characteristic function, χT(x) = 1 for x ∈ T and 0 otherwise — a genuine machine mapping back to T.',
              'Conclude for S = {a, b, c}: the machines are the 2³ = 8 of Figure F4, so the subsets are exactly 8 — |P(S)| = 2ⁿ at n = 3.',
              'List the roster: ∅ ↔ 000, {c} ↔ 001, {b} ↔ 010, {b, c} ↔ 011, {a} ↔ 100, {a, c} ↔ 101, {a, b} ↔ 110, {a, b, c} ↔ 111.',
              'Read the bridge: subsets ↔ bit strings ↔ machines — one census in three costumes; lesson 1.6 builds the power set on exactly this pairing and counts it at 2ⁿ for every n.',
            ],
            answer: 'f ↦ {x ∈ S : f(x) = 1} is a bijection — distinct machines give distinct subsets, and every subset has its characteristic function — so |P({a, b, c})| = 2³ = 8: the roster ∅, {c}, {b}, {b, c}, {a}, {a, c}, {a, b}, {a, b, c} paired with 000 through 111, the 1.6 bridge.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The two-set union law (inclusion-exclusion)',
      latex: '|A \\cup B| \\;=\\; |A| + |B| - |A \\cap B|',
      note: 'The book\u2019s first counting law, derived from the double-count honesty: a plus sign pays every element of both rosters, so the overlap collects two payments and the minus sign restores one. Witnesses: the 40-student census 22 + 18 − 9 = 31 at least one with 40 − 31 = 9 neither; the pinned pair 4 + 4 − 2 = 6 = |A ∪ B|. The audit habit — find what was paid twice, subtract it once — survives to the three-set law of chapter 4.',
    },
    {
      kind: 'formula',
      name: 'The symmetric difference\u2019s counting law',
      latex: '|A \\triangle B| \\;=\\; |A| + |B| - 2\\,|A \\cap B|',
      note: 'The union law\u2019s twin: △ is the union with the overlap deleted, so the refund is double. Witnesses: |A △ B| = 4 + 4 − 2·2 = 4 on A △ B = {1, 2, 5, 6}; the twin check 4 + 4 − 2 = 6 = |A ∪ B|. △ is the set XOR — 1.2\u2019s ⊕ read on sets — and its algebra (∅ identity, self-inverse, ∩ distributing over it) is the handle on chapter 8\u2019s Boolean door.',
    },
    {
      kind: 'formula',
      name: 'The arithmetic progression laws',
      latex: 'a_n = a_1 + (n - 1)\\,d, \\qquad S_n = \\frac{n}{2}\\,(\\text{first} + \\text{last})',
      note: 'Witness the pinned AP 3, 7, 11, …: a₁₀ = 3 + 9·4 = 39 and S₁₀ = 10·(3 + 39)/2 = 210 — five pairs at 42, the Gauss pairing that 1.1 banked at 1 + 2 + ⋯ + 100 = 5050. The full climb is Advanced Algebra\u2019s own ground: Arithmetic Progressions: the Constant Climb.',
    },
    {
      kind: 'formula',
      name: 'The geometric progression sum',
      latex: 'S_n = \\frac{a_1\\,(r^{\\,n} - 1)}{r - 1} \\quad (r \\neq 1)',
      note: 'Witness the doubling register: 1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1 — one short of the next power, always; and the r = 3 register 1 + 3 + 9 = 13 = (3³ − 1)/2. The infinite tail, when the ratio stays below 1 in size, is Geometric Progressions and the Infinite Tail\u2019s own ground.',
    },
    {
      kind: 'formula',
      name: 'The telescoping split',
      latex: '\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}, \\qquad \\sum_{k=1}^{n} \\frac{1}{k(k+1)} = 1 - \\frac{1}{n+1} = \\frac{n}{n+1}',
      note: 'Witness the k = 1 to 4 collapse: 1 − 1/5 = 4/5 = 0.8000000, with the split checked at the engine\u2019s own checkpoint k = 4: 1/20 = 1/4 − 1/5. The craft — find the split that cancels, keep the boundary terms, audit against brute addition — is Special Series and the Method of Differences\u2019 own.',
    },
    {
      kind: 'formula',
      name: 'The function census',
      latex: '\\#\\{f : A \\to B\\} = n^{\\,m} \\quad (n(A) = m,\\; n(B) = n)',
      note: 'The chain of choices: each of the m inputs independently picks one of the n targets. Witness: 2³ = 8 machines from {a, b, c} to {0, 1} — the bit strings 000 through 111 — while the pairing grid itself has 3 × 2 = 6 pairs and $2^{6} = 64$ relations. Lesson 1.5 grows the census into injections, surjections and bijections; lesson 1.6 pairs it with the power set |P(S)| = 2ⁿ.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'roster notation', def: 'The way of writing a set by listing its elements between braces, separated by commas: A = {1, 2, 3, 4}. Order and repetition are ignored — {4, 3, 2, 1} names the same set — because a set is determined by its MEMBERS alone. The roster is honest when the set is small and finished; membership is read off at a glance (3 ∈ A, 5 ∉ A), and the membership scan walks it one element at a time.' },
        { term: 'set-builder notation', def: 'The way of writing a set as {x ∈ U : P(x)} — the elements of a declared universe U that pass a predicate P. The builder is 1.2\u2019s logic at work: a domain clause and a predicate joined by AND, with membership decided by a truth value. Witness on the digits: {x ∈ U : x is even} = {0, 2, 4, 6, 8}; a predicate that fails everywhere returns ∅.' },
        { term: 'the empty set', def: 'The set ∅ with no elements at all: |∅| = 0 and no x satisfies x ∈ ∅. It is a subset of every set — ∅ ⊆ A vacuously, 1.2\u2019s empty-domain truth — and the neutral element of union (A ∪ ∅ = A) and of symmetric difference (A △ ∅ = A), the set reading of ⊕\u2019s identity.' },
        { term: 'the universal set', def: 'The set U, declared at the start of a discussion, containing every object under discussion — honest and local, never absolute. The complement Aᶜ = U − A is defined only against a declared universe, and changes when the universe changes: the complement of the evens among the digits is the five odds, among the integers every odd integer. NAME THE UNIVERSE FIRST — the standing law of this lesson.' },
        { term: 'subset and set equality', def: 'A ⊆ B when every element of A is an element of B; A = B when each is a subset of the other — equality by double inclusion, the test this book\u2019s proofs run from 1.4 onward. The empty set is a subset of everything, vacuously; a one-element witness (1 ∈ A, 1 ∉ B) settles A ⊆ B false; the deep study of equality (extensionality) is Set Theory\u2019s ground.' },
        { term: 'cardinality', def: 'For a finite set A, the count |A| of its elements — the census of the roster: |∅| = 0, |{1, 2, 3, 4}| = 4, and 10 for the digit universe. The cardinality laws are the counting laws: |A ∪ B| = |A| + |B| − |A ∩ B|, |A △ B| = |A| + |B| − 2|A ∩ B|, and the complement\u2019s |Aᶜ| = |U| − |A| — the pinned 10 − 4 = 6.' },
        { term: 'symmetric difference', def: 'A △ B = (A − B) ∪ (B − A), the elements belonging to exactly one of the two sets — the set XOR, 1.2\u2019s ⊕ read on membership. Pinned witness: A △ B = {1, 2, 5, 6} of size 4 = 4 + 4 − 2·2, with the twin check 4 + 4 − 2 = 6 = |A ∪ B|. Its algebra — A △ ∅ = A, A △ A = ∅, A △ U = Aᶜ, ∩ distributing over △ — is the handle on chapter 8\u2019s Boolean door.' },
        { term: 'inclusion-exclusion (two sets)', def: 'The counting law |A ∪ B| = |A| + |B| − |A ∩ B|, derived from a partition of the union into three disjoint pieces: the plus sign pays the overlap twice and the minus sign restores one payment. Pinned on the 40-student census: 22 + 18 − 9 = 31 at least one, 40 − 31 = 9 neither, the regions 13, 9, 9, 9. The three-set version is chapter 4\u2019s first workout.' },
        { term: 'the function census nᵐ', def: 'The number of functions from an m-element set to an n-element set: n × n × ⋯ × n (m factors) = nᵐ, counted by the chain of independent choices — each input picks its target. Pinned at the smallest honest witness: 2³ = 8 machines from {a, b, c} to {0, 1}, which ARE the eight three-bit strings 000 through 111 — the bridge lesson 1.6 crosses when it pairs subsets, strings and machines at 2ⁿ.' },
        { term: 'telescoping', def: 'The collapse of a sum whose terms split as differences bₖ − bₖ₊₁: consecutive terms cancel in pairs and only the ends survive. Pinned split: 1/(k(k+1)) = 1/k − 1/(k+1) — checked at k = 4: 1/20 = 1/4 − 1/5 — giving the k = 1 to 4 collapse 1 − 1/5 = 4/5 = 0.8000000, and n/(n+1) in general. The craft\u2019s home is Advanced Algebra\u2019s Special Series and the Method of Differences.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The fold declared sets, functions and sequences the workshop\u2019s three working objects — axiomatics left to Set Theory, the sequence ground credited to Advanced Algebra\u2019s banked lessons, recursion named forward to chapter 3. Reading and writing came first: the roster that lists and the builder that gates, membership as the single primitive, the empty set, the universe declared honest and local, and the subset clause with its vacuous truth. The algebra followed: union, intersection, difference, complement and the symmetric difference — each with its Thus-line on the pinned pair — with De Morgan verified element by element and the identity census tabled, all of it 1.2\u2019s connectives wearing braces, the Boolean door of chapter 8 named. Cardinality turned the algebra into counting: the union law derived from the double-count honesty, the 40-student census run to its 31, its 9 and its three 9-regions, the three-set version named forward to chapter 4, and the △ law priced beside its twin. The machines were recalled from Advanced Algebra and counted: 2³ = 8 functions from {a, b, c} to {0, 1}, the census that is a bit-string census and the 1.6 bridge; the membership scan closed the section as its one algorithm. The register ran the banked sums: 39 and 210 by the Gauss pairing, 2047 = 2¹¹ − 1 by the closed form, the index shift that keeps the terms, the telescoping collapse to 4/5 = 0.8000000, and the power sums 385 and 100. The exam shape priced the five costumes; the arc named 1.4, 1.5 and 1.6. Next lesson the proofs move: implication, contrapositive, contradiction — the tools turning on exactly this ground.',
    },

    /* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}
