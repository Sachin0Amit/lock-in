import type { Chapter, Lesson } from '../../../types'

/**
 * Discrete Mathematics — chapter 5 "Relations: Order and Equivalence"
 * (CLOSED COMPLETE by the MATHS LANE DM RUN 5 — the owner's whole-book
 * directive; the four-seat swarm: two launched, then two, recovered across
 * two sandbox recycles — seats 503/504 re-banked, seats 501/502
 * re-authored from the banked specs on the union line).
 *
 * The four seats: 5.1 'Properties and Closures' (dm501 — 13,634 words, the
 * four-property census on the pinned R, the three closures +0/+2/+1, the
 * path-ladder derivation of the transitive closure, the 9-pair
 * divisibility partial order, zero-one matrices and digraphs, Warshall
 * named, key 00143); 5.2 'Equivalence Relations and Partitions' (dm502 —
 * 14,390 words, the mod-3 classes with [7] = {1, 4, 7, 10}, the class
 * theorem derived, Bell(3) = 5 and Bell(4) = 15, the fraction relation
 * ad = bc — one rational, many fractions, the quotient world, key 00214);
 * 5.3 'Partial Orderings and Hasse Diagrams' (dm503 — 12,636 words, the
 * diamond and the powerset cube, maximal vs maximum with {2, 3, 6} owning
 * no minimum, lub(2, 3) = 6 and glb(2, 3) = 1 — lcm and gcd unmasked, the
 * pentagon N₅ refusing the lattice law, Sperner's middle level C(4,2) = 6
 * with Dilworth's mirror, key 00231); 5.4 'Topological Sorting: Order for
 * the Algorithm' (dm504 — 14,468 words, the course DAG with in-degrees
 * 0/0/2/1/2/1, Kahn's algorithm with the canonical run A, B, C, D, F, E,
 * exactly 7 linear extensions engine-counted, the O(V + E) census = 12,
 * the 3-cycle wall, the chapter synthesis census, key 00234).
 *
 * Chapter total 55,128 words; 44 code-computed SVGs XML-audited clean; 60
 * exercises in the pinned ladder; pins engine scripts/pins_dm5.py 40/40
 * ALL GREEN (the verify-first law); the chapter harness v-dm501.ts 113/113
 * ALL GREEN. Lesson ids verified unused. Chapter 6 'Graphs: the
 * Mathematics of Connections' planned next per the cadence.
 */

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
  parts.push(dm502Txt(380, 406, 'read the squares: each class spans the clock in 90-degree steps — 0, 3, 6, 9 the green square; 1, 4, 7, 10 the teal; 2, 5, 8, 11 the orange — one turn of the divisor, one member', 9.06, dm502c.ink, 'middle'))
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
  parts.push(dm502Txt(380, 326, 'DISJOINT (no element in two classes) AND EXHAUSTIVE (every element in at least one) — together: every element in EXACTLY one class: the partition', 9.79, dm502c.ink, 'middle', '700'))
  parts.push(dm502Txt(380, 356, 'the forbidden third is the definition law at work: an overlap x would give a ~ x ~ b, transitivity would give a ~ b, and the two classes would merge — overlap destroys itself', 9.23, dm502c.ink, 'middle'))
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
  parts.push(dm502Txt(380, 346, 'well-defined because the classes are disjoint (no element lands twice) and exhaustive (every element lands) — the function property and the partition property are one law in two grammars', 8.33, dm502c.ink, 'middle'))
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
  parts.push(dm502Halo(380, 56, 'TAKE THE CLASSES', 9.5, dm502c.green, 'middle', '700'))
  parts.push(dm502Halo(380, 69.3, '[a]', 9.5, dm502c.green, 'middle', '700'))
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
    parts.push(dm502Txt(x + 196, y + 36, `[${members[0]}] = {${members.join(', ')}}`, 10.5, dm502c.ink, 'start', '700'))
    parts.push(dm502Txt(x + 196, y + 58, rem, 9.5, hot ? dm502c.orange : dm502c.tealInk, 'start', '600'))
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

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm503 order-world hues per the master plan;      */
/* consts named dm503c / f503 — the cross-seat collision law)         */
/* ------------------------------------------------------------------ */
const dm503c = {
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
const f503 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm503 SVG helpers (plain text only — no carets, minus is U+2212;   */
/* the halo variant strokes white BEHIND the glyph via paint-order)   */
/* ------------------------------------------------------------------ */
const dm503Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm503c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f503}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm503Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm503c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f503}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm503c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm503Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm503c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm503Dot = (x: number, y: number, color = dm503c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm503Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm503Badge = (
  x: number, y: number, s: string,
  fill = dm503c.panel, stroke = dm503c.teal, color = dm503c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm503Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm503Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm503Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm503c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm503Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm503Smooth = (
  pts: Array<[number, number]>, color = dm503c.green, w = 2.6, dash = '',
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
const dm503Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the {1, 2, 3, 6} diamond: the 9 divisibility pairs  */
/* decluttered in two moves — loops silent, the transitive edge        */
/* deleted — leaving the 4 covers that draw the diamond                 */
/* ------------------------------------------------------------------ */
const dm503F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'THE {1, 2, 3, 6} DIAMOND — DIVISIBILITY DECLUTTERED INTO A HASSE DIAGRAM', 12.5, dm503c.ink, 'middle', '700'))
  // left panel — the cluttered digraph, all 9 pairs drawn
  parts.push(dm503Rect(26, 40, 280, 252, 10, dm503c.panel, 0.5, dm503c.sep, 1.6))
  parts.push(dm503Txt(166, 62, 'MOVE 0 — ALL 9 PAIRS, AS A DIGRAPH', 10.5, dm503c.tealInk, 'middle', '700'))
  const loop = (x: number, y: number): string =>
    `<circle cx="${x}" cy="${y - 12}" r="7" fill="none" stroke="${dm503c.faint}" stroke-width="1.8"/>`
  // transitive edge 1 to 6, drawn and crossed
  parts.push(dm503Arrow(166, 232, 166, 108, dm503c.red, 2, '5,4'))
  parts.push(dm503Halo(166, 168, '1 | 6 —', 8.0, dm503c.red, 'middle', '700'))
  parts.push(dm503Halo(166, 179.2, 'TRANSITIVE: DELETE', 8.0, dm503c.red, 'middle', '700'))
  // the four honest arrows: 1-2, 1-3, 2-6, 3-6
  parts.push(dm503Arrow(158, 234, 116, 184, dm503c.teal, 2.2))
  parts.push(dm503Arrow(174, 234, 216, 184, dm503c.teal, 2.2))
  parts.push(dm503Arrow(116, 150, 158, 104, dm503c.teal, 2.2))
  parts.push(dm503Arrow(216, 150, 174, 104, dm503c.teal, 2.2))
  // the nodes with their loops
  const dNode = (x: number, y: number, s: string): string =>
    loop(x, y) + dm503Rect(x - 14, y - 13, 28, 26, 7, dm503c.white, 1, dm503c.tealInk, 1.8) +
    dm503Txt(x, y + 5, s, 13, dm503c.ink, 'middle', '700')
  parts.push(dNode(166, 92, '6'))
  parts.push(dNode(106, 168, '2'))
  parts.push(dNode(226, 168, '3'))
  parts.push(dNode(166, 244, '1'))
  parts.push(dm503Txt(166, 282, '4 loops — reflexivity stays SILENT', 9.5, dm503c.mid, 'middle', '600'))
  // the declutter arrow between panels
  parts.push(dm503Arrow(310, 166, 362, 166, dm503c.amber, 2.4))
  parts.push(dm503Halo(336, 148, 'delete the', 9, dm503c.amber, 'middle', '700'))
  parts.push(dm503Halo(336, 160.6, 'clutter', 9, dm503c.amber, 'middle', '700'))
  parts.push(dm503Halo(336, 188, 'keep the', 9, dm503c.amber, 'middle', '700'))
  parts.push(dm503Halo(336, 200.6, 'covers', 9, dm503c.amber, 'middle', '700'))
  // right panel — the Hasse diagram, 4 covers
  parts.push(dm503Rect(366, 40, 368, 252, 10, dm503c.panel, 0.35, dm503c.sep, 1.6))
  parts.push(dm503Txt(550, 62, 'MOVES 1 + 2 — THE HASSE DIAGRAM, 4 COVERS', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Line(486, 246, 546, 186, dm503c.green, 2.8))
  parts.push(dm503Line(614, 246, 554, 186, dm503c.green, 2.8))
  parts.push(dm503Line(492, 172, 540, 112, dm503c.green, 2.8))
  parts.push(dm503Line(608, 172, 560, 112, dm503c.green, 2.8))
  const hNode = (x: number, y: number, s: string, hot: boolean): string =>
    dm503Rect(x - 16, y - 14, 32, 28, 8, hot ? dm503c.panel2 : dm503c.white, 1, hot ? dm503c.orange : dm503c.green, hot ? 2.4 : 2) +
    dm503Txt(x, y + 5, s, 14, dm503c.ink, 'middle', '700')
  parts.push(hNode(550, 96, '6', true))
  parts.push(hNode(478, 180, '2', false))
  parts.push(hNode(622, 180, '3', false))
  parts.push(hNode(550, 252, '1', false))
  parts.push(dm503Badge(550, 286, 'THE 4 COVERS: 1 ≺ 2 · 1 ≺ 3 · 2 ≺ 6 · 3 ≺ 6', dm503c.white, dm503c.green, dm503c.green, 9))
  // the census strip
  parts.push(dm503Rect(26, 304, 708, 30, 8, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(380, 324, 'the 9 pairs — (1,1) (1,2) (1,3) (1,6) (2,2) (2,6) (3,3) (3,6) (6,6): 4 loops silent · 1 transitive edge deleted · 4 covers drawn', 10, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(380, 352, 'read it upward: a line means divides-below, multiple-above — 2 ≺ 6 says 2 | 6 with nothing strictly between, and the pair (1,6) survives as the PATH 1–2–6', 10.5, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 370, 'the drawing is the transitive reduction: every deleted fact is carried by a path, so nothing true is lost — only the clutter is', 10.5, dm503c.tealInk, 'middle'))
  return dm503Svg(760, 384, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the powerset cube of {a, b, c}: 8 nodes drawn as    */
/* the cube standing on its bottom vertex, the 12 covers color-coded   */
/* by the letter each climb adds, and the level census 1 + 3 + 3 + 1   */
/* ------------------------------------------------------------------ */
const dm503F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'THE POWERSET CUBE — P({a, b, c}) BY INCLUSION, 8 ELEMENTS ON THE CLIMB', 12.5, dm503c.ink, 'middle', '700'))
  const P: Record<string, [number, number]> = {
    bot: [380, 350], a: [252, 288], b: [380, 252], c: [508, 288],
    ab: [295, 192], bc: [465, 192], ac: [380, 155], top: [380, 95],
  }
  const e = (u: string, v: string, color: string): string =>
    dm503Line(P[u][0], P[u][1], P[v][0], P[v][1], color, 2.4)
  // a-edges (teal): add the letter a; b-edges (green); c-edges (amber)
  parts.push(e('bot', 'a', dm503c.teal))
  parts.push(e('b', 'ab', dm503c.teal))
  parts.push(e('c', 'ac', dm503c.teal))
  parts.push(e('bc', 'top', dm503c.teal))
  parts.push(e('bot', 'b', dm503c.green))
  parts.push(e('a', 'ab', dm503c.green))
  parts.push(e('c', 'bc', dm503c.green))
  parts.push(e('ac', 'top', dm503c.green))
  parts.push(e('bot', 'c', dm503c.amber))
  parts.push(e('a', 'ac', dm503c.amber))
  parts.push(e('b', 'bc', dm503c.amber))
  parts.push(e('ab', 'top', dm503c.amber))
  const chip = (k: string, s: string): string => {
    const [x, y] = P[k]
    const w = s.length * 6.8 + 16
    return dm503Rect(x - w / 2, y - 13, w, 26, 7, dm503c.white, 1, dm503c.green, 2) +
      dm503Txt(x, y + 4.5, s, 11, dm503c.ink, 'middle', '700')
  }
  parts.push(chip('top', '{a, b, c}'))
  parts.push(chip('ab', '{a, b}'))
  parts.push(chip('ac', '{a, c}'))
  parts.push(chip('bc', '{b, c}'))
  parts.push(chip('a', '{a}'))
  parts.push(chip('b', '{b}'))
  parts.push(chip('c', '{c}'))
  parts.push(chip('bot', '∅'))
  // right panel — the level census
  parts.push(dm503Rect(585, 56, 168, 168, 10, dm503c.panel, 0.55, dm503c.sep, 1.6))
  parts.push(dm503Txt(669, 76, 'THE LEVEL CENSUS', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Txt(600, 100, 'level 3 — 1 — {a, b, c}', 9.5, dm503c.ink, 'start', '600'))
  parts.push(dm503Txt(600, 124, 'level 2 — 3 — the pairs', 9.5, dm503c.ink, 'start', '600'))
  parts.push(dm503Txt(600, 148, 'level 1 — 3 — {a}, {b}, {c}', 9.5, dm503c.ink, 'start', '600'))
  parts.push(dm503Txt(600, 172, 'level 0 — 1 — ∅', 9.5, dm503c.ink, 'start', '600'))
  parts.push(dm503Badge(669, 202, 'Σ = 8 ELEMENTS', dm503c.white, dm503c.orange, dm503c.orange, 9.5))
  // the edge-direction legend
  parts.push(dm503Line(56, 436, 86, 436, dm503c.teal, 3))
  parts.push(dm503Txt(94, 440, 'an a-edge — climbing it ADDS the letter a (4 of them)', 10, dm503c.ink, 'start'))
  parts.push(dm503Line(56, 458, 86, 458, dm503c.green, 3))
  parts.push(dm503Txt(94, 462, 'a b-edge — adds b (4) · a c-edge — adds c (4):', 10, dm503c.ink, 'start'))
  parts.push(dm503Txt(94, 476, '12 covers in all', 10, dm503c.ink, 'start'))
  // the census strip
  parts.push(dm503Rect(370, 420, 364, 56, 9, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(552, 442, '12 covers = 3 + 6 + 3 by level — every climb adds exactly one letter', 10, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(552, 462, 'from ∅ to the top every maximal chain climbs three levels, one per letter — in any of 3! = 6 orders', 8.0, dm503c.tealInk, 'middle'))
  parts.push(dm503Txt(380, 500, 'the cube reads as a cube: ∅ at the bottom vertex, {a, b, c} at the top, and each of the three letters pointing in its own direction — the belt of six zigzags between', 9.82, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 518, 'comparability is reachability: X ⊆ Y exactly when a path climbs from X to Y — and {a} versus {b} has no path either way', 10.5, dm503c.tealInk, 'middle'))
  return dm503Svg(760, 532, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the maximal/minimum distinction, run on the two    */
/* witnesses: {2, 3, 6} with two minimals and NO minimum, against the   */
/* full diamond {1, 2, 3, 6} with 1 the minimum and 6 the maximum       */
/* ------------------------------------------------------------------ */
const dm503F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'MAXIMAL VERSUS MAXIMUM, MINIMAL VERSUS MINIMUM — THE TWO WITNESSES', 12.5, dm503c.ink, 'middle', '700'))
  // left panel — {2, 3, 6}: no minimum
  parts.push(dm503Rect(26, 38, 350, 248, 10, dm503c.panel, 0.5, dm503c.sep, 1.6))
  parts.push(dm503Txt(201, 60, 'THE WITNESS {2, 3, 6} — NO MINIMUM', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Line(147, 196, 193, 122, dm503c.green, 2.6))
  parts.push(dm503Line(255, 196, 209, 122, dm503c.green, 2.6))
  const node = (x: number, y: number, s: string, hot: boolean): string =>
    dm503Rect(x - 15, y - 14, 30, 28, 8, hot ? dm503c.panel2 : dm503c.white, 1, hot ? dm503c.orange : dm503c.green, hot ? 2.4 : 2) +
    dm503Txt(x, y + 5, s, 13, dm503c.ink, 'middle', '700')
  parts.push(node(201, 108, '6', true))
  parts.push(node(141, 208, '2', false))
  parts.push(node(261, 208, '3', false))
  parts.push(dm503Badge(201, 78, 'MAXIMAL AND MAXIMUM ✓', dm503c.white, dm503c.orange, dm503c.orange, 9))
  parts.push(dm503Txt(120, 238, '2 — MINIMAL', 9.5, dm503c.mid, 'middle', '700'))
  parts.push(dm503Txt(282, 238, '3 — MINIMAL', 9.5, dm503c.mid, 'middle', '700'))
  parts.push(dm503Txt(201, 266, 'NO MINIMUM — nothing divides both 2 and 3', 10, dm503c.red, 'middle', '700'))
  // right panel — the full diamond: both extremes
  parts.push(dm503Rect(384, 38, 350, 248, 10, dm503c.panel, 0.35, dm503c.sep, 1.6))
  parts.push(dm503Txt(559, 60, 'THE FULL DIAMOND {1, 2, 3, 6} — BOTH EXTREMES', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Line(495, 236, 525, 192, dm503c.green, 2.6))
  parts.push(dm503Line(623, 236, 593, 192, dm503c.green, 2.6))
  parts.push(dm503Line(503, 178, 531, 134, dm503c.green, 2.6))
  parts.push(dm503Line(615, 178, 587, 134, dm503c.green, 2.6))
  parts.push(node(559, 120, '6', true))
  parts.push(node(487, 192, '2', false))
  parts.push(node(631, 192, '3', false))
  parts.push(node(559, 250, '1', false))
  parts.push(dm503Txt(559, 100, '6 — the MAXIMUM ✓', 9.5, dm503c.orange, 'middle', '700'))
  parts.push(dm503Txt(559, 274, '1 — the MINIMUM ✓ — 1 divides all four', 9.5, dm503c.tealInk, 'middle', '700'))
  // the verdict strip
  parts.push(dm503Rect(26, 298, 708, 34, 8, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(380, 312, 'MAXIMAL is local — nothing strictly above ME; MAXIMUM is global — above EVERY element. Minimal and minimum ask the same questions upside down.', 9.56, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(380, 326, 'the witness: {2, 3, 6} keeps both minimals (2 and 3) and loses the minimum; {1, 2, 3, 6} owns both extremes — 1 the minimum, 6 the maximum.', 10, dm503c.tealInk, 'middle'))
  parts.push(dm503Txt(380, 352, 'read it off the Hasse diagram at a glance: a maximal element has no edge leaving it upward; a maximum is reached from every node by climbing — 6 and only 6', 9.83, dm503c.ink, 'middle'))
  return dm503Svg(760, 366, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the join and meet machine: the two inputs feed     */
/* both boxes — ∨ = union, ∧ = intersection on the cube — with the       */
/* four witnesses ringed on a mini cube beneath                        */
/* ------------------------------------------------------------------ */
const dm503F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'THE JOIN AND MEET MACHINE — ∨ = UNION, ∧ = INTERSECTION ON THE CUBE', 12.5, dm503c.ink, 'middle', '700'))
  const inChip = (x: number, y: number, s: string): string => {
    const w = s.length * 7 + 16
    return dm503Rect(x - w / 2, y - 13, w, 26, 7, dm503c.white, 1, dm503c.tealInk, 1.8) + dm503Txt(x, y + 4.5, s, 11.5, dm503c.ink, 'middle', '700')
  }
  // the JOIN row
  parts.push(inChip(64, 56, '{a}'))
  parts.push(inChip(158, 56, '{b}'))
  parts.push(dm503Arrow(90, 50, 234, 46, dm503c.amber, 2.2))
  parts.push(dm503Arrow(184, 50, 234, 58, dm503c.amber, 2.2))
  parts.push(dm503Rect(240, 36, 190, 40, 9, dm503c.panel, 1, dm503c.orange, 2.2))
  parts.push(dm503Txt(335, 52, '∨ THE JOIN = A ∪ B', 12, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(335, 68, 'least upper bound — lub', 9, dm503c.tealInk, 'middle'))
  parts.push(dm503Arrow(432, 56, 458, 56, dm503c.green, 2.2))
  parts.push(inChip(508, 56, '{a, b}'))
  parts.push(dm503Txt(560, 60, 'the union', 11.5, dm503c.green, 'start', '700'))
  // the MEET row
  parts.push(inChip(64, 132, '{a}'))
  parts.push(inChip(158, 132, '{b}'))
  parts.push(dm503Arrow(90, 126, 234, 122, dm503c.amber, 2.2))
  parts.push(dm503Arrow(184, 126, 234, 134, dm503c.amber, 2.2))
  parts.push(dm503Rect(240, 112, 190, 40, 9, dm503c.panel, 1, dm503c.teal, 2.2))
  parts.push(dm503Txt(335, 128, '∧ THE MEET = A ∩ B', 12, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(335, 144, 'greatest lower bound — glb', 9, dm503c.tealInk, 'middle'))
  parts.push(dm503Arrow(432, 132, 458, 132, dm503c.teal, 2.2))
  parts.push(inChip(500, 132, '∅'))
  parts.push(dm503Txt(536, 136, 'the intersection', 11.5, dm503c.tealInk, 'start', '700'))
  // the mini cube beneath, with the four witness nodes hot
  const Q: Record<string, [number, number]> = {
    bot: [380, 316], a: [310, 282], b: [380, 263], c: [450, 282],
    ab: [333, 229], bc: [427, 229], ac: [380, 209], top: [380, 176],
  }
  const fe = (u: string, v: string): string => dm503Line(Q[u][0], Q[u][1], Q[v][0], Q[v][1], dm503c.faint, 1.4)
  parts.push(fe('bot', 'a'))
  parts.push(fe('bot', 'b'))
  parts.push(fe('bot', 'c'))
  parts.push(fe('a', 'ab'))
  parts.push(fe('a', 'ac'))
  parts.push(fe('b', 'ab'))
  parts.push(fe('b', 'bc'))
  parts.push(fe('c', 'ac'))
  parts.push(fe('c', 'bc'))
  parts.push(fe('ab', 'top'))
  parts.push(fe('ac', 'top'))
  parts.push(fe('bc', 'top'))
  // the join paths and the meet paths, bold
  parts.push(dm503Line(Q.a[0], Q.a[1], Q.ab[0], Q.ab[1], dm503c.green, 3.2))
  parts.push(dm503Line(Q.b[0], Q.b[1], Q.ab[0], Q.ab[1], dm503c.green, 3.2))
  parts.push(dm503Line(Q.bot[0], Q.bot[1], Q.a[0], Q.a[1], dm503c.teal, 3.2))
  parts.push(dm503Line(Q.bot[0], Q.bot[1], Q.b[0], Q.b[1], dm503c.teal, 3.2))
  const hChip = (k: string, s: string, stroke: string, fill: string): string => {
    const [x, y] = Q[k]
    const w = s.length * 6.6 + 14
    return dm503Rect(x - w / 2, y - 12, w, 24, 7, fill, 1, stroke, 2.2) + dm503Txt(x, y + 4, s, 10, dm503c.ink, 'middle', '700')
  }
  parts.push(hChip('top', '{a, b, c}', dm503c.green, dm503c.white))
  parts.push(hChip('ab', '{a, b}', dm503c.orange, dm503c.panel2))
  parts.push(hChip('ac', '{a, c}', dm503c.green, dm503c.white))
  parts.push(hChip('bc', '{b, c}', dm503c.green, dm503c.white))
  parts.push(hChip('a', '{a}', dm503c.amber, dm503c.panel))
  parts.push(hChip('b', '{b}', dm503c.amber, dm503c.panel))
  parts.push(hChip('c', '{c}', dm503c.green, dm503c.white))
  parts.push(hChip('bot', '∅', dm503c.teal, dm503c.panel))
  parts.push(dm503Txt(600, 232, 'the join: the LEAST node above both', 10, dm503c.ink, 'start', '700'))
  parts.push(dm503Txt(600, 250, 'inputs — {a} ∨ {b} = {a, b}', 10, dm503c.green, 'start', '700'))
  parts.push(dm503Txt(600, 274, 'the meet: the GREATEST node below', 10, dm503c.ink, 'start', '700'))
  parts.push(dm503Txt(600, 292, 'both inputs — {a} ∧ {b} = ∅', 10, dm503c.tealInk, 'start', '700'))
  parts.push(dm503Txt(380, 348, 'on the cube the two machines are the set operations: the join of two nodes is their union, the meet their intersection — and every level obeys the same law', 10.5, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 366, 'on the diamond the same machines read arithmetic: lub(2, 3) = 6, glb(2, 3) = 1, lub(2, 6) = 6 — join = lcm, meet = gcd under divisibility', 10.5, dm503c.tealInk, 'middle'))
  return dm503Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the incomparability picture: 2 and 3 with no edge  */
/* either way under divisibility, against 2 ≤ 3 under ≤ on ℤ — the      */
/* same two numbers, two relations, two different worlds                */
/* ------------------------------------------------------------------ */
const dm503F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'INCOMPARABILITY — 2 AND 3, NO EDGE EITHER WAY: PARTIAL VERSUS TOTAL', 12.5, dm503c.ink, 'middle', '700'))
  // left panel — divisibility
  parts.push(dm503Rect(26, 38, 350, 230, 10, dm503c.panel, 0.5, dm503c.sep, 1.6))
  parts.push(dm503Txt(201, 60, 'DIVISIBILITY ON {1, 2, 3, 6} — UNLINKED', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Line(147, 218, 193, 148, dm503c.green, 2.6))
  parts.push(dm503Line(255, 218, 209, 148, dm503c.green, 2.6))
  parts.push(dm503Line(153, 204, 183, 154, dm503c.green, 2.6))
  parts.push(dm503Line(249, 204, 219, 154, dm503c.green, 2.6))
  const node = (x: number, y: number, s: string, hot: boolean): string =>
    dm503Rect(x - 15, y - 13, 30, 26, 7, hot ? dm503c.panel2 : dm503c.white, 1, hot ? dm503c.orange : dm503c.green, hot ? 2.4 : 1.8) +
    dm503Txt(x, y + 4.5, s, 12.5, dm503c.ink, 'middle', '700')
  parts.push(node(201, 134, '6', false))
  parts.push(node(141, 222, '2', true))
  parts.push(node(261, 222, '3', true))
  parts.push(node(201, 232, '1', false))
  // the crossed dashed link between 2 and 3
  parts.push(dm503Line(159, 210, 243, 210, dm503c.red, 2.2, '5,4'))
  parts.push(dm503Line(190, 198, 212, 222, dm503c.red, 2.2))
  parts.push(dm503Line(212, 198, 190, 222, dm503c.red, 2.2))
  parts.push(dm503Halo(201, 192, '2 ∤ 3 and 3 ∤ 2', 10, dm503c.red, 'middle', '700'))
  parts.push(dm503Halo(201, 255, 'NO EDGE · NO PATH EITHER WAY', 8.0, dm503c.red, 'middle', '700'))
  // right panel — the number line
  parts.push(dm503Rect(384, 38, 350, 230, 10, dm503c.panel, 0.35, dm503c.sep, 1.6))
  parts.push(dm503Txt(559, 60, 'THE NUMBER LINE ≤ ON ℤ — RANKED', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Line(414, 158, 704, 158, dm503c.mid, 2))
  parts.push(dm503Arrow(704, 158, 716, 158, dm503c.mid, 2))
  const ticks = ['1', '2', '3', '4', '5', '6', '7']
  for (let i = 0; i < 7; i++) {
    const x = 424 + i * 46
    parts.push(dm503Line(x, 152, x, 164, dm503c.mid, 1.8))
    parts.push(dm503Txt(x, 180, ticks[i], 10.5, dm503c.ink, 'middle', '700'))
  }
  parts.push(dm503Dot(470, 158, dm503c.orange, 5.5))
  parts.push(dm503Dot(516, 158, dm503c.orange, 5.5))
  parts.push(dm503Smooth([[470, 148], [493, 122], [516, 148]], dm503c.green, 2.6))
  parts.push(dm503Halo(493, 118, '2 ≤ 3 ✓', 10.5, dm503c.green, 'middle', '700'))
  parts.push(dm503Txt(559, 210, 'one direction carries — always', 10, dm503c.ink, 'middle'))
  parts.push(dm503Badge(559, 240, 'EVERY PAIR COMPARABLE — TOTAL', dm503c.white, dm503c.green, dm503c.green, 9))
  // the verdict strip
  parts.push(dm503Rect(26, 280, 708, 30, 8, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(380, 300, 'the same two numbers, two relations: | leaves 2 and 3 unranked — PARTIAL; ≤ ranks every pair — TOTAL. The relation decides; the numbers only witness.', 9.55, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(380, 328, 'the Hasse diagram shows it as pure geometry: no edge between 2 and 3, and no path either way — nothing climbed from 2 ever lands on 3, and the reading is a proof, not a glance', 8.77, dm503c.ink, 'middle'))
  return dm503Svg(760, 342, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the chain ladder: the pinned chain                 */
/* ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} of length 4, drawn bold through the    */
/* faint cube on the left and as a four-rung ladder on the right       */
/* ------------------------------------------------------------------ */
const dm503F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'THE CHAIN LADDER — ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c}, LENGTH 4 THROUGH THE CUBE', 12, dm503c.ink, 'middle', '700'))
  // left panel — the cube, faint, with the chain bold
  parts.push(dm503Rect(26, 38, 330, 300, 10, dm503c.panel, 0.5, dm503c.sep, 1.6))
  parts.push(dm503Txt(191, 60, 'THROUGH THE CUBE', 10.5, dm503c.tealInk, 'middle', '700'))
  const Q: Record<string, [number, number]> = {
    bot: [190, 270], a: [120, 236], b: [190, 217], c: [260, 236],
    ab: [143, 183], bc: [237, 183], ac: [190, 163], top: [190, 130],
  }
  const fe = (u: string, v: string): string => dm503Line(Q[u][0], Q[u][1], Q[v][0], Q[v][1], dm503c.faint, 1.2)
  parts.push(fe('bot', 'a'))
  parts.push(fe('bot', 'b'))
  parts.push(fe('bot', 'c'))
  parts.push(fe('a', 'ab'))
  parts.push(fe('a', 'ac'))
  parts.push(fe('b', 'ab'))
  parts.push(fe('b', 'bc'))
  parts.push(fe('c', 'ac'))
  parts.push(fe('c', 'bc'))
  parts.push(fe('ab', 'top'))
  parts.push(fe('ac', 'top'))
  parts.push(fe('bc', 'top'))
  // the chain, bold: bot - a - ab - top
  parts.push(dm503Line(Q.bot[0], Q.bot[1], Q.a[0], Q.a[1], dm503c.orange, 3.4))
  parts.push(dm503Line(Q.a[0], Q.a[1], Q.ab[0], Q.ab[1], dm503c.orange, 3.4))
  parts.push(dm503Line(Q.ab[0], Q.ab[1], Q.top[0], Q.top[1], dm503c.orange, 3.4))
  const cChip = (k: string, s: string, hot: boolean): string => {
    const [x, y] = Q[k]
    const w = s.length * 6.4 + 12
    return dm503Rect(x - w / 2, y - 11, w, 22, 6, hot ? dm503c.panel2 : dm503c.white, 1, hot ? dm503c.orange : dm503c.green, hot ? 2.4 : 1.2) +
      dm503Txt(x, y + 4, s, 9.5, hot ? dm503c.ink : dm503c.mid, 'middle', '700')
  }
  parts.push(cChip('top', '{a, b, c}', true))
  parts.push(cChip('ab', '{a, b}', true))
  parts.push(cChip('ac', '{a, c}', false))
  parts.push(cChip('bc', '{b, c}', false))
  parts.push(cChip('a', '{a}', true))
  parts.push(cChip('b', '{b}', false))
  parts.push(cChip('c', '{c}', false))
  parts.push(cChip('bot', '∅', true))
  parts.push(dm503Txt(191, 318, 'the four hot nodes are the chain; the rest stay faint', 9.5, dm503c.mid, 'middle', '600'))
  // right panel — the ladder, rung by rung
  parts.push(dm503Rect(366, 38, 368, 300, 10, dm503c.panel, 0.35, dm503c.sep, 1.6))
  parts.push(dm503Txt(550, 60, 'THE LADDER, RUNG BY RUNG', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Badge(558, 90, 'LENGTH 4 — FOUR ELEMENTS', dm503c.white, dm503c.orange, dm503c.orange, 9.5))
  parts.push(dm503Txt(558, 112, 'one of 3! = 6 maximal chains — add the letters in any order', 9.5, dm503c.tealInk, 'middle'))
  const rung = (x: number, y: number, s: string): string => {
    const w = s.length * 6.8 + 16
    return dm503Rect(x - w / 2, y - 13, w, 26, 7, dm503c.white, 1, dm503c.green, 2.2) + dm503Txt(x, y + 4.5, s, 11, dm503c.ink, 'middle', '700')
  }
  parts.push(dm503Line(430, 300, 490, 244, dm503c.green, 3))
  parts.push(dm503Line(490, 244, 550, 188, dm503c.green, 3))
  parts.push(dm503Line(550, 188, 610, 132, dm503c.green, 3))
  parts.push(rung(430, 300, '∅'))
  parts.push(rung(490, 244, '{a}'))
  parts.push(rung(550, 188, '{a, b}'))
  parts.push(rung(610, 132, '{a, b, c}'))
  parts.push(dm503Txt(444, 280, '⊂ add a', 9.5, dm503c.amber, 'end', '700'))
  parts.push(dm503Txt(504, 224, '⊂ add b', 9.5, dm503c.amber, 'end', '700'))
  parts.push(dm503Txt(564, 168, '⊂ add c', 9.5, dm503c.amber, 'end', '700'))
  // the census strip
  parts.push(dm503Rect(26, 352, 708, 32, 8, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(380, 372, 'a CHAIN is a subset total under the inherited order — here every pair ranked by ⊂; the longest chains climb from ∅ to {a, b, c} in 4 elements', 10, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(380, 404.1, 'every maximal chain in the cube has length 4 — the letters can be added in any of the 3! = 6 orders, and nothing stretches a chain to five: each step climbs exactly one level, and four levels is all there are', 7.0, dm503c.ink, 'middle'))
  return dm503Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the antichain levels: the middle level              */
/* C(3,1) = C(3,2) = 3 of P({a, b, c}) as rows of chips, and Sperner's  */
/* n = 4 census C(4,2) = 6 as the widest bar of the histogram beside   */
/* ------------------------------------------------------------------ */
const dm503F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'THE ANTICHAIN LEVELS — C(3,1) = C(3,2) = 3, AND SPERNER AT n = 4: C(4,2) = 6', 12, dm503c.ink, 'middle', '700'))
  // left panel — the levels of P({a, b, c}) as chip rows
  parts.push(dm503Rect(26, 38, 356, 300, 10, dm503c.panel, 0.5, dm503c.sep, 1.6))
  parts.push(dm503Txt(204, 60, 'P({a, b, c}) — THE LEVELS, BY SIZE', 10.5, dm503c.tealInk, 'middle', '700'))
  const rowChip = (x: number, y: number, s: string, hot: boolean, hot2: boolean): string => {
    const w = s.length * 6.4 + 12
    return dm503Rect(x - w / 2, y - 11, w, 22, 6, hot ? dm503c.panel2 : hot2 ? dm503c.panel : dm503c.white, 1, hot ? dm503c.orange : hot2 ? dm503c.amber : dm503c.green, hot ? 2.2 : 1.6) +
      dm503Txt(x, y + 4, s, 9.5, dm503c.ink, 'middle', '700')
  }
  parts.push(rowChip(86, 128, '{a, b, c}', false, false))
  parts.push(dm503Txt(262, 132, 'C(3,3) = 1', 10, dm503c.ink, 'start', '600'))
  parts.push(rowChip(64, 172, '{a, b}', false, true))
  parts.push(rowChip(124, 172, '{a, c}', false, true))
  parts.push(rowChip(184, 172, '{b, c}', false, true))
  parts.push(dm503Txt(262, 176, 'C(3,2) = 3', 10, dm503c.amber, 'start', '700'))
  parts.push(rowChip(64, 216, '{a}', true, false))
  parts.push(rowChip(116, 216, '{b}', true, false))
  parts.push(rowChip(168, 216, '{c}', true, false))
  parts.push(dm503Txt(262, 220, 'C(3,1) = 3', 10, dm503c.orange, 'start', '700'))
  parts.push(rowChip(64, 260, '∅', false, false))
  parts.push(dm503Txt(262, 264, 'C(3,0) = 1', 10, dm503c.ink, 'start', '600'))
  parts.push(dm503Badge(204, 302, 'THE MIDDLE LEVEL — THE LARGEST ANTICHAIN: 3', dm503c.white, dm503c.orange, dm503c.orange, 9))
  // right panel — the n = 4 histogram
  parts.push(dm503Rect(388, 38, 346, 300, 10, dm503c.panel, 0.35, dm503c.sep, 1.6))
  parts.push(dm503Txt(561, 60, 'SPERNER AT n = 4 — P({a, b, c, d})', 10.5, dm503c.tealInk, 'middle', '700'))
  const bar = (y: number, count: number, hot: boolean): string =>
    dm503Rect(412, y - 10, count * 22, 20, 4, hot ? dm503c.panel2 : dm503c.white, 1, hot ? dm503c.orange : dm503c.green, hot ? 2.4 : 1.6)
  parts.push(bar(108, 1, false))
  parts.push(dm503Txt(448, 112, 'C(4,4) = 1', 10, dm503c.ink, 'start', '600'))
  parts.push(bar(148, 4, false))
  parts.push(dm503Txt(508, 152, 'C(4,3) = 4', 10, dm503c.ink, 'start', '600'))
  parts.push(bar(188, 6, true))
  parts.push(dm503Txt(552, 192, 'C(4,2) = 6 — the six pairs', 10, dm503c.orange, 'start', '700'))
  parts.push(bar(228, 4, false))
  parts.push(dm503Txt(508, 232, 'C(4,1) = 4', 10, dm503c.ink, 'start', '600'))
  parts.push(bar(268, 1, false))
  parts.push(dm503Txt(448, 272, 'C(4,0) = 1', 10, dm503c.ink, 'start', '600'))
  parts.push(dm503Badge(561, 312, 'THE WIDEST LEVEL WINS — 6', dm503c.white, dm503c.orange, dm503c.orange, 9))
  // the theorem strip
  parts.push(dm503Rect(26, 352, 708, 32, 8, dm503c.panel2, 0.9, dm503c.amber, 1.8))
  parts.push(dm503Txt(380, 372, 'SPERNER\u2019S THEOREM: the largest antichain in the powerset of an n-set is the middle level, C(n, ⌊n/2⌋) — at n = 3: C(3,1) = C(3,2) = 3; at n = 4: C(4,2) = 6', 10, dm503c.ink, 'middle', '700'))
  parts.push(dm503Txt(380, 402, 'the n = 4 middle level is the six pairs {a, b}, {a, c}, {a, d}, {b, c}, {b, d}, {c, d} — and the level-six exercise proves no cleverer mixed antichain beats it, by the chain-counting argument of the derivation', 8.0, dm503c.ink, 'middle'))
  return dm503Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the lattice census: the diamond holds, the          */
/* pentagon fails (one pair owns no join)                               */
/* ------------------------------------------------------------------ */
const dm503F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'F8 — THE LATTICE CENSUS: THE DIAMOND HOLDS, THE PENTAGON FAILS', 13, dm503c.ink, 'middle', '700'))
  // left panel: the diamond {1,2,3,6} — every pair with lub and glb
  parts.push(dm503Rect(30, 40, 340, 330, 6, dm503c.panel, 0.55, dm503c.sep, 1.4))
  parts.push(dm503Txt(200, 64, 'the diamond {1, 2, 3, 6} — LATTICE ✓', 11.5, dm503c.green, 'middle', '700'))
  parts.push(dm503Dot(200, 100, dm503c.ink, 6))
  parts.push(dm503Txt(200, 90, '6', 13, dm503c.ink, 'middle', '700'))
  parts.push(dm503Dot(120, 200, dm503c.ink, 6))
  parts.push(dm503Txt(100, 212, '2', 13, dm503c.ink, 'middle', '700'))
  parts.push(dm503Dot(280, 200, dm503c.ink, 6))
  parts.push(dm503Txt(302, 212, '3', 13, dm503c.ink, 'middle', '700'))
  parts.push(dm503Dot(200, 300, dm503c.ink, 6))
  parts.push(dm503Txt(200, 320, '1', 13, dm503c.ink, 'middle', '700'))
  parts.push(dm503Line(200, 100, 120, 200, dm503c.teal, 2.4))
  parts.push(dm503Line(200, 100, 280, 200, dm503c.teal, 2.4))
  parts.push(dm503Line(120, 200, 200, 300, dm503c.teal, 2.4))
  parts.push(dm503Line(280, 200, 200, 300, dm503c.teal, 2.4))
  parts.push(dm503Txt(200, 180, '2 ∨ 3 = 6', 10.5, dm503c.amber, 'middle', '700'))
  parts.push(dm503Txt(200, 250, '2 ∧ 3 = 1', 10.5, dm503c.tealInk, 'middle', '700'))
  parts.push(dm503Txt(200, 348, 'every pair owns both bounds: lub(2,3) = 6, glb(2,3) = 1, lub(2,6) = 6, glb(2,6) = 2', 8.92, dm503c.ink, 'middle'))
  // right panel: the pentagon N5 — the pair {b, c} owns no join
  parts.push(dm503Rect(390, 40, 340, 330, 6, dm503c.panel2, 0.55, dm503c.orange, 1.4))
  parts.push(dm503Txt(560, 64, 'the pentagon N₅ — NOT a lattice ✗', 11.5, dm503c.red, 'middle', '700'))
  parts.push(dm503Dot(560, 100, dm503c.ink, 6))
  parts.push(dm503Txt(560, 90, '1 (top)', 11.5, dm503c.ink, 'middle', '700'))
  parts.push(dm503Dot(480, 160, dm503c.ink, 5))
  parts.push(dm503Txt(455, 170, 'b', 12.5, dm503c.red, 'middle', '700'))
  parts.push(dm503Dot(640, 160, dm503c.ink, 5))
  parts.push(dm503Txt(664, 170, 'c', 12.5, dm503c.red, 'middle', '700'))
  parts.push(dm503Dot(560, 220, dm503c.ink, 5))
  parts.push(dm503Txt(560, 236, 'a', 12.5, dm503c.ink, 'middle', '700'))
  parts.push(dm503Dot(560, 300, dm503c.ink, 5))
  parts.push(dm503Txt(560, 320, '0 (bottom)', 11.5, dm503c.ink, 'middle', '700'))
  parts.push(dm503Line(560, 100, 480, 160, dm503c.teal, 2.4))
  parts.push(dm503Line(560, 100, 640, 160, dm503c.teal, 2.4))
  parts.push(dm503Line(480, 160, 560, 220, dm503c.teal, 2.4))
  parts.push(dm503Line(560, 220, 640, 160, dm503c.teal, 2.4))
  parts.push(dm503Line(560, 220, 560, 300, dm503c.teal, 2.4))
  parts.push(dm503Txt(560, 262, 'b ∨ c: the upper bounds are 1 only? no —', 9.5, dm503c.red, 'middle', '700'))
  parts.push(dm503Txt(560, 278, 'b and c have NO join below the top: the pair fails', 9.5, dm503c.red, 'middle'))
  parts.push(dm503Txt(560, 348.1, 'the pair {b, c}: upper bounds b? no, c? no — only the top 1 covers both,', 8.0, dm503c.ink, 'middle'))
  parts.push(dm503Txt(560, 359.3, 'so 1 IS the lub — but {a, b} fails: two incomparable minimal uppers', 8.0, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 402, 'THE LATTICE LAW: a poset is a lattice when EVERY pair owns a join ∨ and a meet ∧ — the diamond passes at every pair; the pentagon is the smallest standard failure, the witness that the law has teeth', 8.0, dm503c.tealInk, 'middle', '600'))
  return dm503Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a lub and glb computed on the cube             */
/* ------------------------------------------------------------------ */
const dm503S1 = (): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'S1 — JOIN AND MEET ON THE CUBE: {a, b} ∨ {b, c} AND {a, b} ∧ {b, c}', 12.5, dm503c.ink, 'middle', '700'))
  const lv = (y: number, label: string): void => {
    parts.push(dm503Line(70, y, 690, y, dm503c.faint, 1.2, '4 6'))
    parts.push(dm503Txt(38, y + 4, label, 10, dm503c.mid, 'middle', '700'))
  }
  lv(80, '1'); lv(180, '2'); lv(280, '3'); lv(380, '4')
  const node = (x: number, y: number, s: string, hot = false): void => {
    parts.push(dm503Rect(x - 34, y - 13, 68, 26, 6, hot ? dm503c.panel2 : dm503c.white, hot ? 0.95 : 1, hot ? dm503c.orange : dm503c.green, hot ? 2.2 : 1.6))
    parts.push(dm503Txt(x, y + 4, s, 11, dm503c.ink, 'middle', '700'))
  }
  node(200, 380, '{a, b}', true); node(340, 380, '{b, c}', true)
  node(200, 280, '{a, c}')
  node(150, 180, '{b}', true); node(250, 180, '{a}'); node(410, 180, '{c}')
  node(200, 80, '{a, b, c}', true)
  parts.push(dm503Arrow(200, 367, 200, 93, dm503c.amber, 2.6))
  parts.push(dm503Txt(230, 240, 'the join: {a, b} ∨ {b, c} = {a, b, c} — the smallest set holding both', 10, dm503c.amber, 'start', '700'))
  parts.push(dm503Txt(470, 300, 'the meet: {a, b} ∧ {b, c} = {b} — the largest set inside both', 10, dm503c.tealInk, 'start', '700'))
  parts.push(dm503Line(150, 193, 150, 167, dm503c.teal, 2.6))
  parts.push(dm503Txt(380, 420, 'join = UNION, meet = INTERSECTION on the inclusion cube — the lattice law holds at every pair of the powerset, and the two hot nodes are the pair being joined and met', 9.27, dm503c.ink, 'middle'))
  return dm503Svg(760, 436, 'A join and a meet computed on the powerset cube: {a, b} joined with {b, c} is {a, b, c}, met is {b}', 'A four-level lattice diagram of the eight subsets of {a, b, c}. Two nodes highlighted: {a, b} and {b, c}. An amber arrow climbs from them to the top node {a, b, c}, labelled as the join — the smallest set holding both. A teal arrow points down from the {b} node, labelled as the meet — the largest set inside both. Footnotes state join equals union and meet equals intersection on the inclusion cube.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a Hasse drawn from a new order: div on         */
/* {1, 2, 4, 8} — the chain                                           */
/* ------------------------------------------------------------------ */
const dm503S2 = (): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'S2 — A NEW ORDER DRAWN: DIVISIBILITY ON {1, 2, 4, 8} — A CHAIN', 12.5, dm503c.ink, 'middle', '700'))
  const xs = [130, 290, 450, 610]
  const labels = ['8', '4', '2', '1']
  for (let i = 0; i < 4; i++) {
    parts.push(dm503Rect(xs[i] - 32, 70, 64, 30, 6, i === 0 ? dm503c.panel2 : dm503c.white, 1, i === 0 ? dm503c.orange : dm503c.green, i === 0 ? 2.2 : 1.6))
    parts.push(dm503Txt(xs[i], 89, labels[i], 12, dm503c.ink, 'middle', '700'))
    if (i < 3) {
      parts.push(dm503Line(xs[i] - 32, 85, xs[i + 1] + 32, 85, dm503c.teal, 2.4))
      parts.push(dm503Txt((xs[i] + xs[i + 1]) / 2, 74, 'covers', 9, dm503c.tealInk, 'middle', '600'))
    }
  }
  parts.push(dm503Txt(380, 130, '8 covers 4 (4 | 8, nothing between), 4 covers 2, 2 covers 1 — the cover relation IS the whole Hasse diagram', 10.5, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 156, 'every pair comparable: 1 | 2 | 4 | 8 — a TOTAL order, a chain of length 4 — lub(any pair) = the larger, glb = the smaller', 10.5, dm503c.tealInk, 'middle'))
  parts.push(dm503Txt(380, 182, 'the levels: one element per level — compare the cube\u2019s 1 + 3 + 3 + 1 with the chain\u2019s 1 + 1 + 1 + 1: the WIDER the poset, the more incomparability', 10.5, dm503c.ink, 'middle'))
  return dm503Svg(760, 202, 'A Hasse diagram drawn from a new order: divisibility on {1, 2, 4, 8} as a horizontal chain with 8 covering 4 covering 2 covering 1', 'A horizontal four-node chain: 8, 4, 2 and 1 joined by teal cover edges, the 8 node highlighted. Text states that every pair is comparable, so the order is total — a chain of length four with one element per level, contrasted with the cube\u2019s width one plus three plus three plus one.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — an antichain verified: the level of pairs      */
/* ------------------------------------------------------------------ */
const dm503S3 = (): string => {
  const parts: string[] = []
  parts.push(dm503Txt(380, 18, 'S3 — AN ANTICHAIN VERIFIED: THE MIDDLE LEVEL OF THE {a, b, c} CUBE', 12.5, dm503c.ink, 'middle', '700'))
  const nodes = [
    [150, 60, '{a}'], [380, 60, '{b}'], [610, 60, '{c}'],
  ]
  for (const [x, y, s] of nodes) {
    parts.push(dm503Rect((x as number) - 32, (y as number) - 13, 64, 26, 6, dm503c.panel2, 0.9, dm503c.orange, 2))
    parts.push(dm503Txt(x as number, (y as number) + 4, s as string, 11, dm503c.ink, 'middle', '700'))
  }
  for (const [x1, y1, x2, y2] of [[150, 47, 380, 47], [380, 47, 610, 47], [150, 47, 610, 47]]) {
    parts.push(dm503Line(x1, y1 + 10, x2, y2 + 10, dm503c.red, 2.2, '7 5'))
  }
  parts.push(dm503Txt(380, 108, '{a} ⊄ {b}, {b} ⊄ {a} — no inclusion either way: INCOMPARABLE, pairwise', 10.5, dm503c.red, 'middle', '700'))
  parts.push(dm503Txt(380, 136, 'three singletons, all at level 1 (size 1), none containing any other — an antichain of size C(3,1) = 3', 10.5, dm503c.ink, 'middle'))
  parts.push(dm503Txt(380, 164, 'the same check at level 2: {a, b}, {a, c}, {b, c} — also pairwise incomparable, also size C(3,2) = 3 — and no level or mix beats 3 (Sperner)', 10.5, dm503c.tealInk, 'middle'))
  parts.push(dm503Txt(380, 192, 'size CANNOT mix: an antichain drawn from mixed levels would need each pair checked — the level census is the shortcut, and the theorem guarantees it wins', 10, dm503c.ink, 'middle'))
  return dm503Svg(760, 210, 'An antichain verified: the three singletons {a}, {b} and {c} pairwise incomparable with no inclusion either way, cross-marked in red', 'Three highlighted nodes {a}, {b} and {c} in a row with red dashed cross-marks between each pair. Text states that no set contains another, so the three are pairwise incomparable — an antichain of size three; the level-two pairs {a, b}, {a, c}, {b, c} form another of the same size, and Sperner\u2019s theorem guarantees no mix beats three.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 5.3 — partial orderings, Hasse, lattices */
/* ------------------------------------------------------------------ */
export const lessonDm503: Lesson = {
  id: 'dm-partial-orderings-and-hasse-diagrams',
  number: '5.3',
  title: 'Partial Orderings and Hasse Diagrams',
  concepts: [
    'partial order',
    'the Hasse diagram',
    'maximal and minimal',
    'lub and glb',
    'the lattice',
    'chains and antichains',
  ],
  objectives: [
    'Define the partial order — reflexive, antisymmetric, transitive — and audit divisibility on {1, 2, 3, 6} pair by pair: nine pairs, 2 and 3 incomparable, and the total orders renamed chains.',
    'Construct the Hasse diagram — loops silent, transitive edges deleted, the order climbing — and draw both witnesses: the {1, 2, 3, 6} diamond and the powerset cube of {a, b, c} with its 8 elements.',
    'Distinguish maximal from maximum and minimal from minimum: name 6 the maximum of {1, 2, 3, 6}, then show {2, 3, 6} has 2 and 3 both minimal and no minimum at all.',
    'Compute joins and meets under both machines: lub(2, 3) = 6, glb(2, 3) = 1, lub(2, 6) = 6 under divisibility, and {a} ∨ {b} = {a, b} with {a} ∧ {b} = ∅ under inclusion.',
    'Test the lattice law on the diamond and the cube, refute it with the pentagon witness, and connect the join and the meet to lcm and gcd on the divisor lattice.',
    'Census the chains and antichains of the powerset of {a, b, c}: the chain ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} of length 4, the middle level C(3,1) = C(3,2) = 3, and Sperner\u2019s C(4,2) = 6.',
  ],
  prerequisites: ['dm-properties-and-closures'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the order world opens                               */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A chapter that opened with the property census now opens its second world. Lesson 5.1, Properties and Closures, audited relations one property at a time — the pinned R = {(1,1), (2,2), (3,3), (1,2), (2,3)} on {1, 2, 3} held reflexive ✓ and antisymmetric ✓ while failing symmetric (the reverse pair (2,1) never arrived) and failing transitive (the shortcut (1,3) never arrived) — and the engine closed that lesson by pinning a second relation and holding it forward: divisibility on {1, 2, 3, 6}, nine pairs, reflexive, antisymmetric and transitive all three at once, named on the pin card as 5.3\u2019s ground. This is 5.3, and the ground opens here. Lesson 5.2, Equivalence Relations and Partitions, spent its whole budget in the SAMENESS world — reflexive plus symmetric plus transitive, the congruence classes {0, 3, 6, 9}, {1, 4, 7, 10} and {2, 5, 8, 11} of mod 3, a 3-set partitioned Bell(3) = 5 ways. This lesson keeps 5.1\u2019s reflexive and transitive, swaps 5.2\u2019s symmetric for antisymmetric, and builds the third world of the chapter: the ORDER world — relations that rank.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the properties stated: the partial order defined — reflexive and antisymmetric and transitive — and audited on divisibility over {1, 2, 3, 6}, where 2 and 3 stand incomparable, the witness that the order is PARTIAL and not total. Second, the drawing: the Hasse diagram constructed — loops silent, transitive edges deleted, the order climbing — first as the {1, 2, 3, 6} diamond, then as the powerset cube of {a, b, c}, 8 elements on levels 1 + 3 + 3 + 1. Third, the extremes: maximal against maximum, minimal against minimum, with {2, 3, 6} holding two minimals and no minimum while {1, 2, 3, 6} holds both extremes — 6 the maximum, 1 the minimum. Fourth, the two machines: the join ∨ and the meet ∧, with lub(2, 3) = 6, glb(2, 3) = 1, lub(2, 6) = 6 under divisibility, and {a} ∨ {b} = {a, b}, {a} ∧ {b} = ∅ under inclusion — and the lattice defined as the poset where every pair owns both. Fifth, the census of chains and antichains: the chain ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} of length 4, the middle antichain C(3,1) = C(3,2) = 3, Sperner\u2019s theorem named with the n = 4 census C(4,2) = 6. Sixth, the exam shape: the GATE CS register — Hasse reading, lub and glb identification, the maximal-versus-maximum trap — and the chapter arc that hands this world to 5.4\u2019s algorithm.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE ORDER PROPERTIES                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Order Properties' },
    {
      kind: 'para',
      text: 'A relation, 5.1 taught, is a set of ordered pairs, and the four properties are the questions the census asks of it: reflexive (every loop present), symmetric (every arrow two-way or absent), antisymmetric (no two-way arrows except the loops), transitive (every shortcut present). Equivalence and order are the two famous combinations, and they differ by exactly one property. Reflexive plus symmetric plus transitive is the EQUIVALENCE world of 5.2 — sameness, classes, partitions, the quotient. Reflexive plus ANTISYMMETRIC plus transitive is this lesson\u2019s world — ranking, hierarchy, the order that climbs. The fork is honest and sharp: swap symmetric for antisymmetric and the classes dissolve into levels, the partition into a hierarchy. Every tool 5.2 built — the class [a], the quotient A/~, the partition blocks — has its order-world counterpart waiting in this lesson\u2019s box, and the properties census of 5.1 is the customs officer that decides which world a relation belongs to.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Partial order, poset',
      text: 'A relation ≼ on a set A is a PARTIAL ORDER when it is reflexive ($a \\preceq a$ for every $a \\in A$), antisymmetric ($a \\preceq b$ and $b \\preceq a$ together force $a = b$), and transitive ($a \\preceq b$ and $b \\preceq c$ together force $a \\preceq c$). The pair $(A, \\preceq)$ is then a PARTIALLY ORDERED SET — a poset. Thus a partial order ranks without demanding comparability: two elements may simply not be ranked against each other, and the word partial marks exactly that scope — it is a boundary honestly drawn, not a defect to be repaired.',
    },
    {
      kind: 'para',
      text: 'Run the audit on the ground 5.1 pinned, pair by pair, no step skipped. The divisibility relation | on {1, 2, 3, 6} collects every ordered pair (a, b) with a dividing b: the loops (1,1), (2,2), (3,3), (6,6) — four of them, so REFLEXIVE ✓; the strict comparisons (1,2), (1,3), (1,6), (2,6), (3,6) — five of them; and the census closes at 4 + 5 = 9 pairs, exactly the count the engine pinned. ANTISYMMETRIC ✓: the only two-way risks would be pairs like (2,6) with (6,2) — but 6 does not divide 2, and the census confirms it: of the five strict pairs, not one has its reverse present. TRANSITIVE ✓: the one shortcut the relation demands is 1 | 2 and 2 | 6 forcing 1 | 6 — and (1,6) is present in the census, listed above; likewise 1 | 3 and 3 | 6 force 1 | 6, the same pair paying twice. Three properties, three honest checks: divisibility on {1, 2, 3, 6} is a partial order. The reader who wants the closure machine behind this audit already owns it — 5.1 computed this very relation\u2019s closures; the relation arrived complete, so the closures add nothing.',
    },
    {
      kind: 'para',
      text: 'Now the adjective PARTIAL, earned. Ask of the same relation the one question the three properties never ask: is every pair ranked? Take 2 and 3. Does 2 divide 3? No — 3/2 is not an integer. Does 3 divide 2? No — 2/3 is not an integer. So neither (2,3) nor (3,2) is in the relation: 2 and 3 are INCOMPARABLE — no ranking either way, no error, no missing pair to repair. Compare the total order the reader has carried since the first chapter: ≤ on ℤ, where every pair is ranked, 2 ≤ 3 quietly and forever. Both are partial orders in the definitional sense — ≤ is reflexive, antisymmetric, transitive too — but ≤ has the extra property that | lacks: COMPARABILITY, every pair settled. The house names: a partial order with comparability built in is a TOTAL ORDER, and the distinction is the whole adjective: total means no incomparable pairs; partial admits them.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Total order, chain, comparability',
      text: 'Two elements a and b of a poset $(A, \\preceq)$ are COMPARABLE when $a \\preceq b$ or $b \\preceq a$; otherwise they are INCOMPARABLE. A partial order is a TOTAL ORDER (a linear order) when every pair of distinct elements is comparable. A CHAIN is a subset of a poset on which the inherited order is total. Thus ≤ on ℤ is a total order; divisibility on {1, 2, 3, 6} is not — 2 and 3 incomparable — though it contains chains, {1, 2, 6} and {1, 3, 6} among them, and the largest of these is the subject of section five.',
    },
    {
      kind: 'table',
      caption: 'Three relations, one census — the property audit that decides each world. 5.1 built the questions; 5.2 answered them for congruence; this lesson answers them for divisibility. The last column is the fork: symmetric opens the sameness world, antisymmetric the order world, and comparability is the extra toll the total orders pay.',
      head: ['the relation', 'reflexive', 'antisymmetric', 'transitive', 'every pair comparable?', 'the verdict'],
      rows: [
        ['≤ on ℤ', '✓', '✓ — a ≤ b and b ≤ a force a = b', '✓', '✓ — 2 ≤ 3, always one way or the other', 'a TOTAL order — the number line, a chain'],
        ['| on {1, 2, 3, 6}', '✓ — all four loops', '✓ — no strict pair has its reverse', '✓ — 1 | 2 and 2 | 6 force 1 | 6, present', '✗ — 2 ∤ 3 and 3 ∤ 2', 'a PARTIAL order — 5.1\u2019s pinned ground, opened here'],
        ['≡ (mod 3) on {0, …, 11}', '✓', '✗ — 0 ≡ 3 and 3 ≡ 0, yet 0 ≠ 3', '✓', '✗ — 0 and 1 share no class', 'an EQUIVALENCE relation — 5.2\u2019s sameness world'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table\u2019s last row once, because it is the mirror that sharpens this lesson\u2019s image. Congruence mod 3 is reflexive and transitive like divisibility — but it is SYMMETRIC, gloriously and structurally so: every class is a bag of mutual equals, 7 ≡ 1 and 1 ≡ 7 both present, which antisymmetry would forbid unless the elements were identical. That symmetry is what melts 5.2\u2019s world into flat classes — {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11} — three blocks, no internal structure, the quotient set a plain 3-set. Antisymmetry is what keeps this lesson\u2019s world VERTICAL: nothing is above its equal, so the relation can build genuine hierarchy — 1 below 2 below 6 — and the pairs (2,6) present with (6,2) absent are not a gap but the whole point. One property swapped, two different worlds: that is the cleanest statement of what a property is worth, and it is the chapter\u2019s own census that proves it.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why PARTIAL is the useful case — the shelf\u2019s answer',
      text: 'The exam register sometimes writes "partial" as if it were an apology. It is the opposite: the partial orders are the ones that arrive in practice. The CS shelf\u2019s build systems rank tasks by dependency — compile the parser before the linker — and real dependency graphs are never total: two modules with no dependency between them are incomparable, exactly 2 and 3 under divisibility. Version control, package managers, course prerequisites, DAG schedulers — all partial orders, all carrying incomparable pairs that some LATER algorithm is welcome to rank arbitrarily. That algorithm is the very next lesson: 5.4, Topological Sorting, which turns any finite partial order into a working sequence. Set Theory owns the general order theory and the powerset ground this lesson draws; Advanced Algebra met the set-of-pairs view in its first chapter and will meet the subgroup lattices beyond. The partial orders are not the deficient total orders — they are the honest ones.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE HASSE DIAGRAM                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Hasse Diagram' },
    {
      kind: 'para',
      text: 'The honest first drawing of a partial order is the digraph 5.1 built: every pair an arrow, loops included. For divisibility on {1, 2, 3, 6} the digraph carries 9 arrows and stays readable — but only because the ground was small. Load a twenty-element poset and the digraph drowns: the loops add nothing, since reflexivity is a law of the order rather than a fact worth drawing; and the transitive edges add only what the paths already say — 1 | 2 and 2 | 6 carry 1 | 6 between them, so the arrow from 1 straight to 6 is a rumour repeated. The house answer is the Hasse diagram, and it is a decluttering with a proof attached: delete exactly the arrows that the surviving paths reconstruct, keep exactly the covers, and no fact is lost. The construction is three moves, and its result is the drawing this lesson uses for everything that follows.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The cover relation and the Hasse diagram',
      text: 'In a poset, $b$ COVERS $a$ — written $a \\prec b$ — when $a \\preceq b$, $a \\ne b$, and no element sits strictly between: no $c$ with $a \\preceq c \\preceq b$ except $c = a$ and $c = b$. The HASSE DIAGRAM of a finite poset draws one node per element and one line per cover, with the greater element higher on the page. Thus the diagram is the order\u2019s transitive reduction drawn upward: reflexivity is silent — every node is below itself, always — transitive facts ride the paths, and $a \\preceq b$ reads off the picture exactly when a climb from $a$ can reach $b$. Arrowheads are not needed: the page\u2019s upward direction IS the arrow.',
    },
    {
      kind: 'para',
      text: 'Run the construction on the ground. The strict divisibilities on {1, 2, 3, 6} are (1,2), (1,3), (1,6), (2,6), (3,6) — five candidate arrows. Which are covers? 1 ≺ 2: nothing of the ground sits strictly between, because nothing strictly between 1 and 2 exists at all. 1 ≺ 3 the same way. 2 ≺ 6: the only candidate between would need 2 to divide it and it to divide 6 — the number 3 divides 6, but 2 does not divide 3, so 3 is not between; nothing is. 3 ≺ 6 likewise. And 1 ≤ 6 is NOT a cover: both 2 and 3 sit strictly between — 1 divides 2 divides 6, and 1 divides 3 divides 6, two witnesses. So the census closes: four covers — 1 ≺ 2, 1 ≺ 3, 2 ≺ 6, 3 ≺ 6 — four loops struck silent, one transitive arrow deleted, and the drawing that remains is the DIAMOND of Figure F1: 1 at the floor, 2 and 3 at the waist, 6 at the top, four lines, nothing else.',
    },
    {
      kind: 'figure',
      caption: 'The {1, 2, 3, 6} diamond, constructed: on the left, all 9 divisibility pairs drawn as a digraph — four faint loops above the nodes, four honest arrows, and the transitive arrow from 1 straight to 6 in red, marked for deletion; on the right, the decluttered Hasse diagram — four cover edges 1 ≺ 2, 1 ≺ 3, 2 ≺ 6, 3 ≺ 6, the order climbing, 6 ringed at the top. The census strip beneath runs the arithmetic: 4 loops silent, 1 transitive edge deleted, 4 covers drawn — nine pairs accounted for, nothing true lost.',
      svg: dm503F1(
        'The diamond of divisibility on one, two, three, six: the nine-pair digraph decluttered into the four-cover Hasse diagram, transitive edge deleted',
        'Two panels. The left panel draws the digraph of all nine divisibility pairs: nodes 6, 2, 3, 1 with four faint loops, four teal arrows for the honest comparisons, and a dashed red arrow from 1 to 6 labelled transitive, delete. An amber arrow between the panels is labelled delete the clutter, keep the covers. The right panel draws the Hasse diagram: 1 at the floor, 2 and 3 at the waist, 6 ringed in orange at the top, four green cover lines. A census strip lists the nine pairs and the verdict: four loops silent, one transitive edge deleted, four covers drawn.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the diamond the way the construction promises. Every cover is drawn; every other order fact is a PATH. Is 1 ≤ 6? Climb: 1 to 2 to 6 — two covers, one path, the fact recovered; or 1 to 3 to 6, the second route, equally valid. Is 2 ≤ 6? One cover, drawn. And 2 against 3: climbing from 2 the only destinations are 2 and 6; 3 is unreachable. Climbing from 3: 3 and 6. No path either way — and that is the honest reading of incomparability, 2 and 3 unranked, the PARTIAL in partial order drawn as pure geometry. The diagram is not a sketch; it is a lossless compression of all nine pairs, with the recovery rule printed on its face: reachability is the order.',
    },
    {
      kind: 'figure',
      caption: 'Incomparability drawn as the absence of an edge: 2 and 3 under divisibility on {1, 2, 3, 6} — no path climbs from 2 to 3, none descends back — set beside the total order ≤ on {1, 2, 3} where every pair is joined by a chain of comparisons. The partial order\u2019s signature is the unranked pair: the diamond holds exactly one (2 against 3), the cube holds six ({a} against {b}, {a} against {c}, and so on), and a total order holds none — the census that separates the three shapes at a glance.',
      svg: dm503F5(
        'Incomparability: 2 and 3 under divisibility with no edge either way, set against the total order where every pair is comparable',
        'Two panels. Left: the diamond with 2 and 3 highlighted and no connecting edge between them, marked as the incomparable pair. Right: a chain of three elements under a total order, every adjacent pair joined, marked as every pair comparable. Footnotes state that the partial order\u2019s signature is the unranked pair and count the incomparable pairs in the diamond and the cube.',
      ),
    },
    {
      kind: 'algorithm',
      title: 'The Hasse construction — three moves, no facts lost',
      lines: [
        { code: 'GIVEN a finite poset (A, ≼)', note: 'finite matters: the drawing needs room for every element on the page' },
        { code: 'STRIKE the loops — reflexivity goes silent', note: 'every element is below itself by law; drawing it adds clutter, not information' },
        { code: 'STRIKE every transitive edge a → c that some b already carries as a ≺ b ≺ c', note: 'the path a–b–c reconstructs the pair (a, c); keep only the covers' },
        { code: 'DRAW each cover as a line, greater element above', note: 'no arrowheads: the page\u2019s upward direction is the arrow' },
      ],
      note: 'The result is the transitive reduction drawn upward: a pair (a, b) belongs to the order exactly when a path climbs from a to b. Deletion without loss — the house\u2019s favourite trade, and the trade the whole section runs on.',
    },
    {
      kind: 'para',
      text: 'The second witness is the one this lesson mines hardest, because both its scales are pinned: the powerset P({a, b, c}) — the Set Theory book\u2019s own ground — ordered by inclusion ⊆. The census first: {a, b, c} has exactly 8 subsets — ∅; the singles {a}, {b}, {c}; the pairs {a, b}, {a, c}, {b, c}; the whole {a, b, c} — so the poset carries 8 elements, the engine\u2019s pinned count. The covers: one subset covers another exactly when it adds ONE new element — ∅ climbs to each single; each single climbs to the two pairs that contain it, {a} ≺ {a, b} and {a} ≺ {a, c} among the six such edges; each pair climbs to the whole. Counted by level: 3 covers out of ∅, 6 from the singles, 3 into the top — 12 cover edges in all, every climb adding exactly one letter. Drawn with ∅ at the floor and {a, b, c} at the ceiling, the 8 nodes and 12 edges form a cube standing on its bottom vertex — Figure F2 — and the levels read 1 + 3 + 3 + 1 = 8, the binomial census of chapter 4\u2019s counting world wearing order\u2019s coat.',
    },
    {
      kind: 'figure',
      caption: 'The powerset cube of {a, b, c}: 8 elements — ∅ at the bottom vertex, the singles {a}, {b}, {c} at the first level, the pairs {a, b}, {a, c}, {b, c} at the second, {a, b, c} at the top — with the 12 covers color-coded by the letter each climb adds: four teal a-edges, four green b-edges, four amber c-edges. The census panel reads the levels 1 + 3 + 3 + 1 = 8; the strip beneath runs the cover census 3 + 6 + 3 = 12. From ∅ to the top every maximal chain climbs three levels, one per letter — and the three letters can be added in any of 3! = 6 orders, giving six maximal chains.',
      svg: dm503F2(
        'The powerset cube: the eight subsets of a, b, c ordered by inclusion, drawn as a cube standing on the empty set, twelve covers color-coded by letter',
        'A cube standing on its bottom vertex. The bottom node is the empty set; the first level holds the singles a, b, c as a zigzag triangle; the second level holds the three pairs in an inverted triangle; the top node is a, b, c. Twelve cover lines are colored by the letter they add: teal for a, green for b, amber for c. A right-hand panel lists the level census: level three one node, level two three, level one three, level zero one, summing to eight elements. A strip beneath counts the covers three plus six plus three equals twelve, and notes that every maximal chain climbs three levels in any of six letter orders.',
      ),
    },
    {
      kind: 'para',
      text: 'The cube\u2019s geometry is this lesson\u2019s dictionary, and it pays to read it through once, slowly. The three colours of Figure F2 are the three letters: every teal edge adds an a, every green edge a b, every amber edge a c — four edges of each colour, one through each parallel slice of the cube. A path from ∅ to the top adds one letter per edge, so every maximal path spells a permutation of a, b, c — 3! = 6 of them — and the chain ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} of section five is one of the six. Comparability is reachability: X ⊆ Y exactly when a path climbs from X to Y — {a} ⊆ {a, b} is one edge; {b} ⊆ {a, b, c} is the two-step path {b}, {a, b}, {a, b, c}. And incomparability is unreachability: {a} against {b}, no path either way, neither contains the other — the same geometry as 2 against 3 under divisibility. Two witnesses, one reading: the Hasse diagram is the order, drawn.',
    },
    {
      kind: 'para',
      text: 'Stop on that last comparison, because the exam register lives there. Incomparability is not the absence of evidence; it is evidence of absence — the proven fact that NEITHER direction of the ranking holds. Figure F5 draws the two worlds side by side: under divisibility on {1, 2, 3, 6}, 2 and 3 sit at the waist of the diamond with no edge and no path between them, 2 ∤ 3 and 3 ∤ 2 both checked, the dashed link crossed out; under ≤ on ℤ, the same two numbers sit on the number line with 2 ≤ 3 carrying one direction, as every pair does. The numbers did not change; the relation did. That is the deepest sentence of the section: an order is its pairs, and the same ground under two relations gives a partial world and a total one — which is why the question is 2 related to 3, never is 2 less than 3, and the census of section one is the only tribunal that answers it.',
    },
    {
      kind: 'figure',
      caption: 'Incomparability, drawn: on the left, divisibility on {1, 2, 3, 6} — 2 and 3 at the waist of the diamond, linked by a crossed-out dashed red arc, no edge and no path either way, 2 ∤ 3 and 3 ∤ 2; on the right, the number line of ≤ on ℤ — the same 2 and 3, joined by the arc 2 ≤ 3, one direction carrying, every pair ranked. The verdict strip: the relation decides, the numbers only witness — divisibility is partial, ≤ is total, and both readings are geometry, not opinion.',
      svg: dm503F5(
        'Incomparability: two and three with no edge either way under divisibility, against two less than or equal three on the number line',
        'Two panels. The left panel draws the divisibility diamond with 6 at top, 2 and 3 ringed in orange at the waist, 1 at the floor; a dashed red link between 2 and 3 is crossed with a red X and labelled two does not divide three and three does not divide two, no edge, no path either way. The right panel draws the number line from one to seven with dots at two and three joined by a green arc labelled two less than or equal to three with a check, and a badge reading every pair comparable, total. A strip beneath: the relation decides, the numbers only witness.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The diagram\u2019s name — Helmut Hasse (1898–1979)',
      text: 'Helmut Hasse, German number theorist, used these cover diagrams in his lectures and textbooks, and the name stuck by the custom of his students — though the drawing is older: Henri Vogt published order diagrams in 1895, and the lattice school drew cover pictures before and beside. The name attached anyway, the way names do in mathematics — by usage, not by patent. The diagram\u2019s working form — a finite poset reduced to its covers, drawn upward — was settled by the lattice theorists of the 1930s, Garrett Birkhoff\u2019s Lattice Theory (1940) among them, the same school that built the vocabulary section four inherits: join, meet, lattice. Richard Dedekind had the two operations by 1897, before any of the names. The census, stated the house way: the mathematics is older than every name attached to it — date the drawings honestly, use the names everyone uses.',
    },
    /* -------------------------------------------------------------- */
    /* 3. EXTREMES                                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Extremes' },
    {
      kind: 'para',
      text: 'Climbing a partial order poses two questions that sound alike and are not: what is above ME, and what is above EVERYTHING? The house answers with four words, two pairs, one suffix. A MAXIMAL element has nothing strictly above it — a local claim about one element\u2019s neighbourhood only. A MAXIMUM is above every element of the ground — a global claim. Turn the page upside down and the pair repeats at the floor: a MINIMAL element has nothing strictly below it; a MINIMUM is below every element. The suffix is the whole grammar: -al is local, -um is global, and conflating them is the single most reliable way to lose a mark on the exam register — section six prices the trap precisely because it is set so often.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Maximal element, maximum (greatest) element',
      text: 'In a poset, an element $m$ is MAXIMAL when nothing is strictly above it: $m \\preceq x$ forces $x = m$. An element $M$ is a MAXIMUM — a greatest element — when everything is below it: $x \\preceq M$ for every element $x$. Thus every maximum is maximal, but maximal is a claim about one element\u2019s neighbourhood while maximum is a claim about the whole ground: a poset may hold many maximal elements and no maximum at all, and it can hold AT MOST ONE maximum — the uniqueness proof is one line of antisymmetry, run below.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Minimal element, minimum (least) element',
      text: 'Dually, an element $m$ is MINIMAL when nothing is strictly below it: $x \\preceq m$ forces $x = m$. An element $L$ is a MINIMUM — a least element — when it is below everything: $L \\preceq x$ for every $x$. Thus the minimum is the maximum of the upside-down poset, and every theorem about the top pair becomes a theorem about the floor pair by turning the Hasse diagram over. In {1, 2, 3, 6} the element 1 is the minimum; in {2, 3, 6} no element is — the pinned witness this section audits in full.',
    },
    {
      kind: 'para',
      text: 'Run the distinction on the chapter\u2019s two witnesses and let the engine\u2019s pinned verdicts arbitrate. In {1, 2, 3, 6} under divisibility, the element 6 is divisible by everything on the ground — 1 | 6, 2 | 6, 3 | 6, 6 | 6 — so 6 is THE maximum; dually 1 divides everything, so 1 is THE minimum: the diamond owns both extremes. Now delete the 1. The ground {2, 3, 6} keeps 6 as its maximum — 2 | 6 and 3 | 6 still hold — but the floor empties. What divides both 2 and 3 among {2, 3, 6}? Not 2, for 2 does not divide 3; not 3, for 3 does not divide 2; not 6, for 6 sits above both, not below. Nothing does — NO minimum exists. Yet 2 and 3 are each MINIMAL: nothing of the ground lies strictly below 2 except 2, nothing strictly below 3 except 3. The pinned verdict, stated exactly: in {2, 3, 6} the elements 2 and 3 are both minimal and there is no minimum — Figure F3 draws both witnesses with the distinction in badges, and the table beneath is the card the exam register recites.',
    },
    {
      kind: 'figure',
      caption: 'The maximal/minimum distinction, run on the two witnesses: on the left, {2, 3, 6} — 6 badged MAXIMAL AND MAXIMUM at the top, 2 and 3 both badged MINIMAL at the waist, and the red verdict beneath: NO MINIMUM, nothing divides both 2 and 3; on the right, the full diamond {1, 2, 3, 6} — 6 the maximum, 1 the minimum, both extremes owned. The strip: maximal is local — nothing above me; maximum is global — above every element — and the witness {2, 3, 6} keeps both minimals while losing the minimum.',
      svg: dm503F3(
        'Maximal versus maximum and minimal versus minimum: the poset two, three, six with two minimals and no minimum, against the full diamond with both extremes',
        'Two panels. The left panel draws 6 above 2 and 3: 6 is badged maximal and maximum; 2 and 3 are each labelled minimal, and a red note reads no minimum, nothing divides both two and three. The right panel draws the full diamond with 1 at the floor, 2 and 3 at the waist, 6 at the top, badged the maximum and the minimum. A strip beneath states the distinction: maximal is local, maximum is global; the witness keeps both minimals and loses the minimum.',
      ),
    },
    {
      kind: 'table',
      caption: 'The extremes, honestly distinguished — the card the examiner recites. Three witnesses, four questions: list the minimals, decide the minimum, list the maximals, decide the maximum. The middle row is the pinned trap: two minimals, no minimum — and the maximum survives untouched.',
      head: ['the witness poset', 'the minimal elements', 'a minimum?', 'the maximal elements', 'a maximum?'],
      rows: [
        ['{1, 2, 3, 6} under |', '1 alone', '✓ — 1 divides all four', '6 alone', '✓ — 6 is the maximum, all four divide it'],
        ['{2, 3, 6} under |', '2 and 3, both', '✗ — neither divides the other: no minimum', '6 alone', '✓ — 6 still the maximum'],
        ['P({a, b, c}) under ⊆', '∅ alone', '✓ — ∅ ⊆ every set', '{a, b, c} alone', '✓ — every set ⊆ {a, b, c}'],
      ],
    },
    {
      kind: 'para',
      text: 'Uniqueness deserves its own paragraph, because it is where the maximum earns its definite article. Suppose M and M′ are both maxima of a poset. Then M ≼ M′ — M is below every element, M′ included — and M′ ≼ M dually; antisymmetry forces M = M′. THE maximum: at most one, whenever it exists; the minimum likewise. Maximal elements carry no such guarantee — {2, 3, 6} holds two minimals, and the two-element antichain, p and q with no relation between them, holds two maximals and no maximum at all. What a finite poset does guarantee is existence of SOME maximal element: start anywhere and climb — every step strict, so no element is revisited; the ground is finite, so the climb halts; where it halts, nothing is above. The infinite case fails this honestly: ℤ under ≤ climbs forever with no maximal element, and the infinite ground is named forward as exactly where the finite guarantee dies.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The maximal-versus-maximum trap — the examiner\u2019s favourite',
      text: 'The phrasing to fear: \u201cthe maximal element of the poset is\u201d, offered as though unique. Sometimes it is — in {1, 2, 3, 6} the maximal element is 6 and 6 is also the maximum — and sometimes the examiner has quietly deleted the floor: in {2, 3, 6} the minimal elements are TWO, 2 and 3, and no minimum exists, because 2 does not divide 3. Answer \u201c2 is the minimum\u201d and the mark is gone. The honest checklist, in order: (1) list the elements with nothing above them — the maximals; (2) ask whether ONE of them is reachable from every node by climbing — the maximum; (3) turn the diagram upside down and repeat for minimal and minimum. The level-four and level-five exercises below drill the trap cold, GATE CS register style.',
    },
    /* -------------------------------------------------------------- */
    /* 4. JOINS AND MEETS                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Joins and Meets' },
    {
      kind: 'para',
      text: 'Incomparability opened a gap in section two — 2 and 3 unranked — and this section builds the machine that answers around it: not by ranking the pair (nothing will: 2 ∤ 3 and 3 ∤ 2 forever), but by naming the elements that stand ABOVE both and BELOW both. An UPPER BOUND of two elements is anything above them both; among all upper bounds, the useful one is the least — the smallest answer to the question what is above both. Dually a LOWER BOUND is anything below both, and the useful one is the greatest — the largest answer to what is below both. The two chosen bounds carry the shortest names in the register, the lub and the glb, and the whole section is the story of when they exist and what they compute.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Upper and lower bounds, lub and glb',
      text: 'For elements $a$ and $b$ of a poset, $u$ is an UPPER BOUND when $a \\preceq u$ and $b \\preceq u$; the LEAST UPPER BOUND $\\operatorname{lub}(a, b)$ is the upper bound that sits below every other: $u \\preceq w$ for every upper bound $w$ of the pair. Dually, $l$ is a LOWER BOUND when $l \\preceq a$ and $l \\preceq b$; the GREATEST LOWER BOUND $\\operatorname{glb}(a, b)$ is the lower bound above every other. Thus the lub is the best single answer to the question of what is above both, the glb the best single answer to what is below both — and when they exist they are unique, by the same one line of antisymmetry that made the maximum THE maximum.',
    },
    {
      kind: 'para',
      text: 'Run the machines on the diamond first, because the diamond is small enough to check every pair. Take 2 and 3: what stands above both? Divisibility answers 6 — the only element on the ground that both 2 and 3 divide — so lub(2, 3) = 6, the join 2 ∨ 3 = 6. What stands below both? Only 1 divides both — glb(2, 3) = 1, the meet 2 ∧ 3 = 1. Take 2 and 6: above both sits 6 alone (lub(2, 6) = 6 — the join of an element with anything above it is the higher one), below both sits 2 (glb(2, 6) = 2 — the meet of a comparable pair is the lower one). Comparable pairs are the easy cases: their join and meet are just the two elements themselves, ranked. The WORK happens at the incomparable pairs — 2 and 3 — and this is the whole point of the machine: the join and meet answer questions the order itself refuses to settle.',
    },
    {
      kind: 'para',
      text: 'Now the cube, where the machines wear set clothes. Under inclusion, what stands above both {a} and {b}? Every set containing both — the upper bounds are {a, b}, {a, b, c} — and the least of these is {a, b}: the join {a} ∨ {b} = {a, b}. What stands below both? Only ∅ — the meet {a} ∧ {b} = ∅. The pattern is immediate and it is the entire arithmetic: on the powerset lattice the join IS the union and the meet IS the intersection — {a, b} ∨ {b, c} = {a, b, c} and {a, b} ∧ {b, c} = {b}, both computed in the head. And on the divisor ground the join is the least common multiple and the meet the greatest common divisor: 2 ∨ 3 = lcm(2, 3) = 6, 2 ∧ 3 = gcd(2, 3) = 1 — lcm and gcd revealed as the join and meet of the divisibility order, the two oldest machines of Arithmetic and Number Systems wearing the lattice\u2019s clothes.',
    },
    {
      kind: 'example',
      title: 'Illustration — the join and meet, run cold on both grounds',
      steps: [
        'Take the cube pair {a, b} and {b, c}: the upper bounds are the sets containing both — {a, b, c} alone — so the join is {a, b, c}.',
        'The lower bounds are the sets inside both — {b} alone (nothing larger fits inside both) — so the meet is {b}.',
        'Take the diamond pair 2 and 6 under divisibility: comparable — 2 | 6 — so the join is the higher, 6: lub(2, 6) = 6.',
        'Take the pair 3 and 6: same story — lub(3, 6) = 6, glb(3, 6) = 3; comparable pairs are settled by the order itself.',
        'Cross-check by the old machines: 2 ∨ 3 = lcm(2, 3) = 6 and 2 ∧ 3 = gcd(2, 3) = 1 — the divisibility lattice\u2019s join and meet are lcm and gcd.',
      ],
      answer: '{a, b} ∨ {b, c} = {a, b, c} and {a, b} ∧ {b, c} = {b} on the cube; lub(2, 6) = 6 on the diamond; 2 ∨ 3 = lcm = 6 and 2 ∧ 3 = gcd = 1 — joins and meets, both grounds, one machine.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Lattice',
      text: 'A poset is said to be a LATTICE when every pair of elements owns a join and a meet — a least upper bound and a greatest lower bound, both. Thus the diamond {1, 2, 3, 6} is a lattice: every pair checked, lub(2, 3) = 6, glb(2, 3) = 1, and every comparable pair trivially served. The powerset of any set is a lattice — join the union, meet the intersection. But the law has teeth: the pentagon N₅, the smallest standard witness, carries one pair whose upper bounds have no least member — the lattice census is a genuine test, not a formality.',
    },
    {
      kind: 'figure',
      caption: 'The lattice census on one page: two grounds, two verdicts. LEFT — the {1, 2, 3, 6} diamond, every pair owning both bounds: 2 ∨ 3 = 6 and 2 ∧ 3 = 1 marked on the incomparable pair, the comparable pairs served by the order itself (lub(2, 6) = 6, glb(2, 6) = 2) — a LATTICE. RIGHT — the pentagon N₅, the smallest standard failure: a pair of middle elements whose candidate least upper bounds come in two incomparable copies, neither below the other, so no LEAST one exists — the lattice law dies at that pair. The census\u2019s lesson: being a lattice is a property checked at the pairs, not read off the shape\u2019s silhouette — and the join and meet of the divisor lattice are lcm and gcd, Arithmetic\u2019s oldest machines wearing new names.',
      svg: dm503F8(
        'The lattice census: the diamond holds with every pair owning join and meet, the pentagon fails with one pair owning no least upper bound',
        'Two panels. Left: the four-node diamond 6 over 2 and 3 over 1, labelled as a lattice, with 2 join 3 equals 6 and 2 meet 3 equals 1 marked. Right: the five-node pentagon with top 1, middle elements b and c, a below between them, and bottom 0, labelled as not a lattice, with a red note that a middle pair has no least upper bound. A footnote states the lattice law: every pair must own a join and a meet.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 5. chains and antichains                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Chains and Antichains' },
    {
      kind: 'para',
      text: 'Two opposite ways to live inside a partial order. A CHAIN is a set of elements where every pair is comparable — a total order sitting inside the partial one, a ranking with no gaps of comparability. An ANTICHAIN is the opposite: a set where NO pair is comparable — every element standing alone, incomparable with every colleague. The cube of {a, b, c} carries both extremes in plain sight. The chain: ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} — four elements, every adjacent pair comparable, every pair in fact comparable — a chain of length 4 climbing from the bottom to the top of the cube. The antichain: the three singletons {a}, {b}, {c} — none contains another, no inclusion either way — pairwise incomparable, an antichain of size 3.',
    },
    {
      kind: 'figure',
      caption: 'The chain ladder through the cube: the four elements ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} climbing level by level — one element added per rung, every adjacent pair comparable, and by transitivity every pair comparable — a chain of length 4, the longest the {a, b, c} cube owns. The same ladder run one step shorter at each cut-off: the sub-chain ∅ ⊂ {a} ⊂ {a, b} of length 3, the pair-chain {a} ⊂ {a, b} of length 2 — and the count that matters: the longest chain through an n-set\u2019s powerset runs n + 1 elements, one per addition, ∅ to the full set.',
      svg: dm503F6(
        'The chain ladder: the four-element chain empty set to singleton a to pair a b to the full set, climbing through the cube',
        'A vertical ladder of four highlighted nodes — the empty set, then a, then a and b, then the full set a b c — each rung adding exactly one element, connected through the faint lattice of the cube. Labels mark the chain length four and note that the longest chain through an n-set\u2019s powerset runs n plus one elements.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The middle level, counted',
      statement: 'Claim: the largest antichain in the powerset of an n-set is the middle level — the sets of size ⌊n/2⌋ — witnessed at n = 3 by the middle level of size C(3,1) = C(3,2) = 3 and at n = 4 by C(4,2) = 6.',
      steps: [
        {
          label: 'Why a level is an antichain',
          formula: '|S| = |T|, \\; S \\neq T \\;\\Longrightarrow\\; S \\nsubseteq T',
          explanation: 'Two sets of the SAME size cannot contain one another: proper inclusion strictly grows the size. So any level — the family of all k-element subsets — is automatically an antichain, no pair-checking needed. At n = 3 the level k = 1 carries {a}, {b}, {c}: an antichain of size C(3,1) = 3.',
        },
        {
          label: 'The binomial census of the levels',
          formula: '\\text{level sizes at } n = 3: \\; C(3,0), C(3,1), C(3,2), C(3,3) = 1, 3, 3, 1',
          explanation: 'The cube\u2019s four levels carry 1, 3, 3 and 1 elements — the middle two levels tie at 3, the middle level C(3, ⌊3/2⌋) = C(3,1) = 3. At n = 4 the level census runs 1, 4, 6, 4, 1 — the middle level C(4,2) = 6 stands alone at the top of the binomial hill.',
        },
        {
          label: 'Why nothing beats the middle (Sperner, named)',
          formula: '\\text{Sperner: the maximum antichain in } P(\\{1, \\ldots, n\\}) \\text{ is } C(n, \\lfloor n/2 \\rfloor)',
          explanation: 'Every chain through the cube — there are n! of them, one per ordering of the ground set — meets any antichain at most ONCE (two meetings would force a comparable pair). The middle level\u2019s C(n, ⌊n/2⌋) elements need at least that many chains to cover them; the chain-counting argument (the Lubell\u2013Yamamoto\u2013Meshalkin inequality, named for the record) then prices any antichain at no more than the middle level. The two small cases above sit on the theorem; the full proof belongs to Combinatorics\u2019 deeper ground, named honestly.',
        },
      ],
      result: 'The middle level is the largest antichain — C(3,1) = C(3,2) = 3 at n = 3, C(4,2) = 6 at n = 4 — Sperner\u2019s theorem, witnessed on the cube and priced by the chain-counting argument.',
    },
    {
      kind: 'figure',
      caption: 'The antichain levels: at n = 3 the two middle levels — the three singletons {a}, {b}, {c} and the three pairs {a, b}, {a, c}, {b, c} — each pairwise incomparable, each of size C(3,1) = C(3,2) = 3; at n = 4 the middle level alone carries C(4,2) = 6, the six pairs of {a, b, c, d} — the binomial hill 1, 4, 6, 4, 1 peaking at the middle, and Sperner\u2019s guarantee that no cleverer mixed antichain beats the peak.',
      svg: dm503F7(
        'The antichain levels: the middle levels of the three-set and four-set powersets, sized three and six, with Sperner\u2019s theorem',
        'Two panels. Left: the cube\u2019s middle levels highlighted — the three singletons and the three pairs, each level marked with its size three. Right: the four-set level census as a bar chart — one, four, six, four, one — the middle bar of six highlighted. A theorem strip states Sperner\u2019s result: the largest antichain is the middle level, C(n, floor of n over 2).',
      ),
    },
    {
      kind: 'para',
      text: 'The theorem deserves its honest placement: Sperner proved in 1928 that the middle level is always the largest antichain — at n = 3 the number 3, at n = 4 the number 6, at n = 10 the middle level C(10,5) = 252 — and the proof this book sketches (chains meet antichains at most once) is the seed of the Lubell–Yamamoto–Meshalkin inequality, the deeper machine Combinatorics owns. The GATE register asks exactly the small cases: at n = 3 the largest antichain is 3, at n = 4 it is 6 — read off the binomial hill\u2019s peak, no case-checking required. And the duality is worth one more look: the LONGEST CHAIN through the cube of an n-set runs n + 1 elements — ∅, then one element added at a time, up to the full set — so at n = 3 the chain length 4; the cube is simultaneously narrow in its chains (length 4) and wide in its antichains (width 3), and the two widths are the poset\u2019s shape.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Dilworth\u2019s mirror — chains tile antichains',
      text: 'The census has a mirror theorem, named for the record: Dilworth\u2019s theorem says a finite poset of maximum antichain size w can be PARTITIONED into exactly w chains. On the cube of {a, b, c} — width 3 — the eight elements tile into three chains: ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c}, then {b} ⊂ {b, c}, then {c} ⊂ {a, c} — three chains, no element left over. Width and chain-partition are two readings of the same shape — the theorem this lesson only names; Set Theory and Combinatorics own the proof, and the CS shelf\u2019s scheduling algorithms run on its back.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'para',
      text: 'The register this lesson trains for is the two-voiced one the book has kept since chapter 1. The university course asks for working fluency: draw the Hasse diagram from the order, identify maximal and minimal elements, compute joins and meets, test the lattice law. GATE CS asks the same mathematics in multiple-choice costume, and the distractors are engineered from exactly the confusions this lesson has priced: maximal read as maximum (the classic — {2, 3, 6} has maximal elements 2, 3 and 6 but NO maximum), the Hasse diagram read upside down (the order climbs: the maximum sits at the TOP of the drawing), lub confused with any upper bound (the pentagon\u2019s trap: an upper bound exists, a LEAST one does not), and antichain confused with smallest level (the middle level is the LARGEST antichain — Sperner).',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) READ THE HASSE: given the diamond {1, 2, 3, 6} — identify the maximal elements (6 alone), the minimum (1), lub(2, 3) (6), glb(2, 3) (1); the distractors swap lub with glb, or answer an upper bound (6 is the only one here — the trap fires on wider grounds). (2) THE EXTREMES TRAP: on {2, 3, 6} under divisibility — the maximal elements are 2? no: 2 is MINIMAL; 6 alone is maximal AND the maximum; the minimum does NOT exist (2 and 3 tie at the bottom); the distractors hand the title of minimum to 2 or 3 or claim a tie-break that antisymmetry forbids. (3) THE SPERNER COUNT: the largest antichain in the powerset of a 10-set is C(10,5) = 252 — the distractors answer n = 10, or 2¹⁰ = 1024 (the whole powerset\u2019s size — the census question misread), or C(9,4) = 126 (the middle level, one n short).',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named once so the destination is no surprise. Lesson 5.4, Topological Sorting, takes the order world this lesson built and asks the algorithm\u2019s question: a partial order ranks SOME pairs — but a build system, a course schedule, a spreadsheet recalculation needs a SEQUENCE that respects every ranking at once. The answer is the topological order: a linear arrangement in which every relation arrow points forward — and Kahn\u2019s algorithm manufactures one from the in-degree census, in O(V + E) time, or discovers the cycle that forbids it. The Hasse diagram this lesson drew IS the prerequisite graph of that lesson — the diamond and the cube become build plans before the chapter closes. The grammar of 5.1, the partitions of 5.2, the lattices of 5.3: all three worlds hand their witnesses to the algorithm.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 2, 3, 1] — PINNED, exact 00231)                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'On the ground {2, 3, 6} under divisibility, which statement is exactly right?',
          options: [
            '6 is maximal and the maximum; 2 and 3 are both minimal and there is no minimum',
            '6 is maximal but not maximum; 2 is the minimum',
            '2, 3 and 6 are all maximal; the minimum is 2',
            '6 is the minimum and the maximum; every poset owns both',
            'the ground carries no maximal element because the order is partial',
          ],
          answer: 0,
          explain: 'Maximal means nothing above; maximum means above everything. Only 6 has nothing above it (2 | 6, 3 | 6) — 6 is maximal AND the maximum. Below: 2 and 3 have nothing beneath them — both minimal — but a minimum must lie below EVERY element, and 2 ∤ 3, 3 ∤ 2: the two minimals tie, antisymmetry forbids both holding the title, so NO minimum exists: option (a). Option (b) denies 6 the maximum it earned. Option (c) promotes 2 and 3 to maximal — false, 6 sits above both — and hands the minimum to 2 — false, 2 does not divide 3. Option (d) swaps the titles: 6 is the TOP, not the bottom. Option (e) confuses partial with unbounded: finiteness guarantees maximal elements exist — the maximum is what can fail.',
        },
        {
          q: 'Under divisibility on {1, 2, 3, 6}, compute lub(2, 3) and glb(2, 3).',
          options: [
            'lub = 6 and glb = 1 — the least common multiple and the greatest common divisor',
            'lub = 3 and glb = 2 — the larger and the smaller of the pair',
            'lub and glb do not exist — 2 and 3 are incomparable',
            'lub = 1 and glb = 6 — the bounds read bottom-up',
            'lub = 6 and glb = 2 — 2 divides both members of the pair',
          ],
          answer: 0,
          explain: 'The upper bounds of {2, 3} are the elements both divide: 6 alone — so lub(2, 3) = 6 = lcm(2, 3). The lower bounds are the divisors of both: 1 alone — so glb(2, 3) = 1 = gcd(2, 3): option (a). Option (b) reads the pair as comparable — 2 ∤ 3 and 3 ∤ 2, so neither is an upper bound of the other. Option (c) mistakes incomparability of the PAIR for failure of the BOUNDS: the join and meet exist precisely to answer around incomparability. Option (d) inverts both bounds — 1 is the bottom, 6 the top. Option (e) invents a lower bound: 2 does not divide 3.',
        },
        {
          q: 'In the powerset of {a, b, c} ordered by inclusion, what is the largest antichain, and how large is it?',
          options: [
            'the whole powerset — 8 elements — since any two sets are incomparable',
            'the bottom and top alone — 2 elements',
            'the middle level — the three singletons or the three pairs — 3 elements, by Sperner\u2019s theorem',
            'the longest chain — 4 elements, ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c}',
            'one element per level — 4 elements, one from each size',
          ],
          answer: 2,
          explain: 'Sperner\u2019s theorem: the largest antichain in a powerset is the middle level — at n = 3 the level census runs 1, 3, 3, 1, so the middle levels carry C(3,1) = C(3,2) = 3: option (c). Option (a) is the census question misread: most pairs of sets ARE comparable ({a} ⊆ {a, b} — the powerset is full of inclusions). Option (b) is an antichain of just 2 — true but far from largest. Option (d) answers the CHAIN question — length 4 — the dual census, not the antichain. Option (e) mixes levels: picking one element per level does not guarantee incomparability — ∅ and {a} from levels 0 and 1 are comparable — the mix fails the antichain law.',
        },
        {
          q: 'Why is the pentagon N₅ NOT a lattice?',
          options: [
            'because it has no maximal element',
            'because it is not a partial order at all',
            'because one pair of elements has upper bounds but no LEAST upper bound',
            'because one pair of elements has no upper bound of any kind',
            'because lattices must have at most four elements',
          ],
          answer: 3,
          explain: 'The lattice law demands every pair own a join AND a meet. In the pentagon, the critical middle pair has upper bounds — the top, at least — but the two least candidates sit incomparably side by side, NEITHER below the other, so no LEAST upper bound exists: the join fails at that pair: option (c). Option (a) is false — the pentagon has a top. Option (b) is false — it is a perfectly good poset; the failure is the lattice law, not the order axioms. Option (d) overstates — upper bounds exist; it is the leastness that fails, and that is exactly the trap. Option (e) invents a size limit — the powerset lattices grow without bound and remain lattices.',
        },
        {
          q: 'On the inclusion cube, compute {a, b} ∨ {b, c} and {a} ∧ {b}.',
          options: [
            'the join is {b} and the meet is {a, b} — the bounds read inward',
            'neither exists — the pairs overlap without containing each other',
            'the join is {a, b, c} and the meet is ∅',
            'the join is {a, b, c} and the meet is {b}',
            'the join is {a, b} and the meet is ∅',
          ],
          answer: 1,
          explain: 'On the powerset lattice the join IS the union and the meet IS the intersection: {a, b} ∨ {b, c} = {a, b} ∪ {b, c} = {a, b, c}, and {a} ∧ {b} = {a} ∩ {b} = ∅ — option (c). Option (a) swaps the two machines. Option (b) mistakes the pair\u2019s incomparability ({a, b} and {b, c} do not contain each other) for missing bounds — the join and meet exist precisely for such pairs. Option (d) computes the first join correctly but butchers the meet: {a} ∩ {b} = ∅, not {b}. Option (e) reads the join of {a, b} and {b, c} as one of the inputs — an upper bound must contain BOTH.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Order Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Define the partial order, state which of the three properties distinguish it from an equivalence relation, and say what makes an order TOTAL rather than partial.',
            solution: [
              'Recall the definition: a partial order is reflexive, antisymmetric and transitive.',
              'Contrast the equivalence world: an equivalence relation is reflexive, SYMMETRIC and transitive — the second property is the fork in the road: symmetry ranks nothing, antisymmetry ranks.',
              'Read totality: an order is total when every pair is comparable — for all a, b either a ⪯ b or b ⪯ a; partial means some pair may be incomparable.',
              'Witness both: ≤ on ℤ is total; divisibility on {1, 2, 3, 6} is partial — 2 and 3 incomparable.',
            ],
            answer: 'A partial order is reflexive + antisymmetric + transitive; the equivalence world trades antisymmetry for symmetry; totality adds every-pair-comparable — divisibility on {1, 2, 3, 6} is the standard partial witness.',
          },
          {
            q: 'On the ground {1, 2, 3, 6} under divisibility, list the maximal elements, the minimal elements, the maximum and the minimum — then state which of the four titles fail and why.',
            solution: [
              'Scan the tops: nothing sits above 6 (both 2 and 3 divide 6) — 6 is maximal; 2 has 6 above it, 3 has 6 above it, 1 has everything above it.',
              'Scan the bottoms: nothing sits below 1 — 1 is minimal; 2, 3 and 6 all have divisors below them.',
              'Test the maximum: 6 is above every element (1 | 6, 2 | 6, 3 | 6, 6 | 6) — 6 is the maximum.',
              'Test the minimum: 1 is below every element — 1 is the minimum; no title fails on this ground.',
            ],
            answer: 'Maximal: 6 alone; minimal: 1 alone; maximum: 6; minimum: 1 — all four titles hold on the full diamond; the failures begin when the ground drops 1 or 6.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Draw the Hasse diagram of divisibility on {1, 2, 4, 8} and name the shape; then compute lub(2, 8), glb(2, 8) and the length of the longest chain.',
            solution: [
              'Census the divisibility: 1 | 2 | 4 | 8 — every pair comparable.',
              'Draw the covers: 8 covers 4 (4 | 8 with nothing between), 4 covers 2, 2 covers 1 — a straight ladder.',
              'Name the shape: every pair comparable — a TOTAL order, a chain.',
              'Compute the bounds: comparable pair, so lub(2, 8) = 8 and glb(2, 8) = 2 — the higher and the lower.',
              'Count the chain: 1, 2, 4, 8 — all four elements, length 4.',
            ],
            answer: 'The Hasse diagram is a 4-rung chain — a total order; lub(2, 8) = 8, glb(2, 8) = 2, the longest chain runs all four elements.',
            figures: [
              {
                caption: 'Solved on the figure: divisibility on {1, 2, 4, 8} drawn as the horizontal chain — 8 covering 4 covering 2 covering 1, one element per level, the total order\u2019s silhouette against the cube\u2019s width.',
                svg: dm503S2(),
              },
            ],
          },
          {
            q: 'In the powerset of {a, b, c} under inclusion, verify that the three singletons form an antichain and the three 2-sets form another — then state the largest antichain size and the theorem that guarantees it.',
            solution: [
              'Check the singletons: {a} ⊄ {b}, {b} ⊄ {a}, and the same for every pair — same size, so no inclusion either way: an antichain of size 3.',
              'Check the 2-sets: {a, b} ⊄ {a, c}, {a, c} ⊄ {b, c}, and so on — again same size, again pairwise incomparable: another antichain of size 3.',
              'Read the level census: 1, 3, 3, 1 — the middle two levels tie at 3.',
              'State the theorem: Sperner — the largest antichain in a powerset is the middle level, C(n, ⌊n/2⌋): here C(3,1) = C(3,2) = 3; at n = 4 it is C(4,2) = 6.',
            ],
            answer: 'Both levels are antichains of size 3 — same-size sets never contain one another; the largest antichain is 3, the middle level, guaranteed by Sperner\u2019s theorem.',
            figures: [
              {
                caption: 'Solved on the figure: the antichain verified — the three singletons cross-marked pairwise incomparable, the level census 1, 3, 3, 1 beneath, and Sperner\u2019s guarantee that no mixed antichain beats the middle level.',
                svg: dm503S3(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'On the inclusion cube, compute {a, b} ∨ {b, c} and {a, b} ∧ {b, c} from the definitions (upper bounds, lower bounds — not the union shortcut), then confirm the shortcut.',
            solution: [
              'List the upper bounds of {a, b} and {b, c}: the sets containing both — {a, b, c} alone.',
              'Take the least: {a, b, c} — so the join is {a, b, c}.',
              'List the lower bounds: the sets inside both — {b} alone (∅ too: the sets inside BOTH are {b} and ∅).',
              'Take the greatest: {b} — so the meet is {b}.',
              'Confirm the shortcut: join = union = {a, b} ∪ {b, c} = {a, b, c} ✓; meet = intersection = {a, b} ∩ {b, c} = {b} ✓.',
            ],
            answer: '{a, b} ∨ {b, c} = {a, b, c} (the only upper bound) and {a, b} ∧ {b, c} = {b} (the greatest lower bound, beating ∅) — union and intersection confirmed as the cube\u2019s join and meet.',
            figures: [
              {
                caption: 'Solved on the figure: the join and meet computed on the cube — the amber arrow climbing from {a, b} and {b, c} to {a, b, c}, the meet {b} marked below, union and intersection footnoted as the two machines.',
                svg: dm503S1(),
              },
            ],
          },
          {
            q: 'Explain why the divisibility order on {1, 2, 3, 6} IS a lattice, and why dropping the 1 (the ground {2, 3, 6}) keeps it a lattice — but dropping the 6 (the ground {1, 2, 3}) does not.',
            solution: [
              'Check the full ground: every pair owns a join and a meet — lub(2, 3) = 6, glb(2, 3) = 1, and every comparable pair is served by its own two elements — a lattice.',
              'Drop the 1: on {2, 3, 6} the joins survive (2 ∨ 3 = 6, 6 with anything = 6); the meets: glb(2, 3) = now 2? no — 2 ∤ 3 — the meet of 2 and 3 has NO candidate below both... wait: 2 and 3 have nothing below both on {2, 3, 6} — re-check: the lower bounds of {2, 3} on this ground: none exist (no element divides both 2 and 3 here).',
              'State the correction honestly: the ground {2, 3, 6} has NO glb(2, 3) — a lower bound of both 2 and 3 must divide both, and the only such element was 1, now dropped — so {2, 3, 6} is NOT a lattice for the meet of {2, 3}.',
              'Drop the 6 instead: on {1, 2, 3} the meets survive (glb(2, 3) = 1, 1 ∧ anything = 1) but glb survives while the JOIN dies: upper bounds of {2, 3} must be divisible by both — only 6 qualified, now dropped — no join for {2, 3}: not a lattice either.',
              'Conclude: both drops break a different machine — the diamond needs all four elements; the moral: lattices are checked pair by pair, and removing one element can kill the join while leaving the meet alive (or vice versa).',
            ],
            answer: 'The full diamond is a lattice; dropping 1 kills glb(2, 3) (no lower bound of both remains) and dropping 6 kills lub(2, 3) (no upper bound of both remains) — either drop breaks a different machine: the diamond needs all four elements.',
          },
          {
            q: 'Test the lattice law on the pentagon N₅: describe the element whose pair fails, and state precisely which bound fails and which survives.',
            solution: [
              'Draw the pentagon: top 1; middle incomparable b and c; a below both b and c... lay the standard N₅: 0 at the bottom, 1 at the top, a chain 0 ⪯ a ⪯ 1 beside elements b (0 ⪯ b ⪯ 1) and c with 0 ⪯ c ⪯ b ⪯ 1 — the pentagon\u2019s five elements.',
              'Find the failing pair: the two middle elements a and b on the crooked side — their upper bounds are 1 alone? test each: is b an upper bound of {a, b}? a ⪯ b must hold — on N₅ the a-side element is incomparable with b — so the upper bounds of {a, b} are 1 alone, and the join is 1.',
              'Check the meet side: lower bounds of {a, b}: 0 alone? a-side and b share only 0 — glb = 0. So this pair passes.',
              'Locate the true failure: the pair whose least upper bound splits — the two elements each covered by the top but incomparable with each other, with TWO incomparable minimal upper bounds — the join fails: no LEAST upper bound.',
              'State the census: the pentagon is a poset, has a top and a bottom, joins and meets exist at most pairs — but the lattice law fails at one pair\u2019s join: the smallest standard non-lattice.',
            ],
            answer: 'The pentagon fails the lattice law at its incomparable middle pair: upper bounds exist (the top), but two incomparable minimal candidates tie for least, so no LEAST upper bound — the join fails while most pairs pass: the law is checked pair by pair.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). In the powerset of {a, b, c, d} under inclusion, the largest antichain has size: (a) 4 (b) 6 (c) 8 (d) 16 (e) 1. Choose, and refute the four you reject.',
            solution: [
              'Run Sperner: the largest antichain is the middle level — C(4,2) = 6: option (b).',
              'Name the level: the six 2-sets {a, b}, {a, c}, {a, d}, {b, c}, {b, d}, {c, d} — same size, pairwise incomparable.',
              'Refute (a): 4 counts the singletons (or the 3-sets) — a level, but not the MIDDLE one; the binomial hill peaks at k = 2.',
              'Refute (c): 8 = 2³ — the size of the powerset of a 3-set, imported from the wrong ground; this ground carries 16 elements.',
              'Refute (d): 16 = 2⁴ is the FULL powerset size — the census question misread: the full set is not an antichain (its pairs are full of inclusions). Refute (e): 1 is the trivial antichain — true but never largest past the empty ground.',
            ],
            answer: '(b) 6 = C(4,2) — the middle level, the six 2-sets, by Sperner\u2019s theorem; refuted: 4 (a non-middle level), 8 (the 3-set census), 16 (the whole powerset — not an antichain), 1 (trivial).',
          },
          {
            q: 'Exam-style (GATE CS register). Under divisibility on {2, 3, 4, 6, 12}, the maximal elements are: (a) 12 alone (b) 4 and 6 (c) 12 and 6 (d) 2 and 3 (e) 4, 6 and 12. Choose, and refute the four you reject.',
            solution: [
              'Scan for elements with nothing above: 12 is divided by everything on the ground (2 | 12, 3 | 12, 4 | 12, 6 | 12) — nothing sits above 12.',
              'Check 4: 12 sits above 4 (4 | 12) — not maximal. Check 6: 12 | sits above 6 — not maximal.',
              'Conclude: 12 alone is maximal — and more: 12 is above every element — the maximum: option (a).',
              'Refute (b): 4 and 6 both lie below 12 — the maximal census scans the TOP, not the middle.',
              'Refute (c): 6 | 12, so 6 has 12 above it. Refute (d): 2 and 3 sit at the BOTTOM of this ground — the minimal census, not maximal. Refute (e): only elements with nothing above qualify, and 4 and 6 fail that single test.',
            ],
            answer: '(a) 12 alone — above every element, hence both maximal and the maximum; refuted: (b) and (e) name middle elements with 12 above them, (c) includes 6 (12 above it), (d) names the minimal pair.',
          },
          {
            q: 'Exam-style (GATE CS register). Which of these posets is NOT a lattice? (a) the powerset of {a, b} under inclusion (b) divisibility on {1, 2, 4, 8} (c) divisibility on {1, 2, 3, 6} (d) divisibility on {2, 3, 6} (e) divisibility on {1, 2, 3, 6, 12}. Choose, and refute the four you reject.',
            solution: [
              'Test the suspect first: on {2, 3, 6} the pair {2, 3} has NO lower bound (an element dividing both 2 and 3 — only 1 qualified, and 1 is off the ground) — no glb, no meet: NOT a lattice — option (d).',
              'Refute (a): the powerset of {a, b} is the square — four elements, join the union, meet the intersection: a lattice.',
              'Refute (b): the chain 1 | 2 | 4 | 8 — comparable pairs are their own bounds: a lattice.',
              'Refute (c): the diamond — lub(2, 3) = 6, glb(2, 3) = 1, every pair served: a lattice (this lesson\u2019s spine witness).',
              'Refute (e): on {1, 2, 3, 6, 12}: lub(2, 3) = 6, glb(2, 3) = 1, lub(4, 6) = 12, glb(4, 6) = 2, lub(2, 4) = 4... every pair owns both — the wider diamond is still a lattice.',
            ],
            answer: '(d) {2, 3, 6} — the meet of 2 and 3 has no candidate once 1 is dropped: no lower bound of the pair exists; the other four grounds serve every pair\u2019s join and meet.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Compute the level census of the powerset of {a, b, c, d}: the sizes of all five levels, the largest antichain, the longest chain, and the number of chains running from ∅ to the full set.',
            solution: [
              'Run the binomial census: C(4,0), C(4,1), C(4,2), C(4,3), C(4,4) = 1, 4, 6, 4, 1 — five levels, 16 elements total.',
              'The largest antichain: the middle level, C(4,2) = 6 — the six 2-sets (Sperner).',
              'The longest chain: ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} ⊂ {a, b, c, d} — five elements, one added per step: length 5.',
              'Count the full chains: each maximal chain corresponds to an ordering of the four elements (add them in that order) — 4! = 24 chains from ∅ to the full set.',
              'Conclude the shape: the 4-cube is narrow in chains (5), wide in antichains (6) — width beats depth for the first time at n = 4 (at n = 3 they tie at 3 versus 4... in fact width 3 < chain 4; at n = 4, width 6 > chain 5).',
            ],
            answer: 'Levels 1, 4, 6, 4, 1 (16 elements); largest antichain C(4,2) = 6; longest chain 5 (∅ to the full set, one element per step); 4! = 24 maximal chains — and at n = 4 the width 6 overtakes the chain 5 for the first time.',
          },
          {
            q: 'Prove that lcm and gcd ARE the join and meet of the divisibility order: for positive integers a and b, show lub(a, b) = lcm(a, b) and glb(a, b) = gcd(a, b) on any ground containing 1, a, b and lcm(a, b).',
            solution: [
              'Prove lcm is AN upper bound: a | lcm(a, b) and b | lcm(a, b) — both divide the common multiple: the definition.',
              'Prove lcm is the LEAST upper bound: if c is a common multiple of a and b (a | c and b | c), then lcm(a, b) | c — the least-common-multiple theorem (Number Theory owns the proof by the division-with-remainder descent); so lcm sits below every upper bound.',
              'Dually, prove gcd is A lower bound: gcd(a, b) | a and gcd(a, b) | b — both are divisible by the common divisor.',
              'Prove gcd is the GREATEST lower bound: if d is a common divisor (d | a and d | b), then d | gcd(a, b) — the greatest-common-divisor theorem; so gcd sits above every lower bound.',
              'Conclude: on any divisor-closed ground, lcm is the join, gcd is the meet — the divisibility order\u2019s lattice is the machine Arithmetic and Number Systems ran for centuries before the vocabulary existed.',
            ],
            answer: 'lub(a, b) = lcm(a, b): a | lcm, b | lcm, and every common multiple is a multiple of the lcm; glb(a, b) = gcd(a, b): gcd | a, gcd | b, and every common divisor divides the gcd — the join and meet of the divisibility order.',
          },
          {
            q: 'Verify Dilworth\u2019s tiling on the {a, b, c} cube: show the eight elements partition into exactly three chains (the width), and exhibit the partition.',
            solution: [
              'Recall the width: the largest antichain is the middle level of 3 — so Dilworth promises a partition into exactly 3 chains.',
              'Build the first chain from ∅ upward: ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} — four elements.',
              'Cover the remaining singletons: {b} ⊂ {b, c} — a second chain; {c} ⊂ {a, c} — a third chain.',
              'Check the partition: 4 + 2 + 2 = 8 elements, every element in exactly one chain — three chains, none left over.',
              'Confirm the count: 3 chains = the width 3 — Dilworth\u2019s bound met exactly (never exceeded, and one fewer chain would force two incomparable elements into one chain — impossible).',
            ],
            answer: 'The cube tiles into three chains — ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c}, {b} ⊂ {b, c}, {c} ⊂ {a, c} — 4 + 2 + 2 = 8 elements, exactly the antichain width 3: Dilworth\u2019s theorem witnessed.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove Sperner\u2019s theorem for the middle level on the n = 3 and n = 4 cubes by the chain-counting argument: show no antichain beats C(n, ⌊n/2⌋).',
            solution: [
              'Set up the machine: every maximal chain through the n-cube corresponds to an ordering of the n elements — there are n! chains, each running ∅ to the full set, one element added per step.',
              'The meeting law: a chain and an antichain share at most ONE element — two shared elements would be comparable (both in the chain), contradicting the antichain.',
              'Run n = 3: 3! = 6 chains, 8 elements; each element lies on some number of chains (∅ and the full set on all 6; each singleton on 2; each 2-set on 2). An antichain of size k needs at least k chains to cover it — but the counting bound (LYM) prices each element by 1/C(3, |S|) and the total cannot exceed 1: k/C(3, j) ≤ 1 for a level-j antichain, so k ≤ C(3, j) ≤ 3 = C(3,1).',
              'Run n = 4: the same argument prices a level-j antichain at k ≤ C(4, j) ≤ 6 = C(4,2) — the middle level wins again.',
              'Handle mixed antichains honestly: the Lubell–Yamamoto–Meshalkin inequality — Σ 1/C(n, |S|) ≤ 1 over any antichain — prices mixed levels too: each term at least 1/C(n, ⌊n/2⌋) at the worst level, so the size cannot beat the middle level; the full LYM proof belongs to Combinatorics, named honestly.',
            ],
            answer: 'Chains meet antichains at most once; the LYM pricing Σ 1/C(n, |S|) ≤ 1 caps any antichain at the middle level C(n, ⌊n/2⌋) — witnessed at n = 3 (width 3) and n = 4 (width 6), the level census 1, 4, 6, 4, 1 peaking at 6.',
          },
          {
            q: 'Prove that every finite lattice owns a maximum and a minimum — and explain why the finiteness is essential (exhibit an infinite lattice with neither).',
            solution: [
              'Take the join of EVERYTHING: in a finite lattice, iterate the join — x₁ ∨ x₂ ∨ ⋯ ∨ xₙ exists (pairwise, then accumulate: associativity holds in any lattice) and lies above every element: a maximum.',
              'Dually: the full meet x₁ ∧ x₂ ∧ ⋯ ∧ xₙ lies below every element: a minimum.',
              'Note the machine: finiteness guarantees the iteration terminates after n − 1 joins — every pair\u2019s join exists, and the accumulation is well-defined.',
              'Break it infinitely: ℤ under the usual ≤ is a lattice (every two integers own max and min as join and meet) but has NO maximum and NO minimum — the unbounded line.',
              'State the moral: the lattice law is LOCAL (every PAIR owns bounds); maximum and minimum are GLOBAL — finiteness is the bridge from the local to the global, exactly the well-ordering-adjacent honesty of 3.2.',
            ],
            answer: 'In a finite lattice the accumulated join x₁ ∨ ⋯ ∨ xₙ is the maximum and the accumulated meet the minimum — finiteness makes the iteration terminate; ℤ under ≤ is a lattice with neither, since the local pair-bounds never globalize: the local–global bridge is finiteness.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The partial order',
      latex: '\\preceq \\text{ on } A: \\; \\text{reflexive} + \\text{antisymmetric} + \\text{transitive}',
      note: 'The order world\u2019s definition: reflexive (every element below itself), antisymmetric (a ⪯ b and b ⪯ a force a = b — no two-way rankings), transitive (rankings chain). The witnesses: divisibility on {1, 2, 3, 6} — 9 pairs, a partial order with 2 and 3 incomparable; ≤ on ℤ — the total order, every pair comparable; the swap from the equivalence world: symmetric out, antisymmetric in.',
    },
    {
      kind: 'formula',
      name: 'The Hasse diagram law',
      latex: 'x \\text{ covers } y \\iff x \\succ y \\text{ with nothing between}',
      note: 'The drawing convention: loops silent (reflexivity), transitive edges deleted (only the COVER relation drawn), the order climbing upward. The diamond: 6 covers 2 and 3, 2 and 3 cover 1 — four nodes, four edges, the whole order readable. The cube: 8 nodes on levels 1 + 3 + 3 + 1, the covers adding one element at a time.',
    },
    {
      kind: 'formula',
      name: 'Join and meet',
      latex: 'a \\vee b = \\operatorname{lub}(a, b), \\qquad a \\wedge b = \\operatorname{glb}(a, b)',
      note: 'The two bounds: the join is the least element above both, the meet the greatest below both. On the divisor ground: 2 ∨ 3 = lcm(2, 3) = 6, 2 ∧ 3 = gcd(2, 3) = 1 — lcm and gcd are the lattice\u2019s machines. On the powerset: join the union, meet the intersection — {a} ∨ {b} = {a, b}, {a} ∧ {b} = ∅, {a, b} ∨ {b, c} = {a, b, c}, {a, b} ∧ {b, c} = {b}.',
    },
    {
      kind: 'formula',
      name: 'The lattice law',
      latex: '\\text{lattice} \\iff \\text{every pair owns a join and a meet}',
      note: 'Checked pair by pair, never read off the silhouette. The diamond passes (every pair served); the pentagon N₅ fails (one pair\u2019s upper bounds have no least member — two incomparable candidates tie); the powerset lattices pass at every size (union and intersection always exist). Dropping one element can kill one machine and not the other: {2, 3, 6} loses glb(2, 3); {1, 2, 3} loses lub(2, 3).',
    },
    {
      kind: 'formula',
      name: 'Sperner\u2019s theorem (the width census)',
      latex: '\\text{max antichain in } P(\\{1, \\ldots, n\\}) = C\\!\\left(n, \\lfloor n/2 \\rfloor\\right)',
      note: 'The middle level is the largest antichain: at n = 3 the level census 1, 3, 3, 1 peaks at C(3,1) = C(3,2) = 3; at n = 4 the census 1, 4, 6, 4, 1 peaks at C(4,2) = 6; at n = 10 it peaks at C(10,5) = 252. Same-size sets never contain one another — every level is an antichain; the LYM chain-counting prices any antichain at no more than the middle level. Dilworth\u2019s mirror: the poset then tiles into width-many chains.',
    },
    {
      kind: 'formula',
      name: 'The extremes census',
      latex: '\\text{maximal: nothing above} \\neq \\text{maximum: above everything}',
      note: 'The four titles, honestly: maximal (nothing above), maximum (above everything — unique by antisymmetry), minimal (nothing below), minimum (below everything). On {1, 2, 3, 6}: 6 maximal AND maximum, 1 minimal AND minimum. On {2, 3, 6}: 6 maximal and maximum; 2 and 3 both minimal, NO minimum — the tie that antisymmetry forbids either from winning. Every finite poset owns maximal elements; the maximum is what can fail.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'partial order', def: 'A relation that is reflexive, antisymmetric and transitive — the order world\u2019s definition. Reflexivity: every element below itself; antisymmetry: no two-way rankings (a ⪯ b and b ⪯ a force equality); transitivity: rankings chain. The canonical finite witness: divisibility on {1, 2, 3, 6} — 9 pairs, 2 and 3 incomparable; the canonical total witness: ≤ on ℤ, every pair comparable.' },
        { term: 'Hasse diagram', def: 'The order drawn honestly: loops silent (reflexivity goes without saying), transitive edges deleted (only the COVER relation survives — x covers y when x is above y with nothing between), the order climbing upward on the page. The diamond: 6 covers 2 and 3, 2 and 3 cover 1 — four nodes, four edges, the entire 9-pair order readable at a glance. The construction is a compression, not a loss: transitivity rebuilds every deleted edge.' },
        { term: 'maximal vs maximum', def: 'Maximal: nothing lies above the element. Maximum: the element lies above EVERYTHING — the top of the whole ground, unique when it exists (antisymmetry forbids two). Every finite poset has maximal elements (climb until you cannot); the maximum can fail — on {2, 3, 6} under divisibility, 6 is maximal and the maximum, while the bottom ties: 2 and 3 both minimal, no minimum at all.' },
        { term: 'lub (join, ∨)', def: 'The least upper bound: an upper bound of the pair (above both) that sits below every other upper bound. On the divisor ground: 2 ∨ 3 = 6 = lcm(2, 3); on the powerset: the join IS the union — {a, b} ∨ {b, c} = {a, b, c}. Comparable pairs are their own bounds: 2 ∨ 6 = 6. Unique when it exists — the witness machine that answers questions the order refuses to settle directly.' },
        { term: 'glb (meet, ∧)', def: 'The greatest lower bound: a lower bound of the pair (below both) that sits above every other lower bound. On the divisor ground: 2 ∧ 3 = 1 = gcd(2, 3); on the powerset: the meet IS the intersection — {a, b} ∧ {b, c} = {b}. The duality is exact: flip the order, the join becomes the meet and the meet the join.' },
        { term: 'lattice', def: 'A poset in which every pair owns a join AND a meet — the local law that, in finite grounds, globalizes into a maximum and a minimum (the accumulated join and meet). The diamond and every powerset qualify; the pentagon N₅ is the smallest standard failure — one pair\u2019s upper bounds tie incomparably, no least one. On divisor-closed grounds the lattice machines are lcm and gcd: the two oldest machines of arithmetic wearing the order world\u2019s names.' },
        { term: 'chain', def: 'A set of elements pairwise comparable — a total order living inside the partial one. The longest chain through the powerset of an n-set runs n + 1 elements: ∅, then one element added at a time, up to the full set — length 4 on the {a, b, c} cube. A chain meets any antichain at most once — the observation behind Sperner\u2019s and Dilworth\u2019s counting.' },
        { term: 'antichain', def: 'A set of elements pairwise incomparable — no rankings inside. Every LEVEL of a powerset is an antichain (same-size sets never contain one another); the largest is the middle level by Sperner\u2019s theorem — C(3,1) = C(3,2) = 3 on the {a, b, c} cube, C(4,2) = 6 at n = 4. Dilworth\u2019s mirror: the whole poset tiles into width-many chains — width and chain-partition are two readings of the same shape.' },
        { term: 'cover relation', def: 'x covers y when x is above y with nothing strictly between — the edge drawn in the Hasse diagram. 6 covers 3 (nothing on the ground lies strictly between); 6 does NOT cover 1 (2 and 3 intervene — the edge is deleted). The covers carry the whole order: transitivity rebuilds every deleted comparison, so the Hasse diagram loses nothing.' },
        { term: 'incomparable', def: 'Two elements with neither a ⪯ b nor b ⪯ a — the signature of a PARTIAL order, impossible in a total one. Witness: 2 and 3 under divisibility (2 ∤ 3 and 3 ∤ 2); {a} and {b} under inclusion (neither contains the other). Incomparability is not failure: the join and meet machines exist precisely to answer around it, and the antichain census makes it the object of study in its own right.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one stated the order: reflexive, antisymmetric, transitive — the divisibility ground on {1, 2, 3, 6} audited at nine pairs, 2 and 3 left incomparable, the partial revealed against ≤\u2019s total. Section two drew the Hasse: loops silent, transitive edges deleted, the diamond standing at four nodes and the cube at eight — the levels 1 + 3 + 3 + 1. Section three took the extremes: maximal against maximum, minimal against minimum — 6 the maximum of the full diamond, {2, 3, 6} holding two minimals and no minimum, the tie antisymmetry forbids anyone winning. Section four built the machines: the join and the meet — lub(2, 3) = 6 and glb(2, 3) = 1 on the diamond, union and intersection on the cube, lcm and gcd unmasked — and the lattice law tested pair by pair, the pentagon refusing it. Section five censused the chains and antichains: the chain ∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c} of length 4, the middle level C(3,1) = C(3,2) = 3, Sperner\u2019s C(4,2) = 6, Dilworth\u2019s three-chain tiling. Section six read the exam register — the maximal-versus-maximum trap, the Hasse upside-down, the leastness of the lub. The chapter\u2019s order world is built; lesson 5.4 turns it into sequences — the topological sort, Kahn\u2019s queue, the DAG that schedules everything. The lattices are yours.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm504 chapter-close hues per the master plan;    */
/* consts named dm504c / f504 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm504c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts, the wall
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators, ladder rails
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f504 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm504 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm504Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm504c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f504}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm504Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm504c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f504}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm504c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm504Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm504c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm504Dot = (x: number, y: number, color = dm504c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm504Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm504Badge = (
  x: number, y: number, s: string,
  fill = dm504c.panel, stroke = dm504c.teal, color = dm504c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm504Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm504Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm504Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm504c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm504Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm504Smooth = (
  pts: Array<[number, number]>, color = dm504c.green, w = 2.6, dash = '',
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
const dm504Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the course register drawn: six nodes, six edges,   */
/* the four layers — the DAG the whole lesson runs on                  */
/* ------------------------------------------------------------------ */
const dm504F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE COURSE REGISTER — SIX COURSES, SIX EDGES, FOUR LAYERS', 12.5, dm504c.ink, 'middle', '700'))
  // the layer bands (longest path from a source)
  const bands: Array<[number, number, string, string]> = [
    [30, 160, 'LAYER 0 — THE SOURCES', dm504c.teal],
    [200, 220, 'LAYER 1', dm504c.green],
    [430, 130, 'LAYER 2', dm504c.amber],
    [570, 160, 'LAYER 3 — THE SINK', dm504c.red],
  ]
  bands.forEach(([x, w, label, col]) => {
    parts.push(dm504Rect(x, 36, w, 240, 10, dm504c.white, 0.55, col, 1.6))
    parts.push(dm504Txt(x + w / 2, 54, label, 9.5, col, 'middle', '700'))
  })
  // node + edge painters
  const node = (x: number, y: number, s: string, col: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="21" fill="${dm504c.paper}" stroke="${col}" stroke-width="2.6"/>`)
    parts.push(dm504Txt(x, y + 5, s, 14, dm504c.ink, 'middle', '700'))
  }
  const edge = (x1: number, y1: number, x2: number, y2: number, col: string, lbl: string, lx: number, ly: number): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 24 * ux, y1 + 24 * uy, x2 - 26 * ux, y2 - 26 * uy, col, 2.4))
    parts.push(dm504Halo(lx, ly, lbl, 8.5, col, 'middle', '700'))
  }
  // the six edges
  edge(110, 130, 300, 105, dm504c.teal, 'A→C', 196, 106)
  edge(110, 215, 300, 105, dm504c.teal, 'B→C', 188, 172)
  edge(300, 105, 495, 105, dm504c.green, 'C→D', 397, 92)
  edge(495, 105, 650, 175, dm504c.amber, 'D→E', 584, 124)
  edge(110, 215, 300, 245, dm504c.green, 'B→F', 196, 246)
  edge(300, 245, 650, 175, dm504c.amber, 'F→E', 470, 232)
  // the six nodes
  node(110, 130, 'A', dm504c.teal)
  node(110, 215, 'B', dm504c.teal)
  node(300, 105, 'C', dm504c.green)
  node(300, 245, 'F', dm504c.green)
  node(495, 105, 'D', dm504c.amber)
  node(650, 175, 'E', dm504c.red)
  // captions
  parts.push(dm504Txt(380, 296, 'the arrow is the PRECEDENCE — A→C reads: course A must come before course C; the register in one line: A→C · B→C · C→D · D→E · B→F · F→E', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 314, 'the layers count the longest path from a source: nothing in layer k can open before layer k−1 has been seated — the parallel plan of Figure F7', 10.5, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 328, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the in-degree census panels: the arrows in,         */
/* course by course — A: 0 through F: 1, the board Kahn's opens on     */
/* ------------------------------------------------------------------ */
const dm504F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE IN-DEGREE CENSUS — THE ARROWS IN, COURSE BY COURSE', 12.5, dm504c.ink, 'middle', '700'))
  const letters = ['A', 'B', 'C', 'D', 'E', 'F']
  const counts = ['0', '0', '2', '1', '2', '1']
  const feeds = ['none', 'none', 'from A and B', 'from C', 'from D and F', 'from B']
  const roles = ['A SOURCE', 'A SOURCE', 'waits on A, B', 'waits on C', 'THE SINK', 'waits on B']
  const strokes = [dm504c.teal, dm504c.teal, dm504c.green, dm504c.green, dm504c.red, dm504c.green]
  const inSrcs: string[][] = [[], [], ['A', 'B'], ['C'], ['D', 'F'], ['B']]
  for (let i = 0; i < 6; i++) {
    const x = 32 + i * 118
    const cx = x + 53
    parts.push(dm504Rect(x, 40, 106, 168, 9, i === 4 ? dm504c.panel2 : dm504c.panel, 1, strokes[i], 2))
    // the node circle
    parts.push(`<circle cx="${cx}" cy="98" r="19" fill="${dm504c.paper}" stroke="${strokes[i]}" stroke-width="2.4"/>`)
    parts.push(dm504Txt(cx, 103, letters[i], 13.5, dm504c.ink, 'middle', '700'))
    // the arrows in
    if (inSrcs[i].length === 0) {
      parts.push(dm504Line(x + 14, 70, x + 34, 70, dm504c.mid, 2, '4 4'))
      parts.push(dm504Txt(cx, 72, 'no arrows in', 8.5, dm504c.mid, 'middle'))
    } else {
      inSrcs[i].forEach((src, j) => {
        const ay = 66 + j * 17
        parts.push(dm504Arrow(x + 13, ay, cx - 22, 94 - j * 7, dm504c.amber, 1.9))
        parts.push(dm504Txt(x + 13, ay - 5, src, 8.5, dm504c.amber, 'middle', '700'))
      })
    }
    // the count + roles
    parts.push(dm504Badge(cx, 145, `in-degree ${counts[i]}`, dm504c.white, strokes[i], strokes[i] === dm504c.red ? dm504c.red : dm504c.ink, 9.5))
    parts.push(dm504Txt(cx, 172, feeds[i], 9, dm504c.mid, 'middle'))
    parts.push(dm504Txt(cx, 194, roles[i], 9, strokes[i], 'middle', '700'))
  }
  parts.push(dm504Txt(380, 232, 'the census line: A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 — the board Kahn\u2019s algorithm opens on', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 252, 'in-degree counts the UNMET prerequisites — in-degree 0 means ready now, and the queue opens with A and B; each pop spends one arrow', 10.5, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 268, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — Kahn's queue trace: the six removals, the            */
/* in-degrees falling, the order growing — the canonical run            */
/* ------------------------------------------------------------------ */
const dm504F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, "KAHN'S CANONICAL RUN — THE SIX REMOVALS, THE BOARD FALLING (ALPHABETICAL TIE-BREAK)", 12.5, dm504c.ink, 'middle', '700'))
  // column headers
  parts.push(dm504Txt(48, 44, 'STEP', 9.5, dm504c.mid, 'middle', '700'))
  parts.push(dm504Txt(150, 44, 'THE POP', 9.5, dm504c.mid, 'middle', '700'))
  parts.push(dm504Txt(300, 44, 'THE BOARD FALLS', 9.5, dm504c.mid, 'middle', '700'))
  parts.push(dm504Txt(470, 44, 'THE QUEUE', 9.5, dm504c.mid, 'middle', '700'))
  parts.push(dm504Txt(640, 44, 'THE ORDER SO FAR', 9.5, dm504c.mid, 'middle', '700'))
  parts.push(dm504Line(30, 52, 730, 52, dm504c.sep, 2))
  const pops = ['A', 'B', 'C', 'D', 'F', 'E']
  const falls = [
    'C: 2 → 1',
    'C: 1 → 0 · F: 1 → 0',
    'D: 1 → 0',
    'E: 2 → 1',
    'E: 1 → 0',
    'the board is clear',
  ]
  const queues = ['[B]', '[C, F]', '[D, F]', '[F]', '[E]', '[ ]']
  const orders = ['A', 'A B', 'A B C', 'A B C D', 'A B C D F', 'A B C D F E ✓']
  const ties = ['tie: A, B → A', '', 'tie: C, F → C', 'tie: D, F → D', '', 'done']
  const popCols = [dm504c.teal, dm504c.teal, dm504c.green, dm504c.amber, dm504c.green, dm504c.red]
  for (let i = 0; i < 6; i++) {
    const y = 74 + i * 36
    parts.push(dm504Badge(48, y, `${i + 1}`, dm504c.panel, dm504c.green, dm504c.ink, 9))
    parts.push(`<circle cx="150" cy="${y}" r="13" fill="${dm504c.paper}" stroke="${popCols[i]}" stroke-width="2.4"/>`)
    parts.push(dm504Txt(150, y + 4.5, pops[i], 12, dm504c.ink, 'middle', '700'))
    parts.push(dm504Txt(205, y + 4, falls[i], 10.5, dm504c.ink, 'start'))
    parts.push(dm504Rect(432, y - 12, 76, 24, 6, dm504c.panel, 1, dm504c.teal, 1.6))
    parts.push(dm504Txt(470, y + 4, queues[i], 10.5, dm504c.tealInk, 'middle', '700'))
    parts.push(dm504Txt(536, y + 4, orders[i], 10.5, i === 5 ? dm504c.green : dm504c.ink, 'start', i === 5 ? '700' : '600'))
    if (ties[i]) parts.push(dm504Halo(726, y + 3, ties[i], 8, dm504c.amber, 'end', '700'))
  }
  // the cost census banner
  parts.push(dm504Rect(90, 296, 580, 40, 9, dm504c.panel, 0.95, dm504c.orange, 2.2))
  parts.push(dm504Txt(380, 313, 'THE COST CENSUS: six removals + six edge scans = 6 + 6 = 12 unit visits — Kahn\u2019s law, O(V + E)', 11, dm504c.orange, 'middle', '700'))
  parts.push(dm504Txt(380, 331, 'each pop scans only its own out-edges: B\u2019s pop spends B→C and B→F, and no other edge is touched', 10, dm504c.ink, 'middle'))
  return dm504Svg(760, 350, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the seven orders ladder: all seven linear           */
/* extensions listed, the two branches, the freedom priced             */
/* ------------------------------------------------------------------ */
const dm504F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE SEVEN ORDERS — THE REGISTER\u2019S LINEAR-EXTENSION LADDER', 12.5, dm504c.ink, 'middle', '700'))
  const orders = [
    ['A', 'B', 'C', 'D', 'F', 'E'],
    ['A', 'B', 'C', 'F', 'D', 'E'],
    ['A', 'B', 'F', 'C', 'D', 'E'],
    ['B', 'A', 'C', 'D', 'F', 'E'],
    ['B', 'A', 'C', 'F', 'D', 'E'],
    ['B', 'A', 'F', 'C', 'D', 'E'],
    ['B', 'F', 'A', 'C', 'D', 'E'],
  ]
  const tags = [
    'the canonical run',
    'F floats before D',
    'F floats before C',
    'B leads, A follows',
    'the B-A mirror of 2',
    'the B-A mirror of 3',
    'the lone B-F-A line',
  ]
  // branch panels
  parts.push(dm504Rect(30, 34, 700, 104, 10, dm504c.panel, 0.6, dm504c.teal, 2))
  parts.push(dm504Txt(52, 52, 'THE A-FIRST BRANCH — 3 ORDERS', 10, dm504c.tealInk, 'start', '700'))
  parts.push(dm504Rect(30, 146, 700, 126, 10, dm504c.panel2, 0.6, dm504c.amber, 2))
  parts.push(dm504Txt(52, 164, 'THE B-FIRST BRANCH — 4 ORDERS', 10, dm504c.amber, 'start', '700'))
  for (let i = 0; i < 7; i++) {
    const y = 74 + i * 24 + (i >= 3 ? 44 : 0)
    parts.push(dm504Txt(44, y + 4, `${i + 1}.`, 10, dm504c.mid, 'middle', '700'))
    for (let j = 0; j < 6; j++) {
      const x = 76 + j * 34
      const isF = orders[i][j] === 'F'
      const first = j === 0
      const col = first ? (orders[i][0] === 'A' ? dm504c.teal : dm504c.amber) : isF ? dm504c.orange : orders[i][j] === 'E' ? dm504c.red : dm504c.green
      parts.push(dm504Rect(x, y - 10, 28, 20, 5, dm504c.white, 1, col, 1.8))
      parts.push(dm504Txt(x + 14, y + 4, orders[i][j], 10.5, dm504c.ink, 'middle', '700'))
    }
    parts.push(dm504Txt(300, y + 4, tags[i], 9.5, dm504c.mid, 'start'))
    if (i === 0 || i === 3) parts.push(dm504Halo(76 + 3 * 34 - 3, y - 14, 'the fork lives here — A or B first', 8.5, dm504c.mid, 'start', '700'))
  }
  parts.push(dm504Txt(380, 292, 'the chain forces 1 order · the register pins exactly 7 · the antichain frees all 720 = 6!', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 312, 'the multiplicity is the freedom: every incomparable pair is a choice — the count is the partial order priced', 10.5, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 328, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the cycle wall: the 3-cycle A→B→C→A, every          */
/* in-degree 1, the queue starting empty, no order                     */
/* ------------------------------------------------------------------ */
const dm504F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE CYCLE WALL — A→B→C→A, AND THE MACHINE THAT CANNOT START', 12.5, dm504c.ink, 'middle', '700'))
  // left panel — the cycle
  parts.push(dm504Rect(30, 38, 320, 232, 10, dm504c.panel2, 0.7, dm504c.red, 2.4))
  parts.push(dm504Txt(190, 60, 'THE 3-CYCLE', 11.5, dm504c.red, 'middle', '700'))
  const node = (x: number, y: number, s: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="22" fill="${dm504c.paper}" stroke="${dm504c.red}" stroke-width="2.6"/>`)
    parts.push(dm504Txt(x, y + 5, s, 14, dm504c.ink, 'middle', '700'))
  }
  const edge = (x1: number, y1: number, x2: number, y2: number, lbl: string, lx: number, ly: number): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 25 * ux, y1 + 25 * uy, x2 - 27 * ux, y2 - 27 * uy, dm504c.red, 2.6))
    parts.push(dm504Halo(lx, ly, lbl, 9, dm504c.red, 'middle', '700'))
  }
  edge(150, 96, 95, 208, 'A→B', 100, 148)
  edge(95, 208, 250, 208, 'B→C', 172, 232)
  edge(250, 208, 150, 96, 'C→A', 232, 148)
  node(150, 96, 'A')
  node(95, 208, 'B')
  node(250, 208, 'C')
  parts.push(dm504Txt(120, 132, 'in: 1', 9, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(78, 246, 'in: 1', 9, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(272, 246, 'in: 1', 9, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(190, 258, 'every course is entered — nothing is ready', 10, dm504c.red, 'middle', '700'))
  // right panel — the verdict
  parts.push(dm504Rect(370, 38, 360, 232, 10, dm504c.white, 0.9, dm504c.teal, 2))
  parts.push(dm504Txt(550, 62, 'THE MACHINE\u2019S VERDICT', 11.5, dm504c.tealInk, 'middle', '700'))
  parts.push(dm504Txt(550, 92, 'the census: A: 1, B: 1, C: 1', 12, dm504c.red, 'middle', '700'))
  parts.push(dm504Rect(450, 108, 200, 44, 8, dm504c.panel, 1, dm504c.red, 2))
  parts.push(dm504Txt(550, 135, 'the queue starts EMPTY', 11.5, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(550, 172, 'emitted 0 of 3 — the loop never runs', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Rect(390, 188, 320, 36, 8, dm504c.panel2, 1, dm504c.red, 2.4))
  parts.push(dm504Txt(550, 211, 'NO TOPOLOGICAL ORDER EXISTS', 12, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(550, 246, 'not \u201cthe machine failed\u201d — the register is unorderable', 10, dm504c.tealInk, 'middle'))
  // bottom lines
  parts.push(dm504Txt(380, 292, 'any listing would need A before B before C before A — seats cannot fall all the way around a circle', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 312, 'Kahn\u2019s doubles as the detector: emitted &lt; V means a cycle remains — the wall is a certificate, not a crash', 10.5, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 328, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the bridge: a DAG's reachability relation is the    */
/* transitive closure of 5.1 — a partial order, drawn as a grid         */
/* ------------------------------------------------------------------ */
const dm504F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE BRIDGE — THE DAG AS A PARTIAL ORDER, READ BY REACHABILITY', 12.5, dm504c.ink, 'middle', '700'))
  // left — the register mini
  parts.push(dm504Txt(170, 46, 'THE REGISTER (THE EDGES)', 10, dm504c.tealInk, 'middle', '700'))
  const mn = (x: number, y: number, s: string, col: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="15" fill="${dm504c.paper}" stroke="${col}" stroke-width="2.2"/>`)
    parts.push(dm504Txt(x, y + 4, s, 11, dm504c.ink, 'middle', '700'))
  }
  const me = (x1: number, y1: number, x2: number, y2: number, col: string): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 17 * ux, y1 + 17 * uy, x2 - 19 * ux, y2 - 19 * uy, col, 1.8))
  }
  me(80, 96, 180, 84, dm504c.teal)
  me(80, 200, 180, 84, dm504c.teal)
  me(180, 84, 275, 84, dm504c.green)
  me(275, 84, 275, 180, dm504c.amber)
  me(80, 200, 180, 212, dm504c.green)
  me(180, 212, 275, 180, dm504c.amber)
  mn(80, 96, 'A', dm504c.teal)
  mn(80, 200, 'B', dm504c.teal)
  mn(180, 84, 'C', dm504c.green)
  mn(180, 212, 'F', dm504c.green)
  mn(275, 84, 'D', dm504c.amber)
  mn(275, 180, 'E', dm504c.red)
  parts.push(dm504Txt(170, 250, 'the edges — the precedence', 9.5, dm504c.mid, 'middle'))
  // the middle arrow
  parts.push(dm504Arrow(310, 150, 356, 150, dm504c.amber, 2.6))
  parts.push(dm504Halo(333, 138, 'closure', 9, dm504c.amber, 'middle', '700'))
  parts.push(dm504Txt(333, 172, '5.1\u2019s machine', 9, dm504c.amber, 'middle', '700'))
  // right — the reachability grid
  const lets = ['A', 'B', 'C', 'D', 'E', 'F']
  const strict: Set<string> = new Set(['AC', 'AD', 'AE', 'BC', 'BD', 'BE', 'BF', 'CD', 'CE', 'DE', 'FE'])
  const gx = 388, gy = 66, cell = 27
  parts.push(dm504Txt(gx + 3 * cell, 50, 'THE REACHABILITY RELATION (THE PAIRS)', 10, dm504c.ink, 'middle', '700'))
  for (let j = 0; j < 6; j++) parts.push(dm504Txt(gx + j * cell + cell / 2, gy - 6, lets[j], 9.5, dm504c.tealInk, 'middle', '700'))
  for (let i = 0; i < 6; i++) {
    parts.push(dm504Txt(gx - 8, gy + i * cell + cell / 2 + 3, lets[i], 9.5, dm504c.tealInk, 'end', '700'))
    for (let j = 0; j < 6; j++) {
      const isDiag = i === j
      const isStrict = strict.has(`${lets[i]}${lets[j]}`)
      if (isDiag) parts.push(dm504Rect(gx + j * cell, gy + i * cell, cell - 2, cell - 2, 3, dm504c.faint, 1, dm504c.teal, 1.2))
      else if (isStrict) parts.push(dm504Rect(gx + j * cell, gy + i * cell, cell - 2, cell - 2, 3, dm504c.green, 0.9, dm504c.green, 1.2))
      else parts.push(dm504Rect(gx + j * cell, gy + i * cell, cell - 2, cell - 2, 3, dm504c.white, 1, dm504c.sep, 0.8))
      if (isDiag) parts.push(dm504Txt(gx + j * cell + cell / 2, gy + i * cell + cell / 2 + 3, '\u2713', 9.5, dm504c.tealInk, 'middle', '700'))
      if (isStrict) parts.push(dm504Txt(gx + j * cell + cell / 2, gy + i * cell + cell / 2 + 3, '\u2192', 10, dm504c.white, 'middle', '700'))
    }
  }
  // legend
  parts.push(dm504Rect(576, 66, 16, 16, 3, dm504c.faint, 1, dm504c.teal, 1.2))
  parts.push(dm504Txt(600, 78, 'the diagonal —', 9, dm504c.ink, 'start'))
  parts.push(dm504Txt(600, 91, 'reflexive (the empty path)', 9, dm504c.mid, 'start'))
  parts.push(dm504Rect(576, 104, 16, 16, 3, dm504c.green, 0.9, dm504c.green, 1.2))
  parts.push(dm504Txt(600, 116, 'the strict pairs —', 9, dm504c.ink, 'start'))
  parts.push(dm504Txt(600, 129, 'A reaches 3, B reaches 4,', 9, dm504c.mid, 'start'))
  parts.push(dm504Txt(600, 142, 'C reaches 2, D and F reach 1', 9, dm504c.mid, 'start'))
  parts.push(dm504Txt(600, 168, '6 + 11 = 17 pairs:', 10, dm504c.ink, 'start', '700'))
  parts.push(dm504Txt(600, 183, 'the transitive closure', 9.5, dm504c.mid, 'start'))
  parts.push(dm504Txt(600, 196, 'of the edge set', 9.5, dm504c.mid, 'start'))
  parts.push(dm504Txt(600, 220, 'a partial order,', 10, dm504c.green, 'start', '700'))
  parts.push(dm504Txt(600, 234, 'closed under', 10, dm504c.green, 'start', '700'))
  parts.push(dm504Txt(600, 248, 'transitivity', 10, dm504c.green, 'start', '700'))
  // bottom audit
  parts.push(dm504Txt(380, 290, 'reflexive \u2713 the empty path · antisymmetric \u2713 a two-way path would be a directed cycle · transitive \u2713 concatenate the walks', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 310, 'every topological order is a linear extension of THIS relation — and this lesson\u2019s seven orders are its seven listings', 10.5, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 326, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the scheduler machine: prerequisites in at the      */
/* left, Kahn's machine in the middle, the order + the plan out        */
/* ------------------------------------------------------------------ */
const dm504F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE SCHEDULER MACHINE — PREREQUISITES IN, THE ORDER AND THE PLAN OUT', 12.5, dm504c.ink, 'middle', '700'))
  // panel 1 — the prerequisites
  parts.push(dm504Rect(30, 40, 216, 202, 10, dm504c.panel, 0.6, dm504c.teal, 2))
  parts.push(dm504Txt(138, 62, 'THE PREREQUISITES', 10.5, dm504c.tealInk, 'middle', '700'))
  const mn = (x: number, y: number, s: string, col: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="13" fill="${dm504c.paper}" stroke="${col}" stroke-width="2.2"/>`)
    parts.push(dm504Txt(x, y + 4, s, 10, dm504c.ink, 'middle', '700'))
  }
  const me = (x1: number, y1: number, x2: number, y2: number, col: string): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 15 * ux, y1 + 15 * uy, x2 - 17 * ux, y2 - 17 * uy, col, 1.7))
  }
  me(72, 106, 140, 96, dm504c.teal)
  me(72, 186, 140, 96, dm504c.teal)
  me(140, 96, 204, 96, dm504c.green)
  me(204, 96, 204, 180, dm504c.amber)
  me(72, 186, 140, 198, dm504c.green)
  me(140, 198, 204, 180, dm504c.amber)
  mn(72, 106, 'A', dm504c.teal)
  mn(72, 186, 'B', dm504c.teal)
  mn(140, 96, 'C', dm504c.green)
  mn(140, 198, 'F', dm504c.green)
  mn(204, 96, 'D', dm504c.amber)
  mn(204, 180, 'E', dm504c.red)
  parts.push(dm504Txt(138, 228, 'the register — six rules, one board', 9, dm504c.mid, 'middle'))
  // the machine arrow
  parts.push(dm504Arrow(250, 140, 282, 140, dm504c.amber, 2.6))
  parts.push(dm504Halo(266, 128, 'Kahn\u2019s', 9, dm504c.amber, 'middle', '700'))
  // panel 2 — the machine
  parts.push(dm504Rect(288, 40, 186, 202, 10, dm504c.panel, 0.75, dm504c.green, 2))
  parts.push(dm504Txt(381, 62, 'THE MACHINE', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(381, 88, 'the board: A:0 B:0 C:2 D:1 E:2 F:1', 9, dm504c.ink, 'middle'))
  parts.push(dm504Txt(381, 110, 'the queue opens [A, B]', 9, dm504c.ink, 'middle'))
  parts.push(dm504Txt(381, 132, 'pop \u2192 append \u2192 spend the arrows', 9, dm504c.ink, 'middle'))
  parts.push(dm504Badge(381, 158, '12 unit visits \u2014 O(V + E)', dm504c.white, dm504c.green, dm504c.ink, 8.5))
  parts.push(dm504Txt(381, 184, 'every pop legal, by the invariant', 9, dm504c.tealInk, 'middle'))
  parts.push(dm504Txt(381, 206, 'the tie-break picks among the 7', 9, dm504c.tealInk, 'middle'))
  parts.push(dm504Txt(381, 226, 'a stall names a cycle', 9, dm504c.red, 'middle', '700'))
  // the plan arrow
  parts.push(dm504Arrow(478, 140, 510, 140, dm504c.amber, 2.6))
  parts.push(dm504Halo(494, 128, 'out', 9, dm504c.amber, 'middle', '700'))
  // panel 3 — the plan
  parts.push(dm504Rect(516, 40, 214, 202, 10, dm504c.panel2, 0.75, dm504c.orange, 2))
  parts.push(dm504Txt(623, 62, 'THE PLAN', 10.5, dm504c.orange, 'middle', '700'))
  parts.push(dm504Txt(623, 82, 'the serial order \u2014 one worker:', 9, dm504c.ink, 'middle'))
  const plan = ['A', 'B', 'C', 'D', 'F', 'E']
  for (let j = 0; j < 6; j++) {
    const x = 536 + j * 29
    parts.push(dm504Rect(x, 92, 25, 20, 5, dm504c.white, 1, j === 5 ? dm504c.red : dm504c.green, 1.7))
    parts.push(dm504Txt(x + 12.5, 106, plan[j], 9.5, dm504c.ink, 'middle', '700'))
  }
  parts.push(dm504Txt(623, 136, 'the term plan \u2014 the layers:', 9, dm504c.ink, 'middle', '700'))
  const terms = ['Term 1 \u2014 A, B (the sources)', 'Term 2 \u2014 C, F (layer 1)', 'Term 3 \u2014 D (layer 2)', 'Term 4 \u2014 E (the sink)']
  terms.forEach((t, i) => parts.push(dm504Txt(623, 158 + i * 20, t, 9, dm504c.ink, 'middle')))
  // bottom captions
  parts.push(dm504Txt(380, 266, 'the build system compiles A before C \u00b7 the scheduler runs the ready tasks first \u00b7 the spreadsheet recalculates in dependency order', 10, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 286, 'the serial order serves one worker; the term plan serves as many as the terms can hold \u2014 one machine, two outputs, both honest to every edge', 10, dm504c.tealInk, 'middle'))
  parts.push(dm504Txt(380, 306, 'by book: Algorithms owns the build systems \u00b7 Operating Systems the schedulers \u00b7 Data Structures the lists and queues the machine runs on', 10, dm504c.ink, 'middle'))
  return dm504Svg(760, 322, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the chapter synthesis map: 5.1 → 5.2 → 5.3 →        */
/* 5.4, the four stations with their witnesses, and ch.6 ahead        */
/* ------------------------------------------------------------------ */
const dm504F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'THE CHAPTER IN ONE MAP — THE GRAMMAR, THE PARTITIONS, THE LATTICES, THE SEQUENCES', 12, dm504c.ink, 'middle', '700'))
  const stations: Array<[string, string, string, string, string, string[]]> = [
    ['STATION 5.1', 'Properties and Closures', 'THE GRAMMAR', dm504c.teal, dm504c.panel, [
      'R = {(1,1),(2,2),(3,3),(1,2),(2,3)}',
      'reflexive \u2713 antisymmetric \u2713',
      'NOT symmetric \u00b7 NOT transitive',
      'closures: +(1,3) \u00b7 +(2,1),(3,2)',
      'divisibility {1,2,3,6} \u2014 9 pairs',
      'zero-one matrices \u00b7 digraphs',
      'Warshall \u2014 the CS shelf',
    ]],
    ['STATION 5.2', 'Equivalence, Partitions', 'THE PARTITIONS', dm504c.green, dm504c.panel, [
      'mod 3 on {0..11}: three classes',
      '{0,3,6,9} \u00b7 {1,4,7,10} \u00b7 {2,5,8,11}',
      '[7] = {1, 4, 7, 10}',
      'Bell(3) = 5 \u00b7 Bell(4) = 15',
      '1/2 ~ 2/4 ~ 3/6 \u2014 one rational',
      'the classes: disjoint, exhaustive',
      'the quotient \u2014 three classes',
    ]],
    ['STATION 5.3', 'Partial Orderings, Hasse', 'THE LATTICES', dm504c.amber, dm504c.panel, [
      'lub(2, 3) = 6 \u00b7 glb(2, 3) = 1',
      'the powerset of {a,b,c} \u2014 8 elements',
      'chain \u2205 \u2282 {a} \u2282 {a,b} \u2282 {a,b,c}',
      'antichain 3 \u00b7 Sperner C(4,2) = 6',
      '2 and 3 incomparable \u2014 PARTIAL',
      '{a} \u2228 {b} = {a,b} \u00b7 {a} \u2227 {b} = \u2205',
      'Hasse diagrams \u2014 level by level',
    ]],
    ['STATION 5.4', 'Topological Sorting', 'THE SEQUENCES', dm504c.red, dm504c.panel2, [
      'the register \u2014 6 courses, 6 edges',
      'A: 0, B: 0, C: 2, D: 1, E: 2, F: 1',
      'Kahn\u2019s run: A, B, C, D, F, E',
      'O(V + E) \u2014 6 + 6 = 12 unit visits',
      'exactly 7 valid orders \u2014 the ladder',
      'the 3-cycle wall \u2014 no order exists',
      'reachability \u2014 a partial order',
    ]],
  ]
  stations.forEach(([num, name, role, col, fill, lines], i) => {
    const x = 26 + i * 186
    parts.push(dm504Rect(x, 40, 164, 216, 10, fill, 0.75, col, 2.2))
    parts.push(dm504Txt(x + 82, 62, num, 10.5, col, 'middle', '700'))
    parts.push(dm504Txt(x + 82, 80, name, 8.5, dm504c.ink, 'middle', '700'))
    parts.push(dm504Badge(x + 82, 104, role, dm504c.white, col, col, 8.5))
    lines.forEach((s, j) => parts.push(dm504Txt(x + 82, 132 + j * 18, s, 8, dm504c.ink, 'middle')))
  })
  const links = ['splits', 'ranks', 'runs']
  for (let i = 0; i < 3; i++) {
    const gx = 190 + i * 186
    parts.push(dm504Arrow(gx + 2, 152, gx + 18, 152, dm504c.orange, 2.4))
    parts.push(dm504Halo(gx + 10, 138, links[i], 8, dm504c.orange, 'middle', '700'))
  }
  // the book-ahead banner
  parts.push(dm504Rect(26, 272, 722, 176, 10, dm504c.panel2, 0.7, dm504c.orange, 2.2))
  parts.push(dm504Txt(380, 296, 'THE BOOK AHEAD \u2014 CHAPTER 6: GRAPHS, THE DAG\u2019S BIG SIBLING', 12, dm504c.orange, 'middle', '700'))
  parts.push(dm504Txt(213, 322, 'vertices, edges \u2014 the vocabulary of connection;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(213, 342, 'connectivity; Euler and Hamilton;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(213, 362, 'shortest paths \u2014 Dijkstra met; planarity;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(213, 382, 'coloring \u2014 the chromatic number;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(213, 402, 'direction removed, the structure kept', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Line(430, 312, 430, 424, dm504c.faint, 1.6))
  parts.push(dm504Txt(575, 322, 'THE SHELF, by book:', 9.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(575, 342, 'Algorithms \u2014 the build systems,', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(575, 362, 'the DAG schedulers;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(575, 382, 'Operating Systems \u2014 the schedulers,', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(575, 402, 'the ready queue;', 9.5, dm504c.ink, 'middle'))
  parts.push(dm504Txt(575, 422, 'Data Structures \u2014 the lists, the queue', 9.5, dm504c.ink, 'middle'))
  return dm504Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a Kahn run on a modified register: the          */
/* edge A→B added — the queue opens with a single node                 */
/* ------------------------------------------------------------------ */
const dm504S1 = (): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'S1 \u2014 KAHN\u2019S RUN ON THE MODIFIED REGISTER \u2014 THE EDGE A\u2192B ADDED', 12.5, dm504c.ink, 'middle', '700'))
  // left panel — the register with the new edge
  parts.push(dm504Rect(30, 40, 240, 214, 10, dm504c.panel, 0.7, dm504c.teal, 2))
  const mn = (x: number, y: number, s: string, col: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="14" fill="${dm504c.paper}" stroke="${col}" stroke-width="2.2"/>`)
    parts.push(dm504Txt(x, y + 4, s, 10.5, dm504c.ink, 'middle', '700'))
  }
  const me = (x1: number, y1: number, x2: number, y2: number, col: string): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 16 * ux, y1 + 16 * uy, x2 - 18 * ux, y2 - 18 * uy, col, 1.9))
  }
  me(72, 100, 152, 88, dm504c.teal)
  me(72, 196, 152, 88, dm504c.teal)
  me(152, 88, 226, 88, dm504c.green)
  me(226, 88, 226, 176, dm504c.amber)
  me(72, 196, 152, 204, dm504c.green)
  me(152, 204, 226, 176, dm504c.amber)
  me(72, 100, 72, 196, dm504c.red)
  mn(72, 100, 'A', dm504c.teal)
  mn(72, 196, 'B', dm504c.teal)
  mn(152, 88, 'C', dm504c.green)
  mn(152, 204, 'F', dm504c.green)
  mn(226, 88, 'D', dm504c.amber)
  mn(226, 176, 'E', dm504c.red)
  parts.push(dm504Halo(52, 150, 'A\u2192B \u2014 new', 8.5, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(150, 236, 'seven edges now \u2014 B: 0 \u2192 1', 9.5, dm504c.red, 'middle', '700'))
  // right panel — the trace
  parts.push(dm504Rect(280, 40, 450, 214, 10, dm504c.white, 0.9, dm504c.green, 2))
  parts.push(dm504Txt(505, 62, 'THE TRACE \u2014 THE QUEUE OPENS {A} ALONE', 10.5, dm504c.ink, 'middle', '700'))
  const trace = [
    'pop A \u2014 B: 1 \u2192 0 (enters) \u00b7 C: 2 \u2192 1',
    'pop B \u2014 C: 1 \u2192 0 \u00b7 F: 1 \u2192 0 (both enter)',
    'pop C \u2014 D: 1 \u2192 0 (enters)',
    'pop D \u2014 E: 2 \u2192 1',
    'pop F \u2014 E: 1 \u2192 0 (enters)',
    'pop E \u2014 the board is clear \u2192 A, B, C, D, F, E \u2713',
  ]
  trace.forEach((t, i) => parts.push(dm504Txt(505, 88 + i * 24, t, 10, i === 5 ? dm504c.green : dm504c.ink, 'middle', i === 5 ? '700' : '600')))
  parts.push(dm504Txt(505, 236, 'the same canonical order \u2014 now FORCED at the opening', 9.5, dm504c.tealInk, 'middle'))
  // bottom
  parts.push(dm504Txt(380, 276, 'the opening fork is gone: A must lead, B must follow (C and F both wait on B), and only the tail {C, D, F} keeps its freedom', 10, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 296, 'the order census falls 7 \u2192 3 \u2014 A B C D F E, A B C F D E, A B F C D E; the visit census runs 6 + 7 = 13, the same law on seven edges', 10, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 310,
    'Solution figure: Kahn\u2019s run on the modified register with the edge A to B added \u2014 the queue opens with A alone, the run is A B C D F E, the order census falls to three',
    'Left panel: the register drawn with the six original edges plus the new red edge A to B entering B, with the census note B zero to one. Right panel: the six-step trace \u2014 pop A while B falls to zero and enters and C falls to one; pop B while C and F fall to zero and enter; pop C, D falls to zero; pop D, E falls to one; pop F, E falls to zero and enters; pop E, the board clear, the order A B C D F E. Bottom lines: the opening fork is gone, the order census falls from seven to three, and the visit census runs six plus seven equals thirteen.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a cycle detected: the edge E→B added, the        */
/* ring B→C→D→E→B closed, the queue stalls after A                     */
/* ------------------------------------------------------------------ */
const dm504S2 = (): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'S2 \u2014 THE CYCLE DETECTED \u2014 THE EDGE E\u2192B ADDED, THE QUEUE STALLS', 12.5, dm504c.ink, 'middle', '700'))
  // left panel — the modified register with the ring
  parts.push(dm504Rect(30, 36, 340, 262, 10, dm504c.panel2, 0.6, dm504c.red, 2.2))
  parts.push(dm504Txt(200, 54, 'THE MODIFIED REGISTER \u2014 E\u2192B IN RED', 10, dm504c.red, 'middle', '700'))
  const mn = (x: number, y: number, s: string, col: string): void => {
    parts.push(`<circle cx="${x}" cy="${y}" r="14" fill="${dm504c.paper}" stroke="${col}" stroke-width="2.2"/>`)
    parts.push(dm504Txt(x, y + 4, s, 10.5, dm504c.ink, 'middle', '700'))
  }
  const me = (x1: number, y1: number, x2: number, y2: number, col: string, w = 2): void => {
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len
    parts.push(dm504Arrow(x1 + 16 * ux, y1 + 16 * uy, x2 - 18 * ux, y2 - 18 * uy, col, w))
  }
  me(75, 78, 158, 88, dm504c.teal)
  me(75, 150, 158, 92, dm504c.orange)
  me(172, 96, 258, 144, dm504c.orange)
  me(255, 160, 185, 205, dm504c.orange)
  me(155, 210, 90, 162, dm504c.red, 2.6)
  parts.push(dm504Smooth([[76, 165], [104, 252], [142, 270], [156, 272]], dm504c.green, 2))
  me(170, 260, 170, 232, dm504c.green)
  mn(75, 68, 'A', dm504c.teal)
  mn(75, 150, 'B', dm504c.orange)
  mn(170, 85, 'C', dm504c.green)
  mn(270, 152, 'D', dm504c.amber)
  mn(170, 218, 'E', dm504c.red)
  mn(170, 275, 'F', dm504c.green)
  parts.push(dm504Halo(240, 246, 'the ring: B\u2192C\u2192D\u2192E\u2192B', 9, dm504c.red, 'middle', '700'))
  // right panel — the trace
  parts.push(dm504Rect(390, 36, 340, 262, 10, dm504c.white, 0.9, dm504c.teal, 2))
  parts.push(dm504Txt(560, 60, 'THE TRACE \u2014 AND THE STALL', 10.5, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(560, 88, 'the census: B: 0 \u2192 1 (the new edge enters B)', 10, dm504c.ink, 'middle'))
  parts.push(dm504Txt(560, 112, 'the queue opens {A} \u2014 A is the only source', 10, dm504c.ink, 'middle'))
  parts.push(dm504Txt(560, 136, 'pop A: C falls 2 \u2192 1 \u2014 nothing reaches 0', 10, dm504c.ink, 'middle'))
  parts.push(dm504Txt(560, 162, 'the queue EMPTIES \u2014 emitted 1 of 6', 10.5, dm504c.red, 'middle', '700'))
  parts.push(dm504Rect(410, 178, 300, 34, 8, dm504c.panel2, 1, dm504c.red, 2.4))
  parts.push(dm504Txt(560, 200, 'A CYCLE REMAINS \u2014 NO ORDER', 11.5, dm504c.red, 'middle', '700'))
  parts.push(dm504Txt(560, 230, 'the ring: B\u2192C\u2192D\u2192E\u2192B \u2014 E\u2192B closes it', 10, dm504c.ink, 'middle'))
  parts.push(dm504Txt(560, 252, 'F waits on B \u2014 stuck with the ring', 10, dm504c.ink, 'middle'))
  parts.push(dm504Txt(560, 278, 'not a crash \u2014 a certificate', 9.5, dm504c.tealInk, 'middle'))
  // bottom
  parts.push(dm504Txt(380, 318, 'Kahn\u2019s is the detector: emitted &lt; V means a cycle remains \u2014 the machine that finds orders also certifies their absence', 10.5, dm504c.ink, 'middle', '700'))
  return dm504Svg(760, 334,
    'Solution figure: the cycle detected \u2014 the edge E to B added closes the ring B C D E B, the queue stalls after popping A, and no order exists',
    'Left panel: the register drawn with the new red edge E to B closing the orange ring B to C, C to D, D to E, E to B; A sits above feeding C; F hangs below the ring on a green curve from B and feeds E; a red label names the ring. Right panel: the trace \u2014 the census B zero to one, the queue opening with A alone, A\u2019s pop dropping C from two to one, the queue emptying with one of six emitted, a red banner reading a cycle remains, no order, the ring named, F stuck, and the note that the stall is a certificate, not a crash. The bottom line states the detector law.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — an order counted: the edge A→F added —          */
/* 7 − 1 = 6, the one killed order struck through                      */
/* ------------------------------------------------------------------ */
const dm504S3 = (): string => {
  const parts: string[] = []
  parts.push(dm504Txt(380, 18, 'S3 \u2014 THE ORDER COUNTED \u2014 THE EDGE A\u2192F ADDED: 7 \u2212 1 = 6', 12.5, dm504c.ink, 'middle', '700'))
  // the fork root
  parts.push(dm504Badge(380, 54, 'the fork: A or B first', dm504c.panel, dm504c.ink, dm504c.ink, 9.5))
  parts.push(dm504Smooth([[380, 66], [300, 70], [240, 76], [212, 82]], dm504c.teal, 2.2))
  parts.push(dm504Smooth([[380, 66], [460, 70], [520, 76], [548, 82]], dm504c.amber, 2.2))
  // A-first panel
  parts.push(dm504Rect(40, 86, 340, 100, 10, dm504c.panel, 0.65, dm504c.teal, 2))
  parts.push(dm504Txt(210, 104, 'A-FIRST \u2014 3 ORDERS, ALL LEGAL', 9.5, dm504c.tealInk, 'middle', '700'))
  const aRows = [['A', 'B', 'C', 'D', 'F', 'E'], ['A', 'B', 'C', 'F', 'D', 'E'], ['A', 'B', 'F', 'C', 'D', 'E']]
  aRows.forEach((row, i) => {
    const y = 122 + i * 22
    row.forEach((c, j) => {
      const x = 76 + j * 32
      parts.push(dm504Rect(x, y - 10, 26, 18, 5, dm504c.white, 1, c === 'F' ? dm504c.orange : c === 'E' ? dm504c.red : dm504c.green, 1.6))
      parts.push(dm504Txt(x + 13, y + 3.5, c, 9, dm504c.ink, 'middle', '700'))
    })
    parts.push(dm504Txt(288, y + 3.5, ['C-D-F tail', 'F floats mid', 'F floats early'][i], 8.5, dm504c.mid, 'start'))
  })
  // B-first panel
  parts.push(dm504Rect(380, 86, 340, 128, 10, dm504c.panel2, 0.65, dm504c.amber, 2))
  parts.push(dm504Txt(550, 104, 'B-FIRST \u2014 4 CANDIDATES, 3 SURVIVE', 9.5, dm504c.amber, 'middle', '700'))
  const bRows = [['B', 'A', 'C', 'D', 'F', 'E'], ['B', 'A', 'C', 'F', 'D', 'E'], ['B', 'A', 'F', 'C', 'D', 'E']]
  bRows.forEach((row, i) => {
    const y = 122 + i * 22
    row.forEach((c, j) => {
      const x = 416 + j * 32
      parts.push(dm504Rect(x, y - 10, 26, 18, 5, dm504c.white, 1, c === 'F' ? dm504c.orange : c === 'E' ? dm504c.red : dm504c.green, 1.6))
      parts.push(dm504Txt(x + 13, y + 3.5, c, 9, dm504c.ink, 'middle', '700'))
    })
    parts.push(dm504Txt(628, y + 3.5, ['legal', 'legal', 'legal'][i], 8.5, dm504c.green, 'start', '700'))
  })
  // the killed order
  const kRow = ['B', 'F', 'A', 'C', 'D', 'E']
  const ky = 194
  kRow.forEach((c, j) => {
    const x = 416 + j * 32
    parts.push(dm504Rect(x, ky - 10, 26, 18, 5, dm504c.panel, 0.5, dm504c.red, 1.4))
    parts.push(dm504Txt(x + 13, ky + 3.5, c, 9, dm504c.red, 'middle', '700'))
  })
  parts.push(dm504Line(412, ky, 610, ky, dm504c.red, 2.6))
  parts.push(dm504Txt(628, ky + 3.5, 'killed', 8.5, dm504c.red, 'start', '700'))
  parts.push(dm504Txt(550, 212, 'F(2) before A(3) \u2014 A\u2192F broken', 8.5, dm504c.red, 'middle', '700'))
  // verdict banner
  parts.push(dm504Rect(90, 228, 580, 36, 9, dm504c.panel, 0.95, dm504c.orange, 2.2))
  parts.push(dm504Txt(380, 251, '6 valid orders \u2014 every survivor seats A before F; an added edge only deletes', 11, dm504c.orange, 'middle', '700'))
  // bottom
  parts.push(dm504Txt(380, 286, 'counting by the ladder is honest bookkeeping: audit each of the seven against the new law A\u2192F \u2014 six pass, one fails', 10, dm504c.ink, 'middle', '700'))
  parts.push(dm504Txt(380, 306, 'the subset DP agrees: the recount from the empty set returns 6 \u2014 engine-checked, as every number in this lesson is', 10, dm504c.tealInk, 'middle'))
  return dm504Svg(760, 322,
    'Solution figure: the order counted \u2014 with the edge A to F added, the fork tree shows three legal A-first orders, three legal B-first orders, and one killed order B F A C D E struck through, for a total of six',
    'A fork badge reading the fork A or B first sits at top centre, with smooth teal and amber branches down to two panels. The teal A-first panel lists three chip sequences, A B C D F E, A B C F D E, A B F C D E, each tagged with its F position and marked legal. The amber B-first panel lists B A C D F E, B A C F D E, B A F C D E, each marked legal, and below them the struck-through sequence B F A C D E with a red line through it, tagged killed, with the note F second before A third breaks A to F. An orange banner totals six valid orders, every survivor seating A before F, an added edge only deletes. Bottom lines note the audit of the seven against the new law and the DP recount.',
    parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 5.4 — the chapter synthesis close        */
/* ------------------------------------------------------------------ */
export const lessonDm504: Lesson = {
  id: 'dm-topological-sorting',
  number: '5.4',
  title: 'Topological Sorting: Order for the Algorithm',
  concepts: [
    'the DAG',
    "Kahn's algorithm",
    'the in-degree census',
    'linear extensions',
    'cycle detection',
    'the precedence relation',
  ],
  objectives: [
    'Define the directed acyclic graph and the topological order, and compute the in-degree census of the course register A→C, B→C, C→D, D→E, B→F, F→E — A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 — naming the sources and the sink.',
    "Run Kahn's algorithm on the register step by step — the queue of in-degree-0 courses, the alphabetical tie-break — producing the canonical order A, B, C, D, F, E, and audit its cost as O(V + E): 6 + 6 = 12 unit visits.",
    "Count the register's linear extensions — exactly 7, engine-pinned — by the fork analysis and the subset DP, and read the multiplicity as the partial order's freedom between the chain's single order and the antichain's 720.",
    "Detect cycles by Kahn's stall — the 3-cycle A→B→C→A has every in-degree 1, the queue starts empty, and no order exists — and state the equivalence: a topological order exists exactly when the digraph is a DAG.",
    "Prove the bridge in both directions — a DAG's reachability relation is a partial order closed under transitivity, the transitive closure of 5.1 — and show every topological order is a linear extension of that relation.",
    'Read the chapter off one page — 5.1 the grammar, 5.2 the partitions, 5.3 the lattices, 5.4 the sequences, each with its engine-pinned witnesses — and name what each station carries into chapter 6, the graphs.',
  ],
  prerequisites: ['dm-partial-orderings-and-hasse-diagrams'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter closes with a machine                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A chapter that opened with grammar closes with a machine. Lesson 5.1, Properties and Closures, built the grammar — the four laws a relation may obey, the closure machine that buys the missing ones, and the two representations, zero-one matrices and digraphs, that store the pairs. Lesson 5.2, Equivalence Relations and Partitions, built the partitions — the residue classes of congruence mod 3, the Bell census 5 and 15, and the fraction relation that makes one rational out of many fractions. Lesson 5.3, Partial Orderings and Hasse Diagrams, built the rankings — divisibility on {1, 2, 3, 6} with lub(2, 3) = 6 and glb(2, 3) = 1, the powerset lattice, Sperner\u2019s antichain C(4,2) = 6, and the Hasse diagrams that draw a partial order level by level. This lesson builds the chapter\u2019s fourth register: the SEQUENCES. A partial order ranks its elements partially; a registrar, a compiler and a scheduler each need something stricter — a LIST, one course or one task per line, that no edge of the partial order may contradict. The question is old and practical: given the precedence, produce the plan.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the problem stated: the partial order that needs a linear respect, the directed acyclic graph defined, and the course register introduced — six courses, six edges, the exact ground every machine below runs on. Second, Kahn\u2019s algorithm: the queue of in-degree-0 nodes, the canonical run A, B, C, D, F, E worked step by step with the in-degrees falling, and the cost census O(V + E) — 6 + 6 = 12 unit visits, each edge scanned exactly once. Third, the seven orders: the linear-extension census, all seven listed, the subset DP that counts them, and the multiplicity read as the partial order\u2019s freedom between the chain\u2019s 1 and the antichain\u2019s 720. Fourth, the cycle wall: the 3-cycle A→B→C→A, where every in-degree is 1, the queue starts empty, and NO order exists — and Kahn\u2019s doubling as the cycle detector. Fifth, the bridge: the DAG\u2019s reachability relation is a partial order closed under transitivity — 5.1\u2019s transitive closure, 5.3\u2019s Hasse picture — and every topological order is a linear extension of it. Sixth, the chapter in one page: the synthesis census that reads 5.1, 5.2, 5.3 and 5.4 off a single card, and the book\u2019s map re-issued, with chapter 6\u2019s graphs at the door.',
    },
    /* -------------------------------------------------------------- */
    /* 1. FROM ORDER TO SEQUENCE                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Order to Sequence' },
    {
      kind: 'para',
      text: 'The chapter\u2019s story has run on relations, and this final station begins with a bureaucratic scene every student knows. The registrar holds six courses — call them A, B, C, D, E, F — and six prerequisite rules: A→C, B→C, C→D, D→E, B→F, F→E. The arrow reads \u201cbefore\u201d: A→C says course A must come before course C; D→E says D before E; B→F and F→E say B before F before E. A student asks for a single list — one course per term, six terms, no doubling back — that breaks no rule. That list, if it exists, is the deliverable of this lesson: a SEQUENCING of a partial order, one line per element, every edge respected. Lesson 5.3 drew partial orders as Hasse diagrams and ranked their levels; the registrar\u2019s question is the forced next step — not \u201cis this pair comparable?\u201d but \u201cline them ALL up, in some order that the whole diagram allows\u201d. The mathematics says yes, such a list always exists for a finite partial order. The engineering question — and the reason this lesson is titled for the algorithm — is how a machine finds it, how fast, and what happens when the rules themselves are broken.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Directed acyclic graph (DAG)',
      text: 'A directed graph (digraph) is a set V of vertices with a set E of ordered pairs, the edges $u \\to v$ — each arrow leaving one vertex and entering another. The graph is ACYCLIC when no directed cycle exists: there is no sequence $v_1 \\to v_2 \\to \\cdots \\to v_k \\to v_1$ following arrows head to tail. Thus a DAG is a digraph whose arrows always point \u201cforward\u201d in some consistent sense — the formal object underneath every precedence system, from course prerequisites to build dependencies. The register of this lesson is a DAG on six vertices and six edges; section four exhibits, for contrast, the smallest digraph that is NOT one.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Topological order (topological sort)',
      text: 'A topological order of a digraph $G = (V, E)$ is a linear ordering of all the vertices such that for every directed edge $u \\to v$, the vertex $u$ appears somewhere before the vertex $v$ in the listing. Thus the listing is a total arrangement that RESPECTS every arrow — the arrow\u2019s tail never lands after its head. An equivalent phrasing: a sequence $v_1, v_2, \\ldots, v_n$ with $i < j$ whenever an edge $v_i \\to v_j$ exists. The census question of this chapter now has its algorithmic face: WHICH total orders respect the partial information, HOW MANY are there, and WHICH one should a machine produce first.',
    },
    {
      kind: 'figure',
      caption: 'The course register drawn: six courses A, B, C, D, E, F as ringed nodes, six edges A→C, B→C, C→D, D→E, B→F, F→E as arrows, and the four layers of the longest-path census — layer 0 holds the two sources A and B, layer 1 holds C and F, layer 2 holds D, layer 3 holds E, the unique sink. The arrow is the precedence: A→C reads \u201cbefore\u201d, not \u201cafter\u201d.',
      svg: dm504F1(
        'The course register: six nodes in four layers joined by six directed edges A to C, B to C, C to D, D to E, B to F, F to E',
        'Six circular nodes carry the letters A through F. Layer bands run vertically: layer 0 on the left holds A and B, the sources; layer 1 holds C above and F below; layer 2 holds D; layer 3 on the right holds E, the sink. Teal arrows A to C and B to C enter C; a green arrow C to D runs to layer 2; amber arrows D to E and F to E converge on E; a green arrow B to F runs to F. Each edge is labelled with its pair. Captions state that the arrow is the precedence and that layers count the longest path from a source.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the drawing before any machine touches it. Two courses have no arrows entering — A and B, the SOURCES, the courses a student may take first. One course has no arrows leaving — E, the SINK, the course everything (transitively) funnels into: D and F both point at it, C points at D, and B points at F. The register sorts itself into four layers by longest path from a source: A and B in layer 0, C and F in layer 1, D in layer 2, E in layer 3. And the picture should look familiar, because 5.3 drew exactly this shape: levelled, no arrow crossing a level downward, nothing redundant drawn. Check the redundancy honestly — no edge of the six is implied by a longer route (A reaches D only through C; B reaches E only through C or through F), so the register is its own transitive reduction: it IS a Hasse diagram, drawn left-to-right with arrowheads added. That is the bridge to this station\u2019s deepest claim, arriving in section five: a DAG is a partial order in work clothes, and its Hasse picture is the drawing you are looking at.',
    },
    {
      kind: 'para',
      text: 'The machine that is coming does not read the drawing, though — it reads a BOARD: the in-degree census, one number per course. The in-degree of a course is the count of arrows ENTERING it — the number of unmet prerequisites, the number of rules that must be satisfied before the course may open. Run the census by hand on the register: C is entered by A→C and B→C, so C carries 2; E is entered by D→E and F→E, so E carries 2; D is entered once, by C→D; F is entered once, by B→F; A and B are entered by nothing. The census line reads A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 — six numbers, the board Kahn\u2019s algorithm will open on, and the first pinned register of this lesson. Figure F2 draws the six panels.',
    },
    {
      kind: 'figure',
      caption: 'The in-degree census, panel by panel: A with no arrows in (in-degree 0, a source), B with none (0, a source), C entered from A and B (2), D entered from C (1), E entered from D and F (2 — the sink, drawn warm), F entered from B (1). The census line A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 is the board the algorithm opens on; in-degree counts the unmet prerequisites.',
      svg: dm504F2(
        'The in-degree census in six panels: the arrows into each course counted — A zero, B zero, C two, D one, E two, F one',
        'Six panels, one per course. Each panel shows the course as a ringed letter, the entering arrows drawn from their source labels, a white badge with the in-degree, the feeder note, and the role: A and B are sources with dashed no-arrows-in notes; C is entered from A and B; D from C; E from D and F and is marked the sink; F from B. Bottom lines give the census A zero, B zero, C two, D one, E two, F one, and the reading that in-degree zero means ready now.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The in-degree, the source, and the sink',
      text: 'The in-degree of a vertex $v$ is the number of edges entering it: $\\mathrm{indeg}(v) = |\\{u : (u, v) \\in E\\}|$; dually, the out-degree counts the edges leaving. A vertex of in-degree 0 is a SOURCE — nothing precedes it, it is ready immediately; a vertex of out-degree 0 is a SINK — nothing follows it. Thus on the register A and B are the two sources, E is the unique sink, and the census line A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 is exactly the sorted statement of \u201chow many rules gate each course\u201d — the board every scheduler in this lesson is run on.',
    },
    {
      kind: 'table',
      caption: 'The in-degree census of the course register — the board Kahn\u2019s algorithm opens on. Read the rows: the sources A and B are ready at the start, the interior courses wait on their feeders, and the sink E waits on everything upstream of it. The right column names the role each course plays in every run below.',
      head: ['the course', 'the arrows in', 'the in-degree', 'the role'],
      rows: [
        ['A', 'none', '0', 'a source — ready at the start'],
        ['B', 'none', '0', 'a source — ready at the start'],
        ['C', 'A→C, B→C', '2', 'interior — waits on both sources'],
        ['D', 'C→D', '1', 'interior — waits on C'],
        ['E', 'D→E, F→E', '2', 'the sink — waits on D and F, precedes nothing'],
        ['F', 'B→F', '1', 'interior — waits on B'],
      ],
    },
    {
      kind: 'example',
      title: 'Two transcripts at the registrar\u2019s window — one accepted, one rejected',
      steps: [
        'Take the first transcript, B, A, F, C, D, E, and number the seats: B(1), A(2), F(3), C(4), D(5), E(6).',
        'Check all six edges: A→C — seat 2 before 4 ✓; B→C — 1 before 4 ✓; C→D — 4 before 5 ✓; D→E — 5 before 6 ✓; B→F — 1 before 3 ✓; F→E — 3 before 6 ✓. Six for six — a valid topological order.',
        'Take the second, A, B, C, E, D, F: seats A(1), B(2), C(3), E(4), D(5), F(6).',
        'Check: A→C ✓, B→C ✓, C→D — 3 before 5 ✓, D→E — 5 before 4 ✗. The edge D→E is broken: E is seated before its own prerequisite D. And F→E — 6 before 4 ✗ as well.',
        'Conclude: the first transcript graduates — it is the sixth seat of the seven-order ladder of section three; the second is rejected — E arrived too early, seated before both D and F.',
      ],
      answer: 'B, A, F, C, D, E is valid — all six edges respected; A, B, C, E, D, F is invalid — both D→E and F→E broken, E seated fourth while D sits fifth and F sixth.',
    },
    {
      kind: 'para',
      text: 'Notice what the example proved on the way past: the valid listing is not unique. B, A, F, C, D, E passed the audit, and so will several others — the engine that pinned this chapter\u2019s numbers counted them before this prose was written, and the count is exactly SEVEN. Seven legal transcripts, one register. That multiplicity is not a defect of the method; it is the partial order\u2019s own freedom showing through — every incomparable pair is a choice the registrar may make either way. Section three counts the seven and names what the count means. But first, the machine: given the register, produce one valid order, quickly, every time. The machine is Kahn\u2019s algorithm, and it is four lines of pseudocode deep.',
    },

    /* -------------------------------------------------------------- */
    /* 2. KAHN'S ALGORITHM                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: "Kahn's Algorithm" },
    {
      kind: 'para',
      text: 'The idea is almost embarrassingly simple, which is why it survives in every build system and scheduler in the industry: a course with no unmet prerequisites can be taken NOW. Formalize \u201cno unmet prerequisites\u201d as in-degree 0, keep a queue of such ready courses, and repeat: take one ready course, list it, and cross its arrows off the board — each crossing-out drops a neighbour\u2019s in-degree by one, and any neighbour that falls to 0 becomes ready and joins the queue. When the queue runs dry, either every course is listed (a valid topological order, by construction) or some courses remain stuck (a cycle — section four\u2019s wall). The method is due to A. B. Kahn, published in 1962 for sorting large networks, and it has been the standard machine ever since — the CS shelf\u2019s Algorithms book teaches it as the gateway to graph algorithms, and Data Structures stores it on adjacency lists with a plain queue. Here is the whole machine, in the pseudocode dialect 2.1 fixed for this book.',
    },
    {
      kind: 'algorithm',
      title: "Kahn's algorithm — the topological sorting machine (1962)",
      lines: [
        { code: 'GIVEN a digraph G = (V, E) stored as adjacency lists', note: 'the register: V = {A, B, C, D, E, F}, E = {A→C, B→C, C→D, D→E, B→F, F→E}' },
        { code: 'CENSUS the board: compute indeg(v) for every v', note: 'one pass over the lists — the register reads A: 0, B: 0, C: 2, D: 1, E: 2, F: 1' },
        { code: 'QUEUE every v with indeg(v) = 0 — the ready courses', note: 'the register opens with A and B, the two sources' },
        { code: 'WHILE the queue is nonempty:', note: 'on the register the loop body runs exactly six times' },
        { code: '  POP u — the tie-break chooses among equals — and append u to the order', note: 'alphabetical tie-break: A before B at the opening fork' },
        { code: '  FOR each edge u→v leaving u: decrement indeg(v)', note: 'each edge is scanned exactly once — at its tail\u2019s removal' },
        { code: '    IF indeg(v) = 0 THEN enqueue v — v is now ready', note: 'C enters only at B\u2019s removal, falling 2 → 1 → 0' },
        { code: 'RETURN the order if its length is V; ELSE a cycle remains', note: 'emitted fewer than V is the cycle detector — the wall of section four' },
      ],
      note: 'Twelve unit visits on the register — six removals plus six edge scans, the O(V + E) law priced below. The tie-break is free choice among ready nodes: it picks WHICH valid order comes out, never WHETHER the order is valid.',
    },
    {
      kind: 'para',
      text: 'Run it on the register, step by step, with the alphabetical tie-break — when the queue holds several ready courses, pop the alphabetically first. The board opens at the census: A: 0, B: 0, C: 2, D: 1, E: 2, F: 1. The queue opens with the two sources, A and B. FIRST POP: A. Scan A\u2019s one out-edge A→C; the board\u2019s C falls 2 → 1 — C is closer but not ready; the queue holds [B]; the order so far is A. SECOND POP: B. Scan B\u2019s two out-edges: B→C takes C from 1 to 0, and C enters the queue; B→F takes F from 1 to 0, and F enters too. The queue reads [C, F]; the order is A, B. THIRD POP: the tie-break compares C and F and pops C. Scan C→D; D falls 1 → 0 and enters; the queue reads [D, F]. FOURTH POP: the tie-break compares D and F and pops D. Scan D→E; E falls 2 → 1 — not ready, since F is still outstanding; the queue holds [F]. FIFTH POP: F. Scan F→E; E falls 1 → 0 and enters; the queue holds [E]. SIXTH POP: E — the sink, whose scan finds no out-edges, the board is clear, and the loop ends. The canonical order: A, B, C, D, F, E. Figure F3 draws the six removals with the board falling beside them.',
    },
    {
      kind: 'figure',
      caption: 'Kahn\u2019s queue trace on the register — the six removals in order: pop A (C falls 2→1), pop B (C falls 1→0 and enters; F falls 1→0 and enters), pop C (D falls 1→0), pop D (E falls 2→1), pop F (E falls 1→0), pop E (the board clear). The queue column shows the ready set at each step; the order column grows A, B, C, D, F, E — the canonical run; the tie-break notes mark the three forks. The banner prices the run: six removals plus six edge scans = 6 + 6 = 12 unit visits.',
      svg: dm504F3(
        "Kahn's canonical run traced in six steps: each pop, the in-degree falls, the queue changes, and the order grows to A B C D F E",
        'A table of six rows under column headers step, the pop, the board falls, the queue, the order so far. Row one pops A while C falls from two to one, the queue holding B. Row two pops B while C falls to zero and F falls to zero, the queue holding C and F. Row three pops C, D falls to zero, the queue holds D and F. Row four pops D, E falls from two to one, the queue holds F. Row five pops F, E falls to zero, the queue holds E. Row six pops E and the board is clear, the order reading A B C D F E with a check mark. Tie-break notes mark the three forks where the alphabetical rule chose. A banner totals twelve unit visits, six removals plus six edge scans, the O of V plus E law.',
      ),
    },
    {
      kind: 'para',
      text: 'Why is the output always legal? The invariant, stated once: a course enters the queue only when its in-degree hits 0, that is, only when every one of its predecessors has already been popped — so when the course itself is popped and appended, every arrow into it points backward in the listing, from an earlier seat to this one. By induction along the listing, EVERY edge is respected: the tail was always removed before the head. The machine cannot produce an invalid order, whatever the tie-break does — freedom at the forks, never freedom at the edges. The same invariant explains the completeness half of section four\u2019s theorem: in a DAG the queue never stalls before V courses are listed, because a nonempty DAG (or any nonempty remainder) always contains a source — the claim the cycle wall will test to destruction.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: "Kahn's law — the cost census",
      text: 'With the digraph stored as adjacency lists, Kahn\u2019s algorithm runs in $O(V + E)$: the census pass costs one visit per node and one per edge; each vertex is enqueued at most once (in-degrees only fall, and 0 is reached at most once); and each edge $u \\to v$ is scanned exactly once — when its tail $u$ is popped. Thus the main loop performs exactly $V$ removals plus $E$ edge scans. On the register: $6 + 6 = 12$ unit visits. The initialization census repeats the same $V + E$ reading, so the whole machine is $2(V + E)$ unit visits — linear in the size of the graph, and proved in full at the L6 rung of the exercises.',
    },
    {
      kind: 'para',
      text: 'Price the law against the alternatives, the way 2.1 priced the linear search against the tournament. The register\u2019s census runs 6 + 6 = 12 unit visits — the honest count, removals plus scans. A lazier storage changes the law: keep the digraph as a zero-one MATRIX (the representation 5.1 catalogued) and finding u\u2019s out-edges means scanning a whole row, V reads per pop, V pops — $V^2 = 36$ visits on six courses, and the gap only grows: a build system with ten thousand modules pays a hundred million matrix reads against Kahn\u2019s hundred thousand list visits. This is why Data Structures owns the adjacency list as the DAG\u2019s native costume, and why 2.2\u2019s Big-O census matters: $O(V + E)$ is the linear rung for sparse graphs, $O(V^2)$ the quadratic rung that same input wears under matrix storage — the same problem, two costumes, two laws.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Kahn, 1962 — the sort that schedules the world',
      text: 'Arthur B. Kahn published \u201cTopological Sorting of Large Networks\u201d in the Communications of the ACM in 1962, while the computers of the day were already drowning in dependent jobs. The paper\u2019s contribution is exactly the machine above: count the arrows in, queue the ready, spend the arrows as you go. Its descendants are everywhere a dependency lives — the build system that compiles a module only after its includes (the make utility\u2019s whole architecture is Kahn\u2019s queue wearing a config file); the Operating Systems scheduler that runs a task when its inputs are ready; the spreadsheet that recalculates a cell only after the cells it references. Each of those systems is a register, a board and a queue — and each keeps the same silent vigil at section four\u2019s wall: a dependency cycle is a build that never finishes, a task that never starts, a cell that cannot be priced.',
    },
    {
      kind: 'para',
      text: 'Watch the machine at work in its native costumes \u2014 one picture, three systems. The prerequisites enter at the left: the register, the board it opens on. Kahn\u2019s machine sits in the middle: the census, the queue, the pops, the arrows spent, twelve unit visits, the invariant standing guard at every step. The plan exits at the right in TWO forms, and the distinction matters to every real system: the SERIAL order \u2014 one worker, one course at a time, A, B, C, D, F, E \u2014 and the TERM plan, the layer census read as a parallel schedule: {A, B} in the first term, {C, F} in the second, {D} in the third, {E} in the fourth. The build system wants the serial order (compile one module at a time); the registrar with four teaching slots wants the term plan. One machine, two outputs, both honest to every edge \u2014 and both, always, one stall away from the wall.',
    },
    {
      kind: 'figure',
      caption: 'The scheduler machine: the register\u2019s six edges enter at the left; Kahn\u2019s machine runs in the middle \u2014 the board A: 0, B: 0, C: 2, D: 1, E: 2, F: 1, the queue opening [A, B], pop \u2192 append \u2192 spend the arrows, 12 unit visits at O(V + E), every pop legal by the invariant; the plan exits at the right as the serial order A, B, C, D, F, E for one worker and as the term plan \u2014 Term 1 {A, B}, Term 2 {C, F}, Term 3 {D}, Term 4 {E} \u2014 for as many parallel workers as the terms can hold.',
      svg: dm504F7(
        'The scheduler machine: prerequisites in, Kahn\u2019s machine in the middle, the serial order and the term plan out',
        'Three panels joined by amber arrows. The left teal panel holds the register drawn small \u2014 six ringed courses and six arrows. The middle green panel holds the machine: the in-degree board, the queue opening with A and B, the pop-append-spend loop, a badge reading twelve unit visits at O of V plus E, the invariant note, the tie-break note, and the stall note. The right orange panel holds the plan: six chips reading A B C D F E for the serial order, and the term plan \u2014 term one A and B, term two C and F, term three D, term four E. Bottom captions name the build system, the scheduler and the spreadsheet, the two outputs, and the shelf by book.',
      ),
    },
    {
      kind: 'para',
      text: 'One honesty remains before the counting section: the canonical run is a CHOICE. At the opening fork the queue held A and B, and the alphabetical tie-break popped A; a reverse-alphabetical tie-break would pop B first and walk the register to a different legal order — B, F, A, C, D, E, which the audit of section one\u2019s example style will confirm edge by edge. The tie-break never decides legality — the invariant owns that — it only decides WHICH of the legal orders the machine hands back. So the natural next question is the registrar\u2019s: how many legal orders ARE there? The engine\u2019s answer, pinned before this lesson was written: exactly seven. The next section earns that number twice — once by the fork analysis, once by the counting machine.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE SEVEN ORDERS                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Seven Orders' },
    {
      kind: 'para',
      text: 'The registrar\u2019s census question: how many legal transcripts does the register admit? The engine answered before this prose was written \u2014 the linear-extension count of the register is exactly SEVEN \u2014 and a lesson that teaches the counting must earn the number, not quote it. Two derivations follow. The first is a hand analysis, three moves long, that a student can run in an exam hall. The second is the dynamic-programming machine the engine itself ran \u2014 the same recurrence, tabulated over subsets \u2014 which generalizes to any partial order on any ground set. Both land on 7, and both explain WHY 7: the count is the register\u2019s freedom, priced \u2014 two sources at the opening fork, one floating course in the tail, and the sink pinned to the last seat.',
    },
    {
      kind: 'derivation',
      title: 'The seven orders, derived \u2014 the register\u2019s linear-extension census',
      statement: 'Count the valid topological orders of the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E \u2014 the engine\u2019s answer is 7; here is the hand derivation that earns it.',
      steps: [
        {
          label: 'Pin the tail',
          formula: 'E \\text{ sits last in every valid order}',
          explanation: 'E is entered by D\u2192E and F\u2192E; D is entered by C\u2192D; C is entered by A and B; F is entered by B. Walking backward from E visits every other course first \u2014 so all five must precede it, and the count reduces to the five courses {A, B, C, D, F} under the four constraints A\u2009<\u2009C, B\u2009<\u2009C, C\u2009<\u2009D, B\u2009<\u2009F, with E appended at the end.',
        },
        {
          label: 'Split on the opening seat',
          formula: '\\min = \\{A, B\\}',
          explanation: 'Only A and B have no predecessors among the five \u2014 every valid order opens A-first or B-first. This single fork is the whole count: the two branches never meet again, and every order belongs to exactly one.',
        },
        {
          label: 'The A-first branch',
          formula: 'A \\text{ first} \\;\\Rightarrow\\; B \\text{ second} \\;\\Rightarrow\\; 3 \\text{ tails}',
          explanation: 'After A, the only minimal course is B (both C and F wait on B). After A, B, the residue {C, D, F} carries only the constraint C\u2009<\u2009D \u2014 F floats \u2014 giving three tails: C D F, C F D, F C D. Three orders: A B C D F E, A B C F D E, A B F C D E.',
        },
        {
          label: 'The B-first branch',
          formula: 'B \\text{ first} \\;\\Rightarrow\\; A \\text{ or } F; \\quad 3 + 1 = 4',
          explanation: 'After B the minimal courses are A and F. Take A: the residue {C, D, F} gives the same three tails as before. Take F: A must follow (C still waits on A), then C, then D \u2014 exactly one order, B F A C D E. Four orders: B A C D F E, B A C F D E, B A F C D E, B F A C D E.',
        },
        {
          label: 'Add the branches',
          formula: '3 + 4 = 7',
          explanation: 'The A-first family carries 3, the B-first family 4 \u2014 exactly 7 valid orders, the number the engine\u2019s subset DP returned before this prose existed. The DP agrees branch for branch: its memo table is this analysis, tabulated.',
        },
      ],
      result: 'Exactly 7 valid topological orders \u2014 A B C D F E, A B C F D E, A B F C D E, B A C D F E, B A C F D E, B A F C D E, B F A C D E \u2014 the register\u2019s freedom, engine-counted and hand-earned.',
    },
    {
      kind: 'figure',
      caption: 'The seven orders ladder, all seven linear extensions listed under their two branches: the A-first branch holds three orders (A B C D F E \u2014 the canonical run \u2014 A B C F D E, A B F C D E) and the B-first branch holds four (B A C D F E, B A C F D E, B A F C D E, and the lone B F A C D E). The floating course F \u2014 ringed warm \u2014 marks each order\u2019s free choice; E closes every line. The freedom census: a chain would force 1, the antichain frees 720, the register pins exactly 7.',
      svg: dm504F4(
        'The seven orders ladder: all seven linear extensions of the register listed in two branches \u2014 three A-first orders and four B-first orders',
        'Two panelled branches. The teal A-first branch lists three orders as chip sequences: A B C D F E, A B C F D E, A B F C D E, each tagged \u2014 the canonical run, F floats before D, F floats before C. The amber B-first branch lists four: B A C D F E, B A C F D E, B A F C D E, B F A C D E, tagged with the B-A mirrors and the lone B-F-A line. The first chip of each order is coloured by its branch, the F chip ringed warm, E red. Bottom lines give the freedom census: a chain forces one order, the antichain frees seven hundred twenty, the register pins exactly seven.',
      ),
    },
    {
      kind: 'para',
      text: 'The second derivation is the machine the engine ran, and it is worth meeting in its own right because it is the general counter. Define $f(S)$ as the number of ways to complete a listing once the set $S$ of courses has already been seated: if $S$ is everything, the completion count is 1 (nothing left to choose); otherwise sum $f$ over every AVAILABLE course \u2014 a course not yet seated whose predecessors all sit in $S$ \u2014 because the next seat may be filled by any of them and the rest of the listing is counted by the subproblem. The recurrence tabulates the fork analysis over the $2^6 = 64$ subsets of {A, B, C, D, E, F}, and it returns $f(\\varnothing) = 7$: seven empty-board choices, exactly the ladder of Figure F4. This is 5.3\u2019s linear-extension count wearing computational clothes \u2014 the number $e(P)$ the lattices chapter could define but not yet compute.',
    },
    {
      kind: 'equation',
      latex: 'f(S) \\;=\\; \\sum_{v \\,\\in\\, \\mathrm{avail}(S)} f\\!\\left(S \\cup \\{v\\}\\right), \\qquad f(V) = 1, \\qquad f(\\varnothing) = 7',
      note: 'The subset DP: $\\mathrm{avail}(S)$ is the set of unseated courses whose predecessors all sit in $S$ \u2014 exactly Kahn\u2019s queue, snapshot at state $S$. On the register the DP returns 7 from the empty set; the memo table holds one entry per subset, $2^6 = 64$ boards in all.',
    },
    {
      kind: 'para',
      text: 'Price the two machines against each other, the way 2.2 priced the census classes. FINDING one order is cheap: Kahn\u2019s runs $O(V + E)$ \u2014 on the register, 12 unit visits and one legal transcript out the door. COUNTING all the orders is dear: the subset DP visits up to $2^V$ boards and branches within each \u2014 on the register, 64 boards; on a twenty-course register, over a million; on a real curriculum, astronomically more. The gap is honest and permanent \u2014 the general counting problem is known to be far harder than the finding problem (a census the literature prices as #P-complete, the counting cousin of NP-complete). The practitioner\u2019s conclusion: a build system needs only one order, so it pays the linear census; the exam grader who asks HOW MANY orders exists to make you run the fork analysis by hand \u2014 and the exercises below run it at every level.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The multiplicity is the partial order\u2019s freedom',
      text: 'Count the linear extensions and you have priced how PARTIAL the order is. A chain \u2014 every pair comparable, 5.3\u2019s total order \u2014 admits exactly 1 listing: no freedom at all. An antichain on six elements \u2014 no pair comparable \u2014 admits all $6! = 720$ listings: total freedom. The register sits between: exactly 7. Thus the count $e(P)$ is a dial from comparability to independence \u2014 and the seven is no accident of arithmetic but the two-fork shape of the register\u2019s own Hasse diagram: two sources, one floating course, one pinned sink. When an exam adds an edge to a register, the count can only FALL (an added constraint deletes orders, never adds them) \u2014 the L4\u2013L5 ladder below drills exactly that census.',
    },

    /* -------------------------------------------------------------- */
    /* 4. THE CYCLE WALL                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Cycle Wall' },
    {
      kind: 'para',
      text: 'Everything above leaned on a quiet assumption \u2014 that the rules are consistent, that no course is (transitively) its own prerequisite. Break it, and the wall appears. Take three courses and three edges: A\u2192B, B\u2192C, C\u2192A \u2014 the 3-cycle. Run the census: A is entered by C\u2192A, B is entered by A\u2192B, C is entered by B\u2192C \u2014 every in-degree is 1, and no course is ready. Kahn\u2019s queue starts EMPTY: the while-loop never executes, the emitted list holds 0 of 3 courses, and the machine halts with its honest verdict \u2014 no topological order exists. Figure F5 draws the wall: on the left the cycle, each node entered exactly once; on the right, the empty queue and the verdict.',
    },
    {
      kind: 'figure',
      caption: 'The cycle wall: the 3-cycle A\u2192B\u2192C\u2192A on the left, every course entered exactly once (the census A: 1, B: 1, C: 1, ringed in red); on the right, the machine\u2019s verdict \u2014 the queue starts EMPTY, the loop never runs, emitted 0 of 3, and no topological order exists. Any listing would need A before B before C before A \u2014 seats cannot fall all the way around a circle. Kahn\u2019s doubles as the detector: fewer emitted than V means a cycle remains.',
      svg: dm504F5(
        'The cycle wall: the three-cycle A to B to C back to A, every in-degree one, the queue starting empty, no topological order',
        'Left panel: a red triangle of three ringed nodes A, B, C joined by red arrows A to B, B to C, C to A, each node badged in one, with the note that every course is entered and nothing is ready. Right panel, the machine\u2019s verdict: the census line A one, B one, C one; an amber queue box reading the queue starts empty; the line emitted zero of three, the loop never runs; a red banner reading no topological order exists, with the note that the register is unorderable rather than the machine failing. Bottom lines state the around-the-circle impossibility and the detector reading.',
      ),
    },
    {
      kind: 'para',
      text: 'The wall is not a quirk of the machine \u2014 no listing exists for ANY method to find, and the reason is worth saying slowly, because it is the L6 proof in miniature. Suppose a listing of {A, B, C} existed, and read the edges against it: A\u2192B forces A\u2019s seat before B\u2019s; B\u2192C forces B\u2019s before C\u2019s; C\u2192A forces C\u2019s before A\u2019s. Chaining the three: A before B before C before A \u2014 the first course would have to sit strictly before itself, which no linear order allows. The contradiction needs no algorithm, only the definition of a listing; the cycle wall is the pigeonhole of order itself (the 4.1 instinct, arriving where least expected). One direction of the chapter\u2019s closing theorem is already on the table: a digraph with a directed cycle admits no topological order.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The order\u2013DAG equivalence (the chapter\u2019s closing law)',
      text: 'A finite digraph admits a topological order IF AND ONLY IF it is a DAG. The two directions: (\u21d0 is impossible) \u2014 a cycle forces seats to increase all the way around a closed loop, as the 3-cycle just showed; (\u21d2 is constructive) \u2014 every finite DAG has a source (walk backward from any node: the walk cannot stop at entered nodes forever without revisiting one, and a revisit is a cycle), so remove a source, prepend it to the order of the smaller DAG that remains, and induct. Thus Kahn\u2019s algorithm is not one way to find an order \u2014 it is the equivalence made executable, one source at a time. Both directions are proved in full at the L6 rung of the exercises.',
    },
    {
      kind: 'para',
      text: 'Cycle detection BY Kahn\u2019s, stated as a procedure: run the machine; if the emitted list is shorter than V, the unemitted remainder contains a directed cycle \u2014 and the machine has not crashed, it has CERTIFIED. Run the detector on a register with the edge E\u2192B added (a seventh rule \u2014 the registrar\u2019s classic mistake): the census reads B: 1 now, the queue opens with A alone, A\u2019s pop drops C from 2 to 1, and the queue empties \u2014 emitted 1 of 6, five courses stuck. Name the culprit: the new edge E\u2192B closes the spine B\u2192C\u2192D\u2192E into the 4-cycle B\u2192C\u2192D\u2192E\u2192B, with F hanging off B and stuck alongside it. The build system\u2019s \u201ccircular dependency\u201d error, the scheduler\u2019s deadlock report, the spreadsheet\u2019s circular reference warning \u2014 each is this emitted-count check, wearing industry clothes. The exercise ladder runs this exact trace at L4 with its own figure.',
    },
    {
      kind: 'para',
      text: 'And the wall, once named, can be broken \u2014 the practical point of the detector. Delete any ONE edge of the 3-cycle and orderability returns: delete A\u2192B and the chain C\u2192A\u2192B remains, admitting the single order C, A, B; delete B\u2192C and the chain A\u2192B\u2192C admits A, B, C; delete C\u2192A and the chain \u2014 wait, delete C\u2192A and the edges A\u2192B, B\u2192C remain: the chain A\u2192B\u2192C again admits A, B, C. Careful bookkeeping matters even here: delete A\u2192B and the survivors are B\u2192C, C\u2192A \u2014 the chain B\u2192C\u2192A, whose one order is B, C, A. Every single deletion leaves a 3-chain, and a chain admits exactly one listing \u2014 three doors out of the wall, one per edge. The wall was the cycle, nothing else; the exam\u2019s favourite phrasing is the reverse question \u2014 which edge, deleted, restores an order? \u2014 and the answer is always: any edge OF THE CYCLE.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The classic error \u2014 \u201cevery digraph can be sorted\u201d',
      text: 'The false law: \u201csome course must always be ready, so a topological order always exists.\u201d The truth: only ACYCLICITY guarantees a ready course \u2014 the 3-cycle has every in-degree 1 and the queue starts empty. The second classic error follows the first: reading the stall as a machine failure (\u201cthe algorithm crashed\u201d). It did not \u2014 it halted, in finite time, with a certificate: the emitted count, shorter than V, NAMES the cycle\u2019s existence. The honest exam phrasings: \u201cwhich addition makes the register unorderable?\u201d (any edge closing a directed loop \u2014 E\u2192B on our register); \u201chow does Kahn\u2019s detect the cycle?\u201d (the queue stalls before V removals); \u201cwhich deletion restores orderability?\u201d (any edge of the cycle).',
    },
    {
      kind: 'para',
      text: 'One question remains, and it is the chapter\u2019s own closing move: WHAT IS A DAG, structurally? The answer is the bridge back to 5.1 and 5.3 in one line: a DAG is a partial order in work clothes. Define the reachability relation on the register\u2019s courses \u2014 u R v exactly when a directed path runs from u to v (including the empty path, so every course reaches itself). This is 5.1\u2019s transitive closure of the edge set, computed on the digraph representation 5.1 catalogued: the six edges close into the pairs their paths can walk. Audit it against the property census: REFLEXIVE \u2014 the empty path (the diagonal pairs); ANTISYMMETRIC \u2014 a path u\u2026v together with a path v\u2026u would assemble a directed cycle, which the DAG forbids; TRANSITIVE \u2014 concatenate the walks. Three laws, all paid \u2014 reachability is a partial order, closed under transitivity by its own construction. Figure F6 draws the bridge as a grid.',
    },
    {
      kind: 'figure',
      caption: 'The bridge: on the left, the register\u2019s six edges; through the middle, 5.1\u2019s closure machine; on the right, the reachability relation as a 6 \u00d7 6 grid \u2014 the diagonal pairs (reflexive, the empty path) tinted teal, the eleven strict pairs A\u2192C, A\u2192D, A\u2192E, B\u2192C, B\u2192D, B\u2192E, B\u2192F, C\u2192D, C\u2192E, D\u2192E, F\u2192E in green: 6 + 11 = 17 pairs in all, the transitive closure of the edge set. The audit line: reflexive \u2713 the empty path \u00b7 antisymmetric \u2713 a two-way path would be a directed cycle \u00b7 transitive \u2713 concatenate the walks \u2014 a partial order, closed under transitivity.',
      svg: dm504F6(
        'The bridge: the register\u2019s edges closed by 5.1\u2019s transitive closure into the reachability relation \u2014 a 6 by 6 grid with the reflexive diagonal and eleven strict pairs',
        'Left: the register drawn small, six ringed courses and six arrows, labelled the edges, the precedence. An amber arrow labelled closure, 5.1\u2019s machine, leads right. Right: a six-by-six grid with row and column heads A through F; the diagonal cells tinted teal with check marks for the reflexive pairs; eleven green cells marked with arrows for the strict reachability pairs \u2014 A reaches C, D, E; B reaches C, D, E, F; C reaches D, E; D reaches E; F reaches E. A legend counts six plus eleven equals seventeen pairs and names the relation a partial order closed under transitivity. The bottom audit line lists the three properties with their reasons.',
      ),
    },
    {
      kind: 'para',
      text: 'The bridge carries the chapter\u2019s whole arc across in two steps. Step one: the seven orders of section three are exactly the LINEAR EXTENSIONS of this reachability relation \u2014 5.3 defined a linear extension as a total order that respects a partial order, and a listing that respects every edge respects every path (paths are edges concatenated), so topological orders of the register and linear extensions of its reachability are one and the same census: seven. Step two: the register, drawn level by level, is its own transitive reduction \u2014 no edge is implied by a longer path \u2014 so the drawing of Figure F1 IS the Hasse diagram of the partial order it induces, arrowheads included. The two halves of chapter 5\u2019s order world meet here: 5.3 drew the lattices statically, ranked and levelled; 5.4 runs them dynamically, as boards, queues and plans. And the sibling book\u2019s echo: 4.3\u2019s recurrences closed their registers by a characteristic machine; this chapter\u2019s registers close by a queue machine \u2014 two chapters, two machines, the same house shape.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE CHAPTER IN ONE PAGE                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter in One Page' },
    {
      kind: 'para',
      text: 'Walk the chapter once, at reading speed, with every witness named. Lesson 5.1, Properties and Closures, built the GRAMMAR: the pinned relation R = {(1,1), (2,2), (3,3), (1,2), (2,3)} \u2014 reflexive, antisymmetric, NOT symmetric, NOT transitive; the transitive closure adding exactly (1,3); the symmetric closure adding exactly (2,1) and (3,2); the divisibility relation on {1, 2, 3, 6} \u2014 9 pairs, reflexive, antisymmetric, transitive, a partial order already; zero-one matrices and digraphs as the two representations; and Warshall named for the CS shelf. Lesson 5.2, Equivalence Relations and Partitions, built the PARTITIONS: congruence mod 3 on {0..11} with its classes {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11}; the class [7] = {1, 4, 7, 10}; the law [a] = [b] iff a ~ b (7 ~ 1); Bell(3) = 5, Bell(4) = 15; and the fraction relation 1/2 ~ 2/4 ~ 3/6 \u2014 one rational, many fractions. Lesson 5.3, Partial Orderings and Hasse Diagrams, built the LATTICES: divisibility on {1, 2, 3, 6} with lub(2, 3) = 6 and glb(2, 3) = 1; the powerset of {a, b, c} \u2014 8 elements, the chain of length 4, the middle antichain 3; Sperner at n = 4: C(4,2) = 6; 2 and 3 incomparable, the PARTIAL made visible; the joins and meets; the Hasse diagrams. This lesson built the SEQUENCES: the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E; the in-degree census A: 0, B: 0, C: 2, D: 1, E: 2, F: 1; Kahn\u2019s canonical run A, B, C, D, F, E at O(V + E) \u2014 6 + 6 = 12 unit visits; exactly 7 valid orders; the 3-cycle A\u2192B\u2192C\u2192A with no order at all; and the reachability bridge \u2014 a partial order closed under transitivity. The synthesis census reads the four lessons off one card:',
    },
    {
      kind: 'table',
      caption: 'The chapter\u2019s synthesis census \u2014 the required one-page card. Read it by rows: 5.1 built the grammar, 5.2 built the partitions, 5.3 built the lattices, 5.4 built the sequences; read it by columns: every witness was engine-pinned before prose existed, and each station\u2019s machine is the one the next station inherits. The chapter\u2019s shape is the table\u2019s shape: one object \u2014 the relation \u2014 four faces.',
      head: ['the station', 'what it built', 'this chapter\u2019s witnesses', 'what it now carries'],
      rows: [
        ['5.1 \u2014 Properties and Closures', 'the grammar: the laws a relation may keep', 'R = {(1,1),(2,2),(3,3),(1,2),(2,3)} \u2014 reflexive, antisymmetric, NOT symmetric, NOT transitive; the closures (+(1,3); +(2,1),(3,2)); divisibility on {1, 2, 3, 6} \u2014 9 pairs; zero-one matrices and digraphs; Warshall named', 'the property laws every later relation is audited by \u2014 and the closure machine this lesson\u2019s bridge runs'],
        ['5.2 \u2014 Equivalence Relations and Partitions', 'the partitions: the classes that carve the set', 'mod 3 on {0..11}: {0, 3, 6, 9}, {1, 4, 7, 10}, {2, 5, 8, 11}; [7] = {1, 4, 7, 10}; [a] = [b] iff a ~ b (7 ~ 1); Bell(3) = 5, Bell(4) = 15; 1/2 ~ 2/4 ~ 3/6', 'the definition law (reflexive AND symmetric AND transitive) and the quotient set \u2014 the symmetric half of the relation world'],
        ['5.3 \u2014 Partial Orderings and Hasse Diagrams', 'the lattices: the orders that rank', 'divisibility on {1, 2, 3, 6}: lub(2, 3) = 6, glb(2, 3) = 1; the powerset of {a, b, c} \u2014 8 elements, chain of length 4, antichain 3; Sperner C(4,2) = 6; 2 and 3 incomparable; Hasse diagrams', 'the partial orders whose linear extensions this lesson counts \u2014 the Hasse picture the register redraws with arrows'],
        ['5.4 \u2014 Topological Sorting', 'the sequences: the partial orders run as lists', 'the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E; the census A: 0, B: 0, C: 2, D: 1, E: 2, F: 1; Kahn\u2019s A, B, C, D, F, E; O(V + E) \u2014 6 + 6 = 12; exactly 7 orders; the 3-cycle: no order; reachability \u2014 a partial order closed under transitivity', 'the algorithm \u2014 the machine that reads a partial order as a plan \u2014 and the door into chapter 6\u2019s graphs'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The chapter synthesis map: four stations \u2014 5.1 the grammar (the property census, the closures, divisibility\u2019s 9 pairs, Warshall), 5.2 the partitions (the mod-3 classes, the Bell census, the fraction relation), 5.3 the lattices (the lub/glb witnesses, the powerset, Sperner, the incomparables), 5.4 the sequences (the register, the census, Kahn\u2019s run, the seven orders, the wall, the bridge) \u2014 joined by the chapter\u2019s logic: the symmetric half splits, the antisymmetric half ranks, the ranking runs. Beneath, the book ahead: chapter 6, graphs \u2014 the DAG\u2019s big sibling \u2014 and the shelf by book.',
      svg: dm504F8(
        'The chapter in one map: four stations \u2014 the grammar, the partitions, the lattices, the sequences \u2014 joined by splits, ranks, runs arrows, above a book-ahead banner naming chapter 6 graphs and the shelf by book',
        'Four station panels left to right. The teal station 5.1, Properties and Closures, labelled THE GRAMMAR, lists the pinned relation, its properties, the closures, the divisibility census of nine pairs, the two representations, and Warshall. The green station 5.2, Equivalence and Partitions, labelled THE PARTITIONS, lists the mod-3 classes, the class of seven, the Bell numbers, the fraction relation, the partition laws, and the quotient. The amber station 5.3, Partial Orderings and Hasse, labelled THE LATTICES, lists the lub and glb witnesses, the powerset census, the chain, the antichain and Sperner, the incomparable pair, the join and meet, and the Hasse diagrams. The red station 5.4, Topological Sorting, labelled THE SEQUENCES, lists the register, the in-degree census, Kahn\u2019s run, the twelve unit visits, the seven orders, the cycle wall, and the reachability bridge. Orange arrows read splits, ranks, runs. A lower banner names chapter 6 graphs \u2014 vertices, edges, connectivity, Euler and Hamilton, Dijkstra, planarity, coloring \u2014 and the shelf: Algorithms for the build systems, Operating Systems for the schedulers, Data Structures for the lists and queues.',
      ),
    },
    {
      kind: 'para',
      text: 'And the book\u2019s map, re-issued from the chapter\u2019s opening station. CHAPTER 6 takes the book to Graphs: the Mathematics of Connections \u2014 the DAG\u2019s big sibling. The DAG arrives with its direction as given; chapter 6 studies the connection itself: vertices and edges, the vocabulary of graphs; representation and isomorphism (adjacency matrices met again, owned jointly with Linear Algebra); connectivity; the Euler and Hamilton path questions; planarity and coloring; and shortest paths, where Dijkstra\u2019s algorithm is met formally. Every tool of this chapter transfers: the digraph representation of 5.1, the path-walking of this lesson\u2019s reachability, the in-degree census, even the cycle vocabulary \u2014 an Euler circuit is a closed walk, and the K\u00f6nigsberg bridge question is a degree census away. The CS shelf receives the reader by book: Algorithms, for the DAG schedulers and the build systems whose machine this lesson ran, and for the shortest-path family chapter 6 previews; Operating Systems, for the schedulers and the ready queues that are Kahn\u2019s queue wearing a timeslice; Data Structures, for the adjacency lists and the queue implementations every run of this chapter assumed. The reader who has walked all four stations can now audit a relation\u2019s laws, partition by equivalence, rank by a partial order, and RUN the ranking as a plan \u2014 four skills, one book, chapter five complete.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chapter\u2019s creed \u2014 one object, four faces',
      text: 'State the chapter\u2019s creed once at the close. A relation is a set of pairs; what you can DO with it depends on which laws it keeps. Keep the symmetric laws \u2014 reflexive, symmetric, transitive \u2014 and the relation partitions its ground set into classes, the world of 5.2. Keep the ranking laws \u2014 reflexive, antisymmetric, transitive \u2014 and the relation is a partial order, drawn as a Hasse diagram, its lattices priced, the world of 5.3. Close it \u2014 the transitive closure of 5.1 \u2014 and any digraph\u2019s reachability relation is exactly such an order, whenever the digraph is acyclic. Run it \u2014 linearly, every edge respected \u2014 and the partial order becomes a sequence, the world of 5.4: counted (seven), found (twelve unit visits), certified (the wall). Four faces, one object \u2014 and every number on the card was pinned before its prose was written, the house way and the mathematician\u2019s way at once: verify first, then speak.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'The examination register for this lesson has three question families, and the GATE CS syllabus asks all three. FAMILY ONE, the run: trace Kahn\u2019s on a small register \u2014 the census, the queue at each step, the in-degree falls, the tie-break\u2019s choices \u2014 and price it (the unit-visit census, $O(V + E)$). FAMILY TWO, the count: how many valid orders does a (usually modified) register admit \u2014 the fork analysis, pinned to a small number by the grader\u2019s engine. FAMILY THREE, the wall: which register is unorderable, which edge closes a cycle, which deletion restores orderability, and what the machine emits at the stall. The modified-register census below is the grader\u2019s whole playbook on this lesson\u2019s ground \u2014 four additions to the register, three that prune the ladder, one that walls it \u2014 and the exercise ladder drills all three families at the L4 and L5 rungs with the exam\u2019s own choose-and-refute format.',
    },
    {
      kind: 'table',
      caption: 'The modified-register census \u2014 the exam grader\u2019s four moves on one card. Each added edge prunes the seven-order ladder monotonically (a constraint can only delete orders, never add one) until the fourth addition closes a directed loop and deletes the ladder entire. The in-degree change names the board the machine opens on; the verdict names the census.',
      head: ['the added edge', 'the census change', 'valid orders', 'the verdict'],
      rows: [
        ['A\u2192F', 'F: 1 \u2192 2', '6', 'one order dies \u2014 B F A C D E seats F before A'],
        ['C\u2192F', 'F: 1 \u2192 2', '4', 'three orders die \u2014 every order seating F before C'],
        ['A\u2192B', 'B: 0 \u2192 1', '3', 'the B-first branch dies whole \u2014 7 \u2212 4 = 3'],
        ['E\u2192B', 'B: 0 \u2192 1', 'none', 'the cycle B\u2192C\u2192D\u2192E\u2192B \u2014 the queue stalls after A'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register \u2014 the traps, named',
      text: 'Trap one: in-degree versus out-degree \u2014 the census question\u2019s wrong options are always the out-degrees wearing the in-degree\u2019s coat (B\u2019s out-degree 2 is the classic plant). Trap two: valid versus canonical \u2014 B, A, C, D, F, E is a legal order but not the alphabetical-tie-break run; the tie-break picks among the seven, and the question asks WHICH. Trap three: the count versus the cost \u2014 exactly 7 orders but 12 unit visits: one is a census of the ladder, the other of the machine, and the distractors swap them. Trap four: the stall versus the crash \u2014 the E\u2192B register does not fail; it emits A, halts, and certifies the 4-cycle B\u2192C\u2192D\u2192E\u2192B. Trap five: monotonicity \u2014 an added edge can never RAISE the order count; the option above 7 is always wrong. Every one of these is drilled with choose-and-refute at the L4\u2013L5 rungs below.',
    },
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The census, cold: the in-degree of every course in the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E is:',
          options: [
            'A: 0, B: 0, C: 2, D: 1, E: 2, F: 1',
            'A: 0, B: 1, C: 2, D: 1, E: 2, F: 0',
            'A: 0, B: 0, C: 2, D: 1, E: 1, F: 2',
            'A: 1, B: 0, C: 2, D: 2, E: 1, F: 1',
            'A: 0, B: 0, C: 1, D: 2, E: 2, F: 1',
          ],
          answer: 0,
          explain: 'Count the arrowheads, course by course: C is entered by A\u2192C and B\u2192C \u2014 in-degree 2; E is entered by D\u2192E and F\u2192E \u2014 in-degree 2; D is entered by C\u2192D alone \u2014 1; F by B\u2192F alone \u2014 1; A and B by nothing \u2014 0 each. The census line A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 is the board Kahn\u2019s opens on. Refute (b): B\u2019s two arrows OUT (to C and F) have been counted as arrows in \u2014 B is a source with in-degree 0 \u2014 and F\u2019s census is transposed with it; the classic out-degree plant. Refute (c): E and F swapped \u2014 E is the double-entered one (from D and F); F is entered once (from B); the sink and the floater interchanged. Refute (d): in- and out-degrees mixed throughout \u2014 A: 1 reads A\u2019s out-edge as an entry, and D: 2 counts C\u2192D plus D\u2019s own exit toward E; the board confuses gates with departures. Refute (e): C and D transposed \u2014 C is the course both sources feed (2), D the one C alone feeds (1); reversing them reverses the register\u2019s spine.',
        },
        {
          q: 'Kahn\u2019s algorithm runs on the register with the alphabetical tie-break (when several courses are ready, pop the alphabetically first). The canonical run removes the courses in the order:',
          options: [
            'A, B, C, D, F, E',
            'A, B, C, D, E, F',
            'B, A, C, D, F, E',
            'A, B, C, F, D, E',
            'A, B, F, C, D, E',
          ],
          answer: 0,
          explain: 'Run the machine: the queue opens with both sources, {A, B}, and the tie-break pops A first \u2014 C falls 2 \u2192 1. Pop B: C falls 1 \u2192 0 and enters; F falls 1 \u2192 0 and enters \u2014 the queue reads {C, F}. Pop C (alphabetical): D falls 1 \u2192 0. Pop D: E falls 2 \u2192 1. Pop F: E falls 1 \u2192 0 and enters. Pop E. The canonical order: A, B, C, D, F, E \u2014 six removals, six edge scans, twelve unit visits. Refute (b): E before F violates F\u2192E \u2014 E enters the queue only when its in-degree reaches 0, and F\u2019s pop is what spends the last arrow into E; the sink cannot precede its feeder. Refute (c): B, A, C, D, F, E is a VALID order (the fourth seat of the seven-order ladder) but not the canonical run \u2014 the opening queue held A and B together, and the alphabetical tie-break pops A; the error reads a legal transcript as the machine\u2019s transcript. Refute (d): A, B, C, F, D, E is valid (the second seat) but not canonical \u2014 after C\u2019s pop the queue held {D, F}, and the tie-break pops D before F. Refute (e): A, B, F, C, D, E is valid (the third seat) but not canonical \u2014 after B\u2019s pop the queue held {C, F}, and the tie-break pops C before F.',
        },
        {
          q: 'The census of freedom: how many valid topological orders does the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E admit?',
          options: [
            '1',
            '3',
            '7',
            '12',
            '720',
          ],
          answer: 2,
          explain: 'Run the fork analysis: E is pinned last (D and F both feed it, and everything feeds them), so the count reduces to {A, B, C, D, F} under A before C, B before C, C before D, B before F. The A-first branch: A, then B (both C and F wait on B), then the tail {C, D, F} with only C before D \u2014 three tails. The B-first branch: B, then A (three tails) or F (one tail, B F A C D) \u2014 four. Total 3 + 4 = 7, the engine-counted census. Refute (a): 1 is the CHAIN\u2019s count \u2014 a total order admits exactly one listing \u2014 and the register is not a chain: A and B are incomparable sources, so choice exists from the first seat. Refute (b): 3 is the A-first branch alone \u2014 the analysis stopped halfway and forgot the B-first family of four; it is also the census of the A\u2192B-modified register, a different question. Refute (d): 12 is the COST census \u2014 6 + 6 unit visits of Kahn\u2019s machine \u2014 worn as a count of orders; the visits and the listings are different registers. Refute (e): 720 = 6! is the ANTICHAIN\u2019s count \u2014 with no edges at all, every permutation is valid; the register\u2019s six edges prune 713 of the 720.',
        },
        {
          q: 'The 3-cycle A\u2192B\u2192C\u2192A walks into Kahn\u2019s machine. What happens?',
          options: [
            'The queue opens with A \u2014 some node of a cycle always has in-degree 0',
            'The run emits A, B, C, then stalls \u2014 a partial order',
            'The cycle admits exactly one order, A, B, C',
            'Every in-degree is 1, the queue starts empty, and no topological order exists',
            'Kahn\u2019s machine cannot see the cycle \u2014 it loops forever',
          ],
          answer: 3,
          explain: 'Count the arrowheads: A is entered by C\u2192A, B by A\u2192B, C by B\u2192C \u2014 every in-degree is 1, no course is ready, the queue starts EMPTY, the while-loop never runs, and the machine emits 0 of 3: the cycle verdict. No listing exists at all, by the around-the-circle argument: A before B before C before A is impossible in a linear order. Refute (a): in a directed cycle every node has an entering edge from its predecessor \u2014 the hope that some node must be a source is exactly what acyclicity guarantees and the cycle destroys. Refute (b): the run emits NOTHING \u2014 the first pop never happens; a machine cannot emit A when A\u2019s in-degree is 1. Refute (c): A, B, C respects A\u2192B and B\u2192C but breaks C\u2192A \u2014 C would need to sit before A, and it sits after; around the circle each course precedes the next and its own predecessor at once. Refute (e): Kahn\u2019s always halts \u2014 the queue either pops one node or the machine stops; the stall is the honest verdict, not a hang, and the emitted count (0 < 3) is the certificate.',
        },
        {
          q: 'Kahn\u2019s law, priced on the register: with the adjacency-list accounting, the main loop performs how many unit visits?',
          options: [
            '6 \u2014 the node removals alone',
            '36 \u2014 V times E',
            '18 \u2014 every node once and every edge twice',
            '11 \u2014 the strict reachability pairs',
            '12 \u2014 6 node removals plus 6 edge scans: O(V + E)',
          ],
          answer: 4,
          explain: 'Account honestly: each of the six courses is popped exactly once \u2014 six removals, since a course is enqueued only when its in-degree hits 0 and in-degrees only fall \u2014 and each of the six edges is scanned exactly once, when its tail is popped \u2014 six scans. The main-loop census: 6 + 6 = 12 unit visits, the O(V + E) law on this ground. Refute (a): the removals alone are V = 6; the edge scans are the law\u2019s other half, and a census that omits them has priced half the machine. Refute (b): V \u00d7 E = 36 double-counts by nesting the loops in imagination \u2014 no pass runs the nodes inside the edges; each edge is touched once total, at its tail\u2019s removal. Refute (c): 18 scans every edge twice \u2014 as though both endpoints read it \u2014 but only the popping tail walks an out-list; the head is touched only as a counter decrement. Refute (d): 11 is the strict REACHABILITY census \u2014 the transitive closure\u2019s off-diagonal pairs of Figure F6 \u2014 a different count on the same register; the machine reads edges, not closures.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises \u2014 The Topological Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the two definitions this lesson runs on, then compute the register\u2019s census cold: (i) what is a directed acyclic graph, and what must a topological order respect; (ii) the in-degree of every course in the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E; (iii) which courses are the sources, and which is the sink?',
            solution: [
              'Recall the definitions: a directed acyclic graph is a digraph \u2014 directed edges \u2014 containing no directed cycle; a topological order is a listing of all the vertices in which every edge u\u2192v seats u somewhere before v.',
              'Count the arrowheads, course by course: A is entered by none (0); B by none (0); C by A\u2192C and B\u2192C (2); D by C\u2192D (1); E by D\u2192E and F\u2192E (2); F by B\u2192F (1).',
              'Read the roles off the census: A and B, with in-degree 0, are the sources \u2014 ready at the start; E, with out-degree 0, is the unique sink \u2014 it precedes nothing and everything (transitively) precedes it.',
              'Conclude the census line: A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 \u2014 the pinned board Kahn\u2019s algorithm opens on.',
            ],
            answer: 'A DAG is a directed graph with no directed cycle; a topological order lists every edge u\u2192v with u before v; the census reads A: 0, B: 0, C: 2, D: 1, E: 2, F: 1, with A and B the sources and E the sink.',
          },
          {
            q: 'Two candidate transcripts arrive at the registrar. Check each against all six edges of the register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E: (i) A, B, F, C, D, E; (ii) F, A, B, C, D, E. Verdict, with the broken edges named.',
            solution: [
              'Take (i) and number the seats: A(1), B(2), F(3), C(4), D(5), E(6).',
              'Check the six edges: A\u2192C \u2014 1 before 4 \u2713; B\u2192C \u2014 2 before 4 \u2713; C\u2192D \u2014 4 before 5 \u2713; D\u2192E \u2014 5 before 6 \u2713; B\u2192F \u2014 2 before 3 \u2713; F\u2192E \u2014 3 before 6 \u2713. Six for six \u2014 a valid order (the third seat of the ladder).',
              'Take (ii): F(1), A(2), B(3), C(4), D(5), E(6).',
              'Check: A\u2192C \u2713; B\u2192C \u2713; C\u2192D \u2713; D\u2192E \u2713; F\u2192E \u2713 \u2014 but B\u2192F \u2014 3 before 1 \u2717: F is seated before its own prerequisite B. One break is enough.',
              'Conclude: (i) valid \u2014 A, B, F, C, D, E respects every edge; (ii) invalid \u2014 B\u2192F is broken, the floater F dragged to the front.',
            ],
            answer: '(i) valid \u2014 all six edges respected; (ii) invalid \u2014 B\u2192F is broken (F seated first, B third): a course may float later but never earlier than its prerequisites.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Compute the layer census of the register \u2014 the layer of a course is the length of the longest directed path from a source to it \u2014 and connect the picture to 5.3: why is the register, drawn without arrowheads, a Hasse diagram?',
            solution: [
              'Take the sources: A and B sit in layer 0 \u2014 the longest path from a source to a source is the empty path.',
              'Walk one edge: C is reached from A (A\u2192C) and from B (B\u2192C), so layer(C) = 1; F is reached from B (B\u2192F), so layer(F) = 1.',
              'Continue: D is reached via A\u2192C\u2192D or B\u2192C\u2192D \u2014 longest path 2, so layer(D) = 2; E is reached via A\u2192C\u2192D\u2192E \u2014 longest path 3, so layer(E) = 3.',
              'State the census: L0 = {A, B}, L1 = {C, F}, L2 = {D}, L3 = {E} \u2014 four layers, the register drawn level by level.',
              'Connect to 5.3: a Hasse diagram draws only the COVERING relations \u2014 no edge may be implied by a longer path. Audit the register: no edge of the six is implied by any directed path through other nodes (A reaches D and E only through C; B reaches E only through C or F), so the register is its own transitive reduction \u2014 a Hasse diagram with the arrowheads drawn on.',
            ],
            answer: 'L0 = {A, B}, L1 = {C, F}, L2 = {D}, L3 = {E}; the register is transitively reduced \u2014 no edge implied by a longer path \u2014 so drawn level-wise it is exactly the Hasse diagram of its reachability order, arrows included.',
          },
          {
            q: 'List the reachability relation of the register in full \u2014 every pair (u, v) with a directed path from u to v, strict pairs first, then the reflexive pairs \u2014 and state the count and the 5.1 name of the machine that produces it.',
            solution: [
              'Take A: the paths A\u2192C, A\u2192C\u2192D, A\u2192C\u2192D\u2192E \u2014 A reaches C, D, E: three strict pairs.',
              'Take B: B\u2192C\u2192D\u2192E and B\u2192F\u2192E \u2014 B reaches C, D, E, F: four strict pairs.',
              'Take the rest: C reaches D and E (two); D reaches E (one); F reaches E (one); E reaches nothing.',
              'Gather the strict pairs: (A,C), (A,D), (A,E), (B,C), (B,D), (B,E), (B,F), (C,D), (C,E), (D,E), (F,E) \u2014 eleven; then add the reflexive pairs (u, u), one per course \u2014 the empty path \u2014 six more.',
              'Conclude: 11 + 6 = 17 pairs, and the relation is the TRANSITIVE CLOSURE of the edge set \u2014 5.1\u2019s closure machine run on the digraph representation, closing six edges into seventeen pairs.',
            ],
            answer: 'Strict pairs: (A,C), (A,D), (A,E), (B,C), (B,D), (B,E), (B,F), (C,D), (C,E), (D,E), (F,E) \u2014 eleven; plus six reflexive pairs \u2014 seventeen in all; the machine is the transitive closure of 5.1.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'The registrar adds the prerequisite A\u2192B (A now also precedes B \u2014 seven edges). Run Kahn\u2019s algorithm on the modified register with the alphabetical tie-break, and state how many valid orders remain.',
            solution: [
              'Take the census first: the new edge enters B, so the board reads A: 0, B: 1, C: 2, D: 1, E: 2, F: 1 \u2014 A is now the only source, and the queue opens with the singleton {A}.',
              'Run the pops: pop A \u2014 B falls 1 \u2192 0 and enters; C falls 2 \u2192 1. Pop B \u2014 C falls 1 \u2192 0 and enters; F falls 1 \u2192 0 and enters; the queue reads {C, F}.',
              'Continue: pop C (alphabetical) \u2014 D falls 1 \u2192 0. Pop D \u2014 E falls 2 \u2192 1. Pop F \u2014 E falls 1 \u2192 0 and enters. Pop E \u2014 the board is clear.',
              'Read the output: A, B, C, D, F, E \u2014 the canonical order again, now forced at every fork but the last.',
              'Count the survivors: A must open, B must follow (C and F both wait on B), and the tail {C, D, F} keeps the three-way freedom \u2014 C D F, C F D, F C D \u2014 so exactly 3 valid orders remain, down from 7.',
            ],
            answer: 'The queue opens {A} alone; the run is A, B, C, D, F, E; the order census falls from 7 to exactly 3 (A B C D F E, A B C F D E, A B F C D E) \u2014 and the visit census runs 6 + 7 = 13 on seven edges.',
            figures: [
              {
                caption: 'Solved on the figure: Kahn\u2019s run on the A\u2192B-modified register \u2014 the new edge ringed red, the census B: 0 \u2192 1, the queue opening {A} alone, the six pops traced, the output A, B, C, D, F, E, and the census of survivors falling to three.',
                svg: dm504S1(),
              },
            ],
          },
          {
            q: 'Run Kahn\u2019s algorithm on the 3-cycle A\u2192B\u2192C\u2192A and state the verdict. Then break the wall: for each single edge you might delete (A\u2192B, B\u2192C, C\u2192A), give the order the broken cycle admits, and say what the three results have in common.',
            solution: [
              'Take the census: A is entered by C\u2192A, B is entered by A\u2192B, C is entered by B\u2192C \u2014 every in-degree is 1.',
              'Open the queue: nothing is ready \u2014 the queue starts empty, the loop never runs, and the machine emits 0 of 3: the cycle verdict. No topological order exists.',
              'Break the wall at A\u2192B: the survivors B\u2192C, C\u2192A form the chain B before C before A \u2014 whose one order is B, C, A.',
              'Break at B\u2192C: the survivors A\u2192B, C\u2192A form the chain C before A before B \u2014 order C, A, B.',
              'Break at C\u2192A: the survivors A\u2192B, B\u2192C form the chain A before B before C \u2014 order A, B, C.',
              'Conclude the common shape: every single deletion leaves a 3-chain, and a chain admits exactly one listing \u2014 three doors out of the wall, one per edge; the wall was the cycle, nothing else.',
            ],
            answer: 'On the cycle every in-degree is 1 and the queue starts empty \u2014 no order; deleting A\u2192B leaves the order B, C, A; deleting B\u2192C leaves C, A, B; deleting C\u2192A leaves A, B, C \u2014 each deletion leaves a chain with exactly one order.',
          },
          {
            q: 'Derive the register\u2019s linear-extension census by hand \u2014 all seven orders \u2014 by the fork analysis: pin the last course first, split on the opening seat, and verify one member of each branch edge by edge.',
            solution: [
              'Pin the tail: E is entered by D\u2192E and F\u2192E, D by C, C by A and B, F by B \u2014 walking backward from E reaches every course, so E sits last in every valid order; the count reduces to {A, B, C, D, F} under A before C, B before C, C before D, B before F.',
              'Split on the opening seat: only A and B are minimal, so every order opens A-first or B-first.',
              'Count the A-first branch: after A, B must follow (C and F both wait on B); then the tail {C, D, F} under C before D gives three tails \u2014 C D F, C F D, F C D \u2014 so A B C D F E, A B C F D E, A B F C D E.',
              'Count the B-first branch: after B, A or F. B A: the tail {C, D, F} gives three more; B F: A must follow, then C, then D \u2014 one more \u2014 so B A C D F E, B A C F D E, B A F C D E, B F A C D E.',
              'Verify one per branch: A B F C D E \u2014 A(1) before C(4) \u2713, B(2) before C(4) \u2713, C(4) before D(5) \u2713, D(5) before E(6) \u2713, B(2) before F(3) \u2713, F(3) before E(6) \u2713; and B F A C D E \u2014 A(3) before C(4) \u2713, B(1) before C(4) \u2713, C(4) before D(5) \u2713, D(5) before E(6) \u2713, B(1) before F(2) \u2713, F(2) before E(6) \u2713 \u2014 both legal.',
              'Conclude: 3 + 4 = 7 \u2014 exactly seven valid orders, the engine-pinned census.',
            ],
            answer: 'E is pinned last; the A-first branch gives A B C D F E, A B C F D E, A B F C D E; the B-first branch gives B A C D F E, B A C F D E, B A F C D E, B F A C D E \u2014 seven in all, 3 + 4 by the fork analysis.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The registrar adds the prerequisite A\u2192F (A now also precedes F). The number of valid topological orders of the modified register is: (a) 7 (b) 6 (c) 5 (d) 4 (e) 1. Choose, and refute the four you reject.',
            solution: [
              'Take the new law: A\u2192F adds the constraint A before F and lifts F\u2019s in-degree from 1 to 2; nothing else moves.',
              'Audit the old ladder: check each of the seven orders against A before F. Six pass \u2014 every order except B F A C D E, which seats F (second) before A (third).',
              'Count directly for confirmation: the fork still opens A-first (3 orders, all with A before F) or B-first: B A gives three tails (all legal, A before F), B F would need A to follow F \u2014 killed by the new edge; hence 3 + 3 = 6.',
              'Refute (a): 7 is the unmodified census \u2014 an added constraint can never add an order, and A\u2192F kills at least the one order that violates it.',
              'Refute (c): 5 would need two orders to die \u2014 but only B F A C D E breaks A\u2192F; audit the other six, all legal. Refute (d): 4 is the C\u2192F census \u2014 the wrong edge\u2019s count (C\u2192F kills three orders, the ones seating F before C). Refute (e): 1 is the full chain\u2019s count \u2014 one edge prunes one branch of the fork, not the whole ladder.',
            ],
            answer: '(b) 6 \u2014 A\u2192F kills exactly B F A C D E; refuted: 7 (the unmodified census), 5 (two orders would have to die), 4 (the C\u2192F census, the wrong edge), 1 (the full chain).',
            figures: [
              {
                caption: 'Solved on the figure: the A\u2192F census \u2014 the fork tree with three legal A-first orders, three legal B-first orders, and the killed order B F A C D E struck through: 7 \u2212 1 = 6, the count monotone.',
                svg: dm504S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). The registrar adds the edge E\u2192B (seven edges), and Kahn\u2019s algorithm is run. The output is: (a) A, B, C, D, F, E (b) A alone, then the machine stalls \u2014 the remaining five courses contain a cycle (c) A, C, then a stall (d) the empty order \u2014 the queue starts empty (e) A, B, F, then a stall. Choose, refute the four you reject, and name the cycle.',
            solution: [
              'Take the census: E\u2192B enters B, so B\u2019s in-degree rises to 1 \u2014 A is the only source, and the queue opens {A}.',
              'Run the machine: pop A \u2014 C falls 2 \u2192 1; nothing reaches 0; the queue empties with five courses unemitted: emitted 1 of 6, the cycle verdict.',
              'Name the culprit: the new edge E\u2192B closes the spine B\u2192C\u2192D\u2192E into the 4-cycle B\u2192C\u2192D\u2192E\u2192B, with F hanging off B and stuck alongside the ring.',
              'Refute (a): the full order requires B ready \u2014 but B\u2019s in-degree is 1 until E is removed, E\u2019s is 1 until D, D\u2019s 1 until C, and C\u2019s 1 until B: the circle locks.',
              'Refute (c): C never becomes ready \u2014 after A\u2019s pop, C\u2019s in-degree is still 1 with B outstanding. Refute (d): the queue does NOT start empty \u2014 A is a source; the stall comes after A, not before. Refute (e): B is never popped, so F \u2014 which waits on B \u2014 cannot be popped either.',
            ],
            answer: '(b) A alone, then the stall \u2014 emitted 1 of 6, the cycle B\u2192C\u2192D\u2192E\u2192B named (E\u2192B closes it), F waiting on the ring; no topological order exists.',
            figures: [
              {
                caption: 'Solved on the figure: the E\u2192B stall \u2014 the register with the ring B\u2192C\u2192D\u2192E\u2192B closed in red, A floating above, F hanging below, and the trace: pop A, C falls 2 \u2192 1, the queue empties \u2014 emitted 1 of 6, the certificate.',
                svg: dm504S2(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register). Kahn\u2019s algorithm runs on the unmodified register with the alphabetical tie-break. At the moment B is removed, which course or courses newly enter the queue? (a) F only \u2014 C is still waiting on its second arrow (b) C only \u2014 F waits for D (c) both C and F \u2014 each falls to 0 (d) neither \u2014 the queue runs dry (e) D and F \u2014 the spine wakes next. Choose, and refute the four you reject.',
            solution: [
              'Read the board before the pop: A is already removed, so its arrow into C is spent \u2014 the board reads C: 1, F: 1, D: 1, E: 2, with B ready at 0.',
              'Pop B and scan its two out-edges: B\u2192C drops C from 1 to 0 \u2014 C enters; B\u2192F drops F from 1 to 0 \u2014 F enters; the queue reads {C, F}.',
              'Refute (a): C would still wait only if BOTH its arrows were outstanding \u2014 but A\u2019s was spent at A\u2019s removal; the error reads the original census 2 off a stale board.',
              'Refute (b): F waits on B alone \u2014 B\u2192F is F\u2019s only in-edge; D is nowhere in F\u2019s ledger (D and F meet only at E).',
              'Refute (d): two nodes enter, not zero \u2014 a DAG\u2019s queue never runs dry mid-run while unemitted courses remain. Refute (e): D falls at C\u2019s removal (C\u2192D), one step later \u2014 the spine wakes in order, not early.',
            ],
            answer: '(c) both C and F \u2014 the board before the pop reads C: 1 and F: 1, and B\u2019s two out-edges zero them both: the queue becomes {C, F}.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register). The registrar adds the prerequisite C\u2192F (C now also precedes F \u2014 seven edges). Count the valid topological orders of the modified register by the fork analysis \u2014 E is still pinned last \u2014 and list them.',
            solution: [
              'Take the new law: C\u2192F enters F, so F\u2019s in-degree rises to 2 \u2014 F now waits on B and C.',
              'Pin the tail: E still requires D and F, D requires C, F requires B and C, C requires A and B \u2014 so E is last, and the count reduces to {A, B, C, D, F} under A before C, B before C, C before D, C before F, B before F.',
              'Split on the first seat: A-first \u2014 then B must follow (C and F wait on B), then C (D and F wait on C), then {D, F} free in either order \u2014 two orders: A B C D F E, A B C F D E.',
              'Continue: B-first \u2014 then A must follow (C waits on A), then C, then {D, F} \u2014 two more: B A C D F E, B A C F D E. The B-F-A family is dead: F now waits on C, which waits on A.',
              'Conclude: 2 + 2 = 4 valid orders \u2014 the census falls from 7 to 4, the three victims being exactly the orders that seated F before C.',
            ],
            answer: 'Exactly 4: A B C D F E, A B C F D E, B A C D F E, B A C F D E \u2014 C\u2192F kills the three orders seating F before C (A B F C D E, B A F C D E, B F A C D E).',
          },
          {
            q: 'Exam-style (GATE CS register). The three-addition census: for each added edge \u2014 A\u2192F, C\u2192F, A\u2192B \u2014 count the resulting valid orders, verify the monotone law (adding a constraint can only remove orders, never add one), and state the count in the two limit cases.',
            solution: [
              'Take A\u2192F: it kills exactly the orders seating F before A \u2014 of the seven, only B F A C D E does \u2014 so 7 \u2212 1 = 6.',
              'Take C\u2192F: it kills exactly the orders seating F before C \u2014 A B F C D E, B A F C D E, B F A C D E \u2014 so 7 \u2212 3 = 4.',
              'Take A\u2192B: A must open and B must follow \u2014 the B-first branch dies whole \u2014 so 7 \u2212 4 = 3 (the survivors A B C D F E, A B C F D E, A B F C D E).',
              'State the monotone law: every old order that respected the old edges and the new edge was already counted among the seven, so an added edge can only delete \u2014 the count is monotone non-increasing in the edge set: 7 \u2192 6 \u2192 4 \u2192 3 as the constraints stack.',
              'Name the limits: order every pair \u2014 the full chain on six courses \u2014 and exactly 1 order survives; order no pair \u2014 the antichain \u2014 and all 720 = 6! survive. The register\u2019s 7 sits between: the partial order priced.',
            ],
            answer: 'A\u2192F: 6; C\u2192F: 4; A\u2192B: 3 \u2014 monotone down from 7 (each added edge deletes the orders that violate it and touches no others); the chain forces 1, the antichain frees 720: the count measures how much comparability the register lacks.',
          },
          {
            q: 'Exam-style (GATE CS register). Run Kahn\u2019s algorithm on the register with the reverse-alphabetical tie-break (pop the alphabetically LAST ready course). Verify the output against all six edges, then prove the two tie-break theorems: every tie-break yields a valid order, and every valid order is the yield of some tie-break.',
            solution: [
              'Run the machine: the queue opens {A, B}; reverse-alphabetical pops B. Scan B\u2192C (C: 2 \u2192 1) and B\u2192F (F: 1 \u2192 0 \u2014 F enters). Queue {A, F}.',
              'Pop F (the later letter wins): scan F\u2192E (E: 2 \u2192 1). Queue {A}. Pop A: scan A\u2192C (C: 1 \u2192 0 \u2014 C enters). Pop C: D falls 1 \u2192 0. Pop D: E falls 1 \u2192 0. Pop E. Output: B, F, A, C, D, E.',
              'Verify: A\u2192C \u2014 3 before 4 \u2713; B\u2192C \u2014 1 before 4 \u2713; C\u2192D \u2014 4 before 5 \u2713; D\u2192E \u2014 5 before 6 \u2713; B\u2192F \u2014 1 before 2 \u2713; F\u2192E \u2014 2 before 6 \u2713 \u2014 a valid order, the seventh seat of the ladder.',
              'Prove validity for any tie-break, by induction on the pops: a course is popped only when its in-degree is 0 \u2014 every predecessor already popped, hence seated earlier \u2014 so every edge u\u2192v has u before v in the output; the tie-break chooses among ready courses and readiness is what legality needs.',
              'Prove completeness: let L be any valid order, and run Kahn\u2019s breaking ties by L\u2019s own seat numbers. At every step the next course of L is available \u2014 its predecessors sit earlier in L, hence already emitted \u2014 so the tie-break picks it, and the run emits L exactly. Hence the seven orders are precisely the seven runs of the machine, one per tie-break family.',
            ],
            answer: 'The reverse-alphabetical run is B, F, A, C, D, E \u2014 valid on all six edges; every tie-break yields a valid order (a course is popped only when all its predecessors precede it), and every valid order is yielded by the tie-break that follows it \u2014 seven orders, seven runs.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the equivalence: a finite digraph admits a topological order if and only if it is a DAG \u2014 both directions, explicitly.',
            solution: [
              'State the two directions: (\u21d2) an orderable digraph is acyclic; (\u21d0) every finite DAG admits an order.',
              'Prove (\u21d2) by the around-the-circle argument: suppose the digraph contains a directed cycle $v_1 \\to v_2 \\to \\cdots \\to v_k \\to v_1$, and suppose a listing seats them at positions $p(v_1), \\ldots, p(v_k)$. Each edge forces the tail\u2019s seat before the head\u2019s: $p(v_1) < p(v_2) < \\cdots < p(v_k) < p(v_1)$ \u2014 a strictly decreasing chain of natural numbers ending below where it began, impossible. Hence an orderable digraph contains no directed cycle.',
              'Prove (\u21d0) via the source lemma: a finite nonempty DAG has a vertex of in-degree 0. For if every vertex had an entering edge, walk backward forever \u2014 from any vertex step to an unvisited predecessor; by finiteness the walk must revisit some vertex, and the segment between the two visits is a directed cycle, contradicting acyclicity. So a source s exists.',
              'Induct on V: remove s. The remainder is a smaller DAG (deleting vertices and edges cannot create a cycle), so by the induction hypothesis it has a topological order L. Prepend s: every edge out of s points into the remainder and is respected (s sits first), and every other edge is respected inside L. The base case, the empty digraph, has the empty order.',
              'Conclude: orderable if and only if acyclic \u2014 and note that the constructive direction IS Kahn\u2019s algorithm run as a proof: find a source, remove it, repeat; the induction and the machine are the same object.',
            ],
            answer: '(\u21d2) a cycle would force $p(v_1) < p(v_2) < \\cdots < p(v_k) < p(v_1)$, impossible in a linear order; (\u21d0) every finite DAG has a source (a backward walk revisits a vertex, else finiteness fails \u2014 and a revisit is a cycle), and strong induction over source removals builds the order \u2014 QED, the equivalence the cycle wall and the register witness together.',
          },
          {
            q: "Prove Kahn's law: with adjacency lists, the algorithm runs in O(V + E) \u2014 and price it on the register: 6 + 6 = 12 unit visits in the main loop. State the two-pass accounting honestly, and contrast it with the counting DP's cost.",
            solution: [
              'Fix the data: the digraph is stored as adjacency lists \u2014 for each vertex u, the list of edges leaving u \u2014 so no edge is ever hunted for; each out-list is walked exactly where and when it is needed.',
              'Count the initialization: zeroing the in-degree board costs one visit per vertex (V), and reading the edges to increment their heads\u2019 counters costs one visit per edge (E) \u2014 the census pass is V + E; on the register, 6 + 6 = 12.',
              'Count the main loop, removals first: each vertex is enqueued at most once \u2014 its in-degree is monotone non-increasing and the vertex enters exactly when the counter hits 0, an event that can occur at most once \u2014 so the pop-and-append work is at most V visits.',
              'Count the scans: the out-list of u is walked exactly once, at u\u2019s removal, and every edge u\u2192v is therefore touched exactly once \u2014 when its tail is popped \u2014 for at most E visits. On the register: 6 removals + 6 scans = 12 unit visits, the pinned census.',
              'Total and contrast: initialization V + E plus main loop V + E gives 2(V + E) unit visits \u2014 O(V + E), linear in the graph\u2019s size. The counting DP, by contrast, tabulates $2^V$ boards \u2014 64 on the register, exponential in general \u2014 so finding one order is linear where counting all orders is exponential: the two censuses of section three, priced apart.',
            ],
            answer: 'Initialization V + E, main loop V + E (each vertex popped at most once \u2014 in-degrees only fall; each edge scanned exactly once \u2014 at its tail\u2019s removal): total 2(V + E) = O(V + E), the main loop\u2019s census on the register exactly 6 + 6 = 12 unit visits \u2014 QED, linear finding against exponential counting.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The in-degree census',
      latex: '\\mathrm{indeg}(v) \\;=\\; \\bigl|\\{\\, u : (u, v) \\in E \\,\\}\\bigr|',
      note: 'The arrows in \u2014 the count of unmet prerequisites. The register\u2019s census: A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 \u2014 the board Kahn\u2019s opens on; in-degree 0 names a source, out-degree 0 a sink.',
    },
    {
      kind: 'formula',
      name: "Kahn's law (the cost census)",
      latex: 'T(V, E) \\;\\in\\; O(V + E)',
      note: 'With adjacency lists: each vertex enqueued at most once (in-degrees only fall), each edge scanned exactly once (at its tail\u2019s removal). On the register the main loop costs 6 + 6 = 12 unit visits; matrix storage would pay V\u00b2 = 36 \u2014 the storage decides the law.',
    },
    {
      kind: 'formula',
      name: 'The order\u2013DAG law',
      latex: '\\text{topological order exists} \\;\\iff\\; \\text{the digraph is a DAG}',
      note: 'A cycle forces seats to increase all the way around a closed loop \u2014 impossible; a finite DAG always has a source, and source removals build the order. The 3-cycle A\u2192B\u2192C\u2192A (every in-degree 1, the queue starts empty) and the register are the paired witnesses.',
    },
    {
      kind: 'formula',
      name: 'The linear-extension bounds',
      latex: '1 \\;\\leq\\; e(P) \\;\\leq\\; n!',
      note: 'The chain forces exactly 1 listing; the antichain frees all n! \u2014 720 at n = 6; the register pins exactly 7. The count e(P) prices how partial the order is, and added edges only delete: A\u2192F gives 6, C\u2192F gives 4, A\u2192B gives 3.',
    },
    {
      kind: 'formula',
      name: 'The subset DP (the counter\u2019s machine)',
      latex: 'f(S) \\;=\\; \\sum_{v \\,\\in\\, \\mathrm{avail}(S)} f\\bigl(S \\cup \\{v\\}\\bigr), \\qquad f(V) = 1, \\quad f(\\varnothing) = 7',
      note: 'The engine\u2019s own counter: avail(S) is the unseated set with all predecessors seated \u2014 Kahn\u2019s queue, snapshotted. One memo entry per subset \u2014 2\u2076 = 64 boards on the register \u2014 exponential where finding is linear.',
    },
    {
      kind: 'formula',
      name: "Kahn's cycle detector",
      latex: '\\bigl|\\mathrm{emitted}\\bigr| \\;<\\; V \\;\\iff\\; \\text{a directed cycle remains}',
      note: 'The stall is a certificate, not a crash: the 3-cycle emits 0 of 3; the E\u2192B register emits 1 of 6 and leaves the ring B\u2192C\u2192D\u2192E\u2192B stuck with F hanging off it. The machine that finds orders also certifies their absence \u2014 for free.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'the DAG (directed acyclic graph)', def: 'A digraph with no directed cycle \u2014 no walk v\u2081 \u2192 v\u2082 \u2192 \u21ef \u2192 v\u2081 following arrows head to tail. Thus the arrows always admit a consistent \u201cforward\u201d: the formal object under every precedence system. Witness: the course register A\u2192C, B\u2192C, C\u2192D, D\u2192E, B\u2192F, F\u2192E \u2014 six courses, six edges, orderable; the 3-cycle A\u2192B\u2192C\u2192A is the smallest digraph that is not one.' },
        { term: 'the topological order (topological sort)', def: 'A linear listing of all the vertices in which every edge u\u2192v seats u somewhere before v. Thus a total arrangement that respects every arrow \u2014 the partial order run as a plan. Witness: the register admits exactly 7 of them, from A B C D F E (the canonical run) to B F A C D E; the 3-cycle admits none.' },
        { term: "Kahn's algorithm", def: 'The 1962 machine: census the in-degrees, queue the ready (in-degree 0), pop, append to the order, and spend the popped vertex\u2019s out-edges \u2014 each falling neighbour that reaches 0 joins the queue. Thus the order\u2013DAG equivalence made executable, one source at a time, at O(V + E) \u2014 12 unit visits on the register, 6 removals plus 6 scans.' },
        { term: 'the in-degree', def: 'The number of edges ENTERING a vertex \u2014 the count of unmet prerequisites; the out-degree counts the edges leaving. Thus the board the machine opens on: the register\u2019s census A: 0, B: 0, C: 2, D: 1, E: 2, F: 1, where the exam\u2019s classic plant swaps it with the out-degree (B\u2019s out-degree 2 against its true in-degree 0).' },
        { term: 'the source', def: 'A vertex of in-degree 0 \u2014 nothing precedes it, it is ready immediately. Thus the queue\u2019s opening population: the register\u2019s sources A and B open every run; every finite DAG has at least one (a backward walk that never stops would revisit a vertex and close a cycle). The reverse question \u2014 which vertex is the sink\u2019s opposite \u2014 is the first move of every Kahn trace.' },
        { term: 'the sink', def: 'A vertex of out-degree 0 \u2014 nothing follows it, every path ends there. Thus the register\u2019s E: entered by D\u2192E and F\u2192E, and transitively by everything, it sits LAST in every one of the seven orders \u2014 the pinned tail the fork analysis exploits before it counts a single branch.' },
        { term: 'the linear extension', def: 'A total order that respects a partial order \u2014 5.3\u2019s definition; on a DAG, the topological orders are exactly the linear extensions of the reachability relation. Thus the two censuses coincide: the register\u2019s seven orders ARE the seven linear extensions of its 17-pair reachability order, and the count runs from 1 (the chain) to n! = 720 (the antichain).' },
        { term: 'cycle detection', def: 'Kahn\u2019s second job: if the machine stalls before V removals, the unemitted remainder contains a directed cycle \u2014 emitted fewer than V is the certificate, delivered free with the sort. Thus the 3-cycle (emitted 0 of 3, the queue starting empty) and the E\u2192B register (emitted 1 of 6, the ring B\u2192C\u2192D\u2192E\u2192B stuck) \u2014 the build system\u2019s circular-dependency error in mathematical dress.' },
        { term: 'the precedence relation', def: 'The ordering constraint a digraph\u2019s edges carry \u2014 u precedes v whenever u\u2192v \u2014 and, transitively, whenever a directed path runs from u to v: the reachability relation, which is 5.1\u2019s transitive closure of the edge set. Thus a DAG\u2019s precedence relation is a partial order, closed under transitivity \u2014 11 strict pairs plus 6 reflexive pairs on the register \u2014 and every topological order is one of its linear extensions.' },
        { term: 'the layer census', def: 'The level assignment by longest path from a source \u2014 the register\u2019s L0 = {A, B}, L1 = {C, F}, L2 = {D}, L3 = {E}. Thus the parallel schedule hidden in any valid order: the term plan of the scheduler machine, as many workers as the deepest layer count allows \u2014 and, drawn level-wise, the Hasse picture of 5.3 wearing arrowheads.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one stated the problem: a partial order that needs a linear respect \u2014 the DAG defined, the register introduced with its six edges, the in-degree census A: 0, B: 0, C: 2, D: 1, E: 2, F: 1 read as the board, and two transcripts audited edge by edge. Section two ran the machine: Kahn\u2019s queue of ready courses, the canonical run A, B, C, D, F, E traced pop by pop with the board falling, the cost census priced at O(V + E) \u2014 6 + 6 = 12 unit visits \u2014 and the tie-break\u2019s honesty named: it picks among the legal orders, never above the law. Section three counted: exactly 7 valid orders, derived by the fork analysis (A-first 3, B-first 4), cross-checked by the subset DP, and read as the partial order\u2019s freedom between the chain\u2019s 1 and the antichain\u2019s 720. Section four met the wall: the 3-cycle A\u2192B\u2192C\u2192A with every in-degree 1 and an empty opening queue, the equivalence \u2014 an order exists exactly when the digraph is a DAG \u2014 and Kahn\u2019s second job as the cycle detector. Section five built the bridge and closed the chapter: reachability is a partial order closed under transitivity \u2014 5.1\u2019s closure, 5.3\u2019s Hasse picture, 17 pairs on the register \u2014 and the synthesis census read 5.1\u2019s grammar, 5.2\u2019s partitions, 5.3\u2019s lattices and 5.4\u2019s sequences off one card, with chapter 6\u2019s graphs at the door. Section six drew the exam shape: the three GATE families \u2014 runs, counts, walls \u2014 and the modified-register census: A\u2192F leaves 6, C\u2192F leaves 4, A\u2192B leaves 3, E\u2192B leaves none. The book ahead: chapter 6 takes the DAG\u2019s big sibling \u2014 the graph itself \u2014 and the CS shelf\u2019s Algorithms, Operating Systems and Data Structures have been running this lesson\u2019s machine all along. The board is yours; the next register awaits.',
    },

  ],
}

export const chapter5: Chapter = {
  number: 5,
  slug: 'relations-order-and-equivalence',
  title: 'Relations: Order and Equivalence',
  summary:
    'Advanced Algebra\u2019s set-of-pairs view, deepened: properties of relations (reflexive, symmetric, antisymmetric, transitive), closures, equivalence relations and partitions (the residue classes of Arithmetic and Number Systems revealed as THE canonical example), partial orderings, Hasse diagrams, maximal/minimal elements, and lattices named. The structure that reappears in topology, algebra and computer science alike. Representing relations — zero-one matrices and digraphs — the storage craft every database and graph algorithm runs on.',
  status: 'complete',
  lessons: [lessonDm501, lessonDm502, lessonDm503, lessonDm504],
}
