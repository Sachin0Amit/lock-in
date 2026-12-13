import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm502 sameness-world hues per the master plan;   */
/* consts named dm502c / f502 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm502c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — class 0, structure strokes, the register
  teal: '#0d9488', // vivid teal — class 1, secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — class 2, accent, verdicts
  red: '#dc2626', // vivid red — warnings, the impossible overlap
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f502 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm502 SVG helpers (plain text only — no carets, minus is U+2212;   */
/* the halo variant strokes white BEHIND the glyph via paint-order)   */
/* ------------------------------------------------------------------ */
const dm502Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm502c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f502}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm502Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm502c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f502}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm502c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm502Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm502c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm502Dot = (x: number, y: number, color = dm502c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm502Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm502Badge = (
  x: number, y: number, s: string,
  fill = dm502c.panel, stroke = dm502c.teal, color = dm502c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm502Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm502Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm502Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm502c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm502Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm502Smooth = (
  pts: Array<[number, number]>, color = dm502c.green, w = 2.6, dash = '',
): string => {
  if (pts.length < 2) return ''
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm502Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the mod-3 clock on {0..11}: the twelve numbers     */
/* coloured by class, each class drawn as a square spanning the face  */
/* in 90-degree steps — the register: 3 classes × 4 members = 12      */
/* ------------------------------------------------------------------ */
const dm502F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm502Txt(380, 18, 'THE MOD-3 CLOCK ON {0, …, 11} — THREE CLASSES, ONE DIVISOR', 12.5, dm502c.ink, 'middle', '700'))
  const cx = 232, cy = 202, r = 116
  const px = (k: number): number => cx + r * Math.sin((k * Math.PI) / 6)
  const py = (k: number): number => cy - r * Math.cos((k * Math.PI) / 6)
  const cls = (k: number): string => [dm502c.green, dm502c.teal, dm502c.orange][k % 3]
  // the face
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${r + 24}" fill="${dm502c.paper}" stroke="${dm502c.sep}" stroke-width="1.8"/>`)
  // the three class-squares: each class spans the clock in 90-degree steps
  for (const c of [0, 1, 2]) {
    let d = ''
    for (let i = 0; i < 4; i++) {
      const k = c + 3 * i
      d += `${i === 0 ? 'M' : 'L'} ${px(k).toFixed(1)} ${py(k).toFixed(1)} `
    }
    parts.push(`<path d="${d}Z" fill="none" stroke="${cls(c)}" stroke-width="2.4" stroke-opacity="0.85"/>`)
  }
  // the twelve hour chips
  for (let k = 0; k < 12; k++) {
    const x = px(k), y = py(k)
    parts.push(dm502Rect(x - 15, y - 14, 30, 28, 8, dm502c.white, 1, cls(k), 2.2))
    parts.push(dm502Txt(x, y + 5, `${k}`, 12.5, dm502c.ink, 'middle', '700'))
  }
  // the hub
  parts.push(dm502Dot(cx, cy - 26, dm502c.ink, 4))
  parts.push(dm502Txt(cx, cy - 8, 'congruence', 10, dm502c.tealInk, 'middle', '600'))
  parts.push(dm502Txt(cx, cy + 10, 'mod 3', 12, dm502c.tealInk, 'middle', '700'))
  // the register panel
  parts.push(dm502Rect(452, 46, 282, 240, 10, dm502c.panel, 0.5, dm502c.sep, 1.6))
  parts.push(dm502Txt(593, 68, 'THE CLASS REGISTER', 10.5, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Line(470, 88, 474, 88, dm502c.green, 6))
  parts.push(dm502Txt(486, 92, '[0] = {0, 3, 6, 9} — remainder 0', 10.5, dm502c.ink, 'start', '600'))
  parts.push(dm502Line(470, 124, 474, 124, dm502c.teal, 6))
  parts.push(dm502Txt(486, 128, '[1] = {1, 4, 7, 10} — remainder 1', 10.5, dm502c.ink, 'start', '600'))
  parts.push(dm502Line(470, 160, 474, 160, dm502c.orange, 6))
  parts.push(dm502Txt(486, 164, '[2] = {2, 5, 8, 11} — remainder 2', 10.5, dm502c.ink, 'start', '600'))
  parts.push(dm502Badge(593, 202, 'THE QUOTIENT SET CARRIES 3 CLASSES', dm502c.white, dm502c.orange, dm502c.orange, 9))
  parts.push(dm502Txt(593, 240, '3 classes × 4 members = 12 elements', 10.5, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Txt(593, 262, 'the divisor decides: every class is a hop of 3', 9.5, dm502c.tealInk, 'middle'))
  // the strip
  parts.push(dm502Rect(26, 356, 708, 30, 8, dm502c.panel2, 0.9, dm502c.amber, 1.8))
  parts.push(dm502Txt(380, 376, 'the three classes are disjoint and exhaustive — every element of {0, …, 11} sits in exactly one class: they partition the ground', 10, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(380, 406, 'read the squares: each class spans the clock in 90-degree steps — 0, 3, 6, 9 the green square; 1, 4, 7, 10 the teal; 2, 5, 8, 11 the orange — one turn of the divisor, one member', 10.5, dm502c.ink, 'middle'))
  parts.push(dm502Txt(380, 424, 'the class of 7 is the teal square: [7] = {1, 4, 7, 10}, and 7 shares it with 1, 4 and 10 — same remainder, same box', 10.5, dm502c.tealInk, 'middle'))
  return dm502Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the class machine: classes as boxes that either    */
/* coincide ([7] = [1], witness 7 ~ 1) or miss entirely — there is     */
/* no third picture                                                    */
/* ------------------------------------------------------------------ */
const dm502F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm502Txt(380, 18, 'THE CLASS MACHINE — TWO BOXES EITHER COINCIDE OR MISS', 12.5, dm502c.ink, 'middle', '700'))
  const chip = (x: number, y: number, s: string, color: string, w = 30): string =>
    dm502Rect(x - w / 2, y - 14, w, 28, 8, dm502c.white, 1, color, 2) +
    dm502Txt(x, y + 5, s, 12, dm502c.ink, 'middle', '700')
  // left panel — the coincide case
  parts.push(dm502Rect(26, 40, 350, 246, 10, dm502c.panel, 0.5, dm502c.sep, 1.6))
  parts.push(dm502Txt(201, 62, 'THE COINCIDE CASE — 7 ~ 1', 10.5, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Rect(101, 108, 200, 76, 10, dm502c.white, 1, dm502c.teal, 2.6))
  parts.push(chip(140, 146, '1', dm502c.teal))
  parts.push(chip(180, 146, '4', dm502c.teal))
  parts.push(chip(220, 146, '7', dm502c.teal))
  parts.push(chip(262, 146, '10', dm502c.teal, 34))
  parts.push(dm502Badge(140, 88, 'THE BOX [7]', dm502c.panel, dm502c.teal, dm502c.tealInk, 9))
  parts.push(dm502Badge(262, 88, 'THE BOX [1]', dm502c.panel, dm502c.teal, dm502c.tealInk, 9))
  parts.push(dm502Arrow(140, 102, 160, 122, dm502c.teal, 2))
  parts.push(dm502Arrow(262, 102, 242, 122, dm502c.teal, 2))
  parts.push(dm502Txt(201, 212, '7 ~ 1 — both leave remainder 1', 10.5, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(201, 234, 'so [7] = [1] = {1, 4, 7, 10}: ONE box, two names', 10.5, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Txt(201, 258, 'any member can name the class — 1, 4, 7, 10 are all representatives', 9.5, dm502c.mid, 'middle', '600'))
  // right panel — the miss case
  parts.push(dm502Rect(384, 40, 350, 246, 10, dm502c.panel, 0.35, dm502c.sep, 1.6))
  parts.push(dm502Txt(559, 62, 'THE MISS CASE — [1] AGAINST [2]', 10.5, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Rect(398, 118, 154, 56, 10, dm502c.white, 1, dm502c.teal, 2.4))
  parts.push(chip(424, 146, '1', dm502c.teal, 26))
  parts.push(chip(458, 146, '4', dm502c.teal, 26))
  parts.push(chip(492, 146, '7', dm502c.teal, 26))
  parts.push(chip(526, 146, '10', dm502c.teal, 30))
  parts.push(dm502Rect(566, 118, 154, 56, 10, dm502c.white, 1, dm502c.orange, 2.4))
  parts.push(chip(592, 146, '2', dm502c.orange, 26))
  parts.push(chip(626, 146, '5', dm502c.orange, 26))
  parts.push(chip(660, 146, '8', dm502c.orange, 26))
  parts.push(chip(694, 146, '11', dm502c.orange, 30))
  parts.push(dm502Line(552, 146, 566, 146, dm502c.red, 2.2, '5,4'))
  parts.push(dm502Line(556, 138, 562, 154, dm502c.red, 2.2))
  parts.push(dm502Line(562, 138, 556, 154, dm502c.red, 2.2))
  parts.push(dm502Txt(559, 198, '[1] ∩ [2] = ∅ — NO shared element', 10.5, dm502c.red, 'middle', '700'))
  parts.push(dm502Txt(559, 222, '1 ~ 4 (both remainder 1) but 1 ~ 2 fails: remainders differ', 9.5, dm502c.ink, 'middle'))
  parts.push(dm502Txt(559, 246, 'different remainder — different box, no overlap at all', 9.5, dm502c.tealInk, 'middle'))
  // the strip
  parts.push(dm502Rect(26, 298, 708, 30, 8, dm502c.panel2, 0.9, dm502c.amber, 1.8))
  parts.push(dm502Txt(380, 318, 'THE CLASS THEOREM: [a] = [b] iff a ~ b — and two classes are EQUAL or DISJOINT: a shared element x would force a ~ x ~ b and merge the boxes', 10, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(380, 348, 'there is no third picture: partial overlap is impossible — the definition law (reflexive AND symmetric AND transitive) is exactly what forbids it', 10.5, dm502c.ink, 'middle'))
  return dm502Svg(760, 366, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the partition census of a 3-set: all five          */
/* partitions drawn as block enclosures — Bell(3) = 5                  */
/* ------------------------------------------------------------------ */
const dm502F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm502Txt(380, 18, 'THE PARTITION CENSUS OF {a, b, c} — ALL FIVE, Bell(3) = 5', 12.5, dm502c.ink, 'middle', '700'))
  const blocks: string[][][] = [
    [['a', 'b', 'c']],
    [['a', 'b'], ['c']],
    [['a', 'c'], ['b']],
    [['b', 'c'], ['a']],
    [['a'], ['b'], ['c']],
  ]
  const names = [
    '{a, b, c}',
    '{a, b} + {c}',
    '{a, c} + {b}',
    '{b, c} + {a}',
    '{a} + {b} + {c}',
  ]
  const sub = [
    'one block of three',
    'a pair and a single',
    'a pair and a single',
    'a pair and a single',
    'three singletons',
  ]
  const slotX = (p: number, j: number): number => p + 33 + j * 34
  for (let i = 0; i < 5; i++) {
    const p = 26 + i * 144
    parts.push(dm502Rect(p, 36, 134, 176, 10, i === 4 ? dm502c.panel2 : dm502c.panel, i === 4 ? 0.7 : 0.45, dm502c.sep, 1.6))
    parts.push(dm502Txt(p + 67, 58, `P${i + 1}`, 10.5, dm502c.tealInk, 'middle', '700'))
    for (const block of blocks[i]) {
      const js = block.map((ch) => 'abc'.indexOf(ch))
      const x0 = slotX(p, Math.min(...js)) - 17
      const x1 = slotX(p, Math.max(...js)) + 17
      parts.push(dm502Rect(x0, 92, x1 - x0, 46, 9, dm502c.white, 1, dm502c.green, 2))
    }
    for (let j = 0; j < 3; j++) {
      const x = slotX(p, j)
      parts.push(dm502Rect(x - 13, 100, 26, 30, 8, dm502c.white, 1, dm502c.teal, 1.8))
      parts.push(dm502Txt(x, 120, 'abc'[j], 12, dm502c.ink, 'middle', '700'))
    }
    parts.push(dm502Txt(p + 67, 164, names[i], 10.5, dm502c.ink, 'middle', '700'))
    parts.push(dm502Txt(p + 67, 186, sub[i], 9, dm502c.mid, 'middle', '600'))
  }
  parts.push(dm502Badge(380, 248, 'Bell(3) = 5 — AND A 4-SET CARRIES Bell(4) = 15', dm502c.white, dm502c.orange, dm502c.orange, 10))
  parts.push(dm502Rect(26, 272, 708, 30, 8, dm502c.panel2, 0.9, dm502c.amber, 1.8))
  parts.push(dm502Txt(380, 292, 'a partition splits the ground into nonempty blocks — disjoint and exhaustive: every element in exactly one block', 10, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(380, 322, 'count them: 1 all-together + 3 pair-plus-single + 1 all-singletons = 5 — and each of the five is an equivalence relation in disguise', 10.5, dm502c.ink, 'middle'))
  parts.push(dm502Txt(380, 340, 'every partition IS an equivalence relation (same block), and every equivalence relation IS a partition (the classes) — one census, two readings', 10.5, dm502c.tealInk, 'middle'))
  return dm502Svg(760, 356, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the fraction classes: 1/2, 2/4, 3/6 in one class,   */
/* the crosswise law ad = bc checked twice and chained — one rational, */
/* many fractions; the rival class two thirds drawn against it         */
/* ------------------------------------------------------------------ */
const dm502F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm502Txt(380, 18, 'THE FRACTION CLASSES — (a, b) ~ (c, d) IFF ad = bc', 12.5, dm502c.ink, 'middle', '700'))
  // left panel — the class of one half, and its rival
  parts.push(dm502Rect(26, 40, 372, 214, 10, dm502c.panel, 0.5, dm502c.sep, 1.6))
  parts.push(dm502Txt(212, 62, 'CLASSES ON THE GROUND OF FRACTION-PAIRS', 10.5, dm502c.tealInk, 'middle', '700'))
  const frac = (x: number, y: number, s: string, color: string, hot: boolean): string =>
    dm502Rect(x - 26, y - 17, 52, 34, 8, hot ? dm502c.panel2 : dm502c.white, 1, color, hot ? 2.4 : 1.8) +
    dm502Txt(x, y + 4.5, s, 12.5, dm502c.ink, 'middle', '700')
  // the class of one half
  parts.push(dm502Rect(48, 82, 330, 52, 10, dm502c.white, 1, dm502c.teal, 2.2))
  parts.push(frac(96, 108, '1/2', dm502c.teal, true))
  parts.push(frac(162, 108, '2/4', dm502c.teal, false))
  parts.push(frac(228, 108, '3/6', dm502c.teal, false))
  parts.push(frac(294, 108, '4/8', dm502c.teal, false))
  parts.push(dm502Smooth([[96, 132], [162, 140], [228, 132], [294, 140]], dm502c.teal, 1.6, '4,4'))
  parts.push(dm502Txt(212, 160, '[(1, 2)] — ONE CLASS: THE RATIONAL ONE HALF', 10.5, dm502c.tealInk, 'middle', '700'))
  // the rival class
  parts.push(dm502Rect(48, 172, 240, 52, 10, dm502c.white, 1, dm502c.orange, 2.2))
  parts.push(frac(110, 198, '2/3', dm502c.orange, true))
  parts.push(frac(176, 198, '4/6', dm502c.orange, false))
  parts.push(dm502Txt(246, 192, '[(2, 3)]', 10.5, dm502c.orange, 'middle', '700'))
  parts.push(dm502Txt(246, 210, 'TWO THIRDS', 9, dm502c.orange, 'middle', '700'))
  parts.push(dm502Txt(212, 242, 'two classes, two rationals — the classes never overlap', 9.5, dm502c.mid, 'middle', '600'))
  // right panel — the checks
  parts.push(dm502Rect(412, 40, 322, 214, 10, dm502c.panel, 0.35, dm502c.sep, 1.6))
  parts.push(dm502Txt(573, 62, 'THE CROSSWISE CHECKS — ad = bc', 10.5, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Txt(573, 94, '(1, 2) ~ (2, 4): 1·4 = 2·2 = 4 ✓', 11, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(573, 122, '(2, 4) ~ (3, 6): 2·6 = 3·4 = 12 ✓', 11, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(573, 150, 'transitivity: 1·6 = 2·3 = 6 ✓', 10.5, dm502c.green, 'middle', '700'))
  parts.push(dm502Line(436, 164, 710, 164, dm502c.sep, 1.4))
  parts.push(dm502Txt(573, 190, 'the control: 1/2 against 2/3', 10.5, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(573, 212, '1·3 = 3 but 2·2 = 4 — NOT equivalent', 10.5, dm502c.red, 'middle', '700'))
  parts.push(dm502Badge(573, 238, 'ONE RATIONAL, MANY FRACTIONS', dm502c.white, dm502c.orange, dm502c.orange, 9))
  // the strip + footnotes
  parts.push(dm502Rect(26, 272, 708, 30, 8, dm502c.panel2, 0.9, dm502c.amber, 1.8))
  parts.push(dm502Txt(380, 292, 'the rationals ARE the classes: reduce or expand a fraction — change the representative, never the class', 10, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(380, 322, 'addition is the one operation that crosses classes — the common-denominator detour visits classes both summands can reach', 10.5, dm502c.ink, 'middle'))
  parts.push(dm502Txt(380, 340, 'Foundation Mathematics taught the moves; the equivalence law is what makes them legal — every move rides the class theorem', 10.5, dm502c.tealInk, 'middle'))
  return dm502Svg(760, 356, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the disjointness picture: the three classes tile    */
/* {0..11} without overlap; two mini-Venns for the only two legal      */
/* pictures, and the forbidden third crossed out                      */
/* ------------------------------------------------------------------ */
const dm502F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm502Txt(380, 18, 'DISJOINT AND EXHAUSTIVE — THE CLASSES TILE THE GROUND, NO OVERLAP', 12.5, dm502c.ink, 'middle', '700'))
  // the ground bar
  parts.push(dm502Rect(26, 36, 708, 32, 8, dm502c.panel2, 0.9, dm502c.amber, 1.8))
  parts.push(dm502Txt(380, 57, 'THE GROUND: A = {0, …, 11} — TWELVE ELEMENTS, ONE DIVISOR', 10.5, dm502c.ink, 'middle', '700'))
  // the three class boxes
  const box = (x: number, members: number[], color: string, label: string): void => {
    parts.push(dm502Rect(x, 80, 232, 66, 10, dm502c.white, 1, color, 2.2))
    for (let i = 0; i < 4; i++) {
      parts.push(dm502Rect(x + 34 + i * 56 - 13, 100, 26, 26, 7, dm502c.white, 1, color, 1.8))
      parts.push(dm502Txt(x + 34 + i * 56, 118, `${members[i]}`, 11.5, dm502c.ink, 'middle', '700'))
    }
    parts.push(dm502Txt(x + 116, 164, label, 10, dm502c.tealInk, 'middle', '700'))
  }
  box(26, [0, 3, 6, 9], dm502c.green, '[0] = {0, 3, 6, 9}')
  box(264, [1, 4, 7, 10], dm502c.teal, '[1] = {1, 4, 7, 10}')
  box(502, [2, 5, 8, 11], dm502c.orange, '[2] = {2, 5, 8, 11}')
  // the three mini-Venns: the two legal pictures and the forbidden third
  parts.push(dm502Txt(150, 206, 'THE ONLY TWO PICTURES', 10.5, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Txt(610, 206, '— AND THE FORBIDDEN THIRD', 10.5, dm502c.tealInk, 'middle', '700'))
  // equal
  parts.push(`<circle cx="150" cy="244" r="30" fill="${dm502c.faint}" fill-opacity="0.5" stroke="${dm502c.green}" stroke-width="2.4"/>`)
  parts.push(`<circle cx="150" cy="244" r="25" fill="none" stroke="${dm502c.teal}" stroke-width="2.4" stroke-dasharray="4,3"/>`)
  parts.push(dm502Txt(150, 248, 'same', 9.5, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(150, 292, 'EQUAL: [1] = [4]', 10, dm502c.green, 'middle', '700'))
  // disjoint
  parts.push(`<circle cx="356" cy="244" r="24" fill="${dm502c.faint}" fill-opacity="0.5" stroke="${dm502c.green}" stroke-width="2.4"/>`)
  parts.push(`<circle cx="404" cy="244" r="24" fill="${dm502c.faint}" fill-opacity="0.5" stroke="${dm502c.teal}" stroke-width="2.4"/>`)
  parts.push(dm502Txt(380, 292, 'DISJOINT: [1] ∩ [2] = ∅', 10, dm502c.green, 'middle', '700'))
  // the forbidden partial overlap
  parts.push(`<circle cx="598" cy="244" r="26" fill="${dm502c.faint}" fill-opacity="0.4" stroke="${dm502c.green}" stroke-width="2.4"/>`)
  parts.push(`<circle cx="622" cy="244" r="26" fill="${dm502c.faint}" fill-opacity="0.4" stroke="${dm502c.teal}" stroke-width="2.4"/>`)
  parts.push(dm502Line(576, 226, 644, 262, dm502c.red, 2.4))
  parts.push(dm502Line(644, 226, 576, 262, dm502c.red, 2.4))
  parts.push(dm502Txt(610, 292, 'IMPOSSIBLE — NO THIRD PICTURE', 10, dm502c.red, 'middle', '700'))
  // the strip
  parts.push(dm502Rect(26, 306, 708, 30, 8, dm502c.panel2, 0.9, dm502c.amber, 1.8))
  parts.push(dm502Txt(380, 326, 'DISJOINT (no element in two classes) AND EXHAUSTIVE (every element in at least one) — together: every element in EXACTLY one class: the partition', 10, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(380, 356, 'the forbidden third is the definition law at work: an overlap x would give a ~ x ~ b, transitivity would give a ~ b, and the two classes would merge — overlap destroys itself', 10.5, dm502c.ink, 'middle'))
  return dm502Svg(760, 372, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the quotient map π : A → A/~: the twelve elements  */
/* stacked by class on the left, three class-nodes on the right,       */
/* π(7) = [1] highlighted                                              */
/* ------------------------------------------------------------------ */
const dm502F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm502Txt(380, 18, 'THE QUOTIENT MAP π : A → A/~ — TWELVE ELEMENTS IN, THREE CLASSES OUT', 12.5, dm502c.ink, 'middle', '700'))
  const rows: Array<[number[], string, string, string]> = [
    [[0, 3, 6, 9], dm502c.green, '[0]', 'π(0) = π(3) = π(6) = π(9) = [0]'],
    [[1, 4, 7, 10], dm502c.teal, '[1]', 'π(7) = [1] — every member lands in the one class'],
    [[2, 5, 8, 11], dm502c.orange, '[2]', 'π(2) = π(5) = π(8) = π(11) = [2]'],
  ]
  const ys = [96, 176, 256]
  parts.push(dm502Txt(38, 176, 'A', 15, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(38, 196, '{0…11}', 8.5, dm502c.mid, 'middle', '600'))
  for (let r = 0; r < 3; r++) {
    const [members, color, cls, lab] = rows[r]
    const y = ys[r]
    for (let i = 0; i < 4; i++) {
      const x = 84 + i * 62
      parts.push(dm502Rect(x - 14, y - 14, 28, 28, 8, dm502c.white, 1, color, 1.8))
      parts.push(dm502Txt(x, y + 5, `${members[i]}`, 11.5, dm502c.ink, 'middle', '700'))
    }
    parts.push(dm502Arrow(338, y, 462, y, color, 2.4))
    parts.push(dm502Rect(468, y - 20, 84, 40, 10, r === 1 ? dm502c.panel2 : dm502c.white, 1, color, r === 1 ? 2.6 : 2))
    parts.push(dm502Txt(510, y + 5, cls, 13.5, dm502c.ink, 'middle', '700'))
    if (r === 1) {
      parts.push(dm502Halo(400, y - 36, lab, 9.5, dm502c.teal, 'middle', '700'))
    } else {
      parts.push(dm502Txt(400, y - 36, lab, 9.5, color, 'middle', '600'))
    }
  }
  // the quotient label
  parts.push(dm502Txt(648, 148, 'A/~', 15, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(648, 168, 'THE QUOTIENT SET', 9, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Txt(648, 186, 'carries 3 classes', 9, dm502c.tealInk, 'middle', '600'))
  parts.push(dm502Badge(648, 224, 'CLASSES = POINTS', dm502c.white, dm502c.green, dm502c.green, 8.5))
  // the strip + footnotes
  parts.push(dm502Rect(26, 296, 708, 30, 8, dm502c.panel2, 0.9, dm502c.amber, 1.8))
  parts.push(dm502Txt(380, 316, 'π(a) = [a] — the quotient map: every element lands in EXACTLY ONE class, which is precisely the statement that the classes partition A', 10, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(380, 346, 'well-defined because the classes are disjoint (no element lands twice) and exhaustive (every element lands) — the function property and the partition property are one law in two grammars', 10.5, dm502c.ink, 'middle'))
  parts.push(dm502Txt(380, 364, 'the kernel of π is ~ itself: π(a) = π(b) iff a ~ b — every equivalence relation is the kernel of its own quotient map', 10.5, dm502c.tealInk, 'middle'))
  return dm502Svg(760, 378, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the bridge: an equivalence relation (left) and a    */
/* partition (right), the forward arrow TAKE THE CLASSES and the        */
/* backward arrow SAME BLOCK — mutually inverse, a bijection           */
/* ------------------------------------------------------------------ */
const dm502F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm502Txt(380, 18, 'THE BRIDGE — EQUIVALENCE RELATIONS AND PARTITIONS ARE ONE SUBJECT', 12.5, dm502c.ink, 'middle', '700'))
  // left box — the relation
  parts.push(dm502Rect(26, 42, 300, 104, 10, dm502c.panel, 0.55, dm502c.green, 2.2))
  parts.push(dm502Txt(176, 68, 'AN EQUIVALENCE RELATION ~ ON A', 11.5, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(176, 92, 'reflexive AND symmetric AND transitive', 10.5, dm502c.tealInk, 'middle', '600'))
  parts.push(dm502Txt(176, 116, 'a decree of sameness', 9.5, dm502c.mid, 'middle', '600'))
  // right box — the partition
  parts.push(dm502Rect(434, 42, 300, 104, 10, dm502c.panel, 0.4, dm502c.orange, 2.2))
  parts.push(dm502Txt(584, 68, 'A PARTITION OF A', 11.5, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(584, 92, 'nonempty blocks, disjoint and exhaustive', 10.5, dm502c.tealInk, 'middle', '600'))
  parts.push(dm502Txt(584, 116, 'a tiling of the ground', 9.5, dm502c.mid, 'middle', '600'))
  // the forward arrow — take the classes
  parts.push(dm502Arrow(336, 74, 424, 74, dm502c.green, 2.4))
  parts.push(dm502Halo(380, 56, 'TAKE THE CLASSES [a]', 9.5, dm502c.green, 'middle', '700'))
  // the backward arrow — same block
  parts.push(dm502Arrow(424, 118, 336, 118, dm502c.orange, 2.4))
  parts.push(dm502Halo(380, 138, 'SAME BLOCK', 9.5, dm502c.orange, 'middle', '700'))
  parts.push(dm502Txt(380, 158, 'a ~ b iff one block holds both', 9.5, dm502c.orange, 'middle', '600'))
  // the witnesses
  parts.push(dm502Rect(26, 172, 300, 116, 10, dm502c.panel, 0.9, dm502c.sep, 1.6))
  parts.push(dm502Txt(176, 194, 'THE FORWARD WITNESS — MOD 3 ON {0, …, 11}', 10, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Txt(176, 218, 'the decree builds the tiling:', 10.5, dm502c.ink, 'middle', '600'))
  parts.push(dm502Txt(176, 242, '{0, 3, 6, 9} + {1, 4, 7, 10} + {2, 5, 8, 11}', 10.5, dm502c.green, 'middle', '700'))
  parts.push(dm502Txt(176, 266, 'three classes — disjoint and exhaustive', 9.5, dm502c.ink, 'middle'))
  parts.push(dm502Rect(434, 172, 300, 116, 10, dm502c.panel2, 0.9, dm502c.sep, 1.6))
  parts.push(dm502Txt(584, 194, 'THE BACKWARD WITNESS — BLOCKS {a, b}, {c}', 10, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Txt(584, 218, 'the tiling names the decree:', 10.5, dm502c.ink, 'middle', '600'))
  parts.push(dm502Txt(584, 242, 'a ~ b, b ~ a · each with itself', 10.5, dm502c.orange, 'middle', '700'))
  parts.push(dm502Txt(584, 266, 'same-block on {a, b, c} — P2 of Figure F3', 9.5, dm502c.ink, 'middle'))
  // the bijection badge + footnotes
  parts.push(dm502Badge(380, 312, 'MUTUALLY INVERSE — A BIJECTION', dm502c.white, dm502c.red, dm502c.red, 9.5))
  parts.push(dm502Txt(380, 346, 'equivalence relations on a 3-set: Bell(3) = 5 of them — exactly as many as the partitions; the bijection is a counting theorem in disguise', 10.5, dm502c.ink, 'middle'))
  parts.push(dm502Txt(380, 364, 'the two machines undo each other: the classes of same-block are the blocks; the blocks of the classes are the classes — no loss either way', 10.5, dm502c.tealInk, 'middle'))
  return dm502Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the Bell register, drawn as a table-figure:         */
/* B(1)..B(5) = 1, 2, 5, 15, 52 with the recurrence panel that          */
/* climbs the register                                                 */
/* ------------------------------------------------------------------ */
const dm502F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm502Txt(380, 18, 'THE BELL REGISTER — THE PARTITION CENSUS 1, 2, 5, 15, 52', 12.5, dm502c.ink, 'middle', '700'))
  // the register table
  parts.push(dm502Rect(26, 38, 470, 250, 10, dm502c.panel, 0.45, dm502c.sep, 1.6))
  parts.push(dm502Txt(48, 62, 'n', 11, dm502c.tealInk, 'start', '700'))
  parts.push(dm502Txt(90, 62, 'the set', 11, dm502c.tealInk, 'start', '700'))
  parts.push(dm502Txt(300, 62, 'Bell(n)', 11, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Txt(340, 62, 'the reading', 11, dm502c.tealInk, 'start', '700'))
  parts.push(dm502Line(40, 72, 482, 72, dm502c.sep, 1.4))
  const rowsA: Array<[string, string, string, string, boolean]> = [
    ['1', 'a 1-set', '1', 'one block only', false],
    ['2', 'a 2-set', '2', 'together or apart', false],
    ['3', 'a 3-set', '5', 'the five of Figure F3', true],
    ['4', 'a 4-set', '15', '1 + 7 + 6 + 1 — exam row', true],
    ['5', 'a 5-set', '52', '1 + 15 + 25 + 10 + 1', false],
  ]
  for (let i = 0; i < rowsA.length; i++) {
    const y = 98 + i * 38
    const [n, s, b, read, hot] = rowsA[i]
    parts.push(dm502Txt(48, y, n, 12, dm502c.ink, 'start', '700'))
    parts.push(dm502Txt(90, y, s, 11, dm502c.ink, 'start', '600'))
    parts.push(dm502Rect(280, y - 15, 40, 24, 7, hot ? dm502c.panel2 : dm502c.white, 1, hot ? dm502c.orange : dm502c.green, hot ? 2 : 1.6))
    parts.push(dm502Txt(300, y, b, 12, dm502c.ink, 'middle', '700'))
    parts.push(dm502Txt(340, y, read, 9.5, hot ? dm502c.orange : dm502c.tealInk, 'start', '600'))
  }
  // the recurrence panel
  parts.push(dm502Rect(510, 38, 224, 250, 10, dm502c.panel, 0.55, dm502c.sep, 1.6))
  parts.push(dm502Txt(622, 62, 'THE RECURRENCE', 10.5, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Txt(622, 86, 'B(n + 1) = Σ C(n, k) · B(k)', 11, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(622, 108, 'split on the block-mates of', 9.5, dm502c.ink, 'middle'))
  parts.push(dm502Txt(622, 122, 'one fixed element', 9.5, dm502c.ink, 'middle'))
  parts.push(dm502Txt(622, 150, 'B(4) = 1 + 3·1 + 3·2 + 1·5', 10.5, dm502c.green, 'middle', '700'))
  parts.push(dm502Txt(622, 170, '= 1 + 3 + 6 + 5 = 15 ✓', 10.5, dm502c.green, 'middle', '700'))
  parts.push(dm502Txt(622, 198, 'B(5) = 1 + 4 + 12 + 20 + 15', 10.5, dm502c.orange, 'middle', '700'))
  parts.push(dm502Txt(622, 218, '= 52 ✓', 10.5, dm502c.orange, 'middle', '700'))
  parts.push(dm502Txt(622, 246, 'B(0) = 1 seeds the climb', 9.5, dm502c.mid, 'middle', '600'))
  // the strip
  parts.push(dm502Rect(26, 300, 708, 30, 8, dm502c.panel2, 0.9, dm502c.amber, 1.8))
  parts.push(dm502Txt(380, 320, 'the register: B(0) = 1, B(1) = 1, B(2) = 2, B(3) = 5, B(4) = 15, B(5) = 52 — know 5 and 15 cold; the recurrence recovers the rest', 10, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(380, 350, 'the growth outruns the subset census at n = 5: 52 partitions of a 5-set against 32 subsets — partitions are families of blocks, and families multiply', 10.5, dm502c.ink, 'middle'))
  parts.push(dm502Txt(380, 368, 'the Stirling register S(n, k) — the partitions into exactly k blocks — decomposes every Bell number: the register’s anatomy', 10.5, dm502c.tealInk, 'middle'))
  return dm502Svg(760, 382, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a class computed from a new modulus:            */
/* congruence mod 4 on {0..11} — four classes of three, [7] = {3,7,11}  */
/* ------------------------------------------------------------------ */
const dm502S1 = (): string => {
  const parts: string[] = []
  parts.push(dm502Txt(380, 18, 'S1 — A NEW MODULUS RUN COLD: CONGRUENCE MOD 4 ON {0, …, 11}', 12.5, dm502c.ink, 'middle', '700'))
  const box = (x: number, y: number, members: number[], color: string, rem: string, hot: boolean): void => {
    parts.push(dm502Rect(x, y, 350, 86, 10, hot ? dm502c.panel2 : dm502c.panel, hot ? 0.9 : 0.5, hot ? dm502c.orange : dm502c.sep, 1.8))
    for (let i = 0; i < 3; i++) {
      parts.push(dm502Rect(x + 30 + i * 52 - 13, y + 22, 26, 26, 7, dm502c.white, 1, color, 1.8))
      parts.push(dm502Txt(x + 30 + i * 52, y + 40, `${members[i]}`, 11.5, dm502c.ink, 'middle', '700'))
    }
    parts.push(dm502Txt(x + 210, y + 36, `[${members[0]}] = {${members.join(', ')}}`, 10.5, dm502c.ink, 'start', '700'))
    parts.push(dm502Txt(x + 210, y + 58, rem, 9.5, hot ? dm502c.orange : dm502c.tealInk, 'start', '600'))
  }
  box(26, 40, [0, 4, 8], dm502c.green, 'remainder 0 — the multiples of 4', false)
  box(384, 40, [1, 5, 9], dm502c.teal, 'remainder 1', false)
  box(26, 142, [2, 6, 10], dm502c.amber, 'remainder 2', false)
  box(384, 142, [3, 7, 11], dm502c.orange, 'remainder 3 — and [7] = {3, 7, 11}', true)
  parts.push(dm502Badge(380, 264, '4 CLASSES × 3 MEMBERS = 12 — THE QUOTIENT CARRIES 4 CLASSES', dm502c.white, dm502c.orange, dm502c.orange, 9.5))
  parts.push(dm502Txt(380, 298, 'the divisor decides the census: mod 3 gave 3 classes of 4; mod 4 gives 4 of 3 — and [7] moves house from the remainder-1 box to the remainder-3 box', 10.5, dm502c.ink, 'middle'))
  parts.push(dm502Txt(380, 316, 'the audit needs no re-running: the three-line proof of section one never mentioned WHICH modulus it was using', 10.5, dm502c.tealInk, 'middle'))
  return dm502Svg(760, 332, 'A class computed from a new modulus: congruence mod 4 on the ground zero to eleven, four classes of three members each', 'A solution figure with four class boxes: the multiples of four, then the remainder one, two and three families, each listing its three members. The remainder-three box is highlighted as the class of seven. A badge states four classes times three members equals twelve, and footnotes compare with the mod-3 census of the lesson.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a partition counted: the Stirling register      */
/* for a 4-set, 1 + 7 + 6 + 1 = 15 = Bell(4)                           */
/* ------------------------------------------------------------------ */
const dm502S2 = (): string => {
  const parts: string[] = []
  parts.push(dm502Txt(380, 18, 'S2 — BELL(4) COUNTED: THE STIRLING REGISTER 1 + 7 + 6 + 1 = 15', 12.5, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(380, 44, 'split the partitions of {a, b, c, d} by BLOCK COUNT — the register the sum runs down', 10.5, dm502c.tealInk, 'middle', '600'))
  const rowsB: Array<[string, string, string, string]> = [
    ['k = 1', 'one block of four — everybody together', 'S(4, 1) = 1', dm502c.green],
    ['k = 2', 'four 3+1 splits + three 2+2 splits = 4 + 3', 'S(4, 2) = 7', dm502c.teal],
    ['k = 3', 'one pair plus two singles — choose the pair: C(4,2) = 6', 'S(4, 3) = 6', dm502c.amber],
    ['k = 4', 'all singletons — one way only', 'S(4, 4) = 1', dm502c.orange],
  ]
  const rowy = [86, 132, 178, 224]
  for (let i = 0; i < 4; i++) {
    const [k, what, n, color] = rowsB[i]
    const y = rowy[i]
    parts.push(dm502Rect(26, y - 22, 708, 36, 8, dm502c.panel, 0.45, dm502c.sep, 1.4))
    parts.push(dm502Txt(70, y, k, 11, dm502c.ink, 'middle', '700'))
    parts.push(dm502Txt(104, y, what, 10.5, dm502c.ink, 'start', '600'))
    parts.push(dm502Rect(596, y - 14, 96, 28, 7, dm502c.white, 1, color, 2))
    parts.push(dm502Txt(644, y + 4, n, 9.5, dm502c.ink, 'middle', '700'))
  }
  // the sum strip
  parts.push(dm502Rect(26, 244, 708, 30, 8, dm502c.panel2, 0.95, dm502c.amber, 1.8))
  parts.push(dm502Txt(380, 264, '1 + 7 + 6 + 1 = 15 = Bell(4) — the register the exam asks for, built from block counts', 10.5, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(380, 294, 'the same register counts the equivalence relations on a 4-set — the bijection of the bridge turns partition counts into relation counts for free', 10.5, dm502c.ink, 'middle'))
  return dm502Svg(760, 312, 'A partition counted: the Stirling register for a four-element set, one plus seven plus six plus one equals fifteen equals Bell four', 'A solution figure with four register rows: partitions into one block (one way), into two blocks (seven ways: four three-plus-one splits and three two-plus-two splits), into three blocks (six ways, choose the pair), into four blocks (one way). A strip sums one plus seven plus six plus one equals fifteen, the Bell number of a four-set.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — a class-equality verified: [10] = [4] under     */
/* mod 3 on {0..11} — both computations converge on {1, 4, 7, 10}     */
/* ------------------------------------------------------------------ */
const dm502S3 = (): string => {
  const parts: string[] = []
  parts.push(dm502Txt(380, 18, 'S3 — A CLASS-EQUALITY VERIFIED: [10] = [4] UNDER MOD 3', 12.5, dm502c.ink, 'middle', '700'))
  // the two computation boxes
  parts.push(dm502Rect(26, 42, 340, 130, 10, dm502c.panel, 0.5, dm502c.sep, 1.6))
  parts.push(dm502Txt(196, 66, 'COMPUTE [10] FROM THE DEFINITION', 10.5, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Txt(196, 92, 'x − 10 divisible by 3, x in {0, …, 11}', 10.5, dm502c.ink, 'middle', '600'))
  parts.push(dm502Txt(196, 116, '10 ✓ · 7 (−3) ✓ · 4 (−6) ✓ · 1 (−9) ✓', 10.5, dm502c.green, 'middle', '700'))
  parts.push(dm502Txt(196, 148, '[10] = {1, 4, 7, 10}', 12, dm502c.ink, 'middle', '700'))
  parts.push(dm502Rect(394, 42, 340, 130, 10, dm502c.panel, 0.5, dm502c.sep, 1.6))
  parts.push(dm502Txt(564, 66, 'COMPUTE [4] FROM THE DEFINITION', 10.5, dm502c.tealInk, 'middle', '700'))
  parts.push(dm502Txt(564, 92, 'x − 4 divisible by 3, x in {0, …, 11}', 10.5, dm502c.ink, 'middle', '600'))
  parts.push(dm502Txt(564, 116, '4 ✓ · 1 (−3) ✓ · 7 (3) ✓ · 10 (6) ✓', 10.5, dm502c.green, 'middle', '700'))
  parts.push(dm502Txt(564, 148, '[4] = {1, 4, 7, 10}', 12, dm502c.ink, 'middle', '700'))
  // convergence arrows to one box
  parts.push(dm502Arrow(196, 176, 330, 214, dm502c.teal, 2.4))
  parts.push(dm502Arrow(564, 176, 430, 214, dm502c.teal, 2.4))
  parts.push(dm502Rect(250, 200, 260, 44, 10, dm502c.white, 1, dm502c.teal, 2.6))
  parts.push(dm502Txt(380, 228, '[10] = [4] = {1, 4, 7, 10}', 13, dm502c.ink, 'middle', '700'))
  // the theorem check
  parts.push(dm502Txt(380, 272, 'the class theorem route: 10 − 4 = 6 = 3 · 2, so 10 ~ 4 — and [a] = [b] iff a ~ b', 10.5, dm502c.ink, 'middle', '700'))
  parts.push(dm502Badge(380, 300, 'SAME CLASS — TWO REPRESENTATIVES', dm502c.white, dm502c.green, dm502c.green, 9))
  parts.push(dm502Txt(380, 330, 'both routes agree because the theory guarantees it: element-wise computation and the class theorem never diverge', 10.5, dm502c.tealInk, 'middle'))
  return dm502Svg(760, 346, 'A class-equality verified: the class of ten and the class of four under congruence mod three both compute to the set one, four, seven, ten', 'A solution figure with two computation boxes: the class of ten collects ten, seven, four and one with differences divisible by three; the class of four collects four, one, seven and ten. Arrows from both boxes converge on one box reading class of ten equals class of four equals the set one, four, seven, ten. A footnote runs the class theorem: ten minus four equals six, a multiple of three.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 5.2 — equivalence relations, partitions  */
/* ------------------------------------------------------------------ */
export const lessonDm502: Lesson = {
  id: 'dm-equivalence-relations-and-partitions',
  number: '5.2',
  title: 'Equivalence Relations and Partitions',
  concepts: [
    'equivalence relation',
    'the equivalence class',
    'the partition',
    'the quotient set',
    'congruence mod n',
    'the fraction relation',
  ],
  objectives: [
    'Define the equivalence relation — reflexive AND symmetric AND transitive — and audit congruence mod 3 on {0, …, 11} as the canonical witness, crediting Arithmetic and Number Systems for the residue classes the law formalises.',
    'Compute equivalence classes three ways and prove the class theorem [a] = [b] iff a ~ b: [7] = {1, 4, 7, 10} under mod 3 on {0, …, 11}, with the witness 7 ~ 1 so [7] = [1].',
    'Prove the fundamental theorem — the classes of an equivalence relation partition the ground, disjoint and exhaustive — and cross the bridge in both directions, from relations to partitions and back.',
    'Census partitions by ground size — Bell(3) = 5 partitions of a 3-set, Bell(4) = 15 of a 4-set — and read the Bell register 1, 2, 5, 15, 52 off its Stirling decomposition.',
    'Verify the fraction relation (a, b) ~ (c, d) iff ad = bc an equivalence on pairs of positives — checking 1·4 = 2·2 = 4 and 2·6 = 3·4 = 12 — and read the rationals as quotient classes: one rational, many fractions.',
    'Build the quotient world — A/~ carrying 3 classes for mod 3, the integers mod n, the mod-12 clock — and name its destinations: Topology’s quotient spaces and the CS shelf’s hash buckets.',
  ],
  prerequisites: ['dm-properties-and-closures'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the sameness world opens                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Three properties, one world. Lesson 5.1 built the census — reflexive, symmetric, antisymmetric, transitive — and audited relations pair by pair, but it paused before saying what the combinations were FOR. This lesson takes the combination mathematics has always loved best and signs it into law: reflexive AND symmetric AND transitive, the equivalence relation. The name promises sameness, and the promise is honest — an equivalence relation is a decree that certain pairs count as equal for a purpose: same remainder, same birthday, same hash bucket, same price. The decree, once signed, builds furniture with no further permission needed. The classes: everything equivalent to 7 becomes one set, [7] = {1, 4, 7, 10} on the ground this lesson pins. The partition: the classes turn out to be disjoint and exhaustive — they tile the ground without gaps or overlaps, and that tiling is a partition in the exact sense of the Set Theory book. The quotient: the classes themselves become the elements of a new set, A/~, and whole civilisations of mathematics — the integers mod n, the rationals, the CS shelf’s hash tables — are revealed as quotients in disguise. The chapter’s arc is waiting too: 5.3 will open the OTHER great family, the partial orders, and the fork between the two families is a single property — symmetric here, antisymmetric there. But first the sameness world, from its definition to its fundamental theorem: the classes of an equivalence relation partition the ground, and every partition is an equivalence relation wearing different clothes.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Sameness is legislated, not found',
      text: 'Equality itself — the = sign — is the finest equivalence relation on any set: reflexive, symmetric, transitive, trivially. The power of the definition is that mathematics legislates COARSER samenesses whenever a purpose wants one, and each decree is still only three clauses from anarchy. Same remainder mod 3: a decree that melts twelve numbers into three classes. Same birthday: a decree that melts any roomful of people into at most 366 classes. The crosswise law ad = bc: a decree that melts infinitely many fraction-pairs into one rational — a decree Arithmetic ran for centuries before anyone wrote the law down. Foundation Mathematics taught the fraction moves; this lesson explains why the moves are LEGAL. The reader should hold one question through everything that follows: who decided these two things are "the same", and what did the decree cost? The answer, every single time: three properties, checked honestly, one by one.',
    },
    /* -------------------------------------------------------------- */
    /* 1. THE DEFINITION AND THE DIVISOR                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Definition and the Divisor' },
    {
      kind: 'para',
      text: 'Recall the three properties from 5.1, stated once as law. A relation on A is REFLEXIVE when every element relates to itself: a ~ a for every a of the ground. SYMMETRIC when relating runs both ways or not at all: a ~ b forces b ~ a. TRANSITIVE when chains never break: a ~ b and b ~ c together force a ~ c. Lesson 5.1 audited a relation that was reflexive, antisymmetric and NOT transitive, then computed its closures — the repairs that add the missing pairs. The equivalence combination is the one that needs no repair and promises the most: all three properties at once, holding hands. The name deserves a minute before the decree is signed, because the name is the whole agenda: an equivalence relation is a relation that behaves the way equality behaves, for some purpose — and behaving like equality, it earns the right to be TREATED like equality: sorted, classed, quotiented. The definition is a conjunction of three clauses, and the section’s work is to show that the conjunction is not a coincidence of vocabulary but a machine.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Equivalence relation',
      text: 'A relation $\\sim$ on a set $A$ is an EQUIVALENCE RELATION when it is reflexive ($a \\sim a$ for every $a \\in A$), symmetric ($a \\sim b$ implies $b \\sim a$) and transitive ($a \\sim b$ and $b \\sim c$ imply $a \\sim c$). Thus an equivalence relation is a disciplined sameness: every element the same as itself, sameness mutual, and chains of sameness never breaking. The law is a conjunction — reflexive AND symmetric AND transitive — and every clause earns its keep: drop reflexivity and elements fall out of their own classes; drop symmetry and sameness points one way only; drop transitivity and the classes shatter into slivers that no longer tile.',
    },
    {
      kind: 'para',
      text: 'The canonical example has been on the reader’s desk since Arithmetic and Number Systems first divided 13 by 3 and reported remainder 1: CONGRUENCE. Two integers a and b are congruent modulo 3 — written a ≡ b (mod 3) — when 3 divides the difference a − b; in the language of that book, the two integers leave the same remainder on division by 3. The relation ~ on the ground {0, …, 11} given by a ~ b iff a ≡ b (mod 3) is the pinned spine of this whole lesson, and the residue classes that book drew — the remainders 0, 1, 2 with their memberships — are revealed here as THE example of the entire theory: a residue class is an equivalence class, and the mod-3 world this chapter keeps drawing is the equivalence world drawn small enough to check by hand. Credit where due, and the credit is real: the divisor thought of it first; the definition only wrote the law down.',
    },
    {
      kind: 'para',
      text: 'Run the census honestly, property by property — three checks, three one-line proofs. REFLEXIVE: a − a = 0, and 3 divides 0, so a ≡ a (mod 3) — every loop present, all twelve of them on this ground. SYMMETRIC: if 3 divides a − b, then 3 divides b − a, because b − a = −(a − b) and divisors do not care about sign — witness 7 ~ 1 (7 − 1 = 6) and 1 ~ 7 (1 − 7 = −6, still a multiple of 3). TRANSITIVE: if 3 divides a − b and 3 divides b − c, then their sum a − c = (a − b) + (b − c) is a sum of two multiples of 3, hence itself a multiple of 3 — witness 7 ~ 1 and 1 ~ 4 forcing 7 ~ 4, all three differences (6, −3 and −3) divisible by 3. Three clauses, three honest checks: congruence mod 3 is an equivalence relation on {0, …, 11}. And the audit generalises without changing a word — replace 3 by any positive integer n and the same three lines run; that generality is worth a definition of its own, because it is the example the exam reaches for first.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Congruence modulo n',
      text: 'Fix a positive integer $n$. Integers $a$ and $b$ are CONGRUENT modulo $n$ — written $a \\equiv b \\pmod{n}$ — when $n$ divides $a - b$. Thus congruence mod n is an equivalence relation on $\\mathbb{Z}$ for every n: reflexive since $a - a = 0$; symmetric since $n \\mid (a - b)$ gives $n \\mid (b - a)$; transitive since multiples of n close under addition. The classes are the RESIDUE CLASSES — [0], [1], …, [n − 1], one per remainder, exactly n of them: the register Arithmetic and Number Systems kept for centuries without naming the law behind it.',
    },
    {
      kind: 'para',
      text: 'Now draw the ground. Sort {0, …, 11} by remainder and three families fall out — the census that Figure F1 draws as a clock, each class a square spanning the face in 90-degree steps, because a class is exactly the elements a fixed hop of 3 apart. The multiples of 3: {0, 3, 6, 9}, four elements. The integers one more than a multiple of 3: {1, 4, 7, 10}, four elements — and the class of 7 is [7] = {1, 4, 7, 10}, the lesson’s pinned witness. The integers two more: {2, 5, 8, 11}, four elements. The count is the lesson’s first theorem in miniature: 3 classes × 4 members = 12 elements, every element in exactly one class — the classes are disjoint and exhaustive, and the word for that is already loaded and waiting in section three: they PARTITION the ground. The table runs the census in words; the figure runs it as geometry.',
    },
    {
      kind: 'table',
      caption: 'The class census of congruence mod 3 on {0, …, 11} — three classes, four members each, the ground exhausted without repetition. The middle row is pinned: the class of 7. The last row is the first appearance of the quotient set, section two’s subject.',
      head: ['the class', 'the members', 'the shared remainder', 'the size'],
      rows: [
        ['[0] — also [3], [6], [9]', '{0, 3, 6, 9}', '0', '4'],
        ['[1] — also [4], [7], [10]', '{1, 4, 7, 10}', '1', '4'],
        ['[2] — also [5], [8], [11]', '{2, 5, 8, 11}', '2', '4'],
        ['the quotient set A/~', 'the three classes above, one point each', '—', '3 classes'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The mod-3 clock on {0, …, 11}: the twelve numbers of the ground on a clock face, 0 at the top, each class drawn as a square spanning the face in 90-degree steps — the green square {0, 3, 6, 9}, the teal square {1, 4, 7, 10}, the orange square {2, 5, 8, 11}. The register panel reads the census aloud: [0], [1] and [2] with their memberships, three classes, four members each, and the badge that the quotient set carries 3 classes. The strip beneath states what the drawing already shows — the three classes are disjoint and exhaustive, every element in exactly one class — which is exactly what the word partition will mean in section three.',
      svg: dm502F1(
        'The mod-3 clock: the numbers zero through eleven arranged on a clock face, coloured by congruence class, each class drawn as a square',
        'A clock face with twelve numbered chips, zero at the top. Three squares are drawn through the chips: green through 0, 3, 6 and 9; teal through 1, 4, 7 and 10; orange through 2, 5, 8 and 11. A side register lists the three classes and their remainders, with a badge stating that the quotient set carries three classes, three classes times four members equalling twelve elements. A strip notes the classes are disjoint and exhaustive — they partition the ground.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration — which class holds 8?',
      steps: [
        'Ask the divisor: 8 = 3 · 2 + 2, so 8 leaves remainder 2 — the class of 8 is the remainder-2 family.',
        'Collect the members: every x in {0, …, 11} with x ≡ 8 (mod 3), that is, with x − 8 divisible by 3 — test the twelve: 8 ✓, 5 (−3) ✓, 2 (−6) ✓, 11 (3) ✓, all others fail — so [8] = {2, 5, 8, 11}.',
        'Cross-check by hopping: from 8, subtract 3 repeatedly — 8, 5, 2 — and add 3 — 11: the clock’s orange square, four members, hops of 3.',
        'Note the representative fact: [8] = [2] = [5] = [11] — any member names the class; the machine behind that freedom is the next section’s theorem.',
      ],
      answer: '[8] = {2, 5, 8, 11} — the remainder-2 class, the orange square of the clock.',
    },
    {
      kind: 'para',
      text: 'Pause on the divisor, because the divisor is the whole design. Nothing about the number 3 is sacred: the audit ran on "divides the difference", and any positive integer could have played the part. Change the decree to mod 4 on the same ground and the census re-runs itself: four classes {0, 4, 8}, {1, 5, 9}, {2, 6, 10}, {3, 7, 11}, each of size 3, and 7 moves house from the remainder-1 family to the remainder-3 family — the solution figure S1 of the exercises draws it. Change to mod 12 and the twelve classes are singletons, the decree collapsing nothing; change to mod 1 and the one class is everything, the decree melting the whole ground into a single point. The two extremes are worth naming once: mod 1 is the coarsest decree on {0, …, 11} (one class) and mod 12 the finest nontrivial-seeming one (twelve singleton classes — which is, in fact, just equality again, twelve separate boxes). Between the extremes the divisor dials the coarseness: SAME ground, DIFFERENT decree, DIFFERENT census — the relation decides, the elements only witness.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE CLASS MACHINE                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Class Machine' },
    {
      kind: 'para',
      text: 'The definition is a lever: point it at any element and it manufactures a set. Fix an element a of the ground A. The CLASS of a — written [a], read "the class of a" — collects everything the relation declares the same as a. No new decree is involved: the relation already said who relates to whom, and the class merely gathers the answers into one box. On the pinned ground the class of 7 gathers everything congruent to 7 — and the gathering is where the theory starts to pay, because the boxes turn out to have a rigid geometry: they either coincide completely or miss completely, never overlap halfway. That rigidity is not an extra assumption; it is a theorem, proved from the three clauses, and everything downstream — the partition, the quotient, the whole furniture of the section — rides on it. First the definition, then the theorem, then the two pictures the theorem permits.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The equivalence class',
      text: 'For an equivalence relation $\\sim$ on $A$ and an element $a \\in A$, the EQUIVALENCE CLASS of $a$ is $[a] = \\{\\, x \\in A : x \\sim a \\,\\}$ — everything related to $a$. Thus the class is the set of everything the decree counts as the same as $a$: under congruence mod 3 on {0, …, 11}, the class of 7 is [7] = {1, 4, 7, 10}. Any member may serve as the class’s REPRESENTATIVE — its name — and every element belongs to at least one class, its own: $a \\in [a]$ by reflexivity, since $a \\sim a$.',
    },
    {
      kind: 'example',
      title: 'Illustration — the class of 7, computed three ways',
      steps: [
        'Way one, the remainder: 7 = 3 · 2 + 1, so 7 belongs to the remainder-1 family; collect the family on the ground: {1, 4, 7, 10}.',
        'Way two, the definition: [7] = every x with x ~ 7, that is every x in {0, …, 11} with x − 7 divisible by 3 — test the twelve: 1 (−6 ✓), 4 (−3 ✓), 7 (0 ✓), 10 (3 ✓); every other element fails — [7] = {1, 4, 7, 10}.',
        'Way three, the hop: start at 7 and hop by the divisor — 7 − 3 = 4, 4 − 3 = 1, 7 + 3 = 10 — four members, the hops of 3 that draw the teal square on the clock.',
        'Three routes, one set: the class does not care how it was computed — the definition law guarantees the agreement, and every route lands on the same box.',
      ],
      answer: '[7] = {1, 4, 7, 10} — the remainder-1 class, found by remainder, by definition or by hops of 3.',
    },
    {
      kind: 'derivation',
      title: 'The class theorem, proved',
      statement: 'Claim: for an equivalence relation ~ on A and elements a, b ∈ A: (i) a ∈ [a]; (ii) [a] = [b] iff a ~ b; and consequently (iii) any two classes are equal or disjoint — [a] = [b] or [a] ∩ [b] = ∅.',
      steps: [
        {
          label: '(i) Membership by reflexivity',
          formula: 'a \\sim a \\implies a \\in [a]',
          explanation: 'Reflexivity says a ~ a, and [a] collects everything related to a — so a belongs to its own class. Every class is nonempty, and every element of the ground belongs to at least one class: its own. On the pinned ground, 7 sits in [7], 2 sits in [2], nobody is homeless.',
        },
        {
          label: '(ii) Forward: equal classes relate',
          formula: '[a] = [b] \\implies a \\in [b] \\implies a \\sim b',
          explanation: 'If the classes coincide, then a — which sits in [a] by step one — sits in [b]; and membership in [b] means exactly a ~ b. So two classes can be the same box only if their representatives relate. Contrapositive: if a does not relate to b, the classes [a] and [b] are different boxes.',
        },
        {
          label: '(ii) Backward: relating merges the boxes',
          formula: 'a \\sim b \\implies [a] \\subseteq [b]',
          explanation: 'Take any x ∈ [a]: then x ~ a, and a ~ b by assumption, so x ~ b by transitivity — hence x ∈ [b]. That gives [a] ⊆ [b]; now symmetry hands back b ~ a, and the same argument with the roles swapped gives [b] ⊆ [a] — the two inclusions together are equality.',
        },
        {
          label: '(iii) The dichotomy',
          formula: 'x \\in [a] \\cap [b] \\implies a \\sim b \\implies [a] = [b]',
          explanation: 'Suppose some x lies in both classes: x ∈ [a] means x ~ a, so symmetry gives a ~ x; and x ∈ [b] means x ~ b. Transitivity chains a ~ x with x ~ b into a ~ b — so by the backward direction the classes are equal. Contrapositive: if the classes are NOT equal, no such x exists — the intersection is empty. There is no third picture.',
        },
      ],
      result: 'The class theorem: [a] = [b] iff a ~ b, and any two classes are equal or disjoint. Witness on the pinned ground: 7 ~ 1 (7 − 1 = 6, divisible by 3), so [7] = [1] = {1, 4, 7, 10}; and [1] ∩ [2] = ∅ — the remainders differ, no pair relates, the boxes miss entirely.',
    },
    {
      kind: 'figure',
      caption: 'The class machine, drawn as boxes. LEFT — the coincide case: [7] and [1] are two names for one box {1, 4, 7, 10}, both arrows landing on the same four members, because 7 ~ 1 (both leave remainder 1). RIGHT — the miss case: [1] = {1, 4, 7, 10} against [2] = {2, 5, 8, 11}, the attempted overlap crossed out, [1] ∩ [2] = ∅. The strip states the law the two panels obey: [a] = [b] iff a ~ b, and there is no third picture — partial overlap would need a shared element x, which would force a ~ x ~ b and merge the boxes anyway.',
      svg: dm502F2(
        'The class machine: two equivalence classes as boxes that either coincide, the class of seven equal to the class of one, or miss entirely, the class of one against the class of two',
        'Two panels. Left: one box holding the members 1, 4, 7 and 10, tagged twice — as the box of 7 and as the box of 1 — with both arrows landing on the same box, labelled as the coincide case since 7 relates to 1. Right: two boxes side by side, one holding 1, 4, 7, 10 and the other holding 2, 5, 8, 11, the gap between them crossed out in red, labelled as the miss case with empty intersection. A strip states the class theorem: classes are equal exactly when the representatives relate, and no partial overlap is possible.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The class theorem',
      text: 'For an equivalence relation on A: $[a] = [b] \\iff a \\sim b$, and consequently any two classes are either EQUAL or DISJOINT. Thus classes cannot partially overlap — a single shared element x would force $a \\sim x \\sim b$ and merge the two classes into one; the third picture does not exist. On the pinned ground: 7 ~ 1 so [7] = [1] = {1, 4, 7, 10}, while [1] ∩ [2] = ∅ — no remainder-1 integer is a remainder-2 integer. The proof used every clause of the definition law: membership by reflexivity, merging by symmetry and transitivity — drop one clause and the dichotomy fails.',
    },
    {
      kind: 'para',
      text: 'The witness is pinned and worth reading twice: 7 ~ 1 — both leave remainder 1 — so [7] = [1], two names, one box. This is the representative freedom that makes equivalence classes useful and occasionally treacherous: EVERY member of a class is a valid representative, [1] = [4] = [7] = [10] on this ground, and a proof that begins "take the class [4]" and a proof that begins "take the class [7]" are proofs about the same object. The freedom is also the first place the definition law does visible work: symmetry and transitivity are exactly the two clauses that power the merging steps of the derivation — drop either and the boxes can overlap halfway, and with them the whole partition theory collapses. The CS shelf knows the representative freedom by its working name, canonical form: reduce a fraction, normalise a database record, canonicalise a file path — the engineers’ trick is to choose one representative per class and route everything to it, and the trick is legal precisely because of the theorem above.',
    },
    {
      kind: 'figure',
      caption: 'The disjointness picture: the three classes of the pinned ground drawn as three boxes tiling A = {0, …, 11} — {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11} — no element in two boxes, no element outside the boxes. Beneath, the only two legal pictures for a pair of classes: EQUAL ([1] and [4] — the same members, one box) and DISJOINT ([1] and [2] — no shared element); and the forbidden third, partial overlap, crossed out — an overlap x would force a ~ x ~ b, transitivity would hand over a ~ b, and the two classes would merge, destroying the very overlap that was supposed to distinguish them.',
      svg: dm502F5(
        'Disjoint and exhaustive: the three classes tile the ground, and any two classes are either equal or disjoint, never partially overlapping',
        'A ground bar over three class boxes: the multiples of three, the remainder-one family and the remainder-two family, each with its four members. Below, three small diagrams: two circles coinciding, labelled equal; two circles apart, labelled disjoint; and two circles partially overlapping with a red cross over the overlap, labelled impossible. A strip states the partition law: no element in two classes and every element in at least one — together, exactly one class per element.',
      ),
    },
    {
      kind: 'para',
      text: 'The classes are sets — so collect THEM into a set. The QUOTIENT SET of A by ~, written A/~ and read "A modulo ~", is the set whose elements are the equivalence classes: A/~ = {[a] : a ∈ A}. For congruence mod 3 on {0, …, 11} the quotient set carries 3 classes — {[0], [1], [2]}, the three squares of the clock — and the passage from twelve elements to three is a genuine construction, not a summary: the new set’s elements are themselves sets, whole boxes promoted to points. The map that performs the collapse is the QUOTIENT MAP, written π (pi): π(a) = [a] for every a of A — Figure F6 draws it, twelve elements in, three classes out, π(7) = [1] highlighted. And the "exactly one" in that sentence is the partition property wearing functional dress: the classes are disjoint (no element lands twice — π is single-valued) and exhaustive (every element lands — π is total), so π is well-defined precisely because the classes partition A. Two grammars, one law; Topology will generalise it, the CS shelf will industrialise it, and both are quoted in section five.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The quotient set and the quotient map',
      text: 'For an equivalence relation $\\sim$ on $A$: the QUOTIENT SET is $A/\\!\\sim = \\{[a] : a \\in A\\}$ — the set of all classes — and the QUOTIENT MAP is $\\pi : A \\to A/\\!\\sim$ given by $\\pi(a) = [a]$. Thus A/~ is the ground with each class collapsed to a point: mod 3 on {0, …, 11} gives a quotient set that carries 3 classes, with π(7) = [1]. The map is well-defined exactly because each element belongs to exactly one class; the partition property and the function property are one statement in two grammars.',
    },
    {
      kind: 'figure',
      caption: 'The quotient map π : A → A/~: on the left the twelve elements of A = {0, …, 11} stacked by class — the green row 0, 3, 6, 9; the teal row 1, 4, 7, 10; the orange row 2, 5, 8, 11 — each row collapsing along its arrow to a single node on the right, the three points [0], [1], [2] of the quotient set. π(7) = [1] is highlighted: every member of a class lands on the one node, because the classes are disjoint and exhaustive. The footnote is the kernel law: π(a) = π(b) iff a ~ b — the quotient map’s own fibres rebuild the relation that built them.',
      svg: dm502F6(
        'The quotient map: twelve elements on the left collapse along three arrows to the three class points of the quotient set on the right',
        'Three rows of four number chips on the left — 0, 3, 6, 9; 1, 4, 7, 10; 2, 5, 8, 11 — each row joined by an arrow to a single box on the right: the class of 0, the class of 1, the class of 2. The middle row is highlighted with the label pi of 7 equals the class of 1. A right-hand label reads A modulo ~, the quotient set, carrying three classes. A strip states that every element lands in exactly one class, which is precisely the statement that the classes partition A.',
      ),
    },
    {
      kind: 'algorithm',
      title: 'The class algorithm — compute [a] in one pass',
      lines: [
        { code: 'GIVEN a modulus n, a ground A, an element a', note: 'the divisor n, the ground A, the element whose class is wanted' },
        { code: 'TEST each x in A: does n divide x − a?', note: 'one division-with-remainder per element — or one remainder comparison: x mod n against a mod n' },
        { code: 'COLLECT the survivors into [a]', note: 'the class is exactly the survivors; every one of them may then serve as representative' },
        { code: 'STOP when A is exhausted — the class is complete', note: 'one pass over the ground, |A| tests: the census the clock drew' },
      ],
      note: 'The pass is honest bookkeeping, not deep computation: O(|A|) tests, and the class theorem guarantees the answer is the same box no matter which member of it you had started from.',
    },
    /* -------------------------------------------------------------- */
    /* 3. PARTITIONS                                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Partitions' },
    {
      kind: 'para',
      text: 'Say the word partition formally now, because the whole lesson has been circling it. A partition of a set A is a family of nonempty blocks that tile A: every element of A in at least one block (EXHAUSTIVE), no element in two blocks (DISJOINT) — together, every element in EXACTLY one block. The definition never mentions relations; it is pure set bookkeeping, the Set Theory book’s own currency, and one of the oldest ideas in that book: to split a ground into boxes is the first thing anyone does with a set. What the section adds is the theorem the definition was waiting for: the partitions and the equivalence relations are the SAME objects, read in two grammars. The classes of any equivalence relation form a partition — nonempty by reflexivity, disjoint by the class theorem, exhaustive because every element sits in its own class. And back the other way, every partition defines an equivalence relation — declare two elements related exactly when they share a block. The two constructions are mutually inverse: run one then the other and the starting object returns unchanged.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Partition',
      text: 'A PARTITION of a set $A$ is a collection of nonempty, pairwise disjoint subsets — the BLOCKS — whose union is all of $A$: disjoint and exhaustive. Thus a partition is a tiling of the ground: every element in exactly one block, no block empty. {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11} is a partition of {0, …, 11}; the five drawings of Figure F3 are the five partitions of {a, b, c}. The classes of an equivalence relation always form a partition — that is the fundamental theorem — and every partition arises so, from its own same-block relation.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The fundamental theorem — equivalence ↔ partition',
      text: 'EQUIVALENCE TO PARTITION: the classes of an equivalence relation on A form a partition of A — nonempty ($a \\in [a]$), disjoint (equal or disjoint, the class theorem), exhaustive (every element in its own class). PARTITION TO EQUIVALENCE: every partition of A defines an equivalence relation by $a \\approx b$ iff a and b lie in the same block — reflexive, symmetric and transitive by block bookkeeping. Thus the two constructions are mutually inverse — a bijection between the equivalence relations on A and the partitions of A — and counting one counts the other: Bell(3) = 5 partitions of a 3-set means exactly 5 equivalence relations on a 3-set.',
    },
    {
      kind: 'para',
      text: 'The reverse direction deserves its own minute, because it is the one the exam tests by reflex. Given a partition, declare a ≈ b iff some one block holds both. REFLEXIVE: a sits in some block — exhaustiveness — and that block is the same block as itself: a ≈ a. SYMMETRIC: "same block" has no direction; if a block holds both a and b, it holds both b and a. TRANSITIVE: if a shares a block with b, and b shares a block with c, it is the SAME block both times — b sits in exactly one block, disjointness — so a and c share that block too: a ≈ c. Note where each partition clause worked: exhaustiveness fed reflexivity, disjointness fed transitivity; the symmetry was free. And running both machines in a circle returns the start: the classes of "same block" are the blocks again (each block is the class of any of its members), and the blocks of the classes are the classes again. The bijection is not an analogy; it is a pair of constructions that cancel.',
    },
    {
      kind: 'figure',
      caption: 'The bridge: an equivalence relation on the left (reflexive AND symmetric AND transitive — a decree of sameness), a partition on the right (nonempty blocks, disjoint and exhaustive — a tiling of the ground), and the two arrows between them. FORWARD, TAKE THE CLASSES: the decree on {0, …, 11} mod 3 builds the tiling {0, 3, 6, 9} + {1, 4, 7, 10} + {2, 5, 8, 11}. BACKWARD, SAME BLOCK: the tiling {a, b} + {c} names its decree — a related to b both ways, each element to itself. The badge is the fundamental theorem: the two constructions are mutually inverse, a bijection — count the partitions and you have counted the equivalence relations.',
      svg: dm502F7(
        'The bridge: equivalence relations and partitions are one subject, two arrows — take the classes forward, same block backward',
        'Two boxes joined by two horizontal arrows. The left box is an equivalence relation on A, reflexive, symmetric and transitive — a decree of sameness. The right box is a partition of A, nonempty blocks disjoint and exhaustive — a tiling of the ground. The forward arrow is labelled take the classes; the backward arrow is labelled same block. Two witness panels: the mod-3 decree building its three-class tiling, and the two-block tiling naming its same-block relation. A badge states the constructions are mutually inverse — a bijection.',
      ),
    },
    {
      kind: 'para',
      text: 'Now count. How many partitions does a 3-set own? List them honestly — Figure F3 draws all five, and the listing is the proof of the count. P1: one block of three, {a, b, c} together — a single way to refuse all splits. P2, P3, P4: a pair and a single — {a, b} with {c}, {a, c} with {b}, {b, c} with {a} — three ways, one per choice of the singleton. P5: three singletons, {a} with {b} with {c} — the finest tiling. The census closes: 1 + 3 + 1 = 5 — Bell(3) = 5, pinned. Step up one size and the register climbs: a 4-set owns Bell(4) = 15 partitions — too many to draw comfortably, but computable by splitting on block count, the Stirling register: one 1-block partition, seven 2-block, six 3-block and one 4-block, 1 + 7 + 6 + 1 = 15. The solution figure S2 of the exercises runs that count in full. And by the fundamental theorem the same numbers count the equivalence relations: exactly 5 on a 3-set, exactly 15 on a 4-set — the count the GATE register asks in both costumes.',
    },
    {
      kind: 'figure',
      caption: 'The partition census of {a, b, c}, all five drawn: P1 the one-block partition {a, b, c}; P2, P3, P4 the three pair-plus-singleton partitions {a, b} + {c}, {a, c} + {b}, {b, c} + {a}; P5 the all-singletons partition {a} + {b} + {c} — one enclosure per block, the letter chips grouped inside. The census strip runs the arithmetic: 1 all-together + 3 pair-plus-single + 1 all-singletons = 5 = Bell(3); the badge climbs the register to Bell(4) = 15 for a 4-set. Each of the five is, by the backward arrow of the bridge, an equivalence relation in disguise — and by the bijection, these five ARE the five equivalence relations on a 3-set.',
      svg: dm502F3(
        'The partition census of a three-element set: all five partitions drawn as block enclosures, one plus three plus one, Bell three equals five',
        'Five panels in a row. Each panel holds the three letter chips a, b and c, grouped by rounded enclosures: panel one has one enclosure around all three; panels two, three and four each have one enclosure around a pair and a separate single chip; panel five has three separate chips. Labels name each partition and count the census: one all-together, three pair-plus-single, one all-singletons, five in total — Bell of three. A badge adds that a four-element set carries fifteen partitions.',
      ),
    },
    {
      kind: 'para',
      text: 'The counts of partitions by ground size are the BELL NUMBERS, and the register opens 1, 2, 5, 15, 52 — Figure F8 draws it as a table-figure with the recurrence that climbs it. The recurrence is worth one reading here (the L5 exercise proves it): to partition an (n + 1)-set, single out one element x and ask which block-mates it keeps: choose the k fellow members of x’s block in C(n, k) ways, then partition the remaining n − k elements freely, B(n − k) ways — sum over k and reindex: B(n + 1) = Σ C(n, k) B(k), the binomial transform of the register, seeded by B(0) = 1. Run it: B(4) = 1 + 3 + 6 + 5 = 15 from B(0..3) = 1, 1, 2, 5; B(5) = 1 + 4 + 12 + 20 + 15 = 52. The growth is worth a respectful pause: a 5-set owns 52 partitions against only 32 subsets — partitions are families of blocks, and families multiply — and the register passes 200 at n = 6. Set Theory owns the general doctrine (partitions, block systems, the lattice of partitions that 5.3’s machinery will illuminate); what this lesson needs is the bijection plus the two small registers: Bell(3) = 5, Bell(4) = 15 — both pinned, one drawn, one counted.',
    },
    {
      kind: 'table',
      caption: 'The Bell register — partition counts by set size, B(0) through B(5), each row decomposed by block count (the Stirling read). The exam register asks for two of these cold: 5 and 15. The last column is the register’s own anatomy — the partitions into exactly k blocks, S(n, k), summing to Bell(n).',
      head: ['the ground', 'the count', 'the Stirling read (by block count)', 'the note'],
      rows: [
        ['the 0-set (empty ground)', 'B(0) = 1', 'the empty partition — one way to tile nothing', 'the seed of the recurrence'],
        ['a 1-set', 'B(1) = 1', 'one block of one', 'no splits available'],
        ['a 2-set', 'B(2) = 2', 'S(2,1) + S(2,2) = 1 + 1', 'together, or apart'],
        ['a 3-set', 'B(3) = 5', 'S(3,1) + S(3,2) + S(3,3) = 1 + 3 + 1', 'the five of Figure F3 — pinned'],
        ['a 4-set', 'B(4) = 15', 'S(4,1) + S(4,2) + S(4,3) + S(4,4) = 1 + 7 + 6 + 1', 'the exam register — pinned'],
        ['a 5-set', 'B(5) = 52', '1 + 15 + 25 + 10 + 1', '52 partitions against 32 subsets'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The Bell census, drawn as a table-figure: the register B(1) = 1, B(2) = 2, B(3) = 5, B(4) = 15, B(5) = 52, with the two pinned rows hot — the 5 of the drawn census and the 15 of the exam register — and the recurrence panel that climbs the register: B(n + 1) = Σ C(n, k) · B(k), splitting on the block-mates of one fixed element. The computations are run in the margin: B(4) = 1 + 3·1 + 3·2 + 1·5 = 15 and B(5) = 1 + 4 + 12 + 20 + 15 = 52. The strip’s warning is the growth: at n = 5 the register passes the subset census — 52 partitions against 32 subsets — and the Stirling register S(n, k) is the anatomy of every Bell number.',
      svg: dm502F8(
        'The Bell register as a table-figure: one, two, five, fifteen, fifty-two — the partition census of sets of size one through five, with the recurrence panel',
        'A table with rows for sets of size one to five, their Bell numbers shown as counts in small boxes: one, two, five, fifteen and fifty-two, with the rows for three and four highlighted. A right-hand panel states the recurrence B of n plus one equals the sum of C of n k times B of k, with worked lines computing fifteen and fifty-two. A strip lists the full register from B of zero to B of five and warns that the growth outruns the subset census at size five.',
      ),
    },
    {
      kind: 'para',
      text: 'A last distinction the section should police, because the register trades on it: a partition is not a cover, and not a family of subsets either. A COVER only demands exhaustiveness — every element in some block — and {a, b}, {b, c}, {c} covers {a, b, c} while overlapping everywhere; a partition demands disjointness too, and the demand is what makes the backward arrow work (b needed its one block). A family of subsets is anything at all — the powerset of a 4-set is a family of 16 subsets, but its partitions number only 15: families are selections, partitions are tilings, and the census difference at n = 4 is exactly one. When the exam says "the number of ways to partition", it means tilings: blocks, nonempty, disjoint, exhaustive, unordered — and the answer on a 4-set is 15, not 16. The trap is old and the register loves it; section six returns to it with the refutations written out.',
    },
    /* -------------------------------------------------------------- */
    /* 4. THE FRACTION RELATION                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Fraction Relation' },
    {
      kind: 'para',
      text: 'Now the decree that builds a number system. Every reader has written 1/2 = 2/4 since Foundation Mathematics first folded paper strips: one half, two quarters, three sixths — "the same amount". The equality sign there is doing remarkable work: the left side and the right side are different PAIRS of integers, (1, 2) and (2, 4), and nobody pretends they are the same pair. What is the same is the amount — the rational. The honest question, which Foundation Mathematics could gesture at but not yet answer, is: what IS a rational number, if not a fraction? The equivalence-relation answer is one of mathematics’s best constructions, and it runs in one line: a rational is a CLASS of fractions — the class of every fraction-pair the crosswise law declares equal. The ground is the set of pairs of positive integers, ℤ⁺ × ℤ⁺ — pairs (a, b) standing for the fraction a/b — and the decree is the oldest cross-multiplication test in the world.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The fraction relation',
      text: 'On the ground $\\mathbb{Z}^+ \\times \\mathbb{Z}^+$ of pairs of positive integers, declare $(a, b) \\sim (c, d)$ iff $ad = bc$ — the crosswise products equal. Thus the fraction relation declares two pairs the same when the fractions they name are equal: (a,b) ~ (c,d) iff ad = bc. The pinned witnesses: 1/2 ~ 2/4 (1·4 = 2·2 = 4) and 2/4 ~ 3/6 (2·6 = 3·4 = 12) — one rational, many fractions. The classes of this relation are the positive rationals.',
    },
    {
      kind: 'para',
      text: 'It must be checked — a decree is not an equivalence relation until the census says so, and here the transitivity clause is genuinely mathematics, not bookkeeping. REFLEXIVE: (a, b) ~ (a, b) iff a·b = b·a — commutativity of multiplication, true for every pair. SYMMETRIC: if ad = bc, then cb = da — reverse both products, commutativity again — and that is exactly the test for (c, d) ~ (a, b). TRANSITIVE: the crosswise products must compose, and they do — the derivation below runs it in three moves. The check is the whole difficulty of fraction arithmetic in one lemma: the reason "multiply both terms by the same number" preserves the amount is that it stays INSIDE the class, and staying inside the class is what transitivity guarantees. Note also what the ground’s positivity buys: the cancellation in the derivation divides by a positive integer, always legal — on pairs allowing zero the whole machine jams, which is precisely why fractions forbid zero denominators.',
    },
    {
      kind: 'derivation',
      title: 'The fraction relation is transitive — the cross-multiplication lemma',
      statement: 'Claim: if (a, b) ~ (c, d) and (c, d) ~ (e, f) — that is, ad = bc and cf = de — then (a, b) ~ (e, f), that is, af = be.',
      steps: [
        {
          label: 'Multiply the first relation by f',
          formula: 'ad = bc \\implies adf = bcf',
          explanation: 'Equality survives multiplication: multiply both sides of ad = bc by f. The plan is to build af and be inside one expression and then cancel what is surplus.',
        },
        {
          label: 'Multiply the second relation by b',
          formula: 'cf = de \\implies bcf = bde',
          explanation: 'Similarly, multiply both sides of cf = de by b. The middle term bcf now appears in both displays — it is the bridge that carries the equality across the two given relations.',
        },
        {
          label: 'Chain the two displays',
          formula: 'adf = bcf = bde \\implies adf = bde',
          explanation: 'Both products equal bcf, so they equal each other. Both sides now carry the common factor d — positive, since the ground is pairs of positives.',
        },
        {
          label: 'Cancel the positive d',
          formula: 'adf = bde \\implies af = be',
          explanation: 'Divide both sides by d, legal because d is a positive integer, never zero. The result af = be is exactly the crosswise test for (a, b) ~ (e, f) — transitivity proved.',
        },
      ],
      result: 'Transitivity holds: ad = bc and cf = de give af = be, after multiplying through by f and b and cancelling the positive d. With reflexivity (ab = ba) and symmetry (ad = bc gives cb = da) checked above, the fraction relation is an equivalence relation on ℤ⁺ × ℤ⁺ — and its classes are the rationals: one rational, many fractions.',
    },
    {
      kind: 'figure',
      caption: 'The fraction classes: on the left, the class of one half — the chips 1/2, 2/4, 3/6, 4/8 inside one box, the class [(1, 2)] — and beneath it the rival class [(2, 3)] of two thirds, 2/3 and 4/6 in its own box, never touching the first. On the right, the checks run aloud: (1, 2) ~ (2, 4) because 1·4 = 2·2 = 4; (2, 4) ~ (3, 6) because 2·6 = 3·4 = 12; transitivity chains them, 1·6 = 2·3 = 6 ✓; and the control — 1/2 against 2/3: 1·3 = 3 but 2·2 = 4, different classes, the test has teeth. The strip: the rationals ARE the classes — reduce or expand a fraction and you change the representative, never the class.',
      svg: dm502F4(
        'The fraction classes: one half, two quarters, three sixths and four eighths in one class box, the crosswise law checked twice, and the rival class of two thirds',
        'Two panels. Left: a box containing the fraction chips one half, two quarters, three sixths and four eighths, labelled as the class of the pair one two — the rational one half — with a second smaller box holding two thirds and four sixths, labelled two thirds, a different class. Right: the checks listed: one times four equals two times two equals four; two times six equals three times four equals twelve; transitivity chained with one times six equals two times three equals six; and the control where one half against two thirds fails, three against four. A strip states that the rationals are the classes and reducing changes the representative, never the class.',
      ),
    },
    {
      kind: 'table',
      caption: 'The fraction checks — the pinned witnesses and the counter-witness. The crosswise products decide everything; the counter-witness is the control experiment that shows the test has teeth. The third row is transitivity doing visible work: two checks chained into a third.',
      head: ['the pair', 'the crosswise products', 'the verdict'],
      rows: [
        ['1/2 ~ 2/4', '1·4 = 2·2 = 4', 'equivalent — the class of one half'],
        ['2/4 ~ 3/6', '2·6 = 3·4 = 12', 'equivalent — still one half'],
        ['1/2 ~ 3/6, by transitivity', '1·6 = 2·3 = 6 — the chain agrees', 'three fractions, one class'],
        ['1/2 against 2/3', '1·3 = 3 but 2·2 = 4', 'NOT equivalent — two thirds is a different class'],
      ],
    },
    {
      kind: 'para',
      text: 'So the rationals are quotient classes — the construction is now official: the positive rationals are the quotient set of ℤ⁺ × ℤ⁺ by the fraction relation, each rational ONE class of infinitely many fraction-pairs — one rational, many fractions. The class of one half collects 1/2, 2/4, 3/6, 4/8, 6/12, and on forever; the class of two thirds collects 2/3, 4/6, 6/9, …; different classes, never overlapping, by the class theorem. Everything fraction arithmetic does is class bookkeeping. REDUCING a fraction is choosing a smaller representative of the same class. EXPANDING is choosing a larger one. COMPARING a/b against c/d is running the crosswise test ad = bc. ADDING fractions is the one operation that must cross classes — the common-denominator detour expands both summands into classes that can share a denominator, adds the numerators, and reports the class of the result. Foundation Mathematics taught the moves years ago; this lesson has now shown the legality: every move either stays inside a class (reduce, expand) or moves between classes by the class theorem, and the three-clause law is what makes the whole ledger sound.',
    },
    {
      kind: 'example',
      title: 'Illustration — one half, three fractions, one class',
      steps: [
        'Check the first pinned pair: (1, 2) ~ (2, 4) — the crosswise test is 1·4 = 2·2, and 1·4 = 2·2 = 4 ✓ — equivalent.',
        'Check the second pinned pair: (2, 4) ~ (3, 6) — the test is 2·6 = 3·4, and 2·6 = 3·4 = 12 ✓ — equivalent.',
        'Chain them: transitivity gives (1, 2) ~ (3, 6), and the direct check agrees — 1·6 = 2·3 = 6 ✓. Three fractions, one class.',
        'Name the class: [(1, 2)] is the rational one half — every fraction a/b with 2a = b belongs to it, and nothing else does.',
        'Run the control: 2/3 is NOT in the class — 1·3 = 3 but 2·2 = 4 — a different rational, hence a different class, and the two classes are disjoint.',
      ],
      answer: '1/2 ~ 2/4 (1·4 = 2·2 = 4) and 2/4 ~ 3/6 (2·6 = 3·4 = 12), so all three name the one class [(1, 2)] — the rational one half: one rational, many fractions.',
    },
    {
      kind: 'para',
      text: 'The fraction relation is the oldest example of a pattern the CS shelf industrialised. A hash function sends every key to a bucket; two keys COLLIDE exactly when they are congruent under the hash’s modulus — the collision relation is an equivalence relation, the buckets are its classes, and the load factor is the class census in engineering dress. Databases normalise records to one canonical representative per class — one row per fact, many aliases routed to it — which is the representative freedom again, wearing a tie. Content-addressable storage hashes by value: same hash class, same blob. And the design lesson travels backwards into mathematics: choosing the table size well — prime, away from the powers of ten — is choosing a modulus whose classes come out small and even, which is the same concern the Bell register counts. The next section names the general construction all of these instantiate, and the theorem that says every instantiation is one of these.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE QUOTIENT WORLD                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Quotient World' },
    {
      kind: 'para',
      text: 'The integers mod n are the quotient construction run on all of ℤ. Congruence mod n — an equivalence relation, audited in section one — collapses the infinite ground ℤ into exactly n classes [0], [1], …, [n − 1], and the quotient set is written ℤ/nℤ and read "the integers mod n". On the pinned ground mod 3 the quotient carries 3 classes; on the full ℤ it still carries 3 — {…, −3, 0, 3, 6, …} and {…, −2, 1, 4, 7, …} and {…, −1, 2, 5, 8, …} — infinitely many elements, finitely many classes, the census that makes modular arithmetic finite and therefore computable. And the classes carry ARITHMETIC: define [a] + [b] = [a + b] and [a] · [b] = [a · b] — compute with representatives, report the class. The definition is legal precisely because of the class theorem: choose different representatives of the same classes and the answer comes out in the same class — [7] + [4] = [11] = [2] and [1] + [1] = [2] — the well-definedness IS the partition property, and a sloppy choice of representative cannot corrupt the answer. That single fact — arithmetic on classes, independent of representatives — is what examination registers call modular arithmetic, and it is the workhorse of cryptography, checksums and hashing alike.',
    },
    {
      kind: 'para',
      text: 'The reader owns a mod-12 quotient and carries it daily: the clock. Nine o’clock plus six hours is three o’clock — 9 + 6 = 15, and 15 ≡ 3 (mod 12): the hour circles through twelve classes and lands on [3]. The clock face is the quotient set ℤ/12ℤ drawn as a dial; the numbers on the face are representatives; "ten past nine" is a class statement — the class [9] with a minute reading attached. Every cyclic schedule is this quotient: the seven-day week (mod 7 — "same weekday" is an equivalence), the twelve musical pitch classes (octave equivalence — every A across the keyboard is one class, the property the CS shelf’s audio tools quantise to), the calendar’s months, exam seating rotated yearly so the class of "same seat cohort" reshuffles. Arithmetic and Number Systems drew the residue circles for counting; this lesson’s contribution is the mechanism underneath: the dial works because the twelve classes partition the hours — no hour is ever two things at once — and the arithmetic works because the classes, not the representatives, are the objects.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The quotient idea travels — Topology’s ground',
      text: 'Topology, elsewhere on the library shelf, runs the identical construction on spaces: declare points equivalent by a rule, collapse each class to a single point, and study the QUOTIENT SPACE. The circle is a quotient of the interval — declare the two endpoints equivalent, one class of two points, every interior point its own class, and collapse; the Möbius strip is a quotient of the rectangle; the torus is the square with both pairs of opposite edges glued — the gluing pattern is the equivalence relation. The intuition this lesson built — collapse the classes, keep the structure — is exactly the tool Topology formalises, and the well-definedness question (which structure survives the collapse?) is the same question asked one level up: this lesson’s class arithmetic on ℤ/nℤ is the arithmetic case of Topology’s quotient topologies. The books agree because the construction is one construction.',
    },
    {
      kind: 'para',
      text: 'One more generalisation, the one that explains WHY equivalence relations are everywhere: every function is a classification. Take any function f from A to B — lesson 1.3 drew them as machines — and declare a ~ b iff f(a) = f(b): the function cannot tell them apart. The relation is automatically an equivalence relation (equality of values is reflexive, symmetric and transitive — three one-line checks), and the classes are the FIBRES of f, the level sets: everything that maps to the same value. The remainder-on-division-by-3 map classifies {0, …, 11} into the three pinned classes; a hash function classifies keys into buckets; a sort key classifies records; the file-size band classifies documents. And the converse holds too — it is the crown of the whole subject: EVERY equivalence relation arises this way. Given ~, the quotient map π : A → A/~ has ~ as its kernel — a ~ b iff π(a) = π(b) — so the classifications and the equivalence relations are the same objects seen from the two ends of the arrow. This is why the CS shelf meets this lesson daily: to hash is to legislate sameness; to normalise a database is to choose representatives; to deduplicate is to count classes; and the exam register asks exactly this translation both ways.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The kernel theorem — relations ARE classifications',
      text: 'For every function $f : A \\to B$, the relation $a \\sim_f b$ iff $f(a) = f(b)$ — the KERNEL of f — is an equivalence relation on A, whose classes are the fibres $f^{-1}(y)$. Conversely, for every equivalence relation $\\sim$ on A, the quotient map $\\pi(a) = [a]$ has kernel exactly $\\sim$. Thus equivalence relations on A are precisely the kernels of functions out of A — the classifications. Hashing is the industrial form: keys into buckets, colliding keys the classes, the bucket count the quotient census. The CS shelf does not borrow this lesson; it runs it.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'The GATE CS register asks this material in three shapes, and all three are computational. SHAPE ONE, CLASS COUNTS: how many equivalence classes does congruence mod n own — n on ℤ, one per remainder, the count is the modulus; on a finite ground the census runs the same way, the classes of {0, …, 11} under mod 4 numbering four (sizes 3, 3, 3, 3) and under mod 5 numbering five (sizes 3, 3, 2, 2, 2). SHAPE TWO, PARTITION COUNTS: Bell(3) = 5 and Bell(4) = 15, the two the register loves; the Stirling decomposition 1 + 7 + 6 + 1 is the safe derivation when the number is forgotten, and it doubles as the count of equivalence relations by the bijection. SHAPE THREE, PROPERTY CHECKS: given a small relation on a small ground, audit the three clauses pair by pair — the census of 5.1, now with the equivalence verdict at the end: all three clauses hold, or name the clause that fails. The three shapes share one discipline: no answer without its witness — name the class, list the partition, or point at the failing pair.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS traps — the register’s three favourites',
      text: 'TRAP ONE, the off-by-one class count: "how many classes does mod 12 own" — twelve, not eleven and not thirteen; the remainders run 0 through n − 1, and no integer leaves remainder n (that would be remainder 0 again). TRAP TWO, the census mix-up: "the number of partitions of a 4-set" — Bell(4) = 15, not 16 = $2^4$ (that is the subset census, a different combinatorial species), not 4, not 14 = 15 − 1 (dropping the one-block partition), not 25; partitions are block-families, not selections. TRAP THREE, the wrong fork: a relation with (0,1) present but (1,0) absent fails SYMMETRY, so it is not an equivalence — read the same shape as "no two-way arrows except the loops" and it PASSES antisymmetry, 5.3’s fork; the exam’s favourite disguise is swapping the two properties, and the honest defence is the pair-by-pair census, verdict named clause by clause.',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named once so the destination is no surprise. This lesson built the SAMENESS world: relations that are reflexive, symmetric and transitive, whose classes partition the ground, whose quotient sets compress without loss, and whose counting register — 5 partitions of a 3-set, 15 of a 4-set, the Bell numbers 1, 2, 5, 15, 52 — prices every decree. Lesson 5.3 opens the OTHER great family, the partial orders: reflexive, ANTISYMMETRIC, transitive — the fork is a single property, and the geometry inverts. Instead of classes dissolving structure into flat blocks, antisymmetry builds VERTICAL structure: rankings, hierarchies, Hasse diagrams — divisibility on {1, 2, 3, 6}, the diamond 5.3 will draw. The two families meet exactly once, at equality itself — the finest equivalence AND the finest order on any set — and diverge everywhere else; the properties census of 5.1 is the customs officer that decides which world a relation enters. Lesson 5.4 then turns the order world into schedules: the topological sort. The chapter’s promise, half delivered: the properties were never bookkeeping — they were the map of two worlds, and the reader now holds the first one entire.',
    },
    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 2, 1, 4] — PINNED, exact 00214)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'On the ground {0, …, 11} under congruence mod 3, the equivalence class [7] is:',
          options: [
            '{1, 4, 7, 10} — everything congruent to 7, that is, everything of remainder 1',
            '{0, 3, 6, 9} — everything congruent to 0, the multiples of 3',
            '{7} — a class holds only its representative',
            '{1, 4, 7} — the members of the class smaller than 10',
            '{2, 5, 8, 11} — everything of remainder 2',
          ],
          answer: 0,
          explain: 'The class [7] collects every x with x ~ 7, that is with 3 | (x − 7): testing the ground, 7 (0), 4 (−3), 1 (−6) and 10 (3) qualify — [7] = {1, 4, 7, 10}, option (a). Option (b) is the class [0] (also [3], [6], [9]) — the remainder-0 family; 7 does not live there. Option (c) mistakes the class for its representative: reflexivity puts 7 in, but symmetry and transitivity pull in 4, 1 and 10 — the class is everything related to 7, not 7 alone. Option (d) truncates the class: 10 is congruent to 7 (10 − 7 = 3), so 10 belongs — classes are not intervals, and nothing stops a class from wrapping past its representative. Option (e) is [2], the remainder-2 family: 7 leaves remainder 1, never 2.',
        },
        {
          q: 'The class theorem says two classes [a] and [b] satisfy which law exactly?',
          options: [
            '[a] = [b] iff a ~ b — witness: 7 ~ 1, so [7] = [1]',
            '[a] = [b] iff a = b — only identical elements can share a class',
            '[a] ∩ [b] is never empty — every two classes must overlap somewhere',
            '[a] = [b] iff a and b lie in different classes of the quotient',
            '[a] ⊂ [b] can hold properly — classes can nest inside one another',
          ],
          answer: 0,
          explain: 'The theorem: overlap forces equality — a shared x gives a ~ x ~ b by symmetry and transitivity, hence a ~ b, hence [a] = [b] — so either the classes coincide or they are disjoint, and coincidence is exactly a ~ b: option (a), with the pinned witness 7 ~ 1 (both remainder 1) forcing [7] = [1] = {1, 4, 7, 10}. Option (b) is refuted by the witness itself: 7 ≠ 1, yet [7] = [1] — any member is a valid representative. Option (c) is the exact opposite of the dichotomy: [1] ∩ [2] = ∅ on the pinned ground, and two classes that overlapped would merge. Option (d) inverts the law — lying in the same class is what forces equality of classes; different classes means the elements do not relate at all. Option (e) is impossible: if even one element of [a] lay in [b], the classes would be equal — proper nesting of classes cannot happen under an equivalence relation.',
        },
        {
          q: 'The number of partitions of a set of 4 elements — Bell(4) — is:',
          options: [
            '4 — one partition per element',
            '14 — the count with the one-block partition dropped',
            '15 — the Stirling register 1 + 7 + 6 + 1',
            '16 — the subset census, $2^4$',
            '25 — the square of the ground size',
          ],
          answer: 2,
          explain: 'Split by block count: S(4,1) = 1 (one block of four), S(4,2) = 7 (four 3+1 splits — choose the singleton, 4 ways — plus three 2+2 splits), S(4,3) = 6 (one pair plus two singles — choose the pair, C(4,2) = 6), S(4,4) = 1 (all singletons); the register sums 1 + 7 + 6 + 1 = 15 = Bell(4): option (c). Option (a) confuses partitions with elements — the all-singletons arrangement is ONE partition, not four. Option (b) is 15 − 1, the count with one family lost — typically the one-block partition forgotten; the full register includes it. Option (d) is the SUBSET census $2^4$ = 16 — a different combinatorial species: subsets are selections, partitions are tilings, and on a 4-set the two censuses differ by exactly one. Option (e) has no law behind it — 25 = 5 · 5 squares the ground size, and the register never produces it.',
        },
        {
          q: 'Under the fraction relation (a, b) ~ (c, d) iff ad = bc on pairs of positive integers, which fraction is equivalent to 1/2?',
          options: [
            '2/3 — the crosswise test gives 1·3 = 2·2',
            '3/6 — the crosswise test gives 1·6 = 2·3',
            '2/5 — the crosswise test gives 1·5 = 2·2',
            '1/3 — the crosswise test gives 1·3 = 2·1',
            '4/5 — the crosswise test gives 1·5 = 2·4',
          ],
          answer: 1,
          explain: 'Run the crosswise law: (1, 2) ~ (3, 6) iff 1·6 = 2·3, and 6 = 6 ✓ — the same class, the same rational one half: option (b). Option (a): 1·3 = 3 but 2·2 = 4 — one half is not two thirds, different classes. Option (c): 1·5 = 5 but 2·2 = 4 — two fifths is a third class, not one half. Option (d): 1·3 = 3 but 2·1 = 2 — one third is yet another class, and accepting it would collapse the rationals disastrously (one half equal to one third and, by transitivity, everything to everything). Option (e): 1·5 = 5 but 2·4 = 8 — four fifths belongs elsewhere. The pinned chain runs 1/2 ~ 2/4 (1·4 = 2·2 = 4) and 2/4 ~ 3/6 (2·6 = 3·4 = 12): one rational, many fractions.',
        },
        {
          q: 'Which of these relations on {0, 1, 2} is an equivalence relation?',
          options: [
            '{(0,0), (1,1)} — the loops of a two-element subset, cleanly small',
            '{(0,0), (1,1), (2,2), (0,1)} — every loop present, one extra pair',
            '{(0,0), (1,1), (2,2), (0,1), (1,2)} — every loop present, a chain of extras',
            'the empty relation ∅ — vacuously symmetric and transitive, nothing to check',
            '{(0,0), (1,1), (2,2), (0,1), (1,0)} — every loop, one two-way pair',
          ],
          answer: 4,
          explain: 'Audit option (e): reflexive — all three loops present; symmetric — the only non-loop pair (0,1) has its reverse (1,0) present; transitive — the nontrivial chains are 0 ~ 1 then 1 ~ 0, demanding (0,0) ✓, and 1 ~ 0 then 0 ~ 1, demanding (1,1) ✓ — an equivalence relation, whose classes are {0, 1} and {2}. Option (a) omits the loop (2,2): not reflexive — 2 is left homeless, and a homeless element means no partition. Option (b) has (0,1) without (1,0): not symmetric, the fork failing. Option (c) is doubly broken: (0,1) and (1,2) present without their reverses — not symmetric — and even granting symmetry the chain 0 ~ 1 ~ 2 would demand (0,2): not transitive either. Option (d) leans on vacuous truth, which does save symmetry and transitivity, but reflexivity demands (a, a) for EVERY a and ∅ has none of them: the empty relation is the empty decree, and it tiles nothing.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Sameness Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the definition of an equivalence relation, then audit congruence mod 3 on {0, …, 11}: check all three properties, naming a witness pair for each.',
            solution: [
              'Recall the law: an equivalence relation is reflexive AND symmetric AND transitive — all three clauses, no exemptions, no substitutes.',
              'Check reflexivity: a − a = 0 and 3 | 0, so a ≡ a (mod 3) for every a of the ground — twelve loops, every one present.',
              'Check symmetry: 3 | (a − b) forces 3 | (b − a) since b − a = −(a − b) — witness 7 ~ 1 (7 − 1 = 6) and 1 ~ 7 (1 − 7 = −6, still a multiple of 3).',
              'Check transitivity: (a − b) + (b − c) = a − c is a sum of two multiples of 3 — witness 7 ~ 1 and 1 ~ 4 forcing 7 ~ 4.',
              'Hence: three clauses, three honest checks — congruence mod 3 is an equivalence relation on {0, …, 11}.',
            ],
            answer: 'Reflexive (a − a = 0 is divisible by 3), symmetric (divisors ignore sign: 7 ~ 1 and 1 ~ 7), transitive (sums of multiples of 3 are multiples: 7 ~ 1 and 1 ~ 4 give 7 ~ 4) — an equivalence relation.',
          },
          {
            q: 'On the ground {0, …, 11} under congruence mod 3, compute the three classes in full, verify the census 4 + 4 + 4 = 12, and state how many classes the quotient set carries.',
            solution: [
              'Sort by remainder: every element leaves remainder 0, 1 or 2 on division by 3 — three families, no others.',
              'Collect the families: remainder 0 gives {0, 3, 6, 9}; remainder 1 gives {1, 4, 7, 10}; remainder 2 gives {2, 5, 8, 11}.',
              'Verify the census: 4 + 4 + 4 = 12 — the ground is exhausted and no element appears twice, so the three classes are disjoint and exhaustive: they partition {0, …, 11}.',
              'State the quotient: the quotient set carries 3 classes — {[0], [1], [2]} — twelve elements collapsed to three points.',
            ],
            answer: 'The classes are {0, 3, 6, 9}, {1, 4, 7, 10} and {2, 5, 8, 11}, each of size 4, and the quotient set carries 3 classes.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Under congruence mod 3 on {0, …, 11}, verify the class equality [10] = [4] twice — once by computing both classes, once by the class theorem.',
            solution: [
              'Compute [10] from the definition: every x with 3 | (x − 10) — testing the ground: 10 (0), 7 (−3), 4 (−6), 1 (−9) — so [10] = {1, 4, 7, 10}.',
              'Compute [4] the same way: every x with 3 | (x − 4) — testing: 4 (0), 1 (−3), 7 (3), 10 (6) — so [4] = {1, 4, 7, 10}.',
              'Compare: the two lists agree member by member — [10] = [4] = {1, 4, 7, 10}, one box under two names.',
              'Now run the theorem: 10 − 4 = 6 = 3 · 2, so 10 ~ 4, and the class theorem gives [a] = [b] iff a ~ b — [10] = [4] without listing a single member.',
              'Conclude: the element-wise route and the theorem route never diverge — the theorem is the list computation compressed to one division.',
            ],
            answer: '[10] = [4] = {1, 4, 7, 10} — computed member by member the two classes agree, and the theorem confirms it from 10 ~ 4 (difference 6, divisible by 3).',
            figures: [
              {
                caption: 'Solved on the figure: the class-equality verified — [10] and [4] each computed from the definition, both boxes converging on {1, 4, 7, 10}, the class theorem’s one-line route (10 − 4 = 6 = 3 · 2) printed beneath.',
                svg: dm502S3(),
              },
            ],
          },
          {
            q: 'Compute the congruence classes of a new modulus: mod 4 on the ground {0, …, 11}. List all four classes, name the class of 7, and state how many classes the quotient set carries.',
            solution: [
              'Sort by remainder: division by 4 leaves a remainder in {0, 1, 2, 3} — four families this time.',
              'Collect: remainder 0 gives {0, 4, 8}; remainder 1 gives {1, 5, 9}; remainder 2 gives {2, 6, 10}; remainder 3 gives {3, 7, 11}.',
              'Name the class of 7: 7 = 4 · 1 + 3, so 7 is a remainder-3 element — [7] = {3, 7, 11}.',
              'Census: 3 + 3 + 3 + 3 = 12 — disjoint and exhaustive, four classes, so the quotient set carries 4 classes.',
              'Contrast the pinned ground: mod 3 gave 3 classes of size 4; mod 4 gives 4 classes of size 3 — the divisor decides the census, and the audit of section one never mentioned which modulus it was checking.',
            ],
            answer: 'mod 4 on {0, …, 11}: the classes are {0, 4, 8}, {1, 5, 9}, {2, 6, 10}, {3, 7, 11}; [7] = {3, 7, 11}; the quotient set carries 4 classes.',
            figures: [
              {
                caption: 'Solved on the figure: the mod-4 census drawn — four class boxes of three members each, the remainder-3 box hot as the new house of 7, and the register strip comparing the mod-3 and mod-4 censuses.',
                svg: dm502S1(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Prove that the fraction relation (a, b) ~ (c, d) iff ad = bc is an equivalence relation on ℤ⁺ × ℤ⁺, writing out the transitivity argument in full.',
            solution: [
              'Take the ground: pairs (a, b) of positive integers — the fractions a/b, with positivity guaranteeing no zero denominator.',
              'Check reflexivity: (a, b) ~ (a, b) iff a·b = b·a — commutativity of multiplication, always true: every fraction relates to itself.',
              'Check symmetry: if ad = bc then cb = da (reverse both products, commutativity again) — which is exactly the test for (c, d) ~ (a, b).',
              'Prove transitivity: suppose ad = bc and cf = de; multiply the first equality by f to get adf = bcf, the second by b to get bcf = bde; chain them: adf = bde; cancel the positive d to get af = be — the crosswise test for (a, b) ~ (e, f).',
              'Hence: reflexive, symmetric, transitive — an equivalence relation, and the cancellation step is where positivity earns its keep (on d = 0 the machine jams, which is why fractions forbid zero denominators).',
            ],
            answer: 'Reflexive: ab = ba. Symmetric: ad = bc rearranges to cb = da. Transitive: ad = bc and cf = de give af = be after multiplying through by f and b and cancelling the positive d — the fraction relation is an equivalence relation on ℤ⁺ × ℤ⁺.',
          },
          {
            q: 'Check the pinned witnesses 1/2 ~ 2/4 and 2/4 ~ 3/6, conclude 1/2 ~ 3/6 by transitivity, and describe exactly which fractions the class [(1, 2)] collects.',
            solution: [
              'Check the first pinned pair: (1, 2) ~ (2, 4) iff 1·4 = 2·2 — and 1·4 = 2·2 = 4 ✓ — equivalent.',
              'Check the second pinned pair: (2, 4) ~ (3, 6) iff 2·6 = 3·4 — and 2·6 = 3·4 = 12 ✓ — equivalent.',
              'Apply transitivity: (1, 2) ~ (2, 4) and (2, 4) ~ (3, 6) give (1, 2) ~ (3, 6) — and the direct check agrees: 1·6 = 2·3 = 6 ✓.',
              'Describe the class: [(1, 2)] collects every fraction a/b with 2a = b — 1/2, 2/4, 3/6, 4/8, 5/10, and on forever — one rational, many fractions.',
              'Run the control: 2/3 fails the test (1·3 = 3 but 2·2 = 4) — a different class, disjoint from the first, as the dichotomy demands.',
            ],
            answer: '1/2 ~ 2/4 (1·4 = 2·2 = 4) and 2/4 ~ 3/6 (2·6 = 3·4 = 12), so 1/2 ~ 3/6; the class [(1, 2)] is every fraction a/b with 2a = b — the rational one half.',
          },
          {
            q: 'Show that every function f : A → B induces an equivalence relation on A (the kernel: a ~ b iff f(a) = f(b)), and identify the classes when f is the remainder-on-division-by-3 map on {0, …, 11}.',
            solution: [
              'Define the kernel: a ~ b iff f(a) = f(b) — "the function cannot tell them apart".',
              'Check reflexivity: f(a) = f(a) for every a — a law of equality. Symmetry: f(a) = f(b) is f(b) = f(a) read backwards — equality is symmetric. Transitivity: f(a) = f(b) and f(b) = f(c) give f(a) = f(c) — equality chains.',
              'Identify the classes for the remainder map: [a] is everything with the same remainder as a — the three pinned families {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11}.',
              'State the moral: the level sets of ANY function are equivalence classes — hashing is exactly this, with keys in one bucket exactly when they collide.',
            ],
            answer: 'The kernel a ~ b iff f(a) = f(b) is reflexive, symmetric and transitive by the laws of equality; for the remainder map the classes are {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11} — every function is a classification.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The congruence relation mod 12 on ℤ has how many distinct equivalence classes? (a) 11 (b) 12 (c) 13 (d) 24 (e) infinitely many. Choose, and refute the four you reject.',
            solution: [
              'Count the remainders: division by 12 leaves a remainder in {0, 1, …, 11} — twelve possible remainders, twelve classes: option (b).',
              'Name the classes: [0] = {…, −12, 0, 12, 24, …}, [1] = the integers one more than a multiple of 12, and so on to [11] — the clock’s twelve hours.',
              'Refute (a): 11 forgets a remainder — the remainders run 0 through n − 1, twelve values for n = 12, no off-by-one exists here.',
              'Refute (c): 13 overcounts — no integer leaves remainder 12 on division by 12 (that integer would be a multiple of 12, remainder 0 again).',
              'Refute (d): 24 doubles the census — the 24-hour day is mod 24, a different modulus; and refute (e): the ground ℤ is infinite but the quotient ℤ/12ℤ is finite — infinitely many elements, twelve classes.',
            ],
            answer: '(b) 12 — the classes [0], [1], …, [11], one per remainder; refuted: 11 (a remainder dropped), 13 (remainder 12 does not exist), 24 (the wrong modulus), infinitely many (the quotient is finite however large the ground).',
          },
          {
            q: 'Exam-style (GATE CS register). The number of ways to partition a set of 4 elements into nonempty disjoint blocks — Bell(4) — is: (a) 4 (b) 14 (c) 15 (d) 16 (e) 25. Choose, and refute the four you reject.',
            solution: [
              'Run the Stirling register: partitions into exactly k blocks are counted by S(4, k) — split the count by block size.',
              'Compute the row: S(4,1) = 1 (one block of four); S(4,2) = 7 (four 3+1 splits — choose the singleton, 4 ways — plus three 2+2 splits — pair the pairs); S(4,3) = 6 (one pair plus two singles — choose the pair, C(4,2) = 6); S(4,4) = 1 (all singletons).',
              'Sum: 1 + 7 + 6 + 1 = 15 = Bell(4) — option (c).',
              'Refute (a): 4 confuses partitions with elements — the singleton partition is ONE partition, not four. Refute (b): 14 = 15 − 1, the count with one family dropped — the one-block partition forgotten.',
              'Refute (d): 16 = $2^4$ is the subset census — subsets are selections, partitions are tilings, and the two censuses differ by exactly one at n = 4. Refute (e): 25 squares the ground — no partition law produces it.',
            ],
            answer: '(c) 15 = Bell(4), the Stirling register 1 + 7 + 6 + 1; refuted: 4 (elements miscounted as partitions), 14 (a family dropped), 16 (the subset census), 25 (nothing).',
            figures: [
              {
                caption: 'Solved on the figure: the partition count built — the Stirling register rows k = 1 to 4 with the split of the 2-block census (4 + 3 = 7) and the pair-choice for k = 3 (C(4,2) = 6), the sum strip closing 1 + 7 + 6 + 1 = 15 = Bell(4).',
                svg: dm502S2(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). On A = {0, 1, 2, 3}, the relation R = {(0,0), (1,1), (2,2), (3,3), (0,1), (1,0), (2,3), (3,2)} is: (a) not reflexive (b) reflexive but not symmetric (c) an equivalence relation with classes {0, 1} and {2, 3} (d) an equivalence relation with classes {0}, {1, 2, 3} (e) symmetric but not transitive. Choose, and refute the four you reject.',
            solution: [
              'Check the loops: (0,0), (1,1), (2,2), (3,3) all present — reflexive ✓.',
              'Check the two-way pairs: (0,1) with (1,0) ✓ and (2,3) with (3,2) ✓ — every present non-loop pair has its reverse: symmetric ✓.',
              'Check transitivity: within {0, 1} the chains 0 ~ 1 ~ 0 demand (0,0) and (1,1) — present; within {2, 3} the same; across the two groups no pair relates, so no chain crosses — transitive ✓.',
              'Conclude: an equivalence relation, and the classes are read from the relation: {0, 1} and {2, 3} — option (c).',
              'Refute (a): all four loops are present. Refute (b): every present pair has its reverse. Refute (d): the classes are not a matter of taste — 1 relates to 0, so 0 and 1 share a block, and 1 relates to nothing else. Refute (e): the transitivity check above passes at every chain — the two blocks are sealed off from each other.',
            ],
            answer: '(c) R is an equivalence relation with classes {0, 1} and {2, 3} — the two sealed pairs; refuted: not reflexive (loops all present), not symmetric (reverses all present), the wrong classes (the relation decides, not taste), not transitive (every chain closes).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'State and prove the Bell recurrence B(n + 1) = Σ C(n, k) · B(k) for k = 0 to n, then use it to climb the register from B(0) = 1 to B(4) = 15 and B(5) = 52.',
            solution: [
              'Set up: B(n + 1) counts the partitions of an (n + 1)-set; single out one element x and ask which block-mates it keeps.',
              'Split on the block-mates: if x’s block (with x removed) carries k of the other n elements, choose those k in C(n, k) ways, then partition the remaining n − k elements freely — B(n − k) ways.',
              'Sum and reindex: B(n + 1) = Σ C(n, k) · B(n − k) over k = 0..n; reindexing n − k as k gives the stated B(n + 1) = Σ C(n, k) · B(k) — each partition counted exactly once, since x’s block-mates are determined by the partition.',
              'Climb: B(1) = C(0,0)·1 = 1; B(2) = 1 + 1 = 2; B(3) = 1 + 2 + 2 = 5 — the drawn census; B(4) = 1 + 3·1 + 3·2 + 1·5 = 1 + 3 + 6 + 5 = 15 ✓ — the pinned register.',
              'Continue: B(5) = 1 + 4·1 + 6·2 + 4·5 + 1·15 = 1 + 4 + 12 + 20 + 15 = 52 ✓ — the register’s runaway row, 52 partitions against 32 subsets of a 5-set.',
            ],
            answer: 'B(n + 1) = Σ C(n, k) · B(k) by splitting on the k block-mates of one fixed element x; the climb runs 1, 1, 2, 5, 15, 52 — B(4) = 1 + 3 + 6 + 5 = 15 and B(5) = 1 + 4 + 12 + 20 + 15 = 52, the pinned register.',
          },
          {
            q: 'The mod-12 clock: compute 9 + 6, 11 + 4 and 8 · 5 in ℤ/12ℤ, and explain why the answers are class arithmetic — why a different representative cannot corrupt them.',
            solution: [
              'Compute 9 + 6: the integer sum is 15, and 15 = 12 + 3 leaves remainder 3 — the answer is the class [3] (nine o’clock plus six hours is three o’clock).',
              'Compute 11 + 4: the integer sum is 15 again — the same class [3]: two different integer sums, one class answer, and the clock never notices.',
              'Compute 8 · 5: the integer product is 40 = 3 · 12 + 4 — the answer is the class [4].',
              'Explain the machine: the classes are added and multiplied THROUGH representatives — [a] + [b] = [a + b] — and the class theorem makes the result independent of the representatives chosen: any member of [9] plus any member of [6] lands in [3].',
              'Conclude: well-definedness is the partition property in functional dress — the classes are disjoint (no element lands in two classes) and exhaustive (every element lands somewhere), and that is exactly what a function requires.',
            ],
            answer: '9 + 6 ≡ 3, 11 + 4 ≡ 3 and 8 · 5 ≡ 4 (mod 12) — class arithmetic: compute with any representatives, report the class; the class theorem makes the answers representative-independent.',
          },
          {
            q: 'Hashing (the CS shelf): a table of m = 11 buckets hashes a key k to bucket h(k) = k mod 11. Among the keys 0 to 21, which keys share the bucket of 7, and what does the equivalence theory say the buckets are?',
            solution: [
              'Compute the bucket: h(7) = 7 — the bucket holds the residue class of 7 mod 11.',
              'Collect the members: within 0 to 21, the keys congruent to 7 mod 11 are 7 and 18 (18 − 7 = 11) — the pair collide.',
              'Generalise: every bucket is a residue class mod 11; there are 11 buckets, 11 classes, and two keys collide exactly when congruent mod 11 — the collision relation is an equivalence relation.',
              'Draw the design lesson: the load factor — keys over buckets — is the class census in engineering dress; with 22 keys over 11 buckets the average class holds 2 keys, and the worst case is what the modulus choice controls.',
              'State the moral: the designer does not fight the equivalence classes — the classes ARE the buckets; choose the modulus prime and away from the powers of ten so the classes come out small and even.',
            ],
            answer: 'Keys 7 and 18 share the bucket (18 − 7 = 11, divisible by 11); the buckets are the residue classes mod 11, collisions are congruences, and the modulus is chosen to keep the classes small — the CS shelf’s daily equivalence relation.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the fundamental theorem in full — the bijection between the equivalence relations on a fixed set A and the partitions of A.',
            solution: [
              'Define Φ: an equivalence relation ~ maps to the family of its classes Φ(~) = {[a] : a ∈ A} — the classes of the decree.',
              'Prove Φ lands in partitions: nonempty, since a ∈ [a] by reflexivity; exhaustive, since every element sits in its own class; disjoint, since by the class theorem two classes are equal or disjoint — a shared element x would force a ~ x ~ b and merge them.',
              'Define Ψ: a partition maps to its same-block relation Ψ(blocks): a ≈ b iff some one block holds both.',
              'Prove Ψ lands in equivalence relations: reflexive by exhaustiveness (a sits in some block, with itself); symmetric because block membership is shared; transitive by disjointness — if a and b share a block and b and c share a block it is the same block (b has only one), so a and c share it.',
              'Prove the round trip Ψ ∘ Φ: starting from ~, the same-block relation of the classes recovers ~ exactly — a ~ b iff [a] = [b] iff a and b share the class-block: the class theorem.',
              'Prove the round trip Φ ∘ Ψ: starting from a partition, the classes of same-block are the blocks again — each block is the class of any of its members, since membership in a block IS the relation. Hence Φ and Ψ are mutual inverses — a bijection; counting one side counts the other.',
            ],
            answer: 'Classes partition (nonempty by reflexivity, exhaustive by membership, disjoint by the class theorem); same-block is an equivalence (all three clauses from block bookkeeping); and each construction undoes the other — equivalence relations on A ↔ partitions of A, one-to-one.',
          },
          {
            q: 'Prove the class theorem in full: for an equivalence relation ~ on A and elements a, b — (i) a ∈ [a]; (ii) [a] = [b] iff a ~ b; (iii) any two classes are equal or disjoint, [a] = [b] or [a] ∩ [b] = ∅.',
            solution: [
              '(i) By reflexivity a ~ a, and [a] = {x : x ~ a} — so a ∈ [a]: every class is nonempty and every element belongs to at least its own class.',
              '(ii) Forward: if [a] = [b] then a ∈ [a] = [b], so a ~ b — equal classes force their representatives to relate.',
              '(ii) Backward: if a ~ b, take any x ∈ [a]: x ~ a and a ~ b give x ~ b by transitivity, so x ∈ [b] and [a] ⊆ [b]; symmetry gives b ~ a, and the same argument returns [b] ⊆ [a] — equality.',
              '(iii) Suppose [a] ≠ [b] but some x lies in both: x ∈ [a] gives x ~ a, hence a ~ x by symmetry; x ∈ [b] gives x ~ b; transitivity chains a ~ x with x ~ b into a ~ b — which by (ii) forces [a] = [b], a contradiction. So no such x exists: [a] ∩ [b] = ∅.',
              'Witness on the pinned ground: 7 ~ 1 (7 − 1 = 6, divisible by 3) so [7] = [1] = {1, 4, 7, 10}; and [1] ∩ [2] = ∅ since 1 and 2 leave different remainders — the dichotomy drawn.',
            ],
            answer: 'a ∈ [a] by reflexivity; a ~ b forces [a] ⊆ [b] and [b] ⊆ [a] by transitivity and symmetry, so [a] = [b] iff a ~ b; and a shared member of [a] and [b] would force a ~ b, merging them — so unequal classes are disjoint: [a] = [b] or [a] ∩ [b] = ∅, witnessed by [7] = [1] = {1, 4, 7, 10} against [2] = {2, 5, 8, 11}.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The equivalence law',
      latex: '\\text{equivalence} \\iff \\text{reflexive} \\,\\wedge\\, \\text{symmetric} \\,\\wedge\\, \\text{transitive}',
      note: 'The definition law: reflexive AND symmetric AND transitive — a conjunction, every clause load-bearing. Congruence mod 3 on {0, …, 11} is the canonical witness: a − a = 0; divisors ignore sign; sums of multiples of 3 are multiples. Drop one clause and the class theory collapses — reflexivity (a ∈ [a]), symmetry and transitivity (the merging of boxes).',
    },
    {
      kind: 'formula',
      name: 'Congruence mod n',
      latex: 'a \\equiv b \\pmod{n} \\iff n \\mid (a - b)',
      note: 'The canonical equivalence: same remainder on division by n. Mod 3 on {0, …, 11}: the classes {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11} — 3 classes × 4 members = 12. The count of classes on ℤ is the modulus n; the divisor decides the census.',
    },
    {
      kind: 'formula',
      name: 'The class theorem',
      latex: '[a] = [b] \\iff a \\sim b, \\qquad [a] = [b] \\text{ or } [a] \\cap [b] = \\varnothing',
      note: 'Classes are equal or disjoint — never partially overlapping: a shared element x forces a ~ x ~ b and merges the boxes. Witness: 7 ~ 1 so [7] = [1] = {1, 4, 7, 10}, while [1] ∩ [2] = ∅. The theorem is what makes classes the blocks of a partition and the quotient map a function.',
    },
    {
      kind: 'formula',
      name: 'The partition law',
      latex: 'A = \\bigsqcup_{a \\in A} [a], \\qquad \\text{blocks nonempty, disjoint, exhaustive}',
      note: 'The fundamental theorem: the classes of an equivalence relation tile the ground — disjoint and exhaustive — and conversely every partition names its same-block relation, the two constructions mutually inverse. Counting sides: Bell(3) = 5 partitions of a 3-set, Bell(4) = 15 of a 4-set — by the bijection, exactly as many equivalence relations.',
    },
    {
      kind: 'formula',
      name: 'The quotient set and the quotient map',
      latex: 'A/\\!\\sim = \\{[a] : a \\in A\\}, \\qquad \\pi(a) = [a]',
      note: 'The quotient set carries one point per class: mod 3 on {0, …, 11} gives 3 classes; mod 12 on ℤ gives the twelve hours of the clock. π is well-defined exactly because the classes partition A — the function property and the partition property are one law in two grammars; the kernel of π is ~ itself.',
    },
    {
      kind: 'formula',
      name: 'The fraction relation',
      latex: '(a, b) \\sim (c, d) \\iff ad = bc',
      note: 'The decree that builds the rationals: the pinned witnesses 1/2 ~ 2/4 (1·4 = 2·2 = 4) and 2/4 ~ 3/6 (2·6 = 3·4 = 12) chain into 1/2 ~ 3/6 — one rational, many fractions. Transitivity is the cross-multiplication lemma: multiply through, cancel the positive d. The classes are the rationals; reducing a fraction changes the representative, never the class.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'equivalence relation', def: 'A relation that is reflexive, symmetric and transitive — the definition law, a conjunction with every clause load-bearing. Reflexivity puts every element in its own class; symmetry makes sameness mutual; transitivity keeps chains of sameness whole. Canonical witness: congruence mod 3 on {0, …, 11}; canonical impostor: a relation with (0,1) but not (1,0) — symmetric fails, and with it the whole theory. The other great family (5.3) swaps symmetry for antisymmetry and builds order instead of sameness.' },
        { term: 'equivalence class', def: 'For an equivalence relation ~ on A: the class of a is [a] = {x ∈ A : x ~ a} — everything the decree counts as the same as a. Pinned: [7] = {1, 4, 7, 10} under mod 3 on {0, …, 11}. Any member is a valid REPRESENTATIVE — [1] = [4] = [7] = [10] — and the class theorem says exactly when two names name one box: [a] = [b] iff a ~ b.' },
        { term: 'partition', def: 'A collection of nonempty, pairwise disjoint blocks whose union is the whole ground — disjoint and exhaustive, every element in exactly one block. The classes of any equivalence relation form a partition (the fundamental theorem), and every partition names an equivalence relation (same block) — the two constructions are mutually inverse. A 3-set owns Bell(3) = 5 partitions; a 4-set owns Bell(4) = 15.' },
        { term: 'quotient set', def: 'The set of all classes: A/~ = {[a] : a ∈ A} — the ground with each class collapsed to a point. Mod 3 on {0, …, 11} gives a quotient set that carries 3 classes; ℤ/12ℤ is the twelve-hour clock. The quotient set is where the structure survives the collapse: class arithmetic [a] + [b] = [a + b] is well-defined because the classes partition.' },
        { term: 'congruence mod n', def: 'a ≡ b (mod n) iff n divides a − b — same remainder on division by n. An equivalence relation for every n, with exactly n classes on ℤ: [0], [1], …, [n − 1]. Arithmetic and Number Systems kept the residue register for centuries before the law was written; this lesson shows the register is a partition and the clock a quotient.' },
        { term: 'the fraction relation', def: 'The fraction relation (a,b) ~ (c,d) iff ad = bc — the crosswise products equal — on pairs of positive integers. An equivalence relation (transitivity by the cross-multiplication lemma), whose classes are the positive rationals: 1/2 ~ 2/4 (1·4 = 2·2 = 4) and 2/4 ~ 3/6 (2·6 = 3·4 = 12) — one rational, many fractions. Foundation Mathematics taught the moves; the equivalence law is what makes them legal.' },
        { term: 'Bell numbers', def: 'The partition counts: B(0) = 1, B(1) = 1, B(2) = 2, B(3) = 5, B(4) = 15, B(5) = 52 — the register. By the bijection, also the counts of equivalence relations. The Stirling decomposition by block count is the anatomy: B(4) = S(4,1) + S(4,2) + S(4,3) + S(4,4) = 1 + 7 + 6 + 1 = 15; the recurrence B(n + 1) = Σ C(n, k) B(k) climbs it.' },
        { term: 'the class theorem', def: '[a] = [b] iff a ~ b, and any two classes are equal or disjoint — [a] = [b] or [a] ∩ [b] = ∅; partial overlap is impossible, because a shared element x forces a ~ x ~ b and merges the boxes. The proof spends all three clauses: membership by reflexivity, the merge by symmetry and transitivity. This is the theorem that turns classes into the blocks of a partition and makes the quotient map well-defined.' },
        { term: 'representative', def: 'Any member of a class may name it: [7] = [1] = [4] = [10] on the pinned ground. The freedom is the class theorem in use — and the working name on the CS shelf is canonical form: reduce the fraction, normalise the record, canonicalise the path — choose one representative per class and route everything to it. A proof that opens with any representative of a class is a proof about the class.' },
        { term: 'quotient map', def: 'The function π : A → A/~ given by π(a) = [a] — twelve elements in, three classes out on the pinned ground, π(7) = [1]. Well-defined because the classes partition A (no element lands twice, every element lands); its kernel is the original relation: π(a) = π(b) iff a ~ b. Topology generalises it to quotient spaces; the CS shelf runs it as the hash function.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one defined the decree — reflexive AND symmetric AND transitive — and audited congruence mod 3 on {0, …, 11}: the classes {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11}, the clock drawing them as three squares, the divisor dialling the coarseness. Section two built the class machine: [7] = {1, 4, 7, 10} computed three ways, the class theorem [a] = [b] iff a ~ b proved from the three clauses — witness 7 ~ 1 so [7] = [1] — the dichotomy of equal-or-disjoint classes, and the quotient set with its 3 classes and the map π that collapses the ground onto it. Section three said the partition word — disjoint and exhaustive blocks — and proved the bridge: relations and partitions are one subject, a bijection; then counted: Bell(3) = 5 drawn in full, Bell(4) = 15 by the Stirling register, the Bell register 1, 2, 5, 15, 52 climbed by its recurrence. Section four built a number system: the fraction relation (a,b) ~ (c,d) iff ad = bc, transitivity by cross-multiplication, 1/2 ~ 2/4 (1·4 = 2·2 = 4) and 2/4 ~ 3/6 (2·6 = 3·4 = 12) — one rational, many fractions, the rationals revealed as classes. Section five named the quotient world: ℤ/nℤ and its class arithmetic, the mod-12 clock on the reader’s wrist, Topology’s quotient spaces, the CS shelf’s hash buckets, and the kernel theorem — equivalence relations are exactly the classifications. Section six read the exam register: class counts, partition counts, property checks, and the three traps that guard them. The sameness world is built, and 5.3 opens the order world one property away. The classes are yours.',
    },
  ],
}
