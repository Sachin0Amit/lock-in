import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm501 property-world hues per the master plan;   */
/* consts named dm501c / f501 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm501c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f501 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm501 SVG helpers (plain text only — no carets, minus is U+2212;   */
/* the halo variant strokes white BEHIND the glyph via paint-order)   */
/* ------------------------------------------------------------------ */
const dm501Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm501c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f501}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm501Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm501c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f501}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm501c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm501Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm501c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm501Dot = (x: number, y: number, color = dm501c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm501Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm501Badge = (
  x: number, y: number, s: string,
  fill = dm501c.panel, stroke = dm501c.teal, color = dm501c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm501Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm501Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm501Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm501c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm501Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm501Smooth = (
  pts: Array<[number, number]>, color = dm501c.green, w = 2.6, dash = '',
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
const dm501Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the set-of-pairs picture: the 9 cells of A × A on  */
/* the ground {1, 2, 3}, five filled with the pinned pairs of R, four   */
/* left empty — membership drawn as geometry                          */
/* ------------------------------------------------------------------ */
const dm501F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm501Txt(380, 18, 'THE SET-OF-PAIRS PICTURE — THE 9 CELLS OF A × A, FIVE CARRYING R', 12.5, dm501c.ink, 'middle', '700'))
  // left panel — the 3 × 3 grid of ordered pairs
  parts.push(dm501Rect(26, 40, 330, 300, 10, dm501c.panel, 0.5, dm501c.sep, 1.6))
  parts.push(dm501Txt(191, 62, 'A × A — THE 9 ORDERED PAIRS, GRIDDED', 10.5, dm501c.tealInk, 'middle', '700'))
  const colX = [126, 210, 294]
  const rowY = [96, 168, 240]
  for (let j = 0; j < 3; j++) parts.push(dm501Txt(colX[j], 84, `b = ${j + 1}`, 10, dm501c.mid, 'middle', '700'))
  for (let i = 0; i < 3; i++) parts.push(dm501Txt(66, rowY[i] + 34, `a = ${i + 1}`, 10, dm501c.mid, 'end', '700'))
  const inR: Record<string, boolean> = {
    '1,1': true, '1,2': true, '1,3': false,
    '2,1': false, '2,2': true, '2,3': true,
    '3,1': false, '3,2': false, '3,3': true,
  }
  for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
      const key = `${i},${j}`
      const x = colX[j - 1] - 38, y = rowY[i - 1]
      if (inR[key]) {
        parts.push(dm501Rect(x, y, 76, 58, 8, dm501c.panel2, 1, dm501c.green, 2.2))
        parts.push(dm501Txt(colX[j - 1], y + 34, `(${i},${j})`, 12, dm501c.ink, 'middle', '700'))
      } else {
        parts.push(dm501Rect(x, y, 76, 58, 8, dm501c.white, 1, dm501c.faint, 1.4))
        parts.push(dm501Txt(colX[j - 1], y + 34, `(${i},${j})`, 11, dm501c.mid, 'middle'))
      }
    }
  }
  parts.push(dm501Txt(191, 322, 'filled cell = the pair is IN R (5) · empty = refused (4)', 9.5, dm501c.ink, 'middle'))
  // right panel — R written out as the set of pairs it is
  parts.push(dm501Rect(370, 40, 364, 300, 10, dm501c.white, 0.9, dm501c.sep, 1.6))
  parts.push(dm501Txt(552, 62, 'R WRITTEN AS A SET — THE 5 KEPT PAIRS', 10.5, dm501c.tealInk, 'middle', '700'))
  const chip = (x: number, y: number, s: string, hot: boolean): string =>
    dm501Rect(x - 36, y - 14, 72, 28, 7, hot ? dm501c.panel2 : dm501c.white, 1, hot ? dm501c.orange : dm501c.tealInk, hot ? 2 : 1.6) +
    dm501Txt(x, y + 4.5, s, 11.5, dm501c.ink, 'middle', '700')
  parts.push(dm501Txt(456, 92, 'the three loops', 10, dm501c.green, 'middle', '700'))
  parts.push(chip(456, 118, '(1,1)', false))
  parts.push(chip(456, 148, '(2,2)', false))
  parts.push(chip(456, 178, '(3,3)', false))
  parts.push(dm501Txt(540, 122, 'a loop: (a, a) — the pair ties an', 9.5, dm501c.ink, 'start'))
  parts.push(dm501Txt(540, 138, 'element to itself: reflexivity’s pairs', 9.5, dm501c.ink, 'start'))
  parts.push(dm501Txt(540, 182, 'every element here carries its loop', 9.5, dm501c.mid, 'start'))
  parts.push(dm501Txt(456, 212, 'the two strict arrows', 10, dm501c.green, 'middle', '700'))
  parts.push(chip(456, 238, '(1,2)', true))
  parts.push(chip(456, 268, '(2,3)', true))
  parts.push(dm501Txt(540, 242, 'a strict pair: a ≠ b, the arrow', 9.5, dm501c.ink, 'start'))
  parts.push(dm501Txt(540, 258, 'runs one way — direction is everything', 9.5, dm501c.ink, 'start'))
  parts.push(dm501Badge(552, 296, 'R — 5 OF THE 9 PAIRS OF A × A', dm501c.panel, dm501c.green, dm501c.green, 9.5))
  // census strip
  parts.push(dm501Rect(26, 354, 708, 46, 8, dm501c.panel2, 0.9, dm501c.amber, 1.8))
  parts.push(dm501Txt(380, 372, 'A = {1, 2, 3}: the product A × A carries 3 · 3 = 9 pairs — R keeps five: the loops (1,1), (2,2), (3,3) and the arrows (1,2), (2,3)', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 390, 'the four refused pairs — (1,3), (2,1), (3,1), (3,2): two fall to the symmetric closure, one to the transitive, one to none', 9.5, dm501c.tealInk, 'middle'))
  parts.push(dm501Txt(380, 420, 'a relation is a SET of pairs: order inside each pair matters, order among the pairs does not — and membership is all there is', 10, dm501c.ink, 'middle'))
  return dm501Svg(760, 432, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the digraph of R: loops at every node, the two     */
/* one-way arrows drawn, and the missing reverses + the missing        */
/* shortcut exposed as crossed dashed arcs                            */
/* ------------------------------------------------------------------ */
const dm501F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const arcArrow = (
    x1: number, y1: number, mx: number, my: number, x2: number, y2: number,
    color: string, dash = '',
  ): string => {
    const dx = x2 - mx, dy = y2 - my
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const hx = x2 - 10 * ux, hy = y2 - 10 * uy
    const p1x = x2 - 12 * ux + 4.5 * uy, p1y = y2 - 12 * uy - 4.5 * ux
    const p2x = x2 - 12 * ux - 4.5 * uy, p2y = y2 - 12 * uy + 4.5 * ux
    const pts: Array<[number, number]> = [[x1, y1], [mx, my], [hx, hy]]
    return dm501Smooth(pts, color, 2.2, dash) +
      `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
  }
  parts.push(dm501Txt(380, 18, 'THE DIGRAPH OF R — THREE LOOPS, TWO ONE-WAY ARROWS, THE MISSING REVERSES EXPOSED', 12.5, dm501c.ink, 'middle', '700'))
  // main panel — the drawing of what R holds, plus what it refuses
  parts.push(dm501Rect(26, 38, 474, 316, 10, dm501c.panel, 0.4, dm501c.sep, 1.6))
  parts.push(dm501Txt(263, 58, 'THE DRAWING — WHAT R HOLDS, AND WHAT IT REFUSES', 10.5, dm501c.tealInk, 'middle', '700'))
  const node = (x: number, y: number, s: string): string =>
    `<circle cx="${x}" cy="${y - 16}" r="8" fill="none" stroke="${dm501c.teal}" stroke-width="1.8"/>` +
    dm501Rect(x - 15, y - 14, 30, 28, 8, dm501c.white, 1, dm501c.tealInk, 2) +
    dm501Txt(x, y + 5, s, 13.5, dm501c.ink, 'middle', '700')
  parts.push(node(140, 285, '1'))
  parts.push(node(288, 130, '2'))
  parts.push(node(436, 285, '3'))
  // the two honest arrows
  parts.push(dm501Arrow(157, 271, 271, 144, dm501c.green, 2.8))
  parts.push(dm501Arrow(305, 144, 419, 271, dm501c.green, 2.8))
  parts.push(dm501Halo(170, 160, 'the pair (1,2)', 9.5, dm501c.green, 'middle', '700'))
  parts.push(dm501Halo(406, 160, 'the pair (2,3)', 9.5, dm501c.green, 'middle', '700'))
  // the missing reverses, drawn as crossed dashed arcs
  parts.push(arcArrow(283, 148, 238, 231, 150, 272, dm501c.red, '7 5'))
  parts.push(dm501Line(229, 222, 247, 240, dm501c.red, 2.2))
  parts.push(dm501Line(247, 222, 229, 240, dm501c.red, 2.2))
  parts.push(dm501Txt(238, 258, 'missing (2,1)', 8.5, dm501c.red, 'middle', '700'))
  parts.push(arcArrow(425, 272, 338, 231, 293, 148, dm501c.red, '7 5'))
  parts.push(dm501Line(329, 222, 347, 240, dm501c.red, 2.2))
  parts.push(dm501Line(347, 222, 329, 240, dm501c.red, 2.2))
  parts.push(dm501Txt(338, 258, 'missing (3,2)', 8.5, dm501c.red, 'middle', '700'))
  // the missing shortcut 1 to 3
  parts.push(arcArrow(160, 296, 288, 352, 416, 296, dm501c.orange, '7 5'))
  parts.push(dm501Line(279, 320, 297, 336, dm501c.orange, 2.2))
  parts.push(dm501Line(297, 320, 279, 336, dm501c.orange, 2.2))
  parts.push(dm501Halo(288, 344, 'the missing shortcut (1,3) — transitivity’s demand', 9, dm501c.orange, 'middle', '700'))
  // right panel — the census read off
  parts.push(dm501Rect(520, 38, 214, 316, 10, dm501c.panel2, 0.5, dm501c.orange, 1.6))
  parts.push(dm501Txt(627, 58, 'THE CENSUS, READ OFF', 10.5, dm501c.tealInk, 'middle', '700'))
  parts.push(dm501Txt(627, 84, 'REFLEXIVE ✓ — three loops', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(627, 106, 'SYMMETRIC ✗ — (2,1) absent', 9.5, dm501c.red, 'middle', '700'))
  parts.push(dm501Txt(627, 128, 'ANTISYMMETRIC ✓ — no returns', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(627, 150, 'TRANSITIVE ✗ — (1,3) absent', 9.5, dm501c.red, 'middle', '700'))
  parts.push(dm501Line(540, 166, 714, 166, dm501c.sep, 1.6))
  parts.push(dm501Txt(627, 186, 'THE FOUR REFUSED PAIRS', 9.5, dm501c.tealInk, 'middle', '700'))
  parts.push(dm501Txt(627, 210, '(2,1) — the symmetric closure draws it', 9, dm501c.ink, 'middle'))
  parts.push(dm501Txt(627, 232, '(3,2) — the symmetric closure draws it', 9, dm501c.ink, 'middle'))
  parts.push(dm501Txt(627, 254, '(1,3) — the transitive closure draws it', 9, dm501c.ink, 'middle'))
  parts.push(dm501Txt(627, 276, '(3,1) — NO closure ever draws it', 9, dm501c.orange, 'middle', '700'))
  parts.push(dm501Badge(627, 316, 'LOOPS + ARROWS = THE WHOLE STORY', dm501c.white, dm501c.green, dm501c.green, 8.5))
  // census strip
  parts.push(dm501Rect(26, 366, 708, 46, 8, dm501c.panel2, 0.9, dm501c.amber, 1.8))
  parts.push(dm501Txt(380, 384, 'the digraph stores R: one node per element, one arrow per ordered pair, one loop per (a, a) — nothing else is drawn', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 402, 'the two red arcs are what R refuses — the closure machines will draw (2,1), (3,2) and (1,3); (3,1) no closure ever draws', 9.5, dm501c.tealInk, 'middle'))
  parts.push(dm501Txt(380, 432, 'read the census off the drawing: three loops — reflexive ✓ · the arrow 1 → 2 without its return — NOT symmetric ✗ · no mutual arrows — antisymmetric ✓', 10, dm501c.ink, 'middle'))
  return dm501Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the four-property census panels: R checked         */
/* against each of the four questions, verdict by verdict, witness by  */
/* witness                                                             */
/* ------------------------------------------------------------------ */
const dm501F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm501Txt(380, 18, 'THE FOUR-PROPERTY CENSUS — R UNDER ALL FOUR QUESTIONS, VERDICT BY VERDICT', 12.5, dm501c.ink, 'middle', '700'))
  const panel = (
    x: number, y: number, name: string, clause: string, w1: string, w2: string,
    verdict: string, good: boolean,
  ): string => {
    const p: string[] = []
    p.push(dm501Rect(x, y, 354, 176, 10, good ? dm501c.panel : dm501c.panel2, 0.5, dm501c.sep, 1.6))
    p.push(dm501Txt(x + 177, y + 24, name, 11.5, dm501c.tealInk, 'middle', '700'))
    p.push(dm501Txt(x + 177, y + 48, clause, 11, dm501c.mid, 'middle', '700'))
    p.push(dm501Txt(x + 177, y + 74, w1, 9.5, dm501c.ink, 'middle'))
    p.push(dm501Txt(x + 177, y + 92, w2, 9.5, dm501c.ink, 'middle'))
    p.push(dm501Badge(x + 177, y + 128, verdict, dm501c.white, good ? dm501c.green : dm501c.red, good ? dm501c.green : dm501c.red, 10))
    p.push(dm501Txt(x + 177, y + 160, good ? 'holds on R' : 'fails on R', 9, dm501c.mid, 'middle', '700'))
    return p.join('')
  }
  parts.push(panel(26, 36, '1 · REFLEXIVE', '∀a ∈ A: (a, a) ∈ R', 'the loops (1,1), (2,2), (3,3) — all three', 'present: every element ties to itself', 'REFLEXIVE ✓', true))
  parts.push(panel(380, 36, '2 · SYMMETRIC', '∀a, b: (a, b) ∈ R ⟹ (b, a) ∈ R', 'the arrow 1 → 2 runs but 2 → 1 never does:', '(1,2) ∈ R and (2,1) ∉ R — the witness pair', 'NOT SYMMETRIC ✗', false))
  parts.push(panel(26, 224, '3 · ANTISYMMETRIC', '∀a ≠ b: (a, b), (b, a) never both in R', 'the strict pairs (1,2), (2,3) — neither', 'carries its reverse: no mutual arrows', 'ANTISYMMETRIC ✓', true))
  parts.push(panel(380, 224, '4 · TRANSITIVE', '∀a, b, c: (a, b), (b, c) ∈ R ⟹ (a, c) ∈ R', '(1,2) ∈ R and (2,3) ∈ R — the chain runs —', 'but (1,3) ∉ R: the shortcut never arrived', 'NOT TRANSITIVE ✗', false))
  parts.push(dm501Rect(26, 412, 708, 40, 8, dm501c.panel2, 0.9, dm501c.amber, 1.8))
  parts.push(dm501Txt(380, 428, 'two of four hold — reflexive ✓ and antisymmetric ✓, symmetric ✗ and transitive ✗: one property short of the order world', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 444, 'lesson 5.3 draws, two short of the equivalence world lesson 5.2 partitions — and the closure machine of the next section prices the repairs', 9.5, dm501c.tealInk, 'middle'))
  parts.push(dm501Txt(380, 470, 'the census is the chapter’s customs officer: it decides which world a relation belongs to before any repair is attempted', 10, dm501c.ink, 'middle'))
  return dm501Svg(760, 484, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the closure machine: R feeding three repairs, the  */
/* added pairs highlighted — nothing, (2,1) + (3,2), (1,3)             */
/* ------------------------------------------------------------------ */
const dm501F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm501Txt(380, 18, 'THE CLOSURE MACHINE — THREE REPAIRS, THREE PRICES: 0 PAIRS, 2 PAIRS, 1 PAIR', 12.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Rect(230, 34, 300, 36, 8, dm501c.white, 1, dm501c.green, 2))
  parts.push(dm501Txt(380, 57, 'R = {(1,1), (2,2), (3,3), (1,2), (2,3)} — 5 PAIRS', 10.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Arrow(356, 70, 148, 102, dm501c.amber, 2.4))
  parts.push(dm501Arrow(380, 70, 380, 102, dm501c.amber, 2.4))
  parts.push(dm501Arrow(404, 70, 612, 102, dm501c.amber, 2.4))
  // panel 1 — the reflexive closure
  parts.push(dm501Rect(26, 108, 220, 246, 10, dm501c.panel, 0.5, dm501c.sep, 1.6))
  parts.push(dm501Txt(136, 130, 'REFLEXIVE CLOSURE', 11, dm501c.tealInk, 'middle', '700'))
  parts.push(dm501Txt(136, 152, 'r(R) = R ∪ Δ', 12, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(136, 174, 'Δ = {(1,1), (2,2), (3,3)}', 9.5, dm501c.mid, 'middle'))
  parts.push(dm501Txt(136, 194, 'every loop already in R', 9.5, dm501c.ink, 'middle'))
  parts.push(dm501Rect(46, 208, 180, 30, 6, dm501c.panel2, 1, dm501c.orange, 1.8))
  parts.push(dm501Txt(136, 228, 'ADDS: NOTHING — 0 PAIRS', 10.5, dm501c.orange, 'middle', '700'))
  parts.push(dm501Txt(136, 258, 'r(R) = R — still 5 pairs', 10, dm501c.ink, 'middle'))
  parts.push(dm501Badge(136, 288, 'THE EMPTY REPAIR ✓', dm501c.white, dm501c.green, dm501c.green, 9))
  parts.push(dm501Txt(136, 318, 'reflexivity was never broken', 8.5, dm501c.mid, 'middle'))
  parts.push(dm501Txt(136, 336, 'on this ground', 8.5, dm501c.mid, 'middle'))
  // panel 2 — the symmetric closure
  parts.push(dm501Rect(270, 108, 220, 246, 10, dm501c.panel, 0.5, dm501c.sep, 1.6))
  parts.push(dm501Txt(380, 130, 'SYMMETRIC CLOSURE', 11, dm501c.tealInk, 'middle', '700'))
  parts.push(dm501Txt(380, 152, 's(R) = R ∪ R⁻¹', 12, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 174, 'R⁻¹ mirrors every pair:', 9.5, dm501c.mid, 'middle'))
  parts.push(dm501Txt(380, 192, 'the loops return, the arrows swap', 9.5, dm501c.mid, 'middle'))
  parts.push(dm501Rect(290, 208, 180, 30, 6, dm501c.panel2, 1, dm501c.orange, 1.8))
  parts.push(dm501Txt(380, 228, 'ADDS: (2,1) AND (3,2)', 10.5, dm501c.orange, 'middle', '700'))
  parts.push(dm501Txt(380, 258, 's(R) — 7 pairs: 5 + 2 returns', 10, dm501c.ink, 'middle'))
  parts.push(dm501Badge(380, 288, 'THE TWO RETURNS DRAWN ✓', dm501c.white, dm501c.green, dm501c.green, 9))
  parts.push(dm501Txt(380, 318, 'every arrow now runs both ways', 8.5, dm501c.mid, 'middle'))
  parts.push(dm501Txt(380, 336, 'but s(R) is NOT transitive yet', 8.5, dm501c.mid, 'middle'))
  // panel 3 — the transitive closure
  parts.push(dm501Rect(514, 108, 220, 246, 10, dm501c.panel, 0.5, dm501c.sep, 1.6))
  parts.push(dm501Txt(624, 130, 'TRANSITIVE CLOSURE', 11, dm501c.tealInk, 'middle', '700'))
  parts.push(dm501Txt(624, 152, 't(R) = R ∪ R² ∪ ⋯ ∪ Rⁿ', 12, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(624, 174, 'the 2-path 1 → 2 → 3 runs', 9.5, dm501c.mid, 'middle'))
  parts.push(dm501Txt(624, 192, 'the shortcut (1,3) is demanded', 9.5, dm501c.mid, 'middle'))
  parts.push(dm501Rect(534, 208, 180, 30, 6, dm501c.panel2, 1, dm501c.orange, 1.8))
  parts.push(dm501Txt(624, 228, 'ADDS: (1,3) — 1 PAIR', 10.5, dm501c.orange, 'middle', '700'))
  parts.push(dm501Txt(624, 258, 't(R) — 6 pairs: 5 + the shortcut', 10, dm501c.ink, 'middle'))
  parts.push(dm501Badge(624, 288, 'THE SHORTCUT DRAWN ✓', dm501c.white, dm501c.green, dm501c.green, 9))
  parts.push(dm501Txt(624, 318, 'the path ladder of the', 8.5, dm501c.mid, 'middle'))
  parts.push(dm501Txt(624, 336, 'derivation below', 8.5, dm501c.mid, 'middle'))
  // census strip
  parts.push(dm501Rect(26, 366, 708, 46, 8, dm501c.panel2, 0.9, dm501c.amber, 1.8))
  parts.push(dm501Txt(380, 384, 'the prices: r(R) adds NOTHING — R was born reflexive · s(R) adds exactly (2,1) and (3,2) · t(R) adds exactly (1,3)', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 402, 'each closure is the SMALLEST superset holding its property — add fewer pairs and the property still fails; add more and you have overshot', 9.5, dm501c.tealInk, 'middle'))
  parts.push(dm501Txt(380, 430, 'and (3,1)? added by no machine: no path runs out of 3, and nothing in R mirrors it — the closures claim three of the four refused pairs', 10, dm501c.ink, 'middle'))
  return dm501Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the divisibility digraph on {1, 2, 3, 6}: all     */
/* nine pairs drawn — four loops, four covers, and the transitive      */
/* edge (1,6) that R’s missing (1,3) foreshadowed                     */
/* ------------------------------------------------------------------ */
const dm501F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm501Txt(380, 18, 'THE DIVISIBILITY PREVIEW — ALL 9 PAIRS OF “a DIVIDES b” ON {1, 2, 3, 6}', 12.5, dm501c.ink, 'middle', '700'))
  // left panel — the digraph with all nine pairs
  parts.push(dm501Rect(26, 38, 420, 330, 10, dm501c.panel, 0.45, dm501c.sep, 1.6))
  parts.push(dm501Txt(236, 58, 'THE DIGRAPH — 4 LOOPS + 5 ARROWS', 10.5, dm501c.tealInk, 'middle', '700'))
  const dNode = (x: number, y: number, s: string): string =>
    `<circle cx="${x}" cy="${y - 16}" r="8" fill="none" stroke="${dm501c.teal}" stroke-width="1.8"/>` +
    dm501Rect(x - 15, y - 14, 30, 28, 8, dm501c.white, 1, dm501c.tealInk, 2) +
    dm501Txt(x, y + 5, s, 13.5, dm501c.ink, 'middle', '700')
  parts.push(dNode(236, 96, '6'))
  parts.push(dNode(130, 180, '2'))
  parts.push(dNode(342, 180, '3'))
  parts.push(dNode(236, 320, '1'))
  parts.push(dm501Arrow(222, 306, 146, 198, dm501c.green, 2.6))
  parts.push(dm501Arrow(250, 306, 326, 198, dm501c.green, 2.6))
  parts.push(dm501Arrow(146, 162, 222, 112, dm501c.green, 2.6))
  parts.push(dm501Arrow(326, 162, 250, 112, dm501c.green, 2.6))
  parts.push(dm501Halo(168, 250, '1 | 2', 9, dm501c.green, 'middle', '700'))
  parts.push(dm501Halo(304, 250, '1 | 3', 9, dm501c.green, 'middle', '700'))
  parts.push(dm501Halo(168, 130, '2 | 6', 9, dm501c.green, 'middle', '700'))
  parts.push(dm501Halo(304, 130, '3 | 6', 9, dm501c.green, 'middle', '700'))
  parts.push(dm501Arrow(236, 302, 236, 126, dm501c.orange, 2.4, '6 4'))
  parts.push(dm501Halo(236, 240, '(1,6): demanded by 1 | 2 | 6 — PRESENT ✓', 9, dm501c.orange, 'middle', '700'))
  parts.push(dm501Txt(236, 344, 'the contrast that runs the chapter: in R the demanded shortcut (1,3) was MISSING —', 8.5, dm501c.ink, 'middle'))
  parts.push(dm501Txt(236, 358, 'here the demanded shortcut (1,6) IS PRESENT — that is the whole difference', 8.5, dm501c.ink, 'middle'))
  // right panel — the census
  parts.push(dm501Rect(466, 38, 268, 330, 10, dm501c.white, 0.9, dm501c.sep, 1.6))
  parts.push(dm501Txt(600, 58, 'THE 9 PAIRS, CENSUSED', 10.5, dm501c.tealInk, 'middle', '700'))
  parts.push(dm501Txt(600, 82, 'the 4 loops:', 9.5, dm501c.mid, 'middle', '700'))
  const mchip = (x: number, y: number, s: string, hot: boolean): string =>
    dm501Rect(x - 27, y - 13, 54, 26, 6, hot ? dm501c.panel2 : dm501c.white, 1, hot ? dm501c.orange : dm501c.green, hot ? 2 : 1.6) +
    dm501Txt(x, y + 4, s, 10.5, dm501c.ink, 'middle', '700')
  parts.push(mchip(500, 108, '(1,1)', false))
  parts.push(mchip(566, 108, '(2,2)', false))
  parts.push(mchip(632, 108, '(3,3)', false))
  parts.push(mchip(698, 108, '(6,6)', false))
  parts.push(dm501Txt(600, 138, 'the 5 strict arrows:', 9.5, dm501c.mid, 'middle', '700'))
  parts.push(mchip(500, 164, '(1,2)', false))
  parts.push(mchip(566, 164, '(1,3)', false))
  parts.push(mchip(632, 164, '(2,6)', false))
  parts.push(mchip(698, 164, '(3,6)', false))
  parts.push(mchip(500, 196, '(1,6)', true))
  parts.push(dm501Txt(612, 200, 'the transitive edge — 1 | 2 | 6', 9, dm501c.orange, 'start', '700'))
  parts.push(dm501Txt(600, 240, 'REFLEXIVE ✓ — 4 loops', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(600, 262, 'ANTISYMMETRIC ✓ — no reverses', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(600, 284, 'TRANSITIVE ✓ — (1,6) present', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Badge(600, 316, 'A PARTIAL ORDER — 5.3’S GROUND', dm501c.white, dm501c.green, dm501c.green, 8.5))
  parts.push(dm501Txt(600, 344, '2 ∤ 3 and 3 ∤ 2 — incomparable', 9.5, dm501c.tealInk, 'middle', '700'))
  // census strip
  parts.push(dm501Rect(26, 380, 708, 30, 8, dm501c.panel2, 0.9, dm501c.amber, 1.8))
  parts.push(dm501Txt(380, 400, 'the census: 4 loops + 5 strict arrows = 9 pairs — all three order properties hold: divisibility on {1, 2, 3, 6} is a partial order', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 424, 'the arithmetic counts it: 1 divides all four, 2 divides two, 3 divides two, 6 divides one — 4 + 2 + 2 + 1 = 9 pairs, every one pinned', 10, dm501c.ink, 'middle'))
  return dm501Svg(760, 440, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the zero-one matrices of R and of s(R) = R ∪ R⁻¹:  */
/* five 1s, then seven — the two added cells highlighted               */
/* ------------------------------------------------------------------ */
const dm501F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm501Txt(380, 18, 'THE ZERO-ONE MATRIX — R AND ITS SYMMETRIC CLOSURE R ∪ R⁻¹, CELL BY CELL', 12.5, dm501c.ink, 'middle', '700'))
  const grid = (
    ox: number, oy: number, rows: number[][], hot: Record<string, boolean>,
  ): string => {
    const g: string[] = []
    const colC = [ox + 124, ox + 194, ox + 264]
    const top = [oy, oy + 62, oy + 124]
    for (let j = 0; j < 3; j++) g.push(dm501Txt(colC[j], oy - 10, `${j + 1}`, 10.5, dm501c.mid, 'middle', '700'))
    for (let i = 0; i < 3; i++) g.push(dm501Txt(ox + 100, top[i] + 30, `${i + 1}`, 10.5, dm501c.mid, 'end', '700'))
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const v = rows[i][j]
        const key = `${i + 1},${j + 1}`
        const x = colC[j] - 28, y = top[i]
        if (v === 1) {
          const isHot = hot[key]
          g.push(dm501Rect(x, y, 56, 48, 6, isHot ? dm501c.orange : dm501c.green, 1, dm501c.tealInk, 2))
          g.push(dm501Txt(colC[j], y + 31, '1', 14, dm501c.white, 'middle', '700'))
        } else {
          g.push(dm501Rect(x, y, 56, 48, 6, dm501c.white, 1, dm501c.faint, 1.4))
          g.push(dm501Txt(colC[j], y + 31, '0', 13, dm501c.mid, 'middle'))
        }
      }
    }
    return g.join('')
  }
  // left panel — M of R
  parts.push(dm501Rect(26, 38, 354, 280, 10, dm501c.panel, 0.45, dm501c.sep, 1.6))
  parts.push(dm501Txt(203, 58, 'THE MATRIX OF R — FIVE 1s', 10.5, dm501c.tealInk, 'middle', '700'))
  parts.push(grid(96, 82, [[1, 1, 0], [0, 1, 1], [0, 0, 1]], {}))
  parts.push(dm501Txt(203, 278, 'the diagonal reads 1, 1, 1 — reflexive ✓', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(203, 298, 'M[1,2] = 1 but M[2,1] = 0 — a one-way arrow: NOT symmetric', 9.5, dm501c.red, 'middle', '700'))
  // right panel — M of s(R)
  parts.push(dm501Rect(404, 38, 330, 280, 10, dm501c.panel2, 0.5, dm501c.orange, 1.6))
  parts.push(dm501Txt(569, 58, 'THE MATRIX OF s(R) — SEVEN 1s', 10.5, dm501c.tealInk, 'middle', '700'))
  parts.push(grid(474, 82, [[1, 1, 0], [1, 1, 1], [0, 1, 1]], { '2,1': true, '3,2': true }))
  parts.push(dm501Txt(569, 278, 'the two new 1s — cells (2,1), (3,2): the returns', 9.5, dm501c.orange, 'middle', '700'))
  parts.push(dm501Txt(569, 298, 'the matrix is now mirror-symmetric: M = Mᵀ — symmetric ✓', 9.5, dm501c.ink, 'middle', '700'))
  // census strip
  parts.push(dm501Rect(26, 330, 708, 30, 8, dm501c.panel2, 0.9, dm501c.amber, 1.8))
  parts.push(dm501Txt(380, 350, 'read the properties off the matrix: diagonal all 1s = reflexive · M = Mᵀ = symmetric · off-diagonal 1s never paired = antisymmetric', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 382, 'the matrix of R⁻¹ is the transpose Mᵀ — rows and columns exchange seats; OR-ing a matrix with its transpose draws the symmetric closure, cell by cell', 10, dm501c.ink, 'middle'))
  return dm501Svg(760, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the 2-path census: the witness path 1 → 2 → 3, the  */
/* composite R², and the boolean product M ⊙ M lighting exactly the    */
/* new cell (1,3)                                                      */
/* ------------------------------------------------------------------ */
const dm501F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const arcArrow = (
    x1: number, y1: number, mx: number, my: number, x2: number, y2: number,
    color: string, dash = '',
  ): string => {
    const dx = x2 - mx, dy = y2 - my
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const hx = x2 - 10 * ux, hy = y2 - 10 * uy
    const p1x = x2 - 12 * ux + 4.5 * uy, p1y = y2 - 12 * uy - 4.5 * ux
    const p2x = x2 - 12 * ux - 4.5 * uy, p2y = y2 - 12 * uy + 4.5 * ux
    const pts: Array<[number, number]> = [[x1, y1], [mx, my], [hx, hy]]
    return dm501Smooth(pts, color, 2.4, dash) +
      `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
  }
  parts.push(dm501Txt(380, 18, 'THE 2-PATH CENSUS — R² COUNTS THE 2-PATHS, AND THE WITNESS (1,3) STANDS ALONE', 12.5, dm501c.ink, 'middle', '700'))
  // left panel — the witness path
  parts.push(dm501Rect(26, 38, 354, 300, 10, dm501c.panel, 0.45, dm501c.sep, 1.6))
  parts.push(dm501Txt(203, 58, 'THE WITNESS PATH', 10.5, dm501c.tealInk, 'middle', '700'))
  const node = (x: number, y: number, s: string): string =>
    `<circle cx="${x}" cy="${y - 15}" r="7" fill="none" stroke="${dm501c.teal}" stroke-width="1.8"/>` +
    dm501Rect(x - 14, y - 13, 28, 26, 8, dm501c.white, 1, dm501c.tealInk, 2) +
    dm501Txt(x, y + 5, s, 12.5, dm501c.ink, 'middle', '700')
  parts.push(node(110, 170, '1'))
  parts.push(node(203, 108, '2'))
  parts.push(node(296, 170, '3'))
  parts.push(dm501Arrow(124, 158, 189, 121, dm501c.green, 2.2))
  parts.push(dm501Arrow(217, 121, 282, 158, dm501c.green, 2.2))
  parts.push(arcArrow(122, 184, 203, 234, 284, 184, dm501c.amber))
  parts.push(dm501Halo(203, 228, 'the 2-path 1 → 2 → 3 — the composite banks (1,3)', 9, dm501c.amber, 'middle', '700'))
  parts.push(dm501Txt(203, 252, 'and every loop rides: R ⊆ R² — each pair re-delivers itself', 9.5, dm501c.ink, 'middle'))
  parts.push(dm501Txt(203, 274, 'R² = {(1,1), (1,2), (1,3), (2,2), (2,3), (3,3)} — six pairs', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(203, 296, 'the single new pair over R: (1,3) — and R² is exactly the ≤ relation', 9.5, dm501c.tealInk, 'middle'))
  // right panel — the boolean product
  parts.push(dm501Rect(410, 38, 324, 300, 10, dm501c.white, 0.9, dm501c.sep, 1.6))
  parts.push(dm501Txt(572, 58, 'THE BOOLEAN PRODUCT M ⊙ M', 10.5, dm501c.tealInk, 'middle', '700'))
  const colC = [524, 592, 660]
  const top = [94, 152, 210]
  const rows: number[][] = [[1, 1, 1], [0, 1, 1], [0, 0, 1]]
  for (let j = 0; j < 3; j++) parts.push(dm501Txt(colC[j], 84, `${j + 1}`, 10.5, dm501c.mid, 'middle', '700'))
  for (let i = 0; i < 3; i++) parts.push(dm501Txt(478, top[i] + 28, `${i + 1}`, 10.5, dm501c.mid, 'end', '700'))
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const hot = i === 0 && j === 2
      const v = rows[i][j]
      if (v === 1) {
        parts.push(dm501Rect(colC[j] - 27, top[i], 54, 46, 6, hot ? dm501c.orange : dm501c.green, 1, dm501c.tealInk, 2))
        parts.push(dm501Txt(colC[j], top[i] + 30, '1', 13.5, dm501c.white, 'middle', '700'))
      } else {
        parts.push(dm501Rect(colC[j] - 27, top[i], 54, 46, 6, dm501c.white, 1, dm501c.faint, 1.4))
        parts.push(dm501Txt(colC[j], top[i] + 30, '0', 12.5, dm501c.mid, 'middle'))
      }
    }
  }
  parts.push(dm501Txt(658, 102, 'NEW', 8.5, dm501c.orange, 'start', '700'))
  parts.push(dm501Txt(572, 276, 'M of R² = M ⊙ M — the OR over k of M[1,k] AND M[k,3]', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(572, 298, 'lights up at k = 2: M[1,2] = 1 AND M[2,3] = 1 — entry (1,3) = 1', 9.5, dm501c.tealInk, 'middle'))
  // census strip
  parts.push(dm501Rect(26, 350, 708, 30, 8, dm501c.panel2, 0.9, dm501c.amber, 1.8))
  parts.push(dm501Txt(380, 370, 'the ladder stabilises: R³ = R², so t(R) = R ∪ R² = R² — six pairs, the 5 originals plus exactly (1,3)', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 400, 'the general law: t(R) = R ∪ R² ∪ ⋯ ∪ Rⁿ on an n-element ground — no shortcut needs more than n arrows; the pinned R needed two rungs', 10, dm501c.ink, 'middle'))
  return dm501Svg(760, 416, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the representation census as a drawn table: each  */
/* property question and each closure, answered in the digraph column   */
/* and the matrix column — R’s verdicts running down the middle         */
/* ------------------------------------------------------------------ */
const dm501F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm501Txt(380, 18, 'THE REPRESENTATION CENSUS — EVERY QUESTION IN PAIRS, ANSWERED IN DIGRAPHS AND MATRICES', 12.5, dm501c.ink, 'middle', '700'))
  const cell = (x: number, y: number, w: number, h: number, fill: string, op: number): string =>
    dm501Rect(x, y, w, h, 0, fill, op, dm501c.sep, 1.2)
  // header row
  parts.push(cell(26, 40, 180, 34, dm501c.panel, 1))
  parts.push(cell(206, 40, 272, 34, dm501c.panel, 1))
  parts.push(cell(478, 40, 256, 34, dm501c.panel, 1))
  parts.push(dm501Txt(116, 62, 'THE CENSUS QUESTION', 10, dm501c.tealInk, 'middle', '700'))
  parts.push(dm501Txt(342, 62, 'THE DIGRAPH ANSWERS', 10, dm501c.tealInk, 'middle', '700'))
  parts.push(dm501Txt(606, 62, 'THE MATRIX ANSWERS', 10, dm501c.tealInk, 'middle', '700'))
  const row = (
    y: number, c1a: string, c1b: string, c2a: string, c2b: string, c3a: string, c3b: string, alt: boolean,
  ): void => {
    const fill = alt ? dm501c.white : dm501c.panel
    const op = alt ? 1 : 0.45
    parts.push(cell(26, y, 180, 54, fill, op))
    parts.push(cell(206, y, 272, 54, fill, op))
    parts.push(cell(478, y, 256, 54, fill, op))
    parts.push(dm501Txt(116, y + 22, c1a, 9.5, dm501c.ink, 'middle', '700'))
    parts.push(dm501Txt(116, y + 42, c1b, 9, dm501c.mid, 'middle'))
    parts.push(dm501Txt(342, y + 22, c2a, 9.5, dm501c.ink, 'middle', '700'))
    parts.push(dm501Txt(342, y + 42, c2b, 9, dm501c.mid, 'middle'))
    parts.push(dm501Txt(606, y + 22, c3a, 9.5, dm501c.ink, 'middle', '700'))
    parts.push(dm501Txt(606, y + 42, c3b, 9, dm501c.mid, 'middle'))
  }
  row(74, 'reflexive', 'every loop present?', 'a loop at every node', 'R ✓: loops on 1, 2, 3', 'diagonal all 1s', 'R reads 1, 1, 1 ✓', false)
  row(128, 'symmetric', 'every arrow returned?', 'no one-way arrows', 'R ✗: 1 → 2 runs alone', 'M = Mᵀ — the mirror test', 'R ✗: M[1,2] ≠ M[2,1]', true)
  row(182, 'antisymmetric', 'no mutual arrows?', 'arrows never both ways', 'R ✓: no strict pair returned', 'off-diagonal 1s never paired', 'R ✓ — no mirrored 1s', false)
  row(236, 'transitive', 'every shortcut present?', 'each path’s end-arrow drawn', 'R ✗: (1,3) absent', 'M ⊙ M sits at most at M', 'R ✗ at entry (1,3)', true)
  // separator band
  parts.push(dm501Rect(26, 290, 708, 24, 4, dm501c.panel2, 1, dm501c.orange, 1.4))
  parts.push(dm501Txt(380, 307, 'THE THREE CLOSURES — WHAT EACH MACHINE ADDS', 9.5, dm501c.orange, 'middle', '700'))
  row(314, 'r(R) = R ∪ Δ', 'the reflexive closure', 'draw the missing loops', 'on R: nothing to draw', 'OR in the identity matrix', 'on R: no change', false)
  row(368, 's(R) = R ∪ R⁻¹', 'the symmetric closure', 'draw the return arrows', 'on R: (2,1), (3,2)', 'OR in the transpose Mᵀ', 'two cells light up', true)
  row(422, 't(R) = R ∪ R² ∪ ⋯', 'the transitive closure', 'draw the path-end arrows', 'on R: (1,3) alone', 'the boolean powers — Warshall’s', 'the O(n³) machine', false)
  // census strip
  parts.push(dm501Rect(26, 484, 708, 30, 8, dm501c.panel2, 0.9, dm501c.amber, 1.8))
  parts.push(dm501Txt(380, 504, 'two storages, one mathematics: the digraph draws the intuition, the matrix runs the computation — every census question translates exactly', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 534, 'pick the storage per task: draw to see, multiply to compute — and the exam register hands you either and expects both', 10, dm501c.ink, 'middle'))
  return dm501Svg(760, 546, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the two closures of S = {(1,2), (2,3)}        */
/* computed: the loops and the returns, added pairs highlighted        */
/* ------------------------------------------------------------------ */
const dm501S1 = (): string => {
  const parts: string[] = []
  parts.push(dm501Txt(380, 16, 'S1 — THE TWO CLOSURES OF S = {(1,2), (2,3)}: THE LOOPS AND THE RETURNS', 12, dm501c.ink, 'middle', '700'))
  const chip = (x: number, y: number, s: string, hot: boolean): string =>
    dm501Rect(x - 34, y - 14, 68, 28, 7, hot ? dm501c.panel2 : dm501c.white, 1, hot ? dm501c.orange : dm501c.tealInk, hot ? 2.2 : 1.6) +
    dm501Txt(x, y + 4.5, s, 11.5, dm501c.ink, 'middle', '700')
  parts.push(dm501Txt(140, 42, 'S — 2 PAIRS', 10.5, dm501c.tealInk, 'middle', '700'))
  parts.push(chip(140, 76, '(1,2)', false))
  parts.push(chip(140, 106, '(2,3)', false))
  parts.push(dm501Txt(380, 42, 'r(S) = S ∪ Δ — 5 PAIRS', 10.5, dm501c.tealInk, 'middle', '700'))
  parts.push(chip(380, 76, '(1,2)', false))
  parts.push(chip(380, 106, '(2,3)', false))
  parts.push(chip(380, 140, '(1,1)', true))
  parts.push(chip(380, 170, '(2,2)', true))
  parts.push(chip(380, 200, '(3,3)', true))
  parts.push(dm501Txt(620, 42, 's(S) = S ∪ S⁻¹ — 4 PAIRS', 10.5, dm501c.tealInk, 'middle', '700'))
  parts.push(chip(620, 76, '(1,2)', false))
  parts.push(chip(620, 106, '(2,3)', false))
  parts.push(chip(620, 140, '(2,1)', true))
  parts.push(chip(620, 170, '(3,2)', true))
  parts.push(dm501Badge(380, 236, 'r(S): THE THREE LOOPS ADDED', dm501c.white, dm501c.green, dm501c.green, 9))
  parts.push(dm501Badge(620, 236, 's(S): THE TWO RETURNS ADDED', dm501c.white, dm501c.green, dm501c.green, 9))
  parts.push(dm501Txt(380, 264, 'r(S) adds the three missing loops — 3 pairs; s(S) adds the two missing returns — 2 pairs: each machine adds ONLY what its property demands', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 286, 'neither result is transitive yet — t(S) would add the shortcut (1,3), the level-three ladder', 9.5, dm501c.tealInk, 'middle'))
  return dm501Svg(760, 298, 'The two closures of S computed: the reflexive closure adds the three loops, the symmetric closure adds the two returns', 'Three columns of pair chips. Column one lists S as the two pairs (1,2) and (2,3). Column two lists the reflexive closure with the three added loops (1,1), (2,2), (3,3) highlighted — five pairs. Column three lists the symmetric closure with the two added returns (2,1) and (3,2) highlighted — four pairs. Text states each machine adds only what its property demands, and that neither result is transitive yet.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the property census run on a new relation:    */
/* T = {(1,1), (2,2), (3,3), (1,2), (2,1)} under all four questions    */
/* ------------------------------------------------------------------ */
const dm501S2 = (): string => {
  const parts: string[] = []
  parts.push(dm501Txt(380, 16, 'S2 — THE CENSUS RUN ON T = {(1,1), (2,2), (3,3), (1,2), (2,1)}: FOUR VERDICTS', 12, dm501c.ink, 'middle', '700'))
  const panel = (x: number, name: string, verdict: string, good: boolean, l1: string, l2: string, l3: string): void => {
    parts.push(dm501Rect(x, 34, 172, 196, 10, good ? dm501c.panel : dm501c.panel2, 0.55, dm501c.sep, 1.6))
    parts.push(dm501Txt(x + 86, 58, name, 10.5, dm501c.tealInk, 'middle', '700'))
    parts.push(dm501Badge(x + 86, 84, verdict, dm501c.white, good ? dm501c.green : dm501c.red, good ? dm501c.green : dm501c.red, 9.5))
    parts.push(dm501Txt(x + 86, 118, l1, 9, dm501c.ink, 'middle'))
    parts.push(dm501Txt(x + 86, 138, l2, 9, dm501c.ink, 'middle'))
    parts.push(dm501Txt(x + 86, 158, l3, 9, dm501c.mid, 'middle'))
  }
  panel(26, 'REFLEXIVE', '✓ HOLDS', true, 'all three loops present:', '(1,1), (2,2), (3,3)', 'the diagonal reads 1, 1, 1')
  panel(206, 'SYMMETRIC', '✓ HOLDS', true, 'the strict pair (1,2)', 'returns as (2,1)', 'every pair mutual or loop')
  panel(386, 'ANTISYMMETRIC', '✗ FAILS', false, 'the mutual pair (1,2), (2,1)', 'with 1 ≠ 2 — refuted', 'the one-line refutation')
  panel(566, 'TRANSITIVE', '✓ HOLDS', true, 'demands (1,1) and (2,2)', 'both present ✓', 'no shortcut missing')
  parts.push(dm501Rect(26, 244, 708, 30, 8, dm501c.panel2, 0.9, dm501c.amber, 1.8))
  parts.push(dm501Txt(380, 264, 'the census: reflexive ✓, symmetric ✓, antisymmetric ✗, transitive ✓ — the equivalence shape, 5.2’s world: classes {1, 2} and {3}', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 290, 'the mutual pair satisfies what symmetry demands and refutes what antisymmetry forbids — the two properties part ways exactly there', 9.5, dm501c.tealInk, 'middle'))
  return dm501Svg(760, 302, 'The property census run on the new relation T: reflexive, symmetric and transitive hold, antisymmetry fails on the mutual pair', 'Four panels in a row. Reflexive holds with all three loops present; symmetric holds with the strict pair (1,2) returned as (2,1); antisymmetric fails on the mutual pair (1,2), (2,1) with one not equal two; transitive holds with the demanded pairs (1,1) and (2,2) both present. A strip states the verdict: the equivalence shape, 5.2’s world, with classes one-two and three.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the boolean product checked: M ⊙ M for        */
/* S = {(1,2), (2,3)} — the waypoint k = 2 lights the single cell (1,3) */
/* ------------------------------------------------------------------ */
const dm501S3 = (): string => {
  const parts: string[] = []
  parts.push(dm501Txt(380, 16, 'S3 — THE BOOLEAN PRODUCT CHECKED: M ⊙ M FOR S = {(1,2), (2,3)}', 12, dm501c.ink, 'middle', '700'))
  const grid = (cx: number[], rows: number[][]): void => {
    const top = [58, 100, 142]
    for (let j = 0; j < 3; j++) parts.push(dm501Txt(cx[j], 48, `${j + 1}`, 10, dm501c.mid, 'middle', '700'))
    for (let i = 0; i < 3; i++) parts.push(dm501Txt(cx[0] - 34, top[i] + 25, `${i + 1}`, 10, dm501c.mid, 'end', '700'))
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const v = rows[i][j]
        const hot = v === 1
        if (v === 1) {
          parts.push(dm501Rect(cx[j] - 22, top[i], 44, 38, 6, dm501c.green, 1, dm501c.tealInk, 2))
          parts.push(dm501Txt(cx[j], top[i] + 25, '1', 12.5, dm501c.white, 'middle', '700'))
        } else {
          parts.push(dm501Rect(cx[j] - 22, top[i], 44, 38, 6, dm501c.white, 1, dm501c.faint, 1.4))
          parts.push(dm501Txt(cx[j], top[i] + 25, '0', 11.5, dm501c.mid, 'middle'))
        }
      }
    }
  }
  grid([100, 152, 204], [[0, 1, 0], [0, 0, 1], [0, 0, 0]])
  parts.push(dm501Txt(140, 216, 'M — the matrix of S', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(140, 234, 'two 1s: cells (1,2), (2,3)', 9.5, dm501c.tealInk, 'middle'))
  parts.push(dm501Txt(258, 58, 'entry (1,3) of M ⊙ M:', 10.5, dm501c.ink, 'start', '700'))
  parts.push(dm501Txt(258, 82, 'OR over k of M[1,k] AND M[k,3]', 9.5, dm501c.ink, 'start'))
  parts.push(dm501Txt(258, 106, 'k = 1: M[1,1] AND M[1,3] = 0 AND 0 = 0', 9.5, dm501c.ink, 'start'))
  parts.push(dm501Txt(258, 130, 'k = 2: M[1,2] AND M[2,3] = 1 AND 1 = 1 ✓', 9.5, dm501c.orange, 'start', '700'))
  parts.push(dm501Txt(258, 154, 'k = 3: M[1,3] AND M[3,3] = 0 AND 0 = 0', 9.5, dm501c.ink, 'start'))
  parts.push(dm501Txt(258, 184, 'the product lights up at (1,3) —', 9.5, dm501c.ink, 'start', '700'))
  parts.push(dm501Txt(258, 204, 'and only there: every other entry dies', 9.5, dm501c.ink, 'start'))
  grid([580, 632, 684], [[0, 0, 1], [0, 0, 0], [0, 0, 0]])
  parts.push(dm501Txt(632, 216, 'M ⊙ M — one 1: cell (1,3)', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(632, 234, 'the matrix voice of S² = {(1,3)}', 9.5, dm501c.tealInk, 'middle'))
  parts.push(dm501Rect(26, 252, 708, 30, 8, dm501c.panel2, 0.9, dm501c.amber, 1.8))
  parts.push(dm501Txt(380, 272, 'the product checked entry by entry: only the waypoint k = 2 joins a 2-path from 1 to 3 — OR over AND, the composite computed', 9.5, dm501c.ink, 'middle', '700'))
  parts.push(dm501Txt(380, 298, 'one product, one new pair — and t(S) = S ∪ S² = {(1,2), (2,3), (1,3)}: three pairs, the level-three ladder', 9.5, dm501c.tealInk, 'middle'))
  return dm501Svg(760, 310, 'The boolean product checked: the matrix product for S lights the single cell (1,3), the 2-path from 1 to 3 through the waypoint 2', 'Three zones. Left: the matrix of S with 1s at cells (1,2) and (2,3). Middle: the computation of entry (1,3) of the product — the OR over k of M of row 1, k AND M of k, column 3 — lighting only at k = 2. Right: the product matrix with a single 1 at cell (1,3), the matrix voice of S squared equal to the pair (1,3). A strip beneath states the transitive closure of S is three pairs.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 5.1 — properties, closures, the two    */
/* representations                                                    */
/* ------------------------------------------------------------------ */
export const lessonDm501: Lesson = {
  id: 'dm-properties-and-closures',
  number: '5.1',
  title: 'Properties and Closures',
  concepts: [
    'relation as a set of pairs',
    'the four properties',
    'closures',
    'the digraph',
    'the zero-one matrix',
  ],
  objectives: [
    'Define a relation on a set as a set of ordered pairs R ⊆ A × A, store it as the digraph with loops and arrows and as the zero-one matrix, and translate between the two on the pinned ground {1, 2, 3}.',
    'State the four properties — reflexive, symmetric, antisymmetric, transitive — as ∀-clauses, and audit the pinned R = {(1,1), (2,2), (3,3), (1,2), (2,3)} against each: reflexive ✓, symmetric ✗, antisymmetric ✓, transitive ✗.',
    'Distinguish symmetric from antisymmetric honestly — they are not negations — by exhibiting relations that hold both, either, or neither, with the loop-only identity Δ as the witness that both can hold at once.',
    'Compute the three closures of the pinned R — the reflexive closure adds nothing, the symmetric closure adds exactly (2,1) and (3,2), the transitive closure adds exactly (1,3) — and argue each is the smallest repair.',
    'Derive the transitive closure as the path ladder R ∪ R² ∪ ⋯ ∪ Rⁿ, verify it by the boolean matrix product, and name Warshall’s O(n³) machine as the CS shelf’s implementation of reachability.',
    'Census the divisibility relation on {1, 2, 3, 6} — nine pairs, reflexive, antisymmetric and transitive — and read it as the partial order lesson 5.3 draws, against 5.2’s equivalence world and 5.4’s algorithm.',
  ],
  prerequisites: ['dm-sets-functions-and-sequences-at-work', 'aa-relations-the-set-of-pairs-view'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The fifth chapter opens where Advanced Algebra left its first chapter: a relation is a set of ordered pairs, and everything a relation is lives in which pairs it keeps. That ground — the set-of-pairs view — is this book’s direct inheritance from the algebra shelf, and lesson 1.3 banked the machinery it runs on: the product A × B of two sets, the ordered pair (a, b) with its first coordinate and its second, and the honest census of how many such pairs a product holds. This chapter takes the definition and asks the two questions that turn a pile of pairs into mathematics. Which properties does a relation hold? And when it fails one, what is the smallest repair that fixes it? The first question fills the census of this lesson; the second fills its closure machine; and together they are the customs gate every relation passes on its way into the two worlds beyond — the equivalence world of lesson 5.2 and the order world of lesson 5.3.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter’s engine before a word of this prose existed. First, the object itself: a relation on the ground A = {1, 2, 3} — the pinned R = {(1,1), (2,2), (3,3), (1,2), (2,3)}, five of the nine pairs the product holds — stored twice, as the digraph and as the zero-one matrix. Second, the census: four properties — reflexive, symmetric, antisymmetric, transitive, four questions exactly — each stated as a ∀-clause, each checked on R: reflexive ✓, NOT symmetric ((1,2) in, (2,1) out), antisymmetric ✓, NOT transitive ((1,3) missing). Third, the repairs: the reflexive closure adds nothing, the symmetric closure adds exactly (2,1) and (3,2), the transitive closure adds exactly (1,3) — with Warshall’s algorithm named honestly as the machine that computes the last of these at O(n³). Fourth, the preview: divisibility on {1, 2, 3, 6}, nine pairs, reflexive, antisymmetric and transitive all three at once — a partial order, the very ground lesson 5.3 draws as the diamond. Fifth, the representations at work: matrices, boolean products, R² counting 2-paths — the storage craft every database in the world runs on. Sixth, the exam shape: the GATE CS register, and the chapter arc that hands this census to 5.2, 5.3 and 5.4 in turn.',
    },

    /* -------------------------------------------------------------- */
    /* 1. A RELATION IS A SET OF PAIRS                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'A Relation Is a Set of Pairs' },
    {
      kind: 'para',
      text: 'Begin at the definition, and take it slowly, because every later section is only this sentence wearing a costume. An ordered pair (a, b) is fixed by its coordinates in order: (1, 2) and (2, 1) are different pairs, and that difference — direction — is the entire reason the subject exists. The product A × A collects every ordered pair the ground A offers: for A = {1, 2, 3} that is 3 · 3 = 9 pairs, the full 3 × 3 grid of Figure F1. A relation on A is then nothing but a subset of that grid: some of the 9 pairs kept, the rest refused. No rule needs to be written down, no formula required — any subset whatsoever is a relation, exactly as any subset of a set is a set. The interesting relations are the ones whose membership list follows a law, and the four properties of the next section are the four laws that matter most; but the definition itself is this permissive, and Advanced Algebra’s first chapter — the prerequisite this lesson stands on — earned that permissiveness the honest way, by showing how functions, equations and graphs all live inside it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Relation on a set',
      text: 'A relation ON the set $A$ is a subset $R \\subseteq A \\times A$: a set of ordered pairs, each drawn from the product $A \\times A = \\{(a, b) : a \\in A, b \\in A\\}$. Write $(a, b) \\in R$ — or $a \\, R \\, b$ — when the pair is kept. Thus a relation carries nothing beyond its pairs: to know $R$ is to know which of the $|A \\times A|$ candidate pairs are in and which are out, and every question this chapter asks — every property, every closure, every exam item — is a question about that membership list and nothing else.',
    },
    {
      kind: 'para',
      text: 'Pin the ground and the relation now, because the whole lesson runs on this one pair of choices and every number in the run was engine-checked before the prose. The ground is A = {1, 2, 3}. The relation is R = {(1,1), (2,2), (3,3), (1,2), (2,3)} — five pairs, drawn in Figure F1 as five filled cells of the 9-cell grid. Read them the house way, in two families. The LOOPS: (1,1), (2,2), (3,3) — three pairs that tie an element to itself, one per element of the ground. The STRICT ARROWS: (1,2) and (2,3) — two pairs joining distinct elements, each running one way: 1 to 2, 2 to 3, never the return. The census of the product says 9 candidates; the census of R says 5 kept, 4 refused — (1,3), (2,1), (3,1) and (3,2) stay empty, and each refused pair will earn its own moment: two of them are exactly what the symmetric closure adds, one is exactly what the transitive closure adds, and one — (3,1) — no closure in this lesson will ever add.',
    },
    {
      kind: 'figure',
      caption: 'The set-of-pairs picture: the ground A = {1, 2, 3} whose product A × A carries the 9 ordered pairs, gridded as a 3 × 3 table with rows indexed by the first coordinate and columns by the second. Five cells are filled — the loops (1,1), (2,2), (3,3) and the strict arrows (1,2), (2,3) — and four stay empty: (1,3), (2,1), (3,1), (3,2). Right, R written out as the set it is: membership is the entire object, nothing more.',
      svg: dm501F1(
        'The set-of-pairs picture: nine grid cells for the product of the ground set with itself, five filled by the pinned relation R',
        'Two panels. The left panel is a three by three grid labelled by first coordinate rows and second coordinate columns: five cells filled in orange tint with the pairs (1,1), (2,2), (3,3), (1,2), (2,3), four cells empty with the pairs (1,3), (2,1), (3,1), (3,2). The right panel lists the five kept pairs as chips: three loops labelled as reflexivity pairs and two strict arrows labelled as one-way pairs. A strip beneath states that the product carries nine pairs, R keeps five, and the four refused pairs fall two to the symmetric closure, one to the transitive, one to none.',
      ),
    },
    {
      kind: 'para',
      text: 'A set of pairs is honest but inert — the eye cannot read a 5-element subset of a 9-cell grid at a glance, and no exam marker will either. The house stores every relation twice, and both storages of R stand in this section. The first is the DIGRAPH: one node per element of the ground, one arrow per strict pair, one loop per reflexive pair. For R: three nodes labelled 1, 2, 3; three loops, one over each node; two arrows, 1 → 2 and 2 → 3. That is the entire drawing — five pairs, five marks — and Figure F2 draws it with the refusals exposed: the reverse arrows R does not carry are drawn as crossed dashed arcs in red, so the picture shows not only what R holds but what it declines. The digraph is the storage of intuition; nearly every property of the next section reads off it in one glance, which is exactly why the GATE CS register draws so many of its items this way.',
    },
    {
      kind: 'figure',
      caption: 'The digraph of R: nodes 1, 2 and 3, a loop at each node — the three pairs (1,1), (2,2), (3,3) — and the two one-way green arrows 1 → 2 and 2 → 3 carrying the strict pairs (1,2) and (2,3). The refusals are exposed: crossed dashed red arcs where (2,1) and (3,2) would run — the missing reverses — and a crossed dashed orange arc where (1,3) would run: the missing shortcut, transitivity’s demand. Right, the census read off the drawing, and the fate of the four refused pairs.',
      svg: dm501F2(
        'The digraph of R: three looped nodes, two one-way arrows, and the missing reverse arrows and missing shortcut exposed as crossed dashed arcs',
        'A digraph panel with nodes 1, 2 and 3, each carrying a small loop. Two green arrows run 1 to 2 and 2 to 3, labelled as the pairs (1,2) and (2,3). Dashed red arcs curve between 2 and 1 and between 3 and 2, each crossed with a red X and labelled missing (2,1) and missing (3,2). A dashed orange arc curves from 1 to 3, crossed and labelled the missing shortcut (1,3), transitivity’s demand. A right-hand panel lists the census: reflexive yes, symmetric no with (2,1) absent, antisymmetric yes, transitive no with (1,3) absent, and the fates of the four refused pairs: two drawn by the symmetric closure, one by the transitive, and (3,1) by none.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the drawing once more, slowly, because the four properties of the next section are already sitting in it. The loops: every node has one — whatever property counts loops is already satisfied. The arrows: 1 → 2 runs and 2 → 1 never does — whatever property demands returns is already violated, and whatever property forbids mutual arrows between distinct nodes is already satisfied. The paths: from 1 you can walk 1 → 2 → 3, two arrows chained — whatever property demands that every walk’s shortcut also be drawn is already violated, because the arrow 1 → 3 is one of the four refusals. That is the entire census, read off one picture before a single formal clause is written: reflexive ✓, symmetric ✗, antisymmetric ✓, transitive ✗. The formal definitions in the next section sharpen these glances into ∀-clauses — but the glances came first, and on the exam the picture is usually all you are given.',
    },
    {
      kind: 'para',
      text: 'The second storage is the ZERO-ONE MATRIX: an n × n grid whose rows index the first coordinate and columns the second, entry (i, j) carrying 1 when (i, j) ∈ R and 0 when it does not. For R the matrix reads — row 1: 1 1 0; row 2: 0 1 1; row 3: 0 0 1 — five 1s where the five pairs sit, four 0s where the refusals sit, the whole relation in nine bits. Section five runs this storage at full craft — the boolean product, the matrix of the composite, the transpose as the inverse — and the CS shelf’s Database Management Systems book makes the deeper point: every table ever committed to a database is a relation in exactly this sense, a set of tuples stored for retrieval, and the craft of asking a table the four census questions is the craft this lesson teaches in miniature. Set Theory owns the general theory of relations on arbitrary sets; this chapter owns the finite, drawable, computable case — which is the case the machines of the world actually run.',
    },
    {
      kind: 'para',
      text: 'One more orientation before the census: the chapter this lesson opens is titled Relations: Order and Equivalence, and its four lessons are four rooms of one house. Lesson 5.2 studies the relations that hold reflexive, symmetric and transitive at once — the equivalence relations, the mathematics of sameness, where the classes partition the ground. Lesson 5.3 studies the relations that hold reflexive, antisymmetric and transitive at once — the partial orders, the mathematics of hierarchy, and its ground is the divisibility relation this lesson previews in section four. Lesson 5.4 turns the order world into an algorithm — topological sorting, the scheduler every build system runs. The pinned R of this lesson holds reflexive and antisymmetric but fails transitive: it sits ONE property short of the order world. Whether to repair it — and at what price — is precisely the question the closure machine of section three answers, and the answer is the smallest repair the property demands, never a pair more.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE FOUR PROPERTIES                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Four Properties' },
    {
      kind: 'para',
      text: 'The census asks four questions of every relation on a set — and the engine pinned the count itself: reflexive, symmetric, antisymmetric, transitive — four, and no fifth waiting offstage. Each question is a demand about the membership list, stated as a ∀-clause, and each fails on a single witness: one missing pair refutes a property outright, exactly as one counterexample refutes a claim. The four questions sort cleanly by what they demand of the digraph. Reflexive is the LOOP question: does every node tie to itself? Symmetric is the RETURN question: does every arrow run back? Antisymmetric is the ONE-WAY question: do two distinct nodes ever point at each other? Transitive is the SHORTCUT question: does every two-step walk have its direct arrow? State them formally now, run R through them immediately after, and keep the digraph of Figure F2 open beside the clauses — every clause below is a sentence about that drawing.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Reflexive',
      text: 'A relation $R$ on $A$ is REFLEXIVE when every element relates to itself: $\\forall a \\in A: (a, a) \\in R$. Thus reflexivity is the loop property — every node of the digraph carries a loop, the diagonal of the matrix is all 1s, and the only way to fail is a missing $(a, a)$. On the pinned $R$: the loops $(1,1), (2,2), (3,3)$ are all present — R is reflexive ✓.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Symmetric',
      text: '$R$ is SYMMETRIC when every kept pair keeps its reverse too: $\\forall a, b \\in A: (a, b) \\in R \\implies (b, a) \\in R$. Thus symmetry is the return property — every arrow of the digraph runs both ways, the matrix equals its transpose ($M = M^{\\mathsf{T}}$), and a single unreturned arrow refutes the whole property at once. On the pinned $R$: $(1,2) \\in R$ but $(2,1) \\notin R$ — the arrow 1 → 2 runs unreturned, so R is NOT symmetric ✗.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Antisymmetric',
      text: '$R$ is ANTISYMMETRIC when no two DISTINCT elements relate in both directions: $\\forall a, b \\in A: \\big((a, b) \\in R \\wedge (b, a) \\in R\\big) \\implies a = b$. Thus antisymmetry is the one-way property among distinct elements — the digraph never carries arrows both ways between different nodes, and the matrix never shows paired off-diagonal 1s. Loops are exempt by design: a loop $(a, a)$ pairs with itself, and $a = a$. On the pinned $R$: the strict pairs $(1,2), (2,3)$ carry no reverses — R is antisymmetric ✓.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Transitive',
      text: '$R$ is TRANSITIVE when every chained pair keeps its shortcut: $\\forall a, b, c \\in A: \\big((a, b) \\in R \\wedge (b, c) \\in R\\big) \\implies (a, c) \\in R$. Thus transitivity is the shortcut property — every two-step walk of the digraph must have its direct arrow, and one missing shortcut refutes the property. On the pinned $R$: $(1,2) \\in R$ and $(2,3) \\in R$ chain through the middle element 2, so $(1,3)$ is demanded — and $(1,3) \\notin R$: R is NOT transitive ✗.',
    },
    {
      kind: 'para',
      text: 'Run the census on the pinned relation now, formally, pair by pair, no step skipped — the same four verdicts the drawing already whispered, now with the clauses doing the talking. REFLEXIVE ✓: the demand is (1,1), (2,2), (3,3) all in R — all three are, one per element of the ground, so the ∀-clause holds with no witness against it. SYMMETRIC ✗: the demand is that every pair return; the pair (1,2) is in R and its reverse (2,1) is not — the single witness the clause needs to die, and the engine pinned its exact wording: (1,2) in, (2,1) out. ANTISYMMETRIC ✓: scan every pair of distinct elements — the strict pairs are (1,2) and (2,3), and neither (2,1) nor (3,2) is present, so no mutual pair exists and the implication holds vacuously wherever it might have fired. TRANSITIVE ✗: the chain (1,2), (2,3) is present, which demands the shortcut (1,3) — and (1,3) is one of the four refusals. Two of four hold, and Figure F3 hangs the four verdicts side by side.',
    },
    {
      kind: 'figure',
      caption: 'The four-property census as four panels, R under each question in turn. Reflexive ✓ — the three loops all present. Symmetric ✗ — the witness pair: (1,2) ∈ R while (2,1) ∉ R, the one-way arrow. Antisymmetric ✓ — the strict pairs carry no reverses, no mutual arrows. Transitive ✗ — the chain (1,2), (2,3) runs but the shortcut (1,3) never arrived. The strip beneath: two of four hold, one property short of the order world 5.3 draws, two short of the equivalence world 5.2 partitions — and the closures price the repairs.',
      svg: dm501F3(
        'The four-property census: R checked against reflexive, symmetric, antisymmetric and transitive, two verdicts each way',
        'Four panels in a two by two grid. Panel one: reflexive, clause for all a the pair (a, a) is in R, witness the three loops all present, verdict holds. Panel two: symmetric, clause that every pair implies its reverse, witness (1,2) in and (2,1) out, verdict fails. Panel three: antisymmetric, clause that mutual pairs force equality, witness the strict pairs unreturned, verdict holds. Panel four: transitive, clause that chained pairs force the shortcut, witness (1,2) and (2,3) in but (1,3) out, verdict fails. A strip beneath states two of four hold and names the two worlds the census guards.',
      ),
    },
    {
      kind: 'table',
      caption: 'The property census of the pinned R — every verdict with its ∀-clause and its witness. This table is the lesson’s centre of gravity: the exam register asks it in multiple-choice costume, the closure machine of the next section prices exactly its failures, and the two chapters beyond — 5.2 and 5.3 — are the two worlds the last column forks into.',
      head: ['the property', 'the ∀-clause', 'verdict on R', 'the witness'],
      rows: [
        ['reflexive', '∀a ∈ A: (a, a) ∈ R', '✓ holds', 'the loops (1,1), (2,2), (3,3) — all three present'],
        ['symmetric', '∀a, b: (a, b) ∈ R ⟹ (b, a) ∈ R', '✗ fails', '(1,2) ∈ R but (2,1) ∉ R — the arrow 1 → 2 runs unreturned'],
        ['antisymmetric', '(a, b), (b, a) ∈ R ⟹ a = b', '✓ holds', 'the strict pairs (1,2), (2,3) — neither has its reverse'],
        ['transitive', '(a, b), (b, c) ∈ R ⟹ (a, c) ∈ R', '✗ fails', '(1,2), (2,3) ∈ R but (1,3) ∉ R — the shortcut missing'],
      ],
    },
    {
      kind: 'para',
      text: 'One warning before anything else, because it is the single most reliable mark-loser on this register and the engine pinned the phrasing: symmetric and antisymmetric are NOT negations of each other. The true negation of symmetric is merely that SOME pair goes unreturned — there exist a, b with (a, b) ∈ R and (b, a) ∉ R. Antisymmetry says something far stronger: that NO pair of distinct elements is mutual. Because the two demands live at different strengths, all four combinations occur, and the honest census inhabits every cell. BOTH: the identity Δ = {(1,1), (2,2), (3,3)} — every pair is a loop, so every pair returns (symmetric ✓) and no distinct pair exists to be mutual (antisymmetric ✓); the empty relation agrees. SYMMETRIC ONLY: T = {(1,1), (2,2), (3,3), (1,2), (2,1)} — the mutual pair (1,2), (2,1) satisfies symmetry and refutes antisymmetry in the same stroke. ANTISYMMETRIC ONLY: the pinned R itself. NEITHER: U = {(1,2), (2,1), (1,3)} — the mutual pair kills antisymmetry, the unreturned (1,3) kills symmetry. Read the 2 × 2 census once and the trap is dead forever: the words sound opposed, the mathematics is not.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Symmetric versus antisymmetric — the false negation',
      text: 'Do not write “R is not symmetric, so it is antisymmetric” — that inference is false twice over. The pinned R is not symmetric AND is antisymmetric, but the relation {(1,1), (2,2), (3,3), (1,2), (2,1)} is not symmetric AND not antisymmetric, while the loop-only Δ is BOTH at once. The honest checklist on any register: (1) test symmetric by hunting ONE unreturned pair; (2) test antisymmetric by hunting ONE mutual pair between DISTINCT elements — loops never count against it; (3) report the two verdicts separately, because they answer different questions. The GATE CS register prices this confusion deliberately in its distractors — level four and level five drill it cold.',
    },
    {
      kind: 'para',
      text: 'Why these four questions, and why does the chapter fork on them? Because two famous combinations sit inside the census, and each is a whole world. Reflexive plus symmetric plus transitive is the EQUIVALENCE shape — sameness — and lesson 5.2 builds it: the classes, the partitions, the quotient set, with congruence mod 3 as the canonical engine-grounded witness. Reflexive plus antisymmetric plus transitive is the ORDER shape — hierarchy — and lesson 5.3 builds it, on a ground this lesson previews in section four. The pinned R sits exactly one property short of the order world: it holds reflexive and antisymmetric, and fails transitive. That is a genuinely interesting position — close enough to taste the order world, far enough to need a repair — and the repair is not free improvisation but a machine: the closure, the smallest superset of R that holds the missing property. Section three builds the three machines, prices each repair on R, and finds the prices pinned: nothing, two pairs, one pair.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the census runs the chapter — the shelf’s answer',
      text: 'The four properties are not a quiz; they are the classification layer everything downstream stands on. The CS shelf’s build schedulers run on transitivity: a dependency relation that fails it cannot be sorted, and lesson 5.4’s topological sort demands a transitive closure first when the raw register is incomplete. Database Management Systems asks the same census of every stored relation — the relational model is this lesson’s definition wearing SQL clothes, and the CS shelf’s Algorithms book owns the running-time laws of the closure machines. Set Theory owns the general theory across arbitrary sets, and Topology inherits the quotient constructions the equivalence world builds. Four questions, every branch of the library leaning on the answers — that is why the engine pinned them before the prose.',
    },
    /* -------------------------------------------------------------- */
    /* 3. CLOSURES                                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Closures' },
    {
      kind: 'para',
      text: 'A census verdict is a fact, not a sentence. Failing symmetric does not make R useless — but sometimes a property is NEEDED: the scheduler wants transitivity, the merge wants symmetry, the database wants reflexivity, and the relation on hand fails. The engineering question is then exact: given R failing a property, add the fewest pairs that fix it. Not a generous repair — adding all four refused pairs would make A × A, which holds every property but answers nothing — the SMALLEST one. The answer is a closure: the smallest superset of R that holds the property. Smallest is the load-bearing word, and it carries two demands at once: the closure must hold the property, and it must sit inside every other superset of R that holds the property. The house builds the three machines in this section — the reflexive, the symmetric, the transitive — runs each on the pinned R, and prices each: the reflexive closure adds nothing, the symmetric closure adds exactly (2,1) and (3,2), the transitive closure adds exactly (1,3). A fourth closure — smallest equivalence relation, all three properties at once — belongs to 5.2’s world; the level-five exercise prices it on R, and the price is the whole product.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Closure (the smallest repair)',
      text: 'Let $P$ be one of the properties. The $P$-CLOSURE of $R$ on $A$ is the smallest relation containing $R$ that holds $P$: a relation $R’$ with $R \\subseteq R’$, $R’$ holds $P$, and $R’ \\subseteq S$ for every $S$ with $R \\subseteq S$ holding $P$. Thus a closure is a repair with a guarantee — it never removes ($R \\subseteq R’$), it always fixes ($R’$ holds $P$), and it never overpays (nothing smaller works): the same minimality that the least common multiple and the subgroup generated by a set carry, Advanced Algebra’s own ground, now run on sets of pairs.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The reflexive closure',
      text: 'The REFLEXIVE CLOSURE is $r(R) = R \\cup \\Delta_A$, the union with the IDENTITY RELATION $\\Delta_A = \\{(a, a) : a \\in A\\}$. Thus one union adds exactly the missing loops — every $(a, a)$ not already present — and nothing else: strict pairs are untouched. On the pinned $R$: $\\Delta = \\{(1,1), (2,2), (3,3)\\} \\subseteq R$, so the union absorbs and $r(R) = R$ — the reflexive closure ADDS NOTHING: zero pairs, five in the result, the engine’s pin.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The inverse relation and the symmetric closure',
      text: 'The INVERSE of $R$ is $R^{-1} = \\{(b, a) : (a, b) \\in R\\}$ — every pair reversed. The SYMMETRIC CLOSURE is $s(R) = R \\cup R^{-1}$. Thus one union adds exactly the missing reverses: every strict arrow gains its return, and the loops invert to themselves. On the pinned $R$: $R^{-1} = \\{(1,1), (2,2), (3,3), (2,1), (3,2)\\}$, so $s(R)$ adds exactly $(2,1)$ and $(3,2)$ — the two missing returns, seven pairs in all. Note what it does NOT add: $(3,1)$ — since $(1,3) \\notin R$, symmetry demands no mirror for it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The transitive closure',
      text: 'The TRANSITIVE CLOSURE $t(R)$ is the smallest transitive superset of $R$ — equivalently the intersection of all transitive supersets, equivalently the union of the powers: $t(R) = R \\cup R^2 \\cup \\cdots \\cup R^n$ on an $n$-element ground. Thus the repair adds exactly the missing shortcuts: every path from $a$ through $b$ to $c$ gains the direct arrow $(a, c)$. On the pinned $R$ the single demand is the 2-path $1 \\to 2 \\to 3$, so $t(R)$ adds exactly $(1,3)$ — one pair, six in all, the derivation below runs the whole ladder.',
    },
    {
      kind: 'para',
      text: 'Run the three machines on the pinned R and read the prices off Figure F4 — three repairs, three honest prices, every digit pinned. The reflexive machine: r(R) = R ∪ Δ, and since all three loops already sit in R the union is absorbed — r(R) = R, five pairs, the empty repair; reflexivity was never broken. The symmetric machine: s(R) = R ∪ R⁻¹; the inverse R⁻¹ = {(1,1), (2,2), (3,3), (2,1), (3,2)} contributes two pairs R lacks, so s(R) adds exactly (2,1) and (3,2) — seven pairs, every arrow now running both ways, and still not transitive: the shortcut (1,3) is as missing as ever. The transitive machine: the path ladder of the derivation below, which on R collapses at the second rung and delivers t(R) = R ∪ {(1,3)} — six pairs. And the fourth refused pair, (3,1)? No machine claims it: no path runs out of 3 (3 relates to nothing but itself), so transitivity never demands anything of it; and since neither (3,1) nor (1,3) is in R, symmetry demands no mirror. The closures claim three of the four refusals — the census of repairs is as exact as the census of failures.',
    },
    {
      kind: 'figure',
      caption: 'The closure machine: R at the top feeding three repairs. Left — the reflexive closure r(R) = R ∪ Δ: Δ = {(1,1), (2,2), (3,3)} already sits inside R, so the machine adds NOTHING — five pairs in, five pairs out. Middle — the symmetric closure s(R) = R ∪ R⁻¹: the two returns (2,1) and (3,2) highlighted, seven pairs in all, every arrow both ways — and still not transitive. Right — the transitive closure t(R) = R ∪ R² ∪ ⋯ ∪ Rⁿ: the 2-path 1 → 2 → 3 demands the shortcut, and (1,3) joins — six pairs. The strip prices all three: 0 pairs, 2 pairs, 1 pair.',
      svg: dm501F4(
        'The closure machine: R feeding the reflexive, symmetric and transitive closures, with the added pairs highlighted — nothing, (2,1) and (3,2), (1,3)',
        'A top chip holds R with its five pairs. Three amber arrows feed three panels. The left panel, reflexive closure r of R equals R union Delta, adds nothing — zero pairs, R unchanged at five. The middle panel, symmetric closure s of R equals R union R inverse, adds exactly the pairs (2,1) and (3,2) — seven pairs. The right panel, transitive closure t of R, the path ladder, adds exactly (1,3) — six pairs, witnessed by the path 1 to 2 to 3. A strip beneath states each closure is the smallest superset holding its property, and that (3,1) is added by no machine.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The transitive closure as the path ladder — R ∪ R² ∪ ⋯ ∪ Rⁿ on the pinned R',
      statement: 'Claim: the transitive closure is the union of the powers of R, and on the pinned R the ladder collapses at the second rung — t(R) = R ∪ {(1,3)}, exactly one pair added, witnessed by the 2-path 1 → 2 → 3.',
      steps: [
        {
          label: 'The composite, defined',
          formula: 'R \\circ S = \\{(a, c) : \\exists b,\\ (a, b) \\in S,\\ (b, c) \\in R\\}',
          explanation: 'The COMPOSITE chains two relations through a middle element b; R² = R ∘ R is the 2-path relation: (a, c) ∈ R² exactly when some b carries the run a → b → c. The matrix voice arrives in section five — M of R² is the boolean product M ⊙ M — but the pair voice runs the whole derivation.',
        },
        {
          label: 'Run R² on the pinned ground',
          formula: 'R^2 = \\{(1,1), (1,2), (1,3), (2,2), (2,3), (3,3)\\}',
          explanation: 'Every pair of R rides again — a loop at the middle re-delivers it — and the strict chain lights the new pair: (1,2) ∈ R and (2,3) ∈ R with the middle witness b = 2, so (1,3) ∈ R². Six pairs: the five originals plus exactly (1,3), the single shortcut transitivity demands.',
        },
        {
          label: 'R² contains R',
          formula: 'R \\subseteq R^2 \\quad (\\text{loops re-deliver every pair})',
          explanation: 'R is reflexive, so every pair (a, b) of R re-delivers itself through the loop at a: (a, a) ∈ R then (a, b) ∈ R. On a reflexive ground the ladder is increasing — R ⊆ R² ⊆ R³ ⊆ ⋯ — so the union is driven by the new pairs alone, and each rung is a set of pairs the rungs below have already banked.',
        },
        {
          label: 'The ladder stabilises at the second rung',
          formula: 'R^3 = R^2 \\circ R = R^2',
          explanation: 'Compute the 3-paths: every run of three arrows passes through 3 or ends at 3, and 3 has no outgoing strict arrow — no 3-path opens that a 2-path did not already bank. So R³ = R², every later power agrees, and the flat ladder has finished growing after two rungs. (The honest bonus: R² is exactly the ≤ relation on {1, 2, 3} — a total order, hence transitive, hence already a fixed point.)',
        },
        {
          label: 'Read off the closure',
          formula: 't(R) = R \\cup R^2 = R \\cup \\{(1,3)\\}',
          explanation: 'The union of the flat ladder is R² itself — six pairs. Check transitivity: the only demand ever raised was the 2-path 1 → 2 → 3, now paid, and no new demand opens — so t(R) = R ∪ {(1,3)}: the engine’s pin, exactly one pair added, and the ladder needed just two of its permitted n rungs.',
        },
      ],
      result: 't(R) = R ∪ R² = R ∪ {(1,3)} — six pairs, the five originals plus exactly the shortcut (1,3); the ladder collapsed at the second rung because R² already was the ≤ order, transitive on its own.',
    },
    {
      kind: 'equation',
      latex: 't(R) = R \\cup R^2 \\cup R^3 \\cup \\cdots \\cup R^{n} \\quad \\text{on a ground of } n \\text{ elements}',
      note: 'The path ladder law: no shortcut needs more than n arrows — a longer walk revisits a node, and cutting the loop shortens it without losing the endpoint. On the pinned R the ladder is R ∪ R² and nothing more.',
    },
    {
      kind: 'para',
      text: 'Why do closures exist at all — and why exactly one per property? The intersection argument, stated here and proved in full at level six. First: the intersection of any family of transitive relations is transitive — if (a, b) and (b, c) lie in the intersection, they lie in EVERY member; each member is transitive, so (a, c) lies in every member; hence (a, c) lies in the intersection. Second: the family of transitive supersets of R is never empty — A × A itself is transitive (everything relates to everything, every demand met). So the intersection of the family exists, is a transitive superset of R, and sits inside every member — the smallest, unique because two smallest would contain each other and so be equal. The same two moves run for reflexive and symmetric: this is the closure existence law, and it is the reason the three machines of this section are machines at all rather than hopeful constructions.',
    },
    {
      kind: 'figure',
      caption: 'The 2-path census: left, the witness path — the run 1 → 2 → 3 through the middle element 2, with the amber composite arc from 1 to 3 banking the pair (1,3) into R²; every loop rides too, so R ⊆ R² and R² = {(1,1), (1,2), (1,3), (2,2), (2,3), (3,3)} — six pairs, the single new one being (1,3); R² is exactly the ≤ relation. Right, the matrix voice: M of R² = M ⊙ M, the boolean product, with the new 1 at entry (1,3) highlighted — the OR over k of M[1,k] AND M[k,3] lights at k = 2. The ladder law beneath: R³ = R², so t(R) = R ∪ R² = R².',
      svg: dm501F7(
        'The 2-path census: the witness path 1 to 2 to 3, the composite R squared carrying six pairs, and the boolean product lighting the single new cell (1,3)',
        'Two panels. The left panel draws nodes 1, 2 and 3 with loops, green arrows 1 to 2 and 2 to 3, and a thick amber arc from 1 to 3 labelled as the composite banking the pair (1,3); text states R squared equals the six pairs listed and is exactly the less-than-or-equal relation. The right panel draws the three by three matrix of R squared with the single new 1 at entry (1,3) highlighted and tagged NEW; text states the boolean product rule — the OR over k of the AND of entries — lights at k = 2. A strip beneath states the ladder stabilises at R squared, so the transitive closure is R plus exactly (1,3).',
      ),
    },
    {
      kind: 'algorithm',
      title: 'WARSHALL — the transitive closure in matrix voice',
      lines: [
        { code: 'GIVEN the zero-one matrix M of R on n elements', note: 'start from the relation itself: every 1-step reach banked' },
        { code: 'W := M', note: 'after round 0, W holds the 1-paths — the arrows themselves' },
        { code: 'FOR k := 1 TO n:', note: 'one node per round, admitted as a waypoint' },
        { code: '  FOR i := 1 TO n:  FOR j := 1 TO n:', note: 'every entry re-examined, every round' },
        { code: '    W[i, j] := W[i, j] OR (W[i, k] AND W[k, j])', note: 'a path i → k → j lights the cell — the OR of the old fact and the new route' },
        { code: 'RETURN W', note: 'W is the matrix of t(R): every path’s shortcut drawn' },
      ],
      note: 'The invariant is the theorem in miniature: after round k, W holds exactly the pairs joined by a path whose WAYPOINTS all lie in {1, …, k} — so n rounds close every path. Three nested loops over n give O(n³); the CS shelf’s Algorithms book owns the analysis, and on the 3-element pinned ground the machine runs 27 inner visits and lights exactly the one cell (1,3).',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The algorithm’s name — Stephen Warshall (1935–2006)',
      text: 'Stephen Warshall, American computer scientist, published the reachability machine in 1962, translating a logic proof about the density of matrices into the three nested loops above; Bernard Roy had published the same construction in 1959, and the transitive-closure form is sometimes honestly called the Roy–Warshall algorithm. With distances in place of booleans the loop upgrades into Floyd–Warshall, Robert Floyd’s 1962 companion — the all-pairs shortest-path machine. The house census, stated the honest way: the mathematics is a closure computation, the names are attached by usage, and this lesson’s claim is exactly its scope — the algorithm computes t(R), the object the path ladder defines; the running-time analysis and its relatives belong to the CS shelf’s Algorithms book, named, not duplicated.',
    },
    {
      kind: 'table',
      caption: 'The closure census — the three machines, their formulas, what each adds on the pinned R, and the size of each result. Every entry is a pinned number: the reflexive repair is empty, the symmetric repair is exactly the two returns, the transitive repair is exactly the one shortcut. The exam register loves the last two columns; level four drills them in multiple-choice costume.',
      head: ['the closure', 'the formula', 'the machine in words', 'pairs added on R', 'the result'],
      rows: [
        ['reflexive', 'r(R) = R ∪ Δ', 'add every missing loop', 'nothing — all three loops already in', 'R itself — 5 pairs'],
        ['symmetric', 's(R) = R ∪ R⁻¹', 'add the reverse of every strict arrow', 'exactly (2,1) and (3,2)', '7 pairs'],
        ['transitive', 't(R) = R ∪ R² ∪ ⋯ ∪ Rⁿ', 'add every path’s shortcut', 'exactly (1,3) — the 2-path 1 → 2 → 3', '6 pairs — R² itself'],
      ],
    },
    {
      kind: 'para',
      text: 'Close with the honest composite question, because it is the bridge to 5.2 and a favourite on the university register: what is the smallest relation containing R that holds all three of reflexivity, symmetry and transitivity at once — the equivalence closure? Run the machines in sequence on R and watch the storm. Symmetry first: (2,1) and (3,2) join. Transitivity next, on the widened relation: 1 → 2 → 3 still demands (1,3), and now 3 → 2 → 1 demands (3,1) — both join. Symmetry again, on the new pairs: (1,3) demands its mirror (3,1) — already in; (3,1) demands (1,3) — in. The storm settles at all nine pairs: A × A itself, the one-block equivalence relation whose single class is {1, 2, 3}. The level-five exercise walks it step by step, and 5.2 builds the general theory — classes, partitions, quotient sets — that this run previews in miniature.',
    },
    /* -------------------------------------------------------------- */
    /* 4. THE DIVISIBILITY PREVIEW                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Divisibility Preview' },
    {
      kind: 'para',
      text: 'The engine pinned a second relation for this lesson to hold forward, and it earns its place now. On the ground {1, 2, 3, 6} take D = the divisibility relation: (a, b) ∈ D exactly when a divides b — b is a multiple of a, the arithmetic that Arithmetic and Number Systems has run since the first chapter. Census the pairs from the arithmetic, one row per first coordinate: 1 divides everything — (1,1), (1,2), (1,3), (1,6); 2 divides 2 and 6 — (2,2), (2,6); 3 divides 3 and 6 — (3,3), (3,6); 6 divides only 6 — (6,6). The count: 4 + 2 + 2 + 1 = 9 pairs — exactly nine, the pinned figure — four loops and five strict arrows, and every pair listed in Figure F5.',
    },
    {
      kind: 'para',
      text: 'Run the census on D, and watch it land on the order world — all three order properties, checked honestly. REFLEXIVE ✓: a divides a for every positive integer — all four loops present. ANTISYMMETRIC ✓: the arithmetic argument — if a | b and b | a with both positive, then b = ka and a = lb for positive k, l, so b = klb and kl = 1, forcing k = l = 1 and a = b; on the ground: the strict pairs (1,2), (1,3), (1,6), (2,6), (3,6) — not one has its reverse, because 2 does not divide 1 and 6 does not divide 2. TRANSITIVE ✓: a | b and b | c give b = ka and c = mb, so c = mka — a divides c; and the demand the chapter cares about — 1 | 2 and 2 | 6 force 1 | 6 — is MET: the pair (1,6) is present, drawn as the dashed orange edge in Figure F5. SYMMETRIC ✗: 1 | 2 runs and 2 ∤ 1 does not — the same failure R has, and for an order that failure is not a defect but the point: divisibility RANKS instead of merging.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Partial order (the preview)',
      text: 'A relation is a PARTIAL ORDER when it is reflexive, antisymmetric and transitive at once — three of the four census questions answered the order way: loops everywhere, arrows one-way, every shortcut present; symmetry is exactly what the order gives up to rank instead of merge. Thus divisibility on {1, 2, 3, 6} — nine pairs, all three order properties — is a partial order, and the pinned ground of lesson 5.3, which draws it as the diamond and computes its joins and meets: lub(2, 3) = 6, glb(2, 3) = 1. The word PARTIAL is honest too: 2 ∤ 3 and 3 ∤ 2 — the pair (2, 3) is settled in NEITHER direction, and lesson 5.3 names that incomparability.',
    },
    {
      kind: 'figure',
      caption: 'The divisibility digraph on {1, 2, 3, 6}: all nine pairs drawn — the four loops, the four cover arrows 1 → 2, 1 → 3, 2 → 6, 3 → 6, and the dashed orange transitive edge 1 → 6 that the chain 1 | 2 | 6 demands and — unlike R’s missing (1,3) — PRESENTLY carries. Right, the census panel: the four loops, the five strict arrows with (1,6) highlighted as the transitive edge, and the three verdicts — reflexive ✓, antisymmetric ✓, transitive ✓ — adding to a partial order, 5.3’s ground, with 2 and 3 left incomparable.',
      svg: dm501F5(
        'The divisibility digraph on one, two, three, six: four loops, four cover arrows and the transitive edge, all nine pairs drawn',
        'A digraph panel with nodes 6 at the top, 2 and 3 at the waist, 1 at the floor, each with a loop. Green arrows run 1 to 2, 1 to 3, 2 to 6 and 3 to 6, labelled one divides two and so on; a dashed orange arrow runs straight from 1 to 6, labelled as demanded by one divides two divides six — present, with a check. A note contrasts the pinned R, whose demanded shortcut (1,3) was missing. A right-hand panel lists the four loops and five strict arrows as chips, the pair (1,6) highlighted as the transitive edge, and states the three verdicts — reflexive, antisymmetric, transitive — a partial order, 5.3’s ground, with 2 and 3 incomparable.',
      ),
    },
    {
      kind: 'para',
      text: 'Set the two pinned relations side by side — Table 3 — and the chapter’s whole architecture shows in one comparison. Both are reflexive. Both fail symmetric, the same witness shape: an arrow out of 1 that never returns. Both are antisymmetric. And there, at the fourth question, they part: R’s demanded shortcut (1,3) is missing — transitivity fails, the relation is not yet an order — while D’s demanded shortcut (1,6) is present, and D is a partial order outright. One pair is the entire distance between “interesting failure” and “the ground of 5.3” — which is exactly why the closure machine matters: t(R) adds that one pair, and the result R ∪ {(1,3)} = R² is the ≤ order on {1, 2, 3}, a total order, a genuine repair into the order world. The census decides the world; the closure is the shortest road between worlds; the two sections together are the whole method of this chapter.',
    },
    {
      kind: 'table',
      caption: 'The two pinned relations, censused side by side — R on {1, 2, 3} and divisibility on {1, 2, 3, 6}. Three of the four answers agree; the fourth is the fork: transitivity, held by D and failed by R over exactly one pair. The last rows carry the size censuses — 5 pairs of 9 for R, 9 pairs for D — every number engine-pinned before the prose.',
      head: ['the census question', 'R on {1, 2, 3}', 'D = “divides” on {1, 2, 3, 6}'],
      rows: [
        ['reflexive — every loop present?', '✓ — (1,1), (2,2), (3,3)', '✓ — (1,1), (2,2), (3,3), (6,6)'],
        ['symmetric — every arrow returned?', '✗ — (1,2) in, (2,1) out', '✗ — 1 | 2 runs, 2 ∤ 1 does not'],
        ['antisymmetric — no mutual arrows?', '✓ — no strict pair reversed', '✓ — a | b and b | a force a = b'],
        ['transitive — every shortcut present?', '✗ — (1,3) missing', '✓ — 1 | 2 and 2 | 6 force 1 | 6: present'],
        ['the verdict', 'one property short of the order world', 'a partial order — 5.3’s ground'],
        ['the size census', '5 pairs of the 9 in A × A', '9 pairs — 4 loops + 5 strict'],
      ],
    },
    {
      kind: 'para',
      text: 'Two honest footnotes close the preview. First, D is PARTIAL, not total: 2 and 3 are incomparable — 2 ∤ 3 and 3 ∤ 2 — so D does not rank every pair, and lesson 5.3 turns exactly that incomparability into its subject: the Hasse diagram, the levels, the diamond, with lub(2, 3) = 6 and glb(2, 3) = 1 computed on this very ground. Second, D arrived complete: it needed no closure — every shortcut its chains demand was already present — and that is worth a moment of respect. In practice relations arrive broken: the dependency register is missing its shortcuts, the social graph its mirrors, and the closure machines of this section are the standard repairs before the theory applies. The exam register knows this and asks closure counts cold; the next section shows where the counts are actually computed — in matrices, by products, at database scale.',
    },
    /* -------------------------------------------------------------- */
    /* 5. REPRESENTATIONS AT WORK                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Representations at Work' },
    {
      kind: 'para',
      text: 'Section one stored R twice; this section runs the second storage at full craft, because the matrix is where the census becomes arithmetic. Recall the setup: the ZERO-ONE MATRIX of a relation on A = {a₁, …, aₙ} is the n × n grid with M[i, j] = 1 when (aᵢ, aⱼ) ∈ R and 0 when not. For the pinned R the matrix reads — row 1: 1 1 0; row 2: 0 1 1; row 3: 0 0 1 — and Figure F6 sets it beside the matrix of its symmetric closure, where the two added cells (2,1) and (3,2) are highlighted: the repair of section three, now drawn in bits. The four properties read straight off the grid, no digraph required: the diagonal carries reflexivity, the mirror carries symmetry, paired off-diagonal 1s refute antisymmetry, and transitivity — that is the one that needs arithmetic, and it needs a product.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The zero-one matrix, and the inverse as transpose',
      text: 'The ZERO-ONE MATRIX of $R$ on $A = \\{a_1, \\ldots, a_n\\}$ has $M[i, j] = 1$ exactly when $(a_i, a_j) \\in R$. Thus the matrix stores the membership list as geometry: rows are first coordinates, columns second, and the pair (i, j) lives or dies by one bit. The INVERSE RELATION transposes it — $M_{R^{-1}} = M^{\\mathsf{T}}$, rows and columns exchanging seats — so the symmetric closure $s(R) = R \\cup R^{-1}$ is the matrix $M \\;\\text{OR}\\; M^{\\mathsf{T}}$, cell by cell: on the pinned R exactly the two cells (2,1) and (3,2) light up.',
    },
    {
      kind: 'figure',
      caption: 'The zero-one matrix of R, and of its symmetric closure. Left — five 1s: the loops on the diagonal, the strict pairs at (1,2) and (2,3); the diagonal reads 1, 1, 1 — reflexive ✓ — while M[1,2] = 1 and M[2,1] = 0 expose the one-way arrow: NOT symmetric. Right — the matrix of s(R) = R ∪ R⁻¹: the two new 1s at cells (2,1) and (3,2) highlighted, seven 1s in all, the grid now mirror-symmetric: M = Mᵀ. The strip: how each property reads off the matrix, the transpose as the inverse, OR-ing in the transpose as the symmetric closure.',
      svg: dm501F6(
        'The zero-one matrices of R and of its symmetric closure, with the two added cells highlighted',
        'Two panels. The left panel draws the three by three matrix of R: five 1s in green at (1,1), (1,2), (2,2), (2,3), (3,3) and 0s elsewhere; text notes the diagonal reads one, one, one — reflexive — and that the (1,2) entry outruns the (2,1) entry, so not symmetric. The right panel draws the matrix of the symmetric closure: the same cells plus two highlighted 1s at (2,1) and (3,2), seven in all; text notes the matrix is now mirror-symmetric. A strip beneath states how each property reads off the matrix and that OR-ing in the transpose draws the symmetric closure.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The composite and the boolean product',
      text: 'The COMPOSITE of two relations is $S \\circ R = \\{(a, c) : \\exists b,\\ (a, b) \\in R,\\ (b, c) \\in S\\}$ — first R, then S, chained through the middle element b. The MATRIX of the composite is the BOOLEAN PRODUCT: $M_{S \\circ R} = M_R \\odot M_S$, where entry $(i, j)$ is the OR over $k$ of $M_R[i, k] \\text{ AND } M_S[k, j]$. Thus a 1 lands exactly when some waypoint k joins a 2-step run — the product counts the paths, and $R^2 = R \\circ R$ is the 2-path relation whose matrix is $M \\odot M$.',
    },
    {
      kind: 'para',
      text: 'Run the product on the pinned R once, slowly — Figure F7 drew the answer, here is the arithmetic behind it. Entry (1,3) of M ⊙ M: the OR over k of M[1,k] AND M[k,3]. At k = 1: M[1,1] = 1 but M[1,3] = 0 — the AND dies. At k = 2: M[1,2] = 1 AND M[2,3] = 1 — the AND lives: the waypoint 2 joins the run 1 → 2 → 3. At k = 3: M[1,3] = 0 — dead. So entry (1,3) = 1: the pair (1,3) is in R², and the single 1 that M ⊙ M carries beyond M is exactly that cell — the matrix voice of the derivation’s ladder, which found t(R) = R ∪ R². Every other entry either rides the loops or dies at a 0, and the census of the product matches the census of the composite pair by pair: seven 1s, R plus exactly the shortcut.',
    },
    {
      kind: 'example',
      title: 'Illustration — the census, run cold on a new relation',
      steps: [
        'Take T = {(1,1), (2,2), (3,3), (1,2), (2,1)} on A = {1, 2, 3} — five pairs: three loops and one mutual pair between 1 and 2.',
        'Check reflexive: the loops (1,1), (2,2), (3,3) are all present ✓ — the diagonal of the matrix reads 1, 1, 1.',
        'Check symmetric: the one strict pair (1,2) returns as (2,1) ✓ — and every other pair is a loop, which returns itself.',
        'Check antisymmetric: 1 and 2 relate BOTH ways with 1 ≠ 2 — the mutual pair refutes the clause in one line ✗.',
        'Check transitive: the only risks are (1,2), (2,1) demanding (1,1) — present ✓ — and (2,1), (1,2) demanding (2,2) — present ✓.',
        'Conclude: reflexive ✓, symmetric ✓, antisymmetric ✗, transitive ✓ — the equivalence shape, with classes {1, 2} and {3}: lesson 5.2’s world, previewed in five checks.',
      ],
      answer: 'T is reflexive, symmetric and transitive but NOT antisymmetric — an equivalence relation whose classes are {1, 2} and {3}: one census, one verdict, the whole fork.',
    },
    {
      kind: 'para',
      text: 'Now the honest placement of the whole craft, because the matrix is not a classroom convenience — it is the storage the world actually runs. The CS shelf’s Database Management Systems book makes the identity explicit: a relational table IS a set of tuples — a relation in exactly this lesson’s sense — and the algebra of queries (select, join, project) is the algebra of relations and their composites. The join of two tables is the composite relation; the friend-of-a-friend query is a boolean product; the “is reachable from” query — every routing table, every dependency chain, every transitive follow — is a transitive closure, computed by Warshall’s machine or one of its cousins at O(n³) or better. This lesson’s five-pair ground is the smallest honest model of that industry: every technique scales unchanged, only the census grows. Set Theory owns the general theory of relations on arbitrary sets; Arithmetic and Number Systems owns the divisibility arithmetic of section four; the finite matrix craft that makes both computable belongs to this shelf.',
    },
    {
      kind: 'figure',
      caption: 'The representation census as one drawn table: every question of the property census, and then every machine of the closure section, answered in the digraph column and in the matrix column, with R’s own verdicts running down the rows — loops everywhere ✓, the one-way arrow ✗, no mutual arrows ✓, the missing shortcut ✗. The separator band: the three closures — what each machine adds in the drawing, and what it ORs into the matrix: the identity matrix for reflexivity, the transpose for symmetry, the boolean powers — Warshall’s O(n³) machine — for transitivity.',
      svg: dm501F8(
        'The representation census: every property question and closure machine answered in the digraph column and the matrix column, with R’s verdicts running down the rows',
        'A drawn table with three columns: the census question, the digraph answers, the matrix answers. Four property rows — reflexive, symmetric, antisymmetric, transitive — each with R’s verdict noted; then a separator band labelled the three closures, and three closure rows: the reflexive closure ORs in the identity matrix, the symmetric closure ORs in the transpose, the transitive closure is the boolean powers, Warshall’s machine. A strip beneath states two storages, one mathematics: draw to see, multiply to compute.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two storages, one mathematics — pick per task',
      text: 'The digraph and the matrix carry exactly the same information — one arrow per 1, one loop per diagonal 1 — so the choice between them is never about truth, only about work. The digraph answers at a glance: loops visible, one-way arrows visible, missing shortcuts visible. The matrix answers at scale: a thousand-node graph is undrawable but its product is computable, and Warshall’s machine never looks at a picture at all. The exam register knows this and hands you either storage — a drawn digraph in one item, a grid of 0s and 1s in the next — expecting the same four verdicts both ways. Practise the translation until it costs nothing: list pairs from the picture, draw the picture from the pairs, write the matrix from either. Level four drills exactly that translation under exam conditions.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'The register this lesson trains for is the two-voiced one the book has kept since chapter 1. The university course asks for working fluency: state the four properties as ∀-clauses, run a census on a given relation, compute closures by hand on a small ground, prove the small minimality arguments. GATE CS asks the same mathematics in multiple-choice costume, and its three favourite costumes on this topic are all pinned in this lesson: classify a relation from its matrix or its digraph, count what a closure adds, and recognise the divisibility ground. The distractors are engineered from exactly the confusions this lesson has priced — symmetric read as the negation of antisymmetric (the false friend of section two), the reflexive closure counted as work done (it added nothing on this ground), the transitive closure confused with the symmetric (shortcuts versus returns), and the partial order confused with the total (2 and 3 incomparable, remember).',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) CLASSIFY FROM THE MATRIX: given the pinned matrix — rows 1 1 0, 0 1 1, 0 0 1 — the census is reflexive ✓ (diagonal 1, 1, 1), NOT symmetric ✗ (the (1,2) entry outruns the (2,1) entry), antisymmetric ✓ (no paired off-diagonal 1s), NOT transitive ✗ (M ⊙ M lights at (1,3), where M reads 0); the distractors offer symmetric (dead at cell (2,1)), transitive (dead at cell (1,3)), equivalence relation (needs both dead answers to live), partial order (needs transitivity — one pair short). (2) CLOSURE COUNTS: on the pinned R, r(R) adds 0 pairs, s(R) adds exactly 2 — (2,1), (3,2) — t(R) adds exactly 1 — (1,3) — total 3; the distractors answer 0 (forgets both repairs), 1 (the transitive only), 2 (the symmetric only), 4 (every refused pair — the overshoot: (3,1) is added by no closure). (3) THE DIVISIBILITY CENSUS: on {1, 2, 3, 6} the divides relation carries exactly 9 pairs — 4 loops + 5 strict — reflexive, antisymmetric and transitive: a partial order, 5.3’s ground; the distractors count 8 (one short — (1,6) IS present, the very contrast with R’s missing (1,3)), count 10 (the census of the ≤ order on a 4-chain — imported from the wrong relation), claim equivalence (symmetry fails: 1 | 2 unreturned), or claim a total order (2 and 3 incomparable).',
    },
    {
      kind: 'para',
      text: 'And the arc, named honestly, because the exam’s last costume is always the placement question: which world does this relation belong to? Lesson 5.2 takes the census answers reflexive + symmetric + transitive and builds the EQUIVALENCE world — classes, partitions, quotient sets, congruence mod 3 as the canonical witness, and the smallest-equivalence-closure storm this lesson previewed at nine pairs. Lesson 5.3 takes reflexive + antisymmetric + transitive and builds the ORDER world — the partial order, the Hasse diagram drawn on the 9-pair divisibility ground pinned here, joins and meets, lattices. Lesson 5.4 turns that order world into an algorithm — topological sorting, Kahn’s queue, the scheduler behind every build system. The census of this lesson is the fork in all three roads; the closures are the repairs that move a relation between worlds when the raw data arrives broken; the two representations are the storages both worlds are computed in. Master the four questions, price the three repairs, own both storages — and the rest of the chapter is territory already mapped.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 0, 1, 4, 3]                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the census and the repairs',
      items: [
        {
          q: 'The pinned relation R = {(1,1), (2,2), (3,3), (1,2), (2,3)} on A = {1, 2, 3} — which of the four census properties does R hold?',
          options: [
            'reflexive — all three loops (1,1), (2,2), (3,3) are present',
            'symmetric — every arrow in R carries its return',
            'transitive — every chained pair carries its shortcut',
            'none of the four — R fails the whole census',
            'symmetric and transitive both — R is nearly an equivalence relation',
          ],
          answer: 0,
          explain: 'The census runs: the three loops (1,1), (2,2), (3,3) are all present, one per element — reflexive ✓, option (a). Option (b) dies on the pinned witness: (1,2) ∈ R but (2,1) ∉ R — the arrow 1 → 2 runs unreturned. Option (c) dies on the other: (1,2), (2,3) ∈ R but (1,3) ∉ R — the chain runs, the shortcut never arrives. Option (d) is doubly wrong: R also holds ANTISYMMETRIC (no strict pair has its reverse), so two of the four hold, not none. Option (e) stacks both dead answers into one claim — each falls to its own witness above.',
        },
        {
          q: 'The reflexive closure r(R) = R ∪ Δ of the pinned R adds which pairs?',
          options: [
            'none — Δ = {(1,1), (2,2), (3,3)} already sits inside R, so r(R) = R',
            'exactly (1,3) — the missing shortcut',
            'exactly (2,1) and (3,2) — the missing reverses',
            'all four pairs that A × A holds and R does not',
            'the three loops must be re-added to make the union safe',
          ],
          answer: 0,
          explain: 'R was born reflexive — every loop the identity Δ = {(1,1), (2,2), (3,3)} would add is already present, the union absorbs, and r(R) = R with all five pairs unchanged: option (a). Option (b) prices the TRANSITIVE repair — the shortcut (1,3) is the path ladder’s addition, not the loop machine’s. Option (c) prices the SYMMETRIC repair — the two returns belong to R ∪ R⁻¹. Option (d) overshoots to A × A: a closure adds only what its property demands, never the whole product. Option (e) misunderstands unions — re-adding a pair already in a set changes nothing: sets have no duplicates to refresh.',
        },
        {
          q: 'The symmetric closure s(R) = R ∪ R⁻¹ of the pinned R adds exactly which pairs?',
          options: [
            '(1,3) alone — the shortcut the chain 1 → 2 → 3 demands',
            '(2,1) and (3,2) — the returns of the two one-way arrows',
            '(2,1), (3,2) and (1,3) — every pair R refuses',
            '(3,1) as well — symmetry must finish the job',
            'nothing — R is already symmetric',
          ],
          answer: 1,
          explain: 'The inverse R⁻¹ = {(1,1), (2,2), (3,3), (2,1), (3,2)} contributes exactly the two pairs R lacks, so s(R) adds exactly (2,1) and (3,2) — seven pairs, every arrow now both ways: option (b). Option (a) is the transitive closure’s addition. Option (c) over-repairs: the symmetric closure only mirrors pairs ALREADY in R, and (1,3) is not — symmetry demands no mirror for a pair that does not exist. Option (d) compounds the error: (3,1) is added by NO closure — no path runs out of 3, and nothing in R mirrors it. Option (e) is refuted by the pinned witness: (1,2) in, (2,1) out.',
        },
        {
          q: 'The transitive closure t(R) of the pinned R adds exactly one pair — which, and which run of arrows witnesses the demand?',
          options: [
            'nothing is added — R is already transitive',
            '(2,1) — the return of the arrow 1 → 2',
            '(3,2) — the return of the arrow 2 → 3',
            '(2,1) and (3,2) — transitivity demands symmetry first',
            '(1,3) — the 2-path 1 → 2 → 3 runs, so the shortcut 1 → 3 must join',
          ],
          answer: 4,
          explain: 'The chain (1,2), (2,3) ∈ R runs through the middle element 2, transitivity demands the shortcut (1,3), it is missing from R — and t(R) = R ∪ {(1,3)} supplies exactly it, six pairs: option (e). Option (a) is refuted by that very chain — the demand is real and unpaid. Options (b) and (c) mistake returns for shortcuts: transitivity never demands a reverse arrow, only the end-to-end arrow of a run. Option (d) is the classic conflation of the two machines — those two pairs are the SYMMETRIC closure’s additions; the repairs are independent, each priced separately.',
        },
        {
          q: 'The divisibility relation “a divides b” on {1, 2, 3, 6} — how many ordered pairs does it carry, and what is it?',
          options: [
            '8 pairs — one shortcut is missing, exactly as in R',
            '9 pairs — but antisymmetry fails: (2,6) and (6,2) both run',
            '9 pairs — and an equivalence relation: everything divides everything mutually',
            '9 pairs — reflexive, antisymmetric and transitive: a partial order, the ground lesson 5.3 draws',
            '9 pairs — and every pair comparable: a total order',
          ],
          answer: 3,
          explain: 'Count from the arithmetic: 1 divides all four, 2 divides two, 3 divides two, 6 divides one — 4 + 2 + 2 + 1 = 9 pairs, and the census closes with all three order properties: loops everywhere, arrows one-way, every demanded shortcut present — a partial order, 5.3’s ground: option (d). Option (a) undercounts by the pair that matters most — (1,6) IS present, the exact contrast with R’s missing (1,3). Option (b) misfires on antisymmetry: 2 | 6 runs and 6 ∤ 2 does not — no strict pair has its reverse. Option (c) misfires on symmetry: divisibility ranks rather than merges — 1 | 2 unreturned. Option (e) overreaches: 2 ∤ 3 and 3 ∤ 2 — the incomparable pair that makes the order PARTIAL, not total.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Property Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the definition of a relation on a set A, write the pinned R = {(1,1), (2,2), (3,3), (1,2), (2,3)} as a subset of A × A for A = {1, 2, 3}, and say how many pairs of A × A it refuses.',
            solution: [
              'Recall the definition: a relation on A is any subset R ⊆ A × A — a set of ordered pairs, nothing more.',
              'Take the ground A = {1, 2, 3}: the product A × A carries 3 · 3 = 9 ordered pairs.',
              'Count the pinned R: five pairs — the three loops (1,1), (2,2), (3,3) and the two strict arrows (1,2), (2,3).',
              'Subtract: R refuses 9 − 5 = 4 pairs — (1,3), (2,1), (3,1) and (3,2).',
            ],
            answer: 'A relation on A is a subset R ⊆ A × A; the pinned R keeps 5 of the 9 pairs of {1, 2, 3} × {1, 2, 3} and refuses four: (1,3), (2,1), (3,1), (3,2).',
          },
          {
            q: 'Read the digraph: a relation on {1, 2, 3} is drawn with a loop at each of the three nodes, an arrow from 1 to 2 and an arrow from 2 to 3, and nothing else. List the pairs, then name the reverse arrows the drawing does not carry.',
            solution: [
              'Recall the storage: one node per element, one arrow per ordered pair, one loop per pair (a, a).',
              'List the loops: (1,1), (2,2), (3,3) — a loop at every node.',
              'List the arrows: 1 → 2 is the pair (1,2); 2 → 3 is the pair (2,3).',
              'Check the reverses: the arrow 2 → 1 would carry (2,1) — absent; the arrow 3 → 2 would carry (3,2) — absent.',
              'Conclude: the drawing is the pinned R itself — five pairs, two one-way arrows, and the shortcut 1 → 3 missing besides.',
            ],
            answer: 'The digraph is exactly R = {(1,1), (2,2), (3,3), (1,2), (2,3)}; the reverses (2,1) and (3,2) are absent — the arrows 1 → 2 and 2 → 3 run one-way.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Compute the reflexive closure and the symmetric closure of S = {(1,2), (2,3)} on A = {1, 2, 3}: list the pairs each adds, and give the size of each result.',
            solution: [
              'Recall the two formulas: r(S) = S ∪ Δ_A with Δ_A = {(1,1), (2,2), (3,3)}, and s(S) = S ∪ S⁻¹.',
              'Run the reflexive closure: none of the three loops is present, so all three join — r(S) = {(1,1), (2,2), (3,3), (1,2), (2,3)}: five pairs, three added.',
              'Run the inverse: S⁻¹ = {(2,1), (3,2)} — the two strict pairs reversed, nothing else to mirror.',
              'Run the symmetric closure: s(S) = S ∪ S⁻¹ = {(1,2), (2,3), (2,1), (3,2)}: four pairs, the two reverses added, the loops still absent.',
              'Conclude the contrast with the pinned R, where the prices swapped: there the reflexive closure added nothing and the symmetric added two — each machine adds only what is missing, never more.',
            ],
            answer: 'r(S) = S ∪ {(1,1), (2,2), (3,3)} — 5 pairs, exactly the three loops added; s(S) = S ∪ {(2,1), (3,2)} — 4 pairs, exactly the two reverses added.',
            figures: [
              {
                caption: 'Solved on the figure: the two closures of S = {(1,2), (2,3)} — the reflexive closure adds the three loops (highlighted), the symmetric closure adds the two returns (highlighted) — each machine adding only what its property demands, and neither result transitive yet.',
                svg: dm501S1(),
              },
            ],
          },
          {
            q: 'Run the four-property census on T = {(1,1), (2,2), (3,3), (1,2), (2,1)} on A = {1, 2, 3}: give each verdict with its witness.',
            solution: [
              'Check reflexive: the loops (1,1), (2,2), (3,3) are all present ✓ — the diagonal reads 1, 1, 1.',
              'Check symmetric: the one strict pair (1,2) returns as (2,1) ✓ — and every other pair is a loop, which returns itself.',
              'Check antisymmetric: 1 and 2 relate BOTH ways with 1 ≠ 2 — the mutual pair refutes the clause ✗.',
              'Check transitive: the risks are (1,2), (2,1) demanding (1,1) — present ✓ — and (2,1), (1,2) demanding (2,2) — present ✓.',
              'Conclude: reflexive, symmetric, transitive, not antisymmetric — the equivalence shape, with classes {1, 2} and {3}: lesson 5.2’s world, previewed.',
            ],
            answer: 'T is reflexive ✓, symmetric ✓, NOT antisymmetric ✗ (witness: (1,2), (2,1) both in with 1 ≠ 2), transitive ✓ — an equivalence relation whose classes are {1, 2} and {3}.',
            figures: [
              {
                caption: 'Solved on the figure: the census run on T — four panels, four verdicts: reflexive ✓ (all loops), symmetric ✓ (the mutual pair (1,2), (2,1)), antisymmetric ✗ (that same mutual pair refutes), transitive ✓ (both demands met) — the equivalence shape 5.2 builds.',
                svg: dm501S2(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Compute the transitive closure of S = {(1,2), (2,3)} on {1, 2, 3} by the path ladder S ∪ S² ∪ S³: list each power, then the closure.',
            solution: [
              'Recall the ladder law: on a 3-element ground, t(S) = S ∪ S² ∪ S³ — no shortcut needs more than three arrows.',
              'Compute S², the 2-paths: the only middle witness is 2 — (1,2) ∈ S and (2,3) ∈ S — so S² = {(1,3)}.',
              'Compute S³, the 3-paths: a run of three arrows would need a pair leaving 3, and none exists — S³ = ∅, and the ladder stops.',
              'Union the ladder: t(S) = {(1,2), (2,3)} ∪ {(1,3)} = {(1,2), (2,3), (1,3)} — three pairs, exactly one added.',
              'Check the result transitive: the only demand ever raised, (1,2), (2,3) ⟹ (1,3), is now paid ✓ — the closure is genuinely closed.',
            ],
            answer: 't(S) = S ∪ S² = {(1,2), (2,3), (1,3)} — S² = {(1,3)} via the 2-path 1 → 2 → 3, S³ = ∅: exactly one pair added.',
          },
          {
            q: 'Prove that symmetric and antisymmetric are not negations of each other: exhibit a relation on {1, 2, 3} that is both, one that is symmetric but not antisymmetric, one that is antisymmetric but not symmetric, and one that is neither.',
            solution: [
              'Take BOTH: the identity Δ = {(1,1), (2,2), (3,3)} — every pair is a loop, so every pair returns (symmetric ✓) and no distinct pair exists to be mutual (antisymmetric ✓); the empty relation agrees.',
              'Take symmetric only: {(1,1), (2,2), (3,3), (1,2), (2,1)} — the mutual pair satisfies symmetry and refutes antisymmetry in the same stroke.',
              'Take antisymmetric only: the pinned R — (1,2) in, (2,1) out.',
              'Take neither: U = {(1,2), (2,1), (1,3)} — the mutual pair kills antisymmetry, the unreturned (1,3) kills symmetry.',
              'Conclude: all four cells of the 2 × 2 census are inhabited — the two properties vary independently, and the true negation of symmetric is merely “some pair unreturned”, a far weaker statement than antisymmetry.',
            ],
            answer: 'Both: Δ (or ∅); symmetric not antisymmetric: {(1,1), (2,2), (3,3), (1,2), (2,1)}; antisymmetric not symmetric: the pinned R; neither: {(1,2), (2,1), (1,3)} — all four census cells inhabited.',
          },
          {
            q: 'The zero-one matrix of S = {(1,2), (2,3)} on {1, 2, 3} has row 1: 0 1 0, row 2: 0 0 1, row 3: 0 0 0. Compute the boolean product M ⊙ M, read off S², and interpret the single 1.',
            solution: [
              'Recall the rule: entry (i, j) of M ⊙ M is the OR over k of M[i, k] AND M[k, j] — a 1 exactly when some waypoint k carries a 2-path i → k → j.',
              'Run row 1: its only 1 sits at k = 2, and row 2’s only 1 sits at column 3 — so entry (1,3) = 1 AND 1 = 1; every other meeting of row 1 dies at a 0.',
              'Run rows 2 and 3: row 2’s 1 sits at k = 3, but row 3 is all zeros — no 2-path leaves 3; row 3 has no 1 to start with.',
              'Read the result: M ⊙ M carries a single 1, at entry (1,3) — so S² = {(1,3)}.',
              'Interpret: the single 1 IS the 2-path 1 → 2 → 3 — the product computes the composite, and the transitive closure will OR it in: t(S) = S ∪ {(1,3)}.',
            ],
            answer: 'M ⊙ M has exactly one 1, at entry (1,3): S² = {(1,3)} — the 2-path 1 → 2 → 3, computed as the OR over waypoints of ANDs, the matrix voice of the composite.',
            figures: [
              {
                caption: 'Solved on the figure: the boolean product checked — row 1 of M meets column 3 of M at the waypoint k = 2 (both entries 1), so entry (1,3) of the product lights up and nothing else does: M ⊙ M = the single 1 at (1,3), the matrix voice of S² = {(1,3)}.',
                svg: dm501S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). A relation on {1, 2, 3} has the zero-one matrix with row 1: 1 1 0, row 2: 0 1 1, row 3: 1 0 1. Its census is: (a) reflexive and symmetric, not transitive (b) reflexive and antisymmetric, but not transitive (c) symmetric — every arrow returns (d) an equivalence relation (e) a partial order. Choose, and refute the four you reject.',
            solution: [
              'Read the pairs off the matrix: (1,1), (1,2), (2,2), (2,3), (3,1), (3,3) — six pairs, the pinned R plus (3,1).',
              'Check the diagonal: 1, 1, 1 — reflexive ✓. Check symmetry: entry (1,2) is 1 while entry (2,1) is 0 — a one-way arrow, so ✗.',
              'Check antisymmetry: scan the off-diagonal 1s — (1,2), (2,3), (3,1) — none has its mirror ✓.',
              'Check transitivity: (1,2) and (2,3) are in, so (1,3) is demanded — its entry is 0 — ✗: option (b).',
              'Refute the rest: (a) and (c) claim symmetry, dead at entry (2,1); (d) needs symmetric AND transitive, both already dead; (e) claims transitivity, dead at the same missing (1,3) — the census lands exactly one property short of the order world, as R does.',
            ],
            answer: '(b) reflexive ✓, antisymmetric ✓, not transitive ✗ — the same census as the pinned R: the added pair (3,1) changes nothing the four questions ask.',
          },
          {
            q: 'Exam-style (GATE CS register). On the pinned R = {(1,1), (2,2), (3,3), (1,2), (2,3)}, the three closures together add how many pairs, and which? (a) 0 (b) 1 (c) 2 (d) 3 (e) 4. Choose, and refute the four you reject.',
            solution: [
              'Run the reflexive machine: R is already reflexive — 0 pairs added.',
              'Run the symmetric machine: exactly (2,1) and (3,2) — 2 pairs.',
              'Run the transitive machine: the 2-path 1 → 2 → 3 forces the shortcut — exactly (1,3) — 1 pair.',
              'Total: 0 + 2 + 1 = 3 added pairs, for closure sizes 5, 7 and 6 — option (d).',
              'Refute the rest: (a) forgets both repairs; (b) counts only the transitive addition; (c) counts only the symmetric additions; (e) would add every refused pair — but (3,1) is claimed by no machine: no path runs out of 3, and nothing in R mirrors it.',
            ],
            answer: '(d) 3 pairs in total — (2,1) and (3,2) from the symmetric closure, (1,3) from the transitive closure, the reflexive closure adding nothing; (3,1) is added by none.',
          },
          {
            q: 'Exam-style (GATE CS register). A digraph on {1, 2, 3, 4} carries a loop at every node, the arrows 1 → 2 and 2 → 1, and the arrow 3 → 4 — nothing else. The census reads: (a) reflexive and transitive, but neither symmetric nor antisymmetric (b) reflexive and symmetric — an equivalence relation (c) antisymmetric — no two-way arrows (d) reflexive, symmetric and transitive (e) not transitive — the arrow 3 → 4 dangles. Choose, and refute the four you reject.',
            solution: [
              'List the pairs: four loops, the mutual pair (1,2), (2,1), and the one-way (3,4).',
              'Check reflexive: loops at every node ✓.',
              'Check symmetry: (3,4) is in but (4,3) is out ✗; check antisymmetry: 1 and 2 relate both ways with 1 ≠ 2 ✗ — NEITHER arrow-property holds.',
              'Check transitivity: the risks are the mutual pair demanding (1,1) and (2,2) — both present ✓ — and the loops, which demand nothing new ✓ — so ✓: option (a).',
              'Refute the rest: (b) and (d) claim symmetry, dead at the unreturned 3 → 4; (c) claims antisymmetry, dead at the mutual 1 ↔ 2; (e) misreads a dangling arrow as a transitivity failure — transitivity never demands a return, only shortcuts, and no shortcut is missing.',
            ],
            answer: '(a) reflexive ✓, transitive ✓, symmetric ✗ (the unreturned 3 → 4), antisymmetric ✗ (the mutual 1 ↔ 2) — the census with neither arrow-property holding.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). On {1, 2, 3, 4}, the relation C = {(1,2), (2,3), (3,4)}: the transitive closure t(C) carries how many pairs? (a) 3 (b) 4 (c) 6 (d) 8 (e) 16. Choose, and refute the four you reject.',
            solution: [
              'Recall the ladder: t(C) = C ∪ C² ∪ C³ ∪ C⁴ — every pair (a, b) joined by a run of arrows.',
              'Run C², the 2-paths: 1 → 2 → 3 and 2 → 3 → 4 — adds (1,3) and (2,4).',
              'Run C³, the 3-paths: 1 → 2 → 3 → 4 — adds (1,4); C⁴ is empty, the chain runs out.',
              'Census: 3 originals + 2 + 1 = 6 pairs — t(C) is the strict upper triangle of ≤: option (c).',
              'Refute the rest: (a) forgets every shortcut; (b) adds one only; (d) overshoots — there are exactly six pairs above the diagonal on four nodes; (e) answers 4² = 16, the whole product A × A — the size of the ground, not of the closure.',
            ],
            answer: '(c) 6 — t(C) = {(1,2), (1,3), (1,4), (2,3), (2,4), (3,4)}, the strict upper triangle: three originals plus the three shortcuts the ladder adds.',
          },
          {
            q: 'Exam-style (GATE CS register). On {1, 2, 3, 4}, the relation V = {(a, b) : a divides b} — its census and pair count: (a) 8 pairs, a partial order but not total (b) 10 pairs, a total order (c) 9 pairs, a partial order (d) 8 pairs, an equivalence relation (e) 12 pairs, a partial order. Choose, and refute the four you reject.',
            solution: [
              'Census the loops: (1,1), (2,2), (3,3), (4,4) — four, so reflexive ✓.',
              'Census the strict pairs: 1 divides all — (1,2), (1,3), (1,4); 2 divides 4 — (2,4); 3 divides nothing new; 4 divides nothing new: four strict pairs, 4 + 4 = 8 in all.',
              'Run the census: antisymmetric ✓ (a | b and b | a force a = b), transitive ✓ ((1,2), (2,4) force (1,4) — present), symmetric ✗ (1 | 2 unreturned) — a partial order.',
              'Check totality: 2 ∤ 3 and 3 ∤ 2 — incomparable — and 3 ∤ 4 too: the order is PARTIAL: option (a).',
              'Refute the rest: (b) counts 10, the census of the TOTAL order ≤ on {1, 2, 3, 4} — imported from the wrong relation; (c) counts 9, the {1, 2, 3, 6} census from the wrong ground; (d) claims equivalence — divisibility is never symmetric; (e) overshoots to 12, a count no relation on this ground carries.',
            ],
            answer: '(a) 8 pairs — four loops plus (1,2), (1,3), (1,4), (2,4) — reflexive, antisymmetric, transitive: a partial order with 2 and 3 (and 3 and 4) incomparable; 10 is the ≤-count, 9 the {1, 2, 3, 6} census.',
          },
          {
            q: 'University register. Find the smallest equivalence relation containing the pinned R — the closure under reflexive, symmetric and transitive all at once — and prove your count.',
            solution: [
              'Start from the census: R is already reflexive — no loop work to do.',
              'Add symmetry: the arrows (1,2), (2,3) gain their returns — (2,1), (3,2) join.',
              'Add transitivity on the widened relation: 1 → 2 → 3 now demands (1,3), and 3 → 2 → 1 demands (3,1) — both join.',
              'Re-check symmetry after the additions: (1,3) demands its mirror (3,1) — already in; (3,1) demands (1,3) — in: the storm settles.',
              'Conclude the count: all 9 pairs of A × A — the classes collapse to the single block {1, 2, 3}, 5.2’s one-block quotient in miniature.',
            ],
            answer: 'The smallest equivalence relation containing R is A × A itself — all 9 pairs: symmetry adds (2,1), (3,2); transitivity then forces (1,3), and symmetry mirrors it to (3,1) — the single class {1, 2, 3} swallows the ground.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove that the transitive closure is the intersection of all transitive supersets: t(R) = ⋂ {S : R ⊆ S ⊆ A × A, S transitive}. Prove the intersection is transitive, contains R, and is the smallest such.',
            solution: [
              'Set up the family: F = {S : R ⊆ S, S transitive} — nonempty, since A × A itself is transitive (every demand met).',
              'Prove the intersection transitive: take (a,b), (b,c) ∈ ⋂F — then both lie in EVERY member S, and each S is transitive, so (a,c) ∈ every S — hence (a,c) ∈ ⋂F.',
              'Prove containment: every member contains R, so the intersection contains R — R ⊆ ⋂F.',
              'Prove minimality: any transitive superset T of R is a member of F, and an intersection is contained in every member — so ⋂F ⊆ T: the smallest transitive superset.',
              'Run it on the pinned R: every transitive superset of R contains (1,3) — transitivity forces it via (1,2), (2,3) — so the intersection contains (1,3); and R ∪ {(1,3)} is itself transitive (it is the ≤ order), so the intersection is exactly R ∪ {(1,3)}: one pair added, the engine’s pin.',
            ],
            answer: 'The intersection of transitive relations is transitive (each demanded pair lies in every member, hence in the meet), it contains R, and it sits inside every transitive superset — so it IS t(R); on the pinned R every transitive superset contains (1,3), and R ∪ {(1,3)} is transitive — t(R) = R ∪ {(1,3)}.',
          },
          {
            q: 'Prove that s(R) = R ∪ R⁻¹ is the smallest symmetric superset of R: prove containment, symmetry, and minimality — then run the proof on the pinned R and confirm the added pairs.',
            solution: [
              'Prove containment: R ⊆ R ∪ R⁻¹ by the definition of union — trivial, but state it.',
              'Prove symmetry: the inverse of a union is the union of the inverses, and (R⁻¹)⁻¹ = R — so (R ∪ R⁻¹)⁻¹ = R⁻¹ ∪ R = R ∪ R⁻¹: the set is its own inverse, which is symmetry, exactly.',
              'Prove minimality: let T be any symmetric superset of R; take (a, b) ∈ R⁻¹ — then (b, a) ∈ R ⊆ T, and T symmetric forces (a, b) ∈ T — so R⁻¹ ⊆ T, hence R ∪ R⁻¹ ⊆ T.',
              'Run it on the pinned R: R⁻¹ = {(1,1), (2,2), (3,3), (2,1), (3,2)} — the loops invert to themselves, the strict arrows swap — so s(R) = R ∪ {(2,1), (3,2)}: exactly the two returns, seven pairs.',
              'Conclude the general law: the symmetric closure costs one union — no iteration, unlike the transitive closure’s path ladder; symmetry is a local repair (each pair mirrored independently), transitivity a global one (each new mirror can open new demands).',
            ],
            answer: 's(R) = R ∪ R⁻¹ contains R, is its own inverse (hence symmetric), and lies inside every symmetric superset — symmetry forces every reverse of every R-pair — so it is the smallest; on the pinned R it adds exactly (2,1) and (3,2): the two missing returns, seven pairs in all.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The relation',
      latex: 'R \\subseteq A \\times A',
      note: 'A relation on A is a set of ordered pairs from the product A × A — nothing more. On A = {1, 2, 3} the product carries 3 · 3 = 9 pairs; the pinned R = {(1,1), (2,2), (3,3), (1,2), (2,3)} keeps 5 and refuses 4: (1,3), (2,1), (3,1), (3,2). Advanced Algebra opened the set-of-pairs view; this chapter audits it.',
    },
    {
      kind: 'formula',
      name: 'The four properties (the census)',
      latex: '\\forall a: (a,a) \\in R; \\; (a,b) \\in R \\Rightarrow (b,a) \\in R; \\; (a{=}b) \\Leftarrow ((a,b),(b,a) \\in R); \\; (a,c) \\in R \\Leftarrow ((a,b),(b,c) \\in R)',
      note: 'Four ∀-clauses, four questions: loops, returns, one-way arrows, shortcuts. On the pinned R: reflexive ✓, NOT symmetric — (1,2) in, (2,1) out — antisymmetric ✓, NOT transitive — (1,3) missing. Two of four — the census that forks 5.2’s equivalence world from 5.3’s order world.',
    },
    {
      kind: 'formula',
      name: 'The three closures',
      latex: 'r(R) = R \\cup \\Delta_A, \\qquad s(R) = R \\cup R^{-1}, \\qquad t(R) = R \\cup R^2 \\cup \\cdots \\cup R^{n}',
      note: 'The smallest repairs: the reflexive closure adds missing loops (on R: nothing), the symmetric closure adds missing reverses (on R: exactly (2,1) and (3,2) — 7 pairs), the transitive closure adds missing shortcuts (on R: exactly (1,3) — 6 pairs, witnessed by the 2-path 1 → 2 → 3). Each is the smallest superset holding its property — never a pair more.',
    },
    {
      kind: 'formula',
      name: 'The inverse relation',
      latex: 'R^{-1} = \\{(b, a) : (a, b) \\in R\\}, \\qquad M_{R^{-1}} = M^{\\mathsf{T}}',
      note: 'Every pair reversed: the strict arrows (1,2), (2,3) swap to (2,1), (3,2); the loops invert to themselves. In the matrix, the inverse is the transpose — rows and columns exchange seats. R ∪ R⁻¹ is always symmetric: it is its own inverse, which is the symmetric closure in one union.',
    },
    {
      kind: 'formula',
      name: 'The composite and the boolean product',
      latex: 'S \\circ R = \\{(a, c) : \\exists b,\\ (a, b) \\in R,\\ (b, c) \\in S\\}, \\qquad M_{S \\circ R} = M_R \\odot M_S',
      note: 'Entry (i, j) of the boolean product is the OR over k of M[i, k] AND M[k, j] — a 1 exactly when some waypoint k joins a 2-step run. R² is the 2-path relation: on the pinned R, R² = R ∪ {(1,3)} — six pairs, the single new one witnessed by k = 2, and R² is exactly the ≤ order on {1, 2, 3}.',
    },
    {
      kind: 'formula',
      name: 'Warshall’s law',
      latex: 'W_k[i, j] := W_{k-1}[i, j] \\;\\text{OR}\\; \\big(W_{k-1}[i, k] \\;\\text{AND}\\; W_{k-1}[k, j]\\big), \\qquad O(n^3)',
      note: 'The transitive closure computed as reachability: n rounds, each admitting one more node as a waypoint; after round k the matrix holds every path whose waypoints lie in {1, …, k}. Three nested loops — O(n³) — the CS shelf’s Algorithms book owns the analysis; on the 3-element pinned ground the machine lights exactly the one cell (1,3).',
    },
    {
      kind: 'terms',
      items: [
        { term: 'relation (on a set)', def: 'A subset R ⊆ A × A: a set of ordered pairs from the product, membership the entire object. On A = {1, 2, 3} the product carries 9 pairs; the pinned R keeps five — three loops, two strict arrows — and refuses four. Any subset whatsoever qualifies: the four properties are the laws that make a subset interesting.' },
        { term: 'reflexive', def: 'Every element relates to itself: ∀a ∈ A, (a, a) ∈ R. The loop property — every digraph node carries a loop, the matrix diagonal is all 1s. The pinned R is reflexive: (1,1), (2,2), (3,3) all present. Failure needs just one missing loop.' },
        { term: 'symmetric', def: 'Every kept pair keeps its reverse: (a, b) ∈ R ⟹ (b, a) ∈ R. The return property — every arrow runs both ways, the matrix equals its transpose. The pinned R fails it: (1,2) in, (2,1) out. NOT the negation of antisymmetric: a relation can be both, either, or neither.' },
        { term: 'antisymmetric', def: 'No two distinct elements relate in both directions: (a, b), (b, a) ∈ R together force a = b. The one-way property among distinct elements — loops are exempt by design. The pinned R holds it: neither strict pair (1,2), (2,3) has its reverse. Divisibility holds it arithmetically: a | b and b | a force a = b.' },
        { term: 'transitive', def: 'Every chained pair keeps its shortcut: (a, b), (b, c) ∈ R ⟹ (a, c) ∈ R. The shortcut property — every 2-step walk must have its direct arrow. The pinned R fails it: (1,2), (2,3) chain but (1,3) is missing — exactly the pair the transitive closure adds.' },
        { term: 'closure', def: 'The smallest superset of R holding a given property: never removes, always fixes, never overpays. The three machines: r(R) = R ∪ Δ (on R: adds nothing), s(R) = R ∪ R⁻¹ (adds exactly (2,1), (3,2)), t(R) = R ∪ R² ∪ ⋯ ∪ Rⁿ (adds exactly (1,3)). Existence by the intersection argument — the intersection of transitive relations is transitive, and A × A anchors the family.' },
        { term: 'the digraph', def: 'The drawn storage: one node per element, one arrow per strict pair, one loop per reflexive pair. The census reads off it at a glance — loops everywhere = reflexive; no one-way arrows = symmetric; no mutual arrows = antisymmetric; every path’s end-arrow drawn = transitive. The GATE CS register hands you digraphs precisely because the four verdicts are visible.' },
        { term: 'the zero-one matrix', def: 'The computed storage: M[i, j] = 1 when (i, j) ∈ R, else 0. The diagonal carries reflexivity; the mirror test M = Mᵀ carries symmetry; paired off-diagonal 1s refute antisymmetry; the product test M ⊙ M ≤ M carries transitivity. Every table in a relational database is this storage at scale — the CS shelf’s Database Management Systems ground.' },
        { term: 'the inverse relation', def: 'R⁻¹ = {(b, a) : (a, b) ∈ R} — every pair reversed. Loops invert to themselves; strict arrows swap. The matrix of the inverse is the transpose. R ∪ R⁻¹ is always symmetric (its own inverse), which makes the symmetric closure a single union.' },
        { term: 'the composite', def: 'S ∘ R = {(a, c) : some b carries (a, b) ∈ R and (b, c) ∈ S} — two relations chained through a middle element. R² is the 2-path relation; the matrix voice is the boolean product M ⊙ M, entry (i, j) the OR over k of ANDs. On the pinned R: R² = R ∪ {(1,3)} — the ladder’s decisive rung.' },
        { term: 'Warshall’s algorithm', def: 'The transitive closure computed as reachability: n rounds, each admitting one more waypoint, each round OR-ing in the routes through it — W[i, j] := W[i, j] OR (W[i, k] AND W[k, j]). O(n³) by its three nested loops; the CS shelf’s Algorithms book owns the analysis, and on the pinned 3-element ground the machine lights exactly the one cell (1,3).' },
        { term: 'the identity relation Δ', def: 'Δ_A = {(a, a) : a ∈ A} — every element tied to itself and nothing else. The identity of composition (R ∘ Δ = Δ ∘ R = R), the additive unit of the reflexive closure (r(R) = R ∪ Δ), and the smallest reflexive relation on A. On the pinned ground: Δ = {(1,1), (2,2), (3,3)} — already inside R, so the reflexive repair is empty.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one defined the object: a relation is a set of ordered pairs, R ⊆ A × A — the pinned R on {1, 2, 3} keeping five of the nine cells — and stored it twice, as the digraph and as the zero-one matrix. Section two ran the census: four properties, four ∀-clauses — reflexive ✓, NOT symmetric ((1,2) in, (2,1) out), antisymmetric ✓, NOT transitive ((1,3) missing) — with the warning that symmetric and antisymmetric are not negations, all four census cells inhabited. Section three built the repairs: the reflexive closure adds nothing, the symmetric closure adds exactly (2,1) and (3,2), the transitive closure adds exactly (1,3) — the path ladder R ∪ R² ∪ ⋯ ∪ Rⁿ rung by rung, Warshall’s O(n³) machine named, the existence law proved by the intersection argument. Section four previewed the order world: divisibility on {1, 2, 3, 6} — nine pairs, reflexive, antisymmetric, transitive — a partial order, the ground 5.3 draws as the diamond, against R exactly one pair short. Section five ran the representations: matrices, the boolean product, R² counting 2-paths — the craft every database runs on. Section six read the exam: the three GATE CS costumes, classified from matrices, closure counts priced, the divisibility census. The census is yours; the closures are priced; both storages translate. Lesson 5.2 partitions the sameness world next — the census with symmetric in place of antisymmetric — and everything it builds stands on the four questions this lesson taught you to ask cold.',
    },
  ],
}
